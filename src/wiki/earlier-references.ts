import type { CategoryId } from './taxonomy';
interface EarlierReference {
  category: CategoryId;
  status: string;
  method: string;
  headings: [string, string];
  paragraphs: [string, string];
  related: string;
}
export const earlierReferences: Record<string, EarlierReference> = {
  'chicago-equipment': {
    category: 'equipment',
    status: 'Read',
    method: 'Read the Chicago club equipment guide on 25 November 2026.',
    headings: [
      'Trying club equipment',
      'Selecting fins and protecting the stick hand',
    ],
    paragraphs: [
      'Chicago invites rookies to borrow club equipment before choosing their own. Its local convention gives a new player a red stick from the club bin, so experienced players can recognise a beginner. The guide then describes black or white sticks for ordinary team identification. A snorkel keeper holds the snorkel to the cap and the mouth guard protects the teeth.',
      'The glove protects the hand that controls the stick. Chicago describes Mares fins as an accessible introduction to longer blades and contrasts them with shorter Najade and Murena options. The club discusses leg and ankle strength, manoeuvrability and travel alongside the initial purchase. Those are the club’s selection considerations. Fit and suitability for the individual player still need to be checked at practice.',
    ],
    related: 'chicago',
  },
  'nz-events': {
    category: 'competition',
    status: 'Read',
    method: 'Read the publisher’s tournaments overview on 25 November 2026.',
    headings: ['Competition through the year', 'Three event streams'],
    paragraphs: [
      'Underwater Hockey New Zealand describes a pathway that includes school and club teams, regional sides and national representatives who travel to international competitions. It also mentions mini-tournaments organised by local clubs, sometimes with variations on the rules for a social event.',
      'The page distinguishes UWHNZ tournaments, international tournaments and tournaments supported by UWHNZ. It separately provides a calendar link. A result or upcoming date should be traced to its particular event, since the overview itself describes the structure of competition without assigning a finishing position to a team.',
    ],
    related: 'uwhnz-clubs',
  },
  usoa: {
    category: 'learn',
    status: 'Read',
    method:
      'Read the United States association’s hockey introduction on 25 November 2026.',
    headings: [
      'Six players and a weighted puck',
      'Finding participation and venue information',
    ],
    paragraphs: [
      'USOA introduces a game between two sides of six at the pool bottom. It distinguishes pushing, sliding and flicking the puck with a short stick. Its equipment list includes a mask, fins, snorkel and mouth protection, glove and protective cap. Players return to the surface when necessary. An observed interval is never a target or safety limit.',
      'The UWH Clubs tab and an association contact are suggested starting points for finding a game. The page mentions regional and national tournaments, links a US national event for 2026 and identifies safety materials clubs may use in conversations with prospective venues. Any in-water practice needs competent supervision. Never train breath holds alone or hyperventilate.',
    ],
    related: 'usoa-home',
  },
  canada: {
    category: 'world',
    status: 'Restricted',
    method:
      'The original host returned HTTP 406 on 25 November 2026. A separate retrieval also failed.',
    headings: ['The original club-site citation', 'What we could not verify'],
    paragraphs: [
      'The earlier Atlas world guide identifies this address as the Canadian Underwater Games Association. The older site citation is retained here alongside the separately reviewed Canadian club directory. That directory supplies local information about participating communities.',
      'The security response exposed no association homepage text. This record therefore preserves the identification from the earlier Atlas and makes no claim about current office holders, fees or services at the blocked address. The related entry identifies precisely which Canadian directory the editors could read.',
    ],
    related: 'cuga-clubs',
  },
  'brisbane-equipment': {
    category: 'equipment',
    status: 'Read',
    method:
      'Read a search copy of the Brisbane club article by Greg Pickers on 25 November 2026 after the direct host returned a challenge.',
    headings: ['Fit before buying', 'Caps, snorkels and fins'],
    paragraphs: [
      'The Brisbane article encourages borrowing kit and checking with the host club before reusing equipment from another sport. Its face-mask section emphasises a seal that fits the player, a sturdy strap and unobtrusive buckles. It distinguishes separate lenses and curved acrylic designs from a single tempered-glass lens.',
      'The snorkel section favours flexible equipment and advises newcomers to gain experience before modifying a snorkel. The cap section explains ear protection and the light and dark caps used to identify opposing sides. For fins the author warns about the physical demands of very stiff options and describes the trade-off between cost and suitability for an inexperienced player.',
    ],
    related: 'cmas-equipment-record',
  },
};
export const earlierHref = (id: string) => '#/atlas/resources/reference/' + id;
