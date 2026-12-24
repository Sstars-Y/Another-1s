// Keep private memories in the editor. Only authored phrases, never verbatim
// extracts or free-form model output, may pass into the final letter.
const family=/妈妈|爸爸|母亲|父亲|爸妈|家人|奶奶|爷爷|外公|外婆|姥姥|姥爷|弟弟|妹妹|哥哥|姐姐|女儿|儿子/;
const partner=/男朋友|女朋友|爱人|恋人|爱上|情侣|结婚|丈夫|妻子|男友|女友/;
const crush=/暗恋|偷偷喜欢|悄悄喜欢|不敢说|还没表白|没敢说/;
const quiet=/表白|暧昧|告白|恋爱|情侣|牵手|浪漫|爱意/;
export const voices={auto:'随回忆',soft:'含蓄一点',love:'恋人',friend:'朋友',family:'家人',apart:'异地',rest:'陪伴'};

export function voiceOf(source,facts,mood,style){
 const safe=Object.hasOwn(voices,style)?style:'auto';
 if(quiet.test(facts.blocked))return family.test(source)?'family':'friend';
 if(safe!=='auto')return safe;
 if(family.test(source))return 'family';
 if(mood.friendly)return 'friend';
 if(mood.comfort)return 'rest';
 if(crush.test(source))return 'soft';
 if(mood.distance)return 'apart';
 if(partner.test(source))return 'love';
 return 'auto';
}

// A callback to an earlier image can replace a generic ending. Keep dates,
// places and feelings conditional on the source, and respect exclusions.
export function ending(plan,facts,voice,activity,copy,variant){
 const pick=(a,b)=>variant%2?b:a;
 const earlier=facts.past.join(' '),blocked=facts.blocked;
 const [first,,last]=plan.map(s=>s.theme);
 const neutral=['default','distance','friend','home'].includes(last);
 const out={texts:[...copy.texts],note:copy.note};
 const t=out.texts;
 const family=voice==='family',friend=voice==='friend';
 const end=(phrase,question)=>{out.note=activity==='question'?question:phrase};
 const late=first==='library'&&/九点五十九|(?:21|9)[:：]59/.test(earlier)&&/通宵|全天开放|24小时/.test(earlier)
  &&/来接|等我|来找/.test(earlier)&&/十点|22[:：]00/.test(earlier)&&!/时间|图书馆|等我|来接/.test(blocked);
 if(late&&neutral&&!variant&&voice==='auto'){
  out.texts=['那时候，图书馆晚上十点关门。','你总在九点五十九分来等我。','后来，图书馆改成了通宵开放。'];
  end('可你还是九点五十九分就到了。','怎么那天，你还是九点五十九分就到了？');
  for(const [i,shot] of ['wide','lamp','window'].entries())Object.assign(plan[i],{site:'library',shot,motif:'book'});
  return out;
 }
 if(first==='library'&&last==='coast'){
  t[2]=pick('下次见面，一起去看海吧。','下一页，想和你一起翻到海边。');
  end(pick('这回不在书里看海了。一起去吧。','想把我们去看海的那天，夹进书里。'),'下次带哪本书去海边？');
 }else if(first==='rain'&&last==='coast'&&!/伞/.test(blocked)){
  end(pick('去看海那天，要是下雨，伞我来带。','这回去海边，换我把伞往你那边偏。'),'下次一起去看海，我带伞，好吗？');
 }else if(last==='coffee'&&plan[1].shot==='rail'&&/没赶上|错过|没坐上/.test(earlier)){
  end('下次我来盯时间，你慢慢喝。','下次我来盯时间，你慢慢喝，好不好？');
 }else if(neutral){
  if(voice==='family'&&!/回家|家里|到家/.test(blocked)){
   if(['default','home','friend'].includes(first))t[0]=pick('有件事，平时总觉得用不着说。','每回想写封长信，写到最后都很短。');
   if(!['train','coast','library','campus'].includes(plan[1].theme))t[1]=pick('刚才写了很长一段，又一个字一个字删掉了。','有些话，还是得当面说。');
   t[2]=pick('剩下这一句，想先告诉你。','所以这封信，我只留了一句。');
   end(pick('我想家了。也想你了。','下次回家，换我做饭。'),'下次回家，换我做饭，好不好？');
  }else if(voice==='rest'){
   t[1]=pick('今天的事，先放一放吧。','好像有好多人在等你回消息。');
   t[2]=pick('连钟都可以停一下。','我把这边的钟停下了。');
   end(pick('你也可以。今晚不用赶。','这封不用回。睡个好觉。'),'愿意陪我安静地坐一会儿吗？');
  }else if(voice==='soft'){
   t[1]=pick('我想了好几个开场白。','有一句话，我练了好多遍。');
   t[2]=pick('等真的见到你，还是只会说……','要是我又只说了句「圣诞快乐」……');
   end(pick('明天，还能见到你吗？','能不能等一等？我还有后半句。'),'明天，还能见到你吗？');
  }else if(voice==='love'&&!/手|牵/.test(blocked)){
   t[2]=pick('圣诞节到了，我有件事想麻烦你。','这只手，想再借一下。');
   end(pick('把手给我。明年的雪也想和你看。','等明年下雪，再来续借。'),'明年的第一场雪，也牵着手看，好吗？');
  }else if(voice==='apart'){
   t[2]=pick('下次见面，想换一种说晚安的方式。','想把隔着屏幕的那句，留到见面。');
   end(pick('送你到家门口，再说晚安。','晚安。下次想让你听到我的声音。'),'下次见面，我能送你回家吗？');
  }else if(friend){
   if(['friend','default'].includes(first))t[0]=pick('想给你发条消息，挑了半天表情。','又攒了一肚子想讲给你的事。');
   if(['friend','default'].includes(plan[1].theme))t[1]=pick('隔着屏幕，讲起来总少点什么。','打了好长一段，想想还是算了。');
   t[2]=pick('有件事，得等见面才好讲。','我想当面看你笑。');
   end('等见面了，我从头讲给你听。','最近哪天有空？我想边吃边讲。');
  }else if(first==='library'){
   t[2]=pick('有一页我一直没舍得翻过去。','这本书的最后一行，我想读给你听。');
   end(pick('要不要一起往下读？','明天见。后天也见。'),'你愿意跟我接着读吗？');
  }else if(first==='train'){
   t[2]='一直在想，下一张车票要写哪个站。';
   end('就写离你最近的那一站吧。','离你最近的那一站，叫什么名字？');
  }else if(first==='walk'&&/绕远|远路|近路/.test(earlier)&&!blocked.includes('路')){
   t[1]='其实我一直知道哪条路近。';t[2]='那天没告诉你，是因为……';
   end('还想和你多走一会儿。','下次还走那条远路，好吗？');
  }else if(first==='snow'){
   t[2]='下一场雪，我想第一个告诉你。';
   end('这一次，推开窗吧。','推开窗，陪我看一会儿雪好吗？');
  }
 }
 // An invitation written by hand is independent of the inferred relationship.
 if(activity==='hug'&&!family&&!friend&&voice!=='rest'&&first!=='library'&&first!=='train'&&voice!=='apart')out.note=copy.note;
 return out;
}
