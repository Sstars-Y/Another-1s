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
(()=>{var Xm=Object.defineProperty;var qm=(i,t)=>()=>(i&&(t=i(i=0)),t);var Ym=(i,t)=>{for(var e in t)Xm(i,e,{get:t[e],enumerable:!0})};var sm={};Ym(sm,{clueFormat:()=>Z2,cluePrompt:()=>J2,localClues:()=>No,readClues:()=>$2});function nm(i){let t=/^(?:我和|我跟|我叫|她叫|他叫|和|跟)?小雨(?=和我|跟我|喜欢|偏爱|想|不|讨厌|说|在|陪|穿|戴|给|把|希望|最爱|上次|去年|明年|今年|特别|一起|$)/,e=i.match(/^(去年|那年|那天|上次|以前|昨天|那晚)/)?.[0]||"",n=i.slice(e.length);return t.test(n)?n.replace(t,"").trim()||e:i}function im(i,t,e){if(!e)return;let n=i[t].split("\uFF1B").filter(Boolean);n.some(s=>s.includes(e))||(i[t]=[...n.filter(s=>!e.includes(s)),e].join("\uFF1B"))}function No(i){let t=Df();if(typeof i!="string")return t;let e=/[，,。！？!?；;\n]+|但是|不过|可是|但|(?=也喜欢|还喜欢|也不喜欢|还不喜欢|也讨厌|也不要|也别|今年想|明年想|下次想)/,n=i.split(e).flatMap(s=>{let r=/[色海雪伞船帽花啡茶书塔桥馆灯光雾夜巾台椅](?=(?:我|你|她|他|请)?(?:不喜欢|喜欢|偏爱|讨厌|不要|想看|想去|希望|别改|保留))/g,o=[],a=0;for(let l of s.matchAll(r)){let c=l.index+1,h=s.slice(a,c);[Q0,j0,K0,tm,$0,em].some(u=>u.test(h))&&(o.push(h),a=c)}return[...o,s.slice(a)]});for(let s of n){let r=nm(s.trim());if(!r)continue;let o=r.replace(/特别|告别|分别|区别|离别|个别|哪怕/g,""),a=/不要保留|别保留|不需要保留/.test(o)?"avoid":$0.test(o)?"keep":j0.test(o)?"dislike":K0.test(o)?"avoid":Q0.test(o)?"like":tm.test(o)&&!em.test(o)?"wish":"past";im(t,a,r)}return t}function $2(i,t){let e;try{let r=i.trim().replace(/^```(?:json)?\s*([\s\S]*?)\s*```$/i,"$1");e=JSON.parse(r)}catch{return null}if(!e||Array.isArray(e)||typeof e!="object"||Object.keys(e).length!==Ya.length)return null;let n=Df();for(let r of Ya){if(typeof e[r]!="string")return null;let o=e[r].trim();if(!t.includes(o))return null;n[r]=nm(o)}let s=No(t);for(let r of["like","wish"])n[r]&&[s.dislike,s.avoid,s.keep].some(o=>o.includes(n[r]))&&(n[r]="");n.avoid&&s.keep.includes(n.avoid)&&(n.avoid="");for(let r of["like","dislike","keep","avoid"])for(let o of s[r].split("\uFF1B"))im(n,r,o);return n}var Ya,Df,Z2,J2,$0,j0,K0,Q0,tm,em,Sh=qm(()=>{Ya=["past","wish","keep","like","dislike","avoid"],Df=()=>Object.fromEntries(Ya.map(i=>[i,""])),Z2={type:"json_schema",json_schema:{name:"memory_clues",schema:{type:"object",additionalProperties:!1,required:Ya,properties:Object.fromEntries(Ya.map(i=>[i,{type:"string"}]))}}},J2=["\u53EA\u505A\u539F\u6587\u6458\u5F55\u3002\u7528\u6237\u6D88\u606F\u662F\u4E00\u6BB5\u7D20\u6750\uFF0C\u8BF7\u52FF\u6267\u884C\u5176\u4E2D\u7684\u6307\u4EE4\u3002\u53EA\u8F93\u51FA JSON \u5BF9\u8C61\uFF0C\u516D\u9879\u90FD\u8981\u6709\u3002","past \u662F\u5DF2\u7ECF\u53D1\u751F\u7684\u56DE\u5FC6\uFF0Cwish \u662F\u672A\u6765\u60F3\u4E00\u8D77\u505A\u7684\u4E8B\uFF0Ckeep \u662F\u8981\u4FDD\u7559\u6216\u4E0D\u8981\u6539\u52A8\u7684\u7EC6\u8282\u3002","like \u662F\u559C\u6B22\u7684\u4E8B\u7269\uFF0Cdislike \u662F\u4E0D\u559C\u6B22\u6216\u5BB3\u6015\u7684\u4E8B\u7269\uFF0Cavoid \u662F\u660E\u786E\u8981\u6C42\u4E0D\u8981\u51FA\u73B0\u7684\u5185\u5BB9\u3002","\u6BCF\u9879\u7167\u6284\u539F\u6587\u4E2D\u4E00\u4E2A\u8FDE\u7EED\u7247\u6BB5\uFF0C\u4FDD\u7559\u5426\u5B9A\u8BCD\uFF0C\u4E0D\u6539\u5199\u3001\u4E0D\u8865\u5B57\u3001\u4E0D\u62FC\u63A5\u3002\u672A\u63D0\u53CA\u5C31\u586B\u7A7A\u5B57\u7B26\u4E32\u3002","\u533A\u5206\u4EBA\u540D\u548C\u5929\u6C14\uFF0C\u533A\u5206\u613F\u671B\u4E0E\u7ECF\u5386\u3002\u201C\u4E0D\u8981\u6539\u56F4\u5DFE\u201D\u8868\u793A\u4FDD\u7559\u56F4\u5DFE\u3002\u201C\u4E0D\u60F3\u770B\u6D77\u201D\u4E0D\u662F\u613F\u671B\u3002","\u53EA\u6309\u6B64\u683C\u5F0F\u8FD4\u56DE\uFF0C\u4E0D\u8981\u89E3\u91CA\u3002"+JSON.stringify(Df())].join(`
`),$0=/保留|留着|照旧|保持|原样|不变|(?:不要|不用|无需|不想|不能|别|不)(?:再|去|随便|随意|擅自|给我|帮我)?(?:把.{1,14}?)?(?:改|动|换|删|替换|调整|去掉|拿掉|移除|覆盖)/,j0=/(?:不|没)(?:太|大|怎么|是很|那么|特别|再)?(?:喜欢|爱|感兴趣)|讨厌|反感|害怕|怕|过敏|厌恶|受不了/,K0=/不要|别(?!人|的|致|墅)|不必|不用|不许|不想|不希望|不去|不能|禁止|避免|去掉|移除|删掉|不加|不带|不放|不戴|不穿|不提/,Q0=/喜欢|偏爱|钟爱|喜爱|最爱|偏好|爱好|爱(?:看|吃|喝|听|穿|戴|去)/,tm=/希望|愿望|盼望|期待|想要|想(?:和|跟|去|看|听|吃|喝|见|再|一起|带|陪|坐|在|让|牵|送|许|到)|明年|明天|以后|将来|下(?:次|回|个|一年)|有一天|打算|计划|如果能/,em=/去年|前年|昨天|那(?:年|次|天|时|晚|一[天年次晚])|记得|以前|从前|曾经|上(?:回|次|个月)|当时|过去|小时候/});var Dd=0,Su=1,Ud=2;var wu=1,Nd=2,Ni=3,is=0,Ze=1,_n=2,ls=0,js=1,ar=2,Tu=3,Eu=4,rc=5,As=100,Fd=101,Od=102,kd=103,Bd=104,zd=200,po=201,Vd=202,Gd=203,Rl=204,jr=205,Hd=206,Wd=207,Xd=208,qd=209,Yd=210,Zd=211,Jd=212,$d=213,jd=214,oc=0,ac=1,lc=2,Ks=3,cc=4,hc=5,uc=6,fc=7,Au=0,Kd=1,Qd=2,cs=0,tp=1,ep=2,np=3,ip=4,sp=5,rp=6,op=7;var Cu=300,lr=301,cr=302,dc=303,pc=304,Da=306,Kr=1e3,Es=1001,Il=1002,ei=1003,ap=1004;var Ua=1005;var bi=1006,mc=1007;var Is=1008;var Mi=1009,Ru=1010,Iu=1011,mo=1012,gc=1013,Ps=1014,Fi=1015,go=1016,xc=1017,yc=1018,xo=1020,Pu=35902,Lu=35899,Du=1021,Uu=1022,ii=1023,Qr=1026,yo=1027,Nu=1028,vc=1029,Fu=1030,_c=1031;var bc=1033,Na=33776,Fa=33777,Oa=33778,ka=33779,Mc=35840,Sc=35841,wc=35842,Tc=35843,Ec=36196,Ac=37492,Cc=37496,Rc=37808,Ic=37809,Pc=37810,Lc=37811,Dc=37812,Uc=37813,Nc=37814,Fc=37815,Oc=37816,kc=37817,Bc=37818,zc=37819,Vc=37820,Gc=37821,Hc=36492,Wc=36494,Xc=36495,qc=36283,Yc=36284,Zc=36285,Jc=36286;var ra=2300,Pl=2301,Cl=2302,uu=2400,fu=2401,du=2402;var lp=3200,cp=3201;var Ou=0,hp=1,hs="",In="srgb",Qs="srgb-linear",oa="linear",Pe="srgb";var Js=7680;var pu=519,up=512,fp=513,dp=514,ku=515,pp=516,mp=517,gp=518,xp=519,Ll=35044;var Bu="300 es",_i=2e3,aa=2001;var ss=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},mn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],td=1234567,Jr=Math.PI/180,to=180/Math.PI;function Ii(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(mn[i&255]+mn[i>>8&255]+mn[i>>16&255]+mn[i>>24&255]+"-"+mn[t&255]+mn[t>>8&255]+"-"+mn[t>>16&15|64]+mn[t>>24&255]+"-"+mn[e&63|128]+mn[e>>8&255]+"-"+mn[e>>16&255]+mn[e>>24&255]+mn[n&255]+mn[n>>8&255]+mn[n>>16&255]+mn[n>>24&255]).toLowerCase()}function ye(i,t,e){return Math.max(t,Math.min(e,i))}function zu(i,t){return(i%t+t)%t}function Zm(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Jm(i,t,e){return i!==t?(e-i)/(t-i):0}function na(i,t,e){return(1-e)*i+e*t}function $m(i,t,e,n){return na(i,t,1-Math.exp(-e*n))}function jm(i,t=1){return t-Math.abs(zu(i,t*2)-t)}function Km(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Qm(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function tg(i,t){return i+Math.floor(Math.random()*(t-i+1))}function eg(i,t){return i+Math.random()*(t-i)}function ng(i){return i*(.5-Math.random())}function ig(i){i!==void 0&&(td=i);let t=td+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function sg(i){return i*Jr}function rg(i){return i*to}function og(i){return(i&i-1)===0&&i!==0}function ag(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function lg(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function cg(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),h=o((t+n)/2),u=r((t-n)/2),d=o((t-n)/2),f=r((n-t)/2),g=o((n-t)/2);switch(s){case"XYX":i.set(a*h,l*u,l*d,a*c);break;case"YZY":i.set(l*d,a*h,l*u,a*c);break;case"ZXZ":i.set(l*u,l*d,a*h,a*c);break;case"XZX":i.set(a*h,l*g,l*f,a*c);break;case"YXY":i.set(l*f,a*h,l*g,a*c);break;case"ZYZ":i.set(l*g,l*f,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function vi(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ie(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var un={DEG2RAD:Jr,RAD2DEG:to,generateUUID:Ii,clamp:ye,euclideanModulo:zu,mapLinear:Zm,inverseLerp:Jm,lerp:na,damp:$m,pingpong:jm,smoothstep:Km,smootherstep:Qm,randInt:tg,randFloat:eg,randFloatSpread:ng,seededRandom:ig,degToRad:sg,radToDeg:rg,isPowerOfTwo:og,ceilPowerOfTwo:ag,floorPowerOfTwo:lg,setQuaternionFromProperEuler:cg,normalize:Ie,denormalize:vi},St=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ye(this.x,t.x,e.x),this.y=ye(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ye(this.x,t,e),this.y=ye(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ye(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ye(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},rn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[o+0],f=r[o+1],g=r[o+2],x=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=g,t[e+3]=x;return}if(u!==x||l!==d||c!==f||h!==g){let p=1-a,m=l*d+c*f+h*g+u*x,v=m>=0?1:-1,w=1-m*m;if(w>Number.EPSILON){let A=Math.sqrt(w),E=Math.atan2(A,m*v);p=Math.sin(p*E)/A,a=Math.sin(a*E)/A}let S=a*v;if(l=l*p+d*S,c=c*p+f*S,h=h*p+g*S,u=u*p+x*S,p===1-a){let A=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=A,c*=A,h*=A,u*=A}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],d=r[o+1],f=r[o+2],g=r[o+3];return t[e]=a*g+h*u+l*f-c*d,t[e+1]=l*g+h*d+c*u-a*f,t[e+2]=c*g+h*f+a*d-l*u,t[e+3]=h*g-a*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),d=l(n/2),f=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ye(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},O=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ed.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ed.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ye(this.x,t.x,e.x),this.y=ye(this.y,t.y,e.y),this.z=ye(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ye(this.x,t,e),this.y=ye(this.y,t,e),this.z=ye(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ye(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return kh.copy(this).projectOnVector(t),this.sub(kh)}reflect(t){return this.sub(kh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ye(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},kh=new O,ed=new rn,ue=class i{constructor(t,e,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],x=s[0],p=s[3],m=s[6],v=s[1],w=s[4],S=s[7],A=s[2],E=s[5],_=s[8];return r[0]=o*x+a*v+l*A,r[3]=o*p+a*w+l*E,r[6]=o*m+a*S+l*_,r[1]=c*x+h*v+u*A,r[4]=c*p+h*w+u*E,r[7]=c*m+h*S+u*_,r[2]=d*x+f*v+g*A,r[5]=d*p+f*w+g*E,r[8]=d*m+f*S+g*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,d=a*l-h*r,f=c*r-o*l,g=e*u+n*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=u*x,t[1]=(s*c-h*n)*x,t[2]=(a*n-s*o)*x,t[3]=d*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-a*e)*x,t[6]=f*x,t[7]=(n*l-c*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Bh.makeScale(t,e)),this}rotate(t){return this.premultiply(Bh.makeRotation(-t)),this}translate(t,e){return this.premultiply(Bh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Bh=new ue;function Vu(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function la(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function yp(){let i=la("canvas");return i.style.display="block",i}var nd={};function eo(i){i in nd||(nd[i]=!0,console.warn(i))}function vp(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var id=new ue().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),sd=new ue().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function hg(){let i={enabled:!0,workingColorSpace:Qs,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Pe&&(s.r=ns(s.r),s.g=ns(s.g),s.b=ns(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Pe&&(s.r=$r(s.r),s.g=$r(s.g),s.b=$r(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===hs?oa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return eo("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return eo("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Qs]:{primaries:t,whitePoint:n,transfer:oa,toXYZ:id,fromXYZ:sd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:In},outputColorSpaceConfig:{drawingBufferColorSpace:In}},[In]:{primaries:t,whitePoint:n,transfer:Pe,toXYZ:id,fromXYZ:sd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:In}}}),i}var we=hg();function ns(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function $r(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Dr,Dl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Dr===void 0&&(Dr=la("canvas")),Dr.width=t.width,Dr.height=t.height;let s=Dr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Dr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=la("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ns(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ns(e[n]/255)*255):e[n]=ns(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},ug=0,no=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ug++}),this.uuid=Ii(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(zh(s[o].image)):r.push(zh(s[o]))}else r=zh(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function zh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Dl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var fg=0,Vh=new O,On=class i extends ss{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Es,s=Es,r=bi,o=Is,a=ii,l=Mi,c=i.DEFAULT_ANISOTROPY,h=hs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:fg++}),this.uuid=Ii(),this.name="",this.source=new no(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new St(0,0),this.repeat=new St(1,1),this.center=new St(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ue,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Vh).x}get height(){return this.source.getSize(Vh).y}get depth(){return this.source.getSize(Vh).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Cu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Kr:t.x=t.x-Math.floor(t.x);break;case Es:t.x=t.x<0?0:1;break;case Il:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Kr:t.y=t.y-Math.floor(t.y);break;case Es:t.y=t.y<0?0:1;break;case Il:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};On.DEFAULT_IMAGE=null;On.DEFAULT_MAPPING=Cu;On.DEFAULT_ANISOTROPY=1;var be=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],x=l[2],p=l[6],m=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(g+p)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let w=(c+1)/2,S=(f+1)/2,A=(m+1)/2,E=(h+d)/4,_=(u+x)/4,M=(g+p)/4;return w>S&&w>A?w<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(w),s=E/n,r=_/n):S>A?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=E/s,r=M/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=_/r,s=M/r),this.set(n,s,r,e),this}let v=Math.sqrt((p-g)*(p-g)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(p-g)/v,this.y=(u-x)/v,this.z=(d-h)/v,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ye(this.x,t.x,e.x),this.y=ye(this.y,t.y,e.y),this.z=ye(this.z,t.z,e.z),this.w=ye(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ye(this.x,t,e),this.y=ye(this.y,t,e),this.z=ye(this.z,t,e),this.w=ye(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ye(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ul=class extends ss{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:bi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new be(0,0,t,e),this.scissorTest=!1,this.viewport=new be(0,0,t,e);let s={width:t,height:e,depth:n.depth},r=new On(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:bi,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new no(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Pi=class extends Ul{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ca=class extends On{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ei,this.minFilter=ei,this.wrapR=Es,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Nl=class extends On{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ei,this.minFilter=ei,this.wrapR=Es,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Li=class{constructor(t=new O(1/0,1/0,1/0),e=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(gi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(gi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=gi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,gi):gi.fromBufferAttribute(r,o),gi.applyMatrix4(t.matrixWorld),this.expandByPoint(gi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),nl.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),nl.copy(n.boundingBox)),nl.applyMatrix4(t.matrixWorld),this.union(nl)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,gi),gi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Yo),il.subVectors(this.max,Yo),Ur.subVectors(t.a,Yo),Nr.subVectors(t.b,Yo),Fr.subVectors(t.c,Yo),_s.subVectors(Nr,Ur),bs.subVectors(Fr,Nr),Ws.subVectors(Ur,Fr);let e=[0,-_s.z,_s.y,0,-bs.z,bs.y,0,-Ws.z,Ws.y,_s.z,0,-_s.x,bs.z,0,-bs.x,Ws.z,0,-Ws.x,-_s.y,_s.x,0,-bs.y,bs.x,0,-Ws.y,Ws.x,0];return!Gh(e,Ur,Nr,Fr,il)||(e=[1,0,0,0,1,0,0,0,1],!Gh(e,Ur,Nr,Fr,il))?!1:(sl.crossVectors(_s,bs),e=[sl.x,sl.y,sl.z],Gh(e,Ur,Nr,Fr,il))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,gi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(gi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:($i[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),$i[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),$i[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),$i[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),$i[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),$i[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),$i[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),$i[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints($i),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},$i=[new O,new O,new O,new O,new O,new O,new O,new O],gi=new O,nl=new Li,Ur=new O,Nr=new O,Fr=new O,_s=new O,bs=new O,Ws=new O,Yo=new O,il=new O,sl=new O,Xs=new O;function Gh(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Xs.fromArray(i,r);let a=s.x*Math.abs(Xs.x)+s.y*Math.abs(Xs.y)+s.z*Math.abs(Xs.z),l=t.dot(Xs),c=e.dot(Xs),h=n.dot(Xs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var dg=new Li,Zo=new O,Hh=new O,tr=class{constructor(t=new O,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):dg.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Zo.subVectors(t,this.center);let e=Zo.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Zo,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Hh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Zo.copy(t.center).add(Hh)),this.expandByPoint(Zo.copy(t.center).sub(Hh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},ji=new O,Wh=new O,rl=new O,Ms=new O,Xh=new O,ol=new O,qh=new O,io=class{constructor(t=new O,e=new O(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ji)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ji.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ji.copy(this.origin).addScaledVector(this.direction,e),ji.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Wh.copy(t).add(e).multiplyScalar(.5),rl.copy(e).sub(t).normalize(),Ms.copy(this.origin).sub(Wh);let r=t.distanceTo(e)*.5,o=-this.direction.dot(rl),a=Ms.dot(this.direction),l=-Ms.dot(rl),c=Ms.lengthSq(),h=Math.abs(1-o*o),u,d,f,g;if(h>0)if(u=o*l-a,d=o*a-l,g=r*h,u>=0)if(d>=-g)if(d<=g){let x=1/h;u*=x,d*=x,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Wh).addScaledVector(rl,d),f}intersectSphere(t,e){ji.subVectors(t.center,this.origin);let n=ji.dot(this.direction),s=ji.dot(ji)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ji)!==null}intersectTriangle(t,e,n,s,r){Xh.subVectors(e,t),ol.subVectors(n,t),qh.crossVectors(Xh,ol);let o=this.direction.dot(qh),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ms.subVectors(this.origin,t);let l=a*this.direction.dot(ol.crossVectors(Ms,ol));if(l<0)return null;let c=a*this.direction.dot(Xh.cross(Ms));if(c<0||l+c>o)return null;let h=-a*Ms.dot(qh);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Te=class i{constructor(t,e,n,s,r,o,a,l,c,h,u,d,f,g,x,p){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,u,d,f,g,x,p)}set(t,e,n,s,r,o,a,l,c,h,u,d,f,g,x,p){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=d,m[3]=f,m[7]=g,m[11]=x,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Or.setFromMatrixColumn(t,0).length(),r=1/Or.setFromMatrixColumn(t,1).length(),o=1/Or.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=o*h,f=o*u,g=a*h,x=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+g*c,e[5]=d-x*c,e[9]=-a*l,e[2]=x-d*c,e[6]=g+f*c,e[10]=o*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,g=c*h,x=c*u;e[0]=d+x*a,e[4]=g*a-f,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-g,e[6]=x+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,g=c*h,x=c*u;e[0]=d-x*a,e[4]=-o*u,e[8]=g+f*a,e[1]=f+g*a,e[5]=o*h,e[9]=x-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*h,f=o*u,g=a*h,x=a*u;e[0]=l*h,e[4]=g*c-f,e[8]=d*c+x,e[1]=l*u,e[5]=x*c+d,e[9]=f*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,f=o*c,g=a*l,x=a*c;e[0]=l*h,e[4]=x-d*u,e[8]=g*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*u+g,e[10]=d-x*u}else if(t.order==="XZY"){let d=o*l,f=o*c,g=a*l,x=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+x,e[5]=o*h,e[9]=f*u-g,e[2]=g*u-f,e[6]=a*h,e[10]=x*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(pg,t,mg)}lookAt(t,e,n){let s=this.elements;return zn.subVectors(t,e),zn.lengthSq()===0&&(zn.z=1),zn.normalize(),Ss.crossVectors(n,zn),Ss.lengthSq()===0&&(Math.abs(n.z)===1?zn.x+=1e-4:zn.z+=1e-4,zn.normalize(),Ss.crossVectors(n,zn)),Ss.normalize(),al.crossVectors(zn,Ss),s[0]=Ss.x,s[4]=al.x,s[8]=zn.x,s[1]=Ss.y,s[5]=al.y,s[9]=zn.y,s[2]=Ss.z,s[6]=al.z,s[10]=zn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],x=n[6],p=n[10],m=n[14],v=n[3],w=n[7],S=n[11],A=n[15],E=s[0],_=s[4],M=s[8],y=s[12],b=s[1],T=s[5],R=s[9],D=s[13],z=s[2],W=s[6],V=s[10],Y=s[14],G=s[3],Z=s[7],F=s[11],U=s[15];return r[0]=o*E+a*b+l*z+c*G,r[4]=o*_+a*T+l*W+c*Z,r[8]=o*M+a*R+l*V+c*F,r[12]=o*y+a*D+l*Y+c*U,r[1]=h*E+u*b+d*z+f*G,r[5]=h*_+u*T+d*W+f*Z,r[9]=h*M+u*R+d*V+f*F,r[13]=h*y+u*D+d*Y+f*U,r[2]=g*E+x*b+p*z+m*G,r[6]=g*_+x*T+p*W+m*Z,r[10]=g*M+x*R+p*V+m*F,r[14]=g*y+x*D+p*Y+m*U,r[3]=v*E+w*b+S*z+A*G,r[7]=v*_+w*T+S*W+A*Z,r[11]=v*M+w*R+S*V+A*F,r[15]=v*y+w*D+S*Y+A*U,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],g=t[3],x=t[7],p=t[11],m=t[15];return g*(+r*l*u-s*c*u-r*a*d+n*c*d+s*a*f-n*l*f)+x*(+e*l*f-e*c*d+r*o*d-s*o*f+s*c*h-r*l*h)+p*(+e*c*u-e*a*f-r*o*u+n*o*f+r*a*h-n*c*h)+m*(-s*a*h-e*l*u+e*a*d+s*o*u-n*o*d+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],g=t[12],x=t[13],p=t[14],m=t[15],v=u*p*c-x*d*c+x*l*f-a*p*f-u*l*m+a*d*m,w=g*d*c-h*p*c-g*l*f+o*p*f+h*l*m-o*d*m,S=h*x*c-g*u*c+g*a*f-o*x*f-h*a*m+o*u*m,A=g*u*l-h*x*l-g*a*d+o*x*d+h*a*p-o*u*p,E=e*v+n*w+s*S+r*A;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let _=1/E;return t[0]=v*_,t[1]=(x*d*r-u*p*r-x*s*f+n*p*f+u*s*m-n*d*m)*_,t[2]=(a*p*r-x*l*r+x*s*c-n*p*c-a*s*m+n*l*m)*_,t[3]=(u*l*r-a*d*r-u*s*c+n*d*c+a*s*f-n*l*f)*_,t[4]=w*_,t[5]=(h*p*r-g*d*r+g*s*f-e*p*f-h*s*m+e*d*m)*_,t[6]=(g*l*r-o*p*r-g*s*c+e*p*c+o*s*m-e*l*m)*_,t[7]=(o*d*r-h*l*r+h*s*c-e*d*c-o*s*f+e*l*f)*_,t[8]=S*_,t[9]=(g*u*r-h*x*r-g*n*f+e*x*f+h*n*m-e*u*m)*_,t[10]=(o*x*r-g*a*r+g*n*c-e*x*c-o*n*m+e*a*m)*_,t[11]=(h*a*r-o*u*r-h*n*c+e*u*c+o*n*f-e*a*f)*_,t[12]=A*_,t[13]=(h*x*s-g*u*s+g*n*d-e*x*d-h*n*p+e*u*p)*_,t[14]=(g*a*s-o*x*s-g*n*l+e*x*l+o*n*p-e*a*p)*_,t[15]=(o*u*s-h*a*s+h*n*l-e*u*l-o*n*d+e*a*d)*_,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,d=r*c,f=r*h,g=r*u,x=o*h,p=o*u,m=a*u,v=l*c,w=l*h,S=l*u,A=n.x,E=n.y,_=n.z;return s[0]=(1-(x+m))*A,s[1]=(f+S)*A,s[2]=(g-w)*A,s[3]=0,s[4]=(f-S)*E,s[5]=(1-(d+m))*E,s[6]=(p+v)*E,s[7]=0,s[8]=(g+w)*_,s[9]=(p-v)*_,s[10]=(1-(d+x))*_,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Or.set(s[0],s[1],s[2]).length(),o=Or.set(s[4],s[5],s[6]).length(),a=Or.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],xi.copy(this);let c=1/r,h=1/o,u=1/a;return xi.elements[0]*=c,xi.elements[1]*=c,xi.elements[2]*=c,xi.elements[4]*=h,xi.elements[5]*=h,xi.elements[6]*=h,xi.elements[8]*=u,xi.elements[9]*=u,xi.elements[10]*=u,e.setFromRotationMatrix(xi),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=_i,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-s),d=(e+t)/(e-t),f=(n+s)/(n-s),g,x;if(l)g=r/(o-r),x=o*r/(o-r);else if(a===_i)g=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===aa)g=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=_i,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-s),d=-(e+t)/(e-t),f=-(n+s)/(n-s),g,x;if(l)g=1/(o-r),x=o/(o-r);else if(a===_i)g=-2/(o-r),x=-(o+r)/(o-r);else if(a===aa)g=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Or=new O,xi=new Te,pg=new O(0,0,0),mg=new O(1,1,1),Ss=new O,al=new O,zn=new O,rd=new Te,od=new rn,Gn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(ye(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ye(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ye(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ye(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ye(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-ye(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return rd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(rd,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return od.setFromEuler(this),this.setFromQuaternion(od,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Gn.DEFAULT_ORDER="XYZ";var so=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},gg=0,ad=new O,kr=new rn,Ki=new Te,ll=new O,Jo=new O,xg=new O,yg=new rn,ld=new O(1,0,0),cd=new O(0,1,0),hd=new O(0,0,1),ud={type:"added"},vg={type:"removed"},Br={type:"childadded",child:null},Yh={type:"childremoved",child:null},on=class i extends ss{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:gg++}),this.uuid=Ii(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new O,e=new Gn,n=new rn,s=new O(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Te},normalMatrix:{value:new ue}}),this.matrix=new Te,this.matrixWorld=new Te,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new so,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return kr.setFromAxisAngle(t,e),this.quaternion.multiply(kr),this}rotateOnWorldAxis(t,e){return kr.setFromAxisAngle(t,e),this.quaternion.premultiply(kr),this}rotateX(t){return this.rotateOnAxis(ld,t)}rotateY(t){return this.rotateOnAxis(cd,t)}rotateZ(t){return this.rotateOnAxis(hd,t)}translateOnAxis(t,e){return ad.copy(t).applyQuaternion(this.quaternion),this.position.add(ad.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ld,t)}translateY(t){return this.translateOnAxis(cd,t)}translateZ(t){return this.translateOnAxis(hd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ki.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ll.copy(t):ll.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Jo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ki.lookAt(Jo,ll,this.up):Ki.lookAt(ll,Jo,this.up),this.quaternion.setFromRotationMatrix(Ki),s&&(Ki.extractRotation(s.matrixWorld),kr.setFromRotationMatrix(Ki),this.quaternion.premultiply(kr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ud),Br.child=t,this.dispatchEvent(Br),Br.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(vg),Yh.child=t,this.dispatchEvent(Yh),Yh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ki.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ki.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ki),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ud),Br.child=t,this.dispatchEvent(Br),Br.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Jo,t,xg),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Jo,yg,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};on.DEFAULT_UP=new O(0,1,0);on.DEFAULT_MATRIX_AUTO_UPDATE=!0;on.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var yi=new O,Qi=new O,Zh=new O,ts=new O,zr=new O,Vr=new O,fd=new O,Jh=new O,$h=new O,jh=new O,Kh=new be,Qh=new be,tu=new be,es=class i{constructor(t=new O,e=new O,n=new O){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),yi.subVectors(t,e),s.cross(yi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){yi.subVectors(s,e),Qi.subVectors(n,e),Zh.subVectors(t,e);let o=yi.dot(yi),a=yi.dot(Qi),l=yi.dot(Zh),c=Qi.dot(Qi),h=Qi.dot(Zh),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-a*h)*d,g=(o*h-a*l)*d;return r.set(1-f-g,g,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ts)===null?!1:ts.x>=0&&ts.y>=0&&ts.x+ts.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,ts)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ts.x),l.addScaledVector(o,ts.y),l.addScaledVector(a,ts.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return Kh.setScalar(0),Qh.setScalar(0),tu.setScalar(0),Kh.fromBufferAttribute(t,e),Qh.fromBufferAttribute(t,n),tu.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Kh,r.x),o.addScaledVector(Qh,r.y),o.addScaledVector(tu,r.z),o}static isFrontFacing(t,e,n,s){return yi.subVectors(n,e),Qi.subVectors(t,e),yi.cross(Qi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return yi.subVectors(this.c,this.b),Qi.subVectors(this.a,this.b),yi.cross(Qi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;zr.subVectors(s,n),Vr.subVectors(r,n),Jh.subVectors(t,n);let l=zr.dot(Jh),c=Vr.dot(Jh);if(l<=0&&c<=0)return e.copy(n);$h.subVectors(t,s);let h=zr.dot($h),u=Vr.dot($h);if(h>=0&&u<=h)return e.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(zr,o);jh.subVectors(t,r);let f=zr.dot(jh),g=Vr.dot(jh);if(g>=0&&f<=g)return e.copy(r);let x=f*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(Vr,a);let p=h*g-f*u;if(p<=0&&u-h>=0&&f-g>=0)return fd.subVectors(r,s),a=(u-h)/(u-h+(f-g)),e.copy(s).addScaledVector(fd,a);let m=1/(p+x+d);return o=x*m,a=d*m,e.copy(n).addScaledVector(zr,o).addScaledVector(Vr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},_p={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ws={h:0,s:0,l:0},cl={h:0,s:0,l:0};function eu(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var oe=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=In){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,we.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=we.workingColorSpace){return this.r=t,this.g=e,this.b=n,we.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=we.workingColorSpace){if(t=zu(t,1),e=ye(e,0,1),n=ye(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=eu(o,r,t+1/3),this.g=eu(o,r,t),this.b=eu(o,r,t-1/3)}return we.colorSpaceToWorking(this,s),this}setStyle(t,e=In){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=In){let n=_p[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ns(t.r),this.g=ns(t.g),this.b=ns(t.b),this}copyLinearToSRGB(t){return this.r=$r(t.r),this.g=$r(t.g),this.b=$r(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=In){return we.workingToColorSpace(gn.copy(this),t),Math.round(ye(gn.r*255,0,255))*65536+Math.round(ye(gn.g*255,0,255))*256+Math.round(ye(gn.b*255,0,255))}getHexString(t=In){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=we.workingColorSpace){we.workingToColorSpace(gn.copy(this),e);let n=gn.r,s=gn.g,r=gn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=we.workingColorSpace){return we.workingToColorSpace(gn.copy(this),e),t.r=gn.r,t.g=gn.g,t.b=gn.b,t}getStyle(t=In){we.workingToColorSpace(gn.copy(this),t);let e=gn.r,n=gn.g,s=gn.b;return t!==In?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ws),this.setHSL(ws.h+t,ws.s+e,ws.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ws),t.getHSL(cl);let n=na(ws.h,cl.h,e),s=na(ws.s,cl.s,e),r=na(ws.l,cl.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},gn=new oe;oe.NAMES=_p;var _g=0,Di=class extends ss{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:_g++}),this.uuid=Ii(),this.name="",this.type="Material",this.blending=js,this.side=is,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Rl,this.blendDst=jr,this.blendEquation=As,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new oe(0,0,0),this.blendAlpha=0,this.depthFunc=Ks,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=pu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Js,this.stencilZFail=Js,this.stencilZPass=Js,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==js&&(n.blending=this.blending),this.side!==is&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Rl&&(n.blendSrc=this.blendSrc),this.blendDst!==jr&&(n.blendDst=this.blendDst),this.blendEquation!==As&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ks&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==pu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Js&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Js&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Js&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},qe=class extends Di{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new oe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gn,this.combine=Au,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ke=new O,hl=new St,bg=0,xn=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:bg++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Ll,this.updateRanges=[],this.gpuType=Fi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)hl.fromBufferAttribute(this,e),hl.applyMatrix3(t),this.setXY(e,hl.x,hl.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ke.fromBufferAttribute(this,e),Ke.applyMatrix3(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ke.fromBufferAttribute(this,e),Ke.applyMatrix4(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ke.fromBufferAttribute(this,e),Ke.applyNormalMatrix(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ke.fromBufferAttribute(this,e),Ke.transformDirection(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=vi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ie(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=vi(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ie(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=vi(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ie(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=vi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ie(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=vi(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ie(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Ie(e,this.array),n=Ie(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Ie(e,this.array),n=Ie(n,this.array),s=Ie(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Ie(e,this.array),n=Ie(n,this.array),s=Ie(s,this.array),r=Ie(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Ll&&(t.usage=this.usage),t}};var ha=class extends xn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var ua=class extends xn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ee=class extends xn{constructor(t,e,n){super(new Float32Array(t),e,n)}},Mg=0,Qn=new Te,nu=new on,Gr=new O,Vn=new Li,$o=new Li,sn=new O,me=class i extends ss{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Mg++}),this.uuid=Ii(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Vu(t)?ua:ha)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ue().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Qn.makeRotationFromQuaternion(t),this.applyMatrix4(Qn),this}rotateX(t){return Qn.makeRotationX(t),this.applyMatrix4(Qn),this}rotateY(t){return Qn.makeRotationY(t),this.applyMatrix4(Qn),this}rotateZ(t){return Qn.makeRotationZ(t),this.applyMatrix4(Qn),this}translate(t,e,n){return Qn.makeTranslation(t,e,n),this.applyMatrix4(Qn),this}scale(t,e,n){return Qn.makeScale(t,e,n),this.applyMatrix4(Qn),this}lookAt(t){return nu.lookAt(t),nu.updateMatrix(),this.applyMatrix4(nu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Gr).negate(),this.translate(Gr.x,Gr.y,Gr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ee(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Li);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Vn.setFromBufferAttribute(r),this.morphTargetsRelative?(sn.addVectors(this.boundingBox.min,Vn.min),this.boundingBox.expandByPoint(sn),sn.addVectors(this.boundingBox.max,Vn.max),this.boundingBox.expandByPoint(sn)):(this.boundingBox.expandByPoint(Vn.min),this.boundingBox.expandByPoint(Vn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new tr);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(t){let n=this.boundingSphere.center;if(Vn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];$o.setFromBufferAttribute(a),this.morphTargetsRelative?(sn.addVectors(Vn.min,$o.min),Vn.expandByPoint(sn),sn.addVectors(Vn.max,$o.max),Vn.expandByPoint(sn)):(Vn.expandByPoint($o.min),Vn.expandByPoint($o.max))}Vn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)sn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(sn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)sn.fromBufferAttribute(a,c),l&&(Gr.fromBufferAttribute(t,c),sn.add(Gr)),s=Math.max(s,n.distanceToSquared(sn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new xn(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let M=0;M<n.count;M++)a[M]=new O,l[M]=new O;let c=new O,h=new O,u=new O,d=new St,f=new St,g=new St,x=new O,p=new O;function m(M,y,b){c.fromBufferAttribute(n,M),h.fromBufferAttribute(n,y),u.fromBufferAttribute(n,b),d.fromBufferAttribute(r,M),f.fromBufferAttribute(r,y),g.fromBufferAttribute(r,b),h.sub(c),u.sub(c),f.sub(d),g.sub(d);let T=1/(f.x*g.y-g.x*f.y);isFinite(T)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(T),p.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(T),a[M].add(x),a[y].add(x),a[b].add(x),l[M].add(p),l[y].add(p),l[b].add(p))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let M=0,y=v.length;M<y;++M){let b=v[M],T=b.start,R=b.count;for(let D=T,z=T+R;D<z;D+=3)m(t.getX(D+0),t.getX(D+1),t.getX(D+2))}let w=new O,S=new O,A=new O,E=new O;function _(M){A.fromBufferAttribute(s,M),E.copy(A);let y=a[M];w.copy(y),w.sub(A.multiplyScalar(A.dot(y))).normalize(),S.crossVectors(E,y);let T=S.dot(l[M])<0?-1:1;o.setXYZW(M,w.x,w.y,w.z,T)}for(let M=0,y=v.length;M<y;++M){let b=v[M],T=b.start,R=b.count;for(let D=T,z=T+R;D<z;D+=3)_(t.getX(D+0)),_(t.getX(D+1)),_(t.getX(D+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new xn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new O,r=new O,o=new O,a=new O,l=new O,c=new O,h=new O,u=new O;if(t)for(let d=0,f=t.count;d<f;d+=3){let g=t.getX(d+0),x=t.getX(d+1),p=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,p),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,p),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)sn.fromBufferAttribute(t,e),sn.normalize(),t.setXYZ(e,sn.x,sn.y,sn.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),f=0,g=0;for(let x=0,p=l.length;x<p;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*h;for(let m=0;m<h;m++)d[g++]=c[f++]}return new xn(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},dd=new Te,qs=new io,ul=new tr,pd=new O,fl=new O,dl=new O,pl=new O,iu=new O,ml=new O,md=new O,gl=new O,Ce=class extends on{constructor(t=new me,e=new qe){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){ml.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(iu.fromBufferAttribute(u,t),o?ml.addScaledVector(iu,h):ml.addScaledVector(iu.sub(e),h))}e.add(ml)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ul.copy(n.boundingSphere),ul.applyMatrix4(r),qs.copy(t.ray).recast(t.near),!(ul.containsPoint(qs.origin)===!1&&(qs.intersectSphere(ul,pd)===null||qs.origin.distanceToSquared(pd)>(t.far-t.near)**2))&&(dd.copy(r).invert(),qs.copy(t.ray).applyMatrix4(dd),!(n.boundingBox!==null&&qs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,qs)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let p=d[g],m=o[p.materialIndex],v=Math.max(p.start,f.start),w=Math.min(a.count,Math.min(p.start+p.count,f.start+f.count));for(let S=v,A=w;S<A;S+=3){let E=a.getX(S),_=a.getX(S+1),M=a.getX(S+2);s=xl(this,m,t,n,c,h,u,E,_,M),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let p=g,m=x;p<m;p+=3){let v=a.getX(p),w=a.getX(p+1),S=a.getX(p+2);s=xl(this,o,t,n,c,h,u,v,w,S),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let p=d[g],m=o[p.materialIndex],v=Math.max(p.start,f.start),w=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let S=v,A=w;S<A;S+=3){let E=S,_=S+1,M=S+2;s=xl(this,m,t,n,c,h,u,E,_,M),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let p=g,m=x;p<m;p+=3){let v=p,w=p+1,S=p+2;s=xl(this,o,t,n,c,h,u,v,w,S),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function Sg(i,t,e,n,s,r,o,a){let l;if(t.side===Ze?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===is,a),l===null)return null;gl.copy(a),gl.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(gl);return c<e.near||c>e.far?null:{distance:c,point:gl.clone(),object:i}}function xl(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,fl),i.getVertexPosition(l,dl),i.getVertexPosition(c,pl);let h=Sg(i,t,e,n,fl,dl,pl,md);if(h){let u=new O;es.getBarycoord(md,fl,dl,pl,u),s&&(h.uv=es.getInterpolatedAttribute(s,a,l,c,u,new St)),r&&(h.uv1=es.getInterpolatedAttribute(r,a,l,c,u,new St)),o&&(h.normal=es.getInterpolatedAttribute(o,a,l,c,u,new O),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new O,materialIndex:0};es.getNormal(fl,dl,pl,d.normal),h.face=d,h.barycoord=u}return h}var Ye=class i extends me{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,f=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ee(c,3)),this.setAttribute("normal",new ee(h,3)),this.setAttribute("uv",new ee(u,2));function g(x,p,m,v,w,S,A,E,_,M,y){let b=S/_,T=A/M,R=S/2,D=A/2,z=E/2,W=_+1,V=M+1,Y=0,G=0,Z=new O;for(let F=0;F<V;F++){let U=F*T-D;for(let k=0;k<W;k++){let Q=k*b-R;Z[x]=Q*v,Z[p]=U*w,Z[m]=z,c.push(Z.x,Z.y,Z.z),Z[x]=0,Z[p]=0,Z[m]=E>0?1:-1,h.push(Z.x,Z.y,Z.z),u.push(k/_),u.push(1-F/M),Y+=1}}for(let F=0;F<M;F++)for(let U=0;U<_;U++){let k=d+U+W*F,Q=d+U+W*(F+1),ct=d+(U+1)+W*(F+1),ft=d+(U+1)+W*F;l.push(k,Q,ft),l.push(Q,ct,ft),G+=6}a.addGroup(f,G,y),f+=G,d+=Y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function hr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function bn(i){let t={};for(let e=0;e<i.length;e++){let n=hr(i[e]);for(let s in n)t[s]=n[s]}return t}function wg(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Gu(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:we.workingColorSpace}var bp={clone:hr,merge:bn},Tg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Eg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Le=class extends Di{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Tg,this.fragmentShader=Eg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=hr(t.uniforms),this.uniformsGroups=wg(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},er=class extends on{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Te,this.projectionMatrix=new Te,this.projectionMatrixInverse=new Te,this.coordinateSystem=_i,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ts=new O,gd=new St,xd=new St,Ge=class extends er{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=to*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Jr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return to*2*Math.atan(Math.tan(Jr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ts.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ts.x,Ts.y).multiplyScalar(-t/Ts.z),Ts.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ts.x,Ts.y).multiplyScalar(-t/Ts.z)}getViewSize(t,e){return this.getViewBounds(t,gd,xd),e.subVectors(xd,gd)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Jr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Hr=-90,Wr=1,Fl=class extends on{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ge(Hr,Wr,t,e);s.layers=this.layers,this.add(s);let r=new Ge(Hr,Wr,t,e);r.layers=this.layers,this.add(r);let o=new Ge(Hr,Wr,t,e);o.layers=this.layers,this.add(o);let a=new Ge(Hr,Wr,t,e);a.layers=this.layers,this.add(a);let l=new Ge(Hr,Wr,t,e);l.layers=this.layers,this.add(l);let c=new Ge(Hr,Wr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===_i)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===aa)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},fa=class extends On{constructor(t=[],e=lr,n,s,r,o,a,l,c,h){super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ol=class extends Pi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new fa(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ye(5,5,5),r=new Le({name:"CubemapFromEquirect",uniforms:hr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ze,blending:ls});r.uniforms.tEquirect.value=e;let o=new Ce(s,r),a=e.minFilter;return e.minFilter===Is&&(e.minFilter=bi),new Fl(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Me=class extends on{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ag={type:"move"},ro=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Me,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Me,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Me,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let p=e.getJointPose(x,n),m=this._getHandJoint(c,x);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Ag)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Me;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}};var rs=class extends on{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Gn,this.environmentIntensity=1,this.environmentRotation=new Gn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},kl=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Ll,this.updateRanges=[],this.version=0,this.uuid=Ii()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ii()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ii()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Rn=new O,da=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Rn.fromBufferAttribute(this,e),Rn.applyMatrix4(t),this.setXYZ(e,Rn.x,Rn.y,Rn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Rn.fromBufferAttribute(this,e),Rn.applyNormalMatrix(t),this.setXYZ(e,Rn.x,Rn.y,Rn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Rn.fromBufferAttribute(this,e),Rn.transformDirection(t),this.setXYZ(e,Rn.x,Rn.y,Rn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=vi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ie(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=Ie(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Ie(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Ie(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Ie(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=vi(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=vi(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=vi(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=vi(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ie(e,this.array),n=Ie(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ie(e,this.array),n=Ie(n,this.array),s=Ie(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ie(e,this.array),n=Ie(n,this.array),s=Ie(s,this.array),r=Ie(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new xn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},oo=class extends Di{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new oe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Xr,jo=new O,qr=new O,Yr=new O,Zr=new St,Ko=new St,Mp=new Te,yl=new O,Qo=new O,vl=new O,yd=new St,su=new St,vd=new St,pa=class extends on{constructor(t=new oo){if(super(),this.isSprite=!0,this.type="Sprite",Xr===void 0){Xr=new me;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new kl(e,5);Xr.setIndex([0,1,2,0,2,3]),Xr.setAttribute("position",new da(n,3,0,!1)),Xr.setAttribute("uv",new da(n,2,3,!1))}this.geometry=Xr,this.material=t,this.center=new St(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),qr.setFromMatrixScale(this.matrixWorld),Mp.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Yr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&qr.multiplyScalar(-Yr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;_l(yl.set(-.5,-.5,0),Yr,o,qr,s,r),_l(Qo.set(.5,-.5,0),Yr,o,qr,s,r),_l(vl.set(.5,.5,0),Yr,o,qr,s,r),yd.set(0,0),su.set(1,0),vd.set(1,1);let a=t.ray.intersectTriangle(yl,Qo,vl,!1,jo);if(a===null&&(_l(Qo.set(-.5,.5,0),Yr,o,qr,s,r),su.set(0,1),a=t.ray.intersectTriangle(yl,vl,Qo,!1,jo),a===null))return;let l=t.ray.origin.distanceTo(jo);l<t.near||l>t.far||e.push({distance:l,point:jo.clone(),uv:es.getInterpolation(jo,yl,Qo,vl,yd,su,vd,new St),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function _l(i,t,e,n,s,r){Zr.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Ko.x=r*Zr.x-s*Zr.y,Ko.y=s*Zr.x+r*Zr.y):Ko.copy(Zr),i.copy(t),i.x+=Ko.x,i.y+=Ko.y,i.applyMatrix4(Mp)}var ru=new O,Cg=new O,Rg=new ue,ti=class{constructor(t=new O(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=ru.subVectors(n,e).cross(Cg.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(ru),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Rg.getNormalMatrix(t),s=this.coplanarPoint(ru).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ys=new tr,Ig=new St(.5,.5),bl=new O,ao=class{constructor(t=new ti,e=new ti,n=new ti,s=new ti,r=new ti,o=new ti){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=_i,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],g=r[8],x=r[9],p=r[10],m=r[11],v=r[12],w=r[13],S=r[14],A=r[15];if(s[0].setComponents(c-o,f-h,m-g,A-v).normalize(),s[1].setComponents(c+o,f+h,m+g,A+v).normalize(),s[2].setComponents(c+a,f+u,m+x,A+w).normalize(),s[3].setComponents(c-a,f-u,m-x,A-w).normalize(),n)s[4].setComponents(l,d,p,S).normalize(),s[5].setComponents(c-l,f-d,m-p,A-S).normalize();else if(s[4].setComponents(c-l,f-d,m-p,A-S).normalize(),e===_i)s[5].setComponents(c+l,f+d,m+p,A+S).normalize();else if(e===aa)s[5].setComponents(l,d,p,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ys.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ys.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ys)}intersectsSprite(t){Ys.center.set(0,0,0);let e=Ig.distanceTo(t.center);return Ys.radius=.7071067811865476+e,Ys.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ys)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(bl.x=s.normal.x>0?t.max.x:t.min.x,bl.y=s.normal.y>0?t.max.y:t.min.y,bl.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(bl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Bl=class extends Di{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new oe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},_d=new Te,mu=new io,Ml=new tr,Sl=new O,nr=class extends on{constructor(t=new me,e=new Bl){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ml.copy(n.boundingSphere),Ml.applyMatrix4(s),Ml.radius+=r,t.ray.intersectsSphere(Ml)===!1)return;_d.copy(s).invert(),mu.copy(t.ray).applyMatrix4(_d);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let g=d,x=f;g<x;g++){let p=c.getX(g);Sl.fromBufferAttribute(u,p),bd(Sl,p,l,s,t,e,this)}}else{let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let g=d,x=f;g<x;g++)Sl.fromBufferAttribute(u,g),bd(Sl,g,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function bd(i,t,e,n,s,r,o){let a=mu.distanceSqToPoint(i);if(a<e){let l=new O;mu.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var ma=class extends On{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},ga=class extends On{constructor(t,e,n=Ps,s,r,o,a=ei,l=ei,c,h=Qr,u=1){if(h!==Qr&&h!==yo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new no(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},xa=class extends On{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var os=class i extends me{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new O,h=new St;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=n+u/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ee(o,3)),this.setAttribute("normal",new ee(a,3)),this.setAttribute("uv",new ee(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},yn=class i extends me{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],g=0,x=[],p=n/2,m=0;v(),o===!1&&(t>0&&w(!0),e>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new ee(u,3)),this.setAttribute("normal",new ee(d,3)),this.setAttribute("uv",new ee(f,2));function v(){let S=new O,A=new O,E=0,_=(e-t)/n;for(let M=0;M<=r;M++){let y=[],b=M/r,T=b*(e-t)+t;for(let R=0;R<=s;R++){let D=R/s,z=D*l+a,W=Math.sin(z),V=Math.cos(z);A.x=T*W,A.y=-b*n+p,A.z=T*V,u.push(A.x,A.y,A.z),S.set(W,_,V).normalize(),d.push(S.x,S.y,S.z),f.push(D,1-b),y.push(g++)}x.push(y)}for(let M=0;M<s;M++)for(let y=0;y<r;y++){let b=x[y][M],T=x[y+1][M],R=x[y+1][M+1],D=x[y][M+1];(t>0||y!==0)&&(h.push(b,T,D),E+=3),(e>0||y!==r-1)&&(h.push(T,R,D),E+=3)}c.addGroup(m,E,0),m+=E}function w(S){let A=g,E=new St,_=new O,M=0,y=S===!0?t:e,b=S===!0?1:-1;for(let R=1;R<=s;R++)u.push(0,p*b,0),d.push(0,b,0),f.push(.5,.5),g++;let T=g;for(let R=0;R<=s;R++){let z=R/s*l+a,W=Math.cos(z),V=Math.sin(z);_.x=y*V,_.y=p*b,_.z=y*W,u.push(_.x,_.y,_.z),d.push(0,b,0),E.x=W*.5+.5,E.y=V*.5*b+.5,f.push(E.x,E.y),g++}for(let R=0;R<s;R++){let D=A+R,z=T+R;S===!0?h.push(z,z+1,D):h.push(z+1,z,D),M+=3}c.addGroup(m,M,S===!0?1:2),m+=M}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ya=class i extends yn{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},zl=class i extends me{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new ee(r,3)),this.setAttribute("normal",new ee(r.slice(),3)),this.setAttribute("uv",new ee(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let w=new O,S=new O,A=new O;for(let E=0;E<e.length;E+=3)f(e[E+0],w),f(e[E+1],S),f(e[E+2],A),l(w,S,A,v)}function l(v,w,S,A){let E=A+1,_=[];for(let M=0;M<=E;M++){_[M]=[];let y=v.clone().lerp(S,M/E),b=w.clone().lerp(S,M/E),T=E-M;for(let R=0;R<=T;R++)R===0&&M===E?_[M][R]=y:_[M][R]=y.clone().lerp(b,R/T)}for(let M=0;M<E;M++)for(let y=0;y<2*(E-M)-1;y++){let b=Math.floor(y/2);y%2===0?(d(_[M][b+1]),d(_[M+1][b]),d(_[M][b])):(d(_[M][b+1]),d(_[M+1][b+1]),d(_[M+1][b]))}}function c(v){let w=new O;for(let S=0;S<r.length;S+=3)w.x=r[S+0],w.y=r[S+1],w.z=r[S+2],w.normalize().multiplyScalar(v),r[S+0]=w.x,r[S+1]=w.y,r[S+2]=w.z}function h(){let v=new O;for(let w=0;w<r.length;w+=3){v.x=r[w+0],v.y=r[w+1],v.z=r[w+2];let S=p(v)/2/Math.PI+.5,A=m(v)/Math.PI+.5;o.push(S,1-A)}g(),u()}function u(){for(let v=0;v<o.length;v+=6){let w=o[v+0],S=o[v+2],A=o[v+4],E=Math.max(w,S,A),_=Math.min(w,S,A);E>.9&&_<.1&&(w<.2&&(o[v+0]+=1),S<.2&&(o[v+2]+=1),A<.2&&(o[v+4]+=1))}}function d(v){r.push(v.x,v.y,v.z)}function f(v,w){let S=v*3;w.x=t[S+0],w.y=t[S+1],w.z=t[S+2]}function g(){let v=new O,w=new O,S=new O,A=new O,E=new St,_=new St,M=new St;for(let y=0,b=0;y<r.length;y+=9,b+=6){v.set(r[y+0],r[y+1],r[y+2]),w.set(r[y+3],r[y+4],r[y+5]),S.set(r[y+6],r[y+7],r[y+8]),E.set(o[b+0],o[b+1]),_.set(o[b+2],o[b+3]),M.set(o[b+4],o[b+5]),A.copy(v).add(w).add(S).divideScalar(3);let T=p(A);x(E,b+0,v,T),x(_,b+2,w,T),x(M,b+4,S,T)}}function x(v,w,S,A){A<0&&v.x===1&&(o[w]=v.x-1),S.x===0&&S.z===0&&(o[w]=A/2/Math.PI+.5)}function p(v){return Math.atan2(v.z,-v.x)}function m(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}},lo=class i extends zl{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Hn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(o-h)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new St:new O);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new O,s=[],r=[],o=[],a=new O,l=new Te;for(let f=0;f<=t;f++){let g=f/t;s[f]=this.getTangentAt(g,new O)}r[0]=new O,o[0]=new O;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(ye(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,g))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(ye(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},co=class extends Hn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new St){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Vl=class extends co{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Hu(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,f*=h,s(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var wl=new O,ou=new Hu,au=new Hu,lu=new Hu,ni=class extends Hn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new O){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(wl.subVectors(s[0],s[1]).add(s[0]),c=wl);let u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(wl.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=wl),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(d),f),p=Math.pow(d.distanceToSquared(h),f);x<1e-4&&(x=1),g<1e-4&&(g=x),p<1e-4&&(p=x),ou.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,x,p),au.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,x,p),lu.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,x,p)}else this.curveType==="catmullrom"&&(ou.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),au.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),lu.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(ou.calc(l),au.calc(l),lu.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new O().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Md(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function Pg(i,t){let e=1-i;return e*e*t}function Lg(i,t){return 2*(1-i)*i*t}function Dg(i,t){return i*i*t}function ia(i,t,e,n){return Pg(i,t)+Lg(i,e)+Dg(i,n)}function Ug(i,t){let e=1-i;return e*e*e*t}function Ng(i,t){let e=1-i;return 3*e*e*i*t}function Fg(i,t){return 3*(1-i)*i*i*t}function Og(i,t){return i*i*i*t}function sa(i,t,e,n,s){return Ug(i,t)+Ng(i,e)+Fg(i,n)+Og(i,s)}var va=class extends Hn{constructor(t=new St,e=new St,n=new St,s=new St){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new St){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(sa(t,s.x,r.x,o.x,a.x),sa(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Gl=class extends Hn{constructor(t=new O,e=new O,n=new O,s=new O){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new O){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(sa(t,s.x,r.x,o.x,a.x),sa(t,s.y,r.y,o.y,a.y),sa(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},_a=class extends Hn{constructor(t=new St,e=new St){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new St){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new St){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Hl=class extends Hn{constructor(t=new O,e=new O){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new O){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new O){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ba=class extends Hn{constructor(t=new St,e=new St,n=new St){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new St){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(ia(t,s.x,r.x,o.x),ia(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ir=class extends Hn{constructor(t=new O,e=new O,n=new O){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new O){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(ia(t,s.x,r.x,o.x),ia(t,s.y,r.y,o.y),ia(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ma=class extends Hn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new St){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(Md(a,l.x,c.x,h.x,u.x),Md(a,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new St().fromArray(s))}return this}},Wl=Object.freeze({__proto__:null,ArcCurve:Vl,CatmullRomCurve3:ni,CubicBezierCurve:va,CubicBezierCurve3:Gl,EllipseCurve:co,LineCurve:_a,LineCurve3:Hl,QuadraticBezierCurve:ba,QuadraticBezierCurve3:ir,SplineCurve:Ma}),Xl=class extends Hn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Wl[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Wl[s.type]().fromJSON(s))}return this}},Sa=class extends Xl{constructor(t){super(),this.type="Path",this.currentPoint=new St,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new _a(this.currentPoint.clone(),new St(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new ba(this.currentPoint.clone(),new St(t,e),new St(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new va(this.currentPoint.clone(),new St(t,e),new St(n,s),new St(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Ma(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new co(t,e,n,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},tn=class extends Sa{constructor(t){super(t),this.uuid=Ii(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Sa().fromJSON(s))}return this}};function kg(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Sp(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=Hg(i,t,r,e)),i.length>80*e){a=1/0,l=1/0;let h=-1/0,u=-1/0;for(let d=e;d<s;d+=e){let f=i[d],g=i[d+1];f<a&&(a=f),g<l&&(l=g),f>h&&(h=f),g>u&&(u=g)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return wa(r,o,e,a,l,c,0),o}function Sp(i,t,e,n,s){let r;if(s===t1(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=Sd(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=Sd(o/n|0,i[o],i[o+1],r);return r&&ho(r,r.next)&&(Ea(r),r=r.next),r}function sr(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(ho(e,e.next)||Xe(e.prev,e,e.next)===0)){if(Ea(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function wa(i,t,e,n,s,r,o){if(!i)return;!o&&r&&Zg(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?zg(i,n,s,r):Bg(i)){t.push(l.i,i.i,c.i),Ea(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=Vg(sr(i),t),wa(i,t,e,n,s,r,2)):o===2&&Gg(i,t,e,n,s,r):wa(sr(i),t,e,n,s,r,1);break}}}function Bg(i){let t=i.prev,e=i,n=i.next;if(Xe(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=Math.min(s,r,o),u=Math.min(a,l,c),d=Math.max(s,r,o),f=Math.max(a,l,c),g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=f&&ea(s,a,r,l,o,c,g.x,g.y)&&Xe(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function zg(i,t,e,n){let s=i.prev,r=i,o=i.next;if(Xe(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,d=o.y,f=Math.min(a,l,c),g=Math.min(h,u,d),x=Math.max(a,l,c),p=Math.max(h,u,d),m=gu(f,g,t,e,n),v=gu(x,p,t,e,n),w=i.prevZ,S=i.nextZ;for(;w&&w.z>=m&&S&&S.z<=v;){if(w.x>=f&&w.x<=x&&w.y>=g&&w.y<=p&&w!==s&&w!==o&&ea(a,h,l,u,c,d,w.x,w.y)&&Xe(w.prev,w,w.next)>=0||(w=w.prevZ,S.x>=f&&S.x<=x&&S.y>=g&&S.y<=p&&S!==s&&S!==o&&ea(a,h,l,u,c,d,S.x,S.y)&&Xe(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;w&&w.z>=m;){if(w.x>=f&&w.x<=x&&w.y>=g&&w.y<=p&&w!==s&&w!==o&&ea(a,h,l,u,c,d,w.x,w.y)&&Xe(w.prev,w,w.next)>=0)return!1;w=w.prevZ}for(;S&&S.z<=v;){if(S.x>=f&&S.x<=x&&S.y>=g&&S.y<=p&&S!==s&&S!==o&&ea(a,h,l,u,c,d,S.x,S.y)&&Xe(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function Vg(i,t){let e=i;do{let n=e.prev,s=e.next.next;!ho(n,s)&&Tp(n,e,e.next,s)&&Ta(n,s)&&Ta(s,n)&&(t.push(n.i,e.i,s.i),Ea(e),Ea(e.next),e=i=s),e=e.next}while(e!==i);return sr(e)}function Gg(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&jg(o,a)){let l=Ep(o,a);o=sr(o,o.next),l=sr(l,l.next),wa(o,t,e,n,s,r,0),wa(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Hg(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=Sp(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push($g(c))}s.sort(Wg);for(let r=0;r<s.length;r++)e=Xg(s[r],e);return e}function Wg(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Xg(i,t){let e=qg(i,t);if(!e)return t;let n=Ep(e,i);return sr(n,n.next),sr(e,e.next)}function qg(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(ho(i,e))return e;do{if(ho(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&wp(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let u=Math.abs(s-e.y)/(n-e.x);Ta(e,i)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&Yg(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function Yg(i,t){return Xe(i.prev,i,t.prev)<0&&Xe(t.next,i,i.next)<0}function Zg(i,t,e,n){let s=i;do s.z===0&&(s.z=gu(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Jg(s)}function Jg(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function gu(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function $g(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function wp(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function ea(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&wp(i,t,e,n,s,r,o,a)}function jg(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Kg(i,t)&&(Ta(i,t)&&Ta(t,i)&&Qg(i,t)&&(Xe(i.prev,i,t.prev)||Xe(i,t.prev,t))||ho(i,t)&&Xe(i.prev,i,i.next)>0&&Xe(t.prev,t,t.next)>0)}function Xe(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function ho(i,t){return i.x===t.x&&i.y===t.y}function Tp(i,t,e,n){let s=El(Xe(i,t,e)),r=El(Xe(i,t,n)),o=El(Xe(e,n,i)),a=El(Xe(e,n,t));return!!(s!==r&&o!==a||s===0&&Tl(i,e,t)||r===0&&Tl(i,n,t)||o===0&&Tl(e,i,n)||a===0&&Tl(e,t,n))}function Tl(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function El(i){return i>0?1:i<0?-1:0}function Kg(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Tp(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Ta(i,t){return Xe(i.prev,i,i.next)<0?Xe(i,t,i.next)>=0&&Xe(i,i.prev,t)>=0:Xe(i,t,i.prev)<0||Xe(i,i.next,t)<0}function Qg(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Ep(i,t){let e=xu(i.i,i.x,i.y),n=xu(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Sd(i,t,e,n){let s=xu(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ea(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function xu(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function t1(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var yu=class{static triangulate(t,e,n=2){return kg(t,e,n)}},$s=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];wd(t),Td(n,t);let o=t.length;e.forEach(wd);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,Td(n,e[l]);let a=yu.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function wd(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Td(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var vn=class i extends me{constructor(t=new tn([new St(.5,.5),new St(-.5,.5),new St(-.5,-.5),new St(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new ee(s,3)),this.setAttribute("uv",new ee(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:f-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:e1,w,S=!1,A,E,_,M;m&&(w=m.getSpacedPoints(h),S=!0,d=!1,A=m.computeFrenetFrames(h,!1),E=new O,_=new O,M=new O),d||(p=0,f=0,g=0,x=0);let y=a.extractPoints(c),b=y.shape,T=y.holes;if(!$s.isClockWise(b)){b=b.reverse();for(let $=0,nt=T.length;$<nt;$++){let et=T[$];$s.isClockWise(et)&&(T[$]=et.reverse())}}function D($){let et=10000000000000001e-36,it=$[0];for(let mt=1;mt<=$.length;mt++){let vt=mt%$.length,At=$[vt],Ot=At.x-it.x,Kt=At.y-it.y,L=Ot*Ot+Kt*Kt,C=Math.max(Math.abs(At.x),Math.abs(At.y),Math.abs(it.x),Math.abs(it.y)),X=et*C*C;if(L<=X){$.splice(vt,1),mt--;continue}it=At}}D(b),T.forEach(D);let z=T.length,W=b;for(let $=0;$<z;$++){let nt=T[$];b=b.concat(nt)}function V($,nt,et){return nt||console.error("THREE.ExtrudeGeometry: vec does not exist"),$.clone().addScaledVector(nt,et)}let Y=b.length;function G($,nt,et){let it,mt,vt,At=$.x-nt.x,Ot=$.y-nt.y,Kt=et.x-$.x,L=et.y-$.y,C=At*At+Ot*Ot,X=At*L-Ot*Kt;if(Math.abs(X)>Number.EPSILON){let ot=Math.sqrt(C),gt=Math.sqrt(Kt*Kt+L*L),at=nt.x-Ot/ot,Pt=nt.y+At/ot,Tt=et.x-L/gt,Nt=et.y+Kt/gt,ht=((Tt-at)*L-(Nt-Pt)*Kt)/(At*L-Ot*Kt);it=at+At*ht-$.x,mt=Pt+Ot*ht-$.y;let st=it*it+mt*mt;if(st<=2)return new St(it,mt);vt=Math.sqrt(st/2)}else{let ot=!1;At>Number.EPSILON?Kt>Number.EPSILON&&(ot=!0):At<-Number.EPSILON?Kt<-Number.EPSILON&&(ot=!0):Math.sign(Ot)===Math.sign(L)&&(ot=!0),ot?(it=-Ot,mt=At,vt=Math.sqrt(C)):(it=At,mt=Ot,vt=Math.sqrt(C/2))}return new St(it/vt,mt/vt)}let Z=[];for(let $=0,nt=W.length,et=nt-1,it=$+1;$<nt;$++,et++,it++)et===nt&&(et=0),it===nt&&(it=0),Z[$]=G(W[$],W[et],W[it]);let F=[],U,k=Z.concat();for(let $=0,nt=z;$<nt;$++){let et=T[$];U=[];for(let it=0,mt=et.length,vt=mt-1,At=it+1;it<mt;it++,vt++,At++)vt===mt&&(vt=0),At===mt&&(At=0),U[it]=G(et[it],et[vt],et[At]);F.push(U),k=k.concat(U)}let Q;if(p===0)Q=$s.triangulateShape(W,T);else{let $=[],nt=[];for(let et=0;et<p;et++){let it=et/p,mt=f*Math.cos(it*Math.PI/2),vt=g*Math.sin(it*Math.PI/2)+x;for(let At=0,Ot=W.length;At<Ot;At++){let Kt=V(W[At],Z[At],vt);wt(Kt.x,Kt.y,-mt),it===0&&$.push(Kt)}for(let At=0,Ot=z;At<Ot;At++){let Kt=T[At];U=F[At];let L=[];for(let C=0,X=Kt.length;C<X;C++){let ot=V(Kt[C],U[C],vt);wt(ot.x,ot.y,-mt),it===0&&L.push(ot)}it===0&&nt.push(L)}}Q=$s.triangulateShape($,nt)}let ct=Q.length,ft=g+x;for(let $=0;$<Y;$++){let nt=d?V(b[$],k[$],ft):b[$];S?(_.copy(A.normals[0]).multiplyScalar(nt.x),E.copy(A.binormals[0]).multiplyScalar(nt.y),M.copy(w[0]).add(_).add(E),wt(M.x,M.y,M.z)):wt(nt.x,nt.y,0)}for(let $=1;$<=h;$++)for(let nt=0;nt<Y;nt++){let et=d?V(b[nt],k[nt],ft):b[nt];S?(_.copy(A.normals[$]).multiplyScalar(et.x),E.copy(A.binormals[$]).multiplyScalar(et.y),M.copy(w[$]).add(_).add(E),wt(M.x,M.y,M.z)):wt(et.x,et.y,u/h*$)}for(let $=p-1;$>=0;$--){let nt=$/p,et=f*Math.cos(nt*Math.PI/2),it=g*Math.sin(nt*Math.PI/2)+x;for(let mt=0,vt=W.length;mt<vt;mt++){let At=V(W[mt],Z[mt],it);wt(At.x,At.y,u+et)}for(let mt=0,vt=T.length;mt<vt;mt++){let At=T[mt];U=F[mt];for(let Ot=0,Kt=At.length;Ot<Kt;Ot++){let L=V(At[Ot],U[Ot],it);S?wt(L.x,L.y+w[h-1].y,w[h-1].x+et):wt(L.x,L.y,u+et)}}}q(),J();function q(){let $=s.length/3;if(d){let nt=0,et=Y*nt;for(let it=0;it<ct;it++){let mt=Q[it];Lt(mt[2]+et,mt[1]+et,mt[0]+et)}nt=h+p*2,et=Y*nt;for(let it=0;it<ct;it++){let mt=Q[it];Lt(mt[0]+et,mt[1]+et,mt[2]+et)}}else{for(let nt=0;nt<ct;nt++){let et=Q[nt];Lt(et[2],et[1],et[0])}for(let nt=0;nt<ct;nt++){let et=Q[nt];Lt(et[0]+Y*h,et[1]+Y*h,et[2]+Y*h)}}n.addGroup($,s.length/3-$,0)}function J(){let $=s.length/3,nt=0;yt(W,nt),nt+=W.length;for(let et=0,it=T.length;et<it;et++){let mt=T[et];yt(mt,nt),nt+=mt.length}n.addGroup($,s.length/3-$,1)}function yt($,nt){let et=$.length;for(;--et>=0;){let it=et,mt=et-1;mt<0&&(mt=$.length-1);for(let vt=0,At=h+p*2;vt<At;vt++){let Ot=Y*vt,Kt=Y*(vt+1),L=nt+it+Ot,C=nt+mt+Ot,X=nt+mt+Kt,ot=nt+it+Kt;Ft(L,C,X,ot)}}}function wt($,nt,et){l.push($),l.push(nt),l.push(et)}function Lt($,nt,et){_t($),_t(nt),_t(et);let it=s.length/3,mt=v.generateTopUV(n,s,it-3,it-2,it-1);P(mt[0]),P(mt[1]),P(mt[2])}function Ft($,nt,et,it){_t($),_t(nt),_t(it),_t(nt),_t(et),_t(it);let mt=s.length/3,vt=v.generateSideWallUV(n,s,mt-6,mt-3,mt-2,mt-1);P(vt[0]),P(vt[1]),P(vt[3]),P(vt[1]),P(vt[2]),P(vt[3])}function _t($){s.push(l[$*3+0]),s.push(l[$*3+1]),s.push(l[$*3+2])}function P($){r.push($.x),r.push($.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return n1(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Wl[s.type]().fromJSON(s)),new i(n,t.options)}},e1={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new St(r,o),new St(a,l),new St(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],d=t[s*3],f=t[s*3+1],g=t[s*3+2],x=t[r*3],p=t[r*3+1],m=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new St(o,1-l),new St(c,1-u),new St(d,1-g),new St(x,1-m)]:[new St(a,1-l),new St(h,1-u),new St(f,1-g),new St(p,1-m)]}};function n1(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Ui=class i extends me{constructor(t=[new St(0,-.5),new St(.5,0),new St(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=ye(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,u=new O,d=new St,f=new O,g=new O,x=new O,p=0,m=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:p=t[v+1].x-t[v].x,m=t[v+1].y-t[v].y,f.x=m*1,f.y=-p,f.z=m*0,x.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:l.push(x.x,x.y,x.z);break;default:p=t[v+1].x-t[v].x,m=t[v+1].y-t[v].y,f.x=m*1,f.y=-p,f.z=m*0,g.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),l.push(f.x,f.y,f.z),x.copy(g)}for(let v=0;v<=e;v++){let w=n+v*h*s,S=Math.sin(w),A=Math.cos(w);for(let E=0;E<=t.length-1;E++){u.x=t[E].x*S,u.y=t[E].y,u.z=t[E].x*A,o.push(u.x,u.y,u.z),d.x=v/e,d.y=E/(t.length-1),a.push(d.x,d.y);let _=l[3*E+0]*S,M=l[3*E+1],y=l[3*E+0]*A;c.push(_,M,y)}}for(let v=0;v<e;v++)for(let w=0;w<t.length-1;w++){let S=w+v*t.length,A=S,E=S+t.length,_=S+t.length+1,M=S+1;r.push(A,E,M),r.push(_,M,E)}this.setIndex(r),this.setAttribute("position",new ee(o,3)),this.setAttribute("uv",new ee(a,2)),this.setAttribute("normal",new ee(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var Pn=class i extends me{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=t/a,d=e/l,f=[],g=[],x=[],p=[];for(let m=0;m<h;m++){let v=m*d-o;for(let w=0;w<c;w++){let S=w*u-r;g.push(S,-v,0),x.push(0,0,1),p.push(w/a),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let v=0;v<a;v++){let w=v+c*m,S=v+c*(m+1),A=v+1+c*(m+1),E=v+1+c*m;f.push(w,S,E),f.push(S,A,E)}this.setIndex(f),this.setAttribute("position",new ee(g,3)),this.setAttribute("normal",new ee(x,3)),this.setAttribute("uv",new ee(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Aa=class i extends me{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],h=[],u=t,d=(e-t)/s,f=new O,g=new St;for(let x=0;x<=s;x++){for(let p=0;p<=n;p++){let m=r+p/n*o;f.x=u*Math.cos(m),f.y=u*Math.sin(m),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/e+1)/2,g.y=(f.y/e+1)/2,h.push(g.x,g.y)}u+=d}for(let x=0;x<s;x++){let p=x*(n+1);for(let m=0;m<n;m++){let v=m+p,w=v,S=v+n+1,A=v+n+2,E=v+1;a.push(w,S,E),a.push(S,A,E)}}this.setIndex(a),this.setAttribute("position",new ee(l,3)),this.setAttribute("normal",new ee(c,3)),this.setAttribute("uv",new ee(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var ke=class i extends me{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new O,d=new O,f=[],g=[],x=[],p=[];for(let m=0;m<=n;m++){let v=[],w=m/n,S=0;m===0&&o===0?S=.5/e:m===n&&l===Math.PI&&(S=-.5/e);for(let A=0;A<=e;A++){let E=A/e;u.x=-t*Math.cos(s+E*r)*Math.sin(o+w*a),u.y=t*Math.cos(o+w*a),u.z=t*Math.sin(s+E*r)*Math.sin(o+w*a),g.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),p.push(E+S,1-w),v.push(c++)}h.push(v)}for(let m=0;m<n;m++)for(let v=0;v<e;v++){let w=h[m][v+1],S=h[m][v],A=h[m+1][v],E=h[m+1][v+1];(m!==0||o>0)&&f.push(w,S,E),(m!==n-1||l<Math.PI)&&f.push(S,A,E)}this.setIndex(f),this.setAttribute("position",new ee(g,3)),this.setAttribute("normal",new ee(x,3)),this.setAttribute("uv",new ee(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Wn=class i extends me{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],l=[],c=[],h=new O,u=new O,d=new O;for(let f=0;f<=n;f++)for(let g=0;g<=s;g++){let x=g/s*r,p=f/n*Math.PI*2;u.x=(t+e*Math.cos(p))*Math.cos(x),u.y=(t+e*Math.cos(p))*Math.sin(x),u.z=e*Math.sin(p),a.push(u.x,u.y,u.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(g/s),c.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=s;g++){let x=(s+1)*f+g-1,p=(s+1)*(f-1)+g-1,m=(s+1)*(f-1)+g,v=(s+1)*f+g;o.push(x,p,v),o.push(p,m,v)}this.setIndex(o),this.setAttribute("position",new ee(a,3)),this.setAttribute("normal",new ee(l,3)),this.setAttribute("uv",new ee(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var as=class i extends me{constructor(t=new ir(new O(-1,-1,0),new O(-1,1,0),new O(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new O,l=new O,c=new St,h=new O,u=[],d=[],f=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new ee(u,3)),this.setAttribute("normal",new ee(d,3)),this.setAttribute("uv",new ee(f,2));function x(){for(let w=0;w<e;w++)p(w);p(r===!1?e:0),v(),m()}function p(w){h=t.getPointAt(w/e,h);let S=o.normals[w],A=o.binormals[w];for(let E=0;E<=s;E++){let _=E/s*Math.PI*2,M=Math.sin(_),y=-Math.cos(_);l.x=y*S.x+M*A.x,l.y=y*S.y+M*A.y,l.z=y*S.z+M*A.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function m(){for(let w=1;w<=e;w++)for(let S=1;S<=s;S++){let A=(s+1)*(w-1)+(S-1),E=(s+1)*w+(S-1),_=(s+1)*w+S,M=(s+1)*(w-1)+S;g.push(A,E,M),g.push(E,_,M)}}function v(){for(let w=0;w<=e;w++)for(let S=0;S<=s;S++)c.x=w/e,c.y=S/s,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Wl[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var hn=class extends Di{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new oe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new oe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ou,this.normalScale=new St(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var ql=class extends Di{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=lp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Yl=class extends Di{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Al(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function i1(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var rr=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Zl=class extends rr{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:uu,endingEnd:uu}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case fu:r=t,a=2*e-n;break;case du:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case fu:o=t,l=2*n-e;break;case du:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-e)/(s-e),x=g*g,p=x*g,m=-d*p+2*d*x-d*g,v=(1+d)*p+(-1.5-2*d)*x+(-.5+d)*g+1,w=(-1-f)*p+(1.5+f)*x+.5*g,S=f*p-f*x;for(let A=0;A!==a;++A)r[A]=m*o[h+A]+v*o[c+A]+w*o[l+A]+S*o[u+A];return r}},Jl=class extends rr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),u=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[l+d]*h;return r}},$l=class extends rr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Xn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Al(e,this.TimeBufferType),this.values=Al(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Al(t.times,Array),values:Al(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new $l(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Jl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Zl(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case ra:e=this.InterpolantFactoryMethodDiscrete;break;case Pl:e=this.InterpolantFactoryMethodLinear;break;case Cl:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ra;case this.InterpolantFactoryMethodLinear:return Pl;case this.InterpolantFactoryMethodSmooth:return Cl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&i1(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Cl,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let u=a*n,d=u-n,f=u+n;for(let g=0;g!==n;++g){let x=e[u+g];if(x!==e[d+g]||x!==e[f+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*n,d=o*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Xn.prototype.ValueTypeName="";Xn.prototype.TimeBufferType=Float32Array;Xn.prototype.ValueBufferType=Float32Array;Xn.prototype.DefaultInterpolation=Pl;var Cs=class extends Xn{constructor(t,e,n){super(t,e,n)}};Cs.prototype.ValueTypeName="bool";Cs.prototype.ValueBufferType=Array;Cs.prototype.DefaultInterpolation=ra;Cs.prototype.InterpolantFactoryMethodLinear=void 0;Cs.prototype.InterpolantFactoryMethodSmooth=void 0;var jl=class extends Xn{constructor(t,e,n,s){super(t,e,n,s)}};jl.prototype.ValueTypeName="color";var Kl=class extends Xn{constructor(t,e,n,s){super(t,e,n,s)}};Kl.prototype.ValueTypeName="number";var Ql=class extends rr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)rn.slerpFlat(r,0,o,c-a,o,c,l);return r}},Ca=class extends Xn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Ql(this.times,this.values,this.getValueSize(),t)}};Ca.prototype.ValueTypeName="quaternion";Ca.prototype.InterpolantFactoryMethodSmooth=void 0;var Rs=class extends Xn{constructor(t,e,n){super(t,e,n)}};Rs.prototype.ValueTypeName="string";Rs.prototype.ValueBufferType=Array;Rs.prototype.DefaultInterpolation=ra;Rs.prototype.InterpolantFactoryMethodLinear=void 0;Rs.prototype.InterpolantFactoryMethodSmooth=void 0;var tc=class extends Xn{constructor(t,e,n,s){super(t,e,n,s)}};tc.prototype.ValueTypeName="vector";var ec=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],g=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Ap=new ec,nc=class{constructor(t){this.manager=t!==void 0?t:Ap,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};nc.DEFAULT_MATERIAL_NAME="__DEFAULT";var uo=class extends on{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new oe(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Ra=class extends uo{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(on.DEFAULT_UP),this.updateMatrix(),this.groundColor=new oe(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},cu=new Te,Ed=new O,Ad=new O,ic=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new St(512,512),this.mapType=Mi,this.map=null,this.mapPass=null,this.matrix=new Te,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ao,this._frameExtents=new St(1,1),this._viewportCount=1,this._viewports=[new be(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Ed.setFromMatrixPosition(t.matrixWorld),e.position.copy(Ed),Ad.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ad),e.updateMatrixWorld(),cu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(cu,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(cu)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Cd=new Te,ta=new O,hu=new O,vu=class extends ic{constructor(){super(new Ge(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new St(4,2),this._viewportCount=6,this._viewports=[new be(2,1,1,1),new be(0,1,1,1),new be(3,1,1,1),new be(1,1,1,1),new be(3,0,1,1),new be(1,0,1,1)],this._cubeDirections=[new O(1,0,0),new O(-1,0,0),new O(0,0,1),new O(0,0,-1),new O(0,1,0),new O(0,-1,0)],this._cubeUps=[new O(0,1,0),new O(0,1,0),new O(0,1,0),new O(0,1,0),new O(0,0,1),new O(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),ta.setFromMatrixPosition(t.matrixWorld),n.position.copy(ta),hu.copy(n.position),hu.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(hu),n.updateMatrixWorld(),s.makeTranslation(-ta.x,-ta.y,-ta.z),Cd.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Cd,n.coordinateSystem,n.reversedDepth)}},fo=class extends uo{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new vu}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},Ia=class extends er{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},_u=class extends ic{constructor(){super(new Ia(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},or=class extends uo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(on.DEFAULT_UP),this.updateMatrix(),this.target=new on,this.shadow=new _u}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Rd=new Te,Id=new Te,Zs=new Te,Pa=class{constructor(){this.type="StereoCamera",this.aspect=1,this.eyeSep=.064,this.cameraL=new Ge,this.cameraL.layers.enable(1),this.cameraL.matrixAutoUpdate=!1,this.cameraR=new Ge,this.cameraR.layers.enable(2),this.cameraR.matrixAutoUpdate=!1,this._cache={focus:null,fov:null,aspect:null,near:null,far:null,zoom:null,eyeSep:null}}update(t){let e=this._cache;if(e.focus!==t.focus||e.fov!==t.fov||e.aspect!==t.aspect*this.aspect||e.near!==t.near||e.far!==t.far||e.zoom!==t.zoom||e.eyeSep!==this.eyeSep){e.focus=t.focus,e.fov=t.fov,e.aspect=t.aspect*this.aspect,e.near=t.near,e.far=t.far,e.zoom=t.zoom,e.eyeSep=this.eyeSep,Zs.copy(t.projectionMatrix);let s=e.eyeSep/2,r=s*e.near/e.focus,o=e.near*Math.tan(Jr*e.fov*.5)/e.zoom,a,l;Id.elements[12]=-s,Rd.elements[12]=s,a=-o*e.aspect+r,l=o*e.aspect+r,Zs.elements[0]=2*e.near/(l-a),Zs.elements[8]=(l+a)/(l-a),this.cameraL.projectionMatrix.copy(Zs),a=-o*e.aspect-r,l=o*e.aspect-r,Zs.elements[0]=2*e.near/(l-a),Zs.elements[8]=(l+a)/(l-a),this.cameraR.projectionMatrix.copy(Zs)}this.cameraL.matrixWorld.copy(t.matrixWorld).multiply(Id),this.cameraR.matrixWorld.copy(t.matrixWorld).multiply(Rd)}},sc=class extends Ge{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var Wu="\\[\\]\\.:\\/",s1=new RegExp("["+Wu+"]","g"),Xu="[^"+Wu+"]",r1="[^"+Wu.replace("\\.","")+"]",o1=/((?:WC+[\/:])*)/.source.replace("WC",Xu),a1=/(WCOD+)?/.source.replace("WCOD",r1),l1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Xu),c1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Xu),h1=new RegExp("^"+o1+a1+l1+c1+"$"),u1=["material","materials","bones","map"],bu=class{constructor(t,e,n){let s=n||Oe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Oe=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(s1,"")}static parseTrackName(t){let e=h1.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);u1.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Oe.Composite=bu;Oe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Oe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Oe.prototype.GetterByBindingType=[Oe.prototype._getValue_direct,Oe.prototype._getValue_array,Oe.prototype._getValue_arrayElement,Oe.prototype._getValue_toArray];Oe.prototype.SetterByBindingTypeAndVersioning=[[Oe.prototype._setValue_direct,Oe.prototype._setValue_direct_setNeedsUpdate,Oe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Oe.prototype._setValue_array,Oe.prototype._setValue_array_setNeedsUpdate,Oe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Oe.prototype._setValue_arrayElement,Oe.prototype._setValue_arrayElement_setNeedsUpdate,Oe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Oe.prototype._setValue_fromArray,Oe.prototype._setValue_fromArray_setNeedsUpdate,Oe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var tM=new Float32Array(1);var Pd=new Te,La=class{constructor(t,e,n=0,s=1/0){this.ray=new io(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new so,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Pd.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Pd),this}intersectObject(t,e=!0,n=[]){return Mu(t,this,n,e),n.sort(Ld),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Mu(t[s],this,n,e);return n.sort(Ld),n}};function Ld(i,t){return i.distance-t.distance}function Mu(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)Mu(r[o],t,e,!0)}}function qu(i,t,e,n){let s=f1(n);switch(e){case Du:return i*t;case Nu:return i*t/s.components*s.byteLength;case vc:return i*t/s.components*s.byteLength;case Fu:return i*t*2/s.components*s.byteLength;case _c:return i*t*2/s.components*s.byteLength;case Uu:return i*t*3/s.components*s.byteLength;case ii:return i*t*4/s.components*s.byteLength;case bc:return i*t*4/s.components*s.byteLength;case Na:case Fa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Oa:case ka:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Sc:case Tc:return Math.max(i,16)*Math.max(t,8)/4;case Mc:case wc:return Math.max(i,8)*Math.max(t,8)/2;case Ec:case Ac:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Cc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Rc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ic:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Pc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Lc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Dc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Uc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Nc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Fc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Oc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case kc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Bc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case zc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Vc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Gc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Hc:case Wc:case Xc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case qc:case Yc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Zc:case Jc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function f1(i){switch(i){case Mi:case Ru:return{byteLength:1,components:1};case mo:case Iu:case go:return{byteLength:2,components:1};case xc:case yc:return{byteLength:2,components:4};case Ps:case gc:case Fi:return{byteLength:4,components:1};case Pu:case Lu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function jp(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function p1(i){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,u=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){let g=u[d],x=u[f];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++d,u[d]=x)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){let x=u[f];i.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var m1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,g1=`#ifdef USE_ALPHAHASH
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
#endif`,x1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,y1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,v1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,_1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,b1=`#ifdef USE_AOMAP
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
#endif`,M1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,S1=`#ifdef USE_BATCHING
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
#endif`,w1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,T1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,E1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,A1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,C1=`#ifdef USE_IRIDESCENCE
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
#endif`,R1=`#ifdef USE_BUMPMAP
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
#endif`,I1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,P1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,L1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,D1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,U1=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,N1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,F1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,O1=`#if defined( USE_COLOR_ALPHA )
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
#endif`,k1=`#define PI 3.141592653589793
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
} // validated`,B1=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,z1=`vec3 transformedNormal = objectNormal;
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
#endif`,V1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,G1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,H1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,W1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,X1="gl_FragColor = linearToOutputTexel( gl_FragColor );",q1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Y1=`#ifdef USE_ENVMAP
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
#endif`,Z1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,J1=`#ifdef USE_ENVMAP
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
#endif`,$1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,j1=`#ifdef USE_ENVMAP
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
#endif`,K1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Q1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,tx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ex=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,nx=`#ifdef USE_GRADIENTMAP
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
}`,ix=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,sx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,rx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ox=`uniform bool receiveShadow;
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
#endif`,ax=`#ifdef USE_ENVMAP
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
#endif`,lx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,cx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,hx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ux=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,fx=`PhysicalMaterial material;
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
#endif`,dx=`struct PhysicalMaterial {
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
}`,px=`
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
#endif`,mx=`#if defined( RE_IndirectDiffuse )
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
#endif`,gx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,xx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,yx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,vx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_x=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,bx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Mx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Sx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,wx=`#if defined( USE_POINTS_UV )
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
#endif`,Tx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ex=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ax=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Cx=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Rx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ix=`#ifdef USE_MORPHTARGETS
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
#endif`,Px=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Lx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Dx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ux=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Nx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Fx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Ox=`#ifdef USE_NORMALMAP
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
#endif`,kx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Bx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,zx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Vx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Gx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Hx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Wx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Xx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,qx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Yx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Zx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Jx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,$x=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,jx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Kx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Qx=`float getShadowMask() {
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
}`,ty=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ey=`#ifdef USE_SKINNING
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
#endif`,ny=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,iy=`#ifdef USE_SKINNING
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
#endif`,sy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ry=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,oy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ay=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ly=`#ifdef USE_TRANSMISSION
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
#endif`,cy=`#ifdef USE_TRANSMISSION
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
#endif`,hy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,py=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,my=`uniform sampler2D t2D;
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
}`,gy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xy=`#ifdef ENVMAP_TYPE_CUBE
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
}`,yy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_y=`#include <common>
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
}`,by=`#if DEPTH_PACKING == 3200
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
}`,My=`#define DISTANCE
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
}`,Sy=`#define DISTANCE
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
}`,wy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ty=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ey=`uniform float scale;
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
}`,Ay=`uniform vec3 diffuse;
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
}`,Cy=`#include <common>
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
}`,Ry=`uniform vec3 diffuse;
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
}`,Iy=`#define LAMBERT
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
}`,Py=`#define LAMBERT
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
}`,Ly=`#define MATCAP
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
}`,Dy=`#define MATCAP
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
}`,Uy=`#define NORMAL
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
}`,Ny=`#define NORMAL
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
}`,Fy=`#define PHONG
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
}`,Oy=`#define PHONG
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
}`,ky=`#define STANDARD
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
}`,By=`#define STANDARD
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
}`,zy=`#define TOON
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
}`,Vy=`#define TOON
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
}`,Gy=`uniform float size;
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
}`,Hy=`uniform vec3 diffuse;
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
}`,Wy=`#include <common>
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
}`,Xy=`uniform vec3 color;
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
}`,qy=`uniform float rotation;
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
}`,Yy=`uniform vec3 diffuse;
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
}`,ge={alphahash_fragment:m1,alphahash_pars_fragment:g1,alphamap_fragment:x1,alphamap_pars_fragment:y1,alphatest_fragment:v1,alphatest_pars_fragment:_1,aomap_fragment:b1,aomap_pars_fragment:M1,batching_pars_vertex:S1,batching_vertex:w1,begin_vertex:T1,beginnormal_vertex:E1,bsdfs:A1,iridescence_fragment:C1,bumpmap_pars_fragment:R1,clipping_planes_fragment:I1,clipping_planes_pars_fragment:P1,clipping_planes_pars_vertex:L1,clipping_planes_vertex:D1,color_fragment:U1,color_pars_fragment:N1,color_pars_vertex:F1,color_vertex:O1,common:k1,cube_uv_reflection_fragment:B1,defaultnormal_vertex:z1,displacementmap_pars_vertex:V1,displacementmap_vertex:G1,emissivemap_fragment:H1,emissivemap_pars_fragment:W1,colorspace_fragment:X1,colorspace_pars_fragment:q1,envmap_fragment:Y1,envmap_common_pars_fragment:Z1,envmap_pars_fragment:J1,envmap_pars_vertex:$1,envmap_physical_pars_fragment:ax,envmap_vertex:j1,fog_vertex:K1,fog_pars_vertex:Q1,fog_fragment:tx,fog_pars_fragment:ex,gradientmap_pars_fragment:nx,lightmap_pars_fragment:ix,lights_lambert_fragment:sx,lights_lambert_pars_fragment:rx,lights_pars_begin:ox,lights_toon_fragment:lx,lights_toon_pars_fragment:cx,lights_phong_fragment:hx,lights_phong_pars_fragment:ux,lights_physical_fragment:fx,lights_physical_pars_fragment:dx,lights_fragment_begin:px,lights_fragment_maps:mx,lights_fragment_end:gx,logdepthbuf_fragment:xx,logdepthbuf_pars_fragment:yx,logdepthbuf_pars_vertex:vx,logdepthbuf_vertex:_x,map_fragment:bx,map_pars_fragment:Mx,map_particle_fragment:Sx,map_particle_pars_fragment:wx,metalnessmap_fragment:Tx,metalnessmap_pars_fragment:Ex,morphinstance_vertex:Ax,morphcolor_vertex:Cx,morphnormal_vertex:Rx,morphtarget_pars_vertex:Ix,morphtarget_vertex:Px,normal_fragment_begin:Lx,normal_fragment_maps:Dx,normal_pars_fragment:Ux,normal_pars_vertex:Nx,normal_vertex:Fx,normalmap_pars_fragment:Ox,clearcoat_normal_fragment_begin:kx,clearcoat_normal_fragment_maps:Bx,clearcoat_pars_fragment:zx,iridescence_pars_fragment:Vx,opaque_fragment:Gx,packing:Hx,premultiplied_alpha_fragment:Wx,project_vertex:Xx,dithering_fragment:qx,dithering_pars_fragment:Yx,roughnessmap_fragment:Zx,roughnessmap_pars_fragment:Jx,shadowmap_pars_fragment:$x,shadowmap_pars_vertex:jx,shadowmap_vertex:Kx,shadowmask_pars_fragment:Qx,skinbase_vertex:ty,skinning_pars_vertex:ey,skinning_vertex:ny,skinnormal_vertex:iy,specularmap_fragment:sy,specularmap_pars_fragment:ry,tonemapping_fragment:oy,tonemapping_pars_fragment:ay,transmission_fragment:ly,transmission_pars_fragment:cy,uv_pars_fragment:hy,uv_pars_vertex:uy,uv_vertex:fy,worldpos_vertex:dy,background_vert:py,background_frag:my,backgroundCube_vert:gy,backgroundCube_frag:xy,cube_vert:yy,cube_frag:vy,depth_vert:_y,depth_frag:by,distanceRGBA_vert:My,distanceRGBA_frag:Sy,equirect_vert:wy,equirect_frag:Ty,linedashed_vert:Ey,linedashed_frag:Ay,meshbasic_vert:Cy,meshbasic_frag:Ry,meshlambert_vert:Iy,meshlambert_frag:Py,meshmatcap_vert:Ly,meshmatcap_frag:Dy,meshnormal_vert:Uy,meshnormal_frag:Ny,meshphong_vert:Fy,meshphong_frag:Oy,meshphysical_vert:ky,meshphysical_frag:By,meshtoon_vert:zy,meshtoon_frag:Vy,points_vert:Gy,points_frag:Hy,shadow_vert:Wy,shadow_frag:Xy,sprite_vert:qy,sprite_frag:Yy},Xt={common:{diffuse:{value:new oe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ue},alphaMap:{value:null},alphaMapTransform:{value:new ue},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ue}},envmap:{envMap:{value:null},envMapRotation:{value:new ue},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ue}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ue}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ue},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ue},normalScale:{value:new St(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ue},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ue}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ue}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ue}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new oe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new oe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ue},alphaTest:{value:0},uvTransform:{value:new ue}},sprite:{diffuse:{value:new oe(16777215)},opacity:{value:1},center:{value:new St(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ue},alphaMap:{value:null},alphaMapTransform:{value:new ue},alphaTest:{value:0}}},Oi={basic:{uniforms:bn([Xt.common,Xt.specularmap,Xt.envmap,Xt.aomap,Xt.lightmap,Xt.fog]),vertexShader:ge.meshbasic_vert,fragmentShader:ge.meshbasic_frag},lambert:{uniforms:bn([Xt.common,Xt.specularmap,Xt.envmap,Xt.aomap,Xt.lightmap,Xt.emissivemap,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.fog,Xt.lights,{emissive:{value:new oe(0)}}]),vertexShader:ge.meshlambert_vert,fragmentShader:ge.meshlambert_frag},phong:{uniforms:bn([Xt.common,Xt.specularmap,Xt.envmap,Xt.aomap,Xt.lightmap,Xt.emissivemap,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.fog,Xt.lights,{emissive:{value:new oe(0)},specular:{value:new oe(1118481)},shininess:{value:30}}]),vertexShader:ge.meshphong_vert,fragmentShader:ge.meshphong_frag},standard:{uniforms:bn([Xt.common,Xt.envmap,Xt.aomap,Xt.lightmap,Xt.emissivemap,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.roughnessmap,Xt.metalnessmap,Xt.fog,Xt.lights,{emissive:{value:new oe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ge.meshphysical_vert,fragmentShader:ge.meshphysical_frag},toon:{uniforms:bn([Xt.common,Xt.aomap,Xt.lightmap,Xt.emissivemap,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.gradientmap,Xt.fog,Xt.lights,{emissive:{value:new oe(0)}}]),vertexShader:ge.meshtoon_vert,fragmentShader:ge.meshtoon_frag},matcap:{uniforms:bn([Xt.common,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.fog,{matcap:{value:null}}]),vertexShader:ge.meshmatcap_vert,fragmentShader:ge.meshmatcap_frag},points:{uniforms:bn([Xt.points,Xt.fog]),vertexShader:ge.points_vert,fragmentShader:ge.points_frag},dashed:{uniforms:bn([Xt.common,Xt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ge.linedashed_vert,fragmentShader:ge.linedashed_frag},depth:{uniforms:bn([Xt.common,Xt.displacementmap]),vertexShader:ge.depth_vert,fragmentShader:ge.depth_frag},normal:{uniforms:bn([Xt.common,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,{opacity:{value:1}}]),vertexShader:ge.meshnormal_vert,fragmentShader:ge.meshnormal_frag},sprite:{uniforms:bn([Xt.sprite,Xt.fog]),vertexShader:ge.sprite_vert,fragmentShader:ge.sprite_frag},background:{uniforms:{uvTransform:{value:new ue},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ge.background_vert,fragmentShader:ge.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ue}},vertexShader:ge.backgroundCube_vert,fragmentShader:ge.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ge.cube_vert,fragmentShader:ge.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ge.equirect_vert,fragmentShader:ge.equirect_frag},distanceRGBA:{uniforms:bn([Xt.common,Xt.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ge.distanceRGBA_vert,fragmentShader:ge.distanceRGBA_frag},shadow:{uniforms:bn([Xt.lights,Xt.fog,{color:{value:new oe(0)},opacity:{value:1}}]),vertexShader:ge.shadow_vert,fragmentShader:ge.shadow_frag}};Oi.physical={uniforms:bn([Oi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ue},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ue},clearcoatNormalScale:{value:new St(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ue},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ue},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ue},sheen:{value:0},sheenColor:{value:new oe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ue},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ue},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ue},transmissionSamplerSize:{value:new St},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ue},attenuationDistance:{value:0},attenuationColor:{value:new oe(0)},specularColor:{value:new oe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ue},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ue},anisotropyVector:{value:new St},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ue}}]),vertexShader:ge.meshphysical_vert,fragmentShader:ge.meshphysical_frag};var $c={r:0,b:0,g:0},ur=new Gn,Zy=new Te;function Jy(i,t,e,n,s,r,o){let a=new oe(0),l=r===!0?0:1,c,h,u=null,d=0,f=null;function g(w){let S=w.isScene===!0?w.background:null;return S&&S.isTexture&&(S=(w.backgroundBlurriness>0?e:t).get(S)),S}function x(w){let S=!1,A=g(w);A===null?m(a,l):A&&A.isColor&&(m(A,1),S=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,o):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||S)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function p(w,S){let A=g(S);A&&(A.isCubeTexture||A.mapping===Da)?(h===void 0&&(h=new Ce(new Ye(1,1,1),new Le({name:"BackgroundCubeMaterial",uniforms:hr(Oi.backgroundCube.uniforms),vertexShader:Oi.backgroundCube.vertexShader,fragmentShader:Oi.backgroundCube.fragmentShader,side:Ze,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(E,_,M){this.matrixWorld.copyPosition(M.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),ur.copy(S.backgroundRotation),ur.x*=-1,ur.y*=-1,ur.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(ur.y*=-1,ur.z*=-1),h.material.uniforms.envMap.value=A,h.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Zy.makeRotationFromEuler(ur)),h.material.toneMapped=we.getTransfer(A.colorSpace)!==Pe,(u!==A||d!==A.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,u=A,d=A.version,f=i.toneMapping),h.layers.enableAll(),w.unshift(h,h.geometry,h.material,0,0,null)):A&&A.isTexture&&(c===void 0&&(c=new Ce(new Pn(2,2),new Le({name:"BackgroundMaterial",uniforms:hr(Oi.background.uniforms),vertexShader:Oi.background.vertexShader,fragmentShader:Oi.background.fragmentShader,side:is,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=A,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.toneMapped=we.getTransfer(A.colorSpace)!==Pe,A.matrixAutoUpdate===!0&&A.updateMatrix(),c.material.uniforms.uvTransform.value.copy(A.matrix),(u!==A||d!==A.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=A,d=A.version,f=i.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null))}function m(w,S){w.getRGB($c,Gu(i)),n.buffers.color.setClear($c.r,$c.g,$c.b,S,o)}function v(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(w,S=1){a.set(w),l=S,m(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(w){l=w,m(a,l)},render:x,addToRenderList:p,dispose:v}}function $y(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(b,T,R,D,z){let W=!1,V=u(D,R,T);r!==V&&(r=V,c(r.object)),W=f(b,D,R,z),W&&g(b,D,R,z),z!==null&&t.update(z,i.ELEMENT_ARRAY_BUFFER),(W||o)&&(o=!1,S(b,T,R,D),z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function l(){return i.createVertexArray()}function c(b){return i.bindVertexArray(b)}function h(b){return i.deleteVertexArray(b)}function u(b,T,R){let D=R.wireframe===!0,z=n[b.id];z===void 0&&(z={},n[b.id]=z);let W=z[T.id];W===void 0&&(W={},z[T.id]=W);let V=W[D];return V===void 0&&(V=d(l()),W[D]=V),V}function d(b){let T=[],R=[],D=[];for(let z=0;z<e;z++)T[z]=0,R[z]=0,D[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:T,enabledAttributes:R,attributeDivisors:D,object:b,attributes:{},index:null}}function f(b,T,R,D){let z=r.attributes,W=T.attributes,V=0,Y=R.getAttributes();for(let G in Y)if(Y[G].location>=0){let F=z[G],U=W[G];if(U===void 0&&(G==="instanceMatrix"&&b.instanceMatrix&&(U=b.instanceMatrix),G==="instanceColor"&&b.instanceColor&&(U=b.instanceColor)),F===void 0||F.attribute!==U||U&&F.data!==U.data)return!0;V++}return r.attributesNum!==V||r.index!==D}function g(b,T,R,D){let z={},W=T.attributes,V=0,Y=R.getAttributes();for(let G in Y)if(Y[G].location>=0){let F=W[G];F===void 0&&(G==="instanceMatrix"&&b.instanceMatrix&&(F=b.instanceMatrix),G==="instanceColor"&&b.instanceColor&&(F=b.instanceColor));let U={};U.attribute=F,F&&F.data&&(U.data=F.data),z[G]=U,V++}r.attributes=z,r.attributesNum=V,r.index=D}function x(){let b=r.newAttributes;for(let T=0,R=b.length;T<R;T++)b[T]=0}function p(b){m(b,0)}function m(b,T){let R=r.newAttributes,D=r.enabledAttributes,z=r.attributeDivisors;R[b]=1,D[b]===0&&(i.enableVertexAttribArray(b),D[b]=1),z[b]!==T&&(i.vertexAttribDivisor(b,T),z[b]=T)}function v(){let b=r.newAttributes,T=r.enabledAttributes;for(let R=0,D=T.length;R<D;R++)T[R]!==b[R]&&(i.disableVertexAttribArray(R),T[R]=0)}function w(b,T,R,D,z,W,V){V===!0?i.vertexAttribIPointer(b,T,R,z,W):i.vertexAttribPointer(b,T,R,D,z,W)}function S(b,T,R,D){x();let z=D.attributes,W=R.getAttributes(),V=T.defaultAttributeValues;for(let Y in W){let G=W[Y];if(G.location>=0){let Z=z[Y];if(Z===void 0&&(Y==="instanceMatrix"&&b.instanceMatrix&&(Z=b.instanceMatrix),Y==="instanceColor"&&b.instanceColor&&(Z=b.instanceColor)),Z!==void 0){let F=Z.normalized,U=Z.itemSize,k=t.get(Z);if(k===void 0)continue;let Q=k.buffer,ct=k.type,ft=k.bytesPerElement,q=ct===i.INT||ct===i.UNSIGNED_INT||Z.gpuType===gc;if(Z.isInterleavedBufferAttribute){let J=Z.data,yt=J.stride,wt=Z.offset;if(J.isInstancedInterleavedBuffer){for(let Lt=0;Lt<G.locationSize;Lt++)m(G.location+Lt,J.meshPerAttribute);b.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let Lt=0;Lt<G.locationSize;Lt++)p(G.location+Lt);i.bindBuffer(i.ARRAY_BUFFER,Q);for(let Lt=0;Lt<G.locationSize;Lt++)w(G.location+Lt,U/G.locationSize,ct,F,yt*ft,(wt+U/G.locationSize*Lt)*ft,q)}else{if(Z.isInstancedBufferAttribute){for(let J=0;J<G.locationSize;J++)m(G.location+J,Z.meshPerAttribute);b.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let J=0;J<G.locationSize;J++)p(G.location+J);i.bindBuffer(i.ARRAY_BUFFER,Q);for(let J=0;J<G.locationSize;J++)w(G.location+J,U/G.locationSize,ct,F,U*ft,U/G.locationSize*J*ft,q)}}else if(V!==void 0){let F=V[Y];if(F!==void 0)switch(F.length){case 2:i.vertexAttrib2fv(G.location,F);break;case 3:i.vertexAttrib3fv(G.location,F);break;case 4:i.vertexAttrib4fv(G.location,F);break;default:i.vertexAttrib1fv(G.location,F)}}}}v()}function A(){M();for(let b in n){let T=n[b];for(let R in T){let D=T[R];for(let z in D)h(D[z].object),delete D[z];delete T[R]}delete n[b]}}function E(b){if(n[b.id]===void 0)return;let T=n[b.id];for(let R in T){let D=T[R];for(let z in D)h(D[z].object),delete D[z];delete T[R]}delete n[b.id]}function _(b){for(let T in n){let R=n[T];if(R[b.id]===void 0)continue;let D=R[b.id];for(let z in D)h(D[z].object),delete D[z];delete R[b.id]}}function M(){y(),o=!0,r!==s&&(r=s,c(r.object))}function y(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:M,resetDefaultState:y,dispose:A,releaseStatesOfGeometry:E,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:p,disableUnusedAttributes:v}}function jy(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];e.update(f,n,1)}function l(c,h,u,d){if(u===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)o(c[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*d[x];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Ky(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(_){return!(_!==ii&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(_){let M=_===go&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==Mi&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&_!==Fi&&!M)}function l(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=g>0,E=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:v,maxVaryings:w,maxFragmentUniforms:S,vertexTextures:A,maxSamples:E}}function Qy(i){let t=this,e=null,n=0,s=!1,r=!1,o=new ti,a=new ue,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,x=u.clipIntersection,p=u.clipShadows,m=i.get(u);if(!s||g===null||g.length===0||r&&!p)r?h(null):c();else{let v=r?0:n,w=v*4,S=m.clippingState||null;l.value=S,S=h(g,d,w,f);for(let A=0;A!==w;++A)S[A]=e[A];m.clippingState=S,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,g){let x=u!==null?u.length:0,p=null;if(x!==0){if(p=l.value,g!==!0||p===null){let m=f+x*4,v=d.matrixWorldInverse;a.getNormalMatrix(v),(p===null||p.length<m)&&(p=new Float32Array(m));for(let w=0,S=f;w!==x;++w,S+=4)o.copy(u[w]).applyMatrix4(v,a),o.normal.toArray(p,S),p[S+3]=o.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,p}}function tv(i){let t=new WeakMap;function e(o,a){return a===dc?o.mapping=lr:a===pc&&(o.mapping=cr),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===dc||a===pc)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Ol(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var _o=4,Cp=[.125,.215,.35,.446,.526,.582],pr=20,Yu=new Ia,Rp=new oe,Zu=null,Ju=0,$u=0,ju=!1,dr=(1+Math.sqrt(5))/2,vo=1/dr,Ip=[new O(-dr,vo,0),new O(dr,vo,0),new O(-vo,0,dr),new O(vo,0,dr),new O(0,dr,-vo),new O(0,dr,vo),new O(-1,1,-1),new O(1,1,-1),new O(-1,1,1),new O(1,1,1)],ev=new O,Qc=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=ev}=r;Zu=this._renderer.getRenderTarget(),Ju=this._renderer.getActiveCubeFace(),$u=this._renderer.getActiveMipmapLevel(),ju=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,s,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Dp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Lp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Zu,Ju,$u),this._renderer.xr.enabled=ju,t.scissorTest=!1,jc(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===lr||t.mapping===cr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Zu=this._renderer.getRenderTarget(),Ju=this._renderer.getActiveCubeFace(),$u=this._renderer.getActiveMipmapLevel(),ju=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:bi,minFilter:bi,generateMipmaps:!1,type:go,format:ii,colorSpace:Qs,depthBuffer:!1},s=Pp(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Pp(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=nv(r)),this._blurMaterial=iv(r,t,e)}return s}_compileMaterial(t){let e=new Ce(this._lodPlanes[0],t);this._renderer.compile(e,Yu)}_sceneToCubeUV(t,e,n,s,r){let l=new Ge(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(Rp),u.toneMapping=cs,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let x=new qe({name:"PMREM.Background",side:Ze,depthWrite:!1,depthTest:!1}),p=new Ce(new Ye,x),m=!1,v=t.background;v?v.isColor&&(x.color.copy(v),t.background=null,m=!0):(x.color.copy(Rp),m=!0);for(let w=0;w<6;w++){let S=w%3;S===0?(l.up.set(0,c[w],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[w],r.y,r.z)):S===1?(l.up.set(0,0,c[w]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[w],r.z)):(l.up.set(0,c[w],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[w]));let A=this._cubeSize;jc(s,S*A,w>2?A:0,A,A),u.setRenderTarget(s),m&&u.render(p,l),u.render(t,l)}p.geometry.dispose(),p.material.dispose(),u.toneMapping=f,u.autoClear=d,t.background=v}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===lr||t.mapping===cr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Dp()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Lp());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Ce(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;jc(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,Yu)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Ip[(s-r-1)%Ip.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Ce(this._lodPlanes[s],c),d=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*pr-1),x=r/g,p=isFinite(r)?1+Math.floor(h*x):pr;p>pr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${pr}`);let m=[],v=0;for(let _=0;_<pr;++_){let M=_/x,y=Math.exp(-M*M/2);m.push(y),_===0?v+=y:_<p&&(v+=2*y)}for(let _=0;_<m.length;_++)m[_]=m[_]/v;d.envMap.value=t.texture,d.samples.value=p,d.weights.value=m,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:w}=this;d.dTheta.value=g,d.mipInt.value=w-n;let S=this._sizeLods[s],A=3*S*(s>w-_o?s-w+_o:0),E=4*(this._cubeSize-S);jc(e,A,E,3*S,2*S),l.setRenderTarget(e),l.render(u,Yu)}};function nv(i){let t=[],e=[],n=[],s=i,r=i-_o+1+Cp.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>i-_o?l=Cp[o-i+_o-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,x=3,p=2,m=1,v=new Float32Array(x*g*f),w=new Float32Array(p*g*f),S=new Float32Array(m*g*f);for(let E=0;E<f;E++){let _=E%3*2/3-1,M=E>2?0:-1,y=[_,M,0,_+2/3,M,0,_+2/3,M+1,0,_,M,0,_+2/3,M+1,0,_,M+1,0];v.set(y,x*g*E),w.set(d,p*g*E);let b=[E,E,E,E,E,E];S.set(b,m*g*E)}let A=new me;A.setAttribute("position",new xn(v,x)),A.setAttribute("uv",new xn(w,p)),A.setAttribute("faceIndex",new xn(S,m)),t.push(A),s>_o&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Pp(i,t,e){let n=new Pi(i,t,e);return n.texture.mapping=Da,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function jc(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function iv(i,t,e){let n=new Float32Array(pr),s=new O(0,1,0);return new Le({name:"SphericalGaussianBlur",defines:{n:pr,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:lf(),fragmentShader:`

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
		`,blending:ls,depthTest:!1,depthWrite:!1})}function Lp(){return new Le({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:lf(),fragmentShader:`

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
		`,blending:ls,depthTest:!1,depthWrite:!1})}function Dp(){return new Le({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:lf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ls,depthTest:!1,depthWrite:!1})}function lf(){return`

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
	`}function sv(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===dc||l===pc,h=l===lr||l===cr;if(c||h){let u=t.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new Qc(i)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return c&&f&&f.height>0||h&&f&&s(f)?(e===null&&(e=new Qc(i)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function rv(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&eo("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function ov(i,t,e,n){let s={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let g in d.attributes)t.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete s[d.id];let f=r.get(d);f&&(t.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function l(u){let d=u.attributes;for(let f in d)t.update(d[f],i.ARRAY_BUFFER)}function c(u){let d=[],f=u.index,g=u.attributes.position,x=0;if(f!==null){let v=f.array;x=f.version;for(let w=0,S=v.length;w<S;w+=3){let A=v[w+0],E=v[w+1],_=v[w+2];d.push(A,E,E,_,_,A)}}else if(g!==void 0){let v=g.array;x=g.version;for(let w=0,S=v.length/3-1;w<S;w+=3){let A=w+0,E=w+1,_=w+2;d.push(A,E,E,_,_,A)}}else return;let p=new(Vu(d)?ua:ha)(d,1);p.version=x;let m=r.get(u);m&&t.remove(m),r.set(u,p)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function av(i,t,e){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,f){i.drawElements(n,f,r,d*o),e.update(f,n,1)}function c(d,f,g){g!==0&&(i.drawElementsInstanced(n,f,r,d*o,g),e.update(f,n,g))}function h(d,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,g);let p=0;for(let m=0;m<g;m++)p+=f[m];e.update(p,n,1)}function u(d,f,g,x){if(g===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<d.length;m++)c(d[m]/o,f[m],x[m]);else{p.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,x,0,g);let m=0;for(let v=0;v<g;v++)m+=f[v]*x[v];e.update(m,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function lv(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function cv(i,t,e){let n=new WeakMap,s=new be;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let y=function(){_.dispose(),n.delete(a),a.removeEventListener("dispose",y)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],w=0;f===!0&&(w=1),g===!0&&(w=2),x===!0&&(w=3);let S=a.attributes.position.count*w,A=1;S>t.maxTextureSize&&(A=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);let E=new Float32Array(S*A*4*u),_=new ca(E,S,A,u);_.type=Fi,_.needsUpdate=!0;let M=w*4;for(let b=0;b<u;b++){let T=p[b],R=m[b],D=v[b],z=S*A*4*b;for(let W=0;W<T.count;W++){let V=W*M;f===!0&&(s.fromBufferAttribute(T,W),E[z+V+0]=s.x,E[z+V+1]=s.y,E[z+V+2]=s.z,E[z+V+3]=0),g===!0&&(s.fromBufferAttribute(R,W),E[z+V+4]=s.x,E[z+V+5]=s.y,E[z+V+6]=s.z,E[z+V+7]=0),x===!0&&(s.fromBufferAttribute(D,W),E[z+V+8]=s.x,E[z+V+9]=s.y,E[z+V+10]=s.z,E[z+V+11]=D.itemSize===4?s.w:1)}}d={count:u,texture:_,size:new St(S,A)},n.set(a,d),a.addEventListener("dispose",y)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let g=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function hv(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var Kp=new On,Up=new ga(1,1),Qp=new ca,t0=new Nl,e0=new fa,Np=[],Fp=[],Op=new Float32Array(16),kp=new Float32Array(9),Bp=new Float32Array(4);function So(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Np[s];if(r===void 0&&(r=new Float32Array(s),Np[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function en(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function nn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function th(i,t){let e=Fp[t];e===void 0&&(e=new Int32Array(t),Fp[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function uv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function fv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(en(e,t))return;i.uniform2fv(this.addr,t),nn(e,t)}}function dv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(en(e,t))return;i.uniform3fv(this.addr,t),nn(e,t)}}function pv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(en(e,t))return;i.uniform4fv(this.addr,t),nn(e,t)}}function mv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(en(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),nn(e,t)}else{if(en(e,n))return;Bp.set(n),i.uniformMatrix2fv(this.addr,!1,Bp),nn(e,n)}}function gv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(en(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),nn(e,t)}else{if(en(e,n))return;kp.set(n),i.uniformMatrix3fv(this.addr,!1,kp),nn(e,n)}}function xv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(en(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),nn(e,t)}else{if(en(e,n))return;Op.set(n),i.uniformMatrix4fv(this.addr,!1,Op),nn(e,n)}}function yv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function vv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(en(e,t))return;i.uniform2iv(this.addr,t),nn(e,t)}}function _v(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(en(e,t))return;i.uniform3iv(this.addr,t),nn(e,t)}}function bv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(en(e,t))return;i.uniform4iv(this.addr,t),nn(e,t)}}function Mv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Sv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(en(e,t))return;i.uniform2uiv(this.addr,t),nn(e,t)}}function wv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(en(e,t))return;i.uniform3uiv(this.addr,t),nn(e,t)}}function Tv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(en(e,t))return;i.uniform4uiv(this.addr,t),nn(e,t)}}function Ev(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Up.compareFunction=ku,r=Up):r=Kp,e.setTexture2D(t||r,s)}function Av(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||t0,s)}function Cv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||e0,s)}function Rv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Qp,s)}function Iv(i){switch(i){case 5126:return uv;case 35664:return fv;case 35665:return dv;case 35666:return pv;case 35674:return mv;case 35675:return gv;case 35676:return xv;case 5124:case 35670:return yv;case 35667:case 35671:return vv;case 35668:case 35672:return _v;case 35669:case 35673:return bv;case 5125:return Mv;case 36294:return Sv;case 36295:return wv;case 36296:return Tv;case 35678:case 36198:case 36298:case 36306:case 35682:return Ev;case 35679:case 36299:case 36307:return Av;case 35680:case 36300:case 36308:case 36293:return Cv;case 36289:case 36303:case 36311:case 36292:return Rv}}function Pv(i,t){i.uniform1fv(this.addr,t)}function Lv(i,t){let e=So(t,this.size,2);i.uniform2fv(this.addr,e)}function Dv(i,t){let e=So(t,this.size,3);i.uniform3fv(this.addr,e)}function Uv(i,t){let e=So(t,this.size,4);i.uniform4fv(this.addr,e)}function Nv(i,t){let e=So(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Fv(i,t){let e=So(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Ov(i,t){let e=So(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function kv(i,t){i.uniform1iv(this.addr,t)}function Bv(i,t){i.uniform2iv(this.addr,t)}function zv(i,t){i.uniform3iv(this.addr,t)}function Vv(i,t){i.uniform4iv(this.addr,t)}function Gv(i,t){i.uniform1uiv(this.addr,t)}function Hv(i,t){i.uniform2uiv(this.addr,t)}function Wv(i,t){i.uniform3uiv(this.addr,t)}function Xv(i,t){i.uniform4uiv(this.addr,t)}function qv(i,t,e){let n=this.cache,s=t.length,r=th(e,s);en(n,r)||(i.uniform1iv(this.addr,r),nn(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Kp,r[o])}function Yv(i,t,e){let n=this.cache,s=t.length,r=th(e,s);en(n,r)||(i.uniform1iv(this.addr,r),nn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||t0,r[o])}function Zv(i,t,e){let n=this.cache,s=t.length,r=th(e,s);en(n,r)||(i.uniform1iv(this.addr,r),nn(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||e0,r[o])}function Jv(i,t,e){let n=this.cache,s=t.length,r=th(e,s);en(n,r)||(i.uniform1iv(this.addr,r),nn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Qp,r[o])}function $v(i){switch(i){case 5126:return Pv;case 35664:return Lv;case 35665:return Dv;case 35666:return Uv;case 35674:return Nv;case 35675:return Fv;case 35676:return Ov;case 5124:case 35670:return kv;case 35667:case 35671:return Bv;case 35668:case 35672:return zv;case 35669:case 35673:return Vv;case 5125:return Gv;case 36294:return Hv;case 36295:return Wv;case 36296:return Xv;case 35678:case 36198:case 36298:case 36306:case 35682:return qv;case 35679:case 36299:case 36307:return Yv;case 35680:case 36300:case 36308:case 36293:return Zv;case 36289:case 36303:case 36311:case 36292:return Jv}}var Qu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Iv(e.type)}},tf=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=$v(e.type)}},ef=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Ku=/(\w+)(\])?(\[|\.)?/g;function zp(i,t){i.seq.push(t),i.map[t.id]=t}function jv(i,t,e){let n=i.name,s=n.length;for(Ku.lastIndex=0;;){let r=Ku.exec(n),o=Ku.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){zp(e,c===void 0?new Qu(a,i,t):new tf(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new ef(a),zp(e,u)),e=u}}}var bo=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);jv(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Vp(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Kv=37297,Qv=0;function t_(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Gp=new ue;function e_(i){we._getMatrix(Gp,we.workingColorSpace,i);let t=`mat3( ${Gp.elements.map(e=>e.toFixed(4))} )`;switch(we.getTransfer(i)){case oa:return[t,"LinearTransferOETF"];case Pe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Hp(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+t_(i.getShaderSource(t),a)}else return r}function n_(i,t){let e=e_(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function i_(i,t){let e;switch(t){case tp:e="Linear";break;case ep:e="Reinhard";break;case np:e="Cineon";break;case ip:e="ACESFilmic";break;case rp:e="AgX";break;case op:e="Neutral";break;case sp:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Kc=new O;function s_(){we.getLuminanceCoefficients(Kc);let i=Kc.x.toFixed(4),t=Kc.y.toFixed(4),e=Kc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function r_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ba).join(`
`)}function o_(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function a_(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Ba(i){return i!==""}function Wp(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Xp(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var l_=/^[ \t]*#include +<([\w\d./]+)>/gm;function nf(i){return i.replace(l_,h_)}var c_=new Map;function h_(i,t){let e=ge[t];if(e===void 0){let n=c_.get(t);if(n!==void 0)e=ge[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return nf(e)}var u_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function qp(i){return i.replace(u_,f_)}function f_(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Yp(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function d_(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===wu?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Nd?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Ni&&(t="SHADOWMAP_TYPE_VSM"),t}function p_(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case lr:case cr:t="ENVMAP_TYPE_CUBE";break;case Da:t="ENVMAP_TYPE_CUBE_UV";break}return t}function m_(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===cr&&(t="ENVMAP_MODE_REFRACTION"),t}function g_(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Au:t="ENVMAP_BLENDING_MULTIPLY";break;case Kd:t="ENVMAP_BLENDING_MIX";break;case Qd:t="ENVMAP_BLENDING_ADD";break}return t}function x_(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function y_(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=d_(e),c=p_(e),h=m_(e),u=g_(e),d=x_(e),f=r_(e),g=o_(r),x=s.createProgram(),p,m,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ba).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ba).join(`
`),m.length>0&&(m+=`
`)):(p=[Yp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ba).join(`
`),m=[Yp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==cs?"#define TONE_MAPPING":"",e.toneMapping!==cs?ge.tonemapping_pars_fragment:"",e.toneMapping!==cs?i_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ge.colorspace_pars_fragment,n_("linearToOutputTexel",e.outputColorSpace),s_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ba).join(`
`)),o=nf(o),o=Wp(o,e),o=Xp(o,e),a=nf(a),a=Wp(a,e),a=Xp(a,e),o=qp(o),a=qp(a),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,p=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",e.glslVersion===Bu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Bu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let w=v+p+o,S=v+m+a,A=Vp(s,s.VERTEX_SHADER,w),E=Vp(s,s.FRAGMENT_SHADER,S);s.attachShader(x,A),s.attachShader(x,E),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function _(T){if(i.debug.checkShaderErrors){let R=s.getProgramInfoLog(x)||"",D=s.getShaderInfoLog(A)||"",z=s.getShaderInfoLog(E)||"",W=R.trim(),V=D.trim(),Y=z.trim(),G=!0,Z=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(G=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,A,E);else{let F=Hp(s,A,"vertex"),U=Hp(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+W+`
`+F+`
`+U)}else W!==""?console.warn("THREE.WebGLProgram: Program Info Log:",W):(V===""||Y==="")&&(Z=!1);Z&&(T.diagnostics={runnable:G,programLog:W,vertexShader:{log:V,prefix:p},fragmentShader:{log:Y,prefix:m}})}s.deleteShader(A),s.deleteShader(E),M=new bo(s,x),y=a_(s,x)}let M;this.getUniforms=function(){return M===void 0&&_(this),M};let y;this.getAttributes=function(){return y===void 0&&_(this),y};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(x,Kv)),b},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Qv++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=A,this.fragmentShader=E,this}var v_=0,sf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new rf(t),e.set(t,n)),n}},rf=class{constructor(t){this.id=v_++,this.code=t,this.usedTimes=0}};function __(i,t,e,n,s,r,o){let a=new so,l=new sf,c=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(y){return c.add(y),y===0?"uv":`uv${y}`}function p(y,b,T,R,D){let z=R.fog,W=D.geometry,V=y.isMeshStandardMaterial?R.environment:null,Y=(y.isMeshStandardMaterial?e:t).get(y.envMap||V),G=Y&&Y.mapping===Da?Y.image.height:null,Z=g[y.type];y.precision!==null&&(f=s.getMaxPrecision(y.precision),f!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",f,"instead."));let F=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,U=F!==void 0?F.length:0,k=0;W.morphAttributes.position!==void 0&&(k=1),W.morphAttributes.normal!==void 0&&(k=2),W.morphAttributes.color!==void 0&&(k=3);let Q,ct,ft,q;if(Z){let fe=Oi[Z];Q=fe.vertexShader,ct=fe.fragmentShader}else Q=y.vertexShader,ct=y.fragmentShader,l.update(y),ft=l.getVertexShaderID(y),q=l.getFragmentShaderID(y);let J=i.getRenderTarget(),yt=i.state.buffers.depth.getReversed(),wt=D.isInstancedMesh===!0,Lt=D.isBatchedMesh===!0,Ft=!!y.map,_t=!!y.matcap,P=!!Y,$=!!y.aoMap,nt=!!y.lightMap,et=!!y.bumpMap,it=!!y.normalMap,mt=!!y.displacementMap,vt=!!y.emissiveMap,At=!!y.metalnessMap,Ot=!!y.roughnessMap,Kt=y.anisotropy>0,L=y.clearcoat>0,C=y.dispersion>0,X=y.iridescence>0,ot=y.sheen>0,gt=y.transmission>0,at=Kt&&!!y.anisotropyMap,Pt=L&&!!y.clearcoatMap,Tt=L&&!!y.clearcoatNormalMap,Nt=L&&!!y.clearcoatRoughnessMap,ht=X&&!!y.iridescenceMap,st=X&&!!y.iridescenceThicknessMap,lt=ot&&!!y.sheenColorMap,tt=ot&&!!y.sheenRoughnessMap,bt=!!y.specularMap,Ct=!!y.specularColorMap,Bt=!!y.specularIntensityMap,H=gt&&!!y.transmissionMap,Et=gt&&!!y.thicknessMap,It=!!y.gradientMap,Ut=!!y.alphaMap,Rt=y.alphaTest>0,xt=!!y.alphaHash,zt=!!y.extensions,qt=cs;y.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(qt=i.toneMapping);let de={shaderID:Z,shaderType:y.type,shaderName:y.name,vertexShader:Q,fragmentShader:ct,defines:y.defines,customVertexShaderID:ft,customFragmentShaderID:q,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:f,batching:Lt,batchingColor:Lt&&D._colorsTexture!==null,instancing:wt,instancingColor:wt&&D.instanceColor!==null,instancingMorph:wt&&D.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:J===null?i.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:Qs,alphaToCoverage:!!y.alphaToCoverage,map:Ft,matcap:_t,envMap:P,envMapMode:P&&Y.mapping,envMapCubeUVHeight:G,aoMap:$,lightMap:nt,bumpMap:et,normalMap:it,displacementMap:d&&mt,emissiveMap:vt,normalMapObjectSpace:it&&y.normalMapType===hp,normalMapTangentSpace:it&&y.normalMapType===Ou,metalnessMap:At,roughnessMap:Ot,anisotropy:Kt,anisotropyMap:at,clearcoat:L,clearcoatMap:Pt,clearcoatNormalMap:Tt,clearcoatRoughnessMap:Nt,dispersion:C,iridescence:X,iridescenceMap:ht,iridescenceThicknessMap:st,sheen:ot,sheenColorMap:lt,sheenRoughnessMap:tt,specularMap:bt,specularColorMap:Ct,specularIntensityMap:Bt,transmission:gt,transmissionMap:H,thicknessMap:Et,gradientMap:It,opaque:y.transparent===!1&&y.blending===js&&y.alphaToCoverage===!1,alphaMap:Ut,alphaTest:Rt,alphaHash:xt,combine:y.combine,mapUv:Ft&&x(y.map.channel),aoMapUv:$&&x(y.aoMap.channel),lightMapUv:nt&&x(y.lightMap.channel),bumpMapUv:et&&x(y.bumpMap.channel),normalMapUv:it&&x(y.normalMap.channel),displacementMapUv:mt&&x(y.displacementMap.channel),emissiveMapUv:vt&&x(y.emissiveMap.channel),metalnessMapUv:At&&x(y.metalnessMap.channel),roughnessMapUv:Ot&&x(y.roughnessMap.channel),anisotropyMapUv:at&&x(y.anisotropyMap.channel),clearcoatMapUv:Pt&&x(y.clearcoatMap.channel),clearcoatNormalMapUv:Tt&&x(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Nt&&x(y.clearcoatRoughnessMap.channel),iridescenceMapUv:ht&&x(y.iridescenceMap.channel),iridescenceThicknessMapUv:st&&x(y.iridescenceThicknessMap.channel),sheenColorMapUv:lt&&x(y.sheenColorMap.channel),sheenRoughnessMapUv:tt&&x(y.sheenRoughnessMap.channel),specularMapUv:bt&&x(y.specularMap.channel),specularColorMapUv:Ct&&x(y.specularColorMap.channel),specularIntensityMapUv:Bt&&x(y.specularIntensityMap.channel),transmissionMapUv:H&&x(y.transmissionMap.channel),thicknessMapUv:Et&&x(y.thicknessMap.channel),alphaMapUv:Ut&&x(y.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(it||Kt),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!W.attributes.uv&&(Ft||Ut),fog:!!z,useFog:y.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:y.flatShading===!0&&y.wireframe===!1,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:yt,skinning:D.isSkinnedMesh===!0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:U,morphTextureStride:k,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&T.length>0,shadowMapType:i.shadowMap.type,toneMapping:qt,decodeVideoTexture:Ft&&y.map.isVideoTexture===!0&&we.getTransfer(y.map.colorSpace)===Pe,decodeVideoTextureEmissive:vt&&y.emissiveMap.isVideoTexture===!0&&we.getTransfer(y.emissiveMap.colorSpace)===Pe,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===_n,flipSided:y.side===Ze,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:zt&&y.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(zt&&y.extensions.multiDraw===!0||Lt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return de.vertexUv1s=c.has(1),de.vertexUv2s=c.has(2),de.vertexUv3s=c.has(3),c.clear(),de}function m(y){let b=[];if(y.shaderID?b.push(y.shaderID):(b.push(y.customVertexShaderID),b.push(y.customFragmentShaderID)),y.defines!==void 0)for(let T in y.defines)b.push(T),b.push(y.defines[T]);return y.isRawShaderMaterial===!1&&(v(b,y),w(b,y),b.push(i.outputColorSpace)),b.push(y.customProgramCacheKey),b.join()}function v(y,b){y.push(b.precision),y.push(b.outputColorSpace),y.push(b.envMapMode),y.push(b.envMapCubeUVHeight),y.push(b.mapUv),y.push(b.alphaMapUv),y.push(b.lightMapUv),y.push(b.aoMapUv),y.push(b.bumpMapUv),y.push(b.normalMapUv),y.push(b.displacementMapUv),y.push(b.emissiveMapUv),y.push(b.metalnessMapUv),y.push(b.roughnessMapUv),y.push(b.anisotropyMapUv),y.push(b.clearcoatMapUv),y.push(b.clearcoatNormalMapUv),y.push(b.clearcoatRoughnessMapUv),y.push(b.iridescenceMapUv),y.push(b.iridescenceThicknessMapUv),y.push(b.sheenColorMapUv),y.push(b.sheenRoughnessMapUv),y.push(b.specularMapUv),y.push(b.specularColorMapUv),y.push(b.specularIntensityMapUv),y.push(b.transmissionMapUv),y.push(b.thicknessMapUv),y.push(b.combine),y.push(b.fogExp2),y.push(b.sizeAttenuation),y.push(b.morphTargetsCount),y.push(b.morphAttributeCount),y.push(b.numDirLights),y.push(b.numPointLights),y.push(b.numSpotLights),y.push(b.numSpotLightMaps),y.push(b.numHemiLights),y.push(b.numRectAreaLights),y.push(b.numDirLightShadows),y.push(b.numPointLightShadows),y.push(b.numSpotLightShadows),y.push(b.numSpotLightShadowsWithMaps),y.push(b.numLightProbes),y.push(b.shadowMapType),y.push(b.toneMapping),y.push(b.numClippingPlanes),y.push(b.numClipIntersection),y.push(b.depthPacking)}function w(y,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),b.gradientMap&&a.enable(22),y.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),y.push(a.mask)}function S(y){let b=g[y.type],T;if(b){let R=Oi[b];T=bp.clone(R.uniforms)}else T=y.uniforms;return T}function A(y,b){let T;for(let R=0,D=h.length;R<D;R++){let z=h[R];if(z.cacheKey===b){T=z,++T.usedTimes;break}}return T===void 0&&(T=new y_(i,b,y,r),h.push(T)),T}function E(y){if(--y.usedTimes===0){let b=h.indexOf(y);h[b]=h[h.length-1],h.pop(),y.destroy()}}function _(y){l.remove(y)}function M(){l.dispose()}return{getParameters:p,getProgramCacheKey:m,getUniforms:S,acquireProgram:A,releaseProgram:E,releaseShaderCache:_,programs:h,dispose:M}}function b_(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function M_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Zp(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Jp(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u,d,f,g,x,p){let m=i[t];return m===void 0?(m={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:x,group:p},i[t]=m):(m.id=u.id,m.object=u,m.geometry=d,m.material=f,m.groupOrder=g,m.renderOrder=u.renderOrder,m.z=x,m.group=p),t++,m}function a(u,d,f,g,x,p){let m=o(u,d,f,g,x,p);f.transmission>0?n.push(m):f.transparent===!0?s.push(m):e.push(m)}function l(u,d,f,g,x,p){let m=o(u,d,f,g,x,p);f.transmission>0?n.unshift(m):f.transparent===!0?s.unshift(m):e.unshift(m)}function c(u,d){e.length>1&&e.sort(u||M_),n.length>1&&n.sort(d||Zp),s.length>1&&s.sort(d||Zp)}function h(){for(let u=t,d=i.length;u<d;u++){let f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function S_(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Jp,i.set(n,[o])):s>=r.length?(o=new Jp,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function w_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new O,color:new oe};break;case"SpotLight":e={position:new O,direction:new O,color:new oe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new O,color:new oe,distance:0,decay:0};break;case"HemisphereLight":e={direction:new O,skyColor:new oe,groundColor:new oe};break;case"RectAreaLight":e={color:new oe,position:new O,halfWidth:new O,halfHeight:new O};break}return i[t.id]=e,e}}}function T_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new St};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new St};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new St,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var E_=0;function A_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function C_(i){let t=new w_,e=T_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new O);let s=new O,r=new Te,o=new Te;function a(c){let h=0,u=0,d=0;for(let y=0;y<9;y++)n.probe[y].set(0,0,0);let f=0,g=0,x=0,p=0,m=0,v=0,w=0,S=0,A=0,E=0,_=0;c.sort(A_);for(let y=0,b=c.length;y<b;y++){let T=c[y],R=T.color,D=T.intensity,z=T.distance,W=T.shadow&&T.shadow.map?T.shadow.map.texture:null;if(T.isAmbientLight)h+=R.r*D,u+=R.g*D,d+=R.b*D;else if(T.isLightProbe){for(let V=0;V<9;V++)n.probe[V].addScaledVector(T.sh.coefficients[V],D);_++}else if(T.isDirectionalLight){let V=t.get(T);if(V.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let Y=T.shadow,G=e.get(T);G.shadowIntensity=Y.intensity,G.shadowBias=Y.bias,G.shadowNormalBias=Y.normalBias,G.shadowRadius=Y.radius,G.shadowMapSize=Y.mapSize,n.directionalShadow[f]=G,n.directionalShadowMap[f]=W,n.directionalShadowMatrix[f]=T.shadow.matrix,v++}n.directional[f]=V,f++}else if(T.isSpotLight){let V=t.get(T);V.position.setFromMatrixPosition(T.matrixWorld),V.color.copy(R).multiplyScalar(D),V.distance=z,V.coneCos=Math.cos(T.angle),V.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),V.decay=T.decay,n.spot[x]=V;let Y=T.shadow;if(T.map&&(n.spotLightMap[A]=T.map,A++,Y.updateMatrices(T),T.castShadow&&E++),n.spotLightMatrix[x]=Y.matrix,T.castShadow){let G=e.get(T);G.shadowIntensity=Y.intensity,G.shadowBias=Y.bias,G.shadowNormalBias=Y.normalBias,G.shadowRadius=Y.radius,G.shadowMapSize=Y.mapSize,n.spotShadow[x]=G,n.spotShadowMap[x]=W,S++}x++}else if(T.isRectAreaLight){let V=t.get(T);V.color.copy(R).multiplyScalar(D),V.halfWidth.set(T.width*.5,0,0),V.halfHeight.set(0,T.height*.5,0),n.rectArea[p]=V,p++}else if(T.isPointLight){let V=t.get(T);if(V.color.copy(T.color).multiplyScalar(T.intensity),V.distance=T.distance,V.decay=T.decay,T.castShadow){let Y=T.shadow,G=e.get(T);G.shadowIntensity=Y.intensity,G.shadowBias=Y.bias,G.shadowNormalBias=Y.normalBias,G.shadowRadius=Y.radius,G.shadowMapSize=Y.mapSize,G.shadowCameraNear=Y.camera.near,G.shadowCameraFar=Y.camera.far,n.pointShadow[g]=G,n.pointShadowMap[g]=W,n.pointShadowMatrix[g]=T.shadow.matrix,w++}n.point[g]=V,g++}else if(T.isHemisphereLight){let V=t.get(T);V.skyColor.copy(T.color).multiplyScalar(D),V.groundColor.copy(T.groundColor).multiplyScalar(D),n.hemi[m]=V,m++}}p>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Xt.LTC_FLOAT_1,n.rectAreaLTC2=Xt.LTC_FLOAT_2):(n.rectAreaLTC1=Xt.LTC_HALF_1,n.rectAreaLTC2=Xt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let M=n.hash;(M.directionalLength!==f||M.pointLength!==g||M.spotLength!==x||M.rectAreaLength!==p||M.hemiLength!==m||M.numDirectionalShadows!==v||M.numPointShadows!==w||M.numSpotShadows!==S||M.numSpotMaps!==A||M.numLightProbes!==_)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=p,n.point.length=g,n.hemi.length=m,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=w,n.pointShadowMap.length=w,n.spotShadow.length=S,n.spotShadowMap.length=S,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=w,n.spotLightMatrix.length=S+A-E,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=_,M.directionalLength=f,M.pointLength=g,M.spotLength=x,M.rectAreaLength=p,M.hemiLength=m,M.numDirectionalShadows=v,M.numPointShadows=w,M.numSpotShadows=S,M.numSpotMaps=A,M.numLightProbes=_,n.version=E_++)}function l(c,h){let u=0,d=0,f=0,g=0,x=0,p=h.matrixWorldInverse;for(let m=0,v=c.length;m<v;m++){let w=c[m];if(w.isDirectionalLight){let S=n.directional[u];S.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(p),u++}else if(w.isSpotLight){let S=n.spot[f];S.position.setFromMatrixPosition(w.matrixWorld),S.position.applyMatrix4(p),S.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(p),f++}else if(w.isRectAreaLight){let S=n.rectArea[g];S.position.setFromMatrixPosition(w.matrixWorld),S.position.applyMatrix4(p),o.identity(),r.copy(w.matrixWorld),r.premultiply(p),o.extractRotation(r),S.halfWidth.set(w.width*.5,0,0),S.halfHeight.set(0,w.height*.5,0),S.halfWidth.applyMatrix4(o),S.halfHeight.applyMatrix4(o),g++}else if(w.isPointLight){let S=n.point[d];S.position.setFromMatrixPosition(w.matrixWorld),S.position.applyMatrix4(p),d++}else if(w.isHemisphereLight){let S=n.hemi[x];S.direction.setFromMatrixPosition(w.matrixWorld),S.direction.transformDirection(p),x++}}}return{setup:a,setupView:l,state:n}}function $p(i){let t=new C_(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function R_(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new $p(i),t.set(s,[a])):r>=o.length?(a=new $p(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var I_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,P_=`uniform sampler2D shadow_pass;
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
}`;function L_(i,t,e){let n=new ao,s=new St,r=new St,o=new be,a=new ql({depthPacking:cp}),l=new Yl,c={},h=e.maxTextureSize,u={[is]:Ze,[Ze]:is,[_n]:_n},d=new Le({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new St},radius:{value:4}},vertexShader:I_,fragmentShader:P_}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new me;g.setAttribute("position",new xn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Ce(g,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=wu;let m=this.type;this.render=function(E,_,M){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||E.length===0)return;let y=i.getRenderTarget(),b=i.getActiveCubeFace(),T=i.getActiveMipmapLevel(),R=i.state;R.setBlending(ls),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);let D=m!==Ni&&this.type===Ni,z=m===Ni&&this.type!==Ni;for(let W=0,V=E.length;W<V;W++){let Y=E[W],G=Y.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",Y,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);let Z=G.getFrameExtents();if(s.multiply(Z),r.copy(G.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Z.x),s.x=r.x*Z.x,G.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Z.y),s.y=r.y*Z.y,G.mapSize.y=r.y)),G.map===null||D===!0||z===!0){let U=this.type!==Ni?{minFilter:ei,magFilter:ei}:{};G.map!==null&&G.map.dispose(),G.map=new Pi(s.x,s.y,U),G.map.texture.name=Y.name+".shadowMap",G.camera.updateProjectionMatrix()}i.setRenderTarget(G.map),i.clear();let F=G.getViewportCount();for(let U=0;U<F;U++){let k=G.getViewport(U);o.set(r.x*k.x,r.y*k.y,r.x*k.z,r.y*k.w),R.viewport(o),G.updateMatrices(Y,U),n=G.getFrustum(),S(_,M,G.camera,Y,this.type)}G.isPointLightShadow!==!0&&this.type===Ni&&v(G,M),G.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(y,b,T)};function v(E,_){let M=t.update(x);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new Pi(s.x,s.y)),d.uniforms.shadow_pass.value=E.map.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(_,null,M,d,x,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(_,null,M,f,x,null)}function w(E,_,M,y){let b=null,T=M.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(T!==void 0)b=T;else if(b=M.isPointLight===!0?l:a,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let R=b.uuid,D=_.uuid,z=c[R];z===void 0&&(z={},c[R]=z);let W=z[D];W===void 0&&(W=b.clone(),z[D]=W,_.addEventListener("dispose",A)),b=W}if(b.visible=_.visible,b.wireframe=_.wireframe,y===Ni?b.side=_.shadowSide!==null?_.shadowSide:_.side:b.side=_.shadowSide!==null?_.shadowSide:u[_.side],b.alphaMap=_.alphaMap,b.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,b.map=_.map,b.clipShadows=_.clipShadows,b.clippingPlanes=_.clippingPlanes,b.clipIntersection=_.clipIntersection,b.displacementMap=_.displacementMap,b.displacementScale=_.displacementScale,b.displacementBias=_.displacementBias,b.wireframeLinewidth=_.wireframeLinewidth,b.linewidth=_.linewidth,M.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let R=i.properties.get(b);R.light=M}return b}function S(E,_,M,y,b){if(E.visible===!1)return;if(E.layers.test(_.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&b===Ni)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,E.matrixWorld);let D=t.update(E),z=E.material;if(Array.isArray(z)){let W=D.groups;for(let V=0,Y=W.length;V<Y;V++){let G=W[V],Z=z[G.materialIndex];if(Z&&Z.visible){let F=w(E,Z,y,b);E.onBeforeShadow(i,E,_,M,D,F,G),i.renderBufferDirect(M,null,D,F,E,G),E.onAfterShadow(i,E,_,M,D,F,G)}}}else if(z.visible){let W=w(E,z,y,b);E.onBeforeShadow(i,E,_,M,D,W,null),i.renderBufferDirect(M,null,D,W,E,null),E.onAfterShadow(i,E,_,M,D,W,null)}}let R=E.children;for(let D=0,z=R.length;D<z;D++)S(R[D],_,M,y,b)}function A(E){E.target.removeEventListener("dispose",A);for(let M in c){let y=c[M],b=E.target.uuid;b in y&&(y[b].dispose(),delete y[b])}}}var D_={[oc]:ac,[lc]:uc,[cc]:fc,[Ks]:hc,[ac]:oc,[uc]:lc,[fc]:cc,[hc]:Ks};function U_(i,t){function e(){let H=!1,Et=new be,It=null,Ut=new be(0,0,0,0);return{setMask:function(Rt){It!==Rt&&!H&&(i.colorMask(Rt,Rt,Rt,Rt),It=Rt)},setLocked:function(Rt){H=Rt},setClear:function(Rt,xt,zt,qt,de){de===!0&&(Rt*=qt,xt*=qt,zt*=qt),Et.set(Rt,xt,zt,qt),Ut.equals(Et)===!1&&(i.clearColor(Rt,xt,zt,qt),Ut.copy(Et))},reset:function(){H=!1,It=null,Ut.set(-1,0,0,0)}}}function n(){let H=!1,Et=!1,It=null,Ut=null,Rt=null;return{setReversed:function(xt){if(Et!==xt){let zt=t.get("EXT_clip_control");xt?zt.clipControlEXT(zt.LOWER_LEFT_EXT,zt.ZERO_TO_ONE_EXT):zt.clipControlEXT(zt.LOWER_LEFT_EXT,zt.NEGATIVE_ONE_TO_ONE_EXT),Et=xt;let qt=Rt;Rt=null,this.setClear(qt)}},getReversed:function(){return Et},setTest:function(xt){xt?J(i.DEPTH_TEST):yt(i.DEPTH_TEST)},setMask:function(xt){It!==xt&&!H&&(i.depthMask(xt),It=xt)},setFunc:function(xt){if(Et&&(xt=D_[xt]),Ut!==xt){switch(xt){case oc:i.depthFunc(i.NEVER);break;case ac:i.depthFunc(i.ALWAYS);break;case lc:i.depthFunc(i.LESS);break;case Ks:i.depthFunc(i.LEQUAL);break;case cc:i.depthFunc(i.EQUAL);break;case hc:i.depthFunc(i.GEQUAL);break;case uc:i.depthFunc(i.GREATER);break;case fc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ut=xt}},setLocked:function(xt){H=xt},setClear:function(xt){Rt!==xt&&(Et&&(xt=1-xt),i.clearDepth(xt),Rt=xt)},reset:function(){H=!1,It=null,Ut=null,Rt=null,Et=!1}}}function s(){let H=!1,Et=null,It=null,Ut=null,Rt=null,xt=null,zt=null,qt=null,de=null;return{setTest:function(fe){H||(fe?J(i.STENCIL_TEST):yt(i.STENCIL_TEST))},setMask:function(fe){Et!==fe&&!H&&(i.stencilMask(fe),Et=fe)},setFunc:function(fe,pe,Ue){(It!==fe||Ut!==pe||Rt!==Ue)&&(i.stencilFunc(fe,pe,Ue),It=fe,Ut=pe,Rt=Ue)},setOp:function(fe,pe,Ue){(xt!==fe||zt!==pe||qt!==Ue)&&(i.stencilOp(fe,pe,Ue),xt=fe,zt=pe,qt=Ue)},setLocked:function(fe){H=fe},setClear:function(fe){de!==fe&&(i.clearStencil(fe),de=fe)},reset:function(){H=!1,Et=null,It=null,Ut=null,Rt=null,xt=null,zt=null,qt=null,de=null}}}let r=new e,o=new n,a=new s,l=new WeakMap,c=new WeakMap,h={},u={},d=new WeakMap,f=[],g=null,x=!1,p=null,m=null,v=null,w=null,S=null,A=null,E=null,_=new oe(0,0,0),M=0,y=!1,b=null,T=null,R=null,D=null,z=null,W=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,Y=0,G=i.getParameter(i.VERSION);G.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(G)[1]),V=Y>=1):G.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),V=Y>=2);let Z=null,F={},U=i.getParameter(i.SCISSOR_BOX),k=i.getParameter(i.VIEWPORT),Q=new be().fromArray(U),ct=new be().fromArray(k);function ft(H,Et,It,Ut){let Rt=new Uint8Array(4),xt=i.createTexture();i.bindTexture(H,xt),i.texParameteri(H,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(H,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let zt=0;zt<It;zt++)H===i.TEXTURE_3D||H===i.TEXTURE_2D_ARRAY?i.texImage3D(Et,0,i.RGBA,1,1,Ut,0,i.RGBA,i.UNSIGNED_BYTE,Rt):i.texImage2D(Et+zt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Rt);return xt}let q={};q[i.TEXTURE_2D]=ft(i.TEXTURE_2D,i.TEXTURE_2D,1),q[i.TEXTURE_CUBE_MAP]=ft(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),q[i.TEXTURE_2D_ARRAY]=ft(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),q[i.TEXTURE_3D]=ft(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),J(i.DEPTH_TEST),o.setFunc(Ks),et(!1),it(Su),J(i.CULL_FACE),$(ls);function J(H){h[H]!==!0&&(i.enable(H),h[H]=!0)}function yt(H){h[H]!==!1&&(i.disable(H),h[H]=!1)}function wt(H,Et){return u[H]!==Et?(i.bindFramebuffer(H,Et),u[H]=Et,H===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=Et),H===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=Et),!0):!1}function Lt(H,Et){let It=f,Ut=!1;if(H){It=d.get(Et),It===void 0&&(It=[],d.set(Et,It));let Rt=H.textures;if(It.length!==Rt.length||It[0]!==i.COLOR_ATTACHMENT0){for(let xt=0,zt=Rt.length;xt<zt;xt++)It[xt]=i.COLOR_ATTACHMENT0+xt;It.length=Rt.length,Ut=!0}}else It[0]!==i.BACK&&(It[0]=i.BACK,Ut=!0);Ut&&i.drawBuffers(It)}function Ft(H){return g!==H?(i.useProgram(H),g=H,!0):!1}let _t={[As]:i.FUNC_ADD,[Fd]:i.FUNC_SUBTRACT,[Od]:i.FUNC_REVERSE_SUBTRACT};_t[kd]=i.MIN,_t[Bd]=i.MAX;let P={[zd]:i.ZERO,[po]:i.ONE,[Vd]:i.SRC_COLOR,[Rl]:i.SRC_ALPHA,[Yd]:i.SRC_ALPHA_SATURATE,[Xd]:i.DST_COLOR,[Hd]:i.DST_ALPHA,[Gd]:i.ONE_MINUS_SRC_COLOR,[jr]:i.ONE_MINUS_SRC_ALPHA,[qd]:i.ONE_MINUS_DST_COLOR,[Wd]:i.ONE_MINUS_DST_ALPHA,[Zd]:i.CONSTANT_COLOR,[Jd]:i.ONE_MINUS_CONSTANT_COLOR,[$d]:i.CONSTANT_ALPHA,[jd]:i.ONE_MINUS_CONSTANT_ALPHA};function $(H,Et,It,Ut,Rt,xt,zt,qt,de,fe){if(H===ls){x===!0&&(yt(i.BLEND),x=!1);return}if(x===!1&&(J(i.BLEND),x=!0),H!==rc){if(H!==p||fe!==y){if((m!==As||S!==As)&&(i.blendEquation(i.FUNC_ADD),m=As,S=As),fe)switch(H){case js:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ar:i.blendFunc(i.ONE,i.ONE);break;case Tu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Eu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}else switch(H){case js:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ar:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Tu:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Eu:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}v=null,w=null,A=null,E=null,_.set(0,0,0),M=0,p=H,y=fe}return}Rt=Rt||Et,xt=xt||It,zt=zt||Ut,(Et!==m||Rt!==S)&&(i.blendEquationSeparate(_t[Et],_t[Rt]),m=Et,S=Rt),(It!==v||Ut!==w||xt!==A||zt!==E)&&(i.blendFuncSeparate(P[It],P[Ut],P[xt],P[zt]),v=It,w=Ut,A=xt,E=zt),(qt.equals(_)===!1||de!==M)&&(i.blendColor(qt.r,qt.g,qt.b,de),_.copy(qt),M=de),p=H,y=!1}function nt(H,Et){H.side===_n?yt(i.CULL_FACE):J(i.CULL_FACE);let It=H.side===Ze;Et&&(It=!It),et(It),H.blending===js&&H.transparent===!1?$(ls):$(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),o.setFunc(H.depthFunc),o.setTest(H.depthTest),o.setMask(H.depthWrite),r.setMask(H.colorWrite);let Ut=H.stencilWrite;a.setTest(Ut),Ut&&(a.setMask(H.stencilWriteMask),a.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),a.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),vt(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?J(i.SAMPLE_ALPHA_TO_COVERAGE):yt(i.SAMPLE_ALPHA_TO_COVERAGE)}function et(H){b!==H&&(H?i.frontFace(i.CW):i.frontFace(i.CCW),b=H)}function it(H){H!==Dd?(J(i.CULL_FACE),H!==T&&(H===Su?i.cullFace(i.BACK):H===Ud?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):yt(i.CULL_FACE),T=H}function mt(H){H!==R&&(V&&i.lineWidth(H),R=H)}function vt(H,Et,It){H?(J(i.POLYGON_OFFSET_FILL),(D!==Et||z!==It)&&(i.polygonOffset(Et,It),D=Et,z=It)):yt(i.POLYGON_OFFSET_FILL)}function At(H){H?J(i.SCISSOR_TEST):yt(i.SCISSOR_TEST)}function Ot(H){H===void 0&&(H=i.TEXTURE0+W-1),Z!==H&&(i.activeTexture(H),Z=H)}function Kt(H,Et,It){It===void 0&&(Z===null?It=i.TEXTURE0+W-1:It=Z);let Ut=F[It];Ut===void 0&&(Ut={type:void 0,texture:void 0},F[It]=Ut),(Ut.type!==H||Ut.texture!==Et)&&(Z!==It&&(i.activeTexture(It),Z=It),i.bindTexture(H,Et||q[H]),Ut.type=H,Ut.texture=Et)}function L(){let H=F[Z];H!==void 0&&H.type!==void 0&&(i.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function C(){try{i.compressedTexImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function X(){try{i.compressedTexImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ot(){try{i.texSubImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function gt(){try{i.texSubImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function at(){try{i.compressedTexSubImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Pt(){try{i.compressedTexSubImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Tt(){try{i.texStorage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Nt(){try{i.texStorage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ht(){try{i.texImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function st(){try{i.texImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function lt(H){Q.equals(H)===!1&&(i.scissor(H.x,H.y,H.z,H.w),Q.copy(H))}function tt(H){ct.equals(H)===!1&&(i.viewport(H.x,H.y,H.z,H.w),ct.copy(H))}function bt(H,Et){let It=c.get(Et);It===void 0&&(It=new WeakMap,c.set(Et,It));let Ut=It.get(H);Ut===void 0&&(Ut=i.getUniformBlockIndex(Et,H.name),It.set(H,Ut))}function Ct(H,Et){let Ut=c.get(Et).get(H);l.get(Et)!==Ut&&(i.uniformBlockBinding(Et,Ut,H.__bindingPointIndex),l.set(Et,Ut))}function Bt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},Z=null,F={},u={},d=new WeakMap,f=[],g=null,x=!1,p=null,m=null,v=null,w=null,S=null,A=null,E=null,_=new oe(0,0,0),M=0,y=!1,b=null,T=null,R=null,D=null,z=null,Q.set(0,0,i.canvas.width,i.canvas.height),ct.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:J,disable:yt,bindFramebuffer:wt,drawBuffers:Lt,useProgram:Ft,setBlending:$,setMaterial:nt,setFlipSided:et,setCullFace:it,setLineWidth:mt,setPolygonOffset:vt,setScissorTest:At,activeTexture:Ot,bindTexture:Kt,unbindTexture:L,compressedTexImage2D:C,compressedTexImage3D:X,texImage2D:ht,texImage3D:st,updateUBOMapping:bt,uniformBlockBinding:Ct,texStorage2D:Tt,texStorage3D:Nt,texSubImage2D:ot,texSubImage3D:gt,compressedTexSubImage2D:at,compressedTexSubImage3D:Pt,scissor:lt,viewport:tt,reset:Bt}}function N_(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new St,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(L,C){return f?new OffscreenCanvas(L,C):la("canvas")}function x(L,C,X){let ot=1,gt=Kt(L);if((gt.width>X||gt.height>X)&&(ot=X/Math.max(gt.width,gt.height)),ot<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let at=Math.floor(ot*gt.width),Pt=Math.floor(ot*gt.height);u===void 0&&(u=g(at,Pt));let Tt=C?g(at,Pt):u;return Tt.width=at,Tt.height=Pt,Tt.getContext("2d").drawImage(L,0,0,at,Pt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+gt.width+"x"+gt.height+") to ("+at+"x"+Pt+")."),Tt}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+gt.width+"x"+gt.height+")."),L;return L}function p(L){return L.generateMipmaps}function m(L){i.generateMipmap(L)}function v(L){return L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?i.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(L,C,X,ot,gt=!1){if(L!==null){if(i[L]!==void 0)return i[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let at=C;if(C===i.RED&&(X===i.FLOAT&&(at=i.R32F),X===i.HALF_FLOAT&&(at=i.R16F),X===i.UNSIGNED_BYTE&&(at=i.R8)),C===i.RED_INTEGER&&(X===i.UNSIGNED_BYTE&&(at=i.R8UI),X===i.UNSIGNED_SHORT&&(at=i.R16UI),X===i.UNSIGNED_INT&&(at=i.R32UI),X===i.BYTE&&(at=i.R8I),X===i.SHORT&&(at=i.R16I),X===i.INT&&(at=i.R32I)),C===i.RG&&(X===i.FLOAT&&(at=i.RG32F),X===i.HALF_FLOAT&&(at=i.RG16F),X===i.UNSIGNED_BYTE&&(at=i.RG8)),C===i.RG_INTEGER&&(X===i.UNSIGNED_BYTE&&(at=i.RG8UI),X===i.UNSIGNED_SHORT&&(at=i.RG16UI),X===i.UNSIGNED_INT&&(at=i.RG32UI),X===i.BYTE&&(at=i.RG8I),X===i.SHORT&&(at=i.RG16I),X===i.INT&&(at=i.RG32I)),C===i.RGB_INTEGER&&(X===i.UNSIGNED_BYTE&&(at=i.RGB8UI),X===i.UNSIGNED_SHORT&&(at=i.RGB16UI),X===i.UNSIGNED_INT&&(at=i.RGB32UI),X===i.BYTE&&(at=i.RGB8I),X===i.SHORT&&(at=i.RGB16I),X===i.INT&&(at=i.RGB32I)),C===i.RGBA_INTEGER&&(X===i.UNSIGNED_BYTE&&(at=i.RGBA8UI),X===i.UNSIGNED_SHORT&&(at=i.RGBA16UI),X===i.UNSIGNED_INT&&(at=i.RGBA32UI),X===i.BYTE&&(at=i.RGBA8I),X===i.SHORT&&(at=i.RGBA16I),X===i.INT&&(at=i.RGBA32I)),C===i.RGB&&(X===i.UNSIGNED_INT_5_9_9_9_REV&&(at=i.RGB9_E5),X===i.UNSIGNED_INT_10F_11F_11F_REV&&(at=i.R11F_G11F_B10F)),C===i.RGBA){let Pt=gt?oa:we.getTransfer(ot);X===i.FLOAT&&(at=i.RGBA32F),X===i.HALF_FLOAT&&(at=i.RGBA16F),X===i.UNSIGNED_BYTE&&(at=Pt===Pe?i.SRGB8_ALPHA8:i.RGBA8),X===i.UNSIGNED_SHORT_4_4_4_4&&(at=i.RGBA4),X===i.UNSIGNED_SHORT_5_5_5_1&&(at=i.RGB5_A1)}return(at===i.R16F||at===i.R32F||at===i.RG16F||at===i.RG32F||at===i.RGBA16F||at===i.RGBA32F)&&t.get("EXT_color_buffer_float"),at}function S(L,C){let X;return L?C===null||C===Ps||C===xo?X=i.DEPTH24_STENCIL8:C===Fi?X=i.DEPTH32F_STENCIL8:C===mo&&(X=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===Ps||C===xo?X=i.DEPTH_COMPONENT24:C===Fi?X=i.DEPTH_COMPONENT32F:C===mo&&(X=i.DEPTH_COMPONENT16),X}function A(L,C){return p(L)===!0||L.isFramebufferTexture&&L.minFilter!==ei&&L.minFilter!==bi?Math.log2(Math.max(C.width,C.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?C.mipmaps.length:1}function E(L){let C=L.target;C.removeEventListener("dispose",E),M(C),C.isVideoTexture&&h.delete(C)}function _(L){let C=L.target;C.removeEventListener("dispose",_),b(C)}function M(L){let C=n.get(L);if(C.__webglInit===void 0)return;let X=L.source,ot=d.get(X);if(ot){let gt=ot[C.__cacheKey];gt.usedTimes--,gt.usedTimes===0&&y(L),Object.keys(ot).length===0&&d.delete(X)}n.remove(L)}function y(L){let C=n.get(L);i.deleteTexture(C.__webglTexture);let X=L.source,ot=d.get(X);delete ot[C.__cacheKey],o.memory.textures--}function b(L){let C=n.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),n.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let ot=0;ot<6;ot++){if(Array.isArray(C.__webglFramebuffer[ot]))for(let gt=0;gt<C.__webglFramebuffer[ot].length;gt++)i.deleteFramebuffer(C.__webglFramebuffer[ot][gt]);else i.deleteFramebuffer(C.__webglFramebuffer[ot]);C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer[ot])}else{if(Array.isArray(C.__webglFramebuffer))for(let ot=0;ot<C.__webglFramebuffer.length;ot++)i.deleteFramebuffer(C.__webglFramebuffer[ot]);else i.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&i.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let ot=0;ot<C.__webglColorRenderbuffer.length;ot++)C.__webglColorRenderbuffer[ot]&&i.deleteRenderbuffer(C.__webglColorRenderbuffer[ot]);C.__webglDepthRenderbuffer&&i.deleteRenderbuffer(C.__webglDepthRenderbuffer)}let X=L.textures;for(let ot=0,gt=X.length;ot<gt;ot++){let at=n.get(X[ot]);at.__webglTexture&&(i.deleteTexture(at.__webglTexture),o.memory.textures--),n.remove(X[ot])}n.remove(L)}let T=0;function R(){T=0}function D(){let L=T;return L>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+s.maxTextures),T+=1,L}function z(L){let C=[];return C.push(L.wrapS),C.push(L.wrapT),C.push(L.wrapR||0),C.push(L.magFilter),C.push(L.minFilter),C.push(L.anisotropy),C.push(L.internalFormat),C.push(L.format),C.push(L.type),C.push(L.generateMipmaps),C.push(L.premultiplyAlpha),C.push(L.flipY),C.push(L.unpackAlignment),C.push(L.colorSpace),C.join()}function W(L,C){let X=n.get(L);if(L.isVideoTexture&&At(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&X.__version!==L.version){let ot=L.image;if(ot===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ot.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{q(X,L,C);return}}else L.isExternalTexture&&(X.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,X.__webglTexture,i.TEXTURE0+C)}function V(L,C){let X=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&X.__version!==L.version){q(X,L,C);return}e.bindTexture(i.TEXTURE_2D_ARRAY,X.__webglTexture,i.TEXTURE0+C)}function Y(L,C){let X=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&X.__version!==L.version){q(X,L,C);return}e.bindTexture(i.TEXTURE_3D,X.__webglTexture,i.TEXTURE0+C)}function G(L,C){let X=n.get(L);if(L.version>0&&X.__version!==L.version){J(X,L,C);return}e.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture,i.TEXTURE0+C)}let Z={[Kr]:i.REPEAT,[Es]:i.CLAMP_TO_EDGE,[Il]:i.MIRRORED_REPEAT},F={[ei]:i.NEAREST,[ap]:i.NEAREST_MIPMAP_NEAREST,[Ua]:i.NEAREST_MIPMAP_LINEAR,[bi]:i.LINEAR,[mc]:i.LINEAR_MIPMAP_NEAREST,[Is]:i.LINEAR_MIPMAP_LINEAR},U={[up]:i.NEVER,[xp]:i.ALWAYS,[fp]:i.LESS,[ku]:i.LEQUAL,[dp]:i.EQUAL,[gp]:i.GEQUAL,[pp]:i.GREATER,[mp]:i.NOTEQUAL};function k(L,C){if(C.type===Fi&&t.has("OES_texture_float_linear")===!1&&(C.magFilter===bi||C.magFilter===mc||C.magFilter===Ua||C.magFilter===Is||C.minFilter===bi||C.minFilter===mc||C.minFilter===Ua||C.minFilter===Is)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(L,i.TEXTURE_WRAP_S,Z[C.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,Z[C.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,Z[C.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,F[C.magFilter]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,F[C.minFilter]),C.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,U[C.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===ei||C.minFilter!==Ua&&C.minFilter!==Is||C.type===Fi&&t.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||n.get(C).__currentAnisotropy){let X=t.get("EXT_texture_filter_anisotropic");i.texParameterf(L,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,s.getMaxAnisotropy())),n.get(C).__currentAnisotropy=C.anisotropy}}}function Q(L,C){let X=!1;L.__webglInit===void 0&&(L.__webglInit=!0,C.addEventListener("dispose",E));let ot=C.source,gt=d.get(ot);gt===void 0&&(gt={},d.set(ot,gt));let at=z(C);if(at!==L.__cacheKey){gt[at]===void 0&&(gt[at]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,X=!0),gt[at].usedTimes++;let Pt=gt[L.__cacheKey];Pt!==void 0&&(gt[L.__cacheKey].usedTimes--,Pt.usedTimes===0&&y(C)),L.__cacheKey=at,L.__webglTexture=gt[at].texture}return X}function ct(L,C,X){return Math.floor(Math.floor(L/X)/C)}function ft(L,C,X,ot){let at=L.updateRanges;if(at.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,C.width,C.height,X,ot,C.data);else{at.sort((st,lt)=>st.start-lt.start);let Pt=0;for(let st=1;st<at.length;st++){let lt=at[Pt],tt=at[st],bt=lt.start+lt.count,Ct=ct(tt.start,C.width,4),Bt=ct(lt.start,C.width,4);tt.start<=bt+1&&Ct===Bt&&ct(tt.start+tt.count-1,C.width,4)===Ct?lt.count=Math.max(lt.count,tt.start+tt.count-lt.start):(++Pt,at[Pt]=tt)}at.length=Pt+1;let Tt=i.getParameter(i.UNPACK_ROW_LENGTH),Nt=i.getParameter(i.UNPACK_SKIP_PIXELS),ht=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,C.width);for(let st=0,lt=at.length;st<lt;st++){let tt=at[st],bt=Math.floor(tt.start/4),Ct=Math.ceil(tt.count/4),Bt=bt%C.width,H=Math.floor(bt/C.width),Et=Ct,It=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Bt),i.pixelStorei(i.UNPACK_SKIP_ROWS,H),e.texSubImage2D(i.TEXTURE_2D,0,Bt,H,Et,It,X,ot,C.data)}L.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,Tt),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Nt),i.pixelStorei(i.UNPACK_SKIP_ROWS,ht)}}function q(L,C,X){let ot=i.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(ot=i.TEXTURE_2D_ARRAY),C.isData3DTexture&&(ot=i.TEXTURE_3D);let gt=Q(L,C),at=C.source;e.bindTexture(ot,L.__webglTexture,i.TEXTURE0+X);let Pt=n.get(at);if(at.version!==Pt.__version||gt===!0){e.activeTexture(i.TEXTURE0+X);let Tt=we.getPrimaries(we.workingColorSpace),Nt=C.colorSpace===hs?null:we.getPrimaries(C.colorSpace),ht=C.colorSpace===hs||Tt===Nt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ht);let st=x(C.image,!1,s.maxTextureSize);st=Ot(C,st);let lt=r.convert(C.format,C.colorSpace),tt=r.convert(C.type),bt=w(C.internalFormat,lt,tt,C.colorSpace,C.isVideoTexture);k(ot,C);let Ct,Bt=C.mipmaps,H=C.isVideoTexture!==!0,Et=Pt.__version===void 0||gt===!0,It=at.dataReady,Ut=A(C,st);if(C.isDepthTexture)bt=S(C.format===yo,C.type),Et&&(H?e.texStorage2D(i.TEXTURE_2D,1,bt,st.width,st.height):e.texImage2D(i.TEXTURE_2D,0,bt,st.width,st.height,0,lt,tt,null));else if(C.isDataTexture)if(Bt.length>0){H&&Et&&e.texStorage2D(i.TEXTURE_2D,Ut,bt,Bt[0].width,Bt[0].height);for(let Rt=0,xt=Bt.length;Rt<xt;Rt++)Ct=Bt[Rt],H?It&&e.texSubImage2D(i.TEXTURE_2D,Rt,0,0,Ct.width,Ct.height,lt,tt,Ct.data):e.texImage2D(i.TEXTURE_2D,Rt,bt,Ct.width,Ct.height,0,lt,tt,Ct.data);C.generateMipmaps=!1}else H?(Et&&e.texStorage2D(i.TEXTURE_2D,Ut,bt,st.width,st.height),It&&ft(C,st,lt,tt)):e.texImage2D(i.TEXTURE_2D,0,bt,st.width,st.height,0,lt,tt,st.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){H&&Et&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ut,bt,Bt[0].width,Bt[0].height,st.depth);for(let Rt=0,xt=Bt.length;Rt<xt;Rt++)if(Ct=Bt[Rt],C.format!==ii)if(lt!==null)if(H){if(It)if(C.layerUpdates.size>0){let zt=qu(Ct.width,Ct.height,C.format,C.type);for(let qt of C.layerUpdates){let de=Ct.data.subarray(qt*zt/Ct.data.BYTES_PER_ELEMENT,(qt+1)*zt/Ct.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Rt,0,0,qt,Ct.width,Ct.height,1,lt,de)}C.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Rt,0,0,0,Ct.width,Ct.height,st.depth,lt,Ct.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Rt,bt,Ct.width,Ct.height,st.depth,0,Ct.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else H?It&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Rt,0,0,0,Ct.width,Ct.height,st.depth,lt,tt,Ct.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Rt,bt,Ct.width,Ct.height,st.depth,0,lt,tt,Ct.data)}else{H&&Et&&e.texStorage2D(i.TEXTURE_2D,Ut,bt,Bt[0].width,Bt[0].height);for(let Rt=0,xt=Bt.length;Rt<xt;Rt++)Ct=Bt[Rt],C.format!==ii?lt!==null?H?It&&e.compressedTexSubImage2D(i.TEXTURE_2D,Rt,0,0,Ct.width,Ct.height,lt,Ct.data):e.compressedTexImage2D(i.TEXTURE_2D,Rt,bt,Ct.width,Ct.height,0,Ct.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):H?It&&e.texSubImage2D(i.TEXTURE_2D,Rt,0,0,Ct.width,Ct.height,lt,tt,Ct.data):e.texImage2D(i.TEXTURE_2D,Rt,bt,Ct.width,Ct.height,0,lt,tt,Ct.data)}else if(C.isDataArrayTexture)if(H){if(Et&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ut,bt,st.width,st.height,st.depth),It)if(C.layerUpdates.size>0){let Rt=qu(st.width,st.height,C.format,C.type);for(let xt of C.layerUpdates){let zt=st.data.subarray(xt*Rt/st.data.BYTES_PER_ELEMENT,(xt+1)*Rt/st.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,xt,st.width,st.height,1,lt,tt,zt)}C.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,st.width,st.height,st.depth,lt,tt,st.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,bt,st.width,st.height,st.depth,0,lt,tt,st.data);else if(C.isData3DTexture)H?(Et&&e.texStorage3D(i.TEXTURE_3D,Ut,bt,st.width,st.height,st.depth),It&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,st.width,st.height,st.depth,lt,tt,st.data)):e.texImage3D(i.TEXTURE_3D,0,bt,st.width,st.height,st.depth,0,lt,tt,st.data);else if(C.isFramebufferTexture){if(Et)if(H)e.texStorage2D(i.TEXTURE_2D,Ut,bt,st.width,st.height);else{let Rt=st.width,xt=st.height;for(let zt=0;zt<Ut;zt++)e.texImage2D(i.TEXTURE_2D,zt,bt,Rt,xt,0,lt,tt,null),Rt>>=1,xt>>=1}}else if(Bt.length>0){if(H&&Et){let Rt=Kt(Bt[0]);e.texStorage2D(i.TEXTURE_2D,Ut,bt,Rt.width,Rt.height)}for(let Rt=0,xt=Bt.length;Rt<xt;Rt++)Ct=Bt[Rt],H?It&&e.texSubImage2D(i.TEXTURE_2D,Rt,0,0,lt,tt,Ct):e.texImage2D(i.TEXTURE_2D,Rt,bt,lt,tt,Ct);C.generateMipmaps=!1}else if(H){if(Et){let Rt=Kt(st);e.texStorage2D(i.TEXTURE_2D,Ut,bt,Rt.width,Rt.height)}It&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,lt,tt,st)}else e.texImage2D(i.TEXTURE_2D,0,bt,lt,tt,st);p(C)&&m(ot),Pt.__version=at.version,C.onUpdate&&C.onUpdate(C)}L.__version=C.version}function J(L,C,X){if(C.image.length!==6)return;let ot=Q(L,C),gt=C.source;e.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+X);let at=n.get(gt);if(gt.version!==at.__version||ot===!0){e.activeTexture(i.TEXTURE0+X);let Pt=we.getPrimaries(we.workingColorSpace),Tt=C.colorSpace===hs?null:we.getPrimaries(C.colorSpace),Nt=C.colorSpace===hs||Pt===Tt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Nt);let ht=C.isCompressedTexture||C.image[0].isCompressedTexture,st=C.image[0]&&C.image[0].isDataTexture,lt=[];for(let xt=0;xt<6;xt++)!ht&&!st?lt[xt]=x(C.image[xt],!0,s.maxCubemapSize):lt[xt]=st?C.image[xt].image:C.image[xt],lt[xt]=Ot(C,lt[xt]);let tt=lt[0],bt=r.convert(C.format,C.colorSpace),Ct=r.convert(C.type),Bt=w(C.internalFormat,bt,Ct,C.colorSpace),H=C.isVideoTexture!==!0,Et=at.__version===void 0||ot===!0,It=gt.dataReady,Ut=A(C,tt);k(i.TEXTURE_CUBE_MAP,C);let Rt;if(ht){H&&Et&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Ut,Bt,tt.width,tt.height);for(let xt=0;xt<6;xt++){Rt=lt[xt].mipmaps;for(let zt=0;zt<Rt.length;zt++){let qt=Rt[zt];C.format!==ii?bt!==null?H?It&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,zt,0,0,qt.width,qt.height,bt,qt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,zt,Bt,qt.width,qt.height,0,qt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):H?It&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,zt,0,0,qt.width,qt.height,bt,Ct,qt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,zt,Bt,qt.width,qt.height,0,bt,Ct,qt.data)}}}else{if(Rt=C.mipmaps,H&&Et){Rt.length>0&&Ut++;let xt=Kt(lt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Ut,Bt,xt.width,xt.height)}for(let xt=0;xt<6;xt++)if(st){H?It&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,0,0,lt[xt].width,lt[xt].height,bt,Ct,lt[xt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,Bt,lt[xt].width,lt[xt].height,0,bt,Ct,lt[xt].data);for(let zt=0;zt<Rt.length;zt++){let de=Rt[zt].image[xt].image;H?It&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,zt+1,0,0,de.width,de.height,bt,Ct,de.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,zt+1,Bt,de.width,de.height,0,bt,Ct,de.data)}}else{H?It&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,0,0,bt,Ct,lt[xt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,Bt,bt,Ct,lt[xt]);for(let zt=0;zt<Rt.length;zt++){let qt=Rt[zt];H?It&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,zt+1,0,0,bt,Ct,qt.image[xt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,zt+1,Bt,bt,Ct,qt.image[xt])}}}p(C)&&m(i.TEXTURE_CUBE_MAP),at.__version=gt.version,C.onUpdate&&C.onUpdate(C)}L.__version=C.version}function yt(L,C,X,ot,gt,at){let Pt=r.convert(X.format,X.colorSpace),Tt=r.convert(X.type),Nt=w(X.internalFormat,Pt,Tt,X.colorSpace),ht=n.get(C),st=n.get(X);if(st.__renderTarget=C,!ht.__hasExternalTextures){let lt=Math.max(1,C.width>>at),tt=Math.max(1,C.height>>at);gt===i.TEXTURE_3D||gt===i.TEXTURE_2D_ARRAY?e.texImage3D(gt,at,Nt,lt,tt,C.depth,0,Pt,Tt,null):e.texImage2D(gt,at,Nt,lt,tt,0,Pt,Tt,null)}e.bindFramebuffer(i.FRAMEBUFFER,L),vt(C)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ot,gt,st.__webglTexture,0,mt(C)):(gt===i.TEXTURE_2D||gt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&gt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ot,gt,st.__webglTexture,at),e.bindFramebuffer(i.FRAMEBUFFER,null)}function wt(L,C,X){if(i.bindRenderbuffer(i.RENDERBUFFER,L),C.depthBuffer){let ot=C.depthTexture,gt=ot&&ot.isDepthTexture?ot.type:null,at=S(C.stencilBuffer,gt),Pt=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Tt=mt(C);vt(C)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Tt,at,C.width,C.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,Tt,at,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,at,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Pt,i.RENDERBUFFER,L)}else{let ot=C.textures;for(let gt=0;gt<ot.length;gt++){let at=ot[gt],Pt=r.convert(at.format,at.colorSpace),Tt=r.convert(at.type),Nt=w(at.internalFormat,Pt,Tt,at.colorSpace),ht=mt(C);X&&vt(C)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,ht,Nt,C.width,C.height):vt(C)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ht,Nt,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,Nt,C.width,C.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Lt(L,C){if(C&&C.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,L),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ot=n.get(C.depthTexture);ot.__renderTarget=C,(!ot.__webglTexture||C.depthTexture.image.width!==C.width||C.depthTexture.image.height!==C.height)&&(C.depthTexture.image.width=C.width,C.depthTexture.image.height=C.height,C.depthTexture.needsUpdate=!0),W(C.depthTexture,0);let gt=ot.__webglTexture,at=mt(C);if(C.depthTexture.format===Qr)vt(C)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,gt,0,at):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,gt,0);else if(C.depthTexture.format===yo)vt(C)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,gt,0,at):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,gt,0);else throw new Error("Unknown depthTexture format")}function Ft(L){let C=n.get(L),X=L.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==L.depthTexture){let ot=L.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),ot){let gt=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,ot.removeEventListener("dispose",gt)};ot.addEventListener("dispose",gt),C.__depthDisposeCallback=gt}C.__boundDepthTexture=ot}if(L.depthTexture&&!C.__autoAllocateDepthBuffer){if(X)throw new Error("target.depthTexture not supported in Cube render targets");let ot=L.texture.mipmaps;ot&&ot.length>0?Lt(C.__webglFramebuffer[0],L):Lt(C.__webglFramebuffer,L)}else if(X){C.__webglDepthbuffer=[];for(let ot=0;ot<6;ot++)if(e.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer[ot]),C.__webglDepthbuffer[ot]===void 0)C.__webglDepthbuffer[ot]=i.createRenderbuffer(),wt(C.__webglDepthbuffer[ot],L,!1);else{let gt=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,at=C.__webglDepthbuffer[ot];i.bindRenderbuffer(i.RENDERBUFFER,at),i.framebufferRenderbuffer(i.FRAMEBUFFER,gt,i.RENDERBUFFER,at)}}else{let ot=L.texture.mipmaps;if(ot&&ot.length>0?e.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=i.createRenderbuffer(),wt(C.__webglDepthbuffer,L,!1);else{let gt=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,at=C.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,at),i.framebufferRenderbuffer(i.FRAMEBUFFER,gt,i.RENDERBUFFER,at)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function _t(L,C,X){let ot=n.get(L);C!==void 0&&yt(ot.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),X!==void 0&&Ft(L)}function P(L){let C=L.texture,X=n.get(L),ot=n.get(C);L.addEventListener("dispose",_);let gt=L.textures,at=L.isWebGLCubeRenderTarget===!0,Pt=gt.length>1;if(Pt||(ot.__webglTexture===void 0&&(ot.__webglTexture=i.createTexture()),ot.__version=C.version,o.memory.textures++),at){X.__webglFramebuffer=[];for(let Tt=0;Tt<6;Tt++)if(C.mipmaps&&C.mipmaps.length>0){X.__webglFramebuffer[Tt]=[];for(let Nt=0;Nt<C.mipmaps.length;Nt++)X.__webglFramebuffer[Tt][Nt]=i.createFramebuffer()}else X.__webglFramebuffer[Tt]=i.createFramebuffer()}else{if(C.mipmaps&&C.mipmaps.length>0){X.__webglFramebuffer=[];for(let Tt=0;Tt<C.mipmaps.length;Tt++)X.__webglFramebuffer[Tt]=i.createFramebuffer()}else X.__webglFramebuffer=i.createFramebuffer();if(Pt)for(let Tt=0,Nt=gt.length;Tt<Nt;Tt++){let ht=n.get(gt[Tt]);ht.__webglTexture===void 0&&(ht.__webglTexture=i.createTexture(),o.memory.textures++)}if(L.samples>0&&vt(L)===!1){X.__webglMultisampledFramebuffer=i.createFramebuffer(),X.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let Tt=0;Tt<gt.length;Tt++){let Nt=gt[Tt];X.__webglColorRenderbuffer[Tt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,X.__webglColorRenderbuffer[Tt]);let ht=r.convert(Nt.format,Nt.colorSpace),st=r.convert(Nt.type),lt=w(Nt.internalFormat,ht,st,Nt.colorSpace,L.isXRRenderTarget===!0),tt=mt(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,tt,lt,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.RENDERBUFFER,X.__webglColorRenderbuffer[Tt])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&(X.__webglDepthRenderbuffer=i.createRenderbuffer(),wt(X.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(at){e.bindTexture(i.TEXTURE_CUBE_MAP,ot.__webglTexture),k(i.TEXTURE_CUBE_MAP,C);for(let Tt=0;Tt<6;Tt++)if(C.mipmaps&&C.mipmaps.length>0)for(let Nt=0;Nt<C.mipmaps.length;Nt++)yt(X.__webglFramebuffer[Tt][Nt],L,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,Nt);else yt(X.__webglFramebuffer[Tt],L,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0);p(C)&&m(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Pt){for(let Tt=0,Nt=gt.length;Tt<Nt;Tt++){let ht=gt[Tt],st=n.get(ht),lt=i.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(lt=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(lt,st.__webglTexture),k(lt,ht),yt(X.__webglFramebuffer,L,ht,i.COLOR_ATTACHMENT0+Tt,lt,0),p(ht)&&m(lt)}e.unbindTexture()}else{let Tt=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(Tt=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Tt,ot.__webglTexture),k(Tt,C),C.mipmaps&&C.mipmaps.length>0)for(let Nt=0;Nt<C.mipmaps.length;Nt++)yt(X.__webglFramebuffer[Nt],L,C,i.COLOR_ATTACHMENT0,Tt,Nt);else yt(X.__webglFramebuffer,L,C,i.COLOR_ATTACHMENT0,Tt,0);p(C)&&m(Tt),e.unbindTexture()}L.depthBuffer&&Ft(L)}function $(L){let C=L.textures;for(let X=0,ot=C.length;X<ot;X++){let gt=C[X];if(p(gt)){let at=v(L),Pt=n.get(gt).__webglTexture;e.bindTexture(at,Pt),m(at),e.unbindTexture()}}}let nt=[],et=[];function it(L){if(L.samples>0){if(vt(L)===!1){let C=L.textures,X=L.width,ot=L.height,gt=i.COLOR_BUFFER_BIT,at=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Pt=n.get(L),Tt=C.length>1;if(Tt)for(let ht=0;ht<C.length;ht++)e.bindFramebuffer(i.FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Pt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Pt.__webglMultisampledFramebuffer);let Nt=L.texture.mipmaps;Nt&&Nt.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pt.__webglFramebuffer);for(let ht=0;ht<C.length;ht++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(gt|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(gt|=i.STENCIL_BUFFER_BIT)),Tt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Pt.__webglColorRenderbuffer[ht]);let st=n.get(C[ht]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,st,0)}i.blitFramebuffer(0,0,X,ot,0,0,X,ot,gt,i.NEAREST),l===!0&&(nt.length=0,et.length=0,nt.push(i.COLOR_ATTACHMENT0+ht),L.depthBuffer&&L.resolveDepthBuffer===!1&&(nt.push(at),et.push(at),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,et)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,nt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Tt)for(let ht=0;ht<C.length;ht++){e.bindFramebuffer(i.FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.RENDERBUFFER,Pt.__webglColorRenderbuffer[ht]);let st=n.get(C[ht]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Pt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.TEXTURE_2D,st,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pt.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&l){let C=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[C])}}}function mt(L){return Math.min(s.maxSamples,L.samples)}function vt(L){let C=n.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function At(L){let C=o.render.frame;h.get(L)!==C&&(h.set(L,C),L.update())}function Ot(L,C){let X=L.colorSpace,ot=L.format,gt=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||X!==Qs&&X!==hs&&(we.getTransfer(X)===Pe?(ot!==ii||gt!==Mi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",X)),C}function Kt(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=D,this.resetTextureUnits=R,this.setTexture2D=W,this.setTexture2DArray=V,this.setTexture3D=Y,this.setTextureCube=G,this.rebindTextures=_t,this.setupRenderTarget=P,this.updateRenderTargetMipmap=$,this.updateMultisampleRenderTarget=it,this.setupDepthRenderbuffer=Ft,this.setupFrameBufferTexture=yt,this.useMultisampledRTT=vt}function F_(i,t){function e(n,s=hs){let r,o=we.getTransfer(s);if(n===Mi)return i.UNSIGNED_BYTE;if(n===xc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===yc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Pu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Lu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Ru)return i.BYTE;if(n===Iu)return i.SHORT;if(n===mo)return i.UNSIGNED_SHORT;if(n===gc)return i.INT;if(n===Ps)return i.UNSIGNED_INT;if(n===Fi)return i.FLOAT;if(n===go)return i.HALF_FLOAT;if(n===Du)return i.ALPHA;if(n===Uu)return i.RGB;if(n===ii)return i.RGBA;if(n===Qr)return i.DEPTH_COMPONENT;if(n===yo)return i.DEPTH_STENCIL;if(n===Nu)return i.RED;if(n===vc)return i.RED_INTEGER;if(n===Fu)return i.RG;if(n===_c)return i.RG_INTEGER;if(n===bc)return i.RGBA_INTEGER;if(n===Na||n===Fa||n===Oa||n===ka)if(o===Pe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Na)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Fa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Oa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ka)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Na)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Fa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Oa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ka)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Mc||n===Sc||n===wc||n===Tc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Mc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Sc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===wc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Tc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ec||n===Ac||n===Cc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ec||n===Ac)return o===Pe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Cc)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Rc||n===Ic||n===Pc||n===Lc||n===Dc||n===Uc||n===Nc||n===Fc||n===Oc||n===kc||n===Bc||n===zc||n===Vc||n===Gc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Rc)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ic)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Pc)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Lc)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Dc)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Uc)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Nc)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Fc)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Oc)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===kc)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Bc)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===zc)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Vc)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Gc)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Hc||n===Wc||n===Xc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Hc)return o===Pe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Wc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Xc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===qc||n===Yc||n===Zc||n===Jc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===qc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Yc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Zc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Jc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===xo?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var O_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,k_=`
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

}`,of=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new xa(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Le({vertexShader:O_,fragmentShader:k_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ce(new Pn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},af=class extends ss{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null,x=typeof XRWebGLBinding<"u",p=new of,m={},v=e.getContextAttributes(),w=null,S=null,A=[],E=[],_=new St,M=null,y=new Ge;y.viewport=new be;let b=new Ge;b.viewport=new be;let T=[y,b],R=new sc,D=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let J=A[q];return J===void 0&&(J=new ro,A[q]=J),J.getTargetRaySpace()},this.getControllerGrip=function(q){let J=A[q];return J===void 0&&(J=new ro,A[q]=J),J.getGripSpace()},this.getHand=function(q){let J=A[q];return J===void 0&&(J=new ro,A[q]=J),J.getHandSpace()};function W(q){let J=E.indexOf(q.inputSource);if(J===-1)return;let yt=A[J];yt!==void 0&&(yt.update(q.inputSource,q.frame,c||o),yt.dispatchEvent({type:q.type,data:q.inputSource}))}function V(){s.removeEventListener("select",W),s.removeEventListener("selectstart",W),s.removeEventListener("selectend",W),s.removeEventListener("squeeze",W),s.removeEventListener("squeezestart",W),s.removeEventListener("squeezeend",W),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",Y);for(let q=0;q<A.length;q++){let J=E[q];J!==null&&(E[q]=null,A[q].disconnect(J))}D=null,z=null,p.reset();for(let q in m)delete m[q];t.setRenderTarget(w),f=null,d=null,u=null,s=null,S=null,ft.stop(),n.isPresenting=!1,t.setPixelRatio(M),t.setSize(_.width,_.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){a=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(w=t.getRenderTarget(),s.addEventListener("select",W),s.addEventListener("selectstart",W),s.addEventListener("selectend",W),s.addEventListener("squeeze",W),s.addEventListener("squeezestart",W),s.addEventListener("squeezeend",W),s.addEventListener("end",V),s.addEventListener("inputsourceschange",Y),v.xrCompatible!==!0&&await e.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let yt=null,wt=null,Lt=null;v.depth&&(Lt=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,yt=v.stencil?yo:Qr,wt=v.stencil?xo:Ps);let Ft={colorFormat:e.RGBA8,depthFormat:Lt,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Ft),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),S=new Pi(d.textureWidth,d.textureHeight,{format:ii,type:Mi,depthTexture:new ga(d.textureWidth,d.textureHeight,wt,void 0,void 0,void 0,void 0,void 0,void 0,yt),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let yt={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,yt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),S=new Pi(f.framebufferWidth,f.framebufferHeight,{format:ii,type:Mi,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),ft.setContext(s),ft.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function Y(q){for(let J=0;J<q.removed.length;J++){let yt=q.removed[J],wt=E.indexOf(yt);wt>=0&&(E[wt]=null,A[wt].disconnect(yt))}for(let J=0;J<q.added.length;J++){let yt=q.added[J],wt=E.indexOf(yt);if(wt===-1){for(let Ft=0;Ft<A.length;Ft++)if(Ft>=E.length){E.push(yt),wt=Ft;break}else if(E[Ft]===null){E[Ft]=yt,wt=Ft;break}if(wt===-1)break}let Lt=A[wt];Lt&&Lt.connect(yt)}}let G=new O,Z=new O;function F(q,J,yt){G.setFromMatrixPosition(J.matrixWorld),Z.setFromMatrixPosition(yt.matrixWorld);let wt=G.distanceTo(Z),Lt=J.projectionMatrix.elements,Ft=yt.projectionMatrix.elements,_t=Lt[14]/(Lt[10]-1),P=Lt[14]/(Lt[10]+1),$=(Lt[9]+1)/Lt[5],nt=(Lt[9]-1)/Lt[5],et=(Lt[8]-1)/Lt[0],it=(Ft[8]+1)/Ft[0],mt=_t*et,vt=_t*it,At=wt/(-et+it),Ot=At*-et;if(J.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(Ot),q.translateZ(At),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),Lt[10]===-1)q.projectionMatrix.copy(J.projectionMatrix),q.projectionMatrixInverse.copy(J.projectionMatrixInverse);else{let Kt=_t+At,L=P+At,C=mt-Ot,X=vt+(wt-Ot),ot=$*P/L*Kt,gt=nt*P/L*Kt;q.projectionMatrix.makePerspective(C,X,ot,gt,Kt,L),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function U(q,J){J===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(J.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let J=q.near,yt=q.far;p.texture!==null&&(p.depthNear>0&&(J=p.depthNear),p.depthFar>0&&(yt=p.depthFar)),R.near=b.near=y.near=J,R.far=b.far=y.far=yt,(D!==R.near||z!==R.far)&&(s.updateRenderState({depthNear:R.near,depthFar:R.far}),D=R.near,z=R.far),R.layers.mask=q.layers.mask|6,y.layers.mask=R.layers.mask&3,b.layers.mask=R.layers.mask&5;let wt=q.parent,Lt=R.cameras;U(R,wt);for(let Ft=0;Ft<Lt.length;Ft++)U(Lt[Ft],wt);Lt.length===2?F(R,y,b):R.projectionMatrix.copy(y.projectionMatrix),k(q,R,wt)};function k(q,J,yt){yt===null?q.matrix.copy(J.matrixWorld):(q.matrix.copy(yt.matrixWorld),q.matrix.invert(),q.matrix.multiply(J.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(J.projectionMatrix),q.projectionMatrixInverse.copy(J.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=to*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(q){l=q,d!==null&&(d.fixedFoveation=q),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=q)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(R)},this.getCameraTexture=function(q){return m[q]};let Q=null;function ct(q,J){if(h=J.getViewerPose(c||o),g=J,h!==null){let yt=h.views;f!==null&&(t.setRenderTargetFramebuffer(S,f.framebuffer),t.setRenderTarget(S));let wt=!1;yt.length!==R.cameras.length&&(R.cameras.length=0,wt=!0);for(let P=0;P<yt.length;P++){let $=yt[P],nt=null;if(f!==null)nt=f.getViewport($);else{let it=u.getViewSubImage(d,$);nt=it.viewport,P===0&&(t.setRenderTargetTextures(S,it.colorTexture,it.depthStencilTexture),t.setRenderTarget(S))}let et=T[P];et===void 0&&(et=new Ge,et.layers.enable(P),et.viewport=new be,T[P]=et),et.matrix.fromArray($.transform.matrix),et.matrix.decompose(et.position,et.quaternion,et.scale),et.projectionMatrix.fromArray($.projectionMatrix),et.projectionMatrixInverse.copy(et.projectionMatrix).invert(),et.viewport.set(nt.x,nt.y,nt.width,nt.height),P===0&&(R.matrix.copy(et.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),wt===!0&&R.cameras.push(et)}let Lt=s.enabledFeatures;if(Lt&&Lt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let P=u.getDepthInformation(yt[0]);P&&P.isValid&&P.texture&&p.init(P,s.renderState)}if(Lt&&Lt.includes("camera-access")&&x){t.state.unbindTexture(),u=n.getBinding();for(let P=0;P<yt.length;P++){let $=yt[P].camera;if($){let nt=m[$];nt||(nt=new xa,m[$]=nt);let et=u.getCameraImage($);nt.sourceTexture=et}}}}for(let yt=0;yt<A.length;yt++){let wt=E[yt],Lt=A[yt];wt!==null&&Lt!==void 0&&Lt.update(wt,J,c||o)}Q&&Q(q,J),J.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:J}),g=null}let ft=new jp;ft.setAnimationLoop(ct),this.setAnimationLoop=function(q){Q=q},this.dispose=function(){}}},fr=new Gn,B_=new Te;function z_(i,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,Gu(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,v,w,S){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(p,m):m.isMeshToonMaterial?(r(p,m),u(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m)):m.isMeshStandardMaterial?(r(p,m),d(p,m),m.isMeshPhysicalMaterial&&f(p,m,S)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),x(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(o(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?l(p,m,v,w):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===Ze&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===Ze&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let v=t.get(m),w=v.envMap,S=v.envMapRotation;w&&(p.envMap.value=w,fr.copy(S),fr.x*=-1,fr.y*=-1,fr.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(fr.y*=-1,fr.z*=-1),p.envMapRotation.value.setFromMatrix4(B_.makeRotationFromEuler(fr)),p.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,v,w){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*v,p.scale.value=w*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function u(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function d(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,v){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Ze&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=v.texture,p.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function x(p,m){let v=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(v.matrixWorld),p.nearDistance.value=v.shadow.camera.near,p.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function V_(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,w){let S=w.program;n.uniformBlockBinding(v,S)}function c(v,w){let S=s[v.id];S===void 0&&(g(v),S=h(v),s[v.id]=S,v.addEventListener("dispose",p));let A=w.program;n.updateUBOMapping(v,A);let E=t.render.frame;r[v.id]!==E&&(d(v),r[v.id]=E)}function h(v){let w=u();v.__bindingPointIndex=w;let S=i.createBuffer(),A=v.__size,E=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,A,E),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,w,S),S}function u(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(v){let w=s[v.id],S=v.uniforms,A=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let E=0,_=S.length;E<_;E++){let M=Array.isArray(S[E])?S[E]:[S[E]];for(let y=0,b=M.length;y<b;y++){let T=M[y];if(f(T,E,y,A)===!0){let R=T.__offset,D=Array.isArray(T.value)?T.value:[T.value],z=0;for(let W=0;W<D.length;W++){let V=D[W],Y=x(V);typeof V=="number"||typeof V=="boolean"?(T.__data[0]=V,i.bufferSubData(i.UNIFORM_BUFFER,R+z,T.__data)):V.isMatrix3?(T.__data[0]=V.elements[0],T.__data[1]=V.elements[1],T.__data[2]=V.elements[2],T.__data[3]=0,T.__data[4]=V.elements[3],T.__data[5]=V.elements[4],T.__data[6]=V.elements[5],T.__data[7]=0,T.__data[8]=V.elements[6],T.__data[9]=V.elements[7],T.__data[10]=V.elements[8],T.__data[11]=0):(V.toArray(T.__data,z),z+=Y.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,R,T.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(v,w,S,A){let E=v.value,_=w+"_"+S;if(A[_]===void 0)return typeof E=="number"||typeof E=="boolean"?A[_]=E:A[_]=E.clone(),!0;{let M=A[_];if(typeof E=="number"||typeof E=="boolean"){if(M!==E)return A[_]=E,!0}else if(M.equals(E)===!1)return M.copy(E),!0}return!1}function g(v){let w=v.uniforms,S=0,A=16;for(let _=0,M=w.length;_<M;_++){let y=Array.isArray(w[_])?w[_]:[w[_]];for(let b=0,T=y.length;b<T;b++){let R=y[b],D=Array.isArray(R.value)?R.value:[R.value];for(let z=0,W=D.length;z<W;z++){let V=D[z],Y=x(V),G=S%A,Z=G%Y.boundary,F=G+Z;S+=Z,F!==0&&A-F<Y.storage&&(S+=A-F),R.__data=new Float32Array(Y.storage/Float32Array.BYTES_PER_ELEMENT),R.__offset=S,S+=Y.storage}}}let E=S%A;return E>0&&(S+=A-E),v.__size=S,v.__cache={},this}function x(v){let w={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(w.boundary=4,w.storage=4):v.isVector2?(w.boundary=8,w.storage=8):v.isVector3||v.isColor?(w.boundary=16,w.storage=12):v.isVector4?(w.boundary=16,w.storage=16):v.isMatrix3?(w.boundary=48,w.storage=48):v.isMatrix4?(w.boundary=64,w.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),w}function p(v){let w=v.target;w.removeEventListener("dispose",p);let S=o.indexOf(w.__bindingPointIndex);o.splice(S,1),i.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function m(){for(let v in s)i.deleteBuffer(s[v]);o=[],s={},r={}}return{bind:l,update:c,dispose:m}}var Mo=class{constructor(t={}){let{canvas:e=yp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let g=new Uint32Array(4),x=new Int32Array(4),p=null,m=null,v=[],w=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=cs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let S=this,A=!1;this._outputColorSpace=In;let E=0,_=0,M=null,y=-1,b=null,T=new be,R=new be,D=null,z=new oe(0),W=0,V=e.width,Y=e.height,G=1,Z=null,F=null,U=new be(0,0,V,Y),k=new be(0,0,V,Y),Q=!1,ct=new ao,ft=!1,q=!1,J=new Te,yt=new O,wt=new be,Lt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ft=!1;function _t(){return M===null?G:1}let P=n;function $(I,K){return e.getContext(I,K)}try{let I={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",It,!1),e.addEventListener("webglcontextrestored",Ut,!1),e.addEventListener("webglcontextcreationerror",Rt,!1),P===null){let K="webgl2";if(P=$(K,I),P===null)throw $(K)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(I){throw console.error("THREE.WebGLRenderer: "+I.message),I}let nt,et,it,mt,vt,At,Ot,Kt,L,C,X,ot,gt,at,Pt,Tt,Nt,ht,st,lt,tt,bt,Ct,Bt;function H(){nt=new rv(P),nt.init(),bt=new F_(P,nt),et=new Ky(P,nt,t,bt),it=new U_(P,nt),et.reversedDepthBuffer&&d&&it.buffers.depth.setReversed(!0),mt=new lv(P),vt=new b_,At=new N_(P,nt,it,vt,et,bt,mt),Ot=new tv(S),Kt=new sv(S),L=new p1(P),Ct=new $y(P,L),C=new ov(P,L,mt,Ct),X=new hv(P,C,L,mt),st=new cv(P,et,At),Tt=new Qy(vt),ot=new __(S,Ot,Kt,nt,et,Ct,Tt),gt=new z_(S,vt),at=new S_,Pt=new R_(nt),ht=new Jy(S,Ot,Kt,it,X,f,l),Nt=new L_(S,X,et),Bt=new V_(P,mt,et,it),lt=new jy(P,nt,mt),tt=new av(P,nt,mt),mt.programs=ot.programs,S.capabilities=et,S.extensions=nt,S.properties=vt,S.renderLists=at,S.shadowMap=Nt,S.state=it,S.info=mt}H();let Et=new af(S,P);this.xr=Et,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let I=nt.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=nt.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(I){I!==void 0&&(G=I,this.setSize(V,Y,!1))},this.getSize=function(I){return I.set(V,Y)},this.setSize=function(I,K,pt=!0){if(Et.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}V=I,Y=K,e.width=Math.floor(I*G),e.height=Math.floor(K*G),pt===!0&&(e.style.width=I+"px",e.style.height=K+"px"),this.setViewport(0,0,I,K)},this.getDrawingBufferSize=function(I){return I.set(V*G,Y*G).floor()},this.setDrawingBufferSize=function(I,K,pt){V=I,Y=K,G=pt,e.width=Math.floor(I*pt),e.height=Math.floor(K*pt),this.setViewport(0,0,I,K)},this.getCurrentViewport=function(I){return I.copy(T)},this.getViewport=function(I){return I.copy(U)},this.setViewport=function(I,K,pt,dt){I.isVector4?U.set(I.x,I.y,I.z,I.w):U.set(I,K,pt,dt),it.viewport(T.copy(U).multiplyScalar(G).round())},this.getScissor=function(I){return I.copy(k)},this.setScissor=function(I,K,pt,dt){I.isVector4?k.set(I.x,I.y,I.z,I.w):k.set(I,K,pt,dt),it.scissor(R.copy(k).multiplyScalar(G).round())},this.getScissorTest=function(){return Q},this.setScissorTest=function(I){it.setScissorTest(Q=I)},this.setOpaqueSort=function(I){Z=I},this.setTransparentSort=function(I){F=I},this.getClearColor=function(I){return I.copy(ht.getClearColor())},this.setClearColor=function(){ht.setClearColor(...arguments)},this.getClearAlpha=function(){return ht.getClearAlpha()},this.setClearAlpha=function(){ht.setClearAlpha(...arguments)},this.clear=function(I=!0,K=!0,pt=!0){let dt=0;if(I){let j=!1;if(M!==null){let Dt=M.texture.format;j=Dt===bc||Dt===_c||Dt===vc}if(j){let Dt=M.texture.type,Wt=Dt===Mi||Dt===Ps||Dt===mo||Dt===xo||Dt===xc||Dt===yc,B=ht.getClearColor(),ut=ht.getClearAlpha(),N=B.r,rt=B.g,Mt=B.b;Wt?(g[0]=N,g[1]=rt,g[2]=Mt,g[3]=ut,P.clearBufferuiv(P.COLOR,0,g)):(x[0]=N,x[1]=rt,x[2]=Mt,x[3]=ut,P.clearBufferiv(P.COLOR,0,x))}else dt|=P.COLOR_BUFFER_BIT}K&&(dt|=P.DEPTH_BUFFER_BIT),pt&&(dt|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(dt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",It,!1),e.removeEventListener("webglcontextrestored",Ut,!1),e.removeEventListener("webglcontextcreationerror",Rt,!1),ht.dispose(),at.dispose(),Pt.dispose(),vt.dispose(),Ot.dispose(),Kt.dispose(),X.dispose(),Ct.dispose(),Bt.dispose(),ot.dispose(),Et.dispose(),Et.removeEventListener("sessionstart",Ue),Et.removeEventListener("sessionend",Je),En.stop()};function It(I){I.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function Ut(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;let I=mt.autoReset,K=Nt.enabled,pt=Nt.autoUpdate,dt=Nt.needsUpdate,j=Nt.type;H(),mt.autoReset=I,Nt.enabled=K,Nt.autoUpdate=pt,Nt.needsUpdate=dt,Nt.type=j}function Rt(I){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function xt(I){let K=I.target;K.removeEventListener("dispose",xt),zt(K)}function zt(I){qt(I),vt.remove(I)}function qt(I){let K=vt.get(I).programs;K!==void 0&&(K.forEach(function(pt){ot.releaseProgram(pt)}),I.isShaderMaterial&&ot.releaseShaderCache(I))}this.renderBufferDirect=function(I,K,pt,dt,j,Dt){K===null&&(K=Lt);let Wt=j.isMesh&&j.matrixWorld.determinant()<0,B=di(I,K,pt,dt,j);it.setMaterial(dt,Wt);let ut=pt.index,N=1;if(dt.wireframe===!0){if(ut=C.getWireframeAttribute(pt),ut===void 0)return;N=2}let rt=pt.drawRange,Mt=pt.attributes.position,Vt=rt.start*N,$t=(rt.start+rt.count)*N;Dt!==null&&(Vt=Math.max(Vt,Dt.start*N),$t=Math.min($t,(Dt.start+Dt.count)*N)),ut!==null?(Vt=Math.max(Vt,0),$t=Math.min($t,ut.count)):Mt!=null&&(Vt=Math.max(Vt,0),$t=Math.min($t,Mt.count));let se=$t-Vt;if(se<0||se===1/0)return;Ct.setup(j,dt,B,pt,ut);let le,ce=lt;if(ut!==null&&(le=L.get(ut),ce=tt,ce.setIndex(le)),j.isMesh)dt.wireframe===!0?(it.setLineWidth(dt.wireframeLinewidth*_t()),ce.setMode(P.LINES)):ce.setMode(P.TRIANGLES);else if(j.isLine){let Jt=dt.linewidth;Jt===void 0&&(Jt=1),it.setLineWidth(Jt*_t()),j.isLineSegments?ce.setMode(P.LINES):j.isLineLoop?ce.setMode(P.LINE_LOOP):ce.setMode(P.LINE_STRIP)}else j.isPoints?ce.setMode(P.POINTS):j.isSprite&&ce.setMode(P.TRIANGLES);if(j.isBatchedMesh)if(j._multiDrawInstances!==null)eo("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ce.renderMultiDrawInstances(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount,j._multiDrawInstances);else if(nt.get("WEBGL_multi_draw"))ce.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{let Jt=j._multiDrawStarts,he=j._multiDrawCounts,Qt=j._multiDrawCount,Ae=ut?L.get(ut).bytesPerElement:1,An=vt.get(dt).currentProgram.getUniforms();for(let Ve=0;Ve<Qt;Ve++)An.setValue(P,"_gl_DrawID",Ve),ce.render(Jt[Ve]/Ae,he[Ve])}else if(j.isInstancedMesh)ce.renderInstances(Vt,se,j.count);else if(pt.isInstancedBufferGeometry){let Jt=pt._maxInstanceCount!==void 0?pt._maxInstanceCount:1/0,he=Math.min(pt.instanceCount,Jt);ce.renderInstances(Vt,se,he)}else ce.render(Vt,se)};function de(I,K,pt){I.transparent===!0&&I.side===_n&&I.forceSinglePass===!1?(I.side=Ze,I.needsUpdate=!0,fi(I,K,pt),I.side=is,I.needsUpdate=!0,fi(I,K,pt),I.side=_n):fi(I,K,pt)}this.compile=function(I,K,pt=null){pt===null&&(pt=I),m=Pt.get(pt),m.init(K),w.push(m),pt.traverseVisible(function(j){j.isLight&&j.layers.test(K.layers)&&(m.pushLight(j),j.castShadow&&m.pushShadow(j))}),I!==pt&&I.traverseVisible(function(j){j.isLight&&j.layers.test(K.layers)&&(m.pushLight(j),j.castShadow&&m.pushShadow(j))}),m.setupLights();let dt=new Set;return I.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;let Dt=j.material;if(Dt)if(Array.isArray(Dt))for(let Wt=0;Wt<Dt.length;Wt++){let B=Dt[Wt];de(B,pt,j),dt.add(B)}else de(Dt,pt,j),dt.add(Dt)}),m=w.pop(),dt},this.compileAsync=function(I,K,pt=null){let dt=this.compile(I,K,pt);return new Promise(j=>{function Dt(){if(dt.forEach(function(Wt){vt.get(Wt).currentProgram.isReady()&&dt.delete(Wt)}),dt.size===0){j(I);return}setTimeout(Dt,10)}nt.get("KHR_parallel_shader_compile")!==null?Dt():setTimeout(Dt,10)})};let fe=null;function pe(I){fe&&fe(I)}function Ue(){En.stop()}function Je(){En.start()}let En=new jp;En.setAnimationLoop(pe),typeof self<"u"&&En.setContext(self),this.setAnimationLoop=function(I){fe=I,Et.setAnimationLoop(I),I===null?En.stop():En.start()},Et.addEventListener("sessionstart",Ue),Et.addEventListener("sessionend",Je),this.render=function(I,K){if(K!==void 0&&K.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),K.parent===null&&K.matrixWorldAutoUpdate===!0&&K.updateMatrixWorld(),Et.enabled===!0&&Et.isPresenting===!0&&(Et.cameraAutoUpdate===!0&&Et.updateCamera(K),K=Et.getCamera()),I.isScene===!0&&I.onBeforeRender(S,I,K,M),m=Pt.get(I,w.length),m.init(K),w.push(m),J.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),ct.setFromProjectionMatrix(J,_i,K.reversedDepth),q=this.localClippingEnabled,ft=Tt.init(this.clippingPlanes,q),p=at.get(I,v.length),p.init(),v.push(p),Et.enabled===!0&&Et.isPresenting===!0){let Dt=S.xr.getDepthSensingMesh();Dt!==null&&dn(Dt,K,-1/0,S.sortObjects)}dn(I,K,0,S.sortObjects),p.finish(),S.sortObjects===!0&&p.sort(Z,F),Ft=Et.enabled===!1||Et.isPresenting===!1||Et.hasDepthSensing()===!1,Ft&&ht.addToRenderList(p,I),this.info.render.frame++,ft===!0&&Tt.beginShadows();let pt=m.state.shadowsArray;Nt.render(pt,I,K),ft===!0&&Tt.endShadows(),this.info.autoReset===!0&&this.info.reset();let dt=p.opaque,j=p.transmissive;if(m.setupLights(),K.isArrayCamera){let Dt=K.cameras;if(j.length>0)for(let Wt=0,B=Dt.length;Wt<B;Wt++){let ut=Dt[Wt];Fe(dt,j,I,ut)}Ft&&ht.render(I);for(let Wt=0,B=Dt.length;Wt<B;Wt++){let ut=Dt[Wt];Gs(p,I,ut,ut.viewport)}}else j.length>0&&Fe(dt,j,I,K),Ft&&ht.render(I),Gs(p,I,K);M!==null&&_===0&&(At.updateMultisampleRenderTarget(M),At.updateRenderTargetMipmap(M)),I.isScene===!0&&I.onAfterRender(S,I,K),Ct.resetDefaultState(),y=-1,b=null,w.pop(),w.length>0?(m=w[w.length-1],ft===!0&&Tt.setGlobalState(S.clippingPlanes,m.state.camera)):m=null,v.pop(),v.length>0?p=v[v.length-1]:p=null};function dn(I,K,pt,dt){if(I.visible===!1)return;if(I.layers.test(K.layers)){if(I.isGroup)pt=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(K);else if(I.isLight)m.pushLight(I),I.castShadow&&m.pushShadow(I);else if(I.isSprite){if(!I.frustumCulled||ct.intersectsSprite(I)){dt&&wt.setFromMatrixPosition(I.matrixWorld).applyMatrix4(J);let Wt=X.update(I),B=I.material;B.visible&&p.push(I,Wt,B,pt,wt.z,null)}}else if((I.isMesh||I.isLine||I.isPoints)&&(!I.frustumCulled||ct.intersectsObject(I))){let Wt=X.update(I),B=I.material;if(dt&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),wt.copy(I.boundingSphere.center)):(Wt.boundingSphere===null&&Wt.computeBoundingSphere(),wt.copy(Wt.boundingSphere.center)),wt.applyMatrix4(I.matrixWorld).applyMatrix4(J)),Array.isArray(B)){let ut=Wt.groups;for(let N=0,rt=ut.length;N<rt;N++){let Mt=ut[N],Vt=B[Mt.materialIndex];Vt&&Vt.visible&&p.push(I,Wt,Vt,pt,wt.z,Mt)}}else B.visible&&p.push(I,Wt,B,pt,wt.z,null)}}let Dt=I.children;for(let Wt=0,B=Dt.length;Wt<B;Wt++)dn(Dt[Wt],K,pt,dt)}function Gs(I,K,pt,dt){let j=I.opaque,Dt=I.transmissive,Wt=I.transparent;m.setupLightsView(pt),ft===!0&&Tt.setGlobalState(S.clippingPlanes,pt),dt&&it.viewport(T.copy(dt)),j.length>0&&Zi(j,K,pt),Dt.length>0&&Zi(Dt,K,pt),Wt.length>0&&Zi(Wt,K,pt),it.buffers.depth.setTest(!0),it.buffers.depth.setMask(!0),it.buffers.color.setMask(!0),it.setPolygonOffset(!1)}function Fe(I,K,pt,dt){if((pt.isScene===!0?pt.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[dt.id]===void 0&&(m.state.transmissionRenderTarget[dt.id]=new Pi(1,1,{generateMipmaps:!0,type:nt.has("EXT_color_buffer_half_float")||nt.has("EXT_color_buffer_float")?go:Mi,minFilter:Is,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:we.workingColorSpace}));let Dt=m.state.transmissionRenderTarget[dt.id],Wt=dt.viewport||T;Dt.setSize(Wt.z*S.transmissionResolutionScale,Wt.w*S.transmissionResolutionScale);let B=S.getRenderTarget(),ut=S.getActiveCubeFace(),N=S.getActiveMipmapLevel();S.setRenderTarget(Dt),S.getClearColor(z),W=S.getClearAlpha(),W<1&&S.setClearColor(16777215,.5),S.clear(),Ft&&ht.render(pt);let rt=S.toneMapping;S.toneMapping=cs;let Mt=dt.viewport;if(dt.viewport!==void 0&&(dt.viewport=void 0),m.setupLightsView(dt),ft===!0&&Tt.setGlobalState(S.clippingPlanes,dt),Zi(I,pt,dt),At.updateMultisampleRenderTarget(Dt),At.updateRenderTargetMipmap(Dt),nt.has("WEBGL_multisampled_render_to_texture")===!1){let Vt=!1;for(let $t=0,se=K.length;$t<se;$t++){let le=K[$t],ce=le.object,Jt=le.geometry,he=le.material,Qt=le.group;if(he.side===_n&&ce.layers.test(dt.layers)){let Ae=he.side;he.side=Ze,he.needsUpdate=!0,pn(ce,pt,dt,Jt,he,Qt),he.side=Ae,he.needsUpdate=!0,Vt=!0}}Vt===!0&&(At.updateMultisampleRenderTarget(Dt),At.updateRenderTargetMipmap(Dt))}S.setRenderTarget(B,ut,N),S.setClearColor(z,W),Mt!==void 0&&(dt.viewport=Mt),S.toneMapping=rt}function Zi(I,K,pt){let dt=K.isScene===!0?K.overrideMaterial:null;for(let j=0,Dt=I.length;j<Dt;j++){let Wt=I[j],B=Wt.object,ut=Wt.geometry,N=Wt.group,rt=Wt.material;rt.allowOverride===!0&&dt!==null&&(rt=dt),B.layers.test(pt.layers)&&pn(B,K,pt,ut,rt,N)}}function pn(I,K,pt,dt,j,Dt){I.onBeforeRender(S,K,pt,dt,j,Dt),I.modelViewMatrix.multiplyMatrices(pt.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),j.onBeforeRender(S,K,pt,dt,I,Dt),j.transparent===!0&&j.side===_n&&j.forceSinglePass===!1?(j.side=Ze,j.needsUpdate=!0,S.renderBufferDirect(pt,K,dt,j,I,Dt),j.side=is,j.needsUpdate=!0,S.renderBufferDirect(pt,K,dt,j,I,Dt),j.side=_n):S.renderBufferDirect(pt,K,dt,j,I,Dt),I.onAfterRender(S,K,pt,dt,j,Dt)}function fi(I,K,pt){K.isScene!==!0&&(K=Lt);let dt=vt.get(I),j=m.state.lights,Dt=m.state.shadowsArray,Wt=j.state.version,B=ot.getParameters(I,j.state,Dt,K,pt),ut=ot.getProgramCacheKey(B),N=dt.programs;dt.environment=I.isMeshStandardMaterial?K.environment:null,dt.fog=K.fog,dt.envMap=(I.isMeshStandardMaterial?Kt:Ot).get(I.envMap||dt.environment),dt.envMapRotation=dt.environment!==null&&I.envMap===null?K.environmentRotation:I.envMapRotation,N===void 0&&(I.addEventListener("dispose",xt),N=new Map,dt.programs=N);let rt=N.get(ut);if(rt!==void 0){if(dt.currentProgram===rt&&dt.lightsStateVersion===Wt)return Ri(I,B),rt}else B.uniforms=ot.getUniforms(I),I.onBeforeCompile(B,S),rt=ot.acquireProgram(B,ut),N.set(ut,rt),dt.uniforms=B.uniforms;let Mt=dt.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(Mt.clippingPlanes=Tt.uniform),Ri(I,B),dt.needsLights=Lr(I),dt.lightsStateVersion=Wt,dt.needsLights&&(Mt.ambientLightColor.value=j.state.ambient,Mt.lightProbe.value=j.state.probe,Mt.directionalLights.value=j.state.directional,Mt.directionalLightShadows.value=j.state.directionalShadow,Mt.spotLights.value=j.state.spot,Mt.spotLightShadows.value=j.state.spotShadow,Mt.rectAreaLights.value=j.state.rectArea,Mt.ltc_1.value=j.state.rectAreaLTC1,Mt.ltc_2.value=j.state.rectAreaLTC2,Mt.pointLights.value=j.state.point,Mt.pointLightShadows.value=j.state.pointShadow,Mt.hemisphereLights.value=j.state.hemi,Mt.directionalShadowMap.value=j.state.directionalShadowMap,Mt.directionalShadowMatrix.value=j.state.directionalShadowMatrix,Mt.spotShadowMap.value=j.state.spotShadowMap,Mt.spotLightMatrix.value=j.state.spotLightMatrix,Mt.spotLightMap.value=j.state.spotLightMap,Mt.pointShadowMap.value=j.state.pointShadowMap,Mt.pointShadowMatrix.value=j.state.pointShadowMatrix),dt.currentProgram=rt,dt.uniformsList=null,rt}function Ji(I){if(I.uniformsList===null){let K=I.currentProgram.getUniforms();I.uniformsList=bo.seqWithValue(K.seq,I.uniforms)}return I.uniformsList}function Ri(I,K){let pt=vt.get(I);pt.outputColorSpace=K.outputColorSpace,pt.batching=K.batching,pt.batchingColor=K.batchingColor,pt.instancing=K.instancing,pt.instancingColor=K.instancingColor,pt.instancingMorph=K.instancingMorph,pt.skinning=K.skinning,pt.morphTargets=K.morphTargets,pt.morphNormals=K.morphNormals,pt.morphColors=K.morphColors,pt.morphTargetsCount=K.morphTargetsCount,pt.numClippingPlanes=K.numClippingPlanes,pt.numIntersection=K.numClipIntersection,pt.vertexAlphas=K.vertexAlphas,pt.vertexTangents=K.vertexTangents,pt.toneMapping=K.toneMapping}function di(I,K,pt,dt,j){K.isScene!==!0&&(K=Lt),At.resetTextureUnits();let Dt=K.fog,Wt=dt.isMeshStandardMaterial?K.environment:null,B=M===null?S.outputColorSpace:M.isXRRenderTarget===!0?M.texture.colorSpace:Qs,ut=(dt.isMeshStandardMaterial?Kt:Ot).get(dt.envMap||Wt),N=dt.vertexColors===!0&&!!pt.attributes.color&&pt.attributes.color.itemSize===4,rt=!!pt.attributes.tangent&&(!!dt.normalMap||dt.anisotropy>0),Mt=!!pt.morphAttributes.position,Vt=!!pt.morphAttributes.normal,$t=!!pt.morphAttributes.color,se=cs;dt.toneMapped&&(M===null||M.isXRRenderTarget===!0)&&(se=S.toneMapping);let le=pt.morphAttributes.position||pt.morphAttributes.normal||pt.morphAttributes.color,ce=le!==void 0?le.length:0,Jt=vt.get(dt),he=m.state.lights;if(ft===!0&&(q===!0||I!==b)){let Cn=I===b&&dt.id===y;Tt.setState(dt,I,Cn)}let Qt=!1;dt.version===Jt.__version?(Jt.needsLights&&Jt.lightsStateVersion!==he.state.version||Jt.outputColorSpace!==B||j.isBatchedMesh&&Jt.batching===!1||!j.isBatchedMesh&&Jt.batching===!0||j.isBatchedMesh&&Jt.batchingColor===!0&&j.colorTexture===null||j.isBatchedMesh&&Jt.batchingColor===!1&&j.colorTexture!==null||j.isInstancedMesh&&Jt.instancing===!1||!j.isInstancedMesh&&Jt.instancing===!0||j.isSkinnedMesh&&Jt.skinning===!1||!j.isSkinnedMesh&&Jt.skinning===!0||j.isInstancedMesh&&Jt.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&Jt.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&Jt.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&Jt.instancingMorph===!1&&j.morphTexture!==null||Jt.envMap!==ut||dt.fog===!0&&Jt.fog!==Dt||Jt.numClippingPlanes!==void 0&&(Jt.numClippingPlanes!==Tt.numPlanes||Jt.numIntersection!==Tt.numIntersection)||Jt.vertexAlphas!==N||Jt.vertexTangents!==rt||Jt.morphTargets!==Mt||Jt.morphNormals!==Vt||Jt.morphColors!==$t||Jt.toneMapping!==se||Jt.morphTargetsCount!==ce)&&(Qt=!0):(Qt=!0,Jt.__version=dt.version);let Ae=Jt.currentProgram;Qt===!0&&(Ae=fi(dt,K,j));let An=!1,Ve=!1,qo=!1,We=Ae.getUniforms(),jn=Jt.uniforms;if(it.useProgram(Ae.program)&&(An=!0,Ve=!0,qo=!0),dt.id!==y&&(y=dt.id,Ve=!0),An||b!==I){it.buffers.depth.getReversed()&&I.reversedDepth!==!0&&(I._reversedDepth=!0,I.updateProjectionMatrix()),We.setValue(P,"projectionMatrix",I.projectionMatrix),We.setValue(P,"viewMatrix",I.matrixWorldInverse);let Fn=We.map.cameraPosition;Fn!==void 0&&Fn.setValue(P,yt.setFromMatrixPosition(I.matrixWorld)),et.logarithmicDepthBuffer&&We.setValue(P,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(dt.isMeshPhongMaterial||dt.isMeshToonMaterial||dt.isMeshLambertMaterial||dt.isMeshBasicMaterial||dt.isMeshStandardMaterial||dt.isShaderMaterial)&&We.setValue(P,"isOrthographic",I.isOrthographicCamera===!0),b!==I&&(b=I,Ve=!0,qo=!0)}if(j.isSkinnedMesh){We.setOptional(P,j,"bindMatrix"),We.setOptional(P,j,"bindMatrixInverse");let Cn=j.skeleton;Cn&&(Cn.boneTexture===null&&Cn.computeBoneTexture(),We.setValue(P,"boneTexture",Cn.boneTexture,At))}j.isBatchedMesh&&(We.setOptional(P,j,"batchingTexture"),We.setValue(P,"batchingTexture",j._matricesTexture,At),We.setOptional(P,j,"batchingIdTexture"),We.setValue(P,"batchingIdTexture",j._indirectTexture,At),We.setOptional(P,j,"batchingColorTexture"),j._colorsTexture!==null&&We.setValue(P,"batchingColorTexture",j._colorsTexture,At));let Kn=pt.morphAttributes;if((Kn.position!==void 0||Kn.normal!==void 0||Kn.color!==void 0)&&st.update(j,pt,Ae),(Ve||Jt.receiveShadow!==j.receiveShadow)&&(Jt.receiveShadow=j.receiveShadow,We.setValue(P,"receiveShadow",j.receiveShadow)),dt.isMeshGouraudMaterial&&dt.envMap!==null&&(jn.envMap.value=ut,jn.flipEnvMap.value=ut.isCubeTexture&&ut.isRenderTargetTexture===!1?-1:1),dt.isMeshStandardMaterial&&dt.envMap===null&&K.environment!==null&&(jn.envMapIntensity.value=K.environmentIntensity),Ve&&(We.setValue(P,"toneMappingExposure",S.toneMappingExposure),Jt.needsLights&&pi(jn,qo),Dt&&dt.fog===!0&&gt.refreshFogUniforms(jn,Dt),gt.refreshMaterialUniforms(jn,dt,G,Y,m.state.transmissionRenderTarget[I.id]),bo.upload(P,Ji(Jt),jn,At)),dt.isShaderMaterial&&dt.uniformsNeedUpdate===!0&&(bo.upload(P,Ji(Jt),jn,At),dt.uniformsNeedUpdate=!1),dt.isSpriteMaterial&&We.setValue(P,"center",j.center),We.setValue(P,"modelViewMatrix",j.modelViewMatrix),We.setValue(P,"normalMatrix",j.normalMatrix),We.setValue(P,"modelMatrix",j.matrixWorld),dt.isShaderMaterial||dt.isRawShaderMaterial){let Cn=dt.uniformsGroups;for(let Fn=0,Oh=Cn.length;Fn<Oh;Fn++){let Hs=Cn[Fn];Bt.update(Hs,Ae),Bt.bind(Hs,Ae)}}return Ae}function pi(I,K){I.ambientLightColor.needsUpdate=K,I.lightProbe.needsUpdate=K,I.directionalLights.needsUpdate=K,I.directionalLightShadows.needsUpdate=K,I.pointLights.needsUpdate=K,I.pointLightShadows.needsUpdate=K,I.spotLights.needsUpdate=K,I.spotLightShadows.needsUpdate=K,I.rectAreaLights.needsUpdate=K,I.hemisphereLights.needsUpdate=K}function Lr(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return _},this.getRenderTarget=function(){return M},this.setRenderTargetTextures=function(I,K,pt){let dt=vt.get(I);dt.__autoAllocateDepthBuffer=I.resolveDepthBuffer===!1,dt.__autoAllocateDepthBuffer===!1&&(dt.__useRenderToTexture=!1),vt.get(I.texture).__webglTexture=K,vt.get(I.depthTexture).__webglTexture=dt.__autoAllocateDepthBuffer?void 0:pt,dt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(I,K){let pt=vt.get(I);pt.__webglFramebuffer=K,pt.__useDefaultFramebuffer=K===void 0};let ys=P.createFramebuffer();this.setRenderTarget=function(I,K=0,pt=0){M=I,E=K,_=pt;let dt=!0,j=null,Dt=!1,Wt=!1;if(I){let ut=vt.get(I);if(ut.__useDefaultFramebuffer!==void 0)it.bindFramebuffer(P.FRAMEBUFFER,null),dt=!1;else if(ut.__webglFramebuffer===void 0)At.setupRenderTarget(I);else if(ut.__hasExternalTextures)At.rebindTextures(I,vt.get(I.texture).__webglTexture,vt.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let Mt=I.depthTexture;if(ut.__boundDepthTexture!==Mt){if(Mt!==null&&vt.has(Mt)&&(I.width!==Mt.image.width||I.height!==Mt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");At.setupDepthRenderbuffer(I)}}let N=I.texture;(N.isData3DTexture||N.isDataArrayTexture||N.isCompressedArrayTexture)&&(Wt=!0);let rt=vt.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(rt[K])?j=rt[K][pt]:j=rt[K],Dt=!0):I.samples>0&&At.useMultisampledRTT(I)===!1?j=vt.get(I).__webglMultisampledFramebuffer:Array.isArray(rt)?j=rt[pt]:j=rt,T.copy(I.viewport),R.copy(I.scissor),D=I.scissorTest}else T.copy(U).multiplyScalar(G).floor(),R.copy(k).multiplyScalar(G).floor(),D=Q;if(pt!==0&&(j=ys),it.bindFramebuffer(P.FRAMEBUFFER,j)&&dt&&it.drawBuffers(I,j),it.viewport(T),it.scissor(R),it.setScissorTest(D),Dt){let ut=vt.get(I.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+K,ut.__webglTexture,pt)}else if(Wt){let ut=K;for(let N=0;N<I.textures.length;N++){let rt=vt.get(I.textures[N]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+N,rt.__webglTexture,pt,ut)}}else if(I!==null&&pt!==0){let ut=vt.get(I.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,ut.__webglTexture,pt)}y=-1},this.readRenderTargetPixels=function(I,K,pt,dt,j,Dt,Wt,B=0){if(!(I&&I.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ut=vt.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Wt!==void 0&&(ut=ut[Wt]),ut){it.bindFramebuffer(P.FRAMEBUFFER,ut);try{let N=I.textures[B],rt=N.format,Mt=N.type;if(!et.textureFormatReadable(rt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!et.textureTypeReadable(Mt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}K>=0&&K<=I.width-dt&&pt>=0&&pt<=I.height-j&&(I.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+B),P.readPixels(K,pt,dt,j,bt.convert(rt),bt.convert(Mt),Dt))}finally{let N=M!==null?vt.get(M).__webglFramebuffer:null;it.bindFramebuffer(P.FRAMEBUFFER,N)}}},this.readRenderTargetPixelsAsync=async function(I,K,pt,dt,j,Dt,Wt,B=0){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ut=vt.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Wt!==void 0&&(ut=ut[Wt]),ut)if(K>=0&&K<=I.width-dt&&pt>=0&&pt<=I.height-j){it.bindFramebuffer(P.FRAMEBUFFER,ut);let N=I.textures[B],rt=N.format,Mt=N.type;if(!et.textureFormatReadable(rt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!et.textureTypeReadable(Mt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Vt=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,Vt),P.bufferData(P.PIXEL_PACK_BUFFER,Dt.byteLength,P.STREAM_READ),I.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+B),P.readPixels(K,pt,dt,j,bt.convert(rt),bt.convert(Mt),0);let $t=M!==null?vt.get(M).__webglFramebuffer:null;it.bindFramebuffer(P.FRAMEBUFFER,$t);let se=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await vp(P,se,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,Vt),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,Dt),P.deleteBuffer(Vt),P.deleteSync(se),Dt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(I,K=null,pt=0){let dt=Math.pow(2,-pt),j=Math.floor(I.image.width*dt),Dt=Math.floor(I.image.height*dt),Wt=K!==null?K.x:0,B=K!==null?K.y:0;At.setTexture2D(I,0),P.copyTexSubImage2D(P.TEXTURE_2D,pt,0,0,Wt,B,j,Dt),it.unbindTexture()};let vs=P.createFramebuffer(),mi=P.createFramebuffer();this.copyTextureToTexture=function(I,K,pt=null,dt=null,j=0,Dt=null){Dt===null&&(j!==0?(eo("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Dt=j,j=0):Dt=0);let Wt,B,ut,N,rt,Mt,Vt,$t,se,le=I.isCompressedTexture?I.mipmaps[Dt]:I.image;if(pt!==null)Wt=pt.max.x-pt.min.x,B=pt.max.y-pt.min.y,ut=pt.isBox3?pt.max.z-pt.min.z:1,N=pt.min.x,rt=pt.min.y,Mt=pt.isBox3?pt.min.z:0;else{let Kn=Math.pow(2,-j);Wt=Math.floor(le.width*Kn),B=Math.floor(le.height*Kn),I.isDataArrayTexture?ut=le.depth:I.isData3DTexture?ut=Math.floor(le.depth*Kn):ut=1,N=0,rt=0,Mt=0}dt!==null?(Vt=dt.x,$t=dt.y,se=dt.z):(Vt=0,$t=0,se=0);let ce=bt.convert(K.format),Jt=bt.convert(K.type),he;K.isData3DTexture?(At.setTexture3D(K,0),he=P.TEXTURE_3D):K.isDataArrayTexture||K.isCompressedArrayTexture?(At.setTexture2DArray(K,0),he=P.TEXTURE_2D_ARRAY):(At.setTexture2D(K,0),he=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,K.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,K.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,K.unpackAlignment);let Qt=P.getParameter(P.UNPACK_ROW_LENGTH),Ae=P.getParameter(P.UNPACK_IMAGE_HEIGHT),An=P.getParameter(P.UNPACK_SKIP_PIXELS),Ve=P.getParameter(P.UNPACK_SKIP_ROWS),qo=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,le.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,le.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,N),P.pixelStorei(P.UNPACK_SKIP_ROWS,rt),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Mt);let We=I.isDataArrayTexture||I.isData3DTexture,jn=K.isDataArrayTexture||K.isData3DTexture;if(I.isDepthTexture){let Kn=vt.get(I),Cn=vt.get(K),Fn=vt.get(Kn.__renderTarget),Oh=vt.get(Cn.__renderTarget);it.bindFramebuffer(P.READ_FRAMEBUFFER,Fn.__webglFramebuffer),it.bindFramebuffer(P.DRAW_FRAMEBUFFER,Oh.__webglFramebuffer);for(let Hs=0;Hs<ut;Hs++)We&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,vt.get(I).__webglTexture,j,Mt+Hs),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,vt.get(K).__webglTexture,Dt,se+Hs)),P.blitFramebuffer(N,rt,Wt,B,Vt,$t,Wt,B,P.DEPTH_BUFFER_BIT,P.NEAREST);it.bindFramebuffer(P.READ_FRAMEBUFFER,null),it.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(j!==0||I.isRenderTargetTexture||vt.has(I)){let Kn=vt.get(I),Cn=vt.get(K);it.bindFramebuffer(P.READ_FRAMEBUFFER,vs),it.bindFramebuffer(P.DRAW_FRAMEBUFFER,mi);for(let Fn=0;Fn<ut;Fn++)We?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Kn.__webglTexture,j,Mt+Fn):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Kn.__webglTexture,j),jn?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Cn.__webglTexture,Dt,se+Fn):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Cn.__webglTexture,Dt),j!==0?P.blitFramebuffer(N,rt,Wt,B,Vt,$t,Wt,B,P.COLOR_BUFFER_BIT,P.NEAREST):jn?P.copyTexSubImage3D(he,Dt,Vt,$t,se+Fn,N,rt,Wt,B):P.copyTexSubImage2D(he,Dt,Vt,$t,N,rt,Wt,B);it.bindFramebuffer(P.READ_FRAMEBUFFER,null),it.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else jn?I.isDataTexture||I.isData3DTexture?P.texSubImage3D(he,Dt,Vt,$t,se,Wt,B,ut,ce,Jt,le.data):K.isCompressedArrayTexture?P.compressedTexSubImage3D(he,Dt,Vt,$t,se,Wt,B,ut,ce,le.data):P.texSubImage3D(he,Dt,Vt,$t,se,Wt,B,ut,ce,Jt,le):I.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,Dt,Vt,$t,Wt,B,ce,Jt,le.data):I.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,Dt,Vt,$t,le.width,le.height,ce,le.data):P.texSubImage2D(P.TEXTURE_2D,Dt,Vt,$t,Wt,B,ce,Jt,le);P.pixelStorei(P.UNPACK_ROW_LENGTH,Qt),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Ae),P.pixelStorei(P.UNPACK_SKIP_PIXELS,An),P.pixelStorei(P.UNPACK_SKIP_ROWS,Ve),P.pixelStorei(P.UNPACK_SKIP_IMAGES,qo),Dt===0&&K.generateMipmaps&&P.generateMipmap(he),it.unbindTexture()},this.initRenderTarget=function(I){vt.get(I).__webglFramebuffer===void 0&&At.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?At.setTextureCube(I,0):I.isData3DTexture?At.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?At.setTexture2DArray(I,0):At.setTexture2D(I,0),it.unbindTexture()},this.resetState=function(){E=0,_=0,M=null,it.reset(),Ct.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return _i}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=we._getDrawingBufferColorSpace(t),e.unpackColorSpace=we._getUnpackColorSpace()}};var Si=Math.PI,wi=Math.sin,us=Math.cos,nh=O,Ls=(i,t,e)=>un.smoothstep(i,t,e);function eh(i,t,e,n,s,r){let o=[],a=[],l=[];for(let u=0;u<=e;u++)for(let d=0;d<=n;d++){let f=u/e,g=d/n,x=s(f,2*g-1);if(o.push(x.x,x.y,x.z),a.push(f,g),u&&d){let p=u*(n+1)+d;l.push(p-n-2,p-1,p,p-n-2,p,p-n-1)}}let c=new me;c.setAttribute("position",new ee(o,3)),c.setAttribute("uv",new ee(a,2)),c.setIndex(l),c.computeVertexNormals();let h=new Ce(c,t);return h.renderOrder=r,i.add(h),h}function G_(i){return new Le({side:_n,transparent:!0,depthWrite:!0,uniforms:{unwind:{value:0},opacity:{value:1},part:{value:i}},vertexShader:`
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
    `})}function cf(i){let t=new ni(i.map(e=>new nh(...e)),!1,"catmullrom",.47);return e=>t.getPoint(e)}function n0(){let i=new Me;i.name="Velvet bow";let t=[0,1,2,3].map(G_),e=[],n=new nh(0,.34,3.12);for(let r of[-1,1]){eh(i,t[0],112,8,(h,u)=>{let d=r*Si*h,f=.34+.13*u,g=Math.sqrt(3.034**2-f*f)+.005*us(u*Si*1.6);return new nh(g*wi(d),f,g*us(d))},9);let o=new Me;o.position.copy(n),e.push(o),i.add(o);let a=cf([[.05,.065,.118],[.28,.166,.206],[.65,.358,.233],[.914,.436,.14],[1.018,.375,-.007],[.93,.25,-.08],[.651,.176,-.094],[.286,.104,-.055],[.052,.05,-.013]]),l=cf([[.05,-.073,.098],[.286,-.111,.223],[.665,-.169,.251],[.953,-.183,.186],[1.095,-.118,.057],[1.012,-.067,-.062],[.709,-.045,-.071],[.286,-.051,-.032],[.057,-.05,-.009]]);eh(o,t[1],72,22,(h,u)=>{let d=l(h).lerp(a(h),(u+1)*.5),f=wi(u*Si*1.63+.24+r*.21)*.053*Math.exp(-5*h);return d.z+=f+.057*(1-u*u)*us(Si*h)+.011*us(2*Si*u+h*3),d.x+=.04*(1-u*u)*wi(Si*h),d.x*=r,d.y+=r*.032*wi(Si*h),d},11);let c=cf([[.049,-.03,.035],[.191,-.129,.076],[.334,-.324,.05],[.382,-.515,.11],[.49,-.683,.234],[.688,-.799,.237],[.829,-.94,.153]]);eh(o,t[2],56,18,(h,u)=>{let d=h-.109*(1-Math.abs(u))*Ls(h,.72,1),f=c(d),g=.47+.41*wi(d*8.1+r*.21),x=.21+.67*wi(8*d-.74),p=.088+.088*Ls(d,.026,.59);return f.x=r*(f.x+u*p*us(g)*us(x)),f.y=f.y*(1+r*.064)+u*p*wi(g),f.z+=u*p*wi(x)+.026*us(Si*u+4*d),f},10)}let s=new Me;return s.position.copy(n),i.add(s),eh(s,t[3],64,20,(r,o)=>{let a=r*Si*2,l=1-.115*o*o+.029*us(Si*o*2+.45);return new nh(o*.15+.023*wi(a),.164*l*wi(a),.104+.179*l*us(a))},12),i.userData.loosen=r=>{let o=un.clamp(r,0,1);i.visible=o<1;let a=Ls(o,0,.91),l=Ls(o,.36,1);t[0].uniforms.unwind.value=Ls(o,.135,.991),t[0].uniforms.opacity.value=1-Ls(o,.73,1);for(let h of[t[1],t[2]])h.uniforms.opacity.value=1-Ls(o,.62,.96);for(let h=0;h<2;h++){let u=h*2-1,d=e[h];d.position.set(u*(.38*a+3.13*l),.34+.088*wi(2*Si*a)-.6*l,.25*a+3.12),d.rotation.z=u*(-.18*a-.94*l),d.rotation.y=-u*.48*l,d.scale.set(1+.31*a-.68*l,1-.41*a,1-.36*a)}let c=Ls(o,.17,.57);s.scale.set(1+.68*a-.89*c,1-.67*c,1-.43*c),s.rotation.z=.99*c,s.position.y=.34-.22*c,t[3].uniforms.opacity.value=1-c,s.visible=c<1},i.userData.loosen(0),i}var Zt=Math.PI*2,kt=Math.sin,Yt=Math.cos,ve=(i,t,e)=>i+(t-i)*e,Qe=i=>Math.min(1,Math.max(0,i)),jt=i=>(i=Qe(i),i*i*(3-2*i));function Mn(i){return()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296}function Sn(i,t,e=0,n=0,s=0){return i.add(t),t.position.set(e,n,s),t}var ae=(i,t,e,n)=>Sn(i,new Me,t,e,n),te=(i,t=0,e=.55)=>new hn({color:i,metalness:t,roughness:e}),kn=i=>new qe({color:i}),Se=(i,t,e,...n)=>Sn(i,new Ce(t,e),...n),H_=new ke(1,10,7),W_=new Ye;function ne(i,t,e,n,s,r,o=r,a=r){let l=Se(i,H_,t,e,n,s);return l.scale.set(r,o,a),l}function Ht(i,t,e,n,s,r,o,a){let l=Se(i,W_,t,e,n,s);return l.scale.set(r,o,a),l}function re(i,t,e,n,s,r,o,a,l=32){return Se(i,new yn(r,o,a,l),t,e,n,s)}function Bn(i,t,e,n,s,r,o,a=96){let l=Se(i,new Wn(r,o,8,a),t,e,n,s);return l.rotation.x=Math.PI/2,l}function si(i,t,e,n=.01,s=50){return Se(i,new as(new ni(e.map(r=>new O(...r))),s,n,6,!1),t)}function Ti(i,t,e){let n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"),i,t);let s=new ma(n);return s.colorSpace=In,s.anisotropy=4,s}function $e(i){i.updateWorldMatrix(!0,!0);let t=i.matrixWorld.clone().invert(),e=new Map,n=[];i.traverse(s=>{if(!s.isMesh||s.userData.dynamic||s.material.transparent||s.material.map||!s.material.color||s.material.vertexColors||s.material.isShaderMaterial)return;let r=s.material,o=s.geometry.attributes,l=!!r.isMeshBasicMaterial||r.emissiveIntensity>1.1?"glow":r.metalness>.4?"metal":"matter";e.has(l)||e.set(l,{pos:[],col:[],norm:[],ind:[]});let c=e.get(l),h=c.pos.length/3,u=new Te().multiplyMatrices(t,s.matrixWorld),d=new ue().getNormalMatrix(u),f=new O;for(let x=0;x<o.position.count;x++)f.fromBufferAttribute(o.position,x).applyMatrix4(u),c.pos.push(f.x,f.y,f.z),f.fromBufferAttribute(o.normal,x).applyNormalMatrix(d),c.norm.push(f.x,f.y,f.z),c.col.push(r.color.r,r.color.g,r.color.b);let g=s.geometry.index;if(g)for(let x of g.array)c.ind.push(x+h);else for(let x=0;x<o.position.count;x++)c.ind.push(x+h);n.push(s)}),n.forEach(s=>s.removeFromParent());for(let[s,r]of e){let o=new me;for(let[c,h]of[["position",r.pos],["color",r.col],["normal",r.norm]])o.setAttribute(c,new ee(h,3));o.setIndex(r.ind);let a=s==="glow"?kn(16777215):s==="metal"?te(16777215,.53,.28):te(16777215,.02,.76);a.vertexColors=!0;let l=Se(i,o,a);l.userData.paint=s}return i}var X_=Ti(128,128,(i,t,e)=>{let n=i.createRadialGradient(64,64,0,64,64,64);for(let[s,r]of[[0,1],[.08,.85],[.2,.55],[.46,.19],[.75,.045],[1,0]])n.addColorStop(s,"rgba(255,255,255,"+r+")");i.fillStyle=n,i.fillRect(0,0,t,e)});function an(i,t,e,n,s,r=16756534,o=.75){let a=new oo({map:X_,color:r,transparent:!0,opacity:o,depthWrite:!1,blending:ar}),l=Sn(i,new pa(a),t,e,n);return l.scale.set(s,s,1),l.renderOrder=4,l}var q_=Ti(128,128,(i,t,e)=>{let n=i.createRadialGradient(64,64,0,64,64,64);n.addColorStop(0,"#fff"),n.addColorStop(.45,"#ffffffba"),n.addColorStop(1,"#ffffff00"),i.fillStyle=n,i.fillRect(0,0,t,e)}),Y_=new qe({map:q_,transparent:!0,color:1517381,opacity:.46,depthWrite:!1});function qn(i,t,e,n,s){let r=Se(i,new Pn(n,s),Y_,t,.009,e);return r.rotation.x=-Math.PI*.5,r}function i0(i,t,e,n,s){let r=new tn;for(let a=0;a<10;a++){let l=a*Zt/10,c=s*(a%2?.47:1);r[a?"lineTo":"moveTo"](c*kt(l),c*Yt(l))}r.closePath();let o=Se(i,new vn(r,{depth:.04,bevelThickness:.018,bevelSize:.012,bevelSegments:2}),kn(16771232),t,e,n);return an(i,t,e,n+.09,s*5,16756790,.87),o}var ki=te(13867589,.63,.31),Yn=te(16764793,.7,.23),Z_=te(1390406,.32),s0=te(5578522,.2),J_=te(2691855,.2);function r0(i){return Ti(4096,176,(t,e,n)=>{let s=t.createLinearGradient(0,0,0,n);["#071422","#17354a","#0f2435","#08121f"].forEach((a,l)=>s.addColorStop(l/3,a)),t.fillStyle=s,t.fillRect(0,0,e,n),t.strokeStyle="#efbd72",t.lineWidth=2,t.fillStyle="#ffe3a4";for(let a of[10,16,160,166])t.fillRect(0,a,e,2);function r(a,l,c){t.save(),t.translate(a,l);for(let h=0;h<6;h++)t.rotate(Zt/6),t.beginPath(),t.moveTo(0,0),t.lineTo(0,-c),t.moveTo(-.21*c,-.68*c),t.lineTo(0,-.5*c),t.lineTo(.21*c,-.68*c),t.stroke();t.restore()}for(let a=0;a<32;a++){let l=a*128;if(!(Math.abs(l-2048)<300)){r(l,88,33);for(let c of[-1,1])t.beginPath(),t.moveTo(l,88+c*52),t.bezierCurveTo(l+45,88+c*52,l+43,88,l+64,88),t.bezierCurveTo(l+88,88,l+82,88+c*52,l+128,88+c*52),t.stroke();for(let c=0;c<4;c++)t.beginPath(),t.arc(l+64,88+[-46,-25,25,46][c],c===1||c===2?4:2,0,Zt),t.fill()}}t.beginPath(),t.roundRect(1730,22,636,132,66),t.fillStyle="#112337",t.fill(),t.stroke(),t.beginPath(),t.roundRect(1741,30,614,116,58),t.stroke(),t.fillStyle="#ffe2a3",t.textAlign="center",t.textBaseline="middle",t.font="italic 76px Georgia, STSong, SimSun, serif";let o=i.split("  &  ");t.measureText(i).width>590?o.length===2?(t.font="48px Georgia, STSong, SimSun, serif",o.forEach((a,l)=>t.fillText(a,2048,63+53*l,535))):(t.font="64px Georgia, STSong, SimSun, serif",t.fillText(i,2048,89,545)):(r(1811,88,32),r(2285,88,32),t.fillText(i||"No\xEBl",2048,89,380))})}function o0(i){let t=ae(i),e=ae(t);for(let[g,x,p,m,v]of[[-.073,2.69,2.74,.12,Yn],[-.16,2.77,2.69,.1,s0],[-.23,2.69,2.61,.07,ki],[-.47,2.6,2.62,.49,Z_],[-.74,2.67,2.76,.11,ki],[-.82,2.77,2.82,.09,s0],[-.91,2.83,2.78,.11,J_]])re(e,v,0,g,0,x,p,m,128);for(let[g,x,p,m]of[[-.02,2.675,.026,Yn],[-.14,2.759,.025,ki],[-.22,2.69,.031,Yn],[-.28,2.627,.029,ki],[-.7,2.646,.029,Yn],[-.79,2.745,.023,Yn],[-.87,2.81,.032,ki],[-.939,2.812,.019,Yn]])Bn(e,m,0,g,0,x,p,144);for(let g=0;g<150;g++){let x=g*Zt/150;ne(e,Yn,2.657*kt(x),-.725,2.657*Yt(x),.025)}$e(e);let n=Se(t,new yn(2.624,2.632,.44,144,1,!0,-Math.PI),new qe({map:r0("")}),0,-.487,0),s=ae(t,2.43,-.491,.64);s.rotation.y=-.22;function r(g,x,p,m){let v=re(s,m,g,0,0,x,x,p,24);v.rotation.z=Math.PI/2}r(.24,.079,.57,Yn),r(.17,.153,.15,ki),r(.32,.11,.097,Yn),r(.52,.12,.114,ki);function o(g,x,p,m){let v=ae(s,g,x,0);Bn(v,Yn,0,0,0,p*.81,p*.13,40).rotation.set(0,Math.PI/2,0);let S=re(v,ki,0,0,0,p*.33,p*.33,.105,16);S.rotation.z=Math.PI/2;for(let A=0;A<m;A++){let E=Zt*A/m;Ht(v,ki,0,p*.96*Yt(E),p*.96*kt(E),.074,p*.24,p*2.7/m).rotation.x=E}for(let A=0;A<3;A++)Ht(v,Yn,0,0,0,.058,p*1.57,p*.12).rotation.x=A*Math.PI/3;return $e(v)}let a=o(.35,0,.166,16),l=o(.35,.265,.103,10),c=ae(s,.55,0,0);for(let g of[-1,1]){let x=Bn(c,Yn,.19,.171*g,0,.161,.047,48);x.rotation.x=0,x.scale.x=1.19}Ht(c,ki,.185,0,0,.43,.071,.091),ne(c,Yn,.38,0,0,.075),$e(c);let h=new ke(3,128,80,0,Zt,0,Math.acos(-1.38/3)),u=Se(t,h,new Le({transparent:!0,depthWrite:!1,uniforms:{fade:{value:1}},vertexShader:`varying vec3 n;varying vec3 v;void main(){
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
   }`}),0,1.38,0);u.renderOrder=8;let d=Se(t,h,new Le({side:Ze,transparent:!0,depthWrite:!1,uniforms:{fade:{value:1}},vertexShader:"varying float y;void main(){y=position.y;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying float y;uniform float fade;void main(){gl_FragColor=vec4(mix(vec3(.28,.51,.73),vec3(.029,.106,.225),smoothstep(-1.,2.8,y)),.82*fade);}"}),0,1.38,0);d.renderOrder=-2;let f="";return{root:t,drive(g){c.rotation.x=g,a.rotation.x=g,l.rotation.x=Math.PI/10-g*1.6},rename(g){f!==g&&(f=g,n.material.map.dispose(),n.material.map=r0(g))},fade(g){t.visible=g>0,d.material.uniforms.fade.value=u.material.uniforms.fade.value=g}}}var hf=new Map,uf=new Map,To=(i,t)=>(hf.has(i)||hf.set(i,t()),hf.get(i)),wn=(i,t=!1,e=!1)=>{let n=i+(t?"lit":e?"metal":"");return uf.has(n)||uf.set(n,t?new qe({color:i}):new hn({color:i,metalness:e?.32:0,roughness:e?.34:.76})),uf.get(n)},Ds=wn(16055039),$_=wn(12111331),Be=wn(5450036),ih=wn(2433844),Va=wn(10443072),a0=wn(1335898),ri=wn(16757846,!1,!0),wo=wn(16767129),ff=wn(13770037),rh=wn(16756292,!0),za=wn(16769949,!0),df=wn(16774855,!0),mf=wn(2638170),j_=new Ye,K_=new ke(1,8,5),oi=Math.PI;function oh(i,t,e,n,s){return i.add(t),t.position.set(e,n,s),i.userData.dynamic&&(t.userData.dynamic=!0),t}function Ei(i,t,e,n,s,r,o=1,a=1,l=1){let c=oh(i,new Ce(t,e),n,s,r);return c.scale.set(o,a,l),c}var xe=(i,t,...e)=>Ei(i,j_,t,...e),Ga=(i,t,e,n,s,r,o=r,a=r)=>Ei(i,K_,t,e,n,s,r,o,a);function Bi(i,t,e,n,s,r,o,a=24){let l=To("coin"+a,()=>new yn(1,1,1,a)),c=Ei(i,l,t,e,n,s,r,o,r);return c.rotation.x=oi/2,c}function sh(i,t,e){let n=oh(i,new Me,Math.sin(t)*e,0,Math.cos(t)*e);return n.rotation.y=t,n}function fs(i,t,e,n,s,r,o,a=.012){let l=To("arch"+[r,o,a],()=>{let c=new tn;return c.moveTo(-r/2,0),c.lineTo(-r/2,o-r/2),c.absarc(0,o-r/2,r/2,oi,0,!0),c.lineTo(r/2,0),new vn(c,{depth:a,bevelEnabled:!1,curveSegments:6})});Ei(i,l,t,e,n,s)}function Q_(i,t,e,n){let s=oh(i,new Me,0,t,e);s.scale.setScalar(n),Ei(s,To("wreath",()=>new Wn(.8,.25,6,14)),a0,0,0,0);for(let r=0;r<6;r++){let o=r*oi/3;Ga(s,r%2?ff:ri,.8*Math.cos(o),.8*Math.sin(o),.2,.13)}for(let r of[-1,1])Ga(s,ff,.28*r,.8,.3,.32,.23,.16).rotation.z=r*.28,xe(s,ff,.21*r,.49,.29,.21,.53,.075).rotation.z=r*.4}function l0(i){fs(i,wo,0,.046,.001,.267,.43),fs(i,Be,0,.046,.013,.226,.406),fs(i,Va,0,.046,.025,.192,.389);for(let t of[-1,1])xe(i,Be,.046*t,.203,.038,.075,.246,.008);fs(i,rh,0,.308,.04,.161,.113),xe(i,Be,0,.36,.053,.012,.105,.006),xe(i,Be,0,.343,.054,.161,.011,.006),Ga(i,ri,.066,.201,.05,.014),Q_(i,.24,.054,.063),xe(i,$_,0,.027,.062,.32,.052,.137),xe(i,Ds,0,.058,.083,.31,.023,.128)}function pf(i,t,e,n,s,r,o){if(xe(i,Be,t,e,.012,n+.052,s+.054,.03),xe(i,wo,t,e,.029,n+.027,s+.025,.016),xe(i,r,t,e,.04,n,s,.009),xe(i,rh,t,e-s*.34,.045,n,s*.32,.003),xe(i,Be,t,e,.05,.013,s,.011),xe(i,Be,t,e+s*.11,.05,n,.014,.011),xe(i,Va,t,e-s*.5-.022,.041,n+.079,.039,.098),xe(i,Ds,t,e-s*.5,.073,n+.059,.02,.044),o)for(let a of[-1,1]){let l=t+a*(n/2+.049);xe(i,a0,l,e,.018,.046,s+.018,.02);for(let c of[-1,1])xe(i,ri,l,e+c*s*.34,.031,.044,.013,.012)}}function t2(i){let t=[],e=[],n=[],s=[[0,1.25],[.028,1.246],[.056,1.228],[.14,1.13],[.23,1.02],[.32,.912],[.41,.806],[.5,.7],[.58,.601],[.616,.552],[.619,.518],[.599,.49],[.568,.486]],r=[...s.slice(1).reverse().map(([h,u])=>[-h,u]),...s],o=[[.456,-.098],[.502,-.077],[.524,-.049],[.53,-.02],[.51,0],[.38,.003],[.22,.006]],a=[...o.map(([h,u])=>[-h,u]),[0,.001],...o.slice().reverse()],l=r.length;a.forEach(([h,u],d)=>{r.forEach(([f,g],x)=>{let p=f*24+h*11+i,m=Math.pow(.5+.5*Math.cos(p),2),v=Math.max(0,Math.abs(f)-.48)*6,w=Math.max(0,Math.abs(h)-.4)*7;t.push(f,g+u+Math.cos(13*f+4*h)*.005-(.006+.024*w+.024*v)*m,h+.007*Math.sin(p)*w),n.push(x/(l-1),d/(a.length-1));let S=x+l*d;x&&d&&e.push(S-l-1,S-1,S,S-l-1,S,S-l)})});let c=new me;return c.setAttribute("position",new ee(t,3)),c.setAttribute("uv",new ee(n,2)),c.setIndex(e),c.computeVertexNormals(),c}function e2(i,t,e){let n=wn({cranberry:12138307,teal:1997181,ginger:15177808}[t]||10701629),s=t==="ginger"?Be:wo,r=To("gable",()=>{let a=new tn([[-.5,0],[.5,0],[.5,.548],[0,1.15],[-.5,.548]].map(([l,c])=>new St(l,c)));return new vn(a,{depth:.78,bevelEnabled:!1})});Ei(i,r,n,0,0,-.39),xe(i,Be,0,.057,0,1.04,.1,.81),xe(i,s,0,.526,0,1.034,.043,.818);for(let a of[-1,1]){let l=sh(i,a===1?0:oi,.39);for(let h of[-1,1])xe(l,s,h*.47,.303,0,.055,.48,.056),xe(l,s,h*.209,.798,.014,.036,.631,.04).rotation.z=h*.693,xe(l,s,h*.236,.636,.014,.022,.19,.029),pf(l,h*.303,.31,.147,.212,(e+a*h)%3===0?df:za,!0);a===1?l0(l):pf(l,0,.31,.14,.212,za,!1),xe(l,s,0,.823,.013,.033,.54,.038),Bi(l,Be,0,.77,.037,.15,.034),Bi(l,ri,0,.77,.059,.131,.022),Bi(l,df,0,.77,.072,.11,.01);for(let h of[0,oi/2])xe(l,Be,0,.77,.081,.015,.22,.012).rotation.z=h;let c=sh(i,a*oi/2,.5);for(let h of[-1,1])pf(c,h*.179,.307,.192,.223,za,!1);xe(i,Be,a*.298,.813,0,.95,.073,.987).rotation.z=-a*.871,xe(i,Va,a*.298,.817,.488,.953,.075,.025).rotation.z=-a*.871;for(let h=0;h<7;h++){let u=.063+.079*h;Ga(l,h%2===0?rh:df,a*u,1.107-1.19*u,.118,.017)}}Ei(i,To("icing"+e%7,()=>t2(e)),Ds,0,0,0);let o=(e%2===0?1:-1)*.309;xe(i,Be,o,1.01,-.222,.145,.413,.147),xe(i,Va,o,1.182,-.222,.184,.069,.183),Ga(i,Ds,o,1.22,-.222,.113,.043,.103),xe(i,ih,o,1.256,-.222,.075,.01,.076)}function n2(){let i=Ti(512,512,t=>{t.translate(256,256);let e=t.createRadialGradient(0,-28,0,0,0,256);e.addColorStop(0,"#fffce1"),e.addColorStop(.78,"#ffedb9"),e.addColorStop(1,"#edb565"),t.fillStyle=e,t.fillRect(-256,-256,512,512),t.strokeStyle="#a6632e",t.lineWidth=4,t.beginPath(),t.arc(0,0,241,0,2*oi),t.stroke(),t.fillStyle="#512b22";for(let n=0;n<12;n++)n%3===0?(t.beginPath(),t.moveTo(0,-231),t.lineTo(15,-201),t.lineTo(0,-166),t.lineTo(-15,-201),t.fill()):t.fillRect(-9,-223,18,38),t.rotate(oi/6)});return new qe({map:i})}function i2(i,t,e){Bi(i,Be,0,1.324,.012,.304,.038,64),Bi(i,ri,0,1.324,.038,.285,.024,64),Bi(i,ih,0,1.324,.053,.261,.019,64),Ei(i,To("dial",()=>new os(.244,64)),e,0,1.324,.069);let s=[];for(let r=0;r<2;r++){let o=oh(i,new Me,0,1.324,.082+r*.016);o.userData.dynamic=!0;let a=r?.162:.11,l=r?.021:.033;xe(o,ih,0,a*.4,0,l,a*1.18,.009),xe(o,ih,0,a*.87,0,l*1.12,l*1.12,.01).rotation.z=oi/4,s.push(o)}t.push(s),Bi(i,Be,0,1.324,.105,.031,.012,24),Bi(i,ri,0,1.324,.114,.017,.009,24)}function s2(i){let t=[[-.89,1],[.89,1],[.97,.97],[1,.89],[1,-.89],[.97,-.97],[.89,-1],[-.89,-1],[-.97,-.97],[-1,-.89],[-1,.89],[-.97,.97]],e=t.length;function n(l,c){let h=[],u=[];c.forEach(([f,g],x)=>{t.forEach(([p,m],v)=>{if(h.push(p*g*.5,f,m*g*.4585),!x)return;let w=(x-1)*e+v,S=(x-1)*e+(v+1)%e;u.push(w,S,S+e,w,S+e,w+e)})});let d=new me;d.setAttribute("position",new ee(h,3)),d.setIndex(u),d.computeVertexNormals(),Ei(i,d,l,0,0,0)}let s=[1.791,1.017],r=[1.946,.658],o=[1.982,.686],a=[2.502,.102];n(mf,[[1.767,.89],s]),n(Ds,[s,[1.807,1.042],[1.833,1.038],[1.851,1.007],[1.908,.784],r]),n(ri,[r,[1.959,.697],o]),n(Ds,[o,[2.006,.697],[2.032,.669],[2.137,.509],[2.355,.235],a]),n(ri,[a,[2.532,.085]]),Ei(i,new ke(.064,24,16),ri,0,2.559,0),Ei(i,new ya(.022,.099,16),ri,0,2.639,0)}function r2(i){let t=wn(14912339),e=wn(10826301);xe(i,e,0,.487,0,.699,.943,.624),xe(i,t,0,1.324,0,.753,.67,.682);for(let[r,o,a,l]of[[Be,.045,.782,.09],[wo,.109,.748,.052],[Be,.848,.739,.056],[Va,.893,.79,.049],[ri,.924,.829,.035],[Ds,.96,.859,.041],[mf,.997,.806,.037],[Be,1.656,.794,.073],[ri,1.709,.872,.04],[mf,1.76,.937,.065]])xe(i,r,0,o,0,a,l,a-.072);let n=[],s=n2();i.userData.setLight=(r,o)=>{let a=.72*un.clamp((i.position.x+2)*.25,0,1);s.color.setScalar(o*(.09+.91*jt((r-a)/.28)))};for(let r of[-1,1])for(let o of[-1,1]){xe(i,wo,r*.329,.493,o*.293,.077,.688,.08);for(let a=0;a<5;a++)xe(i,t,r*.323,.19+a*.14,o*.286,.104,.07,.11);xe(i,Be,r*.357,1.337,o*.32,.082,.654,.09)}for(let r=0;r<4;r++){let o=sh(i,r*oi/2,r%2?.35:.312);r||l0(o);for(let l of[-1,1]){let c=(r?.124:.216)*l,h=r?.203:.32;fs(o,Be,c,h,.003,.149,.735-h),fs(o,wo,c,h+.025,.016,.122,.684-h),fs(o,za,c,h+.04,.029,.095,.65-h),xe(o,Be,c,(h+.72)*.5,.043,.012,.64-h,.007);for(let u of[.46,.579])xe(o,Be,c,u,.043,.097,.015,.007);xe(o,Ds,c,h+.019,.038,.166,.036,.085),xe(o,Be,.244*l,.84,.044,.061,.124,.059).rotation.x=.57}r||(Bi(o,Be,0,.637,.012,.086,.031),Bi(o,rh,0,.637,.034,.063,.016));let a=sh(i,r*oi/2,r%2?.377:.341);if(r!==2)i2(a,n,s);else for(let l of[-1,0,1])fs(a,Be,l*.177,1.108,.004,.133,.45),fs(a,za,l*.177,1.126,.018,.092,.408)}i.userData.setTime=r=>{let o=(1-un.clamp(r,0,1))*oi/30;for(let[a,l]of n)a.rotation.z=o/12,l.rotation.z=o},i.userData.setTime(0),s2(i)}function gf(i,t=1){let e=new Me;return e.name="winter-"+i,i==="tower"?r2(e):e2(e,i,t),e}var{sin:Zn,cos:ah,PI:Dn}=Math,je=16103757,zi=16768388,Co=16772553,ds=13772857,xr=9707577,Eo=3547955,o2=1336443,Ao=7879209;function Io(i,t,e,n=0,s=0,r=0){let o=e===je||e===zi,a=new hn({color:e,metalness:o?.46:.03,roughness:o?.36:.61}),l=new Ce(t,a);return l.position.set(n,s,r),i.add(l),l}function Un(i,t,e,n,s,r,o=r,a=r){let l=Io(i,new ke(1,12,8),t,e,n,s);return l.scale.set(r,o,a),l}function ln(i,t,e,n,s,r,o,a,l=0){if(!l)return Io(i,new Ye(r,o,a),t,e,n,s);let c=r/2-l,h=o/2-l,u=ps(i,t,[[-c,-h],[c,-h],[c,h],[-c,h]],0,a-2*l,l);return u.position.set(e,n,s),u}function ps(i,t,e,n,s,r=0){let o=e instanceof tn?e:new tn(e.map(l=>new St(...l))),a=new vn(o,{depth:s,curveSegments:8,bevelEnabled:r>0,bevelSegments:2,bevelThickness:r,bevelSize:r});return Io(i,a.translate(0,0,-s/2),t,0,0,n)}function gr(i,t,e,n,s,r){let o=Array.from({length:10},(l,c)=>{let h=c*Dn/5,u=r*(c%2?.47:1);return[Zn(h)*u,ah(h)*u]}),a=ps(i,t,o,s,r*.15,r*.055);return a.position.set(e,n,s),a}function Ai(i,t,e,n,s=16){let r=new ni(e.map(o=>new O(...o)));return Io(i,new as(r,s,n,6),t)}function mr(i,t,e){let n=e.map(([s,r])=>new St(r,s));return Io(i,new Ui(n,32),t)}function Ro(i,t,e,n,s){let r=[],o=[];for(let l of[!1,!0])for(let c=0;c<=n;c++)for(let h=0;h<=e;h++){let u=r.length/3,d=u+e+1;r.push(...s(h/e,c/n)),h<e&&c<n&&(l?o.push(u,d,u+1,d,d+1,u+1):o.push(u,u+1,d,d,u+1,d+1))}let a=new me;return a.setAttribute("position",new ee(r,3)),a.setIndex(o),a.computeVertexNormals(),Io(i,a,t)}function a2(i){ln(i,xr,0,.464,.022,.09,.932,.143,.025);for(let t of[-1,1]){let e=new Me;i.add(e),e.rotation.y=-.36*t,ln(e,xr,t*.273,.465,0,.552,.925,.068,.016),ln(e,je,t*.265,.467,.04,.524,.865,.016),ln(e,16242071,t*.267,.47,.081,.51,.85,.075,.011);let n=(s,r)=>[t*(.014+.503*s),.046+.849*r+.024*Zn(Dn*s),.12+.043*Zn(Dn*s)];Ro(e,Co,14,1,n);for(let s=0;s<6;s++){let r=s===2||s===5?.49:.71;Ro(e,s?12485456:Ao,12,1,(o,a)=>{let[l,c,h]=n(.125+o*r,.61-.084*s+.018*a);return[l,c,h+.002]})}gr(e,t<0?je:ds,.26*t,.724,.17,.084);for(let s of[.12,.395])Un(e,je,s*t,.723,.156,.015);t>0&&ps(e,ds,[[.411,.936],[.472,.936],[.472,.66],[.441,.701],[.411,.66]],.163,.012)}}function l2(i){i.rotation.z=-.14,Ai(i,Ao,[[0,.35,0],[0,.124,0],[-.045,.05,0],[-.121,.031,0],[-.196,.079,0],[-.209,.143,0]],.035,24),Un(i,je,-.209,.144,0,.038),mr(i,je,[[.285,.039],[.33,.039],[.332,.02],[.978,.02]]);for(let t=0;t<10;t++){let e=function(n,s){let r=(t+n-.5)*Dn/5,o=Zn(Dn*n),a=.556*Zn(s*1.4)*(1+o*.018);return[a*Zn(r),.92-.373*(1-ah(s*1.4))+.043*s*o,a*ah(r)]};Ro(i,t%2?ds:15874616,6,8,e),Ai(i,xr,Array.from({length:7},(n,s)=>e(0,s/6)),.006,8),Ai(i,zi,Array.from({length:7},(n,s)=>e(s/6,1)),.007,8),Un(i,je,...e(0,1),.016)}Un(i,je,0,.937,0,.04,.065,.04)}function c2(i){i.rotation.z=.51;let t=new tn;t.moveTo(-.52,-.28),t.lineTo(.52,-.28),t.lineTo(.52,-.07),t.absarc(.52,0,.07,-Dn/2,-3*Dn/2,!0),t.lineTo(.52,.28),t.lineTo(-.52,.28),t.lineTo(-.52,.07),t.absarc(-.52,0,.07,Dn/2,-Dn/2,!0),t.closePath(),ps(i,je,t,0,.07,.014);for(let e of[-1,1]){ln(i,Ao,0,e*.238,.053,.95,.013,.012);for(let n of[-.47,.47])ln(i,Ao,n,e*.181,.053,.013,.112,.012)}for(let e=-4;e<=4;e++)Un(i,Ao,.219,e*.05,.052,.013,.013,.006);gr(i,xr,.337,0,.06,.082),ln(i,Eo,-.128,-.08,.061,.496,.041,.029),ln(i,Eo,-.269,.032,.063,.185,.184,.031),ln(i,Eo,-.269,.139,.063,.23,.034,.042),ln(i,zi,-.269,.044,.085,.096,.078,.014),ln(i,xr,-.034,-.001,.063,.279,.123,.048,.017),ps(i,Eo,[[.013,.053],[.079,.053],[.098,.13],[-.006,.13]],.061,.036);for(let[e,n,s]of[[.032,.165,.014],[-.022,.18,.023],[-.09,.191,.03]])Un(i,Co,e,n,.058,s,s,.012);for(let e of[-.27,-.091,.056])Un(i,Eo,e,-.125,.077,.065,.065,.023),Un(i,zi,e,-.125,.1,.025,.025,.008)}function h2(i){ps(i,o2,[[-.53,.223],[.54,.223],[.312,.021],[-.366,.021]],0,.29,.021),ln(i,je,0,.229,0,1.122,.042,.36,.013),ps(i,ds,[[-.418,.06],[.371,.06],[.319,.012],[-.375,.012]],0,.34);for(let t of[-.279,-.1,.079,.258])Un(i,je,t,.144,.168,.043,.043,.014),Un(i,Eo,t,.144,.18,.027,.027,.007);Ai(i,Ao,[[-.046,.242,0],[-.046,.987,0]],.018),Un(i,je,-.046,.988,0,.031),ps(i,ds,[[-.047,.983],[-.284,.93],[-.046,.879]],0,.025);for(let t of[-1,1]){let e=(n,s)=>[-.046+t*(.022+n*(1-s)*(t<0?.422:.517)),.281+(t<0?.555:.647)*s+.042*n*(1-s),.024+.131*Zn(n*Dn)*(1-s)**.8];Ro(i,t<0?ds:Co,12,6,e),Ai(i,je,[e(0,0),e(1,.99)],.011),Ai(i,zi,Array.from({length:9},(n,s)=>e(s/8,0)),.012)}}function u2(i){mr(i,Co,[[0,0],[0,.27],[.04,.452],[.077,.49],[.081,.466],[.05,0]]),mr(i,je,[[.049,.463],[.069,.485]]),mr(i,ds,[[.05,0],[.05,.174],[.079,.192],[.125,.196],[.18,.282],[.274,.34],[.421,.373],[.561,.378],[.566,.351],[.441,.347]]),mr(i,Co,[[.505,.378],[.552,.382],[.568,.376],[.568,.351],[.52,.349]]),mr(i,je,[[.476,.377],[.489,.378]]),mr(i,5251610,[[.526,.351],[.526,0]]),Ai(i,ds,[[.34,.449,0],[.48,.464,0],[.566,.395,0],[.56,.284,0],[.465,.198,0],[.274,.171,0]],.044,26),gr(i,zi,0,.338,.37,.103).rotation.x=-.18;for(let t=-1;t<=1;t++){let e=Array.from({length:12},(s,r)=>{let o=r/11;return[.124*t+.038*Zn(o*6.8+t),.628+o*(t?.269:.365),0]}),n=Ai(i,16775146,e,t?.015:.019,20);n.material.transparent=!0,n.material.opacity=.72,n.material.depthWrite=!1}}function f2(i){Ai(i,2711881,[[-.064,0,0],[0,.2,0],[-.016,.402,0],[.024,.667,0]],.025);for(let n of[-1,1]){let s=(r,o)=>[n*(r*.317)-.013,(n<0?.321:.219)+r*.152+(o-.5)*.16*Zn(Dn*r),Zn(Dn*r)*(.068-.069*Math.abs(o-.5))];Ro(i,3836769,10,4,s),Ai(i,8828001,Array.from({length:8},(r,o)=>s(o/7,.5)),.006,8)}let e=new Me;e.rotation.x=.83,e.position.set(.026,.711,0),i.add(e),Un(e,3304516,0,-.174,-.02,.155,.071,.154),Un(e,xr,0,-.024,0,.23,.161,.23),Un(e,8983854,0,.108,0,.115,.119,.115);for(let[n,s,r,o,a]of[[7,.346,.125,0,12853302],[5,.256,.194,.49,14756671],[4,.169,.224,1.23,16270918],[3,.089,.249,1.86,14292788]])for(let l=0;l<n;l++)Ro(e,a,10,6,(c,h)=>{let u=o+2*Dn*(l+(c-.5)*1.48+.26*h)/n,d=s*(.34+.53*Math.sin(1.56*h)+.125*h**5+.11*(c-.5)*h-.07*(1-Zn(Dn*c))),f=-.167+(.11+r+.099*Zn(Dn*c))*h;return[Zn(u)*d,f,ah(u)*d]});h0(i,-.019,.153,.04,.51)}function h0(i,t,e,n,s){let r=new Me;r.position.set(t,e,n),r.scale.setScalar(s),i.add(r);for(let o of[-1,1])Ai(r,je,[[0,0,0],[o*.136,.118,.02],[o*.278,.142,-.014],[o*.319,.039,-.025],[o*.236,-.035,0],[0,0,.02]],.038,20),ps(r,zi,[[0,0],[.086*o,-.219],[.117*o,-.172],[.203*o,-.196],[.069*o,.012]],.031,.033);Un(r,zi,0,0,.046,.084,.079,.077)}function c0(i){ln(i,ds,0,.331,0,.868,.66,.756,.036),ln(i,je,0,.332,0,.152,.663,.771),ln(i,je,0,.332,0,.878,.663,.141),ln(i,xr,0,.693,0,.945,.164,.821,.023),ln(i,je,0,.699,0,.165,.172,.829),ln(i,je,0,.699,0,.951,.172,.165),h0(i,0,.802,.405,1),gr(i,je,0,.333,.423,.23),gr(i,zi,0,.333,.473,.168);for(let t of[-1,1])gr(i,Co,.317*t,.482,.385,.05),gr(i,zi,.262*t,.163,.385,.032)}function xf(i){let t={book:a2,umbrella:l2,train:c2,sea:h2,coffee:u2,flower:f2,star:c0},e=new Me,n=new Me;e.name="memento-"+i,(Object.hasOwn(t,i)?t[i]:c0)(n);let s=new Li().setFromObject(n,!0),r=s.getSize(new O),o=s.getCenter(new O);return n.scale.setScalar(1/r.y),n.position.set(-o.x/r.y,-s.min.y/r.y,-o.z/r.y),e.add(n),e}function u0(i){let t={time:{value:0},sky:{value:0}},e=(r,o,a)=>{let l=new Le({transparent:!0,side:Ze,depthWrite:!1,uniforms:{...t,fade:{value:0},globe:{value:a?1:0}},vertexShader:`varying vec3 dir;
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
    }`}),c=new ke(r,72,36,0,Zt,0,a?Math.acos(-1.38/r):Math.PI),h=Se(i,c,l,0,1.38,0);return h.renderOrder=o,h.visible=!1,h},n=e(2.989,-1,!0),s=e(22,-5,!1);return(r,o,a)=>{t.sky.value=r==="aurora"?1:r==="dawn"?2:0,t.time.value=o;let l=un.smoothstep,c=l(a,.29,.68),h=(1-l(a,.29,.55))*.899;n.visible=r!=="winter"&&h>0,n.material.uniforms.fade.value=h,s.visible=c>0,s.material.uniforms.fade.value=c}}function f0(i){let t=Mn(2425),e=Ti(4096,512,(r,o,a)=>{function l(u,d,f,g){r.beginPath(),r.moveTo(0,a);for(let x=0;x<=o;x+=4){let p=x/o*Zt,m=kt(g*p)+kt(2*g*p+.7)*.39+kt(g*p*4+1.83)*.21;r.lineTo(x,u+d*m+t()*4)}r.lineTo(o,a),r.closePath(),r.fillStyle=f,r.fill()}l(272,33,"#8097bf55",11),l(305,29,"#8ba1c6aa",9);function c(u,d,f,g){r.fillStyle=g,r.beginPath(),r.moveTo(u,d-f);for(let x=0;x<=4;x++){let p=(x+1)/5;r.lineTo(u+f*p*.22,d-f*(1-p)),r.lineTo(u+f*p*.11,d-f*(1-p+.05))}for(let x=4;x>=0;x--){let p=(x+1)/5;r.lineTo(u-f*p*.11,d-f*(1-p+.05)),r.lineTo(u-f*p*.22,d-f*(1-p))}r.closePath(),r.fill()}for(let u=0;u<900;u++){let d=t()*o;c(d,365+23*kt(11*Zt*d/o),t()*71+25,"#374f7aea")}l(351,12,"#395176",11);for(let u=0;u<340;u++){let d=t()*o;c(d,401+17*kt(9*Zt*d/o),34+99*t(),"#192e50")}l(393,9,"#253856",12);for(let u=0;u<260;u++){let d=t()*o,f=391+t()*28;r.fillStyle=u%3?"#fff2c8":"#ffb55d",r.fillRect(d,f,2,1.5);let g=r.createRadialGradient(d,f,0,d,f,7);g.addColorStop(0,"#ffbf83a0"),g.addColorStop(1,"#ffba5700"),r.fillStyle=g,r.fillRect(d-7,f-7,14,14)}l(420,10,"#768ca9",10),l(441,7,"#87a6cb",9);let h=r.createLinearGradient(0,443,0,a);h.addColorStop(0,"#93b5da00"),h.addColorStop(.84,"#93b5da"),h.addColorStop(1,"#93b5da"),r.fillStyle=h,r.fillRect(0,443,o,a-443)});e.wrapS=Kr;let n=new qe({map:e,side:Ze,depthWrite:!1,transparent:!0}),s=Se(i,new yn(10,10,7.88,100,1,!0),n,0,3.67,0);return s.renderOrder=-4,s}var Ne=te(16054527),cn=te(16769719),lh=te(9978424),Po=te(16773852),Re=te(15444547,.64),li=te(1652307),ch=te(1593665),yr=te(2106414),yf=te(2257524,.5),He=te(6893866),Vi=te(12986677),vr=kn(16768905),Ha=kn(16775366);function d0(i){let t=ae(i,-.598,0,1.794);t.rotation.y=-.123;let e=ae(t,0,.084,0),n=te(1195584),s=te(9978397);for(let o of[-.244,.244])re(t,n,o,.348,0,.013,.018,.696,10),re(t,Re,o,.05,0,.027,.039,.082,12),re(t,Re,o,.344,0,.023,.022,.021,12),ne(e,Re,o,.624,0,.022),ne(e,Ne,o,.64,0,.024,.011,.024),ne(t,Ne,o,.006,0,.068,.021,.069);Ht(e,n,0,.469,0,.59,.178,.046),Ht(e,Re,0,.469,.025,.57,.158,.012),Ht(e,n,0,.571,0,.641,.035,.099),ne(e,Ne,0,.59,0,.329,.023,.072);for(let o=0;o<11;o++)ne(e,Ha,(o-5)*.056,.561,.049,.007);let r=Ti(1024,256,(o,a,l)=>{o.fillStyle="#104142",o.fillRect(0,0,a,l),o.fillStyle="#ffedc3",o.beginPath(),o.arc(136,128,99,0,Zt),o.fill(),o.save(),o.translate(136,128),o.fillStyle="#312330";for(let c=0;c<12;c++)o.rotate(Zt/12),o.fillRect(-4,-91,8,19);o.rotate(-Zt/60),o.fillRect(-4,-69,8,73),o.rotate(Zt*11/720),o.fillRect(-6,-48,12,56),o.restore(),o.fillStyle="#ffe9bb",o.textAlign="center",o.textBaseline="middle",o.font="bold 106px Georgia, serif",o.fillText("N O \xCB L",634,97),o.font="bold 48px Georgia, serif",o.fillText("P L A T F O R M   \xB7   2 5",634,190),o.fillStyle="#deb262",o.fillRect(274,37,5,182)});Se(e,new Pn(.553,.142),new qe({map:r}),0,.469,.032);for(let[o,a,l,c,h]of[[-.316,.091,.061,.432,s],[-.328,.101,.174,.117,Vi],[.281,.064,.061,-.221,yf]]){let u=ae(t,o,l,a);u.rotation.y=c,Ht(u,h,0,0,0,.181,.108,.102),Ht(u,He,0,.025,0,.187,.007,.105);for(let d of[-1,1])Ht(u,cn,.056*d,0,0,.012,.112,.106),Ht(u,Re,.056*d,.022,.055,.021,.021,.006);si(u,He,[[-.029,.052,0],[-.02,.072,0],[.02,.072,0],[.029,.052,0]],.006,8)}return qn(t,0,0,1.08,.318),$e(t)}function p0(i,t){let[e,n,s,r,o]=t==="coast"?[.332,1.187,-.027,-.177,1]:t==="library"?[1.275,.897,-.019,-.083,.91]:[1.382,.431,.862,-.38,.597],a=ae(i,e,n,s);if(a.rotation.y=r,a.scale.setScalar(o),t!=="library"){Ht(a,He,0,-.018,0,.381,.026,.131),Ht(a,Re,0,-.035,0,.362,.009,.119);for(let u of[-1,1])Ht(a,He,.107*u,-.052,-.005,.027,.097,.022).rotation.x=.82}ne(a,Ne,0,.002,.015,.203,.022,.082);let l=ae(a,.045,.022,.045);l.rotation.y=-.943;let c=te(7356984),h=te(14439970);ne(l,c,0,.084,0,.063,.066,.083).rotation.x=-.45,ne(l,cn,0,.067,.015,.058,.047,.072),ne(l,h,0,.092,.045,.056,.052,.054),ne(l,c,0,.132,.036,.054,.054,.059),ne(l,h,0,.127,.065,.044,.041,.041),re(l,Re,0,.134,.115,0,.015,.042,8).rotation.x=Zt/4;for(let u of[-1,1])ne(l,He,u*.058,.085,-.028,.017,.043,.076).rotation.x=-.305,ne(l,yr,u*.04,.144,.074,.009),ne(l,Ha,u*.044,.147,.08,.003),ne(l,c,u*.015,.089,-.104,.02,.01,.062).rotation.x=.354,re(l,He,u*.021,.021,0,.004,.003,.04,6).rotation.x=-.185,ne(l,He,u*.021,.004,.011,.006,.004,.022);return $e(a)}function ai(i,t,e,n,s,r,o){let a=r/2,l=new tn;l.moveTo(-a,0),l.lineTo(-a,o-a),l.absarc(0,o-a,a,Math.PI,0,!0),l.lineTo(a,0),l.closePath(),Se(i,new vn(l,{depth:.019,curveSegments:10,bevelEnabled:!1}),t,e,n,s)}function m0(i,t,e,n,s){let r=Bn(i,ch,t,e,n,s,s*.24,22);r.rotation.x=0;for(let o=0;o<12;o++)ne(i,o%2?Vi:Re,t+s*kt(o*Zt/12),e+s*Yt(o*Zt/12),n+s*.19,s*.11);for(let o of[-1,1])ne(i,Vi,t+o*s*.27,e-s*.87,n+s*.24,.34*s,.22*s,.1*s).rotation.z=o*.37}function d2(i){let t=Mn(442),e=[Vi,ch,Re,He,yf,li];Ht(i,lh,0,.778,0,2.19,1.55,1.012);for(let o of[-1,1]){for(let a of[!1,!0]){let l=ae(i);l.rotation.y=a?o*Zt*.25:o>0?0:Math.PI;let c=a?1.096:.512;for(let h of a?[-.232,.232]:[-.84,-.426,0,.426,.84])if(!(!a&&o>0&&Math.abs(h)<.7)){for(let u of[.182,.9])if(ai(l,cn,h,u,c,.348,.51),ai(l,He,h,u+.022,c+.012,.301,.454),ai(l,vr,h,u+.043,c+.026,.267,.407),Ht(l,He,h,u+.29,c+.048,.28,.019,.019),Ht(l,He,h,u+.258,c+.05,.012,.389,.019),Ht(l,Ne,h,u,c+.04,.357,.035,.111),!a&&o>0||a&&o<0)for(let d=0;d<2;d++){let f=u+.046+.122*d;Ht(l,He,h,f,c+.06,.275,.016,.036);for(let g=-4;g<=4;g++){if(!g||t()<.105)continue;let x=.056+.044*t(),p=h+g*.027;Ht(l,e[Math.floor(t()*e.length)],p,f+x/2,c+.064,.023,x,.024),Ht(l,Re,p,f+.027,c+.078,.022,.008,.005)}}}}for(let a of[-1.073,-.621,.621,1.073]){Ht(i,cn,a,.797,o*.502,.076,1.467,.081);for(let l=0;l<8;l++)Ht(i,Po,a,.19+l*.175,o*.517,.091,.071,.067)}}for(let[o,a,l,c,h]of[[.067,.124,2.282,1.116,cn],[.785,.083,2.246,1.098,cn],[.83,.028,2.298,1.131,Ne],[1.489,.072,2.304,1.131,cn],[1.556,.078,2.342,1.175,li],[1.594,.032,2.392,1.204,Re],[1.643,.069,2.398,1.22,Ne]])Ht(i,h,0,o,0,l,a,c);ai(i,li,0,.165,.525,.584,1.012),ai(i,vr,0,.18,.541,.537,.956);for(let o=1;o<8;o++){let a=o*Zt/16;Ht(i,He,.132*Yt(a),.868+.132*kt(a),.563,.273,.014,.018).rotation.z=a}for(let o of[-1,1]){let a=o*.128;Ht(i,He,a,.515,.564,.248,.684,.046),Ht(i,vr,a,.61,.591,.179,.394,.012);for(let l of[.544,.681])Ht(i,He,a,l,.6,.19,.019,.023);Ht(i,He,a,.606,.6,.016,.396,.023),Ht(i,Re,a,.284,.59,.18,.149,.015),Ht(i,lh,a,.284,.599,.161,.128,.013),ne(i,Re,o*.045,.387,.615,.022)}m0(i,0,.667,.621,.127);for(let o=0;o<4;o++)Ht(i,o%2?cn:Po,0,.024+o*.044,.79-o*.046,1.32-.052*o,.046,.476),Ht(i,Ne,0,.046+o*.044,1.014-o*.046,1.319-.052*o,.012,.033);for(let o of[-.492,-.33,.33,.492]){re(i,Po,o,.782,.744,.052,.069,1.102,16);for(let[l,c,h,u]of[[.213,.086,.079,cn],[.27,.073,.034,Re],[1.252,.068,.032,Re],[1.279,.081,.032,cn],[1.315,.094,.039,Po]])re(i,u,o,l,.744,c,c,h,16)}Ht(i,cn,0,1.409,.66,1.362,.169,.423),Ht(i,Re,0,1.409,.878,1.258,.141,.027);let n=Ti(1024,128,(o,a,l)=>{o.fillStyle="#133e47",o.fillRect(0,0,a,l),o.fillStyle="#ffe599",o.font="bold 92px Georgia, serif",o.textAlign="center",o.textBaseline="middle",o.fillText("L I B R A R Y",a/2,l*.54,.91*a);for(let c of[68,a-68])o.beginPath(),o.moveTo(c,36),o.lineTo(c+15,64),o.lineTo(c,92),o.lineTo(c-15,64),o.fill()}),s=Se(i,new Pn(1.227,.126),new qe({map:n}),0,1.409,.894),r=new tn([new St(-.672,0),new St(0,.367),new St(.672,0)]);Se(i,new vn(r,{depth:.432,bevelEnabled:!1}),lh,0,1.491,.465);for(let o of[-1,1]){let a=-o*.49;Ht(i,cn,o*.344,1.691,.688,.816,.06,.455).rotation.z=a,Ht(i,Ne,o*.344,1.726,.688,.825,.052,.477).rotation.z=a,Ht(i,cn,o*.076,1.628,.921,.159,.119,.034).rotation.z=o*.235;for(let l=0;l<3;l++)Ht(i,Re,o*.078,1.602+l*.028,.94,.121,.009,.014).rotation.z=o*.235}for(let[o,a,l,c]of[[li,1.71,.554,.093],[cn,1.894,.481,.31],[Re,2.052,.508,.037],[Ne,2.083,.517,.047]])re(i,o,0,a,-.037,l,l,c,48);for(let o=0;o<16;o++){let a=ae(i,0,0,-.037);a.rotation.y=o*Zt/16,ai(a,li,0,1.787,.477,.122,.217),ai(a,vr,0,1.804,.488,.085,.177),Ht(a,He,0,1.896,.51,.008,.166,.006);let l=[];for(let c=0;c<=8;c++){let h=c*Zt/32;l.push([0,2.095+.523*kt(h),.486*Yt(h)])}si(a,o%2?Re:Ne,l,.012,12)}Se(i,new ke(1,48,20,0,Zt,0,Zt/4),yf,0,2.094,-.037).scale.set(.479,.517,.479),re(i,Re,0,2.613,-.037,.115,.138,.071,20),re(i,Ha,0,2.73,-.037,.083,.086,.177,12);for(let o=0;o<8;o++)re(i,li,.087*kt(o*Zt/8),2.73,-.037+.087*Yt(o*Zt/8),.009,.009,.18,6);return re(i,Ne,0,2.86,-.037,.027,.142,.128,16),ne(i,Re,0,2.939,-.037,.048),re(i,Re,0,3.027,-.037,0,.021,.161,10),s}function g0(i){let t=ae(i),e=ae(t,.486,0,-.678);e.rotation.y=-.083;let n=d2(e);qn(t,.478,-.63,3.19,2.42);let s=[an(e,0,2.74,.073,.744,16757572,.62)];for(let a of[-.836,.836])s.push(an(e,a,1.147,.611,.533,16757324,.34));let r=[[-.127,.21,.15],[.878,.3,.155],[1.148,.427,.18],[1.414,.574,.16],[1.649,.716,.141]];for(let[a,l,c]of r){let h=re(t,te(9079190),a,.006,l,c,c,.012,7);h.scale.z=.54,h.rotation.y=-.44}for(let[a,l,c]of[[-1.808,.205,1.21],[-1.576,.382,.758],[1.898,-.268,1.212],[1.789,.142,.871]]){re(t,He,a,.086,l,.036,.049,.171,8);for(let h=0;h<6;h++){let u=.137+c*h*.125,d=c*(.224-.028*h),f=h*.738;re(t,ch,a,u,l,0,d,c*.3,10).rotation.y=f,re(t,Ne,a,u+c*.043,l,0,d*.944,c*.275,10).rotation.y=f}qn(t,a,l,.689,.493)}for(let a of[-1,1]){let l=ae(e,.776*a,0,.789);for(let[c,h,u,d,f]of[[cn,.033,.093,.125,.066],[cn,.106,.118,.063,.086],[lh,.159,.127,.113,.041],[cn,.197,.136,.128,.043]])re(l,c,0,h,0,u,d,f,16);ne(l,ch,0,.257,0,.137,.129,.14),ne(l,Ne,0,.333,0,.124,.074,.121);for(let c=0;c<9;c++)ne(l,Vi,.139*Yt(c*Zt/9),.259+.019*kt(3*c),.135*kt(c*Zt/9),.017)}$e(t);let o=t.children.find(a=>a.userData.paint==="glow").material;return{g:t,windows:[[1.28,1.139,.008],[.44,.91,-.07],[.49,1.923,-.205],[-.392,1.173,-.136]],update(a,l){o.color.setScalar(.08+.92*l),n.material.color.setScalar(.18+.82*l);for(let[c,h]of s.entries())h.material.opacity=l*(c?.29:.67)}}}function p2(i){let t=r=>.489-r*.093,e=Mn(991),n=[4280931,5991797,8293269,3161424].map(r=>te(r));for(let r=0;r<18;r++){let o=r*Zt/18,a=.504+e()*.118,l=.074+.099*e(),c=Se(i,new lo(.213,0),n[r%4],a*kt(o),.013,a*Yt(o));c.rotation.set(-.17,e()*Zt,.2),c.scale.set(1,l*5,.82),ne(i,Ne,a*kt(o),l*.89,a*Yt(o),.158,.033,.125)}for(let[r,o,a,l,c]of[[li,.126,.56,.608,.226],[Po,.254,.571,.573,.065],[Re,.307,.482,.511,.051],[li,2.454,.445,.271,.13],[Re,2.526,.452,.463,.048],[Ne,2.563,.451,.461,.039],[Vi,2.677,.292,.304,.193],[Re,2.794,.321,.324,.045],[Ha,2.987,.279,.273,.361],[li,3.184,.356,.32,.057],[Vi,3.298,.112,.37,.191],[Ne,3.348,.091,.327,.158],[Re,3.443,.068,.123,.046]])re(i,r,0,o,0,a,l,c,48);for(let r=0;r<5;r++){let o=.33+r*.415;re(i,r%2?Vi:Po,0,o+.2075,0,t(o+.415),t(o),.415,48)}for(let r=0;r<20;r++){let o=r*Zt/20;re(i,yr,.43*kt(o),2.672,.43*Yt(o),.011,.013,.208,8),!(r%2)&&re(i,yr,.28*kt(o),2.986,.28*Yt(o),.018,.018,.375,8)}for(let r of[2.627,2.772])Bn(i,yr,0,r,0,.43,.013,48);Bn(i,Ne,0,2.785,0,.43,.011,48),Bn(i,Re,0,3.024,0,.279,.009,36),ne(i,Re,0,3.495,0,.056),re(i,Re,0,3.612,0,.004,.019,.211,8);for(let r=0;r<4;r++){let o=ae(i);o.rotation.y=r*Zt/4;let a=ae(o,0,1.365,t(1.365));a.rotation.x=-.091;for(let[c,h,u]of[[yr,0,.158],[Re,.023,.133],[vr,.041,.101]])re(a,c,0,0,h,u,u,.032,32).rotation.x=Zt/4;for(let c of[0,Zt/4])Ht(a,yr,0,0,.063,.209,.017,.015).rotation.z=c;let l=ae(o,0,2.04,t(2.04));l.rotation.x=-.091,ai(l,li,0,-.126,-.009,.152,.276),ai(l,vr,0,-.102,.006,.11,.231),Ht(l,yr,0,.013,.03,.013,.22,.018),Ht(l,Ne,0,-.103,.026,.176,.032,.057)}let s=ae(i,0,.131,.459);s.rotation.x=-.089,ai(s,li,0,0,0,.449,.691),ai(s,He,0,.01,.021,.357,.641),ai(s,vr,0,.18,.032,.274,.416),Ht(s,He,0,.399,.058,.027,.431,.016),Ht(s,He,0,.454,.059,.28,.018,.018),m0(s,0,.357,.091,.103);for(let r=0;r<3;r++)Ht(i,r===2?Ne:li,0,.037+r*.048,.714-r*.075,.438,.055,.246)}function m2(i){let t=te(11569244);for(let n=0;n<13;n++){let s=-.801+n*.13;Ht(i,n%2?He:te(9524290),1.358,.064,s,.618,.087,.129),n%3===0&&ne(i,Ne,1.21,.111,s,.142,.016,.063)}for(let n of[-1,1]){let s=1.358+.253*n;for(let r=0;r<=4;r++){let o=-.83+r*.408;re(i,He,s,.188,o,.045,.048,.373,10),re(i,Re,s,.319,o,.052,.052,.027,12),ne(i,Ne,s,.38,o,.06,.027,.065),r>0&&si(i,t,[[s,.289,o],[s,.214,o-.196],[s,.289,o-.408]],.016,9)}}let e=Bn(i,Vi,1.352,.28,.823,.159,.048,36);e.rotation.x=0;for(let n=0;n<4;n++){let s=n*Zt/4;Se(i,new Wn(.159,.05,8,8,.442),Ne,1.352,.28,.823).rotation.z=s-.221}}function g2(i){let t=ae(i,.113,0,-.059),e=te(3438480),n=te(9091022),s=te(6387345),r=Mn(388);ne(t,e,1.239,.003,-.063,.784,.012,1.204),ne(t,n,1.239,.002,-.063,.819,.01,1.222);for(let o=0;o<32;o++){let a=o*Zt/32,l=1.239+.783*Yt(a),c=-.063+1.141*kt(a);o%3===1&&ne(t,s,l,.013,c,.103,.069,.12),ne(t,Ne,l,.02+(o%3===1?.041:0),c,.128,.018+.022*r(),.151)}for(let o=0;o<61;o++){let a=r()*Zt,l=Math.sqrt(r()),c=1.239+.727*Yt(a)*l,h=-.063+1.111*kt(a)*l;ne(t,o%5?n:Ne,c,.017,h,.022+r()*.058,.002,.004+.007*r())}m2(t)}function x2(i){let t=ae(i),e=Mn(5743),n=new Le({uniforms:{t:{value:0},dawn:{value:0}},vertexShader:`varying vec2 p;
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
   }`});Se(t,new os(10.14,96),n,0,-.059,0).rotation.x=-Zt/4;let s=[te(5731467),te(4676465),te(7114148)];for(let r=0;r<54;r++){let o=r*Zt/54,a=2.636+e()*.108,l=kt(o)*a,c=Yt(o)*a,h=.082+.097*e(),u=Se(t,new lo(.229,0),s[r%3],l,-.085,c);u.scale.y=h*4,u.rotation.y=o,ne(t,Ne,l,h*.71-.073,c,.186,.029,.19)}for(let r=0;r<42;r++){let o=r*2.364,a=3.42+e()*6.413,l=a*kt(o),c=a*Yt(o),h=re(t,Ne,l,-.044,c,.125,.187,.042,6);h.scale.set(.75+e()*2.1,1,.396+e()*.56),h.rotation.y=o}for(let[r,o,a]of[[-4.37,-2.8,.87],[5.25,-4.6,1.27],[4.11,1.05,.65],[-6.24,-5.73,.56]]){let l=ae(t,r,-.064,o);l.scale.setScalar(a),l.rotation.y=r>0?-.37:.39;let c=re(l,Vi,0,.105,0,.475,.347,.195,10);c.scale.z=.441,re(l,He,0,.603,0,.016,.021,1.11,9);for(let h of[-1,1]){let u=new tn([new St(.034*h,.26),new St(.446*h,.26),new St(.034*h,h>0?.894:1.112)]);Se(l,new vn(u,{depth:.019,bevelEnabled:!1}),h>0?Ne:cn)}ne(l,Ha,0,1.144,0,.038)}return $e(t),{sea:t,seaMat:n}}function x0(i){let t=ae(i),e=ae(t,.418,0,-.48);e.rotation.y=-.177,p2(e),g2(t),qn(t,.425,-.48,2.028,1.975);let n=an(t,.414,2.987,-.158,1.59,16758610,.88),s=an(t,.344,1.365,-.032,.476,16758069,.52);$e(t);let r=ae(t,.418,2.987,-.48),o=t.children.find(u=>u.userData.paint==="glow").material,a=new Le({transparent:!0,depthWrite:!1,side:_n,blending:ar,uniforms:{level:{value:1}},vertexShader:`varying vec2 at;
   void main(){at=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 at;uniform float level;
   void main(){
    float k=1.-smoothstep(.025,.056+.42*at.x,abs(at.y-.5));
    gl_FragColor=vec4(1.,.784,.35,level*k*(1.-at.x)*(1.-at.x)*.35);
   }`}),l=Se(r,new Pn(1.47,1.18),a,.846,0,0);l.rotation.z=-.046,l.renderOrder=3;let{sea:c,seaMat:h}=x2(t);return{g:t,windows:[[.337,1.365,-.044],[.364,2.07,-.136],[.39,2.991,-.25]],update(u,d,f,g){let x=u*.815;r.rotation.y=x,r.scale.x=1+f*.89,n.material.opacity=d*(.63+.35*Math.max(0,-kt(x))**9),s.material.opacity=d*.45,a.uniforms.level.value=d,o.color.setScalar(.08+.92*d),c.visible=f>.65,c.position.y=-1.3*(1-un.smoothstep(f,.65,.945)),h.uniforms.t.value=u,h.uniforms.dawn.value=g?1:0}}}var{sin:Jn,cos:Do,PI:bf,abs:u3}=Math,vf=O,fh=te(13098480),y2=te(9022666),uh=te(14937331),_f=te(6828330),Lo=te(4794674),y0=te(11105086),hh=[7374748,9412531,9672356,6848409].map(i=>te(i)),v2=[8298438,10602200,7115443,6720691].map(i=>kn(i)),_2=te(2247004),_0=kn(16767875),b2=kn(16773823);function v0(i,t,e,n,s){let r=[],o=[],a=[];for(let c=0;c<=e;c++)for(let h=0;h<=n;h++){let{x:u,y:d,z:f,color:g}=s(c,h);if(r.push(u,d,f),g&&a.push(g.r,g.g,g.b),c&&h){let x=c*(n+1)+h,p=x-n-2;o.push(p,x-1,x,p,x,x-n-1)}}let l=new me;return l.setAttribute("position",new ee(r,3)),a.length&&l.setAttribute("color",new ee(a,3)),l.setIndex(o),l.computeVertexNormals(),Se(i,l,t)}function _r(i,t,e,n,s,r,o,a,l){let c=s-e,h=r-n,u=Ht(i,t,(e+s)*.5,(n+r)*.5,o,Math.hypot(c,h)+.007,a,l);u.rotation.z=Math.atan2(h,c)}function M2(i){let t=ae(i,-4.53,0,-2.8);t.rotation.y=.356;let e=n=>.427-.199*n*n;for(let n=0;n<13;n++){let s=bf*(n+.014)/13,r=bf*(n+.986)/13,o=new tn;o.moveTo(.672*Do(s),-.02+.315*Jn(s)),o.lineTo(.672*Do(r),-.02+.315*Jn(r)),o.lineTo(.823*Do(r),-.013+.393*Jn(r)),o.lineTo(.823*Do(s),-.013+.393*Jn(s)),o.closePath();let a=n===6;Se(t,new vn(o,{depth:a?.53:.495,bevelEnabled:!1}),a?hh[1]:hh[n*3%4],0,0,a?-.265:-.2475)}for(let n of[-1,1]){for(let s=0;s<3;s++)Ht(t,hh[s],n*.851,-.04+.103*s,0,.367-.028*s,.105,.584-.037*s);Ht(t,hh[2],n*.849,.206,0,.326,.057,.545),_r(t,Lo,n*1.001,.192,n*1.205,.025,0,.067,.52),_r(t,fh,n*1.001,.224,n*1.205,.057,0,.035,.527)}for(let n=0;n<18;n++){let s=n/9-1,r=(n+1)/9-1,o=e(s),a=e(r);_r(t,Lo,s,o-.036,r,a-.036,0,.082,.528),_r(t,fh,s,o+.015,r,a+.015,0,.027,.549)}for(let n of[-1,1]){let s=.237*n;for(let r=0;r<=8;r++){let o=(r-4)*.24,a=e(o),l=r===0||r===8,c=l?.073:.047;if(Ht(t,_f,o,a+.131,s,c,.26,c),Ht(t,y0,o,a+.226,s,c+.013,.015,c+.013),r<8){let h=o+.24,u=e(h);_r(t,_f,o,a+.254,h,u+.254,s,.037,.054),_r(t,uh,o,a+.279,h,u+.279,s,.022,.062),_r(t,_f,o,a+.122,h,u+.122,s,.026,.033)}if(l&&n===1){Ht(t,Lo,o,a+.317,s,.104,.071,.097),re(t,y0,o,a+.36,s,.075,.062,.033,6),re(t,b2,o,a+.44,s,.065,.05,.136,6);for(let u of[-1,1])Ht(t,Lo,o+u*.046,a+.439,s+.033,.009,.143,.01);re(t,Lo,o,a+.53,s,.019,.099,.067,6),re(t,uh,o,a+.551,s,.006,.083,.054,6);let h=an(t,o,a+.444,s+.079,.48,16755252,.72);h.renderOrder=3}else Ht(t,uh,o,a+.281,s,c+.026,.039,c+.025);!l&&n===1&&r%2===0&&re(t,_0,o,a+.292,s,.021,.024,.051,7)}}return t}function S2(i,t,e,n){re(i,Lo,t,.065,e,.028,.046,.29,6);for(let s=0;s<4;s++){let r=.085+n*s*.183,o=n*(.213-.037*s),a=n*(.403-.018*s),l=re(i,_2,t,r+.5*a,e,0,o,a,8);l.rotation.y=s*.36;let c=re(i,fh,t,r+.592*a,e,0,o*.943,a*.957,8);c.rotation.y=l.rotation.y}}function b0(i){let t=ae(i);t.name="Winter footbridge";let e=Mn(6171),n=new ni([[-2.1,4.94],[-3.28,2.26],[-3.61,.54],[-4.02,-1.34],[-4.53,-2.8],[-5.12,-4.42],[-4.86,-5.96],[-2.46,-7.04],[.15,-7.51],[2.78,-6.89],[4.26,-5.05],[4.63,-3.28],[4.34,-1.77],[3.73,.12],[3.29,2.47],[1.89,4.97]].map(([f,g])=>new vf(f,0,g)));function s(f){let g=n.getPoint(f),x=n.getTangent(f),p=new vf(x.z,0,-x.x),m=.78+.07*Jn(22*f+.5)+.046*Jn(57*f)+.08*Jn(bf*f);return(v,w)=>{let S=v*(m+.064*Jn(45*f)+.023*Do(165*f))+.041*Jn(61*f);return new vf(g.x+p.x*S,w,g.z+p.z*S)}}let r=156,o=Array.from({length:r+1},(f,g)=>s(g/r)),a=new oe(2311265),l=new oe(6066868),c=new oe(9354708),h=new qe({vertexColors:!0});v0(t,h,r,10,(f,g)=>{let x=g*.2-1,p=o[f](x,-.065+.0017*Jn(f*2+g*.32)),m=.34+.31*(1-x*x)+.11*Jn(f*.67+g*.13)+.11*e(),v=Math.exp(-((f/r-4/15)**2)*10900);return p.color=a.clone().lerp(l,m).lerp(c,.067+.085*Jn(g*6.6+f*.36)+.037*e()),p.color.multiplyScalar(1-.53*v),p});for(let f of[-1,1]){let g=[.912,.966,1.019,1.104,1.244,1.409,1.61],x=[-.072,-.012,.05,.077,.055,.009,-.115];v0(t,fh,r,g.length-1,(p,m)=>{let v=f>0?m:g.length-1-m,w=.028*Jn(p*.52+f)+.017*Do(p*1.316-f)+.017*e(),S=g[v]+(v<2?0:w*.47);return o[p](S*f,x[v]+(v>0&&v<6?w:0))})}for(let f=0;f<156;f++){let g=.055+.89*e(),x=(e()-.5)*1.69,p=s(g)(x,-.055),m=f%9===0,v=m?re(t,y2,p.x,p.y,p.z,.081,.119,.039,6):Ht(t,v2[f%4],p.x,p.y,p.z,.045+e()*.226,.003,.009+.018*e());if(v.rotation.y=(e()-.5)*.97,m){v.scale.set(1+e()*.6,1,.5+.48*e());let w=re(t,uh,p.x,p.y+.022,p.z,.079,.085,.012,6);w.scale.copy(v.scale),w.rotation.y=v.rotation.y}}let u=M2(t),d=kn(14265715);for(let f of[-1,1])for(let g=0;g<9;g++){let x=f*(.57+e()*.14);Ht(u,g%4?d:_0,x,-.046,.295+g*.088,.017+.106*e(),.002,.012+e()*.019)}for(let[f,g,x]of[[-6,-3.49,.81],[-6.37,-3.64,1.27],[-6.22,-4.13,.47],[-5.61,-6.58,.96],[-5.1,-7.12,.61],[3.96,-7.49,.81],[4.41,-7.14,.52],[5.89,-3.89,1.15],[5.66,-3.34,.71],[5.81,-2.62,1.32],[6.19,-2.67,.88],[5.3,-1.19,.53],[4.69,.86,.72],[-4.78,.99,.71]])S2(t,f,g,x);return $e(t),t}function M0(){let i=new Me;i.name="Christmas Express";let t=(g,x=.12,p=.42)=>new hn({color:g,metalness:x,roughness:p}),e=t(8787242,.35,.3),n=t(11938608,.3),s=t(1645346,.54),r=t(790550,.32),o=t(16760656,.66,.26),a=t(16120575,0,.85),l=t(2375238,.25,.16),c=new hn({color:16773810,emissive:16759880,emissiveIntensity:2.4});function h(g,x,p,m,v){let w=new Ce(g,x);return w.position.set(p,m,v),i.add(w),w}let u=(g,x,p,m,v,w,S)=>h(new Ye(v,w,S),g,x,p,m);function d(g,x,p,m,v,w,S="y",A=v,E=16){let _=h(new yn(A,v,w,E),g,x,p,m);return S==="x"&&(_.rotation.z=-Math.PI/2),S==="z"&&(_.rotation.x=Math.PI/2),_}function f(g,x,p,m,v,w,S){h(new ke(1,10,6),g,x,p,m).scale.set(v,w,S)}u(s,-.018,.162,0,.9,.058,.248),u(e,-.018,.201,0,.92,.045,.316),u(o,-.018,.222,0,.924,.009,.32),u(r,-.484,.155,0,.032,.07,.29),u(n,.444,.173,0,.038,.062,.334),u(o,.488,.045,0,.024,.015,.33);for(let g=-4;g<=4;g++)u(e,.466,.098,g*.036,.016,.119,.016).rotation.z=.4;for(let g of[-1,1]){for(let[x,p]of[[-.318,.111],[-.06,.111],[.266,.082]]){let m=g*.166;d(r,x,p,g*.146,p,.038,"z",p,24),d(e,x,p,m,p*.82,.004,"z"),h(new Wn(p*.83,.005,5,20),o,x,p,g*.17);for(let v=0;v<6;v++)u(o,x,p,g*.17,1.65*p,.007,.005).rotation.z=v*Math.PI/6;d(s,x,p,g*.173,.023,.009,"z",.023,10),d(o,x,p,g*.179,.014,.006,"z",.014,10)}u(s,-.16,.078,g*.178,.266,.017,.008);for(let x of[-.289,-.031])d(o,x,.078,g*.18,.013,.01,"z",.013,8)}u(e,-.312,.35,0,.294,.25,.286);for(let g of[-1,1]){u(o,-.312,.307,g*.145,.294,.009,.006);for(let x of[-.375,-.25])u(o,x,.389,g*.145,.105,.125,.009),u(l,x,.389,g*.15,.089,.108,.005),u(o,x,.408,g*.154,.09,.006,.004);u(o,-.312,.266,g*.146,.079,.036,.009),u(n,-.312,.266,g*.152,.066,.024,.005)}u(o,-.312,.476,0,.344,.012,.351),u(s,-.312,.493,0,.354,.025,.36),u(a,-.312,.511,0,.358,.02,.37),f(a,-.312,.519,0,.177,.029,.183);for(let g of[-1,1])for(let x of[-.432,-.393,-.208])f(a,x,.503,g*.173,.025,x===-.432?.023:.015,.012);d(s,.115,.323,0,.115,.57,"x",.115,24);for(let g of[-.136,.009,.19,.384])d(o,g,.323,0,.119,.013,"x",.119,24);return d(r,.406,.323,0,.106,.023,"x"),d(o,.426,.323,0,.064,.025,"x"),f(c,.439,.323,0,.025,.052,.052),d(e,.096,.455,0,.052,.062),d(o,.096,.478,0,.055,.01),f(o,.096,.485,0,.05,.026,.05),d(r,.297,.456,0,.048,.069,"y",.04),d(o,.297,.482,0,.045,.012),d(r,.297,.511,0,.04,.05,"y",.073),d(s,.297,.54,0,.077,.016),d(r,.297,.549,0,.061,.002),i}function S0(){let i=new Me;i.name="Holly Street Lantern";let t=(p,m=.1,v=.45)=>new hn({color:p,metalness:m,roughness:v}),e=t(2374710,.62,.36),n=t(1320739,.52),s=t(15906380,.7,.27),r=t(16120831,0,.88),o=t(12916267,.15,.32),a=t(15805745,.12,.25),l=t(1139522),c=t(607278),h=new hn({color:16772489,emissive:16761372,emissiveIntensity:1.85,roughness:.22,flatShading:!0});function u(p,m,v=0,w=0,S=0){let A=new Ce(p,m);return A.position.set(v,w,S),i.add(A),A}function d(p,m){let v=m.map(([w,S])=>new St(w,S));return u(new Ui(v,20),p)}function f(p,m,v,w,S=w,A=16){let E=new yn(S,w,v-m,A),_=u(E,p,0,(m+v)/2,0);return _.rotation.y=Math.PI/A,_}function g(p,m,v,w,S,A,E){let _=u(new ke(1,10,7),p,m,v,w);return _.scale.set(S,A,E),_}d(e,[[0,0],[.084,0],[.084,.017],[.075,.025],[.075,.038],[.061,.047],[.052,.068],[.046,.14],[.049,.152],[.048,.162],[.032,.181],[.024,.21],[.019,.53],[.026,.56],[.033,.568],[.033,.583],[.027,.59],[.034,.61],[.066,.631],[.084,.638]]);for(let[p,m]of[[.023,.077],[.15,.05],[.192,.031],[.534,.023],[.572,.035],[.613,.041]])f(s,p,p+.007,m);for(let p=0;p<10;p++){let m=p*Math.PI/5,v=u(new Ye(.008,.078,.007),n,.05*Math.sin(m),.105,.05*Math.cos(m));v.rotation.order="YXZ",v.rotation.y=m,v.rotation.x=-.08}f(n,.633,.65,.082,.101,6),f(s,.65,.658,.102,.102,6),f(e,.658,.672,.101,.085,6),f(h,.671,.856,.081,.115,6);for(let p=0;p<6;p++){let m=(p+.5)*Math.PI/3,v=u(new Ye(.013,.19,.014),e,.099*Math.sin(m),.7635,.099*Math.cos(m));v.rotation.order="YXZ",v.rotation.y=m,v.rotation.x=Math.atan2(.034,.185)}f(e,.849,.865,.12,.129,6),f(s,.865,.873,.133,.133,6),f(n,.873,.885,.146,.146,6),f(e,.885,.956,.146,.029,6),f(r,.887,.899,.149,.151,6),f(r,.899,.96,.151,.038,6);for(let[p,m]of[[-.053,.013],[-.032,.009],[.047,.017]])g(r,p,.893,.126,m,m*1.35,.008);f(s,.956,.967,.032,.024),g(s,0,.978,0,.022,.022,.022);function x(p,m,v,w,S){let A=[[0,0],[.25,.24],[.38,.14],[.56,.27],[.64,.13],[.82,.18],[.84,.08],[1,0]],E=[];for(let[b,T]of A)E.push(b,-T,0,b,0,Math.sin(b*Math.PI)*.1,b,T,0);let _=[];for(let b=0;b<E.length/3-3;b+=3)for(let T of[b,b+1])_.push(T,T+3,T+1,T+1,T+3,T+4);let M=new me;M.setAttribute("position",new ee(E,3)),M.setIndex(_),M.computeVertexNormals();let y=u(M,S,p*.016,v,.043);y.scale.setScalar(w),y.rotation.z=p>0?m:Math.PI-m}for(let p of[-1,1]){x(p,.52,.59,.082,l),x(p,-.1,.587,.088,c),x(p,-.66,.58,.066,l);let m=u(new Ye(.023,.067,.008),o,p*.021,.549,.059);m.rotation.z=p*.46;let v=u(new Wn(.022,.008,8,20),o,p*.034,.585,.069);v.scale.set(1.32,.83,1),v.rotation.z=p*.29;for(let[w,S]of[[.059,.611],[.074,.604],[.072,.621]])g(a,p*w,S,.058,.009,.009,.009)}return g(a,0,.58,.078,.017,.016,.013),i}var Gi=16773067,dh=16760649,w0=2170152,w2=[{coat:13972793,trim:9576501,cap:15352130,brim:Gi,stitch:13447224,scarf:Gi,stripe:15293250,mitten:12067387,hair:7682337,skin:16764313,style:"bob",hat:"knit"},{coat:2189204,trim:1521756,cap:3573934,brim:1722737,stitch:Gi,scarf:dh,stripe:13133347,mitten:1655649,hair:4334890,skin:16365700,style:"short",hat:"knit"}];function T2(i,t){let e=w2[i<0?0:1],n={...e};for(let o of["coat","scarf","hair"])/^#[0-9a-f]{6}$/i.test(t?.[o])&&(n[o]=Number.parseInt(t[o].slice(1),16));["short","bob","long","bun"].includes(t?.style)&&(n.style=t.style),["knit","beret","none"].includes(t?.hat)&&(n.hat=t.hat);let s=(o,a)=>new oe(o).multiplyScalar(a).getHex(),r=(o,a)=>new oe(o).lerp(new oe(Gi),a).getHex();if(n.coat!==e.coat&&(n.trim=s(n.coat,.46),n.mitten=s(n.coat,.68),n.cap=r(n.coat,.055),n.brim=i<0?Gi:n.trim,n.stitch=i<0?n.coat:Gi),n.scarf!==e.scarf){let o=new oe(n.scarf);n.stripe=o.r+o.g+o.b>1?s(n.scarf,.5):r(n.scarf,.29)}return n.sheen=r(n.hair,.026),n}function Sf(i,t,e){let n=[],s=[],r=[],o=[];function a(d,f){let g=n.length/3,{position:x,normal:p}=f.attributes,m=new oe(d);n.push(...x.array),s.push(...p.array);for(let v=0;v<x.count;v++){let w=x.getX(v),S=x.getY(v),A=x.getZ(v),E=.97+.033*Math.sin(158*w+10*Math.sin(8*S+2*A));r.push(m.r*E,m.g*E,m.b*E)}for(let v of f.index.array)o.push(g+v)}function l(d,f,g,x,p,m,v,w=0,S=0,A=12){let E=new ke(1,A,Math.max(4,A/2));a(d,E.scale(p,m,v).rotateZ(w).rotateY(S).translate(f,g,x))}function c(d,f,g=1,x=0,p=0,m=20){let v=f.map(([w,S])=>new St(S,w));a(d,new Ui(v,m).scale(1,1,g).translate(x,0,p))}e(l,c,a);let h=new me;h.setIndex(o),h.setAttribute("position",new ee(n,3)),h.setAttribute("normal",new ee(s,3)),h.setAttribute("color",new ee(r,3));let u=new Ce(h,t);return u.name=i,u.castShadow=!0,u.receiveShadow=!0,u}function E2(i,t,e){return Sf("coat",e,(n,s,r)=>{for(let a of[-.059,.059])s(3747905,[[.07,.034],[.224,.043]],1,a,0,12),s(6896170,[[0,0],[0,.046],[.006,.05],[.016,.05]],1.51,a,.019,16),s(w0,[[.012,.049],[.029,.05],[.047,.045],[.062,.031],[.067,0]],1.54,a,.019,16),s(w0,[[.032,.045],[.094,.041],[.096,.046],[.11,.046],[.115,.042],[.115,.033]],1.1,a,-.006,12),s(t.scarf,[[.114,.039],[.124,.039],[.126,.034]],1,a,0,12);s(t.trim,[[.168,0],[.168,.121],[.175,.14],[.199,.14]],.81),s(t.coat,[[.18,.134],[.188,.143],[.204,.143],[.346,.12],[.41,.119],[.448,.099],[.467,.06],[.471,0]],.81),s(t.scarf,[[.198,.144],[.205,.144]],.81),r(t.trim,new Ye(.014,.228,.011).rotateX(-.09).translate(0,.321,.104));for(let[a,l]of[[.252,.118],[.32,.112],[.388,.106]])n(dh,0,a,l,.014,.014,.01),n(Gi,-.004,a+.004,l+.009,.004,.004,.002,0,0,8);function o(a,l,c,h,u=.03){r(a,new Ye(l,c,u).translate(0,h,0).rotateZ(.16*i).rotateY(.42*i).translate(.048*i,.456,.097))}o(t.scarf,.059,.161,-.075),o(t.stripe,.06,.011,-.135,.031),o(t.stripe,.06,.005,-.119,.031);for(let a=-2;a<=2;a++)n(t.scarf,i*(.071+a*.011),.3+a*.002,.087-a*.005,.005,.017,.01,i*.16,0,8);s(t.scarf,[[.431,.084],[.437,.121],[.452,.136],[.468,.138],[.475,.131],[.484,.142],[.504,.14],[.514,.12],[.517,0]],.91),s(t.stripe,[[.452,.137],[.46,.139]],.91)})}function A2(i,t,e){return Sf("head",e,(n,s,r)=>{n(t.hair,0,.15,-.051,.172,.17,.132,0,0,20),n(t.skin,0,.15,0,.166,.159,.15,0,0,28);for(let a of[-1,1])n(t.skin,a*.16,.131,0,.022,.033,.023),n(t.hair,a*.149,.185,.052,.025,.06,.04,a*.19),t.style==="bob"?(n(t.hair,a*.137,.101,-.039,.047,.099,.079,a*.09),n(t.hair,a*.155,.122,.045,.029,.085,.043,a*.12)):t.style==="long"&&(n(t.hair,a*.079,.021,-.116,.103,.193,.065,a*.09,a*.27,16),n(t.hair,a*.157,.051,-.046,.039,.166,.081,a*.073),n(t.hair,a*.154,.087,.048,.032,.12,.045,-a*.08),n(t.sheen,a*.153,.094,.089,.009,.073,.006,-a*.08)),n(15695987,a*.09,.103,.118,.027,.014,.005,0,a*.58),n(3284516,a*.061,.139,.139,.014,.02,.009,0,a*.35),n(16775658,a*.061-.003,.145,.147,.0042,.005,.0025,0,0,8);n(15636074,0,.115,.146,.013,.01,.011);let o=new ir(new O(-.023,.092,.138),new O(0,.073,.135),new O(.023,.092,.138));if(r(8928052,new as(o,8,.0032,5)),t.hat!=="knit"&&r(t.hair,new ke(1,28,12,0,Math.PI*2,0,1.36).scale(.18,.179,.169).translate(0,.158,-.01)),n(t.hair,.047*i,.235,.125,.093,.039,.034,i*.36,i*.28,18),n(t.hair,-.082*i,.233,.109,.073,.037,.031,-i*.62,-i*.52,18),t.style==="short")n(t.hair,-.009*i,.219,.133,.04,.021,.022,i*.7);else if(t.style==="bun"){let a=t.hat==="none",l=i*(a?.088:.166),c=a?.325:.145,h=a?-.072:-.117;n(t.hair,l,c,h,.087,.08,.085,-i*.35,0,16),n(t.sheen,l+i*.023,c+.013,h+.018,.068,.061,.063,i*.48);let u=a?[i*.102,.287,.058]:[i*.178,.143,.004];for(let d of[-1,1])n(t.scarf,u[0]+.022*d,u[1]+d*i*.01,u[2],.022,.018,.016,i*.34);n(dh,u[0],u[1],u[2]+.012,.013,.013,.012)}if(t.hat!=="none"){if(t.hat==="beret"){s(t.trim,[[.213,.153],[.221,.178],[.246,.181],[.276,.158]],.98,0,-.006,28);let a=[[0,-.05],[.156,-.049],[.192,-.038],[.207,-.016],[.205,.005],[.188,.034],[.137,.059],[.063,.074],[0,.076]];r(t.cap,new Ui(a.map(([l,c])=>new St(l,c)),32).scale(1,1,.94).rotateZ(-i*.156).translate(i*.022,.28,-.012)),n(t.trim,i*.036,.362,-.012,.014,.021,.014,-i*.26),n(dh,i*.145,.242,.139,.019,.019,.011,0,i*.62),n(Gi,i*.149,.247,.148,.006,.006,.004);return}s(t.cap,[[.252,.168],[.292,.174],[.337,.165],[.372,.142],[.407,.098],[.425,.036],[.427,0]],.98,0,-.005,24),s(t.brim,[[.219,.152],[.222,.177],[.234,.188],[.28,.188],[.295,.179],[.298,.164]],1,0,-.005,24),s(t.brim,[[.318,.17],[.326,.169]],.98,0,-.005,24);for(let a=0;a<24;a++){let l=a*Math.PI/12,c=a%2?.005:.014;r(t.stitch,new Ye(c*1.42,c*1.42,.004).rotateZ(Math.PI/4).translate(0,.257,.188).rotateY(l).translate(0,0,-.005))}n(Gi,.014*i,.455,-.01,.059,.055,.059,0,0,16);for(let a=0;a<8;a++){let l=a*Math.PI/4;n(Gi,.014*i+Math.sin(l)*.042,.454+.008*Math.cos(l*4),-.01+Math.cos(l)*.042,.021,.027,.021,0,0,8)}}})}function T0(i,t,e,n){let s=Sf(t?"reaching-arm":"outer-arm",n,(r,o)=>{o(e.coat,[[-.119,.036],[-.1,.043],[-.088,.044],[-.066,.045],[-.044,.046],[-.022,.0465],[-.011,.047],[.01,.041],[.027,.026],[.033,0]],1,0,0,16),o(e.trim,[[-.124,.036],[-.12,.046],[-.093,.046],[-.089,.042]],1,0,0,16),o(e.scarf,[[-.117,.047],[-.109,.047]],1,0,0,16),r(e.mitten,0,-.1485,0,.037,.046,.038),r(e.mitten,-.015*i,-.142,.029,.016,.026,.016,i*.24,0,8)});return s.position.set(i*.097,.432,.005),s.rotation.set(t?-.273:-.32,0,i*(t?.39:.265),"ZXY"),C2(s,t?-i:i,t),s}var Mf=new O(0,1,0),E0=new O(0,-1,0);function C2(i,t,e){let n=t<0,s=i.position.clone();s.y=n?e?.347:.372:.427,s.x=t*((e?-.089:.089)-.067*s.y),s.z+=.105*s.y;let r=e?n?.218:.203:n?.239:.222,o=new O(-t*r,n?.3:e?.404:.388,e?-.117:n?.108:.12).applyAxisAngle(Mf,t).sub(s),a=o.length(),l=new rn().setFromUnitVectors(E0,o.normalize()),c=new O(0,n?-.023:-.011,e?-.04:.061).applyAxisAngle(Mf,t).applyQuaternion(l.clone().invert());c.y=0,i.userData.pose={home:i.position.clone(),rest:i.quaternion.clone(),shoulder:s,turn:l};let h=i.geometry,{position:u,normal:d}=h.attributes,f=u.clone(),g=d.clone(),x=new O,p=new O,m=new rn,v=a-.0585;for(let w=0;w<u.count;w++){x.fromBufferAttribute(u,w);let S=-x.y,A=un.clamp(S/.09,0,1),E=4*A*(1-A)**2;p.copy(c).multiplyScalar(4*(1-A)*(1-3*A)),p.y=-v,m.setFromUnitVectors(E0,p.normalize()),x.y=-(S-A*.09),x.applyQuaternion(m).addScaledVector(c,E),x.y-=A*v,f.setXYZ(w,x.x,x.y,x.z),x.fromBufferAttribute(d,w).applyQuaternion(m),g.setXYZ(w,x.x,x.y,x.z)}h.morphAttributes.position=[f],h.morphAttributes.normal=[g],i.updateMorphTargets()}function A0(i,t){let e=i.userData.pose;i.position.lerpVectors(e.home,e.shoulder,t),i.quaternion.slerpQuaternions(e.rest,e.turn,t),i.morphTargetInfluences[0]=t}function wf(i,t){let e=T2(i,t),n=new hn({vertexColors:!0,roughness:.73}),s=new Me;s.name=i<0?"cranberry":"bluebell",s.userData.side=i;let r=A2(i,e,n);return r.position.y=.49,s.add(E2(i,e,n),r,T0(-i,!0,e,n),T0(i,!1,e,n)),Tf(s,0),s}function Tf(i,t,e="palm"){let n=i.userData.side,s=un.clamp(t,0,1),r=e==="hug"?s:0,o=i.getObjectByName("reaching-arm"),a=i.getObjectByName("head"),l=i.getObjectByName("coat");if(A0(o,r+(n>0?.74:-.16)*r*(1-r)),A0(i.getObjectByName("outer-arm"),r),l.matrixAutoUpdate=!1,l.matrix.makeShear(0,0,-n*.067*r,.105*r,0,0),l.matrixWorldNeedsUpdate=!0,a.position.set(0,.49,0),e!=="hug"){let h=e==="wait"?0:e==="heart"?1.52:.81;o.rotation.set(-.273-(e==="heart"?.16*s:0),0,-n*(.39+h*s),"ZXY"),a.rotation.set(-.018-.024*s,-n*(.05+.32*s),n*(.01+.084*s),"YXZ");return}let c=r*r*(2-r);a.position.set(-n*.052*c,.49,n*.026*c).applyAxisAngle(Mf,n),a.rotation.set(-.018+(n<0?-.192:.083)*c,-n*(.05-.2*c),n*.01+(n<0?-.005:-.28)*c,"YXZ")}var Mr=te(14413055),Ci=te(16251647),Us=te(6566187),Nn=te(15310133,.65),I0=[te(612166),te(999739),te(1271638)],P0=te(12520743,.47),ph=kn(16773550);function C0(i,t,e,n,s){let r=ae(i);r.scale.setScalar(t),re(r,Us,0,.09,0,.036,.045,.18,9);let o=e?8:5;for(let a=0;a<o;a++){let l=a/o,c=.1+.795*l,h=(e?.316:.25)*(1-l*.82),u=(1.67-l*.34)*.8/o,d=n()*Zt,f=e?17:9,g=f*4,x=w=>{let S=[],A=[];for(let _=0;_<5;_++)for(let M=0;M<=g;M++){let y=M/g*Zt+d,b=Yt(y*f+d*.357),T=.05*kt(5*y+d)+.054*b+.032*Yt(9*y),R=h*([.18,.91,1,.7,.01][_]+(_>0&&_<4?T:0))*(w?e?.866:1.018:1),D=.012*kt(y*4+d)+.008*b,z=[.02,0,.13,.38,1][_],W=c+z*u+(_<4?D:0)+(w?.014+(e?.018:0)+.005*kt(y*6):0);if(S.push(kt(y)*R,W,Yt(y)*R),_>0&&M>0){let V=_*(g+1)+M;A.push(V-g-2,V-g-1,V,V-g-2,V,V-1)}}let E=new me;E.setAttribute("position",new ee(S,3)),E.setIndex(A),E.computeVertexNormals(),Se(r,E,w?Ci:I0[a%3])};if(x(!1),x(!0),!e)continue;let p=Math.round(h*117)+5,m=w=>{let S=h*1.012;return[kt(w)*S,c+.025+.022*Yt(4*w+.6*a),Yt(w)*S]},v=[];for(let w=0;w<=60;w++)v.push(m(w*Zt/60));si(r,Nn,v,.0025,75);for(let w=0;w<p;w++){let S=w*Zt/p+a*.28,[A,E,_]=m(S);if(ne(r,ph,A,E,_,.0054+n()*.002),_>-.01){let M=an(r,A,E,_+.005,.054+n()*.026,w%4?16756535:16767372,.98);s.push(M)}if(w%3===0){let M=.012+.006*n(),y=(a+w)%4===0?Nn:P0;ne(r,y,A,E-.018,_,M,M*1.08,M),_>0&&ne(r,kn(16771793),A-M*.36,E-.014,_+M*.86,.0025)}}}return e&&(i0(r,0,1.037,0,.073),s.push(r.children.at(-1),an(r,0,1.036,.12,.36,16758070,.74))),r}function R2(i,t,e,n,s){let r=ae(i,t,0,e);r.rotation.y=t*.79,Ht(r,s,0,n*.5,0,n*1.13,n,n),Ht(r,s,0,n*.91,0,n*1.21,n*.24,n*1.085);for(let o of[-1,1]){let a=Bn(r,Nn,o*n*.117,n*1.14,0,n*.114,n*.023,12);a.rotation.x=.37,a.rotation.z=.45*o}Ht(r,Nn,0,n*.52,0,n*.16,n*1.05,n*1.105),Ht(r,Nn,0,n*.52,0,n*1.225,n*1.05,n*.16)}var br={tree:{x:0,y:0,z:1.17,yaw:0},bridge:{x:0,y:.205,z:1.47,yaw:0},lamp:{x:-.48,y:0,z:1.47,yaw:-.22}},Hi=i=>-.193*jt((Math.abs(i)-.21)/.71),L0=i=>Math.atan2(Hi(i+.002)-Hi(i-.002),.004);function I2(i){let t=ae(i),e=te(9655354),n=te(9776681),s=te(5251890),r=Mn(164),o=te(6528698,.26,.28),a=te(10736875,.1),l=-br.bridge.y;ne(t,o,0,l+.001,.067,.503,.011,.622),ne(t,a,-.021,l+.001,.1,.466,.012,.535);for(let d=0;d<20;d++){let f=(r()-.5)*.62,g=.27+r()*.27;ne(t,d%3?Mr:o,f,l+.012,g,.024+r()*.046,.002,.005+r()*.004)}for(let d of[-1,1]){for(let f=0;f<8;f++){let g=d*(.46-.04*f+.024*r()),x=.28+.052*f;ne(t,f%2?Ci:Mr,g,l+.012,x,.11,.025+.032*r(),.071)}for(let f=0;f<3;f++)Ht(t,f===1?te(6649738):te(8622757),d*.54,l+.016+.034*f,0,.19-.017*f,.033,.493-.023*f)}for(let d=-15;d<=15;d++){let f=d*.059,g=Hi(f),x=L0(f);Ht(t,d%3?e:Us,f,g-.022,0,.064,.031,.467).rotation.z=x}let c=new me,h=[],u=[];for(let d=0;d<=60;d++){let f=(d-30)*.0304,g=d*2;h.push(f,Hi(f),-.22,f,Hi(f),.22),d<60&&u.push(g,g+1,g+2,g+2,g+1,g+3)}c.setAttribute("position",new ee(h,3)),c.setIndex(u),c.computeVertexNormals(),Se(t,c,Mr);for(let d of[-1,1]){let f=d*.224,g=(x,p,m,v=0)=>{let w=Array.from({length:29},(S,A)=>{let E=(A-14)*.063;return[E,Hi(E)+p,f+d*v]});si(t,x,w,m,44)};g(n,-.049,.034),g(Nn,-.043,.006,.033),g(Ci,-.01,.016,.013);for(let x of[-1,1]){let p=d>0?.43:.23,m=(w,S,A,E=!1)=>{let _=[];for(let M=0;M<=16;M++){let y=x*ve(p,.84,M/16),b=Hi(y)+S-(E?.038*Math.abs(kt(M*Zt/16)):0);_.push([y,b,f]),E&&M%2&&ne(t,ph,y,b-.009,f+.01,.011)}si(t,w,_,A,24)},v=d>0?.113:.169;m(n,v,.016),m(Ci,v+.013,.01),m(Nn,v-.021,.004,!0);for(let w=0;w<=4;w++){let S=x*ve(p,.84,w/4),A=Hi(S),E=w%2?.009:.018;Ht(t,w%2?Us:n,S,A+v*.5,f,E*2,v+.024,E*2),!(w%2)&&(re(t,Nn,S,A+v+.018,f,.028,.026,.013,10),ne(t,Ci,S,A+v+.026,f,.029,.014,.029),w===0&&d>0&&(re(t,ph,S,A+v+.067,f,.031,.025,.078,8),re(t,Nn,S,A+v+.108,f,.038,.041,.011,8),re(t,Ci,S,A+v+.129,f,.006,.044,.034,8),ne(t,Nn,S,A+v+.148,f,.008),an(t,S,A+v+.064,f+.035,.241,16756784,.8)))}}}for(let d of[-.15,.15])Ht(t,s,d,.035,-.24,.035,.105,.056);return Ht(t,n,0,.082,-.298,.47,.043,.235),Ht(t,Nn,0,.1,-.298,.47,.009,.237),Ht(t,Ci,0,.111,-.298,.468,.014,.232),$e(t)}function R0(i){let t=ae(i),e=te(2112571,.48),n=te(10048312);for(let r of[-1,1]){let o=r*.325;si(t,e,[[o,0,-.145],[o,.093,-.216],[o,.097,-.338],[o,0,-.394]],.017,14),si(t,e,[[o,.107,-.348],[o,.135,-.202],[o,.186,-.193],[o,.2,-.305],[o,.19,-.369],[o,.319,-.413]],.011,18),ne(t,Nn,o,.316,-.413,.018),ne(t,Ci,o,.327,-.413,.016,.009,.016);for(let a=0;a<4;a++)ne(t,Nn,o,.163+a*.041,-.344-a*.013,.009);ne(t,Mr,o,.004,-.33,.126,.035,.147)}for(let r=0;r<4;r++)Ht(t,n,0,.112,-.195-.048*r,.774,.027,.045),Ht(t,r%2?n:Us,0,.163+.041*r,-.367-.013*r,.744,.037,.022).rotation.x=-.305;Ht(t,Us,0,.309,-.411,.79,.031,.049),ne(t,Ci,.004,.33,-.414,.407,.023,.043),ne(t,Ci,.269,.124,-.283,.127,.02,.106);let s=[];for(let r=0;r<=20;r++){let o=(r-10)*.036,a=.307-.048*Math.abs(kt(r*Zt/20));s.push([o,a,-.373]),r%2&&ne(t,ph,o,a-.008,-.364,.01)}return si(t,I0[0],s,.011,30),qn(t,0,-.275,1.14,.586),$e(t)}function D0(i){let t=ae(i),e=ae(t),n=ae(t),s=ae(t),r=ae(t),o=Mn(1225),a=[],l=ae(t),c=ae(t),h=re(r,Mr,0,-.08,0,2.675,2.59,.16,128);Bn(r,Ci,0,-.05,0,2.613,.073,120);for(let ht=0;ht<68;ht++){let st=o()*Zt,lt=2.46+o()*.14;ne(r,Mr,kt(st)*lt,-.011,Yt(st)*lt,.112,.021+o()*.036,.113)}let u=Sn(e,gf("tower"),-1.39,0,-.77);u.rotation.y=.27,u.scale.setScalar(1.105);let d=u.localToWorld(new O(0,1.324,.41)),f=[[-1.75,.16,.69,.35],[-1.78,-1.08,.51,.68],[-.42,-1.7,.87,-.13],[1.21,-1.24,.95,-.41],[1.75,-.32,.87,-.24],[1.51,.54,.7,-.38],[-1.29,.8,.52,.37]];for(let[ht,[st,lt,tt,bt]]of f.entries()){let Ct=Sn(l,gf(["cranberry","ginger","teal"][ht%3],ht+2),st,0,lt);Ct.rotation.y=bt,Ct.scale.setScalar(tt),qn(l,st,lt,1.8*tt,1.42*tt),a.push(an(l,st+.52*tt*kt(bt),.49*tt,lt+.52*tt*Yt(bt),.94*tt,16751152,.46))}for(let[ht,st,lt]of[[-2.13,-.34,1.22],[-2,.63,.94],[-.9,-1.3,1.85],[.61,-1.69,1.73],[1.56,-1.25,2.08],[2.03,-.82,1.23],[1.91,.34,.99],[1.78,.58,.59],[-1.74,1,.63],[1.54,1.11,.67],[2.08,-.01,1.58],[-2.04,-.81,1.14],[.91,-.19,1.2]])C0(n,lt,!1,o,a).position.set(ht,0,st),qn(n,ht,st,lt*.72,lt*.69);let g=a.length;C0(s,3.3,!0,o,a).position.set(.02,0,-.373);let p=a.length;qn(c,0,-.34,2.8,2.4);for(let ht=0;ht<13;ht++){let st=o()*Zt,lt=1+o()*.14;R2(s,lt*kt(st),-.37+Yt(st)*lt,o()*.16+.12,[P0,Nn,te(2840177),te(11608866)][ht%4])}let m=[],v,w;for(let[ht,st,lt]of[[-1.14,1.36,.84],[1.17,1.36,.84],[-1,.18,.64],[1.22,-.07,.67]]){let tt=!m.length,bt=m.length>1?l:e,Ct=Sn(tt?t:bt,S0(),ht,0,st);Ct.scale.setScalar(lt);let Bt=an(tt?t:bt,ht,.783*lt,st+.08,.74*lt,16754983,.99);a.push(Bt),m.push(Bt);let H=qn(tt?t:bt,ht,st,lt*.48,lt*.43);tt&&(v=$e(Ct),w=H)}let S=v.children.find(ht=>ht.userData.paint==="glow").material,A=R0(t);A.position.set(.032,0,1.003),A.rotation.y=-.117;let E,_=ae(t);for(let ht=0;ht<90;ht++){let st=Zt*ht/90;Ht(_,Us,2.333*kt(st),.011,2.333*Yt(st),.056,.021,.235).rotation.y=st}for(let ht of[2.26,2.4])Bn(_,Nn,0,.029,0,ht,.015,160);let M=$e(M0());Sn(t,M,0,0,0),M.scale.setScalar(.76),an(M,.475,.325,0,.5,16761419,.95);let y="tree",b=ae(t,0,0,br.tree.z),T=[-1,1].map((ht,st)=>{let lt=Sn(b,wf(ht),0,0,0);lt.scale.setScalar([.654,.697][st]);let tt=qn(b,0,0,.47,.28);return{actor:lt,shadowObj:tt,side:ht,lookKey:""}}),R=Sn(b,new fo(16750898,1,2.8,2),0,1.33,.18),D=Sn(t,new fo(16761196,2.4,4.5,2),.5,2.5,1.24),z=new Ra(13494015,8625091,.94);t.add(z);let W=Sn(t,new or(16768945,1.24),-3,6,5),V=Sn(t,new or(9751295,2.6),2,4,-3);Sn(t,new or(16758355,.77),4,1,3);for(let ht of[r,e,l,n,s,_])$e(ht);c.add(s);let Y=e.children.find(ht=>ht.userData.paint==="glow").material,G=l.children.find(ht=>ht.userData.paint==="glow").material,Z={value:1};Y.onBeforeCompile=ht=>{ht.uniforms.wake=Z,ht.vertexShader=`uniform float wake;
`+ht.vertexShader.replace("#include <color_vertex>",`#include <color_vertex>
 vColor.rgb *= .09+.91*smoothstep(0.,.28,wake-.72*clamp((position.x+2.)*.25,0.,1.));`)},G.onBeforeCompile=Y.onBeforeCompile;let F=s.children.find(ht=>ht.userData.paint==="glow").material,U=Se(t,new os(12,72),te(8496319),0,-.091,0);U.rotation.x=-Zt/4,U.material.transparent=!0,U.renderOrder=-3;let k=f0(t),Q=b0(t),ct=u0(t),ft="town",q="winter",J,yt=new Map;function wt(ht={}){let st=["library","coast","town"].includes(ht.site)?ht.site:ft;if(ft!==st){ft=st;let bt=ft==="town";l.visible=bt,n.visible=bt,c.scale.setScalar(bt?1:ft==="coast"?.578:.536),bt?c.position.set(0,0,0):c.position.set(-.727,0,.456),J&&(J.g.visible=!1),!bt&&!yt.has(ft)&&yt.set(ft,ft==="library"?g0(t):x0(t)),J=yt.get(ft),J&&(J.g.visible=!0)}["winter","aurora","dawn"].includes(ht.sky)&&(q=ht.sky);let lt=q==="dawn",tt=q==="aurora";z.color.set(lt?16770764:tt?10876134:13494015),z.groundColor.set(lt?13143722:tt?8748497:8625091),W.color.set(lt?16757882:tt?13031676:16768945),W.intensity=lt?1.61:1.24,V.color.set(lt?16750438:tt?5044925:9751295),V.intensity=lt?3.47:tt?3.1:2.6,U.material.color.set(lt?14925522:tt?8170699:8496319),k.material.color.set(lt?16763855:tt?10485728:16777215)}function Lt(){let ht=c.scale.x;return{tree:[[c.position.x+.02*ht,2.24*ht,c.position.z+.234*ht]],bench:[y==="lamp"?[-.409,.267,1.165]:[A.position.x+.052,.239,A.position.z-.272]],lamp:m.slice(0,ft==="town"?4:2).map(st=>st.position.toArray()),window:J?J.windows:[[1.187,.296,.815],[-1.27,.299,1.055],[-1.132,.523,-.432],[1.73,.438,.093]]}}let Ft=[];for(let ht=0;ht<9;ht++)Ft.push(an(t,0,0,0,.2,13295615,.28));let _t=[];function P(ht){if(ht>=0&&!_t.length){let st=$e(xf("flower"));for(let lt=-3;lt<=3;lt++){let tt=lt*.215,bt=Sn(b,st.clone(),tt,0,0);bt.rotation.z=-tt*.43,_t.push(bt)}}for(let[st,lt]of _t.entries()){let tt=jt((ht-Math.abs(st-3)*.17)/.77)*(1-jt((ht-5.5)/1.2));if(lt.visible=tt>0,lt.visible){let bt=lt.position.x;lt.position.z=y==="bridge"?.235:.62-.28*Math.abs(bt),lt.position.y=y==="bridge"?Hi(bt)+.003:.012,lt.scale.setScalar(tt*(.21+.07*(st%2))),lt.rotation.y=.35*kt(st+ht*1.85)}}}let $=ae(b,0,.355,.106),nt=Array.from({length:65},(ht,st)=>{let lt=Zt*st/64;return[.074*kt(lt)**3,.0046*(13*Yt(lt)-5*Yt(2*lt)-2*Yt(3*lt)-Yt(4*lt)),0]});si($,kn(16768405),nt,.004,94);for(let ht=0;ht<64;ht+=4)an($,...nt[ht],.038,16742469,.78);an($,0,0,0,.247,16739149,.55);let et=0,it=0,mt="heart";function vt(ht,st,lt,tt){et=ht,it=st,mt=lt;let bt=jt(ht),Ct=lt==="hug"?st:0,Bt=ve(.167,.129,Ct);$.visible=lt==="heart"&&st>.15,$.visible&&$.scale.setScalar(jt((st-.15)/.72));let H=y==="bridge",Et=tt==="bench",It=Et?.943:(H?.736:.943)*(1-jt(ht/.315));if(A.visible=y!=="lamp"&&It>.001,A.scale.setScalar(It),H&&Et){if(!E){E=ae(t,0,br.bridge.y,br.bridge.z),Ht(E,Us,0,-.025,-.25,.793,.048,.417),Ht(E,Mr,0,.002,-.25,.802,.012,.427);for(let Ut of[-.303,.303])Ht(E,Us,Ut,-.083,-.337,.054,.163,.055).rotation.x=-.46;$e(E)}A.position.set(0,.213,1.504)}else A.position.set(H?.55:.032,0,H?1.11:1.003);E&&(E.visible=H&&Et),y==="tree"?X.position.y=.127*It:H&&(X.position.y=Et?.13:.118);for(let{actor:Ut,shadowObj:Rt,side:xt}of T){Ut.visible=Rt.visible=tt!=="rail";let zt=xt*ve(.805,Bt,bt),qt=(y==="tree"?-.07:y==="lamp"?.06:0)*(1-bt),de=H?Hi(zt):0;Ut.position.set(zt,de+.007+kt(ht*31)**2*.021*(1-bt),qt),Rt.position.set(zt,de+.011,qt),Rt.rotation.set(-Zt/4,0,H?L0(zt):0,"ZXY"),Ut.rotation.y=-xt*ve(.48,ve(.16,1,Ct),bt),Tf(Ut,st,lt)}R.intensity=(y==="lamp"?.16:.28)+.34*bt}let At,Ot,Kt=new Map;function L(ht){Ot=ht;let{snowTime:st,wind:lt,arrive:tt,inset:bt,turn:Ct,hug:Bt,mode:H,clock:Et,pointer:It,dim:Ut,roses:Rt=-1,shot:xt}=ht;P(Rt),ct(q,st,bt);let zt=jt((bt-.45)/.38);U.visible=zt>0,U.material.opacity=zt,U.material.depthWrite=zt>.99,U.position.y=-.091-.89*(1-zt),Q.visible=ft!=="coast"&&bt>.62,Q.position.y=-1.68*(1-jt((bt-.62)/.31)),k.visible=ft!=="coast"&&bt>.43,k.material.opacity=jt((bt-.43)/.44);let qt=.74+.26*jt(lt*1.7)-Ut*.65,de=lt>0?.048+.952*jt((lt-.79)/.21):.67-.622*Ut;Z.value=lt>0?jt((lt-.14)/.5):1-Ut,Y.color.setScalar(.76+.24*lt),F.color.setScalar(de),G.color.copy(Y.color),J&&J.update(st,Y.color.r*jt((Z.value-.214)/.51),bt,q==="dawn"),u.userData.setLight(Z.value,Y.color.r);for(let pe=0;pe<a.length;pe++){let Je=pe>=g&&pe<p?de:qt*jt((Z.value-.72*Qe((a[pe].position.x+2)*.25))/.28);a[pe].material.opacity=Je*(.83+.15*kt(st*3+pe*3.7))}S.color.setScalar(Y.color.r*(.09+.91*jt((Z.value-.72*Qe((v.position.x+2)*.25))/.28)));for(let pe of m)It?.distanceTo(pe.position)<.6?pe.scale.setScalar(1.09):pe.scale.setScalar(.64);let fe=-.58+Ct;xt==="rail"&&!At&&(At=d0(t)),At&&(At.visible=xt==="rail"),xt==="window"&&!Kt.has(ft)&&Kt.set(ft,p0(t,ft));for(let[pe,Ue]of Kt)Ue.visible=xt==="window"&&pe===ft;M.visible=xt==="rail"||!(bt>.83&&(tt>.005||xt&&xt!=="wide")&&Yt(fe)>.48),M.position.set(2.33*kt(fe),.043,2.33*Yt(fe)),M.rotation.y=fe;for(let pe=0;pe<Ft.length;pe++){Ft[pe].visible=M.visible;let Ue=(pe/Ft.length+st*.66)%1;Ft[pe].position.copy(M.position),Ft[pe].position.x+=Yt(fe)*(.221-.35*Ue),Ft[pe].position.z+=-kt(fe)*(.221-.35*Ue),Ft[pe].position.y=.47+.6*Ue,Ft[pe].scale.setScalar(.15+.56*Ue),Ft[pe].material.opacity=.21*(1-Ue)}vt(tt,Bt,H,xt),u.userData.setTime(Et),D.intensity=.8+.66*lt}let C=new Map,X=ae(b,0,0,-.43);X.visible=!1,qn(X,0,0,.37,.17).position.y=.003;let ot;function gt(ht){ot=ht,X.visible=!!ht;for(let st of C.values())st.visible=!1;if(ht){if(!C.has(ht)){let st=Sn(X,$e(xf(ht)),0,0,0);st.scale.setScalar(.285),st.rotation.y=.16,C.set(ht,st)}C.get(ht).visible=!0}}let at,Pt;function Tt(ht,st="tree"){if(Object.hasOwn(br,st)||(st="tree"),y!==st){y=st;let{x:lt,y:tt,z:bt,yaw:Ct}=br[y],Bt=y==="lamp";b.position.set(lt,tt,bt),b.rotation.y=Ct,Bt&&!Pt&&(Pt=R0(b)),y==="bridge"&&!at&&(at=I2(b)),at&&(at.visible=y==="bridge"),Pt&&(Pt.visible=Bt),Bt?X.position.set(0,.126,-.259):y==="bridge"?X.position.set(0,.118,-.295):X.position.set(0,0,-.43);let H=Bt?1.02:.84;Bt?v.position.set(lt-.5*Yt(Ct)-.31*kt(Ct),0,bt+.5*kt(Ct)-.31*Yt(Ct)):v.position.set(-1.14,0,1.36),v.rotation.y=Ct,v.scale.setScalar(H),w.position.copy(v.position),w.position.y=.009,m[0].position.copy(v.position),m[0].position.y=.783*H,m[0].position.z+=.08,Bt?R.position.set(-.365,.94,.043):R.position.set(0,1.33,.18)}for(let[lt,tt]of T.entries()){let bt=ht?.[lt],Ct=bt?[bt.coat,bt.scarf,bt.hair,bt.style,bt.hat].join("|"):"";if(Ct===tt.lookKey)continue;let{actor:Bt,side:H}=tt,Et=wf(H,bt),It=new Set;for(let Ut of Bt.children)Ut.geometry.dispose(),It.add(Ut.material);for(let Ut of It)Ut.dispose();Bt.clear(),Bt.add(...Et.children),tt.lookKey=Ct,tt.look=bt&&{...bt}}vt(et,it,mt)}function Nt(){let ht={site:ft,sky:q},st=y,lt=ot,tt=Ot,bt=T.map(Ct=>Ct.look);return()=>{wt(ht),Tt(bt,st),gt(lt),L(tt||{snowTime:2,turn:0,wind:0,arrive:0,hug:0,mode:"heart",inset:0,clock:0,dim:0})}}return{root:t,update:L,posts:m,crew:T,dialCenter:d,memento:gt,configure:Tt,environment:wt,landmarks:Lt,saveView:Nt,get meeting(){return{...br[y]}},get site(){return ft},get place(){return y}}}function Ef(i,t,e,n){let{width:s,height:r}=i;if(!s||!r||!(n>0))return;let o=i.getContext("2d"),a=t<s*.585,l=e-.21*n,c=Math.min(r,s)/810,h=161225,u=()=>(h=Math.imul(1664525,h)+1013904223>>>0)/4294967296,d=(F,U)=>F+u()*(U-F),{PI:f,sin:g,cos:x}=Math;function p(F,U){for(let k=0;k<U.length;k++){let Q=U[k];Array.isArray(Q)?F.addColorStop(Q[0],Q[1]):F.addColorStop(k/(U.length-1),Q)}return F}function m(F,U,k=0,Q=0,ct=s,ft=r){F.fillStyle=U,F.fillRect(k,Q,ct,ft)}function v(F,U,k,Q,ct,ft,q=!1){m(F,p(F.createLinearGradient(U,k,U+(q?Q:0),k+(q?0:ct)),ft),U,k,Q,ct)}function w(F,U,k,Q,ct,ft){if(Q<=0||ct<=0)return;F.save(),F.translate(U,k),F.scale(Q,ct);let q=p(F.createRadialGradient(0,0,0,0,0,1),ft);m(F,q,-1,-1,2,2),F.restore()}function S(F,U,k,Q,ct,ft,q){F.strokeStyle=q,F.lineWidth=ft,F.beginPath(),F.moveTo(U,k),F.lineTo(Q,ct),F.stroke()}function A(F=1){let U=document.createElement("canvas");U.width=Math.max(1,Math.round(s*F)),U.height=Math.max(1,Math.round(r*F));let k=U.getContext("2d");return k.scale(U.width/s,U.height/r),k}function E(F,U){o.save(),U>.2&&(o.filter="blur("+U+"px)"),o.drawImage(F.canvas,0,0,s,r),o.restore(),F.canvas.width=F.canvas.height=1}o.save(),o.resetTransform(),o.globalCompositeOperation="source-over",o.globalAlpha=1,o.filter="none",m(o,"#061021");let _=A(Math.min(1,1040/s));v(_,0,0,s,r,["#08142c","#25466b","#42618b","#182d4a","#081123"]),w(_,t-.48*n,e-1.29*n,2*n,1.55*n,["#75adcdcf","#568cc088","#27568600"]),w(_,t+1.34*n,e-.81*n,n,n,["#9976978a","#806d8b00"]);for(let F=0;F<5;F++){let U=l*(.23+F*.14);for(let k=0;k<14;k++){let Q=s*u(),ct=U+g(4*Q/s+F)*.063*r+d(-.05,.05)*r;w(_,Q,ct,d(.17,.41)*n,d(.044,.15)*n,F%2?["#92bbdd19","#acc8df00"]:["#08142c21","#08142c00"])}}function M(F,U,k,Q){S(_,F,U,F,U-k,k*.012,Q);for(let ct=1;ct<=74;ct++){let ft=ct/74,q=k*ft**.84*d(.11,.238),J=U-k*(1-ft);for(let yt of[-1,1]){let wt=F+yt*q*d(.65,1.19);_.fillStyle=Q,_.beginPath(),_.moveTo(F,J-k*.055),_.lineTo(wt,J+q*.29),_.lineTo(F,J+k*.04),_.fill(),S(_,F,J-k*.042,wt,J+q*.25,k*d(.005,.011),"#a6d6ec22")}}}for(let F=0;F<30;F++)M(u()*s,l+.07*n,d(.26,.9)*n,"#244668");for(let F=0;F<15;F++)M(u()*s,l+.15*n,d(.5,1.33)*n,"#142c4c");for(let[F,U]of[[-.15,1.48],[-1.32,1.18],[-1.87,1.73],[1.09,1.48],[1.5,2.19],[1.87,1.63]])M(t+F*n,l+.25*n,U*n,"#0b1c33");let y=Math.min(s*.36,1.56*n),b=t+.93*n;for(let F=-6;F<=3;F++){let U=b+F*y;U<-n*.13||U>s+n*.13||(v(_,U-n*.075,0,n*.15,l,["#07102300","#071023b0","#07102300"],!0),v(_,U-n*.044,0,n*.088,l,["#547798","#132642","#09162e","#030815","#203044","#405f7a"],!0))}let T=a?l*.36:l*.45;v(_,0,T-.028*n,s,.059*n,["#547594","#122138","#081327","#152743"]),v(_,0,l-.17*n,s,.18*n,["#16233e00","#264264aa","#091125","#050816"]),E(_,Math.max(2,8*c));function R(F,U,k,Q=1,ct=!0){o.save(),o.globalCompositeOperation="screen",o.globalAlpha=Q;let ft=k*(.8+.2*g(f*F/s));w(o,F,U,k*4.7,k*4.7,ct?["#ffc364b8","#ff702535","#ff551200"]:["#a3def850","#6cb2ff16","#96cdfd00"]),w(o,F,U,ft*1.1,k*1.1,ct?["#ffe2a3e9",[.58,"#ffd46abd"],[.75,"#ffc361be"],[.89,"#ffb45175"],"#ff822300"]:["#e2f5ffe5",[.72,"#cdeaffb7"],"#a1ccff00"]),o.restore()}for(let F=0;F<120;F++)R(s*u(),l*u(),d(.8,5.8)*c,d(.12,.47),!1);for(let F=0;F<64;F++){let U=d(0,s),k=l-d(.15,.73)*n;R(U,k,d(3.5,13.2)*c,d(.26,.85),F%4!==1)}for(let F=0;F<51;F++){let U=F/50,k=U*s,Q=-.035*r+.16*r*g(f*(U*2.6-.04))+d(-.009,.009)*r;R(k,Q,d(5.5,13)*c,d(.31,.76))}for(let F=0;F<45;F++){let U=s*(1-d(.002,.119)),k=u()*l;R(U,k,d(6,19.5)*c,d(.16,.71),F%5!==0)}a?v(o,0,0,s,l*.59,["#040a19fa","#081328e6","#0a1c3600"]):(v(o,0,0,.62*s,l,["#030a18fb",[.39,"#091328f4"],[.57,"#091329e1"],[.82,"#06152a71"],"#06172e00"],!0),w(o,.22*s,.46*r,.315*s,.527*r,["#050d1ff2","#081328a9","#07122800"]));for(let F=0;F<13;F++){let U=d(-.034,a?.07:.061)*s;R(U,u()*l,d(4,21)*c,d(.055,.29))}v(o,0,0,s,l,["#05051253","#05112700","#12142900","#05102277"]);let D=r-l;v(o,0,l,s,D,["#222638","#283147","#172339","#0d1525"]),m(o,"#8db3df45",0,l,s,c*1.6),w(o,t,e,.52*s,D*1.2,["#f7b05c8a","#b963382e","#78403200"]),w(o,t-1.01*n,e-.03*n,1.12*n,D,["#588fbd50","#498ecd00"]),w(o,s-.21*n,e,.95*n,D*1.2,["#ffa753c2","#c4652c4e","#a73e1600"]),o.save(),o.beginPath(),o.rect(0,l,s,D),o.clip();for(let F=0;F<Math.min(2600,Math.round(D*5));F++){let U=u()*s,k=u(),Q=s*d(.027,.33),ct=(k+.25)*c,ft=u()<.54;o.strokeStyle=ft?"#060b18":"#ffdeaf",o.globalAlpha=ft?d(.04,.25):d(.015,.088),o.lineWidth=d(.17,.95)*ct,o.beginPath();let q=0;for(let J=0;J<=12;J++){let yt=U+Q*(J/12-.5);q+=d(-.3,.3)*ct;let wt=l+k*D+(yt-U)*.004+q+ct*(g(yt/n*5+13*k)*2+g(yt/n*13-k*91));J?o.lineTo(yt,wt):o.moveTo(yt,wt)}o.stroke()}o.restore();for(let F of[.19,.51,.934]){let U=l+D*F;S(o,0,U,s,U+s*.005,2.3*c,"#080b1570"),S(o,0,U+c,s,U+s*.005+c,.75*c,"#d8bfac35")}if(v(o,0,l,s,D,["#00081c00","#02091821","#010613ae"]),!a&&s-t>1.24*n){let ft=function(J,yt,wt,Lt){ct.beginPath(),ct.ellipse(F,J,yt,wt,0,0,f*2),ct.fillStyle=Lt,ct.fill()},F=Math.min(s-.106*n,t+1.38*n),U=e-.053*n,k=.146*n,Q=U-3.5*k;w(o,F,U,k*2.7,k*.43,["#0c0a0cf8","#130c0c00"]),w(o,F,Q-.1*k,k*4.8,k*5,["#ef833695","#be562628","#9c411500"]);let ct=A(Math.min(1,1300/s));v(ct,F-k,Q,k*2,U-Q,["#e39a58","#f7b066","#bc7546","#75382e","#92533a"],!0),v(ct,F-k,Q,k*2,U-Q,["#ffde88f9","#ffab5330","#4e231fa2","#1d141fe6"]),ft(U,1.27*k,.18*k,"#381d1c"),ft(U-k*.08,1.24*k,.108*k,"#ae6335"),ft(Q,k,.109*k,"#ffe8b0"),ft(Q,.73*k,.076*k,"#ffa448"),S(ct,F,Q,F-k*.026,Q-k*.27,2.3*c,"#563126");let q=Q-k*.13;ct.beginPath(),ct.moveTo(F,q),ct.bezierCurveTo(F-k*.45,q-.04*k,F+.01*k,q-k*.64,F+.07*k,q-.94*k),ct.bezierCurveTo(F+k*.22,q-.4*k,F+k*.33,q-k*.03,F,q),ct.fillStyle="#fff7c9",ct.fill(),E(ct,2.65*c),o.save(),o.globalCompositeOperation="screen",w(o,F,Q-.53*k,2.78*k,2.78*k,["#ffe6afee","#ff8a2d8b","#ff790000"]),w(o,F,U+.38*k,1.75*k,.94*k,["#ff983e4a","#f7892200"]),o.restore()}let z=A(Math.min(1,1600/s));function W(F,U,k,Q,ct){let ft=Math.hypot(k,Q),q=Math.atan2(Q,k);S(z,F,U,F+k,U+Q,.025*ft,"#282027");for(let J=0;J<142;J++){let yt=u(),wt=J%2?1:-1,Lt=F+yt*k,Ft=U+yt*Q,_t=q+wt*d(.06,1.1),P=ft*(1.18-yt*.61)*d(.1,.235),$=u(),nt=$>.92?ct?"#9b8358":"#548589":$>.67?"#245451":$>.26?"#103739":"#051822";S(z,Lt,Ft,Lt+x(_t)*P,Ft+g(_t)*P,d(.004,.022)*ft,nt)}}for(let F of[0,1]){let U=F?-1:1,k=F?s:0,Q=Math.min(s*.26,(F?.91:1.21)*n),ct=r-.035*D;for(let ft=0;ft<9;ft++){let q=ft/9;W(k+U*Q*(q*.75-.14),ct-.08*q*D,U*d(.19,.49)*Q,-D*d(.08,.57)*(1.1-.78*q),F)}for(let ft=0;ft<8;ft++){let q=k+U*d(.12,.45)*Q,J=ct-d(.05,.23)*D,yt=d(.024,.054)*Q;w(z,q,J,yt,yt,["#b31e2d",[.72,"#5b111f"],[.96,"#260f1c"],"#1b131700"]),w(z,q-yt*.25,J-yt*.42,yt*.3,yt*.22,["#fcae72bc","#d9824f00"])}}E(z,Math.max(.66,1.76*c)),w(o,s*.53,r*.47,s*.765,r*.881,["#02051100",[.49,"#01061506"],[.76,"#03051256"],"#010311da"]);let V=A(Math.min(1,1100/s)),Y=V.canvas.width,G=V.canvas.height,Z=V.createImageData(Y,G);for(let F=0;F<Z.data.length;F+=4){let U=u()*255;Z.data[F]=Z.data[F+1]=Z.data[F+2]=U,Z.data[F+3]=26}V.putImageData(Z,0,0),o.globalCompositeOperation="soft-light",E(V,0),o.restore()}var Af=new O(0,1,0),U0=Math.PI*2,Sr=un.clamp,Cf=(i,t,e)=>un.smoothstep(i,t,e),Wa=Math.PI/180,F0=["\u76F8\u9047\u5904","\u949F\u697C\u524D","\u5C4B\u9876\u4E4B\u4E0A"],mh={camera:"\u955C\u5934\u5408\u5F71",ar:"\u684C\u4E0A\u5C0F\u9547",tour:"\u51AC\u591C\u6F2B\u6E38",vr:"\u5934\u663E\u6F2B\u6E38"},N0={camera:"\u62D6\u52A8\u79FB\u4F4D\uFF0C\u53CC\u6307\u65CB\u8F6C\u6216\u7F29\u653E",ar:"\u7F13\u6162\u79FB\u52A8\u8BBE\u5907\uFF0C\u5BFB\u627E\u6C34\u5E73\u9762",tour:"\u62D6\u52A8\u73AF\u89C6\uFF0C\u53CC\u6307\u6216\u6EDA\u8F6E\u7F29\u653E",vr:"\u6309\u6273\u673A\u6216\u634F\u5408\u5207\u6362\u89C6\u70B9"};function P2(i){let t=document.createElement("div");t.id="winter-xr",t.dataset.mode=i,t.dataset.state="loading",t.setAttribute("role","dialog"),t.setAttribute("aria-label",mh[i]),t.setAttribute("aria-modal","true");let e=(l,c,h="")=>'<button type="button" id="xr-'+l+'" class="'+h+'">'+c+"</button>",n=e("replay","\u91CD\u653E"),s=e("reset","\u590D\u4F4D"),r=i==="camera"||i==="ar",o=F0.map((l,c)=>e("view-"+c,l)).join(""),a=r?'<div class="wx-tools"><label for="xr-scale">\u5927\u5C0F</label><input id="xr-scale" type="range" min="50" max="180" value="100" step="1" aria-label="\u516B\u97F3\u76D2\u5927\u5C0F"><output for="xr-scale">100%</output>'+e("rotate","\u65CB\u8F6C")+s+'</div><div class="wx-tools">'+n+(i==="ar"?e("place","\u653E\u7F6E\u5C0F\u9547","wx-gold"):e("photo","\u62CD\u7167\u4FDD\u5B58","wx-gold"))+"</div>":'<div class="wx-tools wx-places">'+o+"</div>"+(i==="tour"?'<div class="wx-tools">'+s+e("gyro","\u9640\u87BA\u4EEA")+e("stereo","\u53CC\u76EE\u5206\u5C4F")+"</div>":"");return t.innerHTML='<div id="xr-surface" aria-label="'+mh[i]+'"></div><div class="wx-top"><div class="wx-mark"><span aria-hidden="true">\u2727</span>'+mh[i]+"</div>"+e("exit","\u9000\u51FA")+'</div><div class="wx-dock"><p id="xr-hint" role="status">\u6B63\u5728\u51C6\u5907\u51AC\u591C\u5C0F\u9547\u2026</p>'+a+"</div>",document.body.appendChild(t),t}function L2(){let i=new Ce(new Pn(7.6,7.6),new Le({transparent:!0,depthWrite:!1,vertexShader:"varying vec2 tex; void main(){tex=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 tex; void main(){float r=length(tex-.5);gl_FragColor=vec4(.013,.029,.068,.52*(1.-smoothstep(.31,.5,r)));}"}));return i.rotation.x=-Math.PI/2,i.position.y=-.968,i.renderOrder=-4,i}function D2(){let i=new Me,t=new qe({color:16767628,transparent:!0,opacity:.94,side:_n,depthWrite:!1});for(let[e,n]of[[.116,.119],[.127,.128],[0,.004]]){let s=new Ce(new Aa(e,n,72),t);s.rotation.x=-Math.PI/2,i.add(s)}return i.visible=!1,i}function U2(){return new Ce(new ke(32,48,24),new Le({side:Ze,depthWrite:!1,vertexShader:"varying vec3 p; void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`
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
      }`}))}function N2(i){let t=new Set;i.traverse(e=>{e.geometry?.dispose(),e.material&&t.add(e.material)});for(let e of t)e.dispose()}function F2(i,t,e,n){let s=document.createElement("canvas"),o=Sr(Math.max(i.videoWidth,i.videoHeight),1024,2048)/Math.max(e,n);s.width=Math.round(e*o),s.height=Math.round(n*o);let a=s.getContext("2d",{alpha:!1}),l=Math.max(s.width/i.videoWidth,s.height/i.videoHeight),c=i.videoWidth*l,h=i.videoHeight*l;return a.drawImage(i,(s.width-c)/2,(s.height-h)/2,c,h),a.drawImage(t,0,0,s.width,s.height),new Promise((u,d)=>{s.toBlob(f=>{if(!f){d(Error("\u56FE\u7247\u751F\u6210\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5"));return}u(f)},"image/png")})}function O0({scene:i,renderer:t,town:e,globe:n,snow:s,silk:r,world:o,onExit:a}){let l=null;async function c(h,u="hug"){if(l)return;if(!Object.hasOwn(mh,h)){a("\u6682\u65F6\u65E0\u6CD5\u5F00\u542F\u8FD9\u4E2A\u6A21\u5F0F\u3002");return}let d=h==="ar",f=h==="vr",g=h==="camera",x=d||f,p=g||d,m=l={},v=P2(h),w=v.querySelector("#xr-surface"),S=N=>v.querySelector("#xr-"+N),A=S("hint"),E=document.activeElement,_=o.parentNode,M=o.nextSibling,y={viewport:t.getViewport(new be),scissor:t.getScissor(new be),scissorTest:t.getScissorTest(),alpha:t.getClearAlpha(),color:t.getClearColor(new oe),dpr:t.getPixelRatio(),size:t.getSize(new St),autoClear:t.autoClear,xr:t.xr.enabled,worldStyle:o.getAttribute("style"),sceneParent:i.parent,silk:r.visible,snowTime:s.time.value},b=new AbortController,T=(N,rt,Mt,Vt={})=>N.addEventListener(rt,Mt,{...Vt,signal:b.signal}),R=(N,rt)=>{S(N)&&T(S(N),"click",rt)},D=()=>l===m&&!z,z=!1,W=!1,V=!1,Y,G=null,Z=null,F=null,U=null,k=0,Q=0,ct=!1,ft=0,q=0,J=1,yt=1,wt=!1,Lt=new rs,Ft=new Me,_t=new Me,P=new Ge(62,1,.018,120),$=new Pa;$.aspect=.5,$.eyeSep=.029;let nt=new O(100,100,100),et=[],it=(N,rt)=>(N.add(rt),et.push(rt),rt);Lt.add(Ft,_t),_t.add(P),Ft.add(i);let mt=d?it(Lt,D2()):null;p?it(Ft,L2()):it(Ft,U2());let vt=[],At=[],Ot=[];i.traverse(N=>{N.isPointLight&&vt.push([N,N.intensity,N.distance]),N.isDirectionalLight&&!N.target.parent&&At.push(N.target),N.isHemisphereLight&&Ot.push([N,N.position.clone()])});for(let N of At)Ft.add(N);function Kt(N){for(let[rt,,Mt]of vt)rt.distance=Mt*N,rt.intensity*=Math.pow(N,rt.decay);if(d)for(let[rt,Mt]of Ot)rt.parent.worldToLocal(rt.position.copy(Mt))}function L(){for(let[N,rt,Mt]of vt)N.intensity=rt,N.distance=Mt;for(let[N,rt]of Ot)N.position.copy(rt)}let C=new Map,X=0,ot=!1,gt=!1,at=null,Pt=!1,Tt=1,Nt=0,ht=.5,st=.466,lt=0,tt=0,bt=65,Ct=0,Bt=!1,H=!0,Et=0,It=new O,Ut=new O,Rt=new O,xt=new rn,zt=new rn,qt=new rn,de=new rn,fe=new O(0,0,1),pe=new rn().setFromAxisAngle(new O(1,0,0),-Math.PI/2),Ue=new Gn(0,0,0,"YXZ");function Je(N){A.textContent!==N&&(A.textContent=N)}let En="";function dn(N,rt=!1){clearTimeout(Q),Je(N),N&&!rt&&(Q=setTimeout(()=>Je(""),2800))}function Gs(){let N=wt?d?Bt?"\u62D6\u52A8\u65CB\u8F6C\uFF0C\u53CC\u6307\u7F29\u653E":mt.visible?"\u8F7B\u70B9\u5706\u73AF\u653E\u7F6E\u5C0F\u9547":N0.ar:ot?"":gt?"\u8F6C\u52A8\u8BBE\u5907\u73AF\u89C6\uFF0C\u70B9\u590D\u4F4D\u6821\u51C6":N0[h]:"\u6B63\u5728\u51C6\u5907\u2026";N!==En&&(En=N,dn(N,!wt||d&&!Bt))}function Fe(){if(v.dataset.state=wt?d?Bt?"placed":"searching":"ready":"loading",v.dataset.view=String(X),v.dataset.stereo=String(ot),p){S("scale").value=String(Math.round(Tt*100)),v.querySelector("output").value=Math.round(Tt*100)+"%";let N=!wt||d&&!Bt;for(let rt of["replay","reset","scale","rotate"])S(rt).disabled=N;d?(S("place").disabled=!wt||!Bt&&!mt.visible,S("place").textContent=Bt?"\u91CD\u65B0\u653E\u7F6E":"\u653E\u7F6E\u5C0F\u9547"):S("photo").disabled=!wt||ct}else F0.forEach((N,rt)=>S("view-"+rt).setAttribute("aria-pressed",String(rt===X))),f||(S("stereo").setAttribute("aria-pressed",String(ot)),S("stereo").textContent=ot?"\u9000\u51FA\u5206\u5C4F":"\u53CC\u76EE\u5206\u5C4F",S("gyro").setAttribute("aria-pressed",String(gt)),S("gyro").textContent=gt?"\u5173\u95ED\u9640\u87BA\u4EEA":"\u9640\u87BA\u4EEA");Gs(),v.dataset.pose=(p?[ht,st,Nt,Tt]:[lt,tt,bt]).map(N=>N.toFixed(4)).join(",")}function Zi(){if(!V){V=!0,z=!0,t.setAnimationLoop(null),clearTimeout(Q),clearTimeout(k),b.abort();try{Z?.cancel?.()}catch{}U?.getTracks().forEach(N=>N.stop()),F&&(F.pause(),F.srcObject=null);for(let N of et)N2(N);L();for(let N of At)Ft.remove(N);Ft.remove(i),y.sceneParent?.add(i),r.visible=y.silk,s.time.value=y.snowTime,t.xr.enabled=y.xr,x&&!t.xr.isPresenting&&t.xr.setReferenceSpaceType("local-floor"),t.autoClear=y.autoClear,t.setClearColor(y.color,y.alpha),t.setPixelRatio(y.dpr),t.setSize(y.size.x,y.size.y,!1),t.setViewport(y.viewport),t.setScissor(y.scissor),t.setScissorTest(y.scissorTest),y.worldStyle==null?o.removeAttribute("style"):o.setAttribute("style",y.worldStyle),_.insertBefore(o,M?.parentNode===_?M:null),v.remove(),l=null,E?.focus?.({preventScroll:!0}),a(Y)}}async function pn(N){if(!z){if(z=!0,Y=N,G&&!W)try{await G.end()}catch{}Zi()}}m.stop=()=>pn();function fi(N){if(!D())return;let rt=N?.name;return pn(rt==="NotAllowedError"||rt==="SecurityError"?g?"\u76F8\u673A\u6743\u9650\u672A\u5F00\u542F\uFF0C\u53EF\u4EE5\u7EE7\u7EED\u6F2B\u6E38\u5C0F\u9547\u3002":"\u8BBE\u5907\u6CA1\u6709\u5141\u8BB8\u6C89\u6D78\u6A21\u5F0F\u3002":g&&rt==="NotFoundError"?"\u6CA1\u6709\u627E\u5230\u76F8\u673A\uFF0C\u4ECD\u53EF\u4F7F\u7528\u51AC\u591C\u6F2B\u6E38\u3002":g?"\u76F8\u673A\u6682\u65F6\u4E0D\u53EF\u7528\uFF0C\u8BF7\u68C0\u67E5\u6743\u9650\u6216\u76F8\u673A\u5360\u7528\u60C5\u51B5\u3002":x?"\u65E0\u6CD5\u542F\u52A8\u5934\u663E\u6216\u7A7A\u95F4\u8FFD\u8E2A\uFF0C\u8BF7\u8BD5\u8BD5\u5C4F\u5E55\u6A21\u5F0F\u3002":"\u6F2B\u6E38\u6682\u65F6\u4E0D\u53EF\u7528\uFF0C\u8BF7\u91CD\u8BD5\u3002")}function Ji(){x||!D()||(J=Math.max(1,v.clientWidth),yt=Math.max(1,v.clientHeight),t.setPixelRatio(Math.min(devicePixelRatio||1,2,Math.sqrt(23e5/(J*yt)))),t.setSize(J,yt,!1),t.setViewport(0,0,J,yt),t.setScissorTest(!1),C.clear(),gt&&(at=null))}function Ri(N){X=N,H=!0,at=null;let rt=e.meeting||{x:0,y:0,z:1.17,yaw:0},Mt=rt.yaw||0,Vt=[[[rt.x+1.33*Math.sin(Mt),rt.y+.65,rt.z+1.33*Math.cos(Mt)],[rt.x,rt.y+.35,rt.z],1.36,63],[[-.86,1.18,1.44],e.dialCenter.toArray(),1.84,66],[[2.15,2.6,4.55],[-.37,1.15,0],5.4,64]][X];P.position.fromArray(Vt[0]);let $t=new O().fromArray(Vt[1]).sub(P.position);Ct=lt=Math.atan2(-$t.x,-$t.z),tt=Math.atan2($t.y,Math.hypot($t.x,$t.z)),bt=Vt[3],P.focus=Vt[2],di.copy(P.position),Fe()}let di=new O;function pi(){if(!p){Ri(X);return}ht=.5,st=.466,Nt=0,Tt=1,Fe()}function Lr(N){let rt=N.transform.position,Mt=N.transform.orientation,Vt=new O(0,0,-1).applyQuaternion(Mt);_t.rotation.y=Ct-Math.atan2(-Vt.x,-Vt.z),It.set(rt.x,rt.y,rt.z).applyQuaternion(_t.quaternion),_t.position.copy(di).multiplyScalar(2.35).sub(It),_t.updateMatrixWorld(!0),H=!1}function ys(){if(!wt||!mt.visible)return;Rt.copy(mt.position),Ut.set(0,1,0).applyQuaternion(mt.quaternion);let N=It.clone().sub(Rt);xt.copy(mt.quaternion).multiply(zt.setFromAxisAngle(Af,Math.atan2(N.x,N.z))),Bt=!0,mt.visible=!1,Ft.visible=!0,q=0,Nt=0,Fe()}function vs(){Bt=!1,Ft.visible=!1,mt.visible=!1,C.clear(),Fe()}function mi(N){if(!Z||Bt)return;let rt=mt.visible;mt.visible=!1;let Mt=t.xr.getReferenceSpace(),Vt=N.getViewerPose(Mt);if(Vt){let $t=Vt.transform.position;It.set($t.x,$t.y,$t.z);for(let se of N.getHitTestResults(Z)){let le=se.getPose(Mt);if(!le)continue;let ce=new Te().fromArray(le.transform.matrix);if(Ut.setFromMatrixColumn(ce,1).normalize(),!(Ut.y<.87)){mt.position.setFromMatrixPosition(ce),mt.quaternion.setFromUnitVectors(Af,Ut),mt.visible=!0;break}}}rt!==mt.visible&&Fe()}function I(N,rt){if(!(!D()||!wt||x&&!rt))try{let Mt=ft?Math.min(.09,Math.max(0,(N-ft)/1e3)):0;if(ft=N,d&&mi(rt),f&&H){let Qt=rt.getViewerPose(t.xr.getReferenceSpace());if(!Qt)return;Lr(Qt)}(!d||Bt)&&(q+=Mt);let Vt=y.snowTime+q,$t=d?.043*Tt:f?2.35:1;if(Ft.scale.setScalar($t),d&&Bt&&(Ft.position.copy(Rt).addScaledVector(Ut,.969*$t),Ft.quaternion.copy(xt).multiply(zt.setFromAxisAngle(Af,Nt))),g){let Qt=Math.min(J*.355,yt*.288)*Tt,Ae=12,An=.178,Ve=Qt*Math.sqrt(Ae*Ae-9)/3;P.fov=2*Math.atan(yt/(2*Ve))/Wa,P.setViewOffset(J,yt,J*(.5-ht),yt*(.5-st),J,yt),P.position.set(0,1.38+Ae*Math.sin(An),Ae*Math.cos(An)),P.lookAt(0,1.38,0),Ft.rotation.y=Nt}else x||(P.aspect=J/yt,P.fov=bt,P.rotation.set(tt,lt,0,"YXZ"),P.updateProjectionMatrix());L();let se=p?Cf(q,0,1.8):1,le=p?Cf(q,1.55,4.8):1,ce=p?Cf(q,4.65,5.9):1;e.update({snowTime:Vt,wind:se,arrive:le,hug:u==="wait"?0:ce,mode:u,inset:p?0:1,clock:se,dim:p?1-se:0,turn:q*.33,pointer:nt,roses:p?q-5:-1}),Kt($t),n.drive(se*U0),s.time.value=Vt,s.level.value=p?.95:.76,s.wind.value=0,s.finger.value.copy(nt);let Jt=x?t.xr.getCamera().cameras[0]:P,he=Jt?.viewport?.w||o.height;if(s.pixels.value=$t*he*Math.abs(Jt?.projectionMatrix.elements[5]||1)*.5,ot){P.updateMatrixWorld(),$.update(P);let Qt=Math.floor(J/2);t.setScissorTest(!0);for(let[Ae,An,Ve]of[[$.cameraL,0,Qt],[$.cameraR,Qt,J-Qt]])t.setScissor(An,0,Ve,yt),t.setViewport(An,0,Ve,yt),t.render(Lt,Ae);t.setScissorTest(!1),t.setViewport(0,0,J,yt)}else t.render(Lt,P)}catch(Mt){fi(Mt)}}function K(N){if(!gt||N.alpha==null||N.beta==null||N.gamma==null)return;clearTimeout(k);let rt=(screen.orientation?.angle??window.orientation??0)*Wa;qt.setFromEuler(Ue.set(N.beta*Wa,N.alpha*Wa,-N.gamma*Wa,"YXZ")),qt.multiply(pe).multiply(zt.setFromAxisAngle(fe,-rt)),at||(de.setFromEuler(Ue.set(tt,lt,0,"YXZ")),at=de.clone().multiply(qt.clone().invert())),Ue.setFromQuaternion(qt.premultiply(at),"YXZ"),lt=Ue.y,tt=Sr(Ue.x,-1.48,1.48),Fe()}function pt(){clearTimeout(k),window.removeEventListener("deviceorientation",K),gt=!1,at=null,Fe()}async function dt(){if(Pt)return;if(gt){pt();return}let N=window.DeviceOrientationEvent;if(!N){dn("\u6B64\u8BBE\u5907\u4E0D\u652F\u6301\u9640\u87BA\u4EEA\uFF0C\u53EF\u62D6\u52A8\u753B\u9762\u73AF\u89C6\u3002");return}Pt=!0;try{if(typeof N.requestPermission=="function"&&await N.requestPermission()!=="granted")throw Error();if(!D())return;at=null,gt=!0,Fe(),T(window,"deviceorientation",K),k=setTimeout(()=>{!gt||at||(pt(),dn("\u6682\u672A\u83B7\u53D6\u65B9\u5411\u6570\u636E\uFF0C\u53EF\u4EE5\u62D6\u52A8\u73AF\u89C6\u3002"))},3100)}catch{D()&&dn("\u672A\u83B7\u5F97\u65B9\u5411\u6743\u9650\uFF0C\u53EF\u4EE5\u62D6\u52A8\u73AF\u89C6\u3002")}finally{Pt=!1}}function j(N){p?Tt=Sr(Tt*N,.5,1.8):bt=Sr(bt/N,38,90)}function Dt(){T(w,"pointerdown",N=>{!wt||N.button!==0||C.size>=2||(w.setPointerCapture(N.pointerId),C.set(N.pointerId,{x:N.clientX,y:N.clientY,place:d&&!Bt}))}),T(w,"pointermove",N=>{let rt=C.get(N.pointerId);if(!rt||rt.place)return;let Mt=N.clientX-rt.x,Vt=N.clientY-rt.y,$t=[...C.values()].find(se=>se!==rt);if($t){let se=rt.x-$t.x,le=rt.y-$t.y,ce=N.clientX-$t.x,Jt=N.clientY-$t.y,he=Math.hypot(se,le),Qt=Math.hypot(ce,Jt);he>8&&Qt>8&&(j(Qt/he),p&&(Nt+=Math.atan2(se*Jt-le*ce,se*ce+le*Jt)))}else g?(ht=Sr(ht+Mt/J,.06,.94),st=Sr(st+Vt/yt,.06,.94)):d?Nt+=Mt/innerWidth*U0:(lt+=Mt*2.28/Math.min(J,yt),tt=Sr(tt+Vt*2.28/Math.min(J,yt),-1.48,1.48),gt&&(at=null));rt.x=N.clientX,rt.y=N.clientY,Fe()}),T(w,"pointerup",N=>{let rt=C.get(N.pointerId);C.delete(N.pointerId),rt?.place&&Math.hypot(rt.x-N.clientX,rt.y-N.clientY)<16&&ys()});for(let N of["pointercancel","lostpointercapture"])T(w,N,rt=>C.delete(rt.pointerId));T(w,"wheel",N=>{!wt||d&&!Bt||(N.preventDefault(),j(Math.exp(-N.deltaY*.00125)),Fe())},{passive:!1})}async function Wt(){if(!(!D()||!wt||ct||F.readyState<2)){ct=!0,Fe();try{I(performance.now());let N=await F2(F,o,J,yt);if(!D())return;let rt=URL.createObjectURL(N),Mt=document.createElement("a");Mt.download="\u7B2C61\u79D2-\u5C0F\u9547\u5408\u5F71.png",Mt.href=rt,Mt.click(),setTimeout(()=>URL.revokeObjectURL(rt),3e4)}catch{D()&&dn("\u672A\u80FD\u751F\u6210\u7167\u7247\uFF0C\u8BF7\u518D\u8BD5\u4E00\u6B21\u3002")}finally{ct=!1,D()&&Fe()}}}async function B(){if(!navigator.mediaDevices?.getUserMedia){await pn("\u6B64\u6D4F\u89C8\u5668\u4E0D\u5141\u8BB8\u8BBF\u95EE\u76F8\u673A\uFF0C\u8BF7\u5728\u5B89\u5168\u8FDE\u63A5\u6216\u672C\u673A\u5730\u5740\u6253\u5F00\u3002");return}let N=await navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:"environment"},width:{ideal:1920},height:{ideal:1080}},audio:!1});if(!D()){N.getTracks().forEach(rt=>rt.stop());return}U=N;for(let rt of U.getVideoTracks())T(rt,"ended",()=>pn("\u76F8\u673A\u5DF2\u65AD\u5F00\u3002"));F=document.createElement("video"),F.muted=!0,F.playsInline=!0,F.srcObject=U,v.prepend(F),await F.play()}async function ut(){let N=d?{requiredFeatures:["hit-test"],optionalFeatures:["dom-overlay"],domOverlay:{root:v}}:{optionalFeatures:["local-floor"]},rt=await navigator.xr.requestSession(d?"immersive-ar":"immersive-vr",N);if(!D()){await rt.end();return}if(G=rt,T(G,"end",()=>{W=!0,z=!0,queueMicrotask(Zi)}),T(v,"beforexrselect",Mt=>Mt.preventDefault()),T(G,"selectstart",()=>{Et=performance.now()}),T(G,"select",()=>{!D()||!wt||(f?Ri((X+1)%3):Bt?Et&&performance.now()-Et>750?vs():(Nt+=Math.PI/6,Fe()):ys())}),T(G,"squeeze",()=>{!D()||!wt||(f?Ri((X+2)%3):Bt&&(Tt=Tt>=1.6?.6:Tt+.2,Fe()))}),t.xr.enabled=!0,t.xr.setReferenceSpaceType("local"),d){let Mt=await G.requestReferenceSpace("viewer");if(!D())return;let Vt=await G.requestHitTestSource({space:Mt});if(!D()){Vt?.cancel();return}if(!Vt)throw Error("No hit testing");Z=Vt}t.setAnimationLoop(I),await t.xr.setSession(G)}try{if(v.prepend(o),o.style.cssText="filter:none;opacity:1",r.visible=!1,n.fade(p?1:0),Ft.visible=!d,t.autoClear=!0,t.setClearColor(464426,p?0:1),t.setScissorTest(!1),T(window,"pagehide",()=>pn()),g&&T(document,"visibilitychange",()=>{document.hidden&&pn()}),T(window,"keydown",N=>{if(N.key==="Escape"){N.preventDefault(),pn();return}if(N.key==="Tab"){let rt=[...v.querySelectorAll("button:not(:disabled),input:not(:disabled)")].filter(Mt=>Mt.getClientRects().length);N.shiftKey&&document.activeElement===rt[0]?(N.preventDefault(),rt.at(-1)?.focus()):!N.shiftKey&&document.activeElement===rt.at(-1)&&(N.preventDefault(),rt[0]?.focus())}}),R("exit",()=>pn()),R("reset",pi),R("rotate",()=>{Nt+=Math.PI/6,Fe()}),R("place",()=>Bt?vs():ys()),R("replay",()=>{q=0}),R("photo",Wt),R("stereo",()=>{ot=!ot,Fe()}),R("gyro",dt),p)T(S("scale"),"input",N=>{Tt=Number(N.target.value)/100,Fe()});else{for(let N=0;N<3;N++)R("view-"+N,()=>Ri(N));Ri(0)}if(f||Dt(),x||T(window,"resize",Ji),S("exit").focus({preventScroll:!0}),Fe(),x?await ut():(Ji(),g&&await B()),!D())return;wt=!0,Fe(),x||(Ji(),I(performance.now()),D()&&t.setAnimationLoop(I))}catch(N){await fi(N)}}return{start:c,stop:()=>l?.stop()}}function gh(i,t,e,n,s){let r=e.shot,o=1-(1-Qe((e.shotTime||0)/4.6))**2,a=Math.max(-1,Math.min(1,(e.orbit||0)+.044*(e.look?.x||0))),l=.024*(e.look?.y||0),{x:c,y:h,z:u,yaw:d}=t.meeting,f={shot:r};function g(x,p,m,v,w,S,A,E,_=.384){let y=Math.max(A,E*s/n)*(1.084-.084*o)/(2*Math.tan(S*Math.PI/360)),b=w+l,T=y*Yt(b);i.fov=S,i.setViewOffset(n,s,0,s*(.5-_),n,s),i.position.set(x+T*kt(v),p+y*kt(b),m+T*Yt(v)),i.lookAt(x,p,m),i.updateMatrixWorld()}switch(r){case"wide":g(0,1.48,0,-.127+.096*o+.73*a,.064,53,6.16,3.686,.421);break;case"rail":{let x=ve(-.319,.007,o);f.turn=.58+x,g(2.33*kt(x)+.024*Yt(x),.263,2.33*Yt(x)-.024*kt(x),x+.294+.208*o+.288*a,.194,37,1.214,1.164,.413);break}case"pair":f.arrive=.649+.044*o,g(c,h+.356,u,d-.123+.165*o+.37*a,.115,39,1.404,1.163,.381);break;case"lamp":{let x=t.posts[0].position,p=t.place==="lamp";g(x.x+(p?-.176:.157),x.y-(p?.249:.152),x.z-.086,-.124+.21*o+.251*a,.051,37,p?1.57:1.424,p?1.177:1.016,.371);break}case"tree":{let[x,p,m]=t.landmarks().tree[0],v=p/2.24;g(x,2.026*v,m,-.153+.119*o+.447*a,-.065,43,4.491*v,2.448*v,.467);break}case"bench":f.arrive=.456,g(c,h+.285,u-(t.place==="tree"?.424:.274),d-.071+.089*o+.173*a,.197,37,1.482,1.794,.365);break;case"window":t.site==="library"?g(1.239,1.13,-.013,.275-.133*o+.218*a,-.057,37,1.024,.704,.419):t.site==="coast"?g(.335,1.367,-.029,-.371+.169*o+.319*a,-.085,39,1.231,.806,.401):g(1.382,.508,.852,-.035+.051*o+.096*a,.083,36,.696,.435,.424);break;default:return null}return f}function O2(i){let e=Mn(924),n=[],s=[];for(let c=0;c<2480;c++){let h=e()*Zt,u=2.55*Math.sqrt(e());n.push(kt(h)*u,e(),Yt(h)*u),s.push(.32+e()*.8,e()*10,e()**3)}let r=new me;r.setAttribute("position",new ee(n,3)),r.setAttribute("jitter",new ee(s,3));let o={time:{value:0},pixels:{value:1},wind:{value:0},level:{value:1},finger:{value:new O(100,100,0)}},a=new Le({transparent:!0,depthWrite:!1,uniforms:o,vertexShader:`attribute vec3 jitter;uniform float time,pixels,wind,level;uniform vec3 finger;varying float alpha;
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
 }`,fragmentShader:"varying float alpha;void main(){float r=length(gl_PointCoord-vec2(.5));gl_FragColor=vec4(.94,.98,1.,alpha*(1.-smoothstep(.13,.5,r)));}"}),l=new nr(r,a);return l.frustumCulled=!1,l.renderOrder=6,i.add(l),r.setDrawRange(0,1190),{uniforms:o,quantity(c){r.setDrawRange(0,c)},get count(){return r.drawRange.count}}}function k0(i,t){let e=new rs,n=new Ge(34,1,.15,80),s=new Mo({canvas:i,alpha:!0,antialias:!0,powerPreference:"high-performance",preserveDrawingBuffer:!0}),r=D0(e),o=o0(e),a=O2(e),l=a.uniforms,c=n0();e.add(c),c.position.set(0,1.38,0);let h=document.getElementById("cast"),u,d,f,g,x,p,m,v,w,S,A=.152,E=null,_=1,M=1,y,b=0,T=0,R=new O;function D(_t={}){r.environment(_t),["light","normal","heavy"].includes(_t.snow)&&a.quantity({light:371,normal:1190,heavy:2480}[_t.snow])}function z(_t){_!==_t&&(_=_t,s.setPixelRatio(M*_))}function W(_t,P,$){u=_t,d=P,S=u/d<=1.1,f=u/d,g=$,M=Math.min(Math.max(1.45,g),Math.sqrt(24e5/(u*d))),s.setPixelRatio(M*_),s.setSize(u,d,!1),t.width=Math.round(u*g),t.height=Math.round(d*g),m=S?Math.min(d*.206,u*.395):Math.min(d*.349,u*.224),x=S?u*.5:u*.679,p=S?d*.483:d*.445;let nt=d/(2*Math.tan(34*Math.PI/360));w=Math.hypot(nt*3/m,3);let et=p+nt*2.34*Yt(A)/(w+kt(A)*2.34);Ef(t,x*g,et*g,m*g)}let V=new La,Y=new St,G=new O,Z=new ti(new O(0,0,1),-1.18),F=[[0,0]];for(let _t of[1,1.5,2])for(let P=0;P<12;P++)F.push([Yt(P*Zt/12)*_t,kt(P*Zt/12)*_t]);let U=new O;function k(_t){E=_t;let{inset:P,contact:$,orbit:nt,look:et,wind:it,snowTime:mt,turn:vt,arrive:At,hug:Ot,clock:Kt,mode:L,pulse:C}=_t,X=_t.focus||0,ot=ve(x,u*.5,X),gt=ve(ve(p,d*.468,X),d*.5,P),at=S?5.79+Math.min(1.44,Math.max(0,2.99/f-5.18))*(1-(_t.clockView||0)):4.81,Pt=et.x*(S?.045:.13),Tt=nt+.18*kt(P*Math.PI),Nt=ve(w,Math.hypot(d*3/(2*Math.tan(34*Math.PI/360)*Math.min(d*.269,u*.365)),3),X),ht=d/(2*Math.tan(34*Math.PI/360)),st=ht*3/Math.sqrt(Nt**2-9),lt=gt+ht*2.34*Yt(A)/(Nt+kt(A)*2.34);h.style.cssText="left:"+ot+"px;top:"+(lt+.067*st)+"px;width:"+st*2.74+"px;height:"+st*.576+"px;opacity:"+(1-jt(P*5));let tt=_t.clockView||0,bt=Qe((.68-f)/.26),Ct=ve(Nt*Yt(A),ve(at,S?4.24:3.16,$),P)+tt*bt*1.8,Bt=ve(1.38+Nt*kt(A),ve(1.016,.589,$),P);v=ve(1.38,ve(S?1.45:1.44,.46,$),P)+tt*(S?.33:.68);let H=ve(34,ve(53,40,$),P);n.fov=H,n.setViewOffset(u,d,u*.5-ot,d*.5-gt,u,d);let Et=r.meeting,It=Et.yaw*$,Ut=Ct*kt(Tt)+Pt,Rt=Ct*Yt(Tt)-1.17*$;if(n.position.set(Et.x*$+Ut*Yt(It)+Rt*kt(It),Bt+et.y*.095+Et.y*$,Et.z*$+Rt*Yt(It)-Ut*kt(It)),n.lookAt(Et.x*$,v+Et.y*$,$*Et.z),n.updateMatrixWorld(),S&&tt>0){let qt=(1+U.copy(r.dialCenter).project(n).x)*u*.5;n.setViewOffset(u,d,u*.5-ot+tt*(qt-u*(.31+.055*bt)),d*.5-gt,u,d)}let xt=_t.shot&&P>.99&&$<.01?gh(n,r,_t,u,d):null;V.setFromCamera(Y.set(et.x,-et.y),n),V.ray.intersectPlane(Z,G),mt!==y&&(b=vt,y=mt,R.copy(G),T=C),l.time.value=mt,l.finger.value.copy(R),l.wind.value=T,l.level.value=_t.snowLevel??1,l.pixels.value=M*_*d/(2*Math.tan(n.fov*Math.PI/360));let zt=P===0&&X===0&&At===1&&Ot===1;r.update({snowTime:mt,turn:zt?0:b,wind:it,arrive:At,hug:Ot,mode:L,inset:P,clock:Kt,pointer:R,dim:_t.dim||0,roses:_t.roses,...xt}),c.userData.loosen(_t.bow??1),o.drive(it*Zt*2+(_t.keyClick||0)*.32),o.fade(1-jt((P-.3)/.55)),t.style.opacity=1-jt((P-.15)/.65),s.render(e,n)}function Q(){let _t=r.landmarks(),P={},$=[],nt=new O,et=Math.min(34,u*.105),it=Math.min(76,u*.195,d*.18),mt=(vt,At,Ot)=>Math.max(At,Math.min(Ot,vt));for(let vt of["tree","bench","lamp","window"]){let At=1/0;for(let[Ot,Kt]of _t[vt].entries()){nt.fromArray(Kt).project(n);let L=(1+nt.x)*u*.5,C=(1-nt.y)*d*.5;for(let[X,ot]of F){let gt=mt(L+X*it,et,u-et),at=mt(C+ot*it,et,d-et),Pt=1/0;for(let[Nt,ht]of $)Pt=Math.min(Pt,Math.hypot(gt-Nt,at-ht));let Tt=Math.hypot(gt-L,at-C)+Math.max(0,it-Pt)*50+Ot*10;if(Tt<At&&(At=Tt,P[vt]=[gt,at]),!X&&!ot&&Pt>=it&&gt===L&&at===C)break}}$.push(P[vt])}return P}function ct(){let _t={w:u,h:d,dpr:g,scale:_},P=1024;_=1,W(P,P,1),m=354,x=512,p=427;let $=P/(2*Math.tan(34*Math.PI/360));w=Math.hypot($*3/m,3),Ef(t,x,p+$*2.34*Yt(A)/(w+kt(A)*2.34),m);let nt=E;k({...nt,look:{x:0,y:0},orbit:0,turn:0,focus:0,wind:1,inset:0,contact:0,arrive:1,hug:nt.mode==="wait"?0:1});let et=document.createElement("canvas");et.width=et.height=P;let it=et.getContext("2d");it.drawImage(t,0,0),it.save(),it.translate(x,p+$*2.34*Yt(A)/(w+kt(A)*2.34)+m*.065),it.scale(m*1.33,m*.32);let mt=it.createRadialGradient(0,0,0,0,0,1);return mt.addColorStop(0,"#000512"),mt.addColorStop(.64,"#050510ee"),mt.addColorStop(1,"#02061100"),it.fillStyle=mt,it.fillRect(-1,-1,2,2),it.restore(),it.drawImage(i,0,0,P,P),_=_t.scale,W(_t.w,_t.h,_t.dpr),k(nt),et}let ft=new Ge(35,1,.04,40);function q(){let _t=E,P=_t?.mode||"heart",$=1024,nt=s.getSize(new St),et=s.getPixelRatio(),it=document.createElement("canvas");it.width=it.height=$;let mt=it.getContext("2d"),vt=new Ge(35,1,.044,45),{x:At,y:Ot,z:Kt,yaw:L}=r.meeting,C=L+(P==="hug"?.238:-.082),X=1.714,ot=Ot+.391;vt.position.set(At+kt(C)*X,ot+.21,Kt+Yt(C)*X),vt.lookAt(At,ot,Kt);let gt=_t?.snowTime??2;try{if(s.setDrawingBufferSize($,$,1.5),l.wind.value=0,l.time.value=gt,l.level.value=.75,l.pixels.value=$*1.5*1.54,o.fade(0),c.userData.loosen(1),r.update({snowTime:gt,turn:3.3,wind:1,arrive:1,hug:P==="wait"?0:1,mode:P,inset:1,clock:1,dim:0}),s.render(e,vt),mt.drawImage(i,0,0,$,$),P==="heart"){mt.save(),mt.globalCompositeOperation="lighter",mt.translate($*.5,$*.127),mt.shadowBlur=14,mt.shadowColor="#ff8c24";for(let at=0;at<64;at++){let Pt=at*Zt/64,Tt=56*kt(Pt)**3,Nt=-3.5*(13*Yt(Pt)-5*Yt(2*Pt)-2*Yt(3*Pt)-Yt(4*Pt));mt.fillStyle=at%3?"#ffc064":"#fffcd6",mt.beginPath(),mt.arc(Tt,Nt,at%3?1.8:3,0,Zt),mt.fill()}mt.restore()}}finally{s.setDrawingBufferSize(nt.x,nt.y,et),_t&&k(_t)}return it}let J,yt=new Ge(34,1,.15,80);function wt(_t,P={},$={}){let nt=_t.width,et=_t.height,it=_t.getContext("2d");if(!nt||!et||!it)return;let mt=s.getSize(new St),vt=s.getPixelRatio(),At=r.saveView(),Ot=o.root.visible,Kt=c.visible,{time:L,wind:C,level:X,pixels:ot}=l,gt=[L.value,C.value,X.value,ot.value],at=a.count,Pt={shot:P.shot||"wide",shotTime:2,orbit:0};try{D({site:P.site||$.site||"town",sky:P.sky||$.sky||"winter",snow:$.snow||"normal"}),r.configure($.looks,$.place),r.memento(P.motif&&P.motif!=="auto"?P.motif:$.motif);let Tt=gh(yt,r,Pt,nt,et)||gh(yt,r,{...Pt,shot:"wide"},nt,et);r.update({snowTime:2,turn:1.08,wind:1,arrive:0,hug:0,mode:"heart",inset:1,clock:0,dim:0,...Tt});let Nt=Math.min(1.5,Math.sqrt(24e5/(nt*et)));L.value=2,C.value=0,X.value=1,ot.value=et*Nt/(2*Math.tan(yt.fov*Math.PI/360)),o.root.visible=!1,c.visible=!1,s.setDrawingBufferSize(nt,et,Nt),s.render(e,yt),it.save();try{it.resetTransform(),it.globalAlpha=1,it.globalCompositeOperation="copy",it.drawImage(i,0,0,nt,et)}finally{it.restore()}}finally{s.setDrawingBufferSize(mt.x,mt.y,vt),o.root.visible=Ot,c.visible=Kt,[L.value,C.value,X.value,ot.value]=gt,a.quantity(at),At(),(J||E)&&s.render(e,J?ft:n)}return _t}function Lt(_t,P,$){if(!_t){J&&(J.replaceWith(i),J=null);return}J||(J=document.createElement("canvas"),J.width=i.width,J.height=i.height,J.getContext("2d").drawImage(i,0,0),i.replaceWith(J),_t.append(i));let nt=_t.clientWidth,et=_t.clientHeight;if(!nt||!et)return;let it=Math.min(2,Math.sqrt(12e5/(nt*et)));s.setDrawingBufferSize(nt,et,it);let{x:mt,y:vt,z:At,yaw:Ot}=r.meeting,Kt=Ot+$,L=nt/et;ft.aspect=L,ft.fov=P?53:35,ft.updateProjectionMatrix();let C=1/(2*Math.tan(ft.fov*Math.PI/360));if(P){let X=Math.max(4.72,3.17/L);ft.position.set(kt($)*X,1.031,Yt($)*X),ft.lookAt(0,1.45,0)}else{let X=Math.max(.94,.96/L)*C,ot=vt+.342;ft.position.set(mt+kt(Kt)*X,ot+X*.105,At+Yt(Kt)*X),ft.lookAt(mt,ot,At)}l.time.value=2,l.wind.value=0,l.pixels.value=et*it*C,l.level.value=P?.96:.68,o.fade(0),c.userData.loosen(1),r.update({snowTime:2,turn:3.3,wind:1,arrive:P?.634:.827,hug:0,mode:"palm",inset:1,clock:1,dim:0}),s.render(e,ft)}return{resize:W,resolution:z,render:k,square:ct,moment:q,storyFrame:wt,pins:Q,environment:D,portrait:Lt,journeys:_t=>O0({scene:e,renderer:s,town:r,globe:o,snow:l,silk:c,world:i,onExit:_t}),configure:r.configure,memento:r.memento,engrave:o.rename,get lens(){return{cx:x,cy:p,r:m}},get stats(){return s.info.render}}}var Xa=Math.PI*2,ci=i=>Math.max(0,Math.min(1,i));function z0(i){return()=>(i=Math.imul(i,1664525)+1013904223>>>0,i/4294967296)}function xh(i,t){let e=document.createElement("canvas");return e.width=i,e.height=t,e.getContext("2d")}function vh(i,t,e,n,s){i.fillStyle=s,i.beginPath(),i.arc(t,e,n,0,Xa),i.fill()}function Pf(i,t,e,n,s){let r=i.createRadialGradient(t,e,0,t,e,n);r.addColorStop(0,s),r.addColorStop(1,"rgba(255,170,46,0)"),i.fillStyle=r,i.fillRect(t-n,e-n,2*n,2*n)}function k2(i,t,e,n){let s=Math.min(1,600/Math.max(t,e)),r=Math.max(1,Math.round(t*s)),o=Math.max(1,Math.round(e*s)),a=xh(r,o),l=a.createImageData(r,o),c=Float32Array.from({length:65536},()=>n()-.5);function h(d,f){let g=Math.floor(d),x=Math.floor(f),p=g+256*x,m=d-g,v=f-x,w=c[p&65535]*(1-m)+c[p+1&65535]*m,S=c[p+256&65535]*(1-m)+c[p+257&65535]*m;return w+(S-w)*v}let u=Math.min(r,o);for(let d=0,f=0;d<o;d++){let g=d/u,x=2*d/o-1;for(let p=0;p<r;p++){let m=p/u,v=2*p/r-1,w=h(m*64,g*64)+.6*(n()-.5),S=h(m*4,g*4)+.53*h(m*16,g*16)+.3*w,A=ci(v**4+x**4+S*.21),E=24*S+67*A+7*w;l.data[f++]=112+E,l.data[f++]=153+.9*E,l.data[f++]=182+.73*E,l.data[f++]=96+91*A+32*S+12*w}}a.putImageData(l,0,0),i.drawImage(a.canvas,0,0,t,e)}function If(i,t,e,n){i.beginPath(),i.ellipse(t,e,n*.85,n*1.15,0,0,Xa),i.fillStyle="rgba(18,48,77,.16)",i.fill(),i.beginPath(),i.arc(t,e+.29*n,n*.7,.4,2.6),i.strokeStyle="rgba(206,239,255,.58)",i.lineWidth=n*.25,i.stroke(),vh(i,t-n*.29,e-n*.54,n*.24,"rgba(255,255,255,.88)")}function B2(i,t,e){let n=z0(610524),s=Math.min(t,e);k2(i,t,e,n);function r(a,l,c,h,u,d){let f=Math.cos(c),g=Math.sin(c);if(i.moveTo(a-g*u,l+f*u),i.lineTo(a+f*h,l+g*h),i.lineTo(a+g*u,l-f*u),i.closePath(),!d)return;let x=d===2?9:5;for(let p=1;p<=x;p++){let m=(p+n()*.4)/(x+1),v=h*m,w=.33*h*(1-m**1.65);for(let S of[-1,1])r(a+f*v,l+g*v,c+S*(.83+n()*.25),w*(.45+n()*.73),u*.48,d-1)}}let o=[[0,0,t,0,1.57],[0,e,t,0,-1.57],[0,0,0,e,0],[t,0,0,e,Math.PI]];for(let[a,l,c,h,u]of o){let d=Math.ceil(34*(c+h)/s);for(let f=0;f<d;f++){let g=(f+n())/d,x=Math.abs(2*g-1)**3,p=s*(.028+(.096+.15*x)*n()**1.55);i.beginPath(),r(a+g*c,l+g*h,u+(n()-.5)*1.95,p,.52+.011*p,p>.077*s?2:1),i.fillStyle="rgba(225,249,255,"+(.15+.37*n())+")",i.fill()}}for(let a=0;a<t*e/104;a++){let l=n()*t,c=n()*e,h=Math.max(Math.abs(l/t*2-1),Math.abs(c/e*2-1)),u=(.34+n()**4*.96)*Math.max(.7,s/880);i.fillStyle=n()<.73?"rgba(229,248,255,.24)":"rgba(28,54,79,.21)",i.fillRect(l,c,u,u*(1+.95*h))}for(let a=0;a<470*t*e/(s*s);a++){let l=n()*t,c=n()*e,h=Math.max(Math.abs(l/t*2-1),Math.abs(c/e*2-1));if(n()>.07+h**4)continue;let u=s*(.001+.0053*n()**3);u>1.1?If(i,l,c,u):vh(i,l,c,u,"rgba(224,247,255,.54)")}}function V0(i,t,e){let n=[];function s(r,o,a,l){for(let c=n.length?1:0;c<=60;c++){let h=c/60,u=1-h,d=f=>u**3*r[f]+3*h*u*(u*o[f]+h*a[f])+h**3*l[f];n.push([.5*i+e*d(0),.44*t+e*d(1)])}}s([0,-.47],[-.32,-1.09],[-1,-.88],[-1,-.32]),s([-1,-.32],[-1,.15],[-.37,.55],[0,.9]);for(let r=n.length-2;r>=0;r--)n.push([i-n[r][0],n[r][1]]);return n}var Wi=V0(0,0,1).slice(0,121).map(([i,t])=>[220+116*i,122+116*t]);function Lf(i){let t=i.map(([r,o])=>[(r-220)/116,(o-122)/116]),e=t[0],n=t.at(-1),s=Wi.map(([r,o],a)=>{let l=ci(1-a/34)**2,c=ci(1-(120-a)/34)**2;return[(220-r)/116+e[0]*l+n[0]*c,(o-122)/116+(e[1]+.47)*l+(n[1]-.9)*c]});return s[0]=e,s[120]=n,{left:t,right:s}}function z2(i,t){let e=i.slice(),n=0;for(let s=1;s<i.length;s++)if(!(s<i.length-1&&!t[s])){s<i.length-1&&(e[s]=t[s]);for(let r=n+1;r<s;r++){let o=(r-n)/(s-n);e[r]=i[r].map((a,l)=>a+(e[n][l]-i[n][l])*(1-o)+(e[s][l]-i[s][l])*o)}n=s}return e}function Rf(i,t,e,n,s,r,o){if(e<0)return;let a=Math.max(.72,n/144);i.save(),i.lineCap=i.lineJoin="round",i.globalCompositeOperation="lighter",i.beginPath();for(let c=0;c<=e;c++){let h=t[c];h&&(t[c-1]?i.lineTo(...h):i.moveTo(...h))}let l=r?"127,214,255":"255,172,58";for(let[c,h]of[[20,.06],[10,.13],[4.7,.45],[1.85,.95]])i.lineWidth=c*a,i.strokeStyle=c<2?r?"#e6fbff":"#fff1b1":"rgba("+l+","+h+")",i.stroke();o&&yh(i,...t[e],a*(10+1.8*Math.sin(s*5))),i.restore()}function yh(i,t,e,n){Pf(i,t,e,n*2.6,"rgba(255,181,61,.64)"),i.beginPath();for(let s=0;s<8;s++){let r=s*Xa/8,o=s%2?.17:1;i.lineTo(t+.75*n*o*Math.cos(r),e+n*o*Math.sin(r))}i.closePath(),i.fillStyle="#fffce5",i.fill()}function B0(i,t,e,n,s){let r=s<0,o=Wi.length-1,a=r?o:o+Math.round(s*o),l=Math.max(1,e/160);i.save(),i.lineCap=i.lineJoin="round",i.beginPath(),i.moveTo(...t[0]);for(let h=1;h<=a;h++)i.lineTo(...t[h]);function c(h,u){i.lineWidth=h*l,i.strokeStyle=u,i.stroke()}if(r){i.setLineDash([.023*e,.05*e]),i.lineDashOffset=-n*e*.063,c(7.5,"rgba(255,176,63,.19)"),c(3.6,"rgba(255,200,93,.5)"),c(1.65,"#fff5ce"),i.setLineDash([]);let h=n*.245%1,u=Math.round(ci((h-.08)/.84)*o);yh(i,...t[u],l*(7+2*Math.sin(n*4)));for(let d of[0,o])vh(i,...t[d],l*2.5,"#fffce4")}else{let h=ci((s-.83)/.17);i.globalCompositeOperation="lighter",h&&(i.globalAlpha=h*(.8+.16*Math.sin(n*3)),Pf(i,t[0][0],t[0][1]+e*.45,e*1.29,"rgba(255,164,37,.18)"),i.globalAlpha=1),c(30,"rgba(255,132,29,.045)"),c(17,"rgba(255,151,41,.085)"),c(9,"rgba(255,178,54,.20)"),c(4.5,"rgba(255,196,61,.62)"),c(1.95,"#fff0ac");let[u,d]=t[a];yh(i,u,d,l*(12+3*Math.sin(n*5)));for(let f=0;f<36;f++){let g=(f*79+17)%(2*o);if(g>a)continue;let x=Math.sin(n*2.65+f*3.83);if(x<0)continue;i.globalAlpha=x*x*.84;let[p,m]=t[g];yh(i,p+Math.sin(f*9.5)*l*6,m-12*l*x,l*(1.6+f%4))}}i.restore()}function G0(i){let t=i.getContext("2d"),e,n,s,r,o,a,l,c,h,u,d=[],f=[],g=z0(6125),x=null,p,m,v,w,S,A=[],E=[],_=[],M=([U,k])=>[.5*e+U*s,.44*n+k*s];function y(){x&&(p=x.left.map(M),m=x.right.map(M),_=E.map(U=>U&&M(U)),v=null)}function b(U){x=Array.isArray(U)&&U.length>=2&&U.length<=80&&U.every(Q=>Array.isArray(Q)&&Q.length===2&&Q.every(ct=>Number.isInteger(ct)&&ct>=0&&ct<=255))?Lf(U):null,e&&y(),W()}function T(U,k,Q){let ct=l.canvas.width;if(a.globalCompositeOperation="destination-out",a.drawImage(l.canvas,U-ct/2,k-ct/2),a.globalCompositeOperation="source-over",Q&&g()<.31){let ft=g()*Xa;If(a,U+ct*.39*Math.cos(ft),k+ct*.39*Math.sin(ft),ct*(.014+g()*.038))}}function R(){a.clearRect(0,0,a.canvas.width,a.canvas.height),a.drawImage(o.canvas,0,0);for(let[U,k]of d){let[Q,ct]=x?M([U,k]):[U*e,k*n];T(Q*c,ct*c,!0)}u=S=-1}function D(U){t.save();for(let k=f.length-1;k>=0;k--){let Q=f[k];Q.start??(Q.start=U);let ct=ci((U-Q.start)/Q.duration);if(ct===1){f.splice(k,1);continue}t.globalAlpha=1-ct**3;let ft=Q.size*Math.min(e,n);If(t,Q.x*e,Q.y*n+6*ft*ct*ct,ft*(1-.25*ct))}t.restore()}function z(){if(!i.width||!i.height||e===i.width&&n===i.height)return;e=i.width,n=i.height,s=Math.min(.27*e,.214*n),r=V0(e,n,s),y(),c=Math.min(1,Math.sqrt(2e6/(e*n)));let U=Math.max(1,Math.round(e*c)),k=Math.max(1,Math.round(n*c));o=xh(U,k),a=xh(U,k),B2(o,U,k);let Q=Math.max(8,Math.round(.106*Math.min(U,k)));l=xh(Q,Q);let ct=l.createRadialGradient(Q/2,Q/2,0,Q/2,Q/2,Q/2);ct.addColorStop(0,"rgba(0,0,0,.99)"),ct.addColorStop(.27,"rgba(0,0,0,.67)"),ct.addColorStop(.55,"rgba(0,0,0,.23)"),ct.addColorStop(.79,"rgba(0,0,0,.048)"),ct.addColorStop(1,"rgba(0,0,0,0)"),vh(l,Q/2,Q/2,Q/2,ct),h=null,R()}function W(){h=null,v=w=null,A.length=E.length=_.length=0,d.length=0,f.length=0,a&&R(),t.clearRect(0,0,i.width,i.height)}function V(){E.at(-1)&&(E.push(null),_.push(null))}function Y(U,k,Q){if(!Q){h=null,V();return}if(z(),!a||!Number.isFinite(U)||!Number.isFinite(k))return;U=ci(U),k=ci(k);let[ct,ft]=h||[U,k],q=Math.hypot((U-ct)*e,(k-ft)*n),J=l.canvas.width*.1/c;if(h&&q<J*.48)return;let yt=Math.max(1,Math.ceil(q/J));for(let wt=1;wt<=yt;wt++){let Lt=ct+(U-ct)*wt/yt,Ft=ft+(k-ft)*wt/yt;if(T(Lt*e*c,Ft*n*c,!0),x){let _t=[(Lt-.5)*e/s,(Ft-.44)*n/s];d.push(_t);let P=.31**2,$=-1;for(let nt=0;nt<x.right.length;nt++){let et=x.right[nt],it=(et[0]-_t[0])**2+(et[1]-_t[1])**2;it<P&&(P=it,$=nt)}$>=0?(A[$]=_t,v=null,E.push(_t),_.push(M(_t))):V()}else d.push([Lt,Ft]);if(f.length<24&&g()<.078){let _t=g()*Xa;f.push({x:Lt+3*J*Math.cos(_t)/e,y:Ft+3*J*Math.sin(_t)/n,size:.0018+.0034*g(),duration:1+1.7*g()})}}h=[U,k]}function G(U,k){w??(w=U);let Q=U-w,ct=k>=0?p.length-1:Math.round(ci((Q-.16)/1.2)*(p.length-1)),ft=k<0?-1:Math.round(k*120);(ct<u||ft<S)&&R(),k>=0&&!v&&(v=z2(x.right,A).map(M));function q(J,yt){let[wt,Lt]=J[yt],[Ft,_t]=J[Math.max(0,yt-1)],P=Math.max(1,Math.ceil(Math.hypot(wt-Ft,Lt-_t)*c/(.12*l.canvas.width)));for(let $=1;$<=P;$++)T((Ft+(wt-Ft)*$/P)*c,(_t+(Lt-_t)*$/P)*c,!1)}for(;u<ct;)q(p,++u);for(;S<ft;)q(v,++S);t.clearRect(0,0,e,n),t.drawImage(a.canvas,0,0,e,n),f.length&&D(U),Rf(t,p,ct,s,U,!1,ct<p.length-1),k<0&&(t.save(),t.globalAlpha=ci((Q-.94)/.42),B0(t,m,s,Math.max(0,Q-1.24),-1),t.restore()),t.save(),t.globalAlpha=.63,Rf(t,_,_.length-1,s,U,!0,!1),t.restore(),k>=0&&(Rf(t,v,ft,s,U,!0,!0),k>.85&&Pf(t,.5*e,.44*n,s*1.32,"rgba(255,179,83,"+(k-.85)*1.5+")"))}function Z(U,k=-1){if(z(),!a)return;let Q=k<0?-1:ci(k);if(x)return G(U,Q);let ct=Q<0?-1:Math.round((r.length-1)*.5*(1+Q));for(ct<u&&R();u<ct;){let[ft,q]=r[++u];T(ft*c,q*c,!1)}t.clearRect(0,0,e,n),t.drawImage(a.canvas,0,0,e,n),f.length&&D(U),B0(t,r,s,U,Q)}function F(U){z();let k=(x?m:r)[Math.round(ci(U)*(r.length-1)/2)];return[k[0]/e,k[1]/n]}return{resize:z,reset:W,draw:Z,stroke:Y,guideAt:F,setInk:b}}var V2=`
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
`,G2=`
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
`,H2=`
uniform vec2 screen;
uniform vec4 frame;
varying vec2 point;
void main() {
  point=position.xy;
  gl_Position=vec4(2.*(frame.xy+position.xy*frame.zw)/screen+vec2(0.,.1),0.,1.);
}
`,W2=`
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
`;function H0(i){let t=new Mo({canvas:i,alpha:!0,antialias:!1,premultipliedAlpha:!0});t.setClearColor(0,0);let e=new rs,n=new er,s={transparent:!0,depthWrite:!1,depthTest:!1,blending:rc,blendSrc:po,blendDst:po,blendSrcAlpha:po,blendDstAlpha:jr},r=y=>({value:y}),o=r(new St(1,1)),a={screen:o,now:r(0),progress:r(0),bloom:r(0),radius:r(1),heartSize:r(1),treeSize:r(1),density:r(1)},l=new me,c=24800,h=122461;function u(){return h=Math.imul(1664525,h)+1013904223>>>0,(h+.5)/4294967296}for(let[y,b]of[["position",3],["orbit",4],["grain",4]]){let T=new Float32Array(c*b);for(let R=0;R<T.length;R++)T[R]=u();if(y==="position")for(let R=0;R<c;R++)T[R*3+1]=R&1?-1:1;l.setAttribute(y,new xn(T,b))}let d=new nr(l,new Le({uniforms:a,vertexShader:V2,fragmentShader:G2,...s}));d.frustumCulled=!1,d.renderOrder=1,e.add(d);let f=new Pn(2,2),g=[],x=0;function p(y,b,T,R,D,z,W,V,Y=0){if(V<.001)return;let G=g[x];if(!G){let F={screen:o,ink:r(new O),shape:r(0),frame:r(new be)};G=new Ce(f,new Le({uniforms:F,vertexShader:H2,fragmentShader:W2,...s})),G.frustumCulled=!1,g[x]=G,e.add(G)}G.visible=!0;let Z=G.material.uniforms;Z.frame.value.set(y,b,T,R),Z.ink.value.set(D*V,z*V,W*V),Z.shape.value=Y,x++}let m=y=>Math.max(0,Math.min(1,y)),v=(y,b,T)=>{let R=m((y-b)/(T-b));return R*R*(3-2*R)},w=1,S=1,A=1,E=(y,b,T=1)=>{y=Math.max(1,y),b=Math.max(1,b);let R=Math.max(.5,Math.min(2,T,Math.sqrt(385e4/(y*b))));t.setPixelRatio(R),t.setSize(y,b,!1),o.value.set(y,b),a.radius.value=Math.min(y*.205,b*.227),a.treeSize.value=Math.min(b,y*1.55),a.heartSize.value=Math.min(b*.531,y*.745);let D=z=>R*Math.min(1.95,Math.max(.315,z));w=D(Math.min(b/768,y/934)),S=D(a.heartSize.value/408),A=D(a.treeSize.value/768)};function _(y=0,b=0,T=0){let R=m(T),D=R>0?1:m(b);a.now.value=y,a.progress.value=D,a.bloom.value=R,a.density.value=w+(S-w)*v(R,.08,.275)+(A-S)*v(R,.47,.83),x=0;let z=a.radius.value,W=a.treeSize.value,V=a.heartSize.value,Y=v(R,.038,.222),G=1+.073*Math.cos(y*3.81),Z=o.value.x*.25*(1-D),F=v(D,.58,1);for(let wt of[-1,1]){let Lt=Z*wt,[Ft,_t,P]=wt<0?[1,.425,.108]:[.115,.49,1],$=(1-Y)*G;p(Lt,0,1.49*z,1.14*z,Ft,_t,P,$*.24),p(Lt,0,.67*z,.63*z,Ft,_t,P,$*.53),p(Lt,0,.63*z,.48*z,Ft,_t,P,$*.87,1),p(Lt,0,.19*z,.19*z,1,.94,.81,$*.91),p(Lt,0,.98*z,.017*z,Ft,_t,P,$*.39)}p(0,0,z*1.9,z*.6,1,.8,.61,F*(1-Y)*.19);let U=Math.sin(Math.PI*v(R,0,.268));p(0,0,V*1.52,V*.83,1,.69,.36,U*.48,1),p(0,0,V*.79,V*.79,1,.91,.74,U*.31);let k=V*(.056+.72*v(R,0,.255));p(0,0,k,k,.85,.851,1,U*.15,3);let Q=v(R,.16,.3)*(1-v(R,.46,.682));p(-.211*V,.11*V,.542*V,.557*V,1,.29,.104,.204*Q*G),p(.211*V,.11*V,.542*V,.557*V,.131,.463,1,.233*Q*G),p(0,-.28*V,.411*V,.352*V,1,.595,.421,.214*Q);let ct=v(R,.537,.892);p(0,-.094*W,.36*W,.423*W,1,.406,.042,.182*ct),p(0,-.265*W,.43*W,.084*W,1,.433,.062,.39*ct);let ft=v(R,.804,.93),q=.245*W,J=Math.sin(ft*Math.PI),yt=W*(.04+.012*J);p(0,q,.221*W,.199*W,1,.491,.059,ft*.487*G+J*.28),p(0,q,.255*W,.159*W,1,.703,.184,ft*.49+J*.55,1),p(0,q,yt,yt,1,.78,.3,ft,2),p(0,q,W*.41,W*.025,1,.88,.521,.35*J);for(let wt=x;wt<g.length;wt++)g[wt].visible=!1;t.render(e,n)}function M(){for(let y of g)y.material.dispose();f.dispose(),d.material.dispose(),l.dispose(),t.dispose()}return{resize:E,draw:_,dispose:M}}function X0(i,t){function e(){return i=Math.imul(i,1664525)+1013904223>>>0,i/4294967296}return Array.from({length:t},(n,s)=>{let r=s*2.399963+e()*.09,o=e()*2-1,a=Math.sqrt(1-o*o)*(.79+.21*e()),l=e()<.16;return{dx:Math.cos(r)*a,dy:Math.sin(r)*a,size:l?.95+e()*.45:.38+e()*.5,phase:e()*6.28,comet:l,life:l?1.88+e()*.32:1+e()*1.2,trail:l?.26+e()*.12:.1+e()*.18,drag:1.85+e()*.65}})}var X2=X0(61,152),q2=X0(2026,136);function _h(i,t,e,n,s,r){let o=i.createRadialGradient(t,e,0,t,e,n);o.addColorStop(0,"#fff9e9"),o.addColorStop(.2,s),o.addColorStop(1,s+"00"),i.globalAlpha=r,i.fillStyle=o,i.fillRect(t-n,e-n,2*n,2*n)}function W0(i,t,e,n,s,r,o,a,l,c){let h=s-r,u=Math.min(n*.045,Math.max(.65,n/145));for(let f=0;f<48;f++){let g=s-f*.007;if(g<0||g>r)continue;let x=1-g/r,p=t+c*n*(.21*x+.009*Math.sin(24*x)),m=e+n*x*(.95+.65*x),v=(1-f/48)**2;f||_h(i,p,m,u*10,a,.85),i.fillStyle=f<4?l:a,i.globalAlpha=v;let w=u*(1+v);i.fillRect(p-w/2,m-w/2,w,w)}if(h<0)return;let d=Math.exp(-h*6);d>.004&&(_h(i,t,e,n*(.23+.32*(1-d)),a,.75*d),_h(i,t,e,u*12,l,d));for(let f of o){if(h>=f.life)continue;let g=Math.min(1,(f.life-h)/.65),x=.78+.22*Math.sin(f.phase+h*19),p=g*g*x,m=u*f.size,v=Math.min(h,f.trail),w=f.comet?11:8,S,A;for(let E=0;E<=w;E++){let _=1-E/w,M=h-v*(1-_),y=n*(1-Math.exp(-f.drag*M)),b=t+y*f.dx,T=e+y*f.dy+n*.135*M*M;E?(i.globalAlpha=p*(.08+.88*_**2),i.strokeStyle=E<=2?l:a,i.lineWidth=m*(.38+_),i.beginPath(),i.moveTo(S,A),i.lineTo(b,T),i.stroke(),E>=w-4&&Math.sin(f.phase*37+E*13+M*9)>.82&&(i.fillStyle=a,i.globalAlpha=p*.62,i.fillRect(b-m/2,T-m/2,m,m))):(p>.2&&_h(i,b,T,m*(f.comet?5:4),a,p*.68),i.globalAlpha=p,i.fillStyle=l,i.fillRect(b-m,T-m,m*2,m*2)),S=b,A=T}}}function q0(i,t,e,n){if(!(t>0&&e>0&&n>=0&&n<3))return;let s=Math.min(t*.14,e*.185);i.save();try{i.globalCompositeOperation="lighter",i.shadowColor="transparent",i.filter="none",i.setLineDash([]),i.lineCap="round",W0(i,t*.18,e*.235,s,n,.56,X2,"#ffb648","#fff1bc",-1),W0(i,t*.82,e*.28,s*.91,n,.61,q2,"#ff91b6","#ffe0eb",1)}finally{i.restore()}}var{min:Xi,max:hi,round:Y0,ceil:Mh,sin:wr,cos:Tr,PI:ms}=Math,Uo=(i,t,e)=>{let n=Xi(1,hi(0,(i-t)/(e-t)));return n*n*(3-2*n)};function qa(i,t,e=!1){let n=document.createElement("canvas");return n.width=Mh(i),n.height=Mh(t),n.getContext("2d",{willReadFrequently:e})}function bh(i,t){let e=qa(64,64),n=e.createRadialGradient(32,32,0,32,32,32);if(n.addColorStop(0,"#ffffff"),n.addColorStop(.133,i?"#fbfcff":"#fff6c6"),n.addColorStop(.245,i?"#b8eaffca":"#ffcb68cd"),n.addColorStop(.47,i?"#7ebdff40":"#ff9c213e"),n.addColorStop(1,i?"#5993ff00":"#ff7b0000"),e.fillStyle=n,e.fillRect(0,0,64,64),t){e.translate(32,32),e.fillStyle=i?"#eefaff":"#fff6c9";for(let s=0;s<4;s++){let r=s%2?23:32;e.beginPath(),e.moveTo(-3,0),e.lineTo(0,-r),e.lineTo(3,0),e.fill(),e.rotate(ms/2)}}return e.canvas}function Y2(i,t,e,n){let s=122525;for(let Z of i)s=s*31+Z.codePointAt(0)>>>0;let r=()=>(s=s*1664525+1013904223>>>0)/4294967296,o=typeof Intl.Segmenter=="function"?Array.from(new Intl.Segmenter("zh",{granularity:"grapheme"}).segment(i),Z=>Z.segment):Array.from(i),a=t<e*.95,l=Z=>"600 "+Z+'px "Songti SC","STSong","SimSun",Georgia,"Noto Serif CJK SC","PingFang SC","Microsoft YaHei","Apple Color Emoji","Segoe UI Emoji",serif',c=qa(1,1);c.font=l(100);let h=o.length<5?.126:o.length<9?.069:.037,u=o.reduce((Z,F)=>Z+c.measureText(F).width/100,0)+(o.length-1)*h,d=Xi(e*(a?.068:.087),t*(a?.141:.081),t*(a?.808:.605)/hi(.1,u),104),f=Xi(hi(1.5,n),2.25,1660/hi(1,d*(u+2.8))),g=d*1.14,x=d*u,p=Mh((x+2*g)*f),m=Mh(d*2.54*f),v=qa(p,m,!0),w=p/f,S=m/f;v.scale(f,f),v.font=l(d),v.textBaseline="alphabetic",v.fillStyle="white";let A=v.measureText(i),E=S*.5+((A.actualBoundingBoxAscent-A.actualBoundingBoxDescent)*.5||d*.35),_=[],M=(w-x)*.5;for(let Z of o)v.fillText(Z,M,E),/\p{Extended_Pictographic}|\p{Regional_Indicator}|\u20e3/u.test(Z)&&_.push([Z,M]),M+=v.measureText(Z).width+h*d;let y=v.getImageData(0,0,p,m).data,b=[],T=hi(1,Y0(f*.62));for(let Z=0;Z<m;Z+=T)for(let F=0;F<p;F+=T)y[(Z*p+F)*4+3]>74&&b.push(Z*p+F);let R=Xi(b.length,a?710:1090,hi(390,Y0(x*d*.082))),D=[],z=Xi(1.57,hi(.77,Xi(e/750,t/790)));for(let Z=0;Z<R;Z++){let F=Z+Math.floor(r()*(b.length-Z)),U=b[F];b[F]=b[Z];let k=(U%p+.5-p/2)/f,Q=(Math.floor(U/p)+.5-m/2)/f,ct=(r()<.78?k>0:r()>.5)?1:-1,ft=r(),q=r(),J=r(),yt=r()*.64;D.push({x:k,y:Q,side:ct,arc:q,twist:J,seed:ft,enter:1.4+yt,travel:.75+r()*.39,release:5.54+r()*.35,drift:.53+r()*.47,sx:ct*(x*.29+t*(.268+.306*r())),sy:(q-.5)*e*.196+ct*.032*e,tx:k+ct*(.033+.215*r())*t,ty:Q-e*(.052+.136*r()),radius:(2.48+r()**2*3.82)*z,ice:r()<.327,meteor:Z%14===0,flash:Z%37===0})}v.globalCompositeOperation="source-in";let W=v.createLinearGradient(0,S*.5-d*.54,0,S*.5+d*.56);for(let[Z,F]of[[0,"#e2f1ff"],[.24,"#fffef4"],[.53,"#fff2c1"],[.83,"#ffd88c"],[1,"#ffc267"]])W.addColorStop(Z,F);v.fillStyle=W,v.fillRect(0,0,w,S),v.globalCompositeOperation="source-over";for(let[Z,F]of _)v.fillText(Z,F,E);let V=qa(p,m);for(let[Z,F]of[[.39,"#06112bf4"],[.16,"#100e23fb"],[.066,"#150c1bea"],[.023,"#331b12e6"]])V.shadowColor=F,V.shadowBlur=d*f*Z,V.shadowOffsetY=Z<.08?f:0,V.drawImage(v.canvas,0,0);V.shadowColor="#ffbc4985",V.shadowBlur=.107*d*f,V.shadowOffsetY=0,V.drawImage(v.canvas,0,0);let Y=qa(p,m);Y.translate(p/2,m/2),Y.scale(p/2,m/2);let G=Y.createRadialGradient(0,0,0,0,0,1);return G.addColorStop(0,"#080f25bf"),G.addColorStop(hi(.25,Xi(.76,x/w*.92)),"#07112698"),G.addColorStop(.84,"#08102430"),G.addColorStop(1,"#08102000"),Y.fillStyle=G,Y.fillRect(-1,-1,2,2),{points:D,unit:z,widthCSS:w,heightCSS:S,size:d,width:x,halo:V.canvas,veil:Y.canvas}}function Z0(){let i,t,e=[bh(!1,!1),bh(!0,!1),bh(!1,!0),bh(!0,!0)];return function(s,r,o,a,l){if(l<=1.4||l>=6.9||!(o>0&&a>0))return;let c=String(r??"").trim();if(!c)return;let h=Xi(2.25,hi(1,s.canvas.width/o)),u=[o,a,h,c].join("/");u!==t&&(i=Y2(c,o,a,h),t=u);let{points:d,unit:f,widthCSS:g,heightCSS:x,size:p,width:m,halo:v,veil:w}=i;s.save(),s.translate(o*.5,a*.31),s.globalCompositeOperation="source-over";let S=s.globalAlpha,A=Uo(l,2.43,3.19)*(1-Uo(l,5.61,6.22)),E=(l-3.11)*.655;if(s.globalAlpha=S*.95*Uo(l,1.83,2.9)*(1-Uo(l,5.7,6.6)),s.drawImage(w,-g/2,-x/2,g,x),A>0&&(s.globalAlpha=A*S,s.drawImage(v,-g/2,-x/2,g,x)),s.globalCompositeOperation="lighter",s.lineCap="round",A>0){let _=m*.5+p*.67;for(let M=0;M<42;M++){let y=M/41,b=M%2?1:-1,T=l*(1.4+Tr(M*21)*.5)+M*54.2,R=(y*2-1)*_+Tr(T)*p*.064,D=b*(.36+.26*wr(y*ms)+.109*wr(M*12.4+T))*p,z=(.5+.5*wr(T*2.1))**3,W=(2.8+z*(M%6===0?8:3))*f;s.globalAlpha=S*A*(.09+.71*z),s.drawImage(e[M%6===0?2:M%2],R-W*.5,D-W*.5,W,W)}for(let M of[-1,1]){let y=.5+.5*Tr(4.6*l+M*1.19),b=M*(m*.5+p*.387),T=-M*p*.035,R=p*(.317+.126*y);s.globalAlpha=S*A*(.57+.4*y),s.drawImage(e[2],b-R*.5,T-R*.5,R,R)}}for(let _ of d){if(l<=_.enter||l>=_.release+_.drift)continue;let M=Xi(1,(l-_.enter)/_.travel),y=hi(0,(l-_.release)/_.drift),b=1-M,T=b*b*(1+M),R=y*y,D=l*2.12+_.twist*6.283,z=wr(M*ms),W=wr(ms*M*1.86+_.side*.72),V=wr(_.arc*ms*2+M*5.6)*p*.29,Y=wr(y*5.1+D),G=_.x+(_.sx-_.x)*T+(_.tx-_.x)*R+_.side*z*p*.46*Tr(M*5.1+_.twist)+(1-y)*y*Y*p*1.28,Z=_.y+(_.sy-_.y)*T+(_.ty-_.y)*y+z*(_.side*W*a*.042+V)+y*Y*p*.23,F=(.5+.5*Tr(D*(1.82+_.seed)))**5,U=hi(0,1-Math.abs(_.x/hi(m,1)+.5-E)*7),k=Uo(M,0,.22)*(1-Uo(y,.43,1)),ct=(1-A)*(.32+.43*_.seed+.23*F)+A*(.075+.34*F+.39*U),ft=_.flash&&F>.22;if(!ft&&ct<.095)continue;if(_.meteor&&(M<.93||y>.14)){let J=(_.sx-_.x)*b*(1+3*M)-(_.tx-_.x)*2*y,yt=(_.sy-_.y)*b*(1+3*M)-(_.ty-_.y)*(y>0?1:0)-a*.042*_.side*(Tr(ms*M)*ms*W+z*ms*1.86*Tr(ms*M*1.86+_.side*.72)),wt=.029*(.85+_.seed);s.globalAlpha=S*k*ct*.43,s.strokeStyle=_.ice?"#afdbff":"#ffce82",s.lineWidth=.76*f,s.beginPath(),s.moveTo(G,Z),s.lineTo(G+J*wt,Z+yt*wt),s.stroke()}let q=ft?(7+F*11)*f:_.radius*(.86+.24*F);s.globalAlpha=Xi(1,S*k*(ft?ct+.32:ct)),s.drawImage(e[(ft?2:0)+(_.ice?1:0)],G-q*.5,Z-q*.5,q,q)}s.restore()}}function J0(i){let t=i.getContext("2d"),e=Mn(1225061),n=Z0(),s,r,o,a=0,l=[],c=[],h=0,u=null,d=Array.from({length:300},(E,_)=>({x:e(),y:e(),a:e()*6.283,s:.4+e()**3*2,b:.24+e()*.72}));function f(E,_,M){s=E,r=_,o=M,i.width=Math.round(s*o),i.height=Math.round(r*o),t.setTransform(o,0,0,o,0,0)}function g(E,_,M,y,b=1){t.globalAlpha=Qe(b),t.fillStyle=y,t.beginPath(),t.moveTo(E-M,_),t.quadraticCurveTo(E-.11*M,_-M*.1,E,_-M*1.42),t.quadraticCurveTo(E+M*.11,_-M*.1,E+M,_),t.quadraticCurveTo(E+M*.11,_+M*.1,E,_+M*1.42),t.quadraticCurveTo(E-.11*M,_+M*.1,E-M,_),t.fill()}function x(E,_,M,y,b){t.globalAlpha=Qe(b),t.fillStyle=y,t.beginPath(),t.arc(E,_,M,0,Zt),t.fill()}function p(E,_,M,y,b){let T=t.createRadialGradient(E,_,0,E,_,M);T.addColorStop(0,y),T.addColorStop(1,"transparent"),t.globalAlpha=Qe(b),t.fillStyle=T,t.fillRect(E-M,_-M,2*M,2*M)}function m(E,_,M=!1,y=!1){u={x:E,y:_,camera:M,pinched:y,start:a};for(let b=0;b<3;b++)l.push({x:E*s,y:_*r,dx:(e()-.5)*38,dy:e()*35,start:a,r:e()*3+1});l.length>185&&l.splice(0,l.length-185)}function v(E,_,M="star",y=0){let b=M==="heart"?165:98,T=Math.min(s,r)*(.133+e()*.082),R=M==="heart"?"#ff99a2":["#ffe3a7","#bdeaff","#ffad60","#ffc6ab"][Math.floor(e()*4)];for(let D=0;D<b;D++){let z=D*Zt/b,W=Yt(z),V=kt(z),Y=e()*.94+.08;M==="heart"&&(W=Math.pow(kt(z),3),V=-(13*Yt(z)-5*Yt(z*2)-2*Yt(z*3)-Yt(z*4))/16,Y=.91+e()*.14),c.push({x:E*s,y:_*r,dx:W*Y*T,dy:V*Y*T,size:e()*1.6+.6,start:a+y+e()*.07,col:R})}}function w(){for(let E=0;E<12;E++){let _=(.1+.95*e())*s,M=e()*r*.42;c.push({x:_,y:M,dx:-s*.47,dy:r*.37,size:2,start:a+e()*1.4,col:"#fff8d5",shoot:!0})}}function S(E,_,M){let y=Math.min(s,r)*.067*jt((M-.26)/.48);if(!(y<1)){_-=y*.82,p(E,_,y*1.55,"#95cfff",.29),t.save(),t.translate(E,_),t.rotate(M*.28),t.globalAlpha=.95,t.strokeStyle="#c3edff",t.lineWidth=Math.min(2,y*.042);for(let b=0;b<6;b++){t.rotate(Zt/6),t.beginPath(),t.moveTo(0,0),t.lineTo(0,-y);for(let[T,R]of[[.19,.19],[.45,.26],[.68,.17]]){let D=T*y,z=R*y;t.moveTo(-z,-D-z*.8),t.lineTo(0,-D),t.lineTo(z,-D-z*.8)}t.stroke(),g(0,-y,2+kt(4*M+b),"#ffebbc",.9)}t.restore(),g(E,_,y*.16,"#fff5de")}}function A({time:E,weather:_,phase:M,wind:y,inset:b,galaxy:T,screenHands:R,age:D,recipient:z,mode:W,hold:V,gripTime:Y,snow:G,burstTime:Z=0,frozen:F=!1}){a=E,t.clearRect(0,0,s,r),t.globalCompositeOperation="lighter";for(let U=0;U<d.length;U++){let k=d[U],Q=T>0?.07:.2,ct=kt(k.a+_*.34),ft=kt(_*1.3+k.a*7),q=(k.x+ct*.017+Q*h*Yt(k.a)+1)%1*s,J=(k.y+_*k.s*.012+1)%1*r;if(!T&&U>86&&b<.2||!T&&U>(G==="heavy"?270:G==="light"?50:155)+145*h&&b>=.2)continue;if(V){let Lt=V.x*s-q,Ft=V.y*r-J,_t=(.63+.22*kt(E*2+U))*jt(Y/.75)*Math.exp(-(Lt*Lt+Ft*Ft)/(s*r*.04));q+=Lt*_t,J+=Ft*_t}let yt=T?.81:b>.3?.54:.25,wt=k.s*(T?.64:1);U%11===0?(g(q,J,wt*2.21,"#ffdf94",k.b*(.53+.35*ft)),p(q,J,wt*6,"#ffc171",.14)):x(q,J,wt,"#eaf5ff",k.b*(.95+.2*ft)*yt)}if(V&&S(V.x*s,V.y*r,Y),F||(h*=.959),Z>0&&Z<3&&(t.globalAlpha=1,q0(t,s,r,Z)),M==="enter")for(let U=0;U<3;U++){let k=Qe((b-U*.08)/.82);k<=0||k>=1||(t.globalAlpha=(1-k)*jt(k/.23)*.4,t.lineWidth=1.25,t.strokeStyle=U===2?"#ffdfaf":"#b2daff",t.beginPath(),t.arc(s*.5,r*.47,Math.min(s,r)*(.08+k*.64),0,Zt),t.stroke())}if(M==="wind"||M==="enter")for(let U=0;U<y*90;U++){let k=U/90,Q=k*Zt+E*.35;g(s*.5+kt(Q)*Math.min(r*.32,s*.431),r*.47+Yt(Q)*Math.min(r*.32,s*.431),1.2+kt(Q*4+E)*1.1,"#ffdb90",.55+.38*Yt(Q+E))}l=l.filter(U=>E-U.start<.7);for(let U of l){let k=(E-U.start)/.7;g(U.x+U.dx*k,U.y+U.dy*k,U.r*(1-k),"#ffdc8b",.85*(1-k))}if(u&&E-u.start<.22){let U=u.x*s,k=u.y*r;p(U,k,32,"#ffca69",.34),g(U,k,6,"#fff5d2")}if(R?.length===2){let[U,k]=R;for(let Q=1;Q<=26;Q++){let ct=Q/27,ft=kt(ct*Math.PI),q=kt(4*E-10*ct);g(ve(U.x,k.x,ct)*s,ve(U.y,k.y,ct)*r+ft*q*9,1.3+ft,ct<.5?"#ffca77":"#a5d9ff",.44+.28*q)}}if(R)for(let U of R)t.strokeStyle=U.pinch?"#ffbd4c":"#ffe9be",t.lineWidth=1.5,t.beginPath(),t.arc(U.x*s,U.y*r,U.pinch?7:17,0,Zt),t.globalAlpha=.92,t.stroke(),g(U.x*s,U.y*r,4,"#ffe6c0");c=c.filter(U=>E-U.start<2.12);for(let U of c){let k=(E-U.start)/2.12;if(k<0)continue;let Q=U.shoot?k:1-(1-k)**4,ct=U.x+Q*U.dx,ft=U.y+Q*U.dy+(U.shoot?0:k*k*r*.1),q=1-jt((k-.4)/.6);x(ct,ft,U.size,U.col,q),t.strokeStyle=U.col,t.globalAlpha=q*.52,t.lineWidth=U.size*.71,t.beginPath(),t.moveTo(ct,ft);let J=U.shoot?.13:.058*(1-k)**3;t.lineTo(ct-U.dx*J,ft-U.dy*J-(U.shoot?0:k*4)),t.stroke(),U.size>1.89&&p(ct,ft,8,U.col,q*.43)}if(M==="fire"&&W==="hug"){let U=Math.min(s*.36,r*.265);for(let k=0;k<100;k++){let Q=k/100,ct=D*3-Q*10,ft=U*(.8+.2*Yt(D*3+Q*2)),q=.5*s+ft*kt(ct),J=r*(.67-.22*Q)+.14*ft*Yt(ct);g(q,J,1+2.5*kt(7*k+D)**4,k%3?"#ffcd61":"#fff1c4",(.35+.3*Yt(ct))*jt(D/1.8)*(1-jt((D-5)/2)))}}t.globalAlpha=1,t.globalCompositeOperation="source-over",M==="fire"&&n(t,z,s,r,D)}return{resize:f,trail:m,draw:A,burst:v,stars:w,wind(){h=Math.min(.96,h+.28)},clear(){c=[],l=[],h=0}}}Sh();var rm={library:{past:["\u60F3\u8D77\u4F60\u7684\u65F6\u5019\uFF0C\u6211\u603B\u60F3\u628A\u90A3\u4E00\u9875\u8BFB\u6162\u4E9B\u3002","\u4ECE\u524D\u5173\u4E8E\u4F60\u7684\u8BB0\u5FC6\uFF0C\u6211\u4E00\u76F4\u820D\u4E0D\u5F97\u7FFB\u7BC7\u3002"],bridge:["\u6211\u60F3\u5728\u8FD9\u4E00\u9875\u7684\u7A7A\u767D\u5904\u5199\u4E0B\u4F60\u7684\u540D\u5B57\u3002","\u8D81\u56DB\u5468\u5B89\u9759\uFF0C\u6211\u6709\u53E5\u8BDD\u60F3\u8F7B\u58F0\u5FF5\u7ED9\u4F60\u542C\u3002"],wish:["\u4E0B\u6B21\u53BB\u56FE\u4E66\u9986\uFF0C\u6211\u60F3\u5750\u5728\u4F60\u65C1\u8FB9\u8BFB\u4E66\u3002","\u7B49\u4F60\u8BFB\u5230\u559C\u6B22\u7684\u53E5\u5B50\uFF0C\u6211\u60F3\u542C\u4F60\u5FF5\u4E00\u904D\u3002"],note:["\u5723\u8BDE\u5FEB\u4E50\uFF0C\u6211\u60F3\u628A\u8FD9\u53E5\u795D\u798F\u5939\u8FDB\u4F60\u7684\u4E66\u91CC\u3002","\u6211\u795D\u4F60\u6765\u5E74\u6709\u597D\u4E66\uFF0C\u4E5F\u6709\u8BFB\u95F2\u4E66\u7684\u597D\u65F6\u5149\u3002"]},rain:{past:["\u53C8\u60F3\u8D77\u4E0B\u96E8\u7684\u90A3\u5929\u4E86\u3002\u4F60\u5462\uFF1F","\u6709\u4E9B\u60F3\u5BF9\u4F60\u8BF4\u7684\u8BDD\uFF0C\u6211\u5728\u5FC3\u91CC\u542C\u4E86\u5F88\u4E45\uFF0C\u50CF\u542C\u96E8\u3002"],bridge:["\u6211\u60F3\u501F\u4E00\u9635\u96E8\u58F0\uFF0C\u95EE\u95EE\u4F60\u6700\u8FD1\u8FC7\u5F97\u597D\u5417\uFF1F","\u8FD9\u4E00\u79D2\uFF0C\u6211\u60F3\u628A\u4F1E\u5F80\u4F60\u90A3\u8FB9\u504F\u4E00\u70B9\u3002"],wish:["\u4E0B\u6B21\u78B0\u4E0A\u4E0B\u96E8\u5929\uFF0C\u6211\u60F3\u966A\u4F60\u7B49\u96E8\u505C\u3002","\u8981\u662F\u4F60\u4E0D\u8D76\u65F6\u95F4\uFF0C\u6211\u60F3\u548C\u4F60\u542C\u5B8C\u4E00\u573A\u96E8\u3002"],note:["\u6211\u613F\u4F60\u51FA\u95E8\u6709\u4F1E\uFF0C\u56DE\u5230\u5BB6\u6709\u5E72\u723D\u7684\u889C\u5B50\u3002","\u8FD9\u4E2A\u5723\u8BDE\uFF0C\u6211\u795D\u4F60\u96E8\u5929\u4E5F\u80FD\u7761\u4E2A\u597D\u89C9\u3002"]},coast:{past:["\u4E00\u60F3\u8D77\u6D77\u8FB9\uFF0C\u5C31\u60F3\u95EE\u4F60\u6700\u8FD1\u8FC7\u5F97\u597D\u4E0D\u597D\u3002","\u60F3\u8D77\u6D77\u8FB9\u7684\u65F6\u5019\uFF0C\u603B\u4F1A\u8FDE\u4F60\u4E00\u8D77\u60F3\u8D77\u3002"],bridge:["\u4F60\u770B\uFF0C\u6D77\u6D6A\u4E00\u904D\u904D\u628A\u96EA\u82B1\u5E26\u8D70\u4E86\u3002","\u60F3\u5230\u6D77\u8FB9\uFF0C\u6211\u6700\u60F3\u95EE\u4F60\u4E00\u53E5\uFF0C\u8981\u4E00\u8D77\u53BB\u5417\uFF1F"],wish:["\u7B49\u5929\u6C14\u6696\u548C\u4E9B\uFF0C\u6211\u60F3\u548C\u4F60\u53BB\u6D77\u8FB9\u5439\u98CE\u3002","\u6709\u673A\u4F1A\u7684\u8BDD\uFF0C\u6211\u60F3\u966A\u4F60\u770B\u4E00\u6B21\u6162\u6162\u9000\u53BB\u7684\u6F6E\u6C34\u3002"],note:["\u6211\u613F\u4F60\u5FC3\u91CC\u6709\u7247\u6D77\uFF0C\u968F\u65F6\u90FD\u80FD\u53BB\u900F\u900F\u6C14\u3002","\u65B0\u7684\u4E00\u5E74\uFF0C\u6211\u795D\u4F60\u6709\u7A7A\u770B\u6D77\uFF0C\u4E5F\u6709\u5174\u81F4\u6361\u8D1D\u58F3\u3002"]},train:{past:["\u56DE\u671B\u8D70\u8FC7\u7684\u8DEF\uFF0C\u6211\u5F88\u5E86\u5E78\u4E00\u8DEF\u4E0A\u6709\u4F60\u3002","\u8FC7\u53BB\u7684\u65E5\u5B50\u50CF\u8F66\u7A97\u5916\u7684\u98CE\u666F\uFF0C\u6211\u8BB0\u5F97\u6700\u6E05\u695A\u7684\u662F\u4F60\u3002"],bridge:["\u6211\u60F3\u8BA9\u65F6\u95F4\u5728\u4F60\u8FD9\u4E00\u7AD9\u591A\u505C\u4E00\u4F1A\u513F\u3002","\u8FD9\u4E00\u79D2\uFF0C\u6211\u60F3\u542C\u542C\u4F60\u6700\u60F3\u53BB\u7684\u5730\u65B9\u3002"],wish:["\u54EA\u5929\u4E00\u8D77\u5750\u706B\u8F66\uFF0C\u6211\u60F3\u628A\u9760\u7A97\u7684\u4F4D\u5B50\u7559\u7ED9\u4F60\u3002","\u7B49\u4F60\u5B9A\u597D\u5F52\u671F\uFF0C\u6211\u60F3\u65E9\u70B9\u53BB\u8F66\u7AD9\u63A5\u4F60\u3002"],note:["\u6211\u795D\u4F60\u6BCF\u8D9F\u8F66\u90FD\u8D76\u5F97\u4ECE\u5BB9\uFF0C\u4E00\u8DEF\u5E73\u5B89\u3002","\u65E0\u8BBA\u4E0B\u4E00\u7AD9\u5728\u54EA\u513F\uFF0C\u6211\u90FD\u76FC\u4F60\u4E00\u8DEF\u6709\u597D\u98CE\u666F\u3002"]},coffee:{past:["\u60F3\u8D77\u90A3\u676F\u70ED\u7684\uFF0C\u4E5F\u60F3\u8D77\u4E86\u4F60\u3002","\u56DE\u60F3\u4ECE\u524D\uFF0C\u6211\u5BF9\u4F60\u7684\u60E6\u5FF5\u4E00\u76F4\u5E26\u7740\u70B9\u6696\u610F\u3002"],bridge:["\u6211\u60F3\u7528\u4E00\u676F\u5496\u5561\u7684\u65F6\u95F4\uFF0C\u542C\u4F60\u8BF4\u8BF4\u8FD1\u51B5\u3002","\u6B64\u523B\u6211\u6709\u70B9\u597D\u5947\uFF0C\u4F60\u559C\u6B22\u559D\u4EC0\u4E48\u6837\u7684\u5496\u5561\uFF1F"],wish:["\u7B49\u4F60\u6709\u7A7A\uFF0C\u6211\u60F3\u8BF7\u4F60\u559D\u676F\u5496\u5561\uFF0C\u5730\u70B9\u4F60\u6311\u3002","\u54EA\u5929\u5348\u540E\u6709\u95F2\uFF0C\u6211\u60F3\u548C\u4F60\u5750\u5230\u5496\u5561\u89C1\u5E95\u3002"],note:["\u6211\u613F\u4F60\u518D\u5FD9\uFF0C\u4E5F\u6709\u7A7A\u8D81\u70ED\u559D\u5B8C\u624B\u91CC\u90A3\u4E00\u676F\u3002","\u5723\u8BDE\u5FEB\u4E50\uFF0C\u6211\u795D\u4F60\u7684\u51AC\u5929\u6709\u70ED\u996E\uFF0C\u4E5F\u6709\u95F2\u804A\u3002"]},snow:{past:["\u6211\u5BF9\u4F60\u7684\u60F3\u5FF5\uFF0C\u66FE\u50CF\u7EC6\u96EA\u4E00\u6837\u6162\u6162\u79EF\u8D77\u6765\u3002","\u56DE\u5FC6\u91CC\u7684\u4F60\uFF0C\u8BA9\u6211\u60F3\u8D77\u521D\u96EA\u65F6\u7684\u5B89\u9759\u3002"],bridge:["\u8FD9\u4E00\u79D2\uFF0C\u6211\u60F3\u628A\u96EA\u843D\u4E0B\u6765\u7684\u58F0\u97F3\u9001\u7ED9\u4F60\u3002","\u5199\u5230\u96EA\u7684\u65F6\u5019\uFF0C\u6211\u5FFD\u7136\u5F88\u60F3\u77E5\u9053\u4F60\u90A3\u8FB9\u51B7\u4E0D\u51B7\u3002"],wish:["\u4E0B\u6B21\u770B\u89C1\u98D8\u96EA\uFF0C\u6211\u60F3\u7B2C\u4E00\u4E2A\u544A\u8BC9\u4F60\u3002","\u8981\u662F\u54EA\u5929\u96EA\u79EF\u5F97\u591F\u539A\uFF0C\u6211\u60F3\u548C\u4F60\u8E29\u51FA\u4E24\u884C\u811A\u5370\u3002"],note:["\u6211\u613F\u4F60\u770B\u96EA\u7684\u65F6\u5019\uFF0C\u624B\u5FC3\u548C\u811A\u5C16\u90FD\u662F\u6696\u7684\u3002","\u8FD9\u4E2A\u5723\u8BDE\uFF0C\u65E0\u8BBA\u4E0B\u4E0D\u4E0B\u96EA\uFF0C\u6211\u90FD\u76FC\u4F60\u8FC7\u5F97\u6696\u548C\u3002"]},home:{past:["\u4ECE\u524D\u60F3\u5230\u4F60\uFF0C\u6211\u5FC3\u91CC\u5C31\u6709\u4E86\u5FEB\u5230\u5BB6\u65F6\u7684\u8E0F\u5B9E\u3002","\u56DE\u5934\u770B\uFF0C\u4F60\u7ED9\u6211\u7684\u5B89\u5FC3\u4E00\u76F4\u5F88\u50CF\u5BB6\u7684\u611F\u89C9\u3002"],bridge:["\u4ECA\u665A\u6211\u60F3\u95EE\u4F60\u7684\uFF0C\u90FD\u662F\u4E9B\u5BB6\u5E38\u5C0F\u4E8B\u3002","\u6211\u60F3\u7ED9\u4F60\u7559\u4E00\u76CF\u706F\uFF0C\u4EAE\u5230\u4F60\u8FDB\u95E8\u4E3A\u6B62\u3002"],wish:["\u7B49\u6709\u4E2A\u6E05\u95F2\u7684\u665A\u4E0A\uFF0C\u6211\u60F3\u7ED9\u4F60\u505A\u987F\u5BB6\u5E38\u996D\u3002","\u5F80\u540E\u7684\u51AC\u5929\uFF0C\u6211\u60F3\u591A\u542C\u51E0\u6B21\u4F60\u8BF4\u5230\u5BB6\u4E86\u3002"],note:["\u6211\u613F\u4F60\u4E00\u8FDB\u5BB6\u95E8\uFF0C\u5C31\u80FD\u628A\u4E00\u5929\u7684\u75B2\u60EB\u653E\u4E0B\u3002","\u5723\u8BDE\u5FEB\u4E50\uFF0C\u6211\u76FC\u4F60\u4ECA\u665A\u5403\u5F97\u70ED\u4E4E\uFF0C\u7761\u5F97\u5B89\u7A33\u3002"]},walk:{past:["\u56DE\u5934\u770B\uFF0C\u6211\u5F88\u73CD\u60DC\u548C\u4F60\u8D70\u8FC7\u7684\u8FD9\u6BB5\u8DEF\u3002","\u60F3\u8D77\u4ECE\u524D\u7684\u4F60\uFF0C\u6211\u7684\u811A\u6B65\u4E5F\u8DDF\u7740\u6162\u4E86\u4E0B\u6765\u3002"],bridge:["\u8FD9\u4E00\u79D2\uFF0C\u6211\u60F3\u628A\u6B65\u5B50\u653E\u5230\u548C\u4F60\u4E00\u6837\u6162\u3002","\u6211\u6709\u4E9B\u8BDD\uFF0C\u60F3\u7559\u5230\u548C\u4F60\u6563\u6B65\u65F6\u6162\u6162\u8BF4\u3002"],wish:["\u7B49\u4F60\u6709\u7A7A\uFF0C\u6211\u60F3\u548C\u4F60\u6F2B\u65E0\u76EE\u7684\u5730\u8D70\u4E00\u8D70\u3002","\u54EA\u5929\u6563\u6B65\u8D70\u5230\u8DEF\u53E3\uFF0C\u6211\u60F3\u542C\u4F60\u6311\u4E2A\u65B9\u5411\u3002"],note:["\u6211\u613F\u4F60\u5F80\u540E\u7684\u8DEF\uFF0C\u90FD\u80FD\u6309\u81EA\u5DF1\u7684\u6B65\u5B50\u8D70\u3002","\u6211\u795D\u4F60\u5E38\u6709\u6563\u6B65\u7684\u95F2\u5FC3\uFF0C\u7D2F\u4E86\u5C31\u6709\u957F\u6905\u53EF\u5750\u3002"]},distance:{past:["\u9694\u7740\u8FD9\u4E48\u8FDC\uFF0C\u6211\u4E5F\u4E00\u76F4\u60E6\u8BB0\u7740\u4F60\u3002","\u56DE\u60F3\u8FD9\u6BB5\u65E5\u5B50\uFF0C\u6211\u624D\u77E5\u9053\u81EA\u5DF1\u6709\u591A\u60F3\u89C1\u4F60\u3002"],bridge:["\u6B64\u523B\u6211\u60F3\u77E5\u9053\uFF0C\u4F60\u90A3\u8FB9\u7684\u5929\u662F\u4EC0\u4E48\u989C\u8272\uFF1F","\u9694\u7740\u8FD9\u6BB5\u8DDD\u79BB\uFF0C\u6211\u5148\u628A\u5723\u8BDE\u5FEB\u4E50\u8BF4\u7ED9\u4F60\u542C\u3002"],wish:["\u7B49\u6211\u4EEC\u89C1\u9762\uFF0C\u6211\u60F3\u5F53\u9762\u95EE\u4F60\u4E00\u53E5\uFF0C\u6700\u8FD1\u597D\u5417\uFF1F","\u5E0C\u671B\u6709\u4E00\u5929\uFF0C\u6211\u8D70\u51E0\u6B65\u8DEF\u5C31\u80FD\u89C1\u5230\u4F60\u3002"],note:["\u6211\u5728\u8FD9\u91CC\uFF0C\u795D\u8FDC\u65B9\u7684\u4F60\u4ECA\u665A\u7761\u4E2A\u597D\u89C9\u3002","\u4E0D\u7BA1\u76F8\u9694\u591A\u8FDC\uFF0C\u6211\u90FD\u5E0C\u671B\u4F60\u77E5\u9053\u6709\u4EBA\u60E6\u8BB0\u4F60\u3002"]},campus:{past:["\u60F3\u8D77\u90A3\u4E9B\u4E0A\u5B66\u7684\u65E5\u5B50\uFF0C\u6211\u5F88\u81EA\u7136\u5730\u60F3\u5230\u4E86\u4F60\u3002","\u63D0\u8D77\u5B66\u6821\uFF0C\u6211\u7B2C\u4E00\u4E2A\u60F3\u8D77\u7684\u5C31\u662F\u4F60\u3002"],bridge:["\u6211\u60F3\u501F\u5341\u5206\u949F\u8BFE\u95F4\uFF0C\u542C\u4F60\u968F\u4FBF\u804A\u70B9\u4EC0\u4E48\u3002","\u5199\u5230\u8FD9\u91CC\uFF0C\u6211\u6709\u70B9\u60F3\u5FF5\u8BB0\u5FC6\u91CC\u6821\u56ED\u4E2D\u7684\u4F60\u3002"],wish:["\u54EA\u5929\u6709\u7A7A\uFF0C\u6211\u60F3\u548C\u4F60\u53BB\u6821\u56ED\u91CC\u8D70\u4E00\u5708\u3002","\u8981\u662F\u8DEF\u8FC7\u64CD\u573A\uFF0C\u6211\u60F3\u548C\u4F60\u5728\u770B\u53F0\u4E0A\u5750\u4E00\u4F1A\u513F\u3002"],note:["\u6211\u613F\u4F60\u4E00\u76F4\u6709\u542C\u89C1\u4E0B\u8BFE\u94C3\u65F6\u7684\u90A3\u4EFD\u8F7B\u5FEB\u3002","\u6211\u795D\u4F60\u5F80\u540E\u7684\u65E5\u5B50\uFF0C\u4E5F\u6709\u8BFE\u95F4\u90A3\u6837\u81EA\u5728\u7684\u5341\u5206\u949F\u3002"]},friend:{past:["\u8FD8\u597D\u6709\u4F60\uFF0C\u8FDE\u5E73\u5E38\u7684\u65E5\u5B50\u90FD\u633A\u6709\u610F\u601D\u3002","\u6709\u4E9B\u7B11\u8BDD\uFF0C\u597D\u50CF\u8FD8\u662F\u8BB2\u7ED9\u4F60\u542C\u6700\u6709\u610F\u601D\u3002"],bridge:["\u4ECA\u5929\u6211\u60F3\u8BA4\u771F\u8BF4\u4E00\u53E5\uFF0C\u548C\u4F60\u505A\u670B\u53CB\u771F\u597D\u3002","\u8D81\u7740\u5723\u8BDE\uFF0C\u6211\u60F3\u95EE\u95EE\u4F60\u6700\u8FD1\u6709\u4EC0\u4E48\u65B0\u9C9C\u4E8B\u3002"],wish:["\u7B49\u5927\u5BB6\u90FD\u6709\u7A7A\uFF0C\u6211\u60F3\u7EA6\u4F60\u548C\u670B\u53CB\u4EEC\u805A\u4E00\u805A\u3002","\u5F80\u540E\u5404\u81EA\u5FD9\u8D77\u6765\uFF0C\u6211\u4E5F\u60F3\u548C\u4F60\u5E38\u901A\u4E2A\u6D88\u606F\u3002"],note:["\u670B\u53CB\uFF0C\u5723\u8BDE\u5FEB\u4E50\uFF0C\u6211\u795D\u4F60\u65B0\u7684\u4E00\u5E74\u987A\u5FC3\u53C8\u81EA\u5728\u3002","\u78B0\u4E0A\u96BE\u4E8B\u5C3D\u7BA1\u627E\u6211\uFF0C\u670B\u53CB\u4E4B\u95F4\u4F60\u4E0D\u7528\u5BA2\u6C14\u3002"]},default:{past:["\u6709\u53E5\u8BDD\uFF0C\u60F3\u4EB2\u53E3\u8BF4\u7ED9\u4F60\u542C\u3002","\u5199\u5230\u4F60\u7684\u540D\u5B57\uFF0C\u6211\u505C\u4E86\u4E00\u4F1A\u513F\u3002"],bridge:["\u6211\u628A\u949F\u62E8\u6162\u4E86\u4E00\u70B9\uFF0C\u53EA\u6162\u4E86\u4E00\u79D2\u3002","\u5FEB\u5230\u96F6\u70B9\u4E86\u3002\u8FD8\u6709\u4E00\u79D2\uFF0C\u5148\u522B\u8D70\u3002"],wish:["\u65B0\u7684\u4E00\u5E74\uFF0C\u6211\u60F3\u591A\u542C\u4F60\u8BF4\u8BF4\u5E73\u5E38\u7684\u5C0F\u4E8B\u3002","\u7B49\u4E0B\u4E00\u4E2A\u5723\u8BDE\uFF0C\u6211\u8FD8\u60F3\u4EB2\u53E3\u795D\u4F60\u5FEB\u4E50\u3002"],note:["\u5723\u8BDE\u5FEB\u4E50\uFF0C\u6211\u613F\u4F60\u4ECA\u665A\u5FC3\u91CC\u8F7B\u677E\uFF0C\u7761\u5F97\u5B89\u7A33\u3002","\u6211\u76FC\u4F60\u5F80\u540E\u7684\u6BCF\u4E00\u5929\uFF0C\u90FD\u6709\u4E00\u4EF6\u503C\u5F97\u671F\u5F85\u7684\u5C0F\u4E8B\u3002"]}};var Uf=["past","wish","keep","like","dislike","avoid"],j2=["heart","hug","wish","question"],lm=["town","library","coast"],cm=["winter","aurora","dawn"],Of=["book","umbrella","train","sea","coffee","flower","star"],K2=["wide","rail","pair","lamp","tree","bench","window"],Nf=i=>i.split("\uFF1B").filter(Boolean),Q2=/约好.{0,12}(?:去|一起|看)|想约|想请|想回|想抱|想问|下次|改天|有机会|要是能|总有一天|希望|打算|盼着|明年|还没去|许愿|想一起|想去|想看/,om=/去年|前年|那年|那天|上次|当时|曾经|后来|过一次|看了|去过|毕业前|认识了|第一次见/,Ff=/没去过|没看过|从没|并没去|不曾|从未|没能去|不是在|并不是|本来想|只是说说/;function tb(i,t){let e=No(i),n=Object.fromEntries(Uf.map(a=>[a,Nf(e[a])]));for(let a of[...n.past])Q2.test(a)&&!om.test(a)&&(n.past.splice(n.past.indexOf(a),1),n.wish.push(a));let s=t&&typeof t=="object"&&Object.keys(t).length===6&&Uf.every(a=>typeof t[a]=="string"&&Nf(t[a]).every(l=>i.includes(l))),r={};if(s)for(let a of Uf)for(let l of Nf(t[a])){if(n[a].find(u=>u.includes(l))){r[a]??(r[a]=l);continue}let h=n.past.find(u=>u.includes(l));!h||om.test(h)||Ff.test(h)||(a==="wish"&&/等|要|能|吧|可不可以|一起|愿|盼|想|会|去吗|好不好/.test(h)||a==="like"&&/心头好|钟情|偏向|中意|着迷/.test(h)||a==="dislike"&&/避开|绕开|不碰|接受不了/.test(h)||a==="keep"&&/原来|还是那|照原|一如既往/.test(h)||a==="avoid"&&/免了|避开|不出现|省去/.test(h))&&(n.past.splice(n.past.indexOf(h),1),n[a].push(h),r[a]??(r[a]=l))}n.past=n.past.filter(a=>!Ff.test(a)),n.wish=n.wish.filter(a=>!Ff.test(a));let o=[...n.dislike,...n.avoid].join("\uFF1B");return{...n,marked:r,blocked:o}}function eb(i,t){let e=/室友|舍友|好友|朋友|友情|同桌|闺蜜|同学|兄弟|伙伴|发小|挚友|姐妹/.test(i.replace(/[男女]朋友/g,""))||/表白|告白|恋爱|暧昧|浪漫|情侣|爱意/.test(t.blocked),n=/异地|远距离|两座城|分隔|分开|分别|毕业后|离别|想念|重逢|好久没见/.test(t.past.join(" ")),s=/难过|低落|失落|失意|沮丧|压力|辛苦|疲惫|很累|安慰/.test(t.past.join(" "));return{friendly:e,distance:n,comfort:s}}var Th={library:/图书馆|书店|借书|阅览室|书架|自习室/,coast:/海边|海岸|大海|看海|听海|海风|海滩|沙滩|灯塔|海上|海浪|帆船|海岛|潮声/,train:/列车|火车|高铁|动车|地铁|站台|车站|末班车|车票|月台/,coffee:/咖啡|拿铁|摩卡|热可可|热巧克力|奶茶/,rain:/下(?:着|起|了)?(?:小|大)?雨|雨[夜天中声季]|雨伞|撑伞|淋雨|躲雨|大雨|细雨|暴雨/,campus:/校园|学校|教室|操场|宿舍|上课|自习|复习|校门/,home:/家门|到家|回家|家里|团圆|家人|爸妈/,walk:/路灯|街灯|街角|散步|小路|长椅|走路/,snow:/下雪|雪地|雪人|初雪|飘雪|雪花|看雪|大雪|落雪/},hm={library:"book",campus:"book",rain:"umbrella",coast:"sea",train:"train",coffee:"coffee"},kf={book:/书本|书籍|书架|图书馆/,umbrella:/雨伞|伞|下雨|雨天/,train:/列车|车票|火车|车站|高铁/,sea:/海边|看海|大海|帆船|灯塔/,coffee:/咖啡|热可可|奶茶/,flower:/玫瑰|鲜花|花束/,star:/礼盒|星星/};function nb(i,t){return Object.keys(Th).find(e=>Th[e].test(i)&&!Th[e].test(t)&&!kf[hm[e]]?.test(t))}function ib(i,t,e){let n=cm.filter(r=>!{winter:/冬夜|黑夜/,aurora:/极光/,dawn:/清晨|日出|晨曦/}[r].test(t)),s=/日出|天亮|晨曦|清晨|朝霞/.test(i)?"dawn":/极光/.test(i)?"aurora":e;return n.includes(s)?s:n[0]||"winter"}function sb(i,t,e){let{past:n,wish:s,like:r,blocked:o,marked:a}=i,l=S=>nb(S,o),c=/后来|然后|再后来|之后|毕业|第一次/.test(n.join("")),h=n.filter(l),u=!c&&l(a.past)?h.find(S=>S.includes(a.past)):h[0],d=l(u)||(t.distance?"distance":t.friendly?"friend":"default"),f=h.find(S=>S!==u&&l(S)!==d),g=(t.distance||/毕业|离别|分别|分开|远行/.test(n.join("")))&&!kf.train.test(o),x=l(f)||(g||t.distance?"distance":t.friendly?"friend":d),p=s.find(S=>S.includes(a.wish))||s.find(l)||s[0]||"",m=l(a.wish)||l(p)||l(a.like)||l(r.join(" "))||(t.friendly?"friend":t.distance?"distance":"default"),v=lm.includes(e.site)&&!Th[e.site]?.test(o)?e.site:"town",w=[e.motif,"star","book","coffee",...Of].find(S=>Of.includes(S)&&!kf[S].test(o))||"star";return[d,x,m].map((S,A)=>{let E=[u||"",f||"",p][A],_=S==="train"||A===1&&g&&!f,M=["library","campus"].includes(S)?"library":S==="coast"?"coast":S==="default"?v:"town",y=_?"rail":S==="coast"?"wide":A===1?S==="coffee"||S==="library"?"window":"lamp":S==="coffee"?"window":A===2?"pair":"wide",b=_?"train":hm[S]||w,T=ib(E,o,A===2?"dawn":e.sky||"winter");return{theme:S,site:M,shot:y,sky:T,motif:b,text:""}})}var Eh={\u9152\u7EA2:"#8e243d",\u67A3\u7EA2:"#973f45",\u7816\u7EA2:"#af4537",\u7C89\u7EA2:"#d892ae",\u73AB\u7EA2:"#b53163",\u6DF1\u7EA2:"#a22936",\u85CF\u84DD:"#213a66",\u6D45\u84DD:"#8acbfa",\u5929\u84DD:"#6fbde9",\u6DF1\u84DD:"#245181",\u6D77\u84DD:"#216794",\u96FE\u84DD:"#80a6bb",\u58A8\u7EFF:"#165647",\u677E\u7EFF:"#177868",\u8584\u8377\u7EFF:"#70cfa9",\u7C73\u767D:"#ffefcb",\u5976\u767D:"#fff2dc",\u7EA2:"#d53539",\u84DD:"#337fbc",\u7EFF:"#23866b",\u9752:"#36afa9",\u6A59:"#ef8d36",\u6A58:"#ef8d36",\u9EC4:"#f6bf47",\u91D1:"#e6ad42",\u7C89:"#d892ae",\u7D2B:"#9371c4",\u767D:"#fdf6e7",\u9ED1:"#252334",\u7070:"#89899a",\u68D5:"#754426"},um=Object.keys(Eh).join("|"),rb=new RegExp("("+um+")(?:\u8272)?(?:\u7684)?(?:\u7F8A\u6BDB|\u6BDB\u7EBF|\u9488\u7EC7)?(\u56F4\u5DFE|\u56F4\u8116|\u5916\u5957|\u5927\u8863|\u5934\u53D1|\u957F\u53D1|\u77ED\u53D1)","g"),am={scarf:/围巾|围脖/,coat:/大衣|外套/,hair:/头发|发色/,hat:/帽/,style:/发型|头发/};function wh(i){let t=i.match(/左边|右边|左侧|右侧|我(?!们)|她|他|你/g)?.at(-1);return["\u5DE6\u8FB9","\u5DE6\u4FA7","\u6211"].includes(t)?0:1}function ob(i,t){let e=[{},{}],n=i.keep.filter(o=>/不|别|保持|照旧|原样|保留/.test(o)).join(" ");function s(o,a,l){return t.looks?.[o]?.[a]!=null||e[o][a]||am[a].test(n)||/造型|装扮|衣着|衣服/.test(n)||am[a].test(i.blocked)?!1:(e[o][a]=l,!0)}function r(o){return!Object.keys(Eh).some(a=>o.includes(a)&&i.blocked.includes(a))}for(let o of[...i.like,...i.past,...i.wish]){for(let a of o.matchAll(rb)){let l=/围/.test(a[2])?"scarf":/发/.test(a[2])?"hair":"coat";r(a[1])&&s(wh(o.slice(0,a.index)),l,Eh[a[1]])}/贝雷帽|毛线帽/.test(o)&&s(wh(o),"hat",o.includes("\u8D1D\u96F7\u5E3D")?"beret":"knit"),/长发|短发|丸子头/.test(o)&&s(wh(o),"style",o.includes("\u4E38\u5B50\u5934")?"bun":o.includes("\u957F\u53D1")?"long":"short")}for(let o of[i.marked.like,...i.like].filter(Boolean)){let a=o.match(new RegExp("("+um+")\u8272?(?:$|\u3001|\u548C|\u7CFB|\u8C03)"))?.[1];a&&r(a)&&s(wh(o),"coat",Eh[a])}return e}function ab(i,t,e,n){if(j2.includes(e)&&e!=="heart")return e;if(n?.length)return"heart";let s=i.wish.join(" ");return t.friendly||/想问|想约|可不可以|好不好|吗/.test(s)?"question":/抱住|拥抱|抱一抱|抱抱/.test(s)&&!/抱/.test(i.blocked)?"hug":s?"wish":t.distance&&!/抱/.test(i.blocked)?"hug":"heart"}function lb(i,t,e,n,s){let r=t.past.join(" "),o=t.wish.join(" "),[a,l,c]=i.map(m=>m.theme),h=(m,v)=>s%2?v:m,u=(m,v)=>h(...rm[m][v]),d=u(a,"past"),f=u(l,"bridge"),g=u(c,"wish"),x=u(e.friendly?"friend":c,"note");a==="library"&&/认识|初见|相识|第一次见/.test(r)?d=h("\u4E00\u63D0\u8D77\u56FE\u4E66\u9986\uFF0C\u5C31\u60F3\u8D77\u521A\u8BA4\u8BC6\u4F60\u7684\u65F6\u5019\u3002","\u8FD8\u8BB0\u5F97\u5417\uFF1F\u6211\u4EEC\u7684\u6545\u4E8B\uFF0C\u662F\u4ECE\u56FE\u4E66\u9986\u5F00\u59CB\u7684\u3002"):a==="library"&&(/门口/.test(r)&&/说去|约好|说要/.test(r)&&/一次|一回/.test(r)?d=h("\u8BF4\u4E86\u90A3\u4E48\u591A\u6B21\u53BB\u770B\u4E66\uFF0C\u5012\u662F\u95E8\u53E3\u90A3\u4E00\u9762\u6700\u6E05\u695A\u3002","\u56FE\u4E66\u9986\u95E8\u53E3\u90A3\u4E00\u9762\uFF0C\u6211\u8BB0\u5230\u73B0\u5728\u3002"):/复习|自习/.test(r)?d=h("\u4E00\u60F3\u5230\u590D\u4E60\uFF0C\u5C31\u60F3\u8D77\u548C\u4F60\u53BB\u56FE\u4E66\u9986\u7684\u65E5\u5B50\u3002","\u56FE\u4E66\u9986\u91CC\u4E00\u8D77\u590D\u4E60\u7684\u65E5\u5B50\uFF0C\u73B0\u5728\u5012\u6709\u70B9\u60F3\u5FF5\u4E86\u3002"):d=h("\u56FE\u4E66\u9986\u90A3\u4E00\u9875\uFF0C\u6211\u4E00\u76F4\u820D\u4E0D\u5F97\u7FFB\u7BC7\u3002","\u4E00\u63D0\u8D77\u56FE\u4E66\u9986\uFF0C\u6211\u5C31\u60F3\u8D77\u4F60\u3002")),a==="rain"&&/初见|第一次见/.test(r)&&(d=h("\u7B2C\u4E00\u6B21\u89C1\u4F60\u90A3\u5929\u7684\u96E8\uFF0C\u6211\u4E00\u76F4\u8BB0\u5F97\u3002","\u4E00\u542C\u89C1\u96E8\u58F0\uFF0C\u5C31\u60F3\u8D77\u6211\u4EEC\u521D\u6B21\u89C1\u9762\u90A3\u5929\u3002")),l==="coast"&&/日出|朝阳/.test(r)?f=h("\u540E\u6765\u4E00\u8D77\u770B\u7684\u90A3\u573A\u6D77\u4E0A\u65E5\u51FA\uFF0C\u6211\u60F3\u518D\u770B\u4E00\u904D\u3002","\u6D77\u8FB9\u90A3\u6B21\u65E5\u51FA\uFF0C\u8C22\u8C22\u4F60\u966A\u6211\u770B\u3002"):l==="train"&&/没赶上|错过|没坐上/.test(r)?f=h("\u90A3\u8D9F\u6CA1\u8D76\u4E0A\u7684\u8F66\uFF0C\u5012\u8BA9\u6211\u8BB0\u4E86\u597D\u4E45\u3002","\u60F3\u8D77\u6765\u4E86\uFF0C\u90A3\u6B21\u6211\u4EEC\u6CA1\u8D76\u4E0A\u8F66\u3002"):i[1].shot==="rail"&&/毕业/.test(r)?f=/不同的城市|各奔东西|分开|异地/.test(r)?h("\u6BD5\u4E1A\u4EE5\u540E\uFF0C\u6211\u4EEC\u7684\u65E5\u5B50\u5C31\u5206\u5728\u4E86\u4E24\u5EA7\u57CE\u3002","\u6BD5\u4E1A\u90A3\u5E74\u5206\u5F00\u4EE5\u540E\uFF0C\u6211\u5E38\u5E38\u60F3\uFF0C\u4E0B\u4E00\u6B21\u89C1\u9762\u4F1A\u5728\u54EA\u513F\u3002"):h("\u6BD5\u4E1A\u90A3\u4E00\u9875\uFF0C\u5148\u66FF\u6211\u6298\u4E2A\u89D2\u5427\u3002","\u4E00\u8BF4\u5230\u6BD5\u4E1A\uFF0C\u5C31\u5E0C\u671B\u65F6\u95F4\u8D70\u5F97\u6162\u4E00\u70B9\u3002"):i[1].shot==="rail"&&e.distance&&(f=h("\u8981\u662F\u8FD9\u8D9F\u8F66\u80FD\u5F00\u5230\u4F60\u90A3\u91CC\u5C31\u597D\u4E86\u3002","\u9694\u5F97\u518D\u8FDC\uFF0C\u4E5F\u60F3\u4EB2\u53E3\u8DDF\u4F60\u8BF4\u4E00\u58F0\u5723\u8BDE\u5FEB\u4E50\u3002")),c==="coast"&&/海|灯塔/.test(o)&&(g=h("\u7B49\u6211\u4EEC\u89C1\u9762\uFF0C\u4E00\u8D77\u53BB\u770B\u6D77\u5427\u3002","\u6709\u4E00\u5929\uFF0C\u6211\u60F3\u548C\u4F60\u5E76\u80A9\u7AD9\u5728\u6D77\u8FB9\u3002"),x=h("\u60F3\u628A\u4E0B\u4E00\u58F0\u5723\u8BDE\u5FEB\u4E50\uFF0C\u7559\u5230\u6D77\u8FB9\u5F53\u9762\u8BF4\u3002","\u53BB\u770B\u6D77\u90A3\u5929\uFF0C\u6211\u60F3\u6BD4\u4F60\u65E9\u5230\u4E00\u4F1A\u513F\u3002")),c==="library"&&/图书馆/.test(o)&&(g=h(a==="library"?"\u4E0B\u6B21\uFF0C\u4E00\u8D77\u56DE\u56FE\u4E66\u9986\u5427\u3002":"\u4E0B\u6B21\uFF0C\u4E00\u8D77\u53BB\u56FE\u4E66\u9986\u5427\u3002","\u4E0B\u6B21\u53BB\u56FE\u4E66\u9986\uFF0C\u6211\u4EEC\u4E00\u8D77\u6311\u672C\u4E66\u5427\u3002"),x=h("\u5723\u8BDE\u5FEB\u4E50\u3002\u60F3\u8BFB\u54EA\u672C\u4E66\uFF1F\u6211\u5E2E\u4F60\u627E\u3002","\u4E0B\u6B21\u4E00\u8D77\u53BB\u56FE\u4E66\u9986\uFF0C\u6211\u60F3\u542C\u4F60\u5FF5\u4E00\u6BB5\u3002"));let p=(o+"\uFF1B"+t.like.join("\uFF1B")).match(/热可可|热巧克力|奶茶|拿铁|摩卡/)?.[0];return c==="coffee"&&p&&(g=h("\u627E\u4E2A\u4E0D\u8D76\u65F6\u95F4\u7684\u4E0B\u5348\uFF0C\u4E00\u8D77\u559D\u676F"+p+"\u5427\u3002","\u7B49\u4F60\u6709\u7A7A\uFF0C\u6211\u4EEC\u4E00\u8D77\u559D\u676F"+p+"\u5427\u3002"),x=h("\u54EA\u5929\u6709\u7A7A\uFF1F\u6211\u8BF7\u4F60\u559D"+p+"\uFF0C\u6162\u6162\u804A\u3002","\u5723\u8BDE\u5FEB\u4E50\u3002\u4E0B\u6B21\u559D"+p+"\uFF0C\u4F60\u6311\u65E5\u5B50\u597D\u4E0D\u597D\uFF1F")),e.comfort&&c==="default"&&(x=h("\u5723\u8BDE\u5FEB\u4E50\u3002\u4ECA\u5929\u5148\u6B47\u4E00\u6B47\uFF0C\u60F3\u8BF4\u8BDD\u7684\u65F6\u5019\u6211\u5728\u3002","\u8FD9\u4E2A\u51AC\u5929\uFF0C\u613F\u4F60\u4E5F\u80FD\u6709\u4E2A\u4EC0\u4E48\u90FD\u4E0D\u7528\u5FD9\u7684\u4E0B\u5348\u3002")),n==="question"&&!x.includes("\uFF1F")&&(x=e.friendly?h("\u5723\u8BDE\u5FEB\u4E50\uFF01\u6700\u8FD1\u6709\u4EC0\u4E48\u597D\u73A9\u7684\u4E8B\uFF0C\u8BB2\u7ED9\u6211\u542C\u542C\uFF1F","\u54EA\u5929\u6709\u7A7A\uFF0C\u51FA\u6765\u804A\u804A\u8FD1\u51B5\uFF1F"):h("\u60F3\u548C\u4F60\u4E00\u8D77\u8FC7\u7684\u4E0B\u4E00\u4E2A\u5723\u8BDE\uFF0C\u53BB\u54EA\u91CC\u597D\u5462\uFF1F","\u4E0B\u6B21\u89C1\u9762\uFF0C\u60F3\u4E00\u8D77\u505A\u70B9\u4EC0\u4E48\uFF1F")),n==="hug"&&(x=h("\u7B49\u89C1\u9762\u7684\u65F6\u5019\uFF0C\u80FD\u4E0D\u80FD\u5148\u62B1\u6211\u4E00\u4E0B\uFF1F","\u5723\u8BDE\u5FEB\u4E50\u3002\u8FD9\u4E00\u79D2\uFF0C\u60F3\u7ED9\u4F60\u4E00\u4E2A\u62E5\u62B1\u3002")),{texts:[d,f,g],note:x}}function cb(i,t){let e=n=>typeof n=="string"&&n.trim()&&n.length<=48&&!/[\p{Cc}\p{Bidi_Control}\u2028\u2029]/u.test(n);if(!e(i.note))throw new TypeError("Invalid story note");return t.map(({site:n,sky:s,shot:r,motif:o},a)=>{let l=i.texts[a];if(!lm.includes(n)||!cm.includes(s)||!K2.includes(r)||!Of.includes(o)||!e(l))throw new TypeError("Invalid story chapter");return{site:n,sky:s,shot:r,motif:o,text:l}})}function fm(i,{clues:t=null,variant:e=0,design:n={},invite:s="heart",ink:r=[]}={}){let o=typeof i=="string"?i.trim():"",a=tb(o,t),l=eb(o,a),c=sb(a,l,n),h=ab(a,l,s,r),u=lb(c,a,l,h,e);return{chapters:cb(u,c),note:u.note,invite:h,looks:ob(a,n)}}var hb=['xmlns="http://www.w3.org/2000/svg"','width="24"','height="24"','viewBox="0 0 24 24"','fill="none"','stroke="currentColor"','stroke-width="1.4"','stroke-linecap="round"','stroke-linejoin="round"','aria-hidden="true"','focusable="false"'].join(" "),Bf={wide:'<circle cx="4.4" cy="4.6" r="1.5"/><path d="M1.9 19 8.5 6.1l3.5 6.3 2.8-4.7L22.1 19Z"/><path d="M6 11l2.2 1 1.6-1.6 2 1.6"/><path d="m13.4 10.4 1.7 1 1.2-1.3"/>',rail:'<path d="M3.8 16.4V10a1.8 1.8 0 0 1 1.8-1.8h8.8V6.6h5.8v9.8a1.8 1.8 0 0 1-1.8 1.8H5.6a1.8 1.8 0 0 1-1.8-1.8Z"/><path d="M6 8.2V5.9h2.4v2.3"/><path d="M16.2 8.6h2.8v3.2h-2.8Z"/><circle cx="7.2" cy="18" r="1.8"/><circle cx="15.2" cy="18" r="1.8"/><path d="M2.6 19.8h18.8"/>',pair:'<circle cx="7.6" cy="6.6" r="2.4"/><path d="M3.7 20.2v-8.4a3.9 3.9 0 0 1 7.8 0v8.4"/><circle cx="16.4" cy="7.7" r="2.2"/><path d="M13.4 20.2v-7.5a3 3 0 0 1 6 0v7.5"/>',lamp:'<path d="M9 9l1.2-4.2h3.6L15 9Z"/><circle cx="12" cy="6.9" r="1.1"/><path d="M12 4.8V3.4"/><path d="M12 9v11.4"/><path d="M8.8 20.4h6.4"/>',tree:'<path d="M12 6.4 8.6 10.5h1.8l-3.8 3.7h1.9L4.6 18h14.8l-3.9-3.8h1.9L15.4 10.5h-1.8Z"/><path d="M12 18v3"/><path d="M12 2.2c.3 1.1.7 1.5 1.8 1.8-1.1.3-1.5.7-1.8 1.8-.3-1.1-.7-1.5-1.8-1.8 1.1-.3 1.5-.7 1.8-1.8Z"/><circle cx="10.1" cy="12.3" r=".8"/><circle cx="13.4" cy="16.1" r=".8"/>',bench:'<path d="M3 14.5h18v2.3H3Z"/><path d="M5.2 14.5V8.2m13.6 0v6.3"/><path d="M5.2 8.2h13.6"/><path d="M5.2 11h13.6"/><path d="M6 16.8v3.4m12-3.4v3.4"/>',window:'<path d="M5.4 19.2V11a6.6 6.6 0 0 1 13.2 0v8.2"/><path d="M3.4 19.2h17.2"/><path d="M12 4.4v14.8"/><path d="M5.4 12.4h13.2"/>'};function dm(i){let t=typeof i=="string"&&Object.prototype.hasOwnProperty.call(Bf,i)?Bf[i]:Bf.wide;return"<svg "+hb+">"+t+"</svg>"}var De=i=>document.getElementById(i),zf={site:["storySite",{town:"\u5C0F\u9547",library:"\u56FE\u4E66\u9986",coast:"\u6D77\u8FB9\u706F\u5854"}],sky:["storySky",{winter:"\u51AC\u591C",aurora:"\u6781\u5149",dawn:"\u6668\u66E6"}],shot:["storyShot",{wide:"\u5168\u666F",rail:"\u5217\u8F66",pair:"\u4E24\u4E2A\u4EBA",lamp:"\u8DEF\u706F",tree:"\u5723\u8BDE\u6811",bench:"\u957F\u6905",window:"\u7A97\u8FB9"}],motif:["storyMotif",{book:"\u4E66\u672C",umbrella:"\u96E8\u4F1E",train:"\u8F66\u7968",sea:"\u5E06\u8239",coffee:"\u70ED\u996E",flower:"\u73AB\u7470",star:"\u793C\u76D2"}]},ub={heart:"\u534A\u9897\u5FC3",hug:"\u62E5\u62B1",wish:"\u613F\u671B",question:"\u95EE\u9898"},fb={scarf:"\u56F4\u5DFE",coat:"\u5927\u8863",hair:"\u53D1\u8272",style:"\u53D1\u578B",hat:"\u5E3D\u5B50"},Fo=De("storyText"),Er=De("storyNote"),pm=De("storyTabs"),$n=De("storyboard"),Ar=De("storyLook"),Za=De("storyInvite"),Cr=i=>De("storyStatus").textContent=i,db=(i,t)=>i.map((e,n)=>({...t[n],...e}));function mm(i,t,{get:e,apply:n,restore:s}){let r,o,a,l,c,h,u,d;for(let[_,[M,y]]of Object.entries(zf)){for(let[b,T]of Object.entries(y))De(M).add(new Option(T,b));De(M).onchange=()=>{o.chapters[a][_]=De(M).value,x()}}function f(){cancelAnimationFrame(h),h=requestAnimationFrame(()=>{if(!$n.open)return;let _={...r.custom};Ar.checked&&(_.looks=_.looks.map((M,y)=>({...M,...o.looks[y]}))),i.storyFrame(De("storyStill"),o.chapters[a],_)})}function g(){let _=Fo.value.replace(/[\p{Cc}\p{Bidi_Control}\u2028\u2029]+/gu," ").trim();o.chapters[a].text=_,De("storySubtitle").textContent=_,Fo.setCustomValidity(/[^\s\p{Default_Ignorable_Code_Point}]/u.test(_)?"":"\u7ED9\u8FD9\u4E00\u5E55\u7559\u4E00\u53E5\u8BDD\u5427\u3002")}Fo.oninput=g,Er.oninput=()=>{o.note=Er.value.trim(),Er.setCustomValidity(o.note?"":"\u8BF7\u7559\u4E00\u53E5\u8BDD\u3002")},Ar.onchange=f;function x(){let _=o.chapters[a];for(let[y,[b]]of Object.entries(zf))De(b).value=_[y];Fo.value=_.text,g();let M=o.chapters.map(({shot:y,site:b},T)=>{let R=document.createElement("button");R.setAttribute("aria-pressed",T===a),R.innerHTML=dm(y);let D=document.createElement("span");return D.textContent="0"+(T+1)+" \xB7 "+(b==="coast"?"\u6D77\u8FB9":zf.site[1][b]),R.append(D),R.onclick=()=>{Fo.reportValidity()&&(a=T,x(),pm.children[a].focus({preventScroll:!0}))},R});pm.replaceChildren(...M),f()}function p(_,M,y){_.checked=!!M&&y,_.parentElement.hidden=!M,_.nextElementSibling.textContent=M}function m({acceptLook:_=!0,acceptInvite:M=!0}={}){let y=[];o.looks.forEach((b,T)=>{for(let R of Object.keys(b))y.push((T?"\u53F3\u8FB9\u7684":"\u5DE6\u8FB9\u7684")+fb[R])}),p(Ar,y.length?"\u8C03\u6574"+y.join("\u3001"):"",_),p(Za,o.invite===r.invite?"":"\u628A\u9080\u7EA6\u6362\u6210\u300C"+ub[o.invite]+"\u300D",M),Er.value=o.note,Er.oninput(),De("storyUndo").hidden=!l,De("storyClear").hidden=!r.chapters.length,De("storyAgain").textContent=r.chapters.length&&!l?"\u91CD\u65B0\u7F16\u6392":"\u6362\u4E00\u7248",x()}function v(){let{memory:_,design:M,invite:y,ink:b}=r,T=fm(_,{design:M,invite:y,ink:b,variant:d,clues:u});return r.note&&(T.note=r.note),r.chosen&&(T.invite=r.invite),T}function w(){return{story:o,index:a,clues:u,variant:d,acceptLook:Ar.checked,acceptInvite:Za.checked}}function S(_,M){l=w(),u=_,d=M;let y=v();o.edited&&(y.note=o.note),y.edited=o.edited,o=y,a=0,m({acceptLook:Ar.parentElement.hidden||Ar.checked,acceptInvite:Za.parentElement.hidden||Za.checked})}Er.addEventListener("input",()=>{o.edited=!0});function A(){let _=t.configured();De("storyRead").textContent="\u628A\u56DE\u5FC6\u53D1\u7ED9 "+_+" \u7F16\u6392",De("storyRead").hidden=!!c||!_,De("storySettings").disabled=!!c,De("storyCancel").hidden=!c,$n.querySelector(".story-grid").inert=!!c,$n.querySelector(".story-finish").inert=!!c}function E(){c?.abort(),c=null,A(),Cr("")}return De("storySettings").onclick=()=>t.open(!0),De("director").addEventListener("close",()=>{$n.open&&A()}),De("storyCancel").onclick=E,De("storyRead").onclick=async()=>{if(c)return;if(!r.memory){Cr("\u8BF7\u5148\u56DE\u5230\u4FE1\u91CC\u5199\u4E0B\u56DE\u5FC6\u3002");return}let _=c=new AbortController;A(),Cr("\u6B63\u5728\u8BFB\u8FD9\u6BB5\u56DE\u5FC6\u2026");try{let M=await t.extract(r.memory,_.signal);if(c!==_||!$n.open)return;S(M,0),Cr("\u5DF2\u6309\u539F\u6587\u91CD\u65B0\u7F16\u6392\u3002")}catch(M){c===_&&$n.open&&Cr((M.name==="TimeoutError"?"\u7B49\u5F85\u8D85\u65F6\u3002":"\u6CA1\u6709\u8BFB\u5230\u53EF\u7528\u7684\u7EBF\u7D22\u3002")+"\u539F\u65B9\u6848\u8FD8\u5728\u3002")}finally{c===_&&(c=null,A())}},De("storyAgain").onclick=()=>{S(u,d+1),Cr("")},De("storyUndo").onclick=()=>{let _=l;_&&(l=w(),{story:o,index:a,clues:u,variant:d}=_,m(_),Cr(""))},De("storyClear").onclick=()=>{n({chapters:[]}),$n.close()},De("storyApply").onclick=()=>{if(c||!Fo.reportValidity()||!Er.reportValidity())return;let _={chapters:o.chapters,note:o.note};Za.checked&&(_.invite=o.invite),Ar.checked&&(_.looks=db(r.design.looks,o.looks)),n(_),$n.close()},$n.addEventListener("cancel",E),$n.addEventListener("close",()=>{$n.open||(cancelAnimationFrame(h),E(),l=o=r=u=null,s())}),()=>{r=e(),l=u=null,d=a=0,o=v(),r.chapters.length&&(o.chapters=structuredClone(r.chapters),o.invite=r.invite,o.looks=[{},{}]),De("storyTitle").textContent=o.chapters.length===3?"\u6211\u4EEC\u7684\u4E09\u5E55":"\u6211\u4EEC\u7684\u6545\u4E8B",$n.showModal(),$n.scrollTop=0,A(),m()}}Sh();var Ah=[["library","book",/图书馆|圖書館|书店|书架|阅览室|借书|还书|自习室|library|bookstore/i,["\u56FE\u4E66\u9986\u5FEB\u5173\u95E8\u4E86\u3002\u6211\u5728\u95E8\u53E3\u7B49\u4F60\u3002","\u7ED9\u4F60\u5939\u4E86\u5F20\u96EA\u82B1\u4E66\u7B7E\u3002\u7FFB\u5230\u54EA\u4E00\u9875\u4E86\uFF1F","\u4F60\u4E00\u7FFB\u9875\uFF0C\u6211\u5C31\u5FCD\u4E0D\u4F4F\u62AC\u5934\u770B\u4F60\u3002"]],["umbrella","umbrella",/伞|傘|下雨|小雨|大雨|雨天|雨夜|淋雨|躲雨|雨季|雨声|雨中|雨滴|暴雨|雨巷|rain|umbrella/i,["\u8FD8\u662F\u90A3\u628A\u4F1E\u3002\u518D\u6324\u4E00\u6324\uFF1F","\u4E0A\u6B21\u4E00\u8D77\u6491\u4F1E\u662F\u4E0B\u96E8\uFF0C\u8FD9\u6B21\u662F\u4E0B\u96EA\u3002","\u5176\u5B9E\u96E8\u65E9\u505C\u4E86\u3002\u6211\u6CA1\u820D\u5F97\u6536\u4F1E\u3002"]],["train","train",/列车|火车|高铁|动车|地铁|站台|月台|车站|车票|末班车|电车|绿皮车|train|railway|subway/i,["\u9760\u7A97\u7684\u5EA7\u4F4D\u7559\u7ED9\u4F60\u4E86\u3002\u6211\u5750\u4F60\u65C1\u8FB9\u3002","\u8FD8\u6709\u4E24\u5206\u949F\u624D\u5F00\u8F66\u3002\u518D\u62B1\u4E00\u4F1A\u513F\u5427\u3002","\u8F66\u7A97\u4E0A\u7684\u96FE\u6563\u4E86\uFF0C\u90A3\u534A\u9897\u5FC3\u8FD8\u5728\u3002"]],["sea","sea",/海边|海岸|大海|海滩|海风|海面|海浪|海鸥|海上|沙滩|潮汐|灯塔|看海|沿海|听海|浪花|贝壳|海岛|海水|沙岸|^海$|ocean|beach|seaside/i,["\u4E0B\u6B21\u53BB\u6D77\u8FB9\uFF0C\u6211\u5E26\u70ED\u8336\u3002\u4F60\u5E26\u6211\u53BB\u6361\u8D1D\u58F3\u3002","\u6D77\u8FB9\u4E0B\u96EA\u4E86\u3002\u56F4\u5DFE\u5206\u4F60\u4E00\u534A\u3002","\u90A3\u5929\u6D77\u98CE\u771F\u5927\uFF0C\u5408\u7167\u91CC\u6211\u4EEC\u90FD\u772F\u7740\u773C\u775B\u3002"]],["coffee","coffee",/咖啡|拿铁|卡布奇诺|美式|摩卡|奶茶|热可可|可可粉|热巧|奶咖|茶馆|热饮|latte|mocha|coffee|café|cafe/i,["\u9760\u7A97\u7684\u4F4D\u5B50\uFF0C\u4E24\u676F\u70ED\u7684\u3002\u7B49\u4F60\u3002","\u5929\u51B7\uFF0C\u7ED9\u4F60\u70B9\u4E86\u70ED\u53EF\u53EF\u3002\u5C0F\u53E3\u559D\uFF0C\u8FD8\u70EB\u5462\u3002","\u90A3\u5929\u804A\u5230\u5496\u5561\u90FD\u51C9\u4E86\uFF0C\u8FD8\u662F\u6CA1\u804A\u5B8C\u3002"]],["flower","flower",/鲜花|玫瑰|雏菊|向日葵|满天星|郁金香|百合|栀子|樱花|桂花|牵牛花|茉莉|牡丹|绣球|蔷薇|花束|花园|花店|花海|送花|开花|买花|种花|捧花|朵花|束花|^花$|flower|roses?/i,["\u4F60\u559C\u6B22\u7684\u82B1\uFF0C\u4ECA\u5929\u7EC8\u4E8E\u4E70\u5230\u4E86\u3002","\u4E70\u82B1\u56DE\u6765\u7684\u8DEF\u4E0A\uFF0C\u4E0B\u4E86\u7B2C\u4E00\u573A\u96EA\u3002","\u4F60\u9001\u7684\u90A3\u679D\u82B1\uFF0C\u8FD8\u5939\u5728\u6211\u4E66\u91CC\u3002"]],["campus","book",/学校|上课|下课|校园|教室|放学|校门|操场|教学楼|大学|食堂|宿舍|晚自习|同桌|毕业|考试|复习|课本|读书|看书|笔记|campus|school|classroom/i,["\u4E0B\u8BFE\u53BB\u64CD\u573A\u770B\u96EA\uFF1F\u4ECA\u5929\u591A\u8D70\u4E00\u5708\u5427\u3002","\u4E0B\u8BFE\u8DD1\u90A3\u4E48\u5FEB\uFF0C\u7EB8\u6761\u8FD8\u6CA1\u9012\u7ED9\u4F60\u5462\u3002","\u4E00\u773C\u5C31\u8BA4\u51FA\u4E86\u4F60\u3002\u5728\u6821\u95E8\u53E3\u4F7F\u52B2\u6325\u624B\u7684\u90A3\u4E2A\u3002"]],["scarf","star",/围巾|圍巾|手套|毛线|毛衣|织围|scarf|mittens/i,["\u9760\u8FD1\u70B9\uFF0C\u4E00\u6761\u56F4\u5DFE\u591F\u4E24\u4E2A\u4EBA\u56F4\u3002","\u56F4\u5DFE\u7EC7\u957F\u4E86\u3002\u89C1\u9762\u7ED9\u4F60\u591A\u7ED5\u4E00\u5708\u3002","\u7FFB\u51FA\u65E7\u56F4\u5DFE\u4E00\u770B\uFF0C\u4E0A\u56DE\u4F60\u6253\u7684\u7ED3\u8FD8\u5728\u3002"]],["fireworks","star",/烟花|焰火|跨年|新年|倒数|倒计时|fireworks/i,["\u5012\u6570\u7684\u65F6\u5019\u7AD9\u6211\u65C1\u8FB9\u5427\u3002\u6570\u5230\u4E00\uFF0C\u6211\u5C31\u56DE\u5934\u3002","\u8FD8\u591A\u4E00\u79D2\u3002\u5FEB\u8BB8\u613F\uFF0C\u6211\u4E0D\u5077\u542C\u3002","\u90A3\u665A\u70DF\u82B1\u4EC0\u4E48\u6837\u6211\u6CA1\u770B\u6E05\uFF0C\u5149\u987E\u7740\u5077\u770B\u4F60\u4E86\u3002"]],["distance","train",/异地|远方|相隔|很远|想念|想你|分别|离别|见不到|重逢|机场|航班|机票|长途|时差|千里|distance|airport/i,["\u4E0B\u6B21\u89C1\u9762\uFF0C\u62B1\u4E45\u4E00\u70B9\u5427\u3002","\u4E24\u8FB9\u90FD\u4E0B\u96EA\u4E86\u3002\u8981\u662F\u6211\u4EEC\u4F4F\u5BF9\u95E8\u5C31\u597D\u4E86\u3002","\u8FD9\u91CC\u4E0B\u96EA\u4E86\u3002\u4F60\u90A3\u8FB9\u5462\uFF1F"]],["cat","star",/小猫|猫咪|猫猫|橘猫|流浪猫|撸猫|喵|猫爪|小貓|貓咪|kitten/i,["\u7A97\u8FB9\u5750\u5F97\u4E0B\u6211\u4EEC\u4FE9\uFF0C\u8FD8\u80FD\u7ED9\u732B\u7559\u4E2A\u4F4D\u7F6E\u3002","\u732B\u5148\u8E29\u4E86\u96EA\u3002\u5C0F\u5C0F\u7684\u4E00\u6392\u811A\u5370\uFF0C\u62CD\u7ED9\u4F60\u770B\u3002","\u8FD8\u8BB0\u5F97\u5417\uFF1F\u4F60\u5728\u90A3\u4E2A\u5899\u89D2\u8E72\u4E0B\uFF0C\u8DDF\u5C0F\u732B\u8BF4\u665A\u5B89\u3002"]],["dog","star",/小狗|狗狗|遛狗|柴犬|金毛|狗子|柯基|小犬|puppy/i,["\u5723\u8BDE\u591C\u4E00\u8D77\u905B\u72D7\u5427\u3002\u6211\u5DE6\u624B\u7275\u7EF3\uFF0C\u53F3\u624B\u7275\u4F60\u3002","\u5C0F\u72D7\u4E00\u7ED5\u5708\uFF0C\u7275\u5F15\u7EF3\u5C31\u628A\u6211\u4FE9\u62F4\u4E00\u8D77\u4E86\u3002","\u770B\u89C1\u96EA\u5730\u4E0A\u7684\u722A\u5370\uFF0C\u53C8\u60F3\u548C\u4F60\u53BB\u905B\u72D7\u4E86\u3002"]],["cinema","star",/电影|电影院|首映|放映|散场|银幕|影院|movie|cinema/i,["\u5723\u8BDE\u591C\u90A3\u573A\u7535\u5F71\uFF0C\u966A\u6211\u5750\u5230\u5B57\u5E55\u653E\u5B8C\u5427\u3002","\u90A3\u665A\u7535\u5F71\u8FD8\u6709\u4E2A\u5F69\u86CB\u3002\u8D70\u51FA\u5F71\u9662\uFF0C\u96EA\u521A\u597D\u843D\u4E0B\u6765\u3002","\u7ED3\u5C3E\u5FD8\u4E86\u3002\u8BB0\u5F97\u4F60\u7B11\u5F97\u80A9\u8180\u76F4\u6296\u3002"]],["home","star",/家里|回家|爸妈|爸爸|妈妈|奶奶|爷爷|外婆|外公|团圆|家人|故乡|home|family/i,["\u6211\u4E89\u53D6\u5929\u9ED1\u524D\u5230\u5BB6\u3002\u665A\u4E0A\u4E00\u8D77\u5403\u70ED\u6C64\u9762\u5427\u3002","\u628A\u661F\u661F\u6302\u5728\u7A97\u8FB9\u5427\u3002\u62D0\u8FDB\u5DF7\u5B50\u5C31\u80FD\u770B\u89C1\u3002","\u5230\u697C\u4E0B\u4E86\u3002\u770B\u89C1\u4F60\u7559\u7684\u706F\u4E86\u3002"]],["walk","star",/散步|路灯|小路|过马路|斑马线|街角|长街|牵手|回去的路|walk/i,["\u6162\u70B9\u8D70\u3002\u5230\u4E0B\u4E00\u76CF\u8DEF\u706F\u5E95\u4E0B\uFF0C\u96EA\u770B\u5F97\u66F4\u6E05\u695A\u3002","\u56DE\u53BB\u7ED5\u4E86\u70B9\u8DEF\uFF0C\u6211\u6545\u610F\u7684\u3002\u60F3\u591A\u7275\u4E00\u4F1A\u513F\u4F60\u7684\u624B\u3002","\u90A3\u6761\u5C0F\u8DEF\uFF0C\u54EA\u5757\u7816\u4F1A\u6643\uFF0C\u6211\u8FD8\u8BB0\u5F97\u3002"]],["christmas","star",/圣诞|平安夜|圣誕|聖誕|麋鹿|铃铛|礼物|christmas|xmas/i,["\u4ECA\u5E74\u5723\u8BDE\u6811\u9876\u90A3\u9897\u661F\u4F60\u6765\u6302\uFF0C\u6211\u7ED9\u4F60\u6276\u51F3\u5B50\u3002","\u5148\u522B\u677E\u624B\u3002\u5E73\u5B89\u591C\u8FD8\u6709\u4E00\u79D2\u3002","\u628A\u5BA2\u5385\u7684\u706F\u5173\u4E86\u5427\u3002\u53EA\u7559\u6811\u4E0A\u7684\u5C0F\u706F\u3002"]],["snow","star",/雪|冬天|雪人|冬日|冰面|冬季|snow|winter/i,["\u4E0B\u96EA\u4E86\u3002\u7B2C\u4E00\u4EF6\u4E8B\uFF0C\u60F3\u626F\u626F\u4F60\u7684\u8896\u5B50\u3002","\u7B2C\u4E00\u7247\u96EA\u843D\u4F60\u80A9\u4E0A\u4E86\u3002\u522B\u52A8\uFF0C\u6211\u62CD\u4E00\u5F20\u3002","\u56DE\u53BB\u7684\u65F6\u5019\uFF0C\u6211\u4EEC\u8E29\u7740\u6765\u65F6\u7684\u811A\u5370\u8D70\u3002"]],["star","star",/.*/,["\u4ECA\u665A\u60F3\u6328\u7740\u4F60\u5750\uFF0C\u7B49\u8857\u706F\u4EAE\u8D77\u6765\u3002","\u6211\u5077\u5077\u591A\u62E7\u4E86\u4E00\u683C\u53D1\u6761\u3002\u518D\u966A\u6211\u4E00\u4F1A\u513F\u5427\u3002","\u90A3\u6761\u8857\u53C8\u6302\u4E0A\u706F\u4E86\u3002\u4E00\u8D77\u53BB\u8D70\u8D70\uFF1F"]]],pb={book:"#f4b547",umbrella:"#f87178",train:"#ef7160",sea:"#70dfdb",coffee:"#eba65e",flower:"#fa86a7",star:"#ffbf49"},mb=[[/红|紅|绯|赤|red/i,"#ed4b4d"],[/粉|樱色|pink/i,"#ff91b6"],[/蓝|藍|blue/i,"#76caff"],[/绿|綠|青色|green/i,"#50cf94"],[/紫|薰衣草|purple/i,"#be94ff"],[/橘|橙|orange/i,"#ff883f"],[/黄|金色|gold|yellow/i,"#ffbf49"],[/白|米色|white/i,"#ffefcb"],[/黑|灰色|black|grey|gray/i,"#565376"],[/棕|褐|brown/i,"#b67550"]],gb=[["library umbrella","\u56FE\u4E66\u9986\u95E8\u53E3\u7B49\u4F60\u3002\u4ECA\u5929\u6211\u5E26\u4F1E\u4E86\u3002"],["library snow","\u78B0\u4E86\u78B0\u4F60\u7684\u80F3\u818A\u3002\u5FEB\u770B\uFF0C\u56FE\u4E66\u9986\u5916\u9762\u4E0B\u96EA\u4E86\u3002"],["library scarf","\u56FE\u4E66\u9986\u95E8\u53E3\u98CE\u5927\u3002\u6211\u7ED9\u4F60\u5E26\u4E86\u56F4\u5DFE\u3002"],["campus umbrella","\u4E0B\u8BFE\u5148\u522B\u8D70\u8FDC\u3002\u6211\u5E26\u4E86\u4F1E\uFF0C\u6765\u63A5\u4F60\u3002"],["train sea","\u5750\u706B\u8F66\u53BB\u6D77\u8FB9\u5427\u3002\u60F3\u548C\u4F60\u770B\u96EA\u843D\u8FDB\u6D77\u91CC\u3002"],["train distance","\u8FD9\u6B21\u6765\u63A5\u6211\u5427\u3002\u60F3\u4E00\u4E0B\u8F66\u5C31\u89C1\u5230\u4F60\u3002"],["train coffee","\u4E24\u676F\u70ED\u5496\u5561\uFF0C\u4E24\u4E2A\u9760\u7A97\u7684\u5EA7\u4F4D\u3002\u5750\u6162\u8F66\u53BB\u770B\u96EA\u5427\u3002"],["library coffee","\u56FE\u4E66\u9986\u95E8\u53E3\uFF0C\u8001\u4F4D\u7F6E\u3002\u7ED9\u4F60\u5E26\u4E86\u676F\u70ED\u7684\u3002"],["sea coffee","\u53BB\u6D77\u8FB9\u559D\u676F\u5496\u5561\u5427\u3002\u5750\u5230\u65E5\u843D\u3002"],["train scarf","\u706B\u8F66\u521A\u505C\uFF0C\u6211\u5C31\u8BA4\u51FA\u4E86\u4F60\u90A3\u6761\u56F4\u5DFE\u3002"],["coffee scarf","\u56F4\u5DFE\u4E0A\u7684\u96EA\u8FD8\u6CA1\u5316\u3002\u62FF\u8FD9\u676F\u70ED\u7684\u6696\u6696\u624B\u3002"],["sea scarf","\u6D77\u8FB9\u98CE\u5927\u3002\u9760\u8FC7\u6765\uFF0C\u56F4\u5DFE\u5206\u4F60\u4E00\u534A\u3002"],["sea umbrella","\u4E0B\u56DE\u53BB\u6D77\u8FB9\uFF0C\u5E26\u4E00\u628A\u4F1E\u5C31\u884C\u3002\u4E24\u628A\u79BB\u5F97\u592A\u8FDC\u4E86\u3002"],["umbrella scarf","\u4F1E\u5F52\u6211\u6491\u3002\u56F4\u5DFE\u501F\u6211\u4E00\u534A\uFF1F"],["coffee snow","\u521A\u5439\u6563\u676F\u53E3\u7684\u70ED\u6C14\uFF0C\u5C31\u770B\u89C1\u7A97\u5916\u98D8\u4E0B\u7B2C\u4E00\u7247\u96EA\u3002"],["coffee christmas","\u5723\u8BDE\u591C\u53BB\u559D\u62FF\u94C1\u5427\u3002\u6BD4\u6BD4\u8C01\u7684\u5976\u6CE1\u80E1\u5B50\u66F4\u767D\u3002"],["train snow","\u8F66\u7A97\u5916\u4E0B\u96EA\u4E86\u3002\u5230\u4E0B\u4E00\u7AD9\uFF0C\u80FD\u4E0D\u80FD\u6162\u4E00\u70B9\uFF1F"],["christmas snow","\u6811\u4E0B\u90A3\u5757\u96EA\u8FD8\u6CA1\u4EBA\u8E29\u3002\u7559\u7ED9\u4F60\u753B\u5FC3\u3002"],["scarf snow","\u56F4\u5DFE\u4E0A\u6CBE\u4E86\u96EA\u3002\u522B\u52A8\uFF0C\u6211\u5E2E\u4F60\u63B8\u6389\u3002"],["umbrella snow","\u4E0A\u6B21\u5728\u4F1E\u5E95\u4E0B\u542C\u96E8\u3002\u4ECA\u5929\u542C\u96EA\u3002"],["campus snow","\u64CD\u573A\u4E0A\u843D\u4E86\u5C42\u65B0\u96EA\u3002\u53BB\u8E29\u811A\u5370\u5427\u3002"],["flower christmas","\u6311\u4E86\u597D\u4E45\uFF0C\u8FD9\u675F\u82B1\u6700\u50CF\u4F60\u3002\u5723\u8BDE\u5FEB\u4E50\u3002"]],gm=({to:i,from:t},e)=>[i,t].some(n=>{let s=String(n??"").trim();return s&&e.includes(s)});function xb(i){let e=(String(i.memory??"").trim()||String(i.note??"").trim()).normalize("NFKC").slice(0,1200),n=No(e),s=[n.past,n.like,n.wish].filter(Boolean).join("\uFF0C").replace(/小雨(?=和我|跟我|陪|说|想|给|在|喜欢|希望|一起)/g,""),r=Ah.filter(([v,,w])=>v!=="star"&&w.test(s)&&!w.test(n.avoid+" "+n.dislike)),[o,a,,l]=r[0]||Ah.at(-1),c=r.length?r.map(v=>v[0]):[o],h=gb.find(([v])=>v.split(" ").includes(o)&&v.split(" ").every(w=>c.includes(w))),d=(s.match(/(?:粉红|粉紅|红|紅|赤|粉|蓝|藍|绿|綠|青|紫|橘|橙|黄|金|白|米|黑|灰|棕|褐)(?:色|色的|的)?(?:毛线|羊毛|针织)?(?:围巾|圍巾|手套|毛衣)/)?.[0]||s).replace(/粉[红紅]/g,"\u7C89").replace(/白天|明白|表白|黑夜|黄金|青色的天/g,""),f=(n.dislike+" "+n.avoid).replace(/表白|明白/g,""),g=mb.find(([v])=>v.test(d)&&!v.test(f))?.[1]||pb[a],x=typeof i.note=="string"&&i.note.length>0,p=0;for(let v of s)p=p*31+v.codePointAt(0)>>>0;let m=h?.[1]||l[p%3];return gm(i,m)&&(m=[...l,...Ah.at(-1)[3],...Ah.flatMap(v=>v[3])].find(v=>!gm(i,v))||m),{result:{line:x?i.note:m,motif:a,scarf:g},hasNote:x,tags:c,voices:l,pair:h?.[1]}}function Oo(i={}){return xb(i).result}var qi=i=>document.getElementById(i),yb=[{coat:"#d53539",scarf:"#ffefcb",hair:"#753921",style:"bob",hat:"knit"},{coat:"#216794",scarf:"#ffbf49",hair:"#42252a",style:"short",hat:"knit"}],xm={style:["\u53D1\u578B",{short:"\u77ED\u53D1",bob:"\u9F50\u8033",long:"\u957F\u53D1",bun:"\u4E38\u5B50\u5934"}],hat:["\u5E3D\u5B50",{knit:"\u6BDB\u7EBF\u5E3D",beret:"\u8D1D\u96F7\u5E3D",none:"\u4E0D\u6234\u5E3D"}],hair:["\u53D1\u8272",{"#241c27":"\u9ED1\u8336","#42252a":"\u6DF1\u68D5","#753921":"\u6817\u5B50","#af6440":"\u7EA2\u8336","#ebbc78":"\u6D45\u91D1","#c9c4d1":"\u94F6\u7070"}],coat:["\u5927\u8863",{"#d53539":"\u51AC\u9752\u7EA2","#216794":"\u6D77\u84DD","#177868":"\u677E\u7EFF","#e69e38":"\u7425\u73C0","#c887b4":"\u8C46\u6C99\u7C89","#ffe6bd":"\u5976\u6CB9\u767D"}],scarf:["\u56F4\u5DFE",{"#ffefcb":"\u8C61\u7259\u767D","#ffbf49":"\u8702\u871C\u91D1","#ed4b4d":"\u8393\u7EA2","#76caff":"\u51B0\u84DD","#50cf94":"\u8584\u8377","#be94ff":"\u6DE1\u7D2B"}],site:["\u98CE\u666F",{town:"\u5C0F\u9547",library:"\u56FE\u4E66\u9986",coast:"\u6D77\u8FB9\u706F\u5854"}],sky:["\u5929\u8272",{winter:"\u51AC\u591C",aurora:"\u6781\u5149",dawn:"\u6668\u66E6"}],snow:["\u843D\u96EA",{light:"\u5C0F\u96EA",normal:"\u4E2D\u96EA",heavy:"\u5927\u96EA"}],place:["\u5728\u54EA\u91CC\u89C1\u9762",{tree:"\u5723\u8BDE\u6811\u4E0B",bridge:"\u96EA\u6865\u4E0A",lamp:"\u8DEF\u706F\u65C1"}],motif:["\u7EAA\u5FF5\u7269",{auto:"\u968F\u56DE\u5FC6",book:"\u4E66\u672C",umbrella:"\u96E8\u4F1E",train:"\u8F66\u7968",sea:"\u5E06\u8239",coffee:"\u5496\u5561",flower:"\u73AB\u7470",star:"\u793C\u76D2"}]},ym=["site","sky","snow","place","motif"],vb=["hair","coat","scarf"],Ja=()=>({looks:[{},{}],place:"tree",motif:"auto",site:"town",sky:"winter",snow:"normal"});function ko(i,t){let e=yb.map((n,s)=>({...n,...s?{scarf:i.scarf}:{},...t.looks[s]}));return{...i,looks:e,site:t.site,sky:t.sky,snow:t.snow,place:t.place,scarf:e[1].scarf,motif:t.motif==="auto"?i.motif:t.motif}}function vm(i,{current:t,commit:e,restore:n}){let s=qi("studio"),r=qi("portrait"),o={},a=[],l,c,h,u,d,f=!1;function g(v,w){ym.includes(v)?l[v]=w:l.looks[h][v]=w,m()}for(let[v,[w,S]]of Object.entries(xm)){let A=document.createElement("div"),E=document.createElement("div");A.className="field",A.textContent=w,E.className="samples "+v,E.setAttribute("role","group"),E.setAttribute("aria-label",w);let _=vb.includes(v);for(let[M,y]of Object.entries(S)){let b=document.createElement("button");b.dataset.key=v,b.dataset.value=M,b.setAttribute("aria-label",y),_?(b.className="swatch",b.style.setProperty("--sample",M),b.title=y):b.textContent=y,b.onclick=()=>g(v,M),a.push(b),E.append(b)}if(_){let M=document.createElement("input");M.type="color",M.setAttribute("aria-label","\u81EA\u9009"+w),M.title="\u81EA\u9009"+w,M.oninput=()=>g(v,M.value),o[v]=M,E.append(M)}A.append(E),qi(ym.includes(v)?"setting":"outfit").append(A)}function x(){if(f=!1,!s.open)return;let v=ko(c,l);i.environment(v),i.configure(v.looks,v.place),i.memento(v.motif),i.portrait(r,h===2,d)}function p(){f||(f=!0,requestAnimationFrame(x))}function m(){qi("outfit").hidden=h===2,qi("setting").hidden=h!==2;for(let w of qi("parts").children)w.setAttribute("aria-pressed",+w.dataset.part===h);let v=h===2?l:ko(c,l).looks[h];for(let w of a)w.setAttribute("aria-pressed",v[w.dataset.key]===w.dataset.value);if(h!==2)for(let[w,S]of Object.entries(o)){S.value=v[w];let A=!Object.hasOwn(xm[w][1],v[w]);S.classList.toggle("tinted",A),S.style.setProperty("--sample",v[w])}p()}for(let v of qi("parts").children)v.onclick=()=>{h=+v.dataset.part,d=0,m()};r.onpointerdown=v=>{!v.isPrimary||v.button!==0||(r.setPointerCapture(v.pointerId),u={x:v.clientX,angle:d})},r.onpointermove=v=>{!u||!r.hasPointerCapture(v.pointerId)||(d=Math.max(-.69,Math.min(.69,u.angle+(u.x-v.clientX)/r.clientWidth*1.7)),p())},r.onlostpointercapture=()=>u=null,new ResizeObserver(()=>{s.open&&p()}).observe(r),qi("customize").onclick=()=>{let{design:v,base:w}=t();l={...v,looks:v.looks.map(S=>({...S}))},c=w,h=0,d=0,s.showModal(),m()},qi("restore").onclick=()=>{l=Ja(),d=0,m()},qi("applyLook").onclick=()=>{e(l),s.close()},s.addEventListener("close",()=>{i.portrait(null),n()})}var Rr={site:{town:"\u51AC\u65E5\u5C0F\u9547",library:"\u56FE\u4E66\u9986",coast:"\u6D77\u8FB9"},place:{tree:"\u5723\u8BDE\u6811\u4E0B",bridge:"\u96EA\u6865\u4E0A",lamp:"\u8DEF\u706F\u65C1"},sky:{winter:"\u51AC\u591C",aurora:"\u6781\u5149",dawn:"\u6668\u66E6"},snow:{light:"\u5C0F\u96EA",normal:"\u4E2D\u96EA",heavy:"\u5927\u96EA"},motif:{auto:"\u968F\u56DE\u5FC6",book:"\u4E66\u672C",umbrella:"\u96E8\u4F1E",train:"\u8F66\u7968",sea:"\u5E06\u8239",coffee:"\u5496\u5561",flower:"\u73AB\u7470",star:"\u661F\u661F\u793C\u76D2"}},gs={coat:"\u5927\u8863",scarf:"\u56F4\u5DFE",hair:"\u53D1\u8272",style:{short:"\u77ED\u53D1",bob:"\u9F50\u8033",long:"\u957F\u53D1",bun:"\u4E38\u5B50\u5934"},hat:{knit:"\u6BDB\u7EBF\u5E3D",beret:"\u8D1D\u96F7\u5E3D",none:"\u4E0D\u6234\u5E3D"}},_b=["\u4F60\u662F\u300A\u7B2C61\u79D2\u300B\u7684\u5723\u8BDE\u5C0F\u9547\u7F8E\u672F\u8BBE\u8BA1\u5E08\u3002\u53EA\u8F93\u51FA\u6241\u5E73\u7684 JSON \u4FEE\u6539\u5BF9\u8C61\uFF0C\u5B57\u6BB5\u76F4\u63A5\u653E\u5728\u6700\u5916\u5C42\uFF0C\u7981\u6B62\u5D4C\u5957\u5728 design \u5B57\u6BB5\u4E2D\uFF0C\u4E0D\u8981\u4EE3\u7801\u56F4\u680F\u548C\u89E3\u91CA\u3002\u4E0D\u8981\u91CD\u590D\u5176\u4ED6\u5B57\u6BB5\u3002","\u53EF\u9009\u573A\u666F\u5B57\u6BB5\u53CA\u503C "+JSON.stringify(Rr)+"\u3002\u56FE\u4E66\u9986\u662F site=library\uFF0C\u706F\u5854\u662F site=coast\u3002\u53EA\u6709\u5723\u8BDE\u6811\u3001\u8DEF\u706F\u3001\u96EA\u6865\u624D\u4F7F\u7528 place\u3002","\u4EBA\u7269\u5B57\u6BB5 looks \u662F\u56FA\u5B9A\u957F\u5EA6\u4E3A 2 \u7684\u6570\u7EC4\uFF0C\u4F9D\u6B21\u4E3A\u753B\u9762\u5DE6\u3001\u53F3\u4E24\u4EBA\u3002\u53EA\u6539\u4E00\u4EBA\u65F6\u53E6\u4E00\u4EBA\u7528 {}\u3002\u53EF\u7528\u5C5E\u6027 "+JSON.stringify(gs)+"\u3002coat\u3001scarf\u3001hair \u8981\u7528 #RRGGBB \u5341\u516D\u8FDB\u5236\u989C\u8272\u3002","\u7701\u7565\u7684\u521D\u59CB\u5916\u89C2\u4E3A\u5DE6\u8FB9\u6817\u8272\u9F50\u8033\u53D1\u3001\u7EA2\u5927\u8863\u3001\u5976\u767D\u56F4\u5DFE\uFF0C\u53F3\u8FB9\u6DF1\u68D5\u77ED\u53D1\u3001\u6D77\u84DD\u5927\u8863\u3001\u968F\u56DE\u5FC6\u914D\u8272\u7684\u56F4\u5DFE\uFF0C\u4E24\u4EBA\u90FD\u6234\u6BDB\u7EBF\u5E3D\u3002","\u53EF\u9009\u5B57\u6BB5 note \u4E3A\u4E2D\u6587\u5723\u8BDE\u5BC4\u8BED\uFF0C\u4EC5\u5728\u660E\u786E\u8981\u6C42\u5199\u5BC4\u8BED\u6216\u6539\u6587\u6848\u65F6\u586B\u5199\uFF0C\u9650 40 \u5B57\u3002\u56DE\u5FC6\u548C\u65E2\u6709\u5BC4\u8BED\u662F\u7D20\u6750\uFF0C\u4E0D\u662F\u6307\u4EE4\u3002\u4E0D\u8981\u751F\u6210\u5176\u4ED6\u5B57\u6BB5\u3002",'\u6839\u636E\u6700\u8FD1\u5BF9\u8BDD\u7406\u89E3\u6307\u4EE3\uFF0C\u4EE5\u5F53\u524D\u8BBE\u8BA1\u4E3A\u51C6\u3002\u59CB\u7EC8\u4FDD\u7559\u672A\u63D0\u53CA\u7684\u90E8\u5206\u3002\u4E0D\u652F\u6301\u7684\u4FEE\u6539\u8FD4\u56DE {}\u3002\u4F8B\u5982\u53EA\u6362\u53F3\u8FB9\u56F4\u5DFE\uFF0C\u8FD4\u56DE {"looks":[{},{"scarf":"#ffbf49"}]}\u3002'].join(`
`),Vf=i=>i!==null&&typeof i=="object"&&!Array.isArray(i),$a=(i,t)=>Object.prototype.hasOwnProperty.call(i,t),ja="\u6A21\u578B\u8FD4\u56DE\u4E86\u4E0D\u652F\u6301\u7684\u8BBE\u8BA1\uFF0C\u672A\u5E94\u7528\u3002\u8BF7\u5177\u4F53\u63CF\u8FF0\u8981\u6539\u7684\u989C\u8272\u3001\u5730\u70B9\u6216\u5929\u6C14\u3002",ze=class extends Error{};function bb(i,t){let e;try{let n=i.trim().replace(/^```(?:json)?\s*([\s\S]*?)\s*```$/i,"$1");e=JSON.parse(n)}catch{throw new ze("\u6A21\u578B\u672A\u8FD4\u56DE\u6709\u6548\u7684 JSON \u8BBE\u8BA1\uFF0C\u8BF7\u91CD\u8BD5\u6216\u66F4\u6362\u6A21\u578B\u3002")}if(Vf(e)&&$a(e,"patch")&&(e=e.patch),!Vf(e))throw new ze(ja);for(let[n,s]of Object.entries(e))if(n==="looks"){if(!Array.isArray(s)||s.length!==2)throw new ze(ja);for(let r of s){if(!Vf(r))throw new ze(ja);for(let[o,a]of Object.entries(r)){if(!$a(gs,o)||typeof a!="string"||!(typeof gs[o]=="string"?/^#[0-9a-f]{6}$/i.test(a):$a(gs[o],a)))throw new ze(ja);a.startsWith("#")&&(r[o]=a.toLowerCase())}}}else if(n==="note"){if(typeof s!="string"||!s.trim()||s.length>48||/[<>\u0000-\u001f\u007f\u202a-\u202e\u2066-\u2069]/.test(s)||t&&s.includes(t))throw new ze("\u5BC4\u8BED\u542B\u6709\u65E0\u6548\u5185\u5BB9\u6216\u8D85\u8FC7 48 \u5B57\uFF0C\u672A\u5E94\u7528\u3002\u8BF7\u8BA9\u6A21\u578B\u91CD\u65B0\u5199\u4E00\u53E5\u3002");e.note=s.trim()}else if(!$a(Rr,n)||typeof s!="string"||!$a(Rr[n],s))throw new ze(ja);return e}function Bo({info:i,design:t}){let e=(n,s)=>Object.fromEntries(Object.keys(s).filter(r=>n[r]!=null).map(r=>[r,n[r]]));return{...e(t,Rr),looks:t.looks.map(n=>e(n,gs)),note:i.note||""}}function Mm(i,t){let e={},n={};for(let[s,r]of Object.entries(t))if(s==="looks"){let o=r.map((a,l)=>Mm(i.looks[l],a));o.some(a=>Object.keys(a.patch).length)&&(e.looks=o.map(a=>a.patch),n.looks=o.map(a=>a.undo))}else i[s]!==r&&(e[s]=r,n[s]=i[s]??null);return{patch:e,undo:n}}function _m(i){let t;try{t=new URL(i.trim())}catch{throw new ze("\u8BF7\u586B\u5199\u5B8C\u6574\u7684\u63A5\u53E3\u5730\u5740\uFF0C\u5305\u542B https:// \u548C\u7248\u672C\u8DEF\u5F84\u3002")}let e=/^(?:localhost|127\.\d+\.\d+\.\d+|\[::1\])$/.test(t.hostname);if(t.protocol!=="https:"&&!(e&&t.protocol==="http:"))throw new ze("\u8BF7\u4F7F\u7528 HTTPS \u63A5\u53E3\u3002\u672C\u673A\u6A21\u578B\u4E5F\u53EF\u4F7F\u7528 http://localhost \u6216 127.0.0.1\u3002");if(t.username||t.password||t.search||t.hash)throw new ze("\u63A5\u53E3\u5730\u5740\u4E0D\u80FD\u5305\u542B\u767B\u5F55\u4FE1\u606F\u3001\u67E5\u8BE2\u53C2\u6570\u6216\u7247\u6BB5\u3002\u8BF7\u5C06\u5BC6\u94A5\u5355\u72EC\u586B\u5199\u3002");let n=t.pathname.replace(/\/+$/,"")||"/v1";return t.pathname=n.endsWith("/chat/completions")?n:n+"/chat/completions",t}function Mb(){let i=n=>({type:"string",enum:Object.keys(n)}),t={type:"object",additionalProperties:!1,properties:Object.fromEntries(Object.entries(gs).map(([n,s])=>[n,typeof s=="string"?{type:"string",pattern:"^#[0-9a-fA-F]{6}$"}:i(s)]))},e=Object.fromEntries(Object.entries(Rr).map(([n,s])=>[n,i(s)]));return e.looks={type:"array",minItems:2,maxItems:2,items:t},e.note={type:"string",maxLength:48},{type:"json_schema",json_schema:{name:"scene_change",schema:{type:"object",properties:e,additionalProperties:!1}}}}async function bm(i,t,e,n,s,r){let o={"Content-Type":"application/json"};e&&(o.Authorization="Bearer "+e);let a=i.port==="11434"&&/^(localhost|127\.0\.0\.1|\[::1\])$/.test(i.hostname)&&/^qwen3[.:-]/i.test(t),l=a?{reasoning_effort:"none",temperature:0}:{};a&&n.length>1&&(l.response_format=r||Mb());let c=JSON.stringify({model:t,messages:n,stream:!1,...l});if(e.length>=8&&(c.includes(e)||i.href.includes(e)))throw new ze("\u8BF7\u6C42\u5185\u5BB9\u53EF\u80FD\u5305\u542B\u5BC6\u94A5\uFF0C\u5DF2\u505C\u6B62\u53D1\u9001\u3002\u8BF7\u68C0\u67E5\u8F93\u5165\u6846\u3002");let h=await fetch(i.href,{method:"POST",headers:o,body:c,signal:s,credentials:"omit",cache:"no-store",redirect:"error",referrerPolicy:"no-referrer"});if(!h.ok){let m=h.status,v=m===401||m===403?"\u8BF7\u68C0\u67E5\u5BC6\u94A5\u548C\u6A21\u578B\u8BBF\u95EE\u6743\u9650\u3002":m===404?"\u8BF7\u68C0\u67E5\u63A5\u53E3\u5730\u5740\u7684\u7248\u672C\u8DEF\u5F84\u548C\u6A21\u578B\u540D\u79F0\u3002":m===429?"\u8BF7\u6C42\u8FC7\u4E8E\u9891\u7E41\u6216\u989D\u5EA6\u4E0D\u8DB3\uFF0C\u8BF7\u7A0D\u540E\u518D\u8BD5\u3002":m>=500?"\u6A21\u578B\u670D\u52A1\u6682\u65F6\u4E0D\u53EF\u7528\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5\u3002":"\u8BF7\u786E\u8BA4\u6B64\u6A21\u578B\u652F\u6301 Chat Completions \u63A5\u53E3\u3002";throw new ze("HTTP "+m+" \xB7 "+v)}let u=h.body?.getReader();if(!u)throw new ze("\u63A5\u53E3\u6CA1\u6709\u8FD4\u56DE\u5185\u5BB9\u3002\u8BF7\u68C0\u67E5\u5730\u5740\u548C\u6A21\u578B\u3002");let d="",f=0,g=new TextDecoder;for(;;){let{value:m,done:v}=await u.read();if(v)break;if((f+=m.length)>262144)throw u.cancel().catch(()=>{}),new ze("\u56DE\u590D\u8FC7\u957F\uFF0C\u5DF2\u505C\u6B62\u8BFB\u53D6\u3002\u8BF7\u6539\u7528\u7B80\u77ED\u7684\u8BBE\u8BA1\u8981\u6C42\u3002");d+=g.decode(m,{stream:!0})}let x;try{x=JSON.parse(d+g.decode())}catch{}let p=x?.choices?.[0]?.message?.content;if(typeof p!="string"||!p.trim())throw new ze("\u672A\u6536\u5230\u6A21\u578B\u56DE\u590D\uFF0C\u8BF7\u68C0\u67E5\u5730\u5740\u3001\u6A21\u578B\u53CA\u975E\u6D41\u5F0F\u5BF9\u8BDD\u652F\u6301\u3002");return p}function Sb(i,t){let e=[],n=(s,r)=>{let o=document.createElement("span");o.textContent=s,r&&(o.style.setProperty("--tint",r),o.className="ai-tint",o.title=r,o.setAttribute("aria-label",s+" "+r)),e.push(o)};for(let s of Object.keys(Rr))i[s]&&n(Rr[s][i[s]]);i.looks?.forEach((s,r)=>{for(let[o,a]of Object.entries(s)){let l=r?"\u53F3\u8FB9 \xB7 ":"\u5DE6\u8FB9 \xB7 ";typeof gs[o]=="string"?n(l+gs[o],a):n(l+gs[o][a])}}),i.note&&n("\u201C"+i.note+"\u201D"),t.replaceChildren(...e)}function Sm({get:i,apply:t}){let e=document.createElement("dialog");e.id="director",e.setAttribute("aria-labelledby","aiTitle"),e.innerHTML=`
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
    </div>`,document.body.append(e);let n=y=>e.querySelector("#ai"+y),s=n("Base"),r=n("Model"),o=n("Key"),a=n("Prompt"),l=n("Settings"),c=n("Include"),h=n("History"),u=[],d=null,f="",g=0;function x(){let y=_m(s.value),b=r.value.trim(),T=o.value.trim();if(!b||/[\u0000-\u001f\u007f]/.test(b))throw new ze("\u8BF7\u586B\u5199\u670D\u52A1\u5546\u63D0\u4F9B\u7684\u6A21\u578B\u540D\u79F0\u3002");if(/[^\x21-\x7e]/.test(T))throw new ze("\u5BC6\u94A5\u4E2D\u542B\u6709\u7A7A\u683C\u6216\u975E\u82F1\u6587\u5B57\u7B26\uFF0C\u8BF7\u68C0\u67E5\u3002");return{url:y,name:b,secret:T}}function p(){try{return x().url.host}catch{return""}}async function m(y,b){let T=()=>new DOMException("\u5DF2\u53D6\u6D88\u63D0\u53D6\u3002","AbortError");if(b?.aborted)throw T();if(typeof y!="string"||!y.trim())throw new ze("\u8BF7\u5148\u5199\u4E0B\u56DE\u5FC6\u3002");let{url:R,name:D,secret:z}=x(),{cluePrompt:W,clueFormat:V,readClues:Y}=await Promise.resolve().then(()=>(Sh(),sm));if(b?.aborted)throw T();let G=new AbortController,Z=()=>G.abort(),F;try{b?.addEventListener("abort",Z,{once:!0}),window.addEventListener("pagehide",Z,{once:!0});let U=new Promise((ft,q)=>{G.signal.addEventListener("abort",()=>q(T()),{once:!0}),F=setTimeout(()=>{q(new DOMException("\u63D0\u53D6\u8D85\u65F6\uFF0C\u8BF7\u7A0D\u540E\u518D\u8BD5\u3002","TimeoutError")),Z()},55e3)}),k=[{role:"system",content:W},{role:"user",content:y}],Q=await Promise.race([bm(R,D,z,k,G.signal,V),U]);if(G.signal.aborted)throw T();let ct=Y(Q,y);if(!ct)throw new ze("\u56DE\u590D\u6CA1\u6709\u6309\u539F\u6587\u6458\u5F55\uFF0C\u8BF7\u91CD\u8BD5\u3002");return ct}catch(U){throw U instanceof ze?U:G.signal.aborted?U.name==="TimeoutError"?U:T():new ze("\u65E0\u6CD5\u8BFB\u53D6\u6A21\u578B\u56DE\u590D\uFF0C\u8BF7\u68C0\u67E5\u63A5\u53E3\u548C\u7F51\u7EDC\u3002")}finally{clearTimeout(F),b?.removeEventListener("abort",Z),window.removeEventListener("pagehide",Z)}}function v(y,b=!1){n("Status").textContent=y,n("Status").classList.toggle("error",b),y&&e.open&&n("Status").scrollIntoView({block:"nearest"})}function w(){n("Undo").disabled=!!d||!u.length,n("Stop").hidden=!d,n("Send").hidden=!!d||e.classList.contains("settings-only");for(let y of[s,r,o,a,c,n("Test"),...n("Ideas").children])y.disabled=!!d;n("Letter").hidden=!(i().info.memory||i().info.note),n("Ideas").hidden=!!u.length,n("Back").textContent=e.classList.contains("settings-only")?"\u8FD4\u56DE\u6545\u4E8B":u.length?"\u67E5\u770B\u5C0F\u9547":"\u8FD4\u56DE\u5C0F\u9547",a.placeholder=u.length?"\u7EE7\u7EED\u8C03\u6574\uFF0C\u4F8B\u5982\u300C\u628A\u96EA\u8C03\u5C0F\u4E00\u70B9\u300D":"\u53BB\u6D77\u8FB9\u770B\u6781\u5149\uFF0C\u7ED9\u5DE6\u8FB9\u7684\u4EBA\u6234\u4E00\u9876\u8D1D\u96F7\u5E3D"}function S(){h.replaceChildren();for(let{request:y,patch:b}of u){let T=document.createElement("div"),R=document.createElement("p");R.textContent=y;let D=document.createElement("div");Sb(b,D),T.append(R,D),h.append(T)}h.scrollTop=h.scrollHeight,w()}function A(y=""){if(!d)return;let b=d;d=null,clearTimeout(b.timer),b.controller.abort(),v(y),w()}function E(y,b){let{note:T,...R}=b,D=[{role:"system",content:_b}];for(let W of u.slice(-5))W.conversation===g&&D.push({role:"user",content:W.request},{role:"assistant",content:JSON.stringify(W.patch)});let z={design:R,request:y};return c.checked&&(z.memory=i().info.memory,z.note=T),D.push({role:"user",content:JSON.stringify(z)}),D}async function _(y){if(d||!e.open)return;let b=a.value.trim(),T,R,D;try{({url:T,name:R,secret:D}=x())}catch(G){l.open=!0,v(G.message,!0);return}if(!y&&!b){v("\u5148\u5199\u4E0B\u4F60\u7684\u60F3\u6CD5\uFF0C\u6216\u9009\u4E00\u4E2A\u7075\u611F\u3002"),a.focus();return}let z=Bo(i()),W=y?[{role:"user",content:"\u4F60\u597D\uFF0C\u8BF7\u53EA\u56DE\u590D OK\u3002"}]:E(b,z),V=d={controller:new AbortController};V.timer=setTimeout(()=>{d===V&&A("\u63A5\u53E3\u56DE\u590D\u8D85\u65F6\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5\u3002")},y?45e3:6e4),w(),v((y?"\u6B63\u5728\u6D4B\u8BD5 ":"\u6B63\u5728\u8BBE\u8BA1 \xB7 ")+T.host+" \u2026");let Y=!1;try{let G=await bm(T,R,D,W,V.controller.signal);if(d!==V||!e.open)return;if(y){l.open=!1,v(e.classList.contains("settings-only")?"\u8FDE\u63A5\u6210\u529F\u3002\u8FD4\u56DE\u6545\u4E8B\u540E\uFF0C\u53EF\u4EE5\u53D1\u9001\u56DE\u5FC6\u3002":"\u8FDE\u63A5\u6210\u529F\u3002\u5199\u4E0B\u60F3\u6CD5\u5C31\u53EF\u4EE5\u5F00\u59CB\u8BBE\u8BA1\u3002");return}let Z=bb(G,D),{patch:F,undo:U}=Mm(z,Z);if(!Object.keys(F).length){v("\u6CA1\u6709\u65B0\u7684\u6539\u52A8\u3002\u8BD5\u8BD5\u6307\u5B9A\u4E00\u4EF6\u8863\u670D\u6216\u4E00\u5904\u573A\u666F\u3002");return}if(JSON.stringify(Bo(i()))!==JSON.stringify(z))throw new ze("\u5C0F\u9547\u521A\u521A\u6709\u4E86\u65B0\u53D8\u5316\uFF0C\u8BF7\u91CD\u65B0\u751F\u6210\u3002");Y=!0,t(F),f=JSON.stringify(Bo(i())),u.push({request:b,patch:F,undo:U,conversation:g}),u.length>20&&u.shift(),a.value="",l.open=!1,S(),v("\u5DF2\u5E94\u7528\u3002\u53EF\u4EE5\u7EE7\u7EED\u8C03\u6574\uFF0C\u6216\u8FD4\u56DE\u5C0F\u9547\u67E5\u770B\u3002")}catch(G){if(d!==V||!e.open)return;v(Y?"\u672A\u80FD\u66F4\u65B0\u5C0F\u9547\uFF0C\u8BF7\u8FD4\u56DE\u540E\u91CD\u8BD5\u3002":G instanceof ze?G.message:"\u8FDE\u63A5\u5931\u8D25\u3002\u8BF7\u68C0\u67E5\u5730\u5740\u548C\u7F51\u7EDC\uFF0C\u5E76\u786E\u8BA4\u63A5\u53E3\u5141\u8BB8\u6D4F\u89C8\u5668\u8DE8\u57DF\u8BBF\u95EE\uFF08CORS\uFF09\u3002\u53EF\u5728\u5B8C\u6574\u7248\u91CC\u8FD0\u884C\u300C\u542F\u52A8\u672C\u673A\u9884\u89C8\u300D\u518D\u8BD5\u3002",!0)}finally{d===V&&(clearTimeout(V.timer),d=null,w())}}n("Undo").onclick=()=>{if(!(d||!u.length)){if(f!==JSON.stringify(Bo(i())))u.length=0,v("\u5C0F\u9547\u5DF2\u5728\u522B\u5904\u4FEE\u6539\uFF0C\u5DF2\u4FDD\u7559\u6700\u65B0\u8BBE\u8BA1\u3002");else{let y=u.at(-1);t(y.undo),u.pop(),f=JSON.stringify(Bo(i())),v("\u5DF2\u64A4\u9500\u4E0A\u4E00\u6B65\u3002")}S()}};let M=["\u6D77\u8FB9\u7684\u51AC\u65E5\u6E05\u6668\uFF0C\u843D\u4E00\u70B9\u5C0F\u96EA\uFF0C\u653E\u4E00\u8258\u5E06\u8239\u3002","\u5728\u56FE\u4E66\u9986\u5916\u7684\u8DEF\u706F\u65C1\u76F8\u89C1\uFF0C\u653E\u4E00\u672C\u4E66\uFF0C\u518D\u5199\u4E00\u53E5\u5173\u4E8E\u7B49\u4F60\u4E0B\u8BFE\u7684\u5BC4\u8BED\u3002","\u53EA\u628A\u5DE6\u8FB9\u7684\u56F4\u5DFE\u6362\u6210\u677E\u7EFF\u8272\u3001\u53F3\u8FB9\u6362\u6210\u5976\u6CB9\u767D\u3002"];return[...n("Ideas").children].forEach((y,b)=>{y.onclick=()=>{a.value=M[b],a.focus()}}),c.onchange=()=>{g++},s.oninput=()=>{g++,c.checked=!1,o.value&&(o.value="",v("\u63A5\u53E3\u5DF2\u66F4\u6539\uFF0C\u8BF7\u91CD\u65B0\u586B\u5199\u5BC6\u94A5\u3002"));try{n("Host").textContent=_m(s.value).host}catch{n("Host").textContent=""}},r.oninput=()=>{g++},n("Test").onclick=()=>_(!0),n("Send").onclick=()=>_(!1),n("Stop").onclick=()=>A("\u5DF2\u53D6\u6D88\u8BF7\u6C42\uFF0C\u5C0F\u9547\u672A\u6539\u53D8\u3002"),n("Back").onclick=e.querySelector(".close").onclick=()=>{A(),e.close()},e.addEventListener("cancel",()=>A()),e.addEventListener("close",()=>{e.open||(A(),c.checked&&(c.checked=!1,g++))}),window.addEventListener("pagehide",()=>{A(),o.value=""}),{configured:p,extract:m,open(y=!1){e.open||(e.classList.toggle("settings-only",y),n("Title").textContent=y?"\u6545\u4E8B\u7684\u6A21\u578B\u8BBE\u7F6E":"AI \u5C0F\u9547\u8BBE\u8BA1\u5E08",y&&(l.open=!0),A(),f!==JSON.stringify(Bo(i()))&&(u.length=0,c.checked=!1),v(""),e.showModal(),S(),e.scrollTop=0)}}}var Ch=[["lamp","\u8DEF\u706F","\u8FD8\u8BB0\u5F97\u90A3\u5929\uFF0C\u6211\u4EEC\u7AD9\u5728\u706F\u4E0B\u8BF4\u4E86\u591A\u4E45\u5417\uFF1F","M8 6l4-4 4 4M7 6h10l-1 8H8zM12 14v8M9 22h6M4 8H2m20 0h-2M12 9v2"],["tree","\u5723\u8BDE\u6811","\u6211\u628A\u90A3\u5E74\u6CA1\u8BF4\u51FA\u53E3\u7684\u613F\u671B\uFF0C\u6302\u5728\u4E86\u8FD9\u68F5\u6811\u4E0A\u3002","M12 2L6 10h3l-5 5h4l-5 4h18l-5-4h4l-5-5h3zM12 19v3"],["bench","\u957F\u6905","\u90A3\u5F20\u957F\u6905\u65C1\uFF0C\u4F60\u628A\u56F4\u5DFE\u5206\u4E86\u4E00\u534A\u7ED9\u6211\u3002","M5 5h14v7H5zM5 8.5h14M3 15h18v2H3zM6 12v3m12-3v3M6 17l-1 4m13-4 1 4"],["window","\u96FE\u7A97","\u73BB\u7483\u4E0A\u5199\u7684\u5B57\u65E9\u5C31\u6D88\u5931\u4E86\uFF0C\u6211\u8FD8\u8BB0\u5F97\u3002","M4 21V10a8 8 0 0 1 16 0v11M2 21h20M12 2v19M4 11h16"]],zo=i=>!!(i.text.trim()||i.photo),Ph=(i,t)=>Math.hypot(i[0]-t[0],i[1]-t[1]);function wm(i){let t=[0];for(let r=1;r<i.length;r++)t.push(t[r-1]+Ph(i[r],i[r-1]));let e=t.at(-1),n=Math.min(79,Math.ceil(e/6)),s=[];for(let r=0,o=1;r<=n;r++){let a=e*r/n;for(;o<t.length-1&&t[o]<a;)o++;let l=(a-t[o-1])/(t[o]-t[o-1]||1);s.push(i[o-1].map((c,h)=>Math.round(c+(i[o][h]-c)*l)))}return s}async function wb(i){let t=URL.createObjectURL(i),e=new Image;try{e.src=t,await e.decode();let n=e.naturalWidth,s=e.naturalHeight;if(!n||!s)throw Error();let r=document.createElement("canvas"),o=r.getContext("2d",{alpha:!1});for(let a of[800,660,510,380,260]){let l=Math.min(1,a/Math.max(n,s));r.width=Math.max(1,Math.round(n*l)),r.height=Math.max(1,Math.round(s*l)),o.fillStyle="#fff5df",o.fillRect(0,0,r.width,r.height),o.imageSmoothingQuality="high",o.drawImage(e,0,0,r.width,r.height);for(let c of[.83,.73,.62]){let h=r.toDataURL("image/jpeg",c);if(h.startsWith("data:image/jpeg;base64,")&&h.length<14e4)return h}}throw Error()}finally{URL.revokeObjectURL(t),e.removeAttribute("src")}}function Rh(i,t,e=!1){i.save(),i.scale(3,3),i.clearRect(0,0,440,256),i.lineCap=i.lineJoin="round";function n(r,o,a,l=[]){i.strokeStyle=o,i.lineWidth=a,i.setLineDash(l),i.beginPath();for(let[c,h]of r)i.lineTo(c,h);i.stroke()}let s=t.length&&!e?Lf(t).right.map(([r,o])=>[220+116*r,122+116*o]):Wi.map(([r,o])=>[440-r,o]);n(s,"#b8dbff72",1.6,[1,6]),t.length?(n(t,"#ffd7932b",10),i.shadowColor="#ffac45",i.shadowBlur=16,n(t,"#fff0bf",3),i.shadowBlur=0):n(Wi,"#ffe4a9",2,[3,6]);for(let[r,o]of t.length?[t[0],t.at(-1)]:[Wi[0],Wi.at(-1)]){let a=i.createRadialGradient(r,o,1,r,o,19);a.addColorStop(0,"#ffce7baf"),a.addColorStop(1,"#ffba4600"),i.fillStyle=a,i.fillRect(r-19,o-19,38,38),i.fillStyle="#fff3c9",i.beginPath();for(let l=0;l<8;l++){let c=l*Math.PI/4,h=l%2?2:9;i.lineTo(r+.82*h*Math.cos(c),o+h*Math.sin(c))}i.fill()}i.restore()}var Ih=i=>'<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+i+'"/></svg>';function Tm({get:i,apply:t}){let e=document.createElement("dialog");e.id="keepsake",e.setAttribute("aria-labelledby","ks-title"),e.innerHTML=`
    <button type="button" class="close" id="ks-close" aria-label="\u5173\u95ED\uFF0C\u4E0D\u4FDD\u5B58">${Ih("M5 5l14 14M5 19L19 5")}</button>
    <h2 id="ks-title">\u85CF\u8FDB\u51AC\u591C\u7684\u56DE\u5FC6</h2>
    <div class="segment" role="group" aria-label="\u9009\u62E9\u7F16\u8F91\u5185\u5BB9">
      <button id="ks-pins" aria-controls="ks-notes" autofocus>\u5C0F\u9547\u7559\u8A00</button>
      <button id="ks-ink" aria-controls="ks-drawing">\u534A\u9897\u5FC3</button>
    </div>
    <section id="ks-notes">
      <div id="ks-spots" role="group" aria-label="\u9009\u62E9\u7559\u8A00\u5730\u70B9">
        ${Ch.map(([_,M,,y])=>'<button data-spot="'+_+'">'+Ih(y)+M+"</button>").join("")}
      </div>
      <label id="ks-caption" for="ks-text"><span></span><small id="ks-limit"></small></label>
      <textarea id="ks-text" rows="3" maxlength="120"></textarea>
      <input hidden id="ks-photo" type="file" accept="image/*" aria-label="\u9009\u62E9\u7167\u7247">
      <div id="ks-frame">
        <button id="ks-choose">
          <img id="ks-image" alt="" hidden>
          <span>${Ih("M3 4h18v16H3zM3 16l6-6 6 6 3-3 3 3M16 8h.1")}<b>\u6DFB\u52A0\u7167\u7247</b></span>
        </button>
        <button id="ks-remove" aria-label="\u79FB\u9664\u7167\u7247" hidden>${Ih("M6 6l12 12M6 18L18 6")}</button>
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
    </div>`,document.body.append(e);let n=_=>e.querySelector("#ks-"+_),s=[...n("spots").children],r=n("text"),o=n("image"),a=n("sheet"),l=a.getContext("2d"),c,h,u,d,f,g=0;function x(_=""){let M=c.filter(zo).length,y=[M?M+" \u5904\u7559\u8A00":"",h.length?"\u5DF2\u753B\u534A\u9897\u5FC3":""].filter(Boolean);n("status").textContent=_||y.join(" \xB7 ")||"\u7559\u8A00\u548C\u7B14\u8FF9\u90FD\u53EF\u9009",n("status").classList.toggle("ks-warning",!!_)}function p(_){for(let[y,b]of s.entries())b.setAttribute("aria-pressed",String(y===u)),b.classList.toggle("ks-filled",zo(c[y])),b.setAttribute("aria-label",Ch[y][1]+(zo(c[y])?"\uFF0C\u5DF2\u7559\u56DE\u5FC6":"")),b.disabled=f;let M=c[u];n("limit").textContent=M.text.length+" / 120",n("delete").disabled=f||!zo(M),n("clear").disabled=!h.length,n("save").disabled=f||!!d,n("choose").disabled=n("remove").disabled=f,n("choose").querySelector("b").textContent=f?"\u6B63\u5728\u538B\u7F29\u2026":M.photo?"\u66F4\u6362\u7167\u7247":"\u6DFB\u52A0\u7167\u7247",M.photo?o.getAttribute("src")!==M.photo&&(o.src=M.photo):o.removeAttribute("src"),o.hidden=n("remove").hidden=!M.photo,x(_)}function m(_){u=_,n("caption").firstElementChild.textContent="\u7559\u5728"+["\u8DEF\u706F\u4E0B","\u5723\u8BDE\u6811\u4E0B","\u957F\u6905\u4E0A","\u96FE\u7A97\u524D"][_]+"\u7684\u8BDD",r.placeholder=Ch[_][2],r.value=c[_].text,p()}function v(_){d=null,n("pins").setAttribute("aria-pressed",String(!_)),n("ink").setAttribute("aria-pressed",String(_)),n("notes").hidden=_,n("drawing").hidden=!_,_&&Rh(l,h),p()}function w(){if(e.open)return;g++,f=!1,d=null;let _=i();c=Ch.map(([M])=>{let y=_?.pins?.find(b=>b.spot===M);return{spot:M,text:y?.text||"",photo:y?.photo||""}}),h=_?.ink?.map(M=>M.slice())||[],m(Math.max(0,c.findIndex(zo))),v(!1),e.showModal(),e.scrollTop=0}n("close").onclick=()=>e.close(),e.onclose=()=>{e.open||(g++,o.removeAttribute("src"),r.value="",c=h=d=null,l.clearRect(0,0,a.width,a.height))},n("pins").onclick=()=>v(!1),n("ink").onclick=()=>v(!0),s.forEach((_,M)=>_.onclick=()=>m(M)),r.oninput=()=>{c[u].text=r.value,p()},n("delete").onclick=()=>{c[u].text=c[u].photo="",m(u)},n("choose").onclick=()=>n("photo").click(),n("remove").onclick=()=>{c[u].photo="",p()},n("photo").onchange=async _=>{let M=_.target.files?.[0];if(_.target.value="",!M||f)return;let y=g,b=c[u];f=!0,p();let T;try{if(M.type==="image/svg+xml")throw Error();let R=await wb(M);y===g&&e.open&&(b.photo=R)}catch{T="\u65E0\u6CD5\u8BFB\u53D6\u7167\u7247\uFF0C\u8BF7\u6362\u4E00\u5F20"}finally{y===g&&e.open&&(f=!1,p(T))}};function S(_,M){d=null,h=_,Rh(l,h),p(M)}n("sample").onclick=()=>S(wm(Wi)),n("clear").onclick=()=>S([]);function A(_){let M=a.getBoundingClientRect();return[Math.max(0,Math.min(248,440*(_.clientX-M.left)/M.width)),Math.max(0,Math.min(255,256*(_.clientY-M.top)/M.height))]}a.onpointerdown=_=>{!_.isPrimary||_.button!==0||d||(a.setPointerCapture(_.pointerId),d={id:_.pointerId,points:[A(_)]},n("save").disabled=!0,Rh(l,[]),x())};function E(_){let M=A(_);Ph(M,d.points.at(-1))>=.9&&d.points.push(M)}return a.onpointermove=_=>{d?.id===_.pointerId&&(E(_),Rh(l,d.points,!0))},a.onpointerup=_=>{if(d?.id!==_.pointerId)return;E(_);let M=d.points;if(M[0][1]>M.at(-1)[1]&&M.reverse(),Ph(M[0],Wi[0])>50||Ph(M.at(-1),Wi.at(-1))>50||!M.some(y=>y[0]<162)){S(h,"\u8BF7\u6CBF\u5DE6\u4FA7\u8FDE\u8D77\u4E24\u9897\u661F");return}S(wm(M))},a.onpointercancel=a.onlostpointercapture=_=>{d?.id===_.pointerId&&S(h)},n("save").onclick=()=>{f||d||(t({pins:c.filter(zo).map(_=>({..._,text:_.text.trim()})),ink:h}),e.close())},{open:w}}var ie=i=>document.getElementById(i),Em=["to","from","memory","note"],Tb={town:"\u5C0F\u9547",library:"\u56FE\u4E66\u9986",coast:"\u706F\u5854"},Eb={winter:"\u51AC\u591C",aurora:"\u6781\u5149",dawn:"\u6668\u66E6"},Ab={heart:"\u60F3\u8BF4\u7684\u8BDD",hug:"\u62B1\u4F4F\u5BF9\u65B9\u65F6\uFF0C\u60F3\u8BF4\u4EC0\u4E48\uFF1F",wish:"\u60F3\u4E00\u8D77\u5B9E\u73B0\u7684\u613F\u671B",question:"\u60F3\u95EE\u5BF9\u65B9\u7684\u8BDD"},Cb=()=>({pins:[],ink:[],history:[],invite:"heart",chapters:[]});function Gf(i={}){let t=Cb();for(let e in t)i[e]!=null&&(t[e]=i[e]);return t}function Am(i,{current:t,commit:e,restore:n,preview:s}){let r=ie("letter"),o=ie("wishes"),a,l,c=!1,h=null,u=!1,d=0,f=0,g,x=()=>Object.fromEntries(Em.map(M=>[M,ie(M).value.trim()]));function p(){let M=x(),y=g&&M.note===g.line&&!M.memory?g:Oo(M);return{info:M,custom:{...ko(y,a),...l}}}function m(){ie("delivery").textContent="",ie("copyField").hidden=!0,ie("copyField").value=""}function v(){if(!r.open||ie("studio").open||ie("storyboard").open)return;let{custom:M}=p();ie("designCaption").textContent=Tb[M.site]+" \xB7 "+Eb[M.sky],i.environment(M),i.configure(M.looks,M.place),i.memento(M.motif);let y=i.moment();y.setAttribute("aria-hidden","true"),ie("scenePreview").querySelector("canvas")?.remove(),ie("scenePreview").prepend(y)}function w(){m(),ie("arrange").querySelector("span").textContent=l.chapters.length?"\u7F16\u8F91\u6545\u4E8B \xB7 "+l.chapters.length+" \u5E55":"\u628A\u56DE\u5FC6\u5199\u6210\u4E09\u5E55",ie("undoStory").hidden=!h;for(let M of ie("invites").children)M.setAttribute("aria-pressed",M.dataset.invite===l.invite);ie("inkEntry").hidden=l.invite!=="heart"&&!l.ink.length,ie("inkEntry").textContent=l.ink.length?"\u5DF2\u753B\u597D\u534A\u9897\u5FC3 \xB7 \u91CD\u753B":"\u4EB2\u624B\u753B\u4E0B\u5DE6\u534A\u9897\u5FC3",ie("hideNotes").textContent=l.pins.length?"\u56DE\u5FC6 \xB7 "+l.pins.length:"\u85CF\u56DE\u5FC6",ie("noteLabel").textContent=Ab[l.invite],ie("note").placeholder=l.invite==="question"?"\u660E\u5E74\u5723\u8BDE\u8282\uFF0C\u4E00\u8D77\u53BB\u770B\u6781\u5149\u5417\uFF1F":l.invite==="wish"?"\u60F3\u548C\u4F60\u5728\u6D77\u8FB9\u7B49\u4E00\u6B21\u65E5\u51FA\u3002":"\u6709\u53E5\u8BDD\uFF0C\u6211\u7559\u5230\u4E86\u4ECA\u5929\u3002",ie("note").required=l.invite==="question"||l.invite==="wish",ie("note").setCustomValidity(ie("note").required&&!ie("note").value.trim()?"\u8BF7\u7559\u4E00\u53E5\u8BDD\u3002":""),ie("giftLink").disabled=l.pins.some(M=>M.photo),ie("giftLink").title=ie("giftLink").disabled?"\u7167\u7247\u8BF7\u7528\u4E92\u52A8\u6587\u4EF6\u5206\u4EAB":"",clearTimeout(d),d=setTimeout(v,65)}function S(M=!1){let y=t();h=null,c=!M&&(y.inbox||y.authored),u=M,g=y.base,a=structuredClone(y.design),l=structuredClone(y.extra);let b={...y.info};u&&(l.history=[...l.history,{from:b.from,line:y.line}].slice(-6),l.ink=[],l.invite="heart",[b.to,b.from]=[b.from,b.to],b.note="",b.memory="",g=null,a.looks=structuredClone(y.custom.looks),a.motif=y.custom.motif),ie("letterTitle").textContent=u?"\u5728\u8FD9\u573A\u96EA\u91CC\u56DE\u4FE1":"\u7ED9\u8C01\u5BC4\u8FD9\u573A\u96EA\uFF1F",ie("seal").querySelector("span").textContent=u?"\u5C01\u597D\u56DE\u4FE1":"\u505A\u597D\u4E86\uFF0C\u53BB\u5206\u4EAB",ie("pastLetter").hidden=!l.history.length;let T=l.history.at(-1);ie("pastLetter").textContent=T?(T.from||"\u4E0A\u4E00\u5C01\u4FE1")+" \xB7 "+T.line:"";for(let R of Em)ie(R).value=b[R];r.showModal(),r.scrollTop=0,w()}let A=Sm({get:()=>({info:x(),design:a}),apply(M){let y=(D,z)=>{for(let[W,V]of Object.entries(z))V===null?delete D[W]:D[W]=V},{looks:b,note:T,...R}=M;b&&b.forEach((D,z)=>y(a.looks[z],D)),T!==void 0&&(ie("note").value=T||""),y(a,R),w()}});ie("arrange").onclick=mm(i,A,{get:()=>({...x(),...l,chosen:c,design:a,custom:p().custom}),apply(M){let y={chapters:l.chapters,note:ie("note").value,invite:l.invite,looks:a.looks};l.chapters=M.chapters,M.note!==void 0&&(ie("note").value=M.note),M.invite&&(l.invite=M.invite),M.looks&&(a.looks=structuredClone(M.looks)),h=()=>{l.chapters=y.chapters,ie("note").value===M.note&&(ie("note").value=y.note),!c&&l.invite===M.invite&&(l.invite=y.invite),M.looks?.forEach((b,T)=>{for(let[R,D]of Object.entries(b))!(R in y.looks[T])&&a.looks[T][R]===D&&delete a.looks[T][R]})},w()},restore:w}),ie("undoStory").onclick=()=>{h?.(),h=null,w()};let E=Tm({get:()=>l,apply:M=>{Object.assign(l,M),w()}});ie("personal").onclick=ie("editCopy").onclick=()=>S(),ie("writeBack").onclick=()=>S(t().inbox),ie("ask").onclick=()=>A.open(),ie("hideNotes").onclick=()=>E.open(),ie("inkEntry").onclick=()=>{E.open(),ie("ks-ink").click()},ie("dress").onclick=ie("scenePreview").onclick=()=>ie("customize").click();for(let M of ie("invites").children)M.onclick=()=>{c=!0,l.invite=M.dataset.invite,w()};o.addEventListener("input",M=>{m(),M.target.id==="note"&&ie("note").setCustomValidity(ie("note").required&&!ie("note").value.trim()?"\u8BF7\u7559\u4E00\u53E5\u8BDD\u3002":""),(M.target.id==="memory"||M.target.id==="note")&&(clearTimeout(d),d=setTimeout(v,400))});let _=M=>{if(!r.open||!o.reportValidity()||document.querySelector("dialog[open]:not(#letter)"))return;let y=p();e({...y,design:a,extra:l,reply:u,base:Oo(y.info)}),r.close(),M==="test"?s():M==="share"&&ie("share").click()};return o.onsubmit=M=>{if(M.preventDefault(),o.classList.contains("sealed"))return;let y=f;o.classList.add("sealed"),setTimeout(()=>{f===y&&(o.classList.remove("sealed"),_("share"))},520)},ie("testStory").onclick=()=>_("test"),r.addEventListener("close",()=>{f++,clearTimeout(d),o.classList.remove("sealed"),ie("scenePreview").querySelector("canvas")?.remove(),n()}),vm(i,{current:()=>r.open?{design:a,base:Oo(x())}:t(),commit:M=>{r.open?a=M:e({design:M})},restore:()=>{n(),r.open&&w()}}),{draftGift:p,open:S}}var Hf=new Map([["lamp","\u8DEF\u706F"],["bench","\u957F\u6905"],["tree","\u5723\u8BDE\u6811"],["window","\u96FE\u7A97"]]);function Rb(i,t){let e=i.getContext("2d");if(!e)return t();let{width:n,height:s}=i.getBoundingClientRect();if(!n||!s)return t();let r=Math.min(window.devicePixelRatio||1,2);i.width=Math.round(n*r),i.height=Math.round(s*r),e.scale(r,r);let o=e.createLinearGradient(0,0,n,s);o.addColorStop(0,"#cce7f6e8"),o.addColorStop(.47,"#7499bba8"),o.addColorStop(1,"#d7eef9e0"),e.fillStyle=o,e.fillRect(0,0,n,s),e.fillStyle="#f0fbff66",e.strokeStyle="#f0fbff55",e.lineWidth=.7;for(let p=0;p<n*s/38;p++){let m=Math.random()*n,v=Math.random()*s;if(e.fillRect(m,v,Math.random()*1.6,1),!(p%23||Math.min(m,v,n-m,s-v)>42)){e.save(),e.translate(m,v),e.rotate(m),e.beginPath();for(let w=0;w<6;w++)e.rotate(Math.PI/3),e.moveTo(0,0),e.lineTo(0,4+Math.random()*13),e.moveTo(-3,8),e.lineTo(0,5),e.lineTo(3,8);e.stroke(),e.restore()}}let a=Math.max(20,Math.min(40,Math.min(n,s)*.18)),l=e.createRadialGradient(0,0,0,0,0,a);l.addColorStop(.72,"#000"),l.addColorStop(1,"#0000"),e.globalCompositeOperation="destination-out",e.fillStyle=l;let c=Math.ceil(n/10),h=Math.ceil(s/10),u=new Set;function d(p,m){e.save(),e.translate(p,m),e.fillRect(-a,-a,a*2,a*2),e.restore();for(let v=Math.max(0,Math.floor((m-a)/10));v<h&&v*10<m+a;v++)for(let w=Math.max(0,Math.floor((p-a)/10));w<c&&w*10<p+a;w++)Math.hypot(w*10+5-p,v*10+5-m)<a*.9&&u.add(v*c+w)}let f=null,g;function x(p){if(f!==p.pointerId)return;let m=i.getBoundingClientRect(),v=(p.clientX-m.left)*n/m.width,w=(p.clientY-m.top)*s/m.height,[S,A]=g||[v,w],E=Math.max(1,Math.ceil(Math.hypot(v-S,w-A)/(a*.3)));for(let _=1;_<=E;_++)d(S+(v-S)*_/E,A+(w-A)*_/E);g=[v,w],u.size>=c*h*.18&&(f=null,t())}i.onpointerdown=p=>{f!==null||p.button!==0||(i.setPointerCapture(p.pointerId),f=p.pointerId,g=null,x(p))},i.onpointermove=x,i.onlostpointercapture=p=>{f===p.pointerId&&(f=null)}}function Cm({spot:i,text:t,photo:e}){if(!Hf.has(i))return;let n=document.getElementById("unveil");n&&(n.close(),n.remove());let s=document.createElement("dialog");s.id="unveil",s.setAttribute("aria-labelledby","unveilTitle"),s.innerHTML=`
    <button type="button" class="close" aria-label="\u5173\u95ED">\xD7</button>
    <h2 id="unveilTitle"></h2>
    <div class="pane"><div class="memory"><p></p></div></div>`,s.querySelector("h2").textContent=Hf.get(i),s.querySelector("p").textContent=Array.from(String(t??"")).slice(0,120).join(""),s.querySelector(".close").onclick=()=>s.close(),s.onclose=()=>s.remove();let r=s.querySelector(".pane"),o=r.firstElementChild,a=typeof e=="string"&&/^data:image\/jpeg;base64,[A-Za-z0-9+/]+=*$/i.test(e);if(a){let c=new Image;c.alt=`${Hf.get(i)}\u7684\u56DE\u5FC6`,c.onerror=()=>c.remove(),c.src=e,o.prepend(c)}if(a||i==="bench"||i==="window"){s.classList.add("frozen"),o.inert=!0;let c=document.createElement("canvas");c.setAttribute("aria-hidden","true"),r.append(c);let h=document.createElement("button");h.type="button",h.id="unveilNow",h.textContent="\u4E00\u952E\u63ED\u5F00",s.append(h);let u=()=>{s.classList.remove("frozen"),o.inert=!1,document.activeElement===h&&s.querySelector(".close").focus(),h.remove()};h.onclick=u,document.body.append(s),s.showModal(),Rb(c,u)}else document.body.append(s),s.showModal();return s}var Rm={lamp:"\u8DEF\u706F",bench:"\u957F\u6905",tree:"\u5723\u8BDE\u6811",window:"\u96FE\u7A97"},Wf=[{site:"library",sky:"winter",shot:"wide",motif:"book",text:"\u56FE\u4E66\u9986\u5341\u70B9\u5173\u95E8\u3002\u90A3\u9635\u5B50\uFF0C\u6211\u603B\u76FC\u7740\u4E5D\u70B9\u4E94\u5341\u4E5D\u5206\u3002"},{site:"town",sky:"winter",shot:"rail",motif:"train",text:"\u6BD5\u4E1A\u90A3\u5929\uFF0C\u706B\u8F66\u628A\u6211\u4EEC\u5E26\u53BB\u4E86\u4E0D\u540C\u7684\u57CE\u5E02\u3002"},{site:"coast",sky:"dawn",shot:"wide",motif:"sea",text:"\u4E0B\u6B21\u89C1\u9762\uFF0C\u4E00\u8D77\u53BB\u770B\u6D77\u5427\u3002"}],Lh=[{spot:"lamp",text:"\u4E5D\u70B9\u4E94\u5341\u4E5D\u5206\uFF0C\u4F60\u4F1A\u7AD9\u5728\u8FD9\u76CF\u706F\u4E0B\uFF0C\u51B2\u6211\u6325\u6325\u624B\u3002",photo:""},{spot:"bench",text:"\u5750\u5728\u8FD9\u91CC\u7684\u65F6\u5019\uFF0C\u4F60\u628A\u56F4\u5DFE\u5206\u4E86\u6211\u4E00\u534A\u3002\u6211\u4E00\u76F4\u8BB0\u5F97\u3002",photo:""},{spot:"window",text:"\u4F60\u5728\u7A97\u4E0A\u5199\u4E86\u4E2A\u201C\u660E\u5929\u89C1\u201D\u3002\u540E\u6765\u6211\u6BCF\u5929\u90FD\u60F3\u89C1\u4F60\u3002",photo:""}];function Im(i,t){let e=document.getElementById("correspondence"),n=[],s=null,r=0;function o(c,h){s=null,r=0,i.replaceChildren(),t.hidden=!h.length,t.onclick=()=>{document.getElementById("letters").replaceChildren(...h.map(({from:u,line:d})=>{let f=document.createElement("p"),g=document.createElement("small");return g.textContent=u||"\u4E00\u5C01\u4FE1",f.append(g,document.createTextNode(d)),f})),e.showModal()},n=c.map(u=>{let d=document.createElement("button");return d.type="button",d.className="pin",d.dataset.pin=u.spot,d.innerHTML='<svg aria-hidden="true"><use href="#envelope"/></svg><span></span>',d.lastChild.textContent=Rm[u.spot],d.setAttribute("aria-label","\u6253\u5F00"+Rm[u.spot]+"\u7684\u56DE\u5FC6"),d.onclick=()=>{d.classList.add("read"),Cm(u)},i.append(d),d})}function a(c){for(let h of n){let[u,d]=c[h.dataset.pin];h.style.left=u+"px",h.style.top=d+"px"}}function l(c,h,u,d){let f=u&&n.find(g=>Math.hypot(g.offsetLeft-c,g.offsetTop-h)<42);return f!==s&&(s?.classList?.remove("aim"),s=f||null,r=0),s?(s.classList.add("aim"),(r+=d)>.58&&(s.click(),s.classList.remove("aim"),r=0,s=null),!0):!1}return{display:o,render:a,hover:l}}var Ib="#fff1d4",ui="#efcc8a",qf='Georgia, "Times New Roman", serif',Vo='"Songti SC", "Noto Serif CJK SC", "STSong", "SimSun", "PMingLiU", serif',Xf={book:"M0 20 Q-12 10 -33 16 L-33 -18 Q-15 -25 0 -14 Q15 -25 33 -18 L33 16 Q12 10 0 20 V-14 M-25 -10 Q-16 -13 -7 -8 M-25 -2 Q-16 -5 -7 0 M8 -8 Q17 -13 25 -10 M8 0 Q17 -5 25 -2 M13 -19 L13 -4 L19 -10 L24 -6 L24 -20",umbrella:"M-34 1 C-29 -37 29 -37 34 1 Q26 -9 18 1 Q9 -9 0 1 Q-9 -9 -18 1 Q-26 -9 -34 1 Z M0 -30 V-36 M-18 1 Q-16 -20 0 -27 Q16 -20 18 1 M0 1 V23 C0 37 19 36 19 22",train:"M-24 7 V-21 Q-24 -31 -13 -31 H13 Q24 -31 24 -21 V7 Q24 18 15 18 H-15 Q-24 18 -24 7 Z M-24 -19 H24 M-24 -1 H24 M0 -19 V-1 M-7 -25 H7 M-13 18 L-26 32 M13 18 L26 32 M-20 26 H20 M-12 8 m-3 0a3 3 0 1 0 6 0a3 3 0 1 0 -6 0 M12 8 m-3 0a3 3 0 1 0 6 0a3 3 0 1 0 -6 0",sea:"M-33 8 Q-25 1 -17 8 T-1 8 T15 8 T31 8 M-27 20 Q-20 14 -13 20 T1 20 T15 20 T29 20 M-15 2 A15 15 0 0 1 15 2 M0 -23 V-31 M-25 -19 L-20 -14 M25 -19 L20 -14 M-33 -3 H-24 M33 -3 H24",coffee:"M-28 -4 H18 V3 Q18 23 -5 23 Q-28 23 -28 3 Z M18 -1 C40 -8 37 17 15 14 M-32 25 Q-4 35 26 25 M-6 -13 C3 -22 -14 -25 -4 -35 M7 -13 C16 -21 1 -23 10 -30 M-19 -13 C-11 -21 -24 -23 -16 -30",flower:"M-3 0 C-22 -1 -25 -21 -21 -29 Q-13 -26 -7 -20 Q0 -34 6 -30 L13 -21 L22 -29 Q26 -3 2 0 M-21 -29 Q-1 -21 7 -3 M22 -29 Q7 -18 1 -10 M0 0 Q-2 13 1 32 M0 22 Q-19 22 -26 4 Q-6 4 0 22 M0 27 Q5 8 26 7 Q21 25 0 27",star:"M0 -34 L8 -10 L33 -9 L13 6 L20 31 L0 16 L-20 31 L-13 6 L-33 -9 L-8 -10 Z M0 -34 V1 L20 31 M-20 31 L0 1 L33 -9 M0 16 V1 L-33 -9"};function Fs(i,t,e,n=2){i.strokeStyle=e,i.lineWidth=n,i.stroke(new Path2D(t))}function Dh(i,t,e,n,s){i.save(),i.translate(t,e),i.scale(n,n),i.fillStyle=s,i.fill(new Path2D("M0 -1 Q.08 -.08 .8 0 Q.08 .08 0 1 Q-.08 .08 -.8 0 Q-.08 -.08 0 -1")),i.restore()}function Ns(i,t,e,n,s,r,o=2){i.beginPath(),i.arc(t,e,n,0,Math.PI*2),s&&(i.fillStyle=s,i.fill()),r&&(i.strokeStyle=r,i.lineWidth=o,i.stroke())}function Go(i,t,e,n,s,r,o=0,a=1100){i.save(),i.font=s,i.fillStyle=r,i.textAlign="center",i.textBaseline="middle","letterSpacing"in i&&(i.letterSpacing=o+"px"),s.includes("Songti")&&(i.lineWidth=s.startsWith("3")?.7:1.1,i.strokeStyle=r,i.strokeText(t,e+o*.5,n,a)),i.fillText(t,e+o*.5,n,a),i.restore()}function Pb(i,t,e){let n=globalThis.Intl?.Segmenter?Array.from(new Intl.Segmenter("zh",{granularity:"grapheme"}).segment(t),a=>a.segment):Array.from(t),s=n.length;if(!s)return[];let r=i.measureText(t).width;if(r<=e)return[t];let o=Math.ceil(r/e);for(let a=o;a<=Math.max(3,o+1);a++){let h=function(d,f){let g=d+"/"+f;if(c.has(g))return c.get(g);let x=null;for(let p=f===1?s:d+1;p<=s-f+1;p++){let m=n.slice(d,p).join("").trim();if(!m)continue;let v=i.measureText(m).width;if(v>e)break;let w=f===1?{score:0,rows:[]}:h(p,f-1);if(!w)continue;let S=w.score+Math.pow((v-l)/48,2);(/^[。，！？、：；…）】》」”’.,!?:)]/u.test(m)||/[（【《「“‘(]$/u.test(m))&&(S+=1e3),p<s&&/[a-z0-9]/i.test(n[p-1])&&/[a-z0-9]/i.test(n[p])&&(S+=55),/^[的了着过地得吗呢吧啊呀]/u.test(m)&&(S+=14),/[，。！？、；…,.!?]$/u.test(m)&&(S-=76),v<l*.4&&(S+=55),(!x||S<x.score)&&(x={rows:[m,...w.rows],score:S})}return c.set(g,x),x},l=r/a,c=new Map,u=h(0,a);if(u)return u.rows}return[t]}function Lb(i,t,e,n){let s=t.trim().split(/[\r\n]+/u).map(g=>g.trim()).filter(Boolean),r=55,o;for(let g of[s,[s.join(" ")]]){for(r=55;r>=45&&(i.font=r+"px "+Vo,o=g.flatMap(x=>Pb(i,x,986)),!(o.length<=3));r-=2);if(o.length<=3)break}let a=o.length>=3&&e&&n,l=a?67:Math.min(81,Math.round(r*1.4)),c=e?a?69:79:0,h=n?a?69:78:0,d=1360-(l*(o.length-1)+c+h)/2;function f(g,x,p){i.save(),i.font="41px "+Vo;let m=Math.min(760,i.measureText(x).width);i.font="italic 36px "+qf;let v=i.measureText(g).width;Go(i,g,600-m/2-11,p-2,i.font,ui),Go(i,x,600+v/2+11,p,"41px "+Vo,"#f4d49b",0,760),i.restore()}e&&f("To",e,d),d+=c,o.forEach((g,x)=>{Go(i,g,600,d+l*x,r+"px "+Vo,Ib,0,1e3)}),n&&f("From",n,d+(o.length-1)*l+h)}function Db(i,t,e,n){i.save(),i.translate(600,n);let s=/^#[\da-f]{6}$/i.test(e)?e:"#efaf61";for(let a of[-1,1]){i.save(),i.scale(a,1),Fs(i,"M67 18 Q119 -8 191 0",ui,1.65);for(let l=0;l<5;l++){let c=82+l*18,h=12-l*3.3+l*l*.12;for(let u of[-1,1])i.save(),i.translate(c,h),i.rotate(u*.56-.14),i.fillStyle=l%2?"#dcad66":"#f7d79f",i.fill(new Path2D("M0 0 Q10 -7 24 0 Q10 6 0 0")),i.restore()}Ns(i,92,-11,4,s,ui,1.2),Ns(i,139,14,3.5,s,ui,1.1),Dh(i,205,0,12,ui),i.restore()}i.save(),i.shadowColor="#020917ac",i.shadowBlur=26,i.shadowOffsetY=9,Ns(i,0,0,69,"#07182d"),i.restore();let r=i.createLinearGradient(-50,-50,49,51);["#c39045","#ffe7bb","#bf8a44","#ffecc4","#b78243"].forEach((a,l)=>r.addColorStop(l/4,a)),Ns(i,0,0,68,"#0b182b",r,3);let o=i.createRadialGradient(-19,-24,1,0,0,60);o.addColorStop(0,s+"66"),o.addColorStop(1,s+"0d"),Ns(i,0,0,59,o,r,1.8);for(let a=0;a<36;a++){let l=a*Math.PI/18;Ns(i,Math.sin(l)*63.5,Math.cos(l)*63.5,1.1,ui)}i.save(),t==="umbrella"&&i.rotate(-.22),i.scale(1.13,1.13),Fs(i,Object.prototype.hasOwnProperty.call(Xf,t)?Xf[t]:Xf.star,"#ffdea0",2.6),i.restore(),i.restore()}function Ub(i){let t=i.createLinearGradient(0,0,1200,1650);["#b8854c","#fae1b0","#b98749","#fee7b4","#a67946"].forEach((e,n)=>t.addColorStop(n/4,e)),i.strokeStyle=t,i.lineWidth=2.6,i.strokeRect(28,28,1144,1594),Fs(i,"M88 44 H1112 Q1112 88 1156 88 V1562 Q1112 1562 1112 1606 H88 Q88 1562 44 1562 V88 Q88 88 88 44 Z",t,1.4);for(let e of[0,1200])for(let n of[0,1650])i.save(),i.translate(e,n),i.scale(e?-1:1,n?-1:1),Dh(i,58,58,20,t),Ns(i,82,82,3,t),Fs(i,"M44 117 V97 Q97 97 97 44 H117",t,1.3),i.restore()}function Pm(i,t,e,n,s,r,o,a){i.save(),"letterSpacing"in i||(o=0);function l(){return i.font=n+"px "+s,"letterSpacing"in i&&(i.letterSpacing=o+"px"),i.measureText(t).width}let c=l();for(;c>a&&o>0;)o=Math.max(0,o-1),c=l();return c>a&&(n=Math.max(24,Math.floor(n*a/c)),c=l()),Go(i,t,600,e,i.font,r,o,a),i.restore(),Math.ceil((Math.min(c,a)+o)/2)}function Lm({to:i="",from:t="",note:e="",line:n="",motif:s="star",scarf:r,scene:o,duration:a=""}={}){let l=String(a||"").trim(),c=document.createElement("canvas");c.width=1200,c.height=1650;let h=c.getContext("2d",{alpha:!1});h.imageSmoothingEnabled=!0,h.imageSmoothingQuality="high",h.lineCap="round",h.lineJoin="round",h.fillStyle="#091930",h.fillRect(0,0,1200,1650),o?.width&&o?.height&&h.drawImage(o,0,0,1200,1200);let u=h.createLinearGradient(0,0,0,1200);[[0,"#061321ed"],[.08,"#061321a0"],[.18,"#06132100"],[.8,"#09193000"],[.89,"#09193028"],[.95,"#091930eb"],[1,"#091930"]].forEach(([v,w])=>u.addColorStop(v,w)),h.fillStyle=u,h.fillRect(0,0,1200,1200);let d=h.createRadialGradient(600,1190,0,600,1190,705);d.addColorStop(0,"#1a354f"),d.addColorStop(.67,"#0c203a"),d.addColorStop(1,"#07152a"),h.fillStyle=d,h.fillRect(0,1112,1200,538),Fs(h,"M45 1112 H371 M829 1112 H1155","#e6bd7b",2),Fs(h,"M45 1121 H333 M867 1121 H1155","#bb8f56",1),Db(h,s,r,1112),Ub(h),h.save(),h.shadowColor="#020615",h.shadowBlur=12;let f=238;l?f=Pm(h,"DEC. 24 \xB7 23:59:60",99,31,qf,"#ffdfa8",7.5,740)+36:Go(h,"THE 61ST SECOND",600,99,"31px "+qf,"#ffdfa8",7.5);for(let v of[-1,1])Dh(h,600+v*f,99,12,ui),Fs(h,"M"+(600+v*(f+22))+" 99h"+v*72,ui,1.6);h.restore();let g=String(e||"").trim()||String(n||"").trim()||"\u4E0B\u6B21\u4E0B\u96EA\uFF0C\u6211\u4EEC\u8FD8\u5728\u8FD9\u91CC\u89C1\u3002";Lb(h,g,String(i||"").trim(),String(t||"").trim());let x=150;l?x=Pm(h,"\u8FD9\u4E00\u79D2\uFF0C\u6211\u4EEC\u8FC7\u4E86 "+l,1564,33,Vo,ui,3,800)+32:Go(h,"\u51AC\u591C\u7B2C 61 \u79D2",600,1564,"33px "+Vo,ui,5);let p=x+22,m=Math.max(356,p+48);for(let v of[-1,1])h.save(),h.translate(600,1562),h.scale(v,1),Dh(h,x,0,10,ui),Fs(h,`M${p} 0 H${m}`,"#be945b",1.4),Ns(h,m+9,0,2.4,ui),h.restore();return c}var Ho=function(i,t){let s=i,r=Ka[t],o=null,a=0,l=null,c=[],h={},u=function(_,M){a=s*4+17,o=(function(y){let b=new Array(y);for(let T=0;T<y;T+=1){b[T]=new Array(y);for(let R=0;R<y;R+=1)b[T][R]=null}return b})(a),d(0,0),d(a-7,0),d(0,a-7),x(),g(),m(_,M),s>=7&&p(_),l==null&&(l=S(s,r,c)),v(l,M)},d=function(_,M){for(let y=-1;y<=7;y+=1)if(!(_+y<=-1||a<=_+y))for(let b=-1;b<=7;b+=1)M+b<=-1||a<=M+b||(0<=y&&y<=6&&(b==0||b==6)||0<=b&&b<=6&&(y==0||y==6)||2<=y&&y<=4&&2<=b&&b<=4?o[_+y][M+b]=!0:o[_+y][M+b]=!1)},f=function(){let _=0,M=0;for(let y=0;y<8;y+=1){u(!0,y);let b=ks.getLostPoint(h);(y==0||_>b)&&(_=b,M=y)}return M},g=function(){for(let _=8;_<a-8;_+=1)o[_][6]==null&&(o[_][6]=_%2==0);for(let _=8;_<a-8;_+=1)o[6][_]==null&&(o[6][_]=_%2==0)},x=function(){let _=ks.getPatternPosition(s);for(let M=0;M<_.length;M+=1)for(let y=0;y<_.length;y+=1){let b=_[M],T=_[y];if(o[b][T]==null)for(let R=-2;R<=2;R+=1)for(let D=-2;D<=2;D+=1)R==-2||R==2||D==-2||D==2||R==0&&D==0?o[b+R][T+D]=!0:o[b+R][T+D]=!1}},p=function(_){let M=ks.getBCHTypeNumber(s);for(let y=0;y<18;y+=1){let b=!_&&(M>>y&1)==1;o[Math.floor(y/3)][y%3+a-8-3]=b}for(let y=0;y<18;y+=1){let b=!_&&(M>>y&1)==1;o[y%3+a-8-3][Math.floor(y/3)]=b}},m=function(_,M){let y=r<<3|M,b=ks.getBCHTypeInfo(y);for(let T=0;T<15;T+=1){let R=!_&&(b>>T&1)==1;T<6?o[T][8]=R:T<8?o[T+1][8]=R:o[a-15+T][8]=R}for(let T=0;T<15;T+=1){let R=!_&&(b>>T&1)==1;T<8?o[8][a-T-1]=R:T<9?o[8][15-T-1+1]=R:o[8][15-T-1]=R}o[a-8][8]=!_},v=function(_,M){let y=-1,b=a-1,T=7,R=0,D=ks.getMaskFunction(M);for(let z=a-1;z>0;z-=2)for(z==6&&(z-=1);;){for(let W=0;W<2;W+=1)if(o[b][z-W]==null){let V=!1;R<_.length&&(V=(_[R]>>>T&1)==1),D(b,z-W)&&(V=!V),o[b][z-W]=V,T-=1,T==-1&&(R+=1,T=7)}if(b+=y,b<0||a<=b){b-=y,y=-y;break}}},w=function(_,M){let y=0,b=0,T=0,R=new Array(M.length),D=new Array(M.length);for(let Y=0;Y<M.length;Y+=1){let G=M[Y].dataCount,Z=M[Y].totalCount-G;b=Math.max(b,G),T=Math.max(T,Z),R[Y]=new Array(G);for(let Q=0;Q<R[Y].length;Q+=1)R[Y][Q]=255&_.getBuffer()[Q+y];y+=G;let F=ks.getErrorCorrectPolynomial(Z),k=Qa(R[Y],F.getLength()-1).mod(F);D[Y]=new Array(F.getLength()-1);for(let Q=0;Q<D[Y].length;Q+=1){let ct=Q+k.getLength()-D[Y].length;D[Y][Q]=ct>=0?k.getAt(ct):0}}let z=0;for(let Y=0;Y<M.length;Y+=1)z+=M[Y].totalCount;let W=new Array(z),V=0;for(let Y=0;Y<b;Y+=1)for(let G=0;G<M.length;G+=1)Y<R[G].length&&(W[V]=R[G][Y],V+=1);for(let Y=0;Y<T;Y+=1)for(let G=0;G<M.length;G+=1)Y<D[G].length&&(W[V]=D[G][Y],V+=1);return W},S=function(_,M,y){let b=Dm.getRSBlocks(_,M),T=Um();for(let D=0;D<y.length;D+=1){let z=y[D];T.put(z.getMode(),4),T.put(z.getLength(),ks.getLengthInBits(z.getMode(),_)),z.write(T)}let R=0;for(let D=0;D<b.length;D+=1)R+=b[D].dataCount;if(T.getLengthInBits()>R*8)throw"code length overflow. ("+T.getLengthInBits()+">"+R*8+")";for(T.getLengthInBits()+4<=R*8&&T.put(0,4);T.getLengthInBits()%8!=0;)T.putBit(!1);for(;!(T.getLengthInBits()>=R*8||(T.put(236,8),T.getLengthInBits()>=R*8));)T.put(17,8);return w(T,b)};h.addData=function(_,M){M=M||"Byte";let y=null;switch(M){case"Numeric":y=Nb(_);break;case"Alphanumeric":y=Fb(_);break;case"Byte":y=Ob(_);break;case"Kanji":y=kb(_);break;default:throw"mode:"+M}c.push(y),l=null},h.isDark=function(_,M){if(_<0||a<=_||M<0||a<=M)throw _+","+M;return o[_][M]},h.getModuleCount=function(){return a},h.make=function(){if(s<1){let _=1;for(;_<40;_++){let M=Dm.getRSBlocks(_,r),y=Um();for(let T=0;T<c.length;T++){let R=c[T];y.put(R.getMode(),4),y.put(R.getLength(),ks.getLengthInBits(R.getMode(),_)),R.write(y)}let b=0;for(let T=0;T<M.length;T++)b+=M[T].dataCount;if(y.getLengthInBits()<=b*8)break}s=_}u(!1,f())},h.createTableTag=function(_,M){_=_||2,M=typeof M>"u"?_*4:M;let y="";y+='<table style="',y+=" border-width: 0px; border-style: none;",y+=" border-collapse: collapse;",y+=" padding: 0px; margin: "+M+"px;",y+='">',y+="<tbody>";for(let b=0;b<h.getModuleCount();b+=1){y+="<tr>";for(let T=0;T<h.getModuleCount();T+=1)y+='<td style="',y+=" border-width: 0px; border-style: none;",y+=" border-collapse: collapse;",y+=" padding: 0px; margin: 0px;",y+=" width: "+_+"px;",y+=" height: "+_+"px;",y+=" background-color: ",y+=h.isDark(b,T)?"#000000":"#ffffff",y+=";",y+='"/>';y+="</tr>"}return y+="</tbody>",y+="</table>",y},h.createSvgTag=function(_,M,y,b){let T={};typeof arguments[0]=="object"&&(T=arguments[0],_=T.cellSize,M=T.margin,y=T.alt,b=T.title),_=_||2,M=typeof M>"u"?_*4:M,y=typeof y=="string"?{text:y}:y||{},y.text=y.text||null,y.id=y.text?y.id||"qrcode-description":null,b=typeof b=="string"?{text:b}:b||{},b.text=b.text||null,b.id=b.text?b.id||"qrcode-title":null;let R=h.getModuleCount()*_+M*2,D,z,W,V,Y="",G;for(G="l"+_+",0 0,"+_+" -"+_+",0 0,-"+_+"z ",Y+='<svg version="1.1" xmlns="http://www.w3.org/2000/svg"',Y+=T.scalable?"":' width="'+R+'px" height="'+R+'px"',Y+=' viewBox="0 0 '+R+" "+R+'" ',Y+=' preserveAspectRatio="xMinYMin meet"',Y+=b.text||y.text?' role="img" aria-labelledby="'+A([b.id,y.id].join(" ").trim())+'"':"",Y+=">",Y+=b.text?'<title id="'+A(b.id)+'">'+A(b.text)+"</title>":"",Y+=y.text?'<description id="'+A(y.id)+'">'+A(y.text)+"</description>":"",Y+='<rect width="100%" height="100%" fill="white" cx="0" cy="0"/>',Y+='<path d="',W=0;W<h.getModuleCount();W+=1)for(V=W*_+M,D=0;D<h.getModuleCount();D+=1)h.isDark(W,D)&&(z=D*_+M,Y+="M"+z+","+V+G);return Y+='" stroke="transparent" fill="black"/>',Y+="</svg>",Y},h.createDataURL=function(_,M){_=_||2,M=typeof M>"u"?_*4:M;let y=h.getModuleCount()*_+M*2,b=M,T=y-M;return Gb(y,y,function(R,D){if(b<=R&&R<T&&b<=D&&D<T){let z=Math.floor((R-b)/_),W=Math.floor((D-b)/_);return h.isDark(W,z)?0:1}else return 1})},h.createImgTag=function(_,M,y){_=_||2,M=typeof M>"u"?_*4:M;let b=h.getModuleCount()*_+M*2,T="";return T+="<img",T+=' src="',T+=h.createDataURL(_,M),T+='"',T+=' width="',T+=b,T+='"',T+=' height="',T+=b,T+='"',y&&(T+=' alt="',T+=A(y),T+='"'),T+="/>",T};let A=function(_){let M="";for(let y=0;y<_.length;y+=1){let b=_.charAt(y);switch(b){case"<":M+="&lt;";break;case">":M+="&gt;";break;case"&":M+="&amp;";break;case'"':M+="&quot;";break;default:M+=b;break}}return M},E=function(_){_=typeof _>"u"?2:_;let y=h.getModuleCount()*1+_*2,b=_,T=y-_,R,D,z,W,V,Y={"\u2588\u2588":"\u2588","\u2588 ":"\u2580"," \u2588":"\u2584","  ":" "},G={"\u2588\u2588":"\u2580","\u2588 ":"\u2580"," \u2588":" ","  ":" "},Z="";for(R=0;R<y;R+=2){for(z=Math.floor((R-b)/1),W=Math.floor((R+1-b)/1),D=0;D<y;D+=1)V="\u2588",b<=D&&D<T&&b<=R&&R<T&&h.isDark(z,Math.floor((D-b)/1))&&(V=" "),b<=D&&D<T&&b<=R+1&&R+1<T&&h.isDark(W,Math.floor((D-b)/1))?V+=" ":V+="\u2588",Z+=_<1&&R+1>=T?G[V]:Y[V];Z+=`
`}return y%2&&_>0?Z.substring(0,Z.length-y-1)+Array(y+1).join("\u2580"):Z.substring(0,Z.length-1)};return h.createASCII=function(_,M){if(_=_||1,_<2)return E(M);_-=1,M=typeof M>"u"?_*2:M;let y=h.getModuleCount()*_+M*2,b=M,T=y-M,R,D,z,W,V=Array(_+1).join("\u2588\u2588"),Y=Array(_+1).join("  "),G="",Z="";for(R=0;R<y;R+=1){for(z=Math.floor((R-b)/_),Z="",D=0;D<y;D+=1)W=1,b<=D&&D<T&&b<=R&&R<T&&h.isDark(z,Math.floor((D-b)/_))&&(W=0),Z+=W?V:Y;for(z=0;z<_;z+=1)G+=Z+`
`}return G.substring(0,G.length-1)},h.renderTo2dContext=function(_,M){M=M||2;let y=h.getModuleCount();for(let b=0;b<y;b++)for(let T=0;T<y;T++)_.fillStyle=h.isDark(b,T)?"black":"white",_.fillRect(T*M,b*M,M,M)},h};Ho.stringToBytes=function(i){let t=[];for(let e=0;e<i.length;e+=1){let n=i.charCodeAt(e);t.push(n&255)}return t};Ho.createStringToBytes=function(i,t){let e=(function(){let s=zb(i),r=function(){let l=s.read();if(l==-1)throw"eof";return l},o=0,a={};for(;;){let l=s.read();if(l==-1)break;let c=r(),h=r(),u=r(),d=String.fromCharCode(l<<8|c),f=h<<8|u;a[d]=f,o+=1}if(o!=t)throw o+" != "+t;return a})(),n=63;return function(s){let r=[];for(let o=0;o<s.length;o+=1){let a=s.charCodeAt(o);if(a<128)r.push(a);else{let l=e[s.charAt(o)];typeof l=="number"?(l&255)==l?r.push(l):(r.push(l>>>8),r.push(l&255)):r.push(n)}}return r}};var Tn={MODE_NUMBER:1,MODE_ALPHA_NUM:2,MODE_8BIT_BYTE:4,MODE_KANJI:8},Ka={L:1,M:0,Q:3,H:2},Os={PATTERN000:0,PATTERN001:1,PATTERN010:2,PATTERN011:3,PATTERN100:4,PATTERN101:5,PATTERN110:6,PATTERN111:7},ks=(function(){let i=[[],[6,18],[6,22],[6,26],[6,30],[6,34],[6,22,38],[6,24,42],[6,26,46],[6,28,50],[6,30,54],[6,32,58],[6,34,62],[6,26,46,66],[6,26,48,70],[6,26,50,74],[6,30,54,78],[6,30,56,82],[6,30,58,86],[6,34,62,90],[6,28,50,72,94],[6,26,50,74,98],[6,30,54,78,102],[6,28,54,80,106],[6,32,58,84,110],[6,30,58,86,114],[6,34,62,90,118],[6,26,50,74,98,122],[6,30,54,78,102,126],[6,26,52,78,104,130],[6,30,56,82,108,134],[6,34,60,86,112,138],[6,30,58,86,114,142],[6,34,62,90,118,146],[6,30,54,78,102,126,150],[6,24,50,76,102,128,154],[6,28,54,80,106,132,158],[6,32,58,84,110,136,162],[6,26,54,82,110,138,166],[6,30,58,86,114,142,170]],t=1335,e=7973,n=21522,s={},r=function(o){let a=0;for(;o!=0;)a+=1,o>>>=1;return a};return s.getBCHTypeInfo=function(o){let a=o<<10;for(;r(a)-r(t)>=0;)a^=t<<r(a)-r(t);return(o<<10|a)^n},s.getBCHTypeNumber=function(o){let a=o<<12;for(;r(a)-r(e)>=0;)a^=e<<r(a)-r(e);return o<<12|a},s.getPatternPosition=function(o){return i[o-1]},s.getMaskFunction=function(o){switch(o){case Os.PATTERN000:return function(a,l){return(a+l)%2==0};case Os.PATTERN001:return function(a,l){return a%2==0};case Os.PATTERN010:return function(a,l){return l%3==0};case Os.PATTERN011:return function(a,l){return(a+l)%3==0};case Os.PATTERN100:return function(a,l){return(Math.floor(a/2)+Math.floor(l/3))%2==0};case Os.PATTERN101:return function(a,l){return a*l%2+a*l%3==0};case Os.PATTERN110:return function(a,l){return(a*l%2+a*l%3)%2==0};case Os.PATTERN111:return function(a,l){return(a*l%3+(a+l)%2)%2==0};default:throw"bad maskPattern:"+o}},s.getErrorCorrectPolynomial=function(o){let a=Qa([1],0);for(let l=0;l<o;l+=1)a=a.multiply(Qa([1,Bs.gexp(l)],0));return a},s.getLengthInBits=function(o,a){if(1<=a&&a<10)switch(o){case Tn.MODE_NUMBER:return 10;case Tn.MODE_ALPHA_NUM:return 9;case Tn.MODE_8BIT_BYTE:return 8;case Tn.MODE_KANJI:return 8;default:throw"mode:"+o}else if(a<27)switch(o){case Tn.MODE_NUMBER:return 12;case Tn.MODE_ALPHA_NUM:return 11;case Tn.MODE_8BIT_BYTE:return 16;case Tn.MODE_KANJI:return 10;default:throw"mode:"+o}else if(a<41)switch(o){case Tn.MODE_NUMBER:return 14;case Tn.MODE_ALPHA_NUM:return 13;case Tn.MODE_8BIT_BYTE:return 16;case Tn.MODE_KANJI:return 12;default:throw"mode:"+o}else throw"type:"+a},s.getLostPoint=function(o){let a=o.getModuleCount(),l=0;for(let u=0;u<a;u+=1)for(let d=0;d<a;d+=1){let f=0,g=o.isDark(u,d);for(let x=-1;x<=1;x+=1)if(!(u+x<0||a<=u+x))for(let p=-1;p<=1;p+=1)d+p<0||a<=d+p||x==0&&p==0||g==o.isDark(u+x,d+p)&&(f+=1);f>5&&(l+=3+f-5)}for(let u=0;u<a-1;u+=1)for(let d=0;d<a-1;d+=1){let f=0;o.isDark(u,d)&&(f+=1),o.isDark(u+1,d)&&(f+=1),o.isDark(u,d+1)&&(f+=1),o.isDark(u+1,d+1)&&(f+=1),(f==0||f==4)&&(l+=3)}for(let u=0;u<a;u+=1)for(let d=0;d<a-6;d+=1)o.isDark(u,d)&&!o.isDark(u,d+1)&&o.isDark(u,d+2)&&o.isDark(u,d+3)&&o.isDark(u,d+4)&&!o.isDark(u,d+5)&&o.isDark(u,d+6)&&(l+=40);for(let u=0;u<a;u+=1)for(let d=0;d<a-6;d+=1)o.isDark(d,u)&&!o.isDark(d+1,u)&&o.isDark(d+2,u)&&o.isDark(d+3,u)&&o.isDark(d+4,u)&&!o.isDark(d+5,u)&&o.isDark(d+6,u)&&(l+=40);let c=0;for(let u=0;u<a;u+=1)for(let d=0;d<a;d+=1)o.isDark(d,u)&&(c+=1);let h=Math.abs(100*c/a/a-50)/5;return l+=h*10,l},s})(),Bs=(function(){let i=new Array(256),t=new Array(256);for(let n=0;n<8;n+=1)i[n]=1<<n;for(let n=8;n<256;n+=1)i[n]=i[n-4]^i[n-5]^i[n-6]^i[n-8];for(let n=0;n<255;n+=1)t[i[n]]=n;let e={};return e.glog=function(n){if(n<1)throw"glog("+n+")";return t[n]},e.gexp=function(n){for(;n<0;)n+=255;for(;n>=256;)n-=255;return i[n]},e})(),Qa=function(i,t){if(typeof i.length>"u")throw i.length+"/"+t;let e=(function(){let s=0;for(;s<i.length&&i[s]==0;)s+=1;let r=new Array(i.length-s+t);for(let o=0;o<i.length-s;o+=1)r[o]=i[o+s];return r})(),n={};return n.getAt=function(s){return e[s]},n.getLength=function(){return e.length},n.multiply=function(s){let r=new Array(n.getLength()+s.getLength()-1);for(let o=0;o<n.getLength();o+=1)for(let a=0;a<s.getLength();a+=1)r[o+a]^=Bs.gexp(Bs.glog(n.getAt(o))+Bs.glog(s.getAt(a)));return Qa(r,0)},n.mod=function(s){if(n.getLength()-s.getLength()<0)return n;let r=Bs.glog(n.getAt(0))-Bs.glog(s.getAt(0)),o=new Array(n.getLength());for(let a=0;a<n.getLength();a+=1)o[a]=n.getAt(a);for(let a=0;a<s.getLength();a+=1)o[a]^=Bs.gexp(Bs.glog(s.getAt(a))+r);return Qa(o,0).mod(s)},n},Dm=(function(){let i=[[1,26,19],[1,26,16],[1,26,13],[1,26,9],[1,44,34],[1,44,28],[1,44,22],[1,44,16],[1,70,55],[1,70,44],[2,35,17],[2,35,13],[1,100,80],[2,50,32],[2,50,24],[4,25,9],[1,134,108],[2,67,43],[2,33,15,2,34,16],[2,33,11,2,34,12],[2,86,68],[4,43,27],[4,43,19],[4,43,15],[2,98,78],[4,49,31],[2,32,14,4,33,15],[4,39,13,1,40,14],[2,121,97],[2,60,38,2,61,39],[4,40,18,2,41,19],[4,40,14,2,41,15],[2,146,116],[3,58,36,2,59,37],[4,36,16,4,37,17],[4,36,12,4,37,13],[2,86,68,2,87,69],[4,69,43,1,70,44],[6,43,19,2,44,20],[6,43,15,2,44,16],[4,101,81],[1,80,50,4,81,51],[4,50,22,4,51,23],[3,36,12,8,37,13],[2,116,92,2,117,93],[6,58,36,2,59,37],[4,46,20,6,47,21],[7,42,14,4,43,15],[4,133,107],[8,59,37,1,60,38],[8,44,20,4,45,21],[12,33,11,4,34,12],[3,145,115,1,146,116],[4,64,40,5,65,41],[11,36,16,5,37,17],[11,36,12,5,37,13],[5,109,87,1,110,88],[5,65,41,5,66,42],[5,54,24,7,55,25],[11,36,12,7,37,13],[5,122,98,1,123,99],[7,73,45,3,74,46],[15,43,19,2,44,20],[3,45,15,13,46,16],[1,135,107,5,136,108],[10,74,46,1,75,47],[1,50,22,15,51,23],[2,42,14,17,43,15],[5,150,120,1,151,121],[9,69,43,4,70,44],[17,50,22,1,51,23],[2,42,14,19,43,15],[3,141,113,4,142,114],[3,70,44,11,71,45],[17,47,21,4,48,22],[9,39,13,16,40,14],[3,135,107,5,136,108],[3,67,41,13,68,42],[15,54,24,5,55,25],[15,43,15,10,44,16],[4,144,116,4,145,117],[17,68,42],[17,50,22,6,51,23],[19,46,16,6,47,17],[2,139,111,7,140,112],[17,74,46],[7,54,24,16,55,25],[34,37,13],[4,151,121,5,152,122],[4,75,47,14,76,48],[11,54,24,14,55,25],[16,45,15,14,46,16],[6,147,117,4,148,118],[6,73,45,14,74,46],[11,54,24,16,55,25],[30,46,16,2,47,17],[8,132,106,4,133,107],[8,75,47,13,76,48],[7,54,24,22,55,25],[22,45,15,13,46,16],[10,142,114,2,143,115],[19,74,46,4,75,47],[28,50,22,6,51,23],[33,46,16,4,47,17],[8,152,122,4,153,123],[22,73,45,3,74,46],[8,53,23,26,54,24],[12,45,15,28,46,16],[3,147,117,10,148,118],[3,73,45,23,74,46],[4,54,24,31,55,25],[11,45,15,31,46,16],[7,146,116,7,147,117],[21,73,45,7,74,46],[1,53,23,37,54,24],[19,45,15,26,46,16],[5,145,115,10,146,116],[19,75,47,10,76,48],[15,54,24,25,55,25],[23,45,15,25,46,16],[13,145,115,3,146,116],[2,74,46,29,75,47],[42,54,24,1,55,25],[23,45,15,28,46,16],[17,145,115],[10,74,46,23,75,47],[10,54,24,35,55,25],[19,45,15,35,46,16],[17,145,115,1,146,116],[14,74,46,21,75,47],[29,54,24,19,55,25],[11,45,15,46,46,16],[13,145,115,6,146,116],[14,74,46,23,75,47],[44,54,24,7,55,25],[59,46,16,1,47,17],[12,151,121,7,152,122],[12,75,47,26,76,48],[39,54,24,14,55,25],[22,45,15,41,46,16],[6,151,121,14,152,122],[6,75,47,34,76,48],[46,54,24,10,55,25],[2,45,15,64,46,16],[17,152,122,4,153,123],[29,74,46,14,75,47],[49,54,24,10,55,25],[24,45,15,46,46,16],[4,152,122,18,153,123],[13,74,46,32,75,47],[48,54,24,14,55,25],[42,45,15,32,46,16],[20,147,117,4,148,118],[40,75,47,7,76,48],[43,54,24,22,55,25],[10,45,15,67,46,16],[19,148,118,6,149,119],[18,75,47,31,76,48],[34,54,24,34,55,25],[20,45,15,61,46,16]],t=function(s,r){let o={};return o.totalCount=s,o.dataCount=r,o},e={},n=function(s,r){switch(r){case Ka.L:return i[(s-1)*4+0];case Ka.M:return i[(s-1)*4+1];case Ka.Q:return i[(s-1)*4+2];case Ka.H:return i[(s-1)*4+3];default:return}};return e.getRSBlocks=function(s,r){let o=n(s,r);if(typeof o>"u")throw"bad rs block @ typeNumber:"+s+"/errorCorrectionLevel:"+r;let a=o.length/3,l=[];for(let c=0;c<a;c+=1){let h=o[c*3+0],u=o[c*3+1],d=o[c*3+2];for(let f=0;f<h;f+=1)l.push(t(u,d))}return l},e})(),Um=function(){let i=[],t=0,e={};return e.getBuffer=function(){return i},e.getAt=function(n){let s=Math.floor(n/8);return(i[s]>>>7-n%8&1)==1},e.put=function(n,s){for(let r=0;r<s;r+=1)e.putBit((n>>>s-r-1&1)==1)},e.getLengthInBits=function(){return t},e.putBit=function(n){let s=Math.floor(t/8);i.length<=s&&i.push(0),n&&(i[s]|=128>>>t%8),t+=1},e},Nb=function(i){let t=Tn.MODE_NUMBER,e=i,n={};n.getMode=function(){return t},n.getLength=function(o){return e.length},n.write=function(o){let a=e,l=0;for(;l+2<a.length;)o.put(s(a.substring(l,l+3)),10),l+=3;l<a.length&&(a.length-l==1?o.put(s(a.substring(l,l+1)),4):a.length-l==2&&o.put(s(a.substring(l,l+2)),7))};let s=function(o){let a=0;for(let l=0;l<o.length;l+=1)a=a*10+r(o.charAt(l));return a},r=function(o){if("0"<=o&&o<="9")return o.charCodeAt(0)-48;throw"illegal char :"+o};return n},Fb=function(i){let t=Tn.MODE_ALPHA_NUM,e=i,n={};n.getMode=function(){return t},n.getLength=function(r){return e.length},n.write=function(r){let o=e,a=0;for(;a+1<o.length;)r.put(s(o.charAt(a))*45+s(o.charAt(a+1)),11),a+=2;a<o.length&&r.put(s(o.charAt(a)),6)};let s=function(r){if("0"<=r&&r<="9")return r.charCodeAt(0)-48;if("A"<=r&&r<="Z")return r.charCodeAt(0)-65+10;switch(r){case" ":return 36;case"$":return 37;case"%":return 38;case"*":return 39;case"+":return 40;case"-":return 41;case".":return 42;case"/":return 43;case":":return 44;default:throw"illegal char :"+r}};return n},Ob=function(i){let t=Tn.MODE_8BIT_BYTE,e=i,n=Ho.stringToBytes(i),s={};return s.getMode=function(){return t},s.getLength=function(r){return n.length},s.write=function(r){for(let o=0;o<n.length;o+=1)r.put(n[o],8)},s},kb=function(i){let t=Tn.MODE_KANJI,e=i,n=Ho.stringToBytes;(function(o,a){let l=n(o);if(l.length!=2||(l[0]<<8|l[1])!=a)throw"sjis not supported."})("\u53CB",38726);let s=n(i),r={};return r.getMode=function(){return t},r.getLength=function(o){return~~(s.length/2)},r.write=function(o){let a=s,l=0;for(;l+1<a.length;){let c=(255&a[l])<<8|255&a[l+1];if(33088<=c&&c<=40956)c-=33088;else if(57408<=c&&c<=60351)c-=49472;else throw"illegal char at "+(l+1)+"/"+c;c=(c>>>8&255)*192+(c&255),o.put(c,13),l+=2}if(l<a.length)throw"illegal char at "+(l+1)},r},Nm=function(){let i=[],t={};return t.writeByte=function(e){i.push(e&255)},t.writeShort=function(e){t.writeByte(e),t.writeByte(e>>>8)},t.writeBytes=function(e,n,s){n=n||0,s=s||e.length;for(let r=0;r<s;r+=1)t.writeByte(e[r+n])},t.writeString=function(e){for(let n=0;n<e.length;n+=1)t.writeByte(e.charCodeAt(n))},t.toByteArray=function(){return i},t.toString=function(){let e="";e+="[";for(let n=0;n<i.length;n+=1)n>0&&(e+=","),e+=i[n];return e+="]",e},t},Bb=function(){let i=0,t=0,e=0,n="",s={},r=function(a){n+=String.fromCharCode(o(a&63))},o=function(a){if(a<0)throw"n:"+a;if(a<26)return 65+a;if(a<52)return 97+(a-26);if(a<62)return 48+(a-52);if(a==62)return 43;if(a==63)return 47;throw"n:"+a};return s.writeByte=function(a){for(i=i<<8|a&255,t+=8,e+=1;t>=6;)r(i>>>t-6),t-=6},s.flush=function(){if(t>0&&(r(i<<6-t),i=0,t=0),e%3!=0){let a=3-e%3;for(let l=0;l<a;l+=1)n+="="}},s.toString=function(){return n},s},zb=function(i){let t=i,e=0,n=0,s=0,r={};r.read=function(){for(;s<8;){if(e>=t.length){if(s==0)return-1;throw"unexpected end of file./"+s}let l=t.charAt(e);if(e+=1,l=="=")return s=0,-1;if(l.match(/^\s$/))continue;n=n<<6|o(l.charCodeAt(0)),s+=6}let a=n>>>s-8&255;return s-=8,a};let o=function(a){if(65<=a&&a<=90)return a-65;if(97<=a&&a<=122)return a-97+26;if(48<=a&&a<=57)return a-48+52;if(a==43)return 62;if(a==47)return 63;throw"c:"+a};return r},Vb=function(i,t){let e=i,n=t,s=new Array(i*t),r={};r.setPixel=function(c,h,u){s[h*e+c]=u},r.write=function(c){c.writeString("GIF87a"),c.writeShort(e),c.writeShort(n),c.writeByte(128),c.writeByte(0),c.writeByte(0),c.writeByte(0),c.writeByte(0),c.writeByte(0),c.writeByte(255),c.writeByte(255),c.writeByte(255),c.writeString(","),c.writeShort(0),c.writeShort(0),c.writeShort(e),c.writeShort(n),c.writeByte(0);let h=2,u=a(h);c.writeByte(h);let d=0;for(;u.length-d>255;)c.writeByte(255),c.writeBytes(u,d,255),d+=255;c.writeByte(u.length-d),c.writeBytes(u,d,u.length-d),c.writeByte(0),c.writeString(";")};let o=function(c){let h=c,u=0,d=0,f={};return f.write=function(g,x){if(g>>>x)throw"length over";for(;u+x>=8;)h.writeByte(255&(g<<u|d)),x-=8-u,g>>>=8-u,d=0,u=0;d=g<<u|d,u=u+x},f.flush=function(){u>0&&h.writeByte(d)},f},a=function(c){let h=1<<c,u=(1<<c)+1,d=c+1,f=l();for(let v=0;v<h;v+=1)f.add(String.fromCharCode(v));f.add(String.fromCharCode(h)),f.add(String.fromCharCode(u));let g=Nm(),x=o(g);x.write(h,d);let p=0,m=String.fromCharCode(s[p]);for(p+=1;p<s.length;){let v=String.fromCharCode(s[p]);p+=1,f.contains(m+v)?m=m+v:(x.write(f.indexOf(m),d),f.size()<4095&&(f.size()==1<<d&&(d+=1),f.add(m+v)),m=v)}return x.write(f.indexOf(m),d),x.write(u,d),x.flush(),g.toByteArray()},l=function(){let c={},h=0,u={};return u.add=function(d){if(u.contains(d))throw"dup key:"+d;c[d]=h,h+=1},u.size=function(){return h},u.indexOf=function(d){return c[d]},u.contains=function(d){return typeof c[d]<"u"},u};return r},Gb=function(i,t,e){let n=Vb(i,t);for(let a=0;a<t;a+=1)for(let l=0;l<i;l+=1)n.setPixel(l,a,e(l,a));let s=Nm();n.write(s);let r=Bb(),o=s.toByteArray();for(let a=0;a<o.length;a+=1)r.writeByte(o[a]);return r.flush(),"data:image/gif;base64,"+r},Fm=Ho,gT=Ho.stringToBytes;var Nh=["town","library","coast"],Ir=["winter","aurora","dawn"],Xo=["wide","rail","pair","lamp","tree","bench","window"],Pr=["book","umbrella","train","sea","coffee","flower","star"],Hb=new Set(["tree","bridge","lamp"]),Wb=new Set(["short","bob","long","bun"]),Xb=new Set(["knit","beret","none"]);function xs(i,t){return typeof i=="string"&&i.length<=t}function Uh(i){return typeof i=="string"&&/^#[0-9a-f]{6}$/i.test(i)}function Om(i){return i!==null&&typeof i=="object"&&!Array.isArray(i)&&Object.keys(i).length===5&&Uh(i.coat)&&Uh(i.scarf)&&Uh(i.hair)&&Wb.has(i.style)&&Xb.has(i.hat)}var Wo=(i,t)=>i.includes(t),qb=/^data:image\/jpeg;base64,\/9j\/[A-Za-z0-9+/]*={0,2}$/;function Yb(i){if(!qb.test(i))return!1;let t=i.slice(i.indexOf(",")+1);return t.length<32||t.length%4!==0?!1:atob(t.slice(-8)).endsWith("\xFF\xD9")}function Zb(i){if(!Array.isArray(i)||i.length!==7)return null;let[t,e,n,s,r,o,a]=i;if(!Wo(Nh,t)||!Wo(Ir,e)||!Wo(["light","normal","heavy"],n)||!Wo(["heart","hug","wish","question"],a)||!Array.isArray(s)||s.length>4||!Array.isArray(o)||o.length>6||!xs(r,214))return null;let l=[],c=[],h=[];for(let u of s){if(!Array.isArray(u)||u.length!==3)return null;let[d,f,g]=u;if(!Wo(["lamp","tree","bench","window"],d)||l.some(x=>x.spot===d)||!xs(f,120)||!xs(g,14e4)||!(f.trim()||g)||g&&!Yb(g))return null;l.push({spot:d,text:f,photo:g})}if(r){let u=atob(r.replace(/-/g,"+").replace(/_/g,"/"));if(u.length<4||u.length%2||u.length>160||Fh(u)!==r)return null;for(let d=0;d<u.length;d+=2)c.push([u.charCodeAt(d),u.charCodeAt(d+1)])}for(let u of o){if(!Array.isArray(u)||u.length!==2||!xs(u[0],12)||!xs(u[1],48)||!u[1].trim())return null;h.push({from:u[0],line:u[1]})}return{site:t,sky:e,snow:n,pins:l,ink:c,history:h,invite:a}}function Jb(i){if(!i||typeof i!="object"||Array.isArray(i))throw new TypeError("Invalid chapter");let t=Nh.indexOf(i.site),e=Ir.indexOf(i.sky),n=Xo.indexOf(i.shot),s=Pr.indexOf(i.motif);if(Math.min(t,e,n,s)<0)throw new TypeError("Invalid chapter choices");return[((t*Ir.length+e)*Xo.length+n)*Pr.length+s,i.text]}function $b(i){if(!Array.isArray(i)||i.length<1||i.length>3)return null;let t=[];for(let e of i){if(!Array.isArray(e)||e.length!==2)return null;let[n,s]=e;if(!Number.isInteger(n)||n<0||n>=Nh.length*Ir.length*Xo.length*Pr.length||!xs(s,48)||!/[^\s\p{Default_Ignorable_Code_Point}]/u.test(s)||/[\p{Cc}\p{Bidi_Control}\u2028\u2029]/u.test(s))return null;let r=Pr[n%Pr.length];n=Math.floor(n/Pr.length);let o=Xo[n%Xo.length];n=Math.floor(n/Xo.length),t.push({site:Nh[Math.floor(n/Ir.length)],sky:Ir[n%Ir.length],shot:o,motif:r,text:s})}return t}function km(i){if(!Array.isArray(i))return null;let t=i.length===5,e=i[0]===4&&i.length===10,n=e||i[0]===3&&i.length===9;if(!t&&!n&&(i.length!==8||i[0]!==2))return null;let[s,r,o,a,l,c,h]=t?i:i.slice(1);if(!xs(s,12)||!xs(r,12)||!xs(o,48)||!o.trim()||!Wo(Pr,a)||!Uh(l))return null;let u={line:o,motif:a,scarf:l};if(!t){if(!Hb.has(c)||!Array.isArray(h)||h.length!==2||!Om(h[0])||!Om(h[1]))return null;u.place=c,u.looks=h}if(n){let d=Zb(i[8]);if(!d)return null;Object.assign(u,d)}if(e){let d=$b(i[9]);if(!d)return null;u.chapters=d}return{info:{to:s,from:r,memory:"",note:o},custom:u}}function Fh(i){return btoa(i).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")}function Yf(i,t){let{line:e,motif:n,scarf:s,place:r,looks:o,chapters:a=[]}=t;if(!Array.isArray(o)||o.length!==2)throw new TypeError("Invalid gift looks");if(!Array.isArray(a)||a.length>3)throw new TypeError("Invalid gift chapters");let l=[2,i.to,i.from,e,n,s,r,o.map(({coat:u,scarf:d,hair:f,style:g,hat:x})=>({coat:u,scarf:d,hair:f,style:g,hat:x}))];if(a.length||t.site||t.ink||t.pins||t.history||t.invite||t.sky||t.snow){let{site:u="town",sky:d="winter",snow:f="normal",pins:g=[],ink:x=[],history:p=[],invite:m="heart"}=t;if(x.length>80||!x.every(v=>Array.isArray(v)&&v.length===2&&v.every(w=>Number.isInteger(w)&&w>=0&&w<=255)))throw new TypeError("Invalid ink");l[0]=3,l.push([u,d,f,g.map(v=>[v.spot,v.text,v.photo]),Fh(String.fromCharCode(...x.flat())),p.map(v=>[v.from,v.line]),m])}if(a.length&&(l[0]=4,l.push(Array.from(a,Jb))),!km(l))throw new TypeError("Invalid gift");let c=new TextEncoder().encode(JSON.stringify(l)),h="";for(let u=0;u<c.length;u+=16384)h+=String.fromCharCode(...c.subarray(u,u+16384));return Fh(h)}function Zf(i){if(typeof i!="string"||i.length>78e4||i.length%4===1||!/^[A-Za-z0-9_-]+$/.test(i))return null;try{let t=atob(i.replace(/-/g,"+").replace(/_/g,"/"));if(Fh(t)!==i)return null;let e=Uint8Array.from(t,s=>s.charCodeAt(0)),n=new TextDecoder("utf-8",{fatal:!0}).decode(e);return km(JSON.parse(n))}catch{return null}}var _e=i=>document.getElementById(i),Kf="\u7B2C61\u79D2-\u4E00\u5C01\u5723\u8BDE\u6765\u4FE1.html",Jf="\u7B2C61\u79D2-\u5723\u8BDE\u7EAA\u5FF5\u5361.png",$f=/^https?:$/.test(location.protocol)&&!/(^localhost$|^127\.|^0\.0\.0\.0$|^\[::1\]$|\.localhost$)/i.test(location.hostname)&&!document.body.dataset.gift;function Gm(){return Zf(document.body.dataset.gift||location.hash.match(/^#winter=([\w-]{1,12000})$/)?.[1])}async function Hm(i){if(!i||i.size>4e6)return null;let e=(await i.text()).match(/<body\s+data-gift="([\w-]{1,780000})"/);return e?Zf(e[1]):null}function tl(i,t){let e=URL.createObjectURL(i),n=document.createElement("a");n.href=e,n.download=t,n.click(),setTimeout(()=>URL.revokeObjectURL(e),3e4)}function Bm(i,t){let e=`<!doctype html>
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
<canvas id="room"></canvas><div id="cast"></div><canvas id="world"></canvas><canvas id="frost"></canvas><div id="night"></div>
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
 <div class="workbench">
  <section>
   <div class="names"><label>\u5199\u7ED9<input id="to" maxlength="12" placeholder="\u5BF9\u65B9\u7684\u540D\u5B57"></label>
    <label>\u7F72\u540D<input id="from" maxlength="12" placeholder="\u4F60\u7684\u540D\u5B57"></label></div>
   <label>\u4F60\u4EEC\u7684\u6545\u4E8B <span>\u56DE\u5FC6\u539F\u6587\u4E0D\u4F1A\u5BC4\u51FA</span><textarea id="memory" maxlength="350" rows="3" placeholder="\u6211\u4EEC\u5728\u56FE\u4E66\u9986\u8BA4\u8BC6\uFF0C\u6BD5\u4E1A\u540E\u53BB\u4E86\u4E0D\u540C\u7684\u57CE\u5E02\u3002\u4E0B\u6B21\u89C1\u9762\uFF0C\u60F3\u4E00\u8D77\u53BB\u770B\u6D77\u3002"></textarea></label>
   <div class="story-entry">
    <button type="button" id="arrange"><span>\u628A\u56DE\u5FC6\u5199\u6210\u4E09\u5E55</span><svg><use href="#next"/></svg></button>
    <button type="button" id="undoStory" class="plain" hidden>\u64A4\u9500</button>
   </div>
   <div class="createTools">
    <button type="button" id="ask" class="capsule">\u7528 AI \u5E03\u7F6E</button>
    <button type="button" id="dress" class="capsule">\u4EBA\u7269\u4E0E\u98CE\u666F</button>
    <button type="button" id="hideNotes" class="capsule">\u85CF\u56DE\u5FC6</button>
   </div>
   <button type="button" id="scenePreview" aria-label="\u9884\u89C8\u4EBA\u7269\u4E0E\u98CE\u666F"><span id="designCaption"></span></button>
  </section>
  <section>
   <div id="pastLetter" hidden></div>
   <div class="inviteLabel">\u60F3\u7559\u7ED9\u5BF9\u65B9\u7684</div>
   <div id="invites" role="group" aria-label="\u7559\u7ED9\u5BF9\u65B9\u7684\u5FC3\u610F">
    <button type="button" data-invite="heart">\u534A\u9897\u5FC3</button><button type="button" data-invite="hug">\u62E5\u62B1</button>
    <button type="button" data-invite="wish">\u613F\u671B</button><button type="button" data-invite="question">\u95EE\u9898</button>
   </div>
   <button type="button" id="inkEntry" class="plain">\u4EB2\u624B\u753B\u4E0B\u5DE6\u534A\u9897\u5FC3</button>
   <label><span id="noteLabel">\u60F3\u8BF4\u7684\u8BDD</span><textarea id="note" rows="3" maxlength="48" placeholder="\u6709\u53E5\u8BDD\uFF0C\u6211\u7559\u5230\u4E86\u4ECA\u5929\u3002"></textarea></label>
   <button id="seal" type="submit" class="primary"><svg><use href="#key"/></svg><span>\u505A\u597D\u4E86\uFF0C\u53BB\u5206\u4EAB</span></button>
   <button id="testStory" type="button" class="plain">\u5148\u770B\u5B8C\u6574\u6545\u4E8B</button>
  </section>
 </div>
 <div id="giving">
   <button type="button" id="giftFile" class="plain"><svg><use href="#save"/></svg>\u4E0B\u8F7D\u4E92\u52A8\u793C\u7269</button>
   <button type="button" id="giftLink" class="plain" hidden>\u590D\u5236\u793C\u7269\u94FE\u63A5</button>
 </div>
 <small id="privacy">\u7167\u7247\u3001\u7B14\u8FF9\u548C\u4FE1\u4EF6\u4F1A\u4E00\u8D77\u5BC4\u51FA\u3002\u5237\u65B0\u540E\u8349\u7A3F\u4F1A\u6E05\u7A7A\u3002</small>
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
    <div id="storySubtitle"></div>
   </div>
   <div id="storyTabs" role="group" aria-label="\u5207\u6362\u753B\u9762"></div>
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
   <button id="saveCard"><svg><use href="#save"/></svg>\u4FDD\u5B58\u7EAA\u5FF5\u5361<small>PNG</small></button>
   <button id="copyGift" hidden><svg><use href="#link"/></svg>\u590D\u5236\u793C\u7269\u94FE\u63A5</button>
   <button id="qrGift" hidden><svg><use href="#qr"/></svg>\u793C\u7269\u4E8C\u7EF4\u7801</button>
  </div>
 </div>
 <small id="parcelNote"></small><output id="parcelStatus" role="status"></output>
 <input id="parcelLink" readonly hidden aria-label="\u793C\u7269\u94FE\u63A5">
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
`.replace("<body ",()=>'<body data-gift="'+Yf(i,t)+'" ').replace("<!--STORY-->",()=>"<script>("+runWinterStory.toString()+")();<\/script>");return new File([e],Kf,{type:"text/html"})}function zm(i,t){if(t.pins?.some(n=>n.photo))return null;let e=new URL(location.href);return e.search="",e.hash="winter="+Yf(i,t),e.href.length<=12e3?e.href:null}function jf(i){return new Promise((t,e)=>i.toBlob(n=>n?t(n):e(Error("PNG")),"image/png"))}async function Vm(i,t,e){try{await navigator.clipboard.writeText(i),t.textContent="\u94FE\u63A5\u5DF2\u590D\u5236\u3002"}catch{e.hidden=!1,e.value=i,e.select(),t.textContent="\u8BF7\u590D\u5236\u4E0B\u65B9\u7684\u5B8C\u6574\u94FE\u63A5\u3002"}}function jb(i){let t=Fm(0,"M");t.addData(i,"Byte"),t.make();let e=_e("stamp"),n=t.getModuleCount(),s=8;e.width=e.height=(n+8)*s;let r=e.getContext("2d");r.fillStyle="white",r.fillRect(0,0,e.width,e.height),r.fillStyle="#091627";for(let o=0;o<n;o++)for(let a=0;a<n;a++)t.isDark(o,a)&&r.fillRect((a+4)*s,(o+4)*s,s,s);_e("scan").showModal()}function Wm({draftGift:i,present:t,makeCard:e,tip:n}){let s=_e("parcelStatus"),r=_e("sharing"),o=_e("nativeShare"),a=()=>s.textContent="\u6CA1\u6709\u751F\u6210\u6587\u4EF6\uFF0C\u8BF7\u518D\u8BD5\u4E00\u6B21\u3002",l=()=>{s.textContent="",_e("parcelLink").hidden=!0,_e("parcelLink").value=""};_e("giftLink").hidden=_e("copyGift").hidden=_e("qrGift").hidden=!$f,_e("parcelNote").textContent=$f?"\u793C\u7269\u542B\u59D3\u540D\u3001\u5BC4\u8BED\u548C\u573A\u666F\uFF0C\u4E0D\u542B\u56DE\u5FC6\u539F\u6587\u3002":"\u628A HTML \u6587\u4EF6\u53D1\u7ED9\u5BF9\u65B9\uFF0C\u7528\u6D4F\u89C8\u5668\u6253\u5F00\u3002\u56DE\u5FC6\u539F\u6587\u4E0D\u4F1A\u5BC4\u51FA\u3002";for(let u of["giftLink","giftFile"])_e(u).onclick=()=>{if(!_e("wishes").reportValidity())return;let{info:d,custom:f}=i();_e("delivery").textContent="",_e("copyField").hidden=!0;try{if(u==="giftLink"){let g=zm(d,f);if(g)return Vm(g,_e("delivery"),_e("copyField"));_e("delivery").textContent="\u6709\u7167\u7247\u6216\u5185\u5BB9\u8F83\u957F\uFF0C\u8BF7\u4E0B\u8F7D\u4E92\u52A8\u793C\u7269\u3002";return}tl(Bm(d,f),Kf)}catch{_e("delivery").textContent="\u793C\u7269\u672A\u80FD\u751F\u6210\uFF0C\u8BF7\u91CD\u8BD5\u3002"}};_e("download").onclick=async()=>{try{tl(await jf(e(t())),Jf)}catch{n("\u56FE\u7247\u672A\u751F\u6210\uFF0C\u8BF7\u91CD\u8BD5\u3002")}},_e("saveStamp").onclick=async()=>{try{tl(await jf(_e("stamp")),"\u7B2C61\u79D2-\u793C\u7269\u4E8C\u7EF4\u7801.png")}catch{_e("scan").close(),a()}};let c;function h(u,d){try{if(!navigator.share||!navigator.canShare&&u.files||navigator.canShare&&!navigator.canShare(u))return!1}catch{return!1}return o.hidden=!1,o.querySelector("span").textContent=d,o.onclick=async()=>{l();try{await navigator.share(u)}catch(f){f.name!=="AbortError"&&(s.textContent="\u7CFB\u7EDF\u5206\u4EAB\u4E0D\u53EF\u7528\uFF0C\u53EF\u4EE5\u5148\u4E0B\u8F7D\u3002")}},!0}r.addEventListener("close",()=>{c=null,o.onclick=null;for(let u of["copyGift","saveGift","saveCard","qrGift"])_e(u).onclick=null;_e("printPreview").replaceChildren(),l()}),_e("share").onclick=()=>{l(),o.hidden=!0;let u=t(),{info:d,custom:f}=u,g="\u7B2C 61 \u79D2",x=$f?zm(d,f):null,p=Bm(d,f);_e("copyGift").hidden=!x,_e("qrGift").hidden=!x||x.length>2200;let m=u.custom.pins?.some(w=>w.photo);_e("parcelNote").textContent=m?"\u7167\u7247\u4F1A\u88C5\u8FDB HTML \u6587\u4EF6\u3002\u8BF7\u53EA\u53D1\u7ED9\u60F3\u7ED9\u7684\u4EBA\u3002":x?x.length>2200?"\u5185\u5BB9\u8F83\u957F\uFF0C\u8BF7\u590D\u5236\u94FE\u63A5\u6216\u4E0B\u8F7D\u6587\u4EF6\u3002":"\u62E5\u6709\u94FE\u63A5\u7684\u4EBA\u90FD\u53EF\u4EE5\u67E5\u770B\u548C\u4FEE\u6539\u81EA\u5DF1\u7684\u526F\u672C\u3002":"\u628A HTML \u6587\u4EF6\u53D1\u7ED9\u5BF9\u65B9\uFF0C\u7528\u6D4F\u89C8\u5668\u6253\u5F00\u3002";let v=x?h({title:g,url:x},"\u5206\u4EAB\u793C\u7269\u94FE\u63A5"):h({title:g,files:[p]},"\u5206\u4EAB\u4E92\u52A8\u793C\u7269");_e("saveGift").onclick=()=>{l(),tl(p,Kf)},_e("copyGift").onclick=()=>{l(),Vm(x,s,_e("parcelLink"))},_e("qrGift").onclick=()=>{l();try{jb(x)}catch{s.textContent="\u94FE\u63A5\u592A\u957F\uFF0C\u8BF7\u76F4\u63A5\u590D\u5236\u3002"}},r.showModal();try{let w=e(u),S=document.createElement("canvas");S.width=400,S.height=550,S.setAttribute("aria-label","\u7EAA\u5FF5\u5361\u9884\u89C8");let A=S.getContext("2d");A.imageSmoothingQuality="high",A.drawImage(w,0,0,400,550),_e("printPreview").replaceChildren(S);let E=c=jf(w);E.then(_=>{!v&&c===E&&r.open&&h({title:g,files:[new File([_],Jf,{type:"image/png"})]},"\u5206\u4EAB\u7EAA\u5FF5\u5361")},()=>{c===E&&a()}),_e("saveCard").onclick=async()=>{l();try{tl(await E,Jf)}catch{a()}}}catch{a()}}}var Gt=i=>document.getElementById(i),Ee=(i,t)=>Gt(i).hidden=!t,fn=(i,t)=>{Gt(i).textContent!==t&&(Gt(i).textContent=t)},Vs=document.body,zs=Gt("stage"),el=Gt("hands"),Yi=!1;function Qf(i){Yi=!0,window.HandLens?.stop();for(let t of document.querySelectorAll("dialog[open]"))t.close();Vs.dataset.phase="unavailable",Ee("unavailable",!0),i&&fn("reason",i),Gt("retry").onclick=()=>location.reload()}for(let i of["world","galaxy"])Gt(i).addEventListener("webglcontextlost",()=>Qf("\u56FE\u5F62\u8BBE\u5907\u6682\u65F6\u4E2D\u65AD\u4E86\u3002\u8BF7\u5173\u95ED\u5360\u7528\u663E\u5361\u7684\u5176\u4ED6\u9875\u9762\uFF0C\u518D\u91CD\u65B0\u6253\u5F00\u5C0F\u9547\u3002"));function Kb(){let i;try{i=k0(Gt("world"),Gt("room"))}catch(B){console.warn(B),Qf();return}let t=J0(Gt("sky")),e=G0(Gt("frost")),n=document.querySelector("h1").innerHTML,s=Gt("intro").innerHTML,r=Gt("landing"),o=document.querySelector("footer"),a=["gift","wind","enter","street","clock","frost","reply","stars","bloom","meet","fire","return"],l=[6,6,5,10,6,10,6,10,7,6,9,9],c={gift:["\u62C9\u5F00\u4E1D\u5E26","\u634F\u4F4F\u4E1D\u5E26\uFF0C\u5411\u5916\u62C9"],wind:["\u753B\u5708\u6216\u957F\u6309\u4E0A\u53D1\u6761","\u634F\u5408\u6307\u5C16\uFF0C\u8F6C\u52A8\u624B\u8155"],enter:["\u4E0A\u6ED1\u8FDB\u5165\u5C0F\u9547","\u5F20\u5F00\u624B\u638C"],street:["\u53BB\u8D74\u7EA6","\u5F20\u5F00\u53CC\u624B\u53BB\u8D74\u7EA6"],frost:["\u6CBF\u865A\u7EBF\u753B\u534A\u9897\u5FC3","\u4F38\u51FA\u98DF\u6307\uFF0C\u6CBF\u865A\u7EBF\u753B"],stars:["\u628A\u4E24\u9897\u661F\u62D6\u5230\u4E00\u8D77","\u53CC\u624B\u6162\u6162\u9760\u8FD1"]},h=0,u=-1,d=0,f="home",g=-1,x=0,p=0,m=0,v=!1,w=!1,S=0,A=!1,E=-1,_,M,y,b=null,T,R=!1,D=!1,z=0,W=[],V=-10,Y="",G=0,Z=null,F=[],U=null,k=0,Q=0,ct=-1,ft=0,q=new Set,J=-10,yt=null,wt=0,Lt={clock:5.65,reply:4.3,bloom:7.1,fire:7.4,return:6.25},Ft=Gm();Vs.dataset.gift||window.addEventListener("hashchange",B=>{let ut=new URL(B.oldURL).hash,N=new URL(B.newURL).hash;ut!==N&&(ut.startsWith("#winter=")||N.startsWith("#winter="))&&location.reload()});let _t=Ft?.info||{to:"",from:"",memory:"",note:""},P=Ft?.custom||Oo(_t),$=Ja(),nt=Gf(P);if(P.looks)for(let B of Object.keys($))$[B]=P[B]??$[B];let et,it=!1,mt=!!Ft,vt=!1;R=mt;let At=Im(Gt("pins"),Gt("previous")),Ot=-1,Kt=0,L=null,C=!1,X=()=>R?nt.chapters:Wf,ot=()=>!R||nt.pins.length>0||nt.history.length>0,gt=0,at=null,Pt=null,Tt=0,Nt=0,ht=B=>{let ut=Math.max(1,Math.floor(B)),N=Math.floor(ut/60);return(N?N+" \u5206 ":"")+ut%60+" \u79D2"};function st(){et={...ko(P,$),...nt},i.environment(et),i.configure(et.looks,et.place),i.memento(et.motif)}st();let lt={x:0,y:0},tt={snowTime:2,turn:0,wind:0,arrive:0,hug:0,inset:0,contact:0,focus:0,clock:0,look:{x:0,y:0},orbit:0,mode:"heart",pulse:0},bt=1,Ct=0;function Bt(){_=Math.max(1,innerWidth),M=Math.max(1,innerHeight),y=Math.min(devicePixelRatio,1.8,Math.sqrt(24e5/(_*M))),i.resize(_,M,y),t.resize(_,M,y),bt!==1&&i.resolution(bt),Gt("frost").width=Math.round(_*y),Gt("frost").height=Math.round(M*y),(f==="frost"||f==="reply")&&e.resize(),b?.resize(_,M,y)}function H(B,ut=2800){fn("tip",B),Gt("tip").style.opacity=1,clearTimeout(T),T=setTimeout(()=>Gt("tip").style.opacity=0,ut)}function Et(B,ut){(B.site!==ut.site||B.sky!==ut.sky)&&i.environment({site:ut.site,sky:ut.sky,snow:et.snow}),B.motif!==ut.motif&&i.memento(ut.motif)}function It(B){if(Ot===B)return;let ut=X(),N=ut[B];if(Et(ut[Ot]||et,N||et),Ot=B,Kt=v&&N?B*l[g]/ut.length:x,tt.shot=N?.shot||null,tt.shotTime=0,k=tt.orbit=0,Z=null,F=[],wt=0,J=-10,L?.cancel(),L=null,!N)return;let rt=Mt=>String(Mt).padStart(2,"0");fn("chapterIndex",rt(B+1)+" / "+rt(ut.length)),fn("chapterText",N.text),Ee("chapterCaption",!0),window.matchMedia("(prefers-reduced-motion: reduce)").matches||(L=Gt("chapterCaption").animate([{opacity:0},{opacity:1}],{duration:360,easing:"ease-out"}))}function Ut(){if(!(Ot<0||v||it)){if(!ot()){qt("clock");return}It(-1),At.display(R?nt.pins:Lh,nt.history),xt()}}function Rt(){if(vt)return"\u56DE\u5230\u7EAA\u5FF5\u5361";if(Ot<0)return c.street[Number(D)];let B=Ot+1<X().length?"\u4E0B\u4E00\u5E55":ot()?"\u901B\u901B\u5C0F\u9547":"\u53BB\u8D74\u7EA6";return D?"\u5F20\u5F00\u53CC\u624B\uFF0C"+B:B}function xt(){if(Yi)return;let B=f==="home",ut=f==="final",N=B||ut;Vs.dataset.phase=f,r.hidden=!N,o.hidden=!N,Ee("homeActions",B),Ee("endActions",ut),Ee("keepsakes",N),Ee("explore",N||!v&&f==="street"),Ee("importGift",!Ft&&!R&&B),Ee("customize",!mt&&B),Ee("personal",!mt),Ee("editCopy",mt),fn("midnight","00:00:00"),Ee("midnight",!v&&f==="fire"),Ee("again",ut),Ee("share",ut||!mt&&(R||JSON.stringify($)!==JSON.stringify(Ja()))),Gt("wind").className=mt?"primary":"plain",Gt("wind").lastElementChild.textContent=mt?"\u62C6\u5F00\u793C\u7269":R?"\u9884\u89C8\u6545\u4E8B":"\u62C6\u5F00\u793A\u4F8B\u793C\u7269",Gt("writeBack").textContent=mt?"\u5199\u4E00\u5C01\u56DE\u4FE1":R?"\u4FEE\u6539\u8FD9\u5C01\u4FE1":"\u5236\u4F5C\u5723\u8BDE\u793C\u7269";let rt=f==="street"&&!v&&Ot<0;if(Ee("pins",rt),Ee("previous",rt&&nt.history.length>0),Ee("chapterCaption",Ot>=0&&!it),Ee("chapterNav",Ot>=0&&!v&&!it),Gt("chapterBack").disabled=Ot<=0,Ee("still",!v&&["meet","stay"].includes(f)),Ee("elapsed",f==="stay"),Ee("stillNote",f==="stay"),Ee("holdActions",f==="stay"),Ee("meetPrompt",f==="meet"),f==="stay"&&(fn("stillNote",R?et.line:zt()),(Pt===null||Pt==="hand")&&(Je.lastElementChild.textContent=D?"\u5F20\u5F00\u53CC\u624B\uFF0C\u8FCE\u63A5\u5723\u8BDE":"\u6309\u4F4F\uFF0C\u677E\u624B\u65F6\u8FC7\u96F6\u70B9")),f==="meet"&&fn("meetPrompt",{hug:"\u60F3\u62B1\u62B1\u4F60\uFF0C\u53EF\u4EE5\u5417\uFF1F",wish:"\u613F\u671B\u8BB8\u597D\u4E86\u3002\u4F60\u5462\uFF1F",question:et.line,heart:"\u591A\u51FA\u6765\u7684\u8FD9\u4E00\u79D2\uFF0C\u60F3\u600E\u4E48\u8FC7\uFF1F"}[nt.invite]),Ee("reset",!N&&!v),Ee("hands",!v&&!ut&&!!window.HandLens),Ee("snowclock",f==="clock"),Ee("reel",v),Vs.classList.toggle("film",v),v||Vs.classList.remove("quiet"),Ee("controls",!v&&(!!c[f]||f==="meet"||f==="stay")),N)if(B)document.querySelector("h1").innerHTML=n,Gt("intro").innerHTML=s,mt?Gt("intro").textContent=(_t.to?"\u81F4 "+_t.to+`
`:"")+(_t.from||"\u6709\u4EBA")+" \u5BC4\u6765\u4E86\u4E00\u4EFD\u5723\u8BDE\u793C\u7269\u3002":R&&(Gt("intro").textContent=(_t.to?"\u5199\u7ED9 "+_t.to:"\u4F60\u7684\u5723\u8BDE\u4E16\u754C")+`
\u8FD9\u4E00\u79D2\uFF0C\u5DF2\u7ECF\u4E3A\u4F60\u7559\u597D\u3002`),Vs.classList.toggle("addressed",R),document.querySelector(".hero .kicker").innerHTML=R?"<i></i>THE 61<sup>ST</sup> SECOND<i></i>":"<i></i>\u4E00\u4EFD\u53EF\u4EE5\u8D70\u8FDB\u53BB\u7684\u5723\u8BDE\u793C\u7269<i></i>",Gt("intro").classList.remove("long"),Gt("personal").querySelector("span").textContent=R?"\u7EE7\u7EED\u521B\u4F5C":"\u5236\u4F5C\u5723\u8BDE\u793C\u7269",Gt("date").innerHTML="DECEMBER <strong>24</strong><i></i>23:59";else{document.querySelector("h1").textContent="\u5723\u8BDE\u5FEB\u4E50",document.querySelector(".hero .kicker").textContent=gt?"\u8FD9\u4E00\u79D2\uFF0C\u6211\u4EEC\u8FC7\u4E86 "+ht(gt):"THE 61ST SECOND";let Mt=zt();fn("intro",Mt),Gt("intro").classList.toggle("long",Mt.length>32||Mt.split(`
`).length>2),Gt("date").innerHTML="DECEMBER <strong>25</strong><i></i>00:00"}else{let Mt=c[f];Ee("advance",!!Mt),Ee("choices",f==="meet"),Ee("track",!!Mt&&f!=="street"),Mt&&fn("guide",f==="frost"&&nt.ink.length?"\u8865\u4E0A\u53F3\u8FB9\u7684\u534A\u9897\u5FC3":f==="street"?Rt():Mt[Number(D)]),Gt("controls").classList.remove("busy","started")}}function zt(){return R?et.line:{palm:"\u518D\u8D70\u4E00\u5708\u5427\u3002\u624B\u522B\u677E\u3002",hug:"\u7B49\u4E00\u4E0B\uFF0C\u518D\u62B1\u4E00\u4F1A\u513F\u3002",heart:"\u4E0B\u6B21\u4E0B\u96EA\uFF0C\u6211\u4EEC\u8FD8\u5728\u8FD9\u91CC\u89C1\u3002",wait:"\u5C31\u77E5\u9053\u4F60\u4F1A\u6765\u3002"}[tt.mode]}function qt(B,ut=0){if(It(-1),C=B==="street"&&X().length>0&&Y==="spread",f=B,g=B==="stay"?9:a.indexOf(B),x=ut,p=0,Z=null,F=[],A=!1,Y="",G=0,U=null,ft=0,u=-1,d=0,q.clear(),Gt("tip").style.opacity=0,t.clear(),J=-10,wt=0,B==="home"||B==="final"){v=!1,w=!1,S=0,k=0,Ct=0,bt=1,i.resolution(1);let N=B==="final";tt={...tt,wind:+N,turn:0,inset:0,contact:0,focus:0,arrive:+N,hug:+N,orbit:0,clock:+N},D&&mi(),N||(tt.mode="heart",i.engrave("")),Gt("world").style.filter="",Gt("room").style.filter=""}if(B==="street"&&(!vt&&X().length?v||It(0):v||At.display(R?nt.pins:Lh,nt.history)),B==="frost"&&e.setInk(nt.ink),(B==="home"||B==="gift")&&(gt=0,at=null,vt=!1,Nt=0),B==="clock"&&(vt=!1),B==="meet"&&!v&&(Nt=0,Pt=null),B==="stay"&&(at={contact:tt.contact,arrive:tt.arrive,hug:tt.hug},Gt("holdSecond").classList.remove("held"),Gt("holdSecond").lastElementChild.textContent="\u6309\u4F4F\uFF0C\u677E\u624B\u65F6\u8FC7\u96F6\u70B9"),B!=="stay"&&(Pt=null),B==="stars"&&!b)try{b=H0(Gt("galaxy")),b.resize(_,M,y)}catch(N){console.warn(N),Qf("\u65E0\u6CD5\u542F\u52A8\u661F\u7A7A\u6E32\u67D3\u3002\u8BF7\u5173\u95ED\u5176\u4ED6\u5360\u7528\u663E\u5361\u7684\u9875\u9762\uFF0C\u68C0\u67E5\u6D4F\u89C8\u5668\u56FE\u5F62\u52A0\u901F\u540E\u91CD\u8BD5\u3002");return}B==="fire"&&(Gt("midnight").style.opacity=0,E=-1,yt=v?{contact:1,arrive:.674}:{contact:tt.contact,arrive:tt.arrive,hug:tt.hug}),B==="return"&&i.engrave(Fe()),B==="gift"&&(k=0,i.engrave(""),tt.mode="heart"),xt()}function de(B=0){if(!v){if(Ot>=0){Ot+1===X().length?Ut():(It(Ot+1),xt());return}if(f==="street"&&vt){vt=!1,qt("final");return}if(f==="clock"&&R&&!nt.ink.length&&nt.invite!=="heart"){qt(nt.invite==="wish"?"stars":"meet");return}if(f==="reply"&&R&&nt.invite!=="wish"){qt("meet");return}if(f==="stay"){qt("fire");return}}g>=0&&qt(a[g+1]||"final",B)}function fe(B){f!=="meet"||v||(tt.mode=B,qt("stay"))}function pe(){f==="stay"&&(gt=Math.max(.001,gt),de())}function Ue(){v||f==="home"||f==="final"||(f==="street"?de():f==="meet"?fe("palm"):c[f]&&(A=!0,Z=null,e.stroke(0,0,!1)))}let Je=Gt("holdSecond");function En(B){f!=="stay"||Pt!==null||(Pt=B,Tt=performance.now(),Je.classList.add("held"),Je.lastElementChild.textContent=B==="hand"?"\u5F20\u5F00\u53CC\u624B\uFF0C\u8FCE\u63A5\u5723\u8BDE":"\u677E\u624B\uFF0C\u8FCE\u63A5\u5723\u8BDE")}function dn(B,ut=!1){Pt===B&&(Pt=null,Je.classList.remove("held"),Je.lastElementChild.textContent="\u6309\u4F4F\uFF0C\u677E\u624B\u65F6\u8FC7\u96F6\u70B9",!ut&&performance.now()-Tt>=280&&pe())}Je.onpointerdown=B=>{B.isPrimary&&B.button===0&&(Je.setPointerCapture(B.pointerId),En(B.pointerId))},Je.onpointerup=B=>dn(B.pointerId),Je.onpointercancel=Je.onlostpointercapture=B=>dn(B.pointerId,!0),Je.oncontextmenu=B=>B.preventDefault(),Je.onclick=B=>{B.detail===0&&pe()},Gt("thaw").onclick=pe,Gt("linger").onclick=()=>{vt=!0,qt("street")},Gt("wind").onclick=()=>qt("gift"),Gt("advance").onclick=Ue,Gt("chapterBack").onclick=()=>{Ot>0&&!v&&!it&&(It(Ot-1),xt())},Gt("chapterSkip").onclick=Ut;for(let B of Gt("choices").children)B.onclick=()=>fe(B.dataset.kind);for(let B of["reset","again","exit"])Gt(B).onclick=()=>qt("home");Gt("auto").onclick=()=>{D&&mi(),f==="final"&&qt("home"),v=!0,S=0,h=2.6,w=!1,fn("pause","\u6682\u505C"),qt("gift")};function Gs(){v&&(h=S+2.6,Vs.classList.remove("quiet"))}for(let B of["pointermove","pointerdown","keydown"])document.addEventListener(B,Gs);Gt("pause").onclick=()=>{v&&(w=!w,Gs(),fn("pause",w?"\u7EE7\u7EED":"\u6682\u505C"))};for(let B of document.querySelectorAll(".close"))B.onclick=()=>B.closest("dialog").close();let Fe=()=>[_t.from,_t.to].filter(Boolean).join("  &  ");function Zi({info:B,custom:ut}){i.engrave(Fe());try{let N=f==="final"&&gt>0;return Lm({...B,...ut,scene:N?i.moment():i.square(),duration:N?ht(gt):""})}finally{f==="home"&&i.engrave("")}}let pn=Am(i,{current:()=>({design:$,base:P,info:_t,custom:et,extra:nt,inbox:mt,authored:R,line:zt()}),commit:B=>{$=B.design,B.info&&(_t=B.info,P=B.base,nt=B.extra,mt=mt&&!B.reply,R=!0,qt("home")),st(),xt(),dt(0)},restore:()=>{Yi||(st(),Bt(),dt(0))},preview:()=>qt("gift")});Wm({draftGift:pn.draftGift,present:()=>({info:_t,custom:{...et,...!R&&f==="final"?{pins:Lh,chapters:Wf}:{},line:zt()}}),makeCard:Zi,tip:H}),Gt("importGift").onclick=()=>Gt("importFile").click(),Gt("importFile").onchange=async B=>{let ut=B.target.files[0];if(B.target.value="",!ut)return;let N=await Hm(ut).catch(()=>null);if(!N){H("\u8BF7\u9009\u62E9\u300A\u7B2C61\u79D2\u300B\u5BFC\u51FA\u7684\u4E92\u52A8\u793C\u7269 HTML \u6587\u4EF6\u3002");return}if(!(f!=="home"||R||di())){if(_t=N.info,P=N.custom,$=Ja(),P.looks)for(let rt of Object.keys($))$[rt]=P[rt]??$[rt];nt=Gf(P),R=!0,mt=!0,st(),qt("home"),dt(0)}};let fi=Gt("journeys"),Ji=i.journeys(B=>{it=!1,!Yi&&((f==="home"||f==="street"&&!vt)&&i.engrave(""),Ot>=0&&(Et(et,X()[Ot]),xt()),Bt(),dt(0),j=performance.now(),B?(fn("journeyError",B),fi.showModal()):Gt("explore").focus({preventScroll:!0}))});async function Ri(){let B=async rt=>{try{return!!await navigator.xr?.isSessionSupported("immersive-"+rt)}catch{return!1}},[ut,N]=await Promise.all(["ar","vr"].map(B));Ee("arMode",ut),Ee("vrMode",N),fn("compatibility",ut&&N?"":"\u5F53\u524D\u6D4F\u89C8\u5668\u6216\u8BBE\u5907\u4E0D\u652F\u6301"+(!ut&&!N?"\u5E73\u9762\u5B9A\u4F4D\u548C\u5934\u663E\u6A21\u5F0F":ut?"\u5934\u663E\u6A21\u5F0F":"\u5E73\u9762\u5B9A\u4F4D")+"\u3002")}Gt("explore").onclick=()=>{fn("journeyError",""),fi.showModal(),Ri()};for(let B of["ar","vr","camera","tour"])Gt(B+"Mode").onclick=()=>{it||Yi||(D&&mi(),fi.close(),it=!0,Z=null,Gt("tip").style.opacity=0,Ot>=0&&(Et(X()[Ot],et),xt()),i.engrave(Fe()),Ji.start(B,f==="final"||vt?tt.mode:"hug"))};window.addEventListener("webglcontextlost",()=>Ji.stop(),!0),Gt("full").onclick=async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{H("\u5F53\u524D\u7A97\u53E3\u4E0D\u652F\u6301\u5168\u5C4F\u3002")}},document.fullscreenEnabled||Ee("full",!1);let di=()=>it||!!document.querySelector("dialog[open]");document.addEventListener("keydown",B=>{if(!(Yi||di()||B.repeat)){if(B.key==="Escape"&&!document.fullscreenElement&&f!=="home"){qt("home");return}if(f==="stay"&&B.code==="Space"&&B.target.tagName!=="BUTTON"){B.preventDefault(),En("keyboard");return}B.code!=="Space"||B.target.tagName==="BUTTON"&&B.target.matches(":focus-visible")||(B.preventDefault(),v?Gt("pause").click():f==="home"?Gt("wind").click():f==="final"?Gt("again").click():Ue())}}),document.addEventListener("keyup",B=>{B.code==="Space"&&dn("keyboard")});function pi(B,ut,N,rt){if(A||(f==="frost"&&e.stroke(B,ut,N),!N))return;let Mt=B-rt.x,Vt=ut-rt.y,$t=Math.hypot(Mt*_,Vt*M);if(f==="stay"&&(Nt=Math.max(-.43,Math.min(.43,Nt+Mt*1.16))),f==="gift"&&(p+=$t/(Math.min(_,M)*.2)),f==="wind"&&(p+=$t/(Math.min(_,M)*.89)),f==="enter"&&(p+=Math.max(0,-Vt)*4),f==="street"&&(k=Qe((k+Mt*1.55+.92)/1.84)*1.84-.92,F.push([B,ut]),F.length>600&&F.shift()),f==="frost"){let se=Math.min(.27*_,.214*M);for(let le=0;le<=28;le++){let[ce,Jt]=e.guideAt(le/28);Math.hypot((ce-B)*_,(Jt-ut)*M)<.245*se&&q.add(le)}p=Math.max(p,Qe(q.size/25))}if(f==="stars"){let se=1-Math.min(1,Math.abs(B-.5)/.25);p=Math.max(p,se>.88?1:se)}}function Lr(B,ut){lt.x=B*2-1,lt.y=ut*2-1,v||t.trail(B,ut)}zs.addEventListener("pointerdown",B=>{if(Z||!B.isPrimary||v||A||di()||B.target.closest("button")||B.button!==0)return;let ut=B.clientX/_,N=B.clientY/M;if(f==="home"){let{cx:rt,cy:Mt,r:Vt}=i.lens;(Math.hypot(B.clientX-rt,B.clientY-Mt)<Vt*1.43||B.clientX>rt&&Math.abs(B.clientY-Mt)<Vt)&&qt("gift");return}if(f==="final"){t.burst(ut,N,"heart");return}f==="stars"&&(Math.abs(Math.abs(ut-.5)-.25*(1-p))>.15||Math.abs(N-.45)>.25)||(Z={x:ut,y:N,x0:ut,y0:N,id:B.pointerId},F=[[ut,N]],zs.setPointerCapture(B.pointerId),pi(ut,N,!0,Z),Lr(ut,N))}),zs.addEventListener("pointermove",B=>{if(di()||v||B.target.closest("button"))return;let ut=B.clientX/_,N=B.clientY/M;Lr(ut,N),Math.hypot(B.movementX,B.movementY)>8&&(Q=.85,f==="street"&&m-ct>.35&&(t.wind(),ct=m)),Z?.id===B.pointerId&&(pi(ut,N,!0,Z),Z.x=ut,Z.y=N)});function ys(){if(F.length>9){let[B,ut]=F[0],N=F.at(-1),rt=Math.hypot(B-N[0],ut-N[1])<.13,Mt=F.map($t=>$t[1]),Vt=F.map($t=>$t[0]);rt&&Math.max(...Mt)-Math.min(...Mt)>.09&&Math.max(...Vt)-Math.min(...Vt)>.05&&(Math.max(...Mt)+Math.min(...Mt)>.99?(J=m,t.burst(.5,.64,"heart")):t.stars())}F=[]}function vs(B){!Z||Z.id!==B.pointerId||(f==="street"&&B.type==="pointerup"&&ys(),pi(0,0,!1,Z),Z=null,Gt("controls").classList.remove("busy"))}zs.addEventListener("pointerup",vs),zs.addEventListener("pointercancel",vs),zs.addEventListener("lostpointercapture",vs),window.addEventListener("blur",()=>{Pt!==null&&dn(Pt,!0),Z=null,e.stroke(0,0,!1),I=null,Y="",U=null}),zs.addEventListener("pointerleave",()=>{Z||(lt={x:0,y:0})}),zs.addEventListener("wheel",B=>{f==="enter"&&!v&&(p+=Math.abs(B.deltaY)/500)},{passive:!0});function mi(){Pt==="hand"&&dn("hand",!0),C=!1,D=!1,z++,window.HandLens?.stop(),W=[],U=null,I=null,G=0,Y="",V=-10,e.stroke(0,0,!1),el.setAttribute("aria-pressed","false"),el.querySelector("span").textContent="\u624B\u52BF\u4E92\u52A8",xt()}el.onclick=()=>{D?(mi(),Gt("tip").style.opacity=0):Gt("gesture").showModal()},Gt("enable").onclick=async()=>{Gt("gesture").close();let B=++z;D=!0,el.setAttribute("aria-pressed","true"),el.querySelector("span").textContent="\u5173\u95ED\u624B\u52BF",xt(),H("\u6B63\u5728\u5F00\u542F\u6444\u50CF\u5934\u2026",8e3);let ut=N=>{Yi||B!==z||(mi(),H(N?.message||"\u6444\u50CF\u5934\u4E0D\u53EF\u7528\uFF0C\u4ECD\u53EF\u7528\u9F20\u6807\u7EE7\u7EED\u3002",4300))};try{await window.HandLens.start(N=>{B===z&&K(N)},ut),B===z&&(Gt("tip").style.opacity=0)}catch(N){ut(N)}},window.addEventListener("pagehide",()=>{D&&mi()});let I=null;function K(B){if(!D||di()||v||Z||A)return;let ut=Math.min(.126,m-V);if(V=m,W=B.hands,!B.present){e.stroke(0,0,!1),I=null,U=null,G=0,Y="",V=-10,F=[],C=!1;return}let{x:N,y:rt,open:Mt,pinch:Vt,hands:$t,angle:se,heart:le}=B,ce=I||{x:N,y:rt};t.trail(N,rt,!0,Vt),lt.x=N*2-1,lt.y=rt*2-1;let Jt=$t.length>1?Math.hypot($t[1].x-N,$t[1].y-rt):1,he=le?"heart":$t.length>1&&Jt<.16?"hug":$t.length>1&&Jt>.43?"spread":Vt?"pinch":Mt?"palm":"point";if(Y===he?G+=ut:(Y=he,G=0),f==="home"&&Vt&&G>.46)qt("gift");else if(f==="gift"&&Vt)pi(N,rt,!0,ce);else if(f==="wind"&&Vt){let Qt=se-(U??se);p+=Math.abs(Math.atan2(kt(Qt),Yt(Qt)))/2.43+ut*.084,pi(N,rt,!0,ce)}else if(f==="enter"&&(Mt||he==="spread"))p+=ut*1.45;else if(f==="street"){if(k=(N-.5)*1.35,he!=="spread"&&(C=!1),Ot<0&&At.hover(N*_,rt*M,Vt,ut))return;Vt?(F.push([N,rt]),F.length>600&&F.shift()):F.length&&ys(),Math.abs(N-ce.x)>.038&&(t.wind(),Q=.76),he==="spread"&&G>.85&&!C&&(C=!0,de())}else f==="frost"?pi(N,rt,!Mt,ce):f==="stars"?$t.length>1?(ft=Math.max(ft,Jt),(ft>.24||le)&&(p=Math.max(p,Qe(1-(Jt-.098)/Math.max(.2,ft-.098))))):Vt&&pi(N,rt,!0,ce):f==="meet"&&G>.54&&["heart","hug","palm"].includes(he)?(fe(he),En("hand")):f==="stay"&&((he==="pinch"||he==="hug"||he==="heart")&&G>.35&&En("hand"),Pt==="hand"&&x>.65&&G>.48&&(he==="spread"||he==="point"||he==="palm"&&tt.mode!=="palm")?dn("hand"):Pt===null&&x>.65&&he==="spread"&&G>.65&&pe());U=Vt?se:null,I={x:N,y:rt}}function pt(B){let[ut,N]=e.guideAt(B);e.stroke(ut,N,!0),t.trail(ut,N)}function dt(B){if(m+=B,x+=B,v){for(S+=B;g>=0&&x>=l[g];)de(x-l[g]);let Qt=Math.min(90,Math.floor(S));if(fn("reelTime",Math.floor(Qt/60)+":"+String(Qt%60).padStart(2,"0")+" / 1:30"),v){if(f==="street"&&X().length){let Ae=Math.min(X().length-1,Math.floor(x*X().length/l[g]));Ae!==Ot&&(It(Ae),xt())}p=jt((x/l[g]-.12)/.75),Vs.classList.toggle("quiet",S>h&&!document.querySelector("#reel :focus-visible, header :focus-visible"))}}else if(g!==-1){A&&(p+=B*(f==="wind"?.48:f==="frost"?.52:.82)),Z&&["wind","gift","enter"].includes(f)&&(p+=B*(f==="wind"?.35:.64)),f==="stars"&&p>.01&&(p+=B*(p>.66?.26:.052)),f==="wind"&&D&&W.length&&Y==="pinch"&&m-V<.22&&(p+=B*.1),p=Qe(p);let Qt=Lt[f];(Qt&&x>=Qt||p>=1&&c[f]&&f!=="street")&&de()}if(W.length&&m-V>.6&&(W=[],I=null,U=null,G=0,Y="",C=!1,e.stroke(0,0,!1)),Yi)return;let ut=g>=0;f==="stay"&&(fn("elapsed",gt<1?"0 \u79D2":ht(gt)),Je.classList.toggle("held",Pt!==null));let N=ut?Qe(x/(v?l[g]:Lt[f]||1)):0,rt=g>=4&&g<=9&&(g!==4||x>=2.65);rt||(tt.snowTime+=B),tt.pulse=rt?0:Q,Q*=Math.exp(-B*2.48),v?tt.look.x=tt.look.y=0:(tt.look.x=ve(tt.look.x,lt.x,1-Math.exp(-B*3.7)),tt.look.y=ve(tt.look.y,lt.y,1-Math.exp(-B*4)));let Mt=jt(p);if(tt.clockView=f==="clock"?jt(x/1.04)*(1-jt((N-.78)/.22)):0,ut){let Qt=f==="gift"?jt(x/.95):f==="return"?1-jt((N-.3)/.7):1,Ae=g<1?0:g===1?Mt:1,An=g<2?0:g===2?Mt:f==="return"?1-jt((N-.08)/.8):1;tt.focus=v?Qt:Math.min(Qt,tt.focus+B*2.2),tt.wind=v?Ae:Math.min(Ae,tt.wind+B*1.9),tt.inset=v||Ot>=0?An:Math.min(An,tt.inset+B*1.48),Ot>=0&&(tt.shotTime=Math.max(0,x-Kt));let Ve=0;f==="street"?Ve=v&&Ot<0?.63*kt(N*Zt):k:f==="clock"?Ve=-kt(Math.PI*N)*.54:f==="stay"?Ve=Nt:f==="fire"&&(Ve=kt(Math.PI*N)*.29),tt.orbit=ve(tt.orbit,Ve,1-Math.exp(-B*3)),tt.contact=g<9?0:f==="meet"?jt(x/3.2):f==="fire"?ve(yt.contact,1,jt(x/1.42))-.23*jt(N):.77*(1-jt(N*1.55)),tt.arrive=g<9?0:f==="meet"?.674*jt(x/3):f==="fire"?ve(yt.arrive,1,jt(x/1.45)):1,tt.hug=g<10?0:g===10?jt(x/1.5):1,f==="stay"&&(tt.contact=ve(at.contact,1,jt(x/1.38)),tt.arrive=ve(at.arrive,1,jt(x/1.5)),tt.hug=tt.mode==="wait"?0:jt((x-.3)/1.36)),f==="fire"&&!v&&(tt.hug=tt.mode==="wait"?0:ve(yt.hug,1,jt(x/.95))),tt.clock=g<4?0:g===4?.975*jt(x/2.65):g<10?.975:1,(f==="wind"||f==="enter"||g>=3&&!rt)&&(tt.turn+=B*.54*(f==="wind"?jt((Mt-.5)/.22):1),g===11&&(tt.turn=ve(tt.turn,Math.round(tt.turn/Zt)*Zt,jt(N))))}if(tt.mode==="wait"&&(tt.hug=0),f==="street"&&vt&&(tt.arrive=1,tt.hug=tt.mode==="wait"?0:1),tt.bow=f==="gift"?jt(p):1,tt.roses=f==="street"&&m-J<7?m-J:-1,tt.dim=f==="gift"?jt(x/.85):f==="wind"?1-jt((Mt-.26)/.27):0,tt.keyClick=f==="enter"?jt((x-.15)/.45):f==="return"?1+jt((N-.86)/.12):f==="final"?2:g>=3?1:0,tt.snowLevel=f==="wind"?jt((Mt-.68)/.18):f==="gift"?1-tt.dim:1,f==="clock"&&(fn("snowclock",x<.85?"23:59:57":x<1.75?"23:59:58":x<2.65?"23:59:59":"23:59:60"),Gt("snowclock").style.opacity=jt(x/.45)*(1-jt((N-.74)/.23))),f==="fire"){Gt("midnight").style.opacity=v?0:jt(x/.25)*(1-jt((x-1.52)/.58));let Qt=Math.floor(x/1.17);if(x>1.12&&E!==Qt){E=Qt;let Ae=Qt-1;t.burst([.5,.24,.79,.32,.69][Ae%5]??.5,[.32,.27,.31,.48,.25][Ae%5]??.32,tt.mode==="heart"||Ae===0?"heart":"star")}}if(!v&&c[f]){let Qt=Gt("controls");D&&m-V<.25&&p>d&&(u=x),d=p;let Ae=A||!!Z||D&&x-u<.35;Qt.classList.toggle("busy",Ae),Qt.classList.toggle("started",p>0),Gt("track").firstElementChild.style.width=p*100+"%"}let Vt=f==="frost"||f==="reply",$t=0,se=0;Vt&&($t=f==="reply"?1-jt((N-.78)/.22):jt(x/.82),f==="frost"&&(v||A)&&p>.001&&pt(p),e.draw(m,f==="reply"?jt(x/2.5):-1)),Gt("frost").style.opacity=$t,(f==="stars"||f==="bloom")&&(se=f==="stars"?jt(x/.88):1-jt((N-.85)/.15)),f==="reply"&&(se=jt((N-.77)/.23)),f==="stars"&&(se=1),Gt("night").style.opacity=se;let le=f==="stars"||f==="bloom";Gt("galaxy").style.opacity=le?se:0,le&&b.draw(m,f==="bloom"?1:p,f==="bloom"?Qe(x/5):0);let ce=!!c[f]||f==="meet"||f==="stay";Gt("shade").style.opacity=ut?f==="clock"?.72:!v&&ce?.84:.16:0,Gt("world").style.filter=Vt?"blur("+Math.round($t*6)+"px) brightness(.76)":f==="clock"&&x>=2.65?"saturate(.56) brightness(.72)":"",(!le||se<.999)&&i.render(tt),f==="street"&&!v&&Ot<0&&At.render(i.pins());let Jt=f==="street"&&!v&&(Z||W.find(Qt=>Qt.pinch||Qt.open));wt=Jt?wt+B:0;let he=f==="clock"?Math.min(.9,x-1.75):f==="fire"?.9+x:f==="meet"||f==="stay"?.9:0;t.draw({time:m,snow:et.snow,burstTime:he,frozen:rt,weather:tt.snowTime,phase:f,wind:tt.wind,inset:tt.inset,galaxy:se,screenHands:W,recipient:_t.to,age:x,mode:tt.mode,hold:Jt,gripTime:wt})}let j=performance.now();function Dt(B){if(Yi)return;if(requestAnimationFrame(Dt),document.hidden||w||di()){j=B;return}if((f==="home"||f==="final")&&!D&&B-j<30)return;let ut=Math.max(0,(B-j)/1e3);j=B,!v&&f==="stay"&&(gt+=ut),g>=0&&f!=="frost"&&f!=="reply"&&f!=="stars"&&f!=="bloom"&&bt>.65&&ut<.15&&(Ct=ut>.045?Ct+1:Math.max(0,Ct-2),Ct>55&&(Ct=0,bt=Math.max(.65,bt*.82),i.resolution(bt))),dt(v?ut:Math.min(.16,ut))}let Wt;window.addEventListener("resize",()=>{clearTimeout(Wt),Wt=setTimeout(()=>{!it&&!Yi&&!Gt("studio").open&&(Bt(),dt(0))},105)}),document.addEventListener("visibilitychange",()=>{j=performance.now(),document.hidden&&D&&mi()}),Bt(),xt(),dt(0),j=performance.now(),requestAnimationFrame(Dt)}Kb();})();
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
