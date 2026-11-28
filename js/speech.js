/* Reproductor de listening con las voces en inglés del propio iPhone / iPad (Web Speech API). */
(function(){
const synth = window.speechSynthesis;
let voices = [];
const load = () => { voices = synth ? synth.getVoices() : []; };
if (synth) { load(); synth.addEventListener && synth.addEventListener('voiceschanged', load); }

const FEMALE = /kate|serena|martha|stephanie|samantha|karen|moira|tessa|fiona|susan|hazel|sonia|libby|zira|jenny|aria|female|catherine|allison|ava|joelle|noelle/i;
const MALE = /daniel|arthur|oliver|gordon|aaron|george|ryan|thomas|guy|david|mark|rishi|male(?!\w)|evan|nathan|tom\b/i;
const NOVELTY = /albert|bad news|bahh|bells|boing|bubbles|cellos|good news|jester|organ|superstar|trinoids|whisper|wobble|zarvox|grandma|grandpa|eddy|flo\b|reed|rocko|sandy|shelley|junior|ralph|fred|kathy/i;

function english(){
  const list = voices.filter(v => /^en[-_]/i.test(v.lang) && !NOVELTY.test(v.name));
  const rank = v => (/^en[-_]GB/i.test(v.lang) ? 4 : 0) + (/premium|enhanced|natural|siri/i.test(v.name + v.voiceURI) ? 6 : 0);
  return list.sort((a,b) => rank(b) - rank(a));
}
function cast(speakers){
  const pool = english(), used = [], out = {};
  Object.entries(speakers).forEach(([name, g], i) => {
    const re = g === 'f' ? FEMALE : MALE;
    const v = pool.find(v => !used.includes(v) && re.test(v.name) && (g === 'f' || !/female/i.test(v.name)))
      || pool.find(v => !used.includes(v)) || pool[0];
    if (v) used.push(v);
    const matched = v && re.test(v.name);
    out[name] = {voice:v, pitch: matched ? 1 : (g === 'f' ? 1.15 + i*0.05 : 0.82)};
  });
  return out;
}

window.Player = function(item, onChange){
  // Se trocea por frases: así se puede pausar, retroceder y evitar cortes en iOS.
  const parts = [];
  item.lines.forEach(([who, text]) => (text.match(/[^.!?]+[.!?…]*\s*/g) || [text])
    .forEach(s => parts.push({who, text:s.trim()})));
  let index = 0, playing = false, token = 0, rate = 0.9, plays = 0, current = null;
  const state = () => onChange({index, total:parts.length, playing, plays, supported:!!synth});

  function speak(my){
    if (my !== token) return;
    if (index >= parts.length) { playing = false; index = 0; plays++; state(); return; }
    const p = parts[index], c = cast(item.speakers)[p.who] || {};
    const u = current = new SpeechSynthesisUtterance(p.text);
    if (c.voice) { u.voice = c.voice; u.lang = c.voice.lang; } else u.lang = 'en-GB';
    u.pitch = c.pitch || 1; u.rate = rate;
    u.onend = () => { if (my !== token) return; index++; state();
      const pause = parts[index] && parts[index].who !== p.who ? 450 : 120;
      setTimeout(() => speak(my), pause); };
    u.onerror = (e) => { if (my !== token || e.error === 'interrupted' || e.error === 'canceled') return; playing = false; state(); };
    synth.speak(u);
    state();
  }
  const stop = () => { token++; playing = false; synth && synth.cancel(); };
  const start = () => { stop(); playing = true; speak(token); };
  return {
    toggle(){ if (!synth) return; if (playing) { stop(); state(); } else start(); },
    restart(){ index = 0; if (synth) start(); },
    skip(d){ index = Math.max(0, Math.min(parts.length - 1, index + d)); if (playing) start(); else state(); },
    setRate(r){ rate = r; if (playing) start(); },
    stop, state,
    voicesAvailable: () => english().length > 0
  };
};
})();
