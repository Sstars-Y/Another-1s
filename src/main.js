import {streetWeather} from './weathervane.js';
import {touch} from './touch.js';
import {replyText,drawAnswer} from './answer.js';
import {paper} from './paper.js';
import {receiveBox} from './post-office.js';
import {encodeGift} from './gift-codec.js';
import {winter} from './scene.js';
import {frost} from './frost.js';
import {galaxy} from './galaxy.js';
import {magic} from './magic.js';
import {workshop,extrasFrom} from './workshop.js';
import {stroll,samplePins,sampleChapters} from './stroll.js';
import {imagine} from './wish.js';
import {postcard} from './postcard.js';
import {readGift,delivery,loadGiftFile} from './delivery.js';
import {blankDesign,styled} from './studio.js';
import {sin,cos,tau,ease,clamp,mix} from './craft.js';

const $=id=>document.getElementById(id), show=(id,v)=>$(id).hidden=!v;
const text=(id,str)=>{if($(id).textContent!==str)$(id).textContent=str};
const body=document.body,stage=$('stage'),handButton=$('hands');
let failed=false,latest=readGift(),loadNew;
if(!body.dataset.gift)window.addEventListener('hashchange',event=>{
 const prev=new URL(event.oldURL).hash,now=new URL(event.newURL).hash;
 if(prev!==now&&[prev,now].some(v=>/^#(?:winter|parcel)=/.test(v)))location.reload();
});
function unavailable(reason){
 failed=true;window.HandLens?.stop();
 for(const dialog of document.querySelectorAll('dialog[open]'))dialog.close();
 body.dataset.phase='unavailable';show('unavailable',true);
 if(reason)text('reason',reason);
 $('retry').onclick=()=>location.reload();
 paper(latest,reason);
}
for(const id of ['world','galaxy'])$(id).addEventListener('webglcontextlost',()=>unavailable('图形设备暂时中断了。请关闭占用显卡的其他页面，再重新打开小镇。'));
function start(){
let scene;
try{scene=winter($('world'),$('room'))}catch(err){console.warn(err);unavailable();return}
const contact=touch(scene);
const fx=magic($('sky')), fog=frost($('frost'));
const titleHTML=document.querySelector('h1').innerHTML, original=$('intro').innerHTML;
const hero=$('landing'), bottom=document.querySelector('footer');
const phases=['gift','wind','enter','street','clock','frost','reply','stars','bloom','meet','fire','return'];
// Film pacing is independent of interaction speed. Durations sum to 90 seconds.
const lengths=[6,6,5,10,6,10,6,10,7,6,9,9];
// The cue is also the one-tap alternative to performing the gesture.
const cues={
 echo:['继续赴约','张开手掌，继续赴约'],
 gift:['拉开丝带','捏住丝带，向外拉'],
 wind:['画圈或长按上发条','捏合指尖，转动手腕'],
 enter:['上滑进入小镇','张开手掌'],
 street:['去赴约','张开双手去赴约'],
 frost:['沿虚线画半颗心','伸出食指，沿虚线画'],
 stars:['把两颗星拖到一起','双手慢慢靠近']
};
let showUntil=0, lastGesture=-1,previousProgress=0;
let phase='home',index=-1,age=0,progress=0,time=0,film=false,paused=false,filmTime=0,assist=false,lastFire=-1;
let width,height,density,stars=null,tipTimer,opened=false,cam=false,cameraVersion=0,gesturePoints=[],lastSeen=-10,steady='',sustain=0;
let pointer=null,path=[],wrist=null,orbit=0,trailPulse=0,swipeAt=-1,handGap=0,seen=new Set();
let plantedAt=-10,approach=null,gripTime=0;
const durations={clock:5.65,reply:4.3,bloom:7.1,fire:7.4,return:6.25};
const received=latest;
let source=received?encodeGift(received.info,received.custom.looks?received.custom:styled(received.custom,blankDesign())):'';
let info=received?.info||{to:'',from:'',memory:'',note:''},base=received?.custom||imagine(info);
let design=blankDesign(),extra=extrasFrom(base);
if(base.looks)for(const k of Object.keys(design))design[k]=base[k]??design[k];
let custom,visiting=false,inbox=!!received,exploring=false;
opened=inbox;
const memories=stroll($('pins'),$('previous'));
let chapter=-1,chapterStart=0,captionFade=null,spreadUsed=false;
const chapters=()=>opened?extra.chapters:sampleChapters;
const hasLetters=()=>!opened||extra.pins.length>0||extra.history.length>0||extra.snowInk.length>0||extra.pieces.length>0;
let flurry=0;
const lane=streetWeather({tip,enabled:()=>phase==='street'&&chapter<0&&!film&&!failed&&!dialogOpen(),
 snow(){fx.wind();fx.wind();fx.wind();trailPulse=1;flurry=1}});
let completedHeart=[],replayFrame=-1,replyDraft=false;
let seconds=0,stayStart=null,heldBy=null,pressAt=0,restingAngle=0;
const elapsed=sec=>{
 const total=Math.max(1,Math.floor(sec)), min=Math.floor(total/60);
 return (min?min+' 分 ':'')+total%60+' 秒';
};
function applyDesign(){
 custom={...styled(base,design),...extra};
 scene.layout(custom);scene.environment(custom);scene.configure(custom.looks,custom.place);scene.memento(custom.motif);
}
applyDesign();
let target={x:0,y:0},s={snowTime:2,turn:0,wind:0,arrive:0,hug:0,inset:0,contact:0,focus:0,clock:0,look:{x:0,y:0},orbit:0,mode:'heart',pulse:0};
let renderScale=1,slowFrames=0;
function resize(){
 width=Math.max(1,innerWidth);height=Math.max(1,innerHeight);density=Math.min(devicePixelRatio,1.8,Math.sqrt(2400000/(width*height)));
 scene.resize(width,height,density);fx.resize(width,height,density);contact.resize();
 if(renderScale!==1)scene.resolution(renderScale);
 $('frost').width=Math.round(width*density);$('frost').height=Math.round(height*density);
 if(phase==='frost'||phase==='reply')fog.resize();
 stars?.resize(width,height,density);
}
function tip(msg,ms=2800){
 text('tip',msg);$('tip').style.opacity=1;clearTimeout(tipTimer);tipTimer=setTimeout(()=>$('tip').style.opacity=0,ms)
}
// Chapters are temporary views inside the street, not extra film phases.
// Never assign a chapter's setting or prop to the recipient's saved design.
function changeScenery(from,to){
 if(from.site!==to.site||from.sky!==to.sky)scene.environment({site:to.site,sky:to.sky,snow:custom.snow});
 if(from.motif!==to.motif)scene.memento(to.motif);
}
const dissolve=$('dissolve');
let fade;
function transition(next){
 fade?.cancel();fade=null;dissolve.hidden=true;
 if(phase!=='street'||chapter<0||next===chapter||visiting||film||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 const ratio=Math.min(1,1152/Math.max(width,height));
 dissolve.width=Math.round(width*ratio);dissolve.height=Math.round(height*ratio);
 dissolve.getContext('2d').drawImage($('world'),0,0,dissolve.width,dissolve.height);
 dissolve.hidden=false;
 fade=dissolve.animate([{opacity:1},{opacity:0}],{duration:540,easing:'ease-in-out'});
 fade.onfinish=()=>{dissolve.hidden=true;dissolve.width=1;dissolve.height=1};
}
function changeChapter(next){
 if(chapter===next)return;
 transition(next);
 const list=chapters(),current=list[next];
 changeScenery(list[chapter]||custom,current||custom);
 chapter=next;
 chapterStart=film&&current?next*lengths[index]/list.length:age;
 s.shot=current?.shot||null;s.shotTime=0;
 orbit=s.orbit=0;pointer=null;path=[];gripTime=0;plantedAt=-10;
 captionFade?.cancel();captionFade=null;
 if(!current)return;
 const format=n=>String(n).padStart(2,'0');
 text('chapterIndex',format(next+1)+' / '+format(list.length));
 text('chapterText',current.text);
 show('chapterCaption',true);
 if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches){
  captionFade=$('chapterCaption').animate([{opacity:0},{opacity:1}],{duration:360,easing:'ease-out'});
 }
}
function finishChapters(){
 if(chapter<0||film||visiting)return;
 if(!hasLetters()){setPhase('clock');return}
 changeChapter(-1);
 memories.display(opened?extra.pins:samplePins,extra.history);
 sync();
}
function streetCue(){
 if(exploring)return '回到纪念卡';
 if(chapter<0)return cues.street[Number(cam)];
 const label=chapter+1<chapters().length?'下一幕':hasLetters()?'逛逛小镇':'去赴约';
 return cam?'张开双手，'+label:label;
}
function sync(){
 if(failed)return;
 const home=phase==='home',end=phase==='final',outer=home||end;
 body.dataset.phase=phase;hero.hidden=!outer;bottom.hidden=!outer;show('homeActions',home);show('endActions',end);
 contact.sync(home&&opened&&!film?extra.touch:null,()=>{
  if(phase!=='home'||film||visiting||dialogOpen())return;
  const {cx,cy,r}=scene.lens;
  s.focus=1;s.wind=1;setPhase('enter');assist=true;
  fx.warm((cx+r*(extra.touch[0]/127.5-1))/width,(cy+r*(extra.touch[1]/127.5-1))/height);
 });
 show('echoPanel',phase==='echo');
 if(phase==='echo'){
  text('echoCaption',replyText(extra.response,info.from));show('echoInk',!!extra.response.left.length);
 }
 show('keepsakes',outer);show('explore',outer||(!film&&phase==='street'));
 show('importGift',!received&&!opened&&home);
 show('customize',!inbox&&home);show('personal',!inbox);
 show('editCopy',inbox);
 text('midnight','00:00:00');show('midnight',!film&&phase==='fire');
 show('again',end);show('share',end||!inbox&&(opened||extra.pieces.length||extra.snowInk.length||extra.pins.length||JSON.stringify(design)!==JSON.stringify(blankDesign())));
 $('wind').className=inbox?'primary':'plain';
 $('wind').lastElementChild.textContent=inbox?'拆开礼物':opened?'预览故事':'拆开示例礼物';
 $('writeBack').textContent=inbox?'写一封回信':opened?'修改这封信':'制作圣诞礼物';
 const strolling=phase==='street'&&!film&&chapter<0;
 show('pins',strolling);
 lane.sync(strolling&&!visiting,extra.snowInk);
 show('previous',strolling&&extra.history.length>0);
 show('chapterCaption',chapter>=0&&!visiting);
 show('chapterNav',chapter>=0&&!film&&!visiting);
 $('chapterBack').disabled=chapter<=0;
 show('still',!film&&['meet','stay'].includes(phase));
 show('elapsed',phase==='stay');show('stillNote',phase==='stay');
 show('holdActions',phase==='stay');show('meetPrompt',phase==='meet');
 if(phase==='stay'){
  text('stillNote',closingLine());
  if(heldBy===null||heldBy==='hand')grip.lastElementChild.textContent=cam?'张开双手，迎接圣诞':'按住，松手时过零点';
 }
 if(phase==='meet')text('meetPrompt',({hug:'想抱抱你，可以吗？',wish:'愿望许好了。你呢？',question:custom.line,heart:'多出来的这一秒，想怎么过？'})[extra.invite]);
 show('quickOpen',!film&&['gift','wind','enter'].includes(phase));
 show('reset',!outer&&!film);show('hands',!film&&!end&&!!window.HandLens);
 show('snowclock',phase==='clock');show('reel',film);
 body.classList.toggle('film',film);
 if(!film)body.classList.remove('quiet');
 show('controls',!film&&(!!cues[phase]||phase==='meet'||phase==='stay'));
 if(outer){
  if(home){
   document.querySelector('h1').innerHTML=titleHTML;$('intro').innerHTML=original;
   if(inbox){
    $('intro').textContent=(info.to?'致 '+info.to+'\n':'')+(info.from||'有人')+(extra.touch?' 留了一点光，按住它。':extra.response?' 给你寄来了回信。':' 寄来了一份圣诞礼物。');
   }else if(opened){
    $('intro').textContent=(info.to?'写给 '+info.to:'你的圣诞世界')+'\n这一秒，已经为你留好。';
   }
   body.classList.toggle('addressed',opened);
   document.querySelector('.hero .kicker').innerHTML=opened?'<i></i>THE 61<sup>ST</sup> SECOND<i></i>':'<i></i>一份可以走进去的圣诞礼物<i></i>';
   $('intro').classList.remove('long');
   $('personal').querySelector('span').textContent=opened?'继续创作':'制作圣诞礼物';
   $('date').innerHTML='DECEMBER <strong>24</strong><i></i>23:59';
  }else{
   document.querySelector('h1').textContent='圣诞快乐';
   document.querySelector('.hero .kicker').textContent=seconds?'这一秒，我们过了 '+elapsed(seconds):'THE 61ST SECOND';
   const line=closingLine();
   text('intro',line);
   $('intro').classList.toggle('long',line.length>32||line.split('\n').length>2);
   $('date').innerHTML='DECEMBER <strong>25</strong><i></i>00:00';
  }
 }else{
  const cue=cues[phase];
  show('advance',!!cue);
  show('choices',phase==='meet');
  show('track',!!cue&&phase!=='street'&&phase!=='echo');
  if(cue)text('guide',phase==='frost'&&extra.ink.length?'补上右边的半颗心':phase==='street'?streetCue():cue[Number(cam)]);
  $('controls').classList.remove('busy','started');
 }
}
function closingLine(){
 if(opened)return custom.line;
 return '可你还是九点五十九分就到了。';
}
function setPhase(next,overflow=0){
 changeChapter(-1);
 spreadUsed=next==='street'&&chapters().length>0&&steady==='spread';
 if(next==='reply'&&!film&&!assist&&extra.ink.length)completedHeart=fog.answer();
 if(next==='echo'){replayFrame=-1;s.mode=extra.response.mode||'wait'}
 if(phase==='echo'&&next!=='echo'){s.mode='heart';s.hug=s.arrive=s.contact=0}
 phase=next;index=next==='stay'||next==='echo'?9:phases.indexOf(next);age=overflow;progress=0;pointer=null;path=[];assist=false;steady='';sustain=0;wrist=null;handGap=0;
 flurry=0;lastGesture=-1;previousProgress=0;seen.clear();$('tip').style.opacity=0;fx.clear();plantedAt=-10;gripTime=0;
 if(next==='home'||next==='final'){
  film=false;paused=false;filmTime=0;orbit=0;
  slowFrames=0;renderScale=1;scene.resolution(1);
  const end=next==='final';s={...s,wind:+end,turn:0,inset:0,contact:0,focus:0,arrive:+end,hug:+end,orbit:0,clock:+end};
  if(cam)stopHands();if(!end){s.mode='heart';scene.engrave('')}
  $('world').style.filter='';$('room').style.filter='';
 }
 if(next==='street'){
  if(!exploring&&chapters().length){
   if(!film)changeChapter(0);
  }else if(!film)memories.display(opened?extra.pins:samplePins,extra.history);
 }
 if(next==='frost')fog.setInk(extra.ink);
 if(next==='home'||next==='gift'){
  completedHeart=[];seconds=0;stayStart=null;exploring=false;restingAngle=0;
 }
 if(next==='clock')exploring=false;
 if(next==='meet'&&!film){restingAngle=0;heldBy=null}
 if(next==='stay'){
  stayStart={contact:s.contact,arrive:s.arrive,hug:s.hug};
  $('holdSecond').classList.remove('held');
  $('holdSecond').lastElementChild.textContent='按住，松手时过零点';
 }
 if(next!=='stay')heldBy=null;
 if(next==='stars'&&!stars){
   try{stars=galaxy($('galaxy'));stars.resize(width,height,density)}
   catch(err){console.warn(err);unavailable('无法启动星空渲染。请关闭其他占用显卡的页面，检查浏览器图形加速后重试。');return}
 }
 if(next==='fire'){
   $('midnight').style.opacity=0;
   lastFire=-1;
   approach=film?{contact:1,arrive:.674}:{contact:s.contact,arrive:s.arrive,hug:s.hug};
 }
 if(next==='return')scene.engrave(inscription());
 if(next==='gift'){orbit=0;scene.engrave('');s.mode='heart'}
 sync();
}
function advance(overflow=0){
 if(!film){
  if(chapter>=0){
   if(chapter+1===chapters().length)finishChapters();
   else{changeChapter(chapter+1);sync()}
   return;
  }
  if(phase==='street'&&exploring){exploring=false;setPhase('final');return}
  if(phase==='clock'&&opened&&extra.response){setPhase('echo');return}
  if(phase==='echo'||phase==='clock'&&opened){
   setPhase(extra.ink.length||extra.invite==='heart'?'frost':extra.invite==='wish'?'stars':'meet');return;
  }
  if(phase==='reply'&&opened&&extra.invite!=='wish'){setPhase('meet');return}
  if(phase==='stay'){setPhase('fire');return}
 }
 if(index>=0)setPhase(phases[index+1]||'final',overflow);
}
function choose(kind){
 if(phase!=='meet'||film)return;
 s.mode=kind;setPhase('stay');
}
function finishSecond(){
 if(phase!=='stay')return;
 seconds=Math.max(.001,seconds);
 advance();
}
function shortcut(){
 if(film||phase==='home'||phase==='final')return;
 if(phase==='street'||phase==='echo')advance();
 else if(phase==='meet')choose('palm');
 else if(cues[phase]){assist=true;pointer=null;fog.stroke(0,0,false)}
}
const grip=$('holdSecond');
function hold(source){
 if(phase!=='stay'||heldBy!==null)return;
 heldBy=source;pressAt=performance.now();grip.classList.add('held');
 grip.lastElementChild.textContent=source==='hand'?'张开双手，迎接圣诞':'松手，迎接圣诞';
}
function letGo(source,cancel=false){
 if(heldBy!==source)return;
 heldBy=null;grip.classList.remove('held');
 grip.lastElementChild.textContent='按住，松手时过零点';
 if(!cancel&&performance.now()-pressAt>=280)finishSecond();
}
grip.onpointerdown=e=>{
 if(e.isPrimary&&e.button===0){grip.setPointerCapture(e.pointerId);hold(e.pointerId)}
};
grip.onpointerup=e=>letGo(e.pointerId);
grip.onpointercancel=grip.onlostpointercapture=e=>letGo(e.pointerId,true);
grip.oncontextmenu=e=>e.preventDefault();
grip.onclick=e=>{if(e.detail===0)finishSecond()};
$('echoAgain').onclick=()=>{if(phase==='echo')setPhase('echo')};
$('thaw').onclick=finishSecond;
$('linger').onclick=()=>{exploring=true;setPhase('street')};
$('wind').onclick=()=>setPhase('gift');
$('quickOpen').onclick=()=>{
 if(film||!['gift','wind','enter'].includes(phase))return;
 s.focus=1;s.wind=1;s.inset=1;
 setPhase(!chapters().length&&!hasLetters()?'clock':'street');
};
$('advance').onclick=shortcut;
$('chapterBack').onclick=()=>{
 if(chapter>0&&!film&&!visiting){changeChapter(chapter-1);sync()}
};
$('chapterSkip').onclick=finishChapters;
for(const b of $('choices').children)b.onclick=()=>choose(b.dataset.kind);
for(const id of ['reset','again','exit'])$(id).onclick=()=>setPhase('home');
$('auto').onclick=()=>{
 if(cam)stopHands();if(phase==='final')setPhase('home');
 film=true;filmTime=0;showUntil=2.6;paused=false;text('pause','暂停');setPhase('gift')
};
function revealPlayer(){
 if(!film)return;
 showUntil=filmTime+2.6;
 body.classList.remove('quiet');
}
for(const event of ['pointermove','pointerdown','keydown'])document.addEventListener(event,revealPlayer);
$('pause').onclick=()=>{if(film){paused=!paused;revealPlayer();text('pause',paused?'继续':'暂停')}};
for(const b of document.querySelectorAll('.close'))b.onclick=()=>b.closest('dialog').close();
const inscription=()=>[info.from,info.to].filter(Boolean).join('  &  ');
function makeCard({info,custom},personal=false){
 scene.engrave(inscription());
 try{
  const timed=phase==='final'&&seconds>0;
  const autograph=personal&&timed&&completedHeart.length?{left:extra.ink,right:completedHeart}:custom.response;
  const village=custom.pieces?.length||custom.hanging?scene.villagePrint():null;
  return postcard({...info,...custom,scene:timed?scene.moment(restingAngle):scene.square(),
   duration:timed?elapsed(seconds):'',autograph,village});
 }finally{if(phase==='home')scene.engrave('')}
}
const creator=workshop(scene,{
 contact,
 current:()=>({design,base,info,custom,extra,source,inbox,replyDraft,authored:opened,line:closingLine(),
  replyData:inbox&&seconds>0?{mode:s.mode,seconds:Math.min(31536000,Math.max(1,Math.floor(seconds))),
    left:completedHeart.length?extra.ink:[],right:completedHeart}:null}),
 commit:data=>{
  design=data.design;
  if(data.layout){
   Object.assign(extra,data.layout);
   // A personally arranged world must never be mixed with the sample's letters.
   if(!opened&&(extra.pieces.length||extra.snowInk.length||extra.pins.length||JSON.stringify(design)!==JSON.stringify(blankDesign())))opened=true;
  }
  if(data.info){
   info=data.info;base=data.base;extra=data.extra;inbox=inbox&&!data.reply;opened=true;replyDraft=!!data.reply;
   setPhase('home');
  }
  applyDesign();if(opened)latest={info,custom};sync();step(0);
 },
 restore:()=>{if(!failed){applyDesign();resize();step(0)}},
 preview:()=>setPhase('gift')
});
delivery({draftGift:creator.draftGift,present:()=>({info,custom:{...custom,...(!opened&&phase==='final'?{pins:samplePins,chapters:sampleChapters}:{}),line:closingLine()}}),makeCard,tip});
$('importGift').onclick=()=>$('importFile').click();
$('importFile').onchange=async e=>{
 const file=e.target.files[0];e.target.value='';
 if(!file)return;
 const next=await loadGiftFile(file).catch(()=>null);
 if(!next){tip('请选择《第61秒》导出的互动礼物 HTML 文件。');return}
 if(phase!=='home'||opened||dialogOpen())return;
 loadNew(next);
};
loadNew=next=>{
 latest=next;info=next.info;base=next.custom;design=blankDesign();
 if(base.looks)for(const k of Object.keys(design))design[k]=base[k]??design[k];
 extra=extrasFrom(base);opened=true;inbox=true;replyDraft=false;
 applyDesign();source=encodeGift(info,custom);setPhase('home');step(0);
};
const menu=$('journeys');
const travel=scene.journeys(message=>{
 visiting=false;
 if(failed)return;
 if(phase==='home'||phase==='street'&&!exploring)scene.engrave('');
 if(phase==='home')sync();
 if(chapter>=0){changeScenery(custom,chapters()[chapter]);sync()}
 resize();step(0);last=performance.now();
 if(message){text('journeyError',message);menu.showModal()}
 else $('explore').focus({preventScroll:true});
});
async function detectHeadsets(){
 const supported=async mode=>{
  try{return !!await navigator.xr?.isSessionSupported('immersive-'+mode)}catch{return false}
 };
 const [ar,vr]=await Promise.all(['ar','vr'].map(supported));
 show('arMode',ar);show('vrMode',vr);
 text('compatibility',ar&&vr?'':'当前浏览器或设备不支持'+(!ar&&!vr?'平面定位和头显模式':ar?'头显模式':'平面定位')+'。');
}
$('explore').onclick=()=>{
 text('journeyError','');menu.showModal();detectHeadsets();
};
for(const mode of ['ar','vr','camera','tour'])$(mode+'Mode').onclick=()=>{
 if(visiting||failed)return;
 if(cam)stopHands();
 menu.close();contact.stop();lane.stop();visiting=true;pointer=null;$('tip').style.opacity=0;
 if(chapter>=0){changeScenery(chapters()[chapter],custom);sync()}
 scene.engrave(inscription());travel.start(mode,phase==='final'||exploring?s.mode:'hug');
};
window.addEventListener('webglcontextlost',()=>travel.stop(),true);
$('full').onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{tip('当前窗口不支持全屏。')}};
if(!document.fullscreenEnabled)show('full',false);
const dialogOpen=()=>visiting||!!document.querySelector('dialog[open]');
document.addEventListener('keydown',e=>{
 if(failed||dialogOpen()||e.repeat)return;
 if(e.key==='Escape'&&!document.fullscreenElement&&phase!=='home'){setPhase('home');return}
 if(phase==='stay'&&e.code==='Space'&&e.target.tagName!=='BUTTON'){e.preventDefault();hold('keyboard');return}
 if(e.code!=='Space'||(e.target.tagName==='BUTTON'&&e.target.matches(':focus-visible')))return;
 e.preventDefault();
 if(film)$('pause').click();else if(phase==='home')$('wind').click();else if(phase==='final')$('again').click();else shortcut();
});

document.addEventListener('keyup',e=>{if(e.code==='Space')letGo('keyboard')});
function trace(x,y,down,prev){
 if(assist)return;
 if(phase==='frost')fog.stroke(x,y,down);
 if(!down)return;
 const dx=x-prev.x,dy=y-prev.y,l=Math.hypot(dx*width,dy*height);
 if(phase==='stay')restingAngle=Math.max(-.43,Math.min(.43,restingAngle+dx*1.16));
 if(phase==='gift')progress+=l/(Math.min(width,height)*.2);
 if(phase==='wind')progress+=l/(Math.min(width,height)*.89);
 if(phase==='enter')progress+=Math.max(0,-dy)*4;
 if(phase==='street'){
   orbit=clamp((orbit+dx*1.55+.92)/1.84)*1.84-.92;
   path.push([x,y]);if(path.length>600)path.shift()
 }
 if(phase==='frost'){
  const r=Math.min(.27*width,.214*height);
  for(let i=0;i<=28;i++){
   const [gx,gy]=fog.guideAt(i/28);
   if(Math.hypot((gx-x)*width,(gy-y)*height)<.245*r)seen.add(i);
  }
  progress=Math.max(progress,clamp(seen.size/25));
 }
 if(phase==='stars'){
   const close=1-Math.min(1,Math.abs(x-.5)/.25);
   progress=Math.max(progress,close>.88?1:close);
 }
}
function hover(x,y){
 target.x=x*2-1;target.y=y*2-1;
 if(!film)fx.trail(x,y);
}
stage.addEventListener('pointerdown',e=>{
 if(pointer||!e.isPrimary||film||assist||dialogOpen()||e.target.closest('button')||e.button!==0)return;
 const x=e.clientX/width,y=e.clientY/height;
 if(phase==='home'){
  const {cx,cy,r}=scene.lens;
  if(Math.hypot(e.clientX-cx,e.clientY-cy)<r*1.43||e.clientX>cx&&Math.abs(e.clientY-cy)<r){setPhase('gift')}
  return;
 }
 if(phase==='final'){fx.burst(x,y,'heart');return}
 if(phase==='stars'&&(Math.abs(Math.abs(x-.5)-.25*(1-progress))>.15||Math.abs(y-.45)>.25))return;
 pointer={x,y,x0:x,y0:y,id:e.pointerId};path=[[x,y]];stage.setPointerCapture(e.pointerId);trace(x,y,true,pointer);hover(x,y)
});
stage.addEventListener('pointermove',e=>{
 if(dialogOpen()||film||e.target.closest('button'))return;
 const x=e.clientX/width,y=e.clientY/height;hover(x,y);
 const delta=Math.hypot(e.movementX,e.movementY);
 if(delta>8){trailPulse=.85;if(phase==='street'&&time-swipeAt>.35){fx.wind();swipeAt=time}}
 if(pointer?.id!==e.pointerId)return;
 trace(x,y,true,pointer);pointer.x=x;pointer.y=y
});
function drawing(){
 if(path.length>9){
  const [sx,sy]=path[0], last=path.at(-1);
  const closed=Math.hypot(sx-last[0],sy-last[1])<.13;
  const yy=path.map(p=>p[1]),xx=path.map(p=>p[0]);
  if(closed&&Math.max(...yy)-Math.min(...yy)>.09&&Math.max(...xx)-Math.min(...xx)>.05){
    if(Math.max(...yy)+Math.min(...yy)>.99){plantedAt=time;fx.burst(.5,.64,'heart')}
    else fx.stars();
  }
 }
 path=[];
}
function release(e){
 if(!pointer||pointer.id!==e.pointerId)return;
 if(phase==='street'&&e.type==='pointerup')drawing();
 trace(0,0,false,pointer);pointer=null;
 $('controls').classList.remove('busy')
}
stage.addEventListener('pointerup',release);stage.addEventListener('pointercancel',release);stage.addEventListener('lostpointercapture',release);
window.addEventListener('blur',()=>{if(heldBy!==null)letGo(heldBy,true);pointer=null;fog.stroke(0,0,false);oldTip=null;steady='';wrist=null});
stage.addEventListener('pointerleave',()=>{if(!pointer)target={x:0,y:0}});
stage.addEventListener('wheel',e=>{if(phase==='enter'&&!film)progress+=Math.abs(e.deltaY)/500},{passive:true});
function stopHands(){
 if(heldBy==='hand')letGo('hand',true);
 spreadUsed=false;
 cam=false;cameraVersion++;window.HandLens?.stop();gesturePoints=[];wrist=null;oldTip=null;sustain=0;steady='';lastSeen=-10;
 fog.stroke(0,0,false);
 handButton.setAttribute('aria-pressed','false');handButton.querySelector('span').textContent='手势互动';sync()
}
handButton.onclick=()=>{if(cam){stopHands();$('tip').style.opacity=0}else $('gesture').showModal()};
$('enable').onclick=async()=>{
 $('gesture').close();
 const version=++cameraVersion;cam=true;handButton.setAttribute('aria-pressed','true');handButton.querySelector('span').textContent='关闭手势';sync();tip('正在开启摄像头…',8000);
 const fail=err=>{if(failed||version!==cameraVersion)return;stopHands();tip(err?.message||'摄像头不可用，仍可用鼠标继续。',4300)};
 try{
  await window.HandLens.start(g=>{if(version===cameraVersion)onHands(g)},fail);
  if(version===cameraVersion)$('tip').style.opacity=0
 }catch(e){fail(e)}
};
window.addEventListener('pagehide',()=>{if(cam)stopHands()});
let oldTip=null;
function onHands(f){
 if(!cam||dialogOpen()||film||pointer||assist)return;
 const dt=Math.min(.126,time-lastSeen);lastSeen=time;
 gesturePoints=f.hands;
 if(!f.present){fog.stroke(0,0,false);oldTip=null;wrist=null;sustain=0;steady='';lastSeen=-10;path=[];spreadUsed=false;return}
 const {x,y,open,pinch,hands,angle,heart}=f,prev=oldTip||{x,y};
 fx.trail(x,y,true,pinch);target.x=x*2-1;target.y=y*2-1;
 const distance=hands.length>1?Math.hypot(hands[1].x-x,hands[1].y-y):1;
 const pose=heart?'heart':hands.length>1&&distance<.16?'hug':hands.length>1&&distance>.43?'spread':pinch?'pinch':open?'palm':'point';
 if(steady===pose)sustain+=dt;else{steady=pose;sustain=0}
 if(phase==='home'&&pinch&&sustain>.46)setPhase('gift');
 else if(phase==='gift'&&pinch)trace(x,y,true,prev);
 else if(phase==='wind'&&pinch){
   const delta=angle-(wrist??angle);progress+=Math.abs(Math.atan2(sin(delta),cos(delta)))/2.43+dt*.084;trace(x,y,true,prev)
 }else if(phase==='enter'&&(open||pose==='spread'))progress+=dt*1.45;
 else if(phase==='street'){
  orbit=(x-.5)*1.35;
  if(pose!=='spread')spreadUsed=false;
  if(chapter<0&&memories.hover(x*width,y*height,pinch,dt))return;
  if(pinch){path.push([x,y]);if(path.length>600)path.shift()}
  else if(path.length)drawing();
  if(Math.abs(x-prev.x)>.038){fx.wind();trailPulse=.76}
  if(pose==='spread'&&sustain>.85&&!spreadUsed){spreadUsed=true;advance()}
 }else if(phase==='echo'&&open&&sustain>.7&&age>3)advance();
 else if(phase==='frost')trace(x,y,!open,prev);
 else if(phase==='stars'){
   if(hands.length>1){handGap=Math.max(handGap,distance);if(handGap>.24||heart)progress=Math.max(progress,clamp(1-(distance-.098)/Math.max(.2,handGap-.098)))}
   else if(pinch)trace(x,y,true,prev);
 }else if(phase==='meet'&&sustain>.54&&['heart','hug','palm'].includes(pose)){
   choose(pose);hold('hand');
 }else if(phase==='stay'){
   if((pose==='pinch'||pose==='hug'||pose==='heart')&&sustain>.35)hold('hand');
   if(heldBy==='hand'&&age>.65&&sustain>.48&&(pose==='spread'||pose==='point'||(pose==='palm'&&s.mode!=='palm')))letGo('hand');
   else if(heldBy===null&&age>.65&&pose==='spread'&&sustain>.65)finishSecond();
 }
 wrist=pinch?angle:null;oldTip={x,y}
}

function automaticDraw(p){
 // Replay the same stylus path used by the frosted window.
 const [x,y]=fog.guideAt(p);fog.stroke(x,y,true);fx.trail(x,y)
}
function step(dt){
 time+=dt;age+=dt;
 if(film){
  filmTime+=dt;
  while(index>=0&&age>=lengths[index])advance(age-lengths[index]);
  const sec=Math.min(90,Math.floor(filmTime));text('reelTime',Math.floor(sec/60)+':'+String(sec%60).padStart(2,'0')+' / 1:30');
  if(film){
   if(phase==='street'&&chapters().length){
    const next=Math.min(chapters().length-1,Math.floor(age*chapters().length/lengths[index]));
    if(next!==chapter){changeChapter(next);sync()}
   }
   progress=ease((age/lengths[index]-.12)/.75);
   body.classList.toggle('quiet',filmTime>showUntil&&!document.querySelector('#reel :focus-visible, header :focus-visible'));
  }
 }else if(index!==-1){
  if(assist)progress+=dt*(phase==='wind'?.48:phase==='frost'?.52:.82);
  if(pointer&&['wind','gift','enter'].includes(phase))progress+=dt*(phase==='wind'?.35:.64);
  if(phase==='stars'&&progress>.01)progress+=dt*(progress>.66?.26:.052);
  if(phase==='wind'&&cam&&gesturePoints.length&&steady==='pinch'&&time-lastSeen<.22)progress+=dt*.1;
  progress=clamp(progress);
  const duration=durations[phase];
  if((duration&&age>=duration)||(progress>=1&&cues[phase]&&phase!=='street')){
    advance()
  }
 }
 if(gesturePoints.length&&time-lastSeen>.6){gesturePoints=[];oldTip=null;wrist=null;sustain=0;steady='';spreadUsed=false;fog.stroke(0,0,false)}
 if(failed)return;
 const active=index>=0;
 if(phase==='stay'){
  text('elapsed',seconds<1?'0 秒':elapsed(seconds));
  grip.classList.toggle('held',heldBy!==null);
 }
 const p=active?clamp(age/(film?lengths[index]:(durations[phase]||1))):0;
 const frozen=index>=4&&index<=9&&(index!==4||age>=2.65);
 if(!frozen){s.snowTime+=dt*(1+flurry*3.4);flurry*=Math.exp(-dt*1.4)}
 s.pulse=frozen?0:trailPulse;trailPulse*=Math.exp(-dt*2.48);
 if(!film){s.look.x=mix(s.look.x,target.x,1-Math.exp(-dt*3.7));s.look.y=mix(s.look.y,target.y,1-Math.exp(-dt*4))}
 else{s.look.x=s.look.y=0}
 const input=ease(progress);
 s.clockView=phase==='clock'?ease(age/1.04)*(1-ease((p-.78)/.22)):0;
 if(active){
  const focus=phase==='gift'?ease(age/.95):phase==='return'?1-ease((p-.3)/.7):1;
  const wind=index<1?0:index===1?input:1;
  const inset=index<2?0:index===2?input:phase==='return'?1-ease((p-.08)/.8):1;
  s.focus=film?focus:Math.min(focus,s.focus+dt*2.2);
  s.wind=film?wind:Math.min(wind,s.wind+dt*1.9);
  s.inset=film||chapter>=0?inset:Math.min(inset,s.inset+dt*1.48);
  if(chapter>=0)s.shotTime=Math.max(0,age-chapterStart);
  let angle=0;
  if(phase==='street')angle=film&&chapter<0?.63*sin(p*tau):orbit;
  else if(phase==='clock')angle=-sin(Math.PI*p)*.54;
  else if(phase==='stay')angle=restingAngle;
  else if(phase==='fire')angle=sin(Math.PI*p)*.29;
  s.orbit=mix(s.orbit,angle,1-Math.exp(-dt*3));
  s.contact=index<9?0:phase==='meet'?ease(age/3.2):phase==='fire'?mix(approach.contact,1,ease(age/1.42))-.23*ease(p):.77*(1-ease(p*1.55));
  s.arrive=index<9?0:phase==='meet'?.674*ease(age/3):phase==='fire'?mix(approach.arrive,1,ease(age/1.45)):1;
  s.hug=index<10?0:index===10?ease(age/1.5):1;
  if(phase==='echo'){
   const e=extra.response;
   const t=matchMedia('(prefers-reduced-motion: reduce)').matches?4:age;
   s.contact=ease(t/1.7);s.arrive=ease(t/1.95);s.hug=s.mode==='wait'?0:ease((t-.78)/1.4);
   const frame=Math.min(120,Math.floor(t*44));
   if(frame!==replayFrame&&e.left.length){drawAnswer($('echoInk'),e,frame/120);replayFrame=frame}
  }
  if(phase==='stay'){
   s.contact=mix(stayStart.contact,1,ease(age/1.38));
   s.arrive=mix(stayStart.arrive,1,ease(age/1.5));
   s.hug=s.mode==='wait'?0:ease((age-.3)/1.36);
  }
  if(phase==='fire'&&!film)s.hug=s.mode==='wait'?0:mix(approach.hug,1,ease(age/.95));
  s.clock=index<4?0:index===4?.975*ease(age/2.65):index<10?.975:1;
  if(phase==='wind'||phase==='enter'||(index>=3&&!frozen)){
   s.turn+=dt*.54*(phase==='wind'?ease((input-.50)/.22):1);
   if(index===11)s.turn=mix(s.turn,Math.round(s.turn/tau)*tau,ease(p))
  }
 }
 if(s.mode==='wait')s.hug=0;
 if(phase==='street'&&exploring){s.arrive=1;s.hug=s.mode==='wait'?0:1}
 s.bow=phase==='gift'?ease(progress):1;
 s.roses=phase==='street'&&time-plantedAt<7?time-plantedAt:-1;
 s.dim=phase==='gift'?ease(age/.85):phase==='wind'?1-ease((input-.26)/.27):0;
 s.keyClick=phase==='enter'?ease((age-.15)/.45):phase==='return'?1+ease((p-.86)/.12):phase==='final'?2:index>=3?1:0;
 s.snowLevel=phase==='wind'?ease((input-.68)/.18):phase==='gift'?1-s.dim:1+flurry*.58;
 if(phase==='clock'){
  text('snowclock',age<.85?'23:59:57':age<1.75?'23:59:58':age<2.65?'23:59:59':'23:59:60');
  $('snowclock').style.opacity=ease(age/.45)*(1-ease((p-.74)/.23));
 }
 if(phase==='fire'){
  $('midnight').style.opacity=film?0:ease(age/.25)*(1-ease((age-1.52)/.58));
  const count=Math.floor(age/1.17);
  if(age>1.12&&lastFire!==count){
   lastFire=count;
   const j=count-1;fx.burst([.5,.24,.79,.32,.69][j%5]??.5,[.32,.27,.31,.48,.25][j%5]??.32,(s.mode==='heart'||j===0)?'heart':'star');
  }
 }
 if(!film&&cues[phase]){
  const controls=$('controls');
  if(cam&&time-lastSeen<.25&&progress>previousProgress)lastGesture=age;
  previousProgress=progress;
  const busy=assist||!!pointer||(cam&&age-lastGesture<.35);
  controls.classList.toggle('busy',busy);
  controls.classList.toggle('started',progress>0);
  $('track').firstElementChild.style.width=progress*100+'%';
 }
 const fogIsOn=phase==='frost'||phase==='reply';
 let veil=0,cosmos=0;
 if(fogIsOn){
  veil=phase==='reply'?1-ease((p-.78)/.22):ease(age/.82);
  if(phase==='frost'&&(film||assist)&&progress>.001)automaticDraw(progress);
  fog.draw(time,phase==='reply'?ease(age/2.5):-1);
 }
 $('frost').style.opacity=veil;
 if(phase==='stars'||phase==='bloom')cosmos=phase==='stars'?ease(age/.88):1-ease((p-.85)/.15);
 if(phase==='reply')cosmos=ease((p-.77)/.23);
 if(phase==='stars')cosmos=1;
 $('night').style.opacity=cosmos;
 const gal=phase==='stars'||phase==='bloom';
 $('galaxy').style.opacity=gal?cosmos:0;
 if(gal)stars.draw(time,phase==='bloom'?1:progress,phase==='bloom'?clamp(age/5):0);
 const hasControls=!!cues[phase]||phase==='meet'||phase==='stay';
 $('shade').style.opacity=!active?0:phase==='clock'?.72:!film&&hasControls?.84:.16;
 $('world').style.filter=fogIsOn?'blur('+Math.round(veil*6)+'px) brightness(.76)':phase==='clock'&&age>=2.65?'saturate(.56) brightness(.72)':'';
 if(!gal||cosmos<.999)scene.render(s);
 if(phase==='street'&&!film&&chapter<0)memories.render(scene.pins());
 const hold=phase==='street'&&!film&&(pointer||gesturePoints.find(v=>v.pinch||v.open));
 gripTime=hold?gripTime+dt:0;
 const burstTime=phase==='clock'?Math.min(.9,age-1.75):phase==='fire'?.9+age:
  phase==='meet'||phase==='stay'?.9:0;
 fx.draw({time,snow:custom.snow,burstTime,frozen,weather:s.snowTime,phase,wind:s.wind,inset:s.inset,galaxy:cosmos,screenHands:gesturePoints,recipient:info.to,age,mode:s.mode,hold,gripTime});
}
let last=performance.now();
function tick(stamp){
 if(failed)return;
 requestAnimationFrame(tick);
 if(document.hidden||paused||dialogOpen()){last=stamp;return}
 if((phase==='home'||phase==='final')&&!cam&&stamp-last<30)return;
 const dt=Math.max(0,(stamp-last)/1000);last=stamp;
 if(!film&&phase==='stay')seconds+=dt;
 if(index>=0&&phase!=='frost'&&phase!=='reply'&&phase!=='stars'&&phase!=='bloom'&&renderScale>.65&&dt<.15){
  slowFrames=dt>.045?slowFrames+1:Math.max(0,slowFrames-2);
  if(slowFrames>55){slowFrames=0;renderScale=Math.max(.65,renderScale*.82);scene.resolution(renderScale)}
 }
 step(film?dt:Math.min(.16,dt));
}
let resizeTimer;
window.addEventListener('resize',()=>{clearTimeout(resizeTimer);resizeTimer=setTimeout(()=>{
 if(!visiting&&!failed&&!$('studio').open){resize();step(0)}
},105)});
document.addEventListener('visibilitychange',()=>{last=performance.now();if(document.hidden&&cam)stopHands()});
resize();sync();step(0);last=performance.now();requestAnimationFrame(tick);
}
start();
receiveBox(gift=>{
 if(failed){latest=gift;paper(gift)}
 else loadNew(gift);
});
