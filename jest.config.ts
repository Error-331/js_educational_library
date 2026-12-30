// external imports
import type { Config } from 'jest';

// internal imports

// implementation
const config: Config = {
    verbose: true,

    setupFiles: [
        './tests/.jest/set_env_vars.ts',
        './tests/.jest/reset_npm_modules_mocks.ts',
    ],

    testPathIgnorePatterns: [],

    roots: [
        './tests/utils/vendor'
    ]
};

// exports
export default config;