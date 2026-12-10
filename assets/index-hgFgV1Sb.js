var Pp=Object.defineProperty;var Lp=(n,e,t)=>e in n?Pp(n,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):n[e]=t;var lt=(n,e,t)=>Lp(n,typeof e!="symbol"?e+"":e,t);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();/**
* @vue/shared v3.5.47
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/function yc(n){const e=Object.create(null);for(const t of n.split(","))e[t]=1;return t=>t in e}const pt={},tr=[],Jn=()=>{},hd=()=>!1,ea=n=>n.charCodeAt(0)===111&&n.charCodeAt(1)===110&&(n.charCodeAt(2)>122||n.charCodeAt(2)<97),ta=n=>n.startsWith("onUpdate:"),Lt=Object.assign,Ec=(n,e)=>{const t=n.indexOf(e);t>-1&&n.splice(t,1)},Dp=Object.prototype.hasOwnProperty,it=(n,e)=>Dp.call(n,e),ze=Array.isArray,Di=n=>qr(n)==="[object Map]",Uo=n=>qr(n)==="[object Set]",mu=n=>qr(n)==="[object Date]",qe=n=>typeof n=="function",vt=n=>typeof n=="string",wn=n=>typeof n=="symbol",ht=n=>n!==null&&typeof n=="object",pd=n=>(ht(n)||qe(n))&&qe(n.then)&&qe(n.catch),md=Object.prototype.toString,qr=n=>md.call(n),Up=n=>qr(n).slice(8,-1),gd=n=>qr(n)==="[object Object]",na=n=>vt(n)&&n!=="NaN"&&n[0]!=="-"&&""+parseInt(n,10)===n,ms=yc(",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"),Ip=1e4,ia=n=>{let e=Object.create(null),t=0;return(i=>{const r=e[i];return r!==void 0?r:(++t>Ip&&(e=Object.create(null),t=1),e[i]=n(i))})},Np=/-\w/g,zn=ia(n=>n.replace(Np,e=>e.slice(1).toUpperCase())),Fp=/\B([A-Z])/g,ur=ia(n=>n.replace(Fp,"-$1").toLowerCase()),_d=ia(n=>n.charAt(0).toUpperCase()+n.slice(1)),Ta=ia(n=>n?`on${_d(n)}`:""),Zn=(n,e)=>!Object.is(n,e),wa=(n,...e)=>{for(let t=0;t<n.length;t++)n[t](...e)},vd=(n,e,t,i=!1)=>{Object.defineProperty(n,e,{configurable:!0,enumerable:!1,writable:i,value:t})},Op=n=>{const e=parseFloat(n);return isNaN(e)?n:e};let gu;const ra=()=>gu||(gu=typeof globalThis!="undefined"?globalThis:typeof self!="undefined"?self:typeof window!="undefined"?window:typeof global!="undefined"?global:{});function ti(n){if(ze(n)){const e={};for(let t=0;t<n.length;t++){const i=n[t],r=vt(i)?Hp(i):ti(i);if(r)for(const s in r)e[s]=r[s]}return e}else if(vt(n)||ht(n))return n}const Bp=/;(?![^(]*\))/g,kp=/:([^]+)/,zp=/"(?:[^"\\]|\\[^])*"|'(?:[^'\\]|\\[^])*'|\\[^]|\/\*[^]*?\*\//g;function Hp(n){const e={};return n.replace(zp,t=>t.startsWith("/*")?"":t).split(Bp).forEach(t=>{if(t){const i=t.split(kp);i.length>1&&(e[i[0].trim()]=i[1].trim())}}),e}function Je(n){let e="";if(vt(n))e=n;else if(ze(n))for(let t=0;t<n.length;t++){const i=Je(n[t]);i&&(e+=i+" ")}else if(ht(n))for(const t in n)n[t]&&(e+=t+" ");return e.trim()}const Vp="itemscope,allowfullscreen,disablepictureinpicture,disableremoteplayback,formnovalidate,ismap,nomodule,novalidate,playsinline,readonly",Gp=yc(Vp);function xd(n){return!!n||n===""}function Wp(n,e,t){if(n.length!==e.length)return!1;let i=!0;for(let r=0;i&&r<n.length;r++)i=sa(n[r],e[r],t);return i}function _u(n,e,t){if(n.size!==e.size)return!1;const i=Array.from(e),r=new Uint8Array(i.length);for(const s of n){let o=-1;for(let a=0;a<i.length;a++)if(!r[a]&&sa(s,i[a],t)){o=a;break}if(o<0)return!1;r[o]=1}return!0}function Xp(n,e,t){let i=Di(n),r=Di(e);if(i||r||(i=Uo(n),r=Uo(e),i||r))return i&&r?_u(n,e,t):!1;const s=Object.keys(n).length,o=Object.keys(e).length;if(s!==o)return!1;for(const a in n){const l=it(n,a),c=it(e,a);if(l&&!c||!l&&c||!sa(n[a],e[a],t))return!1}return xu(n)===xu(e)}function vu(n,e,t,i){t||(t=[new Map,new Map]);const[r,s]=t;if(r.has(n)||s.has(e))return r.get(n)===e&&s.get(e)===n;r.set(n,e),s.set(e,n);const o=i(n,e,t);return r.delete(n),s.delete(e),o}function sa(n,e,t){if(n===e)return!0;let i=mu(n),r=mu(e);return i||r?i&&r?n.getTime()===e.getTime():!1:(i=wn(n),r=wn(e),i||r?n===e:(i=ze(n),r=ze(e),i||r?i&&r?vu(n,e,t,Wp):!1:(i=ht(n),r=ht(e),i||r?!i||!r?!1:vu(n,e,t,Xp):String(n)===String(e))))}function xu(n){return Object.getPrototypeOf(n)===null&&n[Symbol.toPrimitive]==null&&typeof n.toString!="function"&&typeof n.valueOf!="function"?qr(n):String(n)}const Md=n=>!!(n&&n.__v_isRef===!0),De=n=>vt(n)?n:n==null?"":ze(n)||ht(n)&&(n.toString===md||!qe(n.toString))?Md(n)?De(n.value):JSON.stringify(n,Sd,2):String(n),Sd=(n,e)=>Md(e)?Sd(n,e.value):Di(e)?{[`Map(${e.size})`]:[...e.entries()].reduce((t,[i,r],s)=>(t[Aa(i,s)+" =>"]=r,t),{})}:Uo(e)?{[`Set(${e.size})`]:[...e.values()].map(t=>Aa(t))}:wn(e)?Aa(e):ht(e)&&!ze(e)&&!gd(e)?String(e):e,Aa=(n,e="")=>{var t;return wn(n)?`Symbol(${(t=n.description)!=null?t:e})`:n};/**
* @vue/reactivity v3.5.47
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/let Pt;class bc{constructor(e=!1){this.detached=e,this._active=!0,this._on=0,this.effects=[],this.cleanups=[],this._isPaused=!1,this._warnOnRun=!0,this.__v_skip=!0,!e&&Pt&&(Pt.active?(this.parent=Pt,this.index=(Pt.scopes||(Pt.scopes=[])).push(this)-1):(this._active=!1,this._warnOnRun=!1))}get active(){return this._active}pause(){if(this._active){this._isPaused=!0;let e,t;if(this.scopes){const i=this.scopes.slice();for(e=0,t=i.length;e<t;e++)i[e].pause()}for(e=0,t=this.effects.length;e<t;e++)this.effects[e].pause()}}resume(){if(this._active&&this._isPaused){this._isPaused=!1;let e,t;if(this.scopes){const r=this.scopes.slice();for(e=0,t=r.length;e<t;e++)r[e].resume()}const i=this.effects.slice();for(e=0,t=i.length;e<t;e++)i[e].resume()}}run(e){if(this._active){const t=Pt;try{return Pt=this,e()}finally{Pt=t}}}on(){++this._on===1&&(this.prevScope=Pt,Pt=this)}off(){if(this._on>0&&--this._on===0){if(Pt===this)Pt=this.prevScope;else{let e=Pt;for(;e;){if(e.prevScope===this){e.prevScope=this.prevScope;break}e=e.prevScope}}this.prevScope=void 0}}stop(e){if(this._active){this._active=!1;let t,i;for(t=0,i=this.effects.length;t<i;t++)this.effects[t].stop();for(this.effects.length=0,t=0,i=this.cleanups.length;t<i;t++)this.cleanups[t]();if(this.cleanups.length=0,this.scopes){const r=this.scopes.slice();for(t=0,i=r.length;t<i;t++)r[t].stop(!0);this.scopes.length=0}if(!this.detached&&this.parent&&!e){const r=this.parent.scopes.pop();r&&r!==this&&(this.parent.scopes[this.index]=r,r.index=this.index)}this.parent=void 0}}}function yd(n){return new bc(n)}function Tc(){return Pt}function Ed(n,e=!1){Pt&&(Pt.active?Pt.cleanups.push(n):n())}let gt;const Ra=new WeakSet;class bd{constructor(e){this.fn=e,this.deps=void 0,this.depsTail=void 0,this.flags=5,this.next=void 0,this.cleanup=void 0,this.scheduler=void 0,Pt&&(Pt.active?Pt.effects.push(this):this.flags&=-2)}pause(){this.flags|=64}resume(){this.flags&64&&(this.flags&=-65,Ra.has(this)&&(Ra.delete(this),this.trigger()))}notify(){this.flags&2&&!(this.flags&32)||this.flags&8||wd(this)}run(){if(!(this.flags&1))return this.fn();this.flags|=2,Mu(this),Ad(this);const e=gt,t=Hn;gt=this,Hn=!0;try{return this.fn()}finally{Rd(this),gt=e,Hn=t,this.flags&=-3}}stop(){if(this.flags&1){for(let e=this.deps;e;e=e.nextDep)Rc(e);this.deps=this.depsTail=void 0,Mu(this),this.onStop&&this.onStop(),this.flags&=-2}}trigger(){this.flags&64?Ra.add(this):this.scheduler?this.scheduler():this.runIfDirty()}runIfDirty(){ml(this)&&this.run()}get dirty(){return ml(this)}}let Td=0,gs,_s;function wd(n,e=!1){if(n.flags|=8,e){n.next=_s,_s=n;return}n.next=gs,gs=n}function wc(){Td++}function Ac(){if(--Td>0)return;if(_s){let e=_s;for(_s=void 0;e;){const t=e.next;e.next=void 0,e.flags&=-9,e=t}}let n;for(;gs;){let e=gs;for(gs=void 0;e;){const t=e.next;if(e.next=void 0,e.flags&=-9,e.flags&1)try{e.trigger()}catch(i){n||(n=i)}e=t}}if(n)throw n}function Ad(n){for(let e=n.deps;e;e=e.nextDep)e.version=-1,e.prevActiveLink=e.dep.activeLink,e.dep.activeLink=e}function Rd(n){let e,t=n.depsTail,i=t;for(;i;){const r=i.prevDep;i.version===-1?(i===t&&(t=r),Rc(i),$p(i)):e=i,i.dep.activeLink=i.prevActiveLink,i.prevActiveLink=void 0,i=r}n.deps=e,n.depsTail=t}function ml(n){for(let e=n.deps;e;e=e.nextDep)if(e.dep.version!==e.version||e.dep.computed&&(Cd(e.dep.computed)||e.dep.version!==e.version))return!0;return!!n._dirty}function Cd(n){if(n.flags&4&&!(n.flags&16)||(n.flags&=-17,n.globalVersion===Ts)||(n.globalVersion=Ts,!n.isSSR&&n.flags&128&&(!n.deps&&!n._dirty||!ml(n))))return;n.flags|=2;const e=n.dep,t=gt,i=Hn;gt=n,Hn=!0;try{Ad(n);const r=n.fn(n._value);(e.version===0||Zn(r,n._value))&&(n.flags|=128,n._value=r,e.version++)}catch(r){throw e.version++,r}finally{gt=t,Hn=i,Rd(n),n.flags&=-3}}function Rc(n,e=!1){const{dep:t,prevSub:i,nextSub:r}=n;if(i&&(i.nextSub=r,n.prevSub=void 0),r&&(r.prevSub=i,n.nextSub=void 0),t.subs===n&&(t.subs=i,!i&&t.computed)){t.computed.flags&=-5;for(let s=t.computed.deps;s;s=s.nextDep)Rc(s,!0)}!e&&!--t.sc&&t.map&&t.map.delete(t.key)}function $p(n){const{prevDep:e,nextDep:t}=n;e&&(e.nextDep=t,n.prevDep=void 0),t&&(t.prevDep=e,n.nextDep=void 0)}let Hn=!0;const Pd=[];function Qn(){Pd.push(Hn),Hn=!1}function ei(){const n=Pd.pop();Hn=n===void 0?!0:n}function Mu(n){const{cleanup:e}=n;if(n.cleanup=void 0,e){const t=gt;gt=void 0;try{e()}finally{gt=t}}}let Ts=0;class qp{constructor(e,t){this.sub=e,this.dep=t,this.version=t.version,this.nextDep=this.prevDep=this.nextSub=this.prevSub=this.prevActiveLink=void 0}}class Cc{constructor(e){this.computed=e,this.version=0,this.activeLink=void 0,this.subs=void 0,this.map=void 0,this.key=void 0,this.sc=0,this.__v_skip=!0}track(e){if(!gt||!Hn||gt===this.computed)return;let t=this.activeLink;if(t===void 0||t.sub!==gt)t=this.activeLink=new qp(gt,this),gt.deps?(t.prevDep=gt.depsTail,gt.depsTail.nextDep=t,gt.depsTail=t):gt.deps=gt.depsTail=t,Ld(t);else if(t.version===-1&&(t.version=this.version,t.nextDep)){const i=t.nextDep;i.prevDep=t.prevDep,t.prevDep&&(t.prevDep.nextDep=i),t.prevDep=gt.depsTail,t.nextDep=void 0,gt.depsTail.nextDep=t,gt.depsTail=t,gt.deps===t&&(gt.deps=i)}return t}trigger(e){this.version++,Ts++,this.notify(e)}notify(e){wc();try{for(let t=this.subs;t;t=t.prevSub)t.sub.notify()&&t.sub.dep.notify()}finally{Ac()}}}function Ld(n){if(n.dep.sc++,n.sub.flags&4){const e=n.dep.computed;if(e&&!n.dep.subs){e.flags|=20;for(let i=e.deps;i;i=i.nextDep)Ld(i)}const t=n.dep.subs;t!==n&&(n.prevSub=t,t&&(t.nextSub=n)),n.dep.subs=n}}const Io=new WeakMap,rr=Symbol(""),gl=Symbol(""),Or=Symbol("");function Bt(n,e,t){if(Hn&&gt){let i=Io.get(n);i||Io.set(n,i=new Map);let r=i.get(t);r||(i.set(t,r=new Cc),r.map=i,r.key=t),r.track()}}function hi(n,e,t,i,r,s){const o=Io.get(n);if(!o){Ts++;return}const a=l=>{l&&l.trigger()};if(wc(),e==="clear")o.forEach(a);else{const l=ze(n),c=l&&na(t);if(l&&t==="length"){const u=Number(i);o.forEach((f,h)=>{(h==="length"||h===Or||!wn(h)&&h>=u)&&a(f)})}else switch((t!==void 0||o.has(void 0))&&a(o.get(t)),c&&a(o.get(Or)),e){case"add":l?c&&a(o.get("length")):(a(o.get(rr)),Di(n)&&a(o.get(gl)));break;case"delete":l||(a(o.get(rr)),Di(n)&&a(o.get(gl)));break;case"set":Di(n)&&a(o.get(rr));break}}Ac()}function Yp(n,e){const t=Io.get(n);return t&&t.get(e)}function dr(n){const e=tt(n);return e===n||(Bt(e,"iterate",Or),rn(n))?e:Gn(n)?Vn(n)?e.map(t=>Fi(mn(t))):e.map(Fi):e.map(mn)}function oa(n){return Bt(n=tt(n),"iterate",Or),n}const Kp=n=>Fi(mn(n));function fi(n){return Gn(n)?Vn(n)?Kp:Fi:mn}const jp={__proto__:null,[Symbol.iterator](){return Ca(this,Symbol.iterator,fi(this))},concat(...n){return dr(this).concat(...n.map(e=>ze(e)?dr(e):e))},entries(){const n=fi(this);return Ca(this,"entries",e=>(e[1]=n(e[1]),e))},every(n,e){return ii(this,"every",n,e,void 0,arguments)},filter(n,e){return ii(this,"filter",n,e,t=>t.map(fi(this)),arguments)},find(n,e){return ii(this,"find",n,e,t=>fi(this)(t),arguments)},findIndex(n,e){return ii(this,"findIndex",n,e,void 0,arguments)},findLast(n,e){return ii(this,"findLast",n,e,t=>fi(this)(t),arguments)},findLastIndex(n,e){return ii(this,"findLastIndex",n,e,void 0,arguments)},forEach(n,e){return ii(this,"forEach",n,e,void 0,arguments)},includes(...n){return Pa(this,"includes",n)},indexOf(...n){return Pa(this,"indexOf",n)},join(n){return dr(this).join(n)},lastIndexOf(...n){return Pa(this,"lastIndexOf",n)},map(n,e){return ii(this,"map",n,e,void 0,arguments)},pop(){return ts(this,"pop")},push(...n){return ts(this,"push",n)},reduce(n,...e){return yu(this,"reduce",n,e)},reduceRight(n,...e){return yu(this,"reduceRight",n,e)},shift(){return ts(this,"shift")},some(n,e){return ii(this,"some",n,e,void 0,arguments)},splice(...n){return ts(this,"splice",n)},toReversed(){return dr(this).toReversed()},toSorted(n){return dr(this).toSorted(n)},toSpliced(...n){return dr(this).toSpliced(...n)},unshift(...n){return ts(this,"unshift",n)},values(){return Ca(this,"values",fi(this))}};function Ca(n,e,t){const i=oa(n),r=i[e],s=r.call(i);if(i!==n&&!rn(n)){if(s[Symbol.toStringTag]==="Array Iterator"){const o=Object.create(Object.getPrototypeOf(s));return o.next=()=>Su(s.next(),t),r!==Dd[e]&&Object.defineProperties(o,{return:{get(){const a=s.return;return typeof a=="function"?a.bind(s):a}},throw:{get(){const a=s.throw;return typeof a=="function"?a.bind(s):a}}}),o}s._next=s.next,s.next=()=>Su(s._next(),t)}return s}function Su(n,e){return n.done||(n.value=e(n.value)),n}const Dd=Array.prototype;function ii(n,e,t,i,r,s){const o=oa(n),a=o!==n&&!rn(n),l=o[e];if(l!==Dd[e]){const f=l.apply(n,s);return a?mn(f):f}let c=t;if(o!==n)if(a){const f=fi(n);c=function(h,m){return t.call(this,f(h),m,n)}}else t.length>2&&(c=function(f,h){return t.call(this,f,h,n)});const u=l.call(o,c,i);return a&&r?r(u):u}function yu(n,e,t,i){const r=oa(n),s=r!==n&&!rn(n);let o=t,a=!1;if(r!==n)if(s){const c=fi(n);a=i.length===0,o=function(u,f,h){return a&&(a=!1,u=c(u)),t.call(this,u,c(f),h,n)}}else t.length>3&&(o=function(c,u,f){return t.call(this,c,u,f,n)});const l=r[e](o,...i);return a?fi(n)(l):l}function Pa(n,e,t){const i=tt(n);Bt(i,"iterate",Or);const r=i[e](...t);return(r===-1||r===!1)&&la(t[0])?(t[0]=tt(t[0]),i[e](...t)):r}function ts(n,e,t=[]){Qn(),wc();const i=tt(n)[e].apply(n,t);return Ac(),ei(),i}const Zp=yc("__proto__,__v_isRef,__isVue"),Ud=new Set(Object.getOwnPropertyNames(Symbol).filter(n=>n!=="arguments"&&n!=="caller").map(n=>Symbol[n]).filter(wn));function Jp(n){wn(n)||(n=String(n));const e=tt(this);return Bt(e,"has",n),e.hasOwnProperty(n)}class Id{constructor(e=!1,t=!1){this._isReadonly=e,this._isShallow=t}get(e,t,i){if(t==="__v_skip")return e.__v_skip;const r=this._isReadonly,s=this._isShallow;if(t==="__v_isReactive")return!r;if(t==="__v_isReadonly")return r;if(t==="__v_isShallow")return s;if(t==="__v_raw")return i===(r?s?lm:Bd:s?Od:Fd).get(e)||Object.getPrototypeOf(e)===Object.getPrototypeOf(i)?e:void 0;const o=ze(e);if(!r){let l;if(o&&(l=jp[t]))return l;if(t==="hasOwnProperty")return Jp}const a=Reflect.get(e,t,xt(e)?e:i);if((wn(t)?Ud.has(t):Zp(t))||(r||Bt(e,"get",t),s))return a;if(xt(a)){const l=o&&na(t)?a:a.value;return r&&ht(l)?vl(l):l}return ht(a)?r?vl(a):aa(a):a}}class Nd extends Id{constructor(e=!1){super(!1,e)}set(e,t,i,r){let s=e[t];const o=ze(e)&&na(t);if(!this._isShallow){const c=Gn(s);if(!rn(i)&&!Gn(i)&&(s=tt(s),i=tt(i)),!o&&xt(s)&&!xt(i))return c||(s.value=i),!0}const a=o?Number(t)<e.length:it(e,t),l=Reflect.set(e,t,i,xt(e)?e:r);return e===tt(r)&&l&&(a?Zn(i,s)&&hi(e,"set",t,i):hi(e,"add",t,i)),l}deleteProperty(e,t){const i=it(e,t);e[t];const r=Reflect.deleteProperty(e,t);return r&&i&&hi(e,"delete",t,void 0),r}has(e,t){const i=Reflect.has(e,t);return(!wn(t)||!Ud.has(t))&&Bt(e,"has",t),i}ownKeys(e){return Bt(e,"iterate",ze(e)?"length":rr),Reflect.ownKeys(e)}}class Qp extends Id{constructor(e=!1){super(!0,e)}set(e,t){return!0}deleteProperty(e,t){return!0}}const em=new Nd,tm=new Qp,nm=new Nd(!0);const _l=n=>n,Ws=n=>Reflect.getPrototypeOf(n);function im(n,e,t){return function(...i){const r=this.__v_raw,s=tt(r),o=Di(s),a=n==="entries"||n===Symbol.iterator&&o,l=n==="keys"&&o,c=r[n](...i),u=t?_l:e?Fi:mn;return!e&&Bt(s,"iterate",l?gl:rr),Lt(Object.create(c),{next(){const{value:f,done:h}=c.next();return h?{value:f,done:h}:{value:a?[u(f[0]),u(f[1])]:u(f),done:h}}})}}function Xs(n){return function(...e){return n==="delete"?!1:n==="clear"?void 0:this}}function rm(n,e){const t={get(r){const s=this.__v_raw,o=tt(s),a=tt(r);n||(Zn(r,a)&&Bt(o,"get",r),Bt(o,"get",a));const{has:l}=Ws(o),c=e?_l:n?Fi:mn;if(l.call(o,r))return c(s.get(r));if(l.call(o,a))return c(s.get(a));s!==o&&s.get(r)},get size(){const r=this.__v_raw;return!n&&Bt(tt(r),"iterate",rr),r.size},has(r){const s=this.__v_raw,o=tt(s),a=tt(r);return n||(Zn(r,a)&&Bt(o,"has",r),Bt(o,"has",a)),r===a?s.has(r):s.has(r)||s.has(a)},forEach(r,s){const o=this,a=o.__v_raw,l=tt(a),c=e?_l:n?Fi:mn;return!n&&Bt(l,"iterate",rr),a.forEach((u,f)=>r.call(s,c(u),c(f),o))}};return Lt(t,n?{add:Xs("add"),set:Xs("set"),delete:Xs("delete"),clear:Xs("clear")}:{add(r){const s=tt(this),o=Ws(s),a=tt(r),l=!e&&!rn(r)&&!Gn(r)?a:r;return o.has.call(s,l)||Zn(r,l)&&o.has.call(s,r)||Zn(a,l)&&o.has.call(s,a)||(s.add(l),hi(s,"add",l,l)),this},set(r,s){!e&&!rn(s)&&!Gn(s)&&(s=tt(s));const o=tt(this),{has:a,get:l}=Ws(o);let c=a.call(o,r);c||(r=tt(r),c=a.call(o,r));const u=l.call(o,r);return o.set(r,s),c?Zn(s,u)&&hi(o,"set",r,s):hi(o,"add",r,s),this},delete(r){const s=tt(this),{has:o,get:a}=Ws(s);let l=o.call(s,r);l||(r=tt(r),l=o.call(s,r)),a&&a.call(s,r);const c=s.delete(r);return l&&hi(s,"delete",r,void 0),c},clear(){const r=tt(this),s=r.size!==0,o=r.clear();return s&&hi(r,"clear",void 0,void 0),o}}),["keys","values","entries",Symbol.iterator].forEach(r=>{t[r]=im(r,n,e)}),t}function Pc(n,e){const t=rm(n,e);return(i,r,s)=>r==="__v_isReactive"?!n:r==="__v_isReadonly"?n:r==="__v_isShallow"?e:r==="__v_raw"?i:Reflect.get(it(t,r)&&r in i?t:i,r,s)}const sm={get:Pc(!1,!1)},om={get:Pc(!1,!0)},am={get:Pc(!0,!1)};const Fd=new WeakMap,Od=new WeakMap,Bd=new WeakMap,lm=new WeakMap;function cm(n){switch(n){case"Object":case"Array":return 1;case"Map":case"Set":case"WeakMap":case"WeakSet":return 2;default:return 0}}function aa(n){return Gn(n)?n:Lc(n,!1,em,sm,Fd)}function um(n){return Lc(n,!1,nm,om,Od)}function vl(n){return Lc(n,!0,tm,am,Bd)}function Lc(n,e,t,i,r){if(!ht(n)||n.__v_raw&&!(e&&n.__v_isReactive)||n.__v_skip||!Object.isExtensible(n))return n;const s=r.get(n);if(s)return s;const o=cm(Up(n));if(o===0)return n;const a=new Proxy(n,o===2?i:t);return r.set(n,a),a}function Vn(n){return Gn(n)?Vn(n.__v_raw):!!(n&&n.__v_isReactive)}function Gn(n){return!!(n&&n.__v_isReadonly)}function rn(n){return!!(n&&n.__v_isShallow)}function la(n){return n?!!n.__v_raw:!1}function tt(n){const e=n&&n.__v_raw;return e?tt(e):n}function Dc(n){return!it(n,"__v_skip")&&Object.isExtensible(n)&&vd(n,"__v_skip",!0),n}const mn=n=>ht(n)?aa(n):n,Fi=n=>ht(n)?vl(n):n;function xt(n){return n?n.__v_isRef===!0:!1}function Xe(n){return fm(n,!1)}function fm(n,e){return xt(n)?n:new dm(n,e)}class dm{constructor(e,t){this.dep=new Cc,this.__v_isRef=!0,this.__v_isShallow=!1,this._rawValue=t?e:tt(e),this._value=t?e:mn(e),this.__v_isShallow=t}get value(){return this.dep.track(),this._value}set value(e){const t=this._rawValue,i=this.__v_isShallow||rn(e)||Gn(e);e=i?e:tt(e),Zn(e,t)&&(this._rawValue=e,this._value=i?e:mn(e),this.dep.trigger())}}function bt(n){return xt(n)?n.value:n}const hm={get:(n,e,t)=>e==="__v_raw"?n:bt(Reflect.get(n,e,t)),set:(n,e,t,i)=>{const r=n[e];return xt(r)&&!xt(t)?(r.value=t,!0):Reflect.set(n,e,t,i)}};function kd(n){return Vn(n)?n:new Proxy(n,hm)}function pm(n){const e=ze(n)?new Array(n.length):{};for(const t in n)e[t]=gm(n,t);return e}class mm{constructor(e,t,i){this._object=e,this._defaultValue=i,this.__v_isRef=!0,this._value=void 0,this._key=wn(t)?t:String(t),this._raw=tt(e);let r=!0,s=e;if(!ze(e)||wn(this._key)||!na(this._key))do r=!la(s)||rn(s);while(r&&(s=s.__v_raw));this._shallow=r}get value(){let e=this._object[this._key];return this._shallow&&(e=bt(e)),this._value=e===void 0?this._defaultValue:e}set value(e){if(this._shallow&&xt(this._raw[this._key])){const t=this._object[this._key];if(xt(t)){t.value=e;return}}this._object[this._key]=e}get dep(){return Yp(this._raw,this._key)}}function gm(n,e,t){return new mm(n,e,t)}class _m{constructor(e,t,i){this.fn=e,this.setter=t,this._value=void 0,this.dep=new Cc(this),this.__v_isRef=!0,this.deps=void 0,this.depsTail=void 0,this.flags=16,this.globalVersion=Ts-1,this.next=void 0,this.effect=this,this.__v_isReadonly=!t,this.isSSR=i}notify(){if(this.flags|=16,!(this.flags&8)&&gt!==this)return wd(this,!0),!0}get value(){const e=this.dep.track();return Cd(this),e&&(e.version=this.dep.version),this._value}set value(e){this.setter&&this.setter(e)}}function vm(n,e,t=!1){let i,r;return qe(n)?i=n:(i=n.get,r=n.set),new _m(i,r,t)}const $s={},No=new WeakMap;let Yi;function xm(n,e=!1,t=Yi){if(t){let i=No.get(t);i||No.set(t,i=[]),i.push(n)}}function Mm(n,e,t=pt){const{immediate:i,deep:r,once:s,scheduler:o,augmentJob:a,call:l,onStop:c}=t,u=R=>r?R:rn(R)||r===!1||r===0?qn(R,1):qn(R);let f,h,m,_,g=!1,p=!1;if(xt(n)?(h=()=>n.value,g=rn(n)):Vn(n)?(h=()=>u(n),g=!0):ze(n)?(p=!0,g=n.some(R=>Vn(R)||rn(R)),h=()=>n.map(R=>{if(xt(R))return R.value;if(Vn(R))return u(R);if(qe(R))return l?l(R,2):R()})):qe(n)?e?h=l?()=>l(n,2):n:h=()=>{if(m){Qn();try{m()}finally{ei()}}const R=Yi;Yi=f;try{return l?l(n,3,[_]):n(_)}finally{Yi=R}}:h=Jn,e&&r){const R=h,C=r===!0?1/0:r;h=()=>qn(R(),p?C+1:C)}const d=Tc(),y=()=>{f.stop(),d&&d.active&&Ec(d.effects,f)};let S=!1;if(s&&e){const R=e;e=(...C)=>{S=!0;try{return R(...C)}finally{y()}}}let E=p?new Array(n.length).fill($s):$s;const P=R=>{if(!(S||!(f.flags&1)||!f.dirty&&!R))if(e){const C=f.run();if(R||r||g||(p?C.some((D,M)=>Zn(D,E[M])):Zn(C,E))){const D=Yi;Qn();try{m&&m(),Yi=f;const M=[C,E===$s?void 0:p&&E[0]===$s?[]:E,_];E=C,l?l(e,3,M):e(...M)}finally{Yi=D,ei()}}}else f.run()};return a&&a(P),f=new bd(h),f.scheduler=o?()=>o(P,!1):P,_=R=>xm(R,!1,f),m=f.onStop=()=>{const R=No.get(f);if(R){if(l)l(R,4);else for(const C of R)C();No.delete(f)}},c&&(f.onStop=()=>{m(),c()}),e?i?P(!0):E=f.run():o?o(P.bind(null,!0),!0):f.run(),y.pause=f.pause.bind(f),y.resume=f.resume.bind(f),y.stop=y,y}function qn(n,e=1/0,t){if(e<=0||!ht(n)||n.__v_skip||(t=t||new Map,(t.get(n)||0)>=e))return n;if(t.set(n,e),e--,xt(n))qn(n.value,e,t);else if(ze(n))if(Vn(n)&&!Gn(n)&&!rn(n)){const i=tt(n);Bt(i,"iterate",Or);for(let r=0;r<i.length;r++){const s=i[r];qn(xt(s)?s:mn(s),e,t)}}else for(let i=0;i<n.length;i++)qn(n[i],e,t);else if(Uo(n)||Di(n))n.forEach(i=>{qn(i,e,t)});else if(gd(n)){for(const r in n)qn(n[r],e,t);const i=tt(n);for(const r of Object.getOwnPropertySymbols(i))Object.prototype.propertyIsEnumerable.call(i,r)&&qn(n[r],e,t)}return n}/**
* @vue/runtime-core v3.5.47
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/function Is(n,e,t,i){try{return i?n(...i):n()}catch(r){ca(r,e,t)}}function Wn(n,e,t,i){if(qe(n)){const r=Is(n,e,t,i);return r&&pd(r)&&r.catch(s=>{ca(s,e,t,void 0,!0)}),r}if(ze(n)){const r=[];for(let s=0;s<n.length;s++)r.push(Wn(n[s],e,t,i));return r}}function ca(n,e,t,i=!0,r=!1){const s=e?e.vnode:null,{errorHandler:o,throwUnhandledErrorInProduction:a}=e&&e.appContext.config||pt;if(e){let l=e.parent;const c=e.proxy,u=`https://vuejs.org/error-reference/#runtime-${t}`;for(;l;){const f=l.ec;if(f&&!l.isUnmounted&&(!r||l.scope.active)){for(let h=0;h<f.length;h++)if(f[h](n,c,u)===!1)return}l=l.parent}if(o){Qn(),Is(o,null,10,[n,c,u]),ei();return}}Sm(n,t,s,i,a)}function Sm(n,e,t,i=!0,r=!1){if(r)throw n;console.error(n)}const Yt=[];let On=-1;const Yn=[];let Ri=null,Rr=0;const zd=Promise.resolve();let Fo=null;function ua(n){const e=Fo||zd;return n?e.then(this?n.bind(this):n):e}function ym(n){let e=On+1,t=Yt.length;for(;e<t;){const i=e+t>>>1,r=Yt[i],s=ws(r);s<n||s===n&&r.flags&2?e=i+1:t=i}return e}function Uc(n){if(!(n.flags&1)){const e=ws(n),t=Yt[Yt.length-1];!t||!(n.flags&2)&&e>=ws(t)?Yt.push(n):Yt.splice(ym(e),0,n),n.flags|=1,Hd()}}function Hd(){Fo||(Fo=zd.then(Wd))}function Em(n){if(!ze(n))Ri&&n.id===-1?Ri.splice(Rr+1,0,n):n.flags&1||(Yn.push(n),n.flags|=1);else for(let e=0;e<n.length;e++)Yn.push(n[e]);Hd()}function Vd(n,e,t,i=On+1){for(;i<Yt.length;i++){const r=Yt[i];if(r&&r.flags&2){if(n&&r.id!==n.uid||e!==void 0&&!(r.id>=e))continue;Yt.splice(i,1),i=n?i-1:On,r.flags&4&&(r.flags&=-2),r(),r.flags&4||(r.flags&=-2)}}}function Gd(n,e,t=0){if(Yn.length){let i=Yn,r=0;if(e){i=[];for(let o=0;o<Yn.length;o++){const a=Yn[o];(a.i!==void 0?!a.i||a.i.uid<t:e.has(a))?Yn[r++]=a:i.push(a)}}const s=[...new Set(i)].sort((o,a)=>ws(o)-ws(a));if(Yn.length=r,Ri){for(let o=0;o<s.length;o++)Ri.push(s[o]);return}for(Ri=s,Rr=0;Rr<Ri.length;Rr++){const o=Ri[Rr];o.flags&4&&(o.flags&=-2),o.flags&8||o(),o.flags&=-2}Ri=null,Rr=0}}let La=!1;function bm(n,e){if(La){n();return}const t=e===void 0?void 0:new Set(Yn);n(),La=!0;try{Vd(void 0,e),Gd(void 0,t,e)}finally{La=!1}}const ws=n=>n.id==null?n.flags&2?-1:1/0:n.id;function Wd(n){try{for(On=0;On<Yt.length;On++){const e=Yt[On];e&&!(e.flags&8)&&(e.flags&4&&(e.flags&=-2),Is(e,e.i,e.i?15:14),e.flags&4||(e.flags&=-2))}}finally{for(;On<Yt.length;On++){const e=Yt[On];e&&(e.flags&=-2)}On=-1,Yt.length=0,Gd(),Fo=null,(Yt.length||Yn.length)&&Wd()}}let En=null,Xd=null;function Oo(n){const e=En;return En=n,Xd=n&&n.type.__scopeId||null,e}function Tm(n,e=En,t){if(!e||n._n)return n;const i=(...r)=>{i._d&&Nu(-1);const s=Oo(e),o=or.length;let a;try{a=n(...r)}finally{for(let l=or.length;l>o;l--)ph();Oo(s),i._d&&Nu(1)}return a};return i._n=!0,i._c=!0,i._d=!0,i}function wm(n,e){if(En===null)return n;const t=ma(En),i=n.dirs||(n.dirs=[]);for(let r=0;r<e.length;r++){let[s,o,a,l=pt]=e[r];s&&(qe(s)&&(s={mounted:s,updated:s}),s.deep&&qn(o),i.push({dir:s,instance:t,value:o,oldValue:void 0,arg:a,modifiers:l}))}return n}function zi(n,e,t,i){let r=n;if(i==="beforeMount")n._mount=n;else if(i==="beforeUpdate"){const a=e&&e._mount;a&&(a._latest=n,n._mount=a)}else if(i==="mounted"){const a=n._latest;n._mount=n._latest=void 0,a&&(r=a,a._mount=void 0)}const s=r.dirs,o=e&&e.dirs;for(let a=0;a<s.length;a++){let l=s[a];o?l.oldValue=o[a].value:i==="mounted"&&l.oldValue!==void 0&&(l=Lt({},l,{oldValue:void 0}));let c=l.dir[i];c&&(Qn(),Wn(c,t,8,[n.el,l,r,e]),ei())}}function Am(n,e){if(Kt){let t=Kt.provides;const i=Kt.parent&&Kt.parent.provides;i===t&&(t=Kt.provides=Object.create(i)),t[n]=e}}function vs(n,e,t=!1){const i=vh();if(i||sr){let r=sr?sr._context.provides:i?i.parent==null||i.ce?i.vnode.appContext&&i.vnode.appContext.provides:i.parent.provides:void 0;if(r&&n in r)return r[n];if(arguments.length>1)return t&&qe(e)?e.call(i&&i.proxy):e}}function Rm(){return!!(vh()||sr)}const Cm=Symbol.for("v-scx"),Pm=()=>vs(Cm);function hn(n,e,t){return $d(n,e,t)}function $d(n,e,t=pt){const{immediate:i,deep:r,flush:s,once:o}=t,a=Lt({},t),l=e&&i||!e&&s!=="post";let c;if(Ps){if(s==="sync"){const _=Pm();c=_.__watcherHandles||(_.__watcherHandles=[])}else if(!l){const _=()=>{};return _.stop=Jn,_.resume=Jn,_.pause=Jn,_}}let u=Kt,f;if(u&&Tc()!==u.scope)if(u.scope.active){const _=u.scope.run(()=>new bc);_.run(()=>Ed(()=>Promise.resolve().then(()=>{u=null,f&&(f.i=null)}))),a.onStop=()=>_.stop()}else u=null;a.call=(_,g,p)=>Wn(_,u,g,p);let h=!1;s==="post"?a.scheduler=_=>{_.i=u,Gt(_,u&&u.suspense)}:s!=="sync"&&(h=!0,a.scheduler=(_,g)=>{g?_():Uc(_)}),a.augmentJob=_=>{f=_,e&&(_.flags|=4),h&&(_.flags|=2,u&&(_.id=u.uid,_.i=u))};const m=Mm(n,e,a);return Ps&&(c?c.push(m):l&&m()),m}function Lm(n,e,t){const i=this.proxy,r=vt(n)?n.includes(".")?qd(i,n):()=>i[n]:n.bind(i,i);let s;qe(e)?s=e:(s=e.handler,t=e);const o=Ns(this),a=$d(r,s.bind(i),t);return o(),a}function qd(n,e){const t=e.split(".");return()=>{let i=n;for(let r=0;r<t.length&&i;r++)i=i[t[r]];return i}}const wi=new WeakMap,Yd=Symbol("_vte"),fa=n=>n.__isTeleport,Ji=n=>n&&(n.disabled||n.disabled===""),Dm=n=>n&&(n.defer||n.defer===""),Eu=n=>typeof SVGElement!="undefined"&&n instanceof SVGElement,bu=n=>typeof MathMLElement=="function"&&n instanceof MathMLElement,xl=(n,e)=>{const t=n&&n.to;return vt(t)?e?e(t):null:t},Um={name:"Teleport",__isTeleport:!0,process(n,e,t,i,r,s,o,a,l,c){const{mc:u,pc:f,pbc:h,o:{insert:m,querySelector:_,createText:g,createComment:p,parentNode:d}}=c,y=Ji(e.props);let{dynamicChildren:S}=e;const E=(C,D,M)=>{C.shapeFlag&16&&u(C.children,D,M,r,s,o,a,l)},P=(C=e)=>{const D=Ji(C.props),M=C.target=xl(C.props,_),v=Ml(M,C,g,m);M&&(o!=="svg"&&Eu(M)?o="svg":o!=="mathml"&&bu(M)&&(o="mathml"),r&&r.isCE&&(r.ce._teleportTargets||(r.ce._teleportTargets=new Set)).add(M),D||(E(C,M,v),fs(C,!1)))},R=C=>{const D=()=>{if(wi.get(C)===D){if(wi.delete(C),Ji(C.props)){const M=d(C.el)||t;E(C,M,C.anchor),fs(C,!0)}P(C)}};wi.set(C,D),Gt(D,s)};if(n==null){const C=e.el=g(""),D=e.anchor=g("");if(m(C,t,i),m(D,t,i),Dm(e.props)||s&&s.pendingBranch){R(e);return}y&&(E(e,t,D),fs(e,!0)),P()}else{e.el=n.el;const C=e.anchor=n.anchor,D=wi.get(n);if(D){D.flags|=8,wi.delete(n),R(e);return}e.targetStart=n.targetStart;const M=e.target=n.target,v=e.targetAnchor=n.targetAnchor,A=Ji(n.props),N=A?t:M,O=A?C:v;if(o==="svg"||Eu(M)?o="svg":(o==="mathml"||bu(M))&&(o="mathml"),S?(h(n.dynamicChildren,S,N,r,s,o,a),Oc(n,e,!0)):l||f(n,e,N,O,r,s,o,a,!1),y)A?e.props&&n.props&&e.props.to!==n.props.to&&(e.props.to=n.props.to):qs(e,t,C,c,1);else if((e.props&&e.props.to)!==(n.props&&n.props.to)){const X=xl(e.props,_);X&&(e.target=X,qs(e,X,null,c,0))}else A&&qs(e,M,v,c,1);fs(e,y)}},remove(n,e,t,{um:i,o:{remove:r}},s){const{shapeFlag:o,children:a,anchor:l,targetStart:c,targetAnchor:u,target:f,props:h}=n,m=Ji(h),_=s||!m,g=wi.get(n);if(g&&(g.flags|=8,wi.delete(n)),f&&(r(c),r(u)),s&&r(l),!g&&(m||f)&&o&16)for(let p=0;p<a.length;p++){const d=a[p];i(d,e,t,_,!!d.dynamicChildren)}},move:qs,hydrate:Im};function qs(n,e,t,{o:{insert:i},m:r},s=2){s===0&&(n.targetStart&&i(n.targetStart,e,t),i(n.targetAnchor,e,t),t=n.targetAnchor);const{el:o,anchor:a,shapeFlag:l,children:c,props:u}=n,f=s===2;if(f&&i(o,e,t),!wi.has(n)&&(!f||Ji(u))&&l&16)for(let h=0;h<c.length;h++)r(c[h],e,t,2);f&&i(a,e,t)}function Im(n,e,t,i,r,s,{o:{nextSibling:o,parentNode:a,querySelector:l,insert:c,createText:u}},f){function h(p,d){let y=d;for(;y;){if(y&&y.nodeType===8){if(y.data==="teleport start anchor")e.targetStart=y;else if(y.data==="teleport anchor"){e.targetAnchor=y,p._lpa=e.targetAnchor&&o(e.targetAnchor);break}}y=o(y)}}function m(p,d){d.anchor=f(o(p),d,a(p),t,i,r,s)}const _=e.target=xl(e.props,l),g=Ji(e.props);if(_){const p=_._lpa||_.firstChild;if(e.shapeFlag&16)if(g)h(_,p),m(n,e),e.targetAnchor||Ml(_,e,u,c,a(n)===_?n:null);else{e.anchor=o(n),h(_,p);const d=!!e.targetAnchor;d||Ml(_,e,u,c),f(d?p&&o(p):null,e,_,t,i,r,s,e.targetAnchor)}fs(e,g)}else g&&e.shapeFlag&16&&(m(n,e),e.targetStart=n,e.targetAnchor=o(n));return e.anchor&&o(e.anchor)}const da=Um;function fs(n,e){const t=n.ctx;t&&t.ut&&(e?t.ut(n.el,n.anchor):t.ut(n.targetStart,n.targetAnchor))}function Ml(n,e,t,i,r=null){const s=e.targetStart=t(""),o=e.targetAnchor=t("");return s[Yd]=o,n&&(i(s,n,r),i(o,n,r)),o}const Da=Symbol("_leaveCb");function Nm(n){let e=n[0];if(n.length>1){for(const t of n)if(t.type!==Xn){e=t;break}}return e}function Kd(n){if(!Ic(n))return fa(n.type)&&n.children?Nm(n.children):n;if(n.component)return n.component.subTree;const{shapeFlag:e,children:t}=n;if(t){if(e&16)return t[0];if(e&32&&qe(t.default))return t.default()}}function xs(n,e){if(n.shapeFlag&6&&n.component){n.transition=e;const t=n.component.subTree;xs(fa(t.type)&&Kd(t)||t,e)}else if(n.shapeFlag&128){const t=n.suspense;if(t){const i=t.isHydrating?t.pendingBranch:t.activeBranch;i&&xs(i,e.clone(i))}else n.ssContent.transition=e.clone(n.ssContent),n.ssFallback.transition=e.clone(n.ssFallback)}else if(n.transition=e,n.type===ft&&ze(n.children)){const t=nh(n.children,!1);t&&xs(t,e)}}function Sl(n){if(n.component)return Sl(n.component.subTree);if(n.type===ft){const e=ze(n.children)&&nh(n.children,!1);return e?Sl(e):void 0}if(n.type!==Xn)return n}function It(n,e){return qe(n)?Lt({name:n.name},e,{setup:n}):n}function jd(n){n.ids=[n.ids[0]+n.ids[2]+++"-",0,0]}function Tu(n,e){let t;return!!((t=Object.getOwnPropertyDescriptor(n,e))&&!t.configurable)}const Bo=new WeakMap;function Ms(n,e,t,i,r=!1){if(ze(n)){n.forEach((g,p)=>Ms(g,e&&(ze(e)?e[p]:e),t,i,r));return}if(Ss(i)&&!r){i.shapeFlag&512&&i.type.__asyncResolved&&i.component.subTree.component&&Ms(n,e,t,i.component.subTree);return}const s=i.shapeFlag&4?ma(i.component):i.el,o=r?null:s,{i:a,r:l}=n,c=e&&e.r,u=a.refs===pt?a.refs={}:a.refs,f=a.setupState,h=tt(f),m=f===pt?hd:g=>Tu(u,g)?!1:it(h,g),_=(g,p)=>!(p&&Tu(u,p));if(c!=null&&c!==l){if(wu(e),vt(c))u[c]=null,m(c)&&(f[c]=null);else if(xt(c)){const g=e;_(c,g.k)&&(c.value=null),g.k&&(u[g.k]=null)}}if(qe(l))Is(l,a,12,[o,u]);else{const g=vt(l),p=xt(l);if(g||p){const d=()=>{if(n.f){const y=g?m(l)?f[l]:u[l]:_()||!n.k?l.value:u[n.k];if(r)ze(y)&&Ec(y,s);else if(ze(y))y.includes(s)||y.push(s);else if(g)u[l]=[s],m(l)&&(f[l]=u[l]);else{const S=[s];_(l,n.k)&&(l.value=S),n.k&&(u[n.k]=S)}}else g?(u[l]=o,m(l)&&(f[l]=o)):p&&(_(l,n.k)&&(l.value=o),n.k&&(u[n.k]=o))};if(o){const y=()=>{d(),Bo.delete(n)};y.id=-1,Bo.set(n,y),Gt(y,t)}else wu(n),d()}}}function wu(n){const e=Bo.get(n);e&&(e.flags|=8,Bo.delete(n))}ra().requestIdleCallback;ra().cancelIdleCallback;const Ss=n=>!!n.type.__asyncLoader,Ic=n=>n.type.__isKeepAlive;function Fm(n,e){Zd(n,"a",e)}function Om(n,e){Zd(n,"da",e)}function Zd(n,e,t=Kt){const i=n.__wdc||(n.__wdc=()=>{let r=t;for(;r;){if(r.isDeactivated)return;r=r.parent}return n()});if(As(e,i,t),t){let r=t.parent;for(;r&&r.parent;)Ic(r.parent.vnode)&&Bm(i,e,t,r),r=r.parent}}function Bm(n,e,t,i){const r=As(e,n,i,!0),s=As("um",()=>Ec(i[e],r),t);s.flags=16}function As(n,e,t=Kt,i=!1){if(t){const r=t[n]||(t[n]=[]),s=e.__weh||(e.__weh=(...o)=>{Qn();const a=Ns(t),l=Wn(e,t,n,o);return a(),ei(),l});return i?r.unshift(s):r.push(s),s}}const xi=n=>(e,t=Kt)=>{(!Ps||n==="sp")&&As(n,(...i)=>e(...i),t)},km=xi("bm"),Cn=xi("m"),zm=xi("bu"),Hm=xi("u"),Pn=xi("bum"),Vm=xi("um"),Gm=xi("sp"),Wm=xi("rtg"),Xm=xi("rtc");function $m(n,e=Kt){As("ec",n,e)}const qm=Symbol.for("v-ndc");function sn(n,e,t,i){let r;const s=t,o=ze(n);if(o||vt(n)){const a=o&&Vn(n);let l=!1,c=!1;a&&(l=!rn(n),c=Gn(n),n=oa(n)),r=new Array(n.length);for(let u=0,f=n.length;u<f;u++)r[u]=e(l?c?Fi(mn(n[u])):mn(n[u]):n[u],u,void 0,s)}else if(typeof n=="number")if(!Number.isInteger(n)||n<0)r=[];else{r=new Array(n);for(let a=0;a<n;a++)r[a]=e(a+1,a,void 0,s)}else if(ht(n))if(n[Symbol.iterator])r=Array.from(n,(a,l)=>e(a,l,void 0,s));else{const a=Object.keys(n);r=new Array(a.length);for(let l=0,c=a.length;l<c;l++){const u=a[l];r[l]=e(n[u],u,l,s)}}else r=[];return r}const yl=n=>n?xh(n)?ma(n):yl(n.parent):null,ys=Lt(Object.create(null),{$:n=>n,$el:n=>n.vnode.el,$data:n=>n.data,$props:n=>n.props,$attrs:n=>n.attrs,$slots:n=>n.slots,$refs:n=>n.refs,$parent:n=>yl(n.parent),$root:n=>yl(n.root),$host:n=>n.ce,$emit:n=>n.emit,$options:n=>Qd(n),$forceUpdate:n=>n.f||(n.f=()=>{Uc(n.update)}),$nextTick:n=>n.n||(n.n=ua.bind(n.proxy)),$watch:n=>Lm.bind(n)}),Ua=(n,e)=>n!==pt&&!n.__isScriptSetup&&it(n,e),Ym={get({_:n},e){if(e==="__v_skip")return!0;const{ctx:t,setupState:i,data:r,props:s,accessCache:o,type:a,appContext:l}=n;if(e[0]!=="$"){const h=o[e];if(h!==void 0)switch(h){case 1:return i[e];case 2:return r[e];case 4:return t[e];case 3:return s[e]}else{if(Ua(i,e))return o[e]=1,i[e];if(r!==pt&&it(r,e))return o[e]=2,r[e];if(it(s,e))return o[e]=3,s[e];if(t!==pt&&it(t,e))return o[e]=4,t[e];El&&(o[e]=0)}}const c=ys[e];let u,f;if(c)return e==="$attrs"&&Bt(n.attrs,"get",""),c(n);if((u=a.__cssModules)&&(u=u[e]))return u;if(t!==pt&&it(t,e))return o[e]=4,t[e];if(f=l.config.globalProperties,it(f,e))return f[e]},set({_:n},e,t){const{data:i,setupState:r,ctx:s}=n;return Ua(r,e)?(r[e]=t,!0):i!==pt&&it(i,e)?(i[e]=t,!0):it(n.props,e)||e[0]==="$"&&e.slice(1)in n?!1:(s[e]=t,!0)},has({_:{data:n,setupState:e,accessCache:t,ctx:i,appContext:r,props:s,type:o}},a){let l;return!!(t[a]||n!==pt&&a[0]!=="$"&&it(n,a)||Ua(e,a)||it(s,a)||it(i,a)||it(ys,a)||it(r.config.globalProperties,a)||(l=o.__cssModules)&&l[a])},defineProperty(n,e,t){return t.get!=null?n._.accessCache[e]=0:it(t,"value")&&this.set(n,e,t.value,null),Reflect.defineProperty(n,e,t)}};function Au(n){return ze(n)?n.reduce((e,t)=>(e[t]=null,e),{}):n}let El=!0;function Km(n){const e=Qd(n),t=n.proxy,i=n.ctx;El=!1,e.beforeCreate&&Ru(e.beforeCreate,n,"bc");const{data:r,computed:s,methods:o,watch:a,provide:l,inject:c,created:u,beforeMount:f,mounted:h,beforeUpdate:m,updated:_,activated:g,deactivated:p,beforeDestroy:d,beforeUnmount:y,destroyed:S,unmounted:E,render:P,renderTracked:R,renderTriggered:C,errorCaptured:D,serverPrefetch:M,expose:v,inheritAttrs:A,components:N,directives:O,filters:X}=e;if(c&&jm(c,i,null),o)for(const I in o){const B=o[I];qe(B)&&(i[I]=B.bind(t))}if(r){const I=r.call(t,t);ht(I)&&(n.data=aa(I))}if(El=!0,s)for(const I in s){const B=s[I],ce=qe(B)?B.bind(t,t):qe(B.get)?B.get.bind(t,t):Jn,ue=!qe(B)&&qe(B.set)?B.set.bind(t):Jn,he=ke({get:ce,set:ue});Object.defineProperty(i,I,{enumerable:!0,configurable:!0,get:()=>he.value,set:Le=>he.value=Le})}if(a)for(const I in a)Jd(a[I],i,t,I);if(l){const I=qe(l)?l.call(t):l;Reflect.ownKeys(I).forEach(B=>{Am(B,I[B])})}u&&Ru(u,n,"c");function W(I,B){ze(B)?B.forEach(ce=>I(ce.bind(t))):B&&I(B.bind(t))}if(W(km,f),W(Cn,h),W(zm,m),W(Hm,_),W(Fm,g),W(Om,p),W($m,D),W(Xm,R),W(Wm,C),W(Pn,y),W(Vm,E),W(Gm,M),ze(v))if(v.length){const I=n.exposed||(n.exposed={});v.forEach(B=>{Object.defineProperty(I,B,{get:()=>t[B],set:ce=>t[B]=ce,enumerable:!0})})}else n.exposed||(n.exposed={});P&&n.render===Jn&&(n.render=P),A!=null&&(n.inheritAttrs=A),N&&(n.components=N),O&&(n.directives=O),M&&jd(n)}function jm(n,e,t=Jn){ze(n)&&(n=bl(n));for(const i in n){const r=n[i];let s;ht(r)?"default"in r?s=vs(r.from||i,r.default,!0):s=vs(r.from||i):s=vs(r),xt(s)?Object.defineProperty(e,i,{enumerable:!0,configurable:!0,get:()=>s.value,set:o=>s.value=o}):e[i]=s}}function Ru(n,e,t){Wn(ze(n)?n.map(i=>i.bind(e.proxy)):n.bind(e.proxy),e,t)}function Jd(n,e,t,i){let r=i.includes(".")?qd(t,i):()=>t[i];if(vt(n)){const s=e[n];qe(s)&&hn(r,s)}else if(qe(n))hn(r,n.bind(t));else if(ht(n))if(ze(n))n.forEach(s=>Jd(s,e,t,i));else{const s=qe(n.handler)?n.handler.bind(t):e[n.handler];qe(s)&&hn(r,s,n)}}function Qd(n){const e=n.type,{mixins:t,extends:i}=e,{mixins:r,optionsCache:s,config:{optionMergeStrategies:o}}=n.appContext,a=s.get(e);let l;return a?l=a:!r.length&&!t&&!i?l=e:(l={},r.length&&r.forEach(c=>ko(l,c,o,!0)),ko(l,e,o)),ht(e)&&s.set(e,l),l}function ko(n,e,t,i=!1){const{mixins:r,extends:s}=e;s&&ko(n,s,t,!0),r&&r.forEach(o=>ko(n,o,t,!0));for(const o in e)if(!(i&&o==="expose")){const a=Zm[o]||t&&t[o];n[o]=a?a(n[o],e[o]):e[o]}return n}const Zm={data:Cu,props:Pu,emits:Pu,methods:ds,computed:ds,beforeCreate:$t,created:$t,beforeMount:$t,mounted:$t,beforeUpdate:$t,updated:$t,beforeDestroy:$t,beforeUnmount:$t,destroyed:$t,unmounted:$t,activated:$t,deactivated:$t,errorCaptured:$t,serverPrefetch:$t,components:ds,directives:ds,watch:Qm,provide:Cu,inject:Jm};function Cu(n,e){return e?n?function(){return Lt(qe(n)?n.call(this,this):n,qe(e)?e.call(this,this):e)}:e:n}function Jm(n,e){return ds(bl(n),bl(e))}function bl(n){if(ze(n)){const e={};for(let t=0;t<n.length;t++)e[n[t]]=n[t];return e}return n}function $t(n,e){return n?[...new Set([].concat(n,e))]:e}function ds(n,e){return n?Lt(Object.create(null),n,e):e}function Pu(n,e){return n?ze(n)&&ze(e)?[...new Set([...n,...e])]:Lt(Object.create(null),Au(n),Au(e!=null?e:{})):e}function Qm(n,e){if(!n)return e;if(!e)return n;const t=Lt(Object.create(null),n);for(const i in e)t[i]=$t(n[i],e[i]);return t}function eh(){return{app:null,config:{isNativeTag:hd,performance:!1,globalProperties:{},optionMergeStrategies:{},errorHandler:void 0,warnHandler:void 0,compilerOptions:{}},mixins:[],components:{},directives:{},provides:Object.create(null),optionsCache:new WeakMap,propsCache:new WeakMap,emitsCache:new WeakMap}}let eg=0;function tg(n,e){return function(i,r=null){qe(i)||(i=Lt({},i)),r!=null&&!ht(r)&&(r=null);const s=eh(),o=new WeakSet,a=[];let l=!1;const c=s.app={_uid:eg++,_component:i,_props:r,_container:null,_context:s,_instance:null,version:Dg,get config(){return s.config},set config(u){},use(u,...f){return o.has(u)||(u&&qe(u.install)?(o.add(u),u.install(c,...f)):qe(u)&&(o.add(u),u(c,...f))),c},mixin(u){return s.mixins.includes(u)||s.mixins.push(u),c},component(u,f){return f?(s.components[u]=f,c):s.components[u]},directive(u,f){return f?(s.directives[u]=f,c):s.directives[u]},mount(u,f,h){if(!l){const m=c._ceVNode||Et(i,r);return m.appContext=s,h===!0?h="svg":h===!1&&(h=void 0),n(m,u,h),l=!0,c._container=u,u.__vue_app__=c,ma(m.component)}},onUnmount(u){a.push(u)},unmount(){l&&(Wn(a,c._instance,16),n(null,c._container),delete c._container.__vue_app__)},provide(u,f){return s.provides[u]=f,c},runWithContext(u){const f=sr;sr=c;try{return u()}finally{sr=f}}};return c}}let sr=null;const ng=(n,e)=>e==="modelValue"||e==="model-value"?n.modelModifiers:n[`${e}Modifiers`]||n[`${zn(e)}Modifiers`]||n[`${ur(e)}Modifiers`];function ig(n,e,...t){if(n.isUnmounted)return;const i=n.vnode.props||pt;let r=t;const s=e.startsWith("update:"),o=s&&ng(i,e.slice(7));o&&(o.trim&&(r=t.map(u=>vt(u)?u.trim():u)),o.number&&(r=r.map(Op)));let a,l=i[a=Ta(e)]||i[a=Ta(zn(e))];!l&&s&&(l=i[a=Ta(ur(e))]),l&&Wn(l,n,6,r);const c=i[a+"Once"];if(c){if(!n.emitted)n.emitted={};else if(n.emitted[a])return;n.emitted[a]=!0,Wn(c,n,6,r)}}const rg=new WeakMap;function th(n,e,t=!1){const i=t?rg:e.emitsCache,r=i.get(n);if(r!==void 0)return r;const s=n.emits;let o={},a=!1;if(!qe(n)){const l=c=>{const u=th(c,e,!0);u&&(a=!0,Lt(o,u))};!t&&e.mixins.length&&e.mixins.forEach(l),n.extends&&l(n.extends),n.mixins&&n.mixins.forEach(l)}return!s&&!a?(ht(n)&&i.set(n,null),null):(ze(s)?s.forEach(l=>o[l]=null):Lt(o,s),ht(n)&&i.set(n,o),o)}function ha(n,e){return!n||!ea(e)?!1:(e=e.slice(2),e=e==="Once"?e:e.replace(/Once$/,""),it(n,e[0].toLowerCase()+e.slice(1))||it(n,ur(e))||it(n,e))}function Lu(n){const{type:e,vnode:t,proxy:i,withProxy:r,propsOptions:[s],slots:o,attrs:a,emit:l,render:c,renderCache:u,props:f,data:h,setupState:m,ctx:_,inheritAttrs:g}=n,p=Oo(n);let d,y;try{if(t.shapeFlag&4){const E=r||i,P=E;d=Kn(c.call(P,E,u,f,m,h,_)),y=a}else{const E=e;d=Kn(E.length>1?E(f,{attrs:a,slots:o,emit:l}):E(f,null)),y=e.props?a:sg(a)}}catch(E){or.length=0,ca(E,n,1),d=Et(Xn)}let S=d;if(y&&g!==!1){const E=Object.keys(y),{shapeFlag:P}=S;E.length&&P&7&&(s&&E.some(ta)&&(y=og(y,s)),S=Br(S,y,!1,!0))}if(t.dirs&&(S=Br(S,null,!1,!0),S.dirs=S.dirs?S.dirs.concat(t.dirs):t.dirs),t.transition){const E=fa(S.type)&&Kd(S)||S;xs(E,t.transition)}return d=S,Oo(p),d}function nh(n,e=!0){let t;for(let i=0;i<n.length;i++){const r=n[i];if(Bc(r)){if(r.type!==Xn||r.children==="v-if"){if(t)return;t=r}}else return}return t}const sg=n=>{let e;for(const t in n)(t==="class"||t==="style"||ea(t))&&((e||(e={}))[t]=n[t]);return e},og=(n,e)=>{const t={};for(const i in n)(!ta(i)||!(i.slice(9)in e))&&(t[i]=n[i]);return t};function ag(n,e,t){const{props:i,children:r,component:s}=n,{props:o,children:a,patchFlag:l}=e,c=s.emitsOptions;if(e.dirs||e.transition)return!0;if(t&&l>=0){if(l&1024)return!0;if(l&16)return i?Du(i,o,c):!!o;if(l&8){const u=e.dynamicProps;for(let f=0;f<u.length;f++){const h=u[f];if(ih(o,i,h)&&!ha(c,h))return!0}}}else return(r||a)&&(!a||!a.$stable)?!0:i===o?!1:i?o?Du(i,o,c):!0:!!o;return!1}function Du(n,e,t){const i=Object.keys(e);if(i.length!==Object.keys(n).length)return!0;for(let r=0;r<i.length;r++){const s=i[r];if(!it(n,s)||ih(e,n,s)&&!ha(t,s))return!0}return!1}function ih(n,e,t){const i=n[t],r=e[t];return t==="style"&&ht(i)&&ht(r)?!sa(i,r):i!==r}function lg({vnode:n,parent:e,suspense:t},i){for(;e;){const r=e.subTree;if(r.suspense&&r.suspense.activeBranch===n&&(r.suspense.vnode.el=r.el=i,n=r),r===n)(n=e.vnode).el=i,e=e.parent;else break}t&&t.activeBranch===n&&(t.vnode.el=i)}const rh={},sh=()=>Object.create(rh),oh=n=>Object.getPrototypeOf(n)===rh;function cg(n,e,t,i=!1){const r={},s=sh();n.propsDefaults=Object.create(null),ah(n,e,r,s);for(const o in n.propsOptions[0])o in r||(r[o]=void 0);t?n.props=i?r:um(r):n.type.props?n.props=r:n.props=s,n.attrs=s}function ug(n,e,t,i){const{props:r,attrs:s,vnode:{patchFlag:o}}=n,a=tt(r),[l]=n.propsOptions;let c=!1;if((i||o>0)&&!(o&16)){if(o&8){const u=n.vnode.dynamicProps;for(let f=0;f<u.length;f++){let h=u[f];if(ha(n.emitsOptions,h))continue;const m=e[h];if(l)if(it(s,h))m!==s[h]&&(s[h]=m,c=!0);else{const _=zn(h);r[_]=Tl(l,a,_,m,n,!1)}else m!==s[h]&&(s[h]=m,c=!0)}}}else{ah(n,e,r,s)&&(c=!0);let u;for(const f in a)(!e||!it(e,f)&&((u=ur(f))===f||!it(e,u)))&&(l?t&&(t[f]!==void 0||t[u]!==void 0)&&(r[f]=Tl(l,a,f,void 0,n,!0)):delete r[f]);if(s!==a)for(const f in s)(!e||!it(e,f))&&(delete s[f],c=!0)}c&&hi(n.attrs,"set","")}function ah(n,e,t,i){const[r,s]=n.propsOptions;let o=!1,a;if(e)for(let l in e){if(ms(l))continue;const c=e[l];let u;r&&it(r,u=zn(l))?!s||!s.includes(u)?t[u]=c:(a||(a={}))[u]=c:ha(n.emitsOptions,l)||(!(l in i)||c!==i[l])&&(i[l]=c,o=!0)}if(s){const l=tt(t),c=a||pt;for(let u=0;u<s.length;u++){const f=s[u];t[f]=Tl(r,l,f,c[f],n,!it(c,f))}}return o}function Tl(n,e,t,i,r,s){const o=n[t];if(o!=null){const a=it(o,"default");if(a&&i===void 0){const l=o.default;if(o.type!==Function&&!o.skipFactory&&qe(l)){const{propsDefaults:c}=r;if(t in c)i=c[t];else{const u=Ns(r);i=c[t]=l.call(null,e),u()}}else i=l;r.ce&&r.ce._setProp(t,i)}o[0]&&(s&&!a?i=!1:o[1]&&(i===""||i===ur(t))&&(i=!0))}return i}const fg=new WeakMap;function lh(n,e,t=!1){const i=t?fg:e.propsCache,r=i.get(n);if(r)return r;const s=n.props,o={},a=[];let l=!1;if(!qe(n)){const u=f=>{l=!0;const[h,m]=lh(f,e,!0);Lt(o,h),m&&a.push(...m)};!t&&e.mixins.length&&e.mixins.forEach(u),n.extends&&u(n.extends),n.mixins&&n.mixins.forEach(u)}if(!s&&!l)return ht(n)&&i.set(n,tr),tr;if(ze(s))for(let u=0;u<s.length;u++){const f=zn(s[u]);Uu(f)&&(o[f]=pt)}else if(s)for(const u in s){const f=zn(u);if(Uu(f)){const h=s[u],m=o[f]=ze(h)||qe(h)?{type:h}:Lt({},h),_=m.type;let g=!1,p=!0;if(ze(_))for(let d=0;d<_.length;++d){const y=_[d],S=qe(y)&&y.name;if(S==="Boolean"){g=!0;break}else S==="String"&&(p=!1)}else g=qe(_)&&_.name==="Boolean";m[0]=g,m[1]=p,(g||it(m,"default"))&&a.push(f)}}const c=[o,a];return ht(n)&&i.set(n,c),c}function Uu(n){return n[0]!=="$"&&!ms(n)}const Nc=n=>n==="_"||n==="_ctx"||n==="$stable",Fc=n=>ze(n)?n.map(Kn):[Kn(n)],dg=(n,e,t)=>{if(e._n)return e;const i=Tm((...r)=>Fc(e(...r)),t);return i._c=!1,i},ch=(n,e,t)=>{const i=n._ctx;for(const r in n){if(Nc(r))continue;const s=n[r];if(qe(s))e[r]=dg(r,s,i);else if(s!=null){const o=Fc(s);e[r]=()=>o}}},uh=(n,e)=>{const t=Fc(e);n.slots.default=()=>t},fh=(n,e,t)=>{for(const i in e)(t||!Nc(i))&&(n[i]=e[i])},hg=(n,e,t)=>{const i=n.slots=sh();if(n.vnode.shapeFlag&32){const r=e._;r?(fh(i,e,t),t&&vd(i,"_",r,!0)):ch(e,i)}else e&&uh(n,e)},pg=(n,e,t)=>{const{vnode:i,slots:r}=n;let s=!0,o=pt;if(i.shapeFlag&32){const a=e._;a?t&&a===1?s=!1:fh(r,e,t):(s=!e.$stable,ch(e,r)),o=e}else e&&(uh(n,e),o={default:1});if(s)for(const a in r)!Nc(a)&&o[a]==null&&delete r[a]},Gt=Mg;function mg(n){return gg(n)}function gg(n,e){const t=ra();t.__VUE__=!0;const{insert:i,remove:r,patchProp:s,createElement:o,createText:a,createComment:l,setText:c,setElementText:u,parentNode:f,nextSibling:h,setScopeId:m=Jn,insertStaticContent:_}=n,g=(L,F,G,w=null,oe=null,J=null,le=void 0,te=null,fe=!!F.dynamicChildren)=>{if(L===F)return;L&&!ns(L,F)&&(w=se(L),Le(L,oe,J,!0),L=null),F.patchFlag===-2&&(fe=!1,F.dynamicChildren=null),F.dynamicChildren&&L&&L.dynamicChildren&&L.dynamicChildren.hasOnce&&(F.dynamicChildren===tr&&(F.dynamicChildren=[]),F.dynamicChildren.hasOnce=!0);const{type:$,ref:T,shapeFlag:x}=F;switch($){case pa:p(L,F,G,w);break;case Xn:d(L,F,G,w);break;case bo:L==null&&y(F,G,w,le);break;case ft:N(L,F,G,w,oe,J,le,te,fe);break;default:x&1?P(L,F,G,w,oe,J,le,te,fe):x&6?O(L,F,G,w,oe,J,le,te,fe):(x&64||x&128)&&$.process(L,F,G,w,oe,J,le,te,fe,Ue)}T!=null&&oe?Ms(T,L&&L.ref,J,F||L,!F):T==null&&L&&L.ref!=null&&Ms(L.ref,null,J,L,!0)},p=(L,F,G,w)=>{if(L==null)i(F.el=a(F.children),G,w);else{const oe=F.el=L.el;F.children!==L.children&&c(oe,F.children)}},d=(L,F,G,w)=>{L==null?i(F.el=l(F.children||""),G,w):F.el=L.el},y=(L,F,G,w)=>{[L.el,L.anchor]=_(L.children,F,G,w,L.el,L.anchor)},S=({el:L,anchor:F},G,w)=>{let oe;for(;L&&L!==F;)oe=h(L),i(L,G,w),L=oe;i(F,G,w)},E=({el:L,anchor:F})=>{let G;for(;L&&L!==F;)G=h(L),r(L),L=G;r(F)},P=(L,F,G,w,oe,J,le,te,fe)=>{if(F.type==="svg"?le="svg":F.type==="math"&&(le="mathml"),L==null)R(F,G,w,oe,J,le,te,fe);else{const $=L.el&&L.el._isVueCE?L.el:null;try{$&&$._beginPatch(),M(L,F,oe,J,le,te,fe)}finally{$&&$._endPatch()}}},R=(L,F,G,w,oe,J,le,te)=>{let fe,$;const{props:T,shapeFlag:x,transition:k,dirs:q}=L;if(fe=L.el=o(L.type,J,T&&T.is,T),x&8?u(fe,L.children):x&16&&D(L.children,fe,null,w,oe,Ia(L,J),le,te),q&&zi(L,null,w,"created"),C(fe,L,L.scopeId,le,w),T){for(const Q in T)Q!=="value"&&!ms(Q)&&s(fe,Q,null,T[Q],J,w);"value"in T&&s(fe,"value",null,T.value,J),($=T.onVnodeBeforeMount)&&$n($,w,L)}q&&zi(L,null,w,"beforeMount");const ie=_g(oe,k);ie?k.beforeEnter(fe):k&&!k.persisted&&(fe[xg]=!0),i(fe,F,G),(($=T&&T.onVnodeMounted)||ie||q)&&Gt(()=>{try{$&&$n($,w,L),ie&&k.enter(fe),q&&zi(L,null,w,"mounted")}finally{}},oe)},C=(L,F,G,w,oe)=>{if(G&&m(L,G),w)for(let J=0;J<w.length;J++)m(L,w[J]);if(oe){let J=oe.subTree;if(F===J||hh(J.type)&&(J.ssContent===F||J.ssFallback===F)){const le=oe.vnode;C(L,le,le.scopeId,le.slotScopeIds,oe.parent)}}},D=(L,F,G,w,oe,J,le,te,fe=0)=>{for(let $=fe;$<L.length;$++){const T=L[$]=te?di(L[$]):Kn(L[$]);g(null,T,F,G,w,oe,J,le,te)}},M=(L,F,G,w,oe,J,le)=>{const te=F.el=L.el;let{patchFlag:fe,dynamicChildren:$,dirs:T}=F;fe|=L.patchFlag&16;const x=L.props||pt,k=F.props||pt;let q;if(G&&Hi(G,!1),(q=k.onVnodeBeforeUpdate)&&$n(q,G,F,L),T&&zi(F,L,G,"beforeUpdate"),G&&Hi(G,!0),$&&(!L.dynamicChildren||L.dynamicChildren.length!==$.length)&&(fe=0,le=!1,$=null),(x.innerHTML&&k.innerHTML==null||x.textContent&&k.textContent==null)&&u(te,""),$?v(L.dynamicChildren,$,te,G,w,Ia(F,oe),J):le||B(L,F,te,null,G,w,Ia(F,oe),J,!1),fe>0){if(fe&16)A(te,x,k,G,oe);else if(fe&2&&x.class!==k.class&&s(te,"class",null,k.class,oe),fe&4&&s(te,"style",x.style,k.style,oe),fe&8){const ie=F.dynamicProps;for(let Q=0;Q<ie.length;Q++){const ve=ie[Q],me=x[ve],xe=k[ve];(xe!==me||ve==="value")&&s(te,ve,me,xe,oe,G)}}fe&1&&L.children!==F.children&&u(te,F.children)}else!le&&$==null&&A(te,x,k,G,oe);((q=k.onVnodeUpdated)||T)&&Gt(()=>{q&&$n(q,G,F,L),T&&zi(F,L,G,"updated")},w)},v=(L,F,G,w,oe,J,le)=>{for(let te=0;te<F.length;te++){const fe=L[te],$=F[te],T=fe.el||Es(fe),x=T&&(fe.type===ft||!ns(fe,$)||fe.shapeFlag&198)?f(T):G;g(fe,$,x,null,w,oe,J,le,!0)}},A=(L,F,G,w,oe)=>{if(F!==G){if(F!==pt)for(const J in F)!ms(J)&&!(J in G)&&s(L,J,F[J],null,oe,w);for(const J in G){if(ms(J))continue;const le=G[J],te=F[J];le!==te&&J!=="value"&&s(L,J,te,le,oe,w)}"value"in G&&s(L,"value",F.value,G.value,oe)}},N=(L,F,G,w,oe,J,le,te,fe)=>{const $=F.el=L?L.el:a(""),T=F.anchor=L?L.anchor:a("");let{patchFlag:x,dynamicChildren:k,slotScopeIds:q}=F;q&&(te=te?te.concat(q):q),L==null?(i($,G,w),i(T,G,w),D(F.children||[],G,T,oe,J,le,te,fe)):x>0&&x&64&&k&&L.dynamicChildren&&L.dynamicChildren.length===k.length?(v(L.dynamicChildren,k,G,oe,J,le,te),(F.key!=null||oe&&F===oe.subTree)&&Oc(L,F,!0)):B(L,F,G,T,oe,J,le,te,fe)},O=(L,F,G,w,oe,J,le,te,fe)=>{F.slotScopeIds=te,L==null?F.shapeFlag&512?oe.ctx.activate(F,G,w,le,fe):X(F,G,w,oe,J,le,fe):ne(L,F,fe)},X=(L,F,G,w,oe,J,le)=>{const te=L.component=wg(L,w,oe);if(Ic(L)&&(te.ctx.renderer=Ue),Ag(te,!1,le),te.asyncDep){if(oe&&oe.registerDep(te,W,le,J),!L.el){const fe=te.subTree=Et(Xn);d(null,fe,F,G),L.placeholder=fe.el}}else W(te,L,F,G,oe,J,le)},ne=(L,F,G)=>{const w=F.component=L.component;if(ag(L,F,G))if(w.asyncDep&&!w.asyncResolved){F.el=L.el,F.placeholder=L.placeholder,I(w,F,G);return}else w.next=F,w.update();else F.el=L.el,F.placeholder=L.placeholder,w.vnode=F},W=(L,F,G,w,oe,J,le)=>{const te=()=>{if(L.isMounted){let{next:x,bu:k,u:q,parent:ie,vnode:Q}=L;{const pe=dh(L);if(pe){x&&(x.el=Q.el,I(L,x,le)),pe.asyncDep.then(()=>{const Ee=()=>{L.job.flags&8||(oe&&oe.pendingBranch?Gt(Ee,oe):$())};Ee.flags=48,Gt(Ee,oe)});return}}let ve=x,me;Hi(L,!1),x?(x.el=Q.el,I(L,x,le)):x=Q,k&&wa(k),(me=x.props&&x.props.onVnodeBeforeUpdate)&&$n(me,ie,x,Q),Hi(L,!0);const xe=Lu(L),Ve=L.subTree;L.subTree=xe,g(Ve,xe,f(Ve.el||Es(Ve)),se(Ve),L,oe,J),x.el=xe.el,ve===null&&lg(L,xe.el),q&&Gt(q,oe),(me=x.props&&x.props.onVnodeUpdated)&&Gt(()=>$n(me,ie,x,Q),oe)}else{let x;const{el:k,props:q}=F,{bm:ie,m:Q,parent:ve,root:me,type:xe}=L,Ve=Ss(F);Hi(L,!1),ie&&wa(ie),!Ve&&(x=q&&q.onVnodeBeforeMount)&&$n(x,ve,F),Hi(L,!0);{me.ce&&me.ce._hasShadowRoot()&&me.ce._injectChildStyle(xe,L.parent?L.parent.type:void 0);const pe=L.subTree=Lu(L);g(null,pe,G,w,L,oe,J),F.el=pe.el}if(Q&&Gt(Q,oe),!Ve&&(x=q&&q.onVnodeMounted)){const pe=F;Gt(()=>$n(x,ve,pe),oe)}(F.shapeFlag&256||ve&&Ss(ve.vnode)&&ve.vnode.shapeFlag&256)&&L.a&&Gt(L.a,oe),L.isMounted=!0,F=G=w=null}};L.scope.on();const fe=L.effect=new bd(te);L.scope.off();const $=L.update=fe.run.bind(fe),T=L.job=fe.runIfDirty.bind(fe);T.i=L,T.id=L.uid,fe.scheduler=()=>Uc(T),Hi(L,!0),$()},I=(L,F,G)=>{F.component=L;const w=L.vnode.props;L.vnode=F,L.next=null,ug(L,F.props,w,G),pg(L,F.children,G),Qn(),Vd(L),ei()},B=(L,F,G,w,oe,J,le,te,fe=!1)=>{const $=L&&L.children,T=L?L.shapeFlag:0,x=F.children,{patchFlag:k,shapeFlag:q}=F;if(k>0){if(k&128){ue($,x,G,w,oe,J,le,te,fe);return}else if(k&256){ce($,x,G,w,oe,J,le,te,fe);return}}q&8?(T&16&&ae($,oe,J),x!==$&&u(G,x)):T&16?q&16?ue($,x,G,w,oe,J,le,te,fe):ae($,oe,J,!0):(T&8&&u(G,""),q&16&&D(x,G,w,oe,J,le,te,fe))},ce=(L,F,G,w,oe,J,le,te,fe)=>{L=L||tr,F=F||tr;const $=L.length,T=F.length,x=Math.min($,T);let k;for(k=0;k<x;k++){const q=F[k]=fe?di(F[k]):Kn(F[k]);g(L[k],q,G,null,oe,J,le,te,fe)}$>T?ae(L,oe,J,!0,!1,x):D(F,G,w,oe,J,le,te,fe,x)},ue=(L,F,G,w,oe,J,le,te,fe)=>{let $=0;const T=F.length;let x=L.length-1,k=T-1;for(;$<=x&&$<=k;){const q=L[$],ie=F[$]=fe?di(F[$]):Kn(F[$]);if(ns(q,ie))g(q,ie,G,null,oe,J,le,te,fe);else break;$++}for(;$<=x&&$<=k;){const q=L[x],ie=F[k]=fe?di(F[k]):Kn(F[k]);if(ns(q,ie))g(q,ie,G,null,oe,J,le,te,fe);else break;x--,k--}if($>x){if($<=k){const q=k+1,ie=q<T?F[q].el:w;for(;$<=k;)g(null,F[$]=fe?di(F[$]):Kn(F[$]),G,ie,oe,J,le,te,fe),$++}}else if($>k)for(;$<=x;)Le(L[$],oe,J,!0),$++;else{const q=$,ie=$,Q=new Map;for($=ie;$<=k;$++){const Ie=F[$]=fe?di(F[$]):Kn(F[$]);Ie.key!=null&&Q.set(Ie.key,$)}let ve,me=0;const xe=k-ie+1;let Ve=!1,pe=0;const Ee=new Array(xe);for($=0;$<xe;$++)Ee[$]=0;for($=q;$<=x;$++){const Ie=L[$];if(me>=xe){Le(Ie,oe,J,!0);continue}let ye;if(Ie.key!=null)ye=Q.get(Ie.key);else for(ve=ie;ve<=k;ve++)if(Ee[ve-ie]===0&&ns(Ie,F[ve])){ye=ve;break}ye===void 0?Le(Ie,oe,J,!0):(Ee[ye-ie]=$+1,ye>=pe?pe=ye:Ve=!0,g(Ie,F[ye],G,null,oe,J,le,te,fe),me++)}const Ne=Ve?vg(Ee):tr;for(ve=Ne.length-1,$=xe-1;$>=0;$--){const Ie=ie+$,ye=F[Ie],Ze=F[Ie+1],$e=Ie+1<T?Ze.el||Es(Ze):w;Ee[$]===0?g(null,ye,G,$e,oe,J,le,te,fe):Ve&&(ve<0||$!==Ne[ve]?he(ye,G,$e,2):ve--)}}},he=(L,F,G,w,oe=null)=>{const{el:J,type:le,transition:te,children:fe,shapeFlag:$}=L;if($&6){he(L.component.subTree,F,G,w);return}if($&128){L.suspense.move(F,G,w);return}if($&64){le.move(L,F,G,Ue);return}if(le===ft){i(J,F,G);for(let x=0;x<fe.length;x++)he(fe[x],F,G,w);i(L.anchor,F,G);return}if(le===bo){S(L,F,G);return}if(w!==2&&$&1&&te)if(w===0)te.persisted&&!J[Da]?i(J,F,G):(te.beforeEnter(J),i(J,F,G),Gt(()=>te.enter(J),oe));else{const{leave:x,delayLeave:k,afterLeave:q}=te,ie=()=>{L.ctx.isUnmounted?r(J):i(J,F,G)},Q=()=>{const ve=J._isLeaving||!!J[Da];J._isLeaving&&J[Da](!0),te.persisted&&!ve?ie():x(J,()=>{ie(),q&&q()})};k?k(J,ie,Q):Q()}else i(J,F,G)},Le=(L,F,G,w=!1,oe=!1)=>{const{type:J,props:le,ref:te,children:fe,dynamicChildren:$,shapeFlag:T,patchFlag:x,dirs:k,cacheIndex:q,memo:ie}=L;if((x===-2||$&&$.hasOnce)&&(oe=!1),te!=null&&(Qn(),Ms(te,null,G,L,!0),ei()),q!=null&&(!L.ctx||L.ctx===F)&&(F.renderCache[q]=void 0),T&256&&F.ctx.deactivate(L))return;const Q=T&1&&k,ve=!Ss(L);let me;if(ve&&(me=le&&le.onVnodeBeforeUnmount)&&$n(me,F,L),T&6)K(L.component,G,w);else{if(T&128){L.suspense.unmount(G,w);return}Q&&zi(L,null,F,"beforeUnmount"),T&64?L.type.remove(L,F,G,Ue,w):$&&!$.hasOnce&&(J!==ft||x>0&&x&64)?ae($,F,G,!1,!0):(J===ft&&x&384||!oe&&T&16)&&ae(fe,F,G),w&&He(L)}const xe=ie!=null&&q==null;(ve&&(me=le&&le.onVnodeUnmounted)||Q||xe)&&Gt(()=>{me&&$n(me,F,L),Q&&zi(L,null,F,"unmounted"),xe&&(L.el=null)},G)},He=L=>{const{type:F,el:G,anchor:w,transition:oe}=L,J=F===ft;if(J&&!oe){ee(G,w);return}if(F===bo){E(L),oe&&!oe.persisted&&oe.afterLeave&&oe.afterLeave();return}const le=J?Sl(L):L,te=()=>{J?f(G)&&ee(G,w):r(G),oe&&!oe.persisted&&oe.afterLeave&&oe.afterLeave()};if(le&&le.shapeFlag&1&&oe&&!oe.persisted){const{leave:fe,delayLeave:$}=oe,T=le.el,x=()=>fe(T,te);$?$(T,te,x):x()}else te()},ee=(L,F)=>{let G;for(;L!==F;)G=h(L),r(L),L=G;r(F)},K=(L,F,G)=>{const{bum:w,scope:oe,job:J,subTree:le,um:te,m:fe,a:$}=L;Iu(fe),Iu($),w&&wa(w),oe.stop(),J?(J.flags|=8,Le(le,L,F,G)):le&&(le.transition=L.vnode.transition,Le(le,L,F,G)),te&&Gt(te,F);const T=()=>{L.isUnmounted=!0};T.flags=16,Gt(T,F)},ae=(L,F,G,w=!1,oe=!1,J=0)=>{for(let le=J;le<L.length;le++)Le(L[le],F,G,w,oe)},se=L=>{if(L.shapeFlag&6)return se(L.component.subTree);if(L.shapeFlag&128)return L.suspense.next();const F=h(L.anchor||L.el),G=F&&F[Yd];return G?h(G):F},_e=(L,F,G)=>{const w=L&&F._vnode?void 0:L&&L.component?L.component.uid:Tg();bm(()=>{L==null?F._vnode&&Le(F._vnode,null,null,!0):g(F._vnode||null,L,F,null,null,null,G),F._vnode=L},w)},Ue={p:g,um:Le,m:he,r:He,mt:X,mc:D,pc:B,pbc:v,n:se,o:n};return{render:_e,hydrate:void 0,createApp:tg(_e)}}function Ia({type:n,props:e},t){return t==="svg"&&n==="foreignObject"||t==="mathml"&&n==="annotation-xml"&&e&&e.encoding&&e.encoding.includes("html")?void 0:t}function Hi({effect:n,job:e},t){t?(n.flags|=32,e.flags|=4):(n.flags&=-33,e.flags&=-5)}function _g(n,e){return(!n||n&&!n.pendingBranch)&&e&&!e.persisted}function Oc(n,e,t=!1){const i=n.children,r=e.children;if(ze(i)&&ze(r))for(let s=0;s<i.length;s++){const o=i[s];let a=r[s];a.shapeFlag&1&&!a.dynamicChildren&&((a.patchFlag<=0||a.patchFlag===32)&&(a=r[s]=di(r[s]),a.el=o.el),!t&&a.patchFlag!==-2&&Oc(o,a)),a.type===pa&&(a.patchFlag===-1&&(a=r[s]=di(a)),a.el=o.el),a.type===Xn&&!a.el&&(a.el=o.el)}}function vg(n){const e=n.slice(),t=[0];let i,r,s,o,a;const l=n.length;for(i=0;i<l;i++){const c=n[i];if(c!==0){if(r=t[t.length-1],n[r]<c){e[i]=r,t.push(i);continue}for(s=0,o=t.length-1;s<o;)a=s+o>>1,n[t[a]]<c?s=a+1:o=a;c<n[t[s]]&&(s>0&&(e[i]=t[s-1]),t[s]=i)}}for(s=t.length,o=t[s-1];s-- >0;)t[s]=o,o=e[o];return t}function dh(n){const e=n.subTree.component;if(e)return e.asyncDep&&!e.asyncResolved?e:dh(e)}function Iu(n){if(n)for(let e=0;e<n.length;e++)n[e].flags|=8}function Es(n){if(n.placeholder)return n.placeholder;const e=n.component;if(e)return Es(e.subTree);const t=n.suspense;return t&&t.activeBranch?Es(t.activeBranch):null}const hh=n=>n.__isSuspense,xg=Symbol("_deferredEnter");function Mg(n,e){e&&e.pendingBranch?ze(n)?e.effects.push(...n):e.effects.push(n):Em(n)}const ft=Symbol.for("v-fgt"),pa=Symbol.for("v-txt"),Xn=Symbol.for("v-cmt"),bo=Symbol.for("v-stc"),or=[];let dn=null;function Me(n=!1){or.push(dn=n?null:[])}function ph(){or.pop(),dn=or[or.length-1]||null}let Rs=1;function Nu(n,e=!1){Rs+=n,n<0&&dn&&e&&(dn.hasOnce=!0)}function mh(n){return n.dynamicChildren=Rs>0?dn||tr:null,ph(),Rs>0&&dn&&dn.push(n),n}function Re(n,e,t,i,r,s){return mh(U(n,e,t,i,r,s,!0))}function kn(n,e,t,i,r){return mh(Et(n,e,t,i,r,!0))}function Bc(n){return n?n.__v_isVNode===!0:!1}function ns(n,e){return n.type===e.type&&n.key===e.key}const gh=({key:n})=>n!=null?n:null,To=({ref:n,ref_key:e,ref_for:t})=>(typeof n=="number"&&(n=""+n),n!=null?vt(n)||xt(n)||qe(n)?{i:En,r:n,k:e,f:!!t}:n:null);function U(n,e=null,t=null,i=0,r=null,s=n===ft?0:1,o=!1,a=!1){const l={__v_isVNode:!0,__v_skip:!0,type:n,props:e,key:e&&gh(e),ref:e&&To(e),scopeId:Xd,slotScopeIds:null,children:t,component:null,suspense:null,ssContent:null,ssFallback:null,dirs:null,transition:null,el:null,anchor:null,target:null,targetStart:null,targetAnchor:null,staticCount:0,shapeFlag:s,patchFlag:i,dynamicProps:r,dynamicChildren:null,appContext:null,ctx:En};return a?(Ho(l,t),s&128&&n.normalize(l)):t&&(l.shapeFlag|=vt(t)?8:16),Rs>0&&!o&&dn&&(l.patchFlag>0||s&6)&&l.patchFlag!==32&&dn.push(l),l}const Et=Sg;function Sg(n,e=null,t=null,i=0,r=null,s=!1){if((!n||n===qm)&&(n=Xn),Bc(n)){const a=Br(n,e,!0);return t&&Ho(a,t),Rs>0&&!s&&dn&&(a.shapeFlag&6?dn[dn.indexOf(n)]=a:dn.push(a)),a.patchFlag=-2,a}if(Lg(n)&&(n=n.__vccOpts),e){e=yg(e);let{class:a,style:l}=e;a&&!vt(a)&&(e.class=Je(a)),ht(l)&&(la(l)&&!ze(l)&&(l=Lt({},l)),e.style=ti(l))}const o=vt(n)?1:hh(n)?128:fa(n)?64:ht(n)?4:qe(n)?2:0;return U(n,e,t,i,r,o,s,!0)}function yg(n){return n?la(n)?Lt({},n):oh(n)?Lt({},n[Sh]||n):n:null}function Br(n,e,t=!1,i=!1){const{props:r,ref:s,patchFlag:o,children:a,transition:l}=n,c=e?Eg(r||{},e):r,u={__v_isVNode:!0,__v_skip:!0,type:n.type,props:c,key:c&&gh(c),ref:e&&e.ref?t&&s?ze(s)?s.concat(To(e)):[s,To(e)]:To(e):s,scopeId:n.scopeId,slotScopeIds:n.slotScopeIds,children:a,target:n.target,targetStart:n.targetStart,targetAnchor:n.targetAnchor,staticCount:n.staticCount,shapeFlag:n.shapeFlag,patchFlag:e&&n.type!==ft?o===-1?16:o|16:o,dynamicProps:n.dynamicProps,dynamicChildren:n.dynamicChildren,appContext:n.appContext,dirs:n.dirs,transition:l,component:n.component,suspense:n.suspense,ssContent:n.ssContent&&Br(n.ssContent),ssFallback:n.ssFallback&&Br(n.ssFallback),placeholder:n.placeholder,el:n.el,anchor:n.anchor,ctx:n.ctx,ce:n.ce,cacheIndex:n.cacheIndex};return l&&i&&xs(u,l.clone(u)),u}function Bn(n=" ",e=0){return Et(pa,null,n,e)}function zo(n,e){const t=Et(bo,null,n);return t.staticCount=e,t}function Zt(n="",e=!1){return e?(Me(),kn(Xn,null,n)):Et(Xn,null,n)}function Kn(n){return n==null||typeof n=="boolean"?Et(Xn):ze(n)?Et(ft,null,n.slice()):Bc(n)?di(n):Et(pa,null,String(n))}function di(n){return n.el===null&&n.patchFlag!==-1||n.memo?n:Br(n)}function Ho(n,e){let t=0;const{shapeFlag:i}=n;if(e==null)e=null;else if(ze(e))t=16;else if(typeof e=="object")if(i&65){const r=e.default;r&&(r._c&&(r._d=!1),Ho(n,r()),r._c&&(r._d=!0));return}else{t=32;const r=e._;!r&&!oh(e)?e._ctx=En:r===3&&En&&(En.slots._===1?e._=1:(e._=2,n.patchFlag|=1024))}else if(qe(e)){if(i&65){Ho(n,{default:e});return}e={default:e,_ctx:En},t=32}else e=String(e),i&64?(t=16,e=[Bn(e)]):t=8;n.children=e,n.shapeFlag|=t}function Eg(...n){const e={};for(let t=0;t<n.length;t++){const i=n[t];for(const r in i)if(r==="class")e.class!==i.class&&(e.class=Je([e.class,i.class]));else if(r==="style")e.style=ti([e.style,i.style]);else if(ea(r)){const s=e[r],o=i[r];o&&s!==o&&!(ze(s)&&s.includes(o))?e[r]=s?[].concat(s,o):o:o==null&&s==null&&!ta(r)&&(e[r]=o)}else r!==""&&(e[r]=i[r])}return e}function $n(n,e,t,i=null){Wn(n,e,7,[t,i])}const bg=eh();let _h=0;function Tg(){return _h}function wg(n,e,t){const i=n.type,r=(e?e.appContext:n.appContext)||bg,s={uid:_h++,vnode:n,type:i,parent:e,appContext:r,root:null,next:null,subTree:null,effect:null,update:null,job:null,scope:new bc(!0),render:null,proxy:null,exposed:null,exposeProxy:null,withProxy:null,provides:e?e.provides:Object.create(r.provides),ids:e?e.ids:["",0,0],accessCache:null,renderCache:[],components:null,directives:null,propsOptions:lh(i,r),emitsOptions:th(i,r),emit:null,emitted:null,propsDefaults:pt,inheritAttrs:i.inheritAttrs,ctx:pt,data:pt,props:pt,attrs:pt,slots:pt,refs:pt,setupState:pt,setupContext:null,suspense:t,suspenseId:t?t.pendingId:0,asyncDep:null,asyncResolved:!1,isMounted:!1,isUnmounted:!1,isDeactivated:!1,bc:null,c:null,bm:null,m:null,bu:null,u:null,um:null,bum:null,da:null,a:null,rtg:null,rtc:null,ec:null,sp:null};return s.ctx={_:s},s.root=e?e.root:s,s.emit=ig.bind(null,s),n.ce&&n.ce(s),s}let Kt=null;const vh=()=>Kt||En;let Vo,Cs;{const n=ra(),e=(t,i)=>{let r;return(r=n[t])||(r=n[t]=[]),r.push(i),s=>{r.length>1?r.forEach(o=>o(s)):r[0](s)}};Vo=e("__VUE_INSTANCE_SETTERS__",t=>Kt=t),Cs=e("__VUE_SSR_SETTERS__",t=>Ps=t)}const Ns=n=>{const e=Kt;return Vo(n),n.scope.on(),()=>{n.scope.off(),Vo(e)}},Fu=()=>{Kt&&Kt.scope.off(),Vo(null)};function xh(n){return n.vnode.shapeFlag&4}let Ps=!1;function Ag(n,e=!1,t=!1){e&&Cs(e);const{props:i,children:r}=n.vnode,s=xh(n);cg(n,i,s,e),hg(n,r,t||e);const o=s?Rg(n,e):void 0;return e&&Cs(!1),o}function Rg(n,e){const t=n.type;n.accessCache=Object.create(null),n.proxy=new Proxy(n.ctx,Ym);const{setup:i}=t;if(i){Qn();const r=n.setupContext=i.length>1?Pg(n):null,s=Ns(n),o=Is(i,n,0,[n.props,r]),a=pd(o);if(ei(),s(),(a||n.sp)&&!Ss(n)&&jd(n),a){if(o.then(Fu,Fu),e)return o.then(l=>{Cs(!0);try{Ou(n,l,e)}finally{Cs(!1)}}).catch(l=>{ca(l,n,0,void 0,!0),n.ssrRender=(c,u)=>u("<!---->")});n.asyncDep=o}else Ou(n,o)}else Mh(n)}function Ou(n,e,t){qe(e)?n.type.__ssrInlineRender?n.ssrRender=e:n.render=e:ht(e)&&(n.setupState=kd(e)),Mh(n)}function Mh(n,e,t){const i=n.type;n.render||(n.render=i.render||Jn);{const r=Ns(n);Qn();try{Km(n)}finally{ei(),r()}}}const Sh=Symbol(),Cg={get(n,e){return Bt(n,"get",""),e===Sh?n:n[e]}};function Pg(n){const e=t=>{n.exposed=t||{}};return{attrs:new Proxy(n.attrs,Cg),slots:n.slots,emit:n.emit,expose:e}}function ma(n){return n.exposed?n.exposeProxy||(n.exposeProxy=new Proxy(kd(Dc(n.exposed)),{get(e,t){if(t in e)return e[t];if(t in ys)return ys[t](n)},has(e,t){return t in e||t in ys}})):n.proxy}function Lg(n){return qe(n)&&"__vccOpts"in n}const ke=(n,e)=>vm(n,e,Ps),Dg="3.5.47";/**
* @vue/runtime-dom v3.5.47
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/let wl;const Bu=typeof window!="undefined"&&window.trustedTypes;if(Bu)try{wl=Bu.createPolicy("vue",{createHTML:n=>n})}catch{}const yh=wl?n=>wl.createHTML(n):n=>n,Ug="http://www.w3.org/2000/svg",Ig="http://www.w3.org/1998/Math/MathML",ui=typeof document!="undefined"?document:null,ku=ui&&ui.createElement("template"),Ng={insert:(n,e,t)=>{e.insertBefore(n,t||null)},remove:n=>{const e=n.parentNode;e&&e.removeChild(n)},createElement:(n,e,t,i)=>{const r=e==="svg"?ui.createElementNS(Ug,n):e==="mathml"?ui.createElementNS(Ig,n):t?ui.createElement(n,{is:t}):ui.createElement(n);return n==="select"&&i&&i.multiple!=null&&r.setAttribute("multiple",i.multiple),r},createText:n=>ui.createTextNode(n),createComment:n=>ui.createComment(n),setText:(n,e)=>{n.nodeValue=e},setElementText:(n,e)=>{n.textContent=e},parentNode:n=>n.parentNode,nextSibling:n=>n.nextSibling,querySelector:n=>ui.querySelector(n),setScopeId(n,e){n.setAttribute(e,"")},insertStaticContent(n,e,t,i,r,s){const o=t?t.previousSibling:e.lastChild;if(r&&(r===s||r.nextSibling))for(;e.insertBefore(r.cloneNode(!0),t),!(r===s||!(r=r.nextSibling)););else{ku.innerHTML=yh(i==="svg"?`<svg>${n}</svg>`:i==="mathml"?`<math>${n}</math>`:n);const a=ku.content;if(i==="svg"||i==="mathml"){const l=a.firstChild;for(;l.firstChild;)a.appendChild(l.firstChild);a.removeChild(l)}e.insertBefore(a,t)}return[o?o.nextSibling:e.firstChild,t?t.previousSibling:e.lastChild]}},Fg=Symbol("_vtc");function Og(n,e,t){const i=n[Fg];i&&(e=(e?[e,...i]:[...i]).join(" ")),e==null?n.removeAttribute("class"):t?n.setAttribute("class",e):n.className=e}const Go=Symbol("_vod"),Eh=Symbol("_vsh"),Bg={name:"show",beforeMount(n,{value:e},{transition:t}){n[Go]=n.style.display==="none"?"":n.style.display,t&&e?t.beforeEnter(n):is(n,e)},mounted(n,{value:e},{transition:t}){t&&e&&t.enter(n)},updated(n,{value:e,oldValue:t},{transition:i}){!e!=!t&&(i?e?(i.beforeEnter(n),is(n,!0),i.enter(n)):i.leave(n,()=>{is(n,!1)}):is(n,e))},beforeUnmount(n,{value:e}){is(n,e)}};function is(n,e){n.style.display=e?n[Go]:"none",n[Eh]=!e}const kg=Symbol(""),zg=/(?:^|;)\s*display\s*:/;function Hg(n,e,t){const i=n.style,r=vt(t);let s=!1;if(t&&!r){if(e)if(vt(e))for(const o of e.split(";")){const a=o.slice(0,o.indexOf(":")).trim();t[a]==null&&hs(i,a,"")}else for(const o in e)t[o]==null&&hs(i,o,"");for(const o in t){o==="display"&&(s=!0);const a=t[o];a!=null?Gg(n,o,!vt(e)&&e?e[o]:void 0,a)||hs(i,o,a):hs(i,o,"")}}else if(r){if(e!==t){const o=i[kg];o&&(t+=";"+o),i.cssText=t,s=zg.test(t)}}else e&&n.removeAttribute("style");Go in n&&((!r||e!==t)&&(n[Go]=s?i.display:""),n[Eh]&&(i.display="none"))}const Ys=/\s*!important$/;function hs(n,e,t){if(ze(t))t.forEach(i=>hs(n,e,i));else if(t==null&&(t=""),e.startsWith("--"))Ys.test(t)?n.setProperty(e,t.replace(Ys,""),"important"):n.setProperty(e,t);else{const i=Vg(n,e);Ys.test(t)?n.setProperty(ur(i),t.replace(Ys,""),"important"):n[i]=t}}const zu=["Webkit","Moz","ms"],Na={};function Vg(n,e){const t=Na[e];if(t)return t;let i=zn(e);if(i!=="filter"&&i in n)return Na[e]=i;i=_d(i);for(let r=0;r<zu.length;r++){const s=zu[r]+i;if(s in n)return Na[e]=s}return e}function Gg(n,e,t,i){return n.tagName==="TEXTAREA"&&(e==="width"||e==="height")&&vt(i)&&t===i}const Hu="http://www.w3.org/1999/xlink";function Vu(n,e,t,i,r,s=Gp(e)){i&&e.startsWith("xlink:")?t==null?n.removeAttributeNS(Hu,e.slice(6,e.length)):n.setAttributeNS(Hu,e,t):t==null||s&&!xd(t)?n.removeAttribute(e):n.setAttribute(e,s?"":wn(t)?String(t):t)}function Gu(n,e,t,i,r){if(e==="innerHTML"||e==="textContent"){t!=null&&(n[e]=e==="innerHTML"?yh(t):t);return}const s=n.tagName;if(e==="value"&&s!=="PROGRESS"&&!s.includes("-")){const a=s==="OPTION"?n.getAttribute("value")||"":n.value,l=t==null?n.type==="checkbox"?"on":"":String(t);(a!==l||!("_value"in n))&&(n.value=l),t==null&&n.removeAttribute(e),n._value=t;return}let o=!1;if(t===""||t==null){const a=typeof n[e];a==="boolean"?t=xd(t):t==null&&a==="string"?(t="",o=!0):a==="number"&&(t=0,o=!0)}try{n[e]=t}catch{}o&&n.removeAttribute(r||e)}function Wg(n,e,t,i){n.addEventListener(e,t,i)}function Xg(n,e,t,i){n.removeEventListener(e,t,i)}const Wu=Symbol("_vei");function $g(n,e,t,i,r=null){const s=n[Wu]||(n[Wu]={}),o=s[e];if(i&&o)o.value=i;else{const[a,l]=Kg(e);if(i){const c=s[e]=Jg(i,r);Wg(n,a,c,l)}else o&&(Xg(n,a,o,l),s[e]=void 0)}}const qg=/(Once|Passive|Capture)$/,Yg=/^on:?(?:Once|Passive|Capture)$/;function Kg(n){let e,t;for(;(t=n.match(qg))&&!Yg.test(n);)e||(e={}),n=n.slice(0,n.length-t[1].length),e[t[1].toLowerCase()]=!0;return[n[2]===":"?n.slice(3):ur(n.slice(2)),e]}let Fa=0;const jg=Promise.resolve(),Zg=()=>Fa||(jg.then(()=>Fa=0),Fa=Date.now());function Jg(n,e){const t=i=>{if(!i._vts)i._vts=Date.now();else if(i._vts<=t.attached)return;const r=t.value;if(ze(r)){const s=i.stopImmediatePropagation;i.stopImmediatePropagation=()=>{s.call(i),i._stopped=!0};const o=r.slice(),a=[i];for(let l=0;l<o.length&&!i._stopped;l++){const c=o[l];c&&Wn(c,e,5,a)}}else Wn(r,e,5,[i])};return t.value=n,t.attached=Zg(),t}const Xu=n=>n.charCodeAt(0)===111&&n.charCodeAt(1)===110&&n.charCodeAt(2)>96&&n.charCodeAt(2)<123,Qg=(n,e,t,i,r,s)=>{const o=r==="svg";e==="class"?Og(n,i,o):e==="style"?Hg(n,t,i):ea(e)?ta(e)||$g(n,e,t,i,s):(e[0]==="."?(e=e.slice(1),!0):e[0]==="^"?(e=e.slice(1),!1):e_(n,e,i,o))?(Gu(n,e,i),!n.tagName.includes("-")&&(e==="value"||e==="checked"||e==="selected")&&Vu(n,e,i,o,s,e!=="value")):n._isVueCE&&(t_(n,e)||n._def.__asyncLoader&&(/[A-Z]/.test(e)||!vt(i)))?Gu(n,zn(e),i,s,e):(e==="true-value"?n._trueValue=i:e==="false-value"&&(n._falseValue=i),Vu(n,e,i,o))};function e_(n,e,t,i){if(i)return!!(e==="innerHTML"||e==="textContent"||e in n&&Xu(e)&&qe(t));if(e==="spellcheck"||e==="draggable"||e==="translate"||e==="autocorrect"||e==="sandbox"&&n.tagName==="IFRAME"||e==="form"||e==="list"&&n.tagName==="INPUT"||e==="type"&&n.tagName==="TEXTAREA")return!1;if(e==="width"||e==="height"){const r=n.tagName;if(r==="IMG"||r==="VIDEO"||r==="CANVAS"||r==="SOURCE")return!1}return Xu(e)&&vt(t)?!1:e in n}function t_(n,e){const t=n._def.props;if(!t)return!1;const i=zn(e);return Array.isArray(t)?t.some(r=>zn(r)===i):Object.keys(t).some(r=>zn(r)===i)}const n_=["ctrl","shift","alt","meta"],i_={stop:n=>n.stopPropagation(),prevent:n=>n.preventDefault(),self:n=>n.target!==n.currentTarget,ctrl:n=>!n.ctrlKey,shift:n=>!n.shiftKey,alt:n=>!n.altKey,meta:n=>!n.metaKey,left:n=>"button"in n&&n.button!==0,middle:n=>"button"in n&&n.button!==1,right:n=>"button"in n&&n.button!==2,exact:(n,e)=>n_.some(t=>n[`${t}Key`]&&!e.includes(t))},r_=(n,e)=>{if(!n)return n;const t=n._withMods||(n._withMods={}),i=e.join(".");return t[i]||(t[i]=((r,...s)=>{for(let o=0;o<e.length;o++){const a=i_[e[o]];if(a&&a(r,e))return}return n(r,...s)}))},s_=Lt({patchProp:Qg},Ng);let $u;function o_(){return $u||($u=mg(s_))}const a_=((...n)=>{const e=o_().createApp(...n),{mount:t}=e;return e.mount=i=>{const r=c_(i);if(!r)return;const s=e._component;!qe(s)&&!s.render&&!s.template&&(s.template=r.innerHTML),r.nodeType===1&&(r.textContent="");const o=t(r,!1,l_(r));return r instanceof Element&&(r.removeAttribute("v-cloak"),r.setAttribute("data-v-app","")),o},e});function l_(n){if(n instanceof SVGElement)return"svg";if(typeof MathMLElement=="function"&&n instanceof MathMLElement)return"mathml"}function c_(n){return vt(n)?document.querySelector(n):n}/*!
 * pinia v2.3.1
 * (c) 2025 Eduardo San Martin Morote
 * @license MIT
 */let bh;const ga=n=>bh=n,Th=Symbol();function Al(n){return n&&typeof n=="object"&&Object.prototype.toString.call(n)==="[object Object]"&&typeof n.toJSON!="function"}var bs;(function(n){n.direct="direct",n.patchObject="patch object",n.patchFunction="patch function"})(bs||(bs={}));function u_(){const n=yd(!0),e=n.run(()=>Xe({}));let t=[],i=[];const r=Dc({install(s){ga(r),r._a=s,s.provide(Th,r),s.config.globalProperties.$pinia=r,i.forEach(o=>t.push(o)),i=[]},use(s){return this._a?t.push(s):i.push(s),this},_p:t,_a:null,_e:n,_s:new Map,state:e});return r}const wh=()=>{};function qu(n,e,t,i=wh){n.push(e);const r=()=>{const s=n.indexOf(e);s>-1&&(n.splice(s,1),i())};return!t&&Tc()&&Ed(r),r}function hr(n,...e){n.slice().forEach(t=>{t(...e)})}const f_=n=>n(),Yu=Symbol(),Oa=Symbol();function Rl(n,e){n instanceof Map&&e instanceof Map?e.forEach((t,i)=>n.set(i,t)):n instanceof Set&&e instanceof Set&&e.forEach(n.add,n);for(const t in e){if(!e.hasOwnProperty(t))continue;const i=e[t],r=n[t];Al(r)&&Al(i)&&n.hasOwnProperty(t)&&!xt(i)&&!Vn(i)?n[t]=Rl(r,i):n[t]=i}return n}const d_=Symbol();function h_(n){return!Al(n)||!n.hasOwnProperty(d_)}const{assign:Ai}=Object;function p_(n){return!!(xt(n)&&n.effect)}function m_(n,e,t,i){const{state:r,actions:s,getters:o}=e,a=t.state.value[n];let l;function c(){a||(t.state.value[n]=r?r():{});const u=pm(t.state.value[n]);return Ai(u,s,Object.keys(o||{}).reduce((f,h)=>(f[h]=Dc(ke(()=>{ga(t);const m=t._s.get(n);return o[h].call(m,m)})),f),{}))}return l=Ah(n,c,e,t,i,!0),l}function Ah(n,e,t={},i,r,s){let o;const a=Ai({actions:{}},t),l={deep:!0};let c,u,f=[],h=[],m;const _=i.state.value[n];!s&&!_&&(i.state.value[n]={});let g;function p(D){let M;c=u=!1,typeof D=="function"?(D(i.state.value[n]),M={type:bs.patchFunction,storeId:n,events:m}):(Rl(i.state.value[n],D),M={type:bs.patchObject,payload:D,storeId:n,events:m});const v=g=Symbol();ua().then(()=>{g===v&&(c=!0)}),u=!0,hr(f,M,i.state.value[n])}const d=s?function(){const{state:M}=t,v=M?M():{};this.$patch(A=>{Ai(A,v)})}:wh;function y(){o.stop(),f=[],h=[],i._s.delete(n)}const S=(D,M="")=>{if(Yu in D)return D[Oa]=M,D;const v=function(){ga(i);const A=Array.from(arguments),N=[],O=[];function X(I){N.push(I)}function ne(I){O.push(I)}hr(h,{args:A,name:v[Oa],store:P,after:X,onError:ne});let W;try{W=D.apply(this&&this.$id===n?this:P,A)}catch(I){throw hr(O,I),I}return W instanceof Promise?W.then(I=>(hr(N,I),I)).catch(I=>(hr(O,I),Promise.reject(I))):(hr(N,W),W)};return v[Yu]=!0,v[Oa]=M,v},E={_p:i,$id:n,$onAction:qu.bind(null,h),$patch:p,$reset:d,$subscribe(D,M={}){const v=qu(f,D,M.detached,()=>A()),A=o.run(()=>hn(()=>i.state.value[n],N=>{(M.flush==="sync"?u:c)&&D({storeId:n,type:bs.direct,events:m},N)},Ai({},l,M)));return v},$dispose:y},P=aa(E);i._s.set(n,P);const C=(i._a&&i._a.runWithContext||f_)(()=>i._e.run(()=>(o=yd()).run(()=>e({action:S}))));for(const D in C){const M=C[D];if(xt(M)&&!p_(M)||Vn(M))s||(_&&h_(M)&&(xt(M)?M.value=_[D]:Rl(M,_[D])),i.state.value[n][D]=M);else if(typeof M=="function"){const v=S(M,D);C[D]=v,a.actions[D]=M}}return Ai(P,C),Ai(tt(P),C),Object.defineProperty(P,"$state",{get:()=>i.state.value[n],set:D=>{p(M=>{Ai(M,D)})}}),i._p.forEach(D=>{Ai(P,o.run(()=>D({store:P,app:i._a,pinia:i,options:a})))}),_&&s&&t.hydrate&&t.hydrate(P.$state,_),c=!0,u=!0,P}/*! #__NO_SIDE_EFFECTS__ */function g_(n,e,t){let i,r;const s=typeof e=="function";i=n,r=s?t:e;function o(a,l){const c=Rm();return a=a||(c?vs(Th,null):null),a&&ga(a),a=bh,a._s.has(i)||(s?Ah(i,e,r,a):m_(i,r,a)),a._s.get(i)}return o.$id=i,o}const At={dust:{start:3,perTurn:2,max:8},hand:{max:5},score:{sameHueMultiplier:2,displayScale:2,floor:0},seal:{turns:2},particles:{burstPerPlace:28,maxAlive:240,lifetimeMs:780},shaders:{flowSpeed:.7},tween:{flipMs:420,placeMs:320},ai:{lookaheadSamples:8,simTopK:5,simNoise:.35,taskWeight:3}};function __(n){const e=[];for(let t=0;t<n;t+=1){const i=[];for(let r=0;r<n;r+=1)i.push({star:null,sealedUntilPlayerTurn:0});e.push(i)}return e}function Rh(n,e,t){return e>=0&&t>=0&&e<n.size&&t<n.size}function An(n,e,t){var r;if(!Rh(n,e,t))return null;const i=n.board[e];return i&&(r=i[t])!=null?r:null}function v_(n,e,t){const i=An(n,e,t);return i!==null&&n.turn<i.sealedUntilPlayerTurn}function Cl(n,e,t){const i=An(n,e,t);return i!==null&&i.star===null&&!v_(n,e,t)}function Tt(n,e,t){const i=An(n,e,t);return i===null?null:i.star}function x_(n,e,t){return[{row:e-1,col:t},{row:e,col:t+1},{row:e+1,col:t},{row:e,col:t-1}].filter(r=>Rh(n,r.row,r.col))}function Ch(n){const e=[];for(let t=0;t<n.size;t+=1)for(let i=0;i<n.size;i+=1)e.push({row:t,col:i});return e}function Ph(n,e){const t=An(n,e.row,e.col);t!==null&&(t.star=e)}function M_(n,e,t){const i=An(n,e,t);if(i===null||i.star===null)return null;const r=i.star;return i.star=null,r}function S_(n,e,t){const i=An(n,e,t);i!==null&&(i.sealedUntilPlayerTurn=n.turn+At.seal.turns)}const y_=[{kind:"star",id:"s-dawn-a",name:"曦光·启明",hue:"dawn",lum:2,ports:{up:!0,right:!0,down:!0,left:!1},desc:"三向接口，适合做主轴。"},{kind:"star",id:"s-dawn-b",name:"曦光·折辉",hue:"dawn",lum:1,ports:{up:!1,right:!0,down:!0,left:!1},desc:"低费连接点。"},{kind:"star",id:"s-dawn-c",name:"曦光·穹顶",hue:"dawn",lum:3,ports:{up:!0,right:!1,down:!0,left:!0},desc:"高光度三向枢纽。"},{kind:"star",id:"s-dawn-d",name:"曦光·侧向",hue:"dawn",lum:2,ports:{up:!0,right:!1,down:!1,left:!0},desc:"沿横向延展。"},{kind:"star",id:"s-dawn-e",name:"曦光·双生",hue:"dawn",lum:1,ports:{up:!1,right:!0,down:!1,left:!0},desc:"便宜的横向桥。"},{kind:"star",id:"s-tide-a",name:"潮汐·回流",hue:"tide",lum:2,ports:{up:!1,right:!0,down:!0,left:!0},desc:"三向接口，适合做环。"},{kind:"star",id:"s-tide-b",name:"潮汐·涌动",hue:"tide",lum:1,ports:{up:!0,right:!1,down:!0,left:!1},desc:"纵向连接。"},{kind:"star",id:"s-tide-c",name:"潮汐·深蓝",hue:"tide",lum:3,ports:{up:!1,right:!0,down:!0,left:!0},desc:"高光度三向星。"},{kind:"star",id:"s-tide-d",name:"潮汐·斜坡",hue:"tide",lum:2,ports:{up:!0,right:!0,down:!1,left:!1},desc:"向右上延伸。"},{kind:"star",id:"s-tide-e",name:"潮汐·余波",hue:"tide",lum:1,ports:{up:!1,right:!1,down:!0,left:!0},desc:"低费角落星。"},{kind:"star",id:"s-shade-a",name:"幽影·斜切",hue:"shade",lum:3,ports:{up:!0,right:!0,down:!1,left:!1},desc:"高光度拐角。"},{kind:"star",id:"s-shade-b",name:"幽影·夜幕",hue:"shade",lum:2,ports:{up:!0,right:!1,down:!0,left:!0},desc:"三向接口。"},{kind:"star",id:"s-shade-c",name:"幽影·回响",hue:"shade",lum:1,ports:{up:!1,right:!0,down:!1,left:!0},desc:"横向串联。"},{kind:"star",id:"s-shade-void",name:"幽影·孤星",hue:"shade",lum:1,ports:{up:!1,right:!1,down:!1,left:!1},desc:"四面闭合，仅用于占位与任务凑数。"}],E_=[{kind:"spell",id:"sp-refract-a",name:"折射",spell:"refract",cost:2,desc:"将一枚己方星的色相改为另一种。"},{kind:"spell",id:"sp-pull-a",name:"牵引",spell:"pull",cost:2,desc:"将一枚己方星滑到相邻空格，立即结算收益。"},{kind:"spell",id:"sp-flare-a",name:"辉耀",spell:"flare",cost:3,desc:"己方星光度 +1（上限 3）。"},{kind:"spell",id:"sp-seal-a",name:"封锁",spell:"seal",cost:3,desc:"封锁空格 2 个玩家回合，双方均不可用。"},{kind:"spell",id:"sp-bridge-a",name:"星桥",spell:"bridge",cost:4,desc:"开启己方星的一条闭合接口。"},{kind:"spell",id:"sp-refract-b",name:"折射·回流",spell:"refract",cost:2,desc:"将一枚己方星的色相改为另一种（第二张）。"}],Lh=[...y_,...E_],b_=new Map(Lh.map(n=>[n.id,n]));function on(n){var e;return(e=b_.get(n))!=null?e:null}const Ur=["up","right","down","left"],Yr={up:{row:-1,col:0},right:{row:0,col:1},down:{row:1,col:0},left:{row:0,col:-1}},T_={up:"down",right:"left",down:"up",left:"right"};function Dh(n,e,t){return n.faction===e.faction&&n.ports[t]&&e.ports[T_[t]]}function Ki(n,e,t,i){const r=Yr[i],s=Tt(n,e+r.row,t+r.col),o=Tt(n,e,t);return s===null||o===null?null:Dh(o,s,i)?s:null}function kc(n,e,t){const i=Tt(n,e,t);if(i===null)return[];const r=i.faction,s=new Set,o=[],a=[{row:e,col:t}];for(;a.length>0;){const l=a.shift(),c=Tt(n,l.row,l.col);if(!(c===null||c.faction!==r||s.has(c.uid))){s.add(c.uid),o.push(c);for(const u of Ur){const f=Yr[u],h=l.row+f.row,m=l.col+f.col,_=Tt(n,h,m);_===null||_.faction!==r||s.has(_.uid)||Dh(c,_,u)&&a.push({row:h,col:m})}}}return o}function Ci(n,e){const t=new Set,i=[];for(let r=0;r<n.size;r+=1)for(let s=0;s<n.size;s+=1){const o=Tt(n,r,s);if(o===null||o.faction!==e||t.has(o.uid))continue;const a=kc(n,r,s);a.forEach(l=>t.add(l.uid)),i.push(a)}return i}function w_(n){const e=n.length;if(e===0)return 0;let t=0;for(const s of n)t+=s.lum;const i=n[0],r=e>1&&n.every(s=>s.hue===i.hue);return t*(e+1)*(r?At.score.sameHueMultiplier:1)}function A_(n){return n.map(e=>e.uid).sort().join("|")}function R_(n,e){const t=new Map;for(const i of e){const r=`${i.row},${i.col}`;t.set(r,i);for(const s of x_(n,i.row,i.col))t.set(`${s.row},${s.col}`,s)}return Array.from(t.values())}function Pl(n){let e=n.seed+n.rngCursor>>>0|0;e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,n.rngCursor=n.rngCursor+1>>>0,((t^t>>>14)>>>0)/4294967296}function zc(n,e,t){return t<e?e:e+Math.floor(Pl(n)*(t-e+1))}function Hc(n,e){const t=n.slice();for(let i=t.length-1;i>0;i-=1){const r=zc(e,0,i),s=t[i];t[i]=t[r],t[r]=s}return t}function Ku(n,e){return n[zc(e,0,n.length-1)]}function C_(n,e){const t=[];for(const i of Ch(n)){const r=Tt(n,i.row,i.col);r!==null&&r.faction===e&&t.push(r)}return t}function P_(n,e,t,i){const r=Tt(n,e,t),s=Tt(n,e+1,t),o=Tt(n,e,t+1),a=Tt(n,e+1,t+1);return r!==null&&s!==null&&o!==null&&a!==null&&r.faction===i&&s.faction===i&&o.faction===i&&a.faction===i}const Uh=[{id:"line3",title:"同色三连",detail:"3 枚同色星沿直线直接连通",check:(n,e)=>{for(const t of Ci(n,e))for(const i of t)for(const r of["right","down"]){const s=Ki(n,i.row,i.col,r);if(s===null||s.hue!==i.hue)continue;const o=Yr[r],a=Ki(n,s.row+o.row,s.col+o.col,r);if(a!==null&&a.hue===i.hue)return!0}return!1}},{id:"square4",title:"四星回环",detail:"2×2 四格同阵营且处于同一连通块",check:(n,e)=>{for(let t=0;t<n.size-1;t+=1)for(let i=0;i<n.size-1;i+=1){if(!P_(n,t,i,e))continue;const r=kc(n,t,i),s=new Set(r.map(a=>a.uid));if([Tt(n,t,i),Tt(n,t+1,i),Tt(n,t,i+1),Tt(n,t+1,i+1)].every(a=>a!==null&&s.has(a.uid)))return!0}return!1}},{id:"hub",title:"枢纽",detail:"一枚星同时连通上下左右四枚己方星",check:(n,e)=>{for(const t of C_(n,e)){const i=Ki(n,t.row,t.col,"up"),r=Ki(n,t.row,t.col,"right"),s=Ki(n,t.row,t.col,"down"),o=Ki(n,t.row,t.col,"left");if(i!==null&&r!==null&&s!==null&&o!==null)return!0}return!1}},{id:"bright",title:"高光星座",detail:"单个连通块光度总和 ≥ 8",check:(n,e)=>Ci(n,e).some(t=>t.reduce((i,r)=>i+r.lum,0)>=8)},{id:"pure",title:"纯粹之心",detail:"4 枚以上同色星处于同一连通块",check:(n,e)=>Ci(n,e).some(t=>{if(t.length<4)return!1;const i=t[0];return t.every(r=>r.hue===i.hue)})},{id:"chain5",title:"长链",detail:"单个连通块包含 5 枚以上星卡",check:(n,e)=>Ci(n,e).some(t=>t.length>=5)},{id:"twins",title:"双生",detail:"同时存在两个大小 ≥ 3 的独立连通块",check:(n,e)=>Ci(n,e).filter(t=>t.length>=3).length>=2},{id:"edge",title:"边缘之光",detail:"一个 ≥3 的连通块中至少有一枚星位于棋盘边缘",check:(n,e)=>Ci(n,e).some(t=>t.length>=3&&t.some(i=>i.row===0||i.col===0||i.row===n.size-1||i.col===n.size-1))}];function Ih(n){var e;return(e=Uh.find(t=>t.id===n))!=null?e:null}function ju(n,e,t){const i=Uh.map(r=>r.id);return Hc(i,n).slice(0,t)}function Ls(n,e){const t=n[e],i=[];for(const r of t.tasks){if(t.completed.includes(r))continue;const s=Ih(r);s!==null&&s.check(n,e)&&(t.completed.push(r),i.push(r))}return i}const Nh=["dawn","tide","shade"];function Ln(n,e){return n[e]}function Kr(n,e,t){var i;return(i=Ln(n,e).hand.find(r=>r.uid===t))!=null?i:null}function Vc(n,e){return n.phase===e}function _a(n,e,t,i,r){n.log.push({turn:n.turn,faction:e,type:t,detail:i,delta2:r})}function Gc(n,e,t){const i=new Map;for(const r of t){const s=An(n,r.row,r.col);if(s===null||s.star===null||s.star.faction!==e)continue;const o=kc(n,r.row,r.col);i.set(A_(o),o)}return i}function Zu(n){let e=0;return n.forEach(t=>{e+=w_(t)}),e}function Fh(n,e,t,i){const r=Gc(n,e,i),s=Zu(r)-Zu(t),o=Ln(n,e),a=Math.max(At.score.floor,o.resonance2+s),l=a-o.resonance2;return o.resonance2=a,l}function Oh(n,e){var i;const t=Ln(n,e);if(t.deck.length===0){if(t.discard.length===0)return null;t.deck=Hc(t.discard,n),t.discard=[]}return(i=t.deck.pop())!=null?i:null}function Ll(n,e){const t=Ln(n,e);for(;t.hand.length<At.hand.max;){const i=Oh(n,e);if(i===null)break;t.hand.push(i)}}function Wc(n,e,t){const i=Ln(n,e),r=i.hand.findIndex(o=>o.uid===t),s=i.hand[r];return i.hand.splice(r,1),i.discard.push(s),s}function kr(n,e,t,i,r){if(!Vc(n,e)||n.mainUsed)return!1;const s=Kr(n,e,t);if(s===null)return!1;const o=on(s.defId);return o===null||o.kind!=="star"||Ln(n,e).dust<o.lum?!1:Cl(n,i,r)}function Wo(n,e,t,i,r){if(!kr(n,e,t,i,r))return{ok:!1,reason:"无法放置：检查星尘、手牌与目标格",delta2:0};const s=Kr(n,e,t),o=on(s.defId);if(o===null||o.kind!=="star")return{ok:!1,reason:"卡牌定义缺失",delta2:0};const a=Gc(n,e,[{row:i,col:r}]);Wc(n,e,t),Ln(n,e).dust-=o.lum;const l={uid:s.uid,defId:s.defId,faction:e,row:i,col:r,hue:o.hue,lum:o.lum,ports:{...o.ports}};Ph(n,l);const c=Fh(n,e,a,[{row:i,col:r}]);return n.mainUsed=!0,Ls(n,e),_a(n,e,"place",`放置 ${o.name} 于 (${i+1},${r+1})`,c),va(n),{ok:!0,reason:"",delta2:c}}function L_(n,e){return n.row===e.row&&n.col===e.col&&n.edge===e.edge&&n.hue===e.hue}function Ui(n,e,t){var a;const i=Kr(n,e,t);if(i===null)return[];const r=on(i.defId);if(r===null||r.kind!=="spell")return[];const s=[],o=[];for(let l=0;l<n.size;l+=1)for(let c=0;c<n.size;c+=1){const u=(a=An(n,l,c))==null?void 0:a.star;u!=null&&u.faction===e&&o.push({star:u,coord:{row:l,col:c}})}if(r.spell==="seal")for(let l=0;l<n.size;l+=1)for(let c=0;c<n.size;c+=1)Cl(n,l,c)&&s.push({row:l,col:c});else if(r.spell==="flare")for(const l of o)l.star.lum<3&&s.push({row:l.coord.row,col:l.coord.col});else if(r.spell==="bridge")for(const l of o)for(const c of Ur)l.star.ports[c]||s.push({row:l.coord.row,col:l.coord.col,edge:c});else if(r.spell==="pull")for(const l of o)for(const c of Ur){const u=Yr[c],f=l.coord.row+u.row,h=l.coord.col+u.col;Cl(n,f,h)&&s.push({row:l.coord.row,col:l.coord.col,edge:c})}else if(r.spell==="refract")for(const l of o)for(const c of Nh)c!==l.star.hue&&s.push({row:l.coord.row,col:l.coord.col,hue:c});return s}function Xo(n,e,t,i){if(!Vc(n,e)||n.spellUsed)return!1;const r=Kr(n,e,t);if(r===null)return!1;const s=on(r.defId);return s===null||s.kind!=="spell"||Ln(n,e).dust<s.cost?!1:Ui(n,e,t).some(o=>L_(o,i))}function Dl(n,e,t,i){if(!Xo(n,e,t,i))return{ok:!1,reason:"星术无合法目标或星尘不足",delta2:0};const r=Kr(n,e,t),s=on(r.defId);if(s===null||s.kind!=="spell")return{ok:!1,reason:"卡牌定义缺失",delta2:0};const o={row:i.row,col:i.col},a=s.spell==="seal"?new Map:Gc(n,e,[o]);Wc(n,e,t),Ln(n,e).dust-=s.cost,n.spellUsed=!0;let l=[o],c="";if(s.spell==="flare"){const f=Tt(n,o.row,o.col);if(f===null)return{ok:!1,reason:"目标星卡不存在",delta2:0};f.lum=Math.min(3,f.lum+1),c=`辉耀：光度提升至 ${f.lum}`}else if(s.spell==="bridge"){const f=Tt(n,o.row,o.col);if(f===null||i.edge===void 0)return{ok:!1,reason:"目标星卡不存在",delta2:0};f.ports[i.edge]=!0,c=`星桥：开启 ${i.edge} 接口`}else if(s.spell==="refract"){const f=Tt(n,o.row,o.col);if(f===null||i.hue===void 0)return{ok:!1,reason:"目标星卡不存在",delta2:0};f.hue=i.hue,c=`折射：色相改为 ${i.hue}`}else if(s.spell==="pull"){if(Tt(n,o.row,o.col)===null||i.edge===void 0)return{ok:!1,reason:"目标星卡不存在",delta2:0};const h=Yr[i.edge],m={row:o.row+h.row,col:o.col+h.col},_=M_(n,o.row,o.col);if(_===null)return{ok:!1,reason:"目标星卡不存在",delta2:0};const g={uid:_.uid,defId:_.defId,faction:_.faction,row:m.row,col:m.col,hue:_.hue,lum:_.lum,ports:{..._.ports}};Ph(n,g),l=R_(n,[m,o]),c=`牵引：移动至 (${m.row+1},${m.col+1})`}else s.spell==="seal"&&(S_(n,o.row,o.col),c=`封锁：(${o.row+1},${o.col+1}) 封印 ${At.seal.turns} 回合`);const u=s.spell==="seal"?0:Fh(n,e,a,l);return Ls(n,e),_a(n,e,"spell",c,u),va(n),{ok:!0,reason:"",delta2:u}}function $o(n,e,t){if(!Vc(n,e)||n.swapUsed||Kr(n,e,t)===null)return!1;const i=Ln(n,e);return i.deck.length+i.discard.length>1}function Ju(n,e,t){var s;if(!$o(n,e,t))return{ok:!1,reason:"本回合已弃抽，或牌库无可抽牌",delta2:0};const i=Wc(n,e,t),r=Oh(n,e);return r!==null&&Ln(n,e).hand.push(r),n.swapUsed=!0,_a(n,e,"swap",`弃抽：${i.uid} → ${(s=r==null?void 0:r.uid)!=null?s:"无"}`,0),{ok:!0,reason:"",delta2:0}}function Xc(n,e,t=!0){n.phase=e,n.mainUsed=!1,n.spellUsed=!1,n.swapUsed=!1;const i=Ln(n,e);t&&(i.dust=Math.min(At.dust.max,i.dust+At.dust.perTurn)),Ll(n,e),Ls(n,e),va(n)}function va(n){n.phase!=="over"&&(n.player.completed.length>=n.taskCount?(n.phase="over",n.winner="player",n.reason="完成全部星契任务"):n.ai.completed.length>=n.taskCount&&(n.phase="over",n.winner="ai",n.reason="对手率先完成星契任务"))}function D_(n){var s,o;const e=[];for(let a=0;a<n.size;a+=1)for(let l=0;l<n.size;l+=1)((s=An(n,a,l))==null?void 0:s.star)!==null&&e.push({row:a,col:l});if(e.length===0)return;const t=Ku(e,n),i=(o=An(n,t.row,t.col))==null?void 0:o.star;if(i==null)return;const r=Nh.filter(a=>a!==i.hue);i.hue=Ku(r,n),_a(n,"player","storm",`星尘暴改写了 (${t.row+1},${t.col+1}) 的色相`,0),Ls(n,"player"),Ls(n,"ai"),va(n)}function U_(n){if(n.phase!=="over"){if(n.turn+=1,n.turn>n.turnLimit){I_(n);return}Xc(n,"player"),n.stormEvery>0&&(n.turn-1)%n.stormEvery===0&&D_(n)}}function I_(n){if(n.phase==="over")return;const e=n.player,t=n.ai;e.resonance2>t.resonance2?(n.winner="player",n.reason="共鸣值领先"):e.resonance2<t.resonance2?(n.winner="ai",n.reason="共鸣值落后"):e.completed.length>t.completed.length?(n.winner="player",n.reason="同分，完成任务数领先"):e.completed.length<t.completed.length?(n.winner="ai",n.reason="同分，完成任务数落后"):(n.winner="draw",n.reason="共鸣值与任务数完全相同"),n.phase="over"}function xa(n){const e=JSON.stringify(n);return JSON.parse(e)}function Bh(n,e,t){return(e[t].completed.length-n[t].completed.length)*At.ai.taskWeight*4}function qo(n,e){const t=n[e],i=[];for(const r of t.hand){const s=on(r.defId);if(!(s===null||s.kind!=="star"||s.lum>t.dust))for(const o of Ch(n)){if(!kr(n,e,r.uid,o.row,o.col))continue;const a=xa(n),l=Wo(a,e,r.uid,o.row,o.col);l.ok&&i.push({uid:r.uid,coord:o,score:l.delta2+Bh(n,a,e)})}}return i.sort((r,s)=>s.score-r.score)}function $c(n,e){const t=n[e];let i=null;for(const r of t.hand){const s=on(r.defId);if(!(s===null||s.kind!=="spell"||s.cost>t.dust))for(const o of Ui(n,e,r.uid)){if(!Xo(n,e,r.uid,o))continue;const a=xa(n),l=Dl(a,e,r.uid,o);if(!l.ok)continue;const c=l.delta2+Bh(n,a,e);(i===null||c>i.score)&&(i={uid:r.uid,target:o,score:c})}}return i}function qc(n,e){const t=n[e];for(const i of t.hand)if($o(n,e,i.uid))return i.uid;return null}function N_(n,e){var s,o,a,l,c;const t=(s=qo(n,e)[0])!=null?s:null,i=$c(n,e),r=t===null&&i===null?qc(n,e):null;return{placeUid:(o=t==null?void 0:t.uid)!=null?o:null,placeCoord:(a=t==null?void 0:t.coord)!=null?a:null,spellUid:(l=i==null?void 0:i.uid)!=null?l:null,spellTarget:(c=i==null?void 0:i.target)!=null?c:null,swapUid:r}}function F_(n,e){var a,l,c;const t=qo(n,e).slice(0,At.ai.lookaheadSamples);let i=null;for(const u of t){const f=xa(n);if(!Wo(f,e,u.uid,u.coord.row,u.coord.col).ok)continue;const m="player";Xc(f,m,!0);const _=qo(f,m)[0],g=_===void 0?0:_.score,p=u.score-g*.5;(i===null||p>i.net)&&(i={uid:u.uid,coord:u.coord,net:p})}const r=i===null?null:i,s=$c(n,e),o=r===null&&s===null?qc(n,e):null;return{placeUid:(a=r==null?void 0:r.uid)!=null?a:null,placeCoord:r===null?null:{row:r.coord.row,col:r.coord.col},spellUid:(l=s==null?void 0:s.uid)!=null?l:null,spellTarget:(c=s==null?void 0:s.target)!=null?c:null,swapUid:o}}function O_(n,e){var o,a,l,c,u,f,h;const t=qo(n,e).slice(0,At.ai.simTopK);let i=(o=t[0])!=null?o:null;if(t.length>1){const m=t.map(p=>Math.max(.5,p.score+At.ai.taskWeight)),_=m.reduce((p,d)=>p+d,0);let g=Pl(n)*_;i=(a=t[t.length-1])!=null?a:null;for(let p=0;p<t.length;p+=1)if(g-=m[p],g<=0){i=(l=t[p])!=null?l:null;break}Pl(n)<At.ai.simNoise&&(i=(c=t[zc(n,0,t.length-1)])!=null?c:null)}const r=$c(n,e),s=i===null&&r===null?qc(n,e):null;return{placeUid:(u=i==null?void 0:i.uid)!=null?u:null,placeCoord:i===null?null:{row:i.coord.row,col:i.coord.col},spellUid:(f=r==null?void 0:r.uid)!=null?f:null,spellTarget:(h=r==null?void 0:r.target)!=null?h:null,swapUid:s}}const Li=[{id:"level-1",name:"观星初阶",size:4,aiKind:"greedy",turnLimit:12,taskCount:2,initialSeals:[],stormEvery:0,desc:"4×4 教学星盘，贪心 AI。先完成 2 个星契即可获胜。"},{id:"level-2",name:"潮汐回廊",size:5,aiKind:"lookahead",turnLimit:16,taskCount:3,initialSeals:[{row:1,col:1},{row:3,col:3}],stormEvery:0,desc:"5×5 星盘，两处封锁格，AI 会做一步预判。"},{id:"level-3",name:"日蚀之境",size:5,aiKind:"sim",turnLimit:14,taskCount:3,initialSeals:[],stormEvery:3,desc:"每 3 个玩家回合触发星尘暴，随机改写一格色相；AI 使用加权随机模拟。"}];function kh(n){var e;return(e=Li.find(t=>t.id===n))!=null?e:null}function Qu(n){return{faction:n,dust:At.dust.start,deck:[],hand:[],discard:[],resonance2:At.score.floor,tasks:[],completed:[]}}function ef(n,e){const t=Lh.map(i=>({uid:`${n}-${i.id}`,defId:i.id}));return Hc(t,e)}function B_(n,e){var s;const t=(s=kh(n))!=null?s:Li[0],r={seed:Date.now()>>>0,rngCursor:0,levelId:t.id,size:t.size,taskCount:t.taskCount,turnLimit:t.turnLimit,stormEvery:t.stormEvery,board:__(t.size),player:Qu("player"),ai:Qu("ai"),turn:1,phase:"player",mainUsed:!1,spellUsed:!1,swapUsed:!1,winner:null,reason:"",log:[]};r.player.tasks=ju(r,"player",t.taskCount),r.ai.tasks=ju(r,"ai",t.taskCount),r.player.deck=ef("player",r),r.ai.deck=ef("ai",r),Ll(r,"player"),Ll(r,"ai");for(const o of t.initialSeals){const a=r.board[o.row],l=a==null?void 0:a[o.col];l!==void 0&&(l.sealedUntilPlayerTurn=r.turn+At.seal.turns)}return r}function tf(n){const e=n/At.score.displayScale;return Number.isInteger(e)?String(e):e.toFixed(1)}const Yc="star-pact.save.v1",zh="star-pact.progress.v1",Hh="star-pact.settings.v1",Vh=1;function Kc(n){try{const e=localStorage.getItem(n);return e===null?null:JSON.parse(e)}catch{return null}}function jc(n,e){try{localStorage.setItem(n,JSON.stringify(e))}catch{}}function k_(n){const e={version:Vh,state:n,savedAt:Date.now()};jc(Yc,e)}function Zc(){const n=Kc(Yc);if(n===null||n.version!==Vh)return null;const e=n.state;return e===null||typeof e!="object"||!Array.isArray(e.board)||e.player===void 0||e.ai===void 0?null:e}function z_(){return Zc()!==null}function H_(){try{localStorage.removeItem(Yc)}catch{}}function V_(){return{unlocked:["level-1"],best:{}}}function G_(){const n=Kc(zh);return n===null||!Array.isArray(n.unlocked)?V_():(n.unlocked.includes("level-1")||n.unlocked.push("level-1"),(n.best===null||typeof n.best!="object")&&(n.best={}),n)}function nf(n){jc(zh,n)}function W_(){return{quality:"high",sound:!0}}function rf(){const n=Kc(Hh);return n===null?W_():{quality:n.quality==="low"?"low":"high",sound:n.sound!==!1}}function sf(n){jc(Hh,n)}function rs(n){return n.phase}const kt=g_("game",()=>{const n=Xe("menu"),e=Xe(null),t=Xe(null),i=Xe(null),r=Xe(""),s=Xe(!1),o=Xe(!1),a=Xe(0),l=Xe(G_()),c=Xe(rf()),u=ke(()=>e.value===null?null:kh(e.value.levelId)),f=ke(()=>e.value===null?"0":tf(e.value.player.resonance2)),h=ke(()=>e.value===null?"0":tf(e.value.ai.resonance2)),m=ke(()=>z_());function _(I){n.value=I,r.value=""}function g(){c.value=rf()}function p(){e.value!==null&&k_(e.value)}function d(I){if(!l.value.unlocked.includes(I)){r.value="该关卡尚未解锁";return}e.value=B_(I),t.value=null,i.value=null,o.value=!1,a.value=0,r.value="玩家回合：放置一枚星卡，或先施展星术。",p(),n.value="game"}function y(){const I=Zc();if(I===null){r.value="没有可读取的存档";return}e.value=I,t.value=null,i.value=null,o.value=I.phase==="over",r.value="已读取本地存档。",n.value="game"}function S(I){const B=e.value;if(B===null||B.phase!=="player")return;const ce=B.player.hand.find(he=>he.uid===I);if(ce===void 0)return;const ue=on(ce.defId);if(ue!==null)if(ue.kind==="spell"){if(Ui(B,"player",I).length===0){r.value=`${ue.name} 当前没有合法目标，不可打出。`;return}t.value=null,i.value=I,r.value=`已选择 ${ue.name}：点击星盘上的目标，或从右侧目标列表选择。`}else t.value=I,i.value=null,r.value=`已选择 ${ue.name}：点击空格放置。`}function E(I,B){return I.ok?(a.value=I.delta2,r.value=B,!0):(r.value=I.reason,!1)}function P(I){var Le,He,ee;const B=e.value,ce=i.value;if(B===null||ce===null||B.phase!=="player")return;if(!Xo(B,"player",ce,I)){r.value="该目标不合法，星术未消耗。";return}const ue=on((He=(Le=B.player.hand.find(K=>K.uid===ce))==null?void 0:Le.defId)!=null?He:""),he=Dl(B,"player",ce,I);E(he,`${(ee=ue==null?void 0:ue.name)!=null?ee:"星术"} 已结算，收益 ${he.delta2}。`)&&(i.value=null),M(),p()}function R(I){var ue,he,Le;const B=e.value;if(B===null||B.phase!=="player")return;if(i.value!==null){const ee=Ui(B,"player",i.value).find(K=>K.row===I.row&&K.col===I.col);if(ee===void 0){r.value="该格不是此星术的合法目标。";return}P(ee);return}if(t.value!==null){const He=on((he=(ue=B.player.hand.find(K=>K.uid===t.value))==null?void 0:ue.defId)!=null?he:"");if(!kr(B,"player",t.value,I.row,I.col)){r.value="无法放置：星尘不足、目标格被封锁或已有星卡。";return}const ee=Wo(B,"player",t.value,I.row,I.col);E(ee,`${(Le=He==null?void 0:He.name)!=null?Le:"星卡"} 落位，收益 ${ee.delta2}。`)&&(t.value=null),M(),p();return}const ce=Tt(B,I.row,I.col);ce!==null&&ce.faction==="player"&&(r.value=`己方星卡：光度 ${ce.lum}，色相 ${ce.hue}。可对其施展星术。`)}function C(){var ue;const I=e.value;if(I===null||I.phase!=="player")return;const B=(ue=t.value)!=null?ue:i.value;if(B===null||!$o(I,"player",B)){r.value="本回合已弃抽，或牌库无可抽牌。";return}const ce=Ju(I,"player",B);E(ce,"已弃 1 张并抽 1 张（不消耗星尘）。")&&(t.value=null,i.value=null),p()}function D(){const I=e.value,B=i.value;return I===null||B===null?[]:Ui(I,"player",B)}function M(){var B;const I=e.value;if(!(I===null||I.phase!=="over")){if(o.value=!0,I.winner==="player"){l.value.best[I.levelId]=Math.max((B=l.value.best[I.levelId])!=null?B:0,I.player.resonance2);const ce=Li.findIndex(he=>he.id===I.levelId),ue=Li[ce+1];ue!==void 0&&!l.value.unlocked.includes(ue.id)&&l.value.unlocked.push(ue.id),nf(l.value)}p()}}async function v(){var B,ce;const I=e.value;if(!(I===null||I.phase!=="player")){if(t.value=null,i.value=null,s.value=!0,r.value="对手正在观星…",await new Promise(ue=>setTimeout(ue,320)),Xc(I,"ai",I.turn>1),rs(I)!=="over"){const ue=(ce=(B=u.value)==null?void 0:B.aiKind)!=null?ce:"greedy",he=ue==="lookahead"?F_(I,"ai"):ue==="sim"?O_(I,"ai"):N_(I,"ai");he.placeUid!==null&&he.placeCoord!==null&&kr(I,"ai",he.placeUid,he.placeCoord.row,he.placeCoord.col)&&Wo(I,"ai",he.placeUid,he.placeCoord.row,he.placeCoord.col),rs(I)!=="over"&&he.spellUid!==null&&he.spellTarget!==null&&Xo(I,"ai",he.spellUid,he.spellTarget)&&Dl(I,"ai",he.spellUid,he.spellTarget),rs(I)!=="over"&&he.swapUid!==null&&$o(I,"ai",he.swapUid)&&Ju(I,"ai",he.swapUid)}rs(I)!=="over"&&U_(I),s.value=!1,r.value=rs(I)==="over"?`对局结束：${I.reason}`:`第 ${I.turn} 回合：轮到玩家。`,M(),p()}}function A(){if(e.value===null)return;const I=xa(e.value);r.value=`调试：seed=${I.seed}，游标=${I.rngCursor}，回合=${I.turn}`}function N(){const I=e.value;if(I===null)return;const B=Li.findIndex(ue=>ue.id===I.levelId),ce=Li[B+1];if(ce===void 0||!l.value.unlocked.includes(ce.id)){o.value=!1,_("levels");return}o.value=!1,d(ce.id)}function O(){const I=e.value;I!==null&&(o.value=!1,d(I.levelId))}function X(){H_(),l.value={unlocked:["level-1"],best:{}},nf(l.value),e.value=null,o.value=!1,_("menu")}function ne(I){c.value.quality=I,sf(c.value)}function W(){c.value.sound=!c.value.sound,sf(c.value)}return{route:n,game:e,selectedUid:t,pendingSpellUid:i,message:r,thinking:s,resultOpen:o,lastDelta:a,progress:l,settings:c,level:u,playerScore:f,aiScore:h,canContinue:m,setRoute:_,restoreSettings:g,startLevel:d,continueGame:y,selectCard:S,clickCell:R,castTarget:P,swapSelected:C,legalTargetsForSelected:D,endTurn:v,nextLevel:N,retry:O,resetAll:X,setQuality:ne,toggleSound:W,simulateDebug:A}}),Gh=""+new URL("menu-nebula.png",import.meta.url).href,X_=""+new URL("menu-relic.png",import.meta.url).href,$_={class:"menu"},q_={class:"topbar"},Y_={class:"topbar-right"},K_={class:"save-status"},j_={class:"middle"},Z_={class:"hero"},J_={class:"relic-wrap","aria-hidden":"true"},Q_={key:0,class:"relic-img",src:X_,alt:""},ev={class:"relic-rings",viewBox:"0 0 460 460"},tv={class:"rings-rot"},nv=["transform"],iv={class:"button-group","aria-label":"主菜单"},rv=["onClick","onFocus"],sv={class:"modal-panel glass-btn",role:"dialog","aria-modal":"true"},ov=It({__name:"MainMenuView",setup(n){const e=kt();let t=!1;const i=ke(()=>{if(!e.canContinue)return"无存档";const M=Zc();if(M===null)return"无存档";const v=Li.findIndex(N=>N.id===M.levelId);return`存档 · 关卡 ${v>=0?v+1:M.levelId.replace(/\D/g,"")||"?"}`}),r=ke(()=>{const M=[];return e.canContinue&&M.push({key:"continue",label:"继续游戏",primary:!1,modal:null}),M.push({key:"start",label:"开始游戏",primary:!0,modal:null},{key:"howto",label:"玩法说明",primary:!1,modal:"howto"},{key:"settings",label:"设置",primary:!1,modal:null},{key:"about",label:"关于",primary:!1,modal:"about"}),M}),s=Xe(-1),o=Xe(null);let a=0;function l(M){M.key==="continue"?e.continueGame():M.key==="start"?e.setRoute("levels"):M.key==="settings"?e.setRoute("settings"):M.key==="score"?e.setRoute("score"):M.modal!==null&&(o.value=M.modal)}function c(M,v){const A=r.value[M];if(A===void 0)return;const N=v!==void 0;N&&E(v.clientX,v.clientY),window.clearTimeout(a),N&&!t?a=window.setTimeout(()=>l(A),260):l(A)}function u(){o.value=null}function f(M){var A;if(o.value!==null){M.key==="Escape"&&(M.preventDefault(),u());return}const v=r.value;if(v.length!==0)if(M.key==="ArrowDown"||M.key==="ArrowUp"){M.preventDefault();const N=s.value,O=M.key==="ArrowDown"?(N+1)%v.length:(N-1+v.length)%v.length;s.value=O,(A=document.querySelectorAll(".nav-item")[O])==null||A.focus()}else M.key==="Enter"&&s.value>=0&&(M.preventDefault(),c(s.value))}const h=Xe(null),m=Xe(null);let _=0,g=[],p=[],d=0,y=0;function S(M){const v=M.getBoundingClientRect(),A=Math.min(window.devicePixelRatio||1,2);d=v.width,y=v.height,M.width=Math.floor(d*A),M.height=Math.floor(y*A);const N=M.getContext("2d");N!==null&&N.setTransform(A,0,0,A,0,0);const O=Math.round(d*y/9e3),X=Math.min(Math.max(O,120),240);g=Array.from({length:X},()=>({x:Math.random()*d,y:Math.random()*y,r:Math.random()*1.4+.3,base:Math.random()*.45+.2,phase:Math.random()*Math.PI*2,speed:Math.random()*.001+3e-4,drift:Math.random()*.012+.003}))}function E(M,v){if(t)return;const A=h.value;if(A===null)return;const N=A.getBoundingClientRect(),O=M-N.left,X=v-N.top;for(let ne=0;ne<26;ne+=1){const W=Math.PI*2*ne/26+Math.random()*.3,I=Math.random()*1.6+.6,B=Math.floor(Math.random()*24+30);p.push({x:O,y:X,vx:Math.cos(W)*I,vy:Math.sin(W)*I,life:B,maxLife:B,r:Math.random()*1.6+.6})}}function P(M){const v=h.value;if(v===null)return;const A=v.getContext("2d");if(A!==null){A.clearRect(0,0,d,y);for(const N of g){t||(N.y-=N.drift,N.y<-2&&(N.y=y+2,N.x=Math.random()*d));const O=t?N.base:N.base+Math.sin(M*N.speed+N.phase)*.26;A.beginPath(),A.arc(N.x,N.y,N.r,0,Math.PI*2),A.fillStyle=`rgba(214, 228, 255, ${Math.max(O,.04).toFixed(3)})`,A.fill()}if(p.length>0){const N=[];for(const O of p){if(O.x+=O.vx,O.y+=O.vy,O.vx*=.97,O.vy*=.97,O.life-=1,O.life<=0)continue;const X=O.life/O.maxLife;A.beginPath(),A.arc(O.x,O.y,O.r,0,Math.PI*2),A.fillStyle=`rgba(190, 170, 255, ${(X*.85).toFixed(3)})`,A.fill(),N.push(O)}p=N}}}function R(M){P(M),_=window.requestAnimationFrame(R)}function C(M){const v=m.value;if(v===null||t)return;const A=(M.clientX/window.innerWidth-.5)*14,N=(M.clientY/window.innerHeight-.5)*10;v.style.transform=`translate3d(${(-A).toFixed(2)}px, ${(-N).toFixed(2)}px, 0)`}function D(){const M=h.value;M!==null&&(S(M),t&&P(0))}return Cn(()=>{t=window.matchMedia("(prefers-reduced-motion: reduce)").matches;{const M=h.value;M!==null&&(S(M),t?P(0):_=window.requestAnimationFrame(R))}window.addEventListener("pointermove",C),window.addEventListener("resize",D),window.addEventListener("keydown",f)}),Pn(()=>{window.cancelAnimationFrame(_),window.clearTimeout(a),window.removeEventListener("pointermove",C),window.removeEventListener("resize",D),window.removeEventListener("keydown",f)}),(M,v)=>(Me(),Re("div",$_,[v[13]||(v[13]=zo('<div class="layer-gradient" aria-hidden="true" data-v-c6223ca2></div><img class="layer-nebula" src="'+Gh+'" alt="" aria-hidden="true" data-v-c6223ca2><div class="layer-bokeh" aria-hidden="true" data-v-c6223ca2><span class="bokeh bokeh-a" data-v-c6223ca2></span><span class="bokeh bokeh-b" data-v-c6223ca2></span><span class="bokeh bokeh-c" data-v-c6223ca2></span></div>',3)),(Me(),Re("div",{key:0,ref_key:"starLayer",ref:m,class:"layer-stars"},[U("canvas",{ref_key:"canvasRef",ref:h,class:"stars-canvas"},null,512)],512)),v[14]||(v[14]=U("div",{class:"layer-vignette","aria-hidden":"true"},null,-1)),v[15]||(v[15]=U("div",{class:"layer-noise","aria-hidden":"true"},null,-1)),U("header",q_,[v[3]||(v[3]=U("div",{class:"topbar-left"},null,-1)),U("div",Y_,[U("span",K_,De(i.value),1),U("button",{class:"gear-btn",type:"button","aria-label":"设置",onClick:v[0]||(v[0]=A=>bt(e).setRoute("settings"))},[...v[2]||(v[2]=[U("svg",{viewBox:"0 0 16 16","aria-hidden":"true"},[U("path",{d:"M8 5.1 A2.9 2.9 0 1 0 8 10.9 A2.9 2.9 0 1 0 8 5.1 M8 1.4 V3 M8 13 V14.6 M1.4 8 H3 M13 8 H14.6 M3.3 3.3 L4.4 4.4 M11.6 11.6 L12.7 12.7 M12.7 3.3 L11.6 4.4 M4.4 11.6 L3.3 12.7",fill:"none",stroke:"currentColor","stroke-width":"1.2","stroke-linecap":"round","stroke-linejoin":"round"})],-1)])])])]),U("main",j_,[U("div",Z_,[U("div",J_,[(Me(),Re("img",Q_)),(Me(),Re("svg",ev,[U("g",tv,[v[4]||(v[4]=U("circle",{cx:"230",cy:"230",r:"192",fill:"none",stroke:"rgba(183,156,255,0.22)","stroke-width":"1"},null,-1)),v[5]||(v[5]=U("circle",{cx:"230",cy:"230",r:"212",fill:"none",stroke:"rgba(127,232,224,0.14)","stroke-width":"1"},null,-1)),(Me(),Re(ft,null,sn(12,A=>U("line",{key:A,x1:"230",y1:"26",x2:"230",y2:"14",stroke:"rgba(183,156,255,0.3)","stroke-width":"1",transform:`rotate(${A*30} 230 230)`},null,8,nv)),64))])]))]),v[6]||(v[6]=zo('<div class="title-block" data-v-c6223ca2><p class="eyebrow" data-v-c6223ca2>STAR PACT</p><h1 class="title" data-v-c6223ca2>星轨契约</h1><svg class="title-orbit" viewBox="0 0 420 110" aria-hidden="true" data-v-c6223ca2><ellipse cx="210" cy="55" rx="198" ry="30" fill="none" stroke="rgba(183,156,255,0.2)" stroke-width="1" data-v-c6223ca2></ellipse><circle r="2.6" fill="rgba(200,220,255,0.85)" data-v-c6223ca2><animateMotion dur="16s" repeatCount="indefinite" path="M 12,55 A 198,30 0 1,1 408,55 A 198,30 0 1,1 12,55" data-v-c6223ca2></animateMotion></circle></svg><p class="subtitle" data-v-c6223ca2>在夜空中连线，而非互相伤害</p></div>',1))])]),U("nav",iv,[(Me(!0),Re(ft,null,sn(r.value,(A,N)=>(Me(),Re("button",{key:A.key,class:Je(["nav-item glass-btn",{primary:A.primary,selected:s.value===N}]),type:"button",onClick:O=>c(N,O),onFocus:O=>s.value=N},De(A.label),43,rv))),128))]),v[16]||(v[16]=U("footer",{class:"bottom"},[U("p",{class:"version"},"v1.3 · 键盘 ↑↓ 选择 / Enter 确认")],-1)),o.value!==null?(Me(),Re("div",{key:1,class:"modal-mask",onClick:r_(u,["self"])},[U("section",sv,[o.value==="howto"?(Me(),Re(ft,{key:0},[v[7]||(v[7]=U("h2",{class:"modal-title"},"玩法说明",-1)),v[8]||(v[8]=U("ol",{class:"rules"},[U("li",null,"每回合可执行一次行动：放置一枚星卡，或施展一张星术。"),U("li",null,"相同颜色的星卡相邻会连成连通块，块越大共鸣值越高。"),U("li",null,"两张及以上的同色连通块触发共鸣翻倍，单张星块不触发。"),U("li",null,"先在关卡中达成星契目标的一方获胜。")],-1))],64)):(Me(),Re(ft,{key:1},[v[9]||(v[9]=U("h2",{class:"modal-title"},"关于",-1)),v[10]||(v[10]=U("p",{class:"about-line"},"星轨契约 · Star Pact",-1)),v[11]||(v[11]=U("p",{class:"about-line"},"Vue 3 + TypeScript + WebGL / Canvas",-1)),v[12]||(v[12]=U("p",{class:"about-line"},"源码：gitee.com/zp2006/star_pact",-1)),U("button",{class:"about-link",type:"button",onClick:v[1]||(v[1]=A=>{u(),bt(e).setRoute("score")})}," 查看评分信息 → ")],64)),U("button",{class:"modal-close",type:"button",onClick:u},"关闭")])])):Zt("",!0)]))}}),Ft=(n,e)=>{const t=n.__vccOpts||n;for(const[i,r]of e)t[i]=r;return t},av=Ft(ov,[["__scopeId","data-v-c6223ca2"]]);function jr(n){const e=n.getContext("2d");let t=0,i=0,r=[],s=0,o=!1;function a(){const f=n.getBoundingClientRect(),h=Math.min(window.devicePixelRatio||1,2);t=f.width,i=f.height,n.width=Math.floor(t*h),n.height=Math.floor(i*h),e!==null&&e.setTransform(h,0,0,h,0,0)}function l(f,h,m="190, 170, 255",_=26){if(o||e===null)return;const g=window.innerWidth<640?Math.max(6,Math.round(_*.55)):_;for(let p=0;p<g;p+=1){const d=Math.PI*2*p/g+Math.random()*.3,y=Math.random()*1.6+.6,S=Math.floor(Math.random()*24+30);r.push({x:f,y:h,vx:Math.cos(d)*y,vy:Math.sin(d)*y,life:S,maxLife:S,r:Math.random()*1.6+.6,color:m})}}function c(){if(e===null||(e.clearRect(0,0,t,i),r.length===0))return;const f=[];for(const h of r){if(h.x+=h.vx,h.y+=h.vy,h.vx*=.97,h.vy*=.97,h.life-=1,h.life<=0)continue;const m=h.life/h.maxLife;e.beginPath(),e.arc(h.x,h.y,h.r,0,Math.PI*2),e.fillStyle=`rgba(${h.color}, ${(m*.85).toFixed(3)})`,e.fill(),f.push(h)}r=f}function u(){c(),s=window.requestAnimationFrame(u)}return a(),o||(s=window.requestAnimationFrame(u)),{burst:l,resize:a,setReduceMotion(f){o=f,o?(window.cancelAnimationFrame(s),s=0,r=[],e!==null&&e.clearRect(0,0,t,i)):s===0&&(s=window.requestAnimationFrame(u))},destroy(){window.cancelAnimationFrame(s),r=[]}}}const lv={class:"level-select"},cv={class:"topbar"},uv={class:"map-stage"},fv={class:"star-track",viewBox:"0 0 100 100",preserveAspectRatio:"none","aria-hidden":"true"},dv={class:"track-desktop"},hv=["x1","y1","x2","y2"],pv={class:"track-mobile"},mv=["x1","y1","x2","y2"],gv={class:"cards"},_v=["disabled","aria-pressed","onClick"],vv={class:"card-head"},xv={class:"title-wrap"},Mv={class:"name"},Sv={key:0,class:"best-badge"},yv={key:1,class:"lock-badge","aria-label":"未解锁"},Ev={class:"desc"},bv={key:0,class:"enter-hint","aria-hidden":"true"},Tv={class:"card-foot"},wv={class:"params"},Av={class:"param"},Rv={class:"param"},Cv={class:"param"},Pv={key:0,class:"best-foot"},Lv=It({__name:"LevelSelectView",setup(n){const e=kt(),t=Xe(null),i=Xe(null);let r=null,s=null;function o(_){return e.progress.unlocked.includes(_)}const a=["教学","标准","挑战"],l=["teach","standard","challenge"],c=ke(()=>Li.map((_,g)=>{var p,d,y;return{level:_,index:g,open:o(_.id),best:(p=e.progress.best[_.id])!=null?p:0,difficulty:(d=a[g])!=null?d:"标准",difficultyClass:(y=l[g])!=null?y:"standard"}})),u=ke(()=>c.value.slice(1).map((_,g)=>{var p;return{id:g,lit:_.open&&((p=c.value[g])==null?void 0:p.open)===!0}})),f=ke(()=>{var _,g,p,d;return[{id:0,lit:(g=(_=u.value[0])==null?void 0:_.lit)!=null?g:!1,dx1:37.5,dy1:16.7,dx2:62.5,dy2:50,mx1:50,my1:16.7,mx2:50,my2:50},{id:1,lit:(d=(p=u.value[1])==null?void 0:p.lit)!=null?d:!1,dx1:62.5,dy1:50,dx2:37.5,dy2:83.3,mx1:50,my1:50,mx2:50,my2:83.3}]});function h(_,g){if(o(_)){if(g.detail>0&&i.value!==null&&r!==null){const p=i.value.getBoundingClientRect();r.burst(g.clientX-p.left,g.clientY-p.top,"255, 217, 138",20)}if(t.value!==_){t.value=_;return}e.startLevel(_)}}function m(_){r==null||r.setReduceMotion(_.matches)}return Cn(()=>{s=window.matchMedia("(prefers-reduced-motion: reduce)"),i.value!==null&&(r=jr(i.value),r.setReduceMotion(s.matches)),s.addEventListener("change",m)}),Pn(()=>{r==null||r.destroy(),r=null,s==null||s.removeEventListener("change",m),s=null}),(_,g)=>(Me(),Re("div",lv,[g[11]||(g[11]=U("div",{class:"layer-gradient","aria-hidden":"true"},null,-1)),g[12]||(g[12]=U("img",{class:"layer-nebula",src:Gh,alt:"","aria-hidden":"true"},null,-1)),g[13]||(g[13]=U("div",{class:"layer-stars","aria-hidden":"true"},null,-1)),U("canvas",{ref_key:"canvasRef",ref:i,class:"layer-dust","aria-hidden":"true"},null,512),g[14]||(g[14]=U("div",{class:"layer-vignette","aria-hidden":"true"},null,-1)),U("header",cv,[U("button",{class:"back-top",type:"button",onClick:g[0]||(g[0]=p=>bt(e).setRoute("menu"))},[...g[1]||(g[1]=[U("svg",{viewBox:"0 0 16 16","aria-hidden":"true"},[U("path",{d:"M10 3 L5 8 L10 13",fill:"none",stroke:"currentColor","stroke-width":"1.4","stroke-linecap":"round","stroke-linejoin":"round"})],-1),Bn(" 返回主菜单 ",-1)])]),g[2]||(g[2]=U("div",{class:"heading"},[U("span",{class:"eyebrow"},"SECTOR CHART · 星域图"),U("h1",null,"选择星域"),U("p",null,"沿星轨前行，逐一点亮夜空")],-1)),g[3]||(g[3]=U("span",{class:"topbar-spacer","aria-hidden":"true"},null,-1))]),U("main",uv,[(Me(),Re("svg",fv,[U("g",dv,[(Me(!0),Re(ft,null,sn(f.value,p=>(Me(),Re("line",{key:`d-${p.id}`,class:Je(["track-seg",p.lit?"lit":"dark"]),x1:p.dx1,y1:p.dy1,x2:p.dx2,y2:p.dy2,"vector-effect":"non-scaling-stroke"},null,10,hv))),128))]),U("g",pv,[(Me(!0),Re(ft,null,sn(f.value,p=>(Me(),Re("line",{key:`m-${p.id}`,class:Je(["track-seg",p.lit?"lit":"dark"]),x1:p.mx1,y1:p.my1,x2:p.mx2,y2:p.my2,"vector-effect":"non-scaling-stroke"},null,10,mv))),128))])])),U("div",gv,[(Me(!0),Re(ft,null,sn(c.value,p=>(Me(),Re("button",{key:p.level.id,type:"button",class:Je(["level-card",{locked:!p.open,selected:t.value===p.level.id&&p.open}]),disabled:!p.open,"aria-pressed":t.value===p.level.id&&p.open,style:ti({"--i":String(p.index)}),onClick:d=>h(p.level.id,d)},[g[10]||(g[10]=U("span",{class:"node-ring","aria-hidden":"true"},null,-1)),U("span",vv,[U("span",xv,[U("span",Mv,De(p.level.name),1),U("span",{class:Je(["difficulty",p.difficultyClass])},De(p.difficulty),3)]),p.open?(Me(),Re("span",Sv,[g[4]||(g[4]=Bn(" 最佳 ",-1)),U("strong",null,De(p.best),1)])):(Me(),Re("span",yv,[...g[5]||(g[5]=[U("svg",{viewBox:"0 0 16 16","aria-hidden":"true"},[U("rect",{x:"3.5",y:"7",width:"9",height:"7",rx:"1.6",fill:"none",stroke:"currentColor","stroke-width":"1.2"}),U("path",{d:"M5.5 7 V5 A2.5 2.5 0 0 1 10.5 5 V7",fill:"none",stroke:"currentColor","stroke-width":"1.2","stroke-linecap":"round"})],-1),Bn(" 未解锁 ",-1)])]))]),U("span",Ev,De(p.level.desc),1),p.open?(Me(),Re("span",bv,"进入星域 →")):Zt("",!0),U("span",Tv,[U("span",wv,[U("span",Av,[g[6]||(g[6]=U("svg",{viewBox:"0 0 16 16","aria-hidden":"true"},[U("rect",{x:"2.5",y:"2.5",width:"11",height:"11",rx:"1.2",fill:"none",stroke:"currentColor","stroke-width":"1.1"}),U("path",{d:"M6.2 2.5 V13.5 M9.8 2.5 V13.5 M2.5 6.2 H13.5 M2.5 9.8 H13.5",fill:"none",stroke:"currentColor","stroke-width":"0.8"})],-1)),Bn(" "+De(p.level.size)+"×"+De(p.level.size)+" 棋盘 ",1)]),U("span",Rv,[g[7]||(g[7]=U("svg",{viewBox:"0 0 16 16","aria-hidden":"true"},[U("circle",{cx:"8",cy:"8",r:"5.6",fill:"none",stroke:"currentColor","stroke-width":"1.1"}),U("path",{d:"M8 4.6 V8 L10.4 9.6",fill:"none",stroke:"currentColor","stroke-width":"1.1","stroke-linecap":"round"})],-1)),Bn(" "+De(p.level.turnLimit)+" 回合 ",1)]),U("span",Cv,[g[8]||(g[8]=U("svg",{viewBox:"0 0 16 16","aria-hidden":"true"},[U("path",{d:"M8 2 L9.5 6.3 L14 8 L9.5 9.7 L8 14 L6.5 9.7 L2 8 L6.5 6.3 Z",fill:"none",stroke:"currentColor","stroke-width":"1.1","stroke-linejoin":"round"})],-1)),Bn(" "+De(p.level.taskCount)+" 星契 ",1)])]),p.open?(Me(),Re("span",Pv,[g[9]||(g[9]=Bn("最佳 ",-1)),U("strong",null,De(p.best),1)])):Zt("",!0)])],14,_v))),128))])])]))}}),Dv=Ft(Lv,[["__scopeId","data-v-bb63a392"]]);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Jc="173",Uv=0,of=1,Iv=2,Wh=1,Nv=2,ci=3,Oi=0,an=1,fn=2,Ii=0,Ir=1,Yo=2,af=3,lf=4,Fv=5,Qi=100,Ov=101,Bv=102,kv=103,zv=104,Hv=200,Vv=201,Gv=202,Wv=203,Ul=204,Il=205,Xv=206,$v=207,qv=208,Yv=209,Kv=210,jv=211,Zv=212,Jv=213,Qv=214,Nl=0,Fl=1,Ol=2,zr=3,Bl=4,kl=5,zl=6,Hl=7,Xh=0,e0=1,t0=2,Ni=0,n0=1,i0=2,r0=3,s0=4,o0=5,a0=6,l0=7,$h=300,Hr=301,Vr=302,Vl=303,Gl=304,Ma=306,Ds=1e3,nr=1001,Wl=1002,pn=1003,c0=1004,Ks=1005,bn=1006,Ba=1007,ir=1008,_i=1009,qh=1010,Yh=1011,Us=1012,Qc=1013,ar=1014,pi=1015,Fs=1016,eu=1017,tu=1018,Gr=1020,Kh=35902,jh=1021,Zh=1022,Tn=1023,Jh=1024,Qh=1025,Nr=1026,Wr=1027,ep=1028,nu=1029,tp=1030,iu=1031,ru=1033,wo=33776,Ao=33777,Ro=33778,Co=33779,Xl=35840,$l=35841,ql=35842,Yl=35843,Kl=36196,jl=37492,Zl=37496,Jl=37808,Ql=37809,ec=37810,tc=37811,nc=37812,ic=37813,rc=37814,sc=37815,oc=37816,ac=37817,lc=37818,cc=37819,uc=37820,fc=37821,Po=36492,dc=36494,hc=36495,np=36283,pc=36284,mc=36285,gc=36286,u0=3200,f0=3201,d0=0,h0=1,Pi="",Mn="srgb",Xr="srgb-linear",Ko="linear",ut="srgb",pr=7680,cf=519,p0=512,m0=513,g0=514,ip=515,_0=516,v0=517,x0=518,M0=519,uf=35044,ff="300 es",mi=2e3,jo=2001;class Zr{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}}const Ht=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Lo=Math.PI/180,_c=180/Math.PI;function Os(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ht[n&255]+Ht[n>>8&255]+Ht[n>>16&255]+Ht[n>>24&255]+"-"+Ht[e&255]+Ht[e>>8&255]+"-"+Ht[e>>16&15|64]+Ht[e>>24&255]+"-"+Ht[t&63|128]+Ht[t>>8&255]+"-"+Ht[t>>16&255]+Ht[t>>24&255]+Ht[i&255]+Ht[i>>8&255]+Ht[i>>16&255]+Ht[i>>24&255]).toLowerCase()}function et(n,e,t){return Math.max(e,Math.min(t,n))}function S0(n,e){return(n%e+e)%e}function ka(n,e,t){return(1-t)*n+t*e}function ss(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function tn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}class dt{constructor(e=0,t=0){dt.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(et(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(et(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ke{constructor(e,t,i,r,s,o,a,l,c){Ke.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,c)}set(e,t,i,r,s,o,a,l,c){const u=this.elements;return u[0]=e,u[1]=r,u[2]=a,u[3]=t,u[4]=s,u[5]=l,u[6]=i,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],u=i[4],f=i[7],h=i[2],m=i[5],_=i[8],g=r[0],p=r[3],d=r[6],y=r[1],S=r[4],E=r[7],P=r[2],R=r[5],C=r[8];return s[0]=o*g+a*y+l*P,s[3]=o*p+a*S+l*R,s[6]=o*d+a*E+l*C,s[1]=c*g+u*y+f*P,s[4]=c*p+u*S+f*R,s[7]=c*d+u*E+f*C,s[2]=h*g+m*y+_*P,s[5]=h*p+m*S+_*R,s[8]=h*d+m*E+_*C,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-i*s*u+i*a*l+r*s*c-r*o*l}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],f=u*o-a*c,h=a*l-u*s,m=c*s-o*l,_=t*f+i*h+r*m;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const g=1/_;return e[0]=f*g,e[1]=(r*c-u*i)*g,e[2]=(a*i-r*o)*g,e[3]=h*g,e[4]=(u*t-r*l)*g,e[5]=(r*s-a*t)*g,e[6]=m*g,e[7]=(i*l-c*t)*g,e[8]=(o*t-i*s)*g,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,o,a){const l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(za.makeScale(e,t)),this}rotate(e){return this.premultiply(za.makeRotation(-e)),this}translate(e,t){return this.premultiply(za.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const za=new Ke;function rp(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Zo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function y0(){const n=Zo("canvas");return n.style.display="block",n}const df={};function Cr(n){n in df||(df[n]=!0,console.warn(n))}function E0(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}function b0(n){const e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function T0(n){const e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const hf=new Ke().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),pf=new Ke().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function w0(){const n={enabled:!0,workingColorSpace:Xr,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===ut&&(r.r=gi(r.r),r.g=gi(r.g),r.b=gi(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ut&&(r.r=Fr(r.r),r.g=Fr(r.g),r.b=Fr(r.b))),r},fromWorkingColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},toWorkingColorSpace:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Pi?Ko:this.spaces[r].transfer},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Xr]:{primaries:e,whitePoint:i,transfer:Ko,toXYZ:hf,fromXYZ:pf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Mn},outputColorSpaceConfig:{drawingBufferColorSpace:Mn}},[Mn]:{primaries:e,whitePoint:i,transfer:ut,toXYZ:hf,fromXYZ:pf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Mn}}}),n}const st=w0();function gi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Fr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let mr;class A0{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement=="undefined")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{mr===void 0&&(mr=Zo("canvas")),mr.width=e.width,mr.height=e.height;const i=mr.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=mr}return t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement!="undefined"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&e instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&e instanceof ImageBitmap){const t=Zo("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=gi(s[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(gi(t[i]/255)*255):t[i]=gi(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let R0=0;class sp{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:R0++}),this.uuid=Os(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Ha(r[o].image)):s.push(Ha(r[o]))}else s=Ha(r);i.url=s}return t||(e.images[this.uuid]=i),i}}function Ha(n){return typeof HTMLImageElement!="undefined"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&n instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&n instanceof ImageBitmap?A0.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let C0=0;class Jt extends Zr{constructor(e=Jt.DEFAULT_IMAGE,t=Jt.DEFAULT_MAPPING,i=nr,r=nr,s=bn,o=ir,a=Tn,l=_i,c=Jt.DEFAULT_ANISOTROPY,u=Pi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:C0++}),this.uuid=Os(),this.name="",this.source=new sp(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new dt(0,0),this.repeat=new dt(1,1),this.center=new dt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ke,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==$h)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ds:e.x=e.x-Math.floor(e.x);break;case nr:e.x=e.x<0?0:1;break;case Wl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ds:e.y=e.y-Math.floor(e.y);break;case nr:e.y=e.y<0?0:1;break;case Wl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Jt.DEFAULT_IMAGE=null;Jt.DEFAULT_MAPPING=$h;Jt.DEFAULT_ANISOTROPY=1;class wt{constructor(e=0,t=0,i=0,r=1){wt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s;const l=e.elements,c=l[0],u=l[4],f=l[8],h=l[1],m=l[5],_=l[9],g=l[2],p=l[6],d=l[10];if(Math.abs(u-h)<.01&&Math.abs(f-g)<.01&&Math.abs(_-p)<.01){if(Math.abs(u+h)<.1&&Math.abs(f+g)<.1&&Math.abs(_+p)<.1&&Math.abs(c+m+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const S=(c+1)/2,E=(m+1)/2,P=(d+1)/2,R=(u+h)/4,C=(f+g)/4,D=(_+p)/4;return S>E&&S>P?S<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(S),r=R/i,s=C/i):E>P?E<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(E),i=R/r,s=D/r):P<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(P),i=C/s,r=D/s),this.set(i,r,s,t),this}let y=Math.sqrt((p-_)*(p-_)+(f-g)*(f-g)+(h-u)*(h-u));return Math.abs(y)<.001&&(y=1),this.x=(p-_)/y,this.y=(f-g)/y,this.z=(h-u)/y,this.w=Math.acos((c+m+d-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this.w=et(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this.w=et(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(et(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class P0 extends Zr{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new wt(0,0,e,t),this.scissorTest=!1,this.viewport=new wt(0,0,e,t);const r={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:bn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const s=new Jt(r,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);s.flipY=!1,s.generateMipmaps=i.generateMipmaps,s.internalFormat=i.internalFormat,this.textures=[];const o=i.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,r=e.textures.length;i<r;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;const t=Object.assign({},e.texture.image);return this.texture.source=new sp(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class lr extends P0{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class op extends Jt{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=pn,this.minFilter=pn,this.wrapR=nr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class L0 extends Jt{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=pn,this.minFilter=pn,this.wrapR=nr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Bs{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,o,a){let l=i[r+0],c=i[r+1],u=i[r+2],f=i[r+3];const h=s[o+0],m=s[o+1],_=s[o+2],g=s[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=f;return}if(a===1){e[t+0]=h,e[t+1]=m,e[t+2]=_,e[t+3]=g;return}if(f!==g||l!==h||c!==m||u!==_){let p=1-a;const d=l*h+c*m+u*_+f*g,y=d>=0?1:-1,S=1-d*d;if(S>Number.EPSILON){const P=Math.sqrt(S),R=Math.atan2(P,d*y);p=Math.sin(p*R)/P,a=Math.sin(a*R)/P}const E=a*y;if(l=l*p+h*E,c=c*p+m*E,u=u*p+_*E,f=f*p+g*E,p===1-a){const P=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=P,c*=P,u*=P,f*=P}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,i,r,s,o){const a=i[r],l=i[r+1],c=i[r+2],u=i[r+3],f=s[o],h=s[o+1],m=s[o+2],_=s[o+3];return e[t]=a*_+u*f+l*m-c*h,e[t+1]=l*_+u*h+c*f-a*m,e[t+2]=c*_+u*m+a*h-l*f,e[t+3]=u*_-a*f-l*h-c*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),u=a(r/2),f=a(s/2),h=l(i/2),m=l(r/2),_=l(s/2);switch(o){case"XYZ":this._x=h*u*f+c*m*_,this._y=c*m*f-h*u*_,this._z=c*u*_+h*m*f,this._w=c*u*f-h*m*_;break;case"YXZ":this._x=h*u*f+c*m*_,this._y=c*m*f-h*u*_,this._z=c*u*_-h*m*f,this._w=c*u*f+h*m*_;break;case"ZXY":this._x=h*u*f-c*m*_,this._y=c*m*f+h*u*_,this._z=c*u*_+h*m*f,this._w=c*u*f-h*m*_;break;case"ZYX":this._x=h*u*f-c*m*_,this._y=c*m*f+h*u*_,this._z=c*u*_-h*m*f,this._w=c*u*f+h*m*_;break;case"YZX":this._x=h*u*f+c*m*_,this._y=c*m*f+h*u*_,this._z=c*u*_-h*m*f,this._w=c*u*f-h*m*_;break;case"XZY":this._x=h*u*f-c*m*_,this._y=c*m*f-h*u*_,this._z=c*u*_+h*m*f,this._w=c*u*f+h*m*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],f=t[10],h=i+a+f;if(h>0){const m=.5/Math.sqrt(h+1);this._w=.25/m,this._x=(u-l)*m,this._y=(s-c)*m,this._z=(o-r)*m}else if(i>a&&i>f){const m=2*Math.sqrt(1+i-a-f);this._w=(u-l)/m,this._x=.25*m,this._y=(r+o)/m,this._z=(s+c)/m}else if(a>f){const m=2*Math.sqrt(1+a-i-f);this._w=(s-c)/m,this._x=(r+o)/m,this._y=.25*m,this._z=(l+u)/m}else{const m=2*Math.sqrt(1+f-i-a);this._w=(o-r)/m,this._x=(s+c)/m,this._y=(l+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(et(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+o*a+r*c-s*l,this._y=r*u+o*l+s*a-i*c,this._z=s*u+o*c+i*l-r*a,this._w=o*u-i*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const i=this._x,r=this._y,s=this._z,o=this._w;let a=o*e._w+i*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=r,this._z=s,this;const l=1-a*a;if(l<=Number.EPSILON){const m=1-t;return this._w=m*o+t*this._w,this._x=m*i+t*this._x,this._y=m*r+t*this._y,this._z=m*s+t*this._z,this.normalize(),this}const c=Math.sqrt(l),u=Math.atan2(c,a),f=Math.sin((1-t)*u)/c,h=Math.sin(t*u)/c;return this._w=o*f+this._w*h,this._x=i*f+this._x*h,this._y=r*f+this._y*h,this._z=s*f+this._z*h,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class Y{constructor(e=0,t=0,i=0){Y.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(mf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(mf.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){const t=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*r-a*i),u=2*(a*t-s*r),f=2*(s*i-o*t);return this.x=t+l*c+o*f-a*u,this.y=i+l*u+a*c-s*f,this.z=r+l*f+s*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(et(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Va.copy(this).projectOnVector(e),this.sub(Va)}reflect(e){return this.sub(Va.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(et(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Va=new Y,mf=new Bs;class ks{constructor(e=new Y(1/0,1/0,1/0),t=new Y(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(In.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(In.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=In.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,In):In.fromBufferAttribute(s,o),In.applyMatrix4(e.matrixWorld),this.expandByPoint(In);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),js.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),js.copy(i.boundingBox)),js.applyMatrix4(e.matrixWorld),this.union(js)}const r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,In),In.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(os),Zs.subVectors(this.max,os),gr.subVectors(e.a,os),_r.subVectors(e.b,os),vr.subVectors(e.c,os),Mi.subVectors(_r,gr),Si.subVectors(vr,_r),Vi.subVectors(gr,vr);let t=[0,-Mi.z,Mi.y,0,-Si.z,Si.y,0,-Vi.z,Vi.y,Mi.z,0,-Mi.x,Si.z,0,-Si.x,Vi.z,0,-Vi.x,-Mi.y,Mi.x,0,-Si.y,Si.x,0,-Vi.y,Vi.x,0];return!Ga(t,gr,_r,vr,Zs)||(t=[1,0,0,0,1,0,0,0,1],!Ga(t,gr,_r,vr,Zs))?!1:(Js.crossVectors(Mi,Si),t=[Js.x,Js.y,Js.z],Ga(t,gr,_r,vr,Zs))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,In).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(In).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ri[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ri[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ri[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ri[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ri[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ri[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ri[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ri[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ri),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const ri=[new Y,new Y,new Y,new Y,new Y,new Y,new Y,new Y],In=new Y,js=new ks,gr=new Y,_r=new Y,vr=new Y,Mi=new Y,Si=new Y,Vi=new Y,os=new Y,Zs=new Y,Js=new Y,Gi=new Y;function Ga(n,e,t,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){Gi.fromArray(n,s);const a=r.x*Math.abs(Gi.x)+r.y*Math.abs(Gi.y)+r.z*Math.abs(Gi.z),l=e.dot(Gi),c=t.dot(Gi),u=i.dot(Gi);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}const D0=new ks,as=new Y,Wa=new Y;class zs{constructor(e=new Y,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):D0.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;as.subVectors(e,this.center);const t=as.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(as,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Wa.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(as.copy(e.center).add(Wa)),this.expandByPoint(as.copy(e.center).sub(Wa))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const si=new Y,Xa=new Y,Qs=new Y,yi=new Y,$a=new Y,eo=new Y,qa=new Y;class Sa{constructor(e=new Y,t=new Y(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,si)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=si.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(si.copy(this.origin).addScaledVector(this.direction,t),si.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){Xa.copy(e).add(t).multiplyScalar(.5),Qs.copy(t).sub(e).normalize(),yi.copy(this.origin).sub(Xa);const s=e.distanceTo(t)*.5,o=-this.direction.dot(Qs),a=yi.dot(this.direction),l=-yi.dot(Qs),c=yi.lengthSq(),u=Math.abs(1-o*o);let f,h,m,_;if(u>0)if(f=o*l-a,h=o*a-l,_=s*u,f>=0)if(h>=-_)if(h<=_){const g=1/u;f*=g,h*=g,m=f*(f+o*h+2*a)+h*(o*f+h+2*l)+c}else h=s,f=Math.max(0,-(o*h+a)),m=-f*f+h*(h+2*l)+c;else h=-s,f=Math.max(0,-(o*h+a)),m=-f*f+h*(h+2*l)+c;else h<=-_?(f=Math.max(0,-(-o*s+a)),h=f>0?-s:Math.min(Math.max(-s,-l),s),m=-f*f+h*(h+2*l)+c):h<=_?(f=0,h=Math.min(Math.max(-s,-l),s),m=h*(h+2*l)+c):(f=Math.max(0,-(o*s+a)),h=f>0?s:Math.min(Math.max(-s,-l),s),m=-f*f+h*(h+2*l)+c);else h=o>0?-s:s,f=Math.max(0,-(o*h+a)),m=-f*f+h*(h+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy(Xa).addScaledVector(Qs,h),m}intersectSphere(e,t){si.subVectors(e.center,this.origin);const i=si.dot(this.direction),r=si.dot(si)-i*i,s=e.radius*e.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,o,a,l;const c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,h=this.origin;return c>=0?(i=(e.min.x-h.x)*c,r=(e.max.x-h.x)*c):(i=(e.max.x-h.x)*c,r=(e.min.x-h.x)*c),u>=0?(s=(e.min.y-h.y)*u,o=(e.max.y-h.y)*u):(s=(e.max.y-h.y)*u,o=(e.min.y-h.y)*u),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),f>=0?(a=(e.min.z-h.z)*f,l=(e.max.z-h.z)*f):(a=(e.max.z-h.z)*f,l=(e.min.z-h.z)*f),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,si)!==null}intersectTriangle(e,t,i,r,s){$a.subVectors(t,e),eo.subVectors(i,e),qa.crossVectors($a,eo);let o=this.direction.dot(qa),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;yi.subVectors(this.origin,e);const l=a*this.direction.dot(eo.crossVectors(yi,eo));if(l<0)return null;const c=a*this.direction.dot($a.cross(yi));if(c<0||l+c>o)return null;const u=-a*yi.dot(qa);return u<0?null:this.at(u/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Mt{constructor(e,t,i,r,s,o,a,l,c,u,f,h,m,_,g,p){Mt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,c,u,f,h,m,_,g,p)}set(e,t,i,r,s,o,a,l,c,u,f,h,m,_,g,p){const d=this.elements;return d[0]=e,d[4]=t,d[8]=i,d[12]=r,d[1]=s,d[5]=o,d[9]=a,d[13]=l,d[2]=c,d[6]=u,d[10]=f,d[14]=h,d[3]=m,d[7]=_,d[11]=g,d[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Mt().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,r=1/xr.setFromMatrixColumn(e,0).length(),s=1/xr.setFromMatrixColumn(e,1).length(),o=1/xr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),f=Math.sin(s);if(e.order==="XYZ"){const h=o*u,m=o*f,_=a*u,g=a*f;t[0]=l*u,t[4]=-l*f,t[8]=c,t[1]=m+_*c,t[5]=h-g*c,t[9]=-a*l,t[2]=g-h*c,t[6]=_+m*c,t[10]=o*l}else if(e.order==="YXZ"){const h=l*u,m=l*f,_=c*u,g=c*f;t[0]=h+g*a,t[4]=_*a-m,t[8]=o*c,t[1]=o*f,t[5]=o*u,t[9]=-a,t[2]=m*a-_,t[6]=g+h*a,t[10]=o*l}else if(e.order==="ZXY"){const h=l*u,m=l*f,_=c*u,g=c*f;t[0]=h-g*a,t[4]=-o*f,t[8]=_+m*a,t[1]=m+_*a,t[5]=o*u,t[9]=g-h*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){const h=o*u,m=o*f,_=a*u,g=a*f;t[0]=l*u,t[4]=_*c-m,t[8]=h*c+g,t[1]=l*f,t[5]=g*c+h,t[9]=m*c-_,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){const h=o*l,m=o*c,_=a*l,g=a*c;t[0]=l*u,t[4]=g-h*f,t[8]=_*f+m,t[1]=f,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=m*f+_,t[10]=h-g*f}else if(e.order==="XZY"){const h=o*l,m=o*c,_=a*l,g=a*c;t[0]=l*u,t[4]=-f,t[8]=c*u,t[1]=h*f+g,t[5]=o*u,t[9]=m*f-_,t[2]=_*f-m,t[6]=a*u,t[10]=g*f+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(U0,e,I0)}lookAt(e,t,i){const r=this.elements;return cn.subVectors(e,t),cn.lengthSq()===0&&(cn.z=1),cn.normalize(),Ei.crossVectors(i,cn),Ei.lengthSq()===0&&(Math.abs(i.z)===1?cn.x+=1e-4:cn.z+=1e-4,cn.normalize(),Ei.crossVectors(i,cn)),Ei.normalize(),to.crossVectors(cn,Ei),r[0]=Ei.x,r[4]=to.x,r[8]=cn.x,r[1]=Ei.y,r[5]=to.y,r[9]=cn.y,r[2]=Ei.z,r[6]=to.z,r[10]=cn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],u=i[1],f=i[5],h=i[9],m=i[13],_=i[2],g=i[6],p=i[10],d=i[14],y=i[3],S=i[7],E=i[11],P=i[15],R=r[0],C=r[4],D=r[8],M=r[12],v=r[1],A=r[5],N=r[9],O=r[13],X=r[2],ne=r[6],W=r[10],I=r[14],B=r[3],ce=r[7],ue=r[11],he=r[15];return s[0]=o*R+a*v+l*X+c*B,s[4]=o*C+a*A+l*ne+c*ce,s[8]=o*D+a*N+l*W+c*ue,s[12]=o*M+a*O+l*I+c*he,s[1]=u*R+f*v+h*X+m*B,s[5]=u*C+f*A+h*ne+m*ce,s[9]=u*D+f*N+h*W+m*ue,s[13]=u*M+f*O+h*I+m*he,s[2]=_*R+g*v+p*X+d*B,s[6]=_*C+g*A+p*ne+d*ce,s[10]=_*D+g*N+p*W+d*ue,s[14]=_*M+g*O+p*I+d*he,s[3]=y*R+S*v+E*X+P*B,s[7]=y*C+S*A+E*ne+P*ce,s[11]=y*D+S*N+E*W+P*ue,s[15]=y*M+S*O+E*I+P*he,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],f=e[6],h=e[10],m=e[14],_=e[3],g=e[7],p=e[11],d=e[15];return _*(+s*l*f-r*c*f-s*a*h+i*c*h+r*a*m-i*l*m)+g*(+t*l*m-t*c*h+s*o*h-r*o*m+r*c*u-s*l*u)+p*(+t*c*f-t*a*m-s*o*f+i*o*m+s*a*u-i*c*u)+d*(-r*a*u-t*l*f+t*a*h+r*o*f-i*o*h+i*l*u)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],f=e[9],h=e[10],m=e[11],_=e[12],g=e[13],p=e[14],d=e[15],y=f*p*c-g*h*c+g*l*m-a*p*m-f*l*d+a*h*d,S=_*h*c-u*p*c-_*l*m+o*p*m+u*l*d-o*h*d,E=u*g*c-_*f*c+_*a*m-o*g*m-u*a*d+o*f*d,P=_*f*l-u*g*l-_*a*h+o*g*h+u*a*p-o*f*p,R=t*y+i*S+r*E+s*P;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const C=1/R;return e[0]=y*C,e[1]=(g*h*s-f*p*s-g*r*m+i*p*m+f*r*d-i*h*d)*C,e[2]=(a*p*s-g*l*s+g*r*c-i*p*c-a*r*d+i*l*d)*C,e[3]=(f*l*s-a*h*s-f*r*c+i*h*c+a*r*m-i*l*m)*C,e[4]=S*C,e[5]=(u*p*s-_*h*s+_*r*m-t*p*m-u*r*d+t*h*d)*C,e[6]=(_*l*s-o*p*s-_*r*c+t*p*c+o*r*d-t*l*d)*C,e[7]=(o*h*s-u*l*s+u*r*c-t*h*c-o*r*m+t*l*m)*C,e[8]=E*C,e[9]=(_*f*s-u*g*s-_*i*m+t*g*m+u*i*d-t*f*d)*C,e[10]=(o*g*s-_*a*s+_*i*c-t*g*c-o*i*d+t*a*d)*C,e[11]=(u*a*s-o*f*s-u*i*c+t*f*c+o*i*m-t*a*m)*C,e[12]=P*C,e[13]=(u*g*r-_*f*r+_*i*h-t*g*h-u*i*p+t*f*p)*C,e[14]=(_*a*r-o*g*r-_*i*l+t*g*l+o*i*p-t*a*p)*C,e[15]=(o*f*r-u*a*r+u*i*l-t*f*l-o*i*h+t*a*h)*C,this}scale(e){const t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),r=Math.sin(t),s=1-i,o=e.x,a=e.y,l=e.z,c=s*o,u=s*a;return this.set(c*o+i,c*a-r*l,c*l+r*a,0,c*a+r*l,u*a+i,u*l-r*o,0,c*l-r*a,u*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){const r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,u=o+o,f=a+a,h=s*c,m=s*u,_=s*f,g=o*u,p=o*f,d=a*f,y=l*c,S=l*u,E=l*f,P=i.x,R=i.y,C=i.z;return r[0]=(1-(g+d))*P,r[1]=(m+E)*P,r[2]=(_-S)*P,r[3]=0,r[4]=(m-E)*R,r[5]=(1-(h+d))*R,r[6]=(p+y)*R,r[7]=0,r[8]=(_+S)*C,r[9]=(p-y)*C,r[10]=(1-(h+g))*C,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){const r=this.elements;let s=xr.set(r[0],r[1],r[2]).length();const o=xr.set(r[4],r[5],r[6]).length(),a=xr.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],Nn.copy(this);const c=1/s,u=1/o,f=1/a;return Nn.elements[0]*=c,Nn.elements[1]*=c,Nn.elements[2]*=c,Nn.elements[4]*=u,Nn.elements[5]*=u,Nn.elements[6]*=u,Nn.elements[8]*=f,Nn.elements[9]*=f,Nn.elements[10]*=f,t.setFromRotationMatrix(Nn),i.x=s,i.y=o,i.z=a,this}makePerspective(e,t,i,r,s,o,a=mi){const l=this.elements,c=2*s/(t-e),u=2*s/(i-r),f=(t+e)/(t-e),h=(i+r)/(i-r);let m,_;if(a===mi)m=-(o+s)/(o-s),_=-2*o*s/(o-s);else if(a===jo)m=-o/(o-s),_=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=h,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,r,s,o,a=mi){const l=this.elements,c=1/(t-e),u=1/(i-r),f=1/(o-s),h=(t+e)*c,m=(i+r)*u;let _,g;if(a===mi)_=(o+s)*f,g=-2*f;else if(a===jo)_=s*f,g=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-h,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-m,l[2]=0,l[6]=0,l[10]=g,l[14]=-_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const xr=new Y,Nn=new Mt,U0=new Y(0,0,0),I0=new Y(1,1,1),Ei=new Y,to=new Y,cn=new Y,gf=new Mt,_f=new Bs;class vi{constructor(e=0,t=0,i=0,r=vi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],u=r[9],f=r[2],h=r[6],m=r[10];switch(t){case"XYZ":this._y=Math.asin(et(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-et(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(et(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,m),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-et(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,m),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(et(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-et(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return gf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(gf,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return _f.setFromEuler(this),this.setFromQuaternion(_f,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}vi.DEFAULT_ORDER="XYZ";class su{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let N0=0;const vf=new Y,Mr=new Bs,oi=new Mt,no=new Y,ls=new Y,F0=new Y,O0=new Bs,xf=new Y(1,0,0),Mf=new Y(0,1,0),Sf=new Y(0,0,1),yf={type:"added"},B0={type:"removed"},Sr={type:"childadded",child:null},Ya={type:"childremoved",child:null};class Qt extends Zr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:N0++}),this.uuid=Os(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Qt.DEFAULT_UP.clone();const e=new Y,t=new vi,i=new Bs,r=new Y(1,1,1);function s(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Mt},normalMatrix:{value:new Ke}}),this.matrix=new Mt,this.matrixWorld=new Mt,this.matrixAutoUpdate=Qt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Qt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new su,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Mr.setFromAxisAngle(e,t),this.quaternion.multiply(Mr),this}rotateOnWorldAxis(e,t){return Mr.setFromAxisAngle(e,t),this.quaternion.premultiply(Mr),this}rotateX(e){return this.rotateOnAxis(xf,e)}rotateY(e){return this.rotateOnAxis(Mf,e)}rotateZ(e){return this.rotateOnAxis(Sf,e)}translateOnAxis(e,t){return vf.copy(e).applyQuaternion(this.quaternion),this.position.add(vf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(xf,e)}translateY(e){return this.translateOnAxis(Mf,e)}translateZ(e){return this.translateOnAxis(Sf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(oi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?no.copy(e):no.set(e,t,i);const r=this.parent;this.updateWorldMatrix(!0,!1),ls.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?oi.lookAt(ls,no,this.up):oi.lookAt(no,ls,this.up),this.quaternion.setFromRotationMatrix(oi),r&&(oi.extractRotation(r.matrixWorld),Mr.setFromRotationMatrix(oi),this.quaternion.premultiply(Mr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(yf),Sr.child=e,this.dispatchEvent(Sr),Sr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(B0),Ya.child=e,this.dispatchEvent(Ya),Ya.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),oi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),oi.multiply(e.parent.matrixWorld)),e.applyMatrix4(oi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(yf),Sr.child=e,this.dispatchEvent(Sr),Sr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){const o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ls,e,F0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ls,O0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const f=l[c];s(e.shapes,f)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];r.animations.push(s(e.animations,l))}}if(t){const a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),f=o(e.shapes),h=o(e.skeletons),m=o(e.animations),_=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),f.length>0&&(i.shapes=f),h.length>0&&(i.skeletons=h),m.length>0&&(i.animations=m),_.length>0&&(i.nodes=_)}return i.object=r,i;function o(a){const l=[];for(const c in a){const u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}}Qt.DEFAULT_UP=new Y(0,1,0);Qt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Qt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Fn=new Y,ai=new Y,Ka=new Y,li=new Y,yr=new Y,Er=new Y,Ef=new Y,ja=new Y,Za=new Y,Ja=new Y,Qa=new wt,el=new wt,tl=new wt;class yn{constructor(e=new Y,t=new Y,i=new Y){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),Fn.subVectors(e,t),r.cross(Fn);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){Fn.subVectors(r,t),ai.subVectors(i,t),Ka.subVectors(e,t);const o=Fn.dot(Fn),a=Fn.dot(ai),l=Fn.dot(Ka),c=ai.dot(ai),u=ai.dot(Ka),f=o*c-a*a;if(f===0)return s.set(0,0,0),null;const h=1/f,m=(c*l-a*u)*h,_=(o*u-a*l)*h;return s.set(1-m-_,_,m)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,li)===null?!1:li.x>=0&&li.y>=0&&li.x+li.y<=1}static getInterpolation(e,t,i,r,s,o,a,l){return this.getBarycoord(e,t,i,r,li)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,li.x),l.addScaledVector(o,li.y),l.addScaledVector(a,li.z),l)}static getInterpolatedAttribute(e,t,i,r,s,o){return Qa.setScalar(0),el.setScalar(0),tl.setScalar(0),Qa.fromBufferAttribute(e,t),el.fromBufferAttribute(e,i),tl.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(Qa,s.x),o.addScaledVector(el,s.y),o.addScaledVector(tl,s.z),o}static isFrontFacing(e,t,i,r){return Fn.subVectors(i,t),ai.subVectors(e,t),Fn.cross(ai).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Fn.subVectors(this.c,this.b),ai.subVectors(this.a,this.b),Fn.cross(ai).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return yn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return yn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return yn.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return yn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return yn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,r=this.b,s=this.c;let o,a;yr.subVectors(r,i),Er.subVectors(s,i),ja.subVectors(e,i);const l=yr.dot(ja),c=Er.dot(ja);if(l<=0&&c<=0)return t.copy(i);Za.subVectors(e,r);const u=yr.dot(Za),f=Er.dot(Za);if(u>=0&&f<=u)return t.copy(r);const h=l*f-u*c;if(h<=0&&l>=0&&u<=0)return o=l/(l-u),t.copy(i).addScaledVector(yr,o);Ja.subVectors(e,s);const m=yr.dot(Ja),_=Er.dot(Ja);if(_>=0&&m<=_)return t.copy(s);const g=m*c-l*_;if(g<=0&&c>=0&&_<=0)return a=c/(c-_),t.copy(i).addScaledVector(Er,a);const p=u*_-m*f;if(p<=0&&f-u>=0&&m-_>=0)return Ef.subVectors(s,r),a=(f-u)/(f-u+(m-_)),t.copy(r).addScaledVector(Ef,a);const d=1/(p+g+h);return o=g*d,a=h*d,t.copy(i).addScaledVector(yr,o).addScaledVector(Er,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const ap={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},bi={h:0,s:0,l:0},io={h:0,s:0,l:0};function nl(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class Qe{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Mn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,st.toWorkingColorSpace(this,t),this}setRGB(e,t,i,r=st.workingColorSpace){return this.r=e,this.g=t,this.b=i,st.toWorkingColorSpace(this,r),this}setHSL(e,t,i,r=st.workingColorSpace){if(e=S0(e,1),t=et(t,0,1),i=et(i,0,1),t===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=nl(o,s,e+1/3),this.g=nl(o,s,e),this.b=nl(o,s,e-1/3)}return st.toWorkingColorSpace(this,r),this}setStyle(e,t=Mn){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Mn){const i=ap[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=gi(e.r),this.g=gi(e.g),this.b=gi(e.b),this}copyLinearToSRGB(e){return this.r=Fr(e.r),this.g=Fr(e.g),this.b=Fr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Mn){return st.fromWorkingColorSpace(Vt.copy(this),e),Math.round(et(Vt.r*255,0,255))*65536+Math.round(et(Vt.g*255,0,255))*256+Math.round(et(Vt.b*255,0,255))}getHexString(e=Mn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=st.workingColorSpace){st.fromWorkingColorSpace(Vt.copy(this),t);const i=Vt.r,r=Vt.g,s=Vt.b,o=Math.max(i,r,s),a=Math.min(i,r,s);let l,c;const u=(a+o)/2;if(a===o)l=0,c=0;else{const f=o-a;switch(c=u<=.5?f/(o+a):f/(2-o-a),o){case i:l=(r-s)/f+(r<s?6:0);break;case r:l=(s-i)/f+2;break;case s:l=(i-r)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=st.workingColorSpace){return st.fromWorkingColorSpace(Vt.copy(this),t),e.r=Vt.r,e.g=Vt.g,e.b=Vt.b,e}getStyle(e=Mn){st.fromWorkingColorSpace(Vt.copy(this),e);const t=Vt.r,i=Vt.g,r=Vt.b;return e!==Mn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(bi),this.setHSL(bi.h+e,bi.s+t,bi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(bi),e.getHSL(io);const i=ka(bi.h,io.h,t),r=ka(bi.s,io.s,t),s=ka(bi.l,io.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Vt=new Qe;Qe.NAMES=ap;let k0=0;class Jr extends Zr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:k0++}),this.uuid=Os(),this.name="",this.type="Material",this.blending=Ir,this.side=Oi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ul,this.blendDst=Il,this.blendEquation=Qi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Qe(0,0,0),this.blendAlpha=0,this.depthFunc=zr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=cf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=pr,this.stencilZFail=pr,this.stencilZPass=pr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Ir&&(i.blending=this.blending),this.side!==Oi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Ul&&(i.blendSrc=this.blendSrc),this.blendDst!==Il&&(i.blendDst=this.blendDst),this.blendEquation!==Qi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==zr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==cf&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==pr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==pr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==pr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const o=[];for(const a in s){const l=s[a];delete l.metadata,o.push(l)}return o}if(t){const s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Pr extends Jr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vi,this.combine=Xh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Ct=new Y,ro=new dt;let z0=0;class nn{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:z0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=uf,this.updateRanges=[],this.gpuType=pi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)ro.fromBufferAttribute(this,t),ro.applyMatrix3(e),this.setXY(t,ro.x,ro.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Ct.fromBufferAttribute(this,t),Ct.applyMatrix3(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Ct.fromBufferAttribute(this,t),Ct.applyMatrix4(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Ct.fromBufferAttribute(this,t),Ct.applyNormalMatrix(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Ct.fromBufferAttribute(this,t),Ct.transformDirection(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=ss(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=tn(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ss(t,this.array)),t}setX(e,t){return this.normalized&&(t=tn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ss(t,this.array)),t}setY(e,t){return this.normalized&&(t=tn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ss(t,this.array)),t}setZ(e,t){return this.normalized&&(t=tn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ss(t,this.array)),t}setW(e,t){return this.normalized&&(t=tn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=tn(t,this.array),i=tn(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=tn(t,this.array),i=tn(i,this.array),r=tn(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=tn(t,this.array),i=tn(i,this.array),r=tn(r,this.array),s=tn(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==uf&&(e.usage=this.usage),e}}class lp extends nn{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class cp extends nn{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class Wt extends nn{constructor(e,t,i){super(new Float32Array(e),t,i)}}let H0=0;const xn=new Mt,il=new Qt,br=new Y,un=new ks,cs=new ks,Nt=new Y;class gn extends Zr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:H0++}),this.uuid=Os(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(rp(e)?cp:lp)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new Ke().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return xn.makeRotationFromQuaternion(e),this.applyMatrix4(xn),this}rotateX(e){return xn.makeRotationX(e),this.applyMatrix4(xn),this}rotateY(e){return xn.makeRotationY(e),this.applyMatrix4(xn),this}rotateZ(e){return xn.makeRotationZ(e),this.applyMatrix4(xn),this}translate(e,t,i){return xn.makeTranslation(e,t,i),this.applyMatrix4(xn),this}scale(e,t,i){return xn.makeScale(e,t,i),this.applyMatrix4(xn),this}lookAt(e){return il.lookAt(e),il.updateMatrix(),this.applyMatrix4(il.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(br).negate(),this.translate(br.x,br.y,br.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Wt(i,3))}else{const i=Math.min(e.length,t.count);for(let r=0;r<i;r++){const s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ks);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Y(-1/0,-1/0,-1/0),new Y(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){const s=t[i];un.setFromBufferAttribute(s),this.morphTargetsRelative?(Nt.addVectors(this.boundingBox.min,un.min),this.boundingBox.expandByPoint(Nt),Nt.addVectors(this.boundingBox.max,un.max),this.boundingBox.expandByPoint(Nt)):(this.boundingBox.expandByPoint(un.min),this.boundingBox.expandByPoint(un.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new zs);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Y,1/0);return}if(e){const i=this.boundingSphere.center;if(un.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){const a=t[s];cs.setFromBufferAttribute(a),this.morphTargetsRelative?(Nt.addVectors(un.min,cs.min),un.expandByPoint(Nt),Nt.addVectors(un.max,cs.max),un.expandByPoint(Nt)):(un.expandByPoint(cs.min),un.expandByPoint(cs.max))}un.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)Nt.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(Nt));if(t)for(let s=0,o=t.length;s<o;s++){const a=t[s],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Nt.fromBufferAttribute(a,c),l&&(br.fromBufferAttribute(e,c),Nt.add(br)),r=Math.max(r,i.distanceToSquared(Nt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new nn(new Float32Array(4*i.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let D=0;D<i.count;D++)a[D]=new Y,l[D]=new Y;const c=new Y,u=new Y,f=new Y,h=new dt,m=new dt,_=new dt,g=new Y,p=new Y;function d(D,M,v){c.fromBufferAttribute(i,D),u.fromBufferAttribute(i,M),f.fromBufferAttribute(i,v),h.fromBufferAttribute(s,D),m.fromBufferAttribute(s,M),_.fromBufferAttribute(s,v),u.sub(c),f.sub(c),m.sub(h),_.sub(h);const A=1/(m.x*_.y-_.x*m.y);isFinite(A)&&(g.copy(u).multiplyScalar(_.y).addScaledVector(f,-m.y).multiplyScalar(A),p.copy(f).multiplyScalar(m.x).addScaledVector(u,-_.x).multiplyScalar(A),a[D].add(g),a[M].add(g),a[v].add(g),l[D].add(p),l[M].add(p),l[v].add(p))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let D=0,M=y.length;D<M;++D){const v=y[D],A=v.start,N=v.count;for(let O=A,X=A+N;O<X;O+=3)d(e.getX(O+0),e.getX(O+1),e.getX(O+2))}const S=new Y,E=new Y,P=new Y,R=new Y;function C(D){P.fromBufferAttribute(r,D),R.copy(P);const M=a[D];S.copy(M),S.sub(P.multiplyScalar(P.dot(M))).normalize(),E.crossVectors(R,M);const A=E.dot(l[D])<0?-1:1;o.setXYZW(D,S.x,S.y,S.z,A)}for(let D=0,M=y.length;D<M;++D){const v=y[D],A=v.start,N=v.count;for(let O=A,X=A+N;O<X;O+=3)C(e.getX(O+0)),C(e.getX(O+1)),C(e.getX(O+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new nn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let h=0,m=i.count;h<m;h++)i.setXYZ(h,0,0,0);const r=new Y,s=new Y,o=new Y,a=new Y,l=new Y,c=new Y,u=new Y,f=new Y;if(e)for(let h=0,m=e.count;h<m;h+=3){const _=e.getX(h+0),g=e.getX(h+1),p=e.getX(h+2);r.fromBufferAttribute(t,_),s.fromBufferAttribute(t,g),o.fromBufferAttribute(t,p),u.subVectors(o,s),f.subVectors(r,s),u.cross(f),a.fromBufferAttribute(i,_),l.fromBufferAttribute(i,g),c.fromBufferAttribute(i,p),a.add(u),l.add(u),c.add(u),i.setXYZ(_,a.x,a.y,a.z),i.setXYZ(g,l.x,l.y,l.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let h=0,m=t.count;h<m;h+=3)r.fromBufferAttribute(t,h+0),s.fromBufferAttribute(t,h+1),o.fromBufferAttribute(t,h+2),u.subVectors(o,s),f.subVectors(r,s),u.cross(f),i.setXYZ(h+0,u.x,u.y,u.z),i.setXYZ(h+1,u.x,u.y,u.z),i.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Nt.fromBufferAttribute(e,t),Nt.normalize(),e.setXYZ(t,Nt.x,Nt.y,Nt.z)}toNonIndexed(){function e(a,l){const c=a.array,u=a.itemSize,f=a.normalized,h=new c.constructor(l.length*u);let m=0,_=0;for(let g=0,p=l.length;g<p;g++){a.isInterleavedBufferAttribute?m=l[g]*a.data.stride+a.offset:m=l[g]*u;for(let d=0;d<u;d++)h[_++]=c[m++]}return new nn(h,u,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new gn,i=this.index.array,r=this.attributes;for(const a in r){const l=r[a],c=e(l,i);t.setAttribute(a,c)}const s=this.morphAttributes;for(const a in s){const l=[],c=s[a];for(let u=0,f=c.length;u<f;u++){const h=c[u],m=e(h,i);l.push(m)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let f=0,h=c.length;f<h;f++){const m=c[f];u.push(m.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone(t));const r=e.attributes;for(const c in r){const u=r[c];this.setAttribute(c,u.clone(t))}const s=e.morphAttributes;for(const c in s){const u=[],f=s[c];for(let h=0,m=f.length;h<m;h++)u.push(f[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let c=0,u=o.length;c<u;c++){const f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const bf=new Mt,Wi=new Sa,so=new zs,Tf=new Y,oo=new Y,ao=new Y,lo=new Y,rl=new Y,co=new Y,wf=new Y,uo=new Y;class jt extends Qt{constructor(e=new gn,t=new Pr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(r,e);const a=this.morphTargetInfluences;if(s&&a){co.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const u=a[l],f=s[l];u!==0&&(rl.fromBufferAttribute(f,e),o?co.addScaledVector(rl,u):co.addScaledVector(rl.sub(t),u))}t.add(co)}return t}raycast(e,t){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),so.copy(i.boundingSphere),so.applyMatrix4(s),Wi.copy(e.ray).recast(e.near),!(so.containsPoint(Wi.origin)===!1&&(Wi.intersectSphere(so,Tf)===null||Wi.origin.distanceToSquared(Tf)>(e.far-e.near)**2))&&(bf.copy(s).invert(),Wi.copy(e.ray).applyMatrix4(bf),!(i.boundingBox!==null&&Wi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Wi)))}_computeIntersections(e,t,i){let r;const s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,f=s.attributes.normal,h=s.groups,m=s.drawRange;if(a!==null)if(Array.isArray(o))for(let _=0,g=h.length;_<g;_++){const p=h[_],d=o[p.materialIndex],y=Math.max(p.start,m.start),S=Math.min(a.count,Math.min(p.start+p.count,m.start+m.count));for(let E=y,P=S;E<P;E+=3){const R=a.getX(E),C=a.getX(E+1),D=a.getX(E+2);r=fo(this,d,e,i,c,u,f,R,C,D),r&&(r.faceIndex=Math.floor(E/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{const _=Math.max(0,m.start),g=Math.min(a.count,m.start+m.count);for(let p=_,d=g;p<d;p+=3){const y=a.getX(p),S=a.getX(p+1),E=a.getX(p+2);r=fo(this,o,e,i,c,u,f,y,S,E),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let _=0,g=h.length;_<g;_++){const p=h[_],d=o[p.materialIndex],y=Math.max(p.start,m.start),S=Math.min(l.count,Math.min(p.start+p.count,m.start+m.count));for(let E=y,P=S;E<P;E+=3){const R=E,C=E+1,D=E+2;r=fo(this,d,e,i,c,u,f,R,C,D),r&&(r.faceIndex=Math.floor(E/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{const _=Math.max(0,m.start),g=Math.min(l.count,m.start+m.count);for(let p=_,d=g;p<d;p+=3){const y=p,S=p+1,E=p+2;r=fo(this,o,e,i,c,u,f,y,S,E),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}}}function V0(n,e,t,i,r,s,o,a){let l;if(e.side===an?l=i.intersectTriangle(o,s,r,!0,a):l=i.intersectTriangle(r,s,o,e.side===Oi,a),l===null)return null;uo.copy(a),uo.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(uo);return c<t.near||c>t.far?null:{distance:c,point:uo.clone(),object:n}}function fo(n,e,t,i,r,s,o,a,l,c){n.getVertexPosition(a,oo),n.getVertexPosition(l,ao),n.getVertexPosition(c,lo);const u=V0(n,e,t,i,oo,ao,lo,wf);if(u){const f=new Y;yn.getBarycoord(wf,oo,ao,lo,f),r&&(u.uv=yn.getInterpolatedAttribute(r,a,l,c,f,new dt)),s&&(u.uv1=yn.getInterpolatedAttribute(s,a,l,c,f,new dt)),o&&(u.normal=yn.getInterpolatedAttribute(o,a,l,c,f,new Y),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const h={a,b:l,c,normal:new Y,materialIndex:0};yn.getNormal(oo,ao,lo,h.normal),u.face=h,u.barycoord=f}return u}class Hs extends gn{constructor(e=1,t=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const l=[],c=[],u=[],f=[];let h=0,m=0;_("z","y","x",-1,-1,i,t,e,o,s,0),_("z","y","x",1,-1,i,t,-e,o,s,1),_("x","z","y",1,1,e,i,t,r,o,2),_("x","z","y",1,-1,e,i,-t,r,o,3),_("x","y","z",1,-1,e,t,i,r,s,4),_("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new Wt(c,3)),this.setAttribute("normal",new Wt(u,3)),this.setAttribute("uv",new Wt(f,2));function _(g,p,d,y,S,E,P,R,C,D,M){const v=E/C,A=P/D,N=E/2,O=P/2,X=R/2,ne=C+1,W=D+1;let I=0,B=0;const ce=new Y;for(let ue=0;ue<W;ue++){const he=ue*A-O;for(let Le=0;Le<ne;Le++){const He=Le*v-N;ce[g]=He*y,ce[p]=he*S,ce[d]=X,c.push(ce.x,ce.y,ce.z),ce[g]=0,ce[p]=0,ce[d]=R>0?1:-1,u.push(ce.x,ce.y,ce.z),f.push(Le/C),f.push(1-ue/D),I+=1}}for(let ue=0;ue<D;ue++)for(let he=0;he<C;he++){const Le=h+he+ne*ue,He=h+he+ne*(ue+1),ee=h+(he+1)+ne*(ue+1),K=h+(he+1)+ne*ue;l.push(Le,He,K),l.push(He,ee,K),B+=6}a.addGroup(m,B,M),m+=B,h+=I}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Hs(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function $r(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function qt(n){const e={};for(let t=0;t<n.length;t++){const i=$r(n[t]);for(const r in i)e[r]=i[r]}return e}function G0(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function up(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:st.workingColorSpace}const W0={clone:$r,merge:qt};var X0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,$0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Rn extends Jr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=X0,this.fragmentShader=$0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=$r(e.uniforms),this.uniformsGroups=G0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class fp extends Qt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Mt,this.projectionMatrix=new Mt,this.projectionMatrixInverse=new Mt,this.coordinateSystem=mi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Ti=new Y,Af=new dt,Rf=new dt;class Sn extends fp{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=_c*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Lo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return _c*2*Math.atan(Math.tan(Lo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Ti.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ti.x,Ti.y).multiplyScalar(-e/Ti.z),Ti.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ti.x,Ti.y).multiplyScalar(-e/Ti.z)}getViewSize(e,t){return this.getViewBounds(e,Af,Rf),t.subVectors(Rf,Af)}setViewOffset(e,t,i,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Lo*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*i/c,r*=o.width/l,i*=o.height/c}const a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Tr=-90,wr=1;class q0 extends Qt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new Sn(Tr,wr,e,t);r.layers=this.layers,this.add(r);const s=new Sn(Tr,wr,e,t);s.layers=this.layers,this.add(s);const o=new Sn(Tr,wr,e,t);o.layers=this.layers,this.add(o);const a=new Sn(Tr,wr,e,t);a.layers=this.layers,this.add(a);const l=new Sn(Tr,wr,e,t);l.layers=this.layers,this.add(l);const c=new Sn(Tr,wr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,r,s,o,a,l]=t;for(const c of t)this.remove(c);if(e===mi)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===jo)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,l,c,u]=this.children,f=e.getRenderTarget(),h=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;const g=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,s),e.setRenderTarget(i,1,r),e.render(t,o),e.setRenderTarget(i,2,r),e.render(t,a),e.setRenderTarget(i,3,r),e.render(t,l),e.setRenderTarget(i,4,r),e.render(t,c),i.texture.generateMipmaps=g,e.setRenderTarget(i,5,r),e.render(t,u),e.setRenderTarget(f,h,m),e.xr.enabled=_,i.texture.needsPMREMUpdate=!0}}class dp extends Jt{constructor(e,t,i,r,s,o,a,l,c,u){e=e!==void 0?e:[],t=t!==void 0?t:Hr,super(e,t,i,r,s,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Y0 extends lr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new dp(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:bn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Hs(5,5,5),s=new Rn({name:"CubemapFromEquirect",uniforms:$r(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:an,blending:Ii});s.uniforms.tEquirect.value=t;const o=new jt(r,s),a=t.minFilter;return t.minFilter===ir&&(t.minFilter=bn),new q0(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,i,r){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(s)}}class Lr extends Qt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const K0={type:"move"};class sl{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Lr,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Lr,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Y,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Y),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Lr,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Y,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Y),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(const g of e.hand.values()){const p=t.getJointPose(g,i),d=this._getHandJoint(c,g);p!==null&&(d.matrix.fromArray(p.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=p.radius),d.visible=p!==null}const u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],h=u.position.distanceTo(f.position),m=.02,_=.005;c.inputState.pinching&&h>m+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=m-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(K0)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new Lr;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}class Cf extends Qt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new vi,this.environmentIntensity=1,this.environmentRotation=new vi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class j0 extends Jt{constructor(e=null,t=1,i=1,r,s,o,a,l,c=pn,u=pn,f,h){super(null,o,a,l,c,u,r,s,f,h),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const ol=new Y,Z0=new Y,J0=new Ke;class ji{constructor(e=new Y(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const r=ol.subVectors(i,t).cross(Z0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(ol),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||J0.getNormalMatrix(e),r=this.coplanarPoint(ol).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Xi=new zs,ho=new Y;class hp{constructor(e=new ji,t=new ji,i=new ji,r=new ji,s=new ji,o=new ji){this.planes=[e,t,i,r,s,o]}set(e,t,i,r,s,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=mi){const i=this.planes,r=e.elements,s=r[0],o=r[1],a=r[2],l=r[3],c=r[4],u=r[5],f=r[6],h=r[7],m=r[8],_=r[9],g=r[10],p=r[11],d=r[12],y=r[13],S=r[14],E=r[15];if(i[0].setComponents(l-s,h-c,p-m,E-d).normalize(),i[1].setComponents(l+s,h+c,p+m,E+d).normalize(),i[2].setComponents(l+o,h+u,p+_,E+y).normalize(),i[3].setComponents(l-o,h-u,p-_,E-y).normalize(),i[4].setComponents(l-a,h-f,p-g,E-S).normalize(),t===mi)i[5].setComponents(l+a,h+f,p+g,E+S).normalize();else if(t===jo)i[5].setComponents(a,f,g,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Xi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Xi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Xi)}intersectsSprite(e){return Xi.center.set(0,0,0),Xi.radius=.7071067811865476,Xi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Xi)}intersectsSphere(e){const t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const r=t[i];if(ho.x=r.normal.x>0?e.max.x:e.min.x,ho.y=r.normal.y>0?e.max.y:e.min.y,ho.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(ho)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class pp extends Jr{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Qe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Jo=new Y,Qo=new Y,Pf=new Mt,us=new Sa,po=new zs,al=new Y,Lf=new Y;class Q0 extends Qt{constructor(e=new gn,t=new pp){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[0];for(let r=1,s=t.count;r<s;r++)Jo.fromBufferAttribute(t,r-1),Qo.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=Jo.distanceTo(Qo);e.setAttribute("lineDistance",new Wt(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const i=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),po.copy(i.boundingSphere),po.applyMatrix4(r),po.radius+=s,e.ray.intersectsSphere(po)===!1)return;Pf.copy(r).invert(),us.copy(e.ray).applyMatrix4(Pf);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=i.index,h=i.attributes.position;if(u!==null){const m=Math.max(0,o.start),_=Math.min(u.count,o.start+o.count);for(let g=m,p=_-1;g<p;g+=c){const d=u.getX(g),y=u.getX(g+1),S=mo(this,e,us,l,d,y,g);S&&t.push(S)}if(this.isLineLoop){const g=u.getX(_-1),p=u.getX(m),d=mo(this,e,us,l,g,p,_-1);d&&t.push(d)}}else{const m=Math.max(0,o.start),_=Math.min(h.count,o.start+o.count);for(let g=m,p=_-1;g<p;g+=c){const d=mo(this,e,us,l,g,g+1,g);d&&t.push(d)}if(this.isLineLoop){const g=mo(this,e,us,l,_-1,m,_-1);g&&t.push(g)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function mo(n,e,t,i,r,s,o){const a=n.geometry.attributes.position;if(Jo.fromBufferAttribute(a,r),Qo.fromBufferAttribute(a,s),t.distanceSqToSegment(Jo,Qo,al,Lf)>i)return;al.applyMatrix4(n.matrixWorld);const c=e.ray.origin.distanceTo(al);if(!(c<e.near||c>e.far))return{distance:c,point:Lf.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}const Df=new Y,Uf=new Y;class If extends Q0{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[];for(let r=0,s=t.count;r<s;r+=2)Df.fromBufferAttribute(t,r),Uf.fromBufferAttribute(t,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+Df.distanceTo(Uf);e.setAttribute("lineDistance",new Wt(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class ex extends Jr{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Qe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Nf=new Mt,vc=new Sa,go=new zs,_o=new Y;class tx extends Qt{constructor(e=new gn,t=new ex){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const i=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),go.copy(i.boundingSphere),go.applyMatrix4(r),go.radius+=s,e.ray.intersectsSphere(go)===!1)return;Nf.copy(r).invert(),vc.copy(e.ray).applyMatrix4(Nf);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,f=i.attributes.position;if(c!==null){const h=Math.max(0,o.start),m=Math.min(c.count,o.start+o.count);for(let _=h,g=m;_<g;_++){const p=c.getX(_);_o.fromBufferAttribute(f,p),Ff(_o,p,l,r,e,t,this)}}else{const h=Math.max(0,o.start),m=Math.min(f.count,o.start+o.count);for(let _=h,g=m;_<g;_++)_o.fromBufferAttribute(f,_),Ff(_o,_,l,r,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function Ff(n,e,t,i,r,s,o){const a=vc.distanceSqToPoint(n);if(a<t){const l=new Y;vc.closestPointToPoint(n,l),l.applyMatrix4(i);const c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class mp extends Jt{constructor(e,t,i,r,s,o,a,l,c,u=Nr){if(u!==Nr&&u!==Wr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&u===Nr&&(i=ar),i===void 0&&u===Wr&&(i=Gr),super(null,r,s,o,a,l,u,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:pn,this.minFilter=l!==void 0?l:pn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const vo=new Y,xo=new Y,ll=new Y,Mo=new yn;class nx extends gn{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){const r=Math.pow(10,4),s=Math.cos(Lo*t),o=e.getIndex(),a=e.getAttribute("position"),l=o?o.count:a.count,c=[0,0,0],u=["a","b","c"],f=new Array(3),h={},m=[];for(let _=0;_<l;_+=3){o?(c[0]=o.getX(_),c[1]=o.getX(_+1),c[2]=o.getX(_+2)):(c[0]=_,c[1]=_+1,c[2]=_+2);const{a:g,b:p,c:d}=Mo;if(g.fromBufferAttribute(a,c[0]),p.fromBufferAttribute(a,c[1]),d.fromBufferAttribute(a,c[2]),Mo.getNormal(ll),f[0]=`${Math.round(g.x*r)},${Math.round(g.y*r)},${Math.round(g.z*r)}`,f[1]=`${Math.round(p.x*r)},${Math.round(p.y*r)},${Math.round(p.z*r)}`,f[2]=`${Math.round(d.x*r)},${Math.round(d.y*r)},${Math.round(d.z*r)}`,!(f[0]===f[1]||f[1]===f[2]||f[2]===f[0]))for(let y=0;y<3;y++){const S=(y+1)%3,E=f[y],P=f[S],R=Mo[u[y]],C=Mo[u[S]],D=`${E}_${P}`,M=`${P}_${E}`;M in h&&h[M]?(ll.dot(h[M].normal)<=s&&(m.push(R.x,R.y,R.z),m.push(C.x,C.y,C.z)),h[M]=null):D in h||(h[D]={index0:c[y],index1:c[S],normal:ll.clone()})}}for(const _ in h)if(h[_]){const{index0:g,index1:p}=h[_];vo.fromBufferAttribute(a,g),xo.fromBufferAttribute(a,p),m.push(vo.x,vo.y,vo.z),m.push(xo.x,xo.y,xo.z)}this.setAttribute("position",new Wt(m,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}}class cr extends gn{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};const s=e/2,o=t/2,a=Math.floor(i),l=Math.floor(r),c=a+1,u=l+1,f=e/a,h=t/l,m=[],_=[],g=[],p=[];for(let d=0;d<u;d++){const y=d*h-o;for(let S=0;S<c;S++){const E=S*f-s;_.push(E,-y,0),g.push(0,0,1),p.push(S/a),p.push(1-d/l)}}for(let d=0;d<l;d++)for(let y=0;y<a;y++){const S=y+c*d,E=y+c*(d+1),P=y+1+c*(d+1),R=y+1+c*d;m.push(S,E,R),m.push(E,P,R)}this.setIndex(m),this.setAttribute("position",new Wt(_,3)),this.setAttribute("normal",new Wt(g,3)),this.setAttribute("uv",new Wt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new cr(e.width,e.height,e.widthSegments,e.heightSegments)}}class ou extends gn{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(o+a,Math.PI);let c=0;const u=[],f=new Y,h=new Y,m=[],_=[],g=[],p=[];for(let d=0;d<=i;d++){const y=[],S=d/i;let E=0;d===0&&o===0?E=.5/t:d===i&&l===Math.PI&&(E=-.5/t);for(let P=0;P<=t;P++){const R=P/t;f.x=-e*Math.cos(r+R*s)*Math.sin(o+S*a),f.y=e*Math.cos(o+S*a),f.z=e*Math.sin(r+R*s)*Math.sin(o+S*a),_.push(f.x,f.y,f.z),h.copy(f).normalize(),g.push(h.x,h.y,h.z),p.push(R+E,1-S),y.push(c++)}u.push(y)}for(let d=0;d<i;d++)for(let y=0;y<t;y++){const S=u[d][y+1],E=u[d][y],P=u[d+1][y],R=u[d+1][y+1];(d!==0||o>0)&&m.push(S,E,R),(d!==i-1||l<Math.PI)&&m.push(E,P,R)}this.setIndex(m),this.setAttribute("position",new Wt(_,3)),this.setAttribute("normal",new Wt(g,3)),this.setAttribute("uv",new Wt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ou(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class ix extends Jr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=u0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class rx extends Jr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class gp extends fp{constructor(e=-1,t=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,o=i+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class sx extends Sn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e,this.index=0}}class ox{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Of(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=Of();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function Of(){return performance.now()}const Bf=new Mt;class ax{constructor(e,t,i=0,r=1/0){this.ray=new Sa(e,t),this.near=i,this.far=r,this.camera=null,this.layers=new su,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Bf.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Bf),this}intersectObject(e,t=!0,i=[]){return xc(e,this,i,t),i.sort(kf),i}intersectObjects(e,t=!0,i=[]){for(let r=0,s=e.length;r<s;r++)xc(e[r],this,i,t);return i.sort(kf),i}}function kf(n,e){return n.distance-e.distance}function xc(n,e,t,i){let r=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(r=!1),r===!0&&i===!0){const s=n.children;for(let o=0,a=s.length;o<a;o++)xc(s[o],e,t,!0)}}function zf(n,e,t,i){const r=lx(i);switch(t){case jh:return n*e;case Jh:return n*e;case Qh:return n*e*2;case ep:return n*e/r.components*r.byteLength;case nu:return n*e/r.components*r.byteLength;case tp:return n*e*2/r.components*r.byteLength;case iu:return n*e*2/r.components*r.byteLength;case Zh:return n*e*3/r.components*r.byteLength;case Tn:return n*e*4/r.components*r.byteLength;case ru:return n*e*4/r.components*r.byteLength;case wo:case Ao:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Ro:case Co:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case $l:case Yl:return Math.max(n,16)*Math.max(e,8)/4;case Xl:case ql:return Math.max(n,8)*Math.max(e,8)/2;case Kl:case jl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Zl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Jl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ql:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case ec:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case tc:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case nc:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case ic:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case rc:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case sc:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case oc:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case ac:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case lc:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case cc:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case uc:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case fc:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Po:case dc:case hc:return Math.ceil(n/4)*Math.ceil(e/4)*16;case np:case pc:return Math.ceil(n/4)*Math.ceil(e/4)*8;case mc:case gc:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function lx(n){switch(n){case _i:case qh:return{byteLength:1,components:1};case Us:case Yh:case Fs:return{byteLength:2,components:1};case eu:case tu:return{byteLength:2,components:4};case ar:case Qc:case pi:return{byteLength:4,components:1};case Kh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Jc}}));typeof window!="undefined"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Jc);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function _p(){let n=null,e=!1,t=null,i=null;function r(s,o){t(s,o),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function cx(n){const e=new WeakMap;function t(a,l){const c=a.array,u=a.usage,f=c.byteLength,h=n.createBuffer();n.bindBuffer(l,h),n.bufferData(l,c,u),a.onUploadCallback();let m;if(c instanceof Float32Array)m=n.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?m=n.HALF_FLOAT:m=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=n.SHORT;else if(c instanceof Uint32Array)m=n.UNSIGNED_INT;else if(c instanceof Int32Array)m=n.INT;else if(c instanceof Int8Array)m=n.BYTE;else if(c instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function i(a,l,c){const u=l.array,f=l.updateRanges;if(n.bindBuffer(c,a),f.length===0)n.bufferSubData(c,0,u);else{f.sort((m,_)=>m.start-_.start);let h=0;for(let m=1;m<f.length;m++){const _=f[h],g=f[m];g.start<=_.start+_.count+1?_.count=Math.max(_.count,g.start+g.count-_.start):(++h,f[h]=g)}f.length=h+1;for(let m=0,_=f.length;m<_;m++){const g=f[m];n.bufferSubData(c,g.start*u.BYTES_PER_ELEMENT,u,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}var ux=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,fx=`#ifdef USE_ALPHAHASH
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
#endif`,dx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,hx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,px=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,mx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,gx=`#ifdef USE_AOMAP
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
#endif`,_x=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,vx=`#ifdef USE_BATCHING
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
#endif`,xx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Mx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Sx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,yx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ex=`#ifdef USE_IRIDESCENCE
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
#endif`,bx=`#ifdef USE_BUMPMAP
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
#endif`,Tx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,wx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ax=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Rx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Cx=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Px=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Lx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Dx=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Ux=`#define PI 3.141592653589793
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
} // validated`,Ix=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Nx=`vec3 transformedNormal = objectNormal;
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
#endif`,Fx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ox=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Bx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,kx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,zx="gl_FragColor = linearToOutputTexel( gl_FragColor );",Hx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Vx=`#ifdef USE_ENVMAP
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
#endif`,Gx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Wx=`#ifdef USE_ENVMAP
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
#endif`,Xx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,$x=`#ifdef USE_ENVMAP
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
#endif`,qx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Yx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Kx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,jx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Zx=`#ifdef USE_GRADIENTMAP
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
}`,Jx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Qx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,eM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,tM=`uniform bool receiveShadow;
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
#endif`,nM=`#ifdef USE_ENVMAP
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
#endif`,iM=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,rM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,sM=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,oM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,aM=`PhysicalMaterial material;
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
#endif`,lM=`struct PhysicalMaterial {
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
}`,cM=`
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
#endif`,uM=`#if defined( RE_IndirectDiffuse )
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
#endif`,fM=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,dM=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,hM=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,pM=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,mM=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,gM=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,_M=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,vM=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,xM=`#if defined( USE_POINTS_UV )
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
#endif`,MM=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,SM=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,yM=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,EM=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,bM=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,TM=`#ifdef USE_MORPHTARGETS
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
#endif`,wM=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,AM=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,RM=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,CM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,PM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,LM=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,DM=`#ifdef USE_NORMALMAP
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
#endif`,UM=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,IM=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,NM=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,FM=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,OM=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,BM=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,kM=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,zM=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,HM=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,VM=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,GM=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,WM=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,XM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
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
#endif`,$M=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,qM=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,YM=`float getShadowMask() {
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
}`,KM=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,jM=`#ifdef USE_SKINNING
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
#endif`,ZM=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,JM=`#ifdef USE_SKINNING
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
#endif`,QM=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,eS=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tS=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,nS=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,iS=`#ifdef USE_TRANSMISSION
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
#endif`,rS=`#ifdef USE_TRANSMISSION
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
#endif`,sS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,oS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,aS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lS=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const cS=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,uS=`uniform sampler2D t2D;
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
}`,fS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,dS=`#ifdef ENVMAP_TYPE_CUBE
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
}`,hS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,pS=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mS=`#include <common>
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
}`,gS=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,_S=`#define DISTANCE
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
}`,vS=`#define DISTANCE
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
}`,xS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,MS=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,SS=`uniform float scale;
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
}`,yS=`uniform vec3 diffuse;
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
}`,ES=`#include <common>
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
}`,bS=`uniform vec3 diffuse;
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
}`,TS=`#define LAMBERT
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
}`,wS=`#define LAMBERT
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
}`,AS=`#define MATCAP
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
}`,RS=`#define MATCAP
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
}`,CS=`#define NORMAL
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
}`,PS=`#define NORMAL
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
}`,LS=`#define PHONG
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
}`,DS=`#define PHONG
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
}`,US=`#define STANDARD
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
}`,IS=`#define STANDARD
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
}`,NS=`#define TOON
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
}`,FS=`#define TOON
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
}`,OS=`uniform float size;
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
}`,BS=`uniform vec3 diffuse;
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
}`,kS=`#include <common>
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
}`,zS=`uniform vec3 color;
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
}`,HS=`uniform float rotation;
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
}`,VS=`uniform vec3 diffuse;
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
}`,je={alphahash_fragment:ux,alphahash_pars_fragment:fx,alphamap_fragment:dx,alphamap_pars_fragment:hx,alphatest_fragment:px,alphatest_pars_fragment:mx,aomap_fragment:gx,aomap_pars_fragment:_x,batching_pars_vertex:vx,batching_vertex:xx,begin_vertex:Mx,beginnormal_vertex:Sx,bsdfs:yx,iridescence_fragment:Ex,bumpmap_pars_fragment:bx,clipping_planes_fragment:Tx,clipping_planes_pars_fragment:wx,clipping_planes_pars_vertex:Ax,clipping_planes_vertex:Rx,color_fragment:Cx,color_pars_fragment:Px,color_pars_vertex:Lx,color_vertex:Dx,common:Ux,cube_uv_reflection_fragment:Ix,defaultnormal_vertex:Nx,displacementmap_pars_vertex:Fx,displacementmap_vertex:Ox,emissivemap_fragment:Bx,emissivemap_pars_fragment:kx,colorspace_fragment:zx,colorspace_pars_fragment:Hx,envmap_fragment:Vx,envmap_common_pars_fragment:Gx,envmap_pars_fragment:Wx,envmap_pars_vertex:Xx,envmap_physical_pars_fragment:nM,envmap_vertex:$x,fog_vertex:qx,fog_pars_vertex:Yx,fog_fragment:Kx,fog_pars_fragment:jx,gradientmap_pars_fragment:Zx,lightmap_pars_fragment:Jx,lights_lambert_fragment:Qx,lights_lambert_pars_fragment:eM,lights_pars_begin:tM,lights_toon_fragment:iM,lights_toon_pars_fragment:rM,lights_phong_fragment:sM,lights_phong_pars_fragment:oM,lights_physical_fragment:aM,lights_physical_pars_fragment:lM,lights_fragment_begin:cM,lights_fragment_maps:uM,lights_fragment_end:fM,logdepthbuf_fragment:dM,logdepthbuf_pars_fragment:hM,logdepthbuf_pars_vertex:pM,logdepthbuf_vertex:mM,map_fragment:gM,map_pars_fragment:_M,map_particle_fragment:vM,map_particle_pars_fragment:xM,metalnessmap_fragment:MM,metalnessmap_pars_fragment:SM,morphinstance_vertex:yM,morphcolor_vertex:EM,morphnormal_vertex:bM,morphtarget_pars_vertex:TM,morphtarget_vertex:wM,normal_fragment_begin:AM,normal_fragment_maps:RM,normal_pars_fragment:CM,normal_pars_vertex:PM,normal_vertex:LM,normalmap_pars_fragment:DM,clearcoat_normal_fragment_begin:UM,clearcoat_normal_fragment_maps:IM,clearcoat_pars_fragment:NM,iridescence_pars_fragment:FM,opaque_fragment:OM,packing:BM,premultiplied_alpha_fragment:kM,project_vertex:zM,dithering_fragment:HM,dithering_pars_fragment:VM,roughnessmap_fragment:GM,roughnessmap_pars_fragment:WM,shadowmap_pars_fragment:XM,shadowmap_pars_vertex:$M,shadowmap_vertex:qM,shadowmask_pars_fragment:YM,skinbase_vertex:KM,skinning_pars_vertex:jM,skinning_vertex:ZM,skinnormal_vertex:JM,specularmap_fragment:QM,specularmap_pars_fragment:eS,tonemapping_fragment:tS,tonemapping_pars_fragment:nS,transmission_fragment:iS,transmission_pars_fragment:rS,uv_pars_fragment:sS,uv_pars_vertex:oS,uv_vertex:aS,worldpos_vertex:lS,background_vert:cS,background_frag:uS,backgroundCube_vert:fS,backgroundCube_frag:dS,cube_vert:hS,cube_frag:pS,depth_vert:mS,depth_frag:gS,distanceRGBA_vert:_S,distanceRGBA_frag:vS,equirect_vert:xS,equirect_frag:MS,linedashed_vert:SS,linedashed_frag:yS,meshbasic_vert:ES,meshbasic_frag:bS,meshlambert_vert:TS,meshlambert_frag:wS,meshmatcap_vert:AS,meshmatcap_frag:RS,meshnormal_vert:CS,meshnormal_frag:PS,meshphong_vert:LS,meshphong_frag:DS,meshphysical_vert:US,meshphysical_frag:IS,meshtoon_vert:NS,meshtoon_frag:FS,points_vert:OS,points_frag:BS,shadow_vert:kS,shadow_frag:zS,sprite_vert:HS,sprite_frag:VS},Se={common:{diffuse:{value:new Qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ke}},envmap:{envMap:{value:null},envMapRotation:{value:new Ke},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ke}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ke}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ke},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ke},normalScale:{value:new dt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ke},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ke}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ke}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ke}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Qe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0},uvTransform:{value:new Ke}},sprite:{diffuse:{value:new Qe(16777215)},opacity:{value:1},center:{value:new dt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}}},jn={basic:{uniforms:qt([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.fog]),vertexShader:je.meshbasic_vert,fragmentShader:je.meshbasic_frag},lambert:{uniforms:qt([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new Qe(0)}}]),vertexShader:je.meshlambert_vert,fragmentShader:je.meshlambert_frag},phong:{uniforms:qt([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new Qe(0)},specular:{value:new Qe(1118481)},shininess:{value:30}}]),vertexShader:je.meshphong_vert,fragmentShader:je.meshphong_frag},standard:{uniforms:qt([Se.common,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.roughnessmap,Se.metalnessmap,Se.fog,Se.lights,{emissive:{value:new Qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag},toon:{uniforms:qt([Se.common,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.gradientmap,Se.fog,Se.lights,{emissive:{value:new Qe(0)}}]),vertexShader:je.meshtoon_vert,fragmentShader:je.meshtoon_frag},matcap:{uniforms:qt([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,{matcap:{value:null}}]),vertexShader:je.meshmatcap_vert,fragmentShader:je.meshmatcap_frag},points:{uniforms:qt([Se.points,Se.fog]),vertexShader:je.points_vert,fragmentShader:je.points_frag},dashed:{uniforms:qt([Se.common,Se.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:je.linedashed_vert,fragmentShader:je.linedashed_frag},depth:{uniforms:qt([Se.common,Se.displacementmap]),vertexShader:je.depth_vert,fragmentShader:je.depth_frag},normal:{uniforms:qt([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,{opacity:{value:1}}]),vertexShader:je.meshnormal_vert,fragmentShader:je.meshnormal_frag},sprite:{uniforms:qt([Se.sprite,Se.fog]),vertexShader:je.sprite_vert,fragmentShader:je.sprite_frag},background:{uniforms:{uvTransform:{value:new Ke},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:je.background_vert,fragmentShader:je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ke}},vertexShader:je.backgroundCube_vert,fragmentShader:je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:je.cube_vert,fragmentShader:je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:je.equirect_vert,fragmentShader:je.equirect_frag},distanceRGBA:{uniforms:qt([Se.common,Se.displacementmap,{referencePosition:{value:new Y},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:je.distanceRGBA_vert,fragmentShader:je.distanceRGBA_frag},shadow:{uniforms:qt([Se.lights,Se.fog,{color:{value:new Qe(0)},opacity:{value:1}}]),vertexShader:je.shadow_vert,fragmentShader:je.shadow_frag}};jn.physical={uniforms:qt([jn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ke},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ke},clearcoatNormalScale:{value:new dt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ke},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ke},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ke},sheen:{value:0},sheenColor:{value:new Qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ke},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ke},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ke},transmissionSamplerSize:{value:new dt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ke},attenuationDistance:{value:0},attenuationColor:{value:new Qe(0)},specularColor:{value:new Qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ke},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ke},anisotropyVector:{value:new dt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ke}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag};const So={r:0,b:0,g:0},$i=new vi,GS=new Mt;function WS(n,e,t,i,r,s,o){const a=new Qe(0);let l=s===!0?0:1,c,u,f=null,h=0,m=null;function _(S){let E=S.isScene===!0?S.background:null;return E&&E.isTexture&&(E=(S.backgroundBlurriness>0?t:e).get(E)),E}function g(S){let E=!1;const P=_(S);P===null?d(a,l):P&&P.isColor&&(d(P,1),E=!0);const R=n.xr.getEnvironmentBlendMode();R==="additive"?i.buffers.color.setClear(0,0,0,1,o):R==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||E)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function p(S,E){const P=_(E);P&&(P.isCubeTexture||P.mapping===Ma)?(u===void 0&&(u=new jt(new Hs(1,1,1),new Rn({name:"BackgroundCubeMaterial",uniforms:$r(jn.backgroundCube.uniforms),vertexShader:jn.backgroundCube.vertexShader,fragmentShader:jn.backgroundCube.fragmentShader,side:an,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(R,C,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),$i.copy(E.backgroundRotation),$i.x*=-1,$i.y*=-1,$i.z*=-1,P.isCubeTexture&&P.isRenderTargetTexture===!1&&($i.y*=-1,$i.z*=-1),u.material.uniforms.envMap.value=P,u.material.uniforms.flipEnvMap.value=P.isCubeTexture&&P.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(GS.makeRotationFromEuler($i)),u.material.toneMapped=st.getTransfer(P.colorSpace)!==ut,(f!==P||h!==P.version||m!==n.toneMapping)&&(u.material.needsUpdate=!0,f=P,h=P.version,m=n.toneMapping),u.layers.enableAll(),S.unshift(u,u.geometry,u.material,0,0,null)):P&&P.isTexture&&(c===void 0&&(c=new jt(new cr(2,2),new Rn({name:"BackgroundMaterial",uniforms:$r(jn.background.uniforms),vertexShader:jn.background.vertexShader,fragmentShader:jn.background.fragmentShader,side:Oi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=P,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.toneMapped=st.getTransfer(P.colorSpace)!==ut,P.matrixAutoUpdate===!0&&P.updateMatrix(),c.material.uniforms.uvTransform.value.copy(P.matrix),(f!==P||h!==P.version||m!==n.toneMapping)&&(c.material.needsUpdate=!0,f=P,h=P.version,m=n.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null))}function d(S,E){S.getRGB(So,up(n)),i.buffers.color.setClear(So.r,So.g,So.b,E,o)}function y(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(S,E=1){a.set(S),l=E,d(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(S){l=S,d(a,l)},render:g,addToRenderList:p,dispose:y}}function XS(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=h(null);let s=r,o=!1;function a(v,A,N,O,X){let ne=!1;const W=f(O,N,A);s!==W&&(s=W,c(s.object)),ne=m(v,O,N,X),ne&&_(v,O,N,X),X!==null&&e.update(X,n.ELEMENT_ARRAY_BUFFER),(ne||o)&&(o=!1,E(v,A,N,O),X!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(X).buffer))}function l(){return n.createVertexArray()}function c(v){return n.bindVertexArray(v)}function u(v){return n.deleteVertexArray(v)}function f(v,A,N){const O=N.wireframe===!0;let X=i[v.id];X===void 0&&(X={},i[v.id]=X);let ne=X[A.id];ne===void 0&&(ne={},X[A.id]=ne);let W=ne[O];return W===void 0&&(W=h(l()),ne[O]=W),W}function h(v){const A=[],N=[],O=[];for(let X=0;X<t;X++)A[X]=0,N[X]=0,O[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:N,attributeDivisors:O,object:v,attributes:{},index:null}}function m(v,A,N,O){const X=s.attributes,ne=A.attributes;let W=0;const I=N.getAttributes();for(const B in I)if(I[B].location>=0){const ue=X[B];let he=ne[B];if(he===void 0&&(B==="instanceMatrix"&&v.instanceMatrix&&(he=v.instanceMatrix),B==="instanceColor"&&v.instanceColor&&(he=v.instanceColor)),ue===void 0||ue.attribute!==he||he&&ue.data!==he.data)return!0;W++}return s.attributesNum!==W||s.index!==O}function _(v,A,N,O){const X={},ne=A.attributes;let W=0;const I=N.getAttributes();for(const B in I)if(I[B].location>=0){let ue=ne[B];ue===void 0&&(B==="instanceMatrix"&&v.instanceMatrix&&(ue=v.instanceMatrix),B==="instanceColor"&&v.instanceColor&&(ue=v.instanceColor));const he={};he.attribute=ue,ue&&ue.data&&(he.data=ue.data),X[B]=he,W++}s.attributes=X,s.attributesNum=W,s.index=O}function g(){const v=s.newAttributes;for(let A=0,N=v.length;A<N;A++)v[A]=0}function p(v){d(v,0)}function d(v,A){const N=s.newAttributes,O=s.enabledAttributes,X=s.attributeDivisors;N[v]=1,O[v]===0&&(n.enableVertexAttribArray(v),O[v]=1),X[v]!==A&&(n.vertexAttribDivisor(v,A),X[v]=A)}function y(){const v=s.newAttributes,A=s.enabledAttributes;for(let N=0,O=A.length;N<O;N++)A[N]!==v[N]&&(n.disableVertexAttribArray(N),A[N]=0)}function S(v,A,N,O,X,ne,W){W===!0?n.vertexAttribIPointer(v,A,N,X,ne):n.vertexAttribPointer(v,A,N,O,X,ne)}function E(v,A,N,O){g();const X=O.attributes,ne=N.getAttributes(),W=A.defaultAttributeValues;for(const I in ne){const B=ne[I];if(B.location>=0){let ce=X[I];if(ce===void 0&&(I==="instanceMatrix"&&v.instanceMatrix&&(ce=v.instanceMatrix),I==="instanceColor"&&v.instanceColor&&(ce=v.instanceColor)),ce!==void 0){const ue=ce.normalized,he=ce.itemSize,Le=e.get(ce);if(Le===void 0)continue;const He=Le.buffer,ee=Le.type,K=Le.bytesPerElement,ae=ee===n.INT||ee===n.UNSIGNED_INT||ce.gpuType===Qc;if(ce.isInterleavedBufferAttribute){const se=ce.data,_e=se.stride,Ue=ce.offset;if(se.isInstancedInterleavedBuffer){for(let Be=0;Be<B.locationSize;Be++)d(B.location+Be,se.meshPerAttribute);v.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let Be=0;Be<B.locationSize;Be++)p(B.location+Be);n.bindBuffer(n.ARRAY_BUFFER,He);for(let Be=0;Be<B.locationSize;Be++)S(B.location+Be,he/B.locationSize,ee,ue,_e*K,(Ue+he/B.locationSize*Be)*K,ae)}else{if(ce.isInstancedBufferAttribute){for(let se=0;se<B.locationSize;se++)d(B.location+se,ce.meshPerAttribute);v.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let se=0;se<B.locationSize;se++)p(B.location+se);n.bindBuffer(n.ARRAY_BUFFER,He);for(let se=0;se<B.locationSize;se++)S(B.location+se,he/B.locationSize,ee,ue,he*K,he/B.locationSize*se*K,ae)}}else if(W!==void 0){const ue=W[I];if(ue!==void 0)switch(ue.length){case 2:n.vertexAttrib2fv(B.location,ue);break;case 3:n.vertexAttrib3fv(B.location,ue);break;case 4:n.vertexAttrib4fv(B.location,ue);break;default:n.vertexAttrib1fv(B.location,ue)}}}}y()}function P(){D();for(const v in i){const A=i[v];for(const N in A){const O=A[N];for(const X in O)u(O[X].object),delete O[X];delete A[N]}delete i[v]}}function R(v){if(i[v.id]===void 0)return;const A=i[v.id];for(const N in A){const O=A[N];for(const X in O)u(O[X].object),delete O[X];delete A[N]}delete i[v.id]}function C(v){for(const A in i){const N=i[A];if(N[v.id]===void 0)continue;const O=N[v.id];for(const X in O)u(O[X].object),delete O[X];delete N[v.id]}}function D(){M(),o=!0,s!==r&&(s=r,c(s.object))}function M(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:D,resetDefaultState:M,dispose:P,releaseStatesOfGeometry:R,releaseStatesOfProgram:C,initAttributes:g,enableAttribute:p,disableUnusedAttributes:y}}function $S(n,e,t){let i;function r(c){i=c}function s(c,u){n.drawArrays(i,c,u),t.update(u,i,1)}function o(c,u,f){f!==0&&(n.drawArraysInstanced(i,c,u,f),t.update(u,i,f))}function a(c,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,u,0,f);let m=0;for(let _=0;_<f;_++)m+=u[_];t.update(m,i,1)}function l(c,u,f,h){if(f===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let _=0;_<c.length;_++)o(c[_],u[_],h[_]);else{m.multiDrawArraysInstancedWEBGL(i,c,0,u,0,h,0,f);let _=0;for(let g=0;g<f;g++)_+=u[g]*h[g];t.update(_,i,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function qS(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const C=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(C){return!(C!==Tn&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){const D=C===Fs&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(C!==_i&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==pi&&!D)}function l(C){if(C==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const f=t.logarithmicDepthBuffer===!0,h=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),m=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),d=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),S=n.getParameter(n.MAX_VARYING_VECTORS),E=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),P=_>0,R=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reverseDepthBuffer:h,maxTextures:m,maxVertexTextures:_,maxTextureSize:g,maxCubemapSize:p,maxAttributes:d,maxVertexUniforms:y,maxVaryings:S,maxFragmentUniforms:E,vertexTextures:P,maxSamples:R}}function YS(n){const e=this;let t=null,i=0,r=!1,s=!1;const o=new ji,a=new Ke,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){const m=f.length!==0||h||i!==0||r;return r=h,i=f.length,m},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,h){t=u(f,h,0)},this.setState=function(f,h,m){const _=f.clippingPlanes,g=f.clipIntersection,p=f.clipShadows,d=n.get(f);if(!r||_===null||_.length===0||s&&!p)s?u(null):c();else{const y=s?0:i,S=y*4;let E=d.clippingState||null;l.value=E,E=u(_,h,S,m);for(let P=0;P!==S;++P)E[P]=t[P];d.clippingState=E,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(f,h,m,_){const g=f!==null?f.length:0;let p=null;if(g!==0){if(p=l.value,_!==!0||p===null){const d=m+g*4,y=h.matrixWorldInverse;a.getNormalMatrix(y),(p===null||p.length<d)&&(p=new Float32Array(d));for(let S=0,E=m;S!==g;++S,E+=4)o.copy(f[S]).applyMatrix4(y,a),o.normal.toArray(p,E),p[E+3]=o.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,p}}function KS(n){let e=new WeakMap;function t(o,a){return a===Vl?o.mapping=Hr:a===Gl&&(o.mapping=Vr),o}function i(o){if(o&&o.isTexture){const a=o.mapping;if(a===Vl||a===Gl)if(e.has(o)){const l=e.get(o).texture;return t(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new Y0(l.height);return c.fromEquirectangularTexture(n,o),e.set(o,c),o.addEventListener("dispose",r),t(c.texture,o.mapping)}else return null}}return o}function r(o){const a=o.target;a.removeEventListener("dispose",r);const l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}const Dr=4,Hf=[.125,.215,.35,.446,.526,.582],er=20,cl=new gp,Vf=new Qe;let ul=null,fl=0,dl=0,hl=!1;const Zi=(1+Math.sqrt(5))/2,Ar=1/Zi,Gf=[new Y(-Zi,Ar,0),new Y(Zi,Ar,0),new Y(-Ar,0,Zi),new Y(Ar,0,Zi),new Y(0,Zi,-Ar),new Y(0,Zi,Ar),new Y(-1,1,-1),new Y(1,1,-1),new Y(-1,1,1),new Y(1,1,1)];class Wf{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100){ul=this._renderer.getRenderTarget(),fl=this._renderer.getActiveCubeFace(),dl=this._renderer.getActiveMipmapLevel(),hl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,i,r,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=qf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=$f(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(ul,fl,dl),this._renderer.xr.enabled=hl,e.scissorTest=!1,yo(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Hr||e.mapping===Vr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),ul=this._renderer.getRenderTarget(),fl=this._renderer.getActiveCubeFace(),dl=this._renderer.getActiveMipmapLevel(),hl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:bn,minFilter:bn,generateMipmaps:!1,type:Fs,format:Tn,colorSpace:Xr,depthBuffer:!1},r=Xf(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Xf(e,t,i);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=jS(s)),this._blurMaterial=ZS(s,e,t)}return r}_compileMaterial(e){const t=new jt(this._lodPlanes[0],e);this._renderer.compile(t,cl)}_sceneToCubeUV(e,t,i,r){const a=new Sn(90,1,t,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,h=u.toneMapping;u.getClearColor(Vf),u.toneMapping=Ni,u.autoClear=!1;const m=new Pr({name:"PMREM.Background",side:an,depthWrite:!1,depthTest:!1}),_=new jt(new Hs,m);let g=!1;const p=e.background;p?p.isColor&&(m.color.copy(p),e.background=null,g=!0):(m.color.copy(Vf),g=!0);for(let d=0;d<6;d++){const y=d%3;y===0?(a.up.set(0,l[d],0),a.lookAt(c[d],0,0)):y===1?(a.up.set(0,0,l[d]),a.lookAt(0,c[d],0)):(a.up.set(0,l[d],0),a.lookAt(0,0,c[d]));const S=this._cubeSize;yo(r,y*S,d>2?S:0,S,S),u.setRenderTarget(r),g&&u.render(_,a),u.render(e,a)}_.geometry.dispose(),_.material.dispose(),u.toneMapping=h,u.autoClear=f,e.background=p}_textureToCubeUV(e,t){const i=this._renderer,r=e.mapping===Hr||e.mapping===Vr;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=qf()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=$f());const s=r?this._cubemapMaterial:this._equirectMaterial,o=new jt(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;const l=this._cubeSize;yo(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(o,cl)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const r=this._lodPlanes.length;for(let s=1;s<r;s++){const o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Gf[(r-s-1)%Gf.length];this._blur(e,s-1,s,o,a)}t.autoClear=i}_blur(e,t,i,r,s){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,r,"latitudinal",s),this._halfBlur(o,e,i,i,r,"longitudinal",s)}_halfBlur(e,t,i,r,s,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,f=new jt(this._lodPlanes[r],c),h=c.uniforms,m=this._sizeLods[i]-1,_=isFinite(s)?Math.PI/(2*m):2*Math.PI/(2*er-1),g=s/_,p=isFinite(s)?1+Math.floor(u*g):er;p>er&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${er}`);const d=[];let y=0;for(let C=0;C<er;++C){const D=C/g,M=Math.exp(-D*D/2);d.push(M),C===0?y+=M:C<p&&(y+=2*M)}for(let C=0;C<d.length;C++)d[C]=d[C]/y;h.envMap.value=e.texture,h.samples.value=p,h.weights.value=d,h.latitudinal.value=o==="latitudinal",a&&(h.poleAxis.value=a);const{_lodMax:S}=this;h.dTheta.value=_,h.mipInt.value=S-i;const E=this._sizeLods[r],P=3*E*(r>S-Dr?r-S+Dr:0),R=4*(this._cubeSize-E);yo(t,P,R,3*E,2*E),l.setRenderTarget(t),l.render(f,cl)}}function jS(n){const e=[],t=[],i=[];let r=n;const s=n-Dr+1+Hf.length;for(let o=0;o<s;o++){const a=Math.pow(2,r);t.push(a);let l=1/a;o>n-Dr?l=Hf[o-n+Dr-1]:o===0&&(l=0),i.push(l);const c=1/(a-2),u=-c,f=1+c,h=[u,u,f,u,f,f,u,u,f,f,u,f],m=6,_=6,g=3,p=2,d=1,y=new Float32Array(g*_*m),S=new Float32Array(p*_*m),E=new Float32Array(d*_*m);for(let R=0;R<m;R++){const C=R%3*2/3-1,D=R>2?0:-1,M=[C,D,0,C+2/3,D,0,C+2/3,D+1,0,C,D,0,C+2/3,D+1,0,C,D+1,0];y.set(M,g*_*R),S.set(h,p*_*R);const v=[R,R,R,R,R,R];E.set(v,d*_*R)}const P=new gn;P.setAttribute("position",new nn(y,g)),P.setAttribute("uv",new nn(S,p)),P.setAttribute("faceIndex",new nn(E,d)),e.push(P),r>Dr&&r--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Xf(n,e,t){const i=new lr(n,e,t);return i.texture.mapping=Ma,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function yo(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function ZS(n,e,t){const i=new Float32Array(er),r=new Y(0,1,0);return new Rn({name:"SphericalGaussianBlur",defines:{n:er,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:au(),fragmentShader:`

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
		`,blending:Ii,depthTest:!1,depthWrite:!1})}function $f(){return new Rn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:au(),fragmentShader:`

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
		`,blending:Ii,depthTest:!1,depthWrite:!1})}function qf(){return new Rn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:au(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ii,depthTest:!1,depthWrite:!1})}function au(){return`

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
	`}function JS(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){const l=a.mapping,c=l===Vl||l===Gl,u=l===Hr||l===Vr;if(c||u){let f=e.get(a);const h=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==h)return t===null&&(t=new Wf(n)),f=c?t.fromEquirectangular(a,f):t.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),f.texture;if(f!==void 0)return f.texture;{const m=a.image;return c&&m&&m.height>0||u&&m&&r(m)?(t===null&&(t=new Wf(n)),f=c?t.fromEquirectangular(a):t.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),a.addEventListener("dispose",s),f.texture):null}}}return a}function r(a){let l=0;const c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function s(a){const l=a.target;l.removeEventListener("dispose",s);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function QS(n){const e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const r=t(i);return r===null&&Cr("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function ey(n,e,t,i){const r={},s=new WeakMap;function o(f){const h=f.target;h.index!==null&&e.remove(h.index);for(const _ in h.attributes)e.remove(h.attributes[_]);h.removeEventListener("dispose",o),delete r[h.id];const m=s.get(h);m&&(e.remove(m),s.delete(h)),i.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function a(f,h){return r[h.id]===!0||(h.addEventListener("dispose",o),r[h.id]=!0,t.memory.geometries++),h}function l(f){const h=f.attributes;for(const m in h)e.update(h[m],n.ARRAY_BUFFER)}function c(f){const h=[],m=f.index,_=f.attributes.position;let g=0;if(m!==null){const y=m.array;g=m.version;for(let S=0,E=y.length;S<E;S+=3){const P=y[S+0],R=y[S+1],C=y[S+2];h.push(P,R,R,C,C,P)}}else if(_!==void 0){const y=_.array;g=_.version;for(let S=0,E=y.length/3-1;S<E;S+=3){const P=S+0,R=S+1,C=S+2;h.push(P,R,R,C,C,P)}}else return;const p=new(rp(h)?cp:lp)(h,1);p.version=g;const d=s.get(f);d&&e.remove(d),s.set(f,p)}function u(f){const h=s.get(f);if(h){const m=f.index;m!==null&&h.version<m.version&&c(f)}else c(f);return s.get(f)}return{get:a,update:l,getWireframeAttribute:u}}function ty(n,e,t){let i;function r(h){i=h}let s,o;function a(h){s=h.type,o=h.bytesPerElement}function l(h,m){n.drawElements(i,m,s,h*o),t.update(m,i,1)}function c(h,m,_){_!==0&&(n.drawElementsInstanced(i,m,s,h*o,_),t.update(m,i,_))}function u(h,m,_){if(_===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,m,0,s,h,0,_);let p=0;for(let d=0;d<_;d++)p+=m[d];t.update(p,i,1)}function f(h,m,_,g){if(_===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let d=0;d<h.length;d++)c(h[d]/o,m[d],g[d]);else{p.multiDrawElementsInstancedWEBGL(i,m,0,s,h,0,g,0,_);let d=0;for(let y=0;y<_;y++)d+=m[y]*g[y];t.update(d,i,1)}}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=f}function ny(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(s/3);break;case n.LINES:t.lines+=a*(s/2);break;case n.LINE_STRIP:t.lines+=a*(s-1);break;case n.LINE_LOOP:t.lines+=a*s;break;case n.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function iy(n,e,t){const i=new WeakMap,r=new wt;function s(o,a,l){const c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0;let h=i.get(a);if(h===void 0||h.count!==f){let M=function(){C.dispose(),i.delete(a),a.removeEventListener("dispose",M)};h!==void 0&&h.texture.dispose();const m=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],d=a.morphAttributes.normal||[],y=a.morphAttributes.color||[];let S=0;m===!0&&(S=1),_===!0&&(S=2),g===!0&&(S=3);let E=a.attributes.position.count*S,P=1;E>e.maxTextureSize&&(P=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);const R=new Float32Array(E*P*4*f),C=new op(R,E,P,f);C.type=pi,C.needsUpdate=!0;const D=S*4;for(let v=0;v<f;v++){const A=p[v],N=d[v],O=y[v],X=E*P*4*v;for(let ne=0;ne<A.count;ne++){const W=ne*D;m===!0&&(r.fromBufferAttribute(A,ne),R[X+W+0]=r.x,R[X+W+1]=r.y,R[X+W+2]=r.z,R[X+W+3]=0),_===!0&&(r.fromBufferAttribute(N,ne),R[X+W+4]=r.x,R[X+W+5]=r.y,R[X+W+6]=r.z,R[X+W+7]=0),g===!0&&(r.fromBufferAttribute(O,ne),R[X+W+8]=r.x,R[X+W+9]=r.y,R[X+W+10]=r.z,R[X+W+11]=O.itemSize===4?r.w:1)}}h={count:f,texture:C,size:new dt(E,P)},i.set(a,h),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let m=0;for(let g=0;g<c.length;g++)m+=c[g];const _=a.morphTargetsRelative?1:1-m;l.getUniforms().setValue(n,"morphTargetBaseInfluence",_),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:s}}function ry(n,e,t,i){let r=new WeakMap;function s(l){const c=i.render.frame,u=l.geometry,f=e.get(l,u);if(r.get(f)!==c&&(e.update(f),r.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),r.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){const h=l.skeleton;r.get(h)!==c&&(h.update(),r.set(h,c))}return f}function o(){r=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:o}}const vp=new Jt,Yf=new mp(1,1),xp=new op,Mp=new L0,Sp=new dp,Kf=[],jf=[],Zf=new Float32Array(16),Jf=new Float32Array(9),Qf=new Float32Array(4);function Qr(n,e,t){const i=n[0];if(i<=0||i>0)return n;const r=e*t;let s=Kf[r];if(s===void 0&&(s=new Float32Array(r),Kf[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(s,a)}return s}function Dt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Ut(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function ya(n,e){let t=jf[e];t===void 0&&(t=new Int32Array(e),jf[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function sy(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function oy(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dt(t,e))return;n.uniform2fv(this.addr,e),Ut(t,e)}}function ay(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Dt(t,e))return;n.uniform3fv(this.addr,e),Ut(t,e)}}function ly(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dt(t,e))return;n.uniform4fv(this.addr,e),Ut(t,e)}}function cy(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Dt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Ut(t,e)}else{if(Dt(t,i))return;Qf.set(i),n.uniformMatrix2fv(this.addr,!1,Qf),Ut(t,i)}}function uy(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Dt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Ut(t,e)}else{if(Dt(t,i))return;Jf.set(i),n.uniformMatrix3fv(this.addr,!1,Jf),Ut(t,i)}}function fy(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Dt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Ut(t,e)}else{if(Dt(t,i))return;Zf.set(i),n.uniformMatrix4fv(this.addr,!1,Zf),Ut(t,i)}}function dy(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function hy(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dt(t,e))return;n.uniform2iv(this.addr,e),Ut(t,e)}}function py(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Dt(t,e))return;n.uniform3iv(this.addr,e),Ut(t,e)}}function my(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dt(t,e))return;n.uniform4iv(this.addr,e),Ut(t,e)}}function gy(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function _y(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dt(t,e))return;n.uniform2uiv(this.addr,e),Ut(t,e)}}function vy(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Dt(t,e))return;n.uniform3uiv(this.addr,e),Ut(t,e)}}function xy(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dt(t,e))return;n.uniform4uiv(this.addr,e),Ut(t,e)}}function My(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(Yf.compareFunction=ip,s=Yf):s=vp,t.setTexture2D(e||s,r)}function Sy(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||Mp,r)}function yy(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||Sp,r)}function Ey(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||xp,r)}function by(n){switch(n){case 5126:return sy;case 35664:return oy;case 35665:return ay;case 35666:return ly;case 35674:return cy;case 35675:return uy;case 35676:return fy;case 5124:case 35670:return dy;case 35667:case 35671:return hy;case 35668:case 35672:return py;case 35669:case 35673:return my;case 5125:return gy;case 36294:return _y;case 36295:return vy;case 36296:return xy;case 35678:case 36198:case 36298:case 36306:case 35682:return My;case 35679:case 36299:case 36307:return Sy;case 35680:case 36300:case 36308:case 36293:return yy;case 36289:case 36303:case 36311:case 36292:return Ey}}function Ty(n,e){n.uniform1fv(this.addr,e)}function wy(n,e){const t=Qr(e,this.size,2);n.uniform2fv(this.addr,t)}function Ay(n,e){const t=Qr(e,this.size,3);n.uniform3fv(this.addr,t)}function Ry(n,e){const t=Qr(e,this.size,4);n.uniform4fv(this.addr,t)}function Cy(n,e){const t=Qr(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Py(n,e){const t=Qr(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Ly(n,e){const t=Qr(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Dy(n,e){n.uniform1iv(this.addr,e)}function Uy(n,e){n.uniform2iv(this.addr,e)}function Iy(n,e){n.uniform3iv(this.addr,e)}function Ny(n,e){n.uniform4iv(this.addr,e)}function Fy(n,e){n.uniform1uiv(this.addr,e)}function Oy(n,e){n.uniform2uiv(this.addr,e)}function By(n,e){n.uniform3uiv(this.addr,e)}function ky(n,e){n.uniform4uiv(this.addr,e)}function zy(n,e,t){const i=this.cache,r=e.length,s=ya(t,r);Dt(i,s)||(n.uniform1iv(this.addr,s),Ut(i,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||vp,s[o])}function Hy(n,e,t){const i=this.cache,r=e.length,s=ya(t,r);Dt(i,s)||(n.uniform1iv(this.addr,s),Ut(i,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||Mp,s[o])}function Vy(n,e,t){const i=this.cache,r=e.length,s=ya(t,r);Dt(i,s)||(n.uniform1iv(this.addr,s),Ut(i,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||Sp,s[o])}function Gy(n,e,t){const i=this.cache,r=e.length,s=ya(t,r);Dt(i,s)||(n.uniform1iv(this.addr,s),Ut(i,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||xp,s[o])}function Wy(n){switch(n){case 5126:return Ty;case 35664:return wy;case 35665:return Ay;case 35666:return Ry;case 35674:return Cy;case 35675:return Py;case 35676:return Ly;case 5124:case 35670:return Dy;case 35667:case 35671:return Uy;case 35668:case 35672:return Iy;case 35669:case 35673:return Ny;case 5125:return Fy;case 36294:return Oy;case 36295:return By;case 36296:return ky;case 35678:case 36198:case 36298:case 36306:case 35682:return zy;case 35679:case 36299:case 36307:return Hy;case 35680:case 36300:case 36308:case 36293:return Vy;case 36289:case 36303:case 36311:case 36292:return Gy}}class Xy{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=by(t.type)}}class $y{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Wy(t.type)}}class qy{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(e,t[a.id],i)}}}const pl=/(\w+)(\])?(\[|\.)?/g;function ed(n,e){n.seq.push(e),n.map[e.id]=e}function Yy(n,e,t){const i=n.name,r=i.length;for(pl.lastIndex=0;;){const s=pl.exec(i),o=pl.lastIndex;let a=s[1];const l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){ed(t,c===void 0?new Xy(a,n,e):new $y(a,n,e));break}else{let f=t.map[a];f===void 0&&(f=new qy(a),ed(t,f)),t=f}}}class Do{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);Yy(s,o,this)}}setValue(e,t,i,r){const s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){const r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,o=t.length;s!==o;++s){const a=t[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){const i=[];for(let r=0,s=e.length;r!==s;++r){const o=e[r];o.id in t&&i.push(o)}return i}}function td(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const Ky=37297;let jy=0;function Zy(n,e){const t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){const a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}const nd=new Ke;function Jy(n){st._getMatrix(nd,st.workingColorSpace,n);const e=`mat3( ${nd.elements.map(t=>t.toFixed(4))} )`;switch(st.getTransfer(n)){case Ko:return[e,"LinearTransferOETF"];case ut:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function id(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),r=n.getShaderInfoLog(e).trim();if(i&&r==="")return"";const s=/ERROR: 0:(\d+)/.exec(r);if(s){const o=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+Zy(n.getShaderSource(e),o)}else return r}function Qy(n,e){const t=Jy(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function eE(n,e){let t;switch(e){case n0:t="Linear";break;case i0:t="Reinhard";break;case r0:t="Cineon";break;case s0:t="ACESFilmic";break;case a0:t="AgX";break;case l0:t="Neutral";break;case o0:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Eo=new Y;function tE(){st.getLuminanceCoefficients(Eo);const n=Eo.x.toFixed(4),e=Eo.y.toFixed(4),t=Eo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function nE(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ps).join(`
`)}function iE(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function rE(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=n.getActiveAttrib(e,r),o=s.name;let a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function ps(n){return n!==""}function rd(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function sd(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const sE=/^[ \t]*#include +<([\w\d./]+)>/gm;function Mc(n){return n.replace(sE,aE)}const oE=new Map;function aE(n,e){let t=je[e];if(t===void 0){const i=oE.get(e);if(i!==void 0)t=je[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Mc(t)}const lE=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function od(n){return n.replace(lE,cE)}function cE(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function ad(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function uE(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Wh?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Nv?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===ci&&(e="SHADOWMAP_TYPE_VSM"),e}function fE(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Hr:case Vr:e="ENVMAP_TYPE_CUBE";break;case Ma:e="ENVMAP_TYPE_CUBE_UV";break}return e}function dE(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case Vr:e="ENVMAP_MODE_REFRACTION";break}return e}function hE(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Xh:e="ENVMAP_BLENDING_MULTIPLY";break;case e0:e="ENVMAP_BLENDING_MIX";break;case t0:e="ENVMAP_BLENDING_ADD";break}return e}function pE(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function mE(n,e,t,i){const r=n.getContext(),s=t.defines;let o=t.vertexShader,a=t.fragmentShader;const l=uE(t),c=fE(t),u=dE(t),f=hE(t),h=pE(t),m=nE(t),_=iE(s),g=r.createProgram();let p,d,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(ps).join(`
`),p.length>0&&(p+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(ps).join(`
`),d.length>0&&(d+=`
`)):(p=[ad(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ps).join(`
`),d=[ad(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ni?"#define TONE_MAPPING":"",t.toneMapping!==Ni?je.tonemapping_pars_fragment:"",t.toneMapping!==Ni?eE("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",je.colorspace_pars_fragment,Qy("linearToOutputTexel",t.outputColorSpace),tE(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ps).join(`
`)),o=Mc(o),o=rd(o,t),o=sd(o,t),a=Mc(a),a=rd(a,t),a=sd(a,t),o=od(o),a=od(a),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,p=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,d=["#define varying in",t.glslVersion===ff?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ff?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);const S=y+p+o,E=y+d+a,P=td(r,r.VERTEX_SHADER,S),R=td(r,r.FRAGMENT_SHADER,E);r.attachShader(g,P),r.attachShader(g,R),t.index0AttributeName!==void 0?r.bindAttribLocation(g,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(g,0,"position"),r.linkProgram(g);function C(A){if(n.debug.checkShaderErrors){const N=r.getProgramInfoLog(g).trim(),O=r.getShaderInfoLog(P).trim(),X=r.getShaderInfoLog(R).trim();let ne=!0,W=!0;if(r.getProgramParameter(g,r.LINK_STATUS)===!1)if(ne=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,g,P,R);else{const I=id(r,P,"vertex"),B=id(r,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(g,r.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+N+`
`+I+`
`+B)}else N!==""?console.warn("THREE.WebGLProgram: Program Info Log:",N):(O===""||X==="")&&(W=!1);W&&(A.diagnostics={runnable:ne,programLog:N,vertexShader:{log:O,prefix:p},fragmentShader:{log:X,prefix:d}})}r.deleteShader(P),r.deleteShader(R),D=new Do(r,g),M=rE(r,g)}let D;this.getUniforms=function(){return D===void 0&&C(this),D};let M;this.getAttributes=function(){return M===void 0&&C(this),M};let v=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=r.getProgramParameter(g,Ky)),v},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=jy++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=P,this.fragmentShader=R,this}let gE=0;class _E{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new vE(e),t.set(e,i)),i}}class vE{constructor(e){this.id=gE++,this.code=e,this.usedTimes=0}}function xE(n,e,t,i,r,s,o){const a=new su,l=new _E,c=new Set,u=[],f=r.logarithmicDepthBuffer,h=r.vertexTextures;let m=r.precision;const _={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(M){return c.add(M),M===0?"uv":`uv${M}`}function p(M,v,A,N,O){const X=N.fog,ne=O.geometry,W=M.isMeshStandardMaterial?N.environment:null,I=(M.isMeshStandardMaterial?t:e).get(M.envMap||W),B=I&&I.mapping===Ma?I.image.height:null,ce=_[M.type];M.precision!==null&&(m=r.getMaxPrecision(M.precision),m!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",m,"instead."));const ue=ne.morphAttributes.position||ne.morphAttributes.normal||ne.morphAttributes.color,he=ue!==void 0?ue.length:0;let Le=0;ne.morphAttributes.position!==void 0&&(Le=1),ne.morphAttributes.normal!==void 0&&(Le=2),ne.morphAttributes.color!==void 0&&(Le=3);let He,ee,K,ae;if(ce){const ct=jn[ce];He=ct.vertexShader,ee=ct.fragmentShader}else He=M.vertexShader,ee=M.fragmentShader,l.update(M),K=l.getVertexShaderID(M),ae=l.getFragmentShaderID(M);const se=n.getRenderTarget(),_e=n.state.buffers.depth.getReversed(),Ue=O.isInstancedMesh===!0,Be=O.isBatchedMesh===!0,L=!!M.map,F=!!M.matcap,G=!!I,w=!!M.aoMap,oe=!!M.lightMap,J=!!M.bumpMap,le=!!M.normalMap,te=!!M.displacementMap,fe=!!M.emissiveMap,$=!!M.metalnessMap,T=!!M.roughnessMap,x=M.anisotropy>0,k=M.clearcoat>0,q=M.dispersion>0,ie=M.iridescence>0,Q=M.sheen>0,ve=M.transmission>0,me=x&&!!M.anisotropyMap,xe=k&&!!M.clearcoatMap,Ve=k&&!!M.clearcoatNormalMap,pe=k&&!!M.clearcoatRoughnessMap,Ee=ie&&!!M.iridescenceMap,Ne=ie&&!!M.iridescenceThicknessMap,Ie=Q&&!!M.sheenColorMap,ye=Q&&!!M.sheenRoughnessMap,Ze=!!M.specularMap,$e=!!M.specularColorMap,mt=!!M.specularIntensityMap,z=ve&&!!M.transmissionMap,be=ve&&!!M.thicknessMap,re=!!M.gradientMap,de=!!M.alphaMap,Ae=M.alphaTest>0,we=!!M.alphaHash,Ye=!!M.extensions;let St=Ni;M.toneMapped&&(se===null||se.isXRRenderTarget===!0)&&(St=n.toneMapping);const zt={shaderID:ce,shaderType:M.type,shaderName:M.name,vertexShader:He,fragmentShader:ee,defines:M.defines,customVertexShaderID:K,customFragmentShaderID:ae,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:m,batching:Be,batchingColor:Be&&O._colorsTexture!==null,instancing:Ue,instancingColor:Ue&&O.instanceColor!==null,instancingMorph:Ue&&O.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:se===null?n.outputColorSpace:se.isXRRenderTarget===!0?se.texture.colorSpace:Xr,alphaToCoverage:!!M.alphaToCoverage,map:L,matcap:F,envMap:G,envMapMode:G&&I.mapping,envMapCubeUVHeight:B,aoMap:w,lightMap:oe,bumpMap:J,normalMap:le,displacementMap:h&&te,emissiveMap:fe,normalMapObjectSpace:le&&M.normalMapType===h0,normalMapTangentSpace:le&&M.normalMapType===d0,metalnessMap:$,roughnessMap:T,anisotropy:x,anisotropyMap:me,clearcoat:k,clearcoatMap:xe,clearcoatNormalMap:Ve,clearcoatRoughnessMap:pe,dispersion:q,iridescence:ie,iridescenceMap:Ee,iridescenceThicknessMap:Ne,sheen:Q,sheenColorMap:Ie,sheenRoughnessMap:ye,specularMap:Ze,specularColorMap:$e,specularIntensityMap:mt,transmission:ve,transmissionMap:z,thicknessMap:be,gradientMap:re,opaque:M.transparent===!1&&M.blending===Ir&&M.alphaToCoverage===!1,alphaMap:de,alphaTest:Ae,alphaHash:we,combine:M.combine,mapUv:L&&g(M.map.channel),aoMapUv:w&&g(M.aoMap.channel),lightMapUv:oe&&g(M.lightMap.channel),bumpMapUv:J&&g(M.bumpMap.channel),normalMapUv:le&&g(M.normalMap.channel),displacementMapUv:te&&g(M.displacementMap.channel),emissiveMapUv:fe&&g(M.emissiveMap.channel),metalnessMapUv:$&&g(M.metalnessMap.channel),roughnessMapUv:T&&g(M.roughnessMap.channel),anisotropyMapUv:me&&g(M.anisotropyMap.channel),clearcoatMapUv:xe&&g(M.clearcoatMap.channel),clearcoatNormalMapUv:Ve&&g(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:pe&&g(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Ee&&g(M.iridescenceMap.channel),iridescenceThicknessMapUv:Ne&&g(M.iridescenceThicknessMap.channel),sheenColorMapUv:Ie&&g(M.sheenColorMap.channel),sheenRoughnessMapUv:ye&&g(M.sheenRoughnessMap.channel),specularMapUv:Ze&&g(M.specularMap.channel),specularColorMapUv:$e&&g(M.specularColorMap.channel),specularIntensityMapUv:mt&&g(M.specularIntensityMap.channel),transmissionMapUv:z&&g(M.transmissionMap.channel),thicknessMapUv:be&&g(M.thicknessMap.channel),alphaMapUv:de&&g(M.alphaMap.channel),vertexTangents:!!ne.attributes.tangent&&(le||x),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!ne.attributes.color&&ne.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!ne.attributes.uv&&(L||de),fog:!!X,useFog:M.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:_e,skinning:O.isSkinnedMesh===!0,morphTargets:ne.morphAttributes.position!==void 0,morphNormals:ne.morphAttributes.normal!==void 0,morphColors:ne.morphAttributes.color!==void 0,morphTargetsCount:he,morphTextureStride:Le,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:n.shadowMap.enabled&&A.length>0,shadowMapType:n.shadowMap.type,toneMapping:St,decodeVideoTexture:L&&M.map.isVideoTexture===!0&&st.getTransfer(M.map.colorSpace)===ut,decodeVideoTextureEmissive:fe&&M.emissiveMap.isVideoTexture===!0&&st.getTransfer(M.emissiveMap.colorSpace)===ut,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===fn,flipSided:M.side===an,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Ye&&M.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ye&&M.extensions.multiDraw===!0||Be)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return zt.vertexUv1s=c.has(1),zt.vertexUv2s=c.has(2),zt.vertexUv3s=c.has(3),c.clear(),zt}function d(M){const v=[];if(M.shaderID?v.push(M.shaderID):(v.push(M.customVertexShaderID),v.push(M.customFragmentShaderID)),M.defines!==void 0)for(const A in M.defines)v.push(A),v.push(M.defines[A]);return M.isRawShaderMaterial===!1&&(y(v,M),S(v,M),v.push(n.outputColorSpace)),v.push(M.customProgramCacheKey),v.join()}function y(M,v){M.push(v.precision),M.push(v.outputColorSpace),M.push(v.envMapMode),M.push(v.envMapCubeUVHeight),M.push(v.mapUv),M.push(v.alphaMapUv),M.push(v.lightMapUv),M.push(v.aoMapUv),M.push(v.bumpMapUv),M.push(v.normalMapUv),M.push(v.displacementMapUv),M.push(v.emissiveMapUv),M.push(v.metalnessMapUv),M.push(v.roughnessMapUv),M.push(v.anisotropyMapUv),M.push(v.clearcoatMapUv),M.push(v.clearcoatNormalMapUv),M.push(v.clearcoatRoughnessMapUv),M.push(v.iridescenceMapUv),M.push(v.iridescenceThicknessMapUv),M.push(v.sheenColorMapUv),M.push(v.sheenRoughnessMapUv),M.push(v.specularMapUv),M.push(v.specularColorMapUv),M.push(v.specularIntensityMapUv),M.push(v.transmissionMapUv),M.push(v.thicknessMapUv),M.push(v.combine),M.push(v.fogExp2),M.push(v.sizeAttenuation),M.push(v.morphTargetsCount),M.push(v.morphAttributeCount),M.push(v.numDirLights),M.push(v.numPointLights),M.push(v.numSpotLights),M.push(v.numSpotLightMaps),M.push(v.numHemiLights),M.push(v.numRectAreaLights),M.push(v.numDirLightShadows),M.push(v.numPointLightShadows),M.push(v.numSpotLightShadows),M.push(v.numSpotLightShadowsWithMaps),M.push(v.numLightProbes),M.push(v.shadowMapType),M.push(v.toneMapping),M.push(v.numClippingPlanes),M.push(v.numClipIntersection),M.push(v.depthPacking)}function S(M,v){a.disableAll(),v.supportsVertexTextures&&a.enable(0),v.instancing&&a.enable(1),v.instancingColor&&a.enable(2),v.instancingMorph&&a.enable(3),v.matcap&&a.enable(4),v.envMap&&a.enable(5),v.normalMapObjectSpace&&a.enable(6),v.normalMapTangentSpace&&a.enable(7),v.clearcoat&&a.enable(8),v.iridescence&&a.enable(9),v.alphaTest&&a.enable(10),v.vertexColors&&a.enable(11),v.vertexAlphas&&a.enable(12),v.vertexUv1s&&a.enable(13),v.vertexUv2s&&a.enable(14),v.vertexUv3s&&a.enable(15),v.vertexTangents&&a.enable(16),v.anisotropy&&a.enable(17),v.alphaHash&&a.enable(18),v.batching&&a.enable(19),v.dispersion&&a.enable(20),v.batchingColor&&a.enable(21),M.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reverseDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),M.push(a.mask)}function E(M){const v=_[M.type];let A;if(v){const N=jn[v];A=W0.clone(N.uniforms)}else A=M.uniforms;return A}function P(M,v){let A;for(let N=0,O=u.length;N<O;N++){const X=u[N];if(X.cacheKey===v){A=X,++A.usedTimes;break}}return A===void 0&&(A=new mE(n,v,M,s),u.push(A)),A}function R(M){if(--M.usedTimes===0){const v=u.indexOf(M);u[v]=u[u.length-1],u.pop(),M.destroy()}}function C(M){l.remove(M)}function D(){l.dispose()}return{getParameters:p,getProgramCacheKey:d,getUniforms:E,acquireProgram:P,releaseProgram:R,releaseShaderCache:C,programs:u,dispose:D}}function ME(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,l){n.get(o)[a]=l}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function SE(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function ld(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function cd(){const n=[];let e=0;const t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function o(f,h,m,_,g,p){let d=n[e];return d===void 0?(d={id:f.id,object:f,geometry:h,material:m,groupOrder:_,renderOrder:f.renderOrder,z:g,group:p},n[e]=d):(d.id=f.id,d.object=f,d.geometry=h,d.material=m,d.groupOrder=_,d.renderOrder=f.renderOrder,d.z=g,d.group=p),e++,d}function a(f,h,m,_,g,p){const d=o(f,h,m,_,g,p);m.transmission>0?i.push(d):m.transparent===!0?r.push(d):t.push(d)}function l(f,h,m,_,g,p){const d=o(f,h,m,_,g,p);m.transmission>0?i.unshift(d):m.transparent===!0?r.unshift(d):t.unshift(d)}function c(f,h){t.length>1&&t.sort(f||SE),i.length>1&&i.sort(h||ld),r.length>1&&r.sort(h||ld)}function u(){for(let f=e,h=n.length;f<h;f++){const m=n[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:a,unshift:l,finish:u,sort:c}}function yE(){let n=new WeakMap;function e(i,r){const s=n.get(i);let o;return s===void 0?(o=new cd,n.set(i,[o])):r>=s.length?(o=new cd,s.push(o)):o=s[r],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function EE(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new Y,color:new Qe};break;case"SpotLight":t={position:new Y,direction:new Y,color:new Qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new Y,color:new Qe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new Y,skyColor:new Qe,groundColor:new Qe};break;case"RectAreaLight":t={color:new Qe,position:new Y,halfWidth:new Y,halfHeight:new Y};break}return n[e.id]=t,t}}}function bE(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let TE=0;function wE(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function AE(n){const e=new EE,t=bE(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new Y);const r=new Y,s=new Mt,o=new Mt;function a(c){let u=0,f=0,h=0;for(let M=0;M<9;M++)i.probe[M].set(0,0,0);let m=0,_=0,g=0,p=0,d=0,y=0,S=0,E=0,P=0,R=0,C=0;c.sort(wE);for(let M=0,v=c.length;M<v;M++){const A=c[M],N=A.color,O=A.intensity,X=A.distance,ne=A.shadow&&A.shadow.map?A.shadow.map.texture:null;if(A.isAmbientLight)u+=N.r*O,f+=N.g*O,h+=N.b*O;else if(A.isLightProbe){for(let W=0;W<9;W++)i.probe[W].addScaledVector(A.sh.coefficients[W],O);C++}else if(A.isDirectionalLight){const W=e.get(A);if(W.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){const I=A.shadow,B=t.get(A);B.shadowIntensity=I.intensity,B.shadowBias=I.bias,B.shadowNormalBias=I.normalBias,B.shadowRadius=I.radius,B.shadowMapSize=I.mapSize,i.directionalShadow[m]=B,i.directionalShadowMap[m]=ne,i.directionalShadowMatrix[m]=A.shadow.matrix,y++}i.directional[m]=W,m++}else if(A.isSpotLight){const W=e.get(A);W.position.setFromMatrixPosition(A.matrixWorld),W.color.copy(N).multiplyScalar(O),W.distance=X,W.coneCos=Math.cos(A.angle),W.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),W.decay=A.decay,i.spot[g]=W;const I=A.shadow;if(A.map&&(i.spotLightMap[P]=A.map,P++,I.updateMatrices(A),A.castShadow&&R++),i.spotLightMatrix[g]=I.matrix,A.castShadow){const B=t.get(A);B.shadowIntensity=I.intensity,B.shadowBias=I.bias,B.shadowNormalBias=I.normalBias,B.shadowRadius=I.radius,B.shadowMapSize=I.mapSize,i.spotShadow[g]=B,i.spotShadowMap[g]=ne,E++}g++}else if(A.isRectAreaLight){const W=e.get(A);W.color.copy(N).multiplyScalar(O),W.halfWidth.set(A.width*.5,0,0),W.halfHeight.set(0,A.height*.5,0),i.rectArea[p]=W,p++}else if(A.isPointLight){const W=e.get(A);if(W.color.copy(A.color).multiplyScalar(A.intensity),W.distance=A.distance,W.decay=A.decay,A.castShadow){const I=A.shadow,B=t.get(A);B.shadowIntensity=I.intensity,B.shadowBias=I.bias,B.shadowNormalBias=I.normalBias,B.shadowRadius=I.radius,B.shadowMapSize=I.mapSize,B.shadowCameraNear=I.camera.near,B.shadowCameraFar=I.camera.far,i.pointShadow[_]=B,i.pointShadowMap[_]=ne,i.pointShadowMatrix[_]=A.shadow.matrix,S++}i.point[_]=W,_++}else if(A.isHemisphereLight){const W=e.get(A);W.skyColor.copy(A.color).multiplyScalar(O),W.groundColor.copy(A.groundColor).multiplyScalar(O),i.hemi[d]=W,d++}}p>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Se.LTC_FLOAT_1,i.rectAreaLTC2=Se.LTC_FLOAT_2):(i.rectAreaLTC1=Se.LTC_HALF_1,i.rectAreaLTC2=Se.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=f,i.ambient[2]=h;const D=i.hash;(D.directionalLength!==m||D.pointLength!==_||D.spotLength!==g||D.rectAreaLength!==p||D.hemiLength!==d||D.numDirectionalShadows!==y||D.numPointShadows!==S||D.numSpotShadows!==E||D.numSpotMaps!==P||D.numLightProbes!==C)&&(i.directional.length=m,i.spot.length=g,i.rectArea.length=p,i.point.length=_,i.hemi.length=d,i.directionalShadow.length=y,i.directionalShadowMap.length=y,i.pointShadow.length=S,i.pointShadowMap.length=S,i.spotShadow.length=E,i.spotShadowMap.length=E,i.directionalShadowMatrix.length=y,i.pointShadowMatrix.length=S,i.spotLightMatrix.length=E+P-R,i.spotLightMap.length=P,i.numSpotLightShadowsWithMaps=R,i.numLightProbes=C,D.directionalLength=m,D.pointLength=_,D.spotLength=g,D.rectAreaLength=p,D.hemiLength=d,D.numDirectionalShadows=y,D.numPointShadows=S,D.numSpotShadows=E,D.numSpotMaps=P,D.numLightProbes=C,i.version=TE++)}function l(c,u){let f=0,h=0,m=0,_=0,g=0;const p=u.matrixWorldInverse;for(let d=0,y=c.length;d<y;d++){const S=c[d];if(S.isDirectionalLight){const E=i.directional[f];E.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(p),f++}else if(S.isSpotLight){const E=i.spot[m];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(p),E.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(p),m++}else if(S.isRectAreaLight){const E=i.rectArea[_];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(p),o.identity(),s.copy(S.matrixWorld),s.premultiply(p),o.extractRotation(s),E.halfWidth.set(S.width*.5,0,0),E.halfHeight.set(0,S.height*.5,0),E.halfWidth.applyMatrix4(o),E.halfHeight.applyMatrix4(o),_++}else if(S.isPointLight){const E=i.point[h];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(p),h++}else if(S.isHemisphereLight){const E=i.hemi[g];E.direction.setFromMatrixPosition(S.matrixWorld),E.direction.transformDirection(p),g++}}}return{setup:a,setupView:l,state:i}}function ud(n){const e=new AE(n),t=[],i=[];function r(u){c.camera=u,t.length=0,i.length=0}function s(u){t.push(u)}function o(u){i.push(u)}function a(){e.setup(t)}function l(u){e.setupView(t,u)}const c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function RE(n){let e=new WeakMap;function t(r,s=0){const o=e.get(r);let a;return o===void 0?(a=new ud(n),e.set(r,[a])):s>=o.length?(a=new ud(n),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:t,dispose:i}}const CE=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,PE=`uniform sampler2D shadow_pass;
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
}`;function LE(n,e,t){let i=new hp;const r=new dt,s=new dt,o=new wt,a=new ix({depthPacking:f0}),l=new rx,c={},u=t.maxTextureSize,f={[Oi]:an,[an]:Oi,[fn]:fn},h=new Rn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new dt},radius:{value:4}},vertexShader:CE,fragmentShader:PE}),m=h.clone();m.defines.HORIZONTAL_PASS=1;const _=new gn;_.setAttribute("position",new nn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const g=new jt(_,h),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Wh;let d=this.type;this.render=function(R,C,D){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||R.length===0)return;const M=n.getRenderTarget(),v=n.getActiveCubeFace(),A=n.getActiveMipmapLevel(),N=n.state;N.setBlending(Ii),N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);const O=d!==ci&&this.type===ci,X=d===ci&&this.type!==ci;for(let ne=0,W=R.length;ne<W;ne++){const I=R[ne],B=I.shadow;if(B===void 0){console.warn("THREE.WebGLShadowMap:",I,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;r.copy(B.mapSize);const ce=B.getFrameExtents();if(r.multiply(ce),s.copy(B.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/ce.x),r.x=s.x*ce.x,B.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/ce.y),r.y=s.y*ce.y,B.mapSize.y=s.y)),B.map===null||O===!0||X===!0){const he=this.type!==ci?{minFilter:pn,magFilter:pn}:{};B.map!==null&&B.map.dispose(),B.map=new lr(r.x,r.y,he),B.map.texture.name=I.name+".shadowMap",B.camera.updateProjectionMatrix()}n.setRenderTarget(B.map),n.clear();const ue=B.getViewportCount();for(let he=0;he<ue;he++){const Le=B.getViewport(he);o.set(s.x*Le.x,s.y*Le.y,s.x*Le.z,s.y*Le.w),N.viewport(o),B.updateMatrices(I,he),i=B.getFrustum(),E(C,D,B.camera,I,this.type)}B.isPointLightShadow!==!0&&this.type===ci&&y(B,D),B.needsUpdate=!1}d=this.type,p.needsUpdate=!1,n.setRenderTarget(M,v,A)};function y(R,C){const D=e.update(g);h.defines.VSM_SAMPLES!==R.blurSamples&&(h.defines.VSM_SAMPLES=R.blurSamples,m.defines.VSM_SAMPLES=R.blurSamples,h.needsUpdate=!0,m.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new lr(r.x,r.y)),h.uniforms.shadow_pass.value=R.map.texture,h.uniforms.resolution.value=R.mapSize,h.uniforms.radius.value=R.radius,n.setRenderTarget(R.mapPass),n.clear(),n.renderBufferDirect(C,null,D,h,g,null),m.uniforms.shadow_pass.value=R.mapPass.texture,m.uniforms.resolution.value=R.mapSize,m.uniforms.radius.value=R.radius,n.setRenderTarget(R.map),n.clear(),n.renderBufferDirect(C,null,D,m,g,null)}function S(R,C,D,M){let v=null;const A=D.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(A!==void 0)v=A;else if(v=D.isPointLight===!0?l:a,n.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){const N=v.uuid,O=C.uuid;let X=c[N];X===void 0&&(X={},c[N]=X);let ne=X[O];ne===void 0&&(ne=v.clone(),X[O]=ne,C.addEventListener("dispose",P)),v=ne}if(v.visible=C.visible,v.wireframe=C.wireframe,M===ci?v.side=C.shadowSide!==null?C.shadowSide:C.side:v.side=C.shadowSide!==null?C.shadowSide:f[C.side],v.alphaMap=C.alphaMap,v.alphaTest=C.alphaTest,v.map=C.map,v.clipShadows=C.clipShadows,v.clippingPlanes=C.clippingPlanes,v.clipIntersection=C.clipIntersection,v.displacementMap=C.displacementMap,v.displacementScale=C.displacementScale,v.displacementBias=C.displacementBias,v.wireframeLinewidth=C.wireframeLinewidth,v.linewidth=C.linewidth,D.isPointLight===!0&&v.isMeshDistanceMaterial===!0){const N=n.properties.get(v);N.light=D}return v}function E(R,C,D,M,v){if(R.visible===!1)return;if(R.layers.test(C.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&v===ci)&&(!R.frustumCulled||i.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,R.matrixWorld);const O=e.update(R),X=R.material;if(Array.isArray(X)){const ne=O.groups;for(let W=0,I=ne.length;W<I;W++){const B=ne[W],ce=X[B.materialIndex];if(ce&&ce.visible){const ue=S(R,ce,M,v);R.onBeforeShadow(n,R,C,D,O,ue,B),n.renderBufferDirect(D,null,O,ue,R,B),R.onAfterShadow(n,R,C,D,O,ue,B)}}}else if(X.visible){const ne=S(R,X,M,v);R.onBeforeShadow(n,R,C,D,O,ne,null),n.renderBufferDirect(D,null,O,ne,R,null),R.onAfterShadow(n,R,C,D,O,ne,null)}}const N=R.children;for(let O=0,X=N.length;O<X;O++)E(N[O],C,D,M,v)}function P(R){R.target.removeEventListener("dispose",P);for(const D in c){const M=c[D],v=R.target.uuid;v in M&&(M[v].dispose(),delete M[v])}}}const DE={[Nl]:Fl,[Ol]:zl,[Bl]:Hl,[zr]:kl,[Fl]:Nl,[zl]:Ol,[Hl]:Bl,[kl]:zr};function UE(n,e){function t(){let z=!1;const be=new wt;let re=null;const de=new wt(0,0,0,0);return{setMask:function(Ae){re!==Ae&&!z&&(n.colorMask(Ae,Ae,Ae,Ae),re=Ae)},setLocked:function(Ae){z=Ae},setClear:function(Ae,we,Ye,St,zt){zt===!0&&(Ae*=St,we*=St,Ye*=St),be.set(Ae,we,Ye,St),de.equals(be)===!1&&(n.clearColor(Ae,we,Ye,St),de.copy(be))},reset:function(){z=!1,re=null,de.set(-1,0,0,0)}}}function i(){let z=!1,be=!1,re=null,de=null,Ae=null;return{setReversed:function(we){if(be!==we){const Ye=e.get("EXT_clip_control");be?Ye.clipControlEXT(Ye.LOWER_LEFT_EXT,Ye.ZERO_TO_ONE_EXT):Ye.clipControlEXT(Ye.LOWER_LEFT_EXT,Ye.NEGATIVE_ONE_TO_ONE_EXT);const St=Ae;Ae=null,this.setClear(St)}be=we},getReversed:function(){return be},setTest:function(we){we?se(n.DEPTH_TEST):_e(n.DEPTH_TEST)},setMask:function(we){re!==we&&!z&&(n.depthMask(we),re=we)},setFunc:function(we){if(be&&(we=DE[we]),de!==we){switch(we){case Nl:n.depthFunc(n.NEVER);break;case Fl:n.depthFunc(n.ALWAYS);break;case Ol:n.depthFunc(n.LESS);break;case zr:n.depthFunc(n.LEQUAL);break;case Bl:n.depthFunc(n.EQUAL);break;case kl:n.depthFunc(n.GEQUAL);break;case zl:n.depthFunc(n.GREATER);break;case Hl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}de=we}},setLocked:function(we){z=we},setClear:function(we){Ae!==we&&(be&&(we=1-we),n.clearDepth(we),Ae=we)},reset:function(){z=!1,re=null,de=null,Ae=null,be=!1}}}function r(){let z=!1,be=null,re=null,de=null,Ae=null,we=null,Ye=null,St=null,zt=null;return{setTest:function(ct){z||(ct?se(n.STENCIL_TEST):_e(n.STENCIL_TEST))},setMask:function(ct){be!==ct&&!z&&(n.stencilMask(ct),be=ct)},setFunc:function(ct,Dn,ni){(re!==ct||de!==Dn||Ae!==ni)&&(n.stencilFunc(ct,Dn,ni),re=ct,de=Dn,Ae=ni)},setOp:function(ct,Dn,ni){(we!==ct||Ye!==Dn||St!==ni)&&(n.stencilOp(ct,Dn,ni),we=ct,Ye=Dn,St=ni)},setLocked:function(ct){z=ct},setClear:function(ct){zt!==ct&&(n.clearStencil(ct),zt=ct)},reset:function(){z=!1,be=null,re=null,de=null,Ae=null,we=null,Ye=null,St=null,zt=null}}}const s=new t,o=new i,a=new r,l=new WeakMap,c=new WeakMap;let u={},f={},h=new WeakMap,m=[],_=null,g=!1,p=null,d=null,y=null,S=null,E=null,P=null,R=null,C=new Qe(0,0,0),D=0,M=!1,v=null,A=null,N=null,O=null,X=null;const ne=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let W=!1,I=0;const B=n.getParameter(n.VERSION);B.indexOf("WebGL")!==-1?(I=parseFloat(/^WebGL (\d)/.exec(B)[1]),W=I>=1):B.indexOf("OpenGL ES")!==-1&&(I=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),W=I>=2);let ce=null,ue={};const he=n.getParameter(n.SCISSOR_BOX),Le=n.getParameter(n.VIEWPORT),He=new wt().fromArray(he),ee=new wt().fromArray(Le);function K(z,be,re,de){const Ae=new Uint8Array(4),we=n.createTexture();n.bindTexture(z,we),n.texParameteri(z,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(z,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ye=0;Ye<re;Ye++)z===n.TEXTURE_3D||z===n.TEXTURE_2D_ARRAY?n.texImage3D(be,0,n.RGBA,1,1,de,0,n.RGBA,n.UNSIGNED_BYTE,Ae):n.texImage2D(be+Ye,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Ae);return we}const ae={};ae[n.TEXTURE_2D]=K(n.TEXTURE_2D,n.TEXTURE_2D,1),ae[n.TEXTURE_CUBE_MAP]=K(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),ae[n.TEXTURE_2D_ARRAY]=K(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ae[n.TEXTURE_3D]=K(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),se(n.DEPTH_TEST),o.setFunc(zr),J(!1),le(of),se(n.CULL_FACE),w(Ii);function se(z){u[z]!==!0&&(n.enable(z),u[z]=!0)}function _e(z){u[z]!==!1&&(n.disable(z),u[z]=!1)}function Ue(z,be){return f[z]!==be?(n.bindFramebuffer(z,be),f[z]=be,z===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=be),z===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=be),!0):!1}function Be(z,be){let re=m,de=!1;if(z){re=h.get(be),re===void 0&&(re=[],h.set(be,re));const Ae=z.textures;if(re.length!==Ae.length||re[0]!==n.COLOR_ATTACHMENT0){for(let we=0,Ye=Ae.length;we<Ye;we++)re[we]=n.COLOR_ATTACHMENT0+we;re.length=Ae.length,de=!0}}else re[0]!==n.BACK&&(re[0]=n.BACK,de=!0);de&&n.drawBuffers(re)}function L(z){return _!==z?(n.useProgram(z),_=z,!0):!1}const F={[Qi]:n.FUNC_ADD,[Ov]:n.FUNC_SUBTRACT,[Bv]:n.FUNC_REVERSE_SUBTRACT};F[kv]=n.MIN,F[zv]=n.MAX;const G={[Hv]:n.ZERO,[Vv]:n.ONE,[Gv]:n.SRC_COLOR,[Ul]:n.SRC_ALPHA,[Kv]:n.SRC_ALPHA_SATURATE,[qv]:n.DST_COLOR,[Xv]:n.DST_ALPHA,[Wv]:n.ONE_MINUS_SRC_COLOR,[Il]:n.ONE_MINUS_SRC_ALPHA,[Yv]:n.ONE_MINUS_DST_COLOR,[$v]:n.ONE_MINUS_DST_ALPHA,[jv]:n.CONSTANT_COLOR,[Zv]:n.ONE_MINUS_CONSTANT_COLOR,[Jv]:n.CONSTANT_ALPHA,[Qv]:n.ONE_MINUS_CONSTANT_ALPHA};function w(z,be,re,de,Ae,we,Ye,St,zt,ct){if(z===Ii){g===!0&&(_e(n.BLEND),g=!1);return}if(g===!1&&(se(n.BLEND),g=!0),z!==Fv){if(z!==p||ct!==M){if((d!==Qi||E!==Qi)&&(n.blendEquation(n.FUNC_ADD),d=Qi,E=Qi),ct)switch(z){case Ir:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Yo:n.blendFunc(n.ONE,n.ONE);break;case af:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case lf:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case Ir:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Yo:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case af:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case lf:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}y=null,S=null,P=null,R=null,C.set(0,0,0),D=0,p=z,M=ct}return}Ae=Ae||be,we=we||re,Ye=Ye||de,(be!==d||Ae!==E)&&(n.blendEquationSeparate(F[be],F[Ae]),d=be,E=Ae),(re!==y||de!==S||we!==P||Ye!==R)&&(n.blendFuncSeparate(G[re],G[de],G[we],G[Ye]),y=re,S=de,P=we,R=Ye),(St.equals(C)===!1||zt!==D)&&(n.blendColor(St.r,St.g,St.b,zt),C.copy(St),D=zt),p=z,M=!1}function oe(z,be){z.side===fn?_e(n.CULL_FACE):se(n.CULL_FACE);let re=z.side===an;be&&(re=!re),J(re),z.blending===Ir&&z.transparent===!1?w(Ii):w(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),o.setFunc(z.depthFunc),o.setTest(z.depthTest),o.setMask(z.depthWrite),s.setMask(z.colorWrite);const de=z.stencilWrite;a.setTest(de),de&&(a.setMask(z.stencilWriteMask),a.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),a.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),fe(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?se(n.SAMPLE_ALPHA_TO_COVERAGE):_e(n.SAMPLE_ALPHA_TO_COVERAGE)}function J(z){v!==z&&(z?n.frontFace(n.CW):n.frontFace(n.CCW),v=z)}function le(z){z!==Uv?(se(n.CULL_FACE),z!==A&&(z===of?n.cullFace(n.BACK):z===Iv?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):_e(n.CULL_FACE),A=z}function te(z){z!==N&&(W&&n.lineWidth(z),N=z)}function fe(z,be,re){z?(se(n.POLYGON_OFFSET_FILL),(O!==be||X!==re)&&(n.polygonOffset(be,re),O=be,X=re)):_e(n.POLYGON_OFFSET_FILL)}function $(z){z?se(n.SCISSOR_TEST):_e(n.SCISSOR_TEST)}function T(z){z===void 0&&(z=n.TEXTURE0+ne-1),ce!==z&&(n.activeTexture(z),ce=z)}function x(z,be,re){re===void 0&&(ce===null?re=n.TEXTURE0+ne-1:re=ce);let de=ue[re];de===void 0&&(de={type:void 0,texture:void 0},ue[re]=de),(de.type!==z||de.texture!==be)&&(ce!==re&&(n.activeTexture(re),ce=re),n.bindTexture(z,be||ae[z]),de.type=z,de.texture=be)}function k(){const z=ue[ce];z!==void 0&&z.type!==void 0&&(n.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function q(){try{n.compressedTexImage2D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ie(){try{n.compressedTexImage3D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Q(){try{n.texSubImage2D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ve(){try{n.texSubImage3D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function me(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function xe(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ve(){try{n.texStorage2D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function pe(){try{n.texStorage3D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ee(){try{n.texImage2D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ne(){try{n.texImage3D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ie(z){He.equals(z)===!1&&(n.scissor(z.x,z.y,z.z,z.w),He.copy(z))}function ye(z){ee.equals(z)===!1&&(n.viewport(z.x,z.y,z.z,z.w),ee.copy(z))}function Ze(z,be){let re=c.get(be);re===void 0&&(re=new WeakMap,c.set(be,re));let de=re.get(z);de===void 0&&(de=n.getUniformBlockIndex(be,z.name),re.set(z,de))}function $e(z,be){const de=c.get(be).get(z);l.get(be)!==de&&(n.uniformBlockBinding(be,de,z.__bindingPointIndex),l.set(be,de))}function mt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},ce=null,ue={},f={},h=new WeakMap,m=[],_=null,g=!1,p=null,d=null,y=null,S=null,E=null,P=null,R=null,C=new Qe(0,0,0),D=0,M=!1,v=null,A=null,N=null,O=null,X=null,He.set(0,0,n.canvas.width,n.canvas.height),ee.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:se,disable:_e,bindFramebuffer:Ue,drawBuffers:Be,useProgram:L,setBlending:w,setMaterial:oe,setFlipSided:J,setCullFace:le,setLineWidth:te,setPolygonOffset:fe,setScissorTest:$,activeTexture:T,bindTexture:x,unbindTexture:k,compressedTexImage2D:q,compressedTexImage3D:ie,texImage2D:Ee,texImage3D:Ne,updateUBOMapping:Ze,uniformBlockBinding:$e,texStorage2D:Ve,texStorage3D:pe,texSubImage2D:Q,texSubImage3D:ve,compressedTexSubImage2D:me,compressedTexSubImage3D:xe,scissor:Ie,viewport:ye,reset:mt}}function IE(n,e,t,i,r,s,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new dt,u=new WeakMap;let f;const h=new WeakMap;let m=!1;try{m=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(T,x){return m?new OffscreenCanvas(T,x):Zo("canvas")}function g(T,x,k){let q=1;const ie=$(T);if((ie.width>k||ie.height>k)&&(q=k/Math.max(ie.width,ie.height)),q<1)if(typeof HTMLImageElement!="undefined"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&T instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&T instanceof ImageBitmap||typeof VideoFrame!="undefined"&&T instanceof VideoFrame){const Q=Math.floor(q*ie.width),ve=Math.floor(q*ie.height);f===void 0&&(f=_(Q,ve));const me=x?_(Q,ve):f;return me.width=Q,me.height=ve,me.getContext("2d").drawImage(T,0,0,Q,ve),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ie.width+"x"+ie.height+") to ("+Q+"x"+ve+")."),me}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ie.width+"x"+ie.height+")."),T;return T}function p(T){return T.generateMipmaps}function d(T){n.generateMipmap(T)}function y(T){return T.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?n.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function S(T,x,k,q,ie=!1){if(T!==null){if(n[T]!==void 0)return n[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let Q=x;if(x===n.RED&&(k===n.FLOAT&&(Q=n.R32F),k===n.HALF_FLOAT&&(Q=n.R16F),k===n.UNSIGNED_BYTE&&(Q=n.R8)),x===n.RED_INTEGER&&(k===n.UNSIGNED_BYTE&&(Q=n.R8UI),k===n.UNSIGNED_SHORT&&(Q=n.R16UI),k===n.UNSIGNED_INT&&(Q=n.R32UI),k===n.BYTE&&(Q=n.R8I),k===n.SHORT&&(Q=n.R16I),k===n.INT&&(Q=n.R32I)),x===n.RG&&(k===n.FLOAT&&(Q=n.RG32F),k===n.HALF_FLOAT&&(Q=n.RG16F),k===n.UNSIGNED_BYTE&&(Q=n.RG8)),x===n.RG_INTEGER&&(k===n.UNSIGNED_BYTE&&(Q=n.RG8UI),k===n.UNSIGNED_SHORT&&(Q=n.RG16UI),k===n.UNSIGNED_INT&&(Q=n.RG32UI),k===n.BYTE&&(Q=n.RG8I),k===n.SHORT&&(Q=n.RG16I),k===n.INT&&(Q=n.RG32I)),x===n.RGB_INTEGER&&(k===n.UNSIGNED_BYTE&&(Q=n.RGB8UI),k===n.UNSIGNED_SHORT&&(Q=n.RGB16UI),k===n.UNSIGNED_INT&&(Q=n.RGB32UI),k===n.BYTE&&(Q=n.RGB8I),k===n.SHORT&&(Q=n.RGB16I),k===n.INT&&(Q=n.RGB32I)),x===n.RGBA_INTEGER&&(k===n.UNSIGNED_BYTE&&(Q=n.RGBA8UI),k===n.UNSIGNED_SHORT&&(Q=n.RGBA16UI),k===n.UNSIGNED_INT&&(Q=n.RGBA32UI),k===n.BYTE&&(Q=n.RGBA8I),k===n.SHORT&&(Q=n.RGBA16I),k===n.INT&&(Q=n.RGBA32I)),x===n.RGB&&k===n.UNSIGNED_INT_5_9_9_9_REV&&(Q=n.RGB9_E5),x===n.RGBA){const ve=ie?Ko:st.getTransfer(q);k===n.FLOAT&&(Q=n.RGBA32F),k===n.HALF_FLOAT&&(Q=n.RGBA16F),k===n.UNSIGNED_BYTE&&(Q=ve===ut?n.SRGB8_ALPHA8:n.RGBA8),k===n.UNSIGNED_SHORT_4_4_4_4&&(Q=n.RGBA4),k===n.UNSIGNED_SHORT_5_5_5_1&&(Q=n.RGB5_A1)}return(Q===n.R16F||Q===n.R32F||Q===n.RG16F||Q===n.RG32F||Q===n.RGBA16F||Q===n.RGBA32F)&&e.get("EXT_color_buffer_float"),Q}function E(T,x){let k;return T?x===null||x===ar||x===Gr?k=n.DEPTH24_STENCIL8:x===pi?k=n.DEPTH32F_STENCIL8:x===Us&&(k=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===ar||x===Gr?k=n.DEPTH_COMPONENT24:x===pi?k=n.DEPTH_COMPONENT32F:x===Us&&(k=n.DEPTH_COMPONENT16),k}function P(T,x){return p(T)===!0||T.isFramebufferTexture&&T.minFilter!==pn&&T.minFilter!==bn?Math.log2(Math.max(x.width,x.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?x.mipmaps.length:1}function R(T){const x=T.target;x.removeEventListener("dispose",R),D(x),x.isVideoTexture&&u.delete(x)}function C(T){const x=T.target;x.removeEventListener("dispose",C),v(x)}function D(T){const x=i.get(T);if(x.__webglInit===void 0)return;const k=T.source,q=h.get(k);if(q){const ie=q[x.__cacheKey];ie.usedTimes--,ie.usedTimes===0&&M(T),Object.keys(q).length===0&&h.delete(k)}i.remove(T)}function M(T){const x=i.get(T);n.deleteTexture(x.__webglTexture);const k=T.source,q=h.get(k);delete q[x.__cacheKey],o.memory.textures--}function v(T){const x=i.get(T);if(T.depthTexture&&(T.depthTexture.dispose(),i.remove(T.depthTexture)),T.isWebGLCubeRenderTarget)for(let q=0;q<6;q++){if(Array.isArray(x.__webglFramebuffer[q]))for(let ie=0;ie<x.__webglFramebuffer[q].length;ie++)n.deleteFramebuffer(x.__webglFramebuffer[q][ie]);else n.deleteFramebuffer(x.__webglFramebuffer[q]);x.__webglDepthbuffer&&n.deleteRenderbuffer(x.__webglDepthbuffer[q])}else{if(Array.isArray(x.__webglFramebuffer))for(let q=0;q<x.__webglFramebuffer.length;q++)n.deleteFramebuffer(x.__webglFramebuffer[q]);else n.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&n.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&n.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let q=0;q<x.__webglColorRenderbuffer.length;q++)x.__webglColorRenderbuffer[q]&&n.deleteRenderbuffer(x.__webglColorRenderbuffer[q]);x.__webglDepthRenderbuffer&&n.deleteRenderbuffer(x.__webglDepthRenderbuffer)}const k=T.textures;for(let q=0,ie=k.length;q<ie;q++){const Q=i.get(k[q]);Q.__webglTexture&&(n.deleteTexture(Q.__webglTexture),o.memory.textures--),i.remove(k[q])}i.remove(T)}let A=0;function N(){A=0}function O(){const T=A;return T>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+r.maxTextures),A+=1,T}function X(T){const x=[];return x.push(T.wrapS),x.push(T.wrapT),x.push(T.wrapR||0),x.push(T.magFilter),x.push(T.minFilter),x.push(T.anisotropy),x.push(T.internalFormat),x.push(T.format),x.push(T.type),x.push(T.generateMipmaps),x.push(T.premultiplyAlpha),x.push(T.flipY),x.push(T.unpackAlignment),x.push(T.colorSpace),x.join()}function ne(T,x){const k=i.get(T);if(T.isVideoTexture&&te(T),T.isRenderTargetTexture===!1&&T.version>0&&k.__version!==T.version){const q=T.image;if(q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ee(k,T,x);return}}t.bindTexture(n.TEXTURE_2D,k.__webglTexture,n.TEXTURE0+x)}function W(T,x){const k=i.get(T);if(T.version>0&&k.__version!==T.version){ee(k,T,x);return}t.bindTexture(n.TEXTURE_2D_ARRAY,k.__webglTexture,n.TEXTURE0+x)}function I(T,x){const k=i.get(T);if(T.version>0&&k.__version!==T.version){ee(k,T,x);return}t.bindTexture(n.TEXTURE_3D,k.__webglTexture,n.TEXTURE0+x)}function B(T,x){const k=i.get(T);if(T.version>0&&k.__version!==T.version){K(k,T,x);return}t.bindTexture(n.TEXTURE_CUBE_MAP,k.__webglTexture,n.TEXTURE0+x)}const ce={[Ds]:n.REPEAT,[nr]:n.CLAMP_TO_EDGE,[Wl]:n.MIRRORED_REPEAT},ue={[pn]:n.NEAREST,[c0]:n.NEAREST_MIPMAP_NEAREST,[Ks]:n.NEAREST_MIPMAP_LINEAR,[bn]:n.LINEAR,[Ba]:n.LINEAR_MIPMAP_NEAREST,[ir]:n.LINEAR_MIPMAP_LINEAR},he={[p0]:n.NEVER,[M0]:n.ALWAYS,[m0]:n.LESS,[ip]:n.LEQUAL,[g0]:n.EQUAL,[x0]:n.GEQUAL,[_0]:n.GREATER,[v0]:n.NOTEQUAL};function Le(T,x){if(x.type===pi&&e.has("OES_texture_float_linear")===!1&&(x.magFilter===bn||x.magFilter===Ba||x.magFilter===Ks||x.magFilter===ir||x.minFilter===bn||x.minFilter===Ba||x.minFilter===Ks||x.minFilter===ir)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(T,n.TEXTURE_WRAP_S,ce[x.wrapS]),n.texParameteri(T,n.TEXTURE_WRAP_T,ce[x.wrapT]),(T===n.TEXTURE_3D||T===n.TEXTURE_2D_ARRAY)&&n.texParameteri(T,n.TEXTURE_WRAP_R,ce[x.wrapR]),n.texParameteri(T,n.TEXTURE_MAG_FILTER,ue[x.magFilter]),n.texParameteri(T,n.TEXTURE_MIN_FILTER,ue[x.minFilter]),x.compareFunction&&(n.texParameteri(T,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(T,n.TEXTURE_COMPARE_FUNC,he[x.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===pn||x.minFilter!==Ks&&x.minFilter!==ir||x.type===pi&&e.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||i.get(x).__currentAnisotropy){const k=e.get("EXT_texture_filter_anisotropic");n.texParameterf(T,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,r.getMaxAnisotropy())),i.get(x).__currentAnisotropy=x.anisotropy}}}function He(T,x){let k=!1;T.__webglInit===void 0&&(T.__webglInit=!0,x.addEventListener("dispose",R));const q=x.source;let ie=h.get(q);ie===void 0&&(ie={},h.set(q,ie));const Q=X(x);if(Q!==T.__cacheKey){ie[Q]===void 0&&(ie[Q]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,k=!0),ie[Q].usedTimes++;const ve=ie[T.__cacheKey];ve!==void 0&&(ie[T.__cacheKey].usedTimes--,ve.usedTimes===0&&M(x)),T.__cacheKey=Q,T.__webglTexture=ie[Q].texture}return k}function ee(T,x,k){let q=n.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(q=n.TEXTURE_2D_ARRAY),x.isData3DTexture&&(q=n.TEXTURE_3D);const ie=He(T,x),Q=x.source;t.bindTexture(q,T.__webglTexture,n.TEXTURE0+k);const ve=i.get(Q);if(Q.version!==ve.__version||ie===!0){t.activeTexture(n.TEXTURE0+k);const me=st.getPrimaries(st.workingColorSpace),xe=x.colorSpace===Pi?null:st.getPrimaries(x.colorSpace),Ve=x.colorSpace===Pi||me===xe?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,x.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,x.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ve);let pe=g(x.image,!1,r.maxTextureSize);pe=fe(x,pe);const Ee=s.convert(x.format,x.colorSpace),Ne=s.convert(x.type);let Ie=S(x.internalFormat,Ee,Ne,x.colorSpace,x.isVideoTexture);Le(q,x);let ye;const Ze=x.mipmaps,$e=x.isVideoTexture!==!0,mt=ve.__version===void 0||ie===!0,z=Q.dataReady,be=P(x,pe);if(x.isDepthTexture)Ie=E(x.format===Wr,x.type),mt&&($e?t.texStorage2D(n.TEXTURE_2D,1,Ie,pe.width,pe.height):t.texImage2D(n.TEXTURE_2D,0,Ie,pe.width,pe.height,0,Ee,Ne,null));else if(x.isDataTexture)if(Ze.length>0){$e&&mt&&t.texStorage2D(n.TEXTURE_2D,be,Ie,Ze[0].width,Ze[0].height);for(let re=0,de=Ze.length;re<de;re++)ye=Ze[re],$e?z&&t.texSubImage2D(n.TEXTURE_2D,re,0,0,ye.width,ye.height,Ee,Ne,ye.data):t.texImage2D(n.TEXTURE_2D,re,Ie,ye.width,ye.height,0,Ee,Ne,ye.data);x.generateMipmaps=!1}else $e?(mt&&t.texStorage2D(n.TEXTURE_2D,be,Ie,pe.width,pe.height),z&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,pe.width,pe.height,Ee,Ne,pe.data)):t.texImage2D(n.TEXTURE_2D,0,Ie,pe.width,pe.height,0,Ee,Ne,pe.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){$e&&mt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,be,Ie,Ze[0].width,Ze[0].height,pe.depth);for(let re=0,de=Ze.length;re<de;re++)if(ye=Ze[re],x.format!==Tn)if(Ee!==null)if($e){if(z)if(x.layerUpdates.size>0){const Ae=zf(ye.width,ye.height,x.format,x.type);for(const we of x.layerUpdates){const Ye=ye.data.subarray(we*Ae/ye.data.BYTES_PER_ELEMENT,(we+1)*Ae/ye.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,re,0,0,we,ye.width,ye.height,1,Ee,Ye)}x.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,re,0,0,0,ye.width,ye.height,pe.depth,Ee,ye.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,re,Ie,ye.width,ye.height,pe.depth,0,ye.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else $e?z&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,re,0,0,0,ye.width,ye.height,pe.depth,Ee,Ne,ye.data):t.texImage3D(n.TEXTURE_2D_ARRAY,re,Ie,ye.width,ye.height,pe.depth,0,Ee,Ne,ye.data)}else{$e&&mt&&t.texStorage2D(n.TEXTURE_2D,be,Ie,Ze[0].width,Ze[0].height);for(let re=0,de=Ze.length;re<de;re++)ye=Ze[re],x.format!==Tn?Ee!==null?$e?z&&t.compressedTexSubImage2D(n.TEXTURE_2D,re,0,0,ye.width,ye.height,Ee,ye.data):t.compressedTexImage2D(n.TEXTURE_2D,re,Ie,ye.width,ye.height,0,ye.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):$e?z&&t.texSubImage2D(n.TEXTURE_2D,re,0,0,ye.width,ye.height,Ee,Ne,ye.data):t.texImage2D(n.TEXTURE_2D,re,Ie,ye.width,ye.height,0,Ee,Ne,ye.data)}else if(x.isDataArrayTexture)if($e){if(mt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,be,Ie,pe.width,pe.height,pe.depth),z)if(x.layerUpdates.size>0){const re=zf(pe.width,pe.height,x.format,x.type);for(const de of x.layerUpdates){const Ae=pe.data.subarray(de*re/pe.data.BYTES_PER_ELEMENT,(de+1)*re/pe.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,de,pe.width,pe.height,1,Ee,Ne,Ae)}x.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,pe.width,pe.height,pe.depth,Ee,Ne,pe.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Ie,pe.width,pe.height,pe.depth,0,Ee,Ne,pe.data);else if(x.isData3DTexture)$e?(mt&&t.texStorage3D(n.TEXTURE_3D,be,Ie,pe.width,pe.height,pe.depth),z&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,pe.width,pe.height,pe.depth,Ee,Ne,pe.data)):t.texImage3D(n.TEXTURE_3D,0,Ie,pe.width,pe.height,pe.depth,0,Ee,Ne,pe.data);else if(x.isFramebufferTexture){if(mt)if($e)t.texStorage2D(n.TEXTURE_2D,be,Ie,pe.width,pe.height);else{let re=pe.width,de=pe.height;for(let Ae=0;Ae<be;Ae++)t.texImage2D(n.TEXTURE_2D,Ae,Ie,re,de,0,Ee,Ne,null),re>>=1,de>>=1}}else if(Ze.length>0){if($e&&mt){const re=$(Ze[0]);t.texStorage2D(n.TEXTURE_2D,be,Ie,re.width,re.height)}for(let re=0,de=Ze.length;re<de;re++)ye=Ze[re],$e?z&&t.texSubImage2D(n.TEXTURE_2D,re,0,0,Ee,Ne,ye):t.texImage2D(n.TEXTURE_2D,re,Ie,Ee,Ne,ye);x.generateMipmaps=!1}else if($e){if(mt){const re=$(pe);t.texStorage2D(n.TEXTURE_2D,be,Ie,re.width,re.height)}z&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Ee,Ne,pe)}else t.texImage2D(n.TEXTURE_2D,0,Ie,Ee,Ne,pe);p(x)&&d(q),ve.__version=Q.version,x.onUpdate&&x.onUpdate(x)}T.__version=x.version}function K(T,x,k){if(x.image.length!==6)return;const q=He(T,x),ie=x.source;t.bindTexture(n.TEXTURE_CUBE_MAP,T.__webglTexture,n.TEXTURE0+k);const Q=i.get(ie);if(ie.version!==Q.__version||q===!0){t.activeTexture(n.TEXTURE0+k);const ve=st.getPrimaries(st.workingColorSpace),me=x.colorSpace===Pi?null:st.getPrimaries(x.colorSpace),xe=x.colorSpace===Pi||ve===me?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,x.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,x.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,xe);const Ve=x.isCompressedTexture||x.image[0].isCompressedTexture,pe=x.image[0]&&x.image[0].isDataTexture,Ee=[];for(let de=0;de<6;de++)!Ve&&!pe?Ee[de]=g(x.image[de],!0,r.maxCubemapSize):Ee[de]=pe?x.image[de].image:x.image[de],Ee[de]=fe(x,Ee[de]);const Ne=Ee[0],Ie=s.convert(x.format,x.colorSpace),ye=s.convert(x.type),Ze=S(x.internalFormat,Ie,ye,x.colorSpace),$e=x.isVideoTexture!==!0,mt=Q.__version===void 0||q===!0,z=ie.dataReady;let be=P(x,Ne);Le(n.TEXTURE_CUBE_MAP,x);let re;if(Ve){$e&&mt&&t.texStorage2D(n.TEXTURE_CUBE_MAP,be,Ze,Ne.width,Ne.height);for(let de=0;de<6;de++){re=Ee[de].mipmaps;for(let Ae=0;Ae<re.length;Ae++){const we=re[Ae];x.format!==Tn?Ie!==null?$e?z&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ae,0,0,we.width,we.height,Ie,we.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ae,Ze,we.width,we.height,0,we.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):$e?z&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ae,0,0,we.width,we.height,Ie,ye,we.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ae,Ze,we.width,we.height,0,Ie,ye,we.data)}}}else{if(re=x.mipmaps,$e&&mt){re.length>0&&be++;const de=$(Ee[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,be,Ze,de.width,de.height)}for(let de=0;de<6;de++)if(pe){$e?z&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,0,0,Ee[de].width,Ee[de].height,Ie,ye,Ee[de].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,Ze,Ee[de].width,Ee[de].height,0,Ie,ye,Ee[de].data);for(let Ae=0;Ae<re.length;Ae++){const Ye=re[Ae].image[de].image;$e?z&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ae+1,0,0,Ye.width,Ye.height,Ie,ye,Ye.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ae+1,Ze,Ye.width,Ye.height,0,Ie,ye,Ye.data)}}else{$e?z&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,0,0,Ie,ye,Ee[de]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,Ze,Ie,ye,Ee[de]);for(let Ae=0;Ae<re.length;Ae++){const we=re[Ae];$e?z&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ae+1,0,0,Ie,ye,we.image[de]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ae+1,Ze,Ie,ye,we.image[de])}}}p(x)&&d(n.TEXTURE_CUBE_MAP),Q.__version=ie.version,x.onUpdate&&x.onUpdate(x)}T.__version=x.version}function ae(T,x,k,q,ie,Q){const ve=s.convert(k.format,k.colorSpace),me=s.convert(k.type),xe=S(k.internalFormat,ve,me,k.colorSpace),Ve=i.get(x),pe=i.get(k);if(pe.__renderTarget=x,!Ve.__hasExternalTextures){const Ee=Math.max(1,x.width>>Q),Ne=Math.max(1,x.height>>Q);ie===n.TEXTURE_3D||ie===n.TEXTURE_2D_ARRAY?t.texImage3D(ie,Q,xe,Ee,Ne,x.depth,0,ve,me,null):t.texImage2D(ie,Q,xe,Ee,Ne,0,ve,me,null)}t.bindFramebuffer(n.FRAMEBUFFER,T),le(x)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,q,ie,pe.__webglTexture,0,J(x)):(ie===n.TEXTURE_2D||ie>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,q,ie,pe.__webglTexture,Q),t.bindFramebuffer(n.FRAMEBUFFER,null)}function se(T,x,k){if(n.bindRenderbuffer(n.RENDERBUFFER,T),x.depthBuffer){const q=x.depthTexture,ie=q&&q.isDepthTexture?q.type:null,Q=E(x.stencilBuffer,ie),ve=x.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,me=J(x);le(x)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,me,Q,x.width,x.height):k?n.renderbufferStorageMultisample(n.RENDERBUFFER,me,Q,x.width,x.height):n.renderbufferStorage(n.RENDERBUFFER,Q,x.width,x.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ve,n.RENDERBUFFER,T)}else{const q=x.textures;for(let ie=0;ie<q.length;ie++){const Q=q[ie],ve=s.convert(Q.format,Q.colorSpace),me=s.convert(Q.type),xe=S(Q.internalFormat,ve,me,Q.colorSpace),Ve=J(x);k&&le(x)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ve,xe,x.width,x.height):le(x)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ve,xe,x.width,x.height):n.renderbufferStorage(n.RENDERBUFFER,xe,x.width,x.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function _e(T,x){if(x&&x.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,T),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const q=i.get(x.depthTexture);q.__renderTarget=x,(!q.__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),ne(x.depthTexture,0);const ie=q.__webglTexture,Q=J(x);if(x.depthTexture.format===Nr)le(x)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ie,0,Q):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ie,0);else if(x.depthTexture.format===Wr)le(x)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ie,0,Q):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ie,0);else throw new Error("Unknown depthTexture format")}function Ue(T){const x=i.get(T),k=T.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==T.depthTexture){const q=T.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),q){const ie=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,q.removeEventListener("dispose",ie)};q.addEventListener("dispose",ie),x.__depthDisposeCallback=ie}x.__boundDepthTexture=q}if(T.depthTexture&&!x.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");_e(x.__webglFramebuffer,T)}else if(k){x.__webglDepthbuffer=[];for(let q=0;q<6;q++)if(t.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer[q]),x.__webglDepthbuffer[q]===void 0)x.__webglDepthbuffer[q]=n.createRenderbuffer(),se(x.__webglDepthbuffer[q],T,!1);else{const ie=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Q=x.__webglDepthbuffer[q];n.bindRenderbuffer(n.RENDERBUFFER,Q),n.framebufferRenderbuffer(n.FRAMEBUFFER,ie,n.RENDERBUFFER,Q)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=n.createRenderbuffer(),se(x.__webglDepthbuffer,T,!1);else{const q=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ie=x.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ie),n.framebufferRenderbuffer(n.FRAMEBUFFER,q,n.RENDERBUFFER,ie)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Be(T,x,k){const q=i.get(T);x!==void 0&&ae(q.__webglFramebuffer,T,T.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),k!==void 0&&Ue(T)}function L(T){const x=T.texture,k=i.get(T),q=i.get(x);T.addEventListener("dispose",C);const ie=T.textures,Q=T.isWebGLCubeRenderTarget===!0,ve=ie.length>1;if(ve||(q.__webglTexture===void 0&&(q.__webglTexture=n.createTexture()),q.__version=x.version,o.memory.textures++),Q){k.__webglFramebuffer=[];for(let me=0;me<6;me++)if(x.mipmaps&&x.mipmaps.length>0){k.__webglFramebuffer[me]=[];for(let xe=0;xe<x.mipmaps.length;xe++)k.__webglFramebuffer[me][xe]=n.createFramebuffer()}else k.__webglFramebuffer[me]=n.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){k.__webglFramebuffer=[];for(let me=0;me<x.mipmaps.length;me++)k.__webglFramebuffer[me]=n.createFramebuffer()}else k.__webglFramebuffer=n.createFramebuffer();if(ve)for(let me=0,xe=ie.length;me<xe;me++){const Ve=i.get(ie[me]);Ve.__webglTexture===void 0&&(Ve.__webglTexture=n.createTexture(),o.memory.textures++)}if(T.samples>0&&le(T)===!1){k.__webglMultisampledFramebuffer=n.createFramebuffer(),k.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let me=0;me<ie.length;me++){const xe=ie[me];k.__webglColorRenderbuffer[me]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,k.__webglColorRenderbuffer[me]);const Ve=s.convert(xe.format,xe.colorSpace),pe=s.convert(xe.type),Ee=S(xe.internalFormat,Ve,pe,xe.colorSpace,T.isXRRenderTarget===!0),Ne=J(T);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ne,Ee,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+me,n.RENDERBUFFER,k.__webglColorRenderbuffer[me])}n.bindRenderbuffer(n.RENDERBUFFER,null),T.depthBuffer&&(k.__webglDepthRenderbuffer=n.createRenderbuffer(),se(k.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Q){t.bindTexture(n.TEXTURE_CUBE_MAP,q.__webglTexture),Le(n.TEXTURE_CUBE_MAP,x);for(let me=0;me<6;me++)if(x.mipmaps&&x.mipmaps.length>0)for(let xe=0;xe<x.mipmaps.length;xe++)ae(k.__webglFramebuffer[me][xe],T,x,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+me,xe);else ae(k.__webglFramebuffer[me],T,x,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+me,0);p(x)&&d(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ve){for(let me=0,xe=ie.length;me<xe;me++){const Ve=ie[me],pe=i.get(Ve);t.bindTexture(n.TEXTURE_2D,pe.__webglTexture),Le(n.TEXTURE_2D,Ve),ae(k.__webglFramebuffer,T,Ve,n.COLOR_ATTACHMENT0+me,n.TEXTURE_2D,0),p(Ve)&&d(n.TEXTURE_2D)}t.unbindTexture()}else{let me=n.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(me=T.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(me,q.__webglTexture),Le(me,x),x.mipmaps&&x.mipmaps.length>0)for(let xe=0;xe<x.mipmaps.length;xe++)ae(k.__webglFramebuffer[xe],T,x,n.COLOR_ATTACHMENT0,me,xe);else ae(k.__webglFramebuffer,T,x,n.COLOR_ATTACHMENT0,me,0);p(x)&&d(me),t.unbindTexture()}T.depthBuffer&&Ue(T)}function F(T){const x=T.textures;for(let k=0,q=x.length;k<q;k++){const ie=x[k];if(p(ie)){const Q=y(T),ve=i.get(ie).__webglTexture;t.bindTexture(Q,ve),d(Q),t.unbindTexture()}}}const G=[],w=[];function oe(T){if(T.samples>0){if(le(T)===!1){const x=T.textures,k=T.width,q=T.height;let ie=n.COLOR_BUFFER_BIT;const Q=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ve=i.get(T),me=x.length>1;if(me)for(let xe=0;xe<x.length;xe++)t.bindFramebuffer(n.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+xe,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,ve.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+xe,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,ve.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ve.__webglFramebuffer);for(let xe=0;xe<x.length;xe++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(ie|=n.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(ie|=n.STENCIL_BUFFER_BIT)),me){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ve.__webglColorRenderbuffer[xe]);const Ve=i.get(x[xe]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Ve,0)}n.blitFramebuffer(0,0,k,q,0,0,k,q,ie,n.NEAREST),l===!0&&(G.length=0,w.length=0,G.push(n.COLOR_ATTACHMENT0+xe),T.depthBuffer&&T.resolveDepthBuffer===!1&&(G.push(Q),w.push(Q),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,w)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,G))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),me)for(let xe=0;xe<x.length;xe++){t.bindFramebuffer(n.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+xe,n.RENDERBUFFER,ve.__webglColorRenderbuffer[xe]);const Ve=i.get(x[xe]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,ve.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+xe,n.TEXTURE_2D,Ve,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ve.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&l){const x=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[x])}}}function J(T){return Math.min(r.maxSamples,T.samples)}function le(T){const x=i.get(T);return T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function te(T){const x=o.render.frame;u.get(T)!==x&&(u.set(T,x),T.update())}function fe(T,x){const k=T.colorSpace,q=T.format,ie=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||k!==Xr&&k!==Pi&&(st.getTransfer(k)===ut?(q!==Tn||ie!==_i)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",k)),x}function $(T){return typeof HTMLImageElement!="undefined"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame!="undefined"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=O,this.resetTextureUnits=N,this.setTexture2D=ne,this.setTexture2DArray=W,this.setTexture3D=I,this.setTextureCube=B,this.rebindTextures=Be,this.setupRenderTarget=L,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=oe,this.setupDepthRenderbuffer=Ue,this.setupFrameBufferTexture=ae,this.useMultisampledRTT=le}function NE(n,e){function t(i,r=Pi){let s;const o=st.getTransfer(r);if(i===_i)return n.UNSIGNED_BYTE;if(i===eu)return n.UNSIGNED_SHORT_4_4_4_4;if(i===tu)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Kh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===qh)return n.BYTE;if(i===Yh)return n.SHORT;if(i===Us)return n.UNSIGNED_SHORT;if(i===Qc)return n.INT;if(i===ar)return n.UNSIGNED_INT;if(i===pi)return n.FLOAT;if(i===Fs)return n.HALF_FLOAT;if(i===jh)return n.ALPHA;if(i===Zh)return n.RGB;if(i===Tn)return n.RGBA;if(i===Jh)return n.LUMINANCE;if(i===Qh)return n.LUMINANCE_ALPHA;if(i===Nr)return n.DEPTH_COMPONENT;if(i===Wr)return n.DEPTH_STENCIL;if(i===ep)return n.RED;if(i===nu)return n.RED_INTEGER;if(i===tp)return n.RG;if(i===iu)return n.RG_INTEGER;if(i===ru)return n.RGBA_INTEGER;if(i===wo||i===Ao||i===Ro||i===Co)if(o===ut)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===wo)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ao)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ro)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Co)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===wo)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ao)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ro)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Co)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Xl||i===$l||i===ql||i===Yl)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Xl)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===$l)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ql)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Yl)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Kl||i===jl||i===Zl)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Kl||i===jl)return o===ut?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Zl)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Jl||i===Ql||i===ec||i===tc||i===nc||i===ic||i===rc||i===sc||i===oc||i===ac||i===lc||i===cc||i===uc||i===fc)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Jl)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ql)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===ec)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===tc)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===nc)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===ic)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===rc)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===sc)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===oc)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ac)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===lc)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===cc)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===uc)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===fc)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Po||i===dc||i===hc)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===Po)return o===ut?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===dc)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===hc)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===np||i===pc||i===mc||i===gc)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===Po)return s.COMPRESSED_RED_RGTC1_EXT;if(i===pc)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===mc)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===gc)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Gr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const FE=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,OE=`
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

}`;class BE{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){const r=new Jt,s=e.properties.get(r);s.__webglTexture=t.texture,(t.depthNear!==i.depthNear||t.depthFar!==i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new Rn({vertexShader:FE,fragmentShader:OE,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new jt(new cr(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class kE extends Zr{constructor(e,t){super();const i=this;let r=null,s=1,o=null,a="local-floor",l=1,c=null,u=null,f=null,h=null,m=null,_=null;const g=new BE,p=t.getContextAttributes();let d=null,y=null;const S=[],E=[],P=new dt;let R=null;const C=new Sn;C.viewport=new wt;const D=new Sn;D.viewport=new wt;const M=[C,D],v=new sx;let A=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ee){let K=S[ee];return K===void 0&&(K=new sl,S[ee]=K),K.getTargetRaySpace()},this.getControllerGrip=function(ee){let K=S[ee];return K===void 0&&(K=new sl,S[ee]=K),K.getGripSpace()},this.getHand=function(ee){let K=S[ee];return K===void 0&&(K=new sl,S[ee]=K),K.getHandSpace()};function O(ee){const K=E.indexOf(ee.inputSource);if(K===-1)return;const ae=S[K];ae!==void 0&&(ae.update(ee.inputSource,ee.frame,c||o),ae.dispatchEvent({type:ee.type,data:ee.inputSource}))}function X(){r.removeEventListener("select",O),r.removeEventListener("selectstart",O),r.removeEventListener("selectend",O),r.removeEventListener("squeeze",O),r.removeEventListener("squeezestart",O),r.removeEventListener("squeezeend",O),r.removeEventListener("end",X),r.removeEventListener("inputsourceschange",ne);for(let ee=0;ee<S.length;ee++){const K=E[ee];K!==null&&(E[ee]=null,S[ee].disconnect(K))}A=null,N=null,g.reset(),e.setRenderTarget(d),m=null,h=null,f=null,r=null,y=null,He.stop(),i.isPresenting=!1,e.setPixelRatio(R),e.setSize(P.width,P.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ee){s=ee,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ee){a=ee,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(ee){c=ee},this.getBaseLayer=function(){return h!==null?h:m},this.getBinding=function(){return f},this.getFrame=function(){return _},this.getSession=function(){return r},this.setSession=async function(ee){if(r=ee,r!==null){if(d=e.getRenderTarget(),r.addEventListener("select",O),r.addEventListener("selectstart",O),r.addEventListener("selectend",O),r.addEventListener("squeeze",O),r.addEventListener("squeezestart",O),r.addEventListener("squeezeend",O),r.addEventListener("end",X),r.addEventListener("inputsourceschange",ne),p.xrCompatible!==!0&&await t.makeXRCompatible(),R=e.getPixelRatio(),e.getSize(P),typeof XRWebGLBinding!="undefined"&&"createProjectionLayer"in XRWebGLBinding.prototype){let ae=null,se=null,_e=null;p.depth&&(_e=p.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ae=p.stencil?Wr:Nr,se=p.stencil?Gr:ar);const Ue={colorFormat:t.RGBA8,depthFormat:_e,scaleFactor:s};f=new XRWebGLBinding(r,t),h=f.createProjectionLayer(Ue),r.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),y=new lr(h.textureWidth,h.textureHeight,{format:Tn,type:_i,depthTexture:new mp(h.textureWidth,h.textureHeight,se,void 0,void 0,void 0,void 0,void 0,void 0,ae),stencilBuffer:p.stencil,colorSpace:e.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1})}else{const ae={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:s};m=new XRWebGLLayer(r,t,ae),r.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),y=new lr(m.framebufferWidth,m.framebufferHeight,{format:Tn,type:_i,colorSpace:e.outputColorSpace,stencilBuffer:p.stencil})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),He.setContext(r),He.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function ne(ee){for(let K=0;K<ee.removed.length;K++){const ae=ee.removed[K],se=E.indexOf(ae);se>=0&&(E[se]=null,S[se].disconnect(ae))}for(let K=0;K<ee.added.length;K++){const ae=ee.added[K];let se=E.indexOf(ae);if(se===-1){for(let Ue=0;Ue<S.length;Ue++)if(Ue>=E.length){E.push(ae),se=Ue;break}else if(E[Ue]===null){E[Ue]=ae,se=Ue;break}if(se===-1)break}const _e=S[se];_e&&_e.connect(ae)}}const W=new Y,I=new Y;function B(ee,K,ae){W.setFromMatrixPosition(K.matrixWorld),I.setFromMatrixPosition(ae.matrixWorld);const se=W.distanceTo(I),_e=K.projectionMatrix.elements,Ue=ae.projectionMatrix.elements,Be=_e[14]/(_e[10]-1),L=_e[14]/(_e[10]+1),F=(_e[9]+1)/_e[5],G=(_e[9]-1)/_e[5],w=(_e[8]-1)/_e[0],oe=(Ue[8]+1)/Ue[0],J=Be*w,le=Be*oe,te=se/(-w+oe),fe=te*-w;if(K.matrixWorld.decompose(ee.position,ee.quaternion,ee.scale),ee.translateX(fe),ee.translateZ(te),ee.matrixWorld.compose(ee.position,ee.quaternion,ee.scale),ee.matrixWorldInverse.copy(ee.matrixWorld).invert(),_e[10]===-1)ee.projectionMatrix.copy(K.projectionMatrix),ee.projectionMatrixInverse.copy(K.projectionMatrixInverse);else{const $=Be+te,T=L+te,x=J-fe,k=le+(se-fe),q=F*L/T*$,ie=G*L/T*$;ee.projectionMatrix.makePerspective(x,k,q,ie,$,T),ee.projectionMatrixInverse.copy(ee.projectionMatrix).invert()}}function ce(ee,K){K===null?ee.matrixWorld.copy(ee.matrix):ee.matrixWorld.multiplyMatrices(K.matrixWorld,ee.matrix),ee.matrixWorldInverse.copy(ee.matrixWorld).invert()}this.updateCamera=function(ee){if(r===null)return;let K=ee.near,ae=ee.far;g.texture!==null&&(g.depthNear>0&&(K=g.depthNear),g.depthFar>0&&(ae=g.depthFar)),v.near=D.near=C.near=K,v.far=D.far=C.far=ae,(A!==v.near||N!==v.far)&&(r.updateRenderState({depthNear:v.near,depthFar:v.far}),A=v.near,N=v.far),C.layers.mask=ee.layers.mask|2,D.layers.mask=ee.layers.mask|4,v.layers.mask=C.layers.mask|D.layers.mask;const se=ee.parent,_e=v.cameras;ce(v,se);for(let Ue=0;Ue<_e.length;Ue++)ce(_e[Ue],se);_e.length===2?B(v,C,D):v.projectionMatrix.copy(C.projectionMatrix),ue(ee,v,se)};function ue(ee,K,ae){ae===null?ee.matrix.copy(K.matrixWorld):(ee.matrix.copy(ae.matrixWorld),ee.matrix.invert(),ee.matrix.multiply(K.matrixWorld)),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.updateMatrixWorld(!0),ee.projectionMatrix.copy(K.projectionMatrix),ee.projectionMatrixInverse.copy(K.projectionMatrixInverse),ee.isPerspectiveCamera&&(ee.fov=_c*2*Math.atan(1/ee.projectionMatrix.elements[5]),ee.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(h===null&&m===null))return l},this.setFoveation=function(ee){l=ee,h!==null&&(h.fixedFoveation=ee),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=ee)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(v)};let he=null;function Le(ee,K){if(u=K.getViewerPose(c||o),_=K,u!==null){const ae=u.views;m!==null&&(e.setRenderTargetFramebuffer(y,m.framebuffer),e.setRenderTarget(y));let se=!1;ae.length!==v.cameras.length&&(v.cameras.length=0,se=!0);for(let Be=0;Be<ae.length;Be++){const L=ae[Be];let F=null;if(m!==null)F=m.getViewport(L);else{const w=f.getViewSubImage(h,L);F=w.viewport,Be===0&&(e.setRenderTargetTextures(y,w.colorTexture,h.ignoreDepthValues?void 0:w.depthStencilTexture),e.setRenderTarget(y))}let G=M[Be];G===void 0&&(G=new Sn,G.layers.enable(Be),G.viewport=new wt,M[Be]=G),G.matrix.fromArray(L.transform.matrix),G.matrix.decompose(G.position,G.quaternion,G.scale),G.projectionMatrix.fromArray(L.projectionMatrix),G.projectionMatrixInverse.copy(G.projectionMatrix).invert(),G.viewport.set(F.x,F.y,F.width,F.height),Be===0&&(v.matrix.copy(G.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),se===!0&&v.cameras.push(G)}const _e=r.enabledFeatures;if(_e&&_e.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&f){const Be=f.getDepthInformation(ae[0]);Be&&Be.isValid&&Be.texture&&g.init(e,Be,r.renderState)}}for(let ae=0;ae<S.length;ae++){const se=E[ae],_e=S[ae];se!==null&&_e!==void 0&&_e.update(se,K,c||o)}he&&he(ee,K),K.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:K}),_=null}const He=new _p;He.setAnimationLoop(Le),this.setAnimationLoop=function(ee){he=ee},this.dispose=function(){}}}const qi=new vi,zE=new Mt;function HE(n,e){function t(p,d){p.matrixAutoUpdate===!0&&p.updateMatrix(),d.value.copy(p.matrix)}function i(p,d){d.color.getRGB(p.fogColor.value,up(n)),d.isFog?(p.fogNear.value=d.near,p.fogFar.value=d.far):d.isFogExp2&&(p.fogDensity.value=d.density)}function r(p,d,y,S,E){d.isMeshBasicMaterial||d.isMeshLambertMaterial?s(p,d):d.isMeshToonMaterial?(s(p,d),f(p,d)):d.isMeshPhongMaterial?(s(p,d),u(p,d)):d.isMeshStandardMaterial?(s(p,d),h(p,d),d.isMeshPhysicalMaterial&&m(p,d,E)):d.isMeshMatcapMaterial?(s(p,d),_(p,d)):d.isMeshDepthMaterial?s(p,d):d.isMeshDistanceMaterial?(s(p,d),g(p,d)):d.isMeshNormalMaterial?s(p,d):d.isLineBasicMaterial?(o(p,d),d.isLineDashedMaterial&&a(p,d)):d.isPointsMaterial?l(p,d,y,S):d.isSpriteMaterial?c(p,d):d.isShadowMaterial?(p.color.value.copy(d.color),p.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function s(p,d){p.opacity.value=d.opacity,d.color&&p.diffuse.value.copy(d.color),d.emissive&&p.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(p.map.value=d.map,t(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,t(d.alphaMap,p.alphaMapTransform)),d.bumpMap&&(p.bumpMap.value=d.bumpMap,t(d.bumpMap,p.bumpMapTransform),p.bumpScale.value=d.bumpScale,d.side===an&&(p.bumpScale.value*=-1)),d.normalMap&&(p.normalMap.value=d.normalMap,t(d.normalMap,p.normalMapTransform),p.normalScale.value.copy(d.normalScale),d.side===an&&p.normalScale.value.negate()),d.displacementMap&&(p.displacementMap.value=d.displacementMap,t(d.displacementMap,p.displacementMapTransform),p.displacementScale.value=d.displacementScale,p.displacementBias.value=d.displacementBias),d.emissiveMap&&(p.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,p.emissiveMapTransform)),d.specularMap&&(p.specularMap.value=d.specularMap,t(d.specularMap,p.specularMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest);const y=e.get(d),S=y.envMap,E=y.envMapRotation;S&&(p.envMap.value=S,qi.copy(E),qi.x*=-1,qi.y*=-1,qi.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(qi.y*=-1,qi.z*=-1),p.envMapRotation.value.setFromMatrix4(zE.makeRotationFromEuler(qi)),p.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=d.reflectivity,p.ior.value=d.ior,p.refractionRatio.value=d.refractionRatio),d.lightMap&&(p.lightMap.value=d.lightMap,p.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,p.lightMapTransform)),d.aoMap&&(p.aoMap.value=d.aoMap,p.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,p.aoMapTransform))}function o(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,d.map&&(p.map.value=d.map,t(d.map,p.mapTransform))}function a(p,d){p.dashSize.value=d.dashSize,p.totalSize.value=d.dashSize+d.gapSize,p.scale.value=d.scale}function l(p,d,y,S){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.size.value=d.size*y,p.scale.value=S*.5,d.map&&(p.map.value=d.map,t(d.map,p.uvTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,t(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function c(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.rotation.value=d.rotation,d.map&&(p.map.value=d.map,t(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,t(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function u(p,d){p.specular.value.copy(d.specular),p.shininess.value=Math.max(d.shininess,1e-4)}function f(p,d){d.gradientMap&&(p.gradientMap.value=d.gradientMap)}function h(p,d){p.metalness.value=d.metalness,d.metalnessMap&&(p.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,p.metalnessMapTransform)),p.roughness.value=d.roughness,d.roughnessMap&&(p.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,p.roughnessMapTransform)),d.envMap&&(p.envMapIntensity.value=d.envMapIntensity)}function m(p,d,y){p.ior.value=d.ior,d.sheen>0&&(p.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),p.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(p.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,p.sheenColorMapTransform)),d.sheenRoughnessMap&&(p.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,p.sheenRoughnessMapTransform))),d.clearcoat>0&&(p.clearcoat.value=d.clearcoat,p.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(p.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,p.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(p.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===an&&p.clearcoatNormalScale.value.negate())),d.dispersion>0&&(p.dispersion.value=d.dispersion),d.iridescence>0&&(p.iridescence.value=d.iridescence,p.iridescenceIOR.value=d.iridescenceIOR,p.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(p.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,p.iridescenceMapTransform)),d.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),d.transmission>0&&(p.transmission.value=d.transmission,p.transmissionSamplerMap.value=y.texture,p.transmissionSamplerSize.value.set(y.width,y.height),d.transmissionMap&&(p.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,p.transmissionMapTransform)),p.thickness.value=d.thickness,d.thicknessMap&&(p.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=d.attenuationDistance,p.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(p.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(p.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=d.specularIntensity,p.specularColor.value.copy(d.specularColor),d.specularColorMap&&(p.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,p.specularColorMapTransform)),d.specularIntensityMap&&(p.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,p.specularIntensityMapTransform))}function _(p,d){d.matcap&&(p.matcap.value=d.matcap)}function g(p,d){const y=e.get(d).light;p.referencePosition.value.setFromMatrixPosition(y.matrixWorld),p.nearDistance.value=y.shadow.camera.near,p.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function VE(n,e,t,i){let r={},s={},o=[];const a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,S){const E=S.program;i.uniformBlockBinding(y,E)}function c(y,S){let E=r[y.id];E===void 0&&(_(y),E=u(y),r[y.id]=E,y.addEventListener("dispose",p));const P=S.program;i.updateUBOMapping(y,P);const R=e.render.frame;s[y.id]!==R&&(h(y),s[y.id]=R)}function u(y){const S=f();y.__bindingPointIndex=S;const E=n.createBuffer(),P=y.__size,R=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,E),n.bufferData(n.UNIFORM_BUFFER,P,R),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,S,E),E}function f(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(y){const S=r[y.id],E=y.uniforms,P=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,S);for(let R=0,C=E.length;R<C;R++){const D=Array.isArray(E[R])?E[R]:[E[R]];for(let M=0,v=D.length;M<v;M++){const A=D[M];if(m(A,R,M,P)===!0){const N=A.__offset,O=Array.isArray(A.value)?A.value:[A.value];let X=0;for(let ne=0;ne<O.length;ne++){const W=O[ne],I=g(W);typeof W=="number"||typeof W=="boolean"?(A.__data[0]=W,n.bufferSubData(n.UNIFORM_BUFFER,N+X,A.__data)):W.isMatrix3?(A.__data[0]=W.elements[0],A.__data[1]=W.elements[1],A.__data[2]=W.elements[2],A.__data[3]=0,A.__data[4]=W.elements[3],A.__data[5]=W.elements[4],A.__data[6]=W.elements[5],A.__data[7]=0,A.__data[8]=W.elements[6],A.__data[9]=W.elements[7],A.__data[10]=W.elements[8],A.__data[11]=0):(W.toArray(A.__data,X),X+=I.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,N,A.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function m(y,S,E,P){const R=y.value,C=S+"_"+E;if(P[C]===void 0)return typeof R=="number"||typeof R=="boolean"?P[C]=R:P[C]=R.clone(),!0;{const D=P[C];if(typeof R=="number"||typeof R=="boolean"){if(D!==R)return P[C]=R,!0}else if(D.equals(R)===!1)return D.copy(R),!0}return!1}function _(y){const S=y.uniforms;let E=0;const P=16;for(let C=0,D=S.length;C<D;C++){const M=Array.isArray(S[C])?S[C]:[S[C]];for(let v=0,A=M.length;v<A;v++){const N=M[v],O=Array.isArray(N.value)?N.value:[N.value];for(let X=0,ne=O.length;X<ne;X++){const W=O[X],I=g(W),B=E%P,ce=B%I.boundary,ue=B+ce;E+=ce,ue!==0&&P-ue<I.storage&&(E+=P-ue),N.__data=new Float32Array(I.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=E,E+=I.storage}}}const R=E%P;return R>0&&(E+=P-R),y.__size=E,y.__cache={},this}function g(y){const S={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(S.boundary=4,S.storage=4):y.isVector2?(S.boundary=8,S.storage=8):y.isVector3||y.isColor?(S.boundary=16,S.storage=12):y.isVector4?(S.boundary=16,S.storage=16):y.isMatrix3?(S.boundary=48,S.storage=48):y.isMatrix4?(S.boundary=64,S.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),S}function p(y){const S=y.target;S.removeEventListener("dispose",p);const E=o.indexOf(S.__bindingPointIndex);o.splice(E,1),n.deleteBuffer(r[S.id]),delete r[S.id],delete s[S.id]}function d(){for(const y in r)n.deleteBuffer(r[y]);o=[],r={},s={}}return{bind:l,update:c,dispose:d}}class GE{constructor(e={}){const{canvas:t=y0(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:h=!1}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext!="undefined"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=o;const _=new Uint32Array(4),g=new Int32Array(4);let p=null,d=null;const y=[],S=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Mn,this.toneMapping=Ni,this.toneMappingExposure=1;const E=this;let P=!1,R=0,C=0,D=null,M=-1,v=null;const A=new wt,N=new wt;let O=null;const X=new Qe(0);let ne=0,W=t.width,I=t.height,B=1,ce=null,ue=null;const he=new wt(0,0,W,I),Le=new wt(0,0,W,I);let He=!1;const ee=new hp;let K=!1,ae=!1;this.transmissionResolutionScale=1;const se=new Mt,_e=new Mt,Ue=new Y,Be=new wt,L={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let F=!1;function G(){return D===null?B:1}let w=i;function oe(b,H){return t.getContext(b,H)}try{const b={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Jc}`),t.addEventListener("webglcontextlost",de,!1),t.addEventListener("webglcontextrestored",Ae,!1),t.addEventListener("webglcontextcreationerror",we,!1),w===null){const H="webgl2";if(w=oe(H,b),w===null)throw oe(H)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let J,le,te,fe,$,T,x,k,q,ie,Q,ve,me,xe,Ve,pe,Ee,Ne,Ie,ye,Ze,$e,mt,z;function be(){J=new QS(w),J.init(),$e=new NE(w,J),le=new qS(w,J,e,$e),te=new UE(w,J),le.reverseDepthBuffer&&h&&te.buffers.depth.setReversed(!0),fe=new ny(w),$=new ME,T=new IE(w,J,te,$,le,$e,fe),x=new KS(E),k=new JS(E),q=new cx(w),mt=new XS(w,q),ie=new ey(w,q,fe,mt),Q=new ry(w,ie,q,fe),Ie=new iy(w,le,T),pe=new YS($),ve=new xE(E,x,k,J,le,mt,pe),me=new HE(E,$),xe=new yE,Ve=new RE(J),Ne=new WS(E,x,k,te,Q,m,l),Ee=new LE(E,Q,le),z=new VE(w,fe,le,te),ye=new $S(w,J,fe),Ze=new ty(w,J,fe),fe.programs=ve.programs,E.capabilities=le,E.extensions=J,E.properties=$,E.renderLists=xe,E.shadowMap=Ee,E.state=te,E.info=fe}be();const re=new kE(E,w);this.xr=re,this.getContext=function(){return w},this.getContextAttributes=function(){return w.getContextAttributes()},this.forceContextLoss=function(){const b=J.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){const b=J.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return B},this.setPixelRatio=function(b){b!==void 0&&(B=b,this.setSize(W,I,!1))},this.getSize=function(b){return b.set(W,I)},this.setSize=function(b,H,j=!0){if(re.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}W=b,I=H,t.width=Math.floor(b*B),t.height=Math.floor(H*B),j===!0&&(t.style.width=b+"px",t.style.height=H+"px"),this.setViewport(0,0,b,H)},this.getDrawingBufferSize=function(b){return b.set(W*B,I*B).floor()},this.setDrawingBufferSize=function(b,H,j){W=b,I=H,B=j,t.width=Math.floor(b*j),t.height=Math.floor(H*j),this.setViewport(0,0,b,H)},this.getCurrentViewport=function(b){return b.copy(A)},this.getViewport=function(b){return b.copy(he)},this.setViewport=function(b,H,j,Z){b.isVector4?he.set(b.x,b.y,b.z,b.w):he.set(b,H,j,Z),te.viewport(A.copy(he).multiplyScalar(B).round())},this.getScissor=function(b){return b.copy(Le)},this.setScissor=function(b,H,j,Z){b.isVector4?Le.set(b.x,b.y,b.z,b.w):Le.set(b,H,j,Z),te.scissor(N.copy(Le).multiplyScalar(B).round())},this.getScissorTest=function(){return He},this.setScissorTest=function(b){te.setScissorTest(He=b)},this.setOpaqueSort=function(b){ce=b},this.setTransparentSort=function(b){ue=b},this.getClearColor=function(b){return b.copy(Ne.getClearColor())},this.setClearColor=function(){Ne.setClearColor.apply(Ne,arguments)},this.getClearAlpha=function(){return Ne.getClearAlpha()},this.setClearAlpha=function(){Ne.setClearAlpha.apply(Ne,arguments)},this.clear=function(b=!0,H=!0,j=!0){let Z=0;if(b){let V=!1;if(D!==null){const ge=D.texture.format;V=ge===ru||ge===iu||ge===nu}if(V){const ge=D.texture.type,Te=ge===_i||ge===ar||ge===Us||ge===Gr||ge===eu||ge===tu,Ce=Ne.getClearColor(),Pe=Ne.getClearAlpha(),Ge=Ce.r,We=Ce.g,Fe=Ce.b;Te?(_[0]=Ge,_[1]=We,_[2]=Fe,_[3]=Pe,w.clearBufferuiv(w.COLOR,0,_)):(g[0]=Ge,g[1]=We,g[2]=Fe,g[3]=Pe,w.clearBufferiv(w.COLOR,0,g))}else Z|=w.COLOR_BUFFER_BIT}H&&(Z|=w.DEPTH_BUFFER_BIT),j&&(Z|=w.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),w.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",de,!1),t.removeEventListener("webglcontextrestored",Ae,!1),t.removeEventListener("webglcontextcreationerror",we,!1),Ne.dispose(),xe.dispose(),Ve.dispose(),$.dispose(),x.dispose(),k.dispose(),Q.dispose(),mt.dispose(),z.dispose(),ve.dispose(),re.dispose(),re.removeEventListener("sessionstart",lu),re.removeEventListener("sessionend",cu),Bi.stop()};function de(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),P=!0}function Ae(){console.log("THREE.WebGLRenderer: Context Restored."),P=!1;const b=fe.autoReset,H=Ee.enabled,j=Ee.autoUpdate,Z=Ee.needsUpdate,V=Ee.type;be(),fe.autoReset=b,Ee.enabled=H,Ee.autoUpdate=j,Ee.needsUpdate=Z,Ee.type=V}function we(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function Ye(b){const H=b.target;H.removeEventListener("dispose",Ye),St(H)}function St(b){zt(b),$.remove(b)}function zt(b){const H=$.get(b).programs;H!==void 0&&(H.forEach(function(j){ve.releaseProgram(j)}),b.isShaderMaterial&&ve.releaseShaderCache(b))}this.renderBufferDirect=function(b,H,j,Z,V,ge){H===null&&(H=L);const Te=V.isMesh&&V.matrixWorld.determinant()<0,Ce=bp(b,H,j,Z,V);te.setMaterial(Z,Te);let Pe=j.index,Ge=1;if(Z.wireframe===!0){if(Pe=ie.getWireframeAttribute(j),Pe===void 0)return;Ge=2}const We=j.drawRange,Fe=j.attributes.position;let nt=We.start*Ge,ot=(We.start+We.count)*Ge;ge!==null&&(nt=Math.max(nt,ge.start*Ge),ot=Math.min(ot,(ge.start+ge.count)*Ge)),Pe!==null?(nt=Math.max(nt,0),ot=Math.min(ot,Pe.count)):Fe!=null&&(nt=Math.max(nt,0),ot=Math.min(ot,Fe.count));const Rt=ot-nt;if(Rt<0||Rt===1/0)return;mt.setup(V,Z,Ce,j,Pe);let yt,rt=ye;if(Pe!==null&&(yt=q.get(Pe),rt=Ze,rt.setIndex(yt)),V.isMesh)Z.wireframe===!0?(te.setLineWidth(Z.wireframeLinewidth*G()),rt.setMode(w.LINES)):rt.setMode(w.TRIANGLES);else if(V.isLine){let Oe=Z.linewidth;Oe===void 0&&(Oe=1),te.setLineWidth(Oe*G()),V.isLineSegments?rt.setMode(w.LINES):V.isLineLoop?rt.setMode(w.LINE_LOOP):rt.setMode(w.LINE_STRIP)}else V.isPoints?rt.setMode(w.POINTS):V.isSprite&&rt.setMode(w.TRIANGLES);if(V.isBatchedMesh)if(V._multiDrawInstances!==null)rt.renderMultiDrawInstances(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount,V._multiDrawInstances);else if(J.get("WEBGL_multi_draw"))rt.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{const Oe=V._multiDrawStarts,Ot=V._multiDrawCounts,at=V._multiDrawCount,Un=Pe?q.get(Pe).bytesPerElement:1,fr=$.get(Z).currentProgram.getUniforms();for(let ln=0;ln<at;ln++)fr.setValue(w,"_gl_DrawID",ln),rt.render(Oe[ln]/Un,Ot[ln])}else if(V.isInstancedMesh)rt.renderInstances(nt,Rt,V.count);else if(j.isInstancedBufferGeometry){const Oe=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,Ot=Math.min(j.instanceCount,Oe);rt.renderInstances(nt,Rt,Ot)}else rt.render(nt,Rt)};function ct(b,H,j){b.transparent===!0&&b.side===fn&&b.forceSinglePass===!1?(b.side=an,b.needsUpdate=!0,Gs(b,H,j),b.side=Oi,b.needsUpdate=!0,Gs(b,H,j),b.side=fn):Gs(b,H,j)}this.compile=function(b,H,j=null){j===null&&(j=b),d=Ve.get(j),d.init(H),S.push(d),j.traverseVisible(function(V){V.isLight&&V.layers.test(H.layers)&&(d.pushLight(V),V.castShadow&&d.pushShadow(V))}),b!==j&&b.traverseVisible(function(V){V.isLight&&V.layers.test(H.layers)&&(d.pushLight(V),V.castShadow&&d.pushShadow(V))}),d.setupLights();const Z=new Set;return b.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;const ge=V.material;if(ge)if(Array.isArray(ge))for(let Te=0;Te<ge.length;Te++){const Ce=ge[Te];ct(Ce,j,V),Z.add(Ce)}else ct(ge,j,V),Z.add(ge)}),S.pop(),d=null,Z},this.compileAsync=function(b,H,j=null){const Z=this.compile(b,H,j);return new Promise(V=>{function ge(){if(Z.forEach(function(Te){$.get(Te).currentProgram.isReady()&&Z.delete(Te)}),Z.size===0){V(b);return}setTimeout(ge,10)}J.get("KHR_parallel_shader_compile")!==null?ge():setTimeout(ge,10)})};let Dn=null;function ni(b){Dn&&Dn(b)}function lu(){Bi.stop()}function cu(){Bi.start()}const Bi=new _p;Bi.setAnimationLoop(ni),typeof self!="undefined"&&Bi.setContext(self),this.setAnimationLoop=function(b){Dn=b,re.setAnimationLoop(b),b===null?Bi.stop():Bi.start()},re.addEventListener("sessionstart",lu),re.addEventListener("sessionend",cu),this.render=function(b,H){if(H!==void 0&&H.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),re.enabled===!0&&re.isPresenting===!0&&(re.cameraAutoUpdate===!0&&re.updateCamera(H),H=re.getCamera()),b.isScene===!0&&b.onBeforeRender(E,b,H,D),d=Ve.get(b,S.length),d.init(H),S.push(d),_e.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),ee.setFromProjectionMatrix(_e),ae=this.localClippingEnabled,K=pe.init(this.clippingPlanes,ae),p=xe.get(b,y.length),p.init(),y.push(p),re.enabled===!0&&re.isPresenting===!0){const ge=E.xr.getDepthSensingMesh();ge!==null&&Ea(ge,H,-1/0,E.sortObjects)}Ea(b,H,0,E.sortObjects),p.finish(),E.sortObjects===!0&&p.sort(ce,ue),F=re.enabled===!1||re.isPresenting===!1||re.hasDepthSensing()===!1,F&&Ne.addToRenderList(p,b),this.info.render.frame++,K===!0&&pe.beginShadows();const j=d.state.shadowsArray;Ee.render(j,b,H),K===!0&&pe.endShadows(),this.info.autoReset===!0&&this.info.reset();const Z=p.opaque,V=p.transmissive;if(d.setupLights(),H.isArrayCamera){const ge=H.cameras;if(V.length>0)for(let Te=0,Ce=ge.length;Te<Ce;Te++){const Pe=ge[Te];fu(Z,V,b,Pe)}F&&Ne.render(b);for(let Te=0,Ce=ge.length;Te<Ce;Te++){const Pe=ge[Te];uu(p,b,Pe,Pe.viewport)}}else V.length>0&&fu(Z,V,b,H),F&&Ne.render(b),uu(p,b,H);D!==null&&C===0&&(T.updateMultisampleRenderTarget(D),T.updateRenderTargetMipmap(D)),b.isScene===!0&&b.onAfterRender(E,b,H),mt.resetDefaultState(),M=-1,v=null,S.pop(),S.length>0?(d=S[S.length-1],K===!0&&pe.setGlobalState(E.clippingPlanes,d.state.camera)):d=null,y.pop(),y.length>0?p=y[y.length-1]:p=null};function Ea(b,H,j,Z){if(b.visible===!1)return;if(b.layers.test(H.layers)){if(b.isGroup)j=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(H);else if(b.isLight)d.pushLight(b),b.castShadow&&d.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||ee.intersectsSprite(b)){Z&&Be.setFromMatrixPosition(b.matrixWorld).applyMatrix4(_e);const Te=Q.update(b),Ce=b.material;Ce.visible&&p.push(b,Te,Ce,j,Be.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||ee.intersectsObject(b))){const Te=Q.update(b),Ce=b.material;if(Z&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Be.copy(b.boundingSphere.center)):(Te.boundingSphere===null&&Te.computeBoundingSphere(),Be.copy(Te.boundingSphere.center)),Be.applyMatrix4(b.matrixWorld).applyMatrix4(_e)),Array.isArray(Ce)){const Pe=Te.groups;for(let Ge=0,We=Pe.length;Ge<We;Ge++){const Fe=Pe[Ge],nt=Ce[Fe.materialIndex];nt&&nt.visible&&p.push(b,Te,nt,j,Be.z,Fe)}}else Ce.visible&&p.push(b,Te,Ce,j,Be.z,null)}}const ge=b.children;for(let Te=0,Ce=ge.length;Te<Ce;Te++)Ea(ge[Te],H,j,Z)}function uu(b,H,j,Z){const V=b.opaque,ge=b.transmissive,Te=b.transparent;d.setupLightsView(j),K===!0&&pe.setGlobalState(E.clippingPlanes,j),Z&&te.viewport(A.copy(Z)),V.length>0&&Vs(V,H,j),ge.length>0&&Vs(ge,H,j),Te.length>0&&Vs(Te,H,j),te.buffers.depth.setTest(!0),te.buffers.depth.setMask(!0),te.buffers.color.setMask(!0),te.setPolygonOffset(!1)}function fu(b,H,j,Z){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[Z.id]===void 0&&(d.state.transmissionRenderTarget[Z.id]=new lr(1,1,{generateMipmaps:!0,type:J.has("EXT_color_buffer_half_float")||J.has("EXT_color_buffer_float")?Fs:_i,minFilter:ir,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:st.workingColorSpace}));const ge=d.state.transmissionRenderTarget[Z.id],Te=Z.viewport||A;ge.setSize(Te.z*E.transmissionResolutionScale,Te.w*E.transmissionResolutionScale);const Ce=E.getRenderTarget();E.setRenderTarget(ge),E.getClearColor(X),ne=E.getClearAlpha(),ne<1&&E.setClearColor(16777215,.5),E.clear(),F&&Ne.render(j);const Pe=E.toneMapping;E.toneMapping=Ni;const Ge=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),d.setupLightsView(Z),K===!0&&pe.setGlobalState(E.clippingPlanes,Z),Vs(b,j,Z),T.updateMultisampleRenderTarget(ge),T.updateRenderTargetMipmap(ge),J.has("WEBGL_multisampled_render_to_texture")===!1){let We=!1;for(let Fe=0,nt=H.length;Fe<nt;Fe++){const ot=H[Fe],Rt=ot.object,yt=ot.geometry,rt=ot.material,Oe=ot.group;if(rt.side===fn&&Rt.layers.test(Z.layers)){const Ot=rt.side;rt.side=an,rt.needsUpdate=!0,du(Rt,j,Z,yt,rt,Oe),rt.side=Ot,rt.needsUpdate=!0,We=!0}}We===!0&&(T.updateMultisampleRenderTarget(ge),T.updateRenderTargetMipmap(ge))}E.setRenderTarget(Ce),E.setClearColor(X,ne),Ge!==void 0&&(Z.viewport=Ge),E.toneMapping=Pe}function Vs(b,H,j){const Z=H.isScene===!0?H.overrideMaterial:null;for(let V=0,ge=b.length;V<ge;V++){const Te=b[V],Ce=Te.object,Pe=Te.geometry,Ge=Z===null?Te.material:Z,We=Te.group;Ce.layers.test(j.layers)&&du(Ce,H,j,Pe,Ge,We)}}function du(b,H,j,Z,V,ge){b.onBeforeRender(E,H,j,Z,V,ge),b.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),V.onBeforeRender(E,H,j,Z,b,ge),V.transparent===!0&&V.side===fn&&V.forceSinglePass===!1?(V.side=an,V.needsUpdate=!0,E.renderBufferDirect(j,H,Z,V,b,ge),V.side=Oi,V.needsUpdate=!0,E.renderBufferDirect(j,H,Z,V,b,ge),V.side=fn):E.renderBufferDirect(j,H,Z,V,b,ge),b.onAfterRender(E,H,j,Z,V,ge)}function Gs(b,H,j){H.isScene!==!0&&(H=L);const Z=$.get(b),V=d.state.lights,ge=d.state.shadowsArray,Te=V.state.version,Ce=ve.getParameters(b,V.state,ge,H,j),Pe=ve.getProgramCacheKey(Ce);let Ge=Z.programs;Z.environment=b.isMeshStandardMaterial?H.environment:null,Z.fog=H.fog,Z.envMap=(b.isMeshStandardMaterial?k:x).get(b.envMap||Z.environment),Z.envMapRotation=Z.environment!==null&&b.envMap===null?H.environmentRotation:b.envMapRotation,Ge===void 0&&(b.addEventListener("dispose",Ye),Ge=new Map,Z.programs=Ge);let We=Ge.get(Pe);if(We!==void 0){if(Z.currentProgram===We&&Z.lightsStateVersion===Te)return pu(b,Ce),We}else Ce.uniforms=ve.getUniforms(b),b.onBeforeCompile(Ce,E),We=ve.acquireProgram(Ce,Pe),Ge.set(Pe,We),Z.uniforms=Ce.uniforms;const Fe=Z.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Fe.clippingPlanes=pe.uniform),pu(b,Ce),Z.needsLights=wp(b),Z.lightsStateVersion=Te,Z.needsLights&&(Fe.ambientLightColor.value=V.state.ambient,Fe.lightProbe.value=V.state.probe,Fe.directionalLights.value=V.state.directional,Fe.directionalLightShadows.value=V.state.directionalShadow,Fe.spotLights.value=V.state.spot,Fe.spotLightShadows.value=V.state.spotShadow,Fe.rectAreaLights.value=V.state.rectArea,Fe.ltc_1.value=V.state.rectAreaLTC1,Fe.ltc_2.value=V.state.rectAreaLTC2,Fe.pointLights.value=V.state.point,Fe.pointLightShadows.value=V.state.pointShadow,Fe.hemisphereLights.value=V.state.hemi,Fe.directionalShadowMap.value=V.state.directionalShadowMap,Fe.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Fe.spotShadowMap.value=V.state.spotShadowMap,Fe.spotLightMatrix.value=V.state.spotLightMatrix,Fe.spotLightMap.value=V.state.spotLightMap,Fe.pointShadowMap.value=V.state.pointShadowMap,Fe.pointShadowMatrix.value=V.state.pointShadowMatrix),Z.currentProgram=We,Z.uniformsList=null,We}function hu(b){if(b.uniformsList===null){const H=b.currentProgram.getUniforms();b.uniformsList=Do.seqWithValue(H.seq,b.uniforms)}return b.uniformsList}function pu(b,H){const j=$.get(b);j.outputColorSpace=H.outputColorSpace,j.batching=H.batching,j.batchingColor=H.batchingColor,j.instancing=H.instancing,j.instancingColor=H.instancingColor,j.instancingMorph=H.instancingMorph,j.skinning=H.skinning,j.morphTargets=H.morphTargets,j.morphNormals=H.morphNormals,j.morphColors=H.morphColors,j.morphTargetsCount=H.morphTargetsCount,j.numClippingPlanes=H.numClippingPlanes,j.numIntersection=H.numClipIntersection,j.vertexAlphas=H.vertexAlphas,j.vertexTangents=H.vertexTangents,j.toneMapping=H.toneMapping}function bp(b,H,j,Z,V){H.isScene!==!0&&(H=L),T.resetTextureUnits();const ge=H.fog,Te=Z.isMeshStandardMaterial?H.environment:null,Ce=D===null?E.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:Xr,Pe=(Z.isMeshStandardMaterial?k:x).get(Z.envMap||Te),Ge=Z.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,We=!!j.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),Fe=!!j.morphAttributes.position,nt=!!j.morphAttributes.normal,ot=!!j.morphAttributes.color;let Rt=Ni;Z.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(Rt=E.toneMapping);const yt=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,rt=yt!==void 0?yt.length:0,Oe=$.get(Z),Ot=d.state.lights;if(K===!0&&(ae===!0||b!==v)){const Xt=b===v&&Z.id===M;pe.setState(Z,b,Xt)}let at=!1;Z.version===Oe.__version?(Oe.needsLights&&Oe.lightsStateVersion!==Ot.state.version||Oe.outputColorSpace!==Ce||V.isBatchedMesh&&Oe.batching===!1||!V.isBatchedMesh&&Oe.batching===!0||V.isBatchedMesh&&Oe.batchingColor===!0&&V.colorTexture===null||V.isBatchedMesh&&Oe.batchingColor===!1&&V.colorTexture!==null||V.isInstancedMesh&&Oe.instancing===!1||!V.isInstancedMesh&&Oe.instancing===!0||V.isSkinnedMesh&&Oe.skinning===!1||!V.isSkinnedMesh&&Oe.skinning===!0||V.isInstancedMesh&&Oe.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Oe.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Oe.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Oe.instancingMorph===!1&&V.morphTexture!==null||Oe.envMap!==Pe||Z.fog===!0&&Oe.fog!==ge||Oe.numClippingPlanes!==void 0&&(Oe.numClippingPlanes!==pe.numPlanes||Oe.numIntersection!==pe.numIntersection)||Oe.vertexAlphas!==Ge||Oe.vertexTangents!==We||Oe.morphTargets!==Fe||Oe.morphNormals!==nt||Oe.morphColors!==ot||Oe.toneMapping!==Rt||Oe.morphTargetsCount!==rt)&&(at=!0):(at=!0,Oe.__version=Z.version);let Un=Oe.currentProgram;at===!0&&(Un=Gs(Z,H,V));let fr=!1,ln=!1,es=!1;const _t=Un.getUniforms(),_n=Oe.uniforms;if(te.useProgram(Un.program)&&(fr=!0,ln=!0,es=!0),Z.id!==M&&(M=Z.id,ln=!0),fr||v!==b){te.buffers.depth.getReversed()?(se.copy(b.projectionMatrix),b0(se),T0(se),_t.setValue(w,"projectionMatrix",se)):_t.setValue(w,"projectionMatrix",b.projectionMatrix),_t.setValue(w,"viewMatrix",b.matrixWorldInverse);const en=_t.map.cameraPosition;en!==void 0&&en.setValue(w,Ue.setFromMatrixPosition(b.matrixWorld)),le.logarithmicDepthBuffer&&_t.setValue(w,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&_t.setValue(w,"isOrthographic",b.isOrthographicCamera===!0),v!==b&&(v=b,ln=!0,es=!0)}if(V.isSkinnedMesh){_t.setOptional(w,V,"bindMatrix"),_t.setOptional(w,V,"bindMatrixInverse");const Xt=V.skeleton;Xt&&(Xt.boneTexture===null&&Xt.computeBoneTexture(),_t.setValue(w,"boneTexture",Xt.boneTexture,T))}V.isBatchedMesh&&(_t.setOptional(w,V,"batchingTexture"),_t.setValue(w,"batchingTexture",V._matricesTexture,T),_t.setOptional(w,V,"batchingIdTexture"),_t.setValue(w,"batchingIdTexture",V._indirectTexture,T),_t.setOptional(w,V,"batchingColorTexture"),V._colorsTexture!==null&&_t.setValue(w,"batchingColorTexture",V._colorsTexture,T));const vn=j.morphAttributes;if((vn.position!==void 0||vn.normal!==void 0||vn.color!==void 0)&&Ie.update(V,j,Un),(ln||Oe.receiveShadow!==V.receiveShadow)&&(Oe.receiveShadow=V.receiveShadow,_t.setValue(w,"receiveShadow",V.receiveShadow)),Z.isMeshGouraudMaterial&&Z.envMap!==null&&(_n.envMap.value=Pe,_n.flipEnvMap.value=Pe.isCubeTexture&&Pe.isRenderTargetTexture===!1?-1:1),Z.isMeshStandardMaterial&&Z.envMap===null&&H.environment!==null&&(_n.envMapIntensity.value=H.environmentIntensity),ln&&(_t.setValue(w,"toneMappingExposure",E.toneMappingExposure),Oe.needsLights&&Tp(_n,es),ge&&Z.fog===!0&&me.refreshFogUniforms(_n,ge),me.refreshMaterialUniforms(_n,Z,B,I,d.state.transmissionRenderTarget[b.id]),Do.upload(w,hu(Oe),_n,T)),Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(Do.upload(w,hu(Oe),_n,T),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&_t.setValue(w,"center",V.center),_t.setValue(w,"modelViewMatrix",V.modelViewMatrix),_t.setValue(w,"normalMatrix",V.normalMatrix),_t.setValue(w,"modelMatrix",V.matrixWorld),Z.isShaderMaterial||Z.isRawShaderMaterial){const Xt=Z.uniformsGroups;for(let en=0,ba=Xt.length;en<ba;en++){const ki=Xt[en];z.update(ki,Un),z.bind(ki,Un)}}return Un}function Tp(b,H){b.ambientLightColor.needsUpdate=H,b.lightProbe.needsUpdate=H,b.directionalLights.needsUpdate=H,b.directionalLightShadows.needsUpdate=H,b.pointLights.needsUpdate=H,b.pointLightShadows.needsUpdate=H,b.spotLights.needsUpdate=H,b.spotLightShadows.needsUpdate=H,b.rectAreaLights.needsUpdate=H,b.hemisphereLights.needsUpdate=H}function wp(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(b,H,j){$.get(b.texture).__webglTexture=H,$.get(b.depthTexture).__webglTexture=j;const Z=$.get(b);Z.__hasExternalTextures=!0,Z.__autoAllocateDepthBuffer=j===void 0,Z.__autoAllocateDepthBuffer||J.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Z.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(b,H){const j=$.get(b);j.__webglFramebuffer=H,j.__useDefaultFramebuffer=H===void 0};const Ap=w.createFramebuffer();this.setRenderTarget=function(b,H=0,j=0){D=b,R=H,C=j;let Z=!0,V=null,ge=!1,Te=!1;if(b){const Pe=$.get(b);if(Pe.__useDefaultFramebuffer!==void 0)te.bindFramebuffer(w.FRAMEBUFFER,null),Z=!1;else if(Pe.__webglFramebuffer===void 0)T.setupRenderTarget(b);else if(Pe.__hasExternalTextures)T.rebindTextures(b,$.get(b.texture).__webglTexture,$.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){const Fe=b.depthTexture;if(Pe.__boundDepthTexture!==Fe){if(Fe!==null&&$.has(Fe)&&(b.width!==Fe.image.width||b.height!==Fe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");T.setupDepthRenderbuffer(b)}}const Ge=b.texture;(Ge.isData3DTexture||Ge.isDataArrayTexture||Ge.isCompressedArrayTexture)&&(Te=!0);const We=$.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(We[H])?V=We[H][j]:V=We[H],ge=!0):b.samples>0&&T.useMultisampledRTT(b)===!1?V=$.get(b).__webglMultisampledFramebuffer:Array.isArray(We)?V=We[j]:V=We,A.copy(b.viewport),N.copy(b.scissor),O=b.scissorTest}else A.copy(he).multiplyScalar(B).floor(),N.copy(Le).multiplyScalar(B).floor(),O=He;if(j!==0&&(V=Ap),te.bindFramebuffer(w.FRAMEBUFFER,V)&&Z&&te.drawBuffers(b,V),te.viewport(A),te.scissor(N),te.setScissorTest(O),ge){const Pe=$.get(b.texture);w.framebufferTexture2D(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_CUBE_MAP_POSITIVE_X+H,Pe.__webglTexture,j)}else if(Te){const Pe=$.get(b.texture),Ge=H;w.framebufferTextureLayer(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0,Pe.__webglTexture,j,Ge)}else if(b!==null&&j!==0){const Pe=$.get(b.texture);w.framebufferTexture2D(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_2D,Pe.__webglTexture,j)}M=-1},this.readRenderTargetPixels=function(b,H,j,Z,V,ge,Te){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ce=$.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Te!==void 0&&(Ce=Ce[Te]),Ce){te.bindFramebuffer(w.FRAMEBUFFER,Ce);try{const Pe=b.texture,Ge=Pe.format,We=Pe.type;if(!le.textureFormatReadable(Ge)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!le.textureTypeReadable(We)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=b.width-Z&&j>=0&&j<=b.height-V&&w.readPixels(H,j,Z,V,$e.convert(Ge),$e.convert(We),ge)}finally{const Pe=D!==null?$.get(D).__webglFramebuffer:null;te.bindFramebuffer(w.FRAMEBUFFER,Pe)}}},this.readRenderTargetPixelsAsync=async function(b,H,j,Z,V,ge,Te){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ce=$.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Te!==void 0&&(Ce=Ce[Te]),Ce){const Pe=b.texture,Ge=Pe.format,We=Pe.type;if(!le.textureFormatReadable(Ge))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!le.textureTypeReadable(We))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(H>=0&&H<=b.width-Z&&j>=0&&j<=b.height-V){te.bindFramebuffer(w.FRAMEBUFFER,Ce);const Fe=w.createBuffer();w.bindBuffer(w.PIXEL_PACK_BUFFER,Fe),w.bufferData(w.PIXEL_PACK_BUFFER,ge.byteLength,w.STREAM_READ),w.readPixels(H,j,Z,V,$e.convert(Ge),$e.convert(We),0);const nt=D!==null?$.get(D).__webglFramebuffer:null;te.bindFramebuffer(w.FRAMEBUFFER,nt);const ot=w.fenceSync(w.SYNC_GPU_COMMANDS_COMPLETE,0);return w.flush(),await E0(w,ot,4),w.bindBuffer(w.PIXEL_PACK_BUFFER,Fe),w.getBufferSubData(w.PIXEL_PACK_BUFFER,0,ge),w.deleteBuffer(Fe),w.deleteSync(ot),ge}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(b,H=null,j=0){b.isTexture!==!0&&(Cr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),H=arguments[0]||null,b=arguments[1]);const Z=Math.pow(2,-j),V=Math.floor(b.image.width*Z),ge=Math.floor(b.image.height*Z),Te=H!==null?H.x:0,Ce=H!==null?H.y:0;T.setTexture2D(b,0),w.copyTexSubImage2D(w.TEXTURE_2D,j,0,0,Te,Ce,V,ge),te.unbindTexture()};const Rp=w.createFramebuffer(),Cp=w.createFramebuffer();this.copyTextureToTexture=function(b,H,j=null,Z=null,V=0,ge=null){b.isTexture!==!0&&(Cr("WebGLRenderer: copyTextureToTexture function signature has changed."),Z=arguments[0]||null,b=arguments[1],H=arguments[2],ge=arguments[3]||0,j=null),ge===null&&(V!==0?(Cr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ge=V,V=0):ge=0);let Te,Ce,Pe,Ge,We,Fe,nt,ot,Rt;const yt=b.isCompressedTexture?b.mipmaps[ge]:b.image;if(j!==null)Te=j.max.x-j.min.x,Ce=j.max.y-j.min.y,Pe=j.isBox3?j.max.z-j.min.z:1,Ge=j.min.x,We=j.min.y,Fe=j.isBox3?j.min.z:0;else{const vn=Math.pow(2,-V);Te=Math.floor(yt.width*vn),Ce=Math.floor(yt.height*vn),b.isDataArrayTexture?Pe=yt.depth:b.isData3DTexture?Pe=Math.floor(yt.depth*vn):Pe=1,Ge=0,We=0,Fe=0}Z!==null?(nt=Z.x,ot=Z.y,Rt=Z.z):(nt=0,ot=0,Rt=0);const rt=$e.convert(H.format),Oe=$e.convert(H.type);let Ot;H.isData3DTexture?(T.setTexture3D(H,0),Ot=w.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(T.setTexture2DArray(H,0),Ot=w.TEXTURE_2D_ARRAY):(T.setTexture2D(H,0),Ot=w.TEXTURE_2D),w.pixelStorei(w.UNPACK_FLIP_Y_WEBGL,H.flipY),w.pixelStorei(w.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),w.pixelStorei(w.UNPACK_ALIGNMENT,H.unpackAlignment);const at=w.getParameter(w.UNPACK_ROW_LENGTH),Un=w.getParameter(w.UNPACK_IMAGE_HEIGHT),fr=w.getParameter(w.UNPACK_SKIP_PIXELS),ln=w.getParameter(w.UNPACK_SKIP_ROWS),es=w.getParameter(w.UNPACK_SKIP_IMAGES);w.pixelStorei(w.UNPACK_ROW_LENGTH,yt.width),w.pixelStorei(w.UNPACK_IMAGE_HEIGHT,yt.height),w.pixelStorei(w.UNPACK_SKIP_PIXELS,Ge),w.pixelStorei(w.UNPACK_SKIP_ROWS,We),w.pixelStorei(w.UNPACK_SKIP_IMAGES,Fe);const _t=b.isDataArrayTexture||b.isData3DTexture,_n=H.isDataArrayTexture||H.isData3DTexture;if(b.isDepthTexture){const vn=$.get(b),Xt=$.get(H),en=$.get(vn.__renderTarget),ba=$.get(Xt.__renderTarget);te.bindFramebuffer(w.READ_FRAMEBUFFER,en.__webglFramebuffer),te.bindFramebuffer(w.DRAW_FRAMEBUFFER,ba.__webglFramebuffer);for(let ki=0;ki<Pe;ki++)_t&&(w.framebufferTextureLayer(w.READ_FRAMEBUFFER,w.COLOR_ATTACHMENT0,$.get(b).__webglTexture,V,Fe+ki),w.framebufferTextureLayer(w.DRAW_FRAMEBUFFER,w.COLOR_ATTACHMENT0,$.get(H).__webglTexture,ge,Rt+ki)),w.blitFramebuffer(Ge,We,Te,Ce,nt,ot,Te,Ce,w.DEPTH_BUFFER_BIT,w.NEAREST);te.bindFramebuffer(w.READ_FRAMEBUFFER,null),te.bindFramebuffer(w.DRAW_FRAMEBUFFER,null)}else if(V!==0||b.isRenderTargetTexture||$.has(b)){const vn=$.get(b),Xt=$.get(H);te.bindFramebuffer(w.READ_FRAMEBUFFER,Rp),te.bindFramebuffer(w.DRAW_FRAMEBUFFER,Cp);for(let en=0;en<Pe;en++)_t?w.framebufferTextureLayer(w.READ_FRAMEBUFFER,w.COLOR_ATTACHMENT0,vn.__webglTexture,V,Fe+en):w.framebufferTexture2D(w.READ_FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_2D,vn.__webglTexture,V),_n?w.framebufferTextureLayer(w.DRAW_FRAMEBUFFER,w.COLOR_ATTACHMENT0,Xt.__webglTexture,ge,Rt+en):w.framebufferTexture2D(w.DRAW_FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_2D,Xt.__webglTexture,ge),V!==0?w.blitFramebuffer(Ge,We,Te,Ce,nt,ot,Te,Ce,w.COLOR_BUFFER_BIT,w.NEAREST):_n?w.copyTexSubImage3D(Ot,ge,nt,ot,Rt+en,Ge,We,Te,Ce):w.copyTexSubImage2D(Ot,ge,nt,ot,Ge,We,Te,Ce);te.bindFramebuffer(w.READ_FRAMEBUFFER,null),te.bindFramebuffer(w.DRAW_FRAMEBUFFER,null)}else _n?b.isDataTexture||b.isData3DTexture?w.texSubImage3D(Ot,ge,nt,ot,Rt,Te,Ce,Pe,rt,Oe,yt.data):H.isCompressedArrayTexture?w.compressedTexSubImage3D(Ot,ge,nt,ot,Rt,Te,Ce,Pe,rt,yt.data):w.texSubImage3D(Ot,ge,nt,ot,Rt,Te,Ce,Pe,rt,Oe,yt):b.isDataTexture?w.texSubImage2D(w.TEXTURE_2D,ge,nt,ot,Te,Ce,rt,Oe,yt.data):b.isCompressedTexture?w.compressedTexSubImage2D(w.TEXTURE_2D,ge,nt,ot,yt.width,yt.height,rt,yt.data):w.texSubImage2D(w.TEXTURE_2D,ge,nt,ot,Te,Ce,rt,Oe,yt);w.pixelStorei(w.UNPACK_ROW_LENGTH,at),w.pixelStorei(w.UNPACK_IMAGE_HEIGHT,Un),w.pixelStorei(w.UNPACK_SKIP_PIXELS,fr),w.pixelStorei(w.UNPACK_SKIP_ROWS,ln),w.pixelStorei(w.UNPACK_SKIP_IMAGES,es),ge===0&&H.generateMipmaps&&w.generateMipmap(Ot),te.unbindTexture()},this.copyTextureToTexture3D=function(b,H,j=null,Z=null,V=0){return b.isTexture!==!0&&(Cr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),j=arguments[0]||null,Z=arguments[1]||null,b=arguments[2],H=arguments[3],V=arguments[4]||0),Cr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(b,H,j,Z,V)},this.initRenderTarget=function(b){$.get(b).__webglFramebuffer===void 0&&T.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?T.setTextureCube(b,0):b.isData3DTexture?T.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?T.setTexture2DArray(b,0):T.setTexture2D(b,0),te.unbindTexture()},this.resetState=function(){R=0,C=0,D=null,te.reset(),mt.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return mi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=st._getDrawingBufferColorSpace(e),t.unpackColorSpace=st._getUnpackColorSpace()}}const WE=`attribute vec3 position;\r
attribute vec2 uv;\r
varying vec2 vUv;\r
\r
void main() {\r
  vUv = uv;\r
  gl_Position = vec4(position.xy, 0.0, 1.0);\r
}\r
`,XE=`precision mediump float;\r
\r
varying vec2 vUv;\r
uniform float uTime;\r
uniform vec3 uColorA;\r
uniform vec3 uColorB;\r
\r
// WebGL1 / GLSL ES 1.0：循环上界为编译期常量，绝不用 uniform 控制迭代。\r
const int FBM_OCTAVES = 5;\r
\r
float hash21(vec2 p) {\r
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);\r
}\r
\r
float noise2(vec2 p) {\r
  vec2 i = floor(p);\r
  vec2 f = fract(p);\r
  vec2 u = f * f * (3.0 - 2.0 * f);\r
  float a = hash21(i);\r
  float b = hash21(i + vec2(1.0, 0.0));\r
  float c = hash21(i + vec2(0.0, 1.0));\r
  float d = hash21(i + vec2(1.0, 1.0));\r
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);\r
}\r
\r
float fbm(vec2 p) {\r
  float value = 0.0;\r
  float amp = 0.5;\r
  for (int i = 0; i < FBM_OCTAVES; i++) {\r
    value += amp * noise2(p);\r
    p *= 2.03;\r
    amp *= 0.5;\r
  }\r
  return value;\r
}\r
\r
void main() {\r
  vec2 uv = vUv;\r
  float drift = fbm(uv * 3.2 + vec2(uTime * 0.018, uTime * 0.011));\r
  float nebula = smoothstep(0.30, 0.78, drift);\r
  vec3 col = mix(uColorA, uColorB, nebula);\r
\r
  vec2 starGrid = uv * vec2(180.0, 110.0);\r
  vec2 cellId = floor(starGrid);\r
  vec2 cellUv = fract(starGrid) - 0.5;\r
  float h = hash21(cellId);\r
  float star = smoothstep(0.055, 0.0, length(cellUv)) * step(0.986, h);\r
  float twinkle = 0.65 + 0.35 * sin(uTime * 2.4 + h * 51.0);\r
  col += vec3(0.78, 0.88, 1.0) * star * twinkle;\r
\r
  float vignette = smoothstep(1.15, 0.25, length(uv - 0.5) * 1.7);\r
  col *= 0.55 + 0.45 * vignette;\r
  gl_FragColor = vec4(col, 1.0);\r
}\r
`;function $E(n){const e=new GE({antialias:!0,alpha:!1,powerPreference:"high-performance"});e.setPixelRatio(Math.min(window.devicePixelRatio||1,1.75)),e.autoClear=!1,e.domElement.style.width="100%",e.domElement.style.height="100%",e.domElement.style.display="block",n.appendChild(e.domElement);const t=new Cf,i=new Sn(42,1,.1,100);i.position.set(0,0,9.4),i.lookAt(0,0,0);const r=new Cf,s=new gp(-1,1,1,-1,0,1),o=new Rn({vertexShader:WE,fragmentShader:XE,uniforms:{uTime:{value:0},uColorA:{value:new Qe("#040718")},uColorB:{value:new Qe("#1c2d68")}},depthTest:!1,depthWrite:!1}),a=new cr(2,2),l=new jt(a,o);r.add(l);const c=new ox,u=[];let f=0;function h(){const _=n.clientWidth||window.innerWidth,g=n.clientHeight||window.innerHeight;e.setSize(_,g,!1),i.aspect=_/Math.max(1,g),i.updateProjectionMatrix()}window.addEventListener("resize",h),h();function m(){f=requestAnimationFrame(m);const _=c.getDelta(),g=c.elapsedTime;o.uniforms.uTime.value=g;for(const p of u)p(_,g);e.clear(),e.render(r,s),e.clearDepth(),e.render(t,i)}return m(),{renderer:e,scene:t,camera:i,backgroundMaterial:o,onFrame(_){u.push(_)},dispose(){cancelAnimationFrame(f),window.removeEventListener("resize",h),a.dispose(),o.dispose(),e.dispose(),e.domElement.parentElement===n&&n.removeChild(e.domElement)}}}const qE=`attribute vec3 position;\r
attribute float aT;\r
attribute float aSeed;\r
\r
varying float vT;\r
varying float vSeed;\r
\r
void main() {\r
  vT = aT;\r
  vSeed = aSeed;\r
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);\r
}\r
`,YE=`precision mediump float;\r
\r
varying float vT;\r
varying float vSeed;\r
\r
uniform float uTime;\r
uniform float uSpeed;\r
uniform vec3 uColor;\r
\r
void main() {\r
  float phase = fract(vT * 2.0 - uTime * uSpeed + vSeed);\r
  float dash = step(0.38, phase);\r
  float pulse = 0.5 + 0.5 * sin(phase * 6.2831853);\r
  vec3 col = uColor * (0.65 + 0.75 * pulse);\r
  gl_FragColor = vec4(col, (0.18 + 0.82 * dash) * (0.55 + 0.45 * pulse));\r
}\r
`;function KE(n){return new Rn({vertexShader:qE,fragmentShader:YE,uniforms:{uTime:{value:0},uSpeed:{value:At.shaders.flowSpeed},uColor:{value:n.clone()}},transparent:!0,depthWrite:!1,blending:Yo})}function jE(n,e){n.uniforms.uTime.value=e}const ZE=`attribute vec3 position;\r
attribute vec3 normal;\r
attribute vec2 uv;\r
\r
uniform float uTime;\r
uniform float uHover;\r
\r
varying vec2 vUv;\r
varying vec3 vNormal;\r
varying vec3 vViewDir;\r
varying float vCurl;\r
\r
void main() {\r
  vUv = uv;\r
  vec3 p = position;\r
  float curl = sin(uv.y * 3.1415926) * uHover * 0.11;\r
  p.z += curl + sin(uv.x * 6.0 + uTime * 2.0) * 0.008 * uHover;\r
  vCurl = curl;\r
\r
  vec4 mv = modelViewMatrix * vec4(p, 1.0);\r
  vNormal = normalize(normalMatrix * normal);\r
  vViewDir = normalize(-mv.xyz);\r
  gl_Position = projectionMatrix * mv;\r
}\r
`,JE=`precision mediump float;\r
\r
varying vec2 vUv;\r
varying vec3 vNormal;\r
varying vec3 vViewDir;\r
varying float vCurl;\r
\r
uniform float uTime;\r
uniform float uHover;\r
uniform float uSelected;\r
uniform vec3 uTint;\r
uniform sampler2D uNoise;\r
\r
void main() {\r
  float fres = pow(1.0 - max(dot(normalize(vNormal), normalize(vViewDir)), 0.0), 2.4);\r
  float scan = sin((vUv.y + uTime * 0.32) * 88.0) * 0.5 + 0.5;\r
  float irid = sin(vUv.x * 7.0 + vUv.y * 4.0 + uTime * 1.5) * 0.5 + 0.5;\r
  vec3 rainbow = vec3(\r
    0.5 + 0.5 * sin(irid * 6.2831853),\r
    0.5 + 0.5 * sin(irid * 6.2831853 + 2.09),\r
    0.5 + 0.5 * sin(irid * 6.2831853 + 4.19)\r
  );\r
\r
  // WebGL1 使用 texture2D，禁止 texture() 与 #version 300 es。\r
  float grain = texture2D(uNoise, vUv * 2.0 + vec2(uTime * 0.02, uTime * 0.014)).r;\r
  vec3 base = uTint * (0.52 + 0.3 * grain);\r
  vec3 col = base\r
    + rainbow * (0.14 + 0.38 * uHover + 0.26 * uSelected) * scan\r
    + vec3(0.34, 0.76, 1.0) * fres * (0.55 + 0.7 * uHover + 0.4 * uSelected);\r
  col += vec3(0.2, 0.4, 0.7) * max(vCurl, 0.0) * 2.0;\r
\r
  gl_FragColor = vec4(col, 0.90 + fres * 0.10);\r
}\r
`;function QE(){const e=new Uint8Array(16384);for(let i=0;i<64;i+=1)for(let r=0;r<64;r+=1){const s=Math.sin(r*12.9898+i*78.233)*43758.5453,o=Math.floor((.5+.5*Math.sin(s))*255),a=(i*64+r)*4;e[a]=o,e[a+1]=o,e[a+2]=o,e[a+3]=255}const t=new j0(e,64,64,Tn);return t.wrapS=Ds,t.wrapT=Ds,t.minFilter=bn,t.magFilter=bn,t.needsUpdate=!0,t}function eb(n,e){return new Rn({vertexShader:ZE,fragmentShader:JE,uniforms:{uTime:{value:0},uHover:{value:0},uSelected:{value:0},uTint:{value:n.clone()},uNoise:{value:e}},transparent:!0,side:fn,depthWrite:!1})}function tb(n,e,t){n.uniforms.uHover.value=e?1:0,n.uniforms.uSelected.value=t?1:0}function nb(n,e){n.uniforms.uTime.value=e}const fd={dawn:"#ffd98a",tide:"#7fe8e0",shade:"#b79cff"},ib={player:"#8ee8ff",ai:"#ff9ec7"};class rb{constructor(e,t){lt(this,"scene");lt(this,"camera");lt(this,"root",new Lr);lt(this,"cellMeshes",[]);lt(this,"starVisuals",new Map);lt(this,"noise",QE());lt(this,"cardGeometry",new cr(1,1));lt(this,"pipGeometry",new ou(1,8,6));lt(this,"borderGeometry",new nx(new cr(1,1)));lt(this,"cellMaterial",new Pr({color:"#101a3a",transparent:!0,opacity:.68,side:fn}));lt(this,"sealedMaterial",new Pr({color:"#3a1f4d",transparent:!0,opacity:.82,side:fn}));lt(this,"borderMaterial",new pp({color:"#46639c",transparent:!0,opacity:.7}));lt(this,"flowMaterial",KE(new Qe("#8fe9ff")));lt(this,"lineMesh",null);lt(this,"size",0);lt(this,"cell",1.2);lt(this,"signature","");lt(this,"hoverUid",null);lt(this,"selectedUid",null);lt(this,"hoverState",null);this.scene=e,this.camera=t,e.add(this.root)}worldOf(e,t){const i=(this.size-1)/2;return new Y((t-i)*this.cell,(i-e)*this.cell,0)}clearGroup(){this.cellMeshes.forEach(e=>{e.material.dispose()}),this.root.clear(),this.cellMeshes.length=0,this.starVisuals.forEach(e=>e.material.dispose()),this.starVisuals.clear(),this.lineMesh!==null&&(this.lineMesh.geometry.dispose(),this.lineMesh=null)}rebuild(e){this.clearGroup(),this.size=e,this.cell=e<=4?1.35:1.12,this.signature="";for(let t=0;t<e;t+=1)for(let i=0;i<e;i+=1){const r=this.worldOf(t,i),s=new jt(this.cardGeometry,this.cellMaterial.clone());s.scale.set(this.cell*.9,this.cell*.9,1),s.position.copy(r),s.userData.row=t,s.userData.col=i,this.root.add(s),this.cellMeshes.push(s);const o=new If(this.borderGeometry,this.borderMaterial);o.scale.set(this.cell*.9,this.cell*.9,1),o.position.copy(r),o.position.z+=.01,this.root.add(o)}}stateSignature(e){const t=[`s${e.size}`,`t${e.turn}`,`p${e.phase}`];for(let i=0;i<e.size;i+=1)for(let r=0;r<e.size;r+=1){const s=An(e,i,r);if(s===null)continue;const o=s.star;if(o===null)t.push(`${i}.${r}.e.${s.sealedUntilPlayerTurn}`);else{const a=Ur.map(l=>o.ports[l]?"1":"0").join("");t.push(`${i}.${r}.${o.uid}.${o.faction}.${o.hue}.${o.lum}.${a}`)}}return t.join("|")}createStarVisual(e){const t=new Lr;t.position.copy(this.worldOf(e.row,e.col));const i=new jt(this.cardGeometry,new Pr({color:ib[e.faction],transparent:!0,opacity:.28,side:fn,depthWrite:!1}));i.scale.set(this.cell*.86,this.cell*.86,1),i.position.z=-.02,t.add(i);const r=eb(new Qe(fd[e.hue]),this.noise),s=new jt(this.cardGeometry,r);s.scale.set(this.cell*.78,this.cell*.78,1),t.add(s);const o=new Pr({color:fd[e.hue]});for(const a of Ur){if(!e.ports[a])continue;const l=Yr[a],c=new jt(this.pipGeometry,o);c.scale.setScalar(this.cell*.045),c.position.set(l.col*this.cell*.36,-l.row*this.cell*.36,.05),t.add(c)}for(let a=0;a<e.lum;a+=1){const l=new jt(this.pipGeometry,o);l.scale.setScalar(this.cell*.035),l.position.set((a-(e.lum-1)/2)*this.cell*.13,-this.cell*.3,.06),t.add(l)}return this.root.add(t),{group:t,material:r}}rebuildLines(e){this.lineMesh!==null&&(this.lineMesh.geometry.dispose(),this.root.remove(this.lineMesh),this.lineMesh=null);const t=[],i=[],r=[];for(let o=0;o<e.size;o+=1)for(let a=0;a<e.size;a+=1){const l=Tt(e,o,a);if(l!==null)for(const c of Ur){const u=Ki(e,o,a,c);if(u===null||u.uid<=l.uid)continue;const f=this.worldOf(o,a),h=this.worldOf(u.row,u.col);t.push(f.x,f.y,.12,h.x,h.y,.12),i.push(0,1);const m=(o*7+a*13)%11/11;r.push(m,m)}}if(t.length===0)return;const s=new gn;s.setAttribute("position",new Wt(t,3)),s.setAttribute("aT",new Wt(i,1)),s.setAttribute("aSeed",new Wt(r,1)),this.lineMesh=new If(s,this.flowMaterial),this.root.add(this.lineMesh)}sync(e){e.size!==this.size&&this.rebuild(e.size);const t=this.stateSignature(e);if(t!==this.signature){this.signature=t,this.starVisuals.forEach(i=>{this.root.remove(i.group),i.material.dispose()}),this.starVisuals.clear();for(let i=0;i<e.size;i+=1)for(let r=0;r<e.size;r+=1){const s=An(e,i,r);if(s===null)continue;const o=this.cellMeshes[i*e.size+r];o!==void 0&&o.material.color.set(e.turn<s.sealedUntilPlayerTurn?"#63386e":"#101a3a"),s.star!==null&&this.starVisuals.set(s.star.uid,this.createStarVisual(s.star))}this.rebuildLines(e),this.applyHighlights()}}setHover(e,t){var i,r;if(this.hoverState===null){this.hoverUid=null,this.applyHighlights();return}this.hoverUid=(r=(i=Tt(this.hoverState,e,t))==null?void 0:i.uid)!=null?r:null,this.applyHighlights()}setSnapshot(e){this.hoverState=e}setSelected(e){this.selectedUid=e,this.applyHighlights()}getStarObject(e){var t,i;return(i=(t=this.starVisuals.get(e))==null?void 0:t.group)!=null?i:null}applyHighlights(){this.starVisuals.forEach((e,t)=>{tb(e.material,t===this.hoverUid,t===this.selectedUid)})}pick(e,t,i){var f;const r=(e-i.left)/i.width*2-1,s=-((t-i.top)/i.height)*2+1,o=new ax;o.setFromCamera(new dt(r,s),this.camera);const a=o.intersectObjects(this.cellMeshes,!1);if(a.length===0)return null;const l=(f=a[0])==null?void 0:f.object;if(l===void 0)return null;const c=l.userData.row,u=l.userData.col;return typeof c!="number"||typeof u!="number"?null:{row:c,col:u}}update(e){this.starVisuals.forEach(t=>nb(t.material,e)),jE(this.flowMaterial,e)}dispose(){this.clearGroup(),this.cardGeometry.dispose(),this.pipGeometry.dispose(),this.borderGeometry.dispose(),this.cellMaterial.dispose(),this.sealedMaterial.dispose(),this.borderMaterial.dispose(),this.flowMaterial.dispose(),this.noise.dispose(),this.scene.remove(this.root)}}const sb=`
attribute vec3 aVelocity;
attribute float aBirth;
attribute float aSeed;
uniform float uTime;
uniform float uLife;
varying float vAlpha;

void main() {
  float age = uTime - aBirth;
  float t = clamp(age / uLife, 0.0, 1.0);
  vAlpha = 1.0 - t;
  if (age < 0.0 || age > uLife) {
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    gl_PointSize = 0.0;
    return;
  }
  vec3 p = position + aVelocity * age + vec3(0.0, -0.42 * age * age, 0.0);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
  gl_PointSize = (5.0 + 11.0 * aSeed) * (1.0 - t * 0.55);
}
`,ob=`
precision mediump float;
uniform vec3 uColor;
varying float vAlpha;

void main() {
  vec2 c = gl_PointCoord - 0.5;
  float d = length(c);
  float a = smoothstep(0.5, 0.0, d) * vAlpha;
  if (a < 0.01) discard;
  gl_FragColor = vec4(uColor, a);
}
`;class ab{constructor(e,t=At.particles.maxAlive){lt(this,"points");lt(this,"material");lt(this,"geometry");lt(this,"positions");lt(this,"velocities");lt(this,"births");lt(this,"seeds");lt(this,"cursor",0);this.positions=new Float32Array(t*3),this.velocities=new Float32Array(t*3),this.births=new Float32Array(t),this.seeds=new Float32Array(t);for(let i=0;i<t;i+=1)this.births[i]=-1e3;this.geometry=new gn,this.geometry.setAttribute("position",new nn(this.positions,3)),this.geometry.setAttribute("aVelocity",new nn(this.velocities,3)),this.geometry.setAttribute("aBirth",new nn(this.births,1)),this.geometry.setAttribute("aSeed",new nn(this.seeds,1)),this.material=new Rn({vertexShader:sb,fragmentShader:ob,uniforms:{uTime:{value:0},uLife:{value:At.particles.lifetimeMs/1e3},uColor:{value:new Qe("#9fe6ff")}},transparent:!0,depthWrite:!1,blending:Yo}),this.points=new tx(this.geometry,this.material),this.points.frustumCulled=!1,e.add(this.points)}burst(e,t,i,r,s){const o=Math.min(At.particles.burstPerPlace,this.births.length);for(let a=0;a<o;a+=1){const l=this.cursor%this.births.length;this.cursor+=1;const c=a/o*Math.PI*2+s*.7,u=.45+.75*(.5+.5*Math.sin(a*7.31+s)),f=l*3;this.positions[f]=e,this.positions[f+1]=t,this.positions[f+2]=i+.05,this.velocities[f]=Math.cos(c)*u,this.velocities[f+1]=Math.sin(c)*u,this.velocities[f+2]=.2*Math.sin(a*3.7),this.births[l]=s,this.seeds[l]=.5+.5*Math.sin(a*13.17)}this.material.uniforms.uColor.value=r.clone(),this.geometry.attributes.position.needsUpdate=!0,this.geometry.attributes.aVelocity.needsUpdate=!0,this.geometry.attributes.aBirth.needsUpdate=!0,this.geometry.attributes.aSeed.needsUpdate=!0}update(e){this.material.uniforms.uTime.value=e}dispose(){this.geometry.dispose(),this.material.dispose(),this.points.parent!==null&&this.points.parent.remove(this.points)}}function lb(n){return 1-Math.pow(1-n,3)}class cb{constructor(){lt(this,"items",[])}move(e,t,i,r=null){this.push(e,t,e.scale.clone(),i,r)}pop(e,t,i,r=null){const s=new Y(t,t,t);this.push(e,e.position.clone(),s,i,r)}appear(e,t){e.scale.setScalar(.25),this.push(e,e.position.clone(),new Y(1,1,1),t,null)}push(e,t,i,r,s){this.items.push({object:e,fromPosition:e.position.clone(),toPosition:t.clone(),fromScale:e.scale.clone(),toScale:i.clone(),startedAt:performance.now(),durationMs:r,onDone:s})}update(e){for(let t=this.items.length-1;t>=0;t-=1){const i=this.items[t],r=(e-i.startedAt)/Math.max(1,i.durationMs),s=lb(Math.min(1,Math.max(0,r)));i.object.position.lerpVectors(i.fromPosition,i.toPosition,s),i.object.scale.lerpVectors(i.fromScale,i.toScale,s),r>=1&&(this.items.splice(t,1),i.onDone!==null&&i.onDone())}}clear(){this.items.length=0}}const ub=It({__name:"StarBoard",setup(n){const e=kt(),t=Xe(null),i=Xe(null);let r=null,s=null,o=null,a=null,l=null;const c=new cb;let u=new Set;const f={dawn:"#ffd98a",tide:"#7fe8e0",shade:"#b79cff"};function h(){var S,E,P;const d=e.game;if(d===null)return 0;let y=0;for(let R=0;R<d.size;R+=1)for(let C=0;C<d.size;C+=1)((P=(E=(S=d.board[R])==null?void 0:S[C])==null?void 0:E.star)==null?void 0:P.faction)==="player"&&(y+=1);return y}function m(){r==null||r.resize()}function _(d){r==null||r.setReduceMotion(d.matches)}Cn(()=>{t.value!==null&&(i.value!==null&&(r=jr(i.value),r.setReduceMotion(window.matchMedia("(prefers-reduced-motion: reduce)").matches),s=window.matchMedia("(prefers-reduced-motion: reduce)"),s.addEventListener("change",_),window.addEventListener("resize",m)),o=$E(t.value),o.renderer.setPixelRatio(e.settings.quality==="low"?1:Math.min(window.devicePixelRatio||1,1.75)),a=new rb(o.scene,o.camera),l=new ab(o.scene),o.onFrame((d,y)=>{var P,R;const S=e.game;if(S===null||a===null)return;a.setSnapshot(S),a.sync(S),a.update(y),l==null||l.update(y),c.update(performance.now());const E=new Set;for(let C=0;C<S.size;C+=1)for(let D=0;D<S.size;D+=1){const M=(R=(P=S.board[C])==null?void 0:P[D])==null?void 0:R.star;if(M!=null&&(E.add(M.uid),!u.has(M.uid))){if(e.settings.quality==="high"){const A=a.worldOf(M.row,M.col);l==null||l.burst(A.x,A.y,A.z,new Qe(f[M.hue]),y)}const v=a.getStarObject(M.uid);v!==null&&c.appear(v,320)}}u=E}))});function g(d){if(a===null||o===null||e.game===null)return;a.setSnapshot(e.game);const y=o.renderer.domElement.getBoundingClientRect(),S=a.pick(d.clientX,d.clientY,y);S!==null&&a.setHover(S.row,S.col),o.renderer.domElement.style.cursor=S===null?"default":"pointer"}function p(d){if(a===null||o===null||e.game===null)return;const y=o.renderer.domElement.getBoundingClientRect(),S=a.pick(d.clientX,d.clientY,y);if(S===null)return;const E=h();if(e.clickCell(S),h()>E&&i.value!==null){const P=i.value.getBoundingClientRect();r==null||r.burst(d.clientX-P.left,d.clientY-P.top)}}return hn(()=>e.selectedUid,d=>a==null?void 0:a.setSelected(d)),hn(()=>e.settings.quality,d=>{o==null||o.renderer.setPixelRatio(d==="low"?1:Math.min(window.devicePixelRatio||1,1.75))}),hn(()=>{var d;return(d=e.game)==null?void 0:d.levelId},()=>{u=new Set}),Pn(()=>{r==null||r.destroy(),window.removeEventListener("resize",m),s==null||s.removeEventListener("change",_),l==null||l.dispose(),a==null||a.dispose(),o==null||o.dispose(),c.clear()}),(d,y)=>(Me(),Re(ft,null,[U("div",{ref_key:"host",ref:t,class:"star-board",onPointermove:g,onClick:p},null,544),U("canvas",{ref_key:"fxCanvas",ref:i,class:"fx-canvas","aria-hidden":"true"},null,512)],64))}}),fb=Ft(ub,[["__scopeId","data-v-b536578c"]]),db={class:"resource-bar panel"},hb={class:"seg seg-left"},pb={class:"stage-name"},mb={class:"turn"},gb={class:"seg seg-mid"},_b=["title"],vb={class:"seg seg-right"},xb={class:"stat dust-stat"},Mb={class:"stat action-stat"},Sb={class:"value"},yb=It({__name:"ResourceBar",setup(n){const e=kt(),t=ke(()=>{var g,p;return(p=(g=e.game)==null?void 0:g.player.dust)!=null?p:0}),i=ke(()=>{var g,p;return(p=(g=e.game)==null?void 0:g.turn)!=null?p:0}),r=ke(()=>{var g,p;return(p=(g=e.game)==null?void 0:g.turnLimit)!=null?p:0}),s=ke(()=>{const g=e.game;return g===null?{main:!0,spell:!0,swap:!0}:{main:g.mainUsed,spell:g.spellUsed,swap:g.swapUsed}}),o=ke(()=>[s.value.main,s.value.spell,s.value.swap].filter(g=>!g).length),a=ke(()=>{var g,p;return(p=(g=e.game)==null?void 0:g.phase)!=null?p:"player"}),l=ke(()=>a.value==="over"?"结算阶段":"行动阶段"),c=ke(()=>a.value==="player"?"mine":a.value==="ai"?"foe":"idle"),u=ke(()=>a.value==="over"?"对局结束":a.value==="player"?"我方观星":"对手观星"),f=ke(()=>e.thinking?"对手正在观星…":e.message),h=Xe(!1);let m=null,_=!0;return hn(t,()=>{h.value=!1,window.requestAnimationFrame(()=>{_&&(h.value=!0,m!==null&&clearTimeout(m),m=setTimeout(()=>{h.value=!1},200))})}),Pn(()=>{_=!1,m!==null&&clearTimeout(m)}),(g,p)=>(Me(),Re("div",db,[U("div",hb,[U("span",pb,De(l.value),1),U("span",mb,"回合 "+De(i.value)+" / "+De(r.value),1)]),U("div",gb,[U("span",{class:Je(["actor",c.value])},[p[0]||(p[0]=U("i",{class:"actor-dot","aria-hidden":"true"},null,-1)),Bn(" "+De(u.value),1)],2),U("span",{class:"hint",title:f.value},De(f.value),9,_b)]),U("div",vb,[U("div",xb,[p[1]||(p[1]=U("span",{class:"label"},"星尘",-1)),U("strong",{class:Je(["value gold",{pulse:h.value}])},[Bn(De(t.value),1),U("em",null,"/"+De(bt(At).dust.max),1)],2)]),U("div",Mb,[p[3]||(p[3]=U("span",{class:"label"},"可用行动",-1)),U("strong",Sb,[Bn(De(o.value),1),p[2]||(p[2]=U("em",null,"/3",-1))])])])]))}}),Eb=Ft(yb,[["__scopeId","data-v-93dae820"]]),bb={class:"detail-inner"},Tb={class:"detail-head"},wb={class:"detail-sigil","aria-hidden":"true"},Ab={class:"detail-title"},Rb={class:"detail-name"},Cb={class:"detail-type"},Pb={class:"detail-cost"},Lb={key:0,class:"detail-ports","aria-label":"接口方向"},Db={class:"port-grid"},Ub={class:"ports-summary"},Ib={key:1,class:"detail-spell-tag"},Nb={class:"detail-desc"},Fb={class:"detail-effect"},dd=268,Ob=It({__name:"CardDetail",props:{def:{},anchor:{},hueVar:{},hue:{}},setup(n){const e=n,t={dawn:"曦光",tide:"潮汐",shade:"幽影"},i={dawn:"☀",tide:"≋",shade:"☾"},r={refract:"将一枚己方星的色相改为另一种，重算连通收益。",pull:"将一枚己方星滑到相邻空格，立即结算相邻连通块。",flare:"己方星光度 +1（上限 3），提升后续连通计分。",seal:"封锁一个空格 2 个玩家回合，双方均不可落子。",bridge:"开启己方一枚星的一条闭合接口，补全连通。"},s=ke(()=>e.def.kind==="star"),o=ke(()=>e.def.kind==="star"?e.def:null),a=ke(()=>e.def.kind==="spell"?e.def:null),l=ke(()=>s.value?`${t[e.hue]}星卡`:"星术"),c=ke(()=>{var m,_,g,p;return s.value?(_=(m=o.value)==null?void 0:m.lum)!=null?_:0:(p=(g=a.value)==null?void 0:g.cost)!=null?p:0}),u=ke(()=>{var m,_;return(_=(m=o.value)==null?void 0:m.ports)!=null?_:null}),f=ke(()=>{var g;const m=o.value;if(m!==null)return`光度 ${m.lum}：连通块计分 = 光度 ×(块大小+1)；同色连通收益翻倍。`;const _=a.value;return _===null?"":(g=r[_.spell])!=null?g:_.desc}),h=ke(()=>{const m=typeof window=="undefined"?1280:window.innerWidth,_=typeof window=="undefined"?720:window.innerHeight,g=e.anchor.left+e.anchor.width/2,p=Math.min(Math.max(12,g-dd/2),Math.max(12,m-dd-12)),d=e.anchor.top>250,y=d?e.anchor.top-12:e.anchor.top+e.anchor.height+12,S=d?"translateY(-100%)":"none",E=Math.min(Math.max(12,y),_-12);return{left:`${p}px`,top:`${E}px`,transform:S,"--hue":e.hueVar}});return(m,_)=>(Me(),kn(da,{to:"body"},[U("div",{class:"card-detail",style:ti(h.value),role:"tooltip"},[_[3]||(_[3]=U("div",{class:"detail-edge","aria-hidden":"true"},null,-1)),U("div",bb,[U("div",Tb,[U("span",wb,De(s.value?i[n.hue]:"✧"),1),U("div",Ab,[U("strong",Rb,De(n.def.name),1),U("span",Cb,De(l.value),1)]),U("span",Pb,[U("i",null,De(c.value),1),_[0]||(_[0]=U("small",null,"星尘",-1))])]),u.value!==null?(Me(),Re("div",Lb,[_[2]||(_[2]=U("span",{class:"ports-caption"},"接口方向",-1)),U("span",Db,[U("i",{class:Je(["p up",{open:u.value.up}])},"↑",2),U("i",{class:Je(["p left",{open:u.value.left}])},"←",2),_[1]||(_[1]=U("i",{class:"p core"},"✦",-1)),U("i",{class:Je(["p right",{open:u.value.right}])},"→",2),U("i",{class:Je(["p down",{open:u.value.down}])},"↓",2)]),U("span",Ub,De([u.value.up&&"上",u.value.right&&"右",u.value.down&&"下",u.value.left&&"左"].filter(Boolean).join("·")||"全闭"),1)])):(Me(),Re("div",Ib,"星术 · 本回合限一次")),U("p",Nb,De(n.def.desc),1),U("p",Fb,De(f.value),1)])],4)]))}}),Bb=Ft(Ob,[["__scopeId","data-v-78db7275"]]),kb={class:"gate-hand"},zb={key:0,class:"orbit","aria-hidden":"true"},Hb=["data-hand-card","data-active","disabled","aria-label","onMouseenter","onPointerdown","onClick"],Vb={class:"card-body"},Gb={class:"card-head"},Wb={class:"sigil","aria-hidden":"true"},Xb={class:"type-label"},$b={class:"card-name"},qb={key:0,class:"ports","aria-label":"接口方向"},Yb={key:1,class:"spell-glyph","aria-hidden":"true"},Kb={class:"card-desc"},jb={class:"card-foot"},Zb={class:"cost-badge"},Jb={class:"lum-dots","aria-hidden":"true"},Qb={class:"gate-actions"},eT=["disabled","title"],tT=["disabled","title"],nT=["disabled"],iT={key:0,class:"spell-hint"},rT=It({__name:"HandArea",setup(n){const e={dawn:"var(--gold)",tide:"var(--cyan)",shade:"var(--violet)"},t={dawn:"曦光",tide:"潮汐",shade:"幽影"},i={dawn:"☀",tide:"≋",shade:"☾"},r=kt(),s=ke(()=>{const K=r.game;if(K===null)return[];const ae=[];for(const se of K.player.hand){const _e=on(se.defId);if(_e===null)continue;let Ue=K.phase!=="player";_e.kind==="star"?Ue=Ue||_e.lum>K.player.dust:Ue=Ue||_e.cost>K.player.dust||K.spellUsed||Ui(K,"player",se.uid).length===0,ae.push({card:se,def:_e,disabled:Ue,label:_e.kind==="star"?`${t[_e.hue]}星卡 ${_e.name}，光度 ${_e.lum}`:`星术 ${_e.name}，费用 ${_e.cost}`,hueVar:_e.kind==="star"?e[_e.hue]:"var(--violet)",hue:_e.kind==="star"?_e.hue:"shade",ports:_e.kind==="star"?_e.ports:null,lum:_e.kind==="star"?_e.lum:0,cost:_e.kind==="star"?_e.lum:_e.cost})}return ae});function o(K){return r.selectedUid===K||r.pendingSpellUid===K}const a=Xe(null),l=Xe(null);let c=null,u=null,f=!1;function h(K,ae){u!==null&&(clearTimeout(u),u=null);const se=ae instanceof HTMLElement?ae.closest(".card"):null;if(se===null)return;const _e=se.getBoundingClientRect();l.value={left:_e.left,top:_e.top,width:_e.width,height:_e.height},a.value=K}function m(K=!1){c!==null&&(clearTimeout(c),c=null),u!==null&&(clearTimeout(u),u=null),K?(a.value=null,l.value=null):u=setTimeout(()=>{a.value=null,l.value=null,u=null},180)}function _(K,ae){window.matchMedia("(hover: hover)").matches&&h(K,ae.currentTarget)}function g(K,ae){if(ae.pointerType==="mouse")return;const se=ae.currentTarget;f=!1,c!==null&&clearTimeout(c),c=setTimeout(()=>{f=!0,h(K,se)},420)}function p(){c!==null&&(clearTimeout(c),c=null),f&&(u!==null&&clearTimeout(u),u=setTimeout(()=>{a.value=null,l.value=null,u=null},1400))}const d=Xe(typeof window=="undefined"?1280:window.innerWidth);function y(){d.value=window.innerWidth,D==null||D.resize()}function S(K,ae){const _e=(s.value.length-1)/2,Ue=ae-_e,Be=d.value<640,L=Be?76:120,F=Be?7:12,G=o(K.card.uid),w=G?0:Ue*L,oe=G?-12:Ue*Ue*F,J=G?0:Ue*4,le=G?1.16:1;return{"--tx":`${w}px`,"--ty":`${oe}px`,"--rot":`${J}deg`,"--scale":`${le}`,"--hue":K.hueVar,"--delay":`${ae*70}ms`}}function E(K){return K.def.kind==="star"?t[K.def.hue]:"星术"}function P(K){return K.def.kind==="star"?i[K.def.hue]:"✧"}const R=Xe(null),C=Xe(null);let D=null,M=!1,v=null;function A(K,ae){const se=R.value;if(se===null||D===null)return;const _e=se.getBoundingClientRect();D.burst(K-_e.left,ae-_e.top)}function N(K,ae){if(f){f=!1;return}if(A(K.clientX,K.clientY),o(ae)){r.selectedUid!==null&&(r.selectedUid=null),r.pendingSpellUid!==null&&(r.pendingSpellUid=null),r.message="已取消选牌，可重新选择。";return}r.selectCard(ae)}const O=Xe(!1);let X=null;function ne(){const K=C.value;if(K===null)return;const ae=K.getBoundingClientRect();A(ae.left+ae.width/2,ae.top+ae.height/2)}function W(){if(!I.value||O.value)return;O.value=!0,ne();const K=M?0:260;X=window.setTimeout(()=>{ua(()=>{r.swapSelected(),O.value=!1})},K)}const I=ke(()=>{const K=r.game;return K===null||r.thinking||K.phase!=="player"||K.swapUsed?!1:r.selectedUid!==null||r.pendingSpellUid!==null}),B=ke(()=>{const K=r.game;return K===null||r.thinking||K.phase!=="player"||K.spellUsed?!1:s.value.some(ae=>ae.def.kind==="spell"&&!ae.disabled)}),ce=ke(()=>{const K=r.game;return K!==null&&!r.thinking&&K.phase==="player"}),ue=Xe(!1);let he=null;function Le(){B.value&&(ue.value=!ue.value,he!==null&&clearTimeout(he),ue.value&&(he=window.setTimeout(()=>{ue.value=!1},3200)))}function He(K){return ue.value&&K.def.kind==="spell"&&!K.disabled}function ee(K){D==null||D.setReduceMotion(K.matches)}return Cn(()=>{M=window.matchMedia("(prefers-reduced-motion: reduce)").matches;const K=R.value;K!==null&&(D=jr(K),D.setReduceMotion(M)),window.addEventListener("resize",y),v=window.matchMedia("(prefers-reduced-motion: reduce)"),v.addEventListener("change",ee)}),Pn(()=>{D==null||D.destroy(),X!==null&&clearTimeout(X),he!==null&&clearTimeout(he),c!==null&&clearTimeout(c),u!==null&&clearTimeout(u),window.removeEventListener("resize",y),v==null||v.removeEventListener("change",ee)}),(K,ae)=>(Me(),Re("div",kb,[ae[9]||(ae[9]=U("div",{class:"gate-nebula gate-nebula-far","aria-hidden":"true"},null,-1)),ae[10]||(ae[10]=U("div",{class:"gate-nebula gate-nebula-near","aria-hidden":"true"},null,-1)),U("div",{ref_key:"anchorRef",ref:C,class:"gate-anchor","data-gate-anchor":"","aria-hidden":"true"},[...ae[4]||(ae[4]=[U("span",{class:"anchor-arc"},null,-1),U("span",{class:"anchor-core"},"✦",-1),U("span",{class:"anchor-label"},"玩家星门",-1)])],512),U("div",{class:Je(["arc-stage",{"is-redrawing":O.value}])},[(Me(!0),Re(ft,null,sn(s.value,(se,_e)=>(Me(),Re("div",{key:se.card.uid,class:Je(["card-slot",{active:o(se.card.uid),sink:O.value}]),style:ti(S(se,_e))},[o(se.card.uid)?(Me(),Re("span",zb)):Zt("",!0),U("button",{type:"button",class:Je(["card",[se.def.kind,{disabled:se.disabled,guided:He(se)}]]),"data-hand-card":se.card.uid,"data-active":o(se.card.uid)?"true":"false",disabled:se.disabled,"aria-label":se.label,onMouseenter:Ue=>_(se,Ue),onMouseleave:ae[0]||(ae[0]=Ue=>m()),onPointerdown:Ue=>g(se,Ue),onPointerup:ae[1]||(ae[1]=Ue=>p()),onPointercancel:ae[2]||(ae[2]=Ue=>p()),onClick:Ue=>N(Ue,se.card.uid)},[ae[6]||(ae[6]=U("span",{class:"card-edge","aria-hidden":"true"},null,-1)),ae[7]||(ae[7]=U("span",{class:"card-glass","aria-hidden":"true"},null,-1)),ae[8]||(ae[8]=U("span",{class:"tick-ring","aria-hidden":"true"},null,-1)),U("span",Vb,[U("span",Gb,[U("span",Wb,De(P(se)),1),U("span",Xb,De(E(se)),1)]),U("span",$b,De(se.def.name),1),se.ports!==null?(Me(),Re("span",qb,[U("i",{class:Je(["port up",{open:se.ports.up}]),"aria-hidden":"true"},"↑",2),U("i",{class:Je(["port left",{open:se.ports.left}]),"aria-hidden":"true"},"←",2),ae[5]||(ae[5]=U("i",{class:"core","aria-hidden":"true"},"✦",-1)),U("i",{class:Je(["port right",{open:se.ports.right}]),"aria-hidden":"true"},"→",2),U("i",{class:Je(["port down",{open:se.ports.down}]),"aria-hidden":"true"},"↓",2)])):(Me(),Re("span",Yb,"✧")),U("span",Kb,De(se.def.desc),1),U("span",jb,[U("span",Zb,[U("i",null,De(se.cost),1)]),U("span",Jb,[(Me(),Re(ft,null,sn(3,Ue=>U("i",{key:Ue,class:Je(["pip",{filled:Ue<=se.lum}])},null,2)),64))])])])],42,Hb)],6))),128))],2),U("div",Qb,[U("button",{class:"gate-btn",type:"button",disabled:!I.value||O.value,title:I.value?"弃掉已选牌并重抽一张（不消耗星尘）":"先选中一张手牌，且本回合未弃抽",onClick:W},"星轨重抽",8,eT),U("button",{class:Je(["gate-btn spell-btn",{on:ue.value}]),type:"button",disabled:!B.value,title:B.value?"高亮本回合可用的星术牌":"本回合无可用星术",onClick:Le},"星术",10,tT),U("button",{class:"gate-btn end-btn",type:"button",disabled:!ce.value,onClick:ae[3]||(ae[3]=se=>bt(r).endTurn())},"结束回合",8,nT),ue.value?(Me(),Re("span",iT,"点击高亮的星术牌 → 选棋盘目标")):Zt("",!0)]),U("canvas",{ref_key:"canvasRef",ref:R,class:"stardust-canvas","aria-hidden":"true"},null,512),a.value!==null&&l.value!==null?(Me(),kn(Bb,{key:0,def:a.value.def,anchor:l.value,"hue-var":a.value.hueVar,hue:a.value.hue},null,8,["def","anchor","hue-var","hue"])):Zt("",!0)]))}}),sT=Ft(rT,[["__scopeId","data-v-c1c36ea9"]]),oT={class:"gate-track","aria-hidden":"true"},aT=["d"],lT=["d"],cT=It({__name:"GateTrack",setup(n){const e=kt(),t=Xe(null),i=ke(()=>{var p;return(p=e.selectedUid)!=null?p:e.pendingSpellUid}),r=Xe(""),s=Xe("");let o=0,a=!1,l=null;function c(){const p=i.value;if(p===null)return null;const d=document.querySelectorAll("[data-hand-card]");for(const y of d)if(y.dataset.handCard===p)return y;return null}function u(){const p=t.value;if(p===null)return;const d=c(),y=document.querySelector("[data-gate-anchor]");if(d===null||y===null){r.value="",s.value="";return}const S=p.getBoundingClientRect(),E=d.getBoundingClientRect(),P=y.getBoundingClientRect(),R=E.left+E.width/2-S.left,C=E.top+E.height*.12-S.top,D=P.left+P.width/2-S.left,M=P.top+P.height/2-S.top,v=Math.min(90,Math.abs(D-R)*.35+24);r.value=`M ${R.toFixed(1)} ${C.toFixed(1)} C ${(R-v).toFixed(1)} ${(C-46).toFixed(1)}, ${(D+v).toFixed(1)} ${(M+30).toFixed(1)}, ${D.toFixed(1)} ${M.toFixed(1)}`;const A=Math.max(16,M-104);s.value=`M ${D.toFixed(1)} ${M.toFixed(1)} Q ${(D+10).toFixed(1)} ${((M+A)/2).toFixed(1)}, ${D.toFixed(1)} ${A.toFixed(1)}`}function f(){u(),o=window.requestAnimationFrame(f)}function h(){a||o!==0||(o=window.requestAnimationFrame(f))}function m(){o!==0&&window.cancelAnimationFrame(o),o=0}function _(){u()}function g(p){a=p.matches,a?(m(),u()):i.value!==null&&h()}return hn(i,p=>{p!==null?(u(),h()):(m(),r.value="",s.value="")},{flush:"post"}),Cn(()=>{a=window.matchMedia("(prefers-reduced-motion: reduce)").matches,l=window.matchMedia("(prefers-reduced-motion: reduce)"),l.addEventListener("change",g),window.addEventListener("resize",_),i.value!==null&&ua(()=>{u(),h()})}),Pn(()=>{m(),window.removeEventListener("resize",_),l==null||l.removeEventListener("change",g)}),(p,d)=>(Me(),Re("div",oT,[(Me(),Re("svg",{ref_key:"svgRef",ref:t,class:"track-svg",width:"100%",height:"100%"},[r.value?(Me(),Re("path",{key:0,d:r.value,class:"track-line"},null,8,aT)):Zt("",!0),s.value?(Me(),Re("path",{key:1,d:s.value,class:"track-beam"},null,8,lT)):Zt("",!0)],512))]))}}),uT=Ft(cT,[["__scopeId","data-v-b27f5a00"]]),fT=9.4,dT=It({__name:"BoardCellHints",setup(n){const e=kt(),t=Xe(null),i=Xe({w:0,h:0});let r=null;const s=Math.tan(42*Math.PI/180/2);function o(u){return u<=4?1.35:1.12}function a(u,f,h,m,_){const g=o(h),p=(h-1)/2,d=(f-p)*g,y=(p-u)*g,S=s*fT,E=S*(m/Math.max(1,_)),P=(d/E+1)/2*m,R=(1-y/S)/2*_,C=g*.43/S*(_/2);return{x:P,y:R,radius:C}}const l=ke(()=>{const u=e.game,{w:f,h}=i.value;if(u===null||f===0||h===0)return[];const m=e.selectedUid,_=e.pendingSpellUid;if(m===null&&_===null)return[];const g=u.size,p=[];if(m!==null){const y=u.player.hand.find(P=>P.uid===m),S=y===void 0?null:on(y.defId),E=S!==null&&S.kind==="star"?S.hue:"dawn";for(let P=0;P<g;P+=1)for(let R=0;R<g;R+=1){if(!kr(u,"player",m,P,R))continue;const C=a(P,R,g,f,h);p.push({key:`p-${P}-${R}`,x:C.x,y:C.y,radius:C.radius,tone:"place",hue:E})}return p}const d=new Set;for(const y of Ui(u,"player",_))d.add(`${y.row}-${y.col}`);for(let y=0;y<g;y+=1)for(let S=0;S<g;S+=1){const E=a(y,S,g,f,h),P=d.has(`${y}-${S}`);p.push({key:`${P?"s":"d"}-${y}-${S}`,x:E.x,y:E.y,radius:E.radius,tone:P?"spell":"dim",hue:null})}return p});function c(){if(t.value===null)return;const u=t.value.getBoundingClientRect();i.value={w:u.width,h:u.height}}return Cn(()=>{c(),r=new ResizeObserver(c),t.value!==null&&r.observe(t.value),window.addEventListener("resize",c)}),Pn(()=>{r==null||r.disconnect(),window.removeEventListener("resize",c)}),(u,f)=>(Me(),Re("div",{ref_key:"host",ref:t,class:"cell-hints","aria-hidden":"true"},[(Me(!0),Re(ft,null,sn(l.value,h=>{var m;return Me(),Re("span",{key:h.key,class:Je(["hint",[h.tone,(m=h.hue)!=null?m:""]]),style:ti({left:`${h.x}px`,top:`${h.y}px`,width:`${h.radius*2}px`,height:`${h.radius*2}px`})},null,6)}),128))],512))}}),hT=Ft(dT,[["__scopeId","data-v-049fc6dd"]]);let Sc=null,yp=0;function pT(n,e){Sc=n,yp=performance.now()+e}function mT(n){if(Sc===n){const e=yp-performance.now();return Sc=null,Math.max(0,e)}return 0}const gT=9.4,_T=It({__name:"StarTokens",setup(n){const e=kt(),t=Xe(null),i=Xe({w:0,h:0});let r=null;const o=Math.tan(42*Math.PI/180/2)*gT;function a(d){return d<=4?1.35:1.12}const l=ke(()=>{var M,v;const d=e.game,{w:y,h:S}=i.value;if(d===null||y===0||S===0)return[];const E=d.size,P=a(E),R=(E-1)/2,C=o*(y/Math.max(1,S)),D=[];for(let A=0;A<E;A+=1)for(let N=0;N<E;N+=1){const O=(v=(M=d.board[A])==null?void 0:M[N])==null?void 0:v.star;if(O==null)continue;const X=(N-R)*P,ne=(R-A)*P,W=(X/C+1)/2*y,I=(1-ne/o)/2*S,B=P*.43/o*(S/2);D.push({uid:O.uid,hue:O.hue,faction:O.faction,x:W,y:I,size:Math.max(26,B*1.8)})}return D}),c=Xe(new Set),u=Xe(new Set);let f=new Set;const h=new Set;let m=!1;function _(){var S,E;const d=e.game;if(d===null)return[];const y=[];for(let P=0;P<d.size;P+=1)for(let R=0;R<d.size;R+=1){const C=(E=(S=d.board[P])==null?void 0:S[R])==null?void 0:E.star;C!=null&&y.push(C.uid)}return y}function g(d,y){const S=window.setTimeout(()=>{h.delete(S),d()},y);h.add(S)}hn(l,d=>{const y=new Set;for(const S of d)y.add(S.uid);for(const S of d){if(f.has(S.uid))continue;f.add(S.uid);const E=m?0:mT(S.uid),P=()=>{c.value=new Set([...c.value,S.uid]),m||(u.value=new Set([...u.value,S.uid]),g(()=>{const R=new Set(u.value);R.delete(S.uid),u.value=R},320))};E>0?g(P,E):P()}for(const S of Array.from(f))if(!y.has(S)){f.delete(S);const E=new Set(c.value);E.delete(S),c.value=E}});function p(){if(t.value===null)return;const d=t.value.getBoundingClientRect();i.value={w:d.width,h:d.height}}return Cn(()=>{m=window.matchMedia("(prefers-reduced-motion: reduce)").matches;const d=_();f=new Set(d),c.value=new Set(d),p(),r=new ResizeObserver(p),t.value!==null&&r.observe(t.value),window.addEventListener("resize",p)}),Pn(()=>{r==null||r.disconnect(),window.removeEventListener("resize",p),h.forEach(d=>window.clearTimeout(d)),h.clear()}),(d,y)=>(Me(),Re("div",{ref_key:"host",ref:t,class:"star-tokens","aria-hidden":"true"},[(Me(!0),Re(ft,null,sn(l.value,S=>wm((Me(),Re("div",{key:S.uid,class:Je(["star-token",[S.hue,S.faction==="ai"?"foe":"mine",{spawning:u.value.has(S.uid)}]]),style:ti({left:`${S.x}px`,top:`${S.y}px`,width:`${S.size}px`,height:`${S.size}px`})},[...y[0]||(y[0]=[zo('<span class="star-aura" data-v-b080cf73></span><span class="star-orbit" data-v-b080cf73></span><span class="star-core" data-v-b080cf73></span><span class="star-cross" data-v-b080cf73></span><i class="star-mote m1" data-v-b080cf73></i><i class="star-mote m2" data-v-b080cf73></i><i class="star-mote m3" data-v-b080cf73></i>',7)])],6)),[[Bg,c.value.has(S.uid)]])),128))],512))}}),vT=Ft(_T,[["__scopeId","data-v-b080cf73"]]),xT={class:"task-panel panel"},MT={class:"panel-head"},ST={class:"progress"},yT={class:"task-list"},ET=["data-task-id"],bT={class:"check","aria-hidden":"true"},TT={class:"task-text"},wT={key:0,class:"task-burst","aria-hidden":"true"},AT={key:0,class:"targets"},RT=["data-spell-row","data-spell-col","onClick"],CT={class:"foe-progress"},PT=It({__name:"TaskPanel",setup(n){const e=kt(),t=Xe([]),i=Xe(null);let r=null,s=!1,o=null,a=0,l=new Set;function c(d,y){var E,P,R;const S=(E=i.value)==null?void 0:E.getBoundingClientRect();return{x:d-((P=S==null?void 0:S.left)!=null?P:0),y:y-((R=S==null?void 0:S.top)!=null?R:0)}}function u(d){const y=document.querySelector(`[data-task-id="${d}"]`);if(y===null)return;const S=y.getBoundingClientRect(),E=c(S.left+14,S.top+9);s||r==null||r.burst(E.x,E.y,"255, 217, 138",16);const P=++a,R=`${d}-${P}`;t.value.push({id:P,key:R,taskId:d}),window.setTimeout(()=>{t.value=t.value.filter(C=>C.id!==P)},620)}const f=ke(()=>{const d=e.game;return d===null?[]:d.player.tasks.map(y=>{var E,P;const S=Ih(y);return{id:y,title:(E=S==null?void 0:S.title)!=null?E:y,detail:(P=S==null?void 0:S.detail)!=null?P:"",done:d.player.completed.includes(y)}})}),h=ke(()=>f.value.filter(d=>d.done).length),m=ke(()=>e.legalTargetsForSelected());function _(d){const y=[`(${d.row+1},${d.col+1})`];return d.edge!==void 0&&y.push(`接口 ${d.edge}`),d.hue!==void 0&&y.push(`色相 ${d.hue}`),y.join(" · ")}function g(d){return t.value.some(y=>y.taskId===d)}hn(()=>{var d,y;return(y=(d=e.game)==null?void 0:d.player.completed.join("|"))!=null?y:""},()=>{var S,E;const d=new Set((E=(S=e.game)==null?void 0:S.player.completed)!=null?E:[]),y=[...d].filter(P=>!l.has(P));l=new Set(d);for(const P of y)u(P)});function p(d){s=d.matches,r==null||r.setReduceMotion(s)}return Cn(()=>{var d,y;s=window.matchMedia("(prefers-reduced-motion: reduce)").matches,l=new Set((y=(d=e.game)==null?void 0:d.player.completed)!=null?y:[]),i.value!==null&&(r=jr(i.value),r.setReduceMotion(s)),o=window.matchMedia("(prefers-reduced-motion: reduce)"),o.addEventListener("change",p)}),Pn(()=>{r==null||r.destroy(),o==null||o.removeEventListener("change",p)}),(d,y)=>{var S,E;return Me(),Re("div",xT,[U("div",MT,[y[0]||(y[0]=U("span",{class:"panel-title"},"星契任务",-1)),U("span",ST,De(h.value)+" / "+De(f.value.length),1)]),U("ul",yT,[(Me(!0),Re(ft,null,sn(f.value,P=>(Me(),Re("li",{key:P.id,"data-task-id":P.id,class:Je(["task",{done:P.done}])},[U("span",bT,De(P.done?"✦":""),1),U("span",TT,[U("strong",null,De(P.title),1),U("small",null,De(P.detail),1)]),g(P.id)?(Me(),Re("span",wT,[...y[1]||(y[1]=[U("i",{class:"burst-ring"},null,-1),U("i",{class:"burst-star"},"✦",-1)])])):Zt("",!0)],10,ET))),128))]),U("canvas",{ref_key:"burstCanvas",ref:i,class:"task-burst-canvas","aria-hidden":"true"},null,512),m.value.length>0?(Me(),Re("div",AT,[y[2]||(y[2]=U("div",{class:"targets-title"},"星术目标",-1)),(Me(!0),Re(ft,null,sn(m.value,(P,R)=>{var C,D;return Me(),Re("button",{key:`${P.row}-${P.col}-${(D=(C=P.edge)!=null?C:P.hue)!=null?D:R}`,type:"button",class:"target-btn","data-spell-row":P.row,"data-spell-col":P.col,onClick:M=>bt(e).castTarget(P)},De(_(P)),9,RT)}),128))])):Zt("",!0),U("div",CT,"对手已达成 "+De((E=(S=bt(e).game)==null?void 0:S.ai.completed.length)!=null?E:0)+" / "+De(f.value.length),1)])}}}),LT=Ft(PT,[["__scopeId","data-v-05cac7c2"]]),DT={class:"score-board panel"},UT={class:"level-name"},IT={class:"score-row mine"},NT={class:"score-row foe"},FT={class:"row small"},OT={class:"row small"},BT=It({__name:"ScoreBoard",setup(n){const e=kt(),t=ke(()=>{var r,s;const i=e.game;return i===null?{mine:0,theirs:0,delta:0,level:""}:{mine:Ci(i,"player").length,theirs:Ci(i,"ai").length,delta:e.lastDelta,level:(s=(r=e.level)==null?void 0:r.name)!=null?s:""}});return(i,r)=>(Me(),Re("div",DT,[U("div",UT,De(t.value.level),1),U("div",IT,[r[0]||(r[0]=U("span",null,"我方共鸣",-1)),U("strong",null,De(bt(e).playerScore),1)]),U("div",NT,[r[1]||(r[1]=U("span",null,"对手共鸣",-1)),U("strong",null,De(bt(e).aiScore),1)]),r[4]||(r[4]=U("div",{class:"sep","aria-hidden":"true"},null,-1)),U("div",FT,[r[2]||(r[2]=U("span",null,"连通块 我/敌",-1)),U("strong",null,De(t.value.mine)+" / "+De(t.value.theirs),1)]),U("div",OT,[r[3]||(r[3]=U("span",null,"上次收益",-1)),U("strong",{class:Je(t.value.delta>=0?"up":"down")},De(t.value.delta>=0?"+":"")+De(t.value.delta),3)])]))}}),kT=Ft(BT,[["__scopeId","data-v-3b41cd60"]]),zT={key:0,class:"overlay"},HT={class:"modal panel",role:"dialog","aria-modal":"true","aria-label":"对局结算"},VT={class:"reason"},GT={class:"scores"},WT={class:"win"},XT={class:"lose"},$T={class:"buttons"},qT=It({__name:"ResultModal",setup(n){const e=kt(),t=ke(()=>{var u,f;return(f=(u=e.game)==null?void 0:u.winner)!=null?f:"draw"}),i=ke(()=>t.value==="player"?"观星成功":t.value==="ai"?"观星失利":"平局"),r=ke(()=>t.value==="player"?"win":t.value==="ai"?"lose":"draw"),s=ke(()=>e.playerScore),o=ke(()=>e.aiScore),a=ke(()=>{var u,f;return(f=(u=e.game)==null?void 0:u.player.completed.length)!=null?f:0}),l=ke(()=>{var u,f;return(f=(u=e.game)==null?void 0:u.taskCount)!=null?f:0});function c(){e.setRoute("menu")}return(u,f)=>{var h;return bt(e).resultOpen?(Me(),Re("div",zT,[U("div",HT,[U("h2",{class:Je(r.value)},De(i.value),3),U("p",VT,De((h=bt(e).game)==null?void 0:h.reason),1),U("div",GT,[U("div",null,[f[1]||(f[1]=U("span",null,"我方共鸣",-1)),U("strong",WT,De(s.value),1)]),U("div",null,[f[2]||(f[2]=U("span",null,"对手共鸣",-1)),U("strong",XT,De(o.value),1)]),U("div",null,[f[3]||(f[3]=U("span",null,"完成任务",-1)),U("strong",null,De(a.value)+" / "+De(l.value),1)])]),U("div",$T,[U("button",{class:"primary-btn",type:"button",onClick:f[0]||(f[0]=m=>bt(e).retry())},"再来一局"),U("button",{class:"ghost-btn",type:"button",onClick:c},"返回主菜单")])])])):Zt("",!0)}}}),YT=Ft(qT,[["__scopeId","data-v-fbb3db2f"]]),KT={class:"v17-portal","aria-hidden":"true"},jT={class:"v17-label"},ZT=9.4,JT=It({__name:"FeedbackLayer",setup(n){const e=kt(),t=Xe(null),i=Xe(null),r=Xe([]);let s=null,o=!1,a=null,l=0,c=null;const f=Math.tan(42*Math.PI/180/2)*ZT;function h(v){return v<=4?1.35:1.12}function m(v){var N;return(N=Array.from(document.querySelectorAll("[data-hand-card]")).find(O=>O.dataset.handCard===v))!=null?N:null}function _(v){var O,X;const A=(O=e.game)==null?void 0:O.player.hand.find(ne=>ne.uid===v),N=A===void 0?null:on(A.defId);return(X=N==null?void 0:N.name)!=null?X:"星卡"}function g(v,A,N,O){if(N.width===0||N.height===0)return null;const X=f*(N.width/N.height),ne=((v-N.left)/N.width*2-1)*X,W=(1-(A-N.top)/N.height*2)*f,I=h(O),B=(O-1)/2,ce=Math.round(ne/I+B),ue=Math.round(B-W/I);if(ue<0||ue>=O||ce<0||ce>=O)return null;const he=(ce-B)*I,Le=(B-ue)*I;return Math.abs(ne-he)>I*.7||Math.abs(W-Le)>I*.7?null:{row:ue,col:ce}}function p(v,A,N){const O=h(N),X=(N-1)/2,ne=(v.col-X)*O,W=(X-v.row)*O,I=f*(A.width/A.height);return{x:A.left+(ne/I+1)/2*A.width,y:A.top+(1-W/f)/2*A.height,radius:O*.43/f*(A.height/2)}}function d(v,A){var O,X,ne;const N=(O=t.value)==null?void 0:O.getBoundingClientRect();return{x:v-((X=N==null?void 0:N.left)!=null?X:0),y:A-((ne=N==null?void 0:N.top)!=null?ne:0)}}function y(v){o||v.animate([{transform:"translateX(0)",filter:"drop-shadow(0 0 0 rgba(255,107,122,0))"},{transform:"translateX(-4px)",filter:"drop-shadow(0 0 12px rgba(255,107,122,0.95))"},{transform:"translateX(4px)",filter:"drop-shadow(0 0 12px rgba(255,107,122,0.9))"},{transform:"translateX(-3px)",filter:"drop-shadow(0 0 8px rgba(255,107,122,0.6))"},{transform:"translateX(3px)",filter:"drop-shadow(0 0 6px rgba(255,107,122,0.4))"},{transform:"translateX(0)",filter:"drop-shadow(0 0 0 rgba(255,107,122,0))"}],{duration:240,easing:"ease-out"})}function S(){if(o)return;const v=document.querySelector(".game-view");v!==null&&(v.classList.remove("v17-shake"),v.offsetWidth,v.classList.add("v17-shake"),window.setTimeout(()=>v.classList.remove("v17-shake"),260))}function E(v,A,N,O,X,ne){const W=++l;r.value.push({id:W,x:v,y:A,size:Math.max(40,N*3.8),label:O,tone:X,hue:ne}),window.setTimeout(()=>{r.value=r.value.filter(I=>I.id!==W)},320)}function P(v,A,N,O){if(o||i.value===null){O();return}const X=v.cardRect,ne=v.cardClone;i.value.appendChild(ne);const W=A-(X.left+X.width/2),I=N-(X.top+X.height/2),B=ne.animate([{transform:"translate3d(0, 0, 0) scale(1)",opacity:.95},{transform:`translate3d(${W}px, ${I}px, 0) scale(0.28)`,opacity:0}],{duration:260,easing:"cubic-bezier(0.2, 0.8, 0.2, 1)",fill:"forwards"});let ce=!1;const ue=()=>{ce||(ce=!0,ne.remove(),O())};B.onfinish=ue,window.setTimeout(ue,280)}function R(v){const A=e.game;if(A===null||A.player.hand.some(ne=>ne.uid===v.uid))return;const N=document.querySelector(".board-stage");if(N===null)return;const O=N.getBoundingClientRect(),X=p(v.coord,O,A.size);P(v,X.x,X.y,()=>{const ne=d(X.x,X.y),W={dawn:"255, 217, 138",tide:"127, 232, 224",shade:"183, 156, 255"};s==null||s.burst(ne.x,ne.y,W[v.hue],o?0:10),E(X.x,X.y,X.radius,v.kind==="star"?"星体就位":`${v.cardName} · 星术触发`,v.kind,v.hue),v.kind==="star"&&S()})}function C(v){var ae;const A=e.game;if(A===null||A.phase!=="player"||e.thinking)return;const N=(ae=e.pendingSpellUid)!=null?ae:e.selectedUid;if(N===null)return;const O=v.target;if(!(O instanceof HTMLElement))return;const X=O.closest("[data-spell-row]"),ne=document.querySelector(".board-stage");let W=null;const I=e.pendingSpellUid!==null?"spell":"star";if(X!==null){const se=Number(X.dataset.spellRow),_e=Number(X.dataset.spellCol);if(!Number.isFinite(se)||!Number.isFinite(_e))return;W={row:se,col:_e}}else if(ne===null||!ne.contains(O)||(W=g(v.clientX,v.clientY,ne.getBoundingClientRect(),A.size),W===null))return;const B=m(N);if(B===null)return;const ce=I==="star"?kr(A,"player",N,W.row,W.col):Ui(A,"player",N).some(se=>se.row===W.row&&se.col===W.col),ue=A.player.hand.find(se=>se.uid===N),he=ue===void 0?null:on(ue.defId),Le=he!==null&&he.kind==="star"?he.hue:"shade",He=B.getBoundingClientRect(),ee=B.cloneNode(!0);ee.classList.add("v17-ghost"),ee.style.left=`${He.left}px`,ee.style.top=`${He.top}px`,ee.style.width=`${He.width}px`,ee.style.height=`${He.height}px`,ee.style.animation="none";const K={uid:N,kind:I,coord:W,cardRect:He,cardName:_(N),hue:Le,cardClone:ee};if(!ce){y(B);return}I==="star"&&!o&&pT(N,540),window.setTimeout(()=>R(K),0)}function D(){s==null||s.resize()}function M(v){o=v.matches,s==null||s.setReduceMotion(o)}return Cn(()=>{o=window.matchMedia("(prefers-reduced-motion: reduce)").matches,t.value!==null&&(s=jr(t.value),s.setReduceMotion(o)),a=window.matchMedia("(prefers-reduced-motion: reduce)"),a.addEventListener("change",M),window.addEventListener("resize",D),document.addEventListener("click",C,!0)}),Pn(()=>{document.removeEventListener("click",C,!0),window.removeEventListener("resize",D),a==null||a.removeEventListener("change",M),s==null||s.destroy()}),hn([()=>e.selectedUid,()=>e.pendingSpellUid],([v,A])=>{const N=v!=null?v:A;if(N===null&&c!==null){const O=m(c);O!==null&&!o&&O.animate([{transform:"scale(0.94)",filter:"brightness(1.25)"},{transform:"scale(1)",filter:"brightness(1)"}],{duration:260,easing:"cubic-bezier(0.2, 0.8, 0.2, 1)"})}c=N}),(v,A)=>(Me(),kn(da,{to:"body"},[U("div",KT,[U("canvas",{ref_key:"fxCanvas",ref:t,class:"v17-fx"},null,512),U("div",{ref_key:"ghostLayer",ref:i,class:"v17-ghosts"},null,512),(Me(!0),Re(ft,null,sn(r.value,N=>(Me(),Re("div",{key:N.id,class:Je(["v17-effect",[N.tone,N.hue]]),style:ti({left:`${N.x}px`,top:`${N.y}px`,"--ring-size":`${N.size}px`})},[A[0]||(A[0]=U("span",{class:"v17-ring"},null,-1)),A[1]||(A[1]=U("span",{class:"v17-ring v17-ring-inner"},null,-1)),U("span",jT,De(N.label),1)],6))),128))])]))}}),QT=Ft(JT,[["__scopeId","data-v-ab77af71"]]),ew=It({__name:"TurnAtmosphere",setup(n){const e=kt(),t=ke(()=>{const i=e.game;return i===null||i.phase==="over"?!1:e.thinking||i.phase==="ai"});return(i,r)=>(Me(),kn(da,{to:"body"},[U("div",{class:Je(["turn-atmosphere",{foe:t.value}]),"aria-hidden":"true"},[...r[0]||(r[0]=[U("span",{class:"vignette"},null,-1)])],2)]))}}),tw=Ft(ew,[["__scopeId","data-v-19d9171b"]]),nw={class:"v18-res-layer","aria-hidden":"true"},iw={key:0,class:"v18-wave-ring"},rw={key:1,class:"v18-wave-ring v18-wave-ring-2"},sw={class:"v18-wave-label"},ow=It({__name:"ResonanceFx",setup(n){const e=kt(),t=Xe(null),i=Xe([]);let r=null,s=!1,o=null,a=0,l=0,c="";function u(){const g=document.querySelector(".score-row.mine strong");if(g!==null){const p=g.getBoundingClientRect();return{x:p.right,y:p.top+p.height/2}}return{x:Math.min(220,window.innerWidth-40),y:118}}function f(g,p){var y,S,E;const d=(y=t.value)==null?void 0:y.getBoundingClientRect();return{x:g-((S=d==null?void 0:d.left)!=null?S:0),y:p-((E=d==null?void 0:d.top)!=null?E:0)}}function h(){if(s)return;const g=document.querySelector(".game-view");g!==null&&(g.classList.remove("v18-res-pulse"),g.offsetWidth,g.classList.add("v18-res-pulse"),window.setTimeout(()=>g.classList.remove("v18-res-pulse"),300))}function m(g){if(g<=0)return;const p=g/2,d=g>14?"big":g>4?"mid":"small",{x:y,y:S}=u(),E=f(y,S),P=d==="big"?"共鸣跃升":d==="mid"?`共鸣 +${Number.isInteger(p)?p:p.toFixed(1)}`:`共鸣 +${Number.isInteger(p)?p:p.toFixed(1)}`;if(!s){const C=d==="big"?"255, 214, 130":d==="mid"?"255, 226, 168":"205, 186, 255",D=d==="big"?34:d==="mid"?18:8;r==null||r.burst(E.x,E.y,C,D)}const R=++a;i.value.push({id:R,x:y,y:S,tier:d,label:P,delta2:g}),window.setTimeout(()=>{i.value=i.value.filter(C=>C.id!==R)},720),d==="big"&&h()}hn(()=>{const g=e.game;return g===null?{key:"",res:0}:{key:`${g.levelId}-${g.turn}`,res:g.player.resonance2}},g=>{if(g.key===""){c="",l=0;return}if(g.key!==c){c=g.key,l=g.res;return}const p=g.res-l;l=g.res,!(p<=0)&&m(p)},{immediate:!0});function _(g){s=g.matches,r==null||r.setReduceMotion(s)}return Cn(()=>{s=window.matchMedia("(prefers-reduced-motion: reduce)").matches,t.value!==null&&(r=jr(t.value),r.setReduceMotion(s)),o=window.matchMedia("(prefers-reduced-motion: reduce)"),o.addEventListener("change",_)}),Pn(()=>{o==null||o.removeEventListener("change",_),r==null||r.destroy()}),(g,p)=>(Me(),kn(da,{to:"body"},[U("div",nw,[U("canvas",{ref_key:"canvas",ref:t,class:"v18-res-canvas"},null,512),(Me(!0),Re(ft,null,sn(i.value,d=>(Me(),Re("div",{key:d.id,class:Je(["v18-wave",d.tier]),style:ti({left:`${d.x}px`,top:`${d.y}px`})},[d.tier!=="small"?(Me(),Re("span",iw)):Zt("",!0),d.tier==="big"?(Me(),Re("span",rw)):Zt("",!0),U("span",sw,De(d.label),1)],6))),128))])]))}}),aw=Ft(ow,[["__scopeId","data-v-2ffd08f4"]]),lw={key:0,class:"game-view"},cw={class:"board-stage"},uw=["aria-expanded"],fw={class:"hud"},dw={class:"top"},hw={class:"bottom"},pw={key:1,class:"empty"},mw=It({__name:"GameView",setup(n){const e=kt(),t=Xe(!1);return(i,r)=>bt(e).game!==null?(Me(),Re("div",lw,[U("div",cw,[Et(fb),Et(vT),Et(hT)]),Et(QT),Et(aw),Et(tw),Et(uT),U("button",{class:"side-toggle",type:"button","aria-expanded":t.value,onClick:r[0]||(r[0]=s=>t.value=!t.value)},De(t.value?"收起面板":"战况 / 任务"),9,uw),U("div",fw,[U("div",dw,[Et(Eb)]),U("div",{class:Je(["left",{open:t.value}])},[Et(kT)],2),U("div",{class:Je(["right",{open:t.value}])},[Et(LT)],2),U("div",hw,[Et(sT)])]),Et(YT)])):(Me(),Re("div",pw,"尚未开始对局"))}}),gw=Ft(mw,[["__scopeId","data-v-8cf3615b"]]),_w={class:"settings"},vw={class:"card panel"},xw={class:"row"},Mw={class:"choices"},Sw={class:"row"},yw={class:"row"},Ew=It({__name:"SettingsView",setup(n){const e=kt();return(t,i)=>(Me(),Re("div",_w,[U("div",vw,[i[7]||(i[7]=U("h2",null,"设置",-1)),U("div",xw,[i[4]||(i[4]=U("span",null,"画质档位",-1)),U("div",Mw,[U("button",{type:"button",class:Je({active:bt(e).settings.quality==="high"}),onClick:i[0]||(i[0]=r=>bt(e).setQuality("high"))},"高",2),U("button",{type:"button",class:Je({active:bt(e).settings.quality==="low"}),onClick:i[1]||(i[1]=r=>bt(e).setQuality("low"))},"低",2)])]),U("div",Sw,[i[5]||(i[5]=U("span",null,"音效提示（预留开关）",-1)),U("button",{class:"ghost-btn",type:"button",onClick:i[2]||(i[2]=r=>bt(e).toggleSound())},De(bt(e).settings.sound?"开启":"关闭"),1)]),U("div",yw,[i[6]||(i[6]=U("span",null,"存档与进度",-1)),U("button",{class:"ghost-btn danger",type:"button",onClick:i[3]||(i[3]=r=>bt(e).resetAll())},"重置全部进度")]),i[8]||(i[8]=U("p",{class:"note"},"存档使用 localStorage，密钥：star-pact.save.v1 / progress.v1 / settings.v1。低画质档会关闭高像素比与粒子爆发。",-1))])]))}}),bw=Ft(Ew,[["__scopeId","data-v-5c28c710"]]),Tw={class:"score-info"},ww={class:"card panel"},Aw=It({__name:"ScoreInfoView",setup(n){const e=[{item:"必做：着色器效果",done:"已实现",where:"src/render/shaders/*（6 个 GLSL ES 1.0 文件）",commit:"cae0284 feat(render)"},{item:"必做：完整可交互系统",done:"已实现",where:"src/core/* + src/ui/views/GameView.vue + src/state/store.ts",commit:"fa030e7 feat(core)"},{item:"加分：Git 多次提交",done:"已实现",where:"本地仓库历史（≥8 次规范提交）",commit:"git log --oneline"},{item:"可选：数据存储",done:"已实现",where:"src/state/persist.ts（localStorage 存档/读档/解锁）",commit:"阶段 7 提交"},{item:"终极：联机对战",done:"按最终要求不实现",where:"docs/GDD.md 备注",commit:"—"}];return(t,i)=>(Me(),Re("div",Tw,[U("div",ww,[i[1]||(i[1]=U("h2",null,"课程作业评分信息",-1)),U("table",null,[i[0]||(i[0]=U("thead",null,[U("tr",null,[U("th",null,"评分项"),U("th",null,"状态"),U("th",null,"实现位置"),U("th",null,"提交")])],-1)),U("tbody",null,[(Me(),Re(ft,null,sn(e,r=>U("tr",{key:r.item},[U("td",null,De(r.item),1),U("td",{class:Je(r.done==="已实现"?"ok":"muted")},De(r.done),3),U("td",null,[U("code",null,De(r.where),1)]),U("td",null,[U("code",null,De(r.commit),1)])])),64))])]),i[2]||(i[2]=zo('<h3 data-v-173c5fb7>作业提交表字段（截图留存）</h3><table data-v-173c5fb7><thead data-v-173c5fb7><tr data-v-173c5fb7><th data-v-173c5fb7>项目名称</th><th data-v-173c5fb7>是否使用Git</th><th data-v-173c5fb7>代码托管平台</th><th data-v-173c5fb7>Git仓库链接</th><th data-v-173c5fb7>是否制作着色器</th><th data-v-173c5fb7>着色器说明</th><th data-v-173c5fb7>是否上线</th><th data-v-173c5fb7>上线链接</th></tr></thead><tbody data-v-173c5fb7><tr data-v-173c5fb7><td data-v-173c5fb7>星轨契约 Star Pact</td><td data-v-173c5fb7>是</td><td data-v-173c5fb7>GitHub</td><td data-v-173c5fb7>待填写</td><td data-v-173c5fb7>是</td><td data-v-173c5fb7>FBM 星云 / Fresnel 全息 / 流光连线</td><td data-v-173c5fb7>待填写</td><td data-v-173c5fb7>待填写</td></tr></tbody></table><p class="note" data-v-173c5fb7>完整映射与截图见 docs/评分信息表.md。</p>',3))])]))}}),Rw=Ft(Aw,[["__scopeId","data-v-173c5fb7"]]),Cw={class:"app-root"},Pw=It({__name:"App",setup(n){const e=kt(),t=ke(()=>e.route);Cn(()=>{e.restoreSettings()});function i(){e.setRoute("menu")}return(r,s)=>(Me(),Re("div",Cw,[t.value==="menu"?(Me(),kn(av,{key:0})):t.value==="levels"?(Me(),kn(Dv,{key:1})):t.value==="game"?(Me(),kn(gw,{key:2})):t.value==="settings"?(Me(),kn(bw,{key:3})):t.value==="score"?(Me(),kn(Rw,{key:4})):Zt("",!0),t.value!=="menu"?(Me(),Re("button",{key:5,class:"back-fab",type:"button",onClick:i},"返回主菜单")):Zt("",!0)]))}}),Ep=a_(Pw);Ep.use(u_());Ep.mount("#app");
