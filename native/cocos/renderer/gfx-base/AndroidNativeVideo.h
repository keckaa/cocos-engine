#pragma once

#include <android/api-level.h>
#include <android/hardware_buffer.h>
#include <dlfcn.h>

namespace cc {
namespace gfx {
namespace androidVideo {

// Both AHardwareBuffer and the detached SurfaceTexture(boolean) require API 26.
inline bool isSupported() {
    static const bool supported = android_get_device_api_level() >= 26;
    return supported;
}

// A direct reference would prevent libcocos.so from loading on API 21–25.
// Resolve all three operations together before taking ownership of any buffer.
struct HardwareBufferApi {
    void (*describe)(const AHardwareBuffer *, AHardwareBuffer_Desc *){nullptr};
    void (*acquire)(AHardwareBuffer *){nullptr};
    void (*release)(AHardwareBuffer *){nullptr};

    bool available() const { return describe && acquire && release; }
};

inline const HardwareBufferApi &hardwareBuffers() {
    static const HardwareBufferApi api = [] {
        HardwareBufferApi result;
        if (!isSupported()) return result;
        // Keep the handle alive for buffers retired during renderer teardown.
        void *lib = dlopen("libandroid.so", RTLD_NOW | RTLD_LOCAL);
        if (lib) {
            result.describe = reinterpret_cast<decltype(result.describe)>(dlsym(lib, "AHardwareBuffer_describe"));
            result.acquire = reinterpret_cast<decltype(result.acquire)>(dlsym(lib, "AHardwareBuffer_acquire"));
            result.release = reinterpret_cast<decltype(result.release)>(dlsym(lib, "AHardwareBuffer_release"));
        }
        return result;
    }();
    return api;
}

} // namespace androidVideo
} // namespace gfx
} // namespace cc
