// Public ordering advice for the directory. Original publisher observations live in Evidence.
type OrderNotes = { delivery?: string; custom?: string; club?: string };
export const orderNotes: Record<string, OrderNotes> = {
  'asap-uwh': { custom: 'Ask ASAP about made-to-order equipment.', club: 'ASAP supplies clubs and individual players. Ask for bulk pricing.' },
  canam: { delivery: 'The shipping policy includes North America. Ask CanAm for the cost of delivery to your Canadian address.', custom: 'Ask CanAm about custom orders.' },
  hydro: { delivery: 'Hydro offers international delivery and lists Canada in its country selector. Confirm the destination and shipping charge for your order.' },
  'true-blue': { delivery: 'The shop names Australia Post as its carrier. Ask whether it can deliver your item to Canada.', custom: 'Contact True Blue about personalisation.', club: 'The shop lists school sticks. Ask for terms for a whole team.' },
  breier: { delivery: 'Breier advertises worldwide shipping. Request a Canadian quote covering the chosen fins, taxes and delivery time.', club: 'Contact Breier for team pricing.' },
  uwhshop: { delivery: 'The shop advertises worldwide distribution. Ask for the shipping charge to your Canadian address.', club: 'Contact the shop about ordering for a hockey team.' },
  'more-sport': { custom: 'Some club packs let buyers specify gloves. Ask the shop about other custom work.' },
  'boa-shop': { delivery: 'The FAQ welcomes worldwide orders. Contact the shop if checkout gives no estimate for your country.', custom: 'Ask the shop about team personalisation.', club: 'Mouthguards come in packs of ten. Ask about larger orders.' },
  dorsal: { delivery: 'Dorsal lists a North American reseller. Ask the maker or reseller about delivery to Canada.', custom: 'Dorsal describes modifying its sticks at home. Contact the maker about custom work.', club: 'Ask Dorsal about buying sticks in bulk.' },
  'core-uwh': { delivery: 'The shop advertises worldwide shipping and asks buyers to request a separate delivery quote for goals.' },
  spearmaster: { delivery: 'Ask Spearmaster about delivery of hockey equipment to Canada.', custom: 'Ask about custom work on hockey equipment.', club: 'Contact the supplier for team-order terms.' },
  'uwr-colombia': { delivery: 'For caps sent abroad, the maker asks buyers to specify the destination. Request a quote for delivery to Canada.' },
};
