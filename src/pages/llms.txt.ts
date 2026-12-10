import type { APIContext } from 'astro';
import {
  CALL_RATE,
  EDUBAWARE_FOUNDING_SEATS_START,
  EDUBAWARE_PRICE,
  TEAMS_PRICE,
  OWNER_NAME,
  SITE_DESCRIPTION,
  SITE_NAME,
  YOUTUBE_URL,
} from '../consts';
import { getPublishedPosts } from '../lib/posts';

// A plain-text guide that helps AI tools understand and cite the site.
export async function GET(context: APIContext) {
  const site = context.site?.href ?? 'https://thevlway.com/';
  const posts = await getPublishedPosts();
  const lines = [
    `# ${SITE_NAME}`,
    '',
    `> ${SITE_DESCRIPTION}`,
    '',
    `${SITE_NAME} is run by ${OWNER_NAME}, a teacher for over 30 years who is now a home building executive and one of Jake Van Clief's 7 Masters of ICM. The teaching uses ICM Principles by Jake Van Clief. ICM is a way of setting up folders and files that show AI where to look.`,
    '',
    '## Ways to work with Jeff',
    '',
    `- [Build it with me](${site}edubaware/): learn ICM Principles with Jeff in the same chat. ${EDUBAWARE_FOUNDING_SEATS_START} founding seats at ${EDUBAWARE_PRICE} per person, per month. The first lessons are ready, and the last three are being finished with the first group.`,
    `- [AI the vL Way for Teams](${site}teams/): a company's people finish one job together in a shared room on EdubaWare, on a template built for the work. ${TEAMS_PRICE} per seat, per month. Setup, template work, custom builds, training and ongoing help are priced after looking at the job.`,
    `- [Book a one-hour call](${site}call/): bring one job that keeps getting lost. ${CALL_RATE} for one hour.`,
    '',
    '## Main pages',
    '',
    `- [Home](${site}): AI for the office work behind the job.`,
    `- [Teams](${site}teams/): for company owners, executives and department leads.`,
    `- [About ${OWNER_NAME}](${site}about/): who teaches this and how.`,
    `- [Blog](${site}blog/): plain answers on quotes, systems and which problem to fix first.`,
    `- [Privacy policy](${site}privacy/)`,
    `- [YouTube](${YOUTUBE_URL})`,
    '',
    '## Blog posts',
    '',
    ...posts.map((post) => `- [${post.data.title}](${site}blog/${post.id}/): ${post.data.description}`),
    '',
  ];
  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
