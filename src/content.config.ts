import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { docsLoader, i18nLoader } from '@astrojs/starlight/loaders';
import { docsSchema, i18nSchema } from '@astrojs/starlight/schema';
import en from './content/i18n/en.json';

/** Our own UI strings (`cc.*`, English in en.json) on top of Starlight's; any missing nb key falls back to English. */
const ccKeys = z.object(Object.fromEntries(Object.keys(en).filter((k) => k.startsWith('cc.')).map((k) => [k, z.string().optional()])));

export const collections = {
	docs: defineCollection({ loader: docsLoader(), schema: docsSchema() }),
	i18n: defineCollection({ loader: i18nLoader(), schema: i18nSchema({ extend: ccKeys }) }),
};
