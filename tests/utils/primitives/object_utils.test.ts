import {
    checkObjectKeys, cloneArrayDeep, cloneDeep, extractPropValueByPath, isIterableObject,
    objectPropertiesToNormalize, omit, pick, setPropValueByPath,
} from '../../../src/utils/primitives/object_utils';

describe('object utilities', () => {
    it('preserves index-based reads and missing values', () => {
        expect(extractPropValueByPath([[0, false]], ['a', 'b'])).toBe(false);
        expect(extractPropValueByPath({ a: 1 }, ['a'])).toBeUndefined();
        expect(extractPropValueByPath([null], [0, 1])).toBeUndefined();
    });

    it('updates existing values through named and numeric keys', () => {
        const obj = { nested: [{ value: false }] };
        expect(setPropValueByPath(['nested', 0, 'value'], null, obj)).toBe(true);
        expect(obj).toEqual({ nested: [{ value: null }] });
    });

    it('leaves missing and undefined paths untouched', () => {
        const obj = { a: 0, b: undefined };
        expect(setPropValueByPath(['missing', 'a'], 1, obj)).toBe(false);
        expect(setPropValueByPath(['missing'], 1, obj)).toBe(false);
        expect(setPropValueByPath(['a'], undefined, obj)).toBe(false);
        expect(setPropValueByPath(['b'], 1, obj)).toBe(false);
        expect(obj).toStrictEqual({ a: 0, b: undefined });
    });

    it('preserves path errors and the order of checks', () => {
        expect(() => extractPropValueByPath(null)).toThrow('object is not provided');
        expect(() => extractPropValueByPath({})).toThrow('path is empty');
        expect(() => setPropValueByPath([], 1, null)).toThrow('object is not provided');
        expect(() => setPropValueByPath([], 1, {})).toThrow('path is empty');
        expect(setPropValueByPath([], undefined, {})).toBe(false);
    });

    it('clones nested arrays and objects independently', () => {
        const original = { list: [[{ n: 1 }]] };
        const copy = cloneDeep(original);
        expect(copy).toStrictEqual(original);
        expect(copy.list[0]?.[0]).not.toBe(original.list[0]?.[0]);
        expect(() => cloneArrayDeep(null)).toThrow('array is not provided');
        expect(() => cloneArrayDeep({})).toThrow('not a valid array');
    });

    it('checks missing keys with the supplied validator', () => {
        expect(() => isIterableObject(null)).toThrow(TypeError);
        expect(isIterableObject({})).toBe(false);
        expect(checkObjectKeys({ a: 1 }, { b: value => value === undefined })).toBe(true);
        expect(checkObjectKeys({ a: 1 }, { b: Number.isInteger })).toBe(false);
    });

    it('picks own keys and omits without mutating the source', () => {
        const obj: { a: number, b?: number } = { a: 1 };
        expect(pick(obj, ['a', 'b'])).toStrictEqual({ a: 1 });
        expect(omit(obj, 'a')).toEqual({});
        expect(obj).toEqual({ a: 1 });
    });

    it('normalizes keys in place', () => {
        const obj = { Name: 'test' };
        expect(objectPropertiesToNormalize(obj)).toBe(obj);
        expect(obj).toEqual({ name: 'test' });
    });
});
