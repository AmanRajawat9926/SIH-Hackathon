let useBackend = false;
let currentLang = localStorage.getItem('ecoquest_lang') || 'en';
const i18n = {
  en:{
    dashboard:'Dashboard',challenges_tab:'Challenges',quiz_tab:'Quiz',badges_tab:'Badges',leaderboard_tab:'Leaderboard',materials_tab:'Study Materials',games_tab:'Games',admin_tab:'Admin',
    progress:'Your Progress',reach_level:'Reach 100 pts to level up',daily_streak:'Daily Streak',check_in:'Check in today',check_in_hint:'Daily check-in grants +5 pts',
    eco_challenges:'Eco Challenges',create_challenge:'Create a Challenge',title:'Title',points:'Points',add_challenge:'Add Challenge',
    eco_quiz:'Eco Quiz',how_it_works:'How it works',quiz_rule_1:'3 questions, +10 pts each',quiz_rule_2:'Instant feedback',next:'Next',
    your_badges:'Your Badges',milestones:'Milestones',ms1:'First Steps: Reach 20 pts',ms2:'Eco Hero: Reach 100 pts',ms3:'Quiz Whiz: Perfect quiz score',
    leaderboard:'Leaderboard',save_score:'Save My Score',reset_all:'Reset All',name:'Name',class:'Class',points_col:'Points',
    study_materials:'Study Materials',
    login_placeholder_name:'Your name',login_placeholder_class:'Class/Team',login:'Login',login_status_none:'Not logged in'
  },
  te:{
    dashboard:'డాష్బోర్డ్',challenges_tab:'సవాళ్లు',quiz_tab:'క్విజ్',badges_tab:'బ్యాడ్జ్‌లు',leaderboard_tab:'లీడర్‌బోర్డ్',materials_tab:'అభ్యాస సామగ్రి',games_tab:'గేమ్స్',admin_tab:'అడ్మిన్',
    progress:'మీ పురోగతి',reach_level:'100 పాయింట్లు సాధించండి తదుపరి స్థాయికి',daily_streak:'దినసరి వరుస',check_in:'ఈరోజు చెక్-ఇన్',check_in_hint:'చెక్-ఇన్ +5 పాయింట్లు ఇస్తుంది',
    eco_challenges:'పర్యావరణ సవాళ్లు',create_challenge:'ఒక సవాల్ సృష్టించండి',title:'శీర్షిక',points:'పాయింట్లు',add_challenge:'సవాల్ జోడించండి',
    eco_quiz:'పర్యావరణ క్విజ్',how_it_works:'ఇది ఎలా పనిచేస్తుంది',quiz_rule_1:'3 ప్రశ్నలు, ప్రతి ఒక్కటి +10',quiz_rule_2:'తక్షణ ఫీడ్‌బ్యాక్',next:'తరువాత',
    your_badges:'మీ బ్యాడ్జ్‌లు',milestones:'మైలురాళ్లు',ms1:'మొదటి అడుగులు: 20 పాయింట్లు',ms2:'ఎకో హీరో: 100 పాయింట్లు',ms3:'క్విజ్ విజ్: పర్ఫెక్ట్ స్కోర్',
    leaderboard:'లీడర్‌బోర్డ్',save_score:'నా స్కోర్ సేవ్ చేయండి',reset_all:'రిసెట్ చేయండి',name:'పేరు',class:'తరగతి',points_col:'పాయింట్లు',
    study_materials:'అభ్యాస సామగ్రి',
    login_placeholder_name:'మీ పేరు',login_placeholder_class:'తరగతి/జట్టు',login:'లాగిన్',login_status_none:'లాగిన్ కాలేదు'
  },
  hi:{
    dashboard:'डैशबोर्ड',challenges_tab:'चुनौतियाँ',quiz_tab:'क्विज़',badges_tab:'बैज',leaderboard_tab:'लीडरबोर्ड',materials_tab:'अध्ययन सामग्री',games_tab:'गेम्स',admin_tab:'एडमिन',
    progress:'आपकी प्रगति',reach_level:'100 अंक हासिल करें स्तर बढ़ाने हेतु',daily_streak:'दैनिक स्ट्रीक',check_in:'आज चेक-इन करें',check_in_hint:'चेक-इन पर +5 अंक',
    eco_challenges:'पर्यावरण चुनौतियाँ',create_challenge:'चुनौती बनाएँ',title:'शीर्षक',points:'अंक',add_challenge:'चुनौती जोड़ें',
    eco_quiz:'पर्यावरण क्विज',how_it_works:'यह कैसे काम करता है',quiz_rule_1:'3 प्रश्न, प्रत्येक +10',quiz_rule_2:'तुरंत प्रतिक्रिया',next:'आगे',
    your_badges:'आपके बैज',milestones:'उपलब्धियाँ',ms1:'पहला कदम: 20 अंक',ms2:'ईको हीरो: 100 अंक',ms3:'क्विज़ विज़: परफेक्ट स्कोर',
    leaderboard:'लीडरबोर्ड',save_score:'मेरा स्कोर सेव करें',reset_all:'रीसेट',name:'नाम',class:'कक्षा',points_col:'अंक',
    study_materials:'अध्ययन सामग्री',
    login_placeholder_name:'आपका नाम',login_placeholder_class:'कक्षा/टीम',login:'लॉगिन',login_status_none:'लॉगिन नहीं'
  },
  ta:{
    dashboard:'டாஷ்போர்ட்',challenges_tab:'சவால்கள்',quiz_tab:'வினாடி வினா',badges_tab:'பதக்கங்கள்',leaderboard_tab:'முன்னணி',materials_tab:'பாடப் பொருட்கள்',games_tab:'விளையாட்டுகள்',admin_tab:'நிர்வாகி',
    progress:'உங்கள் முன்னேற்றம்',reach_level:'100 புள்ளிகளை எட்டுங்கள் நிலை உயர்வுக்கு',daily_streak:'தினசரி தொடர்ச்சி',check_in:'இன்று செக்-இன் செய்யவும்',check_in_hint:'+5 புள்ளிகள் கிடைக்கும்',
    eco_challenges:'சுற்றுச்சூழல் சவால்கள்',create_challenge:'சவாலை உருவாக்கவும்',title:'தலைப்பு',points:'புள்ளிகள்',add_challenge:'சவாலை சேர்க்கவும்',
    eco_quiz:'சுற்றுச்சூழல் வினாடி வினா',how_it_works:'இது எப்படி வேலை செய்கிறது',quiz_rule_1:'3 கேள்விகள், ஒவ்வொன்றும் +10',quiz_rule_2:'உடனடி பின்னூட்டம்',next:'அடுத்து',
    your_badges:'உங்கள் பதக்கங்கள்',milestones:'மைல்கற்கள்',ms1:'முதல் படி: 20 புள்ளிகள்',ms2:'இக்கோ ஹீரோ: 100 புள்ளிகள்',ms3:'க்விஸ் விஸ்: பர்பெக்ட் ஸ்கோர்',
    leaderboard:'முன்னணி பட்டியல்',save_score:'என் மதிப்பெண்ணை சேமிக்கவும்',reset_all:'மீட்டமை',name:'பெயர்',class:'வகுப்பு',points_col:'புள்ளிகள்',
    study_materials:'பாடப் பொருட்கள்',
    login_placeholder_name:'உங்கள் பெயர்',login_placeholder_class:'வகுப்பு/அணி',login:'உள்வாங்கு',login_status_none:'உள்நுழையவில்லை'
  }
};
function applyI18n(){
  const dict = i18n[currentLang] || i18n.en;
  const map = {
    loginName:['placeholder','login_placeholder_name'],
    loginClass:['placeholder','login_placeholder_class'],
    loginBtn:['textContent','login'],
    loginStatus:['textContent','login_status_none'],
    // Tabs
    tab_dashboard:['textContent','dashboard'],
    tab_challenges:['textContent','challenges_tab'],
    tab_quiz:['textContent','quiz_tab'],
    tab_badges:['textContent','badges_tab'],
    tab_leaderboard:['textContent','leaderboard_tab'],
    tab_materials:['textContent','materials_tab'],
    tab_games:['textContent','games_tab'],
    tab_admin:['textContent','admin_tab']
  };
  Object.entries(map).forEach(([id,[prop,key]])=>{ const node=document.getElementById(id); if(node&&dict[key]) node[prop]=dict[key]; });
  // Content labels
  document.querySelectorAll('[data-i18n]').forEach(node=>{
    const k = node.getAttribute('data-i18n');
    if(dict[k]) node.textContent = dict[k];
  });
  const langSelect = el('languageSelect'); if(langSelect) langSelect.value = currentLang;
}
const api = {
  async health(){
    try{ const r = await fetch('/api/health'); return r.ok; }catch{ return false }
  },
  async listChallenges(){
    const r = await fetch('/api/challenges');
    if(!r.ok) throw new Error('Failed challenges');
    return r.json();
  },
  async addChallenge(payload){
    const r = await fetch('/api/challenges',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload)});
    if(!r.ok) throw new Error('Failed add');
    return r.json();
  },
  async listLeaderboard(){
    const cf = el('classFilter');
    const url = (cf && cf.value)? `/api/leaderboard?class=${encodeURIComponent(cf.value)}` : '/api/leaderboard';
    const r = await fetch(url);
    if(!r.ok) throw new Error('Failed leaderboard');
    return r.json();
  },
  async addScore(payload){
    const r = await fetch('/api/leaderboard',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload)});
    if(!r.ok) throw new Error('Failed score');
    return r.json();
  },
  async resetLeaderboard(){
    const r = await fetch('/api/leaderboard',{method:'DELETE'});
    if(!r.ok) throw new Error('Failed reset');
    return r.json();
  },
  async listMaterials(){
    const r = await fetch('/api/materials');
    if(!r.ok) throw new Error('Failed materials');
    return r.json();
  },
  async adminLogin(password){
    const r = await fetch('/api/admin/login',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({password})});
    if(!r.ok) throw new Error('Invalid password');
    return r.json();
  },
  async deleteChallenge(id, password){
    const r = await fetch(`/api/challenges/${id}`,{method:'DELETE',headers:{ password }});
    if(!r.ok) throw new Error('Failed delete');
    return r.json();
  },
  async updateChallenge(id, payload, password){
    const r = await fetch(`/api/challenges/${id}`,{method:'PUT',headers:{'Content-Type':'application/json', password},body:JSON.stringify(payload)});
    if(!r.ok) throw new Error('Failed update');
    return r.json();
  },
  async addMaterial(payload, password){
    const r = await fetch('/api/materials',{method:'POST',headers:{'Content-Type':'application/json', password},body:JSON.stringify(payload)});
    if(!r.ok) throw new Error('Failed add');
    return r.json();
  },
  async deleteMaterial(id, password){
    const r = await fetch(`/api/materials/${id}`,{method:'DELETE',headers:{ password }});
    if(!r.ok) throw new Error('Failed delete');
    return r.json();
  }
};
const state = {
  points: 0,
  badges: [],
  streak: 0,
  lastCheckIn: null,
  challenges: [],
  completedChallengeIds: new Set(),
  leaderboard: [],
  level: 1,
  currentUser: null
};

const el = id => document.getElementById(id);
const qs = sel => document.querySelector(sel);
const qsa = sel => Array.from(document.querySelectorAll(sel));

async function load() {
  try{
    const raw = localStorage.getItem('ecoquest');
    if(raw){
      const obj = JSON.parse(raw);
      Object.assign(state, obj, { completedChallengeIds: new Set(obj.completedChallengeIds||[]) });
    }
  }catch(e){console.error(e)}
  useBackend = await api.health();
  renderAll();
}
function save(){
  const copy = { ...state, completedChallengeIds: Array.from(state.completedChallengeIds) };
  localStorage.setItem('ecoquest', JSON.stringify(copy));
}

function setPoints(delta){
  state.points = Math.max(0, state.points + delta);
  state.level = 1 + Math.floor(state.points/100);
  save();
  renderHeader();
  renderDashboard();
  renderBadges();
}

function awardBadge(code, label){
  if(!state.badges.find(b=>b.code===code)){
    state.badges.push({ code, label, earnedAt: Date.now() });
    save();
    renderBadges();
  }
}

function renderHeader(){
  el('points').textContent = state.points;
  el('badgesCount').textContent = state.badges.length;
}
function renderLogin(){
  const status = el('loginStatus');
  if(!status) return;
  if(state.currentUser){
    status.textContent = `${state.currentUser.name} (${state.currentUser.className||'—'})`;
    if(el('loginName')) el('loginName').value = state.currentUser.name;
    if(el('loginClass')) el('loginClass').value = state.currentUser.className||'';
    if(el('playerName')) el('playerName').value = state.currentUser.name;
    const cn = el('className'); if(cn) cn.value = state.currentUser.className||'';
  }
}
function renderDashboard(){
  el('progressPoints').textContent = state.points;
  el('level').textContent = state.level;
  const pct = Math.min(99, (state.points % 100));
  el('xpBar').style.width = pct + '%';
  el('streak').textContent = state.streak;
}

async function renderChallenges(){
  const list = el('challengeList');
  list.innerHTML='';
  try{
    if(useBackend){
      state.challenges = await api.listChallenges();
    } else if(state.challenges.length===0){
      const seed=[
        {id:'c1',title:'Bring a reusable bottle to class',points:10},
        {id:'c2',title:'Turn off unused lights for a day',points:10},
        {id:'c3',title:'Recycle 5 items this week',points:15}
      ];
      state.challenges = seed; save();
    }
  }catch(e){ console.error(e); }
  state.challenges.forEach(ch=>{
    const done = state.completedChallengeIds.has(ch.id);
    const item = document.createElement('div');
    item.className = 'row';
    item.style.justifyContent = 'space-between';
    item.innerHTML = `
      <div>
        <div>${ch.title}</div>
        <div class="muted" style="font-size:12px">${ch.points} pts</div>
      </div>
      <button class="${done?'ghost':'secondary'}" data-id="${ch.id}">${done?'Completed':'Mark Done'}</button>
    `;
    item.querySelector('button').onclick = () => {
      if(done) return;
      state.completedChallengeIds.add(ch.id);
      setPoints(ch.points);
      if(state.points>=20) awardBadge('first_steps','First Steps');
      renderChallenges();
    };
    list.appendChild(item);
  });

  el('addChallengeBtn').onclick = async () => {
    const title = el('challengeTitle').value.trim();
    const pts = parseInt(el('challengePoints').value,10)||0;
    if(!title||pts<=0) return alert('Please enter a title and positive points');
    if(useBackend){
      try{ await api.addChallenge({ title, points: pts }); }
      catch(e){ alert('Failed to add challenge'); return; }
    } else {
      const id = 'c'+Math.random().toString(36).slice(2,7);
      state.challenges.push({id,title,points:pts});
      save();
    }
    await renderChallenges();
    el('challengeTitle').value='';
    el('challengePoints').value='10';
  };
}

const quizQuestions = [
  { q: 'What percentage of Earth\'s surface is covered by water?', options: ['50%', '71%', '85%', '95%'], a: 1 },
  { q: 'Which gas is most responsible for global warming?', options: ['Oxygen', 'Nitrogen', 'Carbon Dioxide', 'Hydrogen'], a: 2 },
  { q: 'How long does it take for plastic to decompose?', options: ['10 years', '100 years', '500 years', 'Never fully'], a: 3 },
  { q: 'Which renewable energy source is most used worldwide?', options: ['Solar', 'Wind', 'Hydroelectric', 'Geothermal'], a: 2 },
  { q: 'What is the main cause of ocean acidification?', options: ['Oil spills', 'CO2 absorption', 'Plastic waste', 'Overfishing'], a: 1 }
];
let quizIndex = 0; let selected = null; let quizDone=false;
function renderQuiz(){
  const area = el('quizArea');
  area.innerHTML='';
  if(quizDone){
    area.innerHTML = '<div>Quiz complete! Great job.</div>';
    el('nextQuestionBtn').disabled = true;
    return;
  }
  const q = quizQuestions[quizIndex];
  const qEl = document.createElement('div');
  qEl.innerHTML = `<div style="font-weight:700">Q${quizIndex+1}. ${q.q}</div>`;
  const opts = document.createElement('div');
  opts.className='list'; opts.style.marginTop='8px';
  selected = null;
  q.options.forEach((opt,i)=>{
    const b=document.createElement('button');
    b.className='secondary'; b.textContent=opt; b.onclick=()=>{
      if(selected!==null) return; selected=i;
      const correct = i===q.a;
      if(correct){ b.style.outline='2px solid var(--brand)'; setPoints(10); }
      else { b.style.outline='2px solid var(--danger)'; }
      if(quizIndex===quizQuestions.length-1 && correct){ awardBadge('quiz_whiz','Quiz Whiz'); }
    };
    opts.appendChild(b);
  });
  area.appendChild(qEl); area.appendChild(opts);
}
function nextQuestion(){
  if(selected===null) return alert('Please choose an answer');
  if(quizIndex<quizQuestions.length-1){ quizIndex++; renderQuiz(); }
  else { quizDone=true; renderQuiz(); }
}

function renderBadges(){
  const grid = el('badgeGrid');
  grid.innerHTML='';
  const badges = state.badges;
  if(state.points>=100) awardBadge('eco_hero','Eco Hero');
  badges.forEach(b=>{
    const d=document.createElement('div');
    d.className='badge';
    d.textContent=b.label;
    grid.appendChild(d);
  });
}

async function renderLeaderboard(){
  const tbody = el('leaderTable');
  if(!tbody) return;
  tbody.innerHTML='';
  let sorted = [];
  if(useBackend){
    try{ sorted = await api.listLeaderboard(); }
    catch(e){ console.error(e); sorted = []; }
  } else {
    sorted = [...state.leaderboard].sort((a,b)=>b.points-a.points).slice(0,10);
  }
  sorted.forEach((row,idx)=>{
    const tr=document.createElement('tr');
    const medal = idx===0?'🥇':idx===1?'🥈':idx===2?'🥉':idx+1;
    tr.innerHTML = `<td style="padding:10px">${medal}</td><td style="padding:10px">${row.name}</td><td style="padding:10px">${row.className||''}</td><td style="padding:10px">${row.points}</td>`;
    tbody.appendChild(tr);
  });
}

async function renderMaterials(){
  const list = el('materialsList');
  if(!list) return;
  list.innerHTML='';
  let items = [];
  if(useBackend){
    try{ items = await api.listMaterials(); }
    catch(e){ console.error(e); items=[]; }
  }
  if(items.length===0){
    items = [
      { title: 'UN SDGs Overview', url: 'https://sdgs.un.org/goals', topic: 'SDGs' },
      { title: 'IPCC Reports', url: 'https://www.ipcc.ch/reports/', topic: 'Climate' }
    ];
  }
  items.forEach(m=>{
    const a=document.createElement('a');
    a.href=m.url; a.target='_blank'; a.rel='noopener noreferrer';
    a.textContent=`${m.title} — ${m.topic}`;
    a.className='pill';
    list.appendChild(a);
  });
}

// Memory Match Game
let memoryCards = [];
let flippedCards = [];
let matchedPairs = 0;

function initMemoryGame(){
  const symbols = ['🌱', '🌍', '♻️', '💧', '🌞', '🌳', '🦋', '🐝'];
  memoryCards = [...symbols, ...symbols].sort(() => Math.random() - 0.5);
  flippedCards = [];
  matchedPairs = 0;
  renderMemoryGame();
}

function renderMemoryGame(){
  const game = el('memoryGame');
  if(!game) return;
  const width = game.clientWidth || window.innerWidth;
  const cols = width < 420 ? 4 : width < 900 ? 6 : 8;
  game.style.gridTemplateColumns = `repeat(${cols}, 1fr)`;
  game.innerHTML = '';
  memoryCards.forEach((symbol, index) => {
    const card = document.createElement('div');
    card.className = 'card';
    const sizePx = width < 420 ? 14 : width < 900 ? 16 : 18;
    const minH = width < 420 ? 60 : width < 900 ? 70 : 80;
    card.style.cssText = `aspect-ratio:1;display:grid;place-items:center;cursor:pointer;font-size:${sizePx}px;background:#0f1731;border:1px solid #1f2a44;min-height:${minH}px`;
    card.dataset.index = index;
    card.dataset.symbol = symbol;
    card.textContent = flippedCards.includes(index) ? symbol : '?';
    card.onclick = () => flipCard(index);
    game.appendChild(card);
  });
}

function flipCard(index){
  if(flippedCards.length >= 2 || flippedCards.includes(index)) return;
  flippedCards.push(index);
  renderMemoryGame();

  if(flippedCards.length === 2){
    setTimeout(checkMatch, 1000);
  }
}

function checkMatch(){
  const [i1, i2] = flippedCards;
  if(memoryCards[i1] === memoryCards[i2]){
    matchedPairs++;
    if(matchedPairs === memoryCards.length / 2){
      setPoints(20);
      alert('Memory game complete! +20 points');
    }
  }
  flippedCards = [];
  renderMemoryGame();
}

// Word Search Game
let wordSearchGrid = [];
let wordSearchWords = [];
let foundWords = new Set();
let selecting = false;
let selectionPath = [];

function initWordSearch(){
  const words = ['RECYCLE', 'SUSTAIN', 'CLIMATE', 'ENERGY'];
  const gridSize = 12;
  wordSearchGrid = Array(gridSize).fill().map(() => Array(gridSize).fill(''));
  wordSearchWords = words;

  // Place words
  words.forEach(word => {
    let placed = false;
    while(!placed){
      const dir = Math.floor(Math.random() * 8);
      const x = Math.floor(Math.random() * gridSize);
      const y = Math.floor(Math.random() * gridSize);
      if(canPlaceWord(word, x, y, dir, gridSize)){
        placeWord(word, x, y, dir);
        placed = true;
      }
    }
  });

  // Fill remaining spaces
  for(let i = 0; i < gridSize; i++){
    for(let j = 0; j < gridSize; j++){
      if(wordSearchGrid[i][j] === ''){
        wordSearchGrid[i][j] = String.fromCharCode(65 + Math.floor(Math.random() * 26));
      }
    }
  }

  foundWords = new Set();
  renderWordSearch();
}

function canPlaceWord(word, x, y, dir, size){
  const dx = [0,1,1,1,0,-1,-1,-1];
  const dy = [-1,-1,0,1,1,1,0,-1];

  for(let i = 0; i < word.length; i++){
    const nx = x + dx[dir] * i;
    const ny = y + dy[dir] * i;
    if(nx < 0 || nx >= size || ny < 0 || ny >= size) return false;
    if(wordSearchGrid[ny][nx] !== '' && wordSearchGrid[ny][nx] !== word[i]) return false;
  }
  return true;
}

function placeWord(word, x, y, dir){
  const dx = [0,1,1,1,0,-1,-1,-1];
  const dy = [-1,-1,0,1,1,1,0,-1];

  for(let i = 0; i < word.length; i++){
    const nx = x + dx[dir] * i;
    const ny = y + dy[dir] * i;
    wordSearchGrid[ny][nx] = word[i];
  }
}

function renderWordSearch(){
  const game = el('wordSearchGame');
  const wordsEl = el('wordSearchWords');
  if(!game || !wordsEl) return;

  const w = game.clientWidth || window.innerWidth;
  const cell = w < 420 ? 16 : w < 900 ? 20 : 24;
  const fs = w < 420 ? 12 : w < 900 ? 14 : 16;
  game.innerHTML = wordSearchGrid.map((row,y) =>
    row.map((cellCh,x) => `<span data-x="${x}" data-y="${y}" style="display:inline-block;width:${cell}px;height:${cell}px;text-align:center;line-height:${cell}px;user-select:none;border-radius:4px;font-size:${fs}px">${cellCh}</span>`).join('')
  ).join('<br>');

  wordsEl.innerHTML = 'Find: ' + wordSearchWords.map(w => foundWords.has(w) ? `<s>${w}</s>` : w).join(', ');

  const spans = Array.from(game.querySelectorAll('span'));
  const setHighlight = (cells, color) => {
    cells.forEach(c => { c.style.background = color; });
  };

  const getSpan = (x,y) => game.querySelector(`span[data-x="${x}"][data-y="${y}"]`);
  const resetTemp = () => {
    spans.forEach(s => { if(!s.dataset.locked) s.style.background = ''; });
  };

  const lockCells = (cells) => { cells.forEach(c => { c.dataset.locked = '1'; c.style.background = 'rgba(74,222,128,.25)'; }); };

  const onStart = (x,y) => {
    selecting = true; selectionPath = [{x,y}];
    resetTemp();
    const first = getSpan(x,y); if(first && !first.dataset.locked) first.style.background = 'rgba(74,222,128,.25)';
  };
  const onMove = (x,y) => {
    if(!selecting) return;
    const last = selectionPath[selectionPath.length-1];
    const already = selectionPath.find(p=>p.x===x && p.y===y);
    if(already) return;
    selectionPath.push({x,y});
    const s = getSpan(x,y); if(s && !s.dataset.locked) s.style.background = 'rgba(59,130,246,.25)';
  };
  const normalizeDir = (dx,dy) => ({ dx: Math.sign(dx), dy: Math.sign(dy) });
  const isLine = (path) => {
    if(path.length < 2) return false;
    const dx = path[path.length-1].x - path[0].x;
    const dy = path[path.length-1].y - path[0].y;
    const d = normalizeDir(dx,dy);
    if(d.dx===0 && d.dy===0) return false;
    for(let i=1;i<path.length;i++){
      const vx = path[i].x - path[i-1].x; const vy = path[i].y - path[i-1].y;
      const vn = normalizeDir(vx,vy);
      if(vn.dx!==d.dx || vn.dy!==d.dy) return false;
    }
    return true;
  };
  const textFromPath = (path) => path.map(p=>wordSearchGrid[p.y][p.x]).join('');
  const endSelection = () => {
    if(!selecting) return; selecting=false;
    if(selectionPath.length===0) return;
    if(!isLine(selectionPath)) { resetTemp(); selectionPath=[]; return; }
    const text = textFromPath(selectionPath);
    const rev = text.split('').reverse().join('');
    let matched = null;
    if(wordSearchWords.includes(text)) matched=text;
    else if(wordSearchWords.includes(rev)) matched=rev;
    if(matched){
      foundWords.add(matched);
      const cells = selectionPath.map(p=>getSpan(p.x,p.y)).filter(Boolean);
      lockCells(cells);
      setPoints(5);
      wordsEl.innerHTML = 'Find: ' + wordSearchWords.map(w => foundWords.has(w) ? `<s>${w}</s>` : w).join(', ');
    } else {
      resetTemp();
    }
    selectionPath=[];
  };

  // Mouse events
  game.onmousedown = (e) => {
    const t = e.target; if(!(t instanceof HTMLElement) || t.tagName!=='SPAN') return;
    const x = parseInt(t.getAttribute('data-x')); const y = parseInt(t.getAttribute('data-y'));
    onStart(x,y);
  };
  game.onmousemove = (e) => {
    if(!selecting) return;
    const t = e.target; if(!(t instanceof HTMLElement) || t.tagName!=='SPAN') return;
    const x = parseInt(t.getAttribute('data-x')); const y = parseInt(t.getAttribute('data-y'));
    onMove(x,y);
  };
  game.onmouseup = endSelection;
  game.onmouseleave = () => { if(selecting) endSelection(); };

  // Touch events
  game.ontouchstart = (e) => {
    const touch = e.touches[0];
    const elAt = document.elementFromPoint(touch.clientX, touch.clientY);
    if(elAt && elAt.tagName==='SPAN'){
      const x = parseInt(elAt.getAttribute('data-x')); const y = parseInt(elAt.getAttribute('data-y'));
      onStart(x,y);
    }
  };
  game.ontouchmove = (e) => {
    const touch = e.touches[0];
    const elAt = document.elementFromPoint(touch.clientX, touch.clientY);
    if(elAt && elAt.tagName==='SPAN'){
      const x = parseInt(elAt.getAttribute('data-x')); const y = parseInt(elAt.getAttribute('data-y'));
      onMove(x,y);
    }
  };
  game.ontouchend = endSelection;
}

// Keyboard fallback removed; selection is drag-based now

// Trivia Game
const triviaQuestions = [
  { q: 'What percentage of Earth\'s surface is covered by water?', options: ['50%', '71%', '85%', '95%'], a: 1 },
  { q: 'Which gas is most responsible for global warming?', options: ['Oxygen', 'Nitrogen', 'Carbon Dioxide', 'Hydrogen'], a: 2 },
  { q: 'How long does it take for plastic to decompose?', options: ['10 years', '100 years', '500 years', 'Never fully'], a: 3 },
  { q: 'Which renewable energy source is most used worldwide?', options: ['Solar', 'Wind', 'Hydroelectric', 'Geothermal'], a: 2 },
  { q: 'What is the main cause of ocean acidification?', options: ['Oil spills', 'CO2 absorption', 'Plastic waste', 'Overfishing'], a: 1 }
];
let currentTriviaIndex = 0;

function renderTrivia(){
  const game = el('triviaGame');
  if(!game) return;

  const q = triviaQuestions[currentTriviaIndex];
  game.innerHTML = `
    <div style="font-weight:700;margin-bottom:8px">${q.q}</div>
    <div class="list">
      ${q.options.map((opt, i) =>
        `<button class="secondary" onclick="answerTrivia(${i})">${opt}</button>`
      ).join('')}
    </div>
  `;
}

function answerTrivia(selected){
  const q = triviaQuestions[currentTriviaIndex];
  if(selected === q.a){
    setPoints(15);
    alert('Correct! +15 points');
  } else {
    alert(`Wrong! The answer was: ${q.options[q.a]}`);
  }
}

// Recycle Sort
const recyclePool = [
  { name:'Plastic Bottle ♳', type:'plastic' },
  { name:'Newspaper 📄', type:'paper' },
  { name:'Banana Peel 🍌', type:'organic' },
  { name:'Yogurt Cup ♳', type:'plastic' },
  { name:'Cardboard 📦', type:'paper' },
  { name:'Apple Core 🍎', type:'organic' }
];
let recycleItems = [];
function initRecycle(){
  recycleItems = [...recyclePool].sort(()=>Math.random()-0.5);
  const zone = el('recycleItems'); if(!zone) return;
  zone.innerHTML='';
  recycleItems.forEach((it,idx)=>{
    const d=document.createElement('div');
    d.className='pill';
    d.draggable=true;
    d.textContent=it.name;
    d.ondragstart = ev => { ev.dataTransfer.setData('text/plain', JSON.stringify({ idx, type: it.type, name: it.name })); };
    zone.appendChild(d);
  });
  ['plastic','paper','organic'].forEach(t=>{ const b=el('bin-'+t); if(b) b.innerHTML=''; });
}
function dropToBin(ev, bin){
  try{
    const data = JSON.parse(ev.dataTransfer.getData('text/plain'));
    const good = data.type === bin;
    const target = el('bin-'+bin);
    const item = document.createElement('div'); item.className='pill'; item.textContent=data.name + (good?' ✅':' ❌');
    target.appendChild(item);
    if(good) setPoints(2);
  }catch(e){ console.error(e); }
}

// Energy Saver
const energyAppliancesPool = [
  { name:'AC', watts: 1200 },
  { name:'Fan', watts: 60 },
  { name:'Light', watts: 12 },
  { name:'Fridge', watts: 150 },
  { name:'TV', watts: 100 },
  { name:'Laptop', watts: 65 }
];
let energyAppliances = [];
let energyTarget = 800;
function initEnergy(){
  energyTarget = 600 + Math.floor(Math.random()*600);
  energyAppliances = energyAppliancesPool.map(a=>({ ...a, on: Math.random()<0.5 }));
  renderEnergy();
}
function renderEnergy(){
  const list = el('energyList'); if(!list) return;
  el('energyTarget').textContent = energyTarget;
  const current = energyAppliances.filter(a=>a.on).reduce((s,a)=>s+a.watts,0);
  el('energyCurrent').textContent = current;
  list.innerHTML='';
  energyAppliances.forEach((a,idx)=>{
    const row=document.createElement('div'); row.className='row'; row.style.justifyContent='space-between';
    row.innerHTML = `<div>${a.name} — ${a.watts} W</div>`;
    const btn=document.createElement('button'); btn.className='secondary'; btn.textContent = a.on? 'On':'Off';
    btn.onclick=()=>{ a.on=!a.on; renderEnergy(); };
    row.appendChild(btn);
    list.appendChild(row);
  });
}
function checkEnergy(){
  const current = energyAppliances.filter(a=>a.on).reduce((s,a)=>s+a.watts,0);
  if(current<=energyTarget){ setPoints(10); alert('Great! Under target. +10 points'); }
  else { alert('Over target. Try turning some off.'); }
}

// Admin Functions
let adminPassword = '';

async function renderAdmin(){
  if(!adminPassword) return;

  try{
    const challenges = await api.listChallenges();
    const materials = await api.listMaterials();

    renderAdminChallenges(challenges);
    renderAdminMaterials(materials);

    el('adminPanel').style.display = 'block';
    el('adminMaterials').style.display = 'block';
    el('adminStatus').textContent = 'Logged in as Teacher';
  } catch(e){
    console.error(e);
  }
}

function renderAdminChallenges(challenges){
  const list = el('adminChallenges');
  if(!list) return;
  list.innerHTML = '';

  challenges.forEach(ch => {
    const item = document.createElement('div');
    item.className = 'row';
    item.style.justifyContent = 'space-between';
    item.innerHTML = `
      <div>
        <div>${ch.title}</div>
        <div class="muted" style="font-size:12px">${ch.points} pts</div>
      </div>
      <button class="ghost" onclick="deleteChallenge('${ch.id}')">Delete</button>
    `;
    list.appendChild(item);
  });
}

function renderAdminMaterials(materials){
  const list = el('adminMaterialsList');
  if(!list) return;
  list.innerHTML = '';

  materials.forEach(m => {
    const item = document.createElement('div');
    item.className = 'row';
    item.style.justifyContent = 'space-between';
    item.innerHTML = `
      <div>
        <div>${m.title}</div>
        <div class="muted" style="font-size:12px">${m.topic}</div>
      </div>
      <button class="ghost" onclick="deleteMaterial('${m.id}')">Delete</button>
    `;
    list.appendChild(item);
  });
}

async function deleteChallenge(id){
  if(!confirm('Delete this challenge?')) return;
  try{
    await api.deleteChallenge(id, adminPassword);
    await renderAdmin();
  } catch(e){
    alert('Failed to delete challenge');
  }
}

async function deleteMaterial(id){
  if(!confirm('Delete this material?')) return;
  try{
    await api.deleteMaterial(id, adminPassword);
    await renderAdmin();
  } catch(e){
    alert('Failed to delete material');
  }
}

function initTabs(){
  qsa('.tab').forEach(t=>{
    t.addEventListener('click',()=>{
      qsa('.tab').forEach(x=>x.classList.remove('active'));
      t.classList.add('active');
      const name = t.dataset.tab;
      ['dashboard','challenges','quiz','badges','leaderboard','materials','games','admin'].forEach(n=>{
        qs('#tab-'+n).classList.toggle('hidden', n!==name);
      });
      if(name==='challenges') renderChallenges();
      if(name==='quiz') renderQuiz();
      if(name==='badges') renderBadges();
      if(name==='leaderboard') renderLeaderboard();
      if(name==='materials') renderMaterials();
      if(name==='games') { initMemoryGame(); initWordSearch(); renderTrivia(); initRecycle(); initEnergy(); }
      if(name==='admin') renderAdmin();
    });
  });
}

function initActions(){
  el('nextQuestionBtn').onclick = nextQuestion;
  const langSel = el('languageSelect');
  if(langSel){ langSel.addEventListener('change',()=>{ currentLang = langSel.value; localStorage.setItem('ecoquest_lang', currentLang); applyI18n(); }); }
  const loginBtn = el('loginBtn');
  if(loginBtn){ loginBtn.onclick = () => {
    const name = (el('loginName').value||'').trim().slice(0,40);
    const className = (el('loginClass').value||'').trim().slice(0,40);
    if(!name) return alert('Please enter your name');
    state.currentUser = { name, className };
    save();
    renderLogin();
  }; }
  el('checkInBtn').onclick = () => {
    const todayStr = new Date().toDateString();
    if(state.lastCheckIn!==todayStr){
      state.lastCheckIn = todayStr;
      state.streak = (state.streak||0) + 1;
      setPoints(5);
      save();
      renderDashboard();
    } else {
      alert('Already checked in today');
    }
  };
  el('saveScoreBtn').onclick = async () => {
    const name = (el('playerName').value||'Player').slice(0,20);
    const className = (el('className').value||'').slice(0,20);
    if(useBackend){
      try{ await api.addScore({ name, className, points: state.points }); }
      catch(e){ alert('Failed to save score'); return; }
    } else {
      state.leaderboard.push({ name, className, points: state.points, at: Date.now() });
      save();
    }
    await renderLeaderboard();
    alert('Saved!');
  };
  const refreshBtn = el('refreshLeaderboardBtn'); if(refreshBtn){ refreshBtn.onclick = () => renderLeaderboard(); }
  el('resetBtn').onclick = async () => {
    if(!confirm('Reset all local data?')) return;
    if(useBackend){
      try{ await api.resetLeaderboard(); }catch{ alert('Failed to reset on server'); }
    }
    localStorage.removeItem('ecoquest');
    location.reload();
  };

  // Game button handlers
  const memoryBtn = el('newMemoryGameBtn');
  if(memoryBtn) memoryBtn.onclick = initMemoryGame;

  const wordSearchBtn = el('newWordSearchBtn');
  if(wordSearchBtn) wordSearchBtn.onclick = initWordSearch;

  const triviaBtn = el('newTriviaBtn');
  if(triviaBtn) triviaBtn.onclick = () => {
    currentTriviaIndex = 0;
    renderTrivia();
  };
  const newRecycleBtn = el('newRecycleBtn'); if(newRecycleBtn) newRecycleBtn.onclick = initRecycle;
  const newEnergyBtn = el('newEnergyBtn'); if(newEnergyBtn) newEnergyBtn.onclick = initEnergy;
  const checkEnergyBtn = el('checkEnergyBtn'); if(checkEnergyBtn) checkEnergyBtn.onclick = checkEnergy;

  // Admin button handlers
  const adminLoginBtn = el('adminLoginBtn');
  if(adminLoginBtn) adminLoginBtn.onclick = async () => {
    const password = el('adminPassword').value.trim();
    if(!password) return alert('Please enter admin password');
    try{
      await api.adminLogin(password);
      adminPassword = password;
      await renderAdmin();
    } catch(e){
      alert('Invalid admin password');
    }
  };

  const adminAddChallengeBtn = el('adminAddChallengeBtn');
  if(adminAddChallengeBtn) adminAddChallengeBtn.onclick = async () => {
    const title = el('adminChallengeTitle').value.trim();
    const points = parseInt(el('adminChallengePoints').value,10) || 0;
    if(!title || points <= 0) return alert('Please enter a title and positive points');
    try{
      await api.addChallenge({ title, points });
      await renderAdmin();
      el('adminChallengeTitle').value = '';
      el('adminChallengePoints').value = '10';
    } catch(e){
      alert('Failed to add challenge');
    }
  };

  const adminAddMaterialBtn = el('adminAddMaterialBtn');
  if(adminAddMaterialBtn) adminAddMaterialBtn.onclick = async () => {
    const title = el('adminMaterialTitle').value.trim();
    const topic = el('adminMaterialTopic').value.trim();
    const url = el('adminMaterialUrl').value.trim();
    if(!title || !url) return alert('Please enter title and URL');
    try{
      await api.addMaterial({ title, topic, url });
      await renderAdmin();
      el('adminMaterialTitle').value = '';
      el('adminMaterialTopic').value = '';
      el('adminMaterialUrl').value = '';
    } catch(e){
      alert('Failed to add material');
    }
  };
}

function renderAll(){
  renderHeader();
  renderLogin();
  renderDashboard();
  renderChallenges();
  renderQuiz();
  renderBadges();
  renderLeaderboard();
  renderMaterials();
  applyI18n();
}

initTabs();
initActions();
load();