// Help content shared with the app: src/content/help/help.{de,en}.json.
// DO NOT EDIT those files here — source of truth is the KNXplorer repo
// (Features/Settings/Sources/Settings/Resources/Help), copied with `make sync-help`.
import deJson from '../content/help/help.de.json' with { type: 'json' };
import enJson from '../content/help/help.en.json' with { type: 'json' };
import { inlineMarkdown } from './markdown.ts';

type Source = typeof enJson;
type Lang = 'en' | 'de';

export interface HelpGuide {
  id: string;
  title: string;
  intro: string;
  steps: { html: string; image?: string }[];
}

export interface HelpFaqGroup {
  id: string;
  title: string;
  items: { id: string; q: string; a: string }[];
}

const sources: Record<Lang, Source> = { en: enJson, de: deJson };

export function help(lang: Lang): { guides: HelpGuide[]; faq: HelpFaqGroup[] } {
  const src = sources[lang];
  return {
    guides: src.guides.map((g) => ({
      id: g.id,
      title: g.title,
      intro: inlineMarkdown(g.intro),
      steps: g.steps.map((s) => ({
        html: inlineMarkdown(s.text),
        image: 'image' in s && typeof s.image === 'string' ? `/help/${s.image}.${lang}.png` : undefined,
      })),
    })),
    faq: src.faq.map((g) => ({
      id: g.id,
      title: inlineMarkdown(g.title),
      items: g.items.map((i) => ({ id: i.id, q: inlineMarkdown(i.question), a: inlineMarkdown(i.answer) })),
    })),
  };
}
