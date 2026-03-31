import { Injectable, inject } from '@angular/core';
import { VERTICAL_CONFIG } from './vertical-config.token';
import { BaseFeatureFlags, VerticalConfig, VerticalType } from './vertical.types';

/**
 * Servicio de feature flags inyectable en toda la aplicación.
 *
 * Uso:
 *   const ff = inject(FeatureFlagsService);
 *   if (ff.isEnabled('control_caducidad')) { ... }
 */
@Injectable({ providedIn: 'root' })
export class FeatureFlagsService {
  private readonly config = inject<VerticalConfig>(VERTICAL_CONFIG);

  get vertical(): VerticalType {
    return this.config.metadata.vertical;
  }

  get metadata() {
    return this.config.metadata;
  }

  /**
   * Verifica si un feature flag está habilitado para la vertical actual.
   */
  isEnabled<K extends keyof BaseFeatureFlags>(flag: K): boolean;
  isEnabled(flag: string): boolean;
  isEnabled(flag: string): boolean {
    return !!(this.config.flags as unknown as Record<string, boolean>)[flag];
  }

  /**
   * Retorna true si la vertical actual es la especificada.
   */
  isVertical(vertical: VerticalType): boolean {
    return this.config.metadata.vertical === vertical;
  }
}
