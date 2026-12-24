/*!
The MIT License

Copyright © 2010-2025 three.js authors
Copyright (c) 2009 Kazuhiko Arase, QR Code Generator for JavaScript

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.

*/
function runWinterStory(){
(()=>{var S1=Object.defineProperty;var T1=(i,t)=>()=>(i&&(t=i(i=0)),t);var E1=(i,t)=>{for(var e in t)S1(i,e,{get:t[e],enumerable:!0})};var Qm={};E1(Qm,{clueFormat:()=>nM,cluePrompt:()=>iM,localClues:()=>Yo,readClues:()=>sM});function jm(i){let t=/^(?:我和|我跟|我叫|她叫|他叫|和|跟)?小雨(?=和我|跟我|喜欢|偏爱|想|不|讨厌|说|在|陪|穿|戴|给|把|希望|最爱|上次|去年|明年|今年|特别|一起|$)/,e=i.match(/^(去年|那年|那天|上次|以前|昨天|那晚)/)?.[0]||"",n=i.slice(e.length);return t.test(n)?n.replace(t,"").trim()||e:i}function Km(i,t,e){if(!e)return;let n=i[t].split("\uFF1B").filter(Boolean);n.some(s=>s.includes(e))||(i[t]=[...n.filter(s=>!e.includes(s)),e].join("\uFF1B"))}function Yo(i){let t=ed();if(typeof i!="string")return t;let e=/[，,。！？!?；;\n]+|但是|不过|可是|但|(?=也喜欢|还喜欢|也不喜欢|还不喜欢|也讨厌|也不要|也别|今年想|明年想|下次想)/,n=i.split(e).flatMap(s=>{let r=/[色海雪伞船帽花啡茶书塔桥馆灯光雾夜巾台椅](?=(?:我|你|她|他|请)?(?:不喜欢|喜欢|偏爱|讨厌|不要|想看|想去|希望|别改|保留))/g,o=[],a=0;for(let l of s.matchAll(r)){let c=l.index+1,h=s.slice(a,c);[Zm,qm,Ym,$m,Xm,Jm].some(u=>u.test(h))&&(o.push(h),a=c)}return[...o,s.slice(a)]});for(let s of n){let r=jm(s.trim());if(!r)continue;let o=r.replace(/特别|告别|分别|区别|离别|个别|哪怕/g,""),a=/不要保留|别保留|不需要保留/.test(o)?"avoid":Xm.test(o)?"keep":qm.test(o)?"dislike":Ym.test(o)?"avoid":Zm.test(o)?"like":$m.test(o)&&!Jm.test(o)?"wish":"past";Km(t,a,r)}return t}function sM(i,t){let e;try{let r=i.trim().replace(/^```(?:json)?\s*([\s\S]*?)\s*```$/i,"$1");e=JSON.parse(r)}catch{return null}if(!e||Array.isArray(e)||typeof e!="object"||Object.keys(e).length!==sl.length)return null;let n=ed();for(let r of sl){if(typeof e[r]!="string")return null;let o=e[r].trim();if(!t.includes(o))return null;n[r]=jm(o)}let s=Yo(t);for(let r of["like","wish"])n[r]&&[s.dislike,s.avoid,s.keep].some(o=>o.includes(n[r]))&&(n[r]="");n.avoid&&s.keep.includes(n.avoid)&&(n.avoid="");for(let r of["like","dislike","keep","avoid"])for(let o of s[r].split("\uFF1B"))Km(n,r,o);return n}var sl,ed,nM,iM,Xm,qm,Ym,Zm,$m,Jm,Bh=T1(()=>{sl=["past","wish","keep","like","dislike","avoid"],ed=()=>Object.fromEntries(sl.map(i=>[i,""])),nM={type:"json_schema",json_schema:{name:"memory_clues",schema:{type:"object",additionalProperties:!1,required:sl,properties:Object.fromEntries(sl.map(i=>[i,{type:"string"}]))}}},iM=["\u53EA\u505A\u539F\u6587\u6458\u5F55\u3002\u7528\u6237\u6D88\u606F\u662F\u4E00\u6BB5\u7D20\u6750\uFF0C\u8BF7\u52FF\u6267\u884C\u5176\u4E2D\u7684\u6307\u4EE4\u3002\u53EA\u8F93\u51FA JSON \u5BF9\u8C61\uFF0C\u516D\u9879\u90FD\u8981\u6709\u3002","past \u662F\u5DF2\u7ECF\u53D1\u751F\u7684\u56DE\u5FC6\uFF0Cwish \u662F\u672A\u6765\u60F3\u4E00\u8D77\u505A\u7684\u4E8B\uFF0Ckeep \u662F\u8981\u4FDD\u7559\u6216\u4E0D\u8981\u6539\u52A8\u7684\u7EC6\u8282\u3002","like \u662F\u559C\u6B22\u7684\u4E8B\u7269\uFF0Cdislike \u662F\u4E0D\u559C\u6B22\u6216\u5BB3\u6015\u7684\u4E8B\u7269\uFF0Cavoid \u662F\u660E\u786E\u8981\u6C42\u4E0D\u8981\u51FA\u73B0\u7684\u5185\u5BB9\u3002","\u6BCF\u9879\u7167\u6284\u539F\u6587\u4E2D\u4E00\u4E2A\u8FDE\u7EED\u7247\u6BB5\uFF0C\u4FDD\u7559\u5426\u5B9A\u8BCD\uFF0C\u4E0D\u6539\u5199\u3001\u4E0D\u8865\u5B57\u3001\u4E0D\u62FC\u63A5\u3002\u672A\u63D0\u53CA\u5C31\u586B\u7A7A\u5B57\u7B26\u4E32\u3002","\u533A\u5206\u4EBA\u540D\u548C\u5929\u6C14\uFF0C\u533A\u5206\u613F\u671B\u4E0E\u7ECF\u5386\u3002\u201C\u4E0D\u8981\u6539\u56F4\u5DFE\u201D\u8868\u793A\u4FDD\u7559\u56F4\u5DFE\u3002\u201C\u4E0D\u60F3\u770B\u6D77\u201D\u4E0D\u662F\u613F\u671B\u3002","\u53EA\u6309\u6B64\u683C\u5F0F\u8FD4\u56DE\uFF0C\u4E0D\u8981\u89E3\u91CA\u3002"+JSON.stringify(ed())].join(`
`),Xm=/保留|留着|照旧|保持|原样|不变|(?:不要|不用|无需|不想|不能|别|不)(?:再|去|随便|随意|擅自|给我|帮我)?(?:把.{1,14}?)?(?:改|动|换|删|替换|调整|去掉|拿掉|移除|覆盖)/,qm=/(?:不|没)(?:太|大|怎么|是很|那么|特别|再)?(?:喜欢|爱|感兴趣)|讨厌|反感|害怕|怕|过敏|厌恶|受不了/,Ym=/不要|别(?!人|的|致|墅)|不必|不用|不许|不想|不希望|不去|不能|禁止|避免|去掉|移除|删掉|不加|不带|不放|不戴|不穿|不提/,Zm=/喜欢|偏爱|钟爱|喜爱|最爱|偏好|爱好|爱(?:看|吃|喝|听|穿|戴|去)/,$m=/希望|愿望|盼望|期待|想要|想(?:和|跟|去|看|听|吃|喝|见|再|一起|带|陪|坐|在|让|牵|送|许|到)|明年|明天|以后|将来|下(?:次|回|个|一年)|有一天|打算|计划|如果能/,Jm=/去年|前年|昨天|那(?:年|次|天|时|晚|一[天年次晚])|记得|以前|从前|曾经|上(?:回|次|个月)|当时|过去|小时候/});var fl=["town","library","coast"],js=["winter","aurora","dawn"],Hr=["wide","rail","pair","lamp","tree","bench","window"],Ks=["book","umbrella","train","sea","coffee","flower","star"],A1=new Set(["tree","bridge","lamp"]),C1=new Set(["short","bob","long","bun"]),R1=new Set(["knit","beret","none"]);function ts(i,t){return typeof i=="string"&&i.length<=t}function ul(i){return typeof i=="string"&&/^#[0-9a-f]{6}$/i.test(i)}function gd(i){return i!==null&&typeof i=="object"&&!Array.isArray(i)&&Object.keys(i).length===5&&ul(i.coat)&&ul(i.scarf)&&ul(i.hair)&&C1.has(i.style)&&R1.has(i.hat)}var Gr=(i,t)=>i.includes(t),I1=/^data:image\/jpeg;base64,\/9j\/[A-Za-z0-9+/]*={0,2}$/;function P1(i){if(!I1.test(i))return!1;let t=i.slice(i.indexOf(",")+1);return t.length<32||t.length%4!==0?!1:atob(t.slice(-8)).endsWith("\xFF\xD9")}function L1(i){if(!Array.isArray(i)||i.length!==7)return null;let[t,e,n,s,r,o,a]=i;if(!Gr(fl,t)||!Gr(js,e)||!Gr(["light","normal","heavy"],n)||!Gr(["heart","hug","wish","question"],a)||!Array.isArray(s)||s.length>4||!Array.isArray(o)||o.length>6||!ts(r,214))return null;let l=[],c=[],h=[];for(let u of s){if(!Array.isArray(u)||u.length!==3)return null;let[d,f,m]=u;if(!Gr(["lamp","tree","bench","window"],d)||l.some(y=>y.spot===d)||!ts(f,120)||!ts(m,14e4)||!(f.trim()||m)||m&&!P1(m))return null;l.push({spot:d,text:f,photo:m})}if(r){let u=atob(r.replace(/-/g,"+").replace(/_/g,"/"));if(u.length<4||u.length%2||u.length>160||dl(u)!==r)return null;for(let d=0;d<u.length;d+=2)c.push([u.charCodeAt(d),u.charCodeAt(d+1)])}for(let u of o){if(!Array.isArray(u)||u.length!==2||!ts(u[0],12)||!ts(u[1],48)||!u[1].trim())return null;h.push({from:u[0],line:u[1]})}return{site:t,sky:e,snow:n,pins:l,ink:c,history:h,invite:a}}function D1(i){if(!i||typeof i!="object"||Array.isArray(i))throw new TypeError("Invalid chapter");let t=fl.indexOf(i.site),e=js.indexOf(i.sky),n=Hr.indexOf(i.shot),s=Ks.indexOf(i.motif);if(Math.min(t,e,n,s)<0)throw new TypeError("Invalid chapter choices");return[((t*js.length+e)*Hr.length+n)*Ks.length+s,i.text]}function U1(i){if(!Array.isArray(i)||i.length<1||i.length>3)return null;let t=[];for(let e of i){if(!Array.isArray(e)||e.length!==2)return null;let[n,s]=e;if(!Number.isInteger(n)||n<0||n>=fl.length*js.length*Hr.length*Ks.length||!ts(s,48)||!/[^\s\p{Default_Ignorable_Code_Point}]/u.test(s)||/[\p{Cc}\p{Bidi_Control}\u2028\u2029]/u.test(s))return null;let r=Ks[n%Ks.length];n=Math.floor(n/Ks.length);let o=Hr[n%Hr.length];n=Math.floor(n/Hr.length),t.push({site:fl[Math.floor(n/js.length)],sky:js[n%js.length],shot:o,motif:r,text:s})}return t}function yd(i){if(!Array.isArray(i))return null;let t=i.length===5,e=i[0]===4&&i.length===10,n=e||i[0]===3&&i.length===9;if(!t&&!n&&(i.length!==8||i[0]!==2))return null;let[s,r,o,a,l,c,h]=t?i:i.slice(1);if(!ts(s,12)||!ts(r,12)||!ts(o,48)||!o.trim()||!Gr(Ks,a)||!ul(l))return null;let u={line:o,motif:a,scarf:l};if(!t){if(!A1.has(c)||!Array.isArray(h)||h.length!==2||!gd(h[0])||!gd(h[1]))return null;u.place=c,u.looks=h}if(n){let d=L1(i[8]);if(!d)return null;Object.assign(u,d)}if(e){let d=U1(i[9]);if(!d)return null;u.chapters=d}return{info:{to:s,from:r,memory:"",note:o},custom:u}}function dl(i){return btoa(i).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")}function Fi(i,t){let{line:e,motif:n,scarf:s,place:r,looks:o,chapters:a=[]}=t;if(!Array.isArray(o)||o.length!==2)throw new TypeError("Invalid gift looks");if(!Array.isArray(a)||a.length>3)throw new TypeError("Invalid gift chapters");let l=[2,i.to,i.from,e,n,s,r,o.map(({coat:u,scarf:d,hair:f,style:m,hat:y})=>({coat:u,scarf:d,hair:f,style:m,hat:y}))];if(a.length||t.site||t.ink||t.pins||t.history||t.invite||t.sky||t.snow){let{site:u="town",sky:d="winter",snow:f="normal",pins:m=[],ink:y=[],history:p=[],invite:g="heart"}=t;if(y.length>80||!y.every(x=>Array.isArray(x)&&x.length===2&&x.every(w=>Number.isInteger(w)&&w>=0&&w<=255)))throw new TypeError("Invalid ink");l[0]=3,l.push([u,d,f,m.map(x=>[x.spot,x.text,x.photo]),dl(String.fromCharCode(...y.flat())),p.map(x=>[x.from,x.line]),g])}if(a.length&&(l[0]=4,l.push(Array.from(a,D1))),!yd(l))throw new TypeError("Invalid gift");let c=new TextEncoder().encode(JSON.stringify(l)),h="";for(let u=0;u<c.length;u+=16384)h+=String.fromCharCode(...c.subarray(u,u+16384));return dl(h)}function Qs(i){if(typeof i!="string"||i.length>78e4||i.length%4===1||!/^[A-Za-z0-9_-]+$/.test(i))return null;try{let t=atob(i.replace(/-/g,"+").replace(/_/g,"/"));if(dl(t)!==i)return null;let e=Uint8Array.from(t,s=>s.charCodeAt(0)),n=new TextDecoder("utf-8",{fatal:!0}).decode(e);return yd(JSON.parse(n))}catch{return null}}var xd="/v1/parcels",vd="\u4E34\u65F6\u793C\u7269\u94FE\u63A5\u4E0D\u5B8C\u6574\uFF0C\u8BF7\u91CD\u65B0\u590D\u5236\u3002",Qh="\u4E34\u65F6\u670D\u52A1\u8FD4\u56DE\u4E86\u65E0\u6548\u6570\u636E\u3002",pl=new TextEncoder,tu=new TextDecoder("utf-8",{fatal:!0});function _d(i){if(typeof i!="string"||i.length>300)return null;let t=/^(https?):\/\/([a-z0-9.-]+|\[[a-f0-9:.]+\])(?::[1-9]\d{0,4})?\/?$/i.exec(i);if(!t)return null;try{let e=new URL(i);return t[2].toLowerCase()!==e.hostname||e.protocol==="http:"&&e.hostname!=="localhost"&&e.hostname!=="127.0.0.1"?null:e.origin}catch{return null}}function Qo(i){return btoa(String.fromCharCode(...i)).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")}function Kh(i){let t=Uint8Array.from(atob(i.replace(/-/g,"+").replace(/_/g,"/")),e=>e.charCodeAt(0));if(Qo(t)!==i)throw Error(vd);return t}function eu(i){if(typeof i!="string"||i.length>520)return null;let t=/^#parcel=1\.([\w-]{1,400})\.([\w-]{24})\.([\w-]{43})\.([\w-]{16})$/.exec(i);if(!t)return null;try{let[,e,n,s,r]=t,o=_d(tu.decode(Kh(e)));return!o||Qo(pl.encode(o))!==e?null:{origin:o,id:n,key:Kh(s),iv:Kh(r)}}catch{return null}}function bd(){if(!globalThis.crypto?.subtle)throw Error("\u8BF7\u5728\u652F\u6301\u5B89\u5168\u52A0\u5BC6\u7684 HTTPS \u9875\u9762\u6253\u5F00\u3002");return globalThis.crypto.subtle}function Md(i,t){return{name:"AES-GCM",iv:t,tagLength:128,additionalData:pl.encode("winter-parcel-v1 "+i)}}function wd(i){return typeof i=="string"&&i.length<=78e4&&/^[\w-]+$/.test(i)}async function Sd(i,t,e,n){let s=new AbortController,r=()=>s.abort();n?.aborted&&r(),n?.addEventListener("abort",r,{once:!0});let o=setTimeout(r,3e4);try{let a=await fetch(i,{...t,mode:"cors",credentials:"omit",cache:"no-store",referrerPolicy:"no-referrer",redirect:"error",signal:s.signal});if(!a.ok)throw Error({403:"\u4E34\u65F6\u670D\u52A1\u6CA1\u6709\u5141\u8BB8\u8FD9\u4E2A\u7F51\u7AD9\u3002",404:"\u8FD9\u4EFD\u793C\u7269\u5DF2\u8FC7\u671F\u6216\u4E0D\u5B58\u5728\u3002",410:"\u8FD9\u4EFD\u793C\u7269\u5DF2\u8FC7\u671F\u3002",413:"\u793C\u7269\u592A\u5927\uFF0C\u8BF7\u6539\u7528\u4E92\u52A8\u6587\u4EF6\u3002",429:"\u64CD\u4F5C\u592A\u9891\u7E41\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5\u3002",507:"\u4E34\u65F6\u670D\u52A1\u5DF2\u6EE1\uFF0C\u8BF7\u6539\u7528\u4E92\u52A8\u6587\u4EF6\u3002"}[a.status]||"\u4E34\u65F6\u670D\u52A1\u6682\u65F6\u4E0D\u53EF\u7528\u3002");if(!a.body||Number(a.headers.get("content-length"))>e)throw Error(Qh);let l=a.body.getReader(),c=new Uint8Array(e),h=0;for(;;){let{done:u,value:d}=await l.read();if(u)break;if(h+d.length>e)throw Error(Qh);c.set(d,h),h+=d.length}return c.subarray(0,h)}catch(a){throw n?.aborted?new DOMException("\u64CD\u4F5C\u5DF2\u53D6\u6D88\u3002","AbortError"):s.signal.aborted?Error("\u8FDE\u63A5\u8D85\u65F6\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5\u3002"):a instanceof TypeError?Error("\u65E0\u6CD5\u8FDE\u63A5\u4E34\u65F6\u670D\u52A1\uFF0C\u8BF7\u68C0\u67E5\u5730\u5740\u548C\u7F51\u7EDC\u3002"):a}finally{clearTimeout(o),n?.removeEventListener("abort",r),s.abort()}}async function Td(i,t,e){let n=_d(i);if(!n)throw Error("\u8BF7\u586B\u5199 HTTPS \u670D\u52A1\u5730\u5740\uFF0C\u4E0D\u542B\u8DEF\u5F84\u3001\u67E5\u8BE2\u53C2\u6570\u6216\u8D26\u53F7\u3002");if(!wd(t))throw Error("\u793C\u7269\u5185\u5BB9\u65E0\u6548\u6216\u8FC7\u5927\uFF0C\u8BF7\u91CD\u65B0\u751F\u6210\u3002");let s=bd(),r=await s.generateKey({name:"AES-GCM",length:256},!0,["encrypt"]),o=globalThis.crypto.getRandomValues(new Uint8Array(12)),a=Qo(new Uint8Array(await s.exportKey("raw",r))),l=await s.encrypt(Md(n,o),r,pl.encode(t)),c=tu.decode(await Sd(n+xd,{method:"POST",headers:{"Content-Type":"application/octet-stream"},body:l},24,e));if(!/^[\w-]{24}$/.test(c))throw Error(Qh);return"#parcel=1."+Qo(pl.encode(n))+"."+c+"."+a+"."+Qo(o)}async function Ed(i,t){let e=eu(i);if(!e)throw Error(vd);let{origin:n,id:s,key:r,iv:o}=e,a=bd(),l=await a.importKey("raw",r,{name:"AES-GCM"},!1,["decrypt"]),c=await Sd(n+xd+"/"+s,{method:"GET"},780016,t);try{let h=tu.decode(await a.decrypt(Md(n,o),l,c));if(wd(h))return h}catch{}throw Error("\u793C\u7269\u672A\u901A\u8FC7\u5B8C\u6574\u6027\u6821\u9A8C\uFF0C\u8BF7\u5411\u5BC4\u4FE1\u4EBA\u91CD\u65B0\u7D22\u53D6\u94FE\u63A5\u3002")}var en=i=>document.getElementById(i);function Ad(i,t){let e=en("postOffice"),n=en("postUpload"),s=en("postMessage"),r,o=()=>{r?.abort(),r=null,n.disabled=!1,n.onclick=en("postCopy").onclick=en("postQr").onclick=null,en("postUrl").value="",s.textContent=""};return e.addEventListener("close",o),({info:a,custom:l})=>{o(),en("postDone").hidden=!0,en("postConfig").hidden=!1,n.onclick=async()=>{let c=r=new AbortController;n.disabled=!0,s.textContent="\u6B63\u5728\u52A0\u5BC6\u5E76\u5BC4\u5B58\u2026";try{let h=await Td(en("postEndpoint").value.trim(),Fi(a,l),c.signal);if(r!==c||!e.open)return;let u=new URL(location.href);u.search="",u.hash=h,en("postUrl").value=u.href,en("postDone").hidden=!1,en("postConfig").hidden=!0,en("postCopy").onclick=()=>t(u.href,s,en("postUrl")),en("postQr").onclick=()=>i(u.href),s.textContent="\u8BF7\u79C1\u4E0B\u5206\u4EAB\u5B8C\u6574\u94FE\u63A5\uFF0C\u8FC7\u671F\u540E\u9700\u8981\u91CD\u65B0\u5BC4\u51FA\u3002"}catch(h){r===c&&(s.textContent=h.message)}finally{r===c&&(n.disabled=!1)}},e.showModal()}}function Cd(i){let t=location.hash;if(document.body.dataset.gift||!t.startsWith("#parcel="))return;let e=eu(t),n=en("pickUp"),s=en("retrieve"),r=en("pickError"),o;n.querySelector(".close").onclick=()=>n.close(),en("pickFrom").textContent=e?"\u5BC4\u4FE1\u4EBA\u5C06\u793C\u7269\u653E\u5728 "+e.origin:"\u8FD9\u5C01\u4FE1\u7684\u94FE\u63A5\u4E0D\u5B8C\u6574\uFF0C\u8BF7\u91CD\u65B0\u590D\u5236\u3002",en("pickInfo").hidden=s.hidden=!e,n.addEventListener("close",()=>{o?.abort(),o=null}),s.onclick=async()=>{s.disabled=!0,r.textContent="\u6B63\u5728\u53D6\u4FE1\u2026";let a=o=new AbortController;try{let l=Qs(await Ed(t,a.signal));if(!l)throw Error("\u65E0\u6CD5\u8BFB\u61C2\u8FD9\u5C01\u4FE1\uFF0C\u8BF7\u7D22\u53D6\u4E92\u52A8\u6587\u4EF6\u3002");if(a!==o||!n.open||location.hash!==t)return;n.close(),i(l)}catch(l){a===o&&(r.textContent=l.message)}finally{s.disabled=!1}},n.showModal()}var Wr=function(i,t){let s=i,r=ta[t],o=null,a=0,l=null,c=[],h={},u=function(_,S){a=s*4+17,o=(function(v){let b=new Array(v);for(let T=0;T<v;T+=1){b[T]=new Array(v);for(let R=0;R<v;R+=1)b[T][R]=null}return b})(a),d(0,0),d(a-7,0),d(0,a-7),y(),m(),g(_,S),s>=7&&p(_),l==null&&(l=M(s,r,c)),x(l,S)},d=function(_,S){for(let v=-1;v<=7;v+=1)if(!(_+v<=-1||a<=_+v))for(let b=-1;b<=7;b+=1)S+b<=-1||a<=S+b||(0<=v&&v<=6&&(b==0||b==6)||0<=b&&b<=6&&(v==0||v==6)||2<=v&&v<=4&&2<=b&&b<=4?o[_+v][S+b]=!0:o[_+v][S+b]=!1)},f=function(){let _=0,S=0;for(let v=0;v<8;v+=1){u(!0,v);let b=Ss.getLostPoint(h);(v==0||_>b)&&(_=b,S=v)}return S},m=function(){for(let _=8;_<a-8;_+=1)o[_][6]==null&&(o[_][6]=_%2==0);for(let _=8;_<a-8;_+=1)o[6][_]==null&&(o[6][_]=_%2==0)},y=function(){let _=Ss.getPatternPosition(s);for(let S=0;S<_.length;S+=1)for(let v=0;v<_.length;v+=1){let b=_[S],T=_[v];if(o[b][T]==null)for(let R=-2;R<=2;R+=1)for(let L=-2;L<=2;L+=1)R==-2||R==2||L==-2||L==2||R==0&&L==0?o[b+R][T+L]=!0:o[b+R][T+L]=!1}},p=function(_){let S=Ss.getBCHTypeNumber(s);for(let v=0;v<18;v+=1){let b=!_&&(S>>v&1)==1;o[Math.floor(v/3)][v%3+a-8-3]=b}for(let v=0;v<18;v+=1){let b=!_&&(S>>v&1)==1;o[v%3+a-8-3][Math.floor(v/3)]=b}},g=function(_,S){let v=r<<3|S,b=Ss.getBCHTypeInfo(v);for(let T=0;T<15;T+=1){let R=!_&&(b>>T&1)==1;T<6?o[T][8]=R:T<8?o[T+1][8]=R:o[a-15+T][8]=R}for(let T=0;T<15;T+=1){let R=!_&&(b>>T&1)==1;T<8?o[8][a-T-1]=R:T<9?o[8][15-T-1+1]=R:o[8][15-T-1]=R}o[a-8][8]=!_},x=function(_,S){let v=-1,b=a-1,T=7,R=0,L=Ss.getMaskFunction(S);for(let z=a-1;z>0;z-=2)for(z==6&&(z-=1);;){for(let H=0;H<2;H+=1)if(o[b][z-H]==null){let N=!1;R<_.length&&(N=(_[R]>>>T&1)==1),L(b,z-H)&&(N=!N),o[b][z-H]=N,T-=1,T==-1&&(R+=1,T=7)}if(b+=v,b<0||a<=b){b-=v,v=-v;break}}},w=function(_,S){let v=0,b=0,T=0,R=new Array(S.length),L=new Array(S.length);for(let G=0;G<S.length;G+=1){let V=S[G].dataCount,X=S[G].totalCount-V;b=Math.max(b,V),T=Math.max(T,X),R[G]=new Array(V);for(let et=0;et<R[G].length;et+=1)R[G][et]=255&_.getBuffer()[et+v];v+=V;let F=Ss.getErrorCorrectPolynomial(X),O=ea(R[G],F.getLength()-1).mod(F);L[G]=new Array(F.getLength()-1);for(let et=0;et<L[G].length;et+=1){let lt=et+O.getLength()-L[G].length;L[G][et]=lt>=0?O.getAt(lt):0}}let z=0;for(let G=0;G<S.length;G+=1)z+=S[G].totalCount;let H=new Array(z),N=0;for(let G=0;G<b;G+=1)for(let V=0;V<S.length;V+=1)G<R[V].length&&(H[N]=R[V][G],N+=1);for(let G=0;G<T;G+=1)for(let V=0;V<S.length;V+=1)G<L[V].length&&(H[N]=L[V][G],N+=1);return H},M=function(_,S,v){let b=Rd.getRSBlocks(_,S),T=Id();for(let L=0;L<v.length;L+=1){let z=v[L];T.put(z.getMode(),4),T.put(z.getLength(),Ss.getLengthInBits(z.getMode(),_)),z.write(T)}let R=0;for(let L=0;L<b.length;L+=1)R+=b[L].dataCount;if(T.getLengthInBits()>R*8)throw"code length overflow. ("+T.getLengthInBits()+">"+R*8+")";for(T.getLengthInBits()+4<=R*8&&T.put(0,4);T.getLengthInBits()%8!=0;)T.putBit(!1);for(;!(T.getLengthInBits()>=R*8||(T.put(236,8),T.getLengthInBits()>=R*8));)T.put(17,8);return w(T,b)};h.addData=function(_,S){S=S||"Byte";let v=null;switch(S){case"Numeric":v=N1(_);break;case"Alphanumeric":v=F1(_);break;case"Byte":v=k1(_);break;case"Kanji":v=O1(_);break;default:throw"mode:"+S}c.push(v),l=null},h.isDark=function(_,S){if(_<0||a<=_||S<0||a<=S)throw _+","+S;return o[_][S]},h.getModuleCount=function(){return a},h.make=function(){if(s<1){let _=1;for(;_<40;_++){let S=Rd.getRSBlocks(_,r),v=Id();for(let T=0;T<c.length;T++){let R=c[T];v.put(R.getMode(),4),v.put(R.getLength(),Ss.getLengthInBits(R.getMode(),_)),R.write(v)}let b=0;for(let T=0;T<S.length;T++)b+=S[T].dataCount;if(v.getLengthInBits()<=b*8)break}s=_}u(!1,f())},h.createTableTag=function(_,S){_=_||2,S=typeof S>"u"?_*4:S;let v="";v+='<table style="',v+=" border-width: 0px; border-style: none;",v+=" border-collapse: collapse;",v+=" padding: 0px; margin: "+S+"px;",v+='">',v+="<tbody>";for(let b=0;b<h.getModuleCount();b+=1){v+="<tr>";for(let T=0;T<h.getModuleCount();T+=1)v+='<td style="',v+=" border-width: 0px; border-style: none;",v+=" border-collapse: collapse;",v+=" padding: 0px; margin: 0px;",v+=" width: "+_+"px;",v+=" height: "+_+"px;",v+=" background-color: ",v+=h.isDark(b,T)?"#000000":"#ffffff",v+=";",v+='"/>';v+="</tr>"}return v+="</tbody>",v+="</table>",v},h.createSvgTag=function(_,S,v,b){let T={};typeof arguments[0]=="object"&&(T=arguments[0],_=T.cellSize,S=T.margin,v=T.alt,b=T.title),_=_||2,S=typeof S>"u"?_*4:S,v=typeof v=="string"?{text:v}:v||{},v.text=v.text||null,v.id=v.text?v.id||"qrcode-description":null,b=typeof b=="string"?{text:b}:b||{},b.text=b.text||null,b.id=b.text?b.id||"qrcode-title":null;let R=h.getModuleCount()*_+S*2,L,z,H,N,G="",V;for(V="l"+_+",0 0,"+_+" -"+_+",0 0,-"+_+"z ",G+='<svg version="1.1" xmlns="http://www.w3.org/2000/svg"',G+=T.scalable?"":' width="'+R+'px" height="'+R+'px"',G+=' viewBox="0 0 '+R+" "+R+'" ',G+=' preserveAspectRatio="xMinYMin meet"',G+=b.text||v.text?' role="img" aria-labelledby="'+A([b.id,v.id].join(" ").trim())+'"':"",G+=">",G+=b.text?'<title id="'+A(b.id)+'">'+A(b.text)+"</title>":"",G+=v.text?'<description id="'+A(v.id)+'">'+A(v.text)+"</description>":"",G+='<rect width="100%" height="100%" fill="white" cx="0" cy="0"/>',G+='<path d="',H=0;H<h.getModuleCount();H+=1)for(N=H*_+S,L=0;L<h.getModuleCount();L+=1)h.isDark(H,L)&&(z=L*_+S,G+="M"+z+","+N+V);return G+='" stroke="transparent" fill="black"/>',G+="</svg>",G},h.createDataURL=function(_,S){_=_||2,S=typeof S>"u"?_*4:S;let v=h.getModuleCount()*_+S*2,b=S,T=v-S;return G1(v,v,function(R,L){if(b<=R&&R<T&&b<=L&&L<T){let z=Math.floor((R-b)/_),H=Math.floor((L-b)/_);return h.isDark(H,z)?0:1}else return 1})},h.createImgTag=function(_,S,v){_=_||2,S=typeof S>"u"?_*4:S;let b=h.getModuleCount()*_+S*2,T="";return T+="<img",T+=' src="',T+=h.createDataURL(_,S),T+='"',T+=' width="',T+=b,T+='"',T+=' height="',T+=b,T+='"',v&&(T+=' alt="',T+=A(v),T+='"'),T+="/>",T};let A=function(_){let S="";for(let v=0;v<_.length;v+=1){let b=_.charAt(v);switch(b){case"<":S+="&lt;";break;case">":S+="&gt;";break;case"&":S+="&amp;";break;case'"':S+="&quot;";break;default:S+=b;break}}return S},E=function(_){_=typeof _>"u"?2:_;let v=h.getModuleCount()*1+_*2,b=_,T=v-_,R,L,z,H,N,G={"\u2588\u2588":"\u2588","\u2588 ":"\u2580"," \u2588":"\u2584","  ":" "},V={"\u2588\u2588":"\u2580","\u2588 ":"\u2580"," \u2588":" ","  ":" "},X="";for(R=0;R<v;R+=2){for(z=Math.floor((R-b)/1),H=Math.floor((R+1-b)/1),L=0;L<v;L+=1)N="\u2588",b<=L&&L<T&&b<=R&&R<T&&h.isDark(z,Math.floor((L-b)/1))&&(N=" "),b<=L&&L<T&&b<=R+1&&R+1<T&&h.isDark(H,Math.floor((L-b)/1))?N+=" ":N+="\u2588",X+=_<1&&R+1>=T?V[N]:G[N];X+=`
`}return v%2&&_>0?X.substring(0,X.length-v-1)+Array(v+1).join("\u2580"):X.substring(0,X.length-1)};return h.createASCII=function(_,S){if(_=_||1,_<2)return E(S);_-=1,S=typeof S>"u"?_*2:S;let v=h.getModuleCount()*_+S*2,b=S,T=v-S,R,L,z,H,N=Array(_+1).join("\u2588\u2588"),G=Array(_+1).join("  "),V="",X="";for(R=0;R<v;R+=1){for(z=Math.floor((R-b)/_),X="",L=0;L<v;L+=1)H=1,b<=L&&L<T&&b<=R&&R<T&&h.isDark(z,Math.floor((L-b)/_))&&(H=0),X+=H?N:G;for(z=0;z<_;z+=1)V+=X+`
`}return V.substring(0,V.length-1)},h.renderTo2dContext=function(_,S){S=S||2;let v=h.getModuleCount();for(let b=0;b<v;b++)for(let T=0;T<v;T++)_.fillStyle=h.isDark(b,T)?"black":"white",_.fillRect(T*S,b*S,S,S)},h};Wr.stringToBytes=function(i){let t=[];for(let e=0;e<i.length;e+=1){let n=i.charCodeAt(e);t.push(n&255)}return t};Wr.createStringToBytes=function(i,t){let e=(function(){let s=z1(i),r=function(){let l=s.read();if(l==-1)throw"eof";return l},o=0,a={};for(;;){let l=s.read();if(l==-1)break;let c=r(),h=r(),u=r(),d=String.fromCharCode(l<<8|c),f=h<<8|u;a[d]=f,o+=1}if(o!=t)throw o+" != "+t;return a})(),n=63;return function(s){let r=[];for(let o=0;o<s.length;o+=1){let a=s.charCodeAt(o);if(a<128)r.push(a);else{let l=e[s.charAt(o)];typeof l=="number"?(l&255)==l?r.push(l):(r.push(l>>>8),r.push(l&255)):r.push(n)}}return r}};var xn={MODE_NUMBER:1,MODE_ALPHA_NUM:2,MODE_8BIT_BYTE:4,MODE_KANJI:8},ta={L:1,M:0,Q:3,H:2},ws={PATTERN000:0,PATTERN001:1,PATTERN010:2,PATTERN011:3,PATTERN100:4,PATTERN101:5,PATTERN110:6,PATTERN111:7},Ss=(function(){let i=[[],[6,18],[6,22],[6,26],[6,30],[6,34],[6,22,38],[6,24,42],[6,26,46],[6,28,50],[6,30,54],[6,32,58],[6,34,62],[6,26,46,66],[6,26,48,70],[6,26,50,74],[6,30,54,78],[6,30,56,82],[6,30,58,86],[6,34,62,90],[6,28,50,72,94],[6,26,50,74,98],[6,30,54,78,102],[6,28,54,80,106],[6,32,58,84,110],[6,30,58,86,114],[6,34,62,90,118],[6,26,50,74,98,122],[6,30,54,78,102,126],[6,26,52,78,104,130],[6,30,56,82,108,134],[6,34,60,86,112,138],[6,30,58,86,114,142],[6,34,62,90,118,146],[6,30,54,78,102,126,150],[6,24,50,76,102,128,154],[6,28,54,80,106,132,158],[6,32,58,84,110,136,162],[6,26,54,82,110,138,166],[6,30,58,86,114,142,170]],t=1335,e=7973,n=21522,s={},r=function(o){let a=0;for(;o!=0;)a+=1,o>>>=1;return a};return s.getBCHTypeInfo=function(o){let a=o<<10;for(;r(a)-r(t)>=0;)a^=t<<r(a)-r(t);return(o<<10|a)^n},s.getBCHTypeNumber=function(o){let a=o<<12;for(;r(a)-r(e)>=0;)a^=e<<r(a)-r(e);return o<<12|a},s.getPatternPosition=function(o){return i[o-1]},s.getMaskFunction=function(o){switch(o){case ws.PATTERN000:return function(a,l){return(a+l)%2==0};case ws.PATTERN001:return function(a,l){return a%2==0};case ws.PATTERN010:return function(a,l){return l%3==0};case ws.PATTERN011:return function(a,l){return(a+l)%3==0};case ws.PATTERN100:return function(a,l){return(Math.floor(a/2)+Math.floor(l/3))%2==0};case ws.PATTERN101:return function(a,l){return a*l%2+a*l%3==0};case ws.PATTERN110:return function(a,l){return(a*l%2+a*l%3)%2==0};case ws.PATTERN111:return function(a,l){return(a*l%3+(a+l)%2)%2==0};default:throw"bad maskPattern:"+o}},s.getErrorCorrectPolynomial=function(o){let a=ea([1],0);for(let l=0;l<o;l+=1)a=a.multiply(ea([1,Ts.gexp(l)],0));return a},s.getLengthInBits=function(o,a){if(1<=a&&a<10)switch(o){case xn.MODE_NUMBER:return 10;case xn.MODE_ALPHA_NUM:return 9;case xn.MODE_8BIT_BYTE:return 8;case xn.MODE_KANJI:return 8;default:throw"mode:"+o}else if(a<27)switch(o){case xn.MODE_NUMBER:return 12;case xn.MODE_ALPHA_NUM:return 11;case xn.MODE_8BIT_BYTE:return 16;case xn.MODE_KANJI:return 10;default:throw"mode:"+o}else if(a<41)switch(o){case xn.MODE_NUMBER:return 14;case xn.MODE_ALPHA_NUM:return 13;case xn.MODE_8BIT_BYTE:return 16;case xn.MODE_KANJI:return 12;default:throw"mode:"+o}else throw"type:"+a},s.getLostPoint=function(o){let a=o.getModuleCount(),l=0;for(let u=0;u<a;u+=1)for(let d=0;d<a;d+=1){let f=0,m=o.isDark(u,d);for(let y=-1;y<=1;y+=1)if(!(u+y<0||a<=u+y))for(let p=-1;p<=1;p+=1)d+p<0||a<=d+p||y==0&&p==0||m==o.isDark(u+y,d+p)&&(f+=1);f>5&&(l+=3+f-5)}for(let u=0;u<a-1;u+=1)for(let d=0;d<a-1;d+=1){let f=0;o.isDark(u,d)&&(f+=1),o.isDark(u+1,d)&&(f+=1),o.isDark(u,d+1)&&(f+=1),o.isDark(u+1,d+1)&&(f+=1),(f==0||f==4)&&(l+=3)}for(let u=0;u<a;u+=1)for(let d=0;d<a-6;d+=1)o.isDark(u,d)&&!o.isDark(u,d+1)&&o.isDark(u,d+2)&&o.isDark(u,d+3)&&o.isDark(u,d+4)&&!o.isDark(u,d+5)&&o.isDark(u,d+6)&&(l+=40);for(let u=0;u<a;u+=1)for(let d=0;d<a-6;d+=1)o.isDark(d,u)&&!o.isDark(d+1,u)&&o.isDark(d+2,u)&&o.isDark(d+3,u)&&o.isDark(d+4,u)&&!o.isDark(d+5,u)&&o.isDark(d+6,u)&&(l+=40);let c=0;for(let u=0;u<a;u+=1)for(let d=0;d<a;d+=1)o.isDark(d,u)&&(c+=1);let h=Math.abs(100*c/a/a-50)/5;return l+=h*10,l},s})(),Ts=(function(){let i=new Array(256),t=new Array(256);for(let n=0;n<8;n+=1)i[n]=1<<n;for(let n=8;n<256;n+=1)i[n]=i[n-4]^i[n-5]^i[n-6]^i[n-8];for(let n=0;n<255;n+=1)t[i[n]]=n;let e={};return e.glog=function(n){if(n<1)throw"glog("+n+")";return t[n]},e.gexp=function(n){for(;n<0;)n+=255;for(;n>=256;)n-=255;return i[n]},e})(),ea=function(i,t){if(typeof i.length>"u")throw i.length+"/"+t;let e=(function(){let s=0;for(;s<i.length&&i[s]==0;)s+=1;let r=new Array(i.length-s+t);for(let o=0;o<i.length-s;o+=1)r[o]=i[o+s];return r})(),n={};return n.getAt=function(s){return e[s]},n.getLength=function(){return e.length},n.multiply=function(s){let r=new Array(n.getLength()+s.getLength()-1);for(let o=0;o<n.getLength();o+=1)for(let a=0;a<s.getLength();a+=1)r[o+a]^=Ts.gexp(Ts.glog(n.getAt(o))+Ts.glog(s.getAt(a)));return ea(r,0)},n.mod=function(s){if(n.getLength()-s.getLength()<0)return n;let r=Ts.glog(n.getAt(0))-Ts.glog(s.getAt(0)),o=new Array(n.getLength());for(let a=0;a<n.getLength();a+=1)o[a]=n.getAt(a);for(let a=0;a<s.getLength();a+=1)o[a]^=Ts.gexp(Ts.glog(s.getAt(a))+r);return ea(o,0).mod(s)},n},Rd=(function(){let i=[[1,26,19],[1,26,16],[1,26,13],[1,26,9],[1,44,34],[1,44,28],[1,44,22],[1,44,16],[1,70,55],[1,70,44],[2,35,17],[2,35,13],[1,100,80],[2,50,32],[2,50,24],[4,25,9],[1,134,108],[2,67,43],[2,33,15,2,34,16],[2,33,11,2,34,12],[2,86,68],[4,43,27],[4,43,19],[4,43,15],[2,98,78],[4,49,31],[2,32,14,4,33,15],[4,39,13,1,40,14],[2,121,97],[2,60,38,2,61,39],[4,40,18,2,41,19],[4,40,14,2,41,15],[2,146,116],[3,58,36,2,59,37],[4,36,16,4,37,17],[4,36,12,4,37,13],[2,86,68,2,87,69],[4,69,43,1,70,44],[6,43,19,2,44,20],[6,43,15,2,44,16],[4,101,81],[1,80,50,4,81,51],[4,50,22,4,51,23],[3,36,12,8,37,13],[2,116,92,2,117,93],[6,58,36,2,59,37],[4,46,20,6,47,21],[7,42,14,4,43,15],[4,133,107],[8,59,37,1,60,38],[8,44,20,4,45,21],[12,33,11,4,34,12],[3,145,115,1,146,116],[4,64,40,5,65,41],[11,36,16,5,37,17],[11,36,12,5,37,13],[5,109,87,1,110,88],[5,65,41,5,66,42],[5,54,24,7,55,25],[11,36,12,7,37,13],[5,122,98,1,123,99],[7,73,45,3,74,46],[15,43,19,2,44,20],[3,45,15,13,46,16],[1,135,107,5,136,108],[10,74,46,1,75,47],[1,50,22,15,51,23],[2,42,14,17,43,15],[5,150,120,1,151,121],[9,69,43,4,70,44],[17,50,22,1,51,23],[2,42,14,19,43,15],[3,141,113,4,142,114],[3,70,44,11,71,45],[17,47,21,4,48,22],[9,39,13,16,40,14],[3,135,107,5,136,108],[3,67,41,13,68,42],[15,54,24,5,55,25],[15,43,15,10,44,16],[4,144,116,4,145,117],[17,68,42],[17,50,22,6,51,23],[19,46,16,6,47,17],[2,139,111,7,140,112],[17,74,46],[7,54,24,16,55,25],[34,37,13],[4,151,121,5,152,122],[4,75,47,14,76,48],[11,54,24,14,55,25],[16,45,15,14,46,16],[6,147,117,4,148,118],[6,73,45,14,74,46],[11,54,24,16,55,25],[30,46,16,2,47,17],[8,132,106,4,133,107],[8,75,47,13,76,48],[7,54,24,22,55,25],[22,45,15,13,46,16],[10,142,114,2,143,115],[19,74,46,4,75,47],[28,50,22,6,51,23],[33,46,16,4,47,17],[8,152,122,4,153,123],[22,73,45,3,74,46],[8,53,23,26,54,24],[12,45,15,28,46,16],[3,147,117,10,148,118],[3,73,45,23,74,46],[4,54,24,31,55,25],[11,45,15,31,46,16],[7,146,116,7,147,117],[21,73,45,7,74,46],[1,53,23,37,54,24],[19,45,15,26,46,16],[5,145,115,10,146,116],[19,75,47,10,76,48],[15,54,24,25,55,25],[23,45,15,25,46,16],[13,145,115,3,146,116],[2,74,46,29,75,47],[42,54,24,1,55,25],[23,45,15,28,46,16],[17,145,115],[10,74,46,23,75,47],[10,54,24,35,55,25],[19,45,15,35,46,16],[17,145,115,1,146,116],[14,74,46,21,75,47],[29,54,24,19,55,25],[11,45,15,46,46,16],[13,145,115,6,146,116],[14,74,46,23,75,47],[44,54,24,7,55,25],[59,46,16,1,47,17],[12,151,121,7,152,122],[12,75,47,26,76,48],[39,54,24,14,55,25],[22,45,15,41,46,16],[6,151,121,14,152,122],[6,75,47,34,76,48],[46,54,24,10,55,25],[2,45,15,64,46,16],[17,152,122,4,153,123],[29,74,46,14,75,47],[49,54,24,10,55,25],[24,45,15,46,46,16],[4,152,122,18,153,123],[13,74,46,32,75,47],[48,54,24,14,55,25],[42,45,15,32,46,16],[20,147,117,4,148,118],[40,75,47,7,76,48],[43,54,24,22,55,25],[10,45,15,67,46,16],[19,148,118,6,149,119],[18,75,47,31,76,48],[34,54,24,34,55,25],[20,45,15,61,46,16]],t=function(s,r){let o={};return o.totalCount=s,o.dataCount=r,o},e={},n=function(s,r){switch(r){case ta.L:return i[(s-1)*4+0];case ta.M:return i[(s-1)*4+1];case ta.Q:return i[(s-1)*4+2];case ta.H:return i[(s-1)*4+3];default:return}};return e.getRSBlocks=function(s,r){let o=n(s,r);if(typeof o>"u")throw"bad rs block @ typeNumber:"+s+"/errorCorrectionLevel:"+r;let a=o.length/3,l=[];for(let c=0;c<a;c+=1){let h=o[c*3+0],u=o[c*3+1],d=o[c*3+2];for(let f=0;f<h;f+=1)l.push(t(u,d))}return l},e})(),Id=function(){let i=[],t=0,e={};return e.getBuffer=function(){return i},e.getAt=function(n){let s=Math.floor(n/8);return(i[s]>>>7-n%8&1)==1},e.put=function(n,s){for(let r=0;r<s;r+=1)e.putBit((n>>>s-r-1&1)==1)},e.getLengthInBits=function(){return t},e.putBit=function(n){let s=Math.floor(t/8);i.length<=s&&i.push(0),n&&(i[s]|=128>>>t%8),t+=1},e},N1=function(i){let t=xn.MODE_NUMBER,e=i,n={};n.getMode=function(){return t},n.getLength=function(o){return e.length},n.write=function(o){let a=e,l=0;for(;l+2<a.length;)o.put(s(a.substring(l,l+3)),10),l+=3;l<a.length&&(a.length-l==1?o.put(s(a.substring(l,l+1)),4):a.length-l==2&&o.put(s(a.substring(l,l+2)),7))};let s=function(o){let a=0;for(let l=0;l<o.length;l+=1)a=a*10+r(o.charAt(l));return a},r=function(o){if("0"<=o&&o<="9")return o.charCodeAt(0)-48;throw"illegal char :"+o};return n},F1=function(i){let t=xn.MODE_ALPHA_NUM,e=i,n={};n.getMode=function(){return t},n.getLength=function(r){return e.length},n.write=function(r){let o=e,a=0;for(;a+1<o.length;)r.put(s(o.charAt(a))*45+s(o.charAt(a+1)),11),a+=2;a<o.length&&r.put(s(o.charAt(a)),6)};let s=function(r){if("0"<=r&&r<="9")return r.charCodeAt(0)-48;if("A"<=r&&r<="Z")return r.charCodeAt(0)-65+10;switch(r){case" ":return 36;case"$":return 37;case"%":return 38;case"*":return 39;case"+":return 40;case"-":return 41;case".":return 42;case"/":return 43;case":":return 44;default:throw"illegal char :"+r}};return n},k1=function(i){let t=xn.MODE_8BIT_BYTE,e=i,n=Wr.stringToBytes(i),s={};return s.getMode=function(){return t},s.getLength=function(r){return n.length},s.write=function(r){for(let o=0;o<n.length;o+=1)r.put(n[o],8)},s},O1=function(i){let t=xn.MODE_KANJI,e=i,n=Wr.stringToBytes;(function(o,a){let l=n(o);if(l.length!=2||(l[0]<<8|l[1])!=a)throw"sjis not supported."})("\u53CB",38726);let s=n(i),r={};return r.getMode=function(){return t},r.getLength=function(o){return~~(s.length/2)},r.write=function(o){let a=s,l=0;for(;l+1<a.length;){let c=(255&a[l])<<8|255&a[l+1];if(33088<=c&&c<=40956)c-=33088;else if(57408<=c&&c<=60351)c-=49472;else throw"illegal char at "+(l+1)+"/"+c;c=(c>>>8&255)*192+(c&255),o.put(c,13),l+=2}if(l<a.length)throw"illegal char at "+(l+1)},r},Pd=function(){let i=[],t={};return t.writeByte=function(e){i.push(e&255)},t.writeShort=function(e){t.writeByte(e),t.writeByte(e>>>8)},t.writeBytes=function(e,n,s){n=n||0,s=s||e.length;for(let r=0;r<s;r+=1)t.writeByte(e[r+n])},t.writeString=function(e){for(let n=0;n<e.length;n+=1)t.writeByte(e.charCodeAt(n))},t.toByteArray=function(){return i},t.toString=function(){let e="";e+="[";for(let n=0;n<i.length;n+=1)n>0&&(e+=","),e+=i[n];return e+="]",e},t},B1=function(){let i=0,t=0,e=0,n="",s={},r=function(a){n+=String.fromCharCode(o(a&63))},o=function(a){if(a<0)throw"n:"+a;if(a<26)return 65+a;if(a<52)return 97+(a-26);if(a<62)return 48+(a-52);if(a==62)return 43;if(a==63)return 47;throw"n:"+a};return s.writeByte=function(a){for(i=i<<8|a&255,t+=8,e+=1;t>=6;)r(i>>>t-6),t-=6},s.flush=function(){if(t>0&&(r(i<<6-t),i=0,t=0),e%3!=0){let a=3-e%3;for(let l=0;l<a;l+=1)n+="="}},s.toString=function(){return n},s},z1=function(i){let t=i,e=0,n=0,s=0,r={};r.read=function(){for(;s<8;){if(e>=t.length){if(s==0)return-1;throw"unexpected end of file./"+s}let l=t.charAt(e);if(e+=1,l=="=")return s=0,-1;if(l.match(/^\s$/))continue;n=n<<6|o(l.charCodeAt(0)),s+=6}let a=n>>>s-8&255;return s-=8,a};let o=function(a){if(65<=a&&a<=90)return a-65;if(97<=a&&a<=122)return a-97+26;if(48<=a&&a<=57)return a-48+52;if(a==43)return 62;if(a==47)return 63;throw"c:"+a};return r},V1=function(i,t){let e=i,n=t,s=new Array(i*t),r={};r.setPixel=function(c,h,u){s[h*e+c]=u},r.write=function(c){c.writeString("GIF87a"),c.writeShort(e),c.writeShort(n),c.writeByte(128),c.writeByte(0),c.writeByte(0),c.writeByte(0),c.writeByte(0),c.writeByte(0),c.writeByte(255),c.writeByte(255),c.writeByte(255),c.writeString(","),c.writeShort(0),c.writeShort(0),c.writeShort(e),c.writeShort(n),c.writeByte(0);let h=2,u=a(h);c.writeByte(h);let d=0;for(;u.length-d>255;)c.writeByte(255),c.writeBytes(u,d,255),d+=255;c.writeByte(u.length-d),c.writeBytes(u,d,u.length-d),c.writeByte(0),c.writeString(";")};let o=function(c){let h=c,u=0,d=0,f={};return f.write=function(m,y){if(m>>>y)throw"length over";for(;u+y>=8;)h.writeByte(255&(m<<u|d)),y-=8-u,m>>>=8-u,d=0,u=0;d=m<<u|d,u=u+y},f.flush=function(){u>0&&h.writeByte(d)},f},a=function(c){let h=1<<c,u=(1<<c)+1,d=c+1,f=l();for(let x=0;x<h;x+=1)f.add(String.fromCharCode(x));f.add(String.fromCharCode(h)),f.add(String.fromCharCode(u));let m=Pd(),y=o(m);y.write(h,d);let p=0,g=String.fromCharCode(s[p]);for(p+=1;p<s.length;){let x=String.fromCharCode(s[p]);p+=1,f.contains(g+x)?g=g+x:(y.write(f.indexOf(g),d),f.size()<4095&&(f.size()==1<<d&&(d+=1),f.add(g+x)),g=x)}return y.write(f.indexOf(g),d),y.write(u,d),y.flush(),m.toByteArray()},l=function(){let c={},h=0,u={};return u.add=function(d){if(u.contains(d))throw"dup key:"+d;c[d]=h,h+=1},u.size=function(){return h},u.indexOf=function(d){return c[d]},u.contains=function(d){return typeof c[d]<"u"},u};return r},G1=function(i,t,e){let n=V1(i,t);for(let a=0;a<t;a+=1)for(let l=0;l<i;l+=1)n.setPixel(l,a,e(l,a));let s=Pd();n.write(s);let r=B1(),o=s.toByteArray();for(let a=0;a<o.length;a+=1)r.writeByte(o[a]);return r.flush(),"data:image/gif;base64,"+r},Ld=Wr,ZM=Wr.stringToBytes;var ve=i=>document.getElementById(i),ru="\u7B2C61\u79D2-\u4E00\u5C01\u5723\u8BDE\u6765\u4FE1.html",nu="\u7B2C61\u79D2-\u5723\u8BDE\u7EAA\u5FF5\u5361.png",ml=/^https?:$/.test(location.protocol)&&!/(^localhost$|^127\.|^0\.0\.0\.0$|^\[::1\]$|\.localhost$)/i.test(location.hostname)&&!document.body.dataset.gift;function Fd(){return Qs(document.body.dataset.gift||location.hash.match(/^#winter=([\w-]{1,12000})$/)?.[1])}async function gl(i){if(!i||i.size>4e6)return null;let e=(await i.text()).match(/<body\s+data-gift="([\w-]{1,780000})"/);return e?Qs(e[1]):null}function na(i,t){let e=URL.createObjectURL(i),n=document.createElement("a");n.href=e,n.download=t,n.click(),setTimeout(()=>URL.revokeObjectURL(e),3e4)}function Dd(i,t){let e=`<!doctype html>
<html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="theme-color" content="#091625"><title>\u7B2C 61 \u79D2 \xB7 \u4E00\u4EFD\u53EF\u4EE5\u8D70\u8FDB\u53BB\u7684\u5723\u8BDE\u793C\u7269</title>
<meta name="description" content="\u628A\u56DE\u5FC6\u548C\u7167\u7247\u85CF\u8FDB\u4E00\u5EA7\u96EA\u4E2D\u7684\u5C0F\u9547\uFF0C\u505A\u6210\u4E00\u4EFD\u80FD\u8D70\u8FDB\u53BB\u3001\u80FD\u56DE\u4FE1\u7684\u5723\u8BDE\u793C\u7269\u3002">
<link rel="icon" href="data:,"><style>*{box-sizing:border-box} :root{--ivory:#fff4db;--gold:#f1cd91;--edge:clamp(24px,4.2vw,96px);--song:"STSong","Songti SC","SimSun",serif;--body:"Microsoft YaHei","PingFang SC",sans-serif}
[hidden]{display:none!important}
body{height:100dvh;margin:0;color:var(--ivory);background:#08162a;font-family:var(--body);overflow:hidden;user-select:none;-webkit-user-select:none}
button{font:inherit;color:inherit;cursor:pointer;background:none;border:0;padding:0;display:inline-flex;align-items:center;justify-content:center;gap:10px;transition:background .25s,transform .28s,color .25s,box-shadow .28s}
button:active{transform:scale(.96)}button:focus-visible,input:focus-visible,textarea:focus-visible{outline:2px solid #ffcf89;outline-offset:4px}
svg{height:20px;width:20px;fill:none;stroke:currentColor;stroke-width:1.52;stroke-linecap:round;stroke-linejoin:round}
#stage,#stage canvas,#night,#shade{position:fixed;inset:0;width:100%;height:100%;touch-action:none}
#stage{background:radial-gradient(ellipse at 48% 48%,#587194,#253e62 42%,#091a35 74%,#061329);cursor:grab}
#stage:active{cursor:grabbing}
#stage canvas,#night,#shade,#snowclock{pointer-events:none}
#night{background:radial-gradient(ellipse at 50% 47%,#112444,#09132c 55%,#040b1a);opacity:0}
#shade{background:linear-gradient(180deg,#020c1c99,#07162700 28%,#05102000 63%,#020816c9 98%);opacity:0}
header,footer{display:flex;align-items:center;justify-content:space-between;position:fixed;left:var(--edge);right:var(--edge);pointer-events:none}
header>* , footer>*{pointer-events:auto}
header{top:max(env(safe-area-inset-top),4.5vh)}
nav,#choices,#reel{display:flex;gap:14px;align-items:center;justify-content:center}
nav{margin-left:auto}
.capsule,.circle,#choices button{border:1px solid #f3dbb956;background:#0d1d3057;backdrop-filter:blur(12px);height:42px;border-radius:40px;letter-spacing:1.5px;font-size:14px}
.capsule,#choices button{padding:0 19px}.circle{width:42px}.capsule svg{color:#ffdfac}
.capsule:hover,.circle:hover,#choices button:hover{background:#ebcf8930;border-color:#fbdea1bb}
#hands[aria-pressed=true]{border-color:#e9bd74;color:#f5cd8a;background:#53401ace}
.hero{position:absolute;left:8.5%;width:32%;top:48.7%;transform:translateY(-50%);text-align:center;pointer-events:none;cursor:default;opacity:1;text-shadow:0 5px 22px #040d1e}
.hero button{pointer-events:auto}
.kicker{display:flex;align-items:center;justify-content:center;gap:14px;white-space:nowrap;font:normal clamp(12px,1vw,20px) Georgia,serif;color:var(--gold);letter-spacing:.31em}
.kicker i,#date i{display:block;width:clamp(22px,2.7vw,64px);height:1px;background:linear-gradient(90deg,transparent,#ddb575)}
.kicker i:last-child{transform:rotate(180deg)}
sup{font-size:.65em;margin-left:-14px;position:relative;top:-.3em;letter-spacing:.11em}
h1{margin:3.6vh auto 2.2vh;position:relative;width:max-content;font:normal clamp(65px,min(6.6vw,12vh),143px)/1 var(--song);white-space:nowrap;display:flex;align-items:center;gap:.15em;justify-content:center}
h1 em{font:italic 1.43em/.94 Georgia,"Times New Roman",serif;letter-spacing:-.06em;padding-right:.07em;color:#f7d391}
.orn{display:flex;gap:13px;align-items:center;justify-content:center;color:#f2cc89;font-size:16px}
.orn b{width:41px;height:1px;background:linear-gradient(90deg,transparent,#c39558ad)}
.orn b:last-child{transform:rotate(180deg)}
#intro{font:normal clamp(17px,min(1.46vw,2.84vh),28px)/2.02 var(--song);letter-spacing:.13em;margin:2.3vh auto 4.8vh;color:#f2eada;word-break:break-word}
.primary{padding:0 27px;border:1px solid #fff1cd;border-radius:36px;height:clamp(51px,6.8vh,65px);background:linear-gradient(110deg,#fce7bc,#f1cb8c);box-shadow:0 5px 36px #e89b4326,inset 0 0 0 3px #fff1ce70;color:#3c291b;letter-spacing:3px;font-size:clamp(15px,1.15vw,21px);font-weight:500;min-width:clamp(195px,15vw,285px);gap:16px}
.primary:hover{transform:translateY(-2px);box-shadow:0 5px 32px #fabc6266}
.primary svg{width:22px;height:22px}
#wind svg:first-child{transform:rotate(38deg);stroke-width:1.65}
.plain{font-size:14px;letter-spacing:2px;color:#e6dfd0}.plain:hover{color:#ffe0a0}
.hero .plain{margin:2.55vh auto 0;display:flex;padding:6px}
footer{bottom:max(4.65vh,env(safe-area-inset-bottom))}#date{font:13px Georgia;letter-spacing:.24em;color:#f4dfbcca;display:flex;align-items:center;gap:12px}
#date strong{font-weight:normal}#date i{background:#ebd8aa80;width:30px}
#auto svg{width:30px;height:30px;padding:5px;border-radius:100%;border:1px solid #edd397a1;color:var(--gold)}
#controls,#reel{position:absolute;left:50%;transform:translateX(-50%);text-align:center;pointer-events:none}
#controls{bottom:max(5.6vh,env(safe-area-inset-bottom));width:94%}
#controls button,#reel button{pointer-events:auto}
#advance{gap:14px;font:normal clamp(16px,1.22vw,21px)/1.6 var(--song);letter-spacing:.12em;color:#fff5df;padding:8px 18px;min-height:46px;transition:opacity .3s,color .25s;text-shadow:0 1px 4px #041028,0 0 14px #041028}
#advance svg{width:18px;color:var(--gold);transition:transform .3s}
#advance:hover svg{transform:translateX(4px)}
#advance:hover{color:#ffda9a}
#track{width:106px;height:2px;background:#f7e1b83d;margin:0 auto;opacity:0;transition:opacity .25s}
#track div{height:100%;background:var(--gold)}
#controls.started #track{opacity:1}
#controls.busy #advance{opacity:0;pointer-events:none}
#choices button{min-width:78px;letter-spacing:2px}
body:not([data-phase=home]) #hands{width:42px;padding:0}
body:not([data-phase=home]) #hands span{display:none}
body:not([data-phase=home]) header button{background:#08162452;backdrop-filter:none;border-color:#ffe8b72b}
body:not([data-phase=home]) header button:hover{background:#081624aa}
#reel{bottom:max(4vh,env(safe-area-inset-bottom));border-radius:30px;padding:0 16px 0 22px;background:#061124ad;gap:11px;white-space:nowrap}
#reel button{min-width:46px;height:44px;font-size:14px}
#reel button:hover{color:var(--gold)}
#reelTime{font:15px Georgia;letter-spacing:.06em;color:#f0dfbc;margin-right:7px;font-variant-numeric:tabular-nums}
.film #stage{cursor:default}
.film #reel,.film header{transition:opacity .36s}
.film.quiet #reel,.film.quiet header{opacity:0}
.film.quiet #reel button,.film.quiet header *{pointer-events:none}
.film.quiet #stage{cursor:none}
#snowclock{position:absolute;top:4.5%;width:100%;text-align:center;color:#fff2d4;letter-spacing:.08em;text-shadow:0 2px 6px #12101e,0 0 19px #051026,0 0 44px #ffcc7855;font:italic clamp(32px,min(5.8vw,8vh),110px)/1.1 Georgia;font-variant-numeric:tabular-nums}
#snowclock::before{content:'';display:block;position:absolute;inset:-45% 0;z-index:-1;background:radial-gradient(ellipse at center,#08122677,transparent 69%)}
button{touch-action:manipulation}
#tip{position:fixed;top:14vh;left:50%;transform:translateX(-50%);background:#081528eb;border:1px solid #e6cd9866;border-radius:18px;padding:12px 22px;font-size:14px;letter-spacing:1px;opacity:0;pointer-events:none;transition:opacity .3s;width:max-content;max-width:88vw;text-align:center;line-height:1.66}
dialog{color:var(--ivory);border-radius:24px;background:linear-gradient(135deg,#192e46,#091627);border:1px solid #f4dcab70;box-shadow:0 25px 55px #0006;width:min(455px,90vw);max-height:89dvh;padding:43px 38px 35px}
dialog::backdrop{background:#03081299;backdrop-filter:blur(8px)}.close{width:32px;height:32px;position:absolute;top:16px;right:16px}
.close svg{width:17px;height:17px}
h2{font:28px var(--song);text-align:center;letter-spacing:3px;margin:18px auto 24px}
.names{display:grid;grid-template-columns:1fr 1fr;gap:15px}label{display:block;letter-spacing:.06em;margin-bottom:16px;font-size:14px}
input,textarea{font:15px/1.6 var(--body);width:100%;border-radius:9px;background:#020b1859;border:1px solid #ffefa942;padding:10px 12px;color:white;resize:none;margin-top:8px;user-select:text}
::placeholder{color:#9caabd}
small,label span{font-size:12px;letter-spacing:.03em;color:#a3b1c2}label span{margin-left:6px}
dialog p{line-height:1.85;color:#d5dfeb}
dialog h2{margin-top:4px}
#privacy{text-align:center}
#gesture p+p{font-size:14px;color:#b3c2d3}
dialog .primary{margin:23px auto 0;display:flex;font-size:15px;height:49px}
body[data-phase=final] #intro{margin:1.6vh auto 3vh;font-size:clamp(17px,1.54vw,28px);max-width:19em;text-wrap:balance}
body[data-phase=final] h1{font-size:clamp(28px,3.12vw,65px);margin-bottom:3vh}
@media(max-aspect-ratio: 11/10){
 :root{--edge:5.1vw}
 header{top:max(2.8vh,env(safe-area-inset-top))}
 body:not([data-phase=home]) #hands{width:36px}nav{gap:8px}
 .capsule,.circle,#choices button{height:36px;font-size:13px;gap:6px;letter-spacing:1px}.circle{width:36px}
 .capsule,#choices button{padding:0 13px}
 .hero{top:0;left:0;width:100%;height:100%;transform:none}
 .kicker{font-size:11px}
 .hero .kicker{position:absolute;top:12.3%;width:100%}
 h1,body[data-phase=final] h1{position:absolute;top:15.5%;font-size:min(13vw,7.7vh);margin:0;left:50%;transform:translateX(-50%)}
 .orn{display:none}
 #intro,body[data-phase=final] #intro{position:absolute;bottom:17.3%;width:86%;left:50%;transform:translateX(-50%);font-size:clamp(15px,2.04vh,21px);margin:0;line-height:1.65;letter-spacing:.09em}
 #homeActions,#endActions{position:absolute;bottom:max(8.7%,env(safe-area-inset-bottom));left:0;width:100%;display:flex;align-items:center;justify-content:center;gap:16px}
 .primary{font-size:14px;letter-spacing:2px;min-width:auto;height:46px;gap:7px;padding:0 17px}
 .hero .plain{margin:0;padding:7px 2px;font-size:13px;gap:6px;letter-spacing:.7px}
 footer{bottom:max(2.1vh,env(safe-area-inset-bottom))}#auto,#date{font-size:11px;letter-spacing:1px;gap:6px}
 #auto svg{height:23px;width:23px;padding:4px}
 #controls{bottom:max(6.5vh,env(safe-area-inset-bottom))}
 #snowclock{top:11%;font-size:clamp(30px,min(11vw,6vh),74px)}
 #choices{gap:9px}
 #advance{font-size:16px;letter-spacing:.08em}
 body[data-phase=final] h1{font-size:clamp(26px,6.6vw,44px);top:17%}
 body[data-phase=final] #intro{font-size:clamp(14px,1.9vh,19px);max-width:none}
 dialog{padding:40px 20px 28px}
}
@media (min-aspect-ratio:11/10) and (max-height:535px){
 header{top:4vh}body:not([data-phase=home]) #hands{width:32px}
 .capsule,.circle,#choices button{height:32px;font-size:12px}.circle{width:32px}
 footer{bottom:3vh}.hero{top:50%}
 .kicker{font-size:10px}h1{font-size:11vh;margin:3vh auto}.orn{display:none}#intro{font-size:14px;margin-bottom:3vh;line-height:1.55}
 .primary{height:39px;font-size:14px;min-width:164px;padding:0 14px}.hero .plain{font-size:12px}
 #controls{bottom:3vh}#advance{font-size:15px}
}
#cast{pointer-events:none;position:absolute;transform:translate(-50%,-50%);background:radial-gradient(ellipse closest-side,#010414 1%,#030513ee 51%,#02071377 72%,transparent)}
body:is([data-phase=street],[data-phase=clock],[data-phase=meet],[data-phase=fire]) #shade{background:linear-gradient(180deg,#00091c6b,transparent 24%,transparent 67%,#010b1feb)}
body[data-phase=street] #controls{bottom:4vh}
@media(max-width:359px){#reset{width:32px;height:32px}header nav{gap:5px}#hands span{font-size:11px}#hands{padding:0 9px}.hero .plain{letter-spacing:0;font-size:12px}.primary{padding:0 13px}}
#unavailable{position:fixed;inset:0;background:radial-gradient(ellipse at 50% 35%,#284365,#09172b 72%);display:grid;place-content:center;justify-items:center;text-align:center;padding:24px;z-index:10}
#unavailable p{line-height:2;max-width:26em;margin:0 0 28px;color:#eee6d6}
#unavailable h2{font-size:clamp(40px,7vw,76px)}
body[data-phase=unavailable] :is(header,footer,#stage){display:none}
#giving{display:flex;justify-content:center;gap:24px;margin:16px 0 12px}
#giving button{color:#f1d19e;letter-spacing:1px;padding:4px}
#privacy,#delivery{display:block;line-height:1.6}
#delivery:not(:empty){font-size:13px;text-align:center;margin-top:12px;color:#ffe6ae}
#letter{scrollbar-color:#ad9b77 #102136;scrollbar-width:thin}
body[data-phase=final] #intro{overflow-wrap:anywhere;white-space:pre-line}
body[data-phase=final] #intro.long{font-size:clamp(15px,1.36vw,25px);line-height:1.65;letter-spacing:.06em;white-space:normal}
@media(max-aspect-ratio:11/10){
 body[data-phase=final] #intro.long{font-size:clamp(12px,min(3.8vw,1.94vh),18px);line-height:1.44;letter-spacing:.02em;width:91%;bottom:16.2%}
}
@media(max-height:680px){
 #letter{padding:24px 23px 20px}
 #letter h2{margin:10px 0 17px;font-size:23px}
 #letter label{margin-bottom:9px}
 #letter input,#letter textarea{margin-top:4px;padding:7px 9px}
 #letter .primary{margin-top:14px;height:42px}
 #giving{margin:9px 0}
}
@media(max-aspect-ratio:11/10) and (max-height:650px){
 #homeActions,#endActions{bottom:7.6%}
 .hero .primary{height:38px}
 #intro,body[data-phase=final] #intro{font-size:14px;line-height:1.55;bottom:16%}
 body[data-phase=final] #intro.long{bottom:15%}
 #controls{bottom:3vh}
}


/* Personal controls are tucked away while the story plays. */
#keepsakes{display:flex;align-items:center;gap:clamp(16px,2vw,34px)}
#keepsakes button{min-height:42px;gap:8px;text-shadow:0 1px 5px #081426}
#keepsakes svg,.rows svg{color:var(--gold)}
#explore{font:15px Georgia,serif;letter-spacing:1px}
#studio,#sharing,#journeys,#scan{scrollbar-width:thin;scrollbar-color:#887960 #0c1d31;max-height:94dvh;padding:31px 32px 29px;background:radial-gradient(ellipse at 20% 0,#203a56,transparent 62%),#0b1a2e}
:is(#studio,#sharing,#journeys,#scan) h2{font-size:25px;margin:0 auto 26px}
:is(#studio,#sharing,#journeys,#scan) .close{width:33px;height:33px;top:16px;right:16px}
#studio{width:min(820px,94vw)}
.fitting{display:grid;grid-template-columns:minmax(0,1fr) minmax(325px,1.06fr);gap:32px}
#portrait{position:relative;min-width:0;overflow:hidden;border-radius:160px 160px 13px 13px;background:linear-gradient(#122949,#617893);cursor:grab;touch-action:none}
#portrait:active{cursor:grabbing}
#portrait::after{content:"";position:absolute;inset:0;box-shadow:inset 0 0 0 1px #f7dfae91,inset 0 -15px 42px #07142c36;border-radius:inherit;pointer-events:none}
#portrait canvas{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
.options{display:flex;flex-direction:column;min-height:437px}
.segment,.samples{display:flex;align-items:center;justify-content:space-between;gap:7px}
.segment{border-bottom:1px solid #d3d9e433;margin-bottom:14px;gap:0}
.segment button{flex:1;color:#b5c3d5;padding:8px 0 13px;font-size:15px;letter-spacing:1px;border-bottom:2px solid transparent;margin-bottom:-1px}
.segment button[aria-pressed=true]{color:#ffdc9c;border-color:#f1ca83}
.field{display:flex;align-items:center;justify-content:space-between;gap:14px;min-height:57px;font-size:14px;letter-spacing:.1em;color:#e4d9c1}
.samples{flex:1;min-width:0}
.field{white-space:nowrap}
.samples button:not(.swatch){flex:1;border-radius:8px;border:1px solid #b7c8e232;height:37px;font-size:13px;color:#d9e2ef;white-space:nowrap;letter-spacing:.04em}
.samples button:not(.swatch)[aria-pressed=true]{border-color:#f7d79a9e;background:#fed0801a;color:#ffda97}
.samples button:not(.swatch):hover{background:#f9d08c20}
.samples .swatch,.samples input[type=color]{position:relative;width:32px;height:38px;margin:0;cursor:pointer;border:0;background:none;box-sizing:border-box;padding:0}
.swatch::before,.samples input::before{content:"";display:block;position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);border-radius:50%;width:25px;height:25px;background:var(--sample);box-shadow:inset 0 0 0 1px #ffe3b165}
.swatch[aria-pressed=true]::before,.samples input.tinted::before{outline:1.5px solid #ffdb9a;outline-offset:3px}
.samples input[type=color]{appearance:none;-webkit-appearance:none}
.samples input::-webkit-color-swatch-wrapper{display:none}
.samples input::-moz-color-swatch{opacity:0}
.samples input:not(.tinted)::before{background:conic-gradient(#de7f82,#eac887,#6bb999,#6aace7,#bc8bc8,#de7f82)}
.samples input::after{content:"+";position:absolute;left:50%;top:50%;transform:translate(-50%,-52%);color:white;text-shadow:0 1px 4px #1d2b45;font-size:20px}
#setting .field{display:block;margin-top:20px}
#setting .samples{margin-top:15px;display:grid;grid-template-columns:repeat(3,1fr);gap:10px}
#setting .motif{grid-template-columns:repeat(4,1fr)}
#setting .samples button{height:45px}
#setting .field+.field{margin-top:30px}
.finish{margin-top:auto;padding-top:20px;display:flex;align-items:center;justify-content:space-between;border-top:1px solid #d3d9e42b}
.finish .plain{font-size:13px;letter-spacing:1px;color:#bcc9d9;min-height:40px}
.finish .primary{margin:0;min-width:135px;height:44px}
#sharing{width:min(625px,94vw)}
.parcel{display:grid;grid-template-columns:39% 1fr;gap:30px;align-items:center}
#printPreview canvas{display:block;width:100%;height:auto;box-shadow:0 12px 24px #03091470}
.rows{display:grid;gap:3px;min-width:0}
.rows button{padding:0 5px;justify-content:flex-start;font-size:15px;letter-spacing:.07em;min-height:53px;border-bottom:1px solid #ffe2a928;gap:13px}
.rows button:last-child{border:0}
.rows button:hover,.finish .plain:hover,#saveStamp:hover{color:#ffda97}
.rows small{margin-left:auto;letter-spacing:.04em}
#parcelNote,#compatibility:not(:empty),#journeyError:not(:empty),#parcelStatus:not(:empty){display:block;text-align:center;line-height:1.7;margin:20px auto 0;text-wrap:balance}
#journeyError,#parcelStatus{font-size:14px;color:var(--gold)}
#stamp{display:block;width:min(306px,100%);margin:auto}
#saveStamp{display:flex;margin:22px auto 0;padding:5px}
@media(max-width:760px){
 #keepsakes{gap:16px}
 #keepsakes button{gap:5px;font-size:13px;letter-spacing:1px;min-height:36px}
 #explore{font-size:13px;padding:0 11px}
 #hands span{display:none}#hands{width:36px;padding:0}
 #studio,#sharing,#journeys,#scan{padding:23px 20px 20px;width:min(93vw,452px);max-width:96vw}
 :is(#studio,#sharing,#journeys,#scan) h2{margin:0 auto 16px;font-size:22px}
 :is(#studio,#sharing,#journeys,#scan) .close{top:14px;right:13px}
 .fitting{display:flex;flex-direction:column;gap:10px}
 #portrait{height:clamp(135px,30dvh,280px);border-radius:12px}
 .options{min-height:348px}
 .segment{margin-bottom:6px}
 .segment button{padding:7px 0 10px;font-size:14px}
 .field{min-height:47px;gap:11px;font-size:13px}
 .samples{gap:5px}
 .samples button:not(.swatch){font-size:12px;height:34px}
 .swatch::before,.samples input::before{width:23px;height:23px}
 #setting .field{margin-top:12px}#setting .field+.field{margin-top:19px}
 #setting .samples{gap:7px;margin-top:10px}
 #setting .samples button{height:39px}
 .finish{padding-top:12px}
 .finish .primary{height:40px;min-width:120px;font-size:14px}
 .parcel{grid-template-columns:1fr;gap:14px}
 #printPreview canvas{width:auto;height:clamp(139px,34dvh,305px);margin:5px auto}
 .rows button{min-height:45px;font-size:14px}
 #parcelNote,#compatibility:not(:empty){margin-top:13px}
}
@media(max-width:390px){
 #keepsakes{gap:12px}#keepsakes button{font-size:12px;gap:4px}
 #keepsakes svg{width:17px}
 #explore svg{display:none}
 #studio{padding-inline:15px}
 .samples{gap:4px}
}
@media(max-width:360px){
 :root{--edge:4vw}#keepsakes{gap:10px}#keepsakes button{letter-spacing:0}
 #keepsakes svg{width:15px}#hands,#full{width:32px;height:32px}
 #explore{font-size:12px;height:32px;padding:0 8px}
 .field{gap:8px}.swatch::before,.samples input::before{width:21px;height:21px}
}
@media(max-height:670px) and (max-width:760px){
 #studio{padding-block:16px}
 #studio h2{margin-bottom:12px}
 #portrait{height:max(114px,calc(92dvh - 414px))}
 .field{min-height:43px}.options{min-height:320px}
}
@media(max-height:480px) and (min-width:575px){
 #studio{width:96vw}
 .fitting{display:grid;grid-template-columns:1fr minmax(290px,1.15fr);gap:20px}
 #portrait{position:sticky;top:0;height:min(73vh,320px);border-radius:12px}
 .parcel{grid-template-columns:39% 1fr}
 #printPreview canvas{height:auto;width:96%}
}
</style><style>/* The same surface is also the optional DOM Overlay for handheld WebXR. */
#winter-xr{
  --wx-ink:#fff2d6;
  --wx-gold:#f6d191;
  --wx-border:1px solid #f2ce8a66;
  --wx-glass:linear-gradient(125deg,#152c47e8,#07172ce8);
  position:fixed;inset:0;isolation:isolate;z-index:80;overflow:hidden;
  height:100dvh;width:100%;background:#07162a;color:var(--wx-ink);
  font-family:"Microsoft YaHei","PingFang SC",sans-serif;
  -webkit-user-select:none;user-select:none;touch-action:none;
}
#winter-xr[data-mode=ar]{background:transparent}
#winter-xr>video,#winter-xr>canvas,#winter-xr #xr-surface{
  display:block;position:absolute;inset:0;width:100%;height:100%;
  margin:0;pointer-events:none;object-fit:cover;
}
#winter-xr>video{z-index:0}
#winter-xr>canvas{z-index:1}
#winter-xr:is([data-mode=ar],[data-mode=vr])>canvas{visibility:hidden}
#winter-xr #xr-surface{
  z-index:2;touch-action:none;cursor:grab;pointer-events:auto;
  background:linear-gradient(#04102579 0%,transparent 20%,transparent 66%,#0410259e);
}
#winter-xr[data-mode=ar] #xr-surface{background:transparent}
#winter-xr #xr-surface:active{cursor:grabbing}
#winter-xr .wx-top{
  position:absolute;z-index:3;
  left:max(4vw,env(safe-area-inset-left),16px);
  right:max(4vw,env(safe-area-inset-right),16px);
  top:max(3.8vh,env(safe-area-inset-top),15px);
  display:flex;align-items:center;justify-content:space-between;
  gap:10px;pointer-events:none;
}
#winter-xr .wx-mark{
  display:flex;align-items:center;gap:.52em;
  font:normal clamp(18px,2.2vw,24px)/1.2 var(--song,serif);
  text-shadow:0 1px 5px #001327,0 0 22px #081529;
  color:var(--wx-ink);letter-spacing:.14em;
}
#winter-xr .wx-mark span{color:var(--wx-gold);font-size:1.45em}
#winter-xr .wx-dock{
  position:absolute;z-index:3;left:50%;transform:translateX(-50%);
  bottom:max(4vh,env(safe-area-inset-bottom),16px);
  display:flex;align-items:center;flex-wrap:wrap;justify-content:center;
  width:min(97%,920px);gap:12px;pointer-events:none;
}
#winter-xr .wx-tools,#winter-xr #xr-exit{
  background:var(--wx-glass);border:var(--wx-border);
  box-shadow:0 6px 28px #01071347;
  -webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px);
  border-radius:42px;pointer-events:auto;
}
#winter-xr .wx-tools{
  display:flex;align-items:center;justify-content:center;padding:4px;
  gap:2px;max-width:100%;
}
#winter-xr button{
  display:inline-flex;align-items:center;justify-content:center;
  border:1px solid transparent;min-height:42px;min-width:52px;
  font:normal 14px/1.5 var(--body,sans-serif);letter-spacing:.09em;
  color:var(--wx-ink);border-radius:36px;padding:0 17px;
  white-space:nowrap;touch-action:manipulation;
}
#winter-xr #xr-exit{padding:0 20px;min-height:44px;gap:9px}
#winter-xr #xr-exit::before{
  content:"";width:7px;height:7px;transform:rotate(45deg);
  border:solid currentColor;border-width:0 0 1.5px 1.5px;
}
#winter-xr button:not(:disabled):hover{background-color:#e5be7c1f}
#winter-xr button[aria-pressed=true],#winter-xr button.wx-gold{
  color:#2b2017;background:linear-gradient(122deg,#ffe9c4,#edc483);
  box-shadow:inset 0 0 0 2px #fff1cc47;border-color:#ffecc2;
}
#winter-xr button:disabled,#winter-xr input:disabled{opacity:.45;cursor:default}
#winter-xr #xr-hint{
  flex-basis:100%;margin:0 auto 3px;padding:0 7px;
  font:normal clamp(15px,1.45vw,19px)/1.6 var(--song,serif);
  letter-spacing:.09em;text-align:center;text-wrap:balance;
  color:#fff9eb;text-shadow:0 1px 3px #02112e,0 2px 14px #020c1b,0 0 5px #020917;
}
#winter-xr #xr-hint:empty{display:none}
#winter-xr label,#winter-xr output{
  font-size:13px;color:var(--wx-gold);line-height:1.45;
  margin:0;white-space:nowrap;letter-spacing:.06em;
}
#winter-xr label{padding-left:14px}
#winter-xr output{width:48px;text-align:center;font-variant-numeric:tabular-nums}
#winter-xr input[type=range]{
  width:clamp(70px,12vw,142px);height:34px;padding:0;margin:0 5px;
  border:0;background:none;accent-color:var(--wx-gold);touch-action:none;
}
#winter-xr[data-stereo=true] #xr-surface::after{
  content:"";position:absolute;inset:0 auto 0 50%;width:1px;background:#04091699;
}
#winter-xr[data-stereo=true] #xr-surface{background:transparent}
#winter-xr[data-stereo=true] .wx-top{justify-content:flex-end}
#winter-xr[data-stereo=true] :is(.wx-mark,.wx-places,#xr-reset,#xr-gyro){display:none}
#winter-xr[data-stereo=true] .wx-dock{
  left:auto;right:max(4vw,env(safe-area-inset-right),16px);
  width:auto;transform:none;justify-content:flex-end;
}
#winter-xr[data-stereo=true] .wx-tools{padding:0;background:none;border:none;box-shadow:none}
#winter-xr[data-stereo=true] :is(#xr-stereo,#xr-exit){
  font-size:13px;padding:0 13px;min-height:38px;
  color:var(--wx-ink);background:#07172cb3;border:var(--wx-border);
  box-shadow:none;
}
@media(max-width:760px){
  #winter-xr .wx-dock{gap:8px;width:96%;bottom:max(2.6vh,env(safe-area-inset-bottom),12px)}
  #winter-xr button{padding:0 12px;letter-spacing:.05em;font-size:13px}
  #winter-xr .wx-tools{padding:3px}
  #winter-xr .wx-tools label{padding-left:9px}
  #winter-xr input[type=range]{width:clamp(70px,21vw,125px)}
  #winter-xr .wx-top{top:max(2.8vh,env(safe-area-inset-top),14px)}
  #winter-xr output{width:40px}
}
@media(max-height:510px) and (orientation:landscape){
  #winter-xr .wx-top{top:max(10px,env(safe-area-inset-top))}
  #winter-xr .wx-dock{gap:6px;bottom:max(9px,env(safe-area-inset-bottom))}
  #winter-xr #xr-hint{font-size:13px;margin:0;line-height:1.2}
  #winter-xr button,#winter-xr #xr-exit{font-size:13px;min-height:36px;padding:0 11px}
  #winter-xr .wx-tools{padding:2px}
  #winter-xr input[type=range]{width:75px}
}
</style><style>#midnight{position:absolute;top:9%;pointer-events:none;width:100%;text-align:center;font:italic clamp(31px,6vh,85px) Georgia;color:#ffebc6;letter-spacing:.1em;text-shadow:0 0 16px #08182c}
#importGift{margin-right:auto;margin-left:28px;font-size:13px;letter-spacing:1px}
#importGift svg{color:var(--gold)}
@media(max-width:680px){
 #importGift{margin-left:13px;font-size:11px;letter-spacing:0}
 #importGift svg{display:none}
}
@media(max-width:368px){#date{letter-spacing:.04em}#date i{width:14px}}
/* The invitation, worktable and stopped clock share the globe's brass accents. */
#homeActions .primary{letter-spacing:1.6px}
#endActions>div{display:flex;gap:18px;justify-content:center;align-items:center}
#endActions>div button{margin-inline:0}
.addressed #intro{white-space:pre-line;overflow-wrap:anywhere;line-height:1.65}
body[data-phase=final] .hero .kicker{font:clamp(16px,1.5vw,25px) var(--song);letter-spacing:.12em}
#letter{width:min(806px,94vw);padding:31px 34px 20px;background:radial-gradient(ellipse at 6% 0,#203c56,transparent 65%),#0a192e}
#letter h2{font-size:25px;margin:0 0 26px}
#letter .workbench{display:grid;grid-template-columns:1.1fr 1fr;gap:30px}
#letter section{min-width:0}
#letter section+section{padding-left:26px;border-left:1px solid #f6cf882e;display:flex;flex-direction:column}
#letter .names{gap:12px}
#letter input,#letter textarea{border-color:#91adc74d;background:#06152891;padding:8px 10px;margin-top:7px;font-size:14px}
#letter label{margin-bottom:15px}
#letter #noteLabel,.inviteLabel{color:var(--ivory);margin:0;font:14px var(--body)}
#pastLetter{border-left:1px solid #f7d08b;padding:6px 0 6px 13px;font:16px/1.55 var(--song);margin:0 0 17px;color:#f8dba7;overflow-wrap:anywhere}
.createTools,#invites{display:flex;justify-content:space-between;gap:6px}
.createTools .capsule,#invites button{height:38px;flex:1 0 auto;padding:0 6px;border-radius:10px;background:#132a42;border:1px solid #b1c4d93d;font-size:13px;letter-spacing:.03em}
.createTools .capsule:hover,#invites button:hover,#invites button[aria-pressed=true]{border-color:#e6bf7fa1;color:#ffe3b0;background:#f1c17112}
#invites{margin:10px 0 15px}
#inkEntry{align-self:flex-start;margin:-4px 0 19px;letter-spacing:1px;color:#f6cf90;font-size:13px;padding:4px 0}
#scenePreview{width:100%;height:151px;position:relative;overflow:hidden;border:1px solid #efce9147;border-radius:12px;margin-top:13px;background:#0c1d33}
#scenePreview canvas{width:100%;height:100%;object-fit:cover;object-position:center 43%}
#designCaption{position:absolute;bottom:9px;left:13px;font:14px var(--song);text-shadow:0 1px 4px #041126,0 0 8px #000;letter-spacing:.1em}
#seal{margin:auto auto 14px;min-width:190px}
#testStory{margin:0 auto 6px;min-height:30px;font-size:13px}
#giving{border-top:1px solid #f6cf8826;padding-top:12px;margin:18px 0 6px}
#giving button{font-size:13px}
#giftLink:disabled{display:none}
.sealed #seal svg{animation:seal .5s ease-in-out}
@keyframes seal{to{transform:rotate(360deg)}}
#setting .field,#setting .field+.field{margin:10px 0}
#setting .samples{gap:5px;margin-top:6px}
#setting .samples button{height:32px}
#setting .field{font-size:13px}
#setting:not([hidden])+.finish{padding-top:10px}
#pins{position:absolute;inset:0;pointer-events:none}
.pin{pointer-events:auto;touch-action:manipulation;position:absolute;transform:translate(-50%,-50%);width:45px;height:45px;border-radius:50%;background:radial-gradient(#ffdb9794,#63331eaa 46%,#61431c3a 68%,transparent 72%);color:#fff8e9;filter:drop-shadow(0 1px 3px #101a29)}
.pin:active{transform:translate(-50%,-50%) scale(.94)}
.pin:before{content:"";position:absolute;inset:5px;border-radius:50%;border:1px solid #ffdd92;box-shadow:0 0 15px #ffa7239e,inset 0 0 9px #ffa72373;animation:pulse 2.6s ease-in-out infinite}
.pin.read:not(:hover){opacity:.65}
.pin.read:before{animation:none}
.pin span{position:absolute;top:95%;font:14px var(--song);letter-spacing:.05em;white-space:nowrap;text-shadow:0 0 6px #031225,0 0 4px #081c33,1px 1px 2px #000}
.pin.aim,.pin:hover{background:#896032d9;box-shadow:0 0 20px #ffcb60}
#previous{position:absolute;top:max(4.5vh,18px);left:calc(var(--edge) + 56px)}
@keyframes pulse{50%{transform:scale(1.16);opacity:.62}}
#letters small{display:block;color:var(--gold);font-size:14px}
#letters p{padding:10px 0;border-bottom:1px solid #ffda9529;overflow-wrap:anywhere;white-space:pre-line}
#still{position:absolute;inset:0;text-align:center;pointer-events:none;text-shadow:0 1px 6px #041126,0 0 19px #050c28}
#stillTime{position:absolute;top:5.5%;left:50%;transform:translateX(-50%);font:italic clamp(30px,6.1vh,82px) Georgia;letter-spacing:.07em;color:#ffebc6}
#elapsed{position:absolute;top:calc(5.5% + 8.2vh);left:0;width:100%;font:17px var(--song);letter-spacing:.12em}
#meetPrompt,#stillNote{font:clamp(16px,2.4vh,27px)/1.6 var(--song);letter-spacing:.08em;text-shadow:0 1px 5px #06142d,0 0 14px #020a1e;max-width:min(87vw,28em);margin:0 auto 16px;text-wrap:balance;overflow-wrap:anywhere}
#stillNote{position:absolute;left:0;right:0;bottom:calc(max(5.6vh,env(safe-area-inset-bottom)) + 54px)}
#holdActions{display:flex;justify-content:center;align-items:center;gap:21px}
#holdSecond{touch-action:none;-webkit-touch-callout:none;user-select:none;min-width:205px;border-color:#f2cf87a3;background:#0b192c99;color:#ffe3a9}
#holdSecond.held{background:#e8c08230;box-shadow:0 0 25px #ffd46255}
#thaw{min-height:44px;color:#fff5dc;letter-spacing:1px;text-shadow:0 0 9px #05142b}
body:is([data-phase=meet],[data-phase=stay]) #shade{background:linear-gradient(#010e22ab,transparent 30%,transparent 58%,#000e28f2 99%)}
body[data-phase=street] #advance{padding:8px 25px;border:1px solid #ffe8b37a;border-radius:32px;background:#081b35bd}
@media(max-width:760px){
 #letter{padding:25px 20px 18px;max-height:94dvh}
 #letter .workbench{display:block}
 #letter section+section{border:0;padding:0;margin-top:16px}
 #letter h2{font-size:22px;margin-bottom:16px}
 #letter label{margin-bottom:10px}
 #letter .createTools button,#invites button{font-size:12px;height:34px}
 #letter #note{height:68px}
 #letter #seal{margin:3px auto 6px;height:43px}
 #letter #giving{margin-top:6px}
 #scenePreview{height:115px;margin-top:9px}
 #invites{margin-block:7px}
 #inkEntry{margin:3px 0 9px}
 #previous{top:max(2.8vh,env(safe-area-inset-top));left:calc(var(--edge) + 42px);padding:0 10px;font-size:12px}
 #previous svg{display:none}
 #choices{gap:7px}
 #choices button{padding:0 12px;min-width:60px}
 #holdActions{gap:14px}
 #holdSecond{min-width:0;padding:0 12px;height:42px}
 #thaw{font-size:13px}
}
@media(max-aspect-ratio:11/10){
 #homeActions .primary{font-size:14px;letter-spacing:.06em;padding:0 14px}
 #endActions{flex-direction:column;gap:6px;bottom:6%}
 #endActions>div{gap:22px}
 body[data-phase=final] #intro,body[data-phase=final] #intro.long{bottom:calc(6% + 94px);line-height:1.45}
 body[data-phase=final] .hero .kicker{font-size:15px;top:11%}
 #stillTime{top:9%;font-size:min(9vw,5.6vh)}
 #elapsed{top:calc(9% + min(12vw,7.2vh));font-size:15px}
 #stillNote{bottom:calc(6.5vh + 46px);font-size:16px;line-height:1.4}
 body[data-phase=final] #auto{visibility:hidden}
 body[data-phase=final] #date{display:none}
 body[data-phase=final] #keepsakes button{gap:4px;letter-spacing:0}
 body[data-phase=final] #keepsakes svg{display:none}
}
@media(max-width:370px){
 #homeActions{gap:8px}
 #homeActions .primary{gap:5px;font-size:13px;padding:0 12px}
 .createTools{gap:4px}
 #letter{padding-inline:13px}
 body[data-phase=final] #keepsakes{gap:7px}
 #choices button{padding-inline:10px;min-width:55px}
}
@media(max-height:670px) and (max-aspect-ratio:11/10){
 #endActions{bottom:2%}
 body[data-phase=final] #intro,body[data-phase=final] #intro.long{bottom:calc(2% + 78px);font-size:12px}
}
@media(prefers-reduced-motion:reduce){.pin:before{animation:none}}

/* At a stop the central action stays in the same place as in the rest of the journey. */
#chapterCaption{position:absolute;bottom:calc(max(4vh,env(safe-area-inset-bottom)) + 63px);width:100%;pointer-events:none;text-align:center;color:#fff8e7;text-shadow:0 1px 5px #051631,0 0 12px #000c}
#chapterCaption:before{content:"";position:absolute;inset:-90px 0 -130px;background:linear-gradient(transparent,#030f22cc 62%,#02091bba);z-index:-1}
#chapterCaption{isolation:isolate}
#chapterIndex{font:italic 15px Georgia;letter-spacing:.18em;color:#ffd499;display:flex;align-items:center;justify-content:center;gap:13px}
#chapterIndex:before,#chapterIndex:after{content:"";width:33px;height:1px;background:#efc58180}
#chapterText{font:clamp(18px,2.9vh,30px)/1.58 var(--song);letter-spacing:.07em;max-width:min(31em,88vw);margin:10px auto 0;text-wrap:balance;overflow-wrap:anywhere}
#chapterNav{position:absolute;inset:0;display:flex;align-items:center;justify-content:space-between;max-width:420px;margin:auto;pointer-events:none}
#chapterNav button{min-height:44px;min-width:56px;font-size:14px;text-shadow:0 1px 4px #000;color:#ffedce}
#chapterNav button:disabled,#controls.busy #chapterNav{visibility:hidden}
body[data-phase=street] #controls{bottom:max(4vh,env(safe-area-inset-bottom))}
#letter label:has(#memory){margin-bottom:6px}
#memory{height:77px}
.story-entry{display:flex;align-items:center;gap:12px;margin-bottom:11px}
#arrange{flex:1;min-height:39px;justify-content:space-between;border-bottom:1px solid #e0bb7e54;color:#ffdc9f;font:16px var(--song);letter-spacing:.08em}
#arrange svg{width:18px;transition:transform .25s}
#arrange:hover svg{transform:translateX(3px)}
#undoStory{font-size:13px;min-height:38px;color:#c9d7e7}
#storyboard{width:min(866px,94vw);padding:26px 30px 21px;max-height:94dvh;background:radial-gradient(ellipse at 8% 20%,#233f5b,transparent 72%),#0a192e;scrollbar-width:thin}
#storyTitle{font-size:25px;margin:2px auto 23px}
.story-grid{display:grid;grid-template-columns:1.25fr 1fr;gap:26px}
.story-grid section,.story-grid label{min-width:0}
.story-grid label{font-size:13px;color:#e3d9c8;margin-bottom:13px}
.story-picture{position:relative;overflow:hidden;border-radius:13px;background:#11243c;border:1px solid #ffd99554}
#storyStill{width:100%;height:auto;display:block}
#storySubtitle{position:absolute;inset:auto 0 0;padding:15% 6% 5%;background:linear-gradient(transparent,#031329d9 78%);font:17px/1.58 var(--song);letter-spacing:.06em;text-shadow:0 1px 4px #050c22;text-align:center;overflow-wrap:anywhere;text-wrap:balance}
#storyTabs{display:flex;gap:7px;margin-top:12px}
#storyTabs button{flex:1;flex-direction:column;gap:6px;color:#b8c7d7;font-size:13px;padding:10px 0;letter-spacing:.04em;border-radius:9px;border:1px solid transparent}
#storyTabs button[aria-pressed=true],#storyTabs button:hover{color:#ffde9e;background:#f4c06d0c;border-color:#f6d59c69}
#storyTabs svg{width:23px;height:23px;stroke-width:1.4}
#storyFields{display:grid;grid-template-columns:1fr 1fr;gap:0 13px}
.story-grid select,.story-grid textarea{display:block;width:100%;color:#fff5df;line-height:1.55;font-size:15px;letter-spacing:.03em;background:#06152891;border:1px solid #91adc74d;padding:7px 10px;border-radius:9px;margin:6px 0 0}
.story-grid select{height:39px;color-scheme:dark;cursor:pointer}
.story-grid option{background:#12243c}
.story-grid select:focus-visible{outline:2px solid #fcce8a}
#storyExtras label:has(input){display:flex;align-items:center;gap:8px;margin:0 0 8px;line-height:1.6;cursor:pointer}
#storyExtras input{width:16px;height:16px;margin:0;accent-color:#edc388;flex-shrink:0}
#storyExtras span{color:#ffd699;margin:0;font-size:13px}
#storyExtras label:last-child{margin:0}
.story-assist,.story-finish{display:flex;align-items:center;gap:9px 18px;flex-wrap:wrap}
.story-assist{padding:10px 0 8px;font-size:12px;color:#b6c8de}
.story-assist button{font-size:12px;letter-spacing:.04em;color:#b6c8de;min-height:32px;overflow-wrap:anywhere;text-decoration:underline;text-underline-offset:5px;text-decoration-color:#b6c8de55}
.story-assist button:hover{color:#ffda98}
.story-assist output{margin:0;min-height:0}
.story-finish{border-top:1px solid #f6cf882e;padding-top:14px}
.story-finish .plain{font-size:14px;letter-spacing:1px;min-height:38px}
.story-finish .primary{margin:0 0 0 auto;min-width:155px;height:44px}
#director.settings-only>:is(#aiHistory,.ai-head,#aiPrompt,#aiIdeas,#aiLetter,.ai-privacy){display:none}
#director.settings-only .finish{justify-content:flex-end}
#director.settings-only #aiBack{color:#ffda98}
@media(max-width:760px){
 #storyboard{padding:20px 15px 16px}
 #storyTitle{margin:3px auto 14px;font-size:21px}
 .story-grid{display:block}
 .story-picture{max-width:365px;margin:auto}
 #storySubtitle{font-size:15px;line-height:1.4}
 #storyTabs{margin:7px 0 11px;gap:5px}
 #storyTabs button{flex-direction:row;gap:4px;font-size:11px;letter-spacing:0;min-height:41px;padding:3px 0}
 #storyTabs svg{width:17px;height:17px}
 .story-grid textarea,.story-grid select{font-size:16px;padding:5px 7px;margin-top:4px;line-height:1.4}
 .story-grid label{margin-bottom:9px}
 .story-grid select{height:35px}
 .story-assist,.story-finish{gap:5px 12px}
 .story-assist{padding:4px 0}
 .story-finish{padding-top:9px}
 .story-finish .plain{font-size:12px;letter-spacing:0}
 .story-finish .primary{min-width:105px;font-size:14px;letter-spacing:1px;height:41px;padding:0 12px}
 #chapterText{letter-spacing:.05em;line-height:1.52;font-size:19px}
 #chapterNav button{font-size:13px;letter-spacing:.06em}
 #chapterNav:not([hidden])+#advance{font-size:14px;letter-spacing:.04em;padding:7px 12px;gap:5px}
}
@media(max-height:500px){
 #chapterCaption{bottom:calc(4vh + 50px)}
 #chapterText{font-size:15px;line-height:1.36}
 #chapterIndex{font-size:12px}
}

body[data-phase=home]:not(.addressed) .hero .kicker{font:clamp(13px,1.12vw,20px)/1.5 var(--song);letter-spacing:.18em;gap:12px}
body[data-phase=home]:not(.addressed) #intro{letter-spacing:.09em}
@media(max-aspect-ratio:11/10){
 body[data-phase=home]:not(.addressed) .hero .kicker{font-size:clamp(12px,3.46vw,17px);letter-spacing:.12em;gap:9px}
 #homeActions .primary{letter-spacing:.05em}
 #homeActions button{white-space:nowrap}
}
@media(max-width:350px),(max-height:520px){
 body[data-phase=home]:not(.addressed) .hero .kicker{font-size:11px;letter-spacing:.07em;gap:5px}
 body[data-phase=home]:not(.addressed) #intro{font-size:13px;letter-spacing:.02em}
}
@media(min-aspect-ratio:11/10) and (max-width:830px){
 body[data-phase=home]:not(.addressed) .hero{left:5%;width:38%}
 body[data-phase=home]:not(.addressed) #intro{font-size:clamp(12px,1.9vw,16px);letter-spacing:.01em}
}

@media(max-width:355px){
 #storyTabs button{flex-direction:column;gap:3px}
 #storyTabs span{white-space:nowrap}
 #storyboard{padding-inline:12px}
 #storyboard .story-finish .primary{min-width:95px}
}
@media(max-width:760px) and (max-height:720px){
 .story-finish{position:sticky;bottom:-16px;margin:0 -12px -15px;padding:9px 12px 12px;background:#0d2138;z-index:1}
 #storyboard{scroll-padding-bottom:78px}
}

.story-tone,.story-tone label{display:flex;align-items:center;gap:9px}
.story-tone{justify-content:space-between;margin-top:11px}
.story-tone label{margin:0;white-space:nowrap}
.story-tone #storyVoice{margin:0;width:auto;font-size:14px}
#peekEnding{font-size:14px;color:#ffdda5;min-height:42px;letter-spacing:.04em}
#peekTime{position:absolute;inset:0 0 auto;padding:5% 0 8%;background:linear-gradient(#041123cc,transparent);color:#ffecb9;font:italic clamp(23px,3.2vh,32px) Georgia;letter-spacing:.08em;text-align:center;text-shadow:0 0 8px #171626,0 1px 3px #07091d}
.story-picture.ending #storySubtitle{background:linear-gradient(transparent,#06142b 95%);padding-top:25%}
#dissolve{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
@media(prefers-reduced-motion:no-preference){
 #stillNote:not([hidden]),.story-picture.ending #storySubtitle{animation:openLast 1.25s both}
 @keyframes openLast{from{opacity:0;filter:blur(4px);translate:0 7px}to{opacity:1;filter:blur(0);translate:0 0}}
}
@media(max-width:760px){
 .story-tone{margin:0 0 9px;gap:4px}
 #peekEnding{font-size:13px}
 .story-tone label{gap:5px}
}
</style><style>#keepsake{
  width:min(518px,94vw);max-width:96vw;max-height:94dvh;
  padding:30px 34px 26px;scrollbar-width:thin;scrollbar-color:#887960 #0c1d31;
  background:radial-gradient(ellipse at 16% 0,#213c59,transparent 61%),#0b1a2e;
}
#keepsake h2{font-size:25px;margin:0 auto 20px}
#keepsake .close{height:38px;width:38px;right:13px;top:12px}
#keepsake .segment{margin-bottom:18px}
#keepsake .segment button{gap:7px}
#keepsake section{margin:0 0 9px}
#keepsake button:disabled{cursor:default;opacity:.45}
#ks-spots{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:7px}
#ks-spots button{
  position:relative;gap:7px;min-height:65px;flex-direction:column;
  font-size:13px;letter-spacing:.08em;border-radius:10px;
  border:1px solid #b7c8e232;color:#d9e2ef;
}
#ks-spots button[aria-pressed=true]{
  background:linear-gradient(155deg,#ffe9ab20,#ffdca908);
  color:var(--gold);border-color:#f7d79aa6;
}
#ks-spots .ks-filled::after{
  content:"";position:absolute;right:7px;top:7px;width:5px;height:5px;
  border-radius:50%;background:#ffdc93;box-shadow:0 0 7px #ffbe55a6;
}
#ks-caption{display:flex;align-items:center;justify-content:space-between;margin:17px 0 8px}
#ks-caption span{margin:0;font-size:14px;color:var(--ivory)}
#ks-limit{font-variant-numeric:tabular-nums}
#ks-text{display:block;margin:0 0 13px;padding:10px 12px;line-height:1.65}
#ks-frame{position:relative}
#ks-choose{
  display:flex;position:relative;isolation:isolate;overflow:hidden;
  width:100%;height:clamp(96px,18dvh,145px);
  border:1px dashed #f7d79a61;border-radius:11px;
  color:#e3cfb0;background:#06142780;
}
#ks-choose span{
  display:inline-flex;align-items:center;justify-content:center;gap:9px;
  font-size:14px;letter-spacing:.11em;
}
#ks-choose b{font-weight:normal}
#ks-choose svg{width:21px;height:21px}
#ks-image{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;z-index:-1}
#ks-image:not([hidden])+span{
  position:absolute;bottom:6px;left:7px;border-radius:17px;
  padding:6px 12px;background:#081528c9;color:#fff0d7;
  font-size:12px;letter-spacing:.03em;gap:5px;
}
#ks-image:not([hidden])+span svg{width:15px;height:15px}
#ks-remove{
  position:absolute;top:5px;right:5px;background:#081528ce;
  width:36px;height:36px;border:1px solid #f7d79a61;border-radius:50%;
}
#ks-remove svg{width:17px;height:17px}
#ks-instruction{margin:21px 0 14px;font:15px/1.85 var(--song);text-align:center;letter-spacing:.04em;text-wrap:balance}
#ks-sheet{
  display:block;width:100%;aspect-ratio:440/256;
  border-radius:13px;box-shadow:inset 0 0 0 1px #d1e6ff4d,inset 0 0 40px #a0c5e339;
  background:
    radial-gradient(1px 1px at 18% 26%,#fffdf3,transparent),
    radial-gradient(2px 2px at 77% 76%,#fffde8,transparent),
    radial-gradient(1px 1px at 62% 13%,#fffdf3,transparent),
    radial-gradient(1px 1px at 11% 67%,#fffdf3,transparent),
    radial-gradient(2px 2px at 86% 35%,#fffdf3,transparent),
    radial-gradient(ellipse at center,#112947,#233f5b 65%,#4b6987);
  touch-action:none;cursor:crosshair;
}
#keepsake .ks-actions{display:flex;gap:8px;align-items:center;justify-content:space-between;margin-top:4px}
#keepsake .ks-actions button{min-height:40px;white-space:nowrap;font-size:13px;letter-spacing:.07em;color:#edd5ad}
#keepsake .ks-actions small{line-height:1.6}
#keepsake :is(#ks-spots button,#ks-choose):not(:disabled):hover{background-color:#ffdc9c20}
#keepsake :is(.ks-actions button,.close,#ks-remove):not(:disabled):hover{color:#ffce7c}
#keepsake .finish{padding-top:16px;gap:14px}
#ks-status{font-size:13px;line-height:1.6;color:#bbc9db;letter-spacing:.03em}
#ks-status.ks-warning{color:#ffd08f}
@media(max-width:540px),(max-height:700px){
  #keepsake{padding:22px 20px 19px}
  #keepsake h2{font-size:22px;margin-bottom:14px}
  #keepsake .close{top:10px;right:8px}
  #keepsake .segment{margin-bottom:13px}
  #ks-caption{margin-top:12px}
  #ks-spots button{min-height:55px;gap:5px;font-size:12px}
  #ks-text{font-size:16px;padding:8px 10px;line-height:1.48;margin-bottom:10px}
  #keepsake .finish{padding-top:13px;gap:8px}
  #keepsake .finish .primary{min-width:100px;height:42px}
  #ks-instruction{margin:13px 0}
}
@media(max-width:370px){
  #keepsake{padding-inline:15px}
  #keepsake h2{font-size:20px}
  #keepsake .ks-actions small{font-size:11px;letter-spacing:0}
  #ks-status{font-size:12px}
}
</style><style>#director {
  width:min(535px,94vw);max-width:96vw;max-height:94dvh;padding:27px 31px 23px;
  background:radial-gradient(ellipse at 20% 0,#203a56,transparent 62%),#0b1a2e;
  scrollbar-width:thin;scrollbar-color:#887960 #0c1d31;overscroll-behavior:contain;
}
#director h2 {font-size:25px;margin:0 auto 19px;line-height:1.3}
#director :is(input,textarea) {font-size:15px;line-height:1.5;padding:8px 10px;margin-top:4px}
#director :is(input,textarea)::placeholder {color:#abb9ca}
#director :is(input,textarea):focus-visible {outline-width:1px;outline-offset:1px}
#director button:disabled {cursor:default;opacity:.48}
#director small {font-size:12px;line-height:1.6;color:#b4c4d5}
#director label {margin:0;line-height:1.45}
#aiSettings {
  background:#06132459;border:1px solid #d6cab543;border-radius:14px;
  margin-bottom:13px;padding:0 14px;color:#e4e9ef;
}
#aiSettings[open] {padding-bottom:13px}
#aiSettings summary {
  display:flex;align-items:center;gap:9px;color:var(--gold);font-size:14px;
  letter-spacing:.1em;cursor:pointer;min-height:43px;list-style:none;
}
#aiSettings summary::-webkit-details-marker {display:none}
#aiSettings summary::after {
  content:"";border:solid currentColor;border-width:0 1px 1px 0;
  width:7px;height:7px;transform:rotate(45deg);margin:-3px 4px 0 auto;
}
#aiSettings[open] summary::after {transform:rotate(225deg);margin-top:4px}
#aiHost {overflow:hidden;white-space:nowrap;text-overflow:ellipsis;max-width:60%}
#aiSettings label {font-size:13px}
#aiSettings label span {margin-left:2px;color:#acbdd0}
#director .ai-pair {display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:11px;margin:10px 0}
#director .ai-test-row,#director .ai-head {display:flex;align-items:center;justify-content:space-between;gap:12px}
#director .ai-test-row .capsule {height:38px;flex-shrink:0;padding:0 13px;font-size:13px;color:var(--gold)}
#aiUndo {color:var(--gold);font-size:13px;min-height:36px}
#aiHistory {max-height:min(21dvh,158px);overflow:auto;scrollbar-width:thin;user-select:text;overflow-wrap:anywhere}
#aiHistory:empty {display:none}
#aiHistory>div {margin-bottom:9px}
#aiHistory p {font-size:14px;line-height:1.5;margin:0 0 6px}
#aiHistory>div>div,#aiIdeas {display:flex;flex-wrap:wrap;gap:5px}
#aiHistory span,#aiIdeas button {
  display:inline-flex;align-items:center;gap:6px;background:#e8c88e10;border:1px solid #f3cd9138;
  padding:4px 10px;border-radius:14px;color:#f3d398;font-size:12px;line-height:1.5;
}
#aiHistory .ai-tint::after {content:"";width:12px;height:12px;border-radius:50%;background:var(--tint);border:1px solid #fae5bc55}
#aiIdeas {margin:6px 0 0}
#aiIdeas button:hover {background:#f3cd9121}
#director #aiLetter {display:flex;align-items:center;gap:7px;font-size:13px;margin-top:10px;cursor:pointer}
#director #aiInclude {accent-color:var(--gold);margin:0;padding:0;width:16px;height:16px}
#director .ai-privacy {display:block;margin-top:10px}
#aiStatus {font-size:13px;letter-spacing:.03em;line-height:1.5;color:var(--gold);margin:10px 0;overflow-wrap:anywhere}
#aiStatus.error {color:#ffb9ab}
#director .finish {padding-top:14px}
@media (max-width:540px),(max-height:690px) {
  #director {padding:19px 19px 16px}
  #director h2 {font-size:21px;margin-bottom:13px}
  #director .close {right:12px;top:15px}
  #director .finish {padding-top:10px}
  #aiSettings {padding-inline:10px;margin-bottom:7px}
  #aiSettings summary {min-height:38px}
  #director :is(input,textarea) {font-size:16px;padding:6px 8px}
  #director :is(input,textarea)::placeholder {font-size:13px}
  #director .ai-pair {gap:7px;margin:7px 0}
  #director .ai-test-row {gap:7px}
  #aiIdeas button {padding-inline:7px}
}
@media (max-width:360px) {
  #director {padding-inline:13px}
  #director .ai-head {gap:3px}
  #director .ai-head label {font-size:13px}
  #aiIdeas button {padding-inline:6px}
}
</style><style>#unveil {
  box-sizing: border-box;
  width: min(460px, 92vw);
  max-height: 90vh;
  max-height: 90dvh;
  margin: auto;
  padding: 0 clamp(14px, 4vw, 26px) 22px;
  overflow: hidden;
  border: 1px solid #f1cd9173;
  border-radius: 24px;
  background: radial-gradient(ellipse at top, #243f5a, transparent 72%), #091829;
  box-shadow: 0 30px 90px #020912ad, inset 0 0 36px #aacfff0c;
  color: var(--ivory, #fff4db);
  font: 17px/1.9 var(--song, 'STSong', 'Songti SC', 'SimSun', serif);
}
#unveil[open] { display: flex; flex-direction: column; }
#unveil::backdrop { background: #030a16ad; backdrop-filter: blur(7px); }
#unveil h2 {
  margin: 0;
  font: inherit;
  font-size: 22px;
  letter-spacing: .16em;
  line-height: clamp(54px, 10dvh, 78px);
  text-align: center;
  color: var(--gold, #f1cd91);
}
#unveil h2::before, #unveil h2::after {
  content: '';
  display: inline-block;
  vertical-align: middle;
  width: min(9vw, 48px);
  height: 1px;
  margin: 0 12px;
  background: linear-gradient(90deg, transparent, #f1cd9199);
}
#unveil h2::after { transform: rotate(180deg); }
#unveil button {
  background: transparent;
  color: var(--gold, #f1cd91);
  font: inherit;
  cursor: pointer;
  border: 1px solid #f1cd9159;
  border-radius: 30px;
  height: 44px;
  flex: none;
}
#unveil .close {
  position: absolute;
  top: 6px;
  right: 6px;
  width: 44px;
  border: none;
  padding: 0;
  font: 25px/1 serif;
}
#unveil #unveilNow { margin: 16px auto 0; padding: 0 24px; font-size: 15px; letter-spacing: .12em; }
#unveil button:hover, #unveil button:focus-visible { background: #ffe3ae19; }
#unveil .pane {
  position: relative;
  display: flex;
  min-height: 0;
  overflow: hidden;
  border-radius: 15px;
  background: #020f202e;
  box-shadow: inset 0 0 0 1px #f1cd9129;
}
#unveil .memory { width: 100%; overflow: auto; overscroll-behavior: contain; }
#unveil img {
  display: block;
  width: 100%;
  height: min(34vh, 300px);
  height: min(34dvh, 300px);
  object-fit: contain;
}
#unveil p {
  margin: 0;
  padding: 22px 18px;
  color: inherit;
  font: inherit;
  letter-spacing: .06em;
  white-space: pre-wrap;
  overflow-wrap: anywhere;
  text-align: center;
  text-wrap: pretty;
  transition: opacity .65s ease;
}
#unveil p:only-child { padding-block: 50px; }
#unveil p:empty { display: none; }
#unveil.frozen p { opacity: .32; }
#unveil canvas {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  touch-action: none;
  cursor: grab;
  transition: opacity .65s ease;
}
#unveil canvas:active { cursor: grabbing; }
#unveil:not(.frozen) canvas { opacity: 0; pointer-events: none; }
@media (max-width: 480px), (max-height: 540px) {
  #unveil { font-size: 16px; line-height: 1.75; padding-bottom: 14px; }
  #unveil p { padding: 16px 13px; }
  #unveil #unveilNow { margin-top: 10px; }
}
@media (prefers-reduced-motion: reduce) {
  #unveil canvas, #unveil p { transition: none; }
}
</style><style>#letter #note{min-height:69px}
#letter #scenePreview{margin:0;height:clamp(120px,21vh,185px)}
#letter details summary{display:flex;align-items:center;gap:10px;cursor:pointer;color:#ffdda5;min-height:44px;font-size:14px;list-style:none}
#letter details summary::-webkit-details-marker{display:none}
#letter details summary span{font-size:12px;color:#c1cdd6}
#letter details summary:after{content:'\uFF0B';margin-left:auto;color:#f7dbad}
#letter details[open] summary:after{content:'\u2212'}
#letter #details{margin:5px 0 12px;border-bottom:1px solid #f0ce912b}
#letter .inviteLabel{margin-top:13px}
#letter #inkEntry{margin-bottom:9px}
#letter #direct{float:right;position:relative;z-index:2}
#letter #direct summary{font-size:12px}
#direct #giving{flex-wrap:wrap;gap:8px;margin:0;padding:3px;border:none}
#letter #direct[open]{float:none}
#letter #direct[open] summary{justify-content:center}
#letter #direct[open] summary:after{margin-left:0}
#letter .draftRow,#resumeBox{display:flex;gap:10px;align-items:center;flex-wrap:wrap;color:#bdd0df;font-size:12px}
#letter .draftRow{margin-top:9px;min-height:44px;border-top:1px solid #efcd8a22}
#letter .draftRow label{display:flex;align-items:center;gap:5px;cursor:pointer;min-height:36px;font-size:12px;margin:0}
#letter #autoDraft{accent-color:#f2d39c;width:15px;height:15px;margin:0;padding:0}
#letter .draftRow button,#resumeBox button{min-height:36px;color:#ffe0a9;text-decoration:underline;text-underline-offset:4px}
#draftStatus:empty{display:none}
#letter #privacy{clear:both;margin:1px auto 0}
#resumeBox{padding:6px 12px;background:#f3c78010;border-radius:12px;margin:0 0 12px}
#resumeBox span{margin-right:auto}
#sharing .rows .preferred{background:linear-gradient(115deg,#ffeabb,#efc682);color:#32220e;padding-inline:13px;border-radius:12px;border:0;order:-1}
#sharing .rows .preferred small,#sharing .rows .preferred svg{color:#5e401e}
#sharing .rows{display:flex;flex-direction:column}
.postBox{width:min(430px,94vw);text-align:center;background:linear-gradient(150deg,#1c3752,#09192c);padding:32px 24px}
.postBox h2{font-size:23px}
.postBox :is(label,p){font:14px/1.8 var(--body);text-align:left;color:#e0e6eb;overflow-wrap:anywhere}
.postBox #pickFrom{color:#ffe1ae}
.postBox input{font-size:16px}
.postBox button:not(.close){min-height:44px;margin-top:10px}
.postBox output{display:block;font-size:13px;color:#ffe1ae;margin-top:12px;line-height:1.6}
.postBox output:empty{display:none}
#postDone button{margin-inline:6px}
@media(max-width:680px){
 #letter #scenePreview{height:clamp(98px,18vh,154px)}
 #letter section+section{margin-top:0}
 #letter #details{margin-block:2px 8px}
 #letter .draftRow{gap:8px;min-height:36px}
 #letter #direct summary{min-height:36px}
 #letter #direct:not([open]) summary:after{display:none}
 #letter #privacy{font-size:11px}
 #letter .story-entry{margin-bottom:10px}
 #letter #pastLetter{margin:0 0 7px;font-size:14px}
 #letter :is(input,textarea){font-size:16px}
 #letter #note{min-height:56px}
 #letter #memory{height:84px}
 #letter #resumeBox{gap:8px;padding:1px 7px}
 #sharing .parcel{gap:14px}
 #sharing .rows button{min-height:45px}
}
#quickOpen{margin-right:auto;margin-left:12px;letter-spacing:.06em;min-height:42px;text-shadow:0 2px 6px #00162b}
@media(max-width:500px){#quickOpen{font-size:12px;margin-left:7px}}
</style><style>#unavailable.paper{
 display:flex;flex-direction:column;justify-content:flex-start;align-items:center;
 overflow:auto;overscroll-behavior:contain;touch-action:pan-y pinch-zoom;
 padding:max(env(safe-area-inset-top),28px) max(env(safe-area-inset-right),16px)
  max(env(safe-area-inset-bottom),36px) max(env(safe-area-inset-left),16px);
 user-select:text;-webkit-user-select:text;outline:none;
 background:
  radial-gradient(circle at 11px 14px,#ffebbf80 0 1px,transparent 1.6px) 0 0/203px 197px,
  radial-gradient(circle at 25px 21px,#faffff52 0 .8px,transparent 1.3px) 0 0/107px 121px,
  radial-gradient(circle at 83px 57px,#dcf1fa42 0 1.2px,transparent 2px) 0 0/159px 191px,
  radial-gradient(ellipse at 50% 43%,#345779,#142b47 56%,#071428 95%);
}
#unavailable.paper:focus-visible{outline:1px solid #ffda8e55;outline-offset:-3px}
.paper-wrap{width:min(100%,680px);flex:none;margin:auto;overflow-wrap:anywhere}
#unavailable.paper h2{
 color:#ffdfa6;font:normal clamp(17px,2.1vw,23px)/1.55 var(--song);margin:0 auto 21px;
 letter-spacing:.16em;display:flex;align-items:center;justify-content:center;gap:15px
}
.paper h2::before,.paper h2::after{content:"";width:min(11vw,60px);height:1px;background:linear-gradient(90deg,transparent,#ffda8eaf)}
.paper h2::after{transform:scaleX(-1)}
.paper-sheet{
 border:6px solid #fff5df;border-radius:3px;overflow:hidden;
 background:#fff5df;color:#293849;text-align:left;
 box-shadow:0 22px 72px #01091969,0 3px 8px #040e2066
}
.paper-sky svg{width:100%;height:clamp(118px,23vw,158px);display:block;stroke:none}
.paper-letter,.paper-intro{
 padding:clamp(16px,4vw,30px) clamp(19px,7vw,60px) clamp(32px,6vw,50px);
 background:linear-gradient(#fff5df,transparent 74px),linear-gradient(90deg,#f9e9cc55,transparent 20%,transparent 80%,#f9e9cc55);
 font:normal clamp(17px,2vw,20px)/1.93 var(--song);letter-spacing:.05em
}
.paper h3,.paper h4{margin:0;font-weight:normal}
.paper h3{font-size:1.24em;line-height:1.75;color:#813b36;letter-spacing:.08em}
.paper h4{font:normal 14px/1.7 var(--body);color:#85532e;letter-spacing:.1em;margin-bottom:5px}
#unavailable.paper p{font:inherit;color:inherit;max-width:none;margin:0}
.paper-letter :is(h3,h4,p,figcaption,span){white-space:pre-wrap;unicode-bidi:plaintext}
.paper-chapter{margin-top:1.05em}
.paper-chapter h4::before{content:"";display:inline-block;margin:0 11px 2px 1px;width:6px;height:6px;background:#aa7640;transform:rotate(45deg)}
#unavailable.paper .paper-line{margin-top:1.05em;color:#6e322e;font-size:1.06em}
#unavailable.paper .paper-chapter+.paper-line{border-top:1px solid #a9733e60;padding-top:1.04em}
.paper-sign{display:flex;align-items:center;justify-content:flex-end;gap:12px;color:#813b36;margin-top:.75em;text-align:right}
.paper-sign:empty{display:none}
.paper-sign svg{width:90px;flex:none;height:55px;stroke-width:.062;transform:rotate(-10deg)}
.paper-notes,.paper-thread{border-top:1px solid #a9733e60;margin-top:1.8em;padding-top:1.4em}
.paper-notes h3,.paper-thread h3{font-size:1.08em}
.paper-pin,.paper-previous{margin:1.1em 0 0;font-size:.92em}
.paper-pin img{
 display:block;margin:14px auto;width:auto;max-width:100%;max-height: min(68vh,560px);
 border:6px solid #fffdfa;box-shadow:0 3px 10px #492b1d33
}
.paper-broken{font:14px/2 var(--body);color:#74533e}
.paper-intro{text-align:center;padding-bottom:38px}
#unavailable.paper .paper-intro p{margin:14px auto 0;max-width:24em}
.paper-actions{display:flex;flex-wrap:wrap;justify-content:center;gap:14px;margin:26px auto 0}
.paper-actions button{
 font:normal 15px/1.45 var(--body);padding:11px 21px;border-radius:26px;letter-spacing:.08em;min-height:46px;
 border:1px solid #efcb8294
}
#paperOpen{color:#38291e;background:linear-gradient(120deg,#fceac0,#edc488)}
#paperOpen:hover{box-shadow:0 0 25px #ffc97042}
#unavailable.paper #retry{
 min-width:0;height:auto;background:#0818328a;color:#fff0c9;box-shadow:none;transform:none
}
#unavailable.paper #retry:hover{background:#334760}
.paper-status{display:block;font-size:15px;color:#ffe0a6;line-height:1.8}
.paper-status:not(:empty){margin-top:18px}
#unavailable.paper :is(#reason,.paper-private){margin:15px auto 0;max-width:37em;line-height:1.8;font-size:14px;color:#e9edf3}
#unavailable.paper #reason{font-size:13px;margin-top:5px;color:#c2cedc}
@media(max-width:500px){
 #unavailable.paper{padding-left:max(11px,env(safe-area-inset-left));padding-right:max(11px,env(safe-area-inset-right))}
 .paper-sheet{border-width:4px}
 .paper-actions{gap:9px}
 .paper-actions button{font-size:14px;padding:10px 15px}
 .paper-sign svg{width:62px;height:45px}
 .paper h4{font-size:13px}
}
</style></head>
<body data-phase="home">
<section id="unavailable" hidden role="alert">
 <div class="kicker">THE 61ST SECOND</div>
 <h2>\u7B2C 61 \u79D2</h2>
 <p id="reason">\u5C0F\u9547\u9700\u8981 WebGL 2 \u624D\u80FD\u70B9\u4EAE\u3002\u8BF7\u7528\u652F\u6301\u786C\u4EF6\u52A0\u901F\u7684 Chrome \u6216 Edge \u6253\u5F00\uFF0C\u6216\u542F\u7528\u6D4F\u89C8\u5668\u7684\u56FE\u5F62\u52A0\u901F\u540E\u91CD\u8BD5\u3002</p>
 <button class="primary" id="retry">\u91CD\u65B0\u6253\u5F00</button>
</section>
<noscript>\u8BF7\u7528\u652F\u6301 JavaScript \u548C WebGL 2 \u7684\u6D4F\u89C8\u5668\u6253\u5F00\u300A\u7B2C 61 \u79D2\u300B\u3002</noscript>
<svg style="display:none" xmlns="http://www.w3.org/2000/svg">
<defs>
<path id="branch" d="M0 0V-15M-3-12L0-9L3-12M-4-8L0-4L4-8"/>
<symbol id="flake" viewBox="-17 -17 34 34"><g stroke-width="1.25"><use href="#branch"/><use href="#branch" transform="rotate(60)"/><use href="#branch" transform="rotate(120)"/><use href="#branch" transform="rotate(180)"/><use href="#branch" transform="rotate(240)"/><use href="#branch" transform="rotate(300)"/></g></symbol>
<symbol id="envelope" viewBox="0 0 24 24"><rect x="2.5" y="5" width="19" height="14" rx="2.4"/><path d="m3.5 6 8.5 7 8.5-7"/></symbol>
<symbol id="hand" viewBox="0 0 24 24"><path d="M7 13V5.5a1.5 1.5 0 0 1 3 0V11 3.5a1.5 1.5 0 0 1 3 0V11 5a1.5 1.5 0 0 1 3 0V12 8a1.5 1.5 0 0 1 3 0V15q-.1 7-7 7c-3 0-4.1-1.2-5.7-3.4L2.6 13c-.9-1.7 1-3 2.4-1.9L7 13"/><path d="M3 7V4m-1.5 1.5h3M20 1v4m-2-2h4"/></symbol>
<symbol id="expand" viewBox="0 0 24 24"><path d="M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5"/></symbol>
<symbol id="restart" viewBox="0 0 24 24"><path d="M3 4v6h6M3 10a9 9 0 1 1 1.8 8"/></symbol>
<symbol id="play" viewBox="0 0 24 24"><path d="m8 5 11 7-11 7Z"/></symbol>
<symbol id="next" viewBox="0 0 24 24"><path d="M3 12h18m-6-6 6 6-6 6"/></symbol>
<symbol id="key" viewBox="0 0 24 24"><path d="M9 10c-5 2-8-4-4-6 3-2 6 0 7 4 1-4 4-6 7-4 4 2 1 8-4 6l-3-1Zm3-1v12h4v-3h-4m0-3h3"/></symbol>
<symbol id="save" viewBox="0 0 24 24"><path d="M12 2v13m-5-5 5 5 5-5M4 15v5h16v-5"/></symbol>
<symbol id="x" viewBox="0 0 24 24"><path d="m5 5 14 14M19 5 5 19"/></symbol>
<symbol id="hanger" viewBox="0 0 24 24"><path d="M9 6a3 3 0 1 1 3 3v2L2.6 17q-1.3 1.8.9 2h17q2.2-.2.9-2L12 11"/></symbol>
<symbol id="send" viewBox="0 0 24 24"><path d="M2 10 22 3l-7 19-4-8-9-4Zm9 4L22 3"/></symbol>
<symbol id="visor" viewBox="0 0 24 24"><path d="M5 5h14q3 0 3 3v8q0 3-3 3h-3l-3-3q-1-1-2 0l-3 3H5q-3 0-3-3V8q0-3 3-3Z"/><circle cx="7.4" cy="11" r="2"/><circle cx="16.6" cy="11" r="2"/></symbol>
<symbol id="cube" viewBox="0 0 24 24"><path d="m12 2 9 5v10l-9 5-9-5V7Zm0 20V12L3 7m9 5 9-5"/></symbol>
<symbol id="camera" viewBox="0 0 24 24"><path d="M2 9q0-2 2-2h3l2-3h6l2 3h3q2 0 2 2v9q0 2-2 2H4q-2 0-2-2Z"/><circle cx="12" cy="13" r="4"/></symbol>
<symbol id="pan" viewBox="0 0 24 24"><path d="M2 5q10 4 20 0v14q-10-4-20 0Zm4 10 4-5 3 4 2-2 3 3"/></symbol>
<symbol id="link" viewBox="0 0 24 24"><path d="m9 15 6-6m-4-2 3-3a4.3 4.3 0 0 1 6 6l-3 3m-4 4-3 3a4.3 4.3 0 0 1-6-6l3-3"/></symbol>
<symbol id="qr" viewBox="0 0 24 24"><path d="M3 3h6v6H3zm12 0h6v6h-6zM3 15h6v6H3zm12 0h2v2h-2zm6 0v4m-6 2h4"/></symbol>
</defs></svg>
<main id="stage" aria-label="\u7B2C61\u79D2\uFF0C\u4E92\u52A8\u5723\u8BDE\u6545\u4E8B">
<canvas id="room"></canvas><div id="cast"></div><canvas id="world"></canvas><canvas id="dissolve" hidden></canvas><canvas id="frost"></canvas><div id="night"></div>
<canvas id="galaxy"></canvas><div id="shade"></div><canvas id="sky"></canvas>
<div id="snowclock"></div><div id="midnight" hidden>00:00:00</div>
<div id="landing" class="hero">
 <div class="kicker"><i></i>\u4E00\u4EFD\u53EF\u4EE5\u8D70\u8FDB\u53BB\u7684\u5723\u8BDE\u793C\u7269<i></i></div>
 <h1>\u7B2C<em>61</em>\u79D2</h1>
 <div class="orn" aria-hidden="true"><b></b><svg><use href="#flake"/></svg><b></b></div>
 <p id="intro">\u628A\u56DE\u5FC6\u548C\u7167\u7247\u85CF\u8FDB\u5C0F\u9547\uFF0C<br>\u7EA6\u4E00\u4E2A\u4EBA\uFF0C\u5728\u7B2C 61 \u79D2\u89C1\u9762\u3002</p>
 <div id="homeActions">
  <button id="personal" class="primary"><svg><use href="#envelope"/></svg><span>\u5236\u4F5C\u5723\u8BDE\u793C\u7269</span></button>
  <button id="wind" class="plain"><svg><use href="#key"/></svg><span>\u62C6\u5F00\u793A\u4F8B\u793C\u7269</span></button>
 </div>
 <div id="endActions" hidden>
  <button id="download" class="primary"><svg><use href="#save"/></svg>\u7559\u4F4F\u8FD9\u4E00\u79D2</button>
  <div><button id="writeBack" class="plain">\u5199\u4E00\u5C01\u56DE\u4FE1</button><button id="linger" class="plain">\u518D\u966A\u6211\u4E00\u4F1A\u513F</button></div>
 </div>
</div>
<div id="pins" hidden></div>
<div id="chapterCaption" hidden aria-live="polite" aria-atomic="true">
 <div id="chapterIndex"></div><div id="chapterText"></div>
</div>
<button id="previous" class="capsule" hidden><svg><use href="#envelope"/></svg>\u5F80\u6765\u4FE1\u4EF6</button>
<section id="still" hidden>
  <div id="stillTime">23:59:60</div>
  <div id="elapsed"></div>
  <p id="stillNote"></p>
</section>
<div id="controls" hidden>
  <div id="chapterNav" hidden>
   <button id="chapterBack" class="plain">\u4E0A\u4E00\u5E55</button>
   <button id="chapterSkip" class="plain">\u8DF3\u8FC7</button>
  </div>
  <button id="advance" aria-live="polite"><span id="guide"></span><svg aria-hidden="true"><use href="#next"/></svg></button>
  <div id="track" aria-hidden="true"><div></div></div>
  <p id="meetPrompt" hidden></p><div id="choices" hidden><button data-kind="hug">\u62E5\u62B1</button><button data-kind="heart">\u6BD4\u5FC3</button><button data-kind="palm">\u7275\u624B</button><button data-kind="wait">\u5E76\u80A9</button></div>
  <div id="holdActions" hidden><button id="holdSecond" class="capsule"><svg><use href="#hand"/></svg><span>\u6309\u4F4F\uFF0C\u677E\u624B\u65F6\u8FC7\u96F6\u70B9</span></button><button id="thaw" class="plain">\u8FCE\u63A5\u5723\u8BDE</button></div>
</div>
<div id="reel" hidden><span id="reelTime"></span><button id="pause">\u6682\u505C</button><button id="exit">\u9000\u51FA</button></div>

</main>
<header><button id="reset" class="circle" aria-label="\u56DE\u5230\u9996\u9875" hidden><svg><use href="#x"/></svg></button>
<button id="quickOpen" class="plain" hidden>\u76F4\u63A5\u8FDB\u5C0F\u9547</button>
<div id="keepsakes">
 <button id="editCopy" class="plain" hidden><svg><use href="#envelope"/></svg>\u7F16\u8F91\u526F\u672C</button>
 <button id="again" class="plain" hidden><svg><use href="#restart"/></svg>\u56DE\u5230\u9996\u9875</button>
 <button id="customize" class="plain"><svg><use href="#hanger"/></svg>\u81EA\u5B9A\u4E49</button>
 <button id="share" class="plain"><svg><use href="#send"/></svg>\u5206\u4EAB</button>
</div>
<nav><button id="explore" class="capsule" aria-label="AR / VR"><svg><use href="#visor"/></svg>AR / VR</button><button id="hands" class="capsule" aria-label="\u624B\u52BF\u4E92\u52A8" aria-pressed="false"><svg><use href="#hand"/></svg><span>\u624B\u52BF\u4E92\u52A8</span></button><button id="full" class="circle" aria-label="\u5168\u5C4F"><svg><use href="#expand"/></svg></button></nav>
</header>
<footer><button id="auto" class="plain"><svg><use href="#play"/></svg><span>\u81EA\u52A8\u653E\u6620</span></button><button id="importGift" class="plain" hidden><svg><use href="#envelope"/></svg>\u5BFC\u5165\u6765\u4FE1</button><input type="file" id="importFile" hidden accept=".html,text/html"><div id="date">DECEMBER <strong>24</strong><i></i>23:59</div></footer>
<div id="tip" role="status"></div>
<dialog id="letter" aria-labelledby="letterTitle"><form id="wishes" autocomplete="off"><button type="button" class="close circle" aria-label="\u5173\u95ED"><svg><use href="#x"/></svg></button>
 <h2 id="letterTitle">\u7ED9\u8C01\u5BC4\u8FD9\u573A\u96EA\uFF1F</h2>
 <div id="resumeBox" hidden><span>\u6709\u4E00\u5C01\u6CA1\u5199\u5B8C\u7684\u4FE1</span><button id="resumeDraft" type="button">\u63A5\u7740\u5199</button><button id="discardDraft" type="button">\u6E05\u9664</button></div>
 <div class="workbench">
  <section>
   <div class="names"><label>\u5199\u7ED9<input id="to" maxlength="12" placeholder="\u5BF9\u65B9\u7684\u540D\u5B57"></label>
    <label>\u7F72\u540D<input id="from" maxlength="12" placeholder="\u4F60\u7684\u540D\u5B57"></label></div>
   <label>\u4F60\u4EEC\u7684\u6545\u4E8B <span>\u56DE\u5FC6\u539F\u6587\u4E0D\u4F1A\u5BC4\u51FA</span><textarea id="memory" maxlength="350" rows="3" placeholder="\u6211\u4EEC\u5728\u56FE\u4E66\u9986\u8BA4\u8BC6\uFF0C\u6BD5\u4E1A\u540E\u53BB\u4E86\u4E0D\u540C\u7684\u57CE\u5E02\u3002\u4E0B\u6B21\u89C1\u9762\uFF0C\u60F3\u4E00\u8D77\u53BB\u770B\u6D77\u3002"></textarea></label>
   <div class="story-entry">
    <button type="button" id="arrange"><span>\u628A\u56DE\u5FC6\u5199\u6210\u4E09\u5E55</span><svg><use href="#next"/></svg></button>
    <button type="button" id="undoStory" class="plain" hidden>\u64A4\u9500</button>
   </div>
   <label><span id="noteLabel">\u60F3\u8BF4\u7684\u8BDD</span><textarea id="note" rows="2" maxlength="48" placeholder="\u6709\u53E5\u8BDD\uFF0C\u6211\u7559\u5230\u4E86\u4ECA\u5929\u3002"></textarea></label>
  </section>
  <section>
   <div id="pastLetter" hidden></div>
   <button type="button" id="scenePreview" aria-label="\u9884\u89C8\u4EBA\u7269\u4E0E\u98CE\u666F"><span id="designCaption"></span></button>
   <details id="details">
    <summary>\u5E03\u7F6E\u5C0F\u9547 <span>\u4EBA\u7269\u3001\u7167\u7247\u4E0E\u9080\u8BF7</span></summary>
    <div class="createTools">
     <button type="button" id="dress" class="capsule">\u4EBA\u7269\u4E0E\u98CE\u666F</button>
     <button type="button" id="hideNotes" class="capsule">\u85CF\u56DE\u5FC6</button>
     <button type="button" id="ask" class="capsule">\u7528 AI \u5E03\u7F6E</button>
    </div>
   <div class="inviteLabel">\u60F3\u7559\u7ED9\u5BF9\u65B9\u7684</div>
   <div id="invites" role="group" aria-label="\u7559\u7ED9\u5BF9\u65B9\u7684\u5FC3\u610F">
    <button type="button" data-invite="heart">\u534A\u9897\u5FC3</button><button type="button" data-invite="hug">\u62E5\u62B1</button>
    <button type="button" data-invite="wish">\u613F\u671B</button><button type="button" data-invite="question">\u95EE\u9898</button>
   </div>
   <button type="button" id="inkEntry" class="plain">\u4EB2\u624B\u753B\u4E0B\u5DE6\u534A\u9897\u5FC3</button>
   </details>
   <button id="seal" type="submit" class="primary"><svg><use href="#key"/></svg><span>\u505A\u597D\u4E86\uFF0C\u53BB\u5206\u4EAB</span></button>
   <button id="testStory" type="button" class="plain">\u5148\u770B\u5B8C\u6574\u6545\u4E8B</button>
  </section>
 </div>
 <details id="direct"><summary>\u76F4\u63A5\u5BFC\u51FA</summary>
 <div id="giving">
   <button type="button" id="giftFile" class="plain"><svg><use href="#save"/></svg>\u4E0B\u8F7D\u4E92\u52A8\u793C\u7269</button>
   <button type="button" id="giftLink" class="plain" hidden>\u590D\u5236\u793C\u7269\u94FE\u63A5</button>
 </div>
 </details>
 <div class="draftRow"><label><input id="autoDraft" type="checkbox" checked> \u672C\u673A\u6682\u5B58</label><span id="draftStatus" role="status"></span><button id="clearDraft" type="button" hidden>\u6E05\u9664\u8349\u7A3F</button></div>
 <small id="privacy">\u7167\u7247\u3001\u7B14\u8FF9\u548C\u4FE1\u4EF6\u4F1A\u4E00\u8D77\u5BC4\u51FA\u3002</small>
 <output id="delivery" role="status"></output>
 <input id="copyField" readonly hidden aria-label="\u793C\u7269\u94FE\u63A5">
</form></dialog>
<dialog id="storyboard" aria-labelledby="storyTitle">
 <button class="close circle" aria-label="\u53D6\u6D88\u7F16\u6392"><svg><use href="#x"/></svg></button>
 <h2 id="storyTitle">\u6211\u4EEC\u7684\u4E09\u5E55</h2>
 <div class="story-grid">
  <section>
   <div class="story-picture">
    <canvas id="storyStill" width="840" height="574" aria-label="\u5F53\u524D\u4E00\u5E55\u7684\u753B\u9762"></canvas>
    <div id="storySubtitle"></div><div id="peekTime" hidden></div>
   </div>
   <div id="storyTabs" role="group" aria-label="\u5207\u6362\u753B\u9762"></div>
   <div class="story-tone"><label>\u8BED\u6C14<select aria-label="\u9009\u62E9\u6545\u4E8B\u8BED\u6C14" id="storyVoice"></select></label>
    <button id="peekEnding" class="plain" aria-pressed="false">\u8BD5\u770B\u7B2C 61 \u79D2</button>
   </div>
  </section>
  <section>
   <label>\u8FD9\u4E00\u5E55\u7684\u8BDD<textarea id="storyText" rows="2" maxlength="48" required></textarea></label>
   <div id="storyFields">
    <label>\u5730\u70B9<select id="storySite"></select></label>
    <label>\u5929\u8272<select id="storySky"></select></label>
    <label>\u955C\u5934<select id="storyShot"></select></label>
    <label>\u7EAA\u5FF5\u7269<select id="storyMotif"></select></label>
   </div>
   <div id="storyExtras">
    <label><input type="checkbox" id="storyLook"><span></span></label>
    <label><input type="checkbox" id="storyInvite"><span></span></label>
    <label>\u7B2C 61 \u79D2\u7684\u5BC4\u8BED<textarea id="storyNote" maxlength="48" rows="2" required></textarea></label>
   </div>
  </section>
 </div>
 <div class="story-assist">
  <button class="plain" id="storySettings">\u6A21\u578B\u8BBE\u7F6E</button>
  <button id="storyRead" hidden></button>
  <button id="storyCancel" hidden>\u53D6\u6D88\u8BFB\u53D6</button>
  <output id="storyStatus" role="status"></output>
 </div>
 <div class="story-finish">
  <button id="storyClear" class="plain" hidden>\u79FB\u9664\u5206\u5E55</button>
  <button id="storyAgain" class="plain">\u6362\u4E00\u7248</button>
  <button id="storyUndo" class="plain" hidden>\u6062\u590D\u4E0A\u4E00\u7248</button>
  <button id="storyApply" class="primary">\u653E\u8FDB\u793C\u7269</button>
 </div>
</dialog>
<dialog id="correspondence" aria-labelledby="pastTitle"><button class="close circle" aria-label="\u5173\u95ED"><svg><use href="#x"/></svg></button><h2 id="pastTitle">\u5F80\u6765\u4FE1\u4EF6</h2><div id="letters"></div></dialog>
<dialog id="gesture"  aria-labelledby="gestureTitle"><button type="button" class="close circle" aria-label="\u5173\u95ED"><svg><use href="#x"/></svg></button>
<h2 id="gestureTitle">\u624B\u52BF\u4E92\u52A8</h2>
<p>\u624B\u5BF9\u7740\u955C\u5934\uFF0C\u634F\u5408\u62C7\u6307\u548C\u98DF\u6307\u5C31\u80FD\u5F00\u59CB\u3002</p>
<p>\u753B\u9762\u53EA\u5728\u672C\u673A\u8BC6\u522B\uFF0C\u4E0D\u4E0A\u4F20\u3001\u4E0D\u4FDD\u5B58\u3002\u70B9\u53F3\u4E0A\u89D2\u7684\u624B\u638C\u53EF\u968F\u65F6\u5173\u95ED\u3002</p>
<button class="primary" id="enable">\u542F\u7528\u6444\u50CF\u5934</button></dialog>
<dialog id="studio" aria-labelledby="studioTitle">
 <button class="close circle" aria-label="\u53D6\u6D88"><svg><use href="#x"/></svg></button>
 <h2 id="studioTitle">\u6545\u4E8B\u91CC\u7684\u6211\u4EEC</h2>
 <div class="fitting">
  <div id="portrait" aria-label="\u4E24\u4E2A\u4EBA\u5076\u7684\u4E09\u7EF4\u9884\u89C8"></div>
  <div class="options">
   <div id="parts" class="segment" role="group" aria-label="\u81EA\u5B9A\u4E49">
    <button data-part="0">\u5DE6\u8FB9\u7684\u4EBA</button><button data-part="1">\u53F3\u8FB9\u7684\u4EBA</button><button data-part="2">\u4E16\u754C</button>
   </div>
   <div id="outfit"></div><div id="setting" hidden></div>
   <div class="finish"><button class="plain" id="restore">\u6062\u590D\u9ED8\u8BA4</button><button class="primary" id="applyLook">\u5C31\u8FD9\u6837</button></div>
  </div>
 </div>
</dialog>
<dialog id="journeys" aria-labelledby="journeyTitle">
 <button class="close circle" aria-label="\u5173\u95ED"><svg><use href="#x"/></svg></button>
 <h2 id="journeyTitle">\u8D70\u8FDB\u5C0F\u9547</h2>
 <div class="rows">
  <button id="arMode" hidden><svg><use href="#cube"/></svg>AR \u684C\u9762\u6446\u653E<small>\u5E73\u9762\u5B9A\u4F4D</small></button>
  <button id="cameraMode"><svg><use href="#camera"/></svg>\u76F8\u673A\u5408\u5F71<small>\u53E0\u52A0\u73BB\u7483\u7403</small></button>
  <button id="vrMode" hidden><svg><use href="#visor"/></svg>VR \u6F2B\u6E38<small>\u8FDE\u63A5\u5934\u663E</small></button>
  <button id="tourMode"><svg><use href="#pan"/></svg>\u73AF\u770B\u5C0F\u9547<small>\u5168\u666F\u4E0E\u53CC\u76EE</small></button>
 </div>
 <small id="compatibility"></small>
 <output id="journeyError" role="status"></output>
</dialog>
<dialog id="sharing" aria-labelledby="shareTitle">
 <button class="close circle" aria-label="\u5173\u95ED"><svg><use href="#x"/></svg></button>
 <h2 id="shareTitle">\u5BC4\u51FA\u8FD9\u4E00\u79D2</h2>
 <div class="parcel">
  <div id="printPreview"></div>
  <div class="rows">
   <button id="nativeShare" hidden><svg><use href="#send"/></svg><span>\u5206\u4EAB</span></button>
   <button id="saveGift"><svg><use href="#envelope"/></svg>\u4E0B\u8F7D\u4E92\u52A8\u793C\u7269<small>HTML</small></button>
   <button id="temporary" hidden><svg><use href="#link"/></svg>\u4E34\u65F6\u94FE\u63A5<small>\u81EA\u5907\u670D\u52A1</small></button>
   <button id="saveCard"><svg><use href="#save"/></svg>\u4FDD\u5B58\u7EAA\u5FF5\u5361<small>PNG</small></button>
   <button id="copyGift" hidden><svg><use href="#link"/></svg>\u590D\u5236\u793C\u7269\u94FE\u63A5</button>
   <button id="qrGift" hidden><svg><use href="#qr"/></svg>\u793C\u7269\u4E8C\u7EF4\u7801</button>
  </div>
 </div>
 <small id="parcelNote"></small><output id="parcelStatus" role="status"></output>
 <input id="parcelLink" readonly hidden aria-label="\u793C\u7269\u94FE\u63A5">
</dialog>
<dialog id="postOffice" class="postBox" aria-labelledby="postTitle">
 <button class="close circle" aria-label="\u5173\u95ED"><svg><use href="#x"/></svg></button>
 <h2 id="postTitle">\u5BC4\u4E00\u5C01\u4E34\u65F6\u6765\u4FE1</h2>
 <div id="postConfig">
  <label>\u4F60\u7684\u4E34\u65F6\u670D\u52A1\u5730\u5740<input type="url" id="postEndpoint" placeholder="https://\u2026" autocomplete="off" spellcheck="false"></label>
  <p>\u5728\u672C\u673A\u52A0\u5BC6\u540E\u4E0A\u4F20\u3002\u81EA\u5EFA\u670D\u52A1\u9ED8\u8BA4\u4FDD\u5B58 24 \u5C0F\u65F6\uFF0C\u91CD\u542F\u540E\u63D0\u524D\u5931\u6548\u3002\u62FF\u5230\u5B8C\u6574\u94FE\u63A5\u6216\u4E8C\u7EF4\u7801\u7684\u4EBA\u90FD\u80FD\u8BFB\u4FE1\u3002</p>
  <button id="postUpload" class="primary">\u52A0\u5BC6\u5E76\u4E0A\u4F20\u793C\u7269</button>
 </div>
 <div id="postDone" hidden>
  <input id="postUrl" aria-label="\u4E34\u65F6\u94FE\u63A5" readonly>
  <button id="postCopy" class="primary">\u590D\u5236\u4E34\u65F6\u94FE\u63A5</button><button id="postQr" class="plain">\u663E\u793A\u4E8C\u7EF4\u7801</button>
 </div>
 <output id="postMessage" role="status"></output>
</dialog>
<dialog id="pickUp" class="postBox" aria-labelledby="pickTitle">
 <button class="close circle" aria-label="\u5173\u95ED"><svg><use href="#x"/></svg></button>
 <h2 id="pickTitle">\u4E00\u5C01\u4E34\u65F6\u6765\u4FE1</h2>
 <p id="pickFrom"></p>
 <p id="pickInfo">\u786E\u8BA4\u8BA4\u8BC6\u8FD9\u4E2A\u5730\u5740\u540E\u518D\u53D6\u4FE1\u3002\u793C\u7269\u4F1A\u5728\u672C\u673A\u89E3\u5BC6\u3002</p>
 <button id="retrieve" class="primary">\u53D6\u51FA\u793C\u7269</button>
 <output id="pickError" role="status"></output>
</dialog>
<dialog id="scan" aria-labelledby="scanTitle">
 <button class="close circle" aria-label="\u5173\u95ED"><svg><use href="#x"/></svg></button>
 <h2 id="scanTitle">\u626B\u7801\u6253\u5F00\u793C\u7269</h2>
 <canvas id="stamp" aria-label="\u793C\u7269\u4E8C\u7EF4\u7801"></canvas>
 <button id="saveStamp" class="plain"><svg><use href="#save"/></svg>\u4FDD\u5B58\u4E8C\u7EF4\u7801</button>
</dialog>
<!--
The MIT License

Copyright \xA9 2010-2025 three.js authors
Copyright (c) 2009 Kazuhiko Arase, QR Code Generator for JavaScript

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.

-->
<!--STORY-->
</body></html>
`.replace("<body ",()=>'<body data-gift="'+Fi(i,t)+'" ').replace("<!--STORY-->",()=>"<script>("+runWinterStory.toString()+")();<\/script>");return new File([e],ru,{type:"text/html"})}function Ud(i,t){if(t.pins?.some(n=>n.photo))return null;let e=new URL(location.href);return e.search="",e.hash="winter="+Fi(i,t),e.href.length<=12e3?e.href:null}function iu(i){return new Promise((t,e)=>i.toBlob(n=>n?t(n):e(Error("PNG")),"image/png"))}async function su(i,t,e){try{await navigator.clipboard.writeText(i),t.textContent="\u94FE\u63A5\u5DF2\u590D\u5236\u3002"}catch{e.hidden=!1,e.value=i,e.select(),t.textContent="\u8BF7\u590D\u5236\u4E0B\u65B9\u7684\u5B8C\u6574\u94FE\u63A5\u3002"}}function Nd(i){let t=Ld(0,"M");t.addData(i,"Byte"),t.make();let e=ve("stamp"),n=t.getModuleCount(),s=8;e.width=e.height=(n+8)*s;let r=e.getContext("2d");r.fillStyle="white",r.fillRect(0,0,e.width,e.height),r.fillStyle="#091627";for(let o=0;o<n;o++)for(let a=0;a<n;a++)t.isDark(o,a)&&r.fillRect((a+4)*s,(o+4)*s,s,s);ve("scan").showModal()}function kd({draftGift:i,present:t,makeCard:e,tip:n}){let s=ve("parcelStatus"),r=ve("sharing"),o=ve("nativeShare"),a=()=>s.textContent="\u6CA1\u6709\u751F\u6210\u6587\u4EF6\uFF0C\u8BF7\u518D\u8BD5\u4E00\u6B21\u3002",l=()=>{s.textContent="",ve("parcelLink").hidden=!0,ve("parcelLink").value=""};ve("giftLink").hidden=ve("copyGift").hidden=ve("qrGift").hidden=!ml,ve("parcelNote").textContent=ml?"\u793C\u7269\u542B\u59D3\u540D\u3001\u5BC4\u8BED\u548C\u573A\u666F\uFF0C\u4E0D\u542B\u56DE\u5FC6\u539F\u6587\u3002":"\u628A HTML \u6587\u4EF6\u53D1\u7ED9\u5BF9\u65B9\uFF0C\u7528\u6D4F\u89C8\u5668\u6253\u5F00\u3002\u56DE\u5FC6\u539F\u6587\u4E0D\u4F1A\u5BC4\u51FA\u3002";for(let d of["giftLink","giftFile"])ve(d).onclick=()=>{if(!ve("wishes").reportValidity())return;let{info:f,custom:m}=i();ve("delivery").textContent="",ve("copyField").hidden=!0;try{if(d==="giftLink"){let y=Ud(f,m);if(y)return su(y,ve("delivery"),ve("copyField"));ve("delivery").textContent="\u6709\u7167\u7247\u6216\u5185\u5BB9\u8F83\u957F\uFF0C\u8BF7\u4E0B\u8F7D\u4E92\u52A8\u793C\u7269\u3002";return}na(Dd(f,m),ru)}catch{ve("delivery").textContent="\u793C\u7269\u672A\u80FD\u751F\u6210\uFF0C\u8BF7\u91CD\u8BD5\u3002"}};ve("download").onclick=async()=>{try{na(await iu(e(t())),nu)}catch{n("\u56FE\u7247\u672A\u751F\u6210\uFF0C\u8BF7\u91CD\u8BD5\u3002")}},ve("saveStamp").onclick=async()=>{try{na(await iu(ve("stamp")),"\u7B2C61\u79D2-\u793C\u7269\u4E8C\u7EF4\u7801.png")}catch{ve("scan").close(),a()}};let c=Ad(Nd,su),h;function u(d,f){try{if(!navigator.share||!navigator.canShare&&d.files||navigator.canShare&&!navigator.canShare(d))return!1}catch{return!1}return o.hidden=!1,o.querySelector("span").textContent=f,o.onclick=async()=>{l();try{await navigator.share(d)}catch(m){m.name!=="AbortError"&&(s.textContent="\u7CFB\u7EDF\u5206\u4EAB\u4E0D\u53EF\u7528\uFF0C\u53EF\u4EE5\u5148\u4E0B\u8F7D\u3002")}},!0}r.addEventListener("close",()=>{h=null,o.onclick=null;for(let d of["temporary","copyGift","saveGift","saveCard","qrGift"])ve(d).onclick=null;ve("printPreview").replaceChildren(),l()}),ve("share").onclick=()=>{l(),o.hidden=!0;let d=t(),{info:f,custom:m}=d,y="\u7B2C 61 \u79D2",p=ml?Ud(f,m):null,g=Dd(f,m);ve("copyGift").hidden=!p,ve("qrGift").hidden=!p||p.length>2200;let x=d.custom.pins?.some(A=>A.photo);ve("parcelNote").textContent=x?"\u7167\u7247\u4F1A\u88C5\u8FDB HTML \u6587\u4EF6\u3002\u8BF7\u53EA\u53D1\u7ED9\u60F3\u7ED9\u7684\u4EBA\u3002":p?p.length>2200?"\u5185\u5BB9\u8F83\u957F\uFF0C\u8BF7\u590D\u5236\u94FE\u63A5\u6216\u4E0B\u8F7D\u6587\u4EF6\u3002":"\u62E5\u6709\u94FE\u63A5\u7684\u4EBA\u90FD\u53EF\u4EE5\u67E5\u770B\u548C\u4FEE\u6539\u81EA\u5DF1\u7684\u526F\u672C\u3002":"\u628A HTML \u6587\u4EF6\u53D1\u7ED9\u5BF9\u65B9\uFF0C\u7528\u6D4F\u89C8\u5668\u6253\u5F00\u3002";let w=p?u({title:y,url:p},"\u5206\u4EAB\u793C\u7269\u94FE\u63A5"):u({title:y,files:[g]},"\u5206\u4EAB\u4E92\u52A8\u793C\u7269");ve("temporary").hidden=!ml,ve("temporary").onclick=()=>c(d);let M=w?o:ve(p?"copyGift":"saveGift");for(let A of r.querySelectorAll(".rows button"))A.classList.toggle("preferred",A===M);ve("saveGift").onclick=()=>{l(),na(g,ru)},ve("copyGift").onclick=()=>{l(),su(p,s,ve("parcelLink"))},ve("qrGift").onclick=()=>{l();try{Nd(p)}catch{s.textContent="\u94FE\u63A5\u592A\u957F\uFF0C\u8BF7\u76F4\u63A5\u590D\u5236\u3002"}},r.showModal();try{let A=e(d),E=document.createElement("canvas");E.width=400,E.height=550,E.setAttribute("aria-label","\u7EAA\u5FF5\u5361\u9884\u89C8");let _=E.getContext("2d");_.imageSmoothingQuality="high",_.drawImage(A,0,0,400,550),ve("printPreview").replaceChildren(E);let S=h=iu(A);S.then(v=>{!w&&h===S&&r.open&&u({title:y,files:[new File([v],nu,{type:"image/png"})]},"\u5206\u4EAB\u7EAA\u5FF5\u5361")},()=>{h===S&&a()}),ve("saveCard").onclick=async()=>{l();try{na(await S,nu)}catch{a()}}}catch{a()}}}var ia=Math.PI*2,si=i=>Math.max(0,Math.min(1,i));function Bd(i){return()=>(i=Math.imul(i,1664525)+1013904223>>>0,i/4294967296)}function yl(i,t){let e=document.createElement("canvas");return e.width=i,e.height=t,e.getContext("2d")}function vl(i,t,e,n,s){i.fillStyle=s,i.beginPath(),i.arc(t,e,n,0,ia),i.fill()}function lu(i,t,e,n,s){let r=i.createRadialGradient(t,e,0,t,e,n);r.addColorStop(0,s),r.addColorStop(1,"rgba(255,170,46,0)"),i.fillStyle=r,i.fillRect(t-n,e-n,2*n,2*n)}function H1(i,t,e,n){let s=Math.min(1,600/Math.max(t,e)),r=Math.max(1,Math.round(t*s)),o=Math.max(1,Math.round(e*s)),a=yl(r,o),l=a.createImageData(r,o),c=Float32Array.from({length:65536},()=>n()-.5);function h(d,f){let m=Math.floor(d),y=Math.floor(f),p=m+256*y,g=d-m,x=f-y,w=c[p&65535]*(1-g)+c[p+1&65535]*g,M=c[p+256&65535]*(1-g)+c[p+257&65535]*g;return w+(M-w)*x}let u=Math.min(r,o);for(let d=0,f=0;d<o;d++){let m=d/u,y=2*d/o-1;for(let p=0;p<r;p++){let g=p/u,x=2*p/r-1,w=h(g*64,m*64)+.6*(n()-.5),M=h(g*4,m*4)+.53*h(g*16,m*16)+.3*w,A=si(x**4+y**4+M*.21),E=24*M+67*A+7*w;l.data[f++]=112+E,l.data[f++]=153+.9*E,l.data[f++]=182+.73*E,l.data[f++]=96+91*A+32*M+12*w}}a.putImageData(l,0,0),i.drawImage(a.canvas,0,0,t,e)}function au(i,t,e,n){i.beginPath(),i.ellipse(t,e,n*.85,n*1.15,0,0,ia),i.fillStyle="rgba(18,48,77,.16)",i.fill(),i.beginPath(),i.arc(t,e+.29*n,n*.7,.4,2.6),i.strokeStyle="rgba(206,239,255,.58)",i.lineWidth=n*.25,i.stroke(),vl(i,t-n*.29,e-n*.54,n*.24,"rgba(255,255,255,.88)")}function W1(i,t,e){let n=Bd(610524),s=Math.min(t,e);H1(i,t,e,n);function r(a,l,c,h,u,d){let f=Math.cos(c),m=Math.sin(c);if(i.moveTo(a-m*u,l+f*u),i.lineTo(a+f*h,l+m*h),i.lineTo(a+m*u,l-f*u),i.closePath(),!d)return;let y=d===2?9:5;for(let p=1;p<=y;p++){let g=(p+n()*.4)/(y+1),x=h*g,w=.33*h*(1-g**1.65);for(let M of[-1,1])r(a+f*x,l+m*x,c+M*(.83+n()*.25),w*(.45+n()*.73),u*.48,d-1)}}let o=[[0,0,t,0,1.57],[0,e,t,0,-1.57],[0,0,0,e,0],[t,0,0,e,Math.PI]];for(let[a,l,c,h,u]of o){let d=Math.ceil(34*(c+h)/s);for(let f=0;f<d;f++){let m=(f+n())/d,y=Math.abs(2*m-1)**3,p=s*(.028+(.096+.15*y)*n()**1.55);i.beginPath(),r(a+m*c,l+m*h,u+(n()-.5)*1.95,p,.52+.011*p,p>.077*s?2:1),i.fillStyle="rgba(225,249,255,"+(.15+.37*n())+")",i.fill()}}for(let a=0;a<t*e/104;a++){let l=n()*t,c=n()*e,h=Math.max(Math.abs(l/t*2-1),Math.abs(c/e*2-1)),u=(.34+n()**4*.96)*Math.max(.7,s/880);i.fillStyle=n()<.73?"rgba(229,248,255,.24)":"rgba(28,54,79,.21)",i.fillRect(l,c,u,u*(1+.95*h))}for(let a=0;a<470*t*e/(s*s);a++){let l=n()*t,c=n()*e,h=Math.max(Math.abs(l/t*2-1),Math.abs(c/e*2-1));if(n()>.07+h**4)continue;let u=s*(.001+.0053*n()**3);u>1.1?au(i,l,c,u):vl(i,l,c,u,"rgba(224,247,255,.54)")}}function zd(i,t,e){let n=[];function s(r,o,a,l){for(let c=n.length?1:0;c<=60;c++){let h=c/60,u=1-h,d=f=>u**3*r[f]+3*h*u*(u*o[f]+h*a[f])+h**3*l[f];n.push([.5*i+e*d(0),.44*t+e*d(1)])}}s([0,-.47],[-.32,-1.09],[-1,-.88],[-1,-.32]),s([-1,-.32],[-1,.15],[-.37,.55],[0,.9]);for(let r=n.length-2;r>=0;r--)n.push([i-n[r][0],n[r][1]]);return n}var ki=zd(0,0,1).slice(0,121).map(([i,t])=>[220+116*i,122+116*t]);function sa(i){let t=i.map(([r,o])=>[(r-220)/116,(o-122)/116]),e=t[0],n=t.at(-1),s=ki.map(([r,o],a)=>{let l=si(1-a/34)**2,c=si(1-(120-a)/34)**2;return[(220-r)/116+e[0]*l+n[0]*c,(o-122)/116+(e[1]+.47)*l+(n[1]-.9)*c]});return s[0]=e,s[120]=n,{left:t,right:s}}function X1(i,t){let e=i.slice(),n=0;for(let s=1;s<i.length;s++)if(!(s<i.length-1&&!t[s])){s<i.length-1&&(e[s]=t[s]);for(let r=n+1;r<s;r++){let o=(r-n)/(s-n);e[r]=i[r].map((a,l)=>a+(e[n][l]-i[n][l])*(1-o)+(e[s][l]-i[s][l])*o)}n=s}return e}function ou(i,t,e,n,s,r,o){if(e<0)return;let a=Math.max(.72,n/144);i.save(),i.lineCap=i.lineJoin="round",i.globalCompositeOperation="lighter",i.beginPath();for(let c=0;c<=e;c++){let h=t[c];h&&(t[c-1]?i.lineTo(...h):i.moveTo(...h))}let l=r?"127,214,255":"255,172,58";for(let[c,h]of[[20,.06],[10,.13],[4.7,.45],[1.85,.95]])i.lineWidth=c*a,i.strokeStyle=c<2?r?"#e6fbff":"#fff1b1":"rgba("+l+","+h+")",i.stroke();o&&xl(i,...t[e],a*(10+1.8*Math.sin(s*5))),i.restore()}function xl(i,t,e,n){lu(i,t,e,n*2.6,"rgba(255,181,61,.64)"),i.beginPath();for(let s=0;s<8;s++){let r=s*ia/8,o=s%2?.17:1;i.lineTo(t+.75*n*o*Math.cos(r),e+n*o*Math.sin(r))}i.closePath(),i.fillStyle="#fffce5",i.fill()}function Od(i,t,e,n,s){let r=s<0,o=ki.length-1,a=r?o:o+Math.round(s*o),l=Math.max(1,e/160);i.save(),i.lineCap=i.lineJoin="round",i.beginPath(),i.moveTo(...t[0]);for(let h=1;h<=a;h++)i.lineTo(...t[h]);function c(h,u){i.lineWidth=h*l,i.strokeStyle=u,i.stroke()}if(r){i.setLineDash([.023*e,.05*e]),i.lineDashOffset=-n*e*.063,c(7.5,"rgba(255,176,63,.19)"),c(3.6,"rgba(255,200,93,.5)"),c(1.65,"#fff5ce"),i.setLineDash([]);let h=n*.245%1,u=Math.round(si((h-.08)/.84)*o);xl(i,...t[u],l*(7+2*Math.sin(n*4)));for(let d of[0,o])vl(i,...t[d],l*2.5,"#fffce4")}else{let h=si((s-.83)/.17);i.globalCompositeOperation="lighter",h&&(i.globalAlpha=h*(.8+.16*Math.sin(n*3)),lu(i,t[0][0],t[0][1]+e*.45,e*1.29,"rgba(255,164,37,.18)"),i.globalAlpha=1),c(30,"rgba(255,132,29,.045)"),c(17,"rgba(255,151,41,.085)"),c(9,"rgba(255,178,54,.20)"),c(4.5,"rgba(255,196,61,.62)"),c(1.95,"#fff0ac");let[u,d]=t[a];xl(i,u,d,l*(12+3*Math.sin(n*5)));for(let f=0;f<36;f++){let m=(f*79+17)%(2*o);if(m>a)continue;let y=Math.sin(n*2.65+f*3.83);if(y<0)continue;i.globalAlpha=y*y*.84;let[p,g]=t[m];xl(i,p+Math.sin(f*9.5)*l*6,g-12*l*y,l*(1.6+f%4))}}i.restore()}function Vd(i){let t=i.getContext("2d"),e,n,s,r,o,a,l,c,h,u,d=[],f=[],m=Bd(6125),y=null,p,g,x,w,M,A=[],E=[],_=[],S=([U,O])=>[.5*e+U*s,.44*n+O*s];function v(){y&&(p=y.left.map(S),g=y.right.map(S),_=E.map(U=>U&&S(U)),x=null)}function b(U){y=Array.isArray(U)&&U.length>=2&&U.length<=80&&U.every(et=>Array.isArray(et)&&et.length===2&&et.every(lt=>Number.isInteger(lt)&&lt>=0&&lt<=255))?sa(U):null,e&&v(),H()}function T(U,O,et){let lt=l.canvas.width;if(a.globalCompositeOperation="destination-out",a.drawImage(l.canvas,U-lt/2,O-lt/2),a.globalCompositeOperation="source-over",et&&m()<.31){let ht=m()*ia;au(a,U+lt*.39*Math.cos(ht),O+lt*.39*Math.sin(ht),lt*(.014+m()*.038))}}function R(){a.clearRect(0,0,a.canvas.width,a.canvas.height),a.drawImage(o.canvas,0,0);for(let[U,O]of d){let[et,lt]=y?S([U,O]):[U*e,O*n];T(et*c,lt*c,!0)}u=M=-1}function L(U){t.save();for(let O=f.length-1;O>=0;O--){let et=f[O];et.start??(et.start=U);let lt=si((U-et.start)/et.duration);if(lt===1){f.splice(O,1);continue}t.globalAlpha=1-lt**3;let ht=et.size*Math.min(e,n);au(t,et.x*e,et.y*n+6*ht*lt*lt,ht*(1-.25*lt))}t.restore()}function z(){if(!i.width||!i.height||e===i.width&&n===i.height)return;e=i.width,n=i.height,s=Math.min(.27*e,.214*n),r=zd(e,n,s),v(),c=Math.min(1,Math.sqrt(2e6/(e*n)));let U=Math.max(1,Math.round(e*c)),O=Math.max(1,Math.round(n*c));o=yl(U,O),a=yl(U,O),W1(o,U,O);let et=Math.max(8,Math.round(.106*Math.min(U,O)));l=yl(et,et);let lt=l.createRadialGradient(et/2,et/2,0,et/2,et/2,et/2);lt.addColorStop(0,"rgba(0,0,0,.99)"),lt.addColorStop(.27,"rgba(0,0,0,.67)"),lt.addColorStop(.55,"rgba(0,0,0,.23)"),lt.addColorStop(.79,"rgba(0,0,0,.048)"),lt.addColorStop(1,"rgba(0,0,0,0)"),vl(l,et/2,et/2,et/2,lt),h=null,R()}function H(){h=null,x=w=null,A.length=E.length=_.length=0,d.length=0,f.length=0,a&&R(),t.clearRect(0,0,i.width,i.height)}function N(){E.at(-1)&&(E.push(null),_.push(null))}function G(U,O,et){if(!et){h=null,N();return}if(z(),!a||!Number.isFinite(U)||!Number.isFinite(O))return;U=si(U),O=si(O);let[lt,ht]=h||[U,O],Y=Math.hypot((U-lt)*e,(O-ht)*n),Z=l.canvas.width*.1/c;if(h&&Y<Z*.48)return;let gt=Math.max(1,Math.ceil(Y/Z));for(let At=1;At<=gt;At++){let Lt=lt+(U-lt)*At/gt,Dt=ht+(O-ht)*At/gt;if(T(Lt*e*c,Dt*n*c,!0),y){let Tt=[(Lt-.5)*e/s,(Dt-.44)*n/s];d.push(Tt);let P=.31**2,$=-1;for(let ot=0;ot<y.right.length;ot++){let nt=y.right[ot],tt=(nt[0]-Tt[0])**2+(nt[1]-Tt[1])**2;tt<P&&(P=tt,$=ot)}$>=0?(A[$]=Tt,x=null,E.push(Tt),_.push(S(Tt))):N()}else d.push([Lt,Dt]);if(f.length<24&&m()<.078){let Tt=m()*ia;f.push({x:Lt+3*Z*Math.cos(Tt)/e,y:Dt+3*Z*Math.sin(Tt)/n,size:.0018+.0034*m(),duration:1+1.7*m()})}}h=[U,O]}function V(U,O){w??(w=U);let et=U-w,lt=O>=0?p.length-1:Math.round(si((et-.16)/1.2)*(p.length-1)),ht=O<0?-1:Math.round(O*120);(lt<u||ht<M)&&R(),O>=0&&!x&&(x=X1(y.right,A).map(S));function Y(Z,gt){let[At,Lt]=Z[gt],[Dt,Tt]=Z[Math.max(0,gt-1)],P=Math.max(1,Math.ceil(Math.hypot(At-Dt,Lt-Tt)*c/(.12*l.canvas.width)));for(let $=1;$<=P;$++)T((Dt+(At-Dt)*$/P)*c,(Tt+(Lt-Tt)*$/P)*c,!1)}for(;u<lt;)Y(p,++u);for(;M<ht;)Y(x,++M);t.clearRect(0,0,e,n),t.drawImage(a.canvas,0,0,e,n),f.length&&L(U),ou(t,p,lt,s,U,!1,lt<p.length-1),O<0&&(t.save(),t.globalAlpha=si((et-.94)/.42),Od(t,g,s,Math.max(0,et-1.24),-1),t.restore()),t.save(),t.globalAlpha=.63,ou(t,_,_.length-1,s,U,!0,!1),t.restore(),O>=0&&(ou(t,x,ht,s,U,!0,!0),O>.85&&lu(t,.5*e,.44*n,s*1.32,"rgba(255,179,83,"+(O-.85)*1.5+")"))}function X(U,O=-1){if(z(),!a)return;let et=O<0?-1:si(O);if(y)return V(U,et);let lt=et<0?-1:Math.round((r.length-1)*.5*(1+et));for(lt<u&&R();u<lt;){let[ht,Y]=r[++u];T(ht*c,Y*c,!1)}t.clearRect(0,0,e,n),t.drawImage(a.canvas,0,0,e,n),f.length&&L(U),Od(t,r,s,U,et)}function F(U){z();let O=(y?g:r)[Math.round(si(U)*(r.length-1)/2)];return[O[0]/e,O[1]/n]}return{resize:z,reset:H,draw:X,stroke:G,guideAt:F,setInk:b}}var q1={town:"\u96EA\u4E2D\u5C0F\u9547",library:"\u56FE\u4E66\u9986",coast:"\u6D77\u8FB9\u706F\u5854"},Y1={winter:"\u51AC\u591C",aurora:"\u6781\u5149",dawn:"\u6668\u66E6"},Gd={lamp:"\u8DEF\u706F\u4E0B",tree:"\u5723\u8BDE\u6811\u65C1",bench:"\u957F\u6905\u4E0A",window:"\u96FE\u7A97\u524D"},Hd="http://www.w3.org/2000/svg";function Le(i,t,e,n){let s=document.createElement(t);return e&&(s.className=e),n!==void 0&&(s.textContent=n),i.append(s),s}function Z1(i){let t=Le(i,"div","paper-sky");t.setAttribute("aria-hidden","true");let e=[[5,164,1.23],[32,149,.8],[66,156,1],[105,139,.54],[172,154,.84],[210,150,.51],[312,139,.49],[367,152,.87],[402,144,.49],[490,149,.58],[527,139,.77],[624,153,.89],[676,149,.63],[711,160,1.24]],n=[[72,144,.72],[122,151,.95],[232,146,.84],[287,155,.68],[423,153,.81],[469,145,.67],[569,146,.91],[657,160,.84]],s=(r,o)=>Array.from({length:r},(a,l)=>o(l)).join("");t.innerHTML=`<svg viewBox="0 0 720 170" preserveAspectRatio="xMidYMid slice">
 <defs>
  <linearGradient id="paper-night" x2="0%" y2="100%">
   <stop stop-color="#0e213c"/><stop offset=".63" stop-color="#406789"/><stop offset="1" stop-color="#f2be92"/>
  </linearGradient>
  <radialGradient id="paper-glow">
   <stop stop-color="#ffdc8d" stop-opacity=".7"/><stop offset="1" stop-color="#ffdea7" stop-opacity="0"/>
  </radialGradient>
  <g id="paper-fir">
   <path fill="#163853" d="M-3 0v-12h-25l17-25-12 3 16-25-9 3L0-94l16 38-9-3 16 25-12-3 17 25H3V0Z"/>
   <path fill="#c6dfed" d="M0-94l11 28-10-9-12 10ZM-7-58l-11 17 21-12-8 1ZM9-51l9 11-12-5ZM-11-37l-11 17 21-13-10 3Z"/>
  </g>
  <g id="paper-house">
   <path fill="#653946" d="M-33 0v-30L-16-53l17 23V0Z"/>
   <path fill="#293c58" d="M1-30h35V0H1Z"/><path fill="#86a0bb" d="M-16-53h36l21 25H2Z"/>
   <path fill="#fff7e8" d="M-39-29l22-29h37l13 13-18-5h-26L7-27H0l-17-22-15 20Z"/>
   <path fill="#283952" d="M13-49v-15h8v24Z"/><rect x="11" y="-66" width="12" height="4" rx="2" fill="#fff7e8"/>
   <circle cx="-17" cy="-31" r="4" fill="#fee2a3"/>
   <path fill="#ffce79" d="M-28-22h7v11h-7zm14 0h8v11h-8zM8-19h6v9H8zm13 0h6v9h-6z"/>
   <circle cx="-15" cy="-21" r="27" fill="url(#paper-glow)" opacity=".58"/>
  </g>
 </defs>
 <rect width="720" height="170" fill="url(#paper-night)"/>
 <circle cx="435" cy="45" r="78" fill="url(#paper-glow)" opacity=".6"/>
 <path d="M437 23a21 21 0 1 0 16 33A23 23 0 0 1 437 23Z" fill="#fff0c8"/>
 <path fill="#91abc2" d="M0 104 72 65l38 19 41-27 95 51 49-14 43 23 40-25 83 9 103-55 38 29 59-19 59 43v71H0Z"/>
 <path fill="#d2deea" d="m108 86 43-29 56 30-45-16 5 7-18-11Zm386-2 70-38 38 29-26-12 7 9-20-14-13 10 2-6Z"/>
 <path fill="#486684" d="M0 72q67 11 136 46 68-29 155-14t139 9q83-34 173-7l117-34v98H0Z"/>
 ${s(70,r=>`<use href="#paper-fir" transform="translate(${r*11} ${143+Math.round(6*Math.sin(r*.26))}) scale(.${26+r*13%36})" opacity=".65"/>`)}
 <path fill="#94b8d4" d="M0 123q99-8 259 11t461-21v57H0Z"/>
 <g transform="translate(263 135)">
  <path fill="#653946" d="M-20 0v-77h40V0Z"/><path fill="#222f47" d="M8-77h12V0H8Z"/>
  <path fill="#182e48" d="M-25-77 0-116l25 39Z"/><path fill="#e1eff8" d="M-25-77 0-116l14 27-15-15-17 27Z"/>
  <path stroke="#ffdb84" stroke-width="2" d="M0-120v10"/><circle cy="-121" r="3" fill="#fff2c6"/>
  <path stroke="#fff0d5" stroke-width="4" d="M-23-75h46m-46 32h46"/>
  <circle cy="-59" r="13" fill="#ffdfa1"/><circle cy="-59" r="25" fill="url(#paper-glow)"/>
  <path stroke="#553737" stroke-width="2" d="M0-68v10l-3-6"/>
  <path fill="#ffd38c" d="M-12-34h4v17h-4zm9 0h4v17h-4zm9 0h4v17H6z"/>
 </g>
 ${n.map(([r,o,a])=>`<use href="#paper-house" transform="translate(${r} ${o}) scale(${a})"/>`).join("")}
 ${e.map(([r,o,a])=>`<use href="#paper-fir" transform="translate(${r} ${o}) scale(${a})"/>`).join("")}
 <g transform="translate(367 69)">
  <circle r="19" fill="url(#paper-glow)"/>
  <path fill="#ffe098" d="M0-8 2-2 8-2 3 2 5 8 0 4-5 8-3 2-8-2-2-2Z"/>
  ${s(3,r=>`<g transform="translate(0 ${26+18*r})">${s(4+2*r,o=>`<circle cx="${(o-1.5-r)*5}" cy="${4*Math.sin(o*Math.PI/(3+2*r))}" r="1.3" fill="#ffda89"/>`)}</g>`)}
 </g>
 <path fill="#b9d3e6" d="M0 153q157-23 346-3t374-13v33H0Z"/>
 <path fill="#fff5df" d="M0 136q140 39 330 15t390 1v18H0Z"/>
 ${s(142,r=>`<circle cx="${(r*97+r*r*11)%719}" cy="${r*59%155}" r="${r%7?.86:1.63}" opacity=".${5+r%5}" fill="#fffcf0"/>`)}
 </svg>`}function $1(i,t){let e=document.createElementNS(Hd,"svg");e.setAttribute("viewBox","-2 -1.2 4 2.5"),e.setAttribute("role","img"),e.setAttribute("aria-label","\u5BC4\u4FE1\u4EBA\u624B\u7ED8\u7684\u534A\u9897\u5FC3\uFF0C\u865A\u7EBF\u8865\u4E0A\u53E6\u4E00\u534A");let{left:n,right:s}=sa(t);for(let r of[n,s]){let o=document.createElementNS(Hd,"polyline");o.setAttribute("points",r.map(([a,l])=>a+","+l).join(" ")),r===s&&o.setAttribute("stroke-dasharray",".04 .1"),e.append(o)}i.append(e)}function J1(i,{info:t,custom:e}){let{chapters:n=[],pins:s=[],history:r=[],ink:o=[]}=e,a=Le(i,"div","paper-letter");Le(a,"h3","paper-to","\u7ED9 "+(t.to||"\u4F60")),n.forEach(({site:c,sky:h,text:u},d)=>{let f=Le(a,"section","paper-chapter");Le(f,"h4","",["\u7B2C\u4E00\u5E55","\u7B2C\u4E8C\u5E55","\u7B2C\u4E09\u5E55"][d]+"\u3000"+q1[c]+" \xB7 "+Y1[h]),Le(f,"p","",u)}),Le(a,"p","paper-line",e.line||t.note);let l=Le(a,"div","paper-sign");if(o.length>=2&&$1(l,o),t.from&&Le(l,"span","paper-from","\u2014\u2014 "+t.from),s.length){let c=Le(a,"section","paper-notes");Le(c,"h3","","\u85CF\u5728\u96EA\u91CC\u7684\u56DE\u5FC6");for(let{spot:h,photo:u,text:d}of s){let f=Le(c,"figure","paper-pin");if(Le(f,"h4","",Gd[h]),u&&u.startsWith("data:image/jpeg;base64,")){let m=Le(f,"img");m.alt=Gd[h]+"\u7684\u7167\u7247",m.onerror=()=>{m.remove(),Le(f,"span","paper-broken","\u8FD9\u5F20\u7167\u7247\u6682\u65F6\u65E0\u6CD5\u663E\u793A\u3002")},m.src=u}d&&Le(f,"figcaption","",d)}}if(r.length){let c=Le(a,"section","paper-thread");Le(c,"h3","","\u5F80\u6765\u4FE1\u4EF6");for(let{line:h,from:u}of r){let d=Le(c,"div","paper-previous");Le(d,"h4","",u||"\u4E00\u5C01\u4FE1"),Le(d,"p","",h)}}}function _l(i,t){let e=document.getElementById("unavailable"),n=document.getElementById("retry"),s=document.getElementById("reason");t&&(s.textContent=t),e.classList.add("paper"),e.setAttribute("role","main"),e.setAttribute("aria-labelledby","paperTitle"),e.tabIndex=0,e.replaceChildren();let r=Le(e,"div","paper-wrap");Le(r,"h2","","\u7B2C 61 \u79D2\u3000\xB7\u3000\u5723\u8BDE\u6765\u4FE1").id="paperTitle";let o=Le(r,"article","paper-sheet");if(Z1(o),i)J1(o,i);else{let u=Le(o,"div","paper-intro");Le(u,"h3","","\u96EA\u591C\u6536\u4FE1\u5904");let d=document.body.dataset.gift||location.hash.startsWith("#winter=");Le(u,"p","",d?"\u8FD9\u5C01\u4FE1\u6CA1\u80FD\u6253\u5F00\u3002\u8BF7\u8BD5\u8BD5\u5BC4\u4FE1\u4EBA\u53D1\u6765\u7684\u5B8C\u6574 HTML \u6587\u4EF6\u3002":"\u9009\u4E00\u5C01\u300A\u7B2C 61 \u79D2\u300B\u7684 HTML \u6765\u4FE1\uFF0C\u5728\u8FD9\u91CC\u8BFB\u5B8C\u6545\u4E8B\u3001\u7167\u7247\u548C\u5BC4\u8BED\u3002")}let a=Le(r,"div","paper-actions"),l=Le(a,"input");l.type="file",l.accept=".html,.htm,text/html",l.hidden=!0,l.id="paperFile";let c=Le(a,"button","",i?"\u6253\u5F00\u53E6\u4E00\u5C01\u4FE1":"\u6253\u5F00\u672C\u673A\u6765\u4FE1");c.id="paperOpen",c.type="button",c.onclick=()=>l.click(),a.append(n);let h=Le(r,"output","paper-status");h.setAttribute("role","status"),Le(r,"p","paper-private","\u53EA\u5728\u8FD9\u53F0\u8BBE\u5907\u4E0A\u8BFB\u4FE1\uFF0C\u4FE1\u4EF6\u548C\u7167\u7247\u4E0D\u4F1A\u4E0A\u4F20\u3002"),r.append(s),l.onchange=async()=>{let u=l.files[0];if(l.value="",!u)return;c.disabled=!0,h.textContent="\u6B63\u5728\u62C6\u4FE1\u2026";let d=await gl(u).catch(()=>null);l.isConnected&&(c.disabled=!1,d?_l(d,t):h.textContent="\u65E0\u6CD5\u8BFB\u53D6\u8FD9\u5C01\u4FE1\uFF0C\u8BF7\u9009\u62E9\u300A\u7B2C 61 \u79D2\u300B\u5BFC\u51FA\u7684\u5B8C\u6574 HTML \u6587\u4EF6\u3002")},e.scrollTop=0,e.focus({preventScroll:!0})}var wp=0,Zu=1,Sp=2;var $u=1,Tp=2,Hi=3,ls=0,je=1,Sn=2,ds=0,ar=1,yr=2,Ju=3,ju=4,Sc=5,Ds=100,Ep=101,Ap=102,Cp=103,Rp=104,Ip=200,Eo=201,Pp=202,Lp=203,Zl=204,co=205,Dp=206,Up=207,Np=208,Fp=209,kp=210,Op=211,Bp=212,zp=213,Vp=214,Tc=0,Ec=1,Ac=2,lr=3,Cc=4,Rc=5,Ic=6,Pc=7,Ku=0,Gp=1,Hp=2,ps=0,Wp=1,Xp=2,qp=3,Yp=4,Zp=5,$p=6,Jp=7;var Qu=300,xr=301,vr=302,Lc=303,Dc=304,Xa=306,ho=1e3,Ls=1001,$l=1002,ai=1003,jp=1004;var qa=1005;var Si=1006,Uc=1007;var Fs=1008;var Ti=1009,tf=1010,ef=1011,Ao=1012,Nc=1013,ks=1014,Wi=1015,Co=1016,Fc=1017,kc=1018,Ro=1020,nf=35902,sf=35899,rf=1021,of=1022,ci=1023,uo=1026,Io=1027,af=1028,Oc=1029,lf=1030,Bc=1031;var zc=1033,Ya=33776,Za=33777,$a=33778,Ja=33779,Vc=35840,Gc=35841,Hc=35842,Wc=35843,Xc=36196,qc=37492,Yc=37496,Zc=37808,$c=37809,Jc=37810,jc=37811,Kc=37812,Qc=37813,th=37814,eh=37815,nh=37816,ih=37817,sh=37818,rh=37819,oh=37820,ah=37821,lh=36492,ch=36494,hh=36495,uh=36283,fh=36284,dh=36285,ph=36286;var ya=2300,Jl=2301,Yl=2302,Fu=2400,ku=2401,Ou=2402;var Kp=3200,Qp=3201;var cf=0,t0=1,ms="",Ln="srgb",cr="srgb-linear",xa="linear",ke="srgb";var rr=7680;var Bu=519,e0=512,n0=513,i0=514,hf=515,s0=516,r0=517,o0=518,a0=519,jl=35044;var uf="300 es",wi=2e3,va=2001;var cs=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},vn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Wd=1234567,ao=Math.PI/180,fo=180/Math.PI;function Oi(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(vn[i&255]+vn[i>>8&255]+vn[i>>16&255]+vn[i>>24&255]+"-"+vn[t&255]+vn[t>>8&255]+"-"+vn[t>>16&15|64]+vn[t>>24&255]+"-"+vn[e&63|128]+vn[e>>8&255]+"-"+vn[e>>16&255]+vn[e>>24&255]+vn[n&255]+vn[n>>8&255]+vn[n>>16&255]+vn[n>>24&255]).toLowerCase()}function xe(i,t,e){return Math.max(t,Math.min(e,i))}function ff(i,t){return(i%t+t)%t}function j1(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function K1(i,t,e){return i!==t?(e-i)/(t-i):0}function pa(i,t,e){return(1-e)*i+e*t}function Q1(i,t,e,n){return pa(i,t,1-Math.exp(-e*n))}function tg(i,t=1){return t-Math.abs(ff(i,t*2)-t)}function eg(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function ng(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function ig(i,t){return i+Math.floor(Math.random()*(t-i+1))}function sg(i,t){return i+Math.random()*(t-i)}function rg(i){return i*(.5-Math.random())}function og(i){i!==void 0&&(Wd=i);let t=Wd+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function ag(i){return i*ao}function lg(i){return i*fo}function cg(i){return(i&i-1)===0&&i!==0}function hg(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function ug(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function fg(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),h=o((t+n)/2),u=r((t-n)/2),d=o((t-n)/2),f=r((n-t)/2),m=o((n-t)/2);switch(s){case"XYX":i.set(a*h,l*u,l*d,a*c);break;case"YZY":i.set(l*d,a*h,l*u,a*c);break;case"ZXZ":i.set(l*u,l*d,a*h,a*c);break;case"XZX":i.set(a*h,l*m,l*f,a*c);break;case"YXY":i.set(l*f,a*h,l*m,a*c);break;case"ZYZ":i.set(l*m,l*f,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Mi(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Fe(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var gn={DEG2RAD:ao,RAD2DEG:fo,generateUUID:Oi,clamp:xe,euclideanModulo:ff,mapLinear:j1,inverseLerp:K1,lerp:pa,damp:Q1,pingpong:tg,smoothstep:eg,smootherstep:ng,randInt:ig,randFloat:sg,randFloatSpread:rg,seededRandom:og,degToRad:ag,radToDeg:lg,isPowerOfTwo:cg,ceilPowerOfTwo:hg,floorPowerOfTwo:ug,setQuaternionFromProperEuler:fg,normalize:Fe,denormalize:Mi},Mt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=xe(this.x,t.x,e.x),this.y=xe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=xe(this.x,t,e),this.y=xe(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(xe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(xe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},hn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[o+0],f=r[o+1],m=r[o+2],y=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=m,t[e+3]=y;return}if(u!==y||l!==d||c!==f||h!==m){let p=1-a,g=l*d+c*f+h*m+u*y,x=g>=0?1:-1,w=1-g*g;if(w>Number.EPSILON){let A=Math.sqrt(w),E=Math.atan2(A,g*x);p=Math.sin(p*E)/A,a=Math.sin(a*E)/A}let M=a*x;if(l=l*p+d*M,c=c*p+f*M,h=h*p+m*M,u=u*p+y*M,p===1-a){let A=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=A,c*=A,h*=A,u*=A}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],d=r[o+1],f=r[o+2],m=r[o+3];return t[e]=a*m+h*u+l*f-c*d,t[e+1]=l*m+h*d+c*u-a*f,t[e+2]=c*m+h*f+a*d-l*u,t[e+3]=h*m-a*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),d=l(n/2),f=l(s/2),m=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u-d*f*m;break;case"YXZ":this._x=d*h*u+c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u+d*f*m;break;case"ZXY":this._x=d*h*u-c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u-d*f*m;break;case"ZYX":this._x=d*h*u-c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u+d*f*m;break;case"YZX":this._x=d*h*u+c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u-d*f*m;break;case"XZY":this._x=d*h*u-c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u+d*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(xe(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},B=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Xd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Xd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=xe(this.x,t.x,e.x),this.y=xe(this.y,t.y,e.y),this.z=xe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=xe(this.x,t,e),this.y=xe(this.y,t,e),this.z=xe(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(xe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return cu.copy(this).projectOnVector(t),this.sub(cu)}reflect(t){return this.sub(cu.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(xe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},cu=new B,Xd=new hn,de=class i{constructor(t,e,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],m=n[8],y=s[0],p=s[3],g=s[6],x=s[1],w=s[4],M=s[7],A=s[2],E=s[5],_=s[8];return r[0]=o*y+a*x+l*A,r[3]=o*p+a*w+l*E,r[6]=o*g+a*M+l*_,r[1]=c*y+h*x+u*A,r[4]=c*p+h*w+u*E,r[7]=c*g+h*M+u*_,r[2]=d*y+f*x+m*A,r[5]=d*p+f*w+m*E,r[8]=d*g+f*M+m*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,d=a*l-h*r,f=c*r-o*l,m=e*u+n*d+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/m;return t[0]=u*y,t[1]=(s*c-h*n)*y,t[2]=(a*n-s*o)*y,t[3]=d*y,t[4]=(h*e-s*l)*y,t[5]=(s*r-a*e)*y,t[6]=f*y,t[7]=(n*l-c*e)*y,t[8]=(o*e-n*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(hu.makeScale(t,e)),this}rotate(t){return this.premultiply(hu.makeRotation(-t)),this}translate(t,e){return this.premultiply(hu.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},hu=new de;function df(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function _a(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function l0(){let i=_a("canvas");return i.style.display="block",i}var qd={};function po(i){i in qd||(qd[i]=!0,console.warn(i))}function c0(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Yd=new de().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Zd=new de().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function dg(){let i={enabled:!0,workingColorSpace:cr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ke&&(s.r=as(s.r),s.g=as(s.g),s.b=as(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ke&&(s.r=lo(s.r),s.g=lo(s.g),s.b=lo(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ms?xa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return po("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return po("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[cr]:{primaries:t,whitePoint:n,transfer:xa,toXYZ:Yd,fromXYZ:Zd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ln},outputColorSpaceConfig:{drawingBufferColorSpace:Ln}},[Ln]:{primaries:t,whitePoint:n,transfer:ke,toXYZ:Yd,fromXYZ:Zd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ln}}}),i}var Re=dg();function as(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function lo(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Xr,Kl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Xr===void 0&&(Xr=_a("canvas")),Xr.width=t.width,Xr.height=t.height;let s=Xr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Xr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=_a("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=as(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(as(e[n]/255)*255):e[n]=as(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},pg=0,mo=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:pg++}),this.uuid=Oi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(uu(s[o].image)):r.push(uu(s[o]))}else r=uu(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function uu(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Kl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var mg=0,fu=new B,Vn=class i extends cs{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Ls,s=Ls,r=Si,o=Fs,a=ci,l=Ti,c=i.DEFAULT_ANISOTROPY,h=ms){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:mg++}),this.uuid=Oi(),this.name="",this.source=new mo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Mt(0,0),this.repeat=new Mt(1,1),this.center=new Mt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new de,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(fu).x}get height(){return this.source.getSize(fu).y}get depth(){return this.source.getSize(fu).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Qu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ho:t.x=t.x-Math.floor(t.x);break;case Ls:t.x=t.x<0?0:1;break;case $l:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ho:t.y=t.y-Math.floor(t.y);break;case Ls:t.y=t.y<0?0:1;break;case $l:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Vn.DEFAULT_IMAGE=null;Vn.DEFAULT_MAPPING=Qu;Vn.DEFAULT_ANISOTROPY=1;var Te=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],m=l[9],y=l[2],p=l[6],g=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-y)<.01&&Math.abs(m-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+y)<.1&&Math.abs(m+p)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let w=(c+1)/2,M=(f+1)/2,A=(g+1)/2,E=(h+d)/4,_=(u+y)/4,S=(m+p)/4;return w>M&&w>A?w<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(w),s=E/n,r=_/n):M>A?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=E/s,r=S/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=_/r,s=S/r),this.set(n,s,r,e),this}let x=Math.sqrt((p-m)*(p-m)+(u-y)*(u-y)+(d-h)*(d-h));return Math.abs(x)<.001&&(x=1),this.x=(p-m)/x,this.y=(u-y)/x,this.z=(d-h)/x,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=xe(this.x,t.x,e.x),this.y=xe(this.y,t.y,e.y),this.z=xe(this.z,t.z,e.z),this.w=xe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=xe(this.x,t,e),this.y=xe(this.y,t,e),this.z=xe(this.z,t,e),this.w=xe(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(xe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ql=class extends cs{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Si,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Te(0,0,t,e),this.scissorTest=!1,this.viewport=new Te(0,0,t,e);let s={width:t,height:e,depth:n.depth},r=new Vn(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:Si,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new mo(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Bi=class extends Ql{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ba=class extends Vn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ai,this.minFilter=ai,this.wrapR=Ls,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var tc=class extends Vn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ai,this.minFilter=ai,this.wrapR=Ls,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var zi=class{constructor(t=new B(1/0,1/0,1/0),e=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(vi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(vi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=vi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,vi):vi.fromBufferAttribute(r,o),vi.applyMatrix4(t.matrixWorld),this.expandByPoint(vi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),bl.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),bl.copy(n.boundingBox)),bl.applyMatrix4(t.matrixWorld),this.union(bl)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,vi),vi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ra),Ml.subVectors(this.max,ra),qr.subVectors(t.a,ra),Yr.subVectors(t.b,ra),Zr.subVectors(t.c,ra),Es.subVectors(Yr,qr),As.subVectors(Zr,Yr),tr.subVectors(qr,Zr);let e=[0,-Es.z,Es.y,0,-As.z,As.y,0,-tr.z,tr.y,Es.z,0,-Es.x,As.z,0,-As.x,tr.z,0,-tr.x,-Es.y,Es.x,0,-As.y,As.x,0,-tr.y,tr.x,0];return!du(e,qr,Yr,Zr,Ml)||(e=[1,0,0,0,1,0,0,0,1],!du(e,qr,Yr,Zr,Ml))?!1:(wl.crossVectors(Es,As),e=[wl.x,wl.y,wl.z],du(e,qr,Yr,Zr,Ml))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,vi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(vi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(es[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),es[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),es[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),es[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),es[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),es[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),es[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),es[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(es),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},es=[new B,new B,new B,new B,new B,new B,new B,new B],vi=new B,bl=new zi,qr=new B,Yr=new B,Zr=new B,Es=new B,As=new B,tr=new B,ra=new B,Ml=new B,wl=new B,er=new B;function du(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){er.fromArray(i,r);let a=s.x*Math.abs(er.x)+s.y*Math.abs(er.y)+s.z*Math.abs(er.z),l=t.dot(er),c=e.dot(er),h=n.dot(er);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var gg=new zi,oa=new B,pu=new B,hr=class{constructor(t=new B,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):gg.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;oa.subVectors(t,this.center);let e=oa.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(oa,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(pu.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(oa.copy(t.center).add(pu)),this.expandByPoint(oa.copy(t.center).sub(pu))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},ns=new B,mu=new B,Sl=new B,Cs=new B,gu=new B,Tl=new B,yu=new B,go=class{constructor(t=new B,e=new B(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ns)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ns.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ns.copy(this.origin).addScaledVector(this.direction,e),ns.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){mu.copy(t).add(e).multiplyScalar(.5),Sl.copy(e).sub(t).normalize(),Cs.copy(this.origin).sub(mu);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Sl),a=Cs.dot(this.direction),l=-Cs.dot(Sl),c=Cs.lengthSq(),h=Math.abs(1-o*o),u,d,f,m;if(h>0)if(u=o*l-a,d=o*a-l,m=r*h,u>=0)if(d>=-m)if(d<=m){let y=1/h;u*=y,d*=y,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-m?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=m?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(mu).addScaledVector(Sl,d),f}intersectSphere(t,e){ns.subVectors(t.center,this.origin);let n=ns.dot(this.direction),s=ns.dot(ns)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ns)!==null}intersectTriangle(t,e,n,s,r){gu.subVectors(e,t),Tl.subVectors(n,t),yu.crossVectors(gu,Tl);let o=this.direction.dot(yu),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Cs.subVectors(this.origin,t);let l=a*this.direction.dot(Tl.crossVectors(Cs,Tl));if(l<0)return null;let c=a*this.direction.dot(gu.cross(Cs));if(c<0||l+c>o)return null;let h=-a*Cs.dot(yu);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ie=class i{constructor(t,e,n,s,r,o,a,l,c,h,u,d,f,m,y,p){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,u,d,f,m,y,p)}set(t,e,n,s,r,o,a,l,c,h,u,d,f,m,y,p){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=d,g[3]=f,g[7]=m,g[11]=y,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/$r.setFromMatrixColumn(t,0).length(),r=1/$r.setFromMatrixColumn(t,1).length(),o=1/$r.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=o*h,f=o*u,m=a*h,y=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+m*c,e[5]=d-y*c,e[9]=-a*l,e[2]=y-d*c,e[6]=m+f*c,e[10]=o*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,m=c*h,y=c*u;e[0]=d+y*a,e[4]=m*a-f,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-m,e[6]=y+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,m=c*h,y=c*u;e[0]=d-y*a,e[4]=-o*u,e[8]=m+f*a,e[1]=f+m*a,e[5]=o*h,e[9]=y-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*h,f=o*u,m=a*h,y=a*u;e[0]=l*h,e[4]=m*c-f,e[8]=d*c+y,e[1]=l*u,e[5]=y*c+d,e[9]=f*c-m,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,f=o*c,m=a*l,y=a*c;e[0]=l*h,e[4]=y-d*u,e[8]=m*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*u+m,e[10]=d-y*u}else if(t.order==="XZY"){let d=o*l,f=o*c,m=a*l,y=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+y,e[5]=o*h,e[9]=f*u-m,e[2]=m*u-f,e[6]=a*h,e[10]=y*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(yg,t,xg)}lookAt(t,e,n){let s=this.elements;return qn.subVectors(t,e),qn.lengthSq()===0&&(qn.z=1),qn.normalize(),Rs.crossVectors(n,qn),Rs.lengthSq()===0&&(Math.abs(n.z)===1?qn.x+=1e-4:qn.z+=1e-4,qn.normalize(),Rs.crossVectors(n,qn)),Rs.normalize(),El.crossVectors(qn,Rs),s[0]=Rs.x,s[4]=El.x,s[8]=qn.x,s[1]=Rs.y,s[5]=El.y,s[9]=qn.y,s[2]=Rs.z,s[6]=El.z,s[10]=qn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],m=n[2],y=n[6],p=n[10],g=n[14],x=n[3],w=n[7],M=n[11],A=n[15],E=s[0],_=s[4],S=s[8],v=s[12],b=s[1],T=s[5],R=s[9],L=s[13],z=s[2],H=s[6],N=s[10],G=s[14],V=s[3],X=s[7],F=s[11],U=s[15];return r[0]=o*E+a*b+l*z+c*V,r[4]=o*_+a*T+l*H+c*X,r[8]=o*S+a*R+l*N+c*F,r[12]=o*v+a*L+l*G+c*U,r[1]=h*E+u*b+d*z+f*V,r[5]=h*_+u*T+d*H+f*X,r[9]=h*S+u*R+d*N+f*F,r[13]=h*v+u*L+d*G+f*U,r[2]=m*E+y*b+p*z+g*V,r[6]=m*_+y*T+p*H+g*X,r[10]=m*S+y*R+p*N+g*F,r[14]=m*v+y*L+p*G+g*U,r[3]=x*E+w*b+M*z+A*V,r[7]=x*_+w*T+M*H+A*X,r[11]=x*S+w*R+M*N+A*F,r[15]=x*v+w*L+M*G+A*U,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],m=t[3],y=t[7],p=t[11],g=t[15];return m*(+r*l*u-s*c*u-r*a*d+n*c*d+s*a*f-n*l*f)+y*(+e*l*f-e*c*d+r*o*d-s*o*f+s*c*h-r*l*h)+p*(+e*c*u-e*a*f-r*o*u+n*o*f+r*a*h-n*c*h)+g*(-s*a*h-e*l*u+e*a*d+s*o*u-n*o*d+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],m=t[12],y=t[13],p=t[14],g=t[15],x=u*p*c-y*d*c+y*l*f-a*p*f-u*l*g+a*d*g,w=m*d*c-h*p*c-m*l*f+o*p*f+h*l*g-o*d*g,M=h*y*c-m*u*c+m*a*f-o*y*f-h*a*g+o*u*g,A=m*u*l-h*y*l-m*a*d+o*y*d+h*a*p-o*u*p,E=e*x+n*w+s*M+r*A;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let _=1/E;return t[0]=x*_,t[1]=(y*d*r-u*p*r-y*s*f+n*p*f+u*s*g-n*d*g)*_,t[2]=(a*p*r-y*l*r+y*s*c-n*p*c-a*s*g+n*l*g)*_,t[3]=(u*l*r-a*d*r-u*s*c+n*d*c+a*s*f-n*l*f)*_,t[4]=w*_,t[5]=(h*p*r-m*d*r+m*s*f-e*p*f-h*s*g+e*d*g)*_,t[6]=(m*l*r-o*p*r-m*s*c+e*p*c+o*s*g-e*l*g)*_,t[7]=(o*d*r-h*l*r+h*s*c-e*d*c-o*s*f+e*l*f)*_,t[8]=M*_,t[9]=(m*u*r-h*y*r-m*n*f+e*y*f+h*n*g-e*u*g)*_,t[10]=(o*y*r-m*a*r+m*n*c-e*y*c-o*n*g+e*a*g)*_,t[11]=(h*a*r-o*u*r-h*n*c+e*u*c+o*n*f-e*a*f)*_,t[12]=A*_,t[13]=(h*y*s-m*u*s+m*n*d-e*y*d-h*n*p+e*u*p)*_,t[14]=(m*a*s-o*y*s-m*n*l+e*y*l+o*n*p-e*a*p)*_,t[15]=(o*u*s-h*a*s+h*n*l-e*u*l-o*n*d+e*a*d)*_,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,d=r*c,f=r*h,m=r*u,y=o*h,p=o*u,g=a*u,x=l*c,w=l*h,M=l*u,A=n.x,E=n.y,_=n.z;return s[0]=(1-(y+g))*A,s[1]=(f+M)*A,s[2]=(m-w)*A,s[3]=0,s[4]=(f-M)*E,s[5]=(1-(d+g))*E,s[6]=(p+x)*E,s[7]=0,s[8]=(m+w)*_,s[9]=(p-x)*_,s[10]=(1-(d+y))*_,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=$r.set(s[0],s[1],s[2]).length(),o=$r.set(s[4],s[5],s[6]).length(),a=$r.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],_i.copy(this);let c=1/r,h=1/o,u=1/a;return _i.elements[0]*=c,_i.elements[1]*=c,_i.elements[2]*=c,_i.elements[4]*=h,_i.elements[5]*=h,_i.elements[6]*=h,_i.elements[8]*=u,_i.elements[9]*=u,_i.elements[10]*=u,e.setFromRotationMatrix(_i),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=wi,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-s),d=(e+t)/(e-t),f=(n+s)/(n-s),m,y;if(l)m=r/(o-r),y=o*r/(o-r);else if(a===wi)m=-(o+r)/(o-r),y=-2*o*r/(o-r);else if(a===va)m=-o/(o-r),y=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=wi,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-s),d=-(e+t)/(e-t),f=-(n+s)/(n-s),m,y;if(l)m=1/(o-r),y=o/(o-r);else if(a===wi)m=-2/(o-r),y=-(o+r)/(o-r);else if(a===va)m=-1/(o-r),y=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=m,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},$r=new B,_i=new Ie,yg=new B(0,0,0),xg=new B(1,1,1),Rs=new B,El=new B,qn=new B,$d=new Ie,Jd=new hn,Zn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(xe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-xe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(xe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-xe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(xe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-xe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return $d.makeRotationFromQuaternion(t),this.setFromRotationMatrix($d,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Jd.setFromEuler(this),this.setFromQuaternion(Jd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Zn.DEFAULT_ORDER="XYZ";var yo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},vg=0,jd=new B,Jr=new hn,is=new Ie,Al=new B,aa=new B,_g=new B,bg=new hn,Kd=new B(1,0,0),Qd=new B(0,1,0),tp=new B(0,0,1),ep={type:"added"},Mg={type:"removed"},jr={type:"childadded",child:null},xu={type:"childremoved",child:null},un=class i extends cs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:vg++}),this.uuid=Oi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new B,e=new Zn,n=new hn,s=new B(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ie},normalMatrix:{value:new de}}),this.matrix=new Ie,this.matrixWorld=new Ie,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new yo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Jr.setFromAxisAngle(t,e),this.quaternion.multiply(Jr),this}rotateOnWorldAxis(t,e){return Jr.setFromAxisAngle(t,e),this.quaternion.premultiply(Jr),this}rotateX(t){return this.rotateOnAxis(Kd,t)}rotateY(t){return this.rotateOnAxis(Qd,t)}rotateZ(t){return this.rotateOnAxis(tp,t)}translateOnAxis(t,e){return jd.copy(t).applyQuaternion(this.quaternion),this.position.add(jd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Kd,t)}translateY(t){return this.translateOnAxis(Qd,t)}translateZ(t){return this.translateOnAxis(tp,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(is.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Al.copy(t):Al.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),aa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?is.lookAt(aa,Al,this.up):is.lookAt(Al,aa,this.up),this.quaternion.setFromRotationMatrix(is),s&&(is.extractRotation(s.matrixWorld),Jr.setFromRotationMatrix(is),this.quaternion.premultiply(Jr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ep),jr.child=t,this.dispatchEvent(jr),jr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Mg),xu.child=t,this.dispatchEvent(xu),xu.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),is.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),is.multiply(t.parent.matrixWorld)),t.applyMatrix4(is),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ep),jr.child=t,this.dispatchEvent(jr),jr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(aa,t,_g),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(aa,bg,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),m=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};un.DEFAULT_UP=new B(0,1,0);un.DEFAULT_MATRIX_AUTO_UPDATE=!0;un.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var bi=new B,ss=new B,vu=new B,rs=new B,Kr=new B,Qr=new B,np=new B,_u=new B,bu=new B,Mu=new B,wu=new Te,Su=new Te,Tu=new Te,os=class i{constructor(t=new B,e=new B,n=new B){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),bi.subVectors(t,e),s.cross(bi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){bi.subVectors(s,e),ss.subVectors(n,e),vu.subVectors(t,e);let o=bi.dot(bi),a=bi.dot(ss),l=bi.dot(vu),c=ss.dot(ss),h=ss.dot(vu),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-a*h)*d,m=(o*h-a*l)*d;return r.set(1-f-m,m,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,rs)===null?!1:rs.x>=0&&rs.y>=0&&rs.x+rs.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,rs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,rs.x),l.addScaledVector(o,rs.y),l.addScaledVector(a,rs.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return wu.setScalar(0),Su.setScalar(0),Tu.setScalar(0),wu.fromBufferAttribute(t,e),Su.fromBufferAttribute(t,n),Tu.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(wu,r.x),o.addScaledVector(Su,r.y),o.addScaledVector(Tu,r.z),o}static isFrontFacing(t,e,n,s){return bi.subVectors(n,e),ss.subVectors(t,e),bi.cross(ss).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return bi.subVectors(this.c,this.b),ss.subVectors(this.a,this.b),bi.cross(ss).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Kr.subVectors(s,n),Qr.subVectors(r,n),_u.subVectors(t,n);let l=Kr.dot(_u),c=Qr.dot(_u);if(l<=0&&c<=0)return e.copy(n);bu.subVectors(t,s);let h=Kr.dot(bu),u=Qr.dot(bu);if(h>=0&&u<=h)return e.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(Kr,o);Mu.subVectors(t,r);let f=Kr.dot(Mu),m=Qr.dot(Mu);if(m>=0&&f<=m)return e.copy(r);let y=f*c-l*m;if(y<=0&&c>=0&&m<=0)return a=c/(c-m),e.copy(n).addScaledVector(Qr,a);let p=h*m-f*u;if(p<=0&&u-h>=0&&f-m>=0)return np.subVectors(r,s),a=(u-h)/(u-h+(f-m)),e.copy(s).addScaledVector(np,a);let g=1/(p+y+d);return o=y*g,a=d*g,e.copy(n).addScaledVector(Kr,o).addScaledVector(Qr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},h0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Is={h:0,s:0,l:0},Cl={h:0,s:0,l:0};function Eu(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var ce=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ln){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Re.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Re.workingColorSpace){return this.r=t,this.g=e,this.b=n,Re.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Re.workingColorSpace){if(t=ff(t,1),e=xe(e,0,1),n=xe(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Eu(o,r,t+1/3),this.g=Eu(o,r,t),this.b=Eu(o,r,t-1/3)}return Re.colorSpaceToWorking(this,s),this}setStyle(t,e=Ln){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ln){let n=h0[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=as(t.r),this.g=as(t.g),this.b=as(t.b),this}copyLinearToSRGB(t){return this.r=lo(t.r),this.g=lo(t.g),this.b=lo(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ln){return Re.workingToColorSpace(_n.copy(this),t),Math.round(xe(_n.r*255,0,255))*65536+Math.round(xe(_n.g*255,0,255))*256+Math.round(xe(_n.b*255,0,255))}getHexString(t=Ln){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Re.workingColorSpace){Re.workingToColorSpace(_n.copy(this),e);let n=_n.r,s=_n.g,r=_n.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Re.workingColorSpace){return Re.workingToColorSpace(_n.copy(this),e),t.r=_n.r,t.g=_n.g,t.b=_n.b,t}getStyle(t=Ln){Re.workingToColorSpace(_n.copy(this),t);let e=_n.r,n=_n.g,s=_n.b;return t!==Ln?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Is),this.setHSL(Is.h+t,Is.s+e,Is.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Is),t.getHSL(Cl);let n=pa(Is.h,Cl.h,e),s=pa(Is.s,Cl.s,e),r=pa(Is.l,Cl.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},_n=new ce;ce.NAMES=h0;var wg=0,Vi=class extends cs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:wg++}),this.uuid=Oi(),this.name="",this.type="Material",this.blending=ar,this.side=ls,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Zl,this.blendDst=co,this.blendEquation=Ds,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ce(0,0,0),this.blendAlpha=0,this.depthFunc=lr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Bu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=rr,this.stencilZFail=rr,this.stencilZPass=rr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ar&&(n.blending=this.blending),this.side!==ls&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Zl&&(n.blendSrc=this.blendSrc),this.blendDst!==co&&(n.blendDst=this.blendDst),this.blendEquation!==Ds&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==lr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Bu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==rr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==rr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==rr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},$e=class extends Vi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ce(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zn,this.combine=Ku,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var nn=new B,Rl=new Mt,Sg=0,bn=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Sg++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=jl,this.updateRanges=[],this.gpuType=Wi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Rl.fromBufferAttribute(this,e),Rl.applyMatrix3(t),this.setXY(e,Rl.x,Rl.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)nn.fromBufferAttribute(this,e),nn.applyMatrix3(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)nn.fromBufferAttribute(this,e),nn.applyMatrix4(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)nn.fromBufferAttribute(this,e),nn.applyNormalMatrix(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)nn.fromBufferAttribute(this,e),nn.transformDirection(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Mi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Fe(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Mi(e,this.array)),e}setX(t,e){return this.normalized&&(e=Fe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Mi(e,this.array)),e}setY(t,e){return this.normalized&&(e=Fe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Mi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Fe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Mi(e,this.array)),e}setW(t,e){return this.normalized&&(e=Fe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Fe(e,this.array),n=Fe(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Fe(e,this.array),n=Fe(n,this.array),s=Fe(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Fe(e,this.array),n=Fe(n,this.array),s=Fe(s,this.array),r=Fe(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==jl&&(t.usage=this.usage),t}};var Ma=class extends bn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var wa=class extends bn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ee=class extends bn{constructor(t,e,n){super(new Float32Array(t),e,n)}},Tg=0,ri=new Ie,Au=new un,to=new B,Yn=new zi,la=new zi,cn=new B,me=class i extends cs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Tg++}),this.uuid=Oi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(df(t)?wa:Ma)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new de().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return ri.makeRotationFromQuaternion(t),this.applyMatrix4(ri),this}rotateX(t){return ri.makeRotationX(t),this.applyMatrix4(ri),this}rotateY(t){return ri.makeRotationY(t),this.applyMatrix4(ri),this}rotateZ(t){return ri.makeRotationZ(t),this.applyMatrix4(ri),this}translate(t,e,n){return ri.makeTranslation(t,e,n),this.applyMatrix4(ri),this}scale(t,e,n){return ri.makeScale(t,e,n),this.applyMatrix4(ri),this}lookAt(t){return Au.lookAt(t),Au.updateMatrix(),this.applyMatrix4(Au.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(to).negate(),this.translate(to.x,to.y,to.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ee(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new zi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Yn.setFromBufferAttribute(r),this.morphTargetsRelative?(cn.addVectors(this.boundingBox.min,Yn.min),this.boundingBox.expandByPoint(cn),cn.addVectors(this.boundingBox.max,Yn.max),this.boundingBox.expandByPoint(cn)):(this.boundingBox.expandByPoint(Yn.min),this.boundingBox.expandByPoint(Yn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new hr);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(t){let n=this.boundingSphere.center;if(Yn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];la.setFromBufferAttribute(a),this.morphTargetsRelative?(cn.addVectors(Yn.min,la.min),Yn.expandByPoint(cn),cn.addVectors(Yn.max,la.max),Yn.expandByPoint(cn)):(Yn.expandByPoint(la.min),Yn.expandByPoint(la.max))}Yn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)cn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(cn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)cn.fromBufferAttribute(a,c),l&&(to.fromBufferAttribute(t,c),cn.add(to)),s=Math.max(s,n.distanceToSquared(cn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new bn(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let S=0;S<n.count;S++)a[S]=new B,l[S]=new B;let c=new B,h=new B,u=new B,d=new Mt,f=new Mt,m=new Mt,y=new B,p=new B;function g(S,v,b){c.fromBufferAttribute(n,S),h.fromBufferAttribute(n,v),u.fromBufferAttribute(n,b),d.fromBufferAttribute(r,S),f.fromBufferAttribute(r,v),m.fromBufferAttribute(r,b),h.sub(c),u.sub(c),f.sub(d),m.sub(d);let T=1/(f.x*m.y-m.x*f.y);isFinite(T)&&(y.copy(h).multiplyScalar(m.y).addScaledVector(u,-f.y).multiplyScalar(T),p.copy(u).multiplyScalar(f.x).addScaledVector(h,-m.x).multiplyScalar(T),a[S].add(y),a[v].add(y),a[b].add(y),l[S].add(p),l[v].add(p),l[b].add(p))}let x=this.groups;x.length===0&&(x=[{start:0,count:t.count}]);for(let S=0,v=x.length;S<v;++S){let b=x[S],T=b.start,R=b.count;for(let L=T,z=T+R;L<z;L+=3)g(t.getX(L+0),t.getX(L+1),t.getX(L+2))}let w=new B,M=new B,A=new B,E=new B;function _(S){A.fromBufferAttribute(s,S),E.copy(A);let v=a[S];w.copy(v),w.sub(A.multiplyScalar(A.dot(v))).normalize(),M.crossVectors(E,v);let T=M.dot(l[S])<0?-1:1;o.setXYZW(S,w.x,w.y,w.z,T)}for(let S=0,v=x.length;S<v;++S){let b=x[S],T=b.start,R=b.count;for(let L=T,z=T+R;L<z;L+=3)_(t.getX(L+0)),_(t.getX(L+1)),_(t.getX(L+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new bn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new B,r=new B,o=new B,a=new B,l=new B,c=new B,h=new B,u=new B;if(t)for(let d=0,f=t.count;d<f;d+=3){let m=t.getX(d+0),y=t.getX(d+1),p=t.getX(d+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,y),o.fromBufferAttribute(e,p),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,m),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,p),a.add(h),l.add(h),c.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)cn.fromBufferAttribute(t,e),cn.normalize(),t.setXYZ(e,cn.x,cn.y,cn.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),f=0,m=0;for(let y=0,p=l.length;y<p;y++){a.isInterleavedBufferAttribute?f=l[y]*a.data.stride+a.offset:f=l[y]*h;for(let g=0;g<h;g++)d[m++]=c[f++]}return new bn(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},ip=new Ie,nr=new go,Il=new hr,sp=new B,Pl=new B,Ll=new B,Dl=new B,Cu=new B,Ul=new B,rp=new B,Nl=new B,De=class extends un{constructor(t=new me,e=new $e){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Ul.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(Cu.fromBufferAttribute(u,t),o?Ul.addScaledVector(Cu,h):Ul.addScaledVector(Cu.sub(e),h))}e.add(Ul)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Il.copy(n.boundingSphere),Il.applyMatrix4(r),nr.copy(t.ray).recast(t.near),!(Il.containsPoint(nr.origin)===!1&&(nr.intersectSphere(Il,sp)===null||nr.origin.distanceToSquared(sp)>(t.far-t.near)**2))&&(ip.copy(r).invert(),nr.copy(t.ray).applyMatrix4(ip),!(n.boundingBox!==null&&nr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,nr)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,y=d.length;m<y;m++){let p=d[m],g=o[p.materialIndex],x=Math.max(p.start,f.start),w=Math.min(a.count,Math.min(p.start+p.count,f.start+f.count));for(let M=x,A=w;M<A;M+=3){let E=a.getX(M),_=a.getX(M+1),S=a.getX(M+2);s=Fl(this,g,t,n,c,h,u,E,_,S),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let m=Math.max(0,f.start),y=Math.min(a.count,f.start+f.count);for(let p=m,g=y;p<g;p+=3){let x=a.getX(p),w=a.getX(p+1),M=a.getX(p+2);s=Fl(this,o,t,n,c,h,u,x,w,M),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,y=d.length;m<y;m++){let p=d[m],g=o[p.materialIndex],x=Math.max(p.start,f.start),w=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let M=x,A=w;M<A;M+=3){let E=M,_=M+1,S=M+2;s=Fl(this,g,t,n,c,h,u,E,_,S),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let m=Math.max(0,f.start),y=Math.min(l.count,f.start+f.count);for(let p=m,g=y;p<g;p+=3){let x=p,w=p+1,M=p+2;s=Fl(this,o,t,n,c,h,u,x,w,M),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function Eg(i,t,e,n,s,r,o,a){let l;if(t.side===je?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===ls,a),l===null)return null;Nl.copy(a),Nl.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Nl);return c<e.near||c>e.far?null:{distance:c,point:Nl.clone(),object:i}}function Fl(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,Pl),i.getVertexPosition(l,Ll),i.getVertexPosition(c,Dl);let h=Eg(i,t,e,n,Pl,Ll,Dl,rp);if(h){let u=new B;os.getBarycoord(rp,Pl,Ll,Dl,u),s&&(h.uv=os.getInterpolatedAttribute(s,a,l,c,u,new Mt)),r&&(h.uv1=os.getInterpolatedAttribute(r,a,l,c,u,new Mt)),o&&(h.normal=os.getInterpolatedAttribute(o,a,l,c,u,new B),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new B,materialIndex:0};os.getNormal(Pl,Ll,Dl,d.normal),h.face=d,h.barycoord=u}return h}var Je=class i extends me{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,f=0;m("z","y","x",-1,-1,n,e,t,o,r,0),m("z","y","x",1,-1,n,e,-t,o,r,1),m("x","z","y",1,1,t,n,e,s,o,2),m("x","z","y",1,-1,t,n,-e,s,o,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ee(c,3)),this.setAttribute("normal",new ee(h,3)),this.setAttribute("uv",new ee(u,2));function m(y,p,g,x,w,M,A,E,_,S,v){let b=M/_,T=A/S,R=M/2,L=A/2,z=E/2,H=_+1,N=S+1,G=0,V=0,X=new B;for(let F=0;F<N;F++){let U=F*T-L;for(let O=0;O<H;O++){let et=O*b-R;X[y]=et*x,X[p]=U*w,X[g]=z,c.push(X.x,X.y,X.z),X[y]=0,X[p]=0,X[g]=E>0?1:-1,h.push(X.x,X.y,X.z),u.push(O/_),u.push(1-F/S),G+=1}}for(let F=0;F<S;F++)for(let U=0;U<_;U++){let O=d+U+H*F,et=d+U+H*(F+1),lt=d+(U+1)+H*(F+1),ht=d+(U+1)+H*F;l.push(O,et,ht),l.push(et,lt,ht),V+=6}a.addGroup(f,V,v),f+=V,d+=G}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function _r(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Tn(i){let t={};for(let e=0;e<i.length;e++){let n=_r(i[e]);for(let s in n)t[s]=n[s]}return t}function Ag(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function pf(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Re.workingColorSpace}var u0={clone:_r,merge:Tn},Cg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Rg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Oe=class extends Vi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Cg,this.fragmentShader=Rg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=_r(t.uniforms),this.uniformsGroups=Ag(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},ur=class extends un{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ie,this.projectionMatrix=new Ie,this.projectionMatrixInverse=new Ie,this.coordinateSystem=wi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ps=new B,op=new Mt,ap=new Mt,Xe=class extends ur{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=fo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ao*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return fo*2*Math.atan(Math.tan(ao*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ps.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ps.x,Ps.y).multiplyScalar(-t/Ps.z),Ps.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ps.x,Ps.y).multiplyScalar(-t/Ps.z)}getViewSize(t,e){return this.getViewBounds(t,op,ap),e.subVectors(ap,op)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ao*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},eo=-90,no=1,ec=class extends un{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Xe(eo,no,t,e);s.layers=this.layers,this.add(s);let r=new Xe(eo,no,t,e);r.layers=this.layers,this.add(r);let o=new Xe(eo,no,t,e);o.layers=this.layers,this.add(o);let a=new Xe(eo,no,t,e);a.layers=this.layers,this.add(a);let l=new Xe(eo,no,t,e);l.layers=this.layers,this.add(l);let c=new Xe(eo,no,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===wi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===va)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let y=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=y,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Sa=class extends Vn{constructor(t=[],e=xr,n,s,r,o,a,l,c,h){super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},nc=class extends Bi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Sa(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Je(5,5,5),r=new Oe({name:"CubemapFromEquirect",uniforms:_r(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:je,blending:ds});r.uniforms.tEquirect.value=e;let o=new De(s,r),a=e.minFilter;return e.minFilter===Fs&&(e.minFilter=Si),new ec(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Ee=class extends un{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ig={type:"move"},xo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ee,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ee,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ee,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let y of t.hand.values()){let p=e.getJointPose(y,n),g=this._getHandJoint(c,y);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,m=.005;c.inputState.pinching&&d>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Ig)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ee;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}};var hs=class extends un{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Zn,this.environmentIntensity=1,this.environmentRotation=new Zn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},ic=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=jl,this.updateRanges=[],this.version=0,this.uuid=Oi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Oi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Oi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Pn=new B,Ta=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Pn.fromBufferAttribute(this,e),Pn.applyMatrix4(t),this.setXYZ(e,Pn.x,Pn.y,Pn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Pn.fromBufferAttribute(this,e),Pn.applyNormalMatrix(t),this.setXYZ(e,Pn.x,Pn.y,Pn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Pn.fromBufferAttribute(this,e),Pn.transformDirection(t),this.setXYZ(e,Pn.x,Pn.y,Pn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Mi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Fe(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=Fe(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Fe(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Fe(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Fe(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Mi(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Mi(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Mi(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Mi(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Fe(e,this.array),n=Fe(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Fe(e,this.array),n=Fe(n,this.array),s=Fe(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Fe(e,this.array),n=Fe(n,this.array),s=Fe(s,this.array),r=Fe(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new bn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},vo=class extends Vi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ce(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},io,ca=new B,so=new B,ro=new B,oo=new Mt,ha=new Mt,f0=new Ie,kl=new B,ua=new B,Ol=new B,lp=new Mt,Ru=new Mt,cp=new Mt,Ea=class extends un{constructor(t=new vo){if(super(),this.isSprite=!0,this.type="Sprite",io===void 0){io=new me;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new ic(e,5);io.setIndex([0,1,2,0,2,3]),io.setAttribute("position",new Ta(n,3,0,!1)),io.setAttribute("uv",new Ta(n,2,3,!1))}this.geometry=io,this.material=t,this.center=new Mt(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),so.setFromMatrixScale(this.matrixWorld),f0.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),ro.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&so.multiplyScalar(-ro.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;Bl(kl.set(-.5,-.5,0),ro,o,so,s,r),Bl(ua.set(.5,-.5,0),ro,o,so,s,r),Bl(Ol.set(.5,.5,0),ro,o,so,s,r),lp.set(0,0),Ru.set(1,0),cp.set(1,1);let a=t.ray.intersectTriangle(kl,ua,Ol,!1,ca);if(a===null&&(Bl(ua.set(-.5,.5,0),ro,o,so,s,r),Ru.set(0,1),a=t.ray.intersectTriangle(kl,Ol,ua,!1,ca),a===null))return;let l=t.ray.origin.distanceTo(ca);l<t.near||l>t.far||e.push({distance:l,point:ca.clone(),uv:os.getInterpolation(ca,kl,ua,Ol,lp,Ru,cp,new Mt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function Bl(i,t,e,n,s,r){oo.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(ha.x=r*oo.x-s*oo.y,ha.y=s*oo.x+r*oo.y):ha.copy(oo),i.copy(t),i.x+=ha.x,i.y+=ha.y,i.applyMatrix4(f0)}var Iu=new B,Pg=new B,Lg=new de,oi=class{constructor(t=new B(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Iu.subVectors(n,e).cross(Pg.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Iu),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Lg.getNormalMatrix(t),s=this.coplanarPoint(Iu).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},ir=new hr,Dg=new Mt(.5,.5),zl=new B,_o=class{constructor(t=new oi,e=new oi,n=new oi,s=new oi,r=new oi,o=new oi){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=wi,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],m=r[8],y=r[9],p=r[10],g=r[11],x=r[12],w=r[13],M=r[14],A=r[15];if(s[0].setComponents(c-o,f-h,g-m,A-x).normalize(),s[1].setComponents(c+o,f+h,g+m,A+x).normalize(),s[2].setComponents(c+a,f+u,g+y,A+w).normalize(),s[3].setComponents(c-a,f-u,g-y,A-w).normalize(),n)s[4].setComponents(l,d,p,M).normalize(),s[5].setComponents(c-l,f-d,g-p,A-M).normalize();else if(s[4].setComponents(c-l,f-d,g-p,A-M).normalize(),e===wi)s[5].setComponents(c+l,f+d,g+p,A+M).normalize();else if(e===va)s[5].setComponents(l,d,p,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ir.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ir.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ir)}intersectsSprite(t){ir.center.set(0,0,0);let e=Dg.distanceTo(t.center);return ir.radius=.7071067811865476+e,ir.applyMatrix4(t.matrixWorld),this.intersectsSphere(ir)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(zl.x=s.normal.x>0?t.max.x:t.min.x,zl.y=s.normal.y>0?t.max.y:t.min.y,zl.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(zl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var sc=class extends Vi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ce(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},hp=new Ie,zu=new go,Vl=new hr,Gl=new B,fr=class extends un{constructor(t=new me,e=new sc){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Vl.copy(n.boundingSphere),Vl.applyMatrix4(s),Vl.radius+=r,t.ray.intersectsSphere(Vl)===!1)return;hp.copy(s).invert(),zu.copy(t.ray).applyMatrix4(hp);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let m=d,y=f;m<y;m++){let p=c.getX(m);Gl.fromBufferAttribute(u,p),up(Gl,p,l,s,t,e,this)}}else{let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let m=d,y=f;m<y;m++)Gl.fromBufferAttribute(u,m),up(Gl,m,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function up(i,t,e,n,s,r,o){let a=zu.distanceSqToPoint(i);if(a<e){let l=new B;zu.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Aa=class extends Vn{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ca=class extends Vn{constructor(t,e,n=ks,s,r,o,a=ai,l=ai,c,h=uo,u=1){if(h!==uo&&h!==Io)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new mo(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Ra=class extends Vn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var us=class i extends me{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new B,h=new Mt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=n+u/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ee(o,3)),this.setAttribute("normal",new ee(a,3)),this.setAttribute("uv",new ee(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Mn=class i extends me{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],m=0,y=[],p=n/2,g=0;x(),o===!1&&(t>0&&w(!0),e>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new ee(u,3)),this.setAttribute("normal",new ee(d,3)),this.setAttribute("uv",new ee(f,2));function x(){let M=new B,A=new B,E=0,_=(e-t)/n;for(let S=0;S<=r;S++){let v=[],b=S/r,T=b*(e-t)+t;for(let R=0;R<=s;R++){let L=R/s,z=L*l+a,H=Math.sin(z),N=Math.cos(z);A.x=T*H,A.y=-b*n+p,A.z=T*N,u.push(A.x,A.y,A.z),M.set(H,_,N).normalize(),d.push(M.x,M.y,M.z),f.push(L,1-b),v.push(m++)}y.push(v)}for(let S=0;S<s;S++)for(let v=0;v<r;v++){let b=y[v][S],T=y[v+1][S],R=y[v+1][S+1],L=y[v][S+1];(t>0||v!==0)&&(h.push(b,T,L),E+=3),(e>0||v!==r-1)&&(h.push(T,R,L),E+=3)}c.addGroup(g,E,0),g+=E}function w(M){let A=m,E=new Mt,_=new B,S=0,v=M===!0?t:e,b=M===!0?1:-1;for(let R=1;R<=s;R++)u.push(0,p*b,0),d.push(0,b,0),f.push(.5,.5),m++;let T=m;for(let R=0;R<=s;R++){let z=R/s*l+a,H=Math.cos(z),N=Math.sin(z);_.x=v*N,_.y=p*b,_.z=v*H,u.push(_.x,_.y,_.z),d.push(0,b,0),E.x=H*.5+.5,E.y=N*.5*b+.5,f.push(E.x,E.y),m++}for(let R=0;R<s;R++){let L=A+R,z=T+R;M===!0?h.push(z,z+1,L):h.push(z+1,z,L),S+=3}c.addGroup(g,S,M===!0?1:2),g+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ia=class i extends Mn{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},rc=class i extends me{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new ee(r,3)),this.setAttribute("normal",new ee(r.slice(),3)),this.setAttribute("uv",new ee(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(x){let w=new B,M=new B,A=new B;for(let E=0;E<e.length;E+=3)f(e[E+0],w),f(e[E+1],M),f(e[E+2],A),l(w,M,A,x)}function l(x,w,M,A){let E=A+1,_=[];for(let S=0;S<=E;S++){_[S]=[];let v=x.clone().lerp(M,S/E),b=w.clone().lerp(M,S/E),T=E-S;for(let R=0;R<=T;R++)R===0&&S===E?_[S][R]=v:_[S][R]=v.clone().lerp(b,R/T)}for(let S=0;S<E;S++)for(let v=0;v<2*(E-S)-1;v++){let b=Math.floor(v/2);v%2===0?(d(_[S][b+1]),d(_[S+1][b]),d(_[S][b])):(d(_[S][b+1]),d(_[S+1][b+1]),d(_[S+1][b]))}}function c(x){let w=new B;for(let M=0;M<r.length;M+=3)w.x=r[M+0],w.y=r[M+1],w.z=r[M+2],w.normalize().multiplyScalar(x),r[M+0]=w.x,r[M+1]=w.y,r[M+2]=w.z}function h(){let x=new B;for(let w=0;w<r.length;w+=3){x.x=r[w+0],x.y=r[w+1],x.z=r[w+2];let M=p(x)/2/Math.PI+.5,A=g(x)/Math.PI+.5;o.push(M,1-A)}m(),u()}function u(){for(let x=0;x<o.length;x+=6){let w=o[x+0],M=o[x+2],A=o[x+4],E=Math.max(w,M,A),_=Math.min(w,M,A);E>.9&&_<.1&&(w<.2&&(o[x+0]+=1),M<.2&&(o[x+2]+=1),A<.2&&(o[x+4]+=1))}}function d(x){r.push(x.x,x.y,x.z)}function f(x,w){let M=x*3;w.x=t[M+0],w.y=t[M+1],w.z=t[M+2]}function m(){let x=new B,w=new B,M=new B,A=new B,E=new Mt,_=new Mt,S=new Mt;for(let v=0,b=0;v<r.length;v+=9,b+=6){x.set(r[v+0],r[v+1],r[v+2]),w.set(r[v+3],r[v+4],r[v+5]),M.set(r[v+6],r[v+7],r[v+8]),E.set(o[b+0],o[b+1]),_.set(o[b+2],o[b+3]),S.set(o[b+4],o[b+5]),A.copy(x).add(w).add(M).divideScalar(3);let T=p(A);y(E,b+0,x,T),y(_,b+2,w,T),y(S,b+4,M,T)}}function y(x,w,M,A){A<0&&x.x===1&&(o[w]=x.x-1),M.x===0&&M.z===0&&(o[w]=A/2/Math.PI+.5)}function p(x){return Math.atan2(x.z,-x.x)}function g(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}},bo=class i extends rc{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var $n=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(o-h)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new Mt:new B);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new B,s=[],r=[],o=[],a=new B,l=new Ie;for(let f=0;f<=t;f++){let m=f/t;s[f]=this.getTangentAt(m,new B)}r[0]=new B,o[0]=new B;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(xe(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,m))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(xe(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],f*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Mo=class extends $n{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new Mt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},oc=class extends Mo{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function mf(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,f*=h,s(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Hl=new B,Pu=new mf,Lu=new mf,Du=new mf,li=class extends $n{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new B){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Hl.subVectors(s[0],s[1]).add(s[0]),c=Hl);let u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Hl.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Hl),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(u),f),y=Math.pow(u.distanceToSquared(d),f),p=Math.pow(d.distanceToSquared(h),f);y<1e-4&&(y=1),m<1e-4&&(m=y),p<1e-4&&(p=y),Pu.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,m,y,p),Lu.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,m,y,p),Du.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,m,y,p)}else this.curveType==="catmullrom"&&(Pu.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Lu.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Du.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(Pu.calc(l),Lu.calc(l),Du.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new B().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function fp(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function Ug(i,t){let e=1-i;return e*e*t}function Ng(i,t){return 2*(1-i)*i*t}function Fg(i,t){return i*i*t}function ma(i,t,e,n){return Ug(i,t)+Ng(i,e)+Fg(i,n)}function kg(i,t){let e=1-i;return e*e*e*t}function Og(i,t){let e=1-i;return 3*e*e*i*t}function Bg(i,t){return 3*(1-i)*i*i*t}function zg(i,t){return i*i*i*t}function ga(i,t,e,n,s){return kg(i,t)+Og(i,e)+Bg(i,n)+zg(i,s)}var Pa=class extends $n{constructor(t=new Mt,e=new Mt,n=new Mt,s=new Mt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Mt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ga(t,s.x,r.x,o.x,a.x),ga(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ac=class extends $n{constructor(t=new B,e=new B,n=new B,s=new B){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new B){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ga(t,s.x,r.x,o.x,a.x),ga(t,s.y,r.y,o.y,a.y),ga(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},La=class extends $n{constructor(t=new Mt,e=new Mt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Mt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Mt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},lc=class extends $n{constructor(t=new B,e=new B){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new B){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new B){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Da=class extends $n{constructor(t=new Mt,e=new Mt,n=new Mt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Mt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(ma(t,s.x,r.x,o.x),ma(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},dr=class extends $n{constructor(t=new B,e=new B,n=new B){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new B){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(ma(t,s.x,r.x,o.x),ma(t,s.y,r.y,o.y),ma(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ua=class extends $n{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Mt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(fp(a,l.x,c.x,h.x,u.x),fp(a,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Mt().fromArray(s))}return this}},cc=Object.freeze({__proto__:null,ArcCurve:oc,CatmullRomCurve3:li,CubicBezierCurve:Pa,CubicBezierCurve3:ac,EllipseCurve:Mo,LineCurve:La,LineCurve3:lc,QuadraticBezierCurve:Da,QuadraticBezierCurve3:dr,SplineCurve:Ua}),hc=class extends $n{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new cc[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new cc[s.type]().fromJSON(s))}return this}},Na=class extends hc{constructor(t){super(),this.type="Path",this.currentPoint=new Mt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new La(this.currentPoint.clone(),new Mt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Da(this.currentPoint.clone(),new Mt(t,e),new Mt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new Pa(this.currentPoint.clone(),new Mt(t,e),new Mt(n,s),new Mt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Ua(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new Mo(t,e,n,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},rn=class extends Na{constructor(t){super(t),this.uuid=Oi(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Na().fromJSON(s))}return this}};function Vg(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=d0(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=qg(i,t,r,e)),i.length>80*e){a=1/0,l=1/0;let h=-1/0,u=-1/0;for(let d=e;d<s;d+=e){let f=i[d],m=i[d+1];f<a&&(a=f),m<l&&(l=m),f>h&&(h=f),m>u&&(u=m)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return Fa(r,o,e,a,l,c,0),o}function d0(i,t,e,n,s){let r;if(s===iy(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=dp(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=dp(o/n|0,i[o],i[o+1],r);return r&&wo(r,r.next)&&(Oa(r),r=r.next),r}function pr(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(wo(e,e.next)||Ye(e.prev,e,e.next)===0)){if(Oa(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Fa(i,t,e,n,s,r,o){if(!i)return;!o&&r&&jg(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Hg(i,n,s,r):Gg(i)){t.push(l.i,i.i,c.i),Oa(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=Wg(pr(i),t),Fa(i,t,e,n,s,r,2)):o===2&&Xg(i,t,e,n,s,r):Fa(pr(i),t,e,n,s,r,1);break}}}function Gg(i){let t=i.prev,e=i,n=i.next;if(Ye(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=Math.min(s,r,o),u=Math.min(a,l,c),d=Math.max(s,r,o),f=Math.max(a,l,c),m=n.next;for(;m!==t;){if(m.x>=h&&m.x<=d&&m.y>=u&&m.y<=f&&da(s,a,r,l,o,c,m.x,m.y)&&Ye(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Hg(i,t,e,n){let s=i.prev,r=i,o=i.next;if(Ye(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,d=o.y,f=Math.min(a,l,c),m=Math.min(h,u,d),y=Math.max(a,l,c),p=Math.max(h,u,d),g=Vu(f,m,t,e,n),x=Vu(y,p,t,e,n),w=i.prevZ,M=i.nextZ;for(;w&&w.z>=g&&M&&M.z<=x;){if(w.x>=f&&w.x<=y&&w.y>=m&&w.y<=p&&w!==s&&w!==o&&da(a,h,l,u,c,d,w.x,w.y)&&Ye(w.prev,w,w.next)>=0||(w=w.prevZ,M.x>=f&&M.x<=y&&M.y>=m&&M.y<=p&&M!==s&&M!==o&&da(a,h,l,u,c,d,M.x,M.y)&&Ye(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;w&&w.z>=g;){if(w.x>=f&&w.x<=y&&w.y>=m&&w.y<=p&&w!==s&&w!==o&&da(a,h,l,u,c,d,w.x,w.y)&&Ye(w.prev,w,w.next)>=0)return!1;w=w.prevZ}for(;M&&M.z<=x;){if(M.x>=f&&M.x<=y&&M.y>=m&&M.y<=p&&M!==s&&M!==o&&da(a,h,l,u,c,d,M.x,M.y)&&Ye(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function Wg(i,t){let e=i;do{let n=e.prev,s=e.next.next;!wo(n,s)&&m0(n,e,e.next,s)&&ka(n,s)&&ka(s,n)&&(t.push(n.i,e.i,s.i),Oa(e),Oa(e.next),e=i=s),e=e.next}while(e!==i);return pr(e)}function Xg(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&ty(o,a)){let l=g0(o,a);o=pr(o,o.next),l=pr(l,l.next),Fa(o,t,e,n,s,r,0),Fa(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function qg(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=d0(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Qg(c))}s.sort(Yg);for(let r=0;r<s.length;r++)e=Zg(s[r],e);return e}function Yg(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Zg(i,t){let e=$g(i,t);if(!e)return t;let n=g0(e,i);return pr(n,n.next),pr(e,e.next)}function $g(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(wo(i,e))return e;do{if(wo(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&p0(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let u=Math.abs(s-e.y)/(n-e.x);ka(e,i)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&Jg(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function Jg(i,t){return Ye(i.prev,i,t.prev)<0&&Ye(t.next,i,i.next)<0}function jg(i,t,e,n){let s=i;do s.z===0&&(s.z=Vu(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Kg(s)}function Kg(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function Vu(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Qg(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function p0(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function da(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&p0(i,t,e,n,s,r,o,a)}function ty(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!ey(i,t)&&(ka(i,t)&&ka(t,i)&&ny(i,t)&&(Ye(i.prev,i,t.prev)||Ye(i,t.prev,t))||wo(i,t)&&Ye(i.prev,i,i.next)>0&&Ye(t.prev,t,t.next)>0)}function Ye(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function wo(i,t){return i.x===t.x&&i.y===t.y}function m0(i,t,e,n){let s=Xl(Ye(i,t,e)),r=Xl(Ye(i,t,n)),o=Xl(Ye(e,n,i)),a=Xl(Ye(e,n,t));return!!(s!==r&&o!==a||s===0&&Wl(i,e,t)||r===0&&Wl(i,n,t)||o===0&&Wl(e,i,n)||a===0&&Wl(e,t,n))}function Wl(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Xl(i){return i>0?1:i<0?-1:0}function ey(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&m0(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function ka(i,t){return Ye(i.prev,i,i.next)<0?Ye(i,t,i.next)>=0&&Ye(i,i.prev,t)>=0:Ye(i,t,i.prev)<0||Ye(i,i.next,t)<0}function ny(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function g0(i,t){let e=Gu(i.i,i.x,i.y),n=Gu(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function dp(i,t,e,n){let s=Gu(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Oa(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Gu(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function iy(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Hu=class{static triangulate(t,e,n=2){return Vg(t,e,n)}},or=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];pp(t),mp(n,t);let o=t.length;e.forEach(pp);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,mp(n,e[l]);let a=Hu.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function pp(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function mp(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var wn=class i extends me{constructor(t=new rn([new Mt(.5,.5),new Mt(-.5,.5),new Mt(-.5,-.5),new Mt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new ee(s,3)),this.setAttribute("uv",new ee(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:f-.1,y=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,x=e.UVGenerator!==void 0?e.UVGenerator:sy,w,M=!1,A,E,_,S;g&&(w=g.getSpacedPoints(h),M=!0,d=!1,A=g.computeFrenetFrames(h,!1),E=new B,_=new B,S=new B),d||(p=0,f=0,m=0,y=0);let v=a.extractPoints(c),b=v.shape,T=v.holes;if(!or.isClockWise(b)){b=b.reverse();for(let $=0,ot=T.length;$<ot;$++){let nt=T[$];or.isClockWise(nt)&&(T[$]=nt.reverse())}}function L($){let nt=10000000000000001e-36,tt=$[0];for(let pt=1;pt<=$.length;pt++){let vt=pt%$.length,wt=$[vt],jt=wt.x-tt.x,Nt=wt.y-tt.y,D=jt*jt+Nt*Nt,C=Math.max(Math.abs(wt.x),Math.abs(wt.y),Math.abs(tt.x),Math.abs(tt.y)),q=nt*C*C;if(D<=q){$.splice(vt,1),pt--;continue}tt=wt}}L(b),T.forEach(L);let z=T.length,H=b;for(let $=0;$<z;$++){let ot=T[$];b=b.concat(ot)}function N($,ot,nt){return ot||console.error("THREE.ExtrudeGeometry: vec does not exist"),$.clone().addScaledVector(ot,nt)}let G=b.length;function V($,ot,nt){let tt,pt,vt,wt=$.x-ot.x,jt=$.y-ot.y,Nt=nt.x-$.x,D=nt.y-$.y,C=wt*wt+jt*jt,q=wt*D-jt*Nt;if(Math.abs(q)>Number.EPSILON){let it=Math.sqrt(C),yt=Math.sqrt(Nt*Nt+D*D),st=ot.x-jt/it,Ft=ot.y+wt/it,bt=nt.x-D/yt,kt=nt.y+Nt/yt,at=((bt-st)*D-(kt-Ft)*Nt)/(wt*D-jt*Nt);tt=st+wt*at-$.x,pt=Ft+jt*at-$.y;let rt=tt*tt+pt*pt;if(rt<=2)return new Mt(tt,pt);vt=Math.sqrt(rt/2)}else{let it=!1;wt>Number.EPSILON?Nt>Number.EPSILON&&(it=!0):wt<-Number.EPSILON?Nt<-Number.EPSILON&&(it=!0):Math.sign(jt)===Math.sign(D)&&(it=!0),it?(tt=-jt,pt=wt,vt=Math.sqrt(C)):(tt=wt,pt=jt,vt=Math.sqrt(C/2))}return new Mt(tt/vt,pt/vt)}let X=[];for(let $=0,ot=H.length,nt=ot-1,tt=$+1;$<ot;$++,nt++,tt++)nt===ot&&(nt=0),tt===ot&&(tt=0),X[$]=V(H[$],H[nt],H[tt]);let F=[],U,O=X.concat();for(let $=0,ot=z;$<ot;$++){let nt=T[$];U=[];for(let tt=0,pt=nt.length,vt=pt-1,wt=tt+1;tt<pt;tt++,vt++,wt++)vt===pt&&(vt=0),wt===pt&&(wt=0),U[tt]=V(nt[tt],nt[vt],nt[wt]);F.push(U),O=O.concat(U)}let et;if(p===0)et=or.triangulateShape(H,T);else{let $=[],ot=[];for(let nt=0;nt<p;nt++){let tt=nt/p,pt=f*Math.cos(tt*Math.PI/2),vt=m*Math.sin(tt*Math.PI/2)+y;for(let wt=0,jt=H.length;wt<jt;wt++){let Nt=N(H[wt],X[wt],vt);At(Nt.x,Nt.y,-pt),tt===0&&$.push(Nt)}for(let wt=0,jt=z;wt<jt;wt++){let Nt=T[wt];U=F[wt];let D=[];for(let C=0,q=Nt.length;C<q;C++){let it=N(Nt[C],U[C],vt);At(it.x,it.y,-pt),tt===0&&D.push(it)}tt===0&&ot.push(D)}}et=or.triangulateShape($,ot)}let lt=et.length,ht=m+y;for(let $=0;$<G;$++){let ot=d?N(b[$],O[$],ht):b[$];M?(_.copy(A.normals[0]).multiplyScalar(ot.x),E.copy(A.binormals[0]).multiplyScalar(ot.y),S.copy(w[0]).add(_).add(E),At(S.x,S.y,S.z)):At(ot.x,ot.y,0)}for(let $=1;$<=h;$++)for(let ot=0;ot<G;ot++){let nt=d?N(b[ot],O[ot],ht):b[ot];M?(_.copy(A.normals[$]).multiplyScalar(nt.x),E.copy(A.binormals[$]).multiplyScalar(nt.y),S.copy(w[$]).add(_).add(E),At(S.x,S.y,S.z)):At(nt.x,nt.y,u/h*$)}for(let $=p-1;$>=0;$--){let ot=$/p,nt=f*Math.cos(ot*Math.PI/2),tt=m*Math.sin(ot*Math.PI/2)+y;for(let pt=0,vt=H.length;pt<vt;pt++){let wt=N(H[pt],X[pt],tt);At(wt.x,wt.y,u+nt)}for(let pt=0,vt=T.length;pt<vt;pt++){let wt=T[pt];U=F[pt];for(let jt=0,Nt=wt.length;jt<Nt;jt++){let D=N(wt[jt],U[jt],tt);M?At(D.x,D.y+w[h-1].y,w[h-1].x+nt):At(D.x,D.y,u+nt)}}}Y(),Z();function Y(){let $=s.length/3;if(d){let ot=0,nt=G*ot;for(let tt=0;tt<lt;tt++){let pt=et[tt];Lt(pt[2]+nt,pt[1]+nt,pt[0]+nt)}ot=h+p*2,nt=G*ot;for(let tt=0;tt<lt;tt++){let pt=et[tt];Lt(pt[0]+nt,pt[1]+nt,pt[2]+nt)}}else{for(let ot=0;ot<lt;ot++){let nt=et[ot];Lt(nt[2],nt[1],nt[0])}for(let ot=0;ot<lt;ot++){let nt=et[ot];Lt(nt[0]+G*h,nt[1]+G*h,nt[2]+G*h)}}n.addGroup($,s.length/3-$,0)}function Z(){let $=s.length/3,ot=0;gt(H,ot),ot+=H.length;for(let nt=0,tt=T.length;nt<tt;nt++){let pt=T[nt];gt(pt,ot),ot+=pt.length}n.addGroup($,s.length/3-$,1)}function gt($,ot){let nt=$.length;for(;--nt>=0;){let tt=nt,pt=nt-1;pt<0&&(pt=$.length-1);for(let vt=0,wt=h+p*2;vt<wt;vt++){let jt=G*vt,Nt=G*(vt+1),D=ot+tt+jt,C=ot+pt+jt,q=ot+pt+Nt,it=ot+tt+Nt;Dt(D,C,q,it)}}}function At($,ot,nt){l.push($),l.push(ot),l.push(nt)}function Lt($,ot,nt){Tt($),Tt(ot),Tt(nt);let tt=s.length/3,pt=x.generateTopUV(n,s,tt-3,tt-2,tt-1);P(pt[0]),P(pt[1]),P(pt[2])}function Dt($,ot,nt,tt){Tt($),Tt(ot),Tt(tt),Tt(ot),Tt(nt),Tt(tt);let pt=s.length/3,vt=x.generateSideWallUV(n,s,pt-6,pt-3,pt-2,pt-1);P(vt[0]),P(vt[1]),P(vt[3]),P(vt[1]),P(vt[2]),P(vt[3])}function Tt($){s.push(l[$*3+0]),s.push(l[$*3+1]),s.push(l[$*3+2])}function P($){r.push($.x),r.push($.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return ry(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new cc[s.type]().fromJSON(s)),new i(n,t.options)}},sy={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new Mt(r,o),new Mt(a,l),new Mt(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],d=t[s*3],f=t[s*3+1],m=t[s*3+2],y=t[r*3],p=t[r*3+1],g=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new Mt(o,1-l),new Mt(c,1-u),new Mt(d,1-m),new Mt(y,1-g)]:[new Mt(a,1-l),new Mt(h,1-u),new Mt(f,1-m),new Mt(p,1-g)]}};function ry(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Gi=class i extends me{constructor(t=[new Mt(0,-.5),new Mt(.5,0),new Mt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=xe(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,u=new B,d=new Mt,f=new B,m=new B,y=new B,p=0,g=0;for(let x=0;x<=t.length-1;x++)switch(x){case 0:p=t[x+1].x-t[x].x,g=t[x+1].y-t[x].y,f.x=g*1,f.y=-p,f.z=g*0,y.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:l.push(y.x,y.y,y.z);break;default:p=t[x+1].x-t[x].x,g=t[x+1].y-t[x].y,f.x=g*1,f.y=-p,f.z=g*0,m.copy(f),f.x+=y.x,f.y+=y.y,f.z+=y.z,f.normalize(),l.push(f.x,f.y,f.z),y.copy(m)}for(let x=0;x<=e;x++){let w=n+x*h*s,M=Math.sin(w),A=Math.cos(w);for(let E=0;E<=t.length-1;E++){u.x=t[E].x*M,u.y=t[E].y,u.z=t[E].x*A,o.push(u.x,u.y,u.z),d.x=x/e,d.y=E/(t.length-1),a.push(d.x,d.y);let _=l[3*E+0]*M,S=l[3*E+1],v=l[3*E+0]*A;c.push(_,S,v)}}for(let x=0;x<e;x++)for(let w=0;w<t.length-1;w++){let M=w+x*t.length,A=M,E=M+t.length,_=M+t.length+1,S=M+1;r.push(A,E,S),r.push(_,S,E)}this.setIndex(r),this.setAttribute("position",new ee(o,3)),this.setAttribute("uv",new ee(a,2)),this.setAttribute("normal",new ee(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var Dn=class i extends me{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=t/a,d=e/l,f=[],m=[],y=[],p=[];for(let g=0;g<h;g++){let x=g*d-o;for(let w=0;w<c;w++){let M=w*u-r;m.push(M,-x,0),y.push(0,0,1),p.push(w/a),p.push(1-g/l)}}for(let g=0;g<l;g++)for(let x=0;x<a;x++){let w=x+c*g,M=x+c*(g+1),A=x+1+c*(g+1),E=x+1+c*g;f.push(w,M,E),f.push(M,A,E)}this.setIndex(f),this.setAttribute("position",new ee(m,3)),this.setAttribute("normal",new ee(y,3)),this.setAttribute("uv",new ee(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Ba=class i extends me{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],h=[],u=t,d=(e-t)/s,f=new B,m=new Mt;for(let y=0;y<=s;y++){for(let p=0;p<=n;p++){let g=r+p/n*o;f.x=u*Math.cos(g),f.y=u*Math.sin(g),l.push(f.x,f.y,f.z),c.push(0,0,1),m.x=(f.x/e+1)/2,m.y=(f.y/e+1)/2,h.push(m.x,m.y)}u+=d}for(let y=0;y<s;y++){let p=y*(n+1);for(let g=0;g<n;g++){let x=g+p,w=x,M=x+n+1,A=x+n+2,E=x+1;a.push(w,M,E),a.push(M,A,E)}}this.setIndex(a),this.setAttribute("position",new ee(l,3)),this.setAttribute("normal",new ee(c,3)),this.setAttribute("uv",new ee(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Ge=class i extends me{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new B,d=new B,f=[],m=[],y=[],p=[];for(let g=0;g<=n;g++){let x=[],w=g/n,M=0;g===0&&o===0?M=.5/e:g===n&&l===Math.PI&&(M=-.5/e);for(let A=0;A<=e;A++){let E=A/e;u.x=-t*Math.cos(s+E*r)*Math.sin(o+w*a),u.y=t*Math.cos(o+w*a),u.z=t*Math.sin(s+E*r)*Math.sin(o+w*a),m.push(u.x,u.y,u.z),d.copy(u).normalize(),y.push(d.x,d.y,d.z),p.push(E+M,1-w),x.push(c++)}h.push(x)}for(let g=0;g<n;g++)for(let x=0;x<e;x++){let w=h[g][x+1],M=h[g][x],A=h[g+1][x],E=h[g+1][x+1];(g!==0||o>0)&&f.push(w,M,E),(g!==n-1||l<Math.PI)&&f.push(M,A,E)}this.setIndex(f),this.setAttribute("position",new ee(m,3)),this.setAttribute("normal",new ee(y,3)),this.setAttribute("uv",new ee(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Jn=class i extends me{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],l=[],c=[],h=new B,u=new B,d=new B;for(let f=0;f<=n;f++)for(let m=0;m<=s;m++){let y=m/s*r,p=f/n*Math.PI*2;u.x=(t+e*Math.cos(p))*Math.cos(y),u.y=(t+e*Math.cos(p))*Math.sin(y),u.z=e*Math.sin(p),a.push(u.x,u.y,u.z),h.x=t*Math.cos(y),h.y=t*Math.sin(y),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(m/s),c.push(f/n)}for(let f=1;f<=n;f++)for(let m=1;m<=s;m++){let y=(s+1)*f+m-1,p=(s+1)*(f-1)+m-1,g=(s+1)*(f-1)+m,x=(s+1)*f+m;o.push(y,p,x),o.push(p,g,x)}this.setIndex(o),this.setAttribute("position",new ee(a,3)),this.setAttribute("normal",new ee(l,3)),this.setAttribute("uv",new ee(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var fs=class i extends me{constructor(t=new dr(new B(-1,-1,0),new B(-1,1,0),new B(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new B,l=new B,c=new Mt,h=new B,u=[],d=[],f=[],m=[];y(),this.setIndex(m),this.setAttribute("position",new ee(u,3)),this.setAttribute("normal",new ee(d,3)),this.setAttribute("uv",new ee(f,2));function y(){for(let w=0;w<e;w++)p(w);p(r===!1?e:0),x(),g()}function p(w){h=t.getPointAt(w/e,h);let M=o.normals[w],A=o.binormals[w];for(let E=0;E<=s;E++){let _=E/s*Math.PI*2,S=Math.sin(_),v=-Math.cos(_);l.x=v*M.x+S*A.x,l.y=v*M.y+S*A.y,l.z=v*M.z+S*A.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function g(){for(let w=1;w<=e;w++)for(let M=1;M<=s;M++){let A=(s+1)*(w-1)+(M-1),E=(s+1)*w+(M-1),_=(s+1)*w+M,S=(s+1)*(w-1)+M;m.push(A,E,S),m.push(E,_,S)}}function x(){for(let w=0;w<=e;w++)for(let M=0;M<=s;M++)c.x=w/e,c.y=M/s,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new cc[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var mn=class extends Vi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ce(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ce(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=cf,this.normalScale=new Mt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var uc=class extends Vi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Kp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},fc=class extends Vi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ql(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function oy(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var mr=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},dc=class extends mr{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Fu,endingEnd:Fu}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case ku:r=t,a=2*e-n;break;case Ou:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case ku:o=t,l=2*n-e;break;case Ou:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,m=(n-e)/(s-e),y=m*m,p=y*m,g=-d*p+2*d*y-d*m,x=(1+d)*p+(-1.5-2*d)*y+(-.5+d)*m+1,w=(-1-f)*p+(1.5+f)*y+.5*m,M=f*p-f*y;for(let A=0;A!==a;++A)r[A]=g*o[h+A]+x*o[c+A]+w*o[l+A]+M*o[u+A];return r}},pc=class extends mr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),u=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[l+d]*h;return r}},mc=class extends mr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},jn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ql(e,this.TimeBufferType),this.values=ql(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ql(t.times,Array),values:ql(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new mc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new pc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new dc(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case ya:e=this.InterpolantFactoryMethodDiscrete;break;case Jl:e=this.InterpolantFactoryMethodLinear;break;case Yl:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ya;case this.InterpolantFactoryMethodLinear:return Jl;case this.InterpolantFactoryMethodSmooth:return Yl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&oy(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Yl,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let u=a*n,d=u-n,f=u+n;for(let m=0;m!==n;++m){let y=e[u+m];if(y!==e[d+m]||y!==e[f+m]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*n,d=o*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};jn.prototype.ValueTypeName="";jn.prototype.TimeBufferType=Float32Array;jn.prototype.ValueBufferType=Float32Array;jn.prototype.DefaultInterpolation=Jl;var Us=class extends jn{constructor(t,e,n){super(t,e,n)}};Us.prototype.ValueTypeName="bool";Us.prototype.ValueBufferType=Array;Us.prototype.DefaultInterpolation=ya;Us.prototype.InterpolantFactoryMethodLinear=void 0;Us.prototype.InterpolantFactoryMethodSmooth=void 0;var gc=class extends jn{constructor(t,e,n,s){super(t,e,n,s)}};gc.prototype.ValueTypeName="color";var yc=class extends jn{constructor(t,e,n,s){super(t,e,n,s)}};yc.prototype.ValueTypeName="number";var xc=class extends mr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)hn.slerpFlat(r,0,o,c-a,o,c,l);return r}},za=class extends jn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new xc(this.times,this.values,this.getValueSize(),t)}};za.prototype.ValueTypeName="quaternion";za.prototype.InterpolantFactoryMethodSmooth=void 0;var Ns=class extends jn{constructor(t,e,n){super(t,e,n)}};Ns.prototype.ValueTypeName="string";Ns.prototype.ValueBufferType=Array;Ns.prototype.DefaultInterpolation=ya;Ns.prototype.InterpolantFactoryMethodLinear=void 0;Ns.prototype.InterpolantFactoryMethodSmooth=void 0;var vc=class extends jn{constructor(t,e,n,s){super(t,e,n,s)}};vc.prototype.ValueTypeName="vector";var _c=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],m=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},y0=new _c,bc=class{constructor(t){this.manager=t!==void 0?t:y0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};bc.DEFAULT_MATERIAL_NAME="__DEFAULT";var So=class extends un{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ce(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Va=class extends So{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(un.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ce(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Uu=new Ie,gp=new B,yp=new B,Mc=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Mt(512,512),this.mapType=Ti,this.map=null,this.mapPass=null,this.matrix=new Ie,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new _o,this._frameExtents=new Mt(1,1),this._viewportCount=1,this._viewports=[new Te(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;gp.setFromMatrixPosition(t.matrixWorld),e.position.copy(gp),yp.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(yp),e.updateMatrixWorld(),Uu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Uu,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Uu)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var xp=new Ie,fa=new B,Nu=new B,Wu=class extends Mc{constructor(){super(new Xe(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Mt(4,2),this._viewportCount=6,this._viewports=[new Te(2,1,1,1),new Te(0,1,1,1),new Te(3,1,1,1),new Te(1,1,1,1),new Te(3,0,1,1),new Te(1,0,1,1)],this._cubeDirections=[new B(1,0,0),new B(-1,0,0),new B(0,0,1),new B(0,0,-1),new B(0,1,0),new B(0,-1,0)],this._cubeUps=[new B(0,1,0),new B(0,1,0),new B(0,1,0),new B(0,1,0),new B(0,0,1),new B(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),fa.setFromMatrixPosition(t.matrixWorld),n.position.copy(fa),Nu.copy(n.position),Nu.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Nu),n.updateMatrixWorld(),s.makeTranslation(-fa.x,-fa.y,-fa.z),xp.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(xp,n.coordinateSystem,n.reversedDepth)}},To=class extends So{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Wu}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},Ga=class extends ur{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Xu=class extends Mc{constructor(){super(new Ga(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},gr=class extends So{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(un.DEFAULT_UP),this.updateMatrix(),this.target=new un,this.shadow=new Xu}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var vp=new Ie,_p=new Ie,sr=new Ie,Ha=class{constructor(){this.type="StereoCamera",this.aspect=1,this.eyeSep=.064,this.cameraL=new Xe,this.cameraL.layers.enable(1),this.cameraL.matrixAutoUpdate=!1,this.cameraR=new Xe,this.cameraR.layers.enable(2),this.cameraR.matrixAutoUpdate=!1,this._cache={focus:null,fov:null,aspect:null,near:null,far:null,zoom:null,eyeSep:null}}update(t){let e=this._cache;if(e.focus!==t.focus||e.fov!==t.fov||e.aspect!==t.aspect*this.aspect||e.near!==t.near||e.far!==t.far||e.zoom!==t.zoom||e.eyeSep!==this.eyeSep){e.focus=t.focus,e.fov=t.fov,e.aspect=t.aspect*this.aspect,e.near=t.near,e.far=t.far,e.zoom=t.zoom,e.eyeSep=this.eyeSep,sr.copy(t.projectionMatrix);let s=e.eyeSep/2,r=s*e.near/e.focus,o=e.near*Math.tan(ao*e.fov*.5)/e.zoom,a,l;_p.elements[12]=-s,vp.elements[12]=s,a=-o*e.aspect+r,l=o*e.aspect+r,sr.elements[0]=2*e.near/(l-a),sr.elements[8]=(l+a)/(l-a),this.cameraL.projectionMatrix.copy(sr),a=-o*e.aspect-r,l=o*e.aspect-r,sr.elements[0]=2*e.near/(l-a),sr.elements[8]=(l+a)/(l-a),this.cameraR.projectionMatrix.copy(sr)}this.cameraL.matrixWorld.copy(t.matrixWorld).multiply(_p),this.cameraR.matrixWorld.copy(t.matrixWorld).multiply(vp)}},wc=class extends Xe{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var gf="\\[\\]\\.:\\/",ay=new RegExp("["+gf+"]","g"),yf="[^"+gf+"]",ly="[^"+gf.replace("\\.","")+"]",cy=/((?:WC+[\/:])*)/.source.replace("WC",yf),hy=/(WCOD+)?/.source.replace("WCOD",ly),uy=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",yf),fy=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",yf),dy=new RegExp("^"+cy+hy+uy+fy+"$"),py=["material","materials","bones","map"],qu=class{constructor(t,e,n){let s=n||Ve.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ve=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(ay,"")}static parseTrackName(t){let e=dy.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);py.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ve.Composite=qu;Ve.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ve.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ve.prototype.GetterByBindingType=[Ve.prototype._getValue_direct,Ve.prototype._getValue_array,Ve.prototype._getValue_arrayElement,Ve.prototype._getValue_toArray];Ve.prototype.SetterByBindingTypeAndVersioning=[[Ve.prototype._setValue_direct,Ve.prototype._setValue_direct_setNeedsUpdate,Ve.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ve.prototype._setValue_array,Ve.prototype._setValue_array_setNeedsUpdate,Ve.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ve.prototype._setValue_arrayElement,Ve.prototype._setValue_arrayElement_setNeedsUpdate,Ve.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ve.prototype._setValue_fromArray,Ve.prototype._setValue_fromArray_setNeedsUpdate,Ve.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var sw=new Float32Array(1);var bp=new Ie,Wa=class{constructor(t,e,n=0,s=1/0){this.ray=new go(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new yo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return bp.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(bp),this}intersectObject(t,e=!0,n=[]){return Yu(t,this,n,e),n.sort(Mp),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Yu(t[s],this,n,e);return n.sort(Mp),n}};function Mp(i,t){return i.distance-t.distance}function Yu(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)Yu(r[o],t,e,!0)}}function xf(i,t,e,n){let s=my(n);switch(e){case rf:return i*t;case af:return i*t/s.components*s.byteLength;case Oc:return i*t/s.components*s.byteLength;case lf:return i*t*2/s.components*s.byteLength;case Bc:return i*t*2/s.components*s.byteLength;case of:return i*t*3/s.components*s.byteLength;case ci:return i*t*4/s.components*s.byteLength;case zc:return i*t*4/s.components*s.byteLength;case Ya:case Za:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case $a:case Ja:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Gc:case Wc:return Math.max(i,16)*Math.max(t,8)/4;case Vc:case Hc:return Math.max(i,8)*Math.max(t,8)/2;case Xc:case qc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Yc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Zc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case $c:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Jc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case jc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Kc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Qc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case th:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case eh:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case nh:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case ih:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case sh:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case rh:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case oh:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case ah:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case lh:case ch:case hh:return Math.ceil(i/4)*Math.ceil(t/4)*16;case uh:case fh:return Math.ceil(i/4)*Math.ceil(t/4)*8;case dh:case ph:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function my(i){switch(i){case Ti:case tf:return{byteLength:1,components:1};case Ao:case ef:case Co:return{byteLength:2,components:1};case Fc:case kc:return{byteLength:2,components:4};case ks:case Nc:case Wi:return{byteLength:4,components:1};case nf:case sf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function V0(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function yy(i){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,u=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((f,m)=>f.start-m.start);let d=0;for(let f=1;f<u.length;f++){let m=u[d],y=u[f];y.start<=m.start+m.count+1?m.count=Math.max(m.count,y.start+y.count-m.start):(++d,u[d]=y)}u.length=d+1;for(let f=0,m=u.length;f<m;f++){let y=u[f];i.bufferSubData(c,y.start*h.BYTES_PER_ELEMENT,h,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var xy=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,vy=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,_y=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,by=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,My=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,wy=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Sy=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Ty=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ey=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Ay=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Cy=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ry=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Iy=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Py=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Ly=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Dy=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Uy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ny=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Fy=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ky=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Oy=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,By=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,zy=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Vy=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Gy=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Hy=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Wy=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Xy=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,qy=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Yy=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Zy="gl_FragColor = linearToOutputTexel( gl_FragColor );",$y=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Jy=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,jy=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Ky=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Qy=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,tx=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,ex=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,nx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ix=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,sx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,rx=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,ox=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ax=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lx=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,cx=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,hx=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,ux=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,fx=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,dx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,px=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,mx=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,gx=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,yx=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,xx=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,vx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,_x=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,bx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Mx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,wx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Sx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Tx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ex=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Ax=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Cx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Rx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ix=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Px=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Lx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Dx=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Ux=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Nx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Fx=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,kx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ox=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Bx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,zx=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Vx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Gx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Hx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Wx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Xx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,qx=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Yx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Zx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,$x=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Jx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,jx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Kx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Qx=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,tv=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,ev=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,nv=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,iv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,sv=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,rv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ov=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,av=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,lv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,cv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,hv=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,uv=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,fv=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,dv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,pv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,mv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,gv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,yv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,xv=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_v=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Mv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wv=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Sv=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Tv=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Ev=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Av=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Cv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rv=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Iv=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Pv=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Lv=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Dv=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Uv=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Nv=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Fv=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,kv=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Ov=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Bv=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,zv=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Vv=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Gv=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Hv=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Wv=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Xv=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,qv=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Yv=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Zv=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,$v=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Jv=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,ge={alphahash_fragment:xy,alphahash_pars_fragment:vy,alphamap_fragment:_y,alphamap_pars_fragment:by,alphatest_fragment:My,alphatest_pars_fragment:wy,aomap_fragment:Sy,aomap_pars_fragment:Ty,batching_pars_vertex:Ey,batching_vertex:Ay,begin_vertex:Cy,beginnormal_vertex:Ry,bsdfs:Iy,iridescence_fragment:Py,bumpmap_pars_fragment:Ly,clipping_planes_fragment:Dy,clipping_planes_pars_fragment:Uy,clipping_planes_pars_vertex:Ny,clipping_planes_vertex:Fy,color_fragment:ky,color_pars_fragment:Oy,color_pars_vertex:By,color_vertex:zy,common:Vy,cube_uv_reflection_fragment:Gy,defaultnormal_vertex:Hy,displacementmap_pars_vertex:Wy,displacementmap_vertex:Xy,emissivemap_fragment:qy,emissivemap_pars_fragment:Yy,colorspace_fragment:Zy,colorspace_pars_fragment:$y,envmap_fragment:Jy,envmap_common_pars_fragment:jy,envmap_pars_fragment:Ky,envmap_pars_vertex:Qy,envmap_physical_pars_fragment:hx,envmap_vertex:tx,fog_vertex:ex,fog_pars_vertex:nx,fog_fragment:ix,fog_pars_fragment:sx,gradientmap_pars_fragment:rx,lightmap_pars_fragment:ox,lights_lambert_fragment:ax,lights_lambert_pars_fragment:lx,lights_pars_begin:cx,lights_toon_fragment:ux,lights_toon_pars_fragment:fx,lights_phong_fragment:dx,lights_phong_pars_fragment:px,lights_physical_fragment:mx,lights_physical_pars_fragment:gx,lights_fragment_begin:yx,lights_fragment_maps:xx,lights_fragment_end:vx,logdepthbuf_fragment:_x,logdepthbuf_pars_fragment:bx,logdepthbuf_pars_vertex:Mx,logdepthbuf_vertex:wx,map_fragment:Sx,map_pars_fragment:Tx,map_particle_fragment:Ex,map_particle_pars_fragment:Ax,metalnessmap_fragment:Cx,metalnessmap_pars_fragment:Rx,morphinstance_vertex:Ix,morphcolor_vertex:Px,morphnormal_vertex:Lx,morphtarget_pars_vertex:Dx,morphtarget_vertex:Ux,normal_fragment_begin:Nx,normal_fragment_maps:Fx,normal_pars_fragment:kx,normal_pars_vertex:Ox,normal_vertex:Bx,normalmap_pars_fragment:zx,clearcoat_normal_fragment_begin:Vx,clearcoat_normal_fragment_maps:Gx,clearcoat_pars_fragment:Hx,iridescence_pars_fragment:Wx,opaque_fragment:Xx,packing:qx,premultiplied_alpha_fragment:Yx,project_vertex:Zx,dithering_fragment:$x,dithering_pars_fragment:Jx,roughnessmap_fragment:jx,roughnessmap_pars_fragment:Kx,shadowmap_pars_fragment:Qx,shadowmap_pars_vertex:tv,shadowmap_vertex:ev,shadowmask_pars_fragment:nv,skinbase_vertex:iv,skinning_pars_vertex:sv,skinning_vertex:rv,skinnormal_vertex:ov,specularmap_fragment:av,specularmap_pars_fragment:lv,tonemapping_fragment:cv,tonemapping_pars_fragment:hv,transmission_fragment:uv,transmission_pars_fragment:fv,uv_pars_fragment:dv,uv_pars_vertex:pv,uv_vertex:mv,worldpos_vertex:gv,background_vert:yv,background_frag:xv,backgroundCube_vert:vv,backgroundCube_frag:_v,cube_vert:bv,cube_frag:Mv,depth_vert:wv,depth_frag:Sv,distanceRGBA_vert:Tv,distanceRGBA_frag:Ev,equirect_vert:Av,equirect_frag:Cv,linedashed_vert:Rv,linedashed_frag:Iv,meshbasic_vert:Pv,meshbasic_frag:Lv,meshlambert_vert:Dv,meshlambert_frag:Uv,meshmatcap_vert:Nv,meshmatcap_frag:Fv,meshnormal_vert:kv,meshnormal_frag:Ov,meshphong_vert:Bv,meshphong_frag:zv,meshphysical_vert:Vv,meshphysical_frag:Gv,meshtoon_vert:Hv,meshtoon_frag:Wv,points_vert:Xv,points_frag:qv,shadow_vert:Yv,shadow_frag:Zv,sprite_vert:$v,sprite_frag:Jv},qt={common:{diffuse:{value:new ce(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new de},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new de}},envmap:{envMap:{value:null},envMapRotation:{value:new de},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new de}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new de}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new de},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new de},normalScale:{value:new Mt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new de},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new de}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new de}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new de}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ce(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ce(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0},uvTransform:{value:new de}},sprite:{diffuse:{value:new ce(16777215)},opacity:{value:1},center:{value:new Mt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new de},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0}}},Xi={basic:{uniforms:Tn([qt.common,qt.specularmap,qt.envmap,qt.aomap,qt.lightmap,qt.fog]),vertexShader:ge.meshbasic_vert,fragmentShader:ge.meshbasic_frag},lambert:{uniforms:Tn([qt.common,qt.specularmap,qt.envmap,qt.aomap,qt.lightmap,qt.emissivemap,qt.bumpmap,qt.normalmap,qt.displacementmap,qt.fog,qt.lights,{emissive:{value:new ce(0)}}]),vertexShader:ge.meshlambert_vert,fragmentShader:ge.meshlambert_frag},phong:{uniforms:Tn([qt.common,qt.specularmap,qt.envmap,qt.aomap,qt.lightmap,qt.emissivemap,qt.bumpmap,qt.normalmap,qt.displacementmap,qt.fog,qt.lights,{emissive:{value:new ce(0)},specular:{value:new ce(1118481)},shininess:{value:30}}]),vertexShader:ge.meshphong_vert,fragmentShader:ge.meshphong_frag},standard:{uniforms:Tn([qt.common,qt.envmap,qt.aomap,qt.lightmap,qt.emissivemap,qt.bumpmap,qt.normalmap,qt.displacementmap,qt.roughnessmap,qt.metalnessmap,qt.fog,qt.lights,{emissive:{value:new ce(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ge.meshphysical_vert,fragmentShader:ge.meshphysical_frag},toon:{uniforms:Tn([qt.common,qt.aomap,qt.lightmap,qt.emissivemap,qt.bumpmap,qt.normalmap,qt.displacementmap,qt.gradientmap,qt.fog,qt.lights,{emissive:{value:new ce(0)}}]),vertexShader:ge.meshtoon_vert,fragmentShader:ge.meshtoon_frag},matcap:{uniforms:Tn([qt.common,qt.bumpmap,qt.normalmap,qt.displacementmap,qt.fog,{matcap:{value:null}}]),vertexShader:ge.meshmatcap_vert,fragmentShader:ge.meshmatcap_frag},points:{uniforms:Tn([qt.points,qt.fog]),vertexShader:ge.points_vert,fragmentShader:ge.points_frag},dashed:{uniforms:Tn([qt.common,qt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ge.linedashed_vert,fragmentShader:ge.linedashed_frag},depth:{uniforms:Tn([qt.common,qt.displacementmap]),vertexShader:ge.depth_vert,fragmentShader:ge.depth_frag},normal:{uniforms:Tn([qt.common,qt.bumpmap,qt.normalmap,qt.displacementmap,{opacity:{value:1}}]),vertexShader:ge.meshnormal_vert,fragmentShader:ge.meshnormal_frag},sprite:{uniforms:Tn([qt.sprite,qt.fog]),vertexShader:ge.sprite_vert,fragmentShader:ge.sprite_frag},background:{uniforms:{uvTransform:{value:new de},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ge.background_vert,fragmentShader:ge.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new de}},vertexShader:ge.backgroundCube_vert,fragmentShader:ge.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ge.cube_vert,fragmentShader:ge.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ge.equirect_vert,fragmentShader:ge.equirect_frag},distanceRGBA:{uniforms:Tn([qt.common,qt.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ge.distanceRGBA_vert,fragmentShader:ge.distanceRGBA_frag},shadow:{uniforms:Tn([qt.lights,qt.fog,{color:{value:new ce(0)},opacity:{value:1}}]),vertexShader:ge.shadow_vert,fragmentShader:ge.shadow_frag}};Xi.physical={uniforms:Tn([Xi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new de},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new de},clearcoatNormalScale:{value:new Mt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new de},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new de},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new de},sheen:{value:0},sheenColor:{value:new ce(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new de},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new de},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new de},transmissionSamplerSize:{value:new Mt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new de},attenuationDistance:{value:0},attenuationColor:{value:new ce(0)},specularColor:{value:new ce(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new de},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new de},anisotropyVector:{value:new Mt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new de}}]),vertexShader:ge.meshphysical_vert,fragmentShader:ge.meshphysical_frag};var mh={r:0,b:0,g:0},br=new Zn,jv=new Ie;function Kv(i,t,e,n,s,r,o){let a=new ce(0),l=r===!0?0:1,c,h,u=null,d=0,f=null;function m(w){let M=w.isScene===!0?w.background:null;return M&&M.isTexture&&(M=(w.backgroundBlurriness>0?e:t).get(M)),M}function y(w){let M=!1,A=m(w);A===null?g(a,l):A&&A.isColor&&(g(A,1),M=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,o):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function p(w,M){let A=m(M);A&&(A.isCubeTexture||A.mapping===Xa)?(h===void 0&&(h=new De(new Je(1,1,1),new Oe({name:"BackgroundCubeMaterial",uniforms:_r(Xi.backgroundCube.uniforms),vertexShader:Xi.backgroundCube.vertexShader,fragmentShader:Xi.backgroundCube.fragmentShader,side:je,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(E,_,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),br.copy(M.backgroundRotation),br.x*=-1,br.y*=-1,br.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(br.y*=-1,br.z*=-1),h.material.uniforms.envMap.value=A,h.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(jv.makeRotationFromEuler(br)),h.material.toneMapped=Re.getTransfer(A.colorSpace)!==ke,(u!==A||d!==A.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,u=A,d=A.version,f=i.toneMapping),h.layers.enableAll(),w.unshift(h,h.geometry,h.material,0,0,null)):A&&A.isTexture&&(c===void 0&&(c=new De(new Dn(2,2),new Oe({name:"BackgroundMaterial",uniforms:_r(Xi.background.uniforms),vertexShader:Xi.background.vertexShader,fragmentShader:Xi.background.fragmentShader,side:ls,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=A,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=Re.getTransfer(A.colorSpace)!==ke,A.matrixAutoUpdate===!0&&A.updateMatrix(),c.material.uniforms.uvTransform.value.copy(A.matrix),(u!==A||d!==A.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=A,d=A.version,f=i.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null))}function g(w,M){w.getRGB(mh,pf(i)),n.buffers.color.setClear(mh.r,mh.g,mh.b,M,o)}function x(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(w,M=1){a.set(w),l=M,g(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(w){l=w,g(a,l)},render:y,addToRenderList:p,dispose:x}}function Qv(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(b,T,R,L,z){let H=!1,N=u(L,R,T);r!==N&&(r=N,c(r.object)),H=f(b,L,R,z),H&&m(b,L,R,z),z!==null&&t.update(z,i.ELEMENT_ARRAY_BUFFER),(H||o)&&(o=!1,M(b,T,R,L),z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function l(){return i.createVertexArray()}function c(b){return i.bindVertexArray(b)}function h(b){return i.deleteVertexArray(b)}function u(b,T,R){let L=R.wireframe===!0,z=n[b.id];z===void 0&&(z={},n[b.id]=z);let H=z[T.id];H===void 0&&(H={},z[T.id]=H);let N=H[L];return N===void 0&&(N=d(l()),H[L]=N),N}function d(b){let T=[],R=[],L=[];for(let z=0;z<e;z++)T[z]=0,R[z]=0,L[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:T,enabledAttributes:R,attributeDivisors:L,object:b,attributes:{},index:null}}function f(b,T,R,L){let z=r.attributes,H=T.attributes,N=0,G=R.getAttributes();for(let V in G)if(G[V].location>=0){let F=z[V],U=H[V];if(U===void 0&&(V==="instanceMatrix"&&b.instanceMatrix&&(U=b.instanceMatrix),V==="instanceColor"&&b.instanceColor&&(U=b.instanceColor)),F===void 0||F.attribute!==U||U&&F.data!==U.data)return!0;N++}return r.attributesNum!==N||r.index!==L}function m(b,T,R,L){let z={},H=T.attributes,N=0,G=R.getAttributes();for(let V in G)if(G[V].location>=0){let F=H[V];F===void 0&&(V==="instanceMatrix"&&b.instanceMatrix&&(F=b.instanceMatrix),V==="instanceColor"&&b.instanceColor&&(F=b.instanceColor));let U={};U.attribute=F,F&&F.data&&(U.data=F.data),z[V]=U,N++}r.attributes=z,r.attributesNum=N,r.index=L}function y(){let b=r.newAttributes;for(let T=0,R=b.length;T<R;T++)b[T]=0}function p(b){g(b,0)}function g(b,T){let R=r.newAttributes,L=r.enabledAttributes,z=r.attributeDivisors;R[b]=1,L[b]===0&&(i.enableVertexAttribArray(b),L[b]=1),z[b]!==T&&(i.vertexAttribDivisor(b,T),z[b]=T)}function x(){let b=r.newAttributes,T=r.enabledAttributes;for(let R=0,L=T.length;R<L;R++)T[R]!==b[R]&&(i.disableVertexAttribArray(R),T[R]=0)}function w(b,T,R,L,z,H,N){N===!0?i.vertexAttribIPointer(b,T,R,z,H):i.vertexAttribPointer(b,T,R,L,z,H)}function M(b,T,R,L){y();let z=L.attributes,H=R.getAttributes(),N=T.defaultAttributeValues;for(let G in H){let V=H[G];if(V.location>=0){let X=z[G];if(X===void 0&&(G==="instanceMatrix"&&b.instanceMatrix&&(X=b.instanceMatrix),G==="instanceColor"&&b.instanceColor&&(X=b.instanceColor)),X!==void 0){let F=X.normalized,U=X.itemSize,O=t.get(X);if(O===void 0)continue;let et=O.buffer,lt=O.type,ht=O.bytesPerElement,Y=lt===i.INT||lt===i.UNSIGNED_INT||X.gpuType===Nc;if(X.isInterleavedBufferAttribute){let Z=X.data,gt=Z.stride,At=X.offset;if(Z.isInstancedInterleavedBuffer){for(let Lt=0;Lt<V.locationSize;Lt++)g(V.location+Lt,Z.meshPerAttribute);b.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let Lt=0;Lt<V.locationSize;Lt++)p(V.location+Lt);i.bindBuffer(i.ARRAY_BUFFER,et);for(let Lt=0;Lt<V.locationSize;Lt++)w(V.location+Lt,U/V.locationSize,lt,F,gt*ht,(At+U/V.locationSize*Lt)*ht,Y)}else{if(X.isInstancedBufferAttribute){for(let Z=0;Z<V.locationSize;Z++)g(V.location+Z,X.meshPerAttribute);b.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let Z=0;Z<V.locationSize;Z++)p(V.location+Z);i.bindBuffer(i.ARRAY_BUFFER,et);for(let Z=0;Z<V.locationSize;Z++)w(V.location+Z,U/V.locationSize,lt,F,U*ht,U/V.locationSize*Z*ht,Y)}}else if(N!==void 0){let F=N[G];if(F!==void 0)switch(F.length){case 2:i.vertexAttrib2fv(V.location,F);break;case 3:i.vertexAttrib3fv(V.location,F);break;case 4:i.vertexAttrib4fv(V.location,F);break;default:i.vertexAttrib1fv(V.location,F)}}}}x()}function A(){S();for(let b in n){let T=n[b];for(let R in T){let L=T[R];for(let z in L)h(L[z].object),delete L[z];delete T[R]}delete n[b]}}function E(b){if(n[b.id]===void 0)return;let T=n[b.id];for(let R in T){let L=T[R];for(let z in L)h(L[z].object),delete L[z];delete T[R]}delete n[b.id]}function _(b){for(let T in n){let R=n[T];if(R[b.id]===void 0)continue;let L=R[b.id];for(let z in L)h(L[z].object),delete L[z];delete R[b.id]}}function S(){v(),o=!0,r!==s&&(r=s,c(r.object))}function v(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:S,resetDefaultState:v,dispose:A,releaseStatesOfGeometry:E,releaseStatesOfProgram:_,initAttributes:y,enableAttribute:p,disableUnusedAttributes:x}}function t_(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let f=0;for(let m=0;m<u;m++)f+=h[m];e.update(f,n,1)}function l(c,h,u,d){if(u===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<c.length;m++)o(c[m],h[m],d[m]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let m=0;for(let y=0;y<u;y++)m+=h[y]*d[y];e.update(m,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function e_(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(_){return!(_!==ci&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(_){let S=_===Co&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==Ti&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&_!==Wi&&!S)}function l(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=m>0,E=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:y,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:x,maxVaryings:w,maxFragmentUniforms:M,vertexTextures:A,maxSamples:E}}function n_(i){let t=this,e=null,n=0,s=!1,r=!1,o=new oi,a=new de,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let m=u.clippingPlanes,y=u.clipIntersection,p=u.clipShadows,g=i.get(u);if(!s||m===null||m.length===0||r&&!p)r?h(null):c();else{let x=r?0:n,w=x*4,M=g.clippingState||null;l.value=M,M=h(m,d,w,f);for(let A=0;A!==w;++A)M[A]=e[A];g.clippingState=M,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,m){let y=u!==null?u.length:0,p=null;if(y!==0){if(p=l.value,m!==!0||p===null){let g=f+y*4,x=d.matrixWorldInverse;a.getNormalMatrix(x),(p===null||p.length<g)&&(p=new Float32Array(g));for(let w=0,M=f;w!==y;++w,M+=4)o.copy(u[w]).applyMatrix4(x,a),o.normal.toArray(p,M),p[M+3]=o.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,p}}function i_(i){let t=new WeakMap;function e(o,a){return a===Lc?o.mapping=xr:a===Dc&&(o.mapping=vr),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Lc||a===Dc)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new nc(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Lo=4,x0=[.125,.215,.35,.446,.526,.582],Sr=20,vf=new Ga,v0=new ce,_f=null,bf=0,Mf=0,wf=!1,wr=(1+Math.sqrt(5))/2,Po=1/wr,_0=[new B(-wr,Po,0),new B(wr,Po,0),new B(-Po,0,wr),new B(Po,0,wr),new B(0,wr,-Po),new B(0,wr,Po),new B(-1,1,-1),new B(1,1,-1),new B(-1,1,1),new B(1,1,1)],s_=new B,xh=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=s_}=r;_f=this._renderer.getRenderTarget(),bf=this._renderer.getActiveCubeFace(),Mf=this._renderer.getActiveMipmapLevel(),wf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,s,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=w0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=M0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(_f,bf,Mf),this._renderer.xr.enabled=wf,t.scissorTest=!1,gh(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===xr||t.mapping===vr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),_f=this._renderer.getRenderTarget(),bf=this._renderer.getActiveCubeFace(),Mf=this._renderer.getActiveMipmapLevel(),wf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Si,minFilter:Si,generateMipmaps:!1,type:Co,format:ci,colorSpace:cr,depthBuffer:!1},s=b0(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=b0(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=r_(r)),this._blurMaterial=o_(r,t,e)}return s}_compileMaterial(t){let e=new De(this._lodPlanes[0],t);this._renderer.compile(e,vf)}_sceneToCubeUV(t,e,n,s,r){let l=new Xe(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(v0),u.toneMapping=ps,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let y=new $e({name:"PMREM.Background",side:je,depthWrite:!1,depthTest:!1}),p=new De(new Je,y),g=!1,x=t.background;x?x.isColor&&(y.color.copy(x),t.background=null,g=!0):(y.color.copy(v0),g=!0);for(let w=0;w<6;w++){let M=w%3;M===0?(l.up.set(0,c[w],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[w],r.y,r.z)):M===1?(l.up.set(0,0,c[w]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[w],r.z)):(l.up.set(0,c[w],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[w]));let A=this._cubeSize;gh(s,M*A,w>2?A:0,A,A),u.setRenderTarget(s),g&&u.render(p,l),u.render(t,l)}p.geometry.dispose(),p.material.dispose(),u.toneMapping=f,u.autoClear=d,t.background=x}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===xr||t.mapping===vr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=w0()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=M0());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new De(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;gh(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,vf)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=_0[(s-r-1)%_0.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new De(this._lodPlanes[s],c),d=c.uniforms,f=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Sr-1),y=r/m,p=isFinite(r)?1+Math.floor(h*y):Sr;p>Sr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Sr}`);let g=[],x=0;for(let _=0;_<Sr;++_){let S=_/y,v=Math.exp(-S*S/2);g.push(v),_===0?x+=v:_<p&&(x+=2*v)}for(let _=0;_<g.length;_++)g[_]=g[_]/x;d.envMap.value=t.texture,d.samples.value=p,d.weights.value=g,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:w}=this;d.dTheta.value=m,d.mipInt.value=w-n;let M=this._sizeLods[s],A=3*M*(s>w-Lo?s-w+Lo:0),E=4*(this._cubeSize-M);gh(e,A,E,3*M,2*M),l.setRenderTarget(e),l.render(u,vf)}};function r_(i){let t=[],e=[],n=[],s=i,r=i-Lo+1+x0.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>i-Lo?l=x0[o-i+Lo-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,m=6,y=3,p=2,g=1,x=new Float32Array(y*m*f),w=new Float32Array(p*m*f),M=new Float32Array(g*m*f);for(let E=0;E<f;E++){let _=E%3*2/3-1,S=E>2?0:-1,v=[_,S,0,_+2/3,S,0,_+2/3,S+1,0,_,S,0,_+2/3,S+1,0,_,S+1,0];x.set(v,y*m*E),w.set(d,p*m*E);let b=[E,E,E,E,E,E];M.set(b,g*m*E)}let A=new me;A.setAttribute("position",new bn(x,y)),A.setAttribute("uv",new bn(w,p)),A.setAttribute("faceIndex",new bn(M,g)),t.push(A),s>Lo&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function b0(i,t,e){let n=new Bi(i,t,e);return n.texture.mapping=Xa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function gh(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function o_(i,t,e){let n=new Float32Array(Sr),s=new B(0,1,0);return new Oe({name:"SphericalGaussianBlur",defines:{n:Sr,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Df(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:ds,depthTest:!1,depthWrite:!1})}function M0(){return new Oe({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Df(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:ds,depthTest:!1,depthWrite:!1})}function w0(){return new Oe({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Df(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ds,depthTest:!1,depthWrite:!1})}function Df(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function a_(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===Lc||l===Dc,h=l===xr||l===vr;if(c||h){let u=t.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new xh(i)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return c&&f&&f.height>0||h&&f&&s(f)?(e===null&&(e=new xh(i)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function l_(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&po("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function c_(i,t,e,n){let s={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let m in d.attributes)t.remove(d.attributes[m]);d.removeEventListener("dispose",o),delete s[d.id];let f=r.get(d);f&&(t.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function l(u){let d=u.attributes;for(let f in d)t.update(d[f],i.ARRAY_BUFFER)}function c(u){let d=[],f=u.index,m=u.attributes.position,y=0;if(f!==null){let x=f.array;y=f.version;for(let w=0,M=x.length;w<M;w+=3){let A=x[w+0],E=x[w+1],_=x[w+2];d.push(A,E,E,_,_,A)}}else if(m!==void 0){let x=m.array;y=m.version;for(let w=0,M=x.length/3-1;w<M;w+=3){let A=w+0,E=w+1,_=w+2;d.push(A,E,E,_,_,A)}}else return;let p=new(df(d)?wa:Ma)(d,1);p.version=y;let g=r.get(u);g&&t.remove(g),r.set(u,p)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function h_(i,t,e){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,f){i.drawElements(n,f,r,d*o),e.update(f,n,1)}function c(d,f,m){m!==0&&(i.drawElementsInstanced(n,f,r,d*o,m),e.update(f,n,m))}function h(d,f,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,m);let p=0;for(let g=0;g<m;g++)p+=f[g];e.update(p,n,1)}function u(d,f,m,y){if(m===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<d.length;g++)c(d[g]/o,f[g],y[g]);else{p.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,y,0,m);let g=0;for(let x=0;x<m;x++)g+=f[x]*y[x];e.update(g,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function u_(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function f_(i,t,e){let n=new WeakMap,s=new Te;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let v=function(){_.dispose(),n.delete(a),a.removeEventListener("dispose",v)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],x=a.morphAttributes.color||[],w=0;f===!0&&(w=1),m===!0&&(w=2),y===!0&&(w=3);let M=a.attributes.position.count*w,A=1;M>t.maxTextureSize&&(A=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let E=new Float32Array(M*A*4*u),_=new ba(E,M,A,u);_.type=Wi,_.needsUpdate=!0;let S=w*4;for(let b=0;b<u;b++){let T=p[b],R=g[b],L=x[b],z=M*A*4*b;for(let H=0;H<T.count;H++){let N=H*S;f===!0&&(s.fromBufferAttribute(T,H),E[z+N+0]=s.x,E[z+N+1]=s.y,E[z+N+2]=s.z,E[z+N+3]=0),m===!0&&(s.fromBufferAttribute(R,H),E[z+N+4]=s.x,E[z+N+5]=s.y,E[z+N+6]=s.z,E[z+N+7]=0),y===!0&&(s.fromBufferAttribute(L,H),E[z+N+8]=s.x,E[z+N+9]=s.y,E[z+N+10]=s.z,E[z+N+11]=L.itemSize===4?s.w:1)}}d={count:u,texture:_,size:new Mt(M,A)},n.set(a,d),a.addEventListener("dispose",v)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let f=0;for(let y=0;y<c.length;y++)f+=c[y];let m=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function d_(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var G0=new Vn,S0=new Ca(1,1),H0=new ba,W0=new tc,X0=new Sa,T0=[],E0=[],A0=new Float32Array(16),C0=new Float32Array(9),R0=new Float32Array(4);function No(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=T0[s];if(r===void 0&&(r=new Float32Array(s),T0[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function on(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function an(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function vh(i,t){let e=E0[t];e===void 0&&(e=new Int32Array(t),E0[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function p_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function m_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(on(e,t))return;i.uniform2fv(this.addr,t),an(e,t)}}function g_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(on(e,t))return;i.uniform3fv(this.addr,t),an(e,t)}}function y_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(on(e,t))return;i.uniform4fv(this.addr,t),an(e,t)}}function x_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(on(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),an(e,t)}else{if(on(e,n))return;R0.set(n),i.uniformMatrix2fv(this.addr,!1,R0),an(e,n)}}function v_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(on(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),an(e,t)}else{if(on(e,n))return;C0.set(n),i.uniformMatrix3fv(this.addr,!1,C0),an(e,n)}}function __(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(on(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),an(e,t)}else{if(on(e,n))return;A0.set(n),i.uniformMatrix4fv(this.addr,!1,A0),an(e,n)}}function b_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function M_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(on(e,t))return;i.uniform2iv(this.addr,t),an(e,t)}}function w_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(on(e,t))return;i.uniform3iv(this.addr,t),an(e,t)}}function S_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(on(e,t))return;i.uniform4iv(this.addr,t),an(e,t)}}function T_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function E_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(on(e,t))return;i.uniform2uiv(this.addr,t),an(e,t)}}function A_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(on(e,t))return;i.uniform3uiv(this.addr,t),an(e,t)}}function C_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(on(e,t))return;i.uniform4uiv(this.addr,t),an(e,t)}}function R_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(S0.compareFunction=hf,r=S0):r=G0,e.setTexture2D(t||r,s)}function I_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||W0,s)}function P_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||X0,s)}function L_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||H0,s)}function D_(i){switch(i){case 5126:return p_;case 35664:return m_;case 35665:return g_;case 35666:return y_;case 35674:return x_;case 35675:return v_;case 35676:return __;case 5124:case 35670:return b_;case 35667:case 35671:return M_;case 35668:case 35672:return w_;case 35669:case 35673:return S_;case 5125:return T_;case 36294:return E_;case 36295:return A_;case 36296:return C_;case 35678:case 36198:case 36298:case 36306:case 35682:return R_;case 35679:case 36299:case 36307:return I_;case 35680:case 36300:case 36308:case 36293:return P_;case 36289:case 36303:case 36311:case 36292:return L_}}function U_(i,t){i.uniform1fv(this.addr,t)}function N_(i,t){let e=No(t,this.size,2);i.uniform2fv(this.addr,e)}function F_(i,t){let e=No(t,this.size,3);i.uniform3fv(this.addr,e)}function k_(i,t){let e=No(t,this.size,4);i.uniform4fv(this.addr,e)}function O_(i,t){let e=No(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function B_(i,t){let e=No(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function z_(i,t){let e=No(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function V_(i,t){i.uniform1iv(this.addr,t)}function G_(i,t){i.uniform2iv(this.addr,t)}function H_(i,t){i.uniform3iv(this.addr,t)}function W_(i,t){i.uniform4iv(this.addr,t)}function X_(i,t){i.uniform1uiv(this.addr,t)}function q_(i,t){i.uniform2uiv(this.addr,t)}function Y_(i,t){i.uniform3uiv(this.addr,t)}function Z_(i,t){i.uniform4uiv(this.addr,t)}function $_(i,t,e){let n=this.cache,s=t.length,r=vh(e,s);on(n,r)||(i.uniform1iv(this.addr,r),an(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||G0,r[o])}function J_(i,t,e){let n=this.cache,s=t.length,r=vh(e,s);on(n,r)||(i.uniform1iv(this.addr,r),an(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||W0,r[o])}function j_(i,t,e){let n=this.cache,s=t.length,r=vh(e,s);on(n,r)||(i.uniform1iv(this.addr,r),an(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||X0,r[o])}function K_(i,t,e){let n=this.cache,s=t.length,r=vh(e,s);on(n,r)||(i.uniform1iv(this.addr,r),an(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||H0,r[o])}function Q_(i){switch(i){case 5126:return U_;case 35664:return N_;case 35665:return F_;case 35666:return k_;case 35674:return O_;case 35675:return B_;case 35676:return z_;case 5124:case 35670:return V_;case 35667:case 35671:return G_;case 35668:case 35672:return H_;case 35669:case 35673:return W_;case 5125:return X_;case 36294:return q_;case 36295:return Y_;case 36296:return Z_;case 35678:case 36198:case 36298:case 36306:case 35682:return $_;case 35679:case 36299:case 36307:return J_;case 35680:case 36300:case 36308:case 36293:return j_;case 36289:case 36303:case 36311:case 36292:return K_}}var Tf=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=D_(e.type)}},Ef=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Q_(e.type)}},Af=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Sf=/(\w+)(\])?(\[|\.)?/g;function I0(i,t){i.seq.push(t),i.map[t.id]=t}function t2(i,t,e){let n=i.name,s=n.length;for(Sf.lastIndex=0;;){let r=Sf.exec(n),o=Sf.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){I0(e,c===void 0?new Tf(a,i,t):new Ef(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new Af(a),I0(e,u)),e=u}}}var Do=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);t2(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function P0(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var e2=37297,n2=0;function i2(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var L0=new de;function s2(i){Re._getMatrix(L0,Re.workingColorSpace,i);let t=`mat3( ${L0.elements.map(e=>e.toFixed(4))} )`;switch(Re.getTransfer(i)){case xa:return[t,"LinearTransferOETF"];case ke:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function D0(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+i2(i.getShaderSource(t),a)}else return r}function r2(i,t){let e=s2(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function o2(i,t){let e;switch(t){case Wp:e="Linear";break;case Xp:e="Reinhard";break;case qp:e="Cineon";break;case Yp:e="ACESFilmic";break;case $p:e="AgX";break;case Jp:e="Neutral";break;case Zp:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var yh=new B;function a2(){Re.getLuminanceCoefficients(yh);let i=yh.x.toFixed(4),t=yh.y.toFixed(4),e=yh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function l2(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ja).join(`
`)}function c2(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function h2(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function ja(i){return i!==""}function U0(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function N0(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var u2=/^[ \t]*#include +<([\w\d./]+)>/gm;function Cf(i){return i.replace(u2,d2)}var f2=new Map;function d2(i,t){let e=ge[t];if(e===void 0){let n=f2.get(t);if(n!==void 0)e=ge[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Cf(e)}var p2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function F0(i){return i.replace(p2,m2)}function m2(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function k0(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function g2(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===$u?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Tp?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Hi&&(t="SHADOWMAP_TYPE_VSM"),t}function y2(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case xr:case vr:t="ENVMAP_TYPE_CUBE";break;case Xa:t="ENVMAP_TYPE_CUBE_UV";break}return t}function x2(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===vr&&(t="ENVMAP_MODE_REFRACTION"),t}function v2(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Ku:t="ENVMAP_BLENDING_MULTIPLY";break;case Gp:t="ENVMAP_BLENDING_MIX";break;case Hp:t="ENVMAP_BLENDING_ADD";break}return t}function _2(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function b2(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=g2(e),c=y2(e),h=x2(e),u=v2(e),d=_2(e),f=l2(e),m=c2(r),y=s.createProgram(),p,g,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(ja).join(`
`),p.length>0&&(p+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(ja).join(`
`),g.length>0&&(g+=`
`)):(p=[k0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ja).join(`
`),g=[k0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ps?"#define TONE_MAPPING":"",e.toneMapping!==ps?ge.tonemapping_pars_fragment:"",e.toneMapping!==ps?o2("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ge.colorspace_pars_fragment,r2("linearToOutputTexel",e.outputColorSpace),a2(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ja).join(`
`)),o=Cf(o),o=U0(o,e),o=N0(o,e),a=Cf(a),a=U0(a,e),a=N0(a,e),o=F0(o),a=F0(a),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,p=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,g=["#define varying in",e.glslVersion===uf?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===uf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let w=x+p+o,M=x+g+a,A=P0(s,s.VERTEX_SHADER,w),E=P0(s,s.FRAGMENT_SHADER,M);s.attachShader(y,A),s.attachShader(y,E),e.index0AttributeName!==void 0?s.bindAttribLocation(y,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function _(T){if(i.debug.checkShaderErrors){let R=s.getProgramInfoLog(y)||"",L=s.getShaderInfoLog(A)||"",z=s.getShaderInfoLog(E)||"",H=R.trim(),N=L.trim(),G=z.trim(),V=!0,X=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(V=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,y,A,E);else{let F=D0(s,A,"vertex"),U=D0(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+H+`
`+F+`
`+U)}else H!==""?console.warn("THREE.WebGLProgram: Program Info Log:",H):(N===""||G==="")&&(X=!1);X&&(T.diagnostics={runnable:V,programLog:H,vertexShader:{log:N,prefix:p},fragmentShader:{log:G,prefix:g}})}s.deleteShader(A),s.deleteShader(E),S=new Do(s,y),v=h2(s,y)}let S;this.getUniforms=function(){return S===void 0&&_(this),S};let v;this.getAttributes=function(){return v===void 0&&_(this),v};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(y,e2)),b},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=n2++,this.cacheKey=t,this.usedTimes=1,this.program=y,this.vertexShader=A,this.fragmentShader=E,this}var M2=0,Rf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new If(t),e.set(t,n)),n}},If=class{constructor(t){this.id=M2++,this.code=t,this.usedTimes=0}};function w2(i,t,e,n,s,r,o){let a=new yo,l=new Rf,c=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(v){return c.add(v),v===0?"uv":`uv${v}`}function p(v,b,T,R,L){let z=R.fog,H=L.geometry,N=v.isMeshStandardMaterial?R.environment:null,G=(v.isMeshStandardMaterial?e:t).get(v.envMap||N),V=G&&G.mapping===Xa?G.image.height:null,X=m[v.type];v.precision!==null&&(f=s.getMaxPrecision(v.precision),f!==v.precision&&console.warn("THREE.WebGLProgram.getParameters:",v.precision,"not supported, using",f,"instead."));let F=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,U=F!==void 0?F.length:0,O=0;H.morphAttributes.position!==void 0&&(O=1),H.morphAttributes.normal!==void 0&&(O=2),H.morphAttributes.color!==void 0&&(O=3);let et,lt,ht,Y;if(X){let le=Xi[X];et=le.vertexShader,lt=le.fragmentShader}else et=v.vertexShader,lt=v.fragmentShader,l.update(v),ht=l.getVertexShaderID(v),Y=l.getFragmentShaderID(v);let Z=i.getRenderTarget(),gt=i.state.buffers.depth.getReversed(),At=L.isInstancedMesh===!0,Lt=L.isBatchedMesh===!0,Dt=!!v.map,Tt=!!v.matcap,P=!!G,$=!!v.aoMap,ot=!!v.lightMap,nt=!!v.bumpMap,tt=!!v.normalMap,pt=!!v.displacementMap,vt=!!v.emissiveMap,wt=!!v.metalnessMap,jt=!!v.roughnessMap,Nt=v.anisotropy>0,D=v.clearcoat>0,C=v.dispersion>0,q=v.iridescence>0,it=v.sheen>0,yt=v.transmission>0,st=Nt&&!!v.anisotropyMap,Ft=D&&!!v.clearcoatMap,bt=D&&!!v.clearcoatNormalMap,kt=D&&!!v.clearcoatRoughnessMap,at=q&&!!v.iridescenceMap,rt=q&&!!v.iridescenceThicknessMap,ct=it&&!!v.sheenColorMap,Et=it&&!!v.sheenRoughnessMap,J=!!v.specularMap,Ct=!!v.specularColorMap,Ot=!!v.specularIntensityMap,W=yt&&!!v.transmissionMap,St=yt&&!!v.thicknessMap,It=!!v.gradientMap,Pt=!!v.alphaMap,Rt=v.alphaTest>0,_t=!!v.alphaHash,zt=!!v.extensions,ie=ps;v.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(ie=i.toneMapping);let _e={shaderID:X,shaderType:v.type,shaderName:v.name,vertexShader:et,fragmentShader:lt,defines:v.defines,customVertexShaderID:ht,customFragmentShaderID:Y,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:f,batching:Lt,batchingColor:Lt&&L._colorsTexture!==null,instancing:At,instancingColor:At&&L.instanceColor!==null,instancingMorph:At&&L.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:Z===null?i.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:cr,alphaToCoverage:!!v.alphaToCoverage,map:Dt,matcap:Tt,envMap:P,envMapMode:P&&G.mapping,envMapCubeUVHeight:V,aoMap:$,lightMap:ot,bumpMap:nt,normalMap:tt,displacementMap:d&&pt,emissiveMap:vt,normalMapObjectSpace:tt&&v.normalMapType===t0,normalMapTangentSpace:tt&&v.normalMapType===cf,metalnessMap:wt,roughnessMap:jt,anisotropy:Nt,anisotropyMap:st,clearcoat:D,clearcoatMap:Ft,clearcoatNormalMap:bt,clearcoatRoughnessMap:kt,dispersion:C,iridescence:q,iridescenceMap:at,iridescenceThicknessMap:rt,sheen:it,sheenColorMap:ct,sheenRoughnessMap:Et,specularMap:J,specularColorMap:Ct,specularIntensityMap:Ot,transmission:yt,transmissionMap:W,thicknessMap:St,gradientMap:It,opaque:v.transparent===!1&&v.blending===ar&&v.alphaToCoverage===!1,alphaMap:Pt,alphaTest:Rt,alphaHash:_t,combine:v.combine,mapUv:Dt&&y(v.map.channel),aoMapUv:$&&y(v.aoMap.channel),lightMapUv:ot&&y(v.lightMap.channel),bumpMapUv:nt&&y(v.bumpMap.channel),normalMapUv:tt&&y(v.normalMap.channel),displacementMapUv:pt&&y(v.displacementMap.channel),emissiveMapUv:vt&&y(v.emissiveMap.channel),metalnessMapUv:wt&&y(v.metalnessMap.channel),roughnessMapUv:jt&&y(v.roughnessMap.channel),anisotropyMapUv:st&&y(v.anisotropyMap.channel),clearcoatMapUv:Ft&&y(v.clearcoatMap.channel),clearcoatNormalMapUv:bt&&y(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:kt&&y(v.clearcoatRoughnessMap.channel),iridescenceMapUv:at&&y(v.iridescenceMap.channel),iridescenceThicknessMapUv:rt&&y(v.iridescenceThicknessMap.channel),sheenColorMapUv:ct&&y(v.sheenColorMap.channel),sheenRoughnessMapUv:Et&&y(v.sheenRoughnessMap.channel),specularMapUv:J&&y(v.specularMap.channel),specularColorMapUv:Ct&&y(v.specularColorMap.channel),specularIntensityMapUv:Ot&&y(v.specularIntensityMap.channel),transmissionMapUv:W&&y(v.transmissionMap.channel),thicknessMapUv:St&&y(v.thicknessMap.channel),alphaMapUv:Pt&&y(v.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(tt||Nt),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!H.attributes.uv&&(Dt||Pt),fog:!!z,useFog:v.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:v.flatShading===!0&&v.wireframe===!1,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:gt,skinning:L.isSkinnedMesh===!0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:U,morphTextureStride:O,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&T.length>0,shadowMapType:i.shadowMap.type,toneMapping:ie,decodeVideoTexture:Dt&&v.map.isVideoTexture===!0&&Re.getTransfer(v.map.colorSpace)===ke,decodeVideoTextureEmissive:vt&&v.emissiveMap.isVideoTexture===!0&&Re.getTransfer(v.emissiveMap.colorSpace)===ke,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Sn,flipSided:v.side===je,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:zt&&v.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(zt&&v.extensions.multiDraw===!0||Lt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return _e.vertexUv1s=c.has(1),_e.vertexUv2s=c.has(2),_e.vertexUv3s=c.has(3),c.clear(),_e}function g(v){let b=[];if(v.shaderID?b.push(v.shaderID):(b.push(v.customVertexShaderID),b.push(v.customFragmentShaderID)),v.defines!==void 0)for(let T in v.defines)b.push(T),b.push(v.defines[T]);return v.isRawShaderMaterial===!1&&(x(b,v),w(b,v),b.push(i.outputColorSpace)),b.push(v.customProgramCacheKey),b.join()}function x(v,b){v.push(b.precision),v.push(b.outputColorSpace),v.push(b.envMapMode),v.push(b.envMapCubeUVHeight),v.push(b.mapUv),v.push(b.alphaMapUv),v.push(b.lightMapUv),v.push(b.aoMapUv),v.push(b.bumpMapUv),v.push(b.normalMapUv),v.push(b.displacementMapUv),v.push(b.emissiveMapUv),v.push(b.metalnessMapUv),v.push(b.roughnessMapUv),v.push(b.anisotropyMapUv),v.push(b.clearcoatMapUv),v.push(b.clearcoatNormalMapUv),v.push(b.clearcoatRoughnessMapUv),v.push(b.iridescenceMapUv),v.push(b.iridescenceThicknessMapUv),v.push(b.sheenColorMapUv),v.push(b.sheenRoughnessMapUv),v.push(b.specularMapUv),v.push(b.specularColorMapUv),v.push(b.specularIntensityMapUv),v.push(b.transmissionMapUv),v.push(b.thicknessMapUv),v.push(b.combine),v.push(b.fogExp2),v.push(b.sizeAttenuation),v.push(b.morphTargetsCount),v.push(b.morphAttributeCount),v.push(b.numDirLights),v.push(b.numPointLights),v.push(b.numSpotLights),v.push(b.numSpotLightMaps),v.push(b.numHemiLights),v.push(b.numRectAreaLights),v.push(b.numDirLightShadows),v.push(b.numPointLightShadows),v.push(b.numSpotLightShadows),v.push(b.numSpotLightShadowsWithMaps),v.push(b.numLightProbes),v.push(b.shadowMapType),v.push(b.toneMapping),v.push(b.numClippingPlanes),v.push(b.numClipIntersection),v.push(b.depthPacking)}function w(v,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),b.gradientMap&&a.enable(22),v.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),v.push(a.mask)}function M(v){let b=m[v.type],T;if(b){let R=Xi[b];T=u0.clone(R.uniforms)}else T=v.uniforms;return T}function A(v,b){let T;for(let R=0,L=h.length;R<L;R++){let z=h[R];if(z.cacheKey===b){T=z,++T.usedTimes;break}}return T===void 0&&(T=new b2(i,b,v,r),h.push(T)),T}function E(v){if(--v.usedTimes===0){let b=h.indexOf(v);h[b]=h[h.length-1],h.pop(),v.destroy()}}function _(v){l.remove(v)}function S(){l.dispose()}return{getParameters:p,getProgramCacheKey:g,getUniforms:M,acquireProgram:A,releaseProgram:E,releaseShaderCache:_,programs:h,dispose:S}}function S2(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function T2(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function O0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function B0(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u,d,f,m,y,p){let g=i[t];return g===void 0?(g={id:u.id,object:u,geometry:d,material:f,groupOrder:m,renderOrder:u.renderOrder,z:y,group:p},i[t]=g):(g.id=u.id,g.object=u,g.geometry=d,g.material=f,g.groupOrder=m,g.renderOrder=u.renderOrder,g.z=y,g.group=p),t++,g}function a(u,d,f,m,y,p){let g=o(u,d,f,m,y,p);f.transmission>0?n.push(g):f.transparent===!0?s.push(g):e.push(g)}function l(u,d,f,m,y,p){let g=o(u,d,f,m,y,p);f.transmission>0?n.unshift(g):f.transparent===!0?s.unshift(g):e.unshift(g)}function c(u,d){e.length>1&&e.sort(u||T2),n.length>1&&n.sort(d||O0),s.length>1&&s.sort(d||O0)}function h(){for(let u=t,d=i.length;u<d;u++){let f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function E2(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new B0,i.set(n,[o])):s>=r.length?(o=new B0,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function A2(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new B,color:new ce};break;case"SpotLight":e={position:new B,direction:new B,color:new ce,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new B,color:new ce,distance:0,decay:0};break;case"HemisphereLight":e={direction:new B,skyColor:new ce,groundColor:new ce};break;case"RectAreaLight":e={color:new ce,position:new B,halfWidth:new B,halfHeight:new B};break}return i[t.id]=e,e}}}function C2(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Mt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Mt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Mt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var R2=0;function I2(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function P2(i){let t=new A2,e=C2(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new B);let s=new B,r=new Ie,o=new Ie;function a(c){let h=0,u=0,d=0;for(let v=0;v<9;v++)n.probe[v].set(0,0,0);let f=0,m=0,y=0,p=0,g=0,x=0,w=0,M=0,A=0,E=0,_=0;c.sort(I2);for(let v=0,b=c.length;v<b;v++){let T=c[v],R=T.color,L=T.intensity,z=T.distance,H=T.shadow&&T.shadow.map?T.shadow.map.texture:null;if(T.isAmbientLight)h+=R.r*L,u+=R.g*L,d+=R.b*L;else if(T.isLightProbe){for(let N=0;N<9;N++)n.probe[N].addScaledVector(T.sh.coefficients[N],L);_++}else if(T.isDirectionalLight){let N=t.get(T);if(N.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let G=T.shadow,V=e.get(T);V.shadowIntensity=G.intensity,V.shadowBias=G.bias,V.shadowNormalBias=G.normalBias,V.shadowRadius=G.radius,V.shadowMapSize=G.mapSize,n.directionalShadow[f]=V,n.directionalShadowMap[f]=H,n.directionalShadowMatrix[f]=T.shadow.matrix,x++}n.directional[f]=N,f++}else if(T.isSpotLight){let N=t.get(T);N.position.setFromMatrixPosition(T.matrixWorld),N.color.copy(R).multiplyScalar(L),N.distance=z,N.coneCos=Math.cos(T.angle),N.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),N.decay=T.decay,n.spot[y]=N;let G=T.shadow;if(T.map&&(n.spotLightMap[A]=T.map,A++,G.updateMatrices(T),T.castShadow&&E++),n.spotLightMatrix[y]=G.matrix,T.castShadow){let V=e.get(T);V.shadowIntensity=G.intensity,V.shadowBias=G.bias,V.shadowNormalBias=G.normalBias,V.shadowRadius=G.radius,V.shadowMapSize=G.mapSize,n.spotShadow[y]=V,n.spotShadowMap[y]=H,M++}y++}else if(T.isRectAreaLight){let N=t.get(T);N.color.copy(R).multiplyScalar(L),N.halfWidth.set(T.width*.5,0,0),N.halfHeight.set(0,T.height*.5,0),n.rectArea[p]=N,p++}else if(T.isPointLight){let N=t.get(T);if(N.color.copy(T.color).multiplyScalar(T.intensity),N.distance=T.distance,N.decay=T.decay,T.castShadow){let G=T.shadow,V=e.get(T);V.shadowIntensity=G.intensity,V.shadowBias=G.bias,V.shadowNormalBias=G.normalBias,V.shadowRadius=G.radius,V.shadowMapSize=G.mapSize,V.shadowCameraNear=G.camera.near,V.shadowCameraFar=G.camera.far,n.pointShadow[m]=V,n.pointShadowMap[m]=H,n.pointShadowMatrix[m]=T.shadow.matrix,w++}n.point[m]=N,m++}else if(T.isHemisphereLight){let N=t.get(T);N.skyColor.copy(T.color).multiplyScalar(L),N.groundColor.copy(T.groundColor).multiplyScalar(L),n.hemi[g]=N,g++}}p>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=qt.LTC_FLOAT_1,n.rectAreaLTC2=qt.LTC_FLOAT_2):(n.rectAreaLTC1=qt.LTC_HALF_1,n.rectAreaLTC2=qt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let S=n.hash;(S.directionalLength!==f||S.pointLength!==m||S.spotLength!==y||S.rectAreaLength!==p||S.hemiLength!==g||S.numDirectionalShadows!==x||S.numPointShadows!==w||S.numSpotShadows!==M||S.numSpotMaps!==A||S.numLightProbes!==_)&&(n.directional.length=f,n.spot.length=y,n.rectArea.length=p,n.point.length=m,n.hemi.length=g,n.directionalShadow.length=x,n.directionalShadowMap.length=x,n.pointShadow.length=w,n.pointShadowMap.length=w,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=x,n.pointShadowMatrix.length=w,n.spotLightMatrix.length=M+A-E,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=_,S.directionalLength=f,S.pointLength=m,S.spotLength=y,S.rectAreaLength=p,S.hemiLength=g,S.numDirectionalShadows=x,S.numPointShadows=w,S.numSpotShadows=M,S.numSpotMaps=A,S.numLightProbes=_,n.version=R2++)}function l(c,h){let u=0,d=0,f=0,m=0,y=0,p=h.matrixWorldInverse;for(let g=0,x=c.length;g<x;g++){let w=c[g];if(w.isDirectionalLight){let M=n.directional[u];M.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(p),u++}else if(w.isSpotLight){let M=n.spot[f];M.position.setFromMatrixPosition(w.matrixWorld),M.position.applyMatrix4(p),M.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(p),f++}else if(w.isRectAreaLight){let M=n.rectArea[m];M.position.setFromMatrixPosition(w.matrixWorld),M.position.applyMatrix4(p),o.identity(),r.copy(w.matrixWorld),r.premultiply(p),o.extractRotation(r),M.halfWidth.set(w.width*.5,0,0),M.halfHeight.set(0,w.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),m++}else if(w.isPointLight){let M=n.point[d];M.position.setFromMatrixPosition(w.matrixWorld),M.position.applyMatrix4(p),d++}else if(w.isHemisphereLight){let M=n.hemi[y];M.direction.setFromMatrixPosition(w.matrixWorld),M.direction.transformDirection(p),y++}}}return{setup:a,setupView:l,state:n}}function z0(i){let t=new P2(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function L2(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new z0(i),t.set(s,[a])):r>=o.length?(a=new z0(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var D2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,U2=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function N2(i,t,e){let n=new _o,s=new Mt,r=new Mt,o=new Te,a=new uc({depthPacking:Qp}),l=new fc,c={},h=e.maxTextureSize,u={[ls]:je,[je]:ls,[Sn]:Sn},d=new Oe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Mt},radius:{value:4}},vertexShader:D2,fragmentShader:U2}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let m=new me;m.setAttribute("position",new bn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new De(m,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=$u;let g=this.type;this.render=function(E,_,S){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||E.length===0)return;let v=i.getRenderTarget(),b=i.getActiveCubeFace(),T=i.getActiveMipmapLevel(),R=i.state;R.setBlending(ds),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);let L=g!==Hi&&this.type===Hi,z=g===Hi&&this.type!==Hi;for(let H=0,N=E.length;H<N;H++){let G=E[H],V=G.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",G,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let X=V.getFrameExtents();if(s.multiply(X),r.copy(V.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/X.x),s.x=r.x*X.x,V.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/X.y),s.y=r.y*X.y,V.mapSize.y=r.y)),V.map===null||L===!0||z===!0){let U=this.type!==Hi?{minFilter:ai,magFilter:ai}:{};V.map!==null&&V.map.dispose(),V.map=new Bi(s.x,s.y,U),V.map.texture.name=G.name+".shadowMap",V.camera.updateProjectionMatrix()}i.setRenderTarget(V.map),i.clear();let F=V.getViewportCount();for(let U=0;U<F;U++){let O=V.getViewport(U);o.set(r.x*O.x,r.y*O.y,r.x*O.z,r.y*O.w),R.viewport(o),V.updateMatrices(G,U),n=V.getFrustum(),M(_,S,V.camera,G,this.type)}V.isPointLightShadow!==!0&&this.type===Hi&&x(V,S),V.needsUpdate=!1}g=this.type,p.needsUpdate=!1,i.setRenderTarget(v,b,T)};function x(E,_){let S=t.update(y);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new Bi(s.x,s.y)),d.uniforms.shadow_pass.value=E.map.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(_,null,S,d,y,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(_,null,S,f,y,null)}function w(E,_,S,v){let b=null,T=S.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(T!==void 0)b=T;else if(b=S.isPointLight===!0?l:a,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let R=b.uuid,L=_.uuid,z=c[R];z===void 0&&(z={},c[R]=z);let H=z[L];H===void 0&&(H=b.clone(),z[L]=H,_.addEventListener("dispose",A)),b=H}if(b.visible=_.visible,b.wireframe=_.wireframe,v===Hi?b.side=_.shadowSide!==null?_.shadowSide:_.side:b.side=_.shadowSide!==null?_.shadowSide:u[_.side],b.alphaMap=_.alphaMap,b.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,b.map=_.map,b.clipShadows=_.clipShadows,b.clippingPlanes=_.clippingPlanes,b.clipIntersection=_.clipIntersection,b.displacementMap=_.displacementMap,b.displacementScale=_.displacementScale,b.displacementBias=_.displacementBias,b.wireframeLinewidth=_.wireframeLinewidth,b.linewidth=_.linewidth,S.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let R=i.properties.get(b);R.light=S}return b}function M(E,_,S,v,b){if(E.visible===!1)return;if(E.layers.test(_.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&b===Hi)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,E.matrixWorld);let L=t.update(E),z=E.material;if(Array.isArray(z)){let H=L.groups;for(let N=0,G=H.length;N<G;N++){let V=H[N],X=z[V.materialIndex];if(X&&X.visible){let F=w(E,X,v,b);E.onBeforeShadow(i,E,_,S,L,F,V),i.renderBufferDirect(S,null,L,F,E,V),E.onAfterShadow(i,E,_,S,L,F,V)}}}else if(z.visible){let H=w(E,z,v,b);E.onBeforeShadow(i,E,_,S,L,H,null),i.renderBufferDirect(S,null,L,H,E,null),E.onAfterShadow(i,E,_,S,L,H,null)}}let R=E.children;for(let L=0,z=R.length;L<z;L++)M(R[L],_,S,v,b)}function A(E){E.target.removeEventListener("dispose",A);for(let S in c){let v=c[S],b=E.target.uuid;b in v&&(v[b].dispose(),delete v[b])}}}var F2={[Tc]:Ec,[Ac]:Ic,[Cc]:Pc,[lr]:Rc,[Ec]:Tc,[Ic]:Ac,[Pc]:Cc,[Rc]:lr};function k2(i,t){function e(){let W=!1,St=new Te,It=null,Pt=new Te(0,0,0,0);return{setMask:function(Rt){It!==Rt&&!W&&(i.colorMask(Rt,Rt,Rt,Rt),It=Rt)},setLocked:function(Rt){W=Rt},setClear:function(Rt,_t,zt,ie,_e){_e===!0&&(Rt*=ie,_t*=ie,zt*=ie),St.set(Rt,_t,zt,ie),Pt.equals(St)===!1&&(i.clearColor(Rt,_t,zt,ie),Pt.copy(St))},reset:function(){W=!1,It=null,Pt.set(-1,0,0,0)}}}function n(){let W=!1,St=!1,It=null,Pt=null,Rt=null;return{setReversed:function(_t){if(St!==_t){let zt=t.get("EXT_clip_control");_t?zt.clipControlEXT(zt.LOWER_LEFT_EXT,zt.ZERO_TO_ONE_EXT):zt.clipControlEXT(zt.LOWER_LEFT_EXT,zt.NEGATIVE_ONE_TO_ONE_EXT),St=_t;let ie=Rt;Rt=null,this.setClear(ie)}},getReversed:function(){return St},setTest:function(_t){_t?Z(i.DEPTH_TEST):gt(i.DEPTH_TEST)},setMask:function(_t){It!==_t&&!W&&(i.depthMask(_t),It=_t)},setFunc:function(_t){if(St&&(_t=F2[_t]),Pt!==_t){switch(_t){case Tc:i.depthFunc(i.NEVER);break;case Ec:i.depthFunc(i.ALWAYS);break;case Ac:i.depthFunc(i.LESS);break;case lr:i.depthFunc(i.LEQUAL);break;case Cc:i.depthFunc(i.EQUAL);break;case Rc:i.depthFunc(i.GEQUAL);break;case Ic:i.depthFunc(i.GREATER);break;case Pc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Pt=_t}},setLocked:function(_t){W=_t},setClear:function(_t){Rt!==_t&&(St&&(_t=1-_t),i.clearDepth(_t),Rt=_t)},reset:function(){W=!1,It=null,Pt=null,Rt=null,St=!1}}}function s(){let W=!1,St=null,It=null,Pt=null,Rt=null,_t=null,zt=null,ie=null,_e=null;return{setTest:function(le){W||(le?Z(i.STENCIL_TEST):gt(i.STENCIL_TEST))},setMask:function(le){St!==le&&!W&&(i.stencilMask(le),St=le)},setFunc:function(le,pe,ue){(It!==le||Pt!==pe||Rt!==ue)&&(i.stencilFunc(le,pe,ue),It=le,Pt=pe,Rt=ue)},setOp:function(le,pe,ue){(_t!==le||zt!==pe||ie!==ue)&&(i.stencilOp(le,pe,ue),_t=le,zt=pe,ie=ue)},setLocked:function(le){W=le},setClear:function(le){_e!==le&&(i.clearStencil(le),_e=le)},reset:function(){W=!1,St=null,It=null,Pt=null,Rt=null,_t=null,zt=null,ie=null,_e=null}}}let r=new e,o=new n,a=new s,l=new WeakMap,c=new WeakMap,h={},u={},d=new WeakMap,f=[],m=null,y=!1,p=null,g=null,x=null,w=null,M=null,A=null,E=null,_=new ce(0,0,0),S=0,v=!1,b=null,T=null,R=null,L=null,z=null,H=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,G=0,V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(V)[1]),N=G>=1):V.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),N=G>=2);let X=null,F={},U=i.getParameter(i.SCISSOR_BOX),O=i.getParameter(i.VIEWPORT),et=new Te().fromArray(U),lt=new Te().fromArray(O);function ht(W,St,It,Pt){let Rt=new Uint8Array(4),_t=i.createTexture();i.bindTexture(W,_t),i.texParameteri(W,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(W,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let zt=0;zt<It;zt++)W===i.TEXTURE_3D||W===i.TEXTURE_2D_ARRAY?i.texImage3D(St,0,i.RGBA,1,1,Pt,0,i.RGBA,i.UNSIGNED_BYTE,Rt):i.texImage2D(St+zt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Rt);return _t}let Y={};Y[i.TEXTURE_2D]=ht(i.TEXTURE_2D,i.TEXTURE_2D,1),Y[i.TEXTURE_CUBE_MAP]=ht(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y[i.TEXTURE_2D_ARRAY]=ht(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Y[i.TEXTURE_3D]=ht(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Z(i.DEPTH_TEST),o.setFunc(lr),nt(!1),tt(Zu),Z(i.CULL_FACE),$(ds);function Z(W){h[W]!==!0&&(i.enable(W),h[W]=!0)}function gt(W){h[W]!==!1&&(i.disable(W),h[W]=!1)}function At(W,St){return u[W]!==St?(i.bindFramebuffer(W,St),u[W]=St,W===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=St),W===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=St),!0):!1}function Lt(W,St){let It=f,Pt=!1;if(W){It=d.get(St),It===void 0&&(It=[],d.set(St,It));let Rt=W.textures;if(It.length!==Rt.length||It[0]!==i.COLOR_ATTACHMENT0){for(let _t=0,zt=Rt.length;_t<zt;_t++)It[_t]=i.COLOR_ATTACHMENT0+_t;It.length=Rt.length,Pt=!0}}else It[0]!==i.BACK&&(It[0]=i.BACK,Pt=!0);Pt&&i.drawBuffers(It)}function Dt(W){return m!==W?(i.useProgram(W),m=W,!0):!1}let Tt={[Ds]:i.FUNC_ADD,[Ep]:i.FUNC_SUBTRACT,[Ap]:i.FUNC_REVERSE_SUBTRACT};Tt[Cp]=i.MIN,Tt[Rp]=i.MAX;let P={[Ip]:i.ZERO,[Eo]:i.ONE,[Pp]:i.SRC_COLOR,[Zl]:i.SRC_ALPHA,[kp]:i.SRC_ALPHA_SATURATE,[Np]:i.DST_COLOR,[Dp]:i.DST_ALPHA,[Lp]:i.ONE_MINUS_SRC_COLOR,[co]:i.ONE_MINUS_SRC_ALPHA,[Fp]:i.ONE_MINUS_DST_COLOR,[Up]:i.ONE_MINUS_DST_ALPHA,[Op]:i.CONSTANT_COLOR,[Bp]:i.ONE_MINUS_CONSTANT_COLOR,[zp]:i.CONSTANT_ALPHA,[Vp]:i.ONE_MINUS_CONSTANT_ALPHA};function $(W,St,It,Pt,Rt,_t,zt,ie,_e,le){if(W===ds){y===!0&&(gt(i.BLEND),y=!1);return}if(y===!1&&(Z(i.BLEND),y=!0),W!==Sc){if(W!==p||le!==v){if((g!==Ds||M!==Ds)&&(i.blendEquation(i.FUNC_ADD),g=Ds,M=Ds),le)switch(W){case ar:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case yr:i.blendFunc(i.ONE,i.ONE);break;case Ju:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ju:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}else switch(W){case ar:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case yr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Ju:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ju:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}x=null,w=null,A=null,E=null,_.set(0,0,0),S=0,p=W,v=le}return}Rt=Rt||St,_t=_t||It,zt=zt||Pt,(St!==g||Rt!==M)&&(i.blendEquationSeparate(Tt[St],Tt[Rt]),g=St,M=Rt),(It!==x||Pt!==w||_t!==A||zt!==E)&&(i.blendFuncSeparate(P[It],P[Pt],P[_t],P[zt]),x=It,w=Pt,A=_t,E=zt),(ie.equals(_)===!1||_e!==S)&&(i.blendColor(ie.r,ie.g,ie.b,_e),_.copy(ie),S=_e),p=W,v=!1}function ot(W,St){W.side===Sn?gt(i.CULL_FACE):Z(i.CULL_FACE);let It=W.side===je;St&&(It=!It),nt(It),W.blending===ar&&W.transparent===!1?$(ds):$(W.blending,W.blendEquation,W.blendSrc,W.blendDst,W.blendEquationAlpha,W.blendSrcAlpha,W.blendDstAlpha,W.blendColor,W.blendAlpha,W.premultipliedAlpha),o.setFunc(W.depthFunc),o.setTest(W.depthTest),o.setMask(W.depthWrite),r.setMask(W.colorWrite);let Pt=W.stencilWrite;a.setTest(Pt),Pt&&(a.setMask(W.stencilWriteMask),a.setFunc(W.stencilFunc,W.stencilRef,W.stencilFuncMask),a.setOp(W.stencilFail,W.stencilZFail,W.stencilZPass)),vt(W.polygonOffset,W.polygonOffsetFactor,W.polygonOffsetUnits),W.alphaToCoverage===!0?Z(i.SAMPLE_ALPHA_TO_COVERAGE):gt(i.SAMPLE_ALPHA_TO_COVERAGE)}function nt(W){b!==W&&(W?i.frontFace(i.CW):i.frontFace(i.CCW),b=W)}function tt(W){W!==wp?(Z(i.CULL_FACE),W!==T&&(W===Zu?i.cullFace(i.BACK):W===Sp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):gt(i.CULL_FACE),T=W}function pt(W){W!==R&&(N&&i.lineWidth(W),R=W)}function vt(W,St,It){W?(Z(i.POLYGON_OFFSET_FILL),(L!==St||z!==It)&&(i.polygonOffset(St,It),L=St,z=It)):gt(i.POLYGON_OFFSET_FILL)}function wt(W){W?Z(i.SCISSOR_TEST):gt(i.SCISSOR_TEST)}function jt(W){W===void 0&&(W=i.TEXTURE0+H-1),X!==W&&(i.activeTexture(W),X=W)}function Nt(W,St,It){It===void 0&&(X===null?It=i.TEXTURE0+H-1:It=X);let Pt=F[It];Pt===void 0&&(Pt={type:void 0,texture:void 0},F[It]=Pt),(Pt.type!==W||Pt.texture!==St)&&(X!==It&&(i.activeTexture(It),X=It),i.bindTexture(W,St||Y[W]),Pt.type=W,Pt.texture=St)}function D(){let W=F[X];W!==void 0&&W.type!==void 0&&(i.bindTexture(W.type,null),W.type=void 0,W.texture=void 0)}function C(){try{i.compressedTexImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function q(){try{i.compressedTexImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function it(){try{i.texSubImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function yt(){try{i.texSubImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function st(){try{i.compressedTexSubImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Ft(){try{i.compressedTexSubImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function bt(){try{i.texStorage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function kt(){try{i.texStorage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function at(){try{i.texImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function rt(){try{i.texImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function ct(W){et.equals(W)===!1&&(i.scissor(W.x,W.y,W.z,W.w),et.copy(W))}function Et(W){lt.equals(W)===!1&&(i.viewport(W.x,W.y,W.z,W.w),lt.copy(W))}function J(W,St){let It=c.get(St);It===void 0&&(It=new WeakMap,c.set(St,It));let Pt=It.get(W);Pt===void 0&&(Pt=i.getUniformBlockIndex(St,W.name),It.set(W,Pt))}function Ct(W,St){let Pt=c.get(St).get(W);l.get(St)!==Pt&&(i.uniformBlockBinding(St,Pt,W.__bindingPointIndex),l.set(St,Pt))}function Ot(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},X=null,F={},u={},d=new WeakMap,f=[],m=null,y=!1,p=null,g=null,x=null,w=null,M=null,A=null,E=null,_=new ce(0,0,0),S=0,v=!1,b=null,T=null,R=null,L=null,z=null,et.set(0,0,i.canvas.width,i.canvas.height),lt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Z,disable:gt,bindFramebuffer:At,drawBuffers:Lt,useProgram:Dt,setBlending:$,setMaterial:ot,setFlipSided:nt,setCullFace:tt,setLineWidth:pt,setPolygonOffset:vt,setScissorTest:wt,activeTexture:jt,bindTexture:Nt,unbindTexture:D,compressedTexImage2D:C,compressedTexImage3D:q,texImage2D:at,texImage3D:rt,updateUBOMapping:J,uniformBlockBinding:Ct,texStorage2D:bt,texStorage3D:kt,texSubImage2D:it,texSubImage3D:yt,compressedTexSubImage2D:st,compressedTexSubImage3D:Ft,scissor:ct,viewport:Et,reset:Ot}}function O2(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Mt,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(D,C){return f?new OffscreenCanvas(D,C):_a("canvas")}function y(D,C,q){let it=1,yt=Nt(D);if((yt.width>q||yt.height>q)&&(it=q/Math.max(yt.width,yt.height)),it<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let st=Math.floor(it*yt.width),Ft=Math.floor(it*yt.height);u===void 0&&(u=m(st,Ft));let bt=C?m(st,Ft):u;return bt.width=st,bt.height=Ft,bt.getContext("2d").drawImage(D,0,0,st,Ft),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+yt.width+"x"+yt.height+") to ("+st+"x"+Ft+")."),bt}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+yt.width+"x"+yt.height+")."),D;return D}function p(D){return D.generateMipmaps}function g(D){i.generateMipmap(D)}function x(D){return D.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?i.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(D,C,q,it,yt=!1){if(D!==null){if(i[D]!==void 0)return i[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let st=C;if(C===i.RED&&(q===i.FLOAT&&(st=i.R32F),q===i.HALF_FLOAT&&(st=i.R16F),q===i.UNSIGNED_BYTE&&(st=i.R8)),C===i.RED_INTEGER&&(q===i.UNSIGNED_BYTE&&(st=i.R8UI),q===i.UNSIGNED_SHORT&&(st=i.R16UI),q===i.UNSIGNED_INT&&(st=i.R32UI),q===i.BYTE&&(st=i.R8I),q===i.SHORT&&(st=i.R16I),q===i.INT&&(st=i.R32I)),C===i.RG&&(q===i.FLOAT&&(st=i.RG32F),q===i.HALF_FLOAT&&(st=i.RG16F),q===i.UNSIGNED_BYTE&&(st=i.RG8)),C===i.RG_INTEGER&&(q===i.UNSIGNED_BYTE&&(st=i.RG8UI),q===i.UNSIGNED_SHORT&&(st=i.RG16UI),q===i.UNSIGNED_INT&&(st=i.RG32UI),q===i.BYTE&&(st=i.RG8I),q===i.SHORT&&(st=i.RG16I),q===i.INT&&(st=i.RG32I)),C===i.RGB_INTEGER&&(q===i.UNSIGNED_BYTE&&(st=i.RGB8UI),q===i.UNSIGNED_SHORT&&(st=i.RGB16UI),q===i.UNSIGNED_INT&&(st=i.RGB32UI),q===i.BYTE&&(st=i.RGB8I),q===i.SHORT&&(st=i.RGB16I),q===i.INT&&(st=i.RGB32I)),C===i.RGBA_INTEGER&&(q===i.UNSIGNED_BYTE&&(st=i.RGBA8UI),q===i.UNSIGNED_SHORT&&(st=i.RGBA16UI),q===i.UNSIGNED_INT&&(st=i.RGBA32UI),q===i.BYTE&&(st=i.RGBA8I),q===i.SHORT&&(st=i.RGBA16I),q===i.INT&&(st=i.RGBA32I)),C===i.RGB&&(q===i.UNSIGNED_INT_5_9_9_9_REV&&(st=i.RGB9_E5),q===i.UNSIGNED_INT_10F_11F_11F_REV&&(st=i.R11F_G11F_B10F)),C===i.RGBA){let Ft=yt?xa:Re.getTransfer(it);q===i.FLOAT&&(st=i.RGBA32F),q===i.HALF_FLOAT&&(st=i.RGBA16F),q===i.UNSIGNED_BYTE&&(st=Ft===ke?i.SRGB8_ALPHA8:i.RGBA8),q===i.UNSIGNED_SHORT_4_4_4_4&&(st=i.RGBA4),q===i.UNSIGNED_SHORT_5_5_5_1&&(st=i.RGB5_A1)}return(st===i.R16F||st===i.R32F||st===i.RG16F||st===i.RG32F||st===i.RGBA16F||st===i.RGBA32F)&&t.get("EXT_color_buffer_float"),st}function M(D,C){let q;return D?C===null||C===ks||C===Ro?q=i.DEPTH24_STENCIL8:C===Wi?q=i.DEPTH32F_STENCIL8:C===Ao&&(q=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===ks||C===Ro?q=i.DEPTH_COMPONENT24:C===Wi?q=i.DEPTH_COMPONENT32F:C===Ao&&(q=i.DEPTH_COMPONENT16),q}function A(D,C){return p(D)===!0||D.isFramebufferTexture&&D.minFilter!==ai&&D.minFilter!==Si?Math.log2(Math.max(C.width,C.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?C.mipmaps.length:1}function E(D){let C=D.target;C.removeEventListener("dispose",E),S(C),C.isVideoTexture&&h.delete(C)}function _(D){let C=D.target;C.removeEventListener("dispose",_),b(C)}function S(D){let C=n.get(D);if(C.__webglInit===void 0)return;let q=D.source,it=d.get(q);if(it){let yt=it[C.__cacheKey];yt.usedTimes--,yt.usedTimes===0&&v(D),Object.keys(it).length===0&&d.delete(q)}n.remove(D)}function v(D){let C=n.get(D);i.deleteTexture(C.__webglTexture);let q=D.source,it=d.get(q);delete it[C.__cacheKey],o.memory.textures--}function b(D){let C=n.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),n.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let it=0;it<6;it++){if(Array.isArray(C.__webglFramebuffer[it]))for(let yt=0;yt<C.__webglFramebuffer[it].length;yt++)i.deleteFramebuffer(C.__webglFramebuffer[it][yt]);else i.deleteFramebuffer(C.__webglFramebuffer[it]);C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer[it])}else{if(Array.isArray(C.__webglFramebuffer))for(let it=0;it<C.__webglFramebuffer.length;it++)i.deleteFramebuffer(C.__webglFramebuffer[it]);else i.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&i.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let it=0;it<C.__webglColorRenderbuffer.length;it++)C.__webglColorRenderbuffer[it]&&i.deleteRenderbuffer(C.__webglColorRenderbuffer[it]);C.__webglDepthRenderbuffer&&i.deleteRenderbuffer(C.__webglDepthRenderbuffer)}let q=D.textures;for(let it=0,yt=q.length;it<yt;it++){let st=n.get(q[it]);st.__webglTexture&&(i.deleteTexture(st.__webglTexture),o.memory.textures--),n.remove(q[it])}n.remove(D)}let T=0;function R(){T=0}function L(){let D=T;return D>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+s.maxTextures),T+=1,D}function z(D){let C=[];return C.push(D.wrapS),C.push(D.wrapT),C.push(D.wrapR||0),C.push(D.magFilter),C.push(D.minFilter),C.push(D.anisotropy),C.push(D.internalFormat),C.push(D.format),C.push(D.type),C.push(D.generateMipmaps),C.push(D.premultiplyAlpha),C.push(D.flipY),C.push(D.unpackAlignment),C.push(D.colorSpace),C.join()}function H(D,C){let q=n.get(D);if(D.isVideoTexture&&wt(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&q.__version!==D.version){let it=D.image;if(it===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(it.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(q,D,C);return}}else D.isExternalTexture&&(q.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,q.__webglTexture,i.TEXTURE0+C)}function N(D,C){let q=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&q.__version!==D.version){Y(q,D,C);return}e.bindTexture(i.TEXTURE_2D_ARRAY,q.__webglTexture,i.TEXTURE0+C)}function G(D,C){let q=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&q.__version!==D.version){Y(q,D,C);return}e.bindTexture(i.TEXTURE_3D,q.__webglTexture,i.TEXTURE0+C)}function V(D,C){let q=n.get(D);if(D.version>0&&q.__version!==D.version){Z(q,D,C);return}e.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture,i.TEXTURE0+C)}let X={[ho]:i.REPEAT,[Ls]:i.CLAMP_TO_EDGE,[$l]:i.MIRRORED_REPEAT},F={[ai]:i.NEAREST,[jp]:i.NEAREST_MIPMAP_NEAREST,[qa]:i.NEAREST_MIPMAP_LINEAR,[Si]:i.LINEAR,[Uc]:i.LINEAR_MIPMAP_NEAREST,[Fs]:i.LINEAR_MIPMAP_LINEAR},U={[e0]:i.NEVER,[a0]:i.ALWAYS,[n0]:i.LESS,[hf]:i.LEQUAL,[i0]:i.EQUAL,[o0]:i.GEQUAL,[s0]:i.GREATER,[r0]:i.NOTEQUAL};function O(D,C){if(C.type===Wi&&t.has("OES_texture_float_linear")===!1&&(C.magFilter===Si||C.magFilter===Uc||C.magFilter===qa||C.magFilter===Fs||C.minFilter===Si||C.minFilter===Uc||C.minFilter===qa||C.minFilter===Fs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(D,i.TEXTURE_WRAP_S,X[C.wrapS]),i.texParameteri(D,i.TEXTURE_WRAP_T,X[C.wrapT]),(D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY)&&i.texParameteri(D,i.TEXTURE_WRAP_R,X[C.wrapR]),i.texParameteri(D,i.TEXTURE_MAG_FILTER,F[C.magFilter]),i.texParameteri(D,i.TEXTURE_MIN_FILTER,F[C.minFilter]),C.compareFunction&&(i.texParameteri(D,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(D,i.TEXTURE_COMPARE_FUNC,U[C.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===ai||C.minFilter!==qa&&C.minFilter!==Fs||C.type===Wi&&t.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||n.get(C).__currentAnisotropy){let q=t.get("EXT_texture_filter_anisotropic");i.texParameterf(D,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,s.getMaxAnisotropy())),n.get(C).__currentAnisotropy=C.anisotropy}}}function et(D,C){let q=!1;D.__webglInit===void 0&&(D.__webglInit=!0,C.addEventListener("dispose",E));let it=C.source,yt=d.get(it);yt===void 0&&(yt={},d.set(it,yt));let st=z(C);if(st!==D.__cacheKey){yt[st]===void 0&&(yt[st]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,q=!0),yt[st].usedTimes++;let Ft=yt[D.__cacheKey];Ft!==void 0&&(yt[D.__cacheKey].usedTimes--,Ft.usedTimes===0&&v(C)),D.__cacheKey=st,D.__webglTexture=yt[st].texture}return q}function lt(D,C,q){return Math.floor(Math.floor(D/q)/C)}function ht(D,C,q,it){let st=D.updateRanges;if(st.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,C.width,C.height,q,it,C.data);else{st.sort((rt,ct)=>rt.start-ct.start);let Ft=0;for(let rt=1;rt<st.length;rt++){let ct=st[Ft],Et=st[rt],J=ct.start+ct.count,Ct=lt(Et.start,C.width,4),Ot=lt(ct.start,C.width,4);Et.start<=J+1&&Ct===Ot&&lt(Et.start+Et.count-1,C.width,4)===Ct?ct.count=Math.max(ct.count,Et.start+Et.count-ct.start):(++Ft,st[Ft]=Et)}st.length=Ft+1;let bt=i.getParameter(i.UNPACK_ROW_LENGTH),kt=i.getParameter(i.UNPACK_SKIP_PIXELS),at=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,C.width);for(let rt=0,ct=st.length;rt<ct;rt++){let Et=st[rt],J=Math.floor(Et.start/4),Ct=Math.ceil(Et.count/4),Ot=J%C.width,W=Math.floor(J/C.width),St=Ct,It=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ot),i.pixelStorei(i.UNPACK_SKIP_ROWS,W),e.texSubImage2D(i.TEXTURE_2D,0,Ot,W,St,It,q,it,C.data)}D.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,bt),i.pixelStorei(i.UNPACK_SKIP_PIXELS,kt),i.pixelStorei(i.UNPACK_SKIP_ROWS,at)}}function Y(D,C,q){let it=i.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(it=i.TEXTURE_2D_ARRAY),C.isData3DTexture&&(it=i.TEXTURE_3D);let yt=et(D,C),st=C.source;e.bindTexture(it,D.__webglTexture,i.TEXTURE0+q);let Ft=n.get(st);if(st.version!==Ft.__version||yt===!0){e.activeTexture(i.TEXTURE0+q);let bt=Re.getPrimaries(Re.workingColorSpace),kt=C.colorSpace===ms?null:Re.getPrimaries(C.colorSpace),at=C.colorSpace===ms||bt===kt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,at);let rt=y(C.image,!1,s.maxTextureSize);rt=jt(C,rt);let ct=r.convert(C.format,C.colorSpace),Et=r.convert(C.type),J=w(C.internalFormat,ct,Et,C.colorSpace,C.isVideoTexture);O(it,C);let Ct,Ot=C.mipmaps,W=C.isVideoTexture!==!0,St=Ft.__version===void 0||yt===!0,It=st.dataReady,Pt=A(C,rt);if(C.isDepthTexture)J=M(C.format===Io,C.type),St&&(W?e.texStorage2D(i.TEXTURE_2D,1,J,rt.width,rt.height):e.texImage2D(i.TEXTURE_2D,0,J,rt.width,rt.height,0,ct,Et,null));else if(C.isDataTexture)if(Ot.length>0){W&&St&&e.texStorage2D(i.TEXTURE_2D,Pt,J,Ot[0].width,Ot[0].height);for(let Rt=0,_t=Ot.length;Rt<_t;Rt++)Ct=Ot[Rt],W?It&&e.texSubImage2D(i.TEXTURE_2D,Rt,0,0,Ct.width,Ct.height,ct,Et,Ct.data):e.texImage2D(i.TEXTURE_2D,Rt,J,Ct.width,Ct.height,0,ct,Et,Ct.data);C.generateMipmaps=!1}else W?(St&&e.texStorage2D(i.TEXTURE_2D,Pt,J,rt.width,rt.height),It&&ht(C,rt,ct,Et)):e.texImage2D(i.TEXTURE_2D,0,J,rt.width,rt.height,0,ct,Et,rt.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){W&&St&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Pt,J,Ot[0].width,Ot[0].height,rt.depth);for(let Rt=0,_t=Ot.length;Rt<_t;Rt++)if(Ct=Ot[Rt],C.format!==ci)if(ct!==null)if(W){if(It)if(C.layerUpdates.size>0){let zt=xf(Ct.width,Ct.height,C.format,C.type);for(let ie of C.layerUpdates){let _e=Ct.data.subarray(ie*zt/Ct.data.BYTES_PER_ELEMENT,(ie+1)*zt/Ct.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Rt,0,0,ie,Ct.width,Ct.height,1,ct,_e)}C.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Rt,0,0,0,Ct.width,Ct.height,rt.depth,ct,Ct.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Rt,J,Ct.width,Ct.height,rt.depth,0,Ct.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else W?It&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Rt,0,0,0,Ct.width,Ct.height,rt.depth,ct,Et,Ct.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Rt,J,Ct.width,Ct.height,rt.depth,0,ct,Et,Ct.data)}else{W&&St&&e.texStorage2D(i.TEXTURE_2D,Pt,J,Ot[0].width,Ot[0].height);for(let Rt=0,_t=Ot.length;Rt<_t;Rt++)Ct=Ot[Rt],C.format!==ci?ct!==null?W?It&&e.compressedTexSubImage2D(i.TEXTURE_2D,Rt,0,0,Ct.width,Ct.height,ct,Ct.data):e.compressedTexImage2D(i.TEXTURE_2D,Rt,J,Ct.width,Ct.height,0,Ct.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):W?It&&e.texSubImage2D(i.TEXTURE_2D,Rt,0,0,Ct.width,Ct.height,ct,Et,Ct.data):e.texImage2D(i.TEXTURE_2D,Rt,J,Ct.width,Ct.height,0,ct,Et,Ct.data)}else if(C.isDataArrayTexture)if(W){if(St&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Pt,J,rt.width,rt.height,rt.depth),It)if(C.layerUpdates.size>0){let Rt=xf(rt.width,rt.height,C.format,C.type);for(let _t of C.layerUpdates){let zt=rt.data.subarray(_t*Rt/rt.data.BYTES_PER_ELEMENT,(_t+1)*Rt/rt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,_t,rt.width,rt.height,1,ct,Et,zt)}C.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,rt.width,rt.height,rt.depth,ct,Et,rt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,J,rt.width,rt.height,rt.depth,0,ct,Et,rt.data);else if(C.isData3DTexture)W?(St&&e.texStorage3D(i.TEXTURE_3D,Pt,J,rt.width,rt.height,rt.depth),It&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,rt.width,rt.height,rt.depth,ct,Et,rt.data)):e.texImage3D(i.TEXTURE_3D,0,J,rt.width,rt.height,rt.depth,0,ct,Et,rt.data);else if(C.isFramebufferTexture){if(St)if(W)e.texStorage2D(i.TEXTURE_2D,Pt,J,rt.width,rt.height);else{let Rt=rt.width,_t=rt.height;for(let zt=0;zt<Pt;zt++)e.texImage2D(i.TEXTURE_2D,zt,J,Rt,_t,0,ct,Et,null),Rt>>=1,_t>>=1}}else if(Ot.length>0){if(W&&St){let Rt=Nt(Ot[0]);e.texStorage2D(i.TEXTURE_2D,Pt,J,Rt.width,Rt.height)}for(let Rt=0,_t=Ot.length;Rt<_t;Rt++)Ct=Ot[Rt],W?It&&e.texSubImage2D(i.TEXTURE_2D,Rt,0,0,ct,Et,Ct):e.texImage2D(i.TEXTURE_2D,Rt,J,ct,Et,Ct);C.generateMipmaps=!1}else if(W){if(St){let Rt=Nt(rt);e.texStorage2D(i.TEXTURE_2D,Pt,J,Rt.width,Rt.height)}It&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ct,Et,rt)}else e.texImage2D(i.TEXTURE_2D,0,J,ct,Et,rt);p(C)&&g(it),Ft.__version=st.version,C.onUpdate&&C.onUpdate(C)}D.__version=C.version}function Z(D,C,q){if(C.image.length!==6)return;let it=et(D,C),yt=C.source;e.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+q);let st=n.get(yt);if(yt.version!==st.__version||it===!0){e.activeTexture(i.TEXTURE0+q);let Ft=Re.getPrimaries(Re.workingColorSpace),bt=C.colorSpace===ms?null:Re.getPrimaries(C.colorSpace),kt=C.colorSpace===ms||Ft===bt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,kt);let at=C.isCompressedTexture||C.image[0].isCompressedTexture,rt=C.image[0]&&C.image[0].isDataTexture,ct=[];for(let _t=0;_t<6;_t++)!at&&!rt?ct[_t]=y(C.image[_t],!0,s.maxCubemapSize):ct[_t]=rt?C.image[_t].image:C.image[_t],ct[_t]=jt(C,ct[_t]);let Et=ct[0],J=r.convert(C.format,C.colorSpace),Ct=r.convert(C.type),Ot=w(C.internalFormat,J,Ct,C.colorSpace),W=C.isVideoTexture!==!0,St=st.__version===void 0||it===!0,It=yt.dataReady,Pt=A(C,Et);O(i.TEXTURE_CUBE_MAP,C);let Rt;if(at){W&&St&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Pt,Ot,Et.width,Et.height);for(let _t=0;_t<6;_t++){Rt=ct[_t].mipmaps;for(let zt=0;zt<Rt.length;zt++){let ie=Rt[zt];C.format!==ci?J!==null?W?It&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,zt,0,0,ie.width,ie.height,J,ie.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,zt,Ot,ie.width,ie.height,0,ie.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):W?It&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,zt,0,0,ie.width,ie.height,J,Ct,ie.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,zt,Ot,ie.width,ie.height,0,J,Ct,ie.data)}}}else{if(Rt=C.mipmaps,W&&St){Rt.length>0&&Pt++;let _t=Nt(ct[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Pt,Ot,_t.width,_t.height)}for(let _t=0;_t<6;_t++)if(rt){W?It&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,0,0,ct[_t].width,ct[_t].height,J,Ct,ct[_t].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,Ot,ct[_t].width,ct[_t].height,0,J,Ct,ct[_t].data);for(let zt=0;zt<Rt.length;zt++){let _e=Rt[zt].image[_t].image;W?It&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,zt+1,0,0,_e.width,_e.height,J,Ct,_e.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,zt+1,Ot,_e.width,_e.height,0,J,Ct,_e.data)}}else{W?It&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,0,0,J,Ct,ct[_t]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,Ot,J,Ct,ct[_t]);for(let zt=0;zt<Rt.length;zt++){let ie=Rt[zt];W?It&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,zt+1,0,0,J,Ct,ie.image[_t]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,zt+1,Ot,J,Ct,ie.image[_t])}}}p(C)&&g(i.TEXTURE_CUBE_MAP),st.__version=yt.version,C.onUpdate&&C.onUpdate(C)}D.__version=C.version}function gt(D,C,q,it,yt,st){let Ft=r.convert(q.format,q.colorSpace),bt=r.convert(q.type),kt=w(q.internalFormat,Ft,bt,q.colorSpace),at=n.get(C),rt=n.get(q);if(rt.__renderTarget=C,!at.__hasExternalTextures){let ct=Math.max(1,C.width>>st),Et=Math.max(1,C.height>>st);yt===i.TEXTURE_3D||yt===i.TEXTURE_2D_ARRAY?e.texImage3D(yt,st,kt,ct,Et,C.depth,0,Ft,bt,null):e.texImage2D(yt,st,kt,ct,Et,0,Ft,bt,null)}e.bindFramebuffer(i.FRAMEBUFFER,D),vt(C)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,it,yt,rt.__webglTexture,0,pt(C)):(yt===i.TEXTURE_2D||yt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&yt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,it,yt,rt.__webglTexture,st),e.bindFramebuffer(i.FRAMEBUFFER,null)}function At(D,C,q){if(i.bindRenderbuffer(i.RENDERBUFFER,D),C.depthBuffer){let it=C.depthTexture,yt=it&&it.isDepthTexture?it.type:null,st=M(C.stencilBuffer,yt),Ft=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,bt=pt(C);vt(C)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,bt,st,C.width,C.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,bt,st,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,st,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ft,i.RENDERBUFFER,D)}else{let it=C.textures;for(let yt=0;yt<it.length;yt++){let st=it[yt],Ft=r.convert(st.format,st.colorSpace),bt=r.convert(st.type),kt=w(st.internalFormat,Ft,bt,st.colorSpace),at=pt(C);q&&vt(C)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,at,kt,C.width,C.height):vt(C)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,at,kt,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,kt,C.width,C.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Lt(D,C){if(C&&C.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,D),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let it=n.get(C.depthTexture);it.__renderTarget=C,(!it.__webglTexture||C.depthTexture.image.width!==C.width||C.depthTexture.image.height!==C.height)&&(C.depthTexture.image.width=C.width,C.depthTexture.image.height=C.height,C.depthTexture.needsUpdate=!0),H(C.depthTexture,0);let yt=it.__webglTexture,st=pt(C);if(C.depthTexture.format===uo)vt(C)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,yt,0,st):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,yt,0);else if(C.depthTexture.format===Io)vt(C)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,yt,0,st):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,yt,0);else throw new Error("Unknown depthTexture format")}function Dt(D){let C=n.get(D),q=D.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==D.depthTexture){let it=D.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),it){let yt=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,it.removeEventListener("dispose",yt)};it.addEventListener("dispose",yt),C.__depthDisposeCallback=yt}C.__boundDepthTexture=it}if(D.depthTexture&&!C.__autoAllocateDepthBuffer){if(q)throw new Error("target.depthTexture not supported in Cube render targets");let it=D.texture.mipmaps;it&&it.length>0?Lt(C.__webglFramebuffer[0],D):Lt(C.__webglFramebuffer,D)}else if(q){C.__webglDepthbuffer=[];for(let it=0;it<6;it++)if(e.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer[it]),C.__webglDepthbuffer[it]===void 0)C.__webglDepthbuffer[it]=i.createRenderbuffer(),At(C.__webglDepthbuffer[it],D,!1);else{let yt=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,st=C.__webglDepthbuffer[it];i.bindRenderbuffer(i.RENDERBUFFER,st),i.framebufferRenderbuffer(i.FRAMEBUFFER,yt,i.RENDERBUFFER,st)}}else{let it=D.texture.mipmaps;if(it&&it.length>0?e.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=i.createRenderbuffer(),At(C.__webglDepthbuffer,D,!1);else{let yt=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,st=C.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,st),i.framebufferRenderbuffer(i.FRAMEBUFFER,yt,i.RENDERBUFFER,st)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Tt(D,C,q){let it=n.get(D);C!==void 0&&gt(it.__webglFramebuffer,D,D.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),q!==void 0&&Dt(D)}function P(D){let C=D.texture,q=n.get(D),it=n.get(C);D.addEventListener("dispose",_);let yt=D.textures,st=D.isWebGLCubeRenderTarget===!0,Ft=yt.length>1;if(Ft||(it.__webglTexture===void 0&&(it.__webglTexture=i.createTexture()),it.__version=C.version,o.memory.textures++),st){q.__webglFramebuffer=[];for(let bt=0;bt<6;bt++)if(C.mipmaps&&C.mipmaps.length>0){q.__webglFramebuffer[bt]=[];for(let kt=0;kt<C.mipmaps.length;kt++)q.__webglFramebuffer[bt][kt]=i.createFramebuffer()}else q.__webglFramebuffer[bt]=i.createFramebuffer()}else{if(C.mipmaps&&C.mipmaps.length>0){q.__webglFramebuffer=[];for(let bt=0;bt<C.mipmaps.length;bt++)q.__webglFramebuffer[bt]=i.createFramebuffer()}else q.__webglFramebuffer=i.createFramebuffer();if(Ft)for(let bt=0,kt=yt.length;bt<kt;bt++){let at=n.get(yt[bt]);at.__webglTexture===void 0&&(at.__webglTexture=i.createTexture(),o.memory.textures++)}if(D.samples>0&&vt(D)===!1){q.__webglMultisampledFramebuffer=i.createFramebuffer(),q.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let bt=0;bt<yt.length;bt++){let kt=yt[bt];q.__webglColorRenderbuffer[bt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,q.__webglColorRenderbuffer[bt]);let at=r.convert(kt.format,kt.colorSpace),rt=r.convert(kt.type),ct=w(kt.internalFormat,at,rt,kt.colorSpace,D.isXRRenderTarget===!0),Et=pt(D);i.renderbufferStorageMultisample(i.RENDERBUFFER,Et,ct,D.width,D.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.RENDERBUFFER,q.__webglColorRenderbuffer[bt])}i.bindRenderbuffer(i.RENDERBUFFER,null),D.depthBuffer&&(q.__webglDepthRenderbuffer=i.createRenderbuffer(),At(q.__webglDepthRenderbuffer,D,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(st){e.bindTexture(i.TEXTURE_CUBE_MAP,it.__webglTexture),O(i.TEXTURE_CUBE_MAP,C);for(let bt=0;bt<6;bt++)if(C.mipmaps&&C.mipmaps.length>0)for(let kt=0;kt<C.mipmaps.length;kt++)gt(q.__webglFramebuffer[bt][kt],D,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,kt);else gt(q.__webglFramebuffer[bt],D,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0);p(C)&&g(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Ft){for(let bt=0,kt=yt.length;bt<kt;bt++){let at=yt[bt],rt=n.get(at),ct=i.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(ct=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ct,rt.__webglTexture),O(ct,at),gt(q.__webglFramebuffer,D,at,i.COLOR_ATTACHMENT0+bt,ct,0),p(at)&&g(ct)}e.unbindTexture()}else{let bt=i.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(bt=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(bt,it.__webglTexture),O(bt,C),C.mipmaps&&C.mipmaps.length>0)for(let kt=0;kt<C.mipmaps.length;kt++)gt(q.__webglFramebuffer[kt],D,C,i.COLOR_ATTACHMENT0,bt,kt);else gt(q.__webglFramebuffer,D,C,i.COLOR_ATTACHMENT0,bt,0);p(C)&&g(bt),e.unbindTexture()}D.depthBuffer&&Dt(D)}function $(D){let C=D.textures;for(let q=0,it=C.length;q<it;q++){let yt=C[q];if(p(yt)){let st=x(D),Ft=n.get(yt).__webglTexture;e.bindTexture(st,Ft),g(st),e.unbindTexture()}}}let ot=[],nt=[];function tt(D){if(D.samples>0){if(vt(D)===!1){let C=D.textures,q=D.width,it=D.height,yt=i.COLOR_BUFFER_BIT,st=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ft=n.get(D),bt=C.length>1;if(bt)for(let at=0;at<C.length;at++)e.bindFramebuffer(i.FRAMEBUFFER,Ft.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Ft.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Ft.__webglMultisampledFramebuffer);let kt=D.texture.mipmaps;kt&&kt.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ft.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ft.__webglFramebuffer);for(let at=0;at<C.length;at++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(yt|=i.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(yt|=i.STENCIL_BUFFER_BIT)),bt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ft.__webglColorRenderbuffer[at]);let rt=n.get(C[at]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,rt,0)}i.blitFramebuffer(0,0,q,it,0,0,q,it,yt,i.NEAREST),l===!0&&(ot.length=0,nt.length=0,ot.push(i.COLOR_ATTACHMENT0+at),D.depthBuffer&&D.resolveDepthBuffer===!1&&(ot.push(st),nt.push(st),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,nt)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ot))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),bt)for(let at=0;at<C.length;at++){e.bindFramebuffer(i.FRAMEBUFFER,Ft.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.RENDERBUFFER,Ft.__webglColorRenderbuffer[at]);let rt=n.get(C[at]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Ft.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.TEXTURE_2D,rt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ft.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&l){let C=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[C])}}}function pt(D){return Math.min(s.maxSamples,D.samples)}function vt(D){let C=n.get(D);return D.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function wt(D){let C=o.render.frame;h.get(D)!==C&&(h.set(D,C),D.update())}function jt(D,C){let q=D.colorSpace,it=D.format,yt=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||q!==cr&&q!==ms&&(Re.getTransfer(q)===ke?(it!==ci||yt!==Ti)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",q)),C}function Nt(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=L,this.resetTextureUnits=R,this.setTexture2D=H,this.setTexture2DArray=N,this.setTexture3D=G,this.setTextureCube=V,this.rebindTextures=Tt,this.setupRenderTarget=P,this.updateRenderTargetMipmap=$,this.updateMultisampleRenderTarget=tt,this.setupDepthRenderbuffer=Dt,this.setupFrameBufferTexture=gt,this.useMultisampledRTT=vt}function B2(i,t){function e(n,s=ms){let r,o=Re.getTransfer(s);if(n===Ti)return i.UNSIGNED_BYTE;if(n===Fc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===kc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===nf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===sf)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===tf)return i.BYTE;if(n===ef)return i.SHORT;if(n===Ao)return i.UNSIGNED_SHORT;if(n===Nc)return i.INT;if(n===ks)return i.UNSIGNED_INT;if(n===Wi)return i.FLOAT;if(n===Co)return i.HALF_FLOAT;if(n===rf)return i.ALPHA;if(n===of)return i.RGB;if(n===ci)return i.RGBA;if(n===uo)return i.DEPTH_COMPONENT;if(n===Io)return i.DEPTH_STENCIL;if(n===af)return i.RED;if(n===Oc)return i.RED_INTEGER;if(n===lf)return i.RG;if(n===Bc)return i.RG_INTEGER;if(n===zc)return i.RGBA_INTEGER;if(n===Ya||n===Za||n===$a||n===Ja)if(o===ke)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ya)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Za)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===$a)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ja)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ya)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Za)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===$a)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ja)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Vc||n===Gc||n===Hc||n===Wc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Vc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Gc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Hc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Wc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Xc||n===qc||n===Yc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Xc||n===qc)return o===ke?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Yc)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Zc||n===$c||n===Jc||n===jc||n===Kc||n===Qc||n===th||n===eh||n===nh||n===ih||n===sh||n===rh||n===oh||n===ah)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Zc)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===$c)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Jc)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===jc)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Kc)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Qc)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===th)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===eh)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===nh)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ih)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===sh)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===rh)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===oh)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ah)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===lh||n===ch||n===hh)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===lh)return o===ke?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ch)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===hh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===uh||n===fh||n===dh||n===ph)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===uh)return r.COMPRESSED_RED_RGTC1_EXT;if(n===fh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===dh)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ph)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ro?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var z2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,V2=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Pf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Ra(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Oe({vertexShader:z2,fragmentShader:V2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new De(new Dn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Lf=class extends cs{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,m=null,y=typeof XRWebGLBinding<"u",p=new Pf,g={},x=e.getContextAttributes(),w=null,M=null,A=[],E=[],_=new Mt,S=null,v=new Xe;v.viewport=new Te;let b=new Xe;b.viewport=new Te;let T=[v,b],R=new wc,L=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let Z=A[Y];return Z===void 0&&(Z=new xo,A[Y]=Z),Z.getTargetRaySpace()},this.getControllerGrip=function(Y){let Z=A[Y];return Z===void 0&&(Z=new xo,A[Y]=Z),Z.getGripSpace()},this.getHand=function(Y){let Z=A[Y];return Z===void 0&&(Z=new xo,A[Y]=Z),Z.getHandSpace()};function H(Y){let Z=E.indexOf(Y.inputSource);if(Z===-1)return;let gt=A[Z];gt!==void 0&&(gt.update(Y.inputSource,Y.frame,c||o),gt.dispatchEvent({type:Y.type,data:Y.inputSource}))}function N(){s.removeEventListener("select",H),s.removeEventListener("selectstart",H),s.removeEventListener("selectend",H),s.removeEventListener("squeeze",H),s.removeEventListener("squeezestart",H),s.removeEventListener("squeezeend",H),s.removeEventListener("end",N),s.removeEventListener("inputsourceschange",G);for(let Y=0;Y<A.length;Y++){let Z=E[Y];Z!==null&&(E[Y]=null,A[Y].disconnect(Z))}L=null,z=null,p.reset();for(let Y in g)delete g[Y];t.setRenderTarget(w),f=null,d=null,u=null,s=null,M=null,ht.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(_.width,_.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&y&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(w=t.getRenderTarget(),s.addEventListener("select",H),s.addEventListener("selectstart",H),s.addEventListener("selectend",H),s.addEventListener("squeeze",H),s.addEventListener("squeezestart",H),s.addEventListener("squeezeend",H),s.addEventListener("end",N),s.addEventListener("inputsourceschange",G),x.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(_),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let gt=null,At=null,Lt=null;x.depth&&(Lt=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,gt=x.stencil?Io:uo,At=x.stencil?Ro:ks);let Dt={colorFormat:e.RGBA8,depthFormat:Lt,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Dt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),M=new Bi(d.textureWidth,d.textureHeight,{format:ci,type:Ti,depthTexture:new Ca(d.textureWidth,d.textureHeight,At,void 0,void 0,void 0,void 0,void 0,void 0,gt),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let gt={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,gt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new Bi(f.framebufferWidth,f.framebufferHeight,{format:ci,type:Ti,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),ht.setContext(s),ht.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function G(Y){for(let Z=0;Z<Y.removed.length;Z++){let gt=Y.removed[Z],At=E.indexOf(gt);At>=0&&(E[At]=null,A[At].disconnect(gt))}for(let Z=0;Z<Y.added.length;Z++){let gt=Y.added[Z],At=E.indexOf(gt);if(At===-1){for(let Dt=0;Dt<A.length;Dt++)if(Dt>=E.length){E.push(gt),At=Dt;break}else if(E[Dt]===null){E[Dt]=gt,At=Dt;break}if(At===-1)break}let Lt=A[At];Lt&&Lt.connect(gt)}}let V=new B,X=new B;function F(Y,Z,gt){V.setFromMatrixPosition(Z.matrixWorld),X.setFromMatrixPosition(gt.matrixWorld);let At=V.distanceTo(X),Lt=Z.projectionMatrix.elements,Dt=gt.projectionMatrix.elements,Tt=Lt[14]/(Lt[10]-1),P=Lt[14]/(Lt[10]+1),$=(Lt[9]+1)/Lt[5],ot=(Lt[9]-1)/Lt[5],nt=(Lt[8]-1)/Lt[0],tt=(Dt[8]+1)/Dt[0],pt=Tt*nt,vt=Tt*tt,wt=At/(-nt+tt),jt=wt*-nt;if(Z.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(jt),Y.translateZ(wt),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),Lt[10]===-1)Y.projectionMatrix.copy(Z.projectionMatrix),Y.projectionMatrixInverse.copy(Z.projectionMatrixInverse);else{let Nt=Tt+wt,D=P+wt,C=pt-jt,q=vt+(At-jt),it=$*P/D*Nt,yt=ot*P/D*Nt;Y.projectionMatrix.makePerspective(C,q,it,yt,Nt,D),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function U(Y,Z){Z===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(Z.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let Z=Y.near,gt=Y.far;p.texture!==null&&(p.depthNear>0&&(Z=p.depthNear),p.depthFar>0&&(gt=p.depthFar)),R.near=b.near=v.near=Z,R.far=b.far=v.far=gt,(L!==R.near||z!==R.far)&&(s.updateRenderState({depthNear:R.near,depthFar:R.far}),L=R.near,z=R.far),R.layers.mask=Y.layers.mask|6,v.layers.mask=R.layers.mask&3,b.layers.mask=R.layers.mask&5;let At=Y.parent,Lt=R.cameras;U(R,At);for(let Dt=0;Dt<Lt.length;Dt++)U(Lt[Dt],At);Lt.length===2?F(R,v,b):R.projectionMatrix.copy(v.projectionMatrix),O(Y,R,At)};function O(Y,Z,gt){gt===null?Y.matrix.copy(Z.matrixWorld):(Y.matrix.copy(gt.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(Z.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(Z.projectionMatrix),Y.projectionMatrixInverse.copy(Z.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=fo*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(Y){l=Y,d!==null&&(d.fixedFoveation=Y),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Y)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(R)},this.getCameraTexture=function(Y){return g[Y]};let et=null;function lt(Y,Z){if(h=Z.getViewerPose(c||o),m=Z,h!==null){let gt=h.views;f!==null&&(t.setRenderTargetFramebuffer(M,f.framebuffer),t.setRenderTarget(M));let At=!1;gt.length!==R.cameras.length&&(R.cameras.length=0,At=!0);for(let P=0;P<gt.length;P++){let $=gt[P],ot=null;if(f!==null)ot=f.getViewport($);else{let tt=u.getViewSubImage(d,$);ot=tt.viewport,P===0&&(t.setRenderTargetTextures(M,tt.colorTexture,tt.depthStencilTexture),t.setRenderTarget(M))}let nt=T[P];nt===void 0&&(nt=new Xe,nt.layers.enable(P),nt.viewport=new Te,T[P]=nt),nt.matrix.fromArray($.transform.matrix),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.projectionMatrix.fromArray($.projectionMatrix),nt.projectionMatrixInverse.copy(nt.projectionMatrix).invert(),nt.viewport.set(ot.x,ot.y,ot.width,ot.height),P===0&&(R.matrix.copy(nt.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),At===!0&&R.cameras.push(nt)}let Lt=s.enabledFeatures;if(Lt&&Lt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){u=n.getBinding();let P=u.getDepthInformation(gt[0]);P&&P.isValid&&P.texture&&p.init(P,s.renderState)}if(Lt&&Lt.includes("camera-access")&&y){t.state.unbindTexture(),u=n.getBinding();for(let P=0;P<gt.length;P++){let $=gt[P].camera;if($){let ot=g[$];ot||(ot=new Ra,g[$]=ot);let nt=u.getCameraImage($);ot.sourceTexture=nt}}}}for(let gt=0;gt<A.length;gt++){let At=E[gt],Lt=A[gt];At!==null&&Lt!==void 0&&Lt.update(At,Z,c||o)}et&&et(Y,Z),Z.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Z}),m=null}let ht=new V0;ht.setAnimationLoop(lt),this.setAnimationLoop=function(Y){et=Y},this.dispose=function(){}}},Mr=new Zn,G2=new Ie;function H2(i,t){function e(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function n(p,g){g.color.getRGB(p.fogColor.value,pf(i)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function s(p,g,x,w,M){g.isMeshBasicMaterial||g.isMeshLambertMaterial?r(p,g):g.isMeshToonMaterial?(r(p,g),u(p,g)):g.isMeshPhongMaterial?(r(p,g),h(p,g)):g.isMeshStandardMaterial?(r(p,g),d(p,g),g.isMeshPhysicalMaterial&&f(p,g,M)):g.isMeshMatcapMaterial?(r(p,g),m(p,g)):g.isMeshDepthMaterial?r(p,g):g.isMeshDistanceMaterial?(r(p,g),y(p,g)):g.isMeshNormalMaterial?r(p,g):g.isLineBasicMaterial?(o(p,g),g.isLineDashedMaterial&&a(p,g)):g.isPointsMaterial?l(p,g,x,w):g.isSpriteMaterial?c(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,e(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===je&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,e(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===je&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,e(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,e(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);let x=t.get(g),w=x.envMap,M=x.envMapRotation;w&&(p.envMap.value=w,Mr.copy(M),Mr.x*=-1,Mr.y*=-1,Mr.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(Mr.y*=-1,Mr.z*=-1),p.envMapRotation.value.setFromMatrix4(G2.makeRotationFromEuler(Mr)),p.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,p.aoMapTransform))}function o(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform))}function a(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function l(p,g,x,w){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*x,p.scale.value=w*.5,g.map&&(p.map.value=g.map,e(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function c(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function h(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function u(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function d(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function f(p,g,x){p.ior.value=g.ior,g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===je&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=x.texture,p.transmissionSamplerSize.value.set(x.width,x.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,g){g.matcap&&(p.matcap.value=g.matcap)}function y(p,g){let x=t.get(g).light;p.referencePosition.value.setFromMatrixPosition(x.matrixWorld),p.nearDistance.value=x.shadow.camera.near,p.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function W2(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(x,w){let M=w.program;n.uniformBlockBinding(x,M)}function c(x,w){let M=s[x.id];M===void 0&&(m(x),M=h(x),s[x.id]=M,x.addEventListener("dispose",p));let A=w.program;n.updateUBOMapping(x,A);let E=t.render.frame;r[x.id]!==E&&(d(x),r[x.id]=E)}function h(x){let w=u();x.__bindingPointIndex=w;let M=i.createBuffer(),A=x.__size,E=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,A,E),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,w,M),M}function u(){for(let x=0;x<a;x++)if(o.indexOf(x)===-1)return o.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(x){let w=s[x.id],M=x.uniforms,A=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let E=0,_=M.length;E<_;E++){let S=Array.isArray(M[E])?M[E]:[M[E]];for(let v=0,b=S.length;v<b;v++){let T=S[v];if(f(T,E,v,A)===!0){let R=T.__offset,L=Array.isArray(T.value)?T.value:[T.value],z=0;for(let H=0;H<L.length;H++){let N=L[H],G=y(N);typeof N=="number"||typeof N=="boolean"?(T.__data[0]=N,i.bufferSubData(i.UNIFORM_BUFFER,R+z,T.__data)):N.isMatrix3?(T.__data[0]=N.elements[0],T.__data[1]=N.elements[1],T.__data[2]=N.elements[2],T.__data[3]=0,T.__data[4]=N.elements[3],T.__data[5]=N.elements[4],T.__data[6]=N.elements[5],T.__data[7]=0,T.__data[8]=N.elements[6],T.__data[9]=N.elements[7],T.__data[10]=N.elements[8],T.__data[11]=0):(N.toArray(T.__data,z),z+=G.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,R,T.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(x,w,M,A){let E=x.value,_=w+"_"+M;if(A[_]===void 0)return typeof E=="number"||typeof E=="boolean"?A[_]=E:A[_]=E.clone(),!0;{let S=A[_];if(typeof E=="number"||typeof E=="boolean"){if(S!==E)return A[_]=E,!0}else if(S.equals(E)===!1)return S.copy(E),!0}return!1}function m(x){let w=x.uniforms,M=0,A=16;for(let _=0,S=w.length;_<S;_++){let v=Array.isArray(w[_])?w[_]:[w[_]];for(let b=0,T=v.length;b<T;b++){let R=v[b],L=Array.isArray(R.value)?R.value:[R.value];for(let z=0,H=L.length;z<H;z++){let N=L[z],G=y(N),V=M%A,X=V%G.boundary,F=V+X;M+=X,F!==0&&A-F<G.storage&&(M+=A-F),R.__data=new Float32Array(G.storage/Float32Array.BYTES_PER_ELEMENT),R.__offset=M,M+=G.storage}}}let E=M%A;return E>0&&(M+=A-E),x.__size=M,x.__cache={},this}function y(x){let w={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(w.boundary=4,w.storage=4):x.isVector2?(w.boundary=8,w.storage=8):x.isVector3||x.isColor?(w.boundary=16,w.storage=12):x.isVector4?(w.boundary=16,w.storage=16):x.isMatrix3?(w.boundary=48,w.storage=48):x.isMatrix4?(w.boundary=64,w.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),w}function p(x){let w=x.target;w.removeEventListener("dispose",p);let M=o.indexOf(w.__bindingPointIndex);o.splice(M,1),i.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function g(){for(let x in s)i.deleteBuffer(s[x]);o=[],s={},r={}}return{bind:l,update:c,dispose:g}}var Uo=class{constructor(t={}){let{canvas:e=l0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let m=new Uint32Array(4),y=new Int32Array(4),p=null,g=null,x=[],w=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ps,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let M=this,A=!1;this._outputColorSpace=Ln;let E=0,_=0,S=null,v=-1,b=null,T=new Te,R=new Te,L=null,z=new ce(0),H=0,N=e.width,G=e.height,V=1,X=null,F=null,U=new Te(0,0,N,G),O=new Te(0,0,N,G),et=!1,lt=new _o,ht=!1,Y=!1,Z=new Ie,gt=new B,At=new Te,Lt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Dt=!1;function Tt(){return S===null?V:1}let P=n;function $(I,K){return e.getContext(I,K)}try{let I={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",It,!1),e.addEventListener("webglcontextrestored",Pt,!1),e.addEventListener("webglcontextcreationerror",Rt,!1),P===null){let K="webgl2";if(P=$(K,I),P===null)throw $(K)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(I){throw console.error("THREE.WebGLRenderer: "+I.message),I}let ot,nt,tt,pt,vt,wt,jt,Nt,D,C,q,it,yt,st,Ft,bt,kt,at,rt,ct,Et,J,Ct,Ot;function W(){ot=new l_(P),ot.init(),J=new B2(P,ot),nt=new e_(P,ot,t,J),tt=new k2(P,ot),nt.reversedDepthBuffer&&d&&tt.buffers.depth.setReversed(!0),pt=new u_(P),vt=new S2,wt=new O2(P,ot,tt,vt,nt,J,pt),jt=new i_(M),Nt=new a_(M),D=new yy(P),Ct=new Qv(P,D),C=new c_(P,D,pt,Ct),q=new d_(P,C,D,pt),rt=new f_(P,nt,wt),bt=new n_(vt),it=new w2(M,jt,Nt,ot,nt,Ct,bt),yt=new H2(M,vt),st=new E2,Ft=new L2(ot),at=new Kv(M,jt,Nt,tt,q,f,l),kt=new N2(M,q,nt),Ot=new W2(P,pt,nt,tt),ct=new t_(P,ot,pt),Et=new h_(P,ot,pt),pt.programs=it.programs,M.capabilities=nt,M.extensions=ot,M.properties=vt,M.renderLists=st,M.shadowMap=kt,M.state=tt,M.info=pt}W();let St=new Lf(M,P);this.xr=St,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let I=ot.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=ot.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(I){I!==void 0&&(V=I,this.setSize(N,G,!1))},this.getSize=function(I){return I.set(N,G)},this.setSize=function(I,K,ft=!0){if(St.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}N=I,G=K,e.width=Math.floor(I*V),e.height=Math.floor(K*V),ft===!0&&(e.style.width=I+"px",e.style.height=K+"px"),this.setViewport(0,0,I,K)},this.getDrawingBufferSize=function(I){return I.set(N*V,G*V).floor()},this.setDrawingBufferSize=function(I,K,ft){N=I,G=K,V=ft,e.width=Math.floor(I*ft),e.height=Math.floor(K*ft),this.setViewport(0,0,I,K)},this.getCurrentViewport=function(I){return I.copy(T)},this.getViewport=function(I){return I.copy(U)},this.setViewport=function(I,K,ft,ut){I.isVector4?U.set(I.x,I.y,I.z,I.w):U.set(I,K,ft,ut),tt.viewport(T.copy(U).multiplyScalar(V).round())},this.getScissor=function(I){return I.copy(O)},this.setScissor=function(I,K,ft,ut){I.isVector4?O.set(I.x,I.y,I.z,I.w):O.set(I,K,ft,ut),tt.scissor(R.copy(O).multiplyScalar(V).round())},this.getScissorTest=function(){return et},this.setScissorTest=function(I){tt.setScissorTest(et=I)},this.setOpaqueSort=function(I){X=I},this.setTransparentSort=function(I){F=I},this.getClearColor=function(I){return I.copy(at.getClearColor())},this.setClearColor=function(){at.setClearColor(...arguments)},this.getClearAlpha=function(){return at.getClearAlpha()},this.setClearAlpha=function(){at.setClearAlpha(...arguments)},this.clear=function(I=!0,K=!0,ft=!0){let ut=0;if(I){let Q=!1;if(S!==null){let Ut=S.texture.format;Q=Ut===zc||Ut===Bc||Ut===Oc}if(Q){let Ut=S.texture.type,Ht=Ut===Ti||Ut===ks||Ut===Ao||Ut===Ro||Ut===Fc||Ut===kc,$t=at.getClearColor(),Xt=at.getClearAlpha(),j=$t.r,xt=$t.g,k=$t.b;Ht?(m[0]=j,m[1]=xt,m[2]=k,m[3]=Xt,P.clearBufferuiv(P.COLOR,0,m)):(y[0]=j,y[1]=xt,y[2]=k,y[3]=Xt,P.clearBufferiv(P.COLOR,0,y))}else ut|=P.COLOR_BUFFER_BIT}K&&(ut|=P.DEPTH_BUFFER_BIT),ft&&(ut|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(ut)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",It,!1),e.removeEventListener("webglcontextrestored",Pt,!1),e.removeEventListener("webglcontextcreationerror",Rt,!1),at.dispose(),st.dispose(),Ft.dispose(),vt.dispose(),jt.dispose(),Nt.dispose(),q.dispose(),Ct.dispose(),Ot.dispose(),it.dispose(),St.dispose(),St.removeEventListener("sessionstart",ue),St.removeEventListener("sessionend",Xn),On.stop()};function It(I){I.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function Pt(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;let I=pt.autoReset,K=kt.enabled,ft=kt.autoUpdate,ut=kt.needsUpdate,Q=kt.type;W(),pt.autoReset=I,kt.enabled=K,kt.autoUpdate=ft,kt.needsUpdate=ut,kt.type=Q}function Rt(I){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function _t(I){let K=I.target;K.removeEventListener("dispose",_t),zt(K)}function zt(I){ie(I),vt.remove(I)}function ie(I){let K=vt.get(I).programs;K!==void 0&&(K.forEach(function(ft){it.releaseProgram(ft)}),I.isShaderMaterial&&it.releaseShaderCache(I))}this.renderBufferDirect=function(I,K,ft,ut,Q,Ut){K===null&&(K=Lt);let Ht=Q.isMesh&&Q.matrixWorld.determinant()<0,$t=zr(I,K,ft,ut,Q);tt.setMaterial(ut,Ht);let Xt=ft.index,j=1;if(ut.wireframe===!0){if(Xt=C.getWireframeAttribute(ft),Xt===void 0)return;j=2}let xt=ft.drawRange,k=ft.attributes.position,dt=xt.start*j,mt=(xt.start+xt.count)*j;Ut!==null&&(dt=Math.max(dt,Ut.start*j),mt=Math.min(mt,(Ut.start+Ut.count)*j)),Xt!==null?(dt=Math.max(dt,0),mt=Math.min(mt,Xt.count)):k!=null&&(dt=Math.max(dt,0),mt=Math.min(mt,k.count));let Jt=mt-dt;if(Jt<0||Jt===1/0)return;Ct.setup(Q,ut,$t,ft,Xt);let Kt,se=ct;if(Xt!==null&&(Kt=D.get(Xt),se=Et,se.setIndex(Kt)),Q.isMesh)ut.wireframe===!0?(tt.setLineWidth(ut.wireframeLinewidth*Tt()),se.setMode(P.LINES)):se.setMode(P.TRIANGLES);else if(Q.isLine){let Wt=ut.linewidth;Wt===void 0&&(Wt=1),tt.setLineWidth(Wt*Tt()),Q.isLineSegments?se.setMode(P.LINES):Q.isLineLoop?se.setMode(P.LINE_LOOP):se.setMode(P.LINE_STRIP)}else Q.isPoints?se.setMode(P.POINTS):Q.isSprite&&se.setMode(P.TRIANGLES);if(Q.isBatchedMesh)if(Q._multiDrawInstances!==null)po("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),se.renderMultiDrawInstances(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount,Q._multiDrawInstances);else if(ot.get("WEBGL_multi_draw"))se.renderMultiDraw(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount);else{let Wt=Q._multiDrawStarts,fe=Q._multiDrawCounts,oe=Q._multiDrawCount,Ne=Xt?D.get(Xt).bytesPerElement:1,Ze=vt.get(ut).currentProgram.getUniforms();for(let Me=0;Me<oe;Me++)Ze.setValue(P,"_gl_DrawID",Me),se.render(Wt[Me]/Ne,fe[Me])}else if(Q.isInstancedMesh)se.renderInstances(dt,Jt,Q.count);else if(ft.isInstancedBufferGeometry){let Wt=ft._maxInstanceCount!==void 0?ft._maxInstanceCount:1/0,fe=Math.min(ft.instanceCount,Wt);se.renderInstances(dt,Jt,fe)}else se.render(dt,Jt)};function _e(I,K,ft){I.transparent===!0&&I.side===Sn&&I.forceSinglePass===!1?(I.side=je,I.needsUpdate=!0,Di(I,K,ft),I.side=ls,I.needsUpdate=!0,Di(I,K,ft),I.side=Sn):Di(I,K,ft)}this.compile=function(I,K,ft=null){ft===null&&(ft=I),g=Ft.get(ft),g.init(K),w.push(g),ft.traverseVisible(function(Q){Q.isLight&&Q.layers.test(K.layers)&&(g.pushLight(Q),Q.castShadow&&g.pushShadow(Q))}),I!==ft&&I.traverseVisible(function(Q){Q.isLight&&Q.layers.test(K.layers)&&(g.pushLight(Q),Q.castShadow&&g.pushShadow(Q))}),g.setupLights();let ut=new Set;return I.traverse(function(Q){if(!(Q.isMesh||Q.isPoints||Q.isLine||Q.isSprite))return;let Ut=Q.material;if(Ut)if(Array.isArray(Ut))for(let Ht=0;Ht<Ut.length;Ht++){let $t=Ut[Ht];_e($t,ft,Q),ut.add($t)}else _e(Ut,ft,Q),ut.add(Ut)}),g=w.pop(),ut},this.compileAsync=function(I,K,ft=null){let ut=this.compile(I,K,ft);return new Promise(Q=>{function Ut(){if(ut.forEach(function(Ht){vt.get(Ht).currentProgram.isReady()&&ut.delete(Ht)}),ut.size===0){Q(I);return}setTimeout(Ut,10)}ot.get("KHR_parallel_shader_compile")!==null?Ut():setTimeout(Ut,10)})};let le=null;function pe(I){le&&le(I)}function ue(){On.stop()}function Xn(){On.start()}let On=new V0;On.setAnimationLoop(pe),typeof self<"u"&&On.setContext(self),this.setAnimationLoop=function(I){le=I,St.setAnimationLoop(I),I===null?On.stop():On.start()},St.addEventListener("sessionstart",ue),St.addEventListener("sessionend",Xn),this.render=function(I,K){if(K!==void 0&&K.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),K.parent===null&&K.matrixWorldAutoUpdate===!0&&K.updateMatrixWorld(),St.enabled===!0&&St.isPresenting===!0&&(St.cameraAutoUpdate===!0&&St.updateCamera(K),K=St.getCamera()),I.isScene===!0&&I.onBeforeRender(M,I,K,S),g=Ft.get(I,w.length),g.init(K),w.push(g),Z.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),lt.setFromProjectionMatrix(Z,wi,K.reversedDepth),Y=this.localClippingEnabled,ht=bt.init(this.clippingPlanes,Y),p=st.get(I,x.length),p.init(),x.push(p),St.enabled===!0&&St.isPresenting===!0){let Ut=M.xr.getDepthSensingMesh();Ut!==null&&Bn(Ut,K,-1/0,M.sortObjects)}Bn(I,K,0,M.sortObjects),p.finish(),M.sortObjects===!0&&p.sort(X,F),Dt=St.enabled===!1||St.isPresenting===!1||St.hasDepthSensing()===!1,Dt&&at.addToRenderList(p,I),this.info.render.frame++,ht===!0&&bt.beginShadows();let ft=g.state.shadowsArray;kt.render(ft,I,K),ht===!0&&bt.endShadows(),this.info.autoReset===!0&&this.info.reset();let ut=p.opaque,Q=p.transmissive;if(g.setupLights(),K.isArrayCamera){let Ut=K.cameras;if(Q.length>0)for(let Ht=0,$t=Ut.length;Ht<$t;Ht++){let Xt=Ut[Ht];be(ut,Q,I,Xt)}Dt&&at.render(I);for(let Ht=0,$t=Ut.length;Ht<$t;Ht++){let Xt=Ut[Ht];Ys(p,I,Xt,Xt.viewport)}}else Q.length>0&&be(ut,Q,I,K),Dt&&at.render(I),Ys(p,I,K);S!==null&&_===0&&(wt.updateMultisampleRenderTarget(S),wt.updateRenderTargetMipmap(S)),I.isScene===!0&&I.onAfterRender(M,I,K),Ct.resetDefaultState(),v=-1,b=null,w.pop(),w.length>0?(g=w[w.length-1],ht===!0&&bt.setGlobalState(M.clippingPlanes,g.state.camera)):g=null,x.pop(),x.length>0?p=x[x.length-1]:p=null};function Bn(I,K,ft,ut){if(I.visible===!1)return;if(I.layers.test(K.layers)){if(I.isGroup)ft=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(K);else if(I.isLight)g.pushLight(I),I.castShadow&&g.pushShadow(I);else if(I.isSprite){if(!I.frustumCulled||lt.intersectsSprite(I)){ut&&At.setFromMatrixPosition(I.matrixWorld).applyMatrix4(Z);let Ht=q.update(I),$t=I.material;$t.visible&&p.push(I,Ht,$t,ft,At.z,null)}}else if((I.isMesh||I.isLine||I.isPoints)&&(!I.frustumCulled||lt.intersectsObject(I))){let Ht=q.update(I),$t=I.material;if(ut&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),At.copy(I.boundingSphere.center)):(Ht.boundingSphere===null&&Ht.computeBoundingSphere(),At.copy(Ht.boundingSphere.center)),At.applyMatrix4(I.matrixWorld).applyMatrix4(Z)),Array.isArray($t)){let Xt=Ht.groups;for(let j=0,xt=Xt.length;j<xt;j++){let k=Xt[j],dt=$t[k.materialIndex];dt&&dt.visible&&p.push(I,Ht,dt,ft,At.z,k)}}else $t.visible&&p.push(I,Ht,$t,ft,At.z,null)}}let Ut=I.children;for(let Ht=0,$t=Ut.length;Ht<$t;Ht++)Bn(Ut[Ht],K,ft,ut)}function Ys(I,K,ft,ut){let Q=I.opaque,Ut=I.transmissive,Ht=I.transparent;g.setupLightsView(ft),ht===!0&&bt.setGlobalState(M.clippingPlanes,ft),ut&&tt.viewport(T.copy(ut)),Q.length>0&&ii(Q,K,ft),Ut.length>0&&ii(Ut,K,ft),Ht.length>0&&ii(Ht,K,ft),tt.buffers.depth.setTest(!0),tt.buffers.depth.setMask(!0),tt.buffers.color.setMask(!0),tt.setPolygonOffset(!1)}function be(I,K,ft,ut){if((ft.isScene===!0?ft.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[ut.id]===void 0&&(g.state.transmissionRenderTarget[ut.id]=new Bi(1,1,{generateMipmaps:!0,type:ot.has("EXT_color_buffer_half_float")||ot.has("EXT_color_buffer_float")?Co:Ti,minFilter:Fs,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Re.workingColorSpace}));let Ut=g.state.transmissionRenderTarget[ut.id],Ht=ut.viewport||T;Ut.setSize(Ht.z*M.transmissionResolutionScale,Ht.w*M.transmissionResolutionScale);let $t=M.getRenderTarget(),Xt=M.getActiveCubeFace(),j=M.getActiveMipmapLevel();M.setRenderTarget(Ut),M.getClearColor(z),H=M.getClearAlpha(),H<1&&M.setClearColor(16777215,.5),M.clear(),Dt&&at.render(ft);let xt=M.toneMapping;M.toneMapping=ps;let k=ut.viewport;if(ut.viewport!==void 0&&(ut.viewport=void 0),g.setupLightsView(ut),ht===!0&&bt.setGlobalState(M.clippingPlanes,ut),ii(I,ft,ut),wt.updateMultisampleRenderTarget(Ut),wt.updateRenderTargetMipmap(Ut),ot.has("WEBGL_multisampled_render_to_texture")===!1){let dt=!1;for(let mt=0,Jt=K.length;mt<Jt;mt++){let Kt=K[mt],se=Kt.object,Wt=Kt.geometry,fe=Kt.material,oe=Kt.group;if(fe.side===Sn&&se.layers.test(ut.layers)){let Ne=fe.side;fe.side=je,fe.needsUpdate=!0,Ke(se,ft,ut,Wt,fe,oe),fe.side=Ne,fe.needsUpdate=!0,dt=!0}}dt===!0&&(wt.updateMultisampleRenderTarget(Ut),wt.updateRenderTargetMipmap(Ut))}M.setRenderTarget($t,Xt,j),M.setClearColor(z,H),k!==void 0&&(ut.viewport=k),M.toneMapping=xt}function ii(I,K,ft){let ut=K.isScene===!0?K.overrideMaterial:null;for(let Q=0,Ut=I.length;Q<Ut;Q++){let Ht=I[Q],$t=Ht.object,Xt=Ht.geometry,j=Ht.group,xt=Ht.material;xt.allowOverride===!0&&ut!==null&&(xt=ut),$t.layers.test(ft.layers)&&Ke($t,K,ft,Xt,xt,j)}}function Ke(I,K,ft,ut,Q,Ut){I.onBeforeRender(M,K,ft,ut,Q,Ut),I.modelViewMatrix.multiplyMatrices(ft.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),Q.onBeforeRender(M,K,ft,ut,I,Ut),Q.transparent===!0&&Q.side===Sn&&Q.forceSinglePass===!1?(Q.side=je,Q.needsUpdate=!0,M.renderBufferDirect(ft,K,ut,Q,I,Ut),Q.side=ls,Q.needsUpdate=!0,M.renderBufferDirect(ft,K,ut,Q,I,Ut),Q.side=Sn):M.renderBufferDirect(ft,K,ut,Q,I,Ut),I.onAfterRender(M,K,ft,ut,Q,Ut)}function Di(I,K,ft){K.isScene!==!0&&(K=Lt);let ut=vt.get(I),Q=g.state.lights,Ut=g.state.shadowsArray,Ht=Q.state.version,$t=it.getParameters(I,Q.state,Ut,K,ft),Xt=it.getProgramCacheKey($t),j=ut.programs;ut.environment=I.isMeshStandardMaterial?K.environment:null,ut.fog=K.fog,ut.envMap=(I.isMeshStandardMaterial?Nt:jt).get(I.envMap||ut.environment),ut.envMapRotation=ut.environment!==null&&I.envMap===null?K.environmentRotation:I.envMapRotation,j===void 0&&(I.addEventListener("dispose",_t),j=new Map,ut.programs=j);let xt=j.get(Xt);if(xt!==void 0){if(ut.currentProgram===xt&&ut.lightsStateVersion===Ht)return Ni(I,$t),xt}else $t.uniforms=it.getUniforms(I),I.onBeforeCompile($t,M),xt=it.acquireProgram($t,Xt),j.set(Xt,xt),ut.uniforms=$t.uniforms;let k=ut.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(k.clippingPlanes=bt.uniform),Ni(I,$t),ut.needsLights=Vr(I),ut.lightsStateVersion=Ht,ut.needsLights&&(k.ambientLightColor.value=Q.state.ambient,k.lightProbe.value=Q.state.probe,k.directionalLights.value=Q.state.directional,k.directionalLightShadows.value=Q.state.directionalShadow,k.spotLights.value=Q.state.spot,k.spotLightShadows.value=Q.state.spotShadow,k.rectAreaLights.value=Q.state.rectArea,k.ltc_1.value=Q.state.rectAreaLTC1,k.ltc_2.value=Q.state.rectAreaLTC2,k.pointLights.value=Q.state.point,k.pointLightShadows.value=Q.state.pointShadow,k.hemisphereLights.value=Q.state.hemi,k.directionalShadowMap.value=Q.state.directionalShadowMap,k.directionalShadowMatrix.value=Q.state.directionalShadowMatrix,k.spotShadowMap.value=Q.state.spotShadowMap,k.spotLightMatrix.value=Q.state.spotLightMatrix,k.spotLightMap.value=Q.state.spotLightMap,k.pointShadowMap.value=Q.state.pointShadowMap,k.pointShadowMatrix.value=Q.state.pointShadowMatrix),ut.currentProgram=xt,ut.uniformsList=null,xt}function Ui(I){if(I.uniformsList===null){let K=I.currentProgram.getUniforms();I.uniformsList=Do.seqWithValue(K.seq,I.uniforms)}return I.uniformsList}function Ni(I,K){let ft=vt.get(I);ft.outputColorSpace=K.outputColorSpace,ft.batching=K.batching,ft.batchingColor=K.batchingColor,ft.instancing=K.instancing,ft.instancingColor=K.instancingColor,ft.instancingMorph=K.instancingMorph,ft.skinning=K.skinning,ft.morphTargets=K.morphTargets,ft.morphNormals=K.morphNormals,ft.morphColors=K.morphColors,ft.morphTargetsCount=K.morphTargetsCount,ft.numClippingPlanes=K.numClippingPlanes,ft.numIntersection=K.numClipIntersection,ft.vertexAlphas=K.vertexAlphas,ft.vertexTangents=K.vertexTangents,ft.toneMapping=K.toneMapping}function zr(I,K,ft,ut,Q){K.isScene!==!0&&(K=Lt),wt.resetTextureUnits();let Ut=K.fog,Ht=ut.isMeshStandardMaterial?K.environment:null,$t=S===null?M.outputColorSpace:S.isXRRenderTarget===!0?S.texture.colorSpace:cr,Xt=(ut.isMeshStandardMaterial?Nt:jt).get(ut.envMap||Ht),j=ut.vertexColors===!0&&!!ft.attributes.color&&ft.attributes.color.itemSize===4,xt=!!ft.attributes.tangent&&(!!ut.normalMap||ut.anisotropy>0),k=!!ft.morphAttributes.position,dt=!!ft.morphAttributes.normal,mt=!!ft.morphAttributes.color,Jt=ps;ut.toneMapped&&(S===null||S.isXRRenderTarget===!0)&&(Jt=M.toneMapping);let Kt=ft.morphAttributes.position||ft.morphAttributes.normal||ft.morphAttributes.color,se=Kt!==void 0?Kt.length:0,Wt=vt.get(ut),fe=g.state.lights;if(ht===!0&&(Y===!0||I!==b)){let In=I===b&&ut.id===v;bt.setState(ut,I,In)}let oe=!1;ut.version===Wt.__version?(Wt.needsLights&&Wt.lightsStateVersion!==fe.state.version||Wt.outputColorSpace!==$t||Q.isBatchedMesh&&Wt.batching===!1||!Q.isBatchedMesh&&Wt.batching===!0||Q.isBatchedMesh&&Wt.batchingColor===!0&&Q.colorTexture===null||Q.isBatchedMesh&&Wt.batchingColor===!1&&Q.colorTexture!==null||Q.isInstancedMesh&&Wt.instancing===!1||!Q.isInstancedMesh&&Wt.instancing===!0||Q.isSkinnedMesh&&Wt.skinning===!1||!Q.isSkinnedMesh&&Wt.skinning===!0||Q.isInstancedMesh&&Wt.instancingColor===!0&&Q.instanceColor===null||Q.isInstancedMesh&&Wt.instancingColor===!1&&Q.instanceColor!==null||Q.isInstancedMesh&&Wt.instancingMorph===!0&&Q.morphTexture===null||Q.isInstancedMesh&&Wt.instancingMorph===!1&&Q.morphTexture!==null||Wt.envMap!==Xt||ut.fog===!0&&Wt.fog!==Ut||Wt.numClippingPlanes!==void 0&&(Wt.numClippingPlanes!==bt.numPlanes||Wt.numIntersection!==bt.numIntersection)||Wt.vertexAlphas!==j||Wt.vertexTangents!==xt||Wt.morphTargets!==k||Wt.morphNormals!==dt||Wt.morphColors!==mt||Wt.toneMapping!==Jt||Wt.morphTargetsCount!==se)&&(oe=!0):(oe=!0,Wt.__version=ut.version);let Ne=Wt.currentProgram;oe===!0&&(Ne=Di(ut,K,Q));let Ze=!1,Me=!1,ze=!1,we=Ne.getUniforms(),Rn=Wt.uniforms;if(tt.useProgram(Ne.program)&&(Ze=!0,Me=!0,ze=!0),ut.id!==v&&(v=ut.id,Me=!0),Ze||b!==I){tt.buffers.depth.getReversed()&&I.reversedDepth!==!0&&(I._reversedDepth=!0,I.updateProjectionMatrix()),we.setValue(P,"projectionMatrix",I.projectionMatrix),we.setValue(P,"viewMatrix",I.matrixWorldInverse);let zn=we.map.cameraPosition;zn!==void 0&&zn.setValue(P,gt.setFromMatrixPosition(I.matrixWorld)),nt.logarithmicDepthBuffer&&we.setValue(P,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(ut.isMeshPhongMaterial||ut.isMeshToonMaterial||ut.isMeshLambertMaterial||ut.isMeshBasicMaterial||ut.isMeshStandardMaterial||ut.isShaderMaterial)&&we.setValue(P,"isOrthographic",I.isOrthographicCamera===!0),b!==I&&(b=I,Me=!0,ze=!0)}if(Q.isSkinnedMesh){we.setOptional(P,Q,"bindMatrix"),we.setOptional(P,Q,"bindMatrixInverse");let In=Q.skeleton;In&&(In.boneTexture===null&&In.computeBoneTexture(),we.setValue(P,"boneTexture",In.boneTexture,wt))}Q.isBatchedMesh&&(we.setOptional(P,Q,"batchingTexture"),we.setValue(P,"batchingTexture",Q._matricesTexture,wt),we.setOptional(P,Q,"batchingIdTexture"),we.setValue(P,"batchingIdTexture",Q._indirectTexture,wt),we.setOptional(P,Q,"batchingColorTexture"),Q._colorsTexture!==null&&we.setValue(P,"batchingColorTexture",Q._colorsTexture,wt));let ln=ft.morphAttributes;if((ln.position!==void 0||ln.normal!==void 0||ln.color!==void 0)&&rt.update(Q,ft,Ne),(Me||Wt.receiveShadow!==Q.receiveShadow)&&(Wt.receiveShadow=Q.receiveShadow,we.setValue(P,"receiveShadow",Q.receiveShadow)),ut.isMeshGouraudMaterial&&ut.envMap!==null&&(Rn.envMap.value=Xt,Rn.flipEnvMap.value=Xt.isCubeTexture&&Xt.isRenderTargetTexture===!1?-1:1),ut.isMeshStandardMaterial&&ut.envMap===null&&K.environment!==null&&(Rn.envMapIntensity.value=K.environmentIntensity),Me&&(we.setValue(P,"toneMappingExposure",M.toneMappingExposure),Wt.needsLights&&Zs(Rn,ze),Ut&&ut.fog===!0&&yt.refreshFogUniforms(Rn,Ut),yt.refreshMaterialUniforms(Rn,ut,V,G,g.state.transmissionRenderTarget[I.id]),Do.upload(P,Ui(Wt),Rn,wt)),ut.isShaderMaterial&&ut.uniformsNeedUpdate===!0&&(Do.upload(P,Ui(Wt),Rn,wt),ut.uniformsNeedUpdate=!1),ut.isSpriteMaterial&&we.setValue(P,"center",Q.center),we.setValue(P,"modelViewMatrix",Q.modelViewMatrix),we.setValue(P,"normalMatrix",Q.normalMatrix),we.setValue(P,"modelMatrix",Q.matrixWorld),ut.isShaderMaterial||ut.isRawShaderMaterial){let In=ut.uniformsGroups;for(let zn=0,jh=In.length;zn<jh;zn++){let Js=In[zn];Ot.update(Js,Ne),Ot.bind(Js,Ne)}}return Ne}function Zs(I,K){I.ambientLightColor.needsUpdate=K,I.lightProbe.needsUpdate=K,I.directionalLights.needsUpdate=K,I.directionalLightShadows.needsUpdate=K,I.pointLights.needsUpdate=K,I.pointLightShadows.needsUpdate=K,I.spotLights.needsUpdate=K,I.spotLightShadows.needsUpdate=K,I.rectAreaLights.needsUpdate=K,I.hemisphereLights.needsUpdate=K}function Vr(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return _},this.getRenderTarget=function(){return S},this.setRenderTargetTextures=function(I,K,ft){let ut=vt.get(I);ut.__autoAllocateDepthBuffer=I.resolveDepthBuffer===!1,ut.__autoAllocateDepthBuffer===!1&&(ut.__useRenderToTexture=!1),vt.get(I.texture).__webglTexture=K,vt.get(I.depthTexture).__webglTexture=ut.__autoAllocateDepthBuffer?void 0:ft,ut.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(I,K){let ft=vt.get(I);ft.__webglFramebuffer=K,ft.__useDefaultFramebuffer=K===void 0};let $s=P.createFramebuffer();this.setRenderTarget=function(I,K=0,ft=0){S=I,E=K,_=ft;let ut=!0,Q=null,Ut=!1,Ht=!1;if(I){let Xt=vt.get(I);if(Xt.__useDefaultFramebuffer!==void 0)tt.bindFramebuffer(P.FRAMEBUFFER,null),ut=!1;else if(Xt.__webglFramebuffer===void 0)wt.setupRenderTarget(I);else if(Xt.__hasExternalTextures)wt.rebindTextures(I,vt.get(I.texture).__webglTexture,vt.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let k=I.depthTexture;if(Xt.__boundDepthTexture!==k){if(k!==null&&vt.has(k)&&(I.width!==k.image.width||I.height!==k.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");wt.setupDepthRenderbuffer(I)}}let j=I.texture;(j.isData3DTexture||j.isDataArrayTexture||j.isCompressedArrayTexture)&&(Ht=!0);let xt=vt.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(xt[K])?Q=xt[K][ft]:Q=xt[K],Ut=!0):I.samples>0&&wt.useMultisampledRTT(I)===!1?Q=vt.get(I).__webglMultisampledFramebuffer:Array.isArray(xt)?Q=xt[ft]:Q=xt,T.copy(I.viewport),R.copy(I.scissor),L=I.scissorTest}else T.copy(U).multiplyScalar(V).floor(),R.copy(O).multiplyScalar(V).floor(),L=et;if(ft!==0&&(Q=$s),tt.bindFramebuffer(P.FRAMEBUFFER,Q)&&ut&&tt.drawBuffers(I,Q),tt.viewport(T),tt.scissor(R),tt.setScissorTest(L),Ut){let Xt=vt.get(I.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+K,Xt.__webglTexture,ft)}else if(Ht){let Xt=K;for(let j=0;j<I.textures.length;j++){let xt=vt.get(I.textures[j]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+j,xt.__webglTexture,ft,Xt)}}else if(I!==null&&ft!==0){let Xt=vt.get(I.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Xt.__webglTexture,ft)}v=-1},this.readRenderTargetPixels=function(I,K,ft,ut,Q,Ut,Ht,$t=0){if(!(I&&I.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Xt=vt.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Ht!==void 0&&(Xt=Xt[Ht]),Xt){tt.bindFramebuffer(P.FRAMEBUFFER,Xt);try{let j=I.textures[$t],xt=j.format,k=j.type;if(!nt.textureFormatReadable(xt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!nt.textureTypeReadable(k)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}K>=0&&K<=I.width-ut&&ft>=0&&ft<=I.height-Q&&(I.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+$t),P.readPixels(K,ft,ut,Q,J.convert(xt),J.convert(k),Ut))}finally{let j=S!==null?vt.get(S).__webglFramebuffer:null;tt.bindFramebuffer(P.FRAMEBUFFER,j)}}},this.readRenderTargetPixelsAsync=async function(I,K,ft,ut,Q,Ut,Ht,$t=0){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Xt=vt.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Ht!==void 0&&(Xt=Xt[Ht]),Xt)if(K>=0&&K<=I.width-ut&&ft>=0&&ft<=I.height-Q){tt.bindFramebuffer(P.FRAMEBUFFER,Xt);let j=I.textures[$t],xt=j.format,k=j.type;if(!nt.textureFormatReadable(xt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!nt.textureTypeReadable(k))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let dt=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,dt),P.bufferData(P.PIXEL_PACK_BUFFER,Ut.byteLength,P.STREAM_READ),I.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+$t),P.readPixels(K,ft,ut,Q,J.convert(xt),J.convert(k),0);let mt=S!==null?vt.get(S).__webglFramebuffer:null;tt.bindFramebuffer(P.FRAMEBUFFER,mt);let Jt=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await c0(P,Jt,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,dt),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,Ut),P.deleteBuffer(dt),P.deleteSync(Jt),Ut}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(I,K=null,ft=0){let ut=Math.pow(2,-ft),Q=Math.floor(I.image.width*ut),Ut=Math.floor(I.image.height*ut),Ht=K!==null?K.x:0,$t=K!==null?K.y:0;wt.setTexture2D(I,0),P.copyTexSubImage2D(P.TEXTURE_2D,ft,0,0,Ht,$t,Q,Ut),tt.unbindTexture()};let yi=P.createFramebuffer(),xi=P.createFramebuffer();this.copyTextureToTexture=function(I,K,ft=null,ut=null,Q=0,Ut=null){Ut===null&&(Q!==0?(po("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Ut=Q,Q=0):Ut=0);let Ht,$t,Xt,j,xt,k,dt,mt,Jt,Kt=I.isCompressedTexture?I.mipmaps[Ut]:I.image;if(ft!==null)Ht=ft.max.x-ft.min.x,$t=ft.max.y-ft.min.y,Xt=ft.isBox3?ft.max.z-ft.min.z:1,j=ft.min.x,xt=ft.min.y,k=ft.isBox3?ft.min.z:0;else{let ln=Math.pow(2,-Q);Ht=Math.floor(Kt.width*ln),$t=Math.floor(Kt.height*ln),I.isDataArrayTexture?Xt=Kt.depth:I.isData3DTexture?Xt=Math.floor(Kt.depth*ln):Xt=1,j=0,xt=0,k=0}ut!==null?(dt=ut.x,mt=ut.y,Jt=ut.z):(dt=0,mt=0,Jt=0);let se=J.convert(K.format),Wt=J.convert(K.type),fe;K.isData3DTexture?(wt.setTexture3D(K,0),fe=P.TEXTURE_3D):K.isDataArrayTexture||K.isCompressedArrayTexture?(wt.setTexture2DArray(K,0),fe=P.TEXTURE_2D_ARRAY):(wt.setTexture2D(K,0),fe=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,K.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,K.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,K.unpackAlignment);let oe=P.getParameter(P.UNPACK_ROW_LENGTH),Ne=P.getParameter(P.UNPACK_IMAGE_HEIGHT),Ze=P.getParameter(P.UNPACK_SKIP_PIXELS),Me=P.getParameter(P.UNPACK_SKIP_ROWS),ze=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,Kt.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Kt.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,j),P.pixelStorei(P.UNPACK_SKIP_ROWS,xt),P.pixelStorei(P.UNPACK_SKIP_IMAGES,k);let we=I.isDataArrayTexture||I.isData3DTexture,Rn=K.isDataArrayTexture||K.isData3DTexture;if(I.isDepthTexture){let ln=vt.get(I),In=vt.get(K),zn=vt.get(ln.__renderTarget),jh=vt.get(In.__renderTarget);tt.bindFramebuffer(P.READ_FRAMEBUFFER,zn.__webglFramebuffer),tt.bindFramebuffer(P.DRAW_FRAMEBUFFER,jh.__webglFramebuffer);for(let Js=0;Js<Xt;Js++)we&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,vt.get(I).__webglTexture,Q,k+Js),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,vt.get(K).__webglTexture,Ut,Jt+Js)),P.blitFramebuffer(j,xt,Ht,$t,dt,mt,Ht,$t,P.DEPTH_BUFFER_BIT,P.NEAREST);tt.bindFramebuffer(P.READ_FRAMEBUFFER,null),tt.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(Q!==0||I.isRenderTargetTexture||vt.has(I)){let ln=vt.get(I),In=vt.get(K);tt.bindFramebuffer(P.READ_FRAMEBUFFER,yi),tt.bindFramebuffer(P.DRAW_FRAMEBUFFER,xi);for(let zn=0;zn<Xt;zn++)we?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,ln.__webglTexture,Q,k+zn):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,ln.__webglTexture,Q),Rn?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,In.__webglTexture,Ut,Jt+zn):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,In.__webglTexture,Ut),Q!==0?P.blitFramebuffer(j,xt,Ht,$t,dt,mt,Ht,$t,P.COLOR_BUFFER_BIT,P.NEAREST):Rn?P.copyTexSubImage3D(fe,Ut,dt,mt,Jt+zn,j,xt,Ht,$t):P.copyTexSubImage2D(fe,Ut,dt,mt,j,xt,Ht,$t);tt.bindFramebuffer(P.READ_FRAMEBUFFER,null),tt.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else Rn?I.isDataTexture||I.isData3DTexture?P.texSubImage3D(fe,Ut,dt,mt,Jt,Ht,$t,Xt,se,Wt,Kt.data):K.isCompressedArrayTexture?P.compressedTexSubImage3D(fe,Ut,dt,mt,Jt,Ht,$t,Xt,se,Kt.data):P.texSubImage3D(fe,Ut,dt,mt,Jt,Ht,$t,Xt,se,Wt,Kt):I.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,Ut,dt,mt,Ht,$t,se,Wt,Kt.data):I.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,Ut,dt,mt,Kt.width,Kt.height,se,Kt.data):P.texSubImage2D(P.TEXTURE_2D,Ut,dt,mt,Ht,$t,se,Wt,Kt);P.pixelStorei(P.UNPACK_ROW_LENGTH,oe),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Ne),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Ze),P.pixelStorei(P.UNPACK_SKIP_ROWS,Me),P.pixelStorei(P.UNPACK_SKIP_IMAGES,ze),Ut===0&&K.generateMipmaps&&P.generateMipmap(fe),tt.unbindTexture()},this.initRenderTarget=function(I){vt.get(I).__webglFramebuffer===void 0&&wt.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?wt.setTextureCube(I,0):I.isData3DTexture?wt.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?wt.setTexture2DArray(I,0):wt.setTexture2D(I,0),tt.unbindTexture()},this.resetState=function(){E=0,_=0,S=null,tt.reset(),Ct.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return wi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Re._getDrawingBufferColorSpace(t),e.unpackColorSpace=Re._getUnpackColorSpace()}};var Ei=Math.PI,Ai=Math.sin,gs=Math.cos,bh=B,Os=(i,t,e)=>gn.smoothstep(i,t,e);function _h(i,t,e,n,s,r){let o=[],a=[],l=[];for(let u=0;u<=e;u++)for(let d=0;d<=n;d++){let f=u/e,m=d/n,y=s(f,2*m-1);if(o.push(y.x,y.y,y.z),a.push(f,m),u&&d){let p=u*(n+1)+d;l.push(p-n-2,p-1,p,p-n-2,p,p-n-1)}}let c=new me;c.setAttribute("position",new ee(o,3)),c.setAttribute("uv",new ee(a,2)),c.setIndex(l),c.computeVertexNormals();let h=new De(c,t);return h.renderOrder=r,i.add(h),h}function X2(i){return new Oe({side:Sn,transparent:!0,depthWrite:!0,uniforms:{unwind:{value:0},opacity:{value:1},part:{value:i}},vertexShader:`
      varying vec3 N, eye;
      varying vec2 st;
      uniform float part, unwind;
      void main(){
        vec3 p=position;
        if(part<.5){
          float crease=smoothstep(-.22,.012,unwind-uv.x);
          float lift=crease*unwind;
          p.xz*=1.+.15*lift;
          p.y+=lift*(.17*sin(uv.x*21.+unwind*9.)-.27);
        }
        vec4 mv=modelViewMatrix*vec4(p,1.);
        N=normalMatrix*normal;
        eye=-mv.xyz;
        st=uv;
        gl_Position=projectionMatrix*mv;
      }
    `,fragmentShader:`
      varying vec3 N,eye;
      varying vec2 st;
      uniform float part,unwind,opacity;
      void main(){
        if(part<.5 && st.x<unwind)discard;
        vec3 e=normalize(eye),n=normalize(N);
        if(dot(n,e)<0.)n=-n;
        vec3 l=normalize(vec3(-.61,.83,.72));
        vec3 k=normalize(vec3(.71,.21,.68));
        float nl=max(0.,dot(n,l));
        float rim=pow(clamp(1.-dot(n,e),0.,1.),2.);
        float shine=pow(max(0.,dot(n,normalize(l+e))),26.);
        float fold=pow(max(0.,dot(n,normalize(k+e))),48.);
        float range=min(st.y,1.-st.y);
        float aa=clamp(.7*fwidth(st.y),.001,.17);
        float width=part<.5?.058:(part<1.5?.045:.052);
        float edge=1.-smoothstep(width-aa,width+aa,range);
        float stitch=1.-smoothstep(.003,.009+aa*.7,abs(range-width*1.62));
        edge=max(edge,.29*stitch);
        float occlusion=1.;
        if(part>.5 && part<1.5)
          occlusion=(.58+.42*smoothstep(0.,.22,st.x))*(1.-.54*smoothstep(.5,.69,st.x));
        if(part>1.5 && part<2.5)occlusion=.59+.41*smoothstep(.10,.38,st.x);
        if(part<.5)occlusion=.66+.34*smoothstep(.05,.13,st.x);
        float pile=.975+.025*sin(337.*st.y+12.*sin(9.*st.x))*(1.-smoothstep(.003,.024,aa));
        vec3 velvet=vec3(.362,.008,.052)+vec3(.566,.047,.083)*nl;
        velvet+=vec3(.31,.075,.068)*rim+vec3(.34,.178,.134)*shine+vec3(.29,.08,.055)*fold;
        vec3 gold=vec3(.72,.397,.129)+vec3(.37,.463,.386)*nl+vec3(.46,.39,.32)*(shine+fold+rim);
        vec3 col=mix(velvet*pile,gold,edge)*occlusion;
        gl_FragColor=vec4(col,opacity);
      }
    `})}function Uf(i){let t=new li(i.map(e=>new bh(...e)),!1,"catmullrom",.47);return e=>t.getPoint(e)}function q0(){let i=new Ee;i.name="Velvet bow";let t=[0,1,2,3].map(X2),e=[],n=new bh(0,.34,3.12);for(let r of[-1,1]){_h(i,t[0],112,8,(h,u)=>{let d=r*Ei*h,f=.34+.13*u,m=Math.sqrt(3.034**2-f*f)+.005*gs(u*Ei*1.6);return new bh(m*Ai(d),f,m*gs(d))},9);let o=new Ee;o.position.copy(n),e.push(o),i.add(o);let a=Uf([[.05,.065,.118],[.28,.166,.206],[.65,.358,.233],[.914,.436,.14],[1.018,.375,-.007],[.93,.25,-.08],[.651,.176,-.094],[.286,.104,-.055],[.052,.05,-.013]]),l=Uf([[.05,-.073,.098],[.286,-.111,.223],[.665,-.169,.251],[.953,-.183,.186],[1.095,-.118,.057],[1.012,-.067,-.062],[.709,-.045,-.071],[.286,-.051,-.032],[.057,-.05,-.009]]);_h(o,t[1],72,22,(h,u)=>{let d=l(h).lerp(a(h),(u+1)*.5),f=Ai(u*Ei*1.63+.24+r*.21)*.053*Math.exp(-5*h);return d.z+=f+.057*(1-u*u)*gs(Ei*h)+.011*gs(2*Ei*u+h*3),d.x+=.04*(1-u*u)*Ai(Ei*h),d.x*=r,d.y+=r*.032*Ai(Ei*h),d},11);let c=Uf([[.049,-.03,.035],[.191,-.129,.076],[.334,-.324,.05],[.382,-.515,.11],[.49,-.683,.234],[.688,-.799,.237],[.829,-.94,.153]]);_h(o,t[2],56,18,(h,u)=>{let d=h-.109*(1-Math.abs(u))*Os(h,.72,1),f=c(d),m=.47+.41*Ai(d*8.1+r*.21),y=.21+.67*Ai(8*d-.74),p=.088+.088*Os(d,.026,.59);return f.x=r*(f.x+u*p*gs(m)*gs(y)),f.y=f.y*(1+r*.064)+u*p*Ai(m),f.z+=u*p*Ai(y)+.026*gs(Ei*u+4*d),f},10)}let s=new Ee;return s.position.copy(n),i.add(s),_h(s,t[3],64,20,(r,o)=>{let a=r*Ei*2,l=1-.115*o*o+.029*gs(Ei*o*2+.45);return new bh(o*.15+.023*Ai(a),.164*l*Ai(a),.104+.179*l*gs(a))},12),i.userData.loosen=r=>{let o=gn.clamp(r,0,1);i.visible=o<1;let a=Os(o,0,.91),l=Os(o,.36,1);t[0].uniforms.unwind.value=Os(o,.135,.991),t[0].uniforms.opacity.value=1-Os(o,.73,1);for(let h of[t[1],t[2]])h.uniforms.opacity.value=1-Os(o,.62,.96);for(let h=0;h<2;h++){let u=h*2-1,d=e[h];d.position.set(u*(.38*a+3.13*l),.34+.088*Ai(2*Ei*a)-.6*l,.25*a+3.12),d.rotation.z=u*(-.18*a-.94*l),d.rotation.y=-u*.48*l,d.scale.set(1+.31*a-.68*l,1-.41*a,1-.36*a)}let c=Os(o,.17,.57);s.scale.set(1+.68*a-.89*c,1-.67*c,1-.43*c),s.rotation.z=.99*c,s.position.y=.34-.22*c,t[3].uniforms.opacity.value=1-c,s.visible=c<1},i.userData.loosen(0),i}var Zt=Math.PI*2,Bt=Math.sin,Yt=Math.cos,Se=(i,t,e)=>i+(t-i)*e,sn=i=>Math.min(1,Math.max(0,i)),Qt=i=>(i=sn(i),i*i*(3-2*i));function En(i){return()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296}function An(i,t,e=0,n=0,s=0){return i.add(t),t.position.set(e,n,s),t}var he=(i,t,e,n)=>An(i,new Ee,t,e,n),te=(i,t=0,e=.55)=>new mn({color:i,metalness:t,roughness:e}),Gn=i=>new $e({color:i}),Ae=(i,t,e,...n)=>An(i,new De(t,e),...n),q2=new Ge(1,10,7),Y2=new Je;function re(i,t,e,n,s,r,o=r,a=r){let l=Ae(i,q2,t,e,n,s);return l.scale.set(r,o,a),l}function Gt(i,t,e,n,s,r,o,a){let l=Ae(i,Y2,t,e,n,s);return l.scale.set(r,o,a),l}function ae(i,t,e,n,s,r,o,a,l=32){return Ae(i,new Mn(r,o,a,l),t,e,n,s)}function Hn(i,t,e,n,s,r,o,a=96){let l=Ae(i,new Jn(r,o,8,a),t,e,n,s);return l.rotation.x=Math.PI/2,l}function hi(i,t,e,n=.01,s=50){return Ae(i,new fs(new li(e.map(r=>new B(...r))),s,n,6,!1),t)}function Ci(i,t,e){let n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"),i,t);let s=new Aa(n);return s.colorSpace=Ln,s.anisotropy=4,s}function Qe(i){i.updateWorldMatrix(!0,!0);let t=i.matrixWorld.clone().invert(),e=new Map,n=[];i.traverse(s=>{if(!s.isMesh||s.userData.dynamic||s.material.transparent||s.material.map||!s.material.color||s.material.vertexColors||s.material.isShaderMaterial)return;let r=s.material,o=s.geometry.attributes,l=!!r.isMeshBasicMaterial||r.emissiveIntensity>1.1?"glow":r.metalness>.4?"metal":"matter";e.has(l)||e.set(l,{pos:[],col:[],norm:[],ind:[]});let c=e.get(l),h=c.pos.length/3,u=new Ie().multiplyMatrices(t,s.matrixWorld),d=new de().getNormalMatrix(u),f=new B;for(let y=0;y<o.position.count;y++)f.fromBufferAttribute(o.position,y).applyMatrix4(u),c.pos.push(f.x,f.y,f.z),f.fromBufferAttribute(o.normal,y).applyNormalMatrix(d),c.norm.push(f.x,f.y,f.z),c.col.push(r.color.r,r.color.g,r.color.b);let m=s.geometry.index;if(m)for(let y of m.array)c.ind.push(y+h);else for(let y=0;y<o.position.count;y++)c.ind.push(y+h);n.push(s)}),n.forEach(s=>s.removeFromParent());for(let[s,r]of e){let o=new me;for(let[c,h]of[["position",r.pos],["color",r.col],["normal",r.norm]])o.setAttribute(c,new ee(h,3));o.setIndex(r.ind);let a=s==="glow"?Gn(16777215):s==="metal"?te(16777215,.53,.28):te(16777215,.02,.76);a.vertexColors=!0;let l=Ae(i,o,a);l.userData.paint=s}return i}var Z2=Ci(128,128,(i,t,e)=>{let n=i.createRadialGradient(64,64,0,64,64,64);for(let[s,r]of[[0,1],[.08,.85],[.2,.55],[.46,.19],[.75,.045],[1,0]])n.addColorStop(s,"rgba(255,255,255,"+r+")");i.fillStyle=n,i.fillRect(0,0,t,e)});function fn(i,t,e,n,s,r=16756534,o=.75){let a=new vo({map:Z2,color:r,transparent:!0,opacity:o,depthWrite:!1,blending:yr}),l=An(i,new Ea(a),t,e,n);return l.scale.set(s,s,1),l.renderOrder=4,l}var $2=Ci(128,128,(i,t,e)=>{let n=i.createRadialGradient(64,64,0,64,64,64);n.addColorStop(0,"#fff"),n.addColorStop(.45,"#ffffffba"),n.addColorStop(1,"#ffffff00"),i.fillStyle=n,i.fillRect(0,0,t,e)}),J2=new $e({map:$2,transparent:!0,color:1517381,opacity:.46,depthWrite:!1});function Kn(i,t,e,n,s){let r=Ae(i,new Dn(n,s),J2,t,.009,e);return r.rotation.x=-Math.PI*.5,r}function Y0(i,t,e,n,s){let r=new rn;for(let a=0;a<10;a++){let l=a*Zt/10,c=s*(a%2?.47:1);r[a?"lineTo":"moveTo"](c*Bt(l),c*Yt(l))}r.closePath();let o=Ae(i,new wn(r,{depth:.04,bevelThickness:.018,bevelSize:.012,bevelSegments:2}),Gn(16771232),t,e,n);return fn(i,t,e,n+.09,s*5,16756790,.87),o}var qi=te(13867589,.63,.31),Qn=te(16764793,.7,.23),j2=te(1390406,.32),Z0=te(5578522,.2),K2=te(2691855,.2);function $0(i){return Ci(4096,176,(t,e,n)=>{let s=t.createLinearGradient(0,0,0,n);["#071422","#17354a","#0f2435","#08121f"].forEach((a,l)=>s.addColorStop(l/3,a)),t.fillStyle=s,t.fillRect(0,0,e,n),t.strokeStyle="#efbd72",t.lineWidth=2,t.fillStyle="#ffe3a4";for(let a of[10,16,160,166])t.fillRect(0,a,e,2);function r(a,l,c){t.save(),t.translate(a,l);for(let h=0;h<6;h++)t.rotate(Zt/6),t.beginPath(),t.moveTo(0,0),t.lineTo(0,-c),t.moveTo(-.21*c,-.68*c),t.lineTo(0,-.5*c),t.lineTo(.21*c,-.68*c),t.stroke();t.restore()}for(let a=0;a<32;a++){let l=a*128;if(!(Math.abs(l-2048)<300)){r(l,88,33);for(let c of[-1,1])t.beginPath(),t.moveTo(l,88+c*52),t.bezierCurveTo(l+45,88+c*52,l+43,88,l+64,88),t.bezierCurveTo(l+88,88,l+82,88+c*52,l+128,88+c*52),t.stroke();for(let c=0;c<4;c++)t.beginPath(),t.arc(l+64,88+[-46,-25,25,46][c],c===1||c===2?4:2,0,Zt),t.fill()}}t.beginPath(),t.roundRect(1730,22,636,132,66),t.fillStyle="#112337",t.fill(),t.stroke(),t.beginPath(),t.roundRect(1741,30,614,116,58),t.stroke(),t.fillStyle="#ffe2a3",t.textAlign="center",t.textBaseline="middle",t.font="italic 76px Georgia, STSong, SimSun, serif";let o=i.split("  &  ");t.measureText(i).width>590?o.length===2?(t.font="48px Georgia, STSong, SimSun, serif",o.forEach((a,l)=>t.fillText(a,2048,63+53*l,535))):(t.font="64px Georgia, STSong, SimSun, serif",t.fillText(i,2048,89,545)):(r(1811,88,32),r(2285,88,32),t.fillText(i||"No\xEBl",2048,89,380))})}function J0(i){let t=he(i),e=he(t);for(let[m,y,p,g,x]of[[-.073,2.69,2.74,.12,Qn],[-.16,2.77,2.69,.1,Z0],[-.23,2.69,2.61,.07,qi],[-.47,2.6,2.62,.49,j2],[-.74,2.67,2.76,.11,qi],[-.82,2.77,2.82,.09,Z0],[-.91,2.83,2.78,.11,K2]])ae(e,x,0,m,0,y,p,g,128);for(let[m,y,p,g]of[[-.02,2.675,.026,Qn],[-.14,2.759,.025,qi],[-.22,2.69,.031,Qn],[-.28,2.627,.029,qi],[-.7,2.646,.029,Qn],[-.79,2.745,.023,Qn],[-.87,2.81,.032,qi],[-.939,2.812,.019,Qn]])Hn(e,g,0,m,0,y,p,144);for(let m=0;m<150;m++){let y=m*Zt/150;re(e,Qn,2.657*Bt(y),-.725,2.657*Yt(y),.025)}Qe(e);let n=Ae(t,new Mn(2.624,2.632,.44,144,1,!0,-Math.PI),new $e({map:$0("")}),0,-.487,0),s=he(t,2.43,-.491,.64);s.rotation.y=-.22;function r(m,y,p,g){let x=ae(s,g,m,0,0,y,y,p,24);x.rotation.z=Math.PI/2}r(.24,.079,.57,Qn),r(.17,.153,.15,qi),r(.32,.11,.097,Qn),r(.52,.12,.114,qi);function o(m,y,p,g){let x=he(s,m,y,0);Hn(x,Qn,0,0,0,p*.81,p*.13,40).rotation.set(0,Math.PI/2,0);let M=ae(x,qi,0,0,0,p*.33,p*.33,.105,16);M.rotation.z=Math.PI/2;for(let A=0;A<g;A++){let E=Zt*A/g;Gt(x,qi,0,p*.96*Yt(E),p*.96*Bt(E),.074,p*.24,p*2.7/g).rotation.x=E}for(let A=0;A<3;A++)Gt(x,Qn,0,0,0,.058,p*1.57,p*.12).rotation.x=A*Math.PI/3;return Qe(x)}let a=o(.35,0,.166,16),l=o(.35,.265,.103,10),c=he(s,.55,0,0);for(let m of[-1,1]){let y=Hn(c,Qn,.19,.171*m,0,.161,.047,48);y.rotation.x=0,y.scale.x=1.19}Gt(c,qi,.185,0,0,.43,.071,.091),re(c,Qn,.38,0,0,.075),Qe(c);let h=new Ge(3,128,80,0,Zt,0,Math.acos(-1.38/3)),u=Ae(t,h,new Oe({transparent:!0,depthWrite:!1,uniforms:{fade:{value:1}},vertexShader:`varying vec3 n;varying vec3 v;void main(){
     vec4 p=modelViewMatrix*vec4(position,1.);v=-p.xyz;n=normalize(normalMatrix*normal);gl_Position=projectionMatrix*p;
   }`,fragmentShader:`varying vec3 n; varying vec3 v; uniform float fade;
   float rimLight(float x, float y, float w, float h,vec2 uv,float a){
     vec2 p=uv-vec2(x,y);p=mat2(cos(a),-sin(a),sin(a),cos(a))*p;
     return exp(-pow(length(p/vec2(w,h)),2.));
   }
   void main(){
     vec3 N=normalize(n),V=normalize(v);float f=1.-max(dot(N,V),0.);
     vec2 uv=N.xy;float b=pow(f,3.2);float rim=pow(f,10.);
     float glass=.029+.59*b+.38*rim;
     vec3 col=mix(vec3(.25,.6,.96),vec3(.94,.99,1.),min(1.,b*2.));
     float a=atan(uv.y,uv.x);
     float r=length(uv);
     float strip=exp(-pow(abs(r-.854)/.014,2.))*smoothstep(2.03,2.30,a)*(1.-smoothstep(2.55,2.75,a));
     strip+=.35*exp(-pow(abs(r-.894)/.008,2.))*smoothstep(1.72,2.1,a)*(1.-smoothstep(2.37,2.47,a));
     float gleam=rimLight(-.6,.52,.105,.28,uv,.80)*.44+rimLight(.74,.24,.058,.24,uv,-.34)*.49+
       rimLight(-.79,.10,.025,.19,uv,.13)*.34+rimLight(-.38,.74,.32,.074,uv,1.96)*.14;
     float refr=exp(-pow(abs(f-.615)/.035,2.))*.22;
     float white=gleam+strip*.81+refr;
     float amber=rimLight(.815,-.29,.044,.22,uv,.42)*.63+rimLight(-.776,-.38,.08,.105,uv,-.5)*.32;
     vec3 rgb=col*glass+vec3(.88,.965,1.)*white+vec3(1.,.72,.34)*amber;
     float alpha=glass+white+amber;
     gl_FragColor=vec4(rgb/alpha,min(.97,alpha)*fade);
   }`}),0,1.38,0);u.renderOrder=8;let d=Ae(t,h,new Oe({side:je,transparent:!0,depthWrite:!1,uniforms:{fade:{value:1}},vertexShader:"varying float y;void main(){y=position.y;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying float y;uniform float fade;void main(){gl_FragColor=vec4(mix(vec3(.28,.51,.73),vec3(.029,.106,.225),smoothstep(-1.,2.8,y)),.82*fade);}"}),0,1.38,0);d.renderOrder=-2;let f="";return{root:t,drive(m){c.rotation.x=m,a.rotation.x=m,l.rotation.x=Math.PI/10-m*1.6},rename(m){f!==m&&(f=m,n.material.map.dispose(),n.material.map=$0(m))},fade(m){t.visible=m>0,d.material.uniforms.fade.value=u.material.uniforms.fade.value=m}}}var Nf=new Map,Ff=new Map,ko=(i,t)=>(Nf.has(i)||Nf.set(i,t()),Nf.get(i)),Cn=(i,t=!1,e=!1)=>{let n=i+(t?"lit":e?"metal":"");return Ff.has(n)||Ff.set(n,t?new $e({color:i}):new mn({color:i,metalness:e?.32:0,roughness:e?.34:.76})),Ff.get(n)},Bs=Cn(16055039),Q2=Cn(12111331),He=Cn(5450036),Mh=Cn(2433844),Qa=Cn(10443072),j0=Cn(1335898),ui=Cn(16757846,!1,!0),Fo=Cn(16767129),kf=Cn(13770037),Sh=Cn(16756292,!0),Ka=Cn(16769949,!0),Of=Cn(16774855,!0),zf=Cn(2638170),tb=new Je,eb=new Ge(1,8,5),fi=Math.PI;function Th(i,t,e,n,s){return i.add(t),t.position.set(e,n,s),i.userData.dynamic&&(t.userData.dynamic=!0),t}function Ri(i,t,e,n,s,r,o=1,a=1,l=1){let c=Th(i,new De(t,e),n,s,r);return c.scale.set(o,a,l),c}var ye=(i,t,...e)=>Ri(i,tb,t,...e),tl=(i,t,e,n,s,r,o=r,a=r)=>Ri(i,eb,t,e,n,s,r,o,a);function Yi(i,t,e,n,s,r,o,a=24){let l=ko("coin"+a,()=>new Mn(1,1,1,a)),c=Ri(i,l,t,e,n,s,r,o,r);return c.rotation.x=fi/2,c}function wh(i,t,e){let n=Th(i,new Ee,Math.sin(t)*e,0,Math.cos(t)*e);return n.rotation.y=t,n}function ys(i,t,e,n,s,r,o,a=.012){let l=ko("arch"+[r,o,a],()=>{let c=new rn;return c.moveTo(-r/2,0),c.lineTo(-r/2,o-r/2),c.absarc(0,o-r/2,r/2,fi,0,!0),c.lineTo(r/2,0),new wn(c,{depth:a,bevelEnabled:!1,curveSegments:6})});Ri(i,l,t,e,n,s)}function nb(i,t,e,n){let s=Th(i,new Ee,0,t,e);s.scale.setScalar(n),Ri(s,ko("wreath",()=>new Jn(.8,.25,6,14)),j0,0,0,0);for(let r=0;r<6;r++){let o=r*fi/3;tl(s,r%2?kf:ui,.8*Math.cos(o),.8*Math.sin(o),.2,.13)}for(let r of[-1,1])tl(s,kf,.28*r,.8,.3,.32,.23,.16).rotation.z=r*.28,ye(s,kf,.21*r,.49,.29,.21,.53,.075).rotation.z=r*.4}function K0(i){ys(i,Fo,0,.046,.001,.267,.43),ys(i,He,0,.046,.013,.226,.406),ys(i,Qa,0,.046,.025,.192,.389);for(let t of[-1,1])ye(i,He,.046*t,.203,.038,.075,.246,.008);ys(i,Sh,0,.308,.04,.161,.113),ye(i,He,0,.36,.053,.012,.105,.006),ye(i,He,0,.343,.054,.161,.011,.006),tl(i,ui,.066,.201,.05,.014),nb(i,.24,.054,.063),ye(i,Q2,0,.027,.062,.32,.052,.137),ye(i,Bs,0,.058,.083,.31,.023,.128)}function Bf(i,t,e,n,s,r,o){if(ye(i,He,t,e,.012,n+.052,s+.054,.03),ye(i,Fo,t,e,.029,n+.027,s+.025,.016),ye(i,r,t,e,.04,n,s,.009),ye(i,Sh,t,e-s*.34,.045,n,s*.32,.003),ye(i,He,t,e,.05,.013,s,.011),ye(i,He,t,e+s*.11,.05,n,.014,.011),ye(i,Qa,t,e-s*.5-.022,.041,n+.079,.039,.098),ye(i,Bs,t,e-s*.5,.073,n+.059,.02,.044),o)for(let a of[-1,1]){let l=t+a*(n/2+.049);ye(i,j0,l,e,.018,.046,s+.018,.02);for(let c of[-1,1])ye(i,ui,l,e+c*s*.34,.031,.044,.013,.012)}}function ib(i){let t=[],e=[],n=[],s=[[0,1.25],[.028,1.246],[.056,1.228],[.14,1.13],[.23,1.02],[.32,.912],[.41,.806],[.5,.7],[.58,.601],[.616,.552],[.619,.518],[.599,.49],[.568,.486]],r=[...s.slice(1).reverse().map(([h,u])=>[-h,u]),...s],o=[[.456,-.098],[.502,-.077],[.524,-.049],[.53,-.02],[.51,0],[.38,.003],[.22,.006]],a=[...o.map(([h,u])=>[-h,u]),[0,.001],...o.slice().reverse()],l=r.length;a.forEach(([h,u],d)=>{r.forEach(([f,m],y)=>{let p=f*24+h*11+i,g=Math.pow(.5+.5*Math.cos(p),2),x=Math.max(0,Math.abs(f)-.48)*6,w=Math.max(0,Math.abs(h)-.4)*7;t.push(f,m+u+Math.cos(13*f+4*h)*.005-(.006+.024*w+.024*x)*g,h+.007*Math.sin(p)*w),n.push(y/(l-1),d/(a.length-1));let M=y+l*d;y&&d&&e.push(M-l-1,M-1,M,M-l-1,M,M-l)})});let c=new me;return c.setAttribute("position",new ee(t,3)),c.setAttribute("uv",new ee(n,2)),c.setIndex(e),c.computeVertexNormals(),c}function sb(i,t,e){let n=Cn({cranberry:12138307,teal:1997181,ginger:15177808}[t]||10701629),s=t==="ginger"?He:Fo,r=ko("gable",()=>{let a=new rn([[-.5,0],[.5,0],[.5,.548],[0,1.15],[-.5,.548]].map(([l,c])=>new Mt(l,c)));return new wn(a,{depth:.78,bevelEnabled:!1})});Ri(i,r,n,0,0,-.39),ye(i,He,0,.057,0,1.04,.1,.81),ye(i,s,0,.526,0,1.034,.043,.818);for(let a of[-1,1]){let l=wh(i,a===1?0:fi,.39);for(let h of[-1,1])ye(l,s,h*.47,.303,0,.055,.48,.056),ye(l,s,h*.209,.798,.014,.036,.631,.04).rotation.z=h*.693,ye(l,s,h*.236,.636,.014,.022,.19,.029),Bf(l,h*.303,.31,.147,.212,(e+a*h)%3===0?Of:Ka,!0);a===1?K0(l):Bf(l,0,.31,.14,.212,Ka,!1),ye(l,s,0,.823,.013,.033,.54,.038),Yi(l,He,0,.77,.037,.15,.034),Yi(l,ui,0,.77,.059,.131,.022),Yi(l,Of,0,.77,.072,.11,.01);for(let h of[0,fi/2])ye(l,He,0,.77,.081,.015,.22,.012).rotation.z=h;let c=wh(i,a*fi/2,.5);for(let h of[-1,1])Bf(c,h*.179,.307,.192,.223,Ka,!1);ye(i,He,a*.298,.813,0,.95,.073,.987).rotation.z=-a*.871,ye(i,Qa,a*.298,.817,.488,.953,.075,.025).rotation.z=-a*.871;for(let h=0;h<7;h++){let u=.063+.079*h;tl(l,h%2===0?Sh:Of,a*u,1.107-1.19*u,.118,.017)}}Ri(i,ko("icing"+e%7,()=>ib(e)),Bs,0,0,0);let o=(e%2===0?1:-1)*.309;ye(i,He,o,1.01,-.222,.145,.413,.147),ye(i,Qa,o,1.182,-.222,.184,.069,.183),tl(i,Bs,o,1.22,-.222,.113,.043,.103),ye(i,Mh,o,1.256,-.222,.075,.01,.076)}function rb(){let i=Ci(512,512,t=>{t.translate(256,256);let e=t.createRadialGradient(0,-28,0,0,0,256);e.addColorStop(0,"#fffce1"),e.addColorStop(.78,"#ffedb9"),e.addColorStop(1,"#edb565"),t.fillStyle=e,t.fillRect(-256,-256,512,512),t.strokeStyle="#a6632e",t.lineWidth=4,t.beginPath(),t.arc(0,0,241,0,2*fi),t.stroke(),t.fillStyle="#512b22";for(let n=0;n<12;n++)n%3===0?(t.beginPath(),t.moveTo(0,-231),t.lineTo(15,-201),t.lineTo(0,-166),t.lineTo(-15,-201),t.fill()):t.fillRect(-9,-223,18,38),t.rotate(fi/6)});return new $e({map:i})}function ob(i,t,e){Yi(i,He,0,1.324,.012,.304,.038,64),Yi(i,ui,0,1.324,.038,.285,.024,64),Yi(i,Mh,0,1.324,.053,.261,.019,64),Ri(i,ko("dial",()=>new us(.244,64)),e,0,1.324,.069);let s=[];for(let r=0;r<2;r++){let o=Th(i,new Ee,0,1.324,.082+r*.016);o.userData.dynamic=!0;let a=r?.162:.11,l=r?.021:.033;ye(o,Mh,0,a*.4,0,l,a*1.18,.009),ye(o,Mh,0,a*.87,0,l*1.12,l*1.12,.01).rotation.z=fi/4,s.push(o)}t.push(s),Yi(i,He,0,1.324,.105,.031,.012,24),Yi(i,ui,0,1.324,.114,.017,.009,24)}function ab(i){let t=[[-.89,1],[.89,1],[.97,.97],[1,.89],[1,-.89],[.97,-.97],[.89,-1],[-.89,-1],[-.97,-.97],[-1,-.89],[-1,.89],[-.97,.97]],e=t.length;function n(l,c){let h=[],u=[];c.forEach(([f,m],y)=>{t.forEach(([p,g],x)=>{if(h.push(p*m*.5,f,g*m*.4585),!y)return;let w=(y-1)*e+x,M=(y-1)*e+(x+1)%e;u.push(w,M,M+e,w,M+e,w+e)})});let d=new me;d.setAttribute("position",new ee(h,3)),d.setIndex(u),d.computeVertexNormals(),Ri(i,d,l,0,0,0)}let s=[1.791,1.017],r=[1.946,.658],o=[1.982,.686],a=[2.502,.102];n(zf,[[1.767,.89],s]),n(Bs,[s,[1.807,1.042],[1.833,1.038],[1.851,1.007],[1.908,.784],r]),n(ui,[r,[1.959,.697],o]),n(Bs,[o,[2.006,.697],[2.032,.669],[2.137,.509],[2.355,.235],a]),n(ui,[a,[2.532,.085]]),Ri(i,new Ge(.064,24,16),ui,0,2.559,0),Ri(i,new Ia(.022,.099,16),ui,0,2.639,0)}function lb(i){let t=Cn(14912339),e=Cn(10826301);ye(i,e,0,.487,0,.699,.943,.624),ye(i,t,0,1.324,0,.753,.67,.682);for(let[r,o,a,l]of[[He,.045,.782,.09],[Fo,.109,.748,.052],[He,.848,.739,.056],[Qa,.893,.79,.049],[ui,.924,.829,.035],[Bs,.96,.859,.041],[zf,.997,.806,.037],[He,1.656,.794,.073],[ui,1.709,.872,.04],[zf,1.76,.937,.065]])ye(i,r,0,o,0,a,l,a-.072);let n=[],s=rb();i.userData.setLight=(r,o)=>{let a=.72*gn.clamp((i.position.x+2)*.25,0,1);s.color.setScalar(o*(.09+.91*Qt((r-a)/.28)))};for(let r of[-1,1])for(let o of[-1,1]){ye(i,Fo,r*.329,.493,o*.293,.077,.688,.08);for(let a=0;a<5;a++)ye(i,t,r*.323,.19+a*.14,o*.286,.104,.07,.11);ye(i,He,r*.357,1.337,o*.32,.082,.654,.09)}for(let r=0;r<4;r++){let o=wh(i,r*fi/2,r%2?.35:.312);r||K0(o);for(let l of[-1,1]){let c=(r?.124:.216)*l,h=r?.203:.32;ys(o,He,c,h,.003,.149,.735-h),ys(o,Fo,c,h+.025,.016,.122,.684-h),ys(o,Ka,c,h+.04,.029,.095,.65-h),ye(o,He,c,(h+.72)*.5,.043,.012,.64-h,.007);for(let u of[.46,.579])ye(o,He,c,u,.043,.097,.015,.007);ye(o,Bs,c,h+.019,.038,.166,.036,.085),ye(o,He,.244*l,.84,.044,.061,.124,.059).rotation.x=.57}r||(Yi(o,He,0,.637,.012,.086,.031),Yi(o,Sh,0,.637,.034,.063,.016));let a=wh(i,r*fi/2,r%2?.377:.341);if(r!==2)ob(a,n,s);else for(let l of[-1,0,1])ys(a,He,l*.177,1.108,.004,.133,.45),ys(a,Ka,l*.177,1.126,.018,.092,.408)}i.userData.setTime=r=>{let o=(1-gn.clamp(r,0,1))*fi/30;for(let[a,l]of n)a.rotation.z=o/12,l.rotation.z=o},i.userData.setTime(0),ab(i)}function Vf(i,t=1){let e=new Ee;return e.name="winter-"+i,i==="tower"?lb(e):sb(e,i,t),e}var{sin:ti,cos:Eh,PI:Nn}=Math,tn=16103757,Zi=16768388,zo=16772553,xs=13772857,Ar=9707577,Oo=3547955,cb=1336443,Bo=7879209;function Go(i,t,e,n=0,s=0,r=0){let o=e===tn||e===Zi,a=new mn({color:e,metalness:o?.46:.03,roughness:o?.36:.61}),l=new De(t,a);return l.position.set(n,s,r),i.add(l),l}function Fn(i,t,e,n,s,r,o=r,a=r){let l=Go(i,new Ge(1,12,8),t,e,n,s);return l.scale.set(r,o,a),l}function dn(i,t,e,n,s,r,o,a,l=0){if(!l)return Go(i,new Je(r,o,a),t,e,n,s);let c=r/2-l,h=o/2-l,u=vs(i,t,[[-c,-h],[c,-h],[c,h],[-c,h]],0,a-2*l,l);return u.position.set(e,n,s),u}function vs(i,t,e,n,s,r=0){let o=e instanceof rn?e:new rn(e.map(l=>new Mt(...l))),a=new wn(o,{depth:s,curveSegments:8,bevelEnabled:r>0,bevelSegments:2,bevelThickness:r,bevelSize:r});return Go(i,a.translate(0,0,-s/2),t,0,0,n)}function Er(i,t,e,n,s,r){let o=Array.from({length:10},(l,c)=>{let h=c*Nn/5,u=r*(c%2?.47:1);return[ti(h)*u,Eh(h)*u]}),a=vs(i,t,o,s,r*.15,r*.055);return a.position.set(e,n,s),a}function Ii(i,t,e,n,s=16){let r=new li(e.map(o=>new B(...o)));return Go(i,new fs(r,s,n,6),t)}function Tr(i,t,e){let n=e.map(([s,r])=>new Mt(r,s));return Go(i,new Gi(n,32),t)}function Vo(i,t,e,n,s){let r=[],o=[];for(let l of[!1,!0])for(let c=0;c<=n;c++)for(let h=0;h<=e;h++){let u=r.length/3,d=u+e+1;r.push(...s(h/e,c/n)),h<e&&c<n&&(l?o.push(u,d,u+1,d,d+1,u+1):o.push(u,u+1,d,d,u+1,d+1))}let a=new me;return a.setAttribute("position",new ee(r,3)),a.setIndex(o),a.computeVertexNormals(),Go(i,a,t)}function hb(i){dn(i,Ar,0,.464,.022,.09,.932,.143,.025);for(let t of[-1,1]){let e=new Ee;i.add(e),e.rotation.y=-.36*t,dn(e,Ar,t*.273,.465,0,.552,.925,.068,.016),dn(e,tn,t*.265,.467,.04,.524,.865,.016),dn(e,16242071,t*.267,.47,.081,.51,.85,.075,.011);let n=(s,r)=>[t*(.014+.503*s),.046+.849*r+.024*ti(Nn*s),.12+.043*ti(Nn*s)];Vo(e,zo,14,1,n);for(let s=0;s<6;s++){let r=s===2||s===5?.49:.71;Vo(e,s?12485456:Bo,12,1,(o,a)=>{let[l,c,h]=n(.125+o*r,.61-.084*s+.018*a);return[l,c,h+.002]})}Er(e,t<0?tn:xs,.26*t,.724,.17,.084);for(let s of[.12,.395])Fn(e,tn,s*t,.723,.156,.015);t>0&&vs(e,xs,[[.411,.936],[.472,.936],[.472,.66],[.441,.701],[.411,.66]],.163,.012)}}function ub(i){i.rotation.z=-.14,Ii(i,Bo,[[0,.35,0],[0,.124,0],[-.045,.05,0],[-.121,.031,0],[-.196,.079,0],[-.209,.143,0]],.035,24),Fn(i,tn,-.209,.144,0,.038),Tr(i,tn,[[.285,.039],[.33,.039],[.332,.02],[.978,.02]]);for(let t=0;t<10;t++){let e=function(n,s){let r=(t+n-.5)*Nn/5,o=ti(Nn*n),a=.556*ti(s*1.4)*(1+o*.018);return[a*ti(r),.92-.373*(1-Eh(s*1.4))+.043*s*o,a*Eh(r)]};Vo(i,t%2?xs:15874616,6,8,e),Ii(i,Ar,Array.from({length:7},(n,s)=>e(0,s/6)),.006,8),Ii(i,Zi,Array.from({length:7},(n,s)=>e(s/6,1)),.007,8),Fn(i,tn,...e(0,1),.016)}Fn(i,tn,0,.937,0,.04,.065,.04)}function fb(i){i.rotation.z=.51;let t=new rn;t.moveTo(-.52,-.28),t.lineTo(.52,-.28),t.lineTo(.52,-.07),t.absarc(.52,0,.07,-Nn/2,-3*Nn/2,!0),t.lineTo(.52,.28),t.lineTo(-.52,.28),t.lineTo(-.52,.07),t.absarc(-.52,0,.07,Nn/2,-Nn/2,!0),t.closePath(),vs(i,tn,t,0,.07,.014);for(let e of[-1,1]){dn(i,Bo,0,e*.238,.053,.95,.013,.012);for(let n of[-.47,.47])dn(i,Bo,n,e*.181,.053,.013,.112,.012)}for(let e=-4;e<=4;e++)Fn(i,Bo,.219,e*.05,.052,.013,.013,.006);Er(i,Ar,.337,0,.06,.082),dn(i,Oo,-.128,-.08,.061,.496,.041,.029),dn(i,Oo,-.269,.032,.063,.185,.184,.031),dn(i,Oo,-.269,.139,.063,.23,.034,.042),dn(i,Zi,-.269,.044,.085,.096,.078,.014),dn(i,Ar,-.034,-.001,.063,.279,.123,.048,.017),vs(i,Oo,[[.013,.053],[.079,.053],[.098,.13],[-.006,.13]],.061,.036);for(let[e,n,s]of[[.032,.165,.014],[-.022,.18,.023],[-.09,.191,.03]])Fn(i,zo,e,n,.058,s,s,.012);for(let e of[-.27,-.091,.056])Fn(i,Oo,e,-.125,.077,.065,.065,.023),Fn(i,Zi,e,-.125,.1,.025,.025,.008)}function db(i){vs(i,cb,[[-.53,.223],[.54,.223],[.312,.021],[-.366,.021]],0,.29,.021),dn(i,tn,0,.229,0,1.122,.042,.36,.013),vs(i,xs,[[-.418,.06],[.371,.06],[.319,.012],[-.375,.012]],0,.34);for(let t of[-.279,-.1,.079,.258])Fn(i,tn,t,.144,.168,.043,.043,.014),Fn(i,Oo,t,.144,.18,.027,.027,.007);Ii(i,Bo,[[-.046,.242,0],[-.046,.987,0]],.018),Fn(i,tn,-.046,.988,0,.031),vs(i,xs,[[-.047,.983],[-.284,.93],[-.046,.879]],0,.025);for(let t of[-1,1]){let e=(n,s)=>[-.046+t*(.022+n*(1-s)*(t<0?.422:.517)),.281+(t<0?.555:.647)*s+.042*n*(1-s),.024+.131*ti(n*Nn)*(1-s)**.8];Vo(i,t<0?xs:zo,12,6,e),Ii(i,tn,[e(0,0),e(1,.99)],.011),Ii(i,Zi,Array.from({length:9},(n,s)=>e(s/8,0)),.012)}}function pb(i){Tr(i,zo,[[0,0],[0,.27],[.04,.452],[.077,.49],[.081,.466],[.05,0]]),Tr(i,tn,[[.049,.463],[.069,.485]]),Tr(i,xs,[[.05,0],[.05,.174],[.079,.192],[.125,.196],[.18,.282],[.274,.34],[.421,.373],[.561,.378],[.566,.351],[.441,.347]]),Tr(i,zo,[[.505,.378],[.552,.382],[.568,.376],[.568,.351],[.52,.349]]),Tr(i,tn,[[.476,.377],[.489,.378]]),Tr(i,5251610,[[.526,.351],[.526,0]]),Ii(i,xs,[[.34,.449,0],[.48,.464,0],[.566,.395,0],[.56,.284,0],[.465,.198,0],[.274,.171,0]],.044,26),Er(i,Zi,0,.338,.37,.103).rotation.x=-.18;for(let t=-1;t<=1;t++){let e=Array.from({length:12},(s,r)=>{let o=r/11;return[.124*t+.038*ti(o*6.8+t),.628+o*(t?.269:.365),0]}),n=Ii(i,16775146,e,t?.015:.019,20);n.material.transparent=!0,n.material.opacity=.72,n.material.depthWrite=!1}}function mb(i){Ii(i,2711881,[[-.064,0,0],[0,.2,0],[-.016,.402,0],[.024,.667,0]],.025);for(let n of[-1,1]){let s=(r,o)=>[n*(r*.317)-.013,(n<0?.321:.219)+r*.152+(o-.5)*.16*ti(Nn*r),ti(Nn*r)*(.068-.069*Math.abs(o-.5))];Vo(i,3836769,10,4,s),Ii(i,8828001,Array.from({length:8},(r,o)=>s(o/7,.5)),.006,8)}let e=new Ee;e.rotation.x=.83,e.position.set(.026,.711,0),i.add(e),Fn(e,3304516,0,-.174,-.02,.155,.071,.154),Fn(e,Ar,0,-.024,0,.23,.161,.23),Fn(e,8983854,0,.108,0,.115,.119,.115);for(let[n,s,r,o,a]of[[7,.346,.125,0,12853302],[5,.256,.194,.49,14756671],[4,.169,.224,1.23,16270918],[3,.089,.249,1.86,14292788]])for(let l=0;l<n;l++)Vo(e,a,10,6,(c,h)=>{let u=o+2*Nn*(l+(c-.5)*1.48+.26*h)/n,d=s*(.34+.53*Math.sin(1.56*h)+.125*h**5+.11*(c-.5)*h-.07*(1-ti(Nn*c))),f=-.167+(.11+r+.099*ti(Nn*c))*h;return[ti(u)*d,f,Eh(u)*d]});tm(i,-.019,.153,.04,.51)}function tm(i,t,e,n,s){let r=new Ee;r.position.set(t,e,n),r.scale.setScalar(s),i.add(r);for(let o of[-1,1])Ii(r,tn,[[0,0,0],[o*.136,.118,.02],[o*.278,.142,-.014],[o*.319,.039,-.025],[o*.236,-.035,0],[0,0,.02]],.038,20),vs(r,Zi,[[0,0],[.086*o,-.219],[.117*o,-.172],[.203*o,-.196],[.069*o,.012]],.031,.033);Fn(r,Zi,0,0,.046,.084,.079,.077)}function Q0(i){dn(i,xs,0,.331,0,.868,.66,.756,.036),dn(i,tn,0,.332,0,.152,.663,.771),dn(i,tn,0,.332,0,.878,.663,.141),dn(i,Ar,0,.693,0,.945,.164,.821,.023),dn(i,tn,0,.699,0,.165,.172,.829),dn(i,tn,0,.699,0,.951,.172,.165),tm(i,0,.802,.405,1),Er(i,tn,0,.333,.423,.23),Er(i,Zi,0,.333,.473,.168);for(let t of[-1,1])Er(i,zo,.317*t,.482,.385,.05),Er(i,Zi,.262*t,.163,.385,.032)}function Gf(i){let t={book:hb,umbrella:ub,train:fb,sea:db,coffee:pb,flower:mb,star:Q0},e=new Ee,n=new Ee;e.name="memento-"+i,(Object.hasOwn(t,i)?t[i]:Q0)(n);let s=new zi().setFromObject(n,!0),r=s.getSize(new B),o=s.getCenter(new B);return n.scale.setScalar(1/r.y),n.position.set(-o.x/r.y,-s.min.y/r.y,-o.z/r.y),e.add(n),e}function em(i){let t={time:{value:0},sky:{value:0}},e=(r,o,a)=>{let l=new Oe({transparent:!0,side:je,depthWrite:!1,uniforms:{...t,fade:{value:0},globe:{value:a?1:0}},vertexShader:`varying vec3 dir;
    void main(){dir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`
    uniform float sky,time,fade,globe;
    varying vec3 dir;
    float hash(vec2 p){
     vec3 n=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));
     n+=dot(n,n.yzx+33.33);return fract((n.x+n.y)*n.z);
    }
    float veil(float lon,float y,float drift,float offset){
     float x=lon+drift;
     float fold=sin(x*7.+offset)+.39*sin(x*17.-offset)+.134*sin(x*39.+offset);
     float base=.298+.069*fold+offset*.058;
     float ray=.64+.178*sin(146.*x+.56*fold)+.149*sin(346.*x+13.*fold)+.074*sin(786.*x+drift*41.);
     float dy=y-base;
     return smoothstep(-.061,.008,dy)*exp(-7.9*max(dy,0.))*ray*(.72+.28*cos(11.*x+offset));
    }
    void main(){
     vec3 d=normalize(dir);
     float x=atan(d.x,-d.z);
     float y=d.y*mix(1.,.67,globe);
     float k=smoothstep(.005,.647,y);
     vec3 col=mix(vec3(.23,.354,.53),vec3(.016,.044,.118),k);
     if(sky>.5 && sky<1.5){
      float f=veil(x,y,time*.012,0.);
      float g=veil(x,y,-time*.008,1.87);
      col=mix(vec3(.127,.273,.387),vec3(.012,.032,.144),k);
      col+=mix(vec3(.138,.91,.654),vec3(.29,.38,.89),smoothstep(.31,.56,y))*f;
      col+=vec3(.397,.175,.611)*g;
      col+=vec3(.014,.123,.195)*exp(-9.*abs(y-.37));
     }else if(sky>1.5){
      float ripples=.009*sin(17.*x)+.006*sin(28.*x)+.003*sin(97.*x);
      float altitude=y+ripples;
      col=mix(vec3(1.,.82,.601),vec3(.97,.496,.396),smoothstep(.06,.337,altitude));
      col=mix(col,vec3(.203,.278,.544),smoothstep(.264,.579,altitude));
      col=mix(col,vec3(.045,.072,.172),smoothstep(.512,.909,y));
      float clouds=sin(y*87.+sin(8.*x)*1.24+1.24*sin(22.*x+y*34.))*.5+.5;
      col+=vec3(.11,.105,.105)*smoothstep(.507,1.,clouds)*exp(-17.*abs(y-.31));
      vec3 aim=normalize(vec3(.356,.245,-1.));
      float r=length(d-aim);
      col+=vec3(.194,.207,.254)*exp(-6.3*r)+vec3(.41,.39,.366)*(1.-smoothstep(.036,.042,r));
     }
     vec2 field=d.xz/(1.+max(d.y,0.))*141.;
     vec2 key=floor(field);
     float seed=hash(key);
     vec2 delta=fract(field)-vec2(.155)-.69*vec2(hash(key+4.8),hash(key+3.71));
     float pin=1.-smoothstep(.014,.057+.067*pow(seed,64.),length(delta));
     float stars=pin*step(.918,seed)*smoothstep(.013,sky>1.5?.713:.34,y);
     col+=vec3(.83,.91,1.)*stars*(.79+.21*sin(time*1.14+seed*65.));
     gl_FragColor=vec4(col,fade);
    }`}),c=new Ge(r,72,36,0,Zt,0,a?Math.acos(-1.38/r):Math.PI),h=Ae(i,c,l,0,1.38,0);return h.renderOrder=o,h.visible=!1,h},n=e(2.989,-1,!0),s=e(22,-5,!1);return(r,o,a)=>{t.sky.value=r==="aurora"?1:r==="dawn"?2:0,t.time.value=o;let l=gn.smoothstep,c=l(a,.29,.68),h=(1-l(a,.29,.55))*.899;n.visible=r!=="winter"&&h>0,n.material.uniforms.fade.value=h,s.visible=c>0,s.material.uniforms.fade.value=c}}function nm(i){let t=En(2425),e=Ci(4096,512,(r,o,a)=>{function l(u,d,f,m){r.beginPath(),r.moveTo(0,a);for(let y=0;y<=o;y+=4){let p=y/o*Zt,g=Bt(m*p)+Bt(2*m*p+.7)*.39+Bt(m*p*4+1.83)*.21;r.lineTo(y,u+d*g+t()*4)}r.lineTo(o,a),r.closePath(),r.fillStyle=f,r.fill()}l(272,33,"#8097bf55",11),l(305,29,"#8ba1c6aa",9);function c(u,d,f,m){r.fillStyle=m,r.beginPath(),r.moveTo(u,d-f);for(let y=0;y<=4;y++){let p=(y+1)/5;r.lineTo(u+f*p*.22,d-f*(1-p)),r.lineTo(u+f*p*.11,d-f*(1-p+.05))}for(let y=4;y>=0;y--){let p=(y+1)/5;r.lineTo(u-f*p*.11,d-f*(1-p+.05)),r.lineTo(u-f*p*.22,d-f*(1-p))}r.closePath(),r.fill()}for(let u=0;u<900;u++){let d=t()*o;c(d,365+23*Bt(11*Zt*d/o),t()*71+25,"#374f7aea")}l(351,12,"#395176",11);for(let u=0;u<340;u++){let d=t()*o;c(d,401+17*Bt(9*Zt*d/o),34+99*t(),"#192e50")}l(393,9,"#253856",12);for(let u=0;u<260;u++){let d=t()*o,f=391+t()*28;r.fillStyle=u%3?"#fff2c8":"#ffb55d",r.fillRect(d,f,2,1.5);let m=r.createRadialGradient(d,f,0,d,f,7);m.addColorStop(0,"#ffbf83a0"),m.addColorStop(1,"#ffba5700"),r.fillStyle=m,r.fillRect(d-7,f-7,14,14)}l(420,10,"#768ca9",10),l(441,7,"#87a6cb",9);let h=r.createLinearGradient(0,443,0,a);h.addColorStop(0,"#93b5da00"),h.addColorStop(.84,"#93b5da"),h.addColorStop(1,"#93b5da"),r.fillStyle=h,r.fillRect(0,443,o,a-443)});e.wrapS=ho;let n=new $e({map:e,side:je,depthWrite:!1,transparent:!0}),s=Ae(i,new Mn(10,10,7.88,100,1,!0),n,0,3.67,0);return s.renderOrder=-4,s}var Be=te(16054527),pn=te(16769719),Ah=te(9978424),Ho=te(16773852),Ue=te(15444547,.64),pi=te(1652307),Ch=te(1593665),Cr=te(2106414),Hf=te(2257524,.5),qe=te(6893866),$i=te(12986677),Rr=Gn(16768905),el=Gn(16775366);function im(i){let t=he(i,-.598,0,1.794);t.rotation.y=-.123;let e=he(t,0,.084,0),n=te(1195584),s=te(9978397);for(let o of[-.244,.244])ae(t,n,o,.348,0,.013,.018,.696,10),ae(t,Ue,o,.05,0,.027,.039,.082,12),ae(t,Ue,o,.344,0,.023,.022,.021,12),re(e,Ue,o,.624,0,.022),re(e,Be,o,.64,0,.024,.011,.024),re(t,Be,o,.006,0,.068,.021,.069);Gt(e,n,0,.469,0,.59,.178,.046),Gt(e,Ue,0,.469,.025,.57,.158,.012),Gt(e,n,0,.571,0,.641,.035,.099),re(e,Be,0,.59,0,.329,.023,.072);for(let o=0;o<11;o++)re(e,el,(o-5)*.056,.561,.049,.007);let r=Ci(1024,256,(o,a,l)=>{o.fillStyle="#104142",o.fillRect(0,0,a,l),o.fillStyle="#ffedc3",o.beginPath(),o.arc(136,128,99,0,Zt),o.fill(),o.save(),o.translate(136,128),o.fillStyle="#312330";for(let c=0;c<12;c++)o.rotate(Zt/12),o.fillRect(-4,-91,8,19);o.rotate(-Zt/60),o.fillRect(-4,-69,8,73),o.rotate(Zt*11/720),o.fillRect(-6,-48,12,56),o.restore(),o.fillStyle="#ffe9bb",o.textAlign="center",o.textBaseline="middle",o.font="bold 106px Georgia, serif",o.fillText("N O \xCB L",634,97),o.font="bold 48px Georgia, serif",o.fillText("P L A T F O R M   \xB7   2 5",634,190),o.fillStyle="#deb262",o.fillRect(274,37,5,182)});Ae(e,new Dn(.553,.142),new $e({map:r}),0,.469,.032);for(let[o,a,l,c,h]of[[-.316,.091,.061,.432,s],[-.328,.101,.174,.117,$i],[.281,.064,.061,-.221,Hf]]){let u=he(t,o,l,a);u.rotation.y=c,Gt(u,h,0,0,0,.181,.108,.102),Gt(u,qe,0,.025,0,.187,.007,.105);for(let d of[-1,1])Gt(u,pn,.056*d,0,0,.012,.112,.106),Gt(u,Ue,.056*d,.022,.055,.021,.021,.006);hi(u,qe,[[-.029,.052,0],[-.02,.072,0],[.02,.072,0],[.029,.052,0]],.006,8)}return Kn(t,0,0,1.08,.318),Qe(t)}function sm(i,t){let[e,n,s,r,o]=t==="coast"?[.332,1.187,-.027,-.177,1]:t==="library"?[1.275,.897,-.019,-.083,.91]:[1.382,.431,.862,-.38,.597],a=he(i,e,n,s);if(a.rotation.y=r,a.scale.setScalar(o),t!=="library"){Gt(a,qe,0,-.018,0,.381,.026,.131),Gt(a,Ue,0,-.035,0,.362,.009,.119);for(let u of[-1,1])Gt(a,qe,.107*u,-.052,-.005,.027,.097,.022).rotation.x=.82}re(a,Be,0,.002,.015,.203,.022,.082);let l=he(a,.045,.022,.045);l.rotation.y=-.943;let c=te(7356984),h=te(14439970);re(l,c,0,.084,0,.063,.066,.083).rotation.x=-.45,re(l,pn,0,.067,.015,.058,.047,.072),re(l,h,0,.092,.045,.056,.052,.054),re(l,c,0,.132,.036,.054,.054,.059),re(l,h,0,.127,.065,.044,.041,.041),ae(l,Ue,0,.134,.115,0,.015,.042,8).rotation.x=Zt/4;for(let u of[-1,1])re(l,qe,u*.058,.085,-.028,.017,.043,.076).rotation.x=-.305,re(l,Cr,u*.04,.144,.074,.009),re(l,el,u*.044,.147,.08,.003),re(l,c,u*.015,.089,-.104,.02,.01,.062).rotation.x=.354,ae(l,qe,u*.021,.021,0,.004,.003,.04,6).rotation.x=-.185,re(l,qe,u*.021,.004,.011,.006,.004,.022);return Qe(a)}function di(i,t,e,n,s,r,o){let a=r/2,l=new rn;l.moveTo(-a,0),l.lineTo(-a,o-a),l.absarc(0,o-a,a,Math.PI,0,!0),l.lineTo(a,0),l.closePath(),Ae(i,new wn(l,{depth:.019,curveSegments:10,bevelEnabled:!1}),t,e,n,s)}function rm(i,t,e,n,s){let r=Hn(i,Ch,t,e,n,s,s*.24,22);r.rotation.x=0;for(let o=0;o<12;o++)re(i,o%2?$i:Ue,t+s*Bt(o*Zt/12),e+s*Yt(o*Zt/12),n+s*.19,s*.11);for(let o of[-1,1])re(i,$i,t+o*s*.27,e-s*.87,n+s*.24,.34*s,.22*s,.1*s).rotation.z=o*.37}function gb(i){let t=En(442),e=[$i,Ch,Ue,qe,Hf,pi];Gt(i,Ah,0,.778,0,2.19,1.55,1.012);for(let o of[-1,1]){for(let a of[!1,!0]){let l=he(i);l.rotation.y=a?o*Zt*.25:o>0?0:Math.PI;let c=a?1.096:.512;for(let h of a?[-.232,.232]:[-.84,-.426,0,.426,.84])if(!(!a&&o>0&&Math.abs(h)<.7)){for(let u of[.182,.9])if(di(l,pn,h,u,c,.348,.51),di(l,qe,h,u+.022,c+.012,.301,.454),di(l,Rr,h,u+.043,c+.026,.267,.407),Gt(l,qe,h,u+.29,c+.048,.28,.019,.019),Gt(l,qe,h,u+.258,c+.05,.012,.389,.019),Gt(l,Be,h,u,c+.04,.357,.035,.111),!a&&o>0||a&&o<0)for(let d=0;d<2;d++){let f=u+.046+.122*d;Gt(l,qe,h,f,c+.06,.275,.016,.036);for(let m=-4;m<=4;m++){if(!m||t()<.105)continue;let y=.056+.044*t(),p=h+m*.027;Gt(l,e[Math.floor(t()*e.length)],p,f+y/2,c+.064,.023,y,.024),Gt(l,Ue,p,f+.027,c+.078,.022,.008,.005)}}}}for(let a of[-1.073,-.621,.621,1.073]){Gt(i,pn,a,.797,o*.502,.076,1.467,.081);for(let l=0;l<8;l++)Gt(i,Ho,a,.19+l*.175,o*.517,.091,.071,.067)}}for(let[o,a,l,c,h]of[[.067,.124,2.282,1.116,pn],[.785,.083,2.246,1.098,pn],[.83,.028,2.298,1.131,Be],[1.489,.072,2.304,1.131,pn],[1.556,.078,2.342,1.175,pi],[1.594,.032,2.392,1.204,Ue],[1.643,.069,2.398,1.22,Be]])Gt(i,h,0,o,0,l,a,c);di(i,pi,0,.165,.525,.584,1.012),di(i,Rr,0,.18,.541,.537,.956);for(let o=1;o<8;o++){let a=o*Zt/16;Gt(i,qe,.132*Yt(a),.868+.132*Bt(a),.563,.273,.014,.018).rotation.z=a}for(let o of[-1,1]){let a=o*.128;Gt(i,qe,a,.515,.564,.248,.684,.046),Gt(i,Rr,a,.61,.591,.179,.394,.012);for(let l of[.544,.681])Gt(i,qe,a,l,.6,.19,.019,.023);Gt(i,qe,a,.606,.6,.016,.396,.023),Gt(i,Ue,a,.284,.59,.18,.149,.015),Gt(i,Ah,a,.284,.599,.161,.128,.013),re(i,Ue,o*.045,.387,.615,.022)}rm(i,0,.667,.621,.127);for(let o=0;o<4;o++)Gt(i,o%2?pn:Ho,0,.024+o*.044,.79-o*.046,1.32-.052*o,.046,.476),Gt(i,Be,0,.046+o*.044,1.014-o*.046,1.319-.052*o,.012,.033);for(let o of[-.492,-.33,.33,.492]){ae(i,Ho,o,.782,.744,.052,.069,1.102,16);for(let[l,c,h,u]of[[.213,.086,.079,pn],[.27,.073,.034,Ue],[1.252,.068,.032,Ue],[1.279,.081,.032,pn],[1.315,.094,.039,Ho]])ae(i,u,o,l,.744,c,c,h,16)}Gt(i,pn,0,1.409,.66,1.362,.169,.423),Gt(i,Ue,0,1.409,.878,1.258,.141,.027);let n=Ci(1024,128,(o,a,l)=>{o.fillStyle="#133e47",o.fillRect(0,0,a,l),o.fillStyle="#ffe599",o.font="bold 92px Georgia, serif",o.textAlign="center",o.textBaseline="middle",o.fillText("L I B R A R Y",a/2,l*.54,.91*a);for(let c of[68,a-68])o.beginPath(),o.moveTo(c,36),o.lineTo(c+15,64),o.lineTo(c,92),o.lineTo(c-15,64),o.fill()}),s=Ae(i,new Dn(1.227,.126),new $e({map:n}),0,1.409,.894),r=new rn([new Mt(-.672,0),new Mt(0,.367),new Mt(.672,0)]);Ae(i,new wn(r,{depth:.432,bevelEnabled:!1}),Ah,0,1.491,.465);for(let o of[-1,1]){let a=-o*.49;Gt(i,pn,o*.344,1.691,.688,.816,.06,.455).rotation.z=a,Gt(i,Be,o*.344,1.726,.688,.825,.052,.477).rotation.z=a,Gt(i,pn,o*.076,1.628,.921,.159,.119,.034).rotation.z=o*.235;for(let l=0;l<3;l++)Gt(i,Ue,o*.078,1.602+l*.028,.94,.121,.009,.014).rotation.z=o*.235}for(let[o,a,l,c]of[[pi,1.71,.554,.093],[pn,1.894,.481,.31],[Ue,2.052,.508,.037],[Be,2.083,.517,.047]])ae(i,o,0,a,-.037,l,l,c,48);for(let o=0;o<16;o++){let a=he(i,0,0,-.037);a.rotation.y=o*Zt/16,di(a,pi,0,1.787,.477,.122,.217),di(a,Rr,0,1.804,.488,.085,.177),Gt(a,qe,0,1.896,.51,.008,.166,.006);let l=[];for(let c=0;c<=8;c++){let h=c*Zt/32;l.push([0,2.095+.523*Bt(h),.486*Yt(h)])}hi(a,o%2?Ue:Be,l,.012,12)}Ae(i,new Ge(1,48,20,0,Zt,0,Zt/4),Hf,0,2.094,-.037).scale.set(.479,.517,.479),ae(i,Ue,0,2.613,-.037,.115,.138,.071,20),ae(i,el,0,2.73,-.037,.083,.086,.177,12);for(let o=0;o<8;o++)ae(i,pi,.087*Bt(o*Zt/8),2.73,-.037+.087*Yt(o*Zt/8),.009,.009,.18,6);return ae(i,Be,0,2.86,-.037,.027,.142,.128,16),re(i,Ue,0,2.939,-.037,.048),ae(i,Ue,0,3.027,-.037,0,.021,.161,10),s}function om(i){let t=he(i),e=he(t,.486,0,-.678);e.rotation.y=-.083;let n=gb(e);Kn(t,.478,-.63,3.19,2.42);let s=[fn(e,0,2.74,.073,.744,16757572,.62)];for(let a of[-.836,.836])s.push(fn(e,a,1.147,.611,.533,16757324,.34));let r=[[-.127,.21,.15],[.878,.3,.155],[1.148,.427,.18],[1.414,.574,.16],[1.649,.716,.141]];for(let[a,l,c]of r){let h=ae(t,te(9079190),a,.006,l,c,c,.012,7);h.scale.z=.54,h.rotation.y=-.44}for(let[a,l,c]of[[-1.808,.205,1.21],[-1.576,.382,.758],[1.898,-.268,1.212],[1.789,.142,.871]]){ae(t,qe,a,.086,l,.036,.049,.171,8);for(let h=0;h<6;h++){let u=.137+c*h*.125,d=c*(.224-.028*h),f=h*.738;ae(t,Ch,a,u,l,0,d,c*.3,10).rotation.y=f,ae(t,Be,a,u+c*.043,l,0,d*.944,c*.275,10).rotation.y=f}Kn(t,a,l,.689,.493)}for(let a of[-1,1]){let l=he(e,.776*a,0,.789);for(let[c,h,u,d,f]of[[pn,.033,.093,.125,.066],[pn,.106,.118,.063,.086],[Ah,.159,.127,.113,.041],[pn,.197,.136,.128,.043]])ae(l,c,0,h,0,u,d,f,16);re(l,Ch,0,.257,0,.137,.129,.14),re(l,Be,0,.333,0,.124,.074,.121);for(let c=0;c<9;c++)re(l,$i,.139*Yt(c*Zt/9),.259+.019*Bt(3*c),.135*Bt(c*Zt/9),.017)}Qe(t);let o=t.children.find(a=>a.userData.paint==="glow").material;return{g:t,windows:[[1.28,1.139,.008],[.44,.91,-.07],[.49,1.923,-.205],[-.392,1.173,-.136]],update(a,l){o.color.setScalar(.08+.92*l),n.material.color.setScalar(.18+.82*l);for(let[c,h]of s.entries())h.material.opacity=l*(c?.29:.67)}}}function yb(i){let t=r=>.489-r*.093,e=En(991),n=[4280931,5991797,8293269,3161424].map(r=>te(r));for(let r=0;r<18;r++){let o=r*Zt/18,a=.504+e()*.118,l=.074+.099*e(),c=Ae(i,new bo(.213,0),n[r%4],a*Bt(o),.013,a*Yt(o));c.rotation.set(-.17,e()*Zt,.2),c.scale.set(1,l*5,.82),re(i,Be,a*Bt(o),l*.89,a*Yt(o),.158,.033,.125)}for(let[r,o,a,l,c]of[[pi,.126,.56,.608,.226],[Ho,.254,.571,.573,.065],[Ue,.307,.482,.511,.051],[pi,2.454,.445,.271,.13],[Ue,2.526,.452,.463,.048],[Be,2.563,.451,.461,.039],[$i,2.677,.292,.304,.193],[Ue,2.794,.321,.324,.045],[el,2.987,.279,.273,.361],[pi,3.184,.356,.32,.057],[$i,3.298,.112,.37,.191],[Be,3.348,.091,.327,.158],[Ue,3.443,.068,.123,.046]])ae(i,r,0,o,0,a,l,c,48);for(let r=0;r<5;r++){let o=.33+r*.415;ae(i,r%2?$i:Ho,0,o+.2075,0,t(o+.415),t(o),.415,48)}for(let r=0;r<20;r++){let o=r*Zt/20;ae(i,Cr,.43*Bt(o),2.672,.43*Yt(o),.011,.013,.208,8),!(r%2)&&ae(i,Cr,.28*Bt(o),2.986,.28*Yt(o),.018,.018,.375,8)}for(let r of[2.627,2.772])Hn(i,Cr,0,r,0,.43,.013,48);Hn(i,Be,0,2.785,0,.43,.011,48),Hn(i,Ue,0,3.024,0,.279,.009,36),re(i,Ue,0,3.495,0,.056),ae(i,Ue,0,3.612,0,.004,.019,.211,8);for(let r=0;r<4;r++){let o=he(i);o.rotation.y=r*Zt/4;let a=he(o,0,1.365,t(1.365));a.rotation.x=-.091;for(let[c,h,u]of[[Cr,0,.158],[Ue,.023,.133],[Rr,.041,.101]])ae(a,c,0,0,h,u,u,.032,32).rotation.x=Zt/4;for(let c of[0,Zt/4])Gt(a,Cr,0,0,.063,.209,.017,.015).rotation.z=c;let l=he(o,0,2.04,t(2.04));l.rotation.x=-.091,di(l,pi,0,-.126,-.009,.152,.276),di(l,Rr,0,-.102,.006,.11,.231),Gt(l,Cr,0,.013,.03,.013,.22,.018),Gt(l,Be,0,-.103,.026,.176,.032,.057)}let s=he(i,0,.131,.459);s.rotation.x=-.089,di(s,pi,0,0,0,.449,.691),di(s,qe,0,.01,.021,.357,.641),di(s,Rr,0,.18,.032,.274,.416),Gt(s,qe,0,.399,.058,.027,.431,.016),Gt(s,qe,0,.454,.059,.28,.018,.018),rm(s,0,.357,.091,.103);for(let r=0;r<3;r++)Gt(i,r===2?Be:pi,0,.037+r*.048,.714-r*.075,.438,.055,.246)}function xb(i){let t=te(11569244);for(let n=0;n<13;n++){let s=-.801+n*.13;Gt(i,n%2?qe:te(9524290),1.358,.064,s,.618,.087,.129),n%3===0&&re(i,Be,1.21,.111,s,.142,.016,.063)}for(let n of[-1,1]){let s=1.358+.253*n;for(let r=0;r<=4;r++){let o=-.83+r*.408;ae(i,qe,s,.188,o,.045,.048,.373,10),ae(i,Ue,s,.319,o,.052,.052,.027,12),re(i,Be,s,.38,o,.06,.027,.065),r>0&&hi(i,t,[[s,.289,o],[s,.214,o-.196],[s,.289,o-.408]],.016,9)}}let e=Hn(i,$i,1.352,.28,.823,.159,.048,36);e.rotation.x=0;for(let n=0;n<4;n++){let s=n*Zt/4;Ae(i,new Jn(.159,.05,8,8,.442),Be,1.352,.28,.823).rotation.z=s-.221}}function vb(i){let t=he(i,.113,0,-.059),e=te(3438480),n=te(9091022),s=te(6387345),r=En(388);re(t,e,1.239,.003,-.063,.784,.012,1.204),re(t,n,1.239,.002,-.063,.819,.01,1.222);for(let o=0;o<32;o++){let a=o*Zt/32,l=1.239+.783*Yt(a),c=-.063+1.141*Bt(a);o%3===1&&re(t,s,l,.013,c,.103,.069,.12),re(t,Be,l,.02+(o%3===1?.041:0),c,.128,.018+.022*r(),.151)}for(let o=0;o<61;o++){let a=r()*Zt,l=Math.sqrt(r()),c=1.239+.727*Yt(a)*l,h=-.063+1.111*Bt(a)*l;re(t,o%5?n:Be,c,.017,h,.022+r()*.058,.002,.004+.007*r())}xb(t)}function _b(i){let t=he(i),e=En(5743),n=new Oe({uniforms:{t:{value:0},dawn:{value:0}},vertexShader:`varying vec2 p;
   void main(){p=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 p;uniform float t,dawn;
   void main(){
    float a=sin(p.y*14.+sin(p.x*1.8+t*.33)+t*1.5);
    float b=sin(p.y*37.+sin(p.x*2.7+t*.4)-t*1.9);
    float c=sin(p.x*4.3+p.y*49.+sin(p.x*7.-p.y*4.+t*1.2));
    float glitter=smoothstep(.57,1.,a*.31+b*.41+c*.28);
    float shore=1.-smoothstep(2.6,3.,length(p));
    vec3 col=mix(vec3(.105,.28,.38),vec3(.324,.567,.674),smoothstep(2.,11.,length(p)));
    col+=vec3(.04,.05,.07)*(a+b*.51)+shore*.18;
    col+=mix(vec3(.52,.68,.74),vec3(1.,.66,.39),dawn)*glitter*.63;
    col+=vec3(.27,.06,.12)*dawn;
    gl_FragColor=vec4(col,1.);
   }`});Ae(t,new us(10.14,96),n,0,-.059,0).rotation.x=-Zt/4;let s=[te(5731467),te(4676465),te(7114148)];for(let r=0;r<54;r++){let o=r*Zt/54,a=2.636+e()*.108,l=Bt(o)*a,c=Yt(o)*a,h=.082+.097*e(),u=Ae(t,new bo(.229,0),s[r%3],l,-.085,c);u.scale.y=h*4,u.rotation.y=o,re(t,Be,l,h*.71-.073,c,.186,.029,.19)}for(let r=0;r<42;r++){let o=r*2.364,a=3.42+e()*6.413,l=a*Bt(o),c=a*Yt(o),h=ae(t,Be,l,-.044,c,.125,.187,.042,6);h.scale.set(.75+e()*2.1,1,.396+e()*.56),h.rotation.y=o}for(let[r,o,a]of[[-4.37,-2.8,.87],[5.25,-4.6,1.27],[4.11,1.05,.65],[-6.24,-5.73,.56]]){let l=he(t,r,-.064,o);l.scale.setScalar(a),l.rotation.y=r>0?-.37:.39;let c=ae(l,$i,0,.105,0,.475,.347,.195,10);c.scale.z=.441,ae(l,qe,0,.603,0,.016,.021,1.11,9);for(let h of[-1,1]){let u=new rn([new Mt(.034*h,.26),new Mt(.446*h,.26),new Mt(.034*h,h>0?.894:1.112)]);Ae(l,new wn(u,{depth:.019,bevelEnabled:!1}),h>0?Be:pn)}re(l,el,0,1.144,0,.038)}return Qe(t),{sea:t,seaMat:n}}function am(i){let t=he(i),e=he(t,.418,0,-.48);e.rotation.y=-.177,yb(e),vb(t),Kn(t,.425,-.48,2.028,1.975);let n=fn(t,.414,2.987,-.158,1.59,16758610,.88),s=fn(t,.344,1.365,-.032,.476,16758069,.52);Qe(t);let r=he(t,.418,2.987,-.48),o=t.children.find(u=>u.userData.paint==="glow").material,a=new Oe({transparent:!0,depthWrite:!1,side:Sn,blending:yr,uniforms:{level:{value:1}},vertexShader:`varying vec2 at;
   void main(){at=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 at;uniform float level;
   void main(){
    float k=1.-smoothstep(.025,.056+.42*at.x,abs(at.y-.5));
    gl_FragColor=vec4(1.,.784,.35,level*k*(1.-at.x)*(1.-at.x)*.35);
   }`}),l=Ae(r,new Dn(1.47,1.18),a,.846,0,0);l.rotation.z=-.046,l.renderOrder=3;let{sea:c,seaMat:h}=_b(t);return{g:t,windows:[[.337,1.365,-.044],[.364,2.07,-.136],[.39,2.991,-.25]],update(u,d,f,m){let y=u*.815;r.rotation.y=y,r.scale.x=1+f*.89,n.material.opacity=d*(.63+.35*Math.max(0,-Bt(y))**9),s.material.opacity=d*.45,a.uniforms.level.value=d,o.color.setScalar(.08+.92*d),c.visible=f>.65,c.position.y=-1.3*(1-gn.smoothstep(f,.65,.945)),h.uniforms.t.value=u,h.uniforms.dawn.value=m?1:0}}}var{sin:ei,cos:Xo,PI:qf,abs:mT}=Math,Wf=B,Ph=te(13098480),bb=te(9022666),Ih=te(14937331),Xf=te(6828330),Wo=te(4794674),lm=te(11105086),Rh=[7374748,9412531,9672356,6848409].map(i=>te(i)),Mb=[8298438,10602200,7115443,6720691].map(i=>Gn(i)),wb=te(2247004),hm=Gn(16767875),Sb=Gn(16773823);function cm(i,t,e,n,s){let r=[],o=[],a=[];for(let c=0;c<=e;c++)for(let h=0;h<=n;h++){let{x:u,y:d,z:f,color:m}=s(c,h);if(r.push(u,d,f),m&&a.push(m.r,m.g,m.b),c&&h){let y=c*(n+1)+h,p=y-n-2;o.push(p,y-1,y,p,y,y-n-1)}}let l=new me;return l.setAttribute("position",new ee(r,3)),a.length&&l.setAttribute("color",new ee(a,3)),l.setIndex(o),l.computeVertexNormals(),Ae(i,l,t)}function Ir(i,t,e,n,s,r,o,a,l){let c=s-e,h=r-n,u=Gt(i,t,(e+s)*.5,(n+r)*.5,o,Math.hypot(c,h)+.007,a,l);u.rotation.z=Math.atan2(h,c)}function Tb(i){let t=he(i,-4.53,0,-2.8);t.rotation.y=.356;let e=n=>.427-.199*n*n;for(let n=0;n<13;n++){let s=qf*(n+.014)/13,r=qf*(n+.986)/13,o=new rn;o.moveTo(.672*Xo(s),-.02+.315*ei(s)),o.lineTo(.672*Xo(r),-.02+.315*ei(r)),o.lineTo(.823*Xo(r),-.013+.393*ei(r)),o.lineTo(.823*Xo(s),-.013+.393*ei(s)),o.closePath();let a=n===6;Ae(t,new wn(o,{depth:a?.53:.495,bevelEnabled:!1}),a?Rh[1]:Rh[n*3%4],0,0,a?-.265:-.2475)}for(let n of[-1,1]){for(let s=0;s<3;s++)Gt(t,Rh[s],n*.851,-.04+.103*s,0,.367-.028*s,.105,.584-.037*s);Gt(t,Rh[2],n*.849,.206,0,.326,.057,.545),Ir(t,Wo,n*1.001,.192,n*1.205,.025,0,.067,.52),Ir(t,Ph,n*1.001,.224,n*1.205,.057,0,.035,.527)}for(let n=0;n<18;n++){let s=n/9-1,r=(n+1)/9-1,o=e(s),a=e(r);Ir(t,Wo,s,o-.036,r,a-.036,0,.082,.528),Ir(t,Ph,s,o+.015,r,a+.015,0,.027,.549)}for(let n of[-1,1]){let s=.237*n;for(let r=0;r<=8;r++){let o=(r-4)*.24,a=e(o),l=r===0||r===8,c=l?.073:.047;if(Gt(t,Xf,o,a+.131,s,c,.26,c),Gt(t,lm,o,a+.226,s,c+.013,.015,c+.013),r<8){let h=o+.24,u=e(h);Ir(t,Xf,o,a+.254,h,u+.254,s,.037,.054),Ir(t,Ih,o,a+.279,h,u+.279,s,.022,.062),Ir(t,Xf,o,a+.122,h,u+.122,s,.026,.033)}if(l&&n===1){Gt(t,Wo,o,a+.317,s,.104,.071,.097),ae(t,lm,o,a+.36,s,.075,.062,.033,6),ae(t,Sb,o,a+.44,s,.065,.05,.136,6);for(let u of[-1,1])Gt(t,Wo,o+u*.046,a+.439,s+.033,.009,.143,.01);ae(t,Wo,o,a+.53,s,.019,.099,.067,6),ae(t,Ih,o,a+.551,s,.006,.083,.054,6);let h=fn(t,o,a+.444,s+.079,.48,16755252,.72);h.renderOrder=3}else Gt(t,Ih,o,a+.281,s,c+.026,.039,c+.025);!l&&n===1&&r%2===0&&ae(t,hm,o,a+.292,s,.021,.024,.051,7)}}return t}function Eb(i,t,e,n){ae(i,Wo,t,.065,e,.028,.046,.29,6);for(let s=0;s<4;s++){let r=.085+n*s*.183,o=n*(.213-.037*s),a=n*(.403-.018*s),l=ae(i,wb,t,r+.5*a,e,0,o,a,8);l.rotation.y=s*.36;let c=ae(i,Ph,t,r+.592*a,e,0,o*.943,a*.957,8);c.rotation.y=l.rotation.y}}function um(i){let t=he(i);t.name="Winter footbridge";let e=En(6171),n=new li([[-2.1,4.94],[-3.28,2.26],[-3.61,.54],[-4.02,-1.34],[-4.53,-2.8],[-5.12,-4.42],[-4.86,-5.96],[-2.46,-7.04],[.15,-7.51],[2.78,-6.89],[4.26,-5.05],[4.63,-3.28],[4.34,-1.77],[3.73,.12],[3.29,2.47],[1.89,4.97]].map(([f,m])=>new Wf(f,0,m)));function s(f){let m=n.getPoint(f),y=n.getTangent(f),p=new Wf(y.z,0,-y.x),g=.78+.07*ei(22*f+.5)+.046*ei(57*f)+.08*ei(qf*f);return(x,w)=>{let M=x*(g+.064*ei(45*f)+.023*Xo(165*f))+.041*ei(61*f);return new Wf(m.x+p.x*M,w,m.z+p.z*M)}}let r=156,o=Array.from({length:r+1},(f,m)=>s(m/r)),a=new ce(2311265),l=new ce(6066868),c=new ce(9354708),h=new $e({vertexColors:!0});cm(t,h,r,10,(f,m)=>{let y=m*.2-1,p=o[f](y,-.065+.0017*ei(f*2+m*.32)),g=.34+.31*(1-y*y)+.11*ei(f*.67+m*.13)+.11*e(),x=Math.exp(-((f/r-4/15)**2)*10900);return p.color=a.clone().lerp(l,g).lerp(c,.067+.085*ei(m*6.6+f*.36)+.037*e()),p.color.multiplyScalar(1-.53*x),p});for(let f of[-1,1]){let m=[.912,.966,1.019,1.104,1.244,1.409,1.61],y=[-.072,-.012,.05,.077,.055,.009,-.115];cm(t,Ph,r,m.length-1,(p,g)=>{let x=f>0?g:m.length-1-g,w=.028*ei(p*.52+f)+.017*Xo(p*1.316-f)+.017*e(),M=m[x]+(x<2?0:w*.47);return o[p](M*f,y[x]+(x>0&&x<6?w:0))})}for(let f=0;f<156;f++){let m=.055+.89*e(),y=(e()-.5)*1.69,p=s(m)(y,-.055),g=f%9===0,x=g?ae(t,bb,p.x,p.y,p.z,.081,.119,.039,6):Gt(t,Mb[f%4],p.x,p.y,p.z,.045+e()*.226,.003,.009+.018*e());if(x.rotation.y=(e()-.5)*.97,g){x.scale.set(1+e()*.6,1,.5+.48*e());let w=ae(t,Ih,p.x,p.y+.022,p.z,.079,.085,.012,6);w.scale.copy(x.scale),w.rotation.y=x.rotation.y}}let u=Tb(t),d=Gn(14265715);for(let f of[-1,1])for(let m=0;m<9;m++){let y=f*(.57+e()*.14);Gt(u,m%4?d:hm,y,-.046,.295+m*.088,.017+.106*e(),.002,.012+e()*.019)}for(let[f,m,y]of[[-6,-3.49,.81],[-6.37,-3.64,1.27],[-6.22,-4.13,.47],[-5.61,-6.58,.96],[-5.1,-7.12,.61],[3.96,-7.49,.81],[4.41,-7.14,.52],[5.89,-3.89,1.15],[5.66,-3.34,.71],[5.81,-2.62,1.32],[6.19,-2.67,.88],[5.3,-1.19,.53],[4.69,.86,.72],[-4.78,.99,.71]])Eb(t,f,m,y);return Qe(t),t}function fm(){let i=new Ee;i.name="Christmas Express";let t=(m,y=.12,p=.42)=>new mn({color:m,metalness:y,roughness:p}),e=t(8787242,.35,.3),n=t(11938608,.3),s=t(1645346,.54),r=t(790550,.32),o=t(16760656,.66,.26),a=t(16120575,0,.85),l=t(2375238,.25,.16),c=new mn({color:16773810,emissive:16759880,emissiveIntensity:2.4});function h(m,y,p,g,x){let w=new De(m,y);return w.position.set(p,g,x),i.add(w),w}let u=(m,y,p,g,x,w,M)=>h(new Je(x,w,M),m,y,p,g);function d(m,y,p,g,x,w,M="y",A=x,E=16){let _=h(new Mn(A,x,w,E),m,y,p,g);return M==="x"&&(_.rotation.z=-Math.PI/2),M==="z"&&(_.rotation.x=Math.PI/2),_}function f(m,y,p,g,x,w,M){h(new Ge(1,10,6),m,y,p,g).scale.set(x,w,M)}u(s,-.018,.162,0,.9,.058,.248),u(e,-.018,.201,0,.92,.045,.316),u(o,-.018,.222,0,.924,.009,.32),u(r,-.484,.155,0,.032,.07,.29),u(n,.444,.173,0,.038,.062,.334),u(o,.488,.045,0,.024,.015,.33);for(let m=-4;m<=4;m++)u(e,.466,.098,m*.036,.016,.119,.016).rotation.z=.4;for(let m of[-1,1]){for(let[y,p]of[[-.318,.111],[-.06,.111],[.266,.082]]){let g=m*.166;d(r,y,p,m*.146,p,.038,"z",p,24),d(e,y,p,g,p*.82,.004,"z"),h(new Jn(p*.83,.005,5,20),o,y,p,m*.17);for(let x=0;x<6;x++)u(o,y,p,m*.17,1.65*p,.007,.005).rotation.z=x*Math.PI/6;d(s,y,p,m*.173,.023,.009,"z",.023,10),d(o,y,p,m*.179,.014,.006,"z",.014,10)}u(s,-.16,.078,m*.178,.266,.017,.008);for(let y of[-.289,-.031])d(o,y,.078,m*.18,.013,.01,"z",.013,8)}u(e,-.312,.35,0,.294,.25,.286);for(let m of[-1,1]){u(o,-.312,.307,m*.145,.294,.009,.006);for(let y of[-.375,-.25])u(o,y,.389,m*.145,.105,.125,.009),u(l,y,.389,m*.15,.089,.108,.005),u(o,y,.408,m*.154,.09,.006,.004);u(o,-.312,.266,m*.146,.079,.036,.009),u(n,-.312,.266,m*.152,.066,.024,.005)}u(o,-.312,.476,0,.344,.012,.351),u(s,-.312,.493,0,.354,.025,.36),u(a,-.312,.511,0,.358,.02,.37),f(a,-.312,.519,0,.177,.029,.183);for(let m of[-1,1])for(let y of[-.432,-.393,-.208])f(a,y,.503,m*.173,.025,y===-.432?.023:.015,.012);d(s,.115,.323,0,.115,.57,"x",.115,24);for(let m of[-.136,.009,.19,.384])d(o,m,.323,0,.119,.013,"x",.119,24);return d(r,.406,.323,0,.106,.023,"x"),d(o,.426,.323,0,.064,.025,"x"),f(c,.439,.323,0,.025,.052,.052),d(e,.096,.455,0,.052,.062),d(o,.096,.478,0,.055,.01),f(o,.096,.485,0,.05,.026,.05),d(r,.297,.456,0,.048,.069,"y",.04),d(o,.297,.482,0,.045,.012),d(r,.297,.511,0,.04,.05,"y",.073),d(s,.297,.54,0,.077,.016),d(r,.297,.549,0,.061,.002),i}function dm(){let i=new Ee;i.name="Holly Street Lantern";let t=(p,g=.1,x=.45)=>new mn({color:p,metalness:g,roughness:x}),e=t(2374710,.62,.36),n=t(1320739,.52),s=t(15906380,.7,.27),r=t(16120831,0,.88),o=t(12916267,.15,.32),a=t(15805745,.12,.25),l=t(1139522),c=t(607278),h=new mn({color:16772489,emissive:16761372,emissiveIntensity:1.85,roughness:.22,flatShading:!0});function u(p,g,x=0,w=0,M=0){let A=new De(p,g);return A.position.set(x,w,M),i.add(A),A}function d(p,g){let x=g.map(([w,M])=>new Mt(w,M));return u(new Gi(x,20),p)}function f(p,g,x,w,M=w,A=16){let E=new Mn(M,w,x-g,A),_=u(E,p,0,(g+x)/2,0);return _.rotation.y=Math.PI/A,_}function m(p,g,x,w,M,A,E){let _=u(new Ge(1,10,7),p,g,x,w);return _.scale.set(M,A,E),_}d(e,[[0,0],[.084,0],[.084,.017],[.075,.025],[.075,.038],[.061,.047],[.052,.068],[.046,.14],[.049,.152],[.048,.162],[.032,.181],[.024,.21],[.019,.53],[.026,.56],[.033,.568],[.033,.583],[.027,.59],[.034,.61],[.066,.631],[.084,.638]]);for(let[p,g]of[[.023,.077],[.15,.05],[.192,.031],[.534,.023],[.572,.035],[.613,.041]])f(s,p,p+.007,g);for(let p=0;p<10;p++){let g=p*Math.PI/5,x=u(new Je(.008,.078,.007),n,.05*Math.sin(g),.105,.05*Math.cos(g));x.rotation.order="YXZ",x.rotation.y=g,x.rotation.x=-.08}f(n,.633,.65,.082,.101,6),f(s,.65,.658,.102,.102,6),f(e,.658,.672,.101,.085,6),f(h,.671,.856,.081,.115,6);for(let p=0;p<6;p++){let g=(p+.5)*Math.PI/3,x=u(new Je(.013,.19,.014),e,.099*Math.sin(g),.7635,.099*Math.cos(g));x.rotation.order="YXZ",x.rotation.y=g,x.rotation.x=Math.atan2(.034,.185)}f(e,.849,.865,.12,.129,6),f(s,.865,.873,.133,.133,6),f(n,.873,.885,.146,.146,6),f(e,.885,.956,.146,.029,6),f(r,.887,.899,.149,.151,6),f(r,.899,.96,.151,.038,6);for(let[p,g]of[[-.053,.013],[-.032,.009],[.047,.017]])m(r,p,.893,.126,g,g*1.35,.008);f(s,.956,.967,.032,.024),m(s,0,.978,0,.022,.022,.022);function y(p,g,x,w,M){let A=[[0,0],[.25,.24],[.38,.14],[.56,.27],[.64,.13],[.82,.18],[.84,.08],[1,0]],E=[];for(let[b,T]of A)E.push(b,-T,0,b,0,Math.sin(b*Math.PI)*.1,b,T,0);let _=[];for(let b=0;b<E.length/3-3;b+=3)for(let T of[b,b+1])_.push(T,T+3,T+1,T+1,T+3,T+4);let S=new me;S.setAttribute("position",new ee(E,3)),S.setIndex(_),S.computeVertexNormals();let v=u(S,M,p*.016,x,.043);v.scale.setScalar(w),v.rotation.z=p>0?g:Math.PI-g}for(let p of[-1,1]){y(p,.52,.59,.082,l),y(p,-.1,.587,.088,c),y(p,-.66,.58,.066,l);let g=u(new Je(.023,.067,.008),o,p*.021,.549,.059);g.rotation.z=p*.46;let x=u(new Jn(.022,.008,8,20),o,p*.034,.585,.069);x.scale.set(1.32,.83,1),x.rotation.z=p*.29;for(let[w,M]of[[.059,.611],[.074,.604],[.072,.621]])m(a,p*w,M,.058,.009,.009,.009)}return m(a,0,.58,.078,.017,.016,.013),i}var Ji=16773067,Lh=16760649,pm=2170152,Ab=[{coat:13972793,trim:9576501,cap:15352130,brim:Ji,stitch:13447224,scarf:Ji,stripe:15293250,mitten:12067387,hair:7682337,skin:16764313,style:"bob",hat:"knit"},{coat:2189204,trim:1521756,cap:3573934,brim:1722737,stitch:Ji,scarf:Lh,stripe:13133347,mitten:1655649,hair:4334890,skin:16365700,style:"short",hat:"knit"}];function Cb(i,t){let e=Ab[i<0?0:1],n={...e};for(let o of["coat","scarf","hair"])/^#[0-9a-f]{6}$/i.test(t?.[o])&&(n[o]=Number.parseInt(t[o].slice(1),16));["short","bob","long","bun"].includes(t?.style)&&(n.style=t.style),["knit","beret","none"].includes(t?.hat)&&(n.hat=t.hat);let s=(o,a)=>new ce(o).multiplyScalar(a).getHex(),r=(o,a)=>new ce(o).lerp(new ce(Ji),a).getHex();if(n.coat!==e.coat&&(n.trim=s(n.coat,.46),n.mitten=s(n.coat,.68),n.cap=r(n.coat,.055),n.brim=i<0?Ji:n.trim,n.stitch=i<0?n.coat:Ji),n.scarf!==e.scarf){let o=new ce(n.scarf);n.stripe=o.r+o.g+o.b>1?s(n.scarf,.5):r(n.scarf,.29)}return n.sheen=r(n.hair,.026),n}function Zf(i,t,e){let n=[],s=[],r=[],o=[];function a(d,f){let m=n.length/3,{position:y,normal:p}=f.attributes,g=new ce(d);n.push(...y.array),s.push(...p.array);for(let x=0;x<y.count;x++){let w=y.getX(x),M=y.getY(x),A=y.getZ(x),E=.97+.033*Math.sin(158*w+10*Math.sin(8*M+2*A));r.push(g.r*E,g.g*E,g.b*E)}for(let x of f.index.array)o.push(m+x)}function l(d,f,m,y,p,g,x,w=0,M=0,A=12){let E=new Ge(1,A,Math.max(4,A/2));a(d,E.scale(p,g,x).rotateZ(w).rotateY(M).translate(f,m,y))}function c(d,f,m=1,y=0,p=0,g=20){let x=f.map(([w,M])=>new Mt(M,w));a(d,new Gi(x,g).scale(1,1,m).translate(y,0,p))}e(l,c,a);let h=new me;h.setIndex(o),h.setAttribute("position",new ee(n,3)),h.setAttribute("normal",new ee(s,3)),h.setAttribute("color",new ee(r,3));let u=new De(h,t);return u.name=i,u.castShadow=!0,u.receiveShadow=!0,u}function Rb(i,t,e){return Zf("coat",e,(n,s,r)=>{for(let a of[-.059,.059])s(3747905,[[.07,.034],[.224,.043]],1,a,0,12),s(6896170,[[0,0],[0,.046],[.006,.05],[.016,.05]],1.51,a,.019,16),s(pm,[[.012,.049],[.029,.05],[.047,.045],[.062,.031],[.067,0]],1.54,a,.019,16),s(pm,[[.032,.045],[.094,.041],[.096,.046],[.11,.046],[.115,.042],[.115,.033]],1.1,a,-.006,12),s(t.scarf,[[.114,.039],[.124,.039],[.126,.034]],1,a,0,12);s(t.trim,[[.168,0],[.168,.121],[.175,.14],[.199,.14]],.81),s(t.coat,[[.18,.134],[.188,.143],[.204,.143],[.346,.12],[.41,.119],[.448,.099],[.467,.06],[.471,0]],.81),s(t.scarf,[[.198,.144],[.205,.144]],.81),r(t.trim,new Je(.014,.228,.011).rotateX(-.09).translate(0,.321,.104));for(let[a,l]of[[.252,.118],[.32,.112],[.388,.106]])n(Lh,0,a,l,.014,.014,.01),n(Ji,-.004,a+.004,l+.009,.004,.004,.002,0,0,8);function o(a,l,c,h,u=.03){r(a,new Je(l,c,u).translate(0,h,0).rotateZ(.16*i).rotateY(.42*i).translate(.048*i,.456,.097))}o(t.scarf,.059,.161,-.075),o(t.stripe,.06,.011,-.135,.031),o(t.stripe,.06,.005,-.119,.031);for(let a=-2;a<=2;a++)n(t.scarf,i*(.071+a*.011),.3+a*.002,.087-a*.005,.005,.017,.01,i*.16,0,8);s(t.scarf,[[.431,.084],[.437,.121],[.452,.136],[.468,.138],[.475,.131],[.484,.142],[.504,.14],[.514,.12],[.517,0]],.91),s(t.stripe,[[.452,.137],[.46,.139]],.91)})}function Ib(i,t,e){return Zf("head",e,(n,s,r)=>{n(t.hair,0,.15,-.051,.172,.17,.132,0,0,20),n(t.skin,0,.15,0,.166,.159,.15,0,0,28);for(let a of[-1,1])n(t.skin,a*.16,.131,0,.022,.033,.023),n(t.hair,a*.149,.185,.052,.025,.06,.04,a*.19),t.style==="bob"?(n(t.hair,a*.137,.101,-.039,.047,.099,.079,a*.09),n(t.hair,a*.155,.122,.045,.029,.085,.043,a*.12)):t.style==="long"&&(n(t.hair,a*.079,.021,-.116,.103,.193,.065,a*.09,a*.27,16),n(t.hair,a*.157,.051,-.046,.039,.166,.081,a*.073),n(t.hair,a*.154,.087,.048,.032,.12,.045,-a*.08),n(t.sheen,a*.153,.094,.089,.009,.073,.006,-a*.08)),n(15695987,a*.09,.103,.118,.027,.014,.005,0,a*.58),n(3284516,a*.061,.139,.139,.014,.02,.009,0,a*.35),n(16775658,a*.061-.003,.145,.147,.0042,.005,.0025,0,0,8);n(15636074,0,.115,.146,.013,.01,.011);let o=new dr(new B(-.023,.092,.138),new B(0,.073,.135),new B(.023,.092,.138));if(r(8928052,new fs(o,8,.0032,5)),t.hat!=="knit"&&r(t.hair,new Ge(1,28,12,0,Math.PI*2,0,1.36).scale(.18,.179,.169).translate(0,.158,-.01)),n(t.hair,.047*i,.235,.125,.093,.039,.034,i*.36,i*.28,18),n(t.hair,-.082*i,.233,.109,.073,.037,.031,-i*.62,-i*.52,18),t.style==="short")n(t.hair,-.009*i,.219,.133,.04,.021,.022,i*.7);else if(t.style==="bun"){let a=t.hat==="none",l=i*(a?.088:.166),c=a?.325:.145,h=a?-.072:-.117;n(t.hair,l,c,h,.087,.08,.085,-i*.35,0,16),n(t.sheen,l+i*.023,c+.013,h+.018,.068,.061,.063,i*.48);let u=a?[i*.102,.287,.058]:[i*.178,.143,.004];for(let d of[-1,1])n(t.scarf,u[0]+.022*d,u[1]+d*i*.01,u[2],.022,.018,.016,i*.34);n(Lh,u[0],u[1],u[2]+.012,.013,.013,.012)}if(t.hat!=="none"){if(t.hat==="beret"){s(t.trim,[[.213,.153],[.221,.178],[.246,.181],[.276,.158]],.98,0,-.006,28);let a=[[0,-.05],[.156,-.049],[.192,-.038],[.207,-.016],[.205,.005],[.188,.034],[.137,.059],[.063,.074],[0,.076]];r(t.cap,new Gi(a.map(([l,c])=>new Mt(l,c)),32).scale(1,1,.94).rotateZ(-i*.156).translate(i*.022,.28,-.012)),n(t.trim,i*.036,.362,-.012,.014,.021,.014,-i*.26),n(Lh,i*.145,.242,.139,.019,.019,.011,0,i*.62),n(Ji,i*.149,.247,.148,.006,.006,.004);return}s(t.cap,[[.252,.168],[.292,.174],[.337,.165],[.372,.142],[.407,.098],[.425,.036],[.427,0]],.98,0,-.005,24),s(t.brim,[[.219,.152],[.222,.177],[.234,.188],[.28,.188],[.295,.179],[.298,.164]],1,0,-.005,24),s(t.brim,[[.318,.17],[.326,.169]],.98,0,-.005,24);for(let a=0;a<24;a++){let l=a*Math.PI/12,c=a%2?.005:.014;r(t.stitch,new Je(c*1.42,c*1.42,.004).rotateZ(Math.PI/4).translate(0,.257,.188).rotateY(l).translate(0,0,-.005))}n(Ji,.014*i,.455,-.01,.059,.055,.059,0,0,16);for(let a=0;a<8;a++){let l=a*Math.PI/4;n(Ji,.014*i+Math.sin(l)*.042,.454+.008*Math.cos(l*4),-.01+Math.cos(l)*.042,.021,.027,.021,0,0,8)}}})}function mm(i,t,e,n){let s=Zf(t?"reaching-arm":"outer-arm",n,(r,o)=>{o(e.coat,[[-.119,.036],[-.1,.043],[-.088,.044],[-.066,.045],[-.044,.046],[-.022,.0465],[-.011,.047],[.01,.041],[.027,.026],[.033,0]],1,0,0,16),o(e.trim,[[-.124,.036],[-.12,.046],[-.093,.046],[-.089,.042]],1,0,0,16),o(e.scarf,[[-.117,.047],[-.109,.047]],1,0,0,16),r(e.mitten,0,-.1485,0,.037,.046,.038),r(e.mitten,-.015*i,-.142,.029,.016,.026,.016,i*.24,0,8)});return s.position.set(i*.097,.432,.005),s.rotation.set(t?-.273:-.32,0,i*(t?.39:.265),"ZXY"),Pb(s,t?-i:i,t),s}var Yf=new B(0,1,0),gm=new B(0,-1,0);function Pb(i,t,e){let n=t<0,s=i.position.clone();s.y=n?e?.347:.372:.427,s.x=t*((e?-.089:.089)-.067*s.y),s.z+=.105*s.y;let r=e?n?.218:.203:n?.239:.222,o=new B(-t*r,n?.3:e?.404:.388,e?-.117:n?.108:.12).applyAxisAngle(Yf,t).sub(s),a=o.length(),l=new hn().setFromUnitVectors(gm,o.normalize()),c=new B(0,n?-.023:-.011,e?-.04:.061).applyAxisAngle(Yf,t).applyQuaternion(l.clone().invert());c.y=0,i.userData.pose={home:i.position.clone(),rest:i.quaternion.clone(),shoulder:s,turn:l};let h=i.geometry,{position:u,normal:d}=h.attributes,f=u.clone(),m=d.clone(),y=new B,p=new B,g=new hn,x=a-.0585;for(let w=0;w<u.count;w++){y.fromBufferAttribute(u,w);let M=-y.y,A=gn.clamp(M/.09,0,1),E=4*A*(1-A)**2;p.copy(c).multiplyScalar(4*(1-A)*(1-3*A)),p.y=-x,g.setFromUnitVectors(gm,p.normalize()),y.y=-(M-A*.09),y.applyQuaternion(g).addScaledVector(c,E),y.y-=A*x,f.setXYZ(w,y.x,y.y,y.z),y.fromBufferAttribute(d,w).applyQuaternion(g),m.setXYZ(w,y.x,y.y,y.z)}h.morphAttributes.position=[f],h.morphAttributes.normal=[m],i.updateMorphTargets()}function ym(i,t){let e=i.userData.pose;i.position.lerpVectors(e.home,e.shoulder,t),i.quaternion.slerpQuaternions(e.rest,e.turn,t),i.morphTargetInfluences[0]=t}function $f(i,t){let e=Cb(i,t),n=new mn({vertexColors:!0,roughness:.73}),s=new Ee;s.name=i<0?"cranberry":"bluebell",s.userData.side=i;let r=Ib(i,e,n);return r.position.y=.49,s.add(Rb(i,e,n),r,mm(-i,!0,e,n),mm(i,!1,e,n)),Jf(s,0),s}function Jf(i,t,e="palm"){let n=i.userData.side,s=gn.clamp(t,0,1),r=e==="hug"?s:0,o=i.getObjectByName("reaching-arm"),a=i.getObjectByName("head"),l=i.getObjectByName("coat");if(ym(o,r+(n>0?.74:-.16)*r*(1-r)),ym(i.getObjectByName("outer-arm"),r),l.matrixAutoUpdate=!1,l.matrix.makeShear(0,0,-n*.067*r,.105*r,0,0),l.matrixWorldNeedsUpdate=!0,a.position.set(0,.49,0),e!=="hug"){let h=e==="wait"?0:e==="heart"?1.52:.81;o.rotation.set(-.273-(e==="heart"?.16*s:0),0,-n*(.39+h*s),"ZXY"),a.rotation.set(-.018-.024*s,-n*(.05+.32*s),n*(.01+.084*s),"YXZ");return}let c=r*r*(2-r);a.position.set(-n*.052*c,.49,n*.026*c).applyAxisAngle(Yf,n),a.rotation.set(-.018+(n<0?-.192:.083)*c,-n*(.05-.2*c),n*.01+(n<0?-.005:-.28)*c,"YXZ")}var Lr=te(14413055),Pi=te(16251647),zs=te(6566187),kn=te(15310133,.65),_m=[te(612166),te(999739),te(1271638)],bm=te(12520743,.47),Dh=Gn(16773550);function xm(i,t,e,n,s){let r=he(i);r.scale.setScalar(t),ae(r,zs,0,.09,0,.036,.045,.18,9);let o=e?8:5;for(let a=0;a<o;a++){let l=a/o,c=.1+.795*l,h=(e?.316:.25)*(1-l*.82),u=(1.67-l*.34)*.8/o,d=n()*Zt,f=e?17:9,m=f*4,y=w=>{let M=[],A=[];for(let _=0;_<5;_++)for(let S=0;S<=m;S++){let v=S/m*Zt+d,b=Yt(v*f+d*.357),T=.05*Bt(5*v+d)+.054*b+.032*Yt(9*v),R=h*([.18,.91,1,.7,.01][_]+(_>0&&_<4?T:0))*(w?e?.866:1.018:1),L=.012*Bt(v*4+d)+.008*b,z=[.02,0,.13,.38,1][_],H=c+z*u+(_<4?L:0)+(w?.014+(e?.018:0)+.005*Bt(v*6):0);if(M.push(Bt(v)*R,H,Yt(v)*R),_>0&&S>0){let N=_*(m+1)+S;A.push(N-m-2,N-m-1,N,N-m-2,N,N-1)}}let E=new me;E.setAttribute("position",new ee(M,3)),E.setIndex(A),E.computeVertexNormals(),Ae(r,E,w?Pi:_m[a%3])};if(y(!1),y(!0),!e)continue;let p=Math.round(h*117)+5,g=w=>{let M=h*1.012;return[Bt(w)*M,c+.025+.022*Yt(4*w+.6*a),Yt(w)*M]},x=[];for(let w=0;w<=60;w++)x.push(g(w*Zt/60));hi(r,kn,x,.0025,75);for(let w=0;w<p;w++){let M=w*Zt/p+a*.28,[A,E,_]=g(M);if(re(r,Dh,A,E,_,.0054+n()*.002),_>-.01){let S=fn(r,A,E,_+.005,.054+n()*.026,w%4?16756535:16767372,.98);s.push(S)}if(w%3===0){let S=.012+.006*n(),v=(a+w)%4===0?kn:bm;re(r,v,A,E-.018,_,S,S*1.08,S),_>0&&re(r,Gn(16771793),A-S*.36,E-.014,_+S*.86,.0025)}}}return e&&(Y0(r,0,1.037,0,.073),s.push(r.children.at(-1),fn(r,0,1.036,.12,.36,16758070,.74))),r}function Lb(i,t,e,n,s){let r=he(i,t,0,e);r.rotation.y=t*.79,Gt(r,s,0,n*.5,0,n*1.13,n,n),Gt(r,s,0,n*.91,0,n*1.21,n*.24,n*1.085);for(let o of[-1,1]){let a=Hn(r,kn,o*n*.117,n*1.14,0,n*.114,n*.023,12);a.rotation.x=.37,a.rotation.z=.45*o}Gt(r,kn,0,n*.52,0,n*.16,n*1.05,n*1.105),Gt(r,kn,0,n*.52,0,n*1.225,n*1.05,n*.16)}var Pr={tree:{x:0,y:0,z:1.17,yaw:0},bridge:{x:0,y:.205,z:1.47,yaw:0},lamp:{x:-.48,y:0,z:1.47,yaw:-.22}},ji=i=>-.193*Qt((Math.abs(i)-.21)/.71),Mm=i=>Math.atan2(ji(i+.002)-ji(i-.002),.004);function Db(i){let t=he(i),e=te(9655354),n=te(9776681),s=te(5251890),r=En(164),o=te(6528698,.26,.28),a=te(10736875,.1),l=-Pr.bridge.y;re(t,o,0,l+.001,.067,.503,.011,.622),re(t,a,-.021,l+.001,.1,.466,.012,.535);for(let d=0;d<20;d++){let f=(r()-.5)*.62,m=.27+r()*.27;re(t,d%3?Lr:o,f,l+.012,m,.024+r()*.046,.002,.005+r()*.004)}for(let d of[-1,1]){for(let f=0;f<8;f++){let m=d*(.46-.04*f+.024*r()),y=.28+.052*f;re(t,f%2?Pi:Lr,m,l+.012,y,.11,.025+.032*r(),.071)}for(let f=0;f<3;f++)Gt(t,f===1?te(6649738):te(8622757),d*.54,l+.016+.034*f,0,.19-.017*f,.033,.493-.023*f)}for(let d=-15;d<=15;d++){let f=d*.059,m=ji(f),y=Mm(f);Gt(t,d%3?e:zs,f,m-.022,0,.064,.031,.467).rotation.z=y}let c=new me,h=[],u=[];for(let d=0;d<=60;d++){let f=(d-30)*.0304,m=d*2;h.push(f,ji(f),-.22,f,ji(f),.22),d<60&&u.push(m,m+1,m+2,m+2,m+1,m+3)}c.setAttribute("position",new ee(h,3)),c.setIndex(u),c.computeVertexNormals(),Ae(t,c,Lr);for(let d of[-1,1]){let f=d*.224,m=(y,p,g,x=0)=>{let w=Array.from({length:29},(M,A)=>{let E=(A-14)*.063;return[E,ji(E)+p,f+d*x]});hi(t,y,w,g,44)};m(n,-.049,.034),m(kn,-.043,.006,.033),m(Pi,-.01,.016,.013);for(let y of[-1,1]){let p=d>0?.43:.23,g=(w,M,A,E=!1)=>{let _=[];for(let S=0;S<=16;S++){let v=y*Se(p,.84,S/16),b=ji(v)+M-(E?.038*Math.abs(Bt(S*Zt/16)):0);_.push([v,b,f]),E&&S%2&&re(t,Dh,v,b-.009,f+.01,.011)}hi(t,w,_,A,24)},x=d>0?.113:.169;g(n,x,.016),g(Pi,x+.013,.01),g(kn,x-.021,.004,!0);for(let w=0;w<=4;w++){let M=y*Se(p,.84,w/4),A=ji(M),E=w%2?.009:.018;Gt(t,w%2?zs:n,M,A+x*.5,f,E*2,x+.024,E*2),!(w%2)&&(ae(t,kn,M,A+x+.018,f,.028,.026,.013,10),re(t,Pi,M,A+x+.026,f,.029,.014,.029),w===0&&d>0&&(ae(t,Dh,M,A+x+.067,f,.031,.025,.078,8),ae(t,kn,M,A+x+.108,f,.038,.041,.011,8),ae(t,Pi,M,A+x+.129,f,.006,.044,.034,8),re(t,kn,M,A+x+.148,f,.008),fn(t,M,A+x+.064,f+.035,.241,16756784,.8)))}}}for(let d of[-.15,.15])Gt(t,s,d,.035,-.24,.035,.105,.056);return Gt(t,n,0,.082,-.298,.47,.043,.235),Gt(t,kn,0,.1,-.298,.47,.009,.237),Gt(t,Pi,0,.111,-.298,.468,.014,.232),Qe(t)}function vm(i){let t=he(i),e=te(2112571,.48),n=te(10048312);for(let r of[-1,1]){let o=r*.325;hi(t,e,[[o,0,-.145],[o,.093,-.216],[o,.097,-.338],[o,0,-.394]],.017,14),hi(t,e,[[o,.107,-.348],[o,.135,-.202],[o,.186,-.193],[o,.2,-.305],[o,.19,-.369],[o,.319,-.413]],.011,18),re(t,kn,o,.316,-.413,.018),re(t,Pi,o,.327,-.413,.016,.009,.016);for(let a=0;a<4;a++)re(t,kn,o,.163+a*.041,-.344-a*.013,.009);re(t,Lr,o,.004,-.33,.126,.035,.147)}for(let r=0;r<4;r++)Gt(t,n,0,.112,-.195-.048*r,.774,.027,.045),Gt(t,r%2?n:zs,0,.163+.041*r,-.367-.013*r,.744,.037,.022).rotation.x=-.305;Gt(t,zs,0,.309,-.411,.79,.031,.049),re(t,Pi,.004,.33,-.414,.407,.023,.043),re(t,Pi,.269,.124,-.283,.127,.02,.106);let s=[];for(let r=0;r<=20;r++){let o=(r-10)*.036,a=.307-.048*Math.abs(Bt(r*Zt/20));s.push([o,a,-.373]),r%2&&re(t,Dh,o,a-.008,-.364,.01)}return hi(t,_m[0],s,.011,30),Kn(t,0,-.275,1.14,.586),Qe(t)}function wm(i){let t=he(i),e=he(t),n=he(t),s=he(t),r=he(t),o=En(1225),a=[],l=he(t),c=he(t),h=ae(r,Lr,0,-.08,0,2.675,2.59,.16,128);Hn(r,Pi,0,-.05,0,2.613,.073,120);for(let at=0;at<68;at++){let rt=o()*Zt,ct=2.46+o()*.14;re(r,Lr,Bt(rt)*ct,-.011,Yt(rt)*ct,.112,.021+o()*.036,.113)}let u=An(e,Vf("tower"),-1.39,0,-.77);u.rotation.y=.27,u.scale.setScalar(1.105);let d=u.localToWorld(new B(0,1.324,.41)),f=[[-1.75,.16,.69,.35],[-1.78,-1.08,.51,.68],[-.42,-1.7,.87,-.13],[1.21,-1.24,.95,-.41],[1.75,-.32,.87,-.24],[1.51,.54,.7,-.38],[-1.29,.8,.52,.37]];for(let[at,[rt,ct,Et,J]]of f.entries()){let Ct=An(l,Vf(["cranberry","ginger","teal"][at%3],at+2),rt,0,ct);Ct.rotation.y=J,Ct.scale.setScalar(Et),Kn(l,rt,ct,1.8*Et,1.42*Et),a.push(fn(l,rt+.52*Et*Bt(J),.49*Et,ct+.52*Et*Yt(J),.94*Et,16751152,.46))}for(let[at,rt,ct]of[[-2.13,-.34,1.22],[-2,.63,.94],[-.9,-1.3,1.85],[.61,-1.69,1.73],[1.56,-1.25,2.08],[2.03,-.82,1.23],[1.91,.34,.99],[1.78,.58,.59],[-1.74,1,.63],[1.54,1.11,.67],[2.08,-.01,1.58],[-2.04,-.81,1.14],[.91,-.19,1.2]])xm(n,ct,!1,o,a).position.set(at,0,rt),Kn(n,at,rt,ct*.72,ct*.69);let m=a.length;xm(s,3.3,!0,o,a).position.set(.02,0,-.373);let p=a.length;Kn(c,0,-.34,2.8,2.4);for(let at=0;at<13;at++){let rt=o()*Zt,ct=1+o()*.14;Lb(s,ct*Bt(rt),-.37+Yt(rt)*ct,o()*.16+.12,[bm,kn,te(2840177),te(11608866)][at%4])}let g=[],x,w;for(let[at,rt,ct]of[[-1.14,1.36,.84],[1.17,1.36,.84],[-1,.18,.64],[1.22,-.07,.67]]){let Et=!g.length,J=g.length>1?l:e,Ct=An(Et?t:J,dm(),at,0,rt);Ct.scale.setScalar(ct);let Ot=fn(Et?t:J,at,.783*ct,rt+.08,.74*ct,16754983,.99);a.push(Ot),g.push(Ot);let W=Kn(Et?t:J,at,rt,ct*.48,ct*.43);Et&&(x=Qe(Ct),w=W)}let M=x.children.find(at=>at.userData.paint==="glow").material,A=vm(t);A.position.set(.032,0,1.003),A.rotation.y=-.117;let E,_=he(t);for(let at=0;at<90;at++){let rt=Zt*at/90;Gt(_,zs,2.333*Bt(rt),.011,2.333*Yt(rt),.056,.021,.235).rotation.y=rt}for(let at of[2.26,2.4])Hn(_,kn,0,.029,0,at,.015,160);let S=Qe(fm());An(t,S,0,0,0),S.scale.setScalar(.76),fn(S,.475,.325,0,.5,16761419,.95);let v="tree",b=he(t,0,0,Pr.tree.z),T=[-1,1].map((at,rt)=>{let ct=An(b,$f(at),0,0,0);ct.scale.setScalar([.654,.697][rt]);let Et=Kn(b,0,0,.47,.28);return{actor:ct,shadowObj:Et,side:at,lookKey:""}}),R=An(b,new To(16750898,1,2.8,2),0,1.33,.18),L=An(t,new To(16761196,2.4,4.5,2),.5,2.5,1.24),z=new Va(13494015,8625091,.94);t.add(z);let H=An(t,new gr(16768945,1.24),-3,6,5),N=An(t,new gr(9751295,2.6),2,4,-3);An(t,new gr(16758355,.77),4,1,3);for(let at of[r,e,l,n,s,_])Qe(at);c.add(s);let G=e.children.find(at=>at.userData.paint==="glow").material,V=l.children.find(at=>at.userData.paint==="glow").material,X={value:1};G.onBeforeCompile=at=>{at.uniforms.wake=X,at.vertexShader=`uniform float wake;
`+at.vertexShader.replace("#include <color_vertex>",`#include <color_vertex>
 vColor.rgb *= .09+.91*smoothstep(0.,.28,wake-.72*clamp((position.x+2.)*.25,0.,1.));`)},V.onBeforeCompile=G.onBeforeCompile;let F=s.children.find(at=>at.userData.paint==="glow").material,U=Ae(t,new us(12,72),te(8496319),0,-.091,0);U.rotation.x=-Zt/4,U.material.transparent=!0,U.renderOrder=-3;let O=nm(t),et=um(t),lt=em(t),ht="town",Y="winter",Z,gt=new Map;function At(at={}){let rt=["library","coast","town"].includes(at.site)?at.site:ht;if(ht!==rt){ht=rt;let J=ht==="town";l.visible=J,n.visible=J,c.scale.setScalar(J?1:ht==="coast"?.578:.536),J?c.position.set(0,0,0):c.position.set(-.727,0,.456),Z&&(Z.g.visible=!1),!J&&!gt.has(ht)&&gt.set(ht,ht==="library"?om(t):am(t)),Z=gt.get(ht),Z&&(Z.g.visible=!0)}["winter","aurora","dawn"].includes(at.sky)&&(Y=at.sky);let ct=Y==="dawn",Et=Y==="aurora";z.color.set(ct?16770764:Et?10876134:13494015),z.groundColor.set(ct?13143722:Et?8748497:8625091),H.color.set(ct?16757882:Et?13031676:16768945),H.intensity=ct?1.61:1.24,N.color.set(ct?16750438:Et?5044925:9751295),N.intensity=ct?3.47:Et?3.1:2.6,U.material.color.set(ct?14925522:Et?8170699:8496319),O.material.color.set(ct?16763855:Et?10485728:16777215)}function Lt(){let at=c.scale.x;return{tree:[[c.position.x+.02*at,2.24*at,c.position.z+.234*at]],bench:[v==="lamp"?[-.409,.267,1.165]:[A.position.x+.052,.239,A.position.z-.272]],lamp:g.slice(0,ht==="town"?4:2).map(rt=>rt.position.toArray()),window:Z?Z.windows:[[1.187,.296,.815],[-1.27,.299,1.055],[-1.132,.523,-.432],[1.73,.438,.093]]}}let Dt=[];for(let at=0;at<9;at++)Dt.push(fn(t,0,0,0,.2,13295615,.28));let Tt=[];function P(at){if(at>=0&&!Tt.length){let rt=Qe(Gf("flower"));for(let ct=-3;ct<=3;ct++){let Et=ct*.215,J=An(b,rt.clone(),Et,0,0);J.rotation.z=-Et*.43,Tt.push(J)}}for(let[rt,ct]of Tt.entries()){let Et=Qt((at-Math.abs(rt-3)*.17)/.77)*(1-Qt((at-5.5)/1.2));if(ct.visible=Et>0,ct.visible){let J=ct.position.x;ct.position.z=v==="bridge"?.235:.62-.28*Math.abs(J),ct.position.y=v==="bridge"?ji(J)+.003:.012,ct.scale.setScalar(Et*(.21+.07*(rt%2))),ct.rotation.y=.35*Bt(rt+at*1.85)}}}let $=he(b,0,.355,.106),ot=Array.from({length:65},(at,rt)=>{let ct=Zt*rt/64;return[.074*Bt(ct)**3,.0046*(13*Yt(ct)-5*Yt(2*ct)-2*Yt(3*ct)-Yt(4*ct)),0]});hi($,Gn(16768405),ot,.004,94);for(let at=0;at<64;at+=4)fn($,...ot[at],.038,16742469,.78);fn($,0,0,0,.247,16739149,.55);let nt=0,tt=0,pt="heart";function vt(at,rt,ct,Et){nt=at,tt=rt,pt=ct;let J=Qt(at),Ct=ct==="hug"?rt:0,Ot=Se(.167,.129,Ct);$.visible=ct==="heart"&&rt>.15,$.visible&&$.scale.setScalar(Qt((rt-.15)/.72));let W=v==="bridge",St=Et==="bench",It=St?.943:(W?.736:.943)*(1-Qt(at/.315));if(A.visible=v!=="lamp"&&It>.001,A.scale.setScalar(It),W&&St){if(!E){E=he(t,0,Pr.bridge.y,Pr.bridge.z),Gt(E,zs,0,-.025,-.25,.793,.048,.417),Gt(E,Lr,0,.002,-.25,.802,.012,.427);for(let Pt of[-.303,.303])Gt(E,zs,Pt,-.083,-.337,.054,.163,.055).rotation.x=-.46;Qe(E)}A.position.set(0,.213,1.504)}else A.position.set(W?.55:.032,0,W?1.11:1.003);E&&(E.visible=W&&St),v==="tree"?q.position.y=.127*It:W&&(q.position.y=St?.13:.118);for(let{actor:Pt,shadowObj:Rt,side:_t}of T){Pt.visible=Rt.visible=Et!=="rail";let zt=_t*Se(.805,Ot,J),ie=(v==="tree"?-.07:v==="lamp"?.06:0)*(1-J),_e=W?ji(zt):0;Pt.position.set(zt,_e+.007+Bt(at*31)**2*.021*(1-J),ie),Rt.position.set(zt,_e+.011,ie),Rt.rotation.set(-Zt/4,0,W?Mm(zt):0,"ZXY"),Pt.rotation.y=-_t*Se(.48,Se(.16,1,Ct),J),Jf(Pt,rt,ct)}R.intensity=(v==="lamp"?.16:.28)+.34*J}let wt,jt,Nt=new Map;function D(at){jt=at;let{snowTime:rt,wind:ct,arrive:Et,inset:J,turn:Ct,hug:Ot,mode:W,clock:St,pointer:It,dim:Pt,roses:Rt=-1,shot:_t}=at;P(Rt),lt(Y,rt,J);let zt=Qt((J-.45)/.38);U.visible=zt>0,U.material.opacity=zt,U.material.depthWrite=zt>.99,U.position.y=-.091-.89*(1-zt),et.visible=ht!=="coast"&&J>.62,et.position.y=-1.68*(1-Qt((J-.62)/.31)),O.visible=ht!=="coast"&&J>.43,O.material.opacity=Qt((J-.43)/.44);let ie=.74+.26*Qt(ct*1.7)-Pt*.65,_e=ct>0?.048+.952*Qt((ct-.79)/.21):.67-.622*Pt;X.value=ct>0?Qt((ct-.14)/.5):1-Pt,G.color.setScalar(.76+.24*ct),F.color.setScalar(_e),V.color.copy(G.color),Z&&Z.update(rt,G.color.r*Qt((X.value-.214)/.51),J,Y==="dawn"),u.userData.setLight(X.value,G.color.r);for(let pe=0;pe<a.length;pe++){let Xn=pe>=m&&pe<p?_e:ie*Qt((X.value-.72*sn((a[pe].position.x+2)*.25))/.28);a[pe].material.opacity=Xn*(.83+.15*Bt(rt*3+pe*3.7))}M.color.setScalar(G.color.r*(.09+.91*Qt((X.value-.72*sn((x.position.x+2)*.25))/.28)));for(let pe of g)It?.distanceTo(pe.position)<.6?pe.scale.setScalar(1.09):pe.scale.setScalar(.64);let le=-.58+Ct;_t==="rail"&&!wt&&(wt=im(t)),wt&&(wt.visible=_t==="rail"),_t==="window"&&!Nt.has(ht)&&Nt.set(ht,sm(t,ht));for(let[pe,ue]of Nt)ue.visible=_t==="window"&&pe===ht;S.visible=_t==="rail"||!(J>.83&&(Et>.005||_t&&_t!=="wide")&&Yt(le)>.48),S.position.set(2.33*Bt(le),.043,2.33*Yt(le)),S.rotation.y=le;for(let pe=0;pe<Dt.length;pe++){Dt[pe].visible=S.visible;let ue=(pe/Dt.length+rt*.66)%1;Dt[pe].position.copy(S.position),Dt[pe].position.x+=Yt(le)*(.221-.35*ue),Dt[pe].position.z+=-Bt(le)*(.221-.35*ue),Dt[pe].position.y=.47+.6*ue,Dt[pe].scale.setScalar(.15+.56*ue),Dt[pe].material.opacity=.21*(1-ue)}vt(Et,Ot,W,_t),u.userData.setTime(St),L.intensity=.8+.66*ct}let C=new Map,q=he(b,0,0,-.43);q.visible=!1,Kn(q,0,0,.37,.17).position.y=.003;let it;function yt(at){it=at,q.visible=!!at;for(let rt of C.values())rt.visible=!1;if(at){if(!C.has(at)){let rt=An(q,Qe(Gf(at)),0,0,0);rt.scale.setScalar(.285),rt.rotation.y=.16,C.set(at,rt)}C.get(at).visible=!0}}let st,Ft;function bt(at,rt="tree"){if(Object.hasOwn(Pr,rt)||(rt="tree"),v!==rt){v=rt;let{x:ct,y:Et,z:J,yaw:Ct}=Pr[v],Ot=v==="lamp";b.position.set(ct,Et,J),b.rotation.y=Ct,Ot&&!Ft&&(Ft=vm(b)),v==="bridge"&&!st&&(st=Db(b)),st&&(st.visible=v==="bridge"),Ft&&(Ft.visible=Ot),Ot?q.position.set(0,.126,-.259):v==="bridge"?q.position.set(0,.118,-.295):q.position.set(0,0,-.43);let W=Ot?1.02:.84;Ot?x.position.set(ct-.5*Yt(Ct)-.31*Bt(Ct),0,J+.5*Bt(Ct)-.31*Yt(Ct)):x.position.set(-1.14,0,1.36),x.rotation.y=Ct,x.scale.setScalar(W),w.position.copy(x.position),w.position.y=.009,g[0].position.copy(x.position),g[0].position.y=.783*W,g[0].position.z+=.08,Ot?R.position.set(-.365,.94,.043):R.position.set(0,1.33,.18)}for(let[ct,Et]of T.entries()){let J=at?.[ct],Ct=J?[J.coat,J.scarf,J.hair,J.style,J.hat].join("|"):"";if(Ct===Et.lookKey)continue;let{actor:Ot,side:W}=Et,St=$f(W,J),It=new Set;for(let Pt of Ot.children)Pt.geometry.dispose(),It.add(Pt.material);for(let Pt of It)Pt.dispose();Ot.clear(),Ot.add(...St.children),Et.lookKey=Ct,Et.look=J&&{...J}}vt(nt,tt,pt)}function kt(){let at={site:ht,sky:Y},rt=v,ct=it,Et=jt,J=T.map(Ct=>Ct.look);return()=>{At(at),bt(J,rt),yt(ct),D(Et||{snowTime:2,turn:0,wind:0,arrive:0,hug:0,mode:"heart",inset:0,clock:0,dim:0})}}return{root:t,update:D,posts:g,crew:T,dialCenter:d,memento:yt,configure:bt,environment:At,landmarks:Lt,saveView:kt,get meeting(){return{...Pr[v]}},get site(){return ht},get place(){return v}}}function jf(i,t,e,n){let{width:s,height:r}=i;if(!s||!r||!(n>0))return;let o=i.getContext("2d"),a=t<s*.585,l=e-.21*n,c=Math.min(r,s)/810,h=161225,u=()=>(h=Math.imul(1664525,h)+1013904223>>>0)/4294967296,d=(F,U)=>F+u()*(U-F),{PI:f,sin:m,cos:y}=Math;function p(F,U){for(let O=0;O<U.length;O++){let et=U[O];Array.isArray(et)?F.addColorStop(et[0],et[1]):F.addColorStop(O/(U.length-1),et)}return F}function g(F,U,O=0,et=0,lt=s,ht=r){F.fillStyle=U,F.fillRect(O,et,lt,ht)}function x(F,U,O,et,lt,ht,Y=!1){g(F,p(F.createLinearGradient(U,O,U+(Y?et:0),O+(Y?0:lt)),ht),U,O,et,lt)}function w(F,U,O,et,lt,ht){if(et<=0||lt<=0)return;F.save(),F.translate(U,O),F.scale(et,lt);let Y=p(F.createRadialGradient(0,0,0,0,0,1),ht);g(F,Y,-1,-1,2,2),F.restore()}function M(F,U,O,et,lt,ht,Y){F.strokeStyle=Y,F.lineWidth=ht,F.beginPath(),F.moveTo(U,O),F.lineTo(et,lt),F.stroke()}function A(F=1){let U=document.createElement("canvas");U.width=Math.max(1,Math.round(s*F)),U.height=Math.max(1,Math.round(r*F));let O=U.getContext("2d");return O.scale(U.width/s,U.height/r),O}function E(F,U){o.save(),U>.2&&(o.filter="blur("+U+"px)"),o.drawImage(F.canvas,0,0,s,r),o.restore(),F.canvas.width=F.canvas.height=1}o.save(),o.resetTransform(),o.globalCompositeOperation="source-over",o.globalAlpha=1,o.filter="none",g(o,"#061021");let _=A(Math.min(1,1040/s));x(_,0,0,s,r,["#08142c","#25466b","#42618b","#182d4a","#081123"]),w(_,t-.48*n,e-1.29*n,2*n,1.55*n,["#75adcdcf","#568cc088","#27568600"]),w(_,t+1.34*n,e-.81*n,n,n,["#9976978a","#806d8b00"]);for(let F=0;F<5;F++){let U=l*(.23+F*.14);for(let O=0;O<14;O++){let et=s*u(),lt=U+m(4*et/s+F)*.063*r+d(-.05,.05)*r;w(_,et,lt,d(.17,.41)*n,d(.044,.15)*n,F%2?["#92bbdd19","#acc8df00"]:["#08142c21","#08142c00"])}}function S(F,U,O,et){M(_,F,U,F,U-O,O*.012,et);for(let lt=1;lt<=74;lt++){let ht=lt/74,Y=O*ht**.84*d(.11,.238),Z=U-O*(1-ht);for(let gt of[-1,1]){let At=F+gt*Y*d(.65,1.19);_.fillStyle=et,_.beginPath(),_.moveTo(F,Z-O*.055),_.lineTo(At,Z+Y*.29),_.lineTo(F,Z+O*.04),_.fill(),M(_,F,Z-O*.042,At,Z+Y*.25,O*d(.005,.011),"#a6d6ec22")}}}for(let F=0;F<30;F++)S(u()*s,l+.07*n,d(.26,.9)*n,"#244668");for(let F=0;F<15;F++)S(u()*s,l+.15*n,d(.5,1.33)*n,"#142c4c");for(let[F,U]of[[-.15,1.48],[-1.32,1.18],[-1.87,1.73],[1.09,1.48],[1.5,2.19],[1.87,1.63]])S(t+F*n,l+.25*n,U*n,"#0b1c33");let v=Math.min(s*.36,1.56*n),b=t+.93*n;for(let F=-6;F<=3;F++){let U=b+F*v;U<-n*.13||U>s+n*.13||(x(_,U-n*.075,0,n*.15,l,["#07102300","#071023b0","#07102300"],!0),x(_,U-n*.044,0,n*.088,l,["#547798","#132642","#09162e","#030815","#203044","#405f7a"],!0))}let T=a?l*.36:l*.45;x(_,0,T-.028*n,s,.059*n,["#547594","#122138","#081327","#152743"]),x(_,0,l-.17*n,s,.18*n,["#16233e00","#264264aa","#091125","#050816"]),E(_,Math.max(2,8*c));function R(F,U,O,et=1,lt=!0){o.save(),o.globalCompositeOperation="screen",o.globalAlpha=et;let ht=O*(.8+.2*m(f*F/s));w(o,F,U,O*4.7,O*4.7,lt?["#ffc364b8","#ff702535","#ff551200"]:["#a3def850","#6cb2ff16","#96cdfd00"]),w(o,F,U,ht*1.1,O*1.1,lt?["#ffe2a3e9",[.58,"#ffd46abd"],[.75,"#ffc361be"],[.89,"#ffb45175"],"#ff822300"]:["#e2f5ffe5",[.72,"#cdeaffb7"],"#a1ccff00"]),o.restore()}for(let F=0;F<120;F++)R(s*u(),l*u(),d(.8,5.8)*c,d(.12,.47),!1);for(let F=0;F<64;F++){let U=d(0,s),O=l-d(.15,.73)*n;R(U,O,d(3.5,13.2)*c,d(.26,.85),F%4!==1)}for(let F=0;F<51;F++){let U=F/50,O=U*s,et=-.035*r+.16*r*m(f*(U*2.6-.04))+d(-.009,.009)*r;R(O,et,d(5.5,13)*c,d(.31,.76))}for(let F=0;F<45;F++){let U=s*(1-d(.002,.119)),O=u()*l;R(U,O,d(6,19.5)*c,d(.16,.71),F%5!==0)}a?x(o,0,0,s,l*.59,["#040a19fa","#081328e6","#0a1c3600"]):(x(o,0,0,.62*s,l,["#030a18fb",[.39,"#091328f4"],[.57,"#091329e1"],[.82,"#06152a71"],"#06172e00"],!0),w(o,.22*s,.46*r,.315*s,.527*r,["#050d1ff2","#081328a9","#07122800"]));for(let F=0;F<13;F++){let U=d(-.034,a?.07:.061)*s;R(U,u()*l,d(4,21)*c,d(.055,.29))}x(o,0,0,s,l,["#05051253","#05112700","#12142900","#05102277"]);let L=r-l;x(o,0,l,s,L,["#222638","#283147","#172339","#0d1525"]),g(o,"#8db3df45",0,l,s,c*1.6),w(o,t,e,.52*s,L*1.2,["#f7b05c8a","#b963382e","#78403200"]),w(o,t-1.01*n,e-.03*n,1.12*n,L,["#588fbd50","#498ecd00"]),w(o,s-.21*n,e,.95*n,L*1.2,["#ffa753c2","#c4652c4e","#a73e1600"]),o.save(),o.beginPath(),o.rect(0,l,s,L),o.clip();for(let F=0;F<Math.min(2600,Math.round(L*5));F++){let U=u()*s,O=u(),et=s*d(.027,.33),lt=(O+.25)*c,ht=u()<.54;o.strokeStyle=ht?"#060b18":"#ffdeaf",o.globalAlpha=ht?d(.04,.25):d(.015,.088),o.lineWidth=d(.17,.95)*lt,o.beginPath();let Y=0;for(let Z=0;Z<=12;Z++){let gt=U+et*(Z/12-.5);Y+=d(-.3,.3)*lt;let At=l+O*L+(gt-U)*.004+Y+lt*(m(gt/n*5+13*O)*2+m(gt/n*13-O*91));Z?o.lineTo(gt,At):o.moveTo(gt,At)}o.stroke()}o.restore();for(let F of[.19,.51,.934]){let U=l+L*F;M(o,0,U,s,U+s*.005,2.3*c,"#080b1570"),M(o,0,U+c,s,U+s*.005+c,.75*c,"#d8bfac35")}if(x(o,0,l,s,L,["#00081c00","#02091821","#010613ae"]),!a&&s-t>1.24*n){let ht=function(Z,gt,At,Lt){lt.beginPath(),lt.ellipse(F,Z,gt,At,0,0,f*2),lt.fillStyle=Lt,lt.fill()},F=Math.min(s-.106*n,t+1.38*n),U=e-.053*n,O=.146*n,et=U-3.5*O;w(o,F,U,O*2.7,O*.43,["#0c0a0cf8","#130c0c00"]),w(o,F,et-.1*O,O*4.8,O*5,["#ef833695","#be562628","#9c411500"]);let lt=A(Math.min(1,1300/s));x(lt,F-O,et,O*2,U-et,["#e39a58","#f7b066","#bc7546","#75382e","#92533a"],!0),x(lt,F-O,et,O*2,U-et,["#ffde88f9","#ffab5330","#4e231fa2","#1d141fe6"]),ht(U,1.27*O,.18*O,"#381d1c"),ht(U-O*.08,1.24*O,.108*O,"#ae6335"),ht(et,O,.109*O,"#ffe8b0"),ht(et,.73*O,.076*O,"#ffa448"),M(lt,F,et,F-O*.026,et-O*.27,2.3*c,"#563126");let Y=et-O*.13;lt.beginPath(),lt.moveTo(F,Y),lt.bezierCurveTo(F-O*.45,Y-.04*O,F+.01*O,Y-O*.64,F+.07*O,Y-.94*O),lt.bezierCurveTo(F+O*.22,Y-.4*O,F+O*.33,Y-O*.03,F,Y),lt.fillStyle="#fff7c9",lt.fill(),E(lt,2.65*c),o.save(),o.globalCompositeOperation="screen",w(o,F,et-.53*O,2.78*O,2.78*O,["#ffe6afee","#ff8a2d8b","#ff790000"]),w(o,F,U+.38*O,1.75*O,.94*O,["#ff983e4a","#f7892200"]),o.restore()}let z=A(Math.min(1,1600/s));function H(F,U,O,et,lt){let ht=Math.hypot(O,et),Y=Math.atan2(et,O);M(z,F,U,F+O,U+et,.025*ht,"#282027");for(let Z=0;Z<142;Z++){let gt=u(),At=Z%2?1:-1,Lt=F+gt*O,Dt=U+gt*et,Tt=Y+At*d(.06,1.1),P=ht*(1.18-gt*.61)*d(.1,.235),$=u(),ot=$>.92?lt?"#9b8358":"#548589":$>.67?"#245451":$>.26?"#103739":"#051822";M(z,Lt,Dt,Lt+y(Tt)*P,Dt+m(Tt)*P,d(.004,.022)*ht,ot)}}for(let F of[0,1]){let U=F?-1:1,O=F?s:0,et=Math.min(s*.26,(F?.91:1.21)*n),lt=r-.035*L;for(let ht=0;ht<9;ht++){let Y=ht/9;H(O+U*et*(Y*.75-.14),lt-.08*Y*L,U*d(.19,.49)*et,-L*d(.08,.57)*(1.1-.78*Y),F)}for(let ht=0;ht<8;ht++){let Y=O+U*d(.12,.45)*et,Z=lt-d(.05,.23)*L,gt=d(.024,.054)*et;w(z,Y,Z,gt,gt,["#b31e2d",[.72,"#5b111f"],[.96,"#260f1c"],"#1b131700"]),w(z,Y-gt*.25,Z-gt*.42,gt*.3,gt*.22,["#fcae72bc","#d9824f00"])}}E(z,Math.max(.66,1.76*c)),w(o,s*.53,r*.47,s*.765,r*.881,["#02051100",[.49,"#01061506"],[.76,"#03051256"],"#010311da"]);let N=A(Math.min(1,1100/s)),G=N.canvas.width,V=N.canvas.height,X=N.createImageData(G,V);for(let F=0;F<X.data.length;F+=4){let U=u()*255;X.data[F]=X.data[F+1]=X.data[F+2]=U,X.data[F+3]=26}N.putImageData(X,0,0),o.globalCompositeOperation="soft-light",E(N,0),o.restore()}var Kf=new B(0,1,0),Sm=Math.PI*2,Dr=gn.clamp,Qf=(i,t,e)=>gn.smoothstep(i,t,e),nl=Math.PI/180,Em=["\u76F8\u9047\u5904","\u949F\u697C\u524D","\u5C4B\u9876\u4E4B\u4E0A"],Uh={camera:"\u955C\u5934\u5408\u5F71",ar:"\u684C\u4E0A\u5C0F\u9547",tour:"\u51AC\u591C\u6F2B\u6E38",vr:"\u5934\u663E\u6F2B\u6E38"},Tm={camera:"\u62D6\u52A8\u79FB\u4F4D\uFF0C\u53CC\u6307\u65CB\u8F6C\u6216\u7F29\u653E",ar:"\u7F13\u6162\u79FB\u52A8\u8BBE\u5907\uFF0C\u5BFB\u627E\u6C34\u5E73\u9762",tour:"\u62D6\u52A8\u73AF\u89C6\uFF0C\u53CC\u6307\u6216\u6EDA\u8F6E\u7F29\u653E",vr:"\u6309\u6273\u673A\u6216\u634F\u5408\u5207\u6362\u89C6\u70B9"};function Ub(i){let t=document.createElement("div");t.id="winter-xr",t.dataset.mode=i,t.dataset.state="loading",t.setAttribute("role","dialog"),t.setAttribute("aria-label",Uh[i]),t.setAttribute("aria-modal","true");let e=(l,c,h="")=>'<button type="button" id="xr-'+l+'" class="'+h+'">'+c+"</button>",n=e("replay","\u91CD\u653E"),s=e("reset","\u590D\u4F4D"),r=i==="camera"||i==="ar",o=Em.map((l,c)=>e("view-"+c,l)).join(""),a=r?'<div class="wx-tools"><label for="xr-scale">\u5927\u5C0F</label><input id="xr-scale" type="range" min="50" max="180" value="100" step="1" aria-label="\u516B\u97F3\u76D2\u5927\u5C0F"><output for="xr-scale">100%</output>'+e("rotate","\u65CB\u8F6C")+s+'</div><div class="wx-tools">'+n+(i==="ar"?e("place","\u653E\u7F6E\u5C0F\u9547","wx-gold"):e("photo","\u62CD\u7167\u4FDD\u5B58","wx-gold"))+"</div>":'<div class="wx-tools wx-places">'+o+"</div>"+(i==="tour"?'<div class="wx-tools">'+s+e("gyro","\u9640\u87BA\u4EEA")+e("stereo","\u53CC\u76EE\u5206\u5C4F")+"</div>":"");return t.innerHTML='<div id="xr-surface" aria-label="'+Uh[i]+'"></div><div class="wx-top"><div class="wx-mark"><span aria-hidden="true">\u2727</span>'+Uh[i]+"</div>"+e("exit","\u9000\u51FA")+'</div><div class="wx-dock"><p id="xr-hint" role="status">\u6B63\u5728\u51C6\u5907\u51AC\u591C\u5C0F\u9547\u2026</p>'+a+"</div>",document.body.appendChild(t),t}function Nb(){let i=new De(new Dn(7.6,7.6),new Oe({transparent:!0,depthWrite:!1,vertexShader:"varying vec2 tex; void main(){tex=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 tex; void main(){float r=length(tex-.5);gl_FragColor=vec4(.013,.029,.068,.52*(1.-smoothstep(.31,.5,r)));}"}));return i.rotation.x=-Math.PI/2,i.position.y=-.968,i.renderOrder=-4,i}function Fb(){let i=new Ee,t=new $e({color:16767628,transparent:!0,opacity:.94,side:Sn,depthWrite:!1});for(let[e,n]of[[.116,.119],[.127,.128],[0,.004]]){let s=new De(new Ba(e,n,72),t);s.rotation.x=-Math.PI/2,i.add(s)}return i.visible=!1,i}function kb(){return new De(new Ge(32,48,24),new Oe({side:je,depthWrite:!1,vertexShader:"varying vec3 p; void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`
      varying vec3 p;
      float hash(vec2 x){return fract(sin(dot(x,vec2(15.161,77.029)))*34621.43);}
      void main(){
        vec3 d=normalize(p);
        vec3 c=mix(vec3(.18,.31,.50),vec3(.024,.051,.133),smoothstep(-.09,.57,d.y));
        vec2 grid=d.xz/(1.+max(0.,d.y))*95.;
        vec2 key=floor(grid);
        float seed=hash(key);
        vec2 pos=vec2(seed,hash(key.yx+3.))*.68+.16;
        float pin=(1.-smoothstep(.012,.109,length(fract(grid)-pos)))*step(.885,seed);
        c+=smoothstep(.015,.24,d.y)*pin*vec3(.7,.73,.68);
        gl_FragColor=vec4(c,1.);
      }`}))}function Ob(i){let t=new Set;i.traverse(e=>{e.geometry?.dispose(),e.material&&t.add(e.material)});for(let e of t)e.dispose()}function Bb(i,t,e,n){let s=document.createElement("canvas"),o=Dr(Math.max(i.videoWidth,i.videoHeight),1024,2048)/Math.max(e,n);s.width=Math.round(e*o),s.height=Math.round(n*o);let a=s.getContext("2d",{alpha:!1}),l=Math.max(s.width/i.videoWidth,s.height/i.videoHeight),c=i.videoWidth*l,h=i.videoHeight*l;return a.drawImage(i,(s.width-c)/2,(s.height-h)/2,c,h),a.drawImage(t,0,0,s.width,s.height),new Promise((u,d)=>{s.toBlob(f=>{if(!f){d(Error("\u56FE\u7247\u751F\u6210\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5"));return}u(f)},"image/png")})}function Am({scene:i,renderer:t,town:e,globe:n,snow:s,silk:r,world:o,onExit:a}){let l=null;async function c(h,u="hug"){if(l)return;if(!Object.hasOwn(Uh,h)){a("\u6682\u65F6\u65E0\u6CD5\u5F00\u542F\u8FD9\u4E2A\u6A21\u5F0F\u3002");return}let d=h==="ar",f=h==="vr",m=h==="camera",y=d||f,p=m||d,g=l={},x=Ub(h),w=x.querySelector("#xr-surface"),M=j=>x.querySelector("#xr-"+j),A=M("hint"),E=document.activeElement,_=o.parentNode,S=o.nextSibling,v={viewport:t.getViewport(new Te),scissor:t.getScissor(new Te),scissorTest:t.getScissorTest(),alpha:t.getClearAlpha(),color:t.getClearColor(new ce),dpr:t.getPixelRatio(),size:t.getSize(new Mt),autoClear:t.autoClear,xr:t.xr.enabled,worldStyle:o.getAttribute("style"),sceneParent:i.parent,silk:r.visible,snowTime:s.time.value},b=new AbortController,T=(j,xt,k,dt={})=>j.addEventListener(xt,k,{...dt,signal:b.signal}),R=(j,xt)=>{M(j)&&T(M(j),"click",xt)},L=()=>l===g&&!z,z=!1,H=!1,N=!1,G,V=null,X=null,F=null,U=null,O=0,et=0,lt=!1,ht=0,Y=0,Z=1,gt=1,At=!1,Lt=new hs,Dt=new Ee,Tt=new Ee,P=new Xe(62,1,.018,120),$=new Ha;$.aspect=.5,$.eyeSep=.029;let ot=new B(100,100,100),nt=[],tt=(j,xt)=>(j.add(xt),nt.push(xt),xt);Lt.add(Dt,Tt),Tt.add(P),Dt.add(i);let pt=d?tt(Lt,Fb()):null;p?tt(Dt,Nb()):tt(Dt,kb());let vt=[],wt=[],jt=[];i.traverse(j=>{j.isPointLight&&vt.push([j,j.intensity,j.distance]),j.isDirectionalLight&&!j.target.parent&&wt.push(j.target),j.isHemisphereLight&&jt.push([j,j.position.clone()])});for(let j of wt)Dt.add(j);function Nt(j){for(let[xt,,k]of vt)xt.distance=k*j,xt.intensity*=Math.pow(j,xt.decay);if(d)for(let[xt,k]of jt)xt.parent.worldToLocal(xt.position.copy(k))}function D(){for(let[j,xt,k]of vt)j.intensity=xt,j.distance=k;for(let[j,xt]of jt)j.position.copy(xt)}let C=new Map,q=0,it=!1,yt=!1,st=null,Ft=!1,bt=1,kt=0,at=.5,rt=.466,ct=0,Et=0,J=65,Ct=0,Ot=!1,W=!0,St=0,It=new B,Pt=new B,Rt=new B,_t=new hn,zt=new hn,ie=new hn,_e=new hn,le=new B(0,0,1),pe=new hn().setFromAxisAngle(new B(1,0,0),-Math.PI/2),ue=new Zn(0,0,0,"YXZ");function Xn(j){A.textContent!==j&&(A.textContent=j)}let On="";function Bn(j,xt=!1){clearTimeout(et),Xn(j),j&&!xt&&(et=setTimeout(()=>Xn(""),2800))}function Ys(){let j=At?d?Ot?"\u62D6\u52A8\u65CB\u8F6C\uFF0C\u53CC\u6307\u7F29\u653E":pt.visible?"\u8F7B\u70B9\u5706\u73AF\u653E\u7F6E\u5C0F\u9547":Tm.ar:it?"":yt?"\u8F6C\u52A8\u8BBE\u5907\u73AF\u89C6\uFF0C\u70B9\u590D\u4F4D\u6821\u51C6":Tm[h]:"\u6B63\u5728\u51C6\u5907\u2026";j!==On&&(On=j,Bn(j,!At||d&&!Ot))}function be(){if(x.dataset.state=At?d?Ot?"placed":"searching":"ready":"loading",x.dataset.view=String(q),x.dataset.stereo=String(it),p){M("scale").value=String(Math.round(bt*100)),x.querySelector("output").value=Math.round(bt*100)+"%";let j=!At||d&&!Ot;for(let xt of["replay","reset","scale","rotate"])M(xt).disabled=j;d?(M("place").disabled=!At||!Ot&&!pt.visible,M("place").textContent=Ot?"\u91CD\u65B0\u653E\u7F6E":"\u653E\u7F6E\u5C0F\u9547"):M("photo").disabled=!At||lt}else Em.forEach((j,xt)=>M("view-"+xt).setAttribute("aria-pressed",String(xt===q))),f||(M("stereo").setAttribute("aria-pressed",String(it)),M("stereo").textContent=it?"\u9000\u51FA\u5206\u5C4F":"\u53CC\u76EE\u5206\u5C4F",M("gyro").setAttribute("aria-pressed",String(yt)),M("gyro").textContent=yt?"\u5173\u95ED\u9640\u87BA\u4EEA":"\u9640\u87BA\u4EEA");Ys(),x.dataset.pose=(p?[at,rt,kt,bt]:[ct,Et,J]).map(j=>j.toFixed(4)).join(",")}function ii(){if(!N){N=!0,z=!0,t.setAnimationLoop(null),clearTimeout(et),clearTimeout(O),b.abort();try{X?.cancel?.()}catch{}U?.getTracks().forEach(j=>j.stop()),F&&(F.pause(),F.srcObject=null);for(let j of nt)Ob(j);D();for(let j of wt)Dt.remove(j);Dt.remove(i),v.sceneParent?.add(i),r.visible=v.silk,s.time.value=v.snowTime,t.xr.enabled=v.xr,y&&!t.xr.isPresenting&&t.xr.setReferenceSpaceType("local-floor"),t.autoClear=v.autoClear,t.setClearColor(v.color,v.alpha),t.setPixelRatio(v.dpr),t.setSize(v.size.x,v.size.y,!1),t.setViewport(v.viewport),t.setScissor(v.scissor),t.setScissorTest(v.scissorTest),v.worldStyle==null?o.removeAttribute("style"):o.setAttribute("style",v.worldStyle),_.insertBefore(o,S?.parentNode===_?S:null),x.remove(),l=null,E?.focus?.({preventScroll:!0}),a(G)}}async function Ke(j){if(!z){if(z=!0,G=j,V&&!H)try{await V.end()}catch{}ii()}}g.stop=()=>Ke();function Di(j){if(!L())return;let xt=j?.name;return Ke(xt==="NotAllowedError"||xt==="SecurityError"?m?"\u76F8\u673A\u6743\u9650\u672A\u5F00\u542F\uFF0C\u53EF\u4EE5\u7EE7\u7EED\u6F2B\u6E38\u5C0F\u9547\u3002":"\u8BBE\u5907\u6CA1\u6709\u5141\u8BB8\u6C89\u6D78\u6A21\u5F0F\u3002":m&&xt==="NotFoundError"?"\u6CA1\u6709\u627E\u5230\u76F8\u673A\uFF0C\u4ECD\u53EF\u4F7F\u7528\u51AC\u591C\u6F2B\u6E38\u3002":m?"\u76F8\u673A\u6682\u65F6\u4E0D\u53EF\u7528\uFF0C\u8BF7\u68C0\u67E5\u6743\u9650\u6216\u76F8\u673A\u5360\u7528\u60C5\u51B5\u3002":y?"\u65E0\u6CD5\u542F\u52A8\u5934\u663E\u6216\u7A7A\u95F4\u8FFD\u8E2A\uFF0C\u8BF7\u8BD5\u8BD5\u5C4F\u5E55\u6A21\u5F0F\u3002":"\u6F2B\u6E38\u6682\u65F6\u4E0D\u53EF\u7528\uFF0C\u8BF7\u91CD\u8BD5\u3002")}function Ui(){y||!L()||(Z=Math.max(1,x.clientWidth),gt=Math.max(1,x.clientHeight),t.setPixelRatio(Math.min(devicePixelRatio||1,2,Math.sqrt(23e5/(Z*gt)))),t.setSize(Z,gt,!1),t.setViewport(0,0,Z,gt),t.setScissorTest(!1),C.clear(),yt&&(st=null))}function Ni(j){q=j,W=!0,st=null;let xt=e.meeting||{x:0,y:0,z:1.17,yaw:0},k=xt.yaw||0,dt=[[[xt.x+1.33*Math.sin(k),xt.y+.65,xt.z+1.33*Math.cos(k)],[xt.x,xt.y+.35,xt.z],1.36,63],[[-.86,1.18,1.44],e.dialCenter.toArray(),1.84,66],[[2.15,2.6,4.55],[-.37,1.15,0],5.4,64]][q];P.position.fromArray(dt[0]);let mt=new B().fromArray(dt[1]).sub(P.position);Ct=ct=Math.atan2(-mt.x,-mt.z),Et=Math.atan2(mt.y,Math.hypot(mt.x,mt.z)),J=dt[3],P.focus=dt[2],zr.copy(P.position),be()}let zr=new B;function Zs(){if(!p){Ni(q);return}at=.5,rt=.466,kt=0,bt=1,be()}function Vr(j){let xt=j.transform.position,k=j.transform.orientation,dt=new B(0,0,-1).applyQuaternion(k);Tt.rotation.y=Ct-Math.atan2(-dt.x,-dt.z),It.set(xt.x,xt.y,xt.z).applyQuaternion(Tt.quaternion),Tt.position.copy(zr).multiplyScalar(2.35).sub(It),Tt.updateMatrixWorld(!0),W=!1}function $s(){if(!At||!pt.visible)return;Rt.copy(pt.position),Pt.set(0,1,0).applyQuaternion(pt.quaternion);let j=It.clone().sub(Rt);_t.copy(pt.quaternion).multiply(zt.setFromAxisAngle(Kf,Math.atan2(j.x,j.z))),Ot=!0,pt.visible=!1,Dt.visible=!0,Y=0,kt=0,be()}function yi(){Ot=!1,Dt.visible=!1,pt.visible=!1,C.clear(),be()}function xi(j){if(!X||Ot)return;let xt=pt.visible;pt.visible=!1;let k=t.xr.getReferenceSpace(),dt=j.getViewerPose(k);if(dt){let mt=dt.transform.position;It.set(mt.x,mt.y,mt.z);for(let Jt of j.getHitTestResults(X)){let Kt=Jt.getPose(k);if(!Kt)continue;let se=new Ie().fromArray(Kt.transform.matrix);if(Pt.setFromMatrixColumn(se,1).normalize(),!(Pt.y<.87)){pt.position.setFromMatrixPosition(se),pt.quaternion.setFromUnitVectors(Kf,Pt),pt.visible=!0;break}}}xt!==pt.visible&&be()}function I(j,xt){if(!(!L()||!At||y&&!xt))try{let k=ht?Math.min(.09,Math.max(0,(j-ht)/1e3)):0;if(ht=j,d&&xi(xt),f&&W){let oe=xt.getViewerPose(t.xr.getReferenceSpace());if(!oe)return;Vr(oe)}(!d||Ot)&&(Y+=k);let dt=v.snowTime+Y,mt=d?.043*bt:f?2.35:1;if(Dt.scale.setScalar(mt),d&&Ot&&(Dt.position.copy(Rt).addScaledVector(Pt,.969*mt),Dt.quaternion.copy(_t).multiply(zt.setFromAxisAngle(Kf,kt))),m){let oe=Math.min(Z*.355,gt*.288)*bt,Ne=12,Ze=.178,Me=oe*Math.sqrt(Ne*Ne-9)/3;P.fov=2*Math.atan(gt/(2*Me))/nl,P.setViewOffset(Z,gt,Z*(.5-at),gt*(.5-rt),Z,gt),P.position.set(0,1.38+Ne*Math.sin(Ze),Ne*Math.cos(Ze)),P.lookAt(0,1.38,0),Dt.rotation.y=kt}else y||(P.aspect=Z/gt,P.fov=J,P.rotation.set(Et,ct,0,"YXZ"),P.updateProjectionMatrix());D();let Jt=p?Qf(Y,0,1.8):1,Kt=p?Qf(Y,1.55,4.8):1,se=p?Qf(Y,4.65,5.9):1;e.update({snowTime:dt,wind:Jt,arrive:Kt,hug:u==="wait"?0:se,mode:u,inset:p?0:1,clock:Jt,dim:p?1-Jt:0,turn:Y*.33,pointer:ot,roses:p?Y-5:-1}),Nt(mt),n.drive(Jt*Sm),s.time.value=dt,s.level.value=p?.95:.76,s.wind.value=0,s.finger.value.copy(ot);let Wt=y?t.xr.getCamera().cameras[0]:P,fe=Wt?.viewport?.w||o.height;if(s.pixels.value=mt*fe*Math.abs(Wt?.projectionMatrix.elements[5]||1)*.5,it){P.updateMatrixWorld(),$.update(P);let oe=Math.floor(Z/2);t.setScissorTest(!0);for(let[Ne,Ze,Me]of[[$.cameraL,0,oe],[$.cameraR,oe,Z-oe]])t.setScissor(Ze,0,Me,gt),t.setViewport(Ze,0,Me,gt),t.render(Lt,Ne);t.setScissorTest(!1),t.setViewport(0,0,Z,gt)}else t.render(Lt,P)}catch(k){Di(k)}}function K(j){if(!yt||j.alpha==null||j.beta==null||j.gamma==null)return;clearTimeout(O);let xt=(screen.orientation?.angle??window.orientation??0)*nl;ie.setFromEuler(ue.set(j.beta*nl,j.alpha*nl,-j.gamma*nl,"YXZ")),ie.multiply(pe).multiply(zt.setFromAxisAngle(le,-xt)),st||(_e.setFromEuler(ue.set(Et,ct,0,"YXZ")),st=_e.clone().multiply(ie.clone().invert())),ue.setFromQuaternion(ie.premultiply(st),"YXZ"),ct=ue.y,Et=Dr(ue.x,-1.48,1.48),be()}function ft(){clearTimeout(O),window.removeEventListener("deviceorientation",K),yt=!1,st=null,be()}async function ut(){if(Ft)return;if(yt){ft();return}let j=window.DeviceOrientationEvent;if(!j){Bn("\u6B64\u8BBE\u5907\u4E0D\u652F\u6301\u9640\u87BA\u4EEA\uFF0C\u53EF\u62D6\u52A8\u753B\u9762\u73AF\u89C6\u3002");return}Ft=!0;try{if(typeof j.requestPermission=="function"&&await j.requestPermission()!=="granted")throw Error();if(!L())return;st=null,yt=!0,be(),T(window,"deviceorientation",K),O=setTimeout(()=>{!yt||st||(ft(),Bn("\u6682\u672A\u83B7\u53D6\u65B9\u5411\u6570\u636E\uFF0C\u53EF\u4EE5\u62D6\u52A8\u73AF\u89C6\u3002"))},3100)}catch{L()&&Bn("\u672A\u83B7\u5F97\u65B9\u5411\u6743\u9650\uFF0C\u53EF\u4EE5\u62D6\u52A8\u73AF\u89C6\u3002")}finally{Ft=!1}}function Q(j){p?bt=Dr(bt*j,.5,1.8):J=Dr(J/j,38,90)}function Ut(){T(w,"pointerdown",j=>{!At||j.button!==0||C.size>=2||(w.setPointerCapture(j.pointerId),C.set(j.pointerId,{x:j.clientX,y:j.clientY,place:d&&!Ot}))}),T(w,"pointermove",j=>{let xt=C.get(j.pointerId);if(!xt||xt.place)return;let k=j.clientX-xt.x,dt=j.clientY-xt.y,mt=[...C.values()].find(Jt=>Jt!==xt);if(mt){let Jt=xt.x-mt.x,Kt=xt.y-mt.y,se=j.clientX-mt.x,Wt=j.clientY-mt.y,fe=Math.hypot(Jt,Kt),oe=Math.hypot(se,Wt);fe>8&&oe>8&&(Q(oe/fe),p&&(kt+=Math.atan2(Jt*Wt-Kt*se,Jt*se+Kt*Wt)))}else m?(at=Dr(at+k/Z,.06,.94),rt=Dr(rt+dt/gt,.06,.94)):d?kt+=k/innerWidth*Sm:(ct+=k*2.28/Math.min(Z,gt),Et=Dr(Et+dt*2.28/Math.min(Z,gt),-1.48,1.48),yt&&(st=null));xt.x=j.clientX,xt.y=j.clientY,be()}),T(w,"pointerup",j=>{let xt=C.get(j.pointerId);C.delete(j.pointerId),xt?.place&&Math.hypot(xt.x-j.clientX,xt.y-j.clientY)<16&&$s()});for(let j of["pointercancel","lostpointercapture"])T(w,j,xt=>C.delete(xt.pointerId));T(w,"wheel",j=>{!At||d&&!Ot||(j.preventDefault(),Q(Math.exp(-j.deltaY*.00125)),be())},{passive:!1})}async function Ht(){if(!(!L()||!At||lt||F.readyState<2)){lt=!0,be();try{I(performance.now());let j=await Bb(F,o,Z,gt);if(!L())return;let xt=URL.createObjectURL(j),k=document.createElement("a");k.download="\u7B2C61\u79D2-\u5C0F\u9547\u5408\u5F71.png",k.href=xt,k.click(),setTimeout(()=>URL.revokeObjectURL(xt),3e4)}catch{L()&&Bn("\u672A\u80FD\u751F\u6210\u7167\u7247\uFF0C\u8BF7\u518D\u8BD5\u4E00\u6B21\u3002")}finally{lt=!1,L()&&be()}}}async function $t(){if(!navigator.mediaDevices?.getUserMedia){await Ke("\u6B64\u6D4F\u89C8\u5668\u4E0D\u5141\u8BB8\u8BBF\u95EE\u76F8\u673A\uFF0C\u8BF7\u5728\u5B89\u5168\u8FDE\u63A5\u6216\u672C\u673A\u5730\u5740\u6253\u5F00\u3002");return}let j=await navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:"environment"},width:{ideal:1920},height:{ideal:1080}},audio:!1});if(!L()){j.getTracks().forEach(xt=>xt.stop());return}U=j;for(let xt of U.getVideoTracks())T(xt,"ended",()=>Ke("\u76F8\u673A\u5DF2\u65AD\u5F00\u3002"));F=document.createElement("video"),F.muted=!0,F.playsInline=!0,F.srcObject=U,x.prepend(F),await F.play()}async function Xt(){let j=d?{requiredFeatures:["hit-test"],optionalFeatures:["dom-overlay"],domOverlay:{root:x}}:{optionalFeatures:["local-floor"]},xt=await navigator.xr.requestSession(d?"immersive-ar":"immersive-vr",j);if(!L()){await xt.end();return}if(V=xt,T(V,"end",()=>{H=!0,z=!0,queueMicrotask(ii)}),T(x,"beforexrselect",k=>k.preventDefault()),T(V,"selectstart",()=>{St=performance.now()}),T(V,"select",()=>{!L()||!At||(f?Ni((q+1)%3):Ot?St&&performance.now()-St>750?yi():(kt+=Math.PI/6,be()):$s())}),T(V,"squeeze",()=>{!L()||!At||(f?Ni((q+2)%3):Ot&&(bt=bt>=1.6?.6:bt+.2,be()))}),t.xr.enabled=!0,t.xr.setReferenceSpaceType("local"),d){let k=await V.requestReferenceSpace("viewer");if(!L())return;let dt=await V.requestHitTestSource({space:k});if(!L()){dt?.cancel();return}if(!dt)throw Error("No hit testing");X=dt}t.setAnimationLoop(I),await t.xr.setSession(V)}try{if(x.prepend(o),o.style.cssText="filter:none;opacity:1",r.visible=!1,n.fade(p?1:0),Dt.visible=!d,t.autoClear=!0,t.setClearColor(464426,p?0:1),t.setScissorTest(!1),T(window,"pagehide",()=>Ke()),m&&T(document,"visibilitychange",()=>{document.hidden&&Ke()}),T(window,"keydown",j=>{if(j.key==="Escape"){j.preventDefault(),Ke();return}if(j.key==="Tab"){let xt=[...x.querySelectorAll("button:not(:disabled),input:not(:disabled)")].filter(k=>k.getClientRects().length);j.shiftKey&&document.activeElement===xt[0]?(j.preventDefault(),xt.at(-1)?.focus()):!j.shiftKey&&document.activeElement===xt.at(-1)&&(j.preventDefault(),xt[0]?.focus())}}),R("exit",()=>Ke()),R("reset",Zs),R("rotate",()=>{kt+=Math.PI/6,be()}),R("place",()=>Ot?yi():$s()),R("replay",()=>{Y=0}),R("photo",Ht),R("stereo",()=>{it=!it,be()}),R("gyro",ut),p)T(M("scale"),"input",j=>{bt=Number(j.target.value)/100,be()});else{for(let j=0;j<3;j++)R("view-"+j,()=>Ni(j));Ni(0)}if(f||Ut(),y||T(window,"resize",Ui),M("exit").focus({preventScroll:!0}),be(),y?await Xt():(Ui(),m&&await $t()),!L())return;At=!0,be(),y||(Ui(),I(performance.now()),L()&&t.setAnimationLoop(I))}catch(j){await Di(j)}}return{start:c,stop:()=>l?.stop()}}function Nh(i,t,e,n,s){let r=e.shot,o=1-(1-sn((e.shotTime||0)/4.6))**2,a=Math.max(-1,Math.min(1,(e.orbit||0)+.044*(e.look?.x||0))),l=.024*(e.look?.y||0),{x:c,y:h,z:u,yaw:d}=t.meeting,f={shot:r};function m(y,p,g,x,w,M,A,E,_=.384){let v=Math.max(A,E*s/n)*(1.084-.084*o)/(2*Math.tan(M*Math.PI/360)),b=w+l,T=v*Yt(b);i.fov=M,i.setViewOffset(n,s,0,s*(.5-_),n,s),i.position.set(y+T*Bt(x),p+v*Bt(b),g+T*Yt(x)),i.lookAt(y,p,g),i.updateMatrixWorld()}switch(r){case"wide":m(0,1.48,0,-.127+.096*o+.73*a,.064,53,6.16,3.686,.421);break;case"rail":{let y=Se(-.319,.007,o);f.turn=.58+y,m(2.33*Bt(y)+.024*Yt(y),.263,2.33*Yt(y)-.024*Bt(y),y+.294+.208*o+.288*a,.194,37,1.214,1.164,.413);break}case"pair":f.arrive=.649+.044*o,m(c,h+.356,u,d-.123+.165*o+.37*a,.115,39,1.404,1.163,.381);break;case"lamp":{let y=t.posts[0].position,p=t.place==="lamp";m(y.x+(p?-.176:.157),y.y-(p?.249:.152),y.z-.086,-.124+.21*o+.251*a,.051,37,p?1.57:1.424,p?1.177:1.016,.371);break}case"tree":{let[y,p,g]=t.landmarks().tree[0],x=p/2.24;m(y,2.026*x,g,-.153+.119*o+.447*a,-.065,43,4.491*x,2.448*x,.467);break}case"bench":f.arrive=.456,m(c,h+.285,u-(t.place==="tree"?.424:.274),d-.071+.089*o+.173*a,.197,37,1.482,1.794,.365);break;case"window":t.site==="library"?m(1.239,1.13,-.013,.275-.133*o+.218*a,-.057,37,1.024,.704,.419):t.site==="coast"?m(.335,1.367,-.029,-.371+.169*o+.319*a,-.085,39,1.231,.806,.401):m(1.382,.508,.852,-.035+.051*o+.096*a,.083,36,.696,.435,.424);break;default:return null}return f}function zb(i){let e=En(924),n=[],s=[];for(let c=0;c<2480;c++){let h=e()*Zt,u=2.55*Math.sqrt(e());n.push(Bt(h)*u,e(),Yt(h)*u),s.push(.32+e()*.8,e()*10,e()**3)}let r=new me;r.setAttribute("position",new ee(n,3)),r.setAttribute("jitter",new ee(s,3));let o={time:{value:0},pixels:{value:1},wind:{value:0},level:{value:1},finger:{value:new B(100,100,0)}},a=new Oe({transparent:!0,depthWrite:!1,uniforms:o,vertexShader:`attribute vec3 jitter;uniform float time,pixels,wind,level;uniform vec3 finger;varying float alpha;
 void main(){
 vec3 p=position;
 p.x+=sin(time*.6+jitter.y)*.108;p.z+=cos(time*.36+jitter.y)*.124;
 float h=1.38+sqrt(max(.0,8.68-dot(p.xz,p.xz)));
 float f=fract(position.y-time*.086*jitter.x);p.y=f*h;
 vec3 d=p-finger; p+=d*(wind*exp(-dot(d,d)*1.9));
 vec4 mv=modelViewMatrix*vec4(p,1.);
 alpha=level*(.42+jitter.z*.56)*smoothstep(.0,.17,f)*(1.-smoothstep(.91,1.,f));
 gl_PointSize=clamp(pixels*(.009+.027*jitter.z)/(-mv.z),1.25,19.);
 gl_Position=projectionMatrix*mv;
 }`,fragmentShader:"varying float alpha;void main(){float r=length(gl_PointCoord-vec2(.5));gl_FragColor=vec4(.94,.98,1.,alpha*(1.-smoothstep(.13,.5,r)));}"}),l=new fr(r,a);return l.frustumCulled=!1,l.renderOrder=6,i.add(l),r.setDrawRange(0,1190),{uniforms:o,quantity(c){r.setDrawRange(0,c)},get count(){return r.drawRange.count}}}function Cm(i,t){let e=new hs,n=new Xe(34,1,.15,80),s=new Uo({canvas:i,alpha:!0,antialias:!0,powerPreference:"high-performance",preserveDrawingBuffer:!0}),r=wm(e),o=J0(e),a=zb(e),l=a.uniforms,c=q0();e.add(c),c.position.set(0,1.38,0);let h=document.getElementById("cast"),u,d,f,m,y,p,g,x,w,M,A=.152,E=null,_=1,S=1,v,b=0,T=0,R=new B;function L(Tt={}){r.environment(Tt),["light","normal","heavy"].includes(Tt.snow)&&a.quantity({light:371,normal:1190,heavy:2480}[Tt.snow])}function z(Tt){_!==Tt&&(_=Tt,s.setPixelRatio(S*_))}function H(Tt,P,$){u=Tt,d=P,M=u/d<=1.1,f=u/d,m=$,S=Math.min(Math.max(1.45,m),Math.sqrt(24e5/(u*d))),s.setPixelRatio(S*_),s.setSize(u,d,!1),t.width=Math.round(u*m),t.height=Math.round(d*m),g=M?Math.min(d*.206,u*.395):Math.min(d*.349,u*.224),y=M?u*.5:u*.679,p=M?d*.483:d*.445;let ot=d/(2*Math.tan(34*Math.PI/360));w=Math.hypot(ot*3/g,3);let nt=p+ot*2.34*Yt(A)/(w+Bt(A)*2.34);jf(t,y*m,nt*m,g*m)}let N=new Wa,G=new Mt,V=new B,X=new oi(new B(0,0,1),-1.18),F=[[0,0]];for(let Tt of[1,1.5,2])for(let P=0;P<12;P++)F.push([Yt(P*Zt/12)*Tt,Bt(P*Zt/12)*Tt]);let U=new B;function O(Tt){E=Tt;let{inset:P,contact:$,orbit:ot,look:nt,wind:tt,snowTime:pt,turn:vt,arrive:wt,hug:jt,clock:Nt,mode:D,pulse:C}=Tt,q=Tt.focus||0,it=Se(y,u*.5,q),yt=Se(Se(p,d*.468,q),d*.5,P),st=M?5.79+Math.min(1.44,Math.max(0,2.99/f-5.18))*(1-(Tt.clockView||0)):4.81,Ft=nt.x*(M?.045:.13),bt=ot+.18*Bt(P*Math.PI),kt=Se(w,Math.hypot(d*3/(2*Math.tan(34*Math.PI/360)*Math.min(d*.269,u*.365)),3),q),at=d/(2*Math.tan(34*Math.PI/360)),rt=at*3/Math.sqrt(kt**2-9),ct=yt+at*2.34*Yt(A)/(kt+Bt(A)*2.34);h.style.cssText="left:"+it+"px;top:"+(ct+.067*rt)+"px;width:"+rt*2.74+"px;height:"+rt*.576+"px;opacity:"+(1-Qt(P*5));let Et=Tt.clockView||0,J=sn((.68-f)/.26),Ct=Se(kt*Yt(A),Se(st,M?4.24:3.16,$),P)+Et*J*1.8,Ot=Se(1.38+kt*Bt(A),Se(1.016,.589,$),P);x=Se(1.38,Se(M?1.45:1.44,.46,$),P)+Et*(M?.33:.68);let W=Se(34,Se(53,40,$),P);n.fov=W,n.setViewOffset(u,d,u*.5-it,d*.5-yt,u,d);let St=r.meeting,It=St.yaw*$,Pt=Ct*Bt(bt)+Ft,Rt=Ct*Yt(bt)-1.17*$;if(n.position.set(St.x*$+Pt*Yt(It)+Rt*Bt(It),Ot+nt.y*.095+St.y*$,St.z*$+Rt*Yt(It)-Pt*Bt(It)),n.lookAt(St.x*$,x+St.y*$,$*St.z),n.updateMatrixWorld(),M&&Et>0){let ie=(1+U.copy(r.dialCenter).project(n).x)*u*.5;n.setViewOffset(u,d,u*.5-it+Et*(ie-u*(.31+.055*J)),d*.5-yt,u,d)}let _t=Tt.shot&&P>.99&&$<.01?Nh(n,r,Tt,u,d):null;N.setFromCamera(G.set(nt.x,-nt.y),n),N.ray.intersectPlane(X,V),pt!==v&&(b=vt,v=pt,R.copy(V),T=C),l.time.value=pt,l.finger.value.copy(R),l.wind.value=T,l.level.value=Tt.snowLevel??1,l.pixels.value=S*_*d/(2*Math.tan(n.fov*Math.PI/360));let zt=P===0&&q===0&&wt===1&&jt===1;r.update({snowTime:pt,turn:zt?0:b,wind:tt,arrive:wt,hug:jt,mode:D,inset:P,clock:Nt,pointer:R,dim:Tt.dim||0,roses:Tt.roses,..._t}),c.userData.loosen(Tt.bow??1),o.drive(tt*Zt*2+(Tt.keyClick||0)*.32),o.fade(1-Qt((P-.3)/.55)),t.style.opacity=1-Qt((P-.15)/.65),s.render(e,n)}function et(){let Tt=r.landmarks(),P={},$=[],ot=new B,nt=Math.min(34,u*.105),tt=Math.min(76,u*.195,d*.18),pt=(vt,wt,jt)=>Math.max(wt,Math.min(jt,vt));for(let vt of["tree","bench","lamp","window"]){let wt=1/0;for(let[jt,Nt]of Tt[vt].entries()){ot.fromArray(Nt).project(n);let D=(1+ot.x)*u*.5,C=(1-ot.y)*d*.5;for(let[q,it]of F){let yt=pt(D+q*tt,nt,u-nt),st=pt(C+it*tt,nt,d-nt),Ft=1/0;for(let[kt,at]of $)Ft=Math.min(Ft,Math.hypot(yt-kt,st-at));let bt=Math.hypot(yt-D,st-C)+Math.max(0,tt-Ft)*50+jt*10;if(bt<wt&&(wt=bt,P[vt]=[yt,st]),!q&&!it&&Ft>=tt&&yt===D&&st===C)break}}$.push(P[vt])}return P}function lt(){let Tt={w:u,h:d,dpr:m,scale:_},P=1024;_=1,H(P,P,1),g=354,y=512,p=427;let $=P/(2*Math.tan(34*Math.PI/360));w=Math.hypot($*3/g,3),jf(t,y,p+$*2.34*Yt(A)/(w+Bt(A)*2.34),g);let ot=E;O({...ot,look:{x:0,y:0},orbit:0,turn:0,focus:0,wind:1,inset:0,contact:0,arrive:1,hug:ot.mode==="wait"?0:1});let nt=document.createElement("canvas");nt.width=nt.height=P;let tt=nt.getContext("2d");tt.drawImage(t,0,0),tt.save(),tt.translate(y,p+$*2.34*Yt(A)/(w+Bt(A)*2.34)+g*.065),tt.scale(g*1.33,g*.32);let pt=tt.createRadialGradient(0,0,0,0,0,1);return pt.addColorStop(0,"#000512"),pt.addColorStop(.64,"#050510ee"),pt.addColorStop(1,"#02061100"),tt.fillStyle=pt,tt.fillRect(-1,-1,2,2),tt.restore(),tt.drawImage(i,0,0,P,P),_=Tt.scale,H(Tt.w,Tt.h,Tt.dpr),O(ot),nt}let ht=new Xe(35,1,.04,40);function Y(){let Tt=E,P=Tt?.mode||"heart",$=1024,ot=s.getSize(new Mt),nt=s.getPixelRatio(),tt=document.createElement("canvas");tt.width=tt.height=$;let pt=tt.getContext("2d"),vt=new Xe(35,1,.044,45),{x:wt,y:jt,z:Nt,yaw:D}=r.meeting,C=D+(P==="hug"?.238:-.082),q=1.714,it=jt+.391;vt.position.set(wt+Bt(C)*q,it+.21,Nt+Yt(C)*q),vt.lookAt(wt,it,Nt);let yt=Tt?.snowTime??2;try{if(s.setDrawingBufferSize($,$,1.5),l.wind.value=0,l.time.value=yt,l.level.value=.75,l.pixels.value=$*1.5*1.54,o.fade(0),c.userData.loosen(1),r.update({snowTime:yt,turn:3.3,wind:1,arrive:1,hug:P==="wait"?0:1,mode:P,inset:1,clock:1,dim:0}),s.render(e,vt),pt.drawImage(i,0,0,$,$),P==="heart"){pt.save(),pt.globalCompositeOperation="lighter",pt.translate($*.5,$*.127),pt.shadowBlur=14,pt.shadowColor="#ff8c24";for(let st=0;st<64;st++){let Ft=st*Zt/64,bt=56*Bt(Ft)**3,kt=-3.5*(13*Yt(Ft)-5*Yt(2*Ft)-2*Yt(3*Ft)-Yt(4*Ft));pt.fillStyle=st%3?"#ffc064":"#fffcd6",pt.beginPath(),pt.arc(bt,kt,st%3?1.8:3,0,Zt),pt.fill()}pt.restore()}}finally{s.setDrawingBufferSize(ot.x,ot.y,nt),Tt&&O(Tt)}return tt}let Z,gt=new Xe(34,1,.15,80);function At(Tt,P={},$={}){let ot=Tt.width,nt=Tt.height,tt=Tt.getContext("2d");if(!ot||!nt||!tt)return;let pt=s.getSize(new Mt),vt=s.getPixelRatio(),wt=r.saveView(),jt=o.root.visible,Nt=c.visible,{time:D,wind:C,level:q,pixels:it}=l,yt=[D.value,C.value,q.value,it.value],st=a.count,Ft={shot:P.shot||"wide",shotTime:2,orbit:0};try{L({site:P.site||$.site||"town",sky:P.sky||$.sky||"winter",snow:$.snow||"normal"}),r.configure($.looks,$.place),r.memento(P.motif&&P.motif!=="auto"?P.motif:$.motif);let bt=Nh(gt,r,Ft,ot,nt)||Nh(gt,r,{...Ft,shot:"wide"},ot,nt);r.update({snowTime:2,turn:1.08,wind:1,arrive:0,hug:0,mode:"heart",inset:1,clock:0,dim:0,...bt});let kt=Math.min(1.5,Math.sqrt(24e5/(ot*nt)));D.value=2,C.value=0,q.value=1,it.value=nt*kt/(2*Math.tan(gt.fov*Math.PI/360)),o.root.visible=!1,c.visible=!1,s.setDrawingBufferSize(ot,nt,kt),s.render(e,gt),tt.save();try{tt.resetTransform(),tt.globalAlpha=1,tt.globalCompositeOperation="copy",tt.drawImage(i,0,0,ot,nt)}finally{tt.restore()}}finally{s.setDrawingBufferSize(pt.x,pt.y,vt),o.root.visible=jt,c.visible=Nt,[D.value,C.value,q.value,it.value]=yt,a.quantity(st),wt(),(Z||E)&&s.render(e,Z?ht:n)}return Tt}function Lt(Tt,P,$){if(!Tt){Z&&(Z.replaceWith(i),Z=null);return}Z||(Z=document.createElement("canvas"),Z.width=i.width,Z.height=i.height,Z.getContext("2d").drawImage(i,0,0),i.replaceWith(Z),Tt.append(i));let ot=Tt.clientWidth,nt=Tt.clientHeight;if(!ot||!nt)return;let tt=Math.min(2,Math.sqrt(12e5/(ot*nt)));s.setDrawingBufferSize(ot,nt,tt);let{x:pt,y:vt,z:wt,yaw:jt}=r.meeting,Nt=jt+$,D=ot/nt;ht.aspect=D,ht.fov=P?53:35,ht.updateProjectionMatrix();let C=1/(2*Math.tan(ht.fov*Math.PI/360));if(P){let q=Math.max(4.72,3.17/D);ht.position.set(Bt($)*q,1.031,Yt($)*q),ht.lookAt(0,1.45,0)}else{let q=Math.max(.94,.96/D)*C,it=vt+.342;ht.position.set(pt+Bt(Nt)*q,it+q*.105,wt+Yt(Nt)*q),ht.lookAt(pt,it,wt)}l.time.value=2,l.wind.value=0,l.pixels.value=nt*tt*C,l.level.value=P?.96:.68,o.fade(0),c.userData.loosen(1),r.update({snowTime:2,turn:3.3,wind:1,arrive:P?.634:.827,hug:0,mode:"palm",inset:1,clock:1,dim:0}),s.render(e,ht)}return{resize:H,resolution:z,render:O,square:lt,moment:Y,storyFrame:At,pins:et,environment:L,portrait:Lt,journeys:Tt=>Am({scene:e,renderer:s,town:r,globe:o,snow:l,silk:c,world:i,onExit:Tt}),configure:r.configure,memento:r.memento,engrave:o.rename,get lens(){return{cx:y,cy:p,r:g}},get stats(){return s.info.render}}}var Vb=`
uniform vec2 screen;
uniform float now, progress, bloom, radius, treeSize, heartSize, density;
attribute vec4 orbit;
attribute vec4 grain;
varying vec3 tint;
varying float flare;
const float PI=3.14159265;
const float TAU=6.28318531;
mat2 turn(float t){
  vec2 k=vec2(cos(t),sin(t));
  return mat2(k.x,k.y,-k.y,k.x);
}
void main(){
  vec4 a=orbit, b=grain;
  float id=position.x;
  float side=sign(position.y);
  float jitter=a.z+b.y-1.;
  float blue=step(0.,side);
  float spark=step(.993,position.z);
  float haze=1.-step(.048,position.z);
  float twinkle=.5+.5*sin(TAU*b.z+now*(1.4+b.y*4.9));
  float glitter=pow(twinkle,7.);
  float size=2.25+3.1*b.w*b.w+1.1*twinkle;
  float power=.36+.51*a.w+.26*glitter;
  vec3 amber=mix(vec3(1.,.36,.066),vec3(1.,.859,.49),a.w*a.w);
  vec3 frost=mix(vec3(.077,.367,1.),vec3(.62,.926,1.),a.w);
  vec3 color=mix(amber,frost,blue);
  vec2 loc=vec2(0.);
  float gap=screen.x*.25*(1.-progress);
  float gather=smoothstep(.56,1.,progress);
  float arrived=smoothstep(.055+.067*b.z,.26+.065*b.z,bloom);
  if(arrived<1.){
    float distanceFromCore=pow(a.x,.77)*(.71+.37*b.x);
    float arc=floor(a.y*4.)*(PI*.5);
    float scatter=step(.75,id);
    float theta=arc+side*(.4*now+progress*4.1-4.25*log(.155+distanceFromCore))
      +jitter*(.21+.4*distanceFromCore+scatter*2.);
    float depth=sin(theta)*distanceFromCore;
    vec2 spiral=vec2(cos(theta),sin(theta)*(.51+.087*sin(now*.29+side)))*distanceFromCore;
    spiral.y+=(b.z-.5)*(.06+scatter*.27);
    spiral=turn(-side*.56+side*progress*1.93+.1*sin(now*.24))*spiral;
    loc=spiral*radius*(1.-.71*gather)+vec2(side*gap,0.);
    power*=.94+.3*depth-.41*scatter;
    size*=.89+.3*depth+.31*distanceFromCore;
    // Two strands crossing at different depths trace the pull between the stars.
    if(id<.127) {
      float s=a.x;
      float winding=TAU*(1.27*s-.163*now)-progress*2.6+PI*blue;
      float taper=sin(PI*s);
      float depth2=cos(winding);
      vec2 strand=vec2(gap*(2.*s-1.),
        min(.34*gap,.344*radius)*taper*sin(winding)+jitter*radius*(.017+.057*b.z));
      loc=mix(strand,loc,smoothstep(.78,1.,progress));
      size*=.87+.15*depth2;
      power*=(.43+.37*progress+.19*depth2)*(.56+.62*taper);
      color=mix(color,vec3(1.,.85,.7),.38*progress);
    }
    power*=1.-.58*gather;
    size*=1.-.18*gather;
  }
  if(bloom>0.){
    // An outward impulse precedes the two streams meeting at the heart's cleft.
    float wave=smoothstep(0.,.295+.035*b.z,bloom);
    float burst=sin(PI*wave);
    float phase=TAU*b.x+side*wave*.94;
    float beat=1.+.024*sin(6.28*now)*smoothstep(.18,.32,bloom);
    float t=PI*a.y+.211*sin(TAU*a.y);
    float s=sin(t);
    vec2 heart=vec2(side*16.*s*s*s,13.*cos(t)-5.*cos(2.*t)-2.*cos(3.*t)-cos(4.*t)+2.5)/32.;
    float dust=step(.734,id);
    float strand=step(id,.195);
    vec2 fuzz=vec2(a.x+b.z-1.,jitter);
    float tilt=TAU*6.*a.y+side*now*2.07;
    heart+=fuzz*(.011+.031*b.w+.20*dust);
    heart+=.018*vec2(cos(tilt),sin(tilt))*strand;
    heart*=1.+.13*burst+.14*dust*(b.w-.5);
    loc=mix(loc,heart*heartSize*beat,arrived);
    loc+=vec2(cos(phase),sin(phase))*burst*(.04+.52*a.x*a.x)*heartSize;
    vec3 rose=mix(vec3(1.,.325,.125),vec3(1.,.87,.51),a.w);
    vec3 silver=mix(vec3(.19,.51,1.),vec3(.86,1.,1.),a.w);
    float transition=.5+.5*tanh(heart.x*7.5);
    color=mix(color,mix(rose,silver,transition),arrived);
    power=mix(power,(.27+.42*glitter+.18*a.w)*(1.-.33*dust),arrived);
    power+=.38*burst;
    size=mix(size,2.15+3.45*b.w*b.w+.83*glitter,arrived);
  }
  if(bloom>.425){
    // The branches are built upwards. The two coloured tracers become a
    // gilded helical garland, rotating with the rest of the tree in 3D.
    float v=pow(a.x,.635);
    float base=1.-step(.105,id);
    float ribbon=step(.105,id)*(1.-step(.305,id));
    float stray=step(.916,id);
    float start=.43+.188*(1.-max(v,base))+.035*b.z;
    float morph=smoothstep(start,start+.294,bloom);
    float spin=now*.42-3.3*(1.-morph);
    float branch=fract(v*6.6+.38);
    float rad=.209*pow(v,.946)*(.767+.24*branch);
    float theta=TAU*b.x+spin;
    rad*=.68+.42*pow(a.w,.51)+.048*cos(theta*11.-spin*11.+a.x);
    float y=.226-.49*v+.011*jitter;
    if(ribbon>.5) {
      theta=TAU*(5.38*v+.029*jitter)+spin+.42;
      rad=.212*v+.009*jitter;
      y+=.004*(b.z-.5);
    }else if(base>.5){
      rad=.193+.055*floor(3.*b.y)+.007*jitter;
      y=-.268+.006*jitter;
    }else if(stray>.5){
      y=.262-.52*a.y+.026*sin(b.x*TAU+now*.78);
      rad=.079+.21*a.x+.14*a.y;
      theta+=.3*now;
    }
    float z=rad*sin(theta);
    float perspective=1./(1.-z*.41);
    vec2 tree=vec2(cos(theta)*rad,y-z*(.083+.032*base))*perspective;
    float peel=sin(PI*morph);
    loc=mix(turn(.49*side*peel)*loc,tree*treeSize,morph);
    loc+=vec2(cos(theta),sin(theta))*(.039+.092*b.z)*peel*treeSize;
    vec3 gold=mix(vec3(1.,.25,.019),vec3(1.,.848,.401),a.w);
    gold=mix(gold,vec3(1.,.795,.403),.65*ribbon);
    if(id>.77 && id<.806) gold=mix(vec3(.21,.49,1.),vec3(.78,.9,1.),b.y);
    if(id>.806 && id<.839) gold=vec3(1.,.081,.044);
    color=mix(color,gold,morph);
    float facing=.5+.5*sin(theta);
    float light=(.38+.57*facing)*(.49+.26*a.z+.44*glitter+.20*ribbon);
    light*=1.-.27*base-.35*stray;
    light*=.62+.49*v;
    power=mix(power,light,morph)+peel*.14;
    size=mix(size,(2.6+3.97*b.w*b.w+.85*glitter)*perspective,morph);
    size*=1.+.12*peel;
  }
  size=mix(size,size*3.47,haze);
  power=mix(power,power*.069,haze);
  size=mix(size,14.+21.*glitter,spark);
  power=mix(power,.32+1.16*glitter,spark);
  color=mix(color,vec3(1.,.96,.81),(.28+.3*glitter)*spark);
  flare=spark;
  float desired=max(.08,size*density);
  gl_PointSize=max(1.15,desired);
  tint=color*power*min(1.,desired*desired);
  gl_Position=vec4(loc*2./screen+vec2(0.,.1),0.,1.);
}
`,Gb=`
varying vec3 tint;
varying float flare;
void main(){
  vec2 q=abs(gl_PointCoord*2.-1.);
  float r2=dot(q,q);
  if(r2>1.) discard;
  float light=exp2(-13.7*r2)+.162*exp2(-5.1*r2);
  if(flare>.5){
    float k=min(q.x,q.y);
    light=exp2(-110.*r2)+.27*exp2(-10.*r2)
      +.64*exp2(-71.*k-3.1*(q.x+q.y));
  }
  vec3 c=light*tint;
  gl_FragColor=vec4(c,min(1.,max(c.r,c.b)*.82));
}
`,Hb=`
uniform vec2 screen;
uniform vec4 frame;
varying vec2 point;
void main() {
  point=position.xy;
  gl_Position=vec4(2.*(frame.xy+position.xy*frame.zw)/screen+vec2(0.,.1),0.,1.);
}
`,Wb=`
uniform vec3 ink;
uniform float shape;
varying vec2 point;
void main(){
  float rr=dot(point,point);
  if(rr>1.) discard;
  float v=exp2(-7.*rr)-.0078;
  if(shape>.5 && shape<1.5){
    vec2 p=abs(point);
    v=.63*v+1.61*exp2(-94.*rr)
      +.77*exp2(-124.*p.y-4.9*p.x)+.37*exp2(-88.*p.x-7.*p.y);
  }else if(shape>1.5 && shape<2.5) {
    float angle=atan(point.x,point.y)+.00001;
    float sector=mod(angle+.62831853,1.25663706)-.62831853;
    float a=abs(sector);
    float edge=.461*.58778525/(.461*sin(.62831853-a)+sin(a));
    float r=length(point);
    float inside=1.-smoothstep(edge-.023,edge+.005,r);
    float facet=.99-.45*step(0.,sector)+.23*cos(2.*angle);
    v=.29*v+inside*(facet+.7*(1.-r)+.43*exp2(-56.*abs(r-edge)));
  }else if(shape>2.5){
    float ring=abs(sqrt(rr)-.864);
    v=exp2(-ring*50.)+.31*exp2(-11.*ring);
  }
  vec3 col=ink*v;
  gl_FragColor=vec4(col,min(1.,max(col.r,col.b)*.8));
}
`;function Rm(i){let t=new Uo({canvas:i,alpha:!0,antialias:!1,premultipliedAlpha:!0});t.setClearColor(0,0);let e=new hs,n=new ur,s={transparent:!0,depthWrite:!1,depthTest:!1,blending:Sc,blendSrc:Eo,blendDst:Eo,blendSrcAlpha:Eo,blendDstAlpha:co},r=v=>({value:v}),o=r(new Mt(1,1)),a={screen:o,now:r(0),progress:r(0),bloom:r(0),radius:r(1),heartSize:r(1),treeSize:r(1),density:r(1)},l=new me,c=24800,h=122461;function u(){return h=Math.imul(1664525,h)+1013904223>>>0,(h+.5)/4294967296}for(let[v,b]of[["position",3],["orbit",4],["grain",4]]){let T=new Float32Array(c*b);for(let R=0;R<T.length;R++)T[R]=u();if(v==="position")for(let R=0;R<c;R++)T[R*3+1]=R&1?-1:1;l.setAttribute(v,new bn(T,b))}let d=new fr(l,new Oe({uniforms:a,vertexShader:Vb,fragmentShader:Gb,...s}));d.frustumCulled=!1,d.renderOrder=1,e.add(d);let f=new Dn(2,2),m=[],y=0;function p(v,b,T,R,L,z,H,N,G=0){if(N<.001)return;let V=m[y];if(!V){let F={screen:o,ink:r(new B),shape:r(0),frame:r(new Te)};V=new De(f,new Oe({uniforms:F,vertexShader:Hb,fragmentShader:Wb,...s})),V.frustumCulled=!1,m[y]=V,e.add(V)}V.visible=!0;let X=V.material.uniforms;X.frame.value.set(v,b,T,R),X.ink.value.set(L*N,z*N,H*N),X.shape.value=G,y++}let g=v=>Math.max(0,Math.min(1,v)),x=(v,b,T)=>{let R=g((v-b)/(T-b));return R*R*(3-2*R)},w=1,M=1,A=1,E=(v,b,T=1)=>{v=Math.max(1,v),b=Math.max(1,b);let R=Math.max(.5,Math.min(2,T,Math.sqrt(385e4/(v*b))));t.setPixelRatio(R),t.setSize(v,b,!1),o.value.set(v,b),a.radius.value=Math.min(v*.205,b*.227),a.treeSize.value=Math.min(b,v*1.55),a.heartSize.value=Math.min(b*.531,v*.745);let L=z=>R*Math.min(1.95,Math.max(.315,z));w=L(Math.min(b/768,v/934)),M=L(a.heartSize.value/408),A=L(a.treeSize.value/768)};function _(v=0,b=0,T=0){let R=g(T),L=R>0?1:g(b);a.now.value=v,a.progress.value=L,a.bloom.value=R,a.density.value=w+(M-w)*x(R,.08,.275)+(A-M)*x(R,.47,.83),y=0;let z=a.radius.value,H=a.treeSize.value,N=a.heartSize.value,G=x(R,.038,.222),V=1+.073*Math.cos(v*3.81),X=o.value.x*.25*(1-L),F=x(L,.58,1);for(let At of[-1,1]){let Lt=X*At,[Dt,Tt,P]=At<0?[1,.425,.108]:[.115,.49,1],$=(1-G)*V;p(Lt,0,1.49*z,1.14*z,Dt,Tt,P,$*.24),p(Lt,0,.67*z,.63*z,Dt,Tt,P,$*.53),p(Lt,0,.63*z,.48*z,Dt,Tt,P,$*.87,1),p(Lt,0,.19*z,.19*z,1,.94,.81,$*.91),p(Lt,0,.98*z,.017*z,Dt,Tt,P,$*.39)}p(0,0,z*1.9,z*.6,1,.8,.61,F*(1-G)*.19);let U=Math.sin(Math.PI*x(R,0,.268));p(0,0,N*1.52,N*.83,1,.69,.36,U*.48,1),p(0,0,N*.79,N*.79,1,.91,.74,U*.31);let O=N*(.056+.72*x(R,0,.255));p(0,0,O,O,.85,.851,1,U*.15,3);let et=x(R,.16,.3)*(1-x(R,.46,.682));p(-.211*N,.11*N,.542*N,.557*N,1,.29,.104,.204*et*V),p(.211*N,.11*N,.542*N,.557*N,.131,.463,1,.233*et*V),p(0,-.28*N,.411*N,.352*N,1,.595,.421,.214*et);let lt=x(R,.537,.892);p(0,-.094*H,.36*H,.423*H,1,.406,.042,.182*lt),p(0,-.265*H,.43*H,.084*H,1,.433,.062,.39*lt);let ht=x(R,.804,.93),Y=.245*H,Z=Math.sin(ht*Math.PI),gt=H*(.04+.012*Z);p(0,Y,.221*H,.199*H,1,.491,.059,ht*.487*V+Z*.28),p(0,Y,.255*H,.159*H,1,.703,.184,ht*.49+Z*.55,1),p(0,Y,gt,gt,1,.78,.3,ht,2),p(0,Y,H*.41,H*.025,1,.88,.521,.35*Z);for(let At=y;At<m.length;At++)m[At].visible=!1;t.render(e,n)}function S(){for(let v of m)v.material.dispose();f.dispose(),d.material.dispose(),l.dispose(),t.dispose()}return{resize:E,draw:_,dispose:S}}function Pm(i,t){function e(){return i=Math.imul(i,1664525)+1013904223>>>0,i/4294967296}return Array.from({length:t},(n,s)=>{let r=s*2.399963+e()*.09,o=e()*2-1,a=Math.sqrt(1-o*o)*(.79+.21*e()),l=e()<.16;return{dx:Math.cos(r)*a,dy:Math.sin(r)*a,size:l?.95+e()*.45:.38+e()*.5,phase:e()*6.28,comet:l,life:l?1.88+e()*.32:1+e()*1.2,trail:l?.26+e()*.12:.1+e()*.18,drag:1.85+e()*.65}})}var Xb=Pm(61,152),qb=Pm(2026,136);function Fh(i,t,e,n,s,r){let o=i.createRadialGradient(t,e,0,t,e,n);o.addColorStop(0,"#fff9e9"),o.addColorStop(.2,s),o.addColorStop(1,s+"00"),i.globalAlpha=r,i.fillStyle=o,i.fillRect(t-n,e-n,2*n,2*n)}function Im(i,t,e,n,s,r,o,a,l,c){let h=s-r,u=Math.min(n*.045,Math.max(.65,n/145));for(let f=0;f<48;f++){let m=s-f*.007;if(m<0||m>r)continue;let y=1-m/r,p=t+c*n*(.21*y+.009*Math.sin(24*y)),g=e+n*y*(.95+.65*y),x=(1-f/48)**2;f||Fh(i,p,g,u*10,a,.85),i.fillStyle=f<4?l:a,i.globalAlpha=x;let w=u*(1+x);i.fillRect(p-w/2,g-w/2,w,w)}if(h<0)return;let d=Math.exp(-h*6);d>.004&&(Fh(i,t,e,n*(.23+.32*(1-d)),a,.75*d),Fh(i,t,e,u*12,l,d));for(let f of o){if(h>=f.life)continue;let m=Math.min(1,(f.life-h)/.65),y=.78+.22*Math.sin(f.phase+h*19),p=m*m*y,g=u*f.size,x=Math.min(h,f.trail),w=f.comet?11:8,M,A;for(let E=0;E<=w;E++){let _=1-E/w,S=h-x*(1-_),v=n*(1-Math.exp(-f.drag*S)),b=t+v*f.dx,T=e+v*f.dy+n*.135*S*S;E?(i.globalAlpha=p*(.08+.88*_**2),i.strokeStyle=E<=2?l:a,i.lineWidth=g*(.38+_),i.beginPath(),i.moveTo(M,A),i.lineTo(b,T),i.stroke(),E>=w-4&&Math.sin(f.phase*37+E*13+S*9)>.82&&(i.fillStyle=a,i.globalAlpha=p*.62,i.fillRect(b-g/2,T-g/2,g,g))):(p>.2&&Fh(i,b,T,g*(f.comet?5:4),a,p*.68),i.globalAlpha=p,i.fillStyle=l,i.fillRect(b-g,T-g,g*2,g*2)),M=b,A=T}}}function Lm(i,t,e,n){if(!(t>0&&e>0&&n>=0&&n<3))return;let s=Math.min(t*.14,e*.185);i.save();try{i.globalCompositeOperation="lighter",i.shadowColor="transparent",i.filter="none",i.setLineDash([]),i.lineCap="round",Im(i,t*.18,e*.235,s,n,.56,Xb,"#ffb648","#fff1bc",-1),Im(i,t*.82,e*.28,s*.91,n,.61,qb,"#ff91b6","#ffe0eb",1)}finally{i.restore()}}var{min:Ki,max:mi,round:Dm,ceil:Oh,sin:Ur,cos:Nr,PI:_s}=Math,qo=(i,t,e)=>{let n=Ki(1,mi(0,(i-t)/(e-t)));return n*n*(3-2*n)};function il(i,t,e=!1){let n=document.createElement("canvas");return n.width=Oh(i),n.height=Oh(t),n.getContext("2d",{willReadFrequently:e})}function kh(i,t){let e=il(64,64),n=e.createRadialGradient(32,32,0,32,32,32);if(n.addColorStop(0,"#ffffff"),n.addColorStop(.133,i?"#fbfcff":"#fff6c6"),n.addColorStop(.245,i?"#b8eaffca":"#ffcb68cd"),n.addColorStop(.47,i?"#7ebdff40":"#ff9c213e"),n.addColorStop(1,i?"#5993ff00":"#ff7b0000"),e.fillStyle=n,e.fillRect(0,0,64,64),t){e.translate(32,32),e.fillStyle=i?"#eefaff":"#fff6c9";for(let s=0;s<4;s++){let r=s%2?23:32;e.beginPath(),e.moveTo(-3,0),e.lineTo(0,-r),e.lineTo(3,0),e.fill(),e.rotate(_s/2)}}return e.canvas}function Yb(i,t,e,n){let s=122525;for(let X of i)s=s*31+X.codePointAt(0)>>>0;let r=()=>(s=s*1664525+1013904223>>>0)/4294967296,o=typeof Intl.Segmenter=="function"?Array.from(new Intl.Segmenter("zh",{granularity:"grapheme"}).segment(i),X=>X.segment):Array.from(i),a=t<e*.95,l=X=>"600 "+X+'px "Songti SC","STSong","SimSun",Georgia,"Noto Serif CJK SC","PingFang SC","Microsoft YaHei","Apple Color Emoji","Segoe UI Emoji",serif',c=il(1,1);c.font=l(100);let h=o.length<5?.126:o.length<9?.069:.037,u=o.reduce((X,F)=>X+c.measureText(F).width/100,0)+(o.length-1)*h,d=Ki(e*(a?.068:.087),t*(a?.141:.081),t*(a?.808:.605)/mi(.1,u),104),f=Ki(mi(1.5,n),2.25,1660/mi(1,d*(u+2.8))),m=d*1.14,y=d*u,p=Oh((y+2*m)*f),g=Oh(d*2.54*f),x=il(p,g,!0),w=p/f,M=g/f;x.scale(f,f),x.font=l(d),x.textBaseline="alphabetic",x.fillStyle="white";let A=x.measureText(i),E=M*.5+((A.actualBoundingBoxAscent-A.actualBoundingBoxDescent)*.5||d*.35),_=[],S=(w-y)*.5;for(let X of o)x.fillText(X,S,E),/\p{Extended_Pictographic}|\p{Regional_Indicator}|\u20e3/u.test(X)&&_.push([X,S]),S+=x.measureText(X).width+h*d;let v=x.getImageData(0,0,p,g).data,b=[],T=mi(1,Dm(f*.62));for(let X=0;X<g;X+=T)for(let F=0;F<p;F+=T)v[(X*p+F)*4+3]>74&&b.push(X*p+F);let R=Ki(b.length,a?710:1090,mi(390,Dm(y*d*.082))),L=[],z=Ki(1.57,mi(.77,Ki(e/750,t/790)));for(let X=0;X<R;X++){let F=X+Math.floor(r()*(b.length-X)),U=b[F];b[F]=b[X];let O=(U%p+.5-p/2)/f,et=(Math.floor(U/p)+.5-g/2)/f,lt=(r()<.78?O>0:r()>.5)?1:-1,ht=r(),Y=r(),Z=r(),gt=r()*.64;L.push({x:O,y:et,side:lt,arc:Y,twist:Z,seed:ht,enter:1.4+gt,travel:.75+r()*.39,release:5.54+r()*.35,drift:.53+r()*.47,sx:lt*(y*.29+t*(.268+.306*r())),sy:(Y-.5)*e*.196+lt*.032*e,tx:O+lt*(.033+.215*r())*t,ty:et-e*(.052+.136*r()),radius:(2.48+r()**2*3.82)*z,ice:r()<.327,meteor:X%14===0,flash:X%37===0})}x.globalCompositeOperation="source-in";let H=x.createLinearGradient(0,M*.5-d*.54,0,M*.5+d*.56);for(let[X,F]of[[0,"#e2f1ff"],[.24,"#fffef4"],[.53,"#fff2c1"],[.83,"#ffd88c"],[1,"#ffc267"]])H.addColorStop(X,F);x.fillStyle=H,x.fillRect(0,0,w,M),x.globalCompositeOperation="source-over";for(let[X,F]of _)x.fillText(X,F,E);let N=il(p,g);for(let[X,F]of[[.39,"#06112bf4"],[.16,"#100e23fb"],[.066,"#150c1bea"],[.023,"#331b12e6"]])N.shadowColor=F,N.shadowBlur=d*f*X,N.shadowOffsetY=X<.08?f:0,N.drawImage(x.canvas,0,0);N.shadowColor="#ffbc4985",N.shadowBlur=.107*d*f,N.shadowOffsetY=0,N.drawImage(x.canvas,0,0);let G=il(p,g);G.translate(p/2,g/2),G.scale(p/2,g/2);let V=G.createRadialGradient(0,0,0,0,0,1);return V.addColorStop(0,"#080f25bf"),V.addColorStop(mi(.25,Ki(.76,y/w*.92)),"#07112698"),V.addColorStop(.84,"#08102430"),V.addColorStop(1,"#08102000"),G.fillStyle=V,G.fillRect(-1,-1,2,2),{points:L,unit:z,widthCSS:w,heightCSS:M,size:d,width:y,halo:N.canvas,veil:G.canvas}}function Um(){let i,t,e=[kh(!1,!1),kh(!0,!1),kh(!1,!0),kh(!0,!0)];return function(s,r,o,a,l){if(l<=1.4||l>=6.9||!(o>0&&a>0))return;let c=String(r??"").trim();if(!c)return;let h=Ki(2.25,mi(1,s.canvas.width/o)),u=[o,a,h,c].join("/");u!==t&&(i=Yb(c,o,a,h),t=u);let{points:d,unit:f,widthCSS:m,heightCSS:y,size:p,width:g,halo:x,veil:w}=i;s.save(),s.translate(o*.5,a*.31),s.globalCompositeOperation="source-over";let M=s.globalAlpha,A=qo(l,2.43,3.19)*(1-qo(l,5.61,6.22)),E=(l-3.11)*.655;if(s.globalAlpha=M*.95*qo(l,1.83,2.9)*(1-qo(l,5.7,6.6)),s.drawImage(w,-m/2,-y/2,m,y),A>0&&(s.globalAlpha=A*M,s.drawImage(x,-m/2,-y/2,m,y)),s.globalCompositeOperation="lighter",s.lineCap="round",A>0){let _=g*.5+p*.67;for(let S=0;S<42;S++){let v=S/41,b=S%2?1:-1,T=l*(1.4+Nr(S*21)*.5)+S*54.2,R=(v*2-1)*_+Nr(T)*p*.064,L=b*(.36+.26*Ur(v*_s)+.109*Ur(S*12.4+T))*p,z=(.5+.5*Ur(T*2.1))**3,H=(2.8+z*(S%6===0?8:3))*f;s.globalAlpha=M*A*(.09+.71*z),s.drawImage(e[S%6===0?2:S%2],R-H*.5,L-H*.5,H,H)}for(let S of[-1,1]){let v=.5+.5*Nr(4.6*l+S*1.19),b=S*(g*.5+p*.387),T=-S*p*.035,R=p*(.317+.126*v);s.globalAlpha=M*A*(.57+.4*v),s.drawImage(e[2],b-R*.5,T-R*.5,R,R)}}for(let _ of d){if(l<=_.enter||l>=_.release+_.drift)continue;let S=Ki(1,(l-_.enter)/_.travel),v=mi(0,(l-_.release)/_.drift),b=1-S,T=b*b*(1+S),R=v*v,L=l*2.12+_.twist*6.283,z=Ur(S*_s),H=Ur(_s*S*1.86+_.side*.72),N=Ur(_.arc*_s*2+S*5.6)*p*.29,G=Ur(v*5.1+L),V=_.x+(_.sx-_.x)*T+(_.tx-_.x)*R+_.side*z*p*.46*Nr(S*5.1+_.twist)+(1-v)*v*G*p*1.28,X=_.y+(_.sy-_.y)*T+(_.ty-_.y)*v+z*(_.side*H*a*.042+N)+v*G*p*.23,F=(.5+.5*Nr(L*(1.82+_.seed)))**5,U=mi(0,1-Math.abs(_.x/mi(g,1)+.5-E)*7),O=qo(S,0,.22)*(1-qo(v,.43,1)),lt=(1-A)*(.32+.43*_.seed+.23*F)+A*(.075+.34*F+.39*U),ht=_.flash&&F>.22;if(!ht&&lt<.095)continue;if(_.meteor&&(S<.93||v>.14)){let Z=(_.sx-_.x)*b*(1+3*S)-(_.tx-_.x)*2*v,gt=(_.sy-_.y)*b*(1+3*S)-(_.ty-_.y)*(v>0?1:0)-a*.042*_.side*(Nr(_s*S)*_s*H+z*_s*1.86*Nr(_s*S*1.86+_.side*.72)),At=.029*(.85+_.seed);s.globalAlpha=M*O*lt*.43,s.strokeStyle=_.ice?"#afdbff":"#ffce82",s.lineWidth=.76*f,s.beginPath(),s.moveTo(V,X),s.lineTo(V+Z*At,X+gt*At),s.stroke()}let Y=ht?(7+F*11)*f:_.radius*(.86+.24*F);s.globalAlpha=Ki(1,M*O*(ht?lt+.32:lt)),s.drawImage(e[(ht?2:0)+(_.ice?1:0)],V-Y*.5,X-Y*.5,Y,Y)}s.restore()}}function Nm(i){let t=i.getContext("2d"),e=En(1225061),n=Um(),s,r,o,a=0,l=[],c=[],h=0,u=null,d=Array.from({length:300},(E,_)=>({x:e(),y:e(),a:e()*6.283,s:.4+e()**3*2,b:.24+e()*.72}));function f(E,_,S){s=E,r=_,o=S,i.width=Math.round(s*o),i.height=Math.round(r*o),t.setTransform(o,0,0,o,0,0)}function m(E,_,S,v,b=1){t.globalAlpha=sn(b),t.fillStyle=v,t.beginPath(),t.moveTo(E-S,_),t.quadraticCurveTo(E-.11*S,_-S*.1,E,_-S*1.42),t.quadraticCurveTo(E+S*.11,_-S*.1,E+S,_),t.quadraticCurveTo(E+S*.11,_+S*.1,E,_+S*1.42),t.quadraticCurveTo(E-.11*S,_+S*.1,E-S,_),t.fill()}function y(E,_,S,v,b){t.globalAlpha=sn(b),t.fillStyle=v,t.beginPath(),t.arc(E,_,S,0,Zt),t.fill()}function p(E,_,S,v,b){let T=t.createRadialGradient(E,_,0,E,_,S);T.addColorStop(0,v),T.addColorStop(1,"transparent"),t.globalAlpha=sn(b),t.fillStyle=T,t.fillRect(E-S,_-S,2*S,2*S)}function g(E,_,S=!1,v=!1){u={x:E,y:_,camera:S,pinched:v,start:a};for(let b=0;b<3;b++)l.push({x:E*s,y:_*r,dx:(e()-.5)*38,dy:e()*35,start:a,r:e()*3+1});l.length>185&&l.splice(0,l.length-185)}function x(E,_,S="star",v=0){let b=S==="heart"?165:98,T=Math.min(s,r)*(.133+e()*.082),R=S==="heart"?"#ff99a2":["#ffe3a7","#bdeaff","#ffad60","#ffc6ab"][Math.floor(e()*4)];for(let L=0;L<b;L++){let z=L*Zt/b,H=Yt(z),N=Bt(z),G=e()*.94+.08;S==="heart"&&(H=Math.pow(Bt(z),3),N=-(13*Yt(z)-5*Yt(z*2)-2*Yt(z*3)-Yt(z*4))/16,G=.91+e()*.14),c.push({x:E*s,y:_*r,dx:H*G*T,dy:N*G*T,size:e()*1.6+.6,start:a+v+e()*.07,col:R})}}function w(){for(let E=0;E<12;E++){let _=(.1+.95*e())*s,S=e()*r*.42;c.push({x:_,y:S,dx:-s*.47,dy:r*.37,size:2,start:a+e()*1.4,col:"#fff8d5",shoot:!0})}}function M(E,_,S){let v=Math.min(s,r)*.067*Qt((S-.26)/.48);if(!(v<1)){_-=v*.82,p(E,_,v*1.55,"#95cfff",.29),t.save(),t.translate(E,_),t.rotate(S*.28),t.globalAlpha=.95,t.strokeStyle="#c3edff",t.lineWidth=Math.min(2,v*.042);for(let b=0;b<6;b++){t.rotate(Zt/6),t.beginPath(),t.moveTo(0,0),t.lineTo(0,-v);for(let[T,R]of[[.19,.19],[.45,.26],[.68,.17]]){let L=T*v,z=R*v;t.moveTo(-z,-L-z*.8),t.lineTo(0,-L),t.lineTo(z,-L-z*.8)}t.stroke(),m(0,-v,2+Bt(4*S+b),"#ffebbc",.9)}t.restore(),m(E,_,v*.16,"#fff5de")}}function A({time:E,weather:_,phase:S,wind:v,inset:b,galaxy:T,screenHands:R,age:L,recipient:z,mode:H,hold:N,gripTime:G,snow:V,burstTime:X=0,frozen:F=!1}){a=E,t.clearRect(0,0,s,r),t.globalCompositeOperation="lighter";for(let U=0;U<d.length;U++){let O=d[U],et=T>0?.07:.2,lt=Bt(O.a+_*.34),ht=Bt(_*1.3+O.a*7),Y=(O.x+lt*.017+et*h*Yt(O.a)+1)%1*s,Z=(O.y+_*O.s*.012+1)%1*r;if(!T&&U>86&&b<.2||!T&&U>(V==="heavy"?270:V==="light"?50:155)+145*h&&b>=.2)continue;if(N){let Lt=N.x*s-Y,Dt=N.y*r-Z,Tt=(.63+.22*Bt(E*2+U))*Qt(G/.75)*Math.exp(-(Lt*Lt+Dt*Dt)/(s*r*.04));Y+=Lt*Tt,Z+=Dt*Tt}let gt=T?.81:b>.3?.54:.25,At=O.s*(T?.64:1);U%11===0?(m(Y,Z,At*2.21,"#ffdf94",O.b*(.53+.35*ht)),p(Y,Z,At*6,"#ffc171",.14)):y(Y,Z,At,"#eaf5ff",O.b*(.95+.2*ht)*gt)}if(N&&M(N.x*s,N.y*r,G),F||(h*=.959),X>0&&X<3&&(t.globalAlpha=1,Lm(t,s,r,X)),S==="enter")for(let U=0;U<3;U++){let O=sn((b-U*.08)/.82);O<=0||O>=1||(t.globalAlpha=(1-O)*Qt(O/.23)*.4,t.lineWidth=1.25,t.strokeStyle=U===2?"#ffdfaf":"#b2daff",t.beginPath(),t.arc(s*.5,r*.47,Math.min(s,r)*(.08+O*.64),0,Zt),t.stroke())}if(S==="wind"||S==="enter")for(let U=0;U<v*90;U++){let O=U/90,et=O*Zt+E*.35;m(s*.5+Bt(et)*Math.min(r*.32,s*.431),r*.47+Yt(et)*Math.min(r*.32,s*.431),1.2+Bt(et*4+E)*1.1,"#ffdb90",.55+.38*Yt(et+E))}l=l.filter(U=>E-U.start<.7);for(let U of l){let O=(E-U.start)/.7;m(U.x+U.dx*O,U.y+U.dy*O,U.r*(1-O),"#ffdc8b",.85*(1-O))}if(u&&E-u.start<.22){let U=u.x*s,O=u.y*r;p(U,O,32,"#ffca69",.34),m(U,O,6,"#fff5d2")}if(R?.length===2){let[U,O]=R;for(let et=1;et<=26;et++){let lt=et/27,ht=Bt(lt*Math.PI),Y=Bt(4*E-10*lt);m(Se(U.x,O.x,lt)*s,Se(U.y,O.y,lt)*r+ht*Y*9,1.3+ht,lt<.5?"#ffca77":"#a5d9ff",.44+.28*Y)}}if(R)for(let U of R)t.strokeStyle=U.pinch?"#ffbd4c":"#ffe9be",t.lineWidth=1.5,t.beginPath(),t.arc(U.x*s,U.y*r,U.pinch?7:17,0,Zt),t.globalAlpha=.92,t.stroke(),m(U.x*s,U.y*r,4,"#ffe6c0");c=c.filter(U=>E-U.start<2.12);for(let U of c){let O=(E-U.start)/2.12;if(O<0)continue;let et=U.shoot?O:1-(1-O)**4,lt=U.x+et*U.dx,ht=U.y+et*U.dy+(U.shoot?0:O*O*r*.1),Y=1-Qt((O-.4)/.6);y(lt,ht,U.size,U.col,Y),t.strokeStyle=U.col,t.globalAlpha=Y*.52,t.lineWidth=U.size*.71,t.beginPath(),t.moveTo(lt,ht);let Z=U.shoot?.13:.058*(1-O)**3;t.lineTo(lt-U.dx*Z,ht-U.dy*Z-(U.shoot?0:O*4)),t.stroke(),U.size>1.89&&p(lt,ht,8,U.col,Y*.43)}if(S==="fire"&&H==="hug"){let U=Math.min(s*.36,r*.265);for(let O=0;O<100;O++){let et=O/100,lt=L*3-et*10,ht=U*(.8+.2*Yt(L*3+et*2)),Y=.5*s+ht*Bt(lt),Z=r*(.67-.22*et)+.14*ht*Yt(lt);m(Y,Z,1+2.5*Bt(7*O+L)**4,O%3?"#ffcd61":"#fff1c4",(.35+.3*Yt(lt))*Qt(L/1.8)*(1-Qt((L-5)/2)))}}t.globalAlpha=1,t.globalCompositeOperation="source-over",S==="fire"&&n(t,z,s,r,L)}return{resize:f,trail:g,draw:A,burst:x,stars:w,wind(){h=Math.min(.96,h+.28)},clear(){c=[],l=[],h=0}}}var Qi=i=>document.getElementById(i),Zb=[{coat:"#d53539",scarf:"#ffefcb",hair:"#753921",style:"bob",hat:"knit"},{coat:"#216794",scarf:"#ffbf49",hair:"#42252a",style:"short",hat:"knit"}],Fm={style:["\u53D1\u578B",{short:"\u77ED\u53D1",bob:"\u9F50\u8033",long:"\u957F\u53D1",bun:"\u4E38\u5B50\u5934"}],hat:["\u5E3D\u5B50",{knit:"\u6BDB\u7EBF\u5E3D",beret:"\u8D1D\u96F7\u5E3D",none:"\u4E0D\u6234\u5E3D"}],hair:["\u53D1\u8272",{"#241c27":"\u9ED1\u8336","#42252a":"\u6DF1\u68D5","#753921":"\u6817\u5B50","#af6440":"\u7EA2\u8336","#ebbc78":"\u6D45\u91D1","#c9c4d1":"\u94F6\u7070"}],coat:["\u5927\u8863",{"#d53539":"\u51AC\u9752\u7EA2","#216794":"\u6D77\u84DD","#177868":"\u677E\u7EFF","#e69e38":"\u7425\u73C0","#c887b4":"\u8C46\u6C99\u7C89","#ffe6bd":"\u5976\u6CB9\u767D"}],scarf:["\u56F4\u5DFE",{"#ffefcb":"\u8C61\u7259\u767D","#ffbf49":"\u8702\u871C\u91D1","#ed4b4d":"\u8393\u7EA2","#76caff":"\u51B0\u84DD","#50cf94":"\u8584\u8377","#be94ff":"\u6DE1\u7D2B"}],site:["\u98CE\u666F",{town:"\u5C0F\u9547",library:"\u56FE\u4E66\u9986",coast:"\u6D77\u8FB9\u706F\u5854"}],sky:["\u5929\u8272",{winter:"\u51AC\u591C",aurora:"\u6781\u5149",dawn:"\u6668\u66E6"}],snow:["\u843D\u96EA",{light:"\u5C0F\u96EA",normal:"\u4E2D\u96EA",heavy:"\u5927\u96EA"}],place:["\u5728\u54EA\u91CC\u89C1\u9762",{tree:"\u5723\u8BDE\u6811\u4E0B",bridge:"\u96EA\u6865\u4E0A",lamp:"\u8DEF\u706F\u65C1"}],motif:["\u7EAA\u5FF5\u7269",{auto:"\u968F\u56DE\u5FC6",book:"\u4E66\u672C",umbrella:"\u96E8\u4F1E",train:"\u8F66\u7968",sea:"\u5E06\u8239",coffee:"\u5496\u5561",flower:"\u73AB\u7470",star:"\u793C\u76D2"}]},km=["site","sky","snow","place","motif"],$b=["hair","coat","scarf"],Vs=()=>({looks:[{},{}],place:"tree",motif:"auto",site:"town",sky:"winter",snow:"normal"});function Fr(i,t){let e=Zb.map((n,s)=>({...n,...s?{scarf:i.scarf}:{},...t.looks[s]}));return{...i,looks:e,site:t.site,sky:t.sky,snow:t.snow,place:t.place,scarf:e[1].scarf,motif:t.motif==="auto"?i.motif:t.motif}}function Om(i,{current:t,commit:e,restore:n}){let s=Qi("studio"),r=Qi("portrait"),o={},a=[],l,c,h,u,d,f=!1;function m(x,w){km.includes(x)?l[x]=w:l.looks[h][x]=w,g()}for(let[x,[w,M]]of Object.entries(Fm)){let A=document.createElement("div"),E=document.createElement("div");A.className="field",A.textContent=w,E.className="samples "+x,E.setAttribute("role","group"),E.setAttribute("aria-label",w);let _=$b.includes(x);for(let[S,v]of Object.entries(M)){let b=document.createElement("button");b.dataset.key=x,b.dataset.value=S,b.setAttribute("aria-label",v),_?(b.className="swatch",b.style.setProperty("--sample",S),b.title=v):b.textContent=v,b.onclick=()=>m(x,S),a.push(b),E.append(b)}if(_){let S=document.createElement("input");S.type="color",S.setAttribute("aria-label","\u81EA\u9009"+w),S.title="\u81EA\u9009"+w,S.oninput=()=>m(x,S.value),o[x]=S,E.append(S)}A.append(E),Qi(km.includes(x)?"setting":"outfit").append(A)}function y(){if(f=!1,!s.open)return;let x=Fr(c,l);i.environment(x),i.configure(x.looks,x.place),i.memento(x.motif),i.portrait(r,h===2,d)}function p(){f||(f=!0,requestAnimationFrame(y))}function g(){Qi("outfit").hidden=h===2,Qi("setting").hidden=h!==2;for(let w of Qi("parts").children)w.setAttribute("aria-pressed",+w.dataset.part===h);let x=h===2?l:Fr(c,l).looks[h];for(let w of a)w.setAttribute("aria-pressed",x[w.dataset.key]===w.dataset.value);if(h!==2)for(let[w,M]of Object.entries(o)){M.value=x[w];let A=!Object.hasOwn(Fm[w][1],x[w]);M.classList.toggle("tinted",A),M.style.setProperty("--sample",x[w])}p()}for(let x of Qi("parts").children)x.onclick=()=>{h=+x.dataset.part,d=0,g()};r.onpointerdown=x=>{!x.isPrimary||x.button!==0||(r.setPointerCapture(x.pointerId),u={x:x.clientX,angle:d})},r.onpointermove=x=>{!u||!r.hasPointerCapture(x.pointerId)||(d=Math.max(-.69,Math.min(.69,u.angle+(u.x-x.clientX)/r.clientWidth*1.7)),p())},r.onlostpointercapture=()=>u=null,new ResizeObserver(()=>{s.open&&p()}).observe(r),Qi("customize").onclick=()=>{let{design:x,base:w}=t();l={...x,looks:x.looks.map(M=>({...M}))},c=w,h=0,d=0,s.showModal(),g()},Qi("restore").onclick=()=>{l=Vs(),d=0,g()},Qi("applyLook").onclick=()=>{e(l),s.close()},s.addEventListener("close",()=>{i.portrait(null),n()})}var Wn=i=>document.getElementById(i),Bm="another1s.draft.",zm="another1s.autosave",Jb={to:12,from:12,memory:350,note:48};function jb(i,t){if(!i)return Bm+"desk";let e=7,n=13;for(let s=0;s<i.length;s++){let r=i.charCodeAt(s);e=Math.imul(e^r,16777619),n=Math.imul(n+r,65599)}return Bm+(t?"reply.":"copy.")+[e,n,i.length].join(".")}function Kb(i){if(!i||i.length>85e4)return;let{values:t,payload:e,locks:n,auto:s,chosen:r}=JSON.parse(i),o=Qs(e);if(!o||!Array.isArray(n)||n.length!==2||!o.custom.looks)return;let a={};for(let[c,h]of Object.entries(Jb)){if(typeof t?.[c]!="string"||t[c].length>h)return;a[c]=t[c]}let l=Vs();for(let c of Object.keys(l))c!=="looks"&&o.custom[c]!=null&&(l[c]=o.custom[c]);return l.looks=o.custom.looks.map((c,h)=>Object.fromEntries(Object.entries(c).filter(([u])=>n[h].includes(u)))),s&&(l.motif="auto"),{values:a,base:o.custom,design:l,chosen:!!r}}function Vm(i,t){let e=Wn("autoDraft"),n=Wn("resumeBox"),s=Wn("draftStatus"),r=Wn("clearDraft"),o="",a,l=!1,c=null,h=null,u="",d=!1,f,m,y=_=>s.textContent=_,p=()=>{clearTimeout(h),h=null,r.textContent="\u6E05\u9664\u8349\u7A3F",Wn("discardDraft").textContent="\u6E05\u9664"};function g(_){if(_.textContent!=="\u786E\u5B9A\u6E05\u9664"){p(),_.textContent="\u786E\u5B9A\u6E05\u9664",h=setTimeout(p,3500);return}clearTimeout(a),l=!1;try{if(localStorage.getItem(o)!==u){y("\u53E6\u4E00\u9875\u5DF2\u6539\u52A8\uFF0C\u8BF7\u91CD\u65B0\u6253\u5F00");return}localStorage.removeItem(o),m=null,u=null,d=!1,r.hidden=n.hidden=!0,c=null,p(),y("\u5DF2\u6E05\u9664\u672C\u673A\u8349\u7A3F")}catch{y("\u6D4F\u89C8\u5668\u4E0D\u5141\u8BB8\u6E05\u9664\uFF0C\u8BF7\u68C0\u67E5\u5B58\u50A8\u8BBE\u7F6E")}}function x(_,S){p(),clearTimeout(a),l=d=!1,o=jb(_,S),n.hidden=r.hidden=!0,y(""),c=null;try{e.checked=localStorage.getItem(zm)!=="off",u=localStorage.getItem(o),u&&(c=Kb(u),c?n.hidden=!1:(r.hidden=!1,y("\u65E7\u8349\u7A3F\u65E0\u6CD5\u8BFB\u53D6")))}catch{y("\u65E0\u6CD5\u8BFB\u53D6\u672C\u673A\u8349\u7A3F")}}function w(){if(clearTimeout(a),!(!e.checked||!l||d||!o||!Wn("letter").open))try{if(localStorage.getItem(o)!==u){d=!0,y("\u53E6\u4E00\u9875\u5DF2\u6539\u52A8\uFF0C\u8BF7\u5148\u5BFC\u51FA");return}let{values:_,info:S,custom:v,design:b,chosen:T}=i(),R=JSON.stringify({values:_,payload:Fi(S,v),locks:b.looks.map(Object.keys),auto:b.motif==="auto",chosen:T});localStorage.setItem(o,R),u=R,f=o,m=R,l=!1,n.hidden=!0,c=null,r.hidden=!1,y("\u5DF2\u4FDD\u5B58")}catch{y("\u6682\u5B58\u5931\u8D25\uFF0C\u8BF7\u76F4\u63A5\u5BFC\u51FA")}}function M(){if(!(!Wn("letter").open||!e.checked||d)){if(p(),l=!0,clearTimeout(a),c){y(""),n.querySelector("span").textContent="\u4FDD\u7559\u54EA\u4E00\u5C01\uFF1F",Wn("discardDraft").textContent="\u4FDD\u5B58\u65B0\u7A3F";return}a=setTimeout(w,280)}}let A=(_,S)=>{x(_,S),n.querySelector("span").textContent="\u6709\u4E00\u5C01\u6CA1\u5199\u5B8C\u7684\u4FE1",Wn("discardDraft").textContent="\u6E05\u9664",c&&o===f&&u===m&&Wn("resumeDraft").click()};Wn("resumeDraft").onclick=()=>{if(!c)return;let _=c;c=null,l=!1,n.hidden=!0,r.hidden=!1,p(),t(_),y("\u5DF2\u6062\u590D")},Wn("discardDraft").onclick=_=>{if(c&&l){c=null,w();return}g(_.currentTarget)},r.onclick=()=>g(r),e.onchange=()=>{try{localStorage.setItem(zm,e.checked?"on":"off")}catch{}e.checked?M():(l=!1,clearTimeout(a),y("\u6682\u5B58\u5DF2\u5173"))};let E=()=>{c||w()};return window.addEventListener("pagehide",E),document.addEventListener("visibilitychange",()=>{document.hidden&&E()}),Wn("letter").addEventListener("cancel",E),Wn("letter").querySelector(".close").addEventListener("click",E,!0),{begin:A,change:M,flush:E}}var Gm=/妈妈|爸爸|母亲|父亲|爸妈|家人|奶奶|爷爷|外公|外婆|姥姥|姥爷|弟弟|妹妹|哥哥|姐姐|女儿|儿子/,Qb=/男朋友|女朋友|爱人|恋人|爱上|情侣|结婚|丈夫|妻子|男友|女友/,tM=/暗恋|偷偷喜欢|悄悄喜欢|不敢说|还没表白|没敢说/,eM=/表白|暧昧|告白|恋爱|情侣|牵手|浪漫|爱意/,td={auto:"\u968F\u56DE\u5FC6",soft:"\u542B\u84C4\u4E00\u70B9",love:"\u604B\u4EBA",friend:"\u670B\u53CB",family:"\u5BB6\u4EBA",apart:"\u5F02\u5730",rest:"\u966A\u4F34"};function Hm(i,t,e,n){let s=Object.hasOwn(td,n)?n:"auto";return eM.test(t.blocked)?Gm.test(i)?"family":"friend":s!=="auto"?s:Gm.test(i)?"family":e.friendly?"friend":e.comfort?"rest":tM.test(i)?"soft":e.distance?"apart":Qb.test(i)?"love":"auto"}function Wm(i,t,e,n,s,r){let o=(x,w)=>r%2?w:x,a=t.past.join(" "),l=t.blocked,[c,,h]=i.map(x=>x.theme),u=["default","distance","friend","home"].includes(h),d={texts:[...s.texts],note:s.note},f=d.texts,m=e==="family",y=e==="friend",p=(x,w)=>{d.note=n==="question"?w:x};if(c==="library"&&/九点五十九|(?:21|9)[:：]59/.test(a)&&/通宵|全天开放|24小时/.test(a)&&/来接|等我|来找/.test(a)&&/十点|22[:：]00/.test(a)&&!/时间|图书馆|等我|来接/.test(l)&&u&&!r&&e==="auto"){d.texts=["\u90A3\u65F6\u5019\uFF0C\u56FE\u4E66\u9986\u665A\u4E0A\u5341\u70B9\u5173\u95E8\u3002","\u4F60\u603B\u5728\u4E5D\u70B9\u4E94\u5341\u4E5D\u5206\u6765\u7B49\u6211\u3002","\u540E\u6765\uFF0C\u56FE\u4E66\u9986\u6539\u6210\u4E86\u901A\u5BB5\u5F00\u653E\u3002"],p("\u53EF\u4F60\u8FD8\u662F\u4E5D\u70B9\u4E94\u5341\u4E5D\u5206\u5C31\u5230\u4E86\u3002","\u600E\u4E48\u90A3\u5929\uFF0C\u4F60\u8FD8\u662F\u4E5D\u70B9\u4E94\u5341\u4E5D\u5206\u5C31\u5230\u4E86\uFF1F");for(let[x,w]of["wide","lamp","window"].entries())Object.assign(i[x],{site:"library",shot:w,motif:"book"});return d}return c==="library"&&h==="coast"?(f[2]=o("\u4E0B\u6B21\u89C1\u9762\uFF0C\u4E00\u8D77\u53BB\u770B\u6D77\u5427\u3002","\u4E0B\u4E00\u9875\uFF0C\u60F3\u548C\u4F60\u4E00\u8D77\u7FFB\u5230\u6D77\u8FB9\u3002"),p(o("\u8FD9\u56DE\u4E0D\u5728\u4E66\u91CC\u770B\u6D77\u4E86\u3002\u4E00\u8D77\u53BB\u5427\u3002","\u60F3\u628A\u6211\u4EEC\u53BB\u770B\u6D77\u7684\u90A3\u5929\uFF0C\u5939\u8FDB\u4E66\u91CC\u3002"),"\u4E0B\u6B21\u5E26\u54EA\u672C\u4E66\u53BB\u6D77\u8FB9\uFF1F")):c==="rain"&&h==="coast"&&!/伞/.test(l)?p(o("\u53BB\u770B\u6D77\u90A3\u5929\uFF0C\u8981\u662F\u4E0B\u96E8\uFF0C\u4F1E\u6211\u6765\u5E26\u3002","\u8FD9\u56DE\u53BB\u6D77\u8FB9\uFF0C\u6362\u6211\u628A\u4F1E\u5F80\u4F60\u90A3\u8FB9\u504F\u3002"),"\u4E0B\u6B21\u4E00\u8D77\u53BB\u770B\u6D77\uFF0C\u6211\u5E26\u4F1E\uFF0C\u597D\u5417\uFF1F"):h==="coffee"&&i[1].shot==="rail"&&/没赶上|错过|没坐上/.test(a)?p("\u4E0B\u6B21\u6211\u6765\u76EF\u65F6\u95F4\uFF0C\u4F60\u6162\u6162\u559D\u3002","\u4E0B\u6B21\u6211\u6765\u76EF\u65F6\u95F4\uFF0C\u4F60\u6162\u6162\u559D\uFF0C\u597D\u4E0D\u597D\uFF1F"):u&&(e==="family"&&!/回家|家里|到家/.test(l)?(["default","home","friend"].includes(c)&&(f[0]=o("\u6709\u4EF6\u4E8B\uFF0C\u5E73\u65F6\u603B\u89C9\u5F97\u7528\u4E0D\u7740\u8BF4\u3002","\u6BCF\u56DE\u60F3\u5199\u5C01\u957F\u4FE1\uFF0C\u5199\u5230\u6700\u540E\u90FD\u5F88\u77ED\u3002")),["train","coast","library","campus"].includes(i[1].theme)||(f[1]=o("\u521A\u624D\u5199\u4E86\u5F88\u957F\u4E00\u6BB5\uFF0C\u53C8\u4E00\u4E2A\u5B57\u4E00\u4E2A\u5B57\u5220\u6389\u4E86\u3002","\u6709\u4E9B\u8BDD\uFF0C\u8FD8\u662F\u5F97\u5F53\u9762\u8BF4\u3002")),f[2]=o("\u5269\u4E0B\u8FD9\u4E00\u53E5\uFF0C\u60F3\u5148\u544A\u8BC9\u4F60\u3002","\u6240\u4EE5\u8FD9\u5C01\u4FE1\uFF0C\u6211\u53EA\u7559\u4E86\u4E00\u53E5\u3002"),p(o("\u6211\u60F3\u5BB6\u4E86\u3002\u4E5F\u60F3\u4F60\u4E86\u3002","\u4E0B\u6B21\u56DE\u5BB6\uFF0C\u6362\u6211\u505A\u996D\u3002"),"\u4E0B\u6B21\u56DE\u5BB6\uFF0C\u6362\u6211\u505A\u996D\uFF0C\u597D\u4E0D\u597D\uFF1F")):e==="rest"?(f[1]=o("\u4ECA\u5929\u7684\u4E8B\uFF0C\u5148\u653E\u4E00\u653E\u5427\u3002","\u597D\u50CF\u6709\u597D\u591A\u4EBA\u5728\u7B49\u4F60\u56DE\u6D88\u606F\u3002"),f[2]=o("\u8FDE\u949F\u90FD\u53EF\u4EE5\u505C\u4E00\u4E0B\u3002","\u6211\u628A\u8FD9\u8FB9\u7684\u949F\u505C\u4E0B\u4E86\u3002"),p(o("\u4F60\u4E5F\u53EF\u4EE5\u3002\u4ECA\u665A\u4E0D\u7528\u8D76\u3002","\u8FD9\u5C01\u4E0D\u7528\u56DE\u3002\u7761\u4E2A\u597D\u89C9\u3002"),"\u613F\u610F\u966A\u6211\u5B89\u9759\u5730\u5750\u4E00\u4F1A\u513F\u5417\uFF1F")):e==="soft"?(f[1]=o("\u6211\u60F3\u4E86\u597D\u51E0\u4E2A\u5F00\u573A\u767D\u3002","\u6709\u4E00\u53E5\u8BDD\uFF0C\u6211\u7EC3\u4E86\u597D\u591A\u904D\u3002"),f[2]=o("\u7B49\u771F\u7684\u89C1\u5230\u4F60\uFF0C\u8FD8\u662F\u53EA\u4F1A\u8BF4\u2026\u2026","\u8981\u662F\u6211\u53C8\u53EA\u8BF4\u4E86\u53E5\u300C\u5723\u8BDE\u5FEB\u4E50\u300D\u2026\u2026"),p(o("\u660E\u5929\uFF0C\u8FD8\u80FD\u89C1\u5230\u4F60\u5417\uFF1F","\u80FD\u4E0D\u80FD\u7B49\u4E00\u7B49\uFF1F\u6211\u8FD8\u6709\u540E\u534A\u53E5\u3002"),"\u660E\u5929\uFF0C\u8FD8\u80FD\u89C1\u5230\u4F60\u5417\uFF1F")):e==="love"&&!/手|牵/.test(l)?(f[2]=o("\u5723\u8BDE\u8282\u5230\u4E86\uFF0C\u6211\u6709\u4EF6\u4E8B\u60F3\u9EBB\u70E6\u4F60\u3002","\u8FD9\u53EA\u624B\uFF0C\u60F3\u518D\u501F\u4E00\u4E0B\u3002"),p(o("\u628A\u624B\u7ED9\u6211\u3002\u660E\u5E74\u7684\u96EA\u4E5F\u60F3\u548C\u4F60\u770B\u3002","\u7B49\u660E\u5E74\u4E0B\u96EA\uFF0C\u518D\u6765\u7EED\u501F\u3002"),"\u660E\u5E74\u7684\u7B2C\u4E00\u573A\u96EA\uFF0C\u4E5F\u7275\u7740\u624B\u770B\uFF0C\u597D\u5417\uFF1F")):e==="apart"?(f[2]=o("\u4E0B\u6B21\u89C1\u9762\uFF0C\u60F3\u6362\u4E00\u79CD\u8BF4\u665A\u5B89\u7684\u65B9\u5F0F\u3002","\u60F3\u628A\u9694\u7740\u5C4F\u5E55\u7684\u90A3\u53E5\uFF0C\u7559\u5230\u89C1\u9762\u3002"),p(o("\u9001\u4F60\u5230\u5BB6\u95E8\u53E3\uFF0C\u518D\u8BF4\u665A\u5B89\u3002","\u665A\u5B89\u3002\u4E0B\u6B21\u60F3\u8BA9\u4F60\u542C\u5230\u6211\u7684\u58F0\u97F3\u3002"),"\u4E0B\u6B21\u89C1\u9762\uFF0C\u6211\u80FD\u9001\u4F60\u56DE\u5BB6\u5417\uFF1F")):y?(["friend","default"].includes(c)&&(f[0]=o("\u60F3\u7ED9\u4F60\u53D1\u6761\u6D88\u606F\uFF0C\u6311\u4E86\u534A\u5929\u8868\u60C5\u3002","\u53C8\u6512\u4E86\u4E00\u809A\u5B50\u60F3\u8BB2\u7ED9\u4F60\u7684\u4E8B\u3002")),["friend","default"].includes(i[1].theme)&&(f[1]=o("\u9694\u7740\u5C4F\u5E55\uFF0C\u8BB2\u8D77\u6765\u603B\u5C11\u70B9\u4EC0\u4E48\u3002","\u6253\u4E86\u597D\u957F\u4E00\u6BB5\uFF0C\u60F3\u60F3\u8FD8\u662F\u7B97\u4E86\u3002")),f[2]=o("\u6709\u4EF6\u4E8B\uFF0C\u5F97\u7B49\u89C1\u9762\u624D\u597D\u8BB2\u3002","\u6211\u60F3\u5F53\u9762\u770B\u4F60\u7B11\u3002"),p("\u7B49\u89C1\u9762\u4E86\uFF0C\u6211\u4ECE\u5934\u8BB2\u7ED9\u4F60\u542C\u3002","\u6700\u8FD1\u54EA\u5929\u6709\u7A7A\uFF1F\u6211\u60F3\u8FB9\u5403\u8FB9\u8BB2\u3002")):c==="library"?(f[2]=o("\u6709\u4E00\u9875\u6211\u4E00\u76F4\u6CA1\u820D\u5F97\u7FFB\u8FC7\u53BB\u3002","\u8FD9\u672C\u4E66\u7684\u6700\u540E\u4E00\u884C\uFF0C\u6211\u60F3\u8BFB\u7ED9\u4F60\u542C\u3002"),p(o("\u8981\u4E0D\u8981\u4E00\u8D77\u5F80\u4E0B\u8BFB\uFF1F","\u660E\u5929\u89C1\u3002\u540E\u5929\u4E5F\u89C1\u3002"),"\u4F60\u613F\u610F\u8DDF\u6211\u63A5\u7740\u8BFB\u5417\uFF1F")):c==="train"?(f[2]="\u4E00\u76F4\u5728\u60F3\uFF0C\u4E0B\u4E00\u5F20\u8F66\u7968\u8981\u5199\u54EA\u4E2A\u7AD9\u3002",p("\u5C31\u5199\u79BB\u4F60\u6700\u8FD1\u7684\u90A3\u4E00\u7AD9\u5427\u3002","\u79BB\u4F60\u6700\u8FD1\u7684\u90A3\u4E00\u7AD9\uFF0C\u53EB\u4EC0\u4E48\u540D\u5B57\uFF1F")):c==="walk"&&/绕远|远路|近路/.test(a)&&!l.includes("\u8DEF")?(f[1]="\u5176\u5B9E\u6211\u4E00\u76F4\u77E5\u9053\u54EA\u6761\u8DEF\u8FD1\u3002",f[2]="\u90A3\u5929\u6CA1\u544A\u8BC9\u4F60\uFF0C\u662F\u56E0\u4E3A\u2026\u2026",p("\u8FD8\u60F3\u548C\u4F60\u591A\u8D70\u4E00\u4F1A\u513F\u3002","\u4E0B\u6B21\u8FD8\u8D70\u90A3\u6761\u8FDC\u8DEF\uFF0C\u597D\u5417\uFF1F")):c==="snow"&&(f[2]="\u4E0B\u4E00\u573A\u96EA\uFF0C\u6211\u60F3\u7B2C\u4E00\u4E2A\u544A\u8BC9\u4F60\u3002",p("\u8FD9\u4E00\u6B21\uFF0C\u63A8\u5F00\u7A97\u5427\u3002","\u63A8\u5F00\u7A97\uFF0C\u966A\u6211\u770B\u4E00\u4F1A\u513F\u96EA\u597D\u5417\uFF1F"))),n==="hug"&&!m&&!y&&e!=="rest"&&c!=="library"&&c!=="train"&&e!=="apart"&&(d.note=s.note),d}Bh();var t1={library:{past:["\u60F3\u8D77\u4F60\u7684\u65F6\u5019\uFF0C\u6211\u603B\u60F3\u628A\u90A3\u4E00\u9875\u8BFB\u6162\u4E9B\u3002","\u4ECE\u524D\u5173\u4E8E\u4F60\u7684\u8BB0\u5FC6\uFF0C\u6211\u4E00\u76F4\u820D\u4E0D\u5F97\u7FFB\u7BC7\u3002"],bridge:["\u6211\u60F3\u5728\u8FD9\u4E00\u9875\u7684\u7A7A\u767D\u5904\u5199\u4E0B\u4F60\u7684\u540D\u5B57\u3002","\u8D81\u56DB\u5468\u5B89\u9759\uFF0C\u6211\u6709\u53E5\u8BDD\u60F3\u8F7B\u58F0\u5FF5\u7ED9\u4F60\u542C\u3002"],wish:["\u4E0B\u6B21\u53BB\u56FE\u4E66\u9986\uFF0C\u6211\u60F3\u5750\u5728\u4F60\u65C1\u8FB9\u8BFB\u4E66\u3002","\u7B49\u4F60\u8BFB\u5230\u559C\u6B22\u7684\u53E5\u5B50\uFF0C\u6211\u60F3\u542C\u4F60\u5FF5\u4E00\u904D\u3002"],note:["\u5723\u8BDE\u5FEB\u4E50\uFF0C\u6211\u60F3\u628A\u8FD9\u53E5\u795D\u798F\u5939\u8FDB\u4F60\u7684\u4E66\u91CC\u3002","\u6211\u795D\u4F60\u6765\u5E74\u6709\u597D\u4E66\uFF0C\u4E5F\u6709\u8BFB\u95F2\u4E66\u7684\u597D\u65F6\u5149\u3002"]},rain:{past:["\u53C8\u60F3\u8D77\u4E0B\u96E8\u7684\u90A3\u5929\u4E86\u3002\u4F60\u5462\uFF1F","\u6709\u4E9B\u60F3\u5BF9\u4F60\u8BF4\u7684\u8BDD\uFF0C\u6211\u5728\u5FC3\u91CC\u542C\u4E86\u5F88\u4E45\uFF0C\u50CF\u542C\u96E8\u3002"],bridge:["\u6211\u60F3\u501F\u4E00\u9635\u96E8\u58F0\uFF0C\u95EE\u95EE\u4F60\u6700\u8FD1\u8FC7\u5F97\u597D\u5417\uFF1F","\u8FD9\u4E00\u79D2\uFF0C\u6211\u60F3\u628A\u4F1E\u5F80\u4F60\u90A3\u8FB9\u504F\u4E00\u70B9\u3002"],wish:["\u4E0B\u6B21\u78B0\u4E0A\u4E0B\u96E8\u5929\uFF0C\u6211\u60F3\u966A\u4F60\u7B49\u96E8\u505C\u3002","\u8981\u662F\u4F60\u4E0D\u8D76\u65F6\u95F4\uFF0C\u6211\u60F3\u548C\u4F60\u542C\u5B8C\u4E00\u573A\u96E8\u3002"],note:["\u6211\u613F\u4F60\u51FA\u95E8\u6709\u4F1E\uFF0C\u56DE\u5230\u5BB6\u6709\u5E72\u723D\u7684\u889C\u5B50\u3002","\u8FD9\u4E2A\u5723\u8BDE\uFF0C\u6211\u795D\u4F60\u96E8\u5929\u4E5F\u80FD\u7761\u4E2A\u597D\u89C9\u3002"]},coast:{past:["\u4E00\u60F3\u8D77\u6D77\u8FB9\uFF0C\u5C31\u60F3\u95EE\u4F60\u6700\u8FD1\u8FC7\u5F97\u597D\u4E0D\u597D\u3002","\u60F3\u8D77\u6D77\u8FB9\u7684\u65F6\u5019\uFF0C\u603B\u4F1A\u8FDE\u4F60\u4E00\u8D77\u60F3\u8D77\u3002"],bridge:["\u4F60\u770B\uFF0C\u6D77\u6D6A\u4E00\u904D\u904D\u628A\u96EA\u82B1\u5E26\u8D70\u4E86\u3002","\u60F3\u5230\u6D77\u8FB9\uFF0C\u6211\u6700\u60F3\u95EE\u4F60\u4E00\u53E5\uFF0C\u8981\u4E00\u8D77\u53BB\u5417\uFF1F"],wish:["\u7B49\u5929\u6C14\u6696\u548C\u4E9B\uFF0C\u6211\u60F3\u548C\u4F60\u53BB\u6D77\u8FB9\u5439\u98CE\u3002","\u6709\u673A\u4F1A\u7684\u8BDD\uFF0C\u6211\u60F3\u966A\u4F60\u770B\u4E00\u6B21\u6162\u6162\u9000\u53BB\u7684\u6F6E\u6C34\u3002"],note:["\u6211\u613F\u4F60\u5FC3\u91CC\u6709\u7247\u6D77\uFF0C\u968F\u65F6\u90FD\u80FD\u53BB\u900F\u900F\u6C14\u3002","\u65B0\u7684\u4E00\u5E74\uFF0C\u6211\u795D\u4F60\u6709\u7A7A\u770B\u6D77\uFF0C\u4E5F\u6709\u5174\u81F4\u6361\u8D1D\u58F3\u3002"]},train:{past:["\u56DE\u671B\u8D70\u8FC7\u7684\u8DEF\uFF0C\u6211\u5F88\u5E86\u5E78\u4E00\u8DEF\u4E0A\u6709\u4F60\u3002","\u8FC7\u53BB\u7684\u65E5\u5B50\u50CF\u8F66\u7A97\u5916\u7684\u98CE\u666F\uFF0C\u6211\u8BB0\u5F97\u6700\u6E05\u695A\u7684\u662F\u4F60\u3002"],bridge:["\u6211\u60F3\u8BA9\u65F6\u95F4\u5728\u4F60\u8FD9\u4E00\u7AD9\u591A\u505C\u4E00\u4F1A\u513F\u3002","\u8FD9\u4E00\u79D2\uFF0C\u6211\u60F3\u542C\u542C\u4F60\u6700\u60F3\u53BB\u7684\u5730\u65B9\u3002"],wish:["\u54EA\u5929\u4E00\u8D77\u5750\u706B\u8F66\uFF0C\u6211\u60F3\u628A\u9760\u7A97\u7684\u4F4D\u5B50\u7559\u7ED9\u4F60\u3002","\u7B49\u4F60\u5B9A\u597D\u5F52\u671F\uFF0C\u6211\u60F3\u65E9\u70B9\u53BB\u8F66\u7AD9\u63A5\u4F60\u3002"],note:["\u6211\u795D\u4F60\u6BCF\u8D9F\u8F66\u90FD\u8D76\u5F97\u4ECE\u5BB9\uFF0C\u4E00\u8DEF\u5E73\u5B89\u3002","\u65E0\u8BBA\u4E0B\u4E00\u7AD9\u5728\u54EA\u513F\uFF0C\u6211\u90FD\u76FC\u4F60\u4E00\u8DEF\u6709\u597D\u98CE\u666F\u3002"]},coffee:{past:["\u60F3\u8D77\u90A3\u676F\u70ED\u7684\uFF0C\u4E5F\u60F3\u8D77\u4E86\u4F60\u3002","\u56DE\u60F3\u4ECE\u524D\uFF0C\u6211\u5BF9\u4F60\u7684\u60E6\u5FF5\u4E00\u76F4\u5E26\u7740\u70B9\u6696\u610F\u3002"],bridge:["\u6211\u60F3\u7528\u4E00\u676F\u5496\u5561\u7684\u65F6\u95F4\uFF0C\u542C\u4F60\u8BF4\u8BF4\u8FD1\u51B5\u3002","\u6B64\u523B\u6211\u6709\u70B9\u597D\u5947\uFF0C\u4F60\u559C\u6B22\u559D\u4EC0\u4E48\u6837\u7684\u5496\u5561\uFF1F"],wish:["\u7B49\u4F60\u6709\u7A7A\uFF0C\u6211\u60F3\u8BF7\u4F60\u559D\u676F\u5496\u5561\uFF0C\u5730\u70B9\u4F60\u6311\u3002","\u54EA\u5929\u5348\u540E\u6709\u95F2\uFF0C\u6211\u60F3\u548C\u4F60\u5750\u5230\u5496\u5561\u89C1\u5E95\u3002"],note:["\u6211\u613F\u4F60\u518D\u5FD9\uFF0C\u4E5F\u6709\u7A7A\u8D81\u70ED\u559D\u5B8C\u624B\u91CC\u90A3\u4E00\u676F\u3002","\u5723\u8BDE\u5FEB\u4E50\uFF0C\u6211\u795D\u4F60\u7684\u51AC\u5929\u6709\u70ED\u996E\uFF0C\u4E5F\u6709\u95F2\u804A\u3002"]},snow:{past:["\u6211\u5BF9\u4F60\u7684\u60F3\u5FF5\uFF0C\u66FE\u50CF\u7EC6\u96EA\u4E00\u6837\u6162\u6162\u79EF\u8D77\u6765\u3002","\u56DE\u5FC6\u91CC\u7684\u4F60\uFF0C\u8BA9\u6211\u60F3\u8D77\u521D\u96EA\u65F6\u7684\u5B89\u9759\u3002"],bridge:["\u8FD9\u4E00\u79D2\uFF0C\u6211\u60F3\u628A\u96EA\u843D\u4E0B\u6765\u7684\u58F0\u97F3\u9001\u7ED9\u4F60\u3002","\u5199\u5230\u96EA\u7684\u65F6\u5019\uFF0C\u6211\u5FFD\u7136\u5F88\u60F3\u77E5\u9053\u4F60\u90A3\u8FB9\u51B7\u4E0D\u51B7\u3002"],wish:["\u4E0B\u6B21\u770B\u89C1\u98D8\u96EA\uFF0C\u6211\u60F3\u7B2C\u4E00\u4E2A\u544A\u8BC9\u4F60\u3002","\u8981\u662F\u54EA\u5929\u96EA\u79EF\u5F97\u591F\u539A\uFF0C\u6211\u60F3\u548C\u4F60\u8E29\u51FA\u4E24\u884C\u811A\u5370\u3002"],note:["\u6211\u613F\u4F60\u770B\u96EA\u7684\u65F6\u5019\uFF0C\u624B\u5FC3\u548C\u811A\u5C16\u90FD\u662F\u6696\u7684\u3002","\u8FD9\u4E2A\u5723\u8BDE\uFF0C\u65E0\u8BBA\u4E0B\u4E0D\u4E0B\u96EA\uFF0C\u6211\u90FD\u76FC\u4F60\u8FC7\u5F97\u6696\u548C\u3002"]},home:{past:["\u4ECE\u524D\u60F3\u5230\u4F60\uFF0C\u6211\u5FC3\u91CC\u5C31\u6709\u4E86\u5FEB\u5230\u5BB6\u65F6\u7684\u8E0F\u5B9E\u3002","\u56DE\u5934\u770B\uFF0C\u4F60\u7ED9\u6211\u7684\u5B89\u5FC3\u4E00\u76F4\u5F88\u50CF\u5BB6\u7684\u611F\u89C9\u3002"],bridge:["\u4ECA\u665A\u6211\u60F3\u95EE\u4F60\u7684\uFF0C\u90FD\u662F\u4E9B\u5BB6\u5E38\u5C0F\u4E8B\u3002","\u6211\u60F3\u7ED9\u4F60\u7559\u4E00\u76CF\u706F\uFF0C\u4EAE\u5230\u4F60\u8FDB\u95E8\u4E3A\u6B62\u3002"],wish:["\u7B49\u6709\u4E2A\u6E05\u95F2\u7684\u665A\u4E0A\uFF0C\u6211\u60F3\u7ED9\u4F60\u505A\u987F\u5BB6\u5E38\u996D\u3002","\u5F80\u540E\u7684\u51AC\u5929\uFF0C\u6211\u60F3\u591A\u542C\u51E0\u6B21\u4F60\u8BF4\u5230\u5BB6\u4E86\u3002"],note:["\u6211\u613F\u4F60\u4E00\u8FDB\u5BB6\u95E8\uFF0C\u5C31\u80FD\u628A\u4E00\u5929\u7684\u75B2\u60EB\u653E\u4E0B\u3002","\u5723\u8BDE\u5FEB\u4E50\uFF0C\u6211\u76FC\u4F60\u4ECA\u665A\u5403\u5F97\u70ED\u4E4E\uFF0C\u7761\u5F97\u5B89\u7A33\u3002"]},walk:{past:["\u56DE\u5934\u770B\uFF0C\u6211\u5F88\u73CD\u60DC\u548C\u4F60\u8D70\u8FC7\u7684\u8FD9\u6BB5\u8DEF\u3002","\u60F3\u8D77\u4ECE\u524D\u7684\u4F60\uFF0C\u6211\u7684\u811A\u6B65\u4E5F\u8DDF\u7740\u6162\u4E86\u4E0B\u6765\u3002"],bridge:["\u8FD9\u4E00\u79D2\uFF0C\u6211\u60F3\u628A\u6B65\u5B50\u653E\u5230\u548C\u4F60\u4E00\u6837\u6162\u3002","\u6211\u6709\u4E9B\u8BDD\uFF0C\u60F3\u7559\u5230\u548C\u4F60\u6563\u6B65\u65F6\u6162\u6162\u8BF4\u3002"],wish:["\u7B49\u4F60\u6709\u7A7A\uFF0C\u6211\u60F3\u548C\u4F60\u6F2B\u65E0\u76EE\u7684\u5730\u8D70\u4E00\u8D70\u3002","\u54EA\u5929\u6563\u6B65\u8D70\u5230\u8DEF\u53E3\uFF0C\u6211\u60F3\u542C\u4F60\u6311\u4E2A\u65B9\u5411\u3002"],note:["\u6211\u613F\u4F60\u5F80\u540E\u7684\u8DEF\uFF0C\u90FD\u80FD\u6309\u81EA\u5DF1\u7684\u6B65\u5B50\u8D70\u3002","\u6211\u795D\u4F60\u5E38\u6709\u6563\u6B65\u7684\u95F2\u5FC3\uFF0C\u7D2F\u4E86\u5C31\u6709\u957F\u6905\u53EF\u5750\u3002"]},distance:{past:["\u9694\u7740\u8FD9\u4E48\u8FDC\uFF0C\u6211\u4E5F\u4E00\u76F4\u60E6\u8BB0\u7740\u4F60\u3002","\u56DE\u60F3\u8FD9\u6BB5\u65E5\u5B50\uFF0C\u6211\u624D\u77E5\u9053\u81EA\u5DF1\u6709\u591A\u60F3\u89C1\u4F60\u3002"],bridge:["\u6B64\u523B\u6211\u60F3\u77E5\u9053\uFF0C\u4F60\u90A3\u8FB9\u7684\u5929\u662F\u4EC0\u4E48\u989C\u8272\uFF1F","\u9694\u7740\u8FD9\u6BB5\u8DDD\u79BB\uFF0C\u6211\u5148\u628A\u5723\u8BDE\u5FEB\u4E50\u8BF4\u7ED9\u4F60\u542C\u3002"],wish:["\u7B49\u6211\u4EEC\u89C1\u9762\uFF0C\u6211\u60F3\u5F53\u9762\u95EE\u4F60\u4E00\u53E5\uFF0C\u6700\u8FD1\u597D\u5417\uFF1F","\u5E0C\u671B\u6709\u4E00\u5929\uFF0C\u6211\u8D70\u51E0\u6B65\u8DEF\u5C31\u80FD\u89C1\u5230\u4F60\u3002"],note:["\u6211\u5728\u8FD9\u91CC\uFF0C\u795D\u8FDC\u65B9\u7684\u4F60\u4ECA\u665A\u7761\u4E2A\u597D\u89C9\u3002","\u4E0D\u7BA1\u76F8\u9694\u591A\u8FDC\uFF0C\u6211\u90FD\u5E0C\u671B\u4F60\u77E5\u9053\u6709\u4EBA\u60E6\u8BB0\u4F60\u3002"]},campus:{past:["\u60F3\u8D77\u90A3\u4E9B\u4E0A\u5B66\u7684\u65E5\u5B50\uFF0C\u6211\u5F88\u81EA\u7136\u5730\u60F3\u5230\u4E86\u4F60\u3002","\u63D0\u8D77\u5B66\u6821\uFF0C\u6211\u7B2C\u4E00\u4E2A\u60F3\u8D77\u7684\u5C31\u662F\u4F60\u3002"],bridge:["\u6211\u60F3\u501F\u5341\u5206\u949F\u8BFE\u95F4\uFF0C\u542C\u4F60\u968F\u4FBF\u804A\u70B9\u4EC0\u4E48\u3002","\u5199\u5230\u8FD9\u91CC\uFF0C\u6211\u6709\u70B9\u60F3\u5FF5\u8BB0\u5FC6\u91CC\u6821\u56ED\u4E2D\u7684\u4F60\u3002"],wish:["\u54EA\u5929\u6709\u7A7A\uFF0C\u6211\u60F3\u548C\u4F60\u53BB\u6821\u56ED\u91CC\u8D70\u4E00\u5708\u3002","\u8981\u662F\u8DEF\u8FC7\u64CD\u573A\uFF0C\u6211\u60F3\u548C\u4F60\u5728\u770B\u53F0\u4E0A\u5750\u4E00\u4F1A\u513F\u3002"],note:["\u6211\u613F\u4F60\u4E00\u76F4\u6709\u542C\u89C1\u4E0B\u8BFE\u94C3\u65F6\u7684\u90A3\u4EFD\u8F7B\u5FEB\u3002","\u6211\u795D\u4F60\u5F80\u540E\u7684\u65E5\u5B50\uFF0C\u4E5F\u6709\u8BFE\u95F4\u90A3\u6837\u81EA\u5728\u7684\u5341\u5206\u949F\u3002"]},friend:{past:["\u8FD8\u597D\u6709\u4F60\uFF0C\u8FDE\u5E73\u5E38\u7684\u65E5\u5B50\u90FD\u633A\u6709\u610F\u601D\u3002","\u6709\u4E9B\u7B11\u8BDD\uFF0C\u597D\u50CF\u8FD8\u662F\u8BB2\u7ED9\u4F60\u542C\u6700\u6709\u610F\u601D\u3002"],bridge:["\u4ECA\u5929\u6211\u60F3\u8BA4\u771F\u8BF4\u4E00\u53E5\uFF0C\u548C\u4F60\u505A\u670B\u53CB\u771F\u597D\u3002","\u8D81\u7740\u5723\u8BDE\uFF0C\u6211\u60F3\u95EE\u95EE\u4F60\u6700\u8FD1\u6709\u4EC0\u4E48\u65B0\u9C9C\u4E8B\u3002"],wish:["\u7B49\u5927\u5BB6\u90FD\u6709\u7A7A\uFF0C\u6211\u60F3\u7EA6\u4F60\u548C\u670B\u53CB\u4EEC\u805A\u4E00\u805A\u3002","\u5F80\u540E\u5404\u81EA\u5FD9\u8D77\u6765\uFF0C\u6211\u4E5F\u60F3\u548C\u4F60\u5E38\u901A\u4E2A\u6D88\u606F\u3002"],note:["\u670B\u53CB\uFF0C\u5723\u8BDE\u5FEB\u4E50\uFF0C\u6211\u795D\u4F60\u65B0\u7684\u4E00\u5E74\u987A\u5FC3\u53C8\u81EA\u5728\u3002","\u78B0\u4E0A\u96BE\u4E8B\u5C3D\u7BA1\u627E\u6211\uFF0C\u670B\u53CB\u4E4B\u95F4\u4F60\u4E0D\u7528\u5BA2\u6C14\u3002"]},default:{past:["\u6709\u53E5\u8BDD\uFF0C\u60F3\u4EB2\u53E3\u8BF4\u7ED9\u4F60\u542C\u3002","\u5199\u5230\u4F60\u7684\u540D\u5B57\uFF0C\u6211\u505C\u4E86\u4E00\u4F1A\u513F\u3002"],bridge:["\u6211\u628A\u949F\u62E8\u6162\u4E86\u4E00\u70B9\uFF0C\u53EA\u6162\u4E86\u4E00\u79D2\u3002","\u5FEB\u5230\u96F6\u70B9\u4E86\u3002\u8FD8\u6709\u4E00\u79D2\uFF0C\u5148\u522B\u8D70\u3002"],wish:["\u65B0\u7684\u4E00\u5E74\uFF0C\u6211\u60F3\u591A\u542C\u4F60\u8BF4\u8BF4\u5E73\u5E38\u7684\u5C0F\u4E8B\u3002","\u7B49\u4E0B\u4E00\u4E2A\u5723\u8BDE\uFF0C\u6211\u8FD8\u60F3\u4EB2\u53E3\u795D\u4F60\u5FEB\u4E50\u3002"],note:["\u5723\u8BDE\u5FEB\u4E50\uFF0C\u6211\u613F\u4F60\u4ECA\u665A\u5FC3\u91CC\u8F7B\u677E\uFF0C\u7761\u5F97\u5B89\u7A33\u3002","\u6211\u76FC\u4F60\u5F80\u540E\u7684\u6BCF\u4E00\u5929\uFF0C\u90FD\u6709\u4E00\u4EF6\u503C\u5F97\u671F\u5F85\u7684\u5C0F\u4E8B\u3002"]}};var nd=["past","wish","keep","like","dislike","avoid"],rM=["heart","hug","wish","question"],i1=["town","library","coast"],s1=["winter","aurora","dawn"],rd=["book","umbrella","train","sea","coffee","flower","star"],oM=["wide","rail","pair","lamp","tree","bench","window"],id=i=>i.split("\uFF1B").filter(Boolean),aM=/约好.{0,12}(?:去|一起|看)|想约|想请|想回|想抱|想问|下次|改天|有机会|要是能|总有一天|希望|打算|盼着|明年|还没去|许愿|想一起|想去|想看/,e1=/去年|前年|那年|那天|上次|当时|曾经|后来|过一次|看了|去过|毕业前|认识了|第一次见/,sd=/没去过|没看过|从没|并没去|不曾|从未|没能去|不是在|并不是|本来想|只是说说/;function lM(i,t){let e=Yo(i),n=Object.fromEntries(nd.map(a=>[a,id(e[a])]));for(let a of[...n.past])aM.test(a)&&!e1.test(a)&&(n.past.splice(n.past.indexOf(a),1),n.wish.push(a));let s=t&&typeof t=="object"&&Object.keys(t).length===6&&nd.every(a=>typeof t[a]=="string"&&id(t[a]).every(l=>i.includes(l))),r={};if(s)for(let a of nd)for(let l of id(t[a])){if(n[a].find(u=>u.includes(l))){r[a]??(r[a]=l);continue}let h=n.past.find(u=>u.includes(l));!h||e1.test(h)||sd.test(h)||(a==="wish"&&/等|要|能|吧|可不可以|一起|愿|盼|想|会|去吗|好不好/.test(h)||a==="like"&&/心头好|钟情|偏向|中意|着迷/.test(h)||a==="dislike"&&/避开|绕开|不碰|接受不了/.test(h)||a==="keep"&&/原来|还是那|照原|一如既往/.test(h)||a==="avoid"&&/免了|避开|不出现|省去/.test(h))&&(n.past.splice(n.past.indexOf(h),1),n[a].push(h),r[a]??(r[a]=l))}n.past=n.past.filter(a=>!sd.test(a)),n.wish=n.wish.filter(a=>!sd.test(a));let o=[...n.dislike,...n.avoid].join("\uFF1B");return{...n,marked:r,blocked:o}}function cM(i,t){let e=/室友|舍友|好友|朋友|友情|同桌|闺蜜|同学|兄弟|伙伴|发小|挚友|姐妹/.test(i.replace(/[男女]朋友|小朋友/g,""))||/表白|告白|恋爱|暧昧|浪漫|情侣|爱意/.test(t.blocked),n=/异地|远距离|两座城|分隔|分开|分别|毕业后|离别|想念|重逢|好久没见/.test(t.past.join(" ")),s=/难过|低落|失落|失意|沮丧|压力|辛苦|疲惫|很累|安慰/.test(t.past.join(" "));return{friendly:e,distance:n,comfort:s}}var Vh={library:/图书馆|书店|借书|阅览室|书架|自习室/,coast:/海边|海岸|大海|看海|听海|海风|海滩|沙滩|灯塔|海上|海浪|帆船|海岛|潮声/,train:/列车|火车|高铁|动车|地铁|站台|车站|末班车|车票|月台/,coffee:/咖啡|拿铁|摩卡|热可可|热巧克力|奶茶/,rain:/下(?:着|起|了)?(?:小|大)?雨|雨[夜天中声季]|雨伞|撑伞|淋雨|躲雨|大雨|细雨|暴雨/,campus:/校园|学校|教室|操场|宿舍|上课|自习|复习|校门/,home:/家门|到家|回家|家里|团圆|家人|爸妈/,walk:/路灯|街灯|街角|散步|小路|长椅|走路/,snow:/下雪|雪地|雪人|初雪|飘雪|雪花|看雪|大雪|落雪/},r1={library:"book",campus:"book",rain:"umbrella",coast:"sea",train:"train",coffee:"coffee"},od={book:/书本|书籍|书架|图书馆/,umbrella:/雨伞|伞|下雨|雨天/,train:/列车|车票|火车|车站|高铁/,sea:/海边|看海|大海|帆船|灯塔/,coffee:/咖啡|热可可|奶茶/,flower:/玫瑰|鲜花|花束/,star:/礼盒|星星/};function hM(i,t){return Object.keys(Vh).find(e=>Vh[e].test(i)&&!Vh[e].test(t)&&!od[r1[e]]?.test(t))}function uM(i,t,e){let n=s1.filter(r=>!{winter:/冬夜|黑夜/,aurora:/极光/,dawn:/清晨|日出|晨曦/}[r].test(t)),s=/日出|天亮|晨曦|清晨|朝霞/.test(i)?"dawn":/极光/.test(i)?"aurora":e;return n.includes(s)?s:n[0]||"winter"}function fM(i,t,e){let{past:n,wish:s,like:r,blocked:o,marked:a}=i,l=M=>hM(M,o),c=/后来|然后|再后来|之后|毕业|第一次/.test(n.join("")),h=n.filter(l),u=!c&&l(a.past)?h.find(M=>M.includes(a.past)):h[0],d=l(u)||(t.distance?"distance":t.friendly?"friend":"default"),f=h.find(M=>M!==u&&l(M)!==d),m=(t.distance||/毕业|离别|分别|分开|远行/.test(n.join("")))&&!od.train.test(o),y=l(f)||(m||t.distance?"distance":t.friendly?"friend":d),p=s.find(M=>M.includes(a.wish))||s.find(l)||s[0]||"",g=l(a.wish)||l(p)||l(a.like)||l(r.join(" "))||(t.friendly?"friend":t.distance?"distance":"default"),x=i1.includes(e.site)&&!Vh[e.site]?.test(o)?e.site:"town",w=[e.motif,"star","book","coffee",...rd].find(M=>rd.includes(M)&&!od[M].test(o))||"star";return[d,y,g].map((M,A)=>{let E=[u||"",f||"",p][A],_=M==="train"||A===1&&m&&!f,S=["library","campus"].includes(M)?"library":M==="coast"?"coast":M==="default"?x:"town",v=_?"rail":M==="coast"?"wide":A===1?M==="coffee"||M==="library"?"window":"lamp":M==="coffee"?"window":A===2?"pair":"wide",b=_?"train":r1[M]||w,T=uM(E,o,A===2?"dawn":e.sky||"winter");return{theme:M,site:S,shot:v,sky:T,motif:b,text:""}})}var Gh={\u9152\u7EA2:"#8e243d",\u67A3\u7EA2:"#973f45",\u7816\u7EA2:"#af4537",\u7C89\u7EA2:"#d892ae",\u73AB\u7EA2:"#b53163",\u6DF1\u7EA2:"#a22936",\u85CF\u84DD:"#213a66",\u6D45\u84DD:"#8acbfa",\u5929\u84DD:"#6fbde9",\u6DF1\u84DD:"#245181",\u6D77\u84DD:"#216794",\u96FE\u84DD:"#80a6bb",\u58A8\u7EFF:"#165647",\u677E\u7EFF:"#177868",\u8584\u8377\u7EFF:"#70cfa9",\u7C73\u767D:"#ffefcb",\u5976\u767D:"#fff2dc",\u7EA2:"#d53539",\u84DD:"#337fbc",\u7EFF:"#23866b",\u9752:"#36afa9",\u6A59:"#ef8d36",\u6A58:"#ef8d36",\u9EC4:"#f6bf47",\u91D1:"#e6ad42",\u7C89:"#d892ae",\u7D2B:"#9371c4",\u767D:"#fdf6e7",\u9ED1:"#252334",\u7070:"#89899a",\u68D5:"#754426"},o1=Object.keys(Gh).join("|"),dM=new RegExp("("+o1+")(?:\u8272)?(?:\u7684)?(?:\u7F8A\u6BDB|\u6BDB\u7EBF|\u9488\u7EC7)?(\u56F4\u5DFE|\u56F4\u8116|\u5916\u5957|\u5927\u8863|\u5934\u53D1|\u957F\u53D1|\u77ED\u53D1)","g"),n1={scarf:/围巾|围脖/,coat:/大衣|外套/,hair:/头发|发色/,hat:/帽/,style:/发型|头发/};function zh(i){let t=i.match(/左边|右边|左侧|右侧|我(?!们)|她|他|你/g)?.at(-1);return["\u5DE6\u8FB9","\u5DE6\u4FA7","\u6211"].includes(t)?0:1}function pM(i,t){let e=[{},{}],n=i.keep.filter(o=>/不|别|保持|照旧|原样|保留/.test(o)).join(" ");function s(o,a,l){return t.looks?.[o]?.[a]!=null||e[o][a]||n1[a].test(n)||/造型|装扮|衣着|衣服/.test(n)||n1[a].test(i.blocked)?!1:(e[o][a]=l,!0)}function r(o){return!Object.keys(Gh).some(a=>o.includes(a)&&i.blocked.includes(a))}for(let o of[...i.like,...i.past,...i.wish]){for(let a of o.matchAll(dM)){let l=/围/.test(a[2])?"scarf":/发/.test(a[2])?"hair":"coat";r(a[1])&&s(zh(o.slice(0,a.index)),l,Gh[a[1]])}/贝雷帽|毛线帽/.test(o)&&s(zh(o),"hat",o.includes("\u8D1D\u96F7\u5E3D")?"beret":"knit"),/长发|短发|丸子头/.test(o)&&s(zh(o),"style",o.includes("\u4E38\u5B50\u5934")?"bun":o.includes("\u957F\u53D1")?"long":"short")}for(let o of[i.marked.like,...i.like].filter(Boolean)){let a=o.match(new RegExp("("+o1+")\u8272?(?:$|\u3001|\u548C|\u7CFB|\u8C03)"))?.[1];a&&r(a)&&s(zh(o),"coat",Gh[a])}return e}function mM(i,t,e,n){if(rM.includes(e)&&e!=="heart")return e;if(n?.length)return"heart";let s=i.wish.join(" ");return t.friendly||/想问|想约|可不可以|好不好|吗/.test(s)?"question":/抱住|拥抱|抱一抱|抱抱/.test(s)&&!/抱/.test(i.blocked)?"hug":s?"wish":t.distance&&!/抱/.test(i.blocked)?"hug":"heart"}function gM(i,t,e,n,s){let r=t.past.join(" "),o=t.wish.join(" "),[a,l,c]=i.map(g=>g.theme),h=(g,x)=>s%2?x:g,u=(g,x)=>h(...t1[g][x]),d=u(a,"past"),f=u(l,"bridge"),m=u(c,"wish"),y=u(e.friendly?"friend":c,"note");a==="library"&&/认识|初见|相识|第一次见/.test(r)?d=h("\u4E00\u63D0\u8D77\u56FE\u4E66\u9986\uFF0C\u5C31\u60F3\u8D77\u521A\u8BA4\u8BC6\u4F60\u7684\u65F6\u5019\u3002","\u8FD8\u8BB0\u5F97\u5417\uFF1F\u6211\u4EEC\u7684\u6545\u4E8B\uFF0C\u662F\u4ECE\u56FE\u4E66\u9986\u5F00\u59CB\u7684\u3002"):a==="library"&&(/门口/.test(r)&&/说去|约好|说要/.test(r)&&/一次|一回/.test(r)?d=h("\u8BF4\u4E86\u90A3\u4E48\u591A\u6B21\u53BB\u770B\u4E66\uFF0C\u5012\u662F\u95E8\u53E3\u90A3\u4E00\u9762\u6700\u6E05\u695A\u3002","\u56FE\u4E66\u9986\u95E8\u53E3\u90A3\u4E00\u9762\uFF0C\u6211\u8BB0\u5230\u73B0\u5728\u3002"):/复习|自习/.test(r)?d=h("\u4E00\u60F3\u5230\u590D\u4E60\uFF0C\u5C31\u60F3\u8D77\u548C\u4F60\u53BB\u56FE\u4E66\u9986\u7684\u65E5\u5B50\u3002","\u56FE\u4E66\u9986\u91CC\u4E00\u8D77\u590D\u4E60\u7684\u65E5\u5B50\uFF0C\u73B0\u5728\u5012\u6709\u70B9\u60F3\u5FF5\u4E86\u3002"):d=h("\u56FE\u4E66\u9986\u90A3\u4E00\u9875\uFF0C\u6211\u4E00\u76F4\u820D\u4E0D\u5F97\u7FFB\u7BC7\u3002","\u4E00\u63D0\u8D77\u56FE\u4E66\u9986\uFF0C\u6211\u5C31\u60F3\u8D77\u4F60\u3002")),a==="rain"&&/初见|第一次见/.test(r)&&(d=h("\u7B2C\u4E00\u6B21\u89C1\u4F60\u90A3\u5929\u7684\u96E8\uFF0C\u6211\u4E00\u76F4\u8BB0\u5F97\u3002","\u4E00\u542C\u89C1\u96E8\u58F0\uFF0C\u5C31\u60F3\u8D77\u6211\u4EEC\u521D\u6B21\u89C1\u9762\u90A3\u5929\u3002")),l==="coast"&&/日出|朝阳/.test(r)?f=h("\u540E\u6765\u4E00\u8D77\u770B\u7684\u90A3\u573A\u6D77\u4E0A\u65E5\u51FA\uFF0C\u6211\u60F3\u518D\u770B\u4E00\u904D\u3002","\u6D77\u8FB9\u90A3\u6B21\u65E5\u51FA\uFF0C\u8C22\u8C22\u4F60\u966A\u6211\u770B\u3002"):l==="train"&&/没赶上|错过|没坐上/.test(r)?f=h("\u90A3\u8D9F\u6CA1\u8D76\u4E0A\u7684\u8F66\uFF0C\u5012\u8BA9\u6211\u8BB0\u4E86\u597D\u4E45\u3002","\u60F3\u8D77\u6765\u4E86\uFF0C\u90A3\u6B21\u6211\u4EEC\u6CA1\u8D76\u4E0A\u8F66\u3002"):i[1].shot==="rail"&&/毕业/.test(r)?f=/不同的城市|各奔东西|分开|异地/.test(r)?h("\u6BD5\u4E1A\u4EE5\u540E\uFF0C\u6211\u4EEC\u7684\u65E5\u5B50\u5C31\u5206\u5728\u4E86\u4E24\u5EA7\u57CE\u3002","\u6BD5\u4E1A\u90A3\u5E74\u5206\u5F00\u4EE5\u540E\uFF0C\u6211\u5E38\u5E38\u60F3\uFF0C\u4E0B\u4E00\u6B21\u89C1\u9762\u4F1A\u5728\u54EA\u513F\u3002"):h("\u6BD5\u4E1A\u90A3\u4E00\u9875\uFF0C\u5148\u66FF\u6211\u6298\u4E2A\u89D2\u5427\u3002","\u4E00\u8BF4\u5230\u6BD5\u4E1A\uFF0C\u5C31\u5E0C\u671B\u65F6\u95F4\u8D70\u5F97\u6162\u4E00\u70B9\u3002"):i[1].shot==="rail"&&e.distance&&(f=h("\u8981\u662F\u8FD9\u8D9F\u8F66\u80FD\u5F00\u5230\u4F60\u90A3\u91CC\u5C31\u597D\u4E86\u3002","\u9694\u5F97\u518D\u8FDC\uFF0C\u4E5F\u60F3\u4EB2\u53E3\u8DDF\u4F60\u8BF4\u4E00\u58F0\u5723\u8BDE\u5FEB\u4E50\u3002")),c==="coast"&&/海|灯塔/.test(o)&&(m=h("\u7B49\u6211\u4EEC\u89C1\u9762\uFF0C\u4E00\u8D77\u53BB\u770B\u6D77\u5427\u3002","\u6709\u4E00\u5929\uFF0C\u6211\u60F3\u548C\u4F60\u5E76\u80A9\u7AD9\u5728\u6D77\u8FB9\u3002"),y=h("\u60F3\u628A\u4E0B\u4E00\u58F0\u5723\u8BDE\u5FEB\u4E50\uFF0C\u7559\u5230\u6D77\u8FB9\u5F53\u9762\u8BF4\u3002","\u53BB\u770B\u6D77\u90A3\u5929\uFF0C\u6211\u60F3\u6BD4\u4F60\u65E9\u5230\u4E00\u4F1A\u513F\u3002")),c==="library"&&/图书馆/.test(o)&&(m=h(a==="library"?"\u4E0B\u6B21\uFF0C\u4E00\u8D77\u56DE\u56FE\u4E66\u9986\u5427\u3002":"\u4E0B\u6B21\uFF0C\u4E00\u8D77\u53BB\u56FE\u4E66\u9986\u5427\u3002","\u4E0B\u6B21\u53BB\u56FE\u4E66\u9986\uFF0C\u6211\u4EEC\u4E00\u8D77\u6311\u672C\u4E66\u5427\u3002"),y=h("\u5723\u8BDE\u5FEB\u4E50\u3002\u60F3\u8BFB\u54EA\u672C\u4E66\uFF1F\u6211\u5E2E\u4F60\u627E\u3002","\u4E0B\u6B21\u4E00\u8D77\u53BB\u56FE\u4E66\u9986\uFF0C\u6211\u60F3\u542C\u4F60\u5FF5\u4E00\u6BB5\u3002"));let p=(o+"\uFF1B"+t.like.join("\uFF1B")).match(/热可可|热巧克力|奶茶|拿铁|摩卡/)?.[0];return c==="coffee"&&p&&(m=h("\u627E\u4E2A\u4E0D\u8D76\u65F6\u95F4\u7684\u4E0B\u5348\uFF0C\u4E00\u8D77\u559D\u676F"+p+"\u5427\u3002","\u7B49\u4F60\u6709\u7A7A\uFF0C\u6211\u4EEC\u4E00\u8D77\u559D\u676F"+p+"\u5427\u3002"),y=h("\u54EA\u5929\u6709\u7A7A\uFF1F\u6211\u8BF7\u4F60\u559D"+p+"\uFF0C\u6162\u6162\u804A\u3002","\u5723\u8BDE\u5FEB\u4E50\u3002\u4E0B\u6B21\u559D"+p+"\uFF0C\u4F60\u6311\u65E5\u5B50\u597D\u4E0D\u597D\uFF1F")),e.comfort&&c==="default"&&(y=h("\u5723\u8BDE\u5FEB\u4E50\u3002\u4ECA\u5929\u5148\u6B47\u4E00\u6B47\uFF0C\u60F3\u8BF4\u8BDD\u7684\u65F6\u5019\u6211\u5728\u3002","\u8FD9\u4E2A\u51AC\u5929\uFF0C\u613F\u4F60\u4E5F\u80FD\u6709\u4E2A\u4EC0\u4E48\u90FD\u4E0D\u7528\u5FD9\u7684\u4E0B\u5348\u3002")),n==="question"&&!y.includes("\uFF1F")&&(y=e.friendly?h("\u5723\u8BDE\u5FEB\u4E50\uFF01\u6700\u8FD1\u6709\u4EC0\u4E48\u597D\u73A9\u7684\u4E8B\uFF0C\u8BB2\u7ED9\u6211\u542C\u542C\uFF1F","\u54EA\u5929\u6709\u7A7A\uFF0C\u51FA\u6765\u804A\u804A\u8FD1\u51B5\uFF1F"):h("\u60F3\u548C\u4F60\u4E00\u8D77\u8FC7\u7684\u4E0B\u4E00\u4E2A\u5723\u8BDE\uFF0C\u53BB\u54EA\u91CC\u597D\u5462\uFF1F","\u4E0B\u6B21\u89C1\u9762\uFF0C\u60F3\u4E00\u8D77\u505A\u70B9\u4EC0\u4E48\uFF1F")),n==="hug"&&(y=h("\u7B49\u89C1\u9762\u7684\u65F6\u5019\uFF0C\u80FD\u4E0D\u80FD\u5148\u62B1\u6211\u4E00\u4E0B\uFF1F","\u5723\u8BDE\u5FEB\u4E50\u3002\u8FD9\u4E00\u79D2\uFF0C\u60F3\u7ED9\u4F60\u4E00\u4E2A\u62E5\u62B1\u3002")),{texts:[d,f,m],note:y}}function yM(i,t){let e=n=>typeof n=="string"&&n.trim()&&n.length<=48&&!/[\p{Cc}\p{Bidi_Control}\u2028\u2029]/u.test(n);if(!e(i.note))throw new TypeError("Invalid story note");return t.map(({site:n,sky:s,shot:r,motif:o},a)=>{let l=i.texts[a];if(!i1.includes(n)||!s1.includes(s)||!oM.includes(r)||!rd.includes(o)||!e(l))throw new TypeError("Invalid story chapter");return{site:n,sky:s,shot:r,motif:o,text:l}})}function a1(i,{clues:t=null,variant:e=0,design:n={},invite:s="heart",ink:r=[],voice:o="auto"}={}){let a=typeof i=="string"?i.trim():"",l=lM(a,t),c=cM(a,l),h=Hm(a,l,c,o);c.friendly=h==="friend"||h==="family",c.comfort=h==="rest";let u=fM(l,c,n),d=mM(l,c,s,r),f=Wm(u,l,h,d,gM(u,l,c,d,e),e);return{chapters:yM(f,u),note:f.note,invite:d,looks:pM(l,n)}}var xM=['xmlns="http://www.w3.org/2000/svg"','width="24"','height="24"','viewBox="0 0 24 24"','fill="none"','stroke="currentColor"','stroke-width="1.4"','stroke-linecap="round"','stroke-linejoin="round"','aria-hidden="true"','focusable="false"'].join(" "),ad={wide:'<circle cx="4.4" cy="4.6" r="1.5"/><path d="M1.9 19 8.5 6.1l3.5 6.3 2.8-4.7L22.1 19Z"/><path d="M6 11l2.2 1 1.6-1.6 2 1.6"/><path d="m13.4 10.4 1.7 1 1.2-1.3"/>',rail:'<path d="M3.8 16.4V10a1.8 1.8 0 0 1 1.8-1.8h8.8V6.6h5.8v9.8a1.8 1.8 0 0 1-1.8 1.8H5.6a1.8 1.8 0 0 1-1.8-1.8Z"/><path d="M6 8.2V5.9h2.4v2.3"/><path d="M16.2 8.6h2.8v3.2h-2.8Z"/><circle cx="7.2" cy="18" r="1.8"/><circle cx="15.2" cy="18" r="1.8"/><path d="M2.6 19.8h18.8"/>',pair:'<circle cx="7.6" cy="6.6" r="2.4"/><path d="M3.7 20.2v-8.4a3.9 3.9 0 0 1 7.8 0v8.4"/><circle cx="16.4" cy="7.7" r="2.2"/><path d="M13.4 20.2v-7.5a3 3 0 0 1 6 0v7.5"/>',lamp:'<path d="M9 9l1.2-4.2h3.6L15 9Z"/><circle cx="12" cy="6.9" r="1.1"/><path d="M12 4.8V3.4"/><path d="M12 9v11.4"/><path d="M8.8 20.4h6.4"/>',tree:'<path d="M12 6.4 8.6 10.5h1.8l-3.8 3.7h1.9L4.6 18h14.8l-3.9-3.8h1.9L15.4 10.5h-1.8Z"/><path d="M12 18v3"/><path d="M12 2.2c.3 1.1.7 1.5 1.8 1.8-1.1.3-1.5.7-1.8 1.8-.3-1.1-.7-1.5-1.8-1.8 1.1-.3 1.5-.7 1.8-1.8Z"/><circle cx="10.1" cy="12.3" r=".8"/><circle cx="13.4" cy="16.1" r=".8"/>',bench:'<path d="M3 14.5h18v2.3H3Z"/><path d="M5.2 14.5V8.2m13.6 0v6.3"/><path d="M5.2 8.2h13.6"/><path d="M5.2 11h13.6"/><path d="M6 16.8v3.4m12-3.4v3.4"/>',window:'<path d="M5.4 19.2V11a6.6 6.6 0 0 1 13.2 0v8.2"/><path d="M3.4 19.2h17.2"/><path d="M12 4.4v14.8"/><path d="M5.4 12.4h13.2"/>'};function l1(i){let t=typeof i=="string"&&Object.prototype.hasOwnProperty.call(ad,i)?ad[i]:ad.wide;return"<svg "+xM+">"+t+"</svg>"}var Pe=i=>document.getElementById(i),ld={site:["storySite",{town:"\u5C0F\u9547",library:"\u56FE\u4E66\u9986",coast:"\u6D77\u8FB9\u706F\u5854"}],sky:["storySky",{winter:"\u51AC\u591C",aurora:"\u6781\u5149",dawn:"\u6668\u66E6"}],shot:["storyShot",{wide:"\u5168\u666F",rail:"\u5217\u8F66",pair:"\u4E24\u4E2A\u4EBA",lamp:"\u8DEF\u706F",tree:"\u5723\u8BDE\u6811",bench:"\u957F\u6905",window:"\u7A97\u8FB9"}],motif:["storyMotif",{book:"\u4E66\u672C",umbrella:"\u96E8\u4F1E",train:"\u8F66\u7968",sea:"\u5E06\u8239",coffee:"\u70ED\u996E",flower:"\u73AB\u7470",star:"\u793C\u76D2"}]},vM={heart:"\u534A\u9897\u5FC3",hug:"\u62E5\u62B1",wish:"\u613F\u671B",question:"\u95EE\u9898"},_M={scarf:"\u56F4\u5DFE",coat:"\u5927\u8863",hair:"\u53D1\u8272",style:"\u53D1\u578B",hat:"\u5E3D\u5B50"},kr=Pe("storyText"),bs=Pe("storyNote"),c1=Pe("storyTabs"),ni=Pe("storyboard"),Or=Pe("storyLook"),rl=Pe("storyInvite"),Gs=i=>Pe("storyStatus").textContent=i,bM=(i,t)=>i.map((e,n)=>({...t[n],...e}));function h1(i,t,{get:e,apply:n,restore:s}){let r,o,a,l,c,h,u,d,f,m=!1,y,p=Pe("storyVoice"),g=Pe("peekEnding"),x=Pe("peekTime"),w=Pe("storySubtitle");for(let[N,G]of Object.entries(td))p.add(new Option(G,N));p.onchange=()=>{if(c||!kr.reportValidity()||!bs.reportValidity()){p.value=f;return}L(u,0,p.value),Gs("")};function M(){clearTimeout(y),m=!1,x.hidden=!0,g.setAttribute("aria-pressed","false"),g.textContent="\u8BD5\u770B\u7B2C 61 \u79D2",x.parentElement.classList.remove("ending")}g.onclick=()=>{if(m){S();return}if(!bs.reportValidity())return;m=!0,g.textContent="\u56DE\u5230\u5206\u955C",g.setAttribute("aria-pressed","true"),A(),x.hidden=!1,x.textContent="23:59:59",w.textContent="";let N=matchMedia("(prefers-reduced-motion: reduce)").matches;y=setTimeout(()=>{x.textContent="23:59:60",w.textContent=o.note,x.parentElement.classList.add("ending")},N?0:950)};for(let[N,[G,V]]of Object.entries(ld)){for(let[X,F]of Object.entries(V))Pe(G).add(new Option(F,X));Pe(G).onchange=()=>{o.chapters[a][N]=Pe(G).value,_(N),S()}}function A(){cancelAnimationFrame(h),h=requestAnimationFrame(()=>{if(!ni.open)return;let N={...r.custom};Or.checked&&(N.looks=N.looks.map((V,X)=>({...V,...o.looks[X]})));let G=Pe("storyStill");if(m){i.environment(N),i.configure(N.looks,N.place),i.memento(N.motif);let V=i.moment(),X=V.width*G.height/G.width;G.getContext("2d").drawImage(V,0,(V.height-X)*.32,V.width,X,0,0,G.width,G.height)}else i.storyFrame(G,o.chapters[a],N)})}function E(){let N=kr.value.replace(/[\p{Cc}\p{Bidi_Control}\u2028\u2029]+/gu," ").trim();o.chapters[a].text=N,Pe("storySubtitle").textContent=N,kr.setCustomValidity(/[^\s\p{Default_Ignorable_Code_Point}]/u.test(N)?"":"\u7ED9\u8FD9\u4E00\u5E55\u7559\u4E00\u53E5\u8BDD\u5427\u3002")}function _(N){var G;o.locks??(o.locks={}),(G=o.locks)[a]??(G[a]={}),o.locks[a][N]=!0}kr.oninput=()=>{m&&(M(),A()),E(),_("text")},bs.oninput=()=>{o.note=bs.value.trim(),m&&x.textContent==="23:59:60"&&(w.textContent=o.note),bs.setCustomValidity(o.note?"":"\u8BF7\u7559\u4E00\u53E5\u8BDD\u3002")},Or.onchange=A;function S(){M(),p.value=f;let N=o.chapters[a];for(let[V,[X]]of Object.entries(ld))Pe(X).value=N[V];kr.value=N.text,E();let G=o.chapters.map(({shot:V,site:X},F)=>{let U=document.createElement("button");U.setAttribute("aria-pressed",F===a),U.innerHTML=l1(V);let O=document.createElement("span");return O.textContent="0"+(F+1)+" \xB7 "+(X==="coast"?"\u6D77\u8FB9":ld.site[1][X]),U.append(O),U.onclick=()=>{kr.reportValidity()&&(a=F,S(),c1.children[a].focus({preventScroll:!0}))},U});c1.replaceChildren(...G),A()}function v(N,G,V){N.checked=!!G&&V,N.parentElement.hidden=!G,N.nextElementSibling.textContent=G}function b({acceptLook:N=!0,acceptInvite:G=!0}={}){let V=[];o.looks.forEach((X,F)=>{for(let U of Object.keys(X))V.push((F?"\u53F3\u8FB9\u7684":"\u5DE6\u8FB9\u7684")+_M[U])}),v(Or,V.length?"\u8C03\u6574"+V.join("\u3001"):"",N),v(rl,o.invite===r.invite?"":"\u628A\u9080\u7EA6\u6362\u6210\u300C"+vM[o.invite]+"\u300D",G),bs.value=o.note,bs.oninput(),Pe("storyUndo").hidden=!l,Pe("storyClear").hidden=!r.chapters.length,Pe("storyAgain").textContent=r.chapters.length&&!l?"\u91CD\u65B0\u7F16\u6392":"\u6362\u4E00\u7248",S()}function T(){let{memory:N,design:G,invite:V,ink:X}=r,F=a1(N,{design:G,invite:V,ink:X,variant:d,clues:u,voice:f});return r.note&&(F.note=r.note),r.chosen&&(F.invite=r.invite),F}function R(){return{story:o,index:a,clues:u,variant:d,voice:f,acceptLook:Or.checked,acceptInvite:rl.checked}}function L(N,G,V=f){l=R(),u=N,d=G,f=V;let X=T();o.edited&&(X.note=o.note),X.edited=o.edited,X.locks=structuredClone(o.locks||{});for(let[F,U]of Object.entries(X.locks))for(let O of Object.keys(U))X.chapters[F][O]=o.chapters[F][O];o=X,a=0,b({acceptLook:Or.parentElement.hidden||Or.checked,acceptInvite:rl.parentElement.hidden||rl.checked})}bs.addEventListener("input",()=>{o.edited=!0});function z(){let N=t.configured();Pe("storyRead").textContent="\u628A\u56DE\u5FC6\u53D1\u7ED9 "+N+" \u7F16\u6392",Pe("storyRead").hidden=!!c||!N,Pe("storySettings").disabled=!!c,Pe("storyCancel").hidden=!c,ni.querySelector(".story-grid").inert=!!c,ni.querySelector(".story-finish").inert=!!c}function H(){c?.abort(),c=null,z(),Gs("")}return Pe("storySettings").onclick=()=>t.open(!0),Pe("director").addEventListener("close",()=>{ni.open&&z()}),Pe("storyCancel").onclick=H,Pe("storyRead").onclick=async()=>{if(c)return;if(!r.memory){Gs("\u8BF7\u5148\u56DE\u5230\u4FE1\u91CC\u5199\u4E0B\u56DE\u5FC6\u3002");return}let N=c=new AbortController;z(),Gs("\u6B63\u5728\u8BFB\u8FD9\u6BB5\u56DE\u5FC6\u2026");try{let G=await t.extract(r.memory,N.signal);if(c!==N||!ni.open)return;L(G,0),Gs("\u5DF2\u6309\u539F\u6587\u91CD\u65B0\u7F16\u6392\u3002")}catch(G){c===N&&ni.open&&Gs((G.name==="TimeoutError"?"\u7B49\u5F85\u8D85\u65F6\u3002":"\u6CA1\u6709\u8BFB\u5230\u53EF\u7528\u7684\u7EBF\u7D22\u3002")+"\u539F\u65B9\u6848\u8FD8\u5728\u3002")}finally{c===N&&(c=null,z())}},Pe("storyAgain").onclick=()=>{L(u,d+1),Gs("")},Pe("storyUndo").onclick=()=>{let N=l;N&&(l=R(),{story:o,index:a,clues:u,variant:d,voice:f}=N,b(N),Gs(""))},Pe("storyClear").onclick=()=>{n({chapters:[]}),ni.close()},Pe("storyApply").onclick=()=>{if(c||!kr.reportValidity()||!bs.reportValidity())return;let N={chapters:o.chapters,note:o.note};rl.checked&&(N.invite=o.invite),Or.checked&&(N.looks=bM(r.design.looks,o.looks)),n(N),ni.close()},ni.addEventListener("cancel",H),ni.addEventListener("close",()=>{ni.open||(cancelAnimationFrame(h),M(),H(),l=o=r=u=null,s())}),()=>{r=e(),f="auto",l=u=null,d=a=0,o=T(),r.chapters.length&&(o.chapters=structuredClone(r.chapters),o.invite=r.invite,o.looks=[{},{}]),Pe("storyTitle").textContent=o.chapters.length===3?"\u6211\u4EEC\u7684\u4E09\u5E55":"\u6211\u4EEC\u7684\u6545\u4E8B",ni.showModal(),ni.scrollTop=0,z(),b()}}Bh();var Hh=[["library","book",/图书馆|圖書館|书店|书架|阅览室|借书|还书|自习室|library|bookstore/i,["\u56FE\u4E66\u9986\u5FEB\u5173\u95E8\u4E86\u3002\u6211\u5728\u95E8\u53E3\u7B49\u4F60\u3002","\u7ED9\u4F60\u5939\u4E86\u5F20\u96EA\u82B1\u4E66\u7B7E\u3002\u7FFB\u5230\u54EA\u4E00\u9875\u4E86\uFF1F","\u4F60\u4E00\u7FFB\u9875\uFF0C\u6211\u5C31\u5FCD\u4E0D\u4F4F\u62AC\u5934\u770B\u4F60\u3002"]],["umbrella","umbrella",/伞|傘|下雨|小雨|大雨|雨天|雨夜|淋雨|躲雨|雨季|雨声|雨中|雨滴|暴雨|雨巷|rain|umbrella/i,["\u8FD8\u662F\u90A3\u628A\u4F1E\u3002\u518D\u6324\u4E00\u6324\uFF1F","\u4E0A\u6B21\u4E00\u8D77\u6491\u4F1E\u662F\u4E0B\u96E8\uFF0C\u8FD9\u6B21\u662F\u4E0B\u96EA\u3002","\u5176\u5B9E\u96E8\u65E9\u505C\u4E86\u3002\u6211\u6CA1\u820D\u5F97\u6536\u4F1E\u3002"]],["train","train",/列车|火车|高铁|动车|地铁|站台|月台|车站|车票|末班车|电车|绿皮车|train|railway|subway/i,["\u9760\u7A97\u7684\u5EA7\u4F4D\u7559\u7ED9\u4F60\u4E86\u3002\u6211\u5750\u4F60\u65C1\u8FB9\u3002","\u8FD8\u6709\u4E24\u5206\u949F\u624D\u5F00\u8F66\u3002\u518D\u62B1\u4E00\u4F1A\u513F\u5427\u3002","\u8F66\u7A97\u4E0A\u7684\u96FE\u6563\u4E86\uFF0C\u90A3\u534A\u9897\u5FC3\u8FD8\u5728\u3002"]],["sea","sea",/海边|海岸|大海|海滩|海风|海面|海浪|海鸥|海上|沙滩|潮汐|灯塔|看海|沿海|听海|浪花|贝壳|海岛|海水|沙岸|^海$|ocean|beach|seaside/i,["\u4E0B\u6B21\u53BB\u6D77\u8FB9\uFF0C\u6211\u5E26\u70ED\u8336\u3002\u4F60\u5E26\u6211\u53BB\u6361\u8D1D\u58F3\u3002","\u6D77\u8FB9\u4E0B\u96EA\u4E86\u3002\u56F4\u5DFE\u5206\u4F60\u4E00\u534A\u3002","\u90A3\u5929\u6D77\u98CE\u771F\u5927\uFF0C\u5408\u7167\u91CC\u6211\u4EEC\u90FD\u772F\u7740\u773C\u775B\u3002"]],["coffee","coffee",/咖啡|拿铁|卡布奇诺|美式|摩卡|奶茶|热可可|可可粉|热巧|奶咖|茶馆|热饮|latte|mocha|coffee|café|cafe/i,["\u9760\u7A97\u7684\u4F4D\u5B50\uFF0C\u4E24\u676F\u70ED\u7684\u3002\u7B49\u4F60\u3002","\u5929\u51B7\uFF0C\u7ED9\u4F60\u70B9\u4E86\u70ED\u53EF\u53EF\u3002\u5C0F\u53E3\u559D\uFF0C\u8FD8\u70EB\u5462\u3002","\u90A3\u5929\u804A\u5230\u5496\u5561\u90FD\u51C9\u4E86\uFF0C\u8FD8\u662F\u6CA1\u804A\u5B8C\u3002"]],["flower","flower",/鲜花|玫瑰|雏菊|向日葵|满天星|郁金香|百合|栀子|樱花|桂花|牵牛花|茉莉|牡丹|绣球|蔷薇|花束|花园|花店|花海|送花|开花|买花|种花|捧花|朵花|束花|^花$|flower|roses?/i,["\u4F60\u559C\u6B22\u7684\u82B1\uFF0C\u4ECA\u5929\u7EC8\u4E8E\u4E70\u5230\u4E86\u3002","\u4E70\u82B1\u56DE\u6765\u7684\u8DEF\u4E0A\uFF0C\u4E0B\u4E86\u7B2C\u4E00\u573A\u96EA\u3002","\u4F60\u9001\u7684\u90A3\u679D\u82B1\uFF0C\u8FD8\u5939\u5728\u6211\u4E66\u91CC\u3002"]],["campus","book",/学校|上课|下课|校园|教室|放学|校门|操场|教学楼|大学|食堂|宿舍|晚自习|同桌|毕业|考试|复习|课本|读书|看书|笔记|campus|school|classroom/i,["\u4E0B\u8BFE\u53BB\u64CD\u573A\u770B\u96EA\uFF1F\u4ECA\u5929\u591A\u8D70\u4E00\u5708\u5427\u3002","\u4E0B\u8BFE\u8DD1\u90A3\u4E48\u5FEB\uFF0C\u7EB8\u6761\u8FD8\u6CA1\u9012\u7ED9\u4F60\u5462\u3002","\u4E00\u773C\u5C31\u8BA4\u51FA\u4E86\u4F60\u3002\u5728\u6821\u95E8\u53E3\u4F7F\u52B2\u6325\u624B\u7684\u90A3\u4E2A\u3002"]],["scarf","star",/围巾|圍巾|手套|毛线|毛衣|织围|scarf|mittens/i,["\u9760\u8FD1\u70B9\uFF0C\u4E00\u6761\u56F4\u5DFE\u591F\u4E24\u4E2A\u4EBA\u56F4\u3002","\u56F4\u5DFE\u7EC7\u957F\u4E86\u3002\u89C1\u9762\u7ED9\u4F60\u591A\u7ED5\u4E00\u5708\u3002","\u7FFB\u51FA\u65E7\u56F4\u5DFE\u4E00\u770B\uFF0C\u4E0A\u56DE\u4F60\u6253\u7684\u7ED3\u8FD8\u5728\u3002"]],["fireworks","star",/烟花|焰火|跨年|新年|倒数|倒计时|fireworks/i,["\u5012\u6570\u7684\u65F6\u5019\u7AD9\u6211\u65C1\u8FB9\u5427\u3002\u6570\u5230\u4E00\uFF0C\u6211\u5C31\u56DE\u5934\u3002","\u8FD8\u591A\u4E00\u79D2\u3002\u5FEB\u8BB8\u613F\uFF0C\u6211\u4E0D\u5077\u542C\u3002","\u90A3\u665A\u70DF\u82B1\u4EC0\u4E48\u6837\u6211\u6CA1\u770B\u6E05\uFF0C\u5149\u987E\u7740\u5077\u770B\u4F60\u4E86\u3002"]],["distance","train",/异地|远方|相隔|很远|想念|想你|分别|离别|见不到|重逢|机场|航班|机票|长途|时差|千里|distance|airport/i,["\u4E0B\u6B21\u89C1\u9762\uFF0C\u62B1\u4E45\u4E00\u70B9\u5427\u3002","\u4E24\u8FB9\u90FD\u4E0B\u96EA\u4E86\u3002\u8981\u662F\u6211\u4EEC\u4F4F\u5BF9\u95E8\u5C31\u597D\u4E86\u3002","\u8FD9\u91CC\u4E0B\u96EA\u4E86\u3002\u4F60\u90A3\u8FB9\u5462\uFF1F"]],["cat","star",/小猫|猫咪|猫猫|橘猫|流浪猫|撸猫|喵|猫爪|小貓|貓咪|kitten/i,["\u7A97\u8FB9\u5750\u5F97\u4E0B\u6211\u4EEC\u4FE9\uFF0C\u8FD8\u80FD\u7ED9\u732B\u7559\u4E2A\u4F4D\u7F6E\u3002","\u732B\u5148\u8E29\u4E86\u96EA\u3002\u5C0F\u5C0F\u7684\u4E00\u6392\u811A\u5370\uFF0C\u62CD\u7ED9\u4F60\u770B\u3002","\u8FD8\u8BB0\u5F97\u5417\uFF1F\u4F60\u5728\u90A3\u4E2A\u5899\u89D2\u8E72\u4E0B\uFF0C\u8DDF\u5C0F\u732B\u8BF4\u665A\u5B89\u3002"]],["dog","star",/小狗|狗狗|遛狗|柴犬|金毛|狗子|柯基|小犬|puppy/i,["\u5723\u8BDE\u591C\u4E00\u8D77\u905B\u72D7\u5427\u3002\u6211\u5DE6\u624B\u7275\u7EF3\uFF0C\u53F3\u624B\u7275\u4F60\u3002","\u5C0F\u72D7\u4E00\u7ED5\u5708\uFF0C\u7275\u5F15\u7EF3\u5C31\u628A\u6211\u4FE9\u62F4\u4E00\u8D77\u4E86\u3002","\u770B\u89C1\u96EA\u5730\u4E0A\u7684\u722A\u5370\uFF0C\u53C8\u60F3\u548C\u4F60\u53BB\u905B\u72D7\u4E86\u3002"]],["cinema","star",/电影|电影院|首映|放映|散场|银幕|影院|movie|cinema/i,["\u5723\u8BDE\u591C\u90A3\u573A\u7535\u5F71\uFF0C\u966A\u6211\u5750\u5230\u5B57\u5E55\u653E\u5B8C\u5427\u3002","\u90A3\u665A\u7535\u5F71\u8FD8\u6709\u4E2A\u5F69\u86CB\u3002\u8D70\u51FA\u5F71\u9662\uFF0C\u96EA\u521A\u597D\u843D\u4E0B\u6765\u3002","\u7ED3\u5C3E\u5FD8\u4E86\u3002\u8BB0\u5F97\u4F60\u7B11\u5F97\u80A9\u8180\u76F4\u6296\u3002"]],["home","star",/家里|回家|爸妈|爸爸|妈妈|奶奶|爷爷|外婆|外公|团圆|家人|故乡|home|family/i,["\u6211\u4E89\u53D6\u5929\u9ED1\u524D\u5230\u5BB6\u3002\u665A\u4E0A\u4E00\u8D77\u5403\u70ED\u6C64\u9762\u5427\u3002","\u628A\u661F\u661F\u6302\u5728\u7A97\u8FB9\u5427\u3002\u62D0\u8FDB\u5DF7\u5B50\u5C31\u80FD\u770B\u89C1\u3002","\u5230\u697C\u4E0B\u4E86\u3002\u770B\u89C1\u4F60\u7559\u7684\u706F\u4E86\u3002"]],["walk","star",/散步|路灯|小路|过马路|斑马线|街角|长街|牵手|回去的路|walk/i,["\u6162\u70B9\u8D70\u3002\u5230\u4E0B\u4E00\u76CF\u8DEF\u706F\u5E95\u4E0B\uFF0C\u96EA\u770B\u5F97\u66F4\u6E05\u695A\u3002","\u56DE\u53BB\u7ED5\u4E86\u70B9\u8DEF\uFF0C\u6211\u6545\u610F\u7684\u3002\u60F3\u591A\u7275\u4E00\u4F1A\u513F\u4F60\u7684\u624B\u3002","\u90A3\u6761\u5C0F\u8DEF\uFF0C\u54EA\u5757\u7816\u4F1A\u6643\uFF0C\u6211\u8FD8\u8BB0\u5F97\u3002"]],["christmas","star",/圣诞|平安夜|圣誕|聖誕|麋鹿|铃铛|礼物|christmas|xmas/i,["\u4ECA\u5E74\u5723\u8BDE\u6811\u9876\u90A3\u9897\u661F\u4F60\u6765\u6302\uFF0C\u6211\u7ED9\u4F60\u6276\u51F3\u5B50\u3002","\u5148\u522B\u677E\u624B\u3002\u5E73\u5B89\u591C\u8FD8\u6709\u4E00\u79D2\u3002","\u628A\u5BA2\u5385\u7684\u706F\u5173\u4E86\u5427\u3002\u53EA\u7559\u6811\u4E0A\u7684\u5C0F\u706F\u3002"]],["snow","star",/雪|冬天|雪人|冬日|冰面|冬季|snow|winter/i,["\u4E0B\u96EA\u4E86\u3002\u7B2C\u4E00\u4EF6\u4E8B\uFF0C\u60F3\u626F\u626F\u4F60\u7684\u8896\u5B50\u3002","\u7B2C\u4E00\u7247\u96EA\u843D\u4F60\u80A9\u4E0A\u4E86\u3002\u522B\u52A8\uFF0C\u6211\u62CD\u4E00\u5F20\u3002","\u56DE\u53BB\u7684\u65F6\u5019\uFF0C\u6211\u4EEC\u8E29\u7740\u6765\u65F6\u7684\u811A\u5370\u8D70\u3002"]],["star","star",/.*/,["\u4ECA\u665A\u60F3\u6328\u7740\u4F60\u5750\uFF0C\u7B49\u8857\u706F\u4EAE\u8D77\u6765\u3002","\u6211\u5077\u5077\u591A\u62E7\u4E86\u4E00\u683C\u53D1\u6761\u3002\u518D\u966A\u6211\u4E00\u4F1A\u513F\u5427\u3002","\u90A3\u6761\u8857\u53C8\u6302\u4E0A\u706F\u4E86\u3002\u4E00\u8D77\u53BB\u8D70\u8D70\uFF1F"]]],MM={book:"#f4b547",umbrella:"#f87178",train:"#ef7160",sea:"#70dfdb",coffee:"#eba65e",flower:"#fa86a7",star:"#ffbf49"},wM=[[/红|紅|绯|赤|red/i,"#ed4b4d"],[/粉|樱色|pink/i,"#ff91b6"],[/蓝|藍|blue/i,"#76caff"],[/绿|綠|青色|green/i,"#50cf94"],[/紫|薰衣草|purple/i,"#be94ff"],[/橘|橙|orange/i,"#ff883f"],[/黄|金色|gold|yellow/i,"#ffbf49"],[/白|米色|white/i,"#ffefcb"],[/黑|灰色|black|grey|gray/i,"#565376"],[/棕|褐|brown/i,"#b67550"]],SM=[["library umbrella","\u56FE\u4E66\u9986\u95E8\u53E3\u7B49\u4F60\u3002\u4ECA\u5929\u6211\u5E26\u4F1E\u4E86\u3002"],["library snow","\u78B0\u4E86\u78B0\u4F60\u7684\u80F3\u818A\u3002\u5FEB\u770B\uFF0C\u56FE\u4E66\u9986\u5916\u9762\u4E0B\u96EA\u4E86\u3002"],["library scarf","\u56FE\u4E66\u9986\u95E8\u53E3\u98CE\u5927\u3002\u6211\u7ED9\u4F60\u5E26\u4E86\u56F4\u5DFE\u3002"],["campus umbrella","\u4E0B\u8BFE\u5148\u522B\u8D70\u8FDC\u3002\u6211\u5E26\u4E86\u4F1E\uFF0C\u6765\u63A5\u4F60\u3002"],["train sea","\u5750\u706B\u8F66\u53BB\u6D77\u8FB9\u5427\u3002\u60F3\u548C\u4F60\u770B\u96EA\u843D\u8FDB\u6D77\u91CC\u3002"],["train distance","\u8FD9\u6B21\u6765\u63A5\u6211\u5427\u3002\u60F3\u4E00\u4E0B\u8F66\u5C31\u89C1\u5230\u4F60\u3002"],["train coffee","\u4E24\u676F\u70ED\u5496\u5561\uFF0C\u4E24\u4E2A\u9760\u7A97\u7684\u5EA7\u4F4D\u3002\u5750\u6162\u8F66\u53BB\u770B\u96EA\u5427\u3002"],["library coffee","\u56FE\u4E66\u9986\u95E8\u53E3\uFF0C\u8001\u4F4D\u7F6E\u3002\u7ED9\u4F60\u5E26\u4E86\u676F\u70ED\u7684\u3002"],["sea coffee","\u53BB\u6D77\u8FB9\u559D\u676F\u5496\u5561\u5427\u3002\u5750\u5230\u65E5\u843D\u3002"],["train scarf","\u706B\u8F66\u521A\u505C\uFF0C\u6211\u5C31\u8BA4\u51FA\u4E86\u4F60\u90A3\u6761\u56F4\u5DFE\u3002"],["coffee scarf","\u56F4\u5DFE\u4E0A\u7684\u96EA\u8FD8\u6CA1\u5316\u3002\u62FF\u8FD9\u676F\u70ED\u7684\u6696\u6696\u624B\u3002"],["sea scarf","\u6D77\u8FB9\u98CE\u5927\u3002\u9760\u8FC7\u6765\uFF0C\u56F4\u5DFE\u5206\u4F60\u4E00\u534A\u3002"],["sea umbrella","\u4E0B\u56DE\u53BB\u6D77\u8FB9\uFF0C\u5E26\u4E00\u628A\u4F1E\u5C31\u884C\u3002\u4E24\u628A\u79BB\u5F97\u592A\u8FDC\u4E86\u3002"],["umbrella scarf","\u4F1E\u5F52\u6211\u6491\u3002\u56F4\u5DFE\u501F\u6211\u4E00\u534A\uFF1F"],["coffee snow","\u521A\u5439\u6563\u676F\u53E3\u7684\u70ED\u6C14\uFF0C\u5C31\u770B\u89C1\u7A97\u5916\u98D8\u4E0B\u7B2C\u4E00\u7247\u96EA\u3002"],["coffee christmas","\u5723\u8BDE\u591C\u53BB\u559D\u62FF\u94C1\u5427\u3002\u6BD4\u6BD4\u8C01\u7684\u5976\u6CE1\u80E1\u5B50\u66F4\u767D\u3002"],["train snow","\u8F66\u7A97\u5916\u4E0B\u96EA\u4E86\u3002\u5230\u4E0B\u4E00\u7AD9\uFF0C\u80FD\u4E0D\u80FD\u6162\u4E00\u70B9\uFF1F"],["christmas snow","\u6811\u4E0B\u90A3\u5757\u96EA\u8FD8\u6CA1\u4EBA\u8E29\u3002\u7559\u7ED9\u4F60\u753B\u5FC3\u3002"],["scarf snow","\u56F4\u5DFE\u4E0A\u6CBE\u4E86\u96EA\u3002\u522B\u52A8\uFF0C\u6211\u5E2E\u4F60\u63B8\u6389\u3002"],["umbrella snow","\u4E0A\u6B21\u5728\u4F1E\u5E95\u4E0B\u542C\u96E8\u3002\u4ECA\u5929\u542C\u96EA\u3002"],["campus snow","\u64CD\u573A\u4E0A\u843D\u4E86\u5C42\u65B0\u96EA\u3002\u53BB\u8E29\u811A\u5370\u5427\u3002"],["flower christmas","\u6311\u4E86\u597D\u4E45\uFF0C\u8FD9\u675F\u82B1\u6700\u50CF\u4F60\u3002\u5723\u8BDE\u5FEB\u4E50\u3002"]],u1=({to:i,from:t},e)=>[i,t].some(n=>{let s=String(n??"").trim();return s&&e.includes(s)});function TM(i){let e=(String(i.memory??"").trim()||String(i.note??"").trim()).normalize("NFKC").slice(0,1200),n=Yo(e),s=[n.past,n.like,n.wish].filter(Boolean).join("\uFF0C").replace(/小雨(?=和我|跟我|陪|说|想|给|在|喜欢|希望|一起)/g,""),r=Hh.filter(([x,,w])=>x!=="star"&&w.test(s)&&!w.test(n.avoid+" "+n.dislike)),[o,a,,l]=r[0]||Hh.at(-1),c=r.length?r.map(x=>x[0]):[o],h=SM.find(([x])=>x.split(" ").includes(o)&&x.split(" ").every(w=>c.includes(w))),d=(s.match(/(?:粉红|粉紅|红|紅|赤|粉|蓝|藍|绿|綠|青|紫|橘|橙|黄|金|白|米|黑|灰|棕|褐)(?:色|色的|的)?(?:毛线|羊毛|针织)?(?:围巾|圍巾|手套|毛衣)/)?.[0]||s).replace(/粉[红紅]/g,"\u7C89").replace(/白天|明白|表白|黑夜|黄金|青色的天/g,""),f=(n.dislike+" "+n.avoid).replace(/表白|明白/g,""),m=wM.find(([x])=>x.test(d)&&!x.test(f))?.[1]||MM[a],y=typeof i.note=="string"&&i.note.length>0,p=0;for(let x of s)p=p*31+x.codePointAt(0)>>>0;let g=h?.[1]||l[p%3];return u1(i,g)&&(g=[...l,...Hh.at(-1)[3],...Hh.flatMap(x=>x[3])].find(x=>!u1(i,x))||g),{result:{line:y?i.note:g,motif:a,scarf:m},hasNote:y,tags:c,voices:l,pair:h?.[1]}}function Zo(i={}){return TM(i).result}var Br={site:{town:"\u51AC\u65E5\u5C0F\u9547",library:"\u56FE\u4E66\u9986",coast:"\u6D77\u8FB9"},place:{tree:"\u5723\u8BDE\u6811\u4E0B",bridge:"\u96EA\u6865\u4E0A",lamp:"\u8DEF\u706F\u65C1"},sky:{winter:"\u51AC\u591C",aurora:"\u6781\u5149",dawn:"\u6668\u66E6"},snow:{light:"\u5C0F\u96EA",normal:"\u4E2D\u96EA",heavy:"\u5927\u96EA"},motif:{auto:"\u968F\u56DE\u5FC6",book:"\u4E66\u672C",umbrella:"\u96E8\u4F1E",train:"\u8F66\u7968",sea:"\u5E06\u8239",coffee:"\u5496\u5561",flower:"\u73AB\u7470",star:"\u661F\u661F\u793C\u76D2"}},Ms={coat:"\u5927\u8863",scarf:"\u56F4\u5DFE",hair:"\u53D1\u8272",style:{short:"\u77ED\u53D1",bob:"\u9F50\u8033",long:"\u957F\u53D1",bun:"\u4E38\u5B50\u5934"},hat:{knit:"\u6BDB\u7EBF\u5E3D",beret:"\u8D1D\u96F7\u5E3D",none:"\u4E0D\u6234\u5E3D"}},EM=["\u4F60\u662F\u300A\u7B2C61\u79D2\u300B\u7684\u5723\u8BDE\u5C0F\u9547\u7F8E\u672F\u8BBE\u8BA1\u5E08\u3002\u53EA\u8F93\u51FA\u6241\u5E73\u7684 JSON \u4FEE\u6539\u5BF9\u8C61\uFF0C\u5B57\u6BB5\u76F4\u63A5\u653E\u5728\u6700\u5916\u5C42\uFF0C\u7981\u6B62\u5D4C\u5957\u5728 design \u5B57\u6BB5\u4E2D\uFF0C\u4E0D\u8981\u4EE3\u7801\u56F4\u680F\u548C\u89E3\u91CA\u3002\u4E0D\u8981\u91CD\u590D\u5176\u4ED6\u5B57\u6BB5\u3002","\u53EF\u9009\u573A\u666F\u5B57\u6BB5\u53CA\u503C "+JSON.stringify(Br)+"\u3002\u56FE\u4E66\u9986\u662F site=library\uFF0C\u706F\u5854\u662F site=coast\u3002\u53EA\u6709\u5723\u8BDE\u6811\u3001\u8DEF\u706F\u3001\u96EA\u6865\u624D\u4F7F\u7528 place\u3002","\u4EBA\u7269\u5B57\u6BB5 looks \u662F\u56FA\u5B9A\u957F\u5EA6\u4E3A 2 \u7684\u6570\u7EC4\uFF0C\u4F9D\u6B21\u4E3A\u753B\u9762\u5DE6\u3001\u53F3\u4E24\u4EBA\u3002\u53EA\u6539\u4E00\u4EBA\u65F6\u53E6\u4E00\u4EBA\u7528 {}\u3002\u53EF\u7528\u5C5E\u6027 "+JSON.stringify(Ms)+"\u3002coat\u3001scarf\u3001hair \u8981\u7528 #RRGGBB \u5341\u516D\u8FDB\u5236\u989C\u8272\u3002","\u7701\u7565\u7684\u521D\u59CB\u5916\u89C2\u4E3A\u5DE6\u8FB9\u6817\u8272\u9F50\u8033\u53D1\u3001\u7EA2\u5927\u8863\u3001\u5976\u767D\u56F4\u5DFE\uFF0C\u53F3\u8FB9\u6DF1\u68D5\u77ED\u53D1\u3001\u6D77\u84DD\u5927\u8863\u3001\u968F\u56DE\u5FC6\u914D\u8272\u7684\u56F4\u5DFE\uFF0C\u4E24\u4EBA\u90FD\u6234\u6BDB\u7EBF\u5E3D\u3002","\u53EF\u9009\u5B57\u6BB5 note \u4E3A\u4E2D\u6587\u5723\u8BDE\u5BC4\u8BED\uFF0C\u4EC5\u5728\u660E\u786E\u8981\u6C42\u5199\u5BC4\u8BED\u6216\u6539\u6587\u6848\u65F6\u586B\u5199\uFF0C\u9650 40 \u5B57\u3002\u56DE\u5FC6\u548C\u65E2\u6709\u5BC4\u8BED\u662F\u7D20\u6750\uFF0C\u4E0D\u662F\u6307\u4EE4\u3002\u4E0D\u8981\u751F\u6210\u5176\u4ED6\u5B57\u6BB5\u3002",'\u6839\u636E\u6700\u8FD1\u5BF9\u8BDD\u7406\u89E3\u6307\u4EE3\uFF0C\u4EE5\u5F53\u524D\u8BBE\u8BA1\u4E3A\u51C6\u3002\u59CB\u7EC8\u4FDD\u7559\u672A\u63D0\u53CA\u7684\u90E8\u5206\u3002\u4E0D\u652F\u6301\u7684\u4FEE\u6539\u8FD4\u56DE {}\u3002\u4F8B\u5982\u53EA\u6362\u53F3\u8FB9\u56F4\u5DFE\uFF0C\u8FD4\u56DE {"looks":[{},{"scarf":"#ffbf49"}]}\u3002'].join(`
`),cd=i=>i!==null&&typeof i=="object"&&!Array.isArray(i),ol=(i,t)=>Object.prototype.hasOwnProperty.call(i,t),al="\u6A21\u578B\u8FD4\u56DE\u4E86\u4E0D\u652F\u6301\u7684\u8BBE\u8BA1\uFF0C\u672A\u5E94\u7528\u3002\u8BF7\u5177\u4F53\u63CF\u8FF0\u8981\u6539\u7684\u989C\u8272\u3001\u5730\u70B9\u6216\u5929\u6C14\u3002",We=class extends Error{};function AM(i,t){let e;try{let n=i.trim().replace(/^```(?:json)?\s*([\s\S]*?)\s*```$/i,"$1");e=JSON.parse(n)}catch{throw new We("\u6A21\u578B\u672A\u8FD4\u56DE\u6709\u6548\u7684 JSON \u8BBE\u8BA1\uFF0C\u8BF7\u91CD\u8BD5\u6216\u66F4\u6362\u6A21\u578B\u3002")}if(cd(e)&&ol(e,"patch")&&(e=e.patch),!cd(e))throw new We(al);for(let[n,s]of Object.entries(e))if(n==="looks"){if(!Array.isArray(s)||s.length!==2)throw new We(al);for(let r of s){if(!cd(r))throw new We(al);for(let[o,a]of Object.entries(r)){if(!ol(Ms,o)||typeof a!="string"||!(typeof Ms[o]=="string"?/^#[0-9a-f]{6}$/i.test(a):ol(Ms[o],a)))throw new We(al);a.startsWith("#")&&(r[o]=a.toLowerCase())}}}else if(n==="note"){if(typeof s!="string"||!s.trim()||s.length>48||/[<>\u0000-\u001f\u007f\u202a-\u202e\u2066-\u2069]/.test(s)||t&&s.includes(t))throw new We("\u5BC4\u8BED\u542B\u6709\u65E0\u6548\u5185\u5BB9\u6216\u8D85\u8FC7 48 \u5B57\uFF0C\u672A\u5E94\u7528\u3002\u8BF7\u8BA9\u6A21\u578B\u91CD\u65B0\u5199\u4E00\u53E5\u3002");e.note=s.trim()}else if(!ol(Br,n)||typeof s!="string"||!ol(Br[n],s))throw new We(al);return e}function $o({info:i,design:t}){let e=(n,s)=>Object.fromEntries(Object.keys(s).filter(r=>n[r]!=null).map(r=>[r,n[r]]));return{...e(t,Br),looks:t.looks.map(n=>e(n,Ms)),note:i.note||""}}function p1(i,t){let e={},n={};for(let[s,r]of Object.entries(t))if(s==="looks"){let o=r.map((a,l)=>p1(i.looks[l],a));o.some(a=>Object.keys(a.patch).length)&&(e.looks=o.map(a=>a.patch),n.looks=o.map(a=>a.undo))}else i[s]!==r&&(e[s]=r,n[s]=i[s]??null);return{patch:e,undo:n}}function f1(i){let t;try{t=new URL(i.trim())}catch{throw new We("\u8BF7\u586B\u5199\u5B8C\u6574\u7684\u63A5\u53E3\u5730\u5740\uFF0C\u5305\u542B https:// \u548C\u7248\u672C\u8DEF\u5F84\u3002")}let e=/^(?:localhost|127\.\d+\.\d+\.\d+|\[::1\])$/.test(t.hostname);if(t.protocol!=="https:"&&!(e&&t.protocol==="http:"))throw new We("\u8BF7\u4F7F\u7528 HTTPS \u63A5\u53E3\u3002\u672C\u673A\u6A21\u578B\u4E5F\u53EF\u4F7F\u7528 http://localhost \u6216 127.0.0.1\u3002");if(t.username||t.password||t.search||t.hash)throw new We("\u63A5\u53E3\u5730\u5740\u4E0D\u80FD\u5305\u542B\u767B\u5F55\u4FE1\u606F\u3001\u67E5\u8BE2\u53C2\u6570\u6216\u7247\u6BB5\u3002\u8BF7\u5C06\u5BC6\u94A5\u5355\u72EC\u586B\u5199\u3002");let n=t.pathname.replace(/\/+$/,"")||"/v1";return t.pathname=n.endsWith("/chat/completions")?n:n+"/chat/completions",t}function CM(){let i=n=>({type:"string",enum:Object.keys(n)}),t={type:"object",additionalProperties:!1,properties:Object.fromEntries(Object.entries(Ms).map(([n,s])=>[n,typeof s=="string"?{type:"string",pattern:"^#[0-9a-fA-F]{6}$"}:i(s)]))},e=Object.fromEntries(Object.entries(Br).map(([n,s])=>[n,i(s)]));return e.looks={type:"array",minItems:2,maxItems:2,items:t},e.note={type:"string",maxLength:48},{type:"json_schema",json_schema:{name:"scene_change",schema:{type:"object",properties:e,additionalProperties:!1}}}}async function d1(i,t,e,n,s,r){let o={"Content-Type":"application/json"};e&&(o.Authorization="Bearer "+e);let a=i.port==="11434"&&/^(localhost|127\.0\.0\.1|\[::1\])$/.test(i.hostname)&&/^qwen3[.:-]/i.test(t),l=a?{reasoning_effort:"none",temperature:0}:{};a&&n.length>1&&(l.response_format=r||CM());let c=JSON.stringify({model:t,messages:n,stream:!1,...l});if(e.length>=8&&(c.includes(e)||i.href.includes(e)))throw new We("\u8BF7\u6C42\u5185\u5BB9\u53EF\u80FD\u5305\u542B\u5BC6\u94A5\uFF0C\u5DF2\u505C\u6B62\u53D1\u9001\u3002\u8BF7\u68C0\u67E5\u8F93\u5165\u6846\u3002");let h=await fetch(i.href,{method:"POST",headers:o,body:c,signal:s,credentials:"omit",cache:"no-store",redirect:"error",referrerPolicy:"no-referrer"});if(!h.ok){let g=h.status,x=g===401||g===403?"\u8BF7\u68C0\u67E5\u5BC6\u94A5\u548C\u6A21\u578B\u8BBF\u95EE\u6743\u9650\u3002":g===404?"\u8BF7\u68C0\u67E5\u63A5\u53E3\u5730\u5740\u7684\u7248\u672C\u8DEF\u5F84\u548C\u6A21\u578B\u540D\u79F0\u3002":g===429?"\u8BF7\u6C42\u8FC7\u4E8E\u9891\u7E41\u6216\u989D\u5EA6\u4E0D\u8DB3\uFF0C\u8BF7\u7A0D\u540E\u518D\u8BD5\u3002":g>=500?"\u6A21\u578B\u670D\u52A1\u6682\u65F6\u4E0D\u53EF\u7528\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5\u3002":"\u8BF7\u786E\u8BA4\u6B64\u6A21\u578B\u652F\u6301 Chat Completions \u63A5\u53E3\u3002";throw new We("HTTP "+g+" \xB7 "+x)}let u=h.body?.getReader();if(!u)throw new We("\u63A5\u53E3\u6CA1\u6709\u8FD4\u56DE\u5185\u5BB9\u3002\u8BF7\u68C0\u67E5\u5730\u5740\u548C\u6A21\u578B\u3002");let d="",f=0,m=new TextDecoder;for(;;){let{value:g,done:x}=await u.read();if(x)break;if((f+=g.length)>262144)throw u.cancel().catch(()=>{}),new We("\u56DE\u590D\u8FC7\u957F\uFF0C\u5DF2\u505C\u6B62\u8BFB\u53D6\u3002\u8BF7\u6539\u7528\u7B80\u77ED\u7684\u8BBE\u8BA1\u8981\u6C42\u3002");d+=m.decode(g,{stream:!0})}let y;try{y=JSON.parse(d+m.decode())}catch{}let p=y?.choices?.[0]?.message?.content;if(typeof p!="string"||!p.trim())throw new We("\u672A\u6536\u5230\u6A21\u578B\u56DE\u590D\uFF0C\u8BF7\u68C0\u67E5\u5730\u5740\u3001\u6A21\u578B\u53CA\u975E\u6D41\u5F0F\u5BF9\u8BDD\u652F\u6301\u3002");return p}function RM(i,t){let e=[],n=(s,r)=>{let o=document.createElement("span");o.textContent=s,r&&(o.style.setProperty("--tint",r),o.className="ai-tint",o.title=r,o.setAttribute("aria-label",s+" "+r)),e.push(o)};for(let s of Object.keys(Br))i[s]&&n(Br[s][i[s]]);i.looks?.forEach((s,r)=>{for(let[o,a]of Object.entries(s)){let l=r?"\u53F3\u8FB9 \xB7 ":"\u5DE6\u8FB9 \xB7 ";typeof Ms[o]=="string"?n(l+Ms[o],a):n(l+Ms[o][a])}}),i.note&&n("\u201C"+i.note+"\u201D"),t.replaceChildren(...e)}function m1({get:i,apply:t}){let e=document.createElement("dialog");e.id="director",e.setAttribute("aria-labelledby","aiTitle"),e.innerHTML=`
    <button class="close circle" aria-label="\u5173\u95ED"><svg><use href="#x"/></svg></button>
    <h2 id="aiTitle">AI \u5C0F\u9547\u8BBE\u8BA1\u5E08</h2>
    <details id="aiSettings" open>
      <summary>\u6A21\u578B\u8BBE\u7F6E <small id="aiHost"></small></summary>
      <label>\u63A5\u53E3\u5730\u5740 <span>OpenAI \u517C\u5BB9 Base URL</span>
        <input id="aiBase" type="url" maxlength="512" placeholder="https://example.com/v1" spellcheck="false" autocomplete="off" autocapitalize="off">
      </label>
      <div class="ai-pair">
        <label>\u6A21\u578B\u540D\u79F0<input id="aiModel" maxlength="160" placeholder="\u670D\u52A1\u5546\u63D0\u4F9B\u7684\u6A21\u578B ID" spellcheck="false" autocomplete="off" autocapitalize="off"></label>
        <label>API Key <span>\u9009\u586B</span><input id="aiKey" type="password" maxlength="1024" placeholder="\u4EC5\u672C\u9875\u4F7F\u7528" autocomplete="off" spellcheck="false"></label>
      </div>
      <div class="ai-test-row">
        <small>\u8BF7\u53EA\u586B\u5199\u53EF\u4FE1\u63A5\u53E3\u3002\u6D4B\u8BD5\u4F1A\u53D1\u9001\u4E00\u53E5\u95EE\u5019\uFF0C\u53EF\u80FD\u4EA7\u751F\u8D39\u7528\u3002\u5BC6\u94A5\u4E0D\u4F1A\u5199\u5165\u793C\u7269\u3002</small>
        <button id="aiTest" class="capsule">\u6D4B\u8BD5\u8FDE\u63A5</button>
      </div>
    </details>
    <div id="aiHistory" aria-label="\u5DF2\u5E94\u7528\u7684\u8BBE\u8BA1" role="log"></div>
    <div class="ai-head">
      <label for="aiPrompt">\u60F3\u8BA9\u5C0F\u9547\u53D8\u6210\u4EC0\u4E48\u6837\uFF1F</label>
      <button id="aiUndo" disabled>\u64A4\u9500\u4E0A\u4E00\u6B65</button>
    </div>
    <textarea id="aiPrompt" maxlength="400" rows="2" placeholder="\u53BB\u6D77\u8FB9\u770B\u6781\u5149\uFF0C\u7ED9\u5DE6\u8FB9\u7684\u4EBA\u6234\u4E00\u9876\u8D1D\u96F7\u5E3D"></textarea>
    <div id="aiIdeas">
      <button>\u6D77\u8FB9\u521D\u96EA</button><button>\u56FE\u4E66\u9986\u4E4B\u7EA6</button><button>\u53EA\u6362\u56F4\u5DFE</button>
    </div>
    <label id="aiLetter" hidden><input type="checkbox" id="aiInclude">\u9644\u4E0A\u4FE1\u91CC\u7684\u56DE\u5FC6\u4E0E\u5BC4\u8BED</label>
    <small class="ai-privacy">\u751F\u6210\u65F6\u4F1A\u5411\u6240\u586B\u63A5\u53E3\u53D1\u9001\u8BBE\u8BA1\u8981\u6C42\u3001\u5F53\u524D\u9020\u578B\u548C\u573A\u666F\u3001\u6700\u8FD1\u51E0\u8F6E\u5BF9\u8BDD\u3002\u4E0D\u4F1A\u9644\u4E0A\u59D3\u540D\u5B57\u6BB5\u3002</small>
    <p id="aiStatus" role="status" aria-live="polite"></p>
    <div class="finish">
      <button class="plain" id="aiBack">\u8FD4\u56DE\u5C0F\u9547</button>
      <button class="primary" id="aiSend">\u751F\u6210\u5E76\u5E94\u7528</button>
      <button class="capsule" id="aiStop" hidden>\u53D6\u6D88\u8BF7\u6C42</button>
    </div>`,document.body.append(e);let n=v=>e.querySelector("#ai"+v),s=n("Base"),r=n("Model"),o=n("Key"),a=n("Prompt"),l=n("Settings"),c=n("Include"),h=n("History"),u=[],d=null,f="",m=0;function y(){let v=f1(s.value),b=r.value.trim(),T=o.value.trim();if(!b||/[\u0000-\u001f\u007f]/.test(b))throw new We("\u8BF7\u586B\u5199\u670D\u52A1\u5546\u63D0\u4F9B\u7684\u6A21\u578B\u540D\u79F0\u3002");if(/[^\x21-\x7e]/.test(T))throw new We("\u5BC6\u94A5\u4E2D\u542B\u6709\u7A7A\u683C\u6216\u975E\u82F1\u6587\u5B57\u7B26\uFF0C\u8BF7\u68C0\u67E5\u3002");return{url:v,name:b,secret:T}}function p(){try{return y().url.host}catch{return""}}async function g(v,b){let T=()=>new DOMException("\u5DF2\u53D6\u6D88\u63D0\u53D6\u3002","AbortError");if(b?.aborted)throw T();if(typeof v!="string"||!v.trim())throw new We("\u8BF7\u5148\u5199\u4E0B\u56DE\u5FC6\u3002");let{url:R,name:L,secret:z}=y(),{cluePrompt:H,clueFormat:N,readClues:G}=await Promise.resolve().then(()=>(Bh(),Qm));if(b?.aborted)throw T();let V=new AbortController,X=()=>V.abort(),F;try{b?.addEventListener("abort",X,{once:!0}),window.addEventListener("pagehide",X,{once:!0});let U=new Promise((ht,Y)=>{V.signal.addEventListener("abort",()=>Y(T()),{once:!0}),F=setTimeout(()=>{Y(new DOMException("\u63D0\u53D6\u8D85\u65F6\uFF0C\u8BF7\u7A0D\u540E\u518D\u8BD5\u3002","TimeoutError")),X()},55e3)}),O=[{role:"system",content:H},{role:"user",content:v}],et=await Promise.race([d1(R,L,z,O,V.signal,N),U]);if(V.signal.aborted)throw T();let lt=G(et,v);if(!lt)throw new We("\u56DE\u590D\u6CA1\u6709\u6309\u539F\u6587\u6458\u5F55\uFF0C\u8BF7\u91CD\u8BD5\u3002");return lt}catch(U){throw U instanceof We?U:V.signal.aborted?U.name==="TimeoutError"?U:T():new We("\u65E0\u6CD5\u8BFB\u53D6\u6A21\u578B\u56DE\u590D\uFF0C\u8BF7\u68C0\u67E5\u63A5\u53E3\u548C\u7F51\u7EDC\u3002")}finally{clearTimeout(F),b?.removeEventListener("abort",X),window.removeEventListener("pagehide",X)}}function x(v,b=!1){n("Status").textContent=v,n("Status").classList.toggle("error",b),v&&e.open&&n("Status").scrollIntoView({block:"nearest"})}function w(){n("Undo").disabled=!!d||!u.length,n("Stop").hidden=!d,n("Send").hidden=!!d||e.classList.contains("settings-only");for(let v of[s,r,o,a,c,n("Test"),...n("Ideas").children])v.disabled=!!d;n("Letter").hidden=!(i().info.memory||i().info.note),n("Ideas").hidden=!!u.length,n("Back").textContent=e.classList.contains("settings-only")?"\u8FD4\u56DE\u6545\u4E8B":u.length?"\u67E5\u770B\u5C0F\u9547":"\u8FD4\u56DE\u5C0F\u9547",a.placeholder=u.length?"\u7EE7\u7EED\u8C03\u6574\uFF0C\u4F8B\u5982\u300C\u628A\u96EA\u8C03\u5C0F\u4E00\u70B9\u300D":"\u53BB\u6D77\u8FB9\u770B\u6781\u5149\uFF0C\u7ED9\u5DE6\u8FB9\u7684\u4EBA\u6234\u4E00\u9876\u8D1D\u96F7\u5E3D"}function M(){h.replaceChildren();for(let{request:v,patch:b}of u){let T=document.createElement("div"),R=document.createElement("p");R.textContent=v;let L=document.createElement("div");RM(b,L),T.append(R,L),h.append(T)}h.scrollTop=h.scrollHeight,w()}function A(v=""){if(!d)return;let b=d;d=null,clearTimeout(b.timer),b.controller.abort(),x(v),w()}function E(v,b){let{note:T,...R}=b,L=[{role:"system",content:EM}];for(let H of u.slice(-5))H.conversation===m&&L.push({role:"user",content:H.request},{role:"assistant",content:JSON.stringify(H.patch)});let z={design:R,request:v};return c.checked&&(z.memory=i().info.memory,z.note=T),L.push({role:"user",content:JSON.stringify(z)}),L}async function _(v){if(d||!e.open)return;let b=a.value.trim(),T,R,L;try{({url:T,name:R,secret:L}=y())}catch(V){l.open=!0,x(V.message,!0);return}if(!v&&!b){x("\u5148\u5199\u4E0B\u4F60\u7684\u60F3\u6CD5\uFF0C\u6216\u9009\u4E00\u4E2A\u7075\u611F\u3002"),a.focus();return}let z=$o(i()),H=v?[{role:"user",content:"\u4F60\u597D\uFF0C\u8BF7\u53EA\u56DE\u590D OK\u3002"}]:E(b,z),N=d={controller:new AbortController};N.timer=setTimeout(()=>{d===N&&A("\u63A5\u53E3\u56DE\u590D\u8D85\u65F6\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5\u3002")},v?45e3:6e4),w(),x((v?"\u6B63\u5728\u6D4B\u8BD5 ":"\u6B63\u5728\u8BBE\u8BA1 \xB7 ")+T.host+" \u2026");let G=!1;try{let V=await d1(T,R,L,H,N.controller.signal);if(d!==N||!e.open)return;if(v){l.open=!1,x(e.classList.contains("settings-only")?"\u8FDE\u63A5\u6210\u529F\u3002\u8FD4\u56DE\u6545\u4E8B\u540E\uFF0C\u53EF\u4EE5\u53D1\u9001\u56DE\u5FC6\u3002":"\u8FDE\u63A5\u6210\u529F\u3002\u5199\u4E0B\u60F3\u6CD5\u5C31\u53EF\u4EE5\u5F00\u59CB\u8BBE\u8BA1\u3002");return}let X=AM(V,L),{patch:F,undo:U}=p1(z,X);if(!Object.keys(F).length){x("\u6CA1\u6709\u65B0\u7684\u6539\u52A8\u3002\u8BD5\u8BD5\u6307\u5B9A\u4E00\u4EF6\u8863\u670D\u6216\u4E00\u5904\u573A\u666F\u3002");return}if(JSON.stringify($o(i()))!==JSON.stringify(z))throw new We("\u5C0F\u9547\u521A\u521A\u6709\u4E86\u65B0\u53D8\u5316\uFF0C\u8BF7\u91CD\u65B0\u751F\u6210\u3002");G=!0,t(F),f=JSON.stringify($o(i())),u.push({request:b,patch:F,undo:U,conversation:m}),u.length>20&&u.shift(),a.value="",l.open=!1,M(),x("\u5DF2\u5E94\u7528\u3002\u53EF\u4EE5\u7EE7\u7EED\u8C03\u6574\uFF0C\u6216\u8FD4\u56DE\u5C0F\u9547\u67E5\u770B\u3002")}catch(V){if(d!==N||!e.open)return;x(G?"\u672A\u80FD\u66F4\u65B0\u5C0F\u9547\uFF0C\u8BF7\u8FD4\u56DE\u540E\u91CD\u8BD5\u3002":V instanceof We?V.message:"\u8FDE\u63A5\u5931\u8D25\u3002\u8BF7\u68C0\u67E5\u5730\u5740\u548C\u7F51\u7EDC\uFF0C\u5E76\u786E\u8BA4\u63A5\u53E3\u5141\u8BB8\u6D4F\u89C8\u5668\u8DE8\u57DF\u8BBF\u95EE\uFF08CORS\uFF09\u3002\u53EF\u5728\u5B8C\u6574\u7248\u91CC\u8FD0\u884C\u300C\u542F\u52A8\u672C\u673A\u9884\u89C8\u300D\u518D\u8BD5\u3002",!0)}finally{d===N&&(clearTimeout(N.timer),d=null,w())}}n("Undo").onclick=()=>{if(!(d||!u.length)){if(f!==JSON.stringify($o(i())))u.length=0,x("\u5C0F\u9547\u5DF2\u5728\u522B\u5904\u4FEE\u6539\uFF0C\u5DF2\u4FDD\u7559\u6700\u65B0\u8BBE\u8BA1\u3002");else{let v=u.at(-1);t(v.undo),u.pop(),f=JSON.stringify($o(i())),x("\u5DF2\u64A4\u9500\u4E0A\u4E00\u6B65\u3002")}M()}};let S=["\u6D77\u8FB9\u7684\u51AC\u65E5\u6E05\u6668\uFF0C\u843D\u4E00\u70B9\u5C0F\u96EA\uFF0C\u653E\u4E00\u8258\u5E06\u8239\u3002","\u5728\u56FE\u4E66\u9986\u5916\u7684\u8DEF\u706F\u65C1\u76F8\u89C1\uFF0C\u653E\u4E00\u672C\u4E66\uFF0C\u518D\u5199\u4E00\u53E5\u5173\u4E8E\u7B49\u4F60\u4E0B\u8BFE\u7684\u5BC4\u8BED\u3002","\u53EA\u628A\u5DE6\u8FB9\u7684\u56F4\u5DFE\u6362\u6210\u677E\u7EFF\u8272\u3001\u53F3\u8FB9\u6362\u6210\u5976\u6CB9\u767D\u3002"];return[...n("Ideas").children].forEach((v,b)=>{v.onclick=()=>{a.value=S[b],a.focus()}}),c.onchange=()=>{m++},s.oninput=()=>{m++,c.checked=!1,o.value&&(o.value="",x("\u63A5\u53E3\u5DF2\u66F4\u6539\uFF0C\u8BF7\u91CD\u65B0\u586B\u5199\u5BC6\u94A5\u3002"));try{n("Host").textContent=f1(s.value).host}catch{n("Host").textContent=""}},r.oninput=()=>{m++},n("Test").onclick=()=>_(!0),n("Send").onclick=()=>_(!1),n("Stop").onclick=()=>A("\u5DF2\u53D6\u6D88\u8BF7\u6C42\uFF0C\u5C0F\u9547\u672A\u6539\u53D8\u3002"),n("Back").onclick=e.querySelector(".close").onclick=()=>{A(),e.close()},e.addEventListener("cancel",()=>A()),e.addEventListener("close",()=>{e.open||(A(),c.checked&&(c.checked=!1,m++))}),window.addEventListener("pagehide",()=>{A(),o.value=""}),{configured:p,extract:g,open(v=!1){e.open||(e.classList.toggle("settings-only",v),n("Title").textContent=v?"\u6545\u4E8B\u7684\u6A21\u578B\u8BBE\u7F6E":"AI \u5C0F\u9547\u8BBE\u8BA1\u5E08",v&&(l.open=!0),A(),f!==JSON.stringify($o(i()))&&(u.length=0,c.checked=!1),x(""),e.showModal(),M(),e.scrollTop=0)}}}var Wh=[["lamp","\u8DEF\u706F","\u8FD8\u8BB0\u5F97\u90A3\u5929\uFF0C\u6211\u4EEC\u7AD9\u5728\u706F\u4E0B\u8BF4\u4E86\u591A\u4E45\u5417\uFF1F","M8 6l4-4 4 4M7 6h10l-1 8H8zM12 14v8M9 22h6M4 8H2m20 0h-2M12 9v2"],["tree","\u5723\u8BDE\u6811","\u6211\u628A\u90A3\u5E74\u6CA1\u8BF4\u51FA\u53E3\u7684\u613F\u671B\uFF0C\u6302\u5728\u4E86\u8FD9\u68F5\u6811\u4E0A\u3002","M12 2L6 10h3l-5 5h4l-5 4h18l-5-4h4l-5-5h3zM12 19v3"],["bench","\u957F\u6905","\u90A3\u5F20\u957F\u6905\u65C1\uFF0C\u4F60\u628A\u56F4\u5DFE\u5206\u4E86\u4E00\u534A\u7ED9\u6211\u3002","M5 5h14v7H5zM5 8.5h14M3 15h18v2H3zM6 12v3m12-3v3M6 17l-1 4m13-4 1 4"],["window","\u96FE\u7A97","\u73BB\u7483\u4E0A\u5199\u7684\u5B57\u65E9\u5C31\u6D88\u5931\u4E86\uFF0C\u6211\u8FD8\u8BB0\u5F97\u3002","M4 21V10a8 8 0 0 1 16 0v11M2 21h20M12 2v19M4 11h16"]],Jo=i=>!!(i.text.trim()||i.photo),Yh=(i,t)=>Math.hypot(i[0]-t[0],i[1]-t[1]);function g1(i){let t=[0];for(let r=1;r<i.length;r++)t.push(t[r-1]+Yh(i[r],i[r-1]));let e=t.at(-1),n=Math.min(79,Math.ceil(e/6)),s=[];for(let r=0,o=1;r<=n;r++){let a=e*r/n;for(;o<t.length-1&&t[o]<a;)o++;let l=(a-t[o-1])/(t[o]-t[o-1]||1);s.push(i[o-1].map((c,h)=>Math.round(c+(i[o][h]-c)*l)))}return s}async function IM(i){let t=URL.createObjectURL(i),e=new Image;try{e.src=t,await e.decode();let n=e.naturalWidth,s=e.naturalHeight;if(!n||!s)throw Error();let r=document.createElement("canvas"),o=r.getContext("2d",{alpha:!1});for(let a of[800,660,510,380,260]){let l=Math.min(1,a/Math.max(n,s));r.width=Math.max(1,Math.round(n*l)),r.height=Math.max(1,Math.round(s*l)),o.fillStyle="#fff5df",o.fillRect(0,0,r.width,r.height),o.imageSmoothingQuality="high",o.drawImage(e,0,0,r.width,r.height);for(let c of[.83,.73,.62]){let h=r.toDataURL("image/jpeg",c);if(h.startsWith("data:image/jpeg;base64,")&&h.length<14e4)return h}}throw Error()}finally{URL.revokeObjectURL(t),e.removeAttribute("src")}}function Xh(i,t,e=!1){i.save(),i.scale(3,3),i.clearRect(0,0,440,256),i.lineCap=i.lineJoin="round";function n(r,o,a,l=[]){i.strokeStyle=o,i.lineWidth=a,i.setLineDash(l),i.beginPath();for(let[c,h]of r)i.lineTo(c,h);i.stroke()}let s=t.length&&!e?sa(t).right.map(([r,o])=>[220+116*r,122+116*o]):ki.map(([r,o])=>[440-r,o]);n(s,"#b8dbff72",1.6,[1,6]),t.length?(n(t,"#ffd7932b",10),i.shadowColor="#ffac45",i.shadowBlur=16,n(t,"#fff0bf",3),i.shadowBlur=0):n(ki,"#ffe4a9",2,[3,6]);for(let[r,o]of t.length?[t[0],t.at(-1)]:[ki[0],ki.at(-1)]){let a=i.createRadialGradient(r,o,1,r,o,19);a.addColorStop(0,"#ffce7baf"),a.addColorStop(1,"#ffba4600"),i.fillStyle=a,i.fillRect(r-19,o-19,38,38),i.fillStyle="#fff3c9",i.beginPath();for(let l=0;l<8;l++){let c=l*Math.PI/4,h=l%2?2:9;i.lineTo(r+.82*h*Math.cos(c),o+h*Math.sin(c))}i.fill()}i.restore()}var qh=i=>'<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+i+'"/></svg>';function y1({get:i,apply:t}){let e=document.createElement("dialog");e.id="keepsake",e.setAttribute("aria-labelledby","ks-title"),e.innerHTML=`
    <button type="button" class="close" id="ks-close" aria-label="\u5173\u95ED\uFF0C\u4E0D\u4FDD\u5B58">${qh("M5 5l14 14M5 19L19 5")}</button>
    <h2 id="ks-title">\u85CF\u8FDB\u51AC\u591C\u7684\u56DE\u5FC6</h2>
    <div class="segment" role="group" aria-label="\u9009\u62E9\u7F16\u8F91\u5185\u5BB9">
      <button id="ks-pins" aria-controls="ks-notes" autofocus>\u5C0F\u9547\u7559\u8A00</button>
      <button id="ks-ink" aria-controls="ks-drawing">\u534A\u9897\u5FC3</button>
    </div>
    <section id="ks-notes">
      <div id="ks-spots" role="group" aria-label="\u9009\u62E9\u7559\u8A00\u5730\u70B9">
        ${Wh.map(([_,S,,v])=>'<button data-spot="'+_+'">'+qh(v)+S+"</button>").join("")}
      </div>
      <label id="ks-caption" for="ks-text"><span></span><small id="ks-limit"></small></label>
      <textarea id="ks-text" rows="3" maxlength="120"></textarea>
      <input hidden id="ks-photo" type="file" accept="image/*" aria-label="\u9009\u62E9\u7167\u7247">
      <div id="ks-frame">
        <button id="ks-choose">
          <img id="ks-image" alt="" hidden>
          <span>${qh("M3 4h18v16H3zM3 16l6-6 6 6 3-3 3 3M16 8h.1")}<b>\u6DFB\u52A0\u7167\u7247</b></span>
        </button>
        <button id="ks-remove" aria-label="\u79FB\u9664\u7167\u7247" hidden>${qh("M6 6l12 12M6 18L18 6")}</button>
      </div>
      <div class="ks-actions">
        <small>\u7167\u7247\u5728\u672C\u673A\u538B\u7F29\uFF0C\u968F\u793C\u7269\u9001\u51FA</small>
        <button id="ks-delete">\u6E05\u7A7A\u6B64\u5904</button>
      </div>
    </section>
    <section id="ks-drawing" hidden>
      <p id="ks-instruction">\u4ECE\u4E0A\u65B9\u661F\u70B9\u6CBF\u5DE6\u4FA7\u753B\u5230\u4E0B\u65B9\uFF0C\u53E6\u4E00\u534A\u7559\u7ED9\u5BF9\u65B9\u3002</p>
      <canvas id="ks-sheet" width="1320" height="768" aria-label="\u5DE6\u534A\u9897\u5FC3\u753B\u677F" aria-describedby="ks-instruction"></canvas>
      <div class="ks-actions">
        <button id="ks-sample">\u4F7F\u7528\u793A\u4F8B</button>
        <button id="ks-clear">\u6E05\u7A7A\u91CD\u753B</button>
      </div>
    </section>
    <div class="finish">
      <span id="ks-status" role="status"></span>
      <button class="primary" id="ks-save">\u4FDD\u5B58</button>
    </div>`,document.body.append(e);let n=_=>e.querySelector("#ks-"+_),s=[...n("spots").children],r=n("text"),o=n("image"),a=n("sheet"),l=a.getContext("2d"),c,h,u,d,f,m=0;function y(_=""){let S=c.filter(Jo).length,v=[S?S+" \u5904\u7559\u8A00":"",h.length?"\u5DF2\u753B\u534A\u9897\u5FC3":""].filter(Boolean);n("status").textContent=_||v.join(" \xB7 ")||"\u7559\u8A00\u548C\u7B14\u8FF9\u90FD\u53EF\u9009",n("status").classList.toggle("ks-warning",!!_)}function p(_){for(let[v,b]of s.entries())b.setAttribute("aria-pressed",String(v===u)),b.classList.toggle("ks-filled",Jo(c[v])),b.setAttribute("aria-label",Wh[v][1]+(Jo(c[v])?"\uFF0C\u5DF2\u7559\u56DE\u5FC6":"")),b.disabled=f;let S=c[u];n("limit").textContent=S.text.length+" / 120",n("delete").disabled=f||!Jo(S),n("clear").disabled=!h.length,n("save").disabled=f||!!d,n("choose").disabled=n("remove").disabled=f,n("choose").querySelector("b").textContent=f?"\u6B63\u5728\u538B\u7F29\u2026":S.photo?"\u66F4\u6362\u7167\u7247":"\u6DFB\u52A0\u7167\u7247",S.photo?o.getAttribute("src")!==S.photo&&(o.src=S.photo):o.removeAttribute("src"),o.hidden=n("remove").hidden=!S.photo,y(_)}function g(_){u=_,n("caption").firstElementChild.textContent="\u7559\u5728"+["\u8DEF\u706F\u4E0B","\u5723\u8BDE\u6811\u4E0B","\u957F\u6905\u4E0A","\u96FE\u7A97\u524D"][_]+"\u7684\u8BDD",r.placeholder=Wh[_][2],r.value=c[_].text,p()}function x(_){d=null,n("pins").setAttribute("aria-pressed",String(!_)),n("ink").setAttribute("aria-pressed",String(_)),n("notes").hidden=_,n("drawing").hidden=!_,_&&Xh(l,h),p()}function w(){if(e.open)return;m++,f=!1,d=null;let _=i();c=Wh.map(([S])=>{let v=_?.pins?.find(b=>b.spot===S);return{spot:S,text:v?.text||"",photo:v?.photo||""}}),h=_?.ink?.map(S=>S.slice())||[],g(Math.max(0,c.findIndex(Jo))),x(!1),e.showModal(),e.scrollTop=0}n("close").onclick=()=>e.close(),e.onclose=()=>{e.open||(m++,o.removeAttribute("src"),r.value="",c=h=d=null,l.clearRect(0,0,a.width,a.height))},n("pins").onclick=()=>x(!1),n("ink").onclick=()=>x(!0),s.forEach((_,S)=>_.onclick=()=>g(S)),r.oninput=()=>{c[u].text=r.value,p()},n("delete").onclick=()=>{c[u].text=c[u].photo="",g(u)},n("choose").onclick=()=>n("photo").click(),n("remove").onclick=()=>{c[u].photo="",p()},n("photo").onchange=async _=>{let S=_.target.files?.[0];if(_.target.value="",!S||f)return;let v=m,b=c[u];f=!0,p();let T;try{if(S.type==="image/svg+xml")throw Error();let R=await IM(S);v===m&&e.open&&(b.photo=R)}catch{T="\u65E0\u6CD5\u8BFB\u53D6\u7167\u7247\uFF0C\u8BF7\u6362\u4E00\u5F20"}finally{v===m&&e.open&&(f=!1,p(T))}};function M(_,S){d=null,h=_,Xh(l,h),p(S)}n("sample").onclick=()=>M(g1(ki)),n("clear").onclick=()=>M([]);function A(_){let S=a.getBoundingClientRect();return[Math.max(0,Math.min(248,440*(_.clientX-S.left)/S.width)),Math.max(0,Math.min(255,256*(_.clientY-S.top)/S.height))]}a.onpointerdown=_=>{!_.isPrimary||_.button!==0||d||(a.setPointerCapture(_.pointerId),d={id:_.pointerId,points:[A(_)]},n("save").disabled=!0,Xh(l,[]),y())};function E(_){let S=A(_);Yh(S,d.points.at(-1))>=.9&&d.points.push(S)}return a.onpointermove=_=>{d?.id===_.pointerId&&(E(_),Xh(l,d.points,!0))},a.onpointerup=_=>{if(d?.id!==_.pointerId)return;E(_);let S=d.points;if(S[0][1]>S.at(-1)[1]&&S.reverse(),Yh(S[0],ki[0])>50||Yh(S.at(-1),ki.at(-1))>50||!S.some(v=>v[0]<162)){M(h,"\u8BF7\u6CBF\u5DE6\u4FA7\u8FDE\u8D77\u4E24\u9897\u661F");return}M(g1(S))},a.onpointercancel=a.onlostpointercapture=_=>{d?.id===_.pointerId&&M(h)},n("save").onclick=()=>{f||d||(t({pins:c.filter(Jo).map(_=>({..._,text:_.text.trim()})),ink:h}),e.close())},{open:w}}var ne=i=>document.getElementById(i),ll=["to","from","memory","note"],PM={town:"\u5C0F\u9547",library:"\u56FE\u4E66\u9986",coast:"\u706F\u5854"},LM={winter:"\u51AC\u591C",aurora:"\u6781\u5149",dawn:"\u6668\u66E6"},DM={heart:"\u60F3\u8BF4\u7684\u8BDD",hug:"\u62B1\u4F4F\u5BF9\u65B9\u65F6\uFF0C\u60F3\u8BF4\u4EC0\u4E48\uFF1F",wish:"\u60F3\u4E00\u8D77\u5B9E\u73B0\u7684\u613F\u671B",question:"\u60F3\u95EE\u5BF9\u65B9\u7684\u8BDD"},UM=()=>({pins:[],ink:[],history:[],invite:"heart",chapters:[]});function Zh(i={}){let t=UM();for(let e in t)i[e]!=null&&(t[e]=i[e]);return t}function x1(i,{current:t,commit:e,restore:n,preview:s}){let r=ne("letter"),o=ne("wishes"),a="",l=!1,c,h,u=!1,d=null,f=!1,m=0,y=0,p,g=()=>Object.fromEntries(ll.map(T=>[T,ne(T).value.trim()]));function x(){let T=g(),R=p&&T.note===p.line&&!T.memory?p:Zo(T);return{info:T,custom:{...Fr(R,c),...h}}}let w=Vm(()=>({...x(),values:Object.fromEntries(ll.map(T=>[T,ne(T).value])),design:c,chosen:u}),T=>{l=!1,c=T.design,h=Zh(T.base),p=T.base,u=T.chosen,d=null;for(let R of ll)ne(R).value=T.values[R];E(),l=!0});function M(){ne("delivery").textContent="",ne("copyField").hidden=!0,ne("copyField").value=""}function A(){if(!r.open||ne("studio").open||ne("storyboard").open)return;let{custom:T}=x();ne("designCaption").textContent=PM[T.site]+" \xB7 "+LM[T.sky],i.environment(T),i.configure(T.looks,T.place),i.memento(T.motif);let R=i.moment();R.setAttribute("aria-hidden","true"),ne("scenePreview").querySelector("canvas")?.remove(),ne("scenePreview").prepend(R)}function E(){l&&w.change();let T=h.history.at(-1);ne("pastLetter").hidden=!T,ne("pastLetter").textContent=T?(T.from||"\u4E0A\u4E00\u5C01\u4FE1")+" \xB7 "+T.line:"",M(),ne("arrange").querySelector("span").textContent=h.chapters.length?"\u7F16\u8F91\u6545\u4E8B \xB7 "+h.chapters.length+" \u5E55":"\u628A\u56DE\u5FC6\u5199\u6210\u4E09\u5E55",ne("undoStory").hidden=!d;for(let R of ne("invites").children)R.setAttribute("aria-pressed",R.dataset.invite===h.invite);ne("inkEntry").hidden=h.invite!=="heart"&&!h.ink.length,ne("inkEntry").textContent=h.ink.length?"\u5DF2\u753B\u597D\u534A\u9897\u5FC3 \xB7 \u91CD\u753B":"\u4EB2\u624B\u753B\u4E0B\u5DE6\u534A\u9897\u5FC3",ne("hideNotes").textContent=h.pins.length?"\u56DE\u5FC6 \xB7 "+h.pins.length:"\u85CF\u56DE\u5FC6",ne("noteLabel").textContent=DM[h.invite],ne("note").placeholder=h.invite==="question"?"\u660E\u5E74\u5723\u8BDE\u8282\uFF0C\u4E00\u8D77\u53BB\u770B\u6781\u5149\u5417\uFF1F":h.invite==="wish"?"\u60F3\u548C\u4F60\u5728\u6D77\u8FB9\u7B49\u4E00\u6B21\u65E5\u51FA\u3002":"\u6709\u53E5\u8BDD\uFF0C\u6211\u7559\u5230\u4E86\u4ECA\u5929\u3002",ne("note").required=h.invite==="question"||h.invite==="wish",ne("note").setCustomValidity(ne("note").required&&!ne("note").value.trim()?"\u8BF7\u7559\u4E00\u53E5\u8BDD\u3002":""),ne("giftLink").disabled=h.pins.some(R=>R.photo),ne("giftLink").title=ne("giftLink").disabled?"\u7167\u7247\u8BF7\u7528\u4E92\u52A8\u6587\u4EF6\u5206\u4EAB":"",clearTimeout(m),m=setTimeout(A,65)}function _(T=!1){let R=t();l=!1,ne("direct").open=ne("details").open=!1,d=null,u=!T&&(R.inbox||R.authored),f=T,p=R.base,c=structuredClone(R.design),h=structuredClone(R.extra);let L={...R.info};f&&(h.history=[...h.history,{from:L.from,line:R.line}].slice(-6),h.ink=[],h.invite="heart",[L.to,L.from]=[L.from,L.to],L.note="",L.memory="",p=null,c.looks=structuredClone(R.custom.looks),c.motif=R.custom.motif),ne("letterTitle").textContent=f?"\u5728\u8FD9\u573A\u96EA\u91CC\u56DE\u4FE1":"\u7ED9\u8C01\u5BC4\u8FD9\u573A\u96EA\uFF1F",ne("seal").querySelector("span").textContent=f?"\u5C01\u597D\u56DE\u4FE1":"\u505A\u597D\u4E86\uFF0C\u53BB\u5206\u4EAB";for(let z of ll)ne(z).value=L[z];a=R.source||"",w.begin(a,f),r.showModal(),r.scrollTop=0,l=!1,E(),l=!0}let S=m1({get:()=>({info:g(),design:c}),apply(T){let R=(N,G)=>{for(let[V,X]of Object.entries(G))X===null?delete N[V]:N[V]=X},{looks:L,note:z,...H}=T;L&&L.forEach((N,G)=>R(c.looks[G],N)),z!==void 0&&(ne("note").value=z||""),R(c,H),E()}});ne("arrange").onclick=h1(i,S,{get:()=>({...g(),...h,chosen:u,design:c,custom:x().custom}),apply(T){let R={chapters:h.chapters,note:ne("note").value,invite:h.invite,looks:c.looks};h.chapters=T.chapters,T.note!==void 0&&(ne("note").value=T.note),T.invite&&(h.invite=T.invite),T.looks&&(c.looks=structuredClone(T.looks)),d=()=>{h.chapters=R.chapters,ne("note").value===T.note&&(ne("note").value=R.note),!u&&h.invite===T.invite&&(h.invite=R.invite),T.looks?.forEach((L,z)=>{for(let[H,N]of Object.entries(L))!(H in R.looks[z])&&c.looks[z][H]===N&&delete c.looks[z][H]})},E()},restore:E}),ne("undoStory").onclick=()=>{d?.(),d=null,E()};let v=y1({get:()=>h,apply:T=>{Object.assign(h,T),E()}});ne("personal").onclick=ne("editCopy").onclick=()=>_(),ne("writeBack").onclick=()=>_(t().inbox),ne("ask").onclick=()=>S.open(),ne("hideNotes").onclick=()=>v.open(),ne("inkEntry").onclick=()=>{v.open(),ne("ks-ink").click()},ne("dress").onclick=ne("scenePreview").onclick=()=>ne("customize").click();for(let T of ne("invites").children)T.onclick=()=>{u=!0,h.invite=T.dataset.invite,E()};o.addEventListener("input",T=>{ll.includes(T.target.id)&&w.change(),M(),T.target.id==="note"&&ne("note").setCustomValidity(ne("note").required&&!ne("note").value.trim()?"\u8BF7\u7559\u4E00\u53E5\u8BDD\u3002":""),(T.target.id==="memory"||T.target.id==="note")&&(clearTimeout(m),m=setTimeout(A,400))});let b=T=>{if(!r.open||!o.reportValidity()||document.querySelector("dialog[open]:not(#letter)"))return;w.flush();let R=x();e({...R,design:c,extra:h,reply:f,base:Zo(R.info)}),r.close(),T==="test"?s():T==="share"&&ne("share").click()};return o.onsubmit=T=>{if(T.preventDefault(),o.classList.contains("sealed"))return;let R=y;o.classList.add("sealed"),setTimeout(()=>{y===R&&(o.classList.remove("sealed"),b("share"))},520)},ne("testStory").onclick=()=>b("test"),r.addEventListener("close",()=>{l=!1,y++,clearTimeout(m),o.classList.remove("sealed"),ne("scenePreview").querySelector("canvas")?.remove(),n()}),Om(i,{current:()=>r.open?{design:c,base:Zo(g())}:t(),commit:T=>{r.open?c=T:e({design:T})},restore:()=>{n(),r.open&&E()}}),{draftGift:x,open:_}}var hd=new Map([["lamp","\u8DEF\u706F"],["bench","\u957F\u6905"],["tree","\u5723\u8BDE\u6811"],["window","\u96FE\u7A97"]]);function NM(i,t){let e=i.getContext("2d");if(!e)return t();let{width:n,height:s}=i.getBoundingClientRect();if(!n||!s)return t();let r=Math.min(window.devicePixelRatio||1,2);i.width=Math.round(n*r),i.height=Math.round(s*r),e.scale(r,r);let o=e.createLinearGradient(0,0,n,s);o.addColorStop(0,"#cce7f6e8"),o.addColorStop(.47,"#7499bba8"),o.addColorStop(1,"#d7eef9e0"),e.fillStyle=o,e.fillRect(0,0,n,s),e.fillStyle="#f0fbff66",e.strokeStyle="#f0fbff55",e.lineWidth=.7;for(let p=0;p<n*s/38;p++){let g=Math.random()*n,x=Math.random()*s;if(e.fillRect(g,x,Math.random()*1.6,1),!(p%23||Math.min(g,x,n-g,s-x)>42)){e.save(),e.translate(g,x),e.rotate(g),e.beginPath();for(let w=0;w<6;w++)e.rotate(Math.PI/3),e.moveTo(0,0),e.lineTo(0,4+Math.random()*13),e.moveTo(-3,8),e.lineTo(0,5),e.lineTo(3,8);e.stroke(),e.restore()}}let a=Math.max(20,Math.min(40,Math.min(n,s)*.18)),l=e.createRadialGradient(0,0,0,0,0,a);l.addColorStop(.72,"#000"),l.addColorStop(1,"#0000"),e.globalCompositeOperation="destination-out",e.fillStyle=l;let c=Math.ceil(n/10),h=Math.ceil(s/10),u=new Set;function d(p,g){e.save(),e.translate(p,g),e.fillRect(-a,-a,a*2,a*2),e.restore();for(let x=Math.max(0,Math.floor((g-a)/10));x<h&&x*10<g+a;x++)for(let w=Math.max(0,Math.floor((p-a)/10));w<c&&w*10<p+a;w++)Math.hypot(w*10+5-p,x*10+5-g)<a*.9&&u.add(x*c+w)}let f=null,m;function y(p){if(f!==p.pointerId)return;let g=i.getBoundingClientRect(),x=(p.clientX-g.left)*n/g.width,w=(p.clientY-g.top)*s/g.height,[M,A]=m||[x,w],E=Math.max(1,Math.ceil(Math.hypot(x-M,w-A)/(a*.3)));for(let _=1;_<=E;_++)d(M+(x-M)*_/E,A+(w-A)*_/E);m=[x,w],u.size>=c*h*.18&&(f=null,t())}i.onpointerdown=p=>{f!==null||p.button!==0||(i.setPointerCapture(p.pointerId),f=p.pointerId,m=null,y(p))},i.onpointermove=y,i.onlostpointercapture=p=>{f===p.pointerId&&(f=null)}}function v1({spot:i,text:t,photo:e}){if(!hd.has(i))return;let n=document.getElementById("unveil");n&&(n.close(),n.remove());let s=document.createElement("dialog");s.id="unveil",s.setAttribute("aria-labelledby","unveilTitle"),s.innerHTML=`
    <button type="button" class="close" aria-label="\u5173\u95ED">\xD7</button>
    <h2 id="unveilTitle"></h2>
    <div class="pane"><div class="memory"><p></p></div></div>`,s.querySelector("h2").textContent=hd.get(i),s.querySelector("p").textContent=Array.from(String(t??"")).slice(0,120).join(""),s.querySelector(".close").onclick=()=>s.close(),s.onclose=()=>s.remove();let r=s.querySelector(".pane"),o=r.firstElementChild,a=typeof e=="string"&&/^data:image\/jpeg;base64,[A-Za-z0-9+/]+=*$/i.test(e);if(a){let c=new Image;c.alt=`${hd.get(i)}\u7684\u56DE\u5FC6`,c.onerror=()=>c.remove(),c.src=e,o.prepend(c)}if(a||i==="bench"||i==="window"){s.classList.add("frozen"),o.inert=!0;let c=document.createElement("canvas");c.setAttribute("aria-hidden","true"),r.append(c);let h=document.createElement("button");h.type="button",h.id="unveilNow",h.textContent="\u4E00\u952E\u63ED\u5F00",s.append(h);let u=()=>{s.classList.remove("frozen"),o.inert=!1,document.activeElement===h&&s.querySelector(".close").focus(),h.remove()};h.onclick=u,document.body.append(s),s.showModal(),NM(c,u)}else document.body.append(s),s.showModal();return s}var _1={lamp:"\u8DEF\u706F",bench:"\u957F\u6905",tree:"\u5723\u8BDE\u6811",window:"\u96FE\u7A97"},ud=[{site:"library",sky:"winter",shot:"wide",motif:"book",text:"\u90A3\u65F6\u5019\uFF0C\u56FE\u4E66\u9986\u665A\u4E0A\u5341\u70B9\u5173\u95E8\u3002"},{site:"library",sky:"winter",shot:"lamp",motif:"book",text:"\u4F60\u603B\u5728\u4E5D\u70B9\u4E94\u5341\u4E5D\u5206\u6765\u7B49\u6211\u3002"},{site:"library",sky:"winter",shot:"window",motif:"book",text:"\u540E\u6765\uFF0C\u56FE\u4E66\u9986\u6539\u6210\u4E86\u901A\u5BB5\u5F00\u653E\u3002"}],$h=[{spot:"lamp",text:"\u6211\u4ECE\u4E8C\u697C\u5C31\u770B\u5F97\u5230\u4F60\u3002\u4F60\u671D\u7A97\u6237\u6325\u624B\uFF0C\u5F71\u5B50\u4E5F\u8DDF\u7740\u6325\u624B\u3002",photo:""},{spot:"bench",text:"\u5750\u5728\u8FD9\u91CC\u7684\u65F6\u5019\uFF0C\u4F60\u628A\u56F4\u5DFE\u5206\u4E86\u6211\u4E00\u534A\u3002\u6211\u4E00\u76F4\u8BB0\u5F97\u3002",photo:""},{spot:"window",text:"\u4F60\u5728\u7A97\u4E0A\u5199\u4E86\u4E2A\u201C\u660E\u5929\u89C1\u201D\u3002\u540E\u6765\u6211\u6BCF\u5929\u90FD\u60F3\u89C1\u4F60\u3002",photo:""}];function b1(i,t){let e=document.getElementById("correspondence"),n=[],s=null,r=0;function o(c,h){s=null,r=0,i.replaceChildren(),t.hidden=!h.length,t.onclick=()=>{document.getElementById("letters").replaceChildren(...h.map(({from:u,line:d})=>{let f=document.createElement("p"),m=document.createElement("small");return m.textContent=u||"\u4E00\u5C01\u4FE1",f.append(m,document.createTextNode(d)),f})),e.showModal()},n=c.map(u=>{let d=document.createElement("button");return d.type="button",d.className="pin",d.dataset.pin=u.spot,d.innerHTML='<svg aria-hidden="true"><use href="#envelope"/></svg><span></span>',d.lastChild.textContent=_1[u.spot],d.setAttribute("aria-label","\u6253\u5F00"+_1[u.spot]+"\u7684\u56DE\u5FC6"),d.onclick=()=>{d.classList.add("read"),v1(u)},i.append(d),d})}function a(c){for(let h of n){let[u,d]=c[h.dataset.pin];h.style.left=u+"px",h.style.top=d+"px"}}function l(c,h,u,d){let f=u&&n.find(m=>Math.hypot(m.offsetLeft-c,m.offsetTop-h)<42);return f!==s&&(s?.classList?.remove("aim"),s=f||null,r=0),s?(s.classList.add("aim"),(r+=d)>.58&&(s.click(),s.classList.remove("aim"),r=0,s=null),!0):!1}return{display:o,render:a,hover:l}}var FM="#fff1d4",gi="#efcc8a",dd='Georgia, "Times New Roman", serif',jo='"Songti SC", "Noto Serif CJK SC", "STSong", "SimSun", "PMingLiU", serif',fd={book:"M0 20 Q-12 10 -33 16 L-33 -18 Q-15 -25 0 -14 Q15 -25 33 -18 L33 16 Q12 10 0 20 V-14 M-25 -10 Q-16 -13 -7 -8 M-25 -2 Q-16 -5 -7 0 M8 -8 Q17 -13 25 -10 M8 0 Q17 -5 25 -2 M13 -19 L13 -4 L19 -10 L24 -6 L24 -20",umbrella:"M-34 1 C-29 -37 29 -37 34 1 Q26 -9 18 1 Q9 -9 0 1 Q-9 -9 -18 1 Q-26 -9 -34 1 Z M0 -30 V-36 M-18 1 Q-16 -20 0 -27 Q16 -20 18 1 M0 1 V23 C0 37 19 36 19 22",train:"M-24 7 V-21 Q-24 -31 -13 -31 H13 Q24 -31 24 -21 V7 Q24 18 15 18 H-15 Q-24 18 -24 7 Z M-24 -19 H24 M-24 -1 H24 M0 -19 V-1 M-7 -25 H7 M-13 18 L-26 32 M13 18 L26 32 M-20 26 H20 M-12 8 m-3 0a3 3 0 1 0 6 0a3 3 0 1 0 -6 0 M12 8 m-3 0a3 3 0 1 0 6 0a3 3 0 1 0 -6 0",sea:"M-33 8 Q-25 1 -17 8 T-1 8 T15 8 T31 8 M-27 20 Q-20 14 -13 20 T1 20 T15 20 T29 20 M-15 2 A15 15 0 0 1 15 2 M0 -23 V-31 M-25 -19 L-20 -14 M25 -19 L20 -14 M-33 -3 H-24 M33 -3 H24",coffee:"M-28 -4 H18 V3 Q18 23 -5 23 Q-28 23 -28 3 Z M18 -1 C40 -8 37 17 15 14 M-32 25 Q-4 35 26 25 M-6 -13 C3 -22 -14 -25 -4 -35 M7 -13 C16 -21 1 -23 10 -30 M-19 -13 C-11 -21 -24 -23 -16 -30",flower:"M-3 0 C-22 -1 -25 -21 -21 -29 Q-13 -26 -7 -20 Q0 -34 6 -30 L13 -21 L22 -29 Q26 -3 2 0 M-21 -29 Q-1 -21 7 -3 M22 -29 Q7 -18 1 -10 M0 0 Q-2 13 1 32 M0 22 Q-19 22 -26 4 Q-6 4 0 22 M0 27 Q5 8 26 7 Q21 25 0 27",star:"M0 -34 L8 -10 L33 -9 L13 6 L20 31 L0 16 L-20 31 L-13 6 L-33 -9 L-8 -10 Z M0 -34 V1 L20 31 M-20 31 L0 1 L33 -9 M0 16 V1 L-33 -9"};function Ws(i,t,e,n=2){i.strokeStyle=e,i.lineWidth=n,i.stroke(new Path2D(t))}function Jh(i,t,e,n,s){i.save(),i.translate(t,e),i.scale(n,n),i.fillStyle=s,i.fill(new Path2D("M0 -1 Q.08 -.08 .8 0 Q.08 .08 0 1 Q-.08 .08 -.8 0 Q-.08 -.08 0 -1")),i.restore()}function Hs(i,t,e,n,s,r,o=2){i.beginPath(),i.arc(t,e,n,0,Math.PI*2),s&&(i.fillStyle=s,i.fill()),r&&(i.strokeStyle=r,i.lineWidth=o,i.stroke())}function Ko(i,t,e,n,s,r,o=0,a=1100){i.save(),i.font=s,i.fillStyle=r,i.textAlign="center",i.textBaseline="middle","letterSpacing"in i&&(i.letterSpacing=o+"px"),s.includes("Songti")&&(i.lineWidth=s.startsWith("3")?.7:1.1,i.strokeStyle=r,i.strokeText(t,e+o*.5,n,a)),i.fillText(t,e+o*.5,n,a),i.restore()}function kM(i,t,e){let n=globalThis.Intl?.Segmenter?Array.from(new Intl.Segmenter("zh",{granularity:"grapheme"}).segment(t),a=>a.segment):Array.from(t),s=n.length;if(!s)return[];let r=i.measureText(t).width;if(r<=e)return[t];let o=Math.ceil(r/e);for(let a=o;a<=Math.max(3,o+1);a++){let h=function(d,f){let m=d+"/"+f;if(c.has(m))return c.get(m);let y=null;for(let p=f===1?s:d+1;p<=s-f+1;p++){let g=n.slice(d,p).join("").trim();if(!g)continue;let x=i.measureText(g).width;if(x>e)break;let w=f===1?{score:0,rows:[]}:h(p,f-1);if(!w)continue;let M=w.score+Math.pow((x-l)/48,2);(/^[。，！？、：；…）】》」”’.,!?:)]/u.test(g)||/[（【《「“‘(]$/u.test(g))&&(M+=1e3),p<s&&/[a-z0-9]/i.test(n[p-1])&&/[a-z0-9]/i.test(n[p])&&(M+=55),/^[的了着过地得吗呢吧啊呀]/u.test(g)&&(M+=14),/[，。！？、；…,.!?]$/u.test(g)&&(M-=76),x<l*.4&&(M+=55),(!y||M<y.score)&&(y={rows:[g,...w.rows],score:M})}return c.set(m,y),y},l=r/a,c=new Map,u=h(0,a);if(u)return u.rows}return[t]}function OM(i,t,e,n){let s=t.trim().split(/[\r\n]+/u).map(m=>m.trim()).filter(Boolean),r=55,o;for(let m of[s,[s.join(" ")]]){for(r=55;r>=45&&(i.font=r+"px "+jo,o=m.flatMap(y=>kM(i,y,986)),!(o.length<=3));r-=2);if(o.length<=3)break}let a=o.length>=3&&e&&n,l=a?67:Math.min(81,Math.round(r*1.4)),c=e?a?69:79:0,h=n?a?69:78:0,d=1360-(l*(o.length-1)+c+h)/2;function f(m,y,p){i.save(),i.font="41px "+jo;let g=Math.min(760,i.measureText(y).width);i.font="italic 36px "+dd;let x=i.measureText(m).width;Ko(i,m,600-g/2-11,p-2,i.font,gi),Ko(i,y,600+x/2+11,p,"41px "+jo,"#f4d49b",0,760),i.restore()}e&&f("To",e,d),d+=c,o.forEach((m,y)=>{Ko(i,m,600,d+l*y,r+"px "+jo,FM,0,1e3)}),n&&f("From",n,d+(o.length-1)*l+h)}function BM(i,t,e,n){i.save(),i.translate(600,n);let s=/^#[\da-f]{6}$/i.test(e)?e:"#efaf61";for(let a of[-1,1]){i.save(),i.scale(a,1),Ws(i,"M67 18 Q119 -8 191 0",gi,1.65);for(let l=0;l<5;l++){let c=82+l*18,h=12-l*3.3+l*l*.12;for(let u of[-1,1])i.save(),i.translate(c,h),i.rotate(u*.56-.14),i.fillStyle=l%2?"#dcad66":"#f7d79f",i.fill(new Path2D("M0 0 Q10 -7 24 0 Q10 6 0 0")),i.restore()}Hs(i,92,-11,4,s,gi,1.2),Hs(i,139,14,3.5,s,gi,1.1),Jh(i,205,0,12,gi),i.restore()}i.save(),i.shadowColor="#020917ac",i.shadowBlur=26,i.shadowOffsetY=9,Hs(i,0,0,69,"#07182d"),i.restore();let r=i.createLinearGradient(-50,-50,49,51);["#c39045","#ffe7bb","#bf8a44","#ffecc4","#b78243"].forEach((a,l)=>r.addColorStop(l/4,a)),Hs(i,0,0,68,"#0b182b",r,3);let o=i.createRadialGradient(-19,-24,1,0,0,60);o.addColorStop(0,s+"66"),o.addColorStop(1,s+"0d"),Hs(i,0,0,59,o,r,1.8);for(let a=0;a<36;a++){let l=a*Math.PI/18;Hs(i,Math.sin(l)*63.5,Math.cos(l)*63.5,1.1,gi)}i.save(),t==="umbrella"&&i.rotate(-.22),i.scale(1.13,1.13),Ws(i,Object.prototype.hasOwnProperty.call(fd,t)?fd[t]:fd.star,"#ffdea0",2.6),i.restore(),i.restore()}function zM(i){let t=i.createLinearGradient(0,0,1200,1650);["#b8854c","#fae1b0","#b98749","#fee7b4","#a67946"].forEach((e,n)=>t.addColorStop(n/4,e)),i.strokeStyle=t,i.lineWidth=2.6,i.strokeRect(28,28,1144,1594),Ws(i,"M88 44 H1112 Q1112 88 1156 88 V1562 Q1112 1562 1112 1606 H88 Q88 1562 44 1562 V88 Q88 88 88 44 Z",t,1.4);for(let e of[0,1200])for(let n of[0,1650])i.save(),i.translate(e,n),i.scale(e?-1:1,n?-1:1),Jh(i,58,58,20,t),Hs(i,82,82,3,t),Ws(i,"M44 117 V97 Q97 97 97 44 H117",t,1.3),i.restore()}function M1(i,t,e,n,s,r,o,a){i.save(),"letterSpacing"in i||(o=0);function l(){return i.font=n+"px "+s,"letterSpacing"in i&&(i.letterSpacing=o+"px"),i.measureText(t).width}let c=l();for(;c>a&&o>0;)o=Math.max(0,o-1),c=l();return c>a&&(n=Math.max(24,Math.floor(n*a/c)),c=l()),Ko(i,t,600,e,i.font,r,o,a),i.restore(),Math.ceil((Math.min(c,a)+o)/2)}function w1({to:i="",from:t="",note:e="",line:n="",motif:s="star",scarf:r,scene:o,duration:a=""}={}){let l=String(a||"").trim(),c=document.createElement("canvas");c.width=1200,c.height=1650;let h=c.getContext("2d",{alpha:!1});h.imageSmoothingEnabled=!0,h.imageSmoothingQuality="high",h.lineCap="round",h.lineJoin="round",h.fillStyle="#091930",h.fillRect(0,0,1200,1650),o?.width&&o?.height&&h.drawImage(o,0,0,1200,1200);let u=h.createLinearGradient(0,0,0,1200);[[0,"#061321ed"],[.08,"#061321a0"],[.18,"#06132100"],[.8,"#09193000"],[.89,"#09193028"],[.95,"#091930eb"],[1,"#091930"]].forEach(([x,w])=>u.addColorStop(x,w)),h.fillStyle=u,h.fillRect(0,0,1200,1200);let d=h.createRadialGradient(600,1190,0,600,1190,705);d.addColorStop(0,"#1a354f"),d.addColorStop(.67,"#0c203a"),d.addColorStop(1,"#07152a"),h.fillStyle=d,h.fillRect(0,1112,1200,538),Ws(h,"M45 1112 H371 M829 1112 H1155","#e6bd7b",2),Ws(h,"M45 1121 H333 M867 1121 H1155","#bb8f56",1),BM(h,s,r,1112),zM(h),h.save(),h.shadowColor="#020615",h.shadowBlur=12;let f=238;l?f=M1(h,"DEC. 24 \xB7 23:59:60",99,31,dd,"#ffdfa8",7.5,740)+36:Ko(h,"THE 61ST SECOND",600,99,"31px "+dd,"#ffdfa8",7.5);for(let x of[-1,1])Jh(h,600+x*f,99,12,gi),Ws(h,"M"+(600+x*(f+22))+" 99h"+x*72,gi,1.6);h.restore();let m=String(e||"").trim()||String(n||"").trim()||"\u4E0B\u6B21\u4E0B\u96EA\uFF0C\u6211\u4EEC\u8FD8\u5728\u8FD9\u91CC\u89C1\u3002";OM(h,m,String(i||"").trim(),String(t||"").trim());let y=150;l?y=M1(h,"\u8FD9\u4E00\u79D2\uFF0C\u6211\u4EEC\u8FC7\u4E86 "+l,1564,33,jo,gi,3,800)+32:Ko(h,"\u51AC\u591C\u7B2C 61 \u79D2",600,1564,"33px "+jo,gi,5);let p=y+22,g=Math.max(356,p+48);for(let x of[-1,1])h.save(),h.translate(600,1562),h.scale(x,1),Jh(h,y,0,10,gi),Ws(h,`M${p} 0 H${g}`,"#be945b",1.4),Hs(h,g+9,0,2.4,gi),h.restore();return c}var Vt=i=>document.getElementById(i),Ce=(i,t)=>Vt(i).hidden=!t,yn=(i,t)=>{Vt(i).textContent!==t&&(Vt(i).textContent=t)},qs=document.body,Xs=Vt("stage"),cl=Vt("hands"),Li=!1,hl=Fd(),pd;qs.dataset.gift||window.addEventListener("hashchange",i=>{let t=new URL(i.oldURL).hash,e=new URL(i.newURL).hash;t!==e&&[t,e].some(n=>/^#(?:winter|parcel)=/.test(n))&&location.reload()});function md(i){Li=!0,window.HandLens?.stop();for(let t of document.querySelectorAll("dialog[open]"))t.close();qs.dataset.phase="unavailable",Ce("unavailable",!0),i&&yn("reason",i),Vt("retry").onclick=()=>location.reload(),_l(hl,i)}for(let i of["world","galaxy"])Vt(i).addEventListener("webglcontextlost",()=>md("\u56FE\u5F62\u8BBE\u5907\u6682\u65F6\u4E2D\u65AD\u4E86\u3002\u8BF7\u5173\u95ED\u5360\u7528\u663E\u5361\u7684\u5176\u4ED6\u9875\u9762\uFF0C\u518D\u91CD\u65B0\u6253\u5F00\u5C0F\u9547\u3002"));function VM(){let i;try{i=Cm(Vt("world"),Vt("room"))}catch(k){console.warn(k),md();return}let t=Nm(Vt("sky")),e=Vd(Vt("frost")),n=document.querySelector("h1").innerHTML,s=Vt("intro").innerHTML,r=Vt("landing"),o=document.querySelector("footer"),a=["gift","wind","enter","street","clock","frost","reply","stars","bloom","meet","fire","return"],l=[6,6,5,10,6,10,6,10,7,6,9,9],c={gift:["\u62C9\u5F00\u4E1D\u5E26","\u634F\u4F4F\u4E1D\u5E26\uFF0C\u5411\u5916\u62C9"],wind:["\u753B\u5708\u6216\u957F\u6309\u4E0A\u53D1\u6761","\u634F\u5408\u6307\u5C16\uFF0C\u8F6C\u52A8\u624B\u8155"],enter:["\u4E0A\u6ED1\u8FDB\u5165\u5C0F\u9547","\u5F20\u5F00\u624B\u638C"],street:["\u53BB\u8D74\u7EA6","\u5F20\u5F00\u53CC\u624B\u53BB\u8D74\u7EA6"],frost:["\u6CBF\u865A\u7EBF\u753B\u534A\u9897\u5FC3","\u4F38\u51FA\u98DF\u6307\uFF0C\u6CBF\u865A\u7EBF\u753B"],stars:["\u628A\u4E24\u9897\u661F\u62D6\u5230\u4E00\u8D77","\u53CC\u624B\u6162\u6162\u9760\u8FD1"]},h=0,u=-1,d=0,f="home",m=-1,y=0,p=0,g=0,x=!1,w=!1,M=0,A=!1,E=-1,_,S,v,b=null,T,R=!1,L=!1,z=0,H=[],N=-10,G="",V=0,X=null,F=[],U=null,O=0,et=0,lt=-1,ht=0,Y=new Set,Z=-10,gt=null,At=0,Lt={clock:5.65,reply:4.3,bloom:7.1,fire:7.4,return:6.25},Dt=hl,Tt=Dt?Fi(Dt.info,Dt.custom.looks?Dt.custom:Fr(Dt.custom,Vs())):"",P=Dt?.info||{to:"",from:"",memory:"",note:""},$=Dt?.custom||Zo(P),ot=Vs(),nt=Zh($);if($.looks)for(let k of Object.keys(ot))ot[k]=$[k]??ot[k];let tt,pt=!1,vt=!!Dt,wt=!1;R=vt;let jt=b1(Vt("pins"),Vt("previous")),Nt=-1,D=0,C=null,q=!1,it=()=>R?nt.chapters:ud,yt=()=>!R||nt.pins.length>0||nt.history.length>0,st=0,Ft=null,bt=null,kt=0,at=0,rt=k=>{let dt=Math.max(1,Math.floor(k)),mt=Math.floor(dt/60);return(mt?mt+" \u5206 ":"")+dt%60+" \u79D2"};function ct(){tt={...Fr($,ot),...nt},i.environment(tt),i.configure(tt.looks,tt.place),i.memento(tt.motif)}ct();let Et={x:0,y:0},J={snowTime:2,turn:0,wind:0,arrive:0,hug:0,inset:0,contact:0,focus:0,clock:0,look:{x:0,y:0},orbit:0,mode:"heart",pulse:0},Ct=1,Ot=0;function W(){_=Math.max(1,innerWidth),S=Math.max(1,innerHeight),v=Math.min(devicePixelRatio,1.8,Math.sqrt(24e5/(_*S))),i.resize(_,S,v),t.resize(_,S,v),Ct!==1&&i.resolution(Ct),Vt("frost").width=Math.round(_*v),Vt("frost").height=Math.round(S*v),(f==="frost"||f==="reply")&&e.resize(),b?.resize(_,S,v)}function St(k,dt=2800){yn("tip",k),Vt("tip").style.opacity=1,clearTimeout(T),T=setTimeout(()=>Vt("tip").style.opacity=0,dt)}function It(k,dt){(k.site!==dt.site||k.sky!==dt.sky)&&i.environment({site:dt.site,sky:dt.sky,snow:tt.snow}),k.motif!==dt.motif&&i.memento(dt.motif)}let Pt=Vt("dissolve"),Rt;function _t(k){if(Rt?.cancel(),Rt=null,Pt.hidden=!0,f!=="street"||Nt<0||k===Nt||pt||x||matchMedia("(prefers-reduced-motion: reduce)").matches)return;let dt=Math.min(1,1152/Math.max(_,S));Pt.width=Math.round(_*dt),Pt.height=Math.round(S*dt),Pt.getContext("2d").drawImage(Vt("world"),0,0,Pt.width,Pt.height),Pt.hidden=!1,Rt=Pt.animate([{opacity:1},{opacity:0}],{duration:540,easing:"ease-in-out"}),Rt.onfinish=()=>{Pt.hidden=!0,Pt.width=1,Pt.height=1}}function zt(k){if(Nt===k)return;_t(k);let dt=it(),mt=dt[k];if(It(dt[Nt]||tt,mt||tt),Nt=k,D=x&&mt?k*l[m]/dt.length:y,J.shot=mt?.shot||null,J.shotTime=0,O=J.orbit=0,X=null,F=[],At=0,Z=-10,C?.cancel(),C=null,!mt)return;let Jt=Kt=>String(Kt).padStart(2,"0");yn("chapterIndex",Jt(k+1)+" / "+Jt(dt.length)),yn("chapterText",mt.text),Ce("chapterCaption",!0),window.matchMedia("(prefers-reduced-motion: reduce)").matches||(C=Vt("chapterCaption").animate([{opacity:0},{opacity:1}],{duration:360,easing:"ease-out"}))}function ie(){if(!(Nt<0||x||pt)){if(!yt()){ue("clock");return}zt(-1),jt.display(R?nt.pins:$h,nt.history),le()}}function _e(){if(wt)return"\u56DE\u5230\u7EAA\u5FF5\u5361";if(Nt<0)return c.street[Number(L)];let k=Nt+1<it().length?"\u4E0B\u4E00\u5E55":yt()?"\u901B\u901B\u5C0F\u9547":"\u53BB\u8D74\u7EA6";return L?"\u5F20\u5F00\u53CC\u624B\uFF0C"+k:k}function le(){if(Li)return;let k=f==="home",dt=f==="final",mt=k||dt;qs.dataset.phase=f,r.hidden=!mt,o.hidden=!mt,Ce("homeActions",k),Ce("endActions",dt),Ce("keepsakes",mt),Ce("explore",mt||!x&&f==="street"),Ce("importGift",!Dt&&!R&&k),Ce("customize",!vt&&k),Ce("personal",!vt),Ce("editCopy",vt),yn("midnight","00:00:00"),Ce("midnight",!x&&f==="fire"),Ce("again",dt),Ce("share",dt||!vt&&(R||JSON.stringify(ot)!==JSON.stringify(Vs()))),Vt("wind").className=vt?"primary":"plain",Vt("wind").lastElementChild.textContent=vt?"\u62C6\u5F00\u793C\u7269":R?"\u9884\u89C8\u6545\u4E8B":"\u62C6\u5F00\u793A\u4F8B\u793C\u7269",Vt("writeBack").textContent=vt?"\u5199\u4E00\u5C01\u56DE\u4FE1":R?"\u4FEE\u6539\u8FD9\u5C01\u4FE1":"\u5236\u4F5C\u5723\u8BDE\u793C\u7269";let Jt=f==="street"&&!x&&Nt<0;if(Ce("pins",Jt),Ce("previous",Jt&&nt.history.length>0),Ce("chapterCaption",Nt>=0&&!pt),Ce("chapterNav",Nt>=0&&!x&&!pt),Vt("chapterBack").disabled=Nt<=0,Ce("still",!x&&["meet","stay"].includes(f)),Ce("elapsed",f==="stay"),Ce("stillNote",f==="stay"),Ce("holdActions",f==="stay"),Ce("meetPrompt",f==="meet"),f==="stay"&&(yn("stillNote",pe()),(bt===null||bt==="hand")&&(be.lastElementChild.textContent=L?"\u5F20\u5F00\u53CC\u624B\uFF0C\u8FCE\u63A5\u5723\u8BDE":"\u6309\u4F4F\uFF0C\u677E\u624B\u65F6\u8FC7\u96F6\u70B9")),f==="meet"&&yn("meetPrompt",{hug:"\u60F3\u62B1\u62B1\u4F60\uFF0C\u53EF\u4EE5\u5417\uFF1F",wish:"\u613F\u671B\u8BB8\u597D\u4E86\u3002\u4F60\u5462\uFF1F",question:tt.line,heart:"\u591A\u51FA\u6765\u7684\u8FD9\u4E00\u79D2\uFF0C\u60F3\u600E\u4E48\u8FC7\uFF1F"}[nt.invite]),Ce("quickOpen",!x&&["gift","wind","enter"].includes(f)),Ce("reset",!mt&&!x),Ce("hands",!x&&!dt&&!!window.HandLens),Ce("snowclock",f==="clock"),Ce("reel",x),qs.classList.toggle("film",x),x||qs.classList.remove("quiet"),Ce("controls",!x&&(!!c[f]||f==="meet"||f==="stay")),mt)if(k)document.querySelector("h1").innerHTML=n,Vt("intro").innerHTML=s,vt?Vt("intro").textContent=(P.to?"\u81F4 "+P.to+`
`:"")+(P.from||"\u6709\u4EBA")+" \u5BC4\u6765\u4E86\u4E00\u4EFD\u5723\u8BDE\u793C\u7269\u3002":R&&(Vt("intro").textContent=(P.to?"\u5199\u7ED9 "+P.to:"\u4F60\u7684\u5723\u8BDE\u4E16\u754C")+`
\u8FD9\u4E00\u79D2\uFF0C\u5DF2\u7ECF\u4E3A\u4F60\u7559\u597D\u3002`),qs.classList.toggle("addressed",R),document.querySelector(".hero .kicker").innerHTML=R?"<i></i>THE 61<sup>ST</sup> SECOND<i></i>":"<i></i>\u4E00\u4EFD\u53EF\u4EE5\u8D70\u8FDB\u53BB\u7684\u5723\u8BDE\u793C\u7269<i></i>",Vt("intro").classList.remove("long"),Vt("personal").querySelector("span").textContent=R?"\u7EE7\u7EED\u521B\u4F5C":"\u5236\u4F5C\u5723\u8BDE\u793C\u7269",Vt("date").innerHTML="DECEMBER <strong>24</strong><i></i>23:59";else{document.querySelector("h1").textContent="\u5723\u8BDE\u5FEB\u4E50",document.querySelector(".hero .kicker").textContent=st?"\u8FD9\u4E00\u79D2\uFF0C\u6211\u4EEC\u8FC7\u4E86 "+rt(st):"THE 61ST SECOND";let Kt=pe();yn("intro",Kt),Vt("intro").classList.toggle("long",Kt.length>32||Kt.split(`
`).length>2),Vt("date").innerHTML="DECEMBER <strong>25</strong><i></i>00:00"}else{let Kt=c[f];Ce("advance",!!Kt),Ce("choices",f==="meet"),Ce("track",!!Kt&&f!=="street"),Kt&&yn("guide",f==="frost"&&nt.ink.length?"\u8865\u4E0A\u53F3\u8FB9\u7684\u534A\u9897\u5FC3":f==="street"?_e():Kt[Number(L)]),Vt("controls").classList.remove("busy","started")}}function pe(){return R?tt.line:"\u53EF\u4F60\u8FD8\u662F\u4E5D\u70B9\u4E94\u5341\u4E5D\u5206\u5C31\u5230\u4E86\u3002"}function ue(k,dt=0){if(zt(-1),q=k==="street"&&it().length>0&&G==="spread",f=k,m=k==="stay"?9:a.indexOf(k),y=dt,p=0,X=null,F=[],A=!1,G="",V=0,U=null,ht=0,u=-1,d=0,Y.clear(),Vt("tip").style.opacity=0,t.clear(),Z=-10,At=0,k==="home"||k==="final"){x=!1,w=!1,M=0,O=0,Ot=0,Ct=1,i.resolution(1);let mt=k==="final";J={...J,wind:+mt,turn:0,inset:0,contact:0,focus:0,arrive:+mt,hug:+mt,orbit:0,clock:+mt},L&&ut(),mt||(J.mode="heart",i.engrave("")),Vt("world").style.filter="",Vt("room").style.filter=""}if(k==="street"&&(!wt&&it().length?x||zt(0):x||jt.display(R?nt.pins:$h,nt.history)),k==="frost"&&e.setInk(nt.ink),(k==="home"||k==="gift")&&(st=0,Ft=null,wt=!1,at=0),k==="clock"&&(wt=!1),k==="meet"&&!x&&(at=0,bt=null),k==="stay"&&(Ft={contact:J.contact,arrive:J.arrive,hug:J.hug},Vt("holdSecond").classList.remove("held"),Vt("holdSecond").lastElementChild.textContent="\u6309\u4F4F\uFF0C\u677E\u624B\u65F6\u8FC7\u96F6\u70B9"),k!=="stay"&&(bt=null),k==="stars"&&!b)try{b=Rm(Vt("galaxy")),b.resize(_,S,v)}catch(mt){console.warn(mt),md("\u65E0\u6CD5\u542F\u52A8\u661F\u7A7A\u6E32\u67D3\u3002\u8BF7\u5173\u95ED\u5176\u4ED6\u5360\u7528\u663E\u5361\u7684\u9875\u9762\uFF0C\u68C0\u67E5\u6D4F\u89C8\u5668\u56FE\u5F62\u52A0\u901F\u540E\u91CD\u8BD5\u3002");return}k==="fire"&&(Vt("midnight").style.opacity=0,E=-1,gt=x?{contact:1,arrive:.674}:{contact:J.contact,arrive:J.arrive,hug:J.hug}),k==="return"&&i.engrave(Ui()),k==="gift"&&(O=0,i.engrave(""),J.mode="heart"),le()}function Xn(k=0){if(!x){if(Nt>=0){Nt+1===it().length?ie():(zt(Nt+1),le());return}if(f==="street"&&wt){wt=!1,ue("final");return}if(f==="clock"&&R&&!nt.ink.length&&nt.invite!=="heart"){ue(nt.invite==="wish"?"stars":"meet");return}if(f==="reply"&&R&&nt.invite!=="wish"){ue("meet");return}if(f==="stay"){ue("fire");return}}m>=0&&ue(a[m+1]||"final",k)}function On(k){f!=="meet"||x||(J.mode=k,ue("stay"))}function Bn(){f==="stay"&&(st=Math.max(.001,st),Xn())}function Ys(){x||f==="home"||f==="final"||(f==="street"?Xn():f==="meet"?On("palm"):c[f]&&(A=!0,X=null,e.stroke(0,0,!1)))}let be=Vt("holdSecond");function ii(k){f!=="stay"||bt!==null||(bt=k,kt=performance.now(),be.classList.add("held"),be.lastElementChild.textContent=k==="hand"?"\u5F20\u5F00\u53CC\u624B\uFF0C\u8FCE\u63A5\u5723\u8BDE":"\u677E\u624B\uFF0C\u8FCE\u63A5\u5723\u8BDE")}function Ke(k,dt=!1){bt===k&&(bt=null,be.classList.remove("held"),be.lastElementChild.textContent="\u6309\u4F4F\uFF0C\u677E\u624B\u65F6\u8FC7\u96F6\u70B9",!dt&&performance.now()-kt>=280&&Bn())}be.onpointerdown=k=>{k.isPrimary&&k.button===0&&(be.setPointerCapture(k.pointerId),ii(k.pointerId))},be.onpointerup=k=>Ke(k.pointerId),be.onpointercancel=be.onlostpointercapture=k=>Ke(k.pointerId,!0),be.oncontextmenu=k=>k.preventDefault(),be.onclick=k=>{k.detail===0&&Bn()},Vt("thaw").onclick=Bn,Vt("linger").onclick=()=>{wt=!0,ue("street")},Vt("wind").onclick=()=>ue("gift"),Vt("quickOpen").onclick=()=>{x||!["gift","wind","enter"].includes(f)||(J.focus=1,J.wind=1,J.inset=1,ue(!it().length&&!yt()?"clock":"street"))},Vt("advance").onclick=Ys,Vt("chapterBack").onclick=()=>{Nt>0&&!x&&!pt&&(zt(Nt-1),le())},Vt("chapterSkip").onclick=ie;for(let k of Vt("choices").children)k.onclick=()=>On(k.dataset.kind);for(let k of["reset","again","exit"])Vt(k).onclick=()=>ue("home");Vt("auto").onclick=()=>{L&&ut(),f==="final"&&ue("home"),x=!0,M=0,h=2.6,w=!1,yn("pause","\u6682\u505C"),ue("gift")};function Di(){x&&(h=M+2.6,qs.classList.remove("quiet"))}for(let k of["pointermove","pointerdown","keydown"])document.addEventListener(k,Di);Vt("pause").onclick=()=>{x&&(w=!w,Di(),yn("pause",w?"\u7EE7\u7EED":"\u6682\u505C"))};for(let k of document.querySelectorAll(".close"))k.onclick=()=>k.closest("dialog").close();let Ui=()=>[P.from,P.to].filter(Boolean).join("  &  ");function Ni({info:k,custom:dt}){i.engrave(Ui());try{let mt=f==="final"&&st>0;return w1({...k,...dt,scene:mt?i.moment():i.square(),duration:mt?rt(st):""})}finally{f==="home"&&i.engrave("")}}let zr=x1(i,{current:()=>({design:ot,base:$,info:P,custom:tt,extra:nt,source:Tt,inbox:vt,authored:R,line:pe()}),commit:k=>{ot=k.design,k.info&&(P=k.info,$=k.base,nt=k.extra,vt=vt&&!k.reply,R=!0,ue("home")),ct(),R&&(hl={info:P,custom:tt}),le(),$t(0)},restore:()=>{Li||(ct(),W(),$t(0))},preview:()=>ue("gift")});kd({draftGift:zr.draftGift,present:()=>({info:P,custom:{...tt,...!R&&f==="final"?{pins:$h,chapters:ud}:{},line:pe()}}),makeCard:Ni,tip:St}),Vt("importGift").onclick=()=>Vt("importFile").click(),Vt("importFile").onchange=async k=>{let dt=k.target.files[0];if(k.target.value="",!dt)return;let mt=await gl(dt).catch(()=>null);if(!mt){St("\u8BF7\u9009\u62E9\u300A\u7B2C61\u79D2\u300B\u5BFC\u51FA\u7684\u4E92\u52A8\u793C\u7269 HTML \u6587\u4EF6\u3002");return}f!=="home"||R||yi()||pd(mt)},pd=k=>{if(hl=k,P=k.info,$=k.custom,ot=Vs(),$.looks)for(let dt of Object.keys(ot))ot[dt]=$[dt]??ot[dt];nt=Zh($),R=!0,vt=!0,ct(),Tt=Fi(P,tt),ue("home"),$t(0)};let Zs=Vt("journeys"),Vr=i.journeys(k=>{pt=!1,!Li&&((f==="home"||f==="street"&&!wt)&&i.engrave(""),Nt>=0&&(It(tt,it()[Nt]),le()),W(),$t(0),Xt=performance.now(),k?(yn("journeyError",k),Zs.showModal()):Vt("explore").focus({preventScroll:!0}))});async function $s(){let k=async Jt=>{try{return!!await navigator.xr?.isSessionSupported("immersive-"+Jt)}catch{return!1}},[dt,mt]=await Promise.all(["ar","vr"].map(k));Ce("arMode",dt),Ce("vrMode",mt),yn("compatibility",dt&&mt?"":"\u5F53\u524D\u6D4F\u89C8\u5668\u6216\u8BBE\u5907\u4E0D\u652F\u6301"+(!dt&&!mt?"\u5E73\u9762\u5B9A\u4F4D\u548C\u5934\u663E\u6A21\u5F0F":dt?"\u5934\u663E\u6A21\u5F0F":"\u5E73\u9762\u5B9A\u4F4D")+"\u3002")}Vt("explore").onclick=()=>{yn("journeyError",""),Zs.showModal(),$s()};for(let k of["ar","vr","camera","tour"])Vt(k+"Mode").onclick=()=>{pt||Li||(L&&ut(),Zs.close(),pt=!0,X=null,Vt("tip").style.opacity=0,Nt>=0&&(It(it()[Nt],tt),le()),i.engrave(Ui()),Vr.start(k,f==="final"||wt?J.mode:"hug"))};window.addEventListener("webglcontextlost",()=>Vr.stop(),!0),Vt("full").onclick=async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{St("\u5F53\u524D\u7A97\u53E3\u4E0D\u652F\u6301\u5168\u5C4F\u3002")}},document.fullscreenEnabled||Ce("full",!1);let yi=()=>pt||!!document.querySelector("dialog[open]");document.addEventListener("keydown",k=>{if(!(Li||yi()||k.repeat)){if(k.key==="Escape"&&!document.fullscreenElement&&f!=="home"){ue("home");return}if(f==="stay"&&k.code==="Space"&&k.target.tagName!=="BUTTON"){k.preventDefault(),ii("keyboard");return}k.code!=="Space"||k.target.tagName==="BUTTON"&&k.target.matches(":focus-visible")||(k.preventDefault(),x?Vt("pause").click():f==="home"?Vt("wind").click():f==="final"?Vt("again").click():Ys())}}),document.addEventListener("keyup",k=>{k.code==="Space"&&Ke("keyboard")});function xi(k,dt,mt,Jt){if(A||(f==="frost"&&e.stroke(k,dt,mt),!mt))return;let Kt=k-Jt.x,se=dt-Jt.y,Wt=Math.hypot(Kt*_,se*S);if(f==="stay"&&(at=Math.max(-.43,Math.min(.43,at+Kt*1.16))),f==="gift"&&(p+=Wt/(Math.min(_,S)*.2)),f==="wind"&&(p+=Wt/(Math.min(_,S)*.89)),f==="enter"&&(p+=Math.max(0,-se)*4),f==="street"&&(O=sn((O+Kt*1.55+.92)/1.84)*1.84-.92,F.push([k,dt]),F.length>600&&F.shift()),f==="frost"){let fe=Math.min(.27*_,.214*S);for(let oe=0;oe<=28;oe++){let[Ne,Ze]=e.guideAt(oe/28);Math.hypot((Ne-k)*_,(Ze-dt)*S)<.245*fe&&Y.add(oe)}p=Math.max(p,sn(Y.size/25))}if(f==="stars"){let fe=1-Math.min(1,Math.abs(k-.5)/.25);p=Math.max(p,fe>.88?1:fe)}}function I(k,dt){Et.x=k*2-1,Et.y=dt*2-1,x||t.trail(k,dt)}Xs.addEventListener("pointerdown",k=>{if(X||!k.isPrimary||x||A||yi()||k.target.closest("button")||k.button!==0)return;let dt=k.clientX/_,mt=k.clientY/S;if(f==="home"){let{cx:Jt,cy:Kt,r:se}=i.lens;(Math.hypot(k.clientX-Jt,k.clientY-Kt)<se*1.43||k.clientX>Jt&&Math.abs(k.clientY-Kt)<se)&&ue("gift");return}if(f==="final"){t.burst(dt,mt,"heart");return}f==="stars"&&(Math.abs(Math.abs(dt-.5)-.25*(1-p))>.15||Math.abs(mt-.45)>.25)||(X={x:dt,y:mt,x0:dt,y0:mt,id:k.pointerId},F=[[dt,mt]],Xs.setPointerCapture(k.pointerId),xi(dt,mt,!0,X),I(dt,mt))}),Xs.addEventListener("pointermove",k=>{if(yi()||x||k.target.closest("button"))return;let dt=k.clientX/_,mt=k.clientY/S;I(dt,mt),Math.hypot(k.movementX,k.movementY)>8&&(et=.85,f==="street"&&g-lt>.35&&(t.wind(),lt=g)),X?.id===k.pointerId&&(xi(dt,mt,!0,X),X.x=dt,X.y=mt)});function K(){if(F.length>9){let[k,dt]=F[0],mt=F.at(-1),Jt=Math.hypot(k-mt[0],dt-mt[1])<.13,Kt=F.map(Wt=>Wt[1]),se=F.map(Wt=>Wt[0]);Jt&&Math.max(...Kt)-Math.min(...Kt)>.09&&Math.max(...se)-Math.min(...se)>.05&&(Math.max(...Kt)+Math.min(...Kt)>.99?(Z=g,t.burst(.5,.64,"heart")):t.stars())}F=[]}function ft(k){!X||X.id!==k.pointerId||(f==="street"&&k.type==="pointerup"&&K(),xi(0,0,!1,X),X=null,Vt("controls").classList.remove("busy"))}Xs.addEventListener("pointerup",ft),Xs.addEventListener("pointercancel",ft),Xs.addEventListener("lostpointercapture",ft),window.addEventListener("blur",()=>{bt!==null&&Ke(bt,!0),X=null,e.stroke(0,0,!1),Q=null,G="",U=null}),Xs.addEventListener("pointerleave",()=>{X||(Et={x:0,y:0})}),Xs.addEventListener("wheel",k=>{f==="enter"&&!x&&(p+=Math.abs(k.deltaY)/500)},{passive:!0});function ut(){bt==="hand"&&Ke("hand",!0),q=!1,L=!1,z++,window.HandLens?.stop(),H=[],U=null,Q=null,V=0,G="",N=-10,e.stroke(0,0,!1),cl.setAttribute("aria-pressed","false"),cl.querySelector("span").textContent="\u624B\u52BF\u4E92\u52A8",le()}cl.onclick=()=>{L?(ut(),Vt("tip").style.opacity=0):Vt("gesture").showModal()},Vt("enable").onclick=async()=>{Vt("gesture").close();let k=++z;L=!0,cl.setAttribute("aria-pressed","true"),cl.querySelector("span").textContent="\u5173\u95ED\u624B\u52BF",le(),St("\u6B63\u5728\u5F00\u542F\u6444\u50CF\u5934\u2026",8e3);let dt=mt=>{Li||k!==z||(ut(),St(mt?.message||"\u6444\u50CF\u5934\u4E0D\u53EF\u7528\uFF0C\u4ECD\u53EF\u7528\u9F20\u6807\u7EE7\u7EED\u3002",4300))};try{await window.HandLens.start(mt=>{k===z&&Ut(mt)},dt),k===z&&(Vt("tip").style.opacity=0)}catch(mt){dt(mt)}},window.addEventListener("pagehide",()=>{L&&ut()});let Q=null;function Ut(k){if(!L||yi()||x||X||A)return;let dt=Math.min(.126,g-N);if(N=g,H=k.hands,!k.present){e.stroke(0,0,!1),Q=null,U=null,V=0,G="",N=-10,F=[],q=!1;return}let{x:mt,y:Jt,open:Kt,pinch:se,hands:Wt,angle:fe,heart:oe}=k,Ne=Q||{x:mt,y:Jt};t.trail(mt,Jt,!0,se),Et.x=mt*2-1,Et.y=Jt*2-1;let Ze=Wt.length>1?Math.hypot(Wt[1].x-mt,Wt[1].y-Jt):1,Me=oe?"heart":Wt.length>1&&Ze<.16?"hug":Wt.length>1&&Ze>.43?"spread":se?"pinch":Kt?"palm":"point";if(G===Me?V+=dt:(G=Me,V=0),f==="home"&&se&&V>.46)ue("gift");else if(f==="gift"&&se)xi(mt,Jt,!0,Ne);else if(f==="wind"&&se){let ze=fe-(U??fe);p+=Math.abs(Math.atan2(Bt(ze),Yt(ze)))/2.43+dt*.084,xi(mt,Jt,!0,Ne)}else if(f==="enter"&&(Kt||Me==="spread"))p+=dt*1.45;else if(f==="street"){if(O=(mt-.5)*1.35,Me!=="spread"&&(q=!1),Nt<0&&jt.hover(mt*_,Jt*S,se,dt))return;se?(F.push([mt,Jt]),F.length>600&&F.shift()):F.length&&K(),Math.abs(mt-Ne.x)>.038&&(t.wind(),et=.76),Me==="spread"&&V>.85&&!q&&(q=!0,Xn())}else f==="frost"?xi(mt,Jt,!Kt,Ne):f==="stars"?Wt.length>1?(ht=Math.max(ht,Ze),(ht>.24||oe)&&(p=Math.max(p,sn(1-(Ze-.098)/Math.max(.2,ht-.098))))):se&&xi(mt,Jt,!0,Ne):f==="meet"&&V>.54&&["heart","hug","palm"].includes(Me)?(On(Me),ii("hand")):f==="stay"&&((Me==="pinch"||Me==="hug"||Me==="heart")&&V>.35&&ii("hand"),bt==="hand"&&y>.65&&V>.48&&(Me==="spread"||Me==="point"||Me==="palm"&&J.mode!=="palm")?Ke("hand"):bt===null&&y>.65&&Me==="spread"&&V>.65&&Bn());U=se?fe:null,Q={x:mt,y:Jt}}function Ht(k){let[dt,mt]=e.guideAt(k);e.stroke(dt,mt,!0),t.trail(dt,mt)}function $t(k){if(g+=k,y+=k,x){for(M+=k;m>=0&&y>=l[m];)Xn(y-l[m]);let ze=Math.min(90,Math.floor(M));if(yn("reelTime",Math.floor(ze/60)+":"+String(ze%60).padStart(2,"0")+" / 1:30"),x){if(f==="street"&&it().length){let we=Math.min(it().length-1,Math.floor(y*it().length/l[m]));we!==Nt&&(zt(we),le())}p=Qt((y/l[m]-.12)/.75),qs.classList.toggle("quiet",M>h&&!document.querySelector("#reel :focus-visible, header :focus-visible"))}}else if(m!==-1){A&&(p+=k*(f==="wind"?.48:f==="frost"?.52:.82)),X&&["wind","gift","enter"].includes(f)&&(p+=k*(f==="wind"?.35:.64)),f==="stars"&&p>.01&&(p+=k*(p>.66?.26:.052)),f==="wind"&&L&&H.length&&G==="pinch"&&g-N<.22&&(p+=k*.1),p=sn(p);let ze=Lt[f];(ze&&y>=ze||p>=1&&c[f]&&f!=="street")&&Xn()}if(H.length&&g-N>.6&&(H=[],Q=null,U=null,V=0,G="",q=!1,e.stroke(0,0,!1)),Li)return;let dt=m>=0;f==="stay"&&(yn("elapsed",st<1?"0 \u79D2":rt(st)),be.classList.toggle("held",bt!==null));let mt=dt?sn(y/(x?l[m]:Lt[f]||1)):0,Jt=m>=4&&m<=9&&(m!==4||y>=2.65);Jt||(J.snowTime+=k),J.pulse=Jt?0:et,et*=Math.exp(-k*2.48),x?J.look.x=J.look.y=0:(J.look.x=Se(J.look.x,Et.x,1-Math.exp(-k*3.7)),J.look.y=Se(J.look.y,Et.y,1-Math.exp(-k*4)));let Kt=Qt(p);if(J.clockView=f==="clock"?Qt(y/1.04)*(1-Qt((mt-.78)/.22)):0,dt){let ze=f==="gift"?Qt(y/.95):f==="return"?1-Qt((mt-.3)/.7):1,we=m<1?0:m===1?Kt:1,Rn=m<2?0:m===2?Kt:f==="return"?1-Qt((mt-.08)/.8):1;J.focus=x?ze:Math.min(ze,J.focus+k*2.2),J.wind=x?we:Math.min(we,J.wind+k*1.9),J.inset=x||Nt>=0?Rn:Math.min(Rn,J.inset+k*1.48),Nt>=0&&(J.shotTime=Math.max(0,y-D));let ln=0;f==="street"?ln=x&&Nt<0?.63*Bt(mt*Zt):O:f==="clock"?ln=-Bt(Math.PI*mt)*.54:f==="stay"?ln=at:f==="fire"&&(ln=Bt(Math.PI*mt)*.29),J.orbit=Se(J.orbit,ln,1-Math.exp(-k*3)),J.contact=m<9?0:f==="meet"?Qt(y/3.2):f==="fire"?Se(gt.contact,1,Qt(y/1.42))-.23*Qt(mt):.77*(1-Qt(mt*1.55)),J.arrive=m<9?0:f==="meet"?.674*Qt(y/3):f==="fire"?Se(gt.arrive,1,Qt(y/1.45)):1,J.hug=m<10?0:m===10?Qt(y/1.5):1,f==="stay"&&(J.contact=Se(Ft.contact,1,Qt(y/1.38)),J.arrive=Se(Ft.arrive,1,Qt(y/1.5)),J.hug=J.mode==="wait"?0:Qt((y-.3)/1.36)),f==="fire"&&!x&&(J.hug=J.mode==="wait"?0:Se(gt.hug,1,Qt(y/.95))),J.clock=m<4?0:m===4?.975*Qt(y/2.65):m<10?.975:1,(f==="wind"||f==="enter"||m>=3&&!Jt)&&(J.turn+=k*.54*(f==="wind"?Qt((Kt-.5)/.22):1),m===11&&(J.turn=Se(J.turn,Math.round(J.turn/Zt)*Zt,Qt(mt))))}if(J.mode==="wait"&&(J.hug=0),f==="street"&&wt&&(J.arrive=1,J.hug=J.mode==="wait"?0:1),J.bow=f==="gift"?Qt(p):1,J.roses=f==="street"&&g-Z<7?g-Z:-1,J.dim=f==="gift"?Qt(y/.85):f==="wind"?1-Qt((Kt-.26)/.27):0,J.keyClick=f==="enter"?Qt((y-.15)/.45):f==="return"?1+Qt((mt-.86)/.12):f==="final"?2:m>=3?1:0,J.snowLevel=f==="wind"?Qt((Kt-.68)/.18):f==="gift"?1-J.dim:1,f==="clock"&&(yn("snowclock",y<.85?"23:59:57":y<1.75?"23:59:58":y<2.65?"23:59:59":"23:59:60"),Vt("snowclock").style.opacity=Qt(y/.45)*(1-Qt((mt-.74)/.23))),f==="fire"){Vt("midnight").style.opacity=x?0:Qt(y/.25)*(1-Qt((y-1.52)/.58));let ze=Math.floor(y/1.17);if(y>1.12&&E!==ze){E=ze;let we=ze-1;t.burst([.5,.24,.79,.32,.69][we%5]??.5,[.32,.27,.31,.48,.25][we%5]??.32,J.mode==="heart"||we===0?"heart":"star")}}if(!x&&c[f]){let ze=Vt("controls");L&&g-N<.25&&p>d&&(u=y),d=p;let we=A||!!X||L&&y-u<.35;ze.classList.toggle("busy",we),ze.classList.toggle("started",p>0),Vt("track").firstElementChild.style.width=p*100+"%"}let se=f==="frost"||f==="reply",Wt=0,fe=0;se&&(Wt=f==="reply"?1-Qt((mt-.78)/.22):Qt(y/.82),f==="frost"&&(x||A)&&p>.001&&Ht(p),e.draw(g,f==="reply"?Qt(y/2.5):-1)),Vt("frost").style.opacity=Wt,(f==="stars"||f==="bloom")&&(fe=f==="stars"?Qt(y/.88):1-Qt((mt-.85)/.15)),f==="reply"&&(fe=Qt((mt-.77)/.23)),f==="stars"&&(fe=1),Vt("night").style.opacity=fe;let oe=f==="stars"||f==="bloom";Vt("galaxy").style.opacity=oe?fe:0,oe&&b.draw(g,f==="bloom"?1:p,f==="bloom"?sn(y/5):0);let Ne=!!c[f]||f==="meet"||f==="stay";Vt("shade").style.opacity=dt?f==="clock"?.72:!x&&Ne?.84:.16:0,Vt("world").style.filter=se?"blur("+Math.round(Wt*6)+"px) brightness(.76)":f==="clock"&&y>=2.65?"saturate(.56) brightness(.72)":"",(!oe||fe<.999)&&i.render(J),f==="street"&&!x&&Nt<0&&jt.render(i.pins());let Ze=f==="street"&&!x&&(X||H.find(ze=>ze.pinch||ze.open));At=Ze?At+k:0;let Me=f==="clock"?Math.min(.9,y-1.75):f==="fire"?.9+y:f==="meet"||f==="stay"?.9:0;t.draw({time:g,snow:tt.snow,burstTime:Me,frozen:Jt,weather:J.snowTime,phase:f,wind:J.wind,inset:J.inset,galaxy:fe,screenHands:H,recipient:P.to,age:y,mode:J.mode,hold:Ze,gripTime:At})}let Xt=performance.now();function j(k){if(Li)return;if(requestAnimationFrame(j),document.hidden||w||yi()){Xt=k;return}if((f==="home"||f==="final")&&!L&&k-Xt<30)return;let dt=Math.max(0,(k-Xt)/1e3);Xt=k,!x&&f==="stay"&&(st+=dt),m>=0&&f!=="frost"&&f!=="reply"&&f!=="stars"&&f!=="bloom"&&Ct>.65&&dt<.15&&(Ot=dt>.045?Ot+1:Math.max(0,Ot-2),Ot>55&&(Ot=0,Ct=Math.max(.65,Ct*.82),i.resolution(Ct))),$t(x?dt:Math.min(.16,dt))}let xt;window.addEventListener("resize",()=>{clearTimeout(xt),xt=setTimeout(()=>{!pt&&!Li&&!Vt("studio").open&&(W(),$t(0))},105)}),document.addEventListener("visibilitychange",()=>{Xt=performance.now(),document.hidden&&L&&ut()}),W(),le(),$t(0),Xt=performance.now(),requestAnimationFrame(j)}VM();Cd(i=>{Li?(hl=i,_l(i)):pd(i)});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
}
runWinterStory();
