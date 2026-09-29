/****************************************************************************
 Copyright (c) 2018-2022 Xiamen Yaji Software Co., Ltd.

 http://www.cocos.com

 Permission is hereby granted, free of charge, to any person obtaining a copy
 of this software and associated engine source code (the "Software"), a limited,
 worldwide, royalty-free, non-assignable, revocable and non-exclusive license
 to use Cocos Creator solely to develop games on your target platforms. You shall
 not use Cocos Creator software for developing other software or tools that's
 used for developing games. You are not granted to publish, distribute,
 sublicense, and/or sell copies of Cocos Creator.

 The software or tools in this License Agreement are licensed, not sold.
 Xiamen Yaji Software Co., Ltd. reserves all rights not expressly granted to you.

 THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
 IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
 FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
 AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
 LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
 THE SOFTWARE.
 ****************************************************************************/

package com.cocos.lib;

import android.content.Context;
import android.media.AudioAttributes;
import android.media.AudioFocusRequest;
import android.media.AudioManager;
import android.os.Build;
import android.util.Log;

public class CocosAudioFocusManager {

    private static final String _TAG = "CocosAudioFocusManager";
    private static boolean isAudioFocusLost = true;
    private static Context sContext;
    private static AudioManager sAudioManager;
    private static AudioFocusRequest sFocusRequest;
    private static int sVideoMediaOwners;

    private final static AudioManager.OnAudioFocusChangeListener sAfChangeListener = focusChange -> {
        Log.d(_TAG, "onAudioFocusChange: " + focusChange + ", thread: " + Thread.currentThread().getName());

        if (focusChange == AudioManager.AUDIOFOCUS_LOSS) {
            // Permanent loss of audio focus
            // Pause playback immediately
            Log.d(_TAG, "Pause music by AUDIOFOCUS_LOSS");
            isAudioFocusLost = true;
            CocosHelper.runOnGameThreadAtForeground(() -> nativeSetAudioVolumeFactor(0));
        } else if (focusChange == AudioManager.AUDIOFOCUS_LOSS_TRANSIENT) {
            // Pause playback
            Log.d(_TAG, "Pause music by AUDIOFOCUS_LOSS_TRANSILENT");
            isAudioFocusLost = true;
            CocosHelper.runOnGameThreadAtForeground(() -> nativeSetAudioVolumeFactor(0));
        } else if (focusChange == AudioManager.AUDIOFOCUS_LOSS_TRANSIENT_CAN_DUCK) {
            // Lower the volume, keep playing
            Log.d(_TAG, "Lower the volume, keep playing by AUDIOFOCUS_LOSS_TRANSILENT_CAN_DUCK");
            isAudioFocusLost = false;
            CocosHelper.runOnGameThreadAtForeground(() -> nativeSetAudioVolumeFactor(0.1f));
        } else if (focusChange == AudioManager.AUDIOFOCUS_GAIN) {
            // Your app has been granted audio focus again
            // Raise volume to normal, restart playback if necessary
            Log.d(_TAG, "Resume music by AUDIOFOCUS_GAIN");
            isAudioFocusLost = false;
            CocosHelper.runOnGameThreadAtForeground(() -> nativeSetAudioVolumeFactor(1.0f));
        }
    };

    static synchronized void registerAudioFocusListener(Context context) {
        sContext = context.getApplicationContext();
        sAudioManager = (AudioManager) sContext.getSystemService(Context.AUDIO_SERVICE);
        requestCurrentFocus();
    }

    static synchronized void unregisterAudioFocusListener(Context context) {
        abandonCurrentFocus();
        sAudioManager = null;
        sContext = null;
    }

    public static synchronized boolean acquireVideoMediaFocus() {
        sVideoMediaOwners++;
        if (sAudioManager == null) return true;
        if (requestCurrentFocus()) return true;
        sVideoMediaOwners--;
        requestCurrentFocus();
        return false;
    }

    public static synchronized void releaseVideoMediaFocus() {
        if (sVideoMediaOwners <= 0) return;
        sVideoMediaOwners--;
        if (sAudioManager != null) requestCurrentFocus();
    }

    private static boolean requestCurrentFocus() {
        if (sAudioManager == null) return false;
        abandonCurrentFocus();
        int result;
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
            final boolean videoMedia = sVideoMediaOwners > 0;
            AudioAttributes playbackAttributes = new AudioAttributes.Builder()
                .setUsage(videoMedia ? AudioAttributes.USAGE_MEDIA : AudioAttributes.USAGE_GAME)
                .setContentType(videoMedia
                    ? AudioAttributes.CONTENT_TYPE_MOVIE
                    : AudioAttributes.CONTENT_TYPE_MUSIC)
                .build();

            sFocusRequest = new AudioFocusRequest.Builder(videoMedia
                    ? AudioManager.AUDIOFOCUS_GAIN
                    : AudioManager.AUDIOFOCUS_GAIN_TRANSIENT_MAY_DUCK)
                .setAudioAttributes(playbackAttributes)
                .setWillPauseWhenDucked(!videoMedia)
                .setOnAudioFocusChangeListener(sAfChangeListener)
                .build();

            result = sAudioManager.requestAudioFocus(sFocusRequest);
        } else {
            result = sAudioManager.requestAudioFocus(sAfChangeListener,
                AudioManager.STREAM_MUSIC,
                sVideoMediaOwners > 0
                    ? AudioManager.AUDIOFOCUS_GAIN
                    : AudioManager.AUDIOFOCUS_GAIN_TRANSIENT_MAY_DUCK);
        }

        if (result == AudioManager.AUDIOFOCUS_REQUEST_GRANTED) {
            Log.d(_TAG, "requestAudioFocus succeed, videoMediaOwners=" + sVideoMediaOwners);
            isAudioFocusLost = false;
            CocosHelper.runOnGameThreadAtForeground(() -> nativeSetAudioVolumeFactor(1.0f));
            return true;
        }

        Log.e(_TAG, "requestAudioFocus failed!");
        sFocusRequest = null;
        return false;
    }

    private static void abandonCurrentFocus() {
        if (sAudioManager == null) return;
        int result;
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O && sFocusRequest != null) {
            result = sAudioManager.abandonAudioFocusRequest(sFocusRequest);
            sFocusRequest = null;
        } else {
            result = sAudioManager.abandonAudioFocus(sAfChangeListener);
        }
        Log.d(_TAG, "abandonAudioFocus result=" + result);
    }

    static boolean isAudioFocusLoss() {
        return isAudioFocusLost;
    }

    private static native void nativeSetAudioVolumeFactor(float focus);
}
