var um=Object.defineProperty;var fm=(n,e,t)=>e in n?um(n,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):n[e]=t;var lt=(n,e,t)=>fm(n,typeof e!="symbol"?e+"":e,t);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();/**
* @vue/shared v3.5.47
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/function jc(n){const e=Object.create(null);for(const t of n.split(","))e[t]=1;return t=>t in e}const mt={},hr=[],ti=()=>{},Hd=()=>!1,wa=n=>n.charCodeAt(0)===111&&n.charCodeAt(1)===110&&(n.charCodeAt(2)>122||n.charCodeAt(2)<97),Aa=n=>n.startsWith("onUpdate:"),Rt=Object.assign,Zc=(n,e)=>{const t=n.indexOf(e);t>-1&&n.splice(t,1)},dm=Object.prototype.hasOwnProperty,it=(n,e)=>dm.call(n,e),ze=Array.isArray,ki=n=>cs(n)==="[object Map]",sa=n=>cs(n)==="[object Set]",Fu=n=>cs(n)==="[object Date]",qe=n=>typeof n=="function",Mt=n=>typeof n=="string",Dn=n=>typeof n=="symbol",ut=n=>n!==null&&typeof n=="object",Vd=n=>(ut(n)||qe(n))&&qe(n.then)&&qe(n.catch),Gd=Object.prototype.toString,cs=n=>Gd.call(n),hm=n=>cs(n).slice(8,-1),Wd=n=>cs(n)==="[object Object]",Ca=n=>Mt(n)&&n!=="NaN"&&n[0]!=="-"&&""+parseInt(n,10)===n,Ds=jc(",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"),pm=1e4,Ra=n=>{let e=Object.create(null),t=0;return(i=>{const r=e[i];return r!==void 0?r:(++t>pm&&(e=Object.create(null),t=1),e[i]=n(i))})},mm=/-\w/g,$n=Ra(n=>n.replace(mm,e=>e.slice(1).toUpperCase())),gm=/\B([A-Z])/g,Tr=Ra(n=>n.replace(gm,"-$1").toLowerCase()),$d=Ra(n=>n.charAt(0).toUpperCase()+n.slice(1)),Qa=Ra(n=>n?`on${$d(n)}`:""),ei=(n,e)=>!Object.is(n,e),el=(n,...e)=>{for(let t=0;t<n.length;t++)n[t](...e)},Xd=(n,e,t,i=!1)=>{Object.defineProperty(n,e,{configurable:!0,enumerable:!1,writable:i,value:t})},_m=n=>{const e=parseFloat(n);return isNaN(e)?n:e},vm=n=>{const e=Mt(n)?Number(n):NaN;return isNaN(e)?n:e};let Ou;const Pa=()=>Ou||(Ou=typeof globalThis!="undefined"?globalThis:typeof self!="undefined"?self:typeof window!="undefined"?window:typeof global!="undefined"?global:{});function Un(n){if(ze(n)){const e={};for(let t=0;t<n.length;t++){const i=n[t],r=Mt(i)?Sm(i):Un(i);if(r)for(const s in r)e[s]=r[s]}return e}else if(Mt(n)||ut(n))return n}const xm=/;(?![^(]*\))/g,ym=/:([^]+)/,Mm=/"(?:[^"\\]|\\[^])*"|'(?:[^'\\]|\\[^])*'|\\[^]|\/\*[^]*?\*\//g;function Sm(n){const e={};return n.replace(Mm,t=>t.startsWith("/*")?"":t).split(xm).forEach(t=>{if(t){const i=t.split(ym);i.length>1&&(e[i[0].trim()]=i[1].trim())}}),e}function Ze(n){let e="";if(Mt(n))e=n;else if(ze(n))for(let t=0;t<n.length;t++){const i=Ze(n[t]);i&&(e+=i+" ")}else if(ut(n))for(const t in n)n[t]&&(e+=t+" ");return e.trim()}const Em="itemscope,allowfullscreen,disablepictureinpicture,disableremoteplayback,formnovalidate,ismap,nomodule,novalidate,playsinline,readonly",bm=jc(Em);function qd(n){return!!n||n===""}function Tm(n,e,t){if(n.length!==e.length)return!1;let i=!0;for(let r=0;i&&r<n.length;r++)i=La(n[r],e[r],t);return i}function Bu(n,e,t){if(n.size!==e.size)return!1;const i=Array.from(e),r=new Uint8Array(i.length);for(const s of n){let o=-1;for(let a=0;a<i.length;a++)if(!r[a]&&La(s,i[a],t)){o=a;break}if(o<0)return!1;r[o]=1}return!0}function wm(n,e,t){let i=ki(n),r=ki(e);if(i||r||(i=sa(n),r=sa(e),i||r))return i&&r?Bu(n,e,t):!1;const s=Object.keys(n).length,o=Object.keys(e).length;if(s!==o)return!1;for(const a in n){const l=it(n,a),c=it(e,a);if(l&&!c||!l&&c||!La(n[a],e[a],t))return!1}return zu(n)===zu(e)}function ku(n,e,t,i){t||(t=[new Map,new Map]);const[r,s]=t;if(r.has(n)||s.has(e))return r.get(n)===e&&s.get(e)===n;r.set(n,e),s.set(e,n);const o=i(n,e,t);return r.delete(n),s.delete(e),o}function La(n,e,t){if(n===e)return!0;let i=Fu(n),r=Fu(e);return i||r?i&&r?n.getTime()===e.getTime():!1:(i=Dn(n),r=Dn(e),i||r?n===e:(i=ze(n),r=ze(e),i||r?i&&r?ku(n,e,t,Tm):!1:(i=ut(n),r=ut(e),i||r?!i||!r?!1:ku(n,e,t,wm):String(n)===String(e))))}function zu(n){return Object.getPrototypeOf(n)===null&&n[Symbol.toPrimitive]==null&&typeof n.toString!="function"&&typeof n.valueOf!="function"?cs(n):String(n)}const Yd=n=>!!(n&&n.__v_isRef===!0),Pe=n=>Mt(n)?n:n==null?"":ze(n)||ut(n)&&(n.toString===Gd||!qe(n.toString))?Yd(n)?Pe(n.value):JSON.stringify(n,Kd,2):String(n),Kd=(n,e)=>Yd(e)?Kd(n,e.value):ki(e)?{[`Map(${e.size})`]:[...e.entries()].reduce((t,[i,r],s)=>(t[tl(i,s)+" =>"]=r,t),{})}:sa(e)?{[`Set(${e.size})`]:[...e.values()].map(t=>tl(t))}:Dn(e)?tl(e):ut(e)&&!ze(e)&&!Wd(e)?String(e):e,tl=(n,e="")=>{var t;return Dn(n)?`Symbol(${(t=n.description)!=null?t:e})`:n};/**
* @vue/reactivity v3.5.47
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/let Ut;class Jc{constructor(e=!1){this.detached=e,this._active=!0,this._on=0,this.effects=[],this.cleanups=[],this._isPaused=!1,this._warnOnRun=!0,this.__v_skip=!0,!e&&Ut&&(Ut.active?(this.parent=Ut,this.index=(Ut.scopes||(Ut.scopes=[])).push(this)-1):(this._active=!1,this._warnOnRun=!1))}get active(){return this._active}pause(){if(this._active){this._isPaused=!0;let e,t;if(this.scopes){const i=this.scopes.slice();for(e=0,t=i.length;e<t;e++)i[e].pause()}for(e=0,t=this.effects.length;e<t;e++)this.effects[e].pause()}}resume(){if(this._active&&this._isPaused){this._isPaused=!1;let e,t;if(this.scopes){const r=this.scopes.slice();for(e=0,t=r.length;e<t;e++)r[e].resume()}const i=this.effects.slice();for(e=0,t=i.length;e<t;e++)i[e].resume()}}run(e){if(this._active){const t=Ut;try{return Ut=this,e()}finally{Ut=t}}}on(){++this._on===1&&(this.prevScope=Ut,Ut=this)}off(){if(this._on>0&&--this._on===0){if(Ut===this)Ut=this.prevScope;else{let e=Ut;for(;e;){if(e.prevScope===this){e.prevScope=this.prevScope;break}e=e.prevScope}}this.prevScope=void 0}}stop(e){if(this._active){this._active=!1;let t,i;for(t=0,i=this.effects.length;t<i;t++)this.effects[t].stop();for(this.effects.length=0,t=0,i=this.cleanups.length;t<i;t++)this.cleanups[t]();if(this.cleanups.length=0,this.scopes){const r=this.scopes.slice();for(t=0,i=r.length;t<i;t++)r[t].stop(!0);this.scopes.length=0}if(!this.detached&&this.parent&&!e){const r=this.parent.scopes.pop();r&&r!==this&&(this.parent.scopes[this.index]=r,r.index=this.index)}this.parent=void 0}}}function jd(n){return new Jc(n)}function Qc(){return Ut}function Zd(n,e=!1){Ut&&(Ut.active?Ut.cleanups.push(n):n())}let _t;const nl=new WeakSet;class Jd{constructor(e){this.fn=e,this.deps=void 0,this.depsTail=void 0,this.flags=5,this.next=void 0,this.cleanup=void 0,this.scheduler=void 0,Ut&&(Ut.active?Ut.effects.push(this):this.flags&=-2)}pause(){this.flags|=64}resume(){this.flags&64&&(this.flags&=-65,nl.has(this)&&(nl.delete(this),this.trigger()))}notify(){this.flags&2&&!(this.flags&32)||this.flags&8||eh(this)}run(){if(!(this.flags&1))return this.fn();this.flags|=2,Hu(this),th(this);const e=_t,t=Xn;_t=this,Xn=!0;try{return this.fn()}finally{nh(this),_t=e,Xn=t,this.flags&=-3}}stop(){if(this.flags&1){for(let e=this.deps;e;e=e.nextDep)nu(e);this.deps=this.depsTail=void 0,Hu(this),this.onStop&&this.onStop(),this.flags&=-2}}trigger(){this.flags&64?nl.add(this):this.scheduler?this.scheduler():this.runIfDirty()}runIfDirty(){Wl(this)&&this.run()}get dirty(){return Wl(this)}}let Qd=0,Us,Is;function eh(n,e=!1){if(n.flags|=8,e){n.next=Is,Is=n;return}n.next=Us,Us=n}function eu(){Qd++}function tu(){if(--Qd>0)return;if(Is){let e=Is;for(Is=void 0;e;){const t=e.next;e.next=void 0,e.flags&=-9,e=t}}let n;for(;Us;){let e=Us;for(Us=void 0;e;){const t=e.next;if(e.next=void 0,e.flags&=-9,e.flags&1)try{e.trigger()}catch(i){n||(n=i)}e=t}}if(n)throw n}function th(n){for(let e=n.deps;e;e=e.nextDep)e.version=-1,e.prevActiveLink=e.dep.activeLink,e.dep.activeLink=e}function nh(n){let e,t=n.depsTail,i=t;for(;i;){const r=i.prevDep;i.version===-1?(i===t&&(t=r),nu(i),Am(i)):e=i,i.dep.activeLink=i.prevActiveLink,i.prevActiveLink=void 0,i=r}n.deps=e,n.depsTail=t}function Wl(n){for(let e=n.deps;e;e=e.nextDep)if(e.dep.version!==e.version||e.dep.computed&&(ih(e.dep.computed)||e.dep.version!==e.version))return!0;return!!n._dirty}function ih(n){if(n.flags&4&&!(n.flags&16)||(n.flags&=-17,n.globalVersion===Vs)||(n.globalVersion=Vs,!n.isSSR&&n.flags&128&&(!n.deps&&!n._dirty||!Wl(n))))return;n.flags|=2;const e=n.dep,t=_t,i=Xn;_t=n,Xn=!0;try{th(n);const r=n.fn(n._value);(e.version===0||ei(r,n._value))&&(n.flags|=128,n._value=r,e.version++)}catch(r){throw e.version++,r}finally{_t=t,Xn=i,nh(n),n.flags&=-3}}function nu(n,e=!1){const{dep:t,prevSub:i,nextSub:r}=n;if(i&&(i.nextSub=r,n.prevSub=void 0),r&&(r.prevSub=i,n.nextSub=void 0),t.subs===n&&(t.subs=i,!i&&t.computed)){t.computed.flags&=-5;for(let s=t.computed.deps;s;s=s.nextDep)nu(s,!0)}!e&&!--t.sc&&t.map&&t.map.delete(t.key)}function Am(n){const{prevDep:e,nextDep:t}=n;e&&(e.nextDep=t,n.prevDep=void 0),t&&(t.prevDep=e,n.nextDep=void 0)}let Xn=!0;const rh=[];function ni(){rh.push(Xn),Xn=!1}function ii(){const n=rh.pop();Xn=n===void 0?!0:n}function Hu(n){const{cleanup:e}=n;if(n.cleanup=void 0,e){const t=_t;_t=void 0;try{e()}finally{_t=t}}}let Vs=0;class Cm{constructor(e,t){this.sub=e,this.dep=t,this.version=t.version,this.nextDep=this.prevDep=this.nextSub=this.prevSub=this.prevActiveLink=void 0}}class iu{constructor(e){this.computed=e,this.version=0,this.activeLink=void 0,this.subs=void 0,this.map=void 0,this.key=void 0,this.sc=0,this.__v_skip=!0}track(e){if(!_t||!Xn||_t===this.computed)return;let t=this.activeLink;if(t===void 0||t.sub!==_t)t=this.activeLink=new Cm(_t,this),_t.deps?(t.prevDep=_t.depsTail,_t.depsTail.nextDep=t,_t.depsTail=t):_t.deps=_t.depsTail=t,sh(t);else if(t.version===-1&&(t.version=this.version,t.nextDep)){const i=t.nextDep;i.prevDep=t.prevDep,t.prevDep&&(t.prevDep.nextDep=i),t.prevDep=_t.depsTail,t.nextDep=void 0,_t.depsTail.nextDep=t,_t.depsTail=t,_t.deps===t&&(_t.deps=i)}return t}trigger(e){this.version++,Vs++,this.notify(e)}notify(e){eu();try{for(let t=this.subs;t;t=t.prevSub)t.sub.notify()&&t.sub.dep.notify()}finally{tu()}}}function sh(n){if(n.dep.sc++,n.sub.flags&4){const e=n.dep.computed;if(e&&!n.dep.subs){e.flags|=20;for(let i=e.deps;i;i=i.nextDep)sh(i)}const t=n.dep.subs;t!==n&&(n.prevSub=t,t&&(t.nextSub=n)),n.dep.subs=n}}const oa=new WeakMap,gr=Symbol(""),$l=Symbol(""),es=Symbol("");function Vt(n,e,t){if(Xn&&_t){let i=oa.get(n);i||oa.set(n,i=new Map);let r=i.get(t);r||(i.set(t,r=new iu),r.map=i,r.key=t),r.track()}}function gi(n,e,t,i,r,s){const o=oa.get(n);if(!o){Vs++;return}const a=l=>{l&&l.trigger()};if(eu(),e==="clear")o.forEach(a);else{const l=ze(n),c=l&&Ca(t);if(l&&t==="length"){const u=Number(i);o.forEach((f,h)=>{(h==="length"||h===es||!Dn(h)&&h>=u)&&a(f)})}else switch((t!==void 0||o.has(void 0))&&a(o.get(t)),c&&a(o.get(es)),e){case"add":l?c&&a(o.get("length")):(a(o.get(gr)),ki(n)&&a(o.get($l)));break;case"delete":l||(a(o.get(gr)),ki(n)&&a(o.get($l)));break;case"set":ki(n)&&a(o.get(gr));break}}tu()}function Rm(n,e){const t=oa.get(n);return t&&t.get(e)}function Cr(n){const e=et(n);return e===n||(Vt(e,"iterate",es),un(n))?e:Yn(n)?qn(n)?e.map(t=>Gi(yn(t))):e.map(Gi):e.map(yn)}function Da(n){return Vt(n=et(n),"iterate",es),n}const Pm=n=>Gi(yn(n));function pi(n){return Yn(n)?qn(n)?Pm:Gi:yn}const Lm={__proto__:null,[Symbol.iterator](){return il(this,Symbol.iterator,pi(this))},concat(...n){return Cr(this).concat(...n.map(e=>ze(e)?Cr(e):e))},entries(){const n=pi(this);return il(this,"entries",e=>(e[1]=n(e[1]),e))},every(n,e){return si(this,"every",n,e,void 0,arguments)},filter(n,e){return si(this,"filter",n,e,t=>t.map(pi(this)),arguments)},find(n,e){return si(this,"find",n,e,t=>pi(this)(t),arguments)},findIndex(n,e){return si(this,"findIndex",n,e,void 0,arguments)},findLast(n,e){return si(this,"findLast",n,e,t=>pi(this)(t),arguments)},findLastIndex(n,e){return si(this,"findLastIndex",n,e,void 0,arguments)},forEach(n,e){return si(this,"forEach",n,e,void 0,arguments)},includes(...n){return rl(this,"includes",n)},indexOf(...n){return rl(this,"indexOf",n)},join(n){return Cr(this).join(n)},lastIndexOf(...n){return rl(this,"lastIndexOf",n)},map(n,e){return si(this,"map",n,e,void 0,arguments)},pop(){return _s(this,"pop")},push(...n){return _s(this,"push",n)},reduce(n,...e){return Gu(this,"reduce",n,e)},reduceRight(n,...e){return Gu(this,"reduceRight",n,e)},shift(){return _s(this,"shift")},some(n,e){return si(this,"some",n,e,void 0,arguments)},splice(...n){return _s(this,"splice",n)},toReversed(){return Cr(this).toReversed()},toSorted(n){return Cr(this).toSorted(n)},toSpliced(...n){return Cr(this).toSpliced(...n)},unshift(...n){return _s(this,"unshift",n)},values(){return il(this,"values",pi(this))}};function il(n,e,t){const i=Da(n),r=i[e],s=r.call(i);if(i!==n&&!un(n)){if(s[Symbol.toStringTag]==="Array Iterator"){const o=Object.create(Object.getPrototypeOf(s));return o.next=()=>Vu(s.next(),t),r!==oh[e]&&Object.defineProperties(o,{return:{get(){const a=s.return;return typeof a=="function"?a.bind(s):a}},throw:{get(){const a=s.throw;return typeof a=="function"?a.bind(s):a}}}),o}s._next=s.next,s.next=()=>Vu(s._next(),t)}return s}function Vu(n,e){return n.done||(n.value=e(n.value)),n}const oh=Array.prototype;function si(n,e,t,i,r,s){const o=Da(n),a=o!==n&&!un(n),l=o[e];if(l!==oh[e]){const f=l.apply(n,s);return a?yn(f):f}let c=t;if(o!==n)if(a){const f=pi(n);c=function(h,m){return t.call(this,f(h),m,n)}}else t.length>2&&(c=function(f,h){return t.call(this,f,h,n)});const u=l.call(o,c,i);return a&&r?r(u):u}function Gu(n,e,t,i){const r=Da(n),s=r!==n&&!un(n);let o=t,a=!1;if(r!==n)if(s){const c=pi(n);a=i.length===0,o=function(u,f,h){return a&&(a=!1,u=c(u)),t.call(this,u,c(f),h,n)}}else t.length>3&&(o=function(c,u,f){return t.call(this,c,u,f,n)});const l=r[e](o,...i);return a?pi(n)(l):l}function rl(n,e,t){const i=et(n);Vt(i,"iterate",es);const r=i[e](...t);return(r===-1||r===!1)&&Ia(t[0])?(t[0]=et(t[0]),i[e](...t)):r}function _s(n,e,t=[]){ni(),eu();const i=et(n)[e].apply(n,t);return tu(),ii(),i}const Dm=jc("__proto__,__v_isRef,__isVue"),ah=new Set(Object.getOwnPropertyNames(Symbol).filter(n=>n!=="arguments"&&n!=="caller").map(n=>Symbol[n]).filter(Dn));function Um(n){Dn(n)||(n=String(n));const e=et(this);return Vt(e,"has",n),e.hasOwnProperty(n)}class lh{constructor(e=!1,t=!1){this._isReadonly=e,this._isShallow=t}get(e,t,i){if(t==="__v_skip")return e.__v_skip;const r=this._isReadonly,s=this._isShallow;if(t==="__v_isReactive")return!r;if(t==="__v_isReadonly")return r;if(t==="__v_isShallow")return s;if(t==="__v_raw")return i===(r?s?Gm:dh:s?fh:uh).get(e)||Object.getPrototypeOf(e)===Object.getPrototypeOf(i)?e:void 0;const o=ze(e);if(!r){let l;if(o&&(l=Lm[t]))return l;if(t==="hasOwnProperty")return Um}const a=Reflect.get(e,t,St(e)?e:i);if((Dn(t)?ah.has(t):Dm(t))||(r||Vt(e,"get",t),s))return a;if(St(a)){const l=o&&Ca(t)?a:a.value;return r&&ut(l)?ql(l):l}return ut(a)?r?ql(a):Ua(a):a}}class ch extends lh{constructor(e=!1){super(!1,e)}set(e,t,i,r){let s=e[t];const o=ze(e)&&Ca(t);if(!this._isShallow){const c=Yn(s);if(!un(i)&&!Yn(i)&&(s=et(s),i=et(i)),!o&&St(s)&&!St(i))return c||(s.value=i),!0}const a=o?Number(t)<e.length:it(e,t),l=Reflect.set(e,t,i,St(e)?e:r);return e===et(r)&&l&&(a?ei(i,s)&&gi(e,"set",t,i):gi(e,"add",t,i)),l}deleteProperty(e,t){const i=it(e,t);e[t];const r=Reflect.deleteProperty(e,t);return r&&i&&gi(e,"delete",t,void 0),r}has(e,t){const i=Reflect.has(e,t);return(!Dn(t)||!ah.has(t))&&Vt(e,"has",t),i}ownKeys(e){return Vt(e,"iterate",ze(e)?"length":gr),Reflect.ownKeys(e)}}class Im extends lh{constructor(e=!1){super(!0,e)}set(e,t){return!0}deleteProperty(e,t){return!0}}const Nm=new ch,Fm=new Im,Om=new ch(!0);const Xl=n=>n,_o=n=>Reflect.getPrototypeOf(n);function Bm(n,e,t){return function(...i){const r=this.__v_raw,s=et(r),o=ki(s),a=n==="entries"||n===Symbol.iterator&&o,l=n==="keys"&&o,c=r[n](...i),u=t?Xl:e?Gi:yn;return!e&&Vt(s,"iterate",l?$l:gr),Rt(Object.create(c),{next(){const{value:f,done:h}=c.next();return h?{value:f,done:h}:{value:a?[u(f[0]),u(f[1])]:u(f),done:h}}})}}function vo(n){return function(...e){return n==="delete"?!1:n==="clear"?void 0:this}}function km(n,e){const t={get(r){const s=this.__v_raw,o=et(s),a=et(r);n||(ei(r,a)&&Vt(o,"get",r),Vt(o,"get",a));const{has:l}=_o(o),c=e?Xl:n?Gi:yn;if(l.call(o,r))return c(s.get(r));if(l.call(o,a))return c(s.get(a));s!==o&&s.get(r)},get size(){const r=this.__v_raw;return!n&&Vt(et(r),"iterate",gr),r.size},has(r){const s=this.__v_raw,o=et(s),a=et(r);return n||(ei(r,a)&&Vt(o,"has",r),Vt(o,"has",a)),r===a?s.has(r):s.has(r)||s.has(a)},forEach(r,s){const o=this,a=o.__v_raw,l=et(a),c=e?Xl:n?Gi:yn;return!n&&Vt(l,"iterate",gr),a.forEach((u,f)=>r.call(s,c(u),c(f),o))}};return Rt(t,n?{add:vo("add"),set:vo("set"),delete:vo("delete"),clear:vo("clear")}:{add(r){const s=et(this),o=_o(s),a=et(r),l=!e&&!un(r)&&!Yn(r)?a:r;return o.has.call(s,l)||ei(r,l)&&o.has.call(s,r)||ei(a,l)&&o.has.call(s,a)||(s.add(l),gi(s,"add",l,l)),this},set(r,s){!e&&!un(s)&&!Yn(s)&&(s=et(s));const o=et(this),{has:a,get:l}=_o(o);let c=a.call(o,r);c||(r=et(r),c=a.call(o,r));const u=l.call(o,r);return o.set(r,s),c?ei(s,u)&&gi(o,"set",r,s):gi(o,"add",r,s),this},delete(r){const s=et(this),{has:o,get:a}=_o(s);let l=o.call(s,r);l||(r=et(r),l=o.call(s,r)),a&&a.call(s,r);const c=s.delete(r);return l&&gi(s,"delete",r,void 0),c},clear(){const r=et(this),s=r.size!==0,o=r.clear();return s&&gi(r,"clear",void 0,void 0),o}}),["keys","values","entries",Symbol.iterator].forEach(r=>{t[r]=Bm(r,n,e)}),t}function ru(n,e){const t=km(n,e);return(i,r,s)=>r==="__v_isReactive"?!n:r==="__v_isReadonly"?n:r==="__v_isShallow"?e:r==="__v_raw"?i:Reflect.get(it(t,r)&&r in i?t:i,r,s)}const zm={get:ru(!1,!1)},Hm={get:ru(!1,!0)},Vm={get:ru(!0,!1)};const uh=new WeakMap,fh=new WeakMap,dh=new WeakMap,Gm=new WeakMap;function Wm(n){switch(n){case"Object":case"Array":return 1;case"Map":case"Set":case"WeakMap":case"WeakSet":return 2;default:return 0}}function Ua(n){return Yn(n)?n:su(n,!1,Nm,zm,uh)}function $m(n){return su(n,!1,Om,Hm,fh)}function ql(n){return su(n,!0,Fm,Vm,dh)}function su(n,e,t,i,r){if(!ut(n)||n.__v_raw&&!(e&&n.__v_isReactive)||n.__v_skip||!Object.isExtensible(n))return n;const s=r.get(n);if(s)return s;const o=Wm(hm(n));if(o===0)return n;const a=new Proxy(n,o===2?i:t);return r.set(n,a),a}function qn(n){return Yn(n)?qn(n.__v_raw):!!(n&&n.__v_isReactive)}function Yn(n){return!!(n&&n.__v_isReadonly)}function un(n){return!!(n&&n.__v_isShallow)}function Ia(n){return n?!!n.__v_raw:!1}function et(n){const e=n&&n.__v_raw;return e?et(e):n}function ou(n){return!it(n,"__v_skip")&&Object.isExtensible(n)&&Xd(n,"__v_skip",!0),n}const yn=n=>ut(n)?Ua(n):n,Gi=n=>ut(n)?ql(n):n;function St(n){return n?n.__v_isRef===!0:!1}function Oe(n){return Xm(n,!1)}function Xm(n,e){return St(n)?n:new qm(n,e)}class qm{constructor(e,t){this.dep=new iu,this.__v_isRef=!0,this.__v_isShallow=!1,this._rawValue=t?e:et(e),this._value=t?e:yn(e),this.__v_isShallow=t}get value(){return this.dep.track(),this._value}set value(e){const t=this._rawValue,i=this.__v_isShallow||un(e)||Yn(e);e=i?e:et(e),ei(e,t)&&(this._rawValue=e,this._value=i?e:yn(e),this.dep.trigger())}}function xt(n){return St(n)?n.value:n}const Ym={get:(n,e,t)=>e==="__v_raw"?n:xt(Reflect.get(n,e,t)),set:(n,e,t,i)=>{const r=n[e];return St(r)&&!St(t)?(r.value=t,!0):Reflect.set(n,e,t,i)}};function hh(n){return qn(n)?n:new Proxy(n,Ym)}function Km(n){const e=ze(n)?new Array(n.length):{};for(const t in n)e[t]=Zm(n,t);return e}class jm{constructor(e,t,i){this._object=e,this._defaultValue=i,this.__v_isRef=!0,this._value=void 0,this._key=Dn(t)?t:String(t),this._raw=et(e);let r=!0,s=e;if(!ze(e)||Dn(this._key)||!Ca(this._key))do r=!Ia(s)||un(s);while(r&&(s=s.__v_raw));this._shallow=r}get value(){let e=this._object[this._key];return this._shallow&&(e=xt(e)),this._value=e===void 0?this._defaultValue:e}set value(e){if(this._shallow&&St(this._raw[this._key])){const t=this._object[this._key];if(St(t)){t.value=e;return}}this._object[this._key]=e}get dep(){return Rm(this._raw,this._key)}}function Zm(n,e,t){return new jm(n,e,t)}class Jm{constructor(e,t,i){this.fn=e,this.setter=t,this._value=void 0,this.dep=new iu(this),this.__v_isRef=!0,this.deps=void 0,this.depsTail=void 0,this.flags=16,this.globalVersion=Vs-1,this.next=void 0,this.effect=this,this.__v_isReadonly=!t,this.isSSR=i}notify(){if(this.flags|=16,!(this.flags&8)&&_t!==this)return eh(this,!0),!0}get value(){const e=this.dep.track();return ih(this),e&&(e.version=this.dep.version),this._value}set value(e){this.setter&&this.setter(e)}}function Qm(n,e,t=!1){let i,r;return qe(n)?i=n:(i=n.get,r=n.set),new Jm(i,r,t)}const xo={},aa=new WeakMap;let sr;function eg(n,e=!1,t=sr){if(t){let i=aa.get(t);i||aa.set(t,i=[]),i.push(n)}}function tg(n,e,t=mt){const{immediate:i,deep:r,once:s,scheduler:o,augmentJob:a,call:l,onStop:c}=t,u=P=>r?P:un(P)||r===!1||r===0?jn(P,1):jn(P);let f,h,m,g,_=!1,p=!1;if(St(n)?(h=()=>n.value,_=un(n)):qn(n)?(h=()=>u(n),_=!0):ze(n)?(p=!0,_=n.some(P=>qn(P)||un(P)),h=()=>n.map(P=>{if(St(P))return P.value;if(qn(P))return u(P);if(qe(P))return l?l(P,2):P()})):qe(n)?e?h=l?()=>l(n,2):n:h=()=>{if(m){ni();try{m()}finally{ii()}}const P=sr;sr=f;try{return l?l(n,3,[g]):n(g)}finally{sr=P}}:h=ti,e&&r){const P=h,C=r===!0?1/0:r;h=()=>jn(P(),p?C+1:C)}const d=Qc(),M=()=>{f.stop(),d&&d.active&&Zc(d.effects,f)};let y=!1;if(s&&e){const P=e;e=(...C)=>{y=!0;try{return P(...C)}finally{M()}}}let E=p?new Array(n.length).fill(xo):xo;const D=P=>{if(!(y||!(f.flags&1)||!f.dirty&&!P))if(e){const C=f.run();if(P||r||_||(p?C.some((L,S)=>ei(L,E[S])):ei(C,E))){const L=sr;ni();try{m&&m(),sr=f;const S=[C,E===xo?void 0:p&&E[0]===xo?[]:E,g];E=C,l?l(e,3,S):e(...S)}finally{sr=L,ii()}}}else f.run()};return a&&a(D),f=new Jd(h),f.scheduler=o?()=>o(D,!1):D,g=P=>eg(P,!1,f),m=f.onStop=()=>{const P=aa.get(f);if(P){if(l)l(P,4);else for(const C of P)C();aa.delete(f)}},c&&(f.onStop=()=>{m(),c()}),e?i?D(!0):E=f.run():o?o(D.bind(null,!0),!0):f.run(),M.pause=f.pause.bind(f),M.resume=f.resume.bind(f),M.stop=M,M}function jn(n,e=1/0,t){if(e<=0||!ut(n)||n.__v_skip||(t=t||new Map,(t.get(n)||0)>=e))return n;if(t.set(n,e),e--,St(n))jn(n.value,e,t);else if(ze(n))if(qn(n)&&!Yn(n)&&!un(n)){const i=et(n);Vt(i,"iterate",es);for(let r=0;r<i.length;r++){const s=i[r];jn(St(s)?s:yn(s),e,t)}}else for(let i=0;i<n.length;i++)jn(n[i],e,t);else if(sa(n)||ki(n))n.forEach(i=>{jn(i,e,t)});else if(Wd(n)){for(const r in n)jn(n[r],e,t);const i=et(n);for(const r of Object.getOwnPropertySymbols(i))Object.prototype.propertyIsEnumerable.call(i,r)&&jn(n[r],e,t)}return n}/**
* @vue/runtime-core v3.5.47
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/function no(n,e,t,i){try{return i?n(...i):n()}catch(r){Na(r,e,t)}}function In(n,e,t,i){if(qe(n)){const r=no(n,e,t,i);return r&&Vd(r)&&r.catch(s=>{Na(s,e,t,void 0,!0)}),r}if(ze(n)){const r=[];for(let s=0;s<n.length;s++)r.push(In(n[s],e,t,i));return r}}function Na(n,e,t,i=!0,r=!1){const s=e?e.vnode:null,{errorHandler:o,throwUnhandledErrorInProduction:a}=e&&e.appContext.config||mt;if(e){let l=e.parent;const c=e.proxy,u=`https://vuejs.org/error-reference/#runtime-${t}`;for(;l;){const f=l.ec;if(f&&!l.isUnmounted&&(!r||l.scope.active)){for(let h=0;h<f.length;h++)if(f[h](n,c,u)===!1)return}l=l.parent}if(o){ni(),no(o,null,10,[n,c,u]),ii();return}}ng(n,t,s,i,a)}function ng(n,e,t,i=!0,r=!1){if(r)throw n;console.error(n)}const Qt=[];let Vn=-1;const Zn=[];let Ni=null,$r=0;const ph=Promise.resolve();let la=null;function yr(n){const e=la||ph;return n?e.then(this?n.bind(this):n):e}function ig(n){let e=Vn+1,t=Qt.length;for(;e<t;){const i=e+t>>>1,r=Qt[i],s=Gs(r);s<n||s===n&&r.flags&2?e=i+1:t=i}return e}function Fa(n){if(!(n.flags&1)){const e=Gs(n),t=Qt[Qt.length-1];!t||!(n.flags&2)&&e>=Gs(t)?Qt.push(n):Qt.splice(ig(e),0,n),n.flags|=1,mh()}}function mh(){la||(la=ph.then(vh))}function rg(n){if(!ze(n))Ni&&n.id===-1?Ni.splice($r+1,0,n):n.flags&1||(Zn.push(n),n.flags|=1);else for(let e=0;e<n.length;e++)Zn.push(n[e]);mh()}function gh(n,e,t,i=Vn+1){for(;i<Qt.length;i++){const r=Qt[i];if(r&&r.flags&2){if(n&&r.id!==n.uid||e!==void 0&&!(r.id>=e))continue;Qt.splice(i,1),i=n?i-1:Vn,r.flags&4&&(r.flags&=-2),r(),r.flags&4||(r.flags&=-2)}}}function _h(n,e,t=0){if(Zn.length){let i=Zn,r=0;if(e){i=[];for(let o=0;o<Zn.length;o++){const a=Zn[o];(a.i!==void 0?!a.i||a.i.uid<t:e.has(a))?Zn[r++]=a:i.push(a)}}const s=[...new Set(i)].sort((o,a)=>Gs(o)-Gs(a));if(Zn.length=r,Ni){for(let o=0;o<s.length;o++)Ni.push(s[o]);return}for(Ni=s,$r=0;$r<Ni.length;$r++){const o=Ni[$r];o.flags&4&&(o.flags&=-2),o.flags&8||o(),o.flags&=-2}Ni=null,$r=0}}let sl=!1;function sg(n,e){if(sl){n();return}const t=e===void 0?void 0:new Set(Zn);n(),sl=!0;try{gh(void 0,e),_h(void 0,t,e)}finally{sl=!1}}const Gs=n=>n.id==null?n.flags&2?-1:1/0:n.id;function vh(n){try{for(Vn=0;Vn<Qt.length;Vn++){const e=Qt[Vn];e&&!(e.flags&8)&&(e.flags&4&&(e.flags&=-2),no(e,e.i,e.i?15:14),e.flags&4||(e.flags&=-2))}}finally{for(;Vn<Qt.length;Vn++){const e=Qt[Vn];e&&(e.flags&=-2)}Vn=-1,Qt.length=0,_h(),la=null,(Qt.length||Zn.length)&&vh()}}let Rn=null,xh=null;function ca(n){const e=Rn;return Rn=n,xh=n&&n.type.__scopeId||null,e}function yh(n,e=Rn,t){if(!e||n._n)return n;const i=(...r)=>{i._d&&ha(-1);const s=ca(e),o=xr.length;let a;try{a=n(...r)}finally{for(let l=xr.length;l>o;l--)Xh();ca(s),i._d&&ha(1)}return a};return i._n=!0,i._c=!0,i._d=!0,i}function og(n,e){if(Rn===null)return n;const t=Va(Rn),i=n.dirs||(n.dirs=[]);for(let r=0;r<e.length;r++){let[s,o,a,l=mt]=e[r];s&&(qe(s)&&(s={mounted:s,updated:s}),s.deep&&jn(o),i.push({dir:s,instance:t,value:o,oldValue:void 0,arg:a,modifiers:l}))}return n}function Ki(n,e,t,i){let r=n;if(i==="beforeMount")n._mount=n;else if(i==="beforeUpdate"){const a=e&&e._mount;a&&(a._latest=n,n._mount=a)}else if(i==="mounted"){const a=n._latest;n._mount=n._latest=void 0,a&&(r=a,a._mount=void 0)}const s=r.dirs,o=e&&e.dirs;for(let a=0;a<s.length;a++){let l=s[a];o?l.oldValue=o[a].value:i==="mounted"&&l.oldValue!==void 0&&(l=Rt({},l,{oldValue:void 0}));let c=l.dir[i];c&&(ni(),In(c,t,8,[n.el,l,r,e]),ii())}}function ag(n,e){if(en){let t=en.provides;const i=en.parent&&en.parent.provides;i===t&&(t=en.provides=Object.create(i)),t[n]=e}}function Ns(n,e,t=!1){const i=uu();if(i||vr){let r=vr?vr._context.provides:i?i.parent==null||i.ce?i.vnode.appContext&&i.vnode.appContext.provides:i.parent.provides:void 0;if(r&&n in r)return r[n];if(arguments.length>1)return t&&qe(e)?e.call(i&&i.proxy):e}}function lg(){return!!(uu()||vr)}const cg=Symbol.for("v-scx"),ug=()=>Ns(cg);function Ft(n,e,t){return Mh(n,e,t)}function Mh(n,e,t=mt){const{immediate:i,deep:r,flush:s,once:o}=t,a=Rt({},t),l=e&&i||!e&&s!=="post";let c;if(Ks){if(s==="sync"){const g=ug();c=g.__watcherHandles||(g.__watcherHandles=[])}else if(!l){const g=()=>{};return g.stop=ti,g.resume=ti,g.pause=ti,g}}let u=en,f;if(u&&Qc()!==u.scope)if(u.scope.active){const g=u.scope.run(()=>new Jc);g.run(()=>Zd(()=>Promise.resolve().then(()=>{u=null,f&&(f.i=null)}))),a.onStop=()=>g.stop()}else u=null;a.call=(g,_,p)=>In(g,u,_,p);let h=!1;s==="post"?a.scheduler=g=>{g.i=u,qt(g,u&&u.suspense)}:s!=="sync"&&(h=!0,a.scheduler=(g,_)=>{_?g():Fa(g)}),a.augmentJob=g=>{f=g,e&&(g.flags|=4),h&&(g.flags|=2,u&&(g.id=u.uid,g.i=u))};const m=tg(n,e,a);return Ks&&(c?c.push(m):l&&m()),m}function fg(n,e,t){const i=this.proxy,r=Mt(n)?n.includes(".")?Sh(i,n):()=>i[n]:n.bind(i,i);let s;qe(e)?s=e:(s=e.handler,t=e);const o=io(this),a=Mh(r,s.bind(i),t);return o(),a}function Sh(n,e){const t=e.split(".");return()=>{let i=n;for(let r=0;r<t.length&&i;r++)i=i[t[r]];return i}}const Ui=new WeakMap,Eh=Symbol("_vte"),Oa=n=>n.__isTeleport,cr=n=>n&&(n.disabled||n.disabled===""),dg=n=>n&&(n.defer||n.defer===""),Wu=n=>typeof SVGElement!="undefined"&&n instanceof SVGElement,$u=n=>typeof MathMLElement=="function"&&n instanceof MathMLElement,Yl=(n,e)=>{const t=n&&n.to;return Mt(t)?e?e(t):null:t},hg={name:"Teleport",__isTeleport:!0,process(n,e,t,i,r,s,o,a,l,c){const{mc:u,pc:f,pbc:h,o:{insert:m,querySelector:g,createText:_,createComment:p,parentNode:d}}=c,M=cr(e.props);let{dynamicChildren:y}=e;const E=(C,L,S)=>{C.shapeFlag&16&&u(C.children,L,S,r,s,o,a,l)},D=(C=e)=>{const L=cr(C.props),S=C.target=Yl(C.props,g),x=Kl(S,C,_,m);S&&(o!=="svg"&&Wu(S)?o="svg":o!=="mathml"&&$u(S)&&(o="mathml"),r&&r.isCE&&(r.ce._teleportTargets||(r.ce._teleportTargets=new Set)).add(S),L||(E(C,S,x),Cs(C,!1)))},P=C=>{const L=()=>{if(Ui.get(C)===L){if(Ui.delete(C),cr(C.props)){const S=d(C.el)||t;E(C,S,C.anchor),Cs(C,!0)}D(C)}};Ui.set(C,L),qt(L,s)};if(n==null){const C=e.el=_(""),L=e.anchor=_("");if(m(C,t,i),m(L,t,i),dg(e.props)||s&&s.pendingBranch){P(e);return}M&&(E(e,t,L),Cs(e,!0)),D()}else{e.el=n.el;const C=e.anchor=n.anchor,L=Ui.get(n);if(L){L.flags|=8,Ui.delete(n),P(e);return}e.targetStart=n.targetStart;const S=e.target=n.target,x=e.targetAnchor=n.targetAnchor,U=cr(n.props),w=U?t:S,I=U?C:x;if(o==="svg"||Wu(S)?o="svg":(o==="mathml"||$u(S))&&(o="mathml"),y?(h(n.dynamicChildren,y,w,r,s,o,a),cu(n,e,!0)):l||f(n,e,w,I,r,s,o,a,!1),M)U?e.props&&n.props&&e.props.to!==n.props.to&&(e.props.to=n.props.to):yo(e,t,C,c,1);else if((e.props&&e.props.to)!==(n.props&&n.props.to)){const O=Yl(e.props,g);O&&(e.target=O,yo(e,O,null,c,0))}else U&&yo(e,S,x,c,1);Cs(e,M)}},remove(n,e,t,{um:i,o:{remove:r}},s){const{shapeFlag:o,children:a,anchor:l,targetStart:c,targetAnchor:u,target:f,props:h}=n,m=cr(h),g=s||!m,_=Ui.get(n);if(_&&(_.flags|=8,Ui.delete(n)),f&&(r(c),r(u)),s&&r(l),!_&&(m||f)&&o&16)for(let p=0;p<a.length;p++){const d=a[p];i(d,e,t,g,!!d.dynamicChildren)}},move:yo,hydrate:pg};function yo(n,e,t,{o:{insert:i},m:r},s=2){s===0&&(n.targetStart&&i(n.targetStart,e,t),i(n.targetAnchor,e,t),t=n.targetAnchor);const{el:o,anchor:a,shapeFlag:l,children:c,props:u}=n,f=s===2;if(f&&i(o,e,t),!Ui.has(n)&&(!f||cr(u))&&l&16)for(let h=0;h<c.length;h++)r(c[h],e,t,2);f&&i(a,e,t)}function pg(n,e,t,i,r,s,{o:{nextSibling:o,parentNode:a,querySelector:l,insert:c,createText:u}},f){function h(p,d){let M=d;for(;M;){if(M&&M.nodeType===8){if(M.data==="teleport start anchor")e.targetStart=M;else if(M.data==="teleport anchor"){e.targetAnchor=M,p._lpa=e.targetAnchor&&o(e.targetAnchor);break}}M=o(M)}}function m(p,d){d.anchor=f(o(p),d,a(p),t,i,r,s)}const g=e.target=Yl(e.props,l),_=cr(e.props);if(g){const p=g._lpa||g.firstChild;if(e.shapeFlag&16)if(_)h(g,p),m(n,e),e.targetAnchor||Kl(g,e,u,c,a(n)===g?n:null);else{e.anchor=o(n),h(g,p);const d=!!e.targetAnchor;d||Kl(g,e,u,c),f(d?p&&o(p):null,e,g,t,i,r,s,e.targetAnchor)}Cs(e,_)}else _&&e.shapeFlag&16&&(m(n,e),e.targetStart=n,e.targetAnchor=o(n));return e.anchor&&o(e.anchor)}const Ba=hg;function Cs(n,e){const t=n.ctx;t&&t.ut&&(e?t.ut(n.el,n.anchor):t.ut(n.targetStart,n.targetAnchor))}function Kl(n,e,t,i,r=null){const s=e.targetStart=t(""),o=e.targetAnchor=t("");return s[Eh]=o,n&&(i(s,n,r),i(o,n,r)),o}const gn=Symbol("_leaveCb"),vs=Symbol("_enterCb");function mg(){const n={isMounted:!1,isLeaving:!1,isUnmounting:!1,leavingVNodes:new Map};return sn(()=>{n.isMounted=!0}),on(()=>{n.isUnmounting=!0}),n}const bn=[Function,Array],bh={mode:String,appear:Boolean,persisted:Boolean,onBeforeEnter:bn,onEnter:bn,onAfterEnter:bn,onEnterCancelled:bn,onBeforeLeave:bn,onLeave:bn,onAfterLeave:bn,onLeaveCancelled:bn,onBeforeAppear:bn,onAppear:bn,onAfterAppear:bn,onAppearCancelled:bn},gg={name:"BaseTransition",props:bh,setup(n,{slots:e}){const t=uu(),i=mg();return()=>{const r=e.default&&Ah(e.default(),!0),s=r&&r.length?Th(r):t.subTree?It():void 0;if(!s)return;const o=et(n),{mode:a}=o;if(i.isLeaving)return ol(s);const l=ua(s);if(!l)return ol(s);const c=jl(l,o,i,t);l.type!==Yt&&_r(l,c);let u=t.subTree&&ua(t.subTree);if(u&&u.type!==Yt&&!ur(u,l)&&Ws(t.subTree)){let f=jl(u,o,i,t);if(_r(u,f),a==="out-in"&&l.type!==Yt)return i.isLeaving=!0,f.afterLeave=()=>{if(i.isLeaving=!1,!(t.job.flags&8))if(t.effect.flags&2){const h=()=>{t.job.flags&8||t.update()};h.i=t,Fa(h)}else t.update();delete f.afterLeave,u=void 0},ol(s);a==="in-out"&&l.type!==Yt?f.delayLeave=(h,m,g)=>{const _=wh(i,u);_[String(u.key)]=u,h[gn]=()=>{m(),h[gn]=void 0,delete c.delayedLeave,delete f.delayLeave,u=void 0},c.delayedLeave=()=>{g(),delete c.delayedLeave,delete f.delayLeave,u=void 0}}:u=void 0}else u&&(u=void 0);return s}}};function Th(n){let e=n[0];if(n.length>1){for(const t of n)if(t.type!==Yt){e=t;break}}return e}const _g=gg;function wh(n,e){const{leavingVNodes:t}=n;let i=t.get(e.type);return i||(i=Object.create(null),t.set(e.type,i)),i}function jl(n,e,t,i){const{appear:r,mode:s,persisted:o=!1,onBeforeEnter:a,onEnter:l,onAfterEnter:c,onEnterCancelled:u,onBeforeLeave:f,onLeave:h,onAfterLeave:m,onLeaveCancelled:g,onBeforeAppear:_,onAppear:p,onAfterAppear:d,onAppearCancelled:M}=e,y=String(n.key),E=wh(t,n),D=(L,S)=>{L&&In(L,i,9,S)},P=(L,S)=>{const x=S[1];D(L,S),ze(L)?L.every(U=>U.length<=1)&&x():L.length<=1&&x()},C={mode:s,persisted:o,beforeEnter(L){let S=a;if(!t.isMounted)if(r)S=_||a;else return;L[gn]&&L[gn](!0);const x=E[y];if(x&&ur(n,x)){let U=x.el[gn];if(!U){const w=Ws(x);U=w&&w.el[gn]}U&&U()}D(S,[L])},enter(L){if(L[gn]){C.delayedLeave&&C.delayedLeave();return}let S=l,x=c,U=u;if(!t.isMounted)if(r)S=p||l,x=d||c,U=M||u;else return;let w=!1;L[vs]=O=>{w||(w=!0,O?D(U,[L]):D(x,[L]),C.delayedLeave&&C.delayedLeave(),L[vs]=void 0)};const I=L[vs].bind(null,!1);S?P(S,[L,I]):I()},leave(L,S){const x=String(n.key);if(L[vs]&&L[vs](!0),t.isUnmounting)return S();D(f,[L]);let U=!1;L[gn]=I=>{U||(U=!0,S(),I?D(g,[L]):D(m,[L]),L[gn]=void 0,E[x]===n&&delete E[x])};const w=L[gn].bind(null,!1);E[x]=n,h?P(h,[L,w]):w()},clone(L){const S=jl(L,e,t,i);return S.afterLeave=()=>{C.afterLeave&&C.afterLeave()},S.delayLeave=(x,U,w)=>{C.delayLeave?C.delayLeave(x,U,w):w()},S.delayedLeave=()=>{C.delayedLeave&&C.delayedLeave()},S}};return C}function ol(n){if(ka(n))return n=Wi(n),n.children=null,n}function ua(n){if(!ka(n))return Oa(n.type)&&n.children?Th(n.children):n;if(n.component)return n.component.subTree;const{shapeFlag:e,children:t}=n;if(t){if(e&16)return t[0];if(e&32&&qe(t.default))return t.default()}}function _r(n,e){if(n.shapeFlag&6&&n.component){n.transition=e;const t=n.component.subTree;_r(Oa(t.type)&&ua(t)||t,e)}else if(n.shapeFlag&128){const t=n.suspense;if(t){const i=t.isHydrating?t.pendingBranch:t.activeBranch;i&&_r(i,e.clone(i))}else n.ssContent.transition=e.clone(n.ssContent),n.ssFallback.transition=e.clone(n.ssFallback)}else if(n.transition=e,n.type===dt&&ze(n.children)){const t=Ih(n.children,!1);t&&_r(t,e)}}function Ah(n,e=!1,t){let i=[],r=0;for(let s=0;s<n.length;s++){let o=n[s];const a=t==null?o.key:String(t)+String(o.key!=null?o.key:s);o.type===dt?(o.patchFlag&128&&r++,i=i.concat(Ah(o.children,e,a))):(e||o.type!==Yt)&&i.push(a!=null?Wi(o,{key:a}):o)}if(r>1)for(let s=0;s<i.length;s++)i[s].patchFlag=-2;return i}function Ws(n){if(n.component)return Ws(n.component.subTree);if(n.type===dt){const e=ze(n.children)&&Ih(n.children,!1);return e?Ws(e):void 0}if(n.type!==Yt)return n}function wt(n,e){return qe(n)?Rt({name:n.name},e,{setup:n}):n}function Ch(n){n.ids=[n.ids[0]+n.ids[2]+++"-",0,0]}function Xu(n,e){let t;return!!((t=Object.getOwnPropertyDescriptor(n,e))&&!t.configurable)}const fa=new WeakMap;function Fs(n,e,t,i,r=!1){if(ze(n)){n.forEach((_,p)=>Fs(_,e&&(ze(e)?e[p]:e),t,i,r));return}if(Os(i)&&!r){i.shapeFlag&512&&i.type.__asyncResolved&&i.component.subTree.component&&Fs(n,e,t,i.component.subTree);return}const s=i.shapeFlag&4?Va(i.component):i.el,o=r?null:s,{i:a,r:l}=n,c=e&&e.r,u=a.refs===mt?a.refs={}:a.refs,f=a.setupState,h=et(f),m=f===mt?Hd:_=>Xu(u,_)?!1:it(h,_),g=(_,p)=>!(p&&Xu(u,p));if(c!=null&&c!==l){if(qu(e),Mt(c))u[c]=null,m(c)&&(f[c]=null);else if(St(c)){const _=e;g(c,_.k)&&(c.value=null),_.k&&(u[_.k]=null)}}if(qe(l))no(l,a,12,[o,u]);else{const _=Mt(l),p=St(l);if(_||p){const d=()=>{if(n.f){const M=_?m(l)?f[l]:u[l]:g()||!n.k?l.value:u[n.k];if(r)ze(M)&&Zc(M,s);else if(ze(M))M.includes(s)||M.push(s);else if(_)u[l]=[s],m(l)&&(f[l]=u[l]);else{const y=[s];g(l,n.k)&&(l.value=y),n.k&&(u[n.k]=y)}}else _?(u[l]=o,m(l)&&(f[l]=o)):p&&(g(l,n.k)&&(l.value=o),n.k&&(u[n.k]=o))};if(o){const M=()=>{d(),fa.delete(n)};M.id=-1,fa.set(n,M),qt(M,t)}else qu(n),d()}}}function qu(n){const e=fa.get(n);e&&(e.flags|=8,fa.delete(n))}Pa().requestIdleCallback;Pa().cancelIdleCallback;const Os=n=>!!n.type.__asyncLoader,ka=n=>n.type.__isKeepAlive;function vg(n,e){Rh(n,"a",e)}function xg(n,e){Rh(n,"da",e)}function Rh(n,e,t=en){const i=n.__wdc||(n.__wdc=()=>{let r=t;for(;r;){if(r.isDeactivated)return;r=r.parent}return n()});if($s(e,i,t),t){let r=t.parent;for(;r&&r.parent;)ka(r.parent.vnode)&&yg(i,e,t,r),r=r.parent}}function yg(n,e,t,i){const r=$s(e,n,i,!0),s=$s("um",()=>Zc(i[e],r),t);s.flags=16}function $s(n,e,t=en,i=!1){if(t){const r=t[n]||(t[n]=[]),s=e.__weh||(e.__weh=(...o)=>{ni();const a=io(t),l=In(e,t,n,o);return a(),ii(),l});return i?r.unshift(s):r.push(s),s}}const bi=n=>(e,t=en)=>{(!Ks||n==="sp")&&$s(n,(...i)=>e(...i),t)},Mg=bi("bm"),sn=bi("m"),Sg=bi("bu"),Eg=bi("u"),on=bi("bum"),bg=bi("um"),Tg=bi("sp"),wg=bi("rtg"),Ag=bi("rtc");function Cg(n,e=en){$s("ec",n,e)}const Rg=Symbol.for("v-ndc");function fn(n,e,t,i){let r;const s=t,o=ze(n);if(o||Mt(n)){const a=o&&qn(n);let l=!1,c=!1;a&&(l=!un(n),c=Yn(n),n=Da(n)),r=new Array(n.length);for(let u=0,f=n.length;u<f;u++)r[u]=e(l?c?Gi(yn(n[u])):yn(n[u]):n[u],u,void 0,s)}else if(typeof n=="number")if(!Number.isInteger(n)||n<0)r=[];else{r=new Array(n);for(let a=0;a<n;a++)r[a]=e(a+1,a,void 0,s)}else if(ut(n))if(n[Symbol.iterator])r=Array.from(n,(a,l)=>e(a,l,void 0,s));else{const a=Object.keys(n);r=new Array(a.length);for(let l=0,c=a.length;l<c;l++){const u=a[l];r[l]=e(n[u],u,l,s)}}else r=[];return r}const Zl=n=>n?jh(n)?Va(n):Zl(n.parent):null,Bs=Rt(Object.create(null),{$:n=>n,$el:n=>n.vnode.el,$data:n=>n.data,$props:n=>n.props,$attrs:n=>n.attrs,$slots:n=>n.slots,$refs:n=>n.refs,$parent:n=>Zl(n.parent),$root:n=>Zl(n.root),$host:n=>n.ce,$emit:n=>n.emit,$options:n=>Lh(n),$forceUpdate:n=>n.f||(n.f=()=>{Fa(n.update)}),$nextTick:n=>n.n||(n.n=yr.bind(n.proxy)),$watch:n=>fg.bind(n)}),al=(n,e)=>n!==mt&&!n.__isScriptSetup&&it(n,e),Pg={get({_:n},e){if(e==="__v_skip")return!0;const{ctx:t,setupState:i,data:r,props:s,accessCache:o,type:a,appContext:l}=n;if(e[0]!=="$"){const h=o[e];if(h!==void 0)switch(h){case 1:return i[e];case 2:return r[e];case 4:return t[e];case 3:return s[e]}else{if(al(i,e))return o[e]=1,i[e];if(r!==mt&&it(r,e))return o[e]=2,r[e];if(it(s,e))return o[e]=3,s[e];if(t!==mt&&it(t,e))return o[e]=4,t[e];Jl&&(o[e]=0)}}const c=Bs[e];let u,f;if(c)return e==="$attrs"&&Vt(n.attrs,"get",""),c(n);if((u=a.__cssModules)&&(u=u[e]))return u;if(t!==mt&&it(t,e))return o[e]=4,t[e];if(f=l.config.globalProperties,it(f,e))return f[e]},set({_:n},e,t){const{data:i,setupState:r,ctx:s}=n;return al(r,e)?(r[e]=t,!0):i!==mt&&it(i,e)?(i[e]=t,!0):it(n.props,e)||e[0]==="$"&&e.slice(1)in n?!1:(s[e]=t,!0)},has({_:{data:n,setupState:e,accessCache:t,ctx:i,appContext:r,props:s,type:o}},a){let l;return!!(t[a]||n!==mt&&a[0]!=="$"&&it(n,a)||al(e,a)||it(s,a)||it(i,a)||it(Bs,a)||it(r.config.globalProperties,a)||(l=o.__cssModules)&&l[a])},defineProperty(n,e,t){return t.get!=null?n._.accessCache[e]=0:it(t,"value")&&this.set(n,e,t.value,null),Reflect.defineProperty(n,e,t)}};function Yu(n){return ze(n)?n.reduce((e,t)=>(e[t]=null,e),{}):n}let Jl=!0;function Lg(n){const e=Lh(n),t=n.proxy,i=n.ctx;Jl=!1,e.beforeCreate&&Ku(e.beforeCreate,n,"bc");const{data:r,computed:s,methods:o,watch:a,provide:l,inject:c,created:u,beforeMount:f,mounted:h,beforeUpdate:m,updated:g,activated:_,deactivated:p,beforeDestroy:d,beforeUnmount:M,destroyed:y,unmounted:E,render:D,renderTracked:P,renderTriggered:C,errorCaptured:L,serverPrefetch:S,expose:x,inheritAttrs:U,components:w,directives:I,filters:O}=e;if(c&&Dg(c,i,null),o)for(const K in o){const W=o[K];qe(W)&&(i[K]=W.bind(t))}if(r){const K=r.call(t,t);ut(K)&&(n.data=Ua(K))}if(Jl=!0,s)for(const K in s){const W=s[K],pe=qe(W)?W.bind(t,t):qe(W.get)?W.get.bind(t,t):ti,ve=!qe(W)&&qe(W.set)?W.set.bind(t):ti,Ee=Fe({get:pe,set:ve});Object.defineProperty(i,K,{enumerable:!0,configurable:!0,get:()=>Ee.value,set:Ue=>Ee.value=Ue})}if(a)for(const K in a)Ph(a[K],i,t,K);if(l){const K=qe(l)?l.call(t):l;Reflect.ownKeys(K).forEach(W=>{ag(W,K[W])})}u&&Ku(u,n,"c");function k(K,W){ze(W)?W.forEach(pe=>K(pe.bind(t))):W&&K(W.bind(t))}if(k(Mg,f),k(sn,h),k(Sg,m),k(Eg,g),k(vg,_),k(xg,p),k(Cg,L),k(Ag,P),k(wg,C),k(on,M),k(bg,E),k(Tg,S),ze(x))if(x.length){const K=n.exposed||(n.exposed={});x.forEach(W=>{Object.defineProperty(K,W,{get:()=>t[W],set:pe=>t[W]=pe,enumerable:!0})})}else n.exposed||(n.exposed={});D&&n.render===ti&&(n.render=D),U!=null&&(n.inheritAttrs=U),w&&(n.components=w),I&&(n.directives=I),S&&Ch(n)}function Dg(n,e,t=ti){ze(n)&&(n=Ql(n));for(const i in n){const r=n[i];let s;ut(r)?"default"in r?s=Ns(r.from||i,r.default,!0):s=Ns(r.from||i):s=Ns(r),St(s)?Object.defineProperty(e,i,{enumerable:!0,configurable:!0,get:()=>s.value,set:o=>s.value=o}):e[i]=s}}function Ku(n,e,t){In(ze(n)?n.map(i=>i.bind(e.proxy)):n.bind(e.proxy),e,t)}function Ph(n,e,t,i){let r=i.includes(".")?Sh(t,i):()=>t[i];if(Mt(n)){const s=e[n];qe(s)&&Ft(r,s)}else if(qe(n))Ft(r,n.bind(t));else if(ut(n))if(ze(n))n.forEach(s=>Ph(s,e,t,i));else{const s=qe(n.handler)?n.handler.bind(t):e[n.handler];qe(s)&&Ft(r,s,n)}}function Lh(n){const e=n.type,{mixins:t,extends:i}=e,{mixins:r,optionsCache:s,config:{optionMergeStrategies:o}}=n.appContext,a=s.get(e);let l;return a?l=a:!r.length&&!t&&!i?l=e:(l={},r.length&&r.forEach(c=>da(l,c,o,!0)),da(l,e,o)),ut(e)&&s.set(e,l),l}function da(n,e,t,i=!1){const{mixins:r,extends:s}=e;s&&da(n,s,t,!0),r&&r.forEach(o=>da(n,o,t,!0));for(const o in e)if(!(i&&o==="expose")){const a=Ug[o]||t&&t[o];n[o]=a?a(n[o],e[o]):e[o]}return n}const Ug={data:ju,props:Zu,emits:Zu,methods:Rs,computed:Rs,beforeCreate:Zt,created:Zt,beforeMount:Zt,mounted:Zt,beforeUpdate:Zt,updated:Zt,beforeDestroy:Zt,beforeUnmount:Zt,destroyed:Zt,unmounted:Zt,activated:Zt,deactivated:Zt,errorCaptured:Zt,serverPrefetch:Zt,components:Rs,directives:Rs,watch:Ng,provide:ju,inject:Ig};function ju(n,e){return e?n?function(){return Rt(qe(n)?n.call(this,this):n,qe(e)?e.call(this,this):e)}:e:n}function Ig(n,e){return Rs(Ql(n),Ql(e))}function Ql(n){if(ze(n)){const e={};for(let t=0;t<n.length;t++)e[n[t]]=n[t];return e}return n}function Zt(n,e){return n?[...new Set([].concat(n,e))]:e}function Rs(n,e){return n?Rt(Object.create(null),n,e):e}function Zu(n,e){return n?ze(n)&&ze(e)?[...new Set([...n,...e])]:Rt(Object.create(null),Yu(n),Yu(e!=null?e:{})):e}function Ng(n,e){if(!n)return e;if(!e)return n;const t=Rt(Object.create(null),n);for(const i in e)t[i]=Zt(n[i],e[i]);return t}function Dh(){return{app:null,config:{isNativeTag:Hd,performance:!1,globalProperties:{},optionMergeStrategies:{},errorHandler:void 0,warnHandler:void 0,compilerOptions:{}},mixins:[],components:{},directives:{},provides:Object.create(null),optionsCache:new WeakMap,propsCache:new WeakMap,emitsCache:new WeakMap}}let Fg=0;function Og(n,e){return function(i,r=null){qe(i)||(i=Rt({},i)),r!=null&&!ut(r)&&(r=null);const s=Dh(),o=new WeakSet,a=[];let l=!1;const c=s.app={_uid:Fg++,_component:i,_props:r,_container:null,_context:s,_instance:null,version:m_,get config(){return s.config},set config(u){},use(u,...f){return o.has(u)||(u&&qe(u.install)?(o.add(u),u.install(c,...f)):qe(u)&&(o.add(u),u(c,...f))),c},mixin(u){return s.mixins.includes(u)||s.mixins.push(u),c},component(u,f){return f?(s.components[u]=f,c):s.components[u]},directive(u,f){return f?(s.directives[u]=f,c):s.directives[u]},mount(u,f,h){if(!l){const m=c._ceVNode||ct(i,r);return m.appContext=s,h===!0?h="svg":h===!1&&(h=void 0),n(m,u,h),l=!0,c._container=u,u.__vue_app__=c,Va(m.component)}},onUnmount(u){a.push(u)},unmount(){l&&(In(a,c._instance,16),n(null,c._container),delete c._container.__vue_app__)},provide(u,f){return s.provides[u]=f,c},runWithContext(u){const f=vr;vr=c;try{return u()}finally{vr=f}}};return c}}let vr=null;const Bg=(n,e)=>e==="modelValue"||e==="model-value"?n.modelModifiers:n[`${e}Modifiers`]||n[`${$n(e)}Modifiers`]||n[`${Tr(e)}Modifiers`];function kg(n,e,...t){if(n.isUnmounted)return;const i=n.vnode.props||mt;let r=t;const s=e.startsWith("update:"),o=s&&Bg(i,e.slice(7));o&&(o.trim&&(r=t.map(u=>Mt(u)?u.trim():u)),o.number&&(r=r.map(_m)));let a,l=i[a=Qa(e)]||i[a=Qa($n(e))];!l&&s&&(l=i[a=Qa(Tr(e))]),l&&In(l,n,6,r);const c=i[a+"Once"];if(c){if(!n.emitted)n.emitted={};else if(n.emitted[a])return;n.emitted[a]=!0,In(c,n,6,r)}}const zg=new WeakMap;function Uh(n,e,t=!1){const i=t?zg:e.emitsCache,r=i.get(n);if(r!==void 0)return r;const s=n.emits;let o={},a=!1;if(!qe(n)){const l=c=>{const u=Uh(c,e,!0);u&&(a=!0,Rt(o,u))};!t&&e.mixins.length&&e.mixins.forEach(l),n.extends&&l(n.extends),n.mixins&&n.mixins.forEach(l)}return!s&&!a?(ut(n)&&i.set(n,null),null):(ze(s)?s.forEach(l=>o[l]=null):Rt(o,s),ut(n)&&i.set(n,o),o)}function za(n,e){return!n||!wa(e)?!1:(e=e.slice(2),e=e==="Once"?e:e.replace(/Once$/,""),it(n,e[0].toLowerCase()+e.slice(1))||it(n,Tr(e))||it(n,e))}function Ju(n){const{type:e,vnode:t,proxy:i,withProxy:r,propsOptions:[s],slots:o,attrs:a,emit:l,render:c,renderCache:u,props:f,data:h,setupState:m,ctx:g,inheritAttrs:_}=n,p=ca(n);let d,M;try{if(t.shapeFlag&4){const E=r||i,D=E;d=Jn(c.call(D,E,u,f,m,h,g)),M=a}else{const E=e;d=Jn(E.length>1?E(f,{attrs:a,slots:o,emit:l}):E(f,null)),M=e.props?a:Hg(a)}}catch(E){xr.length=0,Na(E,n,1),d=ct(Yt)}let y=d;if(M&&_!==!1){const E=Object.keys(M),{shapeFlag:D}=y;E.length&&D&7&&(s&&E.some(Aa)&&(M=Vg(M,s)),y=Wi(y,M,!1,!0))}if(t.dirs&&(y=Wi(y,null,!1,!0),y.dirs=y.dirs?y.dirs.concat(t.dirs):t.dirs),t.transition){const E=Oa(y.type)&&ua(y)||y;_r(E,t.transition)}return d=y,ca(p),d}function Ih(n,e=!0){let t;for(let i=0;i<n.length;i++){const r=n[i];if(qs(r)){if(r.type!==Yt||r.children==="v-if"){if(t)return;t=r}}else return}return t}const Hg=n=>{let e;for(const t in n)(t==="class"||t==="style"||wa(t))&&((e||(e={}))[t]=n[t]);return e},Vg=(n,e)=>{const t={};for(const i in n)(!Aa(i)||!(i.slice(9)in e))&&(t[i]=n[i]);return t};function Gg(n,e,t){const{props:i,children:r,component:s}=n,{props:o,children:a,patchFlag:l}=e,c=s.emitsOptions;if(e.dirs||e.transition)return!0;if(t&&l>=0){if(l&1024)return!0;if(l&16)return i?Qu(i,o,c):!!o;if(l&8){const u=e.dynamicProps;for(let f=0;f<u.length;f++){const h=u[f];if(Nh(o,i,h)&&!za(c,h))return!0}}}else return(r||a)&&(!a||!a.$stable)?!0:i===o?!1:i?o?Qu(i,o,c):!0:!!o;return!1}function Qu(n,e,t){const i=Object.keys(e);if(i.length!==Object.keys(n).length)return!0;for(let r=0;r<i.length;r++){const s=i[r];if(!it(n,s)||Nh(e,n,s)&&!za(t,s))return!0}return!1}function Nh(n,e,t){const i=n[t],r=e[t];return t==="style"&&ut(i)&&ut(r)?!La(i,r):i!==r}function Wg({vnode:n,parent:e,suspense:t},i){for(;e;){const r=e.subTree;if(r.suspense&&r.suspense.activeBranch===n&&(r.suspense.vnode.el=r.el=i,n=r),r===n)(n=e.vnode).el=i,e=e.parent;else break}t&&t.activeBranch===n&&(t.vnode.el=i)}const Fh={},Oh=()=>Object.create(Fh),Bh=n=>Object.getPrototypeOf(n)===Fh;function $g(n,e,t,i=!1){const r={},s=Oh();n.propsDefaults=Object.create(null),kh(n,e,r,s);for(const o in n.propsOptions[0])o in r||(r[o]=void 0);t?n.props=i?r:$m(r):n.type.props?n.props=r:n.props=s,n.attrs=s}function Xg(n,e,t,i){const{props:r,attrs:s,vnode:{patchFlag:o}}=n,a=et(r),[l]=n.propsOptions;let c=!1;if((i||o>0)&&!(o&16)){if(o&8){const u=n.vnode.dynamicProps;for(let f=0;f<u.length;f++){let h=u[f];if(za(n.emitsOptions,h))continue;const m=e[h];if(l)if(it(s,h))m!==s[h]&&(s[h]=m,c=!0);else{const g=$n(h);r[g]=ec(l,a,g,m,n,!1)}else m!==s[h]&&(s[h]=m,c=!0)}}}else{kh(n,e,r,s)&&(c=!0);let u;for(const f in a)(!e||!it(e,f)&&((u=Tr(f))===f||!it(e,u)))&&(l?t&&(t[f]!==void 0||t[u]!==void 0)&&(r[f]=ec(l,a,f,void 0,n,!0)):delete r[f]);if(s!==a)for(const f in s)(!e||!it(e,f))&&(delete s[f],c=!0)}c&&gi(n.attrs,"set","")}function kh(n,e,t,i){const[r,s]=n.propsOptions;let o=!1,a;if(e)for(let l in e){if(Ds(l))continue;const c=e[l];let u;r&&it(r,u=$n(l))?!s||!s.includes(u)?t[u]=c:(a||(a={}))[u]=c:za(n.emitsOptions,l)||(!(l in i)||c!==i[l])&&(i[l]=c,o=!0)}if(s){const l=et(t),c=a||mt;for(let u=0;u<s.length;u++){const f=s[u];t[f]=ec(r,l,f,c[f],n,!it(c,f))}}return o}function ec(n,e,t,i,r,s){const o=n[t];if(o!=null){const a=it(o,"default");if(a&&i===void 0){const l=o.default;if(o.type!==Function&&!o.skipFactory&&qe(l)){const{propsDefaults:c}=r;if(t in c)i=c[t];else{const u=io(r);i=c[t]=l.call(null,e),u()}}else i=l;r.ce&&r.ce._setProp(t,i)}o[0]&&(s&&!a?i=!1:o[1]&&(i===""||i===Tr(t))&&(i=!0))}return i}const qg=new WeakMap;function zh(n,e,t=!1){const i=t?qg:e.propsCache,r=i.get(n);if(r)return r;const s=n.props,o={},a=[];let l=!1;if(!qe(n)){const u=f=>{l=!0;const[h,m]=zh(f,e,!0);Rt(o,h),m&&a.push(...m)};!t&&e.mixins.length&&e.mixins.forEach(u),n.extends&&u(n.extends),n.mixins&&n.mixins.forEach(u)}if(!s&&!l)return ut(n)&&i.set(n,hr),hr;if(ze(s))for(let u=0;u<s.length;u++){const f=$n(s[u]);ef(f)&&(o[f]=mt)}else if(s)for(const u in s){const f=$n(u);if(ef(f)){const h=s[u],m=o[f]=ze(h)||qe(h)?{type:h}:Rt({},h),g=m.type;let _=!1,p=!0;if(ze(g))for(let d=0;d<g.length;++d){const M=g[d],y=qe(M)&&M.name;if(y==="Boolean"){_=!0;break}else y==="String"&&(p=!1)}else _=qe(g)&&g.name==="Boolean";m[0]=_,m[1]=p,(_||it(m,"default"))&&a.push(f)}}const c=[o,a];return ut(n)&&i.set(n,c),c}function ef(n){return n[0]!=="$"&&!Ds(n)}const au=n=>n==="_"||n==="_ctx"||n==="$stable",lu=n=>ze(n)?n.map(Jn):[Jn(n)],Yg=(n,e,t)=>{if(e._n)return e;const i=yh((...r)=>lu(e(...r)),t);return i._c=!1,i},Hh=(n,e,t)=>{const i=n._ctx;for(const r in n){if(au(r))continue;const s=n[r];if(qe(s))e[r]=Yg(r,s,i);else if(s!=null){const o=lu(s);e[r]=()=>o}}},Vh=(n,e)=>{const t=lu(e);n.slots.default=()=>t},Gh=(n,e,t)=>{for(const i in e)(t||!au(i))&&(n[i]=e[i])},Kg=(n,e,t)=>{const i=n.slots=Oh();if(n.vnode.shapeFlag&32){const r=e._;r?(Gh(i,e,t),t&&Xd(i,"_",r,!0)):Hh(e,i)}else e&&Vh(n,e)},jg=(n,e,t)=>{const{vnode:i,slots:r}=n;let s=!0,o=mt;if(i.shapeFlag&32){const a=e._;a?t&&a===1?s=!1:Gh(r,e,t):(s=!e.$stable,Hh(e,r)),o=e}else e&&(Vh(n,e),o={default:1});if(s)for(const a in r)!au(a)&&o[a]==null&&delete r[a]},qt=n_;function Zg(n){return Jg(n)}function Jg(n,e){const t=Pa();t.__VUE__=!0;const{insert:i,remove:r,patchProp:s,createElement:o,createText:a,createComment:l,setText:c,setElementText:u,parentNode:f,nextSibling:h,setScopeId:m=ti,insertStaticContent:g}=n,_=(R,F,X,A=null,oe=null,te=null,le=void 0,ie=null,fe=!!F.dynamicChildren)=>{if(R===F)return;R&&!ur(R,F)&&(A=H(R),Ue(R,oe,te,!0),R=null),F.patchFlag===-2&&(fe=!1,F.dynamicChildren=null),F.dynamicChildren&&R&&R.dynamicChildren&&R.dynamicChildren.hasOnce&&(F.dynamicChildren===hr&&(F.dynamicChildren=[]),F.dynamicChildren.hasOnce=!0);const{type:Y,ref:T,shapeFlag:v}=F;switch(Y){case Ha:p(R,F,X,A);break;case Yt:d(R,F,X,A);break;case jo:R==null&&M(F,X,A,le);break;case dt:w(R,F,X,A,oe,te,le,ie,fe);break;default:v&1?D(R,F,X,A,oe,te,le,ie,fe):v&6?I(R,F,X,A,oe,te,le,ie,fe):(v&64||v&128)&&Y.process(R,F,X,A,oe,te,le,ie,fe,ue)}T!=null&&oe?Fs(T,R&&R.ref,te,F||R,!F):T==null&&R&&R.ref!=null&&Fs(R.ref,null,te,R,!0)},p=(R,F,X,A)=>{if(R==null)i(F.el=a(F.children),X,A);else{const oe=F.el=R.el;F.children!==R.children&&c(oe,F.children)}},d=(R,F,X,A)=>{R==null?i(F.el=l(F.children||""),X,A):F.el=R.el},M=(R,F,X,A)=>{[R.el,R.anchor]=g(R.children,F,X,A,R.el,R.anchor)},y=({el:R,anchor:F},X,A)=>{let oe;for(;R&&R!==F;)oe=h(R),i(R,X,A),R=oe;i(F,X,A)},E=({el:R,anchor:F})=>{let X;for(;R&&R!==F;)X=h(R),r(R),R=X;r(F)},D=(R,F,X,A,oe,te,le,ie,fe)=>{if(F.type==="svg"?le="svg":F.type==="math"&&(le="mathml"),R==null)P(F,X,A,oe,te,le,ie,fe);else{const Y=R.el&&R.el._isVueCE?R.el:null;try{Y&&Y._beginPatch(),S(R,F,oe,te,le,ie,fe)}finally{Y&&Y._endPatch()}}},P=(R,F,X,A,oe,te,le,ie)=>{let fe,Y;const{props:T,shapeFlag:v,transition:B,dirs:j}=R;if(fe=R.el=o(R.type,te,T&&T.is,T),v&8?u(fe,R.children):v&16&&L(R.children,fe,null,A,oe,ll(R,te),le,ie),j&&Ki(R,null,A,"created"),C(fe,R,R.scopeId,le,A),T){for(const ne in T)ne!=="value"&&!Ds(ne)&&s(fe,ne,null,T[ne],te,A);"value"in T&&s(fe,"value",null,T.value,te),(Y=T.onVnodeBeforeMount)&&Kn(Y,A,R)}j&&Ki(R,null,A,"beforeMount");const re=Qg(oe,B);re?B.beforeEnter(fe):B&&!B.persisted&&(fe[t_]=!0),i(fe,F,X),((Y=T&&T.onVnodeMounted)||re||j)&&qt(()=>{try{Y&&Kn(Y,A,R),re&&B.enter(fe),j&&Ki(R,null,A,"mounted")}finally{}},oe)},C=(R,F,X,A,oe)=>{if(X&&m(R,X),A)for(let te=0;te<A.length;te++)m(R,A[te]);if(oe){let te=oe.subTree;if(F===te||$h(te.type)&&(te.ssContent===F||te.ssFallback===F)){const le=oe.vnode;C(R,le,le.scopeId,le.slotScopeIds,oe.parent)}}},L=(R,F,X,A,oe,te,le,ie,fe=0)=>{for(let Y=fe;Y<R.length;Y++){const T=R[Y]=ie?mi(R[Y]):Jn(R[Y]);_(null,T,F,X,A,oe,te,le,ie)}},S=(R,F,X,A,oe,te,le)=>{const ie=F.el=R.el;let{patchFlag:fe,dynamicChildren:Y,dirs:T}=F;fe|=R.patchFlag&16;const v=R.props||mt,B=F.props||mt;let j;if(X&&ji(X,!1),(j=B.onVnodeBeforeUpdate)&&Kn(j,X,F,R),T&&Ki(F,R,X,"beforeUpdate"),X&&ji(X,!0),Y&&(!R.dynamicChildren||R.dynamicChildren.length!==Y.length)&&(fe=0,le=!1,Y=null),(v.innerHTML&&B.innerHTML==null||v.textContent&&B.textContent==null)&&u(ie,""),Y?x(R.dynamicChildren,Y,ie,X,A,ll(F,oe),te):le||W(R,F,ie,null,X,A,ll(F,oe),te,!1),fe>0){if(fe&16)U(ie,v,B,X,oe);else if(fe&2&&v.class!==B.class&&s(ie,"class",null,B.class,oe),fe&4&&s(ie,"style",v.style,B.style,oe),fe&8){const re=F.dynamicProps;for(let ne=0;ne<re.length;ne++){const xe=re[ne],ge=v[xe],ye=B[xe];(ye!==ge||xe==="value")&&s(ie,xe,ge,ye,oe,X)}}fe&1&&R.children!==F.children&&u(ie,F.children)}else!le&&Y==null&&U(ie,v,B,X,oe);((j=B.onVnodeUpdated)||T)&&qt(()=>{j&&Kn(j,X,F,R),T&&Ki(F,R,X,"updated")},A)},x=(R,F,X,A,oe,te,le)=>{for(let ie=0;ie<F.length;ie++){const fe=R[ie],Y=F[ie],T=fe.el||ks(fe),v=T&&(fe.type===dt||!ur(fe,Y)||fe.shapeFlag&198)?f(T):X;_(fe,Y,v,null,A,oe,te,le,!0)}},U=(R,F,X,A,oe)=>{if(F!==X){if(F!==mt)for(const te in F)!Ds(te)&&!(te in X)&&s(R,te,F[te],null,oe,A);for(const te in X){if(Ds(te))continue;const le=X[te],ie=F[te];le!==ie&&te!=="value"&&s(R,te,ie,le,oe,A)}"value"in X&&s(R,"value",F.value,X.value,oe)}},w=(R,F,X,A,oe,te,le,ie,fe)=>{const Y=F.el=R?R.el:a(""),T=F.anchor=R?R.anchor:a("");let{patchFlag:v,dynamicChildren:B,slotScopeIds:j}=F;j&&(ie=ie?ie.concat(j):j),R==null?(i(Y,X,A),i(T,X,A),L(F.children||[],X,T,oe,te,le,ie,fe)):v>0&&v&64&&B&&R.dynamicChildren&&R.dynamicChildren.length===B.length?(x(R.dynamicChildren,B,X,oe,te,le,ie),(F.key!=null||oe&&F===oe.subTree)&&cu(R,F,!0)):W(R,F,X,T,oe,te,le,ie,fe)},I=(R,F,X,A,oe,te,le,ie,fe)=>{F.slotScopeIds=ie,R==null?F.shapeFlag&512?oe.ctx.activate(F,X,A,le,fe):O(F,X,A,oe,te,le,fe):$(R,F,fe)},O=(R,F,X,A,oe,te,le)=>{const ie=R.component=l_(R,A,oe);if(ka(R)&&(ie.ctx.renderer=ue),c_(ie,!1,le),ie.asyncDep){if(oe&&oe.registerDep(ie,k,le,te),!R.el){const fe=ie.subTree=ct(Yt);d(null,fe,F,X),R.placeholder=fe.el}}else k(ie,R,F,X,oe,te,le)},$=(R,F,X)=>{const A=F.component=R.component;if(Gg(R,F,X))if(A.asyncDep&&!A.asyncResolved){F.el=R.el,F.placeholder=R.placeholder,K(A,F,X);return}else A.next=F,A.update();else F.el=R.el,F.placeholder=R.placeholder,A.vnode=F},k=(R,F,X,A,oe,te,le)=>{const ie=()=>{if(R.isMounted){let{next:v,bu:B,u:j,parent:re,vnode:ne}=R;{const he=Wh(R);if(he){v&&(v.el=ne.el,K(R,v,le)),he.asyncDep.then(()=>{const Te=()=>{R.job.flags&8||(oe&&oe.pendingBranch?qt(Te,oe):Y())};Te.flags=48,qt(Te,oe)});return}}let xe=v,ge;ji(R,!1),v?(v.el=ne.el,K(R,v,le)):v=ne,B&&el(B),(ge=v.props&&v.props.onVnodeBeforeUpdate)&&Kn(ge,re,v,ne),ji(R,!0);const ye=Ju(R),Ve=R.subTree;R.subTree=ye,_(Ve,ye,f(Ve.el||ks(Ve)),H(Ve),R,oe,te),v.el=ye.el,xe===null&&Wg(R,ye.el),j&&qt(j,oe),(ge=v.props&&v.props.onVnodeUpdated)&&qt(()=>Kn(ge,re,v,ne),oe)}else{let v;const{el:B,props:j}=F,{bm:re,m:ne,parent:xe,root:ge,type:ye}=R,Ve=Os(F);ji(R,!1),re&&el(re),!Ve&&(v=j&&j.onVnodeBeforeMount)&&Kn(v,xe,F),ji(R,!0);{ge.ce&&ge.ce._hasShadowRoot()&&ge.ce._injectChildStyle(ye,R.parent?R.parent.type:void 0);const he=R.subTree=Ju(R);_(null,he,X,A,R,oe,te),F.el=he.el}if(ne&&qt(ne,oe),!Ve&&(v=j&&j.onVnodeMounted)){const he=F;qt(()=>Kn(v,xe,he),oe)}(F.shapeFlag&256||xe&&Os(xe.vnode)&&xe.vnode.shapeFlag&256)&&R.a&&qt(R.a,oe),R.isMounted=!0,F=X=A=null}};R.scope.on();const fe=R.effect=new Jd(ie);R.scope.off();const Y=R.update=fe.run.bind(fe),T=R.job=fe.runIfDirty.bind(fe);T.i=R,T.id=R.uid,fe.scheduler=()=>Fa(T),ji(R,!0),Y()},K=(R,F,X)=>{F.component=R;const A=R.vnode.props;R.vnode=F,R.next=null,Xg(R,F.props,A,X),jg(R,F.children,X),ni(),gh(R),ii()},W=(R,F,X,A,oe,te,le,ie,fe=!1)=>{const Y=R&&R.children,T=R?R.shapeFlag:0,v=F.children,{patchFlag:B,shapeFlag:j}=F;if(B>0){if(B&128){ve(Y,v,X,A,oe,te,le,ie,fe);return}else if(B&256){pe(Y,v,X,A,oe,te,le,ie,fe);return}}j&8?(T&16&&ce(Y,oe,te),v!==Y&&u(X,v)):T&16?j&16?ve(Y,v,X,A,oe,te,le,ie,fe):ce(Y,oe,te,!0):(T&8&&u(X,""),j&16&&L(v,X,A,oe,te,le,ie,fe))},pe=(R,F,X,A,oe,te,le,ie,fe)=>{R=R||hr,F=F||hr;const Y=R.length,T=F.length,v=Math.min(Y,T);let B;for(B=0;B<v;B++){const j=F[B]=fe?mi(F[B]):Jn(F[B]);_(R[B],j,X,null,oe,te,le,ie,fe)}Y>T?ce(R,oe,te,!0,!1,v):L(F,X,A,oe,te,le,ie,fe,v)},ve=(R,F,X,A,oe,te,le,ie,fe)=>{let Y=0;const T=F.length;let v=R.length-1,B=T-1;for(;Y<=v&&Y<=B;){const j=R[Y],re=F[Y]=fe?mi(F[Y]):Jn(F[Y]);if(ur(j,re))_(j,re,X,null,oe,te,le,ie,fe);else break;Y++}for(;Y<=v&&Y<=B;){const j=R[v],re=F[B]=fe?mi(F[B]):Jn(F[B]);if(ur(j,re))_(j,re,X,null,oe,te,le,ie,fe);else break;v--,B--}if(Y>v){if(Y<=B){const j=B+1,re=j<T?F[j].el:A;for(;Y<=B;)_(null,F[Y]=fe?mi(F[Y]):Jn(F[Y]),X,re,oe,te,le,ie,fe),Y++}}else if(Y>B)for(;Y<=v;)Ue(R[Y],oe,te,!0),Y++;else{const j=Y,re=Y,ne=new Map;for(Y=re;Y<=B;Y++){const Ne=F[Y]=fe?mi(F[Y]):Jn(F[Y]);Ne.key!=null&&ne.set(Ne.key,Y)}let xe,ge=0;const ye=B-re+1;let Ve=!1,he=0;const Te=new Array(ye);for(Y=0;Y<ye;Y++)Te[Y]=0;for(Y=j;Y<=v;Y++){const Ne=R[Y];if(ge>=ye){Ue(Ne,oe,te,!0);continue}let be;if(Ne.key!=null)be=ne.get(Ne.key);else for(xe=re;xe<=B;xe++)if(Te[xe-re]===0&&ur(Ne,F[xe])){be=xe;break}be===void 0?Ue(Ne,oe,te,!0):(Te[be-re]=Y+1,be>=he?he=be:Ve=!0,_(Ne,F[be],X,null,oe,te,le,ie,fe),ge++)}const Be=Ve?e_(Te):hr;for(xe=Be.length-1,Y=ye-1;Y>=0;Y--){const Ne=re+Y,be=F[Ne],Je=F[Ne+1],Xe=Ne+1<T?Je.el||ks(Je):A;Te[Y]===0?_(null,be,X,Xe,oe,te,le,ie,fe):Ve&&(xe<0||Y!==Be[xe]?Ee(be,X,Xe,2):xe--)}}},Ee=(R,F,X,A,oe=null)=>{const{el:te,type:le,transition:ie,children:fe,shapeFlag:Y}=R;if(Y&6){Ee(R.component.subTree,F,X,A);return}if(Y&128){R.suspense.move(F,X,A);return}if(Y&64){le.move(R,F,X,ue);return}if(le===dt){i(te,F,X);for(let v=0;v<fe.length;v++)Ee(fe[v],F,X,A);i(R.anchor,F,X);return}if(le===jo){y(R,F,X);return}if(A!==2&&Y&1&&ie)if(A===0)ie.persisted&&!te[gn]?i(te,F,X):(ie.beforeEnter(te),i(te,F,X),qt(()=>ie.enter(te),oe));else{const{leave:v,delayLeave:B,afterLeave:j}=ie,re=()=>{R.ctx.isUnmounted?r(te):i(te,F,X)},ne=()=>{const xe=te._isLeaving||!!te[gn];te._isLeaving&&te[gn](!0),ie.persisted&&!xe?re():v(te,()=>{re(),j&&j()})};B?B(te,re,ne):ne()}else i(te,F,X)},Ue=(R,F,X,A=!1,oe=!1)=>{const{type:te,props:le,ref:ie,children:fe,dynamicChildren:Y,shapeFlag:T,patchFlag:v,dirs:B,cacheIndex:j,memo:re}=R;if((v===-2||Y&&Y.hasOnce)&&(oe=!1),ie!=null&&(ni(),Fs(ie,null,X,R,!0),ii()),j!=null&&(!R.ctx||R.ctx===F)&&(F.renderCache[j]=void 0),T&256&&F.ctx.deactivate(R))return;const ne=T&1&&B,xe=!Os(R);let ge;if(xe&&(ge=le&&le.onVnodeBeforeUnmount)&&Kn(ge,F,R),T&6)V(R.component,X,A);else{if(T&128){R.suspense.unmount(X,A);return}ne&&Ki(R,null,F,"beforeUnmount"),T&64?R.type.remove(R,F,X,ue,A):Y&&!Y.hasOnce&&(te!==dt||v>0&&v&64)?ce(Y,F,X,!1,!0):(te===dt&&v&384||!oe&&T&16)&&ce(fe,F,X),A&&We(R)}const ye=re!=null&&j==null;(xe&&(ge=le&&le.onVnodeUnmounted)||ne||ye)&&qt(()=>{ge&&Kn(ge,F,R),ne&&Ki(R,null,F,"unmounted"),ye&&(R.el=null)},X)},We=R=>{const{type:F,el:X,anchor:A,transition:oe}=R,te=F===dt;if(te&&!oe){se(X,A);return}if(F===jo){E(R),oe&&!oe.persisted&&oe.afterLeave&&oe.afterLeave();return}const le=te?Ws(R):R,ie=()=>{te?f(X)&&se(X,A):r(X),oe&&!oe.persisted&&oe.afterLeave&&oe.afterLeave()};if(le&&le.shapeFlag&1&&oe&&!oe.persisted){const{leave:fe,delayLeave:Y}=oe,T=le.el,v=()=>fe(T,ie);Y?Y(T,ie,v):v()}else ie()},se=(R,F)=>{let X;for(;R!==F;)X=h(R),r(R),R=X;r(F)},V=(R,F,X)=>{const{bum:A,scope:oe,job:te,subTree:le,um:ie,m:fe,a:Y}=R;tf(fe),tf(Y),A&&el(A),oe.stop(),te?(te.flags|=8,Ue(le,R,F,X)):le&&(le.transition=R.vnode.transition,Ue(le,R,F,X)),ie&&qt(ie,F);const T=()=>{R.isUnmounted=!0};T.flags=16,qt(T,F)},ce=(R,F,X,A=!1,oe=!1,te=0)=>{for(let le=te;le<R.length;le++)Ue(R[le],F,X,A,oe)},H=R=>{if(R.shapeFlag&6)return H(R.component.subTree);if(R.shapeFlag&128)return R.suspense.next();const F=h(R.anchor||R.el),X=F&&F[Eh];return X?h(X):F},J=(R,F,X)=>{const A=R&&F._vnode?void 0:R&&R.component?R.component.uid:a_();sg(()=>{R==null?F._vnode&&Ue(F._vnode,null,null,!0):_(F._vnode||null,R,F,null,null,null,X),F._vnode=R},A)},ue={p:_,um:Ue,m:Ee,r:We,mt:O,mc:L,pc:W,pbc:x,n:H,o:n};return{render:J,hydrate:void 0,createApp:Og(J)}}function ll({type:n,props:e},t){return t==="svg"&&n==="foreignObject"||t==="mathml"&&n==="annotation-xml"&&e&&e.encoding&&e.encoding.includes("html")?void 0:t}function ji({effect:n,job:e},t){t?(n.flags|=32,e.flags|=4):(n.flags&=-33,e.flags&=-5)}function Qg(n,e){return(!n||n&&!n.pendingBranch)&&e&&!e.persisted}function cu(n,e,t=!1){const i=n.children,r=e.children;if(ze(i)&&ze(r))for(let s=0;s<i.length;s++){const o=i[s];let a=r[s];a.shapeFlag&1&&!a.dynamicChildren&&((a.patchFlag<=0||a.patchFlag===32)&&(a=r[s]=mi(r[s]),a.el=o.el),!t&&a.patchFlag!==-2&&cu(o,a)),a.type===Ha&&(a.patchFlag===-1&&(a=r[s]=mi(a)),a.el=o.el),a.type===Yt&&!a.el&&(a.el=o.el)}}function e_(n){const e=n.slice(),t=[0];let i,r,s,o,a;const l=n.length;for(i=0;i<l;i++){const c=n[i];if(c!==0){if(r=t[t.length-1],n[r]<c){e[i]=r,t.push(i);continue}for(s=0,o=t.length-1;s<o;)a=s+o>>1,n[t[a]]<c?s=a+1:o=a;c<n[t[s]]&&(s>0&&(e[i]=t[s-1]),t[s]=i)}}for(s=t.length,o=t[s-1];s-- >0;)t[s]=o,o=e[o];return t}function Wh(n){const e=n.subTree.component;if(e)return e.asyncDep&&!e.asyncResolved?e:Wh(e)}function tf(n){if(n)for(let e=0;e<n.length;e++)n[e].flags|=8}function ks(n){if(n.placeholder)return n.placeholder;const e=n.component;if(e)return ks(e.subTree);const t=n.suspense;return t&&t.activeBranch?ks(t.activeBranch):null}const $h=n=>n.__isSuspense,t_=Symbol("_deferredEnter");function n_(n,e){e&&e.pendingBranch?ze(n)?e.effects.push(...n):e.effects.push(n):rg(n)}const dt=Symbol.for("v-fgt"),Ha=Symbol.for("v-txt"),Yt=Symbol.for("v-cmt"),jo=Symbol.for("v-stc"),xr=[];let vn=null;function Me(n=!1){xr.push(vn=n?null:[])}function Xh(){xr.pop(),vn=xr[xr.length-1]||null}let Xs=1;function ha(n,e=!1){Xs+=n,n<0&&vn&&e&&(vn.hasOnce=!0)}function qh(n){return n.dynamicChildren=Xs>0?vn||hr:null,Xh(),Xs>0&&vn&&vn.push(n),n}function Ce(n,e,t,i,r,s){return qh(N(n,e,t,i,r,s,!0))}function Wn(n,e,t,i,r){return qh(ct(n,e,t,i,r,!0))}function qs(n){return n?n.__v_isVNode===!0:!1}function ur(n,e){return n.type===e.type&&n.key===e.key}const Yh=({key:n})=>n!=null?n:null,Zo=({ref:n,ref_key:e,ref_for:t})=>(typeof n=="number"&&(n=""+n),n!=null?Mt(n)||St(n)||qe(n)?{i:Rn,r:n,k:e,f:!!t}:n:null);function N(n,e=null,t=null,i=0,r=null,s=n===dt?0:1,o=!1,a=!1){const l={__v_isVNode:!0,__v_skip:!0,type:n,props:e,key:e&&Yh(e),ref:e&&Zo(e),scopeId:xh,slotScopeIds:null,children:t,component:null,suspense:null,ssContent:null,ssFallback:null,dirs:null,transition:null,el:null,anchor:null,target:null,targetStart:null,targetAnchor:null,staticCount:0,shapeFlag:s,patchFlag:i,dynamicProps:r,dynamicChildren:null,appContext:null,ctx:Rn};return a?(pa(l,t),s&128&&n.normalize(l)):t&&(l.shapeFlag|=Mt(t)?8:16),Xs>0&&!o&&vn&&(l.patchFlag>0||s&6)&&l.patchFlag!==32&&vn.push(l),l}const ct=i_;function i_(n,e=null,t=null,i=0,r=null,s=!1){if((!n||n===Rg)&&(n=Yt),qs(n)){const a=Wi(n,e,!0);return t&&pa(a,t),Xs>0&&!s&&vn&&(a.shapeFlag&6?vn[vn.indexOf(n)]=a:vn.push(a)),a.patchFlag=-2,a}if(h_(n)&&(n=n.__vccOpts),e){e=r_(e);let{class:a,style:l}=e;a&&!Mt(a)&&(e.class=Ze(a)),ut(l)&&(Ia(l)&&!ze(l)&&(l=Rt({},l)),e.style=Un(l))}const o=Mt(n)?1:$h(n)?128:Oa(n)?64:ut(n)?4:qe(n)?2:0;return N(n,e,t,i,r,o,s,!0)}function r_(n){return n?Ia(n)?Rt({},n):Bh(n)?Rt({},n[Jh]||n):n:null}function Wi(n,e,t=!1,i=!1){const{props:r,ref:s,patchFlag:o,children:a,transition:l}=n,c=e?s_(r||{},e):r,u={__v_isVNode:!0,__v_skip:!0,type:n.type,props:c,key:c&&Yh(c),ref:e&&e.ref?t&&s?ze(s)?s.concat(Zo(e)):[s,Zo(e)]:Zo(e):s,scopeId:n.scopeId,slotScopeIds:n.slotScopeIds,children:a,target:n.target,targetStart:n.targetStart,targetAnchor:n.targetAnchor,staticCount:n.staticCount,shapeFlag:n.shapeFlag,patchFlag:e&&n.type!==dt?o===-1?16:o|16:o,dynamicProps:n.dynamicProps,dynamicChildren:n.dynamicChildren,appContext:n.appContext,dirs:n.dirs,transition:l,component:n.component,suspense:n.suspense,ssContent:n.ssContent&&Wi(n.ssContent),ssFallback:n.ssFallback&&Wi(n.ssFallback),placeholder:n.placeholder,el:n.el,anchor:n.anchor,ctx:n.ctx,ce:n.ce,cacheIndex:n.cacheIndex};return l&&i&&_r(u,l.clone(u)),u}function Gn(n=" ",e=0){return ct(Ha,null,n,e)}function qr(n,e){const t=ct(jo,null,n);return t.staticCount=e,t}function It(n="",e=!1){return e?(Me(),Wn(Yt,null,n)):ct(Yt,null,n)}function Jn(n){return n==null||typeof n=="boolean"?ct(Yt):ze(n)?ct(dt,null,n.slice()):qs(n)?mi(n):ct(Ha,null,String(n))}function mi(n){return n.el===null&&n.patchFlag!==-1||n.memo?n:Wi(n)}function pa(n,e){let t=0;const{shapeFlag:i}=n;if(e==null)e=null;else if(ze(e))t=16;else if(typeof e=="object")if(i&65){const r=e.default;r&&(r._c&&(r._d=!1),pa(n,r()),r._c&&(r._d=!0));return}else{t=32;const r=e._;!r&&!Bh(e)?e._ctx=Rn:r===3&&Rn&&(Rn.slots._===1?e._=1:(e._=2,n.patchFlag|=1024))}else if(qe(e)){if(i&65){pa(n,{default:e});return}e={default:e,_ctx:Rn},t=32}else e=String(e),i&64?(t=16,e=[Gn(e)]):t=8;n.children=e,n.shapeFlag|=t}function s_(...n){const e={};for(let t=0;t<n.length;t++){const i=n[t];for(const r in i)if(r==="class")e.class!==i.class&&(e.class=Ze([e.class,i.class]));else if(r==="style")e.style=Un([e.style,i.style]);else if(wa(r)){const s=e[r],o=i[r];o&&s!==o&&!(ze(s)&&s.includes(o))?e[r]=s?[].concat(s,o):o:o==null&&s==null&&!Aa(r)&&(e[r]=o)}else r!==""&&(e[r]=i[r])}return e}function Kn(n,e,t,i=null){In(n,e,7,[t,i])}const o_=Dh();let Kh=0;function a_(){return Kh}function l_(n,e,t){const i=n.type,r=(e?e.appContext:n.appContext)||o_,s={uid:Kh++,vnode:n,type:i,parent:e,appContext:r,root:null,next:null,subTree:null,effect:null,update:null,job:null,scope:new Jc(!0),render:null,proxy:null,exposed:null,exposeProxy:null,withProxy:null,provides:e?e.provides:Object.create(r.provides),ids:e?e.ids:["",0,0],accessCache:null,renderCache:[],components:null,directives:null,propsOptions:zh(i,r),emitsOptions:Uh(i,r),emit:null,emitted:null,propsDefaults:mt,inheritAttrs:i.inheritAttrs,ctx:mt,data:mt,props:mt,attrs:mt,slots:mt,refs:mt,setupState:mt,setupContext:null,suspense:t,suspenseId:t?t.pendingId:0,asyncDep:null,asyncResolved:!1,isMounted:!1,isUnmounted:!1,isDeactivated:!1,bc:null,c:null,bm:null,m:null,bu:null,u:null,um:null,bum:null,da:null,a:null,rtg:null,rtc:null,ec:null,sp:null};return s.ctx={_:s},s.root=e?e.root:s,s.emit=kg.bind(null,s),n.ce&&n.ce(s),s}let en=null;const uu=()=>en||Rn;let ma,Ys;{const n=Pa(),e=(t,i)=>{let r;return(r=n[t])||(r=n[t]=[]),r.push(i),s=>{r.length>1?r.forEach(o=>o(s)):r[0](s)}};ma=e("__VUE_INSTANCE_SETTERS__",t=>en=t),Ys=e("__VUE_SSR_SETTERS__",t=>Ks=t)}const io=n=>{const e=en;return ma(n),n.scope.on(),()=>{n.scope.off(),ma(e)}},nf=()=>{en&&en.scope.off(),ma(null)};function jh(n){return n.vnode.shapeFlag&4}let Ks=!1;function c_(n,e=!1,t=!1){e&&Ys(e);const{props:i,children:r}=n.vnode,s=jh(n);$g(n,i,s,e),Kg(n,r,t||e);const o=s?u_(n,e):void 0;return e&&Ys(!1),o}function u_(n,e){const t=n.type;n.accessCache=Object.create(null),n.proxy=new Proxy(n.ctx,Pg);const{setup:i}=t;if(i){ni();const r=n.setupContext=i.length>1?d_(n):null,s=io(n),o=no(i,n,0,[n.props,r]),a=Vd(o);if(ii(),s(),(a||n.sp)&&!Os(n)&&Ch(n),a){if(o.then(nf,nf),e)return o.then(l=>{Ys(!0);try{rf(n,l,e)}finally{Ys(!1)}}).catch(l=>{Na(l,n,0,void 0,!0),n.ssrRender=(c,u)=>u("<!---->")});n.asyncDep=o}else rf(n,o)}else Zh(n)}function rf(n,e,t){qe(e)?n.type.__ssrInlineRender?n.ssrRender=e:n.render=e:ut(e)&&(n.setupState=hh(e)),Zh(n)}function Zh(n,e,t){const i=n.type;n.render||(n.render=i.render||ti);{const r=io(n);ni();try{Lg(n)}finally{ii(),r()}}}const Jh=Symbol(),f_={get(n,e){return Vt(n,"get",""),e===Jh?n:n[e]}};function d_(n){const e=t=>{n.exposed=t||{}};return{attrs:new Proxy(n.attrs,f_),slots:n.slots,emit:n.emit,expose:e}}function Va(n){return n.exposed?n.exposeProxy||(n.exposeProxy=new Proxy(hh(ou(n.exposed)),{get(e,t){if(t in e)return e[t];if(t in Bs)return Bs[t](n)},has(e,t){return t in e||t in Bs}})):n.proxy}function h_(n){return qe(n)&&"__vccOpts"in n}const Fe=(n,e)=>Qm(n,e,Ks);function p_(n,e,t){try{ha(-1);const i=arguments.length;return i===2?ut(e)&&!ze(e)?qs(e)?ct(n,null,[e]):ct(n,e):ct(n,null,e):(i>3?t=Array.prototype.slice.call(arguments,2):i===3&&qs(t)&&(t=[t]),ct(n,e,t))}finally{ha(1)}}const m_="3.5.47";/**
* @vue/runtime-dom v3.5.47
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/let tc;const sf=typeof window!="undefined"&&window.trustedTypes;if(sf)try{tc=sf.createPolicy("vue",{createHTML:n=>n})}catch{}const Qh=tc?n=>tc.createHTML(n):n=>n,g_="http://www.w3.org/2000/svg",__="http://www.w3.org/1998/Math/MathML",hi=typeof document!="undefined"?document:null,of=hi&&hi.createElement("template"),v_={insert:(n,e,t)=>{e.insertBefore(n,t||null)},remove:n=>{const e=n.parentNode;e&&e.removeChild(n)},createElement:(n,e,t,i)=>{const r=e==="svg"?hi.createElementNS(g_,n):e==="mathml"?hi.createElementNS(__,n):t?hi.createElement(n,{is:t}):hi.createElement(n);return n==="select"&&i&&i.multiple!=null&&r.setAttribute("multiple",i.multiple),r},createText:n=>hi.createTextNode(n),createComment:n=>hi.createComment(n),setText:(n,e)=>{n.nodeValue=e},setElementText:(n,e)=>{n.textContent=e},parentNode:n=>n.parentNode,nextSibling:n=>n.nextSibling,querySelector:n=>hi.querySelector(n),setScopeId(n,e){n.setAttribute(e,"")},insertStaticContent(n,e,t,i,r,s){const o=t?t.previousSibling:e.lastChild;if(r&&(r===s||r.nextSibling))for(;e.insertBefore(r.cloneNode(!0),t),!(r===s||!(r=r.nextSibling)););else{of.innerHTML=Qh(i==="svg"?`<svg>${n}</svg>`:i==="mathml"?`<math>${n}</math>`:n);const a=of.content;if(i==="svg"||i==="mathml"){const l=a.firstChild;for(;l.firstChild;)a.appendChild(l.firstChild);a.removeChild(l)}e.insertBefore(a,t)}return[o?o.nextSibling:e.firstChild,t?t.previousSibling:e.lastChild]}},wi="transition",xs="animation",js=Symbol("_vtc"),ep={name:String,type:String,css:{type:Boolean,default:!0},duration:[String,Number,Object],enterFromClass:String,enterActiveClass:String,enterToClass:String,appearFromClass:String,appearActiveClass:String,appearToClass:String,leaveFromClass:String,leaveActiveClass:String,leaveToClass:String},x_=Rt({},bh,ep),y_=n=>(n.displayName="Transition",n.props=x_,n),M_=y_((n,{slots:e})=>p_(_g,S_(n),e)),Zi=(n,e=[])=>{ze(n)?n.forEach(t=>t(...e)):n&&n(...e)},af=n=>n?ze(n)?n.some(e=>e.length>1):n.length>1:!1;function S_(n){const e={};for(const w in n)w in ep||(e[w]=n[w]);if(n.css===!1)return e;const{name:t="v",type:i,duration:r,enterFromClass:s=`${t}-enter-from`,enterActiveClass:o=`${t}-enter-active`,enterToClass:a=`${t}-enter-to`,appearFromClass:l=s,appearActiveClass:c=o,appearToClass:u=a,leaveFromClass:f=`${t}-leave-from`,leaveActiveClass:h=`${t}-leave-active`,leaveToClass:m=`${t}-leave-to`}=n,g=E_(r),_=g&&g[0],p=g&&g[1],{onBeforeEnter:d,onEnter:M,onEnterCancelled:y,onLeave:E,onLeaveCancelled:D,onBeforeAppear:P=d,onAppear:C=M,onAppearCancelled:L=y}=e,S=(w,I,O,$)=>{w._enterResolve=void 0,w._enterCancelled=$,Ji(w,I?u:a),Ji(w,I?c:o),O&&O()},x=(w,I)=>{w._leaveResolve=void 0,w._isLeaving=!1,Ji(w,f),Ji(w,m),Ji(w,h),I&&I()},U=w=>(I,O)=>{const $=w?C:M,k=()=>{I._enterResolve===k&&S(I,w,O)};I._enterResolve=k,Zi($,[I,k]),lf(()=>{Ji(I,w?l:s),I._enterResolve===k&&(oi(I,w?u:a),af($)||cf(I,i,_,k))})};return Rt(e,{onBeforeEnter(w){Zi(d,[w]),oi(w,s),oi(w,o)},onBeforeAppear(w){Zi(P,[w]),oi(w,l),oi(w,c)},onEnter:U(!1),onAppear:U(!0),onLeave(w,I){w._isLeaving=!0;const O=()=>{w._leaveResolve===O&&x(w,I)};w._leaveResolve=O,oi(w,f),w._enterCancelled?(oi(w,h),df(w)):(df(w),oi(w,h)),lf(()=>{w._leaveResolve===O&&(Ji(w,f),oi(w,m),af(E)||cf(w,i,p,O))}),Zi(E,[w,O])},onEnterCancelled(w){S(w,!1,void 0,!0),Zi(y,[w])},onAppearCancelled(w){S(w,!0,void 0,!0),Zi(L,[w])},onLeaveCancelled(w){x(w),Zi(D,[w])}})}function E_(n){if(n==null)return null;if(ut(n))return[cl(n.enter),cl(n.leave)];{const e=cl(n);return[e,e]}}function cl(n){return vm(n)}function oi(n,e){e.split(/\s+/).forEach(t=>t&&n.classList.add(t)),(n[js]||(n[js]=new Set)).add(e)}function Ji(n,e){e.split(/\s+/).forEach(i=>i&&n.classList.remove(i));const t=n[js];t&&(t.delete(e),t.size||(n[js]=void 0))}function lf(n){requestAnimationFrame(()=>{requestAnimationFrame(n)})}let b_=0;function cf(n,e,t,i){const r=n._endId=++b_,s=()=>{r===n._endId&&i()};if(t!=null)return setTimeout(s,t);const{type:o,timeout:a,propCount:l}=T_(n,e);if(!o)return i();const c=o+"end";let u=0;const f=()=>{n.removeEventListener(c,h),s()},h=m=>{m.target===n&&++u>=l&&f()};setTimeout(()=>{u<l&&f()},a+1),n.addEventListener(c,h)}function T_(n,e){const t=window.getComputedStyle(n),i=g=>(t[g]||"").split(", "),r=i(`${wi}Delay`),s=i(`${wi}Duration`),o=uf(r,s),a=i(`${xs}Delay`),l=i(`${xs}Duration`),c=uf(a,l);let u=null,f=0,h=0;e===wi?o>0&&(u=wi,f=o,h=s.length):e===xs?c>0&&(u=xs,f=c,h=l.length):(f=Math.max(o,c),u=f>0?o>c?wi:xs:null,h=u?u===wi?s.length:l.length:0);const m=u===wi&&/\b(?:transform|all)(?:,|$)/.test(i(`${wi}Property`).toString());return{type:u,timeout:f,propCount:h,hasTransform:m}}function uf(n,e){for(;n.length<e.length;)n=n.concat(n);return Math.max(...e.map((t,i)=>ff(t)+ff(n[i])))}function ff(n){return n==="auto"?0:Number(n.slice(0,-1).replace(",","."))*1e3}function df(n){return(n?n.ownerDocument:document).body.offsetHeight}function w_(n,e,t){const i=n[js];i&&(e=(e?[e,...i]:[...i]).join(" ")),e==null?n.removeAttribute("class"):t?n.setAttribute("class",e):n.className=e}const ga=Symbol("_vod"),tp=Symbol("_vsh"),A_={name:"show",beforeMount(n,{value:e},{transition:t}){n[ga]=n.style.display==="none"?"":n.style.display,t&&e?t.beforeEnter(n):ys(n,e)},mounted(n,{value:e},{transition:t}){t&&e&&t.enter(n)},updated(n,{value:e,oldValue:t},{transition:i}){!e!=!t&&(i?e?(i.beforeEnter(n),ys(n,!0),i.enter(n)):i.leave(n,()=>{ys(n,!1)}):ys(n,e))},beforeUnmount(n,{value:e}){ys(n,e)}};function ys(n,e){n.style.display=e?n[ga]:"none",n[tp]=!e}const C_=Symbol(""),R_=/(?:^|;)\s*display\s*:/;function P_(n,e,t){const i=n.style,r=Mt(t);let s=!1;if(t&&!r){if(e)if(Mt(e))for(const o of e.split(";")){const a=o.slice(0,o.indexOf(":")).trim();t[a]==null&&Ps(i,a,"")}else for(const o in e)t[o]==null&&Ps(i,o,"");for(const o in t){o==="display"&&(s=!0);const a=t[o];a!=null?D_(n,o,!Mt(e)&&e?e[o]:void 0,a)||Ps(i,o,a):Ps(i,o,"")}}else if(r){if(e!==t){const o=i[C_];o&&(t+=";"+o),i.cssText=t,s=R_.test(t)}}else e&&n.removeAttribute("style");ga in n&&((!r||e!==t)&&(n[ga]=s?i.display:""),n[tp]&&(i.display="none"))}const Mo=/\s*!important$/;function Ps(n,e,t){if(ze(t))t.forEach(i=>Ps(n,e,i));else if(t==null&&(t=""),e.startsWith("--"))Mo.test(t)?n.setProperty(e,t.replace(Mo,""),"important"):n.setProperty(e,t);else{const i=L_(n,e);Mo.test(t)?n.setProperty(Tr(i),t.replace(Mo,""),"important"):n[i]=t}}const hf=["Webkit","Moz","ms"],ul={};function L_(n,e){const t=ul[e];if(t)return t;let i=$n(e);if(i!=="filter"&&i in n)return ul[e]=i;i=$d(i);for(let r=0;r<hf.length;r++){const s=hf[r]+i;if(s in n)return ul[e]=s}return e}function D_(n,e,t,i){return n.tagName==="TEXTAREA"&&(e==="width"||e==="height")&&Mt(i)&&t===i}const pf="http://www.w3.org/1999/xlink";function mf(n,e,t,i,r,s=bm(e)){i&&e.startsWith("xlink:")?t==null?n.removeAttributeNS(pf,e.slice(6,e.length)):n.setAttributeNS(pf,e,t):t==null||s&&!qd(t)?n.removeAttribute(e):n.setAttribute(e,s?"":Dn(t)?String(t):t)}function gf(n,e,t,i,r){if(e==="innerHTML"||e==="textContent"){t!=null&&(n[e]=e==="innerHTML"?Qh(t):t);return}const s=n.tagName;if(e==="value"&&s!=="PROGRESS"&&!s.includes("-")){const a=s==="OPTION"?n.getAttribute("value")||"":n.value,l=t==null?n.type==="checkbox"?"on":"":String(t);(a!==l||!("_value"in n))&&(n.value=l),t==null&&n.removeAttribute(e),n._value=t;return}let o=!1;if(t===""||t==null){const a=typeof n[e];a==="boolean"?t=qd(t):t==null&&a==="string"?(t="",o=!0):a==="number"&&(t=0,o=!0)}try{n[e]=t}catch{}o&&n.removeAttribute(r||e)}function U_(n,e,t,i){n.addEventListener(e,t,i)}function I_(n,e,t,i){n.removeEventListener(e,t,i)}const _f=Symbol("_vei");function N_(n,e,t,i,r=null){const s=n[_f]||(n[_f]={}),o=s[e];if(i&&o)o.value=i;else{const[a,l]=B_(e);if(i){const c=s[e]=H_(i,r);U_(n,a,c,l)}else o&&(I_(n,a,o,l),s[e]=void 0)}}const F_=/(Once|Passive|Capture)$/,O_=/^on:?(?:Once|Passive|Capture)$/;function B_(n){let e,t;for(;(t=n.match(F_))&&!O_.test(n);)e||(e={}),n=n.slice(0,n.length-t[1].length),e[t[1].toLowerCase()]=!0;return[n[2]===":"?n.slice(3):Tr(n.slice(2)),e]}let fl=0;const k_=Promise.resolve(),z_=()=>fl||(k_.then(()=>fl=0),fl=Date.now());function H_(n,e){const t=i=>{if(!i._vts)i._vts=Date.now();else if(i._vts<=t.attached)return;const r=t.value;if(ze(r)){const s=i.stopImmediatePropagation;i.stopImmediatePropagation=()=>{s.call(i),i._stopped=!0};const o=r.slice(),a=[i];for(let l=0;l<o.length&&!i._stopped;l++){const c=o[l];c&&In(c,e,5,a)}}else In(r,e,5,[i])};return t.value=n,t.attached=z_(),t}const vf=n=>n.charCodeAt(0)===111&&n.charCodeAt(1)===110&&n.charCodeAt(2)>96&&n.charCodeAt(2)<123,V_=(n,e,t,i,r,s)=>{const o=r==="svg";e==="class"?w_(n,i,o):e==="style"?P_(n,t,i):wa(e)?Aa(e)||N_(n,e,t,i,s):(e[0]==="."?(e=e.slice(1),!0):e[0]==="^"?(e=e.slice(1),!1):G_(n,e,i,o))?(gf(n,e,i),!n.tagName.includes("-")&&(e==="value"||e==="checked"||e==="selected")&&mf(n,e,i,o,s,e!=="value")):n._isVueCE&&(W_(n,e)||n._def.__asyncLoader&&(/[A-Z]/.test(e)||!Mt(i)))?gf(n,$n(e),i,s,e):(e==="true-value"?n._trueValue=i:e==="false-value"&&(n._falseValue=i),mf(n,e,i,o))};function G_(n,e,t,i){if(i)return!!(e==="innerHTML"||e==="textContent"||e in n&&vf(e)&&qe(t));if(e==="spellcheck"||e==="draggable"||e==="translate"||e==="autocorrect"||e==="sandbox"&&n.tagName==="IFRAME"||e==="form"||e==="list"&&n.tagName==="INPUT"||e==="type"&&n.tagName==="TEXTAREA")return!1;if(e==="width"||e==="height"){const r=n.tagName;if(r==="IMG"||r==="VIDEO"||r==="CANVAS"||r==="SOURCE")return!1}return vf(e)&&Mt(t)?!1:e in n}function W_(n,e){const t=n._def.props;if(!t)return!1;const i=$n(e);return Array.isArray(t)?t.some(r=>$n(r)===i):Object.keys(t).some(r=>$n(r)===i)}const $_=["ctrl","shift","alt","meta"],X_={stop:n=>n.stopPropagation(),prevent:n=>n.preventDefault(),self:n=>n.target!==n.currentTarget,ctrl:n=>!n.ctrlKey,shift:n=>!n.shiftKey,alt:n=>!n.altKey,meta:n=>!n.metaKey,left:n=>"button"in n&&n.button!==0,middle:n=>"button"in n&&n.button!==1,right:n=>"button"in n&&n.button!==2,exact:(n,e)=>$_.some(t=>n[`${t}Key`]&&!e.includes(t))},q_=(n,e)=>{if(!n)return n;const t=n._withMods||(n._withMods={}),i=e.join(".");return t[i]||(t[i]=((r,...s)=>{for(let o=0;o<e.length;o++){const a=X_[e[o]];if(a&&a(r,e))return}return n(r,...s)}))},Y_=Rt({patchProp:V_},v_);let xf;function K_(){return xf||(xf=Zg(Y_))}const j_=((...n)=>{const e=K_().createApp(...n),{mount:t}=e;return e.mount=i=>{const r=J_(i);if(!r)return;const s=e._component;!qe(s)&&!s.render&&!s.template&&(s.template=r.innerHTML),r.nodeType===1&&(r.textContent="");const o=t(r,!1,Z_(r));return r instanceof Element&&(r.removeAttribute("v-cloak"),r.setAttribute("data-v-app","")),o},e});function Z_(n){if(n instanceof SVGElement)return"svg";if(typeof MathMLElement=="function"&&n instanceof MathMLElement)return"mathml"}function J_(n){return Mt(n)?document.querySelector(n):n}/*!
 * pinia v2.3.1
 * (c) 2025 Eduardo San Martin Morote
 * @license MIT
 */let np;const Ga=n=>np=n,ip=Symbol();function nc(n){return n&&typeof n=="object"&&Object.prototype.toString.call(n)==="[object Object]"&&typeof n.toJSON!="function"}var zs;(function(n){n.direct="direct",n.patchObject="patch object",n.patchFunction="patch function"})(zs||(zs={}));function Q_(){const n=jd(!0),e=n.run(()=>Oe({}));let t=[],i=[];const r=ou({install(s){Ga(r),r._a=s,s.provide(ip,r),s.config.globalProperties.$pinia=r,i.forEach(o=>t.push(o)),i=[]},use(s){return this._a?t.push(s):i.push(s),this},_p:t,_a:null,_e:n,_s:new Map,state:e});return r}const rp=()=>{};function yf(n,e,t,i=rp){n.push(e);const r=()=>{const s=n.indexOf(e);s>-1&&(n.splice(s,1),i())};return!t&&Qc()&&Zd(r),r}function Rr(n,...e){n.slice().forEach(t=>{t(...e)})}const ev=n=>n(),Mf=Symbol(),dl=Symbol();function ic(n,e){n instanceof Map&&e instanceof Map?e.forEach((t,i)=>n.set(i,t)):n instanceof Set&&e instanceof Set&&e.forEach(n.add,n);for(const t in e){if(!e.hasOwnProperty(t))continue;const i=e[t],r=n[t];nc(r)&&nc(i)&&n.hasOwnProperty(t)&&!St(i)&&!qn(i)?n[t]=ic(r,i):n[t]=i}return n}const tv=Symbol();function nv(n){return!nc(n)||!n.hasOwnProperty(tv)}const{assign:Ii}=Object;function iv(n){return!!(St(n)&&n.effect)}function rv(n,e,t,i){const{state:r,actions:s,getters:o}=e,a=t.state.value[n];let l;function c(){a||(t.state.value[n]=r?r():{});const u=Km(t.state.value[n]);return Ii(u,s,Object.keys(o||{}).reduce((f,h)=>(f[h]=ou(Fe(()=>{Ga(t);const m=t._s.get(n);return o[h].call(m,m)})),f),{}))}return l=sp(n,c,e,t,i,!0),l}function sp(n,e,t={},i,r,s){let o;const a=Ii({actions:{}},t),l={deep:!0};let c,u,f=[],h=[],m;const g=i.state.value[n];!s&&!g&&(i.state.value[n]={});let _;function p(L){let S;c=u=!1,typeof L=="function"?(L(i.state.value[n]),S={type:zs.patchFunction,storeId:n,events:m}):(ic(i.state.value[n],L),S={type:zs.patchObject,payload:L,storeId:n,events:m});const x=_=Symbol();yr().then(()=>{_===x&&(c=!0)}),u=!0,Rr(f,S,i.state.value[n])}const d=s?function(){const{state:S}=t,x=S?S():{};this.$patch(U=>{Ii(U,x)})}:rp;function M(){o.stop(),f=[],h=[],i._s.delete(n)}const y=(L,S="")=>{if(Mf in L)return L[dl]=S,L;const x=function(){Ga(i);const U=Array.from(arguments),w=[],I=[];function O(K){w.push(K)}function $(K){I.push(K)}Rr(h,{args:U,name:x[dl],store:D,after:O,onError:$});let k;try{k=L.apply(this&&this.$id===n?this:D,U)}catch(K){throw Rr(I,K),K}return k instanceof Promise?k.then(K=>(Rr(w,K),K)).catch(K=>(Rr(I,K),Promise.reject(K))):(Rr(w,k),k)};return x[Mf]=!0,x[dl]=S,x},E={_p:i,$id:n,$onAction:yf.bind(null,h),$patch:p,$reset:d,$subscribe(L,S={}){const x=yf(f,L,S.detached,()=>U()),U=o.run(()=>Ft(()=>i.state.value[n],w=>{(S.flush==="sync"?u:c)&&L({storeId:n,type:zs.direct,events:m},w)},Ii({},l,S)));return x},$dispose:M},D=Ua(E);i._s.set(n,D);const C=(i._a&&i._a.runWithContext||ev)(()=>i._e.run(()=>(o=jd()).run(()=>e({action:y}))));for(const L in C){const S=C[L];if(St(S)&&!iv(S)||qn(S))s||(g&&nv(S)&&(St(S)?S.value=g[L]:ic(S,g[L])),i.state.value[n][L]=S);else if(typeof S=="function"){const x=y(S,L);C[L]=x,a.actions[L]=S}}return Ii(D,C),Ii(et(D),C),Object.defineProperty(D,"$state",{get:()=>i.state.value[n],set:L=>{p(S=>{Ii(S,L)})}}),i._p.forEach(L=>{Ii(D,o.run(()=>L({store:D,app:i._a,pinia:i,options:a})))}),g&&s&&t.hydrate&&t.hydrate(D.$state,g),c=!0,u=!0,D}/*! #__NO_SIDE_EFFECTS__ */function sv(n,e,t){let i,r;const s=typeof e=="function";i=n,r=s?t:e;function o(a,l){const c=lg();return a=a||(c?Ns(ip,null):null),a&&Ga(a),a=np,a._s.has(i)||(s?sp(i,e,r,a):rv(i,r,a)),a._s.get(i)}return o.$id=i,o}const Ct={dust:{start:3,perTurn:2,max:8},hand:{max:5},score:{sameHueMultiplier:2,displayScale:2,floor:0},seal:{turns:2},particles:{burstPerPlace:28,maxAlive:240,lifetimeMs:780},shaders:{flowSpeed:.7},tween:{flipMs:420,placeMs:320},ai:{lookaheadSamples:8,simTopK:5,simNoise:.35,taskWeight:3}};function ov(n){const e=[];for(let t=0;t<n;t+=1){const i=[];for(let r=0;r<n;r+=1)i.push({star:null,sealedUntilPlayerTurn:0});e.push(i)}return e}function op(n,e,t){return e>=0&&t>=0&&e<n.size&&t<n.size}function Nn(n,e,t){var r;if(!op(n,e,t))return null;const i=n.board[e];return i&&(r=i[t])!=null?r:null}function av(n,e,t){const i=Nn(n,e,t);return i!==null&&n.turn<i.sealedUntilPlayerTurn}function rc(n,e,t){const i=Nn(n,e,t);return i!==null&&i.star===null&&!av(n,e,t)}function vt(n,e,t){const i=Nn(n,e,t);return i===null?null:i.star}function lv(n,e,t){return[{row:e-1,col:t},{row:e,col:t+1},{row:e+1,col:t},{row:e,col:t-1}].filter(r=>op(n,r.row,r.col))}function ap(n){const e=[];for(let t=0;t<n.size;t+=1)for(let i=0;i<n.size;i+=1)e.push({row:t,col:i});return e}function lp(n,e){const t=Nn(n,e.row,e.col);t!==null&&(t.star=e)}function cv(n,e,t){const i=Nn(n,e,t);if(i===null||i.star===null)return null;const r=i.star;return i.star=null,r}function uv(n,e,t){const i=Nn(n,e,t);i!==null&&(i.sealedUntilPlayerTurn=n.turn+Ct.seal.turns)}const fv=[{kind:"star",id:"s-dawn-a",name:"曦光·启明",hue:"dawn",lum:2,ports:{up:!0,right:!0,down:!0,left:!1},desc:"三向接口，适合做主轴。可花 2 星尘激活被动「延展」。",passive:"extendReach",passiveCost:2},{kind:"star",id:"s-dawn-b",name:"曦光·折辉",hue:"dawn",lum:1,ports:{up:!1,right:!0,down:!0,left:!1},desc:"低费连接点。"},{kind:"star",id:"s-dawn-c",name:"曦光·穹顶",hue:"dawn",lum:3,ports:{up:!0,right:!1,down:!0,left:!0},desc:"高光度三向枢纽。"},{kind:"star",id:"s-dawn-d",name:"曦光·侧向",hue:"dawn",lum:2,ports:{up:!0,right:!1,down:!1,left:!0},desc:"沿横向延展。"},{kind:"star",id:"s-dawn-e",name:"曦光·双生",hue:"dawn",lum:1,ports:{up:!1,right:!0,down:!1,left:!0},desc:"便宜的横向桥。"},{kind:"star",id:"s-tide-a",name:"潮汐·回流",hue:"tide",lum:2,ports:{up:!1,right:!0,down:!0,left:!0},desc:"三向接口，适合做环。可花 2 星尘激活被动「连抽」。",passive:"linkDraw",passiveCost:2},{kind:"star",id:"s-tide-b",name:"潮汐·涌动",hue:"tide",lum:1,ports:{up:!0,right:!1,down:!0,left:!1},desc:"纵向连接。"},{kind:"star",id:"s-tide-c",name:"潮汐·深蓝",hue:"tide",lum:3,ports:{up:!1,right:!0,down:!0,left:!0},desc:"高光度三向星。"},{kind:"star",id:"s-tide-d",name:"潮汐·斜坡",hue:"tide",lum:2,ports:{up:!0,right:!0,down:!1,left:!1},desc:"向右上延伸。"},{kind:"star",id:"s-tide-e",name:"潮汐·余波",hue:"tide",lum:1,ports:{up:!1,right:!1,down:!0,left:!0},desc:"低费角落星。"},{kind:"star",id:"s-shade-a",name:"幽影·斜切",hue:"shade",lum:3,ports:{up:!0,right:!0,down:!1,left:!1},desc:"高光度拐角。"},{kind:"star",id:"s-shade-b",name:"幽影·夜幕",hue:"shade",lum:2,ports:{up:!0,right:!1,down:!0,left:!0},desc:"三向接口。"},{kind:"star",id:"s-shade-c",name:"幽影·回响",hue:"shade",lum:1,ports:{up:!1,right:!0,down:!1,left:!0},desc:"横向串联。"},{kind:"star",id:"s-shade-void",name:"幽影·孤星",hue:"shade",lum:1,ports:{up:!1,right:!1,down:!1,left:!1},desc:"四面闭合，仅用于占位与任务凑数。"}],dv=[{kind:"spell",id:"sp-refract-a",name:"折射",spell:"refract",cost:2,desc:"将一枚己方星的色相改为另一种。"},{kind:"spell",id:"sp-pull-a",name:"牵引",spell:"pull",cost:2,desc:"将一枚己方星滑到相邻空格，立即结算收益。"},{kind:"spell",id:"sp-flare-a",name:"辉耀",spell:"flare",cost:3,desc:"己方星光度 +1（上限 3）。"},{kind:"spell",id:"sp-seal-a",name:"封锁",spell:"seal",cost:3,desc:"封锁空格 2 个玩家回合，双方均不可用。"},{kind:"spell",id:"sp-bridge-a",name:"星桥",spell:"bridge",cost:4,desc:"开启己方星的一条闭合接口。"},{kind:"spell",id:"sp-refract-b",name:"折射·回流",spell:"refract",cost:2,desc:"将一枚己方星的色相改为另一种（第二张）。"},{kind:"spell",id:"sp-extend-a",name:"延伸星轨",spell:"extend",cost:2,desc:"开启一枚己方星的一条闭合接口，延展连通。"},{kind:"spell",id:"sp-gravity-a",name:"引力加成",spell:"gravity",cost:3,desc:"一枚己方星所在的 ≥2 连通块，全体光度 +1（上限 3）。"},{kind:"spell",id:"sp-cut-a",name:"断轨",spell:"cut",cost:3,desc:"关闭一枚敌方星的一条接口，切断其连线（纯干扰，不掉分）。"},{kind:"spell",id:"sp-draw-a",name:"连通抽牌",spell:"draw",cost:2,desc:"指定一枚处于 ≥2 连通块的己方星，抽 1 张牌。"}],cp=[...fv,...dv],hv=new Map(cp.map(n=>[n.id,n]));function Gt(n){var e;return(e=hv.get(n))!=null?e:null}const _i=["up","right","down","left"],us={up:{row:-1,col:0},right:{row:0,col:1},down:{row:1,col:0},left:{row:0,col:-1}},pv={up:"down",right:"left",down:"up",left:"right"};function up(n,e,t){return n.faction===e.faction&&n.ports[t]&&e.ports[pv[t]]}function or(n,e,t,i){const r=us[i],s=vt(n,e+r.row,t+r.col),o=vt(n,e,t);return s===null||o===null?null:up(o,s,i)?s:null}function $i(n,e,t){const i=vt(n,e,t);if(i===null)return[];const r=i.faction,s=new Set,o=[],a=[{row:e,col:t}];for(;a.length>0;){const l=a.shift(),c=vt(n,l.row,l.col);if(!(c===null||c.faction!==r||s.has(c.uid))){s.add(c.uid),o.push(c);for(const u of _i){const f=us[u],h=l.row+f.row,m=l.col+f.col,g=vt(n,h,m);g===null||g.faction!==r||s.has(g.uid)||up(c,g,u)&&a.push({row:h,col:m})}}}return o}function Fi(n,e){const t=new Set,i=[];for(let r=0;r<n.size;r+=1)for(let s=0;s<n.size;s+=1){const o=vt(n,r,s);if(o===null||o.faction!==e||t.has(o.uid))continue;const a=$i(n,r,s);a.forEach(l=>t.add(l.uid)),i.push(a)}return i}function mv(n){const e=n.length;if(e===0)return 0;let t=0;for(const s of n)t+=s.lum;const i=n[0],r=e>1&&n.every(s=>s.hue===i.hue);return t*(e+1)*(r?Ct.score.sameHueMultiplier:1)}function gv(n){return n.map(e=>e.uid).sort().join("|")}function _v(n,e){const t=new Map;for(const i of e){const r=`${i.row},${i.col}`;t.set(r,i);for(const s of lv(n,i.row,i.col))t.set(`${s.row},${s.col}`,s)}return Array.from(t.values())}function sc(n){let e=n.seed+n.rngCursor>>>0|0;e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,n.rngCursor=n.rngCursor+1>>>0,((t^t>>>14)>>>0)/4294967296}function fu(n,e,t){return t<e?e:e+Math.floor(sc(n)*(t-e+1))}function du(n,e){const t=n.slice();for(let i=t.length-1;i>0;i-=1){const r=fu(e,0,i),s=t[i];t[i]=t[r],t[r]=s}return t}function Sf(n,e){return n[fu(e,0,n.length-1)]}function vv(n,e){const t=[];for(const i of ap(n)){const r=vt(n,i.row,i.col);r!==null&&r.faction===e&&t.push(r)}return t}function xv(n,e,t,i){const r=vt(n,e,t),s=vt(n,e+1,t),o=vt(n,e,t+1),a=vt(n,e+1,t+1);return r!==null&&s!==null&&o!==null&&a!==null&&r.faction===i&&s.faction===i&&o.faction===i&&a.faction===i}const fp=[{id:"line3",title:"同色三连",detail:"3 枚同色星沿直线直接连通",check:(n,e)=>{for(const t of Fi(n,e))for(const i of t)for(const r of["right","down"]){const s=or(n,i.row,i.col,r);if(s===null||s.hue!==i.hue)continue;const o=us[r],a=or(n,s.row+o.row,s.col+o.col,r);if(a!==null&&a.hue===i.hue)return!0}return!1}},{id:"square4",title:"四星回环",detail:"2×2 四格同阵营且处于同一连通块",check:(n,e)=>{for(let t=0;t<n.size-1;t+=1)for(let i=0;i<n.size-1;i+=1){if(!xv(n,t,i,e))continue;const r=$i(n,t,i),s=new Set(r.map(a=>a.uid));if([vt(n,t,i),vt(n,t+1,i),vt(n,t,i+1),vt(n,t+1,i+1)].every(a=>a!==null&&s.has(a.uid)))return!0}return!1}},{id:"hub",title:"枢纽",detail:"一枚星同时连通上下左右四枚己方星",check:(n,e)=>{for(const t of vv(n,e)){const i=or(n,t.row,t.col,"up"),r=or(n,t.row,t.col,"right"),s=or(n,t.row,t.col,"down"),o=or(n,t.row,t.col,"left");if(i!==null&&r!==null&&s!==null&&o!==null)return!0}return!1}},{id:"bright",title:"高光星座",detail:"单个连通块光度总和 ≥ 8",check:(n,e)=>Fi(n,e).some(t=>t.reduce((i,r)=>i+r.lum,0)>=8)},{id:"pure",title:"纯粹之心",detail:"4 枚以上同色星处于同一连通块",check:(n,e)=>Fi(n,e).some(t=>{if(t.length<4)return!1;const i=t[0];return t.every(r=>r.hue===i.hue)})},{id:"chain5",title:"长链",detail:"单个连通块包含 5 枚以上星卡",check:(n,e)=>Fi(n,e).some(t=>t.length>=5)},{id:"twins",title:"双生",detail:"同时存在两个大小 ≥ 3 的独立连通块",check:(n,e)=>Fi(n,e).filter(t=>t.length>=3).length>=2},{id:"edge",title:"边缘之光",detail:"一个 ≥3 的连通块中至少有一枚星位于棋盘边缘",check:(n,e)=>Fi(n,e).some(t=>t.length>=3&&t.some(i=>i.row===0||i.col===0||i.row===n.size-1||i.col===n.size-1))}];function dp(n){var e;return(e=fp.find(t=>t.id===n))!=null?e:null}function Ef(n,e,t){const i=fp.map(r=>r.id);return du(i,n).slice(0,t)}function Zs(n,e){const t=n[e],i=[];for(const r of t.tasks){if(t.completed.includes(r))continue;const s=dp(r);s!==null&&s.check(n,e)&&(t.completed.push(r),i.push(r))}return i}const hp=["dawn","tide","shade"];function Ot(n,e){return n[e]}function Ti(n,e,t){var i;return(i=Ot(n,e).hand.find(r=>r.uid===t))!=null?i:null}function ro(n,e){return n.phase===e}function zi(n,e,t,i,r){n.log.push({turn:n.turn,faction:e,type:t,detail:i,delta2:r})}function hu(n,e,t){const i=new Map;for(const r of t){const s=Nn(n,r.row,r.col);if(s===null||s.star===null||s.star.faction!==e)continue;const o=$i(n,r.row,r.col);i.set(gv(o),o)}return i}function bf(n){let e=0;return n.forEach(t=>{e+=mv(t)}),e}function pp(n,e,t,i){const r=hu(n,e,i),s=bf(r)-bf(t),o=Ot(n,e),a=Math.max(Ct.score.floor,o.resonance2+s),l=a-o.resonance2;return o.resonance2=a,l}function so(n,e){var i;const t=Ot(n,e);if(t.deck.length===0){if(t.discard.length===0)return null;t.deck=du(t.discard,n),t.discard=[]}return(i=t.deck.pop())!=null?i:null}function oc(n,e){const t=Ot(n,e);for(;t.hand.length<Ct.hand.max;){const i=so(n,e);if(i===null)break;t.hand.push(i)}}function Wa(n,e,t){const i=Ot(n,e),r=i.hand.findIndex(o=>o.uid===t),s=i.hand[r];return i.hand.splice(r,1),i.discard.push(s),s}function Mr(n,e,t,i,r){if(!ro(n,e)||n.mainUsed)return!1;const s=Ti(n,e,t);if(s===null)return!1;const o=Gt(s.defId);return o===null||o.kind!=="star"||Ot(n,e).dust<o.lum?!1:rc(n,i,r)}function Js(n,e,t,i,r){if(!Mr(n,e,t,i,r))return{ok:!1,reason:"无法放置：检查星尘、手牌与目标格",delta2:0};const s=Ti(n,e,t),o=Gt(s.defId);if(o===null||o.kind!=="star")return{ok:!1,reason:"卡牌定义缺失",delta2:0};const a=hu(n,e,[{row:i,col:r}]);Wa(n,e,t),Ot(n,e).dust-=o.lum;const l=o.passive!==void 0&&s.passiveActive===!0,c={uid:s.uid,defId:s.defId,faction:e,row:i,col:r,hue:o.hue,lum:o.lum,ports:{...o.ports},passiveActive:l};lp(n,c);const u=pp(n,e,a,[{row:i,col:r}]);if(n.mainUsed=!0,Zs(n,e),zi(n,e,"place",`放置 ${o.name} 于 (${i+1},${r+1})`,u),l){if(o.passive==="extendReach"){for(const f of _i)if(!c.ports[f]){c.ports[f]=!0;break}zi(n,e,"spell",`被动·延展：${o.name} 开启一条接口`,0)}else if(o.passive==="linkDraw"&&$i(n,i,r).length>=2){const f=so(n,e);f!==null&&Ot(n,e).hand.push(f),zi(n,e,"spell",`被动·连抽：${o.name} 连通成型，抽 1 张`,0)}}return $a(n),{ok:!0,reason:"",delta2:u}}function yv(n,e){return n.row===e.row&&n.col===e.col&&n.edge===e.edge&&n.hue===e.hue}function yi(n,e,t){var l;const i=Ti(n,e,t);if(i===null)return[];const r=Gt(i.defId);if(r===null||r.kind!=="spell")return[];const s=[],o=[],a=[];for(let c=0;c<n.size;c+=1)for(let u=0;u<n.size;u+=1){const f=(l=Nn(n,c,u))==null?void 0:l.star;f!=null&&(f.faction===e?o.push({star:f,coord:{row:c,col:u}}):a.push({star:f,coord:{row:c,col:u}}))}if(r.spell==="seal")for(let c=0;c<n.size;c+=1)for(let u=0;u<n.size;u+=1)rc(n,c,u)&&s.push({row:c,col:u});else if(r.spell==="flare")for(const c of o)c.star.lum<3&&s.push({row:c.coord.row,col:c.coord.col});else if(r.spell==="bridge")for(const c of o)for(const u of _i)c.star.ports[u]||s.push({row:c.coord.row,col:c.coord.col,edge:u});else if(r.spell==="pull")for(const c of o)for(const u of _i){const f=us[u],h=c.coord.row+f.row,m=c.coord.col+f.col;rc(n,h,m)&&s.push({row:c.coord.row,col:c.coord.col,edge:u})}else if(r.spell==="refract")for(const c of o)for(const u of hp)u!==c.star.hue&&s.push({row:c.coord.row,col:c.coord.col,hue:u});else if(r.spell==="extend")for(const c of o)for(const u of _i)c.star.ports[u]||s.push({row:c.coord.row,col:c.coord.col,edge:u});else if(r.spell==="gravity")for(const c of o)c.star.lum<3&&s.push({row:c.coord.row,col:c.coord.col});else if(r.spell==="cut")for(const c of a)for(const u of _i)c.star.ports[u]&&s.push({row:c.coord.row,col:c.coord.col,edge:u});else if(r.spell==="draw")for(const c of o)$i(n,c.coord.row,c.coord.col).length>=2&&s.push({row:c.coord.row,col:c.coord.col});return s}function Qs(n,e,t,i){if(!ro(n,e)||n.spellUsed)return!1;const r=Ti(n,e,t);if(r===null)return!1;const s=Gt(r.defId);return s===null||s.kind!=="spell"||Ot(n,e).dust<s.cost?!1:yi(n,e,t).some(o=>yv(o,i))}function _a(n,e,t,i){if(!Qs(n,e,t,i))return{ok:!1,reason:"星术无合法目标或星尘不足",delta2:0};const r=Ti(n,e,t),s=Gt(r.defId);if(s===null||s.kind!=="spell")return{ok:!1,reason:"卡牌定义缺失",delta2:0};const o={row:i.row,col:i.col},a=s.spell==="seal"||s.spell==="cut"?new Map:hu(n,e,[o]);Wa(n,e,t),Ot(n,e).dust-=s.cost,n.spellUsed=!0;let l=[o],c="";if(s.spell==="flare"){const f=vt(n,o.row,o.col);if(f===null)return{ok:!1,reason:"目标星卡不存在",delta2:0};f.lum=Math.min(3,f.lum+1),c=`辉耀：光度提升至 ${f.lum}`}else if(s.spell==="bridge"){const f=vt(n,o.row,o.col);if(f===null||i.edge===void 0)return{ok:!1,reason:"目标星卡不存在",delta2:0};f.ports[i.edge]=!0,c=`星桥：开启 ${i.edge} 接口`}else if(s.spell==="refract"){const f=vt(n,o.row,o.col);if(f===null||i.hue===void 0)return{ok:!1,reason:"目标星卡不存在",delta2:0};f.hue=i.hue,c=`折射：色相改为 ${i.hue}`}else if(s.spell==="pull"){if(vt(n,o.row,o.col)===null||i.edge===void 0)return{ok:!1,reason:"目标星卡不存在",delta2:0};const h=us[i.edge],m={row:o.row+h.row,col:o.col+h.col},g=cv(n,o.row,o.col);if(g===null)return{ok:!1,reason:"目标星卡不存在",delta2:0};const _={uid:g.uid,defId:g.defId,faction:g.faction,row:m.row,col:m.col,hue:g.hue,lum:g.lum,ports:{...g.ports}};lp(n,_),l=_v(n,[m,o]),c=`牵引：移动至 (${m.row+1},${m.col+1})`}else if(s.spell==="seal")uv(n,o.row,o.col),c=`封锁：(${o.row+1},${o.col+1}) 封印 ${Ct.seal.turns} 回合`;else if(s.spell==="extend"){const f=vt(n,o.row,o.col);if(f===null||i.edge===void 0)return{ok:!1,reason:"目标星卡不存在",delta2:0};f.ports[i.edge]=!0,c=`延伸星轨：开启 ${i.edge} 接口`}else if(s.spell==="gravity"){if(vt(n,o.row,o.col)===null)return{ok:!1,reason:"目标星卡不存在",delta2:0};const h=$i(n,o.row,o.col);if(h.length<2)return{ok:!1,reason:"引力加成需作用于 ≥2 的连通块",delta2:0};for(const m of h)m.lum=Math.min(3,m.lum+1);l=h.map(m=>({row:m.row,col:m.col})),c=`引力加成：${h.length} 枚星光度 +1`}else if(s.spell==="cut"){const f=vt(n,o.row,o.col);if(f===null||i.edge===void 0||f.faction===e)return{ok:!1,reason:"切断只能作用于敌方星的接口",delta2:0};f.ports[i.edge]=!1,c=`切断：敌方 ${i.edge} 接口关闭`}else if(s.spell==="draw"){if(vt(n,o.row,o.col)===null)return{ok:!1,reason:"目标星卡不存在",delta2:0};if($i(n,o.row,o.col).length<2)return{ok:!1,reason:"连通块不足 2 枚，无法抽牌",delta2:0};const h=so(n,e);h!==null&&Ot(n,e).hand.push(h),c=`连通抽牌：抽取 1 张${h===null?"（牌库空）":""}`}const u=s.spell==="seal"||s.spell==="cut"?0:pp(n,e,a,l);return Zs(n,e),zi(n,e,"spell",c,u),$a(n),{ok:!0,reason:"",delta2:u}}function va(n,e,t){if(!ro(n,e)||n.swapUsed||Ti(n,e,t)===null)return!1;const i=Ot(n,e);return i.deck.length+i.discard.length>1}function Tf(n,e,t){var s;if(!va(n,e,t))return{ok:!1,reason:"本回合已弃抽，或牌库无可抽牌",delta2:0};const i=Wa(n,e,t),r=so(n,e);return r!==null&&Ot(n,e).hand.push(r),n.swapUsed=!0,zi(n,e,"swap",`弃抽：${i.uid} → ${(s=r==null?void 0:r.uid)!=null?s:"无"}`,0),{ok:!0,reason:"",delta2:0}}function pu(n,e,t){if(!ro(n,e)||Ti(n,e,t)===null)return!1;const i=Ot(n,e);return i.dust>=1&&i.deck.length+i.discard.length>1}function Mv(n,e,t){var s;if(!pu(n,e,t))return{ok:!1,reason:"星尘不足 1 或牌库无可抽牌",delta2:0};const i=Wa(n,e,t);Ot(n,e).dust-=1;const r=so(n,e);return r!==null&&Ot(n,e).hand.push(r),zi(n,e,"swap",`星尘换牌：${i.uid} → ${(s=r==null?void 0:r.uid)!=null?s:"无"}（耗 1 星尘）`,0),{ok:!0,reason:"",delta2:0}}function xa(n,e,t){var s;if(!ro(n,e))return!1;const i=Ti(n,e,t);if(i===null||i.passiveActive===!0)return!1;const r=Gt(i.defId);return r===null||r.kind!=="star"||r.passive===void 0?!1:Ot(n,e).dust>=((s=r.passiveCost)!=null?s:2)}function Sv(n,e,t){var o,a;if(!xa(n,e,t))return{ok:!1,reason:"该卡无被动、已激活，或星尘不足",delta2:0};const i=Ti(n,e,t),r=Gt(i.defId),s=r!==null&&r.kind==="star"&&(o=r.passiveCost)!=null?o:2;return i.passiveActive=!0,Ot(n,e).dust-=s,zi(n,e,"spell",`激活被动：${(a=r==null?void 0:r.name)!=null?a:"星卡"}（耗 ${s} 星尘）`,0),{ok:!0,reason:"",delta2:0}}function mu(n,e,t=!0){n.phase=e,n.mainUsed=!1,n.spellUsed=!1,n.swapUsed=!1;const i=Ot(n,e);t&&(i.dust=Math.min(Ct.dust.max,i.dust+Ct.dust.perTurn)),oc(n,e),Zs(n,e),$a(n)}function $a(n){n.phase!=="over"&&(n.player.completed.length>=n.taskCount?(n.phase="over",n.winner="player",n.reason="完成全部星契任务"):n.ai.completed.length>=n.taskCount&&(n.phase="over",n.winner="ai",n.reason="对手率先完成星契任务"))}function Ev(n){var s,o;const e=[];for(let a=0;a<n.size;a+=1)for(let l=0;l<n.size;l+=1)((s=Nn(n,a,l))==null?void 0:s.star)!==null&&e.push({row:a,col:l});if(e.length===0)return;const t=Sf(e,n),i=(o=Nn(n,t.row,t.col))==null?void 0:o.star;if(i==null)return;const r=hp.filter(a=>a!==i.hue);i.hue=Sf(r,n),zi(n,"player","storm",`星尘暴改写了 (${t.row+1},${t.col+1}) 的色相`,0),Zs(n,"player"),Zs(n,"ai"),$a(n)}function bv(n){if(n.phase!=="over"){if(n.turn+=1,n.turn>n.turnLimit){Tv(n);return}mu(n,"player"),n.stormEvery>0&&(n.turn-1)%n.stormEvery===0&&Ev(n)}}function Tv(n){if(n.phase==="over")return;const e=n.player,t=n.ai;e.resonance2>t.resonance2?(n.winner="player",n.reason="共鸣值领先"):e.resonance2<t.resonance2?(n.winner="ai",n.reason="共鸣值落后"):e.completed.length>t.completed.length?(n.winner="player",n.reason="同分，完成任务数领先"):e.completed.length<t.completed.length?(n.winner="ai",n.reason="同分，完成任务数落后"):(n.winner="draw",n.reason="共鸣值与任务数完全相同"),n.phase="over"}function fs(n){const e=JSON.stringify(n);return JSON.parse(e)}function mp(n,e,t){return(e[t].completed.length-n[t].completed.length)*Ct.ai.taskWeight*4}function ts(n,e){const t=n[e],i=[];for(const r of t.hand){const s=Gt(r.defId);if(!(s===null||s.kind!=="star"||s.lum>t.dust))for(const o of ap(n)){if(!Mr(n,e,r.uid,o.row,o.col))continue;const a=fs(n),l=Js(a,e,r.uid,o.row,o.col);l.ok&&i.push({uid:r.uid,coord:o,score:l.delta2+mp(n,a,e)})}}return i.sort((r,s)=>s.score-r.score)}function oo(n,e){const t=n[e];let i=null;for(const r of t.hand){const s=Gt(r.defId);if(!(s===null||s.kind!=="spell"||s.cost>t.dust))for(const o of yi(n,e,r.uid)){if(!Qs(n,e,r.uid,o))continue;const a=fs(n),l=_a(a,e,r.uid,o);if(!l.ok)continue;const c=l.delta2+mp(n,a,e);(i===null||c>i.score)&&(i={uid:r.uid,target:o,score:c})}}return i}function ao(n,e){const t=n[e];for(const i of t.hand)if(va(n,e,i.uid))return i.uid;return null}function wv(n,e){var s,o,a,l,c;const t=(s=ts(n,e)[0])!=null?s:null,i=oo(n,e),r=t===null&&i===null?ao(n,e):null;return{placeUid:(o=t==null?void 0:t.uid)!=null?o:null,placeCoord:(a=t==null?void 0:t.coord)!=null?a:null,spellUid:(l=i==null?void 0:i.uid)!=null?l:null,spellTarget:(c=i==null?void 0:i.target)!=null?c:null,swapUid:r}}function gp(n,e){var a,l,c;const t=ts(n,e).slice(0,Ct.ai.lookaheadSamples);let i=null;for(const u of t){const f=fs(n);if(!Js(f,e,u.uid,u.coord.row,u.coord.col).ok)continue;const m="player";mu(f,m,!0);const g=ts(f,m)[0],_=g===void 0?0:g.score,p=u.score-_*.5;(i===null||p>i.net)&&(i={uid:u.uid,coord:u.coord,net:p})}const r=i===null?null:i,s=oo(n,e),o=r===null&&s===null?ao(n,e):null;return{placeUid:(a=r==null?void 0:r.uid)!=null?a:null,placeCoord:r===null?null:{row:r.coord.row,col:r.coord.col},spellUid:(l=s==null?void 0:s.uid)!=null?l:null,spellTarget:(c=s==null?void 0:s.target)!=null?c:null,swapUid:o}}function Av(n,e){var o,a,l,c,u,f,h;const t=ts(n,e).slice(0,Ct.ai.simTopK);let i=(o=t[0])!=null?o:null;if(t.length>1){const m=t.map(p=>Math.max(.5,p.score+Ct.ai.taskWeight)),g=m.reduce((p,d)=>p+d,0);let _=sc(n)*g;i=(a=t[t.length-1])!=null?a:null;for(let p=0;p<t.length;p+=1)if(_-=m[p],_<=0){i=(l=t[p])!=null?l:null;break}sc(n)<Ct.ai.simNoise&&(i=(c=t[fu(n,0,t.length-1)])!=null?c:null)}const r=oo(n,e),s=i===null&&r===null?ao(n,e):null;return{placeUid:(u=i==null?void 0:i.uid)!=null?u:null,placeCoord:i===null?null:{row:i.coord.row,col:i.coord.col},spellUid:(f=r==null?void 0:r.uid)!=null?f:null,spellTarget:(h=r==null?void 0:r.target)!=null?h:null,swapUid:s}}function Cv(n,e){return gp(n,e)}function Rv(n,e){var a,l,c,u,f,h;const r=(l=(a=ts(n,e).map(m=>{var _,p;let g=0;for(const[d,M]of[[-1,0],[1,0],[0,-1],[0,1]]){const y=(_=n.board[m.coord.row+d])==null?void 0:_[m.coord.col+M];((p=y==null?void 0:y.star)==null?void 0:p.faction)===e&&(g+=1)}return{candidate:m,score:m.score+g*6}}).sort((m,g)=>g.score-m.score)[0])==null?void 0:a.candidate)!=null?l:null,s=oo(n,e),o=r===null&&s===null?ao(n,e):null;return{placeUid:(c=r==null?void 0:r.uid)!=null?c:null,placeCoord:(u=r==null?void 0:r.coord)!=null?u:null,spellUid:(f=s==null?void 0:s.uid)!=null?f:null,spellTarget:(h=s==null?void 0:s.target)!=null?h:null,swapUid:o}}function Pv(n,e){var c,u,f,h,m;const t=n[e];let i=null,r=-1;for(const g of t.hand){const _=Gt(g.defId);if(!(_===null||_.kind!=="spell"||_.cost>t.dust)&&!(_.spell!=="cut"&&_.spell!=="seal"&&_.spell!=="pull"))for(const p of yi(n,e,g.uid)){if(!Qs(n,e,g.uid,p))continue;const d=_.spell==="cut"?3:_.spell==="seal"?2:1;d>r&&(r=d,i={uid:g.uid,target:p})}}let s=null,o=null;if(i!==null){const g=fs(n);_a(g,e,i.uid,i.target).ok&&(s=i.uid,o=i.target)}if(s===null){const g=oo(n,e);s=(c=g==null?void 0:g.uid)!=null?c:null,o=(u=g==null?void 0:g.target)!=null?u:null}const a=(f=ts(n,e)[0])!=null?f:null,l=a===null&&s===null?ao(n,e):null;return{placeUid:(h=a==null?void 0:a.uid)!=null?h:null,placeCoord:(m=a==null?void 0:a.coord)!=null?m:null,spellUid:s,spellTarget:o,swapUid:l}}const Bi=[{id:"level-1",name:"观星初阶",size:4,aiKind:"defensive",turnLimit:12,taskCount:2,initialSeals:[],stormEvery:0,desc:"4×4 教学星盘，保守型 AI（一步预判，稳中求进）。先完成 2 个星契即可获胜。"},{id:"level-2",name:"潮汐回廊",size:5,aiKind:"aggressive",turnLimit:16,taskCount:3,initialSeals:[{row:1,col:1},{row:3,col:3}],stormEvery:0,desc:"5×5 星盘，两处封锁格，抢连通型 AI（贴块扩张）。"},{id:"level-3",name:"日蚀之境",size:5,aiKind:"disruptor",turnLimit:14,taskCount:3,initialSeals:[],stormEvery:3,desc:"每 3 个玩家回合触发星尘暴；干扰型 AI 会优先断轨、封锁与牵引。"}];function _p(n){var e;return(e=Bi.find(t=>t.id===n))!=null?e:null}function wf(n){return{faction:n,dust:Ct.dust.start,deck:[],hand:[],discard:[],resonance2:Ct.score.floor,tasks:[],completed:[]}}function Af(n,e){const t=cp.map(i=>({uid:`${n}-${i.id}`,defId:i.id}));return du(t,e)}function Lv(n,e){var s;const t=(s=_p(n))!=null?s:Bi[0],r={seed:Date.now()>>>0,rngCursor:0,levelId:t.id,size:t.size,taskCount:t.taskCount,turnLimit:t.turnLimit,stormEvery:t.stormEvery,board:ov(t.size),player:wf("player"),ai:wf("ai"),turn:1,phase:"player",mainUsed:!1,spellUsed:!1,swapUsed:!1,winner:null,reason:"",log:[]};r.player.tasks=Ef(r,"player",t.taskCount),r.ai.tasks=Ef(r,"ai",t.taskCount),r.player.deck=Af("player",r),r.ai.deck=Af("ai",r),oc(r,"player"),oc(r,"ai");for(const o of t.initialSeals){const a=r.board[o.row],l=a==null?void 0:a[o.col];l!==void 0&&(l.sealedUntilPlayerTurn=r.turn+Ct.seal.turns)}return r}function Cf(n){const e=n/Ct.score.displayScale;return Number.isInteger(e)?String(e):e.toFixed(1)}const gu="star-pact.save.v1",vp="star-pact.progress.v1",xp="star-pact.settings.v1",_u="star-pact.tutorial.v1",yp=1;function Xa(n){try{const e=localStorage.getItem(n);return e===null?null:JSON.parse(e)}catch{return null}}function qa(n,e){try{localStorage.setItem(n,JSON.stringify(e))}catch{}}function Dv(n){const e={version:yp,state:n,savedAt:Date.now()};qa(gu,e)}function vu(){const n=Xa(gu);if(n===null||n.version!==yp)return null;const e=n.state;return e===null||typeof e!="object"||!Array.isArray(e.board)||e.player===void 0||e.ai===void 0?null:e}function Uv(){return vu()!==null}function Iv(){try{localStorage.removeItem(gu)}catch{}}function Nv(){return{unlocked:["level-1"],best:{}}}function Fv(){const n=Xa(vp);return n===null||!Array.isArray(n.unlocked)?Nv():(n.unlocked.includes("level-1")||n.unlocked.push("level-1"),(n.best===null||typeof n.best!="object")&&(n.best={}),n)}function Rf(n){qa(vp,n)}function Ov(){return{quality:"high",sound:!0}}function Pf(){const n=Xa(xp);return n===null?Ov():{quality:n.quality==="low"?"low":"high",sound:n.sound!==!1}}function Lf(n){qa(xp,n)}function Bv(){var n;return((n=Xa(_u))==null?void 0:n.done)===!0}function kv(){qa(_u,{done:!0})}function Df(){try{localStorage.removeItem(_u)}catch{}}function Ms(n){return n.phase}const Nt=sv("game",()=>{const n=Oe("menu"),e=Oe(null),t=Oe(null),i=Oe(null),r=Oe(""),s=Oe(!1),o=Oe(!1),a=Oe(0),l=Oe(Fv()),c=Oe(Pf()),u=Oe(Bv()),f=Oe(!1),h=Oe(0),m=Fe(()=>e.value===null?null:_p(e.value.levelId)),g=Fe(()=>e.value===null?"0":Cf(e.value.player.resonance2)),_=Fe(()=>e.value===null?"0":Cf(e.value.ai.resonance2)),p=Fe(()=>Uv());function d(V){n.value=V,r.value=""}function M(){c.value=Pf()}function y(){e.value!==null&&Dv(e.value)}function E(V){if(!l.value.unlocked.includes(V)){r.value="该关卡尚未解锁";return}e.value=Lv(V),t.value=null,i.value=null,o.value=!1,a.value=0,r.value="玩家回合：放置一枚星卡，或先施展星术。",y(),n.value="game"}function D(){const V=vu();if(V===null){r.value="没有可读取的存档";return}e.value=V,t.value=null,i.value=null,o.value=V.phase==="over",r.value="已读取本地存档。",n.value="game"}function P(V){const ce=e.value;if(ce===null||ce.phase!=="player")return;const H=ce.player.hand.find(ue=>ue.uid===V);if(H===void 0)return;const J=Gt(H.defId);if(J!==null)if(J.kind==="spell"){if(yi(ce,"player",V).length===0){r.value=`${J.name} 当前没有合法目标，不可打出。`;return}t.value=null,i.value=V,r.value=`已选择 ${J.name}：点击星盘上的目标，或从右侧目标列表选择。`}else t.value=V,i.value=null,r.value=`已选择 ${J.name}：点击空格放置。`}function C(V,ce){return V.ok?(a.value=V.delta2,r.value=ce,!0):(r.value=V.reason,!1)}function L(V){var me,R,F;const ce=e.value,H=i.value;if(ce===null||H===null||ce.phase!=="player")return;if(!Qs(ce,"player",H,V)){r.value="该目标不合法，星术未消耗。";return}const J=Gt((R=(me=ce.player.hand.find(X=>X.uid===H))==null?void 0:me.defId)!=null?R:""),ue=_a(ce,"player",H,V);C(ue,`${(F=J==null?void 0:J.name)!=null?F:"星术"} 已结算，收益 ${ue.delta2}。`)&&(i.value=null),O(),y()}function S(V){var J,ue,me;const ce=e.value;if(ce===null||ce.phase!=="player")return;if(i.value!==null){const F=yi(ce,"player",i.value).find(X=>X.row===V.row&&X.col===V.col);if(F===void 0){r.value="该格不是此星术的合法目标。";return}L(F);return}if(t.value!==null){const R=Gt((ue=(J=ce.player.hand.find(X=>X.uid===t.value))==null?void 0:J.defId)!=null?ue:"");if(!Mr(ce,"player",t.value,V.row,V.col)){r.value="无法放置：星尘不足、目标格被封锁或已有星卡。";return}const F=Js(ce,"player",t.value,V.row,V.col);C(F,`${(me=R==null?void 0:R.name)!=null?me:"星卡"} 落位，收益 ${F.delta2}。`)&&(t.value=null),O(),y();return}const H=vt(ce,V.row,V.col);H!==null&&H.faction==="player"&&(r.value=`己方星卡：光度 ${H.lum}，色相 ${H.hue}。可对其施展星术。`)}function x(){var J;const V=e.value;if(V===null||V.phase!=="player")return;const ce=(J=t.value)!=null?J:i.value;if(ce===null||!va(V,"player",ce)){r.value="本回合已弃抽，或牌库无可抽牌。";return}const H=Tf(V,"player",ce);C(H,"已弃 1 张并抽 1 张（不消耗星尘）。")&&(t.value=null,i.value=null),y()}function U(){var J;const V=e.value;if(V===null||V.phase!=="player")return;const ce=(J=t.value)!=null?J:i.value;if(ce===null||!pu(V,"player",ce)){r.value="星尘不足 1 或牌库无可抽牌。";return}const H=Mv(V,"player",ce);C(H,"星尘换牌：消耗 1 星尘，弃 1 抽 1。")&&(t.value=null,i.value=null),y()}function w(){const V=e.value;if(V===null||V.phase!=="player")return;const ce=t.value;if(ce===null||!xa(V,"player",ce)){r.value="该卡无被动、已激活，或星尘不足。";return}const H=Sv(V,"player",ce);C(H,"被动已激活，落子时生效。"),y()}function I(){const V=e.value,ce=i.value;return V===null||ce===null?[]:yi(V,"player",ce)}function O(){var ce;const V=e.value;if(!(V===null||V.phase!=="over")){if(o.value=!0,V.winner==="player"){l.value.best[V.levelId]=Math.max((ce=l.value.best[V.levelId])!=null?ce:0,V.player.resonance2);const H=Bi.findIndex(ue=>ue.id===V.levelId),J=Bi[H+1];J!==void 0&&!l.value.unlocked.includes(J.id)&&l.value.unlocked.push(J.id),Rf(l.value)}y()}}async function $(){var ce,H;const V=e.value;if(!(V===null||V.phase!=="player")){if(t.value=null,i.value=null,s.value=!0,r.value="对手正在观星…",await new Promise(J=>setTimeout(J,320)),mu(V,"ai",V.turn>1),Ms(V)!=="over"){const J=(H=(ce=m.value)==null?void 0:ce.aiKind)!=null?H:"greedy",ue=J==="defensive"?Cv(V,"ai"):J==="aggressive"?Rv(V,"ai"):J==="disruptor"?Pv(V,"ai"):J==="lookahead"?gp(V,"ai"):J==="sim"?Av(V,"ai"):wv(V,"ai");ue.placeUid!==null&&ue.placeCoord!==null&&Mr(V,"ai",ue.placeUid,ue.placeCoord.row,ue.placeCoord.col)&&Js(V,"ai",ue.placeUid,ue.placeCoord.row,ue.placeCoord.col),Ms(V)!=="over"&&ue.spellUid!==null&&ue.spellTarget!==null&&Qs(V,"ai",ue.spellUid,ue.spellTarget)&&_a(V,"ai",ue.spellUid,ue.spellTarget),Ms(V)!=="over"&&ue.swapUid!==null&&va(V,"ai",ue.swapUid)&&Tf(V,"ai",ue.swapUid)}Ms(V)!=="over"&&bv(V),s.value=!1,r.value=Ms(V)==="over"?`对局结束：${V.reason}`:`第 ${V.turn} 回合：轮到玩家。`,O(),y()}}function k(){if(e.value===null)return;const V=fs(e.value);r.value=`调试：seed=${V.seed}，游标=${V.rngCursor}，回合=${V.turn}`}function K(){const V=e.value;if(V===null)return;const ce=Bi.findIndex(J=>J.id===V.levelId),H=Bi[ce+1];if(H===void 0||!l.value.unlocked.includes(H.id)){o.value=!1,d("levels");return}o.value=!1,E(H.id)}function W(){const V=e.value;V!==null&&(o.value=!1,E(V.levelId))}function pe(){Iv(),Df(),u.value=!1,f.value=!1,l.value={unlocked:["level-1"],best:{}},Rf(l.value),e.value=null,o.value=!1,d("menu")}function ve(V){c.value.quality=V,Lf(c.value)}function Ee(){c.value.sound=!c.value.sound,Lf(c.value)}function Ue(){kv(),u.value=!0}function We(){h.value+=1}function se(){Df(),u.value=!1,f.value=!1,h.value+=1}return{route:n,game:e,selectedUid:t,pendingSpellUid:i,message:r,thinking:s,resultOpen:o,lastDelta:a,progress:l,settings:c,tutorialDone:u,tutorialAutoShown:f,tutorialRequest:h,level:m,playerScore:g,aiScore:_,canContinue:p,setRoute:d,restoreSettings:M,startLevel:E,continueGame:D,selectCard:P,clickCell:S,castTarget:L,swapSelected:x,dustSwapSelected:U,activatePassiveSelected:w,legalTargetsForSelected:I,endTurn:$,nextLevel:K,retry:W,resetAll:pe,setQuality:ve,toggleSound:Ee,completeTutorial:Ue,requestTutorial:We,resetTutorial:se,simulateDebug:k}});let Pr=null,Hs=null,Mp=!0,Uf=!1;function zv(){var e,t;if(typeof window=="undefined")return null;const n=globalThis;return(t=(e=n.AudioContext)!=null?e:n.webkitAudioContext)!=null?t:null}function Sp(){if(Pr!==null)return Pr;const n=zv();if(n===null)return null;try{return Pr=new n,Hs=Pr.createGain(),Hs.gain.value=.42,Hs.connect(Pr.destination),Pr}catch{return null}}function Hv(){if(!Mp)return null;const n=Sp();return n===null?null:(n.state==="suspended"&&n.resume().catch(()=>{}),n)}function Vv(){if(Uf||typeof document=="undefined")return;Uf=!0;const n=()=>{const e=Sp();e!==null&&e.state==="suspended"&&e.resume().catch(()=>{}),document.removeEventListener("pointerdown",n,!0),document.removeEventListener("keydown",n,!0)};document.addEventListener("pointerdown",n,!0),document.addEventListener("keydown",n,!0)}function Gv(n){Mp=n}function Wv(n,e,t){var r,s,o;const i=n.currentTime;for(const a of t){const l=n.createOscillator(),c=n.createGain();l.type=(r=a.type)!=null?r:"sine";const u=i+a.start;l.frequency.setValueAtTime(a.freq,u),a.to!==void 0&&l.frequency.exponentialRampToValueAtTime(Math.max(1,a.to),u+a.dur);const f=(s=a.gain)!=null?s:.12,h=(o=a.attack)!=null?o:.006;c.gain.setValueAtTime(1e-4,u),c.gain.exponentialRampToValueAtTime(f,u+h),c.gain.exponentialRampToValueAtTime(1e-4,u+a.dur),l.connect(c),c.connect(e),l.start(u),l.stop(u+a.dur+.02)}}const $v={click:[{freq:1500,to:2200,start:0,dur:.06,type:"triangle",gain:.1}],select:[{freq:523,start:0,dur:.09,type:"sine",gain:.1},{freq:784,start:.07,dur:.12,type:"sine",gain:.09}],place:[{freq:190,to:120,start:0,dur:.24,type:"sine",gain:.17},{freq:380,start:0,dur:.18,type:"sine",gain:.05}],spell:[{freq:420,to:1180,start:0,dur:.22,type:"triangle",gain:.1}],task:[{freq:659,start:0,dur:.1,type:"sine",gain:.1},{freq:880,start:.07,dur:.1,type:"sine",gain:.1},{freq:1318,start:.14,dur:.12,type:"sine",gain:.09}],win:[{freq:523,start:0,dur:.11,type:"triangle",gain:.1},{freq:659,start:.06,dur:.11,type:"triangle",gain:.1},{freq:784,start:.12,dur:.11,type:"triangle",gain:.1},{freq:1047,start:.18,dur:.12,type:"triangle",gain:.1}],lose:[{freq:392,start:0,dur:.13,type:"sine",gain:.11},{freq:330,start:.08,dur:.13,type:"sine",gain:.1},{freq:262,start:.16,dur:.13,type:"sine",gain:.1}]};function ds(n){const e=Hv();e===null||Hs===null||Wv(e,Hs,$v[n])}const Ep=""+new URL("menu-nebula.png",import.meta.url).href,Xv=""+new URL("menu-relic.png",import.meta.url).href,qv={class:"menu"},Yv={class:"topbar"},Kv={class:"topbar-right"},jv={class:"save-status"},Zv={class:"middle"},Jv={class:"hero"},Qv={class:"relic-wrap","aria-hidden":"true"},e0={key:0,class:"relic-img",src:Xv,alt:""},t0={class:"relic-rings",viewBox:"0 0 460 460"},n0={class:"rings-rot"},i0=["transform"],r0={class:"button-group","aria-label":"主菜单"},s0=["onClick","onFocus"],o0=wt({__name:"MainMenuView",setup(n){const e=Nt();let t=!1;const i=Fe(()=>{if(!e.canContinue)return"无存档";const w=vu();if(w===null)return"无存档";const I=Bi.findIndex($=>$.id===w.levelId);return`存档 · 关卡 ${I>=0?I+1:w.levelId.replace(/\D/g,"")||"?"}`}),r=Fe(()=>{const w=[];return e.canContinue&&w.push({key:"continue",label:"继续游戏",primary:!1,modal:null}),w.push({key:"start",label:"开始游戏",primary:!0,modal:null},{key:"howto",label:"玩法说明",primary:!1,modal:"howto"},{key:"settings",label:"设置",primary:!1,modal:null},{key:"about",label:"关于",primary:!1,modal:"about"}),w}),s=Oe(-1),o=Oe(null),a=Oe(null);let l=0;function c(w){w.key==="continue"?e.continueGame():w.key==="start"?e.setRoute("levels"):w.key==="settings"?e.setRoute("settings"):w.key==="score"?e.setRoute("score"):w.modal!==null&&u(w.modal)}function u(w){o.value=w,yr(()=>{var I,O;(O=(I=a.value)==null?void 0:I.querySelector(".modal-close"))==null||O.focus()})}function f(){const w=a.value;return w===null?[]:Array.from(w.querySelectorAll('button, a[href], [tabindex]:not([tabindex="-1"])')).filter(I=>!I.hasAttribute("disabled"))}function h(){const w=document.activeElement instanceof HTMLElement?document.activeElement:null;o.value=null,yr(()=>{const I=w!==null&&w.isConnected?w:document.querySelector(".nav-item");I==null||I.focus()})}function m(w,I){const O=r.value[w];if(O===void 0)return;const $=I!==void 0;ds("click"),$&&C(I.clientX,I.clientY),window.clearTimeout(l),$&&!t?l=window.setTimeout(()=>c(O),260):c(O)}function g(w){var O;if(o.value!==null){if(w.key==="Escape")w.preventDefault(),h();else if(w.key==="Tab"){const $=f();if($.length===0)return;const k=$[0],K=$[$.length-1],W=document.activeElement;w.shiftKey&&W===k?(w.preventDefault(),K.focus()):!w.shiftKey&&W===K&&(w.preventDefault(),k.focus())}return}const I=r.value;if(I.length!==0)if(w.key==="ArrowDown"||w.key==="ArrowUp"){w.preventDefault();const $=s.value,k=w.key==="ArrowDown"?($+1)%I.length:($-1+I.length)%I.length;s.value=k,(O=document.querySelectorAll(".nav-item")[k])==null||O.focus()}else w.key==="Enter"&&s.value>=0&&(w.preventDefault(),m(s.value))}const _=Oe(null),p=Oe(null);let d=0,M=[],y=[],E=0,D=0;function P(w){const I=w.getBoundingClientRect(),O=Math.min(window.devicePixelRatio||1,2);E=I.width,D=I.height,w.width=Math.floor(E*O),w.height=Math.floor(D*O);const $=w.getContext("2d");$!==null&&$.setTransform(O,0,0,O,0,0);const k=Math.round(E*D/9e3),K=Math.min(Math.max(k,120),240);M=Array.from({length:K},()=>({x:Math.random()*E,y:Math.random()*D,r:Math.random()*1.4+.3,base:Math.random()*.45+.2,phase:Math.random()*Math.PI*2,speed:Math.random()*.001+3e-4,drift:Math.random()*.012+.003}))}function C(w,I){if(t)return;const O=_.value;if(O===null)return;const $=O.getBoundingClientRect(),k=w-$.left,K=I-$.top;for(let W=0;W<26;W+=1){const pe=Math.PI*2*W/26+Math.random()*.3,ve=Math.random()*1.6+.6,Ee=Math.floor(Math.random()*24+30);y.push({x:k,y:K,vx:Math.cos(pe)*ve,vy:Math.sin(pe)*ve,life:Ee,maxLife:Ee,r:Math.random()*1.6+.6})}}function L(w){const I=_.value;if(I===null)return;const O=I.getContext("2d");if(O!==null){O.clearRect(0,0,E,D);for(const $ of M){t||($.y-=$.drift,$.y<-2&&($.y=D+2,$.x=Math.random()*E));const k=t?$.base:$.base+Math.sin(w*$.speed+$.phase)*.26;O.beginPath(),O.arc($.x,$.y,$.r,0,Math.PI*2),O.fillStyle=`rgba(214, 228, 255, ${Math.max(k,.04).toFixed(3)})`,O.fill()}if(y.length>0){const $=[];for(const k of y){if(k.x+=k.vx,k.y+=k.vy,k.vx*=.97,k.vy*=.97,k.life-=1,k.life<=0)continue;const K=k.life/k.maxLife;O.beginPath(),O.arc(k.x,k.y,k.r,0,Math.PI*2),O.fillStyle=`rgba(190, 170, 255, ${(K*.85).toFixed(3)})`,O.fill(),$.push(k)}y=$}}}function S(w){L(w),d=window.requestAnimationFrame(S)}function x(w){const I=p.value;if(I===null||t)return;const O=(w.clientX/window.innerWidth-.5)*14,$=(w.clientY/window.innerHeight-.5)*10;I.style.transform=`translate3d(${(-O).toFixed(2)}px, ${(-$).toFixed(2)}px, 0)`}function U(){const w=_.value;w!==null&&(P(w),t&&L(0))}return sn(()=>{t=window.matchMedia("(prefers-reduced-motion: reduce)").matches;{const w=_.value;w!==null&&(P(w),t?L(0):d=window.requestAnimationFrame(S))}window.addEventListener("pointermove",x),window.addEventListener("resize",U),window.addEventListener("keydown",g)}),on(()=>{window.cancelAnimationFrame(d),window.clearTimeout(l),window.removeEventListener("pointermove",x),window.removeEventListener("resize",U),window.removeEventListener("keydown",g)}),(w,I)=>(Me(),Ce("div",qv,[I[9]||(I[9]=qr('<div class="layer-gradient" aria-hidden="true" data-v-39532fa5></div><img class="layer-nebula" src="'+Ep+'" alt="" aria-hidden="true" data-v-39532fa5><div class="layer-bokeh" aria-hidden="true" data-v-39532fa5><span class="bokeh bokeh-a" data-v-39532fa5></span><span class="bokeh bokeh-b" data-v-39532fa5></span><span class="bokeh bokeh-c" data-v-39532fa5></span></div>',3)),(Me(),Ce("div",{key:0,ref_key:"starLayer",ref:p,class:"layer-stars"},[N("canvas",{ref_key:"canvasRef",ref:_,class:"stars-canvas"},null,512)],512)),I[10]||(I[10]=N("div",{class:"layer-vignette","aria-hidden":"true"},null,-1)),I[11]||(I[11]=N("div",{class:"layer-noise","aria-hidden":"true"},null,-1)),N("header",Yv,[I[3]||(I[3]=N("div",{class:"topbar-left"},null,-1)),N("div",Kv,[N("span",jv,Pe(i.value),1),N("button",{class:"gear-btn",type:"button","aria-label":"设置",onClick:I[0]||(I[0]=O=>xt(e).setRoute("settings"))},[...I[2]||(I[2]=[N("svg",{viewBox:"0 0 16 16","aria-hidden":"true"},[N("path",{d:"M8 5.1 A2.9 2.9 0 1 0 8 10.9 A2.9 2.9 0 1 0 8 5.1 M8 1.4 V3 M8 13 V14.6 M1.4 8 H3 M13 8 H14.6 M3.3 3.3 L4.4 4.4 M11.6 11.6 L12.7 12.7 M12.7 3.3 L11.6 4.4 M4.4 11.6 L3.3 12.7",fill:"none",stroke:"currentColor","stroke-width":"1.2","stroke-linecap":"round","stroke-linejoin":"round"})],-1)])])])]),N("main",Zv,[N("div",Jv,[N("div",Qv,[(Me(),Ce("img",e0)),(Me(),Ce("svg",t0,[N("g",n0,[I[4]||(I[4]=N("circle",{cx:"230",cy:"230",r:"192",fill:"none",stroke:"rgba(183,156,255,0.22)","stroke-width":"1"},null,-1)),I[5]||(I[5]=N("circle",{cx:"230",cy:"230",r:"212",fill:"none",stroke:"rgba(127,232,224,0.14)","stroke-width":"1"},null,-1)),(Me(),Ce(dt,null,fn(12,O=>N("line",{key:O,x1:"230",y1:"26",x2:"230",y2:"14",stroke:"rgba(183,156,255,0.3)","stroke-width":"1",transform:`rotate(${O*30} 230 230)`},null,8,i0)),64))])]))]),I[6]||(I[6]=qr('<div class="title-block" data-v-39532fa5><p class="eyebrow" data-v-39532fa5>STAR PACT</p><h1 class="title" data-v-39532fa5>星轨契约</h1><svg class="title-orbit" viewBox="0 0 420 110" aria-hidden="true" data-v-39532fa5><ellipse cx="210" cy="55" rx="198" ry="30" fill="none" stroke="rgba(183,156,255,0.2)" stroke-width="1" data-v-39532fa5></ellipse><circle r="2.6" fill="rgba(200,220,255,0.85)" data-v-39532fa5><animateMotion dur="16s" repeatCount="indefinite" path="M 12,55 A 198,30 0 1,1 408,55 A 198,30 0 1,1 12,55" data-v-39532fa5></animateMotion></circle></svg><p class="subtitle" data-v-39532fa5>在夜空中连线，而非互相伤害</p></div>',1))])]),N("nav",r0,[(Me(!0),Ce(dt,null,fn(r.value,(O,$)=>(Me(),Ce("button",{key:O.key,class:Ze(["nav-item glass-btn",{primary:O.primary,selected:s.value===$}]),type:"button",onClick:k=>m($,k),onFocus:k=>s.value=$},Pe(O.label),43,s0))),128))]),I[12]||(I[12]=N("footer",{class:"bottom"},[N("p",{class:"version"},"v2.0 · 键盘 ↑↓ 选择 / Enter 确认")],-1)),o.value!==null?(Me(),Ce("div",{key:1,class:"modal-mask",onClick:q_(h,["self"])},[N("section",{ref_key:"modalPanel",ref:a,class:"modal-panel glass-btn",role:"dialog","aria-modal":"true","aria-labelledby":"modal-title"},[o.value==="howto"?(Me(),Ce(dt,{key:0},[I[7]||(I[7]=qr('<h2 id="modal-title" class="modal-title" data-v-39532fa5>玩法说明</h2><div class="rules" data-v-39532fa5><section class="rule-sec" data-v-39532fa5><h3 data-v-39532fa5>回合与行动</h3><p data-v-39532fa5>每回合可执行 1 次主行动（放置一枚星卡）+ 1 次可选星术行动，另有 1 次免费的弃牌重抽。完成后结束回合，双方轮流观星。</p></section><section class="rule-sec" data-v-39532fa5><h3 data-v-39532fa5>星尘经济</h3><p data-v-39532fa5>星尘是唯一资源：开局 3，每回合 +2，上限 8，可跨回合累积。星卡费用等于光度（1~3），星术各有费用；无生命值、不互相攻击。</p></section><section class="rule-sec" data-v-39532fa5><h3 data-v-39532fa5>接口连通</h3><p data-v-39532fa5>每张星卡有上下左右四个接口。只有相邻两枚星卡朝向彼此的接口都开启时才连通，同色或异色都可相连，形成连通块。</p></section><section class="rule-sec" data-v-39532fa5><h3 data-v-39532fa5>共鸣计分</h3><p data-v-39532fa5>连通块得分 = 光度总和 ×(1 + 0.5×(星数−1))，全同色再翻倍。本次收益为新块减旧块，累加为共鸣值（最低为 0）。大块、同色、高光度最优。</p></section><section class="rule-sec" data-v-39532fa5><h3 data-v-39532fa5>星术五类</h3><p data-v-39532fa5>折射改色相、牵引移位、辉耀提升光度、封锁空格两回合、星桥开启接口。无合法目标时星术不可打出，也不消耗行动。</p></section><section class="rule-sec" data-v-39532fa5><h3 data-v-39532fa5>胜负条件</h3><p data-v-39532fa5>率先完成本关规定的全部星契任务即获胜；回合耗尽则比共鸣值，同分比任务数，仍相同为平局。达成目标解锁下一关。</p></section></div>',2))],64)):(Me(),Ce(dt,{key:1},[I[8]||(I[8]=qr('<h2 id="modal-title" class="modal-title" data-v-39532fa5>关于</h2><p class="about-line about-brand" data-v-39532fa5>星轨契约 · Star Pact</p><p class="about-line" data-v-39532fa5>版本：v2.0</p><p class="about-line" data-v-39532fa5>技术栈：Vue 3 + TypeScript + Vite + Three.js（WebGL / GLSL）</p><p class="about-line" data-v-39532fa5>源码：gitee.com/zp2006/star_pact</p><p class="about-line about-note" data-v-39532fa5>原创策略卡牌课程作业。以连线成座、共鸣计分代替传统掉血对战，探索「合作式竞逐」的星空美学。</p>',6)),N("button",{class:"about-link",type:"button",onClick:I[1]||(I[1]=O=>{h(),xt(e).setRoute("score")})}," 查看评分信息 → ")],64)),N("button",{class:"modal-close",type:"button",onClick:h},"关闭")],512)])):It("",!0)]))}}),Pt=(n,e)=>{const t=n.__vccOpts||n;for(const[i,r]of e)t[i]=r;return t},a0=Pt(o0,[["__scopeId","data-v-39532fa5"]]);function wr(n){const e=n.getContext("2d");let t=0,i=0,r=[],s=0,o=!1;function a(){const f=n.getBoundingClientRect(),h=Math.min(window.devicePixelRatio||1,2);t=f.width,i=f.height,n.width=Math.floor(t*h),n.height=Math.floor(i*h),e!==null&&e.setTransform(h,0,0,h,0,0)}function l(f,h,m="190, 170, 255",g=26){if(o||e===null)return;const _=window.innerWidth<640?Math.max(6,Math.round(g*.55)):g;for(let p=0;p<_;p+=1){const d=Math.PI*2*p/_+Math.random()*.3,M=Math.random()*1.6+.6,y=Math.floor(Math.random()*24+30);r.push({x:f,y:h,vx:Math.cos(d)*M,vy:Math.sin(d)*M,life:y,maxLife:y,r:Math.random()*1.6+.6,color:m})}}function c(){if(e===null||(e.clearRect(0,0,t,i),r.length===0))return;const f=[];for(const h of r){if(h.x+=h.vx,h.y+=h.vy,h.vx*=.97,h.vy*=.97,h.life-=1,h.life<=0)continue;const m=h.life/h.maxLife;e.beginPath(),e.arc(h.x,h.y,h.r,0,Math.PI*2),e.fillStyle=`rgba(${h.color}, ${(m*.85).toFixed(3)})`,e.fill(),f.push(h)}r=f}function u(){c(),s=window.requestAnimationFrame(u)}return a(),o||(s=window.requestAnimationFrame(u)),{burst:l,resize:a,setReduceMotion(f){o=f,o?(window.cancelAnimationFrame(s),s=0,r=[],e!==null&&e.clearRect(0,0,t,i)):s===0&&(s=window.requestAnimationFrame(u))},destroy(){window.cancelAnimationFrame(s),r=[]}}}const l0={class:"level-select"},c0={class:"topbar"},u0={class:"map-stage"},f0={class:"star-track",viewBox:"0 0 100 100",preserveAspectRatio:"none","aria-hidden":"true"},d0={class:"track-desktop"},h0=["x1","y1","x2","y2"],p0={class:"track-mobile"},m0=["x1","y1","x2","y2"],g0={class:"cards"},_0=["disabled","aria-pressed","onClick"],v0={class:"card-head"},x0={class:"title-wrap"},y0={class:"name"},M0={key:0,class:"best-badge"},S0={key:1,class:"lock-badge","aria-label":"未解锁"},E0={class:"desc"},b0={key:0,class:"enter-hint","aria-hidden":"true"},T0={class:"card-foot"},w0={class:"params"},A0={class:"param"},C0={class:"param"},R0={class:"param"},P0={key:0,class:"best-foot"},L0=wt({__name:"LevelSelectView",setup(n){const e=Nt(),t=Oe(null),i=Oe(null);let r=null,s=null;function o(g){return e.progress.unlocked.includes(g)}const a=["教学","标准","挑战"],l=["teach","standard","challenge"],c=Fe(()=>Bi.map((g,_)=>{var p,d,M;return{level:g,index:_,open:o(g.id),best:(p=e.progress.best[g.id])!=null?p:0,difficulty:(d=a[_])!=null?d:"标准",difficultyClass:(M=l[_])!=null?M:"standard"}})),u=Fe(()=>c.value.slice(1).map((g,_)=>{var p;return{id:_,lit:g.open&&((p=c.value[_])==null?void 0:p.open)===!0}})),f=Fe(()=>{var g,_,p,d;return[{id:0,lit:(_=(g=u.value[0])==null?void 0:g.lit)!=null?_:!1,dx1:37.5,dy1:16.7,dx2:62.5,dy2:50,mx1:50,my1:16.7,mx2:50,my2:50},{id:1,lit:(d=(p=u.value[1])==null?void 0:p.lit)!=null?d:!1,dx1:62.5,dy1:50,dx2:37.5,dy2:83.3,mx1:50,my1:50,mx2:50,my2:83.3}]});function h(g,_){if(o(g)){if(_.detail>0&&i.value!==null&&r!==null){const p=i.value.getBoundingClientRect();r.burst(_.clientX-p.left,_.clientY-p.top,"255, 217, 138",20)}if(t.value!==g){t.value=g;return}e.startLevel(g)}}function m(g){r==null||r.setReduceMotion(g.matches)}return sn(()=>{s=window.matchMedia("(prefers-reduced-motion: reduce)"),i.value!==null&&(r=wr(i.value),r.setReduceMotion(s.matches)),s.addEventListener("change",m)}),on(()=>{r==null||r.destroy(),r=null,s==null||s.removeEventListener("change",m),s=null}),(g,_)=>(Me(),Ce("div",l0,[_[11]||(_[11]=N("div",{class:"layer-gradient","aria-hidden":"true"},null,-1)),_[12]||(_[12]=N("img",{class:"layer-nebula",src:Ep,alt:"","aria-hidden":"true"},null,-1)),_[13]||(_[13]=N("div",{class:"layer-stars","aria-hidden":"true"},null,-1)),N("canvas",{ref_key:"canvasRef",ref:i,class:"layer-dust","aria-hidden":"true"},null,512),_[14]||(_[14]=N("div",{class:"layer-vignette","aria-hidden":"true"},null,-1)),N("header",c0,[N("button",{class:"back-top",type:"button",onClick:_[0]||(_[0]=p=>xt(e).setRoute("menu"))},[..._[1]||(_[1]=[N("svg",{viewBox:"0 0 16 16","aria-hidden":"true"},[N("path",{d:"M10 3 L5 8 L10 13",fill:"none",stroke:"currentColor","stroke-width":"1.4","stroke-linecap":"round","stroke-linejoin":"round"})],-1),Gn(" 返回主菜单 ",-1)])]),_[2]||(_[2]=N("div",{class:"heading"},[N("span",{class:"eyebrow"},"SECTOR CHART · 星域图"),N("h1",null,"选择星域"),N("p",null,"沿星轨前行，逐一点亮夜空")],-1)),_[3]||(_[3]=N("span",{class:"topbar-spacer","aria-hidden":"true"},null,-1))]),N("main",u0,[(Me(),Ce("svg",f0,[N("g",d0,[(Me(!0),Ce(dt,null,fn(f.value,p=>(Me(),Ce("line",{key:`d-${p.id}`,class:Ze(["track-seg",p.lit?"lit":"dark"]),x1:p.dx1,y1:p.dy1,x2:p.dx2,y2:p.dy2,"vector-effect":"non-scaling-stroke"},null,10,h0))),128))]),N("g",p0,[(Me(!0),Ce(dt,null,fn(f.value,p=>(Me(),Ce("line",{key:`m-${p.id}`,class:Ze(["track-seg",p.lit?"lit":"dark"]),x1:p.mx1,y1:p.my1,x2:p.mx2,y2:p.my2,"vector-effect":"non-scaling-stroke"},null,10,m0))),128))])])),N("div",g0,[(Me(!0),Ce(dt,null,fn(c.value,p=>(Me(),Ce("button",{key:p.level.id,type:"button",class:Ze(["level-card",{locked:!p.open,selected:t.value===p.level.id&&p.open}]),disabled:!p.open,"aria-pressed":t.value===p.level.id&&p.open,style:Un({"--i":String(p.index)}),onClick:d=>h(p.level.id,d)},[_[10]||(_[10]=N("span",{class:"node-ring","aria-hidden":"true"},null,-1)),N("span",v0,[N("span",x0,[N("span",y0,Pe(p.level.name),1),N("span",{class:Ze(["difficulty",p.difficultyClass])},Pe(p.difficulty),3)]),p.open?(Me(),Ce("span",M0,[_[4]||(_[4]=Gn(" 最佳 ",-1)),N("strong",null,Pe(p.best),1)])):(Me(),Ce("span",S0,[..._[5]||(_[5]=[N("svg",{viewBox:"0 0 16 16","aria-hidden":"true"},[N("rect",{x:"3.5",y:"7",width:"9",height:"7",rx:"1.6",fill:"none",stroke:"currentColor","stroke-width":"1.2"}),N("path",{d:"M5.5 7 V5 A2.5 2.5 0 0 1 10.5 5 V7",fill:"none",stroke:"currentColor","stroke-width":"1.2","stroke-linecap":"round"})],-1),Gn(" 未解锁 ",-1)])]))]),N("span",E0,Pe(p.level.desc),1),p.open?(Me(),Ce("span",b0,"进入星域 →")):It("",!0),N("span",T0,[N("span",w0,[N("span",A0,[_[6]||(_[6]=N("svg",{viewBox:"0 0 16 16","aria-hidden":"true"},[N("rect",{x:"2.5",y:"2.5",width:"11",height:"11",rx:"1.2",fill:"none",stroke:"currentColor","stroke-width":"1.1"}),N("path",{d:"M6.2 2.5 V13.5 M9.8 2.5 V13.5 M2.5 6.2 H13.5 M2.5 9.8 H13.5",fill:"none",stroke:"currentColor","stroke-width":"0.8"})],-1)),Gn(" "+Pe(p.level.size)+"×"+Pe(p.level.size)+" 棋盘 ",1)]),N("span",C0,[_[7]||(_[7]=N("svg",{viewBox:"0 0 16 16","aria-hidden":"true"},[N("circle",{cx:"8",cy:"8",r:"5.6",fill:"none",stroke:"currentColor","stroke-width":"1.1"}),N("path",{d:"M8 4.6 V8 L10.4 9.6",fill:"none",stroke:"currentColor","stroke-width":"1.1","stroke-linecap":"round"})],-1)),Gn(" "+Pe(p.level.turnLimit)+" 回合 ",1)]),N("span",R0,[_[8]||(_[8]=N("svg",{viewBox:"0 0 16 16","aria-hidden":"true"},[N("path",{d:"M8 2 L9.5 6.3 L14 8 L9.5 9.7 L8 14 L6.5 9.7 L2 8 L6.5 6.3 Z",fill:"none",stroke:"currentColor","stroke-width":"1.1","stroke-linejoin":"round"})],-1)),Gn(" "+Pe(p.level.taskCount)+" 星契 ",1)])]),p.open?(Me(),Ce("span",P0,[_[9]||(_[9]=Gn("最佳 ",-1)),N("strong",null,Pe(p.best),1)])):It("",!0)])],14,_0))),128))])])]))}}),D0=Pt(L0,[["__scopeId","data-v-bb63a392"]]);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const xu="173",U0=0,If=1,I0=2,bp=1,N0=2,di=3,Xi=0,dn=1,_n=2,Hi=0,Zr=1,ya=2,Nf=3,Ff=4,F0=5,fr=100,O0=101,B0=102,k0=103,z0=104,H0=200,V0=201,G0=202,W0=203,ac=204,lc=205,$0=206,X0=207,q0=208,Y0=209,K0=210,j0=211,Z0=212,J0=213,Q0=214,cc=0,uc=1,fc=2,ns=3,dc=4,hc=5,pc=6,mc=7,Tp=0,ex=1,tx=2,Vi=0,nx=1,ix=2,rx=3,sx=4,ox=5,ax=6,lx=7,wp=300,is=301,rs=302,gc=303,_c=304,Ya=306,eo=1e3,pr=1001,vc=1002,xn=1003,cx=1004,So=1005,Pn=1006,hl=1007,mr=1008,Si=1009,Ap=1010,Cp=1011,to=1012,yu=1013,Sr=1014,vi=1015,lo=1016,Mu=1017,Su=1018,ss=1020,Rp=35902,Pp=1021,Lp=1022,Ln=1023,Dp=1024,Up=1025,Jr=1026,os=1027,Ip=1028,Eu=1029,Np=1030,bu=1031,Tu=1033,Jo=33776,Qo=33777,ea=33778,ta=33779,xc=35840,yc=35841,Mc=35842,Sc=35843,Ec=36196,bc=37492,Tc=37496,wc=37808,Ac=37809,Cc=37810,Rc=37811,Pc=37812,Lc=37813,Dc=37814,Uc=37815,Ic=37816,Nc=37817,Fc=37818,Oc=37819,Bc=37820,kc=37821,na=36492,zc=36494,Hc=36495,Fp=36283,Vc=36284,Gc=36285,Wc=36286,ux=3200,fx=3201,dx=0,hx=1,Oi="",wn="srgb",as="srgb-linear",Ma="linear",ht="srgb",Lr=7680,Of=519,px=512,mx=513,gx=514,Op=515,_x=516,vx=517,xx=518,yx=519,Bf=35044,kf="300 es",xi=2e3,Sa=2001;class hs{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}}const $t=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ia=Math.PI/180,$c=180/Math.PI;function co(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return($t[n&255]+$t[n>>8&255]+$t[n>>16&255]+$t[n>>24&255]+"-"+$t[e&255]+$t[e>>8&255]+"-"+$t[e>>16&15|64]+$t[e>>24&255]+"-"+$t[t&63|128]+$t[t>>8&255]+"-"+$t[t>>16&255]+$t[t>>24&255]+$t[i&255]+$t[i>>8&255]+$t[i>>16&255]+$t[i>>24&255]).toLowerCase()}function tt(n,e,t){return Math.max(e,Math.min(t,n))}function Mx(n,e){return(n%e+e)%e}function pl(n,e,t){return(1-t)*n+t*e}function Ss(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function ln(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}class pt{constructor(e=0,t=0){pt.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(tt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(tt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ke{constructor(e,t,i,r,s,o,a,l,c){Ke.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,c)}set(e,t,i,r,s,o,a,l,c){const u=this.elements;return u[0]=e,u[1]=r,u[2]=a,u[3]=t,u[4]=s,u[5]=l,u[6]=i,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],u=i[4],f=i[7],h=i[2],m=i[5],g=i[8],_=r[0],p=r[3],d=r[6],M=r[1],y=r[4],E=r[7],D=r[2],P=r[5],C=r[8];return s[0]=o*_+a*M+l*D,s[3]=o*p+a*y+l*P,s[6]=o*d+a*E+l*C,s[1]=c*_+u*M+f*D,s[4]=c*p+u*y+f*P,s[7]=c*d+u*E+f*C,s[2]=h*_+m*M+g*D,s[5]=h*p+m*y+g*P,s[8]=h*d+m*E+g*C,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-i*s*u+i*a*l+r*s*c-r*o*l}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],f=u*o-a*c,h=a*l-u*s,m=c*s-o*l,g=t*f+i*h+r*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return e[0]=f*_,e[1]=(r*c-u*i)*_,e[2]=(a*i-r*o)*_,e[3]=h*_,e[4]=(u*t-r*l)*_,e[5]=(r*s-a*t)*_,e[6]=m*_,e[7]=(i*l-c*t)*_,e[8]=(o*t-i*s)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,o,a){const l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(ml.makeScale(e,t)),this}rotate(e){return this.premultiply(ml.makeRotation(-e)),this}translate(e,t){return this.premultiply(ml.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const ml=new Ke;function Bp(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Ea(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Sx(){const n=Ea("canvas");return n.style.display="block",n}const zf={};function Xr(n){n in zf||(zf[n]=!0,console.warn(n))}function Ex(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}function bx(n){const e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Tx(n){const e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const Hf=new Ke().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Vf=new Ke().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function wx(){const n={enabled:!0,workingColorSpace:as,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===ht&&(r.r=Mi(r.r),r.g=Mi(r.g),r.b=Mi(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ht&&(r.r=Qr(r.r),r.g=Qr(r.g),r.b=Qr(r.b))),r},fromWorkingColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},toWorkingColorSpace:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Oi?Ma:this.spaces[r].transfer},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[as]:{primaries:e,whitePoint:i,transfer:Ma,toXYZ:Hf,fromXYZ:Vf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:wn},outputColorSpaceConfig:{drawingBufferColorSpace:wn}},[wn]:{primaries:e,whitePoint:i,transfer:ht,toXYZ:Hf,fromXYZ:Vf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:wn}}}),n}const st=wx();function Mi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Qr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Dr;class Ax{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement=="undefined")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Dr===void 0&&(Dr=Ea("canvas")),Dr.width=e.width,Dr.height=e.height;const i=Dr.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=Dr}return t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement!="undefined"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&e instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&e instanceof ImageBitmap){const t=Ea("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Mi(s[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Mi(t[i]/255)*255):t[i]=Mi(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Cx=0;class kp{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Cx++}),this.uuid=co(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(gl(r[o].image)):s.push(gl(r[o]))}else s=gl(r);i.url=s}return t||(e.images[this.uuid]=i),i}}function gl(n){return typeof HTMLImageElement!="undefined"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&n instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&n instanceof ImageBitmap?Ax.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Rx=0;class nn extends hs{constructor(e=nn.DEFAULT_IMAGE,t=nn.DEFAULT_MAPPING,i=pr,r=pr,s=Pn,o=mr,a=Ln,l=Si,c=nn.DEFAULT_ANISOTROPY,u=Oi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Rx++}),this.uuid=co(),this.name="",this.source=new kp(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new pt(0,0),this.repeat=new pt(1,1),this.center=new pt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ke,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==wp)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case eo:e.x=e.x-Math.floor(e.x);break;case pr:e.x=e.x<0?0:1;break;case vc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case eo:e.y=e.y-Math.floor(e.y);break;case pr:e.y=e.y<0?0:1;break;case vc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}nn.DEFAULT_IMAGE=null;nn.DEFAULT_MAPPING=wp;nn.DEFAULT_ANISOTROPY=1;class At{constructor(e=0,t=0,i=0,r=1){At.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s;const l=e.elements,c=l[0],u=l[4],f=l[8],h=l[1],m=l[5],g=l[9],_=l[2],p=l[6],d=l[10];if(Math.abs(u-h)<.01&&Math.abs(f-_)<.01&&Math.abs(g-p)<.01){if(Math.abs(u+h)<.1&&Math.abs(f+_)<.1&&Math.abs(g+p)<.1&&Math.abs(c+m+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const y=(c+1)/2,E=(m+1)/2,D=(d+1)/2,P=(u+h)/4,C=(f+_)/4,L=(g+p)/4;return y>E&&y>D?y<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(y),r=P/i,s=C/i):E>D?E<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(E),i=P/r,s=L/r):D<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(D),i=C/s,r=L/s),this.set(i,r,s,t),this}let M=Math.sqrt((p-g)*(p-g)+(f-_)*(f-_)+(h-u)*(h-u));return Math.abs(M)<.001&&(M=1),this.x=(p-g)/M,this.y=(f-_)/M,this.z=(h-u)/M,this.w=Math.acos((c+m+d-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this.z=tt(this.z,e.z,t.z),this.w=tt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this.z=tt(this.z,e,t),this.w=tt(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(tt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Px extends hs{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new At(0,0,e,t),this.scissorTest=!1,this.viewport=new At(0,0,e,t);const r={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Pn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const s=new nn(r,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);s.flipY=!1,s.generateMipmaps=i.generateMipmaps,s.internalFormat=i.internalFormat,this.textures=[];const o=i.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,r=e.textures.length;i<r;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;const t=Object.assign({},e.texture.image);return this.texture.source=new kp(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Er extends Px{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class zp extends nn{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=xn,this.minFilter=xn,this.wrapR=pr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Lx extends nn{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=xn,this.minFilter=xn,this.wrapR=pr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class uo{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,o,a){let l=i[r+0],c=i[r+1],u=i[r+2],f=i[r+3];const h=s[o+0],m=s[o+1],g=s[o+2],_=s[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=f;return}if(a===1){e[t+0]=h,e[t+1]=m,e[t+2]=g,e[t+3]=_;return}if(f!==_||l!==h||c!==m||u!==g){let p=1-a;const d=l*h+c*m+u*g+f*_,M=d>=0?1:-1,y=1-d*d;if(y>Number.EPSILON){const D=Math.sqrt(y),P=Math.atan2(D,d*M);p=Math.sin(p*P)/D,a=Math.sin(a*P)/D}const E=a*M;if(l=l*p+h*E,c=c*p+m*E,u=u*p+g*E,f=f*p+_*E,p===1-a){const D=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=D,c*=D,u*=D,f*=D}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,i,r,s,o){const a=i[r],l=i[r+1],c=i[r+2],u=i[r+3],f=s[o],h=s[o+1],m=s[o+2],g=s[o+3];return e[t]=a*g+u*f+l*m-c*h,e[t+1]=l*g+u*h+c*f-a*m,e[t+2]=c*g+u*m+a*h-l*f,e[t+3]=u*g-a*f-l*h-c*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),u=a(r/2),f=a(s/2),h=l(i/2),m=l(r/2),g=l(s/2);switch(o){case"XYZ":this._x=h*u*f+c*m*g,this._y=c*m*f-h*u*g,this._z=c*u*g+h*m*f,this._w=c*u*f-h*m*g;break;case"YXZ":this._x=h*u*f+c*m*g,this._y=c*m*f-h*u*g,this._z=c*u*g-h*m*f,this._w=c*u*f+h*m*g;break;case"ZXY":this._x=h*u*f-c*m*g,this._y=c*m*f+h*u*g,this._z=c*u*g+h*m*f,this._w=c*u*f-h*m*g;break;case"ZYX":this._x=h*u*f-c*m*g,this._y=c*m*f+h*u*g,this._z=c*u*g-h*m*f,this._w=c*u*f+h*m*g;break;case"YZX":this._x=h*u*f+c*m*g,this._y=c*m*f+h*u*g,this._z=c*u*g-h*m*f,this._w=c*u*f-h*m*g;break;case"XZY":this._x=h*u*f-c*m*g,this._y=c*m*f-h*u*g,this._z=c*u*g+h*m*f,this._w=c*u*f+h*m*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],f=t[10],h=i+a+f;if(h>0){const m=.5/Math.sqrt(h+1);this._w=.25/m,this._x=(u-l)*m,this._y=(s-c)*m,this._z=(o-r)*m}else if(i>a&&i>f){const m=2*Math.sqrt(1+i-a-f);this._w=(u-l)/m,this._x=.25*m,this._y=(r+o)/m,this._z=(s+c)/m}else if(a>f){const m=2*Math.sqrt(1+a-i-f);this._w=(s-c)/m,this._x=(r+o)/m,this._y=.25*m,this._z=(l+u)/m}else{const m=2*Math.sqrt(1+f-i-a);this._w=(o-r)/m,this._x=(s+c)/m,this._y=(l+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(tt(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+o*a+r*c-s*l,this._y=r*u+o*l+s*a-i*c,this._z=s*u+o*c+i*l-r*a,this._w=o*u-i*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const i=this._x,r=this._y,s=this._z,o=this._w;let a=o*e._w+i*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=r,this._z=s,this;const l=1-a*a;if(l<=Number.EPSILON){const m=1-t;return this._w=m*o+t*this._w,this._x=m*i+t*this._x,this._y=m*r+t*this._y,this._z=m*s+t*this._z,this.normalize(),this}const c=Math.sqrt(l),u=Math.atan2(c,a),f=Math.sin((1-t)*u)/c,h=Math.sin(t*u)/c;return this._w=o*f+this._w*h,this._x=i*f+this._x*h,this._y=r*f+this._y*h,this._z=s*f+this._z*h,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class Z{constructor(e=0,t=0,i=0){Z.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Gf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Gf.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){const t=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*r-a*i),u=2*(a*t-s*r),f=2*(s*i-o*t);return this.x=t+l*c+o*f-a*u,this.y=i+l*u+a*c-s*f,this.z=r+l*f+s*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this.z=tt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this.z=tt(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(tt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return _l.copy(this).projectOnVector(e),this.sub(_l)}reflect(e){return this.sub(_l.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(tt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const _l=new Z,Gf=new uo;class fo{constructor(e=new Z(1/0,1/0,1/0),t=new Z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(kn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(kn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=kn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,kn):kn.fromBufferAttribute(s,o),kn.applyMatrix4(e.matrixWorld),this.expandByPoint(kn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Eo.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Eo.copy(i.boundingBox)),Eo.applyMatrix4(e.matrixWorld),this.union(Eo)}const r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,kn),kn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Es),bo.subVectors(this.max,Es),Ur.subVectors(e.a,Es),Ir.subVectors(e.b,Es),Nr.subVectors(e.c,Es),Ai.subVectors(Ir,Ur),Ci.subVectors(Nr,Ir),Qi.subVectors(Ur,Nr);let t=[0,-Ai.z,Ai.y,0,-Ci.z,Ci.y,0,-Qi.z,Qi.y,Ai.z,0,-Ai.x,Ci.z,0,-Ci.x,Qi.z,0,-Qi.x,-Ai.y,Ai.x,0,-Ci.y,Ci.x,0,-Qi.y,Qi.x,0];return!vl(t,Ur,Ir,Nr,bo)||(t=[1,0,0,0,1,0,0,0,1],!vl(t,Ur,Ir,Nr,bo))?!1:(To.crossVectors(Ai,Ci),t=[To.x,To.y,To.z],vl(t,Ur,Ir,Nr,bo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,kn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(kn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ai[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ai[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ai[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ai[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ai[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ai[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ai[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ai[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ai),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const ai=[new Z,new Z,new Z,new Z,new Z,new Z,new Z,new Z],kn=new Z,Eo=new fo,Ur=new Z,Ir=new Z,Nr=new Z,Ai=new Z,Ci=new Z,Qi=new Z,Es=new Z,bo=new Z,To=new Z,er=new Z;function vl(n,e,t,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){er.fromArray(n,s);const a=r.x*Math.abs(er.x)+r.y*Math.abs(er.y)+r.z*Math.abs(er.z),l=e.dot(er),c=t.dot(er),u=i.dot(er);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}const Dx=new fo,bs=new Z,xl=new Z;class ho{constructor(e=new Z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):Dx.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;bs.subVectors(e,this.center);const t=bs.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(bs,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(xl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(bs.copy(e.center).add(xl)),this.expandByPoint(bs.copy(e.center).sub(xl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const li=new Z,yl=new Z,wo=new Z,Ri=new Z,Ml=new Z,Ao=new Z,Sl=new Z;class Ka{constructor(e=new Z,t=new Z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,li)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=li.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(li.copy(this.origin).addScaledVector(this.direction,t),li.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){yl.copy(e).add(t).multiplyScalar(.5),wo.copy(t).sub(e).normalize(),Ri.copy(this.origin).sub(yl);const s=e.distanceTo(t)*.5,o=-this.direction.dot(wo),a=Ri.dot(this.direction),l=-Ri.dot(wo),c=Ri.lengthSq(),u=Math.abs(1-o*o);let f,h,m,g;if(u>0)if(f=o*l-a,h=o*a-l,g=s*u,f>=0)if(h>=-g)if(h<=g){const _=1/u;f*=_,h*=_,m=f*(f+o*h+2*a)+h*(o*f+h+2*l)+c}else h=s,f=Math.max(0,-(o*h+a)),m=-f*f+h*(h+2*l)+c;else h=-s,f=Math.max(0,-(o*h+a)),m=-f*f+h*(h+2*l)+c;else h<=-g?(f=Math.max(0,-(-o*s+a)),h=f>0?-s:Math.min(Math.max(-s,-l),s),m=-f*f+h*(h+2*l)+c):h<=g?(f=0,h=Math.min(Math.max(-s,-l),s),m=h*(h+2*l)+c):(f=Math.max(0,-(o*s+a)),h=f>0?s:Math.min(Math.max(-s,-l),s),m=-f*f+h*(h+2*l)+c);else h=o>0?-s:s,f=Math.max(0,-(o*h+a)),m=-f*f+h*(h+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy(yl).addScaledVector(wo,h),m}intersectSphere(e,t){li.subVectors(e.center,this.origin);const i=li.dot(this.direction),r=li.dot(li)-i*i,s=e.radius*e.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,o,a,l;const c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,h=this.origin;return c>=0?(i=(e.min.x-h.x)*c,r=(e.max.x-h.x)*c):(i=(e.max.x-h.x)*c,r=(e.min.x-h.x)*c),u>=0?(s=(e.min.y-h.y)*u,o=(e.max.y-h.y)*u):(s=(e.max.y-h.y)*u,o=(e.min.y-h.y)*u),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),f>=0?(a=(e.min.z-h.z)*f,l=(e.max.z-h.z)*f):(a=(e.max.z-h.z)*f,l=(e.min.z-h.z)*f),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,li)!==null}intersectTriangle(e,t,i,r,s){Ml.subVectors(t,e),Ao.subVectors(i,e),Sl.crossVectors(Ml,Ao);let o=this.direction.dot(Sl),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ri.subVectors(this.origin,e);const l=a*this.direction.dot(Ao.crossVectors(Ri,Ao));if(l<0)return null;const c=a*this.direction.dot(Ml.cross(Ri));if(c<0||l+c>o)return null;const u=-a*Ri.dot(Sl);return u<0?null:this.at(u/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Et{constructor(e,t,i,r,s,o,a,l,c,u,f,h,m,g,_,p){Et.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,c,u,f,h,m,g,_,p)}set(e,t,i,r,s,o,a,l,c,u,f,h,m,g,_,p){const d=this.elements;return d[0]=e,d[4]=t,d[8]=i,d[12]=r,d[1]=s,d[5]=o,d[9]=a,d[13]=l,d[2]=c,d[6]=u,d[10]=f,d[14]=h,d[3]=m,d[7]=g,d[11]=_,d[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Et().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,r=1/Fr.setFromMatrixColumn(e,0).length(),s=1/Fr.setFromMatrixColumn(e,1).length(),o=1/Fr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),f=Math.sin(s);if(e.order==="XYZ"){const h=o*u,m=o*f,g=a*u,_=a*f;t[0]=l*u,t[4]=-l*f,t[8]=c,t[1]=m+g*c,t[5]=h-_*c,t[9]=-a*l,t[2]=_-h*c,t[6]=g+m*c,t[10]=o*l}else if(e.order==="YXZ"){const h=l*u,m=l*f,g=c*u,_=c*f;t[0]=h+_*a,t[4]=g*a-m,t[8]=o*c,t[1]=o*f,t[5]=o*u,t[9]=-a,t[2]=m*a-g,t[6]=_+h*a,t[10]=o*l}else if(e.order==="ZXY"){const h=l*u,m=l*f,g=c*u,_=c*f;t[0]=h-_*a,t[4]=-o*f,t[8]=g+m*a,t[1]=m+g*a,t[5]=o*u,t[9]=_-h*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){const h=o*u,m=o*f,g=a*u,_=a*f;t[0]=l*u,t[4]=g*c-m,t[8]=h*c+_,t[1]=l*f,t[5]=_*c+h,t[9]=m*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){const h=o*l,m=o*c,g=a*l,_=a*c;t[0]=l*u,t[4]=_-h*f,t[8]=g*f+m,t[1]=f,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=m*f+g,t[10]=h-_*f}else if(e.order==="XZY"){const h=o*l,m=o*c,g=a*l,_=a*c;t[0]=l*u,t[4]=-f,t[8]=c*u,t[1]=h*f+_,t[5]=o*u,t[9]=m*f-g,t[2]=g*f-m,t[6]=a*u,t[10]=_*f+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Ux,e,Ix)}lookAt(e,t,i){const r=this.elements;return pn.subVectors(e,t),pn.lengthSq()===0&&(pn.z=1),pn.normalize(),Pi.crossVectors(i,pn),Pi.lengthSq()===0&&(Math.abs(i.z)===1?pn.x+=1e-4:pn.z+=1e-4,pn.normalize(),Pi.crossVectors(i,pn)),Pi.normalize(),Co.crossVectors(pn,Pi),r[0]=Pi.x,r[4]=Co.x,r[8]=pn.x,r[1]=Pi.y,r[5]=Co.y,r[9]=pn.y,r[2]=Pi.z,r[6]=Co.z,r[10]=pn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],u=i[1],f=i[5],h=i[9],m=i[13],g=i[2],_=i[6],p=i[10],d=i[14],M=i[3],y=i[7],E=i[11],D=i[15],P=r[0],C=r[4],L=r[8],S=r[12],x=r[1],U=r[5],w=r[9],I=r[13],O=r[2],$=r[6],k=r[10],K=r[14],W=r[3],pe=r[7],ve=r[11],Ee=r[15];return s[0]=o*P+a*x+l*O+c*W,s[4]=o*C+a*U+l*$+c*pe,s[8]=o*L+a*w+l*k+c*ve,s[12]=o*S+a*I+l*K+c*Ee,s[1]=u*P+f*x+h*O+m*W,s[5]=u*C+f*U+h*$+m*pe,s[9]=u*L+f*w+h*k+m*ve,s[13]=u*S+f*I+h*K+m*Ee,s[2]=g*P+_*x+p*O+d*W,s[6]=g*C+_*U+p*$+d*pe,s[10]=g*L+_*w+p*k+d*ve,s[14]=g*S+_*I+p*K+d*Ee,s[3]=M*P+y*x+E*O+D*W,s[7]=M*C+y*U+E*$+D*pe,s[11]=M*L+y*w+E*k+D*ve,s[15]=M*S+y*I+E*K+D*Ee,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],f=e[6],h=e[10],m=e[14],g=e[3],_=e[7],p=e[11],d=e[15];return g*(+s*l*f-r*c*f-s*a*h+i*c*h+r*a*m-i*l*m)+_*(+t*l*m-t*c*h+s*o*h-r*o*m+r*c*u-s*l*u)+p*(+t*c*f-t*a*m-s*o*f+i*o*m+s*a*u-i*c*u)+d*(-r*a*u-t*l*f+t*a*h+r*o*f-i*o*h+i*l*u)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],f=e[9],h=e[10],m=e[11],g=e[12],_=e[13],p=e[14],d=e[15],M=f*p*c-_*h*c+_*l*m-a*p*m-f*l*d+a*h*d,y=g*h*c-u*p*c-g*l*m+o*p*m+u*l*d-o*h*d,E=u*_*c-g*f*c+g*a*m-o*_*m-u*a*d+o*f*d,D=g*f*l-u*_*l-g*a*h+o*_*h+u*a*p-o*f*p,P=t*M+i*y+r*E+s*D;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const C=1/P;return e[0]=M*C,e[1]=(_*h*s-f*p*s-_*r*m+i*p*m+f*r*d-i*h*d)*C,e[2]=(a*p*s-_*l*s+_*r*c-i*p*c-a*r*d+i*l*d)*C,e[3]=(f*l*s-a*h*s-f*r*c+i*h*c+a*r*m-i*l*m)*C,e[4]=y*C,e[5]=(u*p*s-g*h*s+g*r*m-t*p*m-u*r*d+t*h*d)*C,e[6]=(g*l*s-o*p*s-g*r*c+t*p*c+o*r*d-t*l*d)*C,e[7]=(o*h*s-u*l*s+u*r*c-t*h*c-o*r*m+t*l*m)*C,e[8]=E*C,e[9]=(g*f*s-u*_*s-g*i*m+t*_*m+u*i*d-t*f*d)*C,e[10]=(o*_*s-g*a*s+g*i*c-t*_*c-o*i*d+t*a*d)*C,e[11]=(u*a*s-o*f*s-u*i*c+t*f*c+o*i*m-t*a*m)*C,e[12]=D*C,e[13]=(u*_*r-g*f*r+g*i*h-t*_*h-u*i*p+t*f*p)*C,e[14]=(g*a*r-o*_*r-g*i*l+t*_*l+o*i*p-t*a*p)*C,e[15]=(o*f*r-u*a*r+u*i*l-t*f*l-o*i*h+t*a*h)*C,this}scale(e){const t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),r=Math.sin(t),s=1-i,o=e.x,a=e.y,l=e.z,c=s*o,u=s*a;return this.set(c*o+i,c*a-r*l,c*l+r*a,0,c*a+r*l,u*a+i,u*l-r*o,0,c*l-r*a,u*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){const r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,u=o+o,f=a+a,h=s*c,m=s*u,g=s*f,_=o*u,p=o*f,d=a*f,M=l*c,y=l*u,E=l*f,D=i.x,P=i.y,C=i.z;return r[0]=(1-(_+d))*D,r[1]=(m+E)*D,r[2]=(g-y)*D,r[3]=0,r[4]=(m-E)*P,r[5]=(1-(h+d))*P,r[6]=(p+M)*P,r[7]=0,r[8]=(g+y)*C,r[9]=(p-M)*C,r[10]=(1-(h+_))*C,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){const r=this.elements;let s=Fr.set(r[0],r[1],r[2]).length();const o=Fr.set(r[4],r[5],r[6]).length(),a=Fr.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],zn.copy(this);const c=1/s,u=1/o,f=1/a;return zn.elements[0]*=c,zn.elements[1]*=c,zn.elements[2]*=c,zn.elements[4]*=u,zn.elements[5]*=u,zn.elements[6]*=u,zn.elements[8]*=f,zn.elements[9]*=f,zn.elements[10]*=f,t.setFromRotationMatrix(zn),i.x=s,i.y=o,i.z=a,this}makePerspective(e,t,i,r,s,o,a=xi){const l=this.elements,c=2*s/(t-e),u=2*s/(i-r),f=(t+e)/(t-e),h=(i+r)/(i-r);let m,g;if(a===xi)m=-(o+s)/(o-s),g=-2*o*s/(o-s);else if(a===Sa)m=-o/(o-s),g=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=h,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,r,s,o,a=xi){const l=this.elements,c=1/(t-e),u=1/(i-r),f=1/(o-s),h=(t+e)*c,m=(i+r)*u;let g,_;if(a===xi)g=(o+s)*f,_=-2*f;else if(a===Sa)g=s*f,_=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-h,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-m,l[2]=0,l[6]=0,l[10]=_,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const Fr=new Z,zn=new Et,Ux=new Z(0,0,0),Ix=new Z(1,1,1),Pi=new Z,Co=new Z,pn=new Z,Wf=new Et,$f=new uo;class Ei{constructor(e=0,t=0,i=0,r=Ei.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],u=r[9],f=r[2],h=r[6],m=r[10];switch(t){case"XYZ":this._y=Math.asin(tt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-tt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(tt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,m),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-tt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,m),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(tt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-tt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Wf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Wf,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return $f.setFromEuler(this),this.setFromQuaternion($f,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ei.DEFAULT_ORDER="XYZ";class wu{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Nx=0;const Xf=new Z,Or=new uo,ci=new Et,Ro=new Z,Ts=new Z,Fx=new Z,Ox=new uo,qf=new Z(1,0,0),Yf=new Z(0,1,0),Kf=new Z(0,0,1),jf={type:"added"},Bx={type:"removed"},Br={type:"childadded",child:null},El={type:"childremoved",child:null};class rn extends hs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Nx++}),this.uuid=co(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=rn.DEFAULT_UP.clone();const e=new Z,t=new Ei,i=new uo,r=new Z(1,1,1);function s(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Et},normalMatrix:{value:new Ke}}),this.matrix=new Et,this.matrixWorld=new Et,this.matrixAutoUpdate=rn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=rn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new wu,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Or.setFromAxisAngle(e,t),this.quaternion.multiply(Or),this}rotateOnWorldAxis(e,t){return Or.setFromAxisAngle(e,t),this.quaternion.premultiply(Or),this}rotateX(e){return this.rotateOnAxis(qf,e)}rotateY(e){return this.rotateOnAxis(Yf,e)}rotateZ(e){return this.rotateOnAxis(Kf,e)}translateOnAxis(e,t){return Xf.copy(e).applyQuaternion(this.quaternion),this.position.add(Xf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(qf,e)}translateY(e){return this.translateOnAxis(Yf,e)}translateZ(e){return this.translateOnAxis(Kf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ci.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Ro.copy(e):Ro.set(e,t,i);const r=this.parent;this.updateWorldMatrix(!0,!1),Ts.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ci.lookAt(Ts,Ro,this.up):ci.lookAt(Ro,Ts,this.up),this.quaternion.setFromRotationMatrix(ci),r&&(ci.extractRotation(r.matrixWorld),Or.setFromRotationMatrix(ci),this.quaternion.premultiply(Or.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(jf),Br.child=e,this.dispatchEvent(Br),Br.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Bx),El.child=e,this.dispatchEvent(El),El.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ci.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ci.multiply(e.parent.matrixWorld)),e.applyMatrix4(ci),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(jf),Br.child=e,this.dispatchEvent(Br),Br.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){const o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ts,e,Fx),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ts,Ox,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const f=l[c];s(e.shapes,f)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];r.animations.push(s(e.animations,l))}}if(t){const a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),f=o(e.shapes),h=o(e.skeletons),m=o(e.animations),g=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),f.length>0&&(i.shapes=f),h.length>0&&(i.skeletons=h),m.length>0&&(i.animations=m),g.length>0&&(i.nodes=g)}return i.object=r,i;function o(a){const l=[];for(const c in a){const u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}}rn.DEFAULT_UP=new Z(0,1,0);rn.DEFAULT_MATRIX_AUTO_UPDATE=!0;rn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Hn=new Z,ui=new Z,bl=new Z,fi=new Z,kr=new Z,zr=new Z,Zf=new Z,Tl=new Z,wl=new Z,Al=new Z,Cl=new At,Rl=new At,Pl=new At;class Cn{constructor(e=new Z,t=new Z,i=new Z){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),Hn.subVectors(e,t),r.cross(Hn);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){Hn.subVectors(r,t),ui.subVectors(i,t),bl.subVectors(e,t);const o=Hn.dot(Hn),a=Hn.dot(ui),l=Hn.dot(bl),c=ui.dot(ui),u=ui.dot(bl),f=o*c-a*a;if(f===0)return s.set(0,0,0),null;const h=1/f,m=(c*l-a*u)*h,g=(o*u-a*l)*h;return s.set(1-m-g,g,m)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,fi)===null?!1:fi.x>=0&&fi.y>=0&&fi.x+fi.y<=1}static getInterpolation(e,t,i,r,s,o,a,l){return this.getBarycoord(e,t,i,r,fi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,fi.x),l.addScaledVector(o,fi.y),l.addScaledVector(a,fi.z),l)}static getInterpolatedAttribute(e,t,i,r,s,o){return Cl.setScalar(0),Rl.setScalar(0),Pl.setScalar(0),Cl.fromBufferAttribute(e,t),Rl.fromBufferAttribute(e,i),Pl.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(Cl,s.x),o.addScaledVector(Rl,s.y),o.addScaledVector(Pl,s.z),o}static isFrontFacing(e,t,i,r){return Hn.subVectors(i,t),ui.subVectors(e,t),Hn.cross(ui).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Hn.subVectors(this.c,this.b),ui.subVectors(this.a,this.b),Hn.cross(ui).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Cn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Cn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return Cn.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return Cn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Cn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,r=this.b,s=this.c;let o,a;kr.subVectors(r,i),zr.subVectors(s,i),Tl.subVectors(e,i);const l=kr.dot(Tl),c=zr.dot(Tl);if(l<=0&&c<=0)return t.copy(i);wl.subVectors(e,r);const u=kr.dot(wl),f=zr.dot(wl);if(u>=0&&f<=u)return t.copy(r);const h=l*f-u*c;if(h<=0&&l>=0&&u<=0)return o=l/(l-u),t.copy(i).addScaledVector(kr,o);Al.subVectors(e,s);const m=kr.dot(Al),g=zr.dot(Al);if(g>=0&&m<=g)return t.copy(s);const _=m*c-l*g;if(_<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(i).addScaledVector(zr,a);const p=u*g-m*f;if(p<=0&&f-u>=0&&m-g>=0)return Zf.subVectors(s,r),a=(f-u)/(f-u+(m-g)),t.copy(r).addScaledVector(Zf,a);const d=1/(p+_+h);return o=_*d,a=h*d,t.copy(i).addScaledVector(kr,o).addScaledVector(zr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Hp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Li={h:0,s:0,l:0},Po={h:0,s:0,l:0};function Ll(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class Qe{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=wn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,st.toWorkingColorSpace(this,t),this}setRGB(e,t,i,r=st.workingColorSpace){return this.r=e,this.g=t,this.b=i,st.toWorkingColorSpace(this,r),this}setHSL(e,t,i,r=st.workingColorSpace){if(e=Mx(e,1),t=tt(t,0,1),i=tt(i,0,1),t===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=Ll(o,s,e+1/3),this.g=Ll(o,s,e),this.b=Ll(o,s,e-1/3)}return st.toWorkingColorSpace(this,r),this}setStyle(e,t=wn){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=wn){const i=Hp[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Mi(e.r),this.g=Mi(e.g),this.b=Mi(e.b),this}copyLinearToSRGB(e){return this.r=Qr(e.r),this.g=Qr(e.g),this.b=Qr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=wn){return st.fromWorkingColorSpace(Xt.copy(this),e),Math.round(tt(Xt.r*255,0,255))*65536+Math.round(tt(Xt.g*255,0,255))*256+Math.round(tt(Xt.b*255,0,255))}getHexString(e=wn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=st.workingColorSpace){st.fromWorkingColorSpace(Xt.copy(this),t);const i=Xt.r,r=Xt.g,s=Xt.b,o=Math.max(i,r,s),a=Math.min(i,r,s);let l,c;const u=(a+o)/2;if(a===o)l=0,c=0;else{const f=o-a;switch(c=u<=.5?f/(o+a):f/(2-o-a),o){case i:l=(r-s)/f+(r<s?6:0);break;case r:l=(s-i)/f+2;break;case s:l=(i-r)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=st.workingColorSpace){return st.fromWorkingColorSpace(Xt.copy(this),t),e.r=Xt.r,e.g=Xt.g,e.b=Xt.b,e}getStyle(e=wn){st.fromWorkingColorSpace(Xt.copy(this),e);const t=Xt.r,i=Xt.g,r=Xt.b;return e!==wn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Li),this.setHSL(Li.h+e,Li.s+t,Li.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Li),e.getHSL(Po);const i=pl(Li.h,Po.h,t),r=pl(Li.s,Po.s,t),s=pl(Li.l,Po.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Xt=new Qe;Qe.NAMES=Hp;let kx=0;class ps extends hs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:kx++}),this.uuid=co(),this.name="",this.type="Material",this.blending=Zr,this.side=Xi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ac,this.blendDst=lc,this.blendEquation=fr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Qe(0,0,0),this.blendAlpha=0,this.depthFunc=ns,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Of,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Lr,this.stencilZFail=Lr,this.stencilZPass=Lr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Zr&&(i.blending=this.blending),this.side!==Xi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==ac&&(i.blendSrc=this.blendSrc),this.blendDst!==lc&&(i.blendDst=this.blendDst),this.blendEquation!==fr&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==ns&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Of&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Lr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Lr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Lr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const o=[];for(const a in s){const l=s[a];delete l.metadata,o.push(l)}return o}if(t){const s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Yr extends ps{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ei,this.combine=Tp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Dt=new Z,Lo=new pt;let zx=0;class cn{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:zx++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Bf,this.updateRanges=[],this.gpuType=vi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Lo.fromBufferAttribute(this,t),Lo.applyMatrix3(e),this.setXY(t,Lo.x,Lo.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Dt.fromBufferAttribute(this,t),Dt.applyMatrix3(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Dt.fromBufferAttribute(this,t),Dt.applyMatrix4(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Dt.fromBufferAttribute(this,t),Dt.applyNormalMatrix(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Dt.fromBufferAttribute(this,t),Dt.transformDirection(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Ss(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=ln(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ss(t,this.array)),t}setX(e,t){return this.normalized&&(t=ln(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ss(t,this.array)),t}setY(e,t){return this.normalized&&(t=ln(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ss(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ln(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ss(t,this.array)),t}setW(e,t){return this.normalized&&(t=ln(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=ln(t,this.array),i=ln(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=ln(t,this.array),i=ln(i,this.array),r=ln(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=ln(t,this.array),i=ln(i,this.array),r=ln(r,this.array),s=ln(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Bf&&(e.usage=this.usage),e}}class Vp extends cn{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class Gp extends cn{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class Kt extends cn{constructor(e,t,i){super(new Float32Array(e),t,i)}}let Hx=0;const Tn=new Et,Dl=new rn,Hr=new Z,mn=new fo,ws=new fo,zt=new Z;class Mn extends hs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Hx++}),this.uuid=co(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Bp(e)?Gp:Vp)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new Ke().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Tn.makeRotationFromQuaternion(e),this.applyMatrix4(Tn),this}rotateX(e){return Tn.makeRotationX(e),this.applyMatrix4(Tn),this}rotateY(e){return Tn.makeRotationY(e),this.applyMatrix4(Tn),this}rotateZ(e){return Tn.makeRotationZ(e),this.applyMatrix4(Tn),this}translate(e,t,i){return Tn.makeTranslation(e,t,i),this.applyMatrix4(Tn),this}scale(e,t,i){return Tn.makeScale(e,t,i),this.applyMatrix4(Tn),this}lookAt(e){return Dl.lookAt(e),Dl.updateMatrix(),this.applyMatrix4(Dl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Hr).negate(),this.translate(Hr.x,Hr.y,Hr.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Kt(i,3))}else{const i=Math.min(e.length,t.count);for(let r=0;r<i;r++){const s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new fo);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Z(-1/0,-1/0,-1/0),new Z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){const s=t[i];mn.setFromBufferAttribute(s),this.morphTargetsRelative?(zt.addVectors(this.boundingBox.min,mn.min),this.boundingBox.expandByPoint(zt),zt.addVectors(this.boundingBox.max,mn.max),this.boundingBox.expandByPoint(zt)):(this.boundingBox.expandByPoint(mn.min),this.boundingBox.expandByPoint(mn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ho);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Z,1/0);return}if(e){const i=this.boundingSphere.center;if(mn.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){const a=t[s];ws.setFromBufferAttribute(a),this.morphTargetsRelative?(zt.addVectors(mn.min,ws.min),mn.expandByPoint(zt),zt.addVectors(mn.max,ws.max),mn.expandByPoint(zt)):(mn.expandByPoint(ws.min),mn.expandByPoint(ws.max))}mn.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)zt.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(zt));if(t)for(let s=0,o=t.length;s<o;s++){const a=t[s],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)zt.fromBufferAttribute(a,c),l&&(Hr.fromBufferAttribute(e,c),zt.add(Hr)),r=Math.max(r,i.distanceToSquared(zt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new cn(new Float32Array(4*i.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let L=0;L<i.count;L++)a[L]=new Z,l[L]=new Z;const c=new Z,u=new Z,f=new Z,h=new pt,m=new pt,g=new pt,_=new Z,p=new Z;function d(L,S,x){c.fromBufferAttribute(i,L),u.fromBufferAttribute(i,S),f.fromBufferAttribute(i,x),h.fromBufferAttribute(s,L),m.fromBufferAttribute(s,S),g.fromBufferAttribute(s,x),u.sub(c),f.sub(c),m.sub(h),g.sub(h);const U=1/(m.x*g.y-g.x*m.y);isFinite(U)&&(_.copy(u).multiplyScalar(g.y).addScaledVector(f,-m.y).multiplyScalar(U),p.copy(f).multiplyScalar(m.x).addScaledVector(u,-g.x).multiplyScalar(U),a[L].add(_),a[S].add(_),a[x].add(_),l[L].add(p),l[S].add(p),l[x].add(p))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let L=0,S=M.length;L<S;++L){const x=M[L],U=x.start,w=x.count;for(let I=U,O=U+w;I<O;I+=3)d(e.getX(I+0),e.getX(I+1),e.getX(I+2))}const y=new Z,E=new Z,D=new Z,P=new Z;function C(L){D.fromBufferAttribute(r,L),P.copy(D);const S=a[L];y.copy(S),y.sub(D.multiplyScalar(D.dot(S))).normalize(),E.crossVectors(P,S);const U=E.dot(l[L])<0?-1:1;o.setXYZW(L,y.x,y.y,y.z,U)}for(let L=0,S=M.length;L<S;++L){const x=M[L],U=x.start,w=x.count;for(let I=U,O=U+w;I<O;I+=3)C(e.getX(I+0)),C(e.getX(I+1)),C(e.getX(I+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new cn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let h=0,m=i.count;h<m;h++)i.setXYZ(h,0,0,0);const r=new Z,s=new Z,o=new Z,a=new Z,l=new Z,c=new Z,u=new Z,f=new Z;if(e)for(let h=0,m=e.count;h<m;h+=3){const g=e.getX(h+0),_=e.getX(h+1),p=e.getX(h+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,_),o.fromBufferAttribute(t,p),u.subVectors(o,s),f.subVectors(r,s),u.cross(f),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,p),a.add(u),l.add(u),c.add(u),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let h=0,m=t.count;h<m;h+=3)r.fromBufferAttribute(t,h+0),s.fromBufferAttribute(t,h+1),o.fromBufferAttribute(t,h+2),u.subVectors(o,s),f.subVectors(r,s),u.cross(f),i.setXYZ(h+0,u.x,u.y,u.z),i.setXYZ(h+1,u.x,u.y,u.z),i.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)zt.fromBufferAttribute(e,t),zt.normalize(),e.setXYZ(t,zt.x,zt.y,zt.z)}toNonIndexed(){function e(a,l){const c=a.array,u=a.itemSize,f=a.normalized,h=new c.constructor(l.length*u);let m=0,g=0;for(let _=0,p=l.length;_<p;_++){a.isInterleavedBufferAttribute?m=l[_]*a.data.stride+a.offset:m=l[_]*u;for(let d=0;d<u;d++)h[g++]=c[m++]}return new cn(h,u,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Mn,i=this.index.array,r=this.attributes;for(const a in r){const l=r[a],c=e(l,i);t.setAttribute(a,c)}const s=this.morphAttributes;for(const a in s){const l=[],c=s[a];for(let u=0,f=c.length;u<f;u++){const h=c[u],m=e(h,i);l.push(m)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let f=0,h=c.length;f<h;f++){const m=c[f];u.push(m.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone(t));const r=e.attributes;for(const c in r){const u=r[c];this.setAttribute(c,u.clone(t))}const s=e.morphAttributes;for(const c in s){const u=[],f=s[c];for(let h=0,m=f.length;h<m;h++)u.push(f[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let c=0,u=o.length;c<u;c++){const f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Jf=new Et,tr=new Ka,Do=new ho,Qf=new Z,Uo=new Z,Io=new Z,No=new Z,Ul=new Z,Fo=new Z,ed=new Z,Oo=new Z;class tn extends rn{constructor(e=new Mn,t=new Yr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(r,e);const a=this.morphTargetInfluences;if(s&&a){Fo.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const u=a[l],f=s[l];u!==0&&(Ul.fromBufferAttribute(f,e),o?Fo.addScaledVector(Ul,u):Fo.addScaledVector(Ul.sub(t),u))}t.add(Fo)}return t}raycast(e,t){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Do.copy(i.boundingSphere),Do.applyMatrix4(s),tr.copy(e.ray).recast(e.near),!(Do.containsPoint(tr.origin)===!1&&(tr.intersectSphere(Do,Qf)===null||tr.origin.distanceToSquared(Qf)>(e.far-e.near)**2))&&(Jf.copy(s).invert(),tr.copy(e.ray).applyMatrix4(Jf),!(i.boundingBox!==null&&tr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,tr)))}_computeIntersections(e,t,i){let r;const s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,f=s.attributes.normal,h=s.groups,m=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=h.length;g<_;g++){const p=h[g],d=o[p.materialIndex],M=Math.max(p.start,m.start),y=Math.min(a.count,Math.min(p.start+p.count,m.start+m.count));for(let E=M,D=y;E<D;E+=3){const P=a.getX(E),C=a.getX(E+1),L=a.getX(E+2);r=Bo(this,d,e,i,c,u,f,P,C,L),r&&(r.faceIndex=Math.floor(E/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{const g=Math.max(0,m.start),_=Math.min(a.count,m.start+m.count);for(let p=g,d=_;p<d;p+=3){const M=a.getX(p),y=a.getX(p+1),E=a.getX(p+2);r=Bo(this,o,e,i,c,u,f,M,y,E),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,_=h.length;g<_;g++){const p=h[g],d=o[p.materialIndex],M=Math.max(p.start,m.start),y=Math.min(l.count,Math.min(p.start+p.count,m.start+m.count));for(let E=M,D=y;E<D;E+=3){const P=E,C=E+1,L=E+2;r=Bo(this,d,e,i,c,u,f,P,C,L),r&&(r.faceIndex=Math.floor(E/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{const g=Math.max(0,m.start),_=Math.min(l.count,m.start+m.count);for(let p=g,d=_;p<d;p+=3){const M=p,y=p+1,E=p+2;r=Bo(this,o,e,i,c,u,f,M,y,E),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}}}function Vx(n,e,t,i,r,s,o,a){let l;if(e.side===dn?l=i.intersectTriangle(o,s,r,!0,a):l=i.intersectTriangle(r,s,o,e.side===Xi,a),l===null)return null;Oo.copy(a),Oo.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(Oo);return c<t.near||c>t.far?null:{distance:c,point:Oo.clone(),object:n}}function Bo(n,e,t,i,r,s,o,a,l,c){n.getVertexPosition(a,Uo),n.getVertexPosition(l,Io),n.getVertexPosition(c,No);const u=Vx(n,e,t,i,Uo,Io,No,ed);if(u){const f=new Z;Cn.getBarycoord(ed,Uo,Io,No,f),r&&(u.uv=Cn.getInterpolatedAttribute(r,a,l,c,f,new pt)),s&&(u.uv1=Cn.getInterpolatedAttribute(s,a,l,c,f,new pt)),o&&(u.normal=Cn.getInterpolatedAttribute(o,a,l,c,f,new Z),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const h={a,b:l,c,normal:new Z,materialIndex:0};Cn.getNormal(Uo,Io,No,h.normal),u.face=h,u.barycoord=f}return u}class po extends Mn{constructor(e=1,t=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const l=[],c=[],u=[],f=[];let h=0,m=0;g("z","y","x",-1,-1,i,t,e,o,s,0),g("z","y","x",1,-1,i,t,-e,o,s,1),g("x","z","y",1,1,e,i,t,r,o,2),g("x","z","y",1,-1,e,i,-t,r,o,3),g("x","y","z",1,-1,e,t,i,r,s,4),g("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new Kt(c,3)),this.setAttribute("normal",new Kt(u,3)),this.setAttribute("uv",new Kt(f,2));function g(_,p,d,M,y,E,D,P,C,L,S){const x=E/C,U=D/L,w=E/2,I=D/2,O=P/2,$=C+1,k=L+1;let K=0,W=0;const pe=new Z;for(let ve=0;ve<k;ve++){const Ee=ve*U-I;for(let Ue=0;Ue<$;Ue++){const We=Ue*x-w;pe[_]=We*M,pe[p]=Ee*y,pe[d]=O,c.push(pe.x,pe.y,pe.z),pe[_]=0,pe[p]=0,pe[d]=P>0?1:-1,u.push(pe.x,pe.y,pe.z),f.push(Ue/C),f.push(1-ve/L),K+=1}}for(let ve=0;ve<L;ve++)for(let Ee=0;Ee<C;Ee++){const Ue=h+Ee+$*ve,We=h+Ee+$*(ve+1),se=h+(Ee+1)+$*(ve+1),V=h+(Ee+1)+$*ve;l.push(Ue,We,V),l.push(We,se,V),W+=6}a.addGroup(m,W,S),m+=W,h+=K}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new po(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function ls(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function Jt(n){const e={};for(let t=0;t<n.length;t++){const i=ls(n[t]);for(const r in i)e[r]=i[r]}return e}function Gx(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Wp(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:st.workingColorSpace}const Wx={clone:ls,merge:Jt};var $x=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Xx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Fn extends ps{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=$x,this.fragmentShader=Xx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ls(e.uniforms),this.uniformsGroups=Gx(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class $p extends rn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Et,this.projectionMatrix=new Et,this.projectionMatrixInverse=new Et,this.coordinateSystem=xi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Di=new Z,td=new pt,nd=new pt;class An extends $p{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=$c*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(ia*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return $c*2*Math.atan(Math.tan(ia*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Di.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Di.x,Di.y).multiplyScalar(-e/Di.z),Di.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Di.x,Di.y).multiplyScalar(-e/Di.z)}getViewSize(e,t){return this.getViewBounds(e,td,nd),t.subVectors(nd,td)}setViewOffset(e,t,i,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(ia*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*i/c,r*=o.width/l,i*=o.height/c}const a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Vr=-90,Gr=1;class qx extends rn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new An(Vr,Gr,e,t);r.layers=this.layers,this.add(r);const s=new An(Vr,Gr,e,t);s.layers=this.layers,this.add(s);const o=new An(Vr,Gr,e,t);o.layers=this.layers,this.add(o);const a=new An(Vr,Gr,e,t);a.layers=this.layers,this.add(a);const l=new An(Vr,Gr,e,t);l.layers=this.layers,this.add(l);const c=new An(Vr,Gr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,r,s,o,a,l]=t;for(const c of t)this.remove(c);if(e===xi)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Sa)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,l,c,u]=this.children,f=e.getRenderTarget(),h=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,s),e.setRenderTarget(i,1,r),e.render(t,o),e.setRenderTarget(i,2,r),e.render(t,a),e.setRenderTarget(i,3,r),e.render(t,l),e.setRenderTarget(i,4,r),e.render(t,c),i.texture.generateMipmaps=_,e.setRenderTarget(i,5,r),e.render(t,u),e.setRenderTarget(f,h,m),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class Xp extends nn{constructor(e,t,i,r,s,o,a,l,c,u){e=e!==void 0?e:[],t=t!==void 0?t:is,super(e,t,i,r,s,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Yx extends Er{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Xp(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Pn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new po(5,5,5),s=new Fn({name:"CubemapFromEquirect",uniforms:ls(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:dn,blending:Hi});s.uniforms.tEquirect.value=t;const o=new tn(r,s),a=t.minFilter;return t.minFilter===mr&&(t.minFilter=Pn),new qx(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,i,r){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(s)}}class Kr extends rn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Kx={type:"move"};class Il{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Kr,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Kr,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Kr,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Z),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(const _ of e.hand.values()){const p=t.getJointPose(_,i),d=this._getHandJoint(c,_);p!==null&&(d.matrix.fromArray(p.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=p.radius),d.visible=p!==null}const u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],h=u.position.distanceTo(f.position),m=.02,g=.005;c.inputState.pinching&&h>m+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=m-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Kx)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new Kr;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}class id extends rn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ei,this.environmentIntensity=1,this.environmentRotation=new Ei,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class jx extends nn{constructor(e=null,t=1,i=1,r,s,o,a,l,c=xn,u=xn,f,h){super(null,o,a,l,c,u,r,s,f,h),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Nl=new Z,Zx=new Z,Jx=new Ke;class ar{constructor(e=new Z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const r=Nl.subVectors(i,t).cross(Zx.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(Nl),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||Jx.getNormalMatrix(e),r=this.coplanarPoint(Nl).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const nr=new ho,ko=new Z;class qp{constructor(e=new ar,t=new ar,i=new ar,r=new ar,s=new ar,o=new ar){this.planes=[e,t,i,r,s,o]}set(e,t,i,r,s,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=xi){const i=this.planes,r=e.elements,s=r[0],o=r[1],a=r[2],l=r[3],c=r[4],u=r[5],f=r[6],h=r[7],m=r[8],g=r[9],_=r[10],p=r[11],d=r[12],M=r[13],y=r[14],E=r[15];if(i[0].setComponents(l-s,h-c,p-m,E-d).normalize(),i[1].setComponents(l+s,h+c,p+m,E+d).normalize(),i[2].setComponents(l+o,h+u,p+g,E+M).normalize(),i[3].setComponents(l-o,h-u,p-g,E-M).normalize(),i[4].setComponents(l-a,h-f,p-_,E-y).normalize(),t===xi)i[5].setComponents(l+a,h+f,p+_,E+y).normalize();else if(t===Sa)i[5].setComponents(a,f,_,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),nr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),nr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(nr)}intersectsSprite(e){return nr.center.set(0,0,0),nr.radius=.7071067811865476,nr.applyMatrix4(e.matrixWorld),this.intersectsSphere(nr)}intersectsSphere(e){const t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const r=t[i];if(ko.x=r.normal.x>0?e.max.x:e.min.x,ko.y=r.normal.y>0?e.max.y:e.min.y,ko.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(ko)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Yp extends ps{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Qe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const ba=new Z,Ta=new Z,rd=new Et,As=new Ka,zo=new ho,Fl=new Z,sd=new Z;class Qx extends rn{constructor(e=new Mn,t=new Yp){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[0];for(let r=1,s=t.count;r<s;r++)ba.fromBufferAttribute(t,r-1),Ta.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=ba.distanceTo(Ta);e.setAttribute("lineDistance",new Kt(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const i=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),zo.copy(i.boundingSphere),zo.applyMatrix4(r),zo.radius+=s,e.ray.intersectsSphere(zo)===!1)return;rd.copy(r).invert(),As.copy(e.ray).applyMatrix4(rd);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=i.index,h=i.attributes.position;if(u!==null){const m=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let _=m,p=g-1;_<p;_+=c){const d=u.getX(_),M=u.getX(_+1),y=Ho(this,e,As,l,d,M,_);y&&t.push(y)}if(this.isLineLoop){const _=u.getX(g-1),p=u.getX(m),d=Ho(this,e,As,l,_,p,g-1);d&&t.push(d)}}else{const m=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let _=m,p=g-1;_<p;_+=c){const d=Ho(this,e,As,l,_,_+1,_);d&&t.push(d)}if(this.isLineLoop){const _=Ho(this,e,As,l,g-1,m,g-1);_&&t.push(_)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function Ho(n,e,t,i,r,s,o){const a=n.geometry.attributes.position;if(ba.fromBufferAttribute(a,r),Ta.fromBufferAttribute(a,s),t.distanceSqToSegment(ba,Ta,Fl,sd)>i)return;Fl.applyMatrix4(n.matrixWorld);const c=e.ray.origin.distanceTo(Fl);if(!(c<e.near||c>e.far))return{distance:c,point:sd.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}const od=new Z,ad=new Z;class ld extends Qx{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[];for(let r=0,s=t.count;r<s;r+=2)od.fromBufferAttribute(t,r),ad.fromBufferAttribute(t,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+od.distanceTo(ad);e.setAttribute("lineDistance",new Kt(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class ey extends ps{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Qe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const cd=new Et,Xc=new Ka,Vo=new ho,Go=new Z;class ty extends rn{constructor(e=new Mn,t=new ey){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const i=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Vo.copy(i.boundingSphere),Vo.applyMatrix4(r),Vo.radius+=s,e.ray.intersectsSphere(Vo)===!1)return;cd.copy(r).invert(),Xc.copy(e.ray).applyMatrix4(cd);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,f=i.attributes.position;if(c!==null){const h=Math.max(0,o.start),m=Math.min(c.count,o.start+o.count);for(let g=h,_=m;g<_;g++){const p=c.getX(g);Go.fromBufferAttribute(f,p),ud(Go,p,l,r,e,t,this)}}else{const h=Math.max(0,o.start),m=Math.min(f.count,o.start+o.count);for(let g=h,_=m;g<_;g++)Go.fromBufferAttribute(f,g),ud(Go,g,l,r,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function ud(n,e,t,i,r,s,o){const a=Xc.distanceSqToPoint(n);if(a<t){const l=new Z;Xc.closestPointToPoint(n,l),l.applyMatrix4(i);const c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class Kp extends nn{constructor(e,t,i,r,s,o,a,l,c,u=Jr){if(u!==Jr&&u!==os)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&u===Jr&&(i=Sr),i===void 0&&u===os&&(i=ss),super(null,r,s,o,a,l,u,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:xn,this.minFilter=l!==void 0?l:xn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const Wo=new Z,$o=new Z,Ol=new Z,Xo=new Cn;class ny extends Mn{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){const r=Math.pow(10,4),s=Math.cos(ia*t),o=e.getIndex(),a=e.getAttribute("position"),l=o?o.count:a.count,c=[0,0,0],u=["a","b","c"],f=new Array(3),h={},m=[];for(let g=0;g<l;g+=3){o?(c[0]=o.getX(g),c[1]=o.getX(g+1),c[2]=o.getX(g+2)):(c[0]=g,c[1]=g+1,c[2]=g+2);const{a:_,b:p,c:d}=Xo;if(_.fromBufferAttribute(a,c[0]),p.fromBufferAttribute(a,c[1]),d.fromBufferAttribute(a,c[2]),Xo.getNormal(Ol),f[0]=`${Math.round(_.x*r)},${Math.round(_.y*r)},${Math.round(_.z*r)}`,f[1]=`${Math.round(p.x*r)},${Math.round(p.y*r)},${Math.round(p.z*r)}`,f[2]=`${Math.round(d.x*r)},${Math.round(d.y*r)},${Math.round(d.z*r)}`,!(f[0]===f[1]||f[1]===f[2]||f[2]===f[0]))for(let M=0;M<3;M++){const y=(M+1)%3,E=f[M],D=f[y],P=Xo[u[M]],C=Xo[u[y]],L=`${E}_${D}`,S=`${D}_${E}`;S in h&&h[S]?(Ol.dot(h[S].normal)<=s&&(m.push(P.x,P.y,P.z),m.push(C.x,C.y,C.z)),h[S]=null):L in h||(h[L]={index0:c[M],index1:c[y],normal:Ol.clone()})}}for(const g in h)if(h[g]){const{index0:_,index1:p}=h[g];Wo.fromBufferAttribute(a,_),$o.fromBufferAttribute(a,p),m.push(Wo.x,Wo.y,Wo.z),m.push($o.x,$o.y,$o.z)}this.setAttribute("position",new Kt(m,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}}class br extends Mn{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};const s=e/2,o=t/2,a=Math.floor(i),l=Math.floor(r),c=a+1,u=l+1,f=e/a,h=t/l,m=[],g=[],_=[],p=[];for(let d=0;d<u;d++){const M=d*h-o;for(let y=0;y<c;y++){const E=y*f-s;g.push(E,-M,0),_.push(0,0,1),p.push(y/a),p.push(1-d/l)}}for(let d=0;d<l;d++)for(let M=0;M<a;M++){const y=M+c*d,E=M+c*(d+1),D=M+1+c*(d+1),P=M+1+c*d;m.push(y,E,P),m.push(E,D,P)}this.setIndex(m),this.setAttribute("position",new Kt(g,3)),this.setAttribute("normal",new Kt(_,3)),this.setAttribute("uv",new Kt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new br(e.width,e.height,e.widthSegments,e.heightSegments)}}class Au extends Mn{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(o+a,Math.PI);let c=0;const u=[],f=new Z,h=new Z,m=[],g=[],_=[],p=[];for(let d=0;d<=i;d++){const M=[],y=d/i;let E=0;d===0&&o===0?E=.5/t:d===i&&l===Math.PI&&(E=-.5/t);for(let D=0;D<=t;D++){const P=D/t;f.x=-e*Math.cos(r+P*s)*Math.sin(o+y*a),f.y=e*Math.cos(o+y*a),f.z=e*Math.sin(r+P*s)*Math.sin(o+y*a),g.push(f.x,f.y,f.z),h.copy(f).normalize(),_.push(h.x,h.y,h.z),p.push(P+E,1-y),M.push(c++)}u.push(M)}for(let d=0;d<i;d++)for(let M=0;M<t;M++){const y=u[d][M+1],E=u[d][M],D=u[d+1][M],P=u[d+1][M+1];(d!==0||o>0)&&m.push(y,E,P),(d!==i-1||l<Math.PI)&&m.push(E,D,P)}this.setIndex(m),this.setAttribute("position",new Kt(g,3)),this.setAttribute("normal",new Kt(_,3)),this.setAttribute("uv",new Kt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Au(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class iy extends ps{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ux,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class ry extends ps{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class jp extends $p{constructor(e=-1,t=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,o=i+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class sy extends An{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e,this.index=0}}class oy{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=fd(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=fd();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function fd(){return performance.now()}const dd=new Et;class ay{constructor(e,t,i=0,r=1/0){this.ray=new Ka(e,t),this.near=i,this.far=r,this.camera=null,this.layers=new wu,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return dd.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(dd),this}intersectObject(e,t=!0,i=[]){return qc(e,this,i,t),i.sort(hd),i}intersectObjects(e,t=!0,i=[]){for(let r=0,s=e.length;r<s;r++)qc(e[r],this,i,t);return i.sort(hd),i}}function hd(n,e){return n.distance-e.distance}function qc(n,e,t,i){let r=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(r=!1),r===!0&&i===!0){const s=n.children;for(let o=0,a=s.length;o<a;o++)qc(s[o],e,t,!0)}}function pd(n,e,t,i){const r=ly(i);switch(t){case Pp:return n*e;case Dp:return n*e;case Up:return n*e*2;case Ip:return n*e/r.components*r.byteLength;case Eu:return n*e/r.components*r.byteLength;case Np:return n*e*2/r.components*r.byteLength;case bu:return n*e*2/r.components*r.byteLength;case Lp:return n*e*3/r.components*r.byteLength;case Ln:return n*e*4/r.components*r.byteLength;case Tu:return n*e*4/r.components*r.byteLength;case Jo:case Qo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case ea:case ta:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case yc:case Sc:return Math.max(n,16)*Math.max(e,8)/4;case xc:case Mc:return Math.max(n,8)*Math.max(e,8)/2;case Ec:case bc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Tc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case wc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ac:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Cc:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Rc:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Pc:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Lc:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Dc:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Uc:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Ic:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Nc:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Fc:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Oc:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Bc:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case kc:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case na:case zc:case Hc:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Fp:case Vc:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Gc:case Wc:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function ly(n){switch(n){case Si:case Ap:return{byteLength:1,components:1};case to:case Cp:case lo:return{byteLength:2,components:1};case Mu:case Su:return{byteLength:2,components:4};case Sr:case yu:case vi:return{byteLength:4,components:1};case Rp:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:xu}}));typeof window!="undefined"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=xu);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Zp(){let n=null,e=!1,t=null,i=null;function r(s,o){t(s,o),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function cy(n){const e=new WeakMap;function t(a,l){const c=a.array,u=a.usage,f=c.byteLength,h=n.createBuffer();n.bindBuffer(l,h),n.bufferData(l,c,u),a.onUploadCallback();let m;if(c instanceof Float32Array)m=n.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?m=n.HALF_FLOAT:m=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=n.SHORT;else if(c instanceof Uint32Array)m=n.UNSIGNED_INT;else if(c instanceof Int32Array)m=n.INT;else if(c instanceof Int8Array)m=n.BYTE;else if(c instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function i(a,l,c){const u=l.array,f=l.updateRanges;if(n.bindBuffer(c,a),f.length===0)n.bufferSubData(c,0,u);else{f.sort((m,g)=>m.start-g.start);let h=0;for(let m=1;m<f.length;m++){const g=f[h],_=f[m];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++h,f[h]=_)}f.length=h+1;for(let m=0,g=f.length;m<g;m++){const _=f[m];n.bufferSubData(c,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}var uy=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,fy=`#ifdef USE_ALPHAHASH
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
#endif`,dy=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,hy=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,py=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,my=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,gy=`#ifdef USE_AOMAP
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
#endif`,_y=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,vy=`#ifdef USE_BATCHING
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
#endif`,xy=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,yy=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,My=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Sy=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ey=`#ifdef USE_IRIDESCENCE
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
#endif`,by=`#ifdef USE_BUMPMAP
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
#endif`,Ty=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,wy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ay=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Cy=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ry=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Py=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Ly=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Dy=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Uy=`#define PI 3.141592653589793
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
} // validated`,Iy=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Ny=`vec3 transformedNormal = objectNormal;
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
#endif`,Fy=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Oy=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,By=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ky=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,zy="gl_FragColor = linearToOutputTexel( gl_FragColor );",Hy=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Vy=`#ifdef USE_ENVMAP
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
#endif`,Gy=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Wy=`#ifdef USE_ENVMAP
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
#endif`,$y=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Xy=`#ifdef USE_ENVMAP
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
#endif`,qy=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Yy=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ky=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,jy=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Zy=`#ifdef USE_GRADIENTMAP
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
}`,Jy=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Qy=`LambertMaterial material;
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
#endif`,yM=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,MM=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,SM=`#ifdef USE_INSTANCING_MORPH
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
vec3 nonPerturbedNormal = normal;`,CM=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,RM=`#ifndef FLAT_SHADED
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
#endif`,$M=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,XM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
}`,yS=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,MS=`uniform float scale;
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
}`,SS=`uniform vec3 diffuse;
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
}`,CS=`#define MATCAP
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
}`,RS=`#define NORMAL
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
}`,je={alphahash_fragment:uy,alphahash_pars_fragment:fy,alphamap_fragment:dy,alphamap_pars_fragment:hy,alphatest_fragment:py,alphatest_pars_fragment:my,aomap_fragment:gy,aomap_pars_fragment:_y,batching_pars_vertex:vy,batching_vertex:xy,begin_vertex:yy,beginnormal_vertex:My,bsdfs:Sy,iridescence_fragment:Ey,bumpmap_pars_fragment:by,clipping_planes_fragment:Ty,clipping_planes_pars_fragment:wy,clipping_planes_pars_vertex:Ay,clipping_planes_vertex:Cy,color_fragment:Ry,color_pars_fragment:Py,color_pars_vertex:Ly,color_vertex:Dy,common:Uy,cube_uv_reflection_fragment:Iy,defaultnormal_vertex:Ny,displacementmap_pars_vertex:Fy,displacementmap_vertex:Oy,emissivemap_fragment:By,emissivemap_pars_fragment:ky,colorspace_fragment:zy,colorspace_pars_fragment:Hy,envmap_fragment:Vy,envmap_common_pars_fragment:Gy,envmap_pars_fragment:Wy,envmap_pars_vertex:$y,envmap_physical_pars_fragment:nM,envmap_vertex:Xy,fog_vertex:qy,fog_pars_vertex:Yy,fog_fragment:Ky,fog_pars_fragment:jy,gradientmap_pars_fragment:Zy,lightmap_pars_fragment:Jy,lights_lambert_fragment:Qy,lights_lambert_pars_fragment:eM,lights_pars_begin:tM,lights_toon_fragment:iM,lights_toon_pars_fragment:rM,lights_phong_fragment:sM,lights_phong_pars_fragment:oM,lights_physical_fragment:aM,lights_physical_pars_fragment:lM,lights_fragment_begin:cM,lights_fragment_maps:uM,lights_fragment_end:fM,logdepthbuf_fragment:dM,logdepthbuf_pars_fragment:hM,logdepthbuf_pars_vertex:pM,logdepthbuf_vertex:mM,map_fragment:gM,map_pars_fragment:_M,map_particle_fragment:vM,map_particle_pars_fragment:xM,metalnessmap_fragment:yM,metalnessmap_pars_fragment:MM,morphinstance_vertex:SM,morphcolor_vertex:EM,morphnormal_vertex:bM,morphtarget_pars_vertex:TM,morphtarget_vertex:wM,normal_fragment_begin:AM,normal_fragment_maps:CM,normal_pars_fragment:RM,normal_pars_vertex:PM,normal_vertex:LM,normalmap_pars_fragment:DM,clearcoat_normal_fragment_begin:UM,clearcoat_normal_fragment_maps:IM,clearcoat_pars_fragment:NM,iridescence_pars_fragment:FM,opaque_fragment:OM,packing:BM,premultiplied_alpha_fragment:kM,project_vertex:zM,dithering_fragment:HM,dithering_pars_fragment:VM,roughnessmap_fragment:GM,roughnessmap_pars_fragment:WM,shadowmap_pars_fragment:$M,shadowmap_pars_vertex:XM,shadowmap_vertex:qM,shadowmask_pars_fragment:YM,skinbase_vertex:KM,skinning_pars_vertex:jM,skinning_vertex:ZM,skinnormal_vertex:JM,specularmap_fragment:QM,specularmap_pars_fragment:eS,tonemapping_fragment:tS,tonemapping_pars_fragment:nS,transmission_fragment:iS,transmission_pars_fragment:rS,uv_pars_fragment:sS,uv_pars_vertex:oS,uv_vertex:aS,worldpos_vertex:lS,background_vert:cS,background_frag:uS,backgroundCube_vert:fS,backgroundCube_frag:dS,cube_vert:hS,cube_frag:pS,depth_vert:mS,depth_frag:gS,distanceRGBA_vert:_S,distanceRGBA_frag:vS,equirect_vert:xS,equirect_frag:yS,linedashed_vert:MS,linedashed_frag:SS,meshbasic_vert:ES,meshbasic_frag:bS,meshlambert_vert:TS,meshlambert_frag:wS,meshmatcap_vert:AS,meshmatcap_frag:CS,meshnormal_vert:RS,meshnormal_frag:PS,meshphong_vert:LS,meshphong_frag:DS,meshphysical_vert:US,meshphysical_frag:IS,meshtoon_vert:NS,meshtoon_frag:FS,points_vert:OS,points_frag:BS,shadow_vert:kS,shadow_frag:zS,sprite_vert:HS,sprite_frag:VS},Se={common:{diffuse:{value:new Qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ke}},envmap:{envMap:{value:null},envMapRotation:{value:new Ke},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ke}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ke}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ke},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ke},normalScale:{value:new pt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ke},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ke}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ke}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ke}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Qe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0},uvTransform:{value:new Ke}},sprite:{diffuse:{value:new Qe(16777215)},opacity:{value:1},center:{value:new pt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}}},Qn={basic:{uniforms:Jt([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.fog]),vertexShader:je.meshbasic_vert,fragmentShader:je.meshbasic_frag},lambert:{uniforms:Jt([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new Qe(0)}}]),vertexShader:je.meshlambert_vert,fragmentShader:je.meshlambert_frag},phong:{uniforms:Jt([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new Qe(0)},specular:{value:new Qe(1118481)},shininess:{value:30}}]),vertexShader:je.meshphong_vert,fragmentShader:je.meshphong_frag},standard:{uniforms:Jt([Se.common,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.roughnessmap,Se.metalnessmap,Se.fog,Se.lights,{emissive:{value:new Qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag},toon:{uniforms:Jt([Se.common,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.gradientmap,Se.fog,Se.lights,{emissive:{value:new Qe(0)}}]),vertexShader:je.meshtoon_vert,fragmentShader:je.meshtoon_frag},matcap:{uniforms:Jt([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,{matcap:{value:null}}]),vertexShader:je.meshmatcap_vert,fragmentShader:je.meshmatcap_frag},points:{uniforms:Jt([Se.points,Se.fog]),vertexShader:je.points_vert,fragmentShader:je.points_frag},dashed:{uniforms:Jt([Se.common,Se.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:je.linedashed_vert,fragmentShader:je.linedashed_frag},depth:{uniforms:Jt([Se.common,Se.displacementmap]),vertexShader:je.depth_vert,fragmentShader:je.depth_frag},normal:{uniforms:Jt([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,{opacity:{value:1}}]),vertexShader:je.meshnormal_vert,fragmentShader:je.meshnormal_frag},sprite:{uniforms:Jt([Se.sprite,Se.fog]),vertexShader:je.sprite_vert,fragmentShader:je.sprite_frag},background:{uniforms:{uvTransform:{value:new Ke},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:je.background_vert,fragmentShader:je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ke}},vertexShader:je.backgroundCube_vert,fragmentShader:je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:je.cube_vert,fragmentShader:je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:je.equirect_vert,fragmentShader:je.equirect_frag},distanceRGBA:{uniforms:Jt([Se.common,Se.displacementmap,{referencePosition:{value:new Z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:je.distanceRGBA_vert,fragmentShader:je.distanceRGBA_frag},shadow:{uniforms:Jt([Se.lights,Se.fog,{color:{value:new Qe(0)},opacity:{value:1}}]),vertexShader:je.shadow_vert,fragmentShader:je.shadow_frag}};Qn.physical={uniforms:Jt([Qn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ke},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ke},clearcoatNormalScale:{value:new pt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ke},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ke},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ke},sheen:{value:0},sheenColor:{value:new Qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ke},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ke},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ke},transmissionSamplerSize:{value:new pt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ke},attenuationDistance:{value:0},attenuationColor:{value:new Qe(0)},specularColor:{value:new Qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ke},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ke},anisotropyVector:{value:new pt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ke}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag};const qo={r:0,b:0,g:0},ir=new Ei,GS=new Et;function WS(n,e,t,i,r,s,o){const a=new Qe(0);let l=s===!0?0:1,c,u,f=null,h=0,m=null;function g(y){let E=y.isScene===!0?y.background:null;return E&&E.isTexture&&(E=(y.backgroundBlurriness>0?t:e).get(E)),E}function _(y){let E=!1;const D=g(y);D===null?d(a,l):D&&D.isColor&&(d(D,1),E=!0);const P=n.xr.getEnvironmentBlendMode();P==="additive"?i.buffers.color.setClear(0,0,0,1,o):P==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||E)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function p(y,E){const D=g(E);D&&(D.isCubeTexture||D.mapping===Ya)?(u===void 0&&(u=new tn(new po(1,1,1),new Fn({name:"BackgroundCubeMaterial",uniforms:ls(Qn.backgroundCube.uniforms),vertexShader:Qn.backgroundCube.vertexShader,fragmentShader:Qn.backgroundCube.fragmentShader,side:dn,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(P,C,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),ir.copy(E.backgroundRotation),ir.x*=-1,ir.y*=-1,ir.z*=-1,D.isCubeTexture&&D.isRenderTargetTexture===!1&&(ir.y*=-1,ir.z*=-1),u.material.uniforms.envMap.value=D,u.material.uniforms.flipEnvMap.value=D.isCubeTexture&&D.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(GS.makeRotationFromEuler(ir)),u.material.toneMapped=st.getTransfer(D.colorSpace)!==ht,(f!==D||h!==D.version||m!==n.toneMapping)&&(u.material.needsUpdate=!0,f=D,h=D.version,m=n.toneMapping),u.layers.enableAll(),y.unshift(u,u.geometry,u.material,0,0,null)):D&&D.isTexture&&(c===void 0&&(c=new tn(new br(2,2),new Fn({name:"BackgroundMaterial",uniforms:ls(Qn.background.uniforms),vertexShader:Qn.background.vertexShader,fragmentShader:Qn.background.fragmentShader,side:Xi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=D,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.toneMapped=st.getTransfer(D.colorSpace)!==ht,D.matrixAutoUpdate===!0&&D.updateMatrix(),c.material.uniforms.uvTransform.value.copy(D.matrix),(f!==D||h!==D.version||m!==n.toneMapping)&&(c.material.needsUpdate=!0,f=D,h=D.version,m=n.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function d(y,E){y.getRGB(qo,Wp(n)),i.buffers.color.setClear(qo.r,qo.g,qo.b,E,o)}function M(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,E=1){a.set(y),l=E,d(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,d(a,l)},render:_,addToRenderList:p,dispose:M}}function $S(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=h(null);let s=r,o=!1;function a(x,U,w,I,O){let $=!1;const k=f(I,w,U);s!==k&&(s=k,c(s.object)),$=m(x,I,w,O),$&&g(x,I,w,O),O!==null&&e.update(O,n.ELEMENT_ARRAY_BUFFER),($||o)&&(o=!1,E(x,U,w,I),O!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(O).buffer))}function l(){return n.createVertexArray()}function c(x){return n.bindVertexArray(x)}function u(x){return n.deleteVertexArray(x)}function f(x,U,w){const I=w.wireframe===!0;let O=i[x.id];O===void 0&&(O={},i[x.id]=O);let $=O[U.id];$===void 0&&($={},O[U.id]=$);let k=$[I];return k===void 0&&(k=h(l()),$[I]=k),k}function h(x){const U=[],w=[],I=[];for(let O=0;O<t;O++)U[O]=0,w[O]=0,I[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:w,attributeDivisors:I,object:x,attributes:{},index:null}}function m(x,U,w,I){const O=s.attributes,$=U.attributes;let k=0;const K=w.getAttributes();for(const W in K)if(K[W].location>=0){const ve=O[W];let Ee=$[W];if(Ee===void 0&&(W==="instanceMatrix"&&x.instanceMatrix&&(Ee=x.instanceMatrix),W==="instanceColor"&&x.instanceColor&&(Ee=x.instanceColor)),ve===void 0||ve.attribute!==Ee||Ee&&ve.data!==Ee.data)return!0;k++}return s.attributesNum!==k||s.index!==I}function g(x,U,w,I){const O={},$=U.attributes;let k=0;const K=w.getAttributes();for(const W in K)if(K[W].location>=0){let ve=$[W];ve===void 0&&(W==="instanceMatrix"&&x.instanceMatrix&&(ve=x.instanceMatrix),W==="instanceColor"&&x.instanceColor&&(ve=x.instanceColor));const Ee={};Ee.attribute=ve,ve&&ve.data&&(Ee.data=ve.data),O[W]=Ee,k++}s.attributes=O,s.attributesNum=k,s.index=I}function _(){const x=s.newAttributes;for(let U=0,w=x.length;U<w;U++)x[U]=0}function p(x){d(x,0)}function d(x,U){const w=s.newAttributes,I=s.enabledAttributes,O=s.attributeDivisors;w[x]=1,I[x]===0&&(n.enableVertexAttribArray(x),I[x]=1),O[x]!==U&&(n.vertexAttribDivisor(x,U),O[x]=U)}function M(){const x=s.newAttributes,U=s.enabledAttributes;for(let w=0,I=U.length;w<I;w++)U[w]!==x[w]&&(n.disableVertexAttribArray(w),U[w]=0)}function y(x,U,w,I,O,$,k){k===!0?n.vertexAttribIPointer(x,U,w,O,$):n.vertexAttribPointer(x,U,w,I,O,$)}function E(x,U,w,I){_();const O=I.attributes,$=w.getAttributes(),k=U.defaultAttributeValues;for(const K in $){const W=$[K];if(W.location>=0){let pe=O[K];if(pe===void 0&&(K==="instanceMatrix"&&x.instanceMatrix&&(pe=x.instanceMatrix),K==="instanceColor"&&x.instanceColor&&(pe=x.instanceColor)),pe!==void 0){const ve=pe.normalized,Ee=pe.itemSize,Ue=e.get(pe);if(Ue===void 0)continue;const We=Ue.buffer,se=Ue.type,V=Ue.bytesPerElement,ce=se===n.INT||se===n.UNSIGNED_INT||pe.gpuType===yu;if(pe.isInterleavedBufferAttribute){const H=pe.data,J=H.stride,ue=pe.offset;if(H.isInstancedInterleavedBuffer){for(let me=0;me<W.locationSize;me++)d(W.location+me,H.meshPerAttribute);x.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=H.meshPerAttribute*H.count)}else for(let me=0;me<W.locationSize;me++)p(W.location+me);n.bindBuffer(n.ARRAY_BUFFER,We);for(let me=0;me<W.locationSize;me++)y(W.location+me,Ee/W.locationSize,se,ve,J*V,(ue+Ee/W.locationSize*me)*V,ce)}else{if(pe.isInstancedBufferAttribute){for(let H=0;H<W.locationSize;H++)d(W.location+H,pe.meshPerAttribute);x.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=pe.meshPerAttribute*pe.count)}else for(let H=0;H<W.locationSize;H++)p(W.location+H);n.bindBuffer(n.ARRAY_BUFFER,We);for(let H=0;H<W.locationSize;H++)y(W.location+H,Ee/W.locationSize,se,ve,Ee*V,Ee/W.locationSize*H*V,ce)}}else if(k!==void 0){const ve=k[K];if(ve!==void 0)switch(ve.length){case 2:n.vertexAttrib2fv(W.location,ve);break;case 3:n.vertexAttrib3fv(W.location,ve);break;case 4:n.vertexAttrib4fv(W.location,ve);break;default:n.vertexAttrib1fv(W.location,ve)}}}}M()}function D(){L();for(const x in i){const U=i[x];for(const w in U){const I=U[w];for(const O in I)u(I[O].object),delete I[O];delete U[w]}delete i[x]}}function P(x){if(i[x.id]===void 0)return;const U=i[x.id];for(const w in U){const I=U[w];for(const O in I)u(I[O].object),delete I[O];delete U[w]}delete i[x.id]}function C(x){for(const U in i){const w=i[U];if(w[x.id]===void 0)continue;const I=w[x.id];for(const O in I)u(I[O].object),delete I[O];delete w[x.id]}}function L(){S(),o=!0,s!==r&&(s=r,c(s.object))}function S(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:L,resetDefaultState:S,dispose:D,releaseStatesOfGeometry:P,releaseStatesOfProgram:C,initAttributes:_,enableAttribute:p,disableUnusedAttributes:M}}function XS(n,e,t){let i;function r(c){i=c}function s(c,u){n.drawArrays(i,c,u),t.update(u,i,1)}function o(c,u,f){f!==0&&(n.drawArraysInstanced(i,c,u,f),t.update(u,i,f))}function a(c,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,u,0,f);let m=0;for(let g=0;g<f;g++)m+=u[g];t.update(m,i,1)}function l(c,u,f,h){if(f===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<c.length;g++)o(c[g],u[g],h[g]);else{m.multiDrawArraysInstancedWEBGL(i,c,0,u,0,h,0,f);let g=0;for(let _=0;_<f;_++)g+=u[_]*h[_];t.update(g,i,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function qS(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const C=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(C){return!(C!==Ln&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){const L=C===lo&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(C!==Si&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==vi&&!L)}function l(C){if(C==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const f=t.logarithmicDepthBuffer===!0,h=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),m=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),d=n.getParameter(n.MAX_VERTEX_ATTRIBS),M=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),E=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),D=g>0,P=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reverseDepthBuffer:h,maxTextures:m,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:p,maxAttributes:d,maxVertexUniforms:M,maxVaryings:y,maxFragmentUniforms:E,vertexTextures:D,maxSamples:P}}function YS(n){const e=this;let t=null,i=0,r=!1,s=!1;const o=new ar,a=new Ke,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){const m=f.length!==0||h||i!==0||r;return r=h,i=f.length,m},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,h){t=u(f,h,0)},this.setState=function(f,h,m){const g=f.clippingPlanes,_=f.clipIntersection,p=f.clipShadows,d=n.get(f);if(!r||g===null||g.length===0||s&&!p)s?u(null):c();else{const M=s?0:i,y=M*4;let E=d.clippingState||null;l.value=E,E=u(g,h,y,m);for(let D=0;D!==y;++D)E[D]=t[D];d.clippingState=E,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(f,h,m,g){const _=f!==null?f.length:0;let p=null;if(_!==0){if(p=l.value,g!==!0||p===null){const d=m+_*4,M=h.matrixWorldInverse;a.getNormalMatrix(M),(p===null||p.length<d)&&(p=new Float32Array(d));for(let y=0,E=m;y!==_;++y,E+=4)o.copy(f[y]).applyMatrix4(M,a),o.normal.toArray(p,E),p[E+3]=o.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,p}}function KS(n){let e=new WeakMap;function t(o,a){return a===gc?o.mapping=is:a===_c&&(o.mapping=rs),o}function i(o){if(o&&o.isTexture){const a=o.mapping;if(a===gc||a===_c)if(e.has(o)){const l=e.get(o).texture;return t(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new Yx(l.height);return c.fromEquirectangularTexture(n,o),e.set(o,c),o.addEventListener("dispose",r),t(c.texture,o.mapping)}else return null}}return o}function r(o){const a=o.target;a.removeEventListener("dispose",r);const l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}const jr=4,md=[.125,.215,.35,.446,.526,.582],dr=20,Bl=new jp,gd=new Qe;let kl=null,zl=0,Hl=0,Vl=!1;const lr=(1+Math.sqrt(5))/2,Wr=1/lr,_d=[new Z(-lr,Wr,0),new Z(lr,Wr,0),new Z(-Wr,0,lr),new Z(Wr,0,lr),new Z(0,lr,-Wr),new Z(0,lr,Wr),new Z(-1,1,-1),new Z(1,1,-1),new Z(-1,1,1),new Z(1,1,1)];class vd{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100){kl=this._renderer.getRenderTarget(),zl=this._renderer.getActiveCubeFace(),Hl=this._renderer.getActiveMipmapLevel(),Vl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,i,r,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Md(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=yd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(kl,zl,Hl),this._renderer.xr.enabled=Vl,e.scissorTest=!1,Yo(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===is||e.mapping===rs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),kl=this._renderer.getRenderTarget(),zl=this._renderer.getActiveCubeFace(),Hl=this._renderer.getActiveMipmapLevel(),Vl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Pn,minFilter:Pn,generateMipmaps:!1,type:lo,format:Ln,colorSpace:as,depthBuffer:!1},r=xd(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=xd(e,t,i);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=jS(s)),this._blurMaterial=ZS(s,e,t)}return r}_compileMaterial(e){const t=new tn(this._lodPlanes[0],e);this._renderer.compile(t,Bl)}_sceneToCubeUV(e,t,i,r){const a=new An(90,1,t,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,h=u.toneMapping;u.getClearColor(gd),u.toneMapping=Vi,u.autoClear=!1;const m=new Yr({name:"PMREM.Background",side:dn,depthWrite:!1,depthTest:!1}),g=new tn(new po,m);let _=!1;const p=e.background;p?p.isColor&&(m.color.copy(p),e.background=null,_=!0):(m.color.copy(gd),_=!0);for(let d=0;d<6;d++){const M=d%3;M===0?(a.up.set(0,l[d],0),a.lookAt(c[d],0,0)):M===1?(a.up.set(0,0,l[d]),a.lookAt(0,c[d],0)):(a.up.set(0,l[d],0),a.lookAt(0,0,c[d]));const y=this._cubeSize;Yo(r,M*y,d>2?y:0,y,y),u.setRenderTarget(r),_&&u.render(g,a),u.render(e,a)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=h,u.autoClear=f,e.background=p}_textureToCubeUV(e,t){const i=this._renderer,r=e.mapping===is||e.mapping===rs;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Md()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=yd());const s=r?this._cubemapMaterial:this._equirectMaterial,o=new tn(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;const l=this._cubeSize;Yo(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(o,Bl)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const r=this._lodPlanes.length;for(let s=1;s<r;s++){const o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=_d[(r-s-1)%_d.length];this._blur(e,s-1,s,o,a)}t.autoClear=i}_blur(e,t,i,r,s){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,r,"latitudinal",s),this._halfBlur(o,e,i,i,r,"longitudinal",s)}_halfBlur(e,t,i,r,s,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,f=new tn(this._lodPlanes[r],c),h=c.uniforms,m=this._sizeLods[i]-1,g=isFinite(s)?Math.PI/(2*m):2*Math.PI/(2*dr-1),_=s/g,p=isFinite(s)?1+Math.floor(u*_):dr;p>dr&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${dr}`);const d=[];let M=0;for(let C=0;C<dr;++C){const L=C/_,S=Math.exp(-L*L/2);d.push(S),C===0?M+=S:C<p&&(M+=2*S)}for(let C=0;C<d.length;C++)d[C]=d[C]/M;h.envMap.value=e.texture,h.samples.value=p,h.weights.value=d,h.latitudinal.value=o==="latitudinal",a&&(h.poleAxis.value=a);const{_lodMax:y}=this;h.dTheta.value=g,h.mipInt.value=y-i;const E=this._sizeLods[r],D=3*E*(r>y-jr?r-y+jr:0),P=4*(this._cubeSize-E);Yo(t,D,P,3*E,2*E),l.setRenderTarget(t),l.render(f,Bl)}}function jS(n){const e=[],t=[],i=[];let r=n;const s=n-jr+1+md.length;for(let o=0;o<s;o++){const a=Math.pow(2,r);t.push(a);let l=1/a;o>n-jr?l=md[o-n+jr-1]:o===0&&(l=0),i.push(l);const c=1/(a-2),u=-c,f=1+c,h=[u,u,f,u,f,f,u,u,f,f,u,f],m=6,g=6,_=3,p=2,d=1,M=new Float32Array(_*g*m),y=new Float32Array(p*g*m),E=new Float32Array(d*g*m);for(let P=0;P<m;P++){const C=P%3*2/3-1,L=P>2?0:-1,S=[C,L,0,C+2/3,L,0,C+2/3,L+1,0,C,L,0,C+2/3,L+1,0,C,L+1,0];M.set(S,_*g*P),y.set(h,p*g*P);const x=[P,P,P,P,P,P];E.set(x,d*g*P)}const D=new Mn;D.setAttribute("position",new cn(M,_)),D.setAttribute("uv",new cn(y,p)),D.setAttribute("faceIndex",new cn(E,d)),e.push(D),r>jr&&r--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function xd(n,e,t){const i=new Er(n,e,t);return i.texture.mapping=Ya,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Yo(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function ZS(n,e,t){const i=new Float32Array(dr),r=new Z(0,1,0);return new Fn({name:"SphericalGaussianBlur",defines:{n:dr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Cu(),fragmentShader:`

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
		`,blending:Hi,depthTest:!1,depthWrite:!1})}function yd(){return new Fn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Cu(),fragmentShader:`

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
		`,blending:Hi,depthTest:!1,depthWrite:!1})}function Md(){return new Fn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Cu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Hi,depthTest:!1,depthWrite:!1})}function Cu(){return`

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
	`}function JS(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){const l=a.mapping,c=l===gc||l===_c,u=l===is||l===rs;if(c||u){let f=e.get(a);const h=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==h)return t===null&&(t=new vd(n)),f=c?t.fromEquirectangular(a,f):t.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),f.texture;if(f!==void 0)return f.texture;{const m=a.image;return c&&m&&m.height>0||u&&m&&r(m)?(t===null&&(t=new vd(n)),f=c?t.fromEquirectangular(a):t.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),a.addEventListener("dispose",s),f.texture):null}}}return a}function r(a){let l=0;const c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function s(a){const l=a.target;l.removeEventListener("dispose",s);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function QS(n){const e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const r=t(i);return r===null&&Xr("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function eE(n,e,t,i){const r={},s=new WeakMap;function o(f){const h=f.target;h.index!==null&&e.remove(h.index);for(const g in h.attributes)e.remove(h.attributes[g]);h.removeEventListener("dispose",o),delete r[h.id];const m=s.get(h);m&&(e.remove(m),s.delete(h)),i.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function a(f,h){return r[h.id]===!0||(h.addEventListener("dispose",o),r[h.id]=!0,t.memory.geometries++),h}function l(f){const h=f.attributes;for(const m in h)e.update(h[m],n.ARRAY_BUFFER)}function c(f){const h=[],m=f.index,g=f.attributes.position;let _=0;if(m!==null){const M=m.array;_=m.version;for(let y=0,E=M.length;y<E;y+=3){const D=M[y+0],P=M[y+1],C=M[y+2];h.push(D,P,P,C,C,D)}}else if(g!==void 0){const M=g.array;_=g.version;for(let y=0,E=M.length/3-1;y<E;y+=3){const D=y+0,P=y+1,C=y+2;h.push(D,P,P,C,C,D)}}else return;const p=new(Bp(h)?Gp:Vp)(h,1);p.version=_;const d=s.get(f);d&&e.remove(d),s.set(f,p)}function u(f){const h=s.get(f);if(h){const m=f.index;m!==null&&h.version<m.version&&c(f)}else c(f);return s.get(f)}return{get:a,update:l,getWireframeAttribute:u}}function tE(n,e,t){let i;function r(h){i=h}let s,o;function a(h){s=h.type,o=h.bytesPerElement}function l(h,m){n.drawElements(i,m,s,h*o),t.update(m,i,1)}function c(h,m,g){g!==0&&(n.drawElementsInstanced(i,m,s,h*o,g),t.update(m,i,g))}function u(h,m,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,m,0,s,h,0,g);let p=0;for(let d=0;d<g;d++)p+=m[d];t.update(p,i,1)}function f(h,m,g,_){if(g===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let d=0;d<h.length;d++)c(h[d]/o,m[d],_[d]);else{p.multiDrawElementsInstancedWEBGL(i,m,0,s,h,0,_,0,g);let d=0;for(let M=0;M<g;M++)d+=m[M]*_[M];t.update(d,i,1)}}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=f}function nE(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(s/3);break;case n.LINES:t.lines+=a*(s/2);break;case n.LINE_STRIP:t.lines+=a*(s-1);break;case n.LINE_LOOP:t.lines+=a*s;break;case n.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function iE(n,e,t){const i=new WeakMap,r=new At;function s(o,a,l){const c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0;let h=i.get(a);if(h===void 0||h.count!==f){let S=function(){C.dispose(),i.delete(a),a.removeEventListener("dispose",S)};h!==void 0&&h.texture.dispose();const m=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],d=a.morphAttributes.normal||[],M=a.morphAttributes.color||[];let y=0;m===!0&&(y=1),g===!0&&(y=2),_===!0&&(y=3);let E=a.attributes.position.count*y,D=1;E>e.maxTextureSize&&(D=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);const P=new Float32Array(E*D*4*f),C=new zp(P,E,D,f);C.type=vi,C.needsUpdate=!0;const L=y*4;for(let x=0;x<f;x++){const U=p[x],w=d[x],I=M[x],O=E*D*4*x;for(let $=0;$<U.count;$++){const k=$*L;m===!0&&(r.fromBufferAttribute(U,$),P[O+k+0]=r.x,P[O+k+1]=r.y,P[O+k+2]=r.z,P[O+k+3]=0),g===!0&&(r.fromBufferAttribute(w,$),P[O+k+4]=r.x,P[O+k+5]=r.y,P[O+k+6]=r.z,P[O+k+7]=0),_===!0&&(r.fromBufferAttribute(I,$),P[O+k+8]=r.x,P[O+k+9]=r.y,P[O+k+10]=r.z,P[O+k+11]=I.itemSize===4?r.w:1)}}h={count:f,texture:C,size:new pt(E,D)},i.set(a,h),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let m=0;for(let _=0;_<c.length;_++)m+=c[_];const g=a.morphTargetsRelative?1:1-m;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:s}}function rE(n,e,t,i){let r=new WeakMap;function s(l){const c=i.render.frame,u=l.geometry,f=e.get(l,u);if(r.get(f)!==c&&(e.update(f),r.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),r.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){const h=l.skeleton;r.get(h)!==c&&(h.update(),r.set(h,c))}return f}function o(){r=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:o}}const Jp=new nn,Sd=new Kp(1,1),Qp=new zp,em=new Lx,tm=new Xp,Ed=[],bd=[],Td=new Float32Array(16),wd=new Float32Array(9),Ad=new Float32Array(4);function ms(n,e,t){const i=n[0];if(i<=0||i>0)return n;const r=e*t;let s=Ed[r];if(s===void 0&&(s=new Float32Array(r),Ed[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(s,a)}return s}function Bt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function kt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function ja(n,e){let t=bd[e];t===void 0&&(t=new Int32Array(e),bd[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function sE(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function oE(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bt(t,e))return;n.uniform2fv(this.addr,e),kt(t,e)}}function aE(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Bt(t,e))return;n.uniform3fv(this.addr,e),kt(t,e)}}function lE(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bt(t,e))return;n.uniform4fv(this.addr,e),kt(t,e)}}function cE(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Bt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),kt(t,e)}else{if(Bt(t,i))return;Ad.set(i),n.uniformMatrix2fv(this.addr,!1,Ad),kt(t,i)}}function uE(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Bt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),kt(t,e)}else{if(Bt(t,i))return;wd.set(i),n.uniformMatrix3fv(this.addr,!1,wd),kt(t,i)}}function fE(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Bt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),kt(t,e)}else{if(Bt(t,i))return;Td.set(i),n.uniformMatrix4fv(this.addr,!1,Td),kt(t,i)}}function dE(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function hE(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bt(t,e))return;n.uniform2iv(this.addr,e),kt(t,e)}}function pE(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Bt(t,e))return;n.uniform3iv(this.addr,e),kt(t,e)}}function mE(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bt(t,e))return;n.uniform4iv(this.addr,e),kt(t,e)}}function gE(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function _E(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bt(t,e))return;n.uniform2uiv(this.addr,e),kt(t,e)}}function vE(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Bt(t,e))return;n.uniform3uiv(this.addr,e),kt(t,e)}}function xE(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bt(t,e))return;n.uniform4uiv(this.addr,e),kt(t,e)}}function yE(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(Sd.compareFunction=Op,s=Sd):s=Jp,t.setTexture2D(e||s,r)}function ME(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||em,r)}function SE(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||tm,r)}function EE(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||Qp,r)}function bE(n){switch(n){case 5126:return sE;case 35664:return oE;case 35665:return aE;case 35666:return lE;case 35674:return cE;case 35675:return uE;case 35676:return fE;case 5124:case 35670:return dE;case 35667:case 35671:return hE;case 35668:case 35672:return pE;case 35669:case 35673:return mE;case 5125:return gE;case 36294:return _E;case 36295:return vE;case 36296:return xE;case 35678:case 36198:case 36298:case 36306:case 35682:return yE;case 35679:case 36299:case 36307:return ME;case 35680:case 36300:case 36308:case 36293:return SE;case 36289:case 36303:case 36311:case 36292:return EE}}function TE(n,e){n.uniform1fv(this.addr,e)}function wE(n,e){const t=ms(e,this.size,2);n.uniform2fv(this.addr,t)}function AE(n,e){const t=ms(e,this.size,3);n.uniform3fv(this.addr,t)}function CE(n,e){const t=ms(e,this.size,4);n.uniform4fv(this.addr,t)}function RE(n,e){const t=ms(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function PE(n,e){const t=ms(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function LE(n,e){const t=ms(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function DE(n,e){n.uniform1iv(this.addr,e)}function UE(n,e){n.uniform2iv(this.addr,e)}function IE(n,e){n.uniform3iv(this.addr,e)}function NE(n,e){n.uniform4iv(this.addr,e)}function FE(n,e){n.uniform1uiv(this.addr,e)}function OE(n,e){n.uniform2uiv(this.addr,e)}function BE(n,e){n.uniform3uiv(this.addr,e)}function kE(n,e){n.uniform4uiv(this.addr,e)}function zE(n,e,t){const i=this.cache,r=e.length,s=ja(t,r);Bt(i,s)||(n.uniform1iv(this.addr,s),kt(i,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||Jp,s[o])}function HE(n,e,t){const i=this.cache,r=e.length,s=ja(t,r);Bt(i,s)||(n.uniform1iv(this.addr,s),kt(i,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||em,s[o])}function VE(n,e,t){const i=this.cache,r=e.length,s=ja(t,r);Bt(i,s)||(n.uniform1iv(this.addr,s),kt(i,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||tm,s[o])}function GE(n,e,t){const i=this.cache,r=e.length,s=ja(t,r);Bt(i,s)||(n.uniform1iv(this.addr,s),kt(i,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||Qp,s[o])}function WE(n){switch(n){case 5126:return TE;case 35664:return wE;case 35665:return AE;case 35666:return CE;case 35674:return RE;case 35675:return PE;case 35676:return LE;case 5124:case 35670:return DE;case 35667:case 35671:return UE;case 35668:case 35672:return IE;case 35669:case 35673:return NE;case 5125:return FE;case 36294:return OE;case 36295:return BE;case 36296:return kE;case 35678:case 36198:case 36298:case 36306:case 35682:return zE;case 35679:case 36299:case 36307:return HE;case 35680:case 36300:case 36308:case 36293:return VE;case 36289:case 36303:case 36311:case 36292:return GE}}class $E{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=bE(t.type)}}class XE{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=WE(t.type)}}class qE{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(e,t[a.id],i)}}}const Gl=/(\w+)(\])?(\[|\.)?/g;function Cd(n,e){n.seq.push(e),n.map[e.id]=e}function YE(n,e,t){const i=n.name,r=i.length;for(Gl.lastIndex=0;;){const s=Gl.exec(i),o=Gl.lastIndex;let a=s[1];const l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){Cd(t,c===void 0?new $E(a,n,e):new XE(a,n,e));break}else{let f=t.map[a];f===void 0&&(f=new qE(a),Cd(t,f)),t=f}}}class ra{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);YE(s,o,this)}}setValue(e,t,i,r){const s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){const r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,o=t.length;s!==o;++s){const a=t[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){const i=[];for(let r=0,s=e.length;r!==s;++r){const o=e[r];o.id in t&&i.push(o)}return i}}function Rd(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const KE=37297;let jE=0;function ZE(n,e){const t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){const a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}const Pd=new Ke;function JE(n){st._getMatrix(Pd,st.workingColorSpace,n);const e=`mat3( ${Pd.elements.map(t=>t.toFixed(4))} )`;switch(st.getTransfer(n)){case Ma:return[e,"LinearTransferOETF"];case ht:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Ld(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),r=n.getShaderInfoLog(e).trim();if(i&&r==="")return"";const s=/ERROR: 0:(\d+)/.exec(r);if(s){const o=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+ZE(n.getShaderSource(e),o)}else return r}function QE(n,e){const t=JE(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function eb(n,e){let t;switch(e){case nx:t="Linear";break;case ix:t="Reinhard";break;case rx:t="Cineon";break;case sx:t="ACESFilmic";break;case ax:t="AgX";break;case lx:t="Neutral";break;case ox:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Ko=new Z;function tb(){st.getLuminanceCoefficients(Ko);const n=Ko.x.toFixed(4),e=Ko.y.toFixed(4),t=Ko.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function nb(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ls).join(`
`)}function ib(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function rb(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=n.getActiveAttrib(e,r),o=s.name;let a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function Ls(n){return n!==""}function Dd(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Ud(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const sb=/^[ \t]*#include +<([\w\d./]+)>/gm;function Yc(n){return n.replace(sb,ab)}const ob=new Map;function ab(n,e){let t=je[e];if(t===void 0){const i=ob.get(e);if(i!==void 0)t=je[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Yc(t)}const lb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Id(n){return n.replace(lb,cb)}function cb(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Nd(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function ub(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===bp?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===N0?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===di&&(e="SHADOWMAP_TYPE_VSM"),e}function fb(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case is:case rs:e="ENVMAP_TYPE_CUBE";break;case Ya:e="ENVMAP_TYPE_CUBE_UV";break}return e}function db(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case rs:e="ENVMAP_MODE_REFRACTION";break}return e}function hb(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Tp:e="ENVMAP_BLENDING_MULTIPLY";break;case ex:e="ENVMAP_BLENDING_MIX";break;case tx:e="ENVMAP_BLENDING_ADD";break}return e}function pb(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function mb(n,e,t,i){const r=n.getContext(),s=t.defines;let o=t.vertexShader,a=t.fragmentShader;const l=ub(t),c=fb(t),u=db(t),f=hb(t),h=pb(t),m=nb(t),g=ib(s),_=r.createProgram();let p,d,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ls).join(`
`),p.length>0&&(p+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ls).join(`
`),d.length>0&&(d+=`
`)):(p=[Nd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ls).join(`
`),d=[Nd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Vi?"#define TONE_MAPPING":"",t.toneMapping!==Vi?je.tonemapping_pars_fragment:"",t.toneMapping!==Vi?eb("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",je.colorspace_pars_fragment,QE("linearToOutputTexel",t.outputColorSpace),tb(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ls).join(`
`)),o=Yc(o),o=Dd(o,t),o=Ud(o,t),a=Yc(a),a=Dd(a,t),a=Ud(a,t),o=Id(o),a=Id(a),t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,p=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,d=["#define varying in",t.glslVersion===kf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===kf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);const y=M+p+o,E=M+d+a,D=Rd(r,r.VERTEX_SHADER,y),P=Rd(r,r.FRAGMENT_SHADER,E);r.attachShader(_,D),r.attachShader(_,P),t.index0AttributeName!==void 0?r.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(_,0,"position"),r.linkProgram(_);function C(U){if(n.debug.checkShaderErrors){const w=r.getProgramInfoLog(_).trim(),I=r.getShaderInfoLog(D).trim(),O=r.getShaderInfoLog(P).trim();let $=!0,k=!0;if(r.getProgramParameter(_,r.LINK_STATUS)===!1)if($=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,_,D,P);else{const K=Ld(r,D,"vertex"),W=Ld(r,P,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(_,r.VALIDATE_STATUS)+`

Material Name: `+U.name+`
Material Type: `+U.type+`

Program Info Log: `+w+`
`+K+`
`+W)}else w!==""?console.warn("THREE.WebGLProgram: Program Info Log:",w):(I===""||O==="")&&(k=!1);k&&(U.diagnostics={runnable:$,programLog:w,vertexShader:{log:I,prefix:p},fragmentShader:{log:O,prefix:d}})}r.deleteShader(D),r.deleteShader(P),L=new ra(r,_),S=rb(r,_)}let L;this.getUniforms=function(){return L===void 0&&C(this),L};let S;this.getAttributes=function(){return S===void 0&&C(this),S};let x=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=r.getProgramParameter(_,KE)),x},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=jE++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=D,this.fragmentShader=P,this}let gb=0;class _b{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new vb(e),t.set(e,i)),i}}class vb{constructor(e){this.id=gb++,this.code=e,this.usedTimes=0}}function xb(n,e,t,i,r,s,o){const a=new wu,l=new _b,c=new Set,u=[],f=r.logarithmicDepthBuffer,h=r.vertexTextures;let m=r.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(S){return c.add(S),S===0?"uv":`uv${S}`}function p(S,x,U,w,I){const O=w.fog,$=I.geometry,k=S.isMeshStandardMaterial?w.environment:null,K=(S.isMeshStandardMaterial?t:e).get(S.envMap||k),W=K&&K.mapping===Ya?K.image.height:null,pe=g[S.type];S.precision!==null&&(m=r.getMaxPrecision(S.precision),m!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",m,"instead."));const ve=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,Ee=ve!==void 0?ve.length:0;let Ue=0;$.morphAttributes.position!==void 0&&(Ue=1),$.morphAttributes.normal!==void 0&&(Ue=2),$.morphAttributes.color!==void 0&&(Ue=3);let We,se,V,ce;if(pe){const ft=Qn[pe];We=ft.vertexShader,se=ft.fragmentShader}else We=S.vertexShader,se=S.fragmentShader,l.update(S),V=l.getVertexShaderID(S),ce=l.getFragmentShaderID(S);const H=n.getRenderTarget(),J=n.state.buffers.depth.getReversed(),ue=I.isInstancedMesh===!0,me=I.isBatchedMesh===!0,R=!!S.map,F=!!S.matcap,X=!!K,A=!!S.aoMap,oe=!!S.lightMap,te=!!S.bumpMap,le=!!S.normalMap,ie=!!S.displacementMap,fe=!!S.emissiveMap,Y=!!S.metalnessMap,T=!!S.roughnessMap,v=S.anisotropy>0,B=S.clearcoat>0,j=S.dispersion>0,re=S.iridescence>0,ne=S.sheen>0,xe=S.transmission>0,ge=v&&!!S.anisotropyMap,ye=B&&!!S.clearcoatMap,Ve=B&&!!S.clearcoatNormalMap,he=B&&!!S.clearcoatRoughnessMap,Te=re&&!!S.iridescenceMap,Be=re&&!!S.iridescenceThicknessMap,Ne=ne&&!!S.sheenColorMap,be=ne&&!!S.sheenRoughnessMap,Je=!!S.specularMap,Xe=!!S.specularColorMap,gt=!!S.specularIntensityMap,z=xe&&!!S.transmissionMap,we=xe&&!!S.thicknessMap,ae=!!S.gradientMap,de=!!S.alphaMap,Le=S.alphaTest>0,Re=!!S.alphaHash,Ye=!!S.extensions;let bt=Vi;S.toneMapped&&(H===null||H.isXRRenderTarget===!0)&&(bt=n.toneMapping);const Wt={shaderID:pe,shaderType:S.type,shaderName:S.name,vertexShader:We,fragmentShader:se,defines:S.defines,customVertexShaderID:V,customFragmentShaderID:ce,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:m,batching:me,batchingColor:me&&I._colorsTexture!==null,instancing:ue,instancingColor:ue&&I.instanceColor!==null,instancingMorph:ue&&I.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:H===null?n.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:as,alphaToCoverage:!!S.alphaToCoverage,map:R,matcap:F,envMap:X,envMapMode:X&&K.mapping,envMapCubeUVHeight:W,aoMap:A,lightMap:oe,bumpMap:te,normalMap:le,displacementMap:h&&ie,emissiveMap:fe,normalMapObjectSpace:le&&S.normalMapType===hx,normalMapTangentSpace:le&&S.normalMapType===dx,metalnessMap:Y,roughnessMap:T,anisotropy:v,anisotropyMap:ge,clearcoat:B,clearcoatMap:ye,clearcoatNormalMap:Ve,clearcoatRoughnessMap:he,dispersion:j,iridescence:re,iridescenceMap:Te,iridescenceThicknessMap:Be,sheen:ne,sheenColorMap:Ne,sheenRoughnessMap:be,specularMap:Je,specularColorMap:Xe,specularIntensityMap:gt,transmission:xe,transmissionMap:z,thicknessMap:we,gradientMap:ae,opaque:S.transparent===!1&&S.blending===Zr&&S.alphaToCoverage===!1,alphaMap:de,alphaTest:Le,alphaHash:Re,combine:S.combine,mapUv:R&&_(S.map.channel),aoMapUv:A&&_(S.aoMap.channel),lightMapUv:oe&&_(S.lightMap.channel),bumpMapUv:te&&_(S.bumpMap.channel),normalMapUv:le&&_(S.normalMap.channel),displacementMapUv:ie&&_(S.displacementMap.channel),emissiveMapUv:fe&&_(S.emissiveMap.channel),metalnessMapUv:Y&&_(S.metalnessMap.channel),roughnessMapUv:T&&_(S.roughnessMap.channel),anisotropyMapUv:ge&&_(S.anisotropyMap.channel),clearcoatMapUv:ye&&_(S.clearcoatMap.channel),clearcoatNormalMapUv:Ve&&_(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:he&&_(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Te&&_(S.iridescenceMap.channel),iridescenceThicknessMapUv:Be&&_(S.iridescenceThicknessMap.channel),sheenColorMapUv:Ne&&_(S.sheenColorMap.channel),sheenRoughnessMapUv:be&&_(S.sheenRoughnessMap.channel),specularMapUv:Je&&_(S.specularMap.channel),specularColorMapUv:Xe&&_(S.specularColorMap.channel),specularIntensityMapUv:gt&&_(S.specularIntensityMap.channel),transmissionMapUv:z&&_(S.transmissionMap.channel),thicknessMapUv:we&&_(S.thicknessMap.channel),alphaMapUv:de&&_(S.alphaMap.channel),vertexTangents:!!$.attributes.tangent&&(le||v),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!$.attributes.uv&&(R||de),fog:!!O,useFog:S.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:J,skinning:I.isSkinnedMesh===!0,morphTargets:$.morphAttributes.position!==void 0,morphNormals:$.morphAttributes.normal!==void 0,morphColors:$.morphAttributes.color!==void 0,morphTargetsCount:Ee,morphTextureStride:Ue,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:n.shadowMap.enabled&&U.length>0,shadowMapType:n.shadowMap.type,toneMapping:bt,decodeVideoTexture:R&&S.map.isVideoTexture===!0&&st.getTransfer(S.map.colorSpace)===ht,decodeVideoTextureEmissive:fe&&S.emissiveMap.isVideoTexture===!0&&st.getTransfer(S.emissiveMap.colorSpace)===ht,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===_n,flipSided:S.side===dn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Ye&&S.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ye&&S.extensions.multiDraw===!0||me)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Wt.vertexUv1s=c.has(1),Wt.vertexUv2s=c.has(2),Wt.vertexUv3s=c.has(3),c.clear(),Wt}function d(S){const x=[];if(S.shaderID?x.push(S.shaderID):(x.push(S.customVertexShaderID),x.push(S.customFragmentShaderID)),S.defines!==void 0)for(const U in S.defines)x.push(U),x.push(S.defines[U]);return S.isRawShaderMaterial===!1&&(M(x,S),y(x,S),x.push(n.outputColorSpace)),x.push(S.customProgramCacheKey),x.join()}function M(S,x){S.push(x.precision),S.push(x.outputColorSpace),S.push(x.envMapMode),S.push(x.envMapCubeUVHeight),S.push(x.mapUv),S.push(x.alphaMapUv),S.push(x.lightMapUv),S.push(x.aoMapUv),S.push(x.bumpMapUv),S.push(x.normalMapUv),S.push(x.displacementMapUv),S.push(x.emissiveMapUv),S.push(x.metalnessMapUv),S.push(x.roughnessMapUv),S.push(x.anisotropyMapUv),S.push(x.clearcoatMapUv),S.push(x.clearcoatNormalMapUv),S.push(x.clearcoatRoughnessMapUv),S.push(x.iridescenceMapUv),S.push(x.iridescenceThicknessMapUv),S.push(x.sheenColorMapUv),S.push(x.sheenRoughnessMapUv),S.push(x.specularMapUv),S.push(x.specularColorMapUv),S.push(x.specularIntensityMapUv),S.push(x.transmissionMapUv),S.push(x.thicknessMapUv),S.push(x.combine),S.push(x.fogExp2),S.push(x.sizeAttenuation),S.push(x.morphTargetsCount),S.push(x.morphAttributeCount),S.push(x.numDirLights),S.push(x.numPointLights),S.push(x.numSpotLights),S.push(x.numSpotLightMaps),S.push(x.numHemiLights),S.push(x.numRectAreaLights),S.push(x.numDirLightShadows),S.push(x.numPointLightShadows),S.push(x.numSpotLightShadows),S.push(x.numSpotLightShadowsWithMaps),S.push(x.numLightProbes),S.push(x.shadowMapType),S.push(x.toneMapping),S.push(x.numClippingPlanes),S.push(x.numClipIntersection),S.push(x.depthPacking)}function y(S,x){a.disableAll(),x.supportsVertexTextures&&a.enable(0),x.instancing&&a.enable(1),x.instancingColor&&a.enable(2),x.instancingMorph&&a.enable(3),x.matcap&&a.enable(4),x.envMap&&a.enable(5),x.normalMapObjectSpace&&a.enable(6),x.normalMapTangentSpace&&a.enable(7),x.clearcoat&&a.enable(8),x.iridescence&&a.enable(9),x.alphaTest&&a.enable(10),x.vertexColors&&a.enable(11),x.vertexAlphas&&a.enable(12),x.vertexUv1s&&a.enable(13),x.vertexUv2s&&a.enable(14),x.vertexUv3s&&a.enable(15),x.vertexTangents&&a.enable(16),x.anisotropy&&a.enable(17),x.alphaHash&&a.enable(18),x.batching&&a.enable(19),x.dispersion&&a.enable(20),x.batchingColor&&a.enable(21),S.push(a.mask),a.disableAll(),x.fog&&a.enable(0),x.useFog&&a.enable(1),x.flatShading&&a.enable(2),x.logarithmicDepthBuffer&&a.enable(3),x.reverseDepthBuffer&&a.enable(4),x.skinning&&a.enable(5),x.morphTargets&&a.enable(6),x.morphNormals&&a.enable(7),x.morphColors&&a.enable(8),x.premultipliedAlpha&&a.enable(9),x.shadowMapEnabled&&a.enable(10),x.doubleSided&&a.enable(11),x.flipSided&&a.enable(12),x.useDepthPacking&&a.enable(13),x.dithering&&a.enable(14),x.transmission&&a.enable(15),x.sheen&&a.enable(16),x.opaque&&a.enable(17),x.pointsUvs&&a.enable(18),x.decodeVideoTexture&&a.enable(19),x.decodeVideoTextureEmissive&&a.enable(20),x.alphaToCoverage&&a.enable(21),S.push(a.mask)}function E(S){const x=g[S.type];let U;if(x){const w=Qn[x];U=Wx.clone(w.uniforms)}else U=S.uniforms;return U}function D(S,x){let U;for(let w=0,I=u.length;w<I;w++){const O=u[w];if(O.cacheKey===x){U=O,++U.usedTimes;break}}return U===void 0&&(U=new mb(n,x,S,s),u.push(U)),U}function P(S){if(--S.usedTimes===0){const x=u.indexOf(S);u[x]=u[u.length-1],u.pop(),S.destroy()}}function C(S){l.remove(S)}function L(){l.dispose()}return{getParameters:p,getProgramCacheKey:d,getUniforms:E,acquireProgram:D,releaseProgram:P,releaseShaderCache:C,programs:u,dispose:L}}function yb(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,l){n.get(o)[a]=l}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function Mb(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Fd(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Od(){const n=[];let e=0;const t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function o(f,h,m,g,_,p){let d=n[e];return d===void 0?(d={id:f.id,object:f,geometry:h,material:m,groupOrder:g,renderOrder:f.renderOrder,z:_,group:p},n[e]=d):(d.id=f.id,d.object=f,d.geometry=h,d.material=m,d.groupOrder=g,d.renderOrder=f.renderOrder,d.z=_,d.group=p),e++,d}function a(f,h,m,g,_,p){const d=o(f,h,m,g,_,p);m.transmission>0?i.push(d):m.transparent===!0?r.push(d):t.push(d)}function l(f,h,m,g,_,p){const d=o(f,h,m,g,_,p);m.transmission>0?i.unshift(d):m.transparent===!0?r.unshift(d):t.unshift(d)}function c(f,h){t.length>1&&t.sort(f||Mb),i.length>1&&i.sort(h||Fd),r.length>1&&r.sort(h||Fd)}function u(){for(let f=e,h=n.length;f<h;f++){const m=n[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:a,unshift:l,finish:u,sort:c}}function Sb(){let n=new WeakMap;function e(i,r){const s=n.get(i);let o;return s===void 0?(o=new Od,n.set(i,[o])):r>=s.length?(o=new Od,s.push(o)):o=s[r],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function Eb(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new Z,color:new Qe};break;case"SpotLight":t={position:new Z,direction:new Z,color:new Qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new Z,color:new Qe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new Z,skyColor:new Qe,groundColor:new Qe};break;case"RectAreaLight":t={color:new Qe,position:new Z,halfWidth:new Z,halfHeight:new Z};break}return n[e.id]=t,t}}}function bb(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let Tb=0;function wb(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Ab(n){const e=new Eb,t=bb(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new Z);const r=new Z,s=new Et,o=new Et;function a(c){let u=0,f=0,h=0;for(let S=0;S<9;S++)i.probe[S].set(0,0,0);let m=0,g=0,_=0,p=0,d=0,M=0,y=0,E=0,D=0,P=0,C=0;c.sort(wb);for(let S=0,x=c.length;S<x;S++){const U=c[S],w=U.color,I=U.intensity,O=U.distance,$=U.shadow&&U.shadow.map?U.shadow.map.texture:null;if(U.isAmbientLight)u+=w.r*I,f+=w.g*I,h+=w.b*I;else if(U.isLightProbe){for(let k=0;k<9;k++)i.probe[k].addScaledVector(U.sh.coefficients[k],I);C++}else if(U.isDirectionalLight){const k=e.get(U);if(k.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){const K=U.shadow,W=t.get(U);W.shadowIntensity=K.intensity,W.shadowBias=K.bias,W.shadowNormalBias=K.normalBias,W.shadowRadius=K.radius,W.shadowMapSize=K.mapSize,i.directionalShadow[m]=W,i.directionalShadowMap[m]=$,i.directionalShadowMatrix[m]=U.shadow.matrix,M++}i.directional[m]=k,m++}else if(U.isSpotLight){const k=e.get(U);k.position.setFromMatrixPosition(U.matrixWorld),k.color.copy(w).multiplyScalar(I),k.distance=O,k.coneCos=Math.cos(U.angle),k.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),k.decay=U.decay,i.spot[_]=k;const K=U.shadow;if(U.map&&(i.spotLightMap[D]=U.map,D++,K.updateMatrices(U),U.castShadow&&P++),i.spotLightMatrix[_]=K.matrix,U.castShadow){const W=t.get(U);W.shadowIntensity=K.intensity,W.shadowBias=K.bias,W.shadowNormalBias=K.normalBias,W.shadowRadius=K.radius,W.shadowMapSize=K.mapSize,i.spotShadow[_]=W,i.spotShadowMap[_]=$,E++}_++}else if(U.isRectAreaLight){const k=e.get(U);k.color.copy(w).multiplyScalar(I),k.halfWidth.set(U.width*.5,0,0),k.halfHeight.set(0,U.height*.5,0),i.rectArea[p]=k,p++}else if(U.isPointLight){const k=e.get(U);if(k.color.copy(U.color).multiplyScalar(U.intensity),k.distance=U.distance,k.decay=U.decay,U.castShadow){const K=U.shadow,W=t.get(U);W.shadowIntensity=K.intensity,W.shadowBias=K.bias,W.shadowNormalBias=K.normalBias,W.shadowRadius=K.radius,W.shadowMapSize=K.mapSize,W.shadowCameraNear=K.camera.near,W.shadowCameraFar=K.camera.far,i.pointShadow[g]=W,i.pointShadowMap[g]=$,i.pointShadowMatrix[g]=U.shadow.matrix,y++}i.point[g]=k,g++}else if(U.isHemisphereLight){const k=e.get(U);k.skyColor.copy(U.color).multiplyScalar(I),k.groundColor.copy(U.groundColor).multiplyScalar(I),i.hemi[d]=k,d++}}p>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Se.LTC_FLOAT_1,i.rectAreaLTC2=Se.LTC_FLOAT_2):(i.rectAreaLTC1=Se.LTC_HALF_1,i.rectAreaLTC2=Se.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=f,i.ambient[2]=h;const L=i.hash;(L.directionalLength!==m||L.pointLength!==g||L.spotLength!==_||L.rectAreaLength!==p||L.hemiLength!==d||L.numDirectionalShadows!==M||L.numPointShadows!==y||L.numSpotShadows!==E||L.numSpotMaps!==D||L.numLightProbes!==C)&&(i.directional.length=m,i.spot.length=_,i.rectArea.length=p,i.point.length=g,i.hemi.length=d,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.pointShadow.length=y,i.pointShadowMap.length=y,i.spotShadow.length=E,i.spotShadowMap.length=E,i.directionalShadowMatrix.length=M,i.pointShadowMatrix.length=y,i.spotLightMatrix.length=E+D-P,i.spotLightMap.length=D,i.numSpotLightShadowsWithMaps=P,i.numLightProbes=C,L.directionalLength=m,L.pointLength=g,L.spotLength=_,L.rectAreaLength=p,L.hemiLength=d,L.numDirectionalShadows=M,L.numPointShadows=y,L.numSpotShadows=E,L.numSpotMaps=D,L.numLightProbes=C,i.version=Tb++)}function l(c,u){let f=0,h=0,m=0,g=0,_=0;const p=u.matrixWorldInverse;for(let d=0,M=c.length;d<M;d++){const y=c[d];if(y.isDirectionalLight){const E=i.directional[f];E.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(p),f++}else if(y.isSpotLight){const E=i.spot[m];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(p),E.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(p),m++}else if(y.isRectAreaLight){const E=i.rectArea[g];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(p),o.identity(),s.copy(y.matrixWorld),s.premultiply(p),o.extractRotation(s),E.halfWidth.set(y.width*.5,0,0),E.halfHeight.set(0,y.height*.5,0),E.halfWidth.applyMatrix4(o),E.halfHeight.applyMatrix4(o),g++}else if(y.isPointLight){const E=i.point[h];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(p),h++}else if(y.isHemisphereLight){const E=i.hemi[_];E.direction.setFromMatrixPosition(y.matrixWorld),E.direction.transformDirection(p),_++}}}return{setup:a,setupView:l,state:i}}function Bd(n){const e=new Ab(n),t=[],i=[];function r(u){c.camera=u,t.length=0,i.length=0}function s(u){t.push(u)}function o(u){i.push(u)}function a(){e.setup(t)}function l(u){e.setupView(t,u)}const c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function Cb(n){let e=new WeakMap;function t(r,s=0){const o=e.get(r);let a;return o===void 0?(a=new Bd(n),e.set(r,[a])):s>=o.length?(a=new Bd(n),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:t,dispose:i}}const Rb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Pb=`uniform sampler2D shadow_pass;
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
}`;function Lb(n,e,t){let i=new qp;const r=new pt,s=new pt,o=new At,a=new iy({depthPacking:fx}),l=new ry,c={},u=t.maxTextureSize,f={[Xi]:dn,[dn]:Xi,[_n]:_n},h=new Fn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pt},radius:{value:4}},vertexShader:Rb,fragmentShader:Pb}),m=h.clone();m.defines.HORIZONTAL_PASS=1;const g=new Mn;g.setAttribute("position",new cn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new tn(g,h),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=bp;let d=this.type;this.render=function(P,C,L){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||P.length===0)return;const S=n.getRenderTarget(),x=n.getActiveCubeFace(),U=n.getActiveMipmapLevel(),w=n.state;w.setBlending(Hi),w.buffers.color.setClear(1,1,1,1),w.buffers.depth.setTest(!0),w.setScissorTest(!1);const I=d!==di&&this.type===di,O=d===di&&this.type!==di;for(let $=0,k=P.length;$<k;$++){const K=P[$],W=K.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",K,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;r.copy(W.mapSize);const pe=W.getFrameExtents();if(r.multiply(pe),s.copy(W.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/pe.x),r.x=s.x*pe.x,W.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/pe.y),r.y=s.y*pe.y,W.mapSize.y=s.y)),W.map===null||I===!0||O===!0){const Ee=this.type!==di?{minFilter:xn,magFilter:xn}:{};W.map!==null&&W.map.dispose(),W.map=new Er(r.x,r.y,Ee),W.map.texture.name=K.name+".shadowMap",W.camera.updateProjectionMatrix()}n.setRenderTarget(W.map),n.clear();const ve=W.getViewportCount();for(let Ee=0;Ee<ve;Ee++){const Ue=W.getViewport(Ee);o.set(s.x*Ue.x,s.y*Ue.y,s.x*Ue.z,s.y*Ue.w),w.viewport(o),W.updateMatrices(K,Ee),i=W.getFrustum(),E(C,L,W.camera,K,this.type)}W.isPointLightShadow!==!0&&this.type===di&&M(W,L),W.needsUpdate=!1}d=this.type,p.needsUpdate=!1,n.setRenderTarget(S,x,U)};function M(P,C){const L=e.update(_);h.defines.VSM_SAMPLES!==P.blurSamples&&(h.defines.VSM_SAMPLES=P.blurSamples,m.defines.VSM_SAMPLES=P.blurSamples,h.needsUpdate=!0,m.needsUpdate=!0),P.mapPass===null&&(P.mapPass=new Er(r.x,r.y)),h.uniforms.shadow_pass.value=P.map.texture,h.uniforms.resolution.value=P.mapSize,h.uniforms.radius.value=P.radius,n.setRenderTarget(P.mapPass),n.clear(),n.renderBufferDirect(C,null,L,h,_,null),m.uniforms.shadow_pass.value=P.mapPass.texture,m.uniforms.resolution.value=P.mapSize,m.uniforms.radius.value=P.radius,n.setRenderTarget(P.map),n.clear(),n.renderBufferDirect(C,null,L,m,_,null)}function y(P,C,L,S){let x=null;const U=L.isPointLight===!0?P.customDistanceMaterial:P.customDepthMaterial;if(U!==void 0)x=U;else if(x=L.isPointLight===!0?l:a,n.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){const w=x.uuid,I=C.uuid;let O=c[w];O===void 0&&(O={},c[w]=O);let $=O[I];$===void 0&&($=x.clone(),O[I]=$,C.addEventListener("dispose",D)),x=$}if(x.visible=C.visible,x.wireframe=C.wireframe,S===di?x.side=C.shadowSide!==null?C.shadowSide:C.side:x.side=C.shadowSide!==null?C.shadowSide:f[C.side],x.alphaMap=C.alphaMap,x.alphaTest=C.alphaTest,x.map=C.map,x.clipShadows=C.clipShadows,x.clippingPlanes=C.clippingPlanes,x.clipIntersection=C.clipIntersection,x.displacementMap=C.displacementMap,x.displacementScale=C.displacementScale,x.displacementBias=C.displacementBias,x.wireframeLinewidth=C.wireframeLinewidth,x.linewidth=C.linewidth,L.isPointLight===!0&&x.isMeshDistanceMaterial===!0){const w=n.properties.get(x);w.light=L}return x}function E(P,C,L,S,x){if(P.visible===!1)return;if(P.layers.test(C.layers)&&(P.isMesh||P.isLine||P.isPoints)&&(P.castShadow||P.receiveShadow&&x===di)&&(!P.frustumCulled||i.intersectsObject(P))){P.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,P.matrixWorld);const I=e.update(P),O=P.material;if(Array.isArray(O)){const $=I.groups;for(let k=0,K=$.length;k<K;k++){const W=$[k],pe=O[W.materialIndex];if(pe&&pe.visible){const ve=y(P,pe,S,x);P.onBeforeShadow(n,P,C,L,I,ve,W),n.renderBufferDirect(L,null,I,ve,P,W),P.onAfterShadow(n,P,C,L,I,ve,W)}}}else if(O.visible){const $=y(P,O,S,x);P.onBeforeShadow(n,P,C,L,I,$,null),n.renderBufferDirect(L,null,I,$,P,null),P.onAfterShadow(n,P,C,L,I,$,null)}}const w=P.children;for(let I=0,O=w.length;I<O;I++)E(w[I],C,L,S,x)}function D(P){P.target.removeEventListener("dispose",D);for(const L in c){const S=c[L],x=P.target.uuid;x in S&&(S[x].dispose(),delete S[x])}}}const Db={[cc]:uc,[fc]:pc,[dc]:mc,[ns]:hc,[uc]:cc,[pc]:fc,[mc]:dc,[hc]:ns};function Ub(n,e){function t(){let z=!1;const we=new At;let ae=null;const de=new At(0,0,0,0);return{setMask:function(Le){ae!==Le&&!z&&(n.colorMask(Le,Le,Le,Le),ae=Le)},setLocked:function(Le){z=Le},setClear:function(Le,Re,Ye,bt,Wt){Wt===!0&&(Le*=bt,Re*=bt,Ye*=bt),we.set(Le,Re,Ye,bt),de.equals(we)===!1&&(n.clearColor(Le,Re,Ye,bt),de.copy(we))},reset:function(){z=!1,ae=null,de.set(-1,0,0,0)}}}function i(){let z=!1,we=!1,ae=null,de=null,Le=null;return{setReversed:function(Re){if(we!==Re){const Ye=e.get("EXT_clip_control");we?Ye.clipControlEXT(Ye.LOWER_LEFT_EXT,Ye.ZERO_TO_ONE_EXT):Ye.clipControlEXT(Ye.LOWER_LEFT_EXT,Ye.NEGATIVE_ONE_TO_ONE_EXT);const bt=Le;Le=null,this.setClear(bt)}we=Re},getReversed:function(){return we},setTest:function(Re){Re?H(n.DEPTH_TEST):J(n.DEPTH_TEST)},setMask:function(Re){ae!==Re&&!z&&(n.depthMask(Re),ae=Re)},setFunc:function(Re){if(we&&(Re=Db[Re]),de!==Re){switch(Re){case cc:n.depthFunc(n.NEVER);break;case uc:n.depthFunc(n.ALWAYS);break;case fc:n.depthFunc(n.LESS);break;case ns:n.depthFunc(n.LEQUAL);break;case dc:n.depthFunc(n.EQUAL);break;case hc:n.depthFunc(n.GEQUAL);break;case pc:n.depthFunc(n.GREATER);break;case mc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}de=Re}},setLocked:function(Re){z=Re},setClear:function(Re){Le!==Re&&(we&&(Re=1-Re),n.clearDepth(Re),Le=Re)},reset:function(){z=!1,ae=null,de=null,Le=null,we=!1}}}function r(){let z=!1,we=null,ae=null,de=null,Le=null,Re=null,Ye=null,bt=null,Wt=null;return{setTest:function(ft){z||(ft?H(n.STENCIL_TEST):J(n.STENCIL_TEST))},setMask:function(ft){we!==ft&&!z&&(n.stencilMask(ft),we=ft)},setFunc:function(ft,On,ri){(ae!==ft||de!==On||Le!==ri)&&(n.stencilFunc(ft,On,ri),ae=ft,de=On,Le=ri)},setOp:function(ft,On,ri){(Re!==ft||Ye!==On||bt!==ri)&&(n.stencilOp(ft,On,ri),Re=ft,Ye=On,bt=ri)},setLocked:function(ft){z=ft},setClear:function(ft){Wt!==ft&&(n.clearStencil(ft),Wt=ft)},reset:function(){z=!1,we=null,ae=null,de=null,Le=null,Re=null,Ye=null,bt=null,Wt=null}}}const s=new t,o=new i,a=new r,l=new WeakMap,c=new WeakMap;let u={},f={},h=new WeakMap,m=[],g=null,_=!1,p=null,d=null,M=null,y=null,E=null,D=null,P=null,C=new Qe(0,0,0),L=0,S=!1,x=null,U=null,w=null,I=null,O=null;const $=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let k=!1,K=0;const W=n.getParameter(n.VERSION);W.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(W)[1]),k=K>=1):W.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),k=K>=2);let pe=null,ve={};const Ee=n.getParameter(n.SCISSOR_BOX),Ue=n.getParameter(n.VIEWPORT),We=new At().fromArray(Ee),se=new At().fromArray(Ue);function V(z,we,ae,de){const Le=new Uint8Array(4),Re=n.createTexture();n.bindTexture(z,Re),n.texParameteri(z,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(z,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ye=0;Ye<ae;Ye++)z===n.TEXTURE_3D||z===n.TEXTURE_2D_ARRAY?n.texImage3D(we,0,n.RGBA,1,1,de,0,n.RGBA,n.UNSIGNED_BYTE,Le):n.texImage2D(we+Ye,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Le);return Re}const ce={};ce[n.TEXTURE_2D]=V(n.TEXTURE_2D,n.TEXTURE_2D,1),ce[n.TEXTURE_CUBE_MAP]=V(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),ce[n.TEXTURE_2D_ARRAY]=V(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ce[n.TEXTURE_3D]=V(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),H(n.DEPTH_TEST),o.setFunc(ns),te(!1),le(If),H(n.CULL_FACE),A(Hi);function H(z){u[z]!==!0&&(n.enable(z),u[z]=!0)}function J(z){u[z]!==!1&&(n.disable(z),u[z]=!1)}function ue(z,we){return f[z]!==we?(n.bindFramebuffer(z,we),f[z]=we,z===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=we),z===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=we),!0):!1}function me(z,we){let ae=m,de=!1;if(z){ae=h.get(we),ae===void 0&&(ae=[],h.set(we,ae));const Le=z.textures;if(ae.length!==Le.length||ae[0]!==n.COLOR_ATTACHMENT0){for(let Re=0,Ye=Le.length;Re<Ye;Re++)ae[Re]=n.COLOR_ATTACHMENT0+Re;ae.length=Le.length,de=!0}}else ae[0]!==n.BACK&&(ae[0]=n.BACK,de=!0);de&&n.drawBuffers(ae)}function R(z){return g!==z?(n.useProgram(z),g=z,!0):!1}const F={[fr]:n.FUNC_ADD,[O0]:n.FUNC_SUBTRACT,[B0]:n.FUNC_REVERSE_SUBTRACT};F[k0]=n.MIN,F[z0]=n.MAX;const X={[H0]:n.ZERO,[V0]:n.ONE,[G0]:n.SRC_COLOR,[ac]:n.SRC_ALPHA,[K0]:n.SRC_ALPHA_SATURATE,[q0]:n.DST_COLOR,[$0]:n.DST_ALPHA,[W0]:n.ONE_MINUS_SRC_COLOR,[lc]:n.ONE_MINUS_SRC_ALPHA,[Y0]:n.ONE_MINUS_DST_COLOR,[X0]:n.ONE_MINUS_DST_ALPHA,[j0]:n.CONSTANT_COLOR,[Z0]:n.ONE_MINUS_CONSTANT_COLOR,[J0]:n.CONSTANT_ALPHA,[Q0]:n.ONE_MINUS_CONSTANT_ALPHA};function A(z,we,ae,de,Le,Re,Ye,bt,Wt,ft){if(z===Hi){_===!0&&(J(n.BLEND),_=!1);return}if(_===!1&&(H(n.BLEND),_=!0),z!==F0){if(z!==p||ft!==S){if((d!==fr||E!==fr)&&(n.blendEquation(n.FUNC_ADD),d=fr,E=fr),ft)switch(z){case Zr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ya:n.blendFunc(n.ONE,n.ONE);break;case Nf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Ff:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case Zr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ya:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Nf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Ff:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}M=null,y=null,D=null,P=null,C.set(0,0,0),L=0,p=z,S=ft}return}Le=Le||we,Re=Re||ae,Ye=Ye||de,(we!==d||Le!==E)&&(n.blendEquationSeparate(F[we],F[Le]),d=we,E=Le),(ae!==M||de!==y||Re!==D||Ye!==P)&&(n.blendFuncSeparate(X[ae],X[de],X[Re],X[Ye]),M=ae,y=de,D=Re,P=Ye),(bt.equals(C)===!1||Wt!==L)&&(n.blendColor(bt.r,bt.g,bt.b,Wt),C.copy(bt),L=Wt),p=z,S=!1}function oe(z,we){z.side===_n?J(n.CULL_FACE):H(n.CULL_FACE);let ae=z.side===dn;we&&(ae=!ae),te(ae),z.blending===Zr&&z.transparent===!1?A(Hi):A(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),o.setFunc(z.depthFunc),o.setTest(z.depthTest),o.setMask(z.depthWrite),s.setMask(z.colorWrite);const de=z.stencilWrite;a.setTest(de),de&&(a.setMask(z.stencilWriteMask),a.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),a.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),fe(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?H(n.SAMPLE_ALPHA_TO_COVERAGE):J(n.SAMPLE_ALPHA_TO_COVERAGE)}function te(z){x!==z&&(z?n.frontFace(n.CW):n.frontFace(n.CCW),x=z)}function le(z){z!==U0?(H(n.CULL_FACE),z!==U&&(z===If?n.cullFace(n.BACK):z===I0?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):J(n.CULL_FACE),U=z}function ie(z){z!==w&&(k&&n.lineWidth(z),w=z)}function fe(z,we,ae){z?(H(n.POLYGON_OFFSET_FILL),(I!==we||O!==ae)&&(n.polygonOffset(we,ae),I=we,O=ae)):J(n.POLYGON_OFFSET_FILL)}function Y(z){z?H(n.SCISSOR_TEST):J(n.SCISSOR_TEST)}function T(z){z===void 0&&(z=n.TEXTURE0+$-1),pe!==z&&(n.activeTexture(z),pe=z)}function v(z,we,ae){ae===void 0&&(pe===null?ae=n.TEXTURE0+$-1:ae=pe);let de=ve[ae];de===void 0&&(de={type:void 0,texture:void 0},ve[ae]=de),(de.type!==z||de.texture!==we)&&(pe!==ae&&(n.activeTexture(ae),pe=ae),n.bindTexture(z,we||ce[z]),de.type=z,de.texture=we)}function B(){const z=ve[pe];z!==void 0&&z.type!==void 0&&(n.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function j(){try{n.compressedTexImage2D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function re(){try{n.compressedTexImage3D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ne(){try{n.texSubImage2D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function xe(){try{n.texSubImage3D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ge(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ye(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ve(){try{n.texStorage2D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function he(){try{n.texStorage3D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Te(){try{n.texImage2D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Be(){try{n.texImage3D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ne(z){We.equals(z)===!1&&(n.scissor(z.x,z.y,z.z,z.w),We.copy(z))}function be(z){se.equals(z)===!1&&(n.viewport(z.x,z.y,z.z,z.w),se.copy(z))}function Je(z,we){let ae=c.get(we);ae===void 0&&(ae=new WeakMap,c.set(we,ae));let de=ae.get(z);de===void 0&&(de=n.getUniformBlockIndex(we,z.name),ae.set(z,de))}function Xe(z,we){const de=c.get(we).get(z);l.get(we)!==de&&(n.uniformBlockBinding(we,de,z.__bindingPointIndex),l.set(we,de))}function gt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},pe=null,ve={},f={},h=new WeakMap,m=[],g=null,_=!1,p=null,d=null,M=null,y=null,E=null,D=null,P=null,C=new Qe(0,0,0),L=0,S=!1,x=null,U=null,w=null,I=null,O=null,We.set(0,0,n.canvas.width,n.canvas.height),se.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:H,disable:J,bindFramebuffer:ue,drawBuffers:me,useProgram:R,setBlending:A,setMaterial:oe,setFlipSided:te,setCullFace:le,setLineWidth:ie,setPolygonOffset:fe,setScissorTest:Y,activeTexture:T,bindTexture:v,unbindTexture:B,compressedTexImage2D:j,compressedTexImage3D:re,texImage2D:Te,texImage3D:Be,updateUBOMapping:Je,uniformBlockBinding:Xe,texStorage2D:Ve,texStorage3D:he,texSubImage2D:ne,texSubImage3D:xe,compressedTexSubImage2D:ge,compressedTexSubImage3D:ye,scissor:Ne,viewport:be,reset:gt}}function Ib(n,e,t,i,r,s,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new pt,u=new WeakMap;let f;const h=new WeakMap;let m=!1;try{m=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(T,v){return m?new OffscreenCanvas(T,v):Ea("canvas")}function _(T,v,B){let j=1;const re=Y(T);if((re.width>B||re.height>B)&&(j=B/Math.max(re.width,re.height)),j<1)if(typeof HTMLImageElement!="undefined"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&T instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&T instanceof ImageBitmap||typeof VideoFrame!="undefined"&&T instanceof VideoFrame){const ne=Math.floor(j*re.width),xe=Math.floor(j*re.height);f===void 0&&(f=g(ne,xe));const ge=v?g(ne,xe):f;return ge.width=ne,ge.height=xe,ge.getContext("2d").drawImage(T,0,0,ne,xe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+re.width+"x"+re.height+") to ("+ne+"x"+xe+")."),ge}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+re.width+"x"+re.height+")."),T;return T}function p(T){return T.generateMipmaps}function d(T){n.generateMipmap(T)}function M(T){return T.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?n.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function y(T,v,B,j,re=!1){if(T!==null){if(n[T]!==void 0)return n[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let ne=v;if(v===n.RED&&(B===n.FLOAT&&(ne=n.R32F),B===n.HALF_FLOAT&&(ne=n.R16F),B===n.UNSIGNED_BYTE&&(ne=n.R8)),v===n.RED_INTEGER&&(B===n.UNSIGNED_BYTE&&(ne=n.R8UI),B===n.UNSIGNED_SHORT&&(ne=n.R16UI),B===n.UNSIGNED_INT&&(ne=n.R32UI),B===n.BYTE&&(ne=n.R8I),B===n.SHORT&&(ne=n.R16I),B===n.INT&&(ne=n.R32I)),v===n.RG&&(B===n.FLOAT&&(ne=n.RG32F),B===n.HALF_FLOAT&&(ne=n.RG16F),B===n.UNSIGNED_BYTE&&(ne=n.RG8)),v===n.RG_INTEGER&&(B===n.UNSIGNED_BYTE&&(ne=n.RG8UI),B===n.UNSIGNED_SHORT&&(ne=n.RG16UI),B===n.UNSIGNED_INT&&(ne=n.RG32UI),B===n.BYTE&&(ne=n.RG8I),B===n.SHORT&&(ne=n.RG16I),B===n.INT&&(ne=n.RG32I)),v===n.RGB_INTEGER&&(B===n.UNSIGNED_BYTE&&(ne=n.RGB8UI),B===n.UNSIGNED_SHORT&&(ne=n.RGB16UI),B===n.UNSIGNED_INT&&(ne=n.RGB32UI),B===n.BYTE&&(ne=n.RGB8I),B===n.SHORT&&(ne=n.RGB16I),B===n.INT&&(ne=n.RGB32I)),v===n.RGBA_INTEGER&&(B===n.UNSIGNED_BYTE&&(ne=n.RGBA8UI),B===n.UNSIGNED_SHORT&&(ne=n.RGBA16UI),B===n.UNSIGNED_INT&&(ne=n.RGBA32UI),B===n.BYTE&&(ne=n.RGBA8I),B===n.SHORT&&(ne=n.RGBA16I),B===n.INT&&(ne=n.RGBA32I)),v===n.RGB&&B===n.UNSIGNED_INT_5_9_9_9_REV&&(ne=n.RGB9_E5),v===n.RGBA){const xe=re?Ma:st.getTransfer(j);B===n.FLOAT&&(ne=n.RGBA32F),B===n.HALF_FLOAT&&(ne=n.RGBA16F),B===n.UNSIGNED_BYTE&&(ne=xe===ht?n.SRGB8_ALPHA8:n.RGBA8),B===n.UNSIGNED_SHORT_4_4_4_4&&(ne=n.RGBA4),B===n.UNSIGNED_SHORT_5_5_5_1&&(ne=n.RGB5_A1)}return(ne===n.R16F||ne===n.R32F||ne===n.RG16F||ne===n.RG32F||ne===n.RGBA16F||ne===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ne}function E(T,v){let B;return T?v===null||v===Sr||v===ss?B=n.DEPTH24_STENCIL8:v===vi?B=n.DEPTH32F_STENCIL8:v===to&&(B=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===Sr||v===ss?B=n.DEPTH_COMPONENT24:v===vi?B=n.DEPTH_COMPONENT32F:v===to&&(B=n.DEPTH_COMPONENT16),B}function D(T,v){return p(T)===!0||T.isFramebufferTexture&&T.minFilter!==xn&&T.minFilter!==Pn?Math.log2(Math.max(v.width,v.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?v.mipmaps.length:1}function P(T){const v=T.target;v.removeEventListener("dispose",P),L(v),v.isVideoTexture&&u.delete(v)}function C(T){const v=T.target;v.removeEventListener("dispose",C),x(v)}function L(T){const v=i.get(T);if(v.__webglInit===void 0)return;const B=T.source,j=h.get(B);if(j){const re=j[v.__cacheKey];re.usedTimes--,re.usedTimes===0&&S(T),Object.keys(j).length===0&&h.delete(B)}i.remove(T)}function S(T){const v=i.get(T);n.deleteTexture(v.__webglTexture);const B=T.source,j=h.get(B);delete j[v.__cacheKey],o.memory.textures--}function x(T){const v=i.get(T);if(T.depthTexture&&(T.depthTexture.dispose(),i.remove(T.depthTexture)),T.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(v.__webglFramebuffer[j]))for(let re=0;re<v.__webglFramebuffer[j].length;re++)n.deleteFramebuffer(v.__webglFramebuffer[j][re]);else n.deleteFramebuffer(v.__webglFramebuffer[j]);v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer[j])}else{if(Array.isArray(v.__webglFramebuffer))for(let j=0;j<v.__webglFramebuffer.length;j++)n.deleteFramebuffer(v.__webglFramebuffer[j]);else n.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&n.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let j=0;j<v.__webglColorRenderbuffer.length;j++)v.__webglColorRenderbuffer[j]&&n.deleteRenderbuffer(v.__webglColorRenderbuffer[j]);v.__webglDepthRenderbuffer&&n.deleteRenderbuffer(v.__webglDepthRenderbuffer)}const B=T.textures;for(let j=0,re=B.length;j<re;j++){const ne=i.get(B[j]);ne.__webglTexture&&(n.deleteTexture(ne.__webglTexture),o.memory.textures--),i.remove(B[j])}i.remove(T)}let U=0;function w(){U=0}function I(){const T=U;return T>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+r.maxTextures),U+=1,T}function O(T){const v=[];return v.push(T.wrapS),v.push(T.wrapT),v.push(T.wrapR||0),v.push(T.magFilter),v.push(T.minFilter),v.push(T.anisotropy),v.push(T.internalFormat),v.push(T.format),v.push(T.type),v.push(T.generateMipmaps),v.push(T.premultiplyAlpha),v.push(T.flipY),v.push(T.unpackAlignment),v.push(T.colorSpace),v.join()}function $(T,v){const B=i.get(T);if(T.isVideoTexture&&ie(T),T.isRenderTargetTexture===!1&&T.version>0&&B.__version!==T.version){const j=T.image;if(j===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{se(B,T,v);return}}t.bindTexture(n.TEXTURE_2D,B.__webglTexture,n.TEXTURE0+v)}function k(T,v){const B=i.get(T);if(T.version>0&&B.__version!==T.version){se(B,T,v);return}t.bindTexture(n.TEXTURE_2D_ARRAY,B.__webglTexture,n.TEXTURE0+v)}function K(T,v){const B=i.get(T);if(T.version>0&&B.__version!==T.version){se(B,T,v);return}t.bindTexture(n.TEXTURE_3D,B.__webglTexture,n.TEXTURE0+v)}function W(T,v){const B=i.get(T);if(T.version>0&&B.__version!==T.version){V(B,T,v);return}t.bindTexture(n.TEXTURE_CUBE_MAP,B.__webglTexture,n.TEXTURE0+v)}const pe={[eo]:n.REPEAT,[pr]:n.CLAMP_TO_EDGE,[vc]:n.MIRRORED_REPEAT},ve={[xn]:n.NEAREST,[cx]:n.NEAREST_MIPMAP_NEAREST,[So]:n.NEAREST_MIPMAP_LINEAR,[Pn]:n.LINEAR,[hl]:n.LINEAR_MIPMAP_NEAREST,[mr]:n.LINEAR_MIPMAP_LINEAR},Ee={[px]:n.NEVER,[yx]:n.ALWAYS,[mx]:n.LESS,[Op]:n.LEQUAL,[gx]:n.EQUAL,[xx]:n.GEQUAL,[_x]:n.GREATER,[vx]:n.NOTEQUAL};function Ue(T,v){if(v.type===vi&&e.has("OES_texture_float_linear")===!1&&(v.magFilter===Pn||v.magFilter===hl||v.magFilter===So||v.magFilter===mr||v.minFilter===Pn||v.minFilter===hl||v.minFilter===So||v.minFilter===mr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(T,n.TEXTURE_WRAP_S,pe[v.wrapS]),n.texParameteri(T,n.TEXTURE_WRAP_T,pe[v.wrapT]),(T===n.TEXTURE_3D||T===n.TEXTURE_2D_ARRAY)&&n.texParameteri(T,n.TEXTURE_WRAP_R,pe[v.wrapR]),n.texParameteri(T,n.TEXTURE_MAG_FILTER,ve[v.magFilter]),n.texParameteri(T,n.TEXTURE_MIN_FILTER,ve[v.minFilter]),v.compareFunction&&(n.texParameteri(T,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(T,n.TEXTURE_COMPARE_FUNC,Ee[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===xn||v.minFilter!==So&&v.minFilter!==mr||v.type===vi&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||i.get(v).__currentAnisotropy){const B=e.get("EXT_texture_filter_anisotropic");n.texParameterf(T,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,r.getMaxAnisotropy())),i.get(v).__currentAnisotropy=v.anisotropy}}}function We(T,v){let B=!1;T.__webglInit===void 0&&(T.__webglInit=!0,v.addEventListener("dispose",P));const j=v.source;let re=h.get(j);re===void 0&&(re={},h.set(j,re));const ne=O(v);if(ne!==T.__cacheKey){re[ne]===void 0&&(re[ne]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,B=!0),re[ne].usedTimes++;const xe=re[T.__cacheKey];xe!==void 0&&(re[T.__cacheKey].usedTimes--,xe.usedTimes===0&&S(v)),T.__cacheKey=ne,T.__webglTexture=re[ne].texture}return B}function se(T,v,B){let j=n.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(j=n.TEXTURE_2D_ARRAY),v.isData3DTexture&&(j=n.TEXTURE_3D);const re=We(T,v),ne=v.source;t.bindTexture(j,T.__webglTexture,n.TEXTURE0+B);const xe=i.get(ne);if(ne.version!==xe.__version||re===!0){t.activeTexture(n.TEXTURE0+B);const ge=st.getPrimaries(st.workingColorSpace),ye=v.colorSpace===Oi?null:st.getPrimaries(v.colorSpace),Ve=v.colorSpace===Oi||ge===ye?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ve);let he=_(v.image,!1,r.maxTextureSize);he=fe(v,he);const Te=s.convert(v.format,v.colorSpace),Be=s.convert(v.type);let Ne=y(v.internalFormat,Te,Be,v.colorSpace,v.isVideoTexture);Ue(j,v);let be;const Je=v.mipmaps,Xe=v.isVideoTexture!==!0,gt=xe.__version===void 0||re===!0,z=ne.dataReady,we=D(v,he);if(v.isDepthTexture)Ne=E(v.format===os,v.type),gt&&(Xe?t.texStorage2D(n.TEXTURE_2D,1,Ne,he.width,he.height):t.texImage2D(n.TEXTURE_2D,0,Ne,he.width,he.height,0,Te,Be,null));else if(v.isDataTexture)if(Je.length>0){Xe&&gt&&t.texStorage2D(n.TEXTURE_2D,we,Ne,Je[0].width,Je[0].height);for(let ae=0,de=Je.length;ae<de;ae++)be=Je[ae],Xe?z&&t.texSubImage2D(n.TEXTURE_2D,ae,0,0,be.width,be.height,Te,Be,be.data):t.texImage2D(n.TEXTURE_2D,ae,Ne,be.width,be.height,0,Te,Be,be.data);v.generateMipmaps=!1}else Xe?(gt&&t.texStorage2D(n.TEXTURE_2D,we,Ne,he.width,he.height),z&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,he.width,he.height,Te,Be,he.data)):t.texImage2D(n.TEXTURE_2D,0,Ne,he.width,he.height,0,Te,Be,he.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){Xe&&gt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,we,Ne,Je[0].width,Je[0].height,he.depth);for(let ae=0,de=Je.length;ae<de;ae++)if(be=Je[ae],v.format!==Ln)if(Te!==null)if(Xe){if(z)if(v.layerUpdates.size>0){const Le=pd(be.width,be.height,v.format,v.type);for(const Re of v.layerUpdates){const Ye=be.data.subarray(Re*Le/be.data.BYTES_PER_ELEMENT,(Re+1)*Le/be.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ae,0,0,Re,be.width,be.height,1,Te,Ye)}v.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ae,0,0,0,be.width,be.height,he.depth,Te,be.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ae,Ne,be.width,be.height,he.depth,0,be.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Xe?z&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ae,0,0,0,be.width,be.height,he.depth,Te,Be,be.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ae,Ne,be.width,be.height,he.depth,0,Te,Be,be.data)}else{Xe&&gt&&t.texStorage2D(n.TEXTURE_2D,we,Ne,Je[0].width,Je[0].height);for(let ae=0,de=Je.length;ae<de;ae++)be=Je[ae],v.format!==Ln?Te!==null?Xe?z&&t.compressedTexSubImage2D(n.TEXTURE_2D,ae,0,0,be.width,be.height,Te,be.data):t.compressedTexImage2D(n.TEXTURE_2D,ae,Ne,be.width,be.height,0,be.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Xe?z&&t.texSubImage2D(n.TEXTURE_2D,ae,0,0,be.width,be.height,Te,Be,be.data):t.texImage2D(n.TEXTURE_2D,ae,Ne,be.width,be.height,0,Te,Be,be.data)}else if(v.isDataArrayTexture)if(Xe){if(gt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,we,Ne,he.width,he.height,he.depth),z)if(v.layerUpdates.size>0){const ae=pd(he.width,he.height,v.format,v.type);for(const de of v.layerUpdates){const Le=he.data.subarray(de*ae/he.data.BYTES_PER_ELEMENT,(de+1)*ae/he.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,de,he.width,he.height,1,Te,Be,Le)}v.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,he.width,he.height,he.depth,Te,Be,he.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Ne,he.width,he.height,he.depth,0,Te,Be,he.data);else if(v.isData3DTexture)Xe?(gt&&t.texStorage3D(n.TEXTURE_3D,we,Ne,he.width,he.height,he.depth),z&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,he.width,he.height,he.depth,Te,Be,he.data)):t.texImage3D(n.TEXTURE_3D,0,Ne,he.width,he.height,he.depth,0,Te,Be,he.data);else if(v.isFramebufferTexture){if(gt)if(Xe)t.texStorage2D(n.TEXTURE_2D,we,Ne,he.width,he.height);else{let ae=he.width,de=he.height;for(let Le=0;Le<we;Le++)t.texImage2D(n.TEXTURE_2D,Le,Ne,ae,de,0,Te,Be,null),ae>>=1,de>>=1}}else if(Je.length>0){if(Xe&&gt){const ae=Y(Je[0]);t.texStorage2D(n.TEXTURE_2D,we,Ne,ae.width,ae.height)}for(let ae=0,de=Je.length;ae<de;ae++)be=Je[ae],Xe?z&&t.texSubImage2D(n.TEXTURE_2D,ae,0,0,Te,Be,be):t.texImage2D(n.TEXTURE_2D,ae,Ne,Te,Be,be);v.generateMipmaps=!1}else if(Xe){if(gt){const ae=Y(he);t.texStorage2D(n.TEXTURE_2D,we,Ne,ae.width,ae.height)}z&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Te,Be,he)}else t.texImage2D(n.TEXTURE_2D,0,Ne,Te,Be,he);p(v)&&d(j),xe.__version=ne.version,v.onUpdate&&v.onUpdate(v)}T.__version=v.version}function V(T,v,B){if(v.image.length!==6)return;const j=We(T,v),re=v.source;t.bindTexture(n.TEXTURE_CUBE_MAP,T.__webglTexture,n.TEXTURE0+B);const ne=i.get(re);if(re.version!==ne.__version||j===!0){t.activeTexture(n.TEXTURE0+B);const xe=st.getPrimaries(st.workingColorSpace),ge=v.colorSpace===Oi?null:st.getPrimaries(v.colorSpace),ye=v.colorSpace===Oi||xe===ge?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ye);const Ve=v.isCompressedTexture||v.image[0].isCompressedTexture,he=v.image[0]&&v.image[0].isDataTexture,Te=[];for(let de=0;de<6;de++)!Ve&&!he?Te[de]=_(v.image[de],!0,r.maxCubemapSize):Te[de]=he?v.image[de].image:v.image[de],Te[de]=fe(v,Te[de]);const Be=Te[0],Ne=s.convert(v.format,v.colorSpace),be=s.convert(v.type),Je=y(v.internalFormat,Ne,be,v.colorSpace),Xe=v.isVideoTexture!==!0,gt=ne.__version===void 0||j===!0,z=re.dataReady;let we=D(v,Be);Ue(n.TEXTURE_CUBE_MAP,v);let ae;if(Ve){Xe&&gt&&t.texStorage2D(n.TEXTURE_CUBE_MAP,we,Je,Be.width,Be.height);for(let de=0;de<6;de++){ae=Te[de].mipmaps;for(let Le=0;Le<ae.length;Le++){const Re=ae[Le];v.format!==Ln?Ne!==null?Xe?z&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,Le,0,0,Re.width,Re.height,Ne,Re.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,Le,Je,Re.width,Re.height,0,Re.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Xe?z&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,Le,0,0,Re.width,Re.height,Ne,be,Re.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,Le,Je,Re.width,Re.height,0,Ne,be,Re.data)}}}else{if(ae=v.mipmaps,Xe&&gt){ae.length>0&&we++;const de=Y(Te[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,we,Je,de.width,de.height)}for(let de=0;de<6;de++)if(he){Xe?z&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,0,0,Te[de].width,Te[de].height,Ne,be,Te[de].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,Je,Te[de].width,Te[de].height,0,Ne,be,Te[de].data);for(let Le=0;Le<ae.length;Le++){const Ye=ae[Le].image[de].image;Xe?z&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,Le+1,0,0,Ye.width,Ye.height,Ne,be,Ye.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,Le+1,Je,Ye.width,Ye.height,0,Ne,be,Ye.data)}}else{Xe?z&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,0,0,Ne,be,Te[de]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,Je,Ne,be,Te[de]);for(let Le=0;Le<ae.length;Le++){const Re=ae[Le];Xe?z&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,Le+1,0,0,Ne,be,Re.image[de]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,Le+1,Je,Ne,be,Re.image[de])}}}p(v)&&d(n.TEXTURE_CUBE_MAP),ne.__version=re.version,v.onUpdate&&v.onUpdate(v)}T.__version=v.version}function ce(T,v,B,j,re,ne){const xe=s.convert(B.format,B.colorSpace),ge=s.convert(B.type),ye=y(B.internalFormat,xe,ge,B.colorSpace),Ve=i.get(v),he=i.get(B);if(he.__renderTarget=v,!Ve.__hasExternalTextures){const Te=Math.max(1,v.width>>ne),Be=Math.max(1,v.height>>ne);re===n.TEXTURE_3D||re===n.TEXTURE_2D_ARRAY?t.texImage3D(re,ne,ye,Te,Be,v.depth,0,xe,ge,null):t.texImage2D(re,ne,ye,Te,Be,0,xe,ge,null)}t.bindFramebuffer(n.FRAMEBUFFER,T),le(v)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,j,re,he.__webglTexture,0,te(v)):(re===n.TEXTURE_2D||re>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&re<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,j,re,he.__webglTexture,ne),t.bindFramebuffer(n.FRAMEBUFFER,null)}function H(T,v,B){if(n.bindRenderbuffer(n.RENDERBUFFER,T),v.depthBuffer){const j=v.depthTexture,re=j&&j.isDepthTexture?j.type:null,ne=E(v.stencilBuffer,re),xe=v.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ge=te(v);le(v)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ge,ne,v.width,v.height):B?n.renderbufferStorageMultisample(n.RENDERBUFFER,ge,ne,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,ne,v.width,v.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,xe,n.RENDERBUFFER,T)}else{const j=v.textures;for(let re=0;re<j.length;re++){const ne=j[re],xe=s.convert(ne.format,ne.colorSpace),ge=s.convert(ne.type),ye=y(ne.internalFormat,xe,ge,ne.colorSpace),Ve=te(v);B&&le(v)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ve,ye,v.width,v.height):le(v)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ve,ye,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,ye,v.width,v.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function J(T,v){if(v&&v.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,T),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const j=i.get(v.depthTexture);j.__renderTarget=v,(!j.__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),$(v.depthTexture,0);const re=j.__webglTexture,ne=te(v);if(v.depthTexture.format===Jr)le(v)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,re,0,ne):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,re,0);else if(v.depthTexture.format===os)le(v)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,re,0,ne):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,re,0);else throw new Error("Unknown depthTexture format")}function ue(T){const v=i.get(T),B=T.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==T.depthTexture){const j=T.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),j){const re=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,j.removeEventListener("dispose",re)};j.addEventListener("dispose",re),v.__depthDisposeCallback=re}v.__boundDepthTexture=j}if(T.depthTexture&&!v.__autoAllocateDepthBuffer){if(B)throw new Error("target.depthTexture not supported in Cube render targets");J(v.__webglFramebuffer,T)}else if(B){v.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(t.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer[j]),v.__webglDepthbuffer[j]===void 0)v.__webglDepthbuffer[j]=n.createRenderbuffer(),H(v.__webglDepthbuffer[j],T,!1);else{const re=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ne=v.__webglDepthbuffer[j];n.bindRenderbuffer(n.RENDERBUFFER,ne),n.framebufferRenderbuffer(n.FRAMEBUFFER,re,n.RENDERBUFFER,ne)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=n.createRenderbuffer(),H(v.__webglDepthbuffer,T,!1);else{const j=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,re=v.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,re),n.framebufferRenderbuffer(n.FRAMEBUFFER,j,n.RENDERBUFFER,re)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function me(T,v,B){const j=i.get(T);v!==void 0&&ce(j.__webglFramebuffer,T,T.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),B!==void 0&&ue(T)}function R(T){const v=T.texture,B=i.get(T),j=i.get(v);T.addEventListener("dispose",C);const re=T.textures,ne=T.isWebGLCubeRenderTarget===!0,xe=re.length>1;if(xe||(j.__webglTexture===void 0&&(j.__webglTexture=n.createTexture()),j.__version=v.version,o.memory.textures++),ne){B.__webglFramebuffer=[];for(let ge=0;ge<6;ge++)if(v.mipmaps&&v.mipmaps.length>0){B.__webglFramebuffer[ge]=[];for(let ye=0;ye<v.mipmaps.length;ye++)B.__webglFramebuffer[ge][ye]=n.createFramebuffer()}else B.__webglFramebuffer[ge]=n.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){B.__webglFramebuffer=[];for(let ge=0;ge<v.mipmaps.length;ge++)B.__webglFramebuffer[ge]=n.createFramebuffer()}else B.__webglFramebuffer=n.createFramebuffer();if(xe)for(let ge=0,ye=re.length;ge<ye;ge++){const Ve=i.get(re[ge]);Ve.__webglTexture===void 0&&(Ve.__webglTexture=n.createTexture(),o.memory.textures++)}if(T.samples>0&&le(T)===!1){B.__webglMultisampledFramebuffer=n.createFramebuffer(),B.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let ge=0;ge<re.length;ge++){const ye=re[ge];B.__webglColorRenderbuffer[ge]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,B.__webglColorRenderbuffer[ge]);const Ve=s.convert(ye.format,ye.colorSpace),he=s.convert(ye.type),Te=y(ye.internalFormat,Ve,he,ye.colorSpace,T.isXRRenderTarget===!0),Be=te(T);n.renderbufferStorageMultisample(n.RENDERBUFFER,Be,Te,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ge,n.RENDERBUFFER,B.__webglColorRenderbuffer[ge])}n.bindRenderbuffer(n.RENDERBUFFER,null),T.depthBuffer&&(B.__webglDepthRenderbuffer=n.createRenderbuffer(),H(B.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ne){t.bindTexture(n.TEXTURE_CUBE_MAP,j.__webglTexture),Ue(n.TEXTURE_CUBE_MAP,v);for(let ge=0;ge<6;ge++)if(v.mipmaps&&v.mipmaps.length>0)for(let ye=0;ye<v.mipmaps.length;ye++)ce(B.__webglFramebuffer[ge][ye],T,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,ye);else ce(B.__webglFramebuffer[ge],T,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0);p(v)&&d(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(xe){for(let ge=0,ye=re.length;ge<ye;ge++){const Ve=re[ge],he=i.get(Ve);t.bindTexture(n.TEXTURE_2D,he.__webglTexture),Ue(n.TEXTURE_2D,Ve),ce(B.__webglFramebuffer,T,Ve,n.COLOR_ATTACHMENT0+ge,n.TEXTURE_2D,0),p(Ve)&&d(n.TEXTURE_2D)}t.unbindTexture()}else{let ge=n.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(ge=T.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ge,j.__webglTexture),Ue(ge,v),v.mipmaps&&v.mipmaps.length>0)for(let ye=0;ye<v.mipmaps.length;ye++)ce(B.__webglFramebuffer[ye],T,v,n.COLOR_ATTACHMENT0,ge,ye);else ce(B.__webglFramebuffer,T,v,n.COLOR_ATTACHMENT0,ge,0);p(v)&&d(ge),t.unbindTexture()}T.depthBuffer&&ue(T)}function F(T){const v=T.textures;for(let B=0,j=v.length;B<j;B++){const re=v[B];if(p(re)){const ne=M(T),xe=i.get(re).__webglTexture;t.bindTexture(ne,xe),d(ne),t.unbindTexture()}}}const X=[],A=[];function oe(T){if(T.samples>0){if(le(T)===!1){const v=T.textures,B=T.width,j=T.height;let re=n.COLOR_BUFFER_BIT;const ne=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,xe=i.get(T),ge=v.length>1;if(ge)for(let ye=0;ye<v.length;ye++)t.bindFramebuffer(n.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ye,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,xe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ye,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,xe.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,xe.__webglFramebuffer);for(let ye=0;ye<v.length;ye++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(re|=n.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(re|=n.STENCIL_BUFFER_BIT)),ge){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,xe.__webglColorRenderbuffer[ye]);const Ve=i.get(v[ye]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Ve,0)}n.blitFramebuffer(0,0,B,j,0,0,B,j,re,n.NEAREST),l===!0&&(X.length=0,A.length=0,X.push(n.COLOR_ATTACHMENT0+ye),T.depthBuffer&&T.resolveDepthBuffer===!1&&(X.push(ne),A.push(ne),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,A)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,X))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ge)for(let ye=0;ye<v.length;ye++){t.bindFramebuffer(n.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ye,n.RENDERBUFFER,xe.__webglColorRenderbuffer[ye]);const Ve=i.get(v[ye]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,xe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ye,n.TEXTURE_2D,Ve,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,xe.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&l){const v=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[v])}}}function te(T){return Math.min(r.maxSamples,T.samples)}function le(T){const v=i.get(T);return T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function ie(T){const v=o.render.frame;u.get(T)!==v&&(u.set(T,v),T.update())}function fe(T,v){const B=T.colorSpace,j=T.format,re=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||B!==as&&B!==Oi&&(st.getTransfer(B)===ht?(j!==Ln||re!==Si)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",B)),v}function Y(T){return typeof HTMLImageElement!="undefined"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame!="undefined"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=I,this.resetTextureUnits=w,this.setTexture2D=$,this.setTexture2DArray=k,this.setTexture3D=K,this.setTextureCube=W,this.rebindTextures=me,this.setupRenderTarget=R,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=oe,this.setupDepthRenderbuffer=ue,this.setupFrameBufferTexture=ce,this.useMultisampledRTT=le}function Nb(n,e){function t(i,r=Oi){let s;const o=st.getTransfer(r);if(i===Si)return n.UNSIGNED_BYTE;if(i===Mu)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Su)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Rp)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Ap)return n.BYTE;if(i===Cp)return n.SHORT;if(i===to)return n.UNSIGNED_SHORT;if(i===yu)return n.INT;if(i===Sr)return n.UNSIGNED_INT;if(i===vi)return n.FLOAT;if(i===lo)return n.HALF_FLOAT;if(i===Pp)return n.ALPHA;if(i===Lp)return n.RGB;if(i===Ln)return n.RGBA;if(i===Dp)return n.LUMINANCE;if(i===Up)return n.LUMINANCE_ALPHA;if(i===Jr)return n.DEPTH_COMPONENT;if(i===os)return n.DEPTH_STENCIL;if(i===Ip)return n.RED;if(i===Eu)return n.RED_INTEGER;if(i===Np)return n.RG;if(i===bu)return n.RG_INTEGER;if(i===Tu)return n.RGBA_INTEGER;if(i===Jo||i===Qo||i===ea||i===ta)if(o===ht)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Jo)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Qo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ea)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ta)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Jo)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Qo)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ea)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ta)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===xc||i===yc||i===Mc||i===Sc)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===xc)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===yc)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Mc)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Sc)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ec||i===bc||i===Tc)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Ec||i===bc)return o===ht?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Tc)return o===ht?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===wc||i===Ac||i===Cc||i===Rc||i===Pc||i===Lc||i===Dc||i===Uc||i===Ic||i===Nc||i===Fc||i===Oc||i===Bc||i===kc)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===wc)return o===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ac)return o===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Cc)return o===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Rc)return o===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Pc)return o===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Lc)return o===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Dc)return o===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Uc)return o===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ic)return o===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Nc)return o===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Fc)return o===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Oc)return o===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Bc)return o===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===kc)return o===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===na||i===zc||i===Hc)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===na)return o===ht?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===zc)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Hc)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Fp||i===Vc||i===Gc||i===Wc)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===na)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Vc)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Gc)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Wc)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ss?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const Fb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ob=`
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

}`;class Bb{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){const r=new nn,s=e.properties.get(r);s.__webglTexture=t.texture,(t.depthNear!==i.depthNear||t.depthFar!==i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new Fn({vertexShader:Fb,fragmentShader:Ob,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new tn(new br(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class kb extends hs{constructor(e,t){super();const i=this;let r=null,s=1,o=null,a="local-floor",l=1,c=null,u=null,f=null,h=null,m=null,g=null;const _=new Bb,p=t.getContextAttributes();let d=null,M=null;const y=[],E=[],D=new pt;let P=null;const C=new An;C.viewport=new At;const L=new An;L.viewport=new At;const S=[C,L],x=new sy;let U=null,w=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(se){let V=y[se];return V===void 0&&(V=new Il,y[se]=V),V.getTargetRaySpace()},this.getControllerGrip=function(se){let V=y[se];return V===void 0&&(V=new Il,y[se]=V),V.getGripSpace()},this.getHand=function(se){let V=y[se];return V===void 0&&(V=new Il,y[se]=V),V.getHandSpace()};function I(se){const V=E.indexOf(se.inputSource);if(V===-1)return;const ce=y[V];ce!==void 0&&(ce.update(se.inputSource,se.frame,c||o),ce.dispatchEvent({type:se.type,data:se.inputSource}))}function O(){r.removeEventListener("select",I),r.removeEventListener("selectstart",I),r.removeEventListener("selectend",I),r.removeEventListener("squeeze",I),r.removeEventListener("squeezestart",I),r.removeEventListener("squeezeend",I),r.removeEventListener("end",O),r.removeEventListener("inputsourceschange",$);for(let se=0;se<y.length;se++){const V=E[se];V!==null&&(E[se]=null,y[se].disconnect(V))}U=null,w=null,_.reset(),e.setRenderTarget(d),m=null,h=null,f=null,r=null,M=null,We.stop(),i.isPresenting=!1,e.setPixelRatio(P),e.setSize(D.width,D.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(se){s=se,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(se){a=se,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(se){c=se},this.getBaseLayer=function(){return h!==null?h:m},this.getBinding=function(){return f},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(se){if(r=se,r!==null){if(d=e.getRenderTarget(),r.addEventListener("select",I),r.addEventListener("selectstart",I),r.addEventListener("selectend",I),r.addEventListener("squeeze",I),r.addEventListener("squeezestart",I),r.addEventListener("squeezeend",I),r.addEventListener("end",O),r.addEventListener("inputsourceschange",$),p.xrCompatible!==!0&&await t.makeXRCompatible(),P=e.getPixelRatio(),e.getSize(D),typeof XRWebGLBinding!="undefined"&&"createProjectionLayer"in XRWebGLBinding.prototype){let ce=null,H=null,J=null;p.depth&&(J=p.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ce=p.stencil?os:Jr,H=p.stencil?ss:Sr);const ue={colorFormat:t.RGBA8,depthFormat:J,scaleFactor:s};f=new XRWebGLBinding(r,t),h=f.createProjectionLayer(ue),r.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),M=new Er(h.textureWidth,h.textureHeight,{format:Ln,type:Si,depthTexture:new Kp(h.textureWidth,h.textureHeight,H,void 0,void 0,void 0,void 0,void 0,void 0,ce),stencilBuffer:p.stencil,colorSpace:e.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1})}else{const ce={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:s};m=new XRWebGLLayer(r,t,ce),r.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),M=new Er(m.framebufferWidth,m.framebufferHeight,{format:Ln,type:Si,colorSpace:e.outputColorSpace,stencilBuffer:p.stencil})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),We.setContext(r),We.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function $(se){for(let V=0;V<se.removed.length;V++){const ce=se.removed[V],H=E.indexOf(ce);H>=0&&(E[H]=null,y[H].disconnect(ce))}for(let V=0;V<se.added.length;V++){const ce=se.added[V];let H=E.indexOf(ce);if(H===-1){for(let ue=0;ue<y.length;ue++)if(ue>=E.length){E.push(ce),H=ue;break}else if(E[ue]===null){E[ue]=ce,H=ue;break}if(H===-1)break}const J=y[H];J&&J.connect(ce)}}const k=new Z,K=new Z;function W(se,V,ce){k.setFromMatrixPosition(V.matrixWorld),K.setFromMatrixPosition(ce.matrixWorld);const H=k.distanceTo(K),J=V.projectionMatrix.elements,ue=ce.projectionMatrix.elements,me=J[14]/(J[10]-1),R=J[14]/(J[10]+1),F=(J[9]+1)/J[5],X=(J[9]-1)/J[5],A=(J[8]-1)/J[0],oe=(ue[8]+1)/ue[0],te=me*A,le=me*oe,ie=H/(-A+oe),fe=ie*-A;if(V.matrixWorld.decompose(se.position,se.quaternion,se.scale),se.translateX(fe),se.translateZ(ie),se.matrixWorld.compose(se.position,se.quaternion,se.scale),se.matrixWorldInverse.copy(se.matrixWorld).invert(),J[10]===-1)se.projectionMatrix.copy(V.projectionMatrix),se.projectionMatrixInverse.copy(V.projectionMatrixInverse);else{const Y=me+ie,T=R+ie,v=te-fe,B=le+(H-fe),j=F*R/T*Y,re=X*R/T*Y;se.projectionMatrix.makePerspective(v,B,j,re,Y,T),se.projectionMatrixInverse.copy(se.projectionMatrix).invert()}}function pe(se,V){V===null?se.matrixWorld.copy(se.matrix):se.matrixWorld.multiplyMatrices(V.matrixWorld,se.matrix),se.matrixWorldInverse.copy(se.matrixWorld).invert()}this.updateCamera=function(se){if(r===null)return;let V=se.near,ce=se.far;_.texture!==null&&(_.depthNear>0&&(V=_.depthNear),_.depthFar>0&&(ce=_.depthFar)),x.near=L.near=C.near=V,x.far=L.far=C.far=ce,(U!==x.near||w!==x.far)&&(r.updateRenderState({depthNear:x.near,depthFar:x.far}),U=x.near,w=x.far),C.layers.mask=se.layers.mask|2,L.layers.mask=se.layers.mask|4,x.layers.mask=C.layers.mask|L.layers.mask;const H=se.parent,J=x.cameras;pe(x,H);for(let ue=0;ue<J.length;ue++)pe(J[ue],H);J.length===2?W(x,C,L):x.projectionMatrix.copy(C.projectionMatrix),ve(se,x,H)};function ve(se,V,ce){ce===null?se.matrix.copy(V.matrixWorld):(se.matrix.copy(ce.matrixWorld),se.matrix.invert(),se.matrix.multiply(V.matrixWorld)),se.matrix.decompose(se.position,se.quaternion,se.scale),se.updateMatrixWorld(!0),se.projectionMatrix.copy(V.projectionMatrix),se.projectionMatrixInverse.copy(V.projectionMatrixInverse),se.isPerspectiveCamera&&(se.fov=$c*2*Math.atan(1/se.projectionMatrix.elements[5]),se.zoom=1)}this.getCamera=function(){return x},this.getFoveation=function(){if(!(h===null&&m===null))return l},this.setFoveation=function(se){l=se,h!==null&&(h.fixedFoveation=se),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=se)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(x)};let Ee=null;function Ue(se,V){if(u=V.getViewerPose(c||o),g=V,u!==null){const ce=u.views;m!==null&&(e.setRenderTargetFramebuffer(M,m.framebuffer),e.setRenderTarget(M));let H=!1;ce.length!==x.cameras.length&&(x.cameras.length=0,H=!0);for(let me=0;me<ce.length;me++){const R=ce[me];let F=null;if(m!==null)F=m.getViewport(R);else{const A=f.getViewSubImage(h,R);F=A.viewport,me===0&&(e.setRenderTargetTextures(M,A.colorTexture,h.ignoreDepthValues?void 0:A.depthStencilTexture),e.setRenderTarget(M))}let X=S[me];X===void 0&&(X=new An,X.layers.enable(me),X.viewport=new At,S[me]=X),X.matrix.fromArray(R.transform.matrix),X.matrix.decompose(X.position,X.quaternion,X.scale),X.projectionMatrix.fromArray(R.projectionMatrix),X.projectionMatrixInverse.copy(X.projectionMatrix).invert(),X.viewport.set(F.x,F.y,F.width,F.height),me===0&&(x.matrix.copy(X.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale)),H===!0&&x.cameras.push(X)}const J=r.enabledFeatures;if(J&&J.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&f){const me=f.getDepthInformation(ce[0]);me&&me.isValid&&me.texture&&_.init(e,me,r.renderState)}}for(let ce=0;ce<y.length;ce++){const H=E[ce],J=y[ce];H!==null&&J!==void 0&&J.update(H,V,c||o)}Ee&&Ee(se,V),V.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:V}),g=null}const We=new Zp;We.setAnimationLoop(Ue),this.setAnimationLoop=function(se){Ee=se},this.dispose=function(){}}}const rr=new Ei,zb=new Et;function Hb(n,e){function t(p,d){p.matrixAutoUpdate===!0&&p.updateMatrix(),d.value.copy(p.matrix)}function i(p,d){d.color.getRGB(p.fogColor.value,Wp(n)),d.isFog?(p.fogNear.value=d.near,p.fogFar.value=d.far):d.isFogExp2&&(p.fogDensity.value=d.density)}function r(p,d,M,y,E){d.isMeshBasicMaterial||d.isMeshLambertMaterial?s(p,d):d.isMeshToonMaterial?(s(p,d),f(p,d)):d.isMeshPhongMaterial?(s(p,d),u(p,d)):d.isMeshStandardMaterial?(s(p,d),h(p,d),d.isMeshPhysicalMaterial&&m(p,d,E)):d.isMeshMatcapMaterial?(s(p,d),g(p,d)):d.isMeshDepthMaterial?s(p,d):d.isMeshDistanceMaterial?(s(p,d),_(p,d)):d.isMeshNormalMaterial?s(p,d):d.isLineBasicMaterial?(o(p,d),d.isLineDashedMaterial&&a(p,d)):d.isPointsMaterial?l(p,d,M,y):d.isSpriteMaterial?c(p,d):d.isShadowMaterial?(p.color.value.copy(d.color),p.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function s(p,d){p.opacity.value=d.opacity,d.color&&p.diffuse.value.copy(d.color),d.emissive&&p.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(p.map.value=d.map,t(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,t(d.alphaMap,p.alphaMapTransform)),d.bumpMap&&(p.bumpMap.value=d.bumpMap,t(d.bumpMap,p.bumpMapTransform),p.bumpScale.value=d.bumpScale,d.side===dn&&(p.bumpScale.value*=-1)),d.normalMap&&(p.normalMap.value=d.normalMap,t(d.normalMap,p.normalMapTransform),p.normalScale.value.copy(d.normalScale),d.side===dn&&p.normalScale.value.negate()),d.displacementMap&&(p.displacementMap.value=d.displacementMap,t(d.displacementMap,p.displacementMapTransform),p.displacementScale.value=d.displacementScale,p.displacementBias.value=d.displacementBias),d.emissiveMap&&(p.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,p.emissiveMapTransform)),d.specularMap&&(p.specularMap.value=d.specularMap,t(d.specularMap,p.specularMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest);const M=e.get(d),y=M.envMap,E=M.envMapRotation;y&&(p.envMap.value=y,rr.copy(E),rr.x*=-1,rr.y*=-1,rr.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(rr.y*=-1,rr.z*=-1),p.envMapRotation.value.setFromMatrix4(zb.makeRotationFromEuler(rr)),p.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=d.reflectivity,p.ior.value=d.ior,p.refractionRatio.value=d.refractionRatio),d.lightMap&&(p.lightMap.value=d.lightMap,p.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,p.lightMapTransform)),d.aoMap&&(p.aoMap.value=d.aoMap,p.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,p.aoMapTransform))}function o(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,d.map&&(p.map.value=d.map,t(d.map,p.mapTransform))}function a(p,d){p.dashSize.value=d.dashSize,p.totalSize.value=d.dashSize+d.gapSize,p.scale.value=d.scale}function l(p,d,M,y){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.size.value=d.size*M,p.scale.value=y*.5,d.map&&(p.map.value=d.map,t(d.map,p.uvTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,t(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function c(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.rotation.value=d.rotation,d.map&&(p.map.value=d.map,t(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,t(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function u(p,d){p.specular.value.copy(d.specular),p.shininess.value=Math.max(d.shininess,1e-4)}function f(p,d){d.gradientMap&&(p.gradientMap.value=d.gradientMap)}function h(p,d){p.metalness.value=d.metalness,d.metalnessMap&&(p.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,p.metalnessMapTransform)),p.roughness.value=d.roughness,d.roughnessMap&&(p.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,p.roughnessMapTransform)),d.envMap&&(p.envMapIntensity.value=d.envMapIntensity)}function m(p,d,M){p.ior.value=d.ior,d.sheen>0&&(p.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),p.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(p.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,p.sheenColorMapTransform)),d.sheenRoughnessMap&&(p.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,p.sheenRoughnessMapTransform))),d.clearcoat>0&&(p.clearcoat.value=d.clearcoat,p.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(p.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,p.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(p.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===dn&&p.clearcoatNormalScale.value.negate())),d.dispersion>0&&(p.dispersion.value=d.dispersion),d.iridescence>0&&(p.iridescence.value=d.iridescence,p.iridescenceIOR.value=d.iridescenceIOR,p.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(p.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,p.iridescenceMapTransform)),d.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),d.transmission>0&&(p.transmission.value=d.transmission,p.transmissionSamplerMap.value=M.texture,p.transmissionSamplerSize.value.set(M.width,M.height),d.transmissionMap&&(p.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,p.transmissionMapTransform)),p.thickness.value=d.thickness,d.thicknessMap&&(p.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=d.attenuationDistance,p.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(p.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(p.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=d.specularIntensity,p.specularColor.value.copy(d.specularColor),d.specularColorMap&&(p.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,p.specularColorMapTransform)),d.specularIntensityMap&&(p.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,d){d.matcap&&(p.matcap.value=d.matcap)}function _(p,d){const M=e.get(d).light;p.referencePosition.value.setFromMatrixPosition(M.matrixWorld),p.nearDistance.value=M.shadow.camera.near,p.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function Vb(n,e,t,i){let r={},s={},o=[];const a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,y){const E=y.program;i.uniformBlockBinding(M,E)}function c(M,y){let E=r[M.id];E===void 0&&(g(M),E=u(M),r[M.id]=E,M.addEventListener("dispose",p));const D=y.program;i.updateUBOMapping(M,D);const P=e.render.frame;s[M.id]!==P&&(h(M),s[M.id]=P)}function u(M){const y=f();M.__bindingPointIndex=y;const E=n.createBuffer(),D=M.__size,P=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,E),n.bufferData(n.UNIFORM_BUFFER,D,P),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,y,E),E}function f(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(M){const y=r[M.id],E=M.uniforms,D=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let P=0,C=E.length;P<C;P++){const L=Array.isArray(E[P])?E[P]:[E[P]];for(let S=0,x=L.length;S<x;S++){const U=L[S];if(m(U,P,S,D)===!0){const w=U.__offset,I=Array.isArray(U.value)?U.value:[U.value];let O=0;for(let $=0;$<I.length;$++){const k=I[$],K=_(k);typeof k=="number"||typeof k=="boolean"?(U.__data[0]=k,n.bufferSubData(n.UNIFORM_BUFFER,w+O,U.__data)):k.isMatrix3?(U.__data[0]=k.elements[0],U.__data[1]=k.elements[1],U.__data[2]=k.elements[2],U.__data[3]=0,U.__data[4]=k.elements[3],U.__data[5]=k.elements[4],U.__data[6]=k.elements[5],U.__data[7]=0,U.__data[8]=k.elements[6],U.__data[9]=k.elements[7],U.__data[10]=k.elements[8],U.__data[11]=0):(k.toArray(U.__data,O),O+=K.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,w,U.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function m(M,y,E,D){const P=M.value,C=y+"_"+E;if(D[C]===void 0)return typeof P=="number"||typeof P=="boolean"?D[C]=P:D[C]=P.clone(),!0;{const L=D[C];if(typeof P=="number"||typeof P=="boolean"){if(L!==P)return D[C]=P,!0}else if(L.equals(P)===!1)return L.copy(P),!0}return!1}function g(M){const y=M.uniforms;let E=0;const D=16;for(let C=0,L=y.length;C<L;C++){const S=Array.isArray(y[C])?y[C]:[y[C]];for(let x=0,U=S.length;x<U;x++){const w=S[x],I=Array.isArray(w.value)?w.value:[w.value];for(let O=0,$=I.length;O<$;O++){const k=I[O],K=_(k),W=E%D,pe=W%K.boundary,ve=W+pe;E+=pe,ve!==0&&D-ve<K.storage&&(E+=D-ve),w.__data=new Float32Array(K.storage/Float32Array.BYTES_PER_ELEMENT),w.__offset=E,E+=K.storage}}}const P=E%D;return P>0&&(E+=D-P),M.__size=E,M.__cache={},this}function _(M){const y={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(y.boundary=4,y.storage=4):M.isVector2?(y.boundary=8,y.storage=8):M.isVector3||M.isColor?(y.boundary=16,y.storage=12):M.isVector4?(y.boundary=16,y.storage=16):M.isMatrix3?(y.boundary=48,y.storage=48):M.isMatrix4?(y.boundary=64,y.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),y}function p(M){const y=M.target;y.removeEventListener("dispose",p);const E=o.indexOf(y.__bindingPointIndex);o.splice(E,1),n.deleteBuffer(r[y.id]),delete r[y.id],delete s[y.id]}function d(){for(const M in r)n.deleteBuffer(r[M]);o=[],r={},s={}}return{bind:l,update:c,dispose:d}}class Gb{constructor(e={}){const{canvas:t=Sx(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:h=!1}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext!="undefined"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=o;const g=new Uint32Array(4),_=new Int32Array(4);let p=null,d=null;const M=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=wn,this.toneMapping=Vi,this.toneMappingExposure=1;const E=this;let D=!1,P=0,C=0,L=null,S=-1,x=null;const U=new At,w=new At;let I=null;const O=new Qe(0);let $=0,k=t.width,K=t.height,W=1,pe=null,ve=null;const Ee=new At(0,0,k,K),Ue=new At(0,0,k,K);let We=!1;const se=new qp;let V=!1,ce=!1;this.transmissionResolutionScale=1;const H=new Et,J=new Et,ue=new Z,me=new At,R={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let F=!1;function X(){return L===null?W:1}let A=i;function oe(b,G){return t.getContext(b,G)}try{const b={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${xu}`),t.addEventListener("webglcontextlost",de,!1),t.addEventListener("webglcontextrestored",Le,!1),t.addEventListener("webglcontextcreationerror",Re,!1),A===null){const G="webgl2";if(A=oe(G,b),A===null)throw oe(G)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let te,le,ie,fe,Y,T,v,B,j,re,ne,xe,ge,ye,Ve,he,Te,Be,Ne,be,Je,Xe,gt,z;function we(){te=new QS(A),te.init(),Xe=new Nb(A,te),le=new qS(A,te,e,Xe),ie=new Ub(A,te),le.reverseDepthBuffer&&h&&ie.buffers.depth.setReversed(!0),fe=new nE(A),Y=new yb,T=new Ib(A,te,ie,Y,le,Xe,fe),v=new KS(E),B=new JS(E),j=new cy(A),gt=new $S(A,j),re=new eE(A,j,fe,gt),ne=new rE(A,re,j,fe),Ne=new iE(A,le,T),he=new YS(Y),xe=new xb(E,v,B,te,le,gt,he),ge=new Hb(E,Y),ye=new Sb,Ve=new Cb(te),Be=new WS(E,v,B,ie,ne,m,l),Te=new Lb(E,ne,le),z=new Vb(A,fe,le,ie),be=new XS(A,te,fe),Je=new tE(A,te,fe),fe.programs=xe.programs,E.capabilities=le,E.extensions=te,E.properties=Y,E.renderLists=ye,E.shadowMap=Te,E.state=ie,E.info=fe}we();const ae=new kb(E,A);this.xr=ae,this.getContext=function(){return A},this.getContextAttributes=function(){return A.getContextAttributes()},this.forceContextLoss=function(){const b=te.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){const b=te.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(b){b!==void 0&&(W=b,this.setSize(k,K,!1))},this.getSize=function(b){return b.set(k,K)},this.setSize=function(b,G,Q=!0){if(ae.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}k=b,K=G,t.width=Math.floor(b*W),t.height=Math.floor(G*W),Q===!0&&(t.style.width=b+"px",t.style.height=G+"px"),this.setViewport(0,0,b,G)},this.getDrawingBufferSize=function(b){return b.set(k*W,K*W).floor()},this.setDrawingBufferSize=function(b,G,Q){k=b,K=G,W=Q,t.width=Math.floor(b*Q),t.height=Math.floor(G*Q),this.setViewport(0,0,b,G)},this.getCurrentViewport=function(b){return b.copy(U)},this.getViewport=function(b){return b.copy(Ee)},this.setViewport=function(b,G,Q,ee){b.isVector4?Ee.set(b.x,b.y,b.z,b.w):Ee.set(b,G,Q,ee),ie.viewport(U.copy(Ee).multiplyScalar(W).round())},this.getScissor=function(b){return b.copy(Ue)},this.setScissor=function(b,G,Q,ee){b.isVector4?Ue.set(b.x,b.y,b.z,b.w):Ue.set(b,G,Q,ee),ie.scissor(w.copy(Ue).multiplyScalar(W).round())},this.getScissorTest=function(){return We},this.setScissorTest=function(b){ie.setScissorTest(We=b)},this.setOpaqueSort=function(b){pe=b},this.setTransparentSort=function(b){ve=b},this.getClearColor=function(b){return b.copy(Be.getClearColor())},this.setClearColor=function(){Be.setClearColor.apply(Be,arguments)},this.getClearAlpha=function(){return Be.getClearAlpha()},this.setClearAlpha=function(){Be.setClearAlpha.apply(Be,arguments)},this.clear=function(b=!0,G=!0,Q=!0){let ee=0;if(b){let q=!1;if(L!==null){const _e=L.texture.format;q=_e===Tu||_e===bu||_e===Eu}if(q){const _e=L.texture.type,Ae=_e===Si||_e===Sr||_e===to||_e===ss||_e===Mu||_e===Su,De=Be.getClearColor(),Ie=Be.getClearAlpha(),Ge=De.r,$e=De.g,ke=De.b;Ae?(g[0]=Ge,g[1]=$e,g[2]=ke,g[3]=Ie,A.clearBufferuiv(A.COLOR,0,g)):(_[0]=Ge,_[1]=$e,_[2]=ke,_[3]=Ie,A.clearBufferiv(A.COLOR,0,_))}else ee|=A.COLOR_BUFFER_BIT}G&&(ee|=A.DEPTH_BUFFER_BIT),Q&&(ee|=A.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),A.clear(ee)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",de,!1),t.removeEventListener("webglcontextrestored",Le,!1),t.removeEventListener("webglcontextcreationerror",Re,!1),Be.dispose(),ye.dispose(),Ve.dispose(),Y.dispose(),v.dispose(),B.dispose(),ne.dispose(),gt.dispose(),z.dispose(),xe.dispose(),ae.dispose(),ae.removeEventListener("sessionstart",Ru),ae.removeEventListener("sessionend",Pu),qi.stop()};function de(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),D=!0}function Le(){console.log("THREE.WebGLRenderer: Context Restored."),D=!1;const b=fe.autoReset,G=Te.enabled,Q=Te.autoUpdate,ee=Te.needsUpdate,q=Te.type;we(),fe.autoReset=b,Te.enabled=G,Te.autoUpdate=Q,Te.needsUpdate=ee,Te.type=q}function Re(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function Ye(b){const G=b.target;G.removeEventListener("dispose",Ye),bt(G)}function bt(b){Wt(b),Y.remove(b)}function Wt(b){const G=Y.get(b).programs;G!==void 0&&(G.forEach(function(Q){xe.releaseProgram(Q)}),b.isShaderMaterial&&xe.releaseShaderCache(b))}this.renderBufferDirect=function(b,G,Q,ee,q,_e){G===null&&(G=R);const Ae=q.isMesh&&q.matrixWorld.determinant()<0,De=rm(b,G,Q,ee,q);ie.setMaterial(ee,Ae);let Ie=Q.index,Ge=1;if(ee.wireframe===!0){if(Ie=re.getWireframeAttribute(Q),Ie===void 0)return;Ge=2}const $e=Q.drawRange,ke=Q.attributes.position;let nt=$e.start*Ge,ot=($e.start+$e.count)*Ge;_e!==null&&(nt=Math.max(nt,_e.start*Ge),ot=Math.min(ot,(_e.start+_e.count)*Ge)),Ie!==null?(nt=Math.max(nt,0),ot=Math.min(ot,Ie.count)):ke!=null&&(nt=Math.max(nt,0),ot=Math.min(ot,ke.count));const Lt=ot-nt;if(Lt<0||Lt===1/0)return;gt.setup(q,ee,De,Q,Ie);let Tt,rt=be;if(Ie!==null&&(Tt=j.get(Ie),rt=Je,rt.setIndex(Tt)),q.isMesh)ee.wireframe===!0?(ie.setLineWidth(ee.wireframeLinewidth*X()),rt.setMode(A.LINES)):rt.setMode(A.TRIANGLES);else if(q.isLine){let He=ee.linewidth;He===void 0&&(He=1),ie.setLineWidth(He*X()),q.isLineSegments?rt.setMode(A.LINES):q.isLineLoop?rt.setMode(A.LINE_LOOP):rt.setMode(A.LINE_STRIP)}else q.isPoints?rt.setMode(A.POINTS):q.isSprite&&rt.setMode(A.TRIANGLES);if(q.isBatchedMesh)if(q._multiDrawInstances!==null)rt.renderMultiDrawInstances(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount,q._multiDrawInstances);else if(te.get("WEBGL_multi_draw"))rt.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{const He=q._multiDrawStarts,Ht=q._multiDrawCounts,at=q._multiDrawCount,Bn=Ie?j.get(Ie).bytesPerElement:1,Ar=Y.get(ee).currentProgram.getUniforms();for(let hn=0;hn<at;hn++)Ar.setValue(A,"_gl_DrawID",hn),rt.render(He[hn]/Bn,Ht[hn])}else if(q.isInstancedMesh)rt.renderInstances(nt,Lt,q.count);else if(Q.isInstancedBufferGeometry){const He=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,Ht=Math.min(Q.instanceCount,He);rt.renderInstances(nt,Lt,Ht)}else rt.render(nt,Lt)};function ft(b,G,Q){b.transparent===!0&&b.side===_n&&b.forceSinglePass===!1?(b.side=dn,b.needsUpdate=!0,go(b,G,Q),b.side=Xi,b.needsUpdate=!0,go(b,G,Q),b.side=_n):go(b,G,Q)}this.compile=function(b,G,Q=null){Q===null&&(Q=b),d=Ve.get(Q),d.init(G),y.push(d),Q.traverseVisible(function(q){q.isLight&&q.layers.test(G.layers)&&(d.pushLight(q),q.castShadow&&d.pushShadow(q))}),b!==Q&&b.traverseVisible(function(q){q.isLight&&q.layers.test(G.layers)&&(d.pushLight(q),q.castShadow&&d.pushShadow(q))}),d.setupLights();const ee=new Set;return b.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;const _e=q.material;if(_e)if(Array.isArray(_e))for(let Ae=0;Ae<_e.length;Ae++){const De=_e[Ae];ft(De,Q,q),ee.add(De)}else ft(_e,Q,q),ee.add(_e)}),y.pop(),d=null,ee},this.compileAsync=function(b,G,Q=null){const ee=this.compile(b,G,Q);return new Promise(q=>{function _e(){if(ee.forEach(function(Ae){Y.get(Ae).currentProgram.isReady()&&ee.delete(Ae)}),ee.size===0){q(b);return}setTimeout(_e,10)}te.get("KHR_parallel_shader_compile")!==null?_e():setTimeout(_e,10)})};let On=null;function ri(b){On&&On(b)}function Ru(){qi.stop()}function Pu(){qi.start()}const qi=new Zp;qi.setAnimationLoop(ri),typeof self!="undefined"&&qi.setContext(self),this.setAnimationLoop=function(b){On=b,ae.setAnimationLoop(b),b===null?qi.stop():qi.start()},ae.addEventListener("sessionstart",Ru),ae.addEventListener("sessionend",Pu),this.render=function(b,G){if(G!==void 0&&G.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),ae.enabled===!0&&ae.isPresenting===!0&&(ae.cameraAutoUpdate===!0&&ae.updateCamera(G),G=ae.getCamera()),b.isScene===!0&&b.onBeforeRender(E,b,G,L),d=Ve.get(b,y.length),d.init(G),y.push(d),J.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),se.setFromProjectionMatrix(J),ce=this.localClippingEnabled,V=he.init(this.clippingPlanes,ce),p=ye.get(b,M.length),p.init(),M.push(p),ae.enabled===!0&&ae.isPresenting===!0){const _e=E.xr.getDepthSensingMesh();_e!==null&&Za(_e,G,-1/0,E.sortObjects)}Za(b,G,0,E.sortObjects),p.finish(),E.sortObjects===!0&&p.sort(pe,ve),F=ae.enabled===!1||ae.isPresenting===!1||ae.hasDepthSensing()===!1,F&&Be.addToRenderList(p,b),this.info.render.frame++,V===!0&&he.beginShadows();const Q=d.state.shadowsArray;Te.render(Q,b,G),V===!0&&he.endShadows(),this.info.autoReset===!0&&this.info.reset();const ee=p.opaque,q=p.transmissive;if(d.setupLights(),G.isArrayCamera){const _e=G.cameras;if(q.length>0)for(let Ae=0,De=_e.length;Ae<De;Ae++){const Ie=_e[Ae];Du(ee,q,b,Ie)}F&&Be.render(b);for(let Ae=0,De=_e.length;Ae<De;Ae++){const Ie=_e[Ae];Lu(p,b,Ie,Ie.viewport)}}else q.length>0&&Du(ee,q,b,G),F&&Be.render(b),Lu(p,b,G);L!==null&&C===0&&(T.updateMultisampleRenderTarget(L),T.updateRenderTargetMipmap(L)),b.isScene===!0&&b.onAfterRender(E,b,G),gt.resetDefaultState(),S=-1,x=null,y.pop(),y.length>0?(d=y[y.length-1],V===!0&&he.setGlobalState(E.clippingPlanes,d.state.camera)):d=null,M.pop(),M.length>0?p=M[M.length-1]:p=null};function Za(b,G,Q,ee){if(b.visible===!1)return;if(b.layers.test(G.layers)){if(b.isGroup)Q=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(G);else if(b.isLight)d.pushLight(b),b.castShadow&&d.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||se.intersectsSprite(b)){ee&&me.setFromMatrixPosition(b.matrixWorld).applyMatrix4(J);const Ae=ne.update(b),De=b.material;De.visible&&p.push(b,Ae,De,Q,me.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||se.intersectsObject(b))){const Ae=ne.update(b),De=b.material;if(ee&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),me.copy(b.boundingSphere.center)):(Ae.boundingSphere===null&&Ae.computeBoundingSphere(),me.copy(Ae.boundingSphere.center)),me.applyMatrix4(b.matrixWorld).applyMatrix4(J)),Array.isArray(De)){const Ie=Ae.groups;for(let Ge=0,$e=Ie.length;Ge<$e;Ge++){const ke=Ie[Ge],nt=De[ke.materialIndex];nt&&nt.visible&&p.push(b,Ae,nt,Q,me.z,ke)}}else De.visible&&p.push(b,Ae,De,Q,me.z,null)}}const _e=b.children;for(let Ae=0,De=_e.length;Ae<De;Ae++)Za(_e[Ae],G,Q,ee)}function Lu(b,G,Q,ee){const q=b.opaque,_e=b.transmissive,Ae=b.transparent;d.setupLightsView(Q),V===!0&&he.setGlobalState(E.clippingPlanes,Q),ee&&ie.viewport(U.copy(ee)),q.length>0&&mo(q,G,Q),_e.length>0&&mo(_e,G,Q),Ae.length>0&&mo(Ae,G,Q),ie.buffers.depth.setTest(!0),ie.buffers.depth.setMask(!0),ie.buffers.color.setMask(!0),ie.setPolygonOffset(!1)}function Du(b,G,Q,ee){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[ee.id]===void 0&&(d.state.transmissionRenderTarget[ee.id]=new Er(1,1,{generateMipmaps:!0,type:te.has("EXT_color_buffer_half_float")||te.has("EXT_color_buffer_float")?lo:Si,minFilter:mr,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:st.workingColorSpace}));const _e=d.state.transmissionRenderTarget[ee.id],Ae=ee.viewport||U;_e.setSize(Ae.z*E.transmissionResolutionScale,Ae.w*E.transmissionResolutionScale);const De=E.getRenderTarget();E.setRenderTarget(_e),E.getClearColor(O),$=E.getClearAlpha(),$<1&&E.setClearColor(16777215,.5),E.clear(),F&&Be.render(Q);const Ie=E.toneMapping;E.toneMapping=Vi;const Ge=ee.viewport;if(ee.viewport!==void 0&&(ee.viewport=void 0),d.setupLightsView(ee),V===!0&&he.setGlobalState(E.clippingPlanes,ee),mo(b,Q,ee),T.updateMultisampleRenderTarget(_e),T.updateRenderTargetMipmap(_e),te.has("WEBGL_multisampled_render_to_texture")===!1){let $e=!1;for(let ke=0,nt=G.length;ke<nt;ke++){const ot=G[ke],Lt=ot.object,Tt=ot.geometry,rt=ot.material,He=ot.group;if(rt.side===_n&&Lt.layers.test(ee.layers)){const Ht=rt.side;rt.side=dn,rt.needsUpdate=!0,Uu(Lt,Q,ee,Tt,rt,He),rt.side=Ht,rt.needsUpdate=!0,$e=!0}}$e===!0&&(T.updateMultisampleRenderTarget(_e),T.updateRenderTargetMipmap(_e))}E.setRenderTarget(De),E.setClearColor(O,$),Ge!==void 0&&(ee.viewport=Ge),E.toneMapping=Ie}function mo(b,G,Q){const ee=G.isScene===!0?G.overrideMaterial:null;for(let q=0,_e=b.length;q<_e;q++){const Ae=b[q],De=Ae.object,Ie=Ae.geometry,Ge=ee===null?Ae.material:ee,$e=Ae.group;De.layers.test(Q.layers)&&Uu(De,G,Q,Ie,Ge,$e)}}function Uu(b,G,Q,ee,q,_e){b.onBeforeRender(E,G,Q,ee,q,_e),b.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),q.onBeforeRender(E,G,Q,ee,b,_e),q.transparent===!0&&q.side===_n&&q.forceSinglePass===!1?(q.side=dn,q.needsUpdate=!0,E.renderBufferDirect(Q,G,ee,q,b,_e),q.side=Xi,q.needsUpdate=!0,E.renderBufferDirect(Q,G,ee,q,b,_e),q.side=_n):E.renderBufferDirect(Q,G,ee,q,b,_e),b.onAfterRender(E,G,Q,ee,q,_e)}function go(b,G,Q){G.isScene!==!0&&(G=R);const ee=Y.get(b),q=d.state.lights,_e=d.state.shadowsArray,Ae=q.state.version,De=xe.getParameters(b,q.state,_e,G,Q),Ie=xe.getProgramCacheKey(De);let Ge=ee.programs;ee.environment=b.isMeshStandardMaterial?G.environment:null,ee.fog=G.fog,ee.envMap=(b.isMeshStandardMaterial?B:v).get(b.envMap||ee.environment),ee.envMapRotation=ee.environment!==null&&b.envMap===null?G.environmentRotation:b.envMapRotation,Ge===void 0&&(b.addEventListener("dispose",Ye),Ge=new Map,ee.programs=Ge);let $e=Ge.get(Ie);if($e!==void 0){if(ee.currentProgram===$e&&ee.lightsStateVersion===Ae)return Nu(b,De),$e}else De.uniforms=xe.getUniforms(b),b.onBeforeCompile(De,E),$e=xe.acquireProgram(De,Ie),Ge.set(Ie,$e),ee.uniforms=De.uniforms;const ke=ee.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(ke.clippingPlanes=he.uniform),Nu(b,De),ee.needsLights=om(b),ee.lightsStateVersion=Ae,ee.needsLights&&(ke.ambientLightColor.value=q.state.ambient,ke.lightProbe.value=q.state.probe,ke.directionalLights.value=q.state.directional,ke.directionalLightShadows.value=q.state.directionalShadow,ke.spotLights.value=q.state.spot,ke.spotLightShadows.value=q.state.spotShadow,ke.rectAreaLights.value=q.state.rectArea,ke.ltc_1.value=q.state.rectAreaLTC1,ke.ltc_2.value=q.state.rectAreaLTC2,ke.pointLights.value=q.state.point,ke.pointLightShadows.value=q.state.pointShadow,ke.hemisphereLights.value=q.state.hemi,ke.directionalShadowMap.value=q.state.directionalShadowMap,ke.directionalShadowMatrix.value=q.state.directionalShadowMatrix,ke.spotShadowMap.value=q.state.spotShadowMap,ke.spotLightMatrix.value=q.state.spotLightMatrix,ke.spotLightMap.value=q.state.spotLightMap,ke.pointShadowMap.value=q.state.pointShadowMap,ke.pointShadowMatrix.value=q.state.pointShadowMatrix),ee.currentProgram=$e,ee.uniformsList=null,$e}function Iu(b){if(b.uniformsList===null){const G=b.currentProgram.getUniforms();b.uniformsList=ra.seqWithValue(G.seq,b.uniforms)}return b.uniformsList}function Nu(b,G){const Q=Y.get(b);Q.outputColorSpace=G.outputColorSpace,Q.batching=G.batching,Q.batchingColor=G.batchingColor,Q.instancing=G.instancing,Q.instancingColor=G.instancingColor,Q.instancingMorph=G.instancingMorph,Q.skinning=G.skinning,Q.morphTargets=G.morphTargets,Q.morphNormals=G.morphNormals,Q.morphColors=G.morphColors,Q.morphTargetsCount=G.morphTargetsCount,Q.numClippingPlanes=G.numClippingPlanes,Q.numIntersection=G.numClipIntersection,Q.vertexAlphas=G.vertexAlphas,Q.vertexTangents=G.vertexTangents,Q.toneMapping=G.toneMapping}function rm(b,G,Q,ee,q){G.isScene!==!0&&(G=R),T.resetTextureUnits();const _e=G.fog,Ae=ee.isMeshStandardMaterial?G.environment:null,De=L===null?E.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:as,Ie=(ee.isMeshStandardMaterial?B:v).get(ee.envMap||Ae),Ge=ee.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,$e=!!Q.attributes.tangent&&(!!ee.normalMap||ee.anisotropy>0),ke=!!Q.morphAttributes.position,nt=!!Q.morphAttributes.normal,ot=!!Q.morphAttributes.color;let Lt=Vi;ee.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(Lt=E.toneMapping);const Tt=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,rt=Tt!==void 0?Tt.length:0,He=Y.get(ee),Ht=d.state.lights;if(V===!0&&(ce===!0||b!==x)){const jt=b===x&&ee.id===S;he.setState(ee,b,jt)}let at=!1;ee.version===He.__version?(He.needsLights&&He.lightsStateVersion!==Ht.state.version||He.outputColorSpace!==De||q.isBatchedMesh&&He.batching===!1||!q.isBatchedMesh&&He.batching===!0||q.isBatchedMesh&&He.batchingColor===!0&&q.colorTexture===null||q.isBatchedMesh&&He.batchingColor===!1&&q.colorTexture!==null||q.isInstancedMesh&&He.instancing===!1||!q.isInstancedMesh&&He.instancing===!0||q.isSkinnedMesh&&He.skinning===!1||!q.isSkinnedMesh&&He.skinning===!0||q.isInstancedMesh&&He.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&He.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&He.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&He.instancingMorph===!1&&q.morphTexture!==null||He.envMap!==Ie||ee.fog===!0&&He.fog!==_e||He.numClippingPlanes!==void 0&&(He.numClippingPlanes!==he.numPlanes||He.numIntersection!==he.numIntersection)||He.vertexAlphas!==Ge||He.vertexTangents!==$e||He.morphTargets!==ke||He.morphNormals!==nt||He.morphColors!==ot||He.toneMapping!==Lt||He.morphTargetsCount!==rt)&&(at=!0):(at=!0,He.__version=ee.version);let Bn=He.currentProgram;at===!0&&(Bn=go(ee,G,q));let Ar=!1,hn=!1,gs=!1;const yt=Bn.getUniforms(),Sn=He.uniforms;if(ie.useProgram(Bn.program)&&(Ar=!0,hn=!0,gs=!0),ee.id!==S&&(S=ee.id,hn=!0),Ar||x!==b){ie.buffers.depth.getReversed()?(H.copy(b.projectionMatrix),bx(H),Tx(H),yt.setValue(A,"projectionMatrix",H)):yt.setValue(A,"projectionMatrix",b.projectionMatrix),yt.setValue(A,"viewMatrix",b.matrixWorldInverse);const an=yt.map.cameraPosition;an!==void 0&&an.setValue(A,ue.setFromMatrixPosition(b.matrixWorld)),le.logarithmicDepthBuffer&&yt.setValue(A,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(ee.isMeshPhongMaterial||ee.isMeshToonMaterial||ee.isMeshLambertMaterial||ee.isMeshBasicMaterial||ee.isMeshStandardMaterial||ee.isShaderMaterial)&&yt.setValue(A,"isOrthographic",b.isOrthographicCamera===!0),x!==b&&(x=b,hn=!0,gs=!0)}if(q.isSkinnedMesh){yt.setOptional(A,q,"bindMatrix"),yt.setOptional(A,q,"bindMatrixInverse");const jt=q.skeleton;jt&&(jt.boneTexture===null&&jt.computeBoneTexture(),yt.setValue(A,"boneTexture",jt.boneTexture,T))}q.isBatchedMesh&&(yt.setOptional(A,q,"batchingTexture"),yt.setValue(A,"batchingTexture",q._matricesTexture,T),yt.setOptional(A,q,"batchingIdTexture"),yt.setValue(A,"batchingIdTexture",q._indirectTexture,T),yt.setOptional(A,q,"batchingColorTexture"),q._colorsTexture!==null&&yt.setValue(A,"batchingColorTexture",q._colorsTexture,T));const En=Q.morphAttributes;if((En.position!==void 0||En.normal!==void 0||En.color!==void 0)&&Ne.update(q,Q,Bn),(hn||He.receiveShadow!==q.receiveShadow)&&(He.receiveShadow=q.receiveShadow,yt.setValue(A,"receiveShadow",q.receiveShadow)),ee.isMeshGouraudMaterial&&ee.envMap!==null&&(Sn.envMap.value=Ie,Sn.flipEnvMap.value=Ie.isCubeTexture&&Ie.isRenderTargetTexture===!1?-1:1),ee.isMeshStandardMaterial&&ee.envMap===null&&G.environment!==null&&(Sn.envMapIntensity.value=G.environmentIntensity),hn&&(yt.setValue(A,"toneMappingExposure",E.toneMappingExposure),He.needsLights&&sm(Sn,gs),_e&&ee.fog===!0&&ge.refreshFogUniforms(Sn,_e),ge.refreshMaterialUniforms(Sn,ee,W,K,d.state.transmissionRenderTarget[b.id]),ra.upload(A,Iu(He),Sn,T)),ee.isShaderMaterial&&ee.uniformsNeedUpdate===!0&&(ra.upload(A,Iu(He),Sn,T),ee.uniformsNeedUpdate=!1),ee.isSpriteMaterial&&yt.setValue(A,"center",q.center),yt.setValue(A,"modelViewMatrix",q.modelViewMatrix),yt.setValue(A,"normalMatrix",q.normalMatrix),yt.setValue(A,"modelMatrix",q.matrixWorld),ee.isShaderMaterial||ee.isRawShaderMaterial){const jt=ee.uniformsGroups;for(let an=0,Ja=jt.length;an<Ja;an++){const Yi=jt[an];z.update(Yi,Bn),z.bind(Yi,Bn)}}return Bn}function sm(b,G){b.ambientLightColor.needsUpdate=G,b.lightProbe.needsUpdate=G,b.directionalLights.needsUpdate=G,b.directionalLightShadows.needsUpdate=G,b.pointLights.needsUpdate=G,b.pointLightShadows.needsUpdate=G,b.spotLights.needsUpdate=G,b.spotLightShadows.needsUpdate=G,b.rectAreaLights.needsUpdate=G,b.hemisphereLights.needsUpdate=G}function om(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(b,G,Q){Y.get(b.texture).__webglTexture=G,Y.get(b.depthTexture).__webglTexture=Q;const ee=Y.get(b);ee.__hasExternalTextures=!0,ee.__autoAllocateDepthBuffer=Q===void 0,ee.__autoAllocateDepthBuffer||te.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ee.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(b,G){const Q=Y.get(b);Q.__webglFramebuffer=G,Q.__useDefaultFramebuffer=G===void 0};const am=A.createFramebuffer();this.setRenderTarget=function(b,G=0,Q=0){L=b,P=G,C=Q;let ee=!0,q=null,_e=!1,Ae=!1;if(b){const Ie=Y.get(b);if(Ie.__useDefaultFramebuffer!==void 0)ie.bindFramebuffer(A.FRAMEBUFFER,null),ee=!1;else if(Ie.__webglFramebuffer===void 0)T.setupRenderTarget(b);else if(Ie.__hasExternalTextures)T.rebindTextures(b,Y.get(b.texture).__webglTexture,Y.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){const ke=b.depthTexture;if(Ie.__boundDepthTexture!==ke){if(ke!==null&&Y.has(ke)&&(b.width!==ke.image.width||b.height!==ke.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");T.setupDepthRenderbuffer(b)}}const Ge=b.texture;(Ge.isData3DTexture||Ge.isDataArrayTexture||Ge.isCompressedArrayTexture)&&(Ae=!0);const $e=Y.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray($e[G])?q=$e[G][Q]:q=$e[G],_e=!0):b.samples>0&&T.useMultisampledRTT(b)===!1?q=Y.get(b).__webglMultisampledFramebuffer:Array.isArray($e)?q=$e[Q]:q=$e,U.copy(b.viewport),w.copy(b.scissor),I=b.scissorTest}else U.copy(Ee).multiplyScalar(W).floor(),w.copy(Ue).multiplyScalar(W).floor(),I=We;if(Q!==0&&(q=am),ie.bindFramebuffer(A.FRAMEBUFFER,q)&&ee&&ie.drawBuffers(b,q),ie.viewport(U),ie.scissor(w),ie.setScissorTest(I),_e){const Ie=Y.get(b.texture);A.framebufferTexture2D(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_CUBE_MAP_POSITIVE_X+G,Ie.__webglTexture,Q)}else if(Ae){const Ie=Y.get(b.texture),Ge=G;A.framebufferTextureLayer(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,Ie.__webglTexture,Q,Ge)}else if(b!==null&&Q!==0){const Ie=Y.get(b.texture);A.framebufferTexture2D(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,Ie.__webglTexture,Q)}S=-1},this.readRenderTargetPixels=function(b,G,Q,ee,q,_e,Ae){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let De=Y.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Ae!==void 0&&(De=De[Ae]),De){ie.bindFramebuffer(A.FRAMEBUFFER,De);try{const Ie=b.texture,Ge=Ie.format,$e=Ie.type;if(!le.textureFormatReadable(Ge)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!le.textureTypeReadable($e)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=b.width-ee&&Q>=0&&Q<=b.height-q&&A.readPixels(G,Q,ee,q,Xe.convert(Ge),Xe.convert($e),_e)}finally{const Ie=L!==null?Y.get(L).__webglFramebuffer:null;ie.bindFramebuffer(A.FRAMEBUFFER,Ie)}}},this.readRenderTargetPixelsAsync=async function(b,G,Q,ee,q,_e,Ae){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let De=Y.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Ae!==void 0&&(De=De[Ae]),De){const Ie=b.texture,Ge=Ie.format,$e=Ie.type;if(!le.textureFormatReadable(Ge))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!le.textureTypeReadable($e))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(G>=0&&G<=b.width-ee&&Q>=0&&Q<=b.height-q){ie.bindFramebuffer(A.FRAMEBUFFER,De);const ke=A.createBuffer();A.bindBuffer(A.PIXEL_PACK_BUFFER,ke),A.bufferData(A.PIXEL_PACK_BUFFER,_e.byteLength,A.STREAM_READ),A.readPixels(G,Q,ee,q,Xe.convert(Ge),Xe.convert($e),0);const nt=L!==null?Y.get(L).__webglFramebuffer:null;ie.bindFramebuffer(A.FRAMEBUFFER,nt);const ot=A.fenceSync(A.SYNC_GPU_COMMANDS_COMPLETE,0);return A.flush(),await Ex(A,ot,4),A.bindBuffer(A.PIXEL_PACK_BUFFER,ke),A.getBufferSubData(A.PIXEL_PACK_BUFFER,0,_e),A.deleteBuffer(ke),A.deleteSync(ot),_e}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(b,G=null,Q=0){b.isTexture!==!0&&(Xr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),G=arguments[0]||null,b=arguments[1]);const ee=Math.pow(2,-Q),q=Math.floor(b.image.width*ee),_e=Math.floor(b.image.height*ee),Ae=G!==null?G.x:0,De=G!==null?G.y:0;T.setTexture2D(b,0),A.copyTexSubImage2D(A.TEXTURE_2D,Q,0,0,Ae,De,q,_e),ie.unbindTexture()};const lm=A.createFramebuffer(),cm=A.createFramebuffer();this.copyTextureToTexture=function(b,G,Q=null,ee=null,q=0,_e=null){b.isTexture!==!0&&(Xr("WebGLRenderer: copyTextureToTexture function signature has changed."),ee=arguments[0]||null,b=arguments[1],G=arguments[2],_e=arguments[3]||0,Q=null),_e===null&&(q!==0?(Xr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),_e=q,q=0):_e=0);let Ae,De,Ie,Ge,$e,ke,nt,ot,Lt;const Tt=b.isCompressedTexture?b.mipmaps[_e]:b.image;if(Q!==null)Ae=Q.max.x-Q.min.x,De=Q.max.y-Q.min.y,Ie=Q.isBox3?Q.max.z-Q.min.z:1,Ge=Q.min.x,$e=Q.min.y,ke=Q.isBox3?Q.min.z:0;else{const En=Math.pow(2,-q);Ae=Math.floor(Tt.width*En),De=Math.floor(Tt.height*En),b.isDataArrayTexture?Ie=Tt.depth:b.isData3DTexture?Ie=Math.floor(Tt.depth*En):Ie=1,Ge=0,$e=0,ke=0}ee!==null?(nt=ee.x,ot=ee.y,Lt=ee.z):(nt=0,ot=0,Lt=0);const rt=Xe.convert(G.format),He=Xe.convert(G.type);let Ht;G.isData3DTexture?(T.setTexture3D(G,0),Ht=A.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(T.setTexture2DArray(G,0),Ht=A.TEXTURE_2D_ARRAY):(T.setTexture2D(G,0),Ht=A.TEXTURE_2D),A.pixelStorei(A.UNPACK_FLIP_Y_WEBGL,G.flipY),A.pixelStorei(A.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),A.pixelStorei(A.UNPACK_ALIGNMENT,G.unpackAlignment);const at=A.getParameter(A.UNPACK_ROW_LENGTH),Bn=A.getParameter(A.UNPACK_IMAGE_HEIGHT),Ar=A.getParameter(A.UNPACK_SKIP_PIXELS),hn=A.getParameter(A.UNPACK_SKIP_ROWS),gs=A.getParameter(A.UNPACK_SKIP_IMAGES);A.pixelStorei(A.UNPACK_ROW_LENGTH,Tt.width),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,Tt.height),A.pixelStorei(A.UNPACK_SKIP_PIXELS,Ge),A.pixelStorei(A.UNPACK_SKIP_ROWS,$e),A.pixelStorei(A.UNPACK_SKIP_IMAGES,ke);const yt=b.isDataArrayTexture||b.isData3DTexture,Sn=G.isDataArrayTexture||G.isData3DTexture;if(b.isDepthTexture){const En=Y.get(b),jt=Y.get(G),an=Y.get(En.__renderTarget),Ja=Y.get(jt.__renderTarget);ie.bindFramebuffer(A.READ_FRAMEBUFFER,an.__webglFramebuffer),ie.bindFramebuffer(A.DRAW_FRAMEBUFFER,Ja.__webglFramebuffer);for(let Yi=0;Yi<Ie;Yi++)yt&&(A.framebufferTextureLayer(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,Y.get(b).__webglTexture,q,ke+Yi),A.framebufferTextureLayer(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,Y.get(G).__webglTexture,_e,Lt+Yi)),A.blitFramebuffer(Ge,$e,Ae,De,nt,ot,Ae,De,A.DEPTH_BUFFER_BIT,A.NEAREST);ie.bindFramebuffer(A.READ_FRAMEBUFFER,null),ie.bindFramebuffer(A.DRAW_FRAMEBUFFER,null)}else if(q!==0||b.isRenderTargetTexture||Y.has(b)){const En=Y.get(b),jt=Y.get(G);ie.bindFramebuffer(A.READ_FRAMEBUFFER,lm),ie.bindFramebuffer(A.DRAW_FRAMEBUFFER,cm);for(let an=0;an<Ie;an++)yt?A.framebufferTextureLayer(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,En.__webglTexture,q,ke+an):A.framebufferTexture2D(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,En.__webglTexture,q),Sn?A.framebufferTextureLayer(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,jt.__webglTexture,_e,Lt+an):A.framebufferTexture2D(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,jt.__webglTexture,_e),q!==0?A.blitFramebuffer(Ge,$e,Ae,De,nt,ot,Ae,De,A.COLOR_BUFFER_BIT,A.NEAREST):Sn?A.copyTexSubImage3D(Ht,_e,nt,ot,Lt+an,Ge,$e,Ae,De):A.copyTexSubImage2D(Ht,_e,nt,ot,Ge,$e,Ae,De);ie.bindFramebuffer(A.READ_FRAMEBUFFER,null),ie.bindFramebuffer(A.DRAW_FRAMEBUFFER,null)}else Sn?b.isDataTexture||b.isData3DTexture?A.texSubImage3D(Ht,_e,nt,ot,Lt,Ae,De,Ie,rt,He,Tt.data):G.isCompressedArrayTexture?A.compressedTexSubImage3D(Ht,_e,nt,ot,Lt,Ae,De,Ie,rt,Tt.data):A.texSubImage3D(Ht,_e,nt,ot,Lt,Ae,De,Ie,rt,He,Tt):b.isDataTexture?A.texSubImage2D(A.TEXTURE_2D,_e,nt,ot,Ae,De,rt,He,Tt.data):b.isCompressedTexture?A.compressedTexSubImage2D(A.TEXTURE_2D,_e,nt,ot,Tt.width,Tt.height,rt,Tt.data):A.texSubImage2D(A.TEXTURE_2D,_e,nt,ot,Ae,De,rt,He,Tt);A.pixelStorei(A.UNPACK_ROW_LENGTH,at),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,Bn),A.pixelStorei(A.UNPACK_SKIP_PIXELS,Ar),A.pixelStorei(A.UNPACK_SKIP_ROWS,hn),A.pixelStorei(A.UNPACK_SKIP_IMAGES,gs),_e===0&&G.generateMipmaps&&A.generateMipmap(Ht),ie.unbindTexture()},this.copyTextureToTexture3D=function(b,G,Q=null,ee=null,q=0){return b.isTexture!==!0&&(Xr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Q=arguments[0]||null,ee=arguments[1]||null,b=arguments[2],G=arguments[3],q=arguments[4]||0),Xr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(b,G,Q,ee,q)},this.initRenderTarget=function(b){Y.get(b).__webglFramebuffer===void 0&&T.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?T.setTextureCube(b,0):b.isData3DTexture?T.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?T.setTexture2DArray(b,0):T.setTexture2D(b,0),ie.unbindTexture()},this.resetState=function(){P=0,C=0,L=null,ie.reset(),gt.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return xi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=st._getDrawingBufferColorSpace(e),t.unpackColorSpace=st._getUnpackColorSpace()}}const Wb=`attribute vec3 position;\r
attribute vec2 uv;\r
varying vec2 vUv;\r
\r
void main() {\r
  vUv = uv;\r
  gl_Position = vec4(position.xy, 0.0, 1.0);\r
}\r
`,$b=`precision mediump float;\r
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
`;function Xb(n){const e=new Gb({antialias:!0,alpha:!1,powerPreference:"high-performance"});e.setPixelRatio(Math.min(window.devicePixelRatio||1,1.75)),e.autoClear=!1,e.domElement.style.width="100%",e.domElement.style.height="100%",e.domElement.style.display="block",n.appendChild(e.domElement);const t=new id,i=new An(42,1,.1,100);i.position.set(0,0,9.4),i.lookAt(0,0,0);const r=new id,s=new jp(-1,1,1,-1,0,1),o=new Fn({vertexShader:Wb,fragmentShader:$b,uniforms:{uTime:{value:0},uColorA:{value:new Qe("#040718")},uColorB:{value:new Qe("#1c2d68")}},depthTest:!1,depthWrite:!1}),a=new br(2,2),l=new tn(a,o);r.add(l);const c=new oy,u=[];let f=0;function h(){const g=n.clientWidth||window.innerWidth,_=n.clientHeight||window.innerHeight;e.setSize(g,_,!1),i.aspect=g/Math.max(1,_),i.updateProjectionMatrix()}window.addEventListener("resize",h),h();function m(){f=requestAnimationFrame(m);const g=c.getDelta(),_=c.elapsedTime;o.uniforms.uTime.value=_;for(const p of u)p(g,_);e.clear(),e.render(r,s),e.clearDepth(),e.render(t,i)}return m(),{renderer:e,scene:t,camera:i,backgroundMaterial:o,onFrame(g){u.push(g)},dispose(){cancelAnimationFrame(f),window.removeEventListener("resize",h),a.dispose(),o.dispose(),e.dispose(),e.domElement.parentElement===n&&n.removeChild(e.domElement)}}}const qb=`attribute vec3 position;\r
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
`,Yb=`precision mediump float;\r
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
`;function Kb(n){return new Fn({vertexShader:qb,fragmentShader:Yb,uniforms:{uTime:{value:0},uSpeed:{value:Ct.shaders.flowSpeed},uColor:{value:n.clone()}},transparent:!0,depthWrite:!1,blending:ya})}function jb(n,e){n.uniforms.uTime.value=e}const Zb=`attribute vec3 position;\r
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
`,Jb=`precision mediump float;\r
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
`;function Qb(){const e=new Uint8Array(16384);for(let i=0;i<64;i+=1)for(let r=0;r<64;r+=1){const s=Math.sin(r*12.9898+i*78.233)*43758.5453,o=Math.floor((.5+.5*Math.sin(s))*255),a=(i*64+r)*4;e[a]=o,e[a+1]=o,e[a+2]=o,e[a+3]=255}const t=new jx(e,64,64,Ln);return t.wrapS=eo,t.wrapT=eo,t.minFilter=Pn,t.magFilter=Pn,t.needsUpdate=!0,t}function eT(n,e){return new Fn({vertexShader:Zb,fragmentShader:Jb,uniforms:{uTime:{value:0},uHover:{value:0},uSelected:{value:0},uTint:{value:n.clone()},uNoise:{value:e}},transparent:!0,side:_n,depthWrite:!1})}function tT(n,e,t){n.uniforms.uHover.value=e?1:0,n.uniforms.uSelected.value=t?1:0}function nT(n,e){n.uniforms.uTime.value=e}const kd={dawn:"#ffd98a",tide:"#7fe8e0",shade:"#b79cff"},iT={player:"#8ee8ff",ai:"#ff9ec7"};class rT{constructor(e,t){lt(this,"scene");lt(this,"camera");lt(this,"root",new Kr);lt(this,"cellMeshes",[]);lt(this,"starVisuals",new Map);lt(this,"noise",Qb());lt(this,"cardGeometry",new br(1,1));lt(this,"pipGeometry",new Au(1,8,6));lt(this,"borderGeometry",new ny(new br(1,1)));lt(this,"cellMaterial",new Yr({color:"#101a3a",transparent:!0,opacity:.68,side:_n}));lt(this,"sealedMaterial",new Yr({color:"#3a1f4d",transparent:!0,opacity:.82,side:_n}));lt(this,"borderMaterial",new Yp({color:"#46639c",transparent:!0,opacity:.7}));lt(this,"flowMaterial",Kb(new Qe("#8fe9ff")));lt(this,"lineMesh",null);lt(this,"size",0);lt(this,"cell",1.2);lt(this,"signature","");lt(this,"hoverUid",null);lt(this,"selectedUid",null);lt(this,"hoverState",null);this.scene=e,this.camera=t,e.add(this.root)}worldOf(e,t){const i=(this.size-1)/2;return new Z((t-i)*this.cell,(i-e)*this.cell,0)}clearGroup(){this.cellMeshes.forEach(e=>{e.material.dispose()}),this.root.clear(),this.cellMeshes.length=0,this.starVisuals.forEach(e=>e.material.dispose()),this.starVisuals.clear(),this.lineMesh!==null&&(this.lineMesh.geometry.dispose(),this.lineMesh=null)}rebuild(e){this.clearGroup(),this.size=e,this.cell=e<=4?1.35:1.12,this.signature="";for(let t=0;t<e;t+=1)for(let i=0;i<e;i+=1){const r=this.worldOf(t,i),s=new tn(this.cardGeometry,this.cellMaterial.clone());s.scale.set(this.cell*.9,this.cell*.9,1),s.position.copy(r),s.userData.row=t,s.userData.col=i,this.root.add(s),this.cellMeshes.push(s);const o=new ld(this.borderGeometry,this.borderMaterial);o.scale.set(this.cell*.9,this.cell*.9,1),o.position.copy(r),o.position.z+=.01,this.root.add(o)}}stateSignature(e){const t=[`s${e.size}`,`t${e.turn}`,`p${e.phase}`];for(let i=0;i<e.size;i+=1)for(let r=0;r<e.size;r+=1){const s=Nn(e,i,r);if(s===null)continue;const o=s.star;if(o===null)t.push(`${i}.${r}.e.${s.sealedUntilPlayerTurn}`);else{const a=_i.map(l=>o.ports[l]?"1":"0").join("");t.push(`${i}.${r}.${o.uid}.${o.faction}.${o.hue}.${o.lum}.${a}`)}}return t.join("|")}createStarVisual(e){const t=new Kr;t.position.copy(this.worldOf(e.row,e.col));const i=new tn(this.cardGeometry,new Yr({color:iT[e.faction],transparent:!0,opacity:.28,side:_n,depthWrite:!1}));i.scale.set(this.cell*.86,this.cell*.86,1),i.position.z=-.02,t.add(i);const r=eT(new Qe(kd[e.hue]),this.noise),s=new tn(this.cardGeometry,r);s.scale.set(this.cell*.78,this.cell*.78,1),t.add(s);const o=new Yr({color:kd[e.hue]});for(const a of _i){if(!e.ports[a])continue;const l=us[a],c=new tn(this.pipGeometry,o);c.scale.setScalar(this.cell*.045),c.position.set(l.col*this.cell*.36,-l.row*this.cell*.36,.05),t.add(c)}for(let a=0;a<e.lum;a+=1){const l=new tn(this.pipGeometry,o);l.scale.setScalar(this.cell*.035),l.position.set((a-(e.lum-1)/2)*this.cell*.13,-this.cell*.3,.06),t.add(l)}return this.root.add(t),{group:t,material:r}}rebuildLines(e){this.lineMesh!==null&&(this.lineMesh.geometry.dispose(),this.root.remove(this.lineMesh),this.lineMesh=null);const t=[],i=[],r=[];for(let o=0;o<e.size;o+=1)for(let a=0;a<e.size;a+=1){const l=vt(e,o,a);if(l!==null)for(const c of _i){const u=or(e,o,a,c);if(u===null||u.uid<=l.uid)continue;const f=this.worldOf(o,a),h=this.worldOf(u.row,u.col);t.push(f.x,f.y,.12,h.x,h.y,.12),i.push(0,1);const m=(o*7+a*13)%11/11;r.push(m,m)}}if(t.length===0)return;const s=new Mn;s.setAttribute("position",new Kt(t,3)),s.setAttribute("aT",new Kt(i,1)),s.setAttribute("aSeed",new Kt(r,1)),this.lineMesh=new ld(s,this.flowMaterial),this.root.add(this.lineMesh)}sync(e){e.size!==this.size&&this.rebuild(e.size);const t=this.stateSignature(e);if(t!==this.signature){this.signature=t,this.starVisuals.forEach(i=>{this.root.remove(i.group),i.material.dispose()}),this.starVisuals.clear();for(let i=0;i<e.size;i+=1)for(let r=0;r<e.size;r+=1){const s=Nn(e,i,r);if(s===null)continue;const o=this.cellMeshes[i*e.size+r];o!==void 0&&o.material.color.set(e.turn<s.sealedUntilPlayerTurn?"#63386e":"#101a3a"),s.star!==null&&this.starVisuals.set(s.star.uid,this.createStarVisual(s.star))}this.rebuildLines(e),this.applyHighlights()}}setHover(e,t){var i,r;if(this.hoverState===null){this.hoverUid=null,this.applyHighlights();return}this.hoverUid=(r=(i=vt(this.hoverState,e,t))==null?void 0:i.uid)!=null?r:null,this.applyHighlights()}setSnapshot(e){this.hoverState=e}setSelected(e){this.selectedUid=e,this.applyHighlights()}getStarObject(e){var t,i;return(i=(t=this.starVisuals.get(e))==null?void 0:t.group)!=null?i:null}applyHighlights(){this.starVisuals.forEach((e,t)=>{tT(e.material,t===this.hoverUid,t===this.selectedUid)})}pick(e,t,i){var f;const r=(e-i.left)/i.width*2-1,s=-((t-i.top)/i.height)*2+1,o=new ay;o.setFromCamera(new pt(r,s),this.camera);const a=o.intersectObjects(this.cellMeshes,!1);if(a.length===0)return null;const l=(f=a[0])==null?void 0:f.object;if(l===void 0)return null;const c=l.userData.row,u=l.userData.col;return typeof c!="number"||typeof u!="number"?null:{row:c,col:u}}update(e){this.starVisuals.forEach(t=>nT(t.material,e)),jb(this.flowMaterial,e)}dispose(){this.clearGroup(),this.cardGeometry.dispose(),this.pipGeometry.dispose(),this.borderGeometry.dispose(),this.cellMaterial.dispose(),this.sealedMaterial.dispose(),this.borderMaterial.dispose(),this.flowMaterial.dispose(),this.noise.dispose(),this.scene.remove(this.root)}}const sT=`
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
`,oT=`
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
`;class aT{constructor(e,t=Ct.particles.maxAlive){lt(this,"points");lt(this,"material");lt(this,"geometry");lt(this,"positions");lt(this,"velocities");lt(this,"births");lt(this,"seeds");lt(this,"cursor",0);this.positions=new Float32Array(t*3),this.velocities=new Float32Array(t*3),this.births=new Float32Array(t),this.seeds=new Float32Array(t);for(let i=0;i<t;i+=1)this.births[i]=-1e3;this.geometry=new Mn,this.geometry.setAttribute("position",new cn(this.positions,3)),this.geometry.setAttribute("aVelocity",new cn(this.velocities,3)),this.geometry.setAttribute("aBirth",new cn(this.births,1)),this.geometry.setAttribute("aSeed",new cn(this.seeds,1)),this.material=new Fn({vertexShader:sT,fragmentShader:oT,uniforms:{uTime:{value:0},uLife:{value:Ct.particles.lifetimeMs/1e3},uColor:{value:new Qe("#9fe6ff")}},transparent:!0,depthWrite:!1,blending:ya}),this.points=new ty(this.geometry,this.material),this.points.frustumCulled=!1,e.add(this.points)}burst(e,t,i,r,s){const o=Math.min(Ct.particles.burstPerPlace,this.births.length);for(let a=0;a<o;a+=1){const l=this.cursor%this.births.length;this.cursor+=1;const c=a/o*Math.PI*2+s*.7,u=.45+.75*(.5+.5*Math.sin(a*7.31+s)),f=l*3;this.positions[f]=e,this.positions[f+1]=t,this.positions[f+2]=i+.05,this.velocities[f]=Math.cos(c)*u,this.velocities[f+1]=Math.sin(c)*u,this.velocities[f+2]=.2*Math.sin(a*3.7),this.births[l]=s,this.seeds[l]=.5+.5*Math.sin(a*13.17)}this.material.uniforms.uColor.value=r.clone(),this.geometry.attributes.position.needsUpdate=!0,this.geometry.attributes.aVelocity.needsUpdate=!0,this.geometry.attributes.aBirth.needsUpdate=!0,this.geometry.attributes.aSeed.needsUpdate=!0}update(e){this.material.uniforms.uTime.value=e}dispose(){this.geometry.dispose(),this.material.dispose(),this.points.parent!==null&&this.points.parent.remove(this.points)}}function lT(n){return 1-Math.pow(1-n,3)}class cT{constructor(){lt(this,"items",[])}move(e,t,i,r=null){this.push(e,t,e.scale.clone(),i,r)}pop(e,t,i,r=null){const s=new Z(t,t,t);this.push(e,e.position.clone(),s,i,r)}appear(e,t){e.scale.setScalar(.25),this.push(e,e.position.clone(),new Z(1,1,1),t,null)}push(e,t,i,r,s){this.items.push({object:e,fromPosition:e.position.clone(),toPosition:t.clone(),fromScale:e.scale.clone(),toScale:i.clone(),startedAt:performance.now(),durationMs:r,onDone:s})}update(e){for(let t=this.items.length-1;t>=0;t-=1){const i=this.items[t],r=(e-i.startedAt)/Math.max(1,i.durationMs),s=lT(Math.min(1,Math.max(0,r)));i.object.position.lerpVectors(i.fromPosition,i.toPosition,s),i.object.scale.lerpVectors(i.fromScale,i.toScale,s),r>=1&&(this.items.splice(t,1),i.onDone!==null&&i.onDone())}}clear(){this.items.length=0}}const uT=wt({__name:"StarBoard",setup(n){const e=Nt(),t=Oe(null),i=Oe(null);let r=null,s=null,o=null,a=null,l=null;const c=new cT;let u=new Set;const f={dawn:"#ffd98a",tide:"#7fe8e0",shade:"#b79cff"};function h(){var y,E,D;const d=e.game;if(d===null)return 0;let M=0;for(let P=0;P<d.size;P+=1)for(let C=0;C<d.size;C+=1)((D=(E=(y=d.board[P])==null?void 0:y[C])==null?void 0:E.star)==null?void 0:D.faction)==="player"&&(M+=1);return M}function m(){r==null||r.resize()}function g(d){r==null||r.setReduceMotion(d.matches)}sn(()=>{t.value!==null&&(i.value!==null&&(r=wr(i.value),r.setReduceMotion(window.matchMedia("(prefers-reduced-motion: reduce)").matches),s=window.matchMedia("(prefers-reduced-motion: reduce)"),s.addEventListener("change",g),window.addEventListener("resize",m)),o=Xb(t.value),o.renderer.setPixelRatio(e.settings.quality==="low"?1:Math.min(window.devicePixelRatio||1,1.75)),a=new rT(o.scene,o.camera),l=new aT(o.scene),o.onFrame((d,M)=>{var D,P;const y=e.game;if(y===null||a===null)return;a.setSnapshot(y),a.sync(y),a.update(M),l==null||l.update(M),c.update(performance.now());const E=new Set;for(let C=0;C<y.size;C+=1)for(let L=0;L<y.size;L+=1){const S=(P=(D=y.board[C])==null?void 0:D[L])==null?void 0:P.star;if(S!=null&&(E.add(S.uid),!u.has(S.uid))){if(e.settings.quality==="high"){const U=a.worldOf(S.row,S.col);l==null||l.burst(U.x,U.y,U.z,new Qe(f[S.hue]),M)}const x=a.getStarObject(S.uid);x!==null&&c.appear(x,320)}}u=E}))});function _(d){if(a===null||o===null||e.game===null)return;a.setSnapshot(e.game);const M=o.renderer.domElement.getBoundingClientRect(),y=a.pick(d.clientX,d.clientY,M);y!==null&&a.setHover(y.row,y.col),o.renderer.domElement.style.cursor=y===null?"default":"pointer"}function p(d){if(a===null||o===null||e.game===null)return;const M=o.renderer.domElement.getBoundingClientRect(),y=a.pick(d.clientX,d.clientY,M);if(y===null)return;const E=h();if(e.clickCell(y),h()>E&&i.value!==null){const D=i.value.getBoundingClientRect();r==null||r.burst(d.clientX-D.left,d.clientY-D.top)}}return Ft(()=>e.selectedUid,d=>a==null?void 0:a.setSelected(d)),Ft(()=>e.settings.quality,d=>{o==null||o.renderer.setPixelRatio(d==="low"?1:Math.min(window.devicePixelRatio||1,1.75))}),Ft(()=>{var d;return(d=e.game)==null?void 0:d.levelId},()=>{u=new Set}),on(()=>{r==null||r.destroy(),window.removeEventListener("resize",m),s==null||s.removeEventListener("change",g),l==null||l.dispose(),a==null||a.dispose(),o==null||o.dispose(),c.clear()}),(d,M)=>(Me(),Ce(dt,null,[N("div",{ref_key:"host",ref:t,class:"star-board",onPointermove:_,onClick:p},null,544),N("canvas",{ref_key:"fxCanvas",ref:i,class:"fx-canvas","aria-hidden":"true"},null,512)],64))}}),fT=Pt(uT,[["__scopeId","data-v-b536578c"]]),dT={class:"resource-bar panel"},hT={class:"seg seg-left"},pT={class:"stage-name"},mT={class:"turn"},gT={class:"seg seg-mid"},_T=["title"],vT={class:"seg seg-right"},xT={class:"stat dust-stat"},yT={class:"stat action-stat"},MT={class:"value"},ST=wt({__name:"ResourceBar",setup(n){const e=Nt(),t=Fe(()=>{var _,p;return(p=(_=e.game)==null?void 0:_.player.dust)!=null?p:0}),i=Fe(()=>{var _,p;return(p=(_=e.game)==null?void 0:_.turn)!=null?p:0}),r=Fe(()=>{var _,p;return(p=(_=e.game)==null?void 0:_.turnLimit)!=null?p:0}),s=Fe(()=>{const _=e.game;return _===null?{main:!0,spell:!0,swap:!0}:{main:_.mainUsed,spell:_.spellUsed,swap:_.swapUsed}}),o=Fe(()=>[s.value.main,s.value.spell,s.value.swap].filter(_=>!_).length),a=Fe(()=>{var _,p;return(p=(_=e.game)==null?void 0:_.phase)!=null?p:"player"}),l=Fe(()=>a.value==="over"?"结算阶段":"行动阶段"),c=Fe(()=>a.value==="player"?"mine":a.value==="ai"?"foe":"idle"),u=Fe(()=>a.value==="over"?"对局结束":a.value==="player"?"我方观星":"对手观星"),f=Fe(()=>e.thinking?"对手正在观星…":e.message),h=Oe(!1);let m=null,g=!0;return Ft(t,()=>{h.value=!1,window.requestAnimationFrame(()=>{g&&(h.value=!0,m!==null&&clearTimeout(m),m=setTimeout(()=>{h.value=!1},200))})}),on(()=>{g=!1,m!==null&&clearTimeout(m)}),(_,p)=>(Me(),Ce("div",dT,[N("div",hT,[N("span",pT,Pe(l.value),1),N("span",mT,"回合 "+Pe(i.value)+" / "+Pe(r.value),1)]),N("div",gT,[N("span",{class:Ze(["actor",c.value])},[p[0]||(p[0]=N("i",{class:"actor-dot","aria-hidden":"true"},null,-1)),Gn(" "+Pe(u.value),1)],2),N("span",{class:"hint",title:f.value},Pe(f.value),9,_T)]),N("div",vT,[N("div",xT,[p[1]||(p[1]=N("span",{class:"label"},"星尘",-1)),N("strong",{class:Ze(["value gold",{pulse:h.value}])},[Gn(Pe(t.value),1),N("em",null,"/"+Pe(xt(Ct).dust.max),1)],2)]),N("div",yT,[p[3]||(p[3]=N("span",{class:"label"},"可用行动",-1)),N("strong",MT,[Gn(Pe(o.value),1),p[2]||(p[2]=N("em",null,"/3",-1))])])])]))}}),ET=Pt(ST,[["__scopeId","data-v-93dae820"]]),bT={class:"detail-inner"},TT={class:"detail-head"},wT={class:"detail-sigil","aria-hidden":"true"},AT={class:"detail-title"},CT={class:"detail-name"},RT={class:"detail-type"},PT={class:"detail-cost"},LT={key:0,class:"detail-ports","aria-label":"接口方向"},DT={class:"port-grid"},UT={class:"ports-summary"},IT={key:1,class:"detail-spell-tag"},NT={class:"detail-desc"},FT={class:"detail-effect"},zd=268,OT=wt({__name:"CardDetail",props:{def:{},anchor:{},hueVar:{},hue:{}},setup(n){const e=n,t={dawn:"曦光",tide:"潮汐",shade:"幽影"},i={dawn:"☀",tide:"≋",shade:"☾"},r={refract:"将一枚己方星的色相改为另一种，重算连通收益。",pull:"将一枚己方星滑到相邻空格，立即结算相邻连通块。",flare:"己方星光度 +1（上限 3），提升后续连通计分。",seal:"封锁一个空格 2 个玩家回合，双方均不可落子。",bridge:"开启己方一枚星的一条闭合接口，补全连通。"},s=Fe(()=>e.def.kind==="star"),o=Fe(()=>e.def.kind==="star"?e.def:null),a=Fe(()=>e.def.kind==="spell"?e.def:null),l=Fe(()=>s.value?`${t[e.hue]}星卡`:"星术"),c=Fe(()=>{var m,g,_,p;return s.value?(g=(m=o.value)==null?void 0:m.lum)!=null?g:0:(p=(_=a.value)==null?void 0:_.cost)!=null?p:0}),u=Fe(()=>{var m,g;return(g=(m=o.value)==null?void 0:m.ports)!=null?g:null}),f=Fe(()=>{var _;const m=o.value;if(m!==null)return`光度 ${m.lum}：连通块计分 = 光度 ×(块大小+1)；同色连通收益翻倍。`;const g=a.value;return g===null?"":(_=r[g.spell])!=null?_:g.desc}),h=Fe(()=>{const m=typeof window=="undefined"?1280:window.innerWidth,g=typeof window=="undefined"?720:window.innerHeight,_=e.anchor.left+e.anchor.width/2,p=Math.min(Math.max(12,_-zd/2),Math.max(12,m-zd-12)),d=e.anchor.top>250,M=d?e.anchor.top-12:e.anchor.top+e.anchor.height+12,y=d?"translateY(-100%)":"none",E=Math.min(Math.max(12,M),g-12);return{left:`${p}px`,top:`${E}px`,transform:y,"--hue":e.hueVar}});return(m,g)=>(Me(),Wn(Ba,{to:"body"},[N("div",{class:"card-detail",style:Un(h.value),role:"tooltip"},[g[3]||(g[3]=N("div",{class:"detail-edge","aria-hidden":"true"},null,-1)),N("div",bT,[N("div",TT,[N("span",wT,Pe(s.value?i[n.hue]:"✧"),1),N("div",AT,[N("strong",CT,Pe(n.def.name),1),N("span",RT,Pe(l.value),1)]),N("span",PT,[N("i",null,Pe(c.value),1),g[0]||(g[0]=N("small",null,"星尘",-1))])]),u.value!==null?(Me(),Ce("div",LT,[g[2]||(g[2]=N("span",{class:"ports-caption"},"接口方向",-1)),N("span",DT,[N("i",{class:Ze(["p up",{open:u.value.up}])},"↑",2),N("i",{class:Ze(["p left",{open:u.value.left}])},"←",2),g[1]||(g[1]=N("i",{class:"p core"},"✦",-1)),N("i",{class:Ze(["p right",{open:u.value.right}])},"→",2),N("i",{class:Ze(["p down",{open:u.value.down}])},"↓",2)]),N("span",UT,Pe([u.value.up&&"上",u.value.right&&"右",u.value.down&&"下",u.value.left&&"左"].filter(Boolean).join("·")||"全闭"),1)])):(Me(),Ce("div",IT,"星术 · 本回合限一次")),N("p",NT,Pe(n.def.desc),1),N("p",FT,Pe(f.value),1)])],4)]))}}),BT=Pt(OT,[["__scopeId","data-v-78db7275"]]),kT={class:"gate-hand"},zT={key:0,class:"orbit","aria-hidden":"true"},HT=["data-hand-card","data-active","disabled","aria-label","onMouseenter","onPointerdown","onClick"],VT={class:"card-body"},GT={class:"card-head"},WT={class:"sigil","aria-hidden":"true"},$T={class:"type-label"},XT={key:0,class:"passive-tag"},qT={class:"card-name"},YT={key:0,class:"ports","aria-label":"接口方向"},KT={key:1,class:"spell-glyph","aria-hidden":"true"},jT={class:"card-desc"},ZT={class:"card-foot"},JT={class:"cost-badge"},QT={class:"lum-dots","aria-hidden":"true"},e1={class:"gate-actions"},t1=["disabled","title"],n1=["disabled"],i1=["disabled"],r1=["disabled","title"],s1=["disabled"],o1={key:0,class:"spell-hint"},a1=wt({__name:"HandArea",setup(n){const e={dawn:"var(--gold)",tide:"var(--cyan)",shade:"var(--violet)"},t={dawn:"曦光",tide:"潮汐",shade:"幽影"},i={dawn:"☀",tide:"≋",shade:"☾"},r=Nt(),s=Fe(()=>{const H=r.game;if(H===null)return[];const J=[];for(const ue of H.player.hand){const me=Gt(ue.defId);if(me===null)continue;let R=H.phase!=="player";me.kind==="star"?R=R||me.lum>H.player.dust:R=R||me.cost>H.player.dust||H.spellUsed||yi(H,"player",ue.uid).length===0,J.push({card:ue,def:me,disabled:R,label:me.kind==="star"?`${t[me.hue]}星卡 ${me.name}，光度 ${me.lum}`:`星术 ${me.name}，费用 ${me.cost}`,hueVar:me.kind==="star"?e[me.hue]:"var(--violet)",hue:me.kind==="star"?me.hue:"shade",ports:me.kind==="star"?me.ports:null,lum:me.kind==="star"?me.lum:0,cost:me.kind==="star"?me.lum:me.cost,passiveLabel:me.kind==="star"&&me.passive!==void 0?ue.passiveActive?"✦已激活":`◇${me.passive==="linkDraw"?"连抽":"延展"}`:"",canActivate:me.kind==="star"&&me.passive!==void 0&&xa(H,"player",ue.uid)})}return J});function o(H){return r.selectedUid===H||r.pendingSpellUid===H}const a=Oe(null),l=Oe(null);let c=null,u=null,f=!1;function h(H,J){u!==null&&(clearTimeout(u),u=null);const ue=J instanceof HTMLElement?J.closest(".card"):null;if(ue===null)return;const me=ue.getBoundingClientRect();l.value={left:me.left,top:me.top,width:me.width,height:me.height},a.value=H}function m(H=!1){c!==null&&(clearTimeout(c),c=null),u!==null&&(clearTimeout(u),u=null),H?(a.value=null,l.value=null):u=setTimeout(()=>{a.value=null,l.value=null,u=null},180)}function g(H,J){window.matchMedia("(hover: hover)").matches&&h(H,J.currentTarget)}function _(H,J){if(J.pointerType==="mouse")return;const ue=J.currentTarget;f=!1,c!==null&&clearTimeout(c),c=setTimeout(()=>{f=!0,h(H,ue)},420)}function p(){c!==null&&(clearTimeout(c),c=null),f&&(u!==null&&clearTimeout(u),u=setTimeout(()=>{a.value=null,l.value=null,u=null},1400))}const d=Oe(typeof window=="undefined"?1280:window.innerWidth);function M(){d.value=window.innerWidth,L==null||L.resize()}function y(H,J){const me=(s.value.length-1)/2,R=J-me,F=d.value<640,X=F?76:120,A=F?7:12,oe=o(H.card.uid),te=oe?0:R*X,le=oe?-12:R*R*A,ie=oe?0:R*4,fe=oe?1.16:1;return{"--tx":`${te}px`,"--ty":`${le}px`,"--rot":`${ie}deg`,"--scale":`${fe}`,"--hue":H.hueVar,"--delay":`${J*70}ms`}}function E(H){return H.def.kind==="star"?t[H.def.hue]:"星术"}function D(H){return H.def.kind==="star"?i[H.def.hue]:"✧"}const P=Oe(null),C=Oe(null);let L=null,S=!1,x=null;function U(H,J){const ue=P.value;if(ue===null||L===null)return;const me=ue.getBoundingClientRect();L.burst(H-me.left,J-me.top)}function w(H,J){if(f){f=!1;return}if(U(H.clientX,H.clientY),o(J)){r.selectedUid!==null&&(r.selectedUid=null),r.pendingSpellUid!==null&&(r.pendingSpellUid=null),r.message="已取消选牌，可重新选择。";return}r.selectCard(J),o(J)&&ds("select")}const I=Oe(!1);let O=null;function $(){const H=C.value;if(H===null)return;const J=H.getBoundingClientRect();U(J.left+J.width/2,J.top+J.height/2)}function k(){if(!K.value||I.value)return;I.value=!0,$();const H=S?0:260;O=window.setTimeout(()=>{yr(()=>{r.swapSelected(),I.value=!1})},H)}const K=Fe(()=>{const H=r.game;return H===null||r.thinking||H.phase!=="player"||H.swapUsed?!1:r.selectedUid!==null||r.pendingSpellUid!==null}),W=Fe(()=>{var ue;const H=r.game;if(H===null||r.thinking||H.phase!=="player")return!1;const J=(ue=r.selectedUid)!=null?ue:r.pendingSpellUid;return J!==null&&pu(H,"player",J)}),pe=Fe(()=>{const H=r.game;return H===null||r.thinking||H.phase!=="player"||r.selectedUid===null?!1:xa(H,"player",r.selectedUid)}),ve=Fe(()=>{const H=r.game;return H===null||r.thinking||H.phase!=="player"||H.spellUsed?!1:s.value.some(J=>J.def.kind==="spell"&&!J.disabled)}),Ee=Fe(()=>{const H=r.game;return H!==null&&!r.thinking&&H.phase==="player"}),Ue=Oe(!1);let We=null;function se(){ve.value&&(Ue.value=!Ue.value,We!==null&&clearTimeout(We),Ue.value&&(We=window.setTimeout(()=>{Ue.value=!1},3200)))}function V(H){return Ue.value&&H.def.kind==="spell"&&!H.disabled}function ce(H){L==null||L.setReduceMotion(H.matches)}return sn(()=>{S=window.matchMedia("(prefers-reduced-motion: reduce)").matches;const H=P.value;H!==null&&(L=wr(H),L.setReduceMotion(S)),window.addEventListener("resize",M),x=window.matchMedia("(prefers-reduced-motion: reduce)"),x.addEventListener("change",ce)}),on(()=>{L==null||L.destroy(),O!==null&&clearTimeout(O),We!==null&&clearTimeout(We),c!==null&&clearTimeout(c),u!==null&&clearTimeout(u),window.removeEventListener("resize",M),x==null||x.removeEventListener("change",ce)}),(H,J)=>(Me(),Ce("div",kT,[J[11]||(J[11]=N("div",{class:"gate-nebula gate-nebula-far","aria-hidden":"true"},null,-1)),J[12]||(J[12]=N("div",{class:"gate-nebula gate-nebula-near","aria-hidden":"true"},null,-1)),N("div",{ref_key:"anchorRef",ref:C,class:"gate-anchor","data-gate-anchor":"","aria-hidden":"true"},[...J[6]||(J[6]=[N("span",{class:"anchor-arc"},null,-1),N("span",{class:"anchor-core"},"✦",-1),N("span",{class:"anchor-label"},"玩家星门",-1)])],512),N("div",{class:Ze(["arc-stage",{"is-redrawing":I.value}])},[(Me(!0),Ce(dt,null,fn(s.value,(ue,me)=>(Me(),Ce("div",{key:ue.card.uid,class:Ze(["card-slot",{active:o(ue.card.uid),sink:I.value}]),style:Un(y(ue,me))},[o(ue.card.uid)?(Me(),Ce("span",zT)):It("",!0),N("button",{type:"button",class:Ze(["card",[ue.def.kind,{disabled:ue.disabled,guided:V(ue)}]]),"data-hand-card":ue.card.uid,"data-active":o(ue.card.uid)?"true":"false",disabled:ue.disabled,"aria-label":ue.label,onMouseenter:R=>g(ue,R),onMouseleave:J[0]||(J[0]=R=>m()),onPointerdown:R=>_(ue,R),onPointerup:J[1]||(J[1]=R=>p()),onPointercancel:J[2]||(J[2]=R=>p()),onClick:R=>w(R,ue.card.uid)},[J[8]||(J[8]=N("span",{class:"card-edge","aria-hidden":"true"},null,-1)),J[9]||(J[9]=N("span",{class:"card-glass","aria-hidden":"true"},null,-1)),J[10]||(J[10]=N("span",{class:"tick-ring","aria-hidden":"true"},null,-1)),N("span",VT,[N("span",GT,[N("span",WT,Pe(D(ue)),1),N("span",$T,Pe(E(ue)),1),ue.passiveLabel?(Me(),Ce("span",XT,Pe(ue.passiveLabel),1)):It("",!0)]),N("span",qT,Pe(ue.def.name),1),ue.ports!==null?(Me(),Ce("span",YT,[N("i",{class:Ze(["port up",{open:ue.ports.up}]),"aria-hidden":"true"},"↑",2),N("i",{class:Ze(["port left",{open:ue.ports.left}]),"aria-hidden":"true"},"←",2),J[7]||(J[7]=N("i",{class:"core","aria-hidden":"true"},"✦",-1)),N("i",{class:Ze(["port right",{open:ue.ports.right}]),"aria-hidden":"true"},"→",2),N("i",{class:Ze(["port down",{open:ue.ports.down}]),"aria-hidden":"true"},"↓",2)])):(Me(),Ce("span",KT,"✧")),N("span",jT,Pe(ue.def.desc),1),N("span",ZT,[N("span",JT,[N("i",null,Pe(ue.cost),1)]),N("span",QT,[(Me(),Ce(dt,null,fn(3,R=>N("i",{key:R,class:Ze(["pip",{filled:R<=ue.lum}])},null,2)),64))])])])],42,HT)],6))),128))],2),N("div",e1,[N("button",{class:"gate-btn",type:"button",disabled:!K.value||I.value,title:K.value?"弃掉已选牌并重抽一张（不消耗星尘）":"先选中一张手牌，且本回合未弃抽",onClick:k},"星轨重抽",8,t1),N("button",{class:"gate-btn dust-swap-btn",type:"button",disabled:!W.value,title:"花 1 星尘弃掉已选牌并重抽一张（不占用免费弃抽）",onClick:J[3]||(J[3]=ue=>xt(r).dustSwapSelected())},"星尘换牌",8,n1),N("button",{class:"gate-btn passive-btn",type:"button",disabled:!pe.value,title:"花星尘激活已选星卡的被动，落子时生效",onClick:J[4]||(J[4]=ue=>xt(r).activatePassiveSelected())},"激活被动",8,i1),N("button",{class:Ze(["gate-btn spell-btn",{on:Ue.value}]),type:"button",disabled:!ve.value,title:ve.value?"高亮本回合可用的星术牌":"本回合无可用星术",onClick:se},"星术",10,r1),N("button",{class:"gate-btn end-btn",type:"button",disabled:!Ee.value,onClick:J[5]||(J[5]=ue=>xt(r).endTurn())},"结束回合",8,s1),Ue.value?(Me(),Ce("span",o1,"点击高亮的星术牌 → 选棋盘目标")):It("",!0)]),N("canvas",{ref_key:"canvasRef",ref:P,class:"stardust-canvas","aria-hidden":"true"},null,512),a.value!==null&&l.value!==null?(Me(),Wn(BT,{key:0,def:a.value.def,anchor:l.value,"hue-var":a.value.hueVar,hue:a.value.hue},null,8,["def","anchor","hue-var","hue"])):It("",!0)]))}}),l1=Pt(a1,[["__scopeId","data-v-bd08f632"]]),c1={class:"gate-track","aria-hidden":"true"},u1=["d"],f1=["d"],d1=wt({__name:"GateTrack",setup(n){const e=Nt(),t=Oe(null),i=Fe(()=>{var p;return(p=e.selectedUid)!=null?p:e.pendingSpellUid}),r=Oe(""),s=Oe("");let o=0,a=!1,l=null;function c(){const p=i.value;if(p===null)return null;const d=document.querySelectorAll("[data-hand-card]");for(const M of d)if(M.dataset.handCard===p)return M;return null}function u(){const p=t.value;if(p===null)return;const d=c(),M=document.querySelector("[data-gate-anchor]");if(d===null||M===null){r.value="",s.value="";return}const y=p.getBoundingClientRect(),E=d.getBoundingClientRect(),D=M.getBoundingClientRect(),P=E.left+E.width/2-y.left,C=E.top+E.height*.12-y.top,L=D.left+D.width/2-y.left,S=D.top+D.height/2-y.top,x=Math.min(90,Math.abs(L-P)*.35+24);r.value=`M ${P.toFixed(1)} ${C.toFixed(1)} C ${(P-x).toFixed(1)} ${(C-46).toFixed(1)}, ${(L+x).toFixed(1)} ${(S+30).toFixed(1)}, ${L.toFixed(1)} ${S.toFixed(1)}`;const U=Math.max(16,S-104);s.value=`M ${L.toFixed(1)} ${S.toFixed(1)} Q ${(L+10).toFixed(1)} ${((S+U)/2).toFixed(1)}, ${L.toFixed(1)} ${U.toFixed(1)}`}function f(){u(),o=window.requestAnimationFrame(f)}function h(){a||o!==0||(o=window.requestAnimationFrame(f))}function m(){o!==0&&window.cancelAnimationFrame(o),o=0}function g(){u()}function _(p){a=p.matches,a?(m(),u()):i.value!==null&&h()}return Ft(i,p=>{p!==null?(u(),h()):(m(),r.value="",s.value="")},{flush:"post"}),sn(()=>{a=window.matchMedia("(prefers-reduced-motion: reduce)").matches,l=window.matchMedia("(prefers-reduced-motion: reduce)"),l.addEventListener("change",_),window.addEventListener("resize",g),i.value!==null&&yr(()=>{u(),h()})}),on(()=>{m(),window.removeEventListener("resize",g),l==null||l.removeEventListener("change",_)}),(p,d)=>(Me(),Ce("div",c1,[(Me(),Ce("svg",{ref_key:"svgRef",ref:t,class:"track-svg",width:"100%",height:"100%"},[r.value?(Me(),Ce("path",{key:0,d:r.value,class:"track-line"},null,8,u1)):It("",!0),s.value?(Me(),Ce("path",{key:1,d:s.value,class:"track-beam"},null,8,f1)):It("",!0)],512))]))}}),h1=Pt(d1,[["__scopeId","data-v-b27f5a00"]]);function p1(n,e){const t=[];for(let i=0;i<n.size;i+=1)for(let r=0;r<n.size;r+=1){if(!Mr(n,"player",e,i,r))continue;const s=fs(n),o=Js(s,"player",e,i,r);o.ok&&t.push({row:i,col:r,delta2:o.delta2})}return t}function m1(n,e){const t=p1(n,e);if(t.length<2)return new Set;let i=-1/0;for(const o of t)o.delta2>i&&(i=o.delta2);if(i<=0)return new Set;const r=t.filter(o=>o.delta2===i);if(r.length===t.length)return new Set;const s=new Set;for(const o of r.slice(0,3))s.add(`${o.row}-${o.col}`);return s}const g1=9.4,_1=wt({__name:"BoardCellHints",setup(n){const e=Nt(),t=Oe(null),i=Oe({w:0,h:0});let r=null;const s=Math.tan(42*Math.PI/180/2);function o(u){return u<=4?1.35:1.12}function a(u,f,h,m,g){const _=o(h),p=(h-1)/2,d=(f-p)*_,M=(p-u)*_,y=s*g1,E=y*(m/Math.max(1,g)),D=(d/E+1)/2*m,P=(1-M/y)/2*g,C=_*.43/y*(g/2);return{x:D,y:P,radius:C}}const l=Fe(()=>{const u=e.game,{w:f,h}=i.value;if(u===null||f===0||h===0)return[];const m=e.selectedUid,g=e.pendingSpellUid;if(m===null&&g===null)return[];const _=u.size,p=[];if(m!==null){const M=u.player.hand.find(P=>P.uid===m),y=M===void 0?null:Gt(M.defId),E=y!==null&&y.kind==="star"?y.hue:"dawn",D=m1(u,m);for(let P=0;P<_;P+=1)for(let C=0;C<_;C+=1){if(!Mr(u,"player",m,P,C))continue;const L=a(P,C,_,f,h);p.push({key:`p-${P}-${C}`,x:L.x,y:L.y,radius:L.radius,tone:"place",hue:E,best:D.has(`${P}-${C}`)})}return p}const d=new Set;for(const M of yi(u,"player",g))d.add(`${M.row}-${M.col}`);for(let M=0;M<_;M+=1)for(let y=0;y<_;y+=1){const E=a(M,y,_,f,h),D=d.has(`${M}-${y}`);p.push({key:`${D?"s":"d"}-${M}-${y}`,x:E.x,y:E.y,radius:E.radius,tone:D?"spell":"dim",hue:null,best:!1})}return p});function c(){if(t.value===null)return;const u=t.value.getBoundingClientRect();i.value={w:u.width,h:u.height}}return sn(()=>{c(),r=new ResizeObserver(c),t.value!==null&&r.observe(t.value),window.addEventListener("resize",c)}),on(()=>{r==null||r.disconnect(),window.removeEventListener("resize",c)}),(u,f)=>(Me(),Ce("div",{ref_key:"host",ref:t,class:"cell-hints","aria-hidden":"true"},[(Me(!0),Ce(dt,null,fn(l.value,h=>{var m;return Me(),Ce("span",{key:h.key,class:Ze(["hint",[h.tone,(m=h.hue)!=null?m:"",{best:h.best}]]),style:Un({left:`${h.x}px`,top:`${h.y}px`,width:`${h.radius*2}px`,height:`${h.radius*2}px`})},null,6)}),128))],512))}}),v1=Pt(_1,[["__scopeId","data-v-c9cc836e"]]);let Kc=null,nm=0;function x1(n,e){Kc=n,nm=performance.now()+e}function y1(n){if(Kc===n){const e=nm-performance.now();return Kc=null,Math.max(0,e)}return 0}const M1=9.4,S1=wt({__name:"StarTokens",setup(n){const e=Nt(),t=Oe(null),i=Oe({w:0,h:0});let r=null;const o=Math.tan(42*Math.PI/180/2)*M1;function a(d){return d<=4?1.35:1.12}const l=Fe(()=>{var S,x;const d=e.game,{w:M,h:y}=i.value;if(d===null||M===0||y===0)return[];const E=d.size,D=a(E),P=(E-1)/2,C=o*(M/Math.max(1,y)),L=[];for(let U=0;U<E;U+=1)for(let w=0;w<E;w+=1){const I=(x=(S=d.board[U])==null?void 0:S[w])==null?void 0:x.star;if(I==null)continue;const O=(w-P)*D,$=(P-U)*D,k=(O/C+1)/2*M,K=(1-$/o)/2*y,W=D*.43/o*(y/2);L.push({uid:I.uid,hue:I.hue,faction:I.faction,x:k,y:K,size:Math.max(26,W*1.8)})}return L}),c=Oe(new Set),u=Oe(new Set);let f=new Set;const h=new Set;let m=!1;function g(){var y,E;const d=e.game;if(d===null)return[];const M=[];for(let D=0;D<d.size;D+=1)for(let P=0;P<d.size;P+=1){const C=(E=(y=d.board[D])==null?void 0:y[P])==null?void 0:E.star;C!=null&&M.push(C.uid)}return M}function _(d,M){const y=window.setTimeout(()=>{h.delete(y),d()},M);h.add(y)}Ft(l,d=>{const M=new Set;for(const y of d)M.add(y.uid);for(const y of d){if(f.has(y.uid))continue;f.add(y.uid);const E=m?0:y1(y.uid),D=()=>{c.value=new Set([...c.value,y.uid]),m||(u.value=new Set([...u.value,y.uid]),_(()=>{const P=new Set(u.value);P.delete(y.uid),u.value=P},320))};E>0?_(D,E):D()}for(const y of Array.from(f))if(!M.has(y)){f.delete(y);const E=new Set(c.value);E.delete(y),c.value=E}});function p(){if(t.value===null)return;const d=t.value.getBoundingClientRect();i.value={w:d.width,h:d.height}}return sn(()=>{m=window.matchMedia("(prefers-reduced-motion: reduce)").matches;const d=g();f=new Set(d),c.value=new Set(d),p(),r=new ResizeObserver(p),t.value!==null&&r.observe(t.value),window.addEventListener("resize",p)}),on(()=>{r==null||r.disconnect(),window.removeEventListener("resize",p),h.forEach(d=>window.clearTimeout(d)),h.clear()}),(d,M)=>(Me(),Ce("div",{ref_key:"host",ref:t,class:"star-tokens","aria-hidden":"true"},[(Me(!0),Ce(dt,null,fn(l.value,y=>og((Me(),Ce("div",{key:y.uid,class:Ze(["star-token",[y.hue,y.faction==="ai"?"foe":"mine",{spawning:u.value.has(y.uid)}]]),style:Un({left:`${y.x}px`,top:`${y.y}px`,width:`${y.size}px`,height:`${y.size}px`})},[...M[0]||(M[0]=[qr('<span class="star-aura" data-v-b080cf73></span><span class="star-orbit" data-v-b080cf73></span><span class="star-core" data-v-b080cf73></span><span class="star-cross" data-v-b080cf73></span><i class="star-mote m1" data-v-b080cf73></i><i class="star-mote m2" data-v-b080cf73></i><i class="star-mote m3" data-v-b080cf73></i>',7)])],6)),[[A_,c.value.has(y.uid)]])),128))],512))}}),E1=Pt(S1,[["__scopeId","data-v-b080cf73"]]),b1={class:"task-panel panel"},T1={class:"panel-head"},w1={class:"progress"},A1={class:"task-list"},C1=["data-task-id"],R1={class:"check","aria-hidden":"true"},P1={class:"task-text"},L1={key:0,class:"task-burst","aria-hidden":"true"},D1={key:0,class:"targets"},U1=["data-spell-row","data-spell-col","onClick"],I1={class:"foe-progress"},N1=wt({__name:"TaskPanel",setup(n){const e=Nt(),t=Oe([]),i=Oe(null);let r=null,s=!1,o=null,a=0,l=new Set;function c(d,M){var E,D,P;const y=(E=i.value)==null?void 0:E.getBoundingClientRect();return{x:d-((D=y==null?void 0:y.left)!=null?D:0),y:M-((P=y==null?void 0:y.top)!=null?P:0)}}function u(d){const M=document.querySelector(`[data-task-id="${d}"]`);if(M===null)return;const y=M.getBoundingClientRect(),E=c(y.left+14,y.top+9);s||r==null||r.burst(E.x,E.y,"255, 217, 138",16);const D=++a,P=`${d}-${D}`;t.value.push({id:D,key:P,taskId:d}),window.setTimeout(()=>{t.value=t.value.filter(C=>C.id!==D)},620)}const f=Fe(()=>{const d=e.game;return d===null?[]:d.player.tasks.map(M=>{var E,D;const y=dp(M);return{id:M,title:(E=y==null?void 0:y.title)!=null?E:M,detail:(D=y==null?void 0:y.detail)!=null?D:"",done:d.player.completed.includes(M)}})}),h=Fe(()=>f.value.filter(d=>d.done).length),m=Fe(()=>e.legalTargetsForSelected());function g(d){const M=[`(${d.row+1},${d.col+1})`];return d.edge!==void 0&&M.push(`接口 ${d.edge}`),d.hue!==void 0&&M.push(`色相 ${d.hue}`),M.join(" · ")}function _(d){return t.value.some(M=>M.taskId===d)}Ft(()=>{var d,M;return(M=(d=e.game)==null?void 0:d.player.completed.join("|"))!=null?M:""},()=>{var y,E;const d=new Set((E=(y=e.game)==null?void 0:y.player.completed)!=null?E:[]),M=[...d].filter(D=>!l.has(D));l=new Set(d);for(const D of M)u(D);M.length>0&&ds("task")});function p(d){s=d.matches,r==null||r.setReduceMotion(s)}return sn(()=>{var d,M;s=window.matchMedia("(prefers-reduced-motion: reduce)").matches,l=new Set((M=(d=e.game)==null?void 0:d.player.completed)!=null?M:[]),i.value!==null&&(r=wr(i.value),r.setReduceMotion(s)),o=window.matchMedia("(prefers-reduced-motion: reduce)"),o.addEventListener("change",p)}),on(()=>{r==null||r.destroy(),o==null||o.removeEventListener("change",p)}),(d,M)=>{var y,E;return Me(),Ce("div",b1,[N("div",T1,[M[0]||(M[0]=N("span",{class:"panel-title"},"星契任务",-1)),N("span",w1,Pe(h.value)+" / "+Pe(f.value.length),1)]),N("ul",A1,[(Me(!0),Ce(dt,null,fn(f.value,D=>(Me(),Ce("li",{key:D.id,"data-task-id":D.id,class:Ze(["task",{done:D.done}])},[N("span",R1,Pe(D.done?"✦":""),1),N("span",P1,[N("strong",null,Pe(D.title),1),N("small",null,Pe(D.detail),1)]),_(D.id)?(Me(),Ce("span",L1,[...M[1]||(M[1]=[N("i",{class:"burst-ring"},null,-1),N("i",{class:"burst-star"},"✦",-1)])])):It("",!0)],10,C1))),128))]),N("canvas",{ref_key:"burstCanvas",ref:i,class:"task-burst-canvas","aria-hidden":"true"},null,512),m.value.length>0?(Me(),Ce("div",D1,[M[2]||(M[2]=N("div",{class:"targets-title"},"星术目标",-1)),(Me(!0),Ce(dt,null,fn(m.value,(D,P)=>{var C,L;return Me(),Ce("button",{key:`${D.row}-${D.col}-${(L=(C=D.edge)!=null?C:D.hue)!=null?L:P}`,type:"button",class:"target-btn","data-spell-row":D.row,"data-spell-col":D.col,onClick:S=>xt(e).castTarget(D)},Pe(g(D)),9,U1)}),128))])):It("",!0),N("div",I1,"对手已达成 "+Pe((E=(y=xt(e).game)==null?void 0:y.ai.completed.length)!=null?E:0)+" / "+Pe(f.value.length),1)])}}}),F1=Pt(N1,[["__scopeId","data-v-e9dc74a2"]]),O1={class:"score-board panel"},B1={class:"level-name"},k1={class:"score-row mine"},z1={class:"score-row foe"},H1={class:"row small"},V1={class:"row small"},G1=wt({__name:"ScoreBoard",setup(n){const e=Nt(),t=Fe(()=>{var r,s;const i=e.game;return i===null?{mine:0,theirs:0,delta:0,level:""}:{mine:Fi(i,"player").length,theirs:Fi(i,"ai").length,delta:e.lastDelta,level:(s=(r=e.level)==null?void 0:r.name)!=null?s:""}});return(i,r)=>(Me(),Ce("div",O1,[N("div",B1,Pe(t.value.level),1),N("div",k1,[r[0]||(r[0]=N("span",null,"我方共鸣",-1)),N("strong",null,Pe(xt(e).playerScore),1)]),N("div",z1,[r[1]||(r[1]=N("span",null,"对手共鸣",-1)),N("strong",null,Pe(xt(e).aiScore),1)]),r[4]||(r[4]=N("div",{class:"sep","aria-hidden":"true"},null,-1)),N("div",H1,[r[2]||(r[2]=N("span",null,"连通块 我/敌",-1)),N("strong",null,Pe(t.value.mine)+" / "+Pe(t.value.theirs),1)]),N("div",V1,[r[3]||(r[3]=N("span",null,"上次收益",-1)),N("strong",{class:Ze(t.value.delta>=0?"up":"down")},Pe(t.value.delta>=0?"+":"")+Pe(t.value.delta),3)])]))}}),W1=Pt(G1,[["__scopeId","data-v-3b41cd60"]]),$1={key:0,class:"overlay"},X1={class:"modal panel",role:"dialog","aria-modal":"true","aria-label":"对局结算"},q1={class:"reason"},Y1={class:"scores"},K1={class:"win"},j1={class:"lose"},Z1={class:"buttons"},J1=wt({__name:"ResultModal",setup(n){const e=Nt(),t=Fe(()=>{var u,f;return(f=(u=e.game)==null?void 0:u.winner)!=null?f:"draw"});Ft(()=>e.resultOpen,(u,f)=>{!u||f||ds(t.value==="player"?"win":"lose")});const i=Fe(()=>t.value==="player"?"观星成功":t.value==="ai"?"观星失利":"平局"),r=Fe(()=>t.value==="player"?"win":t.value==="ai"?"lose":"draw"),s=Fe(()=>e.playerScore),o=Fe(()=>e.aiScore),a=Fe(()=>{var u,f;return(f=(u=e.game)==null?void 0:u.player.completed.length)!=null?f:0}),l=Fe(()=>{var u,f;return(f=(u=e.game)==null?void 0:u.taskCount)!=null?f:0});function c(){e.setRoute("menu")}return(u,f)=>{var h;return xt(e).resultOpen?(Me(),Ce("div",$1,[N("div",X1,[N("h2",{class:Ze(r.value)},Pe(i.value),3),N("p",q1,Pe((h=xt(e).game)==null?void 0:h.reason),1),N("div",Y1,[N("div",null,[f[1]||(f[1]=N("span",null,"我方共鸣",-1)),N("strong",K1,Pe(s.value),1)]),N("div",null,[f[2]||(f[2]=N("span",null,"对手共鸣",-1)),N("strong",j1,Pe(o.value),1)]),N("div",null,[f[3]||(f[3]=N("span",null,"完成任务",-1)),N("strong",null,Pe(a.value)+" / "+Pe(l.value),1)])]),N("div",Z1,[N("button",{class:"primary-btn",type:"button",onClick:f[0]||(f[0]=m=>xt(e).retry())},"再来一局"),N("button",{class:"ghost-btn",type:"button",onClick:c},"返回主菜单")])])])):It("",!0)}}}),Q1=Pt(J1,[["__scopeId","data-v-a66ecf91"]]),ew={class:"v17-portal","aria-hidden":"true"},tw={class:"v17-label"},nw=9.4,iw=wt({__name:"FeedbackLayer",setup(n){const e=Nt(),t=Oe(null),i=Oe(null),r=Oe([]);let s=null,o=!1,a=null,l=0,c=null;const f=Math.tan(42*Math.PI/180/2)*nw;function h(x){return x<=4?1.35:1.12}function m(x){var w;return(w=Array.from(document.querySelectorAll("[data-hand-card]")).find(I=>I.dataset.handCard===x))!=null?w:null}function g(x){var I,O;const U=(I=e.game)==null?void 0:I.player.hand.find($=>$.uid===x),w=U===void 0?null:Gt(U.defId);return(O=w==null?void 0:w.name)!=null?O:"星卡"}function _(x,U,w,I){if(w.width===0||w.height===0)return null;const O=f*(w.width/w.height),$=((x-w.left)/w.width*2-1)*O,k=(1-(U-w.top)/w.height*2)*f,K=h(I),W=(I-1)/2,pe=Math.round($/K+W),ve=Math.round(W-k/K);if(ve<0||ve>=I||pe<0||pe>=I)return null;const Ee=(pe-W)*K,Ue=(W-ve)*K;return Math.abs($-Ee)>K*.7||Math.abs(k-Ue)>K*.7?null:{row:ve,col:pe}}function p(x,U,w){const I=h(w),O=(w-1)/2,$=(x.col-O)*I,k=(O-x.row)*I,K=f*(U.width/U.height);return{x:U.left+($/K+1)/2*U.width,y:U.top+(1-k/f)/2*U.height,radius:I*.43/f*(U.height/2)}}function d(x,U){var I,O,$;const w=(I=t.value)==null?void 0:I.getBoundingClientRect();return{x:x-((O=w==null?void 0:w.left)!=null?O:0),y:U-(($=w==null?void 0:w.top)!=null?$:0)}}function M(x){o||x.animate([{transform:"translateX(0)",filter:"drop-shadow(0 0 0 rgba(255,107,122,0))"},{transform:"translateX(-4px)",filter:"drop-shadow(0 0 12px rgba(255,107,122,0.95))"},{transform:"translateX(4px)",filter:"drop-shadow(0 0 12px rgba(255,107,122,0.9))"},{transform:"translateX(-3px)",filter:"drop-shadow(0 0 8px rgba(255,107,122,0.6))"},{transform:"translateX(3px)",filter:"drop-shadow(0 0 6px rgba(255,107,122,0.4))"},{transform:"translateX(0)",filter:"drop-shadow(0 0 0 rgba(255,107,122,0))"}],{duration:240,easing:"ease-out"})}function y(){if(o)return;const x=document.querySelector(".game-view");x!==null&&(x.classList.remove("v17-shake"),x.offsetWidth,x.classList.add("v17-shake"),window.setTimeout(()=>x.classList.remove("v17-shake"),260))}function E(x,U,w,I,O,$){const k=++l;r.value.push({id:k,x,y:U,size:Math.max(40,w*3.8),label:I,tone:O,hue:$}),window.setTimeout(()=>{r.value=r.value.filter(K=>K.id!==k)},320)}function D(x,U,w,I){if(o||i.value===null){I();return}const O=x.cardRect,$=x.cardClone;i.value.appendChild($);const k=U-(O.left+O.width/2),K=w-(O.top+O.height/2),W=$.animate([{transform:"translate3d(0, 0, 0) scale(1)",opacity:.95},{transform:`translate3d(${k}px, ${K}px, 0) scale(0.28)`,opacity:0}],{duration:260,easing:"cubic-bezier(0.2, 0.8, 0.2, 1)",fill:"forwards"});let pe=!1;const ve=()=>{pe||(pe=!0,$.remove(),I())};W.onfinish=ve,window.setTimeout(ve,280)}function P(x){const U=e.game;if(U===null||U.player.hand.some($=>$.uid===x.uid))return;ds(x.kind==="star"?"place":"spell");const w=document.querySelector(".board-stage");if(w===null)return;const I=w.getBoundingClientRect(),O=p(x.coord,I,U.size);D(x,O.x,O.y,()=>{const $=d(O.x,O.y),k={dawn:"255, 217, 138",tide:"127, 232, 224",shade:"183, 156, 255"};s==null||s.burst($.x,$.y,k[x.hue],o?0:10),E(O.x,O.y,O.radius,x.kind==="star"?"星体就位":`${x.cardName} · 星术触发`,x.kind,x.hue),x.kind==="star"&&y()})}function C(x){var ce;const U=e.game;if(U===null||U.phase!=="player"||e.thinking)return;const w=(ce=e.pendingSpellUid)!=null?ce:e.selectedUid;if(w===null)return;const I=x.target;if(!(I instanceof HTMLElement))return;const O=I.closest("[data-spell-row]"),$=document.querySelector(".board-stage");let k=null;const K=e.pendingSpellUid!==null?"spell":"star";if(O!==null){const H=Number(O.dataset.spellRow),J=Number(O.dataset.spellCol);if(!Number.isFinite(H)||!Number.isFinite(J))return;k={row:H,col:J}}else if($===null||!$.contains(I)||(k=_(x.clientX,x.clientY,$.getBoundingClientRect(),U.size),k===null))return;const W=m(w);if(W===null)return;const pe=K==="star"?Mr(U,"player",w,k.row,k.col):yi(U,"player",w).some(H=>H.row===k.row&&H.col===k.col),ve=U.player.hand.find(H=>H.uid===w),Ee=ve===void 0?null:Gt(ve.defId),Ue=Ee!==null&&Ee.kind==="star"?Ee.hue:"shade",We=W.getBoundingClientRect(),se=W.cloneNode(!0);se.classList.add("v17-ghost"),se.style.left=`${We.left}px`,se.style.top=`${We.top}px`,se.style.width=`${We.width}px`,se.style.height=`${We.height}px`,se.style.animation="none";const V={uid:w,kind:K,coord:k,cardRect:We,cardName:g(w),hue:Ue,cardClone:se};if(!pe){M(W);return}K==="star"&&!o&&x1(w,540),window.setTimeout(()=>P(V),0)}function L(){s==null||s.resize()}function S(x){o=x.matches,s==null||s.setReduceMotion(o)}return sn(()=>{o=window.matchMedia("(prefers-reduced-motion: reduce)").matches,t.value!==null&&(s=wr(t.value),s.setReduceMotion(o)),a=window.matchMedia("(prefers-reduced-motion: reduce)"),a.addEventListener("change",S),window.addEventListener("resize",L),document.addEventListener("click",C,!0)}),on(()=>{document.removeEventListener("click",C,!0),window.removeEventListener("resize",L),a==null||a.removeEventListener("change",S),s==null||s.destroy()}),Ft([()=>e.selectedUid,()=>e.pendingSpellUid],([x,U])=>{const w=x!=null?x:U;if(w===null&&c!==null){const I=m(c);I!==null&&!o&&I.animate([{transform:"scale(0.94)",filter:"brightness(1.25)"},{transform:"scale(1)",filter:"brightness(1)"}],{duration:260,easing:"cubic-bezier(0.2, 0.8, 0.2, 1)"})}c=w}),(x,U)=>(Me(),Wn(Ba,{to:"body"},[N("div",ew,[N("canvas",{ref_key:"fxCanvas",ref:t,class:"v17-fx"},null,512),N("div",{ref_key:"ghostLayer",ref:i,class:"v17-ghosts"},null,512),(Me(!0),Ce(dt,null,fn(r.value,w=>(Me(),Ce("div",{key:w.id,class:Ze(["v17-effect",[w.tone,w.hue]]),style:Un({left:`${w.x}px`,top:`${w.y}px`,"--ring-size":`${w.size}px`})},[U[0]||(U[0]=N("span",{class:"v17-ring"},null,-1)),U[1]||(U[1]=N("span",{class:"v17-ring v17-ring-inner"},null,-1)),N("span",tw,Pe(w.label),1)],6))),128))])]))}}),rw=Pt(iw,[["__scopeId","data-v-77b12e83"]]),sw=wt({__name:"TurnAtmosphere",setup(n){const e=Nt(),t=Fe(()=>{const i=e.game;return i===null||i.phase==="over"?!1:e.thinking||i.phase==="ai"});return(i,r)=>(Me(),Wn(Ba,{to:"body"},[N("div",{class:Ze(["turn-atmosphere",{foe:t.value}]),"aria-hidden":"true"},[...r[0]||(r[0]=[N("span",{class:"vignette"},null,-1)])],2)]))}}),ow=Pt(sw,[["__scopeId","data-v-19d9171b"]]),aw={class:"v18-res-layer","aria-hidden":"true"},lw={key:0,class:"v18-wave-ring"},cw={key:1,class:"v18-wave-ring v18-wave-ring-2"},uw={class:"v18-wave-label"},fw=wt({__name:"ResonanceFx",setup(n){const e=Nt(),t=Oe(null),i=Oe([]);let r=null,s=!1,o=null,a=0,l=0,c="";function u(){const _=document.querySelector(".score-row.mine strong");if(_!==null){const p=_.getBoundingClientRect();return{x:p.right,y:p.top+p.height/2}}return{x:Math.min(220,window.innerWidth-40),y:118}}function f(_,p){var M,y,E;const d=(M=t.value)==null?void 0:M.getBoundingClientRect();return{x:_-((y=d==null?void 0:d.left)!=null?y:0),y:p-((E=d==null?void 0:d.top)!=null?E:0)}}function h(){if(s)return;const _=document.querySelector(".game-view");_!==null&&(_.classList.remove("v18-res-pulse"),_.offsetWidth,_.classList.add("v18-res-pulse"),window.setTimeout(()=>_.classList.remove("v18-res-pulse"),300))}function m(_){if(_<=0)return;const p=_/2,d=_>14?"big":_>4?"mid":"small",{x:M,y}=u(),E=f(M,y),D=d==="big"?"共鸣跃升":d==="mid"?`共鸣 +${Number.isInteger(p)?p:p.toFixed(1)}`:`共鸣 +${Number.isInteger(p)?p:p.toFixed(1)}`;if(!s){const C=d==="big"?"255, 214, 130":d==="mid"?"255, 226, 168":"205, 186, 255",L=d==="big"?34:d==="mid"?18:8;r==null||r.burst(E.x,E.y,C,L)}const P=++a;i.value.push({id:P,x:M,y,tier:d,label:D,delta2:_}),window.setTimeout(()=>{i.value=i.value.filter(C=>C.id!==P)},720),d==="big"&&h()}Ft(()=>{const _=e.game;return _===null?{key:"",res:0}:{key:`${_.levelId}-${_.turn}`,res:_.player.resonance2}},_=>{if(_.key===""){c="",l=0;return}if(_.key!==c){c=_.key,l=_.res;return}const p=_.res-l;l=_.res,!(p<=0)&&m(p)},{immediate:!0});function g(_){s=_.matches,r==null||r.setReduceMotion(s)}return sn(()=>{s=window.matchMedia("(prefers-reduced-motion: reduce)").matches,t.value!==null&&(r=wr(t.value),r.setReduceMotion(s)),o=window.matchMedia("(prefers-reduced-motion: reduce)"),o.addEventListener("change",g)}),on(()=>{o==null||o.removeEventListener("change",g),r==null||r.destroy()}),(_,p)=>(Me(),Wn(Ba,{to:"body"},[N("div",aw,[N("canvas",{ref_key:"canvas",ref:t,class:"v18-res-canvas"},null,512),(Me(!0),Ce(dt,null,fn(i.value,d=>(Me(),Ce("div",{key:d.id,class:Ze(["v18-wave",d.tier]),style:Un({left:`${d.x}px`,top:`${d.y}px`})},[d.tier!=="small"?(Me(),Ce("span",lw)):It("",!0),d.tier==="big"?(Me(),Ce("span",cw)):It("",!0),N("span",uw,Pe(d.label),1)],6))),128))])]))}}),dw=Pt(fw,[["__scopeId","data-v-2ffd08f4"]]),hw={class:"text"},pw=wt({__name:"TurnHint",setup(n){const e=Nt(),t=Fe(()=>{const r=e.game;if(r===null)return"";if(r.phase==="over")return"对局已结束，查看结算结果。";if(e.thinking||r.phase==="ai")return"对手正在观星，请稍候…";const s=[];return r.mainUsed?s.push("主行动已用"):s.push(e.selectedUid!==null?"点击发光格落子":"选一张星卡落子"),r.spellUsed||s.push("可施展 1 次星术"),r.swapUsed||s.push("可免费弃抽"),r.mainUsed&&r.spellUsed&&r.swapUsed&&s.push("点「结束回合」"),s.join(" · ")}),i=Fe(()=>{const r=e.game;return r===null||r.phase!=="player"?!1:r.mainUsed&&r.spellUsed&&r.swapUsed});return(r,s)=>xt(e).game!==null?(Me(),Ce("div",{key:0,class:Ze(["turn-hint",{ready:i.value}])},[s[1]||(s[1]=N("span",{class:"spark","aria-hidden":"true"},"✦",-1)),N("span",hw,Pe(t.value),1),N("button",{class:"replay",type:"button",title:"重看新手引导","aria-label":"重看新手引导",onClick:s[0]||(s[0]=o=>xt(e).requestTutorial())},"?")],2)):It("",!0)}}),mw=Pt(pw,[["__scopeId","data-v-96df6f3b"]]),gw={key:0,class:"tutorial",role:"dialog","aria-modal":"true","aria-label":"新手引导"},_w={class:"guide-head"},vw={class:"progress"},xw={class:"guide-actions"},yw=wt({__name:"TutorialGuide",setup(n){const e=Nt(),t=Oe(!1),i=Oe(0),r=Oe({top:0,left:0,width:0,height:0});let s=null;const o=[{title:"① 你的目标",body:"在星盘上放置星卡，让同色星卡沿发光接口连成星座。率先完成星契任务，或回合结束时共鸣值领先即可获胜。全程不掉血。",target:".left .score-panel, .left .panel, .left",place:"below"},{title:"② 选择手牌",body:"底部弧形手牌是你的星卡与星术。点击一张星卡即可选中，选中的卡会抬升发亮。",target:".bottom [data-hand-card], .bottom",place:"above"},{title:"③ 高收益落点",body:"选中星卡后，星盘上的光圈表示可落子位置；其中金色双层光圈是本回合收益最高的落点，优先放这里更容易触发共鸣。",target:".board-stage",place:"below"},{title:"④ 结束回合",body:"每回合可放 1 枚星卡、施展 1 次星术、免费弃抽 1 次。完成后点「结束回合」，对手会落子，然后轮到你。",target:".bottom button, .bottom",place:"above"}],a=Fe(()=>o[i.value]),l=Fe(()=>i.value===o.length-1),c=Fe(()=>{const p=r.value,M=a.value.place==="above"?Math.max(12,p.top-172):Math.min(window.innerHeight-196,p.top+p.height+14);return{top:`${Math.max(12,M)}px`}});function u(p){for(const d of p.split(",")){const M=document.querySelector(d.trim());if(M!==null&&M.getBoundingClientRect().width>0)return M}return null}async function f(){await yr();const p=u(a.value.target);if(p===null){r.value={top:0,left:0,width:0,height:0};return}const d=p.getBoundingClientRect(),M=10;r.value={top:Math.max(0,d.top-M),left:Math.max(0,d.left-M),width:Math.min(window.innerWidth,d.width+M*2),height:Math.min(window.innerHeight,d.height+M*2)}}function h(){i.value=0,t.value=!0,f()}function m(p){t.value=!1,e.completeTutorial()}function g(){if(l.value){m();return}i.value+=1,f()}function _(p){t.value&&(p.key==="Escape"?(p.preventDefault(),m()):(p.key==="Enter"||p.key===" ")&&(p.preventDefault(),g()))}return Ft(()=>e.tutorialRequest,p=>{p>0&&h()}),Ft(()=>e.game,p=>{p!==null&&!t.value&&e.tutorialAutoShown===!1&&(e.tutorialAutoShown=!0,e.tutorialDone||h())},{immediate:!0}),sn(()=>{window.addEventListener("keydown",_),window.addEventListener("resize",f),s=new ResizeObserver(()=>void f()),s.observe(document.documentElement)}),on(()=>{window.removeEventListener("keydown",_),window.removeEventListener("resize",f),s==null||s.disconnect()}),(p,d)=>t.value?(Me(),Ce("div",gw,[N("div",{class:"spotlight",style:Un({top:`${r.value.top}px`,left:`${r.value.left}px`,width:`${r.value.width}px`,height:`${r.value.height}px`})},null,4),N("div",{class:Ze(["guide-card",a.value.place]),style:Un(c.value)},[N("div",_w,[N("h2",null,Pe(a.value.title),1),N("span",vw,Pe(i.value+1)+" / "+Pe(o.length),1)]),N("p",null,Pe(a.value.body),1),N("div",xw,[N("button",{class:"skip",type:"button",onClick:d[0]||(d[0]=M=>m())},"跳过引导"),N("button",{class:"next",type:"button",onClick:g},Pe(l.value?"开始对局":"下一步"),1)])],6)])):It("",!0)}}),Mw=Pt(yw,[["__scopeId","data-v-4b10861b"]]),Sw={class:"highlight-root","aria-live":"polite"},Ew={class:"label"},bw={class:"sub"},Tw=wt({__name:"HighlightFx",setup(n){const e=Nt(),t=Oe(null);let i=null,r=!1,s=null;const o=Oe(null);let a=0,l=null;function c(h){let m=0;const g=h.filter(_=>_.faction==="player"&&(_.type==="place"||_.type==="spell"));for(let _=g.length-1;_>=0&&g[_].delta2>0;_-=1)m+=1;return m}function u(h,m,g){o.value={id:++a,label:h,sub:m,tier:g},!r&&i!==null&&i.burst(window.innerWidth/2,window.innerHeight*.38,g==="chain"?"255, 217, 138":"127, 232, 224",30),l!==null&&clearTimeout(l),l=setTimeout(()=>{o.value=null},1900)}function f(h){const m=e.game;if(m===null)return;const g=h.detail.match(/(\d+)\s*,\s*(\d+)\s*\)/);if(g!==null){const p=Number(g[1])-1,d=Number(g[2])-1,M=$i(m,p,d);if(M.length>=4){u(`✦ 长连通 ×${M.length}`,"星轨绵延，共鸣回响","chain");return}}const _=c(m.log);_>=3&&u(`✦ 连续共鸣 ×${_}`,"连续回合正收益","combo")}return Ft(()=>{var h,m;return(m=(h=e.game)==null?void 0:h.log.length)!=null?m:0},(h,m)=>{if(e.game===null||h<=m)return;const g=e.game.log[h-1];g===void 0||g.faction!=="player"||g.type!=="place"||f(g)}),Ft(()=>{var h;return(h=e.game)==null?void 0:h.levelId},()=>{o.value=null,l!==null&&clearTimeout(l)}),sn(()=>{var m;s=window.matchMedia("(prefers-reduced-motion: reduce)"),r=s.matches;const h=g=>{r=g.matches};(m=s.addEventListener)==null||m.call(s,"change",h),t.value!==null&&(i=wr(t.value))}),on(()=>{var h;l!==null&&clearTimeout(l),(h=s==null?void 0:s.removeEventListener)==null||h.call(s,"change",()=>{}),i=null}),(h,m)=>(Me(),Ce("div",Sw,[N("canvas",{ref_key:"canvas",ref:t,class:"fx-canvas"},null,512),ct(M_,{name:"hl"},{default:yh(()=>[o.value!==null?(Me(),Ce("div",{key:o.value.id,class:Ze(["highlight-card",o.value.tier])},[N("div",Ew,Pe(o.value.label),1),N("div",bw,Pe(o.value.sub),1)],2)):It("",!0)]),_:1})]))}}),ww=Pt(Tw,[["__scopeId","data-v-ef804bbd"]]),Aw={key:0,class:"game-view"},Cw={class:"board-stage"},Rw=["aria-expanded"],Pw={class:"hud"},Lw={class:"top"},Dw={class:"turn-hint-slot"},Uw={class:"bottom"},Iw={key:1,class:"empty"},Nw=wt({__name:"GameView",setup(n){const e=Nt(),t=Oe(!1);return(i,r)=>xt(e).game!==null?(Me(),Ce("div",Aw,[N("div",Cw,[ct(fT),ct(E1),ct(v1)]),ct(rw),ct(dw),ct(ww),ct(ow),ct(h1),N("button",{class:"side-toggle",type:"button","aria-expanded":t.value,onClick:r[0]||(r[0]=s=>t.value=!t.value)},Pe(t.value?"收起面板":"战况 / 任务"),9,Rw),N("div",Pw,[N("div",Lw,[ct(ET),N("div",Dw,[ct(mw)])]),N("div",{class:Ze(["left",{open:t.value}])},[ct(W1)],2),N("div",{class:Ze(["right",{open:t.value}])},[ct(F1)],2),N("div",Uw,[ct(l1)])]),ct(Q1),ct(Mw)])):(Me(),Ce("div",Iw,"尚未开始对局"))}}),Fw=Pt(Nw,[["__scopeId","data-v-a5442328"]]),Ow={class:"settings"},Bw={class:"card panel"},kw={class:"rows"},zw={class:"row"},Hw={class:"choices"},Vw={class:"row"},Gw={class:"toggle-text"},Ww={class:"row"},$w=wt({__name:"SettingsView",setup(n){const e=Nt();function t(){const i=e.settings.sound;e.toggleSound(),!i&&e.settings.sound&&ds("select")}return(i,r)=>(Me(),Ce("div",Ow,[r[9]||(r[9]=N("div",{class:"nebula","aria-hidden":"true"},null,-1)),N("div",Bw,[r[7]||(r[7]=N("header",{class:"card-head"},[N("p",{class:"eyebrow"},"SETTINGS"),N("h2",null,"设置"),N("p",{class:"sub"},"观星台的偏好与存档管理")],-1)),N("div",kw,[N("div",zw,[r[3]||(r[3]=N("div",{class:"row-label"},[N("span",{class:"row-title"},"画质档位"),N("small",null,"低画质关闭高像素比与粒子爆发")],-1)),N("div",Hw,[N("button",{type:"button",class:Ze({active:xt(e).settings.quality==="high"}),onClick:r[0]||(r[0]=s=>xt(e).setQuality("high"))},"高",2),N("button",{type:"button",class:Ze({active:xt(e).settings.quality==="low"}),onClick:r[1]||(r[1]=s=>xt(e).setQuality("low"))},"低",2)])]),N("div",Vw,[r[5]||(r[5]=N("div",{class:"row-label"},[N("span",{class:"row-title"},"音效提示"),N("small",null,"合成音效，开启时试听一声")],-1)),N("button",{class:Ze(["toggle",{on:xt(e).settings.sound}]),type:"button",onClick:t},[r[4]||(r[4]=N("span",{class:"toggle-dot"},null,-1)),N("span",Gw,Pe(xt(e).settings.sound?"开启":"关闭"),1)],2)]),N("div",Ww,[r[6]||(r[6]=N("div",{class:"row-label"},[N("span",{class:"row-title"},"存档与进度"),N("small",null,"清除本地存档、解锁与最佳成绩")],-1)),N("button",{class:"reset-btn",type:"button",onClick:r[2]||(r[2]=s=>xt(e).resetAll())},"重置全部进度")])]),r[8]||(r[8]=N("p",{class:"note"},"存档使用 localStorage：star-pact.save.v1 / progress.v1 / settings.v1。重置不可撤销。",-1))])]))}}),Xw=Pt($w,[["__scopeId","data-v-b3625614"]]),qw={class:"score-info"},Yw={class:"card panel"},Kw=wt({__name:"ScoreInfoView",setup(n){const e=[{item:"必做：着色器效果",done:"已实现",where:"src/render/shaders/*（6 个 GLSL ES 1.0 文件）",commit:"cae0284 feat(render)"},{item:"必做：完整可交互系统",done:"已实现",where:"src/core/* + src/ui/views/GameView.vue + src/state/store.ts",commit:"fa030e7 feat(core)"},{item:"加分：Git 多次提交",done:"已实现",where:"本地仓库历史（≥8 次规范提交）",commit:"git log --oneline"},{item:"可选：数据存储",done:"已实现",where:"src/state/persist.ts（localStorage 存档/读档/解锁）",commit:"阶段 7 提交"},{item:"终极：联机对战",done:"按最终要求不实现",where:"docs/GDD.md 备注",commit:"—"}];return(t,i)=>(Me(),Ce("div",qw,[N("div",Yw,[i[1]||(i[1]=N("h2",null,"课程作业评分信息",-1)),N("table",null,[i[0]||(i[0]=N("thead",null,[N("tr",null,[N("th",null,"评分项"),N("th",null,"状态"),N("th",null,"实现位置"),N("th",null,"提交")])],-1)),N("tbody",null,[(Me(),Ce(dt,null,fn(e,r=>N("tr",{key:r.item},[N("td",null,Pe(r.item),1),N("td",{class:Ze(r.done==="已实现"?"ok":"muted")},Pe(r.done),3),N("td",null,[N("code",null,Pe(r.where),1)]),N("td",null,[N("code",null,Pe(r.commit),1)])])),64))])]),i[2]||(i[2]=qr('<h3 data-v-173c5fb7>作业提交表字段（截图留存）</h3><table data-v-173c5fb7><thead data-v-173c5fb7><tr data-v-173c5fb7><th data-v-173c5fb7>项目名称</th><th data-v-173c5fb7>是否使用Git</th><th data-v-173c5fb7>代码托管平台</th><th data-v-173c5fb7>Git仓库链接</th><th data-v-173c5fb7>是否制作着色器</th><th data-v-173c5fb7>着色器说明</th><th data-v-173c5fb7>是否上线</th><th data-v-173c5fb7>上线链接</th></tr></thead><tbody data-v-173c5fb7><tr data-v-173c5fb7><td data-v-173c5fb7>星轨契约 Star Pact</td><td data-v-173c5fb7>是</td><td data-v-173c5fb7>GitHub</td><td data-v-173c5fb7>待填写</td><td data-v-173c5fb7>是</td><td data-v-173c5fb7>FBM 星云 / Fresnel 全息 / 流光连线</td><td data-v-173c5fb7>待填写</td><td data-v-173c5fb7>待填写</td></tr></tbody></table><p class="note" data-v-173c5fb7>完整映射与截图见 docs/评分信息表.md。</p>',3))])]))}}),jw=Pt(Kw,[["__scopeId","data-v-173c5fb7"]]),Zw={class:"app-root"},Jw=wt({__name:"App",setup(n){const e=Nt(),t=Fe(()=>e.route);sn(()=>{e.restoreSettings(),Vv()}),Ft(()=>e.settings.sound,r=>Gv(r),{immediate:!0});function i(){e.setRoute("menu")}return(r,s)=>(Me(),Ce("div",Zw,[t.value==="menu"?(Me(),Wn(a0,{key:0})):t.value==="levels"?(Me(),Wn(D0,{key:1})):t.value==="game"?(Me(),Wn(Fw,{key:2})):t.value==="settings"?(Me(),Wn(Xw,{key:3})):t.value==="score"?(Me(),Wn(jw,{key:4})):It("",!0),t.value!=="menu"?(Me(),Ce("button",{key:5,class:"back-fab",type:"button",onClick:i},"返回主菜单")):It("",!0)]))}}),im=j_(Jw);im.use(Q_());im.mount("#app");
