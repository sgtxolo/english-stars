/* Reading B1. R(id, nivel, icono, título, título ES, texto (un párrafo por línea), test, abiertas) */
window.READING = window.READING || [];
window.R = function(id, level, icon, title, es, text, mc, open){
  const split3 = (s) => { const p = s.split('|'); return [p[0], p[1], p.slice(2).join('|')]; };
  window.READING.push({id, level, icon, title, es, text:text.trim().split('\n'), mc:mc.map(s => s.split('|')), open:open.map(split3)});
};

R('r-101','B1','🐢','Saving baby turtles','Salvar tortugas',`
Every summer, volunteers on a Greek island get up before sunrise to look for turtle tracks in the sand. When they find a nest, they put a small cage around it so that dogs and people cannot damage the eggs.
About two months later, the baby turtles come out, usually at night. They find the sea by moving towards the brightest light. In nature this is the moon shining on the water, but hotel lamps can confuse them and make them walk the wrong way.
For this reason, the volunteers ask hotels to switch off outside lights near the beach. Most owners are happy to help because tourists love hearing about the turtles.`,[
'Why do volunteers put cages around nests?|To protect the eggs|To keep turtles as pets|To count tourists|Para que perros y personas no los dañen.',
'How do baby turtles find the sea?|By following the brightest light|By smelling the water|By following their mother|Van hacia la luz más brillante.',
'How do most hotel owners react?|They are happy to help|They refuse|They ask for money|"Happy to help".'],[
'Why are hotel lamps a problem?|They confuse the turtles and make them walk the wrong way.|confus|wrong',
'When do volunteers look for tracks?|Before sunrise in summer.|sunrise|early|morning|dawn'
]);

R('r-102','B1','🍫','A short history of chocolate','Historia del chocolate',`
Today we usually think of chocolate as a sweet snack, but for most of its history it was a bitter drink. People in Central America made it from cacao beans, water and spices such as chilli. The beans were so valuable that they were sometimes used as money.
When chocolate arrived in Europe in the sixteenth century, people began adding sugar. At first only rich families could afford it. Things changed in the nineteenth century, when new machines made it possible to produce solid bars cheaply.
Cacao trees only grow in hot, wet places, and many farmers earn very little. That is why some shoppers choose chocolate with a fair trade label.`,[
'What was chocolate like for most of its history?|A bitter drink|A sweet bar|A medicine in pills|"A bitter drink".',
'What were cacao beans sometimes used as?|Money|Decoration|Animal food|"Used as money".',
'What changed in the nineteenth century?|Machines made cheap bars possible|Sugar was discovered|Only rich people ate it|Nuevas máquinas.'],[
'What did people in Central America put in the drink?|Cacao beans, water and spices such as chilli.|cacao|cocoa ; chilli|chili|spice',
'Why do some shoppers choose fair trade chocolate?|Because many farmers earn very little.|farmer|earn|money|fair|paid'
]);

R('r-103','B1','🎒','My first day abroad','Primer día en el extranjero',`
Blog, 3 September
I survived my first day at school in Ireland! I was so nervous that I couldn't eat breakfast. My host sister, Aoife, walked with me and showed me where to catch the bus.
The strangest thing was the uniform. I have never worn a tie before, and it took me ten minutes to put it on.
Classes were not too difficult, except that the geography teacher spoke very quickly. A girl called Niamh noticed I was lost and let me copy her notes.
At lunch I sat with them and they asked lots of questions about Spain. They want to know if we really have dinner at ten o'clock. Tomorrow I'm going to try hockey. Wish me luck!`,[
'Why didn\'t the writer eat breakfast?|Because of nerves|There was no time|There was no food|"So nervous".',
'What was the strangest thing?|The uniform|The bus|The food|Especialmente la corbata.',
'Who helped with notes?|Niamh|Aoife|The teacher|"Niamh … let me copy her notes".'],[
'What was difficult about geography?|The teacher spoke very quickly.|quick|fast',
'What is the writer going to do tomorrow?|Try hockey.|hockey'
]);

R('r-104','B1','📻','The library of things','La biblioteca de objetos',`
How often do you use a tent? Or a drill? Many people buy things that spend most of the year in a cupboard. In some towns, there is now another option: a library of things.
Members pay a small fee each month and can borrow tools, camping equipment, musical instruments or party decorations. They book online, collect the item and bring it back a week later.
The system saves money and space, and fewer objects need to be made. Of course, there are rules. Items must be returned clean, and anyone who breaks something should say so, so that it can be repaired.
The most popular item in one library is, surprisingly, a machine for cleaning carpets.`,[
'What is a library of things?|A place to borrow objects|A shop selling old books|A repair workshop|Se piden prestados.',
'How long can members keep an item?|A week|A day|A month|"A week later".',
'What is the most popular item in one library?|A carpet cleaner|A tent|A drill|Última frase.'],[
'Give two advantages of the system.|It saves money and space, and fewer objects need to be made.|money ; space|fewer|environment|less',
'What should you do if you break something?|Say so, so that it can be repaired.|say|tell'
]);

R('r-105','B1','🐱','The station cat','El gato de la estación',`
Passengers at a small railway station in England have an unusual friend. Pepper, a black cat, arrived four years ago and never left.
He spends the mornings asleep on a bench next to the ticket office. In the afternoons he greets students coming home from school. The staff feed him and take him to the vet when necessary.
Pepper has become so famous that visitors travel just to take his photo. Last year the station sold calendars with his pictures and raised two thousand pounds for an animal charity.
There is only one problem. Some people give him food, and he has become rather fat. A notice now politely asks passengers not to feed him.`,[
'Where does Pepper sleep in the mornings?|On a bench by the ticket office|On a train|In the manager\'s house|"On a bench".',
'What did the station sell?|Calendars|Cat food|Toys|"Calendars with his pictures".',
'What is the problem?|He has become fat|He bites people|He gets on trains|La gente le da comida.'],[
'Who takes care of Pepper?|The station staff feed him and take him to the vet.|staff|worker|station',
'What was the money from the calendars used for?|It was given to an animal charity.|charity|animal'
]);

R('r-106','B1','🏃','Running club for beginners','Club de correr',`
DO YOU THINK YOU CAN'T RUN? COME AND PROVE YOURSELF WRONG!
Our beginners' group meets every Tuesday and Thursday at 6 p.m. outside the swimming pool. In the first week we walk for most of the time and run for just one minute at a time. After nine weeks, most members can run for half an hour without stopping.
The group is free for anyone aged twelve to eighteen. You don't need expensive clothes, but you do need comfortable running shoes and a bottle of water.
If it rains, we still meet. If there is a storm, we send a message to cancel.
To join, give your name to Coach Ali and bring a form signed by a parent.`,[
'Where does the group meet?|Outside the swimming pool|In the park|At the school gate|"Outside the swimming pool".',
'What happens if it rains?|They still meet|It is cancelled|They go swimming|"We still meet".',
'How much does it cost for a fifteen-year-old?|Nothing|Five pounds|The price of a uniform|Es gratis de 12 a 18.'],[
'What can most members do after nine weeks?|They can run for half an hour without stopping.|half an hour|30|thirty',
'What do you need to join?|To give your name to the coach and bring a form signed by a parent.|name|coach ; form'
]);

R('r-107','B1','🌧️','Where does our water go?','El agua en casa',`
Most of us turn on the tap without thinking about it. However, an average person in Europe uses more than a hundred litres of water at home every day.
Only a small part is for drinking and cooking. Much more goes down the shower and the toilet. A five-minute shower uses far less water than a full bath.
Small habits make a difference. Turn off the tap while you brush your teeth. Wait until the washing machine is full before you use it. A dripping tap should be repaired quickly, because it can waste thousands of litres in a year.
Some families collect rainwater in a barrel and use it for their plants.`,[
'How much water does an average European use at home daily?|More than 100 litres|Less than 10 litres|Exactly 50 litres|"More than a hundred".',
'Which uses less water?|A five-minute shower|A full bath|Both the same|La ducha corta.',
'When should you use the washing machine?|When it is full|At night|Every day|"Wait until … full".'],[
'Why should a dripping tap be repaired quickly?|Because it can waste thousands of litres in a year.|waste|litre|thousand',
'What do some families do with rainwater?|They collect it and use it for their plants.|plant|garden'
]);

R('r-108','B1','🎤','Interview: a young magician','Un joven mago',`
Dylan, 15, has been doing magic since an uncle gave him a box of tricks for his eighth birthday.
"I was terrible," he says, laughing. "I dropped cards everywhere." Instead of giving up, he started watching videos and practising in front of a mirror.
Now he performs at children's parties at weekends and is saving for a laptop. His favourite trick makes a coin appear inside an orange, but he refuses to explain how it works.
What does he enjoy most? "The faces. Adults try so hard to catch me, while small children just believe it."
Dylan doesn't plan to be a professional magician. He wants to study psychology, because he is interested in why our eyes can be fooled.`,[
'How did Dylan start?|With a present from an uncle|At a school club|By watching a show|Caja de trucos.',
'What is he saving for?|A laptop|A new box of tricks|A trip|"Saving for a laptop".',
'What does he want to study?|Psychology|Theatre|Mathematics|"Study psychology".'],[
'What did he do to improve?|He watched videos and practised in front of a mirror.|video ; mirror|practi',
'What difference does he notice between adults and small children?|Adults try to catch him but children just believe it.|adult|catch ; believe'
]);

R('r-109','B1','🗼','Lighthouse life','La vida en un faro',`
For hundreds of years, lighthouse keepers had one important job: to make sure the light never went out. Ships depended on it to avoid dangerous rocks.
Life in a lighthouse could be lonely. Keepers on small islands sometimes waited weeks for a boat to bring food and letters. During the night they took turns to watch the lamp and clean the glass.
Today most lighthouses work automatically, so nobody needs to live in them. Some have been turned into museums or small hotels, where guests can climb the stairs and enjoy the view.
One keeper's daughter remembered that she learned to read there, because there was nothing else to do on winter evenings.`,[
'What was the keeper\'s main job?|Keeping the light on|Catching fish|Repairing ships|"The light never went out".',
'Why could life be lonely?|Boats came only occasionally|There was no light|Children were not allowed|Semanas esperando un barco.',
'What happens to most lighthouses today?|They work automatically|They are destroyed|Keepers live in them|"Work automatically".'],[
'Name two new uses of some lighthouses.|Museums and small hotels.|museum ; hotel',
'Why did the keeper\'s daughter learn to read there?|Because there was nothing else to do on winter evenings.|nothing|bored|else'
]);

R('r-110','B1','🧑‍🍳','Cooking without waste','Cocinar sin desperdiciar',`
When Chef Rosa visits schools, she brings a bag of food that many people would throw away: brown bananas, old bread and soft tomatoes.
"These aren't rubbish," she tells the students. In one hour, the class turns the bananas into ice cream, the bread into crunchy squares for salad and the tomatoes into pasta sauce.
Rosa explains the difference between two labels. "Use by" means that food may not be safe after that date. "Best before" means it may not taste quite as good, but it is often still fine to eat.
Her students are asked to try one recipe at home. Many report that their parents were surprised, and a few say their little brothers asked for more.`,[
'What does Rosa bring to schools?|Food people often throw away|Expensive ingredients|Ready-made meals|Plátanos maduros, pan viejo…',
'What do they make with the bananas?|Ice cream|A cake|A sauce|"Into ice cream".',
'What does "best before" mean?|The food may be less tasty after that date|The food is dangerous after it|It must be frozen|Calidad, no seguridad.'],[
'What does "use by" mean?|The food may not be safe after that date.|safe|dangerous',
'What homework do students have?|To try one recipe at home.|recipe|cook ; home'
]);

R('r-111','B1','🚀','Life in space','Vivir en el espacio',`
Living on a space station is very different from living on Earth. Because everything floats, astronauts must attach their sleeping bags to a wall. Otherwise they would drift around while they slept.
Eating is also a challenge. Crumbs can get into machines, so soft flat bread is more useful than normal bread. Salt and pepper come in liquid form.
Without gravity, muscles and bones become weaker. To stay healthy, astronauts exercise for about two hours every day on special machines.
Water is precious. Nearly all of it is cleaned and used again, even the water in the air.
What do astronauts say they miss most? Many mention fresh food, rain and, of course, their families.`,[
'Why do astronauts attach their sleeping bags?|So they don\'t float around|To stay warm|To save space|Todo flota.',
'Why is normal bread a problem?|Crumbs can damage machines|It tastes bad|It is heavy|Las migas.',
'How long do they exercise daily?|About two hours|Ten minutes|Five hours|"About two hours".'],[
'What happens to the body without gravity?|Muscles and bones become weaker.|muscle|bone ; weak',
'Name two things astronauts miss.|Fresh food, rain and their families.|food|rain|famil'
]);

R('r-112','B1','🎻','The street orchestra','La orquesta reciclada',`
In a poor neighbourhood in Paraguay, where many families work at a huge rubbish dump, a music teacher wanted to give children something to do. The problem was that a violin cost more than some houses.
A local worker had an idea. Using oil cans, wooden spoons and old pipes, he began to build instruments. The first ones sounded strange, but they improved with practice.
The children's group, known as the Recycled Orchestra, has since played in many countries.
Members say that music has taught them discipline and given them confidence. Their story reminds us that talent can be found anywhere, even when money cannot.`,[
'What problem did the teacher have?|Instruments were too expensive|There were no children|Music was forbidden|Un violín costaba muchísimo.',
'What were the instruments made from?|Rubbish and old objects|New wood from shops|Plastic toys|Latas, cucharas, tubos.',
'What has the orchestra done?|Played in many countries|Closed down|Built houses|"Played in many countries".'],[
'Who made the first instruments?|A local worker.|worker|man',
'What have the members gained from music?|Discipline and confidence.|discipline|confidence'
]);
