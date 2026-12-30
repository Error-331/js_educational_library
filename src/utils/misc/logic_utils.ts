// external imports

// internal imports

// implementation

/*
 * Function that determines whether provided value is of type boolean or not.
 *
 * @param {unknown} input - Input value which will tested whether it is of type boolean or not.
 * @returns {boolean} 'true' - if provided value is of type boolean and vice versa
 *
 */

function isBoolean(input: unknown): input is boolean {
    return typeof input === 'boolean';
}

/*
 * Function that determines whether provided value is of type number or not.
 *
 * @param {unknown} input - Input value which will tested whether it is of type number or not.
 * @returns {boolean} 'true' - if provided value is of type number and vice versa
 *
 */

function isNumber(input: unknown): input is number {
    return typeof input === 'number';
}

/*
 * Function that determines whether provided value is of type string or not.
 *
 * @param {unknown} input - Input value which will tested whether it is of type string or not.
 * @returns {boolean} 'true' - if provided value is of type string and vice versa
 *
 */

function isString(input: unknown): input is string {
    return typeof input === 'string';
}

/*
 * Function that determines whether provided value is of type object or not.
 *
 * Function will differentiate between regular object and array or null, in which case the function will return false.
 *
 * @param {unknown} input - Input value which will tested whether it is of type object or not.
 * @returns {boolean} 'true' - if provided value is of type object and vice versa
 *
 */

function isObject(input: unknown): input is object {
    if (isNil(input)) {
        return false;
    } else if (isArray(input)) {
        return false;
    } else return typeof input === 'object';
}

function isArray<ArrayType>(input: unknown): input is ArrayLike<ArrayType> {
    return (
        input instanceof Array ||
        Object.prototype.toString.call(input) === '[object Array]'
    );
}

function isFunction(input: unknown): input is (...args: unknown[]) => unknown {
    return typeof input === 'function';
}

function isClass(input: unknown): boolean {
    if (typeof input === 'function') {
        if (!isNullOrEmpty(input.prototype)) {
            const descResult = Object.getOwnPropertyDescriptor(input, 'prototype')?.writable;

            if (isNullOrEmpty(descResult)) {
                return false;
            } else {
                return !descResult;
            }
        } else {
            return false;
        }
    } else {
        return false;
    }
}

function isUndefined(value: unknown): boolean {
    return value === undefined;
}

function isNull(value: unknown): boolean {
    return value === null;
}

function isNil(value: unknown): value is (undefined | null) {
    return isUndefined(value) || isNull(value);
}

function isNullOrEmpty(value: unknown): value is (undefined | null) {
    if (isNil(value)) {
        return true;
    }

    if (isString(value)) {
        return value.length === 0;
    } else if (isArray(value)) {
        return value.length === 0;
    }

    return false;
}

function isCanBeEmpty(value: unknown): boolean {
    if (isNil(value)) {
        return false;
    } else {
        return !!(isArray(value) || isObject(value) || isString(value));
    }
}

function isEmpty(value: unknown): boolean {
    if (isCanBeEmpty(value)) {
        return isNullOrEmpty(value)
    } else {
        return false;
    }
}

function defaultTo<DefaultValueType, ValueType>(defaultValue: DefaultValueType, value: ValueType | null | undefined): ValueType | DefaultValueType {
    if (isNullOrEmpty(value)) {
        return defaultValue;
    } else {
        return value;
    }
}

// exports
export {
    isBoolean,
    isNumber,
    isString,
    isObject,
    isArray,
    isFunction,
    isClass,
    isUndefined,
    isNull,
    isNil,
    isNullOrEmpty,
    isCanBeEmpty,
    isEmpty,
    defaultTo,
}