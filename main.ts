import fs from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR||'/input',O=process.env.MAKEFUN_OUTPUT_DIR||'/output';
const D0={e:'#DIV/0!'},V0={e:'#VALUE!'},R0={e:'#REF!'},N0={e:'#NAME?'},A0={e:'#N/A'},U0={e:'#NUM!'},C0={e:'#CIRC!'};const e=v=>v&&typeof v=='object'&&typeof v.e=='string',J=x=>isFinite(x)?x:U0;
const R=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d?\d?(?::\$?[A-Z]\$?[1-9]\d?\d?)?)(?![\w.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
function z(s){const o=[];let a=0;while(a<s.length&&s.slice(a).trim()){R.lastIndex=a;const m=R.exec(s);a=R.lastIndex;o.push(m[1]?['n',+m[1]]:m[2]?['n',m[2].slice(1,-1).replaceAll('""','"')]:m[3]?['r',m[3].replaceAll('$','')]:m[4]?['w',m[4].toUpperCase()]:['o',m[5]])}return o}
const Y=s=>[s.charCodeAt(0)-64,+s.slice(1)];
const E0=(a,b)=>a<b?[a,b]:[b,a];function p(s){const t=z(s);let i=0;const o=v=>t[i]?.[0]=='o'&&t[i][1]==v,B=(n,a)=>()=>{let x=n();for(;t[i]?.[0]=='o'&&a.includes(t[i][1]);)x=['b',t[i++][1],x,n()];return x},R2=()=>{const q=t[i++];if(q[0]=='n')return['l',q[1]];if(q[0]=='r'){const[a,b]=q[1].split(':'),u=Y(a),v=Y(b||a),[c1,c2]=E0(u[0],v[0]),[d1,d2]=E0(u[1],v[1]);return b===undefined?['r',...u]:['g',c1,d1,c2,d2]}if(q[0]=='w'){if(o('(')){i++;const a=[];for(;!o(')');a.push(C()))if(o(','))i++;i++;return['F',q[1],a]}if(q[1]=='TRUE'||q[1]=='FALSE')return['l',q[1]=='TRUE'];return['w',q[1]]}const a=C();i++;return a},U=()=>o('-')||o('+')?['u',t[i++][1],U()]:R2(),Q=()=>{let a=U();for(;o('%');i++)a=['u','%',a];return a},C=B(B(B(B(B(Q,['^']),['*','/']),['+','-']),['&']),['=','<>','<','>','<=','>=']);const a=C();return a}
function W(t,s,g){if(t[0]=='r')s.push(t);else if(t[0]=='g')g.push(t);else{const ch=t[0]=='b'?[t[2],t[3]]:t[0]=='u'?[t[2]]:t[0]=='F'?t[2]:[];for(const a of ch)W(a,s,g)}}
const D=(y,m,d)=>Math.round(Date.UTC(y,m-1,d)/864e5)+25569;
const V=z=>{const d=new Date(z*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()]};

function S(x){const M=new Map(),R=[];for(const L of x.split('\n')){if(!L)continue;const y=L.indexOf('\t'),q=L.slice(0,y),t=L.slice(y+1),u=Y(q),C={c:u[0],r:u[1],q,f:t[0]=='=',a:null,v:undefined};C.f?(C.a=p(t.slice(1)),R.push(C)):C.v=t[0]=="'"?t.slice(1):t=='TRUE'?true:t=='FALSE'?false:t==+t?+t:t;M.set(u[1]*32+u[0],C)}
const A=[...M.values()].filter(x=>x.f),d=new Map();
for(const y of A){const s=[],g=[];W(y.a,s,g);const o=new Set();for(const u of s){const z=M.get(u[2]*32+u[1]);z?.f&&o.add(z)}for(const h of g)for(const z of A)if(!(z.c<h[1]||z.c>h[3]||z.r<h[2]||z.r>h[4]))o.add(z);d.set(y,o)}
const C=new Set();for(const y of A){const s=[y],seen=new Set([y]);while(s.length){const a=s.pop();for(const w of d.get(a)){if(w===y){C.add(y);s.length=0;break}if(!seen.has(w)){seen.add(w);s.push(w)}}}}
const G=(c,r)=>{const x=M.get(r*32+c);return!x?null:!x.f?x.v:C.has(x)?C0:x.v??(x.v=j(x.a)??0)};
const U=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const n=v=>typeof v=='number'?v:v===null?0:e(v)?v:typeof v=='boolean'?v?1:0:(m=>m?m[2]?+m[1]/100:+m[1]:V0)(U.exec(v));
const s=v=>typeof v=='string'?v:v===null?'':e(v)?v:typeof v=='boolean'?v?'TRUE':'FALSE':''+(+v.toPrecision(15));
const b=v=>typeof v=='boolean'?v:e(v)?v:v===null?false:typeof v=='number'?v!==0:(u=>u=='TRUE'?true:u=='FALSE'?false:V0)(v.toUpperCase());
const k=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const o=(a,b)=>{if(a===null&&b===null)return 0;if(a===null)a=typeof b=='number'?0:typeof b=='string'?'':false;if(b===null)b=typeof a=='number'?0:typeof a=='string'?'':false;const x=k(a),y=k(b);if(x!==y)return x<y?-1:1;const m=x==1?a.toLowerCase():a,q=x==1?b.toLowerCase():b;return m<q?-1:m>q?1:0};
const h=(a,b)=>a!==null&&!e(a)&&k(a)===k(b);
const r=a=>a[0]=='g'?a.slice(1):a[0]=='r'?[a[1],a[2],a[1],a[2]]:null;
const c=q=>{const o=[];for(let y=q[1];y<=q[3];y++)for(let x=q[0];x<=q[2];x++)o.push(G(x,y));return o};
const u=a=>{const o=[];for(const x of a){const q=r(x);for(const v of q?c(q):[n(j(x))]){if(e(v))return v;if(!q||typeof v=='number')o.push(v)}}return o};
const l=(v,x,t)=>{let q=-1,i=0;for(const y of x){if(h(y,v)){const m=o(y,v);if(!t){if(!m)return i}else if(t>0?m<=0:m>=0)q=i;else break}i++}return q};
const w=v=>e(v)?v:Math.trunc(v),g=(a,x,y)=>a.length>=x&&a.length<=y,W2=x=>w(n(j(x)));
const P=(a,l)=>{if(!g(a,1,2))return V0;const t=s(j(a[0]));if(e(t))return t;const x=W2(a[1]??['l',1]);if(e(x))return x;if(x<0)return V0;return l?t.slice(0,x):x==0?'':t.slice(-x)};
const Q=(a,x)=>{if(!g(a,1,1))return V0;const y=W2(a[0]);if(e(y))return y;if(y<61||y>2958465)return U0;return V(y-25569)[x]};
const Sm=x=>x.reduce((s,y)=>s+y,0);
const F={
SUM:a=>{const x=u(a);return e(x)?x:J(Sm(x))},
AVERAGE:a=>{const x=u(a);return e(x)?x:x.length==0?D0:J(Sm(x)/x.length)},
MIN:a=>{const x=u(a);return e(x)?x:x.reduce((m,y)=>y<m?y:m,x[0]??0)},
MAX:a=>{const x=u(a);return e(x)?x:x.reduce((m,y)=>y>m?y:m,x[0]??0)},
COUNT:a=>{let m=0;for(const x of a){const q=r(x);if(q){for(const v of c(q))if(typeof v=='number')m++;continue}const v=j(x);if(typeof v=='number'||typeof v=='boolean'||typeof v=='string'&&!e(n(v)))m++}return m},
IF:a=>!g(a,2,3)?V0:(x=>e(x)?x:x?j(a[1]):a.length==3?j(a[2]):false)(b(j(a[0]))),
VLOOKUP:a=>{if(!g(a,3,4))return V0;const v=j(a[0]);if(e(v))return v;if(v===null)return A0;const q=r(a[1]);if(!q)return V0;const y=W2(a[2]),t=a.length==4?b(j(a[3])):true;if(e(y)||e(t))return e(y)?y:t;if(y<1)return V0;if(y>q[2]-q[0]+1)return R0;const k=l(v,c([q[0],q[1],q[0],q[3]]),t?1:0);return k<0?A0:G(q[0]+y-1,q[1]+k)},
INDEX:a=>{if(!g(a,2,3))return V0;const q=r(a[0]);if(!q)return V0;let x=W2(a[1]),y=1;if(a.length==3)y=W2(a[2]);if(e(x)||e(y))return e(x)?x:y;if(a.length<3&&q[1]==q[3]&&q[2]>q[0]){y=x;x=1}if(x<1||y<1)return V0;if(x>q[3]-q[1]+1||y>q[2]-q[0]+1)return R0;return G(q[0]+y-1,q[1]+x-1)},
MATCH:a=>{if(!g(a,2,3))return V0;const v=j(a[0]);if(e(v))return v;if(v===null)return A0;const q=r(a[1]);if(!q)return V0;let t=1;if(a.length==3){t=W2(a[2]);if(e(t))return t;t=Math.sign(t)}if(q[1]!=q[3]&&q[0]!=q[2])return A0;const k=l(v,c(q),t);return k<0?A0:k+1},
CONCAT:a=>{let m='';for(const x of a){const q=r(x);for(const v of q?c(q):[j(x)]){const t=s(v);if(e(t))return t;m+=t}}return m},
LEFT:a=>P(a,true),RIGHT:a=>P(a,false),
LEN:a=>{if(!g(a,1,1))return V0;const t=s(j(a[0]));return e(t)?t:t.length},
DATE:a=>{if(!g(a,3,3))return V0;const y=a.map(W2);for(const v of y)if(e(v))return v;if(y[0]<1900||y[0]>9999)return U0;const m=y[0]*12+y[1]-1,z=(m/12)|0,s2=D(z,m-z*12+1,1)+y[2]-1;return s2<61||s2>2958465?U0:s2},
YEAR:a=>Q(a,0),MONTH:a=>Q(a,1),DAY:a=>Q(a,2)};
function j(a){switch(a[0]){case'l':return a[1];case'r':return G(a[1],a[2]);case'g':return V0;case'w':return N0;case'u':{if(a[1]=='+')return j(a[2]);const x=n(j(a[2]));return e(x)?x:a[1]=='%'?x/100:x==0?0:-x}case'F':return Object.hasOwn(F,a[1])?F[a[1]](a[2]):N0;case'b':return B(a[1],j(a[2]),j(a[3]))}}
const B=(p,a,b)=>{if(p=='&'){const x=s(a);if(e(x))return x;const y=s(b);return e(y)?y:x+y}if('=<>'.includes(p[0])){if(e(a))return a;if(e(b))return b;const q=o(a,b);return p=='='?q==0:p=='<>'?q!=0:p=='<'?q<0:p=='>'?q>0:p=='<='?q<=0:q>=0}const x=n(a);if(e(x))return x;const y=n(b);if(e(y))return y;if(p=='/')return y==0?D0:J(x/y);if(p=='^'){if(x==0)return y==0?U0:y<0?D0:0;const z=x**y;return z!=z?U0:J(z)}return J(p=='+'?x+y:p=='-'?x-y:x*y)};
const v=y=>e(y)?y.e:typeof y=='boolean'?y?'TRUE':'FALSE':typeof y=='string'?JSON.stringify(y):String(y);
return R.map(x=>x.q+'\t'+v(G(x.c,x.r))+'\n').join('')}
fs.readdirSync(I).sort().map(id=>{fs.mkdirSync(O+'/'+id,{recursive:true});fs.writeFileSync(O+'/'+id+'/values.txt',S(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8')))});
