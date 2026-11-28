/* Writing: temas, trucos y enlaces oficiales */
(function(){
const phrases = {
 email:['Hi Alex,','Thanks for your email.','It was great to hear from you.','Guess what!','Why don\'t we…?','I\'d love to…','Write back soon.','See you soon,'],
 story:['One day…','At first…','Suddenly…','Meanwhile…','A few minutes later…','Luckily / Unfortunately…','In the end…','I had never felt so…'],
 article:['Have you ever…?','In my opinion…','First of all…','What is more…','For example…','However…','To sum up…','What do you think?'],
 opinion:['Nowadays…','I strongly believe that…','On the one hand…','On the other hand…','Furthermore…','Although…','In conclusion…'],
 describe:['I\'d like to tell you about…','He/She is the kind of person who…','It is located…','What I like most is…','The reason is that…']
};
const W=(id,level,icon,type,title,es,task,points,min,max,ph)=>({id,level,icon,type,title,es,task,points,min,max,phrases:phrases[ph]});
window.WRITING = [
 W('w-a1','A2','👋','Email','A new pen friend','Un amigo por carta','Your new English friend, Alex, wants to know about you. Write an email.',['Say your name, age and where you live','Describe your family','Say what you like doing in your free time','Ask Alex one question'],60,90,'email'),
 W('w-a2','A2','🏠','Description','My favourite place','Mi lugar favorito','Write about your favourite place.',['Where is it?','What can you see there?','What do you do there?','Why do you like it?'],60,90,'describe'),
 W('w-a3','A2','🎉','Email','An invitation','Una invitación','Write an email to invite a friend to your birthday party.',['Say when and where it is','Explain what you are going to do','Ask your friend to bring something','Ask for an answer'],50,80,'email'),
 W('w-a4','A2','📅','Story','Last weekend','El fin de semana pasado','Write about what you did last weekend. Use the past simple.',['Where did you go?','Who were you with?','What happened?','How did you feel?'],70,100,'story'),
 W('w-a5','A2','🐶','Description','The perfect pet','La mascota perfecta','Write about a pet you have or a pet you would like to have.',['What animal is it?','What does it look like?','How would you look after it?','Why is it special?'],60,90,'describe'),
 W('w-a6','A2','🧳','Story','A strange suitcase','Una maleta misteriosa','Write a story that begins with this sentence: "When I opened the door, there was a suitcase on the floor."',['Start with the sentence given','Say what was inside','Say what you did','Give the story an ending'],70,100,'story'),
 W('w-a7','A2','🍕','Article','My favourite food','Mi comida favorita','Your school magazine wants short texts about food. Write yours.',['What is your favourite food?','Who cooks it?','How often do you eat it?','Is it healthy?'],60,90,'article'),
 W('w-a8','A2','🗺️','Email','Visit my town','Visita mi ciudad','Your friend is going to visit your town. Write an email with advice.',['Recommend two places','Talk about the weather','Say what clothes to bring','Suggest an activity together'],60,90,'email'),
 W('w-b1','B1','✉️','Email','Plans for the holidays','Planes de vacaciones','Your English friend Sam writes: "I might visit you this summer! When is the best time to come? What could we do? Do you prefer the beach or the mountains?" Reply to Sam.',['Say you are happy about the visit','Suggest the best time and explain why','Suggest activities','Say whether you prefer beach or mountains'],90,120,'email'),
 W('w-b2','B1','📖','Story','The message','El mensaje','Your teacher has asked you to write a story. It must begin with: "Lucy looked at her phone and could not believe what she saw."',['Start with the sentence given','Use past simple, past continuous and past perfect','Include some surprise','Give the story a clear ending'],100,140,'story'),
 W('w-b3','B1','📰','Article','Is social media good for us?','Las redes sociales','Write an article for an international teenage magazine about social media.',['How much do you use it?','One advantage','One disadvantage','Give your opinion and ask the readers a question'],100,140,'article'),
 W('w-b4','B1','🌍','Essay','Saving the planet','Cuidar el planeta','What can teenagers do to help the environment? Write your opinion.',['Introduce the problem','Give at least two ideas with examples','Mention one difficulty','Write a conclusion'],110,150,'opinion'),
 W('w-b5','B1','🏫','Essay','School uniforms','Uniformes en el cole','"All students should wear a uniform." Do you agree?',['Arguments for','Arguments against','Your own opinion with a reason','Use linking words'],110,150,'opinion'),
 W('w-b6','B1','⭐','Article','Someone I admire','Alguien a quien admiro','Write about a person you admire.',['Who is the person?','What has he or she done?','What is he or she like?','What have you learned from this person?'],100,130,'article'),
 W('w-b7','B1','🎮','Review','A film, series or game','Reseña','Write a review of a film, series, book or video game.',['Say what it is about without telling the ending','Say what you liked','Say what you did not like','Say who you would recommend it to'],100,130,'article'),
 W('w-b8','B1','🤝','Email','Asking for advice','Pedir consejo','Your friend Chris has just moved to a new school and feels lonely. Write an email with your advice.',['Show that you understand','Give two or three pieces of advice (should, could, why don\'t you…)','Tell about a similar experience','Cheer Chris up'],90,120,'email')
];

const BC='https://learnenglishteens.britishcouncil.org/skills/';
const mk=(skill,lv,slugs)=>slugs.map(([s,t])=>({skill,level:lv,title:t,url:`${BC}${skill}/${lv.toLowerCase()}-${skill}/${s}`}));
window.OFFICIAL = [
 ...mk('listening','A2',[['free-time','Free time'],['eating-out','Eating out'],['giving-directions','Giving directions'],['going-cinema','Going to the cinema'],['shopping-clothes','Shopping for clothes'],['weather-forecast','Weather forecast']]),
 ...mk('listening','B1',[['advice-exams','Advice for exams'],['organising-your-time','Organising your time'],['my-favourite-film','My favourite film'],['weekend','The weekend'],['theme-parks','Theme parks'],['difficult-situations','Difficult situations'],['sports-centres','Sports centres'],['celebrations','Celebrations']]),
 ...mk('reading','A2',[['my-town','My town'],['online-safety-poster','Online safety poster'],['mind-maps','Mind maps'],['going-out','Going out']]),
 ...mk('reading','B1',[['adventure-travel','Adventure travel'],['tips-being-super-organised-student','Tips for being a super-organised student'],['foreign-exchange-emails','Foreign exchange emails'],['how-be-safe-smart-searcher','How to be a safe, smart searcher'],['noticeboard','Noticeboard']]),
 ...mk('writing','A2',[['email-about-sports','An email about sports'],['film-review','A film review'],['invitation','An invitation']]),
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
