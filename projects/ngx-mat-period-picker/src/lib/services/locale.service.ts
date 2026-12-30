import { Injectable, inject, signal } from '@angular/core';
import type { WritableSignal } from '@angular/core';
import { LocaleConfig } from '../types';
import { LOCALE_CONFIG } from '../config/locale.config';
import { LOCALE_ID } from '@angular/core';

/**
 * Service that provides locale configuration for the ngx-mat-period-picker library.
 * This service can be configured globally through dependency injection.
 */
@Injectable({
  providedIn: 'root',
})
export class LocaleService {
  private readonly defaultConfig: Required<LocaleConfig>;

  // Signal so computeds that read the locale (e.g. the field's displayValue) re-evaluate on setLocaleConfig
  private readonly config: WritableSignal<Required<LocaleConfig>>;

  constructor() {
    // Get the default locale from Angular's locale system
    const angularLocale = inject(LOCALE_ID, { optional: true });
    // $localize is a global injected by @angular/localize at runtime, if present
    const localizeLocale = (
      globalThis as { $localize?: { locale?: string } }
    ).$localize?.locale;

    // Use Angular's LOCALE_ID, then $localize.locale, then fallback to 'en-US'
    const defaultLocale = angularLocale || localizeLocale || 'en-US';

    this.defaultConfig = {
      locale: defaultLocale,
      useConfiguredLocale: true,
    };

    // Try to get the configured locale from the injection token
    const injectedConfig = inject(LOCALE_CONFIG, { optional: true });

    this.config = signal(this.defaultConfig);
    if (injectedConfig) {
      // Merge injected config with defaults, but only override locale if explicitly provided
      this.config.set({
        ...this.defaultConfig,
        ...injectedConfig,
        locale: injectedConfig.locale ?? this.defaultConfig.locale,
      });
    }
  }

  /**
   * Set the locale configuration
   * @param config The locale configuration to use
   */
  setLocaleConfig(config: Partial<LocaleConfig>): void {
    // Same merge rule as the constructor: a partial config must not reset the locale
    this.config.set({
      ...this.defaultConfig,
      ...config,
      locale: config.locale ?? this.config().locale,
    });
  }

  /**
   * Get the current locale configuration
   * @returns The current locale configuration
   */
  getLocaleConfig(): LocaleConfig {
    return { ...this.config() };
  }

  /**
   * Get the current locale string
   * @returns The current locale string
   */
  getLocale(): string {
    return this.config().locale;
  }

  /**
   * Check if the configured locale should be used
   * @returns True if the configured locale should be used, false to fall back to browser default
   */
  shouldUseConfiguredLocale(): boolean {
    return this.config().useConfiguredLocale;
  }

  /**
   * Get the effective locale for date formatting
   * @returns The locale to use for date formatting, or undefined for browser default
   */
  getEffectiveLocale(): string | undefined {
    return this.shouldUseConfiguredLocale() ? this.getLocale() : undefined;
  }
}
