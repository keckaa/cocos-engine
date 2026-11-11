import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { stripTypeScriptTypes } from 'node:module';
import { test } from 'node:test';
import { runInNewContext } from 'node:vm';

const sourcePath = new URL('../../cocos/asset/assets/material.jsb.ts', import.meta.url);
const source = readFileSync(sourcePath, 'utf8');
const begin = source.indexOf('materialProto._ctor = function () {');
const end = source.indexOf('// handle meta data', begin);
assert.ok(begin >= 0 && end > begin, 'Expected production Material JSB lifecycle block');

// Run the actual wrapper lifecycle against a persistent native-material record.
// No graphics device is needed: the regression is the initial JS/native pass
// synchronization, before a Sprite can read its first pass's blendState.
function harness() {
    class NativeMaterial {
        constructor(record = { passes: [] }) {
            this.nativeRecord = record;
            this._ctor();
        }

        getPasses() {
            return this.nativeRecord.passes.slice();
        }

        _registerPassesUpdatedListener() {
            this.onNativePassesUpdated = () => this._onPassesUpdated();
        }

        onLoaded() {}
    }
    runInNewContext(source.slice(begin, end), {
        materialProto: NativeMaterial.prototype,
        jsb: { Asset: { prototype: { _ctor() {} } } },
    }, { filename: sourcePath.pathname });
    return NativeMaterial;
}

test('new empty native Material exposes an empty pass list', () => {
    const Material = harness();
    const material = new Material();
    assert.equal(Array.isArray(material.passes), true);
    assert.equal(material.passes.length, 0);
});

test('wrapper of an already initialized native Material exposes existing passes immediately', () => {
    const Material = harness();
    const pass = { blendState: { targets: [{ blend: true }] } };
    const record = { passes: [pass] };
    const material = new Material(record);
    assert.equal(material.passes[0], pass);
    assert.equal(material.passes[0].blendState.targets[0].blend, true);
});

test('cached RT Material retains its pass when only the JS wrapper is recreated', () => {
    const Material = harness();
    const record = { passes: [] };
    let original = new Material(record);
    const pass = { blendState: { targets: [{ blend: true }] } };
    record.passes = [pass];
    original.onNativePassesUpdated();
    assert.equal(original.passes[0], pass);

    // BuiltinResMgr retains the native material independently of the JS wrapper.
    original = null;
    const recreated = new Material(record);
    assert.equal(recreated.getPasses()[0], pass);
    assert.equal(recreated.passes[0], pass, 'No new native update is needed to populate the JS cache');
});

test('PassesUpdated refreshes initialized and subsequently cleared pass lists', () => {
    const Material = harness();
    const record = { passes: [] };
    const material = new Material(record);
    const first = { name: 'first' };
    record.passes = [first];
    material.onNativePassesUpdated();
    assert.equal(material.passes[0], first);

    const replacement = { name: 'replacement' };
    record.passes = [replacement];
    material.onNativePassesUpdated();
    assert.deepEqual(material.passes, [replacement]);

    record.passes = [];
    material.onNativePassesUpdated();
    assert.deepEqual(material.passes, []);
});

test('existing MaterialInstance initialization retains native passes and its owner', () => {
    const Material = harness();
    const instancePath = new URL('../../cocos/render-scene/core/material-instance.jsb.ts', import.meta.url);
    const instanceSource = readFileSync(instancePath, 'utf8');
    const instanceBegin = instanceSource.indexOf('materialInstanceProto._ctor = function ');
    const instanceEnd = instanceSource.indexOf('materialInstanceProto._onRebuildPSO', instanceBegin);
    assert.ok(instanceBegin >= 0 && instanceEnd > instanceBegin, 'Expected production MaterialInstance initializer');
    const prototype = Object.create(Material.prototype);
    prototype._registerListeners = function () { this.ownerListenerRegistered = true; };
    runInNewContext(stripTypeScriptTypes(instanceSource.slice(instanceBegin, instanceEnd)), {
        materialInstanceProto: prototype,
        jsb: { Material },
    }, { filename: instancePath.pathname });

    const parent = new Material({ passes: [{ name: 'parent' }] });
    const pass = { name: 'instance' };
    const owner = {};
    const instance = Object.create(prototype);
    instance.nativeRecord = { passes: [pass] };
    instance._ctor({ parent, owner, subModelIdx: 2 });
    assert.equal(instance.passes[0], pass);
    assert.equal(instance._parent, parent);
    assert.equal(instance._owner, owner);
    assert.equal(instance._subModelIdx, 2);
    assert.equal(instance.ownerListenerRegistered, true);

    const replacement = { name: 'recompiled-instance' };
    instance.nativeRecord.passes = [replacement];
    instance.onNativePassesUpdated();
    assert.equal(instance.passes[0], replacement);
});
