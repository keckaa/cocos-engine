import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { stripTypeScriptTypes } from 'node:module';
import { test } from 'node:test';
import { runInNewContext } from 'node:vm';

const read = (path) => readFileSync(new URL(`../../${path}`, import.meta.url), 'utf8');
const custom = read('cocos/core/data/custom-serializable.ts');
const cloneSource = read('cocos/serialization/instantiate.ts');
const jitSource = read('cocos/serialization/instantiate-jit.ts');
const prefabSource = read('cocos/scene-graph/prefab/prefab-info.ts');

function between(source, start, end) {
    const first = source.indexOf(start);
    const last = source.indexOf(end, first + start.length);
    assert.ok(first >= 0 && last > first, `Missing production boundary: ${start}`);
    return source.slice(first, last);
}

function harness(editor = true) {
    const tagSource = between(custom, 'export const editorSerializationTag', '\nexport interface SerializationInput');
    const enumerateSource = between(cloneSource, 'function enumerateCCClass ', '\nfunction enumerateObject ');
    const prefabMethods = between(prefabSource, '    public [editorSerializationTag]', '\n    // eslint-disable-next-line consistent-return');
    const jitMethod = between(jitSource, '    public enumerateCCClass ', '\n    public instantiateArray ');
    const source = stripTypeScriptTypes(`
        ${tagSource.replaceAll('export ', '')}
        ${enumerateSource}
        class PrefabProjection { ${prefabMethods} }
        class JitProjection { ${jitMethod} }
        ({ editorSerializationTag, getEditorSerializationProperties, enumerateCCClass, PrefabProjection, JitProjection });
    `, { mode: 'transform' });
    class ValueType { set(value) { Object.assign(this, value); } }
    class PropertyOverrideInfo {}
    let api;
    api = runInNewContext(source, {
        EDITOR: editor,
        ValueType,
        PropertyOverrideInfo,
        serializeTag: Symbol('serialize'),
        instantiateObj(value) {
            if (Array.isArray(value)) return value.map((item) => item && typeof item === 'object' ? thisClone(item) : item);
            return thisClone(value);
        },
        CCClass: { Attr: { getClassAttrs: () => ({}) } },
        equalsToDefault: () => false,
        DEFAULT: 'default',
        cclegacy: { ValueType },
    });
    function thisClone(value) {
        if (!value.constructor.__values__) return { ...value };
        const result = new value.constructor();
        api.enumerateCCClass(value.constructor, value, result);
        return result;
    }
    return { ...api, thisClone };
}

test('ordinary cloning reads authored fields of a nested preview component without changing the live object', () => {
    const { editorSerializationTag, thisClone } = harness();
    class Display { static __values__ = ['_contentSize', '_spriteFrame', 'anchor']; }
    class Parent { static __values__ = ['child']; }
    const live = new Display();
    const previewFrame = { temporary: true };
    Object.assign(live, { _contentSize: { width: 720, height: 1280 }, _spriteFrame: previewFrame, anchor: 0.25 });
    live[editorSerializationTag] = () => ({ _contentSize: { width: 800, height: 640 }, _spriteFrame: null });
    const parent = new Parent();
    parent.child = live;
    const clone = thisClone(parent);
    assert.deepEqual(clone.child._contentSize, { width: 800, height: 640 });
    assert.equal(clone.child._spriteFrame, null);
    assert.equal(clone.child.anchor, 0.25);
    assert.equal(live._spriteFrame, previewFrame);
    assert.deepEqual(live._contentSize, { width: 720, height: 1280 });
    assert.equal(Object.hasOwn(clone.child, editorSerializationTag), false);
});

test('JIT enumeration uses the same authored projection without modifying live fields', () => {
    const { editorSerializationTag, JitProjection } = harness();
    const obj = { width: 720, opacity: 123, [editorSerializationTag]: () => ({ width: 800 }) };
    const jit = new JitProjection();
    const writes = {};
    jit.setObjProp = (_code, _obj, key, value) => { writes[key] = value; };
    jit.enumerateCCClass([], obj, { __values__: ['width', 'opacity'] });
    assert.deepEqual(writes, { width: 800, opacity: 123 });
    assert.equal(obj.width, 720);
});

function linkedFixture() {
    const api = harness();
    const target = { [api.editorSerializationTag]: () => ({ _contentSize: { width: 800, height: 640 }, _spriteFrame: null }) };
    const instance = new api.PrefabProjection();
    instance.targetMap = { nested: { transform: target } };
    instance.propertyOverrides = [
        { targetInfo: { localID: ['nested', 'transform'] }, propertyPath: ['_contentSize'], value: { width: 720, height: 1280 } },
        { targetInfo: { localID: ['nested', 'transform'] }, propertyPath: ['_contentSize', 'height'], value: 1280 },
        { targetInfo: { localID: ['nested', 'transform'] }, propertyPath: ['_spriteFrame'], value: { temporary: true } },
        { targetInfo: { localID: ['nested', 'transform'] }, propertyPath: ['anchor'], value: 0.25 },
        { targetInfo: { localID: ['unknown'] }, propertyPath: ['_contentSize'], value: 88 },
    ];
    return { ...api, instance };
}

test('linked overrides project whole fields and subfields while preserving unrelated edits and live overrides', () => {
    const { editorSerializationTag, instance } = linkedFixture();
    const original = instance.propertyOverrides;
    const projected = instance[editorSerializationTag]().propertyOverrides;
    assert.deepEqual({ ...projected[0].value }, { width: 800, height: 640 });
    assert.equal(projected[1].value, 640);
    assert.equal(projected[2].value, null);
    assert.equal(projected[3], original[3]);
    assert.equal(projected[4], original[4]);
    assert.equal(instance.propertyOverrides, original);
    assert.equal(original[1].value, 1280);
});

test('linked serializer restores its original override array even when saving fails', () => {
    const { instance } = linkedFixture();
    const original = instance.propertyOverrides;
    const method = Object.getOwnPropertySymbols(Object.getPrototypeOf(instance))
        .find((symbol) => symbol.description === 'serialize');
    assert.throws(() => instance[method]({ writeThis() {
        assert.equal(instance.propertyOverrides[1].value, 640);
        throw new Error('save failed');
    } }, {}), /save failed/);
    assert.equal(instance.propertyOverrides, original);
    assert.equal(original[1].value, 1280);
});

test('unregistered objects and runtime cloning keep their existing values', () => {
    for (const editor of [true, false]) {
        const { editorSerializationTag, getEditorSerializationProperties, thisClone } = harness(editor);
        class Display { static __values__ = ['width']; }
        const original = new Display();
        original.width = 720;
        assert.equal(getEditorSerializationProperties(original), undefined);
        assert.equal(thisClone(original).width, 720);
        if (!editor) {
            original[editorSerializationTag] = () => { throw new Error('runtime must not invoke editor projection'); };
            assert.equal(getEditorSerializationProperties(original), undefined);
            assert.equal(thisClone(original).width, 720);
        }
    }
});
