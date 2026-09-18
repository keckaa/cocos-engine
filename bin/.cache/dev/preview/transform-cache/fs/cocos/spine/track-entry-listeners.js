System.register("q-bundled:///fs/cocos/spine/track-entry-listeners.js", ["./lib/spine-core.js", "../core/index.js"], function (_export, _context) {
  "use strict";

  var spine, warn, _class, _listener_ID, _track_ID, TrackEntryListeners;
  return {
    setters: [function (_libSpineCoreJs) {
      spine = _libSpineCoreJs.default;
    }, function (_coreIndexJs) {
      warn = _coreIndexJs.warn;
    }],
    execute: function () {
      _listener_ID = 0;
      _track_ID = 0;
      _export("TrackEntryListeners", TrackEntryListeners = /*#__PURE__*/function () {
        function TrackEntryListeners() {
          this.start = void 0;
          this.interrupt = void 0;
          this.end = void 0;
          this.dispose = void 0;
          this.complete = void 0;
          this.event = void 0;
        }
        TrackEntryListeners.getListeners = function getListeners(entry, instance) {
          if (!entry.listener) {
            entry.listener = new TrackEntryListeners();
            var id = ++_track_ID;
            instance.setTrackEntryListener(id, entry);
            TrackEntryListeners._trackSet.set(id, entry);
          }
          return entry.listener;
        };
        TrackEntryListeners.emitListener = function emitListener(id, entry, event, eventType) {
          var listener = TrackEntryListeners._listenerSet.get(id);
          if (!listener) return;
          switch (eventType) {
            case spine.EventType.event:
              if (listener.event) {
                listener.event(entry, event);
              }
              break;
            case spine.EventType.start:
              if (listener.start) {
                listener.start(entry);
              }
              break;
            case spine.EventType.interrupt:
              if (listener.interrupt) {
                listener.interrupt(entry);
              }
              break;
            case spine.EventType.end:
              if (listener.end) {
                listener.end(entry);
              }
              break;
            case spine.EventType.dispose:
              if (listener.dispose) {
                listener.dispose(entry);
              }
              break;
            case spine.EventType.complete:
              if (listener.complete) {
                listener.complete(entry);
              }
              break;
            default:
              warn('emitListener doesn\'t handled', eventType);
              break;
          }
        };
        TrackEntryListeners.emitTrackEntryListener = function emitTrackEntryListener(id, entry, event, eventType) {
          var curTrack = this._trackSet.get(id);
          if (!curTrack) return;
          switch (eventType) {
            case spine.EventType.start:
              if (curTrack.listener.start) {
                curTrack.listener.start(entry);
              }
              break;
            case spine.EventType.interrupt:
              if (curTrack.listener.interrupt) {
                curTrack.listener.interrupt(entry);
              }
              break;
            case spine.EventType.end:
              if (curTrack.listener.end) {
                curTrack.listener.end(entry);
              }
              break;
            case spine.EventType.dispose:
              if (curTrack.listener.dispose) {
                curTrack.listener.dispose(entry);
              }
              this._trackSet["delete"](id);
              curTrack.listener = null;
              break;
            case spine.EventType.complete:
              if (curTrack.listener.complete) {
                curTrack.listener.complete(entry);
              }
              break;
            case spine.EventType.event:
              if (curTrack.listener.event) {
                curTrack.listener.event(entry, event);
              }
              break;
            default:
              warn('TrackEntry doesn\'t handled', eventType);
              break;
          }
        };
        TrackEntryListeners.addListener = function addListener(listener) {
          var id = ++_listener_ID;
          TrackEntryListeners._listenerSet.set(id, listener);
          return id;
        };
        TrackEntryListeners.removeListener = function removeListener(id) {
          TrackEntryListeners._listenerSet["delete"](id);
        };
        return TrackEntryListeners;
      }());
      _class = TrackEntryListeners;
      TrackEntryListeners._listenerSet = new Map();
      TrackEntryListeners._trackSet = new Map();
      globalThis.TrackEntryListeners = TrackEntryListeners;
    }
  };
});