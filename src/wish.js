import {localClues} from './clues.js';
// Every memory has a complete, deterministic offline path. The three voices
// in each set are everyday affection, a small piece of magic, and a keepsake.
const scenes = [
  ['library', 'book', /图书馆|圖書館|书店|书架|阅览室|借书|还书|自习室|library|bookstore/i, [
    '图书馆快关门了。我在门口等你。',
    '给你夹了张雪花书签。翻到哪一页了？',
    '你一翻页，我就忍不住抬头看你。']],
  ['umbrella', 'umbrella', /伞|傘|下雨|小雨|大雨|雨天|雨夜|淋雨|躲雨|雨季|雨声|雨中|雨滴|暴雨|雨巷|rain|umbrella/i, [
    '还是那把伞。再挤一挤？',
    '上次一起撑伞是下雨，这次是下雪。',
    '其实雨早停了。我没舍得收伞。']],
  ['train', 'train', /列车|火车|高铁|动车|地铁|站台|月台|车站|车票|末班车|电车|绿皮车|train|railway|subway/i, [
    '靠窗的座位留给你了。我坐你旁边。',
    '还有两分钟才开车。再抱一会儿吧。',
    '车窗上的雾散了，那半颗心还在。']],
  ['sea', 'sea', /海边|海岸|大海|海滩|海风|海面|海浪|海鸥|海上|沙滩|潮汐|灯塔|看海|沿海|听海|浪花|贝壳|海岛|海水|沙岸|^海$|ocean|beach|seaside/i, [
    '下次去海边，我带热茶。你带我去捡贝壳。',
    '海边下雪了。围巾分你一半。',
    '那天海风真大，合照里我们都眯着眼睛。']],
  ['coffee', 'coffee', /咖啡|拿铁|卡布奇诺|美式|摩卡|奶茶|热可可|可可粉|热巧|奶咖|茶馆|热饮|latte|mocha|coffee|café|cafe/i, [
    '靠窗的位子，两杯热的。等你。',
    '天冷，给你点了热可可。小口喝，还烫呢。',
    '那天聊到咖啡都凉了，还是没聊完。']],
  ['flower', 'flower', /鲜花|玫瑰|雏菊|向日葵|满天星|郁金香|百合|栀子|樱花|桂花|牵牛花|茉莉|牡丹|绣球|蔷薇|花束|花园|花店|花海|送花|开花|买花|种花|捧花|朵花|束花|^花$|flower|roses?/i, [
    '你喜欢的花，今天终于买到了。',
    '买花回来的路上，下了第一场雪。',
    '你送的那枝花，还夹在我书里。']],
  ['campus', 'book', /学校|上课|下课|校园|教室|放学|校门|操场|教学楼|大学|食堂|宿舍|晚自习|同桌|毕业|考试|复习|课本|读书|看书|笔记|campus|school|classroom/i, [
    '下课去操场看雪？今天多走一圈吧。',
    '下课跑那么快，纸条还没递给你呢。',
    '一眼就认出了你。在校门口使劲挥手的那个。']],
  ['scarf', 'star', /围巾|圍巾|手套|毛线|毛衣|织围|scarf|mittens/i, [
    '靠近点，一条围巾够两个人围。',
    '围巾织长了。见面给你多绕一圈。',
    '翻出旧围巾一看，上回你打的结还在。']],
  ['fireworks', 'star', /烟花|焰火|跨年|新年|倒数|倒计时|fireworks/i, [
    '倒数的时候站我旁边吧。数到一，我就回头。',
    '还多一秒。快许愿，我不偷听。',
    '那晚烟花什么样我没看清，光顾着偷看你了。']],
  ['distance', 'train', /异地|远方|相隔|很远|想念|想你|分别|离别|见不到|重逢|机场|航班|机票|长途|时差|千里|distance|airport/i, [
    '下次见面，抱久一点吧。',
    '两边都下雪了。要是我们住对门就好了。',
    '这里下雪了。你那边呢？']],
  ['cat', 'star', /小猫|猫咪|猫猫|橘猫|流浪猫|撸猫|喵|猫爪|小貓|貓咪|kitten/i, [
    '窗边坐得下我们俩，还能给猫留个位置。',
    '猫先踩了雪。小小的一排脚印，拍给你看。',
    '还记得吗？你在那个墙角蹲下，跟小猫说晚安。']],
  ['dog', 'star', /小狗|狗狗|遛狗|柴犬|金毛|狗子|柯基|小犬|puppy/i, [
    '圣诞夜一起遛狗吧。我左手牵绳，右手牵你。',
    '小狗一绕圈，牵引绳就把我俩拴一起了。',
    '看见雪地上的爪印，又想和你去遛狗了。']],
  ['cinema', 'star', /电影|电影院|首映|放映|散场|银幕|影院|movie|cinema/i, [
    '圣诞夜那场电影，陪我坐到字幕放完吧。',
    '那晚电影还有个彩蛋。走出影院，雪刚好落下来。',
    '结尾忘了。记得你笑得肩膀直抖。']],
  ['home', 'star', /家里|回家|爸妈|爸爸|妈妈|奶奶|爷爷|外婆|外公|团圆|家人|故乡|home|family/i, [
    '我争取天黑前到家。晚上一起吃热汤面吧。',
    '把星星挂在窗边吧。拐进巷子就能看见。',
    '到楼下了。看见你留的灯了。']],
  ['walk', 'star', /散步|路灯|小路|过马路|斑马线|街角|长街|牵手|回去的路|walk/i, [
    '慢点走。到下一盏路灯底下，雪看得更清楚。',
    '回去绕了点路，我故意的。想多牵一会儿你的手。',
    '那条小路，哪块砖会晃，我还记得。']],
  ['christmas', 'star', /圣诞|平安夜|圣誕|聖誕|麋鹿|铃铛|礼物|christmas|xmas/i, [
    '今年圣诞树顶那颗星你来挂，我给你扶凳子。',
    '先别松手。平安夜还有一秒。',
    '把客厅的灯关了吧。只留树上的小灯。']],
  ['snow', 'star', /雪|冬天|雪人|冬日|冰面|冬季|snow|winter/i, [
    '下雪了。第一件事，想扯扯你的袖子。',
    '第一片雪落你肩上了。别动，我拍一张。',
    '回去的时候，我们踩着来时的脚印走。']],
  ['star', 'star', /.*/, [
    '今晚想挨着你坐，等街灯亮起来。',
    '我偷偷多拧了一格发条。再陪我一会儿吧。',
    '那条街又挂上灯了。一起去走走？']]
];

const palette = {
  book:'#f4b547', umbrella:'#f87178', train:'#ef7160', sea:'#70dfdb',
  coffee:'#eba65e', flower:'#fa86a7', star:'#ffbf49'
};
const shades = [
  [/红|紅|绯|赤|red/i,'#ed4b4d'], [/粉|樱色|pink/i,'#ff91b6'],
  [/蓝|藍|blue/i,'#76caff'], [/绿|綠|青色|green/i,'#50cf94'],
  [/紫|薰衣草|purple/i,'#be94ff'], [/橘|橙|orange/i,'#ff883f'],
  [/黄|金色|gold|yellow/i,'#ffbf49'], [/白|米色|white/i,'#ffefcb'],
  [/黑|灰色|black|grey|gray/i,'#565376'], [/棕|褐|brown/i,'#b67550']
];

const combinations = [
  ['library umbrella','图书馆门口等你。今天我带伞了。'],
  ['library snow','碰了碰你的胳膊。快看，图书馆外面下雪了。'],
  ['library scarf','图书馆门口风大。我给你带了围巾。'],
  ['campus umbrella','下课先别走远。我带了伞，来接你。'],
  ['train sea','坐火车去海边吧。想和你看雪落进海里。'],
  ['train distance','这次来接我吧。想一下车就见到你。'],
  ['train coffee','两杯热咖啡，两个靠窗的座位。坐慢车去看雪吧。'],
  ['library coffee','图书馆门口，老位置。给你带了杯热的。'],
  ['sea coffee','去海边喝杯咖啡吧。坐到日落。'],
  ['train scarf','火车刚停，我就认出了你那条围巾。'],
  ['coffee scarf','围巾上的雪还没化。拿这杯热的暖暖手。'],
  ['sea scarf','海边风大。靠过来，围巾分你一半。'],
  ['sea umbrella','下回去海边，带一把伞就行。两把离得太远了。'],
  ['umbrella scarf','伞归我撑。围巾借我一半？'],
  ['coffee snow','刚吹散杯口的热气，就看见窗外飘下第一片雪。'],
  ['coffee christmas','圣诞夜去喝拿铁吧。比比谁的奶泡胡子更白。'],
  ['train snow','车窗外下雪了。到下一站，能不能慢一点？'],
  ['christmas snow','树下那块雪还没人踩。留给你画心。'],
  ['scarf snow','围巾上沾了雪。别动，我帮你掸掉。'],
  ['umbrella snow','上次在伞底下听雨。今天听雪。'],
  ['campus snow','操场上落了层新雪。去踩脚印吧。'],
  ['flower christmas','挑了好久，这束花最像你。圣诞快乐。']
];
const personal = ({to,from}, line) => [to,from].some(value => {
  const name = String(value ?? '').trim();
  return name && line.includes(name);
});

function compose(input) {
  const raw = String(input.memory ?? '').trim() || String(input.note ?? '').trim();
  const inputText = raw.normalize('NFKC').slice(0,1200);
  const cues = localClues(inputText);
  const text = [cues.past,cues.like,cues.wish].filter(Boolean).join('，')
    .replace(/小雨(?=和我|跟我|陪|说|想|给|在|喜欢|希望|一起)/g,'');
  const matches = scenes.filter(([tag,,re]) => tag !== 'star' && re.test(text) && !re.test(cues.avoid+' '+cues.dislike));
  const [tag, motif,, voices] = matches[0] || scenes.at(-1);
  const tags = matches.length ? matches.map(row=>row[0]) : [tag];
  const pair = combinations.find(([keys])=>keys.split(' ').includes(tag) && keys.split(' ').every(k=>tags.includes(k)));
  const scarfPhrase = text.match(/(?:粉红|粉紅|红|紅|赤|粉|蓝|藍|绿|綠|青|紫|橘|橙|黄|金|白|米|黑|灰|棕|褐)(?:色|色的|的)?(?:毛线|羊毛|针织)?(?:围巾|圍巾|手套|毛衣)/)?.[0];
  const colorText = (scarfPhrase || text).replace(/粉[红紅]/g,'粉').replace(/白天|明白|表白|黑夜|黄金|青色的天/g,'');
  const negative = (cues.dislike+' '+cues.avoid).replace(/表白|明白/g,'');
  const scarf = shades.find(([re])=>re.test(colorText)&&!re.test(negative))?.[1] || palette[motif];
  const hasNote = typeof input.note === 'string' && input.note.length > 0;
  let seed = 0;
  for (const ch of text) seed = (seed*31+ch.codePointAt(0))>>>0;
  let chosen = pair?.[1] || voices[seed%3];
  if (personal(input,chosen)) {
    chosen = [...voices,...scenes.at(-1)[3],...scenes.flatMap(s=>s[3])].find(s=>!personal(input,s)) || chosen;
  }
  return {result:{line:hasNote ? input.note : chosen, motif, scarf}, hasNote, tags, voices, pair:pair?.[1]};
}

export function imagine(input = {}) {
  return compose(input).result;
}
