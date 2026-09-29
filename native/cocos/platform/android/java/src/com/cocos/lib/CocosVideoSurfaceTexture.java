package com.cocos.lib;

import android.graphics.SurfaceTexture;
import android.os.Handler;
import android.os.HandlerThread;
import android.os.Looper;
import android.view.Surface;

import java.util.concurrent.CountDownLatch;
import java.util.concurrent.TimeUnit;

public final class CocosVideoSurfaceTexture implements SurfaceTexture.OnFrameAvailableListener {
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
    private boolean hasImage;
    private boolean released;

    public CocosVideoSurfaceTexture(int width, int height) {
        surfaceTexture = new SurfaceTexture(false);
        surfaceTexture.setDefaultBufferSize(width, height);
        surfaceTexture.setOnFrameAvailableListener(this, CALLBACK_HANDLER);
        surface = new Surface(surfaceTexture);
    }

    @Override
    public synchronized void onFrameAvailable(SurfaceTexture ignored) {
        if (released) {
            return;
        }
        producedSequence++;
        notifyAll();
    }

    public Surface getSurface() {
        return surface;
    }

    public long prepareForReuse(int width, int height) {
        if (width <= 0 || height <= 0) {
            return Long.MIN_VALUE;
        }
        if (Looper.myLooper() != CALLBACK_HANDLER.getLooper()) {
            final CountDownLatch barrier = new CountDownLatch(1);
            if (!CALLBACK_HANDLER.post(barrier::countDown)) {
                return Long.MIN_VALUE;
            }
            try {
                if (!barrier.await(CALLBACK_BARRIER_TIMEOUT_MS, TimeUnit.MILLISECONDS)) {
                    return Long.MIN_VALUE;
                }
            } catch (InterruptedException exception) {
                Thread.currentThread().interrupt();
                return Long.MIN_VALUE;
            }
        }
        synchronized (this) {
            if (released) {
                return Long.MIN_VALUE;
            }
            try {
                surfaceTexture.setDefaultBufferSize(width, height);
                hasImage = false;
                return producedSequence;
            } catch (RuntimeException exception) {
                return Long.MIN_VALUE;
            }
        }
    }

    public synchronized long awaitFrameAfter(long sequence, int timeoutMs) {
        if (released) {
            return sequence;
        }
        if (producedSequence > sequence || timeoutMs <= 0) {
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
        return producedSequence;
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
