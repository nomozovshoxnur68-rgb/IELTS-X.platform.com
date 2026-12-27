'use strict';
/* Keeping Healthy at Work — Reading Passage 1, 13 questions. Format: reading-src/part/index.js ("text" files) */
module.exports = {
  key: 'keeping-healthy-at-work',
  title: 'Keeping Healthy at Work',
  subtitle: 'Programmes to improve how well employees feel',
  passageLabel: 'Passage 1',
  plan: 'ultra',
  cardTypes: ['True False Not Given', 'Notes Completion'],
  text: `
Being a responsible employer in New Zealand used to require a fairly short checklist: a regular salary or wages, a safe working environment, and that was about it. But these days, the checklist is growing, and companies are increasingly expected to play a much greater role in the health and wellbeing of their employees. Definitions of workplace wellness or wellbeing vary, but the World Health Organisation’s definition extends the employer’s responsibilities beyond safety concerns and into the wider workplace environment. Today, this means things like the boss making sure their staff aren’t bored or feeling undervalued, and company trying to minimise the pressure and tensions that are experienced in the workplace. It could also involve providing ‘wellness programmes’ that consider all these factors and help staff to lead healthier lifestyles.

This approach has found some support among employers in New Zealand. The organisation Business NZ conducted research in 2013 that found that 9 out of 10 businesses believed employee wellbeing and contentment was either desirable or a priority. It was also found that 61% of New Zealand companies with more than 100 employees now have a wellness programme. Others may join in since the Health and Safety at Work Act came into being. The emphasis of the law is still on preventing physical injury at work, but a spokesperson says that a significant focus is now also the need for employers to take an active role in the wider health and wellbeing of staff.

Kelly Davis Martin is the director of Achieve Wellness, which helps companies set up wellness programmes. She says the increase in companies looking to set up programmes is positive, but she would like to see a lot more being done. ‘We need to make sure these programmes are worthwhile and contribute to real change,’ she says. This is supported by data from the Productivity Commission, which shows that New Zealanders work as hard as employees in other western countries, but produce less. This means that they need to work smarter, not harder, and wellness programmes might help with that.

Insurance provider Accident Compensation Corporation is one New Zealand organisation that has recently set up a wellness programme. The first initiative involves the 2,000 staff taking part in a special challenge, where teams compete with each other to see who can walk the furthest in a week. A spokesperson says there is no single reason behind the programme, except that it is an essential part of keeping staff healthy.

Phone company 2degrees Mobile also began its first wellness programme recently. Manager Sarah Friis says the company was looking to increase staff engagement and show employees they were of value. The company has close to 800 employees, and its programme was established by eight volunteers from around the business. A range of initiatives were included in the programme, such as sports events and team challenges, and vaccinations were offered against things like influenza for which there was no charge. This year 2degrees has taken professional advice, but Friis says their programme is still internally run because this is vital to keeping the energy going and getting feedback on what is working and what needs to be changed. It now has an online facility which allows employees to keep up to date with all the latest advice on health and wellness. Two years in, Friis says one of the obvious benefits is a sense of greater unity, which she believes has been achieved by all staff eating a healthy lunch as a group every now and again. A more measurable benefit was shown in the 2degrees staff survey, which the company conducts every year, showing that more staff now recognise that 2degrees cares about the wellness of its employees.

One further New Zealand company that is developing its wellness programme is Sovereign Insurance. CEO Symon Brewis-Weston says that when he started at the company, the existing programme was satisfactory, with a number of employees using the opportunity to receive counselling. But he wanted more people to become involved and decided to include activities that created more staff interest. So the new scheme offers financial contributions for employee sports’ teams and discounts on the likes of dental treatment. The company also has quarterly wellbeing challenges, including one where staff cut down on sugar and got tips on ways to reduce their daily intake. About 50% of staff took part, says Brewis-Weston.

Interestingly, however, some research from the USA, where wellness programmes have been in place much longer, suggests that the initiatives are not always as impressive as you might think. One study suggests that participants lost an average of less than half a kilogram a year, and that there were no significant reductions in the costs involved when it is necessary for employees to go to hospital for care. Meanwhile, the US book Surviving Workplace Wellness suggests that done badly, the programmes waste money and upset staff who feel they are made to take too many unnecessary tests. Given these findings, New Zealand companies will have to work hard to make sure their own wellness programmes achieve more success.
`,
  groups: [
    { type: 'tfng', p: 1,
      items: [
        { q: 'New Zealand has a better workplace safety record than many other countries.', a: 'NOT GIVEN', ev: 'a safe working environment', en: 'NOT GIVEN. Paragraph 1: “a safe working environment”. New Zealand\'s safety record is not compared with other countries.', uz: 'NOT GIVEN. 1-xatbosh: Boshqa davlatlar bilan xavfsizlik bo‘yicha solishtirish yo‘q.' },
        { q: 'According to the World Health Organisation, companies today should be responsible for reducing workers’ stress.', a: 'TRUE', ev: 'company trying to minimise the pressure and tensions that are experienced in the workplace', en: 'TRUE. Paragraph 1: “company trying to minimise the pressure and tensions that are experienced in the workplace”. “Pressure and tensions” = stress.', uz: 'TRUE. 1-xatbosh: JSST ta’rifiga ko‘ra, kompaniya ishdagi zo‘riqishni kamaytirishi kerak.' },
        { q: 'Business NZ research showed that most companies want their employees to feel positive about their work.', a: 'TRUE', ev: '9 out of 10 businesses believed employee wellbeing and contentment was either desirable or a priority', en: 'TRUE. Paragraph 2: “9 out of 10 businesses believed employee wellbeing and contentment was either desirable or a priority”. “Contentment” = feeling positive.', uz: 'TRUE. 2-xatbosh: Kompaniyalarning 90 foizi xodimlar mamnunligini muhim deb biladi.' },
        { q: 'Kelly Davis Martin thinks companies today are doing enough to promote workers’ wellness.', a: 'FALSE', ev: 'she would like to see a lot more being done', en: 'FALSE. Paragraph 3: “she would like to see a lot more being done”. What is done now is not enough.', uz: 'FALSE. 3-xatbosh: U hozirgi harakatlar yetarli emas deb hisoblaydi.' },
        { q: 'Productivity Commission data shows New Zealanders should be working more hours.', a: 'FALSE', ev: 'This means that they need to work smarter, not harder', en: 'FALSE. Paragraph 3: “This means that they need to work smarter, not harder”. They already work as hard as others.', uz: 'FALSE. 3-xatbosh: Ko‘proq soat emas, samaraliroq ishlash kerak.' }
      ] },
    { type: 'notes', p: 1, title: 'Wellness programmes in companies', limit: 1, lines: ['## Accident Compensation Corporation', '- a weekly competition to compare the distances that staff {{}}', '## 2degrees Mobile', '- set up a programme using staff members who were volunteers', '- staff take part in sports events and are given free {{}}', '- employees get advice online and sometimes have {{}} together', '- an annual {{}} suggests employees support the programme', '## Sovereign Insurance', '- in the old programme, some staff had {{}}', '- the new programme offers fitness opportunities and {{}} care at reduced cost', '- staff have received advice on how to consume less {{}}', '## Programmes in the USA', '- spending on hospital treatment has not fallen by much', '- some staff do not like the number of {{}} involved in programmes'],
      items: [
        { a: 'walk', ev: 'teams compete with each other to see who can walk the furthest in a week', en: 'walk. Paragraph 4: “teams compete with each other to see who can walk the furthest in a week”. “Furthest” = distance.', uz: 'walk. 4-xatbosh: Jamoalar bir haftada kim ko‘p piyoda yurishini (walk) solishtiradi.' },
        { a: 'vaccinations', ev: 'vaccinations were offered against things like influenza for which there was no charge', en: 'vaccinations. Paragraph 5: “vaccinations were offered against things like influenza for which there was no charge”. “No charge” = free.', uz: 'vaccinations. 5-xatbosh: Grippga qarshi emlash (vaccinations) bepul bo‘lgan.' },
        { a: 'lunch', ev: 'all staff eating a healthy lunch as a group every now and again', en: 'lunch. Paragraph 5: “all staff eating a healthy lunch as a group every now and again”. “As a group” = together; “every now and again” = sometimes.', uz: 'lunch. 5-xatbosh: Xodimlar ba’zan birga tushlik (lunch) qiladi.' },
        { a: 'survey', ev: 'A more measurable benefit was shown in the 2degrees staff survey, which the company conducts every year', en: 'survey. Paragraph 5: “A more measurable benefit was shown in the 2degrees staff survey, which the company conducts every year”. “Every year” = annual.', uz: 'survey. 5-xatbosh: Har yilgi so‘rovnoma (survey) dasturning foydasini ko‘rsatgan.' },
        { a: 'counselling|counseling', ev: 'the existing programme was satisfactory, with a number of employees using the opportunity to receive counselling', en: 'counselling. Paragraph 6: “the existing programme was satisfactory, with a number of employees using the opportunity to receive counselling”. “Existing” = the old programme.', uz: 'counselling. 6-xatbosh: Eski dasturda ba’zi xodimlar ruhiy maslahat (counselling) olgan.' },
        { a: 'dental', ev: 'discounts on the likes of dental treatment', en: 'dental. Paragraph 6: “discounts on the likes of dental treatment”. “Discounts” = reduced cost; “treatment” = care.', uz: 'dental. 6-xatbosh: Tish davolash (dental) arzonlashtirilgan.' },
        { a: 'sugar', ev: 'staff cut down on sugar and got tips on ways to reduce their daily intake', en: 'sugar. Paragraph 6: “staff cut down on sugar and got tips on ways to reduce their daily intake”. “Tips” = advice.', uz: 'sugar. 6-xatbosh: Shakarni (sugar) kamaytirish bo‘yicha maslahat berilgan.' },
        { a: 'tests', ev: 'upset staff who feel they are made to take too many unnecessary tests', en: 'tests. Paragraph 7: “upset staff who feel they are made to take too many unnecessary tests”. “Too many” = the number is a problem.', uz: 'tests. 7-xatbosh: Xodimlarga ortiqcha tekshiruvlar (tests) yoqmaydi.' }
      ] }
  ],
  vocab: `
wellbeing (n) | the state of being healthy and happy | farovonlik
undervalued (adj) | not given enough importance | qadrlanmagan
contentment (n) | a feeling of being satisfied | mamnunlik
priority (n) | something more important than others | ustuvor vazifa
worthwhile (adj) | useful, worth the effort | foydali, arziydigan
initiative {initiatives} (n) | a new plan or action | tashabbus
engagement (n) | being involved and interested | jalb etilganlik
vital (adj) | very important | juda muhim
unity (n) | the state of being joined together | birdamlik
conduct {conducts} (v) | to carry out | o‘tkazmoq
intake (n) | the amount that you eat or drink | iste’mol miqdori
impressive (adj) | causing admiration | ta’sirchan
reduction {reductions} (n) | a decrease | kamayish
`
};
