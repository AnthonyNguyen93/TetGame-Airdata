(function (root) {
  'use strict';

  const {stops, cards} = typeof module === 'undefined' ? root.BoardData : require('./board-data.js');
  const limits = {total:40, mission:30, quiz:15, share:4};
  const milestones = [{lap:2,value:30000},{lap:5,value:50000},{lap:10,value:0,name:'Thú bông linh vật'}];
  const prizes = [
    {name:'Bao lì xì', turns:0},
    {name:'Câu đối Tết', turns:0, detail:'Xuân an khang, vạn sự như ý · Tết thịnh vượng, phúc lộc đầy nhà.'},
    {name:'Lời chúc Tết', turns:0, detail:'Chúc năm mới bình an, may mắn và nhiều chuyến đi đáng nhớ!'},
    {name:'Lượt đổ xúc xắc', turns:1}
  ];
  const calendar = new Intl.DateTimeFormat('sv-SE', {
    timeZone:'Asia/Ho_Chi_Minh', year:'numeric', month:'2-digit', day:'2-digit', hour:'2-digit', hourCycle:'h23'
  });

  function dateParts(now) {
    const [day, hour] = calendar.format(now).split(' ');
    return {day, hour:Number(hour)};
  }

  function shiftDay(day, offset) {
    const date = new Date(day + 'T00:00:00Z');
    date.setUTCDate(date.getUTCDate() + offset);
    return date.toISOString().slice(0,10);
  }

  function scanDay(now = new Date()) {
    const {day, hour} = dateParts(now);
    return shiftDay(day, hour >= 2 ? -1 : -2);
  }

  function initial() {
    return {version:2, turns:12, steps:0, bookings:0, cards:[], claimed:[], gifts:[], seenCards:[], seenGifts:[], history:[], days:{}, events:{}, pendingQuiz:null};
  }

  function restore(saved) {
    if (!saved || ![1,2].includes(saved.version) ||
        !['turns','steps','bookings'].every(key => Number.isSafeInteger(saved[key]) && saved[key] >= 0) ||
        !['claimed','gifts','history'].every(key => Array.isArray(saved[key]))) return initial();
    if (saved.version === 1) {
      const oldLaps = Math.floor(saved.steps / 12);
      const oldPosition = saved.steps % 12;
      return {...initial(), turns:saved.turns, bookings:saved.bookings,
        steps:oldLaps * stops.length + Math.round(oldPosition * stops.length / 12),
        claimed:saved.claimed, gifts:saved.gifts, seenGifts:saved.gifts.map(gift => gift.id), history:saved.history, legacyAlbum:saved.inventory};
    }
    if (!Array.isArray(saved.cards) || !saved.days || !saved.events) return initial();
    return {...saved,
      seenCards:Array.isArray(saved.seenCards) ? saved.seenCards : [...saved.cards],
      seenGifts:Array.isArray(saved.seenGifts) ? saved.seenGifts : saved.gifts.map(gift => gift.id)
    };
  }

  function note(state, message) {
    state.history = [{message,time:Date.now()}, ...state.history].slice(0,80);
  }

  function daily(state, now = new Date()) {
    const {day} = dateParts(now);
    return state.days[day] ?? {earned:0, mission:0, quiz:0, share:0, rolls:0};
  }

  function writeDaily(state, now) {
    const {day} = dateParts(now);
    return state.days[day] ??= daily(state, now);
  }

  function credit(state, kind, amount, now = new Date()) {
    const day = writeDaily(state, now);
    const room = kind === 'mission' || kind === 'quiz' ? limits[kind] - day[kind] : limits.total;
    const added = Math.max(0, Math.min(amount, room, limits.total - day.earned));
    day.earned += added;
    if (kind === 'mission' || kind === 'quiz') day[kind] += added;
    state.turns += added;
    return added;
  }

  function mission(state, type, identifier = '', now = new Date()) {
    const {day} = dateParts(now);
    const unique = {checkin:day, sale:identifier, card:identifier, firstTicket:identifier};
    if (type === 'share') {
      const summary = writeDaily(state, now);
      if (summary.share >= limits.share) return {added:0, reason:'used'};
      const added = credit(state,'mission', Math.min(2, limits.share - summary.share), now);
      summary.share += added;
      return {added, reason:added ? 'credited' : 'limit'};
    }
    if (!Object.hasOwn(unique,type) || typeof unique[type] !== 'string' || !unique[type].trim() || unique[type].length > 120) {
      return {added:0, reason:'invalid'};
    }
    const key = type + ':' + unique[type].trim();
    if (Object.hasOwn(state.events,key)) return {added:0, reason:'used'};
    const added = credit(state,'mission',type === 'checkin' ? 5 : 1,now);
    state.events[key] = true;
    return {added, reason:added ? 'credited' : 'limit'};
  }

  function revenue(state, day, amount, now = new Date()) {
    if (day !== scanDay(now) || !Number.isSafeInteger(amount) || amount < 0) return {added:0, reason:'invalid'};
    const key = 'revenue:' + day;
    if (Object.hasOwn(state.events,key)) return {added:0, reason:'used'};
    const tier = amount >= 200000000 ? 3 : amount >= 50000000 ? 2 : amount >= 20000000 ? 1 : 0;
    const tickets = Math.min(20, Math.floor(amount / 2000000));
    const added = credit(state,'mission',tier + tickets,now);
    state.events[key] = true;
    return {tier,tickets,added,reason:added ? 'credited' : tier + tickets ? 'limit' : 'belowMinimum'};
  }

  function shuffle(items, random) {
    const list = [...items];
    for (let index=list.length-1; index>0; index--) {
      const other = Math.floor(random()*(index+1));
      [list[index],list[other]] = [list[other],list[index]];
    }
    return list;
  }

  function gift(state, name, type, value=0) {
    const entry = {id:'DEMO-'+Date.now().toString(36).toUpperCase()+'-'+state.gifts.length,name,type,value,time:Date.now()};
    state.gifts.unshift(entry);
    return entry;
  }

  function roll(state, face, content, now = new Date(), random = Math.random) {
    if (!Number.isInteger(face) || face < 1 || face > 6) throw new Error('Kết quả xúc xắc không hợp lệ');
    if (!state.turns || daily(state,now).rolls >= limits.total) throw new Error('Đã hết lượt bay hôm nay');
    const before = state.steps;
    state.turns--;
    writeDaily(state,now).rolls++;
    state.steps += face;
    const target = state.steps % stops.length;
    const stop = stops[target];
    const event = {before, target, stop};
    state.pendingQuiz = null;

    if (stop.kind === 'continent') {
      const deck = cards.filter(card => card.region === stop.region);
      const available = deck.filter(card => !state.cards.includes(card.id));
      const options = available.length ? available : deck;
      event.card = options[Math.floor(random() * options.length)];
      event.duplicate = !available.length;
      if (!event.duplicate) state.cards.push(event.card.id);
    } else if (stop.kind === 'treasure') {
      const choices = daily(state,now).earned >= limits.total ? prizes.filter(prize => prize.turns === 0) : prizes;
      const prize = choices[Math.floor(random() * choices.length)];
      event.added = credit(state,'treasure',prize.turns,now);
      event.gift = gift(state,prize.name,'treasure');
      if (prize.detail) event.gift.detail = prize.detail;
      event.isTurnPrize = prize.turns > 0;
    } else if (stop.kind === 'quiz' && content.questions.length) {
      const count = 1 + Math.floor(random() * Math.min(5,content.questions.length));
      state.pendingQuiz = {questions:shuffle(content.questions,random).slice(0,count), index:0};
    } else if (stop.kind === 'briefcase') {
      event.tip = content.tips[Math.floor(random() * content.tips.length)];
    }
    note(state, 'Đổ ' + face + ' · ' + stop.region + ' · Điểm ' + (target + 1));
    return event;
  }

  function answer(state, choice, now = new Date()) {
    const quiz = state.pendingQuiz;
    const question = quiz?.questions[quiz.index];
    if (!question || !Number.isInteger(choice) || choice < 0 || choice >= question.options.length) return null;
    const correct = choice === question.answer;
    const added = correct ? credit(state,'quiz',1,now) : 0;
    quiz.index++;
    if (quiz.index >= quiz.questions.length) state.pendingQuiz = null;
    return {correct,added};
  }

  function claim(state, lap) {
    const milestone = milestones.find(entry => entry.lap === lap);
    if (!milestone || Math.floor(state.steps / stops.length) < lap || state.claimed.includes(lap)) return null;
    state.claimed.push(lap);
    return gift(state,milestone.name || 'Quà '+lap+' vòng bay','milestone',milestone.value);
  }

  const api = {stops, cards, limits, milestones, initial, restore, note, daily, mission, revenue, scanDay, roll, answer, claim};
  if (typeof module !== 'undefined') module.exports = api;
  else root.Game = api;
})(typeof window !== 'undefined' ? window : globalThis);
