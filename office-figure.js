/* Generated office figure with continuous, planted-foot presentation rig.
 * Presentation only: no engine, save, random, or financial access. */
(function(w){'use strict';
const previous={render:w.PuppetArt.render,avatar:w.WalkArt.avatar,setMood:w.PuppetArt.setMood,update:w.PuppetArt.update};
const poses={calm:0,think:1,worry:2,happy:3,done:3,relief:0};
const emotions={'🤔':'think','💭':'think','😕':'worry','😟':'worry','😊':'happy','😄':'happy','🎉':'done','💪':'done','✅':'done'};
let serial=0;
const poseTransform=n=>`scale(.625) translate(${-n*384} 0)`;
const officeImage='<image href="office-figure.png" width="1536" height="1024"/>';
const cleanMood=m=>Object.hasOwn(poses,m)?m:'calm';
// A slow in-place walk: a foot remains fixed throughout its support half-cycle.
// Swing uses a smooth zero-velocity lift; no frame swaps or world translation.
function gait(phase,weight=1){
 const leg=offset=>{const t=((phase+offset)%1+1)%1;const q=t<.5?Math.sin(t*2*Math.PI)**2:0;return {lift:12*q*weight,bend:5*q*weight};};
 return {left:leg(0),right:leg(.5),arm:Math.sin(phase*2*Math.PI)*3*weight};
}
function segment(x,y,len,tx,ty,ex,ey){const dx=(ex-tx)/len,dy=(ey-ty)/len;const norm=Math.hypot(dx,dy)||1;const a=dy/norm,b=-dx/norm;return `matrix(${a} ${b} ${dx} ${dy} ${tx-a*x-dx*y} ${ty-b*x-dy*y})`;}
function render(person,job,skill=0,safety=0,done=false,mood='calm'){
 const personId=Number(person);
 const artist=[0,1,2,3].includes(personId)&&job==='artist';
 const office=[0,1,2,3].includes(personId)&&job==='office';
 const kitchen=[0,1,2,3].includes(personId)&&job==='kitchen';
 const courier=[0,1,2,3].includes(personId)&&job==='courier';
 const teacher=[0,1,2,3].includes(personId)&&job==='teacher';
 const police=[0,1].includes(personId)&&job==='police';
 if(!artist&&!office&&!kitchen&&!courier&&!teacher&&!police)return previous.render(person,job,skill,safety,done,mood);
 const filename=police?`police-person${personId}-v1.webp`:teacher?`teacher-person${personId}-v1.webp`:courier?`courier-person${personId}-v1.png`:kitchen?`kitchen-person${personId}-v1.png`:artist
  ?(personId===1?'artist-figure-v1.png':`artist-person${personId}-v1.png`)
  :(personId===0?'office-figure.png':`office-person${personId}-v1.png`);
 const image=officeImage.replace('office-figure.png',filename);
 mood=cleanMood(mood);const id='of'+(++serial),paths={
 body:'M0 0H384V270H244V337H140V270H0Z',
 handL:'M0 270H140V337H0Z',handR:'M244 270H384V337H244Z',
 thighL:'M138 328H193V395H138Z',shinL:'M136 384H193V467H136Z',shoeL:'M130 458H193V505H130Z',
 thighR:'M193 328H248V395H193Z',shinR:'M193 384H250V467H193Z',shoeR:'M193 458H255V505H193Z'
 };
 if(artist||(courier&&[1,3].includes(personId))||((office||kitchen)&&personId===3))Object.assign(paths,{body:'M0 0H384V270H232V337H136V270H0Z',handL:'M0 270H136V356H0Z',handR:'M232 270H384V356H232Z',thighL:'M124 328H183V395H124Z',shinL:'M122 384H183V467H122Z',shoeL:'M118 458H183V505H118Z',thighR:'M183 328H238V395H183Z',shinR:'M183 384H242V467H183Z',shoeR:'M183 458H250V505H183Z'});
 // Police pose sheets share matching hip, knee, ankle and hand positions.
 // The wider shoe masks preserve both complete boots during the swing.
 if(police)Object.assign(paths,{
  body:'M0 0H384V270H248V338H143V270H0Z',
  handL:'M0 264H146V351H0Z',handR:'M246 264H384V351H246Z',
  thighL:'M138 328H197V395H138Z',shinL:'M136 384H195V467H136Z',shoeL:'M121 458H196V505H121Z',
  thighR:'M197 328H254V395H197Z',shinR:'M196 384H258V467H196Z',shoeR:'M196 458H272V505H196Z'
 });
 if(teacher&&personId===1)Object.assign(paths,{
  body:'M0 0H384V418H0Z',
  handL:'M0 250H150V365H0Z',handR:'M235 250H384V365H235Z',
  thighL:'M145 408H190V448H145Z',shinL:'M143 430H190V476H143Z',shoeL:'M137 468H193V505H137Z',
  thighR:'M190 408H235V448H190Z',shinR:'M190 430H238V476H190Z',shoeR:'M187 468H245V505H187Z'
 });
 const part=(key,cls='')=>`<g class="${cls||key}" clip-path="url(#${id}-${key})">${image}</g>`;
 const defs=Object.entries(paths).map(([key,path])=>`<clipPath id="${id}-${key}" clipPathUnits="userSpaceOnUse"><path d="${path}"/></clipPath>`).join('');
 const badges=`${skill?'<g class="figure-skill"><title>技能訓練完成</title><circle cx="94" cy="178" r="7" fill="#eac46d"/><path d="M90 178l3 3 5-6" fill="none" stroke="#705d35" stroke-width="1.6"/></g>':''}${safety?'<g class="figure-safety"><title>安全訓練完成</title><path d="M145 169l7 3v8l-7 5-7-5v-8Z" fill="#639986" stroke="#f7f3df" stroke-width="1"/></g>':''}${done?'<g class="figure-goal"><title>生活目標完成</title><path d="M161 289l3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1Z" fill="#efbd58"/></g>':''}`;
 return `<svg xmlns="http://www.w3.org/2000/svg" class="avatar-art office-figure ${artist?'artist-figure':courier?'courier-figure':teacher?'teacher-figure':police?'police-figure':''}" viewBox="0 0 240 320" role="img" aria-label="${artist?'插畫接案者':kitchen?'餐飲工作者':courier?'外送工作者':teacher?'老師':police?'警察':'行政人員'}${skill?'，技能訓練完成':''}${safety?'，安全訓練完成':''}${done?'，目標完成':''}" data-person="${Number(person)}" data-job="${job}" data-marks="${skill}-${safety}-${done}" data-mood="${mood}"><defs>${defs}<clipPath id="${id}-pose" clipPathUnits="userSpaceOnUse"><rect width="240" height="320"/></clipPath></defs><ellipse class="figure-shadow" cx="120" cy="312" rx="34" ry="4" fill="#304438" opacity=".2"/><g class="figure-rig" visibility="hidden" transform="scale(.625)">${['L','R'].map(side=>`<g class="leg-${side}-upper">${part('thigh'+side)}</g><g class="leg-${side}-lower">${part('shin'+side)}</g><g class="leg-${side}-foot">${part('shoe'+side)}</g>`).join('')}${part('body')}<g class="hand-L">${part('handL')}</g><g class="hand-R">${part('handR')}</g></g><g class="crop" clip-path="url(#${id}-pose)"><g class="figure-pose" transform="${poseTransform(poses[mood])}">${image}</g></g>${badges}</svg>`;
}
function attr(el,key,value){if(el&&el.getAttribute(key)!==String(value))el.setAttribute(key,value);}
function setPose(v,m){v.dataset.mood=cleanMood(m);attr(v.querySelector('.figure-pose'),'transform',poseTransform(poses[v.dataset.mood]));}
function mood(el,m){const v=el?.matches?.('.office-figure')?el:el?.querySelector('.office-figure');if(!v)return false;setPose(v,m);return true;}
function rig(v,p,weight){const g=gait(p,weight),skirt=v.dataset.job==='teacher'&&v.dataset.person==='1',artist=v.dataset.job==='artist'||(v.dataset.job==='courier'&&['1','3'].includes(v.dataset.person))||(['office','kitchen'].includes(v.dataset.job)&&v.dataset.person==='3');for(const [side,x,sign,state] of skirt?[['L',166,1,g.left],['R',213,-1,g.right]]:[['L',artist?155:166,1,g.left],['R',artist?208:217,-1,g.right]]){
 const kneeX=x+sign*state.bend,kneeY=390-state.lift*.45,ankleY=462-state.lift;
 attr(v.querySelector(`.leg-${side}-upper`),'transform',segment(x,332,58,x,332,kneeX,kneeY));
 attr(v.querySelector(`.leg-${side}-lower`),'transform',segment(x,390,72,kneeX,kneeY,x,ankleY));
 attr(v.querySelector(`.leg-${side}-foot`),'transform',`translate(0 ${-state.lift})`);
 }
 attr(v.querySelector('.hand-L'),'transform',`rotate(${g.arm} ${artist?113:124} ${artist?297:274})`);
 attr(v.querySelector('.hand-R'),'transform',`rotate(${-g.arm} ${artist?252:259} ${artist?297:274})`);
}
w.avatarSVG=w.PuppetArt.render=render;
w.PuppetArt.setMood=(el,m)=>{if(!mood(el,m))previous.setMood(el,m);};
w.PuppetArt.update=(el,e)=>{if(!mood(el,emotions[e]||'calm'))previous.update(el,e);};
w.WalkArt.avatar=(x,e='🙂')=>(([0,1].includes(Number(x.career.personId))&&x.career.job==='police')||([0,1,2,3].includes(Number(x.career.personId))&&x.career.job==='teacher')||([0,1,2,3].includes(Number(x.career.personId))&&x.career.job==='courier')||([0,1,2,3].includes(Number(x.career.personId))&&x.career.job==='kitchen')||([0,1,2,3].includes(Number(x.career.personId))&&x.career.job==='office')||([0,1,2,3].includes(Number(x.career.personId))&&x.career.job==='artist'))?`<div class="walk-person-art">${render(x.career.personId,x.career.job,x.training.filter(t=>t.type==='skill').length,x.training.filter(t=>t.type==='safety').length,x.goalPlan.paid,emotions[e]||'calm')}</div>`:previous.avatar(x,e);
// Expose pure geometry for deterministic foot-contact regression checks.
w.OfficeFigureMath={gait,segment};
let phase=0,last=null,blend=0;
const media=matchMedia('(prefers-reduced-motion:reduce)');
function tick(now){const dt=last===null?0:Math.max(0,Math.min(.05,(now-last)/1000));last=now;
 const v=document.querySelector('.stage-person .office-figure');
 if(v){const reduced=media.matches||document.body.classList.contains('flow-reduced');
 const running=!!v.closest('.stage-running')&&!document.hidden&&!document.querySelector('dialog[open],.stage-app[data-held="true"]')&&!reduced;
 blend=reduced?0:Math.max(0,Math.min(1,blend+(running?1:-1)*dt/.2));
 if(running)phase=(phase+dt/1.4)%1;
 const walking=blend>0;attr(v.querySelector('.figure-rig'),'visibility',walking?'visible':'hidden');attr(v.querySelector('.crop'),'visibility',walking?'hidden':'visible');
 if(walking)rig(v,phase,blend);
 }else{blend=0;phase=0;}requestAnimationFrame(tick);
}requestAnimationFrame(tick);
})(window);
