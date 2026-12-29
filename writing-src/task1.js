'use strict';
/*
 * Task 1 of the built-in Writing tests: real charts and diagrams with a free licence. The questions and the model answers
 * were written for IELTSX from the numbers of each picture.
 *   key     also the name of the picture: /assets/img/writing/<key>.webp
 *   q       the sentence that introduces the picture (the "Summarise the information …" line is added in index.js)
 *   source  where the picture comes from, with its licence. Our World in Data prints its source on every chart (keep it);
 *           `credit` is shown under the question when the licence asks for a name and the picture does not show it
 *   sample  the model answer the student sees after the test
 */
const owid = (slug) => `https://ourworldindata.org/grapher/${slug} (CC BY 4.0)`;
const wiki = (file, licence) => `https://commons.wikimedia.org/wiki/File:${file} (${licence})`;

module.exports = [
  { key: 'internet-users', type: 'Line Graph', title: 'Internet users in South Korea, Poland, Brazil and India, 2000–2020', source: owid('share-of-individuals-using-the-internet'),
    q: 'The graph below shows the share of the population who used the internet in four countries between 2000 and 2020.',
    sample: `The line graph compares the proportion of people who used the internet in South Korea, Poland, Brazil and India from 2000 to 2020.

Overall, internet use increased greatly in all four countries. South Korea had the highest figures throughout the period and India the lowest, but the gap between South Korea and the other countries was much smaller at the end.

In 2000, almost 45% of South Koreans were already online, whereas the figures for the other three countries were all below 10%. The South Korean figure rose quickly to about 73% in 2005 and then more gradually, reaching over 96% by 2020.

Poland and Brazil followed a similar path to each other. Poland grew faster at first, passing 60% in 2010, when the figure for Brazil was only around 40%. After that Brazil caught up, and by 2020 more than 80% of the population in both countries used the internet.

The pattern in India was very different. Growth was slow for most of the period, and only one person in five was online in 2018. In the last two years, however, the figure more than doubled to 43%.` },

  { key: 'milk-supply', type: 'Bar Chart', title: 'Milk supply per person in seven countries, 2020', source: owid('per-capita-milk-consumption'),
    q: 'The chart below shows the amount of milk supplied per person in seven countries in 2020.',
    sample: `The bar chart compares the average milk supply per person in seven countries in 2020, measured in kilograms.

Overall, there were very large differences between the countries. Finland had by far the biggest supply, followed by the United States, while the figures for the three Asian countries and Kenya were all well below 100 kilograms.

In Finland, 269 kilograms of milk were available for each person, which was almost nine times the figure for China. The United States came second, with 225 kilograms. Brazil was in third place, at 156 kilograms, a little more than half the Finnish figure.

After Brazil there was a considerable gap. Kenya and India had practically the same supply, at just over 82 kilograms per person, and Japan was slightly lower, at about 69 kilograms. China was at the bottom of the chart, with only 31 kilograms, less than half of the amount in Japan.

To sum up, a person in one of the top two countries had access to more than 200 kilograms of milk a year, whereas in four of the seven countries the supply was less than 85 kilograms.` },

  { key: 'life-expectancy', type: 'Line Graph', title: 'Life expectancy in Japan, Brazil, India and Ethiopia, 1950–2020', source: owid('life-expectancy'),
    q: 'The graph below shows life expectancy in four countries between 1950 and 2020.',
    sample: `The line graph shows how life expectancy changed in Japan, Brazil, India and Ethiopia over a period of 70 years.

Overall, people in all four countries lived much longer in 2020 than in 1950. The order of the countries did not change, with Japan always in first place and Ethiopia in last, but the differences between them became smaller.

In 1950, the average person in Japan could expect to live for about 59 years. The figure rose rapidly to 72 in 1970 and then more slowly, ending at almost 85 years. Brazil started at just under 49 years and improved steadily to around 76 in 2019, before falling slightly in the final year.

The figures for India were lower, but the trend was similar. Life expectancy there grew from 41 years to about 70, which was the same as the Japanese level in the mid-1960s.

Ethiopia had the least regular pattern. Its figure was only about 36 years in 1950, and it dropped sharply for short periods in the late 1950s and the 1980s. From 1990 onwards, however, it increased faster than in any of the other countries, from 45 to 66 years.` },

  { key: 'agriculture-jobs', type: 'Bar Chart', title: 'Share of workers employed in agriculture in seven countries, 2019', source: owid('share-of-the-labor-force-employed-in-agriculture'),
    q: 'The chart below shows the percentage of workers who were employed in agriculture in seven countries in 2019.',
    sample: `The bar chart gives information about the share of workers who had jobs in agriculture in seven countries in 2019.

Overall, the importance of agriculture as an employer varied enormously. It provided work for the majority of people in Ethiopia and for a large share in India and Vietnam, but it played only a small role in Poland, Brazil and above all the United Kingdom.

Ethiopia was the only country in which more than half of all workers were employed in this sector, at 62%. India came second, with 41%, followed by Vietnam, where just over a third of the workforce (35%) worked in agriculture.

The figures for the other four countries were much lower. In Turkey, 18% of workers had agricultural jobs, which was about half the proportion in Vietnam. Poland and Brazil had identical figures of 9%, although they are on different continents and have very different climates.

The United Kingdom was at the bottom of the list. Only 1% of its workers were employed in agriculture, so the share in Ethiopia was roughly 60 times as high.` },

  { key: 'co2-per-person', type: 'Line Graph', title: 'CO₂ emissions per person in four countries, 1970–2020', source: owid('co-emissions-per-capita'),
    q: 'The graph below shows carbon dioxide (CO₂) emissions per person in four countries between 1970 and 2020.',
    sample: `The line graph compares the amount of carbon dioxide produced per person in the United States, the United Kingdom, China and India from 1970 to 2020.

Overall, emissions fell in the two Western countries and rose in the two Asian ones. The United States produced the most per person throughout the period, and India the least.

In 1970, the average American was responsible for about 20 tonnes of CO₂. The figure went up and down for three decades but remained close to this level until around 2005. It then dropped considerably, reaching just under 14 tonnes in 2020. In the United Kingdom, emissions stood at nearly 12 tonnes at the beginning. They declined slowly at first and more rapidly after 2005, ending at less than 5 tonnes.

China showed the opposite trend. Its emissions rose gradually from 1 tonne to about 3 tonnes in 2000, and then more than doubled in the following decade. By the mid-2010s, China had overtaken the United Kingdom, and it finished at 7.6 tonnes.

In India, the figure also increased, but it was still below 2 tonnes per person in 2020.` },

  { key: 'plastic-use', type: 'Bar Chart', title: 'What plastic was used for around the world in 2019', source: owid('plastic-waste-by-sector'),
    q: 'The chart below shows how much plastic was used worldwide for different purposes in 2019.',
    sample: `The bar chart shows the amount of plastic used for eleven different purposes around the world in 2019, measured in tonnes.

Overall, packaging was by far the largest use of plastic. Building, transport, consumer products and textiles were also important, while the quantities used for several other purposes were very small in comparison.

Packaging accounted for 143 million tonnes of plastic. This was almost twice as much as the amount used in building and construction, which came second, at about 77 million tonnes. The category "other" represented 66 million tonnes, and transportation used 62 million.

Two further sectors used between 40 and 50 million tonnes each. Consumer and institutional products were slightly ahead, at around 47 million, and the textile sector followed, with 44 million. The figure for electronics was much lower, at 17 million tonnes.

The remaining four uses were hardly visible on the chart. Industrial machinery needed 2.7 million tonnes, while road marking and marine coatings took less than one million tonnes each. Personal care products used the least plastic of all, only 27,000 tonnes.` },

  { key: 'renewable-electricity', type: 'Line Graph', title: 'Electricity from renewable sources in four countries, 2000–2022', source: owid('share-electricity-renewables'),
    q: 'The graph below shows the percentage of electricity produced from renewable sources in four countries between 2000 and 2022.',
    sample: `The line graph shows what proportion of electricity came from renewable sources in Denmark, Germany, the United Kingdom and Japan between 2000 and 2022.

Overall, the share of renewable electricity rose in all four countries. Denmark was the leader in every year, and Japan, which made the least progress, moved from second place to last.

In 2000, renewables provided about 16% of Denmark's electricity. Although there were several short falls, the figure doubled to 32% by 2010 and then climbed even faster to a peak of 82% in 2020. It was slightly lower, at 81%, at the end of the period.

Germany and the United Kingdom both started from a much lower level, at 6% and 3% respectively. Germany's share grew fairly steadily, whereas that of the United Kingdom was still only 7% in 2010. After this, however, the British figure increased sixfold in ten years, and by 2022 the two countries were close together, at 44% and 42%.

In Japan, the proportion stayed at around 9% to 10% for the first decade. It rose only slowly afterwards and reached 20% in 2022, half the British level.` },

  { key: 'germany-electricity', type: 'Bar Chart', title: 'How Germany produced its electricity in 2022', source: owid('share-elec-by-source'),
    q: 'The chart below shows the share of electricity produced from different sources in Germany in 2022.',
    sample: `The bar chart illustrates which sources Germany used to produce its electricity in 2022 and how important each of them was.

Overall, coal was the largest single source, although wind power was also significant. When all renewable sources are added together, they produced more electricity than coal did.

Coal accounted for 31.7% of the electricity, nearly a third of the total. Wind came second, with 22%, and gas was third, at 13.9%, which was less than half the share of coal. Solar power was not far behind gas, at 10.6%.

The other sources each contributed less than 10%. Bioenergy provided 8.6% of the electricity and nuclear power 6.1%. Oil and hydropower played only a minor role, at 3.8% and 3.1% respectively, while other renewables, such as geothermal energy, were almost insignificant, at just 0.04%.

If the figures are grouped, the three fossil fuels, namely coal, gas and oil, were responsible for about half of all electricity. Wind, solar, bioenergy and hydropower together supplied approximately 44%, and nuclear energy made up the rest.` },

  { key: 'tourist-arrivals', type: 'Line Graph', title: 'Foreign tourists visiting four countries, 1995–2019', source: owid('international-tourist-arrivals'),
    q: 'The graph below shows the number of tourists from abroad who visited four countries between 1995 and 2019.',
    sample: `The line graph compares the number of foreign tourists who visited France, Spain, Turkey and Thailand between 1995 and 2019.

Overall, all four countries received many more visitors at the end of the period than at the beginning. France was the most popular destination throughout, but the other three grew faster.

In 1995, about 60 million tourists went to France. The number increased to 77 million in 2000, changed little for the next decade and then rose again to reach 91 million in 2019. Spain was always in second place. Its figure climbed from 33 million to nearly 60 million in 2007, fell slightly for a few years, and then grew strongly to 84 million, which was close to the French total.

Turkey and Thailand started at the same level, with only 7 million visitors each. Arrivals in Turkey rose more quickly after 2000 and stood at about 39 million in 2015. A sharp fall to 30 million followed in 2016, but the number recovered to 51 million by 2019. Thailand grew slowly until 2010 and much faster after that, finishing at 40 million.` },

  { key: 'electric-cars', type: 'Bar Chart', title: 'Share of new cars that were electric in seven countries, 2022', source: owid('electric-car-sales-share'),
    q: 'The chart below shows the percentage of new cars sold in seven countries in 2022 that were electric.',
    sample: `The bar chart compares the proportion of electric cars among all new cars sold in seven countries in 2022. Both fully electric cars and plug-in hybrids are included.

Overall, the two Scandinavian countries were far ahead of the others, and Norway in particular had almost completed the change to electric cars. In the United States and Japan, on the other hand, electric models were still unusual.

In Norway, 89% of all new cars were electric, which means that only about one buyer in nine chose a different type. Sweden was second, at 54%, and it was the only other country in which electric cars represented more than half of sales.

The next three countries were fairly close to one another. The share was 29% in China, 22% in the United Kingdom and 20% in France. In other words, between a fifth and just under a third of new cars there were electric.

The figures for the last two countries were much lower. Electric cars made up only 7.7% of sales in the United States, and in Japan the proportion was a mere 2.8%, the smallest in the chart.` },

  { key: 'tobacco-use', type: 'Line Graph', title: 'Adults who used tobacco in six countries, 2000–2024', source: owid('share-of-adults-who-smoke'),
    q: 'The graph below shows the percentage of people aged 15 and over who smoked or used other tobacco products in six countries between 2000 and 2024.',
    sample: `The line graph shows the proportion of people aged 15 and older who used tobacco in six countries from 2000 to 2024.

Overall, tobacco use became less common everywhere, but the speed of the change differed greatly. It fell sharply in Sweden, the United Kingdom, Japan and Brazil, while Turkey and Indonesia made hardly any progress.

Sweden had the highest figure in 2000, when almost half of its adults (49.5%) used tobacco. This proportion fell every year and stood at just over 20% in 2024. The decline in the United Kingdom was similar, from 38% to 13%, so that the country moved from second place to fifth.

Japan started at 33% and also saw a steady decrease, to 17.5%. Brazil already had the lowest rate in 2000, at 23%, and its figure was nearly halved to 12% by the end of the period.

The situation in the other two countries was quite different. In 2000, 35% of Indonesians and 33% of Turks used tobacco. By 2024, both figures had fallen only slightly, to around 31%, and as a result these two countries now had the highest rates of the six.` },

  { key: 'us-freshwater', type: 'Pie Chart', title: 'What fresh water was used for in the United States, 2010', source: 'https://www.epa.gov/watersense/how-we-use-water (U.S. Environmental Protection Agency, public domain)',
    q: 'The chart below shows what fresh water was used for in the United States in 2010.',
    sample: `The chart shows how the fresh water taken from rivers, lakes and the ground was used in the United States in 2010. It is divided into seven categories.

Overall, most of the water was used for only two purposes, namely the production of electricity and the irrigation of farmland. The public water supply was in third place, and the other four uses were fairly small.

Thermoelectric power stations were the largest users, accounting for 45% of all fresh water. Irrigation came next, with 32%. Together, these two categories made up 77% of the total, or more than three quarters.

A further 12% went to the public supply, which provides water to homes, schools and businesses. This was just over a third of the amount that was used on fields.

The remaining categories represented only 11% altogether. Industry with its own water supply used 5%, and aquaculture, that is, the farming of fish and other water animals, took 3%. Mining was responsible for 2%. Finally, households that had their own supply, for instance from a private well, used the smallest share, at just 1%.` },

  { key: 'obesity', type: 'Line Graph', title: 'Adults who were obese in four countries, 1980–2016', source: owid('share-of-adults-defined-as-obese'),
    q: 'The graph below shows the percentage of adults who were obese in four countries between 1980 and 2016.',
    sample: `The line graph illustrates how the proportion of obese adults changed in the United States, the United Kingdom, Brazil and Japan between 1980 and 2016.

Overall, obesity became more common in all four countries. The United States had the highest rate throughout the period, while the figure for Japan remained very low in comparison with the others.

In 1980, about 12% of American adults were obese. The figure rose without interruption to 28% in 2000 and reached 39% in 2016, more than three times as high as at the beginning.

The United Kingdom was always in second place. Its rate started at 7% and increased rapidly to around 20% in 2000. After that growth became slower, and the figure was 27% at the end. Brazil, by contrast, saw its fastest rise in the later years. The proportion of obese adults there doubled from 5% to about 12% in the first two decades and then doubled again to 23%, so that the gap between Brazil and the United Kingdom became smaller.

In Japan, the figure also went up, but only from below 2% to about 4%.` },

  { key: 'home-water', type: 'Pie Chart', title: 'How water is used in American homes', source: 'https://www.epa.gov/watersense/how-we-use-water (U.S. Environmental Protection Agency, public domain)',
    q: 'The chart below shows how water is used inside the average home in the United States.',
    sample: `The pie chart shows how the water used inside an average American home is divided among six categories.

Overall, the toilet uses more water than anything else, although showers, taps and washing machines are not far behind. It is also noticeable that a considerable amount of water is lost through leaks.

Toilets account for 24% of the total, almost a quarter. The shower is in second place, at 20%, and taps, which are called faucets in the chart, follow closely, with 19%. These three uses together make up 63% of the water in a home.

Washing clothes is the next largest category. Washing machines are responsible for 17% of the water used, which is 7 percentage points less than the figure for toilets.

Perhaps the most surprising figure is the one for leaks. As much as 12% of the water is not used at all but simply escapes from pipes and equipment. This is exactly half the amount that is needed for toilets, and it is larger than the share of all other uses, which come to only 8%.` },

  { key: 'fish-farming', type: 'Line Graph', title: 'Wild fish catch and fish farming worldwide, 1960–2020', source: owid('capture-fisheries-vs-aquaculture'),
    q: 'The graph below shows the amount of seafood caught in the wild (capture fisheries) and produced on farms (aquaculture) worldwide between 1960 and 2020.',
    sample: `The line graph compares the amount of seafood that was caught in the wild with the amount that was produced on farms around the world between 1960 and 2020.

Overall, both types of production increased, but in different periods. The wild catch grew mainly before the mid-1990s and then stopped rising, whereas farming expanded very quickly from about 1990 and eventually became the more important source.

In 1960, the wild catch was 32 million tonnes. In spite of some short falls in the 1970s, it had more than doubled to 76 million tonnes by 1990, and it reached 96 million tonnes in 1996. For the rest of the period it changed little, remaining between about 90 and 100 million tonnes.

Fish farming was almost insignificant at the start, at only 2 million tonnes. Growth was slow at first, and the figure was still only 17 million tonnes in 1990. Over the next 30 years, however, production increased about seven times. It overtook the wild catch in around 2013 and stood at 123 million tonnes in 2020, compared with 92 million for wild fish.` },

  { key: 'world-energy', type: 'Pie Chart', title: 'World energy consumption by source, 2010', source: wiki('Total_World_Energy_Consumption_by_Source_2010.png', 'CC0'),
    q: 'The charts below show the sources of the energy used in the world in 2010. The second chart gives details of the renewable sources. All the figures are percentages of total energy consumption.',
    sample: `The first pie chart shows the share of fossil fuels, renewables and nuclear power in world energy consumption in 2010, and the second breaks the renewable part down further.

Overall, the world depended heavily on fossil fuels. Most of the renewable energy came from burning biomass for heat, while modern technologies such as wind and solar power still played a very small role.

Fossil fuels provided 80.6% of all energy, or about four fifths. Renewable sources were a distant second, at 16.7%, and nuclear power made up only 2.7%.

Among the renewables, heat from biomass was clearly the most important. It accounted for 11.44% of total world consumption, which was more than two thirds of all renewable energy. Hydropower was next, at 3.34%.

All the other renewable sources were tiny. Wind power and ethanol each contributed around half of one per cent, and electricity from biomass 0.28%. Solar hot water and biodiesel stood at 0.17% each, and geothermal heat at 0.12%. Solar electricity represented just 0.06%, and ocean power, at 0.001%, was the least significant source of all.` },

  { key: 'air-passengers', type: 'Line Graph', title: 'Air passengers in four countries, 1970–2019', source: owid('air-passengers-carried'),
    q: 'The graph below shows the number of passengers carried by the airlines of four countries between 1970 and 2019.',
    sample: `The line graph shows how many passengers travelled with the airlines of the United States, China, India and the United Kingdom between 1970 and 2019.

Overall, air travel increased enormously in all four countries. American airlines carried the most passengers throughout the period, but China experienced the most spectacular growth and became a clear second.

In 1970, airlines in the United States transported about 163 million passengers, while the figures for the other countries were all below 20 million. The American total rose to around 665 million in 2000. It then fell sharply for a short time and hardly grew between 2005 and 2010, before climbing to 927 million in 2019.

China had very few passengers until about 1990, and in 2000 its airlines still carried slightly fewer people than British ones, at 62 million compared with 70 million. After that, the number exploded, reaching 266 million in 2010 and 660 million in 2019.

Growth in the United Kingdom was slower. Its total reached 165 million in 2018 but dropped to 142 million a year later. India remained behind until the very end of the period, when it overtook the United Kingdom, finishing at 167 million.` },

  { key: 'geothermal-power', type: 'Process', title: 'How electricity is produced from underground heat', source: wiki('Schematic-Condensing-Geothermal-PowerPlant-Eng.PNG', 'CC0'),
    q: 'The diagram below shows how a geothermal power station produces electricity.',
    sample: `The diagram illustrates how heat from under the ground is used to generate electricity in a geothermal power station.

Overall, hot water and steam are brought to the surface, the steam drives a turbine, and the used steam is then cooled. Water that is not needed is returned to the ground, so part of the process is a cycle.

To begin with, a mixture of steam and hot water rises to the surface through a production well. It enters a separator, in which the steam is separated from the water. The water flows back into the ground through a re-injection well.

The steam, meanwhile, travels along a pipe to a turbine and makes it turn. The turbine is connected to an alternator, which produces the electricity.

After it has passed through the turbine, the steam goes into a condenser, where it is cooled by cold water and becomes liquid again. The warm water from the condenser is pumped to a cooling tower. There it is sprayed into the air under a large fan and loses its heat. The cooled water can then be sent back to the condenser and used again.` },

  { key: 'butterfly-life-cycle', type: 'Process', title: 'The life cycle of a butterfly', source: wiki('Butterfly_life_cycle_diagram_in_English.svg', 'CC0'),
    q: 'The diagram below shows the life cycle of a butterfly.',
    sample: `The diagram shows the different stages in the life of a butterfly, from the egg to the adult insect.

Overall, the life cycle consists of four main stages, and the animal looks completely different in each of them. As the arrows form a circle, the process begins again when the last stage has been reached.

At the top of the diagram is the first stage, the egg, which is very small and is laid on a green leaf. After some time, a caterpillar comes out of the egg. It has a long, soft body with yellow and black stripes and many short legs, and it feeds on the leaves around it.

In the third stage, the caterpillar changes into a chrysalis. This is a green case that hangs from a small branch. The insect does not move at this point, but its body is transformed inside the case.

Finally, the adult butterfly appears. Unlike the caterpillar, it has two pairs of large wings, which are orange and black with white spots along the edges, and it is able to fly. The female butterfly then lays eggs on a leaf, and the whole cycle is repeated.` },

  { key: 'water-cycle', type: 'Process', title: 'The water cycle', source: wiki('Water_cycle.png', 'U.S. Geological Survey, public domain'),
    q: 'The diagram below shows the water cycle, the way in which water moves between the oceans, the air and the land.',
    sample: `The diagram illustrates how water moves continuously between the oceans, the atmosphere and the land.

Overall, the water cycle is a natural process with no beginning or end. Water rises into the air as vapour, falls to the ground as rain or snow, and finally returns to the sea either above or below the surface.

The process can be described starting with the oceans, where a large amount of water is stored. Heat from the sun causes water to evaporate from the surface of the sea. Water vapour also enters the air from plants and soil, which is called evapotranspiration. In the atmosphere, the vapour cools and condenses to form clouds.

The water then falls back to earth as precipitation. In cold, mountainous areas it is stored as ice and snow, and when this melts, the water runs into streams. Some of the rain flows over the land as surface runoff and collects in rivers and freshwater lakes.

The rest sinks into the ground in a process known as infiltration. Part of this groundwater comes back to the surface in springs, while the remainder moves slowly underground until it reaches the ocean.` },

  /* ── the Task 1 of the ten Full tests ── */
  { key: 'digital-media', type: 'Bar Chart', full: 1, source: owid('daily-hours-spent-with-digital-media-per-adult-user'),
    q: 'The chart below shows the average number of hours per day that adults in the United States spent with digital media between 2008 and 2018, by type of device.',
    sample: `The bar chart shows how much time American adults spent with digital media each day from 2008 to 2018 and which devices they used.

Overall, the total time more than doubled over the period. This was almost entirely because of the growing use of mobile devices, which replaced desktop and laptop computers as the most important way of using digital media.

In 2008, adults spent 2.7 hours a day with digital media. The total rose in every single year, passing 4 hours in 2012 and reaching 6.3 hours in 2018.

Mobile devices accounted for only 0.3 hours a day at the beginning. Their use began to grow rapidly after 2010, and by 2013 it had reached 2.3 hours, exactly the same as the figure for computers. It continued to increase and stood at 3.6 hours in 2018, which was more than half of the total.

The time spent on desktop and laptop computers, by contrast, changed relatively little. It went up from 2.2 to a peak of 2.6 hours in 2011 and then declined slowly to 2 hours. Other connected devices, such as game consoles, were the least used throughout, although their figure rose from 0.2 to 0.7 hours.` },

  { key: 'births-per-woman', type: 'Line Graph', full: 2, source: owid('children-per-woman-un'),
    q: 'The graph below shows the average number of births per woman in four countries between 1960 and 2020.',
    sample: `The line graph shows how the average number of births per woman changed in Nigeria, Mexico, France and South Korea between 1960 and 2020.

Overall, women had fewer children at the end of the period in all four countries. The fall was dramatic in Mexico and South Korea, while Nigeria still had by far the highest rate in 2020.

In 1960, women in Mexico, Nigeria and South Korea had between 6 and 7 children on average, compared with fewer than 3 in France. The rate in South Korea dropped most quickly. It was below 3 by 1980, fell below the French level later in that decade, and ended at only 0.8, the lowest figure on the graph.

In Mexico, the decline started around 1970 and was more gradual. The rate went down from 6.5 births to 2.7 in 2000 and 2 in 2020.

Nigeria followed a different pattern. Its figure rose slightly to almost 7 births in the late 1970s and remained around 6 until 2010, before falling to 4.7. In France, the rate declined to just under 2 by 1980 and then stayed close to this level for the next 40 years.` },

  { key: 'drinking-water', type: 'Process', full: 3, source: wiki('Figure_2_Typical_Drinking_Water_Treatment_Process_(5680506931).jpg', 'U.S. Government Accountability Office, public domain'),
    q: 'The diagram below shows how water from a natural source is treated to make it safe to drink.',
    sample: `The diagram shows the stages through which water passes before it can be used as drinking water in people's homes.

Overall, the process consists of cleaning the water in several steps, storing it and delivering it to the consumer. Both chemicals and natural materials are used to remove dirt and make the water safe.

First of all, water is taken from a natural source, such as a lake or a river, and flows through a pipe to a treatment building. There, alum and other chemicals are added in a process called coagulation, which makes small pieces of dirt stick together. The water then moves on to the next part of the tank, where sedimentation takes place, and the dirt sinks to the bottom.

After this, the water leaves the building and is filtered. It passes through three different materials, namely sand, gravel and charcoal, which remove the particles that are still in it.

The next step is disinfection, in which a substance is added to kill any remaining germs. The clean water is then kept in a large storage tower. From there it flows through pipes to the taps of the consumers, who can drink it safely.` },

  { key: 'unemployment', type: 'Line Graph', full: 4, source: owid('unemployment-rate'),
    q: 'The graph below shows the unemployment rate in four countries between 1995 and 2022.',
    sample: `The line graph compares the percentage of the workforce without a job in Spain, Germany, the United States and Japan between 1995 and 2022.

Overall, unemployment was lower in all four countries at the end of the period than at the beginning. Spain nearly always had the highest rate and the greatest changes, whereas the figures for Japan were low and stable.

In 1995, almost 23% of workers in Spain were unemployed. The rate fell to about 8% in 2007 but then rose steeply to a peak of 26% in 2013. After that it declined again, and it stood at 13% in 2022, still far above the other countries.

Germany's rate was around 8% at the start and climbed to just over 11% in 2005, when it was even higher than Spain's. From then on it fell almost continuously to 3%.

In the United States, there were two sudden increases. Unemployment jumped to nearly 10% in 2010 and to 8% in 2020, but it returned to below 4% shortly after the second one. Japan's rate never exceeded about 5.5%, and at 2.6% it was the lowest of the four in 2022.` },

  { key: 'meat-supply', type: 'Line Graph', full: 5, source: owid('meat-supply-per-person'),
    q: 'The graph below shows the average amount of meat supplied per person each year in four countries between 1961 and 2020.',
    sample: `The line graph shows the average annual meat supply per person in the United States, China, Japan and India between 1961 and 2020.

Overall, the supply of meat increased in all four countries. It was always much higher in the United States than elsewhere, while China and Japan saw the greatest growth and India remained at a very low level.

In 1961, about 91 kilograms of meat per person were available in the United States. The figure rose, with some variation, to a peak of 127 kilograms in 2004. It fell to 114 kilograms in 2014 but had almost returned to its highest level by 2020.

China and Japan began with only 3 and 7 kilograms respectively. The Japanese figure grew faster at first and reached 38 kilograms in 1990, compared with 24 in China. The Chinese supply then increased more rapidly, and the two countries were level at around 45 kilograms in 2000. By 2020, both had figures of just under 60 kilograms, with China slightly ahead.

In India, the supply was about 4 kilograms per person for most of the period. It rose a little in the last few years, but only to 7 kilograms.` },

  { key: 'urban-population', type: 'Line Graph', full: 6, source: owid('share-of-population-urban'),
    q: 'The graph below shows the percentage of the population living in urban areas in four countries between 1960 and 2020.',
    sample: `The line graph shows what proportion of people lived in towns and cities in Japan, Brazil, China and Kenya between 1960 and 2020.

Overall, the urban population grew in every country. Japan and Brazil were already far more urban than the other two in 1960 and remained so, but the fastest change in recent decades took place in China.

In 1960, 63% of Japanese people lived in urban areas, compared with 45% of Brazilians. The figure for Japan rose to about 76% by 1980 and then hardly changed until 2000. Brazil, however, continued to grow and was slightly ahead in that year, at 81%. Japan then saw another increase, and by 2020 the two figures had reached 92% and 87%.

In China, only about one person in five was a city resident in 1960, and the share even fell slightly before 1980. It then began to climb, passing one third by 2000 and reaching 64% in 2020.

Kenya had the lowest percentage throughout. It went up from 8% to 19% in 2000 and more quickly to 32% in 2010, but it did not increase any further in the last ten years.` },

  { key: 'food-spending', type: 'Bar Chart', full: 7, source: owid('share-of-consumer-expenditure-spent-on-food'),
    q: 'The chart below shows the percentage of consumer spending that went on food eaten at home in seven countries in 2021.',
    sample: `The bar chart compares the share of their total spending that people in seven countries used for food at home in 2021.

Overall, there was a huge difference between the two African countries, where more than half of all spending went on food, and the richest countries in the chart, where the share was below 10%.

Nigeria had the highest figure, at 59%, and Kenya was close behind, with 56.1%. This means that people in these countries had less than half of their money left for all other needs, such as housing, clothes and transport.

Turkey and Mexico formed the next group. Their figures were almost the same, at 27.3% and 26.2% respectively, but this was only about half of the share in Kenya. In Japan, food accounted for 16.7% of consumer spending.

The lowest percentages were recorded in the United Kingdom and the United States. British consumers spent 8.7% of their money on food at home, while Americans spent just 6.7%. The proportion in Nigeria was therefore almost nine times as high as that in the United States.` },

  { key: 'us-greenhouse-gases', type: 'Pie Chart', full: 8, source: 'https://www.epa.gov/ghgemissions/sources-greenhouse-gas-emissions (U.S. Environmental Protection Agency, public domain)',
    q: 'The chart below shows which sectors of the economy produced greenhouse gases in the United States in 2022.',
    sample: `The pie chart shows how much five sectors of the American economy contributed to the country's greenhouse gas emissions in 2022.

Overall, transportation was the largest source of these gases, but electric power and industry were nearly as important. Together, these three sectors produced about three quarters of all emissions, while buildings and farming were responsible for the rest.

Transportation, which includes cars, lorries, ships and planes, accounted for 28% of the total. The production of electricity came second, at 25%, which was exactly one quarter. Industry followed closely, with 23%. The difference between the first and the third sector was therefore only 5 percentage points.

The remaining two sectors had much smaller shares. Homes and commercial buildings were responsible for 13% of the emissions, less than half of the figure for transportation. Agriculture produced the smallest amount, at 10%.

In summary, more than half of the greenhouse gases in the United States came from just two activities, moving people and goods and generating electricity, whereas agriculture and buildings combined caused less than a quarter.` },

  { key: 'working-hours', type: 'Line Graph', full: 9, source: owid('annual-working-hours-per-worker'),
    q: 'The graph below shows the average number of hours worked per worker each year in four countries between 1950 and 2019.',
    sample: `The line graph compares the average number of hours that workers in South Korea, the United States, Mexico and Germany worked each year between 1950 and 2019.

Overall, people worked fewer hours at the end of the period in all four countries. The decrease was largest in Germany, which had the shortest working year from the 1980s onwards, while South Korea had the longest for almost the whole period.

The figures for South Korea begin in the early 1950s at about 2,500 hours. They rose to a peak of around 3,000 hours in 1969 and stayed high until about 1990. After that they fell steadily, and in 2019 the average was just under 2,000 hours.

In 1950, Germans worked more than 2,400 hours a year, well above the American and Mexican averages. This figure went down in almost every decade, dropping below 1,800 by 1980 and reaching less than 1,400 in 2019.

The changes in the other two countries were much smaller. The average in the United States declined from about 2,000 to 1,800 hours. In Mexico, it moved between roughly 1,600 and 1,800 hours, with a slight fall over the whole period.` },

  { key: 'hydroelectric-dam', type: 'Process', full: 10, source: wiki('Hydroelectric_dam.svg', 'CC BY 2.5'), credit: 'Picture: Tennessee Valley Authority / Tomia, Wikimedia Commons, CC BY 2.5',
    q: 'The diagram below shows how electricity is produced in a hydroelectric dam.',
    sample: `The diagram shows how the power of water is used to generate electricity in a hydroelectric dam.

Overall, water flows from a high level to a lower one, and its movement is turned into electrical energy on the way. The process begins in the reservoir and has two results: electricity, which is sent to consumers, and water, which continues its journey down the river.

On the left of the diagram, a large amount of water is stored in a reservoir behind the wall of the dam. The water enters the dam through an opening called the intake. It then runs down a sloping pipe, the penstock, and becomes faster because of the difference in height.

At the bottom of the penstock, the water reaches a turbine and makes it spin. The turbine is connected to a generator, which is located directly above it inside a building known as the powerhouse. When the turbine turns, the generator produces electricity.

The electricity leaves the powerhouse through long-distance power lines, which carry it to the places where it is needed. The water, meanwhile, is not used up. After passing the turbine, it flows out at the foot of the dam into the river.` }
];
