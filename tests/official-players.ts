import AxeBuilder from '@axe-core/playwright';
import type { Page } from '@playwright/test';

export const officialEmbedUrl = /^https:\/\/(?:www\.youtube-nocookie\.com\/embed\/[\w-]{11}|player\.vimeo\.com\/video\/\d+)(?:\?[^#]*)?$/;

export function auditAtlas(page: Page) {
  // The second selector crosses into the provider document. The iframe itself
  // and every other element in the atlas remain in the audit.
  const frames = 'iframe[src^="https://www.youtube-nocookie.com/embed/"], iframe[src^="https://player.vimeo.com/video/"]';
  return new AxeBuilder({page}).exclude([frames, 'html']).analyze();
}
