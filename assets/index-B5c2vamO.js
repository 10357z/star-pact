var xm=Object.defineProperty;var ym=(n,e,t)=>e in n?xm(n,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):n[e]=t;var Ke=(n,e,t)=>ym(n,typeof e!="symbol"?e+"":e,t);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();/**
* @vue/shared v3.5.47
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/function Jc(n){const e=Object.create(null);for(const t of n.split(","))e[t]=1;return t=>t in e}const mt={},pr=[],ni=()=>{},Yd=()=>!1,Ca=n=>n.charCodeAt(0)===111&&n.charCodeAt(1)===110&&(n.charCodeAt(2)>122||n.charCodeAt(2)<97),Ra=n=>n.startsWith("onUpdate:"),Rt=Object.assign,Qc=(n,e)=>{const t=n.indexOf(e);t>-1&&n.splice(t,1)},Mm=Object.prototype.hasOwnProperty,rt=(n,e)=>Mm.call(n,e),ze=Array.isArray,zi=n=>cs(n)==="[object Map]",ca=n=>cs(n)==="[object Set]",Hu=n=>cs(n)==="[object Date]",qe=n=>typeof n=="function",Mt=n=>typeof n=="string",In=n=>typeof n=="symbol",ut=n=>n!==null&&typeof n=="object",Kd=n=>(ut(n)||qe(n))&&qe(n.then)&&qe(n.catch),jd=Object.prototype.toString,cs=n=>jd.call(n),Sm=n=>cs(n).slice(8,-1),Zd=n=>cs(n)==="[object Object]",Pa=n=>Mt(n)&&n!=="NaN"&&n[0]!=="-"&&""+parseInt(n,10)===n,Us=Jc(",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"),Em=1e4,La=n=>{let e=Object.create(null),t=0;return(i=>{const r=e[i];return r!==void 0?r:(++t>Em&&(e=Object.create(null),t=1),e[i]=n(i))})},bm=/-\w/g,$n=La(n=>n.replace(bm,e=>e.slice(1).toUpperCase())),Tm=/\B([A-Z])/g,Ar=La(n=>n.replace(Tm,"-$1").toLowerCase()),Jd=La(n=>n.charAt(0).toUpperCase()+n.slice(1)),tl=La(n=>n?`on${Jd(n)}`:""),ti=(n,e)=>!Object.is(n,e),nl=(n,...e)=>{for(let t=0;t<n.length;t++)n[t](...e)},Qd=(n,e,t,i=!1)=>{Object.defineProperty(n,e,{configurable:!0,enumerable:!1,writable:i,value:t})},wm=n=>{const e=parseFloat(n);return isNaN(e)?n:e},Am=n=>{const e=Mt(n)?Number(n):NaN;return isNaN(e)?n:e};let Vu;const Da=()=>Vu||(Vu=typeof globalThis!="undefined"?globalThis:typeof self!="undefined"?self:typeof window!="undefined"?window:typeof global!="undefined"?global:{});function Fn(n){if(ze(n)){const e={};for(let t=0;t<n.length;t++){const i=n[t],r=Mt(i)?Lm(i):Fn(i);if(r)for(const s in r)e[s]=r[s]}return e}else if(Mt(n)||ut(n))return n}const Cm=/;(?![^(]*\))/g,Rm=/:([^]+)/,Pm=/"(?:[^"\\]|\\[^])*"|'(?:[^'\\]|\\[^])*'|\\[^]|\/\*[^]*?\*\//g;function Lm(n){const e={};return n.replace(Pm,t=>t.startsWith("/*")?"":t).split(Cm).forEach(t=>{if(t){const i=t.split(Rm);i.length>1&&(e[i[0].trim()]=i[1].trim())}}),e}function Je(n){let e="";if(Mt(n))e=n;else if(ze(n))for(let t=0;t<n.length;t++){const i=Je(n[t]);i&&(e+=i+" ")}else if(ut(n))for(const t in n)n[t]&&(e+=t+" ");return e.trim()}const Dm="itemscope,allowfullscreen,disablepictureinpicture,disableremoteplayback,formnovalidate,ismap,nomodule,novalidate,playsinline,readonly",Um=Jc(Dm);function eh(n){return!!n||n===""}function Im(n,e,t){if(n.length!==e.length)return!1;let i=!0;for(let r=0;i&&r<n.length;r++)i=Ua(n[r],e[r],t);return i}function Gu(n,e,t){if(n.size!==e.size)return!1;const i=Array.from(e),r=new Uint8Array(i.length);for(const s of n){let o=-1;for(let a=0;a<i.length;a++)if(!r[a]&&Ua(s,i[a],t)){o=a;break}if(o<0)return!1;r[o]=1}return!0}function Fm(n,e,t){let i=zi(n),r=zi(e);if(i||r||(i=ca(n),r=ca(e),i||r))return i&&r?Gu(n,e,t):!1;const s=Object.keys(n).length,o=Object.keys(e).length;if(s!==o)return!1;for(const a in n){const l=rt(n,a),c=rt(e,a);if(l&&!c||!l&&c||!Ua(n[a],e[a],t))return!1}return $u(n)===$u(e)}function Wu(n,e,t,i){t||(t=[new Map,new Map]);const[r,s]=t;if(r.has(n)||s.has(e))return r.get(n)===e&&s.get(e)===n;r.set(n,e),s.set(e,n);const o=i(n,e,t);return r.delete(n),s.delete(e),o}function Ua(n,e,t){if(n===e)return!0;let i=Hu(n),r=Hu(e);return i||r?i&&r?n.getTime()===e.getTime():!1:(i=In(n),r=In(e),i||r?n===e:(i=ze(n),r=ze(e),i||r?i&&r?Wu(n,e,t,Im):!1:(i=ut(n),r=ut(e),i||r?!i||!r?!1:Wu(n,e,t,Fm):String(n)===String(e))))}function $u(n){return Object.getPrototypeOf(n)===null&&n[Symbol.toPrimitive]==null&&typeof n.toString!="function"&&typeof n.valueOf!="function"?cs(n):String(n)}const th=n=>!!(n&&n.__v_isRef===!0),Re=n=>Mt(n)?n:n==null?"":ze(n)||ut(n)&&(n.toString===jd||!qe(n.toString))?th(n)?Re(n.value):JSON.stringify(n,nh,2):String(n),nh=(n,e)=>th(e)?nh(n,e.value):zi(e)?{[`Map(${e.size})`]:[...e.entries()].reduce((t,[i,r],s)=>(t[il(i,s)+" =>"]=r,t),{})}:ca(e)?{[`Set(${e.size})`]:[...e.values()].map(t=>il(t))}:In(e)?il(e):ut(e)&&!ze(e)&&!Zd(e)?String(e):e,il=(n,e="")=>{var t;return In(n)?`Symbol(${(t=n.description)!=null?t:e})`:n};/**
* @vue/reactivity v3.5.47
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/let Ut;class eu{constructor(e=!1){this.detached=e,this._active=!0,this._on=0,this.effects=[],this.cleanups=[],this._isPaused=!1,this._warnOnRun=!0,this.__v_skip=!0,!e&&Ut&&(Ut.active?(this.parent=Ut,this.index=(Ut.scopes||(Ut.scopes=[])).push(this)-1):(this._active=!1,this._warnOnRun=!1))}get active(){return this._active}pause(){if(this._active){this._isPaused=!0;let e,t;if(this.scopes){const i=this.scopes.slice();for(e=0,t=i.length;e<t;e++)i[e].pause()}for(e=0,t=this.effects.length;e<t;e++)this.effects[e].pause()}}resume(){if(this._active&&this._isPaused){this._isPaused=!1;let e,t;if(this.scopes){const r=this.scopes.slice();for(e=0,t=r.length;e<t;e++)r[e].resume()}const i=this.effects.slice();for(e=0,t=i.length;e<t;e++)i[e].resume()}}run(e){if(this._active){const t=Ut;try{return Ut=this,e()}finally{Ut=t}}}on(){++this._on===1&&(this.prevScope=Ut,Ut=this)}off(){if(this._on>0&&--this._on===0){if(Ut===this)Ut=this.prevScope;else{let e=Ut;for(;e;){if(e.prevScope===this){e.prevScope=this.prevScope;break}e=e.prevScope}}this.prevScope=void 0}}stop(e){if(this._active){this._active=!1;let t,i;for(t=0,i=this.effects.length;t<i;t++)this.effects[t].stop();for(this.effects.length=0,t=0,i=this.cleanups.length;t<i;t++)this.cleanups[t]();if(this.cleanups.length=0,this.scopes){const r=this.scopes.slice();for(t=0,i=r.length;t<i;t++)r[t].stop(!0);this.scopes.length=0}if(!this.detached&&this.parent&&!e){const r=this.parent.scopes.pop();r&&r!==this&&(this.parent.scopes[this.index]=r,r.index=this.index)}this.parent=void 0}}}function ih(n){return new eu(n)}function tu(){return Ut}function rh(n,e=!1){Ut&&(Ut.active?Ut.cleanups.push(n):n())}let vt;const rl=new WeakSet;class sh{constructor(e){this.fn=e,this.deps=void 0,this.depsTail=void 0,this.flags=5,this.next=void 0,this.cleanup=void 0,this.scheduler=void 0,Ut&&(Ut.active?Ut.effects.push(this):this.flags&=-2)}pause(){this.flags|=64}resume(){this.flags&64&&(this.flags&=-65,rl.has(this)&&(rl.delete(this),this.trigger()))}notify(){this.flags&2&&!(this.flags&32)||this.flags&8||ah(this)}run(){if(!(this.flags&1))return this.fn();this.flags|=2,Xu(this),lh(this);const e=vt,t=Xn;vt=this,Xn=!0;try{return this.fn()}finally{ch(this),vt=e,Xn=t,this.flags&=-3}}stop(){if(this.flags&1){for(let e=this.deps;e;e=e.nextDep)ru(e);this.deps=this.depsTail=void 0,Xu(this),this.onStop&&this.onStop(),this.flags&=-2}}trigger(){this.flags&64?rl.add(this):this.scheduler?this.scheduler():this.runIfDirty()}runIfDirty(){Xl(this)&&this.run()}get dirty(){return Xl(this)}}let oh=0,Is,Fs;function ah(n,e=!1){if(n.flags|=8,e){n.next=Fs,Fs=n;return}n.next=Is,Is=n}function nu(){oh++}function iu(){if(--oh>0)return;if(Fs){let e=Fs;for(Fs=void 0;e;){const t=e.next;e.next=void 0,e.flags&=-9,e=t}}let n;for(;Is;){let e=Is;for(Is=void 0;e;){const t=e.next;if(e.next=void 0,e.flags&=-9,e.flags&1)try{e.trigger()}catch(i){n||(n=i)}e=t}}if(n)throw n}function lh(n){for(let e=n.deps;e;e=e.nextDep)e.version=-1,e.prevActiveLink=e.dep.activeLink,e.dep.activeLink=e}function ch(n){let e,t=n.depsTail,i=t;for(;i;){const r=i.prevDep;i.version===-1?(i===t&&(t=r),ru(i),Nm(i)):e=i,i.dep.activeLink=i.prevActiveLink,i.prevActiveLink=void 0,i=r}n.deps=e,n.depsTail=t}function Xl(n){for(let e=n.deps;e;e=e.nextDep)if(e.dep.version!==e.version||e.dep.computed&&(uh(e.dep.computed)||e.dep.version!==e.version))return!0;return!!n._dirty}function uh(n){if(n.flags&4&&!(n.flags&16)||(n.flags&=-17,n.globalVersion===Gs)||(n.globalVersion=Gs,!n.isSSR&&n.flags&128&&(!n.deps&&!n._dirty||!Xl(n))))return;n.flags|=2;const e=n.dep,t=vt,i=Xn;vt=n,Xn=!0;try{lh(n);const r=n.fn(n._value);(e.version===0||ti(r,n._value))&&(n.flags|=128,n._value=r,e.version++)}catch(r){throw e.version++,r}finally{vt=t,Xn=i,ch(n),n.flags&=-3}}function ru(n,e=!1){const{dep:t,prevSub:i,nextSub:r}=n;if(i&&(i.nextSub=r,n.prevSub=void 0),r&&(r.prevSub=i,n.nextSub=void 0),t.subs===n&&(t.subs=i,!i&&t.computed)){t.computed.flags&=-5;for(let s=t.computed.deps;s;s=s.nextDep)ru(s,!0)}!e&&!--t.sc&&t.map&&t.map.delete(t.key)}function Nm(n){const{prevDep:e,nextDep:t}=n;e&&(e.nextDep=t,n.prevDep=void 0),t&&(t.prevDep=e,n.nextDep=void 0)}let Xn=!0;const fh=[];function ii(){fh.push(Xn),Xn=!1}function ri(){const n=fh.pop();Xn=n===void 0?!0:n}function Xu(n){const{cleanup:e}=n;if(n.cleanup=void 0,e){const t=vt;vt=void 0;try{e()}finally{vt=t}}}let Gs=0;class Om{constructor(e,t){this.sub=e,this.dep=t,this.version=t.version,this.nextDep=this.prevDep=this.nextSub=this.prevSub=this.prevActiveLink=void 0}}class su{constructor(e){this.computed=e,this.version=0,this.activeLink=void 0,this.subs=void 0,this.map=void 0,this.key=void 0,this.sc=0,this.__v_skip=!0}track(e){if(!vt||!Xn||vt===this.computed)return;let t=this.activeLink;if(t===void 0||t.sub!==vt)t=this.activeLink=new Om(vt,this),vt.deps?(t.prevDep=vt.depsTail,vt.depsTail.nextDep=t,vt.depsTail=t):vt.deps=vt.depsTail=t,dh(t);else if(t.version===-1&&(t.version=this.version,t.nextDep)){const i=t.nextDep;i.prevDep=t.prevDep,t.prevDep&&(t.prevDep.nextDep=i),t.prevDep=vt.depsTail,t.nextDep=void 0,vt.depsTail.nextDep=t,vt.depsTail=t,vt.deps===t&&(vt.deps=i)}return t}trigger(e){this.version++,Gs++,this.notify(e)}notify(e){nu();try{for(let t=this.subs;t;t=t.prevSub)t.sub.notify()&&t.sub.dep.notify()}finally{iu()}}}function dh(n){if(n.dep.sc++,n.sub.flags&4){const e=n.dep.computed;if(e&&!n.dep.subs){e.flags|=20;for(let i=e.deps;i;i=i.nextDep)dh(i)}const t=n.dep.subs;t!==n&&(n.prevSub=t,t&&(t.nextSub=n)),n.dep.subs=n}}const ua=new WeakMap,_r=Symbol(""),ql=Symbol(""),es=Symbol("");function Wt(n,e,t){if(Xn&&vt){let i=ua.get(n);i||ua.set(n,i=new Map);let r=i.get(t);r||(i.set(t,r=new su),r.map=i,r.key=t),r.track()}}function _i(n,e,t,i,r,s){const o=ua.get(n);if(!o){Gs++;return}const a=l=>{l&&l.trigger()};if(nu(),e==="clear")o.forEach(a);else{const l=ze(n),c=l&&Pa(t);if(l&&t==="length"){const u=Number(i);o.forEach((f,d)=>{(d==="length"||d===es||!In(d)&&d>=u)&&a(f)})}else switch((t!==void 0||o.has(void 0))&&a(o.get(t)),c&&a(o.get(es)),e){case"add":l?c&&a(o.get("length")):(a(o.get(_r)),zi(n)&&a(o.get(ql)));break;case"delete":l||(a(o.get(_r)),zi(n)&&a(o.get(ql)));break;case"set":zi(n)&&a(o.get(_r));break}}iu()}function Bm(n,e){const t=ua.get(n);return t&&t.get(e)}function Pr(n){const e=tt(n);return e===n||(Wt(e,"iterate",es),dn(n))?e:Yn(n)?qn(n)?e.map(t=>Wi(En(t))):e.map(Wi):e.map(En)}function Ia(n){return Wt(n=tt(n),"iterate",es),n}const km=n=>Wi(En(n));function mi(n){return Yn(n)?qn(n)?km:Wi:En}const zm={__proto__:null,[Symbol.iterator](){return sl(this,Symbol.iterator,mi(this))},concat(...n){return Pr(this).concat(...n.map(e=>ze(e)?Pr(e):e))},entries(){const n=mi(this);return sl(this,"entries",e=>(e[1]=n(e[1]),e))},every(n,e){return oi(this,"every",n,e,void 0,arguments)},filter(n,e){return oi(this,"filter",n,e,t=>t.map(mi(this)),arguments)},find(n,e){return oi(this,"find",n,e,t=>mi(this)(t),arguments)},findIndex(n,e){return oi(this,"findIndex",n,e,void 0,arguments)},findLast(n,e){return oi(this,"findLast",n,e,t=>mi(this)(t),arguments)},findLastIndex(n,e){return oi(this,"findLastIndex",n,e,void 0,arguments)},forEach(n,e){return oi(this,"forEach",n,e,void 0,arguments)},includes(...n){return ol(this,"includes",n)},indexOf(...n){return ol(this,"indexOf",n)},join(n){return Pr(this).join(n)},lastIndexOf(...n){return ol(this,"lastIndexOf",n)},map(n,e){return oi(this,"map",n,e,void 0,arguments)},pop(){return gs(this,"pop")},push(...n){return gs(this,"push",n)},reduce(n,...e){return Yu(this,"reduce",n,e)},reduceRight(n,...e){return Yu(this,"reduceRight",n,e)},shift(){return gs(this,"shift")},some(n,e){return oi(this,"some",n,e,void 0,arguments)},splice(...n){return gs(this,"splice",n)},toReversed(){return Pr(this).toReversed()},toSorted(n){return Pr(this).toSorted(n)},toSpliced(...n){return Pr(this).toSpliced(...n)},unshift(...n){return gs(this,"unshift",n)},values(){return sl(this,"values",mi(this))}};function sl(n,e,t){const i=Ia(n),r=i[e],s=r.call(i);if(i!==n&&!dn(n)){if(s[Symbol.toStringTag]==="Array Iterator"){const o=Object.create(Object.getPrototypeOf(s));return o.next=()=>qu(s.next(),t),r!==hh[e]&&Object.defineProperties(o,{return:{get(){const a=s.return;return typeof a=="function"?a.bind(s):a}},throw:{get(){const a=s.throw;return typeof a=="function"?a.bind(s):a}}}),o}s._next=s.next,s.next=()=>qu(s._next(),t)}return s}function qu(n,e){return n.done||(n.value=e(n.value)),n}const hh=Array.prototype;function oi(n,e,t,i,r,s){const o=Ia(n),a=o!==n&&!dn(n),l=o[e];if(l!==hh[e]){const f=l.apply(n,s);return a?En(f):f}let c=t;if(o!==n)if(a){const f=mi(n);c=function(d,m){return t.call(this,f(d),m,n)}}else t.length>2&&(c=function(f,d){return t.call(this,f,d,n)});const u=l.call(o,c,i);return a&&r?r(u):u}function Yu(n,e,t,i){const r=Ia(n),s=r!==n&&!dn(n);let o=t,a=!1;if(r!==n)if(s){const c=mi(n);a=i.length===0,o=function(u,f,d){return a&&(a=!1,u=c(u)),t.call(this,u,c(f),d,n)}}else t.length>3&&(o=function(c,u,f){return t.call(this,c,u,f,n)});const l=r[e](o,...i);return a?mi(n)(l):l}function ol(n,e,t){const i=tt(n);Wt(i,"iterate",es);const r=i[e](...t);return(r===-1||r===!1)&&Na(t[0])?(t[0]=tt(t[0]),i[e](...t)):r}function gs(n,e,t=[]){ii(),nu();const i=tt(n)[e].apply(n,t);return iu(),ri(),i}const Hm=Jc("__proto__,__v_isRef,__isVue"),ph=new Set(Object.getOwnPropertyNames(Symbol).filter(n=>n!=="arguments"&&n!=="caller").map(n=>Symbol[n]).filter(In));function Vm(n){In(n)||(n=String(n));const e=tt(this);return Wt(e,"has",n),e.hasOwnProperty(n)}class mh{constructor(e=!1,t=!1){this._isReadonly=e,this._isShallow=t}get(e,t,i){if(t==="__v_skip")return e.__v_skip;const r=this._isReadonly,s=this._isShallow;if(t==="__v_isReactive")return!r;if(t==="__v_isReadonly")return r;if(t==="__v_isShallow")return s;if(t==="__v_raw")return i===(r?s?Jm:xh:s?vh:_h).get(e)||Object.getPrototypeOf(e)===Object.getPrototypeOf(i)?e:void 0;const o=ze(e);if(!r){let l;if(o&&(l=zm[t]))return l;if(t==="hasOwnProperty")return Vm}const a=Reflect.get(e,t,St(e)?e:i);if((In(t)?ph.has(t):Hm(t))||(r||Wt(e,"get",t),s))return a;if(St(a)){const l=o&&Pa(t)?a:a.value;return r&&ut(l)?Kl(l):l}return ut(a)?r?Kl(a):Fa(a):a}}class gh extends mh{constructor(e=!1){super(!1,e)}set(e,t,i,r){let s=e[t];const o=ze(e)&&Pa(t);if(!this._isShallow){const c=Yn(s);if(!dn(i)&&!Yn(i)&&(s=tt(s),i=tt(i)),!o&&St(s)&&!St(i))return c||(s.value=i),!0}const a=o?Number(t)<e.length:rt(e,t),l=Reflect.set(e,t,i,St(e)?e:r);return e===tt(r)&&l&&(a?ti(i,s)&&_i(e,"set",t,i):_i(e,"add",t,i)),l}deleteProperty(e,t){const i=rt(e,t);e[t];const r=Reflect.deleteProperty(e,t);return r&&i&&_i(e,"delete",t,void 0),r}has(e,t){const i=Reflect.has(e,t);return(!In(t)||!ph.has(t))&&Wt(e,"has",t),i}ownKeys(e){return Wt(e,"iterate",ze(e)?"length":_r),Reflect.ownKeys(e)}}class Gm extends mh{constructor(e=!1){super(!0,e)}set(e,t){return!0}deleteProperty(e,t){return!0}}const Wm=new gh,$m=new Gm,Xm=new gh(!0);const Yl=n=>n,yo=n=>Reflect.getPrototypeOf(n);function qm(n,e,t){return function(...i){const r=this.__v_raw,s=tt(r),o=zi(s),a=n==="entries"||n===Symbol.iterator&&o,l=n==="keys"&&o,c=r[n](...i),u=t?Yl:e?Wi:En;return!e&&Wt(s,"iterate",l?ql:_r),Rt(Object.create(c),{next(){const{value:f,done:d}=c.next();return d?{value:f,done:d}:{value:a?[u(f[0]),u(f[1])]:u(f),done:d}}})}}function Mo(n){return function(...e){return n==="delete"?!1:n==="clear"?void 0:this}}function Ym(n,e){const t={get(r){const s=this.__v_raw,o=tt(s),a=tt(r);n||(ti(r,a)&&Wt(o,"get",r),Wt(o,"get",a));const{has:l}=yo(o),c=e?Yl:n?Wi:En;if(l.call(o,r))return c(s.get(r));if(l.call(o,a))return c(s.get(a));s!==o&&s.get(r)},get size(){const r=this.__v_raw;return!n&&Wt(tt(r),"iterate",_r),r.size},has(r){const s=this.__v_raw,o=tt(s),a=tt(r);return n||(ti(r,a)&&Wt(o,"has",r),Wt(o,"has",a)),r===a?s.has(r):s.has(r)||s.has(a)},forEach(r,s){const o=this,a=o.__v_raw,l=tt(a),c=e?Yl:n?Wi:En;return!n&&Wt(l,"iterate",_r),a.forEach((u,f)=>r.call(s,c(u),c(f),o))}};return Rt(t,n?{add:Mo("add"),set:Mo("set"),delete:Mo("delete"),clear:Mo("clear")}:{add(r){const s=tt(this),o=yo(s),a=tt(r),l=!e&&!dn(r)&&!Yn(r)?a:r;return o.has.call(s,l)||ti(r,l)&&o.has.call(s,r)||ti(a,l)&&o.has.call(s,a)||(s.add(l),_i(s,"add",l,l)),this},set(r,s){!e&&!dn(s)&&!Yn(s)&&(s=tt(s));const o=tt(this),{has:a,get:l}=yo(o);let c=a.call(o,r);c||(r=tt(r),c=a.call(o,r));const u=l.call(o,r);return o.set(r,s),c?ti(s,u)&&_i(o,"set",r,s):_i(o,"add",r,s),this},delete(r){const s=tt(this),{has:o,get:a}=yo(s);let l=o.call(s,r);l||(r=tt(r),l=o.call(s,r)),a&&a.call(s,r);const c=s.delete(r);return l&&_i(s,"delete",r,void 0),c},clear(){const r=tt(this),s=r.size!==0,o=r.clear();return s&&_i(r,"clear",void 0,void 0),o}}),["keys","values","entries",Symbol.iterator].forEach(r=>{t[r]=qm(r,n,e)}),t}function ou(n,e){const t=Ym(n,e);return(i,r,s)=>r==="__v_isReactive"?!n:r==="__v_isReadonly"?n:r==="__v_isShallow"?e:r==="__v_raw"?i:Reflect.get(rt(t,r)&&r in i?t:i,r,s)}const Km={get:ou(!1,!1)},jm={get:ou(!1,!0)},Zm={get:ou(!0,!1)};const _h=new WeakMap,vh=new WeakMap,xh=new WeakMap,Jm=new WeakMap;function Qm(n){switch(n){case"Object":case"Array":return 1;case"Map":case"Set":case"WeakMap":case"WeakSet":return 2;default:return 0}}function Fa(n){return Yn(n)?n:au(n,!1,Wm,Km,_h)}function eg(n){return au(n,!1,Xm,jm,vh)}function Kl(n){return au(n,!0,$m,Zm,xh)}function au(n,e,t,i,r){if(!ut(n)||n.__v_raw&&!(e&&n.__v_isReactive)||n.__v_skip||!Object.isExtensible(n))return n;const s=r.get(n);if(s)return s;const o=Qm(Sm(n));if(o===0)return n;const a=new Proxy(n,o===2?i:t);return r.set(n,a),a}function qn(n){return Yn(n)?qn(n.__v_raw):!!(n&&n.__v_isReactive)}function Yn(n){return!!(n&&n.__v_isReadonly)}function dn(n){return!!(n&&n.__v_isShallow)}function Na(n){return n?!!n.__v_raw:!1}function tt(n){const e=n&&n.__v_raw;return e?tt(e):n}function lu(n){return!rt(n,"__v_skip")&&Object.isExtensible(n)&&Qd(n,"__v_skip",!0),n}const En=n=>ut(n)?Fa(n):n,Wi=n=>ut(n)?Kl(n):n;function St(n){return n?n.__v_isRef===!0:!1}function Oe(n){return tg(n,!1)}function tg(n,e){return St(n)?n:new ng(n,e)}class ng{constructor(e,t){this.dep=new su,this.__v_isRef=!0,this.__v_isShallow=!1,this._rawValue=t?e:tt(e),this._value=t?e:En(e),this.__v_isShallow=t}get value(){return this.dep.track(),this._value}set value(e){const t=this._rawValue,i=this.__v_isShallow||dn(e)||Yn(e);e=i?e:tt(e),ti(e,t)&&(this._rawValue=e,this._value=i?e:En(e),this.dep.trigger())}}function xt(n){return St(n)?n.value:n}const ig={get:(n,e,t)=>e==="__v_raw"?n:xt(Reflect.get(n,e,t)),set:(n,e,t,i)=>{const r=n[e];return St(r)&&!St(t)?(r.value=t,!0):Reflect.set(n,e,t,i)}};function yh(n){return qn(n)?n:new Proxy(n,ig)}function rg(n){const e=ze(n)?new Array(n.length):{};for(const t in n)e[t]=og(n,t);return e}class sg{constructor(e,t,i){this._object=e,this._defaultValue=i,this.__v_isRef=!0,this._value=void 0,this._key=In(t)?t:String(t),this._raw=tt(e);let r=!0,s=e;if(!ze(e)||In(this._key)||!Pa(this._key))do r=!Na(s)||dn(s);while(r&&(s=s.__v_raw));this._shallow=r}get value(){let e=this._object[this._key];return this._shallow&&(e=xt(e)),this._value=e===void 0?this._defaultValue:e}set value(e){if(this._shallow&&St(this._raw[this._key])){const t=this._object[this._key];if(St(t)){t.value=e;return}}this._object[this._key]=e}get dep(){return Bm(this._raw,this._key)}}function og(n,e,t){return new sg(n,e,t)}class ag{constructor(e,t,i){this.fn=e,this.setter=t,this._value=void 0,this.dep=new su(this),this.__v_isRef=!0,this.deps=void 0,this.depsTail=void 0,this.flags=16,this.globalVersion=Gs-1,this.next=void 0,this.effect=this,this.__v_isReadonly=!t,this.isSSR=i}notify(){if(this.flags|=16,!(this.flags&8)&&vt!==this)return ah(this,!0),!0}get value(){const e=this.dep.track();return uh(this),e&&(e.version=this.dep.version),this._value}set value(e){this.setter&&this.setter(e)}}function lg(n,e,t=!1){let i,r;return qe(n)?i=n:(i=n.get,r=n.set),new ag(i,r,t)}const So={},fa=new WeakMap;let or;function cg(n,e=!1,t=or){if(t){let i=fa.get(t);i||fa.set(t,i=[]),i.push(n)}}function ug(n,e,t=mt){const{immediate:i,deep:r,once:s,scheduler:o,augmentJob:a,call:l,onStop:c}=t,u=L=>r?L:dn(L)||r===!1||r===0?Zn(L,1):Zn(L);let f,d,m,g,_=!1,p=!1;if(St(n)?(d=()=>n.value,_=dn(n)):qn(n)?(d=()=>u(n),_=!0):ze(n)?(p=!0,_=n.some(L=>qn(L)||dn(L)),d=()=>n.map(L=>{if(St(L))return L.value;if(qn(L))return u(L);if(qe(L))return l?l(L,2):L()})):qe(n)?e?d=l?()=>l(n,2):n:d=()=>{if(m){ii();try{m()}finally{ri()}}const L=or;or=f;try{return l?l(n,3,[g]):n(g)}finally{or=L}}:d=ni,e&&r){const L=d,R=r===!0?1/0:r;d=()=>Zn(L(),p?R+1:R)}const h=tu(),y=()=>{f.stop(),h&&h.active&&Qc(h.effects,f)};let M=!1;if(s&&e){const L=e;e=(...R)=>{M=!0;try{return L(...R)}finally{y()}}}let S=p?new Array(n.length).fill(So):So;const D=L=>{if(!(M||!(f.flags&1)||!f.dirty&&!L))if(e){const R=f.run();if(L||r||_||(p?R.some((P,E)=>ti(P,S[E])):ti(R,S))){const P=or;ii();try{m&&m(),or=f;const E=[R,S===So?void 0:p&&S[0]===So?[]:S,g];S=R,l?l(e,3,E):e(...E)}finally{or=P,ri()}}}else f.run()};return a&&a(D),f=new sh(d),f.scheduler=o?()=>o(D,!1):D,g=L=>cg(L,!1,f),m=f.onStop=()=>{const L=fa.get(f);if(L){if(l)l(L,4);else for(const R of L)R();fa.delete(f)}},c&&(f.onStop=()=>{m(),c()}),e?i?D(!0):S=f.run():o?o(D.bind(null,!0),!0):f.run(),y.pause=f.pause.bind(f),y.resume=f.resume.bind(f),y.stop=y,y}function Zn(n,e=1/0,t){if(e<=0||!ut(n)||n.__v_skip||(t=t||new Map,(t.get(n)||0)>=e))return n;if(t.set(n,e),e--,St(n))Zn(n.value,e,t);else if(ze(n))if(qn(n)&&!Yn(n)&&!dn(n)){const i=tt(n);Wt(i,"iterate",es);for(let r=0;r<i.length;r++){const s=i[r];Zn(St(s)?s:En(s),e,t)}}else for(let i=0;i<n.length;i++)Zn(n[i],e,t);else if(ca(n)||zi(n))n.forEach(i=>{Zn(i,e,t)});else if(Zd(n)){for(const r in n)Zn(n[r],e,t);const i=tt(n);for(const r of Object.getOwnPropertySymbols(i))Object.prototype.propertyIsEnumerable.call(i,r)&&Zn(n[r],e,t)}return n}/**
* @vue/runtime-core v3.5.47
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/function so(n,e,t,i){try{return i?n(...i):n()}catch(r){Oa(r,e,t)}}function Nn(n,e,t,i){if(qe(n)){const r=so(n,e,t,i);return r&&Kd(r)&&r.catch(s=>{Oa(s,e,t,void 0,!0)}),r}if(ze(n)){const r=[];for(let s=0;s<n.length;s++)r.push(Nn(n[s],e,t,i));return r}}function Oa(n,e,t,i=!0,r=!1){const s=e?e.vnode:null,{errorHandler:o,throwUnhandledErrorInProduction:a}=e&&e.appContext.config||mt;if(e){let l=e.parent;const c=e.proxy,u=`https://vuejs.org/error-reference/#runtime-${t}`;for(;l;){const f=l.ec;if(f&&!l.isUnmounted&&(!r||l.scope.active)){for(let d=0;d<f.length;d++)if(f[d](n,c,u)===!1)return}l=l.parent}if(o){ii(),so(o,null,10,[n,c,u]),ri();return}}fg(n,t,s,i,a)}function fg(n,e,t,i=!0,r=!1){if(r)throw n;console.error(n)}const nn=[];let Wn=-1;const Jn=[];let Ni=null,qr=0;const Mh=Promise.resolve();let da=null;function Mr(n){const e=da||Mh;return n?e.then(this?n.bind(this):n):e}function dg(n){let e=Wn+1,t=nn.length;for(;e<t;){const i=e+t>>>1,r=nn[i],s=Ws(r);s<n||s===n&&r.flags&2?e=i+1:t=i}return e}function Ba(n){if(!(n.flags&1)){const e=Ws(n),t=nn[nn.length-1];!t||!(n.flags&2)&&e>=Ws(t)?nn.push(n):nn.splice(dg(e),0,n),n.flags|=1,Sh()}}function Sh(){da||(da=Mh.then(Th))}function hg(n){if(!ze(n))Ni&&n.id===-1?Ni.splice(qr+1,0,n):n.flags&1||(Jn.push(n),n.flags|=1);else for(let e=0;e<n.length;e++)Jn.push(n[e]);Sh()}function Eh(n,e,t,i=Wn+1){for(;i<nn.length;i++){const r=nn[i];if(r&&r.flags&2){if(n&&r.id!==n.uid||e!==void 0&&!(r.id>=e))continue;nn.splice(i,1),i=n?i-1:Wn,r.flags&4&&(r.flags&=-2),r(),r.flags&4||(r.flags&=-2)}}}function bh(n,e,t=0){if(Jn.length){let i=Jn,r=0;if(e){i=[];for(let o=0;o<Jn.length;o++){const a=Jn[o];(a.i!==void 0?!a.i||a.i.uid<t:e.has(a))?Jn[r++]=a:i.push(a)}}const s=[...new Set(i)].sort((o,a)=>Ws(o)-Ws(a));if(Jn.length=r,Ni){for(let o=0;o<s.length;o++)Ni.push(s[o]);return}for(Ni=s,qr=0;qr<Ni.length;qr++){const o=Ni[qr];o.flags&4&&(o.flags&=-2),o.flags&8||o(),o.flags&=-2}Ni=null,qr=0}}let al=!1;function pg(n,e){if(al){n();return}const t=e===void 0?void 0:new Set(Jn);n(),al=!0;try{Eh(void 0,e),bh(void 0,t,e)}finally{al=!1}}const Ws=n=>n.id==null?n.flags&2?-1:1/0:n.id;function Th(n){try{for(Wn=0;Wn<nn.length;Wn++){const e=nn[Wn];e&&!(e.flags&8)&&(e.flags&4&&(e.flags&=-2),so(e,e.i,e.i?15:14),e.flags&4||(e.flags&=-2))}}finally{for(;Wn<nn.length;Wn++){const e=nn[Wn];e&&(e.flags&=-2)}Wn=-1,nn.length=0,bh(),da=null,(nn.length||Jn.length)&&Th()}}let Un=null,wh=null;function ha(n){const e=Un;return Un=n,wh=n&&n.type.__scopeId||null,e}function cu(n,e=Un,t){if(!e||n._n)return n;const i=(...r)=>{i._d&&_a(-1);const s=ha(e),o=yr.length;let a;try{a=n(...r)}finally{for(let l=yr.length;l>o;l--)Jh();ha(s),i._d&&_a(1)}return a};return i._n=!0,i._c=!0,i._d=!0,i}function mg(n,e){if(Un===null)return n;const t=Wa(Un),i=n.dirs||(n.dirs=[]);for(let r=0;r<e.length;r++){let[s,o,a,l=mt]=e[r];s&&(qe(s)&&(s={mounted:s,updated:s}),s.deep&&Zn(o),i.push({dir:s,instance:t,value:o,oldValue:void 0,arg:a,modifiers:l}))}return n}function ji(n,e,t,i){let r=n;if(i==="beforeMount")n._mount=n;else if(i==="beforeUpdate"){const a=e&&e._mount;a&&(a._latest=n,n._mount=a)}else if(i==="mounted"){const a=n._latest;n._mount=n._latest=void 0,a&&(r=a,a._mount=void 0)}const s=r.dirs,o=e&&e.dirs;for(let a=0;a<s.length;a++){let l=s[a];o?l.oldValue=o[a].value:i==="mounted"&&l.oldValue!==void 0&&(l=Rt({},l,{oldValue:void 0}));let c=l.dir[i];c&&(ii(),Nn(c,t,8,[n.el,l,r,e]),ri())}}function gg(n,e){if(rn){let t=rn.provides;const i=rn.parent&&rn.parent.provides;i===t&&(t=rn.provides=Object.create(i)),t[n]=e}}function Ns(n,e,t=!1){const i=hu();if(i||xr){let r=xr?xr._context.provides:i?i.parent==null||i.ce?i.vnode.appContext&&i.vnode.appContext.provides:i.parent.provides:void 0;if(r&&n in r)return r[n];if(arguments.length>1)return t&&qe(e)?e.call(i&&i.proxy):e}}function _g(){return!!(hu()||xr)}const vg=Symbol.for("v-scx"),xg=()=>Ns(vg);function Ot(n,e,t){return Ah(n,e,t)}function Ah(n,e,t=mt){const{immediate:i,deep:r,flush:s,once:o}=t,a=Rt({},t),l=e&&i||!e&&s!=="post";let c;if(js){if(s==="sync"){const g=xg();c=g.__watcherHandles||(g.__watcherHandles=[])}else if(!l){const g=()=>{};return g.stop=ni,g.resume=ni,g.pause=ni,g}}let u=rn,f;if(u&&tu()!==u.scope)if(u.scope.active){const g=u.scope.run(()=>new eu);g.run(()=>rh(()=>Promise.resolve().then(()=>{u=null,f&&(f.i=null)}))),a.onStop=()=>g.stop()}else u=null;a.call=(g,_,p)=>Nn(g,u,_,p);let d=!1;s==="post"?a.scheduler=g=>{g.i=u,jt(g,u&&u.suspense)}:s!=="sync"&&(d=!0,a.scheduler=(g,_)=>{_?g():Ba(g)}),a.augmentJob=g=>{f=g,e&&(g.flags|=4),d&&(g.flags|=2,u&&(g.id=u.uid,g.i=u))};const m=ug(n,e,a);return js&&(c?c.push(m):l&&m()),m}function yg(n,e,t){const i=this.proxy,r=Mt(n)?n.includes(".")?Ch(i,n):()=>i[n]:n.bind(i,i);let s;qe(e)?s=e:(s=e.handler,t=e);const o=oo(this),a=Ah(r,s.bind(i),t);return o(),a}function Ch(n,e){const t=e.split(".");return()=>{let i=n;for(let r=0;r<t.length&&i;r++)i=i[t[r]];return i}}const Ii=new WeakMap,Rh=Symbol("_vte"),ka=n=>n.__isTeleport,ur=n=>n&&(n.disabled||n.disabled===""),Mg=n=>n&&(n.defer||n.defer===""),Ku=n=>typeof SVGElement!="undefined"&&n instanceof SVGElement,ju=n=>typeof MathMLElement=="function"&&n instanceof MathMLElement,jl=(n,e)=>{const t=n&&n.to;return Mt(t)?e?e(t):null:t},Sg={name:"Teleport",__isTeleport:!0,process(n,e,t,i,r,s,o,a,l,c){const{mc:u,pc:f,pbc:d,o:{insert:m,querySelector:g,createText:_,createComment:p,parentNode:h}}=c,y=ur(e.props);let{dynamicChildren:M}=e;const S=(R,P,E)=>{R.shapeFlag&16&&u(R.children,P,E,r,s,o,a,l)},D=(R=e)=>{const P=ur(R.props),E=R.target=jl(R.props,g),v=Zl(E,R,_,m);E&&(o!=="svg"&&Ku(E)?o="svg":o!=="mathml"&&ju(E)&&(o="mathml"),r&&r.isCE&&(r.ce._teleportTargets||(r.ce._teleportTargets=new Set)).add(E),P||(S(R,E,v),Cs(R,!1)))},L=R=>{const P=()=>{if(Ii.get(R)===P){if(Ii.delete(R),ur(R.props)){const E=h(R.el)||t;S(R,E,R.anchor),Cs(R,!0)}D(R)}};Ii.set(R,P),jt(P,s)};if(n==null){const R=e.el=_(""),P=e.anchor=_("");if(m(R,t,i),m(P,t,i),Mg(e.props)||s&&s.pendingBranch){L(e);return}y&&(S(e,t,P),Cs(e,!0)),D()}else{e.el=n.el;const R=e.anchor=n.anchor,P=Ii.get(n);if(P){P.flags|=8,Ii.delete(n),L(e);return}e.targetStart=n.targetStart;const E=e.target=n.target,v=e.targetAnchor=n.targetAnchor,U=ur(n.props),T=U?t:E,F=U?R:v;if(o==="svg"||Ku(E)?o="svg":(o==="mathml"||ju(E))&&(o="mathml"),M?(d(n.dynamicChildren,M,T,r,s,o,a),du(n,e,!0)):l||f(n,e,T,F,r,s,o,a,!1),y)U?e.props&&n.props&&e.props.to!==n.props.to&&(e.props.to=n.props.to):Eo(e,t,R,c,1);else if((e.props&&e.props.to)!==(n.props&&n.props.to)){const O=jl(e.props,g);O&&(e.target=O,Eo(e,O,null,c,0))}else U&&Eo(e,E,v,c,1);Cs(e,y)}},remove(n,e,t,{um:i,o:{remove:r}},s){const{shapeFlag:o,children:a,anchor:l,targetStart:c,targetAnchor:u,target:f,props:d}=n,m=ur(d),g=s||!m,_=Ii.get(n);if(_&&(_.flags|=8,Ii.delete(n)),f&&(r(c),r(u)),s&&r(l),!_&&(m||f)&&o&16)for(let p=0;p<a.length;p++){const h=a[p];i(h,e,t,g,!!h.dynamicChildren)}},move:Eo,hydrate:Eg};function Eo(n,e,t,{o:{insert:i},m:r},s=2){s===0&&(n.targetStart&&i(n.targetStart,e,t),i(n.targetAnchor,e,t),t=n.targetAnchor);const{el:o,anchor:a,shapeFlag:l,children:c,props:u}=n,f=s===2;if(f&&i(o,e,t),!Ii.has(n)&&(!f||ur(u))&&l&16)for(let d=0;d<c.length;d++)r(c[d],e,t,2);f&&i(a,e,t)}function Eg(n,e,t,i,r,s,{o:{nextSibling:o,parentNode:a,querySelector:l,insert:c,createText:u}},f){function d(p,h){let y=h;for(;y;){if(y&&y.nodeType===8){if(y.data==="teleport start anchor")e.targetStart=y;else if(y.data==="teleport anchor"){e.targetAnchor=y,p._lpa=e.targetAnchor&&o(e.targetAnchor);break}}y=o(y)}}function m(p,h){h.anchor=f(o(p),h,a(p),t,i,r,s)}const g=e.target=jl(e.props,l),_=ur(e.props);if(g){const p=g._lpa||g.firstChild;if(e.shapeFlag&16)if(_)d(g,p),m(n,e),e.targetAnchor||Zl(g,e,u,c,a(n)===g?n:null);else{e.anchor=o(n),d(g,p);const h=!!e.targetAnchor;h||Zl(g,e,u,c),f(h?p&&o(p):null,e,g,t,i,r,s,e.targetAnchor)}Cs(e,_)}else _&&e.shapeFlag&16&&(m(n,e),e.targetStart=n,e.targetAnchor=o(n));return e.anchor&&o(e.anchor)}const za=Sg;function Cs(n,e){const t=n.ctx;t&&t.ut&&(e?t.ut(n.el,n.anchor):t.ut(n.targetStart,n.targetAnchor))}function Zl(n,e,t,i,r=null){const s=e.targetStart=t(""),o=e.targetAnchor=t("");return s[Rh]=o,n&&(i(s,n,r),i(o,n,r)),o}const vn=Symbol("_leaveCb"),_s=Symbol("_enterCb");function bg(){const n={isMounted:!1,isLeaving:!1,isUnmounting:!1,leavingVNodes:new Map};return on(()=>{n.isMounted=!0}),an(()=>{n.isUnmounting=!0}),n}const An=[Function,Array],Ph={mode:String,appear:Boolean,persisted:Boolean,onBeforeEnter:An,onEnter:An,onAfterEnter:An,onEnterCancelled:An,onBeforeLeave:An,onLeave:An,onAfterLeave:An,onLeaveCancelled:An,onBeforeAppear:An,onAppear:An,onAfterAppear:An,onAppearCancelled:An},Tg={name:"BaseTransition",props:Ph,setup(n,{slots:e}){const t=hu(),i=bg();return()=>{const r=e.default&&Uh(e.default(),!0),s=r&&r.length?Lh(r):t.subTree?Ft():void 0;if(!s)return;const o=tt(n),{mode:a}=o;if(i.isLeaving)return ll(s);const l=pa(s);if(!l)return ll(s);const c=Jl(l,o,i,t);l.type!==Zt&&vr(l,c);let u=t.subTree&&pa(t.subTree);if(u&&u.type!==Zt&&!fr(u,l)&&$s(t.subTree)){let f=Jl(u,o,i,t);if(vr(u,f),a==="out-in"&&l.type!==Zt)return i.isLeaving=!0,f.afterLeave=()=>{if(i.isLeaving=!1,!(t.job.flags&8))if(t.effect.flags&2){const d=()=>{t.job.flags&8||t.update()};d.i=t,Ba(d)}else t.update();delete f.afterLeave,u=void 0},ll(s);a==="in-out"&&l.type!==Zt?f.delayLeave=(d,m,g)=>{const _=Dh(i,u);_[String(u.key)]=u,d[vn]=()=>{m(),d[vn]=void 0,delete c.delayedLeave,delete f.delayLeave,u=void 0},c.delayedLeave=()=>{g(),delete c.delayedLeave,delete f.delayLeave,u=void 0}}:u=void 0}else u&&(u=void 0);return s}}};function Lh(n){let e=n[0];if(n.length>1){for(const t of n)if(t.type!==Zt){e=t;break}}return e}const wg=Tg;function Dh(n,e){const{leavingVNodes:t}=n;let i=t.get(e.type);return i||(i=Object.create(null),t.set(e.type,i)),i}function Jl(n,e,t,i){const{appear:r,mode:s,persisted:o=!1,onBeforeEnter:a,onEnter:l,onAfterEnter:c,onEnterCancelled:u,onBeforeLeave:f,onLeave:d,onAfterLeave:m,onLeaveCancelled:g,onBeforeAppear:_,onAppear:p,onAfterAppear:h,onAppearCancelled:y}=e,M=String(n.key),S=Dh(t,n),D=(P,E)=>{P&&Nn(P,i,9,E)},L=(P,E)=>{const v=E[1];D(P,E),ze(P)?P.every(U=>U.length<=1)&&v():P.length<=1&&v()},R={mode:s,persisted:o,beforeEnter(P){let E=a;if(!t.isMounted)if(r)E=_||a;else return;P[vn]&&P[vn](!0);const v=S[M];if(v&&fr(n,v)){let U=v.el[vn];if(!U){const T=$s(v);U=T&&T.el[vn]}U&&U()}D(E,[P])},enter(P){if(P[vn]){R.delayedLeave&&R.delayedLeave();return}let E=l,v=c,U=u;if(!t.isMounted)if(r)E=p||l,v=h||c,U=y||u;else return;let T=!1;P[_s]=O=>{T||(T=!0,O?D(U,[P]):D(v,[P]),R.delayedLeave&&R.delayedLeave(),P[_s]=void 0)};const F=P[_s].bind(null,!1);E?L(E,[P,F]):F()},leave(P,E){const v=String(n.key);if(P[_s]&&P[_s](!0),t.isUnmounting)return E();D(f,[P]);let U=!1;P[vn]=F=>{U||(U=!0,E(),F?D(g,[P]):D(m,[P]),P[vn]=void 0,S[v]===n&&delete S[v])};const T=P[vn].bind(null,!1);S[v]=n,d?L(d,[P,T]):T()},clone(P){const E=Jl(P,e,t,i);return E.afterLeave=()=>{R.afterLeave&&R.afterLeave()},E.delayLeave=(v,U,T)=>{R.delayLeave?R.delayLeave(v,U,T):T()},E.delayedLeave=()=>{R.delayedLeave&&R.delayedLeave()},E}};return R}function ll(n){if(Ha(n))return n=$i(n),n.children=null,n}function pa(n){if(!Ha(n))return ka(n.type)&&n.children?Lh(n.children):n;if(n.component)return n.component.subTree;const{shapeFlag:e,children:t}=n;if(t){if(e&16)return t[0];if(e&32&&qe(t.default))return t.default()}}function vr(n,e){if(n.shapeFlag&6&&n.component){n.transition=e;const t=n.component.subTree;vr(ka(t.type)&&pa(t)||t,e)}else if(n.shapeFlag&128){const t=n.suspense;if(t){const i=t.isHydrating?t.pendingBranch:t.activeBranch;i&&vr(i,e.clone(i))}else n.ssContent.transition=e.clone(n.ssContent),n.ssFallback.transition=e.clone(n.ssFallback)}else if(n.transition=e,n.type===dt&&ze(n.children)){const t=zh(n.children,!1);t&&vr(t,e)}}function Uh(n,e=!1,t){let i=[],r=0;for(let s=0;s<n.length;s++){let o=n[s];const a=t==null?o.key:String(t)+String(o.key!=null?o.key:s);o.type===dt?(o.patchFlag&128&&r++,i=i.concat(Uh(o.children,e,a))):(e||o.type!==Zt)&&i.push(a!=null?$i(o,{key:a}):o)}if(r>1)for(let s=0;s<i.length;s++)i[s].patchFlag=-2;return i}function $s(n){if(n.component)return $s(n.component.subTree);if(n.type===dt){const e=ze(n.children)&&zh(n.children,!1);return e?$s(e):void 0}if(n.type!==Zt)return n}function wt(n,e){return qe(n)?Rt({name:n.name},e,{setup:n}):n}function Ih(n){n.ids=[n.ids[0]+n.ids[2]+++"-",0,0]}function Zu(n,e){let t;return!!((t=Object.getOwnPropertyDescriptor(n,e))&&!t.configurable)}const ma=new WeakMap;function Os(n,e,t,i,r=!1){if(ze(n)){n.forEach((_,p)=>Os(_,e&&(ze(e)?e[p]:e),t,i,r));return}if(Bs(i)&&!r){i.shapeFlag&512&&i.type.__asyncResolved&&i.component.subTree.component&&Os(n,e,t,i.component.subTree);return}const s=i.shapeFlag&4?Wa(i.component):i.el,o=r?null:s,{i:a,r:l}=n,c=e&&e.r,u=a.refs===mt?a.refs={}:a.refs,f=a.setupState,d=tt(f),m=f===mt?Yd:_=>Zu(u,_)?!1:rt(d,_),g=(_,p)=>!(p&&Zu(u,p));if(c!=null&&c!==l){if(Ju(e),Mt(c))u[c]=null,m(c)&&(f[c]=null);else if(St(c)){const _=e;g(c,_.k)&&(c.value=null),_.k&&(u[_.k]=null)}}if(qe(l))so(l,a,12,[o,u]);else{const _=Mt(l),p=St(l);if(_||p){const h=()=>{if(n.f){const y=_?m(l)?f[l]:u[l]:g()||!n.k?l.value:u[n.k];if(r)ze(y)&&Qc(y,s);else if(ze(y))y.includes(s)||y.push(s);else if(_)u[l]=[s],m(l)&&(f[l]=u[l]);else{const M=[s];g(l,n.k)&&(l.value=M),n.k&&(u[n.k]=M)}}else _?(u[l]=o,m(l)&&(f[l]=o)):p&&(g(l,n.k)&&(l.value=o),n.k&&(u[n.k]=o))};if(o){const y=()=>{h(),ma.delete(n)};y.id=-1,ma.set(n,y),jt(y,t)}else Ju(n),h()}}}function Ju(n){const e=ma.get(n);e&&(e.flags|=8,ma.delete(n))}Da().requestIdleCallback;Da().cancelIdleCallback;const Bs=n=>!!n.type.__asyncLoader,Ha=n=>n.type.__isKeepAlive;function Ag(n,e){Fh(n,"a",e)}function Cg(n,e){Fh(n,"da",e)}function Fh(n,e,t=rn){const i=n.__wdc||(n.__wdc=()=>{let r=t;for(;r;){if(r.isDeactivated)return;r=r.parent}return n()});if(Xs(e,i,t),t){let r=t.parent;for(;r&&r.parent;)Ha(r.parent.vnode)&&Rg(i,e,t,r),r=r.parent}}function Rg(n,e,t,i){const r=Xs(e,n,i,!0),s=Xs("um",()=>Qc(i[e],r),t);s.flags=16}function Xs(n,e,t=rn,i=!1){if(t){const r=t[n]||(t[n]=[]),s=e.__weh||(e.__weh=(...o)=>{ii();const a=oo(t),l=Nn(e,t,n,o);return a(),ri(),l});return i?r.unshift(s):r.push(s),s}}const Ti=n=>(e,t=rn)=>{(!js||n==="sp")&&Xs(n,(...i)=>e(...i),t)},Pg=Ti("bm"),on=Ti("m"),Lg=Ti("bu"),Dg=Ti("u"),an=Ti("bum"),Ug=Ti("um"),Ig=Ti("sp"),Fg=Ti("rtg"),Ng=Ti("rtc");function Og(n,e=rn){Xs("ec",n,e)}const Bg=Symbol.for("v-ndc");function hn(n,e,t,i){let r;const s=t,o=ze(n);if(o||Mt(n)){const a=o&&qn(n);let l=!1,c=!1;a&&(l=!dn(n),c=Yn(n),n=Ia(n)),r=new Array(n.length);for(let u=0,f=n.length;u<f;u++)r[u]=e(l?c?Wi(En(n[u])):En(n[u]):n[u],u,void 0,s)}else if(typeof n=="number")if(!Number.isInteger(n)||n<0)r=[];else{r=new Array(n);for(let a=0;a<n;a++)r[a]=e(a+1,a,void 0,s)}else if(ut(n))if(n[Symbol.iterator])r=Array.from(n,(a,l)=>e(a,l,void 0,s));else{const a=Object.keys(n);r=new Array(a.length);for(let l=0,c=a.length;l<c;l++){const u=a[l];r[l]=e(n[u],u,l,s)}}else r=[];return r}const Ql=n=>n?np(n)?Wa(n):Ql(n.parent):null,ks=Rt(Object.create(null),{$:n=>n,$el:n=>n.vnode.el,$data:n=>n.data,$props:n=>n.props,$attrs:n=>n.attrs,$slots:n=>n.slots,$refs:n=>n.refs,$parent:n=>Ql(n.parent),$root:n=>Ql(n.root),$host:n=>n.ce,$emit:n=>n.emit,$options:n=>Oh(n),$forceUpdate:n=>n.f||(n.f=()=>{Ba(n.update)}),$nextTick:n=>n.n||(n.n=Mr.bind(n.proxy)),$watch:n=>yg.bind(n)}),cl=(n,e)=>n!==mt&&!n.__isScriptSetup&&rt(n,e),kg={get({_:n},e){if(e==="__v_skip")return!0;const{ctx:t,setupState:i,data:r,props:s,accessCache:o,type:a,appContext:l}=n;if(e[0]!=="$"){const d=o[e];if(d!==void 0)switch(d){case 1:return i[e];case 2:return r[e];case 4:return t[e];case 3:return s[e]}else{if(cl(i,e))return o[e]=1,i[e];if(r!==mt&&rt(r,e))return o[e]=2,r[e];if(rt(s,e))return o[e]=3,s[e];if(t!==mt&&rt(t,e))return o[e]=4,t[e];ec&&(o[e]=0)}}const c=ks[e];let u,f;if(c)return e==="$attrs"&&Wt(n.attrs,"get",""),c(n);if((u=a.__cssModules)&&(u=u[e]))return u;if(t!==mt&&rt(t,e))return o[e]=4,t[e];if(f=l.config.globalProperties,rt(f,e))return f[e]},set({_:n},e,t){const{data:i,setupState:r,ctx:s}=n;return cl(r,e)?(r[e]=t,!0):i!==mt&&rt(i,e)?(i[e]=t,!0):rt(n.props,e)||e[0]==="$"&&e.slice(1)in n?!1:(s[e]=t,!0)},has({_:{data:n,setupState:e,accessCache:t,ctx:i,appContext:r,props:s,type:o}},a){let l;return!!(t[a]||n!==mt&&a[0]!=="$"&&rt(n,a)||cl(e,a)||rt(s,a)||rt(i,a)||rt(ks,a)||rt(r.config.globalProperties,a)||(l=o.__cssModules)&&l[a])},defineProperty(n,e,t){return t.get!=null?n._.accessCache[e]=0:rt(t,"value")&&this.set(n,e,t.value,null),Reflect.defineProperty(n,e,t)}};function Qu(n){return ze(n)?n.reduce((e,t)=>(e[t]=null,e),{}):n}let ec=!0;function zg(n){const e=Oh(n),t=n.proxy,i=n.ctx;ec=!1,e.beforeCreate&&ef(e.beforeCreate,n,"bc");const{data:r,computed:s,methods:o,watch:a,provide:l,inject:c,created:u,beforeMount:f,mounted:d,beforeUpdate:m,updated:g,activated:_,deactivated:p,beforeDestroy:h,beforeUnmount:y,destroyed:M,unmounted:S,render:D,renderTracked:L,renderTriggered:R,errorCaptured:P,serverPrefetch:E,expose:v,inheritAttrs:U,components:T,directives:F,filters:O}=e;if(c&&Hg(c,i,null),o)for(const K in o){const H=o[K];qe(H)&&(i[K]=H.bind(t))}if(r){const K=r.call(t,t);ut(K)&&(n.data=Fa(K))}if(ec=!0,s)for(const K in s){const H=s[K],me=qe(H)?H.bind(t,t):qe(H.get)?H.get.bind(t,t):ni,ve=!qe(H)&&qe(H.set)?H.set.bind(t):ni,Se=Fe({get:me,set:ve});Object.defineProperty(i,K,{enumerable:!0,configurable:!0,get:()=>Se.value,set:Ne=>Se.value=Ne})}if(a)for(const K in a)Nh(a[K],i,t,K);if(l){const K=qe(l)?l.call(t):l;Reflect.ownKeys(K).forEach(H=>{gg(H,K[H])})}u&&ef(u,n,"c");function k(K,H){ze(H)?H.forEach(me=>K(me.bind(t))):H&&K(H.bind(t))}if(k(Pg,f),k(on,d),k(Lg,m),k(Dg,g),k(Ag,_),k(Cg,p),k(Og,P),k(Ng,L),k(Fg,R),k(an,y),k(Ug,S),k(Ig,E),ze(v))if(v.length){const K=n.exposed||(n.exposed={});v.forEach(H=>{Object.defineProperty(K,H,{get:()=>t[H],set:me=>t[H]=me,enumerable:!0})})}else n.exposed||(n.exposed={});D&&n.render===ni&&(n.render=D),U!=null&&(n.inheritAttrs=U),T&&(n.components=T),F&&(n.directives=F),E&&Ih(n)}function Hg(n,e,t=ni){ze(n)&&(n=tc(n));for(const i in n){const r=n[i];let s;ut(r)?"default"in r?s=Ns(r.from||i,r.default,!0):s=Ns(r.from||i):s=Ns(r),St(s)?Object.defineProperty(e,i,{enumerable:!0,configurable:!0,get:()=>s.value,set:o=>s.value=o}):e[i]=s}}function ef(n,e,t){Nn(ze(n)?n.map(i=>i.bind(e.proxy)):n.bind(e.proxy),e,t)}function Nh(n,e,t,i){let r=i.includes(".")?Ch(t,i):()=>t[i];if(Mt(n)){const s=e[n];qe(s)&&Ot(r,s)}else if(qe(n))Ot(r,n.bind(t));else if(ut(n))if(ze(n))n.forEach(s=>Nh(s,e,t,i));else{const s=qe(n.handler)?n.handler.bind(t):e[n.handler];qe(s)&&Ot(r,s,n)}}function Oh(n){const e=n.type,{mixins:t,extends:i}=e,{mixins:r,optionsCache:s,config:{optionMergeStrategies:o}}=n.appContext,a=s.get(e);let l;return a?l=a:!r.length&&!t&&!i?l=e:(l={},r.length&&r.forEach(c=>ga(l,c,o,!0)),ga(l,e,o)),ut(e)&&s.set(e,l),l}function ga(n,e,t,i=!1){const{mixins:r,extends:s}=e;s&&ga(n,s,t,!0),r&&r.forEach(o=>ga(n,o,t,!0));for(const o in e)if(!(i&&o==="expose")){const a=Vg[o]||t&&t[o];n[o]=a?a(n[o],e[o]):e[o]}return n}const Vg={data:tf,props:nf,emits:nf,methods:Rs,computed:Rs,beforeCreate:en,created:en,beforeMount:en,mounted:en,beforeUpdate:en,updated:en,beforeDestroy:en,beforeUnmount:en,destroyed:en,unmounted:en,activated:en,deactivated:en,errorCaptured:en,serverPrefetch:en,components:Rs,directives:Rs,watch:Wg,provide:tf,inject:Gg};function tf(n,e){return e?n?function(){return Rt(qe(n)?n.call(this,this):n,qe(e)?e.call(this,this):e)}:e:n}function Gg(n,e){return Rs(tc(n),tc(e))}function tc(n){if(ze(n)){const e={};for(let t=0;t<n.length;t++)e[n[t]]=n[t];return e}return n}function en(n,e){return n?[...new Set([].concat(n,e))]:e}function Rs(n,e){return n?Rt(Object.create(null),n,e):e}function nf(n,e){return n?ze(n)&&ze(e)?[...new Set([...n,...e])]:Rt(Object.create(null),Qu(n),Qu(e!=null?e:{})):e}function Wg(n,e){if(!n)return e;if(!e)return n;const t=Rt(Object.create(null),n);for(const i in e)t[i]=en(n[i],e[i]);return t}function Bh(){return{app:null,config:{isNativeTag:Yd,performance:!1,globalProperties:{},optionMergeStrategies:{},errorHandler:void 0,warnHandler:void 0,compilerOptions:{}},mixins:[],components:{},directives:{},provides:Object.create(null),optionsCache:new WeakMap,propsCache:new WeakMap,emitsCache:new WeakMap}}let $g=0;function Xg(n,e){return function(i,r=null){qe(i)||(i=Rt({},i)),r!=null&&!ut(r)&&(r=null);const s=Bh(),o=new WeakSet,a=[];let l=!1;const c=s.app={_uid:$g++,_component:i,_props:r,_container:null,_context:s,_instance:null,version:b_,get config(){return s.config},set config(u){},use(u,...f){return o.has(u)||(u&&qe(u.install)?(o.add(u),u.install(c,...f)):qe(u)&&(o.add(u),u(c,...f))),c},mixin(u){return s.mixins.includes(u)||s.mixins.push(u),c},component(u,f){return f?(s.components[u]=f,c):s.components[u]},directive(u,f){return f?(s.directives[u]=f,c):s.directives[u]},mount(u,f,d){if(!l){const m=c._ceVNode||ct(i,r);return m.appContext=s,d===!0?d="svg":d===!1&&(d=void 0),n(m,u,d),l=!0,c._container=u,u.__vue_app__=c,Wa(m.component)}},onUnmount(u){a.push(u)},unmount(){l&&(Nn(a,c._instance,16),n(null,c._container),delete c._container.__vue_app__)},provide(u,f){return s.provides[u]=f,c},runWithContext(u){const f=xr;xr=c;try{return u()}finally{xr=f}}};return c}}let xr=null;const qg=(n,e)=>e==="modelValue"||e==="model-value"?n.modelModifiers:n[`${e}Modifiers`]||n[`${$n(e)}Modifiers`]||n[`${Ar(e)}Modifiers`];function Yg(n,e,...t){if(n.isUnmounted)return;const i=n.vnode.props||mt;let r=t;const s=e.startsWith("update:"),o=s&&qg(i,e.slice(7));o&&(o.trim&&(r=t.map(u=>Mt(u)?u.trim():u)),o.number&&(r=r.map(wm)));let a,l=i[a=tl(e)]||i[a=tl($n(e))];!l&&s&&(l=i[a=tl(Ar(e))]),l&&Nn(l,n,6,r);const c=i[a+"Once"];if(c){if(!n.emitted)n.emitted={};else if(n.emitted[a])return;n.emitted[a]=!0,Nn(c,n,6,r)}}const Kg=new WeakMap;function kh(n,e,t=!1){const i=t?Kg:e.emitsCache,r=i.get(n);if(r!==void 0)return r;const s=n.emits;let o={},a=!1;if(!qe(n)){const l=c=>{const u=kh(c,e,!0);u&&(a=!0,Rt(o,u))};!t&&e.mixins.length&&e.mixins.forEach(l),n.extends&&l(n.extends),n.mixins&&n.mixins.forEach(l)}return!s&&!a?(ut(n)&&i.set(n,null),null):(ze(s)?s.forEach(l=>o[l]=null):Rt(o,s),ut(n)&&i.set(n,o),o)}function Va(n,e){return!n||!Ca(e)?!1:(e=e.slice(2),e=e==="Once"?e:e.replace(/Once$/,""),rt(n,e[0].toLowerCase()+e.slice(1))||rt(n,Ar(e))||rt(n,e))}function rf(n){const{type:e,vnode:t,proxy:i,withProxy:r,propsOptions:[s],slots:o,attrs:a,emit:l,render:c,renderCache:u,props:f,data:d,setupState:m,ctx:g,inheritAttrs:_}=n,p=ha(n);let h,y;try{if(t.shapeFlag&4){const S=r||i,D=S;h=Qn(c.call(D,S,u,f,m,d,g)),y=a}else{const S=e;h=Qn(S.length>1?S(f,{attrs:a,slots:o,emit:l}):S(f,null)),y=e.props?a:jg(a)}}catch(S){yr.length=0,Oa(S,n,1),h=ct(Zt)}let M=h;if(y&&_!==!1){const S=Object.keys(y),{shapeFlag:D}=M;S.length&&D&7&&(s&&S.some(Ra)&&(y=Zg(y,s)),M=$i(M,y,!1,!0))}if(t.dirs&&(M=$i(M,null,!1,!0),M.dirs=M.dirs?M.dirs.concat(t.dirs):t.dirs),t.transition){const S=ka(M.type)&&pa(M)||M;vr(S,t.transition)}return h=M,ha(p),h}function zh(n,e=!0){let t;for(let i=0;i<n.length;i++){const r=n[i];if(Ys(r)){if(r.type!==Zt||r.children==="v-if"){if(t)return;t=r}}else return}return t}const jg=n=>{let e;for(const t in n)(t==="class"||t==="style"||Ca(t))&&((e||(e={}))[t]=n[t]);return e},Zg=(n,e)=>{const t={};for(const i in n)(!Ra(i)||!(i.slice(9)in e))&&(t[i]=n[i]);return t};function Jg(n,e,t){const{props:i,children:r,component:s}=n,{props:o,children:a,patchFlag:l}=e,c=s.emitsOptions;if(e.dirs||e.transition)return!0;if(t&&l>=0){if(l&1024)return!0;if(l&16)return i?sf(i,o,c):!!o;if(l&8){const u=e.dynamicProps;for(let f=0;f<u.length;f++){const d=u[f];if(Hh(o,i,d)&&!Va(c,d))return!0}}}else return(r||a)&&(!a||!a.$stable)?!0:i===o?!1:i?o?sf(i,o,c):!0:!!o;return!1}function sf(n,e,t){const i=Object.keys(e);if(i.length!==Object.keys(n).length)return!0;for(let r=0;r<i.length;r++){const s=i[r];if(!rt(n,s)||Hh(e,n,s)&&!Va(t,s))return!0}return!1}function Hh(n,e,t){const i=n[t],r=e[t];return t==="style"&&ut(i)&&ut(r)?!Ua(i,r):i!==r}function Qg({vnode:n,parent:e,suspense:t},i){for(;e;){const r=e.subTree;if(r.suspense&&r.suspense.activeBranch===n&&(r.suspense.vnode.el=r.el=i,n=r),r===n)(n=e.vnode).el=i,e=e.parent;else break}t&&t.activeBranch===n&&(t.vnode.el=i)}const Vh={},Gh=()=>Object.create(Vh),Wh=n=>Object.getPrototypeOf(n)===Vh;function e_(n,e,t,i=!1){const r={},s=Gh();n.propsDefaults=Object.create(null),$h(n,e,r,s);for(const o in n.propsOptions[0])o in r||(r[o]=void 0);t?n.props=i?r:eg(r):n.type.props?n.props=r:n.props=s,n.attrs=s}function t_(n,e,t,i){const{props:r,attrs:s,vnode:{patchFlag:o}}=n,a=tt(r),[l]=n.propsOptions;let c=!1;if((i||o>0)&&!(o&16)){if(o&8){const u=n.vnode.dynamicProps;for(let f=0;f<u.length;f++){let d=u[f];if(Va(n.emitsOptions,d))continue;const m=e[d];if(l)if(rt(s,d))m!==s[d]&&(s[d]=m,c=!0);else{const g=$n(d);r[g]=nc(l,a,g,m,n,!1)}else m!==s[d]&&(s[d]=m,c=!0)}}}else{$h(n,e,r,s)&&(c=!0);let u;for(const f in a)(!e||!rt(e,f)&&((u=Ar(f))===f||!rt(e,u)))&&(l?t&&(t[f]!==void 0||t[u]!==void 0)&&(r[f]=nc(l,a,f,void 0,n,!0)):delete r[f]);if(s!==a)for(const f in s)(!e||!rt(e,f))&&(delete s[f],c=!0)}c&&_i(n.attrs,"set","")}function $h(n,e,t,i){const[r,s]=n.propsOptions;let o=!1,a;if(e)for(let l in e){if(Us(l))continue;const c=e[l];let u;r&&rt(r,u=$n(l))?!s||!s.includes(u)?t[u]=c:(a||(a={}))[u]=c:Va(n.emitsOptions,l)||(!(l in i)||c!==i[l])&&(i[l]=c,o=!0)}if(s){const l=tt(t),c=a||mt;for(let u=0;u<s.length;u++){const f=s[u];t[f]=nc(r,l,f,c[f],n,!rt(c,f))}}return o}function nc(n,e,t,i,r,s){const o=n[t];if(o!=null){const a=rt(o,"default");if(a&&i===void 0){const l=o.default;if(o.type!==Function&&!o.skipFactory&&qe(l)){const{propsDefaults:c}=r;if(t in c)i=c[t];else{const u=oo(r);i=c[t]=l.call(null,e),u()}}else i=l;r.ce&&r.ce._setProp(t,i)}o[0]&&(s&&!a?i=!1:o[1]&&(i===""||i===Ar(t))&&(i=!0))}return i}const n_=new WeakMap;function Xh(n,e,t=!1){const i=t?n_:e.propsCache,r=i.get(n);if(r)return r;const s=n.props,o={},a=[];let l=!1;if(!qe(n)){const u=f=>{l=!0;const[d,m]=Xh(f,e,!0);Rt(o,d),m&&a.push(...m)};!t&&e.mixins.length&&e.mixins.forEach(u),n.extends&&u(n.extends),n.mixins&&n.mixins.forEach(u)}if(!s&&!l)return ut(n)&&i.set(n,pr),pr;if(ze(s))for(let u=0;u<s.length;u++){const f=$n(s[u]);of(f)&&(o[f]=mt)}else if(s)for(const u in s){const f=$n(u);if(of(f)){const d=s[u],m=o[f]=ze(d)||qe(d)?{type:d}:Rt({},d),g=m.type;let _=!1,p=!0;if(ze(g))for(let h=0;h<g.length;++h){const y=g[h],M=qe(y)&&y.name;if(M==="Boolean"){_=!0;break}else M==="String"&&(p=!1)}else _=qe(g)&&g.name==="Boolean";m[0]=_,m[1]=p,(_||rt(m,"default"))&&a.push(f)}}const c=[o,a];return ut(n)&&i.set(n,c),c}function of(n){return n[0]!=="$"&&!Us(n)}const uu=n=>n==="_"||n==="_ctx"||n==="$stable",fu=n=>ze(n)?n.map(Qn):[Qn(n)],i_=(n,e,t)=>{if(e._n)return e;const i=cu((...r)=>fu(e(...r)),t);return i._c=!1,i},qh=(n,e,t)=>{const i=n._ctx;for(const r in n){if(uu(r))continue;const s=n[r];if(qe(s))e[r]=i_(r,s,i);else if(s!=null){const o=fu(s);e[r]=()=>o}}},Yh=(n,e)=>{const t=fu(e);n.slots.default=()=>t},Kh=(n,e,t)=>{for(const i in e)(t||!uu(i))&&(n[i]=e[i])},r_=(n,e,t)=>{const i=n.slots=Gh();if(n.vnode.shapeFlag&32){const r=e._;r?(Kh(i,e,t),t&&Qd(i,"_",r,!0)):qh(e,i)}else e&&Yh(n,e)},s_=(n,e,t)=>{const{vnode:i,slots:r}=n;let s=!0,o=mt;if(i.shapeFlag&32){const a=e._;a?t&&a===1?s=!1:Kh(r,e,t):(s=!e.$stable,qh(e,r)),o=e}else e&&(Yh(n,e),o={default:1});if(s)for(const a in r)!uu(a)&&o[a]==null&&delete r[a]},jt=f_;function o_(n){return a_(n)}function a_(n,e){const t=Da();t.__VUE__=!0;const{insert:i,remove:r,patchProp:s,createElement:o,createText:a,createComment:l,setText:c,setElementText:u,parentNode:f,nextSibling:d,setScopeId:m=ni,insertStaticContent:g}=n,_=(A,N,$,C=null,ae=null,Q=null,le=void 0,ne=null,fe=!!N.dynamicChildren)=>{if(A===N)return;A&&!fr(A,N)&&(C=ue(A),Ne(A,ae,Q,!0),A=null),N.patchFlag===-2&&(fe=!1,N.dynamicChildren=null),N.dynamicChildren&&A&&A.dynamicChildren&&A.dynamicChildren.hasOnce&&(N.dynamicChildren===pr&&(N.dynamicChildren=[]),N.dynamicChildren.hasOnce=!0);const{type:q,ref:w,shapeFlag:x}=N;switch(q){case Ga:p(A,N,$,C);break;case Zt:h(A,N,$,C);break;case ea:A==null&&y(N,$,C,le);break;case dt:T(A,N,$,C,ae,Q,le,ne,fe);break;default:x&1?D(A,N,$,C,ae,Q,le,ne,fe):x&6?F(A,N,$,C,ae,Q,le,ne,fe):(x&64||x&128)&&q.process(A,N,$,C,ae,Q,le,ne,fe,ie)}w!=null&&ae?Os(w,A&&A.ref,Q,N||A,!N):w==null&&A&&A.ref!=null&&Os(A.ref,null,Q,A,!0)},p=(A,N,$,C)=>{if(A==null)i(N.el=a(N.children),$,C);else{const ae=N.el=A.el;N.children!==A.children&&c(ae,N.children)}},h=(A,N,$,C)=>{A==null?i(N.el=l(N.children||""),$,C):N.el=A.el},y=(A,N,$,C)=>{[A.el,A.anchor]=g(A.children,N,$,C,A.el,A.anchor)},M=({el:A,anchor:N},$,C)=>{let ae;for(;A&&A!==N;)ae=d(A),i(A,$,C),A=ae;i(N,$,C)},S=({el:A,anchor:N})=>{let $;for(;A&&A!==N;)$=d(A),r(A),A=$;r(N)},D=(A,N,$,C,ae,Q,le,ne,fe)=>{if(N.type==="svg"?le="svg":N.type==="math"&&(le="mathml"),A==null)L(N,$,C,ae,Q,le,ne,fe);else{const q=A.el&&A.el._isVueCE?A.el:null;try{q&&q._beginPatch(),E(A,N,ae,Q,le,ne,fe)}finally{q&&q._endPatch()}}},L=(A,N,$,C,ae,Q,le,ne)=>{let fe,q;const{props:w,shapeFlag:x,transition:B,dirs:j}=A;if(fe=A.el=o(A.type,Q,w&&w.is,w),x&8?u(fe,A.children):x&16&&P(A.children,fe,null,C,ae,ul(A,Q),le,ne),j&&ji(A,null,C,"created"),R(fe,A,A.scopeId,le,C),w){for(const te in w)te!=="value"&&!Us(te)&&s(fe,te,null,w[te],Q,C);"value"in w&&s(fe,"value",null,w.value,Q),(q=w.onVnodeBeforeMount)&&Kn(q,C,A)}j&&ji(A,null,C,"beforeMount");const re=l_(ae,B);re?B.beforeEnter(fe):B&&!B.persisted&&(fe[u_]=!0),i(fe,N,$),((q=w&&w.onVnodeMounted)||re||j)&&jt(()=>{try{q&&Kn(q,C,A),re&&B.enter(fe),j&&ji(A,null,C,"mounted")}finally{}},ae)},R=(A,N,$,C,ae)=>{if($&&m(A,$),C)for(let Q=0;Q<C.length;Q++)m(A,C[Q]);if(ae){let Q=ae.subTree;if(N===Q||Zh(Q.type)&&(Q.ssContent===N||Q.ssFallback===N)){const le=ae.vnode;R(A,le,le.scopeId,le.slotScopeIds,ae.parent)}}},P=(A,N,$,C,ae,Q,le,ne,fe=0)=>{for(let q=fe;q<A.length;q++){const w=A[q]=ne?gi(A[q]):Qn(A[q]);_(null,w,N,$,C,ae,Q,le,ne)}},E=(A,N,$,C,ae,Q,le)=>{const ne=N.el=A.el;let{patchFlag:fe,dynamicChildren:q,dirs:w}=N;fe|=A.patchFlag&16;const x=A.props||mt,B=N.props||mt;let j;if($&&Zi($,!1),(j=B.onVnodeBeforeUpdate)&&Kn(j,$,N,A),w&&ji(N,A,$,"beforeUpdate"),$&&Zi($,!0),q&&(!A.dynamicChildren||A.dynamicChildren.length!==q.length)&&(fe=0,le=!1,q=null),(x.innerHTML&&B.innerHTML==null||x.textContent&&B.textContent==null)&&u(ne,""),q?v(A.dynamicChildren,q,ne,$,C,ul(N,ae),Q):le||H(A,N,ne,null,$,C,ul(N,ae),Q,!1),fe>0){if(fe&16)U(ne,x,B,$,ae);else if(fe&2&&x.class!==B.class&&s(ne,"class",null,B.class,ae),fe&4&&s(ne,"style",x.style,B.style,ae),fe&8){const re=N.dynamicProps;for(let te=0;te<re.length;te++){const xe=re[te],ge=x[xe],Me=B[xe];(Me!==ge||xe==="value")&&s(ne,xe,ge,Me,ae,$)}}fe&1&&A.children!==N.children&&u(ne,N.children)}else!le&&q==null&&U(ne,x,B,$,ae);((j=B.onVnodeUpdated)||w)&&jt(()=>{j&&Kn(j,$,N,A),w&&ji(N,A,$,"updated")},C)},v=(A,N,$,C,ae,Q,le)=>{for(let ne=0;ne<N.length;ne++){const fe=A[ne],q=N[ne],w=fe.el||zs(fe),x=w&&(fe.type===dt||!fr(fe,q)||fe.shapeFlag&198)?f(w):$;_(fe,q,x,null,C,ae,Q,le,!0)}},U=(A,N,$,C,ae)=>{if(N!==$){if(N!==mt)for(const Q in N)!Us(Q)&&!(Q in $)&&s(A,Q,N[Q],null,ae,C);for(const Q in $){if(Us(Q))continue;const le=$[Q],ne=N[Q];le!==ne&&Q!=="value"&&s(A,Q,ne,le,ae,C)}"value"in $&&s(A,"value",N.value,$.value,ae)}},T=(A,N,$,C,ae,Q,le,ne,fe)=>{const q=N.el=A?A.el:a(""),w=N.anchor=A?A.anchor:a("");let{patchFlag:x,dynamicChildren:B,slotScopeIds:j}=N;j&&(ne=ne?ne.concat(j):j),A==null?(i(q,$,C),i(w,$,C),P(N.children||[],$,w,ae,Q,le,ne,fe)):x>0&&x&64&&B&&A.dynamicChildren&&A.dynamicChildren.length===B.length?(v(A.dynamicChildren,B,$,ae,Q,le,ne),(N.key!=null||ae&&N===ae.subTree)&&du(A,N,!0)):H(A,N,$,w,ae,Q,le,ne,fe)},F=(A,N,$,C,ae,Q,le,ne,fe)=>{N.slotScopeIds=ne,A==null?N.shapeFlag&512?ae.ctx.activate(N,$,C,le,fe):O(N,$,C,ae,Q,le,fe):G(A,N,fe)},O=(A,N,$,C,ae,Q,le)=>{const ne=A.component=__(A,C,ae);if(Ha(A)&&(ne.ctx.renderer=ie),v_(ne,!1,le),ne.asyncDep){if(ae&&ae.registerDep(ne,k,le,Q),!A.el){const fe=ne.subTree=ct(Zt);h(null,fe,N,$),A.placeholder=fe.el}}else k(ne,A,N,$,ae,Q,le)},G=(A,N,$)=>{const C=N.component=A.component;if(Jg(A,N,$))if(C.asyncDep&&!C.asyncResolved){N.el=A.el,N.placeholder=A.placeholder,K(C,N,$);return}else C.next=N,C.update();else N.el=A.el,N.placeholder=A.placeholder,C.vnode=N},k=(A,N,$,C,ae,Q,le)=>{const ne=()=>{if(A.isMounted){let{next:x,bu:B,u:j,parent:re,vnode:te}=A;{const pe=jh(A);if(pe){x&&(x.el=te.el,K(A,x,le)),pe.asyncDep.then(()=>{const Te=()=>{A.job.flags&8||(ae&&ae.pendingBranch?jt(Te,ae):q())};Te.flags=48,jt(Te,ae)});return}}let xe=x,ge;Zi(A,!1),x?(x.el=te.el,K(A,x,le)):x=te,B&&nl(B),(ge=x.props&&x.props.onVnodeBeforeUpdate)&&Kn(ge,re,x,te),Zi(A,!0);const Me=rf(A),Ge=A.subTree;A.subTree=Me,_(Ge,Me,f(Ge.el||zs(Ge)),ue(Ge),A,ae,Q),x.el=Me.el,xe===null&&Qg(A,Me.el),j&&jt(j,ae),(ge=x.props&&x.props.onVnodeUpdated)&&jt(()=>Kn(ge,re,x,te),ae)}else{let x;const{el:B,props:j}=N,{bm:re,m:te,parent:xe,root:ge,type:Me}=A,Ge=Bs(N);Zi(A,!1),re&&nl(re),!Ge&&(x=j&&j.onVnodeBeforeMount)&&Kn(x,xe,N),Zi(A,!0);{ge.ce&&ge.ce._hasShadowRoot()&&ge.ce._injectChildStyle(Me,A.parent?A.parent.type:void 0);const pe=A.subTree=rf(A);_(null,pe,$,C,A,ae,Q),N.el=pe.el}if(te&&jt(te,ae),!Ge&&(x=j&&j.onVnodeMounted)){const pe=N;jt(()=>Kn(x,xe,pe),ae)}(N.shapeFlag&256||xe&&Bs(xe.vnode)&&xe.vnode.shapeFlag&256)&&A.a&&jt(A.a,ae),A.isMounted=!0,N=$=C=null}};A.scope.on();const fe=A.effect=new sh(ne);A.scope.off();const q=A.update=fe.run.bind(fe),w=A.job=fe.runIfDirty.bind(fe);w.i=A,w.id=A.uid,fe.scheduler=()=>Ba(w),Zi(A,!0),q()},K=(A,N,$)=>{N.component=A;const C=A.vnode.props;A.vnode=N,A.next=null,t_(A,N.props,C,$),s_(A,N.children,$),ii(),Eh(A),ri()},H=(A,N,$,C,ae,Q,le,ne,fe=!1)=>{const q=A&&A.children,w=A?A.shapeFlag:0,x=N.children,{patchFlag:B,shapeFlag:j}=N;if(B>0){if(B&128){ve(q,x,$,C,ae,Q,le,ne,fe);return}else if(B&256){me(q,x,$,C,ae,Q,le,ne,fe);return}}j&8?(w&16&&ce(q,ae,Q),x!==q&&u($,x)):w&16?j&16?ve(q,x,$,C,ae,Q,le,ne,fe):ce(q,ae,Q,!0):(w&8&&u($,""),j&16&&P(x,$,C,ae,Q,le,ne,fe))},me=(A,N,$,C,ae,Q,le,ne,fe)=>{A=A||pr,N=N||pr;const q=A.length,w=N.length,x=Math.min(q,w);let B;for(B=0;B<x;B++){const j=N[B]=fe?gi(N[B]):Qn(N[B]);_(A[B],j,$,null,ae,Q,le,ne,fe)}q>w?ce(A,ae,Q,!0,!1,x):P(N,$,C,ae,Q,le,ne,fe,x)},ve=(A,N,$,C,ae,Q,le,ne,fe)=>{let q=0;const w=N.length;let x=A.length-1,B=w-1;for(;q<=x&&q<=B;){const j=A[q],re=N[q]=fe?gi(N[q]):Qn(N[q]);if(fr(j,re))_(j,re,$,null,ae,Q,le,ne,fe);else break;q++}for(;q<=x&&q<=B;){const j=A[x],re=N[B]=fe?gi(N[B]):Qn(N[B]);if(fr(j,re))_(j,re,$,null,ae,Q,le,ne,fe);else break;x--,B--}if(q>x){if(q<=B){const j=B+1,re=j<w?N[j].el:C;for(;q<=B;)_(null,N[q]=fe?gi(N[q]):Qn(N[q]),$,re,ae,Q,le,ne,fe),q++}}else if(q>B)for(;q<=x;)Ne(A[q],ae,Q,!0),q++;else{const j=q,re=q,te=new Map;for(q=re;q<=B;q++){const Ie=N[q]=fe?gi(N[q]):Qn(N[q]);Ie.key!=null&&te.set(Ie.key,q)}let xe,ge=0;const Me=B-re+1;let Ge=!1,pe=0;const Te=new Array(Me);for(q=0;q<Me;q++)Te[q]=0;for(q=j;q<=x;q++){const Ie=A[q];if(ge>=Me){Ne(Ie,ae,Q,!0);continue}let be;if(Ie.key!=null)be=te.get(Ie.key);else for(xe=re;xe<=B;xe++)if(Te[xe-re]===0&&fr(Ie,N[xe])){be=xe;break}be===void 0?Ne(Ie,ae,Q,!0):(Te[be-re]=q+1,be>=pe?pe=be:Ge=!0,_(Ie,N[be],$,null,ae,Q,le,ne,fe),ge++)}const Be=Ge?c_(Te):pr;for(xe=Be.length-1,q=Me-1;q>=0;q--){const Ie=re+q,be=N[Ie],Qe=N[Ie+1],Xe=Ie+1<w?Qe.el||zs(Qe):C;Te[q]===0?_(null,be,$,Xe,ae,Q,le,ne,fe):Ge&&(xe<0||q!==Be[xe]?Se(be,$,Xe,2):xe--)}}},Se=(A,N,$,C,ae=null)=>{const{el:Q,type:le,transition:ne,children:fe,shapeFlag:q}=A;if(q&6){Se(A.component.subTree,N,$,C);return}if(q&128){A.suspense.move(N,$,C);return}if(q&64){le.move(A,N,$,ie);return}if(le===dt){i(Q,N,$);for(let x=0;x<fe.length;x++)Se(fe[x],N,$,C);i(A.anchor,N,$);return}if(le===ea){M(A,N,$);return}if(C!==2&&q&1&&ne)if(C===0)ne.persisted&&!Q[vn]?i(Q,N,$):(ne.beforeEnter(Q),i(Q,N,$),jt(()=>ne.enter(Q),ae));else{const{leave:x,delayLeave:B,afterLeave:j}=ne,re=()=>{A.ctx.isUnmounted?r(Q):i(Q,N,$)},te=()=>{const xe=Q._isLeaving||!!Q[vn];Q._isLeaving&&Q[vn](!0),ne.persisted&&!xe?re():x(Q,()=>{re(),j&&j()})};B?B(Q,re,te):te()}else i(Q,N,$)},Ne=(A,N,$,C=!1,ae=!1)=>{const{type:Q,props:le,ref:ne,children:fe,dynamicChildren:q,shapeFlag:w,patchFlag:x,dirs:B,cacheIndex:j,memo:re}=A;if((x===-2||q&&q.hasOnce)&&(ae=!1),ne!=null&&(ii(),Os(ne,null,$,A,!0),ri()),j!=null&&(!A.ctx||A.ctx===N)&&(N.renderCache[j]=void 0),w&256&&N.ctx.deactivate(A))return;const te=w&1&&B,xe=!Bs(A);let ge;if(xe&&(ge=le&&le.onVnodeBeforeUnmount)&&Kn(ge,N,A),w&6)V(A.component,$,C);else{if(w&128){A.suspense.unmount($,C);return}te&&ji(A,null,N,"beforeUnmount"),w&64?A.type.remove(A,N,$,ie,C):q&&!q.hasOnce&&(Q!==dt||x>0&&x&64)?ce(q,N,$,!1,!0):(Q===dt&&x&384||!ae&&w&16)&&ce(fe,N,$),C&&Ve(A)}const Me=re!=null&&j==null;(xe&&(ge=le&&le.onVnodeUnmounted)||te||Me)&&jt(()=>{ge&&Kn(ge,N,A),te&&ji(A,null,N,"unmounted"),Me&&(A.el=null)},$)},Ve=A=>{const{type:N,el:$,anchor:C,transition:ae}=A,Q=N===dt;if(Q&&!ae){se($,C);return}if(N===ea){S(A),ae&&!ae.persisted&&ae.afterLeave&&ae.afterLeave();return}const le=Q?$s(A):A,ne=()=>{Q?f($)&&se($,C):r($),ae&&!ae.persisted&&ae.afterLeave&&ae.afterLeave()};if(le&&le.shapeFlag&1&&ae&&!ae.persisted){const{leave:fe,delayLeave:q}=ae,w=le.el,x=()=>fe(w,ne);q?q(w,ne,x):x()}else ne()},se=(A,N)=>{let $;for(;A!==N;)$=d(A),r(A),A=$;r(N)},V=(A,N,$)=>{const{bum:C,scope:ae,job:Q,subTree:le,um:ne,m:fe,a:q}=A;af(fe),af(q),C&&nl(C),ae.stop(),Q?(Q.flags|=8,Ne(le,A,N,$)):le&&(le.transition=A.vnode.transition,Ne(le,A,N,$)),ne&&jt(ne,N);const w=()=>{A.isUnmounted=!0};w.flags=16,jt(w,N)},ce=(A,N,$,C=!1,ae=!1,Q=0)=>{for(let le=Q;le<A.length;le++)Ne(A[le],N,$,C,ae)},ue=A=>{if(A.shapeFlag&6)return ue(A.component.subTree);if(A.shapeFlag&128)return A.suspense.next();const N=d(A.anchor||A.el),$=N&&N[Rh];return $?d($):N},Y=(A,N,$)=>{const C=A&&N._vnode?void 0:A&&A.component?A.component.uid:g_();pg(()=>{A==null?N._vnode&&Ne(N._vnode,null,null,!0):_(N._vnode||null,A,N,null,null,null,$),N._vnode=A},C)},ie={p:_,um:Ne,m:Se,r:Ve,mt:O,mc:P,pc:H,pbc:v,n:ue,o:n};return{render:Y,hydrate:void 0,createApp:Xg(Y)}}function ul({type:n,props:e},t){return t==="svg"&&n==="foreignObject"||t==="mathml"&&n==="annotation-xml"&&e&&e.encoding&&e.encoding.includes("html")?void 0:t}function Zi({effect:n,job:e},t){t?(n.flags|=32,e.flags|=4):(n.flags&=-33,e.flags&=-5)}function l_(n,e){return(!n||n&&!n.pendingBranch)&&e&&!e.persisted}function du(n,e,t=!1){const i=n.children,r=e.children;if(ze(i)&&ze(r))for(let s=0;s<i.length;s++){const o=i[s];let a=r[s];a.shapeFlag&1&&!a.dynamicChildren&&((a.patchFlag<=0||a.patchFlag===32)&&(a=r[s]=gi(r[s]),a.el=o.el),!t&&a.patchFlag!==-2&&du(o,a)),a.type===Ga&&(a.patchFlag===-1&&(a=r[s]=gi(a)),a.el=o.el),a.type===Zt&&!a.el&&(a.el=o.el)}}function c_(n){const e=n.slice(),t=[0];let i,r,s,o,a;const l=n.length;for(i=0;i<l;i++){const c=n[i];if(c!==0){if(r=t[t.length-1],n[r]<c){e[i]=r,t.push(i);continue}for(s=0,o=t.length-1;s<o;)a=s+o>>1,n[t[a]]<c?s=a+1:o=a;c<n[t[s]]&&(s>0&&(e[i]=t[s-1]),t[s]=i)}}for(s=t.length,o=t[s-1];s-- >0;)t[s]=o,o=e[o];return t}function jh(n){const e=n.subTree.component;if(e)return e.asyncDep&&!e.asyncResolved?e:jh(e)}function af(n){if(n)for(let e=0;e<n.length;e++)n[e].flags|=8}function zs(n){if(n.placeholder)return n.placeholder;const e=n.component;if(e)return zs(e.subTree);const t=n.suspense;return t&&t.activeBranch?zs(t.activeBranch):null}const Zh=n=>n.__isSuspense,u_=Symbol("_deferredEnter");function f_(n,e){e&&e.pendingBranch?ze(n)?e.effects.push(...n):e.effects.push(n):hg(n)}const dt=Symbol.for("v-fgt"),Ga=Symbol.for("v-txt"),Zt=Symbol.for("v-cmt"),ea=Symbol.for("v-stc"),yr=[];let yn=null;function ye(n=!1){yr.push(yn=n?null:[])}function Jh(){yr.pop(),yn=yr[yr.length-1]||null}let qs=1;function _a(n,e=!1){qs+=n,n<0&&yn&&e&&(yn.hasOnce=!0)}function Qh(n){return n.dynamicChildren=qs>0?yn||pr:null,Jh(),qs>0&&yn&&yn.push(n),n}function Ce(n,e,t,i,r,s){return Qh(I(n,e,t,i,r,s,!0))}function Ln(n,e,t,i,r){return Qh(ct(n,e,t,i,r,!0))}function Ys(n){return n?n.__v_isVNode===!0:!1}function fr(n,e){return n.type===e.type&&n.key===e.key}const ep=({key:n})=>n!=null?n:null,ta=({ref:n,ref_key:e,ref_for:t})=>(typeof n=="number"&&(n=""+n),n!=null?Mt(n)||St(n)||qe(n)?{i:Un,r:n,k:e,f:!!t}:n:null);function I(n,e=null,t=null,i=0,r=null,s=n===dt?0:1,o=!1,a=!1){const l={__v_isVNode:!0,__v_skip:!0,type:n,props:e,key:e&&ep(e),ref:e&&ta(e),scopeId:wh,slotScopeIds:null,children:t,component:null,suspense:null,ssContent:null,ssFallback:null,dirs:null,transition:null,el:null,anchor:null,target:null,targetStart:null,targetAnchor:null,staticCount:0,shapeFlag:s,patchFlag:i,dynamicProps:r,dynamicChildren:null,appContext:null,ctx:Un};return a?(va(l,t),s&128&&n.normalize(l)):t&&(l.shapeFlag|=Mt(t)?8:16),qs>0&&!o&&yn&&(l.patchFlag>0||s&6)&&l.patchFlag!==32&&yn.push(l),l}const ct=d_;function d_(n,e=null,t=null,i=0,r=null,s=!1){if((!n||n===Bg)&&(n=Zt),Ys(n)){const a=$i(n,e,!0);return t&&va(a,t),qs>0&&!s&&yn&&(a.shapeFlag&6?yn[yn.indexOf(n)]=a:yn.push(a)),a.patchFlag=-2,a}if(S_(n)&&(n=n.__vccOpts),e){e=h_(e);let{class:a,style:l}=e;a&&!Mt(a)&&(e.class=Je(a)),ut(l)&&(Na(l)&&!ze(l)&&(l=Rt({},l)),e.style=Fn(l))}const o=Mt(n)?1:Zh(n)?128:ka(n)?64:ut(n)?4:qe(n)?2:0;return I(n,e,t,i,r,o,s,!0)}function h_(n){return n?Na(n)?Rt({},n):Wh(n)?Rt({},n[rp]||n):n:null}function $i(n,e,t=!1,i=!1){const{props:r,ref:s,patchFlag:o,children:a,transition:l}=n,c=e?p_(r||{},e):r,u={__v_isVNode:!0,__v_skip:!0,type:n.type,props:c,key:c&&ep(c),ref:e&&e.ref?t&&s?ze(s)?s.concat(ta(e)):[s,ta(e)]:ta(e):s,scopeId:n.scopeId,slotScopeIds:n.slotScopeIds,children:a,target:n.target,targetStart:n.targetStart,targetAnchor:n.targetAnchor,staticCount:n.staticCount,shapeFlag:n.shapeFlag,patchFlag:e&&n.type!==dt?o===-1?16:o|16:o,dynamicProps:n.dynamicProps,dynamicChildren:n.dynamicChildren,appContext:n.appContext,dirs:n.dirs,transition:l,component:n.component,suspense:n.suspense,ssContent:n.ssContent&&$i(n.ssContent),ssFallback:n.ssFallback&&$i(n.ssFallback),placeholder:n.placeholder,el:n.el,anchor:n.anchor,ctx:n.ctx,ce:n.ce,cacheIndex:n.cacheIndex};return l&&i&&vr(u,l.clone(u)),u}function Rn(n=" ",e=0){return ct(Ga,null,n,e)}function Ps(n,e){const t=ct(ea,null,n);return t.staticCount=e,t}function Ft(n="",e=!1){return e?(ye(),Ln(Zt,null,n)):ct(Zt,null,n)}function Qn(n){return n==null||typeof n=="boolean"?ct(Zt):ze(n)?ct(dt,null,n.slice()):Ys(n)?gi(n):ct(Ga,null,String(n))}function gi(n){return n.el===null&&n.patchFlag!==-1||n.memo?n:$i(n)}function va(n,e){let t=0;const{shapeFlag:i}=n;if(e==null)e=null;else if(ze(e))t=16;else if(typeof e=="object")if(i&65){const r=e.default;r&&(r._c&&(r._d=!1),va(n,r()),r._c&&(r._d=!0));return}else{t=32;const r=e._;!r&&!Wh(e)?e._ctx=Un:r===3&&Un&&(Un.slots._===1?e._=1:(e._=2,n.patchFlag|=1024))}else if(qe(e)){if(i&65){va(n,{default:e});return}e={default:e,_ctx:Un},t=32}else e=String(e),i&64?(t=16,e=[Rn(e)]):t=8;n.children=e,n.shapeFlag|=t}function p_(...n){const e={};for(let t=0;t<n.length;t++){const i=n[t];for(const r in i)if(r==="class")e.class!==i.class&&(e.class=Je([e.class,i.class]));else if(r==="style")e.style=Fn([e.style,i.style]);else if(Ca(r)){const s=e[r],o=i[r];o&&s!==o&&!(ze(s)&&s.includes(o))?e[r]=s?[].concat(s,o):o:o==null&&s==null&&!Ra(r)&&(e[r]=o)}else r!==""&&(e[r]=i[r])}return e}function Kn(n,e,t,i=null){Nn(n,e,7,[t,i])}const m_=Bh();let tp=0;function g_(){return tp}function __(n,e,t){const i=n.type,r=(e?e.appContext:n.appContext)||m_,s={uid:tp++,vnode:n,type:i,parent:e,appContext:r,root:null,next:null,subTree:null,effect:null,update:null,job:null,scope:new eu(!0),render:null,proxy:null,exposed:null,exposeProxy:null,withProxy:null,provides:e?e.provides:Object.create(r.provides),ids:e?e.ids:["",0,0],accessCache:null,renderCache:[],components:null,directives:null,propsOptions:Xh(i,r),emitsOptions:kh(i,r),emit:null,emitted:null,propsDefaults:mt,inheritAttrs:i.inheritAttrs,ctx:mt,data:mt,props:mt,attrs:mt,slots:mt,refs:mt,setupState:mt,setupContext:null,suspense:t,suspenseId:t?t.pendingId:0,asyncDep:null,asyncResolved:!1,isMounted:!1,isUnmounted:!1,isDeactivated:!1,bc:null,c:null,bm:null,m:null,bu:null,u:null,um:null,bum:null,da:null,a:null,rtg:null,rtc:null,ec:null,sp:null};return s.ctx={_:s},s.root=e?e.root:s,s.emit=Yg.bind(null,s),n.ce&&n.ce(s),s}let rn=null;const hu=()=>rn||Un;let xa,Ks;{const n=Da(),e=(t,i)=>{let r;return(r=n[t])||(r=n[t]=[]),r.push(i),s=>{r.length>1?r.forEach(o=>o(s)):r[0](s)}};xa=e("__VUE_INSTANCE_SETTERS__",t=>rn=t),Ks=e("__VUE_SSR_SETTERS__",t=>js=t)}const oo=n=>{const e=rn;return xa(n),n.scope.on(),()=>{n.scope.off(),xa(e)}},lf=()=>{rn&&rn.scope.off(),xa(null)};function np(n){return n.vnode.shapeFlag&4}let js=!1;function v_(n,e=!1,t=!1){e&&Ks(e);const{props:i,children:r}=n.vnode,s=np(n);e_(n,i,s,e),r_(n,r,t||e);const o=s?x_(n,e):void 0;return e&&Ks(!1),o}function x_(n,e){const t=n.type;n.accessCache=Object.create(null),n.proxy=new Proxy(n.ctx,kg);const{setup:i}=t;if(i){ii();const r=n.setupContext=i.length>1?M_(n):null,s=oo(n),o=so(i,n,0,[n.props,r]),a=Kd(o);if(ri(),s(),(a||n.sp)&&!Bs(n)&&Ih(n),a){if(o.then(lf,lf),e)return o.then(l=>{Ks(!0);try{cf(n,l,e)}finally{Ks(!1)}}).catch(l=>{Oa(l,n,0,void 0,!0),n.ssrRender=(c,u)=>u("<!---->")});n.asyncDep=o}else cf(n,o)}else ip(n)}function cf(n,e,t){qe(e)?n.type.__ssrInlineRender?n.ssrRender=e:n.render=e:ut(e)&&(n.setupState=yh(e)),ip(n)}function ip(n,e,t){const i=n.type;n.render||(n.render=i.render||ni);{const r=oo(n);ii();try{zg(n)}finally{ri(),r()}}}const rp=Symbol(),y_={get(n,e){return Wt(n,"get",""),e===rp?n:n[e]}};function M_(n){const e=t=>{n.exposed=t||{}};return{attrs:new Proxy(n.attrs,y_),slots:n.slots,emit:n.emit,expose:e}}function Wa(n){return n.exposed?n.exposeProxy||(n.exposeProxy=new Proxy(yh(lu(n.exposed)),{get(e,t){if(t in e)return e[t];if(t in ks)return ks[t](n)},has(e,t){return t in e||t in ks}})):n.proxy}function S_(n){return qe(n)&&"__vccOpts"in n}const Fe=(n,e)=>lg(n,e,js);function E_(n,e,t){try{_a(-1);const i=arguments.length;return i===2?ut(e)&&!ze(e)?Ys(e)?ct(n,null,[e]):ct(n,e):ct(n,null,e):(i>3?t=Array.prototype.slice.call(arguments,2):i===3&&Ys(t)&&(t=[t]),ct(n,e,t))}finally{_a(1)}}const b_="3.5.47";/**
* @vue/runtime-dom v3.5.47
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/let ic;const uf=typeof window!="undefined"&&window.trustedTypes;if(uf)try{ic=uf.createPolicy("vue",{createHTML:n=>n})}catch{}const sp=ic?n=>ic.createHTML(n):n=>n,T_="http://www.w3.org/2000/svg",w_="http://www.w3.org/1998/Math/MathML",pi=typeof document!="undefined"?document:null,ff=pi&&pi.createElement("template"),A_={insert:(n,e,t)=>{e.insertBefore(n,t||null)},remove:n=>{const e=n.parentNode;e&&e.removeChild(n)},createElement:(n,e,t,i)=>{const r=e==="svg"?pi.createElementNS(T_,n):e==="mathml"?pi.createElementNS(w_,n):t?pi.createElement(n,{is:t}):pi.createElement(n);return n==="select"&&i&&i.multiple!=null&&r.setAttribute("multiple",i.multiple),r},createText:n=>pi.createTextNode(n),createComment:n=>pi.createComment(n),setText:(n,e)=>{n.nodeValue=e},setElementText:(n,e)=>{n.textContent=e},parentNode:n=>n.parentNode,nextSibling:n=>n.nextSibling,querySelector:n=>pi.querySelector(n),setScopeId(n,e){n.setAttribute(e,"")},insertStaticContent(n,e,t,i,r,s){const o=t?t.previousSibling:e.lastChild;if(r&&(r===s||r.nextSibling))for(;e.insertBefore(r.cloneNode(!0),t),!(r===s||!(r=r.nextSibling)););else{ff.innerHTML=sp(i==="svg"?`<svg>${n}</svg>`:i==="mathml"?`<math>${n}</math>`:n);const a=ff.content;if(i==="svg"||i==="mathml"){const l=a.firstChild;for(;l.firstChild;)a.appendChild(l.firstChild);a.removeChild(l)}e.insertBefore(a,t)}return[o?o.nextSibling:e.firstChild,t?t.previousSibling:e.lastChild]}},Ai="transition",vs="animation",Zs=Symbol("_vtc"),op={name:String,type:String,css:{type:Boolean,default:!0},duration:[String,Number,Object],enterFromClass:String,enterActiveClass:String,enterToClass:String,appearFromClass:String,appearActiveClass:String,appearToClass:String,leaveFromClass:String,leaveActiveClass:String,leaveToClass:String},C_=Rt({},Ph,op),R_=n=>(n.displayName="Transition",n.props=C_,n),ap=R_((n,{slots:e})=>E_(wg,P_(n),e)),Ji=(n,e=[])=>{ze(n)?n.forEach(t=>t(...e)):n&&n(...e)},df=n=>n?ze(n)?n.some(e=>e.length>1):n.length>1:!1;function P_(n){const e={};for(const T in n)T in op||(e[T]=n[T]);if(n.css===!1)return e;const{name:t="v",type:i,duration:r,enterFromClass:s=`${t}-enter-from`,enterActiveClass:o=`${t}-enter-active`,enterToClass:a=`${t}-enter-to`,appearFromClass:l=s,appearActiveClass:c=o,appearToClass:u=a,leaveFromClass:f=`${t}-leave-from`,leaveActiveClass:d=`${t}-leave-active`,leaveToClass:m=`${t}-leave-to`}=n,g=L_(r),_=g&&g[0],p=g&&g[1],{onBeforeEnter:h,onEnter:y,onEnterCancelled:M,onLeave:S,onLeaveCancelled:D,onBeforeAppear:L=h,onAppear:R=y,onAppearCancelled:P=M}=e,E=(T,F,O,G)=>{T._enterResolve=void 0,T._enterCancelled=G,Qi(T,F?u:a),Qi(T,F?c:o),O&&O()},v=(T,F)=>{T._leaveResolve=void 0,T._isLeaving=!1,Qi(T,f),Qi(T,m),Qi(T,d),F&&F()},U=T=>(F,O)=>{const G=T?R:y,k=()=>{F._enterResolve===k&&E(F,T,O)};F._enterResolve=k,Ji(G,[F,k]),hf(()=>{Qi(F,T?l:s),F._enterResolve===k&&(ai(F,T?u:a),df(G)||pf(F,i,_,k))})};return Rt(e,{onBeforeEnter(T){Ji(h,[T]),ai(T,s),ai(T,o)},onBeforeAppear(T){Ji(L,[T]),ai(T,l),ai(T,c)},onEnter:U(!1),onAppear:U(!0),onLeave(T,F){T._isLeaving=!0;const O=()=>{T._leaveResolve===O&&v(T,F)};T._leaveResolve=O,ai(T,f),T._enterCancelled?(ai(T,d),_f(T)):(_f(T),ai(T,d)),hf(()=>{T._leaveResolve===O&&(Qi(T,f),ai(T,m),df(S)||pf(T,i,p,O))}),Ji(S,[T,O])},onEnterCancelled(T){E(T,!1,void 0,!0),Ji(M,[T])},onAppearCancelled(T){E(T,!0,void 0,!0),Ji(P,[T])},onLeaveCancelled(T){v(T),Ji(D,[T])}})}function L_(n){if(n==null)return null;if(ut(n))return[fl(n.enter),fl(n.leave)];{const e=fl(n);return[e,e]}}function fl(n){return Am(n)}function ai(n,e){e.split(/\s+/).forEach(t=>t&&n.classList.add(t)),(n[Zs]||(n[Zs]=new Set)).add(e)}function Qi(n,e){e.split(/\s+/).forEach(i=>i&&n.classList.remove(i));const t=n[Zs];t&&(t.delete(e),t.size||(n[Zs]=void 0))}function hf(n){requestAnimationFrame(()=>{requestAnimationFrame(n)})}let D_=0;function pf(n,e,t,i){const r=n._endId=++D_,s=()=>{r===n._endId&&i()};if(t!=null)return setTimeout(s,t);const{type:o,timeout:a,propCount:l}=U_(n,e);if(!o)return i();const c=o+"end";let u=0;const f=()=>{n.removeEventListener(c,d),s()},d=m=>{m.target===n&&++u>=l&&f()};setTimeout(()=>{u<l&&f()},a+1),n.addEventListener(c,d)}function U_(n,e){const t=window.getComputedStyle(n),i=g=>(t[g]||"").split(", "),r=i(`${Ai}Delay`),s=i(`${Ai}Duration`),o=mf(r,s),a=i(`${vs}Delay`),l=i(`${vs}Duration`),c=mf(a,l);let u=null,f=0,d=0;e===Ai?o>0&&(u=Ai,f=o,d=s.length):e===vs?c>0&&(u=vs,f=c,d=l.length):(f=Math.max(o,c),u=f>0?o>c?Ai:vs:null,d=u?u===Ai?s.length:l.length:0);const m=u===Ai&&/\b(?:transform|all)(?:,|$)/.test(i(`${Ai}Property`).toString());return{type:u,timeout:f,propCount:d,hasTransform:m}}function mf(n,e){for(;n.length<e.length;)n=n.concat(n);return Math.max(...e.map((t,i)=>gf(t)+gf(n[i])))}function gf(n){return n==="auto"?0:Number(n.slice(0,-1).replace(",","."))*1e3}function _f(n){return(n?n.ownerDocument:document).body.offsetHeight}function I_(n,e,t){const i=n[Zs];i&&(e=(e?[e,...i]:[...i]).join(" ")),e==null?n.removeAttribute("class"):t?n.setAttribute("class",e):n.className=e}const ya=Symbol("_vod"),lp=Symbol("_vsh"),F_={name:"show",beforeMount(n,{value:e},{transition:t}){n[ya]=n.style.display==="none"?"":n.style.display,t&&e?t.beforeEnter(n):xs(n,e)},mounted(n,{value:e},{transition:t}){t&&e&&t.enter(n)},updated(n,{value:e,oldValue:t},{transition:i}){!e!=!t&&(i?e?(i.beforeEnter(n),xs(n,!0),i.enter(n)):i.leave(n,()=>{xs(n,!1)}):xs(n,e))},beforeUnmount(n,{value:e}){xs(n,e)}};function xs(n,e){n.style.display=e?n[ya]:"none",n[lp]=!e}const N_=Symbol(""),O_=/(?:^|;)\s*display\s*:/;function B_(n,e,t){const i=n.style,r=Mt(t);let s=!1;if(t&&!r){if(e)if(Mt(e))for(const o of e.split(";")){const a=o.slice(0,o.indexOf(":")).trim();t[a]==null&&Ls(i,a,"")}else for(const o in e)t[o]==null&&Ls(i,o,"");for(const o in t){o==="display"&&(s=!0);const a=t[o];a!=null?z_(n,o,!Mt(e)&&e?e[o]:void 0,a)||Ls(i,o,a):Ls(i,o,"")}}else if(r){if(e!==t){const o=i[N_];o&&(t+=";"+o),i.cssText=t,s=O_.test(t)}}else e&&n.removeAttribute("style");ya in n&&((!r||e!==t)&&(n[ya]=s?i.display:""),n[lp]&&(i.display="none"))}const bo=/\s*!important$/;function Ls(n,e,t){if(ze(t))t.forEach(i=>Ls(n,e,i));else if(t==null&&(t=""),e.startsWith("--"))bo.test(t)?n.setProperty(e,t.replace(bo,""),"important"):n.setProperty(e,t);else{const i=k_(n,e);bo.test(t)?n.setProperty(Ar(i),t.replace(bo,""),"important"):n[i]=t}}const vf=["Webkit","Moz","ms"],dl={};function k_(n,e){const t=dl[e];if(t)return t;let i=$n(e);if(i!=="filter"&&i in n)return dl[e]=i;i=Jd(i);for(let r=0;r<vf.length;r++){const s=vf[r]+i;if(s in n)return dl[e]=s}return e}function z_(n,e,t,i){return n.tagName==="TEXTAREA"&&(e==="width"||e==="height")&&Mt(i)&&t===i}const xf="http://www.w3.org/1999/xlink";function yf(n,e,t,i,r,s=Um(e)){i&&e.startsWith("xlink:")?t==null?n.removeAttributeNS(xf,e.slice(6,e.length)):n.setAttributeNS(xf,e,t):t==null||s&&!eh(t)?n.removeAttribute(e):n.setAttribute(e,s?"":In(t)?String(t):t)}function Mf(n,e,t,i,r){if(e==="innerHTML"||e==="textContent"){t!=null&&(n[e]=e==="innerHTML"?sp(t):t);return}const s=n.tagName;if(e==="value"&&s!=="PROGRESS"&&!s.includes("-")){const a=s==="OPTION"?n.getAttribute("value")||"":n.value,l=t==null?n.type==="checkbox"?"on":"":String(t);(a!==l||!("_value"in n))&&(n.value=l),t==null&&n.removeAttribute(e),n._value=t;return}let o=!1;if(t===""||t==null){const a=typeof n[e];a==="boolean"?t=eh(t):t==null&&a==="string"?(t="",o=!0):a==="number"&&(t=0,o=!0)}try{n[e]=t}catch{}o&&n.removeAttribute(r||e)}function H_(n,e,t,i){n.addEventListener(e,t,i)}function V_(n,e,t,i){n.removeEventListener(e,t,i)}const Sf=Symbol("_vei");function G_(n,e,t,i,r=null){const s=n[Sf]||(n[Sf]={}),o=s[e];if(i&&o)o.value=i;else{const[a,l]=X_(e);if(i){const c=s[e]=K_(i,r);H_(n,a,c,l)}else o&&(V_(n,a,o,l),s[e]=void 0)}}const W_=/(Once|Passive|Capture)$/,$_=/^on:?(?:Once|Passive|Capture)$/;function X_(n){let e,t;for(;(t=n.match(W_))&&!$_.test(n);)e||(e={}),n=n.slice(0,n.length-t[1].length),e[t[1].toLowerCase()]=!0;return[n[2]===":"?n.slice(3):Ar(n.slice(2)),e]}let hl=0;const q_=Promise.resolve(),Y_=()=>hl||(q_.then(()=>hl=0),hl=Date.now());function K_(n,e){const t=i=>{if(!i._vts)i._vts=Date.now();else if(i._vts<=t.attached)return;const r=t.value;if(ze(r)){const s=i.stopImmediatePropagation;i.stopImmediatePropagation=()=>{s.call(i),i._stopped=!0};const o=r.slice(),a=[i];for(let l=0;l<o.length&&!i._stopped;l++){const c=o[l];c&&Nn(c,e,5,a)}}else Nn(r,e,5,[i])};return t.value=n,t.attached=Y_(),t}const Ef=n=>n.charCodeAt(0)===111&&n.charCodeAt(1)===110&&n.charCodeAt(2)>96&&n.charCodeAt(2)<123,j_=(n,e,t,i,r,s)=>{const o=r==="svg";e==="class"?I_(n,i,o):e==="style"?B_(n,t,i):Ca(e)?Ra(e)||G_(n,e,t,i,s):(e[0]==="."?(e=e.slice(1),!0):e[0]==="^"?(e=e.slice(1),!1):Z_(n,e,i,o))?(Mf(n,e,i),!n.tagName.includes("-")&&(e==="value"||e==="checked"||e==="selected")&&yf(n,e,i,o,s,e!=="value")):n._isVueCE&&(J_(n,e)||n._def.__asyncLoader&&(/[A-Z]/.test(e)||!Mt(i)))?Mf(n,$n(e),i,s,e):(e==="true-value"?n._trueValue=i:e==="false-value"&&(n._falseValue=i),yf(n,e,i,o))};function Z_(n,e,t,i){if(i)return!!(e==="innerHTML"||e==="textContent"||e in n&&Ef(e)&&qe(t));if(e==="spellcheck"||e==="draggable"||e==="translate"||e==="autocorrect"||e==="sandbox"&&n.tagName==="IFRAME"||e==="form"||e==="list"&&n.tagName==="INPUT"||e==="type"&&n.tagName==="TEXTAREA")return!1;if(e==="width"||e==="height"){const r=n.tagName;if(r==="IMG"||r==="VIDEO"||r==="CANVAS"||r==="SOURCE")return!1}return Ef(e)&&Mt(t)?!1:e in n}function J_(n,e){const t=n._def.props;if(!t)return!1;const i=$n(e);return Array.isArray(t)?t.some(r=>$n(r)===i):Object.keys(t).some(r=>$n(r)===i)}const Q_=["ctrl","shift","alt","meta"],ev={stop:n=>n.stopPropagation(),prevent:n=>n.preventDefault(),self:n=>n.target!==n.currentTarget,ctrl:n=>!n.ctrlKey,shift:n=>!n.shiftKey,alt:n=>!n.altKey,meta:n=>!n.metaKey,left:n=>"button"in n&&n.button!==0,middle:n=>"button"in n&&n.button!==1,right:n=>"button"in n&&n.button!==2,exact:(n,e)=>Q_.some(t=>n[`${t}Key`]&&!e.includes(t))},tv=(n,e)=>{if(!n)return n;const t=n._withMods||(n._withMods={}),i=e.join(".");return t[i]||(t[i]=((r,...s)=>{for(let o=0;o<e.length;o++){const a=ev[e[o]];if(a&&a(r,e))return}return n(r,...s)}))},nv=Rt({patchProp:j_},A_);let bf;function iv(){return bf||(bf=o_(nv))}const rv=((...n)=>{const e=iv().createApp(...n),{mount:t}=e;return e.mount=i=>{const r=ov(i);if(!r)return;const s=e._component;!qe(s)&&!s.render&&!s.template&&(s.template=r.innerHTML),r.nodeType===1&&(r.textContent="");const o=t(r,!1,sv(r));return r instanceof Element&&(r.removeAttribute("v-cloak"),r.setAttribute("data-v-app","")),o},e});function sv(n){if(n instanceof SVGElement)return"svg";if(typeof MathMLElement=="function"&&n instanceof MathMLElement)return"mathml"}function ov(n){return Mt(n)?document.querySelector(n):n}/*!
 * pinia v2.3.1
 * (c) 2025 Eduardo San Martin Morote
 * @license MIT
 */let cp;const $a=n=>cp=n,up=Symbol();function rc(n){return n&&typeof n=="object"&&Object.prototype.toString.call(n)==="[object Object]"&&typeof n.toJSON!="function"}var Hs;(function(n){n.direct="direct",n.patchObject="patch object",n.patchFunction="patch function"})(Hs||(Hs={}));function av(){const n=ih(!0),e=n.run(()=>Oe({}));let t=[],i=[];const r=lu({install(s){$a(r),r._a=s,s.provide(up,r),s.config.globalProperties.$pinia=r,i.forEach(o=>t.push(o)),i=[]},use(s){return this._a?t.push(s):i.push(s),this},_p:t,_a:null,_e:n,_s:new Map,state:e});return r}const fp=()=>{};function Tf(n,e,t,i=fp){n.push(e);const r=()=>{const s=n.indexOf(e);s>-1&&(n.splice(s,1),i())};return!t&&tu()&&rh(r),r}function Lr(n,...e){n.slice().forEach(t=>{t(...e)})}const lv=n=>n(),wf=Symbol(),pl=Symbol();function sc(n,e){n instanceof Map&&e instanceof Map?e.forEach((t,i)=>n.set(i,t)):n instanceof Set&&e instanceof Set&&e.forEach(n.add,n);for(const t in e){if(!e.hasOwnProperty(t))continue;const i=e[t],r=n[t];rc(r)&&rc(i)&&n.hasOwnProperty(t)&&!St(i)&&!qn(i)?n[t]=sc(r,i):n[t]=i}return n}const cv=Symbol();function uv(n){return!rc(n)||!n.hasOwnProperty(cv)}const{assign:Fi}=Object;function fv(n){return!!(St(n)&&n.effect)}function dv(n,e,t,i){const{state:r,actions:s,getters:o}=e,a=t.state.value[n];let l;function c(){a||(t.state.value[n]=r?r():{});const u=rg(t.state.value[n]);return Fi(u,s,Object.keys(o||{}).reduce((f,d)=>(f[d]=lu(Fe(()=>{$a(t);const m=t._s.get(n);return o[d].call(m,m)})),f),{}))}return l=dp(n,c,e,t,i,!0),l}function dp(n,e,t={},i,r,s){let o;const a=Fi({actions:{}},t),l={deep:!0};let c,u,f=[],d=[],m;const g=i.state.value[n];!s&&!g&&(i.state.value[n]={});let _;function p(P){let E;c=u=!1,typeof P=="function"?(P(i.state.value[n]),E={type:Hs.patchFunction,storeId:n,events:m}):(sc(i.state.value[n],P),E={type:Hs.patchObject,payload:P,storeId:n,events:m});const v=_=Symbol();Mr().then(()=>{_===v&&(c=!0)}),u=!0,Lr(f,E,i.state.value[n])}const h=s?function(){const{state:E}=t,v=E?E():{};this.$patch(U=>{Fi(U,v)})}:fp;function y(){o.stop(),f=[],d=[],i._s.delete(n)}const M=(P,E="")=>{if(wf in P)return P[pl]=E,P;const v=function(){$a(i);const U=Array.from(arguments),T=[],F=[];function O(K){T.push(K)}function G(K){F.push(K)}Lr(d,{args:U,name:v[pl],store:D,after:O,onError:G});let k;try{k=P.apply(this&&this.$id===n?this:D,U)}catch(K){throw Lr(F,K),K}return k instanceof Promise?k.then(K=>(Lr(T,K),K)).catch(K=>(Lr(F,K),Promise.reject(K))):(Lr(T,k),k)};return v[wf]=!0,v[pl]=E,v},S={_p:i,$id:n,$onAction:Tf.bind(null,d),$patch:p,$reset:h,$subscribe(P,E={}){const v=Tf(f,P,E.detached,()=>U()),U=o.run(()=>Ot(()=>i.state.value[n],T=>{(E.flush==="sync"?u:c)&&P({storeId:n,type:Hs.direct,events:m},T)},Fi({},l,E)));return v},$dispose:y},D=Fa(S);i._s.set(n,D);const R=(i._a&&i._a.runWithContext||lv)(()=>i._e.run(()=>(o=ih()).run(()=>e({action:M}))));for(const P in R){const E=R[P];if(St(E)&&!fv(E)||qn(E))s||(g&&uv(E)&&(St(E)?E.value=g[P]:sc(E,g[P])),i.state.value[n][P]=E);else if(typeof E=="function"){const v=M(E,P);R[P]=v,a.actions[P]=E}}return Fi(D,R),Fi(tt(D),R),Object.defineProperty(D,"$state",{get:()=>i.state.value[n],set:P=>{p(E=>{Fi(E,P)})}}),i._p.forEach(P=>{Fi(D,o.run(()=>P({store:D,app:i._a,pinia:i,options:a})))}),g&&s&&t.hydrate&&t.hydrate(D.$state,g),c=!0,u=!0,D}/*! #__NO_SIDE_EFFECTS__ */function hv(n,e,t){let i,r;const s=typeof e=="function";i=n,r=s?t:e;function o(a,l){const c=_g();return a=a||(c?Ns(up,null):null),a&&$a(a),a=cp,a._s.has(i)||(s?dp(i,e,r,a):dv(i,r,a)),a._s.get(i)}return o.$id=i,o}const Ct={dust:{start:3,perTurn:2,max:8},hand:{max:5},score:{sameHueMultiplier:2,displayScale:2,floor:0},seal:{turns:2},particles:{burstPerPlace:28,maxAlive:240,lifetimeMs:780},shaders:{flowSpeed:.7},tween:{flipMs:420,placeMs:320},ai:{lookaheadSamples:8,simTopK:5,simNoise:.35,taskWeight:3}};function pv(n){const e=[];for(let t=0;t<n;t+=1){const i=[];for(let r=0;r<n;r+=1)i.push({star:null,sealedUntilPlayerTurn:0});e.push(i)}return e}function hp(n,e,t){return e>=0&&t>=0&&e<n.size&&t<n.size}function On(n,e,t){var r;if(!hp(n,e,t))return null;const i=n.board[e];return i&&(r=i[t])!=null?r:null}function mv(n,e,t){const i=On(n,e,t);return i!==null&&n.turn<i.sealedUntilPlayerTurn}function oc(n,e,t){const i=On(n,e,t);return i!==null&&i.star===null&&!mv(n,e,t)}function gt(n,e,t){const i=On(n,e,t);return i===null?null:i.star}function pp(n,e,t){return[{row:e-1,col:t},{row:e,col:t+1},{row:e+1,col:t},{row:e,col:t-1}].filter(r=>hp(n,r.row,r.col))}function mp(n){const e=[];for(let t=0;t<n.size;t+=1)for(let i=0;i<n.size;i+=1)e.push({row:t,col:i});return e}function gp(n,e){const t=On(n,e.row,e.col);t!==null&&(t.star=e)}function gv(n,e,t){const i=On(n,e,t);if(i===null||i.star===null)return null;const r=i.star;return i.star=null,r}function _v(n,e,t){const i=On(n,e,t);i!==null&&(i.sealedUntilPlayerTurn=n.turn+Ct.seal.turns)}const vv=[{kind:"star",id:"s-dawn-a",name:"曦光·启明",hue:"dawn",lum:2,ports:{up:!0,right:!0,down:!0,left:!1},desc:"三向接口，适合做主轴。可花 2 星尘激活被动「延展」。",passive:"extendReach",passiveCost:2},{kind:"star",id:"s-dawn-b",name:"曦光·折辉",hue:"dawn",lum:1,ports:{up:!1,right:!0,down:!0,left:!1},desc:"低费连接点。"},{kind:"star",id:"s-dawn-c",name:"曦光·穹顶",hue:"dawn",lum:3,ports:{up:!0,right:!1,down:!0,left:!0},desc:"高光度三向枢纽。"},{kind:"star",id:"s-dawn-d",name:"曦光·侧向",hue:"dawn",lum:2,ports:{up:!0,right:!1,down:!1,left:!0},desc:"沿横向延展。"},{kind:"star",id:"s-dawn-e",name:"曦光·双生",hue:"dawn",lum:1,ports:{up:!1,right:!0,down:!1,left:!0},desc:"便宜的横向桥。"},{kind:"star",id:"s-tide-a",name:"潮汐·回流",hue:"tide",lum:2,ports:{up:!1,right:!0,down:!0,left:!0},desc:"三向接口，适合做环。可花 2 星尘激活被动「连抽」。",passive:"linkDraw",passiveCost:2},{kind:"star",id:"s-tide-b",name:"潮汐·涌动",hue:"tide",lum:1,ports:{up:!0,right:!1,down:!0,left:!1},desc:"纵向连接。"},{kind:"star",id:"s-tide-c",name:"潮汐·深蓝",hue:"tide",lum:3,ports:{up:!1,right:!0,down:!0,left:!0},desc:"高光度三向星。"},{kind:"star",id:"s-tide-d",name:"潮汐·斜坡",hue:"tide",lum:2,ports:{up:!0,right:!0,down:!1,left:!1},desc:"向右上延伸。"},{kind:"star",id:"s-tide-e",name:"潮汐·余波",hue:"tide",lum:1,ports:{up:!1,right:!1,down:!0,left:!0},desc:"低费角落星。"},{kind:"star",id:"s-shade-a",name:"幽影·斜切",hue:"shade",lum:3,ports:{up:!0,right:!0,down:!1,left:!1},desc:"高光度拐角。"},{kind:"star",id:"s-shade-b",name:"幽影·夜幕",hue:"shade",lum:2,ports:{up:!0,right:!1,down:!0,left:!0},desc:"三向接口。"},{kind:"star",id:"s-shade-c",name:"幽影·回响",hue:"shade",lum:1,ports:{up:!1,right:!0,down:!1,left:!0},desc:"横向串联。"},{kind:"star",id:"s-shade-void",name:"幽影·孤星",hue:"shade",lum:1,ports:{up:!1,right:!1,down:!1,left:!1},desc:"四面闭合，仅用于占位与任务凑数。"}],xv=[{kind:"spell",id:"sp-refract-a",name:"折射",spell:"refract",cost:2,desc:"将一枚己方星的色相改为另一种。"},{kind:"spell",id:"sp-pull-a",name:"牵引",spell:"pull",cost:2,desc:"将一枚己方星滑到相邻空格，立即结算收益。"},{kind:"spell",id:"sp-flare-a",name:"辉耀",spell:"flare",cost:3,desc:"己方星光度 +1（上限 3）。"},{kind:"spell",id:"sp-seal-a",name:"封锁",spell:"seal",cost:3,desc:"封锁空格 2 个玩家回合，双方均不可用。"},{kind:"spell",id:"sp-bridge-a",name:"星桥",spell:"bridge",cost:4,desc:"开启己方星的一条闭合接口。"},{kind:"spell",id:"sp-refract-b",name:"折射·回流",spell:"refract",cost:2,desc:"将一枚己方星的色相改为另一种（第二张）。"},{kind:"spell",id:"sp-extend-a",name:"延伸星轨",spell:"extend",cost:2,desc:"开启一枚己方星的一条闭合接口，延展连通。"},{kind:"spell",id:"sp-gravity-a",name:"引力加成",spell:"gravity",cost:3,desc:"一枚己方星所在的 ≥2 连通块，全体光度 +1（上限 3）。"},{kind:"spell",id:"sp-cut-a",name:"断轨",spell:"cut",cost:3,desc:"关闭一枚敌方星的一条接口，切断其连线（纯干扰，不掉分）。"},{kind:"spell",id:"sp-draw-a",name:"连通抽牌",spell:"draw",cost:2,desc:"指定一枚处于 ≥2 连通块的己方星，抽 1 张牌。"}],_p=[...vv,...xv],yv=new Map(_p.map(n=>[n.id,n]));function Xt(n){var e;return(e=yv.get(n))!=null?e:null}const vi=["up","right","down","left"],us={up:{row:-1,col:0},right:{row:0,col:1},down:{row:1,col:0},left:{row:0,col:-1}},Mv={up:"down",right:"left",down:"up",left:"right"};function vp(n,e,t){return n.faction===e.faction&&n.ports[t]&&e.ports[Mv[t]]}function ar(n,e,t,i){const r=us[i],s=gt(n,e+r.row,t+r.col),o=gt(n,e,t);return s===null||o===null?null:vp(o,s,i)?s:null}function Xi(n,e,t){const i=gt(n,e,t);if(i===null)return[];const r=i.faction,s=new Set,o=[],a=[{row:e,col:t}];for(;a.length>0;){const l=a.shift(),c=gt(n,l.row,l.col);if(!(c===null||c.faction!==r||s.has(c.uid))){s.add(c.uid),o.push(c);for(const u of vi){const f=us[u],d=l.row+f.row,m=l.col+f.col,g=gt(n,d,m);g===null||g.faction!==r||s.has(g.uid)||vp(c,g,u)&&a.push({row:d,col:m})}}}return o}function Oi(n,e){const t=new Set,i=[];for(let r=0;r<n.size;r+=1)for(let s=0;s<n.size;s+=1){const o=gt(n,r,s);if(o===null||o.faction!==e||t.has(o.uid))continue;const a=Xi(n,r,s);a.forEach(l=>t.add(l.uid)),i.push(a)}return i}function Sv(n){const e=n.length;if(e===0)return 0;let t=0;for(const s of n)t+=s.lum;const i=n[0],r=e>1&&n.every(s=>s.hue===i.hue);return t*(e+1)*(r?Ct.score.sameHueMultiplier:1)}function Ev(n){return n.map(e=>e.uid).sort().join("|")}function bv(n,e){const t=new Map;for(const i of e){const r=`${i.row},${i.col}`;t.set(r,i);for(const s of pp(n,i.row,i.col))t.set(`${s.row},${s.col}`,s)}return Array.from(t.values())}function ac(n){let e=n.seed+n.rngCursor>>>0|0;e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,n.rngCursor=n.rngCursor+1>>>0,((t^t>>>14)>>>0)/4294967296}function pu(n,e,t){return t<e?e:e+Math.floor(ac(n)*(t-e+1))}function mu(n,e){const t=n.slice();for(let i=t.length-1;i>0;i-=1){const r=pu(e,0,i),s=t[i];t[i]=t[r],t[r]=s}return t}function Af(n,e){return n[pu(e,0,n.length-1)]}function Tv(n,e){const t=[];for(const i of mp(n)){const r=gt(n,i.row,i.col);r!==null&&r.faction===e&&t.push(r)}return t}function wv(n,e,t,i){const r=gt(n,e,t),s=gt(n,e+1,t),o=gt(n,e,t+1),a=gt(n,e+1,t+1);return r!==null&&s!==null&&o!==null&&a!==null&&r.faction===i&&s.faction===i&&o.faction===i&&a.faction===i}const xp=[{id:"line3",title:"同色三连",detail:"3 枚同色星沿直线直接连通",check:(n,e)=>{for(const t of Oi(n,e))for(const i of t)for(const r of["right","down"]){const s=ar(n,i.row,i.col,r);if(s===null||s.hue!==i.hue)continue;const o=us[r],a=ar(n,s.row+o.row,s.col+o.col,r);if(a!==null&&a.hue===i.hue)return!0}return!1}},{id:"square4",title:"四星回环",detail:"2×2 四格同阵营且处于同一连通块",check:(n,e)=>{for(let t=0;t<n.size-1;t+=1)for(let i=0;i<n.size-1;i+=1){if(!wv(n,t,i,e))continue;const r=Xi(n,t,i),s=new Set(r.map(a=>a.uid));if([gt(n,t,i),gt(n,t+1,i),gt(n,t,i+1),gt(n,t+1,i+1)].every(a=>a!==null&&s.has(a.uid)))return!0}return!1}},{id:"hub",title:"枢纽",detail:"一枚星同时连通上下左右四枚己方星",check:(n,e)=>{for(const t of Tv(n,e)){const i=ar(n,t.row,t.col,"up"),r=ar(n,t.row,t.col,"right"),s=ar(n,t.row,t.col,"down"),o=ar(n,t.row,t.col,"left");if(i!==null&&r!==null&&s!==null&&o!==null)return!0}return!1}},{id:"bright",title:"高光星座",detail:"单个连通块光度总和 ≥ 8",check:(n,e)=>Oi(n,e).some(t=>t.reduce((i,r)=>i+r.lum,0)>=8)},{id:"pure",title:"纯粹之心",detail:"4 枚以上同色星处于同一连通块",check:(n,e)=>Oi(n,e).some(t=>{if(t.length<4)return!1;const i=t[0];return t.every(r=>r.hue===i.hue)})},{id:"chain5",title:"长链",detail:"单个连通块包含 5 枚以上星卡",check:(n,e)=>Oi(n,e).some(t=>t.length>=5)},{id:"twins",title:"双生",detail:"同时存在两个大小 ≥ 3 的独立连通块",check:(n,e)=>Oi(n,e).filter(t=>t.length>=3).length>=2},{id:"edge",title:"边缘之光",detail:"一个 ≥3 的连通块中至少有一枚星位于棋盘边缘",check:(n,e)=>Oi(n,e).some(t=>t.length>=3&&t.some(i=>i.row===0||i.col===0||i.row===n.size-1||i.col===n.size-1))}];function yp(n){var e;return(e=xp.find(t=>t.id===n))!=null?e:null}function Cf(n,e,t){const i=xp.map(r=>r.id);return mu(i,n).slice(0,t)}function Js(n,e){const t=n[e],i=[];for(const r of t.tasks){if(t.completed.includes(r))continue;const s=yp(r);s!==null&&s.check(n,e)&&(t.completed.push(r),i.push(r))}return i}const Mp=["dawn","tide","shade"];function Bt(n,e){return n[e]}function wi(n,e,t){var i;return(i=Bt(n,e).hand.find(r=>r.uid===t))!=null?i:null}function ao(n,e){return n.phase===e}function Hi(n,e,t,i,r){n.log.push({turn:n.turn,faction:e,type:t,detail:i,delta2:r})}function gu(n,e,t){const i=new Map;for(const r of t){const s=On(n,r.row,r.col);if(s===null||s.star===null||s.star.faction!==e)continue;const o=Xi(n,r.row,r.col);i.set(Ev(o),o)}return i}function Rf(n){let e=0;return n.forEach(t=>{e+=Sv(t)}),e}function Sp(n,e,t,i){const r=gu(n,e,i),s=Rf(r)-Rf(t),o=Bt(n,e),a=Math.max(Ct.score.floor,o.resonance2+s),l=a-o.resonance2;return o.resonance2=a,l}function lo(n,e){var i;const t=Bt(n,e);if(t.deck.length===0){if(t.discard.length===0)return null;t.deck=mu(t.discard,n),t.discard=[]}return(i=t.deck.pop())!=null?i:null}function lc(n,e){const t=Bt(n,e);for(;t.hand.length<Ct.hand.max;){const i=lo(n,e);if(i===null)break;t.hand.push(i)}}function Xa(n,e,t){const i=Bt(n,e),r=i.hand.findIndex(o=>o.uid===t),s=i.hand[r];return i.hand.splice(r,1),i.discard.push(s),s}function Sr(n,e,t,i,r){if(!ao(n,e)||n.mainUsed)return!1;const s=wi(n,e,t);if(s===null)return!1;const o=Xt(s.defId);return o===null||o.kind!=="star"||Bt(n,e).dust<o.lum?!1:oc(n,i,r)}function Qs(n,e,t,i,r){if(!Sr(n,e,t,i,r))return{ok:!1,reason:"无法放置：检查星尘、手牌与目标格",delta2:0};const s=wi(n,e,t),o=Xt(s.defId);if(o===null||o.kind!=="star")return{ok:!1,reason:"卡牌定义缺失",delta2:0};const a=gu(n,e,[{row:i,col:r}]);Xa(n,e,t),Bt(n,e).dust-=o.lum;const l=o.passive!==void 0&&s.passiveActive===!0,c={uid:s.uid,defId:s.defId,faction:e,row:i,col:r,hue:o.hue,lum:o.lum,ports:{...o.ports},passiveActive:l};gp(n,c);const u=Sp(n,e,a,[{row:i,col:r}]);if(n.mainUsed=!0,Js(n,e),Hi(n,e,"place",`放置 ${o.name} 于 (${i+1},${r+1})`,u),l){if(o.passive==="extendReach"){for(const f of vi)if(!c.ports[f]){c.ports[f]=!0;break}Hi(n,e,"spell",`被动·延展：${o.name} 开启一条接口`,0)}else if(o.passive==="linkDraw"&&Xi(n,i,r).length>=2){const f=lo(n,e);f!==null&&Bt(n,e).hand.push(f),Hi(n,e,"spell",`被动·连抽：${o.name} 连通成型，抽 1 张`,0)}}return qa(n),{ok:!0,reason:"",delta2:u}}function Av(n,e){return n.row===e.row&&n.col===e.col&&n.edge===e.edge&&n.hue===e.hue}function Mi(n,e,t){var l;const i=wi(n,e,t);if(i===null)return[];const r=Xt(i.defId);if(r===null||r.kind!=="spell")return[];const s=[],o=[],a=[];for(let c=0;c<n.size;c+=1)for(let u=0;u<n.size;u+=1){const f=(l=On(n,c,u))==null?void 0:l.star;f!=null&&(f.faction===e?o.push({star:f,coord:{row:c,col:u}}):a.push({star:f,coord:{row:c,col:u}}))}if(r.spell==="seal")for(let c=0;c<n.size;c+=1)for(let u=0;u<n.size;u+=1)oc(n,c,u)&&s.push({row:c,col:u});else if(r.spell==="flare")for(const c of o)c.star.lum<3&&s.push({row:c.coord.row,col:c.coord.col});else if(r.spell==="bridge")for(const c of o)for(const u of vi)c.star.ports[u]||s.push({row:c.coord.row,col:c.coord.col,edge:u});else if(r.spell==="pull")for(const c of o)for(const u of vi){const f=us[u],d=c.coord.row+f.row,m=c.coord.col+f.col;oc(n,d,m)&&s.push({row:c.coord.row,col:c.coord.col,edge:u})}else if(r.spell==="refract")for(const c of o)for(const u of Mp)u!==c.star.hue&&s.push({row:c.coord.row,col:c.coord.col,hue:u});else if(r.spell==="extend")for(const c of o)for(const u of vi)c.star.ports[u]||s.push({row:c.coord.row,col:c.coord.col,edge:u});else if(r.spell==="gravity")for(const c of o)c.star.lum<3&&s.push({row:c.coord.row,col:c.coord.col});else if(r.spell==="cut")for(const c of a)for(const u of vi)c.star.ports[u]&&s.push({row:c.coord.row,col:c.coord.col,edge:u});else if(r.spell==="draw")for(const c of o)Xi(n,c.coord.row,c.coord.col).length>=2&&s.push({row:c.coord.row,col:c.coord.col});return s}function eo(n,e,t,i){if(!ao(n,e)||n.spellUsed)return!1;const r=wi(n,e,t);if(r===null)return!1;const s=Xt(r.defId);return s===null||s.kind!=="spell"||Bt(n,e).dust<s.cost?!1:Mi(n,e,t).some(o=>Av(o,i))}function Ma(n,e,t,i){if(!eo(n,e,t,i))return{ok:!1,reason:"星术无合法目标或星尘不足",delta2:0};const r=wi(n,e,t),s=Xt(r.defId);if(s===null||s.kind!=="spell")return{ok:!1,reason:"卡牌定义缺失",delta2:0};const o={row:i.row,col:i.col},a=s.spell==="seal"||s.spell==="cut"?new Map:gu(n,e,[o]);Xa(n,e,t),Bt(n,e).dust-=s.cost,n.spellUsed=!0;let l=[o],c="";if(s.spell==="flare"){const f=gt(n,o.row,o.col);if(f===null)return{ok:!1,reason:"目标星卡不存在",delta2:0};f.lum=Math.min(3,f.lum+1),c=`辉耀：光度提升至 ${f.lum}`}else if(s.spell==="bridge"){const f=gt(n,o.row,o.col);if(f===null||i.edge===void 0)return{ok:!1,reason:"目标星卡不存在",delta2:0};f.ports[i.edge]=!0,c=`星桥：开启 ${i.edge} 接口`}else if(s.spell==="refract"){const f=gt(n,o.row,o.col);if(f===null||i.hue===void 0)return{ok:!1,reason:"目标星卡不存在",delta2:0};f.hue=i.hue,c=`折射：色相改为 ${i.hue}`}else if(s.spell==="pull"){if(gt(n,o.row,o.col)===null||i.edge===void 0)return{ok:!1,reason:"目标星卡不存在",delta2:0};const d=us[i.edge],m={row:o.row+d.row,col:o.col+d.col},g=gv(n,o.row,o.col);if(g===null)return{ok:!1,reason:"目标星卡不存在",delta2:0};const _={uid:g.uid,defId:g.defId,faction:g.faction,row:m.row,col:m.col,hue:g.hue,lum:g.lum,ports:{...g.ports}};gp(n,_),l=bv(n,[m,o]),c=`牵引：移动至 (${m.row+1},${m.col+1})`}else if(s.spell==="seal")_v(n,o.row,o.col),c=`封锁：(${o.row+1},${o.col+1}) 封印 ${Ct.seal.turns} 回合`;else if(s.spell==="extend"){const f=gt(n,o.row,o.col);if(f===null||i.edge===void 0)return{ok:!1,reason:"目标星卡不存在",delta2:0};f.ports[i.edge]=!0,c=`延伸星轨：开启 ${i.edge} 接口`}else if(s.spell==="gravity"){if(gt(n,o.row,o.col)===null)return{ok:!1,reason:"目标星卡不存在",delta2:0};const d=Xi(n,o.row,o.col);if(d.length<2)return{ok:!1,reason:"引力加成需作用于 ≥2 的连通块",delta2:0};for(const m of d)m.lum=Math.min(3,m.lum+1);l=d.map(m=>({row:m.row,col:m.col})),c=`引力加成：${d.length} 枚星光度 +1`}else if(s.spell==="cut"){const f=gt(n,o.row,o.col);if(f===null||i.edge===void 0||f.faction===e)return{ok:!1,reason:"切断只能作用于敌方星的接口",delta2:0};f.ports[i.edge]=!1,c=`切断：敌方 ${i.edge} 接口关闭`}else if(s.spell==="draw"){if(gt(n,o.row,o.col)===null)return{ok:!1,reason:"目标星卡不存在",delta2:0};if(Xi(n,o.row,o.col).length<2)return{ok:!1,reason:"连通块不足 2 枚，无法抽牌",delta2:0};const d=lo(n,e);d!==null&&Bt(n,e).hand.push(d),c=`连通抽牌：抽取 1 张${d===null?"（牌库空）":""}`}const u=s.spell==="seal"||s.spell==="cut"?0:Sp(n,e,a,l);return Js(n,e),Hi(n,e,"spell",c,u),qa(n),{ok:!0,reason:"",delta2:u}}function Sa(n,e,t){if(!ao(n,e)||n.swapUsed||wi(n,e,t)===null)return!1;const i=Bt(n,e);return i.deck.length+i.discard.length>1}function Pf(n,e,t){var s;if(!Sa(n,e,t))return{ok:!1,reason:"本回合已弃抽，或牌库无可抽牌",delta2:0};const i=Xa(n,e,t),r=lo(n,e);return r!==null&&Bt(n,e).hand.push(r),n.swapUsed=!0,Hi(n,e,"swap",`弃抽：${i.uid} → ${(s=r==null?void 0:r.uid)!=null?s:"无"}`,0),{ok:!0,reason:"",delta2:0}}function _u(n,e,t){if(!ao(n,e)||wi(n,e,t)===null)return!1;const i=Bt(n,e);return i.dust>=1&&i.deck.length+i.discard.length>1}function Cv(n,e,t){var s;if(!_u(n,e,t))return{ok:!1,reason:"星尘不足 1 或牌库无可抽牌",delta2:0};const i=Xa(n,e,t);Bt(n,e).dust-=1;const r=lo(n,e);return r!==null&&Bt(n,e).hand.push(r),Hi(n,e,"swap",`星尘换牌：${i.uid} → ${(s=r==null?void 0:r.uid)!=null?s:"无"}（耗 1 星尘）`,0),{ok:!0,reason:"",delta2:0}}function Ea(n,e,t){var s;if(!ao(n,e))return!1;const i=wi(n,e,t);if(i===null||i.passiveActive===!0)return!1;const r=Xt(i.defId);return r===null||r.kind!=="star"||r.passive===void 0?!1:Bt(n,e).dust>=((s=r.passiveCost)!=null?s:2)}function Rv(n,e,t){var o,a;if(!Ea(n,e,t))return{ok:!1,reason:"该卡无被动、已激活，或星尘不足",delta2:0};const i=wi(n,e,t),r=Xt(i.defId),s=r!==null&&r.kind==="star"&&(o=r.passiveCost)!=null?o:2;return i.passiveActive=!0,Bt(n,e).dust-=s,Hi(n,e,"spell",`激活被动：${(a=r==null?void 0:r.name)!=null?a:"星卡"}（耗 ${s} 星尘）`,0),{ok:!0,reason:"",delta2:0}}function vu(n,e,t=!0){n.phase=e,n.mainUsed=!1,n.spellUsed=!1,n.swapUsed=!1;const i=Bt(n,e);t&&(i.dust=Math.min(Ct.dust.max,i.dust+Ct.dust.perTurn)),lc(n,e),Js(n,e),qa(n)}function qa(n){n.phase!=="over"&&(n.player.completed.length>=n.taskCount?(n.phase="over",n.winner="player",n.reason="完成全部星契任务"):n.ai.completed.length>=n.taskCount&&(n.phase="over",n.winner="ai",n.reason="对手率先完成星契任务"))}function Pv(n){var s,o;const e=[];for(let a=0;a<n.size;a+=1)for(let l=0;l<n.size;l+=1)((s=On(n,a,l))==null?void 0:s.star)!==null&&e.push({row:a,col:l});if(e.length===0)return;const t=Af(e,n),i=(o=On(n,t.row,t.col))==null?void 0:o.star;if(i==null)return;const r=Mp.filter(a=>a!==i.hue);i.hue=Af(r,n),Hi(n,"player","storm",`星尘暴改写了 (${t.row+1},${t.col+1}) 的色相`,0),Js(n,"player"),Js(n,"ai"),qa(n)}function Lv(n){if(n.phase!=="over"){if(n.turn+=1,n.turn>n.turnLimit){Dv(n);return}vu(n,"player"),n.stormEvery>0&&(n.turn-1)%n.stormEvery===0&&Pv(n)}}function Dv(n){if(n.phase==="over")return;const e=n.player,t=n.ai;e.resonance2>t.resonance2?(n.winner="player",n.reason="共鸣值领先"):e.resonance2<t.resonance2?(n.winner="ai",n.reason="共鸣值落后"):e.completed.length>t.completed.length?(n.winner="player",n.reason="同分，完成任务数领先"):e.completed.length<t.completed.length?(n.winner="ai",n.reason="同分，完成任务数落后"):(n.winner="draw",n.reason="共鸣值与任务数完全相同"),n.phase="over"}function fs(n){const e=JSON.stringify(n);return JSON.parse(e)}function Ep(n,e,t){return(e[t].completed.length-n[t].completed.length)*Ct.ai.taskWeight*4}function ts(n,e){const t=n[e],i=[];for(const r of t.hand){const s=Xt(r.defId);if(!(s===null||s.kind!=="star"||s.lum>t.dust))for(const o of mp(n)){if(!Sr(n,e,r.uid,o.row,o.col))continue;const a=fs(n),l=Qs(a,e,r.uid,o.row,o.col);l.ok&&i.push({uid:r.uid,coord:o,score:l.delta2+Ep(n,a,e)})}}return i.sort((r,s)=>s.score-r.score)}function co(n,e){const t=n[e];let i=null;for(const r of t.hand){const s=Xt(r.defId);if(!(s===null||s.kind!=="spell"||s.cost>t.dust))for(const o of Mi(n,e,r.uid)){if(!eo(n,e,r.uid,o))continue;const a=fs(n),l=Ma(a,e,r.uid,o);if(!l.ok)continue;const c=l.delta2+Ep(n,a,e);(i===null||c>i.score)&&(i={uid:r.uid,target:o,score:c})}}return i}function uo(n,e){const t=n[e];for(const i of t.hand)if(Sa(n,e,i.uid))return i.uid;return null}function Uv(n,e){var s,o,a,l,c;const t=(s=ts(n,e)[0])!=null?s:null,i=co(n,e),r=t===null&&i===null?uo(n,e):null;return{placeUid:(o=t==null?void 0:t.uid)!=null?o:null,placeCoord:(a=t==null?void 0:t.coord)!=null?a:null,spellUid:(l=i==null?void 0:i.uid)!=null?l:null,spellTarget:(c=i==null?void 0:i.target)!=null?c:null,swapUid:r}}function bp(n,e){var a,l,c;const t=ts(n,e).slice(0,Ct.ai.lookaheadSamples);let i=null;for(const u of t){const f=fs(n);if(!Qs(f,e,u.uid,u.coord.row,u.coord.col).ok)continue;const m="player";vu(f,m,!0);const g=ts(f,m)[0],_=g===void 0?0:g.score,p=u.score-_*.5;(i===null||p>i.net)&&(i={uid:u.uid,coord:u.coord,net:p})}const r=i===null?null:i,s=co(n,e),o=r===null&&s===null?uo(n,e):null;return{placeUid:(a=r==null?void 0:r.uid)!=null?a:null,placeCoord:r===null?null:{row:r.coord.row,col:r.coord.col},spellUid:(l=s==null?void 0:s.uid)!=null?l:null,spellTarget:(c=s==null?void 0:s.target)!=null?c:null,swapUid:o}}function Iv(n,e){var o,a,l,c,u,f,d;const t=ts(n,e).slice(0,Ct.ai.simTopK);let i=(o=t[0])!=null?o:null;if(t.length>1){const m=t.map(p=>Math.max(.5,p.score+Ct.ai.taskWeight)),g=m.reduce((p,h)=>p+h,0);let _=ac(n)*g;i=(a=t[t.length-1])!=null?a:null;for(let p=0;p<t.length;p+=1)if(_-=m[p],_<=0){i=(l=t[p])!=null?l:null;break}ac(n)<Ct.ai.simNoise&&(i=(c=t[pu(n,0,t.length-1)])!=null?c:null)}const r=co(n,e),s=i===null&&r===null?uo(n,e):null;return{placeUid:(u=i==null?void 0:i.uid)!=null?u:null,placeCoord:i===null?null:{row:i.coord.row,col:i.coord.col},spellUid:(f=r==null?void 0:r.uid)!=null?f:null,spellTarget:(d=r==null?void 0:r.target)!=null?d:null,swapUid:s}}function Fv(n,e){return bp(n,e)}function Nv(n,e){var a,l,c,u,f,d;const r=(l=(a=ts(n,e).map(m=>{var _,p;let g=0;for(const[h,y]of[[-1,0],[1,0],[0,-1],[0,1]]){const M=(_=n.board[m.coord.row+h])==null?void 0:_[m.coord.col+y];((p=M==null?void 0:M.star)==null?void 0:p.faction)===e&&(g+=1)}return{candidate:m,score:m.score+g*6}}).sort((m,g)=>g.score-m.score)[0])==null?void 0:a.candidate)!=null?l:null,s=co(n,e),o=r===null&&s===null?uo(n,e):null;return{placeUid:(c=r==null?void 0:r.uid)!=null?c:null,placeCoord:(u=r==null?void 0:r.coord)!=null?u:null,spellUid:(f=s==null?void 0:s.uid)!=null?f:null,spellTarget:(d=s==null?void 0:s.target)!=null?d:null,swapUid:o}}function Ov(n,e){var c,u,f,d,m;const t=n[e];let i=null,r=-1;for(const g of t.hand){const _=Xt(g.defId);if(!(_===null||_.kind!=="spell"||_.cost>t.dust)&&!(_.spell!=="cut"&&_.spell!=="seal"&&_.spell!=="pull"))for(const p of Mi(n,e,g.uid)){if(!eo(n,e,g.uid,p))continue;const h=_.spell==="cut"?3:_.spell==="seal"?2:1;h>r&&(r=h,i={uid:g.uid,target:p})}}let s=null,o=null;if(i!==null){const g=fs(n);Ma(g,e,i.uid,i.target).ok&&(s=i.uid,o=i.target)}if(s===null){const g=co(n,e);s=(c=g==null?void 0:g.uid)!=null?c:null,o=(u=g==null?void 0:g.target)!=null?u:null}const a=(f=ts(n,e)[0])!=null?f:null,l=a===null&&s===null?uo(n,e):null;return{placeUid:(d=a==null?void 0:a.uid)!=null?d:null,placeCoord:(m=a==null?void 0:a.coord)!=null?m:null,spellUid:s,spellTarget:o,swapUid:l}}const ki=[{id:"level-1",name:"观星初阶",size:4,aiKind:"defensive",turnLimit:12,taskCount:2,initialSeals:[],stormEvery:0,desc:"4×4 教学星盘，保守型 AI（一步预判，稳中求进）。先完成 2 个星契即可获胜。"},{id:"level-2",name:"潮汐回廊",size:5,aiKind:"aggressive",turnLimit:16,taskCount:3,initialSeals:[{row:1,col:1},{row:3,col:3}],stormEvery:0,desc:"5×5 星盘，两处封锁格，抢连通型 AI（贴块扩张）。"},{id:"level-3",name:"日蚀之境",size:5,aiKind:"disruptor",turnLimit:14,taskCount:3,initialSeals:[],stormEvery:3,desc:"每 3 个玩家回合触发星尘暴；干扰型 AI 会优先断轨、封锁与牵引。"}];function Tp(n){var e;return(e=ki.find(t=>t.id===n))!=null?e:null}function Lf(n){return{faction:n,dust:Ct.dust.start,deck:[],hand:[],discard:[],resonance2:Ct.score.floor,tasks:[],completed:[]}}function Df(n,e){const t=_p.map(i=>({uid:`${n}-${i.id}`,defId:i.id}));return mu(t,e)}function Bv(n,e){var s;const t=(s=Tp(n))!=null?s:ki[0],r={seed:Date.now()>>>0,rngCursor:0,levelId:t.id,size:t.size,taskCount:t.taskCount,turnLimit:t.turnLimit,stormEvery:t.stormEvery,board:pv(t.size),player:Lf("player"),ai:Lf("ai"),turn:1,phase:"player",mainUsed:!1,spellUsed:!1,swapUsed:!1,winner:null,reason:"",log:[]};r.player.tasks=Cf(r,"player",t.taskCount),r.ai.tasks=Cf(r,"ai",t.taskCount),r.player.deck=Df("player",r),r.ai.deck=Df("ai",r),lc(r,"player"),lc(r,"ai");for(const o of t.initialSeals){const a=r.board[o.row],l=a==null?void 0:a[o.col];l!==void 0&&(l.sealedUntilPlayerTurn=r.turn+Ct.seal.turns)}return r}function Uf(n){const e=n/Ct.score.displayScale;return Number.isInteger(e)?String(e):e.toFixed(1)}const xu="star-pact.save.v1",wp="star-pact.progress.v1",Ap="star-pact.settings.v1",yu="star-pact.tutorial.v1",Cp=1;function Ya(n){try{const e=localStorage.getItem(n);return e===null?null:JSON.parse(e)}catch{return null}}function Ka(n,e){try{localStorage.setItem(n,JSON.stringify(e))}catch{}}function kv(n){const e={version:Cp,state:n,savedAt:Date.now()};Ka(xu,e)}function Mu(){const n=Ya(xu);if(n===null||n.version!==Cp)return null;const e=n.state;return e===null||typeof e!="object"||!Array.isArray(e.board)||e.player===void 0||e.ai===void 0?null:e}function zv(){return Mu()!==null}function Hv(){try{localStorage.removeItem(xu)}catch{}}function Vv(){return{unlocked:["level-1"],best:{}}}function Gv(){const n=Ya(wp);return n===null||!Array.isArray(n.unlocked)?Vv():(n.unlocked.includes("level-1")||n.unlocked.push("level-1"),(n.best===null||typeof n.best!="object")&&(n.best={}),n)}function If(n){Ka(wp,n)}function Wv(){return{quality:"high",sound:!0}}function Ff(){const n=Ya(Ap);return n===null?Wv():{quality:n.quality==="low"?"low":"high",sound:n.sound!==!1}}function Nf(n){Ka(Ap,n)}function $v(){var n;return((n=Ya(yu))==null?void 0:n.done)===!0}function Xv(){Ka(yu,{done:!0})}function Of(){try{localStorage.removeItem(yu)}catch{}}function ys(n){return n.phase}const Nt=hv("game",()=>{const n=Oe("menu"),e=Oe(null),t=Oe(null),i=Oe(null),r=Oe(""),s=Oe(!1),o=Oe(!1),a=Oe(0),l=Oe(Gv()),c=Oe(Ff()),u=Oe($v()),f=Oe(!1),d=Oe(0),m=Fe(()=>e.value===null?null:Tp(e.value.levelId)),g=Fe(()=>e.value===null?"0":Uf(e.value.player.resonance2)),_=Fe(()=>e.value===null?"0":Uf(e.value.ai.resonance2)),p=Fe(()=>zv());function h(V){n.value=V,r.value=""}function y(){c.value=Ff()}function M(){e.value!==null&&kv(e.value)}function S(V){if(!l.value.unlocked.includes(V)){r.value="该关卡尚未解锁";return}e.value=Bv(V),t.value=null,i.value=null,o.value=!1,a.value=0,r.value="玩家回合：放置一枚星卡，或先施展星术。",M(),n.value="game"}function D(){const V=Mu();if(V===null){r.value="没有可读取的存档";return}e.value=V,t.value=null,i.value=null,o.value=V.phase==="over",r.value="已读取本地存档。",n.value="game"}function L(V){const ce=e.value;if(ce===null||ce.phase!=="player")return;const ue=ce.player.hand.find(ie=>ie.uid===V);if(ue===void 0)return;const Y=Xt(ue.defId);if(Y!==null)if(Y.kind==="spell"){if(Mi(ce,"player",V).length===0){r.value=`${Y.name} 当前没有合法目标，不可打出。`;return}t.value=null,i.value=V,r.value=`已选择 ${Y.name}：点击星盘上的目标，或从右侧目标列表选择。`}else t.value=V,i.value=null,r.value=`已选择 ${Y.name}：点击空格放置。`}function R(V,ce){return V.ok?(a.value=V.delta2,r.value=ce,!0):(r.value=V.reason,!1)}function P(V){var de,A,N;const ce=e.value,ue=i.value;if(ce===null||ue===null||ce.phase!=="player")return;if(!eo(ce,"player",ue,V)){r.value="该目标不合法，星术未消耗。";return}const Y=Xt((A=(de=ce.player.hand.find($=>$.uid===ue))==null?void 0:de.defId)!=null?A:""),ie=Ma(ce,"player",ue,V);R(ie,`${(N=Y==null?void 0:Y.name)!=null?N:"星术"} 已结算，收益 ${ie.delta2}。`)&&(i.value=null),O(),M()}function E(V){var Y,ie,de;const ce=e.value;if(ce===null||ce.phase!=="player")return;if(i.value!==null){const N=Mi(ce,"player",i.value).find($=>$.row===V.row&&$.col===V.col);if(N===void 0){r.value="该格不是此星术的合法目标。";return}P(N);return}if(t.value!==null){const A=Xt((ie=(Y=ce.player.hand.find($=>$.uid===t.value))==null?void 0:Y.defId)!=null?ie:"");if(!Sr(ce,"player",t.value,V.row,V.col)){r.value="无法放置：星尘不足、目标格被封锁或已有星卡。";return}const N=Qs(ce,"player",t.value,V.row,V.col);R(N,`${(de=A==null?void 0:A.name)!=null?de:"星卡"} 落位，收益 ${N.delta2}。`)&&(t.value=null),O(),M();return}const ue=gt(ce,V.row,V.col);ue!==null&&ue.faction==="player"&&(r.value=`己方星卡：光度 ${ue.lum}，色相 ${ue.hue}。可对其施展星术。`)}function v(){var Y;const V=e.value;if(V===null||V.phase!=="player")return;const ce=(Y=t.value)!=null?Y:i.value;if(ce===null||!Sa(V,"player",ce)){r.value="本回合已弃抽，或牌库无可抽牌。";return}const ue=Pf(V,"player",ce);R(ue,"已弃 1 张并抽 1 张（不消耗星尘）。")&&(t.value=null,i.value=null),M()}function U(){var Y;const V=e.value;if(V===null||V.phase!=="player")return;const ce=(Y=t.value)!=null?Y:i.value;if(ce===null||!_u(V,"player",ce)){r.value="星尘不足 1 或牌库无可抽牌。";return}const ue=Cv(V,"player",ce);R(ue,"星尘换牌：消耗 1 星尘，弃 1 抽 1。")&&(t.value=null,i.value=null),M()}function T(){const V=e.value;if(V===null||V.phase!=="player")return;const ce=t.value;if(ce===null||!Ea(V,"player",ce)){r.value="该卡无被动、已激活，或星尘不足。";return}const ue=Rv(V,"player",ce);R(ue,"被动已激活，落子时生效。"),M()}function F(){const V=e.value,ce=i.value;return V===null||ce===null?[]:Mi(V,"player",ce)}function O(){var ce;const V=e.value;if(!(V===null||V.phase!=="over")){if(o.value=!0,V.winner==="player"){l.value.best[V.levelId]=Math.max((ce=l.value.best[V.levelId])!=null?ce:0,V.player.resonance2);const ue=ki.findIndex(ie=>ie.id===V.levelId),Y=ki[ue+1];Y!==void 0&&!l.value.unlocked.includes(Y.id)&&l.value.unlocked.push(Y.id),If(l.value)}M()}}async function G(){var ce,ue;const V=e.value;if(!(V===null||V.phase!=="player")){if(t.value=null,i.value=null,s.value=!0,r.value="对手正在观星…",await new Promise(Y=>setTimeout(Y,320)),vu(V,"ai",V.turn>1),ys(V)!=="over"){const Y=(ue=(ce=m.value)==null?void 0:ce.aiKind)!=null?ue:"greedy",ie=Y==="defensive"?Fv(V,"ai"):Y==="aggressive"?Nv(V,"ai"):Y==="disruptor"?Ov(V,"ai"):Y==="lookahead"?bp(V,"ai"):Y==="sim"?Iv(V,"ai"):Uv(V,"ai");ie.placeUid!==null&&ie.placeCoord!==null&&Sr(V,"ai",ie.placeUid,ie.placeCoord.row,ie.placeCoord.col)&&Qs(V,"ai",ie.placeUid,ie.placeCoord.row,ie.placeCoord.col),ys(V)!=="over"&&ie.spellUid!==null&&ie.spellTarget!==null&&eo(V,"ai",ie.spellUid,ie.spellTarget)&&Ma(V,"ai",ie.spellUid,ie.spellTarget),ys(V)!=="over"&&ie.swapUid!==null&&Sa(V,"ai",ie.swapUid)&&Pf(V,"ai",ie.swapUid)}ys(V)!=="over"&&Lv(V),s.value=!1,r.value=ys(V)==="over"?`对局结束：${V.reason}`:`第 ${V.turn} 回合：轮到玩家。`,O(),M()}}function k(){if(e.value===null)return;const V=fs(e.value);r.value=`调试：seed=${V.seed}，游标=${V.rngCursor}，回合=${V.turn}`}function K(){const V=e.value;if(V===null)return;const ce=ki.findIndex(Y=>Y.id===V.levelId),ue=ki[ce+1];if(ue===void 0||!l.value.unlocked.includes(ue.id)){o.value=!1,h("levels");return}o.value=!1,S(ue.id)}function H(){const V=e.value;V!==null&&(o.value=!1,S(V.levelId))}function me(){Hv(),Of(),u.value=!1,f.value=!1,l.value={unlocked:["level-1"],best:{}},If(l.value),e.value=null,o.value=!1,h("menu")}function ve(V){c.value.quality=V,Nf(c.value)}function Se(){c.value.sound=!c.value.sound,Nf(c.value)}function Ne(){Xv(),u.value=!0}function Ve(){d.value+=1}function se(){Of(),u.value=!1,f.value=!1,d.value+=1}return{route:n,game:e,selectedUid:t,pendingSpellUid:i,message:r,thinking:s,resultOpen:o,lastDelta:a,progress:l,settings:c,tutorialDone:u,tutorialAutoShown:f,tutorialRequest:d,level:m,playerScore:g,aiScore:_,canContinue:p,setRoute:h,restoreSettings:y,startLevel:S,continueGame:D,selectCard:L,clickCell:E,castTarget:P,swapSelected:v,dustSwapSelected:U,activatePassiveSelected:T,legalTargetsForSelected:F,endTurn:G,nextLevel:K,retry:H,resetAll:me,setQuality:ve,toggleSound:Se,completeTutorial:Ne,requestTutorial:Ve,resetTutorial:se,simulateDebug:k}});let Dr=null,Vs=null,Rp=!0,Bf=!1;function qv(){var e,t;if(typeof window=="undefined")return null;const n=globalThis;return(t=(e=n.AudioContext)!=null?e:n.webkitAudioContext)!=null?t:null}function Pp(){if(Dr!==null)return Dr;const n=qv();if(n===null)return null;try{return Dr=new n,Vs=Dr.createGain(),Vs.gain.value=.42,Vs.connect(Dr.destination),Dr}catch{return null}}function Yv(){if(!Rp)return null;const n=Pp();return n===null?null:(n.state==="suspended"&&n.resume().catch(()=>{}),n)}function Kv(){if(Bf||typeof document=="undefined")return;Bf=!0;const n=()=>{const e=Pp();e!==null&&e.state==="suspended"&&e.resume().catch(()=>{}),document.removeEventListener("pointerdown",n,!0),document.removeEventListener("keydown",n,!0)};document.addEventListener("pointerdown",n,!0),document.addEventListener("keydown",n,!0)}function jv(n){Rp=n}function Zv(n,e,t){var r,s,o;const i=n.currentTime;for(const a of t){const l=n.createOscillator(),c=n.createGain();l.type=(r=a.type)!=null?r:"sine";const u=i+a.start;l.frequency.setValueAtTime(a.freq,u),a.to!==void 0&&l.frequency.exponentialRampToValueAtTime(Math.max(1,a.to),u+a.dur);const f=(s=a.gain)!=null?s:.12,d=(o=a.attack)!=null?o:.006;c.gain.setValueAtTime(1e-4,u),c.gain.exponentialRampToValueAtTime(f,u+d),c.gain.exponentialRampToValueAtTime(1e-4,u+a.dur),l.connect(c),c.connect(e),l.start(u),l.stop(u+a.dur+.02)}}const Jv={click:[{freq:1500,to:2200,start:0,dur:.06,type:"triangle",gain:.1}],invalid:[{freq:240,to:150,start:0,dur:.1,type:"square",gain:.05}],select:[{freq:523,start:0,dur:.09,type:"sine",gain:.1},{freq:784,start:.07,dur:.12,type:"sine",gain:.09}],place:[{freq:190,to:120,start:0,dur:.24,type:"sine",gain:.17},{freq:380,start:0,dur:.18,type:"sine",gain:.05}],spell:[{freq:420,to:1180,start:0,dur:.22,type:"triangle",gain:.1}],task:[{freq:659,start:0,dur:.1,type:"sine",gain:.1},{freq:880,start:.07,dur:.1,type:"sine",gain:.1},{freq:1318,start:.14,dur:.12,type:"sine",gain:.09}],win:[{freq:523,start:0,dur:.11,type:"triangle",gain:.1},{freq:659,start:.06,dur:.11,type:"triangle",gain:.1},{freq:784,start:.12,dur:.11,type:"triangle",gain:.1},{freq:1047,start:.18,dur:.12,type:"triangle",gain:.1}],lose:[{freq:392,start:0,dur:.13,type:"sine",gain:.11},{freq:330,start:.08,dur:.13,type:"sine",gain:.1},{freq:262,start:.16,dur:.13,type:"sine",gain:.1}]};function Er(n){const e=Yv();e===null||Vs===null||Zv(e,Vs,Jv[n])}const Lp=""+new URL("menu-nebula.png",import.meta.url).href,Qv=""+new URL("menu-relic.png",import.meta.url).href,e0={class:"menu"},t0={class:"topbar"},n0={class:"topbar-right"},i0={class:"save-status"},r0={class:"middle"},s0={class:"hero"},o0={class:"relic-wrap","aria-hidden":"true"},a0={key:0,class:"relic-img",src:Qv,alt:""},l0={class:"relic-rings",viewBox:"0 0 460 460"},c0={class:"rings-rot"},u0=["transform"],f0={class:"button-group","aria-label":"主菜单"},d0=["onClick","onFocus"],h0=wt({__name:"MainMenuView",setup(n){const e=Nt();let t=!1;const i=Fe(()=>{if(!e.canContinue)return"无存档";const T=Mu();if(T===null)return"无存档";const F=ki.findIndex(G=>G.id===T.levelId);return`存档 · 关卡 ${F>=0?F+1:T.levelId.replace(/\D/g,"")||"?"}`}),r=Fe(()=>{const T=[];return e.canContinue&&T.push({key:"continue",label:"继续游戏",primary:!1,modal:null}),T.push({key:"start",label:"开始游戏",primary:!0,modal:null},{key:"howto",label:"玩法说明",primary:!1,modal:"howto"},{key:"settings",label:"设置",primary:!1,modal:null},{key:"about",label:"关于",primary:!1,modal:"about"}),T}),s=Oe(-1),o=Oe(null),a=Oe(null);let l=0;function c(T){T.key==="continue"?e.continueGame():T.key==="start"?e.setRoute("levels"):T.key==="settings"?e.setRoute("settings"):T.key==="score"?e.setRoute("score"):T.modal!==null&&u(T.modal)}function u(T){o.value=T,Mr(()=>{var F,O;(O=(F=a.value)==null?void 0:F.querySelector(".modal-close"))==null||O.focus()})}function f(){const T=a.value;return T===null?[]:Array.from(T.querySelectorAll('button, a[href], [tabindex]:not([tabindex="-1"])')).filter(F=>!F.hasAttribute("disabled"))}function d(){const T=document.activeElement instanceof HTMLElement?document.activeElement:null;o.value=null,Mr(()=>{const F=T!==null&&T.isConnected?T:document.querySelector(".nav-item");F==null||F.focus()})}function m(T,F){const O=r.value[T];if(O===void 0)return;const G=F!==void 0;Er("click"),G&&R(F.clientX,F.clientY),window.clearTimeout(l),G&&!t?l=window.setTimeout(()=>c(O),260):c(O)}function g(T){var O;if(o.value!==null){if(T.key==="Escape")T.preventDefault(),d();else if(T.key==="Tab"){const G=f();if(G.length===0)return;const k=G[0],K=G[G.length-1],H=document.activeElement;T.shiftKey&&H===k?(T.preventDefault(),K.focus()):!T.shiftKey&&H===K&&(T.preventDefault(),k.focus())}return}const F=r.value;if(F.length!==0)if(T.key==="ArrowDown"||T.key==="ArrowUp"){T.preventDefault();const G=s.value,k=T.key==="ArrowDown"?(G+1)%F.length:(G-1+F.length)%F.length;s.value=k,(O=document.querySelectorAll(".nav-item")[k])==null||O.focus()}else T.key==="Enter"&&s.value>=0&&(T.preventDefault(),m(s.value))}const _=Oe(null),p=Oe(null);let h=0,y=[],M=[],S=0,D=0;function L(T){const F=T.getBoundingClientRect(),O=Math.min(window.devicePixelRatio||1,2);S=F.width,D=F.height,T.width=Math.floor(S*O),T.height=Math.floor(D*O);const G=T.getContext("2d");G!==null&&G.setTransform(O,0,0,O,0,0);const k=Math.round(S*D/9e3),K=Math.min(Math.max(k,120),240);y=Array.from({length:K},()=>({x:Math.random()*S,y:Math.random()*D,r:Math.random()*1.4+.3,base:Math.random()*.45+.2,phase:Math.random()*Math.PI*2,speed:Math.random()*.001+3e-4,drift:Math.random()*.012+.003}))}function R(T,F){if(t)return;const O=_.value;if(O===null)return;const G=O.getBoundingClientRect(),k=T-G.left,K=F-G.top;for(let H=0;H<26;H+=1){const me=Math.PI*2*H/26+Math.random()*.3,ve=Math.random()*1.6+.6,Se=Math.floor(Math.random()*24+30);M.push({x:k,y:K,vx:Math.cos(me)*ve,vy:Math.sin(me)*ve,life:Se,maxLife:Se,r:Math.random()*1.6+.6})}}function P(T){const F=_.value;if(F===null)return;const O=F.getContext("2d");if(O!==null){O.clearRect(0,0,S,D);for(const G of y){t||(G.y-=G.drift,G.y<-2&&(G.y=D+2,G.x=Math.random()*S));const k=t?G.base:G.base+Math.sin(T*G.speed+G.phase)*.26;O.beginPath(),O.arc(G.x,G.y,G.r,0,Math.PI*2),O.fillStyle=`rgba(214, 228, 255, ${Math.max(k,.04).toFixed(3)})`,O.fill()}if(M.length>0){const G=[];for(const k of M){if(k.x+=k.vx,k.y+=k.vy,k.vx*=.97,k.vy*=.97,k.life-=1,k.life<=0)continue;const K=k.life/k.maxLife;O.beginPath(),O.arc(k.x,k.y,k.r,0,Math.PI*2),O.fillStyle=`rgba(190, 170, 255, ${(K*.85).toFixed(3)})`,O.fill(),G.push(k)}M=G}}}function E(T){P(T),h=window.requestAnimationFrame(E)}function v(T){const F=p.value;if(F===null||t)return;const O=(T.clientX/window.innerWidth-.5)*14,G=(T.clientY/window.innerHeight-.5)*10;F.style.transform=`translate3d(${(-O).toFixed(2)}px, ${(-G).toFixed(2)}px, 0)`}function U(){const T=_.value;T!==null&&(L(T),t&&P(0))}return on(()=>{t=window.matchMedia("(prefers-reduced-motion: reduce)").matches;{const T=_.value;T!==null&&(L(T),t?P(0):h=window.requestAnimationFrame(E))}window.addEventListener("pointermove",v),window.addEventListener("resize",U),window.addEventListener("keydown",g)}),an(()=>{window.cancelAnimationFrame(h),window.clearTimeout(l),window.removeEventListener("pointermove",v),window.removeEventListener("resize",U),window.removeEventListener("keydown",g)}),(T,F)=>(ye(),Ce("div",e0,[F[9]||(F[9]=Ps('<div class="layer-gradient" aria-hidden="true" data-v-37a4d010></div><img class="layer-nebula" src="'+Lp+'" alt="" aria-hidden="true" data-v-37a4d010><div class="layer-bokeh" aria-hidden="true" data-v-37a4d010><span class="bokeh bokeh-a" data-v-37a4d010></span><span class="bokeh bokeh-b" data-v-37a4d010></span><span class="bokeh bokeh-c" data-v-37a4d010></span></div>',3)),(ye(),Ce("div",{key:0,ref_key:"starLayer",ref:p,class:"layer-stars"},[I("canvas",{ref_key:"canvasRef",ref:_,class:"stars-canvas"},null,512)],512)),F[10]||(F[10]=I("div",{class:"layer-vignette","aria-hidden":"true"},null,-1)),F[11]||(F[11]=I("div",{class:"layer-noise","aria-hidden":"true"},null,-1)),I("header",t0,[F[3]||(F[3]=I("div",{class:"topbar-left"},null,-1)),I("div",n0,[I("span",i0,Re(i.value),1),I("button",{class:"gear-btn",type:"button","aria-label":"设置",onClick:F[0]||(F[0]=O=>xt(e).setRoute("settings"))},[...F[2]||(F[2]=[I("svg",{viewBox:"0 0 16 16","aria-hidden":"true"},[I("path",{d:"M8 5.1 A2.9 2.9 0 1 0 8 10.9 A2.9 2.9 0 1 0 8 5.1 M8 1.4 V3 M8 13 V14.6 M1.4 8 H3 M13 8 H14.6 M3.3 3.3 L4.4 4.4 M11.6 11.6 L12.7 12.7 M12.7 3.3 L11.6 4.4 M4.4 11.6 L3.3 12.7",fill:"none",stroke:"currentColor","stroke-width":"1.2","stroke-linecap":"round","stroke-linejoin":"round"})],-1)])])])]),I("main",r0,[I("div",s0,[I("div",o0,[(ye(),Ce("img",a0)),(ye(),Ce("svg",l0,[I("g",c0,[F[4]||(F[4]=I("circle",{cx:"230",cy:"230",r:"192",fill:"none",stroke:"rgba(183,156,255,0.22)","stroke-width":"1"},null,-1)),F[5]||(F[5]=I("circle",{cx:"230",cy:"230",r:"212",fill:"none",stroke:"rgba(127,232,224,0.14)","stroke-width":"1"},null,-1)),(ye(),Ce(dt,null,hn(12,O=>I("line",{key:O,x1:"230",y1:"26",x2:"230",y2:"14",stroke:"rgba(183,156,255,0.3)","stroke-width":"1",transform:`rotate(${O*30} 230 230)`},null,8,u0)),64))])]))]),F[6]||(F[6]=Ps('<div class="title-block" data-v-37a4d010><h1 class="title" data-v-37a4d010>星晴</h1><svg class="title-orbit" viewBox="0 0 420 110" aria-hidden="true" data-v-37a4d010><ellipse cx="210" cy="55" rx="198" ry="30" fill="none" stroke="rgba(183,156,255,0.2)" stroke-width="1" data-v-37a4d010></ellipse><circle r="2.6" fill="rgba(200,220,255,0.85)" data-v-37a4d010><animateMotion dur="16s" repeatCount="indefinite" path="M 12,55 A 198,30 0 1,1 408,55 A 198,30 0 1,1 12,55" data-v-37a4d010></animateMotion></circle></svg><p class="subtitle" data-v-37a4d010>在夜空中连线，而非互相伤害</p></div>',1))])]),I("nav",f0,[(ye(!0),Ce(dt,null,hn(r.value,(O,G)=>(ye(),Ce("button",{key:O.key,class:Je(["nav-item glass-btn",{primary:O.primary,selected:s.value===G}]),type:"button",onClick:k=>m(G,k),onFocus:k=>s.value=G},Re(O.label),43,d0))),128))]),F[12]||(F[12]=I("footer",{class:"bottom"},[I("p",{class:"version"},"v2.0 · 键盘 ↑↓ 选择 / Enter 确认")],-1)),o.value!==null?(ye(),Ce("div",{key:1,class:"modal-mask",onClick:tv(d,["self"])},[I("section",{ref_key:"modalPanel",ref:a,class:"modal-panel glass-btn",role:"dialog","aria-modal":"true","aria-labelledby":"modal-title"},[o.value==="howto"?(ye(),Ce(dt,{key:0},[F[7]||(F[7]=Ps('<h2 id="modal-title" class="modal-title" data-v-37a4d010>玩法说明</h2><div class="rules" data-v-37a4d010><section class="rule-sec" data-v-37a4d010><h3 data-v-37a4d010>回合与行动</h3><p data-v-37a4d010>每回合可执行 1 次主行动（放置一枚星卡）+ 1 次可选星术行动，另有 1 次免费的弃牌重抽。完成后结束回合，双方轮流观星。</p></section><section class="rule-sec" data-v-37a4d010><h3 data-v-37a4d010>星尘经济</h3><p data-v-37a4d010>星尘是唯一资源：开局 3，每回合 +2，上限 8，可跨回合累积。星卡费用等于光度（1~3），星术各有费用；无生命值、不互相攻击。</p></section><section class="rule-sec" data-v-37a4d010><h3 data-v-37a4d010>接口连通</h3><p data-v-37a4d010>每张星卡有上下左右四个接口。只有相邻两枚星卡朝向彼此的接口都开启时才连通，同色或异色都可相连，形成连通块。</p></section><section class="rule-sec" data-v-37a4d010><h3 data-v-37a4d010>共鸣计分</h3><p data-v-37a4d010>连通块得分 = 光度总和 ×(1 + 0.5×(星数−1))，全同色再翻倍。本次收益为新块减旧块，累加为共鸣值（最低为 0）。大块、同色、高光度最优。</p></section><section class="rule-sec" data-v-37a4d010><h3 data-v-37a4d010>星术五类</h3><p data-v-37a4d010>折射改色相、牵引移位、辉耀提升光度、封锁空格两回合、星桥开启接口。无合法目标时星术不可打出，也不消耗行动。</p></section><section class="rule-sec" data-v-37a4d010><h3 data-v-37a4d010>胜负条件</h3><p data-v-37a4d010>率先完成本关规定的全部星契任务即获胜；回合耗尽则比共鸣值，同分比任务数，仍相同为平局。达成目标解锁下一关。</p></section></div>',2))],64)):(ye(),Ce(dt,{key:1},[F[8]||(F[8]=Ps('<h2 id="modal-title" class="modal-title" data-v-37a4d010>关于</h2><p class="about-line about-brand" data-v-37a4d010>星晴</p><p class="about-line" data-v-37a4d010>版本：v2.0</p><p class="about-line" data-v-37a4d010>技术栈：Vue 3 + TypeScript + Vite + Three.js（WebGL / GLSL）</p><p class="about-line" data-v-37a4d010>源码：gitee.com/zp2006/star_pact</p><p class="about-line about-note" data-v-37a4d010>原创策略卡牌课程作业。以连线成座、共鸣计分代替传统掉血对战，探索「合作式竞逐」的星空美学。</p>',6)),I("button",{class:"about-link",type:"button",onClick:F[1]||(F[1]=O=>{d(),xt(e).setRoute("score")})}," 查看评分信息 → ")],64)),I("button",{class:"modal-close",type:"button",onClick:d},"关闭")],512)])):Ft("",!0)]))}}),Pt=(n,e)=>{const t=n.__vccOpts||n;for(const[i,r]of e)t[i]=r;return t},p0=Pt(h0,[["__scopeId","data-v-37a4d010"]]);function Cr(n){const e=n.getContext("2d");let t=0,i=0,r=[],s=0,o=!1;function a(){const f=n.getBoundingClientRect(),d=Math.min(window.devicePixelRatio||1,2);t=f.width,i=f.height,n.width=Math.floor(t*d),n.height=Math.floor(i*d),e!==null&&e.setTransform(d,0,0,d,0,0)}function l(f,d,m="190, 170, 255",g=26){if(o||e===null)return;const _=window.innerWidth<640?Math.max(6,Math.round(g*.55)):g;for(let p=0;p<_;p+=1){const h=Math.PI*2*p/_+Math.random()*.3,y=Math.random()*1.6+.6,M=Math.floor(Math.random()*24+30);r.push({x:f,y:d,vx:Math.cos(h)*y,vy:Math.sin(h)*y,life:M,maxLife:M,r:Math.random()*1.6+.6,color:m})}}function c(){if(e===null||(e.clearRect(0,0,t,i),r.length===0))return;const f=[];for(const d of r){if(d.x+=d.vx,d.y+=d.vy,d.vx*=.97,d.vy*=.97,d.life-=1,d.life<=0)continue;const m=d.life/d.maxLife;e.beginPath(),e.arc(d.x,d.y,d.r,0,Math.PI*2),e.fillStyle=`rgba(${d.color}, ${(m*.85).toFixed(3)})`,e.fill(),f.push(d)}r=f}function u(){c(),s=window.requestAnimationFrame(u)}return a(),o||(s=window.requestAnimationFrame(u)),{burst:l,resize:a,setReduceMotion(f){o=f,o?(window.cancelAnimationFrame(s),s=0,r=[],e!==null&&e.clearRect(0,0,t,i)):s===0&&(s=window.requestAnimationFrame(u))},destroy(){window.cancelAnimationFrame(s),r=[]}}}const m0={class:"level-select"},g0={class:"topbar"},_0={class:"map-stage"},v0={class:"star-track",viewBox:"0 0 100 100",preserveAspectRatio:"none","aria-hidden":"true"},x0={class:"track-desktop"},y0=["x1","y1","x2","y2"],M0={class:"track-mobile"},S0=["x1","y1","x2","y2"],E0={class:"cards"},b0=["disabled","aria-pressed","onClick"],T0={class:"card-head"},w0={class:"title-wrap"},A0={class:"name"},C0={key:0,class:"best-badge"},R0={key:1,class:"lock-badge","aria-label":"未解锁"},P0={class:"desc"},L0={key:0,class:"enter-hint","aria-hidden":"true"},D0={class:"card-foot"},U0={class:"params"},I0={class:"param"},F0={class:"param"},N0={class:"param"},O0={key:0,class:"best-foot"},B0=wt({__name:"LevelSelectView",setup(n){const e=Nt(),t=Oe(null),i=Oe(null);let r=null,s=null;function o(g){return e.progress.unlocked.includes(g)}const a=["教学","标准","挑战"],l=["teach","standard","challenge"],c=Fe(()=>ki.map((g,_)=>{var p,h,y;return{level:g,index:_,open:o(g.id),best:(p=e.progress.best[g.id])!=null?p:0,difficulty:(h=a[_])!=null?h:"标准",difficultyClass:(y=l[_])!=null?y:"standard"}})),u=Fe(()=>c.value.slice(1).map((g,_)=>{var p;return{id:_,lit:g.open&&((p=c.value[_])==null?void 0:p.open)===!0}})),f=Fe(()=>{var g,_,p,h;return[{id:0,lit:(_=(g=u.value[0])==null?void 0:g.lit)!=null?_:!1,dx1:37.5,dy1:16.7,dx2:62.5,dy2:50,mx1:50,my1:16.7,mx2:50,my2:50},{id:1,lit:(h=(p=u.value[1])==null?void 0:p.lit)!=null?h:!1,dx1:62.5,dy1:50,dx2:37.5,dy2:83.3,mx1:50,my1:50,mx2:50,my2:83.3}]});function d(g,_){if(o(g)){if(_.detail>0&&i.value!==null&&r!==null){const p=i.value.getBoundingClientRect();r.burst(_.clientX-p.left,_.clientY-p.top,"255, 217, 138",20)}if(t.value!==g){t.value=g;return}e.startLevel(g)}}function m(g){r==null||r.setReduceMotion(g.matches)}return on(()=>{s=window.matchMedia("(prefers-reduced-motion: reduce)"),i.value!==null&&(r=Cr(i.value),r.setReduceMotion(s.matches)),s.addEventListener("change",m)}),an(()=>{r==null||r.destroy(),r=null,s==null||s.removeEventListener("change",m),s=null}),(g,_)=>(ye(),Ce("div",m0,[_[11]||(_[11]=I("div",{class:"layer-gradient","aria-hidden":"true"},null,-1)),_[12]||(_[12]=I("img",{class:"layer-nebula",src:Lp,alt:"","aria-hidden":"true"},null,-1)),_[13]||(_[13]=I("div",{class:"layer-stars","aria-hidden":"true"},null,-1)),I("canvas",{ref_key:"canvasRef",ref:i,class:"layer-dust","aria-hidden":"true"},null,512),_[14]||(_[14]=I("div",{class:"layer-vignette","aria-hidden":"true"},null,-1)),I("header",g0,[I("button",{class:"back-top",type:"button",onClick:_[0]||(_[0]=p=>xt(e).setRoute("menu"))},[..._[1]||(_[1]=[I("svg",{viewBox:"0 0 16 16","aria-hidden":"true"},[I("path",{d:"M10 3 L5 8 L10 13",fill:"none",stroke:"currentColor","stroke-width":"1.4","stroke-linecap":"round","stroke-linejoin":"round"})],-1),Rn(" 返回主菜单 ",-1)])]),_[2]||(_[2]=I("div",{class:"heading"},[I("span",{class:"brand-name"},"星晴"),I("span",{class:"eyebrow"},"SECTOR CHART · 星域图"),I("h1",null,"选择星域"),I("p",null,"沿星轨前行，逐一点亮夜空")],-1)),_[3]||(_[3]=I("span",{class:"topbar-spacer","aria-hidden":"true"},null,-1))]),I("main",_0,[(ye(),Ce("svg",v0,[I("g",x0,[(ye(!0),Ce(dt,null,hn(f.value,p=>(ye(),Ce("line",{key:`d-${p.id}`,class:Je(["track-seg",p.lit?"lit":"dark"]),x1:p.dx1,y1:p.dy1,x2:p.dx2,y2:p.dy2,"vector-effect":"non-scaling-stroke"},null,10,y0))),128))]),I("g",M0,[(ye(!0),Ce(dt,null,hn(f.value,p=>(ye(),Ce("line",{key:`m-${p.id}`,class:Je(["track-seg",p.lit?"lit":"dark"]),x1:p.mx1,y1:p.my1,x2:p.mx2,y2:p.my2,"vector-effect":"non-scaling-stroke"},null,10,S0))),128))])])),I("div",E0,[(ye(!0),Ce(dt,null,hn(c.value,p=>(ye(),Ce("button",{key:p.level.id,type:"button",class:Je(["level-card",{locked:!p.open,selected:t.value===p.level.id&&p.open}]),disabled:!p.open,"aria-pressed":t.value===p.level.id&&p.open,style:Fn({"--i":String(p.index)}),onClick:h=>d(p.level.id,h)},[_[10]||(_[10]=I("span",{class:"node-ring","aria-hidden":"true"},null,-1)),I("span",T0,[I("span",w0,[I("span",A0,Re(p.level.name),1),I("span",{class:Je(["difficulty",p.difficultyClass])},Re(p.difficulty),3)]),p.open?(ye(),Ce("span",C0,[_[4]||(_[4]=Rn(" 最佳 ",-1)),I("strong",null,Re(p.best),1)])):(ye(),Ce("span",R0,[..._[5]||(_[5]=[I("svg",{viewBox:"0 0 16 16","aria-hidden":"true"},[I("rect",{x:"3.5",y:"7",width:"9",height:"7",rx:"1.6",fill:"none",stroke:"currentColor","stroke-width":"1.2"}),I("path",{d:"M5.5 7 V5 A2.5 2.5 0 0 1 10.5 5 V7",fill:"none",stroke:"currentColor","stroke-width":"1.2","stroke-linecap":"round"})],-1),Rn(" 未解锁 ",-1)])]))]),I("span",P0,Re(p.level.desc),1),p.open?(ye(),Ce("span",L0,"进入星域 →")):Ft("",!0),I("span",D0,[I("span",U0,[I("span",I0,[_[6]||(_[6]=I("svg",{viewBox:"0 0 16 16","aria-hidden":"true"},[I("rect",{x:"2.5",y:"2.5",width:"11",height:"11",rx:"1.2",fill:"none",stroke:"currentColor","stroke-width":"1.1"}),I("path",{d:"M6.2 2.5 V13.5 M9.8 2.5 V13.5 M2.5 6.2 H13.5 M2.5 9.8 H13.5",fill:"none",stroke:"currentColor","stroke-width":"0.8"})],-1)),Rn(" "+Re(p.level.size)+"×"+Re(p.level.size)+" 棋盘 ",1)]),I("span",F0,[_[7]||(_[7]=I("svg",{viewBox:"0 0 16 16","aria-hidden":"true"},[I("circle",{cx:"8",cy:"8",r:"5.6",fill:"none",stroke:"currentColor","stroke-width":"1.1"}),I("path",{d:"M8 4.6 V8 L10.4 9.6",fill:"none",stroke:"currentColor","stroke-width":"1.1","stroke-linecap":"round"})],-1)),Rn(" "+Re(p.level.turnLimit)+" 回合 ",1)]),I("span",N0,[_[8]||(_[8]=I("svg",{viewBox:"0 0 16 16","aria-hidden":"true"},[I("path",{d:"M8 2 L9.5 6.3 L14 8 L9.5 9.7 L8 14 L6.5 9.7 L2 8 L6.5 6.3 Z",fill:"none",stroke:"currentColor","stroke-width":"1.1","stroke-linejoin":"round"})],-1)),Rn(" "+Re(p.level.taskCount)+" 星契 ",1)])]),p.open?(ye(),Ce("span",O0,[_[9]||(_[9]=Rn("最佳 ",-1)),I("strong",null,Re(p.best),1)])):Ft("",!0)])],14,b0))),128))])])]))}}),k0=Pt(B0,[["__scopeId","data-v-cd076fd6"]]);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Su="173",z0=0,kf=1,H0=2,Dp=1,V0=2,hi=3,qi=0,pn=1,Gt=2,Vi=0,Zr=1,to=2,zf=3,Hf=4,G0=5,dr=100,W0=101,$0=102,X0=103,q0=104,Y0=200,K0=201,j0=202,Z0=203,cc=204,uc=205,J0=206,Q0=207,ex=208,tx=209,nx=210,ix=211,rx=212,sx=213,ox=214,fc=0,dc=1,hc=2,ns=3,pc=4,mc=5,gc=6,_c=7,Up=0,ax=1,lx=2,Gi=0,cx=1,ux=2,fx=3,dx=4,hx=5,px=6,mx=7,Ip=300,is=301,rs=302,vc=303,xc=304,ja=306,no=1e3,mr=1001,yc=1002,Sn=1003,gx=1004,To=1005,un=1006,ml=1007,gr=1008,Ei=1009,Fp=1010,Np=1011,io=1012,Eu=1013,br=1014,xi=1015,fo=1016,bu=1017,Tu=1018,ss=1020,Op=35902,Bp=1021,kp=1022,Mn=1023,zp=1024,Hp=1025,Jr=1026,os=1027,Vp=1028,wu=1029,Gp=1030,Au=1031,Cu=1033,na=33776,ia=33777,ra=33778,sa=33779,Mc=35840,Sc=35841,Ec=35842,bc=35843,Tc=36196,wc=37492,Ac=37496,Cc=37808,Rc=37809,Pc=37810,Lc=37811,Dc=37812,Uc=37813,Ic=37814,Fc=37815,Nc=37816,Oc=37817,Bc=37818,kc=37819,zc=37820,Hc=37821,oa=36492,Vc=36494,Gc=36495,Wp=36283,Wc=36284,$c=36285,Xc=36286,_x=3200,vx=3201,xx=0,yx=1,Bi="",xn="srgb",as="srgb-linear",ba="linear",ht="srgb",Ur=7680,Vf=519,Mx=512,Sx=513,Ex=514,$p=515,bx=516,Tx=517,wx=518,Ax=519,Gf=35044,Wf="300 es",yi=2e3,Ta=2001;class ds{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}}const Yt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],aa=Math.PI/180,qc=180/Math.PI;function ho(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Yt[n&255]+Yt[n>>8&255]+Yt[n>>16&255]+Yt[n>>24&255]+"-"+Yt[e&255]+Yt[e>>8&255]+"-"+Yt[e>>16&15|64]+Yt[e>>24&255]+"-"+Yt[t&63|128]+Yt[t>>8&255]+"-"+Yt[t>>16&255]+Yt[t>>24&255]+Yt[i&255]+Yt[i>>8&255]+Yt[i>>16&255]+Yt[i>>24&255]).toLowerCase()}function nt(n,e,t){return Math.max(e,Math.min(t,n))}function Cx(n,e){return(n%e+e)%e}function gl(n,e,t){return(1-t)*n+t*e}function Ms(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function cn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}class pt{constructor(e=0,t=0){pt.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(nt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(nt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class je{constructor(e,t,i,r,s,o,a,l,c){je.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,c)}set(e,t,i,r,s,o,a,l,c){const u=this.elements;return u[0]=e,u[1]=r,u[2]=a,u[3]=t,u[4]=s,u[5]=l,u[6]=i,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],u=i[4],f=i[7],d=i[2],m=i[5],g=i[8],_=r[0],p=r[3],h=r[6],y=r[1],M=r[4],S=r[7],D=r[2],L=r[5],R=r[8];return s[0]=o*_+a*y+l*D,s[3]=o*p+a*M+l*L,s[6]=o*h+a*S+l*R,s[1]=c*_+u*y+f*D,s[4]=c*p+u*M+f*L,s[7]=c*h+u*S+f*R,s[2]=d*_+m*y+g*D,s[5]=d*p+m*M+g*L,s[8]=d*h+m*S+g*R,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-i*s*u+i*a*l+r*s*c-r*o*l}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],f=u*o-a*c,d=a*l-u*s,m=c*s-o*l,g=t*f+i*d+r*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return e[0]=f*_,e[1]=(r*c-u*i)*_,e[2]=(a*i-r*o)*_,e[3]=d*_,e[4]=(u*t-r*l)*_,e[5]=(r*s-a*t)*_,e[6]=m*_,e[7]=(i*l-c*t)*_,e[8]=(o*t-i*s)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,o,a){const l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(_l.makeScale(e,t)),this}rotate(e){return this.premultiply(_l.makeRotation(-e)),this}translate(e,t){return this.premultiply(_l.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const _l=new je;function Xp(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function ro(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Rx(){const n=ro("canvas");return n.style.display="block",n}const $f={};function Yr(n){n in $f||($f[n]=!0,console.warn(n))}function Px(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}function Lx(n){const e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Dx(n){const e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const Xf=new je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),qf=new je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ux(){const n={enabled:!0,workingColorSpace:as,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===ht&&(r.r=Si(r.r),r.g=Si(r.g),r.b=Si(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ht&&(r.r=Qr(r.r),r.g=Qr(r.g),r.b=Qr(r.b))),r},fromWorkingColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},toWorkingColorSpace:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Bi?ba:this.spaces[r].transfer},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[as]:{primaries:e,whitePoint:i,transfer:ba,toXYZ:Xf,fromXYZ:qf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:xn},outputColorSpaceConfig:{drawingBufferColorSpace:xn}},[xn]:{primaries:e,whitePoint:i,transfer:ht,toXYZ:Xf,fromXYZ:qf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:xn}}}),n}const ot=Ux();function Si(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Qr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Ir;class Ix{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement=="undefined")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Ir===void 0&&(Ir=ro("canvas")),Ir.width=e.width,Ir.height=e.height;const i=Ir.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=Ir}return t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement!="undefined"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&e instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&e instanceof ImageBitmap){const t=ro("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Si(s[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Si(t[i]/255)*255):t[i]=Si(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Fx=0;class qp{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Fx++}),this.uuid=ho(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(vl(r[o].image)):s.push(vl(r[o]))}else s=vl(r);i.url=s}return t||(e.images[this.uuid]=i),i}}function vl(n){return typeof HTMLImageElement!="undefined"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&n instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&n instanceof ImageBitmap?Ix.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Nx=0;class Jt extends ds{constructor(e=Jt.DEFAULT_IMAGE,t=Jt.DEFAULT_MAPPING,i=mr,r=mr,s=un,o=gr,a=Mn,l=Ei,c=Jt.DEFAULT_ANISOTROPY,u=Bi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Nx++}),this.uuid=ho(),this.name="",this.source=new qp(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new pt(0,0),this.repeat=new pt(1,1),this.center=new pt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new je,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ip)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case no:e.x=e.x-Math.floor(e.x);break;case mr:e.x=e.x<0?0:1;break;case yc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case no:e.y=e.y-Math.floor(e.y);break;case mr:e.y=e.y<0?0:1;break;case yc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Jt.DEFAULT_IMAGE=null;Jt.DEFAULT_MAPPING=Ip;Jt.DEFAULT_ANISOTROPY=1;class At{constructor(e=0,t=0,i=0,r=1){At.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s;const l=e.elements,c=l[0],u=l[4],f=l[8],d=l[1],m=l[5],g=l[9],_=l[2],p=l[6],h=l[10];if(Math.abs(u-d)<.01&&Math.abs(f-_)<.01&&Math.abs(g-p)<.01){if(Math.abs(u+d)<.1&&Math.abs(f+_)<.1&&Math.abs(g+p)<.1&&Math.abs(c+m+h-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const M=(c+1)/2,S=(m+1)/2,D=(h+1)/2,L=(u+d)/4,R=(f+_)/4,P=(g+p)/4;return M>S&&M>D?M<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(M),r=L/i,s=R/i):S>D?S<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(S),i=L/r,s=P/r):D<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(D),i=R/s,r=P/s),this.set(i,r,s,t),this}let y=Math.sqrt((p-g)*(p-g)+(f-_)*(f-_)+(d-u)*(d-u));return Math.abs(y)<.001&&(y=1),this.x=(p-g)/y,this.y=(f-_)/y,this.z=(d-u)/y,this.w=Math.acos((c+m+h-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this.z=nt(this.z,e.z,t.z),this.w=nt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this.z=nt(this.z,e,t),this.w=nt(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(nt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Ox extends ds{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new At(0,0,e,t),this.scissorTest=!1,this.viewport=new At(0,0,e,t);const r={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:un,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const s=new Jt(r,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);s.flipY=!1,s.generateMipmaps=i.generateMipmaps,s.internalFormat=i.internalFormat,this.textures=[];const o=i.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,r=e.textures.length;i<r;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;const t=Object.assign({},e.texture.image);return this.texture.source=new qp(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Tr extends Ox{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class Yp extends Jt{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Sn,this.minFilter=Sn,this.wrapR=mr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Bx extends Jt{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Sn,this.minFilter=Sn,this.wrapR=mr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class po{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,o,a){let l=i[r+0],c=i[r+1],u=i[r+2],f=i[r+3];const d=s[o+0],m=s[o+1],g=s[o+2],_=s[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=f;return}if(a===1){e[t+0]=d,e[t+1]=m,e[t+2]=g,e[t+3]=_;return}if(f!==_||l!==d||c!==m||u!==g){let p=1-a;const h=l*d+c*m+u*g+f*_,y=h>=0?1:-1,M=1-h*h;if(M>Number.EPSILON){const D=Math.sqrt(M),L=Math.atan2(D,h*y);p=Math.sin(p*L)/D,a=Math.sin(a*L)/D}const S=a*y;if(l=l*p+d*S,c=c*p+m*S,u=u*p+g*S,f=f*p+_*S,p===1-a){const D=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=D,c*=D,u*=D,f*=D}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,i,r,s,o){const a=i[r],l=i[r+1],c=i[r+2],u=i[r+3],f=s[o],d=s[o+1],m=s[o+2],g=s[o+3];return e[t]=a*g+u*f+l*m-c*d,e[t+1]=l*g+u*d+c*f-a*m,e[t+2]=c*g+u*m+a*d-l*f,e[t+3]=u*g-a*f-l*d-c*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),u=a(r/2),f=a(s/2),d=l(i/2),m=l(r/2),g=l(s/2);switch(o){case"XYZ":this._x=d*u*f+c*m*g,this._y=c*m*f-d*u*g,this._z=c*u*g+d*m*f,this._w=c*u*f-d*m*g;break;case"YXZ":this._x=d*u*f+c*m*g,this._y=c*m*f-d*u*g,this._z=c*u*g-d*m*f,this._w=c*u*f+d*m*g;break;case"ZXY":this._x=d*u*f-c*m*g,this._y=c*m*f+d*u*g,this._z=c*u*g+d*m*f,this._w=c*u*f-d*m*g;break;case"ZYX":this._x=d*u*f-c*m*g,this._y=c*m*f+d*u*g,this._z=c*u*g-d*m*f,this._w=c*u*f+d*m*g;break;case"YZX":this._x=d*u*f+c*m*g,this._y=c*m*f+d*u*g,this._z=c*u*g-d*m*f,this._w=c*u*f-d*m*g;break;case"XZY":this._x=d*u*f-c*m*g,this._y=c*m*f-d*u*g,this._z=c*u*g+d*m*f,this._w=c*u*f+d*m*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],f=t[10],d=i+a+f;if(d>0){const m=.5/Math.sqrt(d+1);this._w=.25/m,this._x=(u-l)*m,this._y=(s-c)*m,this._z=(o-r)*m}else if(i>a&&i>f){const m=2*Math.sqrt(1+i-a-f);this._w=(u-l)/m,this._x=.25*m,this._y=(r+o)/m,this._z=(s+c)/m}else if(a>f){const m=2*Math.sqrt(1+a-i-f);this._w=(s-c)/m,this._x=(r+o)/m,this._y=.25*m,this._z=(l+u)/m}else{const m=2*Math.sqrt(1+f-i-a);this._w=(o-r)/m,this._x=(s+c)/m,this._y=(l+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(nt(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+o*a+r*c-s*l,this._y=r*u+o*l+s*a-i*c,this._z=s*u+o*c+i*l-r*a,this._w=o*u-i*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const i=this._x,r=this._y,s=this._z,o=this._w;let a=o*e._w+i*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=r,this._z=s,this;const l=1-a*a;if(l<=Number.EPSILON){const m=1-t;return this._w=m*o+t*this._w,this._x=m*i+t*this._x,this._y=m*r+t*this._y,this._z=m*s+t*this._z,this.normalize(),this}const c=Math.sqrt(l),u=Math.atan2(c,a),f=Math.sin((1-t)*u)/c,d=Math.sin(t*u)/c;return this._w=o*f+this._w*d,this._x=i*f+this._x*d,this._y=r*f+this._y*d,this._z=s*f+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class Z{constructor(e=0,t=0,i=0){Z.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Yf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Yf.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){const t=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*r-a*i),u=2*(a*t-s*r),f=2*(s*i-o*t);return this.x=t+l*c+o*f-a*u,this.y=i+l*u+a*c-s*f,this.z=r+l*f+s*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this.z=nt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this.z=nt(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(nt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return xl.copy(this).projectOnVector(e),this.sub(xl)}reflect(e){return this.sub(xl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(nt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const xl=new Z,Yf=new po;class mo{constructor(e=new Z(1/0,1/0,1/0),t=new Z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Hn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Hn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=Hn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Hn):Hn.fromBufferAttribute(s,o),Hn.applyMatrix4(e.matrixWorld),this.expandByPoint(Hn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),wo.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),wo.copy(i.boundingBox)),wo.applyMatrix4(e.matrixWorld),this.union(wo)}const r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Hn),Hn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ss),Ao.subVectors(this.max,Ss),Fr.subVectors(e.a,Ss),Nr.subVectors(e.b,Ss),Or.subVectors(e.c,Ss),Ci.subVectors(Nr,Fr),Ri.subVectors(Or,Nr),er.subVectors(Fr,Or);let t=[0,-Ci.z,Ci.y,0,-Ri.z,Ri.y,0,-er.z,er.y,Ci.z,0,-Ci.x,Ri.z,0,-Ri.x,er.z,0,-er.x,-Ci.y,Ci.x,0,-Ri.y,Ri.x,0,-er.y,er.x,0];return!yl(t,Fr,Nr,Or,Ao)||(t=[1,0,0,0,1,0,0,0,1],!yl(t,Fr,Nr,Or,Ao))?!1:(Co.crossVectors(Ci,Ri),t=[Co.x,Co.y,Co.z],yl(t,Fr,Nr,Or,Ao))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Hn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Hn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(li[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),li[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),li[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),li[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),li[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),li[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),li[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),li[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(li),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const li=[new Z,new Z,new Z,new Z,new Z,new Z,new Z,new Z],Hn=new Z,wo=new mo,Fr=new Z,Nr=new Z,Or=new Z,Ci=new Z,Ri=new Z,er=new Z,Ss=new Z,Ao=new Z,Co=new Z,tr=new Z;function yl(n,e,t,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){tr.fromArray(n,s);const a=r.x*Math.abs(tr.x)+r.y*Math.abs(tr.y)+r.z*Math.abs(tr.z),l=e.dot(tr),c=t.dot(tr),u=i.dot(tr);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}const kx=new mo,Es=new Z,Ml=new Z;class go{constructor(e=new Z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):kx.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Es.subVectors(e,this.center);const t=Es.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(Es,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ml.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Es.copy(e.center).add(Ml)),this.expandByPoint(Es.copy(e.center).sub(Ml))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const ci=new Z,Sl=new Z,Ro=new Z,Pi=new Z,El=new Z,Po=new Z,bl=new Z;class Za{constructor(e=new Z,t=new Z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ci)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=ci.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ci.copy(this.origin).addScaledVector(this.direction,t),ci.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){Sl.copy(e).add(t).multiplyScalar(.5),Ro.copy(t).sub(e).normalize(),Pi.copy(this.origin).sub(Sl);const s=e.distanceTo(t)*.5,o=-this.direction.dot(Ro),a=Pi.dot(this.direction),l=-Pi.dot(Ro),c=Pi.lengthSq(),u=Math.abs(1-o*o);let f,d,m,g;if(u>0)if(f=o*l-a,d=o*a-l,g=s*u,f>=0)if(d>=-g)if(d<=g){const _=1/u;f*=_,d*=_,m=f*(f+o*d+2*a)+d*(o*f+d+2*l)+c}else d=s,f=Math.max(0,-(o*d+a)),m=-f*f+d*(d+2*l)+c;else d=-s,f=Math.max(0,-(o*d+a)),m=-f*f+d*(d+2*l)+c;else d<=-g?(f=Math.max(0,-(-o*s+a)),d=f>0?-s:Math.min(Math.max(-s,-l),s),m=-f*f+d*(d+2*l)+c):d<=g?(f=0,d=Math.min(Math.max(-s,-l),s),m=d*(d+2*l)+c):(f=Math.max(0,-(o*s+a)),d=f>0?s:Math.min(Math.max(-s,-l),s),m=-f*f+d*(d+2*l)+c);else d=o>0?-s:s,f=Math.max(0,-(o*d+a)),m=-f*f+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy(Sl).addScaledVector(Ro,d),m}intersectSphere(e,t){ci.subVectors(e.center,this.origin);const i=ci.dot(this.direction),r=ci.dot(ci)-i*i,s=e.radius*e.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,o,a,l;const c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),u>=0?(s=(e.min.y-d.y)*u,o=(e.max.y-d.y)*u):(s=(e.max.y-d.y)*u,o=(e.min.y-d.y)*u),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),f>=0?(a=(e.min.z-d.z)*f,l=(e.max.z-d.z)*f):(a=(e.max.z-d.z)*f,l=(e.min.z-d.z)*f),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,ci)!==null}intersectTriangle(e,t,i,r,s){El.subVectors(t,e),Po.subVectors(i,e),bl.crossVectors(El,Po);let o=this.direction.dot(bl),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Pi.subVectors(this.origin,e);const l=a*this.direction.dot(Po.crossVectors(Pi,Po));if(l<0)return null;const c=a*this.direction.dot(El.cross(Pi));if(c<0||l+c>o)return null;const u=-a*Pi.dot(bl);return u<0?null:this.at(u/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Et{constructor(e,t,i,r,s,o,a,l,c,u,f,d,m,g,_,p){Et.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,c,u,f,d,m,g,_,p)}set(e,t,i,r,s,o,a,l,c,u,f,d,m,g,_,p){const h=this.elements;return h[0]=e,h[4]=t,h[8]=i,h[12]=r,h[1]=s,h[5]=o,h[9]=a,h[13]=l,h[2]=c,h[6]=u,h[10]=f,h[14]=d,h[3]=m,h[7]=g,h[11]=_,h[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Et().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,r=1/Br.setFromMatrixColumn(e,0).length(),s=1/Br.setFromMatrixColumn(e,1).length(),o=1/Br.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),f=Math.sin(s);if(e.order==="XYZ"){const d=o*u,m=o*f,g=a*u,_=a*f;t[0]=l*u,t[4]=-l*f,t[8]=c,t[1]=m+g*c,t[5]=d-_*c,t[9]=-a*l,t[2]=_-d*c,t[6]=g+m*c,t[10]=o*l}else if(e.order==="YXZ"){const d=l*u,m=l*f,g=c*u,_=c*f;t[0]=d+_*a,t[4]=g*a-m,t[8]=o*c,t[1]=o*f,t[5]=o*u,t[9]=-a,t[2]=m*a-g,t[6]=_+d*a,t[10]=o*l}else if(e.order==="ZXY"){const d=l*u,m=l*f,g=c*u,_=c*f;t[0]=d-_*a,t[4]=-o*f,t[8]=g+m*a,t[1]=m+g*a,t[5]=o*u,t[9]=_-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){const d=o*u,m=o*f,g=a*u,_=a*f;t[0]=l*u,t[4]=g*c-m,t[8]=d*c+_,t[1]=l*f,t[5]=_*c+d,t[9]=m*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){const d=o*l,m=o*c,g=a*l,_=a*c;t[0]=l*u,t[4]=_-d*f,t[8]=g*f+m,t[1]=f,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=m*f+g,t[10]=d-_*f}else if(e.order==="XZY"){const d=o*l,m=o*c,g=a*l,_=a*c;t[0]=l*u,t[4]=-f,t[8]=c*u,t[1]=d*f+_,t[5]=o*u,t[9]=m*f-g,t[2]=g*f-m,t[6]=a*u,t[10]=_*f+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(zx,e,Hx)}lookAt(e,t,i){const r=this.elements;return gn.subVectors(e,t),gn.lengthSq()===0&&(gn.z=1),gn.normalize(),Li.crossVectors(i,gn),Li.lengthSq()===0&&(Math.abs(i.z)===1?gn.x+=1e-4:gn.z+=1e-4,gn.normalize(),Li.crossVectors(i,gn)),Li.normalize(),Lo.crossVectors(gn,Li),r[0]=Li.x,r[4]=Lo.x,r[8]=gn.x,r[1]=Li.y,r[5]=Lo.y,r[9]=gn.y,r[2]=Li.z,r[6]=Lo.z,r[10]=gn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],u=i[1],f=i[5],d=i[9],m=i[13],g=i[2],_=i[6],p=i[10],h=i[14],y=i[3],M=i[7],S=i[11],D=i[15],L=r[0],R=r[4],P=r[8],E=r[12],v=r[1],U=r[5],T=r[9],F=r[13],O=r[2],G=r[6],k=r[10],K=r[14],H=r[3],me=r[7],ve=r[11],Se=r[15];return s[0]=o*L+a*v+l*O+c*H,s[4]=o*R+a*U+l*G+c*me,s[8]=o*P+a*T+l*k+c*ve,s[12]=o*E+a*F+l*K+c*Se,s[1]=u*L+f*v+d*O+m*H,s[5]=u*R+f*U+d*G+m*me,s[9]=u*P+f*T+d*k+m*ve,s[13]=u*E+f*F+d*K+m*Se,s[2]=g*L+_*v+p*O+h*H,s[6]=g*R+_*U+p*G+h*me,s[10]=g*P+_*T+p*k+h*ve,s[14]=g*E+_*F+p*K+h*Se,s[3]=y*L+M*v+S*O+D*H,s[7]=y*R+M*U+S*G+D*me,s[11]=y*P+M*T+S*k+D*ve,s[15]=y*E+M*F+S*K+D*Se,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],f=e[6],d=e[10],m=e[14],g=e[3],_=e[7],p=e[11],h=e[15];return g*(+s*l*f-r*c*f-s*a*d+i*c*d+r*a*m-i*l*m)+_*(+t*l*m-t*c*d+s*o*d-r*o*m+r*c*u-s*l*u)+p*(+t*c*f-t*a*m-s*o*f+i*o*m+s*a*u-i*c*u)+h*(-r*a*u-t*l*f+t*a*d+r*o*f-i*o*d+i*l*u)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],f=e[9],d=e[10],m=e[11],g=e[12],_=e[13],p=e[14],h=e[15],y=f*p*c-_*d*c+_*l*m-a*p*m-f*l*h+a*d*h,M=g*d*c-u*p*c-g*l*m+o*p*m+u*l*h-o*d*h,S=u*_*c-g*f*c+g*a*m-o*_*m-u*a*h+o*f*h,D=g*f*l-u*_*l-g*a*d+o*_*d+u*a*p-o*f*p,L=t*y+i*M+r*S+s*D;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const R=1/L;return e[0]=y*R,e[1]=(_*d*s-f*p*s-_*r*m+i*p*m+f*r*h-i*d*h)*R,e[2]=(a*p*s-_*l*s+_*r*c-i*p*c-a*r*h+i*l*h)*R,e[3]=(f*l*s-a*d*s-f*r*c+i*d*c+a*r*m-i*l*m)*R,e[4]=M*R,e[5]=(u*p*s-g*d*s+g*r*m-t*p*m-u*r*h+t*d*h)*R,e[6]=(g*l*s-o*p*s-g*r*c+t*p*c+o*r*h-t*l*h)*R,e[7]=(o*d*s-u*l*s+u*r*c-t*d*c-o*r*m+t*l*m)*R,e[8]=S*R,e[9]=(g*f*s-u*_*s-g*i*m+t*_*m+u*i*h-t*f*h)*R,e[10]=(o*_*s-g*a*s+g*i*c-t*_*c-o*i*h+t*a*h)*R,e[11]=(u*a*s-o*f*s-u*i*c+t*f*c+o*i*m-t*a*m)*R,e[12]=D*R,e[13]=(u*_*r-g*f*r+g*i*d-t*_*d-u*i*p+t*f*p)*R,e[14]=(g*a*r-o*_*r-g*i*l+t*_*l+o*i*p-t*a*p)*R,e[15]=(o*f*r-u*a*r+u*i*l-t*f*l-o*i*d+t*a*d)*R,this}scale(e){const t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),r=Math.sin(t),s=1-i,o=e.x,a=e.y,l=e.z,c=s*o,u=s*a;return this.set(c*o+i,c*a-r*l,c*l+r*a,0,c*a+r*l,u*a+i,u*l-r*o,0,c*l-r*a,u*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){const r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,u=o+o,f=a+a,d=s*c,m=s*u,g=s*f,_=o*u,p=o*f,h=a*f,y=l*c,M=l*u,S=l*f,D=i.x,L=i.y,R=i.z;return r[0]=(1-(_+h))*D,r[1]=(m+S)*D,r[2]=(g-M)*D,r[3]=0,r[4]=(m-S)*L,r[5]=(1-(d+h))*L,r[6]=(p+y)*L,r[7]=0,r[8]=(g+M)*R,r[9]=(p-y)*R,r[10]=(1-(d+_))*R,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){const r=this.elements;let s=Br.set(r[0],r[1],r[2]).length();const o=Br.set(r[4],r[5],r[6]).length(),a=Br.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],Vn.copy(this);const c=1/s,u=1/o,f=1/a;return Vn.elements[0]*=c,Vn.elements[1]*=c,Vn.elements[2]*=c,Vn.elements[4]*=u,Vn.elements[5]*=u,Vn.elements[6]*=u,Vn.elements[8]*=f,Vn.elements[9]*=f,Vn.elements[10]*=f,t.setFromRotationMatrix(Vn),i.x=s,i.y=o,i.z=a,this}makePerspective(e,t,i,r,s,o,a=yi){const l=this.elements,c=2*s/(t-e),u=2*s/(i-r),f=(t+e)/(t-e),d=(i+r)/(i-r);let m,g;if(a===yi)m=-(o+s)/(o-s),g=-2*o*s/(o-s);else if(a===Ta)m=-o/(o-s),g=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,r,s,o,a=yi){const l=this.elements,c=1/(t-e),u=1/(i-r),f=1/(o-s),d=(t+e)*c,m=(i+r)*u;let g,_;if(a===yi)g=(o+s)*f,_=-2*f;else if(a===Ta)g=s*f,_=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-m,l[2]=0,l[6]=0,l[10]=_,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const Br=new Z,Vn=new Et,zx=new Z(0,0,0),Hx=new Z(1,1,1),Li=new Z,Lo=new Z,gn=new Z,Kf=new Et,jf=new po;class bi{constructor(e=0,t=0,i=0,r=bi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],u=r[9],f=r[2],d=r[6],m=r[10];switch(t){case"XYZ":this._y=Math.asin(nt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-nt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(nt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,m),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-nt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,m),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(nt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-nt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Kf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Kf,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return jf.setFromEuler(this),this.setFromQuaternion(jf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}bi.DEFAULT_ORDER="XYZ";class Ru{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Vx=0;const Zf=new Z,kr=new po,ui=new Et,Do=new Z,bs=new Z,Gx=new Z,Wx=new po,Jf=new Z(1,0,0),Qf=new Z(0,1,0),ed=new Z(0,0,1),td={type:"added"},$x={type:"removed"},zr={type:"childadded",child:null},Tl={type:"childremoved",child:null};class sn extends ds{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Vx++}),this.uuid=ho(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=sn.DEFAULT_UP.clone();const e=new Z,t=new bi,i=new po,r=new Z(1,1,1);function s(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Et},normalMatrix:{value:new je}}),this.matrix=new Et,this.matrixWorld=new Et,this.matrixAutoUpdate=sn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=sn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ru,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return kr.setFromAxisAngle(e,t),this.quaternion.multiply(kr),this}rotateOnWorldAxis(e,t){return kr.setFromAxisAngle(e,t),this.quaternion.premultiply(kr),this}rotateX(e){return this.rotateOnAxis(Jf,e)}rotateY(e){return this.rotateOnAxis(Qf,e)}rotateZ(e){return this.rotateOnAxis(ed,e)}translateOnAxis(e,t){return Zf.copy(e).applyQuaternion(this.quaternion),this.position.add(Zf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Jf,e)}translateY(e){return this.translateOnAxis(Qf,e)}translateZ(e){return this.translateOnAxis(ed,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ui.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Do.copy(e):Do.set(e,t,i);const r=this.parent;this.updateWorldMatrix(!0,!1),bs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ui.lookAt(bs,Do,this.up):ui.lookAt(Do,bs,this.up),this.quaternion.setFromRotationMatrix(ui),r&&(ui.extractRotation(r.matrixWorld),kr.setFromRotationMatrix(ui),this.quaternion.premultiply(kr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(td),zr.child=e,this.dispatchEvent(zr),zr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent($x),Tl.child=e,this.dispatchEvent(Tl),Tl.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ui.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ui.multiply(e.parent.matrixWorld)),e.applyMatrix4(ui),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(td),zr.child=e,this.dispatchEvent(zr),zr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){const o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(bs,e,Gx),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(bs,Wx,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const f=l[c];s(e.shapes,f)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];r.animations.push(s(e.animations,l))}}if(t){const a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),f=o(e.shapes),d=o(e.skeletons),m=o(e.animations),g=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),f.length>0&&(i.shapes=f),d.length>0&&(i.skeletons=d),m.length>0&&(i.animations=m),g.length>0&&(i.nodes=g)}return i.object=r,i;function o(a){const l=[];for(const c in a){const u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}}sn.DEFAULT_UP=new Z(0,1,0);sn.DEFAULT_MATRIX_AUTO_UPDATE=!0;sn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Gn=new Z,fi=new Z,wl=new Z,di=new Z,Hr=new Z,Vr=new Z,nd=new Z,Al=new Z,Cl=new Z,Rl=new Z,Pl=new At,Ll=new At,Dl=new At;class Dn{constructor(e=new Z,t=new Z,i=new Z){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),Gn.subVectors(e,t),r.cross(Gn);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){Gn.subVectors(r,t),fi.subVectors(i,t),wl.subVectors(e,t);const o=Gn.dot(Gn),a=Gn.dot(fi),l=Gn.dot(wl),c=fi.dot(fi),u=fi.dot(wl),f=o*c-a*a;if(f===0)return s.set(0,0,0),null;const d=1/f,m=(c*l-a*u)*d,g=(o*u-a*l)*d;return s.set(1-m-g,g,m)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,di)===null?!1:di.x>=0&&di.y>=0&&di.x+di.y<=1}static getInterpolation(e,t,i,r,s,o,a,l){return this.getBarycoord(e,t,i,r,di)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,di.x),l.addScaledVector(o,di.y),l.addScaledVector(a,di.z),l)}static getInterpolatedAttribute(e,t,i,r,s,o){return Pl.setScalar(0),Ll.setScalar(0),Dl.setScalar(0),Pl.fromBufferAttribute(e,t),Ll.fromBufferAttribute(e,i),Dl.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(Pl,s.x),o.addScaledVector(Ll,s.y),o.addScaledVector(Dl,s.z),o}static isFrontFacing(e,t,i,r){return Gn.subVectors(i,t),fi.subVectors(e,t),Gn.cross(fi).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Gn.subVectors(this.c,this.b),fi.subVectors(this.a,this.b),Gn.cross(fi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Dn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Dn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return Dn.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return Dn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Dn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,r=this.b,s=this.c;let o,a;Hr.subVectors(r,i),Vr.subVectors(s,i),Al.subVectors(e,i);const l=Hr.dot(Al),c=Vr.dot(Al);if(l<=0&&c<=0)return t.copy(i);Cl.subVectors(e,r);const u=Hr.dot(Cl),f=Vr.dot(Cl);if(u>=0&&f<=u)return t.copy(r);const d=l*f-u*c;if(d<=0&&l>=0&&u<=0)return o=l/(l-u),t.copy(i).addScaledVector(Hr,o);Rl.subVectors(e,s);const m=Hr.dot(Rl),g=Vr.dot(Rl);if(g>=0&&m<=g)return t.copy(s);const _=m*c-l*g;if(_<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(i).addScaledVector(Vr,a);const p=u*g-m*f;if(p<=0&&f-u>=0&&m-g>=0)return nd.subVectors(s,r),a=(f-u)/(f-u+(m-g)),t.copy(r).addScaledVector(nd,a);const h=1/(p+_+d);return o=_*h,a=d*h,t.copy(i).addScaledVector(Hr,o).addScaledVector(Vr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Kp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Di={h:0,s:0,l:0},Uo={h:0,s:0,l:0};function Ul(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class et{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=xn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ot.toWorkingColorSpace(this,t),this}setRGB(e,t,i,r=ot.workingColorSpace){return this.r=e,this.g=t,this.b=i,ot.toWorkingColorSpace(this,r),this}setHSL(e,t,i,r=ot.workingColorSpace){if(e=Cx(e,1),t=nt(t,0,1),i=nt(i,0,1),t===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=Ul(o,s,e+1/3),this.g=Ul(o,s,e),this.b=Ul(o,s,e-1/3)}return ot.toWorkingColorSpace(this,r),this}setStyle(e,t=xn){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=xn){const i=Kp[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Si(e.r),this.g=Si(e.g),this.b=Si(e.b),this}copyLinearToSRGB(e){return this.r=Qr(e.r),this.g=Qr(e.g),this.b=Qr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=xn){return ot.fromWorkingColorSpace(Kt.copy(this),e),Math.round(nt(Kt.r*255,0,255))*65536+Math.round(nt(Kt.g*255,0,255))*256+Math.round(nt(Kt.b*255,0,255))}getHexString(e=xn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ot.workingColorSpace){ot.fromWorkingColorSpace(Kt.copy(this),t);const i=Kt.r,r=Kt.g,s=Kt.b,o=Math.max(i,r,s),a=Math.min(i,r,s);let l,c;const u=(a+o)/2;if(a===o)l=0,c=0;else{const f=o-a;switch(c=u<=.5?f/(o+a):f/(2-o-a),o){case i:l=(r-s)/f+(r<s?6:0);break;case r:l=(s-i)/f+2;break;case s:l=(i-r)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=ot.workingColorSpace){return ot.fromWorkingColorSpace(Kt.copy(this),t),e.r=Kt.r,e.g=Kt.g,e.b=Kt.b,e}getStyle(e=xn){ot.fromWorkingColorSpace(Kt.copy(this),e);const t=Kt.r,i=Kt.g,r=Kt.b;return e!==xn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Di),this.setHSL(Di.h+e,Di.s+t,Di.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Di),e.getHSL(Uo);const i=gl(Di.h,Uo.h,t),r=gl(Di.s,Uo.s,t),s=gl(Di.l,Uo.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Kt=new et;et.NAMES=Kp;let Xx=0;class hs extends ds{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Xx++}),this.uuid=ho(),this.name="",this.type="Material",this.blending=Zr,this.side=qi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=cc,this.blendDst=uc,this.blendEquation=dr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new et(0,0,0),this.blendAlpha=0,this.depthFunc=ns,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Vf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ur,this.stencilZFail=Ur,this.stencilZPass=Ur,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Zr&&(i.blending=this.blending),this.side!==qi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==cc&&(i.blendSrc=this.blendSrc),this.blendDst!==uc&&(i.blendDst=this.blendDst),this.blendEquation!==dr&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==ns&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Vf&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ur&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Ur&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Ur&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const o=[];for(const a in s){const l=s[a];delete l.metadata,o.push(l)}return o}if(t){const s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class jn extends hs{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new et(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bi,this.combine=Up,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Dt=new Z,Io=new pt;let qx=0;class fn{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:qx++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Gf,this.updateRanges=[],this.gpuType=xi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Io.fromBufferAttribute(this,t),Io.applyMatrix3(e),this.setXY(t,Io.x,Io.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Dt.fromBufferAttribute(this,t),Dt.applyMatrix3(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Dt.fromBufferAttribute(this,t),Dt.applyMatrix4(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Dt.fromBufferAttribute(this,t),Dt.applyNormalMatrix(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Dt.fromBufferAttribute(this,t),Dt.transformDirection(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Ms(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=cn(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ms(t,this.array)),t}setX(e,t){return this.normalized&&(t=cn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ms(t,this.array)),t}setY(e,t){return this.normalized&&(t=cn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ms(t,this.array)),t}setZ(e,t){return this.normalized&&(t=cn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ms(t,this.array)),t}setW(e,t){return this.normalized&&(t=cn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=cn(t,this.array),i=cn(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=cn(t,this.array),i=cn(i,this.array),r=cn(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=cn(t,this.array),i=cn(i,this.array),r=cn(r,this.array),s=cn(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Gf&&(e.usage=this.usage),e}}class jp extends fn{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class Zp extends fn{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class $t extends fn{constructor(e,t,i){super(new Float32Array(e),t,i)}}let Yx=0;const Cn=new Et,Il=new sn,Gr=new Z,_n=new mo,Ts=new mo,Ht=new Z;class bn extends ds{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Yx++}),this.uuid=ho(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Xp(e)?Zp:jp)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new je().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Cn.makeRotationFromQuaternion(e),this.applyMatrix4(Cn),this}rotateX(e){return Cn.makeRotationX(e),this.applyMatrix4(Cn),this}rotateY(e){return Cn.makeRotationY(e),this.applyMatrix4(Cn),this}rotateZ(e){return Cn.makeRotationZ(e),this.applyMatrix4(Cn),this}translate(e,t,i){return Cn.makeTranslation(e,t,i),this.applyMatrix4(Cn),this}scale(e,t,i){return Cn.makeScale(e,t,i),this.applyMatrix4(Cn),this}lookAt(e){return Il.lookAt(e),Il.updateMatrix(),this.applyMatrix4(Il.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Gr).negate(),this.translate(Gr.x,Gr.y,Gr.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new $t(i,3))}else{const i=Math.min(e.length,t.count);for(let r=0;r<i;r++){const s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new mo);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Z(-1/0,-1/0,-1/0),new Z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){const s=t[i];_n.setFromBufferAttribute(s),this.morphTargetsRelative?(Ht.addVectors(this.boundingBox.min,_n.min),this.boundingBox.expandByPoint(Ht),Ht.addVectors(this.boundingBox.max,_n.max),this.boundingBox.expandByPoint(Ht)):(this.boundingBox.expandByPoint(_n.min),this.boundingBox.expandByPoint(_n.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new go);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Z,1/0);return}if(e){const i=this.boundingSphere.center;if(_n.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){const a=t[s];Ts.setFromBufferAttribute(a),this.morphTargetsRelative?(Ht.addVectors(_n.min,Ts.min),_n.expandByPoint(Ht),Ht.addVectors(_n.max,Ts.max),_n.expandByPoint(Ht)):(_n.expandByPoint(Ts.min),_n.expandByPoint(Ts.max))}_n.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)Ht.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(Ht));if(t)for(let s=0,o=t.length;s<o;s++){const a=t[s],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Ht.fromBufferAttribute(a,c),l&&(Gr.fromBufferAttribute(e,c),Ht.add(Gr)),r=Math.max(r,i.distanceToSquared(Ht))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new fn(new Float32Array(4*i.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let P=0;P<i.count;P++)a[P]=new Z,l[P]=new Z;const c=new Z,u=new Z,f=new Z,d=new pt,m=new pt,g=new pt,_=new Z,p=new Z;function h(P,E,v){c.fromBufferAttribute(i,P),u.fromBufferAttribute(i,E),f.fromBufferAttribute(i,v),d.fromBufferAttribute(s,P),m.fromBufferAttribute(s,E),g.fromBufferAttribute(s,v),u.sub(c),f.sub(c),m.sub(d),g.sub(d);const U=1/(m.x*g.y-g.x*m.y);isFinite(U)&&(_.copy(u).multiplyScalar(g.y).addScaledVector(f,-m.y).multiplyScalar(U),p.copy(f).multiplyScalar(m.x).addScaledVector(u,-g.x).multiplyScalar(U),a[P].add(_),a[E].add(_),a[v].add(_),l[P].add(p),l[E].add(p),l[v].add(p))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let P=0,E=y.length;P<E;++P){const v=y[P],U=v.start,T=v.count;for(let F=U,O=U+T;F<O;F+=3)h(e.getX(F+0),e.getX(F+1),e.getX(F+2))}const M=new Z,S=new Z,D=new Z,L=new Z;function R(P){D.fromBufferAttribute(r,P),L.copy(D);const E=a[P];M.copy(E),M.sub(D.multiplyScalar(D.dot(E))).normalize(),S.crossVectors(L,E);const U=S.dot(l[P])<0?-1:1;o.setXYZW(P,M.x,M.y,M.z,U)}for(let P=0,E=y.length;P<E;++P){const v=y[P],U=v.start,T=v.count;for(let F=U,O=U+T;F<O;F+=3)R(e.getX(F+0)),R(e.getX(F+1)),R(e.getX(F+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new fn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,m=i.count;d<m;d++)i.setXYZ(d,0,0,0);const r=new Z,s=new Z,o=new Z,a=new Z,l=new Z,c=new Z,u=new Z,f=new Z;if(e)for(let d=0,m=e.count;d<m;d+=3){const g=e.getX(d+0),_=e.getX(d+1),p=e.getX(d+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,_),o.fromBufferAttribute(t,p),u.subVectors(o,s),f.subVectors(r,s),u.cross(f),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,p),a.add(u),l.add(u),c.add(u),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let d=0,m=t.count;d<m;d+=3)r.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),u.subVectors(o,s),f.subVectors(r,s),u.cross(f),i.setXYZ(d+0,u.x,u.y,u.z),i.setXYZ(d+1,u.x,u.y,u.z),i.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Ht.fromBufferAttribute(e,t),Ht.normalize(),e.setXYZ(t,Ht.x,Ht.y,Ht.z)}toNonIndexed(){function e(a,l){const c=a.array,u=a.itemSize,f=a.normalized,d=new c.constructor(l.length*u);let m=0,g=0;for(let _=0,p=l.length;_<p;_++){a.isInterleavedBufferAttribute?m=l[_]*a.data.stride+a.offset:m=l[_]*u;for(let h=0;h<u;h++)d[g++]=c[m++]}return new fn(d,u,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new bn,i=this.index.array,r=this.attributes;for(const a in r){const l=r[a],c=e(l,i);t.setAttribute(a,c)}const s=this.morphAttributes;for(const a in s){const l=[],c=s[a];for(let u=0,f=c.length;u<f;u++){const d=c[u],m=e(d,i);l.push(m)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let f=0,d=c.length;f<d;f++){const m=c[f];u.push(m.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone(t));const r=e.attributes;for(const c in r){const u=r[c];this.setAttribute(c,u.clone(t))}const s=e.morphAttributes;for(const c in s){const u=[],f=s[c];for(let d=0,m=f.length;d<m;d++)u.push(f[d].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let c=0,u=o.length;c<u;c++){const f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const id=new Et,nr=new Za,Fo=new go,rd=new Z,No=new Z,Oo=new Z,Bo=new Z,Fl=new Z,ko=new Z,sd=new Z,zo=new Z;class It extends sn{constructor(e=new bn,t=new jn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(r,e);const a=this.morphTargetInfluences;if(s&&a){ko.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const u=a[l],f=s[l];u!==0&&(Fl.fromBufferAttribute(f,e),o?ko.addScaledVector(Fl,u):ko.addScaledVector(Fl.sub(t),u))}t.add(ko)}return t}raycast(e,t){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Fo.copy(i.boundingSphere),Fo.applyMatrix4(s),nr.copy(e.ray).recast(e.near),!(Fo.containsPoint(nr.origin)===!1&&(nr.intersectSphere(Fo,rd)===null||nr.origin.distanceToSquared(rd)>(e.far-e.near)**2))&&(id.copy(s).invert(),nr.copy(e.ray).applyMatrix4(id),!(i.boundingBox!==null&&nr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,nr)))}_computeIntersections(e,t,i){let r;const s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,f=s.attributes.normal,d=s.groups,m=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){const p=d[g],h=o[p.materialIndex],y=Math.max(p.start,m.start),M=Math.min(a.count,Math.min(p.start+p.count,m.start+m.count));for(let S=y,D=M;S<D;S+=3){const L=a.getX(S),R=a.getX(S+1),P=a.getX(S+2);r=Ho(this,h,e,i,c,u,f,L,R,P),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{const g=Math.max(0,m.start),_=Math.min(a.count,m.start+m.count);for(let p=g,h=_;p<h;p+=3){const y=a.getX(p),M=a.getX(p+1),S=a.getX(p+2);r=Ho(this,o,e,i,c,u,f,y,M,S),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){const p=d[g],h=o[p.materialIndex],y=Math.max(p.start,m.start),M=Math.min(l.count,Math.min(p.start+p.count,m.start+m.count));for(let S=y,D=M;S<D;S+=3){const L=S,R=S+1,P=S+2;r=Ho(this,h,e,i,c,u,f,L,R,P),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{const g=Math.max(0,m.start),_=Math.min(l.count,m.start+m.count);for(let p=g,h=_;p<h;p+=3){const y=p,M=p+1,S=p+2;r=Ho(this,o,e,i,c,u,f,y,M,S),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}}}function Kx(n,e,t,i,r,s,o,a){let l;if(e.side===pn?l=i.intersectTriangle(o,s,r,!0,a):l=i.intersectTriangle(r,s,o,e.side===qi,a),l===null)return null;zo.copy(a),zo.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(zo);return c<t.near||c>t.far?null:{distance:c,point:zo.clone(),object:n}}function Ho(n,e,t,i,r,s,o,a,l,c){n.getVertexPosition(a,No),n.getVertexPosition(l,Oo),n.getVertexPosition(c,Bo);const u=Kx(n,e,t,i,No,Oo,Bo,sd);if(u){const f=new Z;Dn.getBarycoord(sd,No,Oo,Bo,f),r&&(u.uv=Dn.getInterpolatedAttribute(r,a,l,c,f,new pt)),s&&(u.uv1=Dn.getInterpolatedAttribute(s,a,l,c,f,new pt)),o&&(u.normal=Dn.getInterpolatedAttribute(o,a,l,c,f,new Z),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const d={a,b:l,c,normal:new Z,materialIndex:0};Dn.getNormal(No,Oo,Bo,d.normal),u.face=d,u.barycoord=f}return u}class _o extends bn{constructor(e=1,t=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const l=[],c=[],u=[],f=[];let d=0,m=0;g("z","y","x",-1,-1,i,t,e,o,s,0),g("z","y","x",1,-1,i,t,-e,o,s,1),g("x","z","y",1,1,e,i,t,r,o,2),g("x","z","y",1,-1,e,i,-t,r,o,3),g("x","y","z",1,-1,e,t,i,r,s,4),g("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new $t(c,3)),this.setAttribute("normal",new $t(u,3)),this.setAttribute("uv",new $t(f,2));function g(_,p,h,y,M,S,D,L,R,P,E){const v=S/R,U=D/P,T=S/2,F=D/2,O=L/2,G=R+1,k=P+1;let K=0,H=0;const me=new Z;for(let ve=0;ve<k;ve++){const Se=ve*U-F;for(let Ne=0;Ne<G;Ne++){const Ve=Ne*v-T;me[_]=Ve*y,me[p]=Se*M,me[h]=O,c.push(me.x,me.y,me.z),me[_]=0,me[p]=0,me[h]=L>0?1:-1,u.push(me.x,me.y,me.z),f.push(Ne/R),f.push(1-ve/P),K+=1}}for(let ve=0;ve<P;ve++)for(let Se=0;Se<R;Se++){const Ne=d+Se+G*ve,Ve=d+Se+G*(ve+1),se=d+(Se+1)+G*(ve+1),V=d+(Se+1)+G*ve;l.push(Ne,Ve,V),l.push(Ve,se,V),H+=6}a.addGroup(m,H,E),m+=H,d+=K}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new _o(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function ls(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function tn(n){const e={};for(let t=0;t<n.length;t++){const i=ls(n[t]);for(const r in i)e[r]=i[r]}return e}function jx(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Jp(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ot.workingColorSpace}const Zx={clone:ls,merge:tn};var Jx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Qx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Bn extends hs{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Jx,this.fragmentShader=Qx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ls(e.uniforms),this.uniformsGroups=jx(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class Qp extends sn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Et,this.projectionMatrix=new Et,this.projectionMatrixInverse=new Et,this.coordinateSystem=yi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Ui=new Z,od=new pt,ad=new pt;class Pn extends Qp{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=qc*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(aa*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return qc*2*Math.atan(Math.tan(aa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Ui.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ui.x,Ui.y).multiplyScalar(-e/Ui.z),Ui.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ui.x,Ui.y).multiplyScalar(-e/Ui.z)}getViewSize(e,t){return this.getViewBounds(e,od,ad),t.subVectors(ad,od)}setViewOffset(e,t,i,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(aa*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*i/c,r*=o.width/l,i*=o.height/c}const a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Wr=-90,$r=1;class ey extends sn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new Pn(Wr,$r,e,t);r.layers=this.layers,this.add(r);const s=new Pn(Wr,$r,e,t);s.layers=this.layers,this.add(s);const o=new Pn(Wr,$r,e,t);o.layers=this.layers,this.add(o);const a=new Pn(Wr,$r,e,t);a.layers=this.layers,this.add(a);const l=new Pn(Wr,$r,e,t);l.layers=this.layers,this.add(l);const c=new Pn(Wr,$r,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,r,s,o,a,l]=t;for(const c of t)this.remove(c);if(e===yi)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ta)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,l,c,u]=this.children,f=e.getRenderTarget(),d=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,s),e.setRenderTarget(i,1,r),e.render(t,o),e.setRenderTarget(i,2,r),e.render(t,a),e.setRenderTarget(i,3,r),e.render(t,l),e.setRenderTarget(i,4,r),e.render(t,c),i.texture.generateMipmaps=_,e.setRenderTarget(i,5,r),e.render(t,u),e.setRenderTarget(f,d,m),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class em extends Jt{constructor(e,t,i,r,s,o,a,l,c,u){e=e!==void 0?e:[],t=t!==void 0?t:is,super(e,t,i,r,s,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class ty extends Tr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new em(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:un}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new _o(5,5,5),s=new Bn({name:"CubemapFromEquirect",uniforms:ls(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:pn,blending:Vi});s.uniforms.tEquirect.value=t;const o=new It(r,s),a=t.minFilter;return t.minFilter===gr&&(t.minFilter=un),new ey(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,i,r){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(s)}}class Kr extends sn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const ny={type:"move"};class Nl{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Kr,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Kr,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Kr,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Z),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(const _ of e.hand.values()){const p=t.getJointPose(_,i),h=this._getHandJoint(c,_);p!==null&&(h.matrix.fromArray(p.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=p.radius),h.visible=p!==null}const u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],d=u.position.distanceTo(f.position),m=.02,g=.005;c.inputState.pinching&&d>m+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=m-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(ny)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new Kr;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}class ld extends sn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new bi,this.environmentIntensity=1,this.environmentRotation=new bi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class tm extends Jt{constructor(e=null,t=1,i=1,r,s,o,a,l,c=Sn,u=Sn,f,d){super(null,o,a,l,c,u,r,s,f,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Ol=new Z,iy=new Z,ry=new je;class lr{constructor(e=new Z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const r=Ol.subVectors(i,t).cross(iy.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(Ol),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||ry.getNormalMatrix(e),r=this.coplanarPoint(Ol).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ir=new go,Vo=new Z;class nm{constructor(e=new lr,t=new lr,i=new lr,r=new lr,s=new lr,o=new lr){this.planes=[e,t,i,r,s,o]}set(e,t,i,r,s,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=yi){const i=this.planes,r=e.elements,s=r[0],o=r[1],a=r[2],l=r[3],c=r[4],u=r[5],f=r[6],d=r[7],m=r[8],g=r[9],_=r[10],p=r[11],h=r[12],y=r[13],M=r[14],S=r[15];if(i[0].setComponents(l-s,d-c,p-m,S-h).normalize(),i[1].setComponents(l+s,d+c,p+m,S+h).normalize(),i[2].setComponents(l+o,d+u,p+g,S+y).normalize(),i[3].setComponents(l-o,d-u,p-g,S-y).normalize(),i[4].setComponents(l-a,d-f,p-_,S-M).normalize(),t===yi)i[5].setComponents(l+a,d+f,p+_,S+M).normalize();else if(t===Ta)i[5].setComponents(a,f,_,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ir.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ir.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ir)}intersectsSprite(e){return ir.center.set(0,0,0),ir.radius=.7071067811865476,ir.applyMatrix4(e.matrixWorld),this.intersectsSphere(ir)}intersectsSphere(e){const t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const r=t[i];if(Vo.x=r.normal.x>0?e.max.x:e.min.x,Vo.y=r.normal.y>0?e.max.y:e.min.y,Vo.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Vo)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class im extends hs{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new et(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const wa=new Z,Aa=new Z,cd=new Et,ws=new Za,Go=new go,Bl=new Z,ud=new Z;class sy extends sn{constructor(e=new bn,t=new im){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[0];for(let r=1,s=t.count;r<s;r++)wa.fromBufferAttribute(t,r-1),Aa.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=wa.distanceTo(Aa);e.setAttribute("lineDistance",new $t(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const i=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Go.copy(i.boundingSphere),Go.applyMatrix4(r),Go.radius+=s,e.ray.intersectsSphere(Go)===!1)return;cd.copy(r).invert(),ws.copy(e.ray).applyMatrix4(cd);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=i.index,d=i.attributes.position;if(u!==null){const m=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let _=m,p=g-1;_<p;_+=c){const h=u.getX(_),y=u.getX(_+1),M=Wo(this,e,ws,l,h,y,_);M&&t.push(M)}if(this.isLineLoop){const _=u.getX(g-1),p=u.getX(m),h=Wo(this,e,ws,l,_,p,g-1);h&&t.push(h)}}else{const m=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let _=m,p=g-1;_<p;_+=c){const h=Wo(this,e,ws,l,_,_+1,_);h&&t.push(h)}if(this.isLineLoop){const _=Wo(this,e,ws,l,g-1,m,g-1);_&&t.push(_)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function Wo(n,e,t,i,r,s,o){const a=n.geometry.attributes.position;if(wa.fromBufferAttribute(a,r),Aa.fromBufferAttribute(a,s),t.distanceSqToSegment(wa,Aa,Bl,ud)>i)return;Bl.applyMatrix4(n.matrixWorld);const c=e.ray.origin.distanceTo(Bl);if(!(c<e.near||c>e.far))return{distance:c,point:ud.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}const fd=new Z,dd=new Z;class hd extends sy{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[];for(let r=0,s=t.count;r<s;r+=2)fd.fromBufferAttribute(t,r),dd.fromBufferAttribute(t,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+fd.distanceTo(dd);e.setAttribute("lineDistance",new $t(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class oy extends hs{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new et(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const pd=new Et,Yc=new Za,$o=new go,Xo=new Z;class ay extends sn{constructor(e=new bn,t=new oy){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const i=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),$o.copy(i.boundingSphere),$o.applyMatrix4(r),$o.radius+=s,e.ray.intersectsSphere($o)===!1)return;pd.copy(r).invert(),Yc.copy(e.ray).applyMatrix4(pd);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,f=i.attributes.position;if(c!==null){const d=Math.max(0,o.start),m=Math.min(c.count,o.start+o.count);for(let g=d,_=m;g<_;g++){const p=c.getX(g);Xo.fromBufferAttribute(f,p),md(Xo,p,l,r,e,t,this)}}else{const d=Math.max(0,o.start),m=Math.min(f.count,o.start+o.count);for(let g=d,_=m;g<_;g++)Xo.fromBufferAttribute(f,g),md(Xo,g,l,r,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function md(n,e,t,i,r,s,o){const a=Yc.distanceSqToPoint(n);if(a<t){const l=new Z;Yc.closestPointToPoint(n,l),l.applyMatrix4(i);const c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class rm extends Jt{constructor(e,t,i,r,s,o,a,l,c,u=Jr){if(u!==Jr&&u!==os)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&u===Jr&&(i=br),i===void 0&&u===os&&(i=ss),super(null,r,s,o,a,l,u,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:Sn,this.minFilter=l!==void 0?l:Sn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const qo=new Z,Yo=new Z,kl=new Z,Ko=new Dn;class ly extends bn{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){const r=Math.pow(10,4),s=Math.cos(aa*t),o=e.getIndex(),a=e.getAttribute("position"),l=o?o.count:a.count,c=[0,0,0],u=["a","b","c"],f=new Array(3),d={},m=[];for(let g=0;g<l;g+=3){o?(c[0]=o.getX(g),c[1]=o.getX(g+1),c[2]=o.getX(g+2)):(c[0]=g,c[1]=g+1,c[2]=g+2);const{a:_,b:p,c:h}=Ko;if(_.fromBufferAttribute(a,c[0]),p.fromBufferAttribute(a,c[1]),h.fromBufferAttribute(a,c[2]),Ko.getNormal(kl),f[0]=`${Math.round(_.x*r)},${Math.round(_.y*r)},${Math.round(_.z*r)}`,f[1]=`${Math.round(p.x*r)},${Math.round(p.y*r)},${Math.round(p.z*r)}`,f[2]=`${Math.round(h.x*r)},${Math.round(h.y*r)},${Math.round(h.z*r)}`,!(f[0]===f[1]||f[1]===f[2]||f[2]===f[0]))for(let y=0;y<3;y++){const M=(y+1)%3,S=f[y],D=f[M],L=Ko[u[y]],R=Ko[u[M]],P=`${S}_${D}`,E=`${D}_${S}`;E in d&&d[E]?(kl.dot(d[E].normal)<=s&&(m.push(L.x,L.y,L.z),m.push(R.x,R.y,R.z)),d[E]=null):P in d||(d[P]={index0:c[y],index1:c[M],normal:kl.clone()})}}for(const g in d)if(d[g]){const{index0:_,index1:p}=d[g];qo.fromBufferAttribute(a,_),Yo.fromBufferAttribute(a,p),m.push(qo.x,qo.y,qo.z),m.push(Yo.x,Yo.y,Yo.z)}this.setAttribute("position",new $t(m,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}}class wr extends bn{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};const s=e/2,o=t/2,a=Math.floor(i),l=Math.floor(r),c=a+1,u=l+1,f=e/a,d=t/l,m=[],g=[],_=[],p=[];for(let h=0;h<u;h++){const y=h*d-o;for(let M=0;M<c;M++){const S=M*f-s;g.push(S,-y,0),_.push(0,0,1),p.push(M/a),p.push(1-h/l)}}for(let h=0;h<l;h++)for(let y=0;y<a;y++){const M=y+c*h,S=y+c*(h+1),D=y+1+c*(h+1),L=y+1+c*h;m.push(M,S,L),m.push(S,D,L)}this.setIndex(m),this.setAttribute("position",new $t(g,3)),this.setAttribute("normal",new $t(_,3)),this.setAttribute("uv",new $t(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new wr(e.width,e.height,e.widthSegments,e.heightSegments)}}class Pu extends bn{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(o+a,Math.PI);let c=0;const u=[],f=new Z,d=new Z,m=[],g=[],_=[],p=[];for(let h=0;h<=i;h++){const y=[],M=h/i;let S=0;h===0&&o===0?S=.5/t:h===i&&l===Math.PI&&(S=-.5/t);for(let D=0;D<=t;D++){const L=D/t;f.x=-e*Math.cos(r+L*s)*Math.sin(o+M*a),f.y=e*Math.cos(o+M*a),f.z=e*Math.sin(r+L*s)*Math.sin(o+M*a),g.push(f.x,f.y,f.z),d.copy(f).normalize(),_.push(d.x,d.y,d.z),p.push(L+S,1-M),y.push(c++)}u.push(y)}for(let h=0;h<i;h++)for(let y=0;y<t;y++){const M=u[h][y+1],S=u[h][y],D=u[h+1][y],L=u[h+1][y+1];(h!==0||o>0)&&m.push(M,S,L),(h!==i-1||l<Math.PI)&&m.push(S,D,L)}this.setIndex(m),this.setAttribute("position",new $t(g,3)),this.setAttribute("normal",new $t(_,3)),this.setAttribute("uv",new $t(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Pu(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class cy extends hs{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=_x,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class uy extends hs{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const gd={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(this.files[n]=e)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};class fy{constructor(e,t,i){const r=this;let s=!1,o=0,a=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(u){a++,s===!1&&r.onStart!==void 0&&r.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,r.onProgress!==void 0&&r.onProgress(u,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,f){return c.push(u,f),this},this.removeHandler=function(u){const f=c.indexOf(u);return f!==-1&&c.splice(f,2),this},this.getHandler=function(u){for(let f=0,d=c.length;f<d;f+=2){const m=c[f],g=c[f+1];if(m.global&&(m.lastIndex=0),m.test(u))return g}return null}}}const dy=new fy;class Lu{constructor(e){this.manager=e!==void 0?e:dy,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const i=this;return new Promise(function(r,s){i.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}}Lu.DEFAULT_MATERIAL_NAME="__DEFAULT";class hy extends Lu{constructor(e){super(e)}load(e,t,i,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=this,o=gd.get(e);if(o!==void 0)return s.manager.itemStart(e),setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0),o;const a=ro("img");function l(){u(),gd.add(e,this),t&&t(this),s.manager.itemEnd(e)}function c(f){u(),r&&r(f),s.manager.itemError(e),s.manager.itemEnd(e)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),s.manager.itemStart(e),a.src=e,a}}class py extends Lu{constructor(e){super(e)}load(e,t,i,r){const s=new Jt,o=new hy(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){s.image=a,s.needsUpdate=!0,t!==void 0&&t(s)},i,r),s}}class sm extends Qp{constructor(e=-1,t=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,o=i+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class my extends Pn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e,this.index=0}}class gy{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=_d(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=_d();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function _d(){return performance.now()}const vd=new Et;class _y{constructor(e,t,i=0,r=1/0){this.ray=new Za(e,t),this.near=i,this.far=r,this.camera=null,this.layers=new Ru,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return vd.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(vd),this}intersectObject(e,t=!0,i=[]){return Kc(e,this,i,t),i.sort(xd),i}intersectObjects(e,t=!0,i=[]){for(let r=0,s=e.length;r<s;r++)Kc(e[r],this,i,t);return i.sort(xd),i}}function xd(n,e){return n.distance-e.distance}function Kc(n,e,t,i){let r=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(r=!1),r===!0&&i===!0){const s=n.children;for(let o=0,a=s.length;o<a;o++)Kc(s[o],e,t,!0)}}function yd(n,e,t,i){const r=vy(i);switch(t){case Bp:return n*e;case zp:return n*e;case Hp:return n*e*2;case Vp:return n*e/r.components*r.byteLength;case wu:return n*e/r.components*r.byteLength;case Gp:return n*e*2/r.components*r.byteLength;case Au:return n*e*2/r.components*r.byteLength;case kp:return n*e*3/r.components*r.byteLength;case Mn:return n*e*4/r.components*r.byteLength;case Cu:return n*e*4/r.components*r.byteLength;case na:case ia:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case ra:case sa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Sc:case bc:return Math.max(n,16)*Math.max(e,8)/4;case Mc:case Ec:return Math.max(n,8)*Math.max(e,8)/2;case Tc:case wc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Ac:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Cc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Rc:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Pc:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Lc:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Dc:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Uc:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Ic:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Fc:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Nc:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Oc:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Bc:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case kc:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case zc:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Hc:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case oa:case Vc:case Gc:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Wp:case Wc:return Math.ceil(n/4)*Math.ceil(e/4)*8;case $c:case Xc:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function vy(n){switch(n){case Ei:case Fp:return{byteLength:1,components:1};case io:case Np:case fo:return{byteLength:2,components:1};case bu:case Tu:return{byteLength:2,components:4};case br:case Eu:case xi:return{byteLength:4,components:1};case Op:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Su}}));typeof window!="undefined"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Su);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function om(){let n=null,e=!1,t=null,i=null;function r(s,o){t(s,o),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function xy(n){const e=new WeakMap;function t(a,l){const c=a.array,u=a.usage,f=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,u),a.onUploadCallback();let m;if(c instanceof Float32Array)m=n.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?m=n.HALF_FLOAT:m=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=n.SHORT;else if(c instanceof Uint32Array)m=n.UNSIGNED_INT;else if(c instanceof Int32Array)m=n.INT;else if(c instanceof Int8Array)m=n.BYTE;else if(c instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function i(a,l,c){const u=l.array,f=l.updateRanges;if(n.bindBuffer(c,a),f.length===0)n.bufferSubData(c,0,u);else{f.sort((m,g)=>m.start-g.start);let d=0;for(let m=1;m<f.length;m++){const g=f[d],_=f[m];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++d,f[d]=_)}f.length=d+1;for(let m=0,g=f.length;m<g;m++){const _=f[m];n.bufferSubData(c,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}var yy=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,My=`#ifdef USE_ALPHAHASH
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
#endif`,Sy=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ey=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,by=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ty=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,wy=`#ifdef USE_AOMAP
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
#endif`,Ay=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Cy=`#ifdef USE_BATCHING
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
#endif`,Ry=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Py=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ly=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Dy=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Uy=`#ifdef USE_IRIDESCENCE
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
#endif`,Iy=`#ifdef USE_BUMPMAP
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
#endif`,Fy=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ny=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Oy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,By=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ky=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,zy=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Hy=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Vy=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Gy=`#define PI 3.141592653589793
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
} // validated`,Wy=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,$y=`vec3 transformedNormal = objectNormal;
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
#endif`,Xy=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,qy=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Yy=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ky=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,jy="gl_FragColor = linearToOutputTexel( gl_FragColor );",Zy=`vec4 LinearTransferOETF( in vec4 value ) {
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
#endif`,Qy=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,eM=`#ifdef USE_ENVMAP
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
#endif`,tM=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,nM=`#ifdef USE_ENVMAP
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
#endif`,iM=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,rM=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,sM=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,oM=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,aM=`#ifdef USE_GRADIENTMAP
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
}`,lM=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,cM=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,uM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,fM=`uniform bool receiveShadow;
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
#endif`,dM=`#ifdef USE_ENVMAP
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
#endif`,hM=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,pM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,mM=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,gM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,_M=`PhysicalMaterial material;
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
#endif`,vM=`struct PhysicalMaterial {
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
}`,xM=`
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
#endif`,yM=`#if defined( RE_IndirectDiffuse )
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
#endif`,MM=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,SM=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,EM=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,bM=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,TM=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,wM=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,AM=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,CM=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,RM=`#if defined( USE_POINTS_UV )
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
#endif`,PM=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,LM=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,DM=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,UM=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,IM=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,FM=`#ifdef USE_MORPHTARGETS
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
#endif`,NM=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,OM=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,BM=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,kM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,zM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,HM=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,VM=`#ifdef USE_NORMALMAP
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
#endif`,GM=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,WM=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,$M=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,XM=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,qM=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,YM=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,KM=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,jM=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ZM=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,JM=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,QM=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,eS=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,tS=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,nS=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,iS=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,rS=`float getShadowMask() {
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
}`,sS=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,oS=`#ifdef USE_SKINNING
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
#endif`,aS=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,lS=`#ifdef USE_SKINNING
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
#endif`,cS=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,uS=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,fS=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,dS=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,hS=`#ifdef USE_TRANSMISSION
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
#endif`,pS=`#ifdef USE_TRANSMISSION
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
#endif`,mS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_S=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vS=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const xS=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,yS=`uniform sampler2D t2D;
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
}`,MS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,SS=`#ifdef ENVMAP_TYPE_CUBE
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
}`,ES=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,bS=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,TS=`#include <common>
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
}`,wS=`#if DEPTH_PACKING == 3200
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
}`,AS=`#define DISTANCE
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
}`,CS=`#define DISTANCE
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
}`,RS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,PS=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,LS=`uniform float scale;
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
}`,DS=`uniform vec3 diffuse;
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
}`,US=`#include <common>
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
}`,IS=`uniform vec3 diffuse;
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
}`,FS=`#define LAMBERT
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
}`,NS=`#define LAMBERT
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
}`,OS=`#define MATCAP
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
}`,BS=`#define MATCAP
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
}`,kS=`#define NORMAL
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
}`,zS=`#define NORMAL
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
}`,HS=`#define PHONG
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
}`,VS=`#define PHONG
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
}`,GS=`#define STANDARD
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
}`,WS=`#define STANDARD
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
}`,$S=`#define TOON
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
}`,XS=`#define TOON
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
}`,qS=`uniform float size;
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
}`,YS=`uniform vec3 diffuse;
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
}`,KS=`#include <common>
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
}`,jS=`uniform vec3 color;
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
}`,ZS=`uniform float rotation;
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
}`,JS=`uniform vec3 diffuse;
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
}`,Ze={alphahash_fragment:yy,alphahash_pars_fragment:My,alphamap_fragment:Sy,alphamap_pars_fragment:Ey,alphatest_fragment:by,alphatest_pars_fragment:Ty,aomap_fragment:wy,aomap_pars_fragment:Ay,batching_pars_vertex:Cy,batching_vertex:Ry,begin_vertex:Py,beginnormal_vertex:Ly,bsdfs:Dy,iridescence_fragment:Uy,bumpmap_pars_fragment:Iy,clipping_planes_fragment:Fy,clipping_planes_pars_fragment:Ny,clipping_planes_pars_vertex:Oy,clipping_planes_vertex:By,color_fragment:ky,color_pars_fragment:zy,color_pars_vertex:Hy,color_vertex:Vy,common:Gy,cube_uv_reflection_fragment:Wy,defaultnormal_vertex:$y,displacementmap_pars_vertex:Xy,displacementmap_vertex:qy,emissivemap_fragment:Yy,emissivemap_pars_fragment:Ky,colorspace_fragment:jy,colorspace_pars_fragment:Zy,envmap_fragment:Jy,envmap_common_pars_fragment:Qy,envmap_pars_fragment:eM,envmap_pars_vertex:tM,envmap_physical_pars_fragment:dM,envmap_vertex:nM,fog_vertex:iM,fog_pars_vertex:rM,fog_fragment:sM,fog_pars_fragment:oM,gradientmap_pars_fragment:aM,lightmap_pars_fragment:lM,lights_lambert_fragment:cM,lights_lambert_pars_fragment:uM,lights_pars_begin:fM,lights_toon_fragment:hM,lights_toon_pars_fragment:pM,lights_phong_fragment:mM,lights_phong_pars_fragment:gM,lights_physical_fragment:_M,lights_physical_pars_fragment:vM,lights_fragment_begin:xM,lights_fragment_maps:yM,lights_fragment_end:MM,logdepthbuf_fragment:SM,logdepthbuf_pars_fragment:EM,logdepthbuf_pars_vertex:bM,logdepthbuf_vertex:TM,map_fragment:wM,map_pars_fragment:AM,map_particle_fragment:CM,map_particle_pars_fragment:RM,metalnessmap_fragment:PM,metalnessmap_pars_fragment:LM,morphinstance_vertex:DM,morphcolor_vertex:UM,morphnormal_vertex:IM,morphtarget_pars_vertex:FM,morphtarget_vertex:NM,normal_fragment_begin:OM,normal_fragment_maps:BM,normal_pars_fragment:kM,normal_pars_vertex:zM,normal_vertex:HM,normalmap_pars_fragment:VM,clearcoat_normal_fragment_begin:GM,clearcoat_normal_fragment_maps:WM,clearcoat_pars_fragment:$M,iridescence_pars_fragment:XM,opaque_fragment:qM,packing:YM,premultiplied_alpha_fragment:KM,project_vertex:jM,dithering_fragment:ZM,dithering_pars_fragment:JM,roughnessmap_fragment:QM,roughnessmap_pars_fragment:eS,shadowmap_pars_fragment:tS,shadowmap_pars_vertex:nS,shadowmap_vertex:iS,shadowmask_pars_fragment:rS,skinbase_vertex:sS,skinning_pars_vertex:oS,skinning_vertex:aS,skinnormal_vertex:lS,specularmap_fragment:cS,specularmap_pars_fragment:uS,tonemapping_fragment:fS,tonemapping_pars_fragment:dS,transmission_fragment:hS,transmission_pars_fragment:pS,uv_pars_fragment:mS,uv_pars_vertex:gS,uv_vertex:_S,worldpos_vertex:vS,background_vert:xS,background_frag:yS,backgroundCube_vert:MS,backgroundCube_frag:SS,cube_vert:ES,cube_frag:bS,depth_vert:TS,depth_frag:wS,distanceRGBA_vert:AS,distanceRGBA_frag:CS,equirect_vert:RS,equirect_frag:PS,linedashed_vert:LS,linedashed_frag:DS,meshbasic_vert:US,meshbasic_frag:IS,meshlambert_vert:FS,meshlambert_frag:NS,meshmatcap_vert:OS,meshmatcap_frag:BS,meshnormal_vert:kS,meshnormal_frag:zS,meshphong_vert:HS,meshphong_frag:VS,meshphysical_vert:GS,meshphysical_frag:WS,meshtoon_vert:$S,meshtoon_frag:XS,points_vert:qS,points_frag:YS,shadow_vert:KS,shadow_frag:jS,sprite_vert:ZS,sprite_frag:JS},Ee={common:{diffuse:{value:new et(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new je}},envmap:{envMap:{value:null},envMapRotation:{value:new je},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new je},normalScale:{value:new pt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new et(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new et(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0},uvTransform:{value:new je}},sprite:{diffuse:{value:new et(16777215)},opacity:{value:1},center:{value:new pt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}}},ei={basic:{uniforms:tn([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.fog]),vertexShader:Ze.meshbasic_vert,fragmentShader:Ze.meshbasic_frag},lambert:{uniforms:tn([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new et(0)}}]),vertexShader:Ze.meshlambert_vert,fragmentShader:Ze.meshlambert_frag},phong:{uniforms:tn([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new et(0)},specular:{value:new et(1118481)},shininess:{value:30}}]),vertexShader:Ze.meshphong_vert,fragmentShader:Ze.meshphong_frag},standard:{uniforms:tn([Ee.common,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.roughnessmap,Ee.metalnessmap,Ee.fog,Ee.lights,{emissive:{value:new et(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag},toon:{uniforms:tn([Ee.common,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.gradientmap,Ee.fog,Ee.lights,{emissive:{value:new et(0)}}]),vertexShader:Ze.meshtoon_vert,fragmentShader:Ze.meshtoon_frag},matcap:{uniforms:tn([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,{matcap:{value:null}}]),vertexShader:Ze.meshmatcap_vert,fragmentShader:Ze.meshmatcap_frag},points:{uniforms:tn([Ee.points,Ee.fog]),vertexShader:Ze.points_vert,fragmentShader:Ze.points_frag},dashed:{uniforms:tn([Ee.common,Ee.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ze.linedashed_vert,fragmentShader:Ze.linedashed_frag},depth:{uniforms:tn([Ee.common,Ee.displacementmap]),vertexShader:Ze.depth_vert,fragmentShader:Ze.depth_frag},normal:{uniforms:tn([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,{opacity:{value:1}}]),vertexShader:Ze.meshnormal_vert,fragmentShader:Ze.meshnormal_frag},sprite:{uniforms:tn([Ee.sprite,Ee.fog]),vertexShader:Ze.sprite_vert,fragmentShader:Ze.sprite_frag},background:{uniforms:{uvTransform:{value:new je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ze.background_vert,fragmentShader:Ze.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new je}},vertexShader:Ze.backgroundCube_vert,fragmentShader:Ze.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ze.cube_vert,fragmentShader:Ze.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ze.equirect_vert,fragmentShader:Ze.equirect_frag},distanceRGBA:{uniforms:tn([Ee.common,Ee.displacementmap,{referencePosition:{value:new Z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ze.distanceRGBA_vert,fragmentShader:Ze.distanceRGBA_frag},shadow:{uniforms:tn([Ee.lights,Ee.fog,{color:{value:new et(0)},opacity:{value:1}}]),vertexShader:Ze.shadow_vert,fragmentShader:Ze.shadow_frag}};ei.physical={uniforms:tn([ei.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new je},clearcoatNormalScale:{value:new pt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new je},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new je},sheen:{value:0},sheenColor:{value:new et(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new je},transmissionSamplerSize:{value:new pt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new je},attenuationDistance:{value:0},attenuationColor:{value:new et(0)},specularColor:{value:new et(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new je},anisotropyVector:{value:new pt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new je}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag};const jo={r:0,b:0,g:0},rr=new bi,QS=new Et;function eE(n,e,t,i,r,s,o){const a=new et(0);let l=s===!0?0:1,c,u,f=null,d=0,m=null;function g(M){let S=M.isScene===!0?M.background:null;return S&&S.isTexture&&(S=(M.backgroundBlurriness>0?t:e).get(S)),S}function _(M){let S=!1;const D=g(M);D===null?h(a,l):D&&D.isColor&&(h(D,1),S=!0);const L=n.xr.getEnvironmentBlendMode();L==="additive"?i.buffers.color.setClear(0,0,0,1,o):L==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||S)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function p(M,S){const D=g(S);D&&(D.isCubeTexture||D.mapping===ja)?(u===void 0&&(u=new It(new _o(1,1,1),new Bn({name:"BackgroundCubeMaterial",uniforms:ls(ei.backgroundCube.uniforms),vertexShader:ei.backgroundCube.vertexShader,fragmentShader:ei.backgroundCube.fragmentShader,side:pn,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(L,R,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),rr.copy(S.backgroundRotation),rr.x*=-1,rr.y*=-1,rr.z*=-1,D.isCubeTexture&&D.isRenderTargetTexture===!1&&(rr.y*=-1,rr.z*=-1),u.material.uniforms.envMap.value=D,u.material.uniforms.flipEnvMap.value=D.isCubeTexture&&D.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(QS.makeRotationFromEuler(rr)),u.material.toneMapped=ot.getTransfer(D.colorSpace)!==ht,(f!==D||d!==D.version||m!==n.toneMapping)&&(u.material.needsUpdate=!0,f=D,d=D.version,m=n.toneMapping),u.layers.enableAll(),M.unshift(u,u.geometry,u.material,0,0,null)):D&&D.isTexture&&(c===void 0&&(c=new It(new wr(2,2),new Bn({name:"BackgroundMaterial",uniforms:ls(ei.background.uniforms),vertexShader:ei.background.vertexShader,fragmentShader:ei.background.fragmentShader,side:qi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=D,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.toneMapped=ot.getTransfer(D.colorSpace)!==ht,D.matrixAutoUpdate===!0&&D.updateMatrix(),c.material.uniforms.uvTransform.value.copy(D.matrix),(f!==D||d!==D.version||m!==n.toneMapping)&&(c.material.needsUpdate=!0,f=D,d=D.version,m=n.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function h(M,S){M.getRGB(jo,Jp(n)),i.buffers.color.setClear(jo.r,jo.g,jo.b,S,o)}function y(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,S=1){a.set(M),l=S,h(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,h(a,l)},render:_,addToRenderList:p,dispose:y}}function tE(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=d(null);let s=r,o=!1;function a(v,U,T,F,O){let G=!1;const k=f(F,T,U);s!==k&&(s=k,c(s.object)),G=m(v,F,T,O),G&&g(v,F,T,O),O!==null&&e.update(O,n.ELEMENT_ARRAY_BUFFER),(G||o)&&(o=!1,S(v,U,T,F),O!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(O).buffer))}function l(){return n.createVertexArray()}function c(v){return n.bindVertexArray(v)}function u(v){return n.deleteVertexArray(v)}function f(v,U,T){const F=T.wireframe===!0;let O=i[v.id];O===void 0&&(O={},i[v.id]=O);let G=O[U.id];G===void 0&&(G={},O[U.id]=G);let k=G[F];return k===void 0&&(k=d(l()),G[F]=k),k}function d(v){const U=[],T=[],F=[];for(let O=0;O<t;O++)U[O]=0,T[O]=0,F[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:T,attributeDivisors:F,object:v,attributes:{},index:null}}function m(v,U,T,F){const O=s.attributes,G=U.attributes;let k=0;const K=T.getAttributes();for(const H in K)if(K[H].location>=0){const ve=O[H];let Se=G[H];if(Se===void 0&&(H==="instanceMatrix"&&v.instanceMatrix&&(Se=v.instanceMatrix),H==="instanceColor"&&v.instanceColor&&(Se=v.instanceColor)),ve===void 0||ve.attribute!==Se||Se&&ve.data!==Se.data)return!0;k++}return s.attributesNum!==k||s.index!==F}function g(v,U,T,F){const O={},G=U.attributes;let k=0;const K=T.getAttributes();for(const H in K)if(K[H].location>=0){let ve=G[H];ve===void 0&&(H==="instanceMatrix"&&v.instanceMatrix&&(ve=v.instanceMatrix),H==="instanceColor"&&v.instanceColor&&(ve=v.instanceColor));const Se={};Se.attribute=ve,ve&&ve.data&&(Se.data=ve.data),O[H]=Se,k++}s.attributes=O,s.attributesNum=k,s.index=F}function _(){const v=s.newAttributes;for(let U=0,T=v.length;U<T;U++)v[U]=0}function p(v){h(v,0)}function h(v,U){const T=s.newAttributes,F=s.enabledAttributes,O=s.attributeDivisors;T[v]=1,F[v]===0&&(n.enableVertexAttribArray(v),F[v]=1),O[v]!==U&&(n.vertexAttribDivisor(v,U),O[v]=U)}function y(){const v=s.newAttributes,U=s.enabledAttributes;for(let T=0,F=U.length;T<F;T++)U[T]!==v[T]&&(n.disableVertexAttribArray(T),U[T]=0)}function M(v,U,T,F,O,G,k){k===!0?n.vertexAttribIPointer(v,U,T,O,G):n.vertexAttribPointer(v,U,T,F,O,G)}function S(v,U,T,F){_();const O=F.attributes,G=T.getAttributes(),k=U.defaultAttributeValues;for(const K in G){const H=G[K];if(H.location>=0){let me=O[K];if(me===void 0&&(K==="instanceMatrix"&&v.instanceMatrix&&(me=v.instanceMatrix),K==="instanceColor"&&v.instanceColor&&(me=v.instanceColor)),me!==void 0){const ve=me.normalized,Se=me.itemSize,Ne=e.get(me);if(Ne===void 0)continue;const Ve=Ne.buffer,se=Ne.type,V=Ne.bytesPerElement,ce=se===n.INT||se===n.UNSIGNED_INT||me.gpuType===Eu;if(me.isInterleavedBufferAttribute){const ue=me.data,Y=ue.stride,ie=me.offset;if(ue.isInstancedInterleavedBuffer){for(let de=0;de<H.locationSize;de++)h(H.location+de,ue.meshPerAttribute);v.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=ue.meshPerAttribute*ue.count)}else for(let de=0;de<H.locationSize;de++)p(H.location+de);n.bindBuffer(n.ARRAY_BUFFER,Ve);for(let de=0;de<H.locationSize;de++)M(H.location+de,Se/H.locationSize,se,ve,Y*V,(ie+Se/H.locationSize*de)*V,ce)}else{if(me.isInstancedBufferAttribute){for(let ue=0;ue<H.locationSize;ue++)h(H.location+ue,me.meshPerAttribute);v.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=me.meshPerAttribute*me.count)}else for(let ue=0;ue<H.locationSize;ue++)p(H.location+ue);n.bindBuffer(n.ARRAY_BUFFER,Ve);for(let ue=0;ue<H.locationSize;ue++)M(H.location+ue,Se/H.locationSize,se,ve,Se*V,Se/H.locationSize*ue*V,ce)}}else if(k!==void 0){const ve=k[K];if(ve!==void 0)switch(ve.length){case 2:n.vertexAttrib2fv(H.location,ve);break;case 3:n.vertexAttrib3fv(H.location,ve);break;case 4:n.vertexAttrib4fv(H.location,ve);break;default:n.vertexAttrib1fv(H.location,ve)}}}}y()}function D(){P();for(const v in i){const U=i[v];for(const T in U){const F=U[T];for(const O in F)u(F[O].object),delete F[O];delete U[T]}delete i[v]}}function L(v){if(i[v.id]===void 0)return;const U=i[v.id];for(const T in U){const F=U[T];for(const O in F)u(F[O].object),delete F[O];delete U[T]}delete i[v.id]}function R(v){for(const U in i){const T=i[U];if(T[v.id]===void 0)continue;const F=T[v.id];for(const O in F)u(F[O].object),delete F[O];delete T[v.id]}}function P(){E(),o=!0,s!==r&&(s=r,c(s.object))}function E(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:P,resetDefaultState:E,dispose:D,releaseStatesOfGeometry:L,releaseStatesOfProgram:R,initAttributes:_,enableAttribute:p,disableUnusedAttributes:y}}function nE(n,e,t){let i;function r(c){i=c}function s(c,u){n.drawArrays(i,c,u),t.update(u,i,1)}function o(c,u,f){f!==0&&(n.drawArraysInstanced(i,c,u,f),t.update(u,i,f))}function a(c,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,u,0,f);let m=0;for(let g=0;g<f;g++)m+=u[g];t.update(m,i,1)}function l(c,u,f,d){if(f===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<c.length;g++)o(c[g],u[g],d[g]);else{m.multiDrawArraysInstancedWEBGL(i,c,0,u,0,d,0,f);let g=0;for(let _=0;_<f;_++)g+=u[_]*d[_];t.update(g,i,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function iE(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const R=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(R){return!(R!==Mn&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){const P=R===fo&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(R!==Ei&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==xi&&!P)}function l(R){if(R==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const f=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),m=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),h=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),M=n.getParameter(n.MAX_VARYING_VECTORS),S=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),D=g>0,L=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reverseDepthBuffer:d,maxTextures:m,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:p,maxAttributes:h,maxVertexUniforms:y,maxVaryings:M,maxFragmentUniforms:S,vertexTextures:D,maxSamples:L}}function rE(n){const e=this;let t=null,i=0,r=!1,s=!1;const o=new lr,a=new je,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){const m=f.length!==0||d||i!==0||r;return r=d,i=f.length,m},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,d){t=u(f,d,0)},this.setState=function(f,d,m){const g=f.clippingPlanes,_=f.clipIntersection,p=f.clipShadows,h=n.get(f);if(!r||g===null||g.length===0||s&&!p)s?u(null):c();else{const y=s?0:i,M=y*4;let S=h.clippingState||null;l.value=S,S=u(g,d,M,m);for(let D=0;D!==M;++D)S[D]=t[D];h.clippingState=S,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(f,d,m,g){const _=f!==null?f.length:0;let p=null;if(_!==0){if(p=l.value,g!==!0||p===null){const h=m+_*4,y=d.matrixWorldInverse;a.getNormalMatrix(y),(p===null||p.length<h)&&(p=new Float32Array(h));for(let M=0,S=m;M!==_;++M,S+=4)o.copy(f[M]).applyMatrix4(y,a),o.normal.toArray(p,S),p[S+3]=o.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,p}}function sE(n){let e=new WeakMap;function t(o,a){return a===vc?o.mapping=is:a===xc&&(o.mapping=rs),o}function i(o){if(o&&o.isTexture){const a=o.mapping;if(a===vc||a===xc)if(e.has(o)){const l=e.get(o).texture;return t(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new ty(l.height);return c.fromEquirectangularTexture(n,o),e.set(o,c),o.addEventListener("dispose",r),t(c.texture,o.mapping)}else return null}}return o}function r(o){const a=o.target;a.removeEventListener("dispose",r);const l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}const jr=4,Md=[.125,.215,.35,.446,.526,.582],hr=20,zl=new sm,Sd=new et;let Hl=null,Vl=0,Gl=0,Wl=!1;const cr=(1+Math.sqrt(5))/2,Xr=1/cr,Ed=[new Z(-cr,Xr,0),new Z(cr,Xr,0),new Z(-Xr,0,cr),new Z(Xr,0,cr),new Z(0,cr,-Xr),new Z(0,cr,Xr),new Z(-1,1,-1),new Z(1,1,-1),new Z(-1,1,1),new Z(1,1,1)];class bd{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100){Hl=this._renderer.getRenderTarget(),Vl=this._renderer.getActiveCubeFace(),Gl=this._renderer.getActiveMipmapLevel(),Wl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,i,r,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ad(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=wd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Hl,Vl,Gl),this._renderer.xr.enabled=Wl,e.scissorTest=!1,Zo(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===is||e.mapping===rs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Hl=this._renderer.getRenderTarget(),Vl=this._renderer.getActiveCubeFace(),Gl=this._renderer.getActiveMipmapLevel(),Wl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:un,minFilter:un,generateMipmaps:!1,type:fo,format:Mn,colorSpace:as,depthBuffer:!1},r=Td(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Td(e,t,i);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=oE(s)),this._blurMaterial=aE(s,e,t)}return r}_compileMaterial(e){const t=new It(this._lodPlanes[0],e);this._renderer.compile(t,zl)}_sceneToCubeUV(e,t,i,r){const a=new Pn(90,1,t,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(Sd),u.toneMapping=Gi,u.autoClear=!1;const m=new jn({name:"PMREM.Background",side:pn,depthWrite:!1,depthTest:!1}),g=new It(new _o,m);let _=!1;const p=e.background;p?p.isColor&&(m.color.copy(p),e.background=null,_=!0):(m.color.copy(Sd),_=!0);for(let h=0;h<6;h++){const y=h%3;y===0?(a.up.set(0,l[h],0),a.lookAt(c[h],0,0)):y===1?(a.up.set(0,0,l[h]),a.lookAt(0,c[h],0)):(a.up.set(0,l[h],0),a.lookAt(0,0,c[h]));const M=this._cubeSize;Zo(r,y*M,h>2?M:0,M,M),u.setRenderTarget(r),_&&u.render(g,a),u.render(e,a)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=d,u.autoClear=f,e.background=p}_textureToCubeUV(e,t){const i=this._renderer,r=e.mapping===is||e.mapping===rs;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ad()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=wd());const s=r?this._cubemapMaterial:this._equirectMaterial,o=new It(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;const l=this._cubeSize;Zo(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(o,zl)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const r=this._lodPlanes.length;for(let s=1;s<r;s++){const o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Ed[(r-s-1)%Ed.length];this._blur(e,s-1,s,o,a)}t.autoClear=i}_blur(e,t,i,r,s){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,r,"latitudinal",s),this._halfBlur(o,e,i,i,r,"longitudinal",s)}_halfBlur(e,t,i,r,s,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,f=new It(this._lodPlanes[r],c),d=c.uniforms,m=this._sizeLods[i]-1,g=isFinite(s)?Math.PI/(2*m):2*Math.PI/(2*hr-1),_=s/g,p=isFinite(s)?1+Math.floor(u*_):hr;p>hr&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${hr}`);const h=[];let y=0;for(let R=0;R<hr;++R){const P=R/_,E=Math.exp(-P*P/2);h.push(E),R===0?y+=E:R<p&&(y+=2*E)}for(let R=0;R<h.length;R++)h[R]=h[R]/y;d.envMap.value=e.texture,d.samples.value=p,d.weights.value=h,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:M}=this;d.dTheta.value=g,d.mipInt.value=M-i;const S=this._sizeLods[r],D=3*S*(r>M-jr?r-M+jr:0),L=4*(this._cubeSize-S);Zo(t,D,L,3*S,2*S),l.setRenderTarget(t),l.render(f,zl)}}function oE(n){const e=[],t=[],i=[];let r=n;const s=n-jr+1+Md.length;for(let o=0;o<s;o++){const a=Math.pow(2,r);t.push(a);let l=1/a;o>n-jr?l=Md[o-n+jr-1]:o===0&&(l=0),i.push(l);const c=1/(a-2),u=-c,f=1+c,d=[u,u,f,u,f,f,u,u,f,f,u,f],m=6,g=6,_=3,p=2,h=1,y=new Float32Array(_*g*m),M=new Float32Array(p*g*m),S=new Float32Array(h*g*m);for(let L=0;L<m;L++){const R=L%3*2/3-1,P=L>2?0:-1,E=[R,P,0,R+2/3,P,0,R+2/3,P+1,0,R,P,0,R+2/3,P+1,0,R,P+1,0];y.set(E,_*g*L),M.set(d,p*g*L);const v=[L,L,L,L,L,L];S.set(v,h*g*L)}const D=new bn;D.setAttribute("position",new fn(y,_)),D.setAttribute("uv",new fn(M,p)),D.setAttribute("faceIndex",new fn(S,h)),e.push(D),r>jr&&r--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Td(n,e,t){const i=new Tr(n,e,t);return i.texture.mapping=ja,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Zo(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function aE(n,e,t){const i=new Float32Array(hr),r=new Z(0,1,0);return new Bn({name:"SphericalGaussianBlur",defines:{n:hr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Du(),fragmentShader:`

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
		`,blending:Vi,depthTest:!1,depthWrite:!1})}function wd(){return new Bn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Du(),fragmentShader:`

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
		`,blending:Vi,depthTest:!1,depthWrite:!1})}function Ad(){return new Bn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Du(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Vi,depthTest:!1,depthWrite:!1})}function Du(){return`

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
	`}function lE(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){const l=a.mapping,c=l===vc||l===xc,u=l===is||l===rs;if(c||u){let f=e.get(a);const d=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new bd(n)),f=c?t.fromEquirectangular(a,f):t.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),f.texture;if(f!==void 0)return f.texture;{const m=a.image;return c&&m&&m.height>0||u&&m&&r(m)?(t===null&&(t=new bd(n)),f=c?t.fromEquirectangular(a):t.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),a.addEventListener("dispose",s),f.texture):null}}}return a}function r(a){let l=0;const c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function s(a){const l=a.target;l.removeEventListener("dispose",s);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function cE(n){const e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const r=t(i);return r===null&&Yr("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function uE(n,e,t,i){const r={},s=new WeakMap;function o(f){const d=f.target;d.index!==null&&e.remove(d.index);for(const g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete r[d.id];const m=s.get(d);m&&(e.remove(m),s.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(f,d){return r[d.id]===!0||(d.addEventListener("dispose",o),r[d.id]=!0,t.memory.geometries++),d}function l(f){const d=f.attributes;for(const m in d)e.update(d[m],n.ARRAY_BUFFER)}function c(f){const d=[],m=f.index,g=f.attributes.position;let _=0;if(m!==null){const y=m.array;_=m.version;for(let M=0,S=y.length;M<S;M+=3){const D=y[M+0],L=y[M+1],R=y[M+2];d.push(D,L,L,R,R,D)}}else if(g!==void 0){const y=g.array;_=g.version;for(let M=0,S=y.length/3-1;M<S;M+=3){const D=M+0,L=M+1,R=M+2;d.push(D,L,L,R,R,D)}}else return;const p=new(Xp(d)?Zp:jp)(d,1);p.version=_;const h=s.get(f);h&&e.remove(h),s.set(f,p)}function u(f){const d=s.get(f);if(d){const m=f.index;m!==null&&d.version<m.version&&c(f)}else c(f);return s.get(f)}return{get:a,update:l,getWireframeAttribute:u}}function fE(n,e,t){let i;function r(d){i=d}let s,o;function a(d){s=d.type,o=d.bytesPerElement}function l(d,m){n.drawElements(i,m,s,d*o),t.update(m,i,1)}function c(d,m,g){g!==0&&(n.drawElementsInstanced(i,m,s,d*o,g),t.update(m,i,g))}function u(d,m,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,m,0,s,d,0,g);let p=0;for(let h=0;h<g;h++)p+=m[h];t.update(p,i,1)}function f(d,m,g,_){if(g===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let h=0;h<d.length;h++)c(d[h]/o,m[h],_[h]);else{p.multiDrawElementsInstancedWEBGL(i,m,0,s,d,0,_,0,g);let h=0;for(let y=0;y<g;y++)h+=m[y]*_[y];t.update(h,i,1)}}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=f}function dE(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(s/3);break;case n.LINES:t.lines+=a*(s/2);break;case n.LINE_STRIP:t.lines+=a*(s-1);break;case n.LINE_LOOP:t.lines+=a*s;break;case n.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function hE(n,e,t){const i=new WeakMap,r=new At;function s(o,a,l){const c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0;let d=i.get(a);if(d===void 0||d.count!==f){let E=function(){R.dispose(),i.delete(a),a.removeEventListener("dispose",E)};d!==void 0&&d.texture.dispose();const m=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],h=a.morphAttributes.normal||[],y=a.morphAttributes.color||[];let M=0;m===!0&&(M=1),g===!0&&(M=2),_===!0&&(M=3);let S=a.attributes.position.count*M,D=1;S>e.maxTextureSize&&(D=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);const L=new Float32Array(S*D*4*f),R=new Yp(L,S,D,f);R.type=xi,R.needsUpdate=!0;const P=M*4;for(let v=0;v<f;v++){const U=p[v],T=h[v],F=y[v],O=S*D*4*v;for(let G=0;G<U.count;G++){const k=G*P;m===!0&&(r.fromBufferAttribute(U,G),L[O+k+0]=r.x,L[O+k+1]=r.y,L[O+k+2]=r.z,L[O+k+3]=0),g===!0&&(r.fromBufferAttribute(T,G),L[O+k+4]=r.x,L[O+k+5]=r.y,L[O+k+6]=r.z,L[O+k+7]=0),_===!0&&(r.fromBufferAttribute(F,G),L[O+k+8]=r.x,L[O+k+9]=r.y,L[O+k+10]=r.z,L[O+k+11]=F.itemSize===4?r.w:1)}}d={count:f,texture:R,size:new pt(S,D)},i.set(a,d),a.addEventListener("dispose",E)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let m=0;for(let _=0;_<c.length;_++)m+=c[_];const g=a.morphTargetsRelative?1:1-m;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:s}}function pE(n,e,t,i){let r=new WeakMap;function s(l){const c=i.render.frame,u=l.geometry,f=e.get(l,u);if(r.get(f)!==c&&(e.update(f),r.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),r.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;r.get(d)!==c&&(d.update(),r.set(d,c))}return f}function o(){r=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:o}}const am=new Jt,Cd=new rm(1,1),lm=new Yp,cm=new Bx,um=new em,Rd=[],Pd=[],Ld=new Float32Array(16),Dd=new Float32Array(9),Ud=new Float32Array(4);function ps(n,e,t){const i=n[0];if(i<=0||i>0)return n;const r=e*t;let s=Rd[r];if(s===void 0&&(s=new Float32Array(r),Rd[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(s,a)}return s}function kt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function zt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Ja(n,e){let t=Pd[e];t===void 0&&(t=new Int32Array(e),Pd[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function mE(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function gE(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kt(t,e))return;n.uniform2fv(this.addr,e),zt(t,e)}}function _E(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(kt(t,e))return;n.uniform3fv(this.addr,e),zt(t,e)}}function vE(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kt(t,e))return;n.uniform4fv(this.addr,e),zt(t,e)}}function xE(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(kt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),zt(t,e)}else{if(kt(t,i))return;Ud.set(i),n.uniformMatrix2fv(this.addr,!1,Ud),zt(t,i)}}function yE(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(kt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),zt(t,e)}else{if(kt(t,i))return;Dd.set(i),n.uniformMatrix3fv(this.addr,!1,Dd),zt(t,i)}}function ME(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(kt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),zt(t,e)}else{if(kt(t,i))return;Ld.set(i),n.uniformMatrix4fv(this.addr,!1,Ld),zt(t,i)}}function SE(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function EE(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kt(t,e))return;n.uniform2iv(this.addr,e),zt(t,e)}}function bE(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(kt(t,e))return;n.uniform3iv(this.addr,e),zt(t,e)}}function TE(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kt(t,e))return;n.uniform4iv(this.addr,e),zt(t,e)}}function wE(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function AE(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kt(t,e))return;n.uniform2uiv(this.addr,e),zt(t,e)}}function CE(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(kt(t,e))return;n.uniform3uiv(this.addr,e),zt(t,e)}}function RE(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kt(t,e))return;n.uniform4uiv(this.addr,e),zt(t,e)}}function PE(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(Cd.compareFunction=$p,s=Cd):s=am,t.setTexture2D(e||s,r)}function LE(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||cm,r)}function DE(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||um,r)}function UE(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||lm,r)}function IE(n){switch(n){case 5126:return mE;case 35664:return gE;case 35665:return _E;case 35666:return vE;case 35674:return xE;case 35675:return yE;case 35676:return ME;case 5124:case 35670:return SE;case 35667:case 35671:return EE;case 35668:case 35672:return bE;case 35669:case 35673:return TE;case 5125:return wE;case 36294:return AE;case 36295:return CE;case 36296:return RE;case 35678:case 36198:case 36298:case 36306:case 35682:return PE;case 35679:case 36299:case 36307:return LE;case 35680:case 36300:case 36308:case 36293:return DE;case 36289:case 36303:case 36311:case 36292:return UE}}function FE(n,e){n.uniform1fv(this.addr,e)}function NE(n,e){const t=ps(e,this.size,2);n.uniform2fv(this.addr,t)}function OE(n,e){const t=ps(e,this.size,3);n.uniform3fv(this.addr,t)}function BE(n,e){const t=ps(e,this.size,4);n.uniform4fv(this.addr,t)}function kE(n,e){const t=ps(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function zE(n,e){const t=ps(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function HE(n,e){const t=ps(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function VE(n,e){n.uniform1iv(this.addr,e)}function GE(n,e){n.uniform2iv(this.addr,e)}function WE(n,e){n.uniform3iv(this.addr,e)}function $E(n,e){n.uniform4iv(this.addr,e)}function XE(n,e){n.uniform1uiv(this.addr,e)}function qE(n,e){n.uniform2uiv(this.addr,e)}function YE(n,e){n.uniform3uiv(this.addr,e)}function KE(n,e){n.uniform4uiv(this.addr,e)}function jE(n,e,t){const i=this.cache,r=e.length,s=Ja(t,r);kt(i,s)||(n.uniform1iv(this.addr,s),zt(i,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||am,s[o])}function ZE(n,e,t){const i=this.cache,r=e.length,s=Ja(t,r);kt(i,s)||(n.uniform1iv(this.addr,s),zt(i,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||cm,s[o])}function JE(n,e,t){const i=this.cache,r=e.length,s=Ja(t,r);kt(i,s)||(n.uniform1iv(this.addr,s),zt(i,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||um,s[o])}function QE(n,e,t){const i=this.cache,r=e.length,s=Ja(t,r);kt(i,s)||(n.uniform1iv(this.addr,s),zt(i,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||lm,s[o])}function eb(n){switch(n){case 5126:return FE;case 35664:return NE;case 35665:return OE;case 35666:return BE;case 35674:return kE;case 35675:return zE;case 35676:return HE;case 5124:case 35670:return VE;case 35667:case 35671:return GE;case 35668:case 35672:return WE;case 35669:case 35673:return $E;case 5125:return XE;case 36294:return qE;case 36295:return YE;case 36296:return KE;case 35678:case 36198:case 36298:case 36306:case 35682:return jE;case 35679:case 36299:case 36307:return ZE;case 35680:case 36300:case 36308:case 36293:return JE;case 36289:case 36303:case 36311:case 36292:return QE}}class tb{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=IE(t.type)}}class nb{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=eb(t.type)}}class ib{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(e,t[a.id],i)}}}const $l=/(\w+)(\])?(\[|\.)?/g;function Id(n,e){n.seq.push(e),n.map[e.id]=e}function rb(n,e,t){const i=n.name,r=i.length;for($l.lastIndex=0;;){const s=$l.exec(i),o=$l.lastIndex;let a=s[1];const l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){Id(t,c===void 0?new tb(a,n,e):new nb(a,n,e));break}else{let f=t.map[a];f===void 0&&(f=new ib(a),Id(t,f)),t=f}}}class la{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);rb(s,o,this)}}setValue(e,t,i,r){const s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){const r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,o=t.length;s!==o;++s){const a=t[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){const i=[];for(let r=0,s=e.length;r!==s;++r){const o=e[r];o.id in t&&i.push(o)}return i}}function Fd(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const sb=37297;let ob=0;function ab(n,e){const t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){const a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}const Nd=new je;function lb(n){ot._getMatrix(Nd,ot.workingColorSpace,n);const e=`mat3( ${Nd.elements.map(t=>t.toFixed(4))} )`;switch(ot.getTransfer(n)){case ba:return[e,"LinearTransferOETF"];case ht:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Od(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),r=n.getShaderInfoLog(e).trim();if(i&&r==="")return"";const s=/ERROR: 0:(\d+)/.exec(r);if(s){const o=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+ab(n.getShaderSource(e),o)}else return r}function cb(n,e){const t=lb(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function ub(n,e){let t;switch(e){case cx:t="Linear";break;case ux:t="Reinhard";break;case fx:t="Cineon";break;case dx:t="ACESFilmic";break;case px:t="AgX";break;case mx:t="Neutral";break;case hx:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Jo=new Z;function fb(){ot.getLuminanceCoefficients(Jo);const n=Jo.x.toFixed(4),e=Jo.y.toFixed(4),t=Jo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function db(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ds).join(`
`)}function hb(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function pb(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=n.getActiveAttrib(e,r),o=s.name;let a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function Ds(n){return n!==""}function Bd(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function kd(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const mb=/^[ \t]*#include +<([\w\d./]+)>/gm;function jc(n){return n.replace(mb,_b)}const gb=new Map;function _b(n,e){let t=Ze[e];if(t===void 0){const i=gb.get(e);if(i!==void 0)t=Ze[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return jc(t)}const vb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function zd(n){return n.replace(vb,xb)}function xb(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Hd(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function yb(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Dp?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===V0?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===hi&&(e="SHADOWMAP_TYPE_VSM"),e}function Mb(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case is:case rs:e="ENVMAP_TYPE_CUBE";break;case ja:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Sb(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case rs:e="ENVMAP_MODE_REFRACTION";break}return e}function Eb(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Up:e="ENVMAP_BLENDING_MULTIPLY";break;case ax:e="ENVMAP_BLENDING_MIX";break;case lx:e="ENVMAP_BLENDING_ADD";break}return e}function bb(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function Tb(n,e,t,i){const r=n.getContext(),s=t.defines;let o=t.vertexShader,a=t.fragmentShader;const l=yb(t),c=Mb(t),u=Sb(t),f=Eb(t),d=bb(t),m=db(t),g=hb(s),_=r.createProgram();let p,h,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ds).join(`
`),p.length>0&&(p+=`
`),h=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ds).join(`
`),h.length>0&&(h+=`
`)):(p=[Hd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ds).join(`
`),h=[Hd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Gi?"#define TONE_MAPPING":"",t.toneMapping!==Gi?Ze.tonemapping_pars_fragment:"",t.toneMapping!==Gi?ub("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ze.colorspace_pars_fragment,cb("linearToOutputTexel",t.outputColorSpace),fb(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ds).join(`
`)),o=jc(o),o=Bd(o,t),o=kd(o,t),a=jc(a),a=Bd(a,t),a=kd(a,t),o=zd(o),a=zd(a),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,p=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,h=["#define varying in",t.glslVersion===Wf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Wf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+h);const M=y+p+o,S=y+h+a,D=Fd(r,r.VERTEX_SHADER,M),L=Fd(r,r.FRAGMENT_SHADER,S);r.attachShader(_,D),r.attachShader(_,L),t.index0AttributeName!==void 0?r.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(_,0,"position"),r.linkProgram(_);function R(U){if(n.debug.checkShaderErrors){const T=r.getProgramInfoLog(_).trim(),F=r.getShaderInfoLog(D).trim(),O=r.getShaderInfoLog(L).trim();let G=!0,k=!0;if(r.getProgramParameter(_,r.LINK_STATUS)===!1)if(G=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,_,D,L);else{const K=Od(r,D,"vertex"),H=Od(r,L,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(_,r.VALIDATE_STATUS)+`

Material Name: `+U.name+`
Material Type: `+U.type+`

Program Info Log: `+T+`
`+K+`
`+H)}else T!==""?console.warn("THREE.WebGLProgram: Program Info Log:",T):(F===""||O==="")&&(k=!1);k&&(U.diagnostics={runnable:G,programLog:T,vertexShader:{log:F,prefix:p},fragmentShader:{log:O,prefix:h}})}r.deleteShader(D),r.deleteShader(L),P=new la(r,_),E=pb(r,_)}let P;this.getUniforms=function(){return P===void 0&&R(this),P};let E;this.getAttributes=function(){return E===void 0&&R(this),E};let v=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=r.getProgramParameter(_,sb)),v},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=ob++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=D,this.fragmentShader=L,this}let wb=0;class Ab{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new Cb(e),t.set(e,i)),i}}class Cb{constructor(e){this.id=wb++,this.code=e,this.usedTimes=0}}function Rb(n,e,t,i,r,s,o){const a=new Ru,l=new Ab,c=new Set,u=[],f=r.logarithmicDepthBuffer,d=r.vertexTextures;let m=r.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(E){return c.add(E),E===0?"uv":`uv${E}`}function p(E,v,U,T,F){const O=T.fog,G=F.geometry,k=E.isMeshStandardMaterial?T.environment:null,K=(E.isMeshStandardMaterial?t:e).get(E.envMap||k),H=K&&K.mapping===ja?K.image.height:null,me=g[E.type];E.precision!==null&&(m=r.getMaxPrecision(E.precision),m!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",m,"instead."));const ve=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,Se=ve!==void 0?ve.length:0;let Ne=0;G.morphAttributes.position!==void 0&&(Ne=1),G.morphAttributes.normal!==void 0&&(Ne=2),G.morphAttributes.color!==void 0&&(Ne=3);let Ve,se,V,ce;if(me){const ft=ei[me];Ve=ft.vertexShader,se=ft.fragmentShader}else Ve=E.vertexShader,se=E.fragmentShader,l.update(E),V=l.getVertexShaderID(E),ce=l.getFragmentShaderID(E);const ue=n.getRenderTarget(),Y=n.state.buffers.depth.getReversed(),ie=F.isInstancedMesh===!0,de=F.isBatchedMesh===!0,A=!!E.map,N=!!E.matcap,$=!!K,C=!!E.aoMap,ae=!!E.lightMap,Q=!!E.bumpMap,le=!!E.normalMap,ne=!!E.displacementMap,fe=!!E.emissiveMap,q=!!E.metalnessMap,w=!!E.roughnessMap,x=E.anisotropy>0,B=E.clearcoat>0,j=E.dispersion>0,re=E.iridescence>0,te=E.sheen>0,xe=E.transmission>0,ge=x&&!!E.anisotropyMap,Me=B&&!!E.clearcoatMap,Ge=B&&!!E.clearcoatNormalMap,pe=B&&!!E.clearcoatRoughnessMap,Te=re&&!!E.iridescenceMap,Be=re&&!!E.iridescenceThicknessMap,Ie=te&&!!E.sheenColorMap,be=te&&!!E.sheenRoughnessMap,Qe=!!E.specularMap,Xe=!!E.specularColorMap,_t=!!E.specularIntensityMap,z=xe&&!!E.transmissionMap,we=xe&&!!E.thicknessMap,oe=!!E.gradientMap,he=!!E.alphaMap,Le=E.alphaTest>0,Pe=!!E.alphaHash,Ye=!!E.extensions;let bt=Gi;E.toneMapped&&(ue===null||ue.isXRRenderTarget===!0)&&(bt=n.toneMapping);const qt={shaderID:me,shaderType:E.type,shaderName:E.name,vertexShader:Ve,fragmentShader:se,defines:E.defines,customVertexShaderID:V,customFragmentShaderID:ce,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:m,batching:de,batchingColor:de&&F._colorsTexture!==null,instancing:ie,instancingColor:ie&&F.instanceColor!==null,instancingMorph:ie&&F.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ue===null?n.outputColorSpace:ue.isXRRenderTarget===!0?ue.texture.colorSpace:as,alphaToCoverage:!!E.alphaToCoverage,map:A,matcap:N,envMap:$,envMapMode:$&&K.mapping,envMapCubeUVHeight:H,aoMap:C,lightMap:ae,bumpMap:Q,normalMap:le,displacementMap:d&&ne,emissiveMap:fe,normalMapObjectSpace:le&&E.normalMapType===yx,normalMapTangentSpace:le&&E.normalMapType===xx,metalnessMap:q,roughnessMap:w,anisotropy:x,anisotropyMap:ge,clearcoat:B,clearcoatMap:Me,clearcoatNormalMap:Ge,clearcoatRoughnessMap:pe,dispersion:j,iridescence:re,iridescenceMap:Te,iridescenceThicknessMap:Be,sheen:te,sheenColorMap:Ie,sheenRoughnessMap:be,specularMap:Qe,specularColorMap:Xe,specularIntensityMap:_t,transmission:xe,transmissionMap:z,thicknessMap:we,gradientMap:oe,opaque:E.transparent===!1&&E.blending===Zr&&E.alphaToCoverage===!1,alphaMap:he,alphaTest:Le,alphaHash:Pe,combine:E.combine,mapUv:A&&_(E.map.channel),aoMapUv:C&&_(E.aoMap.channel),lightMapUv:ae&&_(E.lightMap.channel),bumpMapUv:Q&&_(E.bumpMap.channel),normalMapUv:le&&_(E.normalMap.channel),displacementMapUv:ne&&_(E.displacementMap.channel),emissiveMapUv:fe&&_(E.emissiveMap.channel),metalnessMapUv:q&&_(E.metalnessMap.channel),roughnessMapUv:w&&_(E.roughnessMap.channel),anisotropyMapUv:ge&&_(E.anisotropyMap.channel),clearcoatMapUv:Me&&_(E.clearcoatMap.channel),clearcoatNormalMapUv:Ge&&_(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:pe&&_(E.clearcoatRoughnessMap.channel),iridescenceMapUv:Te&&_(E.iridescenceMap.channel),iridescenceThicknessMapUv:Be&&_(E.iridescenceThicknessMap.channel),sheenColorMapUv:Ie&&_(E.sheenColorMap.channel),sheenRoughnessMapUv:be&&_(E.sheenRoughnessMap.channel),specularMapUv:Qe&&_(E.specularMap.channel),specularColorMapUv:Xe&&_(E.specularColorMap.channel),specularIntensityMapUv:_t&&_(E.specularIntensityMap.channel),transmissionMapUv:z&&_(E.transmissionMap.channel),thicknessMapUv:we&&_(E.thicknessMap.channel),alphaMapUv:he&&_(E.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(le||x),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!G.attributes.uv&&(A||he),fog:!!O,useFog:E.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:E.flatShading===!0,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:Y,skinning:F.isSkinnedMesh===!0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:Se,morphTextureStride:Ne,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:E.dithering,shadowMapEnabled:n.shadowMap.enabled&&U.length>0,shadowMapType:n.shadowMap.type,toneMapping:bt,decodeVideoTexture:A&&E.map.isVideoTexture===!0&&ot.getTransfer(E.map.colorSpace)===ht,decodeVideoTextureEmissive:fe&&E.emissiveMap.isVideoTexture===!0&&ot.getTransfer(E.emissiveMap.colorSpace)===ht,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===Gt,flipSided:E.side===pn,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:Ye&&E.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ye&&E.extensions.multiDraw===!0||de)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return qt.vertexUv1s=c.has(1),qt.vertexUv2s=c.has(2),qt.vertexUv3s=c.has(3),c.clear(),qt}function h(E){const v=[];if(E.shaderID?v.push(E.shaderID):(v.push(E.customVertexShaderID),v.push(E.customFragmentShaderID)),E.defines!==void 0)for(const U in E.defines)v.push(U),v.push(E.defines[U]);return E.isRawShaderMaterial===!1&&(y(v,E),M(v,E),v.push(n.outputColorSpace)),v.push(E.customProgramCacheKey),v.join()}function y(E,v){E.push(v.precision),E.push(v.outputColorSpace),E.push(v.envMapMode),E.push(v.envMapCubeUVHeight),E.push(v.mapUv),E.push(v.alphaMapUv),E.push(v.lightMapUv),E.push(v.aoMapUv),E.push(v.bumpMapUv),E.push(v.normalMapUv),E.push(v.displacementMapUv),E.push(v.emissiveMapUv),E.push(v.metalnessMapUv),E.push(v.roughnessMapUv),E.push(v.anisotropyMapUv),E.push(v.clearcoatMapUv),E.push(v.clearcoatNormalMapUv),E.push(v.clearcoatRoughnessMapUv),E.push(v.iridescenceMapUv),E.push(v.iridescenceThicknessMapUv),E.push(v.sheenColorMapUv),E.push(v.sheenRoughnessMapUv),E.push(v.specularMapUv),E.push(v.specularColorMapUv),E.push(v.specularIntensityMapUv),E.push(v.transmissionMapUv),E.push(v.thicknessMapUv),E.push(v.combine),E.push(v.fogExp2),E.push(v.sizeAttenuation),E.push(v.morphTargetsCount),E.push(v.morphAttributeCount),E.push(v.numDirLights),E.push(v.numPointLights),E.push(v.numSpotLights),E.push(v.numSpotLightMaps),E.push(v.numHemiLights),E.push(v.numRectAreaLights),E.push(v.numDirLightShadows),E.push(v.numPointLightShadows),E.push(v.numSpotLightShadows),E.push(v.numSpotLightShadowsWithMaps),E.push(v.numLightProbes),E.push(v.shadowMapType),E.push(v.toneMapping),E.push(v.numClippingPlanes),E.push(v.numClipIntersection),E.push(v.depthPacking)}function M(E,v){a.disableAll(),v.supportsVertexTextures&&a.enable(0),v.instancing&&a.enable(1),v.instancingColor&&a.enable(2),v.instancingMorph&&a.enable(3),v.matcap&&a.enable(4),v.envMap&&a.enable(5),v.normalMapObjectSpace&&a.enable(6),v.normalMapTangentSpace&&a.enable(7),v.clearcoat&&a.enable(8),v.iridescence&&a.enable(9),v.alphaTest&&a.enable(10),v.vertexColors&&a.enable(11),v.vertexAlphas&&a.enable(12),v.vertexUv1s&&a.enable(13),v.vertexUv2s&&a.enable(14),v.vertexUv3s&&a.enable(15),v.vertexTangents&&a.enable(16),v.anisotropy&&a.enable(17),v.alphaHash&&a.enable(18),v.batching&&a.enable(19),v.dispersion&&a.enable(20),v.batchingColor&&a.enable(21),E.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reverseDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),E.push(a.mask)}function S(E){const v=g[E.type];let U;if(v){const T=ei[v];U=Zx.clone(T.uniforms)}else U=E.uniforms;return U}function D(E,v){let U;for(let T=0,F=u.length;T<F;T++){const O=u[T];if(O.cacheKey===v){U=O,++U.usedTimes;break}}return U===void 0&&(U=new Tb(n,v,E,s),u.push(U)),U}function L(E){if(--E.usedTimes===0){const v=u.indexOf(E);u[v]=u[u.length-1],u.pop(),E.destroy()}}function R(E){l.remove(E)}function P(){l.dispose()}return{getParameters:p,getProgramCacheKey:h,getUniforms:S,acquireProgram:D,releaseProgram:L,releaseShaderCache:R,programs:u,dispose:P}}function Pb(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,l){n.get(o)[a]=l}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function Lb(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Vd(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Gd(){const n=[];let e=0;const t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function o(f,d,m,g,_,p){let h=n[e];return h===void 0?(h={id:f.id,object:f,geometry:d,material:m,groupOrder:g,renderOrder:f.renderOrder,z:_,group:p},n[e]=h):(h.id=f.id,h.object=f,h.geometry=d,h.material=m,h.groupOrder=g,h.renderOrder=f.renderOrder,h.z=_,h.group=p),e++,h}function a(f,d,m,g,_,p){const h=o(f,d,m,g,_,p);m.transmission>0?i.push(h):m.transparent===!0?r.push(h):t.push(h)}function l(f,d,m,g,_,p){const h=o(f,d,m,g,_,p);m.transmission>0?i.unshift(h):m.transparent===!0?r.unshift(h):t.unshift(h)}function c(f,d){t.length>1&&t.sort(f||Lb),i.length>1&&i.sort(d||Vd),r.length>1&&r.sort(d||Vd)}function u(){for(let f=e,d=n.length;f<d;f++){const m=n[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:a,unshift:l,finish:u,sort:c}}function Db(){let n=new WeakMap;function e(i,r){const s=n.get(i);let o;return s===void 0?(o=new Gd,n.set(i,[o])):r>=s.length?(o=new Gd,s.push(o)):o=s[r],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function Ub(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new Z,color:new et};break;case"SpotLight":t={position:new Z,direction:new Z,color:new et,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new Z,color:new et,distance:0,decay:0};break;case"HemisphereLight":t={direction:new Z,skyColor:new et,groundColor:new et};break;case"RectAreaLight":t={color:new et,position:new Z,halfWidth:new Z,halfHeight:new Z};break}return n[e.id]=t,t}}}function Ib(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let Fb=0;function Nb(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Ob(n){const e=new Ub,t=Ib(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new Z);const r=new Z,s=new Et,o=new Et;function a(c){let u=0,f=0,d=0;for(let E=0;E<9;E++)i.probe[E].set(0,0,0);let m=0,g=0,_=0,p=0,h=0,y=0,M=0,S=0,D=0,L=0,R=0;c.sort(Nb);for(let E=0,v=c.length;E<v;E++){const U=c[E],T=U.color,F=U.intensity,O=U.distance,G=U.shadow&&U.shadow.map?U.shadow.map.texture:null;if(U.isAmbientLight)u+=T.r*F,f+=T.g*F,d+=T.b*F;else if(U.isLightProbe){for(let k=0;k<9;k++)i.probe[k].addScaledVector(U.sh.coefficients[k],F);R++}else if(U.isDirectionalLight){const k=e.get(U);if(k.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){const K=U.shadow,H=t.get(U);H.shadowIntensity=K.intensity,H.shadowBias=K.bias,H.shadowNormalBias=K.normalBias,H.shadowRadius=K.radius,H.shadowMapSize=K.mapSize,i.directionalShadow[m]=H,i.directionalShadowMap[m]=G,i.directionalShadowMatrix[m]=U.shadow.matrix,y++}i.directional[m]=k,m++}else if(U.isSpotLight){const k=e.get(U);k.position.setFromMatrixPosition(U.matrixWorld),k.color.copy(T).multiplyScalar(F),k.distance=O,k.coneCos=Math.cos(U.angle),k.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),k.decay=U.decay,i.spot[_]=k;const K=U.shadow;if(U.map&&(i.spotLightMap[D]=U.map,D++,K.updateMatrices(U),U.castShadow&&L++),i.spotLightMatrix[_]=K.matrix,U.castShadow){const H=t.get(U);H.shadowIntensity=K.intensity,H.shadowBias=K.bias,H.shadowNormalBias=K.normalBias,H.shadowRadius=K.radius,H.shadowMapSize=K.mapSize,i.spotShadow[_]=H,i.spotShadowMap[_]=G,S++}_++}else if(U.isRectAreaLight){const k=e.get(U);k.color.copy(T).multiplyScalar(F),k.halfWidth.set(U.width*.5,0,0),k.halfHeight.set(0,U.height*.5,0),i.rectArea[p]=k,p++}else if(U.isPointLight){const k=e.get(U);if(k.color.copy(U.color).multiplyScalar(U.intensity),k.distance=U.distance,k.decay=U.decay,U.castShadow){const K=U.shadow,H=t.get(U);H.shadowIntensity=K.intensity,H.shadowBias=K.bias,H.shadowNormalBias=K.normalBias,H.shadowRadius=K.radius,H.shadowMapSize=K.mapSize,H.shadowCameraNear=K.camera.near,H.shadowCameraFar=K.camera.far,i.pointShadow[g]=H,i.pointShadowMap[g]=G,i.pointShadowMatrix[g]=U.shadow.matrix,M++}i.point[g]=k,g++}else if(U.isHemisphereLight){const k=e.get(U);k.skyColor.copy(U.color).multiplyScalar(F),k.groundColor.copy(U.groundColor).multiplyScalar(F),i.hemi[h]=k,h++}}p>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ee.LTC_FLOAT_1,i.rectAreaLTC2=Ee.LTC_FLOAT_2):(i.rectAreaLTC1=Ee.LTC_HALF_1,i.rectAreaLTC2=Ee.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=f,i.ambient[2]=d;const P=i.hash;(P.directionalLength!==m||P.pointLength!==g||P.spotLength!==_||P.rectAreaLength!==p||P.hemiLength!==h||P.numDirectionalShadows!==y||P.numPointShadows!==M||P.numSpotShadows!==S||P.numSpotMaps!==D||P.numLightProbes!==R)&&(i.directional.length=m,i.spot.length=_,i.rectArea.length=p,i.point.length=g,i.hemi.length=h,i.directionalShadow.length=y,i.directionalShadowMap.length=y,i.pointShadow.length=M,i.pointShadowMap.length=M,i.spotShadow.length=S,i.spotShadowMap.length=S,i.directionalShadowMatrix.length=y,i.pointShadowMatrix.length=M,i.spotLightMatrix.length=S+D-L,i.spotLightMap.length=D,i.numSpotLightShadowsWithMaps=L,i.numLightProbes=R,P.directionalLength=m,P.pointLength=g,P.spotLength=_,P.rectAreaLength=p,P.hemiLength=h,P.numDirectionalShadows=y,P.numPointShadows=M,P.numSpotShadows=S,P.numSpotMaps=D,P.numLightProbes=R,i.version=Fb++)}function l(c,u){let f=0,d=0,m=0,g=0,_=0;const p=u.matrixWorldInverse;for(let h=0,y=c.length;h<y;h++){const M=c[h];if(M.isDirectionalLight){const S=i.directional[f];S.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),S.direction.sub(r),S.direction.transformDirection(p),f++}else if(M.isSpotLight){const S=i.spot[m];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(p),S.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),S.direction.sub(r),S.direction.transformDirection(p),m++}else if(M.isRectAreaLight){const S=i.rectArea[g];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(p),o.identity(),s.copy(M.matrixWorld),s.premultiply(p),o.extractRotation(s),S.halfWidth.set(M.width*.5,0,0),S.halfHeight.set(0,M.height*.5,0),S.halfWidth.applyMatrix4(o),S.halfHeight.applyMatrix4(o),g++}else if(M.isPointLight){const S=i.point[d];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(p),d++}else if(M.isHemisphereLight){const S=i.hemi[_];S.direction.setFromMatrixPosition(M.matrixWorld),S.direction.transformDirection(p),_++}}}return{setup:a,setupView:l,state:i}}function Wd(n){const e=new Ob(n),t=[],i=[];function r(u){c.camera=u,t.length=0,i.length=0}function s(u){t.push(u)}function o(u){i.push(u)}function a(){e.setup(t)}function l(u){e.setupView(t,u)}const c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function Bb(n){let e=new WeakMap;function t(r,s=0){const o=e.get(r);let a;return o===void 0?(a=new Wd(n),e.set(r,[a])):s>=o.length?(a=new Wd(n),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:t,dispose:i}}const kb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,zb=`uniform sampler2D shadow_pass;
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
}`;function Hb(n,e,t){let i=new nm;const r=new pt,s=new pt,o=new At,a=new cy({depthPacking:vx}),l=new uy,c={},u=t.maxTextureSize,f={[qi]:pn,[pn]:qi,[Gt]:Gt},d=new Bn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pt},radius:{value:4}},vertexShader:kb,fragmentShader:zb}),m=d.clone();m.defines.HORIZONTAL_PASS=1;const g=new bn;g.setAttribute("position",new fn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new It(g,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Dp;let h=this.type;this.render=function(L,R,P){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||L.length===0)return;const E=n.getRenderTarget(),v=n.getActiveCubeFace(),U=n.getActiveMipmapLevel(),T=n.state;T.setBlending(Vi),T.buffers.color.setClear(1,1,1,1),T.buffers.depth.setTest(!0),T.setScissorTest(!1);const F=h!==hi&&this.type===hi,O=h===hi&&this.type!==hi;for(let G=0,k=L.length;G<k;G++){const K=L[G],H=K.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",K,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;r.copy(H.mapSize);const me=H.getFrameExtents();if(r.multiply(me),s.copy(H.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/me.x),r.x=s.x*me.x,H.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/me.y),r.y=s.y*me.y,H.mapSize.y=s.y)),H.map===null||F===!0||O===!0){const Se=this.type!==hi?{minFilter:Sn,magFilter:Sn}:{};H.map!==null&&H.map.dispose(),H.map=new Tr(r.x,r.y,Se),H.map.texture.name=K.name+".shadowMap",H.camera.updateProjectionMatrix()}n.setRenderTarget(H.map),n.clear();const ve=H.getViewportCount();for(let Se=0;Se<ve;Se++){const Ne=H.getViewport(Se);o.set(s.x*Ne.x,s.y*Ne.y,s.x*Ne.z,s.y*Ne.w),T.viewport(o),H.updateMatrices(K,Se),i=H.getFrustum(),S(R,P,H.camera,K,this.type)}H.isPointLightShadow!==!0&&this.type===hi&&y(H,P),H.needsUpdate=!1}h=this.type,p.needsUpdate=!1,n.setRenderTarget(E,v,U)};function y(L,R){const P=e.update(_);d.defines.VSM_SAMPLES!==L.blurSamples&&(d.defines.VSM_SAMPLES=L.blurSamples,m.defines.VSM_SAMPLES=L.blurSamples,d.needsUpdate=!0,m.needsUpdate=!0),L.mapPass===null&&(L.mapPass=new Tr(r.x,r.y)),d.uniforms.shadow_pass.value=L.map.texture,d.uniforms.resolution.value=L.mapSize,d.uniforms.radius.value=L.radius,n.setRenderTarget(L.mapPass),n.clear(),n.renderBufferDirect(R,null,P,d,_,null),m.uniforms.shadow_pass.value=L.mapPass.texture,m.uniforms.resolution.value=L.mapSize,m.uniforms.radius.value=L.radius,n.setRenderTarget(L.map),n.clear(),n.renderBufferDirect(R,null,P,m,_,null)}function M(L,R,P,E){let v=null;const U=P.isPointLight===!0?L.customDistanceMaterial:L.customDepthMaterial;if(U!==void 0)v=U;else if(v=P.isPointLight===!0?l:a,n.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){const T=v.uuid,F=R.uuid;let O=c[T];O===void 0&&(O={},c[T]=O);let G=O[F];G===void 0&&(G=v.clone(),O[F]=G,R.addEventListener("dispose",D)),v=G}if(v.visible=R.visible,v.wireframe=R.wireframe,E===hi?v.side=R.shadowSide!==null?R.shadowSide:R.side:v.side=R.shadowSide!==null?R.shadowSide:f[R.side],v.alphaMap=R.alphaMap,v.alphaTest=R.alphaTest,v.map=R.map,v.clipShadows=R.clipShadows,v.clippingPlanes=R.clippingPlanes,v.clipIntersection=R.clipIntersection,v.displacementMap=R.displacementMap,v.displacementScale=R.displacementScale,v.displacementBias=R.displacementBias,v.wireframeLinewidth=R.wireframeLinewidth,v.linewidth=R.linewidth,P.isPointLight===!0&&v.isMeshDistanceMaterial===!0){const T=n.properties.get(v);T.light=P}return v}function S(L,R,P,E,v){if(L.visible===!1)return;if(L.layers.test(R.layers)&&(L.isMesh||L.isLine||L.isPoints)&&(L.castShadow||L.receiveShadow&&v===hi)&&(!L.frustumCulled||i.intersectsObject(L))){L.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,L.matrixWorld);const F=e.update(L),O=L.material;if(Array.isArray(O)){const G=F.groups;for(let k=0,K=G.length;k<K;k++){const H=G[k],me=O[H.materialIndex];if(me&&me.visible){const ve=M(L,me,E,v);L.onBeforeShadow(n,L,R,P,F,ve,H),n.renderBufferDirect(P,null,F,ve,L,H),L.onAfterShadow(n,L,R,P,F,ve,H)}}}else if(O.visible){const G=M(L,O,E,v);L.onBeforeShadow(n,L,R,P,F,G,null),n.renderBufferDirect(P,null,F,G,L,null),L.onAfterShadow(n,L,R,P,F,G,null)}}const T=L.children;for(let F=0,O=T.length;F<O;F++)S(T[F],R,P,E,v)}function D(L){L.target.removeEventListener("dispose",D);for(const P in c){const E=c[P],v=L.target.uuid;v in E&&(E[v].dispose(),delete E[v])}}}const Vb={[fc]:dc,[hc]:gc,[pc]:_c,[ns]:mc,[dc]:fc,[gc]:hc,[_c]:pc,[mc]:ns};function Gb(n,e){function t(){let z=!1;const we=new At;let oe=null;const he=new At(0,0,0,0);return{setMask:function(Le){oe!==Le&&!z&&(n.colorMask(Le,Le,Le,Le),oe=Le)},setLocked:function(Le){z=Le},setClear:function(Le,Pe,Ye,bt,qt){qt===!0&&(Le*=bt,Pe*=bt,Ye*=bt),we.set(Le,Pe,Ye,bt),he.equals(we)===!1&&(n.clearColor(Le,Pe,Ye,bt),he.copy(we))},reset:function(){z=!1,oe=null,he.set(-1,0,0,0)}}}function i(){let z=!1,we=!1,oe=null,he=null,Le=null;return{setReversed:function(Pe){if(we!==Pe){const Ye=e.get("EXT_clip_control");we?Ye.clipControlEXT(Ye.LOWER_LEFT_EXT,Ye.ZERO_TO_ONE_EXT):Ye.clipControlEXT(Ye.LOWER_LEFT_EXT,Ye.NEGATIVE_ONE_TO_ONE_EXT);const bt=Le;Le=null,this.setClear(bt)}we=Pe},getReversed:function(){return we},setTest:function(Pe){Pe?ue(n.DEPTH_TEST):Y(n.DEPTH_TEST)},setMask:function(Pe){oe!==Pe&&!z&&(n.depthMask(Pe),oe=Pe)},setFunc:function(Pe){if(we&&(Pe=Vb[Pe]),he!==Pe){switch(Pe){case fc:n.depthFunc(n.NEVER);break;case dc:n.depthFunc(n.ALWAYS);break;case hc:n.depthFunc(n.LESS);break;case ns:n.depthFunc(n.LEQUAL);break;case pc:n.depthFunc(n.EQUAL);break;case mc:n.depthFunc(n.GEQUAL);break;case gc:n.depthFunc(n.GREATER);break;case _c:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}he=Pe}},setLocked:function(Pe){z=Pe},setClear:function(Pe){Le!==Pe&&(we&&(Pe=1-Pe),n.clearDepth(Pe),Le=Pe)},reset:function(){z=!1,oe=null,he=null,Le=null,we=!1}}}function r(){let z=!1,we=null,oe=null,he=null,Le=null,Pe=null,Ye=null,bt=null,qt=null;return{setTest:function(ft){z||(ft?ue(n.STENCIL_TEST):Y(n.STENCIL_TEST))},setMask:function(ft){we!==ft&&!z&&(n.stencilMask(ft),we=ft)},setFunc:function(ft,kn,si){(oe!==ft||he!==kn||Le!==si)&&(n.stencilFunc(ft,kn,si),oe=ft,he=kn,Le=si)},setOp:function(ft,kn,si){(Pe!==ft||Ye!==kn||bt!==si)&&(n.stencilOp(ft,kn,si),Pe=ft,Ye=kn,bt=si)},setLocked:function(ft){z=ft},setClear:function(ft){qt!==ft&&(n.clearStencil(ft),qt=ft)},reset:function(){z=!1,we=null,oe=null,he=null,Le=null,Pe=null,Ye=null,bt=null,qt=null}}}const s=new t,o=new i,a=new r,l=new WeakMap,c=new WeakMap;let u={},f={},d=new WeakMap,m=[],g=null,_=!1,p=null,h=null,y=null,M=null,S=null,D=null,L=null,R=new et(0,0,0),P=0,E=!1,v=null,U=null,T=null,F=null,O=null;const G=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let k=!1,K=0;const H=n.getParameter(n.VERSION);H.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(H)[1]),k=K>=1):H.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),k=K>=2);let me=null,ve={};const Se=n.getParameter(n.SCISSOR_BOX),Ne=n.getParameter(n.VIEWPORT),Ve=new At().fromArray(Se),se=new At().fromArray(Ne);function V(z,we,oe,he){const Le=new Uint8Array(4),Pe=n.createTexture();n.bindTexture(z,Pe),n.texParameteri(z,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(z,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ye=0;Ye<oe;Ye++)z===n.TEXTURE_3D||z===n.TEXTURE_2D_ARRAY?n.texImage3D(we,0,n.RGBA,1,1,he,0,n.RGBA,n.UNSIGNED_BYTE,Le):n.texImage2D(we+Ye,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Le);return Pe}const ce={};ce[n.TEXTURE_2D]=V(n.TEXTURE_2D,n.TEXTURE_2D,1),ce[n.TEXTURE_CUBE_MAP]=V(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),ce[n.TEXTURE_2D_ARRAY]=V(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ce[n.TEXTURE_3D]=V(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ue(n.DEPTH_TEST),o.setFunc(ns),Q(!1),le(kf),ue(n.CULL_FACE),C(Vi);function ue(z){u[z]!==!0&&(n.enable(z),u[z]=!0)}function Y(z){u[z]!==!1&&(n.disable(z),u[z]=!1)}function ie(z,we){return f[z]!==we?(n.bindFramebuffer(z,we),f[z]=we,z===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=we),z===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=we),!0):!1}function de(z,we){let oe=m,he=!1;if(z){oe=d.get(we),oe===void 0&&(oe=[],d.set(we,oe));const Le=z.textures;if(oe.length!==Le.length||oe[0]!==n.COLOR_ATTACHMENT0){for(let Pe=0,Ye=Le.length;Pe<Ye;Pe++)oe[Pe]=n.COLOR_ATTACHMENT0+Pe;oe.length=Le.length,he=!0}}else oe[0]!==n.BACK&&(oe[0]=n.BACK,he=!0);he&&n.drawBuffers(oe)}function A(z){return g!==z?(n.useProgram(z),g=z,!0):!1}const N={[dr]:n.FUNC_ADD,[W0]:n.FUNC_SUBTRACT,[$0]:n.FUNC_REVERSE_SUBTRACT};N[X0]=n.MIN,N[q0]=n.MAX;const $={[Y0]:n.ZERO,[K0]:n.ONE,[j0]:n.SRC_COLOR,[cc]:n.SRC_ALPHA,[nx]:n.SRC_ALPHA_SATURATE,[ex]:n.DST_COLOR,[J0]:n.DST_ALPHA,[Z0]:n.ONE_MINUS_SRC_COLOR,[uc]:n.ONE_MINUS_SRC_ALPHA,[tx]:n.ONE_MINUS_DST_COLOR,[Q0]:n.ONE_MINUS_DST_ALPHA,[ix]:n.CONSTANT_COLOR,[rx]:n.ONE_MINUS_CONSTANT_COLOR,[sx]:n.CONSTANT_ALPHA,[ox]:n.ONE_MINUS_CONSTANT_ALPHA};function C(z,we,oe,he,Le,Pe,Ye,bt,qt,ft){if(z===Vi){_===!0&&(Y(n.BLEND),_=!1);return}if(_===!1&&(ue(n.BLEND),_=!0),z!==G0){if(z!==p||ft!==E){if((h!==dr||S!==dr)&&(n.blendEquation(n.FUNC_ADD),h=dr,S=dr),ft)switch(z){case Zr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case to:n.blendFunc(n.ONE,n.ONE);break;case zf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Hf:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case Zr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case to:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case zf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Hf:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}y=null,M=null,D=null,L=null,R.set(0,0,0),P=0,p=z,E=ft}return}Le=Le||we,Pe=Pe||oe,Ye=Ye||he,(we!==h||Le!==S)&&(n.blendEquationSeparate(N[we],N[Le]),h=we,S=Le),(oe!==y||he!==M||Pe!==D||Ye!==L)&&(n.blendFuncSeparate($[oe],$[he],$[Pe],$[Ye]),y=oe,M=he,D=Pe,L=Ye),(bt.equals(R)===!1||qt!==P)&&(n.blendColor(bt.r,bt.g,bt.b,qt),R.copy(bt),P=qt),p=z,E=!1}function ae(z,we){z.side===Gt?Y(n.CULL_FACE):ue(n.CULL_FACE);let oe=z.side===pn;we&&(oe=!oe),Q(oe),z.blending===Zr&&z.transparent===!1?C(Vi):C(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),o.setFunc(z.depthFunc),o.setTest(z.depthTest),o.setMask(z.depthWrite),s.setMask(z.colorWrite);const he=z.stencilWrite;a.setTest(he),he&&(a.setMask(z.stencilWriteMask),a.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),a.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),fe(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?ue(n.SAMPLE_ALPHA_TO_COVERAGE):Y(n.SAMPLE_ALPHA_TO_COVERAGE)}function Q(z){v!==z&&(z?n.frontFace(n.CW):n.frontFace(n.CCW),v=z)}function le(z){z!==z0?(ue(n.CULL_FACE),z!==U&&(z===kf?n.cullFace(n.BACK):z===H0?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Y(n.CULL_FACE),U=z}function ne(z){z!==T&&(k&&n.lineWidth(z),T=z)}function fe(z,we,oe){z?(ue(n.POLYGON_OFFSET_FILL),(F!==we||O!==oe)&&(n.polygonOffset(we,oe),F=we,O=oe)):Y(n.POLYGON_OFFSET_FILL)}function q(z){z?ue(n.SCISSOR_TEST):Y(n.SCISSOR_TEST)}function w(z){z===void 0&&(z=n.TEXTURE0+G-1),me!==z&&(n.activeTexture(z),me=z)}function x(z,we,oe){oe===void 0&&(me===null?oe=n.TEXTURE0+G-1:oe=me);let he=ve[oe];he===void 0&&(he={type:void 0,texture:void 0},ve[oe]=he),(he.type!==z||he.texture!==we)&&(me!==oe&&(n.activeTexture(oe),me=oe),n.bindTexture(z,we||ce[z]),he.type=z,he.texture=we)}function B(){const z=ve[me];z!==void 0&&z.type!==void 0&&(n.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function j(){try{n.compressedTexImage2D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function re(){try{n.compressedTexImage3D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function te(){try{n.texSubImage2D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function xe(){try{n.texSubImage3D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ge(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Me(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ge(){try{n.texStorage2D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function pe(){try{n.texStorage3D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Te(){try{n.texImage2D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Be(){try{n.texImage3D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ie(z){Ve.equals(z)===!1&&(n.scissor(z.x,z.y,z.z,z.w),Ve.copy(z))}function be(z){se.equals(z)===!1&&(n.viewport(z.x,z.y,z.z,z.w),se.copy(z))}function Qe(z,we){let oe=c.get(we);oe===void 0&&(oe=new WeakMap,c.set(we,oe));let he=oe.get(z);he===void 0&&(he=n.getUniformBlockIndex(we,z.name),oe.set(z,he))}function Xe(z,we){const he=c.get(we).get(z);l.get(we)!==he&&(n.uniformBlockBinding(we,he,z.__bindingPointIndex),l.set(we,he))}function _t(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},me=null,ve={},f={},d=new WeakMap,m=[],g=null,_=!1,p=null,h=null,y=null,M=null,S=null,D=null,L=null,R=new et(0,0,0),P=0,E=!1,v=null,U=null,T=null,F=null,O=null,Ve.set(0,0,n.canvas.width,n.canvas.height),se.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:ue,disable:Y,bindFramebuffer:ie,drawBuffers:de,useProgram:A,setBlending:C,setMaterial:ae,setFlipSided:Q,setCullFace:le,setLineWidth:ne,setPolygonOffset:fe,setScissorTest:q,activeTexture:w,bindTexture:x,unbindTexture:B,compressedTexImage2D:j,compressedTexImage3D:re,texImage2D:Te,texImage3D:Be,updateUBOMapping:Qe,uniformBlockBinding:Xe,texStorage2D:Ge,texStorage3D:pe,texSubImage2D:te,texSubImage3D:xe,compressedTexSubImage2D:ge,compressedTexSubImage3D:Me,scissor:Ie,viewport:be,reset:_t}}function Wb(n,e,t,i,r,s,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new pt,u=new WeakMap;let f;const d=new WeakMap;let m=!1;try{m=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(w,x){return m?new OffscreenCanvas(w,x):ro("canvas")}function _(w,x,B){let j=1;const re=q(w);if((re.width>B||re.height>B)&&(j=B/Math.max(re.width,re.height)),j<1)if(typeof HTMLImageElement!="undefined"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&w instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&w instanceof ImageBitmap||typeof VideoFrame!="undefined"&&w instanceof VideoFrame){const te=Math.floor(j*re.width),xe=Math.floor(j*re.height);f===void 0&&(f=g(te,xe));const ge=x?g(te,xe):f;return ge.width=te,ge.height=xe,ge.getContext("2d").drawImage(w,0,0,te,xe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+re.width+"x"+re.height+") to ("+te+"x"+xe+")."),ge}else return"data"in w&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+re.width+"x"+re.height+")."),w;return w}function p(w){return w.generateMipmaps}function h(w){n.generateMipmap(w)}function y(w){return w.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?n.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(w,x,B,j,re=!1){if(w!==null){if(n[w]!==void 0)return n[w];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let te=x;if(x===n.RED&&(B===n.FLOAT&&(te=n.R32F),B===n.HALF_FLOAT&&(te=n.R16F),B===n.UNSIGNED_BYTE&&(te=n.R8)),x===n.RED_INTEGER&&(B===n.UNSIGNED_BYTE&&(te=n.R8UI),B===n.UNSIGNED_SHORT&&(te=n.R16UI),B===n.UNSIGNED_INT&&(te=n.R32UI),B===n.BYTE&&(te=n.R8I),B===n.SHORT&&(te=n.R16I),B===n.INT&&(te=n.R32I)),x===n.RG&&(B===n.FLOAT&&(te=n.RG32F),B===n.HALF_FLOAT&&(te=n.RG16F),B===n.UNSIGNED_BYTE&&(te=n.RG8)),x===n.RG_INTEGER&&(B===n.UNSIGNED_BYTE&&(te=n.RG8UI),B===n.UNSIGNED_SHORT&&(te=n.RG16UI),B===n.UNSIGNED_INT&&(te=n.RG32UI),B===n.BYTE&&(te=n.RG8I),B===n.SHORT&&(te=n.RG16I),B===n.INT&&(te=n.RG32I)),x===n.RGB_INTEGER&&(B===n.UNSIGNED_BYTE&&(te=n.RGB8UI),B===n.UNSIGNED_SHORT&&(te=n.RGB16UI),B===n.UNSIGNED_INT&&(te=n.RGB32UI),B===n.BYTE&&(te=n.RGB8I),B===n.SHORT&&(te=n.RGB16I),B===n.INT&&(te=n.RGB32I)),x===n.RGBA_INTEGER&&(B===n.UNSIGNED_BYTE&&(te=n.RGBA8UI),B===n.UNSIGNED_SHORT&&(te=n.RGBA16UI),B===n.UNSIGNED_INT&&(te=n.RGBA32UI),B===n.BYTE&&(te=n.RGBA8I),B===n.SHORT&&(te=n.RGBA16I),B===n.INT&&(te=n.RGBA32I)),x===n.RGB&&B===n.UNSIGNED_INT_5_9_9_9_REV&&(te=n.RGB9_E5),x===n.RGBA){const xe=re?ba:ot.getTransfer(j);B===n.FLOAT&&(te=n.RGBA32F),B===n.HALF_FLOAT&&(te=n.RGBA16F),B===n.UNSIGNED_BYTE&&(te=xe===ht?n.SRGB8_ALPHA8:n.RGBA8),B===n.UNSIGNED_SHORT_4_4_4_4&&(te=n.RGBA4),B===n.UNSIGNED_SHORT_5_5_5_1&&(te=n.RGB5_A1)}return(te===n.R16F||te===n.R32F||te===n.RG16F||te===n.RG32F||te===n.RGBA16F||te===n.RGBA32F)&&e.get("EXT_color_buffer_float"),te}function S(w,x){let B;return w?x===null||x===br||x===ss?B=n.DEPTH24_STENCIL8:x===xi?B=n.DEPTH32F_STENCIL8:x===io&&(B=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===br||x===ss?B=n.DEPTH_COMPONENT24:x===xi?B=n.DEPTH_COMPONENT32F:x===io&&(B=n.DEPTH_COMPONENT16),B}function D(w,x){return p(w)===!0||w.isFramebufferTexture&&w.minFilter!==Sn&&w.minFilter!==un?Math.log2(Math.max(x.width,x.height))+1:w.mipmaps!==void 0&&w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?x.mipmaps.length:1}function L(w){const x=w.target;x.removeEventListener("dispose",L),P(x),x.isVideoTexture&&u.delete(x)}function R(w){const x=w.target;x.removeEventListener("dispose",R),v(x)}function P(w){const x=i.get(w);if(x.__webglInit===void 0)return;const B=w.source,j=d.get(B);if(j){const re=j[x.__cacheKey];re.usedTimes--,re.usedTimes===0&&E(w),Object.keys(j).length===0&&d.delete(B)}i.remove(w)}function E(w){const x=i.get(w);n.deleteTexture(x.__webglTexture);const B=w.source,j=d.get(B);delete j[x.__cacheKey],o.memory.textures--}function v(w){const x=i.get(w);if(w.depthTexture&&(w.depthTexture.dispose(),i.remove(w.depthTexture)),w.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(x.__webglFramebuffer[j]))for(let re=0;re<x.__webglFramebuffer[j].length;re++)n.deleteFramebuffer(x.__webglFramebuffer[j][re]);else n.deleteFramebuffer(x.__webglFramebuffer[j]);x.__webglDepthbuffer&&n.deleteRenderbuffer(x.__webglDepthbuffer[j])}else{if(Array.isArray(x.__webglFramebuffer))for(let j=0;j<x.__webglFramebuffer.length;j++)n.deleteFramebuffer(x.__webglFramebuffer[j]);else n.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&n.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&n.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let j=0;j<x.__webglColorRenderbuffer.length;j++)x.__webglColorRenderbuffer[j]&&n.deleteRenderbuffer(x.__webglColorRenderbuffer[j]);x.__webglDepthRenderbuffer&&n.deleteRenderbuffer(x.__webglDepthRenderbuffer)}const B=w.textures;for(let j=0,re=B.length;j<re;j++){const te=i.get(B[j]);te.__webglTexture&&(n.deleteTexture(te.__webglTexture),o.memory.textures--),i.remove(B[j])}i.remove(w)}let U=0;function T(){U=0}function F(){const w=U;return w>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+w+" texture units while this GPU supports only "+r.maxTextures),U+=1,w}function O(w){const x=[];return x.push(w.wrapS),x.push(w.wrapT),x.push(w.wrapR||0),x.push(w.magFilter),x.push(w.minFilter),x.push(w.anisotropy),x.push(w.internalFormat),x.push(w.format),x.push(w.type),x.push(w.generateMipmaps),x.push(w.premultiplyAlpha),x.push(w.flipY),x.push(w.unpackAlignment),x.push(w.colorSpace),x.join()}function G(w,x){const B=i.get(w);if(w.isVideoTexture&&ne(w),w.isRenderTargetTexture===!1&&w.version>0&&B.__version!==w.version){const j=w.image;if(j===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{se(B,w,x);return}}t.bindTexture(n.TEXTURE_2D,B.__webglTexture,n.TEXTURE0+x)}function k(w,x){const B=i.get(w);if(w.version>0&&B.__version!==w.version){se(B,w,x);return}t.bindTexture(n.TEXTURE_2D_ARRAY,B.__webglTexture,n.TEXTURE0+x)}function K(w,x){const B=i.get(w);if(w.version>0&&B.__version!==w.version){se(B,w,x);return}t.bindTexture(n.TEXTURE_3D,B.__webglTexture,n.TEXTURE0+x)}function H(w,x){const B=i.get(w);if(w.version>0&&B.__version!==w.version){V(B,w,x);return}t.bindTexture(n.TEXTURE_CUBE_MAP,B.__webglTexture,n.TEXTURE0+x)}const me={[no]:n.REPEAT,[mr]:n.CLAMP_TO_EDGE,[yc]:n.MIRRORED_REPEAT},ve={[Sn]:n.NEAREST,[gx]:n.NEAREST_MIPMAP_NEAREST,[To]:n.NEAREST_MIPMAP_LINEAR,[un]:n.LINEAR,[ml]:n.LINEAR_MIPMAP_NEAREST,[gr]:n.LINEAR_MIPMAP_LINEAR},Se={[Mx]:n.NEVER,[Ax]:n.ALWAYS,[Sx]:n.LESS,[$p]:n.LEQUAL,[Ex]:n.EQUAL,[wx]:n.GEQUAL,[bx]:n.GREATER,[Tx]:n.NOTEQUAL};function Ne(w,x){if(x.type===xi&&e.has("OES_texture_float_linear")===!1&&(x.magFilter===un||x.magFilter===ml||x.magFilter===To||x.magFilter===gr||x.minFilter===un||x.minFilter===ml||x.minFilter===To||x.minFilter===gr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(w,n.TEXTURE_WRAP_S,me[x.wrapS]),n.texParameteri(w,n.TEXTURE_WRAP_T,me[x.wrapT]),(w===n.TEXTURE_3D||w===n.TEXTURE_2D_ARRAY)&&n.texParameteri(w,n.TEXTURE_WRAP_R,me[x.wrapR]),n.texParameteri(w,n.TEXTURE_MAG_FILTER,ve[x.magFilter]),n.texParameteri(w,n.TEXTURE_MIN_FILTER,ve[x.minFilter]),x.compareFunction&&(n.texParameteri(w,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(w,n.TEXTURE_COMPARE_FUNC,Se[x.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===Sn||x.minFilter!==To&&x.minFilter!==gr||x.type===xi&&e.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||i.get(x).__currentAnisotropy){const B=e.get("EXT_texture_filter_anisotropic");n.texParameterf(w,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,r.getMaxAnisotropy())),i.get(x).__currentAnisotropy=x.anisotropy}}}function Ve(w,x){let B=!1;w.__webglInit===void 0&&(w.__webglInit=!0,x.addEventListener("dispose",L));const j=x.source;let re=d.get(j);re===void 0&&(re={},d.set(j,re));const te=O(x);if(te!==w.__cacheKey){re[te]===void 0&&(re[te]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,B=!0),re[te].usedTimes++;const xe=re[w.__cacheKey];xe!==void 0&&(re[w.__cacheKey].usedTimes--,xe.usedTimes===0&&E(x)),w.__cacheKey=te,w.__webglTexture=re[te].texture}return B}function se(w,x,B){let j=n.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(j=n.TEXTURE_2D_ARRAY),x.isData3DTexture&&(j=n.TEXTURE_3D);const re=Ve(w,x),te=x.source;t.bindTexture(j,w.__webglTexture,n.TEXTURE0+B);const xe=i.get(te);if(te.version!==xe.__version||re===!0){t.activeTexture(n.TEXTURE0+B);const ge=ot.getPrimaries(ot.workingColorSpace),Me=x.colorSpace===Bi?null:ot.getPrimaries(x.colorSpace),Ge=x.colorSpace===Bi||ge===Me?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,x.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,x.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ge);let pe=_(x.image,!1,r.maxTextureSize);pe=fe(x,pe);const Te=s.convert(x.format,x.colorSpace),Be=s.convert(x.type);let Ie=M(x.internalFormat,Te,Be,x.colorSpace,x.isVideoTexture);Ne(j,x);let be;const Qe=x.mipmaps,Xe=x.isVideoTexture!==!0,_t=xe.__version===void 0||re===!0,z=te.dataReady,we=D(x,pe);if(x.isDepthTexture)Ie=S(x.format===os,x.type),_t&&(Xe?t.texStorage2D(n.TEXTURE_2D,1,Ie,pe.width,pe.height):t.texImage2D(n.TEXTURE_2D,0,Ie,pe.width,pe.height,0,Te,Be,null));else if(x.isDataTexture)if(Qe.length>0){Xe&&_t&&t.texStorage2D(n.TEXTURE_2D,we,Ie,Qe[0].width,Qe[0].height);for(let oe=0,he=Qe.length;oe<he;oe++)be=Qe[oe],Xe?z&&t.texSubImage2D(n.TEXTURE_2D,oe,0,0,be.width,be.height,Te,Be,be.data):t.texImage2D(n.TEXTURE_2D,oe,Ie,be.width,be.height,0,Te,Be,be.data);x.generateMipmaps=!1}else Xe?(_t&&t.texStorage2D(n.TEXTURE_2D,we,Ie,pe.width,pe.height),z&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,pe.width,pe.height,Te,Be,pe.data)):t.texImage2D(n.TEXTURE_2D,0,Ie,pe.width,pe.height,0,Te,Be,pe.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){Xe&&_t&&t.texStorage3D(n.TEXTURE_2D_ARRAY,we,Ie,Qe[0].width,Qe[0].height,pe.depth);for(let oe=0,he=Qe.length;oe<he;oe++)if(be=Qe[oe],x.format!==Mn)if(Te!==null)if(Xe){if(z)if(x.layerUpdates.size>0){const Le=yd(be.width,be.height,x.format,x.type);for(const Pe of x.layerUpdates){const Ye=be.data.subarray(Pe*Le/be.data.BYTES_PER_ELEMENT,(Pe+1)*Le/be.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,oe,0,0,Pe,be.width,be.height,1,Te,Ye)}x.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,oe,0,0,0,be.width,be.height,pe.depth,Te,be.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,oe,Ie,be.width,be.height,pe.depth,0,be.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Xe?z&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,oe,0,0,0,be.width,be.height,pe.depth,Te,Be,be.data):t.texImage3D(n.TEXTURE_2D_ARRAY,oe,Ie,be.width,be.height,pe.depth,0,Te,Be,be.data)}else{Xe&&_t&&t.texStorage2D(n.TEXTURE_2D,we,Ie,Qe[0].width,Qe[0].height);for(let oe=0,he=Qe.length;oe<he;oe++)be=Qe[oe],x.format!==Mn?Te!==null?Xe?z&&t.compressedTexSubImage2D(n.TEXTURE_2D,oe,0,0,be.width,be.height,Te,be.data):t.compressedTexImage2D(n.TEXTURE_2D,oe,Ie,be.width,be.height,0,be.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Xe?z&&t.texSubImage2D(n.TEXTURE_2D,oe,0,0,be.width,be.height,Te,Be,be.data):t.texImage2D(n.TEXTURE_2D,oe,Ie,be.width,be.height,0,Te,Be,be.data)}else if(x.isDataArrayTexture)if(Xe){if(_t&&t.texStorage3D(n.TEXTURE_2D_ARRAY,we,Ie,pe.width,pe.height,pe.depth),z)if(x.layerUpdates.size>0){const oe=yd(pe.width,pe.height,x.format,x.type);for(const he of x.layerUpdates){const Le=pe.data.subarray(he*oe/pe.data.BYTES_PER_ELEMENT,(he+1)*oe/pe.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,he,pe.width,pe.height,1,Te,Be,Le)}x.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,pe.width,pe.height,pe.depth,Te,Be,pe.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Ie,pe.width,pe.height,pe.depth,0,Te,Be,pe.data);else if(x.isData3DTexture)Xe?(_t&&t.texStorage3D(n.TEXTURE_3D,we,Ie,pe.width,pe.height,pe.depth),z&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,pe.width,pe.height,pe.depth,Te,Be,pe.data)):t.texImage3D(n.TEXTURE_3D,0,Ie,pe.width,pe.height,pe.depth,0,Te,Be,pe.data);else if(x.isFramebufferTexture){if(_t)if(Xe)t.texStorage2D(n.TEXTURE_2D,we,Ie,pe.width,pe.height);else{let oe=pe.width,he=pe.height;for(let Le=0;Le<we;Le++)t.texImage2D(n.TEXTURE_2D,Le,Ie,oe,he,0,Te,Be,null),oe>>=1,he>>=1}}else if(Qe.length>0){if(Xe&&_t){const oe=q(Qe[0]);t.texStorage2D(n.TEXTURE_2D,we,Ie,oe.width,oe.height)}for(let oe=0,he=Qe.length;oe<he;oe++)be=Qe[oe],Xe?z&&t.texSubImage2D(n.TEXTURE_2D,oe,0,0,Te,Be,be):t.texImage2D(n.TEXTURE_2D,oe,Ie,Te,Be,be);x.generateMipmaps=!1}else if(Xe){if(_t){const oe=q(pe);t.texStorage2D(n.TEXTURE_2D,we,Ie,oe.width,oe.height)}z&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Te,Be,pe)}else t.texImage2D(n.TEXTURE_2D,0,Ie,Te,Be,pe);p(x)&&h(j),xe.__version=te.version,x.onUpdate&&x.onUpdate(x)}w.__version=x.version}function V(w,x,B){if(x.image.length!==6)return;const j=Ve(w,x),re=x.source;t.bindTexture(n.TEXTURE_CUBE_MAP,w.__webglTexture,n.TEXTURE0+B);const te=i.get(re);if(re.version!==te.__version||j===!0){t.activeTexture(n.TEXTURE0+B);const xe=ot.getPrimaries(ot.workingColorSpace),ge=x.colorSpace===Bi?null:ot.getPrimaries(x.colorSpace),Me=x.colorSpace===Bi||xe===ge?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,x.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,x.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Me);const Ge=x.isCompressedTexture||x.image[0].isCompressedTexture,pe=x.image[0]&&x.image[0].isDataTexture,Te=[];for(let he=0;he<6;he++)!Ge&&!pe?Te[he]=_(x.image[he],!0,r.maxCubemapSize):Te[he]=pe?x.image[he].image:x.image[he],Te[he]=fe(x,Te[he]);const Be=Te[0],Ie=s.convert(x.format,x.colorSpace),be=s.convert(x.type),Qe=M(x.internalFormat,Ie,be,x.colorSpace),Xe=x.isVideoTexture!==!0,_t=te.__version===void 0||j===!0,z=re.dataReady;let we=D(x,Be);Ne(n.TEXTURE_CUBE_MAP,x);let oe;if(Ge){Xe&&_t&&t.texStorage2D(n.TEXTURE_CUBE_MAP,we,Qe,Be.width,Be.height);for(let he=0;he<6;he++){oe=Te[he].mipmaps;for(let Le=0;Le<oe.length;Le++){const Pe=oe[Le];x.format!==Mn?Ie!==null?Xe?z&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,Le,0,0,Pe.width,Pe.height,Ie,Pe.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,Le,Qe,Pe.width,Pe.height,0,Pe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Xe?z&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,Le,0,0,Pe.width,Pe.height,Ie,be,Pe.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,Le,Qe,Pe.width,Pe.height,0,Ie,be,Pe.data)}}}else{if(oe=x.mipmaps,Xe&&_t){oe.length>0&&we++;const he=q(Te[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,we,Qe,he.width,he.height)}for(let he=0;he<6;he++)if(pe){Xe?z&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,0,0,Te[he].width,Te[he].height,Ie,be,Te[he].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,Qe,Te[he].width,Te[he].height,0,Ie,be,Te[he].data);for(let Le=0;Le<oe.length;Le++){const Ye=oe[Le].image[he].image;Xe?z&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,Le+1,0,0,Ye.width,Ye.height,Ie,be,Ye.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,Le+1,Qe,Ye.width,Ye.height,0,Ie,be,Ye.data)}}else{Xe?z&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,0,0,Ie,be,Te[he]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,Qe,Ie,be,Te[he]);for(let Le=0;Le<oe.length;Le++){const Pe=oe[Le];Xe?z&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,Le+1,0,0,Ie,be,Pe.image[he]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,Le+1,Qe,Ie,be,Pe.image[he])}}}p(x)&&h(n.TEXTURE_CUBE_MAP),te.__version=re.version,x.onUpdate&&x.onUpdate(x)}w.__version=x.version}function ce(w,x,B,j,re,te){const xe=s.convert(B.format,B.colorSpace),ge=s.convert(B.type),Me=M(B.internalFormat,xe,ge,B.colorSpace),Ge=i.get(x),pe=i.get(B);if(pe.__renderTarget=x,!Ge.__hasExternalTextures){const Te=Math.max(1,x.width>>te),Be=Math.max(1,x.height>>te);re===n.TEXTURE_3D||re===n.TEXTURE_2D_ARRAY?t.texImage3D(re,te,Me,Te,Be,x.depth,0,xe,ge,null):t.texImage2D(re,te,Me,Te,Be,0,xe,ge,null)}t.bindFramebuffer(n.FRAMEBUFFER,w),le(x)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,j,re,pe.__webglTexture,0,Q(x)):(re===n.TEXTURE_2D||re>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&re<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,j,re,pe.__webglTexture,te),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ue(w,x,B){if(n.bindRenderbuffer(n.RENDERBUFFER,w),x.depthBuffer){const j=x.depthTexture,re=j&&j.isDepthTexture?j.type:null,te=S(x.stencilBuffer,re),xe=x.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ge=Q(x);le(x)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ge,te,x.width,x.height):B?n.renderbufferStorageMultisample(n.RENDERBUFFER,ge,te,x.width,x.height):n.renderbufferStorage(n.RENDERBUFFER,te,x.width,x.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,xe,n.RENDERBUFFER,w)}else{const j=x.textures;for(let re=0;re<j.length;re++){const te=j[re],xe=s.convert(te.format,te.colorSpace),ge=s.convert(te.type),Me=M(te.internalFormat,xe,ge,te.colorSpace),Ge=Q(x);B&&le(x)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ge,Me,x.width,x.height):le(x)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ge,Me,x.width,x.height):n.renderbufferStorage(n.RENDERBUFFER,Me,x.width,x.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Y(w,x){if(x&&x.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,w),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const j=i.get(x.depthTexture);j.__renderTarget=x,(!j.__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),G(x.depthTexture,0);const re=j.__webglTexture,te=Q(x);if(x.depthTexture.format===Jr)le(x)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,re,0,te):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,re,0);else if(x.depthTexture.format===os)le(x)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,re,0,te):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,re,0);else throw new Error("Unknown depthTexture format")}function ie(w){const x=i.get(w),B=w.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==w.depthTexture){const j=w.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),j){const re=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,j.removeEventListener("dispose",re)};j.addEventListener("dispose",re),x.__depthDisposeCallback=re}x.__boundDepthTexture=j}if(w.depthTexture&&!x.__autoAllocateDepthBuffer){if(B)throw new Error("target.depthTexture not supported in Cube render targets");Y(x.__webglFramebuffer,w)}else if(B){x.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(t.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer[j]),x.__webglDepthbuffer[j]===void 0)x.__webglDepthbuffer[j]=n.createRenderbuffer(),ue(x.__webglDepthbuffer[j],w,!1);else{const re=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,te=x.__webglDepthbuffer[j];n.bindRenderbuffer(n.RENDERBUFFER,te),n.framebufferRenderbuffer(n.FRAMEBUFFER,re,n.RENDERBUFFER,te)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=n.createRenderbuffer(),ue(x.__webglDepthbuffer,w,!1);else{const j=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,re=x.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,re),n.framebufferRenderbuffer(n.FRAMEBUFFER,j,n.RENDERBUFFER,re)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function de(w,x,B){const j=i.get(w);x!==void 0&&ce(j.__webglFramebuffer,w,w.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),B!==void 0&&ie(w)}function A(w){const x=w.texture,B=i.get(w),j=i.get(x);w.addEventListener("dispose",R);const re=w.textures,te=w.isWebGLCubeRenderTarget===!0,xe=re.length>1;if(xe||(j.__webglTexture===void 0&&(j.__webglTexture=n.createTexture()),j.__version=x.version,o.memory.textures++),te){B.__webglFramebuffer=[];for(let ge=0;ge<6;ge++)if(x.mipmaps&&x.mipmaps.length>0){B.__webglFramebuffer[ge]=[];for(let Me=0;Me<x.mipmaps.length;Me++)B.__webglFramebuffer[ge][Me]=n.createFramebuffer()}else B.__webglFramebuffer[ge]=n.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){B.__webglFramebuffer=[];for(let ge=0;ge<x.mipmaps.length;ge++)B.__webglFramebuffer[ge]=n.createFramebuffer()}else B.__webglFramebuffer=n.createFramebuffer();if(xe)for(let ge=0,Me=re.length;ge<Me;ge++){const Ge=i.get(re[ge]);Ge.__webglTexture===void 0&&(Ge.__webglTexture=n.createTexture(),o.memory.textures++)}if(w.samples>0&&le(w)===!1){B.__webglMultisampledFramebuffer=n.createFramebuffer(),B.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let ge=0;ge<re.length;ge++){const Me=re[ge];B.__webglColorRenderbuffer[ge]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,B.__webglColorRenderbuffer[ge]);const Ge=s.convert(Me.format,Me.colorSpace),pe=s.convert(Me.type),Te=M(Me.internalFormat,Ge,pe,Me.colorSpace,w.isXRRenderTarget===!0),Be=Q(w);n.renderbufferStorageMultisample(n.RENDERBUFFER,Be,Te,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ge,n.RENDERBUFFER,B.__webglColorRenderbuffer[ge])}n.bindRenderbuffer(n.RENDERBUFFER,null),w.depthBuffer&&(B.__webglDepthRenderbuffer=n.createRenderbuffer(),ue(B.__webglDepthRenderbuffer,w,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(te){t.bindTexture(n.TEXTURE_CUBE_MAP,j.__webglTexture),Ne(n.TEXTURE_CUBE_MAP,x);for(let ge=0;ge<6;ge++)if(x.mipmaps&&x.mipmaps.length>0)for(let Me=0;Me<x.mipmaps.length;Me++)ce(B.__webglFramebuffer[ge][Me],w,x,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Me);else ce(B.__webglFramebuffer[ge],w,x,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0);p(x)&&h(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(xe){for(let ge=0,Me=re.length;ge<Me;ge++){const Ge=re[ge],pe=i.get(Ge);t.bindTexture(n.TEXTURE_2D,pe.__webglTexture),Ne(n.TEXTURE_2D,Ge),ce(B.__webglFramebuffer,w,Ge,n.COLOR_ATTACHMENT0+ge,n.TEXTURE_2D,0),p(Ge)&&h(n.TEXTURE_2D)}t.unbindTexture()}else{let ge=n.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(ge=w.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ge,j.__webglTexture),Ne(ge,x),x.mipmaps&&x.mipmaps.length>0)for(let Me=0;Me<x.mipmaps.length;Me++)ce(B.__webglFramebuffer[Me],w,x,n.COLOR_ATTACHMENT0,ge,Me);else ce(B.__webglFramebuffer,w,x,n.COLOR_ATTACHMENT0,ge,0);p(x)&&h(ge),t.unbindTexture()}w.depthBuffer&&ie(w)}function N(w){const x=w.textures;for(let B=0,j=x.length;B<j;B++){const re=x[B];if(p(re)){const te=y(w),xe=i.get(re).__webglTexture;t.bindTexture(te,xe),h(te),t.unbindTexture()}}}const $=[],C=[];function ae(w){if(w.samples>0){if(le(w)===!1){const x=w.textures,B=w.width,j=w.height;let re=n.COLOR_BUFFER_BIT;const te=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,xe=i.get(w),ge=x.length>1;if(ge)for(let Me=0;Me<x.length;Me++)t.bindFramebuffer(n.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Me,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,xe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Me,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,xe.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,xe.__webglFramebuffer);for(let Me=0;Me<x.length;Me++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(re|=n.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(re|=n.STENCIL_BUFFER_BIT)),ge){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,xe.__webglColorRenderbuffer[Me]);const Ge=i.get(x[Me]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Ge,0)}n.blitFramebuffer(0,0,B,j,0,0,B,j,re,n.NEAREST),l===!0&&($.length=0,C.length=0,$.push(n.COLOR_ATTACHMENT0+Me),w.depthBuffer&&w.resolveDepthBuffer===!1&&($.push(te),C.push(te),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,C)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,$))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ge)for(let Me=0;Me<x.length;Me++){t.bindFramebuffer(n.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Me,n.RENDERBUFFER,xe.__webglColorRenderbuffer[Me]);const Ge=i.get(x[Me]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,xe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Me,n.TEXTURE_2D,Ge,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,xe.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.resolveDepthBuffer===!1&&l){const x=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[x])}}}function Q(w){return Math.min(r.maxSamples,w.samples)}function le(w){const x=i.get(w);return w.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function ne(w){const x=o.render.frame;u.get(w)!==x&&(u.set(w,x),w.update())}function fe(w,x){const B=w.colorSpace,j=w.format,re=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||B!==as&&B!==Bi&&(ot.getTransfer(B)===ht?(j!==Mn||re!==Ei)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",B)),x}function q(w){return typeof HTMLImageElement!="undefined"&&w instanceof HTMLImageElement?(c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height):typeof VideoFrame!="undefined"&&w instanceof VideoFrame?(c.width=w.displayWidth,c.height=w.displayHeight):(c.width=w.width,c.height=w.height),c}this.allocateTextureUnit=F,this.resetTextureUnits=T,this.setTexture2D=G,this.setTexture2DArray=k,this.setTexture3D=K,this.setTextureCube=H,this.rebindTextures=de,this.setupRenderTarget=A,this.updateRenderTargetMipmap=N,this.updateMultisampleRenderTarget=ae,this.setupDepthRenderbuffer=ie,this.setupFrameBufferTexture=ce,this.useMultisampledRTT=le}function $b(n,e){function t(i,r=Bi){let s;const o=ot.getTransfer(r);if(i===Ei)return n.UNSIGNED_BYTE;if(i===bu)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Tu)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Op)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Fp)return n.BYTE;if(i===Np)return n.SHORT;if(i===io)return n.UNSIGNED_SHORT;if(i===Eu)return n.INT;if(i===br)return n.UNSIGNED_INT;if(i===xi)return n.FLOAT;if(i===fo)return n.HALF_FLOAT;if(i===Bp)return n.ALPHA;if(i===kp)return n.RGB;if(i===Mn)return n.RGBA;if(i===zp)return n.LUMINANCE;if(i===Hp)return n.LUMINANCE_ALPHA;if(i===Jr)return n.DEPTH_COMPONENT;if(i===os)return n.DEPTH_STENCIL;if(i===Vp)return n.RED;if(i===wu)return n.RED_INTEGER;if(i===Gp)return n.RG;if(i===Au)return n.RG_INTEGER;if(i===Cu)return n.RGBA_INTEGER;if(i===na||i===ia||i===ra||i===sa)if(o===ht)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===na)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ia)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ra)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===sa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===na)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ia)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ra)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===sa)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Mc||i===Sc||i===Ec||i===bc)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Mc)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Sc)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ec)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===bc)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Tc||i===wc||i===Ac)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Tc||i===wc)return o===ht?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Ac)return o===ht?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Cc||i===Rc||i===Pc||i===Lc||i===Dc||i===Uc||i===Ic||i===Fc||i===Nc||i===Oc||i===Bc||i===kc||i===zc||i===Hc)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Cc)return o===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Rc)return o===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Pc)return o===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Lc)return o===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Dc)return o===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Uc)return o===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ic)return o===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Fc)return o===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Nc)return o===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Oc)return o===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Bc)return o===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===kc)return o===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===zc)return o===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Hc)return o===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===oa||i===Vc||i===Gc)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===oa)return o===ht?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Vc)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Gc)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Wp||i===Wc||i===$c||i===Xc)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===oa)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Wc)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===$c)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Xc)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ss?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const Xb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,qb=`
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

}`;class Yb{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){const r=new Jt,s=e.properties.get(r);s.__webglTexture=t.texture,(t.depthNear!==i.depthNear||t.depthFar!==i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new Bn({vertexShader:Xb,fragmentShader:qb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new It(new wr(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Kb extends ds{constructor(e,t){super();const i=this;let r=null,s=1,o=null,a="local-floor",l=1,c=null,u=null,f=null,d=null,m=null,g=null;const _=new Yb,p=t.getContextAttributes();let h=null,y=null;const M=[],S=[],D=new pt;let L=null;const R=new Pn;R.viewport=new At;const P=new Pn;P.viewport=new At;const E=[R,P],v=new my;let U=null,T=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(se){let V=M[se];return V===void 0&&(V=new Nl,M[se]=V),V.getTargetRaySpace()},this.getControllerGrip=function(se){let V=M[se];return V===void 0&&(V=new Nl,M[se]=V),V.getGripSpace()},this.getHand=function(se){let V=M[se];return V===void 0&&(V=new Nl,M[se]=V),V.getHandSpace()};function F(se){const V=S.indexOf(se.inputSource);if(V===-1)return;const ce=M[V];ce!==void 0&&(ce.update(se.inputSource,se.frame,c||o),ce.dispatchEvent({type:se.type,data:se.inputSource}))}function O(){r.removeEventListener("select",F),r.removeEventListener("selectstart",F),r.removeEventListener("selectend",F),r.removeEventListener("squeeze",F),r.removeEventListener("squeezestart",F),r.removeEventListener("squeezeend",F),r.removeEventListener("end",O),r.removeEventListener("inputsourceschange",G);for(let se=0;se<M.length;se++){const V=S[se];V!==null&&(S[se]=null,M[se].disconnect(V))}U=null,T=null,_.reset(),e.setRenderTarget(h),m=null,d=null,f=null,r=null,y=null,Ve.stop(),i.isPresenting=!1,e.setPixelRatio(L),e.setSize(D.width,D.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(se){s=se,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(se){a=se,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(se){c=se},this.getBaseLayer=function(){return d!==null?d:m},this.getBinding=function(){return f},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(se){if(r=se,r!==null){if(h=e.getRenderTarget(),r.addEventListener("select",F),r.addEventListener("selectstart",F),r.addEventListener("selectend",F),r.addEventListener("squeeze",F),r.addEventListener("squeezestart",F),r.addEventListener("squeezeend",F),r.addEventListener("end",O),r.addEventListener("inputsourceschange",G),p.xrCompatible!==!0&&await t.makeXRCompatible(),L=e.getPixelRatio(),e.getSize(D),typeof XRWebGLBinding!="undefined"&&"createProjectionLayer"in XRWebGLBinding.prototype){let ce=null,ue=null,Y=null;p.depth&&(Y=p.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ce=p.stencil?os:Jr,ue=p.stencil?ss:br);const ie={colorFormat:t.RGBA8,depthFormat:Y,scaleFactor:s};f=new XRWebGLBinding(r,t),d=f.createProjectionLayer(ie),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new Tr(d.textureWidth,d.textureHeight,{format:Mn,type:Ei,depthTexture:new rm(d.textureWidth,d.textureHeight,ue,void 0,void 0,void 0,void 0,void 0,void 0,ce),stencilBuffer:p.stencil,colorSpace:e.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}else{const ce={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:s};m=new XRWebGLLayer(r,t,ce),r.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),y=new Tr(m.framebufferWidth,m.framebufferHeight,{format:Mn,type:Ei,colorSpace:e.outputColorSpace,stencilBuffer:p.stencil})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),Ve.setContext(r),Ve.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function G(se){for(let V=0;V<se.removed.length;V++){const ce=se.removed[V],ue=S.indexOf(ce);ue>=0&&(S[ue]=null,M[ue].disconnect(ce))}for(let V=0;V<se.added.length;V++){const ce=se.added[V];let ue=S.indexOf(ce);if(ue===-1){for(let ie=0;ie<M.length;ie++)if(ie>=S.length){S.push(ce),ue=ie;break}else if(S[ie]===null){S[ie]=ce,ue=ie;break}if(ue===-1)break}const Y=M[ue];Y&&Y.connect(ce)}}const k=new Z,K=new Z;function H(se,V,ce){k.setFromMatrixPosition(V.matrixWorld),K.setFromMatrixPosition(ce.matrixWorld);const ue=k.distanceTo(K),Y=V.projectionMatrix.elements,ie=ce.projectionMatrix.elements,de=Y[14]/(Y[10]-1),A=Y[14]/(Y[10]+1),N=(Y[9]+1)/Y[5],$=(Y[9]-1)/Y[5],C=(Y[8]-1)/Y[0],ae=(ie[8]+1)/ie[0],Q=de*C,le=de*ae,ne=ue/(-C+ae),fe=ne*-C;if(V.matrixWorld.decompose(se.position,se.quaternion,se.scale),se.translateX(fe),se.translateZ(ne),se.matrixWorld.compose(se.position,se.quaternion,se.scale),se.matrixWorldInverse.copy(se.matrixWorld).invert(),Y[10]===-1)se.projectionMatrix.copy(V.projectionMatrix),se.projectionMatrixInverse.copy(V.projectionMatrixInverse);else{const q=de+ne,w=A+ne,x=Q-fe,B=le+(ue-fe),j=N*A/w*q,re=$*A/w*q;se.projectionMatrix.makePerspective(x,B,j,re,q,w),se.projectionMatrixInverse.copy(se.projectionMatrix).invert()}}function me(se,V){V===null?se.matrixWorld.copy(se.matrix):se.matrixWorld.multiplyMatrices(V.matrixWorld,se.matrix),se.matrixWorldInverse.copy(se.matrixWorld).invert()}this.updateCamera=function(se){if(r===null)return;let V=se.near,ce=se.far;_.texture!==null&&(_.depthNear>0&&(V=_.depthNear),_.depthFar>0&&(ce=_.depthFar)),v.near=P.near=R.near=V,v.far=P.far=R.far=ce,(U!==v.near||T!==v.far)&&(r.updateRenderState({depthNear:v.near,depthFar:v.far}),U=v.near,T=v.far),R.layers.mask=se.layers.mask|2,P.layers.mask=se.layers.mask|4,v.layers.mask=R.layers.mask|P.layers.mask;const ue=se.parent,Y=v.cameras;me(v,ue);for(let ie=0;ie<Y.length;ie++)me(Y[ie],ue);Y.length===2?H(v,R,P):v.projectionMatrix.copy(R.projectionMatrix),ve(se,v,ue)};function ve(se,V,ce){ce===null?se.matrix.copy(V.matrixWorld):(se.matrix.copy(ce.matrixWorld),se.matrix.invert(),se.matrix.multiply(V.matrixWorld)),se.matrix.decompose(se.position,se.quaternion,se.scale),se.updateMatrixWorld(!0),se.projectionMatrix.copy(V.projectionMatrix),se.projectionMatrixInverse.copy(V.projectionMatrixInverse),se.isPerspectiveCamera&&(se.fov=qc*2*Math.atan(1/se.projectionMatrix.elements[5]),se.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(d===null&&m===null))return l},this.setFoveation=function(se){l=se,d!==null&&(d.fixedFoveation=se),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=se)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(v)};let Se=null;function Ne(se,V){if(u=V.getViewerPose(c||o),g=V,u!==null){const ce=u.views;m!==null&&(e.setRenderTargetFramebuffer(y,m.framebuffer),e.setRenderTarget(y));let ue=!1;ce.length!==v.cameras.length&&(v.cameras.length=0,ue=!0);for(let de=0;de<ce.length;de++){const A=ce[de];let N=null;if(m!==null)N=m.getViewport(A);else{const C=f.getViewSubImage(d,A);N=C.viewport,de===0&&(e.setRenderTargetTextures(y,C.colorTexture,d.ignoreDepthValues?void 0:C.depthStencilTexture),e.setRenderTarget(y))}let $=E[de];$===void 0&&($=new Pn,$.layers.enable(de),$.viewport=new At,E[de]=$),$.matrix.fromArray(A.transform.matrix),$.matrix.decompose($.position,$.quaternion,$.scale),$.projectionMatrix.fromArray(A.projectionMatrix),$.projectionMatrixInverse.copy($.projectionMatrix).invert(),$.viewport.set(N.x,N.y,N.width,N.height),de===0&&(v.matrix.copy($.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),ue===!0&&v.cameras.push($)}const Y=r.enabledFeatures;if(Y&&Y.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&f){const de=f.getDepthInformation(ce[0]);de&&de.isValid&&de.texture&&_.init(e,de,r.renderState)}}for(let ce=0;ce<M.length;ce++){const ue=S[ce],Y=M[ce];ue!==null&&Y!==void 0&&Y.update(ue,V,c||o)}Se&&Se(se,V),V.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:V}),g=null}const Ve=new om;Ve.setAnimationLoop(Ne),this.setAnimationLoop=function(se){Se=se},this.dispose=function(){}}}const sr=new bi,jb=new Et;function Zb(n,e){function t(p,h){p.matrixAutoUpdate===!0&&p.updateMatrix(),h.value.copy(p.matrix)}function i(p,h){h.color.getRGB(p.fogColor.value,Jp(n)),h.isFog?(p.fogNear.value=h.near,p.fogFar.value=h.far):h.isFogExp2&&(p.fogDensity.value=h.density)}function r(p,h,y,M,S){h.isMeshBasicMaterial||h.isMeshLambertMaterial?s(p,h):h.isMeshToonMaterial?(s(p,h),f(p,h)):h.isMeshPhongMaterial?(s(p,h),u(p,h)):h.isMeshStandardMaterial?(s(p,h),d(p,h),h.isMeshPhysicalMaterial&&m(p,h,S)):h.isMeshMatcapMaterial?(s(p,h),g(p,h)):h.isMeshDepthMaterial?s(p,h):h.isMeshDistanceMaterial?(s(p,h),_(p,h)):h.isMeshNormalMaterial?s(p,h):h.isLineBasicMaterial?(o(p,h),h.isLineDashedMaterial&&a(p,h)):h.isPointsMaterial?l(p,h,y,M):h.isSpriteMaterial?c(p,h):h.isShadowMaterial?(p.color.value.copy(h.color),p.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function s(p,h){p.opacity.value=h.opacity,h.color&&p.diffuse.value.copy(h.color),h.emissive&&p.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(p.map.value=h.map,t(h.map,p.mapTransform)),h.alphaMap&&(p.alphaMap.value=h.alphaMap,t(h.alphaMap,p.alphaMapTransform)),h.bumpMap&&(p.bumpMap.value=h.bumpMap,t(h.bumpMap,p.bumpMapTransform),p.bumpScale.value=h.bumpScale,h.side===pn&&(p.bumpScale.value*=-1)),h.normalMap&&(p.normalMap.value=h.normalMap,t(h.normalMap,p.normalMapTransform),p.normalScale.value.copy(h.normalScale),h.side===pn&&p.normalScale.value.negate()),h.displacementMap&&(p.displacementMap.value=h.displacementMap,t(h.displacementMap,p.displacementMapTransform),p.displacementScale.value=h.displacementScale,p.displacementBias.value=h.displacementBias),h.emissiveMap&&(p.emissiveMap.value=h.emissiveMap,t(h.emissiveMap,p.emissiveMapTransform)),h.specularMap&&(p.specularMap.value=h.specularMap,t(h.specularMap,p.specularMapTransform)),h.alphaTest>0&&(p.alphaTest.value=h.alphaTest);const y=e.get(h),M=y.envMap,S=y.envMapRotation;M&&(p.envMap.value=M,sr.copy(S),sr.x*=-1,sr.y*=-1,sr.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(sr.y*=-1,sr.z*=-1),p.envMapRotation.value.setFromMatrix4(jb.makeRotationFromEuler(sr)),p.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=h.reflectivity,p.ior.value=h.ior,p.refractionRatio.value=h.refractionRatio),h.lightMap&&(p.lightMap.value=h.lightMap,p.lightMapIntensity.value=h.lightMapIntensity,t(h.lightMap,p.lightMapTransform)),h.aoMap&&(p.aoMap.value=h.aoMap,p.aoMapIntensity.value=h.aoMapIntensity,t(h.aoMap,p.aoMapTransform))}function o(p,h){p.diffuse.value.copy(h.color),p.opacity.value=h.opacity,h.map&&(p.map.value=h.map,t(h.map,p.mapTransform))}function a(p,h){p.dashSize.value=h.dashSize,p.totalSize.value=h.dashSize+h.gapSize,p.scale.value=h.scale}function l(p,h,y,M){p.diffuse.value.copy(h.color),p.opacity.value=h.opacity,p.size.value=h.size*y,p.scale.value=M*.5,h.map&&(p.map.value=h.map,t(h.map,p.uvTransform)),h.alphaMap&&(p.alphaMap.value=h.alphaMap,t(h.alphaMap,p.alphaMapTransform)),h.alphaTest>0&&(p.alphaTest.value=h.alphaTest)}function c(p,h){p.diffuse.value.copy(h.color),p.opacity.value=h.opacity,p.rotation.value=h.rotation,h.map&&(p.map.value=h.map,t(h.map,p.mapTransform)),h.alphaMap&&(p.alphaMap.value=h.alphaMap,t(h.alphaMap,p.alphaMapTransform)),h.alphaTest>0&&(p.alphaTest.value=h.alphaTest)}function u(p,h){p.specular.value.copy(h.specular),p.shininess.value=Math.max(h.shininess,1e-4)}function f(p,h){h.gradientMap&&(p.gradientMap.value=h.gradientMap)}function d(p,h){p.metalness.value=h.metalness,h.metalnessMap&&(p.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,p.metalnessMapTransform)),p.roughness.value=h.roughness,h.roughnessMap&&(p.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,p.roughnessMapTransform)),h.envMap&&(p.envMapIntensity.value=h.envMapIntensity)}function m(p,h,y){p.ior.value=h.ior,h.sheen>0&&(p.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),p.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(p.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,p.sheenColorMapTransform)),h.sheenRoughnessMap&&(p.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,p.sheenRoughnessMapTransform))),h.clearcoat>0&&(p.clearcoat.value=h.clearcoat,p.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(p.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,p.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(p.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===pn&&p.clearcoatNormalScale.value.negate())),h.dispersion>0&&(p.dispersion.value=h.dispersion),h.iridescence>0&&(p.iridescence.value=h.iridescence,p.iridescenceIOR.value=h.iridescenceIOR,p.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(p.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,p.iridescenceMapTransform)),h.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),h.transmission>0&&(p.transmission.value=h.transmission,p.transmissionSamplerMap.value=y.texture,p.transmissionSamplerSize.value.set(y.width,y.height),h.transmissionMap&&(p.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,p.transmissionMapTransform)),p.thickness.value=h.thickness,h.thicknessMap&&(p.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=h.attenuationDistance,p.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(p.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(p.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=h.specularIntensity,p.specularColor.value.copy(h.specularColor),h.specularColorMap&&(p.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,p.specularColorMapTransform)),h.specularIntensityMap&&(p.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,h){h.matcap&&(p.matcap.value=h.matcap)}function _(p,h){const y=e.get(h).light;p.referencePosition.value.setFromMatrixPosition(y.matrixWorld),p.nearDistance.value=y.shadow.camera.near,p.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function Jb(n,e,t,i){let r={},s={},o=[];const a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,M){const S=M.program;i.uniformBlockBinding(y,S)}function c(y,M){let S=r[y.id];S===void 0&&(g(y),S=u(y),r[y.id]=S,y.addEventListener("dispose",p));const D=M.program;i.updateUBOMapping(y,D);const L=e.render.frame;s[y.id]!==L&&(d(y),s[y.id]=L)}function u(y){const M=f();y.__bindingPointIndex=M;const S=n.createBuffer(),D=y.__size,L=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,S),n.bufferData(n.UNIFORM_BUFFER,D,L),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,M,S),S}function f(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(y){const M=r[y.id],S=y.uniforms,D=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let L=0,R=S.length;L<R;L++){const P=Array.isArray(S[L])?S[L]:[S[L]];for(let E=0,v=P.length;E<v;E++){const U=P[E];if(m(U,L,E,D)===!0){const T=U.__offset,F=Array.isArray(U.value)?U.value:[U.value];let O=0;for(let G=0;G<F.length;G++){const k=F[G],K=_(k);typeof k=="number"||typeof k=="boolean"?(U.__data[0]=k,n.bufferSubData(n.UNIFORM_BUFFER,T+O,U.__data)):k.isMatrix3?(U.__data[0]=k.elements[0],U.__data[1]=k.elements[1],U.__data[2]=k.elements[2],U.__data[3]=0,U.__data[4]=k.elements[3],U.__data[5]=k.elements[4],U.__data[6]=k.elements[5],U.__data[7]=0,U.__data[8]=k.elements[6],U.__data[9]=k.elements[7],U.__data[10]=k.elements[8],U.__data[11]=0):(k.toArray(U.__data,O),O+=K.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,T,U.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function m(y,M,S,D){const L=y.value,R=M+"_"+S;if(D[R]===void 0)return typeof L=="number"||typeof L=="boolean"?D[R]=L:D[R]=L.clone(),!0;{const P=D[R];if(typeof L=="number"||typeof L=="boolean"){if(P!==L)return D[R]=L,!0}else if(P.equals(L)===!1)return P.copy(L),!0}return!1}function g(y){const M=y.uniforms;let S=0;const D=16;for(let R=0,P=M.length;R<P;R++){const E=Array.isArray(M[R])?M[R]:[M[R]];for(let v=0,U=E.length;v<U;v++){const T=E[v],F=Array.isArray(T.value)?T.value:[T.value];for(let O=0,G=F.length;O<G;O++){const k=F[O],K=_(k),H=S%D,me=H%K.boundary,ve=H+me;S+=me,ve!==0&&D-ve<K.storage&&(S+=D-ve),T.__data=new Float32Array(K.storage/Float32Array.BYTES_PER_ELEMENT),T.__offset=S,S+=K.storage}}}const L=S%D;return L>0&&(S+=D-L),y.__size=S,y.__cache={},this}function _(y){const M={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(M.boundary=4,M.storage=4):y.isVector2?(M.boundary=8,M.storage=8):y.isVector3||y.isColor?(M.boundary=16,M.storage=12):y.isVector4?(M.boundary=16,M.storage=16):y.isMatrix3?(M.boundary=48,M.storage=48):y.isMatrix4?(M.boundary=64,M.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),M}function p(y){const M=y.target;M.removeEventListener("dispose",p);const S=o.indexOf(M.__bindingPointIndex);o.splice(S,1),n.deleteBuffer(r[M.id]),delete r[M.id],delete s[M.id]}function h(){for(const y in r)n.deleteBuffer(r[y]);o=[],r={},s={}}return{bind:l,update:c,dispose:h}}class Qb{constructor(e={}){const{canvas:t=Rx(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext!="undefined"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=o;const g=new Uint32Array(4),_=new Int32Array(4);let p=null,h=null;const y=[],M=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=xn,this.toneMapping=Gi,this.toneMappingExposure=1;const S=this;let D=!1,L=0,R=0,P=null,E=-1,v=null;const U=new At,T=new At;let F=null;const O=new et(0);let G=0,k=t.width,K=t.height,H=1,me=null,ve=null;const Se=new At(0,0,k,K),Ne=new At(0,0,k,K);let Ve=!1;const se=new nm;let V=!1,ce=!1;this.transmissionResolutionScale=1;const ue=new Et,Y=new Et,ie=new Z,de=new At,A={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let N=!1;function $(){return P===null?H:1}let C=i;function ae(b,W){return t.getContext(b,W)}try{const b={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Su}`),t.addEventListener("webglcontextlost",he,!1),t.addEventListener("webglcontextrestored",Le,!1),t.addEventListener("webglcontextcreationerror",Pe,!1),C===null){const W="webgl2";if(C=ae(W,b),C===null)throw ae(W)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let Q,le,ne,fe,q,w,x,B,j,re,te,xe,ge,Me,Ge,pe,Te,Be,Ie,be,Qe,Xe,_t,z;function we(){Q=new cE(C),Q.init(),Xe=new $b(C,Q),le=new iE(C,Q,e,Xe),ne=new Gb(C,Q),le.reverseDepthBuffer&&d&&ne.buffers.depth.setReversed(!0),fe=new dE(C),q=new Pb,w=new Wb(C,Q,ne,q,le,Xe,fe),x=new sE(S),B=new lE(S),j=new xy(C),_t=new tE(C,j),re=new uE(C,j,fe,_t),te=new pE(C,re,j,fe),Ie=new hE(C,le,w),pe=new rE(q),xe=new Rb(S,x,B,Q,le,_t,pe),ge=new Zb(S,q),Me=new Db,Ge=new Bb(Q),Be=new eE(S,x,B,ne,te,m,l),Te=new Hb(S,te,le),z=new Jb(C,fe,le,ne),be=new nE(C,Q,fe),Qe=new fE(C,Q,fe),fe.programs=xe.programs,S.capabilities=le,S.extensions=Q,S.properties=q,S.renderLists=Me,S.shadowMap=Te,S.state=ne,S.info=fe}we();const oe=new Kb(S,C);this.xr=oe,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){const b=Q.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){const b=Q.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(b){b!==void 0&&(H=b,this.setSize(k,K,!1))},this.getSize=function(b){return b.set(k,K)},this.setSize=function(b,W,J=!0){if(oe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}k=b,K=W,t.width=Math.floor(b*H),t.height=Math.floor(W*H),J===!0&&(t.style.width=b+"px",t.style.height=W+"px"),this.setViewport(0,0,b,W)},this.getDrawingBufferSize=function(b){return b.set(k*H,K*H).floor()},this.setDrawingBufferSize=function(b,W,J){k=b,K=W,H=J,t.width=Math.floor(b*J),t.height=Math.floor(W*J),this.setViewport(0,0,b,W)},this.getCurrentViewport=function(b){return b.copy(U)},this.getViewport=function(b){return b.copy(Se)},this.setViewport=function(b,W,J,ee){b.isVector4?Se.set(b.x,b.y,b.z,b.w):Se.set(b,W,J,ee),ne.viewport(U.copy(Se).multiplyScalar(H).round())},this.getScissor=function(b){return b.copy(Ne)},this.setScissor=function(b,W,J,ee){b.isVector4?Ne.set(b.x,b.y,b.z,b.w):Ne.set(b,W,J,ee),ne.scissor(T.copy(Ne).multiplyScalar(H).round())},this.getScissorTest=function(){return Ve},this.setScissorTest=function(b){ne.setScissorTest(Ve=b)},this.setOpaqueSort=function(b){me=b},this.setTransparentSort=function(b){ve=b},this.getClearColor=function(b){return b.copy(Be.getClearColor())},this.setClearColor=function(){Be.setClearColor.apply(Be,arguments)},this.getClearAlpha=function(){return Be.getClearAlpha()},this.setClearAlpha=function(){Be.setClearAlpha.apply(Be,arguments)},this.clear=function(b=!0,W=!0,J=!0){let ee=0;if(b){let X=!1;if(P!==null){const _e=P.texture.format;X=_e===Cu||_e===Au||_e===wu}if(X){const _e=P.texture.type,Ae=_e===Ei||_e===br||_e===io||_e===ss||_e===bu||_e===Tu,De=Be.getClearColor(),Ue=Be.getClearAlpha(),We=De.r,$e=De.g,ke=De.b;Ae?(g[0]=We,g[1]=$e,g[2]=ke,g[3]=Ue,C.clearBufferuiv(C.COLOR,0,g)):(_[0]=We,_[1]=$e,_[2]=ke,_[3]=Ue,C.clearBufferiv(C.COLOR,0,_))}else ee|=C.COLOR_BUFFER_BIT}W&&(ee|=C.DEPTH_BUFFER_BIT),J&&(ee|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),C.clear(ee)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",he,!1),t.removeEventListener("webglcontextrestored",Le,!1),t.removeEventListener("webglcontextcreationerror",Pe,!1),Be.dispose(),Me.dispose(),Ge.dispose(),q.dispose(),x.dispose(),B.dispose(),te.dispose(),_t.dispose(),z.dispose(),xe.dispose(),oe.dispose(),oe.removeEventListener("sessionstart",Iu),oe.removeEventListener("sessionend",Fu),Yi.stop()};function he(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),D=!0}function Le(){console.log("THREE.WebGLRenderer: Context Restored."),D=!1;const b=fe.autoReset,W=Te.enabled,J=Te.autoUpdate,ee=Te.needsUpdate,X=Te.type;we(),fe.autoReset=b,Te.enabled=W,Te.autoUpdate=J,Te.needsUpdate=ee,Te.type=X}function Pe(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function Ye(b){const W=b.target;W.removeEventListener("dispose",Ye),bt(W)}function bt(b){qt(b),q.remove(b)}function qt(b){const W=q.get(b).programs;W!==void 0&&(W.forEach(function(J){xe.releaseProgram(J)}),b.isShaderMaterial&&xe.releaseShaderCache(b))}this.renderBufferDirect=function(b,W,J,ee,X,_e){W===null&&(W=A);const Ae=X.isMesh&&X.matrixWorld.determinant()<0,De=hm(b,W,J,ee,X);ne.setMaterial(ee,Ae);let Ue=J.index,We=1;if(ee.wireframe===!0){if(Ue=re.getWireframeAttribute(J),Ue===void 0)return;We=2}const $e=J.drawRange,ke=J.attributes.position;let it=$e.start*We,at=($e.start+$e.count)*We;_e!==null&&(it=Math.max(it,_e.start*We),at=Math.min(at,(_e.start+_e.count)*We)),Ue!==null?(it=Math.max(it,0),at=Math.min(at,Ue.count)):ke!=null&&(it=Math.max(it,0),at=Math.min(at,ke.count));const Lt=at-it;if(Lt<0||Lt===1/0)return;_t.setup(X,ee,De,J,Ue);let Tt,st=be;if(Ue!==null&&(Tt=j.get(Ue),st=Qe,st.setIndex(Tt)),X.isMesh)ee.wireframe===!0?(ne.setLineWidth(ee.wireframeLinewidth*$()),st.setMode(C.LINES)):st.setMode(C.TRIANGLES);else if(X.isLine){let He=ee.linewidth;He===void 0&&(He=1),ne.setLineWidth(He*$()),X.isLineSegments?st.setMode(C.LINES):X.isLineLoop?st.setMode(C.LINE_LOOP):st.setMode(C.LINE_STRIP)}else X.isPoints?st.setMode(C.POINTS):X.isSprite&&st.setMode(C.TRIANGLES);if(X.isBatchedMesh)if(X._multiDrawInstances!==null)st.renderMultiDrawInstances(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount,X._multiDrawInstances);else if(Q.get("WEBGL_multi_draw"))st.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{const He=X._multiDrawStarts,Vt=X._multiDrawCounts,lt=X._multiDrawCount,zn=Ue?j.get(Ue).bytesPerElement:1,Rr=q.get(ee).currentProgram.getUniforms();for(let mn=0;mn<lt;mn++)Rr.setValue(C,"_gl_DrawID",mn),st.render(He[mn]/zn,Vt[mn])}else if(X.isInstancedMesh)st.renderInstances(it,Lt,X.count);else if(J.isInstancedBufferGeometry){const He=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,Vt=Math.min(J.instanceCount,He);st.renderInstances(it,Lt,Vt)}else st.render(it,Lt)};function ft(b,W,J){b.transparent===!0&&b.side===Gt&&b.forceSinglePass===!1?(b.side=pn,b.needsUpdate=!0,xo(b,W,J),b.side=qi,b.needsUpdate=!0,xo(b,W,J),b.side=Gt):xo(b,W,J)}this.compile=function(b,W,J=null){J===null&&(J=b),h=Ge.get(J),h.init(W),M.push(h),J.traverseVisible(function(X){X.isLight&&X.layers.test(W.layers)&&(h.pushLight(X),X.castShadow&&h.pushShadow(X))}),b!==J&&b.traverseVisible(function(X){X.isLight&&X.layers.test(W.layers)&&(h.pushLight(X),X.castShadow&&h.pushShadow(X))}),h.setupLights();const ee=new Set;return b.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;const _e=X.material;if(_e)if(Array.isArray(_e))for(let Ae=0;Ae<_e.length;Ae++){const De=_e[Ae];ft(De,J,X),ee.add(De)}else ft(_e,J,X),ee.add(_e)}),M.pop(),h=null,ee},this.compileAsync=function(b,W,J=null){const ee=this.compile(b,W,J);return new Promise(X=>{function _e(){if(ee.forEach(function(Ae){q.get(Ae).currentProgram.isReady()&&ee.delete(Ae)}),ee.size===0){X(b);return}setTimeout(_e,10)}Q.get("KHR_parallel_shader_compile")!==null?_e():setTimeout(_e,10)})};let kn=null;function si(b){kn&&kn(b)}function Iu(){Yi.stop()}function Fu(){Yi.start()}const Yi=new om;Yi.setAnimationLoop(si),typeof self!="undefined"&&Yi.setContext(self),this.setAnimationLoop=function(b){kn=b,oe.setAnimationLoop(b),b===null?Yi.stop():Yi.start()},oe.addEventListener("sessionstart",Iu),oe.addEventListener("sessionend",Fu),this.render=function(b,W){if(W!==void 0&&W.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),oe.enabled===!0&&oe.isPresenting===!0&&(oe.cameraAutoUpdate===!0&&oe.updateCamera(W),W=oe.getCamera()),b.isScene===!0&&b.onBeforeRender(S,b,W,P),h=Ge.get(b,M.length),h.init(W),M.push(h),Y.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),se.setFromProjectionMatrix(Y),ce=this.localClippingEnabled,V=pe.init(this.clippingPlanes,ce),p=Me.get(b,y.length),p.init(),y.push(p),oe.enabled===!0&&oe.isPresenting===!0){const _e=S.xr.getDepthSensingMesh();_e!==null&&Qa(_e,W,-1/0,S.sortObjects)}Qa(b,W,0,S.sortObjects),p.finish(),S.sortObjects===!0&&p.sort(me,ve),N=oe.enabled===!1||oe.isPresenting===!1||oe.hasDepthSensing()===!1,N&&Be.addToRenderList(p,b),this.info.render.frame++,V===!0&&pe.beginShadows();const J=h.state.shadowsArray;Te.render(J,b,W),V===!0&&pe.endShadows(),this.info.autoReset===!0&&this.info.reset();const ee=p.opaque,X=p.transmissive;if(h.setupLights(),W.isArrayCamera){const _e=W.cameras;if(X.length>0)for(let Ae=0,De=_e.length;Ae<De;Ae++){const Ue=_e[Ae];Ou(ee,X,b,Ue)}N&&Be.render(b);for(let Ae=0,De=_e.length;Ae<De;Ae++){const Ue=_e[Ae];Nu(p,b,Ue,Ue.viewport)}}else X.length>0&&Ou(ee,X,b,W),N&&Be.render(b),Nu(p,b,W);P!==null&&R===0&&(w.updateMultisampleRenderTarget(P),w.updateRenderTargetMipmap(P)),b.isScene===!0&&b.onAfterRender(S,b,W),_t.resetDefaultState(),E=-1,v=null,M.pop(),M.length>0?(h=M[M.length-1],V===!0&&pe.setGlobalState(S.clippingPlanes,h.state.camera)):h=null,y.pop(),y.length>0?p=y[y.length-1]:p=null};function Qa(b,W,J,ee){if(b.visible===!1)return;if(b.layers.test(W.layers)){if(b.isGroup)J=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(W);else if(b.isLight)h.pushLight(b),b.castShadow&&h.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||se.intersectsSprite(b)){ee&&de.setFromMatrixPosition(b.matrixWorld).applyMatrix4(Y);const Ae=te.update(b),De=b.material;De.visible&&p.push(b,Ae,De,J,de.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||se.intersectsObject(b))){const Ae=te.update(b),De=b.material;if(ee&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),de.copy(b.boundingSphere.center)):(Ae.boundingSphere===null&&Ae.computeBoundingSphere(),de.copy(Ae.boundingSphere.center)),de.applyMatrix4(b.matrixWorld).applyMatrix4(Y)),Array.isArray(De)){const Ue=Ae.groups;for(let We=0,$e=Ue.length;We<$e;We++){const ke=Ue[We],it=De[ke.materialIndex];it&&it.visible&&p.push(b,Ae,it,J,de.z,ke)}}else De.visible&&p.push(b,Ae,De,J,de.z,null)}}const _e=b.children;for(let Ae=0,De=_e.length;Ae<De;Ae++)Qa(_e[Ae],W,J,ee)}function Nu(b,W,J,ee){const X=b.opaque,_e=b.transmissive,Ae=b.transparent;h.setupLightsView(J),V===!0&&pe.setGlobalState(S.clippingPlanes,J),ee&&ne.viewport(U.copy(ee)),X.length>0&&vo(X,W,J),_e.length>0&&vo(_e,W,J),Ae.length>0&&vo(Ae,W,J),ne.buffers.depth.setTest(!0),ne.buffers.depth.setMask(!0),ne.buffers.color.setMask(!0),ne.setPolygonOffset(!1)}function Ou(b,W,J,ee){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;h.state.transmissionRenderTarget[ee.id]===void 0&&(h.state.transmissionRenderTarget[ee.id]=new Tr(1,1,{generateMipmaps:!0,type:Q.has("EXT_color_buffer_half_float")||Q.has("EXT_color_buffer_float")?fo:Ei,minFilter:gr,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ot.workingColorSpace}));const _e=h.state.transmissionRenderTarget[ee.id],Ae=ee.viewport||U;_e.setSize(Ae.z*S.transmissionResolutionScale,Ae.w*S.transmissionResolutionScale);const De=S.getRenderTarget();S.setRenderTarget(_e),S.getClearColor(O),G=S.getClearAlpha(),G<1&&S.setClearColor(16777215,.5),S.clear(),N&&Be.render(J);const Ue=S.toneMapping;S.toneMapping=Gi;const We=ee.viewport;if(ee.viewport!==void 0&&(ee.viewport=void 0),h.setupLightsView(ee),V===!0&&pe.setGlobalState(S.clippingPlanes,ee),vo(b,J,ee),w.updateMultisampleRenderTarget(_e),w.updateRenderTargetMipmap(_e),Q.has("WEBGL_multisampled_render_to_texture")===!1){let $e=!1;for(let ke=0,it=W.length;ke<it;ke++){const at=W[ke],Lt=at.object,Tt=at.geometry,st=at.material,He=at.group;if(st.side===Gt&&Lt.layers.test(ee.layers)){const Vt=st.side;st.side=pn,st.needsUpdate=!0,Bu(Lt,J,ee,Tt,st,He),st.side=Vt,st.needsUpdate=!0,$e=!0}}$e===!0&&(w.updateMultisampleRenderTarget(_e),w.updateRenderTargetMipmap(_e))}S.setRenderTarget(De),S.setClearColor(O,G),We!==void 0&&(ee.viewport=We),S.toneMapping=Ue}function vo(b,W,J){const ee=W.isScene===!0?W.overrideMaterial:null;for(let X=0,_e=b.length;X<_e;X++){const Ae=b[X],De=Ae.object,Ue=Ae.geometry,We=ee===null?Ae.material:ee,$e=Ae.group;De.layers.test(J.layers)&&Bu(De,W,J,Ue,We,$e)}}function Bu(b,W,J,ee,X,_e){b.onBeforeRender(S,W,J,ee,X,_e),b.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),X.onBeforeRender(S,W,J,ee,b,_e),X.transparent===!0&&X.side===Gt&&X.forceSinglePass===!1?(X.side=pn,X.needsUpdate=!0,S.renderBufferDirect(J,W,ee,X,b,_e),X.side=qi,X.needsUpdate=!0,S.renderBufferDirect(J,W,ee,X,b,_e),X.side=Gt):S.renderBufferDirect(J,W,ee,X,b,_e),b.onAfterRender(S,W,J,ee,X,_e)}function xo(b,W,J){W.isScene!==!0&&(W=A);const ee=q.get(b),X=h.state.lights,_e=h.state.shadowsArray,Ae=X.state.version,De=xe.getParameters(b,X.state,_e,W,J),Ue=xe.getProgramCacheKey(De);let We=ee.programs;ee.environment=b.isMeshStandardMaterial?W.environment:null,ee.fog=W.fog,ee.envMap=(b.isMeshStandardMaterial?B:x).get(b.envMap||ee.environment),ee.envMapRotation=ee.environment!==null&&b.envMap===null?W.environmentRotation:b.envMapRotation,We===void 0&&(b.addEventListener("dispose",Ye),We=new Map,ee.programs=We);let $e=We.get(Ue);if($e!==void 0){if(ee.currentProgram===$e&&ee.lightsStateVersion===Ae)return zu(b,De),$e}else De.uniforms=xe.getUniforms(b),b.onBeforeCompile(De,S),$e=xe.acquireProgram(De,Ue),We.set(Ue,$e),ee.uniforms=De.uniforms;const ke=ee.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(ke.clippingPlanes=pe.uniform),zu(b,De),ee.needsLights=mm(b),ee.lightsStateVersion=Ae,ee.needsLights&&(ke.ambientLightColor.value=X.state.ambient,ke.lightProbe.value=X.state.probe,ke.directionalLights.value=X.state.directional,ke.directionalLightShadows.value=X.state.directionalShadow,ke.spotLights.value=X.state.spot,ke.spotLightShadows.value=X.state.spotShadow,ke.rectAreaLights.value=X.state.rectArea,ke.ltc_1.value=X.state.rectAreaLTC1,ke.ltc_2.value=X.state.rectAreaLTC2,ke.pointLights.value=X.state.point,ke.pointLightShadows.value=X.state.pointShadow,ke.hemisphereLights.value=X.state.hemi,ke.directionalShadowMap.value=X.state.directionalShadowMap,ke.directionalShadowMatrix.value=X.state.directionalShadowMatrix,ke.spotShadowMap.value=X.state.spotShadowMap,ke.spotLightMatrix.value=X.state.spotLightMatrix,ke.spotLightMap.value=X.state.spotLightMap,ke.pointShadowMap.value=X.state.pointShadowMap,ke.pointShadowMatrix.value=X.state.pointShadowMatrix),ee.currentProgram=$e,ee.uniformsList=null,$e}function ku(b){if(b.uniformsList===null){const W=b.currentProgram.getUniforms();b.uniformsList=la.seqWithValue(W.seq,b.uniforms)}return b.uniformsList}function zu(b,W){const J=q.get(b);J.outputColorSpace=W.outputColorSpace,J.batching=W.batching,J.batchingColor=W.batchingColor,J.instancing=W.instancing,J.instancingColor=W.instancingColor,J.instancingMorph=W.instancingMorph,J.skinning=W.skinning,J.morphTargets=W.morphTargets,J.morphNormals=W.morphNormals,J.morphColors=W.morphColors,J.morphTargetsCount=W.morphTargetsCount,J.numClippingPlanes=W.numClippingPlanes,J.numIntersection=W.numClipIntersection,J.vertexAlphas=W.vertexAlphas,J.vertexTangents=W.vertexTangents,J.toneMapping=W.toneMapping}function hm(b,W,J,ee,X){W.isScene!==!0&&(W=A),w.resetTextureUnits();const _e=W.fog,Ae=ee.isMeshStandardMaterial?W.environment:null,De=P===null?S.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:as,Ue=(ee.isMeshStandardMaterial?B:x).get(ee.envMap||Ae),We=ee.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,$e=!!J.attributes.tangent&&(!!ee.normalMap||ee.anisotropy>0),ke=!!J.morphAttributes.position,it=!!J.morphAttributes.normal,at=!!J.morphAttributes.color;let Lt=Gi;ee.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(Lt=S.toneMapping);const Tt=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,st=Tt!==void 0?Tt.length:0,He=q.get(ee),Vt=h.state.lights;if(V===!0&&(ce===!0||b!==v)){const Qt=b===v&&ee.id===E;pe.setState(ee,b,Qt)}let lt=!1;ee.version===He.__version?(He.needsLights&&He.lightsStateVersion!==Vt.state.version||He.outputColorSpace!==De||X.isBatchedMesh&&He.batching===!1||!X.isBatchedMesh&&He.batching===!0||X.isBatchedMesh&&He.batchingColor===!0&&X.colorTexture===null||X.isBatchedMesh&&He.batchingColor===!1&&X.colorTexture!==null||X.isInstancedMesh&&He.instancing===!1||!X.isInstancedMesh&&He.instancing===!0||X.isSkinnedMesh&&He.skinning===!1||!X.isSkinnedMesh&&He.skinning===!0||X.isInstancedMesh&&He.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&He.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&He.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&He.instancingMorph===!1&&X.morphTexture!==null||He.envMap!==Ue||ee.fog===!0&&He.fog!==_e||He.numClippingPlanes!==void 0&&(He.numClippingPlanes!==pe.numPlanes||He.numIntersection!==pe.numIntersection)||He.vertexAlphas!==We||He.vertexTangents!==$e||He.morphTargets!==ke||He.morphNormals!==it||He.morphColors!==at||He.toneMapping!==Lt||He.morphTargetsCount!==st)&&(lt=!0):(lt=!0,He.__version=ee.version);let zn=He.currentProgram;lt===!0&&(zn=xo(ee,W,X));let Rr=!1,mn=!1,ms=!1;const yt=zn.getUniforms(),Tn=He.uniforms;if(ne.useProgram(zn.program)&&(Rr=!0,mn=!0,ms=!0),ee.id!==E&&(E=ee.id,mn=!0),Rr||v!==b){ne.buffers.depth.getReversed()?(ue.copy(b.projectionMatrix),Lx(ue),Dx(ue),yt.setValue(C,"projectionMatrix",ue)):yt.setValue(C,"projectionMatrix",b.projectionMatrix),yt.setValue(C,"viewMatrix",b.matrixWorldInverse);const ln=yt.map.cameraPosition;ln!==void 0&&ln.setValue(C,ie.setFromMatrixPosition(b.matrixWorld)),le.logarithmicDepthBuffer&&yt.setValue(C,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(ee.isMeshPhongMaterial||ee.isMeshToonMaterial||ee.isMeshLambertMaterial||ee.isMeshBasicMaterial||ee.isMeshStandardMaterial||ee.isShaderMaterial)&&yt.setValue(C,"isOrthographic",b.isOrthographicCamera===!0),v!==b&&(v=b,mn=!0,ms=!0)}if(X.isSkinnedMesh){yt.setOptional(C,X,"bindMatrix"),yt.setOptional(C,X,"bindMatrixInverse");const Qt=X.skeleton;Qt&&(Qt.boneTexture===null&&Qt.computeBoneTexture(),yt.setValue(C,"boneTexture",Qt.boneTexture,w))}X.isBatchedMesh&&(yt.setOptional(C,X,"batchingTexture"),yt.setValue(C,"batchingTexture",X._matricesTexture,w),yt.setOptional(C,X,"batchingIdTexture"),yt.setValue(C,"batchingIdTexture",X._indirectTexture,w),yt.setOptional(C,X,"batchingColorTexture"),X._colorsTexture!==null&&yt.setValue(C,"batchingColorTexture",X._colorsTexture,w));const wn=J.morphAttributes;if((wn.position!==void 0||wn.normal!==void 0||wn.color!==void 0)&&Ie.update(X,J,zn),(mn||He.receiveShadow!==X.receiveShadow)&&(He.receiveShadow=X.receiveShadow,yt.setValue(C,"receiveShadow",X.receiveShadow)),ee.isMeshGouraudMaterial&&ee.envMap!==null&&(Tn.envMap.value=Ue,Tn.flipEnvMap.value=Ue.isCubeTexture&&Ue.isRenderTargetTexture===!1?-1:1),ee.isMeshStandardMaterial&&ee.envMap===null&&W.environment!==null&&(Tn.envMapIntensity.value=W.environmentIntensity),mn&&(yt.setValue(C,"toneMappingExposure",S.toneMappingExposure),He.needsLights&&pm(Tn,ms),_e&&ee.fog===!0&&ge.refreshFogUniforms(Tn,_e),ge.refreshMaterialUniforms(Tn,ee,H,K,h.state.transmissionRenderTarget[b.id]),la.upload(C,ku(He),Tn,w)),ee.isShaderMaterial&&ee.uniformsNeedUpdate===!0&&(la.upload(C,ku(He),Tn,w),ee.uniformsNeedUpdate=!1),ee.isSpriteMaterial&&yt.setValue(C,"center",X.center),yt.setValue(C,"modelViewMatrix",X.modelViewMatrix),yt.setValue(C,"normalMatrix",X.normalMatrix),yt.setValue(C,"modelMatrix",X.matrixWorld),ee.isShaderMaterial||ee.isRawShaderMaterial){const Qt=ee.uniformsGroups;for(let ln=0,el=Qt.length;ln<el;ln++){const Ki=Qt[ln];z.update(Ki,zn),z.bind(Ki,zn)}}return zn}function pm(b,W){b.ambientLightColor.needsUpdate=W,b.lightProbe.needsUpdate=W,b.directionalLights.needsUpdate=W,b.directionalLightShadows.needsUpdate=W,b.pointLights.needsUpdate=W,b.pointLightShadows.needsUpdate=W,b.spotLights.needsUpdate=W,b.spotLightShadows.needsUpdate=W,b.rectAreaLights.needsUpdate=W,b.hemisphereLights.needsUpdate=W}function mm(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return L},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(b,W,J){q.get(b.texture).__webglTexture=W,q.get(b.depthTexture).__webglTexture=J;const ee=q.get(b);ee.__hasExternalTextures=!0,ee.__autoAllocateDepthBuffer=J===void 0,ee.__autoAllocateDepthBuffer||Q.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ee.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(b,W){const J=q.get(b);J.__webglFramebuffer=W,J.__useDefaultFramebuffer=W===void 0};const gm=C.createFramebuffer();this.setRenderTarget=function(b,W=0,J=0){P=b,L=W,R=J;let ee=!0,X=null,_e=!1,Ae=!1;if(b){const Ue=q.get(b);if(Ue.__useDefaultFramebuffer!==void 0)ne.bindFramebuffer(C.FRAMEBUFFER,null),ee=!1;else if(Ue.__webglFramebuffer===void 0)w.setupRenderTarget(b);else if(Ue.__hasExternalTextures)w.rebindTextures(b,q.get(b.texture).__webglTexture,q.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){const ke=b.depthTexture;if(Ue.__boundDepthTexture!==ke){if(ke!==null&&q.has(ke)&&(b.width!==ke.image.width||b.height!==ke.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");w.setupDepthRenderbuffer(b)}}const We=b.texture;(We.isData3DTexture||We.isDataArrayTexture||We.isCompressedArrayTexture)&&(Ae=!0);const $e=q.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray($e[W])?X=$e[W][J]:X=$e[W],_e=!0):b.samples>0&&w.useMultisampledRTT(b)===!1?X=q.get(b).__webglMultisampledFramebuffer:Array.isArray($e)?X=$e[J]:X=$e,U.copy(b.viewport),T.copy(b.scissor),F=b.scissorTest}else U.copy(Se).multiplyScalar(H).floor(),T.copy(Ne).multiplyScalar(H).floor(),F=Ve;if(J!==0&&(X=gm),ne.bindFramebuffer(C.FRAMEBUFFER,X)&&ee&&ne.drawBuffers(b,X),ne.viewport(U),ne.scissor(T),ne.setScissorTest(F),_e){const Ue=q.get(b.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+W,Ue.__webglTexture,J)}else if(Ae){const Ue=q.get(b.texture),We=W;C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,Ue.__webglTexture,J,We)}else if(b!==null&&J!==0){const Ue=q.get(b.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,Ue.__webglTexture,J)}E=-1},this.readRenderTargetPixels=function(b,W,J,ee,X,_e,Ae){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let De=q.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Ae!==void 0&&(De=De[Ae]),De){ne.bindFramebuffer(C.FRAMEBUFFER,De);try{const Ue=b.texture,We=Ue.format,$e=Ue.type;if(!le.textureFormatReadable(We)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!le.textureTypeReadable($e)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=b.width-ee&&J>=0&&J<=b.height-X&&C.readPixels(W,J,ee,X,Xe.convert(We),Xe.convert($e),_e)}finally{const Ue=P!==null?q.get(P).__webglFramebuffer:null;ne.bindFramebuffer(C.FRAMEBUFFER,Ue)}}},this.readRenderTargetPixelsAsync=async function(b,W,J,ee,X,_e,Ae){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let De=q.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Ae!==void 0&&(De=De[Ae]),De){const Ue=b.texture,We=Ue.format,$e=Ue.type;if(!le.textureFormatReadable(We))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!le.textureTypeReadable($e))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(W>=0&&W<=b.width-ee&&J>=0&&J<=b.height-X){ne.bindFramebuffer(C.FRAMEBUFFER,De);const ke=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,ke),C.bufferData(C.PIXEL_PACK_BUFFER,_e.byteLength,C.STREAM_READ),C.readPixels(W,J,ee,X,Xe.convert(We),Xe.convert($e),0);const it=P!==null?q.get(P).__webglFramebuffer:null;ne.bindFramebuffer(C.FRAMEBUFFER,it);const at=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await Px(C,at,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,ke),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,_e),C.deleteBuffer(ke),C.deleteSync(at),_e}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(b,W=null,J=0){b.isTexture!==!0&&(Yr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),W=arguments[0]||null,b=arguments[1]);const ee=Math.pow(2,-J),X=Math.floor(b.image.width*ee),_e=Math.floor(b.image.height*ee),Ae=W!==null?W.x:0,De=W!==null?W.y:0;w.setTexture2D(b,0),C.copyTexSubImage2D(C.TEXTURE_2D,J,0,0,Ae,De,X,_e),ne.unbindTexture()};const _m=C.createFramebuffer(),vm=C.createFramebuffer();this.copyTextureToTexture=function(b,W,J=null,ee=null,X=0,_e=null){b.isTexture!==!0&&(Yr("WebGLRenderer: copyTextureToTexture function signature has changed."),ee=arguments[0]||null,b=arguments[1],W=arguments[2],_e=arguments[3]||0,J=null),_e===null&&(X!==0?(Yr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),_e=X,X=0):_e=0);let Ae,De,Ue,We,$e,ke,it,at,Lt;const Tt=b.isCompressedTexture?b.mipmaps[_e]:b.image;if(J!==null)Ae=J.max.x-J.min.x,De=J.max.y-J.min.y,Ue=J.isBox3?J.max.z-J.min.z:1,We=J.min.x,$e=J.min.y,ke=J.isBox3?J.min.z:0;else{const wn=Math.pow(2,-X);Ae=Math.floor(Tt.width*wn),De=Math.floor(Tt.height*wn),b.isDataArrayTexture?Ue=Tt.depth:b.isData3DTexture?Ue=Math.floor(Tt.depth*wn):Ue=1,We=0,$e=0,ke=0}ee!==null?(it=ee.x,at=ee.y,Lt=ee.z):(it=0,at=0,Lt=0);const st=Xe.convert(W.format),He=Xe.convert(W.type);let Vt;W.isData3DTexture?(w.setTexture3D(W,0),Vt=C.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(w.setTexture2DArray(W,0),Vt=C.TEXTURE_2D_ARRAY):(w.setTexture2D(W,0),Vt=C.TEXTURE_2D),C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,W.flipY),C.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),C.pixelStorei(C.UNPACK_ALIGNMENT,W.unpackAlignment);const lt=C.getParameter(C.UNPACK_ROW_LENGTH),zn=C.getParameter(C.UNPACK_IMAGE_HEIGHT),Rr=C.getParameter(C.UNPACK_SKIP_PIXELS),mn=C.getParameter(C.UNPACK_SKIP_ROWS),ms=C.getParameter(C.UNPACK_SKIP_IMAGES);C.pixelStorei(C.UNPACK_ROW_LENGTH,Tt.width),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,Tt.height),C.pixelStorei(C.UNPACK_SKIP_PIXELS,We),C.pixelStorei(C.UNPACK_SKIP_ROWS,$e),C.pixelStorei(C.UNPACK_SKIP_IMAGES,ke);const yt=b.isDataArrayTexture||b.isData3DTexture,Tn=W.isDataArrayTexture||W.isData3DTexture;if(b.isDepthTexture){const wn=q.get(b),Qt=q.get(W),ln=q.get(wn.__renderTarget),el=q.get(Qt.__renderTarget);ne.bindFramebuffer(C.READ_FRAMEBUFFER,ln.__webglFramebuffer),ne.bindFramebuffer(C.DRAW_FRAMEBUFFER,el.__webglFramebuffer);for(let Ki=0;Ki<Ue;Ki++)yt&&(C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,q.get(b).__webglTexture,X,ke+Ki),C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,q.get(W).__webglTexture,_e,Lt+Ki)),C.blitFramebuffer(We,$e,Ae,De,it,at,Ae,De,C.DEPTH_BUFFER_BIT,C.NEAREST);ne.bindFramebuffer(C.READ_FRAMEBUFFER,null),ne.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else if(X!==0||b.isRenderTargetTexture||q.has(b)){const wn=q.get(b),Qt=q.get(W);ne.bindFramebuffer(C.READ_FRAMEBUFFER,_m),ne.bindFramebuffer(C.DRAW_FRAMEBUFFER,vm);for(let ln=0;ln<Ue;ln++)yt?C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,wn.__webglTexture,X,ke+ln):C.framebufferTexture2D(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,wn.__webglTexture,X),Tn?C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Qt.__webglTexture,_e,Lt+ln):C.framebufferTexture2D(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,Qt.__webglTexture,_e),X!==0?C.blitFramebuffer(We,$e,Ae,De,it,at,Ae,De,C.COLOR_BUFFER_BIT,C.NEAREST):Tn?C.copyTexSubImage3D(Vt,_e,it,at,Lt+ln,We,$e,Ae,De):C.copyTexSubImage2D(Vt,_e,it,at,We,$e,Ae,De);ne.bindFramebuffer(C.READ_FRAMEBUFFER,null),ne.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else Tn?b.isDataTexture||b.isData3DTexture?C.texSubImage3D(Vt,_e,it,at,Lt,Ae,De,Ue,st,He,Tt.data):W.isCompressedArrayTexture?C.compressedTexSubImage3D(Vt,_e,it,at,Lt,Ae,De,Ue,st,Tt.data):C.texSubImage3D(Vt,_e,it,at,Lt,Ae,De,Ue,st,He,Tt):b.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,_e,it,at,Ae,De,st,He,Tt.data):b.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,_e,it,at,Tt.width,Tt.height,st,Tt.data):C.texSubImage2D(C.TEXTURE_2D,_e,it,at,Ae,De,st,He,Tt);C.pixelStorei(C.UNPACK_ROW_LENGTH,lt),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,zn),C.pixelStorei(C.UNPACK_SKIP_PIXELS,Rr),C.pixelStorei(C.UNPACK_SKIP_ROWS,mn),C.pixelStorei(C.UNPACK_SKIP_IMAGES,ms),_e===0&&W.generateMipmaps&&C.generateMipmap(Vt),ne.unbindTexture()},this.copyTextureToTexture3D=function(b,W,J=null,ee=null,X=0){return b.isTexture!==!0&&(Yr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),J=arguments[0]||null,ee=arguments[1]||null,b=arguments[2],W=arguments[3],X=arguments[4]||0),Yr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(b,W,J,ee,X)},this.initRenderTarget=function(b){q.get(b).__webglFramebuffer===void 0&&w.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?w.setTextureCube(b,0):b.isData3DTexture?w.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?w.setTexture2DArray(b,0):w.setTexture2D(b,0),ne.unbindTexture()},this.resetState=function(){L=0,R=0,P=null,ne.reset(),_t.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return yi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=ot._getDrawingBufferColorSpace(e),t.unpackColorSpace=ot._getUnpackColorSpace()}}const eT=`precision mediump float;\r
\r
varying vec2 vUv;\r
\r
void main() {\r
  vUv = uv;\r
  gl_Position = vec4(position.xy, 0.0, 1.0);\r
}\r
`,tT=`precision mediump float;\r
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
`;function nT(n){const e=new Qb({antialias:!0,alpha:!0,powerPreference:"high-performance"});e.setPixelRatio(Math.min(window.devicePixelRatio||1,1.75)),e.setClearColor(0,0),e.autoClear=!1,e.domElement.style.width="100%",e.domElement.style.height="100%",e.domElement.style.display="block",n.appendChild(e.domElement);const t=new ld,i=new Pn(42,1,.1,100);i.position.set(0,0,9.4),i.lookAt(0,0,0);const r=new ld;new sm(-1,1,1,-1,0,1);const s=new Bn({vertexShader:eT,fragmentShader:tT,uniforms:{uTime:{value:0},uColorA:{value:new et("#040718")},uColorB:{value:new et("#1c2d68")}},depthTest:!1,depthWrite:!1}),o=new wr(2,2),a=new It(o,s);r.add(a);const l=new gy,c=[];let u=0;function f(){const m=n.clientWidth||window.innerWidth,g=n.clientHeight||window.innerHeight;e.setSize(m,g,!1),i.aspect=m/Math.max(1,g),i.updateProjectionMatrix()}window.addEventListener("resize",f),f();function d(){u=requestAnimationFrame(d);const m=l.getDelta(),g=l.elapsedTime;s.uniforms.uTime.value=g;for(const _ of c)_(m,g);e.clear(),e.render(t,i)}return d(),{renderer:e,scene:t,camera:i,backgroundMaterial:s,onFrame(m){c.push(m)},dispose(){cancelAnimationFrame(u),window.removeEventListener("resize",f),o.dispose(),s.dispose(),e.dispose(),e.domElement.parentElement===n&&n.removeChild(e.domElement)}}}const iT=`precision mediump float;\r
\r
attribute float aT;\r
attribute float aSeed;\r
attribute vec3 aColor;\r
\r
varying float vT;\r
varying float vSeed;\r
varying vec3 vColor;\r
\r
void main() {\r
  vT = aT;\r
  vSeed = aSeed;\r
  vColor = aColor;\r
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);\r
}\r
`,rT=`precision mediump float;\r
\r
varying float vT;\r
varying float vSeed;\r
varying vec3 vColor;\r
\r
uniform float uTime;\r
uniform float uSpeed;\r
\r
void main() {\r
  float phase = fract(vT * 2.0 - uTime * uSpeed + vSeed);\r
  float dash = step(0.38, phase);\r
  float pulse = 0.5 + 0.5 * sin(phase * 6.2831853);\r
  // v4.5：逐段阵营色（同阵营连通块内一致），我方暖金 / 对手冷蓝。\r
  vec3 col = vColor * (0.65 + 0.75 * pulse);\r
  gl_FragColor = vec4(col, (0.18 + 0.82 * dash) * (0.55 + 0.45 * pulse));\r
}\r
`;function sT(){return new Bn({vertexShader:iT,fragmentShader:rT,uniforms:{uTime:{value:0},uSpeed:{value:Ct.shaders.flowSpeed}},transparent:!0,depthWrite:!1,blending:to})}function oT(n,e){n.uniforms.uTime.value=e}const aT=`precision mediump float;\r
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
`,lT=`precision mediump float;\r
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
uniform vec3 uHue;\r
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
\r
  // v4.5：阵营色作整片主色；色相（影响计分）仅保留在中心约 1/3 半径的内芯，亮度压低避免抢阵营辨识。\r
  float dCenter = length(vUv - 0.5);\r
  float coreMask = 1.0 - smoothstep(0.11, 0.21, dCenter);\r
  vec3 factionBase = uTint * (0.62 + 0.3 * grain);\r
  vec3 hueCore = uHue * (0.42 + 0.22 * grain);\r
  vec3 base = mix(factionBase, hueCore, coreMask * 0.85);\r
\r
  vec3 col = base\r
    + rainbow * (0.09 + 0.30 * uHover + 0.22 * uSelected) * scan\r
    + uTint * fres * (0.8 + 0.7 * uHover + 0.5 * uSelected);\r
  col += uTint * max(vCurl, 0.0) * 2.0;\r
\r
  // 选中/悬停时加一圈明显同色描边（棋盘边缘），只影响表现层。\r
  float edge = smoothstep(0.40, 0.5, max(abs(vUv.x - 0.5), abs(vUv.y - 0.5)));\r
  col += uTint * edge * (0.18 + 0.85 * uHover + 1.2 * uSelected);\r
\r
  gl_FragColor = vec4(col, 0.90 + fres * 0.10);\r
}\r
`;function cT(){const e=new Uint8Array(16384);for(let i=0;i<64;i+=1)for(let r=0;r<64;r+=1){const s=Math.sin(r*12.9898+i*78.233)*43758.5453,o=Math.floor((.5+.5*Math.sin(s))*255),a=(i*64+r)*4;e[a]=o,e[a+1]=o,e[a+2]=o,e[a+3]=255}const t=new tm(e,64,64,Mn);return t.wrapS=no,t.wrapT=no,t.minFilter=un,t.magFilter=un,t.needsUpdate=!0,t}function uT(n,e,t){return new Bn({vertexShader:aT,fragmentShader:lT,uniforms:{uTime:{value:0},uHover:{value:0},uSelected:{value:0},uTint:{value:n.clone()},uHue:{value:e.clone()},uNoise:{value:t}},transparent:!0,side:Gt,depthWrite:!1})}function fT(n,e,t){n.uniforms.uHover.value=e?1:0,n.uniforms.uSelected.value=t?1:0}function dT(n,e){n.uniforms.uTime.value=e}const hT=""+new URL("board-atlas-DPEnQ_sT.png",import.meta.url).href,pT=""+new URL("board-frame-CPvud_F1.png",import.meta.url).href,mT=19/677;function $d(n){const e=new py().load(n);return e.colorSpace=xn,e.anisotropy=4,e}function gT(){return{atlas:$d(hT),frame:$d(pT)}}function _T(n,e,t){const i=r=>Math.max(0,Math.min(3,Math.round(r/Math.max(1,t-1)*3)));return{col:i(e),row:i(n)}}function vT(n,e){const t=n.getAttribute("uv"),i=e.col/4,r=(3-e.row)/4;for(let s=0;s<t.count;s+=1)t.setXY(s,i+t.getX(s)/4,r+t.getY(s)/4);t.needsUpdate=!0}const xT={dawn:"#ffd98a",tide:"#7fe8e0",shade:"#b79cff"},Xd={player:"#E8B84B",ai:"#5B8DFF"},Qo={player:"#FFD98A",ai:"#9DBBFF"},As=.98;function Uu(n,e){const t=new Uint8Array(n*n*4);for(let r=0;r<n;r+=1)for(let s=0;s<n;s+=1){const o=(s+.5)/n*2-1,a=(r+.5)/n*2-1,l=Math.sqrt(o*o+a*a),c=Math.max(0,Math.min(1,e(o,a,l))),u=(r*n+s)*4;t[u]=255,t[u+1]=255,t[u+2]=255,t[u+3]=Math.round(c*255)}const i=new tm(t,n,n,Mn);return i.minFilter=un,i.magFilter=un,i.needsUpdate=!0,i}function yT(){return Uu(128,(n,e,t)=>{if(t>.92)return 0;const i=Math.atan2(e,n),s=.22+.68*Math.pow(Math.abs(Math.cos(2*i)),10);return t<=s?1:0})}function MT(){return Uu(128,(n,e,t)=>Math.abs(t-.62)<=.11||t<=.14?1:0)}function ST(){return Uu(128,(n,e,t)=>{const i=Math.max(0,1-t/1);return .85*Math.pow(i,1.6)})}class ET{constructor(e,t){Ke(this,"scene");Ke(this,"camera");Ke(this,"root",new Kr);Ke(this,"cellMeshes",[]);Ke(this,"cellGeometries",[]);Ke(this,"pickMeshes",[]);Ke(this,"pickMaterial",new jn({visible:!1,side:Gt}));Ke(this,"starVisuals",new Map);Ke(this,"noise",cT());Ke(this,"cardGeometry",new wr(1,1));Ke(this,"pipGeometry",new Pu(1,8,6));Ke(this,"borderGeometry",new ly(new wr(1,1)));Ke(this,"starMarkTextures",{player:yT(),ai:MT()});Ke(this,"glowTexture",ST());Ke(this,"markMaterials");Ke(this,"glowMaterials");Ke(this,"backingMaterials");Ke(this,"pipMaterials");Ke(this,"shadowMaterial",new jn({color:"#000000",transparent:!0,opacity:.42,depthWrite:!1,side:Gt}));Ke(this,"boardTextures",gT());Ke(this,"frameMaterial",new jn({map:this.boardTextures.frame,transparent:!0,opacity:.96,side:Gt,depthWrite:!1}));Ke(this,"borderMaterial",new im({color:"#8a7448",transparent:!0,opacity:.5}));Ke(this,"flowMaterial",sT());Ke(this,"frameMesh",null);Ke(this,"lineMesh",null);Ke(this,"size",0);Ke(this,"cell",1.2);Ke(this,"signature","");Ke(this,"hoverUid",null);Ke(this,"selectedUid",null);Ke(this,"hoverState",null);this.scene=e,this.camera=t;const i=a=>new jn({map:this.starMarkTextures[a],color:Qo[a],transparent:!0,opacity:.96,depthWrite:!1,side:Gt}),r=a=>new jn({map:this.glowTexture,color:Qo[a],transparent:!0,opacity:.55,depthWrite:!1,blending:to,side:Gt}),s=a=>new jn({color:Xd[a],transparent:!0,opacity:.55,side:Gt,depthWrite:!1}),o=a=>new jn({color:Qo[a]});this.markMaterials={player:i("player"),ai:i("ai")},this.glowMaterials={player:r("player"),ai:r("ai")},this.backingMaterials={player:s("player"),ai:s("ai")},this.pipMaterials={player:o("player"),ai:o("ai")},e.add(this.root)}worldOf(e,t){const i=(this.size-1)/2;return new Z((t-i)*this.cell,(i-e)*this.cell,0)}clearGroup(){this.cellMeshes.forEach(e=>{e.material.dispose()}),this.root.clear(),this.cellMeshes.length=0,this.cellGeometries.forEach(e=>e.dispose()),this.cellGeometries.length=0,this.pickMeshes.length=0,this.frameMesh=null,this.starVisuals.forEach(e=>e.material.dispose()),this.starVisuals.clear(),this.lineMesh!==null&&(this.lineMesh.geometry.dispose(),this.lineMesh=null)}rebuild(e){this.clearGroup(),this.size=e,this.cell=e<=4?1.35:1.12,this.signature="";for(let r=0;r<e;r+=1)for(let s=0;s<e;s+=1){const o=this.worldOf(r,s),a=this.cardGeometry.clone();vT(a,_T(r,s,e)),this.cellGeometries.push(a);const l=new It(a,this.makeCellMaterial());l.scale.set(this.cell*As,this.cell*As,1),l.position.copy(o),l.userData.row=r,l.userData.col=s,this.root.add(l),this.cellMeshes.push(l);const c=new It(this.cardGeometry,this.pickMaterial);c.scale.set(this.cell*.98,this.cell*.98,1),c.position.copy(o),c.userData.row=r,c.userData.col=s,this.root.add(c),this.pickMeshes.push(c);const u=new hd(this.borderGeometry,this.borderMaterial);u.scale.set(this.cell*As,this.cell*As,1),u.position.copy(o),u.position.z+=.01,this.root.add(u)}const i=(this.cell*(e-1)+this.cell*As)/(1-mT*2);this.frameMesh=new It(this.cardGeometry,this.frameMaterial),this.frameMesh.scale.set(i,i,1),this.frameMesh.position.z=-.05,this.root.add(this.frameMesh)}makeCellMaterial(){return new jn({map:this.boardTextures.atlas,color:"#ffffff",transparent:!0,opacity:.94,side:Gt,depthWrite:!1})}stateSignature(e){const t=[`s${e.size}`,`t${e.turn}`,`p${e.phase}`];for(let i=0;i<e.size;i+=1)for(let r=0;r<e.size;r+=1){const s=On(e,i,r);if(s===null)continue;const o=s.star;if(o===null)t.push(`${i}.${r}.e.${s.sealedUntilPlayerTurn}`);else{const a=vi.map(l=>o.ports[l]?"1":"0").join("");t.push(`${i}.${r}.${o.uid}.${o.faction}.${o.hue}.${o.lum}.${a}`)}}return t.join("|")}createStarVisual(e){const t=new Kr;t.position.copy(this.worldOf(e.row,e.col));const i=e.faction,r=new It(this.cardGeometry,this.shadowMaterial);r.scale.set(this.cell*.7,this.cell*.7,1),r.position.set(this.cell*.05,-this.cell*.07,-.06),t.add(r);const s=new It(this.cardGeometry,this.glowMaterials[i]);s.scale.set(this.cell*1.16,this.cell*1.16,1),s.position.z=-.04,t.add(s);const o=new It(this.cardGeometry,this.backingMaterials[i]);o.scale.set(this.cell*.82,this.cell*.82,1),o.position.z=-.02,t.add(o);const a=uT(new et(Xd[i]),new et(xT[e.hue]),this.noise),l=new It(this.cardGeometry,a);l.scale.set(this.cell*.74,this.cell*.74,1),t.add(l);const c=new It(this.cardGeometry,this.markMaterials[i]);c.scale.set(this.cell*.42,this.cell*.42,1),c.position.z=.02,t.add(c);const u=this.pipMaterials[i];for(const f of vi){if(!e.ports[f])continue;const d=us[f],m=new It(this.pipGeometry,u);m.scale.setScalar(this.cell*.045),m.position.set(d.col*this.cell*.36,-d.row*this.cell*.36,.05),t.add(m)}for(let f=0;f<e.lum;f+=1){const d=new It(this.pipGeometry,u);d.scale.setScalar(this.cell*.035),d.position.set((f-(e.lum-1)/2)*this.cell*.13,-this.cell*.3,.06),t.add(d)}return this.root.add(t),{group:t,material:a}}rebuildLines(e){this.lineMesh!==null&&(this.lineMesh.geometry.dispose(),this.root.remove(this.lineMesh),this.lineMesh=null);const t=[],i=[],r=[],s=[];for(let a=0;a<e.size;a+=1)for(let l=0;l<e.size;l+=1){const c=gt(e,a,l);if(c!==null)for(const u of vi){const f=ar(e,a,l,u);if(f===null||f.uid<=c.uid)continue;const d=this.worldOf(a,l),m=this.worldOf(f.row,f.col);t.push(d.x,d.y,.12,m.x,m.y,.12),i.push(0,1);const g=(a*7+l*13)%11/11;r.push(g,g);const _=new et(Qo[c.faction]);s.push(_.r,_.g,_.b,_.r,_.g,_.b)}}if(t.length===0)return;const o=new bn;o.setAttribute("position",new $t(t,3)),o.setAttribute("aT",new $t(i,1)),o.setAttribute("aSeed",new $t(r,1)),o.setAttribute("aColor",new $t(s,3)),this.lineMesh=new hd(o,this.flowMaterial),this.root.add(this.lineMesh)}sync(e){e.size!==this.size&&this.rebuild(e.size);const t=this.stateSignature(e);if(t!==this.signature){this.signature=t,this.starVisuals.forEach(i=>{this.root.remove(i.group),i.material.dispose()}),this.starVisuals.clear();for(let i=0;i<e.size;i+=1)for(let r=0;r<e.size;r+=1){const s=On(e,i,r);if(s===null)continue;const o=this.cellMeshes[i*e.size+r];o!==void 0&&o.material.color.set(e.turn<s.sealedUntilPlayerTurn?"#7d5a92":"#ffffff"),s.star!==null&&this.starVisuals.set(s.star.uid,this.createStarVisual(s.star))}this.rebuildLines(e),this.applyHighlights()}}setHover(e,t){var i,r;if(this.hoverState===null){this.hoverUid=null,this.applyHighlights();return}this.hoverUid=(r=(i=gt(this.hoverState,e,t))==null?void 0:i.uid)!=null?r:null,this.applyHighlights()}setSnapshot(e){this.hoverState=e}setSelected(e){this.selectedUid=e,this.applyHighlights()}getStarObject(e){var t,i;return(i=(t=this.starVisuals.get(e))==null?void 0:t.group)!=null?i:null}applyHighlights(){this.starVisuals.forEach((e,t)=>{fT(e.material,t===this.hoverUid,t===this.selectedUid)})}pick(e,t,i){var d;const r=(e-i.left)/i.width*2-1,s=-((t-i.top)/i.height)*2+1,o=new _y;o.setFromCamera(new pt(r,s),this.camera);const a=this.pickMeshes.length>0?this.pickMeshes:this.cellMeshes,l=o.intersectObjects(a,!1);if(l.length===0)return null;const c=(d=l[0])==null?void 0:d.object;if(c===void 0)return null;const u=c.userData.row,f=c.userData.col;return typeof u!="number"||typeof f!="number"?null:{row:u,col:f}}update(e){this.starVisuals.forEach(t=>dT(t.material,e)),oT(this.flowMaterial,e)}dispose(){this.clearGroup(),this.cardGeometry.dispose(),this.pipGeometry.dispose(),this.borderGeometry.dispose(),this.pickMaterial.dispose(),this.borderMaterial.dispose(),this.boardTextures.atlas.dispose(),this.boardTextures.frame.dispose(),this.frameMaterial.dispose(),this.flowMaterial.dispose(),this.noise.dispose(),Object.values(this.markMaterials).forEach(e=>e.dispose()),Object.values(this.glowMaterials).forEach(e=>e.dispose()),Object.values(this.backingMaterials).forEach(e=>e.dispose()),Object.values(this.pipMaterials).forEach(e=>e.dispose()),this.shadowMaterial.dispose(),this.starMarkTextures.player.dispose(),this.starMarkTextures.ai.dispose(),this.glowTexture.dispose(),this.scene.remove(this.root)}}const bT=`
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
`,TT=`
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
`;class wT{constructor(e,t=Ct.particles.maxAlive){Ke(this,"points");Ke(this,"material");Ke(this,"geometry");Ke(this,"positions");Ke(this,"velocities");Ke(this,"births");Ke(this,"seeds");Ke(this,"cursor",0);this.positions=new Float32Array(t*3),this.velocities=new Float32Array(t*3),this.births=new Float32Array(t),this.seeds=new Float32Array(t);for(let i=0;i<t;i+=1)this.births[i]=-1e3;this.geometry=new bn,this.geometry.setAttribute("position",new fn(this.positions,3)),this.geometry.setAttribute("aVelocity",new fn(this.velocities,3)),this.geometry.setAttribute("aBirth",new fn(this.births,1)),this.geometry.setAttribute("aSeed",new fn(this.seeds,1)),this.material=new Bn({vertexShader:bT,fragmentShader:TT,uniforms:{uTime:{value:0},uLife:{value:Ct.particles.lifetimeMs/1e3},uColor:{value:new et("#9fe6ff")}},transparent:!0,depthWrite:!1,blending:to}),this.points=new ay(this.geometry,this.material),this.points.frustumCulled=!1,e.add(this.points)}burst(e,t,i,r,s){const o=Math.min(Ct.particles.burstPerPlace,this.births.length);for(let a=0;a<o;a+=1){const l=this.cursor%this.births.length;this.cursor+=1;const c=a/o*Math.PI*2+s*.7,u=.45+.75*(.5+.5*Math.sin(a*7.31+s)),f=l*3;this.positions[f]=e,this.positions[f+1]=t,this.positions[f+2]=i+.05,this.velocities[f]=Math.cos(c)*u,this.velocities[f+1]=Math.sin(c)*u,this.velocities[f+2]=.2*Math.sin(a*3.7),this.births[l]=s,this.seeds[l]=.5+.5*Math.sin(a*13.17)}this.material.uniforms.uColor.value=r.clone(),this.geometry.attributes.position.needsUpdate=!0,this.geometry.attributes.aVelocity.needsUpdate=!0,this.geometry.attributes.aBirth.needsUpdate=!0,this.geometry.attributes.aSeed.needsUpdate=!0}update(e){this.material.uniforms.uTime.value=e}dispose(){this.geometry.dispose(),this.material.dispose(),this.points.parent!==null&&this.points.parent.remove(this.points)}}function AT(n){return 1-Math.pow(1-n,3)}class CT{constructor(){Ke(this,"items",[])}move(e,t,i,r=null){this.push(e,t,e.scale.clone(),i,r)}pop(e,t,i,r=null){const s=new Z(t,t,t);this.push(e,e.position.clone(),s,i,r)}appear(e,t){e.scale.setScalar(.25),this.push(e,e.position.clone(),new Z(1,1,1),t,null)}push(e,t,i,r,s){this.items.push({object:e,fromPosition:e.position.clone(),toPosition:t.clone(),fromScale:e.scale.clone(),toScale:i.clone(),startedAt:performance.now(),durationMs:r,onDone:s})}update(e){for(let t=this.items.length-1;t>=0;t-=1){const i=this.items[t],r=(e-i.startedAt)/Math.max(1,i.durationMs),s=AT(Math.min(1,Math.max(0,r)));i.object.position.lerpVectors(i.fromPosition,i.toPosition,s),i.object.scale.lerpVectors(i.fromScale,i.toScale,s),r>=1&&(this.items.splice(t,1),i.onDone!==null&&i.onDone())}}clear(){this.items.length=0}}const RT=wt({__name:"StarBoard",setup(n){const e=Nt(),t=Oe(null),i=Oe(null);let r=null,s=null,o=null,a=null,l=null,c=0;const u=new CT;let f=new Set;const d={dawn:"#ffd98a",tide:"#7fe8e0",shade:"#b79cff"};function m(){var S,D,L;const y=e.game;if(y===null)return 0;let M=0;for(let R=0;R<y.size;R+=1)for(let P=0;P<y.size;P+=1)((L=(D=(S=y.board[R])==null?void 0:S[P])==null?void 0:D.star)==null?void 0:L.faction)==="player"&&(M+=1);return M}function g(){r==null||r.resize()}function _(y){r==null||r.setReduceMotion(y.matches)}on(()=>{t.value!==null&&(i.value!==null&&(r=Cr(i.value),r.setReduceMotion(window.matchMedia("(prefers-reduced-motion: reduce)").matches),s=window.matchMedia("(prefers-reduced-motion: reduce)"),s.addEventListener("change",_),window.addEventListener("resize",g)),o=nT(t.value),o.renderer.setPixelRatio(e.settings.quality==="low"?1:Math.min(window.devicePixelRatio||1,1.75)),a=new ET(o.scene,o.camera),l=new wT(o.scene),o.onFrame((y,M)=>{var L,R;const S=e.game;if(S===null||a===null)return;a.setSnapshot(S),a.sync(S),a.update(M),l==null||l.update(M),u.update(performance.now());const D=new Set;for(let P=0;P<S.size;P+=1)for(let E=0;E<S.size;E+=1){const v=(R=(L=S.board[P])==null?void 0:L[E])==null?void 0:R.star;if(v!=null&&(D.add(v.uid),!f.has(v.uid))){if(e.settings.quality==="high"){const T=a.worldOf(v.row,v.col);l==null||l.burst(T.x,T.y,T.z,new et(d[v.hue]),M)}const U=a.getStarObject(v.uid);U!==null&&u.appear(U,320)}}f=D}))});function p(y){if(a===null||o===null||e.game===null)return;a.setSnapshot(e.game);const M=o.renderer.domElement.getBoundingClientRect(),S=a.pick(y.clientX,y.clientY,M);S!==null&&a.setHover(S.row,S.col),o.renderer.domElement.style.cursor=S===null?"default":"pointer"}function h(y){if(a===null||o===null||e.game===null)return;const M=performance.now();if(M-c<180)return;c=M;const S=o.renderer.domElement.getBoundingClientRect(),D=a.pick(y.clientX,y.clientY,S);if(D===null)return;const L=m();if(e.clickCell(D),m()>L&&i.value!==null){const R=i.value.getBoundingClientRect();r==null||r.burst(y.clientX-R.left,y.clientY-R.top)}}return Ot(()=>e.selectedUid,y=>a==null?void 0:a.setSelected(y)),Ot(()=>e.settings.quality,y=>{o==null||o.renderer.setPixelRatio(y==="low"?1:Math.min(window.devicePixelRatio||1,1.75))}),Ot(()=>{var y;return(y=e.game)==null?void 0:y.levelId},()=>{f=new Set}),an(()=>{r==null||r.destroy(),window.removeEventListener("resize",g),s==null||s.removeEventListener("change",_),l==null||l.dispose(),a==null||a.dispose(),o==null||o.dispose(),u.clear()}),(y,M)=>(ye(),Ce(dt,null,[I("div",{ref_key:"host",ref:t,class:"star-board",onPointermove:p,onClick:h},null,544),I("canvas",{ref_key:"fxCanvas",ref:i,class:"fx-canvas","aria-hidden":"true"},null,512)],64))}}),PT=Pt(RT,[["__scopeId","data-v-31414c75"]]),LT={class:"resource-bar panel"},DT={class:"seg seg-left"},UT={class:"stage-name"},IT={class:"turn"},FT={class:"seg seg-mid"},NT=["title"],OT={class:"seg seg-right"},BT={class:"stat dust-stat"},kT={class:"stat action-stat"},zT={class:"value"},HT=wt({__name:"ResourceBar",setup(n){const e=Nt(),t=Fe(()=>{var _,p;return(p=(_=e.game)==null?void 0:_.player.dust)!=null?p:0}),i=Fe(()=>{var _,p;return(p=(_=e.game)==null?void 0:_.turn)!=null?p:0}),r=Fe(()=>{var _,p;return(p=(_=e.game)==null?void 0:_.turnLimit)!=null?p:0}),s=Fe(()=>{const _=e.game;return _===null?{main:!0,spell:!0,swap:!0}:{main:_.mainUsed,spell:_.spellUsed,swap:_.swapUsed}}),o=Fe(()=>[s.value.main,s.value.spell,s.value.swap].filter(_=>!_).length),a=Fe(()=>{var _,p;return(p=(_=e.game)==null?void 0:_.phase)!=null?p:"player"}),l=Fe(()=>a.value==="over"?"结算阶段":"行动阶段"),c=Fe(()=>a.value==="player"?"mine":a.value==="ai"?"foe":"idle"),u=Fe(()=>a.value==="over"?"对局结束":a.value==="player"?"我方观星":"对手观星"),f=Fe(()=>e.thinking?"对手正在观星…":e.message),d=Oe(!1);let m=null,g=!0;return Ot(t,()=>{d.value=!1,window.requestAnimationFrame(()=>{g&&(d.value=!0,m!==null&&clearTimeout(m),m=setTimeout(()=>{d.value=!1},200))})}),an(()=>{g=!1,m!==null&&clearTimeout(m)}),(_,p)=>(ye(),Ce("div",LT,[I("div",DT,[I("span",UT,Re(l.value),1),I("span",IT,"回合 "+Re(i.value)+" / "+Re(r.value),1)]),I("div",FT,[I("span",{class:Je(["actor",c.value])},[p[0]||(p[0]=I("i",{class:"actor-dot","aria-hidden":"true"},null,-1)),Rn(" "+Re(u.value),1)],2),I("span",{class:"hint",title:f.value},Re(f.value),9,NT)]),I("div",OT,[I("div",BT,[p[1]||(p[1]=I("span",{class:"label"},"星尘",-1)),I("strong",{class:Je(["value gold",{pulse:d.value}])},[Rn(Re(t.value),1),I("em",null,"/"+Re(xt(Ct).dust.max),1)],2)]),I("div",kT,[p[3]||(p[3]=I("span",{class:"label"},"可用行动",-1)),I("strong",zT,[Rn(Re(o.value),1),p[2]||(p[2]=I("em",null,"/3",-1))])])])]))}}),VT=Pt(HT,[["__scopeId","data-v-4dae3504"]]),GT={class:"detail-inner"},WT={class:"detail-head"},$T={class:"detail-sigil","aria-hidden":"true"},XT={class:"detail-title"},qT={class:"detail-name"},YT={class:"detail-type"},KT={class:"detail-cost"},jT={key:0,class:"detail-ports","aria-label":"接口方向"},ZT={class:"port-grid"},JT={class:"ports-summary"},QT={key:1,class:"detail-spell-tag"},e1={class:"detail-desc"},t1={class:"detail-effect"},qd=268,n1=wt({__name:"CardDetail",props:{def:{},anchor:{},hueVar:{},hue:{}},setup(n){const e=n,t={dawn:"曦光",tide:"潮汐",shade:"幽影"},i={dawn:"☀",tide:"≋",shade:"☾"},r={refract:"将一枚己方星的色相改为另一种，重算连通收益。",pull:"将一枚己方星滑到相邻空格，立即结算相邻连通块。",flare:"己方星光度 +1（上限 3），提升后续连通计分。",seal:"封锁一个空格 2 个玩家回合，双方均不可落子。",bridge:"开启己方一枚星的一条闭合接口，补全连通。"},s=Fe(()=>e.def.kind==="star"),o=Fe(()=>e.def.kind==="star"?e.def:null),a=Fe(()=>e.def.kind==="spell"?e.def:null),l=Fe(()=>s.value?`${t[e.hue]}星卡`:"星术"),c=Fe(()=>{var m,g,_,p;return s.value?(g=(m=o.value)==null?void 0:m.lum)!=null?g:0:(p=(_=a.value)==null?void 0:_.cost)!=null?p:0}),u=Fe(()=>{var m,g;return(g=(m=o.value)==null?void 0:m.ports)!=null?g:null}),f=Fe(()=>{var _;const m=o.value;if(m!==null)return`光度 ${m.lum}：连通块计分 = 光度 ×(块大小+1)；同色连通收益翻倍。`;const g=a.value;return g===null?"":(_=r[g.spell])!=null?_:g.desc}),d=Fe(()=>{const m=typeof window=="undefined"?1280:window.innerWidth,g=typeof window=="undefined"?720:window.innerHeight,_=e.anchor.left+e.anchor.width/2,p=Math.min(Math.max(12,_-qd/2),Math.max(12,m-qd-12)),h=e.anchor.top>250,y=h?e.anchor.top-12:e.anchor.top+e.anchor.height+12,M=h?"translateY(-100%)":"none",S=Math.min(Math.max(12,y),g-12);return{left:`${p}px`,top:`${S}px`,transform:M,"--hue":e.hueVar}});return(m,g)=>(ye(),Ln(za,{to:"body"},[I("div",{class:"card-detail",style:Fn(d.value),role:"tooltip"},[g[3]||(g[3]=I("div",{class:"detail-edge","aria-hidden":"true"},null,-1)),I("div",GT,[I("div",WT,[I("span",$T,Re(s.value?i[n.hue]:"✧"),1),I("div",XT,[I("strong",qT,Re(n.def.name),1),I("span",YT,Re(l.value),1)]),I("span",KT,[I("i",null,Re(c.value),1),g[0]||(g[0]=I("small",null,"星尘",-1))])]),u.value!==null?(ye(),Ce("div",jT,[g[2]||(g[2]=I("span",{class:"ports-caption"},"接口方向",-1)),I("span",ZT,[I("i",{class:Je(["p up",{open:u.value.up}])},"↑",2),I("i",{class:Je(["p left",{open:u.value.left}])},"←",2),g[1]||(g[1]=I("i",{class:"p core"},"✦",-1)),I("i",{class:Je(["p right",{open:u.value.right}])},"→",2),I("i",{class:Je(["p down",{open:u.value.down}])},"↓",2)]),I("span",JT,Re([u.value.up&&"上",u.value.right&&"右",u.value.down&&"下",u.value.left&&"左"].filter(Boolean).join("·")||"全闭"),1)])):(ye(),Ce("div",QT,"星术 · 本回合限一次")),I("p",e1,Re(n.def.desc),1),I("p",t1,Re(f.value),1)])],4)]))}}),i1=Pt(n1,[["__scopeId","data-v-08484d7a"]]),r1={class:"gate-hand"},s1={key:0,class:"orbit","aria-hidden":"true"},o1=["data-hand-card","data-active","disabled","aria-label","onMouseenter","onPointerdown","onClick"],a1={class:"card-body"},l1={class:"card-head"},c1={class:"sigil","aria-hidden":"true"},u1={class:"type-label"},f1={key:0,class:"passive-tag"},d1={class:"card-name"},h1={key:0,class:"ports","aria-label":"接口方向"},p1={key:1,class:"spell-glyph","aria-hidden":"true"},m1={class:"card-desc"},g1={class:"card-foot"},_1={class:"cost-badge"},v1={class:"lum-dots","aria-hidden":"true"},x1={class:"gate-actions"},y1=["disabled","title"],M1=["disabled"],S1=["disabled"],E1=["disabled","title"],b1=["disabled"],T1={key:0,class:"spell-hint"},w1=wt({__name:"HandArea",setup(n){const e={dawn:"var(--gold)",tide:"var(--cyan)",shade:"var(--violet)"},t={dawn:"曦光",tide:"潮汐",shade:"幽影"},i={dawn:"☀",tide:"≋",shade:"☾"},r=Nt(),s=Fe(()=>{const Y=r.game;if(Y===null)return[];const ie=[];for(const de of Y.player.hand){const A=Xt(de.defId);if(A===null)continue;let N=Y.phase!=="player";A.kind==="star"?N=N||A.lum>Y.player.dust:N=N||A.cost>Y.player.dust||Y.spellUsed||Mi(Y,"player",de.uid).length===0,ie.push({card:de,def:A,disabled:N,label:A.kind==="star"?`${t[A.hue]}星卡 ${A.name}，光度 ${A.lum}`:`星术 ${A.name}，费用 ${A.cost}`,hueVar:A.kind==="star"?e[A.hue]:"var(--violet)",hue:A.kind==="star"?A.hue:"shade",ports:A.kind==="star"?A.ports:null,lum:A.kind==="star"?A.lum:0,cost:A.kind==="star"?A.lum:A.cost,passiveLabel:A.kind==="star"&&A.passive!==void 0?de.passiveActive?"✦已激活":`◇${A.passive==="linkDraw"?"连抽":"延展"}`:"",canActivate:A.kind==="star"&&A.passive!==void 0&&Ea(Y,"player",de.uid)})}return ie});function o(Y){return r.selectedUid===Y||r.pendingSpellUid===Y}const a=Oe(null),l=Oe(null);let c=null,u=null,f=!1;function d(Y,ie){u!==null&&(clearTimeout(u),u=null);const de=ie instanceof HTMLElement?ie.closest(".card"):null;if(de===null)return;const A=de.getBoundingClientRect();l.value={left:A.left,top:A.top,width:A.width,height:A.height},a.value=Y}function m(Y=!1){c!==null&&(clearTimeout(c),c=null),u!==null&&(clearTimeout(u),u=null),Y?(a.value=null,l.value=null):u=setTimeout(()=>{a.value=null,l.value=null,u=null},180)}function g(Y,ie){window.matchMedia("(hover: hover)").matches&&d(Y,ie.currentTarget)}function _(Y,ie){if(ie.pointerType==="mouse")return;const de=ie.currentTarget;f=!1,c!==null&&clearTimeout(c),c=setTimeout(()=>{f=!0,d(Y,de)},420)}function p(){c!==null&&(clearTimeout(c),c=null),f&&(u!==null&&clearTimeout(u),u=setTimeout(()=>{a.value=null,l.value=null,u=null},1400))}const h=Oe(typeof window=="undefined"?1280:window.innerWidth);function y(){h.value=window.innerWidth,P==null||P.resize()}function M(Y,ie){const A=(s.value.length-1)/2,N=ie-A,$=h.value<640,C=$?76:120,ae=$?7:12,Q=o(Y.card.uid),le=Q?0:N*C,ne=Q?-12:N*N*ae,fe=Q?0:N*4,q=Q?1.16:1;return{"--tx":`${le}px`,"--ty":`${ne}px`,"--rot":`${fe}deg`,"--scale":`${q}`,"--hue":Y.hueVar,"--delay":`${ie*70}ms`}}function S(Y){return Y.def.kind==="star"?t[Y.def.hue]:"星术"}function D(Y){return Y.def.kind==="star"?i[Y.def.hue]:"✧"}const L=Oe(null),R=Oe(null);let P=null,E=!1,v=null,U=0;function T(Y,ie){const de=L.value;if(de===null||P===null)return;const A=de.getBoundingClientRect();P.burst(Y-A.left,ie-A.top)}function F(Y,ie){if(f){f=!1;return}const de=performance.now();if(!(de-U<180)){if(U=de,T(Y.clientX,Y.clientY),o(ie)){r.selectedUid!==null&&(r.selectedUid=null),r.pendingSpellUid!==null&&(r.pendingSpellUid=null),r.message="已取消选牌，可重新选择。";return}r.selectCard(ie),o(ie)&&Er("select")}}const O=Oe(!1);let G=null;function k(){const Y=R.value;if(Y===null)return;const ie=Y.getBoundingClientRect();T(ie.left+ie.width/2,ie.top+ie.height/2)}function K(){if(!H.value||O.value)return;O.value=!0,k();const Y=E?0:260;G=window.setTimeout(()=>{Mr(()=>{r.swapSelected(),O.value=!1})},Y)}const H=Fe(()=>{const Y=r.game;return Y===null||r.thinking||Y.phase!=="player"||Y.swapUsed?!1:r.selectedUid!==null||r.pendingSpellUid!==null}),me=Fe(()=>{var de;const Y=r.game;if(Y===null||r.thinking||Y.phase!=="player")return!1;const ie=(de=r.selectedUid)!=null?de:r.pendingSpellUid;return ie!==null&&_u(Y,"player",ie)}),ve=Fe(()=>{const Y=r.game;return Y===null||r.thinking||Y.phase!=="player"||r.selectedUid===null?!1:Ea(Y,"player",r.selectedUid)}),Se=Fe(()=>{const Y=r.game;return Y===null||r.thinking||Y.phase!=="player"||Y.spellUsed?!1:s.value.some(ie=>ie.def.kind==="spell"&&!ie.disabled)}),Ne=Fe(()=>{const Y=r.game;return Y!==null&&!r.thinking&&Y.phase==="player"}),Ve=Oe(!1);let se=null;function V(){Se.value&&(Ve.value=!Ve.value,se!==null&&clearTimeout(se),Ve.value&&(se=window.setTimeout(()=>{Ve.value=!1},3200)))}function ce(Y){return Ve.value&&Y.def.kind==="spell"&&!Y.disabled}function ue(Y){P==null||P.setReduceMotion(Y.matches)}return on(()=>{E=window.matchMedia("(prefers-reduced-motion: reduce)").matches;const Y=L.value;Y!==null&&(P=Cr(Y),P.setReduceMotion(E)),window.addEventListener("resize",y),v=window.matchMedia("(prefers-reduced-motion: reduce)"),v.addEventListener("change",ue)}),an(()=>{P==null||P.destroy(),G!==null&&clearTimeout(G),se!==null&&clearTimeout(se),c!==null&&clearTimeout(c),u!==null&&clearTimeout(u),window.removeEventListener("resize",y),v==null||v.removeEventListener("change",ue)}),(Y,ie)=>(ye(),Ce("div",r1,[ie[12]||(ie[12]=I("div",{class:"gate-nebula gate-nebula-far","aria-hidden":"true"},null,-1)),ie[13]||(ie[13]=I("div",{class:"gate-nebula gate-nebula-near","aria-hidden":"true"},null,-1)),I("div",{ref_key:"anchorRef",ref:R,class:"gate-anchor","data-gate-anchor":"","aria-hidden":"true"},[...ie[6]||(ie[6]=[I("span",{class:"anchor-arc"},null,-1),I("span",{class:"anchor-core"},"✦",-1),I("span",{class:"anchor-label"},"玩家星门",-1)])],512),I("div",{class:Je(["arc-stage",{"is-redrawing":O.value}])},[(ye(!0),Ce(dt,null,hn(s.value,(de,A)=>(ye(),Ce("div",{key:de.card.uid,class:Je(["card-slot",{active:o(de.card.uid),sink:O.value}]),style:Fn(M(de,A))},[o(de.card.uid)?(ye(),Ce("span",s1)):Ft("",!0),I("button",{type:"button",class:Je(["card",[de.def.kind,de.def.kind==="star"?`rarity-${de.lum}`:"",{disabled:de.disabled,guided:ce(de)}]]),"data-hand-card":de.card.uid,"data-active":o(de.card.uid)?"true":"false",disabled:de.disabled,"aria-label":de.label,onMouseenter:N=>g(de,N),onMouseleave:ie[0]||(ie[0]=N=>m()),onPointerdown:N=>_(de,N),onPointerup:ie[1]||(ie[1]=N=>p()),onPointercancel:ie[2]||(ie[2]=N=>p()),onClick:N=>F(N,de.card.uid)},[ie[8]||(ie[8]=I("span",{class:"card-edge","aria-hidden":"true"},null,-1)),ie[9]||(ie[9]=I("span",{class:"card-glass","aria-hidden":"true"},null,-1)),ie[10]||(ie[10]=I("span",{class:"tick-ring","aria-hidden":"true"},null,-1)),ie[11]||(ie[11]=I("span",{class:"hover-dust","aria-hidden":"true"},null,-1)),I("span",a1,[I("span",l1,[I("span",c1,Re(D(de)),1),I("span",u1,Re(S(de)),1),de.passiveLabel?(ye(),Ce("span",f1,Re(de.passiveLabel),1)):Ft("",!0)]),I("span",d1,Re(de.def.name),1),de.ports!==null?(ye(),Ce("span",h1,[I("i",{class:Je(["port up",{open:de.ports.up}]),"aria-hidden":"true"},"↑",2),I("i",{class:Je(["port left",{open:de.ports.left}]),"aria-hidden":"true"},"←",2),ie[7]||(ie[7]=I("i",{class:"core","aria-hidden":"true"},"✦",-1)),I("i",{class:Je(["port right",{open:de.ports.right}]),"aria-hidden":"true"},"→",2),I("i",{class:Je(["port down",{open:de.ports.down}]),"aria-hidden":"true"},"↓",2)])):(ye(),Ce("span",p1,"✧")),I("span",m1,Re(de.def.desc),1),I("span",g1,[I("span",_1,[I("i",null,Re(de.cost),1)]),I("span",v1,[(ye(),Ce(dt,null,hn(3,N=>I("i",{key:N,class:Je(["pip",{filled:N<=de.lum}])},null,2)),64))])])])],42,o1)],6))),128))],2),I("div",x1,[I("button",{class:"gate-btn",type:"button",disabled:!H.value||O.value,title:H.value?"弃掉已选牌并重抽一张（不消耗星尘）":"先选中一张手牌，且本回合未弃抽",onClick:K},"星轨重抽",8,y1),I("button",{class:"gate-btn dust-swap-btn",type:"button",disabled:!me.value,title:"花 1 星尘弃掉已选牌并重抽一张（不占用免费弃抽）",onClick:ie[3]||(ie[3]=de=>xt(r).dustSwapSelected())},"星尘换牌",8,M1),I("button",{class:"gate-btn passive-btn",type:"button",disabled:!ve.value,title:"花星尘激活已选星卡的被动，落子时生效",onClick:ie[4]||(ie[4]=de=>xt(r).activatePassiveSelected())},"激活被动",8,S1),I("button",{class:Je(["gate-btn spell-btn",{on:Ve.value}]),type:"button",disabled:!Se.value,title:Se.value?"高亮本回合可用的星术牌":"本回合无可用星术",onClick:V},"星术",10,E1),I("button",{class:"gate-btn end-btn",type:"button",disabled:!Ne.value,onClick:ie[5]||(ie[5]=de=>xt(r).endTurn())},"结束回合",8,b1),Ve.value?(ye(),Ce("span",T1,"点击高亮的星术牌 → 选棋盘目标")):Ft("",!0)]),I("canvas",{ref_key:"canvasRef",ref:L,class:"stardust-canvas","aria-hidden":"true"},null,512),a.value!==null&&l.value!==null?(ye(),Ln(i1,{key:0,def:a.value.def,anchor:l.value,"hue-var":a.value.hueVar,hue:a.value.hue},null,8,["def","anchor","hue-var","hue"])):Ft("",!0)]))}}),A1=Pt(w1,[["__scopeId","data-v-b22bfb27"]]),C1={class:"gate-track","aria-hidden":"true"},R1=["d"],P1=["d"],L1=wt({__name:"GateTrack",setup(n){const e=Nt(),t=Oe(null),i=Fe(()=>{var p;return(p=e.selectedUid)!=null?p:e.pendingSpellUid}),r=Oe(""),s=Oe("");let o=0,a=!1,l=null;function c(){const p=i.value;if(p===null)return null;const h=document.querySelectorAll("[data-hand-card]");for(const y of h)if(y.dataset.handCard===p)return y;return null}function u(){const p=t.value;if(p===null)return;const h=c(),y=document.querySelector("[data-gate-anchor]");if(h===null||y===null){r.value="",s.value="";return}const M=p.getBoundingClientRect(),S=h.getBoundingClientRect(),D=y.getBoundingClientRect(),L=S.left+S.width/2-M.left,R=S.top+S.height*.12-M.top,P=D.left+D.width/2-M.left,E=D.top+D.height/2-M.top,v=Math.min(90,Math.abs(P-L)*.35+24);r.value=`M ${L.toFixed(1)} ${R.toFixed(1)} C ${(L-v).toFixed(1)} ${(R-46).toFixed(1)}, ${(P+v).toFixed(1)} ${(E+30).toFixed(1)}, ${P.toFixed(1)} ${E.toFixed(1)}`;const U=Math.max(16,E-104);s.value=`M ${P.toFixed(1)} ${E.toFixed(1)} Q ${(P+10).toFixed(1)} ${((E+U)/2).toFixed(1)}, ${P.toFixed(1)} ${U.toFixed(1)}`}function f(){u(),o=window.requestAnimationFrame(f)}function d(){a||o!==0||(o=window.requestAnimationFrame(f))}function m(){o!==0&&window.cancelAnimationFrame(o),o=0}function g(){u()}function _(p){a=p.matches,a?(m(),u()):i.value!==null&&d()}return Ot(i,p=>{p!==null?(u(),d()):(m(),r.value="",s.value="")},{flush:"post"}),on(()=>{a=window.matchMedia("(prefers-reduced-motion: reduce)").matches,l=window.matchMedia("(prefers-reduced-motion: reduce)"),l.addEventListener("change",_),window.addEventListener("resize",g),i.value!==null&&Mr(()=>{u(),d()})}),an(()=>{m(),window.removeEventListener("resize",g),l==null||l.removeEventListener("change",_)}),(p,h)=>(ye(),Ce("div",C1,[(ye(),Ce("svg",{ref_key:"svgRef",ref:t,class:"track-svg",width:"100%",height:"100%"},[r.value?(ye(),Ce("path",{key:0,d:r.value,class:"track-line"},null,8,R1)):Ft("",!0),s.value?(ye(),Ce("path",{key:1,d:s.value,class:"track-beam"},null,8,P1)):Ft("",!0)],512))]))}}),D1=Pt(L1,[["__scopeId","data-v-b27f5a00"]]);function U1(n,e){const t=[];for(let i=0;i<n.size;i+=1)for(let r=0;r<n.size;r+=1){if(!Sr(n,"player",e,i,r))continue;const s=fs(n),o=Qs(s,"player",e,i,r);o.ok&&t.push({row:i,col:r,delta2:o.delta2})}return t}function I1(n,e){const t=U1(n,e);if(t.length<2)return new Set;let i=-1/0;for(const o of t)o.delta2>i&&(i=o.delta2);if(i<=0)return new Set;const r=t.filter(o=>o.delta2===i);if(r.length===t.length)return new Set;const s=new Set;for(const o of r.slice(0,3))s.add(`${o.row}-${o.col}`);return s}const F1=9.4,N1=wt({__name:"BoardCellHints",setup(n){const e=Nt(),t=Oe(null),i=Oe({w:0,h:0});let r=null;const s=Math.tan(42*Math.PI/180/2);function o(f){return f<=4?1.35:1.12}function a(f,d,m){return pp(f,d,m).some(g=>{var _;return((_=gt(f,g.row,g.col))==null?void 0:_.faction)==="ai"})}function l(f,d,m,g,_){const p=o(m),h=(m-1)/2,y=(d-h)*p,M=(h-f)*p,S=s*F1,D=S*(g/Math.max(1,_)),L=(y/D+1)/2*g,R=(1-M/S)/2*_,P=p*.43/S*(_/2);return{x:L,y:R,radius:P}}const c=Fe(()=>{const f=e.game,{w:d,h:m}=i.value;if(f===null||d===0||m===0)return[];const g=e.selectedUid,_=e.pendingSpellUid;if(g===null&&_===null)return[];const p=f.size,h=[];if(g!==null){const M=f.player.hand.find(R=>R.uid===g),S=M===void 0?null:Xt(M.defId),D=S!==null&&S.kind==="star"?S.hue:"dawn",L=I1(f,g);for(let R=0;R<p;R+=1)for(let P=0;P<p;P+=1){if(!Sr(f,"player",g,R,P))continue;const E=l(R,P,p,d,m);h.push({key:`p-${R}-${P}`,x:E.x,y:E.y,radius:E.radius,tone:"place",hue:D,best:L.has(`${R}-${P}`),danger:a(f,R,P)})}return h}const y=new Set;for(const M of Mi(f,"player",_))y.add(`${M.row}-${M.col}`);for(let M=0;M<p;M+=1)for(let S=0;S<p;S+=1){const D=l(M,S,p,d,m),L=y.has(`${M}-${S}`);h.push({key:`${L?"s":"d"}-${M}-${S}`,x:D.x,y:D.y,radius:D.radius,tone:L?"spell":"dim",hue:null,best:!1,danger:!1})}return h});function u(){if(t.value===null)return;const f=t.value.getBoundingClientRect();i.value={w:f.width,h:f.height}}return on(()=>{u(),r=new ResizeObserver(u),t.value!==null&&r.observe(t.value),window.addEventListener("resize",u)}),an(()=>{r==null||r.disconnect(),window.removeEventListener("resize",u)}),(f,d)=>(ye(),Ce("div",{ref_key:"host",ref:t,class:"cell-hints","aria-hidden":"true"},[(ye(!0),Ce(dt,null,hn(c.value,m=>{var g;return ye(),Ce("span",{key:m.key,class:Je(["hint",[m.tone,(g=m.hue)!=null?g:"",{best:m.best,danger:m.danger}]]),style:Fn({left:`${m.x}px`,top:`${m.y}px`,width:`${m.radius*2}px`,height:`${m.radius*2}px`})},null,6)}),128))],512))}}),O1=Pt(N1,[["__scopeId","data-v-ae42314b"]]);let Zc=null,fm=0;function B1(n,e){Zc=n,fm=performance.now()+e}function k1(n){if(Zc===n){const e=fm-performance.now();return Zc=null,Math.max(0,e)}return 0}const z1={class:"star-mark","aria-hidden":"true"},H1=9.4,V1=wt({__name:"StarTokens",setup(n){const e=Nt(),t=Oe(null),i=Oe({w:0,h:0});let r=null;const o=Math.tan(42*Math.PI/180/2)*H1;function a(h){return h<=4?1.35:1.12}const l=Fe(()=>{var E,v;const h=e.game,{w:y,h:M}=i.value;if(h===null||y===0||M===0)return[];const S=h.size,D=a(S),L=(S-1)/2,R=o*(y/Math.max(1,M)),P=[];for(let U=0;U<S;U+=1)for(let T=0;T<S;T+=1){const F=(v=(E=h.board[U])==null?void 0:E[T])==null?void 0:v.star;if(F==null)continue;const O=(T-L)*D,G=(L-U)*D,k=(O/R+1)/2*y,K=(1-G/o)/2*M,H=D*.43/o*(M/2);P.push({uid:F.uid,hue:F.hue,faction:F.faction,x:k,y:K,size:Math.max(26,H*1.8)})}return P}),c=Oe(new Set),u=Oe(new Set);let f=new Set;const d=new Set;let m=!1;function g(){var M,S;const h=e.game;if(h===null)return[];const y=[];for(let D=0;D<h.size;D+=1)for(let L=0;L<h.size;L+=1){const R=(S=(M=h.board[D])==null?void 0:M[L])==null?void 0:S.star;R!=null&&y.push(R.uid)}return y}function _(h,y){const M=window.setTimeout(()=>{d.delete(M),h()},y);d.add(M)}Ot(l,h=>{const y=new Set;for(const M of h)y.add(M.uid);for(const M of h){if(f.has(M.uid))continue;f.add(M.uid);const S=m?0:k1(M.uid),D=()=>{c.value=new Set([...c.value,M.uid]),m||(u.value=new Set([...u.value,M.uid]),_(()=>{const L=new Set(u.value);L.delete(M.uid),u.value=L},320))};S>0?_(D,S):D()}for(const M of Array.from(f))if(!y.has(M)){f.delete(M);const S=new Set(c.value);S.delete(M),c.value=S}});function p(){if(t.value===null)return;const h=t.value.getBoundingClientRect();i.value={w:h.width,h:h.height}}return on(()=>{m=window.matchMedia("(prefers-reduced-motion: reduce)").matches;const h=g();f=new Set(h),c.value=new Set(h),p(),r=new ResizeObserver(p),t.value!==null&&r.observe(t.value),window.addEventListener("resize",p)}),an(()=>{r==null||r.disconnect(),window.removeEventListener("resize",p),d.forEach(h=>window.clearTimeout(h)),d.clear()}),(h,y)=>(ye(),Ce("div",{ref_key:"host",ref:t,class:"star-tokens","aria-hidden":"true"},[(ye(!0),Ce(dt,null,hn(l.value,M=>mg((ye(),Ce("div",{key:M.uid,class:Je(["star-token",[M.hue,M.faction==="ai"?"foe":"mine",{spawning:u.value.has(M.uid)}]]),style:Fn({left:`${M.x}px`,top:`${M.y}px`,width:`${M.size}px`,height:`${M.size}px`})},[y[0]||(y[0]=I("span",{class:"star-shadow"},null,-1)),y[1]||(y[1]=I("span",{class:"star-aura"},null,-1)),y[2]||(y[2]=I("span",{class:"star-orbit"},null,-1)),y[3]||(y[3]=I("span",{class:"star-core"},null,-1)),I("span",z1,Re(M.faction==="ai"?"◎":"✦"),1),y[4]||(y[4]=I("span",{class:"star-hue-core"},null,-1)),y[5]||(y[5]=I("i",{class:"star-mote m1"},null,-1)),y[6]||(y[6]=I("i",{class:"star-mote m2"},null,-1)),y[7]||(y[7]=I("i",{class:"star-mote m3"},null,-1))],6)),[[F_,c.value.has(M.uid)]])),128))],512))}}),G1=Pt(V1,[["__scopeId","data-v-15608e4c"]]),W1={class:"task-panel panel"},$1={class:"panel-head"},X1={class:"progress"},q1={class:"task-list"},Y1=["data-task-id"],K1={class:"check","aria-hidden":"true"},j1={class:"task-text"},Z1={key:0,class:"task-burst","aria-hidden":"true"},J1={key:0,class:"targets"},Q1=["data-spell-row","data-spell-col","onClick"],ew={class:"foe-progress"},tw=wt({__name:"TaskPanel",setup(n){const e=Nt(),t=Oe([]),i=Oe(null);let r=null,s=!1,o=null,a=0,l=new Set;function c(h,y){var S,D,L;const M=(S=i.value)==null?void 0:S.getBoundingClientRect();return{x:h-((D=M==null?void 0:M.left)!=null?D:0),y:y-((L=M==null?void 0:M.top)!=null?L:0)}}function u(h){const y=document.querySelector(`[data-task-id="${h}"]`);if(y===null)return;const M=y.getBoundingClientRect(),S=c(M.left+14,M.top+9);s||r==null||r.burst(S.x,S.y,"255, 217, 138",16);const D=++a,L=`${h}-${D}`;t.value.push({id:D,key:L,taskId:h}),window.setTimeout(()=>{t.value=t.value.filter(R=>R.id!==D)},620)}const f=Fe(()=>{const h=e.game;return h===null?[]:h.player.tasks.map(y=>{var S,D;const M=yp(y);return{id:y,title:(S=M==null?void 0:M.title)!=null?S:y,detail:(D=M==null?void 0:M.detail)!=null?D:"",done:h.player.completed.includes(y)}})}),d=Fe(()=>f.value.filter(h=>h.done).length),m=Fe(()=>e.legalTargetsForSelected());function g(h){const y=[`(${h.row+1},${h.col+1})`];return h.edge!==void 0&&y.push(`接口 ${h.edge}`),h.hue!==void 0&&y.push(`色相 ${h.hue}`),y.join(" · ")}function _(h){return t.value.some(y=>y.taskId===h)}Ot(()=>{var h,y;return(y=(h=e.game)==null?void 0:h.player.completed.join("|"))!=null?y:""},()=>{var M,S;const h=new Set((S=(M=e.game)==null?void 0:M.player.completed)!=null?S:[]),y=[...h].filter(D=>!l.has(D));l=new Set(h);for(const D of y)u(D);y.length>0&&Er("task")});function p(h){s=h.matches,r==null||r.setReduceMotion(s)}return on(()=>{var h,y;s=window.matchMedia("(prefers-reduced-motion: reduce)").matches,l=new Set((y=(h=e.game)==null?void 0:h.player.completed)!=null?y:[]),i.value!==null&&(r=Cr(i.value),r.setReduceMotion(s)),o=window.matchMedia("(prefers-reduced-motion: reduce)"),o.addEventListener("change",p)}),an(()=>{r==null||r.destroy(),o==null||o.removeEventListener("change",p)}),(h,y)=>{var M,S;return ye(),Ce("div",W1,[I("div",$1,[y[0]||(y[0]=I("span",{class:"panel-title"},"星契任务",-1)),I("span",X1,Re(d.value)+" / "+Re(f.value.length),1)]),I("ul",q1,[(ye(!0),Ce(dt,null,hn(f.value,D=>(ye(),Ce("li",{key:D.id,"data-task-id":D.id,class:Je(["task",{done:D.done}])},[I("span",K1,Re(D.done?"✦":""),1),I("span",j1,[I("strong",null,Re(D.title),1),I("small",null,Re(D.detail),1)]),_(D.id)?(ye(),Ce("span",Z1,[...y[1]||(y[1]=[I("i",{class:"burst-ring"},null,-1),I("i",{class:"burst-star"},"✦",-1)])])):Ft("",!0)],10,Y1))),128))]),I("canvas",{ref_key:"burstCanvas",ref:i,class:"task-burst-canvas","aria-hidden":"true"},null,512),m.value.length>0?(ye(),Ce("div",J1,[y[2]||(y[2]=I("div",{class:"targets-title"},"星术目标",-1)),(ye(!0),Ce(dt,null,hn(m.value,(D,L)=>{var R,P;return ye(),Ce("button",{key:`${D.row}-${D.col}-${(P=(R=D.edge)!=null?R:D.hue)!=null?P:L}`,type:"button",class:"target-btn","data-spell-row":D.row,"data-spell-col":D.col,onClick:E=>xt(e).castTarget(D)},Re(g(D)),9,Q1)}),128))])):Ft("",!0),I("div",ew,[y[3]||(y[3]=I("i",{class:"foe-mark","aria-hidden":"true"},"◎",-1)),Rn("对手已达成 "+Re((S=(M=xt(e).game)==null?void 0:M.ai.completed.length)!=null?S:0)+" / "+Re(f.value.length),1)])])}}}),nw=Pt(tw,[["__scopeId","data-v-1ad61293"]]),iw={class:"score-board panel"},rw={class:"level-name"},sw={class:"score-row mine"},ow={class:"score-row foe"},aw={class:"row small"},lw={class:"row small"},cw=wt({__name:"ScoreBoard",setup(n){const e=Nt(),t=Fe(()=>{var r,s;const i=e.game;return i===null?{mine:0,theirs:0,delta:0,level:""}:{mine:Oi(i,"player").length,theirs:Oi(i,"ai").length,delta:e.lastDelta,level:(s=(r=e.level)==null?void 0:r.name)!=null?s:""}});return(i,r)=>(ye(),Ce("div",iw,[I("div",rw,Re(t.value.level),1),I("div",sw,[r[0]||(r[0]=I("span",null,"我方共鸣",-1)),I("strong",null,Re(xt(e).playerScore),1)]),I("div",ow,[r[1]||(r[1]=I("span",null,"对手共鸣",-1)),I("strong",null,Re(xt(e).aiScore),1)]),r[4]||(r[4]=I("div",{class:"sep","aria-hidden":"true"},null,-1)),I("div",aw,[r[2]||(r[2]=I("span",null,"连通块 我/敌",-1)),I("strong",null,Re(t.value.mine)+" / "+Re(t.value.theirs),1)]),I("div",lw,[r[3]||(r[3]=I("span",null,"上次收益",-1)),I("strong",{class:Je(t.value.delta>=0?"up":"down")},Re(t.value.delta>=0?"+":"")+Re(t.value.delta),3)])]))}}),uw=Pt(cw,[["__scopeId","data-v-5087497f"]]),fw={key:0,class:"overlay"},dw={class:"modal panel",role:"dialog","aria-modal":"true","aria-label":"对局结算"},hw={class:"reason"},pw={class:"scores"},mw={class:"win"},gw={class:"lose"},_w={class:"buttons"},vw=wt({__name:"ResultModal",setup(n){const e=Nt(),t=Fe(()=>{var u,f;return(f=(u=e.game)==null?void 0:u.winner)!=null?f:"draw"});Ot(()=>e.resultOpen,(u,f)=>{!u||f||Er(t.value==="player"?"win":"lose")});const i=Fe(()=>t.value==="player"?"观星成功":t.value==="ai"?"观星失利":"平局"),r=Fe(()=>t.value==="player"?"win":t.value==="ai"?"lose":"draw"),s=Fe(()=>e.playerScore),o=Fe(()=>e.aiScore),a=Fe(()=>{var u,f;return(f=(u=e.game)==null?void 0:u.player.completed.length)!=null?f:0}),l=Fe(()=>{var u,f;return(f=(u=e.game)==null?void 0:u.taskCount)!=null?f:0});function c(){e.setRoute("menu")}return(u,f)=>(ye(),Ln(ap,{name:"modal-pop"},{default:cu(()=>{var d;return[xt(e).resultOpen?(ye(),Ce("div",fw,[I("div",dw,[I("h2",{class:Je(r.value)},Re(i.value),3),I("p",hw,Re((d=xt(e).game)==null?void 0:d.reason),1),I("div",pw,[I("div",null,[f[1]||(f[1]=I("span",null,"我方共鸣",-1)),I("strong",mw,Re(s.value),1)]),I("div",null,[f[2]||(f[2]=I("span",null,"对手共鸣",-1)),I("strong",gw,Re(o.value),1)]),I("div",null,[f[3]||(f[3]=I("span",null,"完成任务",-1)),I("strong",null,Re(a.value)+" / "+Re(l.value),1)])]),I("div",_w,[I("button",{class:"primary-btn",type:"button",onClick:f[0]||(f[0]=m=>xt(e).retry())},"再来一局"),I("button",{class:"ghost-btn",type:"button",onClick:c},"返回主菜单")])])])):Ft("",!0)]}),_:1}))}}),xw=Pt(vw,[["__scopeId","data-v-13563987"]]),yw={class:"v17-portal","aria-hidden":"true"},Mw={class:"v17-label"},Sw=9.4,Ew=wt({__name:"FeedbackLayer",setup(n){const e=Nt(),t=Oe(null),i=Oe(null),r=Oe([]);let s=null,o=!1,a=null,l=0,c=null;const f=Math.tan(42*Math.PI/180/2)*Sw;function d(v){return v<=4?1.35:1.12}function m(v){var T;return(T=Array.from(document.querySelectorAll("[data-hand-card]")).find(F=>F.dataset.handCard===v))!=null?T:null}function g(v){var F,O;const U=(F=e.game)==null?void 0:F.player.hand.find(G=>G.uid===v),T=U===void 0?null:Xt(U.defId);return(O=T==null?void 0:T.name)!=null?O:"星卡"}function _(v,U,T,F){if(T.width===0||T.height===0)return null;const O=f*(T.width/T.height),G=((v-T.left)/T.width*2-1)*O,k=(1-(U-T.top)/T.height*2)*f,K=d(F),H=(F-1)/2,me=Math.round(G/K+H),ve=Math.round(H-k/K);if(ve<0||ve>=F||me<0||me>=F)return null;const Se=(me-H)*K,Ne=(H-ve)*K;return Math.abs(G-Se)>K*.7||Math.abs(k-Ne)>K*.7?null:{row:ve,col:me}}function p(v,U,T){const F=d(T),O=(T-1)/2,G=(v.col-O)*F,k=(O-v.row)*F,K=f*(U.width/U.height);return{x:U.left+(G/K+1)/2*U.width,y:U.top+(1-k/f)/2*U.height,radius:F*.43/f*(U.height/2)}}function h(v,U){var F,O,G;const T=(F=t.value)==null?void 0:F.getBoundingClientRect();return{x:v-((O=T==null?void 0:T.left)!=null?O:0),y:U-((G=T==null?void 0:T.top)!=null?G:0)}}function y(v){o||v.animate([{transform:"translateX(0)",filter:"drop-shadow(0 0 0 rgba(255,107,122,0))"},{transform:"translateX(-4px)",filter:"drop-shadow(0 0 12px rgba(255,107,122,0.95))"},{transform:"translateX(4px)",filter:"drop-shadow(0 0 12px rgba(255,107,122,0.9))"},{transform:"translateX(-3px)",filter:"drop-shadow(0 0 8px rgba(255,107,122,0.6))"},{transform:"translateX(3px)",filter:"drop-shadow(0 0 6px rgba(255,107,122,0.4))"},{transform:"translateX(0)",filter:"drop-shadow(0 0 0 rgba(255,107,122,0))"}],{duration:240,easing:"ease-out"})}function M(){if(o)return;const v=document.querySelector(".game-view");v!==null&&(v.classList.remove("v17-shake"),v.offsetWidth,v.classList.add("v17-shake"),window.setTimeout(()=>v.classList.remove("v17-shake"),260))}function S(v,U,T,F,O,G){const k=++l;r.value.push({id:k,x:v,y:U,size:Math.max(40,T*3.8),label:F,tone:O,hue:G}),window.setTimeout(()=>{r.value=r.value.filter(K=>K.id!==k)},320)}function D(v,U,T,F){if(o||i.value===null){F();return}const O=v.cardRect,G=v.cardClone;i.value.appendChild(G);const k=U-(O.left+O.width/2),K=T-(O.top+O.height/2),H=G.animate([{transform:"translate3d(0, 0, 0) scale(1)",opacity:.95,offset:0},{transform:"translate3d(0, -10px, 0) scale(1.06)",opacity:1,offset:.18},{transform:`translate3d(${k*.55}px, ${K*.55-6}px, 0) scale(0.6)`,opacity:.85,offset:.62},{transform:`translate3d(${k}px, ${K}px, 0) scale(0.24)`,opacity:0,offset:1}],{duration:300,easing:"cubic-bezier(0.25, 0.7, 0.25, 1)",fill:"forwards"});let me=!1;const ve=()=>{me||(me=!0,G.remove(),F())};H.onfinish=ve,window.setTimeout(ve,320)}function L(v){const U=e.game;if(U===null||U.player.hand.some(G=>G.uid===v.uid))return;Er(v.kind==="star"?"place":"spell");const T=document.querySelector(".board-stage");if(T===null)return;const F=T.getBoundingClientRect(),O=p(v.coord,F,U.size);D(v,O.x,O.y,()=>{const G=h(O.x,O.y),k={dawn:"255, 217, 138",tide:"127, 232, 224",shade:"183, 156, 255"};s==null||s.burst(G.x,G.y,k[v.hue],o?0:10),S(O.x,O.y,O.radius,v.kind==="star"?"星体就位":`${v.cardName} · 星术触发`,v.kind,v.hue),v.kind==="star"&&M()})}function R(v){var ce,ue;const U=e.game;if(U===null||U.phase!=="player"||e.thinking)return;const T=(ce=e.pendingSpellUid)!=null?ce:e.selectedUid;if(T===null)return;const F=v.target;if(!(F instanceof HTMLElement))return;const O=F.closest("[data-spell-row]"),G=document.querySelector(".board-stage");let k=null;const K=e.pendingSpellUid!==null?"spell":"star";if(O!==null){const Y=Number(O.dataset.spellRow),ie=Number(O.dataset.spellCol);if(!Number.isFinite(Y)||!Number.isFinite(ie))return;k={row:Y,col:ie}}else if(G===null||!G.contains(F)||(k=_(v.clientX,v.clientY,G.getBoundingClientRect(),U.size),k===null))return;const H=m(T);if(H===null)return;const me=K==="star"?Sr(U,"player",T,k.row,k.col):Mi(U,"player",T).some(Y=>Y.row===k.row&&Y.col===k.col),ve=U.player.hand.find(Y=>Y.uid===T),Se=ve===void 0?null:Xt(ve.defId),Ne=Se!==null&&Se.kind==="star"?Se.hue:"shade",Ve=H.getBoundingClientRect(),se=H.cloneNode(!0);se.classList.add("v17-ghost"),se.style.left=`${Ve.left}px`,se.style.top=`${Ve.top}px`,se.style.width=`${Ve.width}px`,se.style.height=`${Ve.height}px`,se.style.animation="none";const V={uid:T,kind:K,coord:k,cardRect:Ve,cardName:g(T),hue:Ne,cardClone:se};if(!me){y(H);const Y=(ue=document.querySelector(".board-stage"))==null?void 0:ue.getBoundingClientRect();if(Y!==void 0){const ie=p(k,Y,U.size);S(ie.x,ie.y,ie.radius,"不可落","invalid","shade")}M(),Er("invalid");return}K==="star"&&!o&&B1(T,540),window.setTimeout(()=>L(V),0)}function P(){s==null||s.resize()}function E(v){o=v.matches,s==null||s.setReduceMotion(o)}return on(()=>{o=window.matchMedia("(prefers-reduced-motion: reduce)").matches,t.value!==null&&(s=Cr(t.value),s.setReduceMotion(o)),a=window.matchMedia("(prefers-reduced-motion: reduce)"),a.addEventListener("change",E),window.addEventListener("resize",P),document.addEventListener("click",R,!0)}),an(()=>{document.removeEventListener("click",R,!0),window.removeEventListener("resize",P),a==null||a.removeEventListener("change",E),s==null||s.destroy()}),Ot([()=>e.selectedUid,()=>e.pendingSpellUid],([v,U])=>{const T=v!=null?v:U;if(T===null&&c!==null){const F=m(c);F!==null&&!o&&F.animate([{transform:"scale(0.94)",filter:"brightness(1.25)"},{transform:"scale(1)",filter:"brightness(1)"}],{duration:260,easing:"cubic-bezier(0.2, 0.8, 0.2, 1)"})}c=T}),(v,U)=>(ye(),Ln(za,{to:"body"},[I("div",yw,[I("canvas",{ref_key:"fxCanvas",ref:t,class:"v17-fx"},null,512),I("div",{ref_key:"ghostLayer",ref:i,class:"v17-ghosts"},null,512),(ye(!0),Ce(dt,null,hn(r.value,T=>(ye(),Ce("div",{key:T.id,class:Je(["v17-effect",[T.tone,T.hue]]),style:Fn({left:`${T.x}px`,top:`${T.y}px`,"--ring-size":`${T.size}px`})},[U[0]||(U[0]=I("span",{class:"v17-ring"},null,-1)),U[1]||(U[1]=I("span",{class:"v17-ring v17-ring-inner"},null,-1)),I("span",Mw,Re(T.label),1)],6))),128))])]))}}),bw=Pt(Ew,[["__scopeId","data-v-27d2db53"]]),Tw=wt({__name:"TurnAtmosphere",setup(n){const e=Nt(),t=Fe(()=>{const i=e.game;return i===null||i.phase==="over"?!1:e.thinking||i.phase==="ai"});return(i,r)=>(ye(),Ln(za,{to:"body"},[I("div",{class:Je(["turn-atmosphere",{foe:t.value}]),"aria-hidden":"true"},[...r[0]||(r[0]=[I("span",{class:"vignette"},null,-1)])],2)]))}}),ww=Pt(Tw,[["__scopeId","data-v-19d9171b"]]),Aw={class:"v18-res-layer","aria-hidden":"true"},Cw={key:0,class:"v18-wave-ring"},Rw={key:1,class:"v18-wave-ring v18-wave-ring-2"},Pw={class:"v18-wave-label"},Lw=wt({__name:"ResonanceFx",setup(n){const e=Nt(),t=Oe(null),i=Oe([]);let r=null,s=!1,o=null,a=0,l=0,c="";function u(){const _=document.querySelector(".score-row.mine strong");if(_!==null){const p=_.getBoundingClientRect();return{x:p.right,y:p.top+p.height/2}}return{x:Math.min(220,window.innerWidth-40),y:118}}function f(_,p){var y,M,S;const h=(y=t.value)==null?void 0:y.getBoundingClientRect();return{x:_-((M=h==null?void 0:h.left)!=null?M:0),y:p-((S=h==null?void 0:h.top)!=null?S:0)}}function d(){if(s)return;const _=document.querySelector(".game-view");_!==null&&(_.classList.remove("v18-res-pulse"),_.offsetWidth,_.classList.add("v18-res-pulse"),window.setTimeout(()=>_.classList.remove("v18-res-pulse"),300))}function m(_){if(_<=0)return;const p=_/2,h=_>14?"big":_>4?"mid":"small",{x:y,y:M}=u(),S=f(y,M),D=h==="big"?"共鸣跃升":h==="mid"?`共鸣 +${Number.isInteger(p)?p:p.toFixed(1)}`:`共鸣 +${Number.isInteger(p)?p:p.toFixed(1)}`;if(!s){const R=h==="big"?"255, 214, 130":h==="mid"?"255, 226, 168":"205, 186, 255",P=h==="big"?34:h==="mid"?18:8;r==null||r.burst(S.x,S.y,R,P)}const L=++a;i.value.push({id:L,x:y,y:M,tier:h,label:D,delta2:_}),window.setTimeout(()=>{i.value=i.value.filter(R=>R.id!==L)},720),h==="big"&&d()}Ot(()=>{const _=e.game;return _===null?{key:"",res:0}:{key:`${_.levelId}-${_.turn}`,res:_.player.resonance2}},_=>{if(_.key===""){c="",l=0;return}if(_.key!==c){c=_.key,l=_.res;return}const p=_.res-l;l=_.res,!(p<=0)&&m(p)},{immediate:!0});function g(_){s=_.matches,r==null||r.setReduceMotion(s)}return on(()=>{s=window.matchMedia("(prefers-reduced-motion: reduce)").matches,t.value!==null&&(r=Cr(t.value),r.setReduceMotion(s)),o=window.matchMedia("(prefers-reduced-motion: reduce)"),o.addEventListener("change",g)}),an(()=>{o==null||o.removeEventListener("change",g),r==null||r.destroy()}),(_,p)=>(ye(),Ln(za,{to:"body"},[I("div",Aw,[I("canvas",{ref_key:"canvas",ref:t,class:"v18-res-canvas"},null,512),(ye(!0),Ce(dt,null,hn(i.value,h=>(ye(),Ce("div",{key:h.id,class:Je(["v18-wave",h.tier]),style:Fn({left:`${h.x}px`,top:`${h.y}px`})},[h.tier!=="small"?(ye(),Ce("span",Cw)):Ft("",!0),h.tier==="big"?(ye(),Ce("span",Rw)):Ft("",!0),I("span",Pw,Re(h.label),1)],6))),128))])]))}}),Dw=Pt(Lw,[["__scopeId","data-v-2ffd08f4"]]),Uw=wt({__name:"TurnHint",setup(n){const e=Nt(),t=Fe(()=>{const o=e.game;if(o===null)return"";if(o.phase==="over")return"对局已结束，查看结算结果。";if(e.thinking||o.phase==="ai")return"对手正在观星，请稍候…";const a=[];return o.mainUsed?a.push("主行动已用"):a.push(e.selectedUid!==null?"点击发光格落子":"选一张星卡落子"),o.spellUsed||a.push("可施展 1 次星术"),o.swapUsed||a.push("可免费弃抽"),o.mainUsed&&o.spellUsed&&o.swapUsed&&a.push("点「结束回合」"),a.join(" · ")}),i=Fe(()=>{const o=e.game;return o===null||o.phase!=="player"?!1:o.mainUsed&&o.spellUsed&&o.swapUsed}),r=Fe(()=>{const o=e.game;return o===null?"":e.thinking||o.phase==="ai"?"foe":"player"}),s=Fe(()=>{const o=e.game;return o===null?"":`${o.turn}-${r.value}`});return(o,a)=>xt(e).game!==null?(ye(),Ce("div",{key:0,class:Je(["turn-hint",[r.value,{ready:i.value}]])},[a[1]||(a[1]=I("span",{class:"spark","aria-hidden":"true"},"✦",-1)),(ye(),Ce("span",{key:s.value,class:"text"},Re(t.value),1)),I("button",{class:"replay",type:"button",title:"重看新手引导","aria-label":"重看新手引导",onClick:a[0]||(a[0]=l=>xt(e).requestTutorial())},"?")],2)):Ft("",!0)}}),Iw=Pt(Uw,[["__scopeId","data-v-8605f10d"]]),Fw={key:0,class:"tutorial",role:"dialog","aria-modal":"true","aria-label":"新手引导"},Nw={class:"guide-head"},Ow={class:"progress"},Bw={class:"guide-actions"},kw=wt({__name:"TutorialGuide",setup(n){const e=Nt(),t=Oe(!1),i=Oe(0),r=Oe({top:0,left:0,width:0,height:0});let s=null;const o=[{title:"① 你的目标",body:"在星盘上放置星卡，让同色星卡沿发光接口连成星座。率先完成星契任务，或回合结束时共鸣值领先即可获胜。全程不掉血。",target:".left .score-panel, .left .panel, .left",place:"below"},{title:"② 选择手牌",body:"底部弧形手牌是你的星卡与星术。点击一张星卡即可选中，选中的卡会抬升发亮。",target:".bottom [data-hand-card], .bottom",place:"above"},{title:"③ 高收益落点",body:"选中星卡后，星盘上的光圈表示可落子位置；其中金色双层光圈是本回合收益最高的落点，优先放这里更容易触发共鸣。",target:".board-stage",place:"below"},{title:"④ 结束回合",body:"每回合可放 1 枚星卡、施展 1 次星术、免费弃抽 1 次。完成后点「结束回合」，对手会落子，然后轮到你。",target:".bottom button, .bottom",place:"above"}],a=Fe(()=>o[i.value]),l=Fe(()=>i.value===o.length-1),c=Fe(()=>{const p=r.value,y=a.value.place==="above"?Math.max(12,p.top-172):Math.min(window.innerHeight-196,p.top+p.height+14);return{top:`${Math.max(12,y)}px`}});function u(p){for(const h of p.split(",")){const y=document.querySelector(h.trim());if(y!==null&&y.getBoundingClientRect().width>0)return y}return null}async function f(){await Mr();const p=u(a.value.target);if(p===null){r.value={top:0,left:0,width:0,height:0};return}const h=p.getBoundingClientRect(),y=10;r.value={top:Math.max(0,h.top-y),left:Math.max(0,h.left-y),width:Math.min(window.innerWidth,h.width+y*2),height:Math.min(window.innerHeight,h.height+y*2)}}function d(){i.value=0,t.value=!0,f()}function m(p){t.value=!1,e.completeTutorial()}function g(){if(l.value){m();return}i.value+=1,f()}function _(p){t.value&&(p.key==="Escape"?(p.preventDefault(),m()):(p.key==="Enter"||p.key===" ")&&(p.preventDefault(),g()))}return Ot(()=>e.tutorialRequest,p=>{p>0&&d()}),Ot(()=>e.game,p=>{p!==null&&!t.value&&e.tutorialAutoShown===!1&&(e.tutorialAutoShown=!0,e.tutorialDone||d())},{immediate:!0}),on(()=>{window.addEventListener("keydown",_),window.addEventListener("resize",f),s=new ResizeObserver(()=>void f()),s.observe(document.documentElement)}),an(()=>{window.removeEventListener("keydown",_),window.removeEventListener("resize",f),s==null||s.disconnect()}),(p,h)=>t.value?(ye(),Ce("div",Fw,[I("div",{class:"spotlight",style:Fn({top:`${r.value.top}px`,left:`${r.value.left}px`,width:`${r.value.width}px`,height:`${r.value.height}px`})},null,4),I("div",{class:Je(["guide-card",a.value.place]),style:Fn(c.value)},[I("div",Nw,[I("h2",null,Re(a.value.title),1),I("span",Ow,Re(i.value+1)+" / "+Re(o.length),1)]),I("p",null,Re(a.value.body),1),I("div",Bw,[I("button",{class:"skip",type:"button",onClick:h[0]||(h[0]=y=>m())},"跳过引导"),I("button",{class:"next",type:"button",onClick:g},Re(l.value?"开始对局":"下一步"),1)])],6)])):Ft("",!0)}}),zw=Pt(kw,[["__scopeId","data-v-ea96397e"]]),Hw={class:"highlight-root","aria-live":"polite"},Vw={class:"label"},Gw={class:"sub"},Ww=wt({__name:"HighlightFx",setup(n){const e=Nt(),t=Oe(null);let i=null,r=!1,s=null;const o=Oe(null);let a=0,l=null;function c(d){let m=0;const g=d.filter(_=>_.faction==="player"&&(_.type==="place"||_.type==="spell"));for(let _=g.length-1;_>=0&&g[_].delta2>0;_-=1)m+=1;return m}function u(d,m,g){o.value={id:++a,label:d,sub:m,tier:g},!r&&i!==null&&i.burst(window.innerWidth/2,window.innerHeight*.38,g==="chain"?"255, 217, 138":"127, 232, 224",30),l!==null&&clearTimeout(l),l=setTimeout(()=>{o.value=null},1900)}function f(d){const m=e.game;if(m===null)return;const g=d.detail.match(/(\d+)\s*,\s*(\d+)\s*\)/);if(g!==null){const p=Number(g[1])-1,h=Number(g[2])-1,y=Xi(m,p,h);if(y.length>=4){u(`✦ 长连通 ×${y.length}`,"星轨绵延，共鸣回响","chain");return}}const _=c(m.log);_>=3&&u(`✦ 连续共鸣 ×${_}`,"连续回合正收益","combo")}return Ot(()=>{var d,m;return(m=(d=e.game)==null?void 0:d.log.length)!=null?m:0},(d,m)=>{if(e.game===null||d<=m)return;const g=e.game.log[d-1];g===void 0||g.faction!=="player"||g.type!=="place"||f(g)}),Ot(()=>{var d;return(d=e.game)==null?void 0:d.levelId},()=>{o.value=null,l!==null&&clearTimeout(l)}),on(()=>{var m;s=window.matchMedia("(prefers-reduced-motion: reduce)"),r=s.matches;const d=g=>{r=g.matches};(m=s.addEventListener)==null||m.call(s,"change",d),t.value!==null&&(i=Cr(t.value))}),an(()=>{var d;l!==null&&clearTimeout(l),(d=s==null?void 0:s.removeEventListener)==null||d.call(s,"change",()=>{}),i=null}),(d,m)=>(ye(),Ce("div",Hw,[I("canvas",{ref_key:"canvas",ref:t,class:"fx-canvas"},null,512),ct(ap,{name:"hl"},{default:cu(()=>[o.value!==null?(ye(),Ce("div",{key:o.value.id,class:Je(["highlight-card",o.value.tier])},[I("div",Vw,Re(o.value.label),1),I("div",Gw,Re(o.value.sub),1)],2)):Ft("",!0)]),_:1})]))}}),$w=Pt(Ww,[["__scopeId","data-v-5b4ba74c"]]),Xw={key:0,class:"game-view"},qw={class:"board-stage"},Yw=["aria-expanded"],Kw={class:"hud"},jw={class:"top"},Zw={class:"turn-hint-slot"},Jw={class:"bottom"},Qw={key:1,class:"empty"},eA=wt({__name:"GameView",setup(n){const e=Nt(),t=Oe(!1);return(i,r)=>xt(e).game!==null?(ye(),Ce("div",Xw,[I("div",qw,[ct(PT),ct(G1),ct(O1)]),ct(bw),ct(Dw),ct($w),ct(ww),ct(D1),I("button",{class:"side-toggle",type:"button","aria-expanded":t.value,onClick:r[0]||(r[0]=s=>t.value=!t.value)},Re(t.value?"收起面板":"战况 / 任务"),9,Yw),I("div",Kw,[I("div",jw,[ct(VT),I("div",Zw,[ct(Iw)])]),I("div",{class:Je(["left",{open:t.value}])},[ct(uw)],2),I("div",{class:Je(["right",{open:t.value}])},[ct(nw)],2),I("div",Jw,[ct(A1)])]),ct(xw),ct(zw)])):(ye(),Ce("div",Qw,"尚未开始对局"))}}),tA=Pt(eA,[["__scopeId","data-v-c676e0db"]]),nA={class:"settings"},iA={class:"card panel"},rA={class:"rows"},sA={class:"row"},oA={class:"choices"},aA={class:"row"},lA={class:"toggle-text"},cA={class:"row"},uA=wt({__name:"SettingsView",setup(n){const e=Nt();function t(){const i=e.settings.sound;e.toggleSound(),!i&&e.settings.sound&&Er("select")}return(i,r)=>(ye(),Ce("div",nA,[r[9]||(r[9]=I("div",{class:"nebula","aria-hidden":"true"},null,-1)),I("div",iA,[r[7]||(r[7]=I("header",{class:"card-head"},[I("p",{class:"eyebrow"},"SETTINGS"),I("h2",null,"设置"),I("p",{class:"sub"},"观星台的偏好与存档管理")],-1)),I("div",rA,[I("div",sA,[r[3]||(r[3]=I("div",{class:"row-label"},[I("span",{class:"row-title"},"画质档位"),I("small",null,"低画质关闭高像素比与粒子爆发")],-1)),I("div",oA,[I("button",{type:"button",class:Je({active:xt(e).settings.quality==="high"}),onClick:r[0]||(r[0]=s=>xt(e).setQuality("high"))},"高",2),I("button",{type:"button",class:Je({active:xt(e).settings.quality==="low"}),onClick:r[1]||(r[1]=s=>xt(e).setQuality("low"))},"低",2)])]),I("div",aA,[r[5]||(r[5]=I("div",{class:"row-label"},[I("span",{class:"row-title"},"音效提示"),I("small",null,"合成音效，开启时试听一声")],-1)),I("button",{class:Je(["toggle",{on:xt(e).settings.sound}]),type:"button",onClick:t},[r[4]||(r[4]=I("span",{class:"toggle-dot"},null,-1)),I("span",lA,Re(xt(e).settings.sound?"开启":"关闭"),1)],2)]),I("div",cA,[r[6]||(r[6]=I("div",{class:"row-label"},[I("span",{class:"row-title"},"存档与进度"),I("small",null,"清除本地存档、解锁与最佳成绩")],-1)),I("button",{class:"reset-btn",type:"button",onClick:r[2]||(r[2]=s=>xt(e).resetAll())},"重置全部进度")])]),r[8]||(r[8]=I("p",{class:"note"},"存档使用 localStorage：star-pact.save.v1 / progress.v1 / settings.v1。重置不可撤销。",-1))])]))}}),fA=Pt(uA,[["__scopeId","data-v-b3625614"]]),dA={class:"score-info"},hA={class:"card panel"},pA=wt({__name:"ScoreInfoView",setup(n){const e=[{item:"必做：着色器效果",done:"已实现",where:"src/render/shaders/*（6 个 GLSL ES 1.0 文件）",commit:"cae0284 feat(render)"},{item:"必做：完整可交互系统",done:"已实现",where:"src/core/* + src/ui/views/GameView.vue + src/state/store.ts",commit:"fa030e7 feat(core)"},{item:"加分：Git 多次提交",done:"已实现",where:"本地仓库历史（≥8 次规范提交）",commit:"git log --oneline"},{item:"可选：数据存储",done:"已实现",where:"src/state/persist.ts（localStorage 存档/读档/解锁）",commit:"阶段 7 提交"},{item:"终极：联机对战",done:"按最终要求不实现",where:"docs/GDD.md 备注",commit:"—"}];return(t,i)=>(ye(),Ce("div",dA,[I("div",hA,[i[1]||(i[1]=I("h2",null,"课程作业评分信息",-1)),I("table",null,[i[0]||(i[0]=I("thead",null,[I("tr",null,[I("th",null,"评分项"),I("th",null,"状态"),I("th",null,"实现位置"),I("th",null,"提交")])],-1)),I("tbody",null,[(ye(),Ce(dt,null,hn(e,r=>I("tr",{key:r.item},[I("td",null,Re(r.item),1),I("td",{class:Je(r.done==="已实现"?"ok":"muted")},Re(r.done),3),I("td",null,[I("code",null,Re(r.where),1)]),I("td",null,[I("code",null,Re(r.commit),1)])])),64))])]),i[2]||(i[2]=Ps('<h3 data-v-fde7239a>作业提交表字段（截图留存）</h3><table data-v-fde7239a><thead data-v-fde7239a><tr data-v-fde7239a><th data-v-fde7239a>项目名称</th><th data-v-fde7239a>是否使用Git</th><th data-v-fde7239a>代码托管平台</th><th data-v-fde7239a>Git仓库链接</th><th data-v-fde7239a>是否制作着色器</th><th data-v-fde7239a>着色器说明</th><th data-v-fde7239a>是否上线</th><th data-v-fde7239a>上线链接</th></tr></thead><tbody data-v-fde7239a><tr data-v-fde7239a><td data-v-fde7239a>星晴</td><td data-v-fde7239a>是</td><td data-v-fde7239a>GitHub</td><td data-v-fde7239a>待填写</td><td data-v-fde7239a>是</td><td data-v-fde7239a>FBM 星云 / Fresnel 全息 / 流光连线</td><td data-v-fde7239a>待填写</td><td data-v-fde7239a>待填写</td></tr></tbody></table><p class="note" data-v-fde7239a>完整映射与截图见 docs/评分信息表.md。</p>',3))])]))}}),mA=Pt(pA,[["__scopeId","data-v-fde7239a"]]),gA={class:"app-root"},_A=wt({__name:"App",setup(n){const e=Nt(),t=Fe(()=>e.route);on(()=>{e.restoreSettings(),Kv()}),Ot(()=>e.settings.sound,r=>jv(r),{immediate:!0});function i(){e.setRoute("menu")}return(r,s)=>(ye(),Ce("div",gA,[t.value==="menu"?(ye(),Ln(p0,{key:0})):t.value==="levels"?(ye(),Ln(k0,{key:1})):t.value==="game"?(ye(),Ln(tA,{key:2})):t.value==="settings"?(ye(),Ln(fA,{key:3})):t.value==="score"?(ye(),Ln(mA,{key:4})):Ft("",!0),t.value!=="menu"?(ye(),Ce("button",{key:5,class:"back-fab",type:"button",onClick:i},"返回主菜单")):Ft("",!0)]))}}),dm=rv(_A);dm.use(av());dm.mount("#app");
