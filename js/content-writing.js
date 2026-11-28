/* Writing: temas, trucos y enlaces oficiales */
(function(){
const phrases = {
 email:['Hi Alex,','Thanks for your email.','It was great to hear from you.','Guess what!','Why don\'t we…?','I\'d love to…','Write back soon.','See you soon,'],
 story:['One day…','At first…','Suddenly…','Meanwhile…','A few minutes later…','Luckily / Unfortunately…','In the end…','I had never felt so…'],
 article:['Have you ever…?','In my opinion…','First of all…','What is more…','For example…','However…','To sum up…','What do you think?'],
 essay:['Nowadays…','I strongly believe that…','On the one hand…','On the other hand…','Furthermore…','Nevertheless…','As a result…','In conclusion…'],
 review:['I recently watched / read…','It is set in…','The main character…','What I enjoyed most was…','The only drawback is…','I would definitely recommend it to…'],
 report:['The aim of this report is to…','At present…','Many students feel that…','It would be a good idea to…','I would suggest…','To conclude…'],
 formal:['Dear Sir or Madam,','I am writing to…','I would be grateful if…','Could you tell me…?','I look forward to hearing from you.','Yours faithfully,']
};
const KIND = {Email:'email', Story:'story', Article:'article', Essay:'essay', Review:'review', Report:'report', 'Formal email':'formal'};
const LEN = {'B1':[90,120], 'B1+':[120,160], 'B2':[140,190]};
const ICON = {Email:'✉️', Story:'📖', Article:'📰', Essay:'⚖️', Review:'⭐', Report:'📋', 'Formal email':'💼'};
/* Crea una tarea completa a partir de sus datos esenciales */
window.makeWriting = (id, level, type, title, es, task, points, icon) => ({id, level, type, title, es, task,
  points:Array.isArray(points) ? points : points.split(';').map(s => s.trim()), icon:icon || ICON[type],
  min:LEN[level][0], max:LEN[level][1], phrases:phrases[KIND[type]]});
const list = [];
const W = (id, level, type, title, es, task, points) => list.push(window.makeWriting(id, level, type, title, es, task, points));

/* ---------- B1 ---------- */
W('w-b1','B1','Email','Plans for the holidays','Planes de vacaciones','Your English friend Sam writes: "I might visit you this summer! When is the best time to come? What could we do? Do you prefer the beach or the mountains?" Reply to Sam.','Say you are happy about the visit; Suggest the best time and explain why; Suggest activities; Say whether you prefer beach or mountains');
W('w-b2','B1','Story','The message','El mensaje','Your teacher has asked you to write a story. It must begin with: "Lucy looked at her phone and could not believe what she saw."','Start with the sentence given; Use past simple and past continuous; Include a surprise; Give the story a clear ending');
W('w-b3','B1','Article','Is social media good for us?','Las redes sociales','Write an article for an international teenage magazine about social media.','How much do you use it?; One advantage; One disadvantage; Your opinion and a question for readers');
W('w-b4','B1','Essay','Saving the planet','Cuidar el planeta','What can teenagers do to help the environment? Write your opinion.','Introduce the problem; At least two ideas with examples; One difficulty; A conclusion');
W('w-b5','B1','Essay','School uniforms','Uniformes en el cole','"All students should wear a uniform." Do you agree?','Arguments for; Arguments against; Your opinion with a reason; Use linking words');
W('w-b6','B1','Article','Someone I admire','Alguien a quien admiro','Write about a person you admire.','Who is the person?; What has this person done?; What is this person like?; What have you learned?');
W('w-b7','B1','Review','A film, series or game','Reseña','Write a review of a film, series, book or video game.','What it is about without telling the ending; What you liked; What you did not like; Who you recommend it to');
W('w-b8','B1','Email','Asking for advice','Pedir consejo','Your friend Chris has just moved to a new school and feels lonely. Write an email with your advice.','Show that you understand; Give two or three pieces of advice; Tell about a similar experience; Cheer Chris up');
W('w-101','B1','Email','A new hobby','Un nuevo hobby','Your friend Jamie wants to know about a hobby you have started. Reply.','What the hobby is; When you started; Why you like it; Invite Jamie to try it');
W('w-102','B1','Story','The lost key','La llave perdida','Write a story that begins: "When Tom got home, he realised the key was not in his pocket."','Start with the sentence given; Say where he looked; Include another character; Explain how it ended');
W('w-103','B1','Article','My town for teenagers','Mi ciudad','A website wants articles about towns. Is yours a good place for teenagers?','What there is to do; The best thing; What is missing; Would you recommend it?');
W('w-104','B1','Email','Can you help me?','Ayuda con un proyecto','Your friend Robin has a school project about Spain and asks about food and festivals. Reply.','Describe a typical dish; Describe a festival; Say which you prefer and why; Offer to send photos');
W('w-105','B1','Story','A rainy day','Un día de lluvia','Write a story called "The best rainy day".','Where you were; Why you could not go out; What you did; Why it became special');
W('w-106','B1','Review','A place to eat','Reseña de un restaurante','Write a review of a café or restaurant you know.','Where it is; The food; The atmosphere and prices; Your recommendation');
W('w-107','B1','Essay','Homework','Los deberes','"Students get too much homework." What do you think?','Your general opinion; One reason with an example; The opposite view; Conclusion');
W('w-108','B1','Article','A healthy life','Vida sana','Write an article with advice for teenagers on keeping healthy.','Food; Exercise; Sleep; A question or final tip for readers');
W('w-109','B1','Email','Sorry I missed it','Una disculpa','You missed your friend Taylor\'s party. Write to apologise.','Say sorry; Explain what happened; Ask about the party; Suggest meeting');

/* ---------- B1+ ---------- */
W('w-201','B1+','Email','A weekend job','Trabajo de fin de semana','Your friend Morgan has been offered a weekend job and asks if it is a good idea. Reply.','React to the news; One advantage; One possible problem; Give your advice');
W('w-202','B1+','Story','The wrong bus','El autobús equivocado','Write a story that begins: "It was only after twenty minutes that I realised I was on the wrong bus."','Start with the sentence given; Use past perfect at least twice; Include dialogue; A satisfying ending');
W('w-203','B1+','Article','Life without the internet','Un mundo sin internet','Write an article imagining a week without the internet.','What would be hardest; What would improve; An example from your life; Ask readers what they think');
W('w-204','B1+','Essay','Learning online','Estudiar online','"Online lessons are as good as lessons at school." Discuss.','Introduction; Advantages; Disadvantages; Your conclusion');
W('w-205','B1+','Review','A series worth watching','Una serie','Review a series for your school website.','Plot without spoilers; Characters; A weak point; Rating and recommendation');
W('w-206','B1+','Email','Host family','Tu familia de acogida','Next month you will stay with a family in Dublin. Write to introduce yourself.','Introduce yourself; Your routines and food; Ask two questions; Thank them');
W('w-207','B1+','Story','The photograph','La fotografía','Write a story about finding an old photograph.','How you found it; Who is in it; What you discovered; How you felt');
W('w-208','B1+','Article','The joy of sport','El deporte','Is it more important to win or to enjoy sport? Write an article.','An attention-grabbing opening; Your view; A personal example; Final message');
W('w-209','B1+','Essay','Pets at home','Mascotas','"Every child should grow up with a pet." Do you agree?','Benefits; Responsibilities; An opposing argument; Your opinion');
W('w-210','B1+','Email','Planning a surprise','Preparar una sorpresa','Your cousin asks for help organising a surprise for your grandparents.','Show enthusiasm; Suggest an idea; Explain how to organise it; Say what you will do');
W('w-211','B1+','Story','Lights out','Se fue la luz','Write a story that ends: "...and that was the best night without electricity ever."','Set the scene; What went wrong; What people did; End with the sentence given');
W('w-212','B1+','Article','A skill everyone should learn','Una habilidad útil','Which skill should every teenager learn? Write an article.','Name the skill; Why it matters; How to learn it; Encourage readers');
W('w-213','B1+','Review','An app you use','Reseña de una app','Review an app you use for studying or free time.','What it does; What works well; What could be better; Who it is for');
W('w-214','B1+','Essay','City or countryside','Ciudad o campo','Is it better to grow up in a city or in the countryside?','Advantages of the city; Advantages of the countryside; Your preference; Reasons');
W('w-215','B1+','Formal email','Joining a course','Pedir información','Write to a language school to ask about a summer course.','Say why you are writing; Ask about dates and price; Ask about accommodation; Say your level');
W('w-216','B1+','Article','Volunteering','Voluntariado','Write an article encouraging teenagers to volunteer.','A type of volunteering; What you can learn; A possible difficulty; Call to action');
W('w-217','B1+','Email','After an exam','Después de un examen','Your friend Casey is upset about a bad mark. Write to help.','Show sympathy; Share an experience; Give practical study advice; Suggest doing something fun');

/* ---------- B2 ---------- */
W('w-301','B2','Essay','Exams or coursework','Exámenes o trabajos','"Exams are the fairest way to assess students." Discuss.','Examinations; Coursework; Your own idea; Reasoned conclusion');
W('w-302','B2','Essay','Technology and friendship','Tecnología y amistad','Has technology improved the way we make friends?','Communication; Quality of friendship; Your own idea; Conclusion');
W('w-303','B2','Report','The school canteen','Informe del comedor','Your head teacher wants a report on the school canteen.','Current situation; What students like; Problems; Recommendations');
W('w-304','B2','Review','A book that surprised you','Un libro','Review a book that was different from what you expected.','What you expected; What it was really like; Strengths and weaknesses; Recommendation');
W('w-305','B2','Article','The pressure to be perfect','La presión de ser perfecto','Write an article about the pressure teenagers feel to be perfect.','Where it comes from; Its effects; How to deal with it; A thought for readers');
W('w-306','B2','Story','The decision','La decisión','Write a story that begins: "I had less than an hour to make up my mind."','Start with the sentence given; Use a range of past tenses; Show feelings; A meaningful ending');
W('w-307','B2','Formal email','A complaint','Una reclamación','Headphones you bought online arrived broken and nobody has answered. Write to the company.','Explain the order; Describe the problem; Say what you want; Set a polite deadline');
W('w-308','B2','Essay','Public transport','Transporte público','"Public transport should be free for young people." Do you agree?','Cost; Environment; Your own idea; Conclusion');
W('w-309','B2','Report','Sports facilities','Instalaciones deportivas','The town council wants a report on sports facilities for young people.','What exists now; What is missing; One priority; Recommendation');
W('w-310','B2','Article','Travelling differently','Viajar de otra forma','Write an article about responsible tourism.','A problem with tourism; Two better habits; A personal example; Conclusion');
W('w-311','B2','Review','A live event','Un evento en directo','Review a concert, match, play or exhibition you attended.','The event and setting; The best moment; A criticism; Would you go again?');
W('w-312','B2','Essay','Fashion and the planet','Moda y planeta','"Young people care more about fashion than about the environment." Discuss.','Buying habits; Social influence; Your own idea; Conclusion');
W('w-313','B2','Formal email','Applying to volunteer','Solicitud de voluntariado','Apply to be a volunteer at an international youth festival.','Why you are writing; Your skills and experience; Your availability; A question');
W('w-314','B2','Story','The stranger\'s help','La ayuda de un desconocido','Write a story about an unexpected act of kindness.','Set the scene; The problem; The help received; What changed afterwards');
W('w-315','B2','Article','Should we all learn to cook?','Aprender a cocinar','Write an article about whether cooking should be taught at school.','Hook the reader; Reasons for; A possible objection; Your verdict');
W('w-316','B2','Report','Reducing waste','Reducir residuos','Write a report on how your school could produce less waste.','Main sources of waste; Current efforts; Two proposals; Expected results');
W('w-317','B2','Essay','Famous role models','Famosos como ejemplo','"Celebrities have a duty to be good role models." What do you think?','Influence; Privacy; Your own idea; Conclusion');
window.WRITING = list;

const BC='https://learnenglishteens.britishcouncil.org/skills/';
const mk=(skill,lv,slugs)=>slugs.map(([s,t])=>({skill,level:lv,title:t,url:`${BC}${skill}/${lv.toLowerCase()}-${skill}/${s}`}));
window.OFFICIAL = [
 ...mk('listening','B1',[['advice-exams','Advice for exams'],['organising-your-time','Organising your time'],['my-favourite-film','My favourite film'],['weekend','The weekend'],['theme-parks','Theme parks'],['difficult-situations','Difficult situations'],['sports-centres','Sports centres'],['celebrations','Celebrations'],['amazing-facts','Amazing facts'],['favourite-things','Favourite things'],['important-people','Important people'],['llamas','Llamas']]),
 ...mk('listening','B2',[['high-achieving-teenagers','High-achieving teenagers'],['how-improve-your-memory','How to improve your memory'],['how-study','How to study'],['my-hero','My hero'],['new-inventions','New inventions'],['sports-interviews','Sports interviews'],['best-job-world','The best job in the world'],['unusual-british-festivals','Unusual British festivals']]),
 ...mk('reading','B1',[['adventure-travel','Adventure travel'],['tips-being-super-organised-student','Tips for being a super-organised student'],['foreign-exchange-emails','Foreign exchange emails'],['how-be-safe-smart-searcher','How to be a safe, smart searcher'],['noticeboard','Noticeboard']]),
 ...mk('writing','B1',[['email-new-friend','An email to a new friend'],['short-story','A short story'],['opinion-essay','An opinion essay'],['website-review','A website review']])
];
window.CAMBRIDGE_URL='https://www.cambridgeenglish.org/exams-and-tests/qualifications/preliminary/preparation/';

window.TIPS = [
 {icon:'🎧',title:'Trucos para el Listening',list:[
  'Lee las preguntas ANTES de darle al play y subraya mentalmente la palabra clave (who, when, why…).',
  'La primera vez, entiende la idea general. La segunda, busca los detalles.',
  'Si pierdes una frase, no te bloquees: sigue escuchando la siguiente.',
  'Cuidado con las trampas: suelen decir una opción y luego cambiarla ("at six… no, half past five").',
  'Practica 10 minutos cada día: es mejor que una hora un solo día.']},
 {icon:'📖',title:'Trucos para el Reading',list:[
  'Primero mira el título y lee rápido todo el texto para saber de qué va.',
  'Lee la pregunta y busca el párrafo donde está la respuesta.',
  'La respuesta correcta suele usar sinónimos, no las mismas palabras del texto.',
  'No hace falta entender todas las palabras: deduce por el contexto.',
  'En respuestas escritas, contesta con una frase completa y con tus palabras.']},
 {icon:'✍️',title:'Trucos para el Writing',list:[
  'Dedica 5 minutos a planificar: ideas, orden y párrafos.',
  'Contesta TODOS los puntos que pide el enunciado.',
  'Usa conectores: and, but, because, so, although, however, for example.',
  'Repasa al final: la -s de he/she, los verbos en pasado y la "I" siempre en mayúscula.',
  'En un email saluda y despídete; en un artículo pon un título que llame la atención.']},
 {icon:'🧠',title:'Errores típicos de españoles',list:[
  'I have 15 years ➜ I am 15 years old.',
  'People is ➜ People are.',
  'I am agree ➜ I agree.',
  'Is important ➜ It is important.',
  'I want that you come ➜ I want you to come.',
  'Depends of ➜ It depends on.',
  'Actually significa "en realidad", no "actualmente" (currently).']}
];
})();
