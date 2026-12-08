import { canonical } from '../lib/site-config.mjs';
import { page } from '../content/page.mjs';
import { reviews } from '../data/reviews.mjs';
export function GET() {
  const body = [
    '# AI Comment Moderation',
    '',
    `> ${page.description}`,
    '',
    '## Guide',
    '',
    `- [${page.heading}](${canonical('/')})`,
    '',
    '## Reviews',
    '',
    `- [AI comment moderation tool reviews](${canonical('/reviews/')})`,
    ...reviews.map(
      (review) =>
        `- [${review.name} review](${canonical(`/reviews/${review.slug}/`)}): ${review.tagline}`,
    ),
    '',
    '## Policies',
    '',
    `- [Privacy policy](${canonical('/privacy/')})`,
    `- [Terms of service](${canonical('/terms/')})`,
    '',
  ].join('\n');
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
