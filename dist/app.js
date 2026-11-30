'use strict';
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],money=n=>new Intl.NumberFormat('vi-VN').format(n)+'đ';
const gameIcon=name=>`<img class="game-icon" data-icon="${name}" src="${GameIcons[name]}" alt="" aria-hidden="true" width="48" height="48">`;
const collectionIcon=i=>gameIcon(['piece','ticket','plane','album'][i]);
let state=Game.initial(),busy=false,soundOn=false,storageOK=true;
try{const raw=localStorage.getItem('bgt-tet-demo-v1');if(raw){const data=JSON.parse(raw);if(Game.isValid(data))state=data;}}catch(e){storageOK=false;}
const save=()=>{try{localStorage.setItem('bgt-tet-demo-v1',JSON.stringify(state));}catch(e){storageOK=false;}};
// Original winding layout, painted once in a wider 1536x1024 scene.
const WORLD_WIDTH=2304,WORLD_HEIGHT=1536,MAP_UNIT=1.5;
const labels=[[725,812],[444,692],[393,573],[630,467],[393,394],[525,276],[768,264],[976,306],[1152,400],[1152,554],[1145,694],[960,790]].map(p=>p.map(v=>v*MAP_UNIT));
const points=[[575,805],[486,747],[302,615],[533,515],[516,422],[497,318],[880,252],[1072,318],[1228,464],[1206,597],[1098,748],[869,814]].map(p=>p.map(v=>v*MAP_UNIT));
// Only invisible movement guides. The golden road is part of the illustration.
const nativeLegs=[[[530,785,500,766,486,747]],[[470,730,450,705,441,700],[420,680,350,675,326,655],[307,640,299,628,302,615]],[[301,596,313,583,330,574],[390,552,486,532,533,515]],[[565,508,582,492,595,478],[613,455,570,451,551,441],[536,434,524,427,516,422]],[[499,409,484,399,470,389],[422,368,462,337,497,318]],[[513,301,521,290,524,278],[548,253,603,245,655,236],[690,224,720,222,758,225],[806,226,849,226,880,252]],[[903,272,922,294,957,298],[1007,304,1037,301,1072,318]],[[1104,337,1125,354,1153,381],[1198,390,1241,411,1228,464]],[[1227,497,1206,534,1154,554],[1165,575,1195,584,1206,597]],[[1222,615,1224,643,1209,671],[1199,685,1171,687,1145,694],[1139,715,1114,738,1098,748]],[[1075,765,1047,780,1014,782],[968,798,913,810,869,814]],[[832,824,799,845,764,831],[742,820,733,818,724,821],[710,854,650,842,619,826],[599,819,587,812,575,805]]];
const svg=$('#routeGeometry');
const paths=nativeLegs.map((curves,i)=>{
 const p=document.createElementNS('http://www.w3.org/2000/svg','path');
 p.setAttribute('d','M'+points[i]+' '+curves.map(c=>'C'+c.map(v=>v*MAP_UNIT).join(' ')).join(' '));
 p.id='segment-'+i;p.classList.add('route-segment');p.setAttribute('opacity','0');svg.append(p);return p;
});
const stopContainer=$('#stops');Game.cities.forEach((city,i)=>{const b=document.createElement('button');b.className='stop';b.style.left=labels[i][0]+'px';b.style.top=labels[i][1]+'px';b.setAttribute('aria-label',`Điểm ${i+1}: ${city}`);b.innerHTML=`<span class="stop-name"><small>${String(i+1).padStart(2,'0')}</small> ${city}</span><span class="stop-tip">${city} · ${Game.collections[Game.pools[i]].name}</span>`;b.onclick=()=>{if(!dragMoved&&!busy)showStop(i);};stopContainer.append(b);});
function face(n){const cells={1:[5],2:[1,9],3:[1,5,9],4:[1,3,7,9],5:[1,3,5,7,9],6:[1,3,4,6,7,9]};$('.pips').innerHTML=cells[n].map(i=>`<i class="pip" style="grid-row:${Math.ceil(i/3)};grid-column:${(i-1)%3+1}"></i>`).join('');$('.pips').dataset.face=n;}
let toastTimer;function toast(t){$('#toast').textContent=t;$('#toast').classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('#toast').classList.remove('show'),3500);}
function escapeHTML(t){return String(t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
function modal(title,body,eyebrow='HÀNH TRÌNH DU XUÂN'){if(busy)return;$('#modalTitle').textContent=title;$('#modalBody').innerHTML=body;$('#modalEyebrow').textContent=eyebrow;if(!$('#modal').open)$('#modal').showModal();}
function closeModal(){$('#modal').close();$$('.navbtn').forEach(b=>b.classList.toggle('active',b.dataset.tab==='map'));}
$('#closeModal').onclick=closeModal;$('#modal').addEventListener('click',e=>{if(e.target===$('#modal')){const r=e.target.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)closeModal();}});$('#modal').addEventListener('cancel',()=>{$$('.navbtn').forEach(b=>b.classList.toggle('active',b.dataset.tab==='map'));});
function update(liveSteps=state.steps){const pos=liveSteps%12,laps=Math.floor(liveSteps/12);$('#where').textContent=Game.cities[pos];$('#position').textContent=`Điểm ${String(pos+1).padStart(2,'0')} / 12`;$('#turns').textContent=state.turns;$('#laps').textContent=laps+' vòng';$('#lapProgress').style.width=(liveSteps%12)/12*100+'%';$('#lapText').textContent=`Còn ${12-liveSteps%12} bước để hoàn thành ${laps?'vòng tiếp theo':'vòng đầu'}`;$('#roll').disabled=busy||state.turns===0;$('#dice').disabled=busy||state.turns===0;$('#addBooking').disabled=busy;$('#reset').disabled=busy;$$('[data-tab],#historyBtn,#milestonesBtn,#zoomIn,#zoomOut,#overview,#focus').forEach(b=>b.disabled=busy);$('#roll').textContent=busy?'Đang bay…':state.turns===0?'Hết lượt bay':'Đổ xúc xắc';$$('.stop').forEach((b,i)=>b.classList.toggle('active',i===pos));const next=Game.milestones.find(m=>!state.claimed.includes(m.lap));$('#milestoneTitle').textContent=next?`Quà ${next.lap} vòng bay`:'Đã nhận đủ các mốc quà';$('#milestoneDesc').textContent=next?(laps>=next.lap?'Đã mở khóa · Bấm để nhận':next.value?'Voucher mô phỏng '+money(next.value):next.name):'Tiếp tục sưu tập bưu thiếp';$('#albumBadge').hidden=!Game.collections.some((c,i)=>Game.ready(state,i));$('#miniAlbums').innerHTML=Game.collections.map((c,i)=>`<button class="mini-album" data-album="${i}" ${busy?'disabled':''} aria-label="${c.name}"><span class="mini-icon">${collectionIcon(i)}</span><small>${state.inventory[i].filter(n=>n>0).length}/${c.count} mảnh</small><strong>${c.value/1000}k</strong></button>`).join('');$$('[data-album]').forEach(b=>b.onclick=showAlbum);}
let camera={x:0,y:0,scale:1,fit:1,mode:'follow'},pawnPoint=points[state.steps%12].slice();const vp=$('#viewport'),world=$('#world');
function clampCamera(follow=false){
 const w=vp.clientWidth,h=vp.clientHeight,pad=0;
 camera.x=Math.min(Math.max(camera.x,Math.min(0,w-WORLD_WIDTH*camera.scale)-pad),Math.max(0,(w-WORLD_WIDTH*camera.scale)/2)+pad);
 camera.y=Math.min(Math.max(camera.y,Math.min(0,h-WORLD_HEIGHT*camera.scale)-pad),Math.max(0,(h-WORLD_HEIGHT*camera.scale)/2)+pad);
}
function applyCamera(follow=false){clampCamera(follow);world.style.setProperty('--map-scale',camera.scale);world.style.transform=`translate(${camera.x}px,${camera.y}px) scale(${camera.scale})`;}
function focusPawn(follow=false){
 const anchorX=follow?pawnPoint[0]+40:pawnPoint[0]*.35+labels[state.steps%12][0]*.65;
 const footY=Math.min(vp.clientHeight-10,Math.max(vp.clientHeight*.62,125*camera.scale+8));
 camera.x=vp.clientWidth/2-anchorX*camera.scale;
 camera.y=footY-pawnPoint[1]*camera.scale;applyCamera(follow);
}
function placePawn(p,follow=false){pawnPoint=[p[0],p[1]];$('#pawn').style.left=p[0]+'px';$('#pawn').style.top=p[1]+'px';if(follow||camera.mode==='follow')focusPawn(true);}
function syncCameraMode(){world.dataset.cameraMode=camera.mode;$('.game-shell').dataset.cameraMode=camera.mode;$('#overview').setAttribute('aria-pressed',String(camera.mode==='overview'));$('.map-hint').textContent=camera.mode==='overview'?'Chạm số để xem điểm đến':'Vuốt hoặc kéo để khám phá';}
function startFollow(){
 camera.mode='follow';drag=null;vp.classList.remove('dragging');syncCameraMode();
 camera.fit=Math.max(vp.clientWidth/WORLD_WIDTH,vp.clientHeight/WORLD_HEIGHT);
 camera.scale=Math.max(camera.fit,Math.min(.78,vp.clientWidth/425,(vp.clientHeight-20)/125));
 syncCameraMode();focusPawn(busy);
}
function fitMap(){
 camera.mode='overview';syncCameraMode();camera.fit=Math.max(vp.clientWidth/WORLD_WIDTH,vp.clientHeight/WORLD_HEIGHT);
 camera.scale=camera.fit;camera.x=(vp.clientWidth-WORLD_WIDTH*camera.scale)/2;camera.y=(vp.clientHeight-WORLD_HEIGHT*camera.scale)/2;
 syncCameraMode();applyCamera();
}
function setupCamera(){if(busy||camera.mode==='follow')startFollow();else if(camera.mode==='overview')fitMap();else {camera.fit=Math.max(vp.clientWidth/WORLD_WIDTH,vp.clientHeight/WORLD_HEIGHT);applyCamera();}}
function zoom(by){camera.mode='manual';syncCameraMode();const ns=Math.max(camera.fit,Math.min(1.8,camera.scale*by)),cx=vp.clientWidth/2,cy=vp.clientHeight/2;camera.x=cx-(cx-camera.x)*ns/camera.scale;camera.y=cy-(cy-camera.y)*ns/camera.scale;camera.scale=ns;applyCamera();}
$('#zoomIn').onclick=()=>zoom(1.25);$('#zoomOut').onclick=()=>zoom(.8);$('#focus').onclick=startFollow;$('#overview').onclick=fitMap;
let drag=null,dragMoved=false;vp.addEventListener('pointerdown',e=>{if(busy)return;drag={x:e.clientX,y:e.clientY,cx:camera.x,cy:camera.y};dragMoved=false;});vp.addEventListener('pointermove',e=>{if(!drag)return;const dx=e.clientX-drag.x,dy=e.clientY-drag.y;if(Math.abs(dx)+Math.abs(dy)>6){dragMoved=true;camera.mode='manual';syncCameraMode();if(!vp.hasPointerCapture(e.pointerId))vp.setPointerCapture(e.pointerId);vp.classList.add('dragging');camera.x=drag.cx+dx;camera.y=drag.cy+dy;applyCamera();}});function endDrag(){drag=null;vp.classList.remove('dragging');setTimeout(()=>dragMoved=false,20);}vp.addEventListener('pointerup',endDrag);vp.addEventListener('pointercancel',endDrag);
let resizeTimer;window.addEventListener('resize',()=>{clearTimeout(resizeTimer);resizeTimer=setTimeout(setupCamera,150);});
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
 $('#audioPrompt').hidden=status!=='blocked'||soundOn;
}
function enableSound(value){
 const ready=GameAudio.setEnabled(value);audioContext=GameAudio.context;syncSoundButton();return ready;
}
window.addEventListener('gameaudiochange',syncSoundButton);
$('#sound').onclick=()=>{
 const next=GameAudio.playing?false:(GameAudio.status==='starting'&&audioChosen? !GameAudio.enabled:true);
 audioChosen=true;enableSound(next).then(()=>{if(next&&GameAudio.enabled)GameAudio.click();});
};
$('#audioPrompt').onclick=()=>{audioChosen=true;enableSound(true).then(()=>GameAudio.click());};
function unlockAudio(event){
 if(event.target.closest('#sound,#audioPrompt')||audioChosen||GameAudio.playing)return;
 if(event.type==='keydown'&&!['Enter',' ','ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(event.key))return;
 audioChosen=true;enableSound(true);
}
document.addEventListener('pointerdown',unlockAudio,{capture:true});
document.addEventListener('keydown',unlockAudio,{capture:true});
// Delegation includes controls created later inside dialogs and the gallery.
document.addEventListener('click',event=>{
 const button=event.target.closest('button,summary,input[type="checkbox"]');
 if(!button||button.disabled||button.id==='sound'||button.id==='audioPrompt')return;
 const kind=button.dataset.tab?'nav':/close|cancel|Back/i.test(button.id)?'close':/^(roll|dice)$/.test(button.id)?'roll':'tap';
 GameAudio.click(kind);
},true);
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
function animateSegment(index,duration){return new Promise(resolve=>{const path=paths[index],length=path.getTotalLength();const start=performance.now();function frame(now){const t=Math.min(1,(now-start)/duration),p=path.getPointAtLength(t*length);placePawn([p.x,p.y],true);if(t<1)requestAnimationFrame(frame);else resolve();}requestAnimationFrame(frame);});}
async function rollDice(forced){if(busy)return;if(!state.turns){toast('Bấm “Booking thử” để nhận thêm lượt nhé.');return;}closeModal();busy=true;startFollow();update();if(!audioChosen){audioChosen=true;await Promise.race([enableSound(true),sleep(200)]);}const faceValue=forced||1+Math.floor(Math.random()*6),target=(state.steps+faceValue)%12,pool=Game.pools[target],piece=Math.floor(Math.random()*Game.collections[pool].count);const event=Game.roll(state,faceValue,piece);save();update(event.before);$('#dice').classList.add('rolling');$('#diceCaption').textContent='Đang chọn điểm hẹn…';const quick=$('#fast').checked||window.matchMedia('(prefers-reduced-motion: reduce)').matches;GameAudio.dice(quick?.11:.65);for(let i=0;i<(quick?3:10);i++){face(1+Math.floor(Math.random()*6));await sleep(quick?30:65);}face(faceValue);$('#dice').classList.remove('rolling');$('#diceCaption').textContent=`${faceValue} nút · Bay qua ${faceValue} điểm đến`;startFollow();$('#pawn').classList.add('moving');for(let step=0;step<faceValue;step++){GameAudio.move(step,quick?.11:.47);await animateSegment((event.before+step)%12,quick?110:470);update(event.before+step+1);}$('#pawn').classList.remove('moving');busy=false;update();focusPawn(false);$('#pawn').classList.add('landing');setTimeout(()=>$('#pawn').classList.remove('landing'),600);showReward(event);}
$('#roll').onclick=()=>rollDice();$('#dice').onclick=()=>rollDice();$('#addBooking').onclick=()=>{if(busy)return;state.turns+=2;state.bookings++;Game.note(state,'Booking thử thành công · +2 lượt');save();update();toast('Xuất booking thử thành công · +2 lượt bay');$('#turns').classList.remove('turn-pop');void $('#turns').offsetWidth;$('#turns').classList.add('turn-pop');};
const postcardArt=[
 {name:'Hy Lạp',src:'assets/postcards/greece.jpg'},
 {name:'Ý',src:'assets/postcards/italy.jpg'},
 {name:'Tây Ban Nha',src:'assets/postcards/spain.jpg'},
 {name:'Đức',src:'assets/postcards/germany.jpg'},
 {name:'Anh',src:'assets/postcards/united-kingdom.jpg'},
 {name:'Thổ Nhĩ Kỳ',src:'assets/postcards/turkey.jpg'},
 {name:'Hà Lan',src:'assets/postcards/netherlands.jpg'},
 {name:'Nga',src:'assets/postcards/russia.jpg'},
 {name:'Thụy Điển',src:'assets/postcards/sweden.jpg'},
 {name:'Đan Mạch',src:'assets/postcards/denmark.jpg'}
];
function art(i){return postcardArt[i].src;}
function postcardGallery(){return `<details class="postcard-gallery"><summary>Xem trọn bộ 10 bưu thiếp</summary><p>Khám phá bộ ảnh du xuân cùng linh vật Airdata.</p><div class="postcard-grid">${postcardArt.map((p,i)=>`<button class="postcard-thumb" data-postcard="${i}" aria-label="Xem bưu thiếp ${p.name}"><img src="${p.src}" alt="Linh vật Airdata du xuân tại ${p.name}" loading="lazy" width="1086" height="1448"><span>${p.name}</span></button>`).join('')}</div></details>`;}
function showPostcard(index){
 const p=postcardArt[index];if(!p)return;
 modal('Bưu thiếp '+p.name,`<div class="postcard-view"><img src="${p.src}" alt="Linh vật Airdata du xuân tại ${p.name}" width="1086" height="1448"><button id="backToPostcards" class="secondary">Về bộ bưu thiếp</button></div>`,'DU XUÂN CÙNG AIRDATA');
 $('#backToPostcards').onclick=()=>{showAlbum();$('.postcard-gallery').open=true;const button=$('[data-postcard="'+index+'"]');button.focus();button.scrollIntoView({block:'nearest'});};
}
function puzzle(i){const c=Game.collections[i];return `<div class="puzzle" style="grid-template-columns:repeat(${c.cols},1fr);grid-template-rows:repeat(${c.rows},1fr)">${state.inventory[i].map((n,j)=>{const x=j%c.cols,y=Math.floor(j/c.cols);return `<div class="piece ${n?'':'missing'}" aria-label="Mảnh ${j+1}: có ${n}" style="background-image:url('${art(i)}');background-size:${c.cols*100}% ${c.rows*100}%;background-position:${x/(c.cols-1)*100}% ${y/(c.rows-1)*100}%">${n?`<span class="qty">${j+1} · ×${n}</span>`:''}</div>`;}).join('')}</div>`;}
function showAlbum(){modal('Album bưu thiếp',`<p class="modal-sub">Gom đủ các mảnh khác nhau để đổi quà. Mảnh trùng được giữ cho lần ghép tiếp theo.</p><div class="collection-grid">${Game.collections.map((c,i)=>`<article class="collection">${puzzle(i)}<p class="postcard-caption">Bưu thiếp ${postcardArt[i].name}</p><h3>${collectionIcon(i)} ${c.name}</h3><p>${state.inventory[i].filter(n=>n>0).length}/${c.count} loại mảnh · Đã đổi ${state.redeemed[i]} lần</p><p>Voucher mô phỏng <strong>${money(c.value)}</strong></p><div class="collection-remaining" aria-hidden="true"><i style="width:${state.inventory[i].filter(n=>n>0).length/c.count*100}%"></i></div><button class="claim ${Game.ready(state,i)?'ready':''}" data-claim="${i}" ${Game.ready(state,i)?'':'disabled'}>${Game.ready(state,i)?'Đổi một bộ lấy quà':'Đang sưu tập'}</button></article>`).join('')}</div>${postcardGallery()}`,'SƯU TẬP KHOẢNH KHẮC ĐẦU NĂM');$$('[data-postcard]').forEach(b=>b.onclick=()=>showPostcard(+b.dataset.postcard));$$('[data-claim]').forEach(b=>b.onclick=()=>{const i=+b.dataset.claim,g=Game.redeem(state,i);if(!g)return;save();update();celebrate();showGiftReceipt(g,'collection');});}
function showReward(e){const c=Game.collections[e.pool],newM=Game.milestones.filter(m=>Math.floor(e.after/12)>=m.lap&&!state.claimed.includes(m.lap));const x=e.piece%c.cols,y=Math.floor(e.piece/c.cols);modal('Đã đến '+Game.cities[e.target],`<div class="reward-card"><div class="reward-label">${gameIcon('piece')}${e.duplicate?'MẢNH ĐÃ CÓ · GIỮ CHO BỘ SAU':'ĐÃ NHẬN MẢNH MỚI'}</div><div class="reward-art" style="--piece-aspect:${.75*c.rows/c.cols};background-image:url('${art(e.pool)}');background-size:${c.cols*100}% ${c.rows*100}%;background-position:${x/(c.cols-1)*100}% ${y/(c.rows-1)*100}%"></div><h3>${e.duplicate?'Thêm một mảnh cho lần ghép sau!':'Một mảnh ghép mới!'}</h3><p class="postcard-caption">Bưu thiếp ${postcardArt[e.pool].name}</p><p>${escapeHTML(c.name)} · Mảnh ${e.piece+1}/${c.count} · Hiện có ×${state.inventory[e.pool][e.piece]}</p><p>Đã có ${state.inventory[e.pool].filter(n=>n>0).length}/${c.count} loại mảnh trong bộ.</p>${e.newLaps?`<p><strong>✦ Hoàn thành thêm ${e.newLaps} vòng bay!</strong></p>`:''}${Game.ready(state,e.pool)?'<p><strong>Đủ bộ rồi! Bạn có thể đổi quà ngay.</strong></p>':''}${newM.length?`<button class="claim ready" id="newMilestone">${gameIcon('gift')} Có ${newM.length} mốc quà đang chờ nhận</button>`:''}<div class="reward-actions"><button class="secondary" id="rewardAlbum">Xem bưu thiếp</button><button class="primary" id="continuePlay">${state.turns?'Bay tiếp · '+state.turns+' lượt':'Về bản đồ'}</button></div></div>`,'HẠ CÁNH THÀNH CÔNG · '+e.face+' NÚT XÚC XẮC');$('#rewardAlbum').onclick=showAlbum;$('#continuePlay').onclick=()=>{closeModal();if(state.turns)rollDice();};if($('#newMilestone'))$('#newMilestone').onclick=showMilestones;if(!e.duplicate||e.newLaps)celebrate(false);else GameAudio.reward(false);}
function showGiftReceipt(g, source){
 modal(source==='milestone'?'Đã nhận quà vòng bay!':'Đổi quà thành công!',`<div class="gift-receipt"><div class="receipt-emblem">${gameIcon('gift')}</div><span class="reward-label">PHẦN THƯỞNG MÔ PHỎNG</span><h3>${g.value?'Voucher '+money(g.value):escapeHTML(g.name)}</h3><p>${escapeHTML(g.name)}</p><div class="receipt-ticket"><span>Mã quà mô phỏng</span><strong>${escapeHTML(g.id)}</strong></div><p>Quà đã được lưu vào <strong>Quà của tôi</strong>.</p>${source==='collection'?'<p class="receipt-note">Đã dùng 1 mảnh mỗi loại. Mảnh dư được giữ lại để ghép bộ tiếp theo.</p>':''}<div class="reward-actions"><button id="receiptGifts" class="primary">Xem quà của tôi</button><button id="receiptBack" class="secondary">${source==='milestone'?'Về mốc vòng bay':'Tiếp tục ghép bưu thiếp'}</button></div></div>`,'CHÚC MỪNG BẠN · ĐÓN LỘC ĐẦU NĂM');
 $('#receiptGifts').onclick=showGifts;
 $('#receiptBack').onclick=source==='milestone'?showMilestones:showAlbum;
}
function showGifts(){modal('Quà của tôi',`<p class="modal-sub">Đây là quà thử để trải nghiệm luồng nhận thưởng, không có giá trị thanh toán hoặc giao nhận thực tế.</p>${state.gifts.length?state.gifts.map(g=>`<article class="voucher">${gameIcon(g.value?'ticket':'gift')}<div><strong>${g.value?money(g.value):escapeHTML(g.name)}</strong><p>${escapeHTML(g.name)}</p><small>${escapeHTML(g.id)} · MÔ PHỎNG</small></div></article>`).join(''):`<div class="empty">${gameIcon('gift')}<p>Những món quà đầu năm đang chờ bạn.<br>Ghép bưu thiếp hoặc đạt mốc vòng để nhận nhé.</p><button class="claim" id="giftAlbum">Khám phá album</button></div>`}`);if($('#giftAlbum'))$('#giftAlbum').onclick=showAlbum;}
function showMilestones(){modal('Quà theo vòng bay',`<p class="modal-sub">Bạn đã hoàn thành <strong>${Math.floor(state.steps/12)} vòng</strong>. Các mốc và mức thưởng trong bản thử là minh họa, có thể đổi sau.</p>${Game.milestones.map(m=>`<div class="milestone"><span>${gameIcon('gift')}</span><div><strong>${m.lap} vòng · ${m.value?money(m.value):m.name}</strong><p>${state.claimed.includes(m.lap)?'Đã nhận':Math.floor(state.steps/12)>=m.lap?'Đã mở khóa':'Còn '+(m.lap-Math.floor(state.steps/12))+' vòng'}</p></div><button class="claim ${Math.floor(state.steps/12)>=m.lap&&!state.claimed.includes(m.lap)?'ready':''}" data-milestone="${m.lap}" ${state.claimed.includes(m.lap)||Math.floor(state.steps/12)<m.lap?'disabled':''}>${state.claimed.includes(m.lap)?'Đã nhận':'Nhận quà'}</button></div>`).join('')}`);$$('[data-milestone]').forEach(b=>b.onclick=()=>{const g=Game.claim(state,+b.dataset.milestone);if(g){save();update();celebrate();showGiftReceipt(g,'milestone');}});}
$('#milestonesBtn').onclick=showMilestones;$('.next-gift').onclick=showMilestones;
function showStop(i){const pool=Game.pools[i],c=Game.collections[pool];modal(String(i+1).padStart(2,'0')+' · '+Game.cities[i],`<div class="reward-card"><div class="reward-emblem">${collectionIcon(pool)}</div><h3>${escapeHTML(c.name)}</h3><p>Dừng tại đây để nhận ngẫu nhiên 1 trong ${c.count} mảnh của bộ.</p><p>Ghép đủ bộ để đổi voucher mô phỏng ${money(c.value)}.<br>Đi ngang qua điểm sẽ không phát mảnh.</p>${i===0?'<p><strong>Đây cũng là cổng xuất phát và hoàn thành vòng.</strong><br>Qua cổng tính vòng; chỉ dừng tại đây mới nhận mảnh.</p>':''}<button class="claim" id="stopAlbum">Xem album bưu thiếp</button></div>`,'ĐIỂM HẸN TRÊN HÀNH TRÌNH');$('#stopAlbum').onclick=showAlbum;}
function showHistory(){modal('Nhật ký hành trình',state.history.length?state.history.map(h=>`<div class="history-row">${escapeHTML(h.message)}<small>${new Date(h.time).toLocaleString('vi-VN')}</small></div>`).join(''):'<div class="empty">Chuyến bay đầu tiên đang chờ bạn.</div>');}$('#historyBtn').onclick=showHistory;
function showGuide(){modal('Cùng bắt đầu chuyến du xuân',`<div class="guide-step"><span>1</span><div><strong>Xuất vé để nhận lượt bay</strong><p>Bản thử bắt đầu với 12 lượt. Nút Booking thử cộng 2 lượt và ghi nhận một booking giả lập.</p></div></div><div class="guide-step"><span>2</span><div><strong>Gieo xúc xắc, đến điểm hẹn</strong><p>Ra bao nhiêu nút thì đi bấy nhiêu sân bay. Từ 01, ra 4 thì đến 05. Chỉ điểm dừng cuối phát mảnh.</p></div></div><div class="guide-step"><span>3</span><div><strong>Ghép bưu thiếp, đón quà</strong><p>Đủ các loại mảnh thì đổi một bộ. Mảnh trùng giữ cho lần ghép sau. Ghé lại cùng điểm vẫn nhận mảnh.</p></div></div><div class="guide-step"><span>4</span><div><strong>Trở về Hà Nội để tính vòng</strong><p>Đi qua 12 → 01 là hoàn thành một vòng. Bước dư tiếp tục sang vòng mới. Quà vòng nhận riêng tại mốc 2, 5, 10.</p></div></div><section class="audio-settings" aria-label="Điều chỉnh âm thanh"><h3>Nhạc và âm thanh</h3><p>Chạm nút loa để bật/tắt. Nhạc nền nhỏ hơn hiệu ứng; tự tạm dừng khi rời tab.</p><label>Nhạc nền <input id="musicLevel" type="range" min="0" max="70" value="${Math.round(GameAudio.levels.music*100)}"></label><label>Hiệu ứng <input id="effectsLevel" type="range" min="0" max="100" value="${Math.round(GameAudio.levels.effects*100)}"></label></section><div class="tester-tools"><strong>Thử nhanh các tình huống</strong><p>Các nút sau giúp kiểm tra bản demo; kết quả và tiến trình đều là giả lập.</p><div class="shortcuts"><button id="addTen">＋10 lượt thử</button><button id="fillAlbum">Thử ghép đủ bộ đầu</button><button id="nearGate">Đến trước cổng 1 bước</button></div><p>Gieo một kết quả cụ thể:</p><div class="shortcuts">${[1,2,3,4,5,6].map(n=>`<button data-force="${n}">${n} nút</button>`).join('')}</div></div>`,'CÁCH CHƠI · BẢN THỬ');$('#musicLevel').oninput=()=>GameAudio.setLevels(+$('#musicLevel').value/100,+$('#effectsLevel').value/100);$('#effectsLevel').oninput=$('#musicLevel').oninput;$('#addTen').onclick=()=>{state.turns+=10;Game.note(state,'Cộng 10 lượt thử');save();update();toast('Đã thêm 10 lượt');};$('#fillAlbum').onclick=()=>{state.inventory[0]=state.inventory[0].map(n=>n+1);Game.note(state,'Thử nhanh · nhận đủ bộ Tết sum vầy');save();update();showAlbum();};$('#nearGate').onclick=()=>{state.steps=Math.floor(state.steps/12)*12+11;Game.note(state,'Thử nhanh · đến điểm 12, còn 1 bước qua cổng');save();update();placePawn(points[11]);focusPawn();closeModal();toast('Đang ở Mỹ (12). Gieo thêm 1 bước để qua cổng.');};$$('[data-force]').forEach(b=>b.onclick=()=>rollDice(+b.dataset.force));}
$$('[data-tab]').forEach(b=>b.onclick=()=>{if(busy)return;const tab=b.dataset.tab;if(tab==='map')closeModal();if(tab==='album')showAlbum();if(tab==='gifts')showGifts();if(tab==='guide')showGuide();$$('.navbtn').forEach(n=>n.classList.toggle('active',n.dataset.tab===tab));});
$('#reset').onclick=()=>{if(busy)return;modal('Bắt đầu hành trình mới?',`<p class="modal-sub">Xóa tiến trình thử trên trình duyệt này và bắt đầu lại với 12 lượt. Bạn sẽ mất các mảnh và quà mô phỏng đang có.</p><div class="reward-actions"><button class="secondary" id="cancelReset">Giữ hành trình</button><button class="primary" id="confirmReset">Chơi lại từ đầu</button></div>`);$('#cancelReset').onclick=closeModal;$('#confirmReset').onclick=()=>{state=Game.initial();save();update();face(1);placePawn(points[0]);setupCamera();closeModal();toast('Chào hành trình mới · Bạn có 12 lượt!');};};
function celebrate(big=true){const colors=['#e4ba68','#ec968e','#6ab7b6','#d6caec'];for(let i=0;i<35;i++){const c=document.createElement('i');c.className='confetto';c.style.left=Math.random()*100+'%';c.style.background=colors[i%colors.length];c.style.animationDelay=Math.random()*.5+'s';$('#confetti').append(c);setTimeout(()=>c.remove(),3200);}GameAudio.reward(big);}
face(1);update();placePawn(points[state.steps%12]);requestAnimationFrame(setupCamera);save();
if(!storageOK){const warning=document.createElement('div');warning.className='storage-warning';warning.textContent='Trình duyệt đang chặn lưu dữ liệu. Bạn vẫn chơi được, nhưng tiến trình có thể mất khi đóng trang.';document.body.prepend(warning);}
enableSound(true);
window.demo={get state(){return state;},roll:rollDice,showAlbum,showMilestones};
