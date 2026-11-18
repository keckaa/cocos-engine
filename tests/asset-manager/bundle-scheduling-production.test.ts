import { TEST, EDITOR_NOT_IN_PREVIEW } from 'internal:constants';
import fs from 'fs';
import path from 'path';
import vm from 'vm';
import { assetManager } from '../../cocos/asset/asset-manager';
import Bundle from '../../cocos/asset/asset-manager/bundle';
import downloader from '../../cocos/asset/asset-manager/downloader';
import { files } from '../../cocos/asset/asset-manager/shared';

const UUID = '00000000-0000-0000-0000-000000000001';
const SCENE_UUID = '00000000-0000-0000-0000-000000000002';

describe('production Bundle configuration scheduling', () => {
    let handlers: Record<string, any>;
    let originalArrayBuffer: typeof downloader._downloadArrayBuffer;
    let originalJson: typeof downloader._downloadJson;
    let originalScript: typeof downloader.downloadScript;

    const useBundleHandlers = (handler: any) => {
        downloader._downloadJson = handler;
        downloader.downloadScript = handler;
        downloader.register({ '.json': handler, '.js': handler });
    };

    // This is the compact wire representation; the production Config expands it in place.
    const wireConfig = () => ({
        name: 'production-icon', base: '', importBase: 'import', nativeBase: 'native',
        deps: [], uuids: [UUID, SCENE_UUID], types: ['cc.Asset'], debug: false,
        paths: { '0': ['icon', 0] }, scenes: { 'db://assets/production.scene': '1' },
        packs: { 'pack': ['0', '1'] }, versions: { import: ['0', 'digest'], native: [] },
        redirect: [], extensionMap: {}, hasPreloadScript: true,
    });

    const loadThenRemoveTwice = async (source: string): Promise<void> => {
        for (let index = 0; index < 2; index++) {
            const data = await new Promise<any>((resolve, reject) => {
                downloader.download('production-root', source, 'bundle', { version: 'same-hash' }, (error, result) => error ? reject(error) : resolve(result));
            });
            // Official load's native stage consumes the parent file before creating the Bundle.
            files.remove('production-root');
            const bundle = new Bundle();
            const constants = jest.requireMock('internal:constants');
            // Keep the official headless PAL during setup. Only Config's real production
            // initialization runs without TEST; otherwise PAL requires a real browser canvas.
            const test = constants.TEST;
            try {
                constants.TEST = false;
                expect(TEST).toBe(false);
                bundle.init(data);
            } finally {
                constants.TEST = test;
            }
            expect(bundle.getInfoWithPath('icon')!.uuid).toBe(UUID);
            expect(bundle.getSceneInfo('production')!.uuid).toBe(SCENE_UUID);
            expect(bundle.getAssetInfo(UUID)!.packs![0].packedUuids).toEqual([UUID, SCENE_UUID]);
            assetManager.removeBundle(bundle);
        }
    };

    beforeEach(() => {
        expect(TEST).toBe(true);
        expect(EDITOR_NOT_IN_PREVIEW).toBe(false);
        handlers = { ...downloader.handlers };
        originalArrayBuffer = downloader._downloadArrayBuffer;
        originalJson = downloader._downloadJson;
        originalScript = downloader.downloadScript;
        files.clear();
        downloader.init();
        downloader.limited = true;
        downloader.maxConcurrency = 8;
        downloader.maxRequestsPerFrame = 1000;
        downloader.maxRetryCount = 0;
        downloader.appendTimeStamp = false;
    });

    afterEach(() => {
        downloader.init();
        files.clear();
        for (const key of Object.keys(downloader.handlers)) { delete downloader.handlers[key]; }
        downloader.register(handlers);
        downloader._downloadArrayBuffer = originalArrayBuffer;
        downloader._downloadJson = originalJson;
        downloader.downloadScript = originalScript;
    });

    test('Web removes mutable configuration between same-hash Bundle initializations', async () => {
        const readConfig = jest.fn((url, options, done) => done(null, wireConfig()));
        downloader._downloadJson = readConfig;
        downloader.downloadScript = (url, options, done) => done(null);
        const userHandler = jest.fn((url, options, done) => done(new Error('asset handler must not load Bundle internals')));
        downloader.register({ '.json': userHandler, '.js': userHandler });
        await loadThenRemoveTwice('https://cdn.test/production-icon');
        expect(readConfig).toHaveBeenCalledTimes(2);
        expect(userHandler).not.toHaveBeenCalled();
        expect(files.has('https://cdn.test/production-icon/config.same-hash.json')).toBe(false);
    });

    test.each([
        { maxConcurrency: 1, maxRequestsPerFrame: 1000 },
        { maxConcurrency: 8, maxRequestsPerFrame: 1 },
    ])('late foreground demand lifts queued Bundle children out of preset %o', (limits) => {
        const started: string[] = [];
        downloader.maxBackgroundConcurrency = 0;
        const pending = (url, options, done) => started.push(url);
        useBundleHandlers(pending);
        downloader.download('limited-root', 'https://cdn.test/limited-icon', 'bundle', {
            downloadClass: 'background', downloadContext: {}, ...limits,
        }, () => {});
        expect(started).toEqual([]);
        downloader.download('limited-root', 'https://cdn.test/limited-icon', 'bundle', {
            maxConcurrency: 8, maxRequestsPerFrame: 1000,
        }, () => {});
        expect(started).toEqual(['https://cdn.test/limited-icon/index.js', 'https://cdn.test/limited-icon/config.json']);
    });

    test('late foreground priority is inherited by queued Bundle children', () => {
        const started: string[] = [];
        const completions = new Map<string, () => void>();
        downloader.maxConcurrency = 1;
        downloader.maxBackgroundConcurrency = 0;
        const pending = (url, options, done) => {
            started.push(url);
            completions.set(url, () => done(null, {}));
        };
        useBundleHandlers(pending);
        downloader.download('blocker', 'blocker', '.json', {}, () => {});
        downloader.download('priority-root', 'https://cdn.test/priority-icon', 'bundle', {
            downloadClass: 'background', downloadContext: {}, priority: -10,
        }, () => {});
        downloader.download('middle', 'middle', '.json', { priority: 5 }, () => {});
        downloader.download('priority-root', 'https://cdn.test/priority-icon', 'bundle', { priority: 10 }, () => {});
        completions.get('blocker')!();
        expect(started).toEqual(['blocker', 'https://cdn.test/priority-icon/index.js']);
    });

    test('shared children inherit a later foreground join from either Bundle coordinator', () => {
        const started: string[] = [];
        downloader.maxBackgroundConcurrency = 0;
        const pending = (url, options, done) => started.push(url);
        useBundleHandlers(pending);
        for (const id of ['alias-a', 'alias-b']) {
            downloader.download(id, 'https://cdn.test/alias-icon', 'bundle', {
                downloadClass: 'background', downloadContext: {}, maxConcurrency: 1,
            }, () => {});
        }
        downloader.download('alias-b', 'https://cdn.test/alias-icon', 'bundle', { maxConcurrency: 8 }, () => {});
        expect(started).toEqual(['https://cdn.test/alias-icon/index.js', 'https://cdn.test/alias-icon/config.json']);
    });

    test('Native reparses official disk cache instead of reusing mutated configuration', async () => {
        const cache = new Map<string, string>();
        const downloadFile = jest.fn((url, storagePath, header, progress, done) => done(null, storagePath));
        const readJson = jest.fn((url, done) => done(null, wireConfig()));
        const requireScript = jest.fn();
        const sandbox = {
            CC_BUILD: false, __EDITOR__: false, window: {},
            require: (name) => {
                if (name === '../jsbWindow') { return {}; }
                if (name === './jsb-cache-manager') {
                    return {
                        cacheDir: '/cache', getCache: (url) => cache.get(url) || '',
                        cacheFile: (url, storagePath) => cache.set(url, `/cache/${storagePath}`),
                        makeBundleFolder: () => {}, updateLastTime: () => {},
                    };
                }
                if (name === './jsb-fs-utils') {
                    return {
                        downloadFile, readJson, readText: () => {}, readArrayBuffer: () => {},
                        getUserDataPath: () => '/data/user', initJsbDownloader: () => {},
                    };
                }
                requireScript(name);
            },
            cc: {
                assetManager: {
                    downloader, parser: { register: () => {} },
                    presets: { preload: {}, scene: {}, bundle: {} }, init: () => {},
                    transformPipeline: { append: () => {} },
                },
                path: { basename: path.basename, extname: path.extname },
            },
        };
        vm.runInNewContext(fs.readFileSync(path.resolve(__dirname, '../../platforms/native/engine/jsb-loader.js'), 'utf8'), sandbox);
        const userHandler = jest.fn((url, options, done) => done(new Error('asset handler must not load Bundle internals')));
        downloader.register({ '.json': userHandler, '.js': userHandler, '.jsc': userHandler });
        await loadThenRemoveTwice('https://cdn.test/production-icon');
        expect(userHandler).not.toHaveBeenCalled();
        expect(readJson).toHaveBeenCalledTimes(2);
        expect(downloadFile.mock.calls.filter(([url]) => url.indexOf('cc.config.') !== -1)).toHaveLength(1);
        expect(requireScript).toHaveBeenCalledTimes(1);
        expect(files.has('https://cdn.test/production-icon/cc.config.same-hash.json')).toBe(false);
    });
});
