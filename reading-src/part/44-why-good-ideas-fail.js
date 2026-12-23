/* Why good ideas fail — Reading Passage 1, Questions 1–13 (from the IELTS Reading 2024 recent-exams PDF). Format: reading-src/part/index.js */
module.exports = {
  key: 'why-good-ideas-fail',
  title: 'Why good ideas fail',
  passageLabel: 'Passage 1',
  cardTypes: ['True False Not Given', 'Note Completion'],
  images: ['/assets/img/reading-part/why-good-ideas-fail.jpg'],
  passage: `
As part of a marketing course, two marketing experts comment on a hypothetical case study involving TF, a fictional retail giant specializing in home furnishing. The experts give concrete solutions and advice to assist students.

## Hypothetical case study

TF became a retail success in the 1970s when it succeeded in spotting homeware trends and meeting the needs of its then trendy young customers. However, by 2004, the TF stores were failing and a rethink was clearly necessary. Tibal Fisher, TF's founder and CEO, decided to change its focus under the new brand name of TF's NextStage. His aim was to recapture the now ageing customers that had given him his early success and target consumers aged 60+ with devices and gadgets specifically designed to assist them with the problems associated with ageing: mobile phones with screens that were easy to read; kitchen gadgets with comfortable grips; electronic devices that were easy to set and adjust. TF's market research proved to be very positive, showing strong consumer support for the products. In 2007, the stores were remodelled at a cost of US$40 million and the new brand was launched. Each store was made more comfortable and featured a coffee shop to help increase traffic – Tibal had predicted that if they could get customers into the stores then the products would sell themselves. However, by 2009 it was clear that the idea was a failure and the stores consistently remained empty. Customers complained that the new stores felt like a senior center and reminded them that they were growing old.

## Feedback from experts

## Expert 1: Donna Sturgess, global head of innovation, GlaxoSmithKline

The TF team's customer research efforts are a classic case of missing the subconscious associations at work in consumers' minds. Tibal and his executives looked only at surface attitudes. Since those attitudes make up a relatively small part of the total consumer response, the executives are clueless about the reason for the poor sales. It's critical for companies to understand that every customer relates to a brand emotionally, and it's those emotions that trigger – or block – purchases.

That's why we've focused on using emotional strategies behind branding for a number of years now. A great example is Alli (pronounced 'ally'), a drug to aid weight loss. The product deals with a highly emotional issue, so in marketing it, we faced the same challenge that the new TF stores are facing: the very thought of buying the product reminds customers that they have problems they feel negatively about. In the case of TF's NextStage, the problems are age and infirmity. In the case of Alli, the problems are excessive weight and all its consequences. There's always a risk that consumers' negative feelings will discourage them from starting or staying on a diet. So, after extensive market research, we took a number of steps to inject positive emotions into the whole process of using the product.

First we came up with a name that sounds like a helpful partner. We also aimed to make the container both beautiful and functional – something that didn't just hold pills but could later be used to store diet guides and recipes. Traditional market research is unlikely to uncover ideas like this, so we use a wide variety of techniques. Even simple techniques such as one-on-one interviews, or ethnographical observation that involves going into people's houses to examine their behavior, can provide valuable data.

## Expert 2: Alex Lee, president of OXO International, maker of OXO Good Grips household products

This retailer can get back on track by remembering a principle that applies to consumers in general and those aged 60+ in particular: they're attracted by brands they associate with the type of people they'd like to be – not the type they really are. That's why marketing campaigns for surf gear feature surfers, not the city dwellers who will wear the products while doing their shopping.

I was reminded of this principle a few years ago when we wanted to find out how far we could apply our design philosophy – making things easier to use – in order to move from our core business, kitchen tools, into other products. We conducted what are known as focus groups, where participants were asked to look at photos of people and pick those they perceived to be users and non-users of our products. Consistently they picked people who looked fit as the sort who would use our products, and people who looked old and boring as the sort who wouldn't. Yet the participants, all owners of our products, looked a lot more like the latter than the former.

Although the needs of elderly users and those with deteriorating vision or dexterity are very much taken into consideration when we develop new designs, we try to offer products that appeal to 20- and 30-year-olds. We believe that referring to these products as helping tools would serve only to harm the brand in our customers' eyes. That's why our philosophy of universal design, which involves creating products that are comfortably usable by the largest possible range of people, is never explicitly stated as part of our marketing position.

We've found that market research doesn't need to be very sophisticated. For instance, we have conducted simple surveys in the lobby of our building, offering free products in exchange for people's opinions. Some may call this unscientific, but we have uncovered great insights this way. Sometimes the most important signals come from an executive's own instincts. In Tibal Fisher's case, this could have told him what his surveys and focus groups didn't: 60-plus-year-olds won't support a business that expects them to act their age.
`,
  groups: [
    { type: 'tfng',
      group: 'Do the following statements agree with the information given in Reading Passage 1? In boxes 1–5 on your answer sheet, write',
      items: [
        { q: 'The TF NextStage stores planned to sell products to make life easier for older people.', a: 'TRUE',
          ev: 'devices and gadgets specifically designed to assist them with the problems associated with ageing',
          en: 'TF targeted "consumers aged 60+ with devices and gadgets specifically designed to assist them with the problems associated with ageing".' },
        { q: 'TF\'s market research indicated that people liked the products.', a: 'TRUE',
          ev: "TF's market research proved to be very positive, showing strong consumer support for the products",
          en: '"TF\'s market research proved to be very positive, showing strong consumer support for the products."' },
        { q: 'It cost more than expected to remodel the TF stores.', a: 'NOT GIVEN',
          en: 'The remodelling cost "US$40 million", but nothing is said about what was expected.' },
        { q: 'The TF NextStage coffee shops sold their own brand of food and drink.', a: 'NOT GIVEN',
          en: 'Each store "featured a coffee shop to help increase traffic"; what it sold is not mentioned.' },
        { q: 'TF NextStage customers liked the atmosphere in the new stores.', a: 'FALSE',
          ev: 'Customers complained that the new stores felt like a senior center',
          en: '"Customers complained that the new stores felt like a senior center and reminded them that they were growing old."' }
      ] },
    { type: 'completion', title: 'Feedback from experts',
      group: 'Complete the notes below. Choose NO MORE THAN TWO WORDS from the passage for each answer. Write your answers in boxes 6–13 on your answer sheet.',
      items: [
        { q: 'Donna Sturgess – problems with customer research: the TF team limited their research to attitudes that occur at a ____ level in customers\' minds.', a: 'surface',
          ev: 'Tibal and his executives looked only at surface attitudes',
          en: '"Tibal and his executives looked only at surface attitudes" and missed the "subconscious associations".' },
        { q: 'How her company dealt with a similar problem – product: Alli; use: helps people achieve ____', a: 'weight loss',
          ev: 'a drug to aid weight loss',
          en: 'Alli is "a drug to aid weight loss".' },
        { q: 'Marketing aim: help customers see the product in a positive way by giving the product a ____ that seems helpful and supportive', a: 'name',
          ev: 'we came up with a name that sounds like a helpful partner',
          en: '"First we came up with a name that sounds like a helpful partner" (Alli = "ally").' },
        { q: '… and by giving the product a reusable ____', a: 'container',
          ev: 'make the container both beautiful and functional',
          en: 'The container "didn\'t just hold pills but could later be used to store diet guides and recipes" – it can be used again.' },
        { q: 'Market research: good information can come from interviews or studying the ____ of consumers in the home', a: 'behaviour|behavior',
          ev: "ethnographical observation that involves going into people's houses to examine their behavior",
          en: '"Ethnographical observation that involves going into people\'s houses to examine their behavior, can provide valuable data."' },
        { q: 'Alex Lee – how his company dealt with a similar problem: they organised ____ to find out what images customers associate with their products', a: 'focus groups|focus group',
          ev: 'We conducted what are known as focus groups',
          en: '"We conducted what are known as focus groups, where participants were asked to look at photos of people".' },
        { q: 'Market research can be basic, e.g. by doing ____', a: 'simple surveys|surveys',
          ev: 'we have conducted simple surveys in the lobby of our building',
          en: '"Market research doesn\'t need to be very sophisticated. For instance, we have conducted simple surveys in the lobby of our building".' },
        { q: 'Company executives should follow their ____', a: 'instincts|own instincts',
          ev: "Sometimes the most important signals come from an executive's own instincts",
          en: '"Sometimes the most important signals come from an executive\'s own instincts."' }
      ] }
  ]
};
