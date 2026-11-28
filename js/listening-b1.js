/* Listening B1. L(id, nivel, icono, título, título ES, intro, 'Nombre:f,Nombre:m', diálogo, preguntas test, preguntas abiertas)
   Test: "pregunta|CORRECTA|mala|mala|explicación"   Abierta: "pregunta|modelo|idea|sinónimo ; idea2" */
window.LISTENING = window.LISTENING || [];
window.L = function(id, level, icon, title, es, intro, sp, script, mc, open){
  const speakers = {}; sp.split(',').forEach(s => { const [n,g] = s.split(':'); speakers[n.trim()] = g; });
  const lines = script.trim().split('\n').map(l => { const i = l.indexOf(':'); return [l.slice(0,i).trim(), l.slice(i+1).trim()]; });
  const split3 = (s) => { const p = s.split('|'); return [p[0], p[1], p.slice(2).join('|')]; };
  window.LISTENING.push({id, level, icon, title, es, intro, speakers, lines, mc:mc.map(s => s.split('|')), open:open.map(split3)});
};

L('l-101','B1','🍕','Ordering pizza','Pidiendo pizza','Listen to a phone call to a pizza restaurant.','Man:m,Ruby:f',`
Man: Good evening, Mario's Pizza. How can I help you?
Ruby: Hi, I'd like to order two large pizzas, please.
Man: Of course. Which ones would you like?
Ruby: One vegetable pizza and one with chicken, but without onions, because my brother hates them.
Man: No problem. Anything to drink? We have a free bottle of lemonade if you spend more than twenty pounds.
Ruby: Great, lemonade is fine. Can you deliver it to fourteen River Road?
Man: Sure. It'll take about forty minutes because it's very busy tonight.
Ruby: That's OK. Can I pay by card at the door?
Man: Yes, you can. The total is twenty-three pounds fifty.`,[
'Why does Ruby ask for no onions?|Her brother hates them|She is allergic to them|They cost extra|"My brother hates them".',
'How can they get a free drink?|By spending more than twenty pounds|By ordering three pizzas|By paying by card|"If you spend more than twenty pounds".',
'How long will the delivery take?|About forty minutes|About twenty minutes|About an hour|"About forty minutes".'],[
'Which two pizzas does Ruby order?|A vegetable pizza and a chicken pizza without onions.|vegetable ; chicken',
'Why is the delivery slow tonight?|Because the restaurant is very busy.|busy'
]);

L('l-102','B1','🚲','The broken bike','La bici rota','Listen to a boy talking to a bike mechanic.','Sam:m,Mechanic:f',`
Sam: Hello. There's something wrong with my bike. The back wheel makes a strange noise.
Mechanic: Let me have a look. Did you have an accident?
Sam: Not really. I hit a big stone on the way to school yesterday.
Mechanic: I see. The wheel is bent, and the brakes are also quite old.
Sam: How much will it cost to repair?
Mechanic: The wheel is fifteen pounds. New brakes are another twelve.
Sam: I only have twenty pounds. Could you just fix the wheel today?
Mechanic: I can, but don't wait too long to change the brakes. It isn't safe.
Sam: OK. I'll ask my dad for the money. When can I collect it?
Mechanic: Come back on Thursday afternoon.`,[
'What caused the problem?|Sam hit a stone|A car hit the bike|Someone took a wheel|"I hit a big stone".',
'What will the mechanic repair today?|Only the wheel|Only the brakes|The wheel and the brakes|Solo tiene 20 libras.',
'When can Sam collect the bike?|On Thursday afternoon|The same day|On Friday morning|"Come back on Thursday afternoon".'],[
'What advice does the mechanic give about the brakes?|Sam should change them soon because it is not safe.|soon|wait|safe|change',
'How is Sam going to get more money?|He is going to ask his dad.|dad|father|parent'
]);

L('l-103','B1','🏫','School announcement','Aviso del instituto','Listen to a head teacher making an announcement.','Mrs Cole:f',`
Mrs Cole: Good morning, students. I have three short announcements.
Mrs Cole: First, the library will be closed all next week because we are installing new computers. If you need to return a book, leave it at the school office.
Mrs Cole: Second, the photography competition is now open. The theme this year is water. You can send up to two photos, and the last day is the twelfth of May. The winner will get a camera.
Mrs Cole: Finally, somebody found a silver watch in the changing rooms on Monday. If it's yours, come to my office and describe it to me.
Mrs Cole: Have a good day.`,[
'Why will the library be closed?|New computers are being installed|It is being painted|The librarian is ill|"Installing new computers".',
'What is the theme of the competition?|Water|Sport|Animals|"The theme this year is water".',
'Where was the watch found?|In the changing rooms|In the library|In the office|"In the changing rooms".'],[
'What should students do if they need to return a book next week?|They should leave it at the school office.|office',
'How many photos can each student send and what is the prize?|They can send up to two photos and the prize is a camera.|two|2 ; camera'
]);

L('l-104','B1','🏕️','Summer camp','Campamento de verano','Listen to a girl asking about a summer camp.','Nina:f,Leader:m',`
Nina: Hi, I'm interested in the summer camp. Is it still possible to join?
Leader: Yes, we have a few places in July, but August is full.
Nina: July is fine. What activities do you offer?
Leader: Canoeing, climbing and cooking outdoors. You can also learn some first aid.
Nina: I've never tried canoeing. Do I need to be a good swimmer?
Leader: You need to be able to swim at least fifty metres.
Nina: I can do that. Where do we sleep?
Leader: In wooden cabins with six beds. You'll need to bring a sleeping bag and a torch.
Nina: And can I use my phone?
Leader: Only after dinner. We want people to make friends.`,[
'Which month has places?|July|August|June|"A few places in July, but August is full".',
'What must Nina be able to do for canoeing?|Swim at least fifty metres|Show a certificate|Have tried it before|"Swim at least fifty metres".',
'When can campers use their phones?|After dinner|Never|In the morning|"Only after dinner".'],[
'What two things does Nina need to bring?|A sleeping bag and a torch.|sleeping bag ; torch|flashlight',
'Why does the camp limit the use of phones?|Because they want people to make friends.|friend'
]);

L('l-105','B1','🎸','The first concert','El primer concierto','Listen to a boy telling a friend about a concert.','Ivy:f,Marcus:m',`
Ivy: Marcus, how was the concert on Saturday?
Marcus: It was fantastic, although we almost missed it.
Ivy: Why? What happened?
Marcus: My sister forgot the tickets at home, so we had to go back. Luckily, the band started thirty minutes late.
Ivy: You were lucky! Where were your seats?
Marcus: Near the back, but there were huge screens, so we could see everything.
Ivy: Did they play the new songs?
Marcus: A few. What I liked most was when the singer asked a girl from the audience to sing with him.
Ivy: Wow. Would you go again?
Marcus: Definitely, but next time I'll keep the tickets on my phone.`,[
'Why did they nearly miss the concert?|They had to go back for the tickets|The bus was late|Marcus was ill|La hermana olvidó las entradas.',
'Where did they sit?|Near the back|In the front row|Next to the band|"Near the back".',
'What did Marcus like most?|A girl from the audience sang|The new songs|The screens|"What I liked most was when…".'],[
'Why were they lucky?|Because the band started thirty minutes late.|late|thirty|30',
'What will Marcus do differently next time?|He will keep the tickets on his phone.|phone|mobile'
]);

L('l-106','B1','🐕','Looking after a dog','Cuidar a un perro','Listen to a neighbour giving instructions.','Mr Reed:m,Zoe:f',`
Mr Reed: Thanks for looking after Biscuit this weekend, Zoe.
Zoe: No problem. When should I feed him?
Mr Reed: Twice a day, at eight in the morning and six in the evening. His food is in the cupboard under the sink.
Zoe: And how often does he need a walk?
Mr Reed: Take him out in the morning and again before bed. Avoid the main road, because he's scared of lorries.
Zoe: Can he play with other dogs?
Mr Reed: Yes, but don't let him off the lead. He never comes back when I call him.
Zoe: Is there anything else?
Mr Reed: Please water the plants on Sunday. I'll leave the key with your mum.`,[
'How often should Zoe feed the dog?|Twice a day|Once a day|Three times a day|"Twice a day".',
'Why should she avoid the main road?|The dog is scared of lorries|It is too noisy at night|There are other dogs|"He\'s scared of lorries".',
'Who will have the key?|Zoe\'s mum|Zoe\'s dad|A neighbour|"I\'ll leave the key with your mum".'],[
'Where is the dog food?|It is in the cupboard under the sink.|cupboard|sink',
'Why mustn\'t Zoe let the dog off the lead?|Because he never comes back when he is called.|come back|comes back|return|run'
]);

L('l-107','B1','🧁','Baking club','Club de repostería','Listen to a student talking about her club.','Amy:f',`
Amy: Hi, everyone. My name's Amy, and I want to tell you about the baking club.
Amy: We meet every Wednesday at lunchtime in room twelve. We started last September with only four members, and now there are nearly twenty of us.
Amy: You don't have to know how to cook. When I joined, I couldn't even break an egg properly.
Amy: Each week we try a different recipe. So far, the most popular one has been banana bread.
Amy: It costs one pound per session to pay for the ingredients.
Amy: At the end of term, we sell our cakes and give the money to a children's hospital.
Amy: If you want to come, bring a box to take your food home.`,[
'When does the club meet?|Wednesday lunchtime|Wednesday after school|Friday lunchtime|"Every Wednesday at lunchtime".',
'What has been the most popular recipe?|Banana bread|Chocolate cake|Biscuits|"Banana bread".',
'What is the one pound for?|The ingredients|The hospital|A box|"To pay for the ingredients".'],[
'How has the number of members changed?|It started with four members and now there are nearly twenty.|four|4 ; twenty|20',
'What happens with the money from the cake sale?|It is given to a children\'s hospital.|hospital'
]);

L('l-108','B1','🚆','At the station','En la estación','Listen to a conversation at a ticket office.','Girl:f,Clerk:m',`
Girl: Hello. What time is the next train to Brighton?
Clerk: There's one at ten fifteen, but it stops at every station. The fast one leaves at ten forty.
Girl: Which one arrives first?
Clerk: The fast one, by about ten minutes.
Girl: I'll take that one. How much is a return ticket for a fifteen-year-old?
Clerk: It's nine pounds, but it's cheaper if you have a young person's card.
Girl: I haven't got one. Which platform is it?
Clerk: Usually platform two, but today it's leaving from platform five because of repair work.
Girl: Thank you.
Clerk: And keep your ticket. You'll need it to get out of the station.`,[
'Which train does the girl choose?|The ten forty|The ten fifteen|The ten fifty|Elige el rápido.',
'How much is her ticket?|9 pounds|5 pounds|15 pounds|"It\'s nine pounds".',
'Which platform does the train leave from today?|Platform 5|Platform 2|Platform 10|Cambiado por obras.'],[
'Why does the girl prefer that train?|Because it arrives first even though it leaves later.|first|faster|fast|earlier|quick',
'Why must she keep her ticket?|She will need it to get out of the station.|get out|leave|exit'
]);

L('l-109','B1','🏐','Joining the team','Entrar en el equipo','Listen to a coach talking to a new player.','Coach:f,Eric:m',`
Coach: So, Eric, you want to join the volleyball team. Have you played before?
Eric: A little, on the beach with my cousins, but never in a real team.
Coach: That's fine. We train on Mondays and Fridays from five to half past six.
Eric: I've got maths classes on Mondays until quarter past five.
Coach: You can arrive late on Mondays, but please let me know.
Eric: Do I need to buy a uniform?
Coach: Not yet. Just wear a T-shirt, shorts and indoor shoes. The club lends shirts for matches.
Eric: When is the first match?
Coach: In three weeks, against Hill Park School. Don't worry, everyone gets a chance to play.`,[
'Where has Eric played volleyball?|On the beach|In a school team|In a club|"On the beach with my cousins".',
'What problem does Eric have on Mondays?|He has maths classes|He has football|He has no transport|Clases hasta las 5:15.',
'When is the first match?|In three weeks|Next week|In three days|"In three weeks".'],[
'What does Eric need to wear for training?|A T-shirt, shorts and indoor shoes.|shirt ; shorts ; shoes|trainers',
'What does the coach promise about matches?|Everyone will get a chance to play.|everyone|everybody|chance|play'
]);

L('l-110','B1','📦','The wrong parcel','El paquete equivocado','Listen to a voice message.','Ethan:m',`
Ethan: Hi, Mum, it's me. Something funny has happened.
Ethan: A parcel arrived this morning with our address on it, but it isn't for us. I opened it before I read the name. Sorry!
Ethan: Inside there's a pair of green boots and a birthday card.
Ethan: The name on the label is Mrs Dawson. I think she's the woman who moved into number thirty last month.
Ethan: I'm going to take it to her after football practice. I'll explain what happened and apologise.
Ethan: Also, your headphones haven't arrived yet. The website says they'll be here tomorrow before one o'clock, so somebody needs to be at home.
Ethan: I can't, because I've got an exam. See you tonight.`,[
'What is inside the parcel?|Boots and a card|Headphones|A football|"Green boots and a birthday card".',
'Who is Mrs Dawson probably?|A new neighbour|Ethan\'s teacher|A friend of Mum\'s|Se mudó al número 30.',
'Why can\'t Ethan be at home tomorrow?|He has an exam|He has football|He is going on a trip|"I\'ve got an exam".'],[
'What mistake did Ethan make?|He opened the parcel before reading the name.|open',
'When will the headphones arrive?|Tomorrow before one o\'clock.|tomorrow ; one|1|13'
]);

L('l-111','B1','🎨','An art workshop','Un taller de arte','Listen to a radio advertisement.','Announcer:f',`
Announcer: Are you between twelve and seventeen and love drawing? Then come to the Summer Art Workshop at the City Museum.
Announcer: The course runs from the third to the seventh of August, every morning from ten until one.
Announcer: A professional illustrator will teach you how to create comic characters and tell a story with pictures.
Announcer: The price is forty-five pounds, including all materials. If you sign up with a friend, you both get five pounds off.
Announcer: Please bring a snack, because the museum café doesn't open until midday.
Announcer: On the last day, there will be an exhibition for your families.
Announcer: To book, visit the museum website before the twentieth of July. Places are limited to fifteen people.`,[
'What will students learn to create?|Comic characters|Sculptures|Photographs|"Create comic characters".',
'How can you pay less?|By signing up with a friend|By booking in August|By bringing materials|5 libras de descuento cada uno.',
'How many places are there?|15|45|20|"Limited to fifteen people".'],[
'Why should students bring a snack?|Because the museum café does not open until midday.|cafe|café|midday|open',
'What happens on the last day?|There is an exhibition for their families.|exhibition ; famil|parent'
]);

L('l-112','B1','🧳','Packing for a trip','Haciendo la maleta','Listen to a father and daughter.','Dad:m,Lola:f',`
Dad: Lola, have you finished packing? We're leaving at six tomorrow.
Lola: Nearly. I can't close my suitcase.
Dad: What have you put in it? We're only going for four days.
Lola: Three pairs of shoes, my hairdryer and some books.
Dad: The hotel has a hairdryer, so leave that here. And do you really need three pairs of shoes?
Lola: I need trainers for walking and sandals for the beach.
Dad: Fine, take those two. Have you packed your swimming costume?
Lola: Oh! I forgot. It's still in the washing machine.
Dad: Then hang it outside now, so it dries tonight. And charge your camera.`,[
'How long is the trip?|Four days|Six days|Three days|"Only going for four days".',
'Why doesn\'t Lola need her hairdryer?|The hotel has one|It is broken|Dad is taking one|"The hotel has a hairdryer".',
'Where is her swimming costume?|In the washing machine|In the suitcase|At the beach|"Still in the washing machine".'],[
'Which two pairs of shoes is Lola going to take and why?|Trainers for walking and sandals for the beach.|trainers ; sandals',
'What two things does Dad tell her to do at the end?|To hang the swimming costume outside and charge her camera.|hang|dry ; camera|charge'
]);
