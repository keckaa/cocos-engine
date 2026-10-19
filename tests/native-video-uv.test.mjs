import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';

// Compile the actual blitter UV block, independent of GL and Android headers.
// Golden coordinates verify input orientation, asymmetric crop, rotation and
// mirroring rather than accepting a second copy of the implementation.
for (const backend of ['gles2', 'gles3']) {
    test(`${backend}: decoded orientation retains producer crop/rotation/mirror`, () => {
        const device = backend === 'gles2' ? 'GLES2' : 'GLES3';
        const source = readFileSync(new URL(
            `../native/cocos/renderer/gfx-${backend}/${device}Device.cpp`, import.meta.url), 'utf8');
        const begin = source.indexOf('        const float left = textureTransform');
        const end = source.indexOf(`        cmdFunc${device}UpdateBuffer`, begin);
        assert.ok(begin >= 0 && end > begin, 'Expected production UV block');
        const block = source.slice(begin, end);
        const folder = mkdtempSync(join(tmpdir(), 'cocos-video-uv-'));
        try {
            const input = join(folder, 'uv.cpp');
            const binary = join(folder, process.platform === 'win32' ? 'uv.exe' : 'uv');
            writeFileSync(input, `
#include <array>
#include <cmath>
#include <iostream>
#include <stdexcept>
struct Rect { unsigned x, y, width, height; };
struct Frame { unsigned allocationWidth, allocationHeight; Rect visibleRect; };
std::array<float, 16> production(const Frame &frame, const float *textureTransform) {
${block}
    std::array<float, 16> result{};
    for (unsigned i = 0; i < 16; ++i) result[i] = vertices[i];
    return result;
}
void check(const char *label, const Frame &frame, const float *matrix,
           const std::array<float, 8> &expected) {
    const auto actual = production(frame, matrix);
    constexpr float positions[]{-1, -1, 1, -1, -1, 1, 1, 1};
    for (unsigned corner = 0; corner < 4; ++corner) {
        for (unsigned axis = 0; axis < 2; ++axis) {
            const unsigned xy = corner * 2 + axis;
            if (actual[corner * 4 + axis] != positions[xy]
                || std::abs(actual[corner * 4 + 2 + axis] - expected[xy]) > 0.00001F) {
                std::cerr << label << " corner=" << corner << " axis=" << axis
                          << " actual=" << actual[corner * 4 + 2 + axis]
                          << " expected=" << expected[xy] << std::endl;
                throw std::runtime_error(label);
            }
        }
    }
}
int main() {
    const Frame full{128, 64, {0, 0, 128, 64}};
    const Frame padded{128, 64, {16, 8, 64, 32}};
    check("AHardwareBuffer full", full, nullptr, {0,0, 1,0, 0,1, 1,1});
    check("AHardwareBuffer crop", padded, nullptr,
          {.125F,.125F, .625F,.125F, .125F,.625F, .625F,.625F});
    const float vertical[]{1,0,0,0, 0,-1,0,0, 0,0,1,0, 0,1,0,1};
    check("SurfaceTexture vertical", full, vertical, {0,0, 1,0, 0,1, 1,1});
    const float crop[]{.5F,0,0,0, 0,-.5F,0,0, 0,0,1,0, .125F,.625F,0,1};
    check("SurfaceTexture asymmetric crop without double crop", padded, crop,
          {.125F,.125F, .625F,.125F, .125F,.625F, .625F,.625F});
    const float rotate[]{0,.75F,0,0, .5F,0,0,0, 0,0,1,0, .125F,.125F,0,1};
    check("SurfaceTexture rotated crop", padded, rotate,
          {.625F,.125F, .625F,.875F, .125F,.125F, .125F,.875F});
    const float mirror[]{-1,0,0,0, 0,-1,0,0, 0,0,1,0, 1,1,0,1};
    check("SurfaceTexture mirror", full, mirror, {1,0, 0,0, 1,1, 0,1});
    const float identity[]{1,0,0,0, 0,1,0,0, 0,0,1,0, 0,0,0,1};
    check("SurfaceTexture identity", full, identity, {0,1, 1,1, 0,0, 1,0});
    std::cout << "7 UV cases passed" << std::endl;
}
`);
            execFileSync(process.env.CXX || 'clang++',
                ['-std=c++17', input, '-o', binary], { encoding: 'utf8' });
            assert.match(execFileSync(binary, [], { encoding: 'utf8' }), /7 UV cases passed/);
        } finally {
            rmSync(folder, { recursive: true, force: true });
        }
    });
}
