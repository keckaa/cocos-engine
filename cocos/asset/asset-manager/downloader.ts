/*
 Copyright (c) 2019-2023 Xiamen Yaji Software Co., Ltd.

 https://www.cocos.com/

 Permission is hereby granted, free of charge, to any person obtaining a copy
 of this software and associated documentation files (the "Software"), to deal
 in the Software without restriction, including without limitation the rights to
 use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies
 of the Software, and to permit persons to whom the Software is furnished to do so,
 subject to the following conditions:

 The above copyright notice and this permission notice shall be included in
 all copies or substantial portions of the Software.

 THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
 IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
 FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
 AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
 LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
 THE SOFTWARE.
*/

import { BUILD, EDITOR, EDITOR_NOT_IN_PREVIEW } from 'internal:constants';
import { sys, js, misc, path, cclegacy, error } from '../../core';
import Cache from './cache';
import downloadDomImage from './download-dom-image';
import downloadFile, { FileProgressCallback } from './download-file';
import downloadScript from './download-script';
import { files } from './shared';
import { urlAppendTimestamp } from './utilities';
import { IConfigOption } from './config';
import { CCON, decodeCCONBinary } from '../../serialization/ccon';
import type { AssetManager } from './asset-manager';

export type DownloadHandler = (url: string, options: Record<string, any>, onComplete: ((err: Error | null, data?: any) => void)) => void;

/** Shared intent inherited by all requests of one explicit prefetch operation. */
export interface IDownloadContext {
    cancelled?: boolean;
    foreground?: boolean;
}

interface IDownloadConsumer {
    options: Record<string, any>;
    callback?: ((err: Error | null, data?: any) => void);
}

interface IDownloadRequest {
    id: string;
    priority: number;
    url: string;
    options: Record<string, any>;
    handler: DownloadHandler;
    consumers: IDownloadConsumer[];
    maxConcurrency: number;
    maxRequestsPerFrame: number;
    maxRetryCount: number;
    retries: number;
    state: 'queued' | 'running' | 'retry';
    container: boolean;
    generation: number;
    active: boolean;
    background: boolean;
    order: number;
}

const REGEX = /^(?:\w+:\/\/|\.+\/).+/;

const downloadImage = (url: string, options: Record<string, any>, onComplete: ((err: Error | null, data?: any) => void)): void => {
    // if createImageBitmap is valid, we can transform blob to ImageBitmap. Otherwise, just use HTMLImageElement to load
    const func = sys.hasFeature(sys.Feature.IMAGE_BITMAP) && cclegacy.assetManager.allowImageBitmap ? downloadBlob : downloadDomImage;
    func(url, options, onComplete);
};

const downloadBlob = (url: string, options: Record<string, any>, onComplete: ((err: Error | null, data?: any) => void)): void => {
    options.xhrResponseType = 'blob';
    downloadFile(url, options, options.onFileProgress as FileProgressCallback, onComplete);
};

const downloadJson = (url: string, options: Record<string, any>, onComplete: ((err: Error | null, data?: Record<string, any> | null) => void)): void => {
    options.xhrResponseType = 'json';
    downloadFile(url, options, options.onFileProgress as FileProgressCallback, onComplete);
};

const downloadArrayBuffer = (url: string, options: Record<string, any>, onComplete: ((err: Error | null, data?: any) => void)): void => {
    options.xhrResponseType = 'arraybuffer';
    downloadFile(url, options, options.onFileProgress as FileProgressCallback, onComplete);
};

const downloadCCONB = (url: string, options: Record<string, any>, onComplete: ((err: Error | null, data?: CCON | null) => void)): void => {
    const handleArrayBuffer = (arrayBuffer: ArrayBuffer, onComplete: ((err: Error | null, data?: CCON | null) => void)): void => {
        try {
            const ccon = decodeCCONBinary(new Uint8Array(arrayBuffer));
            onComplete(null, ccon);
        } catch (err) {
            onComplete(err as Error);
        }
    };
    downloader.downloadArrayBuffer(`${url}@bin`, url.replace('.cconb', '.bin'), { ...options, maxRetryCount: 0, __cacheDownloadedFile__: false }, (err, arrayBuffer: ArrayBuffer): void => {
        if (err) {
            downloader.downloadArrayBuffer(`${url}@cconb`, url, { ...options, maxRetryCount: 0, __cacheDownloadedFile__: false }, (err, arrayBuffer: ArrayBuffer): void => {
                if (err) {
                    onComplete(err);
                    return;
                }
                handleArrayBuffer(arrayBuffer, onComplete);
            });
            return;
        }
        handleArrayBuffer(arrayBuffer, onComplete);
    });
};

const downloadText = (url: string, options: Record<string, any>, onComplete: ((err: Error | null, data?: any) => void)): void => {
    options.xhrResponseType = 'text';
    downloadFile(url, options, options.onFileProgress as FileProgressCallback, onComplete);
};

const downloadBundle = (nameOrUrl: string, options: Record<string, any>, onComplete: ((err: Error | null, data?: any) => void)): void => {
    const bundleName = path.basename(nameOrUrl);
    let url = nameOrUrl;
    if (!REGEX.test(url)) {
        if (downloader.remoteBundles.indexOf(bundleName) !== -1) {
            url = `${downloader.remoteServerAddress}remote/${bundleName}`;
        } else {
            url = `assets/${bundleName}`;
        }
    }
    const version = options.version || downloader.bundleVers[bundleName];
    let count = 0;
    const config = `${url}/config.${version ? `${version}.` : ''}json`;
    let out: IConfigOption | null = null;
    let error: Error | null = null;
    downloader.downloadWithHandler(config, config, {
        ...options, maxRetryCount: 0, __cacheDownloadedFile__: false,
    }, downloader._downloadJson, (err, response): void => {
        error = err || error;
        out = response as IConfigOption;
        if (out) { out.base = `${url}/`; }
        if (++count === 2) {
            onComplete(error, out);
        }
    });

    const jspath = `${url}/index.${version ? `${version}.` : ''}js`;
    downloader.downloadWithHandler(jspath, jspath, {
        ...options, maxRetryCount: 0, __cacheDownloadedFile__: false,
    }, downloader.downloadScript, (err): void => {
        error = err || error;
        if (++count === 2) {
            onComplete(error, out);
        }
    });
};

// These handlers only compose leaf requests; the leaf transfers own all scheduler slots.
(downloadBundle as DownloadHandler & { __downloadContainer__: boolean }).__downloadContainer__ = true;
(downloadCCONB as DownloadHandler & { __downloadContainer__: boolean }).__downloadContainer__ = true;

/**
 * @en
 * Manages all download process, it is a singleton.
 * You can access it via [[AssetManager.downloader]], It can download various types of files.
 *
 * @zh
 * 管理所有下载过程，downloader 是个单例，你能通过 [[AssetManager.downloader]] 访问它，它能下载各种类型的文件。
 *
 */
export class Downloader {
    /**
     * @en Global singleton for [[Downloader]]. You can access it via [[AssetManager.downloader]].
     * @zh [[Downloader]] 的全局单例. 你可以通过 [[AssetManager.downloader]] 访问.
     */
    public static get instance (): Downloader {
        if (!Downloader._instance) {
            Downloader._instance = new Downloader();
        }
        return Downloader._instance;
    }

    /**
     * @en
     * The maximum number of concurrent when downloading.
     *
     * @zh
     * 下载时的最大并发数。
     */
    public maxConcurrency = 15;

    /** Maximum background leaf transfers. One global slot is always reserved for foreground use. */
    public get maxBackgroundConcurrency (): number { return this._maxBackgroundConcurrency; }
    public set maxBackgroundConcurrency (value: number) {
        if (!Number.isFinite(value) || value < 0 || Math.floor(value) !== value) {
            throw new Error('maxBackgroundConcurrency must be a non-negative integer');
        }
        this._maxBackgroundConcurrency = value;
        this._queueDirty = true;
        this._handleQueue();
    }

    /** Network/application policy gate. It never aborts already started transfers. */
    public get backgroundEnabled (): boolean { return this._backgroundEnabled; }
    public set backgroundEnabled (value: boolean) {
        this._backgroundEnabled = !!value;
        this._queueDirty = true;
        this._handleQueue();
    }

    public promoteDownloadContext (context: IDownloadContext): void {
        context.foreground = true;
        this._intentDirty = true;
        this._handleQueue();
    }

    public cancelDownloadContext (context: IDownloadContext): void {
        context.cancelled = true;
        this._intentDirty = true;
        this._handleQueue();
    }

    /** Add a consumer to an existing shared pack request without starting a new transfer. @engineInternal */
    public joinDownload (id: string, options: Record<string, any>): void {
        const request = this._downloading.get(id);
        if (!request) { return; }
        request.consumers.push({ options });
        request.priority = Math.max(request.priority, options.priority || 0);
        request.maxConcurrency = Math.max(request.maxConcurrency, options.maxConcurrency === undefined ? this.maxConcurrency : options.maxConcurrency);
        request.maxRequestsPerFrame = Math.max(request.maxRequestsPerFrame, options.maxRequestsPerFrame === undefined ? this.maxRequestsPerFrame : options.maxRequestsPerFrame);
        this._refreshRequestIntent(request);
        if (request.container) { this._intentDirty = true; }
        if (request.state === 'queued') { this._queueDirty = true; }
        this._handleQueue();
    }

    /** Byte-oriented leaf request, including native binary packs. @engineInternal */
    public downloadArrayBuffer (id: string, url: string, options: Record<string, any>, onComplete: ((err: Error | null, data?: any) => void)): void {
        this.downloadWithHandler(id, url, options, this._downloadArrayBuffer, onComplete);
    }

    /**
     * Run an internal loader handler through the same shared queue. This keeps
     * Bundle config/script loading independent from user-registered asset
     * handlers while preserving one physical transfer scheduler.
     * @engineInternal
     */
    public downloadWithHandler (
        id: string,
        url: string,
        options: Record<string, any>,
        handler: DownloadHandler,
        onComplete: ((err: Error | null, data?: any) => void),
    ): void {
        this._download(id, url, options, onComplete, handler);
    }

    /**
     * @en
     * The maximum number of request can be launched per frame when downloading.
     *
     * @zh
     * 下载时每帧可以启动的最大请求数。
     *
     */
    public maxRequestsPerFrame = 15;

    /**
     * @en
     * The address of remote server.
     *
     * @zh
     * 远程服务器地址。
     *
     */
    public get remoteServerAddress (): string {
        return this._remoteServerAddress;
    }

    /**
     * @en
     * The max number of retries when fail.
     *
     * @zh
     * 失败重试次数。
     *
     */
    public maxRetryCount = BUILD ? 3 : 0;

    /**
     * Whether to automatically add a timestamp after the url.
     * This function is mainly used to prevent the browser from using cache in editor mode.
     * You don't need to change it at runtime.
     * @internal
     */
    public appendTimeStamp = !!EDITOR_NOT_IN_PREVIEW;

    /**
     * @engineInternal
     */
    public limited = !EDITOR;

    /**
     * @en
     * Wait for while before another retry, unit: ms.
     *
     * @zh
     * 重试的间隔时间，单位为毫秒。
     *
     */
    public retryInterval = 2000;

    /**
     * @en Version information of all bundles.
     * @zh 所有包的版本信息。
     */
    public bundleVers: Record<string, string> = {};

    /**
     * @en The names of remote bundles.
     * @zh 远程包名列表。
     */
    public remoteBundles: ReadonlyArray<string> = [];

    /**
     * @deprecated Since v3.7, this is an engine internal interface. You can easily implement the functionality of this API using HTMLImageElement.
     */
    public downloadDomImage = downloadDomImage;

    /**
     * @deprecated Since v3.7, this is an engine internal interface. You can easily implement the functionality of this API using HTMLAudioElement.
     */
    public downloadDomAudio: DownloadHandler | null = null;

    /**
     * @deprecated Since v3.7, this is an engine internal interface. You can easily implement the functionality of this API using XMLHttpRequest.
     */
    public downloadFile = downloadFile;

    /**
     * @deprecated Since v3.7, this is an engine internal interface. You can easily implement the functionality of this API using XMLHttpRequest.
     */
    public downloadScript = downloadScript;

    /**
     * @engineInternal
     */
    public _downloadArrayBuffer = downloadArrayBuffer;

    /**
     * @engineInternal
     */
    public _downloadJson = downloadJson;

    // default handler map
    private _downloaders: Record<string, DownloadHandler> = {
        // Images
        '.png': downloadImage,
        '.jpg': downloadImage,
        '.bmp': downloadImage,
        '.jpeg': downloadImage,
        '.gif': downloadImage,
        '.ico': downloadImage,
        '.tiff': downloadImage,
        '.webp': downloadImage,
        '.image': downloadImage,
        '.pvr': downloadArrayBuffer,
        '.pkm': downloadArrayBuffer,
        '.astc': downloadArrayBuffer,

        // Txt
        '.txt': downloadText,
        '.xml': downloadText,
        '.vsh': downloadText,
        '.fsh': downloadText,
        '.atlas': downloadText,

        '.tmx': downloadText,
        '.tsx': downloadText,

        '.json': downloadJson,
        '.ExportJson': downloadJson,
        '.plist': downloadText,

        '.cconb': downloadCCONB,

        '.fnt': downloadText,

        // Binary
        '.binary': downloadArrayBuffer,
        '.bin': downloadArrayBuffer,
        '.dbbin': downloadArrayBuffer,
        '.skel': downloadArrayBuffer,

        '.js': downloadScript,

        bundle: downloadBundle,

        default: downloadText,
    };

    private _downloading = new Cache<IDownloadRequest>();
    private _queue: Array<IDownloadRequest | null> = [];
    private _queueDirty = false;
    private _queueHasHoles = false;
    private _intentDirty = false;
    private _maxBackgroundConcurrency = 1;
    private _backgroundEnabled = true;
    private _generation = 0;
    private _handlingQueue = false;
    private _foregroundNum = 0;
    private _backgroundNum = 0;
    private _queuedContainers = 0;
    private _queueOrder = 0;
    // the number of loading thread
    private _totalNum = 0;
    // the number of request that launched in this period
    private _totalNumThisPeriod = 0;
    // last time, if now - lastTime > period, refresh _totalNumThisPeriod.
    private _lastDate = -1;
    // if _totalNumThisPeriod equals max, move request to next period using setTimeOut.
    private _checkNextPeriod = false;
    private _remoteServerAddress = '';
    private _maxInterval = 1 / 30;
    private static _instance: Downloader;

    /**
     * @engineInternal
     */
    public init (remoteServerAddress = '', bundleVers: Record<string, string> = {}, remoteBundles: string[] = []): void {
        this._generation++;
        this._downloading.clear();
        this._queue.length = 0;
        this._queueDirty = false;
        this._queueHasHoles = false;
        this._intentDirty = false;
        this._foregroundNum = 0;
        this._backgroundNum = 0;
        this._queuedContainers = 0;
        this._queueOrder = 0;
        this._totalNum = 0;
        this._totalNumThisPeriod = 0;
        this._lastDate = -1;
        this._checkNextPeriod = false;
        this._remoteServerAddress = remoteServerAddress;
        this.bundleVers = bundleVers;
        this.remoteBundles = remoteBundles;
    }

    /**
     * @engineInternal
     */
    public get handlers (): Record<string, DownloadHandler> {
        return this._downloaders;
    }

    /**
     * @en
     * Register custom handler if you want to change default behavior or extend downloader to download other format file.
     *
     * @zh
     * 当你想修改默认行为或者拓展 downloader 来下载其他格式文件时可以注册自定义的 handler。
     *
     * @param type
     * @en Extension name likes '.jpg' or map likes {'.jpg': jpgHandler, '.png': pngHandler}.
     * @zh 扩展名，或者形如 {'.jpg': jpgHandler, '.png': pngHandler} 的映射表。
     * @param handler @en Customized handling for this extension. @zh 针对此扩展名的自定义的处理方法。
     * @param handler.url @en The url to be downloaded. @zh 待下载的 url.
     * @param handler.options @en Some optional parameters will be transferred to handler. @zh 传递到处理方法的可选参数。
     * @param handler.onComplete
     * @en Callback when finishing downloading. You need to call this method manually and pass in the execution result after the custom handler
     * is executed.
     * @zh 完成下载后的回调。你需要在自定义处理方法执行完后手动调用此方法，并将执行结果传入。
     *
     * @example
     * downloader.register('.tga', (url, options, onComplete) => onComplete(null, null));
     * downloader.register({'.tga': (url, options, onComplete) => onComplete(null, null),
     *                      '.ext': (url, options, onComplete) => onComplete(null, null)});
     *
     */
    public register (type: string, handler: (url: string, options: Record<string, any>, onComplete: ((err: Error | null, data?: any) => void)) => void): void;
    public register (map: Record<string, (url: string, options: Record<string, any>, onComplete: ((err: Error | null, data?: any) => void)) => void>): void;
    public register (
        type: string | Record<string, (url: string, options: Record<string, any>, onComplete: ((err: Error | null, data?: any) => void)) => void>,
        handler?: (url: string, options: Record<string, any>, onComplete: ((err: Error | null, data?: any) => void)) => void,
    ): void {
        if (typeof type === 'object') {
            js.mixin(this._downloaders, type);
        } else {
            this._downloaders[type] = handler as DownloadHandler;
        }
    }

    /**
     * @en
     * Use corresponding handler to download file under limitation.
     *
     * @zh
     * 在限制下使用对应的 handler 来下载文件。
     *
     * @param id @en The unique id of this download. @zh 本次下载的唯一 id.
     * @param url @en The url should be downloaded. @zh 待下载的 url。
     * @param type @en The type indicates that which handler should be used to download, such as '.jpg'. @zh 要使用的处理方法的类型，例如 '.jpg'。
     * @param options @en Some optional parameters will be transferred to the corresponding handler. @zh 传递到处理方法的一些可选参数。
     * @param options.onFileProgress @en Progressive callback will be transferred to handler. @zh 传递到处理方法的进度回调。
     * @param options.maxRetryCount @en How many times should retry when download failed. @zh 下载失败后的重试数量。
     * @param options.maxConcurrency @en The maximum number of concurrent when downloading. @zh 下载的最大并行数。
     * @param options.maxRequestsPerFrame @en The maximum number of request can be launched per frame when downloading. @zh 每帧能发起的最大请求数量，在下载时。
     * @param options.priority @en The priority of this url, default is 0, the greater number is higher priority. @zh 下载的优先级，值越大优先级越高。
     * @param onComplete @en Callback when finishing downloading. @zh 完成下载后的回调。
     * @param onComplete.err @en The occurred error, null indicates success. @zh 下载过程中出现的错误，如果为 null 则表明下载成功。
     * @param onComplete.content @en The downloaded file. @zh 下载下来的文件内容。
     *
     * @example
     * download('http://example.com/test.tga', '.tga', { onFileProgress: (loaded, total) => console.log(loaded/total) },
     *      onComplete: (err) => console.log(err));
     */
    public download (id: string, url: string, type: string, options: Record<string, any>, onComplete: ((err: Error | null, data?: any) => void)): void {
        this._download(id, url, options, onComplete, this._downloaders[type] || this._downloaders.default);
    }

    private _download (
        id: string,
        url: string,
        options: Record<string, any>,
        onComplete: ((err: Error | null, data?: any) => void),
        handler: DownloadHandler,
    ): void {
        if (!this._isConsumerActive(options)) {
            onComplete(this._cancelledError());
            return;
        }
        const file = files.get(id);
        if (file) {
            onComplete(null, file);
            return;
        }
        const current = this._downloading.get(id);
        if (current) {
            current.consumers.push({ options, callback: onComplete });
            current.priority = Math.max(current.priority, options.priority || 0);
            current.maxConcurrency = Math.max(current.maxConcurrency, options.maxConcurrency === undefined ? this.maxConcurrency : options.maxConcurrency);
            current.maxRequestsPerFrame = Math.max(current.maxRequestsPerFrame, options.maxRequestsPerFrame === undefined ? this.maxRequestsPerFrame : options.maxRequestsPerFrame);
            this._refreshRequestIntent(current);
            if (current.container) { this._intentDirty = true; }
            if (current.state === 'queued') { this._queueDirty = true; }
            this._handleQueue();
            return;
        }
        const request: IDownloadRequest = {
            id, url, options: { ...options }, priority: options.priority || 0, handler,
            consumers: [{ options, callback: onComplete }],
            maxConcurrency: options.maxConcurrency === undefined ? this.maxConcurrency : options.maxConcurrency,
            maxRequestsPerFrame: options.maxRequestsPerFrame === undefined ? this.maxRequestsPerFrame : options.maxRequestsPerFrame,
            maxRetryCount: options.maxRetryCount === undefined ? this.maxRetryCount : options.maxRetryCount,
            retries: 0, state: 'queued',
            container: !!(handler as DownloadHandler & { __downloadContainer__?: boolean }).__downloadContainer__,
            generation: this._generation, active: false, background: true, order: this._queueOrder++,
        };
        this._downloading.add(id, request);
        this._refreshRequestIntent(request);
        this._queue.push(request);
        if (request.container) { this._queuedContainers++; }
        this._queueDirty = true;
        this._handleQueue(request);
    }

    /**
     * @en Load sub package with name.
     * @zh 通过子包名加载子包。
     * @param name @en Sub package name. @zh 子包名称。
     * @param completeCallback @en Callback invoked when sub package loaded. @zh 子包加载完成后的回调。
     * @param completeCallback.error @en Error information. Will be null if loaded successfully. @zh 错误信息。如果加载成功则为 null。
     *
     * @deprecated loader.downloader.loadSubpackage is deprecated, please use AssetManager.loadBundle instead.
     */
    public loadSubpackage (name: string, completeCallback?: ((err?: Error | null) => void)): void {
        (cclegacy.assetManager as AssetManager).loadBundle(name, null, completeCallback);
    }

    private constructor () {}

    private _updateTime (): void {
        const now = performance.now();
        // use deltaTime as interval
        const deltaTime = cclegacy.game.deltaTime;
        const interval = deltaTime > this._maxInterval ? this._maxInterval : deltaTime;
        if (now - this._lastDate > interval * 1000) {
            this._totalNumThisPeriod = 0;
            this._lastDate = now;
        }
    }

    private _cancelledError (): Error {
        const error = new Error('Download operation cancelled');
        error.name = 'DownloadCancelledError';
        return error;
    }

    private _isConsumerActive (options: Record<string, any>): boolean {
        if (options.__downloadParent) { return this._hasConsumer(options.__downloadParent as IDownloadRequest); }
        return !options.downloadContext || !options.downloadContext.cancelled;
    }

    private _hasConsumer (request: IDownloadRequest): boolean {
        return request.consumers.some(({ options }): boolean => this._isConsumerActive(options));
    }

    private _isBackgroundConsumer (options: Record<string, any>): boolean {
        if (options.__downloadParent) { return this._isBackground(options.__downloadParent as IDownloadRequest); }
        return options.downloadClass === 'background' && !(options.downloadContext && options.downloadContext.foreground);
    }

    private _isBackground (request: IDownloadRequest): boolean {
        return request.consumers.every(({ options }): boolean => !this._isConsumerActive(options) || this._isBackgroundConsumer(options));
    }

    private _effectiveValue (request: IDownloadRequest, field: 'maxConcurrency' | 'maxRequestsPerFrame' | 'priority'): number {
        let value = request[field];
        for (const { options } of request.consumers) {
            const parent = options.__downloadParent as IDownloadRequest | undefined;
            if (parent && this._isConsumerActive(options)) {
                value = Math.max(value, this._effectiveValue(parent, field));
            }
        }
        return value;
    }

    private _refreshRequestIntent (request: IDownloadRequest): void {
        if (request.active && !request.background) { this._foregroundNum--; }
        if (request.state === 'running' && !request.container && request.background) { this._backgroundNum--; }
        request.active = this._hasConsumer(request);
        request.background = this._isBackground(request);
        if (request.active && !request.background) { this._foregroundNum++; }
        if (request.state === 'running' && !request.container && request.background) { this._backgroundNum++; }
    }

    // Context changes can affect several consumers and nested coordinators. Recompute
    // only for those explicit changes, never once per ordinary enqueue/completion.
    private _refreshIntents (): void {
        this._intentDirty = false;
        this._foregroundNum = 0;
        this._backgroundNum = 0;
        this._downloading.forEach((request): void => {
            request.active = this._hasConsumer(request);
            request.background = this._isBackground(request);
            if (request.active && !request.background) { this._foregroundNum++; }
            if (request.state === 'running' && !request.container && request.background) { this._backgroundNum++; }
        });
        this._queueDirty = true;
        this._downloading.forEach((request): void => {
            if (request.state === 'retry' && !request.active) {
                this._finishRequest(request, this._cancelledError());
            }
        });
    }

    private _backgroundBlocked (): boolean {
        return !this._backgroundEnabled || this._foregroundNum > 0
            || this._backgroundNum >= Math.min(this._maxBackgroundConcurrency, Math.max(0, this.maxConcurrency - 1));
    }

    private _canStart (request: IDownloadRequest): boolean {
        if (request.container) { return true; }
        if (request.background && this._backgroundBlocked()) { return false; }
        return !this.limited || (this._totalNum < Math.min(this.maxConcurrency, this._effectiveValue(request, 'maxConcurrency'))
            && this._totalNumThisPeriod < Math.min(this.maxRequestsPerFrame, this._effectiveValue(request, 'maxRequestsPerFrame')));
    }

    private _startRequest (request: IDownloadRequest): void {
        request.state = 'running';
        if (!request.container) {
            this._totalNum++;
            this._totalNumThisPeriod++;
            if (request.background) { this._backgroundNum++; }
        }
        let called = false;
        const done = (err: Error | null, data?: any): void => {
            if (called || request.generation !== this._generation) { return; }
            called = true;
            if (!request.container) {
                this._totalNum--;
                if (request.background) { this._backgroundNum--; }
            }
            try {
                if (err && this._hasConsumer(request) && request.retries < request.maxRetryCount) {
                    request.retries++;
                    request.state = 'retry';
                    setTimeout((): void => {
                        if (request.generation !== this._generation || this._downloading.get(request.id) !== request) { return; }
                        request.state = 'queued';
                        this._queue.push(request);
                        if (request.container) { this._queuedContainers++; }
                        this._queueDirty = true;
                        this._handleQueue();
                    }, this.retryInterval);
                } else {
                    this._finishRequest(request, err, data);
                }
            } finally {
                this._handleQueue();
            }
        };
        try {
            const handlerOptions = request.container ? {
                ...request.options, downloadContext: undefined, __downloadParent: request,
            } : request.options;
            request.handler(urlAppendTimestamp(request.url, this.appendTimeStamp), handlerOptions, done);
        } catch (error) {
            done(error as Error);
        }
    }

    private _finishRequest (request: IDownloadRequest, err: Error | null, data?: any): void {
        this._downloading.remove(request.id);
        if (request.active && !request.background) { this._foregroundNum--; }
        request.active = false;
        if (!err && request.options.__cacheDownloadedFile__ !== false) { files.add(request.id, data); }
        const consumers = request.consumers.slice();
        request.consumers.length = 0;
        let callbackError: unknown;
        for (const consumer of consumers) {
            if (consumer.callback) {
                try {
                    consumer.callback(err, data);
                } catch (error) {
                    callbackError = callbackError || error;
                }
            }
        }
        if (callbackError) {
            error(`[Downloader] download callback failed for ${request.id}`, callbackError);
        }
    }

    private _compactQueue (): void {
        if (!this._queueHasHoles) { return; }
        let write = 0;
        for (let read = 0; read < this._queue.length; read++) {
            const request = this._queue[read];
            if (request) { this._queue[write++] = request; }
        }
        this._queue.length = write;
        this._queueHasHoles = false;
    }

    private _sortQueue (): void {
        this._compactQueue();
        this._queue.sort((a, b): number => {
            if (a!.active !== b!.active) { return a!.active ? -1 : 1; }
            if (a!.container !== b!.container) { return a!.container ? 1 : -1; }
            if (a!.background !== b!.background) { return a!.background ? -1 : 1; }
            // Preserve the official queue's same-priority LIFO dispatch order.
            return this._effectiveValue(a!, 'priority') - this._effectiveValue(b!, 'priority') || a!.order - b!.order;
        });
        this._queueDirty = false;
    }

    private _removeQueued (index: number, request: IDownloadRequest): void {
        if (index === this._queue.length - 1) { this._queue.pop(); }
        else {
            this._queue[index] = null;
            this._queueHasHoles = true;
        }
        if (request.container) { this._queuedContainers--; }
    }

    private _handleQueueInNextFrame (): void {
        if (this._checkNextPeriod) { return; }
        this._checkNextPeriod = true;
        const generation = this._generation;
        misc.callInNextTick((): void => {
            if (generation !== this._generation) { return; }
            this._checkNextPeriod = false;
            this._handleQueue();
        });
    }

    // One dirty-sorted queue for every leaf transfer. A synchronous completion
    // continues this traversal instead of searching the entire cache/queue again.
    private _handleQueue (added?: IDownloadRequest): void {
        if (this._handlingQueue) { return; }
        this._updateTime();
        if (added && !added.container && added.background && !this._intentDirty
            && this._queuedContainers === 0 && this._backgroundBlocked()) { return; }
        if (added && !added.container && !this._intentDirty && this._queuedContainers === 0 && this.limited) {
            if (this._totalNum >= this.maxConcurrency) { return; }
            if (this._totalNumThisPeriod >= this.maxRequestsPerFrame) {
                this._handleQueueInNextFrame();
                return;
            }
        }
        this._handlingQueue = true;
        try {
            // Coordinators consume no transport slot. Unfold a newly appended
            // coordinator without sorting a large, paused leaf backlog each time.
            if (added?.container && !this._intentDirty && this._queue[this._queue.length - 1] === added) {
                this._removeQueued(this._queue.length - 1, added);
                this._startRequest(added);
                if (!this._intentDirty && this._queuedContainers === 0 && this._foregroundNum === 0
                    && this._backgroundBlocked()) { return; }
            }
            let cursor = this._queue.length - 1;
            let needsFrame = false;
            while (cursor >= 0 || this._intentDirty || this._queueDirty) {
                if (this._intentDirty) { this._refreshIntents(); }
                if (this._queueDirty) {
                    this._sortQueue();
                    cursor = this._queue.length - 1;
                }
                if (cursor < 0) { break; }
                const request = this._queue[cursor];
                if (!request) { cursor--; continue; }
                if (!request.active) {
                    this._removeQueued(cursor--, request);
                    this._finishRequest(request, this._cancelledError());
                    continue;
                }
                if (!request.container) {
                    // Remaining entries are leaves, ordered foreground first.
                    if (request.background && this._backgroundBlocked()) { break; }
                    if (this.limited && this._totalNum >= this.maxConcurrency) { break; }
                }
                if (this._canStart(request)) {
                    this._removeQueued(cursor--, request);
                    this._startRequest(request);
                    continue;
                }
                if (this._totalNum < Math.min(this.maxConcurrency, this._effectiveValue(request, 'maxConcurrency'))
                    && this._totalNumThisPeriod >= Math.min(this.maxRequestsPerFrame, this._effectiveValue(request, 'maxRequestsPerFrame'))) {
                    needsFrame = true;
                    if (this._totalNumThisPeriod >= this.maxRequestsPerFrame) { break; }
                }
                cursor--;
            }
            // Only a frame budget requires a timer. Slots, gates and intent
            // changes wake the same queue through their existing completion/API.
            if (needsFrame) { this._handleQueueInNextFrame(); }
        } finally {
            this._compactQueue();
            this._handlingQueue = false;
        }
    }

}
const downloader = Downloader.instance;
export default Downloader.instance;
