import downloader, { IDownloadContext } from '../../cocos/asset/asset-manager/downloader';
import { files } from '../../cocos/asset/asset-manager/shared';
import packManager from '../../cocos/asset/asset-manager/pack-manager';
import Bundle from '../../cocos/asset/asset-manager/bundle';
import fs from 'fs';
import vm from 'vm';
import path from 'path';
import { CCON, encodeCCONBinary } from '../../cocos/serialization/ccon';
import Config from '../../cocos/asset/asset-manager/config';
import RequestItem from '../../cocos/asset/asset-manager/request-item';
import { assetManager } from '../../cocos/asset/asset-manager';

type Completion = (err: Error | null, data?: any) => void;

describe('shared foreground/background download scheduling', () => {
    let started: string[];
    let completions: Map<string, Completion>;
    let handlers: Record<string, any>;
    let originalArrayBuffer: typeof downloader._downloadArrayBuffer;
    let originalJson: typeof downloader._downloadJson;
    let originalScript: typeof downloader.downloadScript;

    const useBundleHandlers = (handler: any) => {
        downloader._downloadJson = handler;
        downloader.downloadScript = handler;
    };

    const background = (context: IDownloadContext = {}) => ({ downloadClass: 'background', downloadContext: context });
    const request = (id: string, options = {}, done: Completion = () => {}) => downloader.download(id, id, '.scheduled-test', options, done);
    const finish = (id: string, error: Error | null = null, data: any = id) => {
        const callback = completions.get(id);
        expect(callback).toBeDefined();
        completions.delete(id);
        callback!(error, data);
    };

    beforeEach(() => {
        started = [];
        completions = new Map();
        handlers = { ...downloader.handlers };
        originalArrayBuffer = downloader._downloadArrayBuffer;
        originalJson = downloader._downloadJson;
        originalScript = downloader.downloadScript;
        files.clear();
        packManager.init();
        downloader.init();
        downloader.limited = true;
        downloader.maxConcurrency = 3;
        downloader.maxRequestsPerFrame = 10000;
        downloader.maxRetryCount = 0;
        downloader.maxBackgroundConcurrency = 1;
        downloader.backgroundEnabled = true;
        downloader.appendTimeStamp = false;
        downloader.register('.scheduled-test', (url, options, done) => {
            started.push(url);
            completions.set(url, done);
        });
    });

    afterEach(() => {
        downloader.init();
        files.clear();
        downloader._downloadArrayBuffer = originalArrayBuffer;
        downloader._downloadJson = originalJson;
        downloader.downloadScript = originalScript;
        for (const key of Object.keys(downloader.handlers)) { delete downloader.handlers[key]; }
        downloader.register(handlers);
        jest.restoreAllMocks();
        jest.useRealTimers();
    });

    test('foreground arrival stops new background dispatch until foreground is finished', () => {
        request('bg-a', background());
        request('bg-b', background());
        request('bg-c', background());
        expect(started).toEqual(['bg-a']);
        request('fg');
        expect(started).toEqual(['bg-a', 'fg']);
        finish('bg-a');
        expect(started).toEqual(['bg-a', 'fg']);
        finish('fg');
        expect(started).toEqual(['bg-a', 'fg', 'bg-c']);
        finish('bg-c');
        finish('bg-b');
        expect((downloader as any)._totalNum).toBe(0);
    });

    test('runtime quota and policy changes pause only new background requests', () => {
        request('a', background());
        request('b', background());
        request('c', background());
        downloader.maxBackgroundConcurrency = 2;
        expect(started).toEqual(['a', 'c']);
        downloader.maxBackgroundConcurrency = 0;
        finish('a');
        finish('c');
        expect(started).toEqual(['a', 'c']);
        downloader.maxBackgroundConcurrency = 1;
        expect(started).toEqual(['a', 'c', 'b']);
        finish('b');
        downloader.backgroundEnabled = false;
        request('d', background());
        request('foreground');
        expect(started[started.length - 1]).toBe('foreground');
        downloader.backgroundEnabled = true;
        expect(started).not.toContain('d');
        finish('foreground');
        expect(started[started.length - 1]).toBe('d');
    });

    test('blocked large queues append without rescanning or resorting per request', () => {
        downloader.maxBackgroundConcurrency = 0;
        const sort = jest.spyOn(downloader as any, '_sortQueue');
        for (let index = 0; index < 1000; index++) {
            request(`paused-${index}`, background());
        }
        expect(sort).not.toHaveBeenCalled();
        downloader.maxBackgroundConcurrency = 1;
        expect(sort).toHaveBeenCalledTimes(1);

        downloader.init();
        started.length = 0;
        sort.mockClear();
        downloader.maxConcurrency = 1;
        request('foreground-running');
        for (let index = 0; index < 1000; index++) {
            request(`foreground-queued-${index}`);
        }
        expect(sort.mock.calls.length).toBeLessThanOrEqual(1);
    });

    test('ordinary same-priority queued requests retain the official LIFO order', () => {
        downloader.maxConcurrency = 1;
        request('running');
        request('older');
        request('newer');
        finish('running');
        expect(started).toEqual(['running', 'newer']);
        finish('newer');
        expect(started).toEqual(['running', 'newer', 'older']);
        finish('older');
    });

    test.each([1000, 10000])('paused %i-file prefetch and synchronous cache drain have bounded operations', (count) => {
        downloader.maxBackgroundConcurrency = 0;
        downloader.maxRequestsPerFrame = 100000000;
        const complete = jest.fn();
        const instance = downloader as any;
        const hasConsumer = jest.spyOn(instance, '_hasConsumer');
        const canStart = jest.spyOn(instance, '_canStart');
        const sort = jest.spyOn(instance, '_sortQueue');
        const effectiveValue = jest.spyOn(instance, '_effectiveValue');
        downloader.register('.large-sync-test', (url, options, done) => done(null, url));
        for (let index = 0; index < count; index++) {
            downloader.download(`large-${index}`, `large-${index}`, '.large-sync-test', background(), complete);
        }
        expect(hasConsumer).toHaveBeenCalledTimes(count);
        expect(canStart).not.toHaveBeenCalled();
        expect(sort).not.toHaveBeenCalled();
        hasConsumer.mockClear();
        downloader.maxBackgroundConcurrency = 1;
        expect(hasConsumer).not.toHaveBeenCalled();
        expect(canStart).toHaveBeenCalledTimes(count);
        expect(sort).toHaveBeenCalledTimes(1);
        expect(effectiveValue.mock.calls.length).toBeLessThan(count * Math.ceil(Math.log2(count)) * 8);
        expect(complete).toHaveBeenCalledTimes(count);
        expect(instance._queue).toHaveLength(0);
        expect(instance._downloading.count).toBe(0);
        expect(instance._foregroundNum).toBe(0);
        expect(instance._backgroundNum).toBe(0);
        expect(instance._totalNum).toBe(0);
    });

    test('frame-blocked foreground requests append with one wake and no repeated sort', () => {
        jest.useFakeTimers();
        jest.spyOn(performance, 'now').mockReturnValue(1000);
        downloader.init();
        downloader.maxRequestsPerFrame = 1;
        downloader.register('.frame-sync-test', (url, options, done) => done(null, url));
        downloader.download('frame-first', 'frame-first', '.frame-sync-test', {}, () => {});
        const sort = jest.spyOn(downloader as any, '_sortQueue');
        const timers = jest.getTimerCount();
        for (let index = 0; index < 1000; index++) {
            downloader.download(`frame-${index}`, `frame-${index}`, '.frame-sync-test', {}, () => {});
        }
        expect(sort).not.toHaveBeenCalled();
        expect(jest.getTimerCount()).toBe(timers + 1);
    });

    test('synchronous completion applies cancellation and foreground insertion before continuing the queue', () => {
        downloader.maxBackgroundConcurrency = 0;
        const cancelled = {};
        const order: string[] = [];
        const cancelledDone = jest.fn();
        downloader.register('.decision-sync-test', (url, options, done) => {
            order.push(url);
            done(null, url);
        });
        downloader.download('decision-first', 'decision-first', '.decision-sync-test', { ...background(), priority: 10 }, () => {
            downloader.cancelDownloadContext(cancelled);
            downloader.download('decision-foreground', 'decision-foreground', '.decision-sync-test', { priority: 100 }, () => {});
        });
        downloader.download('decision-cancelled', 'decision-cancelled', '.decision-sync-test', background(cancelled), cancelledDone);
        downloader.download('decision-last', 'decision-last', '.decision-sync-test', background(), () => {});
        downloader.maxBackgroundConcurrency = 1;
        expect(order).toEqual(['decision-first', 'decision-foreground', 'decision-last']);
        expect(cancelledDone.mock.calls[0][0].name).toBe('DownloadCancelledError');
        expect((downloader as any)._foregroundNum).toBe(0);
        expect((downloader as any)._backgroundNum).toBe(0);
    });

    test('large background quota still reserves a global slot and respects total capacity', () => {
        downloader.maxBackgroundConcurrency = 100;
        for (let i = 0; i < 5; i++) { request(`bg-${i}`, background()); }
        expect(started).toEqual(['bg-0', 'bg-1']);
        request('fg', { maxConcurrency: 99 });
        request('fg-queued', { maxConcurrency: 99 });
        expect(started).toEqual(['bg-0', 'bg-1', 'fg']);
        finish('bg-0');
        expect(started[started.length - 1]).toBe('fg-queued');
        expect((downloader as any)._totalNum).toBe(3);
    });

    test('foreground shares and promotes an already queued background file', () => {
        downloader.maxBackgroundConcurrency = 0;
        const backgroundDone = jest.fn();
        const foregroundDone = jest.fn();
        request('shared', background(), backgroundDone);
        request('shared', {}, foregroundDone);
        expect(started).toEqual(['shared']);
        finish('shared');
        expect(backgroundDone).toHaveBeenCalledWith(null, 'shared');
        expect(foregroundDone).toHaveBeenCalledWith(null, 'shared');
    });

    test('cancelling one shared consumer cannot cancel another consumer', () => {
        downloader.maxBackgroundConcurrency = 0;
        const first = {};
        const second = {};
        const done = jest.fn();
        request('shared', background(first), done);
        downloader.joinDownload('shared', background(second));
        downloader.cancelDownloadContext(first);
        expect(done).not.toHaveBeenCalled();
        downloader.maxBackgroundConcurrency = 1;
        expect(started).toEqual(['shared']);
        finish('shared');
        expect(done).toHaveBeenCalledWith(null, 'shared');
    });

    test('cancelled queued downloads settle without dispatching or retrying', () => {
        jest.useFakeTimers();
        downloader.maxRetryCount = 3;
        downloader.backgroundEnabled = false;
        const context = {};
        const done = jest.fn();
        request('cancelled', background(context), done);
        downloader.cancelDownloadContext(context);
        expect(started).toEqual([]);
        expect(done.mock.calls[0][0].name).toBe('DownloadCancelledError');
        jest.runOnlyPendingTimers();
        expect(started).toEqual([]);
    });

    test('context promotion admits dependent requests even when background policy is paused', () => {
        downloader.backgroundEnabled = false;
        const context = {};
        request('one', background(context));
        downloader.promoteDownloadContext(context);
        request('two', background(context));
        expect(started).toEqual(['one', 'two']);
    });

    test('synchronous cache/transport callbacks do not leak or underflow transfer counters', () => {
        downloader.register('.sync-test', (url, options, done) => done(null, url));
        for (let i = 0; i < 10; i++) { downloader.download(`${i}`, `${i}`, '.sync-test', background(), () => {}); }
        expect((downloader as any)._totalNum).toBe(0);
        expect((downloader as any)._downloading.count).toBe(0);
    });

    test('bundle config and script are separately scheduled and share late foreground intent', () => {
        downloader.maxBackgroundConcurrency = 0;
        useBundleHandlers(downloader.handlers['.scheduled-test']);
        const context = {};
        const done = jest.fn();
        downloader.download('bundle-id', 'https://cdn.test/icon', 'bundle', background(context), done);
        expect(started).toEqual([]);
        downloader.download('bundle-id', 'https://cdn.test/icon', 'bundle', {}, () => {});
        expect(started).toEqual(['https://cdn.test/icon/index.js', 'https://cdn.test/icon/config.json']);
        finish('https://cdn.test/icon/config.json', null, {});
        finish('https://cdn.test/icon/index.js');
        expect(done.mock.calls[0][0]).toBeNull();
        expect((downloader as any)._totalNum).toBe(0);
    });

    test('official bundle version URLs change after a fresh manager initialization while same-version files reuse', () => {
        files.clear();
        downloader.init('https://cdn.test/', { icon: 'a1b2c3' }, ['icon']);
        useBundleHandlers(downloader.handlers['.scheduled-test']);
        const first = jest.fn();
        downloader.download('icon', 'icon', 'bundle', {}, first);
        expect(started).toEqual([
            'https://cdn.test/remote/icon/index.a1b2c3.js',
            'https://cdn.test/remote/icon/config.a1b2c3.json',
        ]);
        finish('https://cdn.test/remote/icon/config.a1b2c3.json', null, { name: 'icon', versions: { import: [] } });
        finish('https://cdn.test/remote/icon/index.a1b2c3.js', null, 'index');
        expect(first).toHaveBeenCalledWith(null, expect.objectContaining({ name: 'icon' }));
        const sameVersion = jest.fn();
        downloader.download('icon', 'icon', 'bundle', {}, sameVersion);
        expect(sameVersion).toHaveBeenCalledWith(null, expect.objectContaining({ name: 'icon' }));
        expect(started).toHaveLength(2);

        // The official VM restart path clears the process file cache before activating B.
        files.clear();
        downloader.init('https://cdn.test/', { icon: 'd4e5f6' }, ['icon']);
        const second = jest.fn();
        downloader.download('icon', 'icon', 'bundle', {}, second);
        expect(started.slice(2)).toEqual([
            'https://cdn.test/remote/icon/index.d4e5f6.js',
            'https://cdn.test/remote/icon/config.d4e5f6.json',
        ]);
    });

    test('one bundle consumer cancelling keeps both child requests alive for another consumer', () => {
        downloader.maxBackgroundConcurrency = 0;
        useBundleHandlers(downloader.handlers['.scheduled-test']);
        const first = {};
        const second = {};
        const done = jest.fn();
        downloader.download('shared-bundle', 'https://cdn.test/shared', 'bundle', background(first), () => {});
        downloader.download('shared-bundle', 'https://cdn.test/shared', 'bundle', background(second), done);
        downloader.cancelDownloadContext(first);
        downloader.maxBackgroundConcurrency = 1;
        expect(started).toEqual(['https://cdn.test/shared/index.js']);
        finish('https://cdn.test/shared/index.js');
        expect(started).toEqual(['https://cdn.test/shared/index.js', 'https://cdn.test/shared/config.json']);
        finish('https://cdn.test/shared/config.json', null, {});
        expect(done.mock.calls[0][0]).toBeNull();
    });

    test('late foreground join raises child limits and priority through the bundle coordinator', () => {
        downloader.maxConcurrency = 3;
        downloader.maxBackgroundConcurrency = 1;
        useBundleHandlers(downloader.handlers['.scheduled-test']);
        const foregroundBlocker = {};
        downloader.download('bundle-promote', 'https://cdn.test/promote', 'bundle', {
            ...background(), maxConcurrency: 1, maxRequestsPerFrame: 1, priority: 0,
        }, () => {});
        expect(started).toEqual(['https://cdn.test/promote/index.js']);
        downloader.download('foreground-blocker', 'foreground-blocker', '.scheduled-test', { downloadContext: foregroundBlocker }, () => {});
        downloader.download('bundle-promote', 'https://cdn.test/promote', 'bundle', {
            maxConcurrency: 3, maxRequestsPerFrame: 100, priority: 10,
        }, () => {});
        finish('https://cdn.test/promote/index.js');
        expect(started).toEqual([
            'https://cdn.test/promote/index.js', 'foreground-blocker', 'https://cdn.test/promote/config.json',
        ]);
    });

    test('a throwing completion callback cannot block other consumers or the queue', () => {
        downloader.maxConcurrency = 1;
        downloader.download('throwing', 'throwing', '.scheduled-test', {}, () => { throw new Error('consumer failed'); });
        const shared = jest.fn();
        downloader.download('throwing', 'throwing', '.scheduled-test', {}, shared);
        const second = jest.fn();
        downloader.download('other', 'other', '.scheduled-test', {}, second);
        expect(() => finish('throwing')).not.toThrow();
        expect(shared).toHaveBeenCalledWith(null, 'throwing');
        expect(second).not.toHaveBeenCalled();
        expect(started).toEqual(['throwing', 'other']);
        finish('other');
        expect(second).toHaveBeenCalledWith(null, 'other');
    });

    test('a throwing callback from a cancelled queued request is isolated', () => {
        downloader.maxConcurrency = 1;
        request('running');
        const context = {};
        downloader.download('cancelled-throwing', 'cancelled-throwing', '.scheduled-test', background(context), () => { throw new Error('cancelled consumer failed'); });
        expect(() => downloader.cancelDownloadContext(context)).not.toThrow();
        expect(started).toEqual(['running']);
        finish('running');
    });

    test('unmarked custom bundle handlers retain the normal transfer limit', () => {
        downloader.maxConcurrency = 2;
        downloader.maxBackgroundConcurrency = 8;
        downloader.register('bundle', downloader.handlers['.scheduled-test']);
        downloader.download('custom-a', 'custom-a', 'bundle', background(), () => {});
        downloader.download('custom-b', 'custom-b', 'bundle', background(), () => {});
        expect(started).toEqual(['custom-a']);
        expect((downloader as any)._totalNum).toBe(1);
        finish('custom-a');
        expect(started).toEqual(['custom-a', 'custom-b']);
    });

    test('internal Bundle handler keeps user json/js registrations out of config loading', () => {
        const explicit = jest.fn((url, options, done) => done(null, `internal:${url}`));
        const registered = jest.fn((url, options, done) => done(null, `registered:${url}`));
        downloader.register({ '.json': registered, '.js': registered });
        const done = jest.fn();
        downloader.downloadWithHandler('internal-config', 'https://cdn.test/config.json', {}, explicit, done);
        expect(explicit).toHaveBeenCalledTimes(1);
        expect(registered).not.toHaveBeenCalled();
        expect(done).toHaveBeenCalledWith(null, 'internal:https://cdn.test/config.json');
        const ordinary = jest.fn();
        downloader.download('ordinary-json', 'https://cdn.test/asset.json', '.json', {}, ordinary);
        expect(registered).toHaveBeenCalledTimes(1);
        expect(ordinary).toHaveBeenCalledWith(null, 'registered:https://cdn.test/asset.json');
    });

    test('binary packs share the normal queue and promote when a foreground member is requested', () => {
        downloader.maxBackgroundConcurrency = 0;
        const buffer = new ArrayBuffer(1);
        const cacheFile = jest.spyOn(files, 'add');
        downloader._downloadArrayBuffer = (url, options, done) => {
            started.push(url);
            completions.set(url, done);
        };
        packManager.register('.bin', (uuids, data, options, done) => done(null, { 'one@import': 1, 'two@import': 2 }));
        const pack = { uuid: 'packed', packedUuids: ['one', 'two'], ext: '.bin' };
        const config = new Config();
        config.name = 'icon';
        const first = Object.assign(new RequestItem(), { uuid: 'one', info: { uuid: 'one', packs: [pack] }, config, options: background() });
        const second = Object.assign(new RequestItem(), { uuid: 'two', info: { uuid: 'two', packs: [pack] }, config, options: {} });
        const one = jest.fn();
        const two = jest.fn();
        packManager.load(first, null, one);
        expect(started).toEqual([]);
        packManager.load(second, null, two);
        expect(started).toHaveLength(1);
        finish(started[0], null, buffer);
        expect(one).toHaveBeenCalledWith(null, 1);
        expect(two).toHaveBeenCalledWith(null, 2);
        expect(cacheFile).not.toHaveBeenCalledWith('packed', buffer);
        expect((downloader as any)._totalNum).toBe(0);
    });

    test('official preload inherits background intent through dependencies and shares a foreground demand', async () => {
        assetManager.init({ importBase: 'https://cdn.test/import' });
        downloader.register('.json', downloader.handlers['.scheduled-test']);
        const context = {};
        const rootUrl = 'https://cdn.test/import/11/11root.json';
        const childUrl = 'https://cdn.test/import/22/22child.json';
        const backgroundDone = new Promise<void>((resolve, reject) => {
            assetManager.preloadAny('11root', { ...background(context), maxRequestsPerFrame: 10000 }, (error) => error ? reject(error) : resolve());
        });
        expect(started).toEqual([rootUrl]);
        downloader.maxBackgroundConcurrency = 0;
        finish(rootUrl, null, [{ __type__: 'cc.Asset', child: { __uuid__: '22child' } }]);
        expect(started).toEqual([rootUrl]);
        const foregroundDone = new Promise<void>((resolve, reject) => {
            assetManager.preloadAny('22child', { maxRequestsPerFrame: 10000 }, (error) => error ? reject(error) : resolve());
        });
        expect(started).toEqual([rootUrl, childUrl]);
        finish(childUrl, null, []);
        await Promise.all([backgroundDone, foregroundDone]);
        expect(started.filter((url) => url === childUrl)).toHaveLength(1);
        expect(assetManager.assets.has('11root')).toBe(false);
        expect((downloader as any)._totalNum).toBe(0);
    });

    test('CCONB fallback keeps one actual leaf slot and does not retain duplicate byte buffers', () => {
        const binary = encodeCCONBinary(new CCON({ marker: 7 }, []));
        downloader._downloadArrayBuffer = (url, options, done) => {
            started.push(url);
            completions.set(url, done);
        };
        const done = jest.fn();
        downloader.download('ccon-item', 'https://cdn.test/a.cconb', '.cconb', background(), done);
        expect(started).toEqual(['https://cdn.test/a.bin']);
        expect((downloader as any)._totalNum).toBe(1);
        finish('https://cdn.test/a.bin', new Error('not found'));
        expect(started).toEqual(['https://cdn.test/a.bin', 'https://cdn.test/a.cconb']);
        expect((downloader as any)._totalNum).toBe(1);
        finish('https://cdn.test/a.cconb', null, binary.buffer);
        expect(done.mock.calls[0][1].document).toEqual({ marker: 7 });
        expect(files.has('https://cdn.test/a.cconb@cconb')).toBe(false);
        expect((downloader as any)._totalNum).toBe(0);
    });

    test('native bundle uses actual config/script network slots without recursive deadlock', () => {
        const fsUtils = {
            downloadFile: (url, storagePath, header, progress, done) => {
                started.push(url);
                completions.set(url, (err) => done(err, url));
            },
            readJson: (url, done) => done(null, { hasPreloadScript: true }),
            readText: (url, done) => done(null, ''),
            readArrayBuffer: (url, done) => done(null, new ArrayBuffer(1)),
            getUserDataPath: () => '/data/user',
            initJsbDownloader: () => {},
        };
        const requireScript = jest.fn();
        const sandbox: any = {
            CC_BUILD: false, __EDITOR__: false, window: {},
            require: (name) => {
                if (name === '../jsbWindow') { return {}; }
                if (name === './jsb-cache-manager') {
                    return { cacheDir: '/cache', getCache: () => '', makeBundleFolder: () => {}, cacheFile: () => {} };
                }
                if (name === './jsb-fs-utils') { return fsUtils; }
                requireScript(name);
            },
            cc: {
                assetManager: {
                    downloader, parser: { register: () => {} },
                    presets: { preload: {}, scene: {}, bundle: {} },
                    init: () => {}, transformPipeline: { append: () => {} },
                },
                path: { basename: path.basename, extname: path.extname },
            },
        };
        vm.runInNewContext(fs.readFileSync(path.resolve(__dirname, '../../platforms/native/engine/jsb-loader.js'), 'utf8'), sandbox);
        downloader.maxConcurrency = 2;
        downloader.maxBackgroundConcurrency = 1;
        const done = jest.fn();
        downloader.download('native-root', 'https://cdn.test/icon', 'bundle', background(), done);
        expect(started).toEqual(['https://cdn.test/icon/cc.config.json']);
        expect((downloader as any)._totalNum).toBe(1);
        request('foreground');
        finish('https://cdn.test/icon/cc.config.json');
        expect(started).not.toContain('https://cdn.test/icon/index.js');
        finish('foreground');
        expect(started[started.length - 1]).toBe('https://cdn.test/icon/index.js');
        finish('https://cdn.test/icon/index.js');
        expect(done.mock.calls[0][0]).toBeNull();
        expect(requireScript).toHaveBeenCalledWith('https://cdn.test/icon/index.js');
        expect((downloader as any)._totalNum).toBe(0);
    });

    test('retry preserves intent and cancellation settles a retry wait without a new transfer', () => {
        jest.useFakeTimers();
        downloader.maxRetryCount = 2;
        const context = {};
        const done = jest.fn();
        request('retry', background(context), done);
        finish('retry', new Error('temporary'));
        downloader.cancelDownloadContext(context);
        expect(done.mock.calls[0][0].name).toBe('DownloadCancelledError');
        jest.runOnlyPendingTimers();
        expect(started).toEqual(['retry']);
        expect((downloader as any)._totalNum).toBe(0);
    });

    test('ordinary retry count and successful completion remain unchanged', () => {
        jest.useFakeTimers();
        const done = jest.fn();
        request('retry-success', { maxRetryCount: 2 }, done);
        finish('retry-success', new Error('temporary'));
        jest.advanceTimersByTime(downloader.retryInterval);
        finish('retry-success', new Error('temporary'));
        jest.advanceTimersByTime(downloader.retryInterval);
        finish('retry-success', null, 'success');
        expect(started).toEqual(['retry-success', 'retry-success', 'retry-success']);
        expect(done).toHaveBeenCalledTimes(1);
        expect(done).toHaveBeenCalledWith(null, 'success');
        expect((downloader as any)._totalNum).toBe(0);
    });

    test('a previous initialization cannot finish or decrement a current request', () => {
        const previous = jest.fn();
        request('old', {}, previous);
        downloader.init();
        const current = jest.fn();
        request('current', {}, current);
        finish('old');
        expect(previous).not.toHaveBeenCalled();
        expect((downloader as any)._totalNum).toBe(1);
        finish('current');
        expect(current).toHaveBeenCalledTimes(1);
        expect((downloader as any)._totalNum).toBe(0);
    });

    test('per-frame budget wakeup does not inherit another preset concurrency', () => {
        const monotonicStart = performance.now();
        let elapsed = 0;
        jest.useFakeTimers();
        // Preserve the monotonic timeline established by beforeEach before enabling fake RAF timers.
        jest.spyOn(performance, 'now').mockImplementation(() => monotonicStart + elapsed);
        downloader.maxRequestsPerFrame = 1;
        request('first');
        request('second', { maxConcurrency: 10, priority: 10 });
        const wakeups = jest.getTimerCount();
        request('third');
        request('fourth');
        expect(jest.getTimerCount()).toBe(wakeups);
        expect(started).toEqual(['first']);
        elapsed = 40;
        jest.advanceTimersByTime(40);
        expect(started).toEqual(['first', 'second']);
    });

    test('scene enumeration returns a snapshot of official entries', () => {
        const bundle = new Bundle();
        bundle.config.scenes.add('db://assets/first.scene', {
            uuid: 'first', url: 'db://assets/first.scene', packs: [{ uuid: 'pack', packedUuids: ['first'], ext: '.json' }],
        });
        const infos = bundle.getSceneInfos();
        expect(infos).toEqual([{
            uuid: 'first', url: 'db://assets/first.scene', packs: [{ uuid: 'pack', packedUuids: ['first'], ext: '.json' }],
        }]);
        infos[0].url = 'changed';
        infos[0].packs![0].packedUuids.push('changed');
        infos.pop();
        expect(bundle.getSceneInfos()[0].url).toBe('db://assets/first.scene');
        expect(bundle.getSceneInfos()[0].packs![0].packedUuids).toEqual(['first']);
    });
});
