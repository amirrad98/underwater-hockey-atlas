import AxeBuilder from '@axe-core/playwright';
import type { Page } from '@playwright/test';

export const officialEmbedUrl = /^https:\/\/(?:www\.youtube-nocookie\.com\/embed\/[\w-]{11}|player\.vimeo\.com\/video\/\d+)(?:\?[^#]*)?$/;

export async function auditAtlas(page: Page) {
  const frames = 'iframe:not([srcdoc]):is([src^="https://www.youtube-nocookie.com/embed/"], [src^="https://player.vimeo.com/video/"])';
  const audit = new AxeBuilder({page});
  // Always scan the iframe elements. If all frame documents belong to the
  // providers, axe can skip recursion. Otherwise retain all other frame audits.
  const onlyProviders = await page.locator('frame, iframe').evaluateAll((nodes, selector) =>
    nodes.every(node => node.matches(selector)), frames);
  if (onlyProviders) return audit.options({iframes: false}).analyze();
  return audit.exclude([frames, 'body']).analyze();
}
