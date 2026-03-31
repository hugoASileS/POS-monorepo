import { ropaConfig } from '@pos/config/feature-flags';

export const environment = {
  production: false,
  apiBaseUrl: 'http://localhost:3000/api',
  vertical: ropaConfig,
};
