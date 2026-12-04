---
name: web-i18n
description: Add, redesign, or audit localization in web apps. Use for locale routing, translation coverage, language navigation, localized formatting, script-aware layouts, and multilingual search metadata.
---

# Web localization

Inspect the existing route model, deployment mode, translation sources, supported locales, and default locale. For an audit, report failures with the affected route and locale and how to reproduce them. For a redesign, preserve published URLs or provide redirects for moved pages.

## Routes and fallback

- Give each localized page a stable, directly loadable URL. Use a route ID or content ID to resolve the equivalent page across locales, including when slugs differ. Use BCP 47 language tags for language semantics and include script or region subtags when they distinguish supported variants. Keep URL slugs separate from tags if they differ. [BCP 47 tags](https://www.rfc-editor.org/rfc/rfc5646) · [Google Search Central on multilingual URLs](https://developers.google.com/search/docs/specialty/international/managing-multi-regional-sites)
- Let an explicit localized URL determine the page language. On a neutral entry point, prefer a saved user choice, then a supported match from the browser's language preferences, then the configured default. Allow manual switching regardless of the browser setting. Define unsupported-locale, missing-page, and missing-message behavior separately. If a translation is absent, link to an available version with its actual language or return a localized unavailable page as appropriate. Use a deliberate, testable message fallback for partial catalogs. [W3C guidance on translated pages](https://www.w3.org/International/questions/qa-site-conneg) · [BCP 47 lookup](https://www.rfc-editor.org/rfc/rfc4647)
- On static hosting, prerender localized routes and make the entry page and language links work without JavaScript. A client-side hint can suggest a locale. Per-request negotiation using `Accept-Language` requires a server or edge runtime. If a negotiated response is shared-cacheable, account for the request inputs in its cache policy. In Astro, use the configured locale URL helpers and check the output mode. `Astro.currentLocale` is available on prerendered pages, while browser preference APIs require on-demand rendering. [Astro i18n routing](https://docs.astro.build/en/guides/internationalization/)
- For indexable equivalents, emit absolute `hreflang` URLs with self-references and reciprocal links. Include only published equivalents. Use `x-default` when there is a neutral destination for unmatched users. Check canonical URLs alongside alternates so independently indexable translations can stay discoverable. [Google Search Central on localized versions](https://developers.google.com/search/docs/specialty/international/localized-versions)

## Messages and content

- Keep supported locales and required message keys typed where the stack supports it. Validate catalog coverage and placeholder signatures. Validate required translated content fields and page IDs at build time or ingestion, with explicit exceptions for content intentionally available in fewer locales.
- Inventory UI labels, errors, empty states, accessible names, alt text, page titles, descriptions, and social metadata. Give translators whole messages with named placeholders and enough context to reorder them. Use UTF-8 throughout and avoid embedding translatable copy in images where HTML text can work. [W3C Internationalization Quick Tips](https://www.w3.org/International/quicktips/)
- Use `Intl` for locale-sensitive values such as dates, numbers, currencies, and lists. Pass the resolved locale and supply currency and time zone from the data or product rules where relevant. Use ICU MessageFormat or the existing equivalent when plural or select branches require full translated messages. Plain strings and interpolation are enough for simple copy. [ECMA-402](https://tc39.es/ecma402/) · [Unicode CLDR](https://cldr.unicode.org/) · [ICU message formatting](https://unicode-org.github.io/icu/userguide/format_parse/messages/)

## Navigation and layout

- Set the root `lang` to the language actually rendered. Mark changes of language within the page where WCAG requires them. Label choices in their own language, such as `Español`, and mark their language on the label. Use text to distinguish regional variants. Flags can decorate region choices, while language choices need readable names. [WCAG 2.2 language of page and parts](https://www.w3.org/TR/WCAG22/#readable) · [W3C guidance on language selectors](https://www.w3.org/International/questions/qa-navigation-select)
- Make the switcher easy to find. Use real links to equivalent routes, with visible focus, a clear current-language indication, and keyboard access. If using a select, give it an accessible label and an explicit action to navigate.
- Allow text to wrap and controls to grow. Check font glyph coverage, line height, and line breaking for the supported scripts. For RTL, set the document's `dir`, use logical CSS properties, and isolate mixed-direction values where needed. [W3C Internationalization Quick Tips](https://www.w3.org/International/quicktips/) · [W3C guidance on RTL markup](https://www.w3.org/International/questions/qa-html-dir)

## Verify

- Load and refresh representative deep links in every locale. Switch languages in both directions and test back navigation. Check explicit choice against browser preferences, unsupported locales, missing translations, and the default route on the deployed hosting mode.
- Check required keys, placeholders, rendered strings and metadata, `lang`, and `dir`. Exercise locale-sensitive values and plural branches where used. For public pages, check canonical and reciprocal alternate targets resolve to the intended pages.
- Review narrow layouts and zoom with long translations and each supported script. Exercise the switcher with keyboard and a screen reader where available. Report the locales and cases checked and any verification gaps.
