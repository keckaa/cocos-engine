package com.cocos.lib;

import android.graphics.SurfaceTexture;
import android.os.Handler;
import android.os.HandlerThread;
import android.os.Looper;
import android.util.Log;
import android.view.Surface;

import java.util.concurrent.CountDownLatch;
import java.util.concurrent.TimeUnit;

public final class CocosVideoSurfaceTexture implements SurfaceTexture.OnFrameAvailableListener {
    private static final String TAG = "CocosVideoSurfaceTexture";
    private static final HandlerThread CALLBACK_THREAD;
    private static final Handler CALLBACK_HANDLER;
    private static final long CALLBACK_BARRIER_TIMEOUT_MS = 2000L;

    static {
        CALLBACK_THREAD = new HandlerThread("CocosVideoSurfaceTexture");
        CALLBACK_THREAD.start();
        CALLBACK_HANDLER = new Handler(CALLBACK_THREAD.getLooper());
    }

    private final SurfaceTexture surfaceTexture;
    private final Surface surface;
    private long producedSequence;
    private long callbackLogBaseline;
    private long lastCallbackSequence;
    private long lastCallbackTimeNs;
    private boolean callbackLogPending = true;
    private boolean hasImage;
    private boolean released;

    public CocosVideoSurfaceTexture(int width, int height) {
        surfaceTexture = new SurfaceTexture(false);
        surfaceTexture.setDefaultBufferSize(width, height);
        surfaceTexture.setOnFrameAvailableListener(this, CALLBACK_HANDLER);
        surface = new Surface(surfaceTexture);
    }

    @Override
    public void onFrameAvailable(SurfaceTexture ignored) {
        final long enteredNs = System.nanoTime();
        String diagnostic = null;
        synchronized (this) {
            if (released) {
                return;
            }
            producedSequence++;
            lastCallbackSequence = producedSequence;
            lastCallbackTimeNs = System.nanoTime();
            if (callbackLogPending && producedSequence > callbackLogBaseline) {
                callbackLogPending = false;
                diagnostic = "first-frame-callback surfaceId=" + diagnosticIdentity()
                        + " sequence=" + producedSequence
                        + " baseline=" + callbackLogBaseline
                        + " enteredNs=" + enteredNs
                        + " callbackNs=" + lastCallbackTimeNs
                        + " lockWaitNs=" + (lastCallbackTimeNs - enteredNs);
            }
            notifyAll();
        }
        if (diagnostic != null) Log.i(TAG, diagnostic);
    }

    public Surface getSurface() {
        return surface;
    }

    public long diagnosticIdentity() {
        return ((long) System.identityHashCode(surfaceTexture)) & 0xffffffffL;
    }

    private boolean awaitCallbackBarrier() {
        if (Looper.myLooper() == CALLBACK_HANDLER.getLooper()) {
            return true;
        }
        final CountDownLatch barrier = new CountDownLatch(1);
        if (!CALLBACK_HANDLER.post(barrier::countDown)) {
            return false;
        }
        try {
            return barrier.await(CALLBACK_BARRIER_TIMEOUT_MS, TimeUnit.MILLISECONDS);
        } catch (InterruptedException exception) {
            Thread.currentThread().interrupt();
            return false;
        }
    }

    public long synchronizeFrameCallbacks() {
        if (!awaitCallbackBarrier()) {
            return Long.MIN_VALUE;
        }
        synchronized (this) {
            return released ? Long.MIN_VALUE : producedSequence;
        }
    }

    public long prepareForReuse(int width, int height) {
        if (width <= 0 || height <= 0) {
            return Long.MIN_VALUE;
        }
        final long prepareStartedNs = System.nanoTime();
        if (!awaitCallbackBarrier()) {
            return Long.MIN_VALUE;
        }
        synchronized (this) {
            if (released) {
                return Long.MIN_VALUE;
            }
            try {
                surfaceTexture.setDefaultBufferSize(width, height);
                hasImage = false;
                callbackLogBaseline = producedSequence;
                callbackLogPending = true;
                Log.i(TAG, "prepare-for-reuse surfaceId="
                        + diagnosticIdentity()
                        + " baseline=" + callbackLogBaseline
                        + " size=" + width + "x" + height
                        + " elapsedNs=" + (System.nanoTime() - prepareStartedNs)
                        + " thread=" + Thread.currentThread().getName());
                return producedSequence;
            } catch (RuntimeException exception) {
                return Long.MIN_VALUE;
            }
        }
    }

    public synchronized long awaitFrameAfter(long sequence, int timeoutMs) {
        final long startedNs = System.nanoTime();
        if (released) {
            logAwait(sequence, sequence, timeoutMs, startedNs);
            return sequence;
        }
        if (producedSequence > sequence || timeoutMs <= 0) {
            logAwait(sequence, producedSequence, timeoutMs, startedNs);
            return producedSequence;
        }
        final long deadline = System.nanoTime() + timeoutMs * 1_000_000L;
        long remainingMs = timeoutMs;
        while (!released && producedSequence <= sequence && remainingMs > 0) {
            try {
                wait(remainingMs);
            } catch (InterruptedException exception) {
                Thread.currentThread().interrupt();
                break;
            }
            remainingMs = Math.max(0L, (deadline - System.nanoTime()) / 1_000_000L);
        }
        logAwait(sequence, producedSequence, timeoutMs, startedNs);
        return producedSequence;
    }

    // Called with this object's existing monitor held; no extra wait or queue work.
    private void logAwait(long sequence, long result, int timeoutMs, long startedNs) {
        if (sequence == callbackLogBaseline || result <= sequence) {
            Log.i(TAG, "await-frame surfaceId=" + diagnosticIdentity()
                    + " inputSequence=" + sequence + " resultSequence=" + result
                    + " lastCallbackSequence=" + lastCallbackSequence
                    + " lastCallbackNs=" + lastCallbackTimeNs
                    + " nowNs=" + System.nanoTime()
                    + " elapsedNs=" + (System.nanoTime() - startedNs)
                    + " timeoutMs=" + timeoutMs + " released=" + released
                    + " interrupted=" + Thread.currentThread().isInterrupted());
        }
    }

    public synchronized boolean attachToGLContext(int texture) {
        if (released) {
            return false;
        }
        try {
            surfaceTexture.attachToGLContext(texture);
            return true;
        } catch (RuntimeException exception) {
            return false;
        }
    }

    public synchronized long updateTexture(float[] transform) {
        if (released) {
            return Long.MIN_VALUE;
        }
        if (producedSequence > 0) {
            try {
                surfaceTexture.updateTexImage();
                surfaceTexture.getTransformMatrix(transform);
                hasImage = true;
            } catch (RuntimeException exception) {
                return Long.MIN_VALUE;
            }
        }
        return hasImage ? surfaceTexture.getTimestamp() : Long.MIN_VALUE;
    }

    public synchronized void detachFromGLContext() {
        if (released) {
            return;
        }
        try {
            surfaceTexture.detachFromGLContext();
        } catch (RuntimeException ignored) {
        }
    }

    public synchronized void release() {
        if (released) {
            return;
        }
        released = true;
        surfaceTexture.setOnFrameAvailableListener(null);
        surface.release();
        surfaceTexture.release();
        hasImage = false;
        notifyAll();
    }
}
