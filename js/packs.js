/* Tandas nuevas: 51 listening + 51 reading + 51 writing.
   Writing: se crea completo y gratis. Listening y reading: se guarda el tema y la IA escribe el ejercicio al abrirlo. */
(function(){
const SIZE = 51, LEVELS = ['B1','B1+','B2'];

const TOPICS = ['a school trip that changed plans','a part-time job interview','adopting a pet','a music festival','learning to surf','a cooking disaster','moving to a new town','a charity fun run','a mysterious parcel','an exchange student','a visit to an aquarium','a broken phone','joining a theatre group','a camping weekend','a library event','recycling at school','a teenage inventor','a sports injury','planning a birthday','a delayed train','a young photographer','a neighbourhood garden','an online safety talk','a museum guide','a skateboarding park','a robotics competition','volunteering with elderly people','a snowy day','a street market','a summer language course','a famous explorer','sleep and exams','a family recipe','a night under the stars','a lost dog','an art exhibition','a bicycle journey','healthy snacks','a school radio station','protecting the ocean','a first flight','a chess champion','video game design','an unusual job','a local legend','a dance audition','saving energy at home','a weather emergency','a book club','a film shoot in town','making new friends','a beach rescue','a science museum sleepover','a fashion swap','an old letter','a mountain village','working in a zoo','a student election','learning sign language','a space project','a food truck','an island adventure','a repair workshop','managing stress','a friendly misunderstanding','a record attempt','urban wildlife','a school magazine','a long-distance friendship','a talent show','a bakery apprentice','a history mystery','a climbing lesson','a pen friend visit','electric transport','a community mural','a swimming team','a podcast interview','an escape room','a farm holiday'];

const SUBJECTS = ['a new hobby','your favourite season','a school trip','a sport','a festival in your area','a film you saw','your neighbourhood','a friend','a holiday','a technology you use','healthy habits','a pet','music','a book','your school','a celebration','shopping habits','the environment','a dream job','a family tradition','learning languages','social media','video games','food from your country','public transport','a museum','free time','studying for exams','clothes','volunteering','travelling','team work','a person who helps others','the internet',"your house","a birthday","cooking","sleep","a concert","summer jobs","your bedroom","photography","a theme park","recycling","a teacher","exams","a family member","money","a journey","the weather","nature","a competition","dancing","cinema","a gift","weekends","smartphones","a club","the beach","a restaurant","brothers and sisters","fashion","a famous person","a memory","science"];
const FRAMES = [
 {type:'Email', title:s => `Writing about ${s}`, es:'Email a un amigo', task:s => `Your English friend Alex asks you about ${s}. Write a reply.`, points:'Answer Alex\'s question with details; Give an example from your life; Say how you feel about it; Ask Alex a question'},
 {type:'Article', title:s => `Let's talk about ${s}`, es:'Artículo', task:s => `A magazine for teenagers wants articles about ${s}. Write yours.`, points:'Start with a question for the reader; Explain your ideas; Give an example; End with your opinion'},
 {type:'Story', title:s => `A story about ${s}`, es:'Historia', task:s => `Write a story in which ${s} plays an important part.`, points:'Say where and when it happens; Use past tenses; Include a problem; Write a clear ending'},
 {type:'Essay', title:s => `Opinion: ${s}`, es:'Redacción de opinión', task:s => `Why does ${s} matter to young people? Write your opinion.`, points:'Introduce the topic; Give two arguments with examples; Mention a different point of view; Conclude'},
 {type:'Review', title:s => `Recommend: ${s}`, es:'Reseña y recomendación', task:s => `Write a review for a website recommending something related to ${s}.`, points:'Describe what you recommend; Say what is good about it; Mention one disadvantage; Say who it is for'}
];

window.createPack = function(n){
  // Cada tanda recorre listas distintas para no repetir combinaciones.
  const pick = (offset, i) => TOPICS[(offset + i * 7) % TOPICS.length];
  const stubs = (skill, letter, shift) => Array.from({length:SIZE}, (_, i) => {
    const topic = pick((n - 2) * SIZE + shift, i);
    return {id:`${letter}-t${n}-${i}`, level:LEVELS[i % 3], icon:skill === 'listening' ? '🎧' : '📖', title:topic.replace(/^./, c => c.toUpperCase()), es:'Se crea al abrirlo', gen:true, topic};
  });
  const writing = Array.from({length:SIZE}, (_, i) => {
    const k = (n - 2) * SIZE + i, frame = FRAMES[(k + Math.floor(k / SUBJECTS.length)) % FRAMES.length], subject = SUBJECTS[k % SUBJECTS.length];
    return window.makeWriting(`w-t${n}-${i}`, LEVELS[i % 3], frame.type, frame.title(subject), frame.es, frame.task(subject), frame.points);
  });
  return {n, listening:stubs('listening','l',0), reading:stubs('reading','r',31), writing};
};
})();
