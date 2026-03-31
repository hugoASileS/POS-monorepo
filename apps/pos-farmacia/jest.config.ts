export default {
  displayName: 'pos-farmacia',
  preset: 'jest-preset-angular',
  setupFilesAfterEnv: ['<rootDir>/setup-jest.ts'],
  testEnvironment: 'jsdom',
  transform: {
    '^.+\\.(ts|mjs|js|html)$': [
      'jest-preset-angular',
      {
        tsconfig: '<rootDir>/tsconfig.spec.json',
        stringifyContentPathRegex: '\\.(html|svg)$',
      },
    ],
  },
  transformIgnorePatterns: ['node_modules/(?!.*\\.mjs$)'],
  moduleNameMapper: {
    '^@pos/domain/shared$': '<rootDir>/../../libs/domain/shared/src/index.ts',
    '^@pos/config/feature-flags$': '<rootDir>/../../libs/config/feature-flags/src/index.ts',
    '^@pos/ui/core$': '<rootDir>/../../libs/ui/core/src/index.ts',
    '^@pos/ui/shared$': '<rootDir>/../../libs/ui/shared/src/index.ts',
  },
  coverageDirectory: '../../coverage/pos-farmacia',
  testMatch: ['**/*.spec.ts'],
};