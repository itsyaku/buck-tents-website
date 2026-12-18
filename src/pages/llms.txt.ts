/**
 * /llms.txt — a plain-text summary of Buck Tents for AI assistants (see llmstxt.org).
 * Built from the same data as the pages, so it stays in step with the site.
 * Only verified facts belong here: AI tools quote this file word for word,
 * so the rating, project count, lead times and prices stay out until confirmed.
 */
import type { APIRoute } from 'astro';
import { site } from '../data/site';
import { tents, groups } from '../data/tents';
import { faqGroups } from '../data/content';

export const prerender = true;

const link = (path: string) => `${site.url}${path}`;

export const GET: APIRoute = () => {
  const tentLines = tents.map((t) => {
    const facts = [t.footprint, t.capacity && `sleeps ${t.capacity.replace(/^sleeps /i, '')}`, t.idealUse && `ideal for ${t.idealUse.toLowerCase().replaceAll(' · ', ', ')}`]
      .filter(Boolean)
      .join('; ');
    return `- [${t.fullName}](${link(`/lodge-tents/${t.slug}/`)}): ${groups[t.group].label}. ${facts}. ${t.summary}`;
  });

  const faq = faqGroups.flatMap((g) => [`### ${g.label}`, '', ...g.items.flatMap((i) => [`**${i.q}**`, i.a, ''])]);

  const body = [
    `# ${site.name}`,
    '',
    `> ${site.description}`,
    '',
    `${site.name} is a family-run canvas manufacturer based at ${site.address.street}, ${site.address.city}, ${site.address.region}, ${site.address.country}. It designs, manufactures and installs safari lodge tents for lodges, glamping resorts, game reserves and private properties in South Africa and abroad. Every tent is bespoke: layout, doors and windows, canvas colours, flooring and interior finishes are tailored to each project. Tents are made from 500gsm ripstop canvas with a 93% UV-block shade net, galvanised steel and CCA-treated timber, and are built to last more than 30 years with proper care.`,
    '',
    '## Contact',
    '',
    `- Phone and WhatsApp: ${site.phone}`,
    `- Email: ${site.email}`,
    `- Workshop: ${site.address.street}, ${site.address.city} ${site.address.postalCode}, ${site.address.country}`,
    `- Request a quote: ${link('/contact/')}`,
    '',
    '## Safari lodge tents',
    '',
    `All tents, with sizes and specifications: ${link('/lodge-tents/')}`,
    '',
    ...tentLines,
    '',
    '## Other products and services',
    '',
    `- [Wood-fired hot tubs](${link('/lodge-tents/hot-tubs/')}): snorkel hot tubs for tent decks. Marine-grade fibreglass, seats 3 to 5, 850 litres, heats in 60 to 120 minutes.`,
    `- [Canvas outdoor blinds](${link('/canvas-outdoor-blinds/')}): custom ripstop canvas blinds for patios, braai areas, balconies and restaurant stoeps, made and installed in Mossel Bay and the Garden Route.`,
    '',
    '## More about Buck Tents',
    '',
    `- [About Buck Tents](${link('/about-buck-tents/')}): the family and workshop behind the tents.`,
    `- [Why glamping](${link('/why-glamping/')}): eight reasons to add safari tents to a property.`,
    `- [Gallery](${link('/gallery/')}): exteriors, interiors and installations.`,
    `- [Frequently asked questions](${link('/faq/')})`,
    '',
    '## Frequently asked questions',
    '',
    ...faq,
    '## Online',
    '',
    ...Object.entries(site.social).map(([name, url]) => `- ${name[0].toUpperCase()}${name.slice(1)}: ${url}`),
    '',
  ].join('\n');

  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
