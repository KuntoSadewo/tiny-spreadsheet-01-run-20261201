import S from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const[DV,VA,RF,NA,NU,NE,CI]=['#DIV/0!','#VALUE!','#REF!','#N/A','#NUM!','#NAME?','#CIRC!'].map(e=>({e}));
const X=v=>!!v?.e,IN=v=>v===+v,IS=v=>v===String(v),IB=v=>v===true||v===false;
const WH=v=>X(v)?v:Math.trunc(v),FN=v=>isFinite(v)?v:NU,AC=(a,lo,hi)=>a.length>=lo&&a.length<=hi;
const NR=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/,TR=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const cd=s=>[s.charCodeAt(0)-64,+s.slice(1)],G=(p,q)=>['g',Math.min(p[0],q[0]),Math.min(p[1],q[1]),Math.max(p[0],q[0]),Math.max(p[1],q[1]),p===q?1:0];
const CO={'=':c=>c===0,'<>':c=>c!==0,'<':c=>c<0,'>':c=>c>0,'<=':c=>c<=0,'>=':c=>c>=0};
function N(v){if(v===null)return 0;if(X(v)||IN(v))return v;if(IB(v))return v?1:0;const m=NR.exec(v);return m===null?VA:m[2]?+m[1]/100:+m[1];}
function T(v){if(v===null)return'';if(X(v))return v;if(IS(v))return v;if(IB(v))return v?'TRUE':'FALSE';return v===0?'0':''+Number(v.toPrecision(15));}
function B(v){if(v===null)return false;if(X(v))return v;if(IB(v))return v;if(IN(v))return v!==0;const u=v.toUpperCase();return u==='TRUE'?true:u==='FALSE'?false:VA;}
function CP(x,y){if(x===null)x=IB(y)?false:IN(y)?0:'';if(y===null)y=IB(x)?false:IN(x)?0:'';const rx=IN(x)?0:IS(x)?1:2,ry=IN(y)?0:IS(y)?1:2;if(rx!==ry)return rx<ry?-1:1;if(rx===0)return x<y?-1:x>y?1:0;if(rx===1){const a=x.toLowerCase(),b=y.toLowerCase();return a<b?-1:a>b?1:0;}return x===y?0:x?1:-1;}
function BO(op,x,y){if(op==='&'){const a=T(x),b=T(y);return X(a)?a:X(b)?b:a+b;}if(CO[op])return CO[op](CP(x,y));const a=N(x);if(X(a))return a;const b=N(y);if(X(b))return b;const r=op==='+'?a+b:op==='-'?a-b:op==='*'?a*b:op==='/'?(b===0?DV:a/b):a===0&&b<0?DV:a===0&&b===0?NU:a**b;return X(r)?r:FN(r);}
function LK(v,list,ty){let f=-1;for(let k=0;k<list.length;k++){const x=list[k];if(x===null||X(x)||typeof(x)!==typeof(v))continue;const c=CP(x,v);if(ty===0){if(c===0)return k;continue;}if(ty>0?c<=0:c>=0)f=k;else break;}return f;}
function SD(a,g,left){if(!AC(a,1,2))return VA;const t=T(g(0));if(X(t))return t;const n=a.length===2?WH(N(g(1))):1;if(X(n))return n;if(n<0)return VA;return left?t.slice(0,n):n?t.slice(-n):'';}
function DP(a,g,k){if(!AC(a,1,1))return VA;let n=N(g(0));if(X(n))return n;if((n=Math.floor(n))<61||n>2958465)return NU;const d=new Date((n-25569)*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k];}
function PS(src){const ts=[];let m;while(m=TR.exec(src))ts.push(m);let i=0;const op=v=>ts[i]?.[5]===v;const bin=(nx,ops)=>()=>{let a=nx();while(ops.includes(ts[i]?.[5]))a=[ts[i++][5],a,nx()];return a;};
function prim(){const t=ts[i++];if(t[1]||t[2])return['l',t[1]?+t[1]:t[2].slice(1,-1).replaceAll('""','"')];if(t[3]){const p=t[3].replaceAll('$','').split(':').map(cd);return G(p[0],p[1]||p[0]);}if(t[4]){const w=t[4].toUpperCase();if(!op('('))return w==='TRUE'?['l',true]:w==='FALSE'?['l',false]:['l',NE];i++;const a=[];for(;!op(')');op(',')&&i++)a.push(cmp());i++;return['f',w,a];}const e=cmp();i++;return e;}
function un(){if(op('-')){i++;return['-',['l',0],un()];}if(op('+')){i++;return un();}let a=prim();while(op('%')){i++;a=['/',a,['l',100]];}return a;}
const cmp=bin(bin(bin(bin(bin(un,'^'),'*/'),'+-'),'&'),'= <> < > <= >=');return cmp();}
function SV(text){const at=new Map();
for(const line of text.split('\n')){if(!line)continue;const j=line.indexOf('\t'),ref=line.slice(0,j),s=line.slice(j+1),[c,r]=cd(ref),f=s[0]==='=';const x={R:ref,c,r,a:f?PS(s.slice(1)):null,v:f?undefined:s[0]==="'"?s.slice(1):s==='TRUE'?true:s==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s};at.set(r*32+c,x);}
const fs=[...at.values()].filter(x=>x.a),stk=[];
function V(c,r){const x=at.get(r*32+c);if(!x)return null;if(x.s===1){stk.slice(stk.indexOf(x)).forEach(w=>w.v=CI);return CI;}if(x.v!==undefined)return x.v;x.s=1;stk.push(x);const v=EV(x.a);stk.pop();x.s=2;if(x.v===undefined)x.v=v??0;return x.v;}
const CL=q=>{const o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)o.push(V(c,r));return o;};
function EA(a,fr,fv){for(const x of a){if(x[0]==='g'){for(const v of CL(x)){const r=fr(v);if(X(r))return r;}}else{const r=(fv||fr)(EV(x));if(X(r))return r;}}}
function AG(a,k){if(a.length<1)return VA;const s=[];const e=EA(a,v=>{if(X(v))return v;if(IN(v))s.push(v);},v=>{const w=N(v);if(X(w))return w;s.push(w);});if(X(e))return e;if(!s.length)return k===2?DV:0;let t=0;for(const v of s)t+=v;return k===1?FN(t):k===2?FN(t/s.length):k===3?Math.min(...s):Math.max(...s);}
const F={SUM:a=>AG(a,1),AVERAGE:a=>AG(a,2),MIN:a=>AG(a,3),MAX:a=>AG(a,4),
COUNT:a=>{if(a.length<1)return VA;let n=0;EA(a,v=>{if(IN(v))n++;},v=>{if(IN(v)||IB(v)||IS(v)&&!X(N(v)))n++;});return n;},
IF:(a,g)=>{if(!AC(a,2,3))return VA;const c=B(g(0));return X(c)?c:c?g(1):a.length===3?g(2):false;},
VLOOKUP:(a,g,z,r)=>{if(!AC(a,3,4))return VA;const v=g(0);if(X(v))return v;if(v===null)return NA;const q=r(1);if(!q)return VA;const c=z(2);if(X(c))return c;const ap=a.length===4?B(g(3)):true;if(X(ap))return ap;if(c<1||c>q[3]-q[1]+1)return c<1?VA:RF;const k=LK(v,CL(['g',q[1],q[2],q[1],q[4]]),ap?1:0);return k<0?NA:V(q[1]+c-1,q[2]+k);},
INDEX:(a,g,z,r)=>{if(!AC(a,2,3))return VA;const q=r(0);if(!q)return VA;const x=z(1);if(X(x))return x;let row=x,col=1;if(a.length===3){const y=z(2);if(X(y))return y;col=y;}else if(q[2]===q[4]&&q[3]>q[1]){row=1;col=x;}if(row<1||col<1)return VA;if(row>q[4]-q[2]+1||col>q[3]-q[1]+1)return RF;return V(q[1]+col-1,q[2]+row-1);},
MATCH:(a,g,z,r)=>{if(!AC(a,2,3))return VA;const v=g(0);if(X(v))return v;if(v===null)return NA;const q=r(1);if(!q)return VA;if(q[4]>q[2]&&q[3]>q[1])return NA;const t=a.length===3?z(2):1;if(X(t))return t;const k=LK(v,CL(q),Math.sign(t));return k<0?NA:k+1;},
CONCAT:a=>{if(a.length<1)return VA;let o='';const e=EA(a,v=>{if(X(v))return v;o+=T(v);});return X(e)?e:o;},
LEFT:(a,g)=>SD(a,g,1),RIGHT:(a,g)=>SD(a,g,0),LEN:(a,g)=>{if(!AC(a,1,1))return VA;const t=T(g(0));return X(t)?t:t.length;},
DATE:(a,g,z)=>{if(!AC(a,3,3))return VA;const p=[z(0),z(1),z(2)],e=p.find(X);if(e)return e;if(p[0]<1900||p[0]>9999)return NU;const s=Date.UTC(p[0],p[1]-1,p[2])/864e5+25569;return!isFinite(s)||s<61||s>2958465?NU:s;},
YEAR:(a,g)=>DP(a,g,0),MONTH:(a,g)=>DP(a,g,1),DAY:(a,g)=>DP(a,g,2)};
function EV(n){if(n[0]==='l')return n[1];if(n[0]==='g')return n[5]?V(n[1],n[2]):VA;if(n[0]==='f'){const a=n[2],g=i=>EV(a[i]),z=i=>WH(N(g(i))),r=i=>a[i][0]==='g'?a[i]:null;return F[n[1]]?F[n[1]](a,g,z,r):NE;}const x=EV(n[1]),y=EV(n[2]);return X(x)?x:X(y)?y:BO(n[0],x,y);}
let out='';for(const x of fs){const v=V(x.c,x.r);out+=x.R+'\t'+(IN(v)?String(v):IS(v)?JSON.stringify(v):IB(v)?v?'TRUE':'FALSE':v.e)+'\n';}return out;}
for(const id of S.readdirSync(I)){const d=O+'/'+id;S.mkdirSync(d,{recursive:true});S.writeFileSync(d+'/values.txt',SV(S.readFileSync(I+'/'+id+'/workbook.txt','utf8')));}
