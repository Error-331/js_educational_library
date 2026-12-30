// external imports

// internal imports
import {
    GenericFunctionType,
    RequiredFirstParameters,
    CurriedFunction,

    LastElementOfUnknownArgsFunctionsList,
    ListOfUnknownArgsFunctionsWithLastReturnType,
} from '../../declarations/function_declarations';

import { isFunction, isNil } from './logic_utils';
import { extractPropValueByPath, setPropValueByPath } from '../primitives/object_utils';

// implementation

/**
 * Function that curries provided function and optionally sets provided parameters to new curried function.
 * This function gives possibility to delay the call of the provided function and call it only when all required parameters are being provided.
 *
 * @template FunctionType
 *
 * @param {FunctionType} func - function to be curried
 * @param {...any} [args] - parameters for curried function
 *
 * @returns {CurriedFunction<FunctionType>} new curried function with set (optional) parameters set
 *
 */

const curry =
    <FunctionType extends GenericFunctionType>(
        func: FunctionType,
        ...args: Partial<Parameters<FunctionType>>
    ): CurriedFunction<FunctionType> => {
        const curriedFunc = (...nextArgs: RequiredFirstParameters<FunctionType>) => {
            const allArgs = [...args, ...nextArgs];

            if (allArgs.length >= func.length) {
                return func(...args, ...nextArgs);
            } else {
                return curry(func, ...(allArgs as Parameters<FunctionType>));
            }
        }

        Object.defineProperty(curriedFunc, 'name', {
            value: `curried${func.name}`,
            writable: false,
        });

        return curriedFunc;
}

function defaultTo<D>(defaultValue: D): <T>(testValue: T) => D | NonNullable<T>;
function defaultTo<F extends GenericFunctionType>(defaultValue: unknown): ReturnType<CurriedFunction<F>>;
function defaultTo(defaultValue: unknown) {
    return curry((fallback: unknown, value: unknown) => isNil(value) ? fallback : value)(defaultValue);
}

function defaultToNull<T>(testValue: T): NonNullable<T> | null;
function defaultToNull<F extends GenericFunctionType>(testValue: unknown): ReturnType<F>;
function defaultToNull(testValue: unknown) {
    return defaultTo(null)(testValue);
}

type ChainStep = (...args: never[]) => unknown;

/** Pass all arguments to the first function and each awaited result to the next. */
function chain<Steps extends [ChainStep, ...ChainStep[]]>(
    ...chainFunctions: Steps
): (...args: Parameters<Steps[0]>) => Promise<Awaited<Steps extends [...unknown[], (...args: never[]) => infer R] ? R : never>>;
// Preserve the explicit result and function-list type parameters.
function chain<
    Result = unknown,
    Steps extends ListOfUnknownArgsFunctionsWithLastReturnType<Result> = ListOfUnknownArgsFunctionsWithLastReturnType<Result>
>(...chainFunctions: Steps): (...args: unknown[]) => Promise<Awaited<ReturnType<LastElementOfUnknownArgsFunctionsList<Steps>>>>;
function chain<Result>(
    ...functions: [...ChainStep[], (...args: never[]) => Result]
): (...args: unknown[]) => Promise<Awaited<Result>>;
function chain(...chainFunctions: unknown[]) {
    return async (...args: unknown[]) => {
        const first = chainFunctions[0];
        if (!isFunction(first)) {
            throw new TypeError('chainFunctions[0] is not a function');
        }

        let result: unknown = await first.apply(chainFunctions, args);
        for (let index = 1; index < chainFunctions.length; index++) {
            const next = chainFunctions[index];
            if (!isFunction(next)) {
                throw new TypeError(index === chainFunctions.length - 1
                    ? 'chainFunctions[chainFunctions.length - 1] is not a function'
                    : 'chainFunctions[funcIdx] is not a function');
            }
            result = await next.call(chainFunctions, result);
        }
        return result;
    };
}

const lens = <O, V, R>(getter: (obj: O) => V, setter: (val: V, obj: O) => R) => ({
    get: (obj: O) => getter(obj),
    set: (val: V, obj: O) => setter(val, obj),
});

const lensPath = (path: readonly PropertyKey[] = []) => lens(
    (obj: unknown) => extractPropValueByPath(obj, path),
    (val: unknown, obj: unknown) => setPropValueByPath(path, val, obj),
);

const view = <O, V>(lens: { get: (obj: O) => V }, obj: O) => lens.get(obj);

const set = <O, V, R>(lens: { set: (val: V, obj: O) => R }, val: V, obj: O) => lens.set(val, obj);

const oneTimeMemoizer = <Args extends unknown[], Result>(functionToMemoize: (...args: Args) => Result) => {
    let cache: Result | null = null;

    const functionWrapper = (...args: Args) => {
        if (isNil(cache)) {
            return cache;
        } else {
            cache = functionToMemoize(...args);
            return cache;
        }

    };

    return functionWrapper;
};

// TODO: recheck this function
/**
 * A simple memoization function that caches the results of a function
 * based on its arguments to improve performance on repeated calls.
 *
 * @param fn - The function to be memoized
 * @returns A memoized version of the input function
 */
function memoize<MemoizedFunctionType extends (...args: any[]) => any>(fn: MemoizedFunctionType): MemoizedFunctionType {
    const cache = new Map<string, ReturnType<MemoizedFunctionType>>();

    return function (...args: Parameters<MemoizedFunctionType>): ReturnType<MemoizedFunctionType> {
        const key = JSON.stringify(args);

        if (cache.has(key)) {
            return cache.get(key)!;
        }

        const result = fn(...args);
        cache.set(key, result);

        return result;
    } as MemoizedFunctionType;
}

// exports
export {
    curry,

    defaultTo,
    defaultToNull,

    chain,

    lens,
    lensPath,

    view,
    set,

    oneTimeMemoizer,
    memoize,
}
