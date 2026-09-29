#version 450

layout(set = 0, binding = 0) uniform sampler2D u_videoFrame;
layout(push_constant) uniform NativeVideoCrop {
    vec4 uvTransform;
} u_crop;
layout(location = 0) in vec2 v_uv;
layout(location = 0) out vec4 o_color;

void main() {
    vec2 uv = u_crop.uvTransform.xy + v_uv * u_crop.uvTransform.zw;
    o_color = vec4(texture(u_videoFrame, uv).rgb, 1.0);
}
