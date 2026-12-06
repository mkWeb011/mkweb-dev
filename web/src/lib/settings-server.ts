import { defaultSettings, type SiteSettings } from '@/site.config';
import { getSanitySiteSettings } from '@/sanity/api';
import { mergeSettings } from './settings';

let cached: Promise<SiteSettings> | null = null;

/** Server-only: Sanity "Site settings" over the defaults, one request per build. */
export function getSiteSettings(): Promise<SiteSettings> {
  cached ??= getSanitySiteSettings().then((raw) => mergeSettings(defaultSettings, raw));
  return cached;
}
