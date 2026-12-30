/****************************************************************************
 Copyright (c) 2020-2023 Xiamen Yaji Software Co., Ltd.

 http://www.cocos.com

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
****************************************************************************/

#include "VKDevice.h"
#include "VKBuffer.h"
#include "VKCommandBuffer.h"
#include "VKCommands.h"
#include "VKDescriptorSet.h"
#include "VKDescriptorSetLayout.h"
#include "VKFramebuffer.h"
#include "VKGPUObjects.h"
#include "VKInputAssembler.h"
#include "VKPipelineCache.h"
#include "VKPipelineLayout.h"
#include "VKPipelineState.h"
#include "VKQueryPool.h"
#include "VKQueue.h"
#include "VKRenderPass.h"
#include "VKShader.h"
#include "VKSwapchain.h"
#include "VKTexture.h"
#include "VKUtils.h"
#include "base/Utils.h"
#include "gfx-base/GFXDef-common.h"
#include "states/VKBufferBarrier.h"
#include "states/VKGeneralBarrier.h"
#include "states/VKSampler.h"
#include "states/VKTextureBarrier.h"

#include "application/ApplicationManager.h"
#include "gfx-base/SPIRVUtils.h"
#include "platform/interfaces/modules/IXRInterface.h"
#include "profiler/Profiler.h"

#if defined(VK_USE_PLATFORM_ANDROID_KHR)
    #include "gfx-base/AndroidNativeVideo.h"

static const uint32_t NATIVE_VIDEO_BLIT_VERTEX_SHADER[] =
    #include "NativeVideoBlit.vert.inc"
;
static const uint32_t NATIVE_VIDEO_BLIT_FRAGMENT_SHADER[] =
    #include "NativeVideoBlit.frag.inc"
;
#endif

#if CC_SWAPPY_ENABLED
    #include "swappy/swappyVk.h"
#endif

CC_DISABLE_WARNINGS()
#define VMA_IMPLEMENTATION
#include "vk_mem_alloc.h"
#define THSVS_ERROR_CHECK_MIXED_IMAGE_LAYOUT
// remote potential hazard because of programmable blend
// #define THSVS_ERROR_CHECK_POTENTIAL_HAZARD
#define THSVS_SIMPLER_VULKAN_SYNCHRONIZATION_IMPLEMENTATION
#include "thsvs_simpler_vulkan_synchronization.h"
CC_ENABLE_WARNINGS()

namespace cc {
namespace gfx {

static VkResult VKAPI_PTR vkCreateRenderPass2KHRFallback(
    VkDevice device,
    const VkRenderPassCreateInfo2 *pCreateInfo,
    const VkAllocationCallbacks *pAllocator,
    VkRenderPass *pRenderPass);

CCVKDevice *CCVKDevice::instance = nullptr;

CCVKDevice *CCVKDevice::getInstance() {
    return CCVKDevice::instance;
}

CCVKDevice::CCVKDevice() {
    _api = API::VULKAN;
    _deviceName = "Vulkan";

    _caps.supportQuery = true;
    _caps.clipSpaceMinZ = 0.0F;
    _caps.screenSpaceSignY = -1.0F;
    _caps.clipSpaceSignY = -1.0F;
    CCVKDevice::instance = this;
}

CCVKDevice::~CCVKDevice() {
    CCVKDevice::instance = nullptr;
}

bool CCVKDevice::doInit(const DeviceInfo & /*info*/) {
    _xr = CC_GET_XR_INTERFACE();
    if (_xr) {
        _xr->preGFXDeviceInitialize(_api);
    }
    _gpuContext = std::make_unique<CCVKGPUContext>();
    if (!_gpuContext->initialize()) {
        return false;
    }

    const VkPhysicalDeviceFeatures2 &deviceFeatures2 = _gpuContext->physicalDeviceFeatures2;
    const VkPhysicalDeviceFeatures &deviceFeatures = deviceFeatures2.features;
    // const VkPhysicalDeviceVulkan11Features &deviceVulkan11Features = _gpuContext->physicalDeviceVulkan11Features;
    // const VkPhysicalDeviceVulkan12Features &deviceVulkan12Features = _gpuContext->physicalDeviceVulkan12Features;

    ///////////////////// Device Creation /////////////////////

    _gpuDevice = std::make_unique<CCVKGPUDevice>();
    _gpuDevice->minorVersion = _gpuContext->minorVersion;

    // only enable the absolute essentials
    ccstd::vector<const char *> requestedLayers{};
    ccstd::vector<const char *> requestedExtensions{
        VK_KHR_SWAPCHAIN_EXTENSION_NAME,
    };
    requestedExtensions.push_back(VK_KHR_FRAGMENT_SHADING_RATE_EXTENSION_NAME);
#if CC_DEBUG
    requestedExtensions.push_back(VK_EXT_DEBUG_MARKER_EXTENSION_NAME);
#endif
    if (_gpuDevice->minorVersion < 2) {
        requestedExtensions.push_back(VK_KHR_CREATE_RENDERPASS_2_EXTENSION_NAME);
    }
    if (_gpuDevice->minorVersion < 1) {
        requestedExtensions.push_back(VK_KHR_DEDICATED_ALLOCATION_EXTENSION_NAME);
        requestedExtensions.push_back(VK_KHR_GET_MEMORY_REQUIREMENTS_2_EXTENSION_NAME);
        requestedExtensions.push_back(VK_KHR_DESCRIPTOR_UPDATE_TEMPLATE_EXTENSION_NAME);
    }

    VkPhysicalDeviceFeatures2 requestedFeatures2{VK_STRUCTURE_TYPE_PHYSICAL_DEVICE_FEATURES_2};
    VkPhysicalDeviceVulkan11Features requestedVulkan11Features{VK_STRUCTURE_TYPE_PHYSICAL_DEVICE_VULKAN_1_1_FEATURES};
    VkPhysicalDeviceVulkan12Features requestedVulkan12Features{VK_STRUCTURE_TYPE_PHYSICAL_DEVICE_VULKAN_1_2_FEATURES};
#if defined(VK_USE_PLATFORM_ANDROID_KHR)
    VkPhysicalDeviceSamplerYcbcrConversionFeatures requestedSamplerYcbcrFeatures{
        VK_STRUCTURE_TYPE_PHYSICAL_DEVICE_SAMPLER_YCBCR_CONVERSION_FEATURES};
#endif
    // features should be enabled like this:
    requestedFeatures2.features.textureCompressionASTC_LDR = deviceFeatures.textureCompressionASTC_LDR;
    requestedFeatures2.features.textureCompressionBC = deviceFeatures.textureCompressionBC;
    requestedFeatures2.features.textureCompressionETC2 = deviceFeatures.textureCompressionETC2;
    requestedFeatures2.features.samplerAnisotropy = deviceFeatures.samplerAnisotropy;
    requestedFeatures2.features.depthBounds = deviceFeatures.depthBounds;
    requestedFeatures2.features.multiDrawIndirect = deviceFeatures.multiDrawIndirect;
    // requestedFeatures2.features.se
    requestedVulkan12Features.separateDepthStencilLayouts = _gpuContext->physicalDeviceVulkan12Features.separateDepthStencilLayouts;

    VkPhysicalDeviceFragmentShadingRateFeaturesKHR shadingRateRequest = {};
    shadingRateRequest.sType = VK_STRUCTURE_TYPE_PHYSICAL_DEVICE_FRAGMENT_SHADING_RATE_FEATURES_KHR;
    shadingRateRequest.attachmentFragmentShadingRate = _gpuContext->physicalDeviceFragmentShadingRateFeatures.attachmentFragmentShadingRate;
    shadingRateRequest.pipelineFragmentShadingRate = _gpuContext->physicalDeviceFragmentShadingRateFeatures.pipelineFragmentShadingRate;

    requestedVulkan12Features.pNext = &shadingRateRequest;

    if (_gpuContext->validationEnabled) {
        requestedLayers.push_back("VK_LAYER_KHRONOS_validation");
    }

    // check extensions
    uint32_t availableLayerCount;
    VK_CHECK(vkEnumerateDeviceLayerProperties(_gpuContext->physicalDevice, &availableLayerCount, nullptr));
    _gpuDevice->layers.resize(availableLayerCount);
    VK_CHECK(vkEnumerateDeviceLayerProperties(_gpuContext->physicalDevice, &availableLayerCount, _gpuDevice->layers.data()));

    uint32_t availableExtensionCount;
    VK_CHECK(vkEnumerateDeviceExtensionProperties(_gpuContext->physicalDevice, nullptr, &availableExtensionCount, nullptr));
    _gpuDevice->extensions.resize(availableExtensionCount);
    VK_CHECK(vkEnumerateDeviceExtensionProperties(_gpuContext->physicalDevice, nullptr, &availableExtensionCount, _gpuDevice->extensions.data()));

#if defined(VK_USE_PLATFORM_ANDROID_KHR)
    const bool supportsAndroidHardwareBuffer = androidVideo::hardwareBuffers().available() && isExtensionSupported(
        VK_ANDROID_EXTERNAL_MEMORY_ANDROID_HARDWARE_BUFFER_EXTENSION_NAME,
        _gpuDevice->extensions);
    const bool supportsSamplerYcbcrExtension = isExtensionSupported(
        VK_KHR_SAMPLER_YCBCR_CONVERSION_EXTENSION_NAME,
        _gpuDevice->extensions);
    const bool supportsExternalMemoryExtension = isExtensionSupported(
        VK_KHR_EXTERNAL_MEMORY_EXTENSION_NAME,
        _gpuDevice->extensions);
    const bool supportsDedicatedAllocationExtension = isExtensionSupported(
        VK_KHR_DEDICATED_ALLOCATION_EXTENSION_NAME,
        _gpuDevice->extensions);
    const bool supportsMemoryRequirements2Extension = isExtensionSupported(
        VK_KHR_GET_MEMORY_REQUIREMENTS_2_EXTENSION_NAME,
        _gpuDevice->extensions);
    const bool supportsBindMemory2Extension = isExtensionSupported(
        VK_KHR_BIND_MEMORY_2_EXTENSION_NAME,
        _gpuDevice->extensions);
    const bool supportsMaintenance1Extension = isExtensionSupported(
        VK_KHR_MAINTENANCE1_EXTENSION_NAME,
        _gpuDevice->extensions);
    VkPhysicalDeviceSamplerYcbcrConversionFeatures samplerYcbcrFeatures{
        VK_STRUCTURE_TYPE_PHYSICAL_DEVICE_SAMPLER_YCBCR_CONVERSION_FEATURES};
    VkPhysicalDeviceFeatures2 videoFeatures2{VK_STRUCTURE_TYPE_PHYSICAL_DEVICE_FEATURES_2};
    videoFeatures2.pNext = &samplerYcbcrFeatures;
    if (_gpuDevice->minorVersion >= 1) {
        vkGetPhysicalDeviceFeatures2(_gpuContext->physicalDevice, &videoFeatures2);
    } else if (_gpuContext->checkExtension(VK_KHR_GET_PHYSICAL_DEVICE_PROPERTIES_2_EXTENSION_NAME)) {
        vkGetPhysicalDeviceFeatures2KHR(_gpuContext->physicalDevice, &videoFeatures2);
    }
    const bool samplerYcbcrFeature = samplerYcbcrFeatures.samplerYcbcrConversion == VK_TRUE;
    const bool usesCoreVulkan11Dependencies = _gpuDevice->minorVersion >= 1;
    const bool supportsVulkan10Dependencies =
        supportsSamplerYcbcrExtension
        && supportsExternalMemoryExtension
        && supportsDedicatedAllocationExtension
        && supportsMemoryRequirements2Extension
        && supportsBindMemory2Extension
        && supportsMaintenance1Extension;
    const bool supportsNativeVideoGpu = supportsAndroidHardwareBuffer
        && samplerYcbcrFeature
        && (usesCoreVulkan11Dependencies || supportsVulkan10Dependencies);
    CC_LOG_INFO(
        "[NativeVideoGPU] Vulkan available api=%u.%u supported=%s ahb=%s samplerYcbcrFeature=%s samplerYcbcrExt=%s externalMemoryExt=%s dedicatedAllocationExt=%s memoryRequirements2Ext=%s bindMemory2Ext=%s maintenance1Ext=%s",
        _gpuContext->majorVersion, _gpuContext->minorVersion,
        supportsNativeVideoGpu ? "true" : "false",
        supportsAndroidHardwareBuffer ? "true" : "false",
        samplerYcbcrFeature ? "true" : "false",
        supportsSamplerYcbcrExtension ? "true" : "false",
        supportsExternalMemoryExtension ? "true" : "false",
        supportsDedicatedAllocationExtension ? "true" : "false",
        supportsMemoryRequirements2Extension ? "true" : "false",
        supportsBindMemory2Extension ? "true" : "false",
        supportsMaintenance1Extension ? "true" : "false");
    if (supportsNativeVideoGpu) {
        requestedExtensions.push_back(VK_ANDROID_EXTERNAL_MEMORY_ANDROID_HARDWARE_BUFFER_EXTENSION_NAME);
        requestedSamplerYcbcrFeatures.samplerYcbcrConversion = VK_TRUE;
        if (!usesCoreVulkan11Dependencies) {
            requestedExtensions.push_back(VK_KHR_SAMPLER_YCBCR_CONVERSION_EXTENSION_NAME);
            requestedExtensions.push_back(VK_KHR_EXTERNAL_MEMORY_EXTENSION_NAME);
            requestedExtensions.push_back(VK_KHR_BIND_MEMORY_2_EXTENSION_NAME);
            requestedExtensions.push_back(VK_KHR_MAINTENANCE1_EXTENSION_NAME);
        }
    }
#endif

#if CC_SWAPPY_ENABLED
    uint32_t swappyRequiredExtensionCount = 0;
    SwappyVk_determineDeviceExtensions(_gpuContext->physicalDevice, availableExtensionCount,
                                       _gpuDevice->extensions.data(), &swappyRequiredExtensionCount, nullptr);
    ccstd::vector<char *> swappyRequiredExtensions(swappyRequiredExtensionCount);
    ccstd::vector<char> swappyRequiredExtensionsData(swappyRequiredExtensionCount * (VK_MAX_EXTENSION_NAME_SIZE + 1));
    for (uint32_t i = 0; i < swappyRequiredExtensionCount; i++) {
        swappyRequiredExtensions[i] = &swappyRequiredExtensionsData[i * (VK_MAX_EXTENSION_NAME_SIZE + 1)];
    }
    SwappyVk_determineDeviceExtensions(_gpuContext->physicalDevice, availableExtensionCount,
                                       _gpuDevice->extensions.data(), &swappyRequiredExtensionCount, swappyRequiredExtensions.data());
    ccstd::vector<ccstd::string> swappyRequiredExtList(swappyRequiredExtensionCount);

    for (size_t i = 0; i < swappyRequiredExtensionCount; ++i) {
        swappyRequiredExtList[i] = swappyRequiredExtensions[i];
        requestedExtensions.push_back(swappyRequiredExtList[i].c_str());
    }
#endif

    // just filter out the unsupported layers & extensions
    for (const char *layer : requestedLayers) {
        if (isLayerSupported(layer, _gpuDevice->layers)) {
            _layers.push_back(layer);
        }
    }
    for (const char *extension : requestedExtensions) {
        if (isExtensionSupported(extension, _gpuDevice->extensions)) {
            _extensions.push_back(extension);
        }
    }

    // prepare the device queues
    uint32_t queueFamilyPropertiesCount = utils::toUint(_gpuContext->queueFamilyProperties.size());
    ccstd::vector<VkDeviceQueueCreateInfo> queueCreateInfos(queueFamilyPropertiesCount, {VK_STRUCTURE_TYPE_DEVICE_QUEUE_CREATE_INFO});
    ccstd::vector<ccstd::vector<float>> queuePriorities(queueFamilyPropertiesCount);

    for (uint32_t queueFamilyIndex = 0U; queueFamilyIndex < queueFamilyPropertiesCount; ++queueFamilyIndex) {
        const VkQueueFamilyProperties &queueFamilyProperty = _gpuContext->queueFamilyProperties[queueFamilyIndex];

        queuePriorities[queueFamilyIndex].resize(queueFamilyProperty.queueCount, 1.0F);

        VkDeviceQueueCreateInfo &queueCreateInfo = queueCreateInfos[queueFamilyIndex];

        queueCreateInfo.queueFamilyIndex = queueFamilyIndex;
        queueCreateInfo.queueCount = queueFamilyProperty.queueCount;
        queueCreateInfo.pQueuePriorities = queuePriorities[queueFamilyIndex].data();
    }

    VkDeviceCreateInfo deviceCreateInfo{VK_STRUCTURE_TYPE_DEVICE_CREATE_INFO};

    deviceCreateInfo.queueCreateInfoCount = utils::toUint(queueCreateInfos.size());
    deviceCreateInfo.pQueueCreateInfos = queueCreateInfos.data();
    deviceCreateInfo.enabledLayerCount = utils::toUint(_layers.size());
    deviceCreateInfo.ppEnabledLayerNames = _layers.data();
    deviceCreateInfo.enabledExtensionCount = utils::toUint(_extensions.size());
    deviceCreateInfo.ppEnabledExtensionNames = _extensions.data();
    if (_gpuDevice->minorVersion < 1 && !_gpuContext->checkExtension(VK_KHR_GET_PHYSICAL_DEVICE_PROPERTIES_2_EXTENSION_NAME)) {
        deviceCreateInfo.pEnabledFeatures = &requestedFeatures2.features;
    } else {
        deviceCreateInfo.pNext = &requestedFeatures2;
        if (_gpuDevice->minorVersion >= 2) {
#if defined(VK_USE_PLATFORM_ANDROID_KHR)
            requestedVulkan11Features.samplerYcbcrConversion = supportsNativeVideoGpu ? VK_TRUE : VK_FALSE;
#endif
            requestedFeatures2.pNext = &requestedVulkan11Features;
            requestedVulkan11Features.pNext = &requestedVulkan12Features;
#if defined(VK_USE_PLATFORM_ANDROID_KHR)
        } else if (supportsNativeVideoGpu) {
            requestedFeatures2.pNext = &requestedSamplerYcbcrFeatures;
#endif
        }
    }

    if (_xr) {
        _gpuDevice->vkDevice = _xr->createXRVulkanDevice(&deviceCreateInfo);
    } else {
        VK_CHECK(vkCreateDevice(_gpuContext->physicalDevice, &deviceCreateInfo, nullptr, &_gpuDevice->vkDevice));
    }
    volkLoadDevice(_gpuDevice->vkDevice);

#if defined(VK_USE_PLATFORM_ANDROID_KHR)
    CC_LOG_INFO("[NativeVideoGPU] Vulkan enabled supported=%s ahb=%s samplerYcbcrFeature=%s",
                supportsNativeVideoGpu ? "true" : "false",
                checkExtension(VK_ANDROID_EXTERNAL_MEMORY_ANDROID_HARDWARE_BUFFER_EXTENSION_NAME) ? "true" : "false",
                supportsNativeVideoGpu ? "true" : "false");
#endif

    SPIRVUtils::getInstance()->initialize(static_cast<int>(_gpuDevice->minorVersion));

    ///////////////////// Gather Device Properties /////////////////////

    auto findPreferredDepthFormat = [this](const VkFormat *formats, uint32_t count, VkFormat *pFormat) {
        for (uint32_t i = 0; i < count; ++i) {
            VkFormat format = formats[i];
            VkFormatProperties formatProperties;
            vkGetPhysicalDeviceFormatProperties(_gpuContext->physicalDevice, format, &formatProperties);
            // Format must support depth stencil attachment for optimal tiling
            if (formatProperties.optimalTilingFeatures & VK_FORMAT_FEATURE_DEPTH_STENCIL_ATTACHMENT_BIT) {
                if (formatProperties.optimalTilingFeatures & VK_FORMAT_FEATURE_SAMPLED_IMAGE_BIT) {
                    *pFormat = format;
                    break;
                }
            }
        }
    };

    VkFormat depthFormatPriorityList[]{
        VK_FORMAT_D32_SFLOAT,
        VK_FORMAT_X8_D24_UNORM_PACK32,
        VK_FORMAT_D16_UNORM,
    };
    findPreferredDepthFormat(depthFormatPriorityList, 3, &_gpuDevice->depthFormat);

    VkFormat depthStencilFormatPriorityList[]{
        VK_FORMAT_D24_UNORM_S8_UINT,
        VK_FORMAT_D32_SFLOAT_S8_UINT,
        VK_FORMAT_D16_UNORM_S8_UINT,
    };
    findPreferredDepthFormat(depthStencilFormatPriorityList, 3, &_gpuDevice->depthStencilFormat);

    initDeviceFeature();
    initFormatFeature();

    ccstd::string compressedFmts;

    if (getFormatFeatures(Format::BC1_SRGB_ALPHA) != FormatFeature::NONE) {
        compressedFmts += "dxt ";
    }

    if (getFormatFeatures(Format::ETC2_RGBA8) != FormatFeature::NONE) {
        compressedFmts += "etc2 ";
    }

    if (getFormatFeatures(Format::ASTC_RGBA_4X4) != FormatFeature::NONE) {
        compressedFmts += "astc ";
    }

    if (getFormatFeatures(Format::PVRTC_RGBA2) != FormatFeature::NONE) {
        compressedFmts += "pvrtc ";
    }

    _gpuDevice->useMultiDrawIndirect = deviceFeatures.multiDrawIndirect;
    _gpuDevice->useDescriptorUpdateTemplate = _gpuDevice->minorVersion > 0 || checkExtension(VK_KHR_DESCRIPTOR_UPDATE_TEMPLATE_EXTENSION_NAME);

    if (_gpuDevice->minorVersion > 1) {
        _gpuDevice->createRenderPass2 = vkCreateRenderPass2;
    } else if (checkExtension(VK_KHR_CREATE_RENDERPASS_2_EXTENSION_NAME)) {
        _gpuDevice->createRenderPass2 = vkCreateRenderPass2KHR;
    } else {
        _gpuDevice->createRenderPass2 = vkCreateRenderPass2KHRFallback;
    }

    const VkPhysicalDeviceLimits &limits = _gpuContext->physicalDeviceProperties.limits;
    _caps.maxVertexAttributes = limits.maxVertexInputAttributes;
    _caps.maxVertexUniformVectors = limits.maxUniformBufferRange / 16;
    _caps.maxFragmentUniformVectors = limits.maxUniformBufferRange / 16;
    _caps.maxUniformBufferBindings = limits.maxDescriptorSetUniformBuffers;
    _caps.maxUniformBlockSize = limits.maxUniformBufferRange;
    _caps.maxShaderStorageBlockSize = limits.maxStorageBufferRange;
    _caps.maxShaderStorageBufferBindings = limits.maxDescriptorSetStorageBuffers;
    _caps.maxTextureUnits = limits.maxDescriptorSetSampledImages;
    _caps.maxVertexTextureUnits = limits.maxPerStageDescriptorSampledImages;
    _caps.maxColorRenderTargets = limits.maxColorAttachments;
    _caps.maxTextureSize = limits.maxImageDimension2D;
    _caps.maxCubeMapTextureSize = limits.maxImageDimensionCube;
    _caps.maxArrayTextureLayers = limits.maxImageArrayLayers;
    _caps.max3DTextureSize = limits.maxImageDimension3D;
    _caps.uboOffsetAlignment = utils::toUint(limits.minUniformBufferOffsetAlignment);
    // compute shaders
    _caps.maxComputeSharedMemorySize = limits.maxComputeSharedMemorySize;
    _caps.maxComputeWorkGroupInvocations = limits.maxComputeWorkGroupInvocations;
    _caps.maxComputeWorkGroupCount = {limits.maxComputeWorkGroupCount[0], limits.maxComputeWorkGroupCount[1], limits.maxComputeWorkGroupCount[2]};
    _caps.maxComputeWorkGroupSize = {limits.maxComputeWorkGroupSize[0], limits.maxComputeWorkGroupSize[1], limits.maxComputeWorkGroupSize[2]};
#if defined(VK_USE_PLATFORM_ANDROID_KHR)
    // UNASSIGNED-BestPractices-vkCreateComputePipelines-compute-work-group-size
    _caps.maxComputeWorkGroupInvocations = std::min(_caps.maxComputeWorkGroupInvocations, 64U);
#endif // defined(VK_USE_PLATFORM_ANDROID_KHR)
    initExtensionCapability();

    ///////////////////// Resource Initialization /////////////////////

    QueueInfo queueInfo;
    queueInfo.type = QueueType::GRAPHICS;
    _queue = createQueue(queueInfo);

    QueryPoolInfo queryPoolInfo{QueryType::OCCLUSION, DEFAULT_MAX_QUERY_OBJECTS, false};
    _queryPool = createQueryPool(queryPoolInfo);

    CommandBufferInfo cmdBuffInfo;
    cmdBuffInfo.type = CommandBufferType::PRIMARY;
    cmdBuffInfo.queue = _queue;
    _cmdBuff = createCommandBuffer(cmdBuffInfo);

    VmaAllocatorCreateInfo allocatorInfo{};
    allocatorInfo.physicalDevice = _gpuContext->physicalDevice;
    allocatorInfo.device = _gpuDevice->vkDevice;
    allocatorInfo.instance = _gpuContext->vkInstance;

    VmaVulkanFunctions vmaVulkanFunc{};
    vmaVulkanFunc.vkAllocateMemory = vkAllocateMemory;
    vmaVulkanFunc.vkBindBufferMemory = vkBindBufferMemory;
    vmaVulkanFunc.vkBindImageMemory = vkBindImageMemory;
    vmaVulkanFunc.vkCreateBuffer = vkCreateBuffer;
    vmaVulkanFunc.vkCreateImage = vkCreateImage;
    vmaVulkanFunc.vkDestroyBuffer = vkDestroyBuffer;
    vmaVulkanFunc.vkDestroyImage = vkDestroyImage;
    vmaVulkanFunc.vkFlushMappedMemoryRanges = vkFlushMappedMemoryRanges;
    vmaVulkanFunc.vkFreeMemory = vkFreeMemory;
    vmaVulkanFunc.vkGetBufferMemoryRequirements = vkGetBufferMemoryRequirements;
    vmaVulkanFunc.vkGetImageMemoryRequirements = vkGetImageMemoryRequirements;
    vmaVulkanFunc.vkGetPhysicalDeviceMemoryProperties = vkGetPhysicalDeviceMemoryProperties;
    vmaVulkanFunc.vkGetPhysicalDeviceProperties = vkGetPhysicalDeviceProperties;
    vmaVulkanFunc.vkInvalidateMappedMemoryRanges = vkInvalidateMappedMemoryRanges;
    vmaVulkanFunc.vkMapMemory = vkMapMemory;
    vmaVulkanFunc.vkUnmapMemory = vkUnmapMemory;
    vmaVulkanFunc.vkCmdCopyBuffer = vkCmdCopyBuffer;

    if (_gpuDevice->minorVersion > 0) {
        allocatorInfo.flags |= VMA_ALLOCATOR_CREATE_KHR_DEDICATED_ALLOCATION_BIT;
        vmaVulkanFunc.vkGetBufferMemoryRequirements2KHR = vkGetBufferMemoryRequirements2;
        vmaVulkanFunc.vkGetImageMemoryRequirements2KHR = vkGetImageMemoryRequirements2;
        vmaVulkanFunc.vkBindBufferMemory2KHR = vkBindBufferMemory2;
        vmaVulkanFunc.vkBindImageMemory2KHR = vkBindImageMemory2;
    } else {
        if (checkExtension(VK_KHR_DEDICATED_ALLOCATION_EXTENSION_NAME) &&
            checkExtension(VK_KHR_GET_MEMORY_REQUIREMENTS_2_EXTENSION_NAME)) {
            allocatorInfo.flags |= VMA_ALLOCATOR_CREATE_KHR_DEDICATED_ALLOCATION_BIT;
            vmaVulkanFunc.vkGetBufferMemoryRequirements2KHR = vkGetBufferMemoryRequirements2KHR;
            vmaVulkanFunc.vkGetImageMemoryRequirements2KHR = vkGetImageMemoryRequirements2KHR;
        }
        if (checkExtension(VK_KHR_BIND_MEMORY_2_EXTENSION_NAME)) {
            vmaVulkanFunc.vkBindBufferMemory2KHR = vkBindBufferMemory2KHR;
            vmaVulkanFunc.vkBindImageMemory2KHR = vkBindImageMemory2KHR;
        }
    }
    if (checkExtension(VK_EXT_MEMORY_BUDGET_EXTENSION_NAME)) {
        if (_gpuDevice->minorVersion > 0) {
            vmaVulkanFunc.vkGetPhysicalDeviceMemoryProperties2KHR = vkGetPhysicalDeviceMemoryProperties2;
        } else if (checkExtension(VK_KHR_GET_PHYSICAL_DEVICE_PROPERTIES_2_EXTENSION_NAME)) {
            vmaVulkanFunc.vkGetPhysicalDeviceMemoryProperties2KHR = vkGetPhysicalDeviceMemoryProperties2KHR;
        }
    }

    allocatorInfo.pVulkanFunctions = &vmaVulkanFunc;

    VK_CHECK(vmaCreateAllocator(&allocatorInfo, &_gpuDevice->memoryAllocator));

    uint32_t backBufferCount = _gpuDevice->backBufferCount;
    for (uint32_t i = 0U; i < backBufferCount; i++) {
        _gpuFencePools.push_back(std::make_unique<CCVKGPUFencePool>(_gpuDevice.get()));
        _gpuRecycleBins.push_back(std::make_unique<CCVKGPURecycleBin>(_gpuDevice.get()));
        _gpuStagingBufferPools.push_back(std::make_unique<CCVKGPUStagingBufferPool>(_gpuDevice.get()));
    }
#if defined(VK_USE_PLATFORM_ANDROID_KHR)
    _nativeVideoVulkanState = std::make_unique<NativeVideoVulkanState>();
    resizeAndroidVideoInFlight(backBufferCount);
#endif

    _gpuBufferHub = std::make_unique<CCVKGPUBufferHub>(_gpuDevice.get());
    _gpuIAHub = std::make_unique<CCVKGPUInputAssemblerHub>(_gpuDevice.get());
    _gpuTransportHub = std::make_unique<CCVKGPUTransportHub>(_gpuDevice.get(), static_cast<CCVKQueue *>(_queue)->gpuQueue());
    _gpuDescriptorHub = std::make_unique<CCVKGPUDescriptorHub>(_gpuDevice.get());
    _gpuSemaphorePool = std::make_unique<CCVKGPUSemaphorePool>(_gpuDevice.get());
    _gpuBarrierManager = std::make_unique<CCVKGPUBarrierManager>(_gpuDevice.get());
    _gpuDescriptorSetHub = std::make_unique<CCVKGPUDescriptorSetHub>(_gpuDevice.get());

    _gpuDevice->defaultSampler = ccnew CCVKGPUSampler();
    _gpuDevice->defaultSampler->init();

    _gpuDevice->defaultTexture = ccnew CCVKGPUTexture();
    _gpuDevice->defaultTexture->format = Format::RGBA8;
    _gpuDevice->defaultTexture->usage = TextureUsageBit::SAMPLED | TextureUsage::STORAGE;
    _gpuDevice->defaultTexture->width = _gpuDevice->defaultTexture->height = 1U;
    _gpuDevice->defaultTexture->size = formatSize(Format::RGBA8, 1U, 1U, 1U);
    _gpuDevice->defaultTexture->init();

    _gpuDevice->defaultTextureView = ccnew CCVKGPUTextureView();
    _gpuDevice->defaultTextureView->gpuTexture = _gpuDevice->defaultTexture;
    _gpuDevice->defaultTextureView->format = Format::RGBA8;
    _gpuDevice->defaultTextureView->init();

    ThsvsImageBarrier barrier{};
    barrier.nextAccessCount = 1;
    barrier.pNextAccesses = getAccessType(AccessFlagBit::VERTEX_SHADER_READ_TEXTURE);
    barrier.image = _gpuDevice->defaultTexture->vkImage;
    barrier.srcQueueFamilyIndex = VK_QUEUE_FAMILY_IGNORED;
    barrier.dstQueueFamilyIndex = VK_QUEUE_FAMILY_IGNORED;
    barrier.subresourceRange.aspectMask = VK_IMAGE_ASPECT_COLOR_BIT;
    barrier.subresourceRange.levelCount = VK_REMAINING_MIP_LEVELS;
    barrier.subresourceRange.layerCount = VK_REMAINING_ARRAY_LAYERS;
    gpuTransportHub()->checkIn(
        [&barrier](const CCVKGPUCommandBuffer *gpuCommandBuffer) {
            cmdFuncCCVKImageMemoryBarrier(gpuCommandBuffer, barrier);
        },
        true);

    _gpuDevice->defaultBuffer = ccnew CCVKGPUBuffer();
    _gpuDevice->defaultBuffer->usage = BufferUsage::UNIFORM | BufferUsage::STORAGE;
    _gpuDevice->defaultBuffer->memUsage = MemoryUsage::HOST | MemoryUsage::DEVICE;
    _gpuDevice->defaultBuffer->size = _gpuDevice->defaultBuffer->stride = 16U;
    _gpuDevice->defaultBuffer->count = 1U;
    _gpuDevice->defaultBuffer->init();

    getAccessTypes(AccessFlagBit::COLOR_ATTACHMENT_WRITE, _gpuDevice->defaultColorBarrier.nextAccesses);
    cmdFuncCCVKCreateGeneralBarrier(this, &_gpuDevice->defaultColorBarrier);

    getAccessTypes(AccessFlagBit::DEPTH_STENCIL_ATTACHMENT_WRITE, _gpuDevice->defaultDepthStencilBarrier.nextAccesses);
    cmdFuncCCVKCreateGeneralBarrier(this, &_gpuDevice->defaultDepthStencilBarrier);

    _pipelineCache = std::make_unique<CCVKPipelineCache>();
    _pipelineCache->init(_gpuDevice->vkDevice);

    ///////////////////// Print Debug Info /////////////////////

    ccstd::string instanceLayers;
    ccstd::string instanceExtensions;
    ccstd::string deviceLayers;
    ccstd::string deviceExtensions;
    for (const char *layer : _gpuContext->layers) {
        instanceLayers += layer + ccstd::string(" ");
    }
    for (const char *extension : _gpuContext->extensions) {
        instanceExtensions += extension + ccstd::string(" ");
    }
    for (const char *layer : _layers) {
        deviceLayers += layer + ccstd::string(" ");
    }
    for (const char *extension : _extensions) {
        deviceExtensions += extension + ccstd::string(" ");
    }

    uint32_t apiVersion = _gpuContext->physicalDeviceProperties.apiVersion;
    _renderer = _gpuContext->physicalDeviceProperties.deviceName;
    _vendor = mapVendorName(_gpuContext->physicalDeviceProperties.vendorID);
    _version = StringUtil::format("%d.%d.%d", VK_VERSION_MAJOR(apiVersion),
                                  VK_VERSION_MINOR(apiVersion), VK_VERSION_PATCH(apiVersion));

    CC_LOG_INFO("Vulkan device initialized.");
    CC_LOG_INFO("RENDERER: %s", _renderer.c_str());
    CC_LOG_INFO("VENDOR: %s", _vendor.c_str());
    CC_LOG_INFO("VERSION: %s", _version.c_str());
    CC_LOG_INFO("INSTANCE_LAYERS: %s", instanceLayers.c_str());
    CC_LOG_INFO("INSTANCE_EXTENSIONS: %s", instanceExtensions.c_str());
    CC_LOG_INFO("DEVICE_LAYERS: %s", deviceLayers.c_str());
    CC_LOG_INFO("DEVICE_EXTENSIONS: %s", deviceExtensions.c_str());
    CC_LOG_INFO("COMPRESSED_FORMATS: %s", compressedFmts.c_str());

    if (_xr) {
        cc::gfx::CCVKGPUQueue *vkQueue = static_cast<cc::gfx::CCVKQueue *>(getQueue())->gpuQueue();
        _xr->setXRConfig(xr::XRConfigKey::VK_QUEUE_FAMILY_INDEX, static_cast<int>(vkQueue->queueFamilyIndex));
        _xr->postGFXDeviceInitialize(_api);
    }
    return true;
}

void CCVKDevice::doDestroy() {
    waitAllFences();

#if defined(VK_USE_PLATFORM_ANDROID_KHR)
    _nativeVideoVulkanState.reset();
#endif

    SPIRVUtils::getInstance()->destroy();

    if (_gpuDevice) {
        _gpuDevice->defaultBuffer = nullptr;
        _gpuDevice->defaultTexture = nullptr;
        _gpuDevice->defaultTextureView = nullptr;
        _gpuDevice->defaultSampler = nullptr;
    }

    CC_SAFE_DESTROY_AND_DELETE(_queryPool)
    CC_SAFE_DESTROY_AND_DELETE(_queue)
    CC_SAFE_DESTROY_AND_DELETE(_cmdBuff)

    _gpuStagingBufferPools.clear();
    _gpuFencePools.clear();

    _gpuBufferHub = nullptr;
    _gpuTransportHub = nullptr;
    _gpuSemaphorePool = nullptr;
    _gpuDescriptorHub = nullptr;
    _gpuBarrierManager = nullptr;
    _gpuDescriptorSetHub = nullptr;
    _gpuIAHub = nullptr;

    if (_gpuDevice) {
        uint32_t backBufferCount = _gpuDevice->backBufferCount;
        for (uint32_t i = 0U; i < backBufferCount; i++) {
            _gpuRecycleBins[i]->clear();
        }
    }
    _gpuStagingBufferPools.clear();
    _gpuRecycleBins.clear();
    _gpuFencePools.clear();

    if (_gpuDevice) {
        _pipelineCache.reset();

        if (_gpuDevice->memoryAllocator != VK_NULL_HANDLE) {
            VmaStats stats;
            vmaCalculateStats(_gpuDevice->memoryAllocator, &stats);
            CC_LOG_INFO("Total device memory leaked: %d bytes.", stats.total.usedBytes);
            CC_ASSERT(!_memoryStatus.bufferSize);  // Buffer memory leaked.
            CC_ASSERT(!_memoryStatus.textureSize); // Texture memory leaked.

            vmaDestroyAllocator(_gpuDevice->memoryAllocator);
            _gpuDevice->memoryAllocator = VK_NULL_HANDLE;
        }

        for (auto it = _gpuDevice->_commandBufferPools.begin(); it != _gpuDevice->_commandBufferPools.end(); ++it) {
            CC_SAFE_DELETE(it->second)
        }
        _gpuDevice->_commandBufferPools.clear();
        _gpuDevice->_descriptorSetPools.clear();

        if (_gpuDevice->vkDevice != VK_NULL_HANDLE) {
            vkDestroyDevice(_gpuDevice->vkDevice, nullptr);
            _gpuDevice->vkDevice = VK_NULL_HANDLE;
        }

        _gpuDevice = nullptr;
    }

    _gpuContext = nullptr;
}

namespace {
ccstd::vector<VkSwapchainKHR> vkSwapchains;
ccstd::vector<uint32_t> vkSwapchainIndices;
ccstd::vector<CCVKGPUSwapchain *> gpuSwapchains;
ccstd::vector<VkImageMemoryBarrier> vkAcquireBarriers;
ccstd::vector<VkImageMemoryBarrier> vkPresentBarriers;

VkImageMemoryBarrier acquireBarrier{
    VK_STRUCTURE_TYPE_IMAGE_MEMORY_BARRIER,
    nullptr,
    0,
    VK_ACCESS_COLOR_ATTACHMENT_WRITE_BIT,
    VK_IMAGE_LAYOUT_PRESENT_SRC_KHR,
    VK_IMAGE_LAYOUT_COLOR_ATTACHMENT_OPTIMAL,
    VK_QUEUE_FAMILY_IGNORED,
    VK_QUEUE_FAMILY_IGNORED,
    0, // NOLINT(modernize-use-nullptr) platform dependent type
    {VK_IMAGE_ASPECT_COLOR_BIT, 0, 1, 0, 1},
};
VkImageMemoryBarrier presentBarrier{
    VK_STRUCTURE_TYPE_IMAGE_MEMORY_BARRIER,
    nullptr,
    VK_ACCESS_COLOR_ATTACHMENT_WRITE_BIT,
    0,
    VK_IMAGE_LAYOUT_COLOR_ATTACHMENT_OPTIMAL,
    VK_IMAGE_LAYOUT_PRESENT_SRC_KHR,
    VK_QUEUE_FAMILY_IGNORED,
    VK_QUEUE_FAMILY_IGNORED,
    0, // NOLINT(modernize-use-nullptr) platform dependent type
    {VK_IMAGE_ASPECT_COLOR_BIT, 0, 1, 0, 1},
};
} // namespace

void CCVKDevice::acquire(Swapchain *const *swapchains, uint32_t count) {
    if (_onAcquire) _onAcquire->execute();

    auto *queue = static_cast<CCVKQueue *>(_queue);
    queue->gpuQueue()->lastSignaledSemaphores.clear();
    vkSwapchainIndices.clear();
    gpuSwapchains.clear();
    vkSwapchains.clear();
    vkAcquireBarriers.resize(count, acquireBarrier);
    vkPresentBarriers.resize(count, presentBarrier);
    for (uint32_t i = 0U; i < count; ++i) {
        auto *swapchain = static_cast<CCVKSwapchain *>(swapchains[i]);
        if (swapchain->gpuSwapchain()->lastPresentResult == VK_NOT_READY) {
            if (!swapchain->checkSwapchainStatus()) {
                continue;
            }
        }

        if (_xr) {
            xr::XRSwapchain xrSwapchain = _xr->doGFXDeviceAcquire(_api);
            swapchain->gpuSwapchain()->curImageIndex = xrSwapchain.swapchainImageIndex;
        }
        if (swapchain->gpuSwapchain()->vkSwapchain) {
            vkSwapchains.push_back(swapchain->gpuSwapchain()->vkSwapchain);
        }
        if (swapchain->gpuSwapchain()) {
            gpuSwapchains.push_back(swapchain->gpuSwapchain());
        }
        vkSwapchainIndices.push_back(swapchain->gpuSwapchain()->curImageIndex);
    }

    _gpuDescriptorSetHub->flush();
    _gpuSemaphorePool->reset();

    for (uint32_t i = 0; i < vkSwapchains.size(); ++i) {
        VkSemaphore acquireSemaphore = _gpuSemaphorePool->alloc();
        VkResult res = vkAcquireNextImageKHR(_gpuDevice->vkDevice, vkSwapchains[i], ~0ULL,
                                             acquireSemaphore, VK_NULL_HANDLE, &vkSwapchainIndices[i]);
        CC_ASSERT(res == VK_SUCCESS || res == VK_SUBOPTIMAL_KHR);
        gpuSwapchains[i]->curImageIndex = vkSwapchainIndices[i];
        queue->gpuQueue()->lastSignaledSemaphores.push_back(acquireSemaphore);

        vkAcquireBarriers[i].image = gpuSwapchains[i]->swapchainImages[vkSwapchainIndices[i]];
        vkPresentBarriers[i].image = gpuSwapchains[i]->swapchainImages[vkSwapchainIndices[i]];
    }

    if (this->_options.enableBarrierDeduce) {
        _gpuTransportHub->checkIn(
            [&](const CCVKGPUCommandBuffer *gpuCommandBuffer) {
                vkCmdPipelineBarrier(gpuCommandBuffer->vkCommandBuffer, VK_PIPELINE_STAGE_TOP_OF_PIPE_BIT, VK_PIPELINE_STAGE_COLOR_ATTACHMENT_OUTPUT_BIT,
                                     0, 0, nullptr, 0, nullptr, utils::toUint(vkSwapchains.size()), vkAcquireBarriers.data());
            },
            false, false);

        _gpuTransportHub->checkIn(
            [&](const CCVKGPUCommandBuffer *gpuCommandBuffer) {
                vkCmdPipelineBarrier(gpuCommandBuffer->vkCommandBuffer, VK_PIPELINE_STAGE_COLOR_ATTACHMENT_OUTPUT_BIT, VK_PIPELINE_STAGE_BOTTOM_OF_PIPE_BIT,
                                     0, 0, nullptr, 0, nullptr, utils::toUint(vkSwapchains.size()), vkPresentBarriers.data());
            },
            false, true);
    }
}

void CCVKDevice::present() {
    CC_PROFILE(CCVKDevicePresent);
    bool isGFXDeviceNeedsPresent = _xr ? _xr->isGFXDeviceNeedsPresent(_api) : true;
    auto *queue = static_cast<CCVKQueue *>(_queue);
    _numDrawCalls = queue->_numDrawCalls;
    _numInstances = queue->_numInstances;
    _numTriangles = queue->_numTriangles;
    queue->_numDrawCalls = 0;
    queue->_numInstances = 0;
    queue->_numTriangles = 0;

    if (!_gpuTransportHub->empty(false)) _gpuTransportHub->packageForFlight(false);
    if (!_gpuTransportHub->empty(true)) _gpuTransportHub->packageForFlight(true);

#if CC_SWAPPY_ENABLED
    // tripple buffer?
    // static vector<uint8_t> queueFmlIdxBuff(_gpuDevice->backBufferCount);
    // std::iota(std::begin(queueFmlIdxBuff), std::end(queueFmlIdxBuff), 0);
    SwappyVk_setQueueFamilyIndex(_gpuDevice->vkDevice, queue->gpuQueue()->vkQueue, queue->gpuQueue()->queueFamilyIndex);
    auto vkCCPresentFunc = SwappyVk_queuePresent;
#else
    auto vkCCPresentFunc = vkQueuePresentKHR;
#endif

    if (!vkSwapchains.empty()) { // don't present if not acquired
        VkPresentInfoKHR presentInfo{VK_STRUCTURE_TYPE_PRESENT_INFO_KHR};
        presentInfo.waitSemaphoreCount = utils::toUint(queue->gpuQueue()->lastSignaledSemaphores.size());
        presentInfo.pWaitSemaphores = queue->gpuQueue()->lastSignaledSemaphores.data();
        presentInfo.swapchainCount = utils::toUint(vkSwapchains.size());
        presentInfo.pSwapchains = vkSwapchains.data();
        presentInfo.pImageIndices = vkSwapchainIndices.data();

        VkResult res = !isGFXDeviceNeedsPresent ? VK_SUCCESS : vkCCPresentFunc(queue->gpuQueue()->vkQueue, &presentInfo);
        for (auto *gpuSwapchain : gpuSwapchains) {
            gpuSwapchain->lastPresentResult = res;
        }
    }

    _gpuDevice->curBackBufferIndex = (_gpuDevice->curBackBufferIndex + 1) % _gpuDevice->backBufferCount;

    uint32_t fenceCount = gpuFencePool()->size();
    if (fenceCount) {
        VK_CHECK(vkWaitForFences(_gpuDevice->vkDevice, fenceCount,
                                 gpuFencePool()->data(), VK_TRUE, DEFAULT_TIMEOUT));
    }

#if defined(VK_USE_PLATFORM_ANDROID_KHR)
    clearAndroidVideoInFlight(_gpuDevice->curBackBufferIndex);
#endif
    gpuFencePool()->reset();
    gpuRecycleBin()->clear();
    gpuStagingBufferPool()->reset();
    gpuStagingBufferPool()->shrinkSize();
    if (_xr) {
        _xr->postGFXDevicePresent(_api);
    }
}

void CCVKDevice::frameSync() {
}

CCVKGPUFencePool *CCVKDevice::gpuFencePool() { return _gpuFencePools[_gpuDevice->curBackBufferIndex].get(); }
CCVKGPURecycleBin *CCVKDevice::gpuRecycleBin() { return _gpuRecycleBins[_gpuDevice->curBackBufferIndex].get(); }
CCVKGPUStagingBufferPool *CCVKDevice::gpuStagingBufferPool() { return _gpuStagingBufferPools[_gpuDevice->curBackBufferIndex].get(); }

void CCVKDevice::waitAllFences() {
    static ccstd::vector<VkFence> fences;
    fences.clear();

    for (auto &fencePool : _gpuFencePools) {
        fences.insert(fences.end(), fencePool->data(), fencePool->data() + fencePool->size());
    }

    if (!fences.empty()) {
        VK_CHECK(vkWaitForFences(_gpuDevice->vkDevice, utils::toUint(fences.size()), fences.data(), VK_TRUE, DEFAULT_TIMEOUT));

        for (auto &fencePool : _gpuFencePools) {
            fencePool->reset();
        }
    }
}

#if defined(VK_USE_PLATFORM_ANDROID_KHR)
namespace {

bool nativeVideoComponentMappingEquals(const VkComponentMapping &lhs,
                                       const VkComponentMapping &rhs) {
    return lhs.r == rhs.r && lhs.g == rhs.g && lhs.b == rhs.b && lhs.a == rhs.a;
}

struct NativeVideoCropPushConstants {
    float offsetX{0.F};
    float offsetY{0.F};
    float scaleX{1.F};
    float scaleY{1.F};
};

struct NativeVideoPipelineResource {
    VkDevice device{VK_NULL_HANDLE};
    VkFormat sourceFormat{VK_FORMAT_UNDEFINED};
    uint64_t externalFormat{0};
    VkSamplerYcbcrModelConversion model{VK_SAMPLER_YCBCR_MODEL_CONVERSION_RGB_IDENTITY};
    VkSamplerYcbcrRange range{VK_SAMPLER_YCBCR_RANGE_ITU_FULL};
    VkComponentMapping components{};
    VkChromaLocation xChromaOffset{VK_CHROMA_LOCATION_COSITED_EVEN};
    VkChromaLocation yChromaOffset{VK_CHROMA_LOCATION_COSITED_EVEN};
    VkFilter filter{VK_FILTER_NEAREST};
    VkFormat targetFormat{VK_FORMAT_UNDEFINED};
    VkSamplerYcbcrConversion conversion{VK_NULL_HANDLE};
    VkSampler sampler{VK_NULL_HANDLE};
    VkDescriptorSetLayout descriptorSetLayout{VK_NULL_HANDLE};
    VkPipelineLayout pipelineLayout{VK_NULL_HANDLE};
    VkRenderPass renderPass{VK_NULL_HANDLE};
    VkShaderModule vertexShader{VK_NULL_HANDLE};
    VkShaderModule fragmentShader{VK_NULL_HANDLE};
    VkPipeline pipeline{VK_NULL_HANDLE};

    ~NativeVideoPipelineResource() {
        if (pipeline != VK_NULL_HANDLE) vkDestroyPipeline(device, pipeline, nullptr);
        if (vertexShader != VK_NULL_HANDLE) vkDestroyShaderModule(device, vertexShader, nullptr);
        if (fragmentShader != VK_NULL_HANDLE) vkDestroyShaderModule(device, fragmentShader, nullptr);
        if (renderPass != VK_NULL_HANDLE) vkDestroyRenderPass(device, renderPass, nullptr);
        if (pipelineLayout != VK_NULL_HANDLE) vkDestroyPipelineLayout(device, pipelineLayout, nullptr);
        if (descriptorSetLayout != VK_NULL_HANDLE) vkDestroyDescriptorSetLayout(device, descriptorSetLayout, nullptr);
        if (sampler != VK_NULL_HANDLE) vkDestroySampler(device, sampler, nullptr);
        if (conversion != VK_NULL_HANDLE) vkDestroySamplerYcbcrConversion(device, conversion, nullptr);
    }

    bool matches(const VkAndroidHardwareBufferFormatPropertiesANDROID &properties,
                 VkFilter candidateFilter, VkFormat candidateTargetFormat) const {
        return sourceFormat == properties.format
            && externalFormat == properties.externalFormat
            && model == properties.suggestedYcbcrModel
            && range == properties.suggestedYcbcrRange
            && nativeVideoComponentMappingEquals(
                components, properties.samplerYcbcrConversionComponents)
            && xChromaOffset == properties.suggestedXChromaOffset
            && yChromaOffset == properties.suggestedYChromaOffset
            && filter == candidateFilter
            && targetFormat == candidateTargetFormat;
    }
};

struct NativeVideoImportResource {
    VkDevice device{VK_NULL_HANDLE};
    AHardwareBuffer *hardwareBuffer{nullptr};
    std::shared_ptr<NativeVideoPipelineResource> pipeline;
    VkImage image{VK_NULL_HANDLE};
    VkDeviceMemory memory{VK_NULL_HANDLE};
    VkImageView imageView{VK_NULL_HANDLE};
    VkDescriptorPool descriptorPool{VK_NULL_HANDLE};
    VkDescriptorSet descriptorSet{VK_NULL_HANDLE};

    ~NativeVideoImportResource() {
        if (descriptorPool != VK_NULL_HANDLE) vkDestroyDescriptorPool(device, descriptorPool, nullptr);
        if (imageView != VK_NULL_HANDLE) vkDestroyImageView(device, imageView, nullptr);
        if (image != VK_NULL_HANDLE) vkDestroyImage(device, image, nullptr);
        if (memory != VK_NULL_HANDLE) vkFreeMemory(device, memory, nullptr);
        if (hardwareBuffer != nullptr) androidVideo::hardwareBuffers().release(hardwareBuffer);
    }
};

struct NativeVideoTargetResource {
    VkDevice device{VK_NULL_HANDLE};
    std::shared_ptr<NativeVideoPipelineResource> pipeline;
    VkImage targetImage{VK_NULL_HANDLE};
    VkImageView targetImageView{VK_NULL_HANDLE};
    uint32_t width{0};
    uint32_t height{0};
    VkFramebuffer framebuffer{VK_NULL_HANDLE};

    ~NativeVideoTargetResource() {
        if (framebuffer != VK_NULL_HANDLE) vkDestroyFramebuffer(device, framebuffer, nullptr);
    }
};

struct NativeVideoInFlightResource {
    std::shared_ptr<NativeVideoImportResource> imported;
    std::shared_ptr<NativeVideoTargetResource> target;
    std::shared_ptr<const void> lifetime;
};

} // namespace

struct CCVKDevice::NativeVideoVulkanState {
    ccstd::vector<std::shared_ptr<NativeVideoPipelineResource>> pipelines;
    ccstd::vector<std::shared_ptr<NativeVideoImportResource>> imports;
    ccstd::vector<std::shared_ptr<NativeVideoTargetResource>> targets;
    ccstd::vector<ccstd::vector<std::unique_ptr<NativeVideoInFlightResource>>> inFlight;
    std::mutex retiredBuffersMutex;
    ccstd::vector<AHardwareBuffer *> retiredBuffers;

    ~NativeVideoVulkanState() {
        for (auto *buffer : retiredBuffers) {
            if (buffer != nullptr) androidVideo::hardwareBuffers().release(buffer);
        }
    }
    uint64_t importCacheHits{0};
    uint64_t importCacheMisses{0};
    uint64_t targetCacheHits{0};
    uint64_t targetCacheMisses{0};
};

bool CCVKDevice::validateAndroidHardwareBuffer(const ExternalVideoFrame &frame) {
    return frame.sourceType == ExternalVideoFrameSource::ANDROID_HARDWARE_BUFFER
        && processAndroidHardwareBufferLegacy(frame, nullptr, nullptr);
}

bool CCVKDevice::validateExternalVideoFrame(const ExternalVideoFrame &frame) {
    return validateAndroidHardwareBuffer(frame);
}

bool CCVKDevice::blitExternalVideoFrame(const ExternalVideoFrame &frame, Texture *target,
                                        std::shared_ptr<const void> lifetime) {
    return processAndroidHardwareBuffer(frame, target, std::move(lifetime));
}

void CCVKDevice::releaseExternalVideoFrameTarget(Texture *target) {
    if (!_nativeVideoVulkanState || target == nullptr) {
        return;
    }

    auto *vkTarget = static_cast<CCVKTexture *>(target);
    auto *targetTexture = vkTarget->gpuTexture();
    auto *targetView = vkTarget->gpuTextureView();
    const VkImage targetImage = targetTexture != nullptr ? targetTexture->vkImage : VK_NULL_HANDLE;
    const VkImageView targetImageView = targetView != nullptr ? targetView->vkImageView : VK_NULL_HANDLE;
    for (auto it = _nativeVideoVulkanState->targets.begin();
         it != _nativeVideoVulkanState->targets.end();) {
        const auto &candidate = *it;
        if (candidate->targetImage == targetImage
            || candidate->targetImageView == targetImageView) {
            it = _nativeVideoVulkanState->targets.erase(it);
        } else {
            ++it;
        }
    }
}

void CCVKDevice::resizeAndroidVideoInFlight(uint32_t backBufferCount) {
    if (!_nativeVideoVulkanState) {
        return;
    }
    _nativeVideoVulkanState->inFlight.resize(backBufferCount);
}

void CCVKDevice::clearAndroidVideoInFlight(uint32_t backBufferIndex) {
    if (!_nativeVideoVulkanState
        || backBufferIndex >= _nativeVideoVulkanState->inFlight.size()) {
        return;
    }
    const size_t released = _nativeVideoVulkanState->inFlight[backBufferIndex].size();
    if (released != 0) {
        CC_LOG_INFO("[NativeVideoGPU] in-flight action=clear backBuffer=%u count=%zu",
                    backBufferIndex, released);
        _nativeVideoVulkanState->inFlight[backBufferIndex].clear();
    }
    drainRetiredAndroidVideoBuffers();
}

bool CCVKDevice::queueExternalVideoBufferRetirement(void *source) {
    if (!_nativeVideoVulkanState || !source || !androidVideo::hardwareBuffers().available()) return false;
    auto *buffer = static_cast<AHardwareBuffer *>(source);
    {
        std::lock_guard<std::mutex> lock(_nativeVideoVulkanState->retiredBuffersMutex);
        _nativeVideoVulkanState->retiredBuffers.push_back(buffer);
    }
    CC_LOG_INFO("[NativeVideoGPU] retired buffer queued buffer=%p", source);
    return true;
}

void CCVKDevice::drainRetiredAndroidVideoBuffers() {
    if (!_nativeVideoVulkanState) return;
    ccstd::vector<AHardwareBuffer *> retiredBuffers;
    {
        std::lock_guard<std::mutex> lock(_nativeVideoVulkanState->retiredBuffersMutex);
        retiredBuffers.swap(_nativeVideoVulkanState->retiredBuffers);
    }
    ccstd::vector<AHardwareBuffer *> deferred;
    for (auto *buffer : retiredBuffers) {
        const bool inFlight = std::any_of(
            _nativeVideoVulkanState->inFlight.begin(),
            _nativeVideoVulkanState->inFlight.end(),
            [buffer](const auto &bucket) {
                return std::any_of(bucket.begin(), bucket.end(), [buffer](const auto &resource) {
                    return resource != nullptr && resource->imported != nullptr
                        && resource->imported->hardwareBuffer == buffer;
                });
            });
        if (inFlight) {
            deferred.push_back(buffer);
            continue;
        }
        size_t removed = 0;
        for (auto it = _nativeVideoVulkanState->imports.begin();
             it != _nativeVideoVulkanState->imports.end();) {
            if (*it != nullptr && (*it)->hardwareBuffer == buffer) {
                it = _nativeVideoVulkanState->imports.erase(it);
                ++removed;
            } else {
                ++it;
            }
        }
        CC_LOG_INFO("[NativeVideoGPU] retired buffer drained buffer=%p importsRemoved=%zu",
                    static_cast<void *>(buffer), removed);
        androidVideo::hardwareBuffers().release(buffer);
    }
    if (!deferred.empty()) {
        std::lock_guard<std::mutex> lock(_nativeVideoVulkanState->retiredBuffersMutex);
        _nativeVideoVulkanState->retiredBuffers.insert(
            _nativeVideoVulkanState->retiredBuffers.end(), deferred.begin(), deferred.end());
    }
}

void CCVKDevice::synchronizeAndroidVideoInFlight() {
    if (!_nativeVideoVulkanState) {
        return;
    }

    size_t inFlightCount = 0;
    for (const auto &bucket : _nativeVideoVulkanState->inFlight) {
        inFlightCount += bucket.size();
    }
    if (inFlightCount < 2) {
        return;
    }

    // Flush the high-level frame-bridge command buffer before waiting. The
    // current native-video blit may still be batched there and is not yet
    // represented by a per-backbuffer fence.
    gpuTransportHub()->checkIn(
        [](CCVKGPUCommandBuffer * /*gpuCommandBuffer*/) {}, true);
    waitAllFences();
    for (auto &bucket : _nativeVideoVulkanState->inFlight) {
        bucket.clear();
    }
    CC_LOG_INFO("[NativeVideoGPU] synchronized Android video in-flight frames count=%zu",
                inFlightCount);
}

bool CCVKDevice::processAndroidHardwareBuffer(const ExternalVideoFrame &frame, Texture *target,
                                              std::shared_ptr<const void> lifetime) {
    if (!frame.isValid()
        || frame.sourceType != ExternalVideoFrameSource::ANDROID_HARDWARE_BUFFER
        || target == nullptr
        || !androidVideo::hardwareBuffers().available()
        || !checkExtension(VK_ANDROID_EXTERNAL_MEMORY_ANDROID_HARDWARE_BUFFER_EXTENSION_NAME)
        || vkGetAndroidHardwareBufferPropertiesANDROID == nullptr) {
        CC_LOG_WARNING("[NativeVideoGPU] AHardwareBuffer import unavailable");
        return false;
    }

    auto *vkTarget = static_cast<CCVKTexture *>(target);
    auto *targetTexture = vkTarget->gpuTexture();
    auto *targetView = vkTarget->gpuTextureView();
    if (targetTexture == nullptr || targetView == nullptr
        || targetTexture->vkImage == VK_NULL_HANDLE
        || targetView->vkImageView == VK_NULL_HANDLE
        || target->getFormat() != Format::RGBA8
        || !hasFlag(target->getInfo().usage, TextureUsageBit::COLOR_ATTACHMENT)) {
        CC_LOG_WARNING("[NativeVideoGPU] target RenderTexture is not an RGBA8 color attachment");
        return false;
    }

    auto *hardwareBuffer = static_cast<AHardwareBuffer *>(frame.source);
    AHardwareBuffer_Desc desc{};
    androidVideo::hardwareBuffers().describe(hardwareBuffer, &desc);
    if (desc.width == 0 || desc.height == 0
        || desc.width != frame.allocationWidth || desc.height != frame.allocationHeight
        || targetTexture->width != frame.visibleRect.width
        || targetTexture->height != frame.visibleRect.height
        || (desc.usage & AHARDWAREBUFFER_USAGE_GPU_SAMPLED_IMAGE) == 0) {
        CC_LOG_WARNING("[NativeVideoGPU] AHardwareBuffer frame rejected allocation=%ux%u descriptor=%ux%u crop=(%d,%d %ux%u) target=%ux%u usage=%llu",
                       desc.width, desc.height, frame.allocationWidth, frame.allocationHeight,
                       frame.visibleRect.x, frame.visibleRect.y,
                       frame.visibleRect.width, frame.visibleRect.height,
                       targetTexture->width, targetTexture->height,
                       static_cast<unsigned long long>(desc.usage));
        return false;
    }

    VkAndroidHardwareBufferFormatPropertiesANDROID formatProperties{
        VK_STRUCTURE_TYPE_ANDROID_HARDWARE_BUFFER_FORMAT_PROPERTIES_ANDROID};
    VkAndroidHardwareBufferPropertiesANDROID properties{
        VK_STRUCTURE_TYPE_ANDROID_HARDWARE_BUFFER_PROPERTIES_ANDROID};
    properties.pNext = &formatProperties;
    VkResult result = vkGetAndroidHardwareBufferPropertiesANDROID(
        _gpuDevice->vkDevice, hardwareBuffer, &properties);
    if (result != VK_SUCCESS || properties.allocationSize == 0 || properties.memoryTypeBits == 0
        || (formatProperties.format == VK_FORMAT_UNDEFINED && formatProperties.externalFormat == 0)) {
        CC_LOG_WARNING("[NativeVideoGPU] AHardwareBuffer properties failed result=%d allocation=%llu memoryTypes=%u format=%d externalFormat=%llu",
                       result, static_cast<unsigned long long>(properties.allocationSize),
                       properties.memoryTypeBits, formatProperties.format,
                       static_cast<unsigned long long>(formatProperties.externalFormat));
        return false;
    }

    uint32_t memoryTypeIndex = 0;
    while (memoryTypeIndex < VK_MAX_MEMORY_TYPES
           && (properties.memoryTypeBits & (1U << memoryTypeIndex)) == 0) {
        ++memoryTypeIndex;
    }
    if (memoryTypeIndex == VK_MAX_MEMORY_TYPES) {
        CC_LOG_WARNING("[NativeVideoGPU] AHardwareBuffer has no importable memory type");
        return false;
    }

    const bool supportsLinearFilter =
        (formatProperties.formatFeatures
         & VK_FORMAT_FEATURE_SAMPLED_IMAGE_YCBCR_CONVERSION_LINEAR_FILTER_BIT) != 0;
    const VkFilter filter = supportsLinearFilter ? VK_FILTER_LINEAR : VK_FILTER_NEAREST;
    if (!_nativeVideoVulkanState) {
        _nativeVideoVulkanState = std::make_unique<NativeVideoVulkanState>();
        _nativeVideoVulkanState->inFlight.resize(_gpuDevice->backBufferCount);
    }
    synchronizeAndroidVideoInFlight();
    drainRetiredAndroidVideoBuffers();

    std::shared_ptr<NativeVideoPipelineResource> pipeline;
    for (const auto &candidate : _nativeVideoVulkanState->pipelines) {
        if (candidate->matches(formatProperties, filter, mapVkFormat(Format::RGBA8, _gpuDevice.get()))) {
            pipeline = candidate;
            break;
        }
    }

    if (!pipeline) {
        pipeline = std::make_shared<NativeVideoPipelineResource>();
        pipeline->device = _gpuDevice->vkDevice;
        pipeline->sourceFormat = formatProperties.format;
        pipeline->externalFormat = formatProperties.externalFormat;
        pipeline->model = formatProperties.suggestedYcbcrModel;
        pipeline->range = formatProperties.suggestedYcbcrRange;
        pipeline->components = formatProperties.samplerYcbcrConversionComponents;
        pipeline->xChromaOffset = formatProperties.suggestedXChromaOffset;
        pipeline->yChromaOffset = formatProperties.suggestedYChromaOffset;
        pipeline->filter = filter;
        pipeline->targetFormat = mapVkFormat(Format::RGBA8, _gpuDevice.get());

        VkExternalFormatANDROID conversionExternalFormat{
            VK_STRUCTURE_TYPE_EXTERNAL_FORMAT_ANDROID};
        conversionExternalFormat.externalFormat = formatProperties.externalFormat;
        VkSamplerYcbcrConversionCreateInfo conversionInfo{
            VK_STRUCTURE_TYPE_SAMPLER_YCBCR_CONVERSION_CREATE_INFO};
        if (formatProperties.format == VK_FORMAT_UNDEFINED) {
            conversionInfo.pNext = &conversionExternalFormat;
        }
        conversionInfo.format = formatProperties.format;
        conversionInfo.ycbcrModel = formatProperties.suggestedYcbcrModel;
        conversionInfo.ycbcrRange = formatProperties.suggestedYcbcrRange;
        conversionInfo.components = formatProperties.samplerYcbcrConversionComponents;
        conversionInfo.xChromaOffset = formatProperties.suggestedXChromaOffset;
        conversionInfo.yChromaOffset = formatProperties.suggestedYChromaOffset;
        conversionInfo.chromaFilter = filter;
        result = vkCreateSamplerYcbcrConversion(
            _gpuDevice->vkDevice, &conversionInfo, nullptr, &pipeline->conversion);
        if (result != VK_SUCCESS) {
            CC_LOG_WARNING("[NativeVideoGPU] cached YCbCr conversion failed result=%d", result);
            return false;
        }

        VkSamplerYcbcrConversionInfo conversionBinding{
            VK_STRUCTURE_TYPE_SAMPLER_YCBCR_CONVERSION_INFO};
        conversionBinding.conversion = pipeline->conversion;
        VkSamplerCreateInfo samplerInfo{VK_STRUCTURE_TYPE_SAMPLER_CREATE_INFO};
        samplerInfo.pNext = &conversionBinding;
        samplerInfo.magFilter = filter;
        samplerInfo.minFilter = filter;
        samplerInfo.mipmapMode = VK_SAMPLER_MIPMAP_MODE_NEAREST;
        samplerInfo.addressModeU = VK_SAMPLER_ADDRESS_MODE_CLAMP_TO_EDGE;
        samplerInfo.addressModeV = VK_SAMPLER_ADDRESS_MODE_CLAMP_TO_EDGE;
        samplerInfo.addressModeW = VK_SAMPLER_ADDRESS_MODE_CLAMP_TO_EDGE;
        samplerInfo.maxLod = 0.0F;
        result = vkCreateSampler(
            _gpuDevice->vkDevice, &samplerInfo, nullptr, &pipeline->sampler);
        if (result != VK_SUCCESS) {
            CC_LOG_WARNING("[NativeVideoGPU] cached sampler failed result=%d", result);
            return false;
        }

        VkDescriptorSetLayoutBinding descriptorBinding{};
        descriptorBinding.binding = 0;
        descriptorBinding.descriptorType = VK_DESCRIPTOR_TYPE_COMBINED_IMAGE_SAMPLER;
        descriptorBinding.descriptorCount = 1;
        descriptorBinding.stageFlags = VK_SHADER_STAGE_FRAGMENT_BIT;
        descriptorBinding.pImmutableSamplers = &pipeline->sampler;
        VkDescriptorSetLayoutCreateInfo descriptorLayoutInfo{
            VK_STRUCTURE_TYPE_DESCRIPTOR_SET_LAYOUT_CREATE_INFO};
        descriptorLayoutInfo.bindingCount = 1;
        descriptorLayoutInfo.pBindings = &descriptorBinding;
        result = vkCreateDescriptorSetLayout(
            _gpuDevice->vkDevice, &descriptorLayoutInfo, nullptr,
            &pipeline->descriptorSetLayout);
        if (result != VK_SUCCESS) {
            CC_LOG_WARNING("[NativeVideoGPU] cached descriptor layout failed result=%d", result);
            return false;
        }

        VkPipelineLayoutCreateInfo pipelineLayoutInfo{
            VK_STRUCTURE_TYPE_PIPELINE_LAYOUT_CREATE_INFO};
        pipelineLayoutInfo.setLayoutCount = 1;
        pipelineLayoutInfo.pSetLayouts = &pipeline->descriptorSetLayout;
        const VkPushConstantRange cropPushConstantRange{
            VK_SHADER_STAGE_FRAGMENT_BIT, 0, sizeof(NativeVideoCropPushConstants)};
        pipelineLayoutInfo.pushConstantRangeCount = 1;
        pipelineLayoutInfo.pPushConstantRanges = &cropPushConstantRange;
        result = vkCreatePipelineLayout(
            _gpuDevice->vkDevice, &pipelineLayoutInfo, nullptr, &pipeline->pipelineLayout);
        if (result != VK_SUCCESS) {
            CC_LOG_WARNING("[NativeVideoGPU] cached pipeline layout failed result=%d", result);
            return false;
        }

        VkAttachmentDescription colorAttachment{};
        colorAttachment.format = pipeline->targetFormat;
        colorAttachment.samples = VK_SAMPLE_COUNT_1_BIT;
        colorAttachment.loadOp = VK_ATTACHMENT_LOAD_OP_DONT_CARE;
        colorAttachment.storeOp = VK_ATTACHMENT_STORE_OP_STORE;
        colorAttachment.stencilLoadOp = VK_ATTACHMENT_LOAD_OP_DONT_CARE;
        colorAttachment.stencilStoreOp = VK_ATTACHMENT_STORE_OP_DONT_CARE;
        colorAttachment.initialLayout = VK_IMAGE_LAYOUT_COLOR_ATTACHMENT_OPTIMAL;
        colorAttachment.finalLayout = VK_IMAGE_LAYOUT_COLOR_ATTACHMENT_OPTIMAL;
        VkAttachmentReference colorReference{};
        colorReference.attachment = 0;
        colorReference.layout = VK_IMAGE_LAYOUT_COLOR_ATTACHMENT_OPTIMAL;
        VkSubpassDescription subpass{};
        subpass.pipelineBindPoint = VK_PIPELINE_BIND_POINT_GRAPHICS;
        subpass.colorAttachmentCount = 1;
        subpass.pColorAttachments = &colorReference;
        VkRenderPassCreateInfo renderPassInfo{VK_STRUCTURE_TYPE_RENDER_PASS_CREATE_INFO};
        renderPassInfo.attachmentCount = 1;
        renderPassInfo.pAttachments = &colorAttachment;
        renderPassInfo.subpassCount = 1;
        renderPassInfo.pSubpasses = &subpass;
        result = vkCreateRenderPass(
            _gpuDevice->vkDevice, &renderPassInfo, nullptr, &pipeline->renderPass);
        if (result != VK_SUCCESS) {
            CC_LOG_WARNING("[NativeVideoGPU] cached render pass failed result=%d", result);
            return false;
        }

        auto createShader = [&](const uint32_t *code, size_t codeSize, VkShaderModule *module) {
            VkShaderModuleCreateInfo shaderInfo{VK_STRUCTURE_TYPE_SHADER_MODULE_CREATE_INFO};
            shaderInfo.codeSize = codeSize;
            shaderInfo.pCode = code;
            return vkCreateShaderModule(_gpuDevice->vkDevice, &shaderInfo, nullptr, module);
        };
        result = createShader(NATIVE_VIDEO_BLIT_VERTEX_SHADER,
                              sizeof(NATIVE_VIDEO_BLIT_VERTEX_SHADER),
                              &pipeline->vertexShader);
        if (result == VK_SUCCESS) {
            result = createShader(NATIVE_VIDEO_BLIT_FRAGMENT_SHADER,
                                  sizeof(NATIVE_VIDEO_BLIT_FRAGMENT_SHADER),
                                  &pipeline->fragmentShader);
        }
        if (result != VK_SUCCESS) {
            CC_LOG_WARNING("[NativeVideoGPU] cached shader module failed result=%d", result);
            return false;
        }

        VkPipelineShaderStageCreateInfo shaderStages[2]{};
        shaderStages[0].sType = VK_STRUCTURE_TYPE_PIPELINE_SHADER_STAGE_CREATE_INFO;
        shaderStages[0].stage = VK_SHADER_STAGE_VERTEX_BIT;
        shaderStages[0].module = pipeline->vertexShader;
        shaderStages[0].pName = "main";
        shaderStages[1].sType = VK_STRUCTURE_TYPE_PIPELINE_SHADER_STAGE_CREATE_INFO;
        shaderStages[1].stage = VK_SHADER_STAGE_FRAGMENT_BIT;
        shaderStages[1].module = pipeline->fragmentShader;
        shaderStages[1].pName = "main";
        VkPipelineVertexInputStateCreateInfo vertexInput{
            VK_STRUCTURE_TYPE_PIPELINE_VERTEX_INPUT_STATE_CREATE_INFO};
        VkPipelineInputAssemblyStateCreateInfo inputAssembly{
            VK_STRUCTURE_TYPE_PIPELINE_INPUT_ASSEMBLY_STATE_CREATE_INFO};
        inputAssembly.topology = VK_PRIMITIVE_TOPOLOGY_TRIANGLE_LIST;
        VkPipelineViewportStateCreateInfo viewportState{
            VK_STRUCTURE_TYPE_PIPELINE_VIEWPORT_STATE_CREATE_INFO};
        viewportState.viewportCount = 1;
        viewportState.scissorCount = 1;
        VkPipelineRasterizationStateCreateInfo rasterization{
            VK_STRUCTURE_TYPE_PIPELINE_RASTERIZATION_STATE_CREATE_INFO};
        rasterization.polygonMode = VK_POLYGON_MODE_FILL;
        rasterization.cullMode = VK_CULL_MODE_NONE;
        rasterization.frontFace = VK_FRONT_FACE_COUNTER_CLOCKWISE;
        rasterization.lineWidth = 1.0F;
        VkPipelineMultisampleStateCreateInfo multisample{
            VK_STRUCTURE_TYPE_PIPELINE_MULTISAMPLE_STATE_CREATE_INFO};
        multisample.rasterizationSamples = VK_SAMPLE_COUNT_1_BIT;
        VkPipelineColorBlendAttachmentState blendAttachment{};
        blendAttachment.colorWriteMask = VK_COLOR_COMPONENT_R_BIT | VK_COLOR_COMPONENT_G_BIT
            | VK_COLOR_COMPONENT_B_BIT | VK_COLOR_COMPONENT_A_BIT;
        VkPipelineColorBlendStateCreateInfo colorBlend{
            VK_STRUCTURE_TYPE_PIPELINE_COLOR_BLEND_STATE_CREATE_INFO};
        colorBlend.attachmentCount = 1;
        colorBlend.pAttachments = &blendAttachment;
        const VkDynamicState dynamicStates[]{VK_DYNAMIC_STATE_VIEWPORT, VK_DYNAMIC_STATE_SCISSOR};
        VkPipelineDynamicStateCreateInfo dynamicState{
            VK_STRUCTURE_TYPE_PIPELINE_DYNAMIC_STATE_CREATE_INFO};
        dynamicState.dynamicStateCount = 2;
        dynamicState.pDynamicStates = dynamicStates;
        VkGraphicsPipelineCreateInfo pipelineInfo{
            VK_STRUCTURE_TYPE_GRAPHICS_PIPELINE_CREATE_INFO};
        pipelineInfo.stageCount = 2;
        pipelineInfo.pStages = shaderStages;
        pipelineInfo.pVertexInputState = &vertexInput;
        pipelineInfo.pInputAssemblyState = &inputAssembly;
        pipelineInfo.pViewportState = &viewportState;
        pipelineInfo.pRasterizationState = &rasterization;
        pipelineInfo.pMultisampleState = &multisample;
        pipelineInfo.pColorBlendState = &colorBlend;
        pipelineInfo.pDynamicState = &dynamicState;
        pipelineInfo.layout = pipeline->pipelineLayout;
        pipelineInfo.renderPass = pipeline->renderPass;
        result = vkCreateGraphicsPipelines(
            _gpuDevice->vkDevice, _pipelineCache->getHandle(), 1, &pipelineInfo,
            nullptr, &pipeline->pipeline);
        if (result != VK_SUCCESS) {
            CC_LOG_WARNING("[NativeVideoGPU] cached graphics pipeline failed result=%d", result);
            return false;
        }
        _nativeVideoVulkanState->pipelines.push_back(pipeline);
        CC_LOG_INFO("[NativeVideoGPU] cached blit pipeline targetFormat=%d sourceFormat=%d externalFormat=%llu",
                    pipeline->targetFormat, pipeline->sourceFormat,
                    static_cast<unsigned long long>(pipeline->externalFormat));
    }

    std::shared_ptr<NativeVideoImportResource> imported;
    for (const auto &candidate : _nativeVideoVulkanState->imports) {
        if (candidate->hardwareBuffer == hardwareBuffer && candidate->pipeline == pipeline) {
            imported = candidate;
            break;
        }
    }
    const bool importCacheHit = static_cast<bool>(imported);
    if (importCacheHit) {
        ++_nativeVideoVulkanState->importCacheHits;
        CC_LOG_INFO("[NativeVideoGPU] imported AHardwareBuffer cache hit buffer=%p hits=%llu misses=%llu",
                    static_cast<void *>(hardwareBuffer),
                    static_cast<unsigned long long>(_nativeVideoVulkanState->importCacheHits),
                    static_cast<unsigned long long>(_nativeVideoVulkanState->importCacheMisses));
    } else {
        ++_nativeVideoVulkanState->importCacheMisses;
    }

    if (!imported) {
        imported = std::make_shared<NativeVideoImportResource>();
        imported->device = _gpuDevice->vkDevice;
        imported->pipeline = pipeline;
        androidVideo::hardwareBuffers().acquire(hardwareBuffer);
        imported->hardwareBuffer = hardwareBuffer;

        VkExternalFormatANDROID imageExternalFormat{VK_STRUCTURE_TYPE_EXTERNAL_FORMAT_ANDROID};
        imageExternalFormat.externalFormat = formatProperties.externalFormat;
        VkExternalMemoryImageCreateInfo externalMemoryInfo{
            VK_STRUCTURE_TYPE_EXTERNAL_MEMORY_IMAGE_CREATE_INFO};
        externalMemoryInfo.handleTypes =
            VK_EXTERNAL_MEMORY_HANDLE_TYPE_ANDROID_HARDWARE_BUFFER_BIT_ANDROID;
        if (formatProperties.format == VK_FORMAT_UNDEFINED) {
            externalMemoryInfo.pNext = &imageExternalFormat;
        }
        VkImageCreateInfo imageInfo{VK_STRUCTURE_TYPE_IMAGE_CREATE_INFO};
        imageInfo.pNext = &externalMemoryInfo;
        imageInfo.imageType = VK_IMAGE_TYPE_2D;
        imageInfo.format = formatProperties.format;
        imageInfo.extent = {desc.width, desc.height, 1};
        imageInfo.mipLevels = 1;
        imageInfo.arrayLayers = 1;
        imageInfo.samples = VK_SAMPLE_COUNT_1_BIT;
        imageInfo.tiling = VK_IMAGE_TILING_OPTIMAL;
        imageInfo.usage = VK_IMAGE_USAGE_SAMPLED_BIT;
        imageInfo.sharingMode = VK_SHARING_MODE_EXCLUSIVE;
        imageInfo.initialLayout = VK_IMAGE_LAYOUT_UNDEFINED;
        result = vkCreateImage(_gpuDevice->vkDevice, &imageInfo, nullptr, &imported->image);
        if (result != VK_SUCCESS) {
            CC_LOG_WARNING("[NativeVideoGPU] cached import image failed result=%d", result);
            return false;
        }

        VkImportAndroidHardwareBufferInfoANDROID importInfo{
            VK_STRUCTURE_TYPE_IMPORT_ANDROID_HARDWARE_BUFFER_INFO_ANDROID};
        importInfo.buffer = hardwareBuffer;
        VkMemoryDedicatedAllocateInfo dedicatedInfo{VK_STRUCTURE_TYPE_MEMORY_DEDICATED_ALLOCATE_INFO};
        dedicatedInfo.pNext = &importInfo;
        dedicatedInfo.image = imported->image;
        VkMemoryAllocateInfo allocationInfo{VK_STRUCTURE_TYPE_MEMORY_ALLOCATE_INFO};
        allocationInfo.pNext = &dedicatedInfo;
        allocationInfo.allocationSize = properties.allocationSize;
        allocationInfo.memoryTypeIndex = memoryTypeIndex;
        result = vkAllocateMemory(_gpuDevice->vkDevice, &allocationInfo, nullptr, &imported->memory);
        if (result == VK_SUCCESS) {
            result = vkBindImageMemory(_gpuDevice->vkDevice, imported->image, imported->memory, 0);
        }
        if (result != VK_SUCCESS) {
            CC_LOG_WARNING("[NativeVideoGPU] cached import memory failed result=%d", result);
            return false;
        }

        VkSamplerYcbcrConversionInfo conversionBinding{
            VK_STRUCTURE_TYPE_SAMPLER_YCBCR_CONVERSION_INFO};
        conversionBinding.conversion = pipeline->conversion;
        VkImageViewCreateInfo viewInfo{VK_STRUCTURE_TYPE_IMAGE_VIEW_CREATE_INFO};
        viewInfo.pNext = &conversionBinding;
        viewInfo.image = imported->image;
        viewInfo.viewType = VK_IMAGE_VIEW_TYPE_2D;
        viewInfo.format = formatProperties.format;
        viewInfo.subresourceRange.aspectMask = VK_IMAGE_ASPECT_COLOR_BIT;
        viewInfo.subresourceRange.levelCount = 1;
        viewInfo.subresourceRange.layerCount = 1;
        result = vkCreateImageView(
            _gpuDevice->vkDevice, &viewInfo, nullptr, &imported->imageView);
        if (result != VK_SUCCESS) {
            CC_LOG_WARNING("[NativeVideoGPU] cached import image view failed result=%d", result);
            return false;
        }

        VkDescriptorPoolSize poolSize{};
        poolSize.type = VK_DESCRIPTOR_TYPE_COMBINED_IMAGE_SAMPLER;
        poolSize.descriptorCount = 1;
        VkDescriptorPoolCreateInfo poolInfo{VK_STRUCTURE_TYPE_DESCRIPTOR_POOL_CREATE_INFO};
        poolInfo.maxSets = 1;
        poolInfo.poolSizeCount = 1;
        poolInfo.pPoolSizes = &poolSize;
        result = vkCreateDescriptorPool(
            _gpuDevice->vkDevice, &poolInfo, nullptr, &imported->descriptorPool);
        if (result != VK_SUCCESS) {
            CC_LOG_WARNING("[NativeVideoGPU] import descriptor pool failed result=%d", result);
            return false;
        }
        VkDescriptorSetAllocateInfo descriptorAllocateInfo{
            VK_STRUCTURE_TYPE_DESCRIPTOR_SET_ALLOCATE_INFO};
        descriptorAllocateInfo.descriptorPool = imported->descriptorPool;
        descriptorAllocateInfo.descriptorSetCount = 1;
        descriptorAllocateInfo.pSetLayouts = &pipeline->descriptorSetLayout;
        result = vkAllocateDescriptorSets(
            _gpuDevice->vkDevice, &descriptorAllocateInfo, &imported->descriptorSet);
        if (result != VK_SUCCESS) {
            CC_LOG_WARNING("[NativeVideoGPU] import descriptor allocation failed result=%d", result);
            return false;
        }
        VkDescriptorImageInfo descriptorImage{};
        descriptorImage.sampler = pipeline->sampler;
        descriptorImage.imageView = imported->imageView;
        descriptorImage.imageLayout = VK_IMAGE_LAYOUT_SHADER_READ_ONLY_OPTIMAL;
        VkWriteDescriptorSet descriptorWrite{VK_STRUCTURE_TYPE_WRITE_DESCRIPTOR_SET};
        descriptorWrite.dstSet = imported->descriptorSet;
        descriptorWrite.dstBinding = 0;
        descriptorWrite.descriptorCount = 1;
        descriptorWrite.descriptorType = VK_DESCRIPTOR_TYPE_COMBINED_IMAGE_SAMPLER;
        descriptorWrite.pImageInfo = &descriptorImage;
        vkUpdateDescriptorSets(_gpuDevice->vkDevice, 1, &descriptorWrite, 0, nullptr);

        // Vendor MediaCodec implementations may allocate a larger native
        // window pool than AImageReader::maxImages. Keep every idle import
        // for the observed 25-buffer Huawei pool so a reused AHardwareBuffer
        // does not trigger a per-frame Vulkan import rebuild.
        constexpr size_t MAX_IMPORTED_VIDEO_BUFFERS = 32;
        if (_nativeVideoVulkanState->imports.size() < MAX_IMPORTED_VIDEO_BUFFERS) {
            _nativeVideoVulkanState->imports.push_back(imported);
        } else {
            for (auto it = _nativeVideoVulkanState->imports.begin();
                it != _nativeVideoVulkanState->imports.end(); ++it) {
                if (it->use_count() == 1) {
                    *it = imported;
                    break;
                }
            }
        }
        CC_LOG_INFO("[NativeVideoGPU] imported AHardwareBuffer cache miss buffer=%p size=%zu hits=%llu misses=%llu",
                    static_cast<void *>(hardwareBuffer),
                    _nativeVideoVulkanState->imports.size(),
                    static_cast<unsigned long long>(_nativeVideoVulkanState->importCacheHits),
                    static_cast<unsigned long long>(_nativeVideoVulkanState->importCacheMisses));
    }

    std::shared_ptr<NativeVideoTargetResource> targetResource;
    bool targetCacheHit = false;
    for (const auto &candidate : _nativeVideoVulkanState->targets) {
        if (candidate->pipeline == pipeline
            && candidate->targetImage == targetTexture->vkImage
            && candidate->targetImageView == targetView->vkImageView
            && candidate->width == targetTexture->width
            && candidate->height == targetTexture->height) {
            targetResource = candidate;
            targetCacheHit = true;
            break;
        }
    }
    if (targetCacheHit) {
        ++_nativeVideoVulkanState->targetCacheHits;
    } else {
        ++_nativeVideoVulkanState->targetCacheMisses;
    }

    if (!targetResource) {
        targetResource = std::make_shared<NativeVideoTargetResource>();
        targetResource->device = _gpuDevice->vkDevice;
        targetResource->pipeline = pipeline;
        targetResource->targetImage = targetTexture->vkImage;
        targetResource->targetImageView = targetView->vkImageView;
        targetResource->width = targetTexture->width;
        targetResource->height = targetTexture->height;
        VkImageView targetImageView = targetView->vkImageView;
        VkFramebufferCreateInfo framebufferInfo{VK_STRUCTURE_TYPE_FRAMEBUFFER_CREATE_INFO};
        framebufferInfo.renderPass = pipeline->renderPass;
        framebufferInfo.attachmentCount = 1;
        framebufferInfo.pAttachments = &targetImageView;
        framebufferInfo.width = targetTexture->width;
        framebufferInfo.height = targetTexture->height;
        framebufferInfo.layers = 1;
        result = vkCreateFramebuffer(
            _gpuDevice->vkDevice, &framebufferInfo, nullptr, &targetResource->framebuffer);
        if (result != VK_SUCCESS) {
            CC_LOG_WARNING("[NativeVideoGPU] import framebuffer failed result=%d", result);
            return false;
        }

        constexpr size_t MAX_VIDEO_TARGETS = 8;
        if (_nativeVideoVulkanState->targets.size() < MAX_VIDEO_TARGETS) {
            _nativeVideoVulkanState->targets.push_back(targetResource);
        } else {
            for (auto it = _nativeVideoVulkanState->targets.begin();
                 it != _nativeVideoVulkanState->targets.end(); ++it) {
                if (it->use_count() == 1) {
                    *it = targetResource;
                    break;
                }
            }
        }
    }
    auto inFlight = std::make_unique<NativeVideoInFlightResource>();
    inFlight->imported = imported;
    inFlight->target = targetResource;
    const bool asynchronous = static_cast<bool>(lifetime);
    inFlight->lifetime = std::move(lifetime);

    const uint32_t backBufferIndex = _gpuDevice->curBackBufferIndex;
    if (backBufferIndex >= _nativeVideoVulkanState->inFlight.size()) {
        _nativeVideoVulkanState->inFlight.resize(_gpuDevice->backBufferCount);
    }
    const VkFramebuffer framebuffer = targetResource->framebuffer;
    const VkDescriptorSet descriptorSet = imported->descriptorSet;
    const NativeVideoCropPushConstants cropPushConstants{
        static_cast<float>(frame.visibleRect.x) / frame.allocationWidth,
        static_cast<float>(frame.visibleRect.y) / frame.allocationHeight,
        static_cast<float>(frame.visibleRect.width) / frame.allocationWidth,
        static_cast<float>(frame.visibleRect.height) / frame.allocationHeight,
    };
    gpuTransportHub()->checkIn(
        [&](CCVKGPUCommandBuffer *gpuCommandBuffer) {
            VkImageMemoryBarrier sourceBarrier{VK_STRUCTURE_TYPE_IMAGE_MEMORY_BARRIER};
            sourceBarrier.srcAccessMask = 0;
            sourceBarrier.dstAccessMask = VK_ACCESS_SHADER_READ_BIT;
            sourceBarrier.oldLayout = VK_IMAGE_LAYOUT_UNDEFINED;
            sourceBarrier.newLayout = VK_IMAGE_LAYOUT_SHADER_READ_ONLY_OPTIMAL;
            sourceBarrier.srcQueueFamilyIndex = VK_QUEUE_FAMILY_IGNORED;
            sourceBarrier.dstQueueFamilyIndex = VK_QUEUE_FAMILY_IGNORED;
            sourceBarrier.image = imported->image;
            sourceBarrier.subresourceRange.aspectMask = VK_IMAGE_ASPECT_COLOR_BIT;
            sourceBarrier.subresourceRange.levelCount = 1;
            sourceBarrier.subresourceRange.layerCount = 1;
            vkCmdPipelineBarrier(
                gpuCommandBuffer->vkCommandBuffer,
                VK_PIPELINE_STAGE_TOP_OF_PIPE_BIT,
                VK_PIPELINE_STAGE_FRAGMENT_SHADER_BIT,
                0, 0, nullptr, 0, nullptr, 1, &sourceBarrier);

            ThsvsImageBarrier targetBarrier{};
            targetBarrier.image = targetTexture->vkImage;
            targetBarrier.discardContents = true;
            targetBarrier.srcQueueFamilyIndex = VK_QUEUE_FAMILY_IGNORED;
            targetBarrier.dstQueueFamilyIndex = VK_QUEUE_FAMILY_IGNORED;
            targetBarrier.subresourceRange.aspectMask = targetTexture->aspectMask;
            targetBarrier.subresourceRange.levelCount = VK_REMAINING_MIP_LEVELS;
            targetBarrier.subresourceRange.layerCount = VK_REMAINING_ARRAY_LAYERS;
            targetBarrier.prevAccessCount = utils::toUint(targetTexture->currentAccessTypes.size());
            targetBarrier.pPrevAccesses = targetTexture->currentAccessTypes.data();
            targetBarrier.nextAccessCount = 1;
            targetBarrier.pNextAccesses = getAccessType(AccessFlagBit::COLOR_ATTACHMENT_WRITE);
            cmdFuncCCVKImageMemoryBarrier(gpuCommandBuffer, targetBarrier);

            VkRenderPassBeginInfo beginInfo{VK_STRUCTURE_TYPE_RENDER_PASS_BEGIN_INFO};
            beginInfo.renderPass = pipeline->renderPass;
            beginInfo.framebuffer = framebuffer;
            beginInfo.renderArea.extent = {targetTexture->width, targetTexture->height};
            vkCmdBeginRenderPass(
                gpuCommandBuffer->vkCommandBuffer, &beginInfo, VK_SUBPASS_CONTENTS_INLINE);
            const VkViewport viewport{
                0.0F, 0.0F, static_cast<float>(targetTexture->width),
                static_cast<float>(targetTexture->height), 0.0F, 1.0F};
            const VkRect2D scissor{{0, 0}, {targetTexture->width, targetTexture->height}};
            vkCmdSetViewport(gpuCommandBuffer->vkCommandBuffer, 0, 1, &viewport);
            vkCmdSetScissor(gpuCommandBuffer->vkCommandBuffer, 0, 1, &scissor);
            vkCmdBindPipeline(
                gpuCommandBuffer->vkCommandBuffer, VK_PIPELINE_BIND_POINT_GRAPHICS,
                pipeline->pipeline);
            vkCmdBindDescriptorSets(
                gpuCommandBuffer->vkCommandBuffer, VK_PIPELINE_BIND_POINT_GRAPHICS,
                pipeline->pipelineLayout, 0, 1, &descriptorSet, 0, nullptr);
            vkCmdPushConstants(
                gpuCommandBuffer->vkCommandBuffer, pipeline->pipelineLayout,
                VK_SHADER_STAGE_FRAGMENT_BIT, 0, sizeof(cropPushConstants),
                &cropPushConstants);
            vkCmdDraw(gpuCommandBuffer->vkCommandBuffer, 3, 1, 0, 0);
            vkCmdEndRenderPass(gpuCommandBuffer->vkCommandBuffer);
        },
        !asynchronous);
    targetTexture->currentAccessTypes.assign({THSVS_ACCESS_COLOR_ATTACHMENT_WRITE});
    targetTexture->transferAccess = THSVS_ACCESS_COLOR_ATTACHMENT_WRITE;
    gpuBarrierManager()->checkIn(targetTexture);
    if (asynchronous) {
        _nativeVideoVulkanState->inFlight[backBufferIndex].push_back(std::move(inFlight));
        size_t inFlightCount = 0;
        for (const auto &bucket : _nativeVideoVulkanState->inFlight) {
            inFlightCount += bucket.size();
        }
        CC_LOG_INFO("[NativeVideoGPU] in-flight action=push backBuffer=%u bucketCount=%zu total=%zu",
                    backBufferIndex,
                    _nativeVideoVulkanState->inFlight[backBufferIndex].size(), inFlightCount);
    }
    if (!targetCacheHit) {
        CC_LOG_INFO("[NativeVideoGPU] target framebuffer cache miss size=%zu hits=%llu misses=%llu",
                    _nativeVideoVulkanState->targets.size(),
                    static_cast<unsigned long long>(_nativeVideoVulkanState->targetCacheHits),
                    static_cast<unsigned long long>(_nativeVideoVulkanState->targetCacheMisses));
    }
    return true;
}

bool CCVKDevice::processAndroidHardwareBufferLegacy(const ExternalVideoFrame &frame, Texture *target,
                                                    std::shared_ptr<const void> lifetime) {
    if (!frame.isValid()
        || !androidVideo::hardwareBuffers().available()
        || !checkExtension(VK_ANDROID_EXTERNAL_MEMORY_ANDROID_HARDWARE_BUFFER_EXTENSION_NAME)
        || vkGetAndroidHardwareBufferPropertiesANDROID == nullptr) {
        CC_LOG_WARNING("[NativeVideoGPU] AHardwareBuffer import unavailable");
        return false;
    }

    CCVKGPUTexture *targetTexture = nullptr;
    CCVKGPUTextureView *targetView = nullptr;
    VkFormat targetFormat = VK_FORMAT_UNDEFINED;
    if (target != nullptr) {
        auto *vkTarget = static_cast<CCVKTexture *>(target);
        targetTexture = vkTarget->gpuTexture();
        targetView = vkTarget->gpuTextureView();
        if (targetTexture == nullptr || targetView == nullptr
            || targetTexture->vkImage == VK_NULL_HANDLE
            || targetView->vkImageView == VK_NULL_HANDLE
            || target->getFormat() != Format::RGBA8
            || !hasFlag(target->getInfo().usage, TextureUsageBit::COLOR_ATTACHMENT)) {
            CC_LOG_WARNING("[NativeVideoGPU] target RenderTexture is not an RGBA8 color attachment");
            return false;
        }
        targetFormat = mapVkFormat(target->getFormat(), _gpuDevice.get());
    }

    auto *hardwareBuffer = static_cast<AHardwareBuffer *>(frame.source);
    AHardwareBuffer_Desc desc{};
    androidVideo::hardwareBuffers().describe(hardwareBuffer, &desc);
    if (desc.width == 0 || desc.height == 0
        || desc.width != frame.allocationWidth || desc.height != frame.allocationHeight
        || (targetTexture != nullptr
            && (targetTexture->width != frame.visibleRect.width
                || targetTexture->height != frame.visibleRect.height))
        || (desc.usage & AHARDWAREBUFFER_USAGE_GPU_SAMPLED_IMAGE) == 0) {
        CC_LOG_WARNING("[NativeVideoGPU] AHardwareBuffer import rejected size=%ux%u usage=%llu",
                       desc.width, desc.height, static_cast<unsigned long long>(desc.usage));
        return false;
    }

    VkAndroidHardwareBufferFormatPropertiesANDROID formatProperties{
        VK_STRUCTURE_TYPE_ANDROID_HARDWARE_BUFFER_FORMAT_PROPERTIES_ANDROID};
    VkAndroidHardwareBufferPropertiesANDROID properties{
        VK_STRUCTURE_TYPE_ANDROID_HARDWARE_BUFFER_PROPERTIES_ANDROID};
    properties.pNext = &formatProperties;
    VkResult result = vkGetAndroidHardwareBufferPropertiesANDROID(
        _gpuDevice->vkDevice, hardwareBuffer, &properties);
    if (result != VK_SUCCESS || properties.allocationSize == 0 || properties.memoryTypeBits == 0
        || (formatProperties.format == VK_FORMAT_UNDEFINED && formatProperties.externalFormat == 0)) {
        CC_LOG_WARNING("[NativeVideoGPU] AHardwareBuffer properties failed result=%d allocation=%llu memoryTypes=%u format=%d externalFormat=%llu",
                       result, static_cast<unsigned long long>(properties.allocationSize),
                       properties.memoryTypeBits, formatProperties.format,
                       static_cast<unsigned long long>(formatProperties.externalFormat));
        return false;
    }

    uint32_t memoryTypeIndex = 0;
    while (memoryTypeIndex < VK_MAX_MEMORY_TYPES
           && (properties.memoryTypeBits & (1U << memoryTypeIndex)) == 0) {
        ++memoryTypeIndex;
    }
    if (memoryTypeIndex == VK_MAX_MEMORY_TYPES) {
        CC_LOG_WARNING("[NativeVideoGPU] AHardwareBuffer has no importable memory type");
        return false;
    }

    VkExternalFormatANDROID imageExternalFormat{VK_STRUCTURE_TYPE_EXTERNAL_FORMAT_ANDROID};
    imageExternalFormat.externalFormat = formatProperties.externalFormat;
    VkExternalMemoryImageCreateInfo externalMemoryInfo{
        VK_STRUCTURE_TYPE_EXTERNAL_MEMORY_IMAGE_CREATE_INFO};
    externalMemoryInfo.handleTypes =
        VK_EXTERNAL_MEMORY_HANDLE_TYPE_ANDROID_HARDWARE_BUFFER_BIT_ANDROID;
    if (formatProperties.format == VK_FORMAT_UNDEFINED) {
        externalMemoryInfo.pNext = &imageExternalFormat;
    }

    VkImageCreateInfo imageInfo{VK_STRUCTURE_TYPE_IMAGE_CREATE_INFO};
    imageInfo.pNext = &externalMemoryInfo;
    imageInfo.imageType = VK_IMAGE_TYPE_2D;
    imageInfo.format = formatProperties.format;
    imageInfo.extent = {desc.width, desc.height, 1};
    imageInfo.mipLevels = 1;
    imageInfo.arrayLayers = 1;
    imageInfo.samples = VK_SAMPLE_COUNT_1_BIT;
    imageInfo.tiling = VK_IMAGE_TILING_OPTIMAL;
    imageInfo.usage = VK_IMAGE_USAGE_SAMPLED_BIT;
    imageInfo.sharingMode = VK_SHARING_MODE_EXCLUSIVE;
    imageInfo.initialLayout = VK_IMAGE_LAYOUT_UNDEFINED;

    VkImage image = VK_NULL_HANDLE;
    VkDeviceMemory memory = VK_NULL_HANDLE;
    VkSamplerYcbcrConversion conversion = VK_NULL_HANDLE;
    VkImageView imageView = VK_NULL_HANDLE;
    VkSampler sampler = VK_NULL_HANDLE;
    VkDescriptorSetLayout descriptorSetLayout = VK_NULL_HANDLE;
    VkDescriptorPool descriptorPool = VK_NULL_HANDLE;
    VkPipelineLayout pipelineLayout = VK_NULL_HANDLE;
    VkRenderPass renderPass = VK_NULL_HANDLE;
    VkFramebuffer framebuffer = VK_NULL_HANDLE;
    VkShaderModule vertexShader = VK_NULL_HANDLE;
    VkShaderModule fragmentShader = VK_NULL_HANDLE;
    VkPipeline pipeline = VK_NULL_HANDLE;

    auto cleanup = [&]() {
        if (pipeline != VK_NULL_HANDLE) vkDestroyPipeline(_gpuDevice->vkDevice, pipeline, nullptr);
        if (vertexShader != VK_NULL_HANDLE) vkDestroyShaderModule(_gpuDevice->vkDevice, vertexShader, nullptr);
        if (fragmentShader != VK_NULL_HANDLE) vkDestroyShaderModule(_gpuDevice->vkDevice, fragmentShader, nullptr);
        if (framebuffer != VK_NULL_HANDLE) vkDestroyFramebuffer(_gpuDevice->vkDevice, framebuffer, nullptr);
        if (renderPass != VK_NULL_HANDLE) vkDestroyRenderPass(_gpuDevice->vkDevice, renderPass, nullptr);
        if (pipelineLayout != VK_NULL_HANDLE) vkDestroyPipelineLayout(_gpuDevice->vkDevice, pipelineLayout, nullptr);
        if (descriptorPool != VK_NULL_HANDLE) vkDestroyDescriptorPool(_gpuDevice->vkDevice, descriptorPool, nullptr);
        if (descriptorSetLayout != VK_NULL_HANDLE) vkDestroyDescriptorSetLayout(_gpuDevice->vkDevice, descriptorSetLayout, nullptr);
        if (sampler != VK_NULL_HANDLE) vkDestroySampler(_gpuDevice->vkDevice, sampler, nullptr);
        if (imageView != VK_NULL_HANDLE) vkDestroyImageView(_gpuDevice->vkDevice, imageView, nullptr);
        if (conversion != VK_NULL_HANDLE) vkDestroySamplerYcbcrConversion(_gpuDevice->vkDevice, conversion, nullptr);
        if (image != VK_NULL_HANDLE) vkDestroyImage(_gpuDevice->vkDevice, image, nullptr);
        if (memory != VK_NULL_HANDLE) vkFreeMemory(_gpuDevice->vkDevice, memory, nullptr);
    };

    result = vkCreateImage(_gpuDevice->vkDevice, &imageInfo, nullptr, &image);
    if (result != VK_SUCCESS) {
        CC_LOG_WARNING("[NativeVideoGPU] AHardwareBuffer vkCreateImage failed result=%d", result);
        cleanup();
        return false;
    }

    VkImportAndroidHardwareBufferInfoANDROID importInfo{
        VK_STRUCTURE_TYPE_IMPORT_ANDROID_HARDWARE_BUFFER_INFO_ANDROID};
    importInfo.buffer = hardwareBuffer;
    VkMemoryDedicatedAllocateInfo dedicatedInfo{VK_STRUCTURE_TYPE_MEMORY_DEDICATED_ALLOCATE_INFO};
    dedicatedInfo.pNext = &importInfo;
    dedicatedInfo.image = image;
    VkMemoryAllocateInfo allocationInfo{VK_STRUCTURE_TYPE_MEMORY_ALLOCATE_INFO};
    allocationInfo.pNext = &dedicatedInfo;
    allocationInfo.allocationSize = properties.allocationSize;
    allocationInfo.memoryTypeIndex = memoryTypeIndex;
    result = vkAllocateMemory(_gpuDevice->vkDevice, &allocationInfo, nullptr, &memory);
    if (result == VK_SUCCESS) {
        result = vkBindImageMemory(_gpuDevice->vkDevice, image, memory, 0);
    }
    if (result != VK_SUCCESS) {
        CC_LOG_WARNING("[NativeVideoGPU] AHardwareBuffer memory import failed result=%d", result);
        cleanup();
        return false;
    }

    VkExternalFormatANDROID conversionExternalFormat{VK_STRUCTURE_TYPE_EXTERNAL_FORMAT_ANDROID};
    conversionExternalFormat.externalFormat = formatProperties.externalFormat;
    const bool supportsLinearFilter =
        (formatProperties.formatFeatures
         & VK_FORMAT_FEATURE_SAMPLED_IMAGE_YCBCR_CONVERSION_LINEAR_FILTER_BIT) != 0;
    const VkFilter filter = supportsLinearFilter ? VK_FILTER_LINEAR : VK_FILTER_NEAREST;
    VkSamplerYcbcrConversionCreateInfo conversionInfo{
        VK_STRUCTURE_TYPE_SAMPLER_YCBCR_CONVERSION_CREATE_INFO};
    if (formatProperties.format == VK_FORMAT_UNDEFINED) {
        conversionInfo.pNext = &conversionExternalFormat;
    }
    conversionInfo.format = formatProperties.format;
    conversionInfo.ycbcrModel = formatProperties.suggestedYcbcrModel;
    conversionInfo.ycbcrRange = formatProperties.suggestedYcbcrRange;
    conversionInfo.components = formatProperties.samplerYcbcrConversionComponents;
    conversionInfo.xChromaOffset = formatProperties.suggestedXChromaOffset;
    conversionInfo.yChromaOffset = formatProperties.suggestedYChromaOffset;
    conversionInfo.chromaFilter = filter;
    result = vkCreateSamplerYcbcrConversion(
        _gpuDevice->vkDevice, &conversionInfo, nullptr, &conversion);
    if (result != VK_SUCCESS) {
        CC_LOG_WARNING("[NativeVideoGPU] AHardwareBuffer YCbCr conversion failed result=%d", result);
        cleanup();
        return false;
    }

    VkSamplerYcbcrConversionInfo conversionBinding{
        VK_STRUCTURE_TYPE_SAMPLER_YCBCR_CONVERSION_INFO};
    conversionBinding.conversion = conversion;
    VkImageViewCreateInfo viewInfo{VK_STRUCTURE_TYPE_IMAGE_VIEW_CREATE_INFO};
    viewInfo.pNext = &conversionBinding;
    viewInfo.image = image;
    viewInfo.viewType = VK_IMAGE_VIEW_TYPE_2D;
    viewInfo.format = formatProperties.format;
    viewInfo.subresourceRange.aspectMask = VK_IMAGE_ASPECT_COLOR_BIT;
    viewInfo.subresourceRange.levelCount = 1;
    viewInfo.subresourceRange.layerCount = 1;
    result = vkCreateImageView(_gpuDevice->vkDevice, &viewInfo, nullptr, &imageView);
    if (result != VK_SUCCESS) {
        CC_LOG_WARNING("[NativeVideoGPU] AHardwareBuffer image view failed result=%d", result);
        cleanup();
        return false;
    }

    VkSamplerCreateInfo samplerInfo{VK_STRUCTURE_TYPE_SAMPLER_CREATE_INFO};
    samplerInfo.pNext = &conversionBinding;
    samplerInfo.magFilter = filter;
    samplerInfo.minFilter = filter;
    samplerInfo.mipmapMode = VK_SAMPLER_MIPMAP_MODE_NEAREST;
    samplerInfo.addressModeU = VK_SAMPLER_ADDRESS_MODE_CLAMP_TO_EDGE;
    samplerInfo.addressModeV = VK_SAMPLER_ADDRESS_MODE_CLAMP_TO_EDGE;
    samplerInfo.addressModeW = VK_SAMPLER_ADDRESS_MODE_CLAMP_TO_EDGE;
    samplerInfo.maxLod = 0.0F;
    result = vkCreateSampler(_gpuDevice->vkDevice, &samplerInfo, nullptr, &sampler);
    if (result != VK_SUCCESS) {
        CC_LOG_WARNING("[NativeVideoGPU] AHardwareBuffer sampler failed result=%d", result);
        cleanup();
        return false;
    }

    if (targetTexture != nullptr) {
        VkDescriptorSetLayoutBinding descriptorBinding{};
        descriptorBinding.binding = 0;
        descriptorBinding.descriptorType = VK_DESCRIPTOR_TYPE_COMBINED_IMAGE_SAMPLER;
        descriptorBinding.descriptorCount = 1;
        descriptorBinding.stageFlags = VK_SHADER_STAGE_FRAGMENT_BIT;
        descriptorBinding.pImmutableSamplers = &sampler;
        VkDescriptorSetLayoutCreateInfo descriptorLayoutInfo{
            VK_STRUCTURE_TYPE_DESCRIPTOR_SET_LAYOUT_CREATE_INFO};
        descriptorLayoutInfo.bindingCount = 1;
        descriptorLayoutInfo.pBindings = &descriptorBinding;
        result = vkCreateDescriptorSetLayout(
            _gpuDevice->vkDevice, &descriptorLayoutInfo, nullptr, &descriptorSetLayout);
        if (result != VK_SUCCESS) {
            CC_LOG_WARNING("[NativeVideoGPU] descriptor layout failed result=%d", result);
            cleanup();
            return false;
        }

        VkPipelineLayoutCreateInfo pipelineLayoutInfo{VK_STRUCTURE_TYPE_PIPELINE_LAYOUT_CREATE_INFO};
        pipelineLayoutInfo.setLayoutCount = 1;
        pipelineLayoutInfo.pSetLayouts = &descriptorSetLayout;
        const VkPushConstantRange cropPushConstantRange{
            VK_SHADER_STAGE_FRAGMENT_BIT, 0, sizeof(NativeVideoCropPushConstants)};
        pipelineLayoutInfo.pushConstantRangeCount = 1;
        pipelineLayoutInfo.pPushConstantRanges = &cropPushConstantRange;
        result = vkCreatePipelineLayout(
            _gpuDevice->vkDevice, &pipelineLayoutInfo, nullptr, &pipelineLayout);
        if (result != VK_SUCCESS) {
            CC_LOG_WARNING("[NativeVideoGPU] pipeline layout failed result=%d", result);
            cleanup();
            return false;
        }

        VkAttachmentDescription colorAttachment{};
        colorAttachment.format = targetFormat;
        colorAttachment.samples = VK_SAMPLE_COUNT_1_BIT;
        colorAttachment.loadOp = VK_ATTACHMENT_LOAD_OP_DONT_CARE;
        colorAttachment.storeOp = VK_ATTACHMENT_STORE_OP_STORE;
        colorAttachment.stencilLoadOp = VK_ATTACHMENT_LOAD_OP_DONT_CARE;
        colorAttachment.stencilStoreOp = VK_ATTACHMENT_STORE_OP_DONT_CARE;
        colorAttachment.initialLayout = VK_IMAGE_LAYOUT_COLOR_ATTACHMENT_OPTIMAL;
        colorAttachment.finalLayout = VK_IMAGE_LAYOUT_COLOR_ATTACHMENT_OPTIMAL;
        VkAttachmentReference colorReference{};
        colorReference.attachment = 0;
        colorReference.layout = VK_IMAGE_LAYOUT_COLOR_ATTACHMENT_OPTIMAL;
        VkSubpassDescription subpass{};
        subpass.pipelineBindPoint = VK_PIPELINE_BIND_POINT_GRAPHICS;
        subpass.colorAttachmentCount = 1;
        subpass.pColorAttachments = &colorReference;
        VkRenderPassCreateInfo renderPassInfo{VK_STRUCTURE_TYPE_RENDER_PASS_CREATE_INFO};
        renderPassInfo.attachmentCount = 1;
        renderPassInfo.pAttachments = &colorAttachment;
        renderPassInfo.subpassCount = 1;
        renderPassInfo.pSubpasses = &subpass;
        result = vkCreateRenderPass(_gpuDevice->vkDevice, &renderPassInfo, nullptr, &renderPass);
        if (result != VK_SUCCESS) {
            CC_LOG_WARNING("[NativeVideoGPU] render pass failed result=%d", result);
            cleanup();
            return false;
        }

        VkImageView targetImageView = targetView->vkImageView;
        VkFramebufferCreateInfo framebufferInfo{VK_STRUCTURE_TYPE_FRAMEBUFFER_CREATE_INFO};
        framebufferInfo.renderPass = renderPass;
        framebufferInfo.attachmentCount = 1;
        framebufferInfo.pAttachments = &targetImageView;
        framebufferInfo.width = targetTexture->width;
        framebufferInfo.height = targetTexture->height;
        framebufferInfo.layers = 1;
        result = vkCreateFramebuffer(_gpuDevice->vkDevice, &framebufferInfo, nullptr, &framebuffer);
        if (result != VK_SUCCESS) {
            CC_LOG_WARNING("[NativeVideoGPU] framebuffer failed result=%d", result);
            cleanup();
            return false;
        }

        auto createShader = [&](const uint32_t *code, size_t codeSize, VkShaderModule *module) {
            VkShaderModuleCreateInfo shaderInfo{VK_STRUCTURE_TYPE_SHADER_MODULE_CREATE_INFO};
            shaderInfo.codeSize = codeSize;
            shaderInfo.pCode = code;
            return vkCreateShaderModule(_gpuDevice->vkDevice, &shaderInfo, nullptr, module);
        };
        result = createShader(NATIVE_VIDEO_BLIT_VERTEX_SHADER,
                              sizeof(NATIVE_VIDEO_BLIT_VERTEX_SHADER), &vertexShader);
        if (result == VK_SUCCESS) {
            result = createShader(NATIVE_VIDEO_BLIT_FRAGMENT_SHADER,
                                  sizeof(NATIVE_VIDEO_BLIT_FRAGMENT_SHADER), &fragmentShader);
        }
        if (result != VK_SUCCESS) {
            CC_LOG_WARNING("[NativeVideoGPU] shader module failed result=%d", result);
            cleanup();
            return false;
        }

        VkPipelineShaderStageCreateInfo shaderStages[2]{};
        shaderStages[0].sType = VK_STRUCTURE_TYPE_PIPELINE_SHADER_STAGE_CREATE_INFO;
        shaderStages[0].stage = VK_SHADER_STAGE_VERTEX_BIT;
        shaderStages[0].module = vertexShader;
        shaderStages[0].pName = "main";
        shaderStages[1].sType = VK_STRUCTURE_TYPE_PIPELINE_SHADER_STAGE_CREATE_INFO;
        shaderStages[1].stage = VK_SHADER_STAGE_FRAGMENT_BIT;
        shaderStages[1].module = fragmentShader;
        shaderStages[1].pName = "main";
        VkPipelineVertexInputStateCreateInfo vertexInput{
            VK_STRUCTURE_TYPE_PIPELINE_VERTEX_INPUT_STATE_CREATE_INFO};
        VkPipelineInputAssemblyStateCreateInfo inputAssembly{
            VK_STRUCTURE_TYPE_PIPELINE_INPUT_ASSEMBLY_STATE_CREATE_INFO};
        inputAssembly.topology = VK_PRIMITIVE_TOPOLOGY_TRIANGLE_LIST;
        VkPipelineViewportStateCreateInfo viewportState{
            VK_STRUCTURE_TYPE_PIPELINE_VIEWPORT_STATE_CREATE_INFO};
        viewportState.viewportCount = 1;
        viewportState.scissorCount = 1;
        VkPipelineRasterizationStateCreateInfo rasterization{
            VK_STRUCTURE_TYPE_PIPELINE_RASTERIZATION_STATE_CREATE_INFO};
        rasterization.polygonMode = VK_POLYGON_MODE_FILL;
        rasterization.cullMode = VK_CULL_MODE_NONE;
        rasterization.frontFace = VK_FRONT_FACE_COUNTER_CLOCKWISE;
        rasterization.lineWidth = 1.0F;
        VkPipelineMultisampleStateCreateInfo multisample{
            VK_STRUCTURE_TYPE_PIPELINE_MULTISAMPLE_STATE_CREATE_INFO};
        multisample.rasterizationSamples = VK_SAMPLE_COUNT_1_BIT;
        VkPipelineColorBlendAttachmentState blendAttachment{};
        blendAttachment.colorWriteMask = VK_COLOR_COMPONENT_R_BIT | VK_COLOR_COMPONENT_G_BIT
            | VK_COLOR_COMPONENT_B_BIT | VK_COLOR_COMPONENT_A_BIT;
        VkPipelineColorBlendStateCreateInfo colorBlend{
            VK_STRUCTURE_TYPE_PIPELINE_COLOR_BLEND_STATE_CREATE_INFO};
        colorBlend.attachmentCount = 1;
        colorBlend.pAttachments = &blendAttachment;
        const VkDynamicState dynamicStates[]{VK_DYNAMIC_STATE_VIEWPORT, VK_DYNAMIC_STATE_SCISSOR};
        VkPipelineDynamicStateCreateInfo dynamicState{
            VK_STRUCTURE_TYPE_PIPELINE_DYNAMIC_STATE_CREATE_INFO};
        dynamicState.dynamicStateCount = 2;
        dynamicState.pDynamicStates = dynamicStates;
        VkGraphicsPipelineCreateInfo pipelineInfo{VK_STRUCTURE_TYPE_GRAPHICS_PIPELINE_CREATE_INFO};
        pipelineInfo.stageCount = 2;
        pipelineInfo.pStages = shaderStages;
        pipelineInfo.pVertexInputState = &vertexInput;
        pipelineInfo.pInputAssemblyState = &inputAssembly;
        pipelineInfo.pViewportState = &viewportState;
        pipelineInfo.pRasterizationState = &rasterization;
        pipelineInfo.pMultisampleState = &multisample;
        pipelineInfo.pColorBlendState = &colorBlend;
        pipelineInfo.pDynamicState = &dynamicState;
        pipelineInfo.layout = pipelineLayout;
        pipelineInfo.renderPass = renderPass;
        result = vkCreateGraphicsPipelines(
            _gpuDevice->vkDevice, VK_NULL_HANDLE, 1, &pipelineInfo, nullptr, &pipeline);
        if (result != VK_SUCCESS) {
            CC_LOG_WARNING("[NativeVideoGPU] graphics pipeline failed result=%d", result);
            cleanup();
            return false;
        }

        VkDescriptorPoolSize poolSize{};
        poolSize.type = VK_DESCRIPTOR_TYPE_COMBINED_IMAGE_SAMPLER;
        poolSize.descriptorCount = 1;
        VkDescriptorPoolCreateInfo poolInfo{VK_STRUCTURE_TYPE_DESCRIPTOR_POOL_CREATE_INFO};
        poolInfo.maxSets = 1;
        poolInfo.poolSizeCount = 1;
        poolInfo.pPoolSizes = &poolSize;
        result = vkCreateDescriptorPool(_gpuDevice->vkDevice, &poolInfo, nullptr, &descriptorPool);
        VkDescriptorSet descriptorSet = VK_NULL_HANDLE;
        if (result == VK_SUCCESS) {
            VkDescriptorSetAllocateInfo descriptorAllocateInfo{
                VK_STRUCTURE_TYPE_DESCRIPTOR_SET_ALLOCATE_INFO};
            descriptorAllocateInfo.descriptorPool = descriptorPool;
            descriptorAllocateInfo.descriptorSetCount = 1;
            descriptorAllocateInfo.pSetLayouts = &descriptorSetLayout;
            result = vkAllocateDescriptorSets(
                _gpuDevice->vkDevice, &descriptorAllocateInfo, &descriptorSet);
        }
        if (result != VK_SUCCESS) {
            CC_LOG_WARNING("[NativeVideoGPU] descriptor allocation failed result=%d", result);
            cleanup();
            return false;
        }
        VkDescriptorImageInfo descriptorImage{};
        descriptorImage.sampler = sampler;
        descriptorImage.imageView = imageView;
        descriptorImage.imageLayout = VK_IMAGE_LAYOUT_SHADER_READ_ONLY_OPTIMAL;
        VkWriteDescriptorSet descriptorWrite{VK_STRUCTURE_TYPE_WRITE_DESCRIPTOR_SET};
        descriptorWrite.dstSet = descriptorSet;
        descriptorWrite.dstBinding = 0;
        descriptorWrite.descriptorCount = 1;
        descriptorWrite.descriptorType = VK_DESCRIPTOR_TYPE_COMBINED_IMAGE_SAMPLER;
        descriptorWrite.pImageInfo = &descriptorImage;
        vkUpdateDescriptorSets(_gpuDevice->vkDevice, 1, &descriptorWrite, 0, nullptr);

        waitAllFences();
        gpuTransportHub()->checkIn(
            [&](CCVKGPUCommandBuffer *gpuCommandBuffer) {
                VkImageMemoryBarrier sourceBarrier{VK_STRUCTURE_TYPE_IMAGE_MEMORY_BARRIER};
                sourceBarrier.srcAccessMask = 0;
                sourceBarrier.dstAccessMask = VK_ACCESS_SHADER_READ_BIT;
                sourceBarrier.oldLayout = VK_IMAGE_LAYOUT_UNDEFINED;
                sourceBarrier.newLayout = VK_IMAGE_LAYOUT_SHADER_READ_ONLY_OPTIMAL;
                sourceBarrier.srcQueueFamilyIndex = VK_QUEUE_FAMILY_IGNORED;
                sourceBarrier.dstQueueFamilyIndex = VK_QUEUE_FAMILY_IGNORED;
                sourceBarrier.image = image;
                sourceBarrier.subresourceRange.aspectMask = VK_IMAGE_ASPECT_COLOR_BIT;
                sourceBarrier.subresourceRange.levelCount = 1;
                sourceBarrier.subresourceRange.layerCount = 1;
                vkCmdPipelineBarrier(
                    gpuCommandBuffer->vkCommandBuffer,
                    VK_PIPELINE_STAGE_TOP_OF_PIPE_BIT,
                    VK_PIPELINE_STAGE_FRAGMENT_SHADER_BIT,
                    0, 0, nullptr, 0, nullptr, 1, &sourceBarrier);

                ThsvsImageBarrier targetBarrier{};
                targetBarrier.image = targetTexture->vkImage;
                targetBarrier.discardContents = true;
                targetBarrier.srcQueueFamilyIndex = VK_QUEUE_FAMILY_IGNORED;
                targetBarrier.dstQueueFamilyIndex = VK_QUEUE_FAMILY_IGNORED;
                targetBarrier.subresourceRange.aspectMask = targetTexture->aspectMask;
                targetBarrier.subresourceRange.levelCount = VK_REMAINING_MIP_LEVELS;
                targetBarrier.subresourceRange.layerCount = VK_REMAINING_ARRAY_LAYERS;
                targetBarrier.prevAccessCount = utils::toUint(targetTexture->currentAccessTypes.size());
                targetBarrier.pPrevAccesses = targetTexture->currentAccessTypes.data();
                targetBarrier.nextAccessCount = 1;
                targetBarrier.pNextAccesses = getAccessType(AccessFlagBit::COLOR_ATTACHMENT_WRITE);
                cmdFuncCCVKImageMemoryBarrier(gpuCommandBuffer, targetBarrier);

                VkRenderPassBeginInfo beginInfo{VK_STRUCTURE_TYPE_RENDER_PASS_BEGIN_INFO};
                beginInfo.renderPass = renderPass;
                beginInfo.framebuffer = framebuffer;
                beginInfo.renderArea.extent = {targetTexture->width, targetTexture->height};
                vkCmdBeginRenderPass(
                    gpuCommandBuffer->vkCommandBuffer, &beginInfo, VK_SUBPASS_CONTENTS_INLINE);
                const VkViewport viewport{
                    0.0F, 0.0F,
                    static_cast<float>(targetTexture->width),
                    static_cast<float>(targetTexture->height), 0.0F, 1.0F};
                const VkRect2D scissor{{0, 0}, {targetTexture->width, targetTexture->height}};
                vkCmdSetViewport(gpuCommandBuffer->vkCommandBuffer, 0, 1, &viewport);
                vkCmdSetScissor(gpuCommandBuffer->vkCommandBuffer, 0, 1, &scissor);
                vkCmdBindPipeline(
                    gpuCommandBuffer->vkCommandBuffer, VK_PIPELINE_BIND_POINT_GRAPHICS, pipeline);
                vkCmdBindDescriptorSets(
                    gpuCommandBuffer->vkCommandBuffer, VK_PIPELINE_BIND_POINT_GRAPHICS,
                    pipelineLayout, 0, 1, &descriptorSet, 0, nullptr);
                const NativeVideoCropPushConstants cropPushConstants{
                    static_cast<float>(frame.visibleRect.x) / frame.allocationWidth,
                    static_cast<float>(frame.visibleRect.y) / frame.allocationHeight,
                    static_cast<float>(frame.visibleRect.width) / frame.allocationWidth,
                    static_cast<float>(frame.visibleRect.height) / frame.allocationHeight,
                };
                vkCmdPushConstants(
                    gpuCommandBuffer->vkCommandBuffer, pipelineLayout,
                    VK_SHADER_STAGE_FRAGMENT_BIT, 0, sizeof(cropPushConstants),
                    &cropPushConstants);
                vkCmdDraw(gpuCommandBuffer->vkCommandBuffer, 3, 1, 0, 0);
                vkCmdEndRenderPass(gpuCommandBuffer->vkCommandBuffer);
            },
            true);
        targetTexture->currentAccessTypes.assign({THSVS_ACCESS_COLOR_ATTACHMENT_WRITE});
        targetTexture->transferAccess = THSVS_ACCESS_COLOR_ATTACHMENT_WRITE;
        gpuBarrierManager()->checkIn(targetTexture);
    }

    CC_LOG_INFO("[NativeVideoGPU] AHardwareBuffer Vulkan %s success size=%ux%u ahbFormat=%u vkFormat=%d externalFormat=%llu memoryType=%u linearFilter=%s model=%d range=%d",
                targetTexture != nullptr ? "blit" : "import",
                desc.width, desc.height, desc.format, formatProperties.format,
                static_cast<unsigned long long>(formatProperties.externalFormat), memoryTypeIndex,
                supportsLinearFilter ? "true" : "false",
                formatProperties.suggestedYcbcrModel, formatProperties.suggestedYcbcrRange);
    cleanup();
    return true;
}
#endif

void CCVKDevice::updateBackBufferCount(uint32_t backBufferCount) {
    if (backBufferCount <= _gpuDevice->backBufferCount) return;
    for (uint32_t i = _gpuDevice->backBufferCount; i < backBufferCount; i++) {
        _gpuFencePools.push_back(std::make_unique<CCVKGPUFencePool>(_gpuDevice.get()));
        _gpuRecycleBins.push_back(std::make_unique<CCVKGPURecycleBin>(_gpuDevice.get()));
        _gpuStagingBufferPools.push_back(std::make_unique<CCVKGPUStagingBufferPool>(_gpuDevice.get()));
    }
    _gpuBufferHub->updateBackBufferCount(backBufferCount);
    _gpuDescriptorSetHub->updateBackBufferCount(backBufferCount);
    _gpuDevice->backBufferCount = backBufferCount;
#if defined(VK_USE_PLATFORM_ANDROID_KHR)
    if (_nativeVideoVulkanState) {
        _nativeVideoVulkanState->inFlight.resize(backBufferCount);
    }
#endif
}

void CCVKDevice::initDeviceFeature() {
    _features[toNumber(Feature::ELEMENT_INDEX_UINT)] = true;
    _features[toNumber(Feature::INSTANCED_ARRAYS)] = true;
    _features[toNumber(Feature::MULTIPLE_RENDER_TARGETS)] = true;
    _features[toNumber(Feature::BLEND_MINMAX)] = true;
    _features[toNumber(Feature::COMPUTE_SHADER)] = true;
    _features[toNumber(Feature::INPUT_ATTACHMENT_BENEFIT)] = true;
    _features[toNumber(Feature::SUBPASS_COLOR_INPUT)] = true;
    _features[toNumber(Feature::SUBPASS_DEPTH_STENCIL_INPUT)] = true;
    _features[toNumber(Feature::RASTERIZATION_ORDER_NOCOHERENT)] = true;
    _features[toNumber(Feature::MULTI_SAMPLE_RESOLVE_DEPTH_STENCIL)] = checkExtension("VK_KHR_depth_stencil_resolve");

    _gpuContext->debugReport =
        _gpuContext->checkExtension(VK_EXT_DEBUG_REPORT_EXTENSION_NAME) &&
        checkExtension(VK_EXT_DEBUG_MARKER_EXTENSION_NAME) &&
        (vkCmdDebugMarkerBeginEXT != nullptr) &&
        (vkCmdDebugMarkerInsertEXT != nullptr) &&
        (vkCmdDebugMarkerEndEXT != nullptr);
    _gpuContext->debugUtils =
        _gpuContext->checkExtension(VK_EXT_DEBUG_UTILS_EXTENSION_NAME) &&
        (vkCmdBeginDebugUtilsLabelEXT != nullptr) &&
        (vkCmdInsertDebugUtilsLabelEXT != nullptr) &&
        (vkCmdEndDebugUtilsLabelEXT != nullptr);
}

void CCVKDevice::initFormatFeature() {
    const auto formatLen = static_cast<size_t>(Format::COUNT);
    VkFormatProperties properties = {};
    VkFormat format = {};
    VkFormatFeatureFlags formatFeature = {};
    for (uint32_t i = toNumber(Format::R8); i < formatLen; ++i) {
        if (static_cast<Format>(i) == Format::ETC_RGB8) continue;
        format = mapVkFormat(static_cast<Format>(i), _gpuDevice.get());
        vkGetPhysicalDeviceFormatProperties(_gpuContext->physicalDevice, format, &properties);

        // render buffer support
        formatFeature = VK_FORMAT_FEATURE_COLOR_ATTACHMENT_BIT | VK_FORMAT_FEATURE_DEPTH_STENCIL_ATTACHMENT_BIT;
        if (properties.optimalTilingFeatures & formatFeature) {
            _formatFeatures[i] |= FormatFeature::RENDER_TARGET;
        }
        // texture storage support
        formatFeature = VK_FORMAT_FEATURE_STORAGE_IMAGE_BIT;
        if (properties.optimalTilingFeatures & formatFeature) {
            _formatFeatures[i] |= FormatFeature::STORAGE_TEXTURE;
        }
        // sampled render target support
        formatFeature = VK_FORMAT_FEATURE_SAMPLED_IMAGE_BIT;
        if (properties.optimalTilingFeatures & formatFeature) {
            _formatFeatures[i] |= FormatFeature::SAMPLED_TEXTURE;
        }
        // linear filter support
        formatFeature = VK_FORMAT_FEATURE_SAMPLED_IMAGE_FILTER_LINEAR_BIT;
        if (properties.optimalTilingFeatures & formatFeature) {
            _formatFeatures[i] |= FormatFeature::LINEAR_FILTER;
        }
        // vertex attribute support
        formatFeature = VK_FORMAT_FEATURE_VERTEX_BUFFER_BIT;
        if (properties.bufferFeatures & formatFeature) {
            _formatFeatures[i] |= FormatFeature::VERTEX_ATTRIBUTE;
        }
        // shading reate support
        formatFeature = VK_FORMAT_FEATURE_FRAGMENT_SHADING_RATE_ATTACHMENT_BIT_KHR;
        if (properties.optimalTilingFeatures & formatFeature) {
            _formatFeatures[i] |= FormatFeature ::SHADING_RATE;
        }
    }
}

void CCVKDevice::initExtensionCapability() {
    _caps.supportVariableRateShading = checkExtension(VK_KHR_FRAGMENT_SHADING_RATE_EXTENSION_NAME);
    _caps.supportVariableRateShading &= _gpuContext->physicalDeviceFragmentShadingRateFeatures.pipelineFragmentShadingRate &&
                                        _gpuContext->physicalDeviceFragmentShadingRateFeatures.attachmentFragmentShadingRate;
    _caps.supportVariableRateShading &= hasFlag(_formatFeatures[static_cast<uint32_t>(Format::R8UI)], FormatFeatureBit::SHADING_RATE);

    _caps.supportSubPassShading = checkExtension(VK_HUAWEI_SUBPASS_SHADING_EXTENSION_NAME);
}

CommandBuffer *CCVKDevice::createCommandBuffer(const CommandBufferInfo & /*info*/, bool /*hasAgent*/) {
    return ccnew CCVKCommandBuffer;
}

Queue *CCVKDevice::createQueue() {
    return ccnew CCVKQueue;
}

QueryPool *CCVKDevice::createQueryPool() {
    return ccnew CCVKQueryPool;
}

Swapchain *CCVKDevice::createSwapchain() {
    if (_xr) {
        _xr->createXRSwapchains();
    }
    return ccnew CCVKSwapchain;
}

Buffer *CCVKDevice::createBuffer() {
    return ccnew CCVKBuffer;
}

Texture *CCVKDevice::createTexture() {
    return ccnew CCVKTexture;
}

Shader *CCVKDevice::createShader() {
    return ccnew CCVKShader;
}

InputAssembler *CCVKDevice::createInputAssembler() {
    return ccnew CCVKInputAssembler;
}

RenderPass *CCVKDevice::createRenderPass() {
    return ccnew CCVKRenderPass;
}

Framebuffer *CCVKDevice::createFramebuffer() {
    return ccnew CCVKFramebuffer;
}

DescriptorSet *CCVKDevice::createDescriptorSet() {
    return ccnew CCVKDescriptorSet;
}

DescriptorSetLayout *CCVKDevice::createDescriptorSetLayout() {
    return ccnew CCVKDescriptorSetLayout;
}

PipelineLayout *CCVKDevice::createPipelineLayout() {
    return ccnew CCVKPipelineLayout;
}

PipelineState *CCVKDevice::createPipelineState() {
    return ccnew CCVKPipelineState;
}

Sampler *CCVKDevice::createSampler(const SamplerInfo &info) {
    return ccnew CCVKSampler(info);
}

GeneralBarrier *CCVKDevice::createGeneralBarrier(const GeneralBarrierInfo &info) {
    return ccnew CCVKGeneralBarrier(info);
}

TextureBarrier *CCVKDevice::createTextureBarrier(const TextureBarrierInfo &info) {
    return ccnew CCVKTextureBarrier(info);
}

BufferBarrier *CCVKDevice::createBufferBarrier(const BufferBarrierInfo &info) {
    return ccnew CCVKBufferBarrier(info);
}

void CCVKDevice::copyBuffersToTexture(const uint8_t *const *buffers, Texture *dst, const BufferTextureCopy *regions, uint32_t count) {
    CC_PROFILE(CCVKDeviceCopyBuffersToTexture);
    gpuTransportHub()->checkIn([this, buffers, dst, regions, count](CCVKGPUCommandBuffer *gpuCommandBuffer) {
        cmdFuncCCVKCopyBuffersToTexture(this, buffers, static_cast<CCVKTexture *>(dst)->gpuTexture(), regions, count, gpuCommandBuffer);
    });
}

void CCVKDevice::copyTextureToBuffers(Texture *srcTexture, uint8_t *const *buffers, const BufferTextureCopy *regions, uint32_t count) {
    CC_PROFILE(CCVKDeviceCopyTextureToBuffers);
    uint32_t totalSize = 0U;
    Format format = srcTexture->getFormat();
    ccstd::vector<std::pair<uint32_t, uint32_t>> regionOffsetSizes(count);
    for (size_t i = 0U; i < count; ++i) {
        const BufferTextureCopy &region = regions[i];
        uint32_t w = region.buffStride > 0 ? region.buffStride : region.texExtent.width;
        uint32_t h = region.buffTexHeight > 0 ? region.buffTexHeight : region.texExtent.height;
        uint32_t regionSize = formatSize(format, w, h, region.texExtent.depth);
        regionOffsetSizes[i] = {totalSize, regionSize};
        totalSize += regionSize;
    }

    uint32_t texelSize = GFX_FORMAT_INFOS[toNumber(format)].size;
    IntrusivePtr<CCVKGPUBufferView> stagingBuffer = gpuStagingBufferPool()->alloc(totalSize, texelSize);

    // make sure the src texture is up-to-date
    waitAllFences();

    _gpuTransportHub->checkIn(
        [&](CCVKGPUCommandBuffer *cmdBuffer) {
            cmdFuncCCVKCopyTextureToBuffers(this, static_cast<const CCVKTexture *>(srcTexture)->gpuTexture(), stagingBuffer, regions, count, cmdBuffer);
        },
        true);

    for (uint32_t i = 0; i < count; ++i) {
        uint32_t regionOffset = 0;
        uint32_t regionSize = 0;
        std::tie(regionOffset, regionSize) = regionOffsetSizes[i];
        memcpy(buffers[i], stagingBuffer->mappedData() + regionOffset, regionSize);
    }
}

bool CCVKDevice::blitTexture(Texture *src, Texture *dst, const TextureBlit *regions, uint32_t count, Filter filter) {
    if (src == nullptr || dst == nullptr || regions == nullptr || count == 0 || src == dst) {
        return false;
    }

    auto *srcTexture = static_cast<CCVKTexture *>(src)->gpuTexture();
    auto *dstTexture = static_cast<CCVKTexture *>(dst)->gpuTexture();
    if (srcTexture == nullptr || dstTexture == nullptr || srcTexture == dstTexture) {
        return false;
    }

    gpuTransportHub()->checkIn([this, srcTexture, dstTexture, regions, count, filter](CCVKGPUCommandBuffer *gpuCommandBuffer) {
        cmdFuncCCVKBlitTexture(this, srcTexture, dstTexture, regions, count, filter, gpuCommandBuffer);
    });
    return true;
}

void CCVKDevice::getQueryPoolResults(QueryPool *queryPool) {
    CC_PROFILE(CCVKDeviceGetQueryPoolResults);
    auto *vkQueryPool = static_cast<CCVKQueryPool *>(queryPool);
    auto queryCount = static_cast<uint32_t>(vkQueryPool->_ids.size());
    CC_ASSERT(queryCount <= vkQueryPool->getMaxQueryObjects());

    const bool bWait = queryPool->getForceWait();
    uint32_t width = bWait ? 1U : 2U;
    uint64_t stride = sizeof(uint64_t) * width;
    VkQueryResultFlagBits flag = bWait ? VK_QUERY_RESULT_WAIT_BIT : VK_QUERY_RESULT_WITH_AVAILABILITY_BIT;
    ccstd::vector<uint64_t> results(queryCount * width, 0);

    if (queryCount > 0U) {
        VkResult result = vkGetQueryPoolResults(
            gpuDevice()->vkDevice,
            vkQueryPool->_gpuQueryPool->vkPool,
            0,
            queryCount,
            static_cast<size_t>(queryCount * stride),
            results.data(),
            stride,
            VK_QUERY_RESULT_64_BIT | flag);
        CC_ASSERT(result == VK_SUCCESS || result == VK_NOT_READY);
    }

    ccstd::unordered_map<uint32_t, uint64_t> mapResults;
    for (auto queryId = 0U; queryId < queryCount; queryId++) {
        uint32_t offset = queryId * width;
        if (bWait || results[offset + 1] > 0) {
            uint32_t id = vkQueryPool->_ids[queryId];
            auto iter = mapResults.find(id);
            if (iter != mapResults.end()) {
                iter->second += results[offset];
            } else {
                mapResults[id] = results[offset];
            }
        }
    }

    {
        std::lock_guard<std::mutex> lock(vkQueryPool->_mutex);
        vkQueryPool->_results = std::move(mapResults);
    }
}

//////////////////////////// Function Fallbacks /////////////////////////////////////////

static VkResult VKAPI_PTR vkCreateRenderPass2KHRFallback(
    VkDevice device,
    const VkRenderPassCreateInfo2 *pCreateInfo,
    const VkAllocationCallbacks *pAllocator,
    VkRenderPass *pRenderPass) {
    static ccstd::vector<VkAttachmentDescription> attachmentDescriptions;
    static ccstd::vector<VkSubpassDescription> subpassDescriptions;
    static ccstd::vector<VkAttachmentReference> attachmentReferences;
    static ccstd::vector<VkSubpassDependency> subpassDependencies;
    static ccstd::vector<size_t> inputs;
    static ccstd::vector<size_t> colors;
    static ccstd::vector<size_t> resolves;
    static ccstd::vector<size_t> depths;

    attachmentDescriptions.resize(pCreateInfo->attachmentCount);
    for (uint32_t i = 0; i < pCreateInfo->attachmentCount; ++i) {
        VkAttachmentDescription &desc{attachmentDescriptions[i]};
        const VkAttachmentDescription2 &desc2{pCreateInfo->pAttachments[i]};
        desc.flags = desc2.flags;
        desc.format = desc2.format;
        desc.samples = desc2.samples;
        desc.loadOp = desc2.loadOp;
        desc.storeOp = desc2.storeOp;
        desc.stencilLoadOp = desc2.stencilLoadOp;
        desc.stencilStoreOp = desc2.stencilStoreOp;
        desc.initialLayout = desc2.initialLayout;
        desc.finalLayout = desc2.finalLayout;
    }

    subpassDescriptions.resize(pCreateInfo->subpassCount);
    attachmentReferences.clear();
    inputs.assign(pCreateInfo->subpassCount, std::numeric_limits<size_t>::max());
    colors.assign(pCreateInfo->subpassCount, std::numeric_limits<size_t>::max());
    resolves.assign(pCreateInfo->subpassCount, std::numeric_limits<size_t>::max());
    depths.assign(pCreateInfo->subpassCount, std::numeric_limits<size_t>::max());
    for (uint32_t i = 0; i < pCreateInfo->subpassCount; ++i) {
        const VkSubpassDescription2 &desc2{pCreateInfo->pSubpasses[i]};
        if (desc2.inputAttachmentCount) {
            inputs[i] = attachmentReferences.size();
            for (uint32_t j = 0; j < desc2.inputAttachmentCount; ++j) {
                attachmentReferences.push_back({desc2.pInputAttachments[j].attachment, desc2.pInputAttachments[j].layout});
            }
        }
        if (desc2.colorAttachmentCount) {
            colors[i] = attachmentReferences.size();
            for (uint32_t j = 0; j < desc2.colorAttachmentCount; ++j) {
                attachmentReferences.push_back({desc2.pColorAttachments[j].attachment, desc2.pColorAttachments[j].layout});
            }
            if (desc2.pResolveAttachments) {
                resolves[i] = attachmentReferences.size();
                for (uint32_t j = 0; j < desc2.colorAttachmentCount; ++j) {
                    attachmentReferences.push_back({desc2.pResolveAttachments[j].attachment, desc2.pResolveAttachments[j].layout});
                }
            }
        }
        if (desc2.pDepthStencilAttachment) {
            depths[i] = attachmentReferences.size();
            attachmentReferences.push_back({desc2.pDepthStencilAttachment->attachment, desc2.pDepthStencilAttachment->layout});
        }
    }
    for (uint32_t i = 0; i < pCreateInfo->subpassCount; ++i) {
        VkSubpassDescription &desc{subpassDescriptions[i]};
        const VkSubpassDescription2 &desc2{pCreateInfo->pSubpasses[i]};
        desc.flags = desc2.flags;
        desc.pipelineBindPoint = desc2.pipelineBindPoint;
        desc.inputAttachmentCount = desc2.inputAttachmentCount;
        desc.pInputAttachments = inputs[i] > attachmentReferences.size() ? nullptr : &attachmentReferences[inputs[i]];
        desc.colorAttachmentCount = desc2.colorAttachmentCount;
        desc.pColorAttachments = colors[i] > attachmentReferences.size() ? nullptr : &attachmentReferences[colors[i]];
        desc.pResolveAttachments = resolves[i] > attachmentReferences.size() ? nullptr : &attachmentReferences[resolves[i]];
        desc.pDepthStencilAttachment = depths[i] > attachmentReferences.size() ? nullptr : &attachmentReferences[depths[i]];
        desc.preserveAttachmentCount = desc2.preserveAttachmentCount;
        desc.pPreserveAttachments = desc2.pPreserveAttachments;
    }

    subpassDependencies.resize(pCreateInfo->dependencyCount);
    for (uint32_t i = 0; i < pCreateInfo->dependencyCount; ++i) {
        VkSubpassDependency &desc{subpassDependencies[i]};
        const VkSubpassDependency2 &desc2{pCreateInfo->pDependencies[i]};
        desc.srcSubpass = desc2.srcSubpass;
        desc.dstSubpass = desc2.dstSubpass;
        desc.srcStageMask = desc2.srcStageMask;
        desc.dstStageMask = desc2.dstStageMask;
        desc.srcAccessMask = desc2.srcAccessMask;
        desc.dstAccessMask = desc2.dstAccessMask;
        desc.dependencyFlags = desc2.dependencyFlags;
    }

    VkRenderPassCreateInfo renderPassCreateInfo{VK_STRUCTURE_TYPE_RENDER_PASS_CREATE_INFO};
    renderPassCreateInfo.attachmentCount = utils::toUint(attachmentDescriptions.size());
    renderPassCreateInfo.pAttachments = attachmentDescriptions.data();
    renderPassCreateInfo.subpassCount = utils::toUint(subpassDescriptions.size());
    renderPassCreateInfo.pSubpasses = subpassDescriptions.data();
    renderPassCreateInfo.dependencyCount = utils::toUint(subpassDependencies.size());
    renderPassCreateInfo.pDependencies = subpassDependencies.data();

    return vkCreateRenderPass(device, &renderPassCreateInfo, pAllocator, pRenderPass);
}

SampleCount CCVKDevice::getMaxSampleCount(Format format, TextureUsage usage, TextureFlags flags) const {
    auto vkFormat = mapVkFormat(format, gpuDevice());
    auto usages = mapVkImageUsageFlags(usage, flags);

    VkImageFormatProperties imageFormatProperties = {};
    vkGetPhysicalDeviceImageFormatProperties(_gpuContext->physicalDevice, vkFormat, VK_IMAGE_TYPE_2D,
                                             VK_IMAGE_TILING_OPTIMAL, usages, 0, &imageFormatProperties);

    if (imageFormatProperties.sampleCounts & VK_SAMPLE_COUNT_64_BIT) return SampleCount::X64;
    if (imageFormatProperties.sampleCounts & VK_SAMPLE_COUNT_32_BIT) return SampleCount::X32;
    if (imageFormatProperties.sampleCounts & VK_SAMPLE_COUNT_16_BIT) return SampleCount::X16;
    if (imageFormatProperties.sampleCounts & VK_SAMPLE_COUNT_8_BIT) return SampleCount::X8;
    if (imageFormatProperties.sampleCounts & VK_SAMPLE_COUNT_4_BIT) return SampleCount::X4;
    if (imageFormatProperties.sampleCounts & VK_SAMPLE_COUNT_2_BIT) return SampleCount::X2;

    return SampleCount::X1;
}

} // namespace gfx
} // namespace cc
