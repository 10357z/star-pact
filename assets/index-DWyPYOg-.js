var gm=Object.defineProperty;var _m=(n,e,t)=>e in n?gm(n,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):n[e]=t;var nt=(n,e,t)=>_m(n,typeof e!="symbol"?e+"":e,t);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();/**
* @vue/shared v3.5.47
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/function Zc(n){const e=Object.create(null);for(const t of n.split(","))e[t]=1;return t=>t in e}const mt={},pr=[],ti=()=>{},Xd=()=>!1,Aa=n=>n.charCodeAt(0)===111&&n.charCodeAt(1)===110&&(n.charCodeAt(2)>122||n.charCodeAt(2)<97),Ca=n=>n.startsWith("onUpdate:"),Rt=Object.assign,Jc=(n,e)=>{const t=n.indexOf(e);t>-1&&n.splice(t,1)},vm=Object.prototype.hasOwnProperty,rt=(n,e)=>vm.call(n,e),ze=Array.isArray,ki=n=>us(n)==="[object Map]",aa=n=>us(n)==="[object Set]",ku=n=>us(n)==="[object Date]",qe=n=>typeof n=="function",Mt=n=>typeof n=="string",Un=n=>typeof n=="symbol",ut=n=>n!==null&&typeof n=="object",qd=n=>(ut(n)||qe(n))&&qe(n.then)&&qe(n.catch),Yd=Object.prototype.toString,us=n=>Yd.call(n),xm=n=>us(n).slice(8,-1),Kd=n=>us(n)==="[object Object]",Ra=n=>Mt(n)&&n!=="NaN"&&n[0]!=="-"&&""+parseInt(n,10)===n,Us=Zc(",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"),ym=1e4,Pa=n=>{let e=Object.create(null),t=0;return(i=>{const r=e[i];return r!==void 0?r:(++t>ym&&(e=Object.create(null),t=1),e[i]=n(i))})},Mm=/-\w/g,$n=Pa(n=>n.replace(Mm,e=>e.slice(1).toUpperCase())),Sm=/\B([A-Z])/g,Ar=Pa(n=>n.replace(Sm,"-$1").toLowerCase()),jd=Pa(n=>n.charAt(0).toUpperCase()+n.slice(1)),el=Pa(n=>n?`on${jd(n)}`:""),ei=(n,e)=>!Object.is(n,e),tl=(n,...e)=>{for(let t=0;t<n.length;t++)n[t](...e)},Zd=(n,e,t,i=!1)=>{Object.defineProperty(n,e,{configurable:!0,enumerable:!1,writable:i,value:t})},Em=n=>{const e=parseFloat(n);return isNaN(e)?n:e},bm=n=>{const e=Mt(n)?Number(n):NaN;return isNaN(e)?n:e};let zu;const La=()=>zu||(zu=typeof globalThis!="undefined"?globalThis:typeof self!="undefined"?self:typeof window!="undefined"?window:typeof global!="undefined"?global:{});function In(n){if(ze(n)){const e={};for(let t=0;t<n.length;t++){const i=n[t],r=Mt(i)?Cm(i):In(i);if(r)for(const s in r)e[s]=r[s]}return e}else if(Mt(n)||ut(n))return n}const Tm=/;(?![^(]*\))/g,wm=/:([^]+)/,Am=/"(?:[^"\\]|\\[^])*"|'(?:[^'\\]|\\[^])*'|\\[^]|\/\*[^]*?\*\//g;function Cm(n){const e={};return n.replace(Am,t=>t.startsWith("/*")?"":t).split(Tm).forEach(t=>{if(t){const i=t.split(wm);i.length>1&&(e[i[0].trim()]=i[1].trim())}}),e}function Ze(n){let e="";if(Mt(n))e=n;else if(ze(n))for(let t=0;t<n.length;t++){const i=Ze(n[t]);i&&(e+=i+" ")}else if(ut(n))for(const t in n)n[t]&&(e+=t+" ");return e.trim()}const Rm="itemscope,allowfullscreen,disablepictureinpicture,disableremoteplayback,formnovalidate,ismap,nomodule,novalidate,playsinline,readonly",Pm=Zc(Rm);function Jd(n){return!!n||n===""}function Lm(n,e,t){if(n.length!==e.length)return!1;let i=!0;for(let r=0;i&&r<n.length;r++)i=Da(n[r],e[r],t);return i}function Hu(n,e,t){if(n.size!==e.size)return!1;const i=Array.from(e),r=new Uint8Array(i.length);for(const s of n){let o=-1;for(let a=0;a<i.length;a++)if(!r[a]&&Da(s,i[a],t)){o=a;break}if(o<0)return!1;r[o]=1}return!0}function Dm(n,e,t){let i=ki(n),r=ki(e);if(i||r||(i=aa(n),r=aa(e),i||r))return i&&r?Hu(n,e,t):!1;const s=Object.keys(n).length,o=Object.keys(e).length;if(s!==o)return!1;for(const a in n){const l=rt(n,a),c=rt(e,a);if(l&&!c||!l&&c||!Da(n[a],e[a],t))return!1}return Gu(n)===Gu(e)}function Vu(n,e,t,i){t||(t=[new Map,new Map]);const[r,s]=t;if(r.has(n)||s.has(e))return r.get(n)===e&&s.get(e)===n;r.set(n,e),s.set(e,n);const o=i(n,e,t);return r.delete(n),s.delete(e),o}function Da(n,e,t){if(n===e)return!0;let i=ku(n),r=ku(e);return i||r?i&&r?n.getTime()===e.getTime():!1:(i=Un(n),r=Un(e),i||r?n===e:(i=ze(n),r=ze(e),i||r?i&&r?Vu(n,e,t,Lm):!1:(i=ut(n),r=ut(e),i||r?!i||!r?!1:Vu(n,e,t,Dm):String(n)===String(e))))}function Gu(n){return Object.getPrototypeOf(n)===null&&n[Symbol.toPrimitive]==null&&typeof n.toString!="function"&&typeof n.valueOf!="function"?us(n):String(n)}const Qd=n=>!!(n&&n.__v_isRef===!0),Pe=n=>Mt(n)?n:n==null?"":ze(n)||ut(n)&&(n.toString===Yd||!qe(n.toString))?Qd(n)?Pe(n.value):JSON.stringify(n,eh,2):String(n),eh=(n,e)=>Qd(e)?eh(n,e.value):ki(e)?{[`Map(${e.size})`]:[...e.entries()].reduce((t,[i,r],s)=>(t[nl(i,s)+" =>"]=r,t),{})}:aa(e)?{[`Set(${e.size})`]:[...e.values()].map(t=>nl(t))}:Un(e)?nl(e):ut(e)&&!ze(e)&&!Kd(e)?String(e):e,nl=(n,e="")=>{var t;return Un(n)?`Symbol(${(t=n.description)!=null?t:e})`:n};/**
* @vue/reactivity v3.5.47
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/let Ut;class Qc{constructor(e=!1){this.detached=e,this._active=!0,this._on=0,this.effects=[],this.cleanups=[],this._isPaused=!1,this._warnOnRun=!0,this.__v_skip=!0,!e&&Ut&&(Ut.active?(this.parent=Ut,this.index=(Ut.scopes||(Ut.scopes=[])).push(this)-1):(this._active=!1,this._warnOnRun=!1))}get active(){return this._active}pause(){if(this._active){this._isPaused=!0;let e,t;if(this.scopes){const i=this.scopes.slice();for(e=0,t=i.length;e<t;e++)i[e].pause()}for(e=0,t=this.effects.length;e<t;e++)this.effects[e].pause()}}resume(){if(this._active&&this._isPaused){this._isPaused=!1;let e,t;if(this.scopes){const r=this.scopes.slice();for(e=0,t=r.length;e<t;e++)r[e].resume()}const i=this.effects.slice();for(e=0,t=i.length;e<t;e++)i[e].resume()}}run(e){if(this._active){const t=Ut;try{return Ut=this,e()}finally{Ut=t}}}on(){++this._on===1&&(this.prevScope=Ut,Ut=this)}off(){if(this._on>0&&--this._on===0){if(Ut===this)Ut=this.prevScope;else{let e=Ut;for(;e;){if(e.prevScope===this){e.prevScope=this.prevScope;break}e=e.prevScope}}this.prevScope=void 0}}stop(e){if(this._active){this._active=!1;let t,i;for(t=0,i=this.effects.length;t<i;t++)this.effects[t].stop();for(this.effects.length=0,t=0,i=this.cleanups.length;t<i;t++)this.cleanups[t]();if(this.cleanups.length=0,this.scopes){const r=this.scopes.slice();for(t=0,i=r.length;t<i;t++)r[t].stop(!0);this.scopes.length=0}if(!this.detached&&this.parent&&!e){const r=this.parent.scopes.pop();r&&r!==this&&(this.parent.scopes[this.index]=r,r.index=this.index)}this.parent=void 0}}}function th(n){return new Qc(n)}function eu(){return Ut}function nh(n,e=!1){Ut&&(Ut.active?Ut.cleanups.push(n):n())}let vt;const il=new WeakSet;class ih{constructor(e){this.fn=e,this.deps=void 0,this.depsTail=void 0,this.flags=5,this.next=void 0,this.cleanup=void 0,this.scheduler=void 0,Ut&&(Ut.active?Ut.effects.push(this):this.flags&=-2)}pause(){this.flags|=64}resume(){this.flags&64&&(this.flags&=-65,il.has(this)&&(il.delete(this),this.trigger()))}notify(){this.flags&2&&!(this.flags&32)||this.flags&8||sh(this)}run(){if(!(this.flags&1))return this.fn();this.flags|=2,Wu(this),oh(this);const e=vt,t=Xn;vt=this,Xn=!0;try{return this.fn()}finally{ah(this),vt=e,Xn=t,this.flags&=-3}}stop(){if(this.flags&1){for(let e=this.deps;e;e=e.nextDep)iu(e);this.deps=this.depsTail=void 0,Wu(this),this.onStop&&this.onStop(),this.flags&=-2}}trigger(){this.flags&64?il.add(this):this.scheduler?this.scheduler():this.runIfDirty()}runIfDirty(){$l(this)&&this.run()}get dirty(){return $l(this)}}let rh=0,Is,Ns;function sh(n,e=!1){if(n.flags|=8,e){n.next=Ns,Ns=n;return}n.next=Is,Is=n}function tu(){rh++}function nu(){if(--rh>0)return;if(Ns){let e=Ns;for(Ns=void 0;e;){const t=e.next;e.next=void 0,e.flags&=-9,e=t}}let n;for(;Is;){let e=Is;for(Is=void 0;e;){const t=e.next;if(e.next=void 0,e.flags&=-9,e.flags&1)try{e.trigger()}catch(i){n||(n=i)}e=t}}if(n)throw n}function oh(n){for(let e=n.deps;e;e=e.nextDep)e.version=-1,e.prevActiveLink=e.dep.activeLink,e.dep.activeLink=e}function ah(n){let e,t=n.depsTail,i=t;for(;i;){const r=i.prevDep;i.version===-1?(i===t&&(t=r),iu(i),Um(i)):e=i,i.dep.activeLink=i.prevActiveLink,i.prevActiveLink=void 0,i=r}n.deps=e,n.depsTail=t}function $l(n){for(let e=n.deps;e;e=e.nextDep)if(e.dep.version!==e.version||e.dep.computed&&(lh(e.dep.computed)||e.dep.version!==e.version))return!0;return!!n._dirty}function lh(n){if(n.flags&4&&!(n.flags&16)||(n.flags&=-17,n.globalVersion===Gs)||(n.globalVersion=Gs,!n.isSSR&&n.flags&128&&(!n.deps&&!n._dirty||!$l(n))))return;n.flags|=2;const e=n.dep,t=vt,i=Xn;vt=n,Xn=!0;try{oh(n);const r=n.fn(n._value);(e.version===0||ei(r,n._value))&&(n.flags|=128,n._value=r,e.version++)}catch(r){throw e.version++,r}finally{vt=t,Xn=i,ah(n),n.flags&=-3}}function iu(n,e=!1){const{dep:t,prevSub:i,nextSub:r}=n;if(i&&(i.nextSub=r,n.prevSub=void 0),r&&(r.prevSub=i,n.nextSub=void 0),t.subs===n&&(t.subs=i,!i&&t.computed)){t.computed.flags&=-5;for(let s=t.computed.deps;s;s=s.nextDep)iu(s,!0)}!e&&!--t.sc&&t.map&&t.map.delete(t.key)}function Um(n){const{prevDep:e,nextDep:t}=n;e&&(e.nextDep=t,n.prevDep=void 0),t&&(t.prevDep=e,n.nextDep=void 0)}let Xn=!0;const ch=[];function ni(){ch.push(Xn),Xn=!1}function ii(){const n=ch.pop();Xn=n===void 0?!0:n}function Wu(n){const{cleanup:e}=n;if(n.cleanup=void 0,e){const t=vt;vt=void 0;try{e()}finally{vt=t}}}let Gs=0;class Im{constructor(e,t){this.sub=e,this.dep=t,this.version=t.version,this.nextDep=this.prevDep=this.nextSub=this.prevSub=this.prevActiveLink=void 0}}class ru{constructor(e){this.computed=e,this.version=0,this.activeLink=void 0,this.subs=void 0,this.map=void 0,this.key=void 0,this.sc=0,this.__v_skip=!0}track(e){if(!vt||!Xn||vt===this.computed)return;let t=this.activeLink;if(t===void 0||t.sub!==vt)t=this.activeLink=new Im(vt,this),vt.deps?(t.prevDep=vt.depsTail,vt.depsTail.nextDep=t,vt.depsTail=t):vt.deps=vt.depsTail=t,uh(t);else if(t.version===-1&&(t.version=this.version,t.nextDep)){const i=t.nextDep;i.prevDep=t.prevDep,t.prevDep&&(t.prevDep.nextDep=i),t.prevDep=vt.depsTail,t.nextDep=void 0,vt.depsTail.nextDep=t,vt.depsTail=t,vt.deps===t&&(vt.deps=i)}return t}trigger(e){this.version++,Gs++,this.notify(e)}notify(e){tu();try{for(let t=this.subs;t;t=t.prevSub)t.sub.notify()&&t.sub.dep.notify()}finally{nu()}}}function uh(n){if(n.dep.sc++,n.sub.flags&4){const e=n.dep.computed;if(e&&!n.dep.subs){e.flags|=20;for(let i=e.deps;i;i=i.nextDep)uh(i)}const t=n.dep.subs;t!==n&&(n.prevSub=t,t&&(t.nextSub=n)),n.dep.subs=n}}const la=new WeakMap,_r=Symbol(""),Xl=Symbol(""),ts=Symbol("");function Gt(n,e,t){if(Xn&&vt){let i=la.get(n);i||la.set(n,i=new Map);let r=i.get(t);r||(i.set(t,r=new ru),r.map=i,r.key=t),r.track()}}function gi(n,e,t,i,r,s){const o=la.get(n);if(!o){Gs++;return}const a=l=>{l&&l.trigger()};if(tu(),e==="clear")o.forEach(a);else{const l=ze(n),c=l&&Ra(t);if(l&&t==="length"){const u=Number(i);o.forEach((f,d)=>{(d==="length"||d===ts||!Un(d)&&d>=u)&&a(f)})}else switch((t!==void 0||o.has(void 0))&&a(o.get(t)),c&&a(o.get(ts)),e){case"add":l?c&&a(o.get("length")):(a(o.get(_r)),ki(n)&&a(o.get(Xl)));break;case"delete":l||(a(o.get(_r)),ki(n)&&a(o.get(Xl)));break;case"set":ki(n)&&a(o.get(_r));break}}nu()}function Nm(n,e){const t=la.get(n);return t&&t.get(e)}function Pr(n){const e=et(n);return e===n||(Gt(e,"iterate",ts),fn(n))?e:Yn(n)?qn(n)?e.map(t=>Gi(Mn(t))):e.map(Gi):e.map(Mn)}function Ua(n){return Gt(n=et(n),"iterate",ts),n}const Fm=n=>Gi(Mn(n));function pi(n){return Yn(n)?qn(n)?Fm:Gi:Mn}const Om={__proto__:null,[Symbol.iterator](){return rl(this,Symbol.iterator,pi(this))},concat(...n){return Pr(this).concat(...n.map(e=>ze(e)?Pr(e):e))},entries(){const n=pi(this);return rl(this,"entries",e=>(e[1]=n(e[1]),e))},every(n,e){return si(this,"every",n,e,void 0,arguments)},filter(n,e){return si(this,"filter",n,e,t=>t.map(pi(this)),arguments)},find(n,e){return si(this,"find",n,e,t=>pi(this)(t),arguments)},findIndex(n,e){return si(this,"findIndex",n,e,void 0,arguments)},findLast(n,e){return si(this,"findLast",n,e,t=>pi(this)(t),arguments)},findLastIndex(n,e){return si(this,"findLastIndex",n,e,void 0,arguments)},forEach(n,e){return si(this,"forEach",n,e,void 0,arguments)},includes(...n){return sl(this,"includes",n)},indexOf(...n){return sl(this,"indexOf",n)},join(n){return Pr(this).join(n)},lastIndexOf(...n){return sl(this,"lastIndexOf",n)},map(n,e){return si(this,"map",n,e,void 0,arguments)},pop(){return _s(this,"pop")},push(...n){return _s(this,"push",n)},reduce(n,...e){return Xu(this,"reduce",n,e)},reduceRight(n,...e){return Xu(this,"reduceRight",n,e)},shift(){return _s(this,"shift")},some(n,e){return si(this,"some",n,e,void 0,arguments)},splice(...n){return _s(this,"splice",n)},toReversed(){return Pr(this).toReversed()},toSorted(n){return Pr(this).toSorted(n)},toSpliced(...n){return Pr(this).toSpliced(...n)},unshift(...n){return _s(this,"unshift",n)},values(){return rl(this,"values",pi(this))}};function rl(n,e,t){const i=Ua(n),r=i[e],s=r.call(i);if(i!==n&&!fn(n)){if(s[Symbol.toStringTag]==="Array Iterator"){const o=Object.create(Object.getPrototypeOf(s));return o.next=()=>$u(s.next(),t),r!==fh[e]&&Object.defineProperties(o,{return:{get(){const a=s.return;return typeof a=="function"?a.bind(s):a}},throw:{get(){const a=s.throw;return typeof a=="function"?a.bind(s):a}}}),o}s._next=s.next,s.next=()=>$u(s._next(),t)}return s}function $u(n,e){return n.done||(n.value=e(n.value)),n}const fh=Array.prototype;function si(n,e,t,i,r,s){const o=Ua(n),a=o!==n&&!fn(n),l=o[e];if(l!==fh[e]){const f=l.apply(n,s);return a?Mn(f):f}let c=t;if(o!==n)if(a){const f=pi(n);c=function(d,m){return t.call(this,f(d),m,n)}}else t.length>2&&(c=function(f,d){return t.call(this,f,d,n)});const u=l.call(o,c,i);return a&&r?r(u):u}function Xu(n,e,t,i){const r=Ua(n),s=r!==n&&!fn(n);let o=t,a=!1;if(r!==n)if(s){const c=pi(n);a=i.length===0,o=function(u,f,d){return a&&(a=!1,u=c(u)),t.call(this,u,c(f),d,n)}}else t.length>3&&(o=function(c,u,f){return t.call(this,c,u,f,n)});const l=r[e](o,...i);return a?pi(n)(l):l}function sl(n,e,t){const i=et(n);Gt(i,"iterate",ts);const r=i[e](...t);return(r===-1||r===!1)&&Na(t[0])?(t[0]=et(t[0]),i[e](...t)):r}function _s(n,e,t=[]){ni(),tu();const i=et(n)[e].apply(n,t);return nu(),ii(),i}const Bm=Zc("__proto__,__v_isRef,__isVue"),dh=new Set(Object.getOwnPropertyNames(Symbol).filter(n=>n!=="arguments"&&n!=="caller").map(n=>Symbol[n]).filter(Un));function km(n){Un(n)||(n=String(n));const e=et(this);return Gt(e,"has",n),e.hasOwnProperty(n)}class hh{constructor(e=!1,t=!1){this._isReadonly=e,this._isShallow=t}get(e,t,i){if(t==="__v_skip")return e.__v_skip;const r=this._isReadonly,s=this._isShallow;if(t==="__v_isReactive")return!r;if(t==="__v_isReadonly")return r;if(t==="__v_isShallow")return s;if(t==="__v_raw")return i===(r?s?Km:_h:s?gh:mh).get(e)||Object.getPrototypeOf(e)===Object.getPrototypeOf(i)?e:void 0;const o=ze(e);if(!r){let l;if(o&&(l=Om[t]))return l;if(t==="hasOwnProperty")return km}const a=Reflect.get(e,t,St(e)?e:i);if((Un(t)?dh.has(t):Bm(t))||(r||Gt(e,"get",t),s))return a;if(St(a)){const l=o&&Ra(t)?a:a.value;return r&&ut(l)?Yl(l):l}return ut(a)?r?Yl(a):Ia(a):a}}class ph extends hh{constructor(e=!1){super(!1,e)}set(e,t,i,r){let s=e[t];const o=ze(e)&&Ra(t);if(!this._isShallow){const c=Yn(s);if(!fn(i)&&!Yn(i)&&(s=et(s),i=et(i)),!o&&St(s)&&!St(i))return c||(s.value=i),!0}const a=o?Number(t)<e.length:rt(e,t),l=Reflect.set(e,t,i,St(e)?e:r);return e===et(r)&&l&&(a?ei(i,s)&&gi(e,"set",t,i):gi(e,"add",t,i)),l}deleteProperty(e,t){const i=rt(e,t);e[t];const r=Reflect.deleteProperty(e,t);return r&&i&&gi(e,"delete",t,void 0),r}has(e,t){const i=Reflect.has(e,t);return(!Un(t)||!dh.has(t))&&Gt(e,"has",t),i}ownKeys(e){return Gt(e,"iterate",ze(e)?"length":_r),Reflect.ownKeys(e)}}class zm extends hh{constructor(e=!1){super(!0,e)}set(e,t){return!0}deleteProperty(e,t){return!0}}const Hm=new ph,Vm=new zm,Gm=new ph(!0);const ql=n=>n,xo=n=>Reflect.getPrototypeOf(n);function Wm(n,e,t){return function(...i){const r=this.__v_raw,s=et(r),o=ki(s),a=n==="entries"||n===Symbol.iterator&&o,l=n==="keys"&&o,c=r[n](...i),u=t?ql:e?Gi:Mn;return!e&&Gt(s,"iterate",l?Xl:_r),Rt(Object.create(c),{next(){const{value:f,done:d}=c.next();return d?{value:f,done:d}:{value:a?[u(f[0]),u(f[1])]:u(f),done:d}}})}}function yo(n){return function(...e){return n==="delete"?!1:n==="clear"?void 0:this}}function $m(n,e){const t={get(r){const s=this.__v_raw,o=et(s),a=et(r);n||(ei(r,a)&&Gt(o,"get",r),Gt(o,"get",a));const{has:l}=xo(o),c=e?ql:n?Gi:Mn;if(l.call(o,r))return c(s.get(r));if(l.call(o,a))return c(s.get(a));s!==o&&s.get(r)},get size(){const r=this.__v_raw;return!n&&Gt(et(r),"iterate",_r),r.size},has(r){const s=this.__v_raw,o=et(s),a=et(r);return n||(ei(r,a)&&Gt(o,"has",r),Gt(o,"has",a)),r===a?s.has(r):s.has(r)||s.has(a)},forEach(r,s){const o=this,a=o.__v_raw,l=et(a),c=e?ql:n?Gi:Mn;return!n&&Gt(l,"iterate",_r),a.forEach((u,f)=>r.call(s,c(u),c(f),o))}};return Rt(t,n?{add:yo("add"),set:yo("set"),delete:yo("delete"),clear:yo("clear")}:{add(r){const s=et(this),o=xo(s),a=et(r),l=!e&&!fn(r)&&!Yn(r)?a:r;return o.has.call(s,l)||ei(r,l)&&o.has.call(s,r)||ei(a,l)&&o.has.call(s,a)||(s.add(l),gi(s,"add",l,l)),this},set(r,s){!e&&!fn(s)&&!Yn(s)&&(s=et(s));const o=et(this),{has:a,get:l}=xo(o);let c=a.call(o,r);c||(r=et(r),c=a.call(o,r));const u=l.call(o,r);return o.set(r,s),c?ei(s,u)&&gi(o,"set",r,s):gi(o,"add",r,s),this},delete(r){const s=et(this),{has:o,get:a}=xo(s);let l=o.call(s,r);l||(r=et(r),l=o.call(s,r)),a&&a.call(s,r);const c=s.delete(r);return l&&gi(s,"delete",r,void 0),c},clear(){const r=et(this),s=r.size!==0,o=r.clear();return s&&gi(r,"clear",void 0,void 0),o}}),["keys","values","entries",Symbol.iterator].forEach(r=>{t[r]=Wm(r,n,e)}),t}function su(n,e){const t=$m(n,e);return(i,r,s)=>r==="__v_isReactive"?!n:r==="__v_isReadonly"?n:r==="__v_isShallow"?e:r==="__v_raw"?i:Reflect.get(rt(t,r)&&r in i?t:i,r,s)}const Xm={get:su(!1,!1)},qm={get:su(!1,!0)},Ym={get:su(!0,!1)};const mh=new WeakMap,gh=new WeakMap,_h=new WeakMap,Km=new WeakMap;function jm(n){switch(n){case"Object":case"Array":return 1;case"Map":case"Set":case"WeakMap":case"WeakSet":return 2;default:return 0}}function Ia(n){return Yn(n)?n:ou(n,!1,Hm,Xm,mh)}function Zm(n){return ou(n,!1,Gm,qm,gh)}function Yl(n){return ou(n,!0,Vm,Ym,_h)}function ou(n,e,t,i,r){if(!ut(n)||n.__v_raw&&!(e&&n.__v_isReactive)||n.__v_skip||!Object.isExtensible(n))return n;const s=r.get(n);if(s)return s;const o=jm(xm(n));if(o===0)return n;const a=new Proxy(n,o===2?i:t);return r.set(n,a),a}function qn(n){return Yn(n)?qn(n.__v_raw):!!(n&&n.__v_isReactive)}function Yn(n){return!!(n&&n.__v_isReadonly)}function fn(n){return!!(n&&n.__v_isShallow)}function Na(n){return n?!!n.__v_raw:!1}function et(n){const e=n&&n.__v_raw;return e?et(e):n}function au(n){return!rt(n,"__v_skip")&&Object.isExtensible(n)&&Zd(n,"__v_skip",!0),n}const Mn=n=>ut(n)?Ia(n):n,Gi=n=>ut(n)?Yl(n):n;function St(n){return n?n.__v_isRef===!0:!1}function Oe(n){return Jm(n,!1)}function Jm(n,e){return St(n)?n:new Qm(n,e)}class Qm{constructor(e,t){this.dep=new ru,this.__v_isRef=!0,this.__v_isShallow=!1,this._rawValue=t?e:et(e),this._value=t?e:Mn(e),this.__v_isShallow=t}get value(){return this.dep.track(),this._value}set value(e){const t=this._rawValue,i=this.__v_isShallow||fn(e)||Yn(e);e=i?e:et(e),ei(e,t)&&(this._rawValue=e,this._value=i?e:Mn(e),this.dep.trigger())}}function xt(n){return St(n)?n.value:n}const eg={get:(n,e,t)=>e==="__v_raw"?n:xt(Reflect.get(n,e,t)),set:(n,e,t,i)=>{const r=n[e];return St(r)&&!St(t)?(r.value=t,!0):Reflect.set(n,e,t,i)}};function vh(n){return qn(n)?n:new Proxy(n,eg)}function tg(n){const e=ze(n)?new Array(n.length):{};for(const t in n)e[t]=ig(n,t);return e}class ng{constructor(e,t,i){this._object=e,this._defaultValue=i,this.__v_isRef=!0,this._value=void 0,this._key=Un(t)?t:String(t),this._raw=et(e);let r=!0,s=e;if(!ze(e)||Un(this._key)||!Ra(this._key))do r=!Na(s)||fn(s);while(r&&(s=s.__v_raw));this._shallow=r}get value(){let e=this._object[this._key];return this._shallow&&(e=xt(e)),this._value=e===void 0?this._defaultValue:e}set value(e){if(this._shallow&&St(this._raw[this._key])){const t=this._object[this._key];if(St(t)){t.value=e;return}}this._object[this._key]=e}get dep(){return Nm(this._raw,this._key)}}function ig(n,e,t){return new ng(n,e,t)}class rg{constructor(e,t,i){this.fn=e,this.setter=t,this._value=void 0,this.dep=new ru(this),this.__v_isRef=!0,this.deps=void 0,this.depsTail=void 0,this.flags=16,this.globalVersion=Gs-1,this.next=void 0,this.effect=this,this.__v_isReadonly=!t,this.isSSR=i}notify(){if(this.flags|=16,!(this.flags&8)&&vt!==this)return sh(this,!0),!0}get value(){const e=this.dep.track();return lh(this),e&&(e.version=this.dep.version),this._value}set value(e){this.setter&&this.setter(e)}}function sg(n,e,t=!1){let i,r;return qe(n)?i=n:(i=n.get,r=n.set),new rg(i,r,t)}const Mo={},ca=new WeakMap;let sr;function og(n,e=!1,t=sr){if(t){let i=ca.get(t);i||ca.set(t,i=[]),i.push(n)}}function ag(n,e,t=mt){const{immediate:i,deep:r,once:s,scheduler:o,augmentJob:a,call:l,onStop:c}=t,u=L=>r?L:fn(L)||r===!1||r===0?jn(L,1):jn(L);let f,d,m,g,_=!1,p=!1;if(St(n)?(d=()=>n.value,_=fn(n)):qn(n)?(d=()=>u(n),_=!0):ze(n)?(p=!0,_=n.some(L=>qn(L)||fn(L)),d=()=>n.map(L=>{if(St(L))return L.value;if(qn(L))return u(L);if(qe(L))return l?l(L,2):L()})):qe(n)?e?d=l?()=>l(n,2):n:d=()=>{if(m){ni();try{m()}finally{ii()}}const L=sr;sr=f;try{return l?l(n,3,[g]):n(g)}finally{sr=L}}:d=ti,e&&r){const L=d,R=r===!0?1/0:r;d=()=>jn(L(),p?R+1:R)}const h=eu(),S=()=>{f.stop(),h&&h.active&&Jc(h.effects,f)};let y=!1;if(s&&e){const L=e;e=(...R)=>{y=!0;try{return L(...R)}finally{S()}}}let M=p?new Array(n.length).fill(Mo):Mo;const D=L=>{if(!(y||!(f.flags&1)||!f.dirty&&!L))if(e){const R=f.run();if(L||r||_||(p?R.some((P,E)=>ei(P,M[E])):ei(R,M))){const P=sr;ni();try{m&&m(),sr=f;const E=[R,M===Mo?void 0:p&&M[0]===Mo?[]:M,g];M=R,l?l(e,3,E):e(...E)}finally{sr=P,ii()}}}else f.run()};return a&&a(D),f=new ih(d),f.scheduler=o?()=>o(D,!1):D,g=L=>og(L,!1,f),m=f.onStop=()=>{const L=ca.get(f);if(L){if(l)l(L,4);else for(const R of L)R();ca.delete(f)}},c&&(f.onStop=()=>{m(),c()}),e?i?D(!0):M=f.run():o?o(D.bind(null,!0),!0):f.run(),S.pause=f.pause.bind(f),S.resume=f.resume.bind(f),S.stop=S,S}function jn(n,e=1/0,t){if(e<=0||!ut(n)||n.__v_skip||(t=t||new Map,(t.get(n)||0)>=e))return n;if(t.set(n,e),e--,St(n))jn(n.value,e,t);else if(ze(n))if(qn(n)&&!Yn(n)&&!fn(n)){const i=et(n);Gt(i,"iterate",ts);for(let r=0;r<i.length;r++){const s=i[r];jn(St(s)?s:Mn(s),e,t)}}else for(let i=0;i<n.length;i++)jn(n[i],e,t);else if(aa(n)||ki(n))n.forEach(i=>{jn(i,e,t)});else if(Kd(n)){for(const r in n)jn(n[r],e,t);const i=et(n);for(const r of Object.getOwnPropertySymbols(i))Object.prototype.propertyIsEnumerable.call(i,r)&&jn(n[r],e,t)}return n}/**
* @vue/runtime-core v3.5.47
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/function ro(n,e,t,i){try{return i?n(...i):n()}catch(r){Fa(r,e,t)}}function Nn(n,e,t,i){if(qe(n)){const r=ro(n,e,t,i);return r&&qd(r)&&r.catch(s=>{Fa(s,e,t,void 0,!0)}),r}if(ze(n)){const r=[];for(let s=0;s<n.length;s++)r.push(Nn(n[s],e,t,i));return r}}function Fa(n,e,t,i=!0,r=!1){const s=e?e.vnode:null,{errorHandler:o,throwUnhandledErrorInProduction:a}=e&&e.appContext.config||mt;if(e){let l=e.parent;const c=e.proxy,u=`https://vuejs.org/error-reference/#runtime-${t}`;for(;l;){const f=l.ec;if(f&&!l.isUnmounted&&(!r||l.scope.active)){for(let d=0;d<f.length;d++)if(f[d](n,c,u)===!1)return}l=l.parent}if(o){ni(),ro(o,null,10,[n,c,u]),ii();return}}lg(n,t,s,i,a)}function lg(n,e,t,i=!0,r=!1){if(r)throw n;console.error(n)}const tn=[];let Gn=-1;const Zn=[];let Ni=null,qr=0;const xh=Promise.resolve();let ua=null;function Mr(n){const e=ua||xh;return n?e.then(this?n.bind(this):n):e}function cg(n){let e=Gn+1,t=tn.length;for(;e<t;){const i=e+t>>>1,r=tn[i],s=Ws(r);s<n||s===n&&r.flags&2?e=i+1:t=i}return e}function Oa(n){if(!(n.flags&1)){const e=Ws(n),t=tn[tn.length-1];!t||!(n.flags&2)&&e>=Ws(t)?tn.push(n):tn.splice(cg(e),0,n),n.flags|=1,yh()}}function yh(){ua||(ua=xh.then(Eh))}function ug(n){if(!ze(n))Ni&&n.id===-1?Ni.splice(qr+1,0,n):n.flags&1||(Zn.push(n),n.flags|=1);else for(let e=0;e<n.length;e++)Zn.push(n[e]);yh()}function Mh(n,e,t,i=Gn+1){for(;i<tn.length;i++){const r=tn[i];if(r&&r.flags&2){if(n&&r.id!==n.uid||e!==void 0&&!(r.id>=e))continue;tn.splice(i,1),i=n?i-1:Gn,r.flags&4&&(r.flags&=-2),r(),r.flags&4||(r.flags&=-2)}}}function Sh(n,e,t=0){if(Zn.length){let i=Zn,r=0;if(e){i=[];for(let o=0;o<Zn.length;o++){const a=Zn[o];(a.i!==void 0?!a.i||a.i.uid<t:e.has(a))?Zn[r++]=a:i.push(a)}}const s=[...new Set(i)].sort((o,a)=>Ws(o)-Ws(a));if(Zn.length=r,Ni){for(let o=0;o<s.length;o++)Ni.push(s[o]);return}for(Ni=s,qr=0;qr<Ni.length;qr++){const o=Ni[qr];o.flags&4&&(o.flags&=-2),o.flags&8||o(),o.flags&=-2}Ni=null,qr=0}}let ol=!1;function fg(n,e){if(ol){n();return}const t=e===void 0?void 0:new Set(Zn);n(),ol=!0;try{Mh(void 0,e),Sh(void 0,t,e)}finally{ol=!1}}const Ws=n=>n.id==null?n.flags&2?-1:1/0:n.id;function Eh(n){try{for(Gn=0;Gn<tn.length;Gn++){const e=tn[Gn];e&&!(e.flags&8)&&(e.flags&4&&(e.flags&=-2),ro(e,e.i,e.i?15:14),e.flags&4||(e.flags&=-2))}}finally{for(;Gn<tn.length;Gn++){const e=tn[Gn];e&&(e.flags&=-2)}Gn=-1,tn.length=0,Sh(),ua=null,(tn.length||Zn.length)&&Eh()}}let Pn=null,bh=null;function fa(n){const e=Pn;return Pn=n,bh=n&&n.type.__scopeId||null,e}function lu(n,e=Pn,t){if(!e||n._n)return n;const i=(...r)=>{i._d&&ma(-1);const s=fa(e),o=yr.length;let a;try{a=n(...r)}finally{for(let l=yr.length;l>o;l--)jh();fa(s),i._d&&ma(1)}return a};return i._n=!0,i._c=!0,i._d=!0,i}function dg(n,e){if(Pn===null)return n;const t=Ga(Pn),i=n.dirs||(n.dirs=[]);for(let r=0;r<e.length;r++){let[s,o,a,l=mt]=e[r];s&&(qe(s)&&(s={mounted:s,updated:s}),s.deep&&jn(o),i.push({dir:s,instance:t,value:o,oldValue:void 0,arg:a,modifiers:l}))}return n}function Ki(n,e,t,i){let r=n;if(i==="beforeMount")n._mount=n;else if(i==="beforeUpdate"){const a=e&&e._mount;a&&(a._latest=n,n._mount=a)}else if(i==="mounted"){const a=n._latest;n._mount=n._latest=void 0,a&&(r=a,a._mount=void 0)}const s=r.dirs,o=e&&e.dirs;for(let a=0;a<s.length;a++){let l=s[a];o?l.oldValue=o[a].value:i==="mounted"&&l.oldValue!==void 0&&(l=Rt({},l,{oldValue:void 0}));let c=l.dir[i];c&&(ni(),Nn(c,t,8,[n.el,l,r,e]),ii())}}function hg(n,e){if(nn){let t=nn.provides;const i=nn.parent&&nn.parent.provides;i===t&&(t=nn.provides=Object.create(i)),t[n]=e}}function Fs(n,e,t=!1){const i=du();if(i||xr){let r=xr?xr._context.provides:i?i.parent==null||i.ce?i.vnode.appContext&&i.vnode.appContext.provides:i.parent.provides:void 0;if(r&&n in r)return r[n];if(arguments.length>1)return t&&qe(e)?e.call(i&&i.proxy):e}}function pg(){return!!(du()||xr)}const mg=Symbol.for("v-scx"),gg=()=>Fs(mg);function Ft(n,e,t){return Th(n,e,t)}function Th(n,e,t=mt){const{immediate:i,deep:r,flush:s,once:o}=t,a=Rt({},t),l=e&&i||!e&&s!=="post";let c;if(js){if(s==="sync"){const g=gg();c=g.__watcherHandles||(g.__watcherHandles=[])}else if(!l){const g=()=>{};return g.stop=ti,g.resume=ti,g.pause=ti,g}}let u=nn,f;if(u&&eu()!==u.scope)if(u.scope.active){const g=u.scope.run(()=>new Qc);g.run(()=>nh(()=>Promise.resolve().then(()=>{u=null,f&&(f.i=null)}))),a.onStop=()=>g.stop()}else u=null;a.call=(g,_,p)=>Nn(g,u,_,p);let d=!1;s==="post"?a.scheduler=g=>{g.i=u,Yt(g,u&&u.suspense)}:s!=="sync"&&(d=!0,a.scheduler=(g,_)=>{_?g():Oa(g)}),a.augmentJob=g=>{f=g,e&&(g.flags|=4),d&&(g.flags|=2,u&&(g.id=u.uid,g.i=u))};const m=ag(n,e,a);return js&&(c?c.push(m):l&&m()),m}function _g(n,e,t){const i=this.proxy,r=Mt(n)?n.includes(".")?wh(i,n):()=>i[n]:n.bind(i,i);let s;qe(e)?s=e:(s=e.handler,t=e);const o=so(this),a=Th(r,s.bind(i),t);return o(),a}function wh(n,e){const t=e.split(".");return()=>{let i=n;for(let r=0;r<t.length&&i;r++)i=i[t[r]];return i}}const Ui=new WeakMap,Ah=Symbol("_vte"),Ba=n=>n.__isTeleport,cr=n=>n&&(n.disabled||n.disabled===""),vg=n=>n&&(n.defer||n.defer===""),qu=n=>typeof SVGElement!="undefined"&&n instanceof SVGElement,Yu=n=>typeof MathMLElement=="function"&&n instanceof MathMLElement,Kl=(n,e)=>{const t=n&&n.to;return Mt(t)?e?e(t):null:t},xg={name:"Teleport",__isTeleport:!0,process(n,e,t,i,r,s,o,a,l,c){const{mc:u,pc:f,pbc:d,o:{insert:m,querySelector:g,createText:_,createComment:p,parentNode:h}}=c,S=cr(e.props);let{dynamicChildren:y}=e;const M=(R,P,E)=>{R.shapeFlag&16&&u(R.children,P,E,r,s,o,a,l)},D=(R=e)=>{const P=cr(R.props),E=R.target=Kl(R.props,g),v=jl(E,R,_,m);E&&(o!=="svg"&&qu(E)?o="svg":o!=="mathml"&&Yu(E)&&(o="mathml"),r&&r.isCE&&(r.ce._teleportTargets||(r.ce._teleportTargets=new Set)).add(E),P||(M(R,E,v),Rs(R,!1)))},L=R=>{const P=()=>{if(Ui.get(R)===P){if(Ui.delete(R),cr(R.props)){const E=h(R.el)||t;M(R,E,R.anchor),Rs(R,!0)}D(R)}};Ui.set(R,P),Yt(P,s)};if(n==null){const R=e.el=_(""),P=e.anchor=_("");if(m(R,t,i),m(P,t,i),vg(e.props)||s&&s.pendingBranch){L(e);return}S&&(M(e,t,P),Rs(e,!0)),D()}else{e.el=n.el;const R=e.anchor=n.anchor,P=Ui.get(n);if(P){P.flags|=8,Ui.delete(n),L(e);return}e.targetStart=n.targetStart;const E=e.target=n.target,v=e.targetAnchor=n.targetAnchor,U=cr(n.props),T=U?t:E,I=U?R:v;if(o==="svg"||qu(E)?o="svg":(o==="mathml"||Yu(E))&&(o="mathml"),y?(d(n.dynamicChildren,y,T,r,s,o,a),fu(n,e,!0)):l||f(n,e,T,I,r,s,o,a,!1),S)U?e.props&&n.props&&e.props.to!==n.props.to&&(e.props.to=n.props.to):So(e,t,R,c,1);else if((e.props&&e.props.to)!==(n.props&&n.props.to)){const O=Kl(e.props,g);O&&(e.target=O,So(e,O,null,c,0))}else U&&So(e,E,v,c,1);Rs(e,S)}},remove(n,e,t,{um:i,o:{remove:r}},s){const{shapeFlag:o,children:a,anchor:l,targetStart:c,targetAnchor:u,target:f,props:d}=n,m=cr(d),g=s||!m,_=Ui.get(n);if(_&&(_.flags|=8,Ui.delete(n)),f&&(r(c),r(u)),s&&r(l),!_&&(m||f)&&o&16)for(let p=0;p<a.length;p++){const h=a[p];i(h,e,t,g,!!h.dynamicChildren)}},move:So,hydrate:yg};function So(n,e,t,{o:{insert:i},m:r},s=2){s===0&&(n.targetStart&&i(n.targetStart,e,t),i(n.targetAnchor,e,t),t=n.targetAnchor);const{el:o,anchor:a,shapeFlag:l,children:c,props:u}=n,f=s===2;if(f&&i(o,e,t),!Ui.has(n)&&(!f||cr(u))&&l&16)for(let d=0;d<c.length;d++)r(c[d],e,t,2);f&&i(a,e,t)}function yg(n,e,t,i,r,s,{o:{nextSibling:o,parentNode:a,querySelector:l,insert:c,createText:u}},f){function d(p,h){let S=h;for(;S;){if(S&&S.nodeType===8){if(S.data==="teleport start anchor")e.targetStart=S;else if(S.data==="teleport anchor"){e.targetAnchor=S,p._lpa=e.targetAnchor&&o(e.targetAnchor);break}}S=o(S)}}function m(p,h){h.anchor=f(o(p),h,a(p),t,i,r,s)}const g=e.target=Kl(e.props,l),_=cr(e.props);if(g){const p=g._lpa||g.firstChild;if(e.shapeFlag&16)if(_)d(g,p),m(n,e),e.targetAnchor||jl(g,e,u,c,a(n)===g?n:null);else{e.anchor=o(n),d(g,p);const h=!!e.targetAnchor;h||jl(g,e,u,c),f(h?p&&o(p):null,e,g,t,i,r,s,e.targetAnchor)}Rs(e,_)}else _&&e.shapeFlag&16&&(m(n,e),e.targetStart=n,e.targetAnchor=o(n));return e.anchor&&o(e.anchor)}const ka=xg;function Rs(n,e){const t=n.ctx;t&&t.ut&&(e?t.ut(n.el,n.anchor):t.ut(n.targetStart,n.targetAnchor))}function jl(n,e,t,i,r=null){const s=e.targetStart=t(""),o=e.targetAnchor=t("");return s[Ah]=o,n&&(i(s,n,r),i(o,n,r)),o}const _n=Symbol("_leaveCb"),vs=Symbol("_enterCb");function Mg(){const n={isMounted:!1,isLeaving:!1,isUnmounting:!1,leavingVNodes:new Map};return sn(()=>{n.isMounted=!0}),on(()=>{n.isUnmounting=!0}),n}const Tn=[Function,Array],Ch={mode:String,appear:Boolean,persisted:Boolean,onBeforeEnter:Tn,onEnter:Tn,onAfterEnter:Tn,onEnterCancelled:Tn,onBeforeLeave:Tn,onLeave:Tn,onAfterLeave:Tn,onLeaveCancelled:Tn,onBeforeAppear:Tn,onAppear:Tn,onAfterAppear:Tn,onAppearCancelled:Tn},Sg={name:"BaseTransition",props:Ch,setup(n,{slots:e}){const t=du(),i=Mg();return()=>{const r=e.default&&Lh(e.default(),!0),s=r&&r.length?Rh(r):t.subTree?It():void 0;if(!s)return;const o=et(n),{mode:a}=o;if(i.isLeaving)return al(s);const l=da(s);if(!l)return al(s);const c=Zl(l,o,i,t);l.type!==Kt&&vr(l,c);let u=t.subTree&&da(t.subTree);if(u&&u.type!==Kt&&!ur(u,l)&&$s(t.subTree)){let f=Zl(u,o,i,t);if(vr(u,f),a==="out-in"&&l.type!==Kt)return i.isLeaving=!0,f.afterLeave=()=>{if(i.isLeaving=!1,!(t.job.flags&8))if(t.effect.flags&2){const d=()=>{t.job.flags&8||t.update()};d.i=t,Oa(d)}else t.update();delete f.afterLeave,u=void 0},al(s);a==="in-out"&&l.type!==Kt?f.delayLeave=(d,m,g)=>{const _=Ph(i,u);_[String(u.key)]=u,d[_n]=()=>{m(),d[_n]=void 0,delete c.delayedLeave,delete f.delayLeave,u=void 0},c.delayedLeave=()=>{g(),delete c.delayedLeave,delete f.delayLeave,u=void 0}}:u=void 0}else u&&(u=void 0);return s}}};function Rh(n){let e=n[0];if(n.length>1){for(const t of n)if(t.type!==Kt){e=t;break}}return e}const Eg=Sg;function Ph(n,e){const{leavingVNodes:t}=n;let i=t.get(e.type);return i||(i=Object.create(null),t.set(e.type,i)),i}function Zl(n,e,t,i){const{appear:r,mode:s,persisted:o=!1,onBeforeEnter:a,onEnter:l,onAfterEnter:c,onEnterCancelled:u,onBeforeLeave:f,onLeave:d,onAfterLeave:m,onLeaveCancelled:g,onBeforeAppear:_,onAppear:p,onAfterAppear:h,onAppearCancelled:S}=e,y=String(n.key),M=Ph(t,n),D=(P,E)=>{P&&Nn(P,i,9,E)},L=(P,E)=>{const v=E[1];D(P,E),ze(P)?P.every(U=>U.length<=1)&&v():P.length<=1&&v()},R={mode:s,persisted:o,beforeEnter(P){let E=a;if(!t.isMounted)if(r)E=_||a;else return;P[_n]&&P[_n](!0);const v=M[y];if(v&&ur(n,v)){let U=v.el[_n];if(!U){const T=$s(v);U=T&&T.el[_n]}U&&U()}D(E,[P])},enter(P){if(P[_n]){R.delayedLeave&&R.delayedLeave();return}let E=l,v=c,U=u;if(!t.isMounted)if(r)E=p||l,v=h||c,U=S||u;else return;let T=!1;P[vs]=O=>{T||(T=!0,O?D(U,[P]):D(v,[P]),R.delayedLeave&&R.delayedLeave(),P[vs]=void 0)};const I=P[vs].bind(null,!1);E?L(E,[P,I]):I()},leave(P,E){const v=String(n.key);if(P[vs]&&P[vs](!0),t.isUnmounting)return E();D(f,[P]);let U=!1;P[_n]=I=>{U||(U=!0,E(),I?D(g,[P]):D(m,[P]),P[_n]=void 0,M[v]===n&&delete M[v])};const T=P[_n].bind(null,!1);M[v]=n,d?L(d,[P,T]):T()},clone(P){const E=Zl(P,e,t,i);return E.afterLeave=()=>{R.afterLeave&&R.afterLeave()},E.delayLeave=(v,U,T)=>{R.delayLeave?R.delayLeave(v,U,T):T()},E.delayedLeave=()=>{R.delayedLeave&&R.delayedLeave()},E}};return R}function al(n){if(za(n))return n=Wi(n),n.children=null,n}function da(n){if(!za(n))return Ba(n.type)&&n.children?Rh(n.children):n;if(n.component)return n.component.subTree;const{shapeFlag:e,children:t}=n;if(t){if(e&16)return t[0];if(e&32&&qe(t.default))return t.default()}}function vr(n,e){if(n.shapeFlag&6&&n.component){n.transition=e;const t=n.component.subTree;vr(Ba(t.type)&&da(t)||t,e)}else if(n.shapeFlag&128){const t=n.suspense;if(t){const i=t.isHydrating?t.pendingBranch:t.activeBranch;i&&vr(i,e.clone(i))}else n.ssContent.transition=e.clone(n.ssContent),n.ssFallback.transition=e.clone(n.ssFallback)}else if(n.transition=e,n.type===dt&&ze(n.children)){const t=Bh(n.children,!1);t&&vr(t,e)}}function Lh(n,e=!1,t){let i=[],r=0;for(let s=0;s<n.length;s++){let o=n[s];const a=t==null?o.key:String(t)+String(o.key!=null?o.key:s);o.type===dt?(o.patchFlag&128&&r++,i=i.concat(Lh(o.children,e,a))):(e||o.type!==Kt)&&i.push(a!=null?Wi(o,{key:a}):o)}if(r>1)for(let s=0;s<i.length;s++)i[s].patchFlag=-2;return i}function $s(n){if(n.component)return $s(n.component.subTree);if(n.type===dt){const e=ze(n.children)&&Bh(n.children,!1);return e?$s(e):void 0}if(n.type!==Kt)return n}function wt(n,e){return qe(n)?Rt({name:n.name},e,{setup:n}):n}function Dh(n){n.ids=[n.ids[0]+n.ids[2]+++"-",0,0]}function Ku(n,e){let t;return!!((t=Object.getOwnPropertyDescriptor(n,e))&&!t.configurable)}const ha=new WeakMap;function Os(n,e,t,i,r=!1){if(ze(n)){n.forEach((_,p)=>Os(_,e&&(ze(e)?e[p]:e),t,i,r));return}if(Bs(i)&&!r){i.shapeFlag&512&&i.type.__asyncResolved&&i.component.subTree.component&&Os(n,e,t,i.component.subTree);return}const s=i.shapeFlag&4?Ga(i.component):i.el,o=r?null:s,{i:a,r:l}=n,c=e&&e.r,u=a.refs===mt?a.refs={}:a.refs,f=a.setupState,d=et(f),m=f===mt?Xd:_=>Ku(u,_)?!1:rt(d,_),g=(_,p)=>!(p&&Ku(u,p));if(c!=null&&c!==l){if(ju(e),Mt(c))u[c]=null,m(c)&&(f[c]=null);else if(St(c)){const _=e;g(c,_.k)&&(c.value=null),_.k&&(u[_.k]=null)}}if(qe(l))ro(l,a,12,[o,u]);else{const _=Mt(l),p=St(l);if(_||p){const h=()=>{if(n.f){const S=_?m(l)?f[l]:u[l]:g()||!n.k?l.value:u[n.k];if(r)ze(S)&&Jc(S,s);else if(ze(S))S.includes(s)||S.push(s);else if(_)u[l]=[s],m(l)&&(f[l]=u[l]);else{const y=[s];g(l,n.k)&&(l.value=y),n.k&&(u[n.k]=y)}}else _?(u[l]=o,m(l)&&(f[l]=o)):p&&(g(l,n.k)&&(l.value=o),n.k&&(u[n.k]=o))};if(o){const S=()=>{h(),ha.delete(n)};S.id=-1,ha.set(n,S),Yt(S,t)}else ju(n),h()}}}function ju(n){const e=ha.get(n);e&&(e.flags|=8,ha.delete(n))}La().requestIdleCallback;La().cancelIdleCallback;const Bs=n=>!!n.type.__asyncLoader,za=n=>n.type.__isKeepAlive;function bg(n,e){Uh(n,"a",e)}function Tg(n,e){Uh(n,"da",e)}function Uh(n,e,t=nn){const i=n.__wdc||(n.__wdc=()=>{let r=t;for(;r;){if(r.isDeactivated)return;r=r.parent}return n()});if(Xs(e,i,t),t){let r=t.parent;for(;r&&r.parent;)za(r.parent.vnode)&&wg(i,e,t,r),r=r.parent}}function wg(n,e,t,i){const r=Xs(e,n,i,!0),s=Xs("um",()=>Jc(i[e],r),t);s.flags=16}function Xs(n,e,t=nn,i=!1){if(t){const r=t[n]||(t[n]=[]),s=e.__weh||(e.__weh=(...o)=>{ni();const a=so(t),l=Nn(e,t,n,o);return a(),ii(),l});return i?r.unshift(s):r.push(s),s}}const bi=n=>(e,t=nn)=>{(!js||n==="sp")&&Xs(n,(...i)=>e(...i),t)},Ag=bi("bm"),sn=bi("m"),Cg=bi("bu"),Rg=bi("u"),on=bi("bum"),Pg=bi("um"),Lg=bi("sp"),Dg=bi("rtg"),Ug=bi("rtc");function Ig(n,e=nn){Xs("ec",n,e)}const Ng=Symbol.for("v-ndc");function dn(n,e,t,i){let r;const s=t,o=ze(n);if(o||Mt(n)){const a=o&&qn(n);let l=!1,c=!1;a&&(l=!fn(n),c=Yn(n),n=Ua(n)),r=new Array(n.length);for(let u=0,f=n.length;u<f;u++)r[u]=e(l?c?Gi(Mn(n[u])):Mn(n[u]):n[u],u,void 0,s)}else if(typeof n=="number")if(!Number.isInteger(n)||n<0)r=[];else{r=new Array(n);for(let a=0;a<n;a++)r[a]=e(a+1,a,void 0,s)}else if(ut(n))if(n[Symbol.iterator])r=Array.from(n,(a,l)=>e(a,l,void 0,s));else{const a=Object.keys(n);r=new Array(a.length);for(let l=0,c=a.length;l<c;l++){const u=a[l];r[l]=e(n[u],u,l,s)}}else r=[];return r}const Jl=n=>n?ep(n)?Ga(n):Jl(n.parent):null,ks=Rt(Object.create(null),{$:n=>n,$el:n=>n.vnode.el,$data:n=>n.data,$props:n=>n.props,$attrs:n=>n.attrs,$slots:n=>n.slots,$refs:n=>n.refs,$parent:n=>Jl(n.parent),$root:n=>Jl(n.root),$host:n=>n.ce,$emit:n=>n.emit,$options:n=>Nh(n),$forceUpdate:n=>n.f||(n.f=()=>{Oa(n.update)}),$nextTick:n=>n.n||(n.n=Mr.bind(n.proxy)),$watch:n=>_g.bind(n)}),ll=(n,e)=>n!==mt&&!n.__isScriptSetup&&rt(n,e),Fg={get({_:n},e){if(e==="__v_skip")return!0;const{ctx:t,setupState:i,data:r,props:s,accessCache:o,type:a,appContext:l}=n;if(e[0]!=="$"){const d=o[e];if(d!==void 0)switch(d){case 1:return i[e];case 2:return r[e];case 4:return t[e];case 3:return s[e]}else{if(ll(i,e))return o[e]=1,i[e];if(r!==mt&&rt(r,e))return o[e]=2,r[e];if(rt(s,e))return o[e]=3,s[e];if(t!==mt&&rt(t,e))return o[e]=4,t[e];Ql&&(o[e]=0)}}const c=ks[e];let u,f;if(c)return e==="$attrs"&&Gt(n.attrs,"get",""),c(n);if((u=a.__cssModules)&&(u=u[e]))return u;if(t!==mt&&rt(t,e))return o[e]=4,t[e];if(f=l.config.globalProperties,rt(f,e))return f[e]},set({_:n},e,t){const{data:i,setupState:r,ctx:s}=n;return ll(r,e)?(r[e]=t,!0):i!==mt&&rt(i,e)?(i[e]=t,!0):rt(n.props,e)||e[0]==="$"&&e.slice(1)in n?!1:(s[e]=t,!0)},has({_:{data:n,setupState:e,accessCache:t,ctx:i,appContext:r,props:s,type:o}},a){let l;return!!(t[a]||n!==mt&&a[0]!=="$"&&rt(n,a)||ll(e,a)||rt(s,a)||rt(i,a)||rt(ks,a)||rt(r.config.globalProperties,a)||(l=o.__cssModules)&&l[a])},defineProperty(n,e,t){return t.get!=null?n._.accessCache[e]=0:rt(t,"value")&&this.set(n,e,t.value,null),Reflect.defineProperty(n,e,t)}};function Zu(n){return ze(n)?n.reduce((e,t)=>(e[t]=null,e),{}):n}let Ql=!0;function Og(n){const e=Nh(n),t=n.proxy,i=n.ctx;Ql=!1,e.beforeCreate&&Ju(e.beforeCreate,n,"bc");const{data:r,computed:s,methods:o,watch:a,provide:l,inject:c,created:u,beforeMount:f,mounted:d,beforeUpdate:m,updated:g,activated:_,deactivated:p,beforeDestroy:h,beforeUnmount:S,destroyed:y,unmounted:M,render:D,renderTracked:L,renderTriggered:R,errorCaptured:P,serverPrefetch:E,expose:v,inheritAttrs:U,components:T,directives:I,filters:O}=e;if(c&&Bg(c,i,null),o)for(const K in o){const H=o[K];qe(H)&&(i[K]=H.bind(t))}if(r){const K=r.call(t,t);ut(K)&&(n.data=Ia(K))}if(Ql=!0,s)for(const K in s){const H=s[K],me=qe(H)?H.bind(t,t):qe(H.get)?H.get.bind(t,t):ti,ve=!qe(H)&&qe(H.set)?H.set.bind(t):ti,Se=Ne({get:me,set:ve});Object.defineProperty(i,K,{enumerable:!0,configurable:!0,get:()=>Se.value,set:Fe=>Se.value=Fe})}if(a)for(const K in a)Ih(a[K],i,t,K);if(l){const K=qe(l)?l.call(t):l;Reflect.ownKeys(K).forEach(H=>{hg(H,K[H])})}u&&Ju(u,n,"c");function k(K,H){ze(H)?H.forEach(me=>K(me.bind(t))):H&&K(H.bind(t))}if(k(Ag,f),k(sn,d),k(Cg,m),k(Rg,g),k(bg,_),k(Tg,p),k(Ig,P),k(Ug,L),k(Dg,R),k(on,S),k(Pg,M),k(Lg,E),ze(v))if(v.length){const K=n.exposed||(n.exposed={});v.forEach(H=>{Object.defineProperty(K,H,{get:()=>t[H],set:me=>t[H]=me,enumerable:!0})})}else n.exposed||(n.exposed={});D&&n.render===ti&&(n.render=D),U!=null&&(n.inheritAttrs=U),T&&(n.components=T),I&&(n.directives=I),E&&Dh(n)}function Bg(n,e,t=ti){ze(n)&&(n=ec(n));for(const i in n){const r=n[i];let s;ut(r)?"default"in r?s=Fs(r.from||i,r.default,!0):s=Fs(r.from||i):s=Fs(r),St(s)?Object.defineProperty(e,i,{enumerable:!0,configurable:!0,get:()=>s.value,set:o=>s.value=o}):e[i]=s}}function Ju(n,e,t){Nn(ze(n)?n.map(i=>i.bind(e.proxy)):n.bind(e.proxy),e,t)}function Ih(n,e,t,i){let r=i.includes(".")?wh(t,i):()=>t[i];if(Mt(n)){const s=e[n];qe(s)&&Ft(r,s)}else if(qe(n))Ft(r,n.bind(t));else if(ut(n))if(ze(n))n.forEach(s=>Ih(s,e,t,i));else{const s=qe(n.handler)?n.handler.bind(t):e[n.handler];qe(s)&&Ft(r,s,n)}}function Nh(n){const e=n.type,{mixins:t,extends:i}=e,{mixins:r,optionsCache:s,config:{optionMergeStrategies:o}}=n.appContext,a=s.get(e);let l;return a?l=a:!r.length&&!t&&!i?l=e:(l={},r.length&&r.forEach(c=>pa(l,c,o,!0)),pa(l,e,o)),ut(e)&&s.set(e,l),l}function pa(n,e,t,i=!1){const{mixins:r,extends:s}=e;s&&pa(n,s,t,!0),r&&r.forEach(o=>pa(n,o,t,!0));for(const o in e)if(!(i&&o==="expose")){const a=kg[o]||t&&t[o];n[o]=a?a(n[o],e[o]):e[o]}return n}const kg={data:Qu,props:ef,emits:ef,methods:Ps,computed:Ps,beforeCreate:Qt,created:Qt,beforeMount:Qt,mounted:Qt,beforeUpdate:Qt,updated:Qt,beforeDestroy:Qt,beforeUnmount:Qt,destroyed:Qt,unmounted:Qt,activated:Qt,deactivated:Qt,errorCaptured:Qt,serverPrefetch:Qt,components:Ps,directives:Ps,watch:Hg,provide:Qu,inject:zg};function Qu(n,e){return e?n?function(){return Rt(qe(n)?n.call(this,this):n,qe(e)?e.call(this,this):e)}:e:n}function zg(n,e){return Ps(ec(n),ec(e))}function ec(n){if(ze(n)){const e={};for(let t=0;t<n.length;t++)e[n[t]]=n[t];return e}return n}function Qt(n,e){return n?[...new Set([].concat(n,e))]:e}function Ps(n,e){return n?Rt(Object.create(null),n,e):e}function ef(n,e){return n?ze(n)&&ze(e)?[...new Set([...n,...e])]:Rt(Object.create(null),Zu(n),Zu(e!=null?e:{})):e}function Hg(n,e){if(!n)return e;if(!e)return n;const t=Rt(Object.create(null),n);for(const i in e)t[i]=Qt(n[i],e[i]);return t}function Fh(){return{app:null,config:{isNativeTag:Xd,performance:!1,globalProperties:{},optionMergeStrategies:{},errorHandler:void 0,warnHandler:void 0,compilerOptions:{}},mixins:[],components:{},directives:{},provides:Object.create(null),optionsCache:new WeakMap,propsCache:new WeakMap,emitsCache:new WeakMap}}let Vg=0;function Gg(n,e){return function(i,r=null){qe(i)||(i=Rt({},i)),r!=null&&!ut(r)&&(r=null);const s=Fh(),o=new WeakSet,a=[];let l=!1;const c=s.app={_uid:Vg++,_component:i,_props:r,_container:null,_context:s,_instance:null,version:M_,get config(){return s.config},set config(u){},use(u,...f){return o.has(u)||(u&&qe(u.install)?(o.add(u),u.install(c,...f)):qe(u)&&(o.add(u),u(c,...f))),c},mixin(u){return s.mixins.includes(u)||s.mixins.push(u),c},component(u,f){return f?(s.components[u]=f,c):s.components[u]},directive(u,f){return f?(s.directives[u]=f,c):s.directives[u]},mount(u,f,d){if(!l){const m=c._ceVNode||ct(i,r);return m.appContext=s,d===!0?d="svg":d===!1&&(d=void 0),n(m,u,d),l=!0,c._container=u,u.__vue_app__=c,Ga(m.component)}},onUnmount(u){a.push(u)},unmount(){l&&(Nn(a,c._instance,16),n(null,c._container),delete c._container.__vue_app__)},provide(u,f){return s.provides[u]=f,c},runWithContext(u){const f=xr;xr=c;try{return u()}finally{xr=f}}};return c}}let xr=null;const Wg=(n,e)=>e==="modelValue"||e==="model-value"?n.modelModifiers:n[`${e}Modifiers`]||n[`${$n(e)}Modifiers`]||n[`${Ar(e)}Modifiers`];function $g(n,e,...t){if(n.isUnmounted)return;const i=n.vnode.props||mt;let r=t;const s=e.startsWith("update:"),o=s&&Wg(i,e.slice(7));o&&(o.trim&&(r=t.map(u=>Mt(u)?u.trim():u)),o.number&&(r=r.map(Em)));let a,l=i[a=el(e)]||i[a=el($n(e))];!l&&s&&(l=i[a=el(Ar(e))]),l&&Nn(l,n,6,r);const c=i[a+"Once"];if(c){if(!n.emitted)n.emitted={};else if(n.emitted[a])return;n.emitted[a]=!0,Nn(c,n,6,r)}}const Xg=new WeakMap;function Oh(n,e,t=!1){const i=t?Xg:e.emitsCache,r=i.get(n);if(r!==void 0)return r;const s=n.emits;let o={},a=!1;if(!qe(n)){const l=c=>{const u=Oh(c,e,!0);u&&(a=!0,Rt(o,u))};!t&&e.mixins.length&&e.mixins.forEach(l),n.extends&&l(n.extends),n.mixins&&n.mixins.forEach(l)}return!s&&!a?(ut(n)&&i.set(n,null),null):(ze(s)?s.forEach(l=>o[l]=null):Rt(o,s),ut(n)&&i.set(n,o),o)}function Ha(n,e){return!n||!Aa(e)?!1:(e=e.slice(2),e=e==="Once"?e:e.replace(/Once$/,""),rt(n,e[0].toLowerCase()+e.slice(1))||rt(n,Ar(e))||rt(n,e))}function tf(n){const{type:e,vnode:t,proxy:i,withProxy:r,propsOptions:[s],slots:o,attrs:a,emit:l,render:c,renderCache:u,props:f,data:d,setupState:m,ctx:g,inheritAttrs:_}=n,p=fa(n);let h,S;try{if(t.shapeFlag&4){const M=r||i,D=M;h=Jn(c.call(D,M,u,f,m,d,g)),S=a}else{const M=e;h=Jn(M.length>1?M(f,{attrs:a,slots:o,emit:l}):M(f,null)),S=e.props?a:qg(a)}}catch(M){yr.length=0,Fa(M,n,1),h=ct(Kt)}let y=h;if(S&&_!==!1){const M=Object.keys(S),{shapeFlag:D}=y;M.length&&D&7&&(s&&M.some(Ca)&&(S=Yg(S,s)),y=Wi(y,S,!1,!0))}if(t.dirs&&(y=Wi(y,null,!1,!0),y.dirs=y.dirs?y.dirs.concat(t.dirs):t.dirs),t.transition){const M=Ba(y.type)&&da(y)||y;vr(M,t.transition)}return h=y,fa(p),h}function Bh(n,e=!0){let t;for(let i=0;i<n.length;i++){const r=n[i];if(Ys(r)){if(r.type!==Kt||r.children==="v-if"){if(t)return;t=r}}else return}return t}const qg=n=>{let e;for(const t in n)(t==="class"||t==="style"||Aa(t))&&((e||(e={}))[t]=n[t]);return e},Yg=(n,e)=>{const t={};for(const i in n)(!Ca(i)||!(i.slice(9)in e))&&(t[i]=n[i]);return t};function Kg(n,e,t){const{props:i,children:r,component:s}=n,{props:o,children:a,patchFlag:l}=e,c=s.emitsOptions;if(e.dirs||e.transition)return!0;if(t&&l>=0){if(l&1024)return!0;if(l&16)return i?nf(i,o,c):!!o;if(l&8){const u=e.dynamicProps;for(let f=0;f<u.length;f++){const d=u[f];if(kh(o,i,d)&&!Ha(c,d))return!0}}}else return(r||a)&&(!a||!a.$stable)?!0:i===o?!1:i?o?nf(i,o,c):!0:!!o;return!1}function nf(n,e,t){const i=Object.keys(e);if(i.length!==Object.keys(n).length)return!0;for(let r=0;r<i.length;r++){const s=i[r];if(!rt(n,s)||kh(e,n,s)&&!Ha(t,s))return!0}return!1}function kh(n,e,t){const i=n[t],r=e[t];return t==="style"&&ut(i)&&ut(r)?!Da(i,r):i!==r}function jg({vnode:n,parent:e,suspense:t},i){for(;e;){const r=e.subTree;if(r.suspense&&r.suspense.activeBranch===n&&(r.suspense.vnode.el=r.el=i,n=r),r===n)(n=e.vnode).el=i,e=e.parent;else break}t&&t.activeBranch===n&&(t.vnode.el=i)}const zh={},Hh=()=>Object.create(zh),Vh=n=>Object.getPrototypeOf(n)===zh;function Zg(n,e,t,i=!1){const r={},s=Hh();n.propsDefaults=Object.create(null),Gh(n,e,r,s);for(const o in n.propsOptions[0])o in r||(r[o]=void 0);t?n.props=i?r:Zm(r):n.type.props?n.props=r:n.props=s,n.attrs=s}function Jg(n,e,t,i){const{props:r,attrs:s,vnode:{patchFlag:o}}=n,a=et(r),[l]=n.propsOptions;let c=!1;if((i||o>0)&&!(o&16)){if(o&8){const u=n.vnode.dynamicProps;for(let f=0;f<u.length;f++){let d=u[f];if(Ha(n.emitsOptions,d))continue;const m=e[d];if(l)if(rt(s,d))m!==s[d]&&(s[d]=m,c=!0);else{const g=$n(d);r[g]=tc(l,a,g,m,n,!1)}else m!==s[d]&&(s[d]=m,c=!0)}}}else{Gh(n,e,r,s)&&(c=!0);let u;for(const f in a)(!e||!rt(e,f)&&((u=Ar(f))===f||!rt(e,u)))&&(l?t&&(t[f]!==void 0||t[u]!==void 0)&&(r[f]=tc(l,a,f,void 0,n,!0)):delete r[f]);if(s!==a)for(const f in s)(!e||!rt(e,f))&&(delete s[f],c=!0)}c&&gi(n.attrs,"set","")}function Gh(n,e,t,i){const[r,s]=n.propsOptions;let o=!1,a;if(e)for(let l in e){if(Us(l))continue;const c=e[l];let u;r&&rt(r,u=$n(l))?!s||!s.includes(u)?t[u]=c:(a||(a={}))[u]=c:Ha(n.emitsOptions,l)||(!(l in i)||c!==i[l])&&(i[l]=c,o=!0)}if(s){const l=et(t),c=a||mt;for(let u=0;u<s.length;u++){const f=s[u];t[f]=tc(r,l,f,c[f],n,!rt(c,f))}}return o}function tc(n,e,t,i,r,s){const o=n[t];if(o!=null){const a=rt(o,"default");if(a&&i===void 0){const l=o.default;if(o.type!==Function&&!o.skipFactory&&qe(l)){const{propsDefaults:c}=r;if(t in c)i=c[t];else{const u=so(r);i=c[t]=l.call(null,e),u()}}else i=l;r.ce&&r.ce._setProp(t,i)}o[0]&&(s&&!a?i=!1:o[1]&&(i===""||i===Ar(t))&&(i=!0))}return i}const Qg=new WeakMap;function Wh(n,e,t=!1){const i=t?Qg:e.propsCache,r=i.get(n);if(r)return r;const s=n.props,o={},a=[];let l=!1;if(!qe(n)){const u=f=>{l=!0;const[d,m]=Wh(f,e,!0);Rt(o,d),m&&a.push(...m)};!t&&e.mixins.length&&e.mixins.forEach(u),n.extends&&u(n.extends),n.mixins&&n.mixins.forEach(u)}if(!s&&!l)return ut(n)&&i.set(n,pr),pr;if(ze(s))for(let u=0;u<s.length;u++){const f=$n(s[u]);rf(f)&&(o[f]=mt)}else if(s)for(const u in s){const f=$n(u);if(rf(f)){const d=s[u],m=o[f]=ze(d)||qe(d)?{type:d}:Rt({},d),g=m.type;let _=!1,p=!0;if(ze(g))for(let h=0;h<g.length;++h){const S=g[h],y=qe(S)&&S.name;if(y==="Boolean"){_=!0;break}else y==="String"&&(p=!1)}else _=qe(g)&&g.name==="Boolean";m[0]=_,m[1]=p,(_||rt(m,"default"))&&a.push(f)}}const c=[o,a];return ut(n)&&i.set(n,c),c}function rf(n){return n[0]!=="$"&&!Us(n)}const cu=n=>n==="_"||n==="_ctx"||n==="$stable",uu=n=>ze(n)?n.map(Jn):[Jn(n)],e_=(n,e,t)=>{if(e._n)return e;const i=lu((...r)=>uu(e(...r)),t);return i._c=!1,i},$h=(n,e,t)=>{const i=n._ctx;for(const r in n){if(cu(r))continue;const s=n[r];if(qe(s))e[r]=e_(r,s,i);else if(s!=null){const o=uu(s);e[r]=()=>o}}},Xh=(n,e)=>{const t=uu(e);n.slots.default=()=>t},qh=(n,e,t)=>{for(const i in e)(t||!cu(i))&&(n[i]=e[i])},t_=(n,e,t)=>{const i=n.slots=Hh();if(n.vnode.shapeFlag&32){const r=e._;r?(qh(i,e,t),t&&Zd(i,"_",r,!0)):$h(e,i)}else e&&Xh(n,e)},n_=(n,e,t)=>{const{vnode:i,slots:r}=n;let s=!0,o=mt;if(i.shapeFlag&32){const a=e._;a?t&&a===1?s=!1:qh(r,e,t):(s=!e.$stable,$h(e,r)),o=e}else e&&(Xh(n,e),o={default:1});if(s)for(const a in r)!cu(a)&&o[a]==null&&delete r[a]},Yt=l_;function i_(n){return r_(n)}function r_(n,e){const t=La();t.__VUE__=!0;const{insert:i,remove:r,patchProp:s,createElement:o,createText:a,createComment:l,setText:c,setElementText:u,parentNode:f,nextSibling:d,setScopeId:m=ti,insertStaticContent:g}=n,_=(A,F,$,C=null,ae=null,Q=null,le=void 0,ne=null,fe=!!F.dynamicChildren)=>{if(A===F)return;A&&!ur(A,F)&&(C=ue(A),Fe(A,ae,Q,!0),A=null),F.patchFlag===-2&&(fe=!1,F.dynamicChildren=null),F.dynamicChildren&&A&&A.dynamicChildren&&A.dynamicChildren.hasOnce&&(F.dynamicChildren===pr&&(F.dynamicChildren=[]),F.dynamicChildren.hasOnce=!0);const{type:q,ref:w,shapeFlag:x}=F;switch(q){case Va:p(A,F,$,C);break;case Kt:h(A,F,$,C);break;case Jo:A==null&&S(F,$,C,le);break;case dt:T(A,F,$,C,ae,Q,le,ne,fe);break;default:x&1?D(A,F,$,C,ae,Q,le,ne,fe):x&6?I(A,F,$,C,ae,Q,le,ne,fe):(x&64||x&128)&&q.process(A,F,$,C,ae,Q,le,ne,fe,ie)}w!=null&&ae?Os(w,A&&A.ref,Q,F||A,!F):w==null&&A&&A.ref!=null&&Os(A.ref,null,Q,A,!0)},p=(A,F,$,C)=>{if(A==null)i(F.el=a(F.children),$,C);else{const ae=F.el=A.el;F.children!==A.children&&c(ae,F.children)}},h=(A,F,$,C)=>{A==null?i(F.el=l(F.children||""),$,C):F.el=A.el},S=(A,F,$,C)=>{[A.el,A.anchor]=g(A.children,F,$,C,A.el,A.anchor)},y=({el:A,anchor:F},$,C)=>{let ae;for(;A&&A!==F;)ae=d(A),i(A,$,C),A=ae;i(F,$,C)},M=({el:A,anchor:F})=>{let $;for(;A&&A!==F;)$=d(A),r(A),A=$;r(F)},D=(A,F,$,C,ae,Q,le,ne,fe)=>{if(F.type==="svg"?le="svg":F.type==="math"&&(le="mathml"),A==null)L(F,$,C,ae,Q,le,ne,fe);else{const q=A.el&&A.el._isVueCE?A.el:null;try{q&&q._beginPatch(),E(A,F,ae,Q,le,ne,fe)}finally{q&&q._endPatch()}}},L=(A,F,$,C,ae,Q,le,ne)=>{let fe,q;const{props:w,shapeFlag:x,transition:B,dirs:j}=A;if(fe=A.el=o(A.type,Q,w&&w.is,w),x&8?u(fe,A.children):x&16&&P(A.children,fe,null,C,ae,cl(A,Q),le,ne),j&&Ki(A,null,C,"created"),R(fe,A,A.scopeId,le,C),w){for(const te in w)te!=="value"&&!Us(te)&&s(fe,te,null,w[te],Q,C);"value"in w&&s(fe,"value",null,w.value,Q),(q=w.onVnodeBeforeMount)&&Kn(q,C,A)}j&&Ki(A,null,C,"beforeMount");const re=s_(ae,B);re?B.beforeEnter(fe):B&&!B.persisted&&(fe[a_]=!0),i(fe,F,$),((q=w&&w.onVnodeMounted)||re||j)&&Yt(()=>{try{q&&Kn(q,C,A),re&&B.enter(fe),j&&Ki(A,null,C,"mounted")}finally{}},ae)},R=(A,F,$,C,ae)=>{if($&&m(A,$),C)for(let Q=0;Q<C.length;Q++)m(A,C[Q]);if(ae){let Q=ae.subTree;if(F===Q||Kh(Q.type)&&(Q.ssContent===F||Q.ssFallback===F)){const le=ae.vnode;R(A,le,le.scopeId,le.slotScopeIds,ae.parent)}}},P=(A,F,$,C,ae,Q,le,ne,fe=0)=>{for(let q=fe;q<A.length;q++){const w=A[q]=ne?mi(A[q]):Jn(A[q]);_(null,w,F,$,C,ae,Q,le,ne)}},E=(A,F,$,C,ae,Q,le)=>{const ne=F.el=A.el;let{patchFlag:fe,dynamicChildren:q,dirs:w}=F;fe|=A.patchFlag&16;const x=A.props||mt,B=F.props||mt;let j;if($&&ji($,!1),(j=B.onVnodeBeforeUpdate)&&Kn(j,$,F,A),w&&Ki(F,A,$,"beforeUpdate"),$&&ji($,!0),q&&(!A.dynamicChildren||A.dynamicChildren.length!==q.length)&&(fe=0,le=!1,q=null),(x.innerHTML&&B.innerHTML==null||x.textContent&&B.textContent==null)&&u(ne,""),q?v(A.dynamicChildren,q,ne,$,C,cl(F,ae),Q):le||H(A,F,ne,null,$,C,cl(F,ae),Q,!1),fe>0){if(fe&16)U(ne,x,B,$,ae);else if(fe&2&&x.class!==B.class&&s(ne,"class",null,B.class,ae),fe&4&&s(ne,"style",x.style,B.style,ae),fe&8){const re=F.dynamicProps;for(let te=0;te<re.length;te++){const xe=re[te],ge=x[xe],Me=B[xe];(Me!==ge||xe==="value")&&s(ne,xe,ge,Me,ae,$)}}fe&1&&A.children!==F.children&&u(ne,F.children)}else!le&&q==null&&U(ne,x,B,$,ae);((j=B.onVnodeUpdated)||w)&&Yt(()=>{j&&Kn(j,$,F,A),w&&Ki(F,A,$,"updated")},C)},v=(A,F,$,C,ae,Q,le)=>{for(let ne=0;ne<F.length;ne++){const fe=A[ne],q=F[ne],w=fe.el||zs(fe),x=w&&(fe.type===dt||!ur(fe,q)||fe.shapeFlag&198)?f(w):$;_(fe,q,x,null,C,ae,Q,le,!0)}},U=(A,F,$,C,ae)=>{if(F!==$){if(F!==mt)for(const Q in F)!Us(Q)&&!(Q in $)&&s(A,Q,F[Q],null,ae,C);for(const Q in $){if(Us(Q))continue;const le=$[Q],ne=F[Q];le!==ne&&Q!=="value"&&s(A,Q,ne,le,ae,C)}"value"in $&&s(A,"value",F.value,$.value,ae)}},T=(A,F,$,C,ae,Q,le,ne,fe)=>{const q=F.el=A?A.el:a(""),w=F.anchor=A?A.anchor:a("");let{patchFlag:x,dynamicChildren:B,slotScopeIds:j}=F;j&&(ne=ne?ne.concat(j):j),A==null?(i(q,$,C),i(w,$,C),P(F.children||[],$,w,ae,Q,le,ne,fe)):x>0&&x&64&&B&&A.dynamicChildren&&A.dynamicChildren.length===B.length?(v(A.dynamicChildren,B,$,ae,Q,le,ne),(F.key!=null||ae&&F===ae.subTree)&&fu(A,F,!0)):H(A,F,$,w,ae,Q,le,ne,fe)},I=(A,F,$,C,ae,Q,le,ne,fe)=>{F.slotScopeIds=ne,A==null?F.shapeFlag&512?ae.ctx.activate(F,$,C,le,fe):O(F,$,C,ae,Q,le,fe):G(A,F,fe)},O=(A,F,$,C,ae,Q,le)=>{const ne=A.component=p_(A,C,ae);if(za(A)&&(ne.ctx.renderer=ie),m_(ne,!1,le),ne.asyncDep){if(ae&&ae.registerDep(ne,k,le,Q),!A.el){const fe=ne.subTree=ct(Kt);h(null,fe,F,$),A.placeholder=fe.el}}else k(ne,A,F,$,ae,Q,le)},G=(A,F,$)=>{const C=F.component=A.component;if(Kg(A,F,$))if(C.asyncDep&&!C.asyncResolved){F.el=A.el,F.placeholder=A.placeholder,K(C,F,$);return}else C.next=F,C.update();else F.el=A.el,F.placeholder=A.placeholder,C.vnode=F},k=(A,F,$,C,ae,Q,le)=>{const ne=()=>{if(A.isMounted){let{next:x,bu:B,u:j,parent:re,vnode:te}=A;{const pe=Yh(A);if(pe){x&&(x.el=te.el,K(A,x,le)),pe.asyncDep.then(()=>{const Te=()=>{A.job.flags&8||(ae&&ae.pendingBranch?Yt(Te,ae):q())};Te.flags=48,Yt(Te,ae)});return}}let xe=x,ge;ji(A,!1),x?(x.el=te.el,K(A,x,le)):x=te,B&&tl(B),(ge=x.props&&x.props.onVnodeBeforeUpdate)&&Kn(ge,re,x,te),ji(A,!0);const Me=tf(A),Ge=A.subTree;A.subTree=Me,_(Ge,Me,f(Ge.el||zs(Ge)),ue(Ge),A,ae,Q),x.el=Me.el,xe===null&&jg(A,Me.el),j&&Yt(j,ae),(ge=x.props&&x.props.onVnodeUpdated)&&Yt(()=>Kn(ge,re,x,te),ae)}else{let x;const{el:B,props:j}=F,{bm:re,m:te,parent:xe,root:ge,type:Me}=A,Ge=Bs(F);ji(A,!1),re&&tl(re),!Ge&&(x=j&&j.onVnodeBeforeMount)&&Kn(x,xe,F),ji(A,!0);{ge.ce&&ge.ce._hasShadowRoot()&&ge.ce._injectChildStyle(Me,A.parent?A.parent.type:void 0);const pe=A.subTree=tf(A);_(null,pe,$,C,A,ae,Q),F.el=pe.el}if(te&&Yt(te,ae),!Ge&&(x=j&&j.onVnodeMounted)){const pe=F;Yt(()=>Kn(x,xe,pe),ae)}(F.shapeFlag&256||xe&&Bs(xe.vnode)&&xe.vnode.shapeFlag&256)&&A.a&&Yt(A.a,ae),A.isMounted=!0,F=$=C=null}};A.scope.on();const fe=A.effect=new ih(ne);A.scope.off();const q=A.update=fe.run.bind(fe),w=A.job=fe.runIfDirty.bind(fe);w.i=A,w.id=A.uid,fe.scheduler=()=>Oa(w),ji(A,!0),q()},K=(A,F,$)=>{F.component=A;const C=A.vnode.props;A.vnode=F,A.next=null,Jg(A,F.props,C,$),n_(A,F.children,$),ni(),Mh(A),ii()},H=(A,F,$,C,ae,Q,le,ne,fe=!1)=>{const q=A&&A.children,w=A?A.shapeFlag:0,x=F.children,{patchFlag:B,shapeFlag:j}=F;if(B>0){if(B&128){ve(q,x,$,C,ae,Q,le,ne,fe);return}else if(B&256){me(q,x,$,C,ae,Q,le,ne,fe);return}}j&8?(w&16&&ce(q,ae,Q),x!==q&&u($,x)):w&16?j&16?ve(q,x,$,C,ae,Q,le,ne,fe):ce(q,ae,Q,!0):(w&8&&u($,""),j&16&&P(x,$,C,ae,Q,le,ne,fe))},me=(A,F,$,C,ae,Q,le,ne,fe)=>{A=A||pr,F=F||pr;const q=A.length,w=F.length,x=Math.min(q,w);let B;for(B=0;B<x;B++){const j=F[B]=fe?mi(F[B]):Jn(F[B]);_(A[B],j,$,null,ae,Q,le,ne,fe)}q>w?ce(A,ae,Q,!0,!1,x):P(F,$,C,ae,Q,le,ne,fe,x)},ve=(A,F,$,C,ae,Q,le,ne,fe)=>{let q=0;const w=F.length;let x=A.length-1,B=w-1;for(;q<=x&&q<=B;){const j=A[q],re=F[q]=fe?mi(F[q]):Jn(F[q]);if(ur(j,re))_(j,re,$,null,ae,Q,le,ne,fe);else break;q++}for(;q<=x&&q<=B;){const j=A[x],re=F[B]=fe?mi(F[B]):Jn(F[B]);if(ur(j,re))_(j,re,$,null,ae,Q,le,ne,fe);else break;x--,B--}if(q>x){if(q<=B){const j=B+1,re=j<w?F[j].el:C;for(;q<=B;)_(null,F[q]=fe?mi(F[q]):Jn(F[q]),$,re,ae,Q,le,ne,fe),q++}}else if(q>B)for(;q<=x;)Fe(A[q],ae,Q,!0),q++;else{const j=q,re=q,te=new Map;for(q=re;q<=B;q++){const Ie=F[q]=fe?mi(F[q]):Jn(F[q]);Ie.key!=null&&te.set(Ie.key,q)}let xe,ge=0;const Me=B-re+1;let Ge=!1,pe=0;const Te=new Array(Me);for(q=0;q<Me;q++)Te[q]=0;for(q=j;q<=x;q++){const Ie=A[q];if(ge>=Me){Fe(Ie,ae,Q,!0);continue}let be;if(Ie.key!=null)be=te.get(Ie.key);else for(xe=re;xe<=B;xe++)if(Te[xe-re]===0&&ur(Ie,F[xe])){be=xe;break}be===void 0?Fe(Ie,ae,Q,!0):(Te[be-re]=q+1,be>=pe?pe=be:Ge=!0,_(Ie,F[be],$,null,ae,Q,le,ne,fe),ge++)}const Be=Ge?o_(Te):pr;for(xe=Be.length-1,q=Me-1;q>=0;q--){const Ie=re+q,be=F[Ie],Je=F[Ie+1],Xe=Ie+1<w?Je.el||zs(Je):C;Te[q]===0?_(null,be,$,Xe,ae,Q,le,ne,fe):Ge&&(xe<0||q!==Be[xe]?Se(be,$,Xe,2):xe--)}}},Se=(A,F,$,C,ae=null)=>{const{el:Q,type:le,transition:ne,children:fe,shapeFlag:q}=A;if(q&6){Se(A.component.subTree,F,$,C);return}if(q&128){A.suspense.move(F,$,C);return}if(q&64){le.move(A,F,$,ie);return}if(le===dt){i(Q,F,$);for(let x=0;x<fe.length;x++)Se(fe[x],F,$,C);i(A.anchor,F,$);return}if(le===Jo){y(A,F,$);return}if(C!==2&&q&1&&ne)if(C===0)ne.persisted&&!Q[_n]?i(Q,F,$):(ne.beforeEnter(Q),i(Q,F,$),Yt(()=>ne.enter(Q),ae));else{const{leave:x,delayLeave:B,afterLeave:j}=ne,re=()=>{A.ctx.isUnmounted?r(Q):i(Q,F,$)},te=()=>{const xe=Q._isLeaving||!!Q[_n];Q._isLeaving&&Q[_n](!0),ne.persisted&&!xe?re():x(Q,()=>{re(),j&&j()})};B?B(Q,re,te):te()}else i(Q,F,$)},Fe=(A,F,$,C=!1,ae=!1)=>{const{type:Q,props:le,ref:ne,children:fe,dynamicChildren:q,shapeFlag:w,patchFlag:x,dirs:B,cacheIndex:j,memo:re}=A;if((x===-2||q&&q.hasOnce)&&(ae=!1),ne!=null&&(ni(),Os(ne,null,$,A,!0),ii()),j!=null&&(!A.ctx||A.ctx===F)&&(F.renderCache[j]=void 0),w&256&&F.ctx.deactivate(A))return;const te=w&1&&B,xe=!Bs(A);let ge;if(xe&&(ge=le&&le.onVnodeBeforeUnmount)&&Kn(ge,F,A),w&6)V(A.component,$,C);else{if(w&128){A.suspense.unmount($,C);return}te&&Ki(A,null,F,"beforeUnmount"),w&64?A.type.remove(A,F,$,ie,C):q&&!q.hasOnce&&(Q!==dt||x>0&&x&64)?ce(q,F,$,!1,!0):(Q===dt&&x&384||!ae&&w&16)&&ce(fe,F,$),C&&Ve(A)}const Me=re!=null&&j==null;(xe&&(ge=le&&le.onVnodeUnmounted)||te||Me)&&Yt(()=>{ge&&Kn(ge,F,A),te&&Ki(A,null,F,"unmounted"),Me&&(A.el=null)},$)},Ve=A=>{const{type:F,el:$,anchor:C,transition:ae}=A,Q=F===dt;if(Q&&!ae){se($,C);return}if(F===Jo){M(A),ae&&!ae.persisted&&ae.afterLeave&&ae.afterLeave();return}const le=Q?$s(A):A,ne=()=>{Q?f($)&&se($,C):r($),ae&&!ae.persisted&&ae.afterLeave&&ae.afterLeave()};if(le&&le.shapeFlag&1&&ae&&!ae.persisted){const{leave:fe,delayLeave:q}=ae,w=le.el,x=()=>fe(w,ne);q?q(w,ne,x):x()}else ne()},se=(A,F)=>{let $;for(;A!==F;)$=d(A),r(A),A=$;r(F)},V=(A,F,$)=>{const{bum:C,scope:ae,job:Q,subTree:le,um:ne,m:fe,a:q}=A;sf(fe),sf(q),C&&tl(C),ae.stop(),Q?(Q.flags|=8,Fe(le,A,F,$)):le&&(le.transition=A.vnode.transition,Fe(le,A,F,$)),ne&&Yt(ne,F);const w=()=>{A.isUnmounted=!0};w.flags=16,Yt(w,F)},ce=(A,F,$,C=!1,ae=!1,Q=0)=>{for(let le=Q;le<A.length;le++)Fe(A[le],F,$,C,ae)},ue=A=>{if(A.shapeFlag&6)return ue(A.component.subTree);if(A.shapeFlag&128)return A.suspense.next();const F=d(A.anchor||A.el),$=F&&F[Ah];return $?d($):F},Y=(A,F,$)=>{const C=A&&F._vnode?void 0:A&&A.component?A.component.uid:h_();fg(()=>{A==null?F._vnode&&Fe(F._vnode,null,null,!0):_(F._vnode||null,A,F,null,null,null,$),F._vnode=A},C)},ie={p:_,um:Fe,m:Se,r:Ve,mt:O,mc:P,pc:H,pbc:v,n:ue,o:n};return{render:Y,hydrate:void 0,createApp:Gg(Y)}}function cl({type:n,props:e},t){return t==="svg"&&n==="foreignObject"||t==="mathml"&&n==="annotation-xml"&&e&&e.encoding&&e.encoding.includes("html")?void 0:t}function ji({effect:n,job:e},t){t?(n.flags|=32,e.flags|=4):(n.flags&=-33,e.flags&=-5)}function s_(n,e){return(!n||n&&!n.pendingBranch)&&e&&!e.persisted}function fu(n,e,t=!1){const i=n.children,r=e.children;if(ze(i)&&ze(r))for(let s=0;s<i.length;s++){const o=i[s];let a=r[s];a.shapeFlag&1&&!a.dynamicChildren&&((a.patchFlag<=0||a.patchFlag===32)&&(a=r[s]=mi(r[s]),a.el=o.el),!t&&a.patchFlag!==-2&&fu(o,a)),a.type===Va&&(a.patchFlag===-1&&(a=r[s]=mi(a)),a.el=o.el),a.type===Kt&&!a.el&&(a.el=o.el)}}function o_(n){const e=n.slice(),t=[0];let i,r,s,o,a;const l=n.length;for(i=0;i<l;i++){const c=n[i];if(c!==0){if(r=t[t.length-1],n[r]<c){e[i]=r,t.push(i);continue}for(s=0,o=t.length-1;s<o;)a=s+o>>1,n[t[a]]<c?s=a+1:o=a;c<n[t[s]]&&(s>0&&(e[i]=t[s-1]),t[s]=i)}}for(s=t.length,o=t[s-1];s-- >0;)t[s]=o,o=e[o];return t}function Yh(n){const e=n.subTree.component;if(e)return e.asyncDep&&!e.asyncResolved?e:Yh(e)}function sf(n){if(n)for(let e=0;e<n.length;e++)n[e].flags|=8}function zs(n){if(n.placeholder)return n.placeholder;const e=n.component;if(e)return zs(e.subTree);const t=n.suspense;return t&&t.activeBranch?zs(t.activeBranch):null}const Kh=n=>n.__isSuspense,a_=Symbol("_deferredEnter");function l_(n,e){e&&e.pendingBranch?ze(n)?e.effects.push(...n):e.effects.push(n):ug(n)}const dt=Symbol.for("v-fgt"),Va=Symbol.for("v-txt"),Kt=Symbol.for("v-cmt"),Jo=Symbol.for("v-stc"),yr=[];let xn=null;function ye(n=!1){yr.push(xn=n?null:[])}function jh(){yr.pop(),xn=yr[yr.length-1]||null}let qs=1;function ma(n,e=!1){qs+=n,n<0&&xn&&e&&(xn.hasOnce=!0)}function Zh(n){return n.dynamicChildren=qs>0?xn||pr:null,jh(),qs>0&&xn&&xn.push(n),n}function Ce(n,e,t,i,r,s){return Zh(N(n,e,t,i,r,s,!0))}function Cn(n,e,t,i,r){return Zh(ct(n,e,t,i,r,!0))}function Ys(n){return n?n.__v_isVNode===!0:!1}function ur(n,e){return n.type===e.type&&n.key===e.key}const Jh=({key:n})=>n!=null?n:null,Qo=({ref:n,ref_key:e,ref_for:t})=>(typeof n=="number"&&(n=""+n),n!=null?Mt(n)||St(n)||qe(n)?{i:Pn,r:n,k:e,f:!!t}:n:null);function N(n,e=null,t=null,i=0,r=null,s=n===dt?0:1,o=!1,a=!1){const l={__v_isVNode:!0,__v_skip:!0,type:n,props:e,key:e&&Jh(e),ref:e&&Qo(e),scopeId:bh,slotScopeIds:null,children:t,component:null,suspense:null,ssContent:null,ssFallback:null,dirs:null,transition:null,el:null,anchor:null,target:null,targetStart:null,targetAnchor:null,staticCount:0,shapeFlag:s,patchFlag:i,dynamicProps:r,dynamicChildren:null,appContext:null,ctx:Pn};return a?(ga(l,t),s&128&&n.normalize(l)):t&&(l.shapeFlag|=Mt(t)?8:16),qs>0&&!o&&xn&&(l.patchFlag>0||s&6)&&l.patchFlag!==32&&xn.push(l),l}const ct=c_;function c_(n,e=null,t=null,i=0,r=null,s=!1){if((!n||n===Ng)&&(n=Kt),Ys(n)){const a=Wi(n,e,!0);return t&&ga(a,t),qs>0&&!s&&xn&&(a.shapeFlag&6?xn[xn.indexOf(n)]=a:xn.push(a)),a.patchFlag=-2,a}if(x_(n)&&(n=n.__vccOpts),e){e=u_(e);let{class:a,style:l}=e;a&&!Mt(a)&&(e.class=Ze(a)),ut(l)&&(Na(l)&&!ze(l)&&(l=Rt({},l)),e.style=In(l))}const o=Mt(n)?1:Kh(n)?128:Ba(n)?64:ut(n)?4:qe(n)?2:0;return N(n,e,t,i,r,o,s,!0)}function u_(n){return n?Na(n)?Rt({},n):Vh(n)?Rt({},n[np]||n):n:null}function Wi(n,e,t=!1,i=!1){const{props:r,ref:s,patchFlag:o,children:a,transition:l}=n,c=e?f_(r||{},e):r,u={__v_isVNode:!0,__v_skip:!0,type:n.type,props:c,key:c&&Jh(c),ref:e&&e.ref?t&&s?ze(s)?s.concat(Qo(e)):[s,Qo(e)]:Qo(e):s,scopeId:n.scopeId,slotScopeIds:n.slotScopeIds,children:a,target:n.target,targetStart:n.targetStart,targetAnchor:n.targetAnchor,staticCount:n.staticCount,shapeFlag:n.shapeFlag,patchFlag:e&&n.type!==dt?o===-1?16:o|16:o,dynamicProps:n.dynamicProps,dynamicChildren:n.dynamicChildren,appContext:n.appContext,dirs:n.dirs,transition:l,component:n.component,suspense:n.suspense,ssContent:n.ssContent&&Wi(n.ssContent),ssFallback:n.ssFallback&&Wi(n.ssFallback),placeholder:n.placeholder,el:n.el,anchor:n.anchor,ctx:n.ctx,ce:n.ce,cacheIndex:n.cacheIndex};return l&&i&&vr(u,l.clone(u)),u}function Wn(n=" ",e=0){return ct(Va,null,n,e)}function Kr(n,e){const t=ct(Jo,null,n);return t.staticCount=e,t}function It(n="",e=!1){return e?(ye(),Cn(Kt,null,n)):ct(Kt,null,n)}function Jn(n){return n==null||typeof n=="boolean"?ct(Kt):ze(n)?ct(dt,null,n.slice()):Ys(n)?mi(n):ct(Va,null,String(n))}function mi(n){return n.el===null&&n.patchFlag!==-1||n.memo?n:Wi(n)}function ga(n,e){let t=0;const{shapeFlag:i}=n;if(e==null)e=null;else if(ze(e))t=16;else if(typeof e=="object")if(i&65){const r=e.default;r&&(r._c&&(r._d=!1),ga(n,r()),r._c&&(r._d=!0));return}else{t=32;const r=e._;!r&&!Vh(e)?e._ctx=Pn:r===3&&Pn&&(Pn.slots._===1?e._=1:(e._=2,n.patchFlag|=1024))}else if(qe(e)){if(i&65){ga(n,{default:e});return}e={default:e,_ctx:Pn},t=32}else e=String(e),i&64?(t=16,e=[Wn(e)]):t=8;n.children=e,n.shapeFlag|=t}function f_(...n){const e={};for(let t=0;t<n.length;t++){const i=n[t];for(const r in i)if(r==="class")e.class!==i.class&&(e.class=Ze([e.class,i.class]));else if(r==="style")e.style=In([e.style,i.style]);else if(Aa(r)){const s=e[r],o=i[r];o&&s!==o&&!(ze(s)&&s.includes(o))?e[r]=s?[].concat(s,o):o:o==null&&s==null&&!Ca(r)&&(e[r]=o)}else r!==""&&(e[r]=i[r])}return e}function Kn(n,e,t,i=null){Nn(n,e,7,[t,i])}const d_=Fh();let Qh=0;function h_(){return Qh}function p_(n,e,t){const i=n.type,r=(e?e.appContext:n.appContext)||d_,s={uid:Qh++,vnode:n,type:i,parent:e,appContext:r,root:null,next:null,subTree:null,effect:null,update:null,job:null,scope:new Qc(!0),render:null,proxy:null,exposed:null,exposeProxy:null,withProxy:null,provides:e?e.provides:Object.create(r.provides),ids:e?e.ids:["",0,0],accessCache:null,renderCache:[],components:null,directives:null,propsOptions:Wh(i,r),emitsOptions:Oh(i,r),emit:null,emitted:null,propsDefaults:mt,inheritAttrs:i.inheritAttrs,ctx:mt,data:mt,props:mt,attrs:mt,slots:mt,refs:mt,setupState:mt,setupContext:null,suspense:t,suspenseId:t?t.pendingId:0,asyncDep:null,asyncResolved:!1,isMounted:!1,isUnmounted:!1,isDeactivated:!1,bc:null,c:null,bm:null,m:null,bu:null,u:null,um:null,bum:null,da:null,a:null,rtg:null,rtc:null,ec:null,sp:null};return s.ctx={_:s},s.root=e?e.root:s,s.emit=$g.bind(null,s),n.ce&&n.ce(s),s}let nn=null;const du=()=>nn||Pn;let _a,Ks;{const n=La(),e=(t,i)=>{let r;return(r=n[t])||(r=n[t]=[]),r.push(i),s=>{r.length>1?r.forEach(o=>o(s)):r[0](s)}};_a=e("__VUE_INSTANCE_SETTERS__",t=>nn=t),Ks=e("__VUE_SSR_SETTERS__",t=>js=t)}const so=n=>{const e=nn;return _a(n),n.scope.on(),()=>{n.scope.off(),_a(e)}},of=()=>{nn&&nn.scope.off(),_a(null)};function ep(n){return n.vnode.shapeFlag&4}let js=!1;function m_(n,e=!1,t=!1){e&&Ks(e);const{props:i,children:r}=n.vnode,s=ep(n);Zg(n,i,s,e),t_(n,r,t||e);const o=s?g_(n,e):void 0;return e&&Ks(!1),o}function g_(n,e){const t=n.type;n.accessCache=Object.create(null),n.proxy=new Proxy(n.ctx,Fg);const{setup:i}=t;if(i){ni();const r=n.setupContext=i.length>1?v_(n):null,s=so(n),o=ro(i,n,0,[n.props,r]),a=qd(o);if(ii(),s(),(a||n.sp)&&!Bs(n)&&Dh(n),a){if(o.then(of,of),e)return o.then(l=>{Ks(!0);try{af(n,l,e)}finally{Ks(!1)}}).catch(l=>{Fa(l,n,0,void 0,!0),n.ssrRender=(c,u)=>u("<!---->")});n.asyncDep=o}else af(n,o)}else tp(n)}function af(n,e,t){qe(e)?n.type.__ssrInlineRender?n.ssrRender=e:n.render=e:ut(e)&&(n.setupState=vh(e)),tp(n)}function tp(n,e,t){const i=n.type;n.render||(n.render=i.render||ti);{const r=so(n);ni();try{Og(n)}finally{ii(),r()}}}const np=Symbol(),__={get(n,e){return Gt(n,"get",""),e===np?n:n[e]}};function v_(n){const e=t=>{n.exposed=t||{}};return{attrs:new Proxy(n.attrs,__),slots:n.slots,emit:n.emit,expose:e}}function Ga(n){return n.exposed?n.exposeProxy||(n.exposeProxy=new Proxy(vh(au(n.exposed)),{get(e,t){if(t in e)return e[t];if(t in ks)return ks[t](n)},has(e,t){return t in e||t in ks}})):n.proxy}function x_(n){return qe(n)&&"__vccOpts"in n}const Ne=(n,e)=>sg(n,e,js);function y_(n,e,t){try{ma(-1);const i=arguments.length;return i===2?ut(e)&&!ze(e)?Ys(e)?ct(n,null,[e]):ct(n,e):ct(n,null,e):(i>3?t=Array.prototype.slice.call(arguments,2):i===3&&Ys(t)&&(t=[t]),ct(n,e,t))}finally{ma(1)}}const M_="3.5.47";/**
* @vue/runtime-dom v3.5.47
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/let nc;const lf=typeof window!="undefined"&&window.trustedTypes;if(lf)try{nc=lf.createPolicy("vue",{createHTML:n=>n})}catch{}const ip=nc?n=>nc.createHTML(n):n=>n,S_="http://www.w3.org/2000/svg",E_="http://www.w3.org/1998/Math/MathML",hi=typeof document!="undefined"?document:null,cf=hi&&hi.createElement("template"),b_={insert:(n,e,t)=>{e.insertBefore(n,t||null)},remove:n=>{const e=n.parentNode;e&&e.removeChild(n)},createElement:(n,e,t,i)=>{const r=e==="svg"?hi.createElementNS(S_,n):e==="mathml"?hi.createElementNS(E_,n):t?hi.createElement(n,{is:t}):hi.createElement(n);return n==="select"&&i&&i.multiple!=null&&r.setAttribute("multiple",i.multiple),r},createText:n=>hi.createTextNode(n),createComment:n=>hi.createComment(n),setText:(n,e)=>{n.nodeValue=e},setElementText:(n,e)=>{n.textContent=e},parentNode:n=>n.parentNode,nextSibling:n=>n.nextSibling,querySelector:n=>hi.querySelector(n),setScopeId(n,e){n.setAttribute(e,"")},insertStaticContent(n,e,t,i,r,s){const o=t?t.previousSibling:e.lastChild;if(r&&(r===s||r.nextSibling))for(;e.insertBefore(r.cloneNode(!0),t),!(r===s||!(r=r.nextSibling)););else{cf.innerHTML=ip(i==="svg"?`<svg>${n}</svg>`:i==="mathml"?`<math>${n}</math>`:n);const a=cf.content;if(i==="svg"||i==="mathml"){const l=a.firstChild;for(;l.firstChild;)a.appendChild(l.firstChild);a.removeChild(l)}e.insertBefore(a,t)}return[o?o.nextSibling:e.firstChild,t?t.previousSibling:e.lastChild]}},wi="transition",xs="animation",Zs=Symbol("_vtc"),rp={name:String,type:String,css:{type:Boolean,default:!0},duration:[String,Number,Object],enterFromClass:String,enterActiveClass:String,enterToClass:String,appearFromClass:String,appearActiveClass:String,appearToClass:String,leaveFromClass:String,leaveActiveClass:String,leaveToClass:String},T_=Rt({},Ch,rp),w_=n=>(n.displayName="Transition",n.props=T_,n),sp=w_((n,{slots:e})=>y_(Eg,A_(n),e)),Zi=(n,e=[])=>{ze(n)?n.forEach(t=>t(...e)):n&&n(...e)},uf=n=>n?ze(n)?n.some(e=>e.length>1):n.length>1:!1;function A_(n){const e={};for(const T in n)T in rp||(e[T]=n[T]);if(n.css===!1)return e;const{name:t="v",type:i,duration:r,enterFromClass:s=`${t}-enter-from`,enterActiveClass:o=`${t}-enter-active`,enterToClass:a=`${t}-enter-to`,appearFromClass:l=s,appearActiveClass:c=o,appearToClass:u=a,leaveFromClass:f=`${t}-leave-from`,leaveActiveClass:d=`${t}-leave-active`,leaveToClass:m=`${t}-leave-to`}=n,g=C_(r),_=g&&g[0],p=g&&g[1],{onBeforeEnter:h,onEnter:S,onEnterCancelled:y,onLeave:M,onLeaveCancelled:D,onBeforeAppear:L=h,onAppear:R=S,onAppearCancelled:P=y}=e,E=(T,I,O,G)=>{T._enterResolve=void 0,T._enterCancelled=G,Ji(T,I?u:a),Ji(T,I?c:o),O&&O()},v=(T,I)=>{T._leaveResolve=void 0,T._isLeaving=!1,Ji(T,f),Ji(T,m),Ji(T,d),I&&I()},U=T=>(I,O)=>{const G=T?R:S,k=()=>{I._enterResolve===k&&E(I,T,O)};I._enterResolve=k,Zi(G,[I,k]),ff(()=>{Ji(I,T?l:s),I._enterResolve===k&&(oi(I,T?u:a),uf(G)||df(I,i,_,k))})};return Rt(e,{onBeforeEnter(T){Zi(h,[T]),oi(T,s),oi(T,o)},onBeforeAppear(T){Zi(L,[T]),oi(T,l),oi(T,c)},onEnter:U(!1),onAppear:U(!0),onLeave(T,I){T._isLeaving=!0;const O=()=>{T._leaveResolve===O&&v(T,I)};T._leaveResolve=O,oi(T,f),T._enterCancelled?(oi(T,d),mf(T)):(mf(T),oi(T,d)),ff(()=>{T._leaveResolve===O&&(Ji(T,f),oi(T,m),uf(M)||df(T,i,p,O))}),Zi(M,[T,O])},onEnterCancelled(T){E(T,!1,void 0,!0),Zi(y,[T])},onAppearCancelled(T){E(T,!0,void 0,!0),Zi(P,[T])},onLeaveCancelled(T){v(T),Zi(D,[T])}})}function C_(n){if(n==null)return null;if(ut(n))return[ul(n.enter),ul(n.leave)];{const e=ul(n);return[e,e]}}function ul(n){return bm(n)}function oi(n,e){e.split(/\s+/).forEach(t=>t&&n.classList.add(t)),(n[Zs]||(n[Zs]=new Set)).add(e)}function Ji(n,e){e.split(/\s+/).forEach(i=>i&&n.classList.remove(i));const t=n[Zs];t&&(t.delete(e),t.size||(n[Zs]=void 0))}function ff(n){requestAnimationFrame(()=>{requestAnimationFrame(n)})}let R_=0;function df(n,e,t,i){const r=n._endId=++R_,s=()=>{r===n._endId&&i()};if(t!=null)return setTimeout(s,t);const{type:o,timeout:a,propCount:l}=P_(n,e);if(!o)return i();const c=o+"end";let u=0;const f=()=>{n.removeEventListener(c,d),s()},d=m=>{m.target===n&&++u>=l&&f()};setTimeout(()=>{u<l&&f()},a+1),n.addEventListener(c,d)}function P_(n,e){const t=window.getComputedStyle(n),i=g=>(t[g]||"").split(", "),r=i(`${wi}Delay`),s=i(`${wi}Duration`),o=hf(r,s),a=i(`${xs}Delay`),l=i(`${xs}Duration`),c=hf(a,l);let u=null,f=0,d=0;e===wi?o>0&&(u=wi,f=o,d=s.length):e===xs?c>0&&(u=xs,f=c,d=l.length):(f=Math.max(o,c),u=f>0?o>c?wi:xs:null,d=u?u===wi?s.length:l.length:0);const m=u===wi&&/\b(?:transform|all)(?:,|$)/.test(i(`${wi}Property`).toString());return{type:u,timeout:f,propCount:d,hasTransform:m}}function hf(n,e){for(;n.length<e.length;)n=n.concat(n);return Math.max(...e.map((t,i)=>pf(t)+pf(n[i])))}function pf(n){return n==="auto"?0:Number(n.slice(0,-1).replace(",","."))*1e3}function mf(n){return(n?n.ownerDocument:document).body.offsetHeight}function L_(n,e,t){const i=n[Zs];i&&(e=(e?[e,...i]:[...i]).join(" ")),e==null?n.removeAttribute("class"):t?n.setAttribute("class",e):n.className=e}const va=Symbol("_vod"),op=Symbol("_vsh"),D_={name:"show",beforeMount(n,{value:e},{transition:t}){n[va]=n.style.display==="none"?"":n.style.display,t&&e?t.beforeEnter(n):ys(n,e)},mounted(n,{value:e},{transition:t}){t&&e&&t.enter(n)},updated(n,{value:e,oldValue:t},{transition:i}){!e!=!t&&(i?e?(i.beforeEnter(n),ys(n,!0),i.enter(n)):i.leave(n,()=>{ys(n,!1)}):ys(n,e))},beforeUnmount(n,{value:e}){ys(n,e)}};function ys(n,e){n.style.display=e?n[va]:"none",n[op]=!e}const U_=Symbol(""),I_=/(?:^|;)\s*display\s*:/;function N_(n,e,t){const i=n.style,r=Mt(t);let s=!1;if(t&&!r){if(e)if(Mt(e))for(const o of e.split(";")){const a=o.slice(0,o.indexOf(":")).trim();t[a]==null&&Ls(i,a,"")}else for(const o in e)t[o]==null&&Ls(i,o,"");for(const o in t){o==="display"&&(s=!0);const a=t[o];a!=null?O_(n,o,!Mt(e)&&e?e[o]:void 0,a)||Ls(i,o,a):Ls(i,o,"")}}else if(r){if(e!==t){const o=i[U_];o&&(t+=";"+o),i.cssText=t,s=I_.test(t)}}else e&&n.removeAttribute("style");va in n&&((!r||e!==t)&&(n[va]=s?i.display:""),n[op]&&(i.display="none"))}const Eo=/\s*!important$/;function Ls(n,e,t){if(ze(t))t.forEach(i=>Ls(n,e,i));else if(t==null&&(t=""),e.startsWith("--"))Eo.test(t)?n.setProperty(e,t.replace(Eo,""),"important"):n.setProperty(e,t);else{const i=F_(n,e);Eo.test(t)?n.setProperty(Ar(i),t.replace(Eo,""),"important"):n[i]=t}}const gf=["Webkit","Moz","ms"],fl={};function F_(n,e){const t=fl[e];if(t)return t;let i=$n(e);if(i!=="filter"&&i in n)return fl[e]=i;i=jd(i);for(let r=0;r<gf.length;r++){const s=gf[r]+i;if(s in n)return fl[e]=s}return e}function O_(n,e,t,i){return n.tagName==="TEXTAREA"&&(e==="width"||e==="height")&&Mt(i)&&t===i}const _f="http://www.w3.org/1999/xlink";function vf(n,e,t,i,r,s=Pm(e)){i&&e.startsWith("xlink:")?t==null?n.removeAttributeNS(_f,e.slice(6,e.length)):n.setAttributeNS(_f,e,t):t==null||s&&!Jd(t)?n.removeAttribute(e):n.setAttribute(e,s?"":Un(t)?String(t):t)}function xf(n,e,t,i,r){if(e==="innerHTML"||e==="textContent"){t!=null&&(n[e]=e==="innerHTML"?ip(t):t);return}const s=n.tagName;if(e==="value"&&s!=="PROGRESS"&&!s.includes("-")){const a=s==="OPTION"?n.getAttribute("value")||"":n.value,l=t==null?n.type==="checkbox"?"on":"":String(t);(a!==l||!("_value"in n))&&(n.value=l),t==null&&n.removeAttribute(e),n._value=t;return}let o=!1;if(t===""||t==null){const a=typeof n[e];a==="boolean"?t=Jd(t):t==null&&a==="string"?(t="",o=!0):a==="number"&&(t=0,o=!0)}try{n[e]=t}catch{}o&&n.removeAttribute(r||e)}function B_(n,e,t,i){n.addEventListener(e,t,i)}function k_(n,e,t,i){n.removeEventListener(e,t,i)}const yf=Symbol("_vei");function z_(n,e,t,i,r=null){const s=n[yf]||(n[yf]={}),o=s[e];if(i&&o)o.value=i;else{const[a,l]=G_(e);if(i){const c=s[e]=X_(i,r);B_(n,a,c,l)}else o&&(k_(n,a,o,l),s[e]=void 0)}}const H_=/(Once|Passive|Capture)$/,V_=/^on:?(?:Once|Passive|Capture)$/;function G_(n){let e,t;for(;(t=n.match(H_))&&!V_.test(n);)e||(e={}),n=n.slice(0,n.length-t[1].length),e[t[1].toLowerCase()]=!0;return[n[2]===":"?n.slice(3):Ar(n.slice(2)),e]}let dl=0;const W_=Promise.resolve(),$_=()=>dl||(W_.then(()=>dl=0),dl=Date.now());function X_(n,e){const t=i=>{if(!i._vts)i._vts=Date.now();else if(i._vts<=t.attached)return;const r=t.value;if(ze(r)){const s=i.stopImmediatePropagation;i.stopImmediatePropagation=()=>{s.call(i),i._stopped=!0};const o=r.slice(),a=[i];for(let l=0;l<o.length&&!i._stopped;l++){const c=o[l];c&&Nn(c,e,5,a)}}else Nn(r,e,5,[i])};return t.value=n,t.attached=$_(),t}const Mf=n=>n.charCodeAt(0)===111&&n.charCodeAt(1)===110&&n.charCodeAt(2)>96&&n.charCodeAt(2)<123,q_=(n,e,t,i,r,s)=>{const o=r==="svg";e==="class"?L_(n,i,o):e==="style"?N_(n,t,i):Aa(e)?Ca(e)||z_(n,e,t,i,s):(e[0]==="."?(e=e.slice(1),!0):e[0]==="^"?(e=e.slice(1),!1):Y_(n,e,i,o))?(xf(n,e,i),!n.tagName.includes("-")&&(e==="value"||e==="checked"||e==="selected")&&vf(n,e,i,o,s,e!=="value")):n._isVueCE&&(K_(n,e)||n._def.__asyncLoader&&(/[A-Z]/.test(e)||!Mt(i)))?xf(n,$n(e),i,s,e):(e==="true-value"?n._trueValue=i:e==="false-value"&&(n._falseValue=i),vf(n,e,i,o))};function Y_(n,e,t,i){if(i)return!!(e==="innerHTML"||e==="textContent"||e in n&&Mf(e)&&qe(t));if(e==="spellcheck"||e==="draggable"||e==="translate"||e==="autocorrect"||e==="sandbox"&&n.tagName==="IFRAME"||e==="form"||e==="list"&&n.tagName==="INPUT"||e==="type"&&n.tagName==="TEXTAREA")return!1;if(e==="width"||e==="height"){const r=n.tagName;if(r==="IMG"||r==="VIDEO"||r==="CANVAS"||r==="SOURCE")return!1}return Mf(e)&&Mt(t)?!1:e in n}function K_(n,e){const t=n._def.props;if(!t)return!1;const i=$n(e);return Array.isArray(t)?t.some(r=>$n(r)===i):Object.keys(t).some(r=>$n(r)===i)}const j_=["ctrl","shift","alt","meta"],Z_={stop:n=>n.stopPropagation(),prevent:n=>n.preventDefault(),self:n=>n.target!==n.currentTarget,ctrl:n=>!n.ctrlKey,shift:n=>!n.shiftKey,alt:n=>!n.altKey,meta:n=>!n.metaKey,left:n=>"button"in n&&n.button!==0,middle:n=>"button"in n&&n.button!==1,right:n=>"button"in n&&n.button!==2,exact:(n,e)=>j_.some(t=>n[`${t}Key`]&&!e.includes(t))},J_=(n,e)=>{if(!n)return n;const t=n._withMods||(n._withMods={}),i=e.join(".");return t[i]||(t[i]=((r,...s)=>{for(let o=0;o<e.length;o++){const a=Z_[e[o]];if(a&&a(r,e))return}return n(r,...s)}))},Q_=Rt({patchProp:q_},b_);let Sf;function ev(){return Sf||(Sf=i_(Q_))}const tv=((...n)=>{const e=ev().createApp(...n),{mount:t}=e;return e.mount=i=>{const r=iv(i);if(!r)return;const s=e._component;!qe(s)&&!s.render&&!s.template&&(s.template=r.innerHTML),r.nodeType===1&&(r.textContent="");const o=t(r,!1,nv(r));return r instanceof Element&&(r.removeAttribute("v-cloak"),r.setAttribute("data-v-app","")),o},e});function nv(n){if(n instanceof SVGElement)return"svg";if(typeof MathMLElement=="function"&&n instanceof MathMLElement)return"mathml"}function iv(n){return Mt(n)?document.querySelector(n):n}/*!
 * pinia v2.3.1
 * (c) 2025 Eduardo San Martin Morote
 * @license MIT
 */let ap;const Wa=n=>ap=n,lp=Symbol();function ic(n){return n&&typeof n=="object"&&Object.prototype.toString.call(n)==="[object Object]"&&typeof n.toJSON!="function"}var Hs;(function(n){n.direct="direct",n.patchObject="patch object",n.patchFunction="patch function"})(Hs||(Hs={}));function rv(){const n=th(!0),e=n.run(()=>Oe({}));let t=[],i=[];const r=au({install(s){Wa(r),r._a=s,s.provide(lp,r),s.config.globalProperties.$pinia=r,i.forEach(o=>t.push(o)),i=[]},use(s){return this._a?t.push(s):i.push(s),this},_p:t,_a:null,_e:n,_s:new Map,state:e});return r}const cp=()=>{};function Ef(n,e,t,i=cp){n.push(e);const r=()=>{const s=n.indexOf(e);s>-1&&(n.splice(s,1),i())};return!t&&eu()&&nh(r),r}function Lr(n,...e){n.slice().forEach(t=>{t(...e)})}const sv=n=>n(),bf=Symbol(),hl=Symbol();function rc(n,e){n instanceof Map&&e instanceof Map?e.forEach((t,i)=>n.set(i,t)):n instanceof Set&&e instanceof Set&&e.forEach(n.add,n);for(const t in e){if(!e.hasOwnProperty(t))continue;const i=e[t],r=n[t];ic(r)&&ic(i)&&n.hasOwnProperty(t)&&!St(i)&&!qn(i)?n[t]=rc(r,i):n[t]=i}return n}const ov=Symbol();function av(n){return!ic(n)||!n.hasOwnProperty(ov)}const{assign:Ii}=Object;function lv(n){return!!(St(n)&&n.effect)}function cv(n,e,t,i){const{state:r,actions:s,getters:o}=e,a=t.state.value[n];let l;function c(){a||(t.state.value[n]=r?r():{});const u=tg(t.state.value[n]);return Ii(u,s,Object.keys(o||{}).reduce((f,d)=>(f[d]=au(Ne(()=>{Wa(t);const m=t._s.get(n);return o[d].call(m,m)})),f),{}))}return l=up(n,c,e,t,i,!0),l}function up(n,e,t={},i,r,s){let o;const a=Ii({actions:{}},t),l={deep:!0};let c,u,f=[],d=[],m;const g=i.state.value[n];!s&&!g&&(i.state.value[n]={});let _;function p(P){let E;c=u=!1,typeof P=="function"?(P(i.state.value[n]),E={type:Hs.patchFunction,storeId:n,events:m}):(rc(i.state.value[n],P),E={type:Hs.patchObject,payload:P,storeId:n,events:m});const v=_=Symbol();Mr().then(()=>{_===v&&(c=!0)}),u=!0,Lr(f,E,i.state.value[n])}const h=s?function(){const{state:E}=t,v=E?E():{};this.$patch(U=>{Ii(U,v)})}:cp;function S(){o.stop(),f=[],d=[],i._s.delete(n)}const y=(P,E="")=>{if(bf in P)return P[hl]=E,P;const v=function(){Wa(i);const U=Array.from(arguments),T=[],I=[];function O(K){T.push(K)}function G(K){I.push(K)}Lr(d,{args:U,name:v[hl],store:D,after:O,onError:G});let k;try{k=P.apply(this&&this.$id===n?this:D,U)}catch(K){throw Lr(I,K),K}return k instanceof Promise?k.then(K=>(Lr(T,K),K)).catch(K=>(Lr(I,K),Promise.reject(K))):(Lr(T,k),k)};return v[bf]=!0,v[hl]=E,v},M={_p:i,$id:n,$onAction:Ef.bind(null,d),$patch:p,$reset:h,$subscribe(P,E={}){const v=Ef(f,P,E.detached,()=>U()),U=o.run(()=>Ft(()=>i.state.value[n],T=>{(E.flush==="sync"?u:c)&&P({storeId:n,type:Hs.direct,events:m},T)},Ii({},l,E)));return v},$dispose:S},D=Ia(M);i._s.set(n,D);const R=(i._a&&i._a.runWithContext||sv)(()=>i._e.run(()=>(o=th()).run(()=>e({action:y}))));for(const P in R){const E=R[P];if(St(E)&&!lv(E)||qn(E))s||(g&&av(E)&&(St(E)?E.value=g[P]:rc(E,g[P])),i.state.value[n][P]=E);else if(typeof E=="function"){const v=y(E,P);R[P]=v,a.actions[P]=E}}return Ii(D,R),Ii(et(D),R),Object.defineProperty(D,"$state",{get:()=>i.state.value[n],set:P=>{p(E=>{Ii(E,P)})}}),i._p.forEach(P=>{Ii(D,o.run(()=>P({store:D,app:i._a,pinia:i,options:a})))}),g&&s&&t.hydrate&&t.hydrate(D.$state,g),c=!0,u=!0,D}/*! #__NO_SIDE_EFFECTS__ */function uv(n,e,t){let i,r;const s=typeof e=="function";i=n,r=s?t:e;function o(a,l){const c=pg();return a=a||(c?Fs(lp,null):null),a&&Wa(a),a=ap,a._s.has(i)||(s?up(i,e,r,a):cv(i,r,a)),a._s.get(i)}return o.$id=i,o}const Ct={dust:{start:3,perTurn:2,max:8},hand:{max:5},score:{sameHueMultiplier:2,displayScale:2,floor:0},seal:{turns:2},particles:{burstPerPlace:28,maxAlive:240,lifetimeMs:780},shaders:{flowSpeed:.7},tween:{flipMs:420,placeMs:320},ai:{lookaheadSamples:8,simTopK:5,simNoise:.35,taskWeight:3}};function fv(n){const e=[];for(let t=0;t<n;t+=1){const i=[];for(let r=0;r<n;r+=1)i.push({star:null,sealedUntilPlayerTurn:0});e.push(i)}return e}function fp(n,e,t){return e>=0&&t>=0&&e<n.size&&t<n.size}function Fn(n,e,t){var r;if(!fp(n,e,t))return null;const i=n.board[e];return i&&(r=i[t])!=null?r:null}function dv(n,e,t){const i=Fn(n,e,t);return i!==null&&n.turn<i.sealedUntilPlayerTurn}function sc(n,e,t){const i=Fn(n,e,t);return i!==null&&i.star===null&&!dv(n,e,t)}function gt(n,e,t){const i=Fn(n,e,t);return i===null?null:i.star}function dp(n,e,t){return[{row:e-1,col:t},{row:e,col:t+1},{row:e+1,col:t},{row:e,col:t-1}].filter(r=>fp(n,r.row,r.col))}function hp(n){const e=[];for(let t=0;t<n.size;t+=1)for(let i=0;i<n.size;i+=1)e.push({row:t,col:i});return e}function pp(n,e){const t=Fn(n,e.row,e.col);t!==null&&(t.star=e)}function hv(n,e,t){const i=Fn(n,e,t);if(i===null||i.star===null)return null;const r=i.star;return i.star=null,r}function pv(n,e,t){const i=Fn(n,e,t);i!==null&&(i.sealedUntilPlayerTurn=n.turn+Ct.seal.turns)}const mv=[{kind:"star",id:"s-dawn-a",name:"曦光·启明",hue:"dawn",lum:2,ports:{up:!0,right:!0,down:!0,left:!1},desc:"三向接口，适合做主轴。可花 2 星尘激活被动「延展」。",passive:"extendReach",passiveCost:2},{kind:"star",id:"s-dawn-b",name:"曦光·折辉",hue:"dawn",lum:1,ports:{up:!1,right:!0,down:!0,left:!1},desc:"低费连接点。"},{kind:"star",id:"s-dawn-c",name:"曦光·穹顶",hue:"dawn",lum:3,ports:{up:!0,right:!1,down:!0,left:!0},desc:"高光度三向枢纽。"},{kind:"star",id:"s-dawn-d",name:"曦光·侧向",hue:"dawn",lum:2,ports:{up:!0,right:!1,down:!1,left:!0},desc:"沿横向延展。"},{kind:"star",id:"s-dawn-e",name:"曦光·双生",hue:"dawn",lum:1,ports:{up:!1,right:!0,down:!1,left:!0},desc:"便宜的横向桥。"},{kind:"star",id:"s-tide-a",name:"潮汐·回流",hue:"tide",lum:2,ports:{up:!1,right:!0,down:!0,left:!0},desc:"三向接口，适合做环。可花 2 星尘激活被动「连抽」。",passive:"linkDraw",passiveCost:2},{kind:"star",id:"s-tide-b",name:"潮汐·涌动",hue:"tide",lum:1,ports:{up:!0,right:!1,down:!0,left:!1},desc:"纵向连接。"},{kind:"star",id:"s-tide-c",name:"潮汐·深蓝",hue:"tide",lum:3,ports:{up:!1,right:!0,down:!0,left:!0},desc:"高光度三向星。"},{kind:"star",id:"s-tide-d",name:"潮汐·斜坡",hue:"tide",lum:2,ports:{up:!0,right:!0,down:!1,left:!1},desc:"向右上延伸。"},{kind:"star",id:"s-tide-e",name:"潮汐·余波",hue:"tide",lum:1,ports:{up:!1,right:!1,down:!0,left:!0},desc:"低费角落星。"},{kind:"star",id:"s-shade-a",name:"幽影·斜切",hue:"shade",lum:3,ports:{up:!0,right:!0,down:!1,left:!1},desc:"高光度拐角。"},{kind:"star",id:"s-shade-b",name:"幽影·夜幕",hue:"shade",lum:2,ports:{up:!0,right:!1,down:!0,left:!0},desc:"三向接口。"},{kind:"star",id:"s-shade-c",name:"幽影·回响",hue:"shade",lum:1,ports:{up:!1,right:!0,down:!1,left:!0},desc:"横向串联。"},{kind:"star",id:"s-shade-void",name:"幽影·孤星",hue:"shade",lum:1,ports:{up:!1,right:!1,down:!1,left:!1},desc:"四面闭合，仅用于占位与任务凑数。"}],gv=[{kind:"spell",id:"sp-refract-a",name:"折射",spell:"refract",cost:2,desc:"将一枚己方星的色相改为另一种。"},{kind:"spell",id:"sp-pull-a",name:"牵引",spell:"pull",cost:2,desc:"将一枚己方星滑到相邻空格，立即结算收益。"},{kind:"spell",id:"sp-flare-a",name:"辉耀",spell:"flare",cost:3,desc:"己方星光度 +1（上限 3）。"},{kind:"spell",id:"sp-seal-a",name:"封锁",spell:"seal",cost:3,desc:"封锁空格 2 个玩家回合，双方均不可用。"},{kind:"spell",id:"sp-bridge-a",name:"星桥",spell:"bridge",cost:4,desc:"开启己方星的一条闭合接口。"},{kind:"spell",id:"sp-refract-b",name:"折射·回流",spell:"refract",cost:2,desc:"将一枚己方星的色相改为另一种（第二张）。"},{kind:"spell",id:"sp-extend-a",name:"延伸星轨",spell:"extend",cost:2,desc:"开启一枚己方星的一条闭合接口，延展连通。"},{kind:"spell",id:"sp-gravity-a",name:"引力加成",spell:"gravity",cost:3,desc:"一枚己方星所在的 ≥2 连通块，全体光度 +1（上限 3）。"},{kind:"spell",id:"sp-cut-a",name:"断轨",spell:"cut",cost:3,desc:"关闭一枚敌方星的一条接口，切断其连线（纯干扰，不掉分）。"},{kind:"spell",id:"sp-draw-a",name:"连通抽牌",spell:"draw",cost:2,desc:"指定一枚处于 ≥2 连通块的己方星，抽 1 张牌。"}],mp=[...mv,...gv],_v=new Map(mp.map(n=>[n.id,n]));function Wt(n){var e;return(e=_v.get(n))!=null?e:null}const _i=["up","right","down","left"],fs={up:{row:-1,col:0},right:{row:0,col:1},down:{row:1,col:0},left:{row:0,col:-1}},vv={up:"down",right:"left",down:"up",left:"right"};function gp(n,e,t){return n.faction===e.faction&&n.ports[t]&&e.ports[vv[t]]}function or(n,e,t,i){const r=fs[i],s=gt(n,e+r.row,t+r.col),o=gt(n,e,t);return s===null||o===null?null:gp(o,s,i)?s:null}function $i(n,e,t){const i=gt(n,e,t);if(i===null)return[];const r=i.faction,s=new Set,o=[],a=[{row:e,col:t}];for(;a.length>0;){const l=a.shift(),c=gt(n,l.row,l.col);if(!(c===null||c.faction!==r||s.has(c.uid))){s.add(c.uid),o.push(c);for(const u of _i){const f=fs[u],d=l.row+f.row,m=l.col+f.col,g=gt(n,d,m);g===null||g.faction!==r||s.has(g.uid)||gp(c,g,u)&&a.push({row:d,col:m})}}}return o}function Fi(n,e){const t=new Set,i=[];for(let r=0;r<n.size;r+=1)for(let s=0;s<n.size;s+=1){const o=gt(n,r,s);if(o===null||o.faction!==e||t.has(o.uid))continue;const a=$i(n,r,s);a.forEach(l=>t.add(l.uid)),i.push(a)}return i}function xv(n){const e=n.length;if(e===0)return 0;let t=0;for(const s of n)t+=s.lum;const i=n[0],r=e>1&&n.every(s=>s.hue===i.hue);return t*(e+1)*(r?Ct.score.sameHueMultiplier:1)}function yv(n){return n.map(e=>e.uid).sort().join("|")}function Mv(n,e){const t=new Map;for(const i of e){const r=`${i.row},${i.col}`;t.set(r,i);for(const s of dp(n,i.row,i.col))t.set(`${s.row},${s.col}`,s)}return Array.from(t.values())}function oc(n){let e=n.seed+n.rngCursor>>>0|0;e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,n.rngCursor=n.rngCursor+1>>>0,((t^t>>>14)>>>0)/4294967296}function hu(n,e,t){return t<e?e:e+Math.floor(oc(n)*(t-e+1))}function pu(n,e){const t=n.slice();for(let i=t.length-1;i>0;i-=1){const r=hu(e,0,i),s=t[i];t[i]=t[r],t[r]=s}return t}function Tf(n,e){return n[hu(e,0,n.length-1)]}function Sv(n,e){const t=[];for(const i of hp(n)){const r=gt(n,i.row,i.col);r!==null&&r.faction===e&&t.push(r)}return t}function Ev(n,e,t,i){const r=gt(n,e,t),s=gt(n,e+1,t),o=gt(n,e,t+1),a=gt(n,e+1,t+1);return r!==null&&s!==null&&o!==null&&a!==null&&r.faction===i&&s.faction===i&&o.faction===i&&a.faction===i}const _p=[{id:"line3",title:"同色三连",detail:"3 枚同色星沿直线直接连通",check:(n,e)=>{for(const t of Fi(n,e))for(const i of t)for(const r of["right","down"]){const s=or(n,i.row,i.col,r);if(s===null||s.hue!==i.hue)continue;const o=fs[r],a=or(n,s.row+o.row,s.col+o.col,r);if(a!==null&&a.hue===i.hue)return!0}return!1}},{id:"square4",title:"四星回环",detail:"2×2 四格同阵营且处于同一连通块",check:(n,e)=>{for(let t=0;t<n.size-1;t+=1)for(let i=0;i<n.size-1;i+=1){if(!Ev(n,t,i,e))continue;const r=$i(n,t,i),s=new Set(r.map(a=>a.uid));if([gt(n,t,i),gt(n,t+1,i),gt(n,t,i+1),gt(n,t+1,i+1)].every(a=>a!==null&&s.has(a.uid)))return!0}return!1}},{id:"hub",title:"枢纽",detail:"一枚星同时连通上下左右四枚己方星",check:(n,e)=>{for(const t of Sv(n,e)){const i=or(n,t.row,t.col,"up"),r=or(n,t.row,t.col,"right"),s=or(n,t.row,t.col,"down"),o=or(n,t.row,t.col,"left");if(i!==null&&r!==null&&s!==null&&o!==null)return!0}return!1}},{id:"bright",title:"高光星座",detail:"单个连通块光度总和 ≥ 8",check:(n,e)=>Fi(n,e).some(t=>t.reduce((i,r)=>i+r.lum,0)>=8)},{id:"pure",title:"纯粹之心",detail:"4 枚以上同色星处于同一连通块",check:(n,e)=>Fi(n,e).some(t=>{if(t.length<4)return!1;const i=t[0];return t.every(r=>r.hue===i.hue)})},{id:"chain5",title:"长链",detail:"单个连通块包含 5 枚以上星卡",check:(n,e)=>Fi(n,e).some(t=>t.length>=5)},{id:"twins",title:"双生",detail:"同时存在两个大小 ≥ 3 的独立连通块",check:(n,e)=>Fi(n,e).filter(t=>t.length>=3).length>=2},{id:"edge",title:"边缘之光",detail:"一个 ≥3 的连通块中至少有一枚星位于棋盘边缘",check:(n,e)=>Fi(n,e).some(t=>t.length>=3&&t.some(i=>i.row===0||i.col===0||i.row===n.size-1||i.col===n.size-1))}];function vp(n){var e;return(e=_p.find(t=>t.id===n))!=null?e:null}function wf(n,e,t){const i=_p.map(r=>r.id);return pu(i,n).slice(0,t)}function Js(n,e){const t=n[e],i=[];for(const r of t.tasks){if(t.completed.includes(r))continue;const s=vp(r);s!==null&&s.check(n,e)&&(t.completed.push(r),i.push(r))}return i}const xp=["dawn","tide","shade"];function Ot(n,e){return n[e]}function Ti(n,e,t){var i;return(i=Ot(n,e).hand.find(r=>r.uid===t))!=null?i:null}function oo(n,e){return n.phase===e}function zi(n,e,t,i,r){n.log.push({turn:n.turn,faction:e,type:t,detail:i,delta2:r})}function mu(n,e,t){const i=new Map;for(const r of t){const s=Fn(n,r.row,r.col);if(s===null||s.star===null||s.star.faction!==e)continue;const o=$i(n,r.row,r.col);i.set(yv(o),o)}return i}function Af(n){let e=0;return n.forEach(t=>{e+=xv(t)}),e}function yp(n,e,t,i){const r=mu(n,e,i),s=Af(r)-Af(t),o=Ot(n,e),a=Math.max(Ct.score.floor,o.resonance2+s),l=a-o.resonance2;return o.resonance2=a,l}function ao(n,e){var i;const t=Ot(n,e);if(t.deck.length===0){if(t.discard.length===0)return null;t.deck=pu(t.discard,n),t.discard=[]}return(i=t.deck.pop())!=null?i:null}function ac(n,e){const t=Ot(n,e);for(;t.hand.length<Ct.hand.max;){const i=ao(n,e);if(i===null)break;t.hand.push(i)}}function $a(n,e,t){const i=Ot(n,e),r=i.hand.findIndex(o=>o.uid===t),s=i.hand[r];return i.hand.splice(r,1),i.discard.push(s),s}function Sr(n,e,t,i,r){if(!oo(n,e)||n.mainUsed)return!1;const s=Ti(n,e,t);if(s===null)return!1;const o=Wt(s.defId);return o===null||o.kind!=="star"||Ot(n,e).dust<o.lum?!1:sc(n,i,r)}function Qs(n,e,t,i,r){if(!Sr(n,e,t,i,r))return{ok:!1,reason:"无法放置：检查星尘、手牌与目标格",delta2:0};const s=Ti(n,e,t),o=Wt(s.defId);if(o===null||o.kind!=="star")return{ok:!1,reason:"卡牌定义缺失",delta2:0};const a=mu(n,e,[{row:i,col:r}]);$a(n,e,t),Ot(n,e).dust-=o.lum;const l=o.passive!==void 0&&s.passiveActive===!0,c={uid:s.uid,defId:s.defId,faction:e,row:i,col:r,hue:o.hue,lum:o.lum,ports:{...o.ports},passiveActive:l};pp(n,c);const u=yp(n,e,a,[{row:i,col:r}]);if(n.mainUsed=!0,Js(n,e),zi(n,e,"place",`放置 ${o.name} 于 (${i+1},${r+1})`,u),l){if(o.passive==="extendReach"){for(const f of _i)if(!c.ports[f]){c.ports[f]=!0;break}zi(n,e,"spell",`被动·延展：${o.name} 开启一条接口`,0)}else if(o.passive==="linkDraw"&&$i(n,i,r).length>=2){const f=ao(n,e);f!==null&&Ot(n,e).hand.push(f),zi(n,e,"spell",`被动·连抽：${o.name} 连通成型，抽 1 张`,0)}}return Xa(n),{ok:!0,reason:"",delta2:u}}function bv(n,e){return n.row===e.row&&n.col===e.col&&n.edge===e.edge&&n.hue===e.hue}function yi(n,e,t){var l;const i=Ti(n,e,t);if(i===null)return[];const r=Wt(i.defId);if(r===null||r.kind!=="spell")return[];const s=[],o=[],a=[];for(let c=0;c<n.size;c+=1)for(let u=0;u<n.size;u+=1){const f=(l=Fn(n,c,u))==null?void 0:l.star;f!=null&&(f.faction===e?o.push({star:f,coord:{row:c,col:u}}):a.push({star:f,coord:{row:c,col:u}}))}if(r.spell==="seal")for(let c=0;c<n.size;c+=1)for(let u=0;u<n.size;u+=1)sc(n,c,u)&&s.push({row:c,col:u});else if(r.spell==="flare")for(const c of o)c.star.lum<3&&s.push({row:c.coord.row,col:c.coord.col});else if(r.spell==="bridge")for(const c of o)for(const u of _i)c.star.ports[u]||s.push({row:c.coord.row,col:c.coord.col,edge:u});else if(r.spell==="pull")for(const c of o)for(const u of _i){const f=fs[u],d=c.coord.row+f.row,m=c.coord.col+f.col;sc(n,d,m)&&s.push({row:c.coord.row,col:c.coord.col,edge:u})}else if(r.spell==="refract")for(const c of o)for(const u of xp)u!==c.star.hue&&s.push({row:c.coord.row,col:c.coord.col,hue:u});else if(r.spell==="extend")for(const c of o)for(const u of _i)c.star.ports[u]||s.push({row:c.coord.row,col:c.coord.col,edge:u});else if(r.spell==="gravity")for(const c of o)c.star.lum<3&&s.push({row:c.coord.row,col:c.coord.col});else if(r.spell==="cut")for(const c of a)for(const u of _i)c.star.ports[u]&&s.push({row:c.coord.row,col:c.coord.col,edge:u});else if(r.spell==="draw")for(const c of o)$i(n,c.coord.row,c.coord.col).length>=2&&s.push({row:c.coord.row,col:c.coord.col});return s}function eo(n,e,t,i){if(!oo(n,e)||n.spellUsed)return!1;const r=Ti(n,e,t);if(r===null)return!1;const s=Wt(r.defId);return s===null||s.kind!=="spell"||Ot(n,e).dust<s.cost?!1:yi(n,e,t).some(o=>bv(o,i))}function xa(n,e,t,i){if(!eo(n,e,t,i))return{ok:!1,reason:"星术无合法目标或星尘不足",delta2:0};const r=Ti(n,e,t),s=Wt(r.defId);if(s===null||s.kind!=="spell")return{ok:!1,reason:"卡牌定义缺失",delta2:0};const o={row:i.row,col:i.col},a=s.spell==="seal"||s.spell==="cut"?new Map:mu(n,e,[o]);$a(n,e,t),Ot(n,e).dust-=s.cost,n.spellUsed=!0;let l=[o],c="";if(s.spell==="flare"){const f=gt(n,o.row,o.col);if(f===null)return{ok:!1,reason:"目标星卡不存在",delta2:0};f.lum=Math.min(3,f.lum+1),c=`辉耀：光度提升至 ${f.lum}`}else if(s.spell==="bridge"){const f=gt(n,o.row,o.col);if(f===null||i.edge===void 0)return{ok:!1,reason:"目标星卡不存在",delta2:0};f.ports[i.edge]=!0,c=`星桥：开启 ${i.edge} 接口`}else if(s.spell==="refract"){const f=gt(n,o.row,o.col);if(f===null||i.hue===void 0)return{ok:!1,reason:"目标星卡不存在",delta2:0};f.hue=i.hue,c=`折射：色相改为 ${i.hue}`}else if(s.spell==="pull"){if(gt(n,o.row,o.col)===null||i.edge===void 0)return{ok:!1,reason:"目标星卡不存在",delta2:0};const d=fs[i.edge],m={row:o.row+d.row,col:o.col+d.col},g=hv(n,o.row,o.col);if(g===null)return{ok:!1,reason:"目标星卡不存在",delta2:0};const _={uid:g.uid,defId:g.defId,faction:g.faction,row:m.row,col:m.col,hue:g.hue,lum:g.lum,ports:{...g.ports}};pp(n,_),l=Mv(n,[m,o]),c=`牵引：移动至 (${m.row+1},${m.col+1})`}else if(s.spell==="seal")pv(n,o.row,o.col),c=`封锁：(${o.row+1},${o.col+1}) 封印 ${Ct.seal.turns} 回合`;else if(s.spell==="extend"){const f=gt(n,o.row,o.col);if(f===null||i.edge===void 0)return{ok:!1,reason:"目标星卡不存在",delta2:0};f.ports[i.edge]=!0,c=`延伸星轨：开启 ${i.edge} 接口`}else if(s.spell==="gravity"){if(gt(n,o.row,o.col)===null)return{ok:!1,reason:"目标星卡不存在",delta2:0};const d=$i(n,o.row,o.col);if(d.length<2)return{ok:!1,reason:"引力加成需作用于 ≥2 的连通块",delta2:0};for(const m of d)m.lum=Math.min(3,m.lum+1);l=d.map(m=>({row:m.row,col:m.col})),c=`引力加成：${d.length} 枚星光度 +1`}else if(s.spell==="cut"){const f=gt(n,o.row,o.col);if(f===null||i.edge===void 0||f.faction===e)return{ok:!1,reason:"切断只能作用于敌方星的接口",delta2:0};f.ports[i.edge]=!1,c=`切断：敌方 ${i.edge} 接口关闭`}else if(s.spell==="draw"){if(gt(n,o.row,o.col)===null)return{ok:!1,reason:"目标星卡不存在",delta2:0};if($i(n,o.row,o.col).length<2)return{ok:!1,reason:"连通块不足 2 枚，无法抽牌",delta2:0};const d=ao(n,e);d!==null&&Ot(n,e).hand.push(d),c=`连通抽牌：抽取 1 张${d===null?"（牌库空）":""}`}const u=s.spell==="seal"||s.spell==="cut"?0:yp(n,e,a,l);return Js(n,e),zi(n,e,"spell",c,u),Xa(n),{ok:!0,reason:"",delta2:u}}function ya(n,e,t){if(!oo(n,e)||n.swapUsed||Ti(n,e,t)===null)return!1;const i=Ot(n,e);return i.deck.length+i.discard.length>1}function Cf(n,e,t){var s;if(!ya(n,e,t))return{ok:!1,reason:"本回合已弃抽，或牌库无可抽牌",delta2:0};const i=$a(n,e,t),r=ao(n,e);return r!==null&&Ot(n,e).hand.push(r),n.swapUsed=!0,zi(n,e,"swap",`弃抽：${i.uid} → ${(s=r==null?void 0:r.uid)!=null?s:"无"}`,0),{ok:!0,reason:"",delta2:0}}function gu(n,e,t){if(!oo(n,e)||Ti(n,e,t)===null)return!1;const i=Ot(n,e);return i.dust>=1&&i.deck.length+i.discard.length>1}function Tv(n,e,t){var s;if(!gu(n,e,t))return{ok:!1,reason:"星尘不足 1 或牌库无可抽牌",delta2:0};const i=$a(n,e,t);Ot(n,e).dust-=1;const r=ao(n,e);return r!==null&&Ot(n,e).hand.push(r),zi(n,e,"swap",`星尘换牌：${i.uid} → ${(s=r==null?void 0:r.uid)!=null?s:"无"}（耗 1 星尘）`,0),{ok:!0,reason:"",delta2:0}}function Ma(n,e,t){var s;if(!oo(n,e))return!1;const i=Ti(n,e,t);if(i===null||i.passiveActive===!0)return!1;const r=Wt(i.defId);return r===null||r.kind!=="star"||r.passive===void 0?!1:Ot(n,e).dust>=((s=r.passiveCost)!=null?s:2)}function wv(n,e,t){var o,a;if(!Ma(n,e,t))return{ok:!1,reason:"该卡无被动、已激活，或星尘不足",delta2:0};const i=Ti(n,e,t),r=Wt(i.defId),s=r!==null&&r.kind==="star"&&(o=r.passiveCost)!=null?o:2;return i.passiveActive=!0,Ot(n,e).dust-=s,zi(n,e,"spell",`激活被动：${(a=r==null?void 0:r.name)!=null?a:"星卡"}（耗 ${s} 星尘）`,0),{ok:!0,reason:"",delta2:0}}function _u(n,e,t=!0){n.phase=e,n.mainUsed=!1,n.spellUsed=!1,n.swapUsed=!1;const i=Ot(n,e);t&&(i.dust=Math.min(Ct.dust.max,i.dust+Ct.dust.perTurn)),ac(n,e),Js(n,e),Xa(n)}function Xa(n){n.phase!=="over"&&(n.player.completed.length>=n.taskCount?(n.phase="over",n.winner="player",n.reason="完成全部星契任务"):n.ai.completed.length>=n.taskCount&&(n.phase="over",n.winner="ai",n.reason="对手率先完成星契任务"))}function Av(n){var s,o;const e=[];for(let a=0;a<n.size;a+=1)for(let l=0;l<n.size;l+=1)((s=Fn(n,a,l))==null?void 0:s.star)!==null&&e.push({row:a,col:l});if(e.length===0)return;const t=Tf(e,n),i=(o=Fn(n,t.row,t.col))==null?void 0:o.star;if(i==null)return;const r=xp.filter(a=>a!==i.hue);i.hue=Tf(r,n),zi(n,"player","storm",`星尘暴改写了 (${t.row+1},${t.col+1}) 的色相`,0),Js(n,"player"),Js(n,"ai"),Xa(n)}function Cv(n){if(n.phase!=="over"){if(n.turn+=1,n.turn>n.turnLimit){Rv(n);return}_u(n,"player"),n.stormEvery>0&&(n.turn-1)%n.stormEvery===0&&Av(n)}}function Rv(n){if(n.phase==="over")return;const e=n.player,t=n.ai;e.resonance2>t.resonance2?(n.winner="player",n.reason="共鸣值领先"):e.resonance2<t.resonance2?(n.winner="ai",n.reason="共鸣值落后"):e.completed.length>t.completed.length?(n.winner="player",n.reason="同分，完成任务数领先"):e.completed.length<t.completed.length?(n.winner="ai",n.reason="同分，完成任务数落后"):(n.winner="draw",n.reason="共鸣值与任务数完全相同"),n.phase="over"}function ds(n){const e=JSON.stringify(n);return JSON.parse(e)}function Mp(n,e,t){return(e[t].completed.length-n[t].completed.length)*Ct.ai.taskWeight*4}function ns(n,e){const t=n[e],i=[];for(const r of t.hand){const s=Wt(r.defId);if(!(s===null||s.kind!=="star"||s.lum>t.dust))for(const o of hp(n)){if(!Sr(n,e,r.uid,o.row,o.col))continue;const a=ds(n),l=Qs(a,e,r.uid,o.row,o.col);l.ok&&i.push({uid:r.uid,coord:o,score:l.delta2+Mp(n,a,e)})}}return i.sort((r,s)=>s.score-r.score)}function lo(n,e){const t=n[e];let i=null;for(const r of t.hand){const s=Wt(r.defId);if(!(s===null||s.kind!=="spell"||s.cost>t.dust))for(const o of yi(n,e,r.uid)){if(!eo(n,e,r.uid,o))continue;const a=ds(n),l=xa(a,e,r.uid,o);if(!l.ok)continue;const c=l.delta2+Mp(n,a,e);(i===null||c>i.score)&&(i={uid:r.uid,target:o,score:c})}}return i}function co(n,e){const t=n[e];for(const i of t.hand)if(ya(n,e,i.uid))return i.uid;return null}function Pv(n,e){var s,o,a,l,c;const t=(s=ns(n,e)[0])!=null?s:null,i=lo(n,e),r=t===null&&i===null?co(n,e):null;return{placeUid:(o=t==null?void 0:t.uid)!=null?o:null,placeCoord:(a=t==null?void 0:t.coord)!=null?a:null,spellUid:(l=i==null?void 0:i.uid)!=null?l:null,spellTarget:(c=i==null?void 0:i.target)!=null?c:null,swapUid:r}}function Sp(n,e){var a,l,c;const t=ns(n,e).slice(0,Ct.ai.lookaheadSamples);let i=null;for(const u of t){const f=ds(n);if(!Qs(f,e,u.uid,u.coord.row,u.coord.col).ok)continue;const m="player";_u(f,m,!0);const g=ns(f,m)[0],_=g===void 0?0:g.score,p=u.score-_*.5;(i===null||p>i.net)&&(i={uid:u.uid,coord:u.coord,net:p})}const r=i===null?null:i,s=lo(n,e),o=r===null&&s===null?co(n,e):null;return{placeUid:(a=r==null?void 0:r.uid)!=null?a:null,placeCoord:r===null?null:{row:r.coord.row,col:r.coord.col},spellUid:(l=s==null?void 0:s.uid)!=null?l:null,spellTarget:(c=s==null?void 0:s.target)!=null?c:null,swapUid:o}}function Lv(n,e){var o,a,l,c,u,f,d;const t=ns(n,e).slice(0,Ct.ai.simTopK);let i=(o=t[0])!=null?o:null;if(t.length>1){const m=t.map(p=>Math.max(.5,p.score+Ct.ai.taskWeight)),g=m.reduce((p,h)=>p+h,0);let _=oc(n)*g;i=(a=t[t.length-1])!=null?a:null;for(let p=0;p<t.length;p+=1)if(_-=m[p],_<=0){i=(l=t[p])!=null?l:null;break}oc(n)<Ct.ai.simNoise&&(i=(c=t[hu(n,0,t.length-1)])!=null?c:null)}const r=lo(n,e),s=i===null&&r===null?co(n,e):null;return{placeUid:(u=i==null?void 0:i.uid)!=null?u:null,placeCoord:i===null?null:{row:i.coord.row,col:i.coord.col},spellUid:(f=r==null?void 0:r.uid)!=null?f:null,spellTarget:(d=r==null?void 0:r.target)!=null?d:null,swapUid:s}}function Dv(n,e){return Sp(n,e)}function Uv(n,e){var a,l,c,u,f,d;const r=(l=(a=ns(n,e).map(m=>{var _,p;let g=0;for(const[h,S]of[[-1,0],[1,0],[0,-1],[0,1]]){const y=(_=n.board[m.coord.row+h])==null?void 0:_[m.coord.col+S];((p=y==null?void 0:y.star)==null?void 0:p.faction)===e&&(g+=1)}return{candidate:m,score:m.score+g*6}}).sort((m,g)=>g.score-m.score)[0])==null?void 0:a.candidate)!=null?l:null,s=lo(n,e),o=r===null&&s===null?co(n,e):null;return{placeUid:(c=r==null?void 0:r.uid)!=null?c:null,placeCoord:(u=r==null?void 0:r.coord)!=null?u:null,spellUid:(f=s==null?void 0:s.uid)!=null?f:null,spellTarget:(d=s==null?void 0:s.target)!=null?d:null,swapUid:o}}function Iv(n,e){var c,u,f,d,m;const t=n[e];let i=null,r=-1;for(const g of t.hand){const _=Wt(g.defId);if(!(_===null||_.kind!=="spell"||_.cost>t.dust)&&!(_.spell!=="cut"&&_.spell!=="seal"&&_.spell!=="pull"))for(const p of yi(n,e,g.uid)){if(!eo(n,e,g.uid,p))continue;const h=_.spell==="cut"?3:_.spell==="seal"?2:1;h>r&&(r=h,i={uid:g.uid,target:p})}}let s=null,o=null;if(i!==null){const g=ds(n);xa(g,e,i.uid,i.target).ok&&(s=i.uid,o=i.target)}if(s===null){const g=lo(n,e);s=(c=g==null?void 0:g.uid)!=null?c:null,o=(u=g==null?void 0:g.target)!=null?u:null}const a=(f=ns(n,e)[0])!=null?f:null,l=a===null&&s===null?co(n,e):null;return{placeUid:(d=a==null?void 0:a.uid)!=null?d:null,placeCoord:(m=a==null?void 0:a.coord)!=null?m:null,spellUid:s,spellTarget:o,swapUid:l}}const Bi=[{id:"level-1",name:"观星初阶",size:4,aiKind:"defensive",turnLimit:12,taskCount:2,initialSeals:[],stormEvery:0,desc:"4×4 教学星盘，保守型 AI（一步预判，稳中求进）。先完成 2 个星契即可获胜。"},{id:"level-2",name:"潮汐回廊",size:5,aiKind:"aggressive",turnLimit:16,taskCount:3,initialSeals:[{row:1,col:1},{row:3,col:3}],stormEvery:0,desc:"5×5 星盘，两处封锁格，抢连通型 AI（贴块扩张）。"},{id:"level-3",name:"日蚀之境",size:5,aiKind:"disruptor",turnLimit:14,taskCount:3,initialSeals:[],stormEvery:3,desc:"每 3 个玩家回合触发星尘暴；干扰型 AI 会优先断轨、封锁与牵引。"}];function Ep(n){var e;return(e=Bi.find(t=>t.id===n))!=null?e:null}function Rf(n){return{faction:n,dust:Ct.dust.start,deck:[],hand:[],discard:[],resonance2:Ct.score.floor,tasks:[],completed:[]}}function Pf(n,e){const t=mp.map(i=>({uid:`${n}-${i.id}`,defId:i.id}));return pu(t,e)}function Nv(n,e){var s;const t=(s=Ep(n))!=null?s:Bi[0],r={seed:Date.now()>>>0,rngCursor:0,levelId:t.id,size:t.size,taskCount:t.taskCount,turnLimit:t.turnLimit,stormEvery:t.stormEvery,board:fv(t.size),player:Rf("player"),ai:Rf("ai"),turn:1,phase:"player",mainUsed:!1,spellUsed:!1,swapUsed:!1,winner:null,reason:"",log:[]};r.player.tasks=wf(r,"player",t.taskCount),r.ai.tasks=wf(r,"ai",t.taskCount),r.player.deck=Pf("player",r),r.ai.deck=Pf("ai",r),ac(r,"player"),ac(r,"ai");for(const o of t.initialSeals){const a=r.board[o.row],l=a==null?void 0:a[o.col];l!==void 0&&(l.sealedUntilPlayerTurn=r.turn+Ct.seal.turns)}return r}function Lf(n){const e=n/Ct.score.displayScale;return Number.isInteger(e)?String(e):e.toFixed(1)}const vu="star-pact.save.v1",bp="star-pact.progress.v1",Tp="star-pact.settings.v1",xu="star-pact.tutorial.v1",wp=1;function qa(n){try{const e=localStorage.getItem(n);return e===null?null:JSON.parse(e)}catch{return null}}function Ya(n,e){try{localStorage.setItem(n,JSON.stringify(e))}catch{}}function Fv(n){const e={version:wp,state:n,savedAt:Date.now()};Ya(vu,e)}function yu(){const n=qa(vu);if(n===null||n.version!==wp)return null;const e=n.state;return e===null||typeof e!="object"||!Array.isArray(e.board)||e.player===void 0||e.ai===void 0?null:e}function Ov(){return yu()!==null}function Bv(){try{localStorage.removeItem(vu)}catch{}}function kv(){return{unlocked:["level-1"],best:{}}}function zv(){const n=qa(bp);return n===null||!Array.isArray(n.unlocked)?kv():(n.unlocked.includes("level-1")||n.unlocked.push("level-1"),(n.best===null||typeof n.best!="object")&&(n.best={}),n)}function Df(n){Ya(bp,n)}function Hv(){return{quality:"high",sound:!0}}function Uf(){const n=qa(Tp);return n===null?Hv():{quality:n.quality==="low"?"low":"high",sound:n.sound!==!1}}function If(n){Ya(Tp,n)}function Vv(){var n;return((n=qa(xu))==null?void 0:n.done)===!0}function Gv(){Ya(xu,{done:!0})}function Nf(){try{localStorage.removeItem(xu)}catch{}}function Ms(n){return n.phase}const Nt=uv("game",()=>{const n=Oe("menu"),e=Oe(null),t=Oe(null),i=Oe(null),r=Oe(""),s=Oe(!1),o=Oe(!1),a=Oe(0),l=Oe(zv()),c=Oe(Uf()),u=Oe(Vv()),f=Oe(!1),d=Oe(0),m=Ne(()=>e.value===null?null:Ep(e.value.levelId)),g=Ne(()=>e.value===null?"0":Lf(e.value.player.resonance2)),_=Ne(()=>e.value===null?"0":Lf(e.value.ai.resonance2)),p=Ne(()=>Ov());function h(V){n.value=V,r.value=""}function S(){c.value=Uf()}function y(){e.value!==null&&Fv(e.value)}function M(V){if(!l.value.unlocked.includes(V)){r.value="该关卡尚未解锁";return}e.value=Nv(V),t.value=null,i.value=null,o.value=!1,a.value=0,r.value="玩家回合：放置一枚星卡，或先施展星术。",y(),n.value="game"}function D(){const V=yu();if(V===null){r.value="没有可读取的存档";return}e.value=V,t.value=null,i.value=null,o.value=V.phase==="over",r.value="已读取本地存档。",n.value="game"}function L(V){const ce=e.value;if(ce===null||ce.phase!=="player")return;const ue=ce.player.hand.find(ie=>ie.uid===V);if(ue===void 0)return;const Y=Wt(ue.defId);if(Y!==null)if(Y.kind==="spell"){if(yi(ce,"player",V).length===0){r.value=`${Y.name} 当前没有合法目标，不可打出。`;return}t.value=null,i.value=V,r.value=`已选择 ${Y.name}：点击星盘上的目标，或从右侧目标列表选择。`}else t.value=V,i.value=null,r.value=`已选择 ${Y.name}：点击空格放置。`}function R(V,ce){return V.ok?(a.value=V.delta2,r.value=ce,!0):(r.value=V.reason,!1)}function P(V){var de,A,F;const ce=e.value,ue=i.value;if(ce===null||ue===null||ce.phase!=="player")return;if(!eo(ce,"player",ue,V)){r.value="该目标不合法，星术未消耗。";return}const Y=Wt((A=(de=ce.player.hand.find($=>$.uid===ue))==null?void 0:de.defId)!=null?A:""),ie=xa(ce,"player",ue,V);R(ie,`${(F=Y==null?void 0:Y.name)!=null?F:"星术"} 已结算，收益 ${ie.delta2}。`)&&(i.value=null),O(),y()}function E(V){var Y,ie,de;const ce=e.value;if(ce===null||ce.phase!=="player")return;if(i.value!==null){const F=yi(ce,"player",i.value).find($=>$.row===V.row&&$.col===V.col);if(F===void 0){r.value="该格不是此星术的合法目标。";return}P(F);return}if(t.value!==null){const A=Wt((ie=(Y=ce.player.hand.find($=>$.uid===t.value))==null?void 0:Y.defId)!=null?ie:"");if(!Sr(ce,"player",t.value,V.row,V.col)){r.value="无法放置：星尘不足、目标格被封锁或已有星卡。";return}const F=Qs(ce,"player",t.value,V.row,V.col);R(F,`${(de=A==null?void 0:A.name)!=null?de:"星卡"} 落位，收益 ${F.delta2}。`)&&(t.value=null),O(),y();return}const ue=gt(ce,V.row,V.col);ue!==null&&ue.faction==="player"&&(r.value=`己方星卡：光度 ${ue.lum}，色相 ${ue.hue}。可对其施展星术。`)}function v(){var Y;const V=e.value;if(V===null||V.phase!=="player")return;const ce=(Y=t.value)!=null?Y:i.value;if(ce===null||!ya(V,"player",ce)){r.value="本回合已弃抽，或牌库无可抽牌。";return}const ue=Cf(V,"player",ce);R(ue,"已弃 1 张并抽 1 张（不消耗星尘）。")&&(t.value=null,i.value=null),y()}function U(){var Y;const V=e.value;if(V===null||V.phase!=="player")return;const ce=(Y=t.value)!=null?Y:i.value;if(ce===null||!gu(V,"player",ce)){r.value="星尘不足 1 或牌库无可抽牌。";return}const ue=Tv(V,"player",ce);R(ue,"星尘换牌：消耗 1 星尘，弃 1 抽 1。")&&(t.value=null,i.value=null),y()}function T(){const V=e.value;if(V===null||V.phase!=="player")return;const ce=t.value;if(ce===null||!Ma(V,"player",ce)){r.value="该卡无被动、已激活，或星尘不足。";return}const ue=wv(V,"player",ce);R(ue,"被动已激活，落子时生效。"),y()}function I(){const V=e.value,ce=i.value;return V===null||ce===null?[]:yi(V,"player",ce)}function O(){var ce;const V=e.value;if(!(V===null||V.phase!=="over")){if(o.value=!0,V.winner==="player"){l.value.best[V.levelId]=Math.max((ce=l.value.best[V.levelId])!=null?ce:0,V.player.resonance2);const ue=Bi.findIndex(ie=>ie.id===V.levelId),Y=Bi[ue+1];Y!==void 0&&!l.value.unlocked.includes(Y.id)&&l.value.unlocked.push(Y.id),Df(l.value)}y()}}async function G(){var ce,ue;const V=e.value;if(!(V===null||V.phase!=="player")){if(t.value=null,i.value=null,s.value=!0,r.value="对手正在观星…",await new Promise(Y=>setTimeout(Y,320)),_u(V,"ai",V.turn>1),Ms(V)!=="over"){const Y=(ue=(ce=m.value)==null?void 0:ce.aiKind)!=null?ue:"greedy",ie=Y==="defensive"?Dv(V,"ai"):Y==="aggressive"?Uv(V,"ai"):Y==="disruptor"?Iv(V,"ai"):Y==="lookahead"?Sp(V,"ai"):Y==="sim"?Lv(V,"ai"):Pv(V,"ai");ie.placeUid!==null&&ie.placeCoord!==null&&Sr(V,"ai",ie.placeUid,ie.placeCoord.row,ie.placeCoord.col)&&Qs(V,"ai",ie.placeUid,ie.placeCoord.row,ie.placeCoord.col),Ms(V)!=="over"&&ie.spellUid!==null&&ie.spellTarget!==null&&eo(V,"ai",ie.spellUid,ie.spellTarget)&&xa(V,"ai",ie.spellUid,ie.spellTarget),Ms(V)!=="over"&&ie.swapUid!==null&&ya(V,"ai",ie.swapUid)&&Cf(V,"ai",ie.swapUid)}Ms(V)!=="over"&&Cv(V),s.value=!1,r.value=Ms(V)==="over"?`对局结束：${V.reason}`:`第 ${V.turn} 回合：轮到玩家。`,O(),y()}}function k(){if(e.value===null)return;const V=ds(e.value);r.value=`调试：seed=${V.seed}，游标=${V.rngCursor}，回合=${V.turn}`}function K(){const V=e.value;if(V===null)return;const ce=Bi.findIndex(Y=>Y.id===V.levelId),ue=Bi[ce+1];if(ue===void 0||!l.value.unlocked.includes(ue.id)){o.value=!1,h("levels");return}o.value=!1,M(ue.id)}function H(){const V=e.value;V!==null&&(o.value=!1,M(V.levelId))}function me(){Bv(),Nf(),u.value=!1,f.value=!1,l.value={unlocked:["level-1"],best:{}},Df(l.value),e.value=null,o.value=!1,h("menu")}function ve(V){c.value.quality=V,If(c.value)}function Se(){c.value.sound=!c.value.sound,If(c.value)}function Fe(){Gv(),u.value=!0}function Ve(){d.value+=1}function se(){Nf(),u.value=!1,f.value=!1,d.value+=1}return{route:n,game:e,selectedUid:t,pendingSpellUid:i,message:r,thinking:s,resultOpen:o,lastDelta:a,progress:l,settings:c,tutorialDone:u,tutorialAutoShown:f,tutorialRequest:d,level:m,playerScore:g,aiScore:_,canContinue:p,setRoute:h,restoreSettings:S,startLevel:M,continueGame:D,selectCard:L,clickCell:E,castTarget:P,swapSelected:v,dustSwapSelected:U,activatePassiveSelected:T,legalTargetsForSelected:I,endTurn:G,nextLevel:K,retry:H,resetAll:me,setQuality:ve,toggleSound:Se,completeTutorial:Fe,requestTutorial:Ve,resetTutorial:se,simulateDebug:k}});let Dr=null,Vs=null,Ap=!0,Ff=!1;function Wv(){var e,t;if(typeof window=="undefined")return null;const n=globalThis;return(t=(e=n.AudioContext)!=null?e:n.webkitAudioContext)!=null?t:null}function Cp(){if(Dr!==null)return Dr;const n=Wv();if(n===null)return null;try{return Dr=new n,Vs=Dr.createGain(),Vs.gain.value=.42,Vs.connect(Dr.destination),Dr}catch{return null}}function $v(){if(!Ap)return null;const n=Cp();return n===null?null:(n.state==="suspended"&&n.resume().catch(()=>{}),n)}function Xv(){if(Ff||typeof document=="undefined")return;Ff=!0;const n=()=>{const e=Cp();e!==null&&e.state==="suspended"&&e.resume().catch(()=>{}),document.removeEventListener("pointerdown",n,!0),document.removeEventListener("keydown",n,!0)};document.addEventListener("pointerdown",n,!0),document.addEventListener("keydown",n,!0)}function qv(n){Ap=n}function Yv(n,e,t){var r,s,o;const i=n.currentTime;for(const a of t){const l=n.createOscillator(),c=n.createGain();l.type=(r=a.type)!=null?r:"sine";const u=i+a.start;l.frequency.setValueAtTime(a.freq,u),a.to!==void 0&&l.frequency.exponentialRampToValueAtTime(Math.max(1,a.to),u+a.dur);const f=(s=a.gain)!=null?s:.12,d=(o=a.attack)!=null?o:.006;c.gain.setValueAtTime(1e-4,u),c.gain.exponentialRampToValueAtTime(f,u+d),c.gain.exponentialRampToValueAtTime(1e-4,u+a.dur),l.connect(c),c.connect(e),l.start(u),l.stop(u+a.dur+.02)}}const Kv={click:[{freq:1500,to:2200,start:0,dur:.06,type:"triangle",gain:.1}],invalid:[{freq:240,to:150,start:0,dur:.1,type:"square",gain:.05}],select:[{freq:523,start:0,dur:.09,type:"sine",gain:.1},{freq:784,start:.07,dur:.12,type:"sine",gain:.09}],place:[{freq:190,to:120,start:0,dur:.24,type:"sine",gain:.17},{freq:380,start:0,dur:.18,type:"sine",gain:.05}],spell:[{freq:420,to:1180,start:0,dur:.22,type:"triangle",gain:.1}],task:[{freq:659,start:0,dur:.1,type:"sine",gain:.1},{freq:880,start:.07,dur:.1,type:"sine",gain:.1},{freq:1318,start:.14,dur:.12,type:"sine",gain:.09}],win:[{freq:523,start:0,dur:.11,type:"triangle",gain:.1},{freq:659,start:.06,dur:.11,type:"triangle",gain:.1},{freq:784,start:.12,dur:.11,type:"triangle",gain:.1},{freq:1047,start:.18,dur:.12,type:"triangle",gain:.1}],lose:[{freq:392,start:0,dur:.13,type:"sine",gain:.11},{freq:330,start:.08,dur:.13,type:"sine",gain:.1},{freq:262,start:.16,dur:.13,type:"sine",gain:.1}]};function Er(n){const e=$v();e===null||Vs===null||Yv(e,Vs,Kv[n])}const Rp=""+new URL("menu-nebula.png",import.meta.url).href,jv=""+new URL("menu-relic.png",import.meta.url).href,Zv={class:"menu"},Jv={class:"topbar"},Qv={class:"topbar-right"},e0={class:"save-status"},t0={class:"middle"},n0={class:"hero"},i0={class:"relic-wrap","aria-hidden":"true"},r0={key:0,class:"relic-img",src:jv,alt:""},s0={class:"relic-rings",viewBox:"0 0 460 460"},o0={class:"rings-rot"},a0=["transform"],l0={class:"button-group","aria-label":"主菜单"},c0=["onClick","onFocus"],u0=wt({__name:"MainMenuView",setup(n){const e=Nt();let t=!1;const i=Ne(()=>{if(!e.canContinue)return"无存档";const T=yu();if(T===null)return"无存档";const I=Bi.findIndex(G=>G.id===T.levelId);return`存档 · 关卡 ${I>=0?I+1:T.levelId.replace(/\D/g,"")||"?"}`}),r=Ne(()=>{const T=[];return e.canContinue&&T.push({key:"continue",label:"继续游戏",primary:!1,modal:null}),T.push({key:"start",label:"开始游戏",primary:!0,modal:null},{key:"howto",label:"玩法说明",primary:!1,modal:"howto"},{key:"settings",label:"设置",primary:!1,modal:null},{key:"about",label:"关于",primary:!1,modal:"about"}),T}),s=Oe(-1),o=Oe(null),a=Oe(null);let l=0;function c(T){T.key==="continue"?e.continueGame():T.key==="start"?e.setRoute("levels"):T.key==="settings"?e.setRoute("settings"):T.key==="score"?e.setRoute("score"):T.modal!==null&&u(T.modal)}function u(T){o.value=T,Mr(()=>{var I,O;(O=(I=a.value)==null?void 0:I.querySelector(".modal-close"))==null||O.focus()})}function f(){const T=a.value;return T===null?[]:Array.from(T.querySelectorAll('button, a[href], [tabindex]:not([tabindex="-1"])')).filter(I=>!I.hasAttribute("disabled"))}function d(){const T=document.activeElement instanceof HTMLElement?document.activeElement:null;o.value=null,Mr(()=>{const I=T!==null&&T.isConnected?T:document.querySelector(".nav-item");I==null||I.focus()})}function m(T,I){const O=r.value[T];if(O===void 0)return;const G=I!==void 0;Er("click"),G&&R(I.clientX,I.clientY),window.clearTimeout(l),G&&!t?l=window.setTimeout(()=>c(O),260):c(O)}function g(T){var O;if(o.value!==null){if(T.key==="Escape")T.preventDefault(),d();else if(T.key==="Tab"){const G=f();if(G.length===0)return;const k=G[0],K=G[G.length-1],H=document.activeElement;T.shiftKey&&H===k?(T.preventDefault(),K.focus()):!T.shiftKey&&H===K&&(T.preventDefault(),k.focus())}return}const I=r.value;if(I.length!==0)if(T.key==="ArrowDown"||T.key==="ArrowUp"){T.preventDefault();const G=s.value,k=T.key==="ArrowDown"?(G+1)%I.length:(G-1+I.length)%I.length;s.value=k,(O=document.querySelectorAll(".nav-item")[k])==null||O.focus()}else T.key==="Enter"&&s.value>=0&&(T.preventDefault(),m(s.value))}const _=Oe(null),p=Oe(null);let h=0,S=[],y=[],M=0,D=0;function L(T){const I=T.getBoundingClientRect(),O=Math.min(window.devicePixelRatio||1,2);M=I.width,D=I.height,T.width=Math.floor(M*O),T.height=Math.floor(D*O);const G=T.getContext("2d");G!==null&&G.setTransform(O,0,0,O,0,0);const k=Math.round(M*D/9e3),K=Math.min(Math.max(k,120),240);S=Array.from({length:K},()=>({x:Math.random()*M,y:Math.random()*D,r:Math.random()*1.4+.3,base:Math.random()*.45+.2,phase:Math.random()*Math.PI*2,speed:Math.random()*.001+3e-4,drift:Math.random()*.012+.003}))}function R(T,I){if(t)return;const O=_.value;if(O===null)return;const G=O.getBoundingClientRect(),k=T-G.left,K=I-G.top;for(let H=0;H<26;H+=1){const me=Math.PI*2*H/26+Math.random()*.3,ve=Math.random()*1.6+.6,Se=Math.floor(Math.random()*24+30);y.push({x:k,y:K,vx:Math.cos(me)*ve,vy:Math.sin(me)*ve,life:Se,maxLife:Se,r:Math.random()*1.6+.6})}}function P(T){const I=_.value;if(I===null)return;const O=I.getContext("2d");if(O!==null){O.clearRect(0,0,M,D);for(const G of S){t||(G.y-=G.drift,G.y<-2&&(G.y=D+2,G.x=Math.random()*M));const k=t?G.base:G.base+Math.sin(T*G.speed+G.phase)*.26;O.beginPath(),O.arc(G.x,G.y,G.r,0,Math.PI*2),O.fillStyle=`rgba(214, 228, 255, ${Math.max(k,.04).toFixed(3)})`,O.fill()}if(y.length>0){const G=[];for(const k of y){if(k.x+=k.vx,k.y+=k.vy,k.vx*=.97,k.vy*=.97,k.life-=1,k.life<=0)continue;const K=k.life/k.maxLife;O.beginPath(),O.arc(k.x,k.y,k.r,0,Math.PI*2),O.fillStyle=`rgba(190, 170, 255, ${(K*.85).toFixed(3)})`,O.fill(),G.push(k)}y=G}}}function E(T){P(T),h=window.requestAnimationFrame(E)}function v(T){const I=p.value;if(I===null||t)return;const O=(T.clientX/window.innerWidth-.5)*14,G=(T.clientY/window.innerHeight-.5)*10;I.style.transform=`translate3d(${(-O).toFixed(2)}px, ${(-G).toFixed(2)}px, 0)`}function U(){const T=_.value;T!==null&&(L(T),t&&P(0))}return sn(()=>{t=window.matchMedia("(prefers-reduced-motion: reduce)").matches;{const T=_.value;T!==null&&(L(T),t?P(0):h=window.requestAnimationFrame(E))}window.addEventListener("pointermove",v),window.addEventListener("resize",U),window.addEventListener("keydown",g)}),on(()=>{window.cancelAnimationFrame(h),window.clearTimeout(l),window.removeEventListener("pointermove",v),window.removeEventListener("resize",U),window.removeEventListener("keydown",g)}),(T,I)=>(ye(),Ce("div",Zv,[I[9]||(I[9]=Kr('<div class="layer-gradient" aria-hidden="true" data-v-39532fa5></div><img class="layer-nebula" src="'+Rp+'" alt="" aria-hidden="true" data-v-39532fa5><div class="layer-bokeh" aria-hidden="true" data-v-39532fa5><span class="bokeh bokeh-a" data-v-39532fa5></span><span class="bokeh bokeh-b" data-v-39532fa5></span><span class="bokeh bokeh-c" data-v-39532fa5></span></div>',3)),(ye(),Ce("div",{key:0,ref_key:"starLayer",ref:p,class:"layer-stars"},[N("canvas",{ref_key:"canvasRef",ref:_,class:"stars-canvas"},null,512)],512)),I[10]||(I[10]=N("div",{class:"layer-vignette","aria-hidden":"true"},null,-1)),I[11]||(I[11]=N("div",{class:"layer-noise","aria-hidden":"true"},null,-1)),N("header",Jv,[I[3]||(I[3]=N("div",{class:"topbar-left"},null,-1)),N("div",Qv,[N("span",e0,Pe(i.value),1),N("button",{class:"gear-btn",type:"button","aria-label":"设置",onClick:I[0]||(I[0]=O=>xt(e).setRoute("settings"))},[...I[2]||(I[2]=[N("svg",{viewBox:"0 0 16 16","aria-hidden":"true"},[N("path",{d:"M8 5.1 A2.9 2.9 0 1 0 8 10.9 A2.9 2.9 0 1 0 8 5.1 M8 1.4 V3 M8 13 V14.6 M1.4 8 H3 M13 8 H14.6 M3.3 3.3 L4.4 4.4 M11.6 11.6 L12.7 12.7 M12.7 3.3 L11.6 4.4 M4.4 11.6 L3.3 12.7",fill:"none",stroke:"currentColor","stroke-width":"1.2","stroke-linecap":"round","stroke-linejoin":"round"})],-1)])])])]),N("main",t0,[N("div",n0,[N("div",i0,[(ye(),Ce("img",r0)),(ye(),Ce("svg",s0,[N("g",o0,[I[4]||(I[4]=N("circle",{cx:"230",cy:"230",r:"192",fill:"none",stroke:"rgba(183,156,255,0.22)","stroke-width":"1"},null,-1)),I[5]||(I[5]=N("circle",{cx:"230",cy:"230",r:"212",fill:"none",stroke:"rgba(127,232,224,0.14)","stroke-width":"1"},null,-1)),(ye(),Ce(dt,null,dn(12,O=>N("line",{key:O,x1:"230",y1:"26",x2:"230",y2:"14",stroke:"rgba(183,156,255,0.3)","stroke-width":"1",transform:`rotate(${O*30} 230 230)`},null,8,a0)),64))])]))]),I[6]||(I[6]=Kr('<div class="title-block" data-v-39532fa5><p class="eyebrow" data-v-39532fa5>STAR PACT</p><h1 class="title" data-v-39532fa5>星轨契约</h1><svg class="title-orbit" viewBox="0 0 420 110" aria-hidden="true" data-v-39532fa5><ellipse cx="210" cy="55" rx="198" ry="30" fill="none" stroke="rgba(183,156,255,0.2)" stroke-width="1" data-v-39532fa5></ellipse><circle r="2.6" fill="rgba(200,220,255,0.85)" data-v-39532fa5><animateMotion dur="16s" repeatCount="indefinite" path="M 12,55 A 198,30 0 1,1 408,55 A 198,30 0 1,1 12,55" data-v-39532fa5></animateMotion></circle></svg><p class="subtitle" data-v-39532fa5>在夜空中连线，而非互相伤害</p></div>',1))])]),N("nav",l0,[(ye(!0),Ce(dt,null,dn(r.value,(O,G)=>(ye(),Ce("button",{key:O.key,class:Ze(["nav-item glass-btn",{primary:O.primary,selected:s.value===G}]),type:"button",onClick:k=>m(G,k),onFocus:k=>s.value=G},Pe(O.label),43,c0))),128))]),I[12]||(I[12]=N("footer",{class:"bottom"},[N("p",{class:"version"},"v2.0 · 键盘 ↑↓ 选择 / Enter 确认")],-1)),o.value!==null?(ye(),Ce("div",{key:1,class:"modal-mask",onClick:J_(d,["self"])},[N("section",{ref_key:"modalPanel",ref:a,class:"modal-panel glass-btn",role:"dialog","aria-modal":"true","aria-labelledby":"modal-title"},[o.value==="howto"?(ye(),Ce(dt,{key:0},[I[7]||(I[7]=Kr('<h2 id="modal-title" class="modal-title" data-v-39532fa5>玩法说明</h2><div class="rules" data-v-39532fa5><section class="rule-sec" data-v-39532fa5><h3 data-v-39532fa5>回合与行动</h3><p data-v-39532fa5>每回合可执行 1 次主行动（放置一枚星卡）+ 1 次可选星术行动，另有 1 次免费的弃牌重抽。完成后结束回合，双方轮流观星。</p></section><section class="rule-sec" data-v-39532fa5><h3 data-v-39532fa5>星尘经济</h3><p data-v-39532fa5>星尘是唯一资源：开局 3，每回合 +2，上限 8，可跨回合累积。星卡费用等于光度（1~3），星术各有费用；无生命值、不互相攻击。</p></section><section class="rule-sec" data-v-39532fa5><h3 data-v-39532fa5>接口连通</h3><p data-v-39532fa5>每张星卡有上下左右四个接口。只有相邻两枚星卡朝向彼此的接口都开启时才连通，同色或异色都可相连，形成连通块。</p></section><section class="rule-sec" data-v-39532fa5><h3 data-v-39532fa5>共鸣计分</h3><p data-v-39532fa5>连通块得分 = 光度总和 ×(1 + 0.5×(星数−1))，全同色再翻倍。本次收益为新块减旧块，累加为共鸣值（最低为 0）。大块、同色、高光度最优。</p></section><section class="rule-sec" data-v-39532fa5><h3 data-v-39532fa5>星术五类</h3><p data-v-39532fa5>折射改色相、牵引移位、辉耀提升光度、封锁空格两回合、星桥开启接口。无合法目标时星术不可打出，也不消耗行动。</p></section><section class="rule-sec" data-v-39532fa5><h3 data-v-39532fa5>胜负条件</h3><p data-v-39532fa5>率先完成本关规定的全部星契任务即获胜；回合耗尽则比共鸣值，同分比任务数，仍相同为平局。达成目标解锁下一关。</p></section></div>',2))],64)):(ye(),Ce(dt,{key:1},[I[8]||(I[8]=Kr('<h2 id="modal-title" class="modal-title" data-v-39532fa5>关于</h2><p class="about-line about-brand" data-v-39532fa5>星轨契约 · Star Pact</p><p class="about-line" data-v-39532fa5>版本：v2.0</p><p class="about-line" data-v-39532fa5>技术栈：Vue 3 + TypeScript + Vite + Three.js（WebGL / GLSL）</p><p class="about-line" data-v-39532fa5>源码：gitee.com/zp2006/star_pact</p><p class="about-line about-note" data-v-39532fa5>原创策略卡牌课程作业。以连线成座、共鸣计分代替传统掉血对战，探索「合作式竞逐」的星空美学。</p>',6)),N("button",{class:"about-link",type:"button",onClick:I[1]||(I[1]=O=>{d(),xt(e).setRoute("score")})}," 查看评分信息 → ")],64)),N("button",{class:"modal-close",type:"button",onClick:d},"关闭")],512)])):It("",!0)]))}}),Pt=(n,e)=>{const t=n.__vccOpts||n;for(const[i,r]of e)t[i]=r;return t},f0=Pt(u0,[["__scopeId","data-v-39532fa5"]]);function Cr(n){const e=n.getContext("2d");let t=0,i=0,r=[],s=0,o=!1;function a(){const f=n.getBoundingClientRect(),d=Math.min(window.devicePixelRatio||1,2);t=f.width,i=f.height,n.width=Math.floor(t*d),n.height=Math.floor(i*d),e!==null&&e.setTransform(d,0,0,d,0,0)}function l(f,d,m="190, 170, 255",g=26){if(o||e===null)return;const _=window.innerWidth<640?Math.max(6,Math.round(g*.55)):g;for(let p=0;p<_;p+=1){const h=Math.PI*2*p/_+Math.random()*.3,S=Math.random()*1.6+.6,y=Math.floor(Math.random()*24+30);r.push({x:f,y:d,vx:Math.cos(h)*S,vy:Math.sin(h)*S,life:y,maxLife:y,r:Math.random()*1.6+.6,color:m})}}function c(){if(e===null||(e.clearRect(0,0,t,i),r.length===0))return;const f=[];for(const d of r){if(d.x+=d.vx,d.y+=d.vy,d.vx*=.97,d.vy*=.97,d.life-=1,d.life<=0)continue;const m=d.life/d.maxLife;e.beginPath(),e.arc(d.x,d.y,d.r,0,Math.PI*2),e.fillStyle=`rgba(${d.color}, ${(m*.85).toFixed(3)})`,e.fill(),f.push(d)}r=f}function u(){c(),s=window.requestAnimationFrame(u)}return a(),o||(s=window.requestAnimationFrame(u)),{burst:l,resize:a,setReduceMotion(f){o=f,o?(window.cancelAnimationFrame(s),s=0,r=[],e!==null&&e.clearRect(0,0,t,i)):s===0&&(s=window.requestAnimationFrame(u))},destroy(){window.cancelAnimationFrame(s),r=[]}}}const d0={class:"level-select"},h0={class:"topbar"},p0={class:"map-stage"},m0={class:"star-track",viewBox:"0 0 100 100",preserveAspectRatio:"none","aria-hidden":"true"},g0={class:"track-desktop"},_0=["x1","y1","x2","y2"],v0={class:"track-mobile"},x0=["x1","y1","x2","y2"],y0={class:"cards"},M0=["disabled","aria-pressed","onClick"],S0={class:"card-head"},E0={class:"title-wrap"},b0={class:"name"},T0={key:0,class:"best-badge"},w0={key:1,class:"lock-badge","aria-label":"未解锁"},A0={class:"desc"},C0={key:0,class:"enter-hint","aria-hidden":"true"},R0={class:"card-foot"},P0={class:"params"},L0={class:"param"},D0={class:"param"},U0={class:"param"},I0={key:0,class:"best-foot"},N0=wt({__name:"LevelSelectView",setup(n){const e=Nt(),t=Oe(null),i=Oe(null);let r=null,s=null;function o(g){return e.progress.unlocked.includes(g)}const a=["教学","标准","挑战"],l=["teach","standard","challenge"],c=Ne(()=>Bi.map((g,_)=>{var p,h,S;return{level:g,index:_,open:o(g.id),best:(p=e.progress.best[g.id])!=null?p:0,difficulty:(h=a[_])!=null?h:"标准",difficultyClass:(S=l[_])!=null?S:"standard"}})),u=Ne(()=>c.value.slice(1).map((g,_)=>{var p;return{id:_,lit:g.open&&((p=c.value[_])==null?void 0:p.open)===!0}})),f=Ne(()=>{var g,_,p,h;return[{id:0,lit:(_=(g=u.value[0])==null?void 0:g.lit)!=null?_:!1,dx1:37.5,dy1:16.7,dx2:62.5,dy2:50,mx1:50,my1:16.7,mx2:50,my2:50},{id:1,lit:(h=(p=u.value[1])==null?void 0:p.lit)!=null?h:!1,dx1:62.5,dy1:50,dx2:37.5,dy2:83.3,mx1:50,my1:50,mx2:50,my2:83.3}]});function d(g,_){if(o(g)){if(_.detail>0&&i.value!==null&&r!==null){const p=i.value.getBoundingClientRect();r.burst(_.clientX-p.left,_.clientY-p.top,"255, 217, 138",20)}if(t.value!==g){t.value=g;return}e.startLevel(g)}}function m(g){r==null||r.setReduceMotion(g.matches)}return sn(()=>{s=window.matchMedia("(prefers-reduced-motion: reduce)"),i.value!==null&&(r=Cr(i.value),r.setReduceMotion(s.matches)),s.addEventListener("change",m)}),on(()=>{r==null||r.destroy(),r=null,s==null||s.removeEventListener("change",m),s=null}),(g,_)=>(ye(),Ce("div",d0,[_[11]||(_[11]=N("div",{class:"layer-gradient","aria-hidden":"true"},null,-1)),_[12]||(_[12]=N("img",{class:"layer-nebula",src:Rp,alt:"","aria-hidden":"true"},null,-1)),_[13]||(_[13]=N("div",{class:"layer-stars","aria-hidden":"true"},null,-1)),N("canvas",{ref_key:"canvasRef",ref:i,class:"layer-dust","aria-hidden":"true"},null,512),_[14]||(_[14]=N("div",{class:"layer-vignette","aria-hidden":"true"},null,-1)),N("header",h0,[N("button",{class:"back-top",type:"button",onClick:_[0]||(_[0]=p=>xt(e).setRoute("menu"))},[..._[1]||(_[1]=[N("svg",{viewBox:"0 0 16 16","aria-hidden":"true"},[N("path",{d:"M10 3 L5 8 L10 13",fill:"none",stroke:"currentColor","stroke-width":"1.4","stroke-linecap":"round","stroke-linejoin":"round"})],-1),Wn(" 返回主菜单 ",-1)])]),_[2]||(_[2]=N("div",{class:"heading"},[N("span",{class:"eyebrow"},"SECTOR CHART · 星域图"),N("h1",null,"选择星域"),N("p",null,"沿星轨前行，逐一点亮夜空")],-1)),_[3]||(_[3]=N("span",{class:"topbar-spacer","aria-hidden":"true"},null,-1))]),N("main",p0,[(ye(),Ce("svg",m0,[N("g",g0,[(ye(!0),Ce(dt,null,dn(f.value,p=>(ye(),Ce("line",{key:`d-${p.id}`,class:Ze(["track-seg",p.lit?"lit":"dark"]),x1:p.dx1,y1:p.dy1,x2:p.dx2,y2:p.dy2,"vector-effect":"non-scaling-stroke"},null,10,_0))),128))]),N("g",v0,[(ye(!0),Ce(dt,null,dn(f.value,p=>(ye(),Ce("line",{key:`m-${p.id}`,class:Ze(["track-seg",p.lit?"lit":"dark"]),x1:p.mx1,y1:p.my1,x2:p.mx2,y2:p.my2,"vector-effect":"non-scaling-stroke"},null,10,x0))),128))])])),N("div",y0,[(ye(!0),Ce(dt,null,dn(c.value,p=>(ye(),Ce("button",{key:p.level.id,type:"button",class:Ze(["level-card",{locked:!p.open,selected:t.value===p.level.id&&p.open}]),disabled:!p.open,"aria-pressed":t.value===p.level.id&&p.open,style:In({"--i":String(p.index)}),onClick:h=>d(p.level.id,h)},[_[10]||(_[10]=N("span",{class:"node-ring","aria-hidden":"true"},null,-1)),N("span",S0,[N("span",E0,[N("span",b0,Pe(p.level.name),1),N("span",{class:Ze(["difficulty",p.difficultyClass])},Pe(p.difficulty),3)]),p.open?(ye(),Ce("span",T0,[_[4]||(_[4]=Wn(" 最佳 ",-1)),N("strong",null,Pe(p.best),1)])):(ye(),Ce("span",w0,[..._[5]||(_[5]=[N("svg",{viewBox:"0 0 16 16","aria-hidden":"true"},[N("rect",{x:"3.5",y:"7",width:"9",height:"7",rx:"1.6",fill:"none",stroke:"currentColor","stroke-width":"1.2"}),N("path",{d:"M5.5 7 V5 A2.5 2.5 0 0 1 10.5 5 V7",fill:"none",stroke:"currentColor","stroke-width":"1.2","stroke-linecap":"round"})],-1),Wn(" 未解锁 ",-1)])]))]),N("span",A0,Pe(p.level.desc),1),p.open?(ye(),Ce("span",C0,"进入星域 →")):It("",!0),N("span",R0,[N("span",P0,[N("span",L0,[_[6]||(_[6]=N("svg",{viewBox:"0 0 16 16","aria-hidden":"true"},[N("rect",{x:"2.5",y:"2.5",width:"11",height:"11",rx:"1.2",fill:"none",stroke:"currentColor","stroke-width":"1.1"}),N("path",{d:"M6.2 2.5 V13.5 M9.8 2.5 V13.5 M2.5 6.2 H13.5 M2.5 9.8 H13.5",fill:"none",stroke:"currentColor","stroke-width":"0.8"})],-1)),Wn(" "+Pe(p.level.size)+"×"+Pe(p.level.size)+" 棋盘 ",1)]),N("span",D0,[_[7]||(_[7]=N("svg",{viewBox:"0 0 16 16","aria-hidden":"true"},[N("circle",{cx:"8",cy:"8",r:"5.6",fill:"none",stroke:"currentColor","stroke-width":"1.1"}),N("path",{d:"M8 4.6 V8 L10.4 9.6",fill:"none",stroke:"currentColor","stroke-width":"1.1","stroke-linecap":"round"})],-1)),Wn(" "+Pe(p.level.turnLimit)+" 回合 ",1)]),N("span",U0,[_[8]||(_[8]=N("svg",{viewBox:"0 0 16 16","aria-hidden":"true"},[N("path",{d:"M8 2 L9.5 6.3 L14 8 L9.5 9.7 L8 14 L6.5 9.7 L2 8 L6.5 6.3 Z",fill:"none",stroke:"currentColor","stroke-width":"1.1","stroke-linejoin":"round"})],-1)),Wn(" "+Pe(p.level.taskCount)+" 星契 ",1)])]),p.open?(ye(),Ce("span",I0,[_[9]||(_[9]=Wn("最佳 ",-1)),N("strong",null,Pe(p.best),1)])):It("",!0)])],14,M0))),128))])])]))}}),F0=Pt(N0,[["__scopeId","data-v-e7bbb9f1"]]);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Mu="173",O0=0,Of=1,B0=2,Pp=1,k0=2,di=3,Xi=0,hn=1,cn=2,Hi=0,Jr=1,Sa=2,Bf=3,kf=4,z0=5,fr=100,H0=101,V0=102,G0=103,W0=104,$0=200,X0=201,q0=202,Y0=203,lc=204,cc=205,K0=206,j0=207,Z0=208,J0=209,Q0=210,ex=211,tx=212,nx=213,ix=214,uc=0,fc=1,dc=2,is=3,hc=4,pc=5,mc=6,gc=7,Lp=0,rx=1,sx=2,Vi=0,ox=1,ax=2,lx=3,cx=4,ux=5,fx=6,dx=7,Dp=300,rs=301,ss=302,_c=303,vc=304,Ka=306,to=1e3,mr=1001,xc=1002,yn=1003,hx=1004,bo=1005,Ln=1006,pl=1007,gr=1008,Si=1009,Up=1010,Ip=1011,no=1012,Su=1013,br=1014,vi=1015,uo=1016,Eu=1017,bu=1018,os=1020,Np=35902,Fp=1021,Op=1022,Dn=1023,Bp=1024,kp=1025,Qr=1026,as=1027,zp=1028,Tu=1029,Hp=1030,wu=1031,Au=1033,ea=33776,ta=33777,na=33778,ia=33779,yc=35840,Mc=35841,Sc=35842,Ec=35843,bc=36196,Tc=37492,wc=37496,Ac=37808,Cc=37809,Rc=37810,Pc=37811,Lc=37812,Dc=37813,Uc=37814,Ic=37815,Nc=37816,Fc=37817,Oc=37818,Bc=37819,kc=37820,zc=37821,ra=36492,Hc=36494,Vc=36495,Vp=36283,Gc=36284,Wc=36285,$c=36286,px=3200,mx=3201,gx=0,_x=1,Oi="",vn="srgb",ls="srgb-linear",Ea="linear",ht="srgb",Ur=7680,zf=519,vx=512,xx=513,yx=514,Gp=515,Mx=516,Sx=517,Ex=518,bx=519,Hf=35044,Vf="300 es",xi=2e3,ba=2001;class hs{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}}const Xt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],sa=Math.PI/180,Xc=180/Math.PI;function fo(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Xt[n&255]+Xt[n>>8&255]+Xt[n>>16&255]+Xt[n>>24&255]+"-"+Xt[e&255]+Xt[e>>8&255]+"-"+Xt[e>>16&15|64]+Xt[e>>24&255]+"-"+Xt[t&63|128]+Xt[t>>8&255]+"-"+Xt[t>>16&255]+Xt[t>>24&255]+Xt[i&255]+Xt[i>>8&255]+Xt[i>>16&255]+Xt[i>>24&255]).toLowerCase()}function tt(n,e,t){return Math.max(e,Math.min(t,n))}function Tx(n,e){return(n%e+e)%e}function ml(n,e,t){return(1-t)*n+t*e}function Ss(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function ln(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}class pt{constructor(e=0,t=0){pt.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(tt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(tt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ke{constructor(e,t,i,r,s,o,a,l,c){Ke.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,c)}set(e,t,i,r,s,o,a,l,c){const u=this.elements;return u[0]=e,u[1]=r,u[2]=a,u[3]=t,u[4]=s,u[5]=l,u[6]=i,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],u=i[4],f=i[7],d=i[2],m=i[5],g=i[8],_=r[0],p=r[3],h=r[6],S=r[1],y=r[4],M=r[7],D=r[2],L=r[5],R=r[8];return s[0]=o*_+a*S+l*D,s[3]=o*p+a*y+l*L,s[6]=o*h+a*M+l*R,s[1]=c*_+u*S+f*D,s[4]=c*p+u*y+f*L,s[7]=c*h+u*M+f*R,s[2]=d*_+m*S+g*D,s[5]=d*p+m*y+g*L,s[8]=d*h+m*M+g*R,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-i*s*u+i*a*l+r*s*c-r*o*l}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],f=u*o-a*c,d=a*l-u*s,m=c*s-o*l,g=t*f+i*d+r*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return e[0]=f*_,e[1]=(r*c-u*i)*_,e[2]=(a*i-r*o)*_,e[3]=d*_,e[4]=(u*t-r*l)*_,e[5]=(r*s-a*t)*_,e[6]=m*_,e[7]=(i*l-c*t)*_,e[8]=(o*t-i*s)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,o,a){const l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(gl.makeScale(e,t)),this}rotate(e){return this.premultiply(gl.makeRotation(-e)),this}translate(e,t){return this.premultiply(gl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const gl=new Ke;function Wp(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function io(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function wx(){const n=io("canvas");return n.style.display="block",n}const Gf={};function Yr(n){n in Gf||(Gf[n]=!0,console.warn(n))}function Ax(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}function Cx(n){const e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Rx(n){const e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const Wf=new Ke().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),$f=new Ke().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Px(){const n={enabled:!0,workingColorSpace:ls,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===ht&&(r.r=Mi(r.r),r.g=Mi(r.g),r.b=Mi(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ht&&(r.r=es(r.r),r.g=es(r.g),r.b=es(r.b))),r},fromWorkingColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},toWorkingColorSpace:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Oi?Ea:this.spaces[r].transfer},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[ls]:{primaries:e,whitePoint:i,transfer:Ea,toXYZ:Wf,fromXYZ:$f,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:vn},outputColorSpaceConfig:{drawingBufferColorSpace:vn}},[vn]:{primaries:e,whitePoint:i,transfer:ht,toXYZ:Wf,fromXYZ:$f,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:vn}}}),n}const ot=Px();function Mi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function es(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Ir;class Lx{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement=="undefined")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Ir===void 0&&(Ir=io("canvas")),Ir.width=e.width,Ir.height=e.height;const i=Ir.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=Ir}return t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement!="undefined"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&e instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&e instanceof ImageBitmap){const t=io("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Mi(s[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Mi(t[i]/255)*255):t[i]=Mi(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Dx=0;class $p{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Dx++}),this.uuid=fo(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(_l(r[o].image)):s.push(_l(r[o]))}else s=_l(r);i.url=s}return t||(e.images[this.uuid]=i),i}}function _l(n){return typeof HTMLImageElement!="undefined"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&n instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&n instanceof ImageBitmap?Lx.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Ux=0;class jt extends hs{constructor(e=jt.DEFAULT_IMAGE,t=jt.DEFAULT_MAPPING,i=mr,r=mr,s=Ln,o=gr,a=Dn,l=Si,c=jt.DEFAULT_ANISOTROPY,u=Oi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ux++}),this.uuid=fo(),this.name="",this.source=new $p(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new pt(0,0),this.repeat=new pt(1,1),this.center=new pt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ke,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Dp)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case to:e.x=e.x-Math.floor(e.x);break;case mr:e.x=e.x<0?0:1;break;case xc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case to:e.y=e.y-Math.floor(e.y);break;case mr:e.y=e.y<0?0:1;break;case xc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}jt.DEFAULT_IMAGE=null;jt.DEFAULT_MAPPING=Dp;jt.DEFAULT_ANISOTROPY=1;class At{constructor(e=0,t=0,i=0,r=1){At.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s;const l=e.elements,c=l[0],u=l[4],f=l[8],d=l[1],m=l[5],g=l[9],_=l[2],p=l[6],h=l[10];if(Math.abs(u-d)<.01&&Math.abs(f-_)<.01&&Math.abs(g-p)<.01){if(Math.abs(u+d)<.1&&Math.abs(f+_)<.1&&Math.abs(g+p)<.1&&Math.abs(c+m+h-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const y=(c+1)/2,M=(m+1)/2,D=(h+1)/2,L=(u+d)/4,R=(f+_)/4,P=(g+p)/4;return y>M&&y>D?y<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(y),r=L/i,s=R/i):M>D?M<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(M),i=L/r,s=P/r):D<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(D),i=R/s,r=P/s),this.set(i,r,s,t),this}let S=Math.sqrt((p-g)*(p-g)+(f-_)*(f-_)+(d-u)*(d-u));return Math.abs(S)<.001&&(S=1),this.x=(p-g)/S,this.y=(f-_)/S,this.z=(d-u)/S,this.w=Math.acos((c+m+h-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this.z=tt(this.z,e.z,t.z),this.w=tt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this.z=tt(this.z,e,t),this.w=tt(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(tt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Ix extends hs{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new At(0,0,e,t),this.scissorTest=!1,this.viewport=new At(0,0,e,t);const r={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ln,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const s=new jt(r,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);s.flipY=!1,s.generateMipmaps=i.generateMipmaps,s.internalFormat=i.internalFormat,this.textures=[];const o=i.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,r=e.textures.length;i<r;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;const t=Object.assign({},e.texture.image);return this.texture.source=new $p(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Tr extends Ix{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class Xp extends jt{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=yn,this.minFilter=yn,this.wrapR=mr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Nx extends jt{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=yn,this.minFilter=yn,this.wrapR=mr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ho{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,o,a){let l=i[r+0],c=i[r+1],u=i[r+2],f=i[r+3];const d=s[o+0],m=s[o+1],g=s[o+2],_=s[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=f;return}if(a===1){e[t+0]=d,e[t+1]=m,e[t+2]=g,e[t+3]=_;return}if(f!==_||l!==d||c!==m||u!==g){let p=1-a;const h=l*d+c*m+u*g+f*_,S=h>=0?1:-1,y=1-h*h;if(y>Number.EPSILON){const D=Math.sqrt(y),L=Math.atan2(D,h*S);p=Math.sin(p*L)/D,a=Math.sin(a*L)/D}const M=a*S;if(l=l*p+d*M,c=c*p+m*M,u=u*p+g*M,f=f*p+_*M,p===1-a){const D=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=D,c*=D,u*=D,f*=D}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,i,r,s,o){const a=i[r],l=i[r+1],c=i[r+2],u=i[r+3],f=s[o],d=s[o+1],m=s[o+2],g=s[o+3];return e[t]=a*g+u*f+l*m-c*d,e[t+1]=l*g+u*d+c*f-a*m,e[t+2]=c*g+u*m+a*d-l*f,e[t+3]=u*g-a*f-l*d-c*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),u=a(r/2),f=a(s/2),d=l(i/2),m=l(r/2),g=l(s/2);switch(o){case"XYZ":this._x=d*u*f+c*m*g,this._y=c*m*f-d*u*g,this._z=c*u*g+d*m*f,this._w=c*u*f-d*m*g;break;case"YXZ":this._x=d*u*f+c*m*g,this._y=c*m*f-d*u*g,this._z=c*u*g-d*m*f,this._w=c*u*f+d*m*g;break;case"ZXY":this._x=d*u*f-c*m*g,this._y=c*m*f+d*u*g,this._z=c*u*g+d*m*f,this._w=c*u*f-d*m*g;break;case"ZYX":this._x=d*u*f-c*m*g,this._y=c*m*f+d*u*g,this._z=c*u*g-d*m*f,this._w=c*u*f+d*m*g;break;case"YZX":this._x=d*u*f+c*m*g,this._y=c*m*f+d*u*g,this._z=c*u*g-d*m*f,this._w=c*u*f-d*m*g;break;case"XZY":this._x=d*u*f-c*m*g,this._y=c*m*f-d*u*g,this._z=c*u*g+d*m*f,this._w=c*u*f+d*m*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],f=t[10],d=i+a+f;if(d>0){const m=.5/Math.sqrt(d+1);this._w=.25/m,this._x=(u-l)*m,this._y=(s-c)*m,this._z=(o-r)*m}else if(i>a&&i>f){const m=2*Math.sqrt(1+i-a-f);this._w=(u-l)/m,this._x=.25*m,this._y=(r+o)/m,this._z=(s+c)/m}else if(a>f){const m=2*Math.sqrt(1+a-i-f);this._w=(s-c)/m,this._x=(r+o)/m,this._y=.25*m,this._z=(l+u)/m}else{const m=2*Math.sqrt(1+f-i-a);this._w=(o-r)/m,this._x=(s+c)/m,this._y=(l+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(tt(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+o*a+r*c-s*l,this._y=r*u+o*l+s*a-i*c,this._z=s*u+o*c+i*l-r*a,this._w=o*u-i*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const i=this._x,r=this._y,s=this._z,o=this._w;let a=o*e._w+i*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=r,this._z=s,this;const l=1-a*a;if(l<=Number.EPSILON){const m=1-t;return this._w=m*o+t*this._w,this._x=m*i+t*this._x,this._y=m*r+t*this._y,this._z=m*s+t*this._z,this.normalize(),this}const c=Math.sqrt(l),u=Math.atan2(c,a),f=Math.sin((1-t)*u)/c,d=Math.sin(t*u)/c;return this._w=o*f+this._w*d,this._x=i*f+this._x*d,this._y=r*f+this._y*d,this._z=s*f+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class Z{constructor(e=0,t=0,i=0){Z.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Xf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Xf.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){const t=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*r-a*i),u=2*(a*t-s*r),f=2*(s*i-o*t);return this.x=t+l*c+o*f-a*u,this.y=i+l*u+a*c-s*f,this.z=r+l*f+s*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this.z=tt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this.z=tt(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(tt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return vl.copy(this).projectOnVector(e),this.sub(vl)}reflect(e){return this.sub(vl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(tt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const vl=new Z,Xf=new ho;class po{constructor(e=new Z(1/0,1/0,1/0),t=new Z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(zn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(zn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=zn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,zn):zn.fromBufferAttribute(s,o),zn.applyMatrix4(e.matrixWorld),this.expandByPoint(zn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),To.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),To.copy(i.boundingBox)),To.applyMatrix4(e.matrixWorld),this.union(To)}const r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,zn),zn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Es),wo.subVectors(this.max,Es),Nr.subVectors(e.a,Es),Fr.subVectors(e.b,Es),Or.subVectors(e.c,Es),Ai.subVectors(Fr,Nr),Ci.subVectors(Or,Fr),Qi.subVectors(Nr,Or);let t=[0,-Ai.z,Ai.y,0,-Ci.z,Ci.y,0,-Qi.z,Qi.y,Ai.z,0,-Ai.x,Ci.z,0,-Ci.x,Qi.z,0,-Qi.x,-Ai.y,Ai.x,0,-Ci.y,Ci.x,0,-Qi.y,Qi.x,0];return!xl(t,Nr,Fr,Or,wo)||(t=[1,0,0,0,1,0,0,0,1],!xl(t,Nr,Fr,Or,wo))?!1:(Ao.crossVectors(Ai,Ci),t=[Ao.x,Ao.y,Ao.z],xl(t,Nr,Fr,Or,wo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,zn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(zn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ai[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ai[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ai[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ai[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ai[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ai[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ai[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ai[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ai),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const ai=[new Z,new Z,new Z,new Z,new Z,new Z,new Z,new Z],zn=new Z,To=new po,Nr=new Z,Fr=new Z,Or=new Z,Ai=new Z,Ci=new Z,Qi=new Z,Es=new Z,wo=new Z,Ao=new Z,er=new Z;function xl(n,e,t,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){er.fromArray(n,s);const a=r.x*Math.abs(er.x)+r.y*Math.abs(er.y)+r.z*Math.abs(er.z),l=e.dot(er),c=t.dot(er),u=i.dot(er);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}const Fx=new po,bs=new Z,yl=new Z;class mo{constructor(e=new Z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):Fx.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;bs.subVectors(e,this.center);const t=bs.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(bs,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(yl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(bs.copy(e.center).add(yl)),this.expandByPoint(bs.copy(e.center).sub(yl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const li=new Z,Ml=new Z,Co=new Z,Ri=new Z,Sl=new Z,Ro=new Z,El=new Z;class ja{constructor(e=new Z,t=new Z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,li)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=li.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(li.copy(this.origin).addScaledVector(this.direction,t),li.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){Ml.copy(e).add(t).multiplyScalar(.5),Co.copy(t).sub(e).normalize(),Ri.copy(this.origin).sub(Ml);const s=e.distanceTo(t)*.5,o=-this.direction.dot(Co),a=Ri.dot(this.direction),l=-Ri.dot(Co),c=Ri.lengthSq(),u=Math.abs(1-o*o);let f,d,m,g;if(u>0)if(f=o*l-a,d=o*a-l,g=s*u,f>=0)if(d>=-g)if(d<=g){const _=1/u;f*=_,d*=_,m=f*(f+o*d+2*a)+d*(o*f+d+2*l)+c}else d=s,f=Math.max(0,-(o*d+a)),m=-f*f+d*(d+2*l)+c;else d=-s,f=Math.max(0,-(o*d+a)),m=-f*f+d*(d+2*l)+c;else d<=-g?(f=Math.max(0,-(-o*s+a)),d=f>0?-s:Math.min(Math.max(-s,-l),s),m=-f*f+d*(d+2*l)+c):d<=g?(f=0,d=Math.min(Math.max(-s,-l),s),m=d*(d+2*l)+c):(f=Math.max(0,-(o*s+a)),d=f>0?s:Math.min(Math.max(-s,-l),s),m=-f*f+d*(d+2*l)+c);else d=o>0?-s:s,f=Math.max(0,-(o*d+a)),m=-f*f+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy(Ml).addScaledVector(Co,d),m}intersectSphere(e,t){li.subVectors(e.center,this.origin);const i=li.dot(this.direction),r=li.dot(li)-i*i,s=e.radius*e.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,o,a,l;const c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),u>=0?(s=(e.min.y-d.y)*u,o=(e.max.y-d.y)*u):(s=(e.max.y-d.y)*u,o=(e.min.y-d.y)*u),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),f>=0?(a=(e.min.z-d.z)*f,l=(e.max.z-d.z)*f):(a=(e.max.z-d.z)*f,l=(e.min.z-d.z)*f),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,li)!==null}intersectTriangle(e,t,i,r,s){Sl.subVectors(t,e),Ro.subVectors(i,e),El.crossVectors(Sl,Ro);let o=this.direction.dot(El),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ri.subVectors(this.origin,e);const l=a*this.direction.dot(Ro.crossVectors(Ri,Ro));if(l<0)return null;const c=a*this.direction.dot(Sl.cross(Ri));if(c<0||l+c>o)return null;const u=-a*Ri.dot(El);return u<0?null:this.at(u/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Et{constructor(e,t,i,r,s,o,a,l,c,u,f,d,m,g,_,p){Et.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,c,u,f,d,m,g,_,p)}set(e,t,i,r,s,o,a,l,c,u,f,d,m,g,_,p){const h=this.elements;return h[0]=e,h[4]=t,h[8]=i,h[12]=r,h[1]=s,h[5]=o,h[9]=a,h[13]=l,h[2]=c,h[6]=u,h[10]=f,h[14]=d,h[3]=m,h[7]=g,h[11]=_,h[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Et().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,r=1/Br.setFromMatrixColumn(e,0).length(),s=1/Br.setFromMatrixColumn(e,1).length(),o=1/Br.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),f=Math.sin(s);if(e.order==="XYZ"){const d=o*u,m=o*f,g=a*u,_=a*f;t[0]=l*u,t[4]=-l*f,t[8]=c,t[1]=m+g*c,t[5]=d-_*c,t[9]=-a*l,t[2]=_-d*c,t[6]=g+m*c,t[10]=o*l}else if(e.order==="YXZ"){const d=l*u,m=l*f,g=c*u,_=c*f;t[0]=d+_*a,t[4]=g*a-m,t[8]=o*c,t[1]=o*f,t[5]=o*u,t[9]=-a,t[2]=m*a-g,t[6]=_+d*a,t[10]=o*l}else if(e.order==="ZXY"){const d=l*u,m=l*f,g=c*u,_=c*f;t[0]=d-_*a,t[4]=-o*f,t[8]=g+m*a,t[1]=m+g*a,t[5]=o*u,t[9]=_-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){const d=o*u,m=o*f,g=a*u,_=a*f;t[0]=l*u,t[4]=g*c-m,t[8]=d*c+_,t[1]=l*f,t[5]=_*c+d,t[9]=m*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){const d=o*l,m=o*c,g=a*l,_=a*c;t[0]=l*u,t[4]=_-d*f,t[8]=g*f+m,t[1]=f,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=m*f+g,t[10]=d-_*f}else if(e.order==="XZY"){const d=o*l,m=o*c,g=a*l,_=a*c;t[0]=l*u,t[4]=-f,t[8]=c*u,t[1]=d*f+_,t[5]=o*u,t[9]=m*f-g,t[2]=g*f-m,t[6]=a*u,t[10]=_*f+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Ox,e,Bx)}lookAt(e,t,i){const r=this.elements;return mn.subVectors(e,t),mn.lengthSq()===0&&(mn.z=1),mn.normalize(),Pi.crossVectors(i,mn),Pi.lengthSq()===0&&(Math.abs(i.z)===1?mn.x+=1e-4:mn.z+=1e-4,mn.normalize(),Pi.crossVectors(i,mn)),Pi.normalize(),Po.crossVectors(mn,Pi),r[0]=Pi.x,r[4]=Po.x,r[8]=mn.x,r[1]=Pi.y,r[5]=Po.y,r[9]=mn.y,r[2]=Pi.z,r[6]=Po.z,r[10]=mn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],u=i[1],f=i[5],d=i[9],m=i[13],g=i[2],_=i[6],p=i[10],h=i[14],S=i[3],y=i[7],M=i[11],D=i[15],L=r[0],R=r[4],P=r[8],E=r[12],v=r[1],U=r[5],T=r[9],I=r[13],O=r[2],G=r[6],k=r[10],K=r[14],H=r[3],me=r[7],ve=r[11],Se=r[15];return s[0]=o*L+a*v+l*O+c*H,s[4]=o*R+a*U+l*G+c*me,s[8]=o*P+a*T+l*k+c*ve,s[12]=o*E+a*I+l*K+c*Se,s[1]=u*L+f*v+d*O+m*H,s[5]=u*R+f*U+d*G+m*me,s[9]=u*P+f*T+d*k+m*ve,s[13]=u*E+f*I+d*K+m*Se,s[2]=g*L+_*v+p*O+h*H,s[6]=g*R+_*U+p*G+h*me,s[10]=g*P+_*T+p*k+h*ve,s[14]=g*E+_*I+p*K+h*Se,s[3]=S*L+y*v+M*O+D*H,s[7]=S*R+y*U+M*G+D*me,s[11]=S*P+y*T+M*k+D*ve,s[15]=S*E+y*I+M*K+D*Se,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],f=e[6],d=e[10],m=e[14],g=e[3],_=e[7],p=e[11],h=e[15];return g*(+s*l*f-r*c*f-s*a*d+i*c*d+r*a*m-i*l*m)+_*(+t*l*m-t*c*d+s*o*d-r*o*m+r*c*u-s*l*u)+p*(+t*c*f-t*a*m-s*o*f+i*o*m+s*a*u-i*c*u)+h*(-r*a*u-t*l*f+t*a*d+r*o*f-i*o*d+i*l*u)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],f=e[9],d=e[10],m=e[11],g=e[12],_=e[13],p=e[14],h=e[15],S=f*p*c-_*d*c+_*l*m-a*p*m-f*l*h+a*d*h,y=g*d*c-u*p*c-g*l*m+o*p*m+u*l*h-o*d*h,M=u*_*c-g*f*c+g*a*m-o*_*m-u*a*h+o*f*h,D=g*f*l-u*_*l-g*a*d+o*_*d+u*a*p-o*f*p,L=t*S+i*y+r*M+s*D;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const R=1/L;return e[0]=S*R,e[1]=(_*d*s-f*p*s-_*r*m+i*p*m+f*r*h-i*d*h)*R,e[2]=(a*p*s-_*l*s+_*r*c-i*p*c-a*r*h+i*l*h)*R,e[3]=(f*l*s-a*d*s-f*r*c+i*d*c+a*r*m-i*l*m)*R,e[4]=y*R,e[5]=(u*p*s-g*d*s+g*r*m-t*p*m-u*r*h+t*d*h)*R,e[6]=(g*l*s-o*p*s-g*r*c+t*p*c+o*r*h-t*l*h)*R,e[7]=(o*d*s-u*l*s+u*r*c-t*d*c-o*r*m+t*l*m)*R,e[8]=M*R,e[9]=(g*f*s-u*_*s-g*i*m+t*_*m+u*i*h-t*f*h)*R,e[10]=(o*_*s-g*a*s+g*i*c-t*_*c-o*i*h+t*a*h)*R,e[11]=(u*a*s-o*f*s-u*i*c+t*f*c+o*i*m-t*a*m)*R,e[12]=D*R,e[13]=(u*_*r-g*f*r+g*i*d-t*_*d-u*i*p+t*f*p)*R,e[14]=(g*a*r-o*_*r-g*i*l+t*_*l+o*i*p-t*a*p)*R,e[15]=(o*f*r-u*a*r+u*i*l-t*f*l-o*i*d+t*a*d)*R,this}scale(e){const t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),r=Math.sin(t),s=1-i,o=e.x,a=e.y,l=e.z,c=s*o,u=s*a;return this.set(c*o+i,c*a-r*l,c*l+r*a,0,c*a+r*l,u*a+i,u*l-r*o,0,c*l-r*a,u*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){const r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,u=o+o,f=a+a,d=s*c,m=s*u,g=s*f,_=o*u,p=o*f,h=a*f,S=l*c,y=l*u,M=l*f,D=i.x,L=i.y,R=i.z;return r[0]=(1-(_+h))*D,r[1]=(m+M)*D,r[2]=(g-y)*D,r[3]=0,r[4]=(m-M)*L,r[5]=(1-(d+h))*L,r[6]=(p+S)*L,r[7]=0,r[8]=(g+y)*R,r[9]=(p-S)*R,r[10]=(1-(d+_))*R,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){const r=this.elements;let s=Br.set(r[0],r[1],r[2]).length();const o=Br.set(r[4],r[5],r[6]).length(),a=Br.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],Hn.copy(this);const c=1/s,u=1/o,f=1/a;return Hn.elements[0]*=c,Hn.elements[1]*=c,Hn.elements[2]*=c,Hn.elements[4]*=u,Hn.elements[5]*=u,Hn.elements[6]*=u,Hn.elements[8]*=f,Hn.elements[9]*=f,Hn.elements[10]*=f,t.setFromRotationMatrix(Hn),i.x=s,i.y=o,i.z=a,this}makePerspective(e,t,i,r,s,o,a=xi){const l=this.elements,c=2*s/(t-e),u=2*s/(i-r),f=(t+e)/(t-e),d=(i+r)/(i-r);let m,g;if(a===xi)m=-(o+s)/(o-s),g=-2*o*s/(o-s);else if(a===ba)m=-o/(o-s),g=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,r,s,o,a=xi){const l=this.elements,c=1/(t-e),u=1/(i-r),f=1/(o-s),d=(t+e)*c,m=(i+r)*u;let g,_;if(a===xi)g=(o+s)*f,_=-2*f;else if(a===ba)g=s*f,_=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-m,l[2]=0,l[6]=0,l[10]=_,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const Br=new Z,Hn=new Et,Ox=new Z(0,0,0),Bx=new Z(1,1,1),Pi=new Z,Po=new Z,mn=new Z,qf=new Et,Yf=new ho;class Ei{constructor(e=0,t=0,i=0,r=Ei.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],u=r[9],f=r[2],d=r[6],m=r[10];switch(t){case"XYZ":this._y=Math.asin(tt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-tt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(tt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,m),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-tt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,m),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(tt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-tt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return qf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(qf,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Yf.setFromEuler(this),this.setFromQuaternion(Yf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ei.DEFAULT_ORDER="XYZ";class Cu{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let kx=0;const Kf=new Z,kr=new ho,ci=new Et,Lo=new Z,Ts=new Z,zx=new Z,Hx=new ho,jf=new Z(1,0,0),Zf=new Z(0,1,0),Jf=new Z(0,0,1),Qf={type:"added"},Vx={type:"removed"},zr={type:"childadded",child:null},bl={type:"childremoved",child:null};class rn extends hs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:kx++}),this.uuid=fo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=rn.DEFAULT_UP.clone();const e=new Z,t=new Ei,i=new ho,r=new Z(1,1,1);function s(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Et},normalMatrix:{value:new Ke}}),this.matrix=new Et,this.matrixWorld=new Et,this.matrixAutoUpdate=rn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=rn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Cu,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return kr.setFromAxisAngle(e,t),this.quaternion.multiply(kr),this}rotateOnWorldAxis(e,t){return kr.setFromAxisAngle(e,t),this.quaternion.premultiply(kr),this}rotateX(e){return this.rotateOnAxis(jf,e)}rotateY(e){return this.rotateOnAxis(Zf,e)}rotateZ(e){return this.rotateOnAxis(Jf,e)}translateOnAxis(e,t){return Kf.copy(e).applyQuaternion(this.quaternion),this.position.add(Kf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(jf,e)}translateY(e){return this.translateOnAxis(Zf,e)}translateZ(e){return this.translateOnAxis(Jf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ci.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Lo.copy(e):Lo.set(e,t,i);const r=this.parent;this.updateWorldMatrix(!0,!1),Ts.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ci.lookAt(Ts,Lo,this.up):ci.lookAt(Lo,Ts,this.up),this.quaternion.setFromRotationMatrix(ci),r&&(ci.extractRotation(r.matrixWorld),kr.setFromRotationMatrix(ci),this.quaternion.premultiply(kr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Qf),zr.child=e,this.dispatchEvent(zr),zr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Vx),bl.child=e,this.dispatchEvent(bl),bl.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ci.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ci.multiply(e.parent.matrixWorld)),e.applyMatrix4(ci),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Qf),zr.child=e,this.dispatchEvent(zr),zr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){const o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ts,e,zx),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ts,Hx,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const f=l[c];s(e.shapes,f)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];r.animations.push(s(e.animations,l))}}if(t){const a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),f=o(e.shapes),d=o(e.skeletons),m=o(e.animations),g=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),f.length>0&&(i.shapes=f),d.length>0&&(i.skeletons=d),m.length>0&&(i.animations=m),g.length>0&&(i.nodes=g)}return i.object=r,i;function o(a){const l=[];for(const c in a){const u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}}rn.DEFAULT_UP=new Z(0,1,0);rn.DEFAULT_MATRIX_AUTO_UPDATE=!0;rn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Vn=new Z,ui=new Z,Tl=new Z,fi=new Z,Hr=new Z,Vr=new Z,ed=new Z,wl=new Z,Al=new Z,Cl=new Z,Rl=new At,Pl=new At,Ll=new At;class Rn{constructor(e=new Z,t=new Z,i=new Z){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),Vn.subVectors(e,t),r.cross(Vn);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){Vn.subVectors(r,t),ui.subVectors(i,t),Tl.subVectors(e,t);const o=Vn.dot(Vn),a=Vn.dot(ui),l=Vn.dot(Tl),c=ui.dot(ui),u=ui.dot(Tl),f=o*c-a*a;if(f===0)return s.set(0,0,0),null;const d=1/f,m=(c*l-a*u)*d,g=(o*u-a*l)*d;return s.set(1-m-g,g,m)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,fi)===null?!1:fi.x>=0&&fi.y>=0&&fi.x+fi.y<=1}static getInterpolation(e,t,i,r,s,o,a,l){return this.getBarycoord(e,t,i,r,fi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,fi.x),l.addScaledVector(o,fi.y),l.addScaledVector(a,fi.z),l)}static getInterpolatedAttribute(e,t,i,r,s,o){return Rl.setScalar(0),Pl.setScalar(0),Ll.setScalar(0),Rl.fromBufferAttribute(e,t),Pl.fromBufferAttribute(e,i),Ll.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(Rl,s.x),o.addScaledVector(Pl,s.y),o.addScaledVector(Ll,s.z),o}static isFrontFacing(e,t,i,r){return Vn.subVectors(i,t),ui.subVectors(e,t),Vn.cross(ui).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Vn.subVectors(this.c,this.b),ui.subVectors(this.a,this.b),Vn.cross(ui).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Rn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Rn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return Rn.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return Rn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Rn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,r=this.b,s=this.c;let o,a;Hr.subVectors(r,i),Vr.subVectors(s,i),wl.subVectors(e,i);const l=Hr.dot(wl),c=Vr.dot(wl);if(l<=0&&c<=0)return t.copy(i);Al.subVectors(e,r);const u=Hr.dot(Al),f=Vr.dot(Al);if(u>=0&&f<=u)return t.copy(r);const d=l*f-u*c;if(d<=0&&l>=0&&u<=0)return o=l/(l-u),t.copy(i).addScaledVector(Hr,o);Cl.subVectors(e,s);const m=Hr.dot(Cl),g=Vr.dot(Cl);if(g>=0&&m<=g)return t.copy(s);const _=m*c-l*g;if(_<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(i).addScaledVector(Vr,a);const p=u*g-m*f;if(p<=0&&f-u>=0&&m-g>=0)return ed.subVectors(s,r),a=(f-u)/(f-u+(m-g)),t.copy(r).addScaledVector(ed,a);const h=1/(p+_+d);return o=_*h,a=d*h,t.copy(i).addScaledVector(Hr,o).addScaledVector(Vr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const qp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Li={h:0,s:0,l:0},Do={h:0,s:0,l:0};function Dl(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class Qe{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=vn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ot.toWorkingColorSpace(this,t),this}setRGB(e,t,i,r=ot.workingColorSpace){return this.r=e,this.g=t,this.b=i,ot.toWorkingColorSpace(this,r),this}setHSL(e,t,i,r=ot.workingColorSpace){if(e=Tx(e,1),t=tt(t,0,1),i=tt(i,0,1),t===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=Dl(o,s,e+1/3),this.g=Dl(o,s,e),this.b=Dl(o,s,e-1/3)}return ot.toWorkingColorSpace(this,r),this}setStyle(e,t=vn){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=vn){const i=qp[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Mi(e.r),this.g=Mi(e.g),this.b=Mi(e.b),this}copyLinearToSRGB(e){return this.r=es(e.r),this.g=es(e.g),this.b=es(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=vn){return ot.fromWorkingColorSpace(qt.copy(this),e),Math.round(tt(qt.r*255,0,255))*65536+Math.round(tt(qt.g*255,0,255))*256+Math.round(tt(qt.b*255,0,255))}getHexString(e=vn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ot.workingColorSpace){ot.fromWorkingColorSpace(qt.copy(this),t);const i=qt.r,r=qt.g,s=qt.b,o=Math.max(i,r,s),a=Math.min(i,r,s);let l,c;const u=(a+o)/2;if(a===o)l=0,c=0;else{const f=o-a;switch(c=u<=.5?f/(o+a):f/(2-o-a),o){case i:l=(r-s)/f+(r<s?6:0);break;case r:l=(s-i)/f+2;break;case s:l=(i-r)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=ot.workingColorSpace){return ot.fromWorkingColorSpace(qt.copy(this),t),e.r=qt.r,e.g=qt.g,e.b=qt.b,e}getStyle(e=vn){ot.fromWorkingColorSpace(qt.copy(this),e);const t=qt.r,i=qt.g,r=qt.b;return e!==vn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Li),this.setHSL(Li.h+e,Li.s+t,Li.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Li),e.getHSL(Do);const i=ml(Li.h,Do.h,t),r=ml(Li.s,Do.s,t),s=ml(Li.l,Do.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const qt=new Qe;Qe.NAMES=qp;let Gx=0;class ps extends hs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Gx++}),this.uuid=fo(),this.name="",this.type="Material",this.blending=Jr,this.side=Xi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=lc,this.blendDst=cc,this.blendEquation=fr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Qe(0,0,0),this.blendAlpha=0,this.depthFunc=is,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=zf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ur,this.stencilZFail=Ur,this.stencilZPass=Ur,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Jr&&(i.blending=this.blending),this.side!==Xi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==lc&&(i.blendSrc=this.blendSrc),this.blendDst!==cc&&(i.blendDst=this.blendDst),this.blendEquation!==fr&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==is&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==zf&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ur&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Ur&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Ur&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const o=[];for(const a in s){const l=s[a];delete l.metadata,o.push(l)}return o}if(t){const s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class dr extends ps{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ei,this.combine=Lp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Dt=new Z,Uo=new pt;let Wx=0;class un{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Wx++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Hf,this.updateRanges=[],this.gpuType=vi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Uo.fromBufferAttribute(this,t),Uo.applyMatrix3(e),this.setXY(t,Uo.x,Uo.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Dt.fromBufferAttribute(this,t),Dt.applyMatrix3(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Dt.fromBufferAttribute(this,t),Dt.applyMatrix4(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Dt.fromBufferAttribute(this,t),Dt.applyNormalMatrix(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Dt.fromBufferAttribute(this,t),Dt.transformDirection(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Ss(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=ln(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ss(t,this.array)),t}setX(e,t){return this.normalized&&(t=ln(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ss(t,this.array)),t}setY(e,t){return this.normalized&&(t=ln(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ss(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ln(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ss(t,this.array)),t}setW(e,t){return this.normalized&&(t=ln(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=ln(t,this.array),i=ln(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=ln(t,this.array),i=ln(i,this.array),r=ln(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=ln(t,this.array),i=ln(i,this.array),r=ln(r,this.array),s=ln(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Hf&&(e.usage=this.usage),e}}class Yp extends un{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class Kp extends un{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class Zt extends un{constructor(e,t,i){super(new Float32Array(e),t,i)}}let $x=0;const wn=new Et,Ul=new rn,Gr=new Z,gn=new po,ws=new po,zt=new Z;class Sn extends hs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:$x++}),this.uuid=fo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Wp(e)?Kp:Yp)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new Ke().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return wn.makeRotationFromQuaternion(e),this.applyMatrix4(wn),this}rotateX(e){return wn.makeRotationX(e),this.applyMatrix4(wn),this}rotateY(e){return wn.makeRotationY(e),this.applyMatrix4(wn),this}rotateZ(e){return wn.makeRotationZ(e),this.applyMatrix4(wn),this}translate(e,t,i){return wn.makeTranslation(e,t,i),this.applyMatrix4(wn),this}scale(e,t,i){return wn.makeScale(e,t,i),this.applyMatrix4(wn),this}lookAt(e){return Ul.lookAt(e),Ul.updateMatrix(),this.applyMatrix4(Ul.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Gr).negate(),this.translate(Gr.x,Gr.y,Gr.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Zt(i,3))}else{const i=Math.min(e.length,t.count);for(let r=0;r<i;r++){const s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new po);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Z(-1/0,-1/0,-1/0),new Z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){const s=t[i];gn.setFromBufferAttribute(s),this.morphTargetsRelative?(zt.addVectors(this.boundingBox.min,gn.min),this.boundingBox.expandByPoint(zt),zt.addVectors(this.boundingBox.max,gn.max),this.boundingBox.expandByPoint(zt)):(this.boundingBox.expandByPoint(gn.min),this.boundingBox.expandByPoint(gn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new mo);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Z,1/0);return}if(e){const i=this.boundingSphere.center;if(gn.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){const a=t[s];ws.setFromBufferAttribute(a),this.morphTargetsRelative?(zt.addVectors(gn.min,ws.min),gn.expandByPoint(zt),zt.addVectors(gn.max,ws.max),gn.expandByPoint(zt)):(gn.expandByPoint(ws.min),gn.expandByPoint(ws.max))}gn.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)zt.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(zt));if(t)for(let s=0,o=t.length;s<o;s++){const a=t[s],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)zt.fromBufferAttribute(a,c),l&&(Gr.fromBufferAttribute(e,c),zt.add(Gr)),r=Math.max(r,i.distanceToSquared(zt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new un(new Float32Array(4*i.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let P=0;P<i.count;P++)a[P]=new Z,l[P]=new Z;const c=new Z,u=new Z,f=new Z,d=new pt,m=new pt,g=new pt,_=new Z,p=new Z;function h(P,E,v){c.fromBufferAttribute(i,P),u.fromBufferAttribute(i,E),f.fromBufferAttribute(i,v),d.fromBufferAttribute(s,P),m.fromBufferAttribute(s,E),g.fromBufferAttribute(s,v),u.sub(c),f.sub(c),m.sub(d),g.sub(d);const U=1/(m.x*g.y-g.x*m.y);isFinite(U)&&(_.copy(u).multiplyScalar(g.y).addScaledVector(f,-m.y).multiplyScalar(U),p.copy(f).multiplyScalar(m.x).addScaledVector(u,-g.x).multiplyScalar(U),a[P].add(_),a[E].add(_),a[v].add(_),l[P].add(p),l[E].add(p),l[v].add(p))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let P=0,E=S.length;P<E;++P){const v=S[P],U=v.start,T=v.count;for(let I=U,O=U+T;I<O;I+=3)h(e.getX(I+0),e.getX(I+1),e.getX(I+2))}const y=new Z,M=new Z,D=new Z,L=new Z;function R(P){D.fromBufferAttribute(r,P),L.copy(D);const E=a[P];y.copy(E),y.sub(D.multiplyScalar(D.dot(E))).normalize(),M.crossVectors(L,E);const U=M.dot(l[P])<0?-1:1;o.setXYZW(P,y.x,y.y,y.z,U)}for(let P=0,E=S.length;P<E;++P){const v=S[P],U=v.start,T=v.count;for(let I=U,O=U+T;I<O;I+=3)R(e.getX(I+0)),R(e.getX(I+1)),R(e.getX(I+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new un(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,m=i.count;d<m;d++)i.setXYZ(d,0,0,0);const r=new Z,s=new Z,o=new Z,a=new Z,l=new Z,c=new Z,u=new Z,f=new Z;if(e)for(let d=0,m=e.count;d<m;d+=3){const g=e.getX(d+0),_=e.getX(d+1),p=e.getX(d+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,_),o.fromBufferAttribute(t,p),u.subVectors(o,s),f.subVectors(r,s),u.cross(f),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,p),a.add(u),l.add(u),c.add(u),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let d=0,m=t.count;d<m;d+=3)r.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),u.subVectors(o,s),f.subVectors(r,s),u.cross(f),i.setXYZ(d+0,u.x,u.y,u.z),i.setXYZ(d+1,u.x,u.y,u.z),i.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)zt.fromBufferAttribute(e,t),zt.normalize(),e.setXYZ(t,zt.x,zt.y,zt.z)}toNonIndexed(){function e(a,l){const c=a.array,u=a.itemSize,f=a.normalized,d=new c.constructor(l.length*u);let m=0,g=0;for(let _=0,p=l.length;_<p;_++){a.isInterleavedBufferAttribute?m=l[_]*a.data.stride+a.offset:m=l[_]*u;for(let h=0;h<u;h++)d[g++]=c[m++]}return new un(d,u,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Sn,i=this.index.array,r=this.attributes;for(const a in r){const l=r[a],c=e(l,i);t.setAttribute(a,c)}const s=this.morphAttributes;for(const a in s){const l=[],c=s[a];for(let u=0,f=c.length;u<f;u++){const d=c[u],m=e(d,i);l.push(m)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let f=0,d=c.length;f<d;f++){const m=c[f];u.push(m.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone(t));const r=e.attributes;for(const c in r){const u=r[c];this.setAttribute(c,u.clone(t))}const s=e.morphAttributes;for(const c in s){const u=[],f=s[c];for(let d=0,m=f.length;d<m;d++)u.push(f[d].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let c=0,u=o.length;c<u;c++){const f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const td=new Et,tr=new ja,Io=new mo,nd=new Z,No=new Z,Fo=new Z,Oo=new Z,Il=new Z,Bo=new Z,id=new Z,ko=new Z;class Vt extends rn{constructor(e=new Sn,t=new dr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(r,e);const a=this.morphTargetInfluences;if(s&&a){Bo.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const u=a[l],f=s[l];u!==0&&(Il.fromBufferAttribute(f,e),o?Bo.addScaledVector(Il,u):Bo.addScaledVector(Il.sub(t),u))}t.add(Bo)}return t}raycast(e,t){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Io.copy(i.boundingSphere),Io.applyMatrix4(s),tr.copy(e.ray).recast(e.near),!(Io.containsPoint(tr.origin)===!1&&(tr.intersectSphere(Io,nd)===null||tr.origin.distanceToSquared(nd)>(e.far-e.near)**2))&&(td.copy(s).invert(),tr.copy(e.ray).applyMatrix4(td),!(i.boundingBox!==null&&tr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,tr)))}_computeIntersections(e,t,i){let r;const s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,f=s.attributes.normal,d=s.groups,m=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){const p=d[g],h=o[p.materialIndex],S=Math.max(p.start,m.start),y=Math.min(a.count,Math.min(p.start+p.count,m.start+m.count));for(let M=S,D=y;M<D;M+=3){const L=a.getX(M),R=a.getX(M+1),P=a.getX(M+2);r=zo(this,h,e,i,c,u,f,L,R,P),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{const g=Math.max(0,m.start),_=Math.min(a.count,m.start+m.count);for(let p=g,h=_;p<h;p+=3){const S=a.getX(p),y=a.getX(p+1),M=a.getX(p+2);r=zo(this,o,e,i,c,u,f,S,y,M),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){const p=d[g],h=o[p.materialIndex],S=Math.max(p.start,m.start),y=Math.min(l.count,Math.min(p.start+p.count,m.start+m.count));for(let M=S,D=y;M<D;M+=3){const L=M,R=M+1,P=M+2;r=zo(this,h,e,i,c,u,f,L,R,P),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{const g=Math.max(0,m.start),_=Math.min(l.count,m.start+m.count);for(let p=g,h=_;p<h;p+=3){const S=p,y=p+1,M=p+2;r=zo(this,o,e,i,c,u,f,S,y,M),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}}}function Xx(n,e,t,i,r,s,o,a){let l;if(e.side===hn?l=i.intersectTriangle(o,s,r,!0,a):l=i.intersectTriangle(r,s,o,e.side===Xi,a),l===null)return null;ko.copy(a),ko.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(ko);return c<t.near||c>t.far?null:{distance:c,point:ko.clone(),object:n}}function zo(n,e,t,i,r,s,o,a,l,c){n.getVertexPosition(a,No),n.getVertexPosition(l,Fo),n.getVertexPosition(c,Oo);const u=Xx(n,e,t,i,No,Fo,Oo,id);if(u){const f=new Z;Rn.getBarycoord(id,No,Fo,Oo,f),r&&(u.uv=Rn.getInterpolatedAttribute(r,a,l,c,f,new pt)),s&&(u.uv1=Rn.getInterpolatedAttribute(s,a,l,c,f,new pt)),o&&(u.normal=Rn.getInterpolatedAttribute(o,a,l,c,f,new Z),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const d={a,b:l,c,normal:new Z,materialIndex:0};Rn.getNormal(No,Fo,Oo,d.normal),u.face=d,u.barycoord=f}return u}class go extends Sn{constructor(e=1,t=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const l=[],c=[],u=[],f=[];let d=0,m=0;g("z","y","x",-1,-1,i,t,e,o,s,0),g("z","y","x",1,-1,i,t,-e,o,s,1),g("x","z","y",1,1,e,i,t,r,o,2),g("x","z","y",1,-1,e,i,-t,r,o,3),g("x","y","z",1,-1,e,t,i,r,s,4),g("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new Zt(c,3)),this.setAttribute("normal",new Zt(u,3)),this.setAttribute("uv",new Zt(f,2));function g(_,p,h,S,y,M,D,L,R,P,E){const v=M/R,U=D/P,T=M/2,I=D/2,O=L/2,G=R+1,k=P+1;let K=0,H=0;const me=new Z;for(let ve=0;ve<k;ve++){const Se=ve*U-I;for(let Fe=0;Fe<G;Fe++){const Ve=Fe*v-T;me[_]=Ve*S,me[p]=Se*y,me[h]=O,c.push(me.x,me.y,me.z),me[_]=0,me[p]=0,me[h]=L>0?1:-1,u.push(me.x,me.y,me.z),f.push(Fe/R),f.push(1-ve/P),K+=1}}for(let ve=0;ve<P;ve++)for(let Se=0;Se<R;Se++){const Fe=d+Se+G*ve,Ve=d+Se+G*(ve+1),se=d+(Se+1)+G*(ve+1),V=d+(Se+1)+G*ve;l.push(Fe,Ve,V),l.push(Ve,se,V),H+=6}a.addGroup(m,H,E),m+=H,d+=K}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new go(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function cs(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function en(n){const e={};for(let t=0;t<n.length;t++){const i=cs(n[t]);for(const r in i)e[r]=i[r]}return e}function qx(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function jp(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ot.workingColorSpace}const Yx={clone:cs,merge:en};var Kx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,jx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class On extends ps{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Kx,this.fragmentShader=jx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=cs(e.uniforms),this.uniformsGroups=qx(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class Zp extends rn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Et,this.projectionMatrix=new Et,this.projectionMatrixInverse=new Et,this.coordinateSystem=xi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Di=new Z,rd=new pt,sd=new pt;class An extends Zp{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Xc*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(sa*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Xc*2*Math.atan(Math.tan(sa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Di.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Di.x,Di.y).multiplyScalar(-e/Di.z),Di.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Di.x,Di.y).multiplyScalar(-e/Di.z)}getViewSize(e,t){return this.getViewBounds(e,rd,sd),t.subVectors(sd,rd)}setViewOffset(e,t,i,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(sa*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*i/c,r*=o.width/l,i*=o.height/c}const a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Wr=-90,$r=1;class Zx extends rn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new An(Wr,$r,e,t);r.layers=this.layers,this.add(r);const s=new An(Wr,$r,e,t);s.layers=this.layers,this.add(s);const o=new An(Wr,$r,e,t);o.layers=this.layers,this.add(o);const a=new An(Wr,$r,e,t);a.layers=this.layers,this.add(a);const l=new An(Wr,$r,e,t);l.layers=this.layers,this.add(l);const c=new An(Wr,$r,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,r,s,o,a,l]=t;for(const c of t)this.remove(c);if(e===xi)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ba)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,l,c,u]=this.children,f=e.getRenderTarget(),d=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,s),e.setRenderTarget(i,1,r),e.render(t,o),e.setRenderTarget(i,2,r),e.render(t,a),e.setRenderTarget(i,3,r),e.render(t,l),e.setRenderTarget(i,4,r),e.render(t,c),i.texture.generateMipmaps=_,e.setRenderTarget(i,5,r),e.render(t,u),e.setRenderTarget(f,d,m),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class Jp extends jt{constructor(e,t,i,r,s,o,a,l,c,u){e=e!==void 0?e:[],t=t!==void 0?t:rs,super(e,t,i,r,s,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Jx extends Tr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Jp(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Ln}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new go(5,5,5),s=new On({name:"CubemapFromEquirect",uniforms:cs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:hn,blending:Hi});s.uniforms.tEquirect.value=t;const o=new Vt(r,s),a=t.minFilter;return t.minFilter===gr&&(t.minFilter=Ln),new Zx(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,i,r){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(s)}}class jr extends rn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Qx={type:"move"};class Nl{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new jr,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new jr,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new jr,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Z),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(const _ of e.hand.values()){const p=t.getJointPose(_,i),h=this._getHandJoint(c,_);p!==null&&(h.matrix.fromArray(p.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=p.radius),h.visible=p!==null}const u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],d=u.position.distanceTo(f.position),m=.02,g=.005;c.inputState.pinching&&d>m+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=m-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Qx)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new jr;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}class od extends rn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ei,this.environmentIntensity=1,this.environmentRotation=new Ei,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class ey extends jt{constructor(e=null,t=1,i=1,r,s,o,a,l,c=yn,u=yn,f,d){super(null,o,a,l,c,u,r,s,f,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Fl=new Z,ty=new Z,ny=new Ke;class ar{constructor(e=new Z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const r=Fl.subVectors(i,t).cross(ty.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(Fl),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||ny.getNormalMatrix(e),r=this.coplanarPoint(Fl).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const nr=new mo,Ho=new Z;class Qp{constructor(e=new ar,t=new ar,i=new ar,r=new ar,s=new ar,o=new ar){this.planes=[e,t,i,r,s,o]}set(e,t,i,r,s,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=xi){const i=this.planes,r=e.elements,s=r[0],o=r[1],a=r[2],l=r[3],c=r[4],u=r[5],f=r[6],d=r[7],m=r[8],g=r[9],_=r[10],p=r[11],h=r[12],S=r[13],y=r[14],M=r[15];if(i[0].setComponents(l-s,d-c,p-m,M-h).normalize(),i[1].setComponents(l+s,d+c,p+m,M+h).normalize(),i[2].setComponents(l+o,d+u,p+g,M+S).normalize(),i[3].setComponents(l-o,d-u,p-g,M-S).normalize(),i[4].setComponents(l-a,d-f,p-_,M-y).normalize(),t===xi)i[5].setComponents(l+a,d+f,p+_,M+y).normalize();else if(t===ba)i[5].setComponents(a,f,_,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),nr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),nr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(nr)}intersectsSprite(e){return nr.center.set(0,0,0),nr.radius=.7071067811865476,nr.applyMatrix4(e.matrixWorld),this.intersectsSphere(nr)}intersectsSphere(e){const t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const r=t[i];if(Ho.x=r.normal.x>0?e.max.x:e.min.x,Ho.y=r.normal.y>0?e.max.y:e.min.y,Ho.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Ho)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class em extends ps{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Qe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Ta=new Z,wa=new Z,ad=new Et,As=new ja,Vo=new mo,Ol=new Z,ld=new Z;class iy extends rn{constructor(e=new Sn,t=new em){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[0];for(let r=1,s=t.count;r<s;r++)Ta.fromBufferAttribute(t,r-1),wa.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=Ta.distanceTo(wa);e.setAttribute("lineDistance",new Zt(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const i=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Vo.copy(i.boundingSphere),Vo.applyMatrix4(r),Vo.radius+=s,e.ray.intersectsSphere(Vo)===!1)return;ad.copy(r).invert(),As.copy(e.ray).applyMatrix4(ad);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=i.index,d=i.attributes.position;if(u!==null){const m=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let _=m,p=g-1;_<p;_+=c){const h=u.getX(_),S=u.getX(_+1),y=Go(this,e,As,l,h,S,_);y&&t.push(y)}if(this.isLineLoop){const _=u.getX(g-1),p=u.getX(m),h=Go(this,e,As,l,_,p,g-1);h&&t.push(h)}}else{const m=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let _=m,p=g-1;_<p;_+=c){const h=Go(this,e,As,l,_,_+1,_);h&&t.push(h)}if(this.isLineLoop){const _=Go(this,e,As,l,g-1,m,g-1);_&&t.push(_)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function Go(n,e,t,i,r,s,o){const a=n.geometry.attributes.position;if(Ta.fromBufferAttribute(a,r),wa.fromBufferAttribute(a,s),t.distanceSqToSegment(Ta,wa,Ol,ld)>i)return;Ol.applyMatrix4(n.matrixWorld);const c=e.ray.origin.distanceTo(Ol);if(!(c<e.near||c>e.far))return{distance:c,point:ld.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}const cd=new Z,ud=new Z;class fd extends iy{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[];for(let r=0,s=t.count;r<s;r+=2)cd.fromBufferAttribute(t,r),ud.fromBufferAttribute(t,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+cd.distanceTo(ud);e.setAttribute("lineDistance",new Zt(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class ry extends ps{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Qe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const dd=new Et,qc=new ja,Wo=new mo,$o=new Z;class sy extends rn{constructor(e=new Sn,t=new ry){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const i=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Wo.copy(i.boundingSphere),Wo.applyMatrix4(r),Wo.radius+=s,e.ray.intersectsSphere(Wo)===!1)return;dd.copy(r).invert(),qc.copy(e.ray).applyMatrix4(dd);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,f=i.attributes.position;if(c!==null){const d=Math.max(0,o.start),m=Math.min(c.count,o.start+o.count);for(let g=d,_=m;g<_;g++){const p=c.getX(g);$o.fromBufferAttribute(f,p),hd($o,p,l,r,e,t,this)}}else{const d=Math.max(0,o.start),m=Math.min(f.count,o.start+o.count);for(let g=d,_=m;g<_;g++)$o.fromBufferAttribute(f,g),hd($o,g,l,r,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function hd(n,e,t,i,r,s,o){const a=qc.distanceSqToPoint(n);if(a<t){const l=new Z;qc.closestPointToPoint(n,l),l.applyMatrix4(i);const c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class tm extends jt{constructor(e,t,i,r,s,o,a,l,c,u=Qr){if(u!==Qr&&u!==as)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&u===Qr&&(i=br),i===void 0&&u===as&&(i=os),super(null,r,s,o,a,l,u,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:yn,this.minFilter=l!==void 0?l:yn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const Xo=new Z,qo=new Z,Bl=new Z,Yo=new Rn;class oy extends Sn{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){const r=Math.pow(10,4),s=Math.cos(sa*t),o=e.getIndex(),a=e.getAttribute("position"),l=o?o.count:a.count,c=[0,0,0],u=["a","b","c"],f=new Array(3),d={},m=[];for(let g=0;g<l;g+=3){o?(c[0]=o.getX(g),c[1]=o.getX(g+1),c[2]=o.getX(g+2)):(c[0]=g,c[1]=g+1,c[2]=g+2);const{a:_,b:p,c:h}=Yo;if(_.fromBufferAttribute(a,c[0]),p.fromBufferAttribute(a,c[1]),h.fromBufferAttribute(a,c[2]),Yo.getNormal(Bl),f[0]=`${Math.round(_.x*r)},${Math.round(_.y*r)},${Math.round(_.z*r)}`,f[1]=`${Math.round(p.x*r)},${Math.round(p.y*r)},${Math.round(p.z*r)}`,f[2]=`${Math.round(h.x*r)},${Math.round(h.y*r)},${Math.round(h.z*r)}`,!(f[0]===f[1]||f[1]===f[2]||f[2]===f[0]))for(let S=0;S<3;S++){const y=(S+1)%3,M=f[S],D=f[y],L=Yo[u[S]],R=Yo[u[y]],P=`${M}_${D}`,E=`${D}_${M}`;E in d&&d[E]?(Bl.dot(d[E].normal)<=s&&(m.push(L.x,L.y,L.z),m.push(R.x,R.y,R.z)),d[E]=null):P in d||(d[P]={index0:c[S],index1:c[y],normal:Bl.clone()})}}for(const g in d)if(d[g]){const{index0:_,index1:p}=d[g];Xo.fromBufferAttribute(a,_),qo.fromBufferAttribute(a,p),m.push(Xo.x,Xo.y,Xo.z),m.push(qo.x,qo.y,qo.z)}this.setAttribute("position",new Zt(m,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}}class wr extends Sn{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};const s=e/2,o=t/2,a=Math.floor(i),l=Math.floor(r),c=a+1,u=l+1,f=e/a,d=t/l,m=[],g=[],_=[],p=[];for(let h=0;h<u;h++){const S=h*d-o;for(let y=0;y<c;y++){const M=y*f-s;g.push(M,-S,0),_.push(0,0,1),p.push(y/a),p.push(1-h/l)}}for(let h=0;h<l;h++)for(let S=0;S<a;S++){const y=S+c*h,M=S+c*(h+1),D=S+1+c*(h+1),L=S+1+c*h;m.push(y,M,L),m.push(M,D,L)}this.setIndex(m),this.setAttribute("position",new Zt(g,3)),this.setAttribute("normal",new Zt(_,3)),this.setAttribute("uv",new Zt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new wr(e.width,e.height,e.widthSegments,e.heightSegments)}}class Ru extends Sn{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(o+a,Math.PI);let c=0;const u=[],f=new Z,d=new Z,m=[],g=[],_=[],p=[];for(let h=0;h<=i;h++){const S=[],y=h/i;let M=0;h===0&&o===0?M=.5/t:h===i&&l===Math.PI&&(M=-.5/t);for(let D=0;D<=t;D++){const L=D/t;f.x=-e*Math.cos(r+L*s)*Math.sin(o+y*a),f.y=e*Math.cos(o+y*a),f.z=e*Math.sin(r+L*s)*Math.sin(o+y*a),g.push(f.x,f.y,f.z),d.copy(f).normalize(),_.push(d.x,d.y,d.z),p.push(L+M,1-y),S.push(c++)}u.push(S)}for(let h=0;h<i;h++)for(let S=0;S<t;S++){const y=u[h][S+1],M=u[h][S],D=u[h+1][S],L=u[h+1][S+1];(h!==0||o>0)&&m.push(y,M,L),(h!==i-1||l<Math.PI)&&m.push(M,D,L)}this.setIndex(m),this.setAttribute("position",new Zt(g,3)),this.setAttribute("normal",new Zt(_,3)),this.setAttribute("uv",new Zt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ru(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class ay extends ps{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=px,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class ly extends ps{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const pd={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(this.files[n]=e)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};class cy{constructor(e,t,i){const r=this;let s=!1,o=0,a=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(u){a++,s===!1&&r.onStart!==void 0&&r.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,r.onProgress!==void 0&&r.onProgress(u,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,f){return c.push(u,f),this},this.removeHandler=function(u){const f=c.indexOf(u);return f!==-1&&c.splice(f,2),this},this.getHandler=function(u){for(let f=0,d=c.length;f<d;f+=2){const m=c[f],g=c[f+1];if(m.global&&(m.lastIndex=0),m.test(u))return g}return null}}}const uy=new cy;class Pu{constructor(e){this.manager=e!==void 0?e:uy,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const i=this;return new Promise(function(r,s){i.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}}Pu.DEFAULT_MATERIAL_NAME="__DEFAULT";class fy extends Pu{constructor(e){super(e)}load(e,t,i,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=this,o=pd.get(e);if(o!==void 0)return s.manager.itemStart(e),setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0),o;const a=io("img");function l(){u(),pd.add(e,this),t&&t(this),s.manager.itemEnd(e)}function c(f){u(),r&&r(f),s.manager.itemError(e),s.manager.itemEnd(e)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),s.manager.itemStart(e),a.src=e,a}}class dy extends Pu{constructor(e){super(e)}load(e,t,i,r){const s=new jt,o=new fy(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){s.image=a,s.needsUpdate=!0,t!==void 0&&t(s)},i,r),s}}class nm extends Zp{constructor(e=-1,t=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,o=i+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class hy extends An{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e,this.index=0}}class py{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=md(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=md();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function md(){return performance.now()}const gd=new Et;class my{constructor(e,t,i=0,r=1/0){this.ray=new ja(e,t),this.near=i,this.far=r,this.camera=null,this.layers=new Cu,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return gd.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(gd),this}intersectObject(e,t=!0,i=[]){return Yc(e,this,i,t),i.sort(_d),i}intersectObjects(e,t=!0,i=[]){for(let r=0,s=e.length;r<s;r++)Yc(e[r],this,i,t);return i.sort(_d),i}}function _d(n,e){return n.distance-e.distance}function Yc(n,e,t,i){let r=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(r=!1),r===!0&&i===!0){const s=n.children;for(let o=0,a=s.length;o<a;o++)Yc(s[o],e,t,!0)}}function vd(n,e,t,i){const r=gy(i);switch(t){case Fp:return n*e;case Bp:return n*e;case kp:return n*e*2;case zp:return n*e/r.components*r.byteLength;case Tu:return n*e/r.components*r.byteLength;case Hp:return n*e*2/r.components*r.byteLength;case wu:return n*e*2/r.components*r.byteLength;case Op:return n*e*3/r.components*r.byteLength;case Dn:return n*e*4/r.components*r.byteLength;case Au:return n*e*4/r.components*r.byteLength;case ea:case ta:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case na:case ia:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Mc:case Ec:return Math.max(n,16)*Math.max(e,8)/4;case yc:case Sc:return Math.max(n,8)*Math.max(e,8)/2;case bc:case Tc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case wc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ac:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Cc:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Rc:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Pc:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Lc:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Dc:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Uc:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Ic:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Nc:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Fc:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Oc:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Bc:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case kc:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case zc:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case ra:case Hc:case Vc:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Vp:case Gc:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Wc:case $c:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function gy(n){switch(n){case Si:case Up:return{byteLength:1,components:1};case no:case Ip:case uo:return{byteLength:2,components:1};case Eu:case bu:return{byteLength:2,components:4};case br:case Su:case vi:return{byteLength:4,components:1};case Np:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Mu}}));typeof window!="undefined"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Mu);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function im(){let n=null,e=!1,t=null,i=null;function r(s,o){t(s,o),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function _y(n){const e=new WeakMap;function t(a,l){const c=a.array,u=a.usage,f=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,u),a.onUploadCallback();let m;if(c instanceof Float32Array)m=n.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?m=n.HALF_FLOAT:m=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=n.SHORT;else if(c instanceof Uint32Array)m=n.UNSIGNED_INT;else if(c instanceof Int32Array)m=n.INT;else if(c instanceof Int8Array)m=n.BYTE;else if(c instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function i(a,l,c){const u=l.array,f=l.updateRanges;if(n.bindBuffer(c,a),f.length===0)n.bufferSubData(c,0,u);else{f.sort((m,g)=>m.start-g.start);let d=0;for(let m=1;m<f.length;m++){const g=f[d],_=f[m];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++d,f[d]=_)}f.length=d+1;for(let m=0,g=f.length;m<g;m++){const _=f[m];n.bufferSubData(c,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}var vy=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,xy=`#ifdef USE_ALPHAHASH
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
#endif`,yy=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,My=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Sy=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ey=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,by=`#ifdef USE_AOMAP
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
#endif`,wy=`#ifdef USE_BATCHING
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
#endif`,Py=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ly=`#ifdef USE_IRIDESCENCE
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
#endif`,Dy=`#ifdef USE_BUMPMAP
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
#endif`,Uy=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Iy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ny=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Fy=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Oy=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,By=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,ky=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Hy=`#define PI 3.141592653589793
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
} // validated`,Vy=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Gy=`vec3 transformedNormal = objectNormal;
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
#endif`,$y=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Xy=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,qy=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Yy="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ky=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,jy=`#ifdef USE_ENVMAP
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
#endif`,Zy=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Jy=`#ifdef USE_ENVMAP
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
#endif`,eM=`#ifdef USE_ENVMAP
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
#endif`,tM=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,nM=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,iM=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,rM=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,sM=`#ifdef USE_GRADIENTMAP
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
}`,oM=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,aM=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,cM=`uniform bool receiveShadow;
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
#endif`,uM=`#ifdef USE_ENVMAP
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
#endif`,fM=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,dM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,hM=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,pM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,mM=`PhysicalMaterial material;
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
#endif`,gM=`struct PhysicalMaterial {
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
}`,_M=`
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
#endif`,vM=`#if defined( RE_IndirectDiffuse )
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
#endif`,xM=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,yM=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,MM=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,SM=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,EM=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,bM=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,TM=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,wM=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,AM=`#if defined( USE_POINTS_UV )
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
#endif`,CM=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,RM=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,PM=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,LM=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,DM=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,UM=`#ifdef USE_MORPHTARGETS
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
#endif`,IM=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,NM=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,FM=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,OM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,BM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,kM=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,zM=`#ifdef USE_NORMALMAP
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
#endif`,HM=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,VM=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,GM=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,WM=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,$M=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,XM=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,qM=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,YM=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,KM=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,jM=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ZM=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,JM=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,QM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,eS=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,tS=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,nS=`float getShadowMask() {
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
}`,iS=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,rS=`#ifdef USE_SKINNING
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
#endif`,sS=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,oS=`#ifdef USE_SKINNING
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
#endif`,aS=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,lS=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,cS=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,uS=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,fS=`#ifdef USE_TRANSMISSION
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
#endif`,dS=`#ifdef USE_TRANSMISSION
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
#endif`,hS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gS=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const _S=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,vS=`uniform sampler2D t2D;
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
}`,xS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,yS=`#ifdef ENVMAP_TYPE_CUBE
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
}`,MS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,SS=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ES=`#include <common>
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
}`,bS=`#if DEPTH_PACKING == 3200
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
}`,TS=`#define DISTANCE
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
}`,wS=`#define DISTANCE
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
}`,AS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,CS=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,RS=`uniform float scale;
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
}`,PS=`uniform vec3 diffuse;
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
}`,LS=`#include <common>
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
}`,DS=`uniform vec3 diffuse;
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
}`,US=`#define LAMBERT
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
}`,IS=`#define LAMBERT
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
}`,NS=`#define MATCAP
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
}`,FS=`#define MATCAP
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
}`,OS=`#define NORMAL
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
}`,BS=`#define NORMAL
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
}`,kS=`#define PHONG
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
}`,zS=`#define PHONG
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
}`,HS=`#define STANDARD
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
}`,VS=`#define STANDARD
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
}`,GS=`#define TOON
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
}`,WS=`#define TOON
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
}`,$S=`uniform float size;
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
}`,XS=`uniform vec3 diffuse;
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
}`,qS=`#include <common>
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
}`,YS=`uniform vec3 color;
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
}`,KS=`uniform float rotation;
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
}`,jS=`uniform vec3 diffuse;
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
}`,je={alphahash_fragment:vy,alphahash_pars_fragment:xy,alphamap_fragment:yy,alphamap_pars_fragment:My,alphatest_fragment:Sy,alphatest_pars_fragment:Ey,aomap_fragment:by,aomap_pars_fragment:Ty,batching_pars_vertex:wy,batching_vertex:Ay,begin_vertex:Cy,beginnormal_vertex:Ry,bsdfs:Py,iridescence_fragment:Ly,bumpmap_pars_fragment:Dy,clipping_planes_fragment:Uy,clipping_planes_pars_fragment:Iy,clipping_planes_pars_vertex:Ny,clipping_planes_vertex:Fy,color_fragment:Oy,color_pars_fragment:By,color_pars_vertex:ky,color_vertex:zy,common:Hy,cube_uv_reflection_fragment:Vy,defaultnormal_vertex:Gy,displacementmap_pars_vertex:Wy,displacementmap_vertex:$y,emissivemap_fragment:Xy,emissivemap_pars_fragment:qy,colorspace_fragment:Yy,colorspace_pars_fragment:Ky,envmap_fragment:jy,envmap_common_pars_fragment:Zy,envmap_pars_fragment:Jy,envmap_pars_vertex:Qy,envmap_physical_pars_fragment:uM,envmap_vertex:eM,fog_vertex:tM,fog_pars_vertex:nM,fog_fragment:iM,fog_pars_fragment:rM,gradientmap_pars_fragment:sM,lightmap_pars_fragment:oM,lights_lambert_fragment:aM,lights_lambert_pars_fragment:lM,lights_pars_begin:cM,lights_toon_fragment:fM,lights_toon_pars_fragment:dM,lights_phong_fragment:hM,lights_phong_pars_fragment:pM,lights_physical_fragment:mM,lights_physical_pars_fragment:gM,lights_fragment_begin:_M,lights_fragment_maps:vM,lights_fragment_end:xM,logdepthbuf_fragment:yM,logdepthbuf_pars_fragment:MM,logdepthbuf_pars_vertex:SM,logdepthbuf_vertex:EM,map_fragment:bM,map_pars_fragment:TM,map_particle_fragment:wM,map_particle_pars_fragment:AM,metalnessmap_fragment:CM,metalnessmap_pars_fragment:RM,morphinstance_vertex:PM,morphcolor_vertex:LM,morphnormal_vertex:DM,morphtarget_pars_vertex:UM,morphtarget_vertex:IM,normal_fragment_begin:NM,normal_fragment_maps:FM,normal_pars_fragment:OM,normal_pars_vertex:BM,normal_vertex:kM,normalmap_pars_fragment:zM,clearcoat_normal_fragment_begin:HM,clearcoat_normal_fragment_maps:VM,clearcoat_pars_fragment:GM,iridescence_pars_fragment:WM,opaque_fragment:$M,packing:XM,premultiplied_alpha_fragment:qM,project_vertex:YM,dithering_fragment:KM,dithering_pars_fragment:jM,roughnessmap_fragment:ZM,roughnessmap_pars_fragment:JM,shadowmap_pars_fragment:QM,shadowmap_pars_vertex:eS,shadowmap_vertex:tS,shadowmask_pars_fragment:nS,skinbase_vertex:iS,skinning_pars_vertex:rS,skinning_vertex:sS,skinnormal_vertex:oS,specularmap_fragment:aS,specularmap_pars_fragment:lS,tonemapping_fragment:cS,tonemapping_pars_fragment:uS,transmission_fragment:fS,transmission_pars_fragment:dS,uv_pars_fragment:hS,uv_pars_vertex:pS,uv_vertex:mS,worldpos_vertex:gS,background_vert:_S,background_frag:vS,backgroundCube_vert:xS,backgroundCube_frag:yS,cube_vert:MS,cube_frag:SS,depth_vert:ES,depth_frag:bS,distanceRGBA_vert:TS,distanceRGBA_frag:wS,equirect_vert:AS,equirect_frag:CS,linedashed_vert:RS,linedashed_frag:PS,meshbasic_vert:LS,meshbasic_frag:DS,meshlambert_vert:US,meshlambert_frag:IS,meshmatcap_vert:NS,meshmatcap_frag:FS,meshnormal_vert:OS,meshnormal_frag:BS,meshphong_vert:kS,meshphong_frag:zS,meshphysical_vert:HS,meshphysical_frag:VS,meshtoon_vert:GS,meshtoon_frag:WS,points_vert:$S,points_frag:XS,shadow_vert:qS,shadow_frag:YS,sprite_vert:KS,sprite_frag:jS},Ee={common:{diffuse:{value:new Qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ke}},envmap:{envMap:{value:null},envMapRotation:{value:new Ke},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ke}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ke}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ke},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ke},normalScale:{value:new pt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ke},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ke}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ke}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ke}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Qe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0},uvTransform:{value:new Ke}},sprite:{diffuse:{value:new Qe(16777215)},opacity:{value:1},center:{value:new pt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}}},Qn={basic:{uniforms:en([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.fog]),vertexShader:je.meshbasic_vert,fragmentShader:je.meshbasic_frag},lambert:{uniforms:en([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new Qe(0)}}]),vertexShader:je.meshlambert_vert,fragmentShader:je.meshlambert_frag},phong:{uniforms:en([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new Qe(0)},specular:{value:new Qe(1118481)},shininess:{value:30}}]),vertexShader:je.meshphong_vert,fragmentShader:je.meshphong_frag},standard:{uniforms:en([Ee.common,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.roughnessmap,Ee.metalnessmap,Ee.fog,Ee.lights,{emissive:{value:new Qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag},toon:{uniforms:en([Ee.common,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.gradientmap,Ee.fog,Ee.lights,{emissive:{value:new Qe(0)}}]),vertexShader:je.meshtoon_vert,fragmentShader:je.meshtoon_frag},matcap:{uniforms:en([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,{matcap:{value:null}}]),vertexShader:je.meshmatcap_vert,fragmentShader:je.meshmatcap_frag},points:{uniforms:en([Ee.points,Ee.fog]),vertexShader:je.points_vert,fragmentShader:je.points_frag},dashed:{uniforms:en([Ee.common,Ee.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:je.linedashed_vert,fragmentShader:je.linedashed_frag},depth:{uniforms:en([Ee.common,Ee.displacementmap]),vertexShader:je.depth_vert,fragmentShader:je.depth_frag},normal:{uniforms:en([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,{opacity:{value:1}}]),vertexShader:je.meshnormal_vert,fragmentShader:je.meshnormal_frag},sprite:{uniforms:en([Ee.sprite,Ee.fog]),vertexShader:je.sprite_vert,fragmentShader:je.sprite_frag},background:{uniforms:{uvTransform:{value:new Ke},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:je.background_vert,fragmentShader:je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ke}},vertexShader:je.backgroundCube_vert,fragmentShader:je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:je.cube_vert,fragmentShader:je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:je.equirect_vert,fragmentShader:je.equirect_frag},distanceRGBA:{uniforms:en([Ee.common,Ee.displacementmap,{referencePosition:{value:new Z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:je.distanceRGBA_vert,fragmentShader:je.distanceRGBA_frag},shadow:{uniforms:en([Ee.lights,Ee.fog,{color:{value:new Qe(0)},opacity:{value:1}}]),vertexShader:je.shadow_vert,fragmentShader:je.shadow_frag}};Qn.physical={uniforms:en([Qn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ke},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ke},clearcoatNormalScale:{value:new pt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ke},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ke},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ke},sheen:{value:0},sheenColor:{value:new Qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ke},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ke},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ke},transmissionSamplerSize:{value:new pt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ke},attenuationDistance:{value:0},attenuationColor:{value:new Qe(0)},specularColor:{value:new Qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ke},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ke},anisotropyVector:{value:new pt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ke}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag};const Ko={r:0,b:0,g:0},ir=new Ei,ZS=new Et;function JS(n,e,t,i,r,s,o){const a=new Qe(0);let l=s===!0?0:1,c,u,f=null,d=0,m=null;function g(y){let M=y.isScene===!0?y.background:null;return M&&M.isTexture&&(M=(y.backgroundBlurriness>0?t:e).get(M)),M}function _(y){let M=!1;const D=g(y);D===null?h(a,l):D&&D.isColor&&(h(D,1),M=!0);const L=n.xr.getEnvironmentBlendMode();L==="additive"?i.buffers.color.setClear(0,0,0,1,o):L==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||M)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function p(y,M){const D=g(M);D&&(D.isCubeTexture||D.mapping===Ka)?(u===void 0&&(u=new Vt(new go(1,1,1),new On({name:"BackgroundCubeMaterial",uniforms:cs(Qn.backgroundCube.uniforms),vertexShader:Qn.backgroundCube.vertexShader,fragmentShader:Qn.backgroundCube.fragmentShader,side:hn,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(L,R,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),ir.copy(M.backgroundRotation),ir.x*=-1,ir.y*=-1,ir.z*=-1,D.isCubeTexture&&D.isRenderTargetTexture===!1&&(ir.y*=-1,ir.z*=-1),u.material.uniforms.envMap.value=D,u.material.uniforms.flipEnvMap.value=D.isCubeTexture&&D.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(ZS.makeRotationFromEuler(ir)),u.material.toneMapped=ot.getTransfer(D.colorSpace)!==ht,(f!==D||d!==D.version||m!==n.toneMapping)&&(u.material.needsUpdate=!0,f=D,d=D.version,m=n.toneMapping),u.layers.enableAll(),y.unshift(u,u.geometry,u.material,0,0,null)):D&&D.isTexture&&(c===void 0&&(c=new Vt(new wr(2,2),new On({name:"BackgroundMaterial",uniforms:cs(Qn.background.uniforms),vertexShader:Qn.background.vertexShader,fragmentShader:Qn.background.fragmentShader,side:Xi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=D,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=ot.getTransfer(D.colorSpace)!==ht,D.matrixAutoUpdate===!0&&D.updateMatrix(),c.material.uniforms.uvTransform.value.copy(D.matrix),(f!==D||d!==D.version||m!==n.toneMapping)&&(c.material.needsUpdate=!0,f=D,d=D.version,m=n.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function h(y,M){y.getRGB(Ko,jp(n)),i.buffers.color.setClear(Ko.r,Ko.g,Ko.b,M,o)}function S(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,M=1){a.set(y),l=M,h(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,h(a,l)},render:_,addToRenderList:p,dispose:S}}function QS(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=d(null);let s=r,o=!1;function a(v,U,T,I,O){let G=!1;const k=f(I,T,U);s!==k&&(s=k,c(s.object)),G=m(v,I,T,O),G&&g(v,I,T,O),O!==null&&e.update(O,n.ELEMENT_ARRAY_BUFFER),(G||o)&&(o=!1,M(v,U,T,I),O!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(O).buffer))}function l(){return n.createVertexArray()}function c(v){return n.bindVertexArray(v)}function u(v){return n.deleteVertexArray(v)}function f(v,U,T){const I=T.wireframe===!0;let O=i[v.id];O===void 0&&(O={},i[v.id]=O);let G=O[U.id];G===void 0&&(G={},O[U.id]=G);let k=G[I];return k===void 0&&(k=d(l()),G[I]=k),k}function d(v){const U=[],T=[],I=[];for(let O=0;O<t;O++)U[O]=0,T[O]=0,I[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:T,attributeDivisors:I,object:v,attributes:{},index:null}}function m(v,U,T,I){const O=s.attributes,G=U.attributes;let k=0;const K=T.getAttributes();for(const H in K)if(K[H].location>=0){const ve=O[H];let Se=G[H];if(Se===void 0&&(H==="instanceMatrix"&&v.instanceMatrix&&(Se=v.instanceMatrix),H==="instanceColor"&&v.instanceColor&&(Se=v.instanceColor)),ve===void 0||ve.attribute!==Se||Se&&ve.data!==Se.data)return!0;k++}return s.attributesNum!==k||s.index!==I}function g(v,U,T,I){const O={},G=U.attributes;let k=0;const K=T.getAttributes();for(const H in K)if(K[H].location>=0){let ve=G[H];ve===void 0&&(H==="instanceMatrix"&&v.instanceMatrix&&(ve=v.instanceMatrix),H==="instanceColor"&&v.instanceColor&&(ve=v.instanceColor));const Se={};Se.attribute=ve,ve&&ve.data&&(Se.data=ve.data),O[H]=Se,k++}s.attributes=O,s.attributesNum=k,s.index=I}function _(){const v=s.newAttributes;for(let U=0,T=v.length;U<T;U++)v[U]=0}function p(v){h(v,0)}function h(v,U){const T=s.newAttributes,I=s.enabledAttributes,O=s.attributeDivisors;T[v]=1,I[v]===0&&(n.enableVertexAttribArray(v),I[v]=1),O[v]!==U&&(n.vertexAttribDivisor(v,U),O[v]=U)}function S(){const v=s.newAttributes,U=s.enabledAttributes;for(let T=0,I=U.length;T<I;T++)U[T]!==v[T]&&(n.disableVertexAttribArray(T),U[T]=0)}function y(v,U,T,I,O,G,k){k===!0?n.vertexAttribIPointer(v,U,T,O,G):n.vertexAttribPointer(v,U,T,I,O,G)}function M(v,U,T,I){_();const O=I.attributes,G=T.getAttributes(),k=U.defaultAttributeValues;for(const K in G){const H=G[K];if(H.location>=0){let me=O[K];if(me===void 0&&(K==="instanceMatrix"&&v.instanceMatrix&&(me=v.instanceMatrix),K==="instanceColor"&&v.instanceColor&&(me=v.instanceColor)),me!==void 0){const ve=me.normalized,Se=me.itemSize,Fe=e.get(me);if(Fe===void 0)continue;const Ve=Fe.buffer,se=Fe.type,V=Fe.bytesPerElement,ce=se===n.INT||se===n.UNSIGNED_INT||me.gpuType===Su;if(me.isInterleavedBufferAttribute){const ue=me.data,Y=ue.stride,ie=me.offset;if(ue.isInstancedInterleavedBuffer){for(let de=0;de<H.locationSize;de++)h(H.location+de,ue.meshPerAttribute);v.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=ue.meshPerAttribute*ue.count)}else for(let de=0;de<H.locationSize;de++)p(H.location+de);n.bindBuffer(n.ARRAY_BUFFER,Ve);for(let de=0;de<H.locationSize;de++)y(H.location+de,Se/H.locationSize,se,ve,Y*V,(ie+Se/H.locationSize*de)*V,ce)}else{if(me.isInstancedBufferAttribute){for(let ue=0;ue<H.locationSize;ue++)h(H.location+ue,me.meshPerAttribute);v.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=me.meshPerAttribute*me.count)}else for(let ue=0;ue<H.locationSize;ue++)p(H.location+ue);n.bindBuffer(n.ARRAY_BUFFER,Ve);for(let ue=0;ue<H.locationSize;ue++)y(H.location+ue,Se/H.locationSize,se,ve,Se*V,Se/H.locationSize*ue*V,ce)}}else if(k!==void 0){const ve=k[K];if(ve!==void 0)switch(ve.length){case 2:n.vertexAttrib2fv(H.location,ve);break;case 3:n.vertexAttrib3fv(H.location,ve);break;case 4:n.vertexAttrib4fv(H.location,ve);break;default:n.vertexAttrib1fv(H.location,ve)}}}}S()}function D(){P();for(const v in i){const U=i[v];for(const T in U){const I=U[T];for(const O in I)u(I[O].object),delete I[O];delete U[T]}delete i[v]}}function L(v){if(i[v.id]===void 0)return;const U=i[v.id];for(const T in U){const I=U[T];for(const O in I)u(I[O].object),delete I[O];delete U[T]}delete i[v.id]}function R(v){for(const U in i){const T=i[U];if(T[v.id]===void 0)continue;const I=T[v.id];for(const O in I)u(I[O].object),delete I[O];delete T[v.id]}}function P(){E(),o=!0,s!==r&&(s=r,c(s.object))}function E(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:P,resetDefaultState:E,dispose:D,releaseStatesOfGeometry:L,releaseStatesOfProgram:R,initAttributes:_,enableAttribute:p,disableUnusedAttributes:S}}function eE(n,e,t){let i;function r(c){i=c}function s(c,u){n.drawArrays(i,c,u),t.update(u,i,1)}function o(c,u,f){f!==0&&(n.drawArraysInstanced(i,c,u,f),t.update(u,i,f))}function a(c,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,u,0,f);let m=0;for(let g=0;g<f;g++)m+=u[g];t.update(m,i,1)}function l(c,u,f,d){if(f===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<c.length;g++)o(c[g],u[g],d[g]);else{m.multiDrawArraysInstancedWEBGL(i,c,0,u,0,d,0,f);let g=0;for(let _=0;_<f;_++)g+=u[_]*d[_];t.update(g,i,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function tE(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const R=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(R){return!(R!==Dn&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){const P=R===uo&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(R!==Si&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==vi&&!P)}function l(R){if(R==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const f=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),m=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),h=n.getParameter(n.MAX_VERTEX_ATTRIBS),S=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),D=g>0,L=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reverseDepthBuffer:d,maxTextures:m,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:p,maxAttributes:h,maxVertexUniforms:S,maxVaryings:y,maxFragmentUniforms:M,vertexTextures:D,maxSamples:L}}function nE(n){const e=this;let t=null,i=0,r=!1,s=!1;const o=new ar,a=new Ke,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){const m=f.length!==0||d||i!==0||r;return r=d,i=f.length,m},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,d){t=u(f,d,0)},this.setState=function(f,d,m){const g=f.clippingPlanes,_=f.clipIntersection,p=f.clipShadows,h=n.get(f);if(!r||g===null||g.length===0||s&&!p)s?u(null):c();else{const S=s?0:i,y=S*4;let M=h.clippingState||null;l.value=M,M=u(g,d,y,m);for(let D=0;D!==y;++D)M[D]=t[D];h.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(f,d,m,g){const _=f!==null?f.length:0;let p=null;if(_!==0){if(p=l.value,g!==!0||p===null){const h=m+_*4,S=d.matrixWorldInverse;a.getNormalMatrix(S),(p===null||p.length<h)&&(p=new Float32Array(h));for(let y=0,M=m;y!==_;++y,M+=4)o.copy(f[y]).applyMatrix4(S,a),o.normal.toArray(p,M),p[M+3]=o.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,p}}function iE(n){let e=new WeakMap;function t(o,a){return a===_c?o.mapping=rs:a===vc&&(o.mapping=ss),o}function i(o){if(o&&o.isTexture){const a=o.mapping;if(a===_c||a===vc)if(e.has(o)){const l=e.get(o).texture;return t(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new Jx(l.height);return c.fromEquirectangularTexture(n,o),e.set(o,c),o.addEventListener("dispose",r),t(c.texture,o.mapping)}else return null}}return o}function r(o){const a=o.target;a.removeEventListener("dispose",r);const l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}const Zr=4,xd=[.125,.215,.35,.446,.526,.582],hr=20,kl=new nm,yd=new Qe;let zl=null,Hl=0,Vl=0,Gl=!1;const lr=(1+Math.sqrt(5))/2,Xr=1/lr,Md=[new Z(-lr,Xr,0),new Z(lr,Xr,0),new Z(-Xr,0,lr),new Z(Xr,0,lr),new Z(0,lr,-Xr),new Z(0,lr,Xr),new Z(-1,1,-1),new Z(1,1,-1),new Z(-1,1,1),new Z(1,1,1)];class Sd{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100){zl=this._renderer.getRenderTarget(),Hl=this._renderer.getActiveCubeFace(),Vl=this._renderer.getActiveMipmapLevel(),Gl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,i,r,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Td(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=bd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(zl,Hl,Vl),this._renderer.xr.enabled=Gl,e.scissorTest=!1,jo(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===rs||e.mapping===ss?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),zl=this._renderer.getRenderTarget(),Hl=this._renderer.getActiveCubeFace(),Vl=this._renderer.getActiveMipmapLevel(),Gl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Ln,minFilter:Ln,generateMipmaps:!1,type:uo,format:Dn,colorSpace:ls,depthBuffer:!1},r=Ed(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ed(e,t,i);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=rE(s)),this._blurMaterial=sE(s,e,t)}return r}_compileMaterial(e){const t=new Vt(this._lodPlanes[0],e);this._renderer.compile(t,kl)}_sceneToCubeUV(e,t,i,r){const a=new An(90,1,t,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(yd),u.toneMapping=Vi,u.autoClear=!1;const m=new dr({name:"PMREM.Background",side:hn,depthWrite:!1,depthTest:!1}),g=new Vt(new go,m);let _=!1;const p=e.background;p?p.isColor&&(m.color.copy(p),e.background=null,_=!0):(m.color.copy(yd),_=!0);for(let h=0;h<6;h++){const S=h%3;S===0?(a.up.set(0,l[h],0),a.lookAt(c[h],0,0)):S===1?(a.up.set(0,0,l[h]),a.lookAt(0,c[h],0)):(a.up.set(0,l[h],0),a.lookAt(0,0,c[h]));const y=this._cubeSize;jo(r,S*y,h>2?y:0,y,y),u.setRenderTarget(r),_&&u.render(g,a),u.render(e,a)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=d,u.autoClear=f,e.background=p}_textureToCubeUV(e,t){const i=this._renderer,r=e.mapping===rs||e.mapping===ss;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Td()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=bd());const s=r?this._cubemapMaterial:this._equirectMaterial,o=new Vt(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;const l=this._cubeSize;jo(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(o,kl)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const r=this._lodPlanes.length;for(let s=1;s<r;s++){const o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Md[(r-s-1)%Md.length];this._blur(e,s-1,s,o,a)}t.autoClear=i}_blur(e,t,i,r,s){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,r,"latitudinal",s),this._halfBlur(o,e,i,i,r,"longitudinal",s)}_halfBlur(e,t,i,r,s,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,f=new Vt(this._lodPlanes[r],c),d=c.uniforms,m=this._sizeLods[i]-1,g=isFinite(s)?Math.PI/(2*m):2*Math.PI/(2*hr-1),_=s/g,p=isFinite(s)?1+Math.floor(u*_):hr;p>hr&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${hr}`);const h=[];let S=0;for(let R=0;R<hr;++R){const P=R/_,E=Math.exp(-P*P/2);h.push(E),R===0?S+=E:R<p&&(S+=2*E)}for(let R=0;R<h.length;R++)h[R]=h[R]/S;d.envMap.value=e.texture,d.samples.value=p,d.weights.value=h,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:y}=this;d.dTheta.value=g,d.mipInt.value=y-i;const M=this._sizeLods[r],D=3*M*(r>y-Zr?r-y+Zr:0),L=4*(this._cubeSize-M);jo(t,D,L,3*M,2*M),l.setRenderTarget(t),l.render(f,kl)}}function rE(n){const e=[],t=[],i=[];let r=n;const s=n-Zr+1+xd.length;for(let o=0;o<s;o++){const a=Math.pow(2,r);t.push(a);let l=1/a;o>n-Zr?l=xd[o-n+Zr-1]:o===0&&(l=0),i.push(l);const c=1/(a-2),u=-c,f=1+c,d=[u,u,f,u,f,f,u,u,f,f,u,f],m=6,g=6,_=3,p=2,h=1,S=new Float32Array(_*g*m),y=new Float32Array(p*g*m),M=new Float32Array(h*g*m);for(let L=0;L<m;L++){const R=L%3*2/3-1,P=L>2?0:-1,E=[R,P,0,R+2/3,P,0,R+2/3,P+1,0,R,P,0,R+2/3,P+1,0,R,P+1,0];S.set(E,_*g*L),y.set(d,p*g*L);const v=[L,L,L,L,L,L];M.set(v,h*g*L)}const D=new Sn;D.setAttribute("position",new un(S,_)),D.setAttribute("uv",new un(y,p)),D.setAttribute("faceIndex",new un(M,h)),e.push(D),r>Zr&&r--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Ed(n,e,t){const i=new Tr(n,e,t);return i.texture.mapping=Ka,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function jo(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function sE(n,e,t){const i=new Float32Array(hr),r=new Z(0,1,0);return new On({name:"SphericalGaussianBlur",defines:{n:hr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Lu(),fragmentShader:`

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
		`,blending:Hi,depthTest:!1,depthWrite:!1})}function bd(){return new On({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Lu(),fragmentShader:`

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
		`,blending:Hi,depthTest:!1,depthWrite:!1})}function Td(){return new On({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Lu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Hi,depthTest:!1,depthWrite:!1})}function Lu(){return`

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
	`}function oE(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){const l=a.mapping,c=l===_c||l===vc,u=l===rs||l===ss;if(c||u){let f=e.get(a);const d=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new Sd(n)),f=c?t.fromEquirectangular(a,f):t.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),f.texture;if(f!==void 0)return f.texture;{const m=a.image;return c&&m&&m.height>0||u&&m&&r(m)?(t===null&&(t=new Sd(n)),f=c?t.fromEquirectangular(a):t.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),a.addEventListener("dispose",s),f.texture):null}}}return a}function r(a){let l=0;const c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function s(a){const l=a.target;l.removeEventListener("dispose",s);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function aE(n){const e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const r=t(i);return r===null&&Yr("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function lE(n,e,t,i){const r={},s=new WeakMap;function o(f){const d=f.target;d.index!==null&&e.remove(d.index);for(const g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete r[d.id];const m=s.get(d);m&&(e.remove(m),s.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(f,d){return r[d.id]===!0||(d.addEventListener("dispose",o),r[d.id]=!0,t.memory.geometries++),d}function l(f){const d=f.attributes;for(const m in d)e.update(d[m],n.ARRAY_BUFFER)}function c(f){const d=[],m=f.index,g=f.attributes.position;let _=0;if(m!==null){const S=m.array;_=m.version;for(let y=0,M=S.length;y<M;y+=3){const D=S[y+0],L=S[y+1],R=S[y+2];d.push(D,L,L,R,R,D)}}else if(g!==void 0){const S=g.array;_=g.version;for(let y=0,M=S.length/3-1;y<M;y+=3){const D=y+0,L=y+1,R=y+2;d.push(D,L,L,R,R,D)}}else return;const p=new(Wp(d)?Kp:Yp)(d,1);p.version=_;const h=s.get(f);h&&e.remove(h),s.set(f,p)}function u(f){const d=s.get(f);if(d){const m=f.index;m!==null&&d.version<m.version&&c(f)}else c(f);return s.get(f)}return{get:a,update:l,getWireframeAttribute:u}}function cE(n,e,t){let i;function r(d){i=d}let s,o;function a(d){s=d.type,o=d.bytesPerElement}function l(d,m){n.drawElements(i,m,s,d*o),t.update(m,i,1)}function c(d,m,g){g!==0&&(n.drawElementsInstanced(i,m,s,d*o,g),t.update(m,i,g))}function u(d,m,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,m,0,s,d,0,g);let p=0;for(let h=0;h<g;h++)p+=m[h];t.update(p,i,1)}function f(d,m,g,_){if(g===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let h=0;h<d.length;h++)c(d[h]/o,m[h],_[h]);else{p.multiDrawElementsInstancedWEBGL(i,m,0,s,d,0,_,0,g);let h=0;for(let S=0;S<g;S++)h+=m[S]*_[S];t.update(h,i,1)}}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=f}function uE(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(s/3);break;case n.LINES:t.lines+=a*(s/2);break;case n.LINE_STRIP:t.lines+=a*(s-1);break;case n.LINE_LOOP:t.lines+=a*s;break;case n.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function fE(n,e,t){const i=new WeakMap,r=new At;function s(o,a,l){const c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0;let d=i.get(a);if(d===void 0||d.count!==f){let E=function(){R.dispose(),i.delete(a),a.removeEventListener("dispose",E)};d!==void 0&&d.texture.dispose();const m=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],h=a.morphAttributes.normal||[],S=a.morphAttributes.color||[];let y=0;m===!0&&(y=1),g===!0&&(y=2),_===!0&&(y=3);let M=a.attributes.position.count*y,D=1;M>e.maxTextureSize&&(D=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);const L=new Float32Array(M*D*4*f),R=new Xp(L,M,D,f);R.type=vi,R.needsUpdate=!0;const P=y*4;for(let v=0;v<f;v++){const U=p[v],T=h[v],I=S[v],O=M*D*4*v;for(let G=0;G<U.count;G++){const k=G*P;m===!0&&(r.fromBufferAttribute(U,G),L[O+k+0]=r.x,L[O+k+1]=r.y,L[O+k+2]=r.z,L[O+k+3]=0),g===!0&&(r.fromBufferAttribute(T,G),L[O+k+4]=r.x,L[O+k+5]=r.y,L[O+k+6]=r.z,L[O+k+7]=0),_===!0&&(r.fromBufferAttribute(I,G),L[O+k+8]=r.x,L[O+k+9]=r.y,L[O+k+10]=r.z,L[O+k+11]=I.itemSize===4?r.w:1)}}d={count:f,texture:R,size:new pt(M,D)},i.set(a,d),a.addEventListener("dispose",E)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let m=0;for(let _=0;_<c.length;_++)m+=c[_];const g=a.morphTargetsRelative?1:1-m;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:s}}function dE(n,e,t,i){let r=new WeakMap;function s(l){const c=i.render.frame,u=l.geometry,f=e.get(l,u);if(r.get(f)!==c&&(e.update(f),r.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),r.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;r.get(d)!==c&&(d.update(),r.set(d,c))}return f}function o(){r=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:o}}const rm=new jt,wd=new tm(1,1),sm=new Xp,om=new Nx,am=new Jp,Ad=[],Cd=[],Rd=new Float32Array(16),Pd=new Float32Array(9),Ld=new Float32Array(4);function ms(n,e,t){const i=n[0];if(i<=0||i>0)return n;const r=e*t;let s=Ad[r];if(s===void 0&&(s=new Float32Array(r),Ad[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(s,a)}return s}function Bt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function kt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Za(n,e){let t=Cd[e];t===void 0&&(t=new Int32Array(e),Cd[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function hE(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function pE(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bt(t,e))return;n.uniform2fv(this.addr,e),kt(t,e)}}function mE(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Bt(t,e))return;n.uniform3fv(this.addr,e),kt(t,e)}}function gE(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bt(t,e))return;n.uniform4fv(this.addr,e),kt(t,e)}}function _E(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Bt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),kt(t,e)}else{if(Bt(t,i))return;Ld.set(i),n.uniformMatrix2fv(this.addr,!1,Ld),kt(t,i)}}function vE(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Bt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),kt(t,e)}else{if(Bt(t,i))return;Pd.set(i),n.uniformMatrix3fv(this.addr,!1,Pd),kt(t,i)}}function xE(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Bt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),kt(t,e)}else{if(Bt(t,i))return;Rd.set(i),n.uniformMatrix4fv(this.addr,!1,Rd),kt(t,i)}}function yE(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function ME(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bt(t,e))return;n.uniform2iv(this.addr,e),kt(t,e)}}function SE(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Bt(t,e))return;n.uniform3iv(this.addr,e),kt(t,e)}}function EE(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bt(t,e))return;n.uniform4iv(this.addr,e),kt(t,e)}}function bE(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function TE(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bt(t,e))return;n.uniform2uiv(this.addr,e),kt(t,e)}}function wE(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Bt(t,e))return;n.uniform3uiv(this.addr,e),kt(t,e)}}function AE(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bt(t,e))return;n.uniform4uiv(this.addr,e),kt(t,e)}}function CE(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(wd.compareFunction=Gp,s=wd):s=rm,t.setTexture2D(e||s,r)}function RE(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||om,r)}function PE(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||am,r)}function LE(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||sm,r)}function DE(n){switch(n){case 5126:return hE;case 35664:return pE;case 35665:return mE;case 35666:return gE;case 35674:return _E;case 35675:return vE;case 35676:return xE;case 5124:case 35670:return yE;case 35667:case 35671:return ME;case 35668:case 35672:return SE;case 35669:case 35673:return EE;case 5125:return bE;case 36294:return TE;case 36295:return wE;case 36296:return AE;case 35678:case 36198:case 36298:case 36306:case 35682:return CE;case 35679:case 36299:case 36307:return RE;case 35680:case 36300:case 36308:case 36293:return PE;case 36289:case 36303:case 36311:case 36292:return LE}}function UE(n,e){n.uniform1fv(this.addr,e)}function IE(n,e){const t=ms(e,this.size,2);n.uniform2fv(this.addr,t)}function NE(n,e){const t=ms(e,this.size,3);n.uniform3fv(this.addr,t)}function FE(n,e){const t=ms(e,this.size,4);n.uniform4fv(this.addr,t)}function OE(n,e){const t=ms(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function BE(n,e){const t=ms(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function kE(n,e){const t=ms(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function zE(n,e){n.uniform1iv(this.addr,e)}function HE(n,e){n.uniform2iv(this.addr,e)}function VE(n,e){n.uniform3iv(this.addr,e)}function GE(n,e){n.uniform4iv(this.addr,e)}function WE(n,e){n.uniform1uiv(this.addr,e)}function $E(n,e){n.uniform2uiv(this.addr,e)}function XE(n,e){n.uniform3uiv(this.addr,e)}function qE(n,e){n.uniform4uiv(this.addr,e)}function YE(n,e,t){const i=this.cache,r=e.length,s=Za(t,r);Bt(i,s)||(n.uniform1iv(this.addr,s),kt(i,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||rm,s[o])}function KE(n,e,t){const i=this.cache,r=e.length,s=Za(t,r);Bt(i,s)||(n.uniform1iv(this.addr,s),kt(i,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||om,s[o])}function jE(n,e,t){const i=this.cache,r=e.length,s=Za(t,r);Bt(i,s)||(n.uniform1iv(this.addr,s),kt(i,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||am,s[o])}function ZE(n,e,t){const i=this.cache,r=e.length,s=Za(t,r);Bt(i,s)||(n.uniform1iv(this.addr,s),kt(i,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||sm,s[o])}function JE(n){switch(n){case 5126:return UE;case 35664:return IE;case 35665:return NE;case 35666:return FE;case 35674:return OE;case 35675:return BE;case 35676:return kE;case 5124:case 35670:return zE;case 35667:case 35671:return HE;case 35668:case 35672:return VE;case 35669:case 35673:return GE;case 5125:return WE;case 36294:return $E;case 36295:return XE;case 36296:return qE;case 35678:case 36198:case 36298:case 36306:case 35682:return YE;case 35679:case 36299:case 36307:return KE;case 35680:case 36300:case 36308:case 36293:return jE;case 36289:case 36303:case 36311:case 36292:return ZE}}class QE{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=DE(t.type)}}class eb{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=JE(t.type)}}class tb{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(e,t[a.id],i)}}}const Wl=/(\w+)(\])?(\[|\.)?/g;function Dd(n,e){n.seq.push(e),n.map[e.id]=e}function nb(n,e,t){const i=n.name,r=i.length;for(Wl.lastIndex=0;;){const s=Wl.exec(i),o=Wl.lastIndex;let a=s[1];const l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){Dd(t,c===void 0?new QE(a,n,e):new eb(a,n,e));break}else{let f=t.map[a];f===void 0&&(f=new tb(a),Dd(t,f)),t=f}}}class oa{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);nb(s,o,this)}}setValue(e,t,i,r){const s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){const r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,o=t.length;s!==o;++s){const a=t[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){const i=[];for(let r=0,s=e.length;r!==s;++r){const o=e[r];o.id in t&&i.push(o)}return i}}function Ud(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const ib=37297;let rb=0;function sb(n,e){const t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){const a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}const Id=new Ke;function ob(n){ot._getMatrix(Id,ot.workingColorSpace,n);const e=`mat3( ${Id.elements.map(t=>t.toFixed(4))} )`;switch(ot.getTransfer(n)){case Ea:return[e,"LinearTransferOETF"];case ht:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Nd(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),r=n.getShaderInfoLog(e).trim();if(i&&r==="")return"";const s=/ERROR: 0:(\d+)/.exec(r);if(s){const o=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+sb(n.getShaderSource(e),o)}else return r}function ab(n,e){const t=ob(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function lb(n,e){let t;switch(e){case ox:t="Linear";break;case ax:t="Reinhard";break;case lx:t="Cineon";break;case cx:t="ACESFilmic";break;case fx:t="AgX";break;case dx:t="Neutral";break;case ux:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Zo=new Z;function cb(){ot.getLuminanceCoefficients(Zo);const n=Zo.x.toFixed(4),e=Zo.y.toFixed(4),t=Zo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ub(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ds).join(`
`)}function fb(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function db(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=n.getActiveAttrib(e,r),o=s.name;let a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function Ds(n){return n!==""}function Fd(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Od(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const hb=/^[ \t]*#include +<([\w\d./]+)>/gm;function Kc(n){return n.replace(hb,mb)}const pb=new Map;function mb(n,e){let t=je[e];if(t===void 0){const i=pb.get(e);if(i!==void 0)t=je[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Kc(t)}const gb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Bd(n){return n.replace(gb,_b)}function _b(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function kd(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function vb(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Pp?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===k0?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===di&&(e="SHADOWMAP_TYPE_VSM"),e}function xb(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case rs:case ss:e="ENVMAP_TYPE_CUBE";break;case Ka:e="ENVMAP_TYPE_CUBE_UV";break}return e}function yb(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case ss:e="ENVMAP_MODE_REFRACTION";break}return e}function Mb(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Lp:e="ENVMAP_BLENDING_MULTIPLY";break;case rx:e="ENVMAP_BLENDING_MIX";break;case sx:e="ENVMAP_BLENDING_ADD";break}return e}function Sb(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function Eb(n,e,t,i){const r=n.getContext(),s=t.defines;let o=t.vertexShader,a=t.fragmentShader;const l=vb(t),c=xb(t),u=yb(t),f=Mb(t),d=Sb(t),m=ub(t),g=fb(s),_=r.createProgram();let p,h,S=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ds).join(`
`),p.length>0&&(p+=`
`),h=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ds).join(`
`),h.length>0&&(h+=`
`)):(p=[kd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ds).join(`
`),h=[kd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Vi?"#define TONE_MAPPING":"",t.toneMapping!==Vi?je.tonemapping_pars_fragment:"",t.toneMapping!==Vi?lb("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",je.colorspace_pars_fragment,ab("linearToOutputTexel",t.outputColorSpace),cb(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ds).join(`
`)),o=Kc(o),o=Fd(o,t),o=Od(o,t),a=Kc(a),a=Fd(a,t),a=Od(a,t),o=Bd(o),a=Bd(a),t.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,p=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,h=["#define varying in",t.glslVersion===Vf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Vf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+h);const y=S+p+o,M=S+h+a,D=Ud(r,r.VERTEX_SHADER,y),L=Ud(r,r.FRAGMENT_SHADER,M);r.attachShader(_,D),r.attachShader(_,L),t.index0AttributeName!==void 0?r.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(_,0,"position"),r.linkProgram(_);function R(U){if(n.debug.checkShaderErrors){const T=r.getProgramInfoLog(_).trim(),I=r.getShaderInfoLog(D).trim(),O=r.getShaderInfoLog(L).trim();let G=!0,k=!0;if(r.getProgramParameter(_,r.LINK_STATUS)===!1)if(G=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,_,D,L);else{const K=Nd(r,D,"vertex"),H=Nd(r,L,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(_,r.VALIDATE_STATUS)+`

Material Name: `+U.name+`
Material Type: `+U.type+`

Program Info Log: `+T+`
`+K+`
`+H)}else T!==""?console.warn("THREE.WebGLProgram: Program Info Log:",T):(I===""||O==="")&&(k=!1);k&&(U.diagnostics={runnable:G,programLog:T,vertexShader:{log:I,prefix:p},fragmentShader:{log:O,prefix:h}})}r.deleteShader(D),r.deleteShader(L),P=new oa(r,_),E=db(r,_)}let P;this.getUniforms=function(){return P===void 0&&R(this),P};let E;this.getAttributes=function(){return E===void 0&&R(this),E};let v=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=r.getProgramParameter(_,ib)),v},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=rb++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=D,this.fragmentShader=L,this}let bb=0;class Tb{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new wb(e),t.set(e,i)),i}}class wb{constructor(e){this.id=bb++,this.code=e,this.usedTimes=0}}function Ab(n,e,t,i,r,s,o){const a=new Cu,l=new Tb,c=new Set,u=[],f=r.logarithmicDepthBuffer,d=r.vertexTextures;let m=r.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(E){return c.add(E),E===0?"uv":`uv${E}`}function p(E,v,U,T,I){const O=T.fog,G=I.geometry,k=E.isMeshStandardMaterial?T.environment:null,K=(E.isMeshStandardMaterial?t:e).get(E.envMap||k),H=K&&K.mapping===Ka?K.image.height:null,me=g[E.type];E.precision!==null&&(m=r.getMaxPrecision(E.precision),m!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",m,"instead."));const ve=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,Se=ve!==void 0?ve.length:0;let Fe=0;G.morphAttributes.position!==void 0&&(Fe=1),G.morphAttributes.normal!==void 0&&(Fe=2),G.morphAttributes.color!==void 0&&(Fe=3);let Ve,se,V,ce;if(me){const ft=Qn[me];Ve=ft.vertexShader,se=ft.fragmentShader}else Ve=E.vertexShader,se=E.fragmentShader,l.update(E),V=l.getVertexShaderID(E),ce=l.getFragmentShaderID(E);const ue=n.getRenderTarget(),Y=n.state.buffers.depth.getReversed(),ie=I.isInstancedMesh===!0,de=I.isBatchedMesh===!0,A=!!E.map,F=!!E.matcap,$=!!K,C=!!E.aoMap,ae=!!E.lightMap,Q=!!E.bumpMap,le=!!E.normalMap,ne=!!E.displacementMap,fe=!!E.emissiveMap,q=!!E.metalnessMap,w=!!E.roughnessMap,x=E.anisotropy>0,B=E.clearcoat>0,j=E.dispersion>0,re=E.iridescence>0,te=E.sheen>0,xe=E.transmission>0,ge=x&&!!E.anisotropyMap,Me=B&&!!E.clearcoatMap,Ge=B&&!!E.clearcoatNormalMap,pe=B&&!!E.clearcoatRoughnessMap,Te=re&&!!E.iridescenceMap,Be=re&&!!E.iridescenceThicknessMap,Ie=te&&!!E.sheenColorMap,be=te&&!!E.sheenRoughnessMap,Je=!!E.specularMap,Xe=!!E.specularColorMap,_t=!!E.specularIntensityMap,z=xe&&!!E.transmissionMap,we=xe&&!!E.thicknessMap,oe=!!E.gradientMap,he=!!E.alphaMap,Le=E.alphaTest>0,Re=!!E.alphaHash,Ye=!!E.extensions;let bt=Vi;E.toneMapped&&(ue===null||ue.isXRRenderTarget===!0)&&(bt=n.toneMapping);const $t={shaderID:me,shaderType:E.type,shaderName:E.name,vertexShader:Ve,fragmentShader:se,defines:E.defines,customVertexShaderID:V,customFragmentShaderID:ce,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:m,batching:de,batchingColor:de&&I._colorsTexture!==null,instancing:ie,instancingColor:ie&&I.instanceColor!==null,instancingMorph:ie&&I.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ue===null?n.outputColorSpace:ue.isXRRenderTarget===!0?ue.texture.colorSpace:ls,alphaToCoverage:!!E.alphaToCoverage,map:A,matcap:F,envMap:$,envMapMode:$&&K.mapping,envMapCubeUVHeight:H,aoMap:C,lightMap:ae,bumpMap:Q,normalMap:le,displacementMap:d&&ne,emissiveMap:fe,normalMapObjectSpace:le&&E.normalMapType===_x,normalMapTangentSpace:le&&E.normalMapType===gx,metalnessMap:q,roughnessMap:w,anisotropy:x,anisotropyMap:ge,clearcoat:B,clearcoatMap:Me,clearcoatNormalMap:Ge,clearcoatRoughnessMap:pe,dispersion:j,iridescence:re,iridescenceMap:Te,iridescenceThicknessMap:Be,sheen:te,sheenColorMap:Ie,sheenRoughnessMap:be,specularMap:Je,specularColorMap:Xe,specularIntensityMap:_t,transmission:xe,transmissionMap:z,thicknessMap:we,gradientMap:oe,opaque:E.transparent===!1&&E.blending===Jr&&E.alphaToCoverage===!1,alphaMap:he,alphaTest:Le,alphaHash:Re,combine:E.combine,mapUv:A&&_(E.map.channel),aoMapUv:C&&_(E.aoMap.channel),lightMapUv:ae&&_(E.lightMap.channel),bumpMapUv:Q&&_(E.bumpMap.channel),normalMapUv:le&&_(E.normalMap.channel),displacementMapUv:ne&&_(E.displacementMap.channel),emissiveMapUv:fe&&_(E.emissiveMap.channel),metalnessMapUv:q&&_(E.metalnessMap.channel),roughnessMapUv:w&&_(E.roughnessMap.channel),anisotropyMapUv:ge&&_(E.anisotropyMap.channel),clearcoatMapUv:Me&&_(E.clearcoatMap.channel),clearcoatNormalMapUv:Ge&&_(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:pe&&_(E.clearcoatRoughnessMap.channel),iridescenceMapUv:Te&&_(E.iridescenceMap.channel),iridescenceThicknessMapUv:Be&&_(E.iridescenceThicknessMap.channel),sheenColorMapUv:Ie&&_(E.sheenColorMap.channel),sheenRoughnessMapUv:be&&_(E.sheenRoughnessMap.channel),specularMapUv:Je&&_(E.specularMap.channel),specularColorMapUv:Xe&&_(E.specularColorMap.channel),specularIntensityMapUv:_t&&_(E.specularIntensityMap.channel),transmissionMapUv:z&&_(E.transmissionMap.channel),thicknessMapUv:we&&_(E.thicknessMap.channel),alphaMapUv:he&&_(E.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(le||x),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!G.attributes.uv&&(A||he),fog:!!O,useFog:E.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:E.flatShading===!0,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:Y,skinning:I.isSkinnedMesh===!0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:Se,morphTextureStride:Fe,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:E.dithering,shadowMapEnabled:n.shadowMap.enabled&&U.length>0,shadowMapType:n.shadowMap.type,toneMapping:bt,decodeVideoTexture:A&&E.map.isVideoTexture===!0&&ot.getTransfer(E.map.colorSpace)===ht,decodeVideoTextureEmissive:fe&&E.emissiveMap.isVideoTexture===!0&&ot.getTransfer(E.emissiveMap.colorSpace)===ht,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===cn,flipSided:E.side===hn,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:Ye&&E.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ye&&E.extensions.multiDraw===!0||de)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return $t.vertexUv1s=c.has(1),$t.vertexUv2s=c.has(2),$t.vertexUv3s=c.has(3),c.clear(),$t}function h(E){const v=[];if(E.shaderID?v.push(E.shaderID):(v.push(E.customVertexShaderID),v.push(E.customFragmentShaderID)),E.defines!==void 0)for(const U in E.defines)v.push(U),v.push(E.defines[U]);return E.isRawShaderMaterial===!1&&(S(v,E),y(v,E),v.push(n.outputColorSpace)),v.push(E.customProgramCacheKey),v.join()}function S(E,v){E.push(v.precision),E.push(v.outputColorSpace),E.push(v.envMapMode),E.push(v.envMapCubeUVHeight),E.push(v.mapUv),E.push(v.alphaMapUv),E.push(v.lightMapUv),E.push(v.aoMapUv),E.push(v.bumpMapUv),E.push(v.normalMapUv),E.push(v.displacementMapUv),E.push(v.emissiveMapUv),E.push(v.metalnessMapUv),E.push(v.roughnessMapUv),E.push(v.anisotropyMapUv),E.push(v.clearcoatMapUv),E.push(v.clearcoatNormalMapUv),E.push(v.clearcoatRoughnessMapUv),E.push(v.iridescenceMapUv),E.push(v.iridescenceThicknessMapUv),E.push(v.sheenColorMapUv),E.push(v.sheenRoughnessMapUv),E.push(v.specularMapUv),E.push(v.specularColorMapUv),E.push(v.specularIntensityMapUv),E.push(v.transmissionMapUv),E.push(v.thicknessMapUv),E.push(v.combine),E.push(v.fogExp2),E.push(v.sizeAttenuation),E.push(v.morphTargetsCount),E.push(v.morphAttributeCount),E.push(v.numDirLights),E.push(v.numPointLights),E.push(v.numSpotLights),E.push(v.numSpotLightMaps),E.push(v.numHemiLights),E.push(v.numRectAreaLights),E.push(v.numDirLightShadows),E.push(v.numPointLightShadows),E.push(v.numSpotLightShadows),E.push(v.numSpotLightShadowsWithMaps),E.push(v.numLightProbes),E.push(v.shadowMapType),E.push(v.toneMapping),E.push(v.numClippingPlanes),E.push(v.numClipIntersection),E.push(v.depthPacking)}function y(E,v){a.disableAll(),v.supportsVertexTextures&&a.enable(0),v.instancing&&a.enable(1),v.instancingColor&&a.enable(2),v.instancingMorph&&a.enable(3),v.matcap&&a.enable(4),v.envMap&&a.enable(5),v.normalMapObjectSpace&&a.enable(6),v.normalMapTangentSpace&&a.enable(7),v.clearcoat&&a.enable(8),v.iridescence&&a.enable(9),v.alphaTest&&a.enable(10),v.vertexColors&&a.enable(11),v.vertexAlphas&&a.enable(12),v.vertexUv1s&&a.enable(13),v.vertexUv2s&&a.enable(14),v.vertexUv3s&&a.enable(15),v.vertexTangents&&a.enable(16),v.anisotropy&&a.enable(17),v.alphaHash&&a.enable(18),v.batching&&a.enable(19),v.dispersion&&a.enable(20),v.batchingColor&&a.enable(21),E.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reverseDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),E.push(a.mask)}function M(E){const v=g[E.type];let U;if(v){const T=Qn[v];U=Yx.clone(T.uniforms)}else U=E.uniforms;return U}function D(E,v){let U;for(let T=0,I=u.length;T<I;T++){const O=u[T];if(O.cacheKey===v){U=O,++U.usedTimes;break}}return U===void 0&&(U=new Eb(n,v,E,s),u.push(U)),U}function L(E){if(--E.usedTimes===0){const v=u.indexOf(E);u[v]=u[u.length-1],u.pop(),E.destroy()}}function R(E){l.remove(E)}function P(){l.dispose()}return{getParameters:p,getProgramCacheKey:h,getUniforms:M,acquireProgram:D,releaseProgram:L,releaseShaderCache:R,programs:u,dispose:P}}function Cb(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,l){n.get(o)[a]=l}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function Rb(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function zd(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Hd(){const n=[];let e=0;const t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function o(f,d,m,g,_,p){let h=n[e];return h===void 0?(h={id:f.id,object:f,geometry:d,material:m,groupOrder:g,renderOrder:f.renderOrder,z:_,group:p},n[e]=h):(h.id=f.id,h.object=f,h.geometry=d,h.material=m,h.groupOrder=g,h.renderOrder=f.renderOrder,h.z=_,h.group=p),e++,h}function a(f,d,m,g,_,p){const h=o(f,d,m,g,_,p);m.transmission>0?i.push(h):m.transparent===!0?r.push(h):t.push(h)}function l(f,d,m,g,_,p){const h=o(f,d,m,g,_,p);m.transmission>0?i.unshift(h):m.transparent===!0?r.unshift(h):t.unshift(h)}function c(f,d){t.length>1&&t.sort(f||Rb),i.length>1&&i.sort(d||zd),r.length>1&&r.sort(d||zd)}function u(){for(let f=e,d=n.length;f<d;f++){const m=n[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:a,unshift:l,finish:u,sort:c}}function Pb(){let n=new WeakMap;function e(i,r){const s=n.get(i);let o;return s===void 0?(o=new Hd,n.set(i,[o])):r>=s.length?(o=new Hd,s.push(o)):o=s[r],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function Lb(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new Z,color:new Qe};break;case"SpotLight":t={position:new Z,direction:new Z,color:new Qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new Z,color:new Qe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new Z,skyColor:new Qe,groundColor:new Qe};break;case"RectAreaLight":t={color:new Qe,position:new Z,halfWidth:new Z,halfHeight:new Z};break}return n[e.id]=t,t}}}function Db(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let Ub=0;function Ib(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Nb(n){const e=new Lb,t=Db(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new Z);const r=new Z,s=new Et,o=new Et;function a(c){let u=0,f=0,d=0;for(let E=0;E<9;E++)i.probe[E].set(0,0,0);let m=0,g=0,_=0,p=0,h=0,S=0,y=0,M=0,D=0,L=0,R=0;c.sort(Ib);for(let E=0,v=c.length;E<v;E++){const U=c[E],T=U.color,I=U.intensity,O=U.distance,G=U.shadow&&U.shadow.map?U.shadow.map.texture:null;if(U.isAmbientLight)u+=T.r*I,f+=T.g*I,d+=T.b*I;else if(U.isLightProbe){for(let k=0;k<9;k++)i.probe[k].addScaledVector(U.sh.coefficients[k],I);R++}else if(U.isDirectionalLight){const k=e.get(U);if(k.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){const K=U.shadow,H=t.get(U);H.shadowIntensity=K.intensity,H.shadowBias=K.bias,H.shadowNormalBias=K.normalBias,H.shadowRadius=K.radius,H.shadowMapSize=K.mapSize,i.directionalShadow[m]=H,i.directionalShadowMap[m]=G,i.directionalShadowMatrix[m]=U.shadow.matrix,S++}i.directional[m]=k,m++}else if(U.isSpotLight){const k=e.get(U);k.position.setFromMatrixPosition(U.matrixWorld),k.color.copy(T).multiplyScalar(I),k.distance=O,k.coneCos=Math.cos(U.angle),k.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),k.decay=U.decay,i.spot[_]=k;const K=U.shadow;if(U.map&&(i.spotLightMap[D]=U.map,D++,K.updateMatrices(U),U.castShadow&&L++),i.spotLightMatrix[_]=K.matrix,U.castShadow){const H=t.get(U);H.shadowIntensity=K.intensity,H.shadowBias=K.bias,H.shadowNormalBias=K.normalBias,H.shadowRadius=K.radius,H.shadowMapSize=K.mapSize,i.spotShadow[_]=H,i.spotShadowMap[_]=G,M++}_++}else if(U.isRectAreaLight){const k=e.get(U);k.color.copy(T).multiplyScalar(I),k.halfWidth.set(U.width*.5,0,0),k.halfHeight.set(0,U.height*.5,0),i.rectArea[p]=k,p++}else if(U.isPointLight){const k=e.get(U);if(k.color.copy(U.color).multiplyScalar(U.intensity),k.distance=U.distance,k.decay=U.decay,U.castShadow){const K=U.shadow,H=t.get(U);H.shadowIntensity=K.intensity,H.shadowBias=K.bias,H.shadowNormalBias=K.normalBias,H.shadowRadius=K.radius,H.shadowMapSize=K.mapSize,H.shadowCameraNear=K.camera.near,H.shadowCameraFar=K.camera.far,i.pointShadow[g]=H,i.pointShadowMap[g]=G,i.pointShadowMatrix[g]=U.shadow.matrix,y++}i.point[g]=k,g++}else if(U.isHemisphereLight){const k=e.get(U);k.skyColor.copy(U.color).multiplyScalar(I),k.groundColor.copy(U.groundColor).multiplyScalar(I),i.hemi[h]=k,h++}}p>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ee.LTC_FLOAT_1,i.rectAreaLTC2=Ee.LTC_FLOAT_2):(i.rectAreaLTC1=Ee.LTC_HALF_1,i.rectAreaLTC2=Ee.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=f,i.ambient[2]=d;const P=i.hash;(P.directionalLength!==m||P.pointLength!==g||P.spotLength!==_||P.rectAreaLength!==p||P.hemiLength!==h||P.numDirectionalShadows!==S||P.numPointShadows!==y||P.numSpotShadows!==M||P.numSpotMaps!==D||P.numLightProbes!==R)&&(i.directional.length=m,i.spot.length=_,i.rectArea.length=p,i.point.length=g,i.hemi.length=h,i.directionalShadow.length=S,i.directionalShadowMap.length=S,i.pointShadow.length=y,i.pointShadowMap.length=y,i.spotShadow.length=M,i.spotShadowMap.length=M,i.directionalShadowMatrix.length=S,i.pointShadowMatrix.length=y,i.spotLightMatrix.length=M+D-L,i.spotLightMap.length=D,i.numSpotLightShadowsWithMaps=L,i.numLightProbes=R,P.directionalLength=m,P.pointLength=g,P.spotLength=_,P.rectAreaLength=p,P.hemiLength=h,P.numDirectionalShadows=S,P.numPointShadows=y,P.numSpotShadows=M,P.numSpotMaps=D,P.numLightProbes=R,i.version=Ub++)}function l(c,u){let f=0,d=0,m=0,g=0,_=0;const p=u.matrixWorldInverse;for(let h=0,S=c.length;h<S;h++){const y=c[h];if(y.isDirectionalLight){const M=i.directional[f];M.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),M.direction.sub(r),M.direction.transformDirection(p),f++}else if(y.isSpotLight){const M=i.spot[m];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(p),M.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),M.direction.sub(r),M.direction.transformDirection(p),m++}else if(y.isRectAreaLight){const M=i.rectArea[g];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(p),o.identity(),s.copy(y.matrixWorld),s.premultiply(p),o.extractRotation(s),M.halfWidth.set(y.width*.5,0,0),M.halfHeight.set(0,y.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),g++}else if(y.isPointLight){const M=i.point[d];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(p),d++}else if(y.isHemisphereLight){const M=i.hemi[_];M.direction.setFromMatrixPosition(y.matrixWorld),M.direction.transformDirection(p),_++}}}return{setup:a,setupView:l,state:i}}function Vd(n){const e=new Nb(n),t=[],i=[];function r(u){c.camera=u,t.length=0,i.length=0}function s(u){t.push(u)}function o(u){i.push(u)}function a(){e.setup(t)}function l(u){e.setupView(t,u)}const c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function Fb(n){let e=new WeakMap;function t(r,s=0){const o=e.get(r);let a;return o===void 0?(a=new Vd(n),e.set(r,[a])):s>=o.length?(a=new Vd(n),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:t,dispose:i}}const Ob=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Bb=`uniform sampler2D shadow_pass;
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
}`;function kb(n,e,t){let i=new Qp;const r=new pt,s=new pt,o=new At,a=new ay({depthPacking:mx}),l=new ly,c={},u=t.maxTextureSize,f={[Xi]:hn,[hn]:Xi,[cn]:cn},d=new On({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pt},radius:{value:4}},vertexShader:Ob,fragmentShader:Bb}),m=d.clone();m.defines.HORIZONTAL_PASS=1;const g=new Sn;g.setAttribute("position",new un(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new Vt(g,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Pp;let h=this.type;this.render=function(L,R,P){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||L.length===0)return;const E=n.getRenderTarget(),v=n.getActiveCubeFace(),U=n.getActiveMipmapLevel(),T=n.state;T.setBlending(Hi),T.buffers.color.setClear(1,1,1,1),T.buffers.depth.setTest(!0),T.setScissorTest(!1);const I=h!==di&&this.type===di,O=h===di&&this.type!==di;for(let G=0,k=L.length;G<k;G++){const K=L[G],H=K.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",K,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;r.copy(H.mapSize);const me=H.getFrameExtents();if(r.multiply(me),s.copy(H.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/me.x),r.x=s.x*me.x,H.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/me.y),r.y=s.y*me.y,H.mapSize.y=s.y)),H.map===null||I===!0||O===!0){const Se=this.type!==di?{minFilter:yn,magFilter:yn}:{};H.map!==null&&H.map.dispose(),H.map=new Tr(r.x,r.y,Se),H.map.texture.name=K.name+".shadowMap",H.camera.updateProjectionMatrix()}n.setRenderTarget(H.map),n.clear();const ve=H.getViewportCount();for(let Se=0;Se<ve;Se++){const Fe=H.getViewport(Se);o.set(s.x*Fe.x,s.y*Fe.y,s.x*Fe.z,s.y*Fe.w),T.viewport(o),H.updateMatrices(K,Se),i=H.getFrustum(),M(R,P,H.camera,K,this.type)}H.isPointLightShadow!==!0&&this.type===di&&S(H,P),H.needsUpdate=!1}h=this.type,p.needsUpdate=!1,n.setRenderTarget(E,v,U)};function S(L,R){const P=e.update(_);d.defines.VSM_SAMPLES!==L.blurSamples&&(d.defines.VSM_SAMPLES=L.blurSamples,m.defines.VSM_SAMPLES=L.blurSamples,d.needsUpdate=!0,m.needsUpdate=!0),L.mapPass===null&&(L.mapPass=new Tr(r.x,r.y)),d.uniforms.shadow_pass.value=L.map.texture,d.uniforms.resolution.value=L.mapSize,d.uniforms.radius.value=L.radius,n.setRenderTarget(L.mapPass),n.clear(),n.renderBufferDirect(R,null,P,d,_,null),m.uniforms.shadow_pass.value=L.mapPass.texture,m.uniforms.resolution.value=L.mapSize,m.uniforms.radius.value=L.radius,n.setRenderTarget(L.map),n.clear(),n.renderBufferDirect(R,null,P,m,_,null)}function y(L,R,P,E){let v=null;const U=P.isPointLight===!0?L.customDistanceMaterial:L.customDepthMaterial;if(U!==void 0)v=U;else if(v=P.isPointLight===!0?l:a,n.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){const T=v.uuid,I=R.uuid;let O=c[T];O===void 0&&(O={},c[T]=O);let G=O[I];G===void 0&&(G=v.clone(),O[I]=G,R.addEventListener("dispose",D)),v=G}if(v.visible=R.visible,v.wireframe=R.wireframe,E===di?v.side=R.shadowSide!==null?R.shadowSide:R.side:v.side=R.shadowSide!==null?R.shadowSide:f[R.side],v.alphaMap=R.alphaMap,v.alphaTest=R.alphaTest,v.map=R.map,v.clipShadows=R.clipShadows,v.clippingPlanes=R.clippingPlanes,v.clipIntersection=R.clipIntersection,v.displacementMap=R.displacementMap,v.displacementScale=R.displacementScale,v.displacementBias=R.displacementBias,v.wireframeLinewidth=R.wireframeLinewidth,v.linewidth=R.linewidth,P.isPointLight===!0&&v.isMeshDistanceMaterial===!0){const T=n.properties.get(v);T.light=P}return v}function M(L,R,P,E,v){if(L.visible===!1)return;if(L.layers.test(R.layers)&&(L.isMesh||L.isLine||L.isPoints)&&(L.castShadow||L.receiveShadow&&v===di)&&(!L.frustumCulled||i.intersectsObject(L))){L.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,L.matrixWorld);const I=e.update(L),O=L.material;if(Array.isArray(O)){const G=I.groups;for(let k=0,K=G.length;k<K;k++){const H=G[k],me=O[H.materialIndex];if(me&&me.visible){const ve=y(L,me,E,v);L.onBeforeShadow(n,L,R,P,I,ve,H),n.renderBufferDirect(P,null,I,ve,L,H),L.onAfterShadow(n,L,R,P,I,ve,H)}}}else if(O.visible){const G=y(L,O,E,v);L.onBeforeShadow(n,L,R,P,I,G,null),n.renderBufferDirect(P,null,I,G,L,null),L.onAfterShadow(n,L,R,P,I,G,null)}}const T=L.children;for(let I=0,O=T.length;I<O;I++)M(T[I],R,P,E,v)}function D(L){L.target.removeEventListener("dispose",D);for(const P in c){const E=c[P],v=L.target.uuid;v in E&&(E[v].dispose(),delete E[v])}}}const zb={[uc]:fc,[dc]:mc,[hc]:gc,[is]:pc,[fc]:uc,[mc]:dc,[gc]:hc,[pc]:is};function Hb(n,e){function t(){let z=!1;const we=new At;let oe=null;const he=new At(0,0,0,0);return{setMask:function(Le){oe!==Le&&!z&&(n.colorMask(Le,Le,Le,Le),oe=Le)},setLocked:function(Le){z=Le},setClear:function(Le,Re,Ye,bt,$t){$t===!0&&(Le*=bt,Re*=bt,Ye*=bt),we.set(Le,Re,Ye,bt),he.equals(we)===!1&&(n.clearColor(Le,Re,Ye,bt),he.copy(we))},reset:function(){z=!1,oe=null,he.set(-1,0,0,0)}}}function i(){let z=!1,we=!1,oe=null,he=null,Le=null;return{setReversed:function(Re){if(we!==Re){const Ye=e.get("EXT_clip_control");we?Ye.clipControlEXT(Ye.LOWER_LEFT_EXT,Ye.ZERO_TO_ONE_EXT):Ye.clipControlEXT(Ye.LOWER_LEFT_EXT,Ye.NEGATIVE_ONE_TO_ONE_EXT);const bt=Le;Le=null,this.setClear(bt)}we=Re},getReversed:function(){return we},setTest:function(Re){Re?ue(n.DEPTH_TEST):Y(n.DEPTH_TEST)},setMask:function(Re){oe!==Re&&!z&&(n.depthMask(Re),oe=Re)},setFunc:function(Re){if(we&&(Re=zb[Re]),he!==Re){switch(Re){case uc:n.depthFunc(n.NEVER);break;case fc:n.depthFunc(n.ALWAYS);break;case dc:n.depthFunc(n.LESS);break;case is:n.depthFunc(n.LEQUAL);break;case hc:n.depthFunc(n.EQUAL);break;case pc:n.depthFunc(n.GEQUAL);break;case mc:n.depthFunc(n.GREATER);break;case gc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}he=Re}},setLocked:function(Re){z=Re},setClear:function(Re){Le!==Re&&(we&&(Re=1-Re),n.clearDepth(Re),Le=Re)},reset:function(){z=!1,oe=null,he=null,Le=null,we=!1}}}function r(){let z=!1,we=null,oe=null,he=null,Le=null,Re=null,Ye=null,bt=null,$t=null;return{setTest:function(ft){z||(ft?ue(n.STENCIL_TEST):Y(n.STENCIL_TEST))},setMask:function(ft){we!==ft&&!z&&(n.stencilMask(ft),we=ft)},setFunc:function(ft,Bn,ri){(oe!==ft||he!==Bn||Le!==ri)&&(n.stencilFunc(ft,Bn,ri),oe=ft,he=Bn,Le=ri)},setOp:function(ft,Bn,ri){(Re!==ft||Ye!==Bn||bt!==ri)&&(n.stencilOp(ft,Bn,ri),Re=ft,Ye=Bn,bt=ri)},setLocked:function(ft){z=ft},setClear:function(ft){$t!==ft&&(n.clearStencil(ft),$t=ft)},reset:function(){z=!1,we=null,oe=null,he=null,Le=null,Re=null,Ye=null,bt=null,$t=null}}}const s=new t,o=new i,a=new r,l=new WeakMap,c=new WeakMap;let u={},f={},d=new WeakMap,m=[],g=null,_=!1,p=null,h=null,S=null,y=null,M=null,D=null,L=null,R=new Qe(0,0,0),P=0,E=!1,v=null,U=null,T=null,I=null,O=null;const G=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let k=!1,K=0;const H=n.getParameter(n.VERSION);H.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(H)[1]),k=K>=1):H.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),k=K>=2);let me=null,ve={};const Se=n.getParameter(n.SCISSOR_BOX),Fe=n.getParameter(n.VIEWPORT),Ve=new At().fromArray(Se),se=new At().fromArray(Fe);function V(z,we,oe,he){const Le=new Uint8Array(4),Re=n.createTexture();n.bindTexture(z,Re),n.texParameteri(z,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(z,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ye=0;Ye<oe;Ye++)z===n.TEXTURE_3D||z===n.TEXTURE_2D_ARRAY?n.texImage3D(we,0,n.RGBA,1,1,he,0,n.RGBA,n.UNSIGNED_BYTE,Le):n.texImage2D(we+Ye,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Le);return Re}const ce={};ce[n.TEXTURE_2D]=V(n.TEXTURE_2D,n.TEXTURE_2D,1),ce[n.TEXTURE_CUBE_MAP]=V(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),ce[n.TEXTURE_2D_ARRAY]=V(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ce[n.TEXTURE_3D]=V(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ue(n.DEPTH_TEST),o.setFunc(is),Q(!1),le(Of),ue(n.CULL_FACE),C(Hi);function ue(z){u[z]!==!0&&(n.enable(z),u[z]=!0)}function Y(z){u[z]!==!1&&(n.disable(z),u[z]=!1)}function ie(z,we){return f[z]!==we?(n.bindFramebuffer(z,we),f[z]=we,z===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=we),z===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=we),!0):!1}function de(z,we){let oe=m,he=!1;if(z){oe=d.get(we),oe===void 0&&(oe=[],d.set(we,oe));const Le=z.textures;if(oe.length!==Le.length||oe[0]!==n.COLOR_ATTACHMENT0){for(let Re=0,Ye=Le.length;Re<Ye;Re++)oe[Re]=n.COLOR_ATTACHMENT0+Re;oe.length=Le.length,he=!0}}else oe[0]!==n.BACK&&(oe[0]=n.BACK,he=!0);he&&n.drawBuffers(oe)}function A(z){return g!==z?(n.useProgram(z),g=z,!0):!1}const F={[fr]:n.FUNC_ADD,[H0]:n.FUNC_SUBTRACT,[V0]:n.FUNC_REVERSE_SUBTRACT};F[G0]=n.MIN,F[W0]=n.MAX;const $={[$0]:n.ZERO,[X0]:n.ONE,[q0]:n.SRC_COLOR,[lc]:n.SRC_ALPHA,[Q0]:n.SRC_ALPHA_SATURATE,[Z0]:n.DST_COLOR,[K0]:n.DST_ALPHA,[Y0]:n.ONE_MINUS_SRC_COLOR,[cc]:n.ONE_MINUS_SRC_ALPHA,[J0]:n.ONE_MINUS_DST_COLOR,[j0]:n.ONE_MINUS_DST_ALPHA,[ex]:n.CONSTANT_COLOR,[tx]:n.ONE_MINUS_CONSTANT_COLOR,[nx]:n.CONSTANT_ALPHA,[ix]:n.ONE_MINUS_CONSTANT_ALPHA};function C(z,we,oe,he,Le,Re,Ye,bt,$t,ft){if(z===Hi){_===!0&&(Y(n.BLEND),_=!1);return}if(_===!1&&(ue(n.BLEND),_=!0),z!==z0){if(z!==p||ft!==E){if((h!==fr||M!==fr)&&(n.blendEquation(n.FUNC_ADD),h=fr,M=fr),ft)switch(z){case Jr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Sa:n.blendFunc(n.ONE,n.ONE);break;case Bf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case kf:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case Jr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Sa:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Bf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case kf:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}S=null,y=null,D=null,L=null,R.set(0,0,0),P=0,p=z,E=ft}return}Le=Le||we,Re=Re||oe,Ye=Ye||he,(we!==h||Le!==M)&&(n.blendEquationSeparate(F[we],F[Le]),h=we,M=Le),(oe!==S||he!==y||Re!==D||Ye!==L)&&(n.blendFuncSeparate($[oe],$[he],$[Re],$[Ye]),S=oe,y=he,D=Re,L=Ye),(bt.equals(R)===!1||$t!==P)&&(n.blendColor(bt.r,bt.g,bt.b,$t),R.copy(bt),P=$t),p=z,E=!1}function ae(z,we){z.side===cn?Y(n.CULL_FACE):ue(n.CULL_FACE);let oe=z.side===hn;we&&(oe=!oe),Q(oe),z.blending===Jr&&z.transparent===!1?C(Hi):C(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),o.setFunc(z.depthFunc),o.setTest(z.depthTest),o.setMask(z.depthWrite),s.setMask(z.colorWrite);const he=z.stencilWrite;a.setTest(he),he&&(a.setMask(z.stencilWriteMask),a.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),a.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),fe(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?ue(n.SAMPLE_ALPHA_TO_COVERAGE):Y(n.SAMPLE_ALPHA_TO_COVERAGE)}function Q(z){v!==z&&(z?n.frontFace(n.CW):n.frontFace(n.CCW),v=z)}function le(z){z!==O0?(ue(n.CULL_FACE),z!==U&&(z===Of?n.cullFace(n.BACK):z===B0?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Y(n.CULL_FACE),U=z}function ne(z){z!==T&&(k&&n.lineWidth(z),T=z)}function fe(z,we,oe){z?(ue(n.POLYGON_OFFSET_FILL),(I!==we||O!==oe)&&(n.polygonOffset(we,oe),I=we,O=oe)):Y(n.POLYGON_OFFSET_FILL)}function q(z){z?ue(n.SCISSOR_TEST):Y(n.SCISSOR_TEST)}function w(z){z===void 0&&(z=n.TEXTURE0+G-1),me!==z&&(n.activeTexture(z),me=z)}function x(z,we,oe){oe===void 0&&(me===null?oe=n.TEXTURE0+G-1:oe=me);let he=ve[oe];he===void 0&&(he={type:void 0,texture:void 0},ve[oe]=he),(he.type!==z||he.texture!==we)&&(me!==oe&&(n.activeTexture(oe),me=oe),n.bindTexture(z,we||ce[z]),he.type=z,he.texture=we)}function B(){const z=ve[me];z!==void 0&&z.type!==void 0&&(n.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function j(){try{n.compressedTexImage2D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function re(){try{n.compressedTexImage3D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function te(){try{n.texSubImage2D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function xe(){try{n.texSubImage3D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ge(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Me(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ge(){try{n.texStorage2D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function pe(){try{n.texStorage3D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Te(){try{n.texImage2D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Be(){try{n.texImage3D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ie(z){Ve.equals(z)===!1&&(n.scissor(z.x,z.y,z.z,z.w),Ve.copy(z))}function be(z){se.equals(z)===!1&&(n.viewport(z.x,z.y,z.z,z.w),se.copy(z))}function Je(z,we){let oe=c.get(we);oe===void 0&&(oe=new WeakMap,c.set(we,oe));let he=oe.get(z);he===void 0&&(he=n.getUniformBlockIndex(we,z.name),oe.set(z,he))}function Xe(z,we){const he=c.get(we).get(z);l.get(we)!==he&&(n.uniformBlockBinding(we,he,z.__bindingPointIndex),l.set(we,he))}function _t(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},me=null,ve={},f={},d=new WeakMap,m=[],g=null,_=!1,p=null,h=null,S=null,y=null,M=null,D=null,L=null,R=new Qe(0,0,0),P=0,E=!1,v=null,U=null,T=null,I=null,O=null,Ve.set(0,0,n.canvas.width,n.canvas.height),se.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:ue,disable:Y,bindFramebuffer:ie,drawBuffers:de,useProgram:A,setBlending:C,setMaterial:ae,setFlipSided:Q,setCullFace:le,setLineWidth:ne,setPolygonOffset:fe,setScissorTest:q,activeTexture:w,bindTexture:x,unbindTexture:B,compressedTexImage2D:j,compressedTexImage3D:re,texImage2D:Te,texImage3D:Be,updateUBOMapping:Je,uniformBlockBinding:Xe,texStorage2D:Ge,texStorage3D:pe,texSubImage2D:te,texSubImage3D:xe,compressedTexSubImage2D:ge,compressedTexSubImage3D:Me,scissor:Ie,viewport:be,reset:_t}}function Vb(n,e,t,i,r,s,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new pt,u=new WeakMap;let f;const d=new WeakMap;let m=!1;try{m=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(w,x){return m?new OffscreenCanvas(w,x):io("canvas")}function _(w,x,B){let j=1;const re=q(w);if((re.width>B||re.height>B)&&(j=B/Math.max(re.width,re.height)),j<1)if(typeof HTMLImageElement!="undefined"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&w instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&w instanceof ImageBitmap||typeof VideoFrame!="undefined"&&w instanceof VideoFrame){const te=Math.floor(j*re.width),xe=Math.floor(j*re.height);f===void 0&&(f=g(te,xe));const ge=x?g(te,xe):f;return ge.width=te,ge.height=xe,ge.getContext("2d").drawImage(w,0,0,te,xe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+re.width+"x"+re.height+") to ("+te+"x"+xe+")."),ge}else return"data"in w&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+re.width+"x"+re.height+")."),w;return w}function p(w){return w.generateMipmaps}function h(w){n.generateMipmap(w)}function S(w){return w.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?n.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function y(w,x,B,j,re=!1){if(w!==null){if(n[w]!==void 0)return n[w];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let te=x;if(x===n.RED&&(B===n.FLOAT&&(te=n.R32F),B===n.HALF_FLOAT&&(te=n.R16F),B===n.UNSIGNED_BYTE&&(te=n.R8)),x===n.RED_INTEGER&&(B===n.UNSIGNED_BYTE&&(te=n.R8UI),B===n.UNSIGNED_SHORT&&(te=n.R16UI),B===n.UNSIGNED_INT&&(te=n.R32UI),B===n.BYTE&&(te=n.R8I),B===n.SHORT&&(te=n.R16I),B===n.INT&&(te=n.R32I)),x===n.RG&&(B===n.FLOAT&&(te=n.RG32F),B===n.HALF_FLOAT&&(te=n.RG16F),B===n.UNSIGNED_BYTE&&(te=n.RG8)),x===n.RG_INTEGER&&(B===n.UNSIGNED_BYTE&&(te=n.RG8UI),B===n.UNSIGNED_SHORT&&(te=n.RG16UI),B===n.UNSIGNED_INT&&(te=n.RG32UI),B===n.BYTE&&(te=n.RG8I),B===n.SHORT&&(te=n.RG16I),B===n.INT&&(te=n.RG32I)),x===n.RGB_INTEGER&&(B===n.UNSIGNED_BYTE&&(te=n.RGB8UI),B===n.UNSIGNED_SHORT&&(te=n.RGB16UI),B===n.UNSIGNED_INT&&(te=n.RGB32UI),B===n.BYTE&&(te=n.RGB8I),B===n.SHORT&&(te=n.RGB16I),B===n.INT&&(te=n.RGB32I)),x===n.RGBA_INTEGER&&(B===n.UNSIGNED_BYTE&&(te=n.RGBA8UI),B===n.UNSIGNED_SHORT&&(te=n.RGBA16UI),B===n.UNSIGNED_INT&&(te=n.RGBA32UI),B===n.BYTE&&(te=n.RGBA8I),B===n.SHORT&&(te=n.RGBA16I),B===n.INT&&(te=n.RGBA32I)),x===n.RGB&&B===n.UNSIGNED_INT_5_9_9_9_REV&&(te=n.RGB9_E5),x===n.RGBA){const xe=re?Ea:ot.getTransfer(j);B===n.FLOAT&&(te=n.RGBA32F),B===n.HALF_FLOAT&&(te=n.RGBA16F),B===n.UNSIGNED_BYTE&&(te=xe===ht?n.SRGB8_ALPHA8:n.RGBA8),B===n.UNSIGNED_SHORT_4_4_4_4&&(te=n.RGBA4),B===n.UNSIGNED_SHORT_5_5_5_1&&(te=n.RGB5_A1)}return(te===n.R16F||te===n.R32F||te===n.RG16F||te===n.RG32F||te===n.RGBA16F||te===n.RGBA32F)&&e.get("EXT_color_buffer_float"),te}function M(w,x){let B;return w?x===null||x===br||x===os?B=n.DEPTH24_STENCIL8:x===vi?B=n.DEPTH32F_STENCIL8:x===no&&(B=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===br||x===os?B=n.DEPTH_COMPONENT24:x===vi?B=n.DEPTH_COMPONENT32F:x===no&&(B=n.DEPTH_COMPONENT16),B}function D(w,x){return p(w)===!0||w.isFramebufferTexture&&w.minFilter!==yn&&w.minFilter!==Ln?Math.log2(Math.max(x.width,x.height))+1:w.mipmaps!==void 0&&w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?x.mipmaps.length:1}function L(w){const x=w.target;x.removeEventListener("dispose",L),P(x),x.isVideoTexture&&u.delete(x)}function R(w){const x=w.target;x.removeEventListener("dispose",R),v(x)}function P(w){const x=i.get(w);if(x.__webglInit===void 0)return;const B=w.source,j=d.get(B);if(j){const re=j[x.__cacheKey];re.usedTimes--,re.usedTimes===0&&E(w),Object.keys(j).length===0&&d.delete(B)}i.remove(w)}function E(w){const x=i.get(w);n.deleteTexture(x.__webglTexture);const B=w.source,j=d.get(B);delete j[x.__cacheKey],o.memory.textures--}function v(w){const x=i.get(w);if(w.depthTexture&&(w.depthTexture.dispose(),i.remove(w.depthTexture)),w.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(x.__webglFramebuffer[j]))for(let re=0;re<x.__webglFramebuffer[j].length;re++)n.deleteFramebuffer(x.__webglFramebuffer[j][re]);else n.deleteFramebuffer(x.__webglFramebuffer[j]);x.__webglDepthbuffer&&n.deleteRenderbuffer(x.__webglDepthbuffer[j])}else{if(Array.isArray(x.__webglFramebuffer))for(let j=0;j<x.__webglFramebuffer.length;j++)n.deleteFramebuffer(x.__webglFramebuffer[j]);else n.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&n.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&n.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let j=0;j<x.__webglColorRenderbuffer.length;j++)x.__webglColorRenderbuffer[j]&&n.deleteRenderbuffer(x.__webglColorRenderbuffer[j]);x.__webglDepthRenderbuffer&&n.deleteRenderbuffer(x.__webglDepthRenderbuffer)}const B=w.textures;for(let j=0,re=B.length;j<re;j++){const te=i.get(B[j]);te.__webglTexture&&(n.deleteTexture(te.__webglTexture),o.memory.textures--),i.remove(B[j])}i.remove(w)}let U=0;function T(){U=0}function I(){const w=U;return w>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+w+" texture units while this GPU supports only "+r.maxTextures),U+=1,w}function O(w){const x=[];return x.push(w.wrapS),x.push(w.wrapT),x.push(w.wrapR||0),x.push(w.magFilter),x.push(w.minFilter),x.push(w.anisotropy),x.push(w.internalFormat),x.push(w.format),x.push(w.type),x.push(w.generateMipmaps),x.push(w.premultiplyAlpha),x.push(w.flipY),x.push(w.unpackAlignment),x.push(w.colorSpace),x.join()}function G(w,x){const B=i.get(w);if(w.isVideoTexture&&ne(w),w.isRenderTargetTexture===!1&&w.version>0&&B.__version!==w.version){const j=w.image;if(j===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{se(B,w,x);return}}t.bindTexture(n.TEXTURE_2D,B.__webglTexture,n.TEXTURE0+x)}function k(w,x){const B=i.get(w);if(w.version>0&&B.__version!==w.version){se(B,w,x);return}t.bindTexture(n.TEXTURE_2D_ARRAY,B.__webglTexture,n.TEXTURE0+x)}function K(w,x){const B=i.get(w);if(w.version>0&&B.__version!==w.version){se(B,w,x);return}t.bindTexture(n.TEXTURE_3D,B.__webglTexture,n.TEXTURE0+x)}function H(w,x){const B=i.get(w);if(w.version>0&&B.__version!==w.version){V(B,w,x);return}t.bindTexture(n.TEXTURE_CUBE_MAP,B.__webglTexture,n.TEXTURE0+x)}const me={[to]:n.REPEAT,[mr]:n.CLAMP_TO_EDGE,[xc]:n.MIRRORED_REPEAT},ve={[yn]:n.NEAREST,[hx]:n.NEAREST_MIPMAP_NEAREST,[bo]:n.NEAREST_MIPMAP_LINEAR,[Ln]:n.LINEAR,[pl]:n.LINEAR_MIPMAP_NEAREST,[gr]:n.LINEAR_MIPMAP_LINEAR},Se={[vx]:n.NEVER,[bx]:n.ALWAYS,[xx]:n.LESS,[Gp]:n.LEQUAL,[yx]:n.EQUAL,[Ex]:n.GEQUAL,[Mx]:n.GREATER,[Sx]:n.NOTEQUAL};function Fe(w,x){if(x.type===vi&&e.has("OES_texture_float_linear")===!1&&(x.magFilter===Ln||x.magFilter===pl||x.magFilter===bo||x.magFilter===gr||x.minFilter===Ln||x.minFilter===pl||x.minFilter===bo||x.minFilter===gr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(w,n.TEXTURE_WRAP_S,me[x.wrapS]),n.texParameteri(w,n.TEXTURE_WRAP_T,me[x.wrapT]),(w===n.TEXTURE_3D||w===n.TEXTURE_2D_ARRAY)&&n.texParameteri(w,n.TEXTURE_WRAP_R,me[x.wrapR]),n.texParameteri(w,n.TEXTURE_MAG_FILTER,ve[x.magFilter]),n.texParameteri(w,n.TEXTURE_MIN_FILTER,ve[x.minFilter]),x.compareFunction&&(n.texParameteri(w,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(w,n.TEXTURE_COMPARE_FUNC,Se[x.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===yn||x.minFilter!==bo&&x.minFilter!==gr||x.type===vi&&e.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||i.get(x).__currentAnisotropy){const B=e.get("EXT_texture_filter_anisotropic");n.texParameterf(w,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,r.getMaxAnisotropy())),i.get(x).__currentAnisotropy=x.anisotropy}}}function Ve(w,x){let B=!1;w.__webglInit===void 0&&(w.__webglInit=!0,x.addEventListener("dispose",L));const j=x.source;let re=d.get(j);re===void 0&&(re={},d.set(j,re));const te=O(x);if(te!==w.__cacheKey){re[te]===void 0&&(re[te]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,B=!0),re[te].usedTimes++;const xe=re[w.__cacheKey];xe!==void 0&&(re[w.__cacheKey].usedTimes--,xe.usedTimes===0&&E(x)),w.__cacheKey=te,w.__webglTexture=re[te].texture}return B}function se(w,x,B){let j=n.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(j=n.TEXTURE_2D_ARRAY),x.isData3DTexture&&(j=n.TEXTURE_3D);const re=Ve(w,x),te=x.source;t.bindTexture(j,w.__webglTexture,n.TEXTURE0+B);const xe=i.get(te);if(te.version!==xe.__version||re===!0){t.activeTexture(n.TEXTURE0+B);const ge=ot.getPrimaries(ot.workingColorSpace),Me=x.colorSpace===Oi?null:ot.getPrimaries(x.colorSpace),Ge=x.colorSpace===Oi||ge===Me?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,x.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,x.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ge);let pe=_(x.image,!1,r.maxTextureSize);pe=fe(x,pe);const Te=s.convert(x.format,x.colorSpace),Be=s.convert(x.type);let Ie=y(x.internalFormat,Te,Be,x.colorSpace,x.isVideoTexture);Fe(j,x);let be;const Je=x.mipmaps,Xe=x.isVideoTexture!==!0,_t=xe.__version===void 0||re===!0,z=te.dataReady,we=D(x,pe);if(x.isDepthTexture)Ie=M(x.format===as,x.type),_t&&(Xe?t.texStorage2D(n.TEXTURE_2D,1,Ie,pe.width,pe.height):t.texImage2D(n.TEXTURE_2D,0,Ie,pe.width,pe.height,0,Te,Be,null));else if(x.isDataTexture)if(Je.length>0){Xe&&_t&&t.texStorage2D(n.TEXTURE_2D,we,Ie,Je[0].width,Je[0].height);for(let oe=0,he=Je.length;oe<he;oe++)be=Je[oe],Xe?z&&t.texSubImage2D(n.TEXTURE_2D,oe,0,0,be.width,be.height,Te,Be,be.data):t.texImage2D(n.TEXTURE_2D,oe,Ie,be.width,be.height,0,Te,Be,be.data);x.generateMipmaps=!1}else Xe?(_t&&t.texStorage2D(n.TEXTURE_2D,we,Ie,pe.width,pe.height),z&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,pe.width,pe.height,Te,Be,pe.data)):t.texImage2D(n.TEXTURE_2D,0,Ie,pe.width,pe.height,0,Te,Be,pe.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){Xe&&_t&&t.texStorage3D(n.TEXTURE_2D_ARRAY,we,Ie,Je[0].width,Je[0].height,pe.depth);for(let oe=0,he=Je.length;oe<he;oe++)if(be=Je[oe],x.format!==Dn)if(Te!==null)if(Xe){if(z)if(x.layerUpdates.size>0){const Le=vd(be.width,be.height,x.format,x.type);for(const Re of x.layerUpdates){const Ye=be.data.subarray(Re*Le/be.data.BYTES_PER_ELEMENT,(Re+1)*Le/be.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,oe,0,0,Re,be.width,be.height,1,Te,Ye)}x.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,oe,0,0,0,be.width,be.height,pe.depth,Te,be.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,oe,Ie,be.width,be.height,pe.depth,0,be.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Xe?z&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,oe,0,0,0,be.width,be.height,pe.depth,Te,Be,be.data):t.texImage3D(n.TEXTURE_2D_ARRAY,oe,Ie,be.width,be.height,pe.depth,0,Te,Be,be.data)}else{Xe&&_t&&t.texStorage2D(n.TEXTURE_2D,we,Ie,Je[0].width,Je[0].height);for(let oe=0,he=Je.length;oe<he;oe++)be=Je[oe],x.format!==Dn?Te!==null?Xe?z&&t.compressedTexSubImage2D(n.TEXTURE_2D,oe,0,0,be.width,be.height,Te,be.data):t.compressedTexImage2D(n.TEXTURE_2D,oe,Ie,be.width,be.height,0,be.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Xe?z&&t.texSubImage2D(n.TEXTURE_2D,oe,0,0,be.width,be.height,Te,Be,be.data):t.texImage2D(n.TEXTURE_2D,oe,Ie,be.width,be.height,0,Te,Be,be.data)}else if(x.isDataArrayTexture)if(Xe){if(_t&&t.texStorage3D(n.TEXTURE_2D_ARRAY,we,Ie,pe.width,pe.height,pe.depth),z)if(x.layerUpdates.size>0){const oe=vd(pe.width,pe.height,x.format,x.type);for(const he of x.layerUpdates){const Le=pe.data.subarray(he*oe/pe.data.BYTES_PER_ELEMENT,(he+1)*oe/pe.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,he,pe.width,pe.height,1,Te,Be,Le)}x.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,pe.width,pe.height,pe.depth,Te,Be,pe.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Ie,pe.width,pe.height,pe.depth,0,Te,Be,pe.data);else if(x.isData3DTexture)Xe?(_t&&t.texStorage3D(n.TEXTURE_3D,we,Ie,pe.width,pe.height,pe.depth),z&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,pe.width,pe.height,pe.depth,Te,Be,pe.data)):t.texImage3D(n.TEXTURE_3D,0,Ie,pe.width,pe.height,pe.depth,0,Te,Be,pe.data);else if(x.isFramebufferTexture){if(_t)if(Xe)t.texStorage2D(n.TEXTURE_2D,we,Ie,pe.width,pe.height);else{let oe=pe.width,he=pe.height;for(let Le=0;Le<we;Le++)t.texImage2D(n.TEXTURE_2D,Le,Ie,oe,he,0,Te,Be,null),oe>>=1,he>>=1}}else if(Je.length>0){if(Xe&&_t){const oe=q(Je[0]);t.texStorage2D(n.TEXTURE_2D,we,Ie,oe.width,oe.height)}for(let oe=0,he=Je.length;oe<he;oe++)be=Je[oe],Xe?z&&t.texSubImage2D(n.TEXTURE_2D,oe,0,0,Te,Be,be):t.texImage2D(n.TEXTURE_2D,oe,Ie,Te,Be,be);x.generateMipmaps=!1}else if(Xe){if(_t){const oe=q(pe);t.texStorage2D(n.TEXTURE_2D,we,Ie,oe.width,oe.height)}z&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Te,Be,pe)}else t.texImage2D(n.TEXTURE_2D,0,Ie,Te,Be,pe);p(x)&&h(j),xe.__version=te.version,x.onUpdate&&x.onUpdate(x)}w.__version=x.version}function V(w,x,B){if(x.image.length!==6)return;const j=Ve(w,x),re=x.source;t.bindTexture(n.TEXTURE_CUBE_MAP,w.__webglTexture,n.TEXTURE0+B);const te=i.get(re);if(re.version!==te.__version||j===!0){t.activeTexture(n.TEXTURE0+B);const xe=ot.getPrimaries(ot.workingColorSpace),ge=x.colorSpace===Oi?null:ot.getPrimaries(x.colorSpace),Me=x.colorSpace===Oi||xe===ge?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,x.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,x.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Me);const Ge=x.isCompressedTexture||x.image[0].isCompressedTexture,pe=x.image[0]&&x.image[0].isDataTexture,Te=[];for(let he=0;he<6;he++)!Ge&&!pe?Te[he]=_(x.image[he],!0,r.maxCubemapSize):Te[he]=pe?x.image[he].image:x.image[he],Te[he]=fe(x,Te[he]);const Be=Te[0],Ie=s.convert(x.format,x.colorSpace),be=s.convert(x.type),Je=y(x.internalFormat,Ie,be,x.colorSpace),Xe=x.isVideoTexture!==!0,_t=te.__version===void 0||j===!0,z=re.dataReady;let we=D(x,Be);Fe(n.TEXTURE_CUBE_MAP,x);let oe;if(Ge){Xe&&_t&&t.texStorage2D(n.TEXTURE_CUBE_MAP,we,Je,Be.width,Be.height);for(let he=0;he<6;he++){oe=Te[he].mipmaps;for(let Le=0;Le<oe.length;Le++){const Re=oe[Le];x.format!==Dn?Ie!==null?Xe?z&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,Le,0,0,Re.width,Re.height,Ie,Re.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,Le,Je,Re.width,Re.height,0,Re.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Xe?z&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,Le,0,0,Re.width,Re.height,Ie,be,Re.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,Le,Je,Re.width,Re.height,0,Ie,be,Re.data)}}}else{if(oe=x.mipmaps,Xe&&_t){oe.length>0&&we++;const he=q(Te[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,we,Je,he.width,he.height)}for(let he=0;he<6;he++)if(pe){Xe?z&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,0,0,Te[he].width,Te[he].height,Ie,be,Te[he].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,Je,Te[he].width,Te[he].height,0,Ie,be,Te[he].data);for(let Le=0;Le<oe.length;Le++){const Ye=oe[Le].image[he].image;Xe?z&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,Le+1,0,0,Ye.width,Ye.height,Ie,be,Ye.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,Le+1,Je,Ye.width,Ye.height,0,Ie,be,Ye.data)}}else{Xe?z&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,0,0,Ie,be,Te[he]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,Je,Ie,be,Te[he]);for(let Le=0;Le<oe.length;Le++){const Re=oe[Le];Xe?z&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,Le+1,0,0,Ie,be,Re.image[he]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,Le+1,Je,Ie,be,Re.image[he])}}}p(x)&&h(n.TEXTURE_CUBE_MAP),te.__version=re.version,x.onUpdate&&x.onUpdate(x)}w.__version=x.version}function ce(w,x,B,j,re,te){const xe=s.convert(B.format,B.colorSpace),ge=s.convert(B.type),Me=y(B.internalFormat,xe,ge,B.colorSpace),Ge=i.get(x),pe=i.get(B);if(pe.__renderTarget=x,!Ge.__hasExternalTextures){const Te=Math.max(1,x.width>>te),Be=Math.max(1,x.height>>te);re===n.TEXTURE_3D||re===n.TEXTURE_2D_ARRAY?t.texImage3D(re,te,Me,Te,Be,x.depth,0,xe,ge,null):t.texImage2D(re,te,Me,Te,Be,0,xe,ge,null)}t.bindFramebuffer(n.FRAMEBUFFER,w),le(x)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,j,re,pe.__webglTexture,0,Q(x)):(re===n.TEXTURE_2D||re>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&re<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,j,re,pe.__webglTexture,te),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ue(w,x,B){if(n.bindRenderbuffer(n.RENDERBUFFER,w),x.depthBuffer){const j=x.depthTexture,re=j&&j.isDepthTexture?j.type:null,te=M(x.stencilBuffer,re),xe=x.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ge=Q(x);le(x)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ge,te,x.width,x.height):B?n.renderbufferStorageMultisample(n.RENDERBUFFER,ge,te,x.width,x.height):n.renderbufferStorage(n.RENDERBUFFER,te,x.width,x.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,xe,n.RENDERBUFFER,w)}else{const j=x.textures;for(let re=0;re<j.length;re++){const te=j[re],xe=s.convert(te.format,te.colorSpace),ge=s.convert(te.type),Me=y(te.internalFormat,xe,ge,te.colorSpace),Ge=Q(x);B&&le(x)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ge,Me,x.width,x.height):le(x)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ge,Me,x.width,x.height):n.renderbufferStorage(n.RENDERBUFFER,Me,x.width,x.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Y(w,x){if(x&&x.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,w),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const j=i.get(x.depthTexture);j.__renderTarget=x,(!j.__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),G(x.depthTexture,0);const re=j.__webglTexture,te=Q(x);if(x.depthTexture.format===Qr)le(x)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,re,0,te):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,re,0);else if(x.depthTexture.format===as)le(x)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,re,0,te):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,re,0);else throw new Error("Unknown depthTexture format")}function ie(w){const x=i.get(w),B=w.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==w.depthTexture){const j=w.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),j){const re=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,j.removeEventListener("dispose",re)};j.addEventListener("dispose",re),x.__depthDisposeCallback=re}x.__boundDepthTexture=j}if(w.depthTexture&&!x.__autoAllocateDepthBuffer){if(B)throw new Error("target.depthTexture not supported in Cube render targets");Y(x.__webglFramebuffer,w)}else if(B){x.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(t.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer[j]),x.__webglDepthbuffer[j]===void 0)x.__webglDepthbuffer[j]=n.createRenderbuffer(),ue(x.__webglDepthbuffer[j],w,!1);else{const re=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,te=x.__webglDepthbuffer[j];n.bindRenderbuffer(n.RENDERBUFFER,te),n.framebufferRenderbuffer(n.FRAMEBUFFER,re,n.RENDERBUFFER,te)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=n.createRenderbuffer(),ue(x.__webglDepthbuffer,w,!1);else{const j=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,re=x.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,re),n.framebufferRenderbuffer(n.FRAMEBUFFER,j,n.RENDERBUFFER,re)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function de(w,x,B){const j=i.get(w);x!==void 0&&ce(j.__webglFramebuffer,w,w.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),B!==void 0&&ie(w)}function A(w){const x=w.texture,B=i.get(w),j=i.get(x);w.addEventListener("dispose",R);const re=w.textures,te=w.isWebGLCubeRenderTarget===!0,xe=re.length>1;if(xe||(j.__webglTexture===void 0&&(j.__webglTexture=n.createTexture()),j.__version=x.version,o.memory.textures++),te){B.__webglFramebuffer=[];for(let ge=0;ge<6;ge++)if(x.mipmaps&&x.mipmaps.length>0){B.__webglFramebuffer[ge]=[];for(let Me=0;Me<x.mipmaps.length;Me++)B.__webglFramebuffer[ge][Me]=n.createFramebuffer()}else B.__webglFramebuffer[ge]=n.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){B.__webglFramebuffer=[];for(let ge=0;ge<x.mipmaps.length;ge++)B.__webglFramebuffer[ge]=n.createFramebuffer()}else B.__webglFramebuffer=n.createFramebuffer();if(xe)for(let ge=0,Me=re.length;ge<Me;ge++){const Ge=i.get(re[ge]);Ge.__webglTexture===void 0&&(Ge.__webglTexture=n.createTexture(),o.memory.textures++)}if(w.samples>0&&le(w)===!1){B.__webglMultisampledFramebuffer=n.createFramebuffer(),B.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let ge=0;ge<re.length;ge++){const Me=re[ge];B.__webglColorRenderbuffer[ge]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,B.__webglColorRenderbuffer[ge]);const Ge=s.convert(Me.format,Me.colorSpace),pe=s.convert(Me.type),Te=y(Me.internalFormat,Ge,pe,Me.colorSpace,w.isXRRenderTarget===!0),Be=Q(w);n.renderbufferStorageMultisample(n.RENDERBUFFER,Be,Te,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ge,n.RENDERBUFFER,B.__webglColorRenderbuffer[ge])}n.bindRenderbuffer(n.RENDERBUFFER,null),w.depthBuffer&&(B.__webglDepthRenderbuffer=n.createRenderbuffer(),ue(B.__webglDepthRenderbuffer,w,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(te){t.bindTexture(n.TEXTURE_CUBE_MAP,j.__webglTexture),Fe(n.TEXTURE_CUBE_MAP,x);for(let ge=0;ge<6;ge++)if(x.mipmaps&&x.mipmaps.length>0)for(let Me=0;Me<x.mipmaps.length;Me++)ce(B.__webglFramebuffer[ge][Me],w,x,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Me);else ce(B.__webglFramebuffer[ge],w,x,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0);p(x)&&h(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(xe){for(let ge=0,Me=re.length;ge<Me;ge++){const Ge=re[ge],pe=i.get(Ge);t.bindTexture(n.TEXTURE_2D,pe.__webglTexture),Fe(n.TEXTURE_2D,Ge),ce(B.__webglFramebuffer,w,Ge,n.COLOR_ATTACHMENT0+ge,n.TEXTURE_2D,0),p(Ge)&&h(n.TEXTURE_2D)}t.unbindTexture()}else{let ge=n.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(ge=w.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ge,j.__webglTexture),Fe(ge,x),x.mipmaps&&x.mipmaps.length>0)for(let Me=0;Me<x.mipmaps.length;Me++)ce(B.__webglFramebuffer[Me],w,x,n.COLOR_ATTACHMENT0,ge,Me);else ce(B.__webglFramebuffer,w,x,n.COLOR_ATTACHMENT0,ge,0);p(x)&&h(ge),t.unbindTexture()}w.depthBuffer&&ie(w)}function F(w){const x=w.textures;for(let B=0,j=x.length;B<j;B++){const re=x[B];if(p(re)){const te=S(w),xe=i.get(re).__webglTexture;t.bindTexture(te,xe),h(te),t.unbindTexture()}}}const $=[],C=[];function ae(w){if(w.samples>0){if(le(w)===!1){const x=w.textures,B=w.width,j=w.height;let re=n.COLOR_BUFFER_BIT;const te=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,xe=i.get(w),ge=x.length>1;if(ge)for(let Me=0;Me<x.length;Me++)t.bindFramebuffer(n.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Me,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,xe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Me,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,xe.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,xe.__webglFramebuffer);for(let Me=0;Me<x.length;Me++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(re|=n.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(re|=n.STENCIL_BUFFER_BIT)),ge){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,xe.__webglColorRenderbuffer[Me]);const Ge=i.get(x[Me]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Ge,0)}n.blitFramebuffer(0,0,B,j,0,0,B,j,re,n.NEAREST),l===!0&&($.length=0,C.length=0,$.push(n.COLOR_ATTACHMENT0+Me),w.depthBuffer&&w.resolveDepthBuffer===!1&&($.push(te),C.push(te),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,C)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,$))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ge)for(let Me=0;Me<x.length;Me++){t.bindFramebuffer(n.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Me,n.RENDERBUFFER,xe.__webglColorRenderbuffer[Me]);const Ge=i.get(x[Me]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,xe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Me,n.TEXTURE_2D,Ge,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,xe.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.resolveDepthBuffer===!1&&l){const x=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[x])}}}function Q(w){return Math.min(r.maxSamples,w.samples)}function le(w){const x=i.get(w);return w.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function ne(w){const x=o.render.frame;u.get(w)!==x&&(u.set(w,x),w.update())}function fe(w,x){const B=w.colorSpace,j=w.format,re=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||B!==ls&&B!==Oi&&(ot.getTransfer(B)===ht?(j!==Dn||re!==Si)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",B)),x}function q(w){return typeof HTMLImageElement!="undefined"&&w instanceof HTMLImageElement?(c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height):typeof VideoFrame!="undefined"&&w instanceof VideoFrame?(c.width=w.displayWidth,c.height=w.displayHeight):(c.width=w.width,c.height=w.height),c}this.allocateTextureUnit=I,this.resetTextureUnits=T,this.setTexture2D=G,this.setTexture2DArray=k,this.setTexture3D=K,this.setTextureCube=H,this.rebindTextures=de,this.setupRenderTarget=A,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=ae,this.setupDepthRenderbuffer=ie,this.setupFrameBufferTexture=ce,this.useMultisampledRTT=le}function Gb(n,e){function t(i,r=Oi){let s;const o=ot.getTransfer(r);if(i===Si)return n.UNSIGNED_BYTE;if(i===Eu)return n.UNSIGNED_SHORT_4_4_4_4;if(i===bu)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Np)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Up)return n.BYTE;if(i===Ip)return n.SHORT;if(i===no)return n.UNSIGNED_SHORT;if(i===Su)return n.INT;if(i===br)return n.UNSIGNED_INT;if(i===vi)return n.FLOAT;if(i===uo)return n.HALF_FLOAT;if(i===Fp)return n.ALPHA;if(i===Op)return n.RGB;if(i===Dn)return n.RGBA;if(i===Bp)return n.LUMINANCE;if(i===kp)return n.LUMINANCE_ALPHA;if(i===Qr)return n.DEPTH_COMPONENT;if(i===as)return n.DEPTH_STENCIL;if(i===zp)return n.RED;if(i===Tu)return n.RED_INTEGER;if(i===Hp)return n.RG;if(i===wu)return n.RG_INTEGER;if(i===Au)return n.RGBA_INTEGER;if(i===ea||i===ta||i===na||i===ia)if(o===ht)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===ea)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ta)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===na)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ia)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===ea)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ta)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===na)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ia)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===yc||i===Mc||i===Sc||i===Ec)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===yc)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Mc)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Sc)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ec)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===bc||i===Tc||i===wc)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===bc||i===Tc)return o===ht?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===wc)return o===ht?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Ac||i===Cc||i===Rc||i===Pc||i===Lc||i===Dc||i===Uc||i===Ic||i===Nc||i===Fc||i===Oc||i===Bc||i===kc||i===zc)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Ac)return o===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Cc)return o===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Rc)return o===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Pc)return o===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Lc)return o===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Dc)return o===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Uc)return o===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ic)return o===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Nc)return o===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Fc)return o===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Oc)return o===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Bc)return o===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===kc)return o===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===zc)return o===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ra||i===Hc||i===Vc)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===ra)return o===ht?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Hc)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Vc)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Vp||i===Gc||i===Wc||i===$c)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===ra)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Gc)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Wc)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===$c)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===os?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const Wb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,$b=`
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

}`;class Xb{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){const r=new jt,s=e.properties.get(r);s.__webglTexture=t.texture,(t.depthNear!==i.depthNear||t.depthFar!==i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new On({vertexShader:Wb,fragmentShader:$b,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Vt(new wr(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class qb extends hs{constructor(e,t){super();const i=this;let r=null,s=1,o=null,a="local-floor",l=1,c=null,u=null,f=null,d=null,m=null,g=null;const _=new Xb,p=t.getContextAttributes();let h=null,S=null;const y=[],M=[],D=new pt;let L=null;const R=new An;R.viewport=new At;const P=new An;P.viewport=new At;const E=[R,P],v=new hy;let U=null,T=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(se){let V=y[se];return V===void 0&&(V=new Nl,y[se]=V),V.getTargetRaySpace()},this.getControllerGrip=function(se){let V=y[se];return V===void 0&&(V=new Nl,y[se]=V),V.getGripSpace()},this.getHand=function(se){let V=y[se];return V===void 0&&(V=new Nl,y[se]=V),V.getHandSpace()};function I(se){const V=M.indexOf(se.inputSource);if(V===-1)return;const ce=y[V];ce!==void 0&&(ce.update(se.inputSource,se.frame,c||o),ce.dispatchEvent({type:se.type,data:se.inputSource}))}function O(){r.removeEventListener("select",I),r.removeEventListener("selectstart",I),r.removeEventListener("selectend",I),r.removeEventListener("squeeze",I),r.removeEventListener("squeezestart",I),r.removeEventListener("squeezeend",I),r.removeEventListener("end",O),r.removeEventListener("inputsourceschange",G);for(let se=0;se<y.length;se++){const V=M[se];V!==null&&(M[se]=null,y[se].disconnect(V))}U=null,T=null,_.reset(),e.setRenderTarget(h),m=null,d=null,f=null,r=null,S=null,Ve.stop(),i.isPresenting=!1,e.setPixelRatio(L),e.setSize(D.width,D.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(se){s=se,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(se){a=se,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(se){c=se},this.getBaseLayer=function(){return d!==null?d:m},this.getBinding=function(){return f},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(se){if(r=se,r!==null){if(h=e.getRenderTarget(),r.addEventListener("select",I),r.addEventListener("selectstart",I),r.addEventListener("selectend",I),r.addEventListener("squeeze",I),r.addEventListener("squeezestart",I),r.addEventListener("squeezeend",I),r.addEventListener("end",O),r.addEventListener("inputsourceschange",G),p.xrCompatible!==!0&&await t.makeXRCompatible(),L=e.getPixelRatio(),e.getSize(D),typeof XRWebGLBinding!="undefined"&&"createProjectionLayer"in XRWebGLBinding.prototype){let ce=null,ue=null,Y=null;p.depth&&(Y=p.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ce=p.stencil?as:Qr,ue=p.stencil?os:br);const ie={colorFormat:t.RGBA8,depthFormat:Y,scaleFactor:s};f=new XRWebGLBinding(r,t),d=f.createProjectionLayer(ie),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),S=new Tr(d.textureWidth,d.textureHeight,{format:Dn,type:Si,depthTexture:new tm(d.textureWidth,d.textureHeight,ue,void 0,void 0,void 0,void 0,void 0,void 0,ce),stencilBuffer:p.stencil,colorSpace:e.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}else{const ce={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:s};m=new XRWebGLLayer(r,t,ce),r.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),S=new Tr(m.framebufferWidth,m.framebufferHeight,{format:Dn,type:Si,colorSpace:e.outputColorSpace,stencilBuffer:p.stencil})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),Ve.setContext(r),Ve.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function G(se){for(let V=0;V<se.removed.length;V++){const ce=se.removed[V],ue=M.indexOf(ce);ue>=0&&(M[ue]=null,y[ue].disconnect(ce))}for(let V=0;V<se.added.length;V++){const ce=se.added[V];let ue=M.indexOf(ce);if(ue===-1){for(let ie=0;ie<y.length;ie++)if(ie>=M.length){M.push(ce),ue=ie;break}else if(M[ie]===null){M[ie]=ce,ue=ie;break}if(ue===-1)break}const Y=y[ue];Y&&Y.connect(ce)}}const k=new Z,K=new Z;function H(se,V,ce){k.setFromMatrixPosition(V.matrixWorld),K.setFromMatrixPosition(ce.matrixWorld);const ue=k.distanceTo(K),Y=V.projectionMatrix.elements,ie=ce.projectionMatrix.elements,de=Y[14]/(Y[10]-1),A=Y[14]/(Y[10]+1),F=(Y[9]+1)/Y[5],$=(Y[9]-1)/Y[5],C=(Y[8]-1)/Y[0],ae=(ie[8]+1)/ie[0],Q=de*C,le=de*ae,ne=ue/(-C+ae),fe=ne*-C;if(V.matrixWorld.decompose(se.position,se.quaternion,se.scale),se.translateX(fe),se.translateZ(ne),se.matrixWorld.compose(se.position,se.quaternion,se.scale),se.matrixWorldInverse.copy(se.matrixWorld).invert(),Y[10]===-1)se.projectionMatrix.copy(V.projectionMatrix),se.projectionMatrixInverse.copy(V.projectionMatrixInverse);else{const q=de+ne,w=A+ne,x=Q-fe,B=le+(ue-fe),j=F*A/w*q,re=$*A/w*q;se.projectionMatrix.makePerspective(x,B,j,re,q,w),se.projectionMatrixInverse.copy(se.projectionMatrix).invert()}}function me(se,V){V===null?se.matrixWorld.copy(se.matrix):se.matrixWorld.multiplyMatrices(V.matrixWorld,se.matrix),se.matrixWorldInverse.copy(se.matrixWorld).invert()}this.updateCamera=function(se){if(r===null)return;let V=se.near,ce=se.far;_.texture!==null&&(_.depthNear>0&&(V=_.depthNear),_.depthFar>0&&(ce=_.depthFar)),v.near=P.near=R.near=V,v.far=P.far=R.far=ce,(U!==v.near||T!==v.far)&&(r.updateRenderState({depthNear:v.near,depthFar:v.far}),U=v.near,T=v.far),R.layers.mask=se.layers.mask|2,P.layers.mask=se.layers.mask|4,v.layers.mask=R.layers.mask|P.layers.mask;const ue=se.parent,Y=v.cameras;me(v,ue);for(let ie=0;ie<Y.length;ie++)me(Y[ie],ue);Y.length===2?H(v,R,P):v.projectionMatrix.copy(R.projectionMatrix),ve(se,v,ue)};function ve(se,V,ce){ce===null?se.matrix.copy(V.matrixWorld):(se.matrix.copy(ce.matrixWorld),se.matrix.invert(),se.matrix.multiply(V.matrixWorld)),se.matrix.decompose(se.position,se.quaternion,se.scale),se.updateMatrixWorld(!0),se.projectionMatrix.copy(V.projectionMatrix),se.projectionMatrixInverse.copy(V.projectionMatrixInverse),se.isPerspectiveCamera&&(se.fov=Xc*2*Math.atan(1/se.projectionMatrix.elements[5]),se.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(d===null&&m===null))return l},this.setFoveation=function(se){l=se,d!==null&&(d.fixedFoveation=se),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=se)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(v)};let Se=null;function Fe(se,V){if(u=V.getViewerPose(c||o),g=V,u!==null){const ce=u.views;m!==null&&(e.setRenderTargetFramebuffer(S,m.framebuffer),e.setRenderTarget(S));let ue=!1;ce.length!==v.cameras.length&&(v.cameras.length=0,ue=!0);for(let de=0;de<ce.length;de++){const A=ce[de];let F=null;if(m!==null)F=m.getViewport(A);else{const C=f.getViewSubImage(d,A);F=C.viewport,de===0&&(e.setRenderTargetTextures(S,C.colorTexture,d.ignoreDepthValues?void 0:C.depthStencilTexture),e.setRenderTarget(S))}let $=E[de];$===void 0&&($=new An,$.layers.enable(de),$.viewport=new At,E[de]=$),$.matrix.fromArray(A.transform.matrix),$.matrix.decompose($.position,$.quaternion,$.scale),$.projectionMatrix.fromArray(A.projectionMatrix),$.projectionMatrixInverse.copy($.projectionMatrix).invert(),$.viewport.set(F.x,F.y,F.width,F.height),de===0&&(v.matrix.copy($.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),ue===!0&&v.cameras.push($)}const Y=r.enabledFeatures;if(Y&&Y.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&f){const de=f.getDepthInformation(ce[0]);de&&de.isValid&&de.texture&&_.init(e,de,r.renderState)}}for(let ce=0;ce<y.length;ce++){const ue=M[ce],Y=y[ce];ue!==null&&Y!==void 0&&Y.update(ue,V,c||o)}Se&&Se(se,V),V.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:V}),g=null}const Ve=new im;Ve.setAnimationLoop(Fe),this.setAnimationLoop=function(se){Se=se},this.dispose=function(){}}}const rr=new Ei,Yb=new Et;function Kb(n,e){function t(p,h){p.matrixAutoUpdate===!0&&p.updateMatrix(),h.value.copy(p.matrix)}function i(p,h){h.color.getRGB(p.fogColor.value,jp(n)),h.isFog?(p.fogNear.value=h.near,p.fogFar.value=h.far):h.isFogExp2&&(p.fogDensity.value=h.density)}function r(p,h,S,y,M){h.isMeshBasicMaterial||h.isMeshLambertMaterial?s(p,h):h.isMeshToonMaterial?(s(p,h),f(p,h)):h.isMeshPhongMaterial?(s(p,h),u(p,h)):h.isMeshStandardMaterial?(s(p,h),d(p,h),h.isMeshPhysicalMaterial&&m(p,h,M)):h.isMeshMatcapMaterial?(s(p,h),g(p,h)):h.isMeshDepthMaterial?s(p,h):h.isMeshDistanceMaterial?(s(p,h),_(p,h)):h.isMeshNormalMaterial?s(p,h):h.isLineBasicMaterial?(o(p,h),h.isLineDashedMaterial&&a(p,h)):h.isPointsMaterial?l(p,h,S,y):h.isSpriteMaterial?c(p,h):h.isShadowMaterial?(p.color.value.copy(h.color),p.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function s(p,h){p.opacity.value=h.opacity,h.color&&p.diffuse.value.copy(h.color),h.emissive&&p.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(p.map.value=h.map,t(h.map,p.mapTransform)),h.alphaMap&&(p.alphaMap.value=h.alphaMap,t(h.alphaMap,p.alphaMapTransform)),h.bumpMap&&(p.bumpMap.value=h.bumpMap,t(h.bumpMap,p.bumpMapTransform),p.bumpScale.value=h.bumpScale,h.side===hn&&(p.bumpScale.value*=-1)),h.normalMap&&(p.normalMap.value=h.normalMap,t(h.normalMap,p.normalMapTransform),p.normalScale.value.copy(h.normalScale),h.side===hn&&p.normalScale.value.negate()),h.displacementMap&&(p.displacementMap.value=h.displacementMap,t(h.displacementMap,p.displacementMapTransform),p.displacementScale.value=h.displacementScale,p.displacementBias.value=h.displacementBias),h.emissiveMap&&(p.emissiveMap.value=h.emissiveMap,t(h.emissiveMap,p.emissiveMapTransform)),h.specularMap&&(p.specularMap.value=h.specularMap,t(h.specularMap,p.specularMapTransform)),h.alphaTest>0&&(p.alphaTest.value=h.alphaTest);const S=e.get(h),y=S.envMap,M=S.envMapRotation;y&&(p.envMap.value=y,rr.copy(M),rr.x*=-1,rr.y*=-1,rr.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(rr.y*=-1,rr.z*=-1),p.envMapRotation.value.setFromMatrix4(Yb.makeRotationFromEuler(rr)),p.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=h.reflectivity,p.ior.value=h.ior,p.refractionRatio.value=h.refractionRatio),h.lightMap&&(p.lightMap.value=h.lightMap,p.lightMapIntensity.value=h.lightMapIntensity,t(h.lightMap,p.lightMapTransform)),h.aoMap&&(p.aoMap.value=h.aoMap,p.aoMapIntensity.value=h.aoMapIntensity,t(h.aoMap,p.aoMapTransform))}function o(p,h){p.diffuse.value.copy(h.color),p.opacity.value=h.opacity,h.map&&(p.map.value=h.map,t(h.map,p.mapTransform))}function a(p,h){p.dashSize.value=h.dashSize,p.totalSize.value=h.dashSize+h.gapSize,p.scale.value=h.scale}function l(p,h,S,y){p.diffuse.value.copy(h.color),p.opacity.value=h.opacity,p.size.value=h.size*S,p.scale.value=y*.5,h.map&&(p.map.value=h.map,t(h.map,p.uvTransform)),h.alphaMap&&(p.alphaMap.value=h.alphaMap,t(h.alphaMap,p.alphaMapTransform)),h.alphaTest>0&&(p.alphaTest.value=h.alphaTest)}function c(p,h){p.diffuse.value.copy(h.color),p.opacity.value=h.opacity,p.rotation.value=h.rotation,h.map&&(p.map.value=h.map,t(h.map,p.mapTransform)),h.alphaMap&&(p.alphaMap.value=h.alphaMap,t(h.alphaMap,p.alphaMapTransform)),h.alphaTest>0&&(p.alphaTest.value=h.alphaTest)}function u(p,h){p.specular.value.copy(h.specular),p.shininess.value=Math.max(h.shininess,1e-4)}function f(p,h){h.gradientMap&&(p.gradientMap.value=h.gradientMap)}function d(p,h){p.metalness.value=h.metalness,h.metalnessMap&&(p.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,p.metalnessMapTransform)),p.roughness.value=h.roughness,h.roughnessMap&&(p.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,p.roughnessMapTransform)),h.envMap&&(p.envMapIntensity.value=h.envMapIntensity)}function m(p,h,S){p.ior.value=h.ior,h.sheen>0&&(p.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),p.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(p.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,p.sheenColorMapTransform)),h.sheenRoughnessMap&&(p.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,p.sheenRoughnessMapTransform))),h.clearcoat>0&&(p.clearcoat.value=h.clearcoat,p.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(p.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,p.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(p.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===hn&&p.clearcoatNormalScale.value.negate())),h.dispersion>0&&(p.dispersion.value=h.dispersion),h.iridescence>0&&(p.iridescence.value=h.iridescence,p.iridescenceIOR.value=h.iridescenceIOR,p.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(p.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,p.iridescenceMapTransform)),h.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),h.transmission>0&&(p.transmission.value=h.transmission,p.transmissionSamplerMap.value=S.texture,p.transmissionSamplerSize.value.set(S.width,S.height),h.transmissionMap&&(p.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,p.transmissionMapTransform)),p.thickness.value=h.thickness,h.thicknessMap&&(p.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=h.attenuationDistance,p.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(p.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(p.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=h.specularIntensity,p.specularColor.value.copy(h.specularColor),h.specularColorMap&&(p.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,p.specularColorMapTransform)),h.specularIntensityMap&&(p.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,h){h.matcap&&(p.matcap.value=h.matcap)}function _(p,h){const S=e.get(h).light;p.referencePosition.value.setFromMatrixPosition(S.matrixWorld),p.nearDistance.value=S.shadow.camera.near,p.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function jb(n,e,t,i){let r={},s={},o=[];const a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(S,y){const M=y.program;i.uniformBlockBinding(S,M)}function c(S,y){let M=r[S.id];M===void 0&&(g(S),M=u(S),r[S.id]=M,S.addEventListener("dispose",p));const D=y.program;i.updateUBOMapping(S,D);const L=e.render.frame;s[S.id]!==L&&(d(S),s[S.id]=L)}function u(S){const y=f();S.__bindingPointIndex=y;const M=n.createBuffer(),D=S.__size,L=S.usage;return n.bindBuffer(n.UNIFORM_BUFFER,M),n.bufferData(n.UNIFORM_BUFFER,D,L),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,y,M),M}function f(){for(let S=0;S<a;S++)if(o.indexOf(S)===-1)return o.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(S){const y=r[S.id],M=S.uniforms,D=S.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let L=0,R=M.length;L<R;L++){const P=Array.isArray(M[L])?M[L]:[M[L]];for(let E=0,v=P.length;E<v;E++){const U=P[E];if(m(U,L,E,D)===!0){const T=U.__offset,I=Array.isArray(U.value)?U.value:[U.value];let O=0;for(let G=0;G<I.length;G++){const k=I[G],K=_(k);typeof k=="number"||typeof k=="boolean"?(U.__data[0]=k,n.bufferSubData(n.UNIFORM_BUFFER,T+O,U.__data)):k.isMatrix3?(U.__data[0]=k.elements[0],U.__data[1]=k.elements[1],U.__data[2]=k.elements[2],U.__data[3]=0,U.__data[4]=k.elements[3],U.__data[5]=k.elements[4],U.__data[6]=k.elements[5],U.__data[7]=0,U.__data[8]=k.elements[6],U.__data[9]=k.elements[7],U.__data[10]=k.elements[8],U.__data[11]=0):(k.toArray(U.__data,O),O+=K.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,T,U.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function m(S,y,M,D){const L=S.value,R=y+"_"+M;if(D[R]===void 0)return typeof L=="number"||typeof L=="boolean"?D[R]=L:D[R]=L.clone(),!0;{const P=D[R];if(typeof L=="number"||typeof L=="boolean"){if(P!==L)return D[R]=L,!0}else if(P.equals(L)===!1)return P.copy(L),!0}return!1}function g(S){const y=S.uniforms;let M=0;const D=16;for(let R=0,P=y.length;R<P;R++){const E=Array.isArray(y[R])?y[R]:[y[R]];for(let v=0,U=E.length;v<U;v++){const T=E[v],I=Array.isArray(T.value)?T.value:[T.value];for(let O=0,G=I.length;O<G;O++){const k=I[O],K=_(k),H=M%D,me=H%K.boundary,ve=H+me;M+=me,ve!==0&&D-ve<K.storage&&(M+=D-ve),T.__data=new Float32Array(K.storage/Float32Array.BYTES_PER_ELEMENT),T.__offset=M,M+=K.storage}}}const L=M%D;return L>0&&(M+=D-L),S.__size=M,S.__cache={},this}function _(S){const y={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(y.boundary=4,y.storage=4):S.isVector2?(y.boundary=8,y.storage=8):S.isVector3||S.isColor?(y.boundary=16,y.storage=12):S.isVector4?(y.boundary=16,y.storage=16):S.isMatrix3?(y.boundary=48,y.storage=48):S.isMatrix4?(y.boundary=64,y.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),y}function p(S){const y=S.target;y.removeEventListener("dispose",p);const M=o.indexOf(y.__bindingPointIndex);o.splice(M,1),n.deleteBuffer(r[y.id]),delete r[y.id],delete s[y.id]}function h(){for(const S in r)n.deleteBuffer(r[S]);o=[],r={},s={}}return{bind:l,update:c,dispose:h}}class Zb{constructor(e={}){const{canvas:t=wx(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext!="undefined"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=o;const g=new Uint32Array(4),_=new Int32Array(4);let p=null,h=null;const S=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=vn,this.toneMapping=Vi,this.toneMappingExposure=1;const M=this;let D=!1,L=0,R=0,P=null,E=-1,v=null;const U=new At,T=new At;let I=null;const O=new Qe(0);let G=0,k=t.width,K=t.height,H=1,me=null,ve=null;const Se=new At(0,0,k,K),Fe=new At(0,0,k,K);let Ve=!1;const se=new Qp;let V=!1,ce=!1;this.transmissionResolutionScale=1;const ue=new Et,Y=new Et,ie=new Z,de=new At,A={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let F=!1;function $(){return P===null?H:1}let C=i;function ae(b,W){return t.getContext(b,W)}try{const b={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Mu}`),t.addEventListener("webglcontextlost",he,!1),t.addEventListener("webglcontextrestored",Le,!1),t.addEventListener("webglcontextcreationerror",Re,!1),C===null){const W="webgl2";if(C=ae(W,b),C===null)throw ae(W)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let Q,le,ne,fe,q,w,x,B,j,re,te,xe,ge,Me,Ge,pe,Te,Be,Ie,be,Je,Xe,_t,z;function we(){Q=new aE(C),Q.init(),Xe=new Gb(C,Q),le=new tE(C,Q,e,Xe),ne=new Hb(C,Q),le.reverseDepthBuffer&&d&&ne.buffers.depth.setReversed(!0),fe=new uE(C),q=new Cb,w=new Vb(C,Q,ne,q,le,Xe,fe),x=new iE(M),B=new oE(M),j=new _y(C),_t=new QS(C,j),re=new lE(C,j,fe,_t),te=new dE(C,re,j,fe),Ie=new fE(C,le,w),pe=new nE(q),xe=new Ab(M,x,B,Q,le,_t,pe),ge=new Kb(M,q),Me=new Pb,Ge=new Fb(Q),Be=new JS(M,x,B,ne,te,m,l),Te=new kb(M,te,le),z=new jb(C,fe,le,ne),be=new eE(C,Q,fe),Je=new cE(C,Q,fe),fe.programs=xe.programs,M.capabilities=le,M.extensions=Q,M.properties=q,M.renderLists=Me,M.shadowMap=Te,M.state=ne,M.info=fe}we();const oe=new qb(M,C);this.xr=oe,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){const b=Q.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){const b=Q.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(b){b!==void 0&&(H=b,this.setSize(k,K,!1))},this.getSize=function(b){return b.set(k,K)},this.setSize=function(b,W,J=!0){if(oe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}k=b,K=W,t.width=Math.floor(b*H),t.height=Math.floor(W*H),J===!0&&(t.style.width=b+"px",t.style.height=W+"px"),this.setViewport(0,0,b,W)},this.getDrawingBufferSize=function(b){return b.set(k*H,K*H).floor()},this.setDrawingBufferSize=function(b,W,J){k=b,K=W,H=J,t.width=Math.floor(b*J),t.height=Math.floor(W*J),this.setViewport(0,0,b,W)},this.getCurrentViewport=function(b){return b.copy(U)},this.getViewport=function(b){return b.copy(Se)},this.setViewport=function(b,W,J,ee){b.isVector4?Se.set(b.x,b.y,b.z,b.w):Se.set(b,W,J,ee),ne.viewport(U.copy(Se).multiplyScalar(H).round())},this.getScissor=function(b){return b.copy(Fe)},this.setScissor=function(b,W,J,ee){b.isVector4?Fe.set(b.x,b.y,b.z,b.w):Fe.set(b,W,J,ee),ne.scissor(T.copy(Fe).multiplyScalar(H).round())},this.getScissorTest=function(){return Ve},this.setScissorTest=function(b){ne.setScissorTest(Ve=b)},this.setOpaqueSort=function(b){me=b},this.setTransparentSort=function(b){ve=b},this.getClearColor=function(b){return b.copy(Be.getClearColor())},this.setClearColor=function(){Be.setClearColor.apply(Be,arguments)},this.getClearAlpha=function(){return Be.getClearAlpha()},this.setClearAlpha=function(){Be.setClearAlpha.apply(Be,arguments)},this.clear=function(b=!0,W=!0,J=!0){let ee=0;if(b){let X=!1;if(P!==null){const _e=P.texture.format;X=_e===Au||_e===wu||_e===Tu}if(X){const _e=P.texture.type,Ae=_e===Si||_e===br||_e===no||_e===os||_e===Eu||_e===bu,De=Be.getClearColor(),Ue=Be.getClearAlpha(),We=De.r,$e=De.g,ke=De.b;Ae?(g[0]=We,g[1]=$e,g[2]=ke,g[3]=Ue,C.clearBufferuiv(C.COLOR,0,g)):(_[0]=We,_[1]=$e,_[2]=ke,_[3]=Ue,C.clearBufferiv(C.COLOR,0,_))}else ee|=C.COLOR_BUFFER_BIT}W&&(ee|=C.DEPTH_BUFFER_BIT),J&&(ee|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),C.clear(ee)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",he,!1),t.removeEventListener("webglcontextrestored",Le,!1),t.removeEventListener("webglcontextcreationerror",Re,!1),Be.dispose(),Me.dispose(),Ge.dispose(),q.dispose(),x.dispose(),B.dispose(),te.dispose(),_t.dispose(),z.dispose(),xe.dispose(),oe.dispose(),oe.removeEventListener("sessionstart",Du),oe.removeEventListener("sessionend",Uu),qi.stop()};function he(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),D=!0}function Le(){console.log("THREE.WebGLRenderer: Context Restored."),D=!1;const b=fe.autoReset,W=Te.enabled,J=Te.autoUpdate,ee=Te.needsUpdate,X=Te.type;we(),fe.autoReset=b,Te.enabled=W,Te.autoUpdate=J,Te.needsUpdate=ee,Te.type=X}function Re(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function Ye(b){const W=b.target;W.removeEventListener("dispose",Ye),bt(W)}function bt(b){$t(b),q.remove(b)}function $t(b){const W=q.get(b).programs;W!==void 0&&(W.forEach(function(J){xe.releaseProgram(J)}),b.isShaderMaterial&&xe.releaseShaderCache(b))}this.renderBufferDirect=function(b,W,J,ee,X,_e){W===null&&(W=A);const Ae=X.isMesh&&X.matrixWorld.determinant()<0,De=um(b,W,J,ee,X);ne.setMaterial(ee,Ae);let Ue=J.index,We=1;if(ee.wireframe===!0){if(Ue=re.getWireframeAttribute(J),Ue===void 0)return;We=2}const $e=J.drawRange,ke=J.attributes.position;let it=$e.start*We,at=($e.start+$e.count)*We;_e!==null&&(it=Math.max(it,_e.start*We),at=Math.min(at,(_e.start+_e.count)*We)),Ue!==null?(it=Math.max(it,0),at=Math.min(at,Ue.count)):ke!=null&&(it=Math.max(it,0),at=Math.min(at,ke.count));const Lt=at-it;if(Lt<0||Lt===1/0)return;_t.setup(X,ee,De,J,Ue);let Tt,st=be;if(Ue!==null&&(Tt=j.get(Ue),st=Je,st.setIndex(Tt)),X.isMesh)ee.wireframe===!0?(ne.setLineWidth(ee.wireframeLinewidth*$()),st.setMode(C.LINES)):st.setMode(C.TRIANGLES);else if(X.isLine){let He=ee.linewidth;He===void 0&&(He=1),ne.setLineWidth(He*$()),X.isLineSegments?st.setMode(C.LINES):X.isLineLoop?st.setMode(C.LINE_LOOP):st.setMode(C.LINE_STRIP)}else X.isPoints?st.setMode(C.POINTS):X.isSprite&&st.setMode(C.TRIANGLES);if(X.isBatchedMesh)if(X._multiDrawInstances!==null)st.renderMultiDrawInstances(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount,X._multiDrawInstances);else if(Q.get("WEBGL_multi_draw"))st.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{const He=X._multiDrawStarts,Ht=X._multiDrawCounts,lt=X._multiDrawCount,kn=Ue?j.get(Ue).bytesPerElement:1,Rr=q.get(ee).currentProgram.getUniforms();for(let pn=0;pn<lt;pn++)Rr.setValue(C,"_gl_DrawID",pn),st.render(He[pn]/kn,Ht[pn])}else if(X.isInstancedMesh)st.renderInstances(it,Lt,X.count);else if(J.isInstancedBufferGeometry){const He=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,Ht=Math.min(J.instanceCount,He);st.renderInstances(it,Lt,Ht)}else st.render(it,Lt)};function ft(b,W,J){b.transparent===!0&&b.side===cn&&b.forceSinglePass===!1?(b.side=hn,b.needsUpdate=!0,vo(b,W,J),b.side=Xi,b.needsUpdate=!0,vo(b,W,J),b.side=cn):vo(b,W,J)}this.compile=function(b,W,J=null){J===null&&(J=b),h=Ge.get(J),h.init(W),y.push(h),J.traverseVisible(function(X){X.isLight&&X.layers.test(W.layers)&&(h.pushLight(X),X.castShadow&&h.pushShadow(X))}),b!==J&&b.traverseVisible(function(X){X.isLight&&X.layers.test(W.layers)&&(h.pushLight(X),X.castShadow&&h.pushShadow(X))}),h.setupLights();const ee=new Set;return b.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;const _e=X.material;if(_e)if(Array.isArray(_e))for(let Ae=0;Ae<_e.length;Ae++){const De=_e[Ae];ft(De,J,X),ee.add(De)}else ft(_e,J,X),ee.add(_e)}),y.pop(),h=null,ee},this.compileAsync=function(b,W,J=null){const ee=this.compile(b,W,J);return new Promise(X=>{function _e(){if(ee.forEach(function(Ae){q.get(Ae).currentProgram.isReady()&&ee.delete(Ae)}),ee.size===0){X(b);return}setTimeout(_e,10)}Q.get("KHR_parallel_shader_compile")!==null?_e():setTimeout(_e,10)})};let Bn=null;function ri(b){Bn&&Bn(b)}function Du(){qi.stop()}function Uu(){qi.start()}const qi=new im;qi.setAnimationLoop(ri),typeof self!="undefined"&&qi.setContext(self),this.setAnimationLoop=function(b){Bn=b,oe.setAnimationLoop(b),b===null?qi.stop():qi.start()},oe.addEventListener("sessionstart",Du),oe.addEventListener("sessionend",Uu),this.render=function(b,W){if(W!==void 0&&W.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),oe.enabled===!0&&oe.isPresenting===!0&&(oe.cameraAutoUpdate===!0&&oe.updateCamera(W),W=oe.getCamera()),b.isScene===!0&&b.onBeforeRender(M,b,W,P),h=Ge.get(b,y.length),h.init(W),y.push(h),Y.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),se.setFromProjectionMatrix(Y),ce=this.localClippingEnabled,V=pe.init(this.clippingPlanes,ce),p=Me.get(b,S.length),p.init(),S.push(p),oe.enabled===!0&&oe.isPresenting===!0){const _e=M.xr.getDepthSensingMesh();_e!==null&&Ja(_e,W,-1/0,M.sortObjects)}Ja(b,W,0,M.sortObjects),p.finish(),M.sortObjects===!0&&p.sort(me,ve),F=oe.enabled===!1||oe.isPresenting===!1||oe.hasDepthSensing()===!1,F&&Be.addToRenderList(p,b),this.info.render.frame++,V===!0&&pe.beginShadows();const J=h.state.shadowsArray;Te.render(J,b,W),V===!0&&pe.endShadows(),this.info.autoReset===!0&&this.info.reset();const ee=p.opaque,X=p.transmissive;if(h.setupLights(),W.isArrayCamera){const _e=W.cameras;if(X.length>0)for(let Ae=0,De=_e.length;Ae<De;Ae++){const Ue=_e[Ae];Nu(ee,X,b,Ue)}F&&Be.render(b);for(let Ae=0,De=_e.length;Ae<De;Ae++){const Ue=_e[Ae];Iu(p,b,Ue,Ue.viewport)}}else X.length>0&&Nu(ee,X,b,W),F&&Be.render(b),Iu(p,b,W);P!==null&&R===0&&(w.updateMultisampleRenderTarget(P),w.updateRenderTargetMipmap(P)),b.isScene===!0&&b.onAfterRender(M,b,W),_t.resetDefaultState(),E=-1,v=null,y.pop(),y.length>0?(h=y[y.length-1],V===!0&&pe.setGlobalState(M.clippingPlanes,h.state.camera)):h=null,S.pop(),S.length>0?p=S[S.length-1]:p=null};function Ja(b,W,J,ee){if(b.visible===!1)return;if(b.layers.test(W.layers)){if(b.isGroup)J=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(W);else if(b.isLight)h.pushLight(b),b.castShadow&&h.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||se.intersectsSprite(b)){ee&&de.setFromMatrixPosition(b.matrixWorld).applyMatrix4(Y);const Ae=te.update(b),De=b.material;De.visible&&p.push(b,Ae,De,J,de.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||se.intersectsObject(b))){const Ae=te.update(b),De=b.material;if(ee&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),de.copy(b.boundingSphere.center)):(Ae.boundingSphere===null&&Ae.computeBoundingSphere(),de.copy(Ae.boundingSphere.center)),de.applyMatrix4(b.matrixWorld).applyMatrix4(Y)),Array.isArray(De)){const Ue=Ae.groups;for(let We=0,$e=Ue.length;We<$e;We++){const ke=Ue[We],it=De[ke.materialIndex];it&&it.visible&&p.push(b,Ae,it,J,de.z,ke)}}else De.visible&&p.push(b,Ae,De,J,de.z,null)}}const _e=b.children;for(let Ae=0,De=_e.length;Ae<De;Ae++)Ja(_e[Ae],W,J,ee)}function Iu(b,W,J,ee){const X=b.opaque,_e=b.transmissive,Ae=b.transparent;h.setupLightsView(J),V===!0&&pe.setGlobalState(M.clippingPlanes,J),ee&&ne.viewport(U.copy(ee)),X.length>0&&_o(X,W,J),_e.length>0&&_o(_e,W,J),Ae.length>0&&_o(Ae,W,J),ne.buffers.depth.setTest(!0),ne.buffers.depth.setMask(!0),ne.buffers.color.setMask(!0),ne.setPolygonOffset(!1)}function Nu(b,W,J,ee){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;h.state.transmissionRenderTarget[ee.id]===void 0&&(h.state.transmissionRenderTarget[ee.id]=new Tr(1,1,{generateMipmaps:!0,type:Q.has("EXT_color_buffer_half_float")||Q.has("EXT_color_buffer_float")?uo:Si,minFilter:gr,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ot.workingColorSpace}));const _e=h.state.transmissionRenderTarget[ee.id],Ae=ee.viewport||U;_e.setSize(Ae.z*M.transmissionResolutionScale,Ae.w*M.transmissionResolutionScale);const De=M.getRenderTarget();M.setRenderTarget(_e),M.getClearColor(O),G=M.getClearAlpha(),G<1&&M.setClearColor(16777215,.5),M.clear(),F&&Be.render(J);const Ue=M.toneMapping;M.toneMapping=Vi;const We=ee.viewport;if(ee.viewport!==void 0&&(ee.viewport=void 0),h.setupLightsView(ee),V===!0&&pe.setGlobalState(M.clippingPlanes,ee),_o(b,J,ee),w.updateMultisampleRenderTarget(_e),w.updateRenderTargetMipmap(_e),Q.has("WEBGL_multisampled_render_to_texture")===!1){let $e=!1;for(let ke=0,it=W.length;ke<it;ke++){const at=W[ke],Lt=at.object,Tt=at.geometry,st=at.material,He=at.group;if(st.side===cn&&Lt.layers.test(ee.layers)){const Ht=st.side;st.side=hn,st.needsUpdate=!0,Fu(Lt,J,ee,Tt,st,He),st.side=Ht,st.needsUpdate=!0,$e=!0}}$e===!0&&(w.updateMultisampleRenderTarget(_e),w.updateRenderTargetMipmap(_e))}M.setRenderTarget(De),M.setClearColor(O,G),We!==void 0&&(ee.viewport=We),M.toneMapping=Ue}function _o(b,W,J){const ee=W.isScene===!0?W.overrideMaterial:null;for(let X=0,_e=b.length;X<_e;X++){const Ae=b[X],De=Ae.object,Ue=Ae.geometry,We=ee===null?Ae.material:ee,$e=Ae.group;De.layers.test(J.layers)&&Fu(De,W,J,Ue,We,$e)}}function Fu(b,W,J,ee,X,_e){b.onBeforeRender(M,W,J,ee,X,_e),b.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),X.onBeforeRender(M,W,J,ee,b,_e),X.transparent===!0&&X.side===cn&&X.forceSinglePass===!1?(X.side=hn,X.needsUpdate=!0,M.renderBufferDirect(J,W,ee,X,b,_e),X.side=Xi,X.needsUpdate=!0,M.renderBufferDirect(J,W,ee,X,b,_e),X.side=cn):M.renderBufferDirect(J,W,ee,X,b,_e),b.onAfterRender(M,W,J,ee,X,_e)}function vo(b,W,J){W.isScene!==!0&&(W=A);const ee=q.get(b),X=h.state.lights,_e=h.state.shadowsArray,Ae=X.state.version,De=xe.getParameters(b,X.state,_e,W,J),Ue=xe.getProgramCacheKey(De);let We=ee.programs;ee.environment=b.isMeshStandardMaterial?W.environment:null,ee.fog=W.fog,ee.envMap=(b.isMeshStandardMaterial?B:x).get(b.envMap||ee.environment),ee.envMapRotation=ee.environment!==null&&b.envMap===null?W.environmentRotation:b.envMapRotation,We===void 0&&(b.addEventListener("dispose",Ye),We=new Map,ee.programs=We);let $e=We.get(Ue);if($e!==void 0){if(ee.currentProgram===$e&&ee.lightsStateVersion===Ae)return Bu(b,De),$e}else De.uniforms=xe.getUniforms(b),b.onBeforeCompile(De,M),$e=xe.acquireProgram(De,Ue),We.set(Ue,$e),ee.uniforms=De.uniforms;const ke=ee.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(ke.clippingPlanes=pe.uniform),Bu(b,De),ee.needsLights=dm(b),ee.lightsStateVersion=Ae,ee.needsLights&&(ke.ambientLightColor.value=X.state.ambient,ke.lightProbe.value=X.state.probe,ke.directionalLights.value=X.state.directional,ke.directionalLightShadows.value=X.state.directionalShadow,ke.spotLights.value=X.state.spot,ke.spotLightShadows.value=X.state.spotShadow,ke.rectAreaLights.value=X.state.rectArea,ke.ltc_1.value=X.state.rectAreaLTC1,ke.ltc_2.value=X.state.rectAreaLTC2,ke.pointLights.value=X.state.point,ke.pointLightShadows.value=X.state.pointShadow,ke.hemisphereLights.value=X.state.hemi,ke.directionalShadowMap.value=X.state.directionalShadowMap,ke.directionalShadowMatrix.value=X.state.directionalShadowMatrix,ke.spotShadowMap.value=X.state.spotShadowMap,ke.spotLightMatrix.value=X.state.spotLightMatrix,ke.spotLightMap.value=X.state.spotLightMap,ke.pointShadowMap.value=X.state.pointShadowMap,ke.pointShadowMatrix.value=X.state.pointShadowMatrix),ee.currentProgram=$e,ee.uniformsList=null,$e}function Ou(b){if(b.uniformsList===null){const W=b.currentProgram.getUniforms();b.uniformsList=oa.seqWithValue(W.seq,b.uniforms)}return b.uniformsList}function Bu(b,W){const J=q.get(b);J.outputColorSpace=W.outputColorSpace,J.batching=W.batching,J.batchingColor=W.batchingColor,J.instancing=W.instancing,J.instancingColor=W.instancingColor,J.instancingMorph=W.instancingMorph,J.skinning=W.skinning,J.morphTargets=W.morphTargets,J.morphNormals=W.morphNormals,J.morphColors=W.morphColors,J.morphTargetsCount=W.morphTargetsCount,J.numClippingPlanes=W.numClippingPlanes,J.numIntersection=W.numClipIntersection,J.vertexAlphas=W.vertexAlphas,J.vertexTangents=W.vertexTangents,J.toneMapping=W.toneMapping}function um(b,W,J,ee,X){W.isScene!==!0&&(W=A),w.resetTextureUnits();const _e=W.fog,Ae=ee.isMeshStandardMaterial?W.environment:null,De=P===null?M.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:ls,Ue=(ee.isMeshStandardMaterial?B:x).get(ee.envMap||Ae),We=ee.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,$e=!!J.attributes.tangent&&(!!ee.normalMap||ee.anisotropy>0),ke=!!J.morphAttributes.position,it=!!J.morphAttributes.normal,at=!!J.morphAttributes.color;let Lt=Vi;ee.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(Lt=M.toneMapping);const Tt=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,st=Tt!==void 0?Tt.length:0,He=q.get(ee),Ht=h.state.lights;if(V===!0&&(ce===!0||b!==v)){const Jt=b===v&&ee.id===E;pe.setState(ee,b,Jt)}let lt=!1;ee.version===He.__version?(He.needsLights&&He.lightsStateVersion!==Ht.state.version||He.outputColorSpace!==De||X.isBatchedMesh&&He.batching===!1||!X.isBatchedMesh&&He.batching===!0||X.isBatchedMesh&&He.batchingColor===!0&&X.colorTexture===null||X.isBatchedMesh&&He.batchingColor===!1&&X.colorTexture!==null||X.isInstancedMesh&&He.instancing===!1||!X.isInstancedMesh&&He.instancing===!0||X.isSkinnedMesh&&He.skinning===!1||!X.isSkinnedMesh&&He.skinning===!0||X.isInstancedMesh&&He.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&He.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&He.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&He.instancingMorph===!1&&X.morphTexture!==null||He.envMap!==Ue||ee.fog===!0&&He.fog!==_e||He.numClippingPlanes!==void 0&&(He.numClippingPlanes!==pe.numPlanes||He.numIntersection!==pe.numIntersection)||He.vertexAlphas!==We||He.vertexTangents!==$e||He.morphTargets!==ke||He.morphNormals!==it||He.morphColors!==at||He.toneMapping!==Lt||He.morphTargetsCount!==st)&&(lt=!0):(lt=!0,He.__version=ee.version);let kn=He.currentProgram;lt===!0&&(kn=vo(ee,W,X));let Rr=!1,pn=!1,gs=!1;const yt=kn.getUniforms(),En=He.uniforms;if(ne.useProgram(kn.program)&&(Rr=!0,pn=!0,gs=!0),ee.id!==E&&(E=ee.id,pn=!0),Rr||v!==b){ne.buffers.depth.getReversed()?(ue.copy(b.projectionMatrix),Cx(ue),Rx(ue),yt.setValue(C,"projectionMatrix",ue)):yt.setValue(C,"projectionMatrix",b.projectionMatrix),yt.setValue(C,"viewMatrix",b.matrixWorldInverse);const an=yt.map.cameraPosition;an!==void 0&&an.setValue(C,ie.setFromMatrixPosition(b.matrixWorld)),le.logarithmicDepthBuffer&&yt.setValue(C,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(ee.isMeshPhongMaterial||ee.isMeshToonMaterial||ee.isMeshLambertMaterial||ee.isMeshBasicMaterial||ee.isMeshStandardMaterial||ee.isShaderMaterial)&&yt.setValue(C,"isOrthographic",b.isOrthographicCamera===!0),v!==b&&(v=b,pn=!0,gs=!0)}if(X.isSkinnedMesh){yt.setOptional(C,X,"bindMatrix"),yt.setOptional(C,X,"bindMatrixInverse");const Jt=X.skeleton;Jt&&(Jt.boneTexture===null&&Jt.computeBoneTexture(),yt.setValue(C,"boneTexture",Jt.boneTexture,w))}X.isBatchedMesh&&(yt.setOptional(C,X,"batchingTexture"),yt.setValue(C,"batchingTexture",X._matricesTexture,w),yt.setOptional(C,X,"batchingIdTexture"),yt.setValue(C,"batchingIdTexture",X._indirectTexture,w),yt.setOptional(C,X,"batchingColorTexture"),X._colorsTexture!==null&&yt.setValue(C,"batchingColorTexture",X._colorsTexture,w));const bn=J.morphAttributes;if((bn.position!==void 0||bn.normal!==void 0||bn.color!==void 0)&&Ie.update(X,J,kn),(pn||He.receiveShadow!==X.receiveShadow)&&(He.receiveShadow=X.receiveShadow,yt.setValue(C,"receiveShadow",X.receiveShadow)),ee.isMeshGouraudMaterial&&ee.envMap!==null&&(En.envMap.value=Ue,En.flipEnvMap.value=Ue.isCubeTexture&&Ue.isRenderTargetTexture===!1?-1:1),ee.isMeshStandardMaterial&&ee.envMap===null&&W.environment!==null&&(En.envMapIntensity.value=W.environmentIntensity),pn&&(yt.setValue(C,"toneMappingExposure",M.toneMappingExposure),He.needsLights&&fm(En,gs),_e&&ee.fog===!0&&ge.refreshFogUniforms(En,_e),ge.refreshMaterialUniforms(En,ee,H,K,h.state.transmissionRenderTarget[b.id]),oa.upload(C,Ou(He),En,w)),ee.isShaderMaterial&&ee.uniformsNeedUpdate===!0&&(oa.upload(C,Ou(He),En,w),ee.uniformsNeedUpdate=!1),ee.isSpriteMaterial&&yt.setValue(C,"center",X.center),yt.setValue(C,"modelViewMatrix",X.modelViewMatrix),yt.setValue(C,"normalMatrix",X.normalMatrix),yt.setValue(C,"modelMatrix",X.matrixWorld),ee.isShaderMaterial||ee.isRawShaderMaterial){const Jt=ee.uniformsGroups;for(let an=0,Qa=Jt.length;an<Qa;an++){const Yi=Jt[an];z.update(Yi,kn),z.bind(Yi,kn)}}return kn}function fm(b,W){b.ambientLightColor.needsUpdate=W,b.lightProbe.needsUpdate=W,b.directionalLights.needsUpdate=W,b.directionalLightShadows.needsUpdate=W,b.pointLights.needsUpdate=W,b.pointLightShadows.needsUpdate=W,b.spotLights.needsUpdate=W,b.spotLightShadows.needsUpdate=W,b.rectAreaLights.needsUpdate=W,b.hemisphereLights.needsUpdate=W}function dm(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return L},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(b,W,J){q.get(b.texture).__webglTexture=W,q.get(b.depthTexture).__webglTexture=J;const ee=q.get(b);ee.__hasExternalTextures=!0,ee.__autoAllocateDepthBuffer=J===void 0,ee.__autoAllocateDepthBuffer||Q.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ee.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(b,W){const J=q.get(b);J.__webglFramebuffer=W,J.__useDefaultFramebuffer=W===void 0};const hm=C.createFramebuffer();this.setRenderTarget=function(b,W=0,J=0){P=b,L=W,R=J;let ee=!0,X=null,_e=!1,Ae=!1;if(b){const Ue=q.get(b);if(Ue.__useDefaultFramebuffer!==void 0)ne.bindFramebuffer(C.FRAMEBUFFER,null),ee=!1;else if(Ue.__webglFramebuffer===void 0)w.setupRenderTarget(b);else if(Ue.__hasExternalTextures)w.rebindTextures(b,q.get(b.texture).__webglTexture,q.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){const ke=b.depthTexture;if(Ue.__boundDepthTexture!==ke){if(ke!==null&&q.has(ke)&&(b.width!==ke.image.width||b.height!==ke.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");w.setupDepthRenderbuffer(b)}}const We=b.texture;(We.isData3DTexture||We.isDataArrayTexture||We.isCompressedArrayTexture)&&(Ae=!0);const $e=q.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray($e[W])?X=$e[W][J]:X=$e[W],_e=!0):b.samples>0&&w.useMultisampledRTT(b)===!1?X=q.get(b).__webglMultisampledFramebuffer:Array.isArray($e)?X=$e[J]:X=$e,U.copy(b.viewport),T.copy(b.scissor),I=b.scissorTest}else U.copy(Se).multiplyScalar(H).floor(),T.copy(Fe).multiplyScalar(H).floor(),I=Ve;if(J!==0&&(X=hm),ne.bindFramebuffer(C.FRAMEBUFFER,X)&&ee&&ne.drawBuffers(b,X),ne.viewport(U),ne.scissor(T),ne.setScissorTest(I),_e){const Ue=q.get(b.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+W,Ue.__webglTexture,J)}else if(Ae){const Ue=q.get(b.texture),We=W;C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,Ue.__webglTexture,J,We)}else if(b!==null&&J!==0){const Ue=q.get(b.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,Ue.__webglTexture,J)}E=-1},this.readRenderTargetPixels=function(b,W,J,ee,X,_e,Ae){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let De=q.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Ae!==void 0&&(De=De[Ae]),De){ne.bindFramebuffer(C.FRAMEBUFFER,De);try{const Ue=b.texture,We=Ue.format,$e=Ue.type;if(!le.textureFormatReadable(We)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!le.textureTypeReadable($e)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=b.width-ee&&J>=0&&J<=b.height-X&&C.readPixels(W,J,ee,X,Xe.convert(We),Xe.convert($e),_e)}finally{const Ue=P!==null?q.get(P).__webglFramebuffer:null;ne.bindFramebuffer(C.FRAMEBUFFER,Ue)}}},this.readRenderTargetPixelsAsync=async function(b,W,J,ee,X,_e,Ae){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let De=q.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Ae!==void 0&&(De=De[Ae]),De){const Ue=b.texture,We=Ue.format,$e=Ue.type;if(!le.textureFormatReadable(We))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!le.textureTypeReadable($e))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(W>=0&&W<=b.width-ee&&J>=0&&J<=b.height-X){ne.bindFramebuffer(C.FRAMEBUFFER,De);const ke=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,ke),C.bufferData(C.PIXEL_PACK_BUFFER,_e.byteLength,C.STREAM_READ),C.readPixels(W,J,ee,X,Xe.convert(We),Xe.convert($e),0);const it=P!==null?q.get(P).__webglFramebuffer:null;ne.bindFramebuffer(C.FRAMEBUFFER,it);const at=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await Ax(C,at,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,ke),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,_e),C.deleteBuffer(ke),C.deleteSync(at),_e}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(b,W=null,J=0){b.isTexture!==!0&&(Yr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),W=arguments[0]||null,b=arguments[1]);const ee=Math.pow(2,-J),X=Math.floor(b.image.width*ee),_e=Math.floor(b.image.height*ee),Ae=W!==null?W.x:0,De=W!==null?W.y:0;w.setTexture2D(b,0),C.copyTexSubImage2D(C.TEXTURE_2D,J,0,0,Ae,De,X,_e),ne.unbindTexture()};const pm=C.createFramebuffer(),mm=C.createFramebuffer();this.copyTextureToTexture=function(b,W,J=null,ee=null,X=0,_e=null){b.isTexture!==!0&&(Yr("WebGLRenderer: copyTextureToTexture function signature has changed."),ee=arguments[0]||null,b=arguments[1],W=arguments[2],_e=arguments[3]||0,J=null),_e===null&&(X!==0?(Yr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),_e=X,X=0):_e=0);let Ae,De,Ue,We,$e,ke,it,at,Lt;const Tt=b.isCompressedTexture?b.mipmaps[_e]:b.image;if(J!==null)Ae=J.max.x-J.min.x,De=J.max.y-J.min.y,Ue=J.isBox3?J.max.z-J.min.z:1,We=J.min.x,$e=J.min.y,ke=J.isBox3?J.min.z:0;else{const bn=Math.pow(2,-X);Ae=Math.floor(Tt.width*bn),De=Math.floor(Tt.height*bn),b.isDataArrayTexture?Ue=Tt.depth:b.isData3DTexture?Ue=Math.floor(Tt.depth*bn):Ue=1,We=0,$e=0,ke=0}ee!==null?(it=ee.x,at=ee.y,Lt=ee.z):(it=0,at=0,Lt=0);const st=Xe.convert(W.format),He=Xe.convert(W.type);let Ht;W.isData3DTexture?(w.setTexture3D(W,0),Ht=C.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(w.setTexture2DArray(W,0),Ht=C.TEXTURE_2D_ARRAY):(w.setTexture2D(W,0),Ht=C.TEXTURE_2D),C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,W.flipY),C.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),C.pixelStorei(C.UNPACK_ALIGNMENT,W.unpackAlignment);const lt=C.getParameter(C.UNPACK_ROW_LENGTH),kn=C.getParameter(C.UNPACK_IMAGE_HEIGHT),Rr=C.getParameter(C.UNPACK_SKIP_PIXELS),pn=C.getParameter(C.UNPACK_SKIP_ROWS),gs=C.getParameter(C.UNPACK_SKIP_IMAGES);C.pixelStorei(C.UNPACK_ROW_LENGTH,Tt.width),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,Tt.height),C.pixelStorei(C.UNPACK_SKIP_PIXELS,We),C.pixelStorei(C.UNPACK_SKIP_ROWS,$e),C.pixelStorei(C.UNPACK_SKIP_IMAGES,ke);const yt=b.isDataArrayTexture||b.isData3DTexture,En=W.isDataArrayTexture||W.isData3DTexture;if(b.isDepthTexture){const bn=q.get(b),Jt=q.get(W),an=q.get(bn.__renderTarget),Qa=q.get(Jt.__renderTarget);ne.bindFramebuffer(C.READ_FRAMEBUFFER,an.__webglFramebuffer),ne.bindFramebuffer(C.DRAW_FRAMEBUFFER,Qa.__webglFramebuffer);for(let Yi=0;Yi<Ue;Yi++)yt&&(C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,q.get(b).__webglTexture,X,ke+Yi),C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,q.get(W).__webglTexture,_e,Lt+Yi)),C.blitFramebuffer(We,$e,Ae,De,it,at,Ae,De,C.DEPTH_BUFFER_BIT,C.NEAREST);ne.bindFramebuffer(C.READ_FRAMEBUFFER,null),ne.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else if(X!==0||b.isRenderTargetTexture||q.has(b)){const bn=q.get(b),Jt=q.get(W);ne.bindFramebuffer(C.READ_FRAMEBUFFER,pm),ne.bindFramebuffer(C.DRAW_FRAMEBUFFER,mm);for(let an=0;an<Ue;an++)yt?C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,bn.__webglTexture,X,ke+an):C.framebufferTexture2D(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,bn.__webglTexture,X),En?C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Jt.__webglTexture,_e,Lt+an):C.framebufferTexture2D(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,Jt.__webglTexture,_e),X!==0?C.blitFramebuffer(We,$e,Ae,De,it,at,Ae,De,C.COLOR_BUFFER_BIT,C.NEAREST):En?C.copyTexSubImage3D(Ht,_e,it,at,Lt+an,We,$e,Ae,De):C.copyTexSubImage2D(Ht,_e,it,at,We,$e,Ae,De);ne.bindFramebuffer(C.READ_FRAMEBUFFER,null),ne.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else En?b.isDataTexture||b.isData3DTexture?C.texSubImage3D(Ht,_e,it,at,Lt,Ae,De,Ue,st,He,Tt.data):W.isCompressedArrayTexture?C.compressedTexSubImage3D(Ht,_e,it,at,Lt,Ae,De,Ue,st,Tt.data):C.texSubImage3D(Ht,_e,it,at,Lt,Ae,De,Ue,st,He,Tt):b.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,_e,it,at,Ae,De,st,He,Tt.data):b.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,_e,it,at,Tt.width,Tt.height,st,Tt.data):C.texSubImage2D(C.TEXTURE_2D,_e,it,at,Ae,De,st,He,Tt);C.pixelStorei(C.UNPACK_ROW_LENGTH,lt),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,kn),C.pixelStorei(C.UNPACK_SKIP_PIXELS,Rr),C.pixelStorei(C.UNPACK_SKIP_ROWS,pn),C.pixelStorei(C.UNPACK_SKIP_IMAGES,gs),_e===0&&W.generateMipmaps&&C.generateMipmap(Ht),ne.unbindTexture()},this.copyTextureToTexture3D=function(b,W,J=null,ee=null,X=0){return b.isTexture!==!0&&(Yr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),J=arguments[0]||null,ee=arguments[1]||null,b=arguments[2],W=arguments[3],X=arguments[4]||0),Yr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(b,W,J,ee,X)},this.initRenderTarget=function(b){q.get(b).__webglFramebuffer===void 0&&w.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?w.setTextureCube(b,0):b.isData3DTexture?w.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?w.setTexture2DArray(b,0):w.setTexture2D(b,0),ne.unbindTexture()},this.resetState=function(){L=0,R=0,P=null,ne.reset(),_t.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return xi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=ot._getDrawingBufferColorSpace(e),t.unpackColorSpace=ot._getUnpackColorSpace()}}const Jb=`attribute vec3 position;\r
attribute vec2 uv;\r
varying vec2 vUv;\r
\r
void main() {\r
  vUv = uv;\r
  gl_Position = vec4(position.xy, 0.0, 1.0);\r
}\r
`,Qb=`precision mediump float;\r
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
`;function eT(n){const e=new Zb({antialias:!0,alpha:!0,powerPreference:"high-performance"});e.setPixelRatio(Math.min(window.devicePixelRatio||1,1.75)),e.setClearColor(0,0),e.autoClear=!1,e.domElement.style.width="100%",e.domElement.style.height="100%",e.domElement.style.display="block",n.appendChild(e.domElement);const t=new od,i=new An(42,1,.1,100);i.position.set(0,0,9.4),i.lookAt(0,0,0);const r=new od;new nm(-1,1,1,-1,0,1);const s=new On({vertexShader:Jb,fragmentShader:Qb,uniforms:{uTime:{value:0},uColorA:{value:new Qe("#040718")},uColorB:{value:new Qe("#1c2d68")}},depthTest:!1,depthWrite:!1}),o=new wr(2,2),a=new Vt(o,s);r.add(a);const l=new py,c=[];let u=0;function f(){const m=n.clientWidth||window.innerWidth,g=n.clientHeight||window.innerHeight;e.setSize(m,g,!1),i.aspect=m/Math.max(1,g),i.updateProjectionMatrix()}window.addEventListener("resize",f),f();function d(){u=requestAnimationFrame(d);const m=l.getDelta(),g=l.elapsedTime;s.uniforms.uTime.value=g;for(const _ of c)_(m,g);e.clear(),e.render(t,i)}return d(),{renderer:e,scene:t,camera:i,backgroundMaterial:s,onFrame(m){c.push(m)},dispose(){cancelAnimationFrame(u),window.removeEventListener("resize",f),o.dispose(),s.dispose(),e.dispose(),e.domElement.parentElement===n&&n.removeChild(e.domElement)}}}const tT=`attribute vec3 position;\r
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
`,nT=`precision mediump float;\r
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
`;function iT(n){return new On({vertexShader:tT,fragmentShader:nT,uniforms:{uTime:{value:0},uSpeed:{value:Ct.shaders.flowSpeed},uColor:{value:n.clone()}},transparent:!0,depthWrite:!1,blending:Sa})}function rT(n,e){n.uniforms.uTime.value=e}const sT=`attribute vec3 position;\r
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
`,oT=`precision mediump float;\r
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
`;function aT(){const e=new Uint8Array(16384);for(let i=0;i<64;i+=1)for(let r=0;r<64;r+=1){const s=Math.sin(r*12.9898+i*78.233)*43758.5453,o=Math.floor((.5+.5*Math.sin(s))*255),a=(i*64+r)*4;e[a]=o,e[a+1]=o,e[a+2]=o,e[a+3]=255}const t=new ey(e,64,64,Dn);return t.wrapS=to,t.wrapT=to,t.minFilter=Ln,t.magFilter=Ln,t.needsUpdate=!0,t}function lT(n,e){return new On({vertexShader:sT,fragmentShader:oT,uniforms:{uTime:{value:0},uHover:{value:0},uSelected:{value:0},uTint:{value:n.clone()},uNoise:{value:e}},transparent:!0,side:cn,depthWrite:!1})}function cT(n,e,t){n.uniforms.uHover.value=e?1:0,n.uniforms.uSelected.value=t?1:0}function uT(n,e){n.uniforms.uTime.value=e}const fT=""+new URL("board-atlas-DPEnQ_sT.png",import.meta.url).href,dT=""+new URL("board-frame-CPvud_F1.png",import.meta.url).href,hT=19/677;function Gd(n){const e=new dy().load(n);return e.colorSpace=vn,e.anisotropy=4,e.needsUpdate=!0,e}function pT(){return{atlas:Gd(fT),frame:Gd(dT)}}function mT(n,e,t){const i=r=>Math.max(0,Math.min(3,Math.round(r/Math.max(1,t-1)*3)));return{col:i(e),row:i(n)}}function gT(n,e){const t=n.getAttribute("uv"),i=e.col/4,r=(3-e.row)/4;for(let s=0;s<t.count;s+=1)t.setXY(s,i+t.getX(s)/4,r+t.getY(s)/4);t.needsUpdate=!0}const Wd={dawn:"#ffd98a",tide:"#7fe8e0",shade:"#b79cff"},_T={player:"#8ee8ff",ai:"#ff9ec7"},Cs=.98;class vT{constructor(e,t){nt(this,"scene");nt(this,"camera");nt(this,"root",new jr);nt(this,"cellMeshes",[]);nt(this,"cellGeometries",[]);nt(this,"pickMeshes",[]);nt(this,"pickMaterial",new dr({visible:!1,side:cn}));nt(this,"starVisuals",new Map);nt(this,"noise",aT());nt(this,"cardGeometry",new wr(1,1));nt(this,"pipGeometry",new Ru(1,8,6));nt(this,"borderGeometry",new oy(new wr(1,1)));nt(this,"boardTextures",pT());nt(this,"frameMaterial",new dr({map:this.boardTextures.frame,transparent:!0,opacity:.96,side:cn,depthWrite:!1}));nt(this,"borderMaterial",new em({color:"#8a7448",transparent:!0,opacity:.5}));nt(this,"flowMaterial",iT(new Qe("#8fe9ff")));nt(this,"frameMesh",null);nt(this,"lineMesh",null);nt(this,"size",0);nt(this,"cell",1.2);nt(this,"signature","");nt(this,"hoverUid",null);nt(this,"selectedUid",null);nt(this,"hoverState",null);this.scene=e,this.camera=t,e.add(this.root)}worldOf(e,t){const i=(this.size-1)/2;return new Z((t-i)*this.cell,(i-e)*this.cell,0)}clearGroup(){this.cellMeshes.forEach(e=>{e.material.dispose()}),this.root.clear(),this.cellMeshes.length=0,this.cellGeometries.forEach(e=>e.dispose()),this.cellGeometries.length=0,this.pickMeshes.length=0,this.frameMesh=null,this.starVisuals.forEach(e=>e.material.dispose()),this.starVisuals.clear(),this.lineMesh!==null&&(this.lineMesh.geometry.dispose(),this.lineMesh=null)}rebuild(e){this.clearGroup(),this.size=e,this.cell=e<=4?1.35:1.12,this.signature="";for(let r=0;r<e;r+=1)for(let s=0;s<e;s+=1){const o=this.worldOf(r,s),a=this.cardGeometry.clone();gT(a,mT(r,s,e)),this.cellGeometries.push(a);const l=new Vt(a,this.makeCellMaterial());l.scale.set(this.cell*Cs,this.cell*Cs,1),l.position.copy(o),l.userData.row=r,l.userData.col=s,this.root.add(l),this.cellMeshes.push(l);const c=new Vt(this.cardGeometry,this.pickMaterial);c.scale.set(this.cell*.98,this.cell*.98,1),c.position.copy(o),c.userData.row=r,c.userData.col=s,this.root.add(c),this.pickMeshes.push(c);const u=new fd(this.borderGeometry,this.borderMaterial);u.scale.set(this.cell*Cs,this.cell*Cs,1),u.position.copy(o),u.position.z+=.01,this.root.add(u)}const i=(this.cell*(e-1)+this.cell*Cs)/(1-hT*2);this.frameMesh=new Vt(this.cardGeometry,this.frameMaterial),this.frameMesh.scale.set(i,i,1),this.frameMesh.position.z=-.05,this.root.add(this.frameMesh)}makeCellMaterial(){return new dr({map:this.boardTextures.atlas,color:"#ffffff",transparent:!0,opacity:.94,side:cn,depthWrite:!1})}stateSignature(e){const t=[`s${e.size}`,`t${e.turn}`,`p${e.phase}`];for(let i=0;i<e.size;i+=1)for(let r=0;r<e.size;r+=1){const s=Fn(e,i,r);if(s===null)continue;const o=s.star;if(o===null)t.push(`${i}.${r}.e.${s.sealedUntilPlayerTurn}`);else{const a=_i.map(l=>o.ports[l]?"1":"0").join("");t.push(`${i}.${r}.${o.uid}.${o.faction}.${o.hue}.${o.lum}.${a}`)}}return t.join("|")}createStarVisual(e){const t=new jr;t.position.copy(this.worldOf(e.row,e.col));const i=new Vt(this.cardGeometry,new dr({color:_T[e.faction],transparent:!0,opacity:.28,side:cn,depthWrite:!1}));i.scale.set(this.cell*.86,this.cell*.86,1),i.position.z=-.02,t.add(i);const r=lT(new Qe(Wd[e.hue]),this.noise),s=new Vt(this.cardGeometry,r);s.scale.set(this.cell*.78,this.cell*.78,1),t.add(s);const o=new dr({color:Wd[e.hue]});for(const a of _i){if(!e.ports[a])continue;const l=fs[a],c=new Vt(this.pipGeometry,o);c.scale.setScalar(this.cell*.045),c.position.set(l.col*this.cell*.36,-l.row*this.cell*.36,.05),t.add(c)}for(let a=0;a<e.lum;a+=1){const l=new Vt(this.pipGeometry,o);l.scale.setScalar(this.cell*.035),l.position.set((a-(e.lum-1)/2)*this.cell*.13,-this.cell*.3,.06),t.add(l)}return this.root.add(t),{group:t,material:r}}rebuildLines(e){this.lineMesh!==null&&(this.lineMesh.geometry.dispose(),this.root.remove(this.lineMesh),this.lineMesh=null);const t=[],i=[],r=[];for(let o=0;o<e.size;o+=1)for(let a=0;a<e.size;a+=1){const l=gt(e,o,a);if(l!==null)for(const c of _i){const u=or(e,o,a,c);if(u===null||u.uid<=l.uid)continue;const f=this.worldOf(o,a),d=this.worldOf(u.row,u.col);t.push(f.x,f.y,.12,d.x,d.y,.12),i.push(0,1);const m=(o*7+a*13)%11/11;r.push(m,m)}}if(t.length===0)return;const s=new Sn;s.setAttribute("position",new Zt(t,3)),s.setAttribute("aT",new Zt(i,1)),s.setAttribute("aSeed",new Zt(r,1)),this.lineMesh=new fd(s,this.flowMaterial),this.root.add(this.lineMesh)}sync(e){e.size!==this.size&&this.rebuild(e.size);const t=this.stateSignature(e);if(t!==this.signature){this.signature=t,this.starVisuals.forEach(i=>{this.root.remove(i.group),i.material.dispose()}),this.starVisuals.clear();for(let i=0;i<e.size;i+=1)for(let r=0;r<e.size;r+=1){const s=Fn(e,i,r);if(s===null)continue;const o=this.cellMeshes[i*e.size+r];o!==void 0&&o.material.color.set(e.turn<s.sealedUntilPlayerTurn?"#7d5a92":"#ffffff"),s.star!==null&&this.starVisuals.set(s.star.uid,this.createStarVisual(s.star))}this.rebuildLines(e),this.applyHighlights()}}setHover(e,t){var i,r;if(this.hoverState===null){this.hoverUid=null,this.applyHighlights();return}this.hoverUid=(r=(i=gt(this.hoverState,e,t))==null?void 0:i.uid)!=null?r:null,this.applyHighlights()}setSnapshot(e){this.hoverState=e}setSelected(e){this.selectedUid=e,this.applyHighlights()}getStarObject(e){var t,i;return(i=(t=this.starVisuals.get(e))==null?void 0:t.group)!=null?i:null}applyHighlights(){this.starVisuals.forEach((e,t)=>{cT(e.material,t===this.hoverUid,t===this.selectedUid)})}pick(e,t,i){var d;const r=(e-i.left)/i.width*2-1,s=-((t-i.top)/i.height)*2+1,o=new my;o.setFromCamera(new pt(r,s),this.camera);const a=this.pickMeshes.length>0?this.pickMeshes:this.cellMeshes,l=o.intersectObjects(a,!1);if(l.length===0)return null;const c=(d=l[0])==null?void 0:d.object;if(c===void 0)return null;const u=c.userData.row,f=c.userData.col;return typeof u!="number"||typeof f!="number"?null:{row:u,col:f}}update(e){this.starVisuals.forEach(t=>uT(t.material,e)),rT(this.flowMaterial,e)}dispose(){this.clearGroup(),this.cardGeometry.dispose(),this.pipGeometry.dispose(),this.borderGeometry.dispose(),this.pickMaterial.dispose(),this.borderMaterial.dispose(),this.boardTextures.atlas.dispose(),this.boardTextures.frame.dispose(),this.frameMaterial.dispose(),this.flowMaterial.dispose(),this.noise.dispose(),this.scene.remove(this.root)}}const xT=`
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
`,yT=`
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
`;class MT{constructor(e,t=Ct.particles.maxAlive){nt(this,"points");nt(this,"material");nt(this,"geometry");nt(this,"positions");nt(this,"velocities");nt(this,"births");nt(this,"seeds");nt(this,"cursor",0);this.positions=new Float32Array(t*3),this.velocities=new Float32Array(t*3),this.births=new Float32Array(t),this.seeds=new Float32Array(t);for(let i=0;i<t;i+=1)this.births[i]=-1e3;this.geometry=new Sn,this.geometry.setAttribute("position",new un(this.positions,3)),this.geometry.setAttribute("aVelocity",new un(this.velocities,3)),this.geometry.setAttribute("aBirth",new un(this.births,1)),this.geometry.setAttribute("aSeed",new un(this.seeds,1)),this.material=new On({vertexShader:xT,fragmentShader:yT,uniforms:{uTime:{value:0},uLife:{value:Ct.particles.lifetimeMs/1e3},uColor:{value:new Qe("#9fe6ff")}},transparent:!0,depthWrite:!1,blending:Sa}),this.points=new sy(this.geometry,this.material),this.points.frustumCulled=!1,e.add(this.points)}burst(e,t,i,r,s){const o=Math.min(Ct.particles.burstPerPlace,this.births.length);for(let a=0;a<o;a+=1){const l=this.cursor%this.births.length;this.cursor+=1;const c=a/o*Math.PI*2+s*.7,u=.45+.75*(.5+.5*Math.sin(a*7.31+s)),f=l*3;this.positions[f]=e,this.positions[f+1]=t,this.positions[f+2]=i+.05,this.velocities[f]=Math.cos(c)*u,this.velocities[f+1]=Math.sin(c)*u,this.velocities[f+2]=.2*Math.sin(a*3.7),this.births[l]=s,this.seeds[l]=.5+.5*Math.sin(a*13.17)}this.material.uniforms.uColor.value=r.clone(),this.geometry.attributes.position.needsUpdate=!0,this.geometry.attributes.aVelocity.needsUpdate=!0,this.geometry.attributes.aBirth.needsUpdate=!0,this.geometry.attributes.aSeed.needsUpdate=!0}update(e){this.material.uniforms.uTime.value=e}dispose(){this.geometry.dispose(),this.material.dispose(),this.points.parent!==null&&this.points.parent.remove(this.points)}}function ST(n){return 1-Math.pow(1-n,3)}class ET{constructor(){nt(this,"items",[])}move(e,t,i,r=null){this.push(e,t,e.scale.clone(),i,r)}pop(e,t,i,r=null){const s=new Z(t,t,t);this.push(e,e.position.clone(),s,i,r)}appear(e,t){e.scale.setScalar(.25),this.push(e,e.position.clone(),new Z(1,1,1),t,null)}push(e,t,i,r,s){this.items.push({object:e,fromPosition:e.position.clone(),toPosition:t.clone(),fromScale:e.scale.clone(),toScale:i.clone(),startedAt:performance.now(),durationMs:r,onDone:s})}update(e){for(let t=this.items.length-1;t>=0;t-=1){const i=this.items[t],r=(e-i.startedAt)/Math.max(1,i.durationMs),s=ST(Math.min(1,Math.max(0,r)));i.object.position.lerpVectors(i.fromPosition,i.toPosition,s),i.object.scale.lerpVectors(i.fromScale,i.toScale,s),r>=1&&(this.items.splice(t,1),i.onDone!==null&&i.onDone())}}clear(){this.items.length=0}}const bT=wt({__name:"StarBoard",setup(n){const e=Nt(),t=Oe(null),i=Oe(null);let r=null,s=null,o=null,a=null,l=null,c=0;const u=new ET;let f=new Set;const d={dawn:"#ffd98a",tide:"#7fe8e0",shade:"#b79cff"};function m(){var M,D,L;const S=e.game;if(S===null)return 0;let y=0;for(let R=0;R<S.size;R+=1)for(let P=0;P<S.size;P+=1)((L=(D=(M=S.board[R])==null?void 0:M[P])==null?void 0:D.star)==null?void 0:L.faction)==="player"&&(y+=1);return y}function g(){r==null||r.resize()}function _(S){r==null||r.setReduceMotion(S.matches)}sn(()=>{t.value!==null&&(i.value!==null&&(r=Cr(i.value),r.setReduceMotion(window.matchMedia("(prefers-reduced-motion: reduce)").matches),s=window.matchMedia("(prefers-reduced-motion: reduce)"),s.addEventListener("change",_),window.addEventListener("resize",g)),o=eT(t.value),o.renderer.setPixelRatio(e.settings.quality==="low"?1:Math.min(window.devicePixelRatio||1,1.75)),a=new vT(o.scene,o.camera),l=new MT(o.scene),o.onFrame((S,y)=>{var L,R;const M=e.game;if(M===null||a===null)return;a.setSnapshot(M),a.sync(M),a.update(y),l==null||l.update(y),u.update(performance.now());const D=new Set;for(let P=0;P<M.size;P+=1)for(let E=0;E<M.size;E+=1){const v=(R=(L=M.board[P])==null?void 0:L[E])==null?void 0:R.star;if(v!=null&&(D.add(v.uid),!f.has(v.uid))){if(e.settings.quality==="high"){const T=a.worldOf(v.row,v.col);l==null||l.burst(T.x,T.y,T.z,new Qe(d[v.hue]),y)}const U=a.getStarObject(v.uid);U!==null&&u.appear(U,320)}}f=D}))});function p(S){if(a===null||o===null||e.game===null)return;a.setSnapshot(e.game);const y=o.renderer.domElement.getBoundingClientRect(),M=a.pick(S.clientX,S.clientY,y);M!==null&&a.setHover(M.row,M.col),o.renderer.domElement.style.cursor=M===null?"default":"pointer"}function h(S){if(a===null||o===null||e.game===null)return;const y=performance.now();if(y-c<180)return;c=y;const M=o.renderer.domElement.getBoundingClientRect(),D=a.pick(S.clientX,S.clientY,M);if(D===null)return;const L=m();if(e.clickCell(D),m()>L&&i.value!==null){const R=i.value.getBoundingClientRect();r==null||r.burst(S.clientX-R.left,S.clientY-R.top)}}return Ft(()=>e.selectedUid,S=>a==null?void 0:a.setSelected(S)),Ft(()=>e.settings.quality,S=>{o==null||o.renderer.setPixelRatio(S==="low"?1:Math.min(window.devicePixelRatio||1,1.75))}),Ft(()=>{var S;return(S=e.game)==null?void 0:S.levelId},()=>{f=new Set}),on(()=>{r==null||r.destroy(),window.removeEventListener("resize",g),s==null||s.removeEventListener("change",_),l==null||l.dispose(),a==null||a.dispose(),o==null||o.dispose(),u.clear()}),(S,y)=>(ye(),Ce(dt,null,[N("div",{ref_key:"host",ref:t,class:"star-board",onPointermove:p,onClick:h},null,544),N("canvas",{ref_key:"fxCanvas",ref:i,class:"fx-canvas","aria-hidden":"true"},null,512)],64))}}),TT=Pt(bT,[["__scopeId","data-v-31414c75"]]),wT={class:"resource-bar panel"},AT={class:"seg seg-left"},CT={class:"stage-name"},RT={class:"turn"},PT={class:"seg seg-mid"},LT=["title"],DT={class:"seg seg-right"},UT={class:"stat dust-stat"},IT={class:"stat action-stat"},NT={class:"value"},FT=wt({__name:"ResourceBar",setup(n){const e=Nt(),t=Ne(()=>{var _,p;return(p=(_=e.game)==null?void 0:_.player.dust)!=null?p:0}),i=Ne(()=>{var _,p;return(p=(_=e.game)==null?void 0:_.turn)!=null?p:0}),r=Ne(()=>{var _,p;return(p=(_=e.game)==null?void 0:_.turnLimit)!=null?p:0}),s=Ne(()=>{const _=e.game;return _===null?{main:!0,spell:!0,swap:!0}:{main:_.mainUsed,spell:_.spellUsed,swap:_.swapUsed}}),o=Ne(()=>[s.value.main,s.value.spell,s.value.swap].filter(_=>!_).length),a=Ne(()=>{var _,p;return(p=(_=e.game)==null?void 0:_.phase)!=null?p:"player"}),l=Ne(()=>a.value==="over"?"结算阶段":"行动阶段"),c=Ne(()=>a.value==="player"?"mine":a.value==="ai"?"foe":"idle"),u=Ne(()=>a.value==="over"?"对局结束":a.value==="player"?"我方观星":"对手观星"),f=Ne(()=>e.thinking?"对手正在观星…":e.message),d=Oe(!1);let m=null,g=!0;return Ft(t,()=>{d.value=!1,window.requestAnimationFrame(()=>{g&&(d.value=!0,m!==null&&clearTimeout(m),m=setTimeout(()=>{d.value=!1},200))})}),on(()=>{g=!1,m!==null&&clearTimeout(m)}),(_,p)=>(ye(),Ce("div",wT,[N("div",AT,[N("span",CT,Pe(l.value),1),N("span",RT,"回合 "+Pe(i.value)+" / "+Pe(r.value),1)]),N("div",PT,[N("span",{class:Ze(["actor",c.value])},[p[0]||(p[0]=N("i",{class:"actor-dot","aria-hidden":"true"},null,-1)),Wn(" "+Pe(u.value),1)],2),N("span",{class:"hint",title:f.value},Pe(f.value),9,LT)]),N("div",DT,[N("div",UT,[p[1]||(p[1]=N("span",{class:"label"},"星尘",-1)),N("strong",{class:Ze(["value gold",{pulse:d.value}])},[Wn(Pe(t.value),1),N("em",null,"/"+Pe(xt(Ct).dust.max),1)],2)]),N("div",IT,[p[3]||(p[3]=N("span",{class:"label"},"可用行动",-1)),N("strong",NT,[Wn(Pe(o.value),1),p[2]||(p[2]=N("em",null,"/3",-1))])])])]))}}),OT=Pt(FT,[["__scopeId","data-v-93dae820"]]),BT={class:"detail-inner"},kT={class:"detail-head"},zT={class:"detail-sigil","aria-hidden":"true"},HT={class:"detail-title"},VT={class:"detail-name"},GT={class:"detail-type"},WT={class:"detail-cost"},$T={key:0,class:"detail-ports","aria-label":"接口方向"},XT={class:"port-grid"},qT={class:"ports-summary"},YT={key:1,class:"detail-spell-tag"},KT={class:"detail-desc"},jT={class:"detail-effect"},$d=268,ZT=wt({__name:"CardDetail",props:{def:{},anchor:{},hueVar:{},hue:{}},setup(n){const e=n,t={dawn:"曦光",tide:"潮汐",shade:"幽影"},i={dawn:"☀",tide:"≋",shade:"☾"},r={refract:"将一枚己方星的色相改为另一种，重算连通收益。",pull:"将一枚己方星滑到相邻空格，立即结算相邻连通块。",flare:"己方星光度 +1（上限 3），提升后续连通计分。",seal:"封锁一个空格 2 个玩家回合，双方均不可落子。",bridge:"开启己方一枚星的一条闭合接口，补全连通。"},s=Ne(()=>e.def.kind==="star"),o=Ne(()=>e.def.kind==="star"?e.def:null),a=Ne(()=>e.def.kind==="spell"?e.def:null),l=Ne(()=>s.value?`${t[e.hue]}星卡`:"星术"),c=Ne(()=>{var m,g,_,p;return s.value?(g=(m=o.value)==null?void 0:m.lum)!=null?g:0:(p=(_=a.value)==null?void 0:_.cost)!=null?p:0}),u=Ne(()=>{var m,g;return(g=(m=o.value)==null?void 0:m.ports)!=null?g:null}),f=Ne(()=>{var _;const m=o.value;if(m!==null)return`光度 ${m.lum}：连通块计分 = 光度 ×(块大小+1)；同色连通收益翻倍。`;const g=a.value;return g===null?"":(_=r[g.spell])!=null?_:g.desc}),d=Ne(()=>{const m=typeof window=="undefined"?1280:window.innerWidth,g=typeof window=="undefined"?720:window.innerHeight,_=e.anchor.left+e.anchor.width/2,p=Math.min(Math.max(12,_-$d/2),Math.max(12,m-$d-12)),h=e.anchor.top>250,S=h?e.anchor.top-12:e.anchor.top+e.anchor.height+12,y=h?"translateY(-100%)":"none",M=Math.min(Math.max(12,S),g-12);return{left:`${p}px`,top:`${M}px`,transform:y,"--hue":e.hueVar}});return(m,g)=>(ye(),Cn(ka,{to:"body"},[N("div",{class:"card-detail",style:In(d.value),role:"tooltip"},[g[3]||(g[3]=N("div",{class:"detail-edge","aria-hidden":"true"},null,-1)),N("div",BT,[N("div",kT,[N("span",zT,Pe(s.value?i[n.hue]:"✧"),1),N("div",HT,[N("strong",VT,Pe(n.def.name),1),N("span",GT,Pe(l.value),1)]),N("span",WT,[N("i",null,Pe(c.value),1),g[0]||(g[0]=N("small",null,"星尘",-1))])]),u.value!==null?(ye(),Ce("div",$T,[g[2]||(g[2]=N("span",{class:"ports-caption"},"接口方向",-1)),N("span",XT,[N("i",{class:Ze(["p up",{open:u.value.up}])},"↑",2),N("i",{class:Ze(["p left",{open:u.value.left}])},"←",2),g[1]||(g[1]=N("i",{class:"p core"},"✦",-1)),N("i",{class:Ze(["p right",{open:u.value.right}])},"→",2),N("i",{class:Ze(["p down",{open:u.value.down}])},"↓",2)]),N("span",qT,Pe([u.value.up&&"上",u.value.right&&"右",u.value.down&&"下",u.value.left&&"左"].filter(Boolean).join("·")||"全闭"),1)])):(ye(),Ce("div",YT,"星术 · 本回合限一次")),N("p",KT,Pe(n.def.desc),1),N("p",jT,Pe(f.value),1)])],4)]))}}),JT=Pt(ZT,[["__scopeId","data-v-08484d7a"]]),QT={class:"gate-hand"},e1={key:0,class:"orbit","aria-hidden":"true"},t1=["data-hand-card","data-active","disabled","aria-label","onMouseenter","onPointerdown","onClick"],n1={class:"card-body"},i1={class:"card-head"},r1={class:"sigil","aria-hidden":"true"},s1={class:"type-label"},o1={key:0,class:"passive-tag"},a1={class:"card-name"},l1={key:0,class:"ports","aria-label":"接口方向"},c1={key:1,class:"spell-glyph","aria-hidden":"true"},u1={class:"card-desc"},f1={class:"card-foot"},d1={class:"cost-badge"},h1={class:"lum-dots","aria-hidden":"true"},p1={class:"gate-actions"},m1=["disabled","title"],g1=["disabled"],_1=["disabled"],v1=["disabled","title"],x1=["disabled"],y1={key:0,class:"spell-hint"},M1=wt({__name:"HandArea",setup(n){const e={dawn:"var(--gold)",tide:"var(--cyan)",shade:"var(--violet)"},t={dawn:"曦光",tide:"潮汐",shade:"幽影"},i={dawn:"☀",tide:"≋",shade:"☾"},r=Nt(),s=Ne(()=>{const Y=r.game;if(Y===null)return[];const ie=[];for(const de of Y.player.hand){const A=Wt(de.defId);if(A===null)continue;let F=Y.phase!=="player";A.kind==="star"?F=F||A.lum>Y.player.dust:F=F||A.cost>Y.player.dust||Y.spellUsed||yi(Y,"player",de.uid).length===0,ie.push({card:de,def:A,disabled:F,label:A.kind==="star"?`${t[A.hue]}星卡 ${A.name}，光度 ${A.lum}`:`星术 ${A.name}，费用 ${A.cost}`,hueVar:A.kind==="star"?e[A.hue]:"var(--violet)",hue:A.kind==="star"?A.hue:"shade",ports:A.kind==="star"?A.ports:null,lum:A.kind==="star"?A.lum:0,cost:A.kind==="star"?A.lum:A.cost,passiveLabel:A.kind==="star"&&A.passive!==void 0?de.passiveActive?"✦已激活":`◇${A.passive==="linkDraw"?"连抽":"延展"}`:"",canActivate:A.kind==="star"&&A.passive!==void 0&&Ma(Y,"player",de.uid)})}return ie});function o(Y){return r.selectedUid===Y||r.pendingSpellUid===Y}const a=Oe(null),l=Oe(null);let c=null,u=null,f=!1;function d(Y,ie){u!==null&&(clearTimeout(u),u=null);const de=ie instanceof HTMLElement?ie.closest(".card"):null;if(de===null)return;const A=de.getBoundingClientRect();l.value={left:A.left,top:A.top,width:A.width,height:A.height},a.value=Y}function m(Y=!1){c!==null&&(clearTimeout(c),c=null),u!==null&&(clearTimeout(u),u=null),Y?(a.value=null,l.value=null):u=setTimeout(()=>{a.value=null,l.value=null,u=null},180)}function g(Y,ie){window.matchMedia("(hover: hover)").matches&&d(Y,ie.currentTarget)}function _(Y,ie){if(ie.pointerType==="mouse")return;const de=ie.currentTarget;f=!1,c!==null&&clearTimeout(c),c=setTimeout(()=>{f=!0,d(Y,de)},420)}function p(){c!==null&&(clearTimeout(c),c=null),f&&(u!==null&&clearTimeout(u),u=setTimeout(()=>{a.value=null,l.value=null,u=null},1400))}const h=Oe(typeof window=="undefined"?1280:window.innerWidth);function S(){h.value=window.innerWidth,P==null||P.resize()}function y(Y,ie){const A=(s.value.length-1)/2,F=ie-A,$=h.value<640,C=$?76:120,ae=$?7:12,Q=o(Y.card.uid),le=Q?0:F*C,ne=Q?-12:F*F*ae,fe=Q?0:F*4,q=Q?1.16:1;return{"--tx":`${le}px`,"--ty":`${ne}px`,"--rot":`${fe}deg`,"--scale":`${q}`,"--hue":Y.hueVar,"--delay":`${ie*70}ms`}}function M(Y){return Y.def.kind==="star"?t[Y.def.hue]:"星术"}function D(Y){return Y.def.kind==="star"?i[Y.def.hue]:"✧"}const L=Oe(null),R=Oe(null);let P=null,E=!1,v=null,U=0;function T(Y,ie){const de=L.value;if(de===null||P===null)return;const A=de.getBoundingClientRect();P.burst(Y-A.left,ie-A.top)}function I(Y,ie){if(f){f=!1;return}const de=performance.now();if(!(de-U<180)){if(U=de,T(Y.clientX,Y.clientY),o(ie)){r.selectedUid!==null&&(r.selectedUid=null),r.pendingSpellUid!==null&&(r.pendingSpellUid=null),r.message="已取消选牌，可重新选择。";return}r.selectCard(ie),o(ie)&&Er("select")}}const O=Oe(!1);let G=null;function k(){const Y=R.value;if(Y===null)return;const ie=Y.getBoundingClientRect();T(ie.left+ie.width/2,ie.top+ie.height/2)}function K(){if(!H.value||O.value)return;O.value=!0,k();const Y=E?0:260;G=window.setTimeout(()=>{Mr(()=>{r.swapSelected(),O.value=!1})},Y)}const H=Ne(()=>{const Y=r.game;return Y===null||r.thinking||Y.phase!=="player"||Y.swapUsed?!1:r.selectedUid!==null||r.pendingSpellUid!==null}),me=Ne(()=>{var de;const Y=r.game;if(Y===null||r.thinking||Y.phase!=="player")return!1;const ie=(de=r.selectedUid)!=null?de:r.pendingSpellUid;return ie!==null&&gu(Y,"player",ie)}),ve=Ne(()=>{const Y=r.game;return Y===null||r.thinking||Y.phase!=="player"||r.selectedUid===null?!1:Ma(Y,"player",r.selectedUid)}),Se=Ne(()=>{const Y=r.game;return Y===null||r.thinking||Y.phase!=="player"||Y.spellUsed?!1:s.value.some(ie=>ie.def.kind==="spell"&&!ie.disabled)}),Fe=Ne(()=>{const Y=r.game;return Y!==null&&!r.thinking&&Y.phase==="player"}),Ve=Oe(!1);let se=null;function V(){Se.value&&(Ve.value=!Ve.value,se!==null&&clearTimeout(se),Ve.value&&(se=window.setTimeout(()=>{Ve.value=!1},3200)))}function ce(Y){return Ve.value&&Y.def.kind==="spell"&&!Y.disabled}function ue(Y){P==null||P.setReduceMotion(Y.matches)}return sn(()=>{E=window.matchMedia("(prefers-reduced-motion: reduce)").matches;const Y=L.value;Y!==null&&(P=Cr(Y),P.setReduceMotion(E)),window.addEventListener("resize",S),v=window.matchMedia("(prefers-reduced-motion: reduce)"),v.addEventListener("change",ue)}),on(()=>{P==null||P.destroy(),G!==null&&clearTimeout(G),se!==null&&clearTimeout(se),c!==null&&clearTimeout(c),u!==null&&clearTimeout(u),window.removeEventListener("resize",S),v==null||v.removeEventListener("change",ue)}),(Y,ie)=>(ye(),Ce("div",QT,[ie[12]||(ie[12]=N("div",{class:"gate-nebula gate-nebula-far","aria-hidden":"true"},null,-1)),ie[13]||(ie[13]=N("div",{class:"gate-nebula gate-nebula-near","aria-hidden":"true"},null,-1)),N("div",{ref_key:"anchorRef",ref:R,class:"gate-anchor","data-gate-anchor":"","aria-hidden":"true"},[...ie[6]||(ie[6]=[N("span",{class:"anchor-arc"},null,-1),N("span",{class:"anchor-core"},"✦",-1),N("span",{class:"anchor-label"},"玩家星门",-1)])],512),N("div",{class:Ze(["arc-stage",{"is-redrawing":O.value}])},[(ye(!0),Ce(dt,null,dn(s.value,(de,A)=>(ye(),Ce("div",{key:de.card.uid,class:Ze(["card-slot",{active:o(de.card.uid),sink:O.value}]),style:In(y(de,A))},[o(de.card.uid)?(ye(),Ce("span",e1)):It("",!0),N("button",{type:"button",class:Ze(["card",[de.def.kind,de.def.kind==="star"?`rarity-${de.lum}`:"",{disabled:de.disabled,guided:ce(de)}]]),"data-hand-card":de.card.uid,"data-active":o(de.card.uid)?"true":"false",disabled:de.disabled,"aria-label":de.label,onMouseenter:F=>g(de,F),onMouseleave:ie[0]||(ie[0]=F=>m()),onPointerdown:F=>_(de,F),onPointerup:ie[1]||(ie[1]=F=>p()),onPointercancel:ie[2]||(ie[2]=F=>p()),onClick:F=>I(F,de.card.uid)},[ie[8]||(ie[8]=N("span",{class:"card-edge","aria-hidden":"true"},null,-1)),ie[9]||(ie[9]=N("span",{class:"card-glass","aria-hidden":"true"},null,-1)),ie[10]||(ie[10]=N("span",{class:"tick-ring","aria-hidden":"true"},null,-1)),ie[11]||(ie[11]=N("span",{class:"hover-dust","aria-hidden":"true"},null,-1)),N("span",n1,[N("span",i1,[N("span",r1,Pe(D(de)),1),N("span",s1,Pe(M(de)),1),de.passiveLabel?(ye(),Ce("span",o1,Pe(de.passiveLabel),1)):It("",!0)]),N("span",a1,Pe(de.def.name),1),de.ports!==null?(ye(),Ce("span",l1,[N("i",{class:Ze(["port up",{open:de.ports.up}]),"aria-hidden":"true"},"↑",2),N("i",{class:Ze(["port left",{open:de.ports.left}]),"aria-hidden":"true"},"←",2),ie[7]||(ie[7]=N("i",{class:"core","aria-hidden":"true"},"✦",-1)),N("i",{class:Ze(["port right",{open:de.ports.right}]),"aria-hidden":"true"},"→",2),N("i",{class:Ze(["port down",{open:de.ports.down}]),"aria-hidden":"true"},"↓",2)])):(ye(),Ce("span",c1,"✧")),N("span",u1,Pe(de.def.desc),1),N("span",f1,[N("span",d1,[N("i",null,Pe(de.cost),1)]),N("span",h1,[(ye(),Ce(dt,null,dn(3,F=>N("i",{key:F,class:Ze(["pip",{filled:F<=de.lum}])},null,2)),64))])])])],42,t1)],6))),128))],2),N("div",p1,[N("button",{class:"gate-btn",type:"button",disabled:!H.value||O.value,title:H.value?"弃掉已选牌并重抽一张（不消耗星尘）":"先选中一张手牌，且本回合未弃抽",onClick:K},"星轨重抽",8,m1),N("button",{class:"gate-btn dust-swap-btn",type:"button",disabled:!me.value,title:"花 1 星尘弃掉已选牌并重抽一张（不占用免费弃抽）",onClick:ie[3]||(ie[3]=de=>xt(r).dustSwapSelected())},"星尘换牌",8,g1),N("button",{class:"gate-btn passive-btn",type:"button",disabled:!ve.value,title:"花星尘激活已选星卡的被动，落子时生效",onClick:ie[4]||(ie[4]=de=>xt(r).activatePassiveSelected())},"激活被动",8,_1),N("button",{class:Ze(["gate-btn spell-btn",{on:Ve.value}]),type:"button",disabled:!Se.value,title:Se.value?"高亮本回合可用的星术牌":"本回合无可用星术",onClick:V},"星术",10,v1),N("button",{class:"gate-btn end-btn",type:"button",disabled:!Fe.value,onClick:ie[5]||(ie[5]=de=>xt(r).endTurn())},"结束回合",8,x1),Ve.value?(ye(),Ce("span",y1,"点击高亮的星术牌 → 选棋盘目标")):It("",!0)]),N("canvas",{ref_key:"canvasRef",ref:L,class:"stardust-canvas","aria-hidden":"true"},null,512),a.value!==null&&l.value!==null?(ye(),Cn(JT,{key:0,def:a.value.def,anchor:l.value,"hue-var":a.value.hueVar,hue:a.value.hue},null,8,["def","anchor","hue-var","hue"])):It("",!0)]))}}),S1=Pt(M1,[["__scopeId","data-v-b22bfb27"]]),E1={class:"gate-track","aria-hidden":"true"},b1=["d"],T1=["d"],w1=wt({__name:"GateTrack",setup(n){const e=Nt(),t=Oe(null),i=Ne(()=>{var p;return(p=e.selectedUid)!=null?p:e.pendingSpellUid}),r=Oe(""),s=Oe("");let o=0,a=!1,l=null;function c(){const p=i.value;if(p===null)return null;const h=document.querySelectorAll("[data-hand-card]");for(const S of h)if(S.dataset.handCard===p)return S;return null}function u(){const p=t.value;if(p===null)return;const h=c(),S=document.querySelector("[data-gate-anchor]");if(h===null||S===null){r.value="",s.value="";return}const y=p.getBoundingClientRect(),M=h.getBoundingClientRect(),D=S.getBoundingClientRect(),L=M.left+M.width/2-y.left,R=M.top+M.height*.12-y.top,P=D.left+D.width/2-y.left,E=D.top+D.height/2-y.top,v=Math.min(90,Math.abs(P-L)*.35+24);r.value=`M ${L.toFixed(1)} ${R.toFixed(1)} C ${(L-v).toFixed(1)} ${(R-46).toFixed(1)}, ${(P+v).toFixed(1)} ${(E+30).toFixed(1)}, ${P.toFixed(1)} ${E.toFixed(1)}`;const U=Math.max(16,E-104);s.value=`M ${P.toFixed(1)} ${E.toFixed(1)} Q ${(P+10).toFixed(1)} ${((E+U)/2).toFixed(1)}, ${P.toFixed(1)} ${U.toFixed(1)}`}function f(){u(),o=window.requestAnimationFrame(f)}function d(){a||o!==0||(o=window.requestAnimationFrame(f))}function m(){o!==0&&window.cancelAnimationFrame(o),o=0}function g(){u()}function _(p){a=p.matches,a?(m(),u()):i.value!==null&&d()}return Ft(i,p=>{p!==null?(u(),d()):(m(),r.value="",s.value="")},{flush:"post"}),sn(()=>{a=window.matchMedia("(prefers-reduced-motion: reduce)").matches,l=window.matchMedia("(prefers-reduced-motion: reduce)"),l.addEventListener("change",_),window.addEventListener("resize",g),i.value!==null&&Mr(()=>{u(),d()})}),on(()=>{m(),window.removeEventListener("resize",g),l==null||l.removeEventListener("change",_)}),(p,h)=>(ye(),Ce("div",E1,[(ye(),Ce("svg",{ref_key:"svgRef",ref:t,class:"track-svg",width:"100%",height:"100%"},[r.value?(ye(),Ce("path",{key:0,d:r.value,class:"track-line"},null,8,b1)):It("",!0),s.value?(ye(),Ce("path",{key:1,d:s.value,class:"track-beam"},null,8,T1)):It("",!0)],512))]))}}),A1=Pt(w1,[["__scopeId","data-v-b27f5a00"]]);function C1(n,e){const t=[];for(let i=0;i<n.size;i+=1)for(let r=0;r<n.size;r+=1){if(!Sr(n,"player",e,i,r))continue;const s=ds(n),o=Qs(s,"player",e,i,r);o.ok&&t.push({row:i,col:r,delta2:o.delta2})}return t}function R1(n,e){const t=C1(n,e);if(t.length<2)return new Set;let i=-1/0;for(const o of t)o.delta2>i&&(i=o.delta2);if(i<=0)return new Set;const r=t.filter(o=>o.delta2===i);if(r.length===t.length)return new Set;const s=new Set;for(const o of r.slice(0,3))s.add(`${o.row}-${o.col}`);return s}const P1=9.4,L1=wt({__name:"BoardCellHints",setup(n){const e=Nt(),t=Oe(null),i=Oe({w:0,h:0});let r=null;const s=Math.tan(42*Math.PI/180/2);function o(f){return f<=4?1.35:1.12}function a(f,d,m){return dp(f,d,m).some(g=>{var _;return((_=gt(f,g.row,g.col))==null?void 0:_.faction)==="ai"})}function l(f,d,m,g,_){const p=o(m),h=(m-1)/2,S=(d-h)*p,y=(h-f)*p,M=s*P1,D=M*(g/Math.max(1,_)),L=(S/D+1)/2*g,R=(1-y/M)/2*_,P=p*.43/M*(_/2);return{x:L,y:R,radius:P}}const c=Ne(()=>{const f=e.game,{w:d,h:m}=i.value;if(f===null||d===0||m===0)return[];const g=e.selectedUid,_=e.pendingSpellUid;if(g===null&&_===null)return[];const p=f.size,h=[];if(g!==null){const y=f.player.hand.find(R=>R.uid===g),M=y===void 0?null:Wt(y.defId),D=M!==null&&M.kind==="star"?M.hue:"dawn",L=R1(f,g);for(let R=0;R<p;R+=1)for(let P=0;P<p;P+=1){if(!Sr(f,"player",g,R,P))continue;const E=l(R,P,p,d,m);h.push({key:`p-${R}-${P}`,x:E.x,y:E.y,radius:E.radius,tone:"place",hue:D,best:L.has(`${R}-${P}`),danger:a(f,R,P)})}return h}const S=new Set;for(const y of yi(f,"player",_))S.add(`${y.row}-${y.col}`);for(let y=0;y<p;y+=1)for(let M=0;M<p;M+=1){const D=l(y,M,p,d,m),L=S.has(`${y}-${M}`);h.push({key:`${L?"s":"d"}-${y}-${M}`,x:D.x,y:D.y,radius:D.radius,tone:L?"spell":"dim",hue:null,best:!1,danger:!1})}return h});function u(){if(t.value===null)return;const f=t.value.getBoundingClientRect();i.value={w:f.width,h:f.height}}return sn(()=>{u(),r=new ResizeObserver(u),t.value!==null&&r.observe(t.value),window.addEventListener("resize",u)}),on(()=>{r==null||r.disconnect(),window.removeEventListener("resize",u)}),(f,d)=>(ye(),Ce("div",{ref_key:"host",ref:t,class:"cell-hints","aria-hidden":"true"},[(ye(!0),Ce(dt,null,dn(c.value,m=>{var g;return ye(),Ce("span",{key:m.key,class:Ze(["hint",[m.tone,(g=m.hue)!=null?g:"",{best:m.best,danger:m.danger}]]),style:In({left:`${m.x}px`,top:`${m.y}px`,width:`${m.radius*2}px`,height:`${m.radius*2}px`})},null,6)}),128))],512))}}),D1=Pt(L1,[["__scopeId","data-v-ae42314b"]]);let jc=null,lm=0;function U1(n,e){jc=n,lm=performance.now()+e}function I1(n){if(jc===n){const e=lm-performance.now();return jc=null,Math.max(0,e)}return 0}const N1=9.4,F1=wt({__name:"StarTokens",setup(n){const e=Nt(),t=Oe(null),i=Oe({w:0,h:0});let r=null;const o=Math.tan(42*Math.PI/180/2)*N1;function a(h){return h<=4?1.35:1.12}const l=Ne(()=>{var E,v;const h=e.game,{w:S,h:y}=i.value;if(h===null||S===0||y===0)return[];const M=h.size,D=a(M),L=(M-1)/2,R=o*(S/Math.max(1,y)),P=[];for(let U=0;U<M;U+=1)for(let T=0;T<M;T+=1){const I=(v=(E=h.board[U])==null?void 0:E[T])==null?void 0:v.star;if(I==null)continue;const O=(T-L)*D,G=(L-U)*D,k=(O/R+1)/2*S,K=(1-G/o)/2*y,H=D*.43/o*(y/2);P.push({uid:I.uid,hue:I.hue,faction:I.faction,x:k,y:K,size:Math.max(26,H*1.8)})}return P}),c=Oe(new Set),u=Oe(new Set);let f=new Set;const d=new Set;let m=!1;function g(){var y,M;const h=e.game;if(h===null)return[];const S=[];for(let D=0;D<h.size;D+=1)for(let L=0;L<h.size;L+=1){const R=(M=(y=h.board[D])==null?void 0:y[L])==null?void 0:M.star;R!=null&&S.push(R.uid)}return S}function _(h,S){const y=window.setTimeout(()=>{d.delete(y),h()},S);d.add(y)}Ft(l,h=>{const S=new Set;for(const y of h)S.add(y.uid);for(const y of h){if(f.has(y.uid))continue;f.add(y.uid);const M=m?0:I1(y.uid),D=()=>{c.value=new Set([...c.value,y.uid]),m||(u.value=new Set([...u.value,y.uid]),_(()=>{const L=new Set(u.value);L.delete(y.uid),u.value=L},320))};M>0?_(D,M):D()}for(const y of Array.from(f))if(!S.has(y)){f.delete(y);const M=new Set(c.value);M.delete(y),c.value=M}});function p(){if(t.value===null)return;const h=t.value.getBoundingClientRect();i.value={w:h.width,h:h.height}}return sn(()=>{m=window.matchMedia("(prefers-reduced-motion: reduce)").matches;const h=g();f=new Set(h),c.value=new Set(h),p(),r=new ResizeObserver(p),t.value!==null&&r.observe(t.value),window.addEventListener("resize",p)}),on(()=>{r==null||r.disconnect(),window.removeEventListener("resize",p),d.forEach(h=>window.clearTimeout(h)),d.clear()}),(h,S)=>(ye(),Ce("div",{ref_key:"host",ref:t,class:"star-tokens","aria-hidden":"true"},[(ye(!0),Ce(dt,null,dn(l.value,y=>dg((ye(),Ce("div",{key:y.uid,class:Ze(["star-token",[y.hue,y.faction==="ai"?"foe":"mine",{spawning:u.value.has(y.uid)}]]),style:In({left:`${y.x}px`,top:`${y.y}px`,width:`${y.size}px`,height:`${y.size}px`})},[...S[0]||(S[0]=[Kr('<span class="star-aura" data-v-b080cf73></span><span class="star-orbit" data-v-b080cf73></span><span class="star-core" data-v-b080cf73></span><span class="star-cross" data-v-b080cf73></span><i class="star-mote m1" data-v-b080cf73></i><i class="star-mote m2" data-v-b080cf73></i><i class="star-mote m3" data-v-b080cf73></i>',7)])],6)),[[D_,c.value.has(y.uid)]])),128))],512))}}),O1=Pt(F1,[["__scopeId","data-v-b080cf73"]]),B1={class:"task-panel panel"},k1={class:"panel-head"},z1={class:"progress"},H1={class:"task-list"},V1=["data-task-id"],G1={class:"check","aria-hidden":"true"},W1={class:"task-text"},$1={key:0,class:"task-burst","aria-hidden":"true"},X1={key:0,class:"targets"},q1=["data-spell-row","data-spell-col","onClick"],Y1={class:"foe-progress"},K1=wt({__name:"TaskPanel",setup(n){const e=Nt(),t=Oe([]),i=Oe(null);let r=null,s=!1,o=null,a=0,l=new Set;function c(h,S){var M,D,L;const y=(M=i.value)==null?void 0:M.getBoundingClientRect();return{x:h-((D=y==null?void 0:y.left)!=null?D:0),y:S-((L=y==null?void 0:y.top)!=null?L:0)}}function u(h){const S=document.querySelector(`[data-task-id="${h}"]`);if(S===null)return;const y=S.getBoundingClientRect(),M=c(y.left+14,y.top+9);s||r==null||r.burst(M.x,M.y,"255, 217, 138",16);const D=++a,L=`${h}-${D}`;t.value.push({id:D,key:L,taskId:h}),window.setTimeout(()=>{t.value=t.value.filter(R=>R.id!==D)},620)}const f=Ne(()=>{const h=e.game;return h===null?[]:h.player.tasks.map(S=>{var M,D;const y=vp(S);return{id:S,title:(M=y==null?void 0:y.title)!=null?M:S,detail:(D=y==null?void 0:y.detail)!=null?D:"",done:h.player.completed.includes(S)}})}),d=Ne(()=>f.value.filter(h=>h.done).length),m=Ne(()=>e.legalTargetsForSelected());function g(h){const S=[`(${h.row+1},${h.col+1})`];return h.edge!==void 0&&S.push(`接口 ${h.edge}`),h.hue!==void 0&&S.push(`色相 ${h.hue}`),S.join(" · ")}function _(h){return t.value.some(S=>S.taskId===h)}Ft(()=>{var h,S;return(S=(h=e.game)==null?void 0:h.player.completed.join("|"))!=null?S:""},()=>{var y,M;const h=new Set((M=(y=e.game)==null?void 0:y.player.completed)!=null?M:[]),S=[...h].filter(D=>!l.has(D));l=new Set(h);for(const D of S)u(D);S.length>0&&Er("task")});function p(h){s=h.matches,r==null||r.setReduceMotion(s)}return sn(()=>{var h,S;s=window.matchMedia("(prefers-reduced-motion: reduce)").matches,l=new Set((S=(h=e.game)==null?void 0:h.player.completed)!=null?S:[]),i.value!==null&&(r=Cr(i.value),r.setReduceMotion(s)),o=window.matchMedia("(prefers-reduced-motion: reduce)"),o.addEventListener("change",p)}),on(()=>{r==null||r.destroy(),o==null||o.removeEventListener("change",p)}),(h,S)=>{var y,M;return ye(),Ce("div",B1,[N("div",k1,[S[0]||(S[0]=N("span",{class:"panel-title"},"星契任务",-1)),N("span",z1,Pe(d.value)+" / "+Pe(f.value.length),1)]),N("ul",H1,[(ye(!0),Ce(dt,null,dn(f.value,D=>(ye(),Ce("li",{key:D.id,"data-task-id":D.id,class:Ze(["task",{done:D.done}])},[N("span",G1,Pe(D.done?"✦":""),1),N("span",W1,[N("strong",null,Pe(D.title),1),N("small",null,Pe(D.detail),1)]),_(D.id)?(ye(),Ce("span",$1,[...S[1]||(S[1]=[N("i",{class:"burst-ring"},null,-1),N("i",{class:"burst-star"},"✦",-1)])])):It("",!0)],10,V1))),128))]),N("canvas",{ref_key:"burstCanvas",ref:i,class:"task-burst-canvas","aria-hidden":"true"},null,512),m.value.length>0?(ye(),Ce("div",X1,[S[2]||(S[2]=N("div",{class:"targets-title"},"星术目标",-1)),(ye(!0),Ce(dt,null,dn(m.value,(D,L)=>{var R,P;return ye(),Ce("button",{key:`${D.row}-${D.col}-${(P=(R=D.edge)!=null?R:D.hue)!=null?P:L}`,type:"button",class:"target-btn","data-spell-row":D.row,"data-spell-col":D.col,onClick:E=>xt(e).castTarget(D)},Pe(g(D)),9,q1)}),128))])):It("",!0),N("div",Y1,"对手已达成 "+Pe((M=(y=xt(e).game)==null?void 0:y.ai.completed.length)!=null?M:0)+" / "+Pe(f.value.length),1)])}}}),j1=Pt(K1,[["__scopeId","data-v-e9dc74a2"]]),Z1={class:"score-board panel"},J1={class:"level-name"},Q1={class:"score-row mine"},ew={class:"score-row foe"},tw={class:"row small"},nw={class:"row small"},iw=wt({__name:"ScoreBoard",setup(n){const e=Nt(),t=Ne(()=>{var r,s;const i=e.game;return i===null?{mine:0,theirs:0,delta:0,level:""}:{mine:Fi(i,"player").length,theirs:Fi(i,"ai").length,delta:e.lastDelta,level:(s=(r=e.level)==null?void 0:r.name)!=null?s:""}});return(i,r)=>(ye(),Ce("div",Z1,[N("div",J1,Pe(t.value.level),1),N("div",Q1,[r[0]||(r[0]=N("span",null,"我方共鸣",-1)),N("strong",null,Pe(xt(e).playerScore),1)]),N("div",ew,[r[1]||(r[1]=N("span",null,"对手共鸣",-1)),N("strong",null,Pe(xt(e).aiScore),1)]),r[4]||(r[4]=N("div",{class:"sep","aria-hidden":"true"},null,-1)),N("div",tw,[r[2]||(r[2]=N("span",null,"连通块 我/敌",-1)),N("strong",null,Pe(t.value.mine)+" / "+Pe(t.value.theirs),1)]),N("div",nw,[r[3]||(r[3]=N("span",null,"上次收益",-1)),N("strong",{class:Ze(t.value.delta>=0?"up":"down")},Pe(t.value.delta>=0?"+":"")+Pe(t.value.delta),3)])]))}}),rw=Pt(iw,[["__scopeId","data-v-3b41cd60"]]),sw={key:0,class:"overlay"},ow={class:"modal panel",role:"dialog","aria-modal":"true","aria-label":"对局结算"},aw={class:"reason"},lw={class:"scores"},cw={class:"win"},uw={class:"lose"},fw={class:"buttons"},dw=wt({__name:"ResultModal",setup(n){const e=Nt(),t=Ne(()=>{var u,f;return(f=(u=e.game)==null?void 0:u.winner)!=null?f:"draw"});Ft(()=>e.resultOpen,(u,f)=>{!u||f||Er(t.value==="player"?"win":"lose")});const i=Ne(()=>t.value==="player"?"观星成功":t.value==="ai"?"观星失利":"平局"),r=Ne(()=>t.value==="player"?"win":t.value==="ai"?"lose":"draw"),s=Ne(()=>e.playerScore),o=Ne(()=>e.aiScore),a=Ne(()=>{var u,f;return(f=(u=e.game)==null?void 0:u.player.completed.length)!=null?f:0}),l=Ne(()=>{var u,f;return(f=(u=e.game)==null?void 0:u.taskCount)!=null?f:0});function c(){e.setRoute("menu")}return(u,f)=>(ye(),Cn(sp,{name:"modal-pop"},{default:lu(()=>{var d;return[xt(e).resultOpen?(ye(),Ce("div",sw,[N("div",ow,[N("h2",{class:Ze(r.value)},Pe(i.value),3),N("p",aw,Pe((d=xt(e).game)==null?void 0:d.reason),1),N("div",lw,[N("div",null,[f[1]||(f[1]=N("span",null,"我方共鸣",-1)),N("strong",cw,Pe(s.value),1)]),N("div",null,[f[2]||(f[2]=N("span",null,"对手共鸣",-1)),N("strong",uw,Pe(o.value),1)]),N("div",null,[f[3]||(f[3]=N("span",null,"完成任务",-1)),N("strong",null,Pe(a.value)+" / "+Pe(l.value),1)])]),N("div",fw,[N("button",{class:"primary-btn",type:"button",onClick:f[0]||(f[0]=m=>xt(e).retry())},"再来一局"),N("button",{class:"ghost-btn",type:"button",onClick:c},"返回主菜单")])])])):It("",!0)]}),_:1}))}}),hw=Pt(dw,[["__scopeId","data-v-13563987"]]),pw={class:"v17-portal","aria-hidden":"true"},mw={class:"v17-label"},gw=9.4,_w=wt({__name:"FeedbackLayer",setup(n){const e=Nt(),t=Oe(null),i=Oe(null),r=Oe([]);let s=null,o=!1,a=null,l=0,c=null;const f=Math.tan(42*Math.PI/180/2)*gw;function d(v){return v<=4?1.35:1.12}function m(v){var T;return(T=Array.from(document.querySelectorAll("[data-hand-card]")).find(I=>I.dataset.handCard===v))!=null?T:null}function g(v){var I,O;const U=(I=e.game)==null?void 0:I.player.hand.find(G=>G.uid===v),T=U===void 0?null:Wt(U.defId);return(O=T==null?void 0:T.name)!=null?O:"星卡"}function _(v,U,T,I){if(T.width===0||T.height===0)return null;const O=f*(T.width/T.height),G=((v-T.left)/T.width*2-1)*O,k=(1-(U-T.top)/T.height*2)*f,K=d(I),H=(I-1)/2,me=Math.round(G/K+H),ve=Math.round(H-k/K);if(ve<0||ve>=I||me<0||me>=I)return null;const Se=(me-H)*K,Fe=(H-ve)*K;return Math.abs(G-Se)>K*.7||Math.abs(k-Fe)>K*.7?null:{row:ve,col:me}}function p(v,U,T){const I=d(T),O=(T-1)/2,G=(v.col-O)*I,k=(O-v.row)*I,K=f*(U.width/U.height);return{x:U.left+(G/K+1)/2*U.width,y:U.top+(1-k/f)/2*U.height,radius:I*.43/f*(U.height/2)}}function h(v,U){var I,O,G;const T=(I=t.value)==null?void 0:I.getBoundingClientRect();return{x:v-((O=T==null?void 0:T.left)!=null?O:0),y:U-((G=T==null?void 0:T.top)!=null?G:0)}}function S(v){o||v.animate([{transform:"translateX(0)",filter:"drop-shadow(0 0 0 rgba(255,107,122,0))"},{transform:"translateX(-4px)",filter:"drop-shadow(0 0 12px rgba(255,107,122,0.95))"},{transform:"translateX(4px)",filter:"drop-shadow(0 0 12px rgba(255,107,122,0.9))"},{transform:"translateX(-3px)",filter:"drop-shadow(0 0 8px rgba(255,107,122,0.6))"},{transform:"translateX(3px)",filter:"drop-shadow(0 0 6px rgba(255,107,122,0.4))"},{transform:"translateX(0)",filter:"drop-shadow(0 0 0 rgba(255,107,122,0))"}],{duration:240,easing:"ease-out"})}function y(){if(o)return;const v=document.querySelector(".game-view");v!==null&&(v.classList.remove("v17-shake"),v.offsetWidth,v.classList.add("v17-shake"),window.setTimeout(()=>v.classList.remove("v17-shake"),260))}function M(v,U,T,I,O,G){const k=++l;r.value.push({id:k,x:v,y:U,size:Math.max(40,T*3.8),label:I,tone:O,hue:G}),window.setTimeout(()=>{r.value=r.value.filter(K=>K.id!==k)},320)}function D(v,U,T,I){if(o||i.value===null){I();return}const O=v.cardRect,G=v.cardClone;i.value.appendChild(G);const k=U-(O.left+O.width/2),K=T-(O.top+O.height/2),H=G.animate([{transform:"translate3d(0, 0, 0) scale(1)",opacity:.95,offset:0},{transform:"translate3d(0, -10px, 0) scale(1.06)",opacity:1,offset:.18},{transform:`translate3d(${k*.55}px, ${K*.55-6}px, 0) scale(0.6)`,opacity:.85,offset:.62},{transform:`translate3d(${k}px, ${K}px, 0) scale(0.24)`,opacity:0,offset:1}],{duration:300,easing:"cubic-bezier(0.25, 0.7, 0.25, 1)",fill:"forwards"});let me=!1;const ve=()=>{me||(me=!0,G.remove(),I())};H.onfinish=ve,window.setTimeout(ve,320)}function L(v){const U=e.game;if(U===null||U.player.hand.some(G=>G.uid===v.uid))return;Er(v.kind==="star"?"place":"spell");const T=document.querySelector(".board-stage");if(T===null)return;const I=T.getBoundingClientRect(),O=p(v.coord,I,U.size);D(v,O.x,O.y,()=>{const G=h(O.x,O.y),k={dawn:"255, 217, 138",tide:"127, 232, 224",shade:"183, 156, 255"};s==null||s.burst(G.x,G.y,k[v.hue],o?0:10),M(O.x,O.y,O.radius,v.kind==="star"?"星体就位":`${v.cardName} · 星术触发`,v.kind,v.hue),v.kind==="star"&&y()})}function R(v){var ce,ue;const U=e.game;if(U===null||U.phase!=="player"||e.thinking)return;const T=(ce=e.pendingSpellUid)!=null?ce:e.selectedUid;if(T===null)return;const I=v.target;if(!(I instanceof HTMLElement))return;const O=I.closest("[data-spell-row]"),G=document.querySelector(".board-stage");let k=null;const K=e.pendingSpellUid!==null?"spell":"star";if(O!==null){const Y=Number(O.dataset.spellRow),ie=Number(O.dataset.spellCol);if(!Number.isFinite(Y)||!Number.isFinite(ie))return;k={row:Y,col:ie}}else if(G===null||!G.contains(I)||(k=_(v.clientX,v.clientY,G.getBoundingClientRect(),U.size),k===null))return;const H=m(T);if(H===null)return;const me=K==="star"?Sr(U,"player",T,k.row,k.col):yi(U,"player",T).some(Y=>Y.row===k.row&&Y.col===k.col),ve=U.player.hand.find(Y=>Y.uid===T),Se=ve===void 0?null:Wt(ve.defId),Fe=Se!==null&&Se.kind==="star"?Se.hue:"shade",Ve=H.getBoundingClientRect(),se=H.cloneNode(!0);se.classList.add("v17-ghost"),se.style.left=`${Ve.left}px`,se.style.top=`${Ve.top}px`,se.style.width=`${Ve.width}px`,se.style.height=`${Ve.height}px`,se.style.animation="none";const V={uid:T,kind:K,coord:k,cardRect:Ve,cardName:g(T),hue:Fe,cardClone:se};if(!me){S(H);const Y=(ue=document.querySelector(".board-stage"))==null?void 0:ue.getBoundingClientRect();if(Y!==void 0){const ie=p(k,Y,U.size);M(ie.x,ie.y,ie.radius,"不可落","invalid","shade")}y(),Er("invalid");return}K==="star"&&!o&&U1(T,540),window.setTimeout(()=>L(V),0)}function P(){s==null||s.resize()}function E(v){o=v.matches,s==null||s.setReduceMotion(o)}return sn(()=>{o=window.matchMedia("(prefers-reduced-motion: reduce)").matches,t.value!==null&&(s=Cr(t.value),s.setReduceMotion(o)),a=window.matchMedia("(prefers-reduced-motion: reduce)"),a.addEventListener("change",E),window.addEventListener("resize",P),document.addEventListener("click",R,!0)}),on(()=>{document.removeEventListener("click",R,!0),window.removeEventListener("resize",P),a==null||a.removeEventListener("change",E),s==null||s.destroy()}),Ft([()=>e.selectedUid,()=>e.pendingSpellUid],([v,U])=>{const T=v!=null?v:U;if(T===null&&c!==null){const I=m(c);I!==null&&!o&&I.animate([{transform:"scale(0.94)",filter:"brightness(1.25)"},{transform:"scale(1)",filter:"brightness(1)"}],{duration:260,easing:"cubic-bezier(0.2, 0.8, 0.2, 1)"})}c=T}),(v,U)=>(ye(),Cn(ka,{to:"body"},[N("div",pw,[N("canvas",{ref_key:"fxCanvas",ref:t,class:"v17-fx"},null,512),N("div",{ref_key:"ghostLayer",ref:i,class:"v17-ghosts"},null,512),(ye(!0),Ce(dt,null,dn(r.value,T=>(ye(),Ce("div",{key:T.id,class:Ze(["v17-effect",[T.tone,T.hue]]),style:In({left:`${T.x}px`,top:`${T.y}px`,"--ring-size":`${T.size}px`})},[U[0]||(U[0]=N("span",{class:"v17-ring"},null,-1)),U[1]||(U[1]=N("span",{class:"v17-ring v17-ring-inner"},null,-1)),N("span",mw,Pe(T.label),1)],6))),128))])]))}}),vw=Pt(_w,[["__scopeId","data-v-27d2db53"]]),xw=wt({__name:"TurnAtmosphere",setup(n){const e=Nt(),t=Ne(()=>{const i=e.game;return i===null||i.phase==="over"?!1:e.thinking||i.phase==="ai"});return(i,r)=>(ye(),Cn(ka,{to:"body"},[N("div",{class:Ze(["turn-atmosphere",{foe:t.value}]),"aria-hidden":"true"},[...r[0]||(r[0]=[N("span",{class:"vignette"},null,-1)])],2)]))}}),yw=Pt(xw,[["__scopeId","data-v-19d9171b"]]),Mw={class:"v18-res-layer","aria-hidden":"true"},Sw={key:0,class:"v18-wave-ring"},Ew={key:1,class:"v18-wave-ring v18-wave-ring-2"},bw={class:"v18-wave-label"},Tw=wt({__name:"ResonanceFx",setup(n){const e=Nt(),t=Oe(null),i=Oe([]);let r=null,s=!1,o=null,a=0,l=0,c="";function u(){const _=document.querySelector(".score-row.mine strong");if(_!==null){const p=_.getBoundingClientRect();return{x:p.right,y:p.top+p.height/2}}return{x:Math.min(220,window.innerWidth-40),y:118}}function f(_,p){var S,y,M;const h=(S=t.value)==null?void 0:S.getBoundingClientRect();return{x:_-((y=h==null?void 0:h.left)!=null?y:0),y:p-((M=h==null?void 0:h.top)!=null?M:0)}}function d(){if(s)return;const _=document.querySelector(".game-view");_!==null&&(_.classList.remove("v18-res-pulse"),_.offsetWidth,_.classList.add("v18-res-pulse"),window.setTimeout(()=>_.classList.remove("v18-res-pulse"),300))}function m(_){if(_<=0)return;const p=_/2,h=_>14?"big":_>4?"mid":"small",{x:S,y}=u(),M=f(S,y),D=h==="big"?"共鸣跃升":h==="mid"?`共鸣 +${Number.isInteger(p)?p:p.toFixed(1)}`:`共鸣 +${Number.isInteger(p)?p:p.toFixed(1)}`;if(!s){const R=h==="big"?"255, 214, 130":h==="mid"?"255, 226, 168":"205, 186, 255",P=h==="big"?34:h==="mid"?18:8;r==null||r.burst(M.x,M.y,R,P)}const L=++a;i.value.push({id:L,x:S,y,tier:h,label:D,delta2:_}),window.setTimeout(()=>{i.value=i.value.filter(R=>R.id!==L)},720),h==="big"&&d()}Ft(()=>{const _=e.game;return _===null?{key:"",res:0}:{key:`${_.levelId}-${_.turn}`,res:_.player.resonance2}},_=>{if(_.key===""){c="",l=0;return}if(_.key!==c){c=_.key,l=_.res;return}const p=_.res-l;l=_.res,!(p<=0)&&m(p)},{immediate:!0});function g(_){s=_.matches,r==null||r.setReduceMotion(s)}return sn(()=>{s=window.matchMedia("(prefers-reduced-motion: reduce)").matches,t.value!==null&&(r=Cr(t.value),r.setReduceMotion(s)),o=window.matchMedia("(prefers-reduced-motion: reduce)"),o.addEventListener("change",g)}),on(()=>{o==null||o.removeEventListener("change",g),r==null||r.destroy()}),(_,p)=>(ye(),Cn(ka,{to:"body"},[N("div",Mw,[N("canvas",{ref_key:"canvas",ref:t,class:"v18-res-canvas"},null,512),(ye(!0),Ce(dt,null,dn(i.value,h=>(ye(),Ce("div",{key:h.id,class:Ze(["v18-wave",h.tier]),style:In({left:`${h.x}px`,top:`${h.y}px`})},[h.tier!=="small"?(ye(),Ce("span",Sw)):It("",!0),h.tier==="big"?(ye(),Ce("span",Ew)):It("",!0),N("span",bw,Pe(h.label),1)],6))),128))])]))}}),ww=Pt(Tw,[["__scopeId","data-v-2ffd08f4"]]),Aw=wt({__name:"TurnHint",setup(n){const e=Nt(),t=Ne(()=>{const o=e.game;if(o===null)return"";if(o.phase==="over")return"对局已结束，查看结算结果。";if(e.thinking||o.phase==="ai")return"对手正在观星，请稍候…";const a=[];return o.mainUsed?a.push("主行动已用"):a.push(e.selectedUid!==null?"点击发光格落子":"选一张星卡落子"),o.spellUsed||a.push("可施展 1 次星术"),o.swapUsed||a.push("可免费弃抽"),o.mainUsed&&o.spellUsed&&o.swapUsed&&a.push("点「结束回合」"),a.join(" · ")}),i=Ne(()=>{const o=e.game;return o===null||o.phase!=="player"?!1:o.mainUsed&&o.spellUsed&&o.swapUsed}),r=Ne(()=>{const o=e.game;return o===null?"":e.thinking||o.phase==="ai"?"foe":"player"}),s=Ne(()=>{const o=e.game;return o===null?"":`${o.turn}-${r.value}`});return(o,a)=>xt(e).game!==null?(ye(),Ce("div",{key:0,class:Ze(["turn-hint",[r.value,{ready:i.value}]])},[a[1]||(a[1]=N("span",{class:"spark","aria-hidden":"true"},"✦",-1)),(ye(),Ce("span",{key:s.value,class:"text"},Pe(t.value),1)),N("button",{class:"replay",type:"button",title:"重看新手引导","aria-label":"重看新手引导",onClick:a[0]||(a[0]=l=>xt(e).requestTutorial())},"?")],2)):It("",!0)}}),Cw=Pt(Aw,[["__scopeId","data-v-c40966c4"]]),Rw={key:0,class:"tutorial",role:"dialog","aria-modal":"true","aria-label":"新手引导"},Pw={class:"guide-head"},Lw={class:"progress"},Dw={class:"guide-actions"},Uw=wt({__name:"TutorialGuide",setup(n){const e=Nt(),t=Oe(!1),i=Oe(0),r=Oe({top:0,left:0,width:0,height:0});let s=null;const o=[{title:"① 你的目标",body:"在星盘上放置星卡，让同色星卡沿发光接口连成星座。率先完成星契任务，或回合结束时共鸣值领先即可获胜。全程不掉血。",target:".left .score-panel, .left .panel, .left",place:"below"},{title:"② 选择手牌",body:"底部弧形手牌是你的星卡与星术。点击一张星卡即可选中，选中的卡会抬升发亮。",target:".bottom [data-hand-card], .bottom",place:"above"},{title:"③ 高收益落点",body:"选中星卡后，星盘上的光圈表示可落子位置；其中金色双层光圈是本回合收益最高的落点，优先放这里更容易触发共鸣。",target:".board-stage",place:"below"},{title:"④ 结束回合",body:"每回合可放 1 枚星卡、施展 1 次星术、免费弃抽 1 次。完成后点「结束回合」，对手会落子，然后轮到你。",target:".bottom button, .bottom",place:"above"}],a=Ne(()=>o[i.value]),l=Ne(()=>i.value===o.length-1),c=Ne(()=>{const p=r.value,S=a.value.place==="above"?Math.max(12,p.top-172):Math.min(window.innerHeight-196,p.top+p.height+14);return{top:`${Math.max(12,S)}px`}});function u(p){for(const h of p.split(",")){const S=document.querySelector(h.trim());if(S!==null&&S.getBoundingClientRect().width>0)return S}return null}async function f(){await Mr();const p=u(a.value.target);if(p===null){r.value={top:0,left:0,width:0,height:0};return}const h=p.getBoundingClientRect(),S=10;r.value={top:Math.max(0,h.top-S),left:Math.max(0,h.left-S),width:Math.min(window.innerWidth,h.width+S*2),height:Math.min(window.innerHeight,h.height+S*2)}}function d(){i.value=0,t.value=!0,f()}function m(p){t.value=!1,e.completeTutorial()}function g(){if(l.value){m();return}i.value+=1,f()}function _(p){t.value&&(p.key==="Escape"?(p.preventDefault(),m()):(p.key==="Enter"||p.key===" ")&&(p.preventDefault(),g()))}return Ft(()=>e.tutorialRequest,p=>{p>0&&d()}),Ft(()=>e.game,p=>{p!==null&&!t.value&&e.tutorialAutoShown===!1&&(e.tutorialAutoShown=!0,e.tutorialDone||d())},{immediate:!0}),sn(()=>{window.addEventListener("keydown",_),window.addEventListener("resize",f),s=new ResizeObserver(()=>void f()),s.observe(document.documentElement)}),on(()=>{window.removeEventListener("keydown",_),window.removeEventListener("resize",f),s==null||s.disconnect()}),(p,h)=>t.value?(ye(),Ce("div",Rw,[N("div",{class:"spotlight",style:In({top:`${r.value.top}px`,left:`${r.value.left}px`,width:`${r.value.width}px`,height:`${r.value.height}px`})},null,4),N("div",{class:Ze(["guide-card",a.value.place]),style:In(c.value)},[N("div",Pw,[N("h2",null,Pe(a.value.title),1),N("span",Lw,Pe(i.value+1)+" / "+Pe(o.length),1)]),N("p",null,Pe(a.value.body),1),N("div",Dw,[N("button",{class:"skip",type:"button",onClick:h[0]||(h[0]=S=>m())},"跳过引导"),N("button",{class:"next",type:"button",onClick:g},Pe(l.value?"开始对局":"下一步"),1)])],6)])):It("",!0)}}),Iw=Pt(Uw,[["__scopeId","data-v-ea96397e"]]),Nw={class:"highlight-root","aria-live":"polite"},Fw={class:"label"},Ow={class:"sub"},Bw=wt({__name:"HighlightFx",setup(n){const e=Nt(),t=Oe(null);let i=null,r=!1,s=null;const o=Oe(null);let a=0,l=null;function c(d){let m=0;const g=d.filter(_=>_.faction==="player"&&(_.type==="place"||_.type==="spell"));for(let _=g.length-1;_>=0&&g[_].delta2>0;_-=1)m+=1;return m}function u(d,m,g){o.value={id:++a,label:d,sub:m,tier:g},!r&&i!==null&&i.burst(window.innerWidth/2,window.innerHeight*.38,g==="chain"?"255, 217, 138":"127, 232, 224",30),l!==null&&clearTimeout(l),l=setTimeout(()=>{o.value=null},1900)}function f(d){const m=e.game;if(m===null)return;const g=d.detail.match(/(\d+)\s*,\s*(\d+)\s*\)/);if(g!==null){const p=Number(g[1])-1,h=Number(g[2])-1,S=$i(m,p,h);if(S.length>=4){u(`✦ 长连通 ×${S.length}`,"星轨绵延，共鸣回响","chain");return}}const _=c(m.log);_>=3&&u(`✦ 连续共鸣 ×${_}`,"连续回合正收益","combo")}return Ft(()=>{var d,m;return(m=(d=e.game)==null?void 0:d.log.length)!=null?m:0},(d,m)=>{if(e.game===null||d<=m)return;const g=e.game.log[d-1];g===void 0||g.faction!=="player"||g.type!=="place"||f(g)}),Ft(()=>{var d;return(d=e.game)==null?void 0:d.levelId},()=>{o.value=null,l!==null&&clearTimeout(l)}),sn(()=>{var m;s=window.matchMedia("(prefers-reduced-motion: reduce)"),r=s.matches;const d=g=>{r=g.matches};(m=s.addEventListener)==null||m.call(s,"change",d),t.value!==null&&(i=Cr(t.value))}),on(()=>{var d;l!==null&&clearTimeout(l),(d=s==null?void 0:s.removeEventListener)==null||d.call(s,"change",()=>{}),i=null}),(d,m)=>(ye(),Ce("div",Nw,[N("canvas",{ref_key:"canvas",ref:t,class:"fx-canvas"},null,512),ct(sp,{name:"hl"},{default:lu(()=>[o.value!==null?(ye(),Ce("div",{key:o.value.id,class:Ze(["highlight-card",o.value.tier])},[N("div",Fw,Pe(o.value.label),1),N("div",Ow,Pe(o.value.sub),1)],2)):It("",!0)]),_:1})]))}}),kw=Pt(Bw,[["__scopeId","data-v-5b4ba74c"]]),zw={key:0,class:"game-view"},Hw={class:"board-stage"},Vw=["aria-expanded"],Gw={class:"hud"},Ww={class:"top"},$w={class:"turn-hint-slot"},Xw={class:"bottom"},qw={key:1,class:"empty"},Yw=wt({__name:"GameView",setup(n){const e=Nt(),t=Oe(!1);return(i,r)=>xt(e).game!==null?(ye(),Ce("div",zw,[N("div",Hw,[ct(TT),ct(O1),ct(D1)]),ct(vw),ct(ww),ct(kw),ct(yw),ct(A1),N("button",{class:"side-toggle",type:"button","aria-expanded":t.value,onClick:r[0]||(r[0]=s=>t.value=!t.value)},Pe(t.value?"收起面板":"战况 / 任务"),9,Vw),N("div",Gw,[N("div",Ww,[ct(OT),N("div",$w,[ct(Cw)])]),N("div",{class:Ze(["left",{open:t.value}])},[ct(rw)],2),N("div",{class:Ze(["right",{open:t.value}])},[ct(j1)],2),N("div",Xw,[ct(S1)])]),ct(hw),ct(Iw)])):(ye(),Ce("div",qw,"尚未开始对局"))}}),Kw=Pt(Yw,[["__scopeId","data-v-c676e0db"]]),jw={class:"settings"},Zw={class:"card panel"},Jw={class:"rows"},Qw={class:"row"},eA={class:"choices"},tA={class:"row"},nA={class:"toggle-text"},iA={class:"row"},rA=wt({__name:"SettingsView",setup(n){const e=Nt();function t(){const i=e.settings.sound;e.toggleSound(),!i&&e.settings.sound&&Er("select")}return(i,r)=>(ye(),Ce("div",jw,[r[9]||(r[9]=N("div",{class:"nebula","aria-hidden":"true"},null,-1)),N("div",Zw,[r[7]||(r[7]=N("header",{class:"card-head"},[N("p",{class:"eyebrow"},"SETTINGS"),N("h2",null,"设置"),N("p",{class:"sub"},"观星台的偏好与存档管理")],-1)),N("div",Jw,[N("div",Qw,[r[3]||(r[3]=N("div",{class:"row-label"},[N("span",{class:"row-title"},"画质档位"),N("small",null,"低画质关闭高像素比与粒子爆发")],-1)),N("div",eA,[N("button",{type:"button",class:Ze({active:xt(e).settings.quality==="high"}),onClick:r[0]||(r[0]=s=>xt(e).setQuality("high"))},"高",2),N("button",{type:"button",class:Ze({active:xt(e).settings.quality==="low"}),onClick:r[1]||(r[1]=s=>xt(e).setQuality("low"))},"低",2)])]),N("div",tA,[r[5]||(r[5]=N("div",{class:"row-label"},[N("span",{class:"row-title"},"音效提示"),N("small",null,"合成音效，开启时试听一声")],-1)),N("button",{class:Ze(["toggle",{on:xt(e).settings.sound}]),type:"button",onClick:t},[r[4]||(r[4]=N("span",{class:"toggle-dot"},null,-1)),N("span",nA,Pe(xt(e).settings.sound?"开启":"关闭"),1)],2)]),N("div",iA,[r[6]||(r[6]=N("div",{class:"row-label"},[N("span",{class:"row-title"},"存档与进度"),N("small",null,"清除本地存档、解锁与最佳成绩")],-1)),N("button",{class:"reset-btn",type:"button",onClick:r[2]||(r[2]=s=>xt(e).resetAll())},"重置全部进度")])]),r[8]||(r[8]=N("p",{class:"note"},"存档使用 localStorage：star-pact.save.v1 / progress.v1 / settings.v1。重置不可撤销。",-1))])]))}}),sA=Pt(rA,[["__scopeId","data-v-b3625614"]]),oA={class:"score-info"},aA={class:"card panel"},lA=wt({__name:"ScoreInfoView",setup(n){const e=[{item:"必做：着色器效果",done:"已实现",where:"src/render/shaders/*（6 个 GLSL ES 1.0 文件）",commit:"cae0284 feat(render)"},{item:"必做：完整可交互系统",done:"已实现",where:"src/core/* + src/ui/views/GameView.vue + src/state/store.ts",commit:"fa030e7 feat(core)"},{item:"加分：Git 多次提交",done:"已实现",where:"本地仓库历史（≥8 次规范提交）",commit:"git log --oneline"},{item:"可选：数据存储",done:"已实现",where:"src/state/persist.ts（localStorage 存档/读档/解锁）",commit:"阶段 7 提交"},{item:"终极：联机对战",done:"按最终要求不实现",where:"docs/GDD.md 备注",commit:"—"}];return(t,i)=>(ye(),Ce("div",oA,[N("div",aA,[i[1]||(i[1]=N("h2",null,"课程作业评分信息",-1)),N("table",null,[i[0]||(i[0]=N("thead",null,[N("tr",null,[N("th",null,"评分项"),N("th",null,"状态"),N("th",null,"实现位置"),N("th",null,"提交")])],-1)),N("tbody",null,[(ye(),Ce(dt,null,dn(e,r=>N("tr",{key:r.item},[N("td",null,Pe(r.item),1),N("td",{class:Ze(r.done==="已实现"?"ok":"muted")},Pe(r.done),3),N("td",null,[N("code",null,Pe(r.where),1)]),N("td",null,[N("code",null,Pe(r.commit),1)])])),64))])]),i[2]||(i[2]=Kr('<h3 data-v-173c5fb7>作业提交表字段（截图留存）</h3><table data-v-173c5fb7><thead data-v-173c5fb7><tr data-v-173c5fb7><th data-v-173c5fb7>项目名称</th><th data-v-173c5fb7>是否使用Git</th><th data-v-173c5fb7>代码托管平台</th><th data-v-173c5fb7>Git仓库链接</th><th data-v-173c5fb7>是否制作着色器</th><th data-v-173c5fb7>着色器说明</th><th data-v-173c5fb7>是否上线</th><th data-v-173c5fb7>上线链接</th></tr></thead><tbody data-v-173c5fb7><tr data-v-173c5fb7><td data-v-173c5fb7>星轨契约 Star Pact</td><td data-v-173c5fb7>是</td><td data-v-173c5fb7>GitHub</td><td data-v-173c5fb7>待填写</td><td data-v-173c5fb7>是</td><td data-v-173c5fb7>FBM 星云 / Fresnel 全息 / 流光连线</td><td data-v-173c5fb7>待填写</td><td data-v-173c5fb7>待填写</td></tr></tbody></table><p class="note" data-v-173c5fb7>完整映射与截图见 docs/评分信息表.md。</p>',3))])]))}}),cA=Pt(lA,[["__scopeId","data-v-173c5fb7"]]),uA={class:"app-root"},fA=wt({__name:"App",setup(n){const e=Nt(),t=Ne(()=>e.route);sn(()=>{e.restoreSettings(),Xv()}),Ft(()=>e.settings.sound,r=>qv(r),{immediate:!0});function i(){e.setRoute("menu")}return(r,s)=>(ye(),Ce("div",uA,[t.value==="menu"?(ye(),Cn(f0,{key:0})):t.value==="levels"?(ye(),Cn(F0,{key:1})):t.value==="game"?(ye(),Cn(Kw,{key:2})):t.value==="settings"?(ye(),Cn(sA,{key:3})):t.value==="score"?(ye(),Cn(cA,{key:4})):It("",!0),t.value!=="menu"?(ye(),Ce("button",{key:5,class:"back-fab",type:"button",onClick:i},"返回主菜单")):It("",!0)]))}}),cm=tv(fA);cm.use(rv());cm.mount("#app");
