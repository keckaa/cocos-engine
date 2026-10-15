globalThis.__EDITOR__ = globalThis.process && ('electron' in globalThis.process.versions);

require('./wasm');
const fs = require('fs');
const path = require('path');
const nodeWindow = globalThis.window;

function resolveExternalUrl(url) {
    if (typeof url !== 'string' || !url.startsWith('external:')) {
        return '';
    }
    const enginePath = globalThis.nodeEnv && globalThis.nodeEnv.enginePath;
    if (!enginePath) {
        return '';
    }
    return path.join(enginePath, 'native', 'external', url.slice('external:'.length));
}

const originalFetch = globalThis.fetch.bind(globalThis);
function fetchImpl(input, init) {
    const url = typeof input === 'string' ? input : (input && input.url);
    const filePath = resolveExternalUrl(url);
    if (!filePath) {
        return originalFetch(input, init);
    }
    const data = fs.readFileSync(filePath);
    return Promise.resolve(new globalThis.Response(data));
}

const { btoa, atob } = require('./base64/base64.min');
nodeWindow.btoa = btoa;
nodeWindow.atob = atob;

const { Blob, URL } = require('./Blob');
nodeWindow.URL = URL; 
if (!nodeWindow.Blob) {
    nodeWindow.Blob = Blob;
}

nodeWindow.DOMParser = require('./xmldom/dom-parser').DOMParser;

nodeWindow.XMLHttpRequest = globalThis.nodeEnv.XMLHttpRequest;
nodeWindow.SocketIO = globalThis.nodeEnv.SocketIO;
nodeWindow.WebSocket = globalThis.nodeEnv.WebSocket;

require('./node-adapter');

nodeWindow.alert = console.error.bind(console);

let rafSeed = 0;
const rafTimers = new Map();
function requestAnimationFrame(callback) {
    const id = ++rafSeed;
    const timer = setTimeout(() => {
        rafTimers.delete(id);
        callback(Date.now());
    }, 16);
    rafTimers.set(id, timer);
    return id;
}
function cancelAnimationFrame(id) {
    const timer = rafTimers.get(id);
    if (timer) {
        clearTimeout(timer);
        rafTimers.delete(id);
    }
}
nodeWindow.requestAnimationFrame = requestAnimationFrame;
nodeWindow.cancelAnimationFrame = cancelAnimationFrame;
nodeWindow.fetch = fetchImpl;

for (const key in nodeWindow) {
    if (globalThis[key] === undefined) {
        globalThis[key] = nodeWindow[key];
    }
}
globalThis.fetch = fetchImpl;
globalThis.requestAnimationFrame = requestAnimationFrame;
globalThis.cancelAnimationFrame = cancelAnimationFrame;

if (typeof globalThis.window === 'undefined') {
    globalThis.window = globalThis;
}

// promise polyfill relies on setTimeout implementation
require('./promise.min');
