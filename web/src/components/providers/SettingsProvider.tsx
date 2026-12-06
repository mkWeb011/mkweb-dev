'use client';

import { createContext, useContext, type ReactNode } from 'react';
import { defaultSettings, type SiteSettings } from '@/site.config';

/*
 * Settings are loaded once on the server (root layout) and handed to client
 * components through context, so buttons and the menu read the same values
 * as server-rendered pages without each fetching Sanity.
 */
const SettingsContext = createContext<SiteSettings>(defaultSettings);

export function SettingsProvider({ value, children }: { value: SiteSettings; children: ReactNode }) {
  return <SettingsContext.Provider value={value}>{children}</SettingsContext.Provider>;
}

export function useSettings(): SiteSettings {
  return useContext(SettingsContext);
}
