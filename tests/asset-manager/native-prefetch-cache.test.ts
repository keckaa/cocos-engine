import fs from 'fs';
import path from 'path';
import vm from 'vm';
import { assetManager } from '../../cocos/asset/asset-manager';
import Bundle from '../../cocos/asset/asset-manager/bundle';
import Cache from '../../cocos/asset/asset-manager/cache';
import downloader from '../../cocos/asset/asset-manager/downloader';
import { transform } from '../../cocos/asset/asset-manager/helper';
import { files } from '../../cocos/asset/asset-manager/shared';

describe('native prefetch active-version and official persistent-cache boundary', () => {
    test('restart activates new config and changed digest URLs while unchanged files reuse disk cache', async () => {
        const handlers = { ...downloader.handlers };
        const arrayBuffer = downloader._downloadArrayBuffer;
        const json = downloader._downloadJson;
        const script = downloader.downloadScript;
        const network: string[] = [];
        // Native filesystem/network boundaries only. URL identities, cache metadata,
        // Bundle configuration, transformation and preload execute official sources.
        const disk = new Map<string, string>();
        const remote = new Map<string, any>();
        const server = 'https://cdn.test/';
        const base = `${server}remote/icon/`;
        const changedA = `${base}import/11/11changed.old.json`;
        const changedB = `${base}import/11/11changed.new.json`;
        const unchanged = `${base}import/22/22same.same.json`;
        const sceneUrl = `${base}import/33/33scene.scene-stable.json`;
        const config = (changedHash: string) => ({
            name: 'icon', base: '', importBase: 'import', nativeBase: 'native',
            deps: [], uuids: ['11changed', '22same', '33scene'], types: [], debug: true,
            paths: { '11changed': ['changed', 'cc.JsonAsset'], '22same': ['same', 'cc.JsonAsset'] },
            scenes: { 'db://assets/sample.scene': '33scene' }, packs: {},
            versions: { import: ['11changed', changedHash, '22same', 'same', '33scene', 'scene-stable'], native: [] },
            redirect: [], extensionMap: {}, hasPreloadScript: false,
        });
        remote.set(`${base}cc.config.bundle-a.json`, config('old'));
        remote.set(`${base}cc.config.bundle-b.json`, config('new'));
        remote.set(changedA, []);
        remote.set(changedB, []);
        remote.set(unchanged, []);
        remote.set(sceneUrl, []);
        const fsUtils = {
            getUserDataPath: () => '/data/user',
            initJsbDownloader: () => {}, makeDirSync: () => {}, rmdirSync: () => {}, deleteFile: () => {},
            readJsonSync: (filename) => disk.has(filename) ? JSON.parse(disk.get(filename)!) : new Error('not found'),
            writeFileSync: (filename, content) => disk.set(filename, content),
            readJson: (filename, done) => done(null, JSON.parse(disk.get(filename)!)),
            readText: (filename, done) => done(null, disk.get(filename)),
            readArrayBuffer: () => {},
            downloadFile: (url, filename, header, progress, done) => {
                network.push(url);
                if (!remote.has(url)) { done(new Error(`missing fixture URL ${url}`)); return; }
                disk.set(filename, JSON.stringify(remote.get(url)));
                done(null, filename);
            },
        };
        const cacheSource = fs.readFileSync(path.resolve(__dirname, '../../platforms/native/engine/jsb-cache-manager.js'), 'utf8');
        const loaderSource = fs.readFileSync(path.resolve(__dirname, '../../platforms/native/engine/jsb-loader.js'), 'utf8');
        const boot = (version: string) => {
            assetManager.init({ server, bundleVers: { icon: version }, remoteBundles: ['icon'] });
            const facade: any = {
                downloader, bundles: assetManager.bundles, parser: { register: () => {} },
                presets: { preload: {}, scene: {}, bundle: {} }, init: () => {},
                transformPipeline: { append: () => {} },
            };
            const sandbox: any = {
                module: { exports: {} }, Error, CC_BUILD: false, __EDITOR__: false, window: {},
                setTimeout: () => 1, clearTimeout: () => {},
                cc: { assetManager: facade, AssetManager: { Cache }, path: { basename: path.basename, extname: path.extname } },
                require: (name) => {
                    if (name === './jsb-fs-utils') { return fsUtils; }
                    if (name === './jsb-cache-manager') { return sandbox.module.exports; }
                    if (name === '../jsbWindow') { return {}; }
                    throw new Error(`unexpected fixture require ${name}`);
                },
            };
            vm.runInNewContext(`(function () { ${cacheSource}\n })();`, sandbox);
            const persistentCache = sandbox.module.exports;
            persistentCache.init();
            vm.runInNewContext(`(function () { ${loaderSource}\n })();`, sandbox);
            downloader.maxBackgroundConcurrency = 1;
            downloader.backgroundEnabled = true;
            downloader.maxRetryCount = 0;
            downloader.maxRequestsPerFrame = 10000;
            return persistentCache;
        };
        const activateBundle = async () => {
            const data = await new Promise<any>((resolve, reject) => {
                downloader.download('icon@native', 'icon', 'bundle', {}, (error, result) => error ? reject(error) : resolve(result));
            });
            files.remove('icon@native');
            const bundle = new Bundle();
            bundle.init(data);
            return bundle;
        };
        const prefetch = (requests: any[] = [{ path: 'changed', bundle: 'icon' }, { path: 'same', bundle: 'icon' }]) => new Promise<void>((resolve, reject) => {
            assetManager.preloadAny(requests, {
                downloadClass: 'background', downloadContext: {}, maxRequestsPerFrame: 10000,
            }, (error) => error ? reject(error) : resolve());
        });
        try {
            const cacheA = boot('bundle-a');
            const bundleA = await activateBundle();
            expect(transform({ path: 'changed', bundle: 'icon' })).toBe(changedA);
            expect(transform({ path: 'same', bundle: 'icon' })).toBe(unchanged);
            await prefetch();
            await prefetch([{ dir: '', bundle: 'icon' }, { scene: bundleA.getSceneInfos()[0].url, bundle: 'icon' }]);
            await prefetch();
            expect(network).toEqual([`${base}cc.config.bundle-a.json`, changedA, unchanged, sceneUrl]);
            cacheA._write();

            // New process file cache and settings, same native disk/cacheList.json.
            const cacheB = boot('bundle-b');
            expect(files.count).toBe(0);
            const bundleB = await activateBundle();
            expect(transform({ path: 'changed', bundle: 'icon' })).toBe(changedB);
            expect(transform({ path: 'same', bundle: 'icon' })).toBe(unchanged);
            await prefetch();
            await prefetch([{ dir: '', bundle: 'icon' }, { scene: bundleB.getSceneInfos()[0].url, bundle: 'icon' }]);
            expect(network).toEqual([
                `${base}cc.config.bundle-a.json`, changedA, unchanged, sceneUrl,
                `${base}cc.config.bundle-b.json`, changedB,
            ]);
            expect(cacheB.getCache(unchanged)).toBeTruthy();
            expect(files.has(`${base}cc.config.bundle-b.json`)).toBe(false);
        } finally {
            assetManager.init();
            for (const key of Object.keys(downloader.handlers)) { delete downloader.handlers[key]; }
            downloader.register(handlers);
            downloader._downloadArrayBuffer = arrayBuffer;
            downloader._downloadJson = json;
            downloader.downloadScript = script;
        }
    });
});
