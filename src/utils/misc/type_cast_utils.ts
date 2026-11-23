// external imports

// internal imports
import { isNumber, isString, isBoolean, isArray, isNullOrEmpty } from './logic_utils';

// implementation
const toSingleValue = (value: unknown | unknown[]): unknown => {
    if (isArray(value)) {
        return value[0];
    }

    return value;
}

const toInt = (value) => {
    value = toSingleValue(value);

    if (!isNumber(value)) {
        return parseInt(value);
    }

    return value;
};

const toStringDefault = (value) => {
    if (value === null) {
        return 'NULL';
    } else if (value === undefined) {
        return 'UNDEFINED';
    } else if (isString(value) || value instanceof String) {
        return `${value}`;
    }

    return value.toString();
}

const toString = (value) => {
    value = toSingleValue(value);

    if (!isString(value)) {
        return toStringDefault(value);
    }

    return value;
};

const toArray = (value) => {
    if (!isArray(value)) {
        return [value];
    }

    return value;
};

const toBoolean = (value: unknown): boolean => {
    if (isNullOrEmpty(value)) {
        return false;
    }

    let preparedValue = toSingleValue(value);

    if (isNumber(value)) {
        return preparedValue !== 0;
    } else if (isString(preparedValue)) {
        preparedValue = preparedValue.toLowerCase();
        return preparedValue !== 'false';
    } else if (isBoolean(preparedValue)) {
        return preparedValue;
    } else {
        return true;
    }
};

// exports
export {
    toSingleValue,
    toInt,
    toStringDefault,
    toString,
    toArray,
    toBoolean,
}
