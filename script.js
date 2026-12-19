(() => {
  'use strict';

  const STORAGE_KEY = 'together.home.v1';
  const TODAY = new Date();
  const localDateKey = (date) => `${date.getFullYear()}-${String(date.getMonth()+1).padStart(2,'0')}-${String(date.getDate()).padStart(2,'0')}`;
  const DATE_KEY = localDateKey(TODAY);
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const state = readState();

  const questions = [
    'What is one small thing I do that always makes your day a little better?',
    'What ordinary moment with me would you happily relive?',
    'When do you feel most like yourself around me?',
    'What tiny detail about us makes you smile when you are apart?',
    'What would our perfect slow Sunday look like?',
    'What is something new you would love for us to learn together?',
    'Which song feels a little bit like our story?',
    'What is one way I make you feel cared for?',
    'What place should we revisit just to make another memory?',
    'What made you laugh the hardest with me recently?',
    'What is a small dream you would like us to make room for?',
    'Which of our little rituals would you miss most?',
    'What kind thing did you notice me do lately?',
    'If we had a free evening and no plans, what would you choose?',
    'What is one thing you want us to celebrate more often?',
    'What did you first find charming about me?',
    'What helps you feel understood when you have had a long day?',
    'What would you put in a time capsule about us right now?',
    'What is a cozy meal you would love to share soon?',
    'What small adventure should we plan for this month?',
    'What is something about our relationship that makes you proud?',
    'What memory of us feels like a warm little light?',
    'What new tradition could be just ours?',
    'What kind of affection makes you feel especially loved?',
    'What is one thing you appreciate about how we handle hard days?',
    'What would you like more of in our time together?',
    'Which photo of us would you frame, and why?',
    'What is a silly thing we should do together just because?',
    'What do you hope we are still laughing about years from now?',
    'What is one sentence you would like to hear from me today?'
  ];

  const truths = [
    'What was your very first impression of me?', 'What little thing about me do you secretly adore?',
    'When did you first realize you cared about me deeply?', 'What is your favorite memory of just us?',
    'What song reminds you of a moment we shared?', 'What is something you have wanted to ask me but have not?',
    'What do I do that makes you feel safest?', 'What is your favorite way we spend a quiet evening?',
    'What is one dream you would love us to chase together?', 'Which of our inside jokes always gets you?',
    'What is a kind thing I did that you still remember?', 'What is something new you want to try as a couple?',
    'What do you think we are really good at together?', 'What is your favorite compliment I have given you?',
    'What small habit of mine makes you smile?', 'When do you feel closest to me?',
    'What would your ideal day together include?', 'What is a place you want us to explore?',
    'What makes you feel appreciated in our relationship?', 'What is your favorite photo of us and why?',
    'What is one way you have changed since we met?', 'What is something you hope never changes about us?',
    'What is a silly thing you would happily do with me?', 'Which meal feels like a date to you?',
    'What is one thing you would like to thank me for?', 'What would you name our shared little planet?',
    'What is a quality in me you admire?', 'What is one thing you want us to celebrate soon?',
    'What is a memory you hope we make this year?', 'Finish this: I feel loved when you…'
  ];

  const dares = [
    'Give your partner a ten-second hug without saying a word.', 'Send them a voice note saying three things you adore about them.',
    'Make up a two-line love poem on the spot.', 'Recreate your first hello together.',
    'Pick a song and share a tiny kitchen dance.', 'Draw a portrait of your partner in thirty seconds.',
    'Give your partner a sincere compliment they have not heard before.', 'Plan a surprise snack date for sometime this week.',
    'Let your partner choose your next silly selfie pose.', 'Make up a secret handshake together.',
    'Describe your partner as a constellation of three things.', 'Share your best impression of how your partner laughs.',
    'Write a one-sentence note and hide it for them to find.', 'Invent a fancy name for your next ordinary date.',
    'Hold hands and name one thing you are grateful for.', 'Sing one chorus of a song that reminds you of them.',
    'Give them a shoulder squeeze and ask about their day.', 'Take a silly photo together right now.',
    'Plan a five-minute stargazing break, even from a window.', 'Say “I like us” in your most dramatic movie voice.',
    'Make a tiny paper heart and give it to your partner.', 'Choose a book, show, or playlist for a cozy night together.',
    'Tell a two-minute story about your favorite shared memory.', 'Invent a new holiday that celebrates the two of you.',
    'Do your best red-carpet introduction of your partner.', 'Offer to take one small task off their plate today.',
    'Make up a gentle nickname based on a happy memory.', 'Share a slow dance to whatever song is nearby.',
    'Describe your next date using only three emojis.', 'Look at each other and try not to smile for ten seconds.'
  ];

  const surprises = [
    'You are someone’s favorite notification.', 'Your laugh makes ordinary rooms feel warmer.',
    'A tiny date is waiting to happen. Pick a day this week.', 'You deserve the same gentleness you give to others.',
    'Someone is grateful for the way you show up.', 'Tonight’s forecast: a 100% chance of a cozy moment.',
    'You make “home” feel like a person.', 'This is your reminder to save one photo from today.',
    'A soft hug is owed to you. Redeem it whenever you like.', 'You and your favorite person are on the same team.',
    'Your next shared laugh is closer than you think.', 'Make a wish together the next time you see the moon.',
    'You bring a little sparkle to someone’s everyday.', 'A no-reason compliment: you are lovely to be around.',
    'Plan a tiny adventure. It does not need to be far away.', 'You are allowed to have a slow, unproductive evening.',
    'Someone likes the way your mind works.', 'Keep a little space today for something fun.',
    'Your story is made of small moments, and they count.', 'Send a heart to your person just because.',
    'You make the ordinary feel like a story worth keeping.', 'Remember to ask each other: “what would feel nice today?”',
    'The best plans sometimes start with “want to go for a walk?”', 'You are appreciated in ways you may not even notice.',
    'A little kindness to yourself is today’s mission.', 'Your shared playlist could use one new song.',
    'Take a moment to remember how far you have come together.', 'You are a very good reason to make tea for two.',
    'Pick a memory and tell the story again tonight.', 'The universe says: more cuddles, fewer chores (if possible).'
  ];

  const wheelIdeas = [
    'Plan a sunset walk and leave phones in your pockets.', 'Make a snack board from whatever is already at home.',
    'Take turns choosing songs for a tiny living-room dance party.', 'Try a new café or make a café-style drink together.',
    'Build a blanket nest and watch one comfort movie.', 'Go on a photo walk and capture five little details.',
    'Cook a meal together using one new ingredient.', 'Ask each other three questions you have never asked before.'
  ];
  const wheelColors = ['#77cbed','#a78bfa','#ef9bcf','#769bea','#8cd8c4','#d8a6ed','#82bddf','#edb58f'];

  function readState() {
    try {
      const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
      if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return {};
      return {
        ...parsed,
        relationshipDate: validDate(parsed.relationshipDate) ? parsed.relationshipDate : undefined,
        answers: parsed.answers && typeof parsed.answers === 'object' && !Array.isArray(parsed.answers) ? parsed.answers : {},
        moods: Array.isArray(parsed.moods) ? parsed.moods.filter((item) => item && typeof item === 'object' && typeof item.mood === 'string' && validDate(item.date)).map((item) => ({ ...item, partner:typeof item.partner === 'string' ? item.partner : 'You' })) : [],
        letters: Array.isArray(parsed.letters) ? parsed.letters.filter((item) => item && typeof item.id === 'string' && typeof item.sender === 'string' && typeof item.title === 'string' && typeof item.message === 'string' && typeof item.createdAt === 'string' && !Number.isNaN(new Date(item.createdAt).getTime())) : [],
        memories: Array.isArray(parsed.memories) ? parsed.memories.filter((item) => item && typeof item.id === 'string' && typeof item.title === 'string' && typeof item.description === 'string' && validDate(item.date)).map((item) => ({ ...item, photo:typeof item.photo === 'string' && item.photo.startsWith('data:image/jpeg;base64,') ? item.photo : '' })) : [],
        lastSurprise: Number.isInteger(parsed.lastSurprise) ? parsed.lastSurprise : -1,
        wheelResult: typeof parsed.wheelResult === 'string' ? parsed.wheelResult : ''
      };
    } catch { return {}; }
  }
  function saveState() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); return true; }
    catch { showToast('This browser is low on storage. Remove a photo or letter and try again.'); return false; }
  }
  function esc(value = '') {
    return String(value).replace(/[&<>"']/g, (char) => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' })[char]);
  }
  function showToast(message) {
    const toast = $('#toast'); if (!toast) return;
    toast.textContent = message; toast.classList.add('show');
    clearTimeout(showToast.timer); showToast.timer = setTimeout(() => toast.classList.remove('show'), 2800);
  }
  function makeId() {
    return globalThis.crypto?.randomUUID?.() || `together-${Date.now()}-${Math.random().toString(36).slice(2,10)}`;
  }
  function updateDateLabel() {
    const label = $('#today-label');
    if (label) label.textContent = new Intl.DateTimeFormat(undefined, { weekday:'long', month:'long', day:'numeric' }).format(TODAY).toUpperCase();
  }
  function createStars() {
    const field = $('#starfield'); if (!field) return;
    const frag = document.createDocumentFragment();
    for (let i = 0; i < 58; i++) {
      const star = document.createElement('i'); star.className = 'star';
      star.style.left = `${(i * 37 + 11) % 100}%`; star.style.top = `${(i * 61 + 7) % 100}%`;
      star.style.width = star.style.height = `${i % 9 === 0 ? 2 : 1}px`;
      star.style.setProperty('--duration', `${3 + i % 6}s`); star.style.setProperty('--opacity', `${.2 + i % 5 * .09}`); frag.append(star);
    }
    field.append(frag);
  }
  function dateOnly(value) { const [y,m,d] = value.split('-').map(Number); return new Date(y,m-1,d); }
  function validDate(value) {
    if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
    const parsed = dateOnly(value);
    return !Number.isNaN(parsed.getTime()) && localDateKey(parsed) === value;
  }
  function calculateDuration(startValue) {
    const start = dateOnly(startValue), now = new Date();
    const end = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    let years = end.getFullYear() - start.getFullYear();
    let months = end.getMonth() - start.getMonth();
    let days = end.getDate() - start.getDate();
    if (days < 0) { months -= 1; days += new Date(end.getFullYear(), end.getMonth(), 0).getDate(); }
    if (months < 0) { years -= 1; months += 12; }
    const totalDays = Math.max(0, Math.round((Date.UTC(end.getFullYear(),end.getMonth(),end.getDate()) - Date.UTC(start.getFullYear(),start.getMonth(),start.getDate())) / 86400000));
    return { years:Math.max(0,years), months:Math.max(0,months), days:Math.max(0,days), totalDays };
  }
  function renderDuration() {
    const output = $('#duration-display'), daysOutput = $('#days-count'), since = $('.card-footer', $('#love-counter'));
    const value = state.relationshipDate || '2025-09-14';
    const duration = calculateDuration(value);
    if (daysOutput) daysOutput.textContent = duration.totalDays.toLocaleString();
    if (since) since.innerHTML = `<span><i class="live-dot"></i> since ${esc(new Intl.DateTimeFormat(undefined,{dateStyle:'medium'}).format(dateOnly(value)))}</span><span class="footer-spark">✧</span>`;
    if (output) output.innerHTML = `<div><strong>${duration.years}</strong><span>years</span></div><div><strong>${duration.months}</strong><span>months</span></div><div><strong>${duration.days}</strong><span>days</span></div><small>${duration.totalDays.toLocaleString()} days together</small>`;
  }
  function initRelationship() {
    const form = $('#relationship-form'), input = $('#relationship-date'), feedback = $('#relationship-feedback');
    const today = localDateKey(new Date());
    input.max = today; input.value = state.relationshipDate || '2025-09-14';
    renderDuration();
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      if (!input.value || input.value > today) { feedback.textContent = 'Choose a date that has already happened.'; return; }
      state.relationshipDate = input.value;
      if (saveState()) { feedback.textContent = 'Your little timeline is updated.'; renderDuration(); }
    });
    const nextDay = new Date(); nextDay.setHours(24,0,0,50);
    setTimeout(() => { renderDuration(); setInterval(renderDuration, 86400000); }, Math.max(0,nextDay - Date.now()));
  }
  function initDailyQuestion() {
    const index = Math.floor(dateOnly(DATE_KEY).getTime() / 86400000) % questions.length;
    $('.daily-question-text').textContent = questions[index];
    $('#daily-question .question-content h3').textContent = questions[index];
    $('#daily-question .question-number').innerHTML = `${String(index + 1).padStart(2,'0')} <span>/ 30</span>`;
    $('#daily-question-date').textContent = new Intl.DateTimeFormat(undefined,{month:'short',day:'numeric'}).format(TODAY);
    const fields = $('.answer-fields');
    fields.innerHTML = ['Partner 1','Partner 2'].map((name,i) => `<label>${name}<textarea name="answer${i+1}" maxlength="1000" rows="3" placeholder="A few words from the heart…"></textarea></label>`).join('');
    const saved = state.answers?.[DATE_KEY] || {};
    $$('textarea', fields).forEach((area) => { area.value = saved[area.name] || ''; });
    const form = $('#answers-form'), feedback = $('#answers-feedback');
    if (saved.savedAt) feedback.textContent = 'Your answers are saved on this device.';
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const answers = Object.fromEntries(new FormData(form).entries());
      if (!answers.answer1.trim() && !answers.answer2.trim()) { feedback.textContent = 'Add at least one answer before saving.'; return; }
      state.answers ||= {}; state.answers[DATE_KEY] = { ...answers, savedAt:new Date().toISOString() };
      feedback.textContent = saveState() ? 'Both little answers are saved here.' : 'Could not save. Check this browser’s storage.';
    });
  }
  const moods = [
    {id:'happy',label:'Happy',emoji:'☀️',color:'gold'}, {id:'loved',label:'Loved',emoji:'💗',color:'pink'},
    {id:'sad',label:'Sad',emoji:'🌧️',color:'blue'}, {id:'angry',label:'Angry',emoji:'🌋',color:'orange'},
    {id:'tired',label:'Tired',emoji:'🌙',color:'purple'}, {id:'missing',label:'Missing You',emoji:'💌',color:'pink'}
  ];
  function renderMoodHistory() {
    const container = $('#mood-history'), empty = $('.mood-empty');
    const history = (state.moods || []).slice(-7).reverse();
    container.innerHTML = history.map((item) => {
      const mood = moods.find((entry) => entry.id === item.mood);
      return mood ? `<div class="mood-history-item"><span class="mood-badge ${mood.color}">${mood.emoji}</span><span><strong>${mood.label}</strong><small>${esc(item.date)} · ${esc(item.partner || 'You')}</small></span></div>` : '';
    }).join('');
    empty.classList.toggle('hidden', history.length > 0);
  }
  function initMood() {
    const options = $('.mood-options');
    options.innerHTML = moods.map((mood) => `<button type="button" class="mood-choice mood-${mood.color}" data-mood="${mood.id}" aria-label="${mood.label}" aria-pressed="false">${mood.emoji}<span>${mood.label}</span></button>`).join('');
    const feedback = $('#mood-feedback');
    const current = (state.moods || []).findLast ? state.moods?.findLast((item) => item.date === DATE_KEY) : [...(state.moods || [])].reverse().find((item) => item.date === DATE_KEY);
    if (current) { const choice = $(`[data-mood="${current.mood}"]`,options); choice?.classList.add('selected'); choice?.setAttribute('aria-pressed','true'); feedback.textContent = `${current.partner || 'You'} checked in as ${moods.find((m)=>m.id===current.mood)?.label || current.mood}.`; }
    options.addEventListener('click', (event) => {
      const button = event.target.closest('[data-mood]'); if (!button) return;
      const partner = ($('#mood-partner')?.value || 'You').trim().slice(0,30) || 'You';
      $$('.mood-choice', options).forEach((choice) => { const active = choice === button; choice.classList.toggle('selected',active); choice.setAttribute('aria-pressed',String(active)); });
      state.moods ||= [];
      const existing = state.moods.findIndex((item) => item.date === DATE_KEY && item.partner.toLowerCase() === partner.toLowerCase());
      const checkin = { mood:button.dataset.mood, date:DATE_KEY, partner, at:new Date().toISOString() };
      if (existing >= 0) state.moods[existing] = checkin; else state.moods.push(checkin);
      state.moods = state.moods.slice(-60);
      if (saveState()) {
        feedback.textContent = `${partner} checked in as ${moods.find((m)=>m.id===checkin.mood).label}. Saved on this device.`;
        renderMoodHistory();
      } else feedback.textContent = 'The mood is selected, but could not be saved. Check this browser’s storage.';
    });
    renderMoodHistory();
  }
  function initGame() {
    let mode = 'truth', last = {truth:-1,dare:-1};
    const prompt = $('#game-prompt p'), feedback = $('#game-feedback');
    $$('.segment-button').forEach((button) => button.addEventListener('click', () => {
      mode = button.dataset.gameMode;
      $$('.segment-button').forEach((item) => { const active = item === button; item.classList.toggle('active',active); item.setAttribute('aria-pressed',String(active)); });
      prompt.textContent = mode === 'truth' ? 'Choose Truth, then draw a card.' : 'Choose Dare, then draw a card.';
      $('#game-prompt').classList.remove('prompt-pop'); feedback.textContent = '';
    }));
    $('#draw-prompt').addEventListener('click', () => {
      const list = mode === 'truth' ? truths : dares;
      let index = Math.floor(Math.random() * list.length);
      if (list.length > 1 && index === last[mode]) index = (index + 1 + Math.floor(Math.random() * (list.length - 1))) % list.length;
      last[mode] = index; prompt.textContent = list[index];
      const card = $('#game-prompt'); card.classList.remove('prompt-pop'); void card.offsetWidth; card.classList.add('prompt-pop');
      feedback.textContent = `${mode === 'truth' ? 'Truth' : 'Dare'} ${index + 1} of 30`;
    });
  }
  function renderLetters() {
    const list = $('#letter-list'), letters = [...(state.letters || [])].sort((a,b)=>b.createdAt.localeCompare(a.createdAt));
    list.innerHTML = letters.map((letter) => `<article class="letter-item"><div class="letter-meta"><span>♡ FROM ${esc(letter.sender)}</span><time>${esc(new Intl.DateTimeFormat(undefined,{dateStyle:'medium'}).format(new Date(letter.createdAt)))}</time></div><h4>${esc(letter.title)}</h4><p>${esc(letter.message).replace(/\n/g,'<br>')}</p><div class="item-actions"><button type="button" data-edit-letter="${esc(letter.id)}">Edit</button><button type="button" data-delete-letter="${esc(letter.id)}">Delete</button></div></article>`).join('');
    $('#letters-empty').classList.toggle('hidden',letters.length > 0);
  }
  function initLetters() {
    const form = $('#letter-form'), feedback = $('#letter-feedback'), cancel = $('#letter-cancel');
    form.addEventListener('submit',(event)=>{
      event.preventDefault(); const data = Object.fromEntries(new FormData(form).entries());
      if (!data.sender.trim() || !data.title.trim() || !data.message.trim()) { feedback.textContent = 'Fill in each field before saving your letter.'; return; }
      state.letters ||= [];
      const existing = data.id && state.letters.find((letter)=>letter.id===data.id);
      if (existing) Object.assign(existing,{sender:data.sender.trim(),title:data.title.trim(),message:data.message.trim(),updatedAt:new Date().toISOString()});
      else state.letters.push({id:makeId(),sender:data.sender.trim(),title:data.title.trim(),message:data.message.trim(),createdAt:new Date().toISOString()});
      if (saveState()) { form.reset(); form.elements.id.value=''; $('#letter-submit').innerHTML='Save letter <span>♡</span>'; cancel.classList.add('hidden'); feedback.textContent='A little letter to keep, saved on this device.'; renderLetters(); }
    });
    cancel.addEventListener('click',()=>{form.reset();form.elements.id.value='';$('#letter-submit').innerHTML='Save letter <span>♡</span>';cancel.classList.add('hidden');feedback.textContent='Edit cancelled.';});
    $('#letter-list').addEventListener('click',(event)=>{
      const edit=event.target.closest('[data-edit-letter]'), remove=event.target.closest('[data-delete-letter]');
      if (edit) { const letter=state.letters.find((item)=>item.id===edit.dataset.editLetter); if(!letter)return; form.elements.id.value=letter.id;form.elements.sender.value=letter.sender;form.elements.title.value=letter.title;form.elements.message.value=letter.message;$('#letter-submit').innerHTML='Update letter <span>♡</span>';cancel.classList.remove('hidden');form.scrollIntoView({behavior:'smooth',block:'center'}); }
      if (remove) { state.letters=state.letters.filter((item)=>item.id!==remove.dataset.deleteLetter); if(saveState())renderLetters(); }
    });
    renderLetters();
  }
  function initSurprise() {
    let last = Number.isInteger(state.lastSurprise) ? state.lastSurprise : -1;
    if (last >= 0 && last < surprises.length) $('#surprise-message').textContent = surprises[last];
    function open() {
      let index=Math.floor(Math.random()*surprises.length); if(index===last)index=(index+1)%surprises.length;last=index;state.lastSurprise=index;saveState();
      $('#surprise-message').textContent=surprises[index];const panel=$('#surprise-box');panel.classList.remove('gift-open');void panel.offsetWidth;panel.classList.add('gift-open');
    }
    $('#open-surprise').addEventListener('click',open);$('#surprise-button').addEventListener('click',open);
  }
  function compressPhoto(file) {
    return new Promise((resolve,reject)=>{
      if (!file) { resolve(''); return; }
      if (!file.type.startsWith('image/')) { reject(new Error('Choose an image file.')); return; }
      if (file.size > 8*1024*1024) { reject(new Error('Choose a photo smaller than 8 MB.')); return; }
      const reader=new FileReader();
      reader.onerror=()=>reject(new Error('Could not read that photo.'));
      reader.onload=()=>{
        const image=new Image(); image.onerror=()=>reject(new Error('Could not open that image.'));
        image.onload=()=>{
          const scale=Math.min(1,1200/Math.max(image.width,image.height));const canvas=document.createElement('canvas');
          canvas.width=Math.max(1,Math.round(image.width*scale));canvas.height=Math.max(1,Math.round(image.height*scale));
          canvas.getContext('2d').drawImage(image,0,0,canvas.width,canvas.height);
          let quality=.78, data=canvas.toDataURL('image/jpeg',quality);
          while(data.length>650000&&quality>.38){quality-=.1;data=canvas.toDataURL('image/jpeg',quality);}
          if(data.length>900000)reject(new Error('That photo is still too large after compression. Try a smaller image.'));
          else resolve(data);
        };image.src=reader.result;
      };reader.readAsDataURL(file);
    });
  }
  function renderMemories() {
    const gallery=$('#memory-gallery'), memories=[...(state.memories||[])].sort((a,b)=>b.date.localeCompare(a.date));
    gallery.innerHTML=memories.map((memory)=>`<article class="memory-item">${memory.photo?`<img src="${memory.photo}" alt="Photo for ${esc(memory.title)}" loading="lazy">`:'<div class="memory-placeholder" aria-hidden="true">✧</div>'}<div class="memory-item-copy"><time>${esc(new Intl.DateTimeFormat(undefined,{dateStyle:'medium'}).format(dateOnly(memory.date)))}</time><h4>${esc(memory.title)}</h4><p>${esc(memory.description).replace(/\n/g,'<br>')}</p><button type="button" data-delete-memory="${esc(memory.id)}">Remove memory</button></div></article>`).join('');
    $('#memories-empty').classList.toggle('hidden',memories.length>0);
    const dashboardLabel=$('.memory-bottom>span');if(dashboardLabel)dashboardLabel.innerHTML=`<span class="memory-count">✦</span> ${memories.length ? `${memories.length} saved ${memories.length===1?'memory':'memories'}` : 'Your memories live here'}`;
  }
  function initMemories() {
    const form=$('#memory-form'),feedback=$('#memory-feedback'),date=form.elements.date;date.value=DATE_KEY;date.max=localDateKey(new Date());
    form.addEventListener('submit',async(event)=>{
      event.preventDefault();const data=Object.fromEntries(new FormData(form).entries());
      if(!data.title.trim()||!data.date||!data.description.trim()){feedback.textContent='Add a title, date, and a few words to save this memory.';return;}
      if(data.date>date.max){feedback.textContent='Choose a date that has already happened.';return;}
      feedback.textContent='Saving your little moment…';
      try{const photo=await compressPhoto(form.elements.photo.files[0]);state.memories||=[];state.memories.push({id:makeId(),title:data.title.trim(),date:data.date,description:data.description.trim(),photo,createdAt:new Date().toISOString()});if(saveState()){form.reset();date.value=DATE_KEY;feedback.textContent='Your memory is tucked away on this device.';renderMemories();}else state.memories.pop();}
      catch(error){feedback.textContent=error.message;}
    });
    $('#memory-gallery').addEventListener('click',(event)=>{const button=event.target.closest('[data-delete-memory]');if(!button)return;state.memories=state.memories.filter((memory)=>memory.id!==button.dataset.deleteMemory);if(saveState())renderMemories();});
    renderMemories();
  }
  function initWheel() {
    const wheel=$('#wheel'), result=$('#wheel-result'), button=$('#spin-button');
    wheel.style.background=`conic-gradient(${wheelIdeas.map((_,i)=>`${wheelColors[i]} ${i*45}deg ${(i+1)*45}deg`).join(',')})`;
    if (state.wheelResult) result.textContent = state.wheelResult;
    button.addEventListener('click',()=>{
      if(button.disabled)return;button.disabled=true;result.textContent='The universe is thinking…';
      const index=Math.floor(Math.random()*wheelIdeas.length), center=index*45+22.5, current=Number(wheel.dataset.rotation||0)%360;
      const desired=((360-center-current)%360+360)%360;const target=(Number(wheel.dataset.rotation||0)+1800+desired);
      wheel.dataset.rotation=String(target);wheel.style.transform=`rotate(${target}deg)`;
      setTimeout(()=>{result.textContent=wheelIdeas[index];state.lastWheel=index;state.wheelResult=wheelIdeas[index];saveState();button.disabled=false;},4400);
    });
  }
  function initNavigation() {
    const links=$$('.nav-item,.mobile-nav-item');
    if ('IntersectionObserver' in window) {
      const observer=new IntersectionObserver((entries)=>entries.forEach((entry)=>{if(!entry.isIntersecting)return;const id=`#${entry.target.id}`;links.forEach((link)=>{const active=link.getAttribute('href')===id;link.classList.toggle('active',active);if(active)link.setAttribute('aria-current','page');else link.removeAttribute('aria-current');});}),{rootMargin:'-20% 0px -65% 0px'});
      ['home','love-counter','daily-question','mood-checkin','memories-gallery','truth-dare','love-letters','surprise-box','spin-wheel'].forEach((id)=>{const section=document.getElementById(id);if(section)observer.observe(section);});
    }
    links.forEach((link)=>link.addEventListener('click',()=>{const destination=link.getAttribute('href');links.forEach((item)=>{const active=item.getAttribute('href')===destination;item.classList.toggle('active',active);if(active)item.setAttribute('aria-current','page');else item.removeAttribute('aria-current');});const page=$('.page-wrap');page?.classList.remove('nav-arrival');requestAnimationFrame(()=>page?.classList.add('nav-arrival'));setTimeout(()=>page?.classList.remove('nav-arrival'),500);}));
  }
  function initHomeControls() {
    $('.notification-button')?.addEventListener('click',()=>showToast('All caught up. This little space is ready for you.'));
    $('.profile-button')?.addEventListener('click',()=>showToast('Your shared space is saved on this device.'));
    $$('.card-menu').forEach((button)=>button.addEventListener('click',()=>{
      const target = button.closest('.counter-card') ? $('#relationship-date') : $('#memory-form');
      target?.scrollIntoView({ behavior:'smooth', block:'center' });
      if (!target) showToast('Your little universe is just as you left it.');
    }));
  }
  function initPwa() {
    if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1')) {
      navigator.serviceWorker.register('./service-worker.js').catch(() => {
        // The app remains usable if service workers are unavailable in this context.
      });
    }
    const installButton = $('#install-app');
    if (!installButton) return;
    let installEvent = null;
    const alreadyInstalled = window.matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
    if (alreadyInstalled) installButton.classList.add('hidden');
    window.addEventListener('beforeinstallprompt', (event) => {
      if (alreadyInstalled) return;
      event.preventDefault();
      installEvent = event;
      installButton.classList.remove('hidden');
    });
    installButton.addEventListener('click', async () => {
      if (!installEvent) return;
      const prompt = installEvent;
      installEvent = null;
      installButton.classList.add('hidden');
      try {
        await prompt.prompt();
        const choice = await prompt.userChoice;
        showToast(choice.outcome === 'accepted' ? 'Together is ready to install.' : 'You can install Together any time from your browser menu.');
      } catch {
        showToast('Use your browser menu to install Together on this device.');
      }
    });
    window.addEventListener('appinstalled', () => {
      installButton.classList.add('hidden');
      showToast('Together is installed on this device.');
    });
  }
  function initReveals() {
    const elements=$$('.reveal');if(!('IntersectionObserver' in window)){elements.forEach((element)=>element.classList.add('visible'));return;}
    const observer=new IntersectionObserver((entries,current)=>entries.forEach((entry)=>{if(entry.isIntersecting){entry.target.classList.add('visible');current.unobserve(entry.target);}}),{threshold:.06});elements.forEach((element)=>observer.observe(element));
  }

  updateDateLabel();createStars();initRelationship();initDailyQuestion();initMood();initGame();initLetters();initSurprise();initMemories();initWheel();initNavigation();initReveals();initHomeControls();initPwa();
})();
