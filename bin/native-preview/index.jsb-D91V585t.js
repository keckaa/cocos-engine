System.register(['./index-DuJlV67f.js', './device-DYzS-TSw.js', './global-exports-h5aS7I8G.js', './system-info-DPlhJ1GK.js', './pipeline-sub-state.jsb-BJuV4LAv.js'], (function (exports) {
    'use strict';
    var sys, screen, replaceProperty, removeProperty, SwapchainInfo, DeviceInfo, Device$1, defines, PipelineStateInfo, cclegacy, settings, Settings, BrowserType, errorID, getError, BlendTarget, BlendState, RasterizerState, DepthStencilState;
    return {
        setters: [function (module) {
            sys = module.f;
            screen = module.K;
            replaceProperty = module.z;
            removeProperty = module.A;
        }, function (module) {
            SwapchainInfo = module.z;
            DeviceInfo = module.E;
            Device$1 = module.G;
            defines = module.H;
            PipelineStateInfo = module.I;
        }, function (module) {
            cclegacy = module.c;
        }, function (module) {
            settings = module.s;
            Settings = module.t;
            BrowserType = module.u;
            errorID = module.j;
            getError = module.g;
        }, function (module) {
            BlendTarget = module.B;
            BlendState = module.a;
            RasterizerState = module.R;
            DepthStencilState = module.D;
        }],
        execute: (function () {

            let LegacyRenderMode; exports("L", LegacyRenderMode);
            (function (LegacyRenderMode) {
              LegacyRenderMode[LegacyRenderMode["AUTO"] = 0] = "AUTO";
              LegacyRenderMode[LegacyRenderMode["CANVAS"] = 1] = "CANVAS";
              LegacyRenderMode[LegacyRenderMode["WEBGL"] = 2] = "WEBGL";
              LegacyRenderMode[LegacyRenderMode["HEADLESS"] = 3] = "HEADLESS";
              LegacyRenderMode[LegacyRenderMode["WEBGPU"] = 4] = "WEBGPU";
            })(LegacyRenderMode || (exports("L", LegacyRenderMode = {})));
            let RenderType; exports("f", RenderType);
            (function (RenderType) {
              RenderType[RenderType["UNKNOWN"] = -1] = "UNKNOWN";
              RenderType[RenderType["CANVAS"] = 0] = "CANVAS";
              RenderType[RenderType["WEBGL"] = 1] = "WEBGL";
              RenderType[RenderType["WEBGPU"] = 2] = "WEBGPU";
              RenderType[RenderType["OPENGL"] = 3] = "OPENGL";
              RenderType[RenderType["HEADLESS"] = 4] = "HEADLESS";
            })(RenderType || (exports("f", RenderType = {})));
            class DeviceManager {
              constructor() {
                this.initialized = false;
                this._gfxDevice = undefined;
                this._canvas = null;
                this._swapchain = undefined;
                this._renderType = RenderType.UNKNOWN;
                this._deviceInitialized = false;
              }
              get gfxDevice() {
                return this._gfxDevice;
              }
              get swapchain() {
                return this._swapchain;
              }
              _tryInitializeWebGPUDevice(DeviceConstructor, info) {
                if (this._deviceInitialized) {
                  return Promise.resolve(true);
                }
                if (DeviceConstructor) {
                  this._gfxDevice = new DeviceConstructor();
                  return new Promise((resolve, reject) => {
                    this._gfxDevice.initialize(info).then(val => {
                      this._deviceInitialized = val;
                      resolve(val);
                    }).catch(err => {
                      reject(err);
                    });
                  });
                }
                return Promise.resolve(false);
              }
              _tryInitializeDeviceSync(DeviceConstructor, info) {
                if (this._deviceInitialized) {
                  return true;
                }
                if (DeviceConstructor) {
                  this._gfxDevice = new DeviceConstructor();
                  this._deviceInitialized = this._gfxDevice.initialize(info);
                }
                return this._deviceInitialized;
              }
              init(canvas, bindingMappingInfo) {
                if (this.initialized) {
                  return true;
                }
                const renderMode = settings.querySettings(Settings.Category.RENDERING, 'renderMode');
                this._canvas = canvas;
                if (this._canvas) {
                  this._canvas.oncontextmenu = () => false;
                }
                this._renderType = this._determineRenderType(renderMode);
                this._deviceInitialized = false;
                const deviceInfo = new DeviceInfo(bindingMappingInfo);
                if (this._renderType === RenderType.WEBGL || this._renderType === RenderType.WEBGPU) {
                  if (globalThis.gfx) {
                    this._gfxDevice = gfx.DeviceManager.create(deviceInfo);
                  } else {
                    let useWebGL2 = !!globalThis.WebGL2RenderingContext;
                    globalThis.navigator.userAgent.toLowerCase();
                    if (sys.browserType === BrowserType.UC) {
                      useWebGL2 = false;
                    }
                    Device$1.canvas = canvas;
                    if (this._renderType === RenderType.WEBGPU && cclegacy.WebGPUDevice) {
                      return new Promise((resolve, reject) => {
                        this._tryInitializeWebGPUDevice(cclegacy.WebGPUDevice, deviceInfo).then(val => {
                          this._initSwapchain();
                          resolve(val);
                        }).catch(err => {
                          reject(err);
                        });
                      });
                    }
                    if (useWebGL2 && cclegacy.WebGL2Device) {
                      this._tryInitializeDeviceSync(cclegacy.WebGL2Device, deviceInfo);
                    }
                    if (cclegacy.WebGLDevice) {
                      this._tryInitializeDeviceSync(cclegacy.WebGLDevice, deviceInfo);
                    }
                    if (cclegacy.EmptyDevice) {
                      this._tryInitializeDeviceSync(cclegacy.EmptyDevice, deviceInfo);
                    }
                    this._initSwapchain();
                  }
                } else if (this._renderType === RenderType.HEADLESS && cclegacy.EmptyDevice) {
                  this._tryInitializeDeviceSync(cclegacy.EmptyDevice, deviceInfo);
                  this._initSwapchain();
                }
                if (!this._gfxDevice) {
                  errorID(16337);
                  this._renderType = RenderType.UNKNOWN;
                  return false;
                }
                return true;
              }
              _initSwapchain() {
                const swapchainInfo = new SwapchainInfo(1, this._canvas);
                const windowSize = screen.windowSize;
                swapchainInfo.width = windowSize.width;
                swapchainInfo.height = windowSize.height;
                this._swapchain = this._gfxDevice.createSwapchain(swapchainInfo);
              }
              _supportWebGPU() {
                return 'gpu' in globalThis.navigator;
              }
              _determineRenderType(renderMode) {
                if (typeof renderMode !== 'number' || renderMode > LegacyRenderMode.WEBGPU || renderMode < LegacyRenderMode.AUTO) {
                  renderMode = LegacyRenderMode.AUTO;
                }
                let renderType = RenderType.CANVAS;
                let supportRender = false;
                if (renderMode === LegacyRenderMode.CANVAS) {
                  renderType = RenderType.CANVAS;
                  supportRender = true;
                } else if (renderMode === LegacyRenderMode.AUTO || renderMode === LegacyRenderMode.WEBGPU) {
                  renderType = this._supportWebGPU() && true ? RenderType.WEBGPU : RenderType.WEBGL;
                  supportRender = true;
                } else if (renderMode === LegacyRenderMode.WEBGL) {
                  renderType = RenderType.WEBGL;
                  supportRender = true;
                } else if (renderMode === LegacyRenderMode.HEADLESS) {
                  renderType = RenderType.HEADLESS;
                  supportRender = true;
                }
                if (!supportRender) {
                  throw new Error(getError(3820, renderMode));
                }
                return renderType;
              }
            } exports("c", DeviceManager);
            const deviceManager = exports("d", new DeviceManager());

            const polyfills = {
              GFXDevice: true,
              GFXBuffer: true,
              GFXTexture: true,
              GFXSampler: true,
              GFXShader: true,
              GFXInputAssembler: true,
              GFXRenderPass: true,
              GFXFramebuffer: true,
              GFXPipelineState: true,
              GFXCommandBuffer: true,
              GFXQueue: true,
              GFXObjectType: true,
              GFXObject: false,
              GFXAttributeName: true,
              GFXType: true,
              GFXFormat: true,
              GFXBufferUsageBit: true,
              GFXMemoryUsageBit: true,
              GFXBufferFlagBit: true,
              GFXBufferAccessBit: 'MemoryAccessBit',
              GFXPrimitiveMode: true,
              GFXPolygonMode: true,
              GFXShadeModel: true,
              GFXCullMode: true,
              GFXComparisonFunc: true,
              GFXStencilOp: true,
              GFXBlendOp: true,
              GFXBlendFactor: true,
              GFXColorMask: true,
              GFXFilter: true,
              GFXAddress: true,
              GFXTextureType: true,
              GFXTextureUsageBit: true,
              GFXSampleCount: true,
              GFXTextureFlagBit: true,
              GFXShaderStageFlagBit: true,
              GFXDescriptorType: true,
              GFXCommandBufferType: true,
              GFXLoadOp: true,
              GFXStoreOp: true,
              GFXPipelineBindPoint: true,
              GFXDynamicStateFlagBit: true,
              GFXStencilFace: true,
              GFXQueueType: true,
              GFXRect: true,
              GFXViewport: true,
              GFXColor: true,
              GFXClearFlag: true,
              GFXOffset: true,
              GFXExtent: true,
              GFXTextureSubres: 'TextureSubresLayers',
              GFXTextureCopy: true,
              GFXBufferTextureCopy: true,
              GFXFormatType: true,
              GFXFormatInfo: true,
              GFXMemoryStatus: true,
              GFXFormatInfos: true,
              GFXFormatSize: true,
              GFXFormatSurfaceSize: true,
              GFXGetTypeSize: true,
              getTypedArrayConstructor: false
            };
            for (const name in polyfills) {
              let newName = polyfills[name];
              if (newName === true) {
                newName = name.slice(3);
              } else if (newName === false) {
                newName = name;
              }
              replaceProperty(cclegacy, 'cc', [{
                name,
                newName,
                target: cclegacy.gfx,
                targetName: 'cc.gfx'
              }]);
            }
            removeProperty(cclegacy, 'cc', [{
              name: 'GFX_MAX_VERTEX_ATTRIBUTES'
            }, {
              name: 'GFX_MAX_TEXTURE_UNITS'
            }, {
              name: 'GFX_MAX_ATTACHMENTS'
            }, {
              name: 'GFX_MAX_BUFFER_BINDINGS'
            }, {
              name: 'GFXTextureLayout'
            }]);

            const DescriptorSet = exports("D", gfx.DescriptorSet);
            const Buffer = exports("B", gfx.Buffer);
            const CommandBuffer = exports("C", gfx.CommandBuffer);
            const Device = exports("b", gfx.Device);
            const Swapchain = exports("h", gfx.Swapchain);
            const Framebuffer = exports("F", gfx.Framebuffer);
            const InputAssembler = exports("I", gfx.InputAssembler);
            const DescriptorSetLayout = exports("a", gfx.DescriptorSetLayout);
            const PipelineLayout = exports("P", gfx.PipelineLayout);
            const PipelineState = exports("e", gfx.PipelineState);
            const Queue = exports("Q", gfx.Queue);
            const RenderPass = exports("R", gfx.RenderPass);
            const Shader = exports("g", gfx.Shader);
            const Texture = exports("T", gfx.Texture);
            const Sampler = exports("S", gfx.Sampler);
            const GeneralBarrier = exports("G", gfx.GeneralBarrier);
            const TextureBarrier = exports("i", gfx.TextureBarrier);
            const polyfillCC = Object.assign({}, defines);
            polyfillCC.GFXObject = gfx.GFXObject;
            polyfillCC.Device = gfx.Device;
            polyfillCC.Swapchain = gfx.Swapchain;
            polyfillCC.Buffer = gfx.Buffer;
            polyfillCC.Texture = gfx.Texture;
            polyfillCC.Sampler = gfx.Sampler;
            polyfillCC.Shader = gfx.Shader;
            polyfillCC.InputAssembler = gfx.InputAssembler;
            polyfillCC.RenderPass = gfx.RenderPass;
            polyfillCC.Framebuffer = gfx.Framebuffer;
            polyfillCC.DescriptorSet = gfx.DescriptorSet;
            polyfillCC.DescriptorSetLayout = gfx.DescriptorSetLayout;
            polyfillCC.PipelineLayout = gfx.PipelineLayout;
            polyfillCC.PipelineState = gfx.PipelineState;
            polyfillCC.CommandBuffer = gfx.CommandBuffer;
            polyfillCC.Queue = gfx.Queue;
            polyfillCC.GeneralBarrier = gfx.GeneralBarrier;
            polyfillCC.TextureBarrier = gfx.TextureBarrier;
            cclegacy.gfx = polyfillCC;
            polyfillCC.BlendTarget = BlendTarget;
            polyfillCC.BlendState = BlendState;
            polyfillCC.RasterizerState = RasterizerState;
            polyfillCC.DepthStencilState = DepthStencilState;
            polyfillCC.PipelineStateInfo = PipelineStateInfo;

        })
    };
}));
