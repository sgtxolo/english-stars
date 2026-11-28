/* Preguntas adicionales B1: cada listening queda con 10 tipo test y 5 escritas. */
window.X = function(id, mc, open){
  const item = window.LISTENING.find(x => x.id === id);
  const split3 = (s) => { const p = s.split('|'); return [p[0], p[1], p.slice(2).join('|')]; };
  item.mc.push(...mc.map(s => s.split('|')));
  item.open.push(...open.map(split3));
};

X('l-b1',[
'How long did Hannah spend without her phone?|A whole week|A weekend|A whole month|"A whole week".',
'How many students accepted the challenge?|Five|Fifteen|Only one|"Only five of us".',
'How did Hannah feel on the first day?|Terrible|Relaxed|Proud|"Honestly, terrible".',
'What time did she fall asleep that week?|By half past ten|At midnight|At nine|"Asleep by half past ten".',
'When had she started the novel?|In the summer|That week|At Christmas|"Started in the summer".',
'Where does she leave her phone at night now?|In the kitchen|In her pocket|Under her pillow|"In the kitchen".'],[
'What did Hannah think would be the hardest thing, and was she right?|She thought it would be missing social media, but she was wrong.|social media|networks ; wrong|not|no |but|wasn',
'What did Hannah normally do in bed before the experiment?|She watched videos on her phone until midnight.|video'
]);

X('l-b2',[
'Which year is Daniel in?|Year eleven|Year nine|Year thirteen|"From year eleven".',
'When was the area behind the gym abandoned?|Two years ago|Ten years ago|Last month|"Two years ago".',
'Who did the students ask for permission?|The head teacher|A neighbour|Their parents|"Asked the head teacher".',
'What did Mrs Patel use to be?|A farmer|A teacher|A cook|"Used to be a farmer".',
'When does Mrs Patel come?|Every Monday|Every Friday|Once a month|"Every Monday".',
'What do you need to bring to join?|A pair of gloves|Seeds|Money|"Bring a pair of gloves".'],[
'What mistake did the students make at the beginning?|They planted tomatoes in January and they died because of the cold.|tomato ; january|cold|winter|die',
'Name three things the garden produces now.|Lettuces, carrots, strawberries and herbs.|lettuce|carrot|strawberr|herb'
]);

X('l-b3',[
'How many films are on this evening?|Three|Two|Five|"Three films".',
'How long does The Last Lighthouse last?|Nearly three hours|Ninety minutes|Two hours|"Nearly three hours".',
'What kind of film is Robot Summer?|A cartoon|A documentary|A horror film|"That\'s a cartoon!".',
'What is the documentary about?|Climbers in the Himalayas|Robots|Lighthouses|"Climbers in the Himalayas".',
'What time does the film they choose start?|6:20|5:30|9:00|"It starts at six twenty".',
'How long does it take to walk to the cinema?|Twenty-five minutes|Five minutes|An hour|"Only takes twenty-five minutes".'],[
'Which film do they finally choose?|Robot Summer.|robot summer|robot|cartoon',
'Why doesn\'t Grace want to watch the documentary?|Because heights make her feel ill.|height'
]);

X('l-b4',[
'How old is Aisha now?|Sixteen|Fifteen|Eighteen|"You\'re sixteen".',
'When does Aisha go to the shelter?|On Saturdays|On Sundays|Every evening|"Your Saturdays".',
'What were her parents doing when she asked to help?|Filling in forms|Feeding a dog|Cleaning cages|"Filling in the forms".',
'Which dogs does she take for a walk?|The older ones|The puppies|The smallest ones|"The older dogs".',
'Which subjects does she need good marks in?|Biology and chemistry|Maths and art|Design and English|"Biology and chemistry".',
'When does the shelter especially need donations?|In winter|In summer|In spring|"Especially in winter".'],[
'What do people imagine Aisha does, and what does she really do most of the morning?|People think she plays with puppies, but she spends most of the morning cleaning.|pupp|play ; clean',
'What did she want to study before, and what does she want to be now?|She wanted to study design, but now she wants to be a vet.|design ; vet'
]);

X('l-b5',[
'Where did Alba go on her exchange trip?|Dublin|London|Edinburgh|"Your exchange trip to Dublin".',
'How long was the flight delayed?|Four hours|One hour|A whole day|"Delayed by four hours".',
'When did they arrive?|After midnight|In the morning|At dinner time|"Until after midnight".',
'What had the mother made for Alba?|Soup|A cake|An omelette|"Had even made soup".',
'On which day did things start to get easier?|The third day|The first day|The last day|"On the third day".',
'What did the family ask Alba for after dinner?|The recipe|More food|Her phone number|"They asked for the recipe".'],[
'What was the host mother\'s name and how did she help on the first night?|Her name was Siobhan and she had made soup for Alba.|siobhan|shiv|soup',
'Why did Alba find it hard to understand at first?|Because the family spoke very fast.|fast|quick'
]);

X('l-101',[
'What is the name of the restaurant?|Mario\'s Pizza|Maria\'s Pizza|River Pizza|"Mario\'s Pizza".',
'How many pizzas does Ruby order?|Two|One|Three|"Two large pizzas".',
'What size are the pizzas?|Large|Medium|Small|"Two large pizzas".',
'What drink will they get?|Lemonade|Orange juice|Water|"A free bottle of lemonade".',
'What is the house number?|14|40|4|"Fourteen River Road".',
'How does Ruby want to pay?|By card|In cash|Online|"Pay by card at the door".',
'What is the total price?|23.50 pounds|20.50 pounds|33 pounds|"Twenty-three pounds fifty".'],[
'What address does Ruby give?|Fourteen River Road.|14|fourteen ; river',
'How much does the order cost and where will she pay?|It costs twenty-three pounds fifty and she will pay by card at the door.|23|twenty-three|twenty three ; door|card|home',
'What does the man offer if you spend more than twenty pounds?|A free bottle of lemonade.|lemonade'
]);

X('l-102',[
'Where is the strange noise coming from?|The back wheel|The front wheel|The chain|"The back wheel".',
'When did Sam hit the stone?|Yesterday|This morning|Last week|"Yesterday".',
'Where was Sam going when it happened?|To school|To the park|Home|"On the way to school".',
'What else is wrong, apart from the wheel?|The brakes are old|The seat is broken|A light is missing|"The brakes are also quite old".',
'How much is the wheel repair?|15 pounds|12 pounds|20 pounds|"The wheel is fifteen pounds".',
'How much do new brakes cost?|12 pounds|15 pounds|27 pounds|"Another twelve".',
'How much money does Sam have?|20 pounds|27 pounds|15 pounds|"I only have twenty pounds".'],[
'What is wrong with the bike?|The wheel is bent and the brakes are old.|wheel ; brake',
'How did the accident with the bike happen?|Sam hit a big stone on the way to school.|stone|rock',
'How much would it cost to repair everything?|Twenty-seven pounds: fifteen for the wheel and twelve for the brakes.|27|twenty-seven|twenty seven|15|fifteen'
]);

X('l-103',[
'How many announcements are there?|Three|Two|Four|"Three short announcements".',
'How long will the library be closed?|All next week|One day|A month|"All next week".',
'Where can students return books?|At the school office|At the changing rooms|In a box outside|"At the school office".',
'How many photos can each student send?|Up to two|Only one|Up to five|"Up to two photos".',
'What is the last day for the competition?|12 May|20 May|12 March|"The twelfth of May".',
'What will the winner get?|A camera|A watch|A computer|"The winner will get a camera".',
'When was the watch found?|On Monday|On Friday|Last month|"On Monday".'],[
'What was found and what colour is it?|A silver watch.|silver ; watch',
'What must the owner do to get it back?|Go to the office and describe it.|office|describ',
'When is the last day to send photos?|The twelfth of May.|12|twelfth|twelve ; may'
]);

X('l-104',[
'Which month is already full?|August|July|September|"August is full".',
'Which of these is a camp activity?|Climbing|Horse riding|Skiing|"Canoeing, climbing and cooking".',
'Where do campers cook?|Outdoors|In a restaurant|In their cabins|"Cooking outdoors".',
'What else can campers learn?|First aid|A language|Photography|"Some first aid".',
'Has Nina tried canoeing before?|No, never|Yes, once|Yes, many times|"I\'ve never tried canoeing".',
'What are the cabins made of?|Wood|Stone|Cloth|"Wooden cabins".',
'How many beds are there in each cabin?|Six|Four|Ten|"With six beds".'],[
'Name two activities offered at the camp.|Canoeing, climbing, cooking outdoors and first aid.|canoe|climb|cook|first aid',
'Where do the campers sleep?|In wooden cabins with six beds.|cabin',
'How far must campers be able to swim?|At least fifty metres.|50|fifty'
]);

X('l-105',[
'When was the concert?|On Saturday|On Friday|On Sunday|"The concert on Saturday".',
'Who forgot the tickets?|Marcus\'s sister|Marcus|His father|"My sister forgot".',
'Where were the tickets?|At home|In the car|On a phone|"At home".',
'How late did the band start?|30 minutes|10 minutes|An hour|"Thirty minutes late".',
'What helped them to see everything?|Huge screens|Binoculars|Front seats|"Huge screens".',
'Did the band play the new songs?|Only a few|All of them|None|"A few".',
'Would Marcus go again?|Definitely|Probably not|Never|"Definitely".'],[
'How did Marcus feel about the concert?|He thought it was fantastic.|fantastic|great|amazing|good|love|like',
'Why could they see everything from the back?|Because there were huge screens.|screen',
'What did the singer do that Marcus liked most?|The singer asked a girl from the audience to sing with him.|girl|someone|audience|fan ; sing'
]);

X('l-106',[
'What is the dog\'s name?|Biscuit|Cookie|Sandy|"Looking after Biscuit".',
'When is the morning meal?|At eight|At six|At ten|"Eight in the morning".',
'When is the evening meal?|At six|At eight|At nine|"Six in the evening".',
'What is the dog afraid of?|Lorries|Other dogs|Water|"Scared of lorries".',
'Can Biscuit play with other dogs?|Yes, but on the lead|No, never|Yes, running free|"Don\'t let him off the lead".',
'What else must Zoe do?|Water the plants|Feed a cat|Collect the post|"Water the plants".',
'When should she water the plants?|On Sunday|On Saturday|On Monday|"On Sunday".'],[
'At what times should Zoe feed Biscuit?|At eight in the morning and six in the evening.|8|eight ; 6|six',
'When should Zoe take the dog for a walk?|In the morning and again before bed.|morning ; bed|night|evening',
'What other job does Mr Reed ask her to do?|To water the plants on Sunday.|plant'
]);

X('l-107',[
'Where does the club meet?|In room twelve|In the kitchen|In the library|"In room twelve".',
'When did the club start?|Last September|Last January|Two years ago|"Last September".',
'How many members did it have at first?|Four|Twelve|Twenty|"Only four members".',
'Do you need to know how to cook?|No|Yes|Only a little|"You don\'t have to know".',
'What couldn\'t Amy do when she joined?|Break an egg properly|Use the oven|Read a recipe|"Couldn\'t even break an egg".',
'Who receives the money from the cake sale?|A children\'s hospital|The school|An animal shelter|"A children\'s hospital".',
'What should you bring?|A box|An apron|Eggs|"Bring a box".'],[
'When and where does the baking club meet?|Every Wednesday at lunchtime in room twelve.|wednesday ; 12|twelve|lunch',
'Why should new members not worry if they can\'t cook?|Because you do not need to know; Amy couldn\'t even break an egg when she joined.|need|have to|egg|learn',
'Why do members need a box?|To take their food home.|home|food|cake'
]);

X('l-108',[
'Where does the girl want to go?|Brighton|Bristol|London|"The next train to Brighton".',
'What is special about the 10:15 train?|It stops at every station|It is the fastest|It is cancelled|"It stops at every station".',
'How much earlier does the fast train arrive?|About ten minutes|About an hour|About two minutes|"By about ten minutes".',
'What kind of ticket does she buy?|A return|A single|A monthly pass|"A return ticket".',
'How old is the traveller on the ticket?|Fifteen|Thirteen|Eighteen|"A fifteen-year-old".',
'What would make the ticket cheaper?|A young person\'s card|Paying by card|Travelling at night|"If you have a young person\'s card".',
'Why has the platform changed?|Repair work|Bad weather|A late driver|"Because of repair work".'],[
'What are the times of the two trains?|Ten fifteen and ten forty.|10:15|10.15|fifteen ; 10:40|10.40|forty',
'How much does the ticket cost and does she have a discount card?|It costs nine pounds and she does not have the card.|9|nine ; no|not|haven|doesn',
'Which platform does the train usually leave from, and which today?|Usually platform two, but today platform five.|2|two ; 5|five'
]);

X('l-109',[
'Which sport does Eric want to play?|Volleyball|Basketball|Football|"The volleyball team".',
'Who has he played with?|His cousins|His classmates|His brother|"With my cousins".',
'Which days are the training sessions?|Mondays and Fridays|Tuesdays and Thursdays|Saturdays|"Mondays and Fridays".',
'What time does training start?|Five o\'clock|Half past six|Quarter past five|"From five to half past six".',
'Does Eric need to buy a uniform now?|No, not yet|Yes, before Monday|Yes, for training|"Not yet".',
'Who provides the match shirts?|The club|Eric\'s parents|The school shop|"The club lends shirts".',
'Which school will they play first?|Hill Park School|River School|City Park School|"Against Hill Park School".'],[
'When does the team train?|On Mondays and Fridays from five to half past six.|monday ; friday',
'What must Eric do if he arrives late on Monday?|He must let the coach know.|know|tell|coach|inform',
'Who is the first match against and when is it?|Against Hill Park School in three weeks.|hill park|hill ; three|3'
]);

X('l-110',[
'Who is Ethan leaving a message for?|His mum|His dad|His neighbour|"Hi, Mum".',
'When did the parcel arrive?|This morning|Yesterday|Last night|"This morning".',
'What was correct on the parcel?|The address|The name|The date|"With our address on it".',
'What colour are the boots?|Green|Black|Brown|"Green boots".',
'What is Mrs Dawson\'s house number?|30|13|3|"Number thirty".',
'When will Ethan take her the parcel?|After football practice|Before school|Tomorrow|"After football practice".',
'What is Mum waiting for?|Headphones|Boots|A card|"Your headphones".'],[
'What two things were inside the parcel?|A pair of boots and a birthday card.|boot ; card',
'What is Ethan going to do after football practice?|He is going to take the parcel to Mrs Dawson, explain and apologise.|take|give|parcel|dawson ; ',
'Why does someone need to be at home tomorrow?|Because the headphones will be delivered before one o\'clock.|headphone'
]);

X('l-111',[
'Who is the workshop for?|People aged 12 to 17|Adults only|Children under 10|"Between twelve and seventeen".',
'Where is it held?|At the City Museum|At a school|At a library|"At the City Museum".',
'On which date does it start?|3 August|7 August|20 July|"From the third to the seventh".',
'What time does each class finish?|One o\'clock|Ten o\'clock|Midday|"From ten until one".',
'Who teaches the course?|An illustrator|A photographer|A museum guard|"A professional illustrator".',
'How much does it cost?|45 pounds|15 pounds|54 pounds|"Forty-five pounds".',
'What is the deadline to book?|20 July|3 August|7 August|"Before the twentieth of July".'],[
'What are the dates and times of the course?|From the third to the seventh of August, from ten until one.|august ; 10|ten',
'What is included in the price?|All the materials.|material',
'How can you book a place?|On the museum website.|website|online|web|internet'
]);

X('l-112',[
'What time are they leaving tomorrow?|At six|At four|At eight|"Leaving at six".',
'What problem does Lola have?|She can\'t close her suitcase|She can\'t find her passport|Her camera is broken|"I can\'t close my suitcase".',
'How many pairs of shoes did she pack first?|Three|Two|Four|"Three pairs of shoes".',
'Apart from shoes and the hairdryer, what has she packed?|Books|Towels|Games|"And some books".',
'What are the sandals for?|The beach|Walking in the city|A party|"Sandals for the beach".',
'When will the swimming costume dry?|Tonight|At the hotel|On the journey|"So it dries tonight".',
'What does Lola need to charge?|Her camera|Her tablet|Her torch|"Charge your camera".'],[
'What had Lola put in her suitcase at first?|Three pairs of shoes, a hairdryer and some books.|shoe ; hairdryer|hair dryer|book',
'Why should Lola leave the hairdryer at home?|Because the hotel has one.|hotel',
'What has Lola forgotten and where is it?|Her swimming costume, which is in the washing machine.|swim|costume ; wash'
]);
