'use strict';
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],money=n=>new Intl.NumberFormat('vi-VN').format(n)+'đ';
const gameIcon=name=>`<img class="game-icon" data-icon="${name}" src="${GameIcons[name]}" alt="" aria-hidden="true" width="48" height="48">`;
let state=Game.initial(),busy=false,soundOn=false,storageOK=true;
try { state = Game.restore(JSON.parse(localStorage.getItem('bgt-tet-demo-v1'))); }
catch { storageOK = false; }
const save = () => {
  try { localStorage.setItem('bgt-tet-demo-v1', JSON.stringify(state)); }
  catch { storageOK = false; }
};
const contentKey = 'airdata-demo-f1';
let content = BoardData.sample;
const revenueKey = 'airdata-demo-revenue';
let revenueQueue = {};
try {
  const savedContent = JSON.parse(localStorage.getItem(contentKey));
  if (validateContent(savedContent)) content = savedContent;
  revenueQueue = JSON.parse(localStorage.getItem(revenueKey)) || {};
} catch { storageOK = false; }

const WORLD_WIDTH = 1024, WORLD_HEIGHT = 1536;
const {stops} = Game;
const points = stops.map(({x,y}) => [x,y]);
const stopLabels = {
  plain:'Điểm thường', treasure:'Kho báu', quiz:'Câu hỏi', briefcase:'Bạn có biết?', continent:'Bưu thiếp'
};
const paths = stops.map((stop, index) => {
  const path = document.createElementNS('http://www.w3.org/2000/svg','path');
  const targets = [...(stop.via || []), points[(index + 1) % stops.length]];
  path.setAttribute('d', 'M ' + points[index].join(' ') + targets.map(point => ' L ' + point.join(' ')).join(''));
  $('#routeGeometry').append(path);
  return path;
});

stops.forEach((stop,index) => {
  const button = document.createElement('button');
  button.className = 'stop';
  button.dataset.kind = stop.kind;
  button.style.left = stop.x + 'px';
  button.style.top = stop.y + 'px';
  button.setAttribute('aria-label', `Điểm ${index+1}: ${stopLabels[stop.kind]} · ${stop.region}`);
  button.onclick = () => { if (!dragMoved && !busy) showStop(index); };
  $('#stops').append(button);
});

// Cover the illustration's extra question marker between two stops.
const pass = document.createElement('span');
pass.className = 'route-pass';
pass.style.left = '924px';
pass.style.top = '680px';
pass.setAttribute('aria-hidden','true');
$('#stops').append(pass);
function face(n){const cells={1:[5],2:[1,9],3:[1,5,9],4:[1,3,7,9],5:[1,3,5,7,9],6:[1,3,4,6,7,9]};$('.pips').innerHTML=cells[n].map(i=>`<i class="pip" style="grid-row:${Math.ceil(i/3)};grid-column:${(i-1)%3+1}"></i>`).join('');$('.pips').dataset.face=n;}
let toastTimer;function toast(t){$('#toast').textContent=t;$('#toast').classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('#toast').classList.remove('show'),3500);}
function escapeHTML(t){return String(t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
function modal(title,body,eyebrow='HÀNH TRÌNH DU XUÂN'){if(busy)return;$('#modalTitle').textContent=title;$('#modalBody').innerHTML=body;$('#modalEyebrow').textContent=eyebrow;if(!$('#modal').open)$('#modal').showModal();}
function abandonQuiz() {
  if (!state.pendingQuiz) return;
  state.pendingQuiz = null;
  save();
}

function closeModal() {
  if (!$('#modal').open) return;
  abandonQuiz();
  $('#modal').close();
}

$('#modal').addEventListener('cancel', abandonQuiz);
$('#closeModal').onclick = closeModal;

$$('[data-menu-icon]').forEach(button => {
  button.insertAdjacentHTML('afterbegin', gameIcon(button.dataset.menuIcon));
});
const optionsDialog = $('#gameMenu');
const menuButton = $('#menuBtn');
menuButton.onclick = () => {
  optionsDialog.showModal();
  menuButton.setAttribute('aria-expanded', 'true');
};
optionsDialog.addEventListener('close', () => menuButton.setAttribute('aria-expanded', 'false'));
optionsDialog.addEventListener('click', event => {
  if (event.target.closest('[data-close-menu]')) optionsDialog.close();
}, { capture: true });

for (const dialog of [$('#modal'), optionsDialog]) {
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const bounds = dialog.getBoundingClientRect();
    if (event.clientX < bounds.left || event.clientX > bounds.right ||
        event.clientY < bounds.top || event.clientY > bounds.bottom) {
      if (dialog === optionsDialog) dialog.close();
      else closeModal();
    }
  });
}

function update(liveSteps = state.steps) {
  const position = liveSteps % stops.length;
  const laps = Math.floor(liveSteps / stops.length);
  $('#where').textContent = stops[position].region;
  $('#turns').textContent = state.turns;
  $('#laps').textContent = laps + ' vòng';
  $('#lapText').textContent = `Còn ${stops.length - position} bước để hoàn thành ${laps ? 'vòng tiếp theo' : 'vòng đầu'}`;
  $('#lapMeter').max = stops.length;
  $('#lapMeter').value = position;
  const dailyLimit = Game.daily(state).rolls >= Game.limits.total;
  const hasRoll = state.turns > 0 && !dailyLimit;
  const newCard = state.cards.some(id => !state.seenCards.includes(id));
  const newGift = state.gifts.some(gift => !state.seenGifts.includes(gift.id));
  updateNotice('#albumBadge',newCard,'Bưu thiếp','Có bưu thiếp mới');
  updateNotice('#diceBadge',hasRoll,'Đổ xúc xắc','Còn lượt lắc');
  updateNotice('#giftBadge',newGift,'Quà','Có quà mới');
  const progress = $('#missionTotals');
  if (progress) progress.textContent = missionTotals();
  $('#dice').disabled = busy || !hasRoll;
  $('#diceLabel').textContent = busy ? 'Đang bay…' : dailyLimit ? 'Đủ 40 lượt hôm nay' : state.turns === 0 ? 'Hết lượt bay' : 'Chạm xúc xắc để bay';
  $$('[data-tab],#menuBtn,#missionsBtn,#contentBtn,#reset,#historyBtn,#milestonesBtn,#zoomIn,#zoomOut,#overview,#focus,.stop')
    .forEach(button => { button.disabled = busy; });
  const next = Game.milestones.find(milestone => !state.claimed.includes(milestone.lap));
  $('#milestoneTitle').textContent = next ? `Quà ${next.lap} vòng bay` : 'Đã nhận đủ các mốc quà';
}
function updateNotice(selector, visible, label, description) {
  const notice = $(selector);
  notice.hidden = !visible;
  notice.closest('button').setAttribute('aria-label', visible ? label + ' · ' + description : label);
}
const vp = $('#viewport'), world = $('#world');
const camera = {x: 0, y: 0, scale: 1, fit: 1, mode: 'overview'};
let pawnPoint = points[state.steps % stops.length];

function applyCamera() {
  const extraWidth = vp.clientWidth - WORLD_WIDTH * camera.scale;
  const extraHeight = vp.clientHeight - WORLD_HEIGHT * camera.scale;
  camera.x = extraWidth >= 0 ? extraWidth / 2 : Math.min(0, Math.max(camera.x, extraWidth));
  camera.y = extraHeight >= 0 ? extraHeight / 2 : Math.min(0, Math.max(camera.y, extraHeight));
  world.style.transform = `translate(${camera.x}px, ${camera.y}px) scale(${camera.scale})`;
}

function centerPawn() {
  camera.x = vp.clientWidth / 2 - pawnPoint[0] * camera.scale;
  camera.y = vp.clientHeight * .6 - pawnPoint[1] * camera.scale;
  applyCamera();
}

function placePawn(point) {
  pawnPoint = point;
  $('#pawn').style.left = point[0] + 'px';
  $('#pawn').style.top = point[1] + 'px';
  if (camera.mode === 'follow') centerPawn();
}

function fitMap() {
  camera.mode = 'overview';
  camera.fit = Math.min(vp.clientWidth / WORLD_WIDTH, vp.clientHeight / WORLD_HEIGHT);
  camera.scale = camera.fit;
  camera.x = (vp.clientWidth - WORLD_WIDTH * camera.scale) / 2;
  camera.y = (vp.clientHeight - WORLD_HEIGHT * camera.scale) / 2;
  applyCamera();
}

function focusPawn() {
  camera.mode = 'follow';
  camera.scale = Math.min(1.8, camera.fit * 2);
  centerPawn();
}

function zoom(factor) {
  camera.mode = 'manual';
  const scale = Math.max(camera.fit, Math.min(1.8, camera.scale * factor));
  const cx = vp.clientWidth / 2, cy = vp.clientHeight / 2;
  camera.x = cx - (cx - camera.x) * scale / camera.scale;
  camera.y = cy - (cy - camera.y) * scale / camera.scale;
  camera.scale = scale;
  applyCamera();
}

$('#zoomIn').onclick = () => zoom(1.25);
$('#zoomOut').onclick = () => zoom(.8);
$('#focus').onclick = focusPawn;
$('#overview').onclick = fitMap;
let drag=null,dragMoved=false;vp.addEventListener('pointerdown',e=>{if(busy)return;drag={x:e.clientX,y:e.clientY,cx:camera.x,cy:camera.y};dragMoved=false;});vp.addEventListener('pointermove',e=>{if(!drag)return;const dx=e.clientX-drag.x,dy=e.clientY-drag.y;if(Math.abs(dx)+Math.abs(dy)>6){dragMoved=true;camera.mode='manual';if(!vp.hasPointerCapture(e.pointerId))vp.setPointerCapture(e.pointerId);vp.classList.add('dragging');camera.x=drag.cx+dx;camera.y=drag.cy+dy;applyCamera();}});function endDrag(){drag=null;vp.classList.remove('dragging');setTimeout(()=>dragMoved=false,20);}vp.addEventListener('pointerup',endDrag);vp.addEventListener('pointercancel',endDrag);
let resizeTimer;window.addEventListener('resize',()=>{clearTimeout(resizeTimer);resizeTimer=setTimeout(fitMap,150);});
let audioContext, audioChosen=false;
function syncSoundButton(){
 soundOn=GameAudio.playing;
 const status=GameAudio.status;
 $('#sound').setAttribute('aria-pressed',String(soundOn));
 const iconName=soundOn?'sound':'sound-off', icon=$('#sound .game-icon');
 if(icon.dataset.icon!==iconName){icon.dataset.icon=iconName;icon.src=GameIcons[iconName];}
 $('#sound').setAttribute('aria-busy',String(status==='starting'&&!soundOn));
 $('#sound').dataset.audioState=status;
 const label=status==='starting'&&!soundOn?'Đang bật nhạc':soundOn?'Tắt nhạc và âm thanh':'Bật nhạc và âm thanh';
 $('#sound').setAttribute('aria-label',label);$('#sound').title=label;
 $('#sound span').textContent = label;
}
function enableSound(value){
 const ready=GameAudio.setEnabled(value);audioContext=GameAudio.context;syncSoundButton();return ready;
}
window.addEventListener('gameaudiochange',syncSoundButton);
$('#sound').onclick=()=>{
 const next=GameAudio.playing?false:(GameAudio.status==='starting'&&audioChosen? !GameAudio.enabled:true);
 audioChosen=true;enableSound(next).then(()=>{if(next&&GameAudio.enabled)GameAudio.click();});
};
function unlockAudio(event){
 if(event.target.closest('#sound')||audioChosen||GameAudio.playing)return;
 if(event.type==='keydown'&&!['Enter',' ','ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(event.key))return;
 audioChosen=true;enableSound(true);
}
document.addEventListener('pointerdown',unlockAudio,{capture:true});
document.addEventListener('keydown',unlockAudio,{capture:true});
// Delegation includes controls created later inside dialogs and the gallery.
document.addEventListener('click',event=>{
 const button=event.target.closest('button,summary,input[type="checkbox"]');
 if(!button||button.disabled||button.id==='sound')return;
 const kind=button.dataset.tab?'nav':/close|cancel|Back/i.test(button.id)?'close':/^dice$/.test(button.id)?'roll':'tap';
 GameAudio.click(kind);
},true);
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
function animateSegment(index,duration){return new Promise(resolve=>{const path=paths[index],length=path.getTotalLength();const start=performance.now();function frame(now){const t=Math.min(1,(now-start)/duration),p=path.getPointAtLength(t*length);placePawn([p.x,p.y]);if(t<1)requestAnimationFrame(frame);else resolve();}requestAnimationFrame(frame);});}
async function rollDice(forced) {
  if (busy || !state.turns || Game.daily(state).rolls >= Game.limits.total) return;
  closeModal();
  busy = true;
  fitMap();
  update();
  const faceValue = forced || 1 + Math.floor(Math.random() * 6);
  const event = Game.roll(state, faceValue, content);
  save();
  const dice = $('#dice');
  dice.classList.add('rolling');
  $('#diceCaption').textContent = 'Đang chọn điểm hẹn…';
  const quick = $('#fast').checked || matchMedia('(prefers-reduced-motion: reduce)').matches;
  GameAudio.dice(quick ? .11 : .65);
  for (let index=0; index<(quick ? 3 : 10); index++) {
    face(1 + Math.floor(Math.random() * 6));
    await sleep(quick ? 30 : 65);
  }
  face(faceValue);
  dice.classList.remove('rolling');
  $('#diceCaption').textContent = `${faceValue} nút · Bay qua ${faceValue} điểm`;
  $('#pawn').classList.add('moving');
  for (let step=0; step<faceValue; step++) {
    GameAudio.move(step, quick ? .11 : .47);
    await animateSegment((event.before + step) % stops.length, quick ? 110 : 470);
    update(event.before + step + 1);
  }
  $('#pawn').classList.remove('moving');
  busy = false;
  update();
  $('#pawn').classList.add('landing');
  setTimeout(() => $('#pawn').classList.remove('landing'),600);
  showLanding(event);
}
$('#dice').onclick = () => rollDice();

function showLanding(event) {
  const {stop} = event;
  if (stop.kind === 'continent') {
    showPostcard(event.card, event.duplicate ? 'BƯU THIẾP ĐÃ CÓ' : 'ĐÃ MỞ BƯU THIẾP');
    celebrate(false);
  } else if (stop.kind === 'treasure') {
    const result = event.isTurnPrize ? (event.added ? `+${event.added} lượt đổ` : 'Đã chạm trần lượt hôm nay') : 'Đã lưu trong Quà của tôi';
    modal('Mở kho báu', `<div class="reward-card">${gameIcon('gift')}<h3>${escapeHTML(event.gift.name)}</h3>${event.gift.detail ? '<p>' + escapeHTML(event.gift.detail) + '</p>' : ''}<p>${result}</p></div>`, 'KHO BÁU TẾT · QUÀ MÔ PHỎNG');
    if (!event.isTurnPrize || event.added) celebrate(false);
  } else if (stop.kind === 'quiz') {
    if (state.pendingQuiz) showQuiz();
    else toast('Ô câu hỏi chưa có câu hỏi.');
  } else if (stop.kind === 'briefcase') {
    modal('Bạn có biết?', `<p class="event-tip">${escapeHTML(event.tip || 'Chưa có tin tức cho ô này.')}</p>`, 'VALI TIN TỨC');
  } else {
    toast(`Đã đến điểm ${event.target + 1} · ${stop.region}`);
  }
}

function showQuiz(feedback = '') {
  const quiz = state.pendingQuiz;
  const question = quiz?.questions[quiz.index];
  const status = feedback ? `<p role="status">${escapeHTML(feedback)}</p>` : '';
  if (!question) {
    modal('Hoàn thành trắc nghiệm', status, 'Ô CÂU HỎI');
    return;
  }
  modal('Câu hỏi ' + (quiz.index+1) + '/' + quiz.questions.length, `
    ${status}<p class="event-tip">${escapeHTML(question.prompt)}</p>
    <div class="quiz-options">${question.options.map((option,index) => '<button class="secondary" data-answer="' + index + '">' + escapeHTML(option) + '</button>').join('')}</div>
    <button class="claim" id="skipQuiz">Bỏ qua các câu còn lại</button>`, 'ĐÚNG MỖI CÂU · +1 LƯỢT');
  $$('[data-answer]').forEach(button => button.onclick = () => {
    const result = Game.answer(state,+button.dataset.answer);
    if (!result) return;
    save();
    update();
    showQuiz(result.correct ? (result.added ? 'Chính xác! +1 lượt đổ' : 'Chính xác! Đã chạm trần thưởng hôm nay') : 'Câu trả lời chưa đúng.');
  });
  $('#skipQuiz').onclick = closeModal;
}

function postcardImage(card) {
  return card.image ? `<img class="country-postcard" src="${escapeHTML(card.image)}" alt="Bưu thiếp ${escapeHTML(card.name)}" loading="lazy">` :
    `<div class="country-postcard postcard-text">${gameIcon('album')}<strong>${escapeHTML(card.name)}</strong></div>`;
}

function showAlbum() {
  state.seenCards = [...state.cards];
  save();
  update();
  const collected = Game.cards.filter(card => state.cards.includes(card.id));
  const regions = Object.keys(BoardData.covers);
  modal('Album bưu thiếp', `<p class="modal-sub">Đã mở ${collected.length}/${Game.cards.length} bưu thiếp. Dừng tại một châu để mở bưu thiếp của một quốc gia ở châu đó.</p>
    ${regions.map(region => {
      const group = collected.filter(card => card.region === region);
      return `<section class="continent-album"><div class="continent-cover">
        <img src="${BoardData.covers[region]}" alt="" loading="lazy"><div><h3>${escapeHTML(region)}</h3>
        <p class="modal-sub">${group.length}/${Game.cards.filter(card => card.region === region).length} đã mở</p></div>
      </div>${group.length ?
        `<div class="postcard-countries">${group.map(card => `<button class="secondary" data-card="${escapeHTML(card.id)}">${postcardImage(card)}<span>${escapeHTML(card.name)}</span></button>`).join('')}</div>` :
        '<p class="modal-sub">Chưa mở bưu thiếp.</p>'}</section>`;
    }).join('')}`);
  $$('[data-card]').forEach(button => button.onclick = () => {
    const card = Game.cards.find(item => item.id === button.dataset.card);
    if (card) showPostcard(card);
  });
}

function showPostcard(card, eyebrow = 'BƯU THIẾP DU XUÂN') {
  modal(card.name, `${postcardImage(card)}<p class="modal-sub">${escapeHTML(card.region)}</p>
    <div class="reward-actions"><button id="openAlbum" class="secondary">Mở album</button><button id="sharePostcard" class="primary">Chia sẻ bưu thiếp</button></div>`,eyebrow);
  $('#openAlbum').onclick = showAlbum;
  $('#sharePostcard').onclick = () => shareGame(card);
}

async function shareGame(card) {
  const url = new URL(location.href);
  url.hash = card ? 'postcard=' + encodeURIComponent(card.id) : '';
  const title = card ? 'Bưu thiếp ' + card.name : 'Airdata · Du xuân rinh lộc';
  try {
    if (navigator.share) {
      await navigator.share({title,url:url.href});
      const result = Game.mission(state,'share');
      showMissionResult(result);
    } else {
      await navigator.clipboard.writeText(url.href);
      toast('Đã sao chép link. Chọn “Ghi nhận chia sẻ thử” trong Nhiệm vụ để thử cộng lượt.');
    }
  } catch (error) {
    if (error.name !== 'AbortError') toast('Không thể chia sẻ lúc này.');
  }
}
function showGifts(){state.seenGifts = state.gifts.map(gift => gift.id);save();update();modal('Quà của tôi',`<p class="modal-sub">Đây là quà thử để trải nghiệm luồng nhận thưởng, không có giá trị thanh toán hoặc giao nhận thực tế.</p>${state.gifts.length?state.gifts.map(g=>`<article class="voucher">${gameIcon(g.value?'ticket':'gift')}<div><strong>${g.value?money(g.value):escapeHTML(g.name)}</strong><p>${escapeHTML(g.detail || g.name)}</p><small>${escapeHTML(g.id)} · MÔ PHỎNG</small></div></article>`).join(''):`<div class="empty">${gameIcon('gift')}<p>Những món quà đầu năm đang chờ bạn.<br>Dừng ở kho báu hoặc đạt mốc vòng để nhận nhé.</p><button class="claim" id="giftAlbum">Khám phá album</button></div>`}`);if($('#giftAlbum'))$('#giftAlbum').onclick=showAlbum;}
function showMilestones(){modal('Quà theo vòng bay',`<p class="modal-sub">Bạn đã hoàn thành <strong>${Math.floor(state.steps/stops.length)} vòng</strong>. Các mốc và mức thưởng trong bản thử là minh họa, có thể đổi sau.</p>${Game.milestones.map(m=>`<div class="milestone"><span>${gameIcon('gift')}</span><div><strong>${m.lap} vòng · ${m.value?money(m.value):m.name}</strong><p>${state.claimed.includes(m.lap)?'Đã nhận':Math.floor(state.steps/stops.length)>=m.lap?'Đã mở khóa':'Còn '+(m.lap-Math.floor(state.steps/stops.length))+' vòng'}</p></div><button class="claim ${Math.floor(state.steps/stops.length)>=m.lap&&!state.claimed.includes(m.lap)?'ready':''}" data-milestone="${m.lap}" ${state.claimed.includes(m.lap)||Math.floor(state.steps/stops.length)<m.lap?'disabled':''}>${state.claimed.includes(m.lap)?'Đã nhận':'Nhận quà'}</button></div>`).join('')}`);$$('[data-milestone]').forEach(b=>b.onclick=()=>{const g=Game.claim(state,+b.dataset.milestone);if(g){save();update();celebrate();modal('Đã nhận quà vòng bay!', '<p>' + escapeHTML(g.name) + ' đã được lưu trong Quà của tôi.</p>', 'PHẦN THƯỞNG MÔ PHỎNG');}});}
$('#milestonesBtn').onclick=showMilestones;
function showStop(index) {
  const stop = stops[index];
  const descriptions = {
    plain:'Điểm dừng thường.',
    continent:'Dừng tại đây để mở bưu thiếp của một quốc gia thuộc châu này.',
    treasure:'Dừng tại đây để nhận ngay một quà mô phỏng hoặc một lượt đổ.',
    quiz:'Trả lời tối đa 5 câu trắc nghiệm. Mỗi câu đúng cộng 1 lượt nếu còn hạn mức.',
    briefcase:'Dừng tại đây để mở một tin “Bạn có biết?” trong kho dữ liệu.'
  };
  modal(`Điểm ${index+1} · ${stop.region}`, `<p class="event-tip">${descriptions[stop.kind]}</p>`, stopLabels[stop.kind]);
}
function showHistory(){modal('Nhật ký hành trình',state.history.length?state.history.map(h=>`<div class="history-row">${escapeHTML(h.message)}<small>${new Date(h.time).toLocaleString('vi-VN')}</small></div>`).join(''):'<div class="empty">Chuyến bay đầu tiên đang chờ bạn.</div>');}$('#historyBtn').onclick=showHistory;
function showGuide() {
  modal('Cách chơi', `<div class="guide-step"><span>1</span><div><strong>Đổ xúc xắc</strong><p>Đi theo một vòng qua ${stops.length} điểm. Chỉ điểm dừng cuối lượt mở bưu thiếp hoặc sự kiện.</p></div></div>
    <div class="guide-step"><span>2</span><div><strong>Thu thập bưu thiếp</strong><p>Dừng tại một châu để mở một bưu thiếp của quốc gia thuộc châu đó.</p></div></div>
    <div class="guide-step"><span>3</span><div><strong>Khám phá các ô sự kiện</strong><p>Kho báu tặng quà ngay. Dấu hỏi có tối đa 5 câu và có thể bỏ qua bất kỳ lúc nào. Vali mở tin “Bạn có biết?”.</p></div></div>
    <div class="guide-step"><span>4</span><div><strong>Kiếm lượt trong Nhiệm vụ</strong><p>Hạn mức theo ngày Việt Nam: 30 lượt từ nhiệm vụ, 15 từ câu đúng. Trần tổng cộng và trần gieo đều là 40 lượt/ngày.</p></div></div>
    <section class="audio-settings" aria-label="Điều chỉnh âm thanh"><h3>Nhạc và âm thanh</h3>
      <label>Nhạc nền <input id="musicLevel" type="range" min="0" max="70" value="${Math.round(GameAudio.levels.music*100)}"></label>
      <label>Hiệu ứng <input id="effectsLevel" type="range" min="0" max="100" value="${Math.round(GameAudio.levels.effects*100)}"></label>
    </section>`, 'BẢN CHƠI THỬ');
  $('#musicLevel').oninput = () => GameAudio.setLevels(+$('#musicLevel').value/100,+$('#effectsLevel').value/100);
  $('#effectsLevel').oninput = $('#musicLevel').oninput;
}

function showMissionResult(result) {
  save();
  update();
  const messages = {used:'Đã ghi nhận nhiệm vụ này.', invalid:'Dữ liệu không hợp lệ.', limit:'Đã chạm trần lượt hôm nay.', belowMinimum:'Tổng tiền vé chưa đủ mốc cộng lượt.'};
  toast(result.added ? `Đã cộng ${result.added} lượt đổ.` : messages[result.reason]);
}

function applyDueRevenue() {
  const date = Game.scanDay();
  if (!Object.hasOwn(revenueQueue,date)) return;
  if (!Object.hasOwn(state.events,'revenue:' + date)) return Game.revenue(state,date,revenueQueue[date]);
}

function missionTotals() {
  const summary = Game.daily(state);
  return `Múi giờ Việt Nam · Nhiệm vụ ${summary.mission}/30 · Câu đúng ${summary.quiz}/15 · Tổng thưởng ${summary.earned}/40 · Đã đổ ${summary.rolls}/40`;
}

function showMissions() {
  modal('Nhiệm vụ hằng ngày', `
    <p class="modal-sub" id="missionTotals">${missionTotals()}</p>
    <div class="mission-controls">
      <button id="checkin" class="primary mission-button">${gameIcon('ticket')} <span>Điểm danh</span><strong>+5 lượt</strong></button>
      <button id="shareGame" class="secondary mission-button">${gameIcon('plane')} <span>Chia sẻ game</span></button>
      <button id="recordShare" class="secondary mission-button">${gameIcon('ticket')} <span>Ghi nhận chia sẻ thử</span><strong>+2 lượt</strong></button>
    </div>
    <details><summary>Dữ liệu giao dịch mô phỏng</summary>
      <form id="missionEventForm" class="demo-form">
        <label>Loại giao dịch <select name="type"><option value="sale">Shop đã bán</option><option value="card">Tạo thẻ thành công</option><option value="firstTicket">Xuất vé đầu tiên của F3 mới</option></select></label>
        <label>Mã giao dịch, mã thẻ hoặc mã F3 <input name="identifier" maxlength="120" required></label>
        <button class="secondary">Ghi nhận +1 lượt</button>
      </form>
      <form id="revenueForm" class="demo-form">
        <p class="modal-sub">Quét tổng vé phát hành của hôm trước từ 02:00 giờ Việt Nam. Bản thử chạy quét khi trang đang mở.</p>
        <label>Ngày xuất vé <input name="day" type="date" value="${Game.scanDay()}" required></label>
        <label>Tổng tiền vé (đồng) <input name="amount" type="number" min="0" step="1" required></label>
        <button class="secondary">Lưu tổng tiền vé thử</button>
      </form>
    </details>`, 'LƯỢT BAY · DỮ LIỆU MÔ PHỎNG');
  $('#checkin').onclick = () => showMissionResult(Game.mission(state,'checkin'));
  $('#shareGame').onclick = () => shareGame();
  $('#recordShare').onclick = () => showMissionResult(Game.mission(state,'share'));
  $('#missionEventForm').onsubmit = event => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    showMissionResult(Game.mission(state,data.get('type'),data.get('identifier')));
  };
  $('#revenueForm').onsubmit = event => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const date = data.get('day');
    if (date < Game.scanDay()) {
      toast('Ngày này đã qua kỳ quét.');
      return;
    }
    if (Object.hasOwn(state.events,'revenue:' + date)) {
      toast('Đã quét tổng tiền của ngày này.');
      return;
    }
    revenueQueue[date] = Number(data.get('amount'));
    try { localStorage.setItem(revenueKey,JSON.stringify(revenueQueue)); } catch { storageOK = false; }
    const result = applyDueRevenue();
    if (result) showMissionResult(result);
    else toast('Đã lưu. Sẽ quét khi tới kỳ và trang đang mở.');
  };
}

function validateContent(value) {
  return value && Array.isArray(value.questions) && Array.isArray(value.tips) &&
    value.questions.length <= 500 && value.tips.length <= 500 &&
    value.questions.every(question => question && typeof question.prompt === 'string' && question.prompt.trim() &&
      Array.isArray(question.options) && question.options.length >= 2 && question.options.length <= 6 &&
      question.options.every(option => typeof option === 'string' && option.trim()) &&
      Number.isInteger(question.answer) && question.answer >= 0 && question.answer < question.options.length) &&
    value.tips.every(tip => typeof tip === 'string' && tip.trim());
}

function showContentSettings() {
  modal('Kho dữ liệu F1 thử', `<p class="modal-sub">Nhập JSON có hai danh sách: questions và tips. Với mỗi câu hỏi, answer là vị trí đáp án tính từ 0. Kho này lưu trên trình duyệt hiện tại.</p>
    <form id="contentForm" class="demo-form"><label>Câu hỏi và tin tức<textarea name="content" rows="13" maxlength="250000" required>${escapeHTML(JSON.stringify(content,null,2))}</textarea></label>
    <button class="primary">Lưu kho dữ liệu thử</button></form>`, 'QUẢN TRỊ MÔ PHỎNG');
  $('#contentForm').onsubmit = event => {
    event.preventDefault();
    try {
      const value = JSON.parse(new FormData(event.currentTarget).get('content'));
      if (!validateContent(value)) throw new Error('Invalid content');
      localStorage.setItem(contentKey,JSON.stringify(value));
      content = value;
      toast('Đã lưu kho dữ liệu F1 thử.');
    } catch { toast('Không lưu được. Kiểm tra lại cấu trúc JSON và đáp án.'); }
  };
}

$('#missionsBtn').onclick = showMissions;
$('#contentBtn').onclick = showContentSettings;
$$('[data-tab]').forEach(b=>b.onclick=()=>{if(busy)return;const tab=b.dataset.tab;if(tab==='album')showAlbum();if(tab==='gifts')showGifts();if(tab==='guide')showGuide();});
$('#reset').onclick=()=>{if(busy)return;modal('Bắt đầu hành trình mới?',`<p class="modal-sub">Đưa linh vật về điểm xuất phát và xóa bưu thiếp, quà, lịch sử trên trình duyệt này. Số lượt hiện có và hạn mức hằng ngày vẫn giữ nguyên.</p><div class="reward-actions"><button class="secondary" id="cancelReset">Giữ hành trình</button><button class="primary" id="confirmReset">Chơi lại từ đầu</button></div>`);$('#cancelReset').onclick=closeModal;$('#confirmReset').onclick=()=>{state={...Game.initial(),turns:state.turns,days:state.days,events:state.events};save();update();face(1);placePawn(points[0]);fitMap();closeModal();toast('Đã trở về điểm xuất phát.');};};
function celebrate(big=true){const colors=['#e4ba68','#ec968e','#6ab7b6','#d6caec'];for(let i=0;i<35;i++){const c=document.createElement('i');c.className='confetto';c.style.left=Math.random()*100+'%';c.style.background=colors[i%colors.length];c.style.animationDelay=Math.random()*.5+'s';$('#confetti').append(c);setTimeout(()=>c.remove(),3200);}GameAudio.reward(big);}
face(1);applyDueRevenue();update();placePawn(points[state.steps%stops.length]);requestAnimationFrame(fitMap);save();
if(!storageOK){const warning=document.createElement('div');warning.className='storage-warning';warning.textContent='Trình duyệt đang chặn lưu dữ liệu. Bạn vẫn chơi được, nhưng tiến trình có thể mất khi đóng trang.';document.body.prepend(warning);}
enableSound(true);
function refreshDay() {
  const result = applyDueRevenue();
  if (result) save();
  if (!busy) update();
}
setInterval(refreshDay,30000);
window.addEventListener('focus',refreshDay);

if (state.pendingQuiz) showQuiz();
else if (location.hash.startsWith('#postcard=')) {
  const card = Game.cards.find(item => '#postcard=' + encodeURIComponent(item.id) === location.hash);
  if (card) showPostcard(card);
}
window.demo={get state(){return state;},roll:rollDice,showAlbum,showMilestones};
