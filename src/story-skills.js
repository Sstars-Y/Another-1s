import {voiceOf,ending} from './ending.js';
import {localClues} from './clues.js';
import {lines} from './lines.js';

const fields = ['past','wish','keep','like','dislike','avoid'];
const invites = ['heart','hug','wish','question'];
const sites = ['town','library','coast'];
const skies = ['winter','aurora','dawn'];
const motifs = ['book','umbrella','train','sea','coffee','flower','star'];
const shots = ['wide','rail','pair','lamp','tree','bench','window'];
const pieces = value => value.split('；').filter(Boolean);
const future = /约好.{0,12}(?:去|一起|看)|想约|想请|想回|想抱|想问|下次|改天|有机会|要是能|总有一天|希望|打算|盼着|明年|还没去|许愿|想一起|想去|想看/;
const happened = /去年|前年|那年|那天|上次|当时|曾经|后来|过一次|看了|去过|毕业前|认识了|第一次见/;
const excluded = /没去过|没看过|从没|并没去|不曾|从未|没能去|不是在|并不是|本来想|只是说说/;

// A cue can select what matters among several memories. Check it against
// the complete clause so that e.g. 看海 inside 不想看海 cannot become a wish.
function evidence(memory,clues) {
  const local = localClues(memory);
  const groups = Object.fromEntries(fields.map(k => [k,pieces(local[k])]));
  for (const part of [...groups.past]) {
    if (future.test(part) && !happened.test(part)) {
      groups.past.splice(groups.past.indexOf(part),1);
      groups.wish.push(part);
    }
  }
  const valid = clues && typeof clues==='object' && Object.keys(clues).length===6 &&
    fields.every(k => typeof clues[k] === 'string' &&
    pieces(clues[k]).every(s => memory.includes(s)));
  const marked = {};
  if (valid) for (const key of fields) {
    for (const quote of pieces(clues[key])) {
      const clause = groups[key].find(s => s.includes(quote));
      if (clause) {
        marked[key] ??= quote;
        continue;
      }
      // Accept a model's reading of implicit language when it doesn't
      // contradict an explicit time, preference or prohibition.
      const neutral = groups.past.find(s => s.includes(quote));
      if (!neutral || happened.test(neutral) || excluded.test(neutral)) continue;
      if (key === 'wish' && /等|要|能|吧|可不可以|一起|愿|盼|想|会|去吗|好不好/.test(neutral) ||
          key === 'like' && /心头好|钟情|偏向|中意|着迷/.test(neutral) ||
          key === 'dislike' && /避开|绕开|不碰|接受不了/.test(neutral) ||
          key === 'keep' && /原来|还是那|照原|一如既往/.test(neutral) ||
          key === 'avoid' && /免了|避开|不出现|省去/.test(neutral)) {
        groups.past.splice(groups.past.indexOf(neutral),1);
        groups[key].push(neutral);
        marked[key] ??= quote;
      }
    }
  }
  groups.past = groups.past.filter(s => !excluded.test(s));
  groups.wish = groups.wish.filter(s => !excluded.test(s));
  const blocked = [...groups.dislike,...groups.avoid].join('；');
  return {...groups,marked,blocked};
}

function relationship(memory,facts) {
  const friendly = /室友|舍友|好友|朋友|友情|同桌|闺蜜|同学|兄弟|伙伴|发小|挚友|姐妹/.test(memory.replace(/[男女]朋友|小朋友/g,'')) ||
    /表白|告白|恋爱|暧昧|浪漫|情侣|爱意/.test(facts.blocked);
  const distance = /异地|远距离|两座城|分隔|分开|分别|毕业后|离别|想念|重逢|好久没见/.test(facts.past.join(' '));
  const comfort = /难过|低落|失落|失意|沮丧|压力|辛苦|疲惫|很累|安慰/.test(facts.past.join(' '));
  return {friendly,distance,comfort};
}

// Match places and props independently. 小雨 accompanied by a verb is a
// person, never a reason on its own to add an umbrella.
const themes = {
  library:/图书馆|书店|借书|阅览室|书架|自习室/,
  coast:/海边|海岸|大海|看海|听海|海风|海滩|沙滩|灯塔|海上|海浪|帆船|海岛|潮声/,
  train:/列车|火车|高铁|动车|地铁|站台|车站|末班车|车票|月台/,
  coffee:/咖啡|拿铁|摩卡|热可可|热巧克力|奶茶/,
  rain:/下(?:着|起|了)?(?:小|大)?雨|雨[夜天中声季]|雨伞|撑伞|淋雨|躲雨|大雨|细雨|暴雨/,
  campus:/校园|学校|教室|操场|宿舍|上课|自习|复习|校门/,
  home:/家门|到家|回家|家里|团圆|家人|爸妈/,
  walk:/路灯|街灯|街角|散步|小路|长椅|走路/,
  snow:/下雪|雪地|雪人|初雪|飘雪|雪花|看雪|大雪|落雪/
};
const props = {library:'book',campus:'book',rain:'umbrella',coast:'sea',train:'train',coffee:'coffee'};
const forbidden = {
  book:/书本|书籍|书架|图书馆/,umbrella:/雨伞|伞|下雨|雨天/,train:/列车|车票|火车|车站|高铁/,
  sea:/海边|看海|大海|帆船|灯塔/,coffee:/咖啡|热可可|奶茶/,flower:/玫瑰|鲜花|花束/,star:/礼盒|星星/
};
function topic(text,blocked) {
  return Object.keys(themes).find(t => themes[t].test(text) && !themes[t].test(blocked) &&
    !forbidden[props[t]]?.test(blocked));
}
function atmosphere(text,blocked,fallback) {
  const allowed = skies.filter(s => !({winter:/冬夜|黑夜/,aurora:/极光/,dawn:/清晨|日出|晨曦/})[s].test(blocked));
  const wanted = /日出|天亮|晨曦|清晨|朝霞/.test(text) ? 'dawn' : /极光/.test(text) ? 'aurora' : fallback;
  return allowed.includes(wanted) ? wanted : allowed[0] || 'winter';
}

function plan(facts,mood,design) {
  const {past,wish,like,blocked,marked} = facts;
  const subject = text => topic(text,blocked);
  const chronological = /后来|然后|再后来|之后|毕业|第一次/.test(past.join(''));
  const scenes = past.filter(subject);
  const anchor = !chronological && subject(marked.past) ?
    scenes.find(p => p.includes(marked.past)) : scenes[0];
  const first = subject(anchor) || (mood.distance ? 'distance' : mood.friendly ? 'friend' : 'default');
  const next = scenes.find(p => p !== anchor && subject(p) !== first);
  const station = (mood.distance || /毕业|离别|分别|分开|远行/.test(past.join(''))) && !forbidden.train.test(blocked);
  const middle = subject(next) || (station || mood.distance ? 'distance' : mood.friendly ? 'friend' : first);
  const aim = wish.find(p => p.includes(marked.wish)) || wish.find(subject) || wish[0] || '';
  const last = subject(marked.wish) || subject(aim) || subject(marked.like) || subject(like.join(' ')) ||
    (mood.friendly ? 'friend' : mood.distance ? 'distance' : 'default');
  const fallback = sites.includes(design.site) && !themes[design.site]?.test(blocked) ? design.site : 'town';
  const safeMotif = [design.motif,'star','book','coffee',...motifs].find(m => motifs.includes(m) && !forbidden[m].test(blocked)) || 'star';
  return [first,middle,last].map((theme,i)=>{
    const clause = [anchor || '',next || '',aim][i];
    const rail = theme==='train' || (i===1 && station && !next);
    const site = ['library','campus'].includes(theme) ? 'library' : theme==='coast' ? 'coast' :
      theme==='default' ? fallback : 'town';
    const shot = rail ? 'rail' : theme==='coast' ? 'wide' : i===1 ? (theme==='coffee' || theme==='library' ? 'window' : 'lamp') :
      theme==='coffee' ? 'window' : i===2 ? 'pair' : 'wide';
    const motif = rail ? 'train' : props[theme] || safeMotif;
    const sky = atmosphere(clause,blocked,i===2 ? 'dawn' : design.sky || 'winter');
    return {theme,site,shot,sky,motif,text:''};
  });
}

const palette = {
  酒红:'#8e243d',枣红:'#973f45',砖红:'#af4537',粉红:'#d892ae',玫红:'#b53163',深红:'#a22936',
  藏蓝:'#213a66',浅蓝:'#8acbfa',天蓝:'#6fbde9',深蓝:'#245181',海蓝:'#216794',雾蓝:'#80a6bb',
  墨绿:'#165647',松绿:'#177868',薄荷绿:'#70cfa9',米白:'#ffefcb',奶白:'#fff2dc',
  红:'#d53539',蓝:'#337fbc',绿:'#23866b',青:'#36afa9',橙:'#ef8d36',橘:'#ef8d36',
  黄:'#f6bf47',金:'#e6ad42',粉:'#d892ae',紫:'#9371c4',白:'#fdf6e7',黑:'#252334',灰:'#89899a',棕:'#754426'
};
const colors = Object.keys(palette).join('|');
const clothing = new RegExp('('+colors+')(?:色)?(?:的)?(?:羊毛|毛线|针织)?(围巾|围脖|外套|大衣|头发|长发|短发)','g');
const partNames = {scarf:/围巾|围脖/,coat:/大衣|外套/,hair:/头发|发色/,hat:/帽/,style:/发型|头发/};
function owner(text) {
  const subject = text.match(/左边|右边|左侧|右侧|我(?!们)|她|他|你/g)?.at(-1);
  return ['左边','左侧','我'].includes(subject) ? 0 : 1;
}

function wardrobe(facts,design) {
  const changes = [{},{}];
  const locked = facts.keep.filter(x => /不|别|保持|照旧|原样|保留/.test(x)).join(' ');
  function suggest(i,key,value) {
    if (design.looks?.[i]?.[key] != null || changes[i][key] || partNames[key].test(locked) ||
      /造型|装扮|衣着|衣服/.test(locked) || partNames[key].test(facts.blocked)) return false;
    changes[i][key] = value;
    return true;
  }
  function permitted(name) {
    return !Object.keys(palette).some(color => name.includes(color) && facts.blocked.includes(color));
  }
  for (const phrase of [...facts.like,...facts.past,...facts.wish]) {
    for (const m of phrase.matchAll(clothing)) {
      const key = /围/.test(m[2]) ? 'scarf' : /发/.test(m[2]) ? 'hair' : 'coat';
      if (permitted(m[1])) suggest(owner(phrase.slice(0,m.index)),key,palette[m[1]]);
    }
    if (/贝雷帽|毛线帽/.test(phrase)) suggest(owner(phrase),'hat',phrase.includes('贝雷帽') ? 'beret' : 'knit');
    if (/长发|短发|丸子头/.test(phrase)) suggest(owner(phrase),'style',phrase.includes('丸子头') ? 'bun' : phrase.includes('长发') ? 'long' : 'short');
  }
  // A general colour preference can tint a coat, but never a manually
  // chosen colour or a scarf the sender asked to leave alone.
  for (const phrase of [facts.marked.like,...facts.like].filter(Boolean)) {
    const color = phrase.match(new RegExp('('+colors+')色?(?:$|、|和|系|调)'))?.[1];
    if (color && permitted(color)) suggest(owner(phrase),'coat',palette[color]);
  }
  return changes;
}

function interaction(facts,mood,invite,ink) {
  if (invites.includes(invite) && invite!=='heart') return invite;
  if (ink?.length) return 'heart';
  const desire = facts.wish.join(' ');
  if (mood.friendly || /想问|想约|可不可以|好不好|吗/.test(desire)) return 'question';
  if (/抱住|拥抱|抱一抱|抱抱/.test(desire) && !/抱/.test(facts.blocked)) return 'hug';
  if (desire) return 'wish';
  return mood.distance && !/抱/.test(facts.blocked) ? 'hug' : 'heart';
}

// Use authored lines only. Raw memories, names, model output and instructions
// must not be accidentally copied into a gift. More specific lines need
// multiple pieces of evidence before they can replace the general ones.
function captions(plan,facts,mood,invite,variant) {
  const before = facts.past.join(' '), later = facts.wish.join(' ');
  const [first,middle,last] = plan.map(s=>s.theme);
  const choose = (a,b) => variant%2 ? b : a;
  const line = (theme,part) => choose(...lines[theme][part]);
  let opening = line(first,'past'), link = line(middle,'bridge'), ending = line(last,'wish');
  let note = line(mood.friendly ? 'friend' : last,'note');
  if(first==='library' && /认识|初见|相识|第一次见/.test(before)) {
    opening=choose('一提起图书馆，就想起刚认识你的时候。','还记得吗？我们的故事，是从图书馆开始的。');
  } else if (first==='library') {
    if (/门口/.test(before) && /说去|约好|说要/.test(before) && /一次|一回/.test(before)) {
      opening = choose('说了那么多次去看书，倒是门口那一面最清楚。','图书馆门口那一面，我记到现在。');
    } else if (/复习|自习/.test(before)) {
      opening = choose('一想到复习，就想起和你去图书馆的日子。','图书馆里一起复习的日子，现在倒有点想念了。');
    } else opening = choose('图书馆那一页，我一直舍不得翻篇。','一提起图书馆，我就想起你。');
  }
  if (first==='rain' && /初见|第一次见/.test(before)) {
    opening = choose('第一次见你那天的雨，我一直记得。','一听见雨声，就想起我们初次见面那天。');
  }
  if (middle==='coast' && /日出|朝阳/.test(before)) {
    link = choose('后来一起看的那场海上日出，我想再看一遍。','海边那次日出，谢谢你陪我看。');
  } else if (middle==='train' && /没赶上|错过|没坐上/.test(before)) {
    link = choose('那趟没赶上的车，倒让我记了好久。','想起来了，那次我们没赶上车。');
  } else if (plan[1].shot==='rail' && /毕业/.test(before)) {
    link = /不同的城市|各奔东西|分开|异地/.test(before)
      ? choose('毕业以后，我们的日子就分在了两座城。','毕业那年分开以后，我常常想，下一次见面会在哪儿。')
      : choose('毕业那一页，先替我折个角吧。','一说到毕业，就希望时间走得慢一点。');
  } else if (plan[1].shot==='rail' && mood.distance) {
    link = choose('要是这趟车能开到你那里就好了。','隔得再远，也想亲口跟你说一声圣诞快乐。');
  }
  if (last==='coast' && /海|灯塔/.test(later)) {
    ending = choose('等我们见面，一起去看海吧。','有一天，我想和你并肩站在海边。');
    note = choose('想把下一声圣诞快乐，留到海边当面说。','去看海那天，我想比你早到一会儿。');
  }
  if (last==='library' && /图书馆/.test(later)) {
    ending = choose(first==='library' ? '下次，一起回图书馆吧。' : '下次，一起去图书馆吧。','下次去图书馆，我们一起挑本书吧。');
    note = choose('圣诞快乐。想读哪本书？我帮你找。','下次一起去图书馆，我想听你念一段。');
  }
  const drink = (later+'；'+facts.like.join('；')).match(/热可可|热巧克力|奶茶|拿铁|摩卡/)?.[0];
  if (last==='coffee' && drink) {
    ending = choose('找个不赶时间的下午，一起喝杯'+drink+'吧。','等你有空，我们一起喝杯'+drink+'吧。');
    note = choose('哪天有空？我请你喝'+drink+'，慢慢聊。','圣诞快乐。下次喝'+drink+'，你挑日子好不好？');
  }
  if (mood.comfort && last==='default') note = choose('圣诞快乐。今天先歇一歇，想说话的时候我在。','这个冬天，愿你也能有个什么都不用忙的下午。');
  if (invite==='question' && !note.includes('？')) {
    note = mood.friendly ? choose('圣诞快乐！最近有什么好玩的事，讲给我听听？','哪天有空，出来聊聊近况？') :
      choose('想和你一起过的下一个圣诞，去哪里好呢？','下次见面，想一起做点什么？');
  }
  if (invite==='hug') note = choose('等见面的时候，能不能先抱我一下？','圣诞快乐。这一秒，想给你一个拥抱。');
  return {texts:[opening,link,ending],note};
}

function check(copy,frames) {
  const valid = text => typeof text==='string' && text.trim() && text.length<=48 &&
    !/[\p{Cc}\p{Bidi_Control}\u2028\u2029]/u.test(text);
  if (!valid(copy.note)) throw new TypeError('Invalid story note');
  return frames.map(({site,sky,shot,motif},i)=>{
    const text = copy.texts[i];
    if (!sites.includes(site) || !skies.includes(sky) || !shots.includes(shot) || !motifs.includes(motif) || !valid(text)) {
      throw new TypeError('Invalid story chapter');
    }
    return {site,sky,shot,motif,text};
  });
}

export function composeStory(memory,{clues=null,variant=0,design={},invite='heart',ink=[],voice='auto'}={}) {
  const source = typeof memory==='string' ? memory.trim() : '';
  const facts = evidence(source,clues);
  const mood = relationship(source,facts);
  const tone=voiceOf(source,facts,mood,voice);
  mood.friendly=tone==='friend'||tone==='family';
  mood.comfort=tone==='rest';
  const frames = plan(facts,mood,design);
  const activity = interaction(facts,mood,invite,ink);
  const copy = ending(frames,facts,tone,activity,captions(frames,facts,mood,activity,variant),variant);
  return {
    chapters:check(copy,frames),note:copy.note,invite:activity,
    looks:wardrobe(facts,design)
  };
}
