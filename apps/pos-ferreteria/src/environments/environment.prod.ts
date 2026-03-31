import { ferreteriaConfig } from '@pos/config/feature-flags';

export const environment = {
  production: true,
  apiBaseUrl: 'https://api.pos.example.com/api',
  vertical: ferreteriaConfig,
};
