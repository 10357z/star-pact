var Fp=Object.defineProperty;var Op=(n,e,t)=>e in n?Fp(n,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):n[e]=t;var lt=(n,e,t)=>Op(n,typeof e!="symbol"?e+"":e,t);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();/**
* @vue/shared v3.5.47
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/function Tc(n){const e=Object.create(null);for(const t of n.split(","))e[t]=1;return t=>t in e}const pt={},tr=[],Jn=()=>{},_d=()=>!1,ra=n=>n.charCodeAt(0)===111&&n.charCodeAt(1)===110&&(n.charCodeAt(2)>122||n.charCodeAt(2)<97),sa=n=>n.startsWith("onUpdate:"),Lt=Object.assign,wc=(n,e)=>{const t=n.indexOf(e);t>-1&&n.splice(t,1)},Bp=Object.prototype.hasOwnProperty,it=(n,e)=>Bp.call(n,e),ze=Array.isArray,Di=n=>jr(n)==="[object Map]",Bo=n=>jr(n)==="[object Set]",vu=n=>jr(n)==="[object Date]",qe=n=>typeof n=="function",vt=n=>typeof n=="string",wn=n=>typeof n=="symbol",ht=n=>n!==null&&typeof n=="object",vd=n=>(ht(n)||qe(n))&&qe(n.then)&&qe(n.catch),xd=Object.prototype.toString,jr=n=>xd.call(n),kp=n=>jr(n).slice(8,-1),Md=n=>jr(n)==="[object Object]",oa=n=>vt(n)&&n!=="NaN"&&n[0]!=="-"&&""+parseInt(n,10)===n,xs=Tc(",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"),zp=1e4,aa=n=>{let e=Object.create(null),t=0;return(i=>{const r=e[i];return r!==void 0?r:(++t>zp&&(e=Object.create(null),t=1),e[i]=n(i))})},Hp=/-\w/g,zn=aa(n=>n.replace(Hp,e=>e.slice(1).toUpperCase())),Vp=/\B([A-Z])/g,ur=aa(n=>n.replace(Vp,"-$1").toLowerCase()),yd=aa(n=>n.charAt(0).toUpperCase()+n.slice(1)),Ra=aa(n=>n?`on${yd(n)}`:""),Zn=(n,e)=>!Object.is(n,e),Ca=(n,...e)=>{for(let t=0;t<n.length;t++)n[t](...e)},Sd=(n,e,t,i=!1)=>{Object.defineProperty(n,e,{configurable:!0,enumerable:!1,writable:i,value:t})},Gp=n=>{const e=parseFloat(n);return isNaN(e)?n:e};let xu;const la=()=>xu||(xu=typeof globalThis!="undefined"?globalThis:typeof self!="undefined"?self:typeof window!="undefined"?window:typeof global!="undefined"?global:{});function ti(n){if(ze(n)){const e={};for(let t=0;t<n.length;t++){const i=n[t],r=vt(i)?qp(i):ti(i);if(r)for(const s in r)e[s]=r[s]}return e}else if(vt(n)||ht(n))return n}const Wp=/;(?![^(]*\))/g,$p=/:([^]+)/,Xp=/"(?:[^"\\]|\\[^])*"|'(?:[^'\\]|\\[^])*'|\\[^]|\/\*[^]*?\*\//g;function qp(n){const e={};return n.replace(Xp,t=>t.startsWith("/*")?"":t).split(Wp).forEach(t=>{if(t){const i=t.split($p);i.length>1&&(e[i[0].trim()]=i[1].trim())}}),e}function Je(n){let e="";if(vt(n))e=n;else if(ze(n))for(let t=0;t<n.length;t++){const i=Je(n[t]);i&&(e+=i+" ")}else if(ht(n))for(const t in n)n[t]&&(e+=t+" ");return e.trim()}const Yp="itemscope,allowfullscreen,disablepictureinpicture,disableremoteplayback,formnovalidate,ismap,nomodule,novalidate,playsinline,readonly",Kp=Tc(Yp);function Ed(n){return!!n||n===""}function jp(n,e,t){if(n.length!==e.length)return!1;let i=!0;for(let r=0;i&&r<n.length;r++)i=ca(n[r],e[r],t);return i}function Mu(n,e,t){if(n.size!==e.size)return!1;const i=Array.from(e),r=new Uint8Array(i.length);for(const s of n){let o=-1;for(let a=0;a<i.length;a++)if(!r[a]&&ca(s,i[a],t)){o=a;break}if(o<0)return!1;r[o]=1}return!0}function Zp(n,e,t){let i=Di(n),r=Di(e);if(i||r||(i=Bo(n),r=Bo(e),i||r))return i&&r?Mu(n,e,t):!1;const s=Object.keys(n).length,o=Object.keys(e).length;if(s!==o)return!1;for(const a in n){const l=it(n,a),c=it(e,a);if(l&&!c||!l&&c||!ca(n[a],e[a],t))return!1}return Su(n)===Su(e)}function yu(n,e,t,i){t||(t=[new Map,new Map]);const[r,s]=t;if(r.has(n)||s.has(e))return r.get(n)===e&&s.get(e)===n;r.set(n,e),s.set(e,n);const o=i(n,e,t);return r.delete(n),s.delete(e),o}function ca(n,e,t){if(n===e)return!0;let i=vu(n),r=vu(e);return i||r?i&&r?n.getTime()===e.getTime():!1:(i=wn(n),r=wn(e),i||r?n===e:(i=ze(n),r=ze(e),i||r?i&&r?yu(n,e,t,jp):!1:(i=ht(n),r=ht(e),i||r?!i||!r?!1:yu(n,e,t,Zp):String(n)===String(e))))}function Su(n){return Object.getPrototypeOf(n)===null&&n[Symbol.toPrimitive]==null&&typeof n.toString!="function"&&typeof n.valueOf!="function"?jr(n):String(n)}const bd=n=>!!(n&&n.__v_isRef===!0),De=n=>vt(n)?n:n==null?"":ze(n)||ht(n)&&(n.toString===xd||!qe(n.toString))?bd(n)?De(n.value):JSON.stringify(n,Td,2):String(n),Td=(n,e)=>bd(e)?Td(n,e.value):Di(e)?{[`Map(${e.size})`]:[...e.entries()].reduce((t,[i,r],s)=>(t[Pa(i,s)+" =>"]=r,t),{})}:Bo(e)?{[`Set(${e.size})`]:[...e.values()].map(t=>Pa(t))}:wn(e)?Pa(e):ht(e)&&!ze(e)&&!Md(e)?String(e):e,Pa=(n,e="")=>{var t;return wn(n)?`Symbol(${(t=n.description)!=null?t:e})`:n};/**
* @vue/reactivity v3.5.47
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/let Pt;class Ac{constructor(e=!1){this.detached=e,this._active=!0,this._on=0,this.effects=[],this.cleanups=[],this._isPaused=!1,this._warnOnRun=!0,this.__v_skip=!0,!e&&Pt&&(Pt.active?(this.parent=Pt,this.index=(Pt.scopes||(Pt.scopes=[])).push(this)-1):(this._active=!1,this._warnOnRun=!1))}get active(){return this._active}pause(){if(this._active){this._isPaused=!0;let e,t;if(this.scopes){const i=this.scopes.slice();for(e=0,t=i.length;e<t;e++)i[e].pause()}for(e=0,t=this.effects.length;e<t;e++)this.effects[e].pause()}}resume(){if(this._active&&this._isPaused){this._isPaused=!1;let e,t;if(this.scopes){const r=this.scopes.slice();for(e=0,t=r.length;e<t;e++)r[e].resume()}const i=this.effects.slice();for(e=0,t=i.length;e<t;e++)i[e].resume()}}run(e){if(this._active){const t=Pt;try{return Pt=this,e()}finally{Pt=t}}}on(){++this._on===1&&(this.prevScope=Pt,Pt=this)}off(){if(this._on>0&&--this._on===0){if(Pt===this)Pt=this.prevScope;else{let e=Pt;for(;e;){if(e.prevScope===this){e.prevScope=this.prevScope;break}e=e.prevScope}}this.prevScope=void 0}}stop(e){if(this._active){this._active=!1;let t,i;for(t=0,i=this.effects.length;t<i;t++)this.effects[t].stop();for(this.effects.length=0,t=0,i=this.cleanups.length;t<i;t++)this.cleanups[t]();if(this.cleanups.length=0,this.scopes){const r=this.scopes.slice();for(t=0,i=r.length;t<i;t++)r[t].stop(!0);this.scopes.length=0}if(!this.detached&&this.parent&&!e){const r=this.parent.scopes.pop();r&&r!==this&&(this.parent.scopes[this.index]=r,r.index=this.index)}this.parent=void 0}}}function wd(n){return new Ac(n)}function Rc(){return Pt}function Ad(n,e=!1){Pt&&(Pt.active?Pt.cleanups.push(n):n())}let gt;const La=new WeakSet;class Rd{constructor(e){this.fn=e,this.deps=void 0,this.depsTail=void 0,this.flags=5,this.next=void 0,this.cleanup=void 0,this.scheduler=void 0,Pt&&(Pt.active?Pt.effects.push(this):this.flags&=-2)}pause(){this.flags|=64}resume(){this.flags&64&&(this.flags&=-65,La.has(this)&&(La.delete(this),this.trigger()))}notify(){this.flags&2&&!(this.flags&32)||this.flags&8||Pd(this)}run(){if(!(this.flags&1))return this.fn();this.flags|=2,Eu(this),Ld(this);const e=gt,t=Hn;gt=this,Hn=!0;try{return this.fn()}finally{Dd(this),gt=e,Hn=t,this.flags&=-3}}stop(){if(this.flags&1){for(let e=this.deps;e;e=e.nextDep)Lc(e);this.deps=this.depsTail=void 0,Eu(this),this.onStop&&this.onStop(),this.flags&=-2}}trigger(){this.flags&64?La.add(this):this.scheduler?this.scheduler():this.runIfDirty()}runIfDirty(){vl(this)&&this.run()}get dirty(){return vl(this)}}let Cd=0,Ms,ys;function Pd(n,e=!1){if(n.flags|=8,e){n.next=ys,ys=n;return}n.next=Ms,Ms=n}function Cc(){Cd++}function Pc(){if(--Cd>0)return;if(ys){let e=ys;for(ys=void 0;e;){const t=e.next;e.next=void 0,e.flags&=-9,e=t}}let n;for(;Ms;){let e=Ms;for(Ms=void 0;e;){const t=e.next;if(e.next=void 0,e.flags&=-9,e.flags&1)try{e.trigger()}catch(i){n||(n=i)}e=t}}if(n)throw n}function Ld(n){for(let e=n.deps;e;e=e.nextDep)e.version=-1,e.prevActiveLink=e.dep.activeLink,e.dep.activeLink=e}function Dd(n){let e,t=n.depsTail,i=t;for(;i;){const r=i.prevDep;i.version===-1?(i===t&&(t=r),Lc(i),Jp(i)):e=i,i.dep.activeLink=i.prevActiveLink,i.prevActiveLink=void 0,i=r}n.deps=e,n.depsTail=t}function vl(n){for(let e=n.deps;e;e=e.nextDep)if(e.dep.version!==e.version||e.dep.computed&&(Ud(e.dep.computed)||e.dep.version!==e.version))return!0;return!!n._dirty}function Ud(n){if(n.flags&4&&!(n.flags&16)||(n.flags&=-17,n.globalVersion===Ps)||(n.globalVersion=Ps,!n.isSSR&&n.flags&128&&(!n.deps&&!n._dirty||!vl(n))))return;n.flags|=2;const e=n.dep,t=gt,i=Hn;gt=n,Hn=!0;try{Ld(n);const r=n.fn(n._value);(e.version===0||Zn(r,n._value))&&(n.flags|=128,n._value=r,e.version++)}catch(r){throw e.version++,r}finally{gt=t,Hn=i,Dd(n),n.flags&=-3}}function Lc(n,e=!1){const{dep:t,prevSub:i,nextSub:r}=n;if(i&&(i.nextSub=r,n.prevSub=void 0),r&&(r.prevSub=i,n.nextSub=void 0),t.subs===n&&(t.subs=i,!i&&t.computed)){t.computed.flags&=-5;for(let s=t.computed.deps;s;s=s.nextDep)Lc(s,!0)}!e&&!--t.sc&&t.map&&t.map.delete(t.key)}function Jp(n){const{prevDep:e,nextDep:t}=n;e&&(e.nextDep=t,n.prevDep=void 0),t&&(t.prevDep=e,n.nextDep=void 0)}let Hn=!0;const Id=[];function Qn(){Id.push(Hn),Hn=!1}function ei(){const n=Id.pop();Hn=n===void 0?!0:n}function Eu(n){const{cleanup:e}=n;if(n.cleanup=void 0,e){const t=gt;gt=void 0;try{e()}finally{gt=t}}}let Ps=0;class Qp{constructor(e,t){this.sub=e,this.dep=t,this.version=t.version,this.nextDep=this.prevDep=this.nextSub=this.prevSub=this.prevActiveLink=void 0}}class Dc{constructor(e){this.computed=e,this.version=0,this.activeLink=void 0,this.subs=void 0,this.map=void 0,this.key=void 0,this.sc=0,this.__v_skip=!0}track(e){if(!gt||!Hn||gt===this.computed)return;let t=this.activeLink;if(t===void 0||t.sub!==gt)t=this.activeLink=new Qp(gt,this),gt.deps?(t.prevDep=gt.depsTail,gt.depsTail.nextDep=t,gt.depsTail=t):gt.deps=gt.depsTail=t,Nd(t);else if(t.version===-1&&(t.version=this.version,t.nextDep)){const i=t.nextDep;i.prevDep=t.prevDep,t.prevDep&&(t.prevDep.nextDep=i),t.prevDep=gt.depsTail,t.nextDep=void 0,gt.depsTail.nextDep=t,gt.depsTail=t,gt.deps===t&&(gt.deps=i)}return t}trigger(e){this.version++,Ps++,this.notify(e)}notify(e){Cc();try{for(let t=this.subs;t;t=t.prevSub)t.sub.notify()&&t.sub.dep.notify()}finally{Pc()}}}function Nd(n){if(n.dep.sc++,n.sub.flags&4){const e=n.dep.computed;if(e&&!n.dep.subs){e.flags|=20;for(let i=e.deps;i;i=i.nextDep)Nd(i)}const t=n.dep.subs;t!==n&&(n.prevSub=t,t&&(t.nextSub=n)),n.dep.subs=n}}const ko=new WeakMap,rr=Symbol(""),xl=Symbol(""),kr=Symbol("");function Bt(n,e,t){if(Hn&&gt){let i=ko.get(n);i||ko.set(n,i=new Map);let r=i.get(t);r||(i.set(t,r=new Dc),r.map=i,r.key=t),r.track()}}function hi(n,e,t,i,r,s){const o=ko.get(n);if(!o){Ps++;return}const a=l=>{l&&l.trigger()};if(Cc(),e==="clear")o.forEach(a);else{const l=ze(n),c=l&&oa(t);if(l&&t==="length"){const u=Number(i);o.forEach((f,h)=>{(h==="length"||h===kr||!wn(h)&&h>=u)&&a(f)})}else switch((t!==void 0||o.has(void 0))&&a(o.get(t)),c&&a(o.get(kr)),e){case"add":l?c&&a(o.get("length")):(a(o.get(rr)),Di(n)&&a(o.get(xl)));break;case"delete":l||(a(o.get(rr)),Di(n)&&a(o.get(xl)));break;case"set":Di(n)&&a(o.get(rr));break}}Pc()}function em(n,e){const t=ko.get(n);return t&&t.get(e)}function dr(n){const e=tt(n);return e===n||(Bt(e,"iterate",kr),sn(n))?e:Gn(n)?Vn(n)?e.map(t=>Fi(mn(t))):e.map(Fi):e.map(mn)}function ua(n){return Bt(n=tt(n),"iterate",kr),n}const tm=n=>Fi(mn(n));function fi(n){return Gn(n)?Vn(n)?tm:Fi:mn}const nm={__proto__:null,[Symbol.iterator](){return Da(this,Symbol.iterator,fi(this))},concat(...n){return dr(this).concat(...n.map(e=>ze(e)?dr(e):e))},entries(){const n=fi(this);return Da(this,"entries",e=>(e[1]=n(e[1]),e))},every(n,e){return ii(this,"every",n,e,void 0,arguments)},filter(n,e){return ii(this,"filter",n,e,t=>t.map(fi(this)),arguments)},find(n,e){return ii(this,"find",n,e,t=>fi(this)(t),arguments)},findIndex(n,e){return ii(this,"findIndex",n,e,void 0,arguments)},findLast(n,e){return ii(this,"findLast",n,e,t=>fi(this)(t),arguments)},findLastIndex(n,e){return ii(this,"findLastIndex",n,e,void 0,arguments)},forEach(n,e){return ii(this,"forEach",n,e,void 0,arguments)},includes(...n){return Ua(this,"includes",n)},indexOf(...n){return Ua(this,"indexOf",n)},join(n){return dr(this).join(n)},lastIndexOf(...n){return Ua(this,"lastIndexOf",n)},map(n,e){return ii(this,"map",n,e,void 0,arguments)},pop(){return ss(this,"pop")},push(...n){return ss(this,"push",n)},reduce(n,...e){return Tu(this,"reduce",n,e)},reduceRight(n,...e){return Tu(this,"reduceRight",n,e)},shift(){return ss(this,"shift")},some(n,e){return ii(this,"some",n,e,void 0,arguments)},splice(...n){return ss(this,"splice",n)},toReversed(){return dr(this).toReversed()},toSorted(n){return dr(this).toSorted(n)},toSpliced(...n){return dr(this).toSpliced(...n)},unshift(...n){return ss(this,"unshift",n)},values(){return Da(this,"values",fi(this))}};function Da(n,e,t){const i=ua(n),r=i[e],s=r.call(i);if(i!==n&&!sn(n)){if(s[Symbol.toStringTag]==="Array Iterator"){const o=Object.create(Object.getPrototypeOf(s));return o.next=()=>bu(s.next(),t),r!==Fd[e]&&Object.defineProperties(o,{return:{get(){const a=s.return;return typeof a=="function"?a.bind(s):a}},throw:{get(){const a=s.throw;return typeof a=="function"?a.bind(s):a}}}),o}s._next=s.next,s.next=()=>bu(s._next(),t)}return s}function bu(n,e){return n.done||(n.value=e(n.value)),n}const Fd=Array.prototype;function ii(n,e,t,i,r,s){const o=ua(n),a=o!==n&&!sn(n),l=o[e];if(l!==Fd[e]){const f=l.apply(n,s);return a?mn(f):f}let c=t;if(o!==n)if(a){const f=fi(n);c=function(h,m){return t.call(this,f(h),m,n)}}else t.length>2&&(c=function(f,h){return t.call(this,f,h,n)});const u=l.call(o,c,i);return a&&r?r(u):u}function Tu(n,e,t,i){const r=ua(n),s=r!==n&&!sn(n);let o=t,a=!1;if(r!==n)if(s){const c=fi(n);a=i.length===0,o=function(u,f,h){return a&&(a=!1,u=c(u)),t.call(this,u,c(f),h,n)}}else t.length>3&&(o=function(c,u,f){return t.call(this,c,u,f,n)});const l=r[e](o,...i);return a?fi(n)(l):l}function Ua(n,e,t){const i=tt(n);Bt(i,"iterate",kr);const r=i[e](...t);return(r===-1||r===!1)&&da(t[0])?(t[0]=tt(t[0]),i[e](...t)):r}function ss(n,e,t=[]){Qn(),Cc();const i=tt(n)[e].apply(n,t);return Pc(),ei(),i}const im=Tc("__proto__,__v_isRef,__isVue"),Od=new Set(Object.getOwnPropertyNames(Symbol).filter(n=>n!=="arguments"&&n!=="caller").map(n=>Symbol[n]).filter(wn));function rm(n){wn(n)||(n=String(n));const e=tt(this);return Bt(e,"has",n),e.hasOwnProperty(n)}class Bd{constructor(e=!1,t=!1){this._isReadonly=e,this._isShallow=t}get(e,t,i){if(t==="__v_skip")return e.__v_skip;const r=this._isReadonly,s=this._isShallow;if(t==="__v_isReactive")return!r;if(t==="__v_isReadonly")return r;if(t==="__v_isShallow")return s;if(t==="__v_raw")return i===(r?s?pm:Vd:s?Hd:zd).get(e)||Object.getPrototypeOf(e)===Object.getPrototypeOf(i)?e:void 0;const o=ze(e);if(!r){let l;if(o&&(l=nm[t]))return l;if(t==="hasOwnProperty")return rm}const a=Reflect.get(e,t,xt(e)?e:i);if((wn(t)?Od.has(t):im(t))||(r||Bt(e,"get",t),s))return a;if(xt(a)){const l=o&&oa(t)?a:a.value;return r&&ht(l)?yl(l):l}return ht(a)?r?yl(a):fa(a):a}}class kd extends Bd{constructor(e=!1){super(!1,e)}set(e,t,i,r){let s=e[t];const o=ze(e)&&oa(t);if(!this._isShallow){const c=Gn(s);if(!sn(i)&&!Gn(i)&&(s=tt(s),i=tt(i)),!o&&xt(s)&&!xt(i))return c||(s.value=i),!0}const a=o?Number(t)<e.length:it(e,t),l=Reflect.set(e,t,i,xt(e)?e:r);return e===tt(r)&&l&&(a?Zn(i,s)&&hi(e,"set",t,i):hi(e,"add",t,i)),l}deleteProperty(e,t){const i=it(e,t);e[t];const r=Reflect.deleteProperty(e,t);return r&&i&&hi(e,"delete",t,void 0),r}has(e,t){const i=Reflect.has(e,t);return(!wn(t)||!Od.has(t))&&Bt(e,"has",t),i}ownKeys(e){return Bt(e,"iterate",ze(e)?"length":rr),Reflect.ownKeys(e)}}class sm extends Bd{constructor(e=!1){super(!0,e)}set(e,t){return!0}deleteProperty(e,t){return!0}}const om=new kd,am=new sm,lm=new kd(!0);const Ml=n=>n,Ks=n=>Reflect.getPrototypeOf(n);function cm(n,e,t){return function(...i){const r=this.__v_raw,s=tt(r),o=Di(s),a=n==="entries"||n===Symbol.iterator&&o,l=n==="keys"&&o,c=r[n](...i),u=t?Ml:e?Fi:mn;return!e&&Bt(s,"iterate",l?xl:rr),Lt(Object.create(c),{next(){const{value:f,done:h}=c.next();return h?{value:f,done:h}:{value:a?[u(f[0]),u(f[1])]:u(f),done:h}}})}}function js(n){return function(...e){return n==="delete"?!1:n==="clear"?void 0:this}}function um(n,e){const t={get(r){const s=this.__v_raw,o=tt(s),a=tt(r);n||(Zn(r,a)&&Bt(o,"get",r),Bt(o,"get",a));const{has:l}=Ks(o),c=e?Ml:n?Fi:mn;if(l.call(o,r))return c(s.get(r));if(l.call(o,a))return c(s.get(a));s!==o&&s.get(r)},get size(){const r=this.__v_raw;return!n&&Bt(tt(r),"iterate",rr),r.size},has(r){const s=this.__v_raw,o=tt(s),a=tt(r);return n||(Zn(r,a)&&Bt(o,"has",r),Bt(o,"has",a)),r===a?s.has(r):s.has(r)||s.has(a)},forEach(r,s){const o=this,a=o.__v_raw,l=tt(a),c=e?Ml:n?Fi:mn;return!n&&Bt(l,"iterate",rr),a.forEach((u,f)=>r.call(s,c(u),c(f),o))}};return Lt(t,n?{add:js("add"),set:js("set"),delete:js("delete"),clear:js("clear")}:{add(r){const s=tt(this),o=Ks(s),a=tt(r),l=!e&&!sn(r)&&!Gn(r)?a:r;return o.has.call(s,l)||Zn(r,l)&&o.has.call(s,r)||Zn(a,l)&&o.has.call(s,a)||(s.add(l),hi(s,"add",l,l)),this},set(r,s){!e&&!sn(s)&&!Gn(s)&&(s=tt(s));const o=tt(this),{has:a,get:l}=Ks(o);let c=a.call(o,r);c||(r=tt(r),c=a.call(o,r));const u=l.call(o,r);return o.set(r,s),c?Zn(s,u)&&hi(o,"set",r,s):hi(o,"add",r,s),this},delete(r){const s=tt(this),{has:o,get:a}=Ks(s);let l=o.call(s,r);l||(r=tt(r),l=o.call(s,r)),a&&a.call(s,r);const c=s.delete(r);return l&&hi(s,"delete",r,void 0),c},clear(){const r=tt(this),s=r.size!==0,o=r.clear();return s&&hi(r,"clear",void 0,void 0),o}}),["keys","values","entries",Symbol.iterator].forEach(r=>{t[r]=cm(r,n,e)}),t}function Uc(n,e){const t=um(n,e);return(i,r,s)=>r==="__v_isReactive"?!n:r==="__v_isReadonly"?n:r==="__v_isShallow"?e:r==="__v_raw"?i:Reflect.get(it(t,r)&&r in i?t:i,r,s)}const fm={get:Uc(!1,!1)},dm={get:Uc(!1,!0)},hm={get:Uc(!0,!1)};const zd=new WeakMap,Hd=new WeakMap,Vd=new WeakMap,pm=new WeakMap;function mm(n){switch(n){case"Object":case"Array":return 1;case"Map":case"Set":case"WeakMap":case"WeakSet":return 2;default:return 0}}function fa(n){return Gn(n)?n:Ic(n,!1,om,fm,zd)}function gm(n){return Ic(n,!1,lm,dm,Hd)}function yl(n){return Ic(n,!0,am,hm,Vd)}function Ic(n,e,t,i,r){if(!ht(n)||n.__v_raw&&!(e&&n.__v_isReactive)||n.__v_skip||!Object.isExtensible(n))return n;const s=r.get(n);if(s)return s;const o=mm(kp(n));if(o===0)return n;const a=new Proxy(n,o===2?i:t);return r.set(n,a),a}function Vn(n){return Gn(n)?Vn(n.__v_raw):!!(n&&n.__v_isReactive)}function Gn(n){return!!(n&&n.__v_isReadonly)}function sn(n){return!!(n&&n.__v_isShallow)}function da(n){return n?!!n.__v_raw:!1}function tt(n){const e=n&&n.__v_raw;return e?tt(e):n}function Nc(n){return!it(n,"__v_skip")&&Object.isExtensible(n)&&Sd(n,"__v_skip",!0),n}const mn=n=>ht(n)?fa(n):n,Fi=n=>ht(n)?yl(n):n;function xt(n){return n?n.__v_isRef===!0:!1}function We(n){return _m(n,!1)}function _m(n,e){return xt(n)?n:new vm(n,e)}class vm{constructor(e,t){this.dep=new Dc,this.__v_isRef=!0,this.__v_isShallow=!1,this._rawValue=t?e:tt(e),this._value=t?e:mn(e),this.__v_isShallow=t}get value(){return this.dep.track(),this._value}set value(e){const t=this._rawValue,i=this.__v_isShallow||sn(e)||Gn(e);e=i?e:tt(e),Zn(e,t)&&(this._rawValue=e,this._value=i?e:mn(e),this.dep.trigger())}}function bt(n){return xt(n)?n.value:n}const xm={get:(n,e,t)=>e==="__v_raw"?n:bt(Reflect.get(n,e,t)),set:(n,e,t,i)=>{const r=n[e];return xt(r)&&!xt(t)?(r.value=t,!0):Reflect.set(n,e,t,i)}};function Gd(n){return Vn(n)?n:new Proxy(n,xm)}function Mm(n){const e=ze(n)?new Array(n.length):{};for(const t in n)e[t]=Sm(n,t);return e}class ym{constructor(e,t,i){this._object=e,this._defaultValue=i,this.__v_isRef=!0,this._value=void 0,this._key=wn(t)?t:String(t),this._raw=tt(e);let r=!0,s=e;if(!ze(e)||wn(this._key)||!oa(this._key))do r=!da(s)||sn(s);while(r&&(s=s.__v_raw));this._shallow=r}get value(){let e=this._object[this._key];return this._shallow&&(e=bt(e)),this._value=e===void 0?this._defaultValue:e}set value(e){if(this._shallow&&xt(this._raw[this._key])){const t=this._object[this._key];if(xt(t)){t.value=e;return}}this._object[this._key]=e}get dep(){return em(this._raw,this._key)}}function Sm(n,e,t){return new ym(n,e,t)}class Em{constructor(e,t,i){this.fn=e,this.setter=t,this._value=void 0,this.dep=new Dc(this),this.__v_isRef=!0,this.deps=void 0,this.depsTail=void 0,this.flags=16,this.globalVersion=Ps-1,this.next=void 0,this.effect=this,this.__v_isReadonly=!t,this.isSSR=i}notify(){if(this.flags|=16,!(this.flags&8)&&gt!==this)return Pd(this,!0),!0}get value(){const e=this.dep.track();return Ud(this),e&&(e.version=this.dep.version),this._value}set value(e){this.setter&&this.setter(e)}}function bm(n,e,t=!1){let i,r;return qe(n)?i=n:(i=n.get,r=n.set),new Em(i,r,t)}const Zs={},zo=new WeakMap;let Yi;function Tm(n,e=!1,t=Yi){if(t){let i=zo.get(t);i||zo.set(t,i=[]),i.push(n)}}function wm(n,e,t=pt){const{immediate:i,deep:r,once:s,scheduler:o,augmentJob:a,call:l,onStop:c}=t,u=A=>r?A:sn(A)||r===!1||r===0?qn(A,1):qn(A);let f,h,m,_,g=!1,p=!1;if(xt(n)?(h=()=>n.value,g=sn(n)):Vn(n)?(h=()=>u(n),g=!0):ze(n)?(p=!0,g=n.some(A=>Vn(A)||sn(A)),h=()=>n.map(A=>{if(xt(A))return A.value;if(Vn(A))return u(A);if(qe(A))return l?l(A,2):A()})):qe(n)?e?h=l?()=>l(n,2):n:h=()=>{if(m){Qn();try{m()}finally{ei()}}const A=Yi;Yi=f;try{return l?l(n,3,[_]):n(_)}finally{Yi=A}}:h=Jn,e&&r){const A=h,C=r===!0?1/0:r;h=()=>qn(A(),p?C+1:C)}const d=Rc(),S=()=>{f.stop(),d&&d.active&&wc(d.effects,f)};let M=!1;if(s&&e){const A=e;e=(...C)=>{M=!0;try{return A(...C)}finally{S()}}}let y=p?new Array(n.length).fill(Zs):Zs;const R=A=>{if(!(M||!(f.flags&1)||!f.dirty&&!A))if(e){const C=f.run();if(A||r||g||(p?C.some((D,E)=>Zn(D,y[E])):Zn(C,y))){const D=Yi;Qn();try{m&&m(),Yi=f;const E=[C,y===Zs?void 0:p&&y[0]===Zs?[]:y,_];y=C,l?l(e,3,E):e(...E)}finally{Yi=D,ei()}}}else f.run()};return a&&a(R),f=new Rd(h),f.scheduler=o?()=>o(R,!1):R,_=A=>Tm(A,!1,f),m=f.onStop=()=>{const A=zo.get(f);if(A){if(l)l(A,4);else for(const C of A)C();zo.delete(f)}},c&&(f.onStop=()=>{m(),c()}),e?i?R(!0):y=f.run():o?o(R.bind(null,!0),!0):f.run(),S.pause=f.pause.bind(f),S.resume=f.resume.bind(f),S.stop=S,S}function qn(n,e=1/0,t){if(e<=0||!ht(n)||n.__v_skip||(t=t||new Map,(t.get(n)||0)>=e))return n;if(t.set(n,e),e--,xt(n))qn(n.value,e,t);else if(ze(n))if(Vn(n)&&!Gn(n)&&!sn(n)){const i=tt(n);Bt(i,"iterate",kr);for(let r=0;r<i.length;r++){const s=i[r];qn(xt(s)?s:mn(s),e,t)}}else for(let i=0;i<n.length;i++)qn(n[i],e,t);else if(Bo(n)||Di(n))n.forEach(i=>{qn(i,e,t)});else if(Md(n)){for(const r in n)qn(n[r],e,t);const i=tt(n);for(const r of Object.getOwnPropertySymbols(i))Object.prototype.propertyIsEnumerable.call(i,r)&&qn(n[r],e,t)}return n}/**
* @vue/runtime-core v3.5.47
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/function ks(n,e,t,i){try{return i?n(...i):n()}catch(r){ha(r,e,t)}}function Wn(n,e,t,i){if(qe(n)){const r=ks(n,e,t,i);return r&&vd(r)&&r.catch(s=>{ha(s,e,t,void 0,!0)}),r}if(ze(n)){const r=[];for(let s=0;s<n.length;s++)r.push(Wn(n[s],e,t,i));return r}}function ha(n,e,t,i=!0,r=!1){const s=e?e.vnode:null,{errorHandler:o,throwUnhandledErrorInProduction:a}=e&&e.appContext.config||pt;if(e){let l=e.parent;const c=e.proxy,u=`https://vuejs.org/error-reference/#runtime-${t}`;for(;l;){const f=l.ec;if(f&&!l.isUnmounted&&(!r||l.scope.active)){for(let h=0;h<f.length;h++)if(f[h](n,c,u)===!1)return}l=l.parent}if(o){Qn(),ks(o,null,10,[n,c,u]),ei();return}}Am(n,t,s,i,a)}function Am(n,e,t,i=!0,r=!1){if(r)throw n;console.error(n)}const Yt=[];let On=-1;const Yn=[];let Ri=null,Cr=0;const Wd=Promise.resolve();let Ho=null;function zr(n){const e=Ho||Wd;return n?e.then(this?n.bind(this):n):e}function Rm(n){let e=On+1,t=Yt.length;for(;e<t;){const i=e+t>>>1,r=Yt[i],s=Ls(r);s<n||s===n&&r.flags&2?e=i+1:t=i}return e}function Fc(n){if(!(n.flags&1)){const e=Ls(n),t=Yt[Yt.length-1];!t||!(n.flags&2)&&e>=Ls(t)?Yt.push(n):Yt.splice(Rm(e),0,n),n.flags|=1,$d()}}function $d(){Ho||(Ho=Wd.then(Yd))}function Cm(n){if(!ze(n))Ri&&n.id===-1?Ri.splice(Cr+1,0,n):n.flags&1||(Yn.push(n),n.flags|=1);else for(let e=0;e<n.length;e++)Yn.push(n[e]);$d()}function Xd(n,e,t,i=On+1){for(;i<Yt.length;i++){const r=Yt[i];if(r&&r.flags&2){if(n&&r.id!==n.uid||e!==void 0&&!(r.id>=e))continue;Yt.splice(i,1),i=n?i-1:On,r.flags&4&&(r.flags&=-2),r(),r.flags&4||(r.flags&=-2)}}}function qd(n,e,t=0){if(Yn.length){let i=Yn,r=0;if(e){i=[];for(let o=0;o<Yn.length;o++){const a=Yn[o];(a.i!==void 0?!a.i||a.i.uid<t:e.has(a))?Yn[r++]=a:i.push(a)}}const s=[...new Set(i)].sort((o,a)=>Ls(o)-Ls(a));if(Yn.length=r,Ri){for(let o=0;o<s.length;o++)Ri.push(s[o]);return}for(Ri=s,Cr=0;Cr<Ri.length;Cr++){const o=Ri[Cr];o.flags&4&&(o.flags&=-2),o.flags&8||o(),o.flags&=-2}Ri=null,Cr=0}}let Ia=!1;function Pm(n,e){if(Ia){n();return}const t=e===void 0?void 0:new Set(Yn);n(),Ia=!0;try{Xd(void 0,e),qd(void 0,t,e)}finally{Ia=!1}}const Ls=n=>n.id==null?n.flags&2?-1:1/0:n.id;function Yd(n){try{for(On=0;On<Yt.length;On++){const e=Yt[On];e&&!(e.flags&8)&&(e.flags&4&&(e.flags&=-2),ks(e,e.i,e.i?15:14),e.flags&4||(e.flags&=-2))}}finally{for(;On<Yt.length;On++){const e=Yt[On];e&&(e.flags&=-2)}On=-1,Yt.length=0,qd(),Ho=null,(Yt.length||Yn.length)&&Yd()}}let En=null,Kd=null;function Vo(n){const e=En;return En=n,Kd=n&&n.type.__scopeId||null,e}function Lm(n,e=En,t){if(!e||n._n)return n;const i=(...r)=>{i._d&&Bu(-1);const s=Vo(e),o=or.length;let a;try{a=n(...r)}finally{for(let l=or.length;l>o;l--)vh();Vo(s),i._d&&Bu(1)}return a};return i._n=!0,i._c=!0,i._d=!0,i}function Dm(n,e){if(En===null)return n;const t=va(En),i=n.dirs||(n.dirs=[]);for(let r=0;r<e.length;r++){let[s,o,a,l=pt]=e[r];s&&(qe(s)&&(s={mounted:s,updated:s}),s.deep&&qn(o),i.push({dir:s,instance:t,value:o,oldValue:void 0,arg:a,modifiers:l}))}return n}function zi(n,e,t,i){let r=n;if(i==="beforeMount")n._mount=n;else if(i==="beforeUpdate"){const a=e&&e._mount;a&&(a._latest=n,n._mount=a)}else if(i==="mounted"){const a=n._latest;n._mount=n._latest=void 0,a&&(r=a,a._mount=void 0)}const s=r.dirs,o=e&&e.dirs;for(let a=0;a<s.length;a++){let l=s[a];o?l.oldValue=o[a].value:i==="mounted"&&l.oldValue!==void 0&&(l=Lt({},l,{oldValue:void 0}));let c=l.dir[i];c&&(Qn(),Wn(c,t,8,[n.el,l,r,e]),ei())}}function Um(n,e){if(Kt){let t=Kt.provides;const i=Kt.parent&&Kt.parent.provides;i===t&&(t=Kt.provides=Object.create(i)),t[n]=e}}function Ss(n,e,t=!1){const i=Sh();if(i||sr){let r=sr?sr._context.provides:i?i.parent==null||i.ce?i.vnode.appContext&&i.vnode.appContext.provides:i.parent.provides:void 0;if(r&&n in r)return r[n];if(arguments.length>1)return t&&qe(e)?e.call(i&&i.proxy):e}}function Im(){return!!(Sh()||sr)}const Nm=Symbol.for("v-scx"),Fm=()=>Ss(Nm);function Zt(n,e,t){return jd(n,e,t)}function jd(n,e,t=pt){const{immediate:i,deep:r,flush:s,once:o}=t,a=Lt({},t),l=e&&i||!e&&s!=="post";let c;if(Ns){if(s==="sync"){const _=Fm();c=_.__watcherHandles||(_.__watcherHandles=[])}else if(!l){const _=()=>{};return _.stop=Jn,_.resume=Jn,_.pause=Jn,_}}let u=Kt,f;if(u&&Rc()!==u.scope)if(u.scope.active){const _=u.scope.run(()=>new Ac);_.run(()=>Ad(()=>Promise.resolve().then(()=>{u=null,f&&(f.i=null)}))),a.onStop=()=>_.stop()}else u=null;a.call=(_,g,p)=>Wn(_,u,g,p);let h=!1;s==="post"?a.scheduler=_=>{_.i=u,Gt(_,u&&u.suspense)}:s!=="sync"&&(h=!0,a.scheduler=(_,g)=>{g?_():Fc(_)}),a.augmentJob=_=>{f=_,e&&(_.flags|=4),h&&(_.flags|=2,u&&(_.id=u.uid,_.i=u))};const m=wm(n,e,a);return Ns&&(c?c.push(m):l&&m()),m}function Om(n,e,t){const i=this.proxy,r=vt(n)?n.includes(".")?Zd(i,n):()=>i[n]:n.bind(i,i);let s;qe(e)?s=e:(s=e.handler,t=e);const o=zs(this),a=jd(r,s.bind(i),t);return o(),a}function Zd(n,e){const t=e.split(".");return()=>{let i=n;for(let r=0;r<t.length&&i;r++)i=i[t[r]];return i}}const wi=new WeakMap,Jd=Symbol("_vte"),pa=n=>n.__isTeleport,Ji=n=>n&&(n.disabled||n.disabled===""),Bm=n=>n&&(n.defer||n.defer===""),wu=n=>typeof SVGElement!="undefined"&&n instanceof SVGElement,Au=n=>typeof MathMLElement=="function"&&n instanceof MathMLElement,Sl=(n,e)=>{const t=n&&n.to;return vt(t)?e?e(t):null:t},km={name:"Teleport",__isTeleport:!0,process(n,e,t,i,r,s,o,a,l,c){const{mc:u,pc:f,pbc:h,o:{insert:m,querySelector:_,createText:g,createComment:p,parentNode:d}}=c,S=Ji(e.props);let{dynamicChildren:M}=e;const y=(C,D,E)=>{C.shapeFlag&16&&u(C.children,D,E,r,s,o,a,l)},R=(C=e)=>{const D=Ji(C.props),E=C.target=Sl(C.props,_),x=El(E,C,g,m);E&&(o!=="svg"&&wu(E)?o="svg":o!=="mathml"&&Au(E)&&(o="mathml"),r&&r.isCE&&(r.ce._teleportTargets||(r.ce._teleportTargets=new Set)).add(E),D||(y(C,E,x),ms(C,!1)))},A=C=>{const D=()=>{if(wi.get(C)===D){if(wi.delete(C),Ji(C.props)){const E=d(C.el)||t;y(C,E,C.anchor),ms(C,!0)}R(C)}};wi.set(C,D),Gt(D,s)};if(n==null){const C=e.el=g(""),D=e.anchor=g("");if(m(C,t,i),m(D,t,i),Bm(e.props)||s&&s.pendingBranch){A(e);return}S&&(y(e,t,D),ms(e,!0)),R()}else{e.el=n.el;const C=e.anchor=n.anchor,D=wi.get(n);if(D){D.flags|=8,wi.delete(n),A(e);return}e.targetStart=n.targetStart;const E=e.target=n.target,x=e.targetAnchor=n.targetAnchor,L=Ji(n.props),U=L?t:E,I=L?C:x;if(o==="svg"||wu(E)?o="svg":(o==="mathml"||Au(E))&&(o="mathml"),M?(h(n.dynamicChildren,M,U,r,s,o,a),zc(n,e,!0)):l||f(n,e,U,I,r,s,o,a,!1),S)L?e.props&&n.props&&e.props.to!==n.props.to&&(e.props.to=n.props.to):Js(e,t,C,c,1);else if((e.props&&e.props.to)!==(n.props&&n.props.to)){const z=Sl(e.props,_);z&&(e.target=z,Js(e,z,null,c,0))}else L&&Js(e,E,x,c,1);ms(e,S)}},remove(n,e,t,{um:i,o:{remove:r}},s){const{shapeFlag:o,children:a,anchor:l,targetStart:c,targetAnchor:u,target:f,props:h}=n,m=Ji(h),_=s||!m,g=wi.get(n);if(g&&(g.flags|=8,wi.delete(n)),f&&(r(c),r(u)),s&&r(l),!g&&(m||f)&&o&16)for(let p=0;p<a.length;p++){const d=a[p];i(d,e,t,_,!!d.dynamicChildren)}},move:Js,hydrate:zm};function Js(n,e,t,{o:{insert:i},m:r},s=2){s===0&&(n.targetStart&&i(n.targetStart,e,t),i(n.targetAnchor,e,t),t=n.targetAnchor);const{el:o,anchor:a,shapeFlag:l,children:c,props:u}=n,f=s===2;if(f&&i(o,e,t),!wi.has(n)&&(!f||Ji(u))&&l&16)for(let h=0;h<c.length;h++)r(c[h],e,t,2);f&&i(a,e,t)}function zm(n,e,t,i,r,s,{o:{nextSibling:o,parentNode:a,querySelector:l,insert:c,createText:u}},f){function h(p,d){let S=d;for(;S;){if(S&&S.nodeType===8){if(S.data==="teleport start anchor")e.targetStart=S;else if(S.data==="teleport anchor"){e.targetAnchor=S,p._lpa=e.targetAnchor&&o(e.targetAnchor);break}}S=o(S)}}function m(p,d){d.anchor=f(o(p),d,a(p),t,i,r,s)}const _=e.target=Sl(e.props,l),g=Ji(e.props);if(_){const p=_._lpa||_.firstChild;if(e.shapeFlag&16)if(g)h(_,p),m(n,e),e.targetAnchor||El(_,e,u,c,a(n)===_?n:null);else{e.anchor=o(n),h(_,p);const d=!!e.targetAnchor;d||El(_,e,u,c),f(d?p&&o(p):null,e,_,t,i,r,s,e.targetAnchor)}ms(e,g)}else g&&e.shapeFlag&16&&(m(n,e),e.targetStart=n,e.targetAnchor=o(n));return e.anchor&&o(e.anchor)}const ma=km;function ms(n,e){const t=n.ctx;t&&t.ut&&(e?t.ut(n.el,n.anchor):t.ut(n.targetStart,n.targetAnchor))}function El(n,e,t,i,r=null){const s=e.targetStart=t(""),o=e.targetAnchor=t("");return s[Jd]=o,n&&(i(s,n,r),i(o,n,r)),o}const Na=Symbol("_leaveCb");function Hm(n){let e=n[0];if(n.length>1){for(const t of n)if(t.type!==$n){e=t;break}}return e}function Qd(n){if(!Oc(n))return pa(n.type)&&n.children?Hm(n.children):n;if(n.component)return n.component.subTree;const{shapeFlag:e,children:t}=n;if(t){if(e&16)return t[0];if(e&32&&qe(t.default))return t.default()}}function Es(n,e){if(n.shapeFlag&6&&n.component){n.transition=e;const t=n.component.subTree;Es(pa(t.type)&&Qd(t)||t,e)}else if(n.shapeFlag&128){const t=n.suspense;if(t){const i=t.isHydrating?t.pendingBranch:t.activeBranch;i&&Es(i,e.clone(i))}else n.ssContent.transition=e.clone(n.ssContent),n.ssFallback.transition=e.clone(n.ssFallback)}else if(n.transition=e,n.type===ft&&ze(n.children)){const t=oh(n.children,!1);t&&Es(t,e)}}function bl(n){if(n.component)return bl(n.component.subTree);if(n.type===ft){const e=ze(n.children)&&oh(n.children,!1);return e?bl(e):void 0}if(n.type!==$n)return n}function It(n,e){return qe(n)?Lt({name:n.name},e,{setup:n}):n}function eh(n){n.ids=[n.ids[0]+n.ids[2]+++"-",0,0]}function Ru(n,e){let t;return!!((t=Object.getOwnPropertyDescriptor(n,e))&&!t.configurable)}const Go=new WeakMap;function bs(n,e,t,i,r=!1){if(ze(n)){n.forEach((g,p)=>bs(g,e&&(ze(e)?e[p]:e),t,i,r));return}if(Ts(i)&&!r){i.shapeFlag&512&&i.type.__asyncResolved&&i.component.subTree.component&&bs(n,e,t,i.component.subTree);return}const s=i.shapeFlag&4?va(i.component):i.el,o=r?null:s,{i:a,r:l}=n,c=e&&e.r,u=a.refs===pt?a.refs={}:a.refs,f=a.setupState,h=tt(f),m=f===pt?_d:g=>Ru(u,g)?!1:it(h,g),_=(g,p)=>!(p&&Ru(u,p));if(c!=null&&c!==l){if(Cu(e),vt(c))u[c]=null,m(c)&&(f[c]=null);else if(xt(c)){const g=e;_(c,g.k)&&(c.value=null),g.k&&(u[g.k]=null)}}if(qe(l))ks(l,a,12,[o,u]);else{const g=vt(l),p=xt(l);if(g||p){const d=()=>{if(n.f){const S=g?m(l)?f[l]:u[l]:_()||!n.k?l.value:u[n.k];if(r)ze(S)&&wc(S,s);else if(ze(S))S.includes(s)||S.push(s);else if(g)u[l]=[s],m(l)&&(f[l]=u[l]);else{const M=[s];_(l,n.k)&&(l.value=M),n.k&&(u[n.k]=M)}}else g?(u[l]=o,m(l)&&(f[l]=o)):p&&(_(l,n.k)&&(l.value=o),n.k&&(u[n.k]=o))};if(o){const S=()=>{d(),Go.delete(n)};S.id=-1,Go.set(n,S),Gt(S,t)}else Cu(n),d()}}}function Cu(n){const e=Go.get(n);e&&(e.flags|=8,Go.delete(n))}la().requestIdleCallback;la().cancelIdleCallback;const Ts=n=>!!n.type.__asyncLoader,Oc=n=>n.type.__isKeepAlive;function Vm(n,e){th(n,"a",e)}function Gm(n,e){th(n,"da",e)}function th(n,e,t=Kt){const i=n.__wdc||(n.__wdc=()=>{let r=t;for(;r;){if(r.isDeactivated)return;r=r.parent}return n()});if(Ds(e,i,t),t){let r=t.parent;for(;r&&r.parent;)Oc(r.parent.vnode)&&Wm(i,e,t,r),r=r.parent}}function Wm(n,e,t,i){const r=Ds(e,n,i,!0),s=Ds("um",()=>wc(i[e],r),t);s.flags=16}function Ds(n,e,t=Kt,i=!1){if(t){const r=t[n]||(t[n]=[]),s=e.__weh||(e.__weh=(...o)=>{Qn();const a=zs(t),l=Wn(e,t,n,o);return a(),ei(),l});return i?r.unshift(s):r.push(s),s}}const xi=n=>(e,t=Kt)=>{(!Ns||n==="sp")&&Ds(n,(...i)=>e(...i),t)},$m=xi("bm"),Cn=xi("m"),Xm=xi("bu"),qm=xi("u"),Pn=xi("bum"),Ym=xi("um"),Km=xi("sp"),jm=xi("rtg"),Zm=xi("rtc");function Jm(n,e=Kt){Ds("ec",n,e)}const Qm=Symbol.for("v-ndc");function on(n,e,t,i){let r;const s=t,o=ze(n);if(o||vt(n)){const a=o&&Vn(n);let l=!1,c=!1;a&&(l=!sn(n),c=Gn(n),n=ua(n)),r=new Array(n.length);for(let u=0,f=n.length;u<f;u++)r[u]=e(l?c?Fi(mn(n[u])):mn(n[u]):n[u],u,void 0,s)}else if(typeof n=="number")if(!Number.isInteger(n)||n<0)r=[];else{r=new Array(n);for(let a=0;a<n;a++)r[a]=e(a+1,a,void 0,s)}else if(ht(n))if(n[Symbol.iterator])r=Array.from(n,(a,l)=>e(a,l,void 0,s));else{const a=Object.keys(n);r=new Array(a.length);for(let l=0,c=a.length;l<c;l++){const u=a[l];r[l]=e(n[u],u,l,s)}}else r=[];return r}const Tl=n=>n?Eh(n)?va(n):Tl(n.parent):null,ws=Lt(Object.create(null),{$:n=>n,$el:n=>n.vnode.el,$data:n=>n.data,$props:n=>n.props,$attrs:n=>n.attrs,$slots:n=>n.slots,$refs:n=>n.refs,$parent:n=>Tl(n.parent),$root:n=>Tl(n.root),$host:n=>n.ce,$emit:n=>n.emit,$options:n=>ih(n),$forceUpdate:n=>n.f||(n.f=()=>{Fc(n.update)}),$nextTick:n=>n.n||(n.n=zr.bind(n.proxy)),$watch:n=>Om.bind(n)}),Fa=(n,e)=>n!==pt&&!n.__isScriptSetup&&it(n,e),eg={get({_:n},e){if(e==="__v_skip")return!0;const{ctx:t,setupState:i,data:r,props:s,accessCache:o,type:a,appContext:l}=n;if(e[0]!=="$"){const h=o[e];if(h!==void 0)switch(h){case 1:return i[e];case 2:return r[e];case 4:return t[e];case 3:return s[e]}else{if(Fa(i,e))return o[e]=1,i[e];if(r!==pt&&it(r,e))return o[e]=2,r[e];if(it(s,e))return o[e]=3,s[e];if(t!==pt&&it(t,e))return o[e]=4,t[e];wl&&(o[e]=0)}}const c=ws[e];let u,f;if(c)return e==="$attrs"&&Bt(n.attrs,"get",""),c(n);if((u=a.__cssModules)&&(u=u[e]))return u;if(t!==pt&&it(t,e))return o[e]=4,t[e];if(f=l.config.globalProperties,it(f,e))return f[e]},set({_:n},e,t){const{data:i,setupState:r,ctx:s}=n;return Fa(r,e)?(r[e]=t,!0):i!==pt&&it(i,e)?(i[e]=t,!0):it(n.props,e)||e[0]==="$"&&e.slice(1)in n?!1:(s[e]=t,!0)},has({_:{data:n,setupState:e,accessCache:t,ctx:i,appContext:r,props:s,type:o}},a){let l;return!!(t[a]||n!==pt&&a[0]!=="$"&&it(n,a)||Fa(e,a)||it(s,a)||it(i,a)||it(ws,a)||it(r.config.globalProperties,a)||(l=o.__cssModules)&&l[a])},defineProperty(n,e,t){return t.get!=null?n._.accessCache[e]=0:it(t,"value")&&this.set(n,e,t.value,null),Reflect.defineProperty(n,e,t)}};function Pu(n){return ze(n)?n.reduce((e,t)=>(e[t]=null,e),{}):n}let wl=!0;function tg(n){const e=ih(n),t=n.proxy,i=n.ctx;wl=!1,e.beforeCreate&&Lu(e.beforeCreate,n,"bc");const{data:r,computed:s,methods:o,watch:a,provide:l,inject:c,created:u,beforeMount:f,mounted:h,beforeUpdate:m,updated:_,activated:g,deactivated:p,beforeDestroy:d,beforeUnmount:S,destroyed:M,unmounted:y,render:R,renderTracked:A,renderTriggered:C,errorCaptured:D,serverPrefetch:E,expose:x,inheritAttrs:L,components:U,directives:I,filters:z}=e;if(c&&ng(c,i,null),o)for(const F in o){const B=o[F];qe(B)&&(i[F]=B.bind(t))}if(r){const F=r.call(t,t);ht(F)&&(n.data=fa(F))}if(wl=!0,s)for(const F in s){const B=s[F],le=qe(B)?B.bind(t,t):qe(B.get)?B.get.bind(t,t):Jn,ce=!qe(B)&&qe(B.set)?B.set.bind(t):Jn,he=ke({get:le,set:ce});Object.defineProperty(i,F,{enumerable:!0,configurable:!0,get:()=>he.value,set:Le=>he.value=Le})}if(a)for(const F in a)nh(a[F],i,t,F);if(l){const F=qe(l)?l.call(t):l;Reflect.ownKeys(F).forEach(B=>{Um(B,F[B])})}u&&Lu(u,n,"c");function H(F,B){ze(B)?B.forEach(le=>F(le.bind(t))):B&&F(B.bind(t))}if(H($m,f),H(Cn,h),H(Xm,m),H(qm,_),H(Vm,g),H(Gm,p),H(Jm,D),H(Zm,A),H(jm,C),H(Pn,S),H(Ym,y),H(Km,E),ze(x))if(x.length){const F=n.exposed||(n.exposed={});x.forEach(B=>{Object.defineProperty(F,B,{get:()=>t[B],set:le=>t[B]=le,enumerable:!0})})}else n.exposed||(n.exposed={});R&&n.render===Jn&&(n.render=R),L!=null&&(n.inheritAttrs=L),U&&(n.components=U),I&&(n.directives=I),E&&eh(n)}function ng(n,e,t=Jn){ze(n)&&(n=Al(n));for(const i in n){const r=n[i];let s;ht(r)?"default"in r?s=Ss(r.from||i,r.default,!0):s=Ss(r.from||i):s=Ss(r),xt(s)?Object.defineProperty(e,i,{enumerable:!0,configurable:!0,get:()=>s.value,set:o=>s.value=o}):e[i]=s}}function Lu(n,e,t){Wn(ze(n)?n.map(i=>i.bind(e.proxy)):n.bind(e.proxy),e,t)}function nh(n,e,t,i){let r=i.includes(".")?Zd(t,i):()=>t[i];if(vt(n)){const s=e[n];qe(s)&&Zt(r,s)}else if(qe(n))Zt(r,n.bind(t));else if(ht(n))if(ze(n))n.forEach(s=>nh(s,e,t,i));else{const s=qe(n.handler)?n.handler.bind(t):e[n.handler];qe(s)&&Zt(r,s,n)}}function ih(n){const e=n.type,{mixins:t,extends:i}=e,{mixins:r,optionsCache:s,config:{optionMergeStrategies:o}}=n.appContext,a=s.get(e);let l;return a?l=a:!r.length&&!t&&!i?l=e:(l={},r.length&&r.forEach(c=>Wo(l,c,o,!0)),Wo(l,e,o)),ht(e)&&s.set(e,l),l}function Wo(n,e,t,i=!1){const{mixins:r,extends:s}=e;s&&Wo(n,s,t,!0),r&&r.forEach(o=>Wo(n,o,t,!0));for(const o in e)if(!(i&&o==="expose")){const a=ig[o]||t&&t[o];n[o]=a?a(n[o],e[o]):e[o]}return n}const ig={data:Du,props:Uu,emits:Uu,methods:gs,computed:gs,beforeCreate:Xt,created:Xt,beforeMount:Xt,mounted:Xt,beforeUpdate:Xt,updated:Xt,beforeDestroy:Xt,beforeUnmount:Xt,destroyed:Xt,unmounted:Xt,activated:Xt,deactivated:Xt,errorCaptured:Xt,serverPrefetch:Xt,components:gs,directives:gs,watch:sg,provide:Du,inject:rg};function Du(n,e){return e?n?function(){return Lt(qe(n)?n.call(this,this):n,qe(e)?e.call(this,this):e)}:e:n}function rg(n,e){return gs(Al(n),Al(e))}function Al(n){if(ze(n)){const e={};for(let t=0;t<n.length;t++)e[n[t]]=n[t];return e}return n}function Xt(n,e){return n?[...new Set([].concat(n,e))]:e}function gs(n,e){return n?Lt(Object.create(null),n,e):e}function Uu(n,e){return n?ze(n)&&ze(e)?[...new Set([...n,...e])]:Lt(Object.create(null),Pu(n),Pu(e!=null?e:{})):e}function sg(n,e){if(!n)return e;if(!e)return n;const t=Lt(Object.create(null),n);for(const i in e)t[i]=Xt(n[i],e[i]);return t}function rh(){return{app:null,config:{isNativeTag:_d,performance:!1,globalProperties:{},optionMergeStrategies:{},errorHandler:void 0,warnHandler:void 0,compilerOptions:{}},mixins:[],components:{},directives:{},provides:Object.create(null),optionsCache:new WeakMap,propsCache:new WeakMap,emitsCache:new WeakMap}}let og=0;function ag(n,e){return function(i,r=null){qe(i)||(i=Lt({},i)),r!=null&&!ht(r)&&(r=null);const s=rh(),o=new WeakSet,a=[];let l=!1;const c=s.app={_uid:og++,_component:i,_props:r,_container:null,_context:s,_instance:null,version:Bg,get config(){return s.config},set config(u){},use(u,...f){return o.has(u)||(u&&qe(u.install)?(o.add(u),u.install(c,...f)):qe(u)&&(o.add(u),u(c,...f))),c},mixin(u){return s.mixins.includes(u)||s.mixins.push(u),c},component(u,f){return f?(s.components[u]=f,c):s.components[u]},directive(u,f){return f?(s.directives[u]=f,c):s.directives[u]},mount(u,f,h){if(!l){const m=c._ceVNode||Et(i,r);return m.appContext=s,h===!0?h="svg":h===!1&&(h=void 0),n(m,u,h),l=!0,c._container=u,u.__vue_app__=c,va(m.component)}},onUnmount(u){a.push(u)},unmount(){l&&(Wn(a,c._instance,16),n(null,c._container),delete c._container.__vue_app__)},provide(u,f){return s.provides[u]=f,c},runWithContext(u){const f=sr;sr=c;try{return u()}finally{sr=f}}};return c}}let sr=null;const lg=(n,e)=>e==="modelValue"||e==="model-value"?n.modelModifiers:n[`${e}Modifiers`]||n[`${zn(e)}Modifiers`]||n[`${ur(e)}Modifiers`];function cg(n,e,...t){if(n.isUnmounted)return;const i=n.vnode.props||pt;let r=t;const s=e.startsWith("update:"),o=s&&lg(i,e.slice(7));o&&(o.trim&&(r=t.map(u=>vt(u)?u.trim():u)),o.number&&(r=r.map(Gp)));let a,l=i[a=Ra(e)]||i[a=Ra(zn(e))];!l&&s&&(l=i[a=Ra(ur(e))]),l&&Wn(l,n,6,r);const c=i[a+"Once"];if(c){if(!n.emitted)n.emitted={};else if(n.emitted[a])return;n.emitted[a]=!0,Wn(c,n,6,r)}}const ug=new WeakMap;function sh(n,e,t=!1){const i=t?ug:e.emitsCache,r=i.get(n);if(r!==void 0)return r;const s=n.emits;let o={},a=!1;if(!qe(n)){const l=c=>{const u=sh(c,e,!0);u&&(a=!0,Lt(o,u))};!t&&e.mixins.length&&e.mixins.forEach(l),n.extends&&l(n.extends),n.mixins&&n.mixins.forEach(l)}return!s&&!a?(ht(n)&&i.set(n,null),null):(ze(s)?s.forEach(l=>o[l]=null):Lt(o,s),ht(n)&&i.set(n,o),o)}function ga(n,e){return!n||!ra(e)?!1:(e=e.slice(2),e=e==="Once"?e:e.replace(/Once$/,""),it(n,e[0].toLowerCase()+e.slice(1))||it(n,ur(e))||it(n,e))}function Iu(n){const{type:e,vnode:t,proxy:i,withProxy:r,propsOptions:[s],slots:o,attrs:a,emit:l,render:c,renderCache:u,props:f,data:h,setupState:m,ctx:_,inheritAttrs:g}=n,p=Vo(n);let d,S;try{if(t.shapeFlag&4){const y=r||i,R=y;d=Kn(c.call(R,y,u,f,m,h,_)),S=a}else{const y=e;d=Kn(y.length>1?y(f,{attrs:a,slots:o,emit:l}):y(f,null)),S=e.props?a:fg(a)}}catch(y){or.length=0,ha(y,n,1),d=Et($n)}let M=d;if(S&&g!==!1){const y=Object.keys(S),{shapeFlag:R}=M;y.length&&R&7&&(s&&y.some(sa)&&(S=dg(S,s)),M=Hr(M,S,!1,!0))}if(t.dirs&&(M=Hr(M,null,!1,!0),M.dirs=M.dirs?M.dirs.concat(t.dirs):t.dirs),t.transition){const y=pa(M.type)&&Qd(M)||M;Es(y,t.transition)}return d=M,Vo(p),d}function oh(n,e=!0){let t;for(let i=0;i<n.length;i++){const r=n[i];if(Hc(r)){if(r.type!==$n||r.children==="v-if"){if(t)return;t=r}}else return}return t}const fg=n=>{let e;for(const t in n)(t==="class"||t==="style"||ra(t))&&((e||(e={}))[t]=n[t]);return e},dg=(n,e)=>{const t={};for(const i in n)(!sa(i)||!(i.slice(9)in e))&&(t[i]=n[i]);return t};function hg(n,e,t){const{props:i,children:r,component:s}=n,{props:o,children:a,patchFlag:l}=e,c=s.emitsOptions;if(e.dirs||e.transition)return!0;if(t&&l>=0){if(l&1024)return!0;if(l&16)return i?Nu(i,o,c):!!o;if(l&8){const u=e.dynamicProps;for(let f=0;f<u.length;f++){const h=u[f];if(ah(o,i,h)&&!ga(c,h))return!0}}}else return(r||a)&&(!a||!a.$stable)?!0:i===o?!1:i?o?Nu(i,o,c):!0:!!o;return!1}function Nu(n,e,t){const i=Object.keys(e);if(i.length!==Object.keys(n).length)return!0;for(let r=0;r<i.length;r++){const s=i[r];if(!it(n,s)||ah(e,n,s)&&!ga(t,s))return!0}return!1}function ah(n,e,t){const i=n[t],r=e[t];return t==="style"&&ht(i)&&ht(r)?!ca(i,r):i!==r}function pg({vnode:n,parent:e,suspense:t},i){for(;e;){const r=e.subTree;if(r.suspense&&r.suspense.activeBranch===n&&(r.suspense.vnode.el=r.el=i,n=r),r===n)(n=e.vnode).el=i,e=e.parent;else break}t&&t.activeBranch===n&&(t.vnode.el=i)}const lh={},ch=()=>Object.create(lh),uh=n=>Object.getPrototypeOf(n)===lh;function mg(n,e,t,i=!1){const r={},s=ch();n.propsDefaults=Object.create(null),fh(n,e,r,s);for(const o in n.propsOptions[0])o in r||(r[o]=void 0);t?n.props=i?r:gm(r):n.type.props?n.props=r:n.props=s,n.attrs=s}function gg(n,e,t,i){const{props:r,attrs:s,vnode:{patchFlag:o}}=n,a=tt(r),[l]=n.propsOptions;let c=!1;if((i||o>0)&&!(o&16)){if(o&8){const u=n.vnode.dynamicProps;for(let f=0;f<u.length;f++){let h=u[f];if(ga(n.emitsOptions,h))continue;const m=e[h];if(l)if(it(s,h))m!==s[h]&&(s[h]=m,c=!0);else{const _=zn(h);r[_]=Rl(l,a,_,m,n,!1)}else m!==s[h]&&(s[h]=m,c=!0)}}}else{fh(n,e,r,s)&&(c=!0);let u;for(const f in a)(!e||!it(e,f)&&((u=ur(f))===f||!it(e,u)))&&(l?t&&(t[f]!==void 0||t[u]!==void 0)&&(r[f]=Rl(l,a,f,void 0,n,!0)):delete r[f]);if(s!==a)for(const f in s)(!e||!it(e,f))&&(delete s[f],c=!0)}c&&hi(n.attrs,"set","")}function fh(n,e,t,i){const[r,s]=n.propsOptions;let o=!1,a;if(e)for(let l in e){if(xs(l))continue;const c=e[l];let u;r&&it(r,u=zn(l))?!s||!s.includes(u)?t[u]=c:(a||(a={}))[u]=c:ga(n.emitsOptions,l)||(!(l in i)||c!==i[l])&&(i[l]=c,o=!0)}if(s){const l=tt(t),c=a||pt;for(let u=0;u<s.length;u++){const f=s[u];t[f]=Rl(r,l,f,c[f],n,!it(c,f))}}return o}function Rl(n,e,t,i,r,s){const o=n[t];if(o!=null){const a=it(o,"default");if(a&&i===void 0){const l=o.default;if(o.type!==Function&&!o.skipFactory&&qe(l)){const{propsDefaults:c}=r;if(t in c)i=c[t];else{const u=zs(r);i=c[t]=l.call(null,e),u()}}else i=l;r.ce&&r.ce._setProp(t,i)}o[0]&&(s&&!a?i=!1:o[1]&&(i===""||i===ur(t))&&(i=!0))}return i}const _g=new WeakMap;function dh(n,e,t=!1){const i=t?_g:e.propsCache,r=i.get(n);if(r)return r;const s=n.props,o={},a=[];let l=!1;if(!qe(n)){const u=f=>{l=!0;const[h,m]=dh(f,e,!0);Lt(o,h),m&&a.push(...m)};!t&&e.mixins.length&&e.mixins.forEach(u),n.extends&&u(n.extends),n.mixins&&n.mixins.forEach(u)}if(!s&&!l)return ht(n)&&i.set(n,tr),tr;if(ze(s))for(let u=0;u<s.length;u++){const f=zn(s[u]);Fu(f)&&(o[f]=pt)}else if(s)for(const u in s){const f=zn(u);if(Fu(f)){const h=s[u],m=o[f]=ze(h)||qe(h)?{type:h}:Lt({},h),_=m.type;let g=!1,p=!0;if(ze(_))for(let d=0;d<_.length;++d){const S=_[d],M=qe(S)&&S.name;if(M==="Boolean"){g=!0;break}else M==="String"&&(p=!1)}else g=qe(_)&&_.name==="Boolean";m[0]=g,m[1]=p,(g||it(m,"default"))&&a.push(f)}}const c=[o,a];return ht(n)&&i.set(n,c),c}function Fu(n){return n[0]!=="$"&&!xs(n)}const Bc=n=>n==="_"||n==="_ctx"||n==="$stable",kc=n=>ze(n)?n.map(Kn):[Kn(n)],vg=(n,e,t)=>{if(e._n)return e;const i=Lm((...r)=>kc(e(...r)),t);return i._c=!1,i},hh=(n,e,t)=>{const i=n._ctx;for(const r in n){if(Bc(r))continue;const s=n[r];if(qe(s))e[r]=vg(r,s,i);else if(s!=null){const o=kc(s);e[r]=()=>o}}},ph=(n,e)=>{const t=kc(e);n.slots.default=()=>t},mh=(n,e,t)=>{for(const i in e)(t||!Bc(i))&&(n[i]=e[i])},xg=(n,e,t)=>{const i=n.slots=ch();if(n.vnode.shapeFlag&32){const r=e._;r?(mh(i,e,t),t&&Sd(i,"_",r,!0)):hh(e,i)}else e&&ph(n,e)},Mg=(n,e,t)=>{const{vnode:i,slots:r}=n;let s=!0,o=pt;if(i.shapeFlag&32){const a=e._;a?t&&a===1?s=!1:mh(r,e,t):(s=!e.$stable,hh(e,r)),o=e}else e&&(ph(n,e),o={default:1});if(s)for(const a in r)!Bc(a)&&o[a]==null&&delete r[a]},Gt=wg;function yg(n){return Sg(n)}function Sg(n,e){const t=la();t.__VUE__=!0;const{insert:i,remove:r,patchProp:s,createElement:o,createText:a,createComment:l,setText:c,setElementText:u,parentNode:f,nextSibling:h,setScopeId:m=Jn,insertStaticContent:_}=n,g=(P,O,X,w=null,oe=null,Q=null,ue=void 0,ne=null,fe=!!O.dynamicChildren)=>{if(P===O)return;P&&!os(P,O)&&(w=se(P),Le(P,oe,Q,!0),P=null),O.patchFlag===-2&&(fe=!1,O.dynamicChildren=null),O.dynamicChildren&&P&&P.dynamicChildren&&P.dynamicChildren.hasOnce&&(O.dynamicChildren===tr&&(O.dynamicChildren=[]),O.dynamicChildren.hasOnce=!0);const{type:q,ref:T,shapeFlag:v}=O;switch(q){case _a:p(P,O,X,w);break;case $n:d(P,O,X,w);break;case Co:P==null&&S(O,X,w,ue);break;case ft:U(P,O,X,w,oe,Q,ue,ne,fe);break;default:v&1?R(P,O,X,w,oe,Q,ue,ne,fe):v&6?I(P,O,X,w,oe,Q,ue,ne,fe):(v&64||v&128)&&q.process(P,O,X,w,oe,Q,ue,ne,fe,Ue)}T!=null&&oe?bs(T,P&&P.ref,Q,O||P,!O):T==null&&P&&P.ref!=null&&bs(P.ref,null,Q,P,!0)},p=(P,O,X,w)=>{if(P==null)i(O.el=a(O.children),X,w);else{const oe=O.el=P.el;O.children!==P.children&&c(oe,O.children)}},d=(P,O,X,w)=>{P==null?i(O.el=l(O.children||""),X,w):O.el=P.el},S=(P,O,X,w)=>{[P.el,P.anchor]=_(P.children,O,X,w,P.el,P.anchor)},M=({el:P,anchor:O},X,w)=>{let oe;for(;P&&P!==O;)oe=h(P),i(P,X,w),P=oe;i(O,X,w)},y=({el:P,anchor:O})=>{let X;for(;P&&P!==O;)X=h(P),r(P),P=X;r(O)},R=(P,O,X,w,oe,Q,ue,ne,fe)=>{if(O.type==="svg"?ue="svg":O.type==="math"&&(ue="mathml"),P==null)A(O,X,w,oe,Q,ue,ne,fe);else{const q=P.el&&P.el._isVueCE?P.el:null;try{q&&q._beginPatch(),E(P,O,oe,Q,ue,ne,fe)}finally{q&&q._endPatch()}}},A=(P,O,X,w,oe,Q,ue,ne)=>{let fe,q;const{props:T,shapeFlag:v,transition:k,dirs:Y}=P;if(fe=P.el=o(P.type,Q,T&&T.is,T),v&8?u(fe,P.children):v&16&&D(P.children,fe,null,w,oe,Oa(P,Q),ue,ne),Y&&zi(P,null,w,"created"),C(fe,P,P.scopeId,ue,w),T){for(const ee in T)ee!=="value"&&!xs(ee)&&s(fe,ee,null,T[ee],Q,w);"value"in T&&s(fe,"value",null,T.value,Q),(q=T.onVnodeBeforeMount)&&Xn(q,w,P)}Y&&zi(P,null,w,"beforeMount");const ie=Eg(oe,k);ie?k.beforeEnter(fe):k&&!k.persisted&&(fe[Tg]=!0),i(fe,O,X),((q=T&&T.onVnodeMounted)||ie||Y)&&Gt(()=>{try{q&&Xn(q,w,P),ie&&k.enter(fe),Y&&zi(P,null,w,"mounted")}finally{}},oe)},C=(P,O,X,w,oe)=>{if(X&&m(P,X),w)for(let Q=0;Q<w.length;Q++)m(P,w[Q]);if(oe){let Q=oe.subTree;if(O===Q||_h(Q.type)&&(Q.ssContent===O||Q.ssFallback===O)){const ue=oe.vnode;C(P,ue,ue.scopeId,ue.slotScopeIds,oe.parent)}}},D=(P,O,X,w,oe,Q,ue,ne,fe=0)=>{for(let q=fe;q<P.length;q++){const T=P[q]=ne?di(P[q]):Kn(P[q]);g(null,T,O,X,w,oe,Q,ue,ne)}},E=(P,O,X,w,oe,Q,ue)=>{const ne=O.el=P.el;let{patchFlag:fe,dynamicChildren:q,dirs:T}=O;fe|=P.patchFlag&16;const v=P.props||pt,k=O.props||pt;let Y;if(X&&Hi(X,!1),(Y=k.onVnodeBeforeUpdate)&&Xn(Y,X,O,P),T&&zi(O,P,X,"beforeUpdate"),X&&Hi(X,!0),q&&(!P.dynamicChildren||P.dynamicChildren.length!==q.length)&&(fe=0,ue=!1,q=null),(v.innerHTML&&k.innerHTML==null||v.textContent&&k.textContent==null)&&u(ne,""),q?x(P.dynamicChildren,q,ne,X,w,Oa(O,oe),Q):ue||B(P,O,ne,null,X,w,Oa(O,oe),Q,!1),fe>0){if(fe&16)L(ne,v,k,X,oe);else if(fe&2&&v.class!==k.class&&s(ne,"class",null,k.class,oe),fe&4&&s(ne,"style",v.style,k.style,oe),fe&8){const ie=O.dynamicProps;for(let ee=0;ee<ie.length;ee++){const ve=ie[ee],me=v[ve],xe=k[ve];(xe!==me||ve==="value")&&s(ne,ve,me,xe,oe,X)}}fe&1&&P.children!==O.children&&u(ne,O.children)}else!ue&&q==null&&L(ne,v,k,X,oe);((Y=k.onVnodeUpdated)||T)&&Gt(()=>{Y&&Xn(Y,X,O,P),T&&zi(O,P,X,"updated")},w)},x=(P,O,X,w,oe,Q,ue)=>{for(let ne=0;ne<O.length;ne++){const fe=P[ne],q=O[ne],T=fe.el||As(fe),v=T&&(fe.type===ft||!os(fe,q)||fe.shapeFlag&198)?f(T):X;g(fe,q,v,null,w,oe,Q,ue,!0)}},L=(P,O,X,w,oe)=>{if(O!==X){if(O!==pt)for(const Q in O)!xs(Q)&&!(Q in X)&&s(P,Q,O[Q],null,oe,w);for(const Q in X){if(xs(Q))continue;const ue=X[Q],ne=O[Q];ue!==ne&&Q!=="value"&&s(P,Q,ne,ue,oe,w)}"value"in X&&s(P,"value",O.value,X.value,oe)}},U=(P,O,X,w,oe,Q,ue,ne,fe)=>{const q=O.el=P?P.el:a(""),T=O.anchor=P?P.anchor:a("");let{patchFlag:v,dynamicChildren:k,slotScopeIds:Y}=O;Y&&(ne=ne?ne.concat(Y):Y),P==null?(i(q,X,w),i(T,X,w),D(O.children||[],X,T,oe,Q,ue,ne,fe)):v>0&&v&64&&k&&P.dynamicChildren&&P.dynamicChildren.length===k.length?(x(P.dynamicChildren,k,X,oe,Q,ue,ne),(O.key!=null||oe&&O===oe.subTree)&&zc(P,O,!0)):B(P,O,X,T,oe,Q,ue,ne,fe)},I=(P,O,X,w,oe,Q,ue,ne,fe)=>{O.slotScopeIds=ne,P==null?O.shapeFlag&512?oe.ctx.activate(O,X,w,ue,fe):z(O,X,w,oe,Q,ue,fe):$(P,O,fe)},z=(P,O,X,w,oe,Q,ue)=>{const ne=P.component=Dg(P,w,oe);if(Oc(P)&&(ne.ctx.renderer=Ue),Ug(ne,!1,ue),ne.asyncDep){if(oe&&oe.registerDep(ne,H,ue,Q),!P.el){const fe=ne.subTree=Et($n);d(null,fe,O,X),P.placeholder=fe.el}}else H(ne,P,O,X,oe,Q,ue)},$=(P,O,X)=>{const w=O.component=P.component;if(hg(P,O,X))if(w.asyncDep&&!w.asyncResolved){O.el=P.el,O.placeholder=P.placeholder,F(w,O,X);return}else w.next=O,w.update();else O.el=P.el,O.placeholder=P.placeholder,w.vnode=O},H=(P,O,X,w,oe,Q,ue)=>{const ne=()=>{if(P.isMounted){let{next:v,bu:k,u:Y,parent:ie,vnode:ee}=P;{const pe=gh(P);if(pe){v&&(v.el=ee.el,F(P,v,ue)),pe.asyncDep.then(()=>{const Ee=()=>{P.job.flags&8||(oe&&oe.pendingBranch?Gt(Ee,oe):q())};Ee.flags=48,Gt(Ee,oe)});return}}let ve=v,me;Hi(P,!1),v?(v.el=ee.el,F(P,v,ue)):v=ee,k&&Ca(k),(me=v.props&&v.props.onVnodeBeforeUpdate)&&Xn(me,ie,v,ee),Hi(P,!0);const xe=Iu(P),Ve=P.subTree;P.subTree=xe,g(Ve,xe,f(Ve.el||As(Ve)),se(Ve),P,oe,Q),v.el=xe.el,ve===null&&pg(P,xe.el),Y&&Gt(Y,oe),(me=v.props&&v.props.onVnodeUpdated)&&Gt(()=>Xn(me,ie,v,ee),oe)}else{let v;const{el:k,props:Y}=O,{bm:ie,m:ee,parent:ve,root:me,type:xe}=P,Ve=Ts(O);Hi(P,!1),ie&&Ca(ie),!Ve&&(v=Y&&Y.onVnodeBeforeMount)&&Xn(v,ve,O),Hi(P,!0);{me.ce&&me.ce._hasShadowRoot()&&me.ce._injectChildStyle(xe,P.parent?P.parent.type:void 0);const pe=P.subTree=Iu(P);g(null,pe,X,w,P,oe,Q),O.el=pe.el}if(ee&&Gt(ee,oe),!Ve&&(v=Y&&Y.onVnodeMounted)){const pe=O;Gt(()=>Xn(v,ve,pe),oe)}(O.shapeFlag&256||ve&&Ts(ve.vnode)&&ve.vnode.shapeFlag&256)&&P.a&&Gt(P.a,oe),P.isMounted=!0,O=X=w=null}};P.scope.on();const fe=P.effect=new Rd(ne);P.scope.off();const q=P.update=fe.run.bind(fe),T=P.job=fe.runIfDirty.bind(fe);T.i=P,T.id=P.uid,fe.scheduler=()=>Fc(T),Hi(P,!0),q()},F=(P,O,X)=>{O.component=P;const w=P.vnode.props;P.vnode=O,P.next=null,gg(P,O.props,w,X),Mg(P,O.children,X),Qn(),Xd(P),ei()},B=(P,O,X,w,oe,Q,ue,ne,fe=!1)=>{const q=P&&P.children,T=P?P.shapeFlag:0,v=O.children,{patchFlag:k,shapeFlag:Y}=O;if(k>0){if(k&128){ce(q,v,X,w,oe,Q,ue,ne,fe);return}else if(k&256){le(q,v,X,w,oe,Q,ue,ne,fe);return}}Y&8?(T&16&&ae(q,oe,Q),v!==q&&u(X,v)):T&16?Y&16?ce(q,v,X,w,oe,Q,ue,ne,fe):ae(q,oe,Q,!0):(T&8&&u(X,""),Y&16&&D(v,X,w,oe,Q,ue,ne,fe))},le=(P,O,X,w,oe,Q,ue,ne,fe)=>{P=P||tr,O=O||tr;const q=P.length,T=O.length,v=Math.min(q,T);let k;for(k=0;k<v;k++){const Y=O[k]=fe?di(O[k]):Kn(O[k]);g(P[k],Y,X,null,oe,Q,ue,ne,fe)}q>T?ae(P,oe,Q,!0,!1,v):D(O,X,w,oe,Q,ue,ne,fe,v)},ce=(P,O,X,w,oe,Q,ue,ne,fe)=>{let q=0;const T=O.length;let v=P.length-1,k=T-1;for(;q<=v&&q<=k;){const Y=P[q],ie=O[q]=fe?di(O[q]):Kn(O[q]);if(os(Y,ie))g(Y,ie,X,null,oe,Q,ue,ne,fe);else break;q++}for(;q<=v&&q<=k;){const Y=P[v],ie=O[k]=fe?di(O[k]):Kn(O[k]);if(os(Y,ie))g(Y,ie,X,null,oe,Q,ue,ne,fe);else break;v--,k--}if(q>v){if(q<=k){const Y=k+1,ie=Y<T?O[Y].el:w;for(;q<=k;)g(null,O[q]=fe?di(O[q]):Kn(O[q]),X,ie,oe,Q,ue,ne,fe),q++}}else if(q>k)for(;q<=v;)Le(P[q],oe,Q,!0),q++;else{const Y=q,ie=q,ee=new Map;for(q=ie;q<=k;q++){const Ie=O[q]=fe?di(O[q]):Kn(O[q]);Ie.key!=null&&ee.set(Ie.key,q)}let ve,me=0;const xe=k-ie+1;let Ve=!1,pe=0;const Ee=new Array(xe);for(q=0;q<xe;q++)Ee[q]=0;for(q=Y;q<=v;q++){const Ie=P[q];if(me>=xe){Le(Ie,oe,Q,!0);continue}let Se;if(Ie.key!=null)Se=ee.get(Ie.key);else for(ve=ie;ve<=k;ve++)if(Ee[ve-ie]===0&&os(Ie,O[ve])){Se=ve;break}Se===void 0?Le(Ie,oe,Q,!0):(Ee[Se-ie]=q+1,Se>=pe?pe=Se:Ve=!0,g(Ie,O[Se],X,null,oe,Q,ue,ne,fe),me++)}const Ne=Ve?bg(Ee):tr;for(ve=Ne.length-1,q=xe-1;q>=0;q--){const Ie=ie+q,Se=O[Ie],Ze=O[Ie+1],Xe=Ie+1<T?Ze.el||As(Ze):w;Ee[q]===0?g(null,Se,X,Xe,oe,Q,ue,ne,fe):Ve&&(ve<0||q!==Ne[ve]?he(Se,X,Xe,2):ve--)}}},he=(P,O,X,w,oe=null)=>{const{el:Q,type:ue,transition:ne,children:fe,shapeFlag:q}=P;if(q&6){he(P.component.subTree,O,X,w);return}if(q&128){P.suspense.move(O,X,w);return}if(q&64){ue.move(P,O,X,Ue);return}if(ue===ft){i(Q,O,X);for(let v=0;v<fe.length;v++)he(fe[v],O,X,w);i(P.anchor,O,X);return}if(ue===Co){M(P,O,X);return}if(w!==2&&q&1&&ne)if(w===0)ne.persisted&&!Q[Na]?i(Q,O,X):(ne.beforeEnter(Q),i(Q,O,X),Gt(()=>ne.enter(Q),oe));else{const{leave:v,delayLeave:k,afterLeave:Y}=ne,ie=()=>{P.ctx.isUnmounted?r(Q):i(Q,O,X)},ee=()=>{const ve=Q._isLeaving||!!Q[Na];Q._isLeaving&&Q[Na](!0),ne.persisted&&!ve?ie():v(Q,()=>{ie(),Y&&Y()})};k?k(Q,ie,ee):ee()}else i(Q,O,X)},Le=(P,O,X,w=!1,oe=!1)=>{const{type:Q,props:ue,ref:ne,children:fe,dynamicChildren:q,shapeFlag:T,patchFlag:v,dirs:k,cacheIndex:Y,memo:ie}=P;if((v===-2||q&&q.hasOnce)&&(oe=!1),ne!=null&&(Qn(),bs(ne,null,X,P,!0),ei()),Y!=null&&(!P.ctx||P.ctx===O)&&(O.renderCache[Y]=void 0),T&256&&O.ctx.deactivate(P))return;const ee=T&1&&k,ve=!Ts(P);let me;if(ve&&(me=ue&&ue.onVnodeBeforeUnmount)&&Xn(me,O,P),T&6)j(P.component,X,w);else{if(T&128){P.suspense.unmount(X,w);return}ee&&zi(P,null,O,"beforeUnmount"),T&64?P.type.remove(P,O,X,Ue,w):q&&!q.hasOnce&&(Q!==ft||v>0&&v&64)?ae(q,O,X,!1,!0):(Q===ft&&v&384||!oe&&T&16)&&ae(fe,O,X),w&&He(P)}const xe=ie!=null&&Y==null;(ve&&(me=ue&&ue.onVnodeUnmounted)||ee||xe)&&Gt(()=>{me&&Xn(me,O,P),ee&&zi(P,null,O,"unmounted"),xe&&(P.el=null)},X)},He=P=>{const{type:O,el:X,anchor:w,transition:oe}=P,Q=O===ft;if(Q&&!oe){te(X,w);return}if(O===Co){y(P),oe&&!oe.persisted&&oe.afterLeave&&oe.afterLeave();return}const ue=Q?bl(P):P,ne=()=>{Q?f(X)&&te(X,w):r(X),oe&&!oe.persisted&&oe.afterLeave&&oe.afterLeave()};if(ue&&ue.shapeFlag&1&&oe&&!oe.persisted){const{leave:fe,delayLeave:q}=oe,T=ue.el,v=()=>fe(T,ne);q?q(T,ne,v):v()}else ne()},te=(P,O)=>{let X;for(;P!==O;)X=h(P),r(P),P=X;r(O)},j=(P,O,X)=>{const{bum:w,scope:oe,job:Q,subTree:ue,um:ne,m:fe,a:q}=P;Ou(fe),Ou(q),w&&Ca(w),oe.stop(),Q?(Q.flags|=8,Le(ue,P,O,X)):ue&&(ue.transition=P.vnode.transition,Le(ue,P,O,X)),ne&&Gt(ne,O);const T=()=>{P.isUnmounted=!0};T.flags=16,Gt(T,O)},ae=(P,O,X,w=!1,oe=!1,Q=0)=>{for(let ue=Q;ue<P.length;ue++)Le(P[ue],O,X,w,oe)},se=P=>{if(P.shapeFlag&6)return se(P.component.subTree);if(P.shapeFlag&128)return P.suspense.next();const O=h(P.anchor||P.el),X=O&&O[Jd];return X?h(X):O},_e=(P,O,X)=>{const w=P&&O._vnode?void 0:P&&P.component?P.component.uid:Lg();Pm(()=>{P==null?O._vnode&&Le(O._vnode,null,null,!0):g(O._vnode||null,P,O,null,null,null,X),O._vnode=P},w)},Ue={p:g,um:Le,m:he,r:He,mt:z,mc:D,pc:B,pbc:x,n:se,o:n};return{render:_e,hydrate:void 0,createApp:ag(_e)}}function Oa({type:n,props:e},t){return t==="svg"&&n==="foreignObject"||t==="mathml"&&n==="annotation-xml"&&e&&e.encoding&&e.encoding.includes("html")?void 0:t}function Hi({effect:n,job:e},t){t?(n.flags|=32,e.flags|=4):(n.flags&=-33,e.flags&=-5)}function Eg(n,e){return(!n||n&&!n.pendingBranch)&&e&&!e.persisted}function zc(n,e,t=!1){const i=n.children,r=e.children;if(ze(i)&&ze(r))for(let s=0;s<i.length;s++){const o=i[s];let a=r[s];a.shapeFlag&1&&!a.dynamicChildren&&((a.patchFlag<=0||a.patchFlag===32)&&(a=r[s]=di(r[s]),a.el=o.el),!t&&a.patchFlag!==-2&&zc(o,a)),a.type===_a&&(a.patchFlag===-1&&(a=r[s]=di(a)),a.el=o.el),a.type===$n&&!a.el&&(a.el=o.el)}}function bg(n){const e=n.slice(),t=[0];let i,r,s,o,a;const l=n.length;for(i=0;i<l;i++){const c=n[i];if(c!==0){if(r=t[t.length-1],n[r]<c){e[i]=r,t.push(i);continue}for(s=0,o=t.length-1;s<o;)a=s+o>>1,n[t[a]]<c?s=a+1:o=a;c<n[t[s]]&&(s>0&&(e[i]=t[s-1]),t[s]=i)}}for(s=t.length,o=t[s-1];s-- >0;)t[s]=o,o=e[o];return t}function gh(n){const e=n.subTree.component;if(e)return e.asyncDep&&!e.asyncResolved?e:gh(e)}function Ou(n){if(n)for(let e=0;e<n.length;e++)n[e].flags|=8}function As(n){if(n.placeholder)return n.placeholder;const e=n.component;if(e)return As(e.subTree);const t=n.suspense;return t&&t.activeBranch?As(t.activeBranch):null}const _h=n=>n.__isSuspense,Tg=Symbol("_deferredEnter");function wg(n,e){e&&e.pendingBranch?ze(n)?e.effects.push(...n):e.effects.push(n):Cm(n)}const ft=Symbol.for("v-fgt"),_a=Symbol.for("v-txt"),$n=Symbol.for("v-cmt"),Co=Symbol.for("v-stc"),or=[];let hn=null;function Me(n=!1){or.push(hn=n?null:[])}function vh(){or.pop(),hn=or[or.length-1]||null}let Us=1;function Bu(n,e=!1){Us+=n,n<0&&hn&&e&&(hn.hasOnce=!0)}function xh(n){return n.dynamicChildren=Us>0?hn||tr:null,vh(),Us>0&&hn&&hn.push(n),n}function Re(n,e,t,i,r,s){return xh(N(n,e,t,i,r,s,!0))}function kn(n,e,t,i,r){return xh(Et(n,e,t,i,r,!0))}function Hc(n){return n?n.__v_isVNode===!0:!1}function os(n,e){return n.type===e.type&&n.key===e.key}const Mh=({key:n})=>n!=null?n:null,Po=({ref:n,ref_key:e,ref_for:t})=>(typeof n=="number"&&(n=""+n),n!=null?vt(n)||xt(n)||qe(n)?{i:En,r:n,k:e,f:!!t}:n:null);function N(n,e=null,t=null,i=0,r=null,s=n===ft?0:1,o=!1,a=!1){const l={__v_isVNode:!0,__v_skip:!0,type:n,props:e,key:e&&Mh(e),ref:e&&Po(e),scopeId:Kd,slotScopeIds:null,children:t,component:null,suspense:null,ssContent:null,ssFallback:null,dirs:null,transition:null,el:null,anchor:null,target:null,targetStart:null,targetAnchor:null,staticCount:0,shapeFlag:s,patchFlag:i,dynamicProps:r,dynamicChildren:null,appContext:null,ctx:En};return a?($o(l,t),s&128&&n.normalize(l)):t&&(l.shapeFlag|=vt(t)?8:16),Us>0&&!o&&hn&&(l.patchFlag>0||s&6)&&l.patchFlag!==32&&hn.push(l),l}const Et=Ag;function Ag(n,e=null,t=null,i=0,r=null,s=!1){if((!n||n===Qm)&&(n=$n),Hc(n)){const a=Hr(n,e,!0);return t&&$o(a,t),Us>0&&!s&&hn&&(a.shapeFlag&6?hn[hn.indexOf(n)]=a:hn.push(a)),a.patchFlag=-2,a}if(Og(n)&&(n=n.__vccOpts),e){e=Rg(e);let{class:a,style:l}=e;a&&!vt(a)&&(e.class=Je(a)),ht(l)&&(da(l)&&!ze(l)&&(l=Lt({},l)),e.style=ti(l))}const o=vt(n)?1:_h(n)?128:pa(n)?64:ht(n)?4:qe(n)?2:0;return N(n,e,t,i,r,o,s,!0)}function Rg(n){return n?da(n)?Lt({},n):uh(n)?Lt({},n[Th]||n):n:null}function Hr(n,e,t=!1,i=!1){const{props:r,ref:s,patchFlag:o,children:a,transition:l}=n,c=e?Cg(r||{},e):r,u={__v_isVNode:!0,__v_skip:!0,type:n.type,props:c,key:c&&Mh(c),ref:e&&e.ref?t&&s?ze(s)?s.concat(Po(e)):[s,Po(e)]:Po(e):s,scopeId:n.scopeId,slotScopeIds:n.slotScopeIds,children:a,target:n.target,targetStart:n.targetStart,targetAnchor:n.targetAnchor,staticCount:n.staticCount,shapeFlag:n.shapeFlag,patchFlag:e&&n.type!==ft?o===-1?16:o|16:o,dynamicProps:n.dynamicProps,dynamicChildren:n.dynamicChildren,appContext:n.appContext,dirs:n.dirs,transition:l,component:n.component,suspense:n.suspense,ssContent:n.ssContent&&Hr(n.ssContent),ssFallback:n.ssFallback&&Hr(n.ssFallback),placeholder:n.placeholder,el:n.el,anchor:n.anchor,ctx:n.ctx,ce:n.ce,cacheIndex:n.cacheIndex};return l&&i&&Es(u,l.clone(u)),u}function Bn(n=" ",e=0){return Et(_a,null,n,e)}function Lr(n,e){const t=Et(Co,null,n);return t.staticCount=e,t}function Jt(n="",e=!1){return e?(Me(),kn($n,null,n)):Et($n,null,n)}function Kn(n){return n==null||typeof n=="boolean"?Et($n):ze(n)?Et(ft,null,n.slice()):Hc(n)?di(n):Et(_a,null,String(n))}function di(n){return n.el===null&&n.patchFlag!==-1||n.memo?n:Hr(n)}function $o(n,e){let t=0;const{shapeFlag:i}=n;if(e==null)e=null;else if(ze(e))t=16;else if(typeof e=="object")if(i&65){const r=e.default;r&&(r._c&&(r._d=!1),$o(n,r()),r._c&&(r._d=!0));return}else{t=32;const r=e._;!r&&!uh(e)?e._ctx=En:r===3&&En&&(En.slots._===1?e._=1:(e._=2,n.patchFlag|=1024))}else if(qe(e)){if(i&65){$o(n,{default:e});return}e={default:e,_ctx:En},t=32}else e=String(e),i&64?(t=16,e=[Bn(e)]):t=8;n.children=e,n.shapeFlag|=t}function Cg(...n){const e={};for(let t=0;t<n.length;t++){const i=n[t];for(const r in i)if(r==="class")e.class!==i.class&&(e.class=Je([e.class,i.class]));else if(r==="style")e.style=ti([e.style,i.style]);else if(ra(r)){const s=e[r],o=i[r];o&&s!==o&&!(ze(s)&&s.includes(o))?e[r]=s?[].concat(s,o):o:o==null&&s==null&&!sa(r)&&(e[r]=o)}else r!==""&&(e[r]=i[r])}return e}function Xn(n,e,t,i=null){Wn(n,e,7,[t,i])}const Pg=rh();let yh=0;function Lg(){return yh}function Dg(n,e,t){const i=n.type,r=(e?e.appContext:n.appContext)||Pg,s={uid:yh++,vnode:n,type:i,parent:e,appContext:r,root:null,next:null,subTree:null,effect:null,update:null,job:null,scope:new Ac(!0),render:null,proxy:null,exposed:null,exposeProxy:null,withProxy:null,provides:e?e.provides:Object.create(r.provides),ids:e?e.ids:["",0,0],accessCache:null,renderCache:[],components:null,directives:null,propsOptions:dh(i,r),emitsOptions:sh(i,r),emit:null,emitted:null,propsDefaults:pt,inheritAttrs:i.inheritAttrs,ctx:pt,data:pt,props:pt,attrs:pt,slots:pt,refs:pt,setupState:pt,setupContext:null,suspense:t,suspenseId:t?t.pendingId:0,asyncDep:null,asyncResolved:!1,isMounted:!1,isUnmounted:!1,isDeactivated:!1,bc:null,c:null,bm:null,m:null,bu:null,u:null,um:null,bum:null,da:null,a:null,rtg:null,rtc:null,ec:null,sp:null};return s.ctx={_:s},s.root=e?e.root:s,s.emit=cg.bind(null,s),n.ce&&n.ce(s),s}let Kt=null;const Sh=()=>Kt||En;let Xo,Is;{const n=la(),e=(t,i)=>{let r;return(r=n[t])||(r=n[t]=[]),r.push(i),s=>{r.length>1?r.forEach(o=>o(s)):r[0](s)}};Xo=e("__VUE_INSTANCE_SETTERS__",t=>Kt=t),Is=e("__VUE_SSR_SETTERS__",t=>Ns=t)}const zs=n=>{const e=Kt;return Xo(n),n.scope.on(),()=>{n.scope.off(),Xo(e)}},ku=()=>{Kt&&Kt.scope.off(),Xo(null)};function Eh(n){return n.vnode.shapeFlag&4}let Ns=!1;function Ug(n,e=!1,t=!1){e&&Is(e);const{props:i,children:r}=n.vnode,s=Eh(n);mg(n,i,s,e),xg(n,r,t||e);const o=s?Ig(n,e):void 0;return e&&Is(!1),o}function Ig(n,e){const t=n.type;n.accessCache=Object.create(null),n.proxy=new Proxy(n.ctx,eg);const{setup:i}=t;if(i){Qn();const r=n.setupContext=i.length>1?Fg(n):null,s=zs(n),o=ks(i,n,0,[n.props,r]),a=vd(o);if(ei(),s(),(a||n.sp)&&!Ts(n)&&eh(n),a){if(o.then(ku,ku),e)return o.then(l=>{Is(!0);try{zu(n,l,e)}finally{Is(!1)}}).catch(l=>{ha(l,n,0,void 0,!0),n.ssrRender=(c,u)=>u("<!---->")});n.asyncDep=o}else zu(n,o)}else bh(n)}function zu(n,e,t){qe(e)?n.type.__ssrInlineRender?n.ssrRender=e:n.render=e:ht(e)&&(n.setupState=Gd(e)),bh(n)}function bh(n,e,t){const i=n.type;n.render||(n.render=i.render||Jn);{const r=zs(n);Qn();try{tg(n)}finally{ei(),r()}}}const Th=Symbol(),Ng={get(n,e){return Bt(n,"get",""),e===Th?n:n[e]}};function Fg(n){const e=t=>{n.exposed=t||{}};return{attrs:new Proxy(n.attrs,Ng),slots:n.slots,emit:n.emit,expose:e}}function va(n){return n.exposed?n.exposeProxy||(n.exposeProxy=new Proxy(Gd(Nc(n.exposed)),{get(e,t){if(t in e)return e[t];if(t in ws)return ws[t](n)},has(e,t){return t in e||t in ws}})):n.proxy}function Og(n){return qe(n)&&"__vccOpts"in n}const ke=(n,e)=>bm(n,e,Ns),Bg="3.5.47";/**
* @vue/runtime-dom v3.5.47
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/let Cl;const Hu=typeof window!="undefined"&&window.trustedTypes;if(Hu)try{Cl=Hu.createPolicy("vue",{createHTML:n=>n})}catch{}const wh=Cl?n=>Cl.createHTML(n):n=>n,kg="http://www.w3.org/2000/svg",zg="http://www.w3.org/1998/Math/MathML",ui=typeof document!="undefined"?document:null,Vu=ui&&ui.createElement("template"),Hg={insert:(n,e,t)=>{e.insertBefore(n,t||null)},remove:n=>{const e=n.parentNode;e&&e.removeChild(n)},createElement:(n,e,t,i)=>{const r=e==="svg"?ui.createElementNS(kg,n):e==="mathml"?ui.createElementNS(zg,n):t?ui.createElement(n,{is:t}):ui.createElement(n);return n==="select"&&i&&i.multiple!=null&&r.setAttribute("multiple",i.multiple),r},createText:n=>ui.createTextNode(n),createComment:n=>ui.createComment(n),setText:(n,e)=>{n.nodeValue=e},setElementText:(n,e)=>{n.textContent=e},parentNode:n=>n.parentNode,nextSibling:n=>n.nextSibling,querySelector:n=>ui.querySelector(n),setScopeId(n,e){n.setAttribute(e,"")},insertStaticContent(n,e,t,i,r,s){const o=t?t.previousSibling:e.lastChild;if(r&&(r===s||r.nextSibling))for(;e.insertBefore(r.cloneNode(!0),t),!(r===s||!(r=r.nextSibling)););else{Vu.innerHTML=wh(i==="svg"?`<svg>${n}</svg>`:i==="mathml"?`<math>${n}</math>`:n);const a=Vu.content;if(i==="svg"||i==="mathml"){const l=a.firstChild;for(;l.firstChild;)a.appendChild(l.firstChild);a.removeChild(l)}e.insertBefore(a,t)}return[o?o.nextSibling:e.firstChild,t?t.previousSibling:e.lastChild]}},Vg=Symbol("_vtc");function Gg(n,e,t){const i=n[Vg];i&&(e=(e?[e,...i]:[...i]).join(" ")),e==null?n.removeAttribute("class"):t?n.setAttribute("class",e):n.className=e}const qo=Symbol("_vod"),Ah=Symbol("_vsh"),Wg={name:"show",beforeMount(n,{value:e},{transition:t}){n[qo]=n.style.display==="none"?"":n.style.display,t&&e?t.beforeEnter(n):as(n,e)},mounted(n,{value:e},{transition:t}){t&&e&&t.enter(n)},updated(n,{value:e,oldValue:t},{transition:i}){!e!=!t&&(i?e?(i.beforeEnter(n),as(n,!0),i.enter(n)):i.leave(n,()=>{as(n,!1)}):as(n,e))},beforeUnmount(n,{value:e}){as(n,e)}};function as(n,e){n.style.display=e?n[qo]:"none",n[Ah]=!e}const $g=Symbol(""),Xg=/(?:^|;)\s*display\s*:/;function qg(n,e,t){const i=n.style,r=vt(t);let s=!1;if(t&&!r){if(e)if(vt(e))for(const o of e.split(";")){const a=o.slice(0,o.indexOf(":")).trim();t[a]==null&&_s(i,a,"")}else for(const o in e)t[o]==null&&_s(i,o,"");for(const o in t){o==="display"&&(s=!0);const a=t[o];a!=null?Kg(n,o,!vt(e)&&e?e[o]:void 0,a)||_s(i,o,a):_s(i,o,"")}}else if(r){if(e!==t){const o=i[$g];o&&(t+=";"+o),i.cssText=t,s=Xg.test(t)}}else e&&n.removeAttribute("style");qo in n&&((!r||e!==t)&&(n[qo]=s?i.display:""),n[Ah]&&(i.display="none"))}const Qs=/\s*!important$/;function _s(n,e,t){if(ze(t))t.forEach(i=>_s(n,e,i));else if(t==null&&(t=""),e.startsWith("--"))Qs.test(t)?n.setProperty(e,t.replace(Qs,""),"important"):n.setProperty(e,t);else{const i=Yg(n,e);Qs.test(t)?n.setProperty(ur(i),t.replace(Qs,""),"important"):n[i]=t}}const Gu=["Webkit","Moz","ms"],Ba={};function Yg(n,e){const t=Ba[e];if(t)return t;let i=zn(e);if(i!=="filter"&&i in n)return Ba[e]=i;i=yd(i);for(let r=0;r<Gu.length;r++){const s=Gu[r]+i;if(s in n)return Ba[e]=s}return e}function Kg(n,e,t,i){return n.tagName==="TEXTAREA"&&(e==="width"||e==="height")&&vt(i)&&t===i}const Wu="http://www.w3.org/1999/xlink";function $u(n,e,t,i,r,s=Kp(e)){i&&e.startsWith("xlink:")?t==null?n.removeAttributeNS(Wu,e.slice(6,e.length)):n.setAttributeNS(Wu,e,t):t==null||s&&!Ed(t)?n.removeAttribute(e):n.setAttribute(e,s?"":wn(t)?String(t):t)}function Xu(n,e,t,i,r){if(e==="innerHTML"||e==="textContent"){t!=null&&(n[e]=e==="innerHTML"?wh(t):t);return}const s=n.tagName;if(e==="value"&&s!=="PROGRESS"&&!s.includes("-")){const a=s==="OPTION"?n.getAttribute("value")||"":n.value,l=t==null?n.type==="checkbox"?"on":"":String(t);(a!==l||!("_value"in n))&&(n.value=l),t==null&&n.removeAttribute(e),n._value=t;return}let o=!1;if(t===""||t==null){const a=typeof n[e];a==="boolean"?t=Ed(t):t==null&&a==="string"?(t="",o=!0):a==="number"&&(t=0,o=!0)}try{n[e]=t}catch{}o&&n.removeAttribute(r||e)}function jg(n,e,t,i){n.addEventListener(e,t,i)}function Zg(n,e,t,i){n.removeEventListener(e,t,i)}const qu=Symbol("_vei");function Jg(n,e,t,i,r=null){const s=n[qu]||(n[qu]={}),o=s[e];if(i&&o)o.value=i;else{const[a,l]=t_(e);if(i){const c=s[e]=r_(i,r);jg(n,a,c,l)}else o&&(Zg(n,a,o,l),s[e]=void 0)}}const Qg=/(Once|Passive|Capture)$/,e_=/^on:?(?:Once|Passive|Capture)$/;function t_(n){let e,t;for(;(t=n.match(Qg))&&!e_.test(n);)e||(e={}),n=n.slice(0,n.length-t[1].length),e[t[1].toLowerCase()]=!0;return[n[2]===":"?n.slice(3):ur(n.slice(2)),e]}let ka=0;const n_=Promise.resolve(),i_=()=>ka||(n_.then(()=>ka=0),ka=Date.now());function r_(n,e){const t=i=>{if(!i._vts)i._vts=Date.now();else if(i._vts<=t.attached)return;const r=t.value;if(ze(r)){const s=i.stopImmediatePropagation;i.stopImmediatePropagation=()=>{s.call(i),i._stopped=!0};const o=r.slice(),a=[i];for(let l=0;l<o.length&&!i._stopped;l++){const c=o[l];c&&Wn(c,e,5,a)}}else Wn(r,e,5,[i])};return t.value=n,t.attached=i_(),t}const Yu=n=>n.charCodeAt(0)===111&&n.charCodeAt(1)===110&&n.charCodeAt(2)>96&&n.charCodeAt(2)<123,s_=(n,e,t,i,r,s)=>{const o=r==="svg";e==="class"?Gg(n,i,o):e==="style"?qg(n,t,i):ra(e)?sa(e)||Jg(n,e,t,i,s):(e[0]==="."?(e=e.slice(1),!0):e[0]==="^"?(e=e.slice(1),!1):o_(n,e,i,o))?(Xu(n,e,i),!n.tagName.includes("-")&&(e==="value"||e==="checked"||e==="selected")&&$u(n,e,i,o,s,e!=="value")):n._isVueCE&&(a_(n,e)||n._def.__asyncLoader&&(/[A-Z]/.test(e)||!vt(i)))?Xu(n,zn(e),i,s,e):(e==="true-value"?n._trueValue=i:e==="false-value"&&(n._falseValue=i),$u(n,e,i,o))};function o_(n,e,t,i){if(i)return!!(e==="innerHTML"||e==="textContent"||e in n&&Yu(e)&&qe(t));if(e==="spellcheck"||e==="draggable"||e==="translate"||e==="autocorrect"||e==="sandbox"&&n.tagName==="IFRAME"||e==="form"||e==="list"&&n.tagName==="INPUT"||e==="type"&&n.tagName==="TEXTAREA")return!1;if(e==="width"||e==="height"){const r=n.tagName;if(r==="IMG"||r==="VIDEO"||r==="CANVAS"||r==="SOURCE")return!1}return Yu(e)&&vt(t)?!1:e in n}function a_(n,e){const t=n._def.props;if(!t)return!1;const i=zn(e);return Array.isArray(t)?t.some(r=>zn(r)===i):Object.keys(t).some(r=>zn(r)===i)}const l_=["ctrl","shift","alt","meta"],c_={stop:n=>n.stopPropagation(),prevent:n=>n.preventDefault(),self:n=>n.target!==n.currentTarget,ctrl:n=>!n.ctrlKey,shift:n=>!n.shiftKey,alt:n=>!n.altKey,meta:n=>!n.metaKey,left:n=>"button"in n&&n.button!==0,middle:n=>"button"in n&&n.button!==1,right:n=>"button"in n&&n.button!==2,exact:(n,e)=>l_.some(t=>n[`${t}Key`]&&!e.includes(t))},u_=(n,e)=>{if(!n)return n;const t=n._withMods||(n._withMods={}),i=e.join(".");return t[i]||(t[i]=((r,...s)=>{for(let o=0;o<e.length;o++){const a=c_[e[o]];if(a&&a(r,e))return}return n(r,...s)}))},f_=Lt({patchProp:s_},Hg);let Ku;function d_(){return Ku||(Ku=yg(f_))}const h_=((...n)=>{const e=d_().createApp(...n),{mount:t}=e;return e.mount=i=>{const r=m_(i);if(!r)return;const s=e._component;!qe(s)&&!s.render&&!s.template&&(s.template=r.innerHTML),r.nodeType===1&&(r.textContent="");const o=t(r,!1,p_(r));return r instanceof Element&&(r.removeAttribute("v-cloak"),r.setAttribute("data-v-app","")),o},e});function p_(n){if(n instanceof SVGElement)return"svg";if(typeof MathMLElement=="function"&&n instanceof MathMLElement)return"mathml"}function m_(n){return vt(n)?document.querySelector(n):n}/*!
 * pinia v2.3.1
 * (c) 2025 Eduardo San Martin Morote
 * @license MIT
 */let Rh;const xa=n=>Rh=n,Ch=Symbol();function Pl(n){return n&&typeof n=="object"&&Object.prototype.toString.call(n)==="[object Object]"&&typeof n.toJSON!="function"}var Rs;(function(n){n.direct="direct",n.patchObject="patch object",n.patchFunction="patch function"})(Rs||(Rs={}));function g_(){const n=wd(!0),e=n.run(()=>We({}));let t=[],i=[];const r=Nc({install(s){xa(r),r._a=s,s.provide(Ch,r),s.config.globalProperties.$pinia=r,i.forEach(o=>t.push(o)),i=[]},use(s){return this._a?t.push(s):i.push(s),this},_p:t,_a:null,_e:n,_s:new Map,state:e});return r}const Ph=()=>{};function ju(n,e,t,i=Ph){n.push(e);const r=()=>{const s=n.indexOf(e);s>-1&&(n.splice(s,1),i())};return!t&&Rc()&&Ad(r),r}function hr(n,...e){n.slice().forEach(t=>{t(...e)})}const __=n=>n(),Zu=Symbol(),za=Symbol();function Ll(n,e){n instanceof Map&&e instanceof Map?e.forEach((t,i)=>n.set(i,t)):n instanceof Set&&e instanceof Set&&e.forEach(n.add,n);for(const t in e){if(!e.hasOwnProperty(t))continue;const i=e[t],r=n[t];Pl(r)&&Pl(i)&&n.hasOwnProperty(t)&&!xt(i)&&!Vn(i)?n[t]=Ll(r,i):n[t]=i}return n}const v_=Symbol();function x_(n){return!Pl(n)||!n.hasOwnProperty(v_)}const{assign:Ai}=Object;function M_(n){return!!(xt(n)&&n.effect)}function y_(n,e,t,i){const{state:r,actions:s,getters:o}=e,a=t.state.value[n];let l;function c(){a||(t.state.value[n]=r?r():{});const u=Mm(t.state.value[n]);return Ai(u,s,Object.keys(o||{}).reduce((f,h)=>(f[h]=Nc(ke(()=>{xa(t);const m=t._s.get(n);return o[h].call(m,m)})),f),{}))}return l=Lh(n,c,e,t,i,!0),l}function Lh(n,e,t={},i,r,s){let o;const a=Ai({actions:{}},t),l={deep:!0};let c,u,f=[],h=[],m;const _=i.state.value[n];!s&&!_&&(i.state.value[n]={});let g;function p(D){let E;c=u=!1,typeof D=="function"?(D(i.state.value[n]),E={type:Rs.patchFunction,storeId:n,events:m}):(Ll(i.state.value[n],D),E={type:Rs.patchObject,payload:D,storeId:n,events:m});const x=g=Symbol();zr().then(()=>{g===x&&(c=!0)}),u=!0,hr(f,E,i.state.value[n])}const d=s?function(){const{state:E}=t,x=E?E():{};this.$patch(L=>{Ai(L,x)})}:Ph;function S(){o.stop(),f=[],h=[],i._s.delete(n)}const M=(D,E="")=>{if(Zu in D)return D[za]=E,D;const x=function(){xa(i);const L=Array.from(arguments),U=[],I=[];function z(F){U.push(F)}function $(F){I.push(F)}hr(h,{args:L,name:x[za],store:R,after:z,onError:$});let H;try{H=D.apply(this&&this.$id===n?this:R,L)}catch(F){throw hr(I,F),F}return H instanceof Promise?H.then(F=>(hr(U,F),F)).catch(F=>(hr(I,F),Promise.reject(F))):(hr(U,H),H)};return x[Zu]=!0,x[za]=E,x},y={_p:i,$id:n,$onAction:ju.bind(null,h),$patch:p,$reset:d,$subscribe(D,E={}){const x=ju(f,D,E.detached,()=>L()),L=o.run(()=>Zt(()=>i.state.value[n],U=>{(E.flush==="sync"?u:c)&&D({storeId:n,type:Rs.direct,events:m},U)},Ai({},l,E)));return x},$dispose:S},R=fa(y);i._s.set(n,R);const C=(i._a&&i._a.runWithContext||__)(()=>i._e.run(()=>(o=wd()).run(()=>e({action:M}))));for(const D in C){const E=C[D];if(xt(E)&&!M_(E)||Vn(E))s||(_&&x_(E)&&(xt(E)?E.value=_[D]:Ll(E,_[D])),i.state.value[n][D]=E);else if(typeof E=="function"){const x=M(E,D);C[D]=x,a.actions[D]=E}}return Ai(R,C),Ai(tt(R),C),Object.defineProperty(R,"$state",{get:()=>i.state.value[n],set:D=>{p(E=>{Ai(E,D)})}}),i._p.forEach(D=>{Ai(R,o.run(()=>D({store:R,app:i._a,pinia:i,options:a})))}),_&&s&&t.hydrate&&t.hydrate(R.$state,_),c=!0,u=!0,R}/*! #__NO_SIDE_EFFECTS__ */function S_(n,e,t){let i,r;const s=typeof e=="function";i=n,r=s?t:e;function o(a,l){const c=Im();return a=a||(c?Ss(Ch,null):null),a&&xa(a),a=Rh,a._s.has(i)||(s?Lh(i,e,r,a):y_(i,r,a)),a._s.get(i)}return o.$id=i,o}const At={dust:{start:3,perTurn:2,max:8},hand:{max:5},score:{sameHueMultiplier:2,displayScale:2,floor:0},seal:{turns:2},particles:{burstPerPlace:28,maxAlive:240,lifetimeMs:780},shaders:{flowSpeed:.7},tween:{flipMs:420,placeMs:320},ai:{lookaheadSamples:8,simTopK:5,simNoise:.35,taskWeight:3}};function E_(n){const e=[];for(let t=0;t<n;t+=1){const i=[];for(let r=0;r<n;r+=1)i.push({star:null,sealedUntilPlayerTurn:0});e.push(i)}return e}function Dh(n,e,t){return e>=0&&t>=0&&e<n.size&&t<n.size}function An(n,e,t){var r;if(!Dh(n,e,t))return null;const i=n.board[e];return i&&(r=i[t])!=null?r:null}function b_(n,e,t){const i=An(n,e,t);return i!==null&&n.turn<i.sealedUntilPlayerTurn}function Dl(n,e,t){const i=An(n,e,t);return i!==null&&i.star===null&&!b_(n,e,t)}function Tt(n,e,t){const i=An(n,e,t);return i===null?null:i.star}function T_(n,e,t){return[{row:e-1,col:t},{row:e,col:t+1},{row:e+1,col:t},{row:e,col:t-1}].filter(r=>Dh(n,r.row,r.col))}function Uh(n){const e=[];for(let t=0;t<n.size;t+=1)for(let i=0;i<n.size;i+=1)e.push({row:t,col:i});return e}function Ih(n,e){const t=An(n,e.row,e.col);t!==null&&(t.star=e)}function w_(n,e,t){const i=An(n,e,t);if(i===null||i.star===null)return null;const r=i.star;return i.star=null,r}function A_(n,e,t){const i=An(n,e,t);i!==null&&(i.sealedUntilPlayerTurn=n.turn+At.seal.turns)}const R_=[{kind:"star",id:"s-dawn-a",name:"曦光·启明",hue:"dawn",lum:2,ports:{up:!0,right:!0,down:!0,left:!1},desc:"三向接口，适合做主轴。"},{kind:"star",id:"s-dawn-b",name:"曦光·折辉",hue:"dawn",lum:1,ports:{up:!1,right:!0,down:!0,left:!1},desc:"低费连接点。"},{kind:"star",id:"s-dawn-c",name:"曦光·穹顶",hue:"dawn",lum:3,ports:{up:!0,right:!1,down:!0,left:!0},desc:"高光度三向枢纽。"},{kind:"star",id:"s-dawn-d",name:"曦光·侧向",hue:"dawn",lum:2,ports:{up:!0,right:!1,down:!1,left:!0},desc:"沿横向延展。"},{kind:"star",id:"s-dawn-e",name:"曦光·双生",hue:"dawn",lum:1,ports:{up:!1,right:!0,down:!1,left:!0},desc:"便宜的横向桥。"},{kind:"star",id:"s-tide-a",name:"潮汐·回流",hue:"tide",lum:2,ports:{up:!1,right:!0,down:!0,left:!0},desc:"三向接口，适合做环。"},{kind:"star",id:"s-tide-b",name:"潮汐·涌动",hue:"tide",lum:1,ports:{up:!0,right:!1,down:!0,left:!1},desc:"纵向连接。"},{kind:"star",id:"s-tide-c",name:"潮汐·深蓝",hue:"tide",lum:3,ports:{up:!1,right:!0,down:!0,left:!0},desc:"高光度三向星。"},{kind:"star",id:"s-tide-d",name:"潮汐·斜坡",hue:"tide",lum:2,ports:{up:!0,right:!0,down:!1,left:!1},desc:"向右上延伸。"},{kind:"star",id:"s-tide-e",name:"潮汐·余波",hue:"tide",lum:1,ports:{up:!1,right:!1,down:!0,left:!0},desc:"低费角落星。"},{kind:"star",id:"s-shade-a",name:"幽影·斜切",hue:"shade",lum:3,ports:{up:!0,right:!0,down:!1,left:!1},desc:"高光度拐角。"},{kind:"star",id:"s-shade-b",name:"幽影·夜幕",hue:"shade",lum:2,ports:{up:!0,right:!1,down:!0,left:!0},desc:"三向接口。"},{kind:"star",id:"s-shade-c",name:"幽影·回响",hue:"shade",lum:1,ports:{up:!1,right:!0,down:!1,left:!0},desc:"横向串联。"},{kind:"star",id:"s-shade-void",name:"幽影·孤星",hue:"shade",lum:1,ports:{up:!1,right:!1,down:!1,left:!1},desc:"四面闭合，仅用于占位与任务凑数。"}],C_=[{kind:"spell",id:"sp-refract-a",name:"折射",spell:"refract",cost:2,desc:"将一枚己方星的色相改为另一种。"},{kind:"spell",id:"sp-pull-a",name:"牵引",spell:"pull",cost:2,desc:"将一枚己方星滑到相邻空格，立即结算收益。"},{kind:"spell",id:"sp-flare-a",name:"辉耀",spell:"flare",cost:3,desc:"己方星光度 +1（上限 3）。"},{kind:"spell",id:"sp-seal-a",name:"封锁",spell:"seal",cost:3,desc:"封锁空格 2 个玩家回合，双方均不可用。"},{kind:"spell",id:"sp-bridge-a",name:"星桥",spell:"bridge",cost:4,desc:"开启己方星的一条闭合接口。"},{kind:"spell",id:"sp-refract-b",name:"折射·回流",spell:"refract",cost:2,desc:"将一枚己方星的色相改为另一种（第二张）。"}],Nh=[...R_,...C_],P_=new Map(Nh.map(n=>[n.id,n]));function an(n){var e;return(e=P_.get(n))!=null?e:null}const Nr=["up","right","down","left"],Zr={up:{row:-1,col:0},right:{row:0,col:1},down:{row:1,col:0},left:{row:0,col:-1}},L_={up:"down",right:"left",down:"up",left:"right"};function Fh(n,e,t){return n.faction===e.faction&&n.ports[t]&&e.ports[L_[t]]}function Ki(n,e,t,i){const r=Zr[i],s=Tt(n,e+r.row,t+r.col),o=Tt(n,e,t);return s===null||o===null?null:Fh(o,s,i)?s:null}function Vc(n,e,t){const i=Tt(n,e,t);if(i===null)return[];const r=i.faction,s=new Set,o=[],a=[{row:e,col:t}];for(;a.length>0;){const l=a.shift(),c=Tt(n,l.row,l.col);if(!(c===null||c.faction!==r||s.has(c.uid))){s.add(c.uid),o.push(c);for(const u of Nr){const f=Zr[u],h=l.row+f.row,m=l.col+f.col,_=Tt(n,h,m);_===null||_.faction!==r||s.has(_.uid)||Fh(c,_,u)&&a.push({row:h,col:m})}}}return o}function Ci(n,e){const t=new Set,i=[];for(let r=0;r<n.size;r+=1)for(let s=0;s<n.size;s+=1){const o=Tt(n,r,s);if(o===null||o.faction!==e||t.has(o.uid))continue;const a=Vc(n,r,s);a.forEach(l=>t.add(l.uid)),i.push(a)}return i}function D_(n){const e=n.length;if(e===0)return 0;let t=0;for(const s of n)t+=s.lum;const i=n[0],r=e>1&&n.every(s=>s.hue===i.hue);return t*(e+1)*(r?At.score.sameHueMultiplier:1)}function U_(n){return n.map(e=>e.uid).sort().join("|")}function I_(n,e){const t=new Map;for(const i of e){const r=`${i.row},${i.col}`;t.set(r,i);for(const s of T_(n,i.row,i.col))t.set(`${s.row},${s.col}`,s)}return Array.from(t.values())}function Ul(n){let e=n.seed+n.rngCursor>>>0|0;e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,n.rngCursor=n.rngCursor+1>>>0,((t^t>>>14)>>>0)/4294967296}function Gc(n,e,t){return t<e?e:e+Math.floor(Ul(n)*(t-e+1))}function Wc(n,e){const t=n.slice();for(let i=t.length-1;i>0;i-=1){const r=Gc(e,0,i),s=t[i];t[i]=t[r],t[r]=s}return t}function Ju(n,e){return n[Gc(e,0,n.length-1)]}function N_(n,e){const t=[];for(const i of Uh(n)){const r=Tt(n,i.row,i.col);r!==null&&r.faction===e&&t.push(r)}return t}function F_(n,e,t,i){const r=Tt(n,e,t),s=Tt(n,e+1,t),o=Tt(n,e,t+1),a=Tt(n,e+1,t+1);return r!==null&&s!==null&&o!==null&&a!==null&&r.faction===i&&s.faction===i&&o.faction===i&&a.faction===i}const Oh=[{id:"line3",title:"同色三连",detail:"3 枚同色星沿直线直接连通",check:(n,e)=>{for(const t of Ci(n,e))for(const i of t)for(const r of["right","down"]){const s=Ki(n,i.row,i.col,r);if(s===null||s.hue!==i.hue)continue;const o=Zr[r],a=Ki(n,s.row+o.row,s.col+o.col,r);if(a!==null&&a.hue===i.hue)return!0}return!1}},{id:"square4",title:"四星回环",detail:"2×2 四格同阵营且处于同一连通块",check:(n,e)=>{for(let t=0;t<n.size-1;t+=1)for(let i=0;i<n.size-1;i+=1){if(!F_(n,t,i,e))continue;const r=Vc(n,t,i),s=new Set(r.map(a=>a.uid));if([Tt(n,t,i),Tt(n,t+1,i),Tt(n,t,i+1),Tt(n,t+1,i+1)].every(a=>a!==null&&s.has(a.uid)))return!0}return!1}},{id:"hub",title:"枢纽",detail:"一枚星同时连通上下左右四枚己方星",check:(n,e)=>{for(const t of N_(n,e)){const i=Ki(n,t.row,t.col,"up"),r=Ki(n,t.row,t.col,"right"),s=Ki(n,t.row,t.col,"down"),o=Ki(n,t.row,t.col,"left");if(i!==null&&r!==null&&s!==null&&o!==null)return!0}return!1}},{id:"bright",title:"高光星座",detail:"单个连通块光度总和 ≥ 8",check:(n,e)=>Ci(n,e).some(t=>t.reduce((i,r)=>i+r.lum,0)>=8)},{id:"pure",title:"纯粹之心",detail:"4 枚以上同色星处于同一连通块",check:(n,e)=>Ci(n,e).some(t=>{if(t.length<4)return!1;const i=t[0];return t.every(r=>r.hue===i.hue)})},{id:"chain5",title:"长链",detail:"单个连通块包含 5 枚以上星卡",check:(n,e)=>Ci(n,e).some(t=>t.length>=5)},{id:"twins",title:"双生",detail:"同时存在两个大小 ≥ 3 的独立连通块",check:(n,e)=>Ci(n,e).filter(t=>t.length>=3).length>=2},{id:"edge",title:"边缘之光",detail:"一个 ≥3 的连通块中至少有一枚星位于棋盘边缘",check:(n,e)=>Ci(n,e).some(t=>t.length>=3&&t.some(i=>i.row===0||i.col===0||i.row===n.size-1||i.col===n.size-1))}];function Bh(n){var e;return(e=Oh.find(t=>t.id===n))!=null?e:null}function Qu(n,e,t){const i=Oh.map(r=>r.id);return Wc(i,n).slice(0,t)}function Fs(n,e){const t=n[e],i=[];for(const r of t.tasks){if(t.completed.includes(r))continue;const s=Bh(r);s!==null&&s.check(n,e)&&(t.completed.push(r),i.push(r))}return i}const kh=["dawn","tide","shade"];function Ln(n,e){return n[e]}function Jr(n,e,t){var i;return(i=Ln(n,e).hand.find(r=>r.uid===t))!=null?i:null}function $c(n,e){return n.phase===e}function Ma(n,e,t,i,r){n.log.push({turn:n.turn,faction:e,type:t,detail:i,delta2:r})}function Xc(n,e,t){const i=new Map;for(const r of t){const s=An(n,r.row,r.col);if(s===null||s.star===null||s.star.faction!==e)continue;const o=Vc(n,r.row,r.col);i.set(U_(o),o)}return i}function ef(n){let e=0;return n.forEach(t=>{e+=D_(t)}),e}function zh(n,e,t,i){const r=Xc(n,e,i),s=ef(r)-ef(t),o=Ln(n,e),a=Math.max(At.score.floor,o.resonance2+s),l=a-o.resonance2;return o.resonance2=a,l}function Hh(n,e){var i;const t=Ln(n,e);if(t.deck.length===0){if(t.discard.length===0)return null;t.deck=Wc(t.discard,n),t.discard=[]}return(i=t.deck.pop())!=null?i:null}function Il(n,e){const t=Ln(n,e);for(;t.hand.length<At.hand.max;){const i=Hh(n,e);if(i===null)break;t.hand.push(i)}}function qc(n,e,t){const i=Ln(n,e),r=i.hand.findIndex(o=>o.uid===t),s=i.hand[r];return i.hand.splice(r,1),i.discard.push(s),s}function Vr(n,e,t,i,r){if(!$c(n,e)||n.mainUsed)return!1;const s=Jr(n,e,t);if(s===null)return!1;const o=an(s.defId);return o===null||o.kind!=="star"||Ln(n,e).dust<o.lum?!1:Dl(n,i,r)}function Yo(n,e,t,i,r){if(!Vr(n,e,t,i,r))return{ok:!1,reason:"无法放置：检查星尘、手牌与目标格",delta2:0};const s=Jr(n,e,t),o=an(s.defId);if(o===null||o.kind!=="star")return{ok:!1,reason:"卡牌定义缺失",delta2:0};const a=Xc(n,e,[{row:i,col:r}]);qc(n,e,t),Ln(n,e).dust-=o.lum;const l={uid:s.uid,defId:s.defId,faction:e,row:i,col:r,hue:o.hue,lum:o.lum,ports:{...o.ports}};Ih(n,l);const c=zh(n,e,a,[{row:i,col:r}]);return n.mainUsed=!0,Fs(n,e),Ma(n,e,"place",`放置 ${o.name} 于 (${i+1},${r+1})`,c),ya(n),{ok:!0,reason:"",delta2:c}}function O_(n,e){return n.row===e.row&&n.col===e.col&&n.edge===e.edge&&n.hue===e.hue}function Ui(n,e,t){var a;const i=Jr(n,e,t);if(i===null)return[];const r=an(i.defId);if(r===null||r.kind!=="spell")return[];const s=[],o=[];for(let l=0;l<n.size;l+=1)for(let c=0;c<n.size;c+=1){const u=(a=An(n,l,c))==null?void 0:a.star;u!=null&&u.faction===e&&o.push({star:u,coord:{row:l,col:c}})}if(r.spell==="seal")for(let l=0;l<n.size;l+=1)for(let c=0;c<n.size;c+=1)Dl(n,l,c)&&s.push({row:l,col:c});else if(r.spell==="flare")for(const l of o)l.star.lum<3&&s.push({row:l.coord.row,col:l.coord.col});else if(r.spell==="bridge")for(const l of o)for(const c of Nr)l.star.ports[c]||s.push({row:l.coord.row,col:l.coord.col,edge:c});else if(r.spell==="pull")for(const l of o)for(const c of Nr){const u=Zr[c],f=l.coord.row+u.row,h=l.coord.col+u.col;Dl(n,f,h)&&s.push({row:l.coord.row,col:l.coord.col,edge:c})}else if(r.spell==="refract")for(const l of o)for(const c of kh)c!==l.star.hue&&s.push({row:l.coord.row,col:l.coord.col,hue:c});return s}function Ko(n,e,t,i){if(!$c(n,e)||n.spellUsed)return!1;const r=Jr(n,e,t);if(r===null)return!1;const s=an(r.defId);return s===null||s.kind!=="spell"||Ln(n,e).dust<s.cost?!1:Ui(n,e,t).some(o=>O_(o,i))}function Nl(n,e,t,i){if(!Ko(n,e,t,i))return{ok:!1,reason:"星术无合法目标或星尘不足",delta2:0};const r=Jr(n,e,t),s=an(r.defId);if(s===null||s.kind!=="spell")return{ok:!1,reason:"卡牌定义缺失",delta2:0};const o={row:i.row,col:i.col},a=s.spell==="seal"?new Map:Xc(n,e,[o]);qc(n,e,t),Ln(n,e).dust-=s.cost,n.spellUsed=!0;let l=[o],c="";if(s.spell==="flare"){const f=Tt(n,o.row,o.col);if(f===null)return{ok:!1,reason:"目标星卡不存在",delta2:0};f.lum=Math.min(3,f.lum+1),c=`辉耀：光度提升至 ${f.lum}`}else if(s.spell==="bridge"){const f=Tt(n,o.row,o.col);if(f===null||i.edge===void 0)return{ok:!1,reason:"目标星卡不存在",delta2:0};f.ports[i.edge]=!0,c=`星桥：开启 ${i.edge} 接口`}else if(s.spell==="refract"){const f=Tt(n,o.row,o.col);if(f===null||i.hue===void 0)return{ok:!1,reason:"目标星卡不存在",delta2:0};f.hue=i.hue,c=`折射：色相改为 ${i.hue}`}else if(s.spell==="pull"){if(Tt(n,o.row,o.col)===null||i.edge===void 0)return{ok:!1,reason:"目标星卡不存在",delta2:0};const h=Zr[i.edge],m={row:o.row+h.row,col:o.col+h.col},_=w_(n,o.row,o.col);if(_===null)return{ok:!1,reason:"目标星卡不存在",delta2:0};const g={uid:_.uid,defId:_.defId,faction:_.faction,row:m.row,col:m.col,hue:_.hue,lum:_.lum,ports:{..._.ports}};Ih(n,g),l=I_(n,[m,o]),c=`牵引：移动至 (${m.row+1},${m.col+1})`}else s.spell==="seal"&&(A_(n,o.row,o.col),c=`封锁：(${o.row+1},${o.col+1}) 封印 ${At.seal.turns} 回合`);const u=s.spell==="seal"?0:zh(n,e,a,l);return Fs(n,e),Ma(n,e,"spell",c,u),ya(n),{ok:!0,reason:"",delta2:u}}function jo(n,e,t){if(!$c(n,e)||n.swapUsed||Jr(n,e,t)===null)return!1;const i=Ln(n,e);return i.deck.length+i.discard.length>1}function tf(n,e,t){var s;if(!jo(n,e,t))return{ok:!1,reason:"本回合已弃抽，或牌库无可抽牌",delta2:0};const i=qc(n,e,t),r=Hh(n,e);return r!==null&&Ln(n,e).hand.push(r),n.swapUsed=!0,Ma(n,e,"swap",`弃抽：${i.uid} → ${(s=r==null?void 0:r.uid)!=null?s:"无"}`,0),{ok:!0,reason:"",delta2:0}}function Yc(n,e,t=!0){n.phase=e,n.mainUsed=!1,n.spellUsed=!1,n.swapUsed=!1;const i=Ln(n,e);t&&(i.dust=Math.min(At.dust.max,i.dust+At.dust.perTurn)),Il(n,e),Fs(n,e),ya(n)}function ya(n){n.phase!=="over"&&(n.player.completed.length>=n.taskCount?(n.phase="over",n.winner="player",n.reason="完成全部星契任务"):n.ai.completed.length>=n.taskCount&&(n.phase="over",n.winner="ai",n.reason="对手率先完成星契任务"))}function B_(n){var s,o;const e=[];for(let a=0;a<n.size;a+=1)for(let l=0;l<n.size;l+=1)((s=An(n,a,l))==null?void 0:s.star)!==null&&e.push({row:a,col:l});if(e.length===0)return;const t=Ju(e,n),i=(o=An(n,t.row,t.col))==null?void 0:o.star;if(i==null)return;const r=kh.filter(a=>a!==i.hue);i.hue=Ju(r,n),Ma(n,"player","storm",`星尘暴改写了 (${t.row+1},${t.col+1}) 的色相`,0),Fs(n,"player"),Fs(n,"ai"),ya(n)}function k_(n){if(n.phase!=="over"){if(n.turn+=1,n.turn>n.turnLimit){z_(n);return}Yc(n,"player"),n.stormEvery>0&&(n.turn-1)%n.stormEvery===0&&B_(n)}}function z_(n){if(n.phase==="over")return;const e=n.player,t=n.ai;e.resonance2>t.resonance2?(n.winner="player",n.reason="共鸣值领先"):e.resonance2<t.resonance2?(n.winner="ai",n.reason="共鸣值落后"):e.completed.length>t.completed.length?(n.winner="player",n.reason="同分，完成任务数领先"):e.completed.length<t.completed.length?(n.winner="ai",n.reason="同分，完成任务数落后"):(n.winner="draw",n.reason="共鸣值与任务数完全相同"),n.phase="over"}function Sa(n){const e=JSON.stringify(n);return JSON.parse(e)}function Vh(n,e,t){return(e[t].completed.length-n[t].completed.length)*At.ai.taskWeight*4}function Zo(n,e){const t=n[e],i=[];for(const r of t.hand){const s=an(r.defId);if(!(s===null||s.kind!=="star"||s.lum>t.dust))for(const o of Uh(n)){if(!Vr(n,e,r.uid,o.row,o.col))continue;const a=Sa(n),l=Yo(a,e,r.uid,o.row,o.col);l.ok&&i.push({uid:r.uid,coord:o,score:l.delta2+Vh(n,a,e)})}}return i.sort((r,s)=>s.score-r.score)}function Kc(n,e){const t=n[e];let i=null;for(const r of t.hand){const s=an(r.defId);if(!(s===null||s.kind!=="spell"||s.cost>t.dust))for(const o of Ui(n,e,r.uid)){if(!Ko(n,e,r.uid,o))continue;const a=Sa(n),l=Nl(a,e,r.uid,o);if(!l.ok)continue;const c=l.delta2+Vh(n,a,e);(i===null||c>i.score)&&(i={uid:r.uid,target:o,score:c})}}return i}function jc(n,e){const t=n[e];for(const i of t.hand)if(jo(n,e,i.uid))return i.uid;return null}function H_(n,e){var s,o,a,l,c;const t=(s=Zo(n,e)[0])!=null?s:null,i=Kc(n,e),r=t===null&&i===null?jc(n,e):null;return{placeUid:(o=t==null?void 0:t.uid)!=null?o:null,placeCoord:(a=t==null?void 0:t.coord)!=null?a:null,spellUid:(l=i==null?void 0:i.uid)!=null?l:null,spellTarget:(c=i==null?void 0:i.target)!=null?c:null,swapUid:r}}function V_(n,e){var a,l,c;const t=Zo(n,e).slice(0,At.ai.lookaheadSamples);let i=null;for(const u of t){const f=Sa(n);if(!Yo(f,e,u.uid,u.coord.row,u.coord.col).ok)continue;const m="player";Yc(f,m,!0);const _=Zo(f,m)[0],g=_===void 0?0:_.score,p=u.score-g*.5;(i===null||p>i.net)&&(i={uid:u.uid,coord:u.coord,net:p})}const r=i===null?null:i,s=Kc(n,e),o=r===null&&s===null?jc(n,e):null;return{placeUid:(a=r==null?void 0:r.uid)!=null?a:null,placeCoord:r===null?null:{row:r.coord.row,col:r.coord.col},spellUid:(l=s==null?void 0:s.uid)!=null?l:null,spellTarget:(c=s==null?void 0:s.target)!=null?c:null,swapUid:o}}function G_(n,e){var o,a,l,c,u,f,h;const t=Zo(n,e).slice(0,At.ai.simTopK);let i=(o=t[0])!=null?o:null;if(t.length>1){const m=t.map(p=>Math.max(.5,p.score+At.ai.taskWeight)),_=m.reduce((p,d)=>p+d,0);let g=Ul(n)*_;i=(a=t[t.length-1])!=null?a:null;for(let p=0;p<t.length;p+=1)if(g-=m[p],g<=0){i=(l=t[p])!=null?l:null;break}Ul(n)<At.ai.simNoise&&(i=(c=t[Gc(n,0,t.length-1)])!=null?c:null)}const r=Kc(n,e),s=i===null&&r===null?jc(n,e):null;return{placeUid:(u=i==null?void 0:i.uid)!=null?u:null,placeCoord:i===null?null:{row:i.coord.row,col:i.coord.col},spellUid:(f=r==null?void 0:r.uid)!=null?f:null,spellTarget:(h=r==null?void 0:r.target)!=null?h:null,swapUid:s}}const Li=[{id:"level-1",name:"观星初阶",size:4,aiKind:"greedy",turnLimit:12,taskCount:2,initialSeals:[],stormEvery:0,desc:"4×4 教学星盘，贪心 AI。先完成 2 个星契即可获胜。"},{id:"level-2",name:"潮汐回廊",size:5,aiKind:"lookahead",turnLimit:16,taskCount:3,initialSeals:[{row:1,col:1},{row:3,col:3}],stormEvery:0,desc:"5×5 星盘，两处封锁格，AI 会做一步预判。"},{id:"level-3",name:"日蚀之境",size:5,aiKind:"sim",turnLimit:14,taskCount:3,initialSeals:[],stormEvery:3,desc:"每 3 个玩家回合触发星尘暴，随机改写一格色相；AI 使用加权随机模拟。"}];function Gh(n){var e;return(e=Li.find(t=>t.id===n))!=null?e:null}function nf(n){return{faction:n,dust:At.dust.start,deck:[],hand:[],discard:[],resonance2:At.score.floor,tasks:[],completed:[]}}function rf(n,e){const t=Nh.map(i=>({uid:`${n}-${i.id}`,defId:i.id}));return Wc(t,e)}function W_(n,e){var s;const t=(s=Gh(n))!=null?s:Li[0],r={seed:Date.now()>>>0,rngCursor:0,levelId:t.id,size:t.size,taskCount:t.taskCount,turnLimit:t.turnLimit,stormEvery:t.stormEvery,board:E_(t.size),player:nf("player"),ai:nf("ai"),turn:1,phase:"player",mainUsed:!1,spellUsed:!1,swapUsed:!1,winner:null,reason:"",log:[]};r.player.tasks=Qu(r,"player",t.taskCount),r.ai.tasks=Qu(r,"ai",t.taskCount),r.player.deck=rf("player",r),r.ai.deck=rf("ai",r),Il(r,"player"),Il(r,"ai");for(const o of t.initialSeals){const a=r.board[o.row],l=a==null?void 0:a[o.col];l!==void 0&&(l.sealedUntilPlayerTurn=r.turn+At.seal.turns)}return r}function sf(n){const e=n/At.score.displayScale;return Number.isInteger(e)?String(e):e.toFixed(1)}const Zc="star-pact.save.v1",Wh="star-pact.progress.v1",$h="star-pact.settings.v1",Xh=1;function Jc(n){try{const e=localStorage.getItem(n);return e===null?null:JSON.parse(e)}catch{return null}}function Qc(n,e){try{localStorage.setItem(n,JSON.stringify(e))}catch{}}function $_(n){const e={version:Xh,state:n,savedAt:Date.now()};Qc(Zc,e)}function eu(){const n=Jc(Zc);if(n===null||n.version!==Xh)return null;const e=n.state;return e===null||typeof e!="object"||!Array.isArray(e.board)||e.player===void 0||e.ai===void 0?null:e}function X_(){return eu()!==null}function q_(){try{localStorage.removeItem(Zc)}catch{}}function Y_(){return{unlocked:["level-1"],best:{}}}function K_(){const n=Jc(Wh);return n===null||!Array.isArray(n.unlocked)?Y_():(n.unlocked.includes("level-1")||n.unlocked.push("level-1"),(n.best===null||typeof n.best!="object")&&(n.best={}),n)}function of(n){Qc(Wh,n)}function j_(){return{quality:"high",sound:!0}}function af(){const n=Jc($h);return n===null?j_():{quality:n.quality==="low"?"low":"high",sound:n.sound!==!1}}function lf(n){Qc($h,n)}function ls(n){return n.phase}const kt=S_("game",()=>{const n=We("menu"),e=We(null),t=We(null),i=We(null),r=We(""),s=We(!1),o=We(!1),a=We(0),l=We(K_()),c=We(af()),u=ke(()=>e.value===null?null:Gh(e.value.levelId)),f=ke(()=>e.value===null?"0":sf(e.value.player.resonance2)),h=ke(()=>e.value===null?"0":sf(e.value.ai.resonance2)),m=ke(()=>X_());function _(F){n.value=F,r.value=""}function g(){c.value=af()}function p(){e.value!==null&&$_(e.value)}function d(F){if(!l.value.unlocked.includes(F)){r.value="该关卡尚未解锁";return}e.value=W_(F),t.value=null,i.value=null,o.value=!1,a.value=0,r.value="玩家回合：放置一枚星卡，或先施展星术。",p(),n.value="game"}function S(){const F=eu();if(F===null){r.value="没有可读取的存档";return}e.value=F,t.value=null,i.value=null,o.value=F.phase==="over",r.value="已读取本地存档。",n.value="game"}function M(F){const B=e.value;if(B===null||B.phase!=="player")return;const le=B.player.hand.find(he=>he.uid===F);if(le===void 0)return;const ce=an(le.defId);if(ce!==null)if(ce.kind==="spell"){if(Ui(B,"player",F).length===0){r.value=`${ce.name} 当前没有合法目标，不可打出。`;return}t.value=null,i.value=F,r.value=`已选择 ${ce.name}：点击星盘上的目标，或从右侧目标列表选择。`}else t.value=F,i.value=null,r.value=`已选择 ${ce.name}：点击空格放置。`}function y(F,B){return F.ok?(a.value=F.delta2,r.value=B,!0):(r.value=F.reason,!1)}function R(F){var Le,He,te;const B=e.value,le=i.value;if(B===null||le===null||B.phase!=="player")return;if(!Ko(B,"player",le,F)){r.value="该目标不合法，星术未消耗。";return}const ce=an((He=(Le=B.player.hand.find(j=>j.uid===le))==null?void 0:Le.defId)!=null?He:""),he=Nl(B,"player",le,F);y(he,`${(te=ce==null?void 0:ce.name)!=null?te:"星术"} 已结算，收益 ${he.delta2}。`)&&(i.value=null),E(),p()}function A(F){var ce,he,Le;const B=e.value;if(B===null||B.phase!=="player")return;if(i.value!==null){const te=Ui(B,"player",i.value).find(j=>j.row===F.row&&j.col===F.col);if(te===void 0){r.value="该格不是此星术的合法目标。";return}R(te);return}if(t.value!==null){const He=an((he=(ce=B.player.hand.find(j=>j.uid===t.value))==null?void 0:ce.defId)!=null?he:"");if(!Vr(B,"player",t.value,F.row,F.col)){r.value="无法放置：星尘不足、目标格被封锁或已有星卡。";return}const te=Yo(B,"player",t.value,F.row,F.col);y(te,`${(Le=He==null?void 0:He.name)!=null?Le:"星卡"} 落位，收益 ${te.delta2}。`)&&(t.value=null),E(),p();return}const le=Tt(B,F.row,F.col);le!==null&&le.faction==="player"&&(r.value=`己方星卡：光度 ${le.lum}，色相 ${le.hue}。可对其施展星术。`)}function C(){var ce;const F=e.value;if(F===null||F.phase!=="player")return;const B=(ce=t.value)!=null?ce:i.value;if(B===null||!jo(F,"player",B)){r.value="本回合已弃抽，或牌库无可抽牌。";return}const le=tf(F,"player",B);y(le,"已弃 1 张并抽 1 张（不消耗星尘）。")&&(t.value=null,i.value=null),p()}function D(){const F=e.value,B=i.value;return F===null||B===null?[]:Ui(F,"player",B)}function E(){var B;const F=e.value;if(!(F===null||F.phase!=="over")){if(o.value=!0,F.winner==="player"){l.value.best[F.levelId]=Math.max((B=l.value.best[F.levelId])!=null?B:0,F.player.resonance2);const le=Li.findIndex(he=>he.id===F.levelId),ce=Li[le+1];ce!==void 0&&!l.value.unlocked.includes(ce.id)&&l.value.unlocked.push(ce.id),of(l.value)}p()}}async function x(){var B,le;const F=e.value;if(!(F===null||F.phase!=="player")){if(t.value=null,i.value=null,s.value=!0,r.value="对手正在观星…",await new Promise(ce=>setTimeout(ce,320)),Yc(F,"ai",F.turn>1),ls(F)!=="over"){const ce=(le=(B=u.value)==null?void 0:B.aiKind)!=null?le:"greedy",he=ce==="lookahead"?V_(F,"ai"):ce==="sim"?G_(F,"ai"):H_(F,"ai");he.placeUid!==null&&he.placeCoord!==null&&Vr(F,"ai",he.placeUid,he.placeCoord.row,he.placeCoord.col)&&Yo(F,"ai",he.placeUid,he.placeCoord.row,he.placeCoord.col),ls(F)!=="over"&&he.spellUid!==null&&he.spellTarget!==null&&Ko(F,"ai",he.spellUid,he.spellTarget)&&Nl(F,"ai",he.spellUid,he.spellTarget),ls(F)!=="over"&&he.swapUid!==null&&jo(F,"ai",he.swapUid)&&tf(F,"ai",he.swapUid)}ls(F)!=="over"&&k_(F),s.value=!1,r.value=ls(F)==="over"?`对局结束：${F.reason}`:`第 ${F.turn} 回合：轮到玩家。`,E(),p()}}function L(){if(e.value===null)return;const F=Sa(e.value);r.value=`调试：seed=${F.seed}，游标=${F.rngCursor}，回合=${F.turn}`}function U(){const F=e.value;if(F===null)return;const B=Li.findIndex(ce=>ce.id===F.levelId),le=Li[B+1];if(le===void 0||!l.value.unlocked.includes(le.id)){o.value=!1,_("levels");return}o.value=!1,d(le.id)}function I(){const F=e.value;F!==null&&(o.value=!1,d(F.levelId))}function z(){q_(),l.value={unlocked:["level-1"],best:{}},of(l.value),e.value=null,o.value=!1,_("menu")}function $(F){c.value.quality=F,lf(c.value)}function H(){c.value.sound=!c.value.sound,lf(c.value)}return{route:n,game:e,selectedUid:t,pendingSpellUid:i,message:r,thinking:s,resultOpen:o,lastDelta:a,progress:l,settings:c,level:u,playerScore:f,aiScore:h,canContinue:m,setRoute:_,restoreSettings:g,startLevel:d,continueGame:S,selectCard:M,clickCell:A,castTarget:R,swapSelected:C,legalTargetsForSelected:D,endTurn:x,nextLevel:U,retry:I,resetAll:z,setQuality:$,toggleSound:H,simulateDebug:L}});let pr=null,Cs=null,qh=!0,cf=!1;function Z_(){var e,t;if(typeof window=="undefined")return null;const n=globalThis;return(t=(e=n.AudioContext)!=null?e:n.webkitAudioContext)!=null?t:null}function Yh(){if(pr!==null)return pr;const n=Z_();if(n===null)return null;try{return pr=new n,Cs=pr.createGain(),Cs.gain.value=.42,Cs.connect(pr.destination),pr}catch{return null}}function J_(){if(!qh)return null;const n=Yh();return n===null?null:(n.state==="suspended"&&n.resume().catch(()=>{}),n)}function Q_(){if(cf||typeof document=="undefined")return;cf=!0;const n=()=>{const e=Yh();e!==null&&e.state==="suspended"&&e.resume().catch(()=>{}),document.removeEventListener("pointerdown",n,!0),document.removeEventListener("keydown",n,!0)};document.addEventListener("pointerdown",n,!0),document.addEventListener("keydown",n,!0)}function ev(n){qh=n}function tv(n,e,t){var r,s,o;const i=n.currentTime;for(const a of t){const l=n.createOscillator(),c=n.createGain();l.type=(r=a.type)!=null?r:"sine";const u=i+a.start;l.frequency.setValueAtTime(a.freq,u),a.to!==void 0&&l.frequency.exponentialRampToValueAtTime(Math.max(1,a.to),u+a.dur);const f=(s=a.gain)!=null?s:.12,h=(o=a.attack)!=null?o:.006;c.gain.setValueAtTime(1e-4,u),c.gain.exponentialRampToValueAtTime(f,u+h),c.gain.exponentialRampToValueAtTime(1e-4,u+a.dur),l.connect(c),c.connect(e),l.start(u),l.stop(u+a.dur+.02)}}const nv={click:[{freq:1500,to:2200,start:0,dur:.06,type:"triangle",gain:.1}],select:[{freq:523,start:0,dur:.09,type:"sine",gain:.1},{freq:784,start:.07,dur:.12,type:"sine",gain:.09}],place:[{freq:190,to:120,start:0,dur:.24,type:"sine",gain:.17},{freq:380,start:0,dur:.18,type:"sine",gain:.05}],spell:[{freq:420,to:1180,start:0,dur:.22,type:"triangle",gain:.1}],task:[{freq:659,start:0,dur:.1,type:"sine",gain:.1},{freq:880,start:.07,dur:.1,type:"sine",gain:.1},{freq:1318,start:.14,dur:.12,type:"sine",gain:.09}],win:[{freq:523,start:0,dur:.11,type:"triangle",gain:.1},{freq:659,start:.06,dur:.11,type:"triangle",gain:.1},{freq:784,start:.12,dur:.11,type:"triangle",gain:.1},{freq:1047,start:.18,dur:.12,type:"triangle",gain:.1}],lose:[{freq:392,start:0,dur:.13,type:"sine",gain:.11},{freq:330,start:.08,dur:.13,type:"sine",gain:.1},{freq:262,start:.16,dur:.13,type:"sine",gain:.1}]};function Qr(n){const e=J_();e===null||Cs===null||tv(e,Cs,nv[n])}const Kh=""+new URL("menu-nebula.png",import.meta.url).href,iv=""+new URL("menu-relic.png",import.meta.url).href,rv={class:"menu"},sv={class:"topbar"},ov={class:"topbar-right"},av={class:"save-status"},lv={class:"middle"},cv={class:"hero"},uv={class:"relic-wrap","aria-hidden":"true"},fv={key:0,class:"relic-img",src:iv,alt:""},dv={class:"relic-rings",viewBox:"0 0 460 460"},hv={class:"rings-rot"},pv=["transform"],mv={class:"button-group","aria-label":"主菜单"},gv=["onClick","onFocus"],_v=It({__name:"MainMenuView",setup(n){const e=kt();let t=!1;const i=ke(()=>{if(!e.canContinue)return"无存档";const U=eu();if(U===null)return"无存档";const I=Li.findIndex($=>$.id===U.levelId);return`存档 · 关卡 ${I>=0?I+1:U.levelId.replace(/\D/g,"")||"?"}`}),r=ke(()=>{const U=[];return e.canContinue&&U.push({key:"continue",label:"继续游戏",primary:!1,modal:null}),U.push({key:"start",label:"开始游戏",primary:!0,modal:null},{key:"howto",label:"玩法说明",primary:!1,modal:"howto"},{key:"settings",label:"设置",primary:!1,modal:null},{key:"about",label:"关于",primary:!1,modal:"about"}),U}),s=We(-1),o=We(null),a=We(null);let l=0;function c(U){U.key==="continue"?e.continueGame():U.key==="start"?e.setRoute("levels"):U.key==="settings"?e.setRoute("settings"):U.key==="score"?e.setRoute("score"):U.modal!==null&&u(U.modal)}function u(U){o.value=U,zr(()=>{var I,z;(z=(I=a.value)==null?void 0:I.querySelector(".modal-close"))==null||z.focus()})}function f(){const U=a.value;return U===null?[]:Array.from(U.querySelectorAll('button, a[href], [tabindex]:not([tabindex="-1"])')).filter(I=>!I.hasAttribute("disabled"))}function h(){const U=document.activeElement instanceof HTMLElement?document.activeElement:null;o.value=null,zr(()=>{const I=U!==null&&U.isConnected?U:document.querySelector(".nav-item");I==null||I.focus()})}function m(U,I){const z=r.value[U];if(z===void 0)return;const $=I!==void 0;Qr("click"),$&&C(I.clientX,I.clientY),window.clearTimeout(l),$&&!t?l=window.setTimeout(()=>c(z),260):c(z)}function _(U){var z;if(o.value!==null){if(U.key==="Escape")U.preventDefault(),h();else if(U.key==="Tab"){const $=f();if($.length===0)return;const H=$[0],F=$[$.length-1],B=document.activeElement;U.shiftKey&&B===H?(U.preventDefault(),F.focus()):!U.shiftKey&&B===F&&(U.preventDefault(),H.focus())}return}const I=r.value;if(I.length!==0)if(U.key==="ArrowDown"||U.key==="ArrowUp"){U.preventDefault();const $=s.value,H=U.key==="ArrowDown"?($+1)%I.length:($-1+I.length)%I.length;s.value=H,(z=document.querySelectorAll(".nav-item")[H])==null||z.focus()}else U.key==="Enter"&&s.value>=0&&(U.preventDefault(),m(s.value))}const g=We(null),p=We(null);let d=0,S=[],M=[],y=0,R=0;function A(U){const I=U.getBoundingClientRect(),z=Math.min(window.devicePixelRatio||1,2);y=I.width,R=I.height,U.width=Math.floor(y*z),U.height=Math.floor(R*z);const $=U.getContext("2d");$!==null&&$.setTransform(z,0,0,z,0,0);const H=Math.round(y*R/9e3),F=Math.min(Math.max(H,120),240);S=Array.from({length:F},()=>({x:Math.random()*y,y:Math.random()*R,r:Math.random()*1.4+.3,base:Math.random()*.45+.2,phase:Math.random()*Math.PI*2,speed:Math.random()*.001+3e-4,drift:Math.random()*.012+.003}))}function C(U,I){if(t)return;const z=g.value;if(z===null)return;const $=z.getBoundingClientRect(),H=U-$.left,F=I-$.top;for(let B=0;B<26;B+=1){const le=Math.PI*2*B/26+Math.random()*.3,ce=Math.random()*1.6+.6,he=Math.floor(Math.random()*24+30);M.push({x:H,y:F,vx:Math.cos(le)*ce,vy:Math.sin(le)*ce,life:he,maxLife:he,r:Math.random()*1.6+.6})}}function D(U){const I=g.value;if(I===null)return;const z=I.getContext("2d");if(z!==null){z.clearRect(0,0,y,R);for(const $ of S){t||($.y-=$.drift,$.y<-2&&($.y=R+2,$.x=Math.random()*y));const H=t?$.base:$.base+Math.sin(U*$.speed+$.phase)*.26;z.beginPath(),z.arc($.x,$.y,$.r,0,Math.PI*2),z.fillStyle=`rgba(214, 228, 255, ${Math.max(H,.04).toFixed(3)})`,z.fill()}if(M.length>0){const $=[];for(const H of M){if(H.x+=H.vx,H.y+=H.vy,H.vx*=.97,H.vy*=.97,H.life-=1,H.life<=0)continue;const F=H.life/H.maxLife;z.beginPath(),z.arc(H.x,H.y,H.r,0,Math.PI*2),z.fillStyle=`rgba(190, 170, 255, ${(F*.85).toFixed(3)})`,z.fill(),$.push(H)}M=$}}}function E(U){D(U),d=window.requestAnimationFrame(E)}function x(U){const I=p.value;if(I===null||t)return;const z=(U.clientX/window.innerWidth-.5)*14,$=(U.clientY/window.innerHeight-.5)*10;I.style.transform=`translate3d(${(-z).toFixed(2)}px, ${(-$).toFixed(2)}px, 0)`}function L(){const U=g.value;U!==null&&(A(U),t&&D(0))}return Cn(()=>{t=window.matchMedia("(prefers-reduced-motion: reduce)").matches;{const U=g.value;U!==null&&(A(U),t?D(0):d=window.requestAnimationFrame(E))}window.addEventListener("pointermove",x),window.addEventListener("resize",L),window.addEventListener("keydown",_)}),Pn(()=>{window.cancelAnimationFrame(d),window.clearTimeout(l),window.removeEventListener("pointermove",x),window.removeEventListener("resize",L),window.removeEventListener("keydown",_)}),(U,I)=>(Me(),Re("div",rv,[I[9]||(I[9]=Lr('<div class="layer-gradient" aria-hidden="true" data-v-39532fa5></div><img class="layer-nebula" src="'+Kh+'" alt="" aria-hidden="true" data-v-39532fa5><div class="layer-bokeh" aria-hidden="true" data-v-39532fa5><span class="bokeh bokeh-a" data-v-39532fa5></span><span class="bokeh bokeh-b" data-v-39532fa5></span><span class="bokeh bokeh-c" data-v-39532fa5></span></div>',3)),(Me(),Re("div",{key:0,ref_key:"starLayer",ref:p,class:"layer-stars"},[N("canvas",{ref_key:"canvasRef",ref:g,class:"stars-canvas"},null,512)],512)),I[10]||(I[10]=N("div",{class:"layer-vignette","aria-hidden":"true"},null,-1)),I[11]||(I[11]=N("div",{class:"layer-noise","aria-hidden":"true"},null,-1)),N("header",sv,[I[3]||(I[3]=N("div",{class:"topbar-left"},null,-1)),N("div",ov,[N("span",av,De(i.value),1),N("button",{class:"gear-btn",type:"button","aria-label":"设置",onClick:I[0]||(I[0]=z=>bt(e).setRoute("settings"))},[...I[2]||(I[2]=[N("svg",{viewBox:"0 0 16 16","aria-hidden":"true"},[N("path",{d:"M8 5.1 A2.9 2.9 0 1 0 8 10.9 A2.9 2.9 0 1 0 8 5.1 M8 1.4 V3 M8 13 V14.6 M1.4 8 H3 M13 8 H14.6 M3.3 3.3 L4.4 4.4 M11.6 11.6 L12.7 12.7 M12.7 3.3 L11.6 4.4 M4.4 11.6 L3.3 12.7",fill:"none",stroke:"currentColor","stroke-width":"1.2","stroke-linecap":"round","stroke-linejoin":"round"})],-1)])])])]),N("main",lv,[N("div",cv,[N("div",uv,[(Me(),Re("img",fv)),(Me(),Re("svg",dv,[N("g",hv,[I[4]||(I[4]=N("circle",{cx:"230",cy:"230",r:"192",fill:"none",stroke:"rgba(183,156,255,0.22)","stroke-width":"1"},null,-1)),I[5]||(I[5]=N("circle",{cx:"230",cy:"230",r:"212",fill:"none",stroke:"rgba(127,232,224,0.14)","stroke-width":"1"},null,-1)),(Me(),Re(ft,null,on(12,z=>N("line",{key:z,x1:"230",y1:"26",x2:"230",y2:"14",stroke:"rgba(183,156,255,0.3)","stroke-width":"1",transform:`rotate(${z*30} 230 230)`},null,8,pv)),64))])]))]),I[6]||(I[6]=Lr('<div class="title-block" data-v-39532fa5><p class="eyebrow" data-v-39532fa5>STAR PACT</p><h1 class="title" data-v-39532fa5>星轨契约</h1><svg class="title-orbit" viewBox="0 0 420 110" aria-hidden="true" data-v-39532fa5><ellipse cx="210" cy="55" rx="198" ry="30" fill="none" stroke="rgba(183,156,255,0.2)" stroke-width="1" data-v-39532fa5></ellipse><circle r="2.6" fill="rgba(200,220,255,0.85)" data-v-39532fa5><animateMotion dur="16s" repeatCount="indefinite" path="M 12,55 A 198,30 0 1,1 408,55 A 198,30 0 1,1 12,55" data-v-39532fa5></animateMotion></circle></svg><p class="subtitle" data-v-39532fa5>在夜空中连线，而非互相伤害</p></div>',1))])]),N("nav",mv,[(Me(!0),Re(ft,null,on(r.value,(z,$)=>(Me(),Re("button",{key:z.key,class:Je(["nav-item glass-btn",{primary:z.primary,selected:s.value===$}]),type:"button",onClick:H=>m($,H),onFocus:H=>s.value=$},De(z.label),43,gv))),128))]),I[12]||(I[12]=N("footer",{class:"bottom"},[N("p",{class:"version"},"v2.0 · 键盘 ↑↓ 选择 / Enter 确认")],-1)),o.value!==null?(Me(),Re("div",{key:1,class:"modal-mask",onClick:u_(h,["self"])},[N("section",{ref_key:"modalPanel",ref:a,class:"modal-panel glass-btn",role:"dialog","aria-modal":"true","aria-labelledby":"modal-title"},[o.value==="howto"?(Me(),Re(ft,{key:0},[I[7]||(I[7]=Lr('<h2 id="modal-title" class="modal-title" data-v-39532fa5>玩法说明</h2><div class="rules" data-v-39532fa5><section class="rule-sec" data-v-39532fa5><h3 data-v-39532fa5>回合与行动</h3><p data-v-39532fa5>每回合可执行 1 次主行动（放置一枚星卡）+ 1 次可选星术行动，另有 1 次免费的弃牌重抽。完成后结束回合，双方轮流观星。</p></section><section class="rule-sec" data-v-39532fa5><h3 data-v-39532fa5>星尘经济</h3><p data-v-39532fa5>星尘是唯一资源：开局 3，每回合 +2，上限 8，可跨回合累积。星卡费用等于光度（1~3），星术各有费用；无生命值、不互相攻击。</p></section><section class="rule-sec" data-v-39532fa5><h3 data-v-39532fa5>接口连通</h3><p data-v-39532fa5>每张星卡有上下左右四个接口。只有相邻两枚星卡朝向彼此的接口都开启时才连通，同色或异色都可相连，形成连通块。</p></section><section class="rule-sec" data-v-39532fa5><h3 data-v-39532fa5>共鸣计分</h3><p data-v-39532fa5>连通块得分 = 光度总和 ×(1 + 0.5×(星数−1))，全同色再翻倍。本次收益为新块减旧块，累加为共鸣值（最低为 0）。大块、同色、高光度最优。</p></section><section class="rule-sec" data-v-39532fa5><h3 data-v-39532fa5>星术五类</h3><p data-v-39532fa5>折射改色相、牵引移位、辉耀提升光度、封锁空格两回合、星桥开启接口。无合法目标时星术不可打出，也不消耗行动。</p></section><section class="rule-sec" data-v-39532fa5><h3 data-v-39532fa5>胜负条件</h3><p data-v-39532fa5>率先完成本关规定的全部星契任务即获胜；回合耗尽则比共鸣值，同分比任务数，仍相同为平局。达成目标解锁下一关。</p></section></div>',2))],64)):(Me(),Re(ft,{key:1},[I[8]||(I[8]=Lr('<h2 id="modal-title" class="modal-title" data-v-39532fa5>关于</h2><p class="about-line about-brand" data-v-39532fa5>星轨契约 · Star Pact</p><p class="about-line" data-v-39532fa5>版本：v2.0</p><p class="about-line" data-v-39532fa5>技术栈：Vue 3 + TypeScript + Vite + Three.js（WebGL / GLSL）</p><p class="about-line" data-v-39532fa5>源码：gitee.com/zp2006/star_pact</p><p class="about-line about-note" data-v-39532fa5>原创策略卡牌课程作业。以连线成座、共鸣计分代替传统掉血对战，探索「合作式竞逐」的星空美学。</p>',6)),N("button",{class:"about-link",type:"button",onClick:I[1]||(I[1]=z=>{h(),bt(e).setRoute("score")})}," 查看评分信息 → ")],64)),N("button",{class:"modal-close",type:"button",onClick:h},"关闭")],512)])):Jt("",!0)]))}}),Ft=(n,e)=>{const t=n.__vccOpts||n;for(const[i,r]of e)t[i]=r;return t},vv=Ft(_v,[["__scopeId","data-v-39532fa5"]]);function es(n){const e=n.getContext("2d");let t=0,i=0,r=[],s=0,o=!1;function a(){const f=n.getBoundingClientRect(),h=Math.min(window.devicePixelRatio||1,2);t=f.width,i=f.height,n.width=Math.floor(t*h),n.height=Math.floor(i*h),e!==null&&e.setTransform(h,0,0,h,0,0)}function l(f,h,m="190, 170, 255",_=26){if(o||e===null)return;const g=window.innerWidth<640?Math.max(6,Math.round(_*.55)):_;for(let p=0;p<g;p+=1){const d=Math.PI*2*p/g+Math.random()*.3,S=Math.random()*1.6+.6,M=Math.floor(Math.random()*24+30);r.push({x:f,y:h,vx:Math.cos(d)*S,vy:Math.sin(d)*S,life:M,maxLife:M,r:Math.random()*1.6+.6,color:m})}}function c(){if(e===null||(e.clearRect(0,0,t,i),r.length===0))return;const f=[];for(const h of r){if(h.x+=h.vx,h.y+=h.vy,h.vx*=.97,h.vy*=.97,h.life-=1,h.life<=0)continue;const m=h.life/h.maxLife;e.beginPath(),e.arc(h.x,h.y,h.r,0,Math.PI*2),e.fillStyle=`rgba(${h.color}, ${(m*.85).toFixed(3)})`,e.fill(),f.push(h)}r=f}function u(){c(),s=window.requestAnimationFrame(u)}return a(),o||(s=window.requestAnimationFrame(u)),{burst:l,resize:a,setReduceMotion(f){o=f,o?(window.cancelAnimationFrame(s),s=0,r=[],e!==null&&e.clearRect(0,0,t,i)):s===0&&(s=window.requestAnimationFrame(u))},destroy(){window.cancelAnimationFrame(s),r=[]}}}const xv={class:"level-select"},Mv={class:"topbar"},yv={class:"map-stage"},Sv={class:"star-track",viewBox:"0 0 100 100",preserveAspectRatio:"none","aria-hidden":"true"},Ev={class:"track-desktop"},bv=["x1","y1","x2","y2"],Tv={class:"track-mobile"},wv=["x1","y1","x2","y2"],Av={class:"cards"},Rv=["disabled","aria-pressed","onClick"],Cv={class:"card-head"},Pv={class:"title-wrap"},Lv={class:"name"},Dv={key:0,class:"best-badge"},Uv={key:1,class:"lock-badge","aria-label":"未解锁"},Iv={class:"desc"},Nv={key:0,class:"enter-hint","aria-hidden":"true"},Fv={class:"card-foot"},Ov={class:"params"},Bv={class:"param"},kv={class:"param"},zv={class:"param"},Hv={key:0,class:"best-foot"},Vv=It({__name:"LevelSelectView",setup(n){const e=kt(),t=We(null),i=We(null);let r=null,s=null;function o(_){return e.progress.unlocked.includes(_)}const a=["教学","标准","挑战"],l=["teach","standard","challenge"],c=ke(()=>Li.map((_,g)=>{var p,d,S;return{level:_,index:g,open:o(_.id),best:(p=e.progress.best[_.id])!=null?p:0,difficulty:(d=a[g])!=null?d:"标准",difficultyClass:(S=l[g])!=null?S:"standard"}})),u=ke(()=>c.value.slice(1).map((_,g)=>{var p;return{id:g,lit:_.open&&((p=c.value[g])==null?void 0:p.open)===!0}})),f=ke(()=>{var _,g,p,d;return[{id:0,lit:(g=(_=u.value[0])==null?void 0:_.lit)!=null?g:!1,dx1:37.5,dy1:16.7,dx2:62.5,dy2:50,mx1:50,my1:16.7,mx2:50,my2:50},{id:1,lit:(d=(p=u.value[1])==null?void 0:p.lit)!=null?d:!1,dx1:62.5,dy1:50,dx2:37.5,dy2:83.3,mx1:50,my1:50,mx2:50,my2:83.3}]});function h(_,g){if(o(_)){if(g.detail>0&&i.value!==null&&r!==null){const p=i.value.getBoundingClientRect();r.burst(g.clientX-p.left,g.clientY-p.top,"255, 217, 138",20)}if(t.value!==_){t.value=_;return}e.startLevel(_)}}function m(_){r==null||r.setReduceMotion(_.matches)}return Cn(()=>{s=window.matchMedia("(prefers-reduced-motion: reduce)"),i.value!==null&&(r=es(i.value),r.setReduceMotion(s.matches)),s.addEventListener("change",m)}),Pn(()=>{r==null||r.destroy(),r=null,s==null||s.removeEventListener("change",m),s=null}),(_,g)=>(Me(),Re("div",xv,[g[11]||(g[11]=N("div",{class:"layer-gradient","aria-hidden":"true"},null,-1)),g[12]||(g[12]=N("img",{class:"layer-nebula",src:Kh,alt:"","aria-hidden":"true"},null,-1)),g[13]||(g[13]=N("div",{class:"layer-stars","aria-hidden":"true"},null,-1)),N("canvas",{ref_key:"canvasRef",ref:i,class:"layer-dust","aria-hidden":"true"},null,512),g[14]||(g[14]=N("div",{class:"layer-vignette","aria-hidden":"true"},null,-1)),N("header",Mv,[N("button",{class:"back-top",type:"button",onClick:g[0]||(g[0]=p=>bt(e).setRoute("menu"))},[...g[1]||(g[1]=[N("svg",{viewBox:"0 0 16 16","aria-hidden":"true"},[N("path",{d:"M10 3 L5 8 L10 13",fill:"none",stroke:"currentColor","stroke-width":"1.4","stroke-linecap":"round","stroke-linejoin":"round"})],-1),Bn(" 返回主菜单 ",-1)])]),g[2]||(g[2]=N("div",{class:"heading"},[N("span",{class:"eyebrow"},"SECTOR CHART · 星域图"),N("h1",null,"选择星域"),N("p",null,"沿星轨前行，逐一点亮夜空")],-1)),g[3]||(g[3]=N("span",{class:"topbar-spacer","aria-hidden":"true"},null,-1))]),N("main",yv,[(Me(),Re("svg",Sv,[N("g",Ev,[(Me(!0),Re(ft,null,on(f.value,p=>(Me(),Re("line",{key:`d-${p.id}`,class:Je(["track-seg",p.lit?"lit":"dark"]),x1:p.dx1,y1:p.dy1,x2:p.dx2,y2:p.dy2,"vector-effect":"non-scaling-stroke"},null,10,bv))),128))]),N("g",Tv,[(Me(!0),Re(ft,null,on(f.value,p=>(Me(),Re("line",{key:`m-${p.id}`,class:Je(["track-seg",p.lit?"lit":"dark"]),x1:p.mx1,y1:p.my1,x2:p.mx2,y2:p.my2,"vector-effect":"non-scaling-stroke"},null,10,wv))),128))])])),N("div",Av,[(Me(!0),Re(ft,null,on(c.value,p=>(Me(),Re("button",{key:p.level.id,type:"button",class:Je(["level-card",{locked:!p.open,selected:t.value===p.level.id&&p.open}]),disabled:!p.open,"aria-pressed":t.value===p.level.id&&p.open,style:ti({"--i":String(p.index)}),onClick:d=>h(p.level.id,d)},[g[10]||(g[10]=N("span",{class:"node-ring","aria-hidden":"true"},null,-1)),N("span",Cv,[N("span",Pv,[N("span",Lv,De(p.level.name),1),N("span",{class:Je(["difficulty",p.difficultyClass])},De(p.difficulty),3)]),p.open?(Me(),Re("span",Dv,[g[4]||(g[4]=Bn(" 最佳 ",-1)),N("strong",null,De(p.best),1)])):(Me(),Re("span",Uv,[...g[5]||(g[5]=[N("svg",{viewBox:"0 0 16 16","aria-hidden":"true"},[N("rect",{x:"3.5",y:"7",width:"9",height:"7",rx:"1.6",fill:"none",stroke:"currentColor","stroke-width":"1.2"}),N("path",{d:"M5.5 7 V5 A2.5 2.5 0 0 1 10.5 5 V7",fill:"none",stroke:"currentColor","stroke-width":"1.2","stroke-linecap":"round"})],-1),Bn(" 未解锁 ",-1)])]))]),N("span",Iv,De(p.level.desc),1),p.open?(Me(),Re("span",Nv,"进入星域 →")):Jt("",!0),N("span",Fv,[N("span",Ov,[N("span",Bv,[g[6]||(g[6]=N("svg",{viewBox:"0 0 16 16","aria-hidden":"true"},[N("rect",{x:"2.5",y:"2.5",width:"11",height:"11",rx:"1.2",fill:"none",stroke:"currentColor","stroke-width":"1.1"}),N("path",{d:"M6.2 2.5 V13.5 M9.8 2.5 V13.5 M2.5 6.2 H13.5 M2.5 9.8 H13.5",fill:"none",stroke:"currentColor","stroke-width":"0.8"})],-1)),Bn(" "+De(p.level.size)+"×"+De(p.level.size)+" 棋盘 ",1)]),N("span",kv,[g[7]||(g[7]=N("svg",{viewBox:"0 0 16 16","aria-hidden":"true"},[N("circle",{cx:"8",cy:"8",r:"5.6",fill:"none",stroke:"currentColor","stroke-width":"1.1"}),N("path",{d:"M8 4.6 V8 L10.4 9.6",fill:"none",stroke:"currentColor","stroke-width":"1.1","stroke-linecap":"round"})],-1)),Bn(" "+De(p.level.turnLimit)+" 回合 ",1)]),N("span",zv,[g[8]||(g[8]=N("svg",{viewBox:"0 0 16 16","aria-hidden":"true"},[N("path",{d:"M8 2 L9.5 6.3 L14 8 L9.5 9.7 L8 14 L6.5 9.7 L2 8 L6.5 6.3 Z",fill:"none",stroke:"currentColor","stroke-width":"1.1","stroke-linejoin":"round"})],-1)),Bn(" "+De(p.level.taskCount)+" 星契 ",1)])]),p.open?(Me(),Re("span",Hv,[g[9]||(g[9]=Bn("最佳 ",-1)),N("strong",null,De(p.best),1)])):Jt("",!0)])],14,Rv))),128))])])]))}}),Gv=Ft(Vv,[["__scopeId","data-v-bb63a392"]]);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const tu="173",Wv=0,uf=1,$v=2,jh=1,Xv=2,ci=3,Oi=0,ln=1,dn=2,Ii=0,Fr=1,Jo=2,ff=3,df=4,qv=5,Qi=100,Yv=101,Kv=102,jv=103,Zv=104,Jv=200,Qv=201,e0=202,t0=203,Fl=204,Ol=205,n0=206,i0=207,r0=208,s0=209,o0=210,a0=211,l0=212,c0=213,u0=214,Bl=0,kl=1,zl=2,Gr=3,Hl=4,Vl=5,Gl=6,Wl=7,Zh=0,f0=1,d0=2,Ni=0,h0=1,p0=2,m0=3,g0=4,_0=5,v0=6,x0=7,Jh=300,Wr=301,$r=302,$l=303,Xl=304,Ea=306,Os=1e3,nr=1001,ql=1002,pn=1003,M0=1004,eo=1005,bn=1006,Ha=1007,ir=1008,_i=1009,Qh=1010,ep=1011,Bs=1012,nu=1013,ar=1014,pi=1015,Hs=1016,iu=1017,ru=1018,Xr=1020,tp=35902,np=1021,ip=1022,Tn=1023,rp=1024,sp=1025,Or=1026,qr=1027,op=1028,su=1029,ap=1030,ou=1031,au=1033,Lo=33776,Do=33777,Uo=33778,Io=33779,Yl=35840,Kl=35841,jl=35842,Zl=35843,Jl=36196,Ql=37492,ec=37496,tc=37808,nc=37809,ic=37810,rc=37811,sc=37812,oc=37813,ac=37814,lc=37815,cc=37816,uc=37817,fc=37818,dc=37819,hc=37820,pc=37821,No=36492,mc=36494,gc=36495,lp=36283,_c=36284,vc=36285,xc=36286,y0=3200,S0=3201,E0=0,b0=1,Pi="",Mn="srgb",Yr="srgb-linear",Qo="linear",ut="srgb",mr=7680,hf=519,T0=512,w0=513,A0=514,cp=515,R0=516,C0=517,P0=518,L0=519,pf=35044,mf="300 es",mi=2e3,ea=2001;class ts{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}}const Ht=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Fo=Math.PI/180,Mc=180/Math.PI;function Vs(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ht[n&255]+Ht[n>>8&255]+Ht[n>>16&255]+Ht[n>>24&255]+"-"+Ht[e&255]+Ht[e>>8&255]+"-"+Ht[e>>16&15|64]+Ht[e>>24&255]+"-"+Ht[t&63|128]+Ht[t>>8&255]+"-"+Ht[t>>16&255]+Ht[t>>24&255]+Ht[i&255]+Ht[i>>8&255]+Ht[i>>16&255]+Ht[i>>24&255]).toLowerCase()}function et(n,e,t){return Math.max(e,Math.min(t,n))}function D0(n,e){return(n%e+e)%e}function Va(n,e,t){return(1-t)*n+t*e}function cs(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function nn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}class dt{constructor(e=0,t=0){dt.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(et(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(et(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ke{constructor(e,t,i,r,s,o,a,l,c){Ke.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,c)}set(e,t,i,r,s,o,a,l,c){const u=this.elements;return u[0]=e,u[1]=r,u[2]=a,u[3]=t,u[4]=s,u[5]=l,u[6]=i,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],u=i[4],f=i[7],h=i[2],m=i[5],_=i[8],g=r[0],p=r[3],d=r[6],S=r[1],M=r[4],y=r[7],R=r[2],A=r[5],C=r[8];return s[0]=o*g+a*S+l*R,s[3]=o*p+a*M+l*A,s[6]=o*d+a*y+l*C,s[1]=c*g+u*S+f*R,s[4]=c*p+u*M+f*A,s[7]=c*d+u*y+f*C,s[2]=h*g+m*S+_*R,s[5]=h*p+m*M+_*A,s[8]=h*d+m*y+_*C,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-i*s*u+i*a*l+r*s*c-r*o*l}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],f=u*o-a*c,h=a*l-u*s,m=c*s-o*l,_=t*f+i*h+r*m;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const g=1/_;return e[0]=f*g,e[1]=(r*c-u*i)*g,e[2]=(a*i-r*o)*g,e[3]=h*g,e[4]=(u*t-r*l)*g,e[5]=(r*s-a*t)*g,e[6]=m*g,e[7]=(i*l-c*t)*g,e[8]=(o*t-i*s)*g,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,o,a){const l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Ga.makeScale(e,t)),this}rotate(e){return this.premultiply(Ga.makeRotation(-e)),this}translate(e,t){return this.premultiply(Ga.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Ga=new Ke;function up(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function ta(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function U0(){const n=ta("canvas");return n.style.display="block",n}const gf={};function Pr(n){n in gf||(gf[n]=!0,console.warn(n))}function I0(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}function N0(n){const e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function F0(n){const e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const _f=new Ke().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),vf=new Ke().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function O0(){const n={enabled:!0,workingColorSpace:Yr,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===ut&&(r.r=gi(r.r),r.g=gi(r.g),r.b=gi(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ut&&(r.r=Br(r.r),r.g=Br(r.g),r.b=Br(r.b))),r},fromWorkingColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},toWorkingColorSpace:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Pi?Qo:this.spaces[r].transfer},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Yr]:{primaries:e,whitePoint:i,transfer:Qo,toXYZ:_f,fromXYZ:vf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Mn},outputColorSpaceConfig:{drawingBufferColorSpace:Mn}},[Mn]:{primaries:e,whitePoint:i,transfer:ut,toXYZ:_f,fromXYZ:vf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Mn}}}),n}const st=O0();function gi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Br(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let gr;class B0{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement=="undefined")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{gr===void 0&&(gr=ta("canvas")),gr.width=e.width,gr.height=e.height;const i=gr.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=gr}return t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement!="undefined"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&e instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&e instanceof ImageBitmap){const t=ta("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=gi(s[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(gi(t[i]/255)*255):t[i]=gi(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let k0=0;class fp{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:k0++}),this.uuid=Vs(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Wa(r[o].image)):s.push(Wa(r[o]))}else s=Wa(r);i.url=s}return t||(e.images[this.uuid]=i),i}}function Wa(n){return typeof HTMLImageElement!="undefined"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&n instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&n instanceof ImageBitmap?B0.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let z0=0;class Qt extends ts{constructor(e=Qt.DEFAULT_IMAGE,t=Qt.DEFAULT_MAPPING,i=nr,r=nr,s=bn,o=ir,a=Tn,l=_i,c=Qt.DEFAULT_ANISOTROPY,u=Pi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:z0++}),this.uuid=Vs(),this.name="",this.source=new fp(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new dt(0,0),this.repeat=new dt(1,1),this.center=new dt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ke,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Jh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Os:e.x=e.x-Math.floor(e.x);break;case nr:e.x=e.x<0?0:1;break;case ql:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Os:e.y=e.y-Math.floor(e.y);break;case nr:e.y=e.y<0?0:1;break;case ql:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Qt.DEFAULT_IMAGE=null;Qt.DEFAULT_MAPPING=Jh;Qt.DEFAULT_ANISOTROPY=1;class wt{constructor(e=0,t=0,i=0,r=1){wt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s;const l=e.elements,c=l[0],u=l[4],f=l[8],h=l[1],m=l[5],_=l[9],g=l[2],p=l[6],d=l[10];if(Math.abs(u-h)<.01&&Math.abs(f-g)<.01&&Math.abs(_-p)<.01){if(Math.abs(u+h)<.1&&Math.abs(f+g)<.1&&Math.abs(_+p)<.1&&Math.abs(c+m+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const M=(c+1)/2,y=(m+1)/2,R=(d+1)/2,A=(u+h)/4,C=(f+g)/4,D=(_+p)/4;return M>y&&M>R?M<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(M),r=A/i,s=C/i):y>R?y<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(y),i=A/r,s=D/r):R<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(R),i=C/s,r=D/s),this.set(i,r,s,t),this}let S=Math.sqrt((p-_)*(p-_)+(f-g)*(f-g)+(h-u)*(h-u));return Math.abs(S)<.001&&(S=1),this.x=(p-_)/S,this.y=(f-g)/S,this.z=(h-u)/S,this.w=Math.acos((c+m+d-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this.w=et(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this.w=et(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(et(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class H0 extends ts{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new wt(0,0,e,t),this.scissorTest=!1,this.viewport=new wt(0,0,e,t);const r={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:bn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const s=new Qt(r,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);s.flipY=!1,s.generateMipmaps=i.generateMipmaps,s.internalFormat=i.internalFormat,this.textures=[];const o=i.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,r=e.textures.length;i<r;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;const t=Object.assign({},e.texture.image);return this.texture.source=new fp(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class lr extends H0{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class dp extends Qt{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=pn,this.minFilter=pn,this.wrapR=nr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class V0 extends Qt{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=pn,this.minFilter=pn,this.wrapR=nr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Gs{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,o,a){let l=i[r+0],c=i[r+1],u=i[r+2],f=i[r+3];const h=s[o+0],m=s[o+1],_=s[o+2],g=s[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=f;return}if(a===1){e[t+0]=h,e[t+1]=m,e[t+2]=_,e[t+3]=g;return}if(f!==g||l!==h||c!==m||u!==_){let p=1-a;const d=l*h+c*m+u*_+f*g,S=d>=0?1:-1,M=1-d*d;if(M>Number.EPSILON){const R=Math.sqrt(M),A=Math.atan2(R,d*S);p=Math.sin(p*A)/R,a=Math.sin(a*A)/R}const y=a*S;if(l=l*p+h*y,c=c*p+m*y,u=u*p+_*y,f=f*p+g*y,p===1-a){const R=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=R,c*=R,u*=R,f*=R}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,i,r,s,o){const a=i[r],l=i[r+1],c=i[r+2],u=i[r+3],f=s[o],h=s[o+1],m=s[o+2],_=s[o+3];return e[t]=a*_+u*f+l*m-c*h,e[t+1]=l*_+u*h+c*f-a*m,e[t+2]=c*_+u*m+a*h-l*f,e[t+3]=u*_-a*f-l*h-c*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),u=a(r/2),f=a(s/2),h=l(i/2),m=l(r/2),_=l(s/2);switch(o){case"XYZ":this._x=h*u*f+c*m*_,this._y=c*m*f-h*u*_,this._z=c*u*_+h*m*f,this._w=c*u*f-h*m*_;break;case"YXZ":this._x=h*u*f+c*m*_,this._y=c*m*f-h*u*_,this._z=c*u*_-h*m*f,this._w=c*u*f+h*m*_;break;case"ZXY":this._x=h*u*f-c*m*_,this._y=c*m*f+h*u*_,this._z=c*u*_+h*m*f,this._w=c*u*f-h*m*_;break;case"ZYX":this._x=h*u*f-c*m*_,this._y=c*m*f+h*u*_,this._z=c*u*_-h*m*f,this._w=c*u*f+h*m*_;break;case"YZX":this._x=h*u*f+c*m*_,this._y=c*m*f+h*u*_,this._z=c*u*_-h*m*f,this._w=c*u*f-h*m*_;break;case"XZY":this._x=h*u*f-c*m*_,this._y=c*m*f-h*u*_,this._z=c*u*_+h*m*f,this._w=c*u*f+h*m*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],f=t[10],h=i+a+f;if(h>0){const m=.5/Math.sqrt(h+1);this._w=.25/m,this._x=(u-l)*m,this._y=(s-c)*m,this._z=(o-r)*m}else if(i>a&&i>f){const m=2*Math.sqrt(1+i-a-f);this._w=(u-l)/m,this._x=.25*m,this._y=(r+o)/m,this._z=(s+c)/m}else if(a>f){const m=2*Math.sqrt(1+a-i-f);this._w=(s-c)/m,this._x=(r+o)/m,this._y=.25*m,this._z=(l+u)/m}else{const m=2*Math.sqrt(1+f-i-a);this._w=(o-r)/m,this._x=(s+c)/m,this._y=(l+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(et(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+o*a+r*c-s*l,this._y=r*u+o*l+s*a-i*c,this._z=s*u+o*c+i*l-r*a,this._w=o*u-i*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const i=this._x,r=this._y,s=this._z,o=this._w;let a=o*e._w+i*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=r,this._z=s,this;const l=1-a*a;if(l<=Number.EPSILON){const m=1-t;return this._w=m*o+t*this._w,this._x=m*i+t*this._x,this._y=m*r+t*this._y,this._z=m*s+t*this._z,this.normalize(),this}const c=Math.sqrt(l),u=Math.atan2(c,a),f=Math.sin((1-t)*u)/c,h=Math.sin(t*u)/c;return this._w=o*f+this._w*h,this._x=i*f+this._x*h,this._y=r*f+this._y*h,this._z=s*f+this._z*h,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class K{constructor(e=0,t=0,i=0){K.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(xf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(xf.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){const t=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*r-a*i),u=2*(a*t-s*r),f=2*(s*i-o*t);return this.x=t+l*c+o*f-a*u,this.y=i+l*u+a*c-s*f,this.z=r+l*f+s*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(et(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return $a.copy(this).projectOnVector(e),this.sub($a)}reflect(e){return this.sub($a.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(et(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const $a=new K,xf=new Gs;class Ws{constructor(e=new K(1/0,1/0,1/0),t=new K(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(In.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(In.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=In.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,In):In.fromBufferAttribute(s,o),In.applyMatrix4(e.matrixWorld),this.expandByPoint(In);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),to.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),to.copy(i.boundingBox)),to.applyMatrix4(e.matrixWorld),this.union(to)}const r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,In),In.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(us),no.subVectors(this.max,us),_r.subVectors(e.a,us),vr.subVectors(e.b,us),xr.subVectors(e.c,us),Mi.subVectors(vr,_r),yi.subVectors(xr,vr),Vi.subVectors(_r,xr);let t=[0,-Mi.z,Mi.y,0,-yi.z,yi.y,0,-Vi.z,Vi.y,Mi.z,0,-Mi.x,yi.z,0,-yi.x,Vi.z,0,-Vi.x,-Mi.y,Mi.x,0,-yi.y,yi.x,0,-Vi.y,Vi.x,0];return!Xa(t,_r,vr,xr,no)||(t=[1,0,0,0,1,0,0,0,1],!Xa(t,_r,vr,xr,no))?!1:(io.crossVectors(Mi,yi),t=[io.x,io.y,io.z],Xa(t,_r,vr,xr,no))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,In).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(In).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ri[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ri[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ri[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ri[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ri[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ri[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ri[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ri[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ri),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const ri=[new K,new K,new K,new K,new K,new K,new K,new K],In=new K,to=new Ws,_r=new K,vr=new K,xr=new K,Mi=new K,yi=new K,Vi=new K,us=new K,no=new K,io=new K,Gi=new K;function Xa(n,e,t,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){Gi.fromArray(n,s);const a=r.x*Math.abs(Gi.x)+r.y*Math.abs(Gi.y)+r.z*Math.abs(Gi.z),l=e.dot(Gi),c=t.dot(Gi),u=i.dot(Gi);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}const G0=new Ws,fs=new K,qa=new K;class $s{constructor(e=new K,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):G0.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;fs.subVectors(e,this.center);const t=fs.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(fs,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(qa.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(fs.copy(e.center).add(qa)),this.expandByPoint(fs.copy(e.center).sub(qa))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const si=new K,Ya=new K,ro=new K,Si=new K,Ka=new K,so=new K,ja=new K;class ba{constructor(e=new K,t=new K(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,si)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=si.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(si.copy(this.origin).addScaledVector(this.direction,t),si.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){Ya.copy(e).add(t).multiplyScalar(.5),ro.copy(t).sub(e).normalize(),Si.copy(this.origin).sub(Ya);const s=e.distanceTo(t)*.5,o=-this.direction.dot(ro),a=Si.dot(this.direction),l=-Si.dot(ro),c=Si.lengthSq(),u=Math.abs(1-o*o);let f,h,m,_;if(u>0)if(f=o*l-a,h=o*a-l,_=s*u,f>=0)if(h>=-_)if(h<=_){const g=1/u;f*=g,h*=g,m=f*(f+o*h+2*a)+h*(o*f+h+2*l)+c}else h=s,f=Math.max(0,-(o*h+a)),m=-f*f+h*(h+2*l)+c;else h=-s,f=Math.max(0,-(o*h+a)),m=-f*f+h*(h+2*l)+c;else h<=-_?(f=Math.max(0,-(-o*s+a)),h=f>0?-s:Math.min(Math.max(-s,-l),s),m=-f*f+h*(h+2*l)+c):h<=_?(f=0,h=Math.min(Math.max(-s,-l),s),m=h*(h+2*l)+c):(f=Math.max(0,-(o*s+a)),h=f>0?s:Math.min(Math.max(-s,-l),s),m=-f*f+h*(h+2*l)+c);else h=o>0?-s:s,f=Math.max(0,-(o*h+a)),m=-f*f+h*(h+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy(Ya).addScaledVector(ro,h),m}intersectSphere(e,t){si.subVectors(e.center,this.origin);const i=si.dot(this.direction),r=si.dot(si)-i*i,s=e.radius*e.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,o,a,l;const c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,h=this.origin;return c>=0?(i=(e.min.x-h.x)*c,r=(e.max.x-h.x)*c):(i=(e.max.x-h.x)*c,r=(e.min.x-h.x)*c),u>=0?(s=(e.min.y-h.y)*u,o=(e.max.y-h.y)*u):(s=(e.max.y-h.y)*u,o=(e.min.y-h.y)*u),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),f>=0?(a=(e.min.z-h.z)*f,l=(e.max.z-h.z)*f):(a=(e.max.z-h.z)*f,l=(e.min.z-h.z)*f),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,si)!==null}intersectTriangle(e,t,i,r,s){Ka.subVectors(t,e),so.subVectors(i,e),ja.crossVectors(Ka,so);let o=this.direction.dot(ja),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Si.subVectors(this.origin,e);const l=a*this.direction.dot(so.crossVectors(Si,so));if(l<0)return null;const c=a*this.direction.dot(Ka.cross(Si));if(c<0||l+c>o)return null;const u=-a*Si.dot(ja);return u<0?null:this.at(u/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Mt{constructor(e,t,i,r,s,o,a,l,c,u,f,h,m,_,g,p){Mt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,c,u,f,h,m,_,g,p)}set(e,t,i,r,s,o,a,l,c,u,f,h,m,_,g,p){const d=this.elements;return d[0]=e,d[4]=t,d[8]=i,d[12]=r,d[1]=s,d[5]=o,d[9]=a,d[13]=l,d[2]=c,d[6]=u,d[10]=f,d[14]=h,d[3]=m,d[7]=_,d[11]=g,d[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Mt().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,r=1/Mr.setFromMatrixColumn(e,0).length(),s=1/Mr.setFromMatrixColumn(e,1).length(),o=1/Mr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),f=Math.sin(s);if(e.order==="XYZ"){const h=o*u,m=o*f,_=a*u,g=a*f;t[0]=l*u,t[4]=-l*f,t[8]=c,t[1]=m+_*c,t[5]=h-g*c,t[9]=-a*l,t[2]=g-h*c,t[6]=_+m*c,t[10]=o*l}else if(e.order==="YXZ"){const h=l*u,m=l*f,_=c*u,g=c*f;t[0]=h+g*a,t[4]=_*a-m,t[8]=o*c,t[1]=o*f,t[5]=o*u,t[9]=-a,t[2]=m*a-_,t[6]=g+h*a,t[10]=o*l}else if(e.order==="ZXY"){const h=l*u,m=l*f,_=c*u,g=c*f;t[0]=h-g*a,t[4]=-o*f,t[8]=_+m*a,t[1]=m+_*a,t[5]=o*u,t[9]=g-h*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){const h=o*u,m=o*f,_=a*u,g=a*f;t[0]=l*u,t[4]=_*c-m,t[8]=h*c+g,t[1]=l*f,t[5]=g*c+h,t[9]=m*c-_,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){const h=o*l,m=o*c,_=a*l,g=a*c;t[0]=l*u,t[4]=g-h*f,t[8]=_*f+m,t[1]=f,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=m*f+_,t[10]=h-g*f}else if(e.order==="XZY"){const h=o*l,m=o*c,_=a*l,g=a*c;t[0]=l*u,t[4]=-f,t[8]=c*u,t[1]=h*f+g,t[5]=o*u,t[9]=m*f-_,t[2]=_*f-m,t[6]=a*u,t[10]=g*f+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(W0,e,$0)}lookAt(e,t,i){const r=this.elements;return un.subVectors(e,t),un.lengthSq()===0&&(un.z=1),un.normalize(),Ei.crossVectors(i,un),Ei.lengthSq()===0&&(Math.abs(i.z)===1?un.x+=1e-4:un.z+=1e-4,un.normalize(),Ei.crossVectors(i,un)),Ei.normalize(),oo.crossVectors(un,Ei),r[0]=Ei.x,r[4]=oo.x,r[8]=un.x,r[1]=Ei.y,r[5]=oo.y,r[9]=un.y,r[2]=Ei.z,r[6]=oo.z,r[10]=un.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],u=i[1],f=i[5],h=i[9],m=i[13],_=i[2],g=i[6],p=i[10],d=i[14],S=i[3],M=i[7],y=i[11],R=i[15],A=r[0],C=r[4],D=r[8],E=r[12],x=r[1],L=r[5],U=r[9],I=r[13],z=r[2],$=r[6],H=r[10],F=r[14],B=r[3],le=r[7],ce=r[11],he=r[15];return s[0]=o*A+a*x+l*z+c*B,s[4]=o*C+a*L+l*$+c*le,s[8]=o*D+a*U+l*H+c*ce,s[12]=o*E+a*I+l*F+c*he,s[1]=u*A+f*x+h*z+m*B,s[5]=u*C+f*L+h*$+m*le,s[9]=u*D+f*U+h*H+m*ce,s[13]=u*E+f*I+h*F+m*he,s[2]=_*A+g*x+p*z+d*B,s[6]=_*C+g*L+p*$+d*le,s[10]=_*D+g*U+p*H+d*ce,s[14]=_*E+g*I+p*F+d*he,s[3]=S*A+M*x+y*z+R*B,s[7]=S*C+M*L+y*$+R*le,s[11]=S*D+M*U+y*H+R*ce,s[15]=S*E+M*I+y*F+R*he,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],f=e[6],h=e[10],m=e[14],_=e[3],g=e[7],p=e[11],d=e[15];return _*(+s*l*f-r*c*f-s*a*h+i*c*h+r*a*m-i*l*m)+g*(+t*l*m-t*c*h+s*o*h-r*o*m+r*c*u-s*l*u)+p*(+t*c*f-t*a*m-s*o*f+i*o*m+s*a*u-i*c*u)+d*(-r*a*u-t*l*f+t*a*h+r*o*f-i*o*h+i*l*u)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],f=e[9],h=e[10],m=e[11],_=e[12],g=e[13],p=e[14],d=e[15],S=f*p*c-g*h*c+g*l*m-a*p*m-f*l*d+a*h*d,M=_*h*c-u*p*c-_*l*m+o*p*m+u*l*d-o*h*d,y=u*g*c-_*f*c+_*a*m-o*g*m-u*a*d+o*f*d,R=_*f*l-u*g*l-_*a*h+o*g*h+u*a*p-o*f*p,A=t*S+i*M+r*y+s*R;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const C=1/A;return e[0]=S*C,e[1]=(g*h*s-f*p*s-g*r*m+i*p*m+f*r*d-i*h*d)*C,e[2]=(a*p*s-g*l*s+g*r*c-i*p*c-a*r*d+i*l*d)*C,e[3]=(f*l*s-a*h*s-f*r*c+i*h*c+a*r*m-i*l*m)*C,e[4]=M*C,e[5]=(u*p*s-_*h*s+_*r*m-t*p*m-u*r*d+t*h*d)*C,e[6]=(_*l*s-o*p*s-_*r*c+t*p*c+o*r*d-t*l*d)*C,e[7]=(o*h*s-u*l*s+u*r*c-t*h*c-o*r*m+t*l*m)*C,e[8]=y*C,e[9]=(_*f*s-u*g*s-_*i*m+t*g*m+u*i*d-t*f*d)*C,e[10]=(o*g*s-_*a*s+_*i*c-t*g*c-o*i*d+t*a*d)*C,e[11]=(u*a*s-o*f*s-u*i*c+t*f*c+o*i*m-t*a*m)*C,e[12]=R*C,e[13]=(u*g*r-_*f*r+_*i*h-t*g*h-u*i*p+t*f*p)*C,e[14]=(_*a*r-o*g*r-_*i*l+t*g*l+o*i*p-t*a*p)*C,e[15]=(o*f*r-u*a*r+u*i*l-t*f*l-o*i*h+t*a*h)*C,this}scale(e){const t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),r=Math.sin(t),s=1-i,o=e.x,a=e.y,l=e.z,c=s*o,u=s*a;return this.set(c*o+i,c*a-r*l,c*l+r*a,0,c*a+r*l,u*a+i,u*l-r*o,0,c*l-r*a,u*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){const r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,u=o+o,f=a+a,h=s*c,m=s*u,_=s*f,g=o*u,p=o*f,d=a*f,S=l*c,M=l*u,y=l*f,R=i.x,A=i.y,C=i.z;return r[0]=(1-(g+d))*R,r[1]=(m+y)*R,r[2]=(_-M)*R,r[3]=0,r[4]=(m-y)*A,r[5]=(1-(h+d))*A,r[6]=(p+S)*A,r[7]=0,r[8]=(_+M)*C,r[9]=(p-S)*C,r[10]=(1-(h+g))*C,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){const r=this.elements;let s=Mr.set(r[0],r[1],r[2]).length();const o=Mr.set(r[4],r[5],r[6]).length(),a=Mr.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],Nn.copy(this);const c=1/s,u=1/o,f=1/a;return Nn.elements[0]*=c,Nn.elements[1]*=c,Nn.elements[2]*=c,Nn.elements[4]*=u,Nn.elements[5]*=u,Nn.elements[6]*=u,Nn.elements[8]*=f,Nn.elements[9]*=f,Nn.elements[10]*=f,t.setFromRotationMatrix(Nn),i.x=s,i.y=o,i.z=a,this}makePerspective(e,t,i,r,s,o,a=mi){const l=this.elements,c=2*s/(t-e),u=2*s/(i-r),f=(t+e)/(t-e),h=(i+r)/(i-r);let m,_;if(a===mi)m=-(o+s)/(o-s),_=-2*o*s/(o-s);else if(a===ea)m=-o/(o-s),_=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=h,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,r,s,o,a=mi){const l=this.elements,c=1/(t-e),u=1/(i-r),f=1/(o-s),h=(t+e)*c,m=(i+r)*u;let _,g;if(a===mi)_=(o+s)*f,g=-2*f;else if(a===ea)_=s*f,g=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-h,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-m,l[2]=0,l[6]=0,l[10]=g,l[14]=-_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const Mr=new K,Nn=new Mt,W0=new K(0,0,0),$0=new K(1,1,1),Ei=new K,oo=new K,un=new K,Mf=new Mt,yf=new Gs;class vi{constructor(e=0,t=0,i=0,r=vi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],u=r[9],f=r[2],h=r[6],m=r[10];switch(t){case"XYZ":this._y=Math.asin(et(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-et(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(et(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,m),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-et(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,m),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(et(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-et(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Mf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Mf,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return yf.setFromEuler(this),this.setFromQuaternion(yf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}vi.DEFAULT_ORDER="XYZ";class lu{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let X0=0;const Sf=new K,yr=new Gs,oi=new Mt,ao=new K,ds=new K,q0=new K,Y0=new Gs,Ef=new K(1,0,0),bf=new K(0,1,0),Tf=new K(0,0,1),wf={type:"added"},K0={type:"removed"},Sr={type:"childadded",child:null},Za={type:"childremoved",child:null};class en extends ts{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:X0++}),this.uuid=Vs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=en.DEFAULT_UP.clone();const e=new K,t=new vi,i=new Gs,r=new K(1,1,1);function s(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Mt},normalMatrix:{value:new Ke}}),this.matrix=new Mt,this.matrixWorld=new Mt,this.matrixAutoUpdate=en.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=en.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new lu,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return yr.setFromAxisAngle(e,t),this.quaternion.multiply(yr),this}rotateOnWorldAxis(e,t){return yr.setFromAxisAngle(e,t),this.quaternion.premultiply(yr),this}rotateX(e){return this.rotateOnAxis(Ef,e)}rotateY(e){return this.rotateOnAxis(bf,e)}rotateZ(e){return this.rotateOnAxis(Tf,e)}translateOnAxis(e,t){return Sf.copy(e).applyQuaternion(this.quaternion),this.position.add(Sf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ef,e)}translateY(e){return this.translateOnAxis(bf,e)}translateZ(e){return this.translateOnAxis(Tf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(oi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?ao.copy(e):ao.set(e,t,i);const r=this.parent;this.updateWorldMatrix(!0,!1),ds.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?oi.lookAt(ds,ao,this.up):oi.lookAt(ao,ds,this.up),this.quaternion.setFromRotationMatrix(oi),r&&(oi.extractRotation(r.matrixWorld),yr.setFromRotationMatrix(oi),this.quaternion.premultiply(yr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(wf),Sr.child=e,this.dispatchEvent(Sr),Sr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(K0),Za.child=e,this.dispatchEvent(Za),Za.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),oi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),oi.multiply(e.parent.matrixWorld)),e.applyMatrix4(oi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(wf),Sr.child=e,this.dispatchEvent(Sr),Sr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){const o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ds,e,q0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ds,Y0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const f=l[c];s(e.shapes,f)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];r.animations.push(s(e.animations,l))}}if(t){const a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),f=o(e.shapes),h=o(e.skeletons),m=o(e.animations),_=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),f.length>0&&(i.shapes=f),h.length>0&&(i.skeletons=h),m.length>0&&(i.animations=m),_.length>0&&(i.nodes=_)}return i.object=r,i;function o(a){const l=[];for(const c in a){const u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}}en.DEFAULT_UP=new K(0,1,0);en.DEFAULT_MATRIX_AUTO_UPDATE=!0;en.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Fn=new K,ai=new K,Ja=new K,li=new K,Er=new K,br=new K,Af=new K,Qa=new K,el=new K,tl=new K,nl=new wt,il=new wt,rl=new wt;class Sn{constructor(e=new K,t=new K,i=new K){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),Fn.subVectors(e,t),r.cross(Fn);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){Fn.subVectors(r,t),ai.subVectors(i,t),Ja.subVectors(e,t);const o=Fn.dot(Fn),a=Fn.dot(ai),l=Fn.dot(Ja),c=ai.dot(ai),u=ai.dot(Ja),f=o*c-a*a;if(f===0)return s.set(0,0,0),null;const h=1/f,m=(c*l-a*u)*h,_=(o*u-a*l)*h;return s.set(1-m-_,_,m)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,li)===null?!1:li.x>=0&&li.y>=0&&li.x+li.y<=1}static getInterpolation(e,t,i,r,s,o,a,l){return this.getBarycoord(e,t,i,r,li)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,li.x),l.addScaledVector(o,li.y),l.addScaledVector(a,li.z),l)}static getInterpolatedAttribute(e,t,i,r,s,o){return nl.setScalar(0),il.setScalar(0),rl.setScalar(0),nl.fromBufferAttribute(e,t),il.fromBufferAttribute(e,i),rl.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(nl,s.x),o.addScaledVector(il,s.y),o.addScaledVector(rl,s.z),o}static isFrontFacing(e,t,i,r){return Fn.subVectors(i,t),ai.subVectors(e,t),Fn.cross(ai).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Fn.subVectors(this.c,this.b),ai.subVectors(this.a,this.b),Fn.cross(ai).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Sn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Sn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return Sn.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return Sn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Sn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,r=this.b,s=this.c;let o,a;Er.subVectors(r,i),br.subVectors(s,i),Qa.subVectors(e,i);const l=Er.dot(Qa),c=br.dot(Qa);if(l<=0&&c<=0)return t.copy(i);el.subVectors(e,r);const u=Er.dot(el),f=br.dot(el);if(u>=0&&f<=u)return t.copy(r);const h=l*f-u*c;if(h<=0&&l>=0&&u<=0)return o=l/(l-u),t.copy(i).addScaledVector(Er,o);tl.subVectors(e,s);const m=Er.dot(tl),_=br.dot(tl);if(_>=0&&m<=_)return t.copy(s);const g=m*c-l*_;if(g<=0&&c>=0&&_<=0)return a=c/(c-_),t.copy(i).addScaledVector(br,a);const p=u*_-m*f;if(p<=0&&f-u>=0&&m-_>=0)return Af.subVectors(s,r),a=(f-u)/(f-u+(m-_)),t.copy(r).addScaledVector(Af,a);const d=1/(p+g+h);return o=g*d,a=h*d,t.copy(i).addScaledVector(Er,o).addScaledVector(br,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const hp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},bi={h:0,s:0,l:0},lo={h:0,s:0,l:0};function sl(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class Qe{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Mn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,st.toWorkingColorSpace(this,t),this}setRGB(e,t,i,r=st.workingColorSpace){return this.r=e,this.g=t,this.b=i,st.toWorkingColorSpace(this,r),this}setHSL(e,t,i,r=st.workingColorSpace){if(e=D0(e,1),t=et(t,0,1),i=et(i,0,1),t===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=sl(o,s,e+1/3),this.g=sl(o,s,e),this.b=sl(o,s,e-1/3)}return st.toWorkingColorSpace(this,r),this}setStyle(e,t=Mn){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Mn){const i=hp[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=gi(e.r),this.g=gi(e.g),this.b=gi(e.b),this}copyLinearToSRGB(e){return this.r=Br(e.r),this.g=Br(e.g),this.b=Br(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Mn){return st.fromWorkingColorSpace(Vt.copy(this),e),Math.round(et(Vt.r*255,0,255))*65536+Math.round(et(Vt.g*255,0,255))*256+Math.round(et(Vt.b*255,0,255))}getHexString(e=Mn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=st.workingColorSpace){st.fromWorkingColorSpace(Vt.copy(this),t);const i=Vt.r,r=Vt.g,s=Vt.b,o=Math.max(i,r,s),a=Math.min(i,r,s);let l,c;const u=(a+o)/2;if(a===o)l=0,c=0;else{const f=o-a;switch(c=u<=.5?f/(o+a):f/(2-o-a),o){case i:l=(r-s)/f+(r<s?6:0);break;case r:l=(s-i)/f+2;break;case s:l=(i-r)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=st.workingColorSpace){return st.fromWorkingColorSpace(Vt.copy(this),t),e.r=Vt.r,e.g=Vt.g,e.b=Vt.b,e}getStyle(e=Mn){st.fromWorkingColorSpace(Vt.copy(this),e);const t=Vt.r,i=Vt.g,r=Vt.b;return e!==Mn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(bi),this.setHSL(bi.h+e,bi.s+t,bi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(bi),e.getHSL(lo);const i=Va(bi.h,lo.h,t),r=Va(bi.s,lo.s,t),s=Va(bi.l,lo.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Vt=new Qe;Qe.NAMES=hp;let j0=0;class ns extends ts{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:j0++}),this.uuid=Vs(),this.name="",this.type="Material",this.blending=Fr,this.side=Oi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Fl,this.blendDst=Ol,this.blendEquation=Qi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Qe(0,0,0),this.blendAlpha=0,this.depthFunc=Gr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=hf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=mr,this.stencilZFail=mr,this.stencilZPass=mr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Fr&&(i.blending=this.blending),this.side!==Oi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Fl&&(i.blendSrc=this.blendSrc),this.blendDst!==Ol&&(i.blendDst=this.blendDst),this.blendEquation!==Qi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Gr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==hf&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==mr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==mr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==mr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const o=[];for(const a in s){const l=s[a];delete l.metadata,o.push(l)}return o}if(t){const s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Dr extends ns{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vi,this.combine=Zh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Ct=new K,co=new dt;let Z0=0;class rn{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Z0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=pf,this.updateRanges=[],this.gpuType=pi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)co.fromBufferAttribute(this,t),co.applyMatrix3(e),this.setXY(t,co.x,co.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Ct.fromBufferAttribute(this,t),Ct.applyMatrix3(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Ct.fromBufferAttribute(this,t),Ct.applyMatrix4(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Ct.fromBufferAttribute(this,t),Ct.applyNormalMatrix(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Ct.fromBufferAttribute(this,t),Ct.transformDirection(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=cs(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=nn(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=cs(t,this.array)),t}setX(e,t){return this.normalized&&(t=nn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=cs(t,this.array)),t}setY(e,t){return this.normalized&&(t=nn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=cs(t,this.array)),t}setZ(e,t){return this.normalized&&(t=nn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=cs(t,this.array)),t}setW(e,t){return this.normalized&&(t=nn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=nn(t,this.array),i=nn(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=nn(t,this.array),i=nn(i,this.array),r=nn(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=nn(t,this.array),i=nn(i,this.array),r=nn(r,this.array),s=nn(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==pf&&(e.usage=this.usage),e}}class pp extends rn{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class mp extends rn{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class Wt extends rn{constructor(e,t,i){super(new Float32Array(e),t,i)}}let J0=0;const xn=new Mt,ol=new en,Tr=new K,fn=new Ws,hs=new Ws,Nt=new K;class gn extends ts{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:J0++}),this.uuid=Vs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(up(e)?mp:pp)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new Ke().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return xn.makeRotationFromQuaternion(e),this.applyMatrix4(xn),this}rotateX(e){return xn.makeRotationX(e),this.applyMatrix4(xn),this}rotateY(e){return xn.makeRotationY(e),this.applyMatrix4(xn),this}rotateZ(e){return xn.makeRotationZ(e),this.applyMatrix4(xn),this}translate(e,t,i){return xn.makeTranslation(e,t,i),this.applyMatrix4(xn),this}scale(e,t,i){return xn.makeScale(e,t,i),this.applyMatrix4(xn),this}lookAt(e){return ol.lookAt(e),ol.updateMatrix(),this.applyMatrix4(ol.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Tr).negate(),this.translate(Tr.x,Tr.y,Tr.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Wt(i,3))}else{const i=Math.min(e.length,t.count);for(let r=0;r<i;r++){const s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ws);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new K(-1/0,-1/0,-1/0),new K(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){const s=t[i];fn.setFromBufferAttribute(s),this.morphTargetsRelative?(Nt.addVectors(this.boundingBox.min,fn.min),this.boundingBox.expandByPoint(Nt),Nt.addVectors(this.boundingBox.max,fn.max),this.boundingBox.expandByPoint(Nt)):(this.boundingBox.expandByPoint(fn.min),this.boundingBox.expandByPoint(fn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new $s);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new K,1/0);return}if(e){const i=this.boundingSphere.center;if(fn.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){const a=t[s];hs.setFromBufferAttribute(a),this.morphTargetsRelative?(Nt.addVectors(fn.min,hs.min),fn.expandByPoint(Nt),Nt.addVectors(fn.max,hs.max),fn.expandByPoint(Nt)):(fn.expandByPoint(hs.min),fn.expandByPoint(hs.max))}fn.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)Nt.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(Nt));if(t)for(let s=0,o=t.length;s<o;s++){const a=t[s],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Nt.fromBufferAttribute(a,c),l&&(Tr.fromBufferAttribute(e,c),Nt.add(Tr)),r=Math.max(r,i.distanceToSquared(Nt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new rn(new Float32Array(4*i.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let D=0;D<i.count;D++)a[D]=new K,l[D]=new K;const c=new K,u=new K,f=new K,h=new dt,m=new dt,_=new dt,g=new K,p=new K;function d(D,E,x){c.fromBufferAttribute(i,D),u.fromBufferAttribute(i,E),f.fromBufferAttribute(i,x),h.fromBufferAttribute(s,D),m.fromBufferAttribute(s,E),_.fromBufferAttribute(s,x),u.sub(c),f.sub(c),m.sub(h),_.sub(h);const L=1/(m.x*_.y-_.x*m.y);isFinite(L)&&(g.copy(u).multiplyScalar(_.y).addScaledVector(f,-m.y).multiplyScalar(L),p.copy(f).multiplyScalar(m.x).addScaledVector(u,-_.x).multiplyScalar(L),a[D].add(g),a[E].add(g),a[x].add(g),l[D].add(p),l[E].add(p),l[x].add(p))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let D=0,E=S.length;D<E;++D){const x=S[D],L=x.start,U=x.count;for(let I=L,z=L+U;I<z;I+=3)d(e.getX(I+0),e.getX(I+1),e.getX(I+2))}const M=new K,y=new K,R=new K,A=new K;function C(D){R.fromBufferAttribute(r,D),A.copy(R);const E=a[D];M.copy(E),M.sub(R.multiplyScalar(R.dot(E))).normalize(),y.crossVectors(A,E);const L=y.dot(l[D])<0?-1:1;o.setXYZW(D,M.x,M.y,M.z,L)}for(let D=0,E=S.length;D<E;++D){const x=S[D],L=x.start,U=x.count;for(let I=L,z=L+U;I<z;I+=3)C(e.getX(I+0)),C(e.getX(I+1)),C(e.getX(I+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new rn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let h=0,m=i.count;h<m;h++)i.setXYZ(h,0,0,0);const r=new K,s=new K,o=new K,a=new K,l=new K,c=new K,u=new K,f=new K;if(e)for(let h=0,m=e.count;h<m;h+=3){const _=e.getX(h+0),g=e.getX(h+1),p=e.getX(h+2);r.fromBufferAttribute(t,_),s.fromBufferAttribute(t,g),o.fromBufferAttribute(t,p),u.subVectors(o,s),f.subVectors(r,s),u.cross(f),a.fromBufferAttribute(i,_),l.fromBufferAttribute(i,g),c.fromBufferAttribute(i,p),a.add(u),l.add(u),c.add(u),i.setXYZ(_,a.x,a.y,a.z),i.setXYZ(g,l.x,l.y,l.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let h=0,m=t.count;h<m;h+=3)r.fromBufferAttribute(t,h+0),s.fromBufferAttribute(t,h+1),o.fromBufferAttribute(t,h+2),u.subVectors(o,s),f.subVectors(r,s),u.cross(f),i.setXYZ(h+0,u.x,u.y,u.z),i.setXYZ(h+1,u.x,u.y,u.z),i.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Nt.fromBufferAttribute(e,t),Nt.normalize(),e.setXYZ(t,Nt.x,Nt.y,Nt.z)}toNonIndexed(){function e(a,l){const c=a.array,u=a.itemSize,f=a.normalized,h=new c.constructor(l.length*u);let m=0,_=0;for(let g=0,p=l.length;g<p;g++){a.isInterleavedBufferAttribute?m=l[g]*a.data.stride+a.offset:m=l[g]*u;for(let d=0;d<u;d++)h[_++]=c[m++]}return new rn(h,u,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new gn,i=this.index.array,r=this.attributes;for(const a in r){const l=r[a],c=e(l,i);t.setAttribute(a,c)}const s=this.morphAttributes;for(const a in s){const l=[],c=s[a];for(let u=0,f=c.length;u<f;u++){const h=c[u],m=e(h,i);l.push(m)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let f=0,h=c.length;f<h;f++){const m=c[f];u.push(m.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone(t));const r=e.attributes;for(const c in r){const u=r[c];this.setAttribute(c,u.clone(t))}const s=e.morphAttributes;for(const c in s){const u=[],f=s[c];for(let h=0,m=f.length;h<m;h++)u.push(f[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let c=0,u=o.length;c<u;c++){const f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Rf=new Mt,Wi=new ba,uo=new $s,Cf=new K,fo=new K,ho=new K,po=new K,al=new K,mo=new K,Pf=new K,go=new K;class jt extends en{constructor(e=new gn,t=new Dr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(r,e);const a=this.morphTargetInfluences;if(s&&a){mo.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const u=a[l],f=s[l];u!==0&&(al.fromBufferAttribute(f,e),o?mo.addScaledVector(al,u):mo.addScaledVector(al.sub(t),u))}t.add(mo)}return t}raycast(e,t){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),uo.copy(i.boundingSphere),uo.applyMatrix4(s),Wi.copy(e.ray).recast(e.near),!(uo.containsPoint(Wi.origin)===!1&&(Wi.intersectSphere(uo,Cf)===null||Wi.origin.distanceToSquared(Cf)>(e.far-e.near)**2))&&(Rf.copy(s).invert(),Wi.copy(e.ray).applyMatrix4(Rf),!(i.boundingBox!==null&&Wi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Wi)))}_computeIntersections(e,t,i){let r;const s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,f=s.attributes.normal,h=s.groups,m=s.drawRange;if(a!==null)if(Array.isArray(o))for(let _=0,g=h.length;_<g;_++){const p=h[_],d=o[p.materialIndex],S=Math.max(p.start,m.start),M=Math.min(a.count,Math.min(p.start+p.count,m.start+m.count));for(let y=S,R=M;y<R;y+=3){const A=a.getX(y),C=a.getX(y+1),D=a.getX(y+2);r=_o(this,d,e,i,c,u,f,A,C,D),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{const _=Math.max(0,m.start),g=Math.min(a.count,m.start+m.count);for(let p=_,d=g;p<d;p+=3){const S=a.getX(p),M=a.getX(p+1),y=a.getX(p+2);r=_o(this,o,e,i,c,u,f,S,M,y),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let _=0,g=h.length;_<g;_++){const p=h[_],d=o[p.materialIndex],S=Math.max(p.start,m.start),M=Math.min(l.count,Math.min(p.start+p.count,m.start+m.count));for(let y=S,R=M;y<R;y+=3){const A=y,C=y+1,D=y+2;r=_o(this,d,e,i,c,u,f,A,C,D),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{const _=Math.max(0,m.start),g=Math.min(l.count,m.start+m.count);for(let p=_,d=g;p<d;p+=3){const S=p,M=p+1,y=p+2;r=_o(this,o,e,i,c,u,f,S,M,y),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}}}function Q0(n,e,t,i,r,s,o,a){let l;if(e.side===ln?l=i.intersectTriangle(o,s,r,!0,a):l=i.intersectTriangle(r,s,o,e.side===Oi,a),l===null)return null;go.copy(a),go.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(go);return c<t.near||c>t.far?null:{distance:c,point:go.clone(),object:n}}function _o(n,e,t,i,r,s,o,a,l,c){n.getVertexPosition(a,fo),n.getVertexPosition(l,ho),n.getVertexPosition(c,po);const u=Q0(n,e,t,i,fo,ho,po,Pf);if(u){const f=new K;Sn.getBarycoord(Pf,fo,ho,po,f),r&&(u.uv=Sn.getInterpolatedAttribute(r,a,l,c,f,new dt)),s&&(u.uv1=Sn.getInterpolatedAttribute(s,a,l,c,f,new dt)),o&&(u.normal=Sn.getInterpolatedAttribute(o,a,l,c,f,new K),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const h={a,b:l,c,normal:new K,materialIndex:0};Sn.getNormal(fo,ho,po,h.normal),u.face=h,u.barycoord=f}return u}class Xs extends gn{constructor(e=1,t=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const l=[],c=[],u=[],f=[];let h=0,m=0;_("z","y","x",-1,-1,i,t,e,o,s,0),_("z","y","x",1,-1,i,t,-e,o,s,1),_("x","z","y",1,1,e,i,t,r,o,2),_("x","z","y",1,-1,e,i,-t,r,o,3),_("x","y","z",1,-1,e,t,i,r,s,4),_("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new Wt(c,3)),this.setAttribute("normal",new Wt(u,3)),this.setAttribute("uv",new Wt(f,2));function _(g,p,d,S,M,y,R,A,C,D,E){const x=y/C,L=R/D,U=y/2,I=R/2,z=A/2,$=C+1,H=D+1;let F=0,B=0;const le=new K;for(let ce=0;ce<H;ce++){const he=ce*L-I;for(let Le=0;Le<$;Le++){const He=Le*x-U;le[g]=He*S,le[p]=he*M,le[d]=z,c.push(le.x,le.y,le.z),le[g]=0,le[p]=0,le[d]=A>0?1:-1,u.push(le.x,le.y,le.z),f.push(Le/C),f.push(1-ce/D),F+=1}}for(let ce=0;ce<D;ce++)for(let he=0;he<C;he++){const Le=h+he+$*ce,He=h+he+$*(ce+1),te=h+(he+1)+$*(ce+1),j=h+(he+1)+$*ce;l.push(Le,He,j),l.push(He,te,j),B+=6}a.addGroup(m,B,E),m+=B,h+=F}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Xs(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Kr(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function qt(n){const e={};for(let t=0;t<n.length;t++){const i=Kr(n[t]);for(const r in i)e[r]=i[r]}return e}function ex(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function gp(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:st.workingColorSpace}const tx={clone:Kr,merge:qt};var nx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ix=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Rn extends ns{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=nx,this.fragmentShader=ix,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Kr(e.uniforms),this.uniformsGroups=ex(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class _p extends en{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Mt,this.projectionMatrix=new Mt,this.projectionMatrixInverse=new Mt,this.coordinateSystem=mi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Ti=new K,Lf=new dt,Df=new dt;class yn extends _p{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Mc*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Fo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Mc*2*Math.atan(Math.tan(Fo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Ti.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ti.x,Ti.y).multiplyScalar(-e/Ti.z),Ti.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ti.x,Ti.y).multiplyScalar(-e/Ti.z)}getViewSize(e,t){return this.getViewBounds(e,Lf,Df),t.subVectors(Df,Lf)}setViewOffset(e,t,i,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Fo*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*i/c,r*=o.width/l,i*=o.height/c}const a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const wr=-90,Ar=1;class rx extends en{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new yn(wr,Ar,e,t);r.layers=this.layers,this.add(r);const s=new yn(wr,Ar,e,t);s.layers=this.layers,this.add(s);const o=new yn(wr,Ar,e,t);o.layers=this.layers,this.add(o);const a=new yn(wr,Ar,e,t);a.layers=this.layers,this.add(a);const l=new yn(wr,Ar,e,t);l.layers=this.layers,this.add(l);const c=new yn(wr,Ar,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,r,s,o,a,l]=t;for(const c of t)this.remove(c);if(e===mi)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ea)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,l,c,u]=this.children,f=e.getRenderTarget(),h=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;const g=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,s),e.setRenderTarget(i,1,r),e.render(t,o),e.setRenderTarget(i,2,r),e.render(t,a),e.setRenderTarget(i,3,r),e.render(t,l),e.setRenderTarget(i,4,r),e.render(t,c),i.texture.generateMipmaps=g,e.setRenderTarget(i,5,r),e.render(t,u),e.setRenderTarget(f,h,m),e.xr.enabled=_,i.texture.needsPMREMUpdate=!0}}class vp extends Qt{constructor(e,t,i,r,s,o,a,l,c,u){e=e!==void 0?e:[],t=t!==void 0?t:Wr,super(e,t,i,r,s,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class sx extends lr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new vp(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:bn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Xs(5,5,5),s=new Rn({name:"CubemapFromEquirect",uniforms:Kr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:ln,blending:Ii});s.uniforms.tEquirect.value=t;const o=new jt(r,s),a=t.minFilter;return t.minFilter===ir&&(t.minFilter=bn),new rx(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,i,r){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(s)}}class Ur extends en{constructor(){super(),this.isGroup=!0,this.type="Group"}}const ox={type:"move"};class ll{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ur,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ur,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new K,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new K),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ur,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new K,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new K),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(const g of e.hand.values()){const p=t.getJointPose(g,i),d=this._getHandJoint(c,g);p!==null&&(d.matrix.fromArray(p.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=p.radius),d.visible=p!==null}const u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],h=u.position.distanceTo(f.position),m=.02,_=.005;c.inputState.pinching&&h>m+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=m-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(ox)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new Ur;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}class Uf extends en{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new vi,this.environmentIntensity=1,this.environmentRotation=new vi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class ax extends Qt{constructor(e=null,t=1,i=1,r,s,o,a,l,c=pn,u=pn,f,h){super(null,o,a,l,c,u,r,s,f,h),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const cl=new K,lx=new K,cx=new Ke;class ji{constructor(e=new K(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const r=cl.subVectors(i,t).cross(lx.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(cl),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||cx.getNormalMatrix(e),r=this.coplanarPoint(cl).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const $i=new $s,vo=new K;class xp{constructor(e=new ji,t=new ji,i=new ji,r=new ji,s=new ji,o=new ji){this.planes=[e,t,i,r,s,o]}set(e,t,i,r,s,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=mi){const i=this.planes,r=e.elements,s=r[0],o=r[1],a=r[2],l=r[3],c=r[4],u=r[5],f=r[6],h=r[7],m=r[8],_=r[9],g=r[10],p=r[11],d=r[12],S=r[13],M=r[14],y=r[15];if(i[0].setComponents(l-s,h-c,p-m,y-d).normalize(),i[1].setComponents(l+s,h+c,p+m,y+d).normalize(),i[2].setComponents(l+o,h+u,p+_,y+S).normalize(),i[3].setComponents(l-o,h-u,p-_,y-S).normalize(),i[4].setComponents(l-a,h-f,p-g,y-M).normalize(),t===mi)i[5].setComponents(l+a,h+f,p+g,y+M).normalize();else if(t===ea)i[5].setComponents(a,f,g,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),$i.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),$i.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere($i)}intersectsSprite(e){return $i.center.set(0,0,0),$i.radius=.7071067811865476,$i.applyMatrix4(e.matrixWorld),this.intersectsSphere($i)}intersectsSphere(e){const t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const r=t[i];if(vo.x=r.normal.x>0?e.max.x:e.min.x,vo.y=r.normal.y>0?e.max.y:e.min.y,vo.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(vo)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Mp extends ns{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Qe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const na=new K,ia=new K,If=new Mt,ps=new ba,xo=new $s,ul=new K,Nf=new K;class ux extends en{constructor(e=new gn,t=new Mp){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[0];for(let r=1,s=t.count;r<s;r++)na.fromBufferAttribute(t,r-1),ia.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=na.distanceTo(ia);e.setAttribute("lineDistance",new Wt(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const i=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),xo.copy(i.boundingSphere),xo.applyMatrix4(r),xo.radius+=s,e.ray.intersectsSphere(xo)===!1)return;If.copy(r).invert(),ps.copy(e.ray).applyMatrix4(If);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=i.index,h=i.attributes.position;if(u!==null){const m=Math.max(0,o.start),_=Math.min(u.count,o.start+o.count);for(let g=m,p=_-1;g<p;g+=c){const d=u.getX(g),S=u.getX(g+1),M=Mo(this,e,ps,l,d,S,g);M&&t.push(M)}if(this.isLineLoop){const g=u.getX(_-1),p=u.getX(m),d=Mo(this,e,ps,l,g,p,_-1);d&&t.push(d)}}else{const m=Math.max(0,o.start),_=Math.min(h.count,o.start+o.count);for(let g=m,p=_-1;g<p;g+=c){const d=Mo(this,e,ps,l,g,g+1,g);d&&t.push(d)}if(this.isLineLoop){const g=Mo(this,e,ps,l,_-1,m,_-1);g&&t.push(g)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function Mo(n,e,t,i,r,s,o){const a=n.geometry.attributes.position;if(na.fromBufferAttribute(a,r),ia.fromBufferAttribute(a,s),t.distanceSqToSegment(na,ia,ul,Nf)>i)return;ul.applyMatrix4(n.matrixWorld);const c=e.ray.origin.distanceTo(ul);if(!(c<e.near||c>e.far))return{distance:c,point:Nf.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}const Ff=new K,Of=new K;class Bf extends ux{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[];for(let r=0,s=t.count;r<s;r+=2)Ff.fromBufferAttribute(t,r),Of.fromBufferAttribute(t,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+Ff.distanceTo(Of);e.setAttribute("lineDistance",new Wt(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class fx extends ns{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Qe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const kf=new Mt,yc=new ba,yo=new $s,So=new K;class dx extends en{constructor(e=new gn,t=new fx){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const i=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),yo.copy(i.boundingSphere),yo.applyMatrix4(r),yo.radius+=s,e.ray.intersectsSphere(yo)===!1)return;kf.copy(r).invert(),yc.copy(e.ray).applyMatrix4(kf);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,f=i.attributes.position;if(c!==null){const h=Math.max(0,o.start),m=Math.min(c.count,o.start+o.count);for(let _=h,g=m;_<g;_++){const p=c.getX(_);So.fromBufferAttribute(f,p),zf(So,p,l,r,e,t,this)}}else{const h=Math.max(0,o.start),m=Math.min(f.count,o.start+o.count);for(let _=h,g=m;_<g;_++)So.fromBufferAttribute(f,_),zf(So,_,l,r,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function zf(n,e,t,i,r,s,o){const a=yc.distanceSqToPoint(n);if(a<t){const l=new K;yc.closestPointToPoint(n,l),l.applyMatrix4(i);const c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class yp extends Qt{constructor(e,t,i,r,s,o,a,l,c,u=Or){if(u!==Or&&u!==qr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&u===Or&&(i=ar),i===void 0&&u===qr&&(i=Xr),super(null,r,s,o,a,l,u,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:pn,this.minFilter=l!==void 0?l:pn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const Eo=new K,bo=new K,fl=new K,To=new Sn;class hx extends gn{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){const r=Math.pow(10,4),s=Math.cos(Fo*t),o=e.getIndex(),a=e.getAttribute("position"),l=o?o.count:a.count,c=[0,0,0],u=["a","b","c"],f=new Array(3),h={},m=[];for(let _=0;_<l;_+=3){o?(c[0]=o.getX(_),c[1]=o.getX(_+1),c[2]=o.getX(_+2)):(c[0]=_,c[1]=_+1,c[2]=_+2);const{a:g,b:p,c:d}=To;if(g.fromBufferAttribute(a,c[0]),p.fromBufferAttribute(a,c[1]),d.fromBufferAttribute(a,c[2]),To.getNormal(fl),f[0]=`${Math.round(g.x*r)},${Math.round(g.y*r)},${Math.round(g.z*r)}`,f[1]=`${Math.round(p.x*r)},${Math.round(p.y*r)},${Math.round(p.z*r)}`,f[2]=`${Math.round(d.x*r)},${Math.round(d.y*r)},${Math.round(d.z*r)}`,!(f[0]===f[1]||f[1]===f[2]||f[2]===f[0]))for(let S=0;S<3;S++){const M=(S+1)%3,y=f[S],R=f[M],A=To[u[S]],C=To[u[M]],D=`${y}_${R}`,E=`${R}_${y}`;E in h&&h[E]?(fl.dot(h[E].normal)<=s&&(m.push(A.x,A.y,A.z),m.push(C.x,C.y,C.z)),h[E]=null):D in h||(h[D]={index0:c[S],index1:c[M],normal:fl.clone()})}}for(const _ in h)if(h[_]){const{index0:g,index1:p}=h[_];Eo.fromBufferAttribute(a,g),bo.fromBufferAttribute(a,p),m.push(Eo.x,Eo.y,Eo.z),m.push(bo.x,bo.y,bo.z)}this.setAttribute("position",new Wt(m,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}}class cr extends gn{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};const s=e/2,o=t/2,a=Math.floor(i),l=Math.floor(r),c=a+1,u=l+1,f=e/a,h=t/l,m=[],_=[],g=[],p=[];for(let d=0;d<u;d++){const S=d*h-o;for(let M=0;M<c;M++){const y=M*f-s;_.push(y,-S,0),g.push(0,0,1),p.push(M/a),p.push(1-d/l)}}for(let d=0;d<l;d++)for(let S=0;S<a;S++){const M=S+c*d,y=S+c*(d+1),R=S+1+c*(d+1),A=S+1+c*d;m.push(M,y,A),m.push(y,R,A)}this.setIndex(m),this.setAttribute("position",new Wt(_,3)),this.setAttribute("normal",new Wt(g,3)),this.setAttribute("uv",new Wt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new cr(e.width,e.height,e.widthSegments,e.heightSegments)}}class cu extends gn{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(o+a,Math.PI);let c=0;const u=[],f=new K,h=new K,m=[],_=[],g=[],p=[];for(let d=0;d<=i;d++){const S=[],M=d/i;let y=0;d===0&&o===0?y=.5/t:d===i&&l===Math.PI&&(y=-.5/t);for(let R=0;R<=t;R++){const A=R/t;f.x=-e*Math.cos(r+A*s)*Math.sin(o+M*a),f.y=e*Math.cos(o+M*a),f.z=e*Math.sin(r+A*s)*Math.sin(o+M*a),_.push(f.x,f.y,f.z),h.copy(f).normalize(),g.push(h.x,h.y,h.z),p.push(A+y,1-M),S.push(c++)}u.push(S)}for(let d=0;d<i;d++)for(let S=0;S<t;S++){const M=u[d][S+1],y=u[d][S],R=u[d+1][S],A=u[d+1][S+1];(d!==0||o>0)&&m.push(M,y,A),(d!==i-1||l<Math.PI)&&m.push(y,R,A)}this.setIndex(m),this.setAttribute("position",new Wt(_,3)),this.setAttribute("normal",new Wt(g,3)),this.setAttribute("uv",new Wt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new cu(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class px extends ns{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=y0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class mx extends ns{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Sp extends _p{constructor(e=-1,t=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,o=i+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class gx extends yn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e,this.index=0}}class _x{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Hf(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=Hf();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function Hf(){return performance.now()}const Vf=new Mt;class vx{constructor(e,t,i=0,r=1/0){this.ray=new ba(e,t),this.near=i,this.far=r,this.camera=null,this.layers=new lu,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Vf.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Vf),this}intersectObject(e,t=!0,i=[]){return Sc(e,this,i,t),i.sort(Gf),i}intersectObjects(e,t=!0,i=[]){for(let r=0,s=e.length;r<s;r++)Sc(e[r],this,i,t);return i.sort(Gf),i}}function Gf(n,e){return n.distance-e.distance}function Sc(n,e,t,i){let r=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(r=!1),r===!0&&i===!0){const s=n.children;for(let o=0,a=s.length;o<a;o++)Sc(s[o],e,t,!0)}}function Wf(n,e,t,i){const r=xx(i);switch(t){case np:return n*e;case rp:return n*e;case sp:return n*e*2;case op:return n*e/r.components*r.byteLength;case su:return n*e/r.components*r.byteLength;case ap:return n*e*2/r.components*r.byteLength;case ou:return n*e*2/r.components*r.byteLength;case ip:return n*e*3/r.components*r.byteLength;case Tn:return n*e*4/r.components*r.byteLength;case au:return n*e*4/r.components*r.byteLength;case Lo:case Do:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Uo:case Io:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Kl:case Zl:return Math.max(n,16)*Math.max(e,8)/4;case Yl:case jl:return Math.max(n,8)*Math.max(e,8)/2;case Jl:case Ql:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case ec:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case tc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case nc:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case ic:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case rc:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case sc:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case oc:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case ac:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case lc:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case cc:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case uc:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case fc:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case dc:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case hc:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case pc:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case No:case mc:case gc:return Math.ceil(n/4)*Math.ceil(e/4)*16;case lp:case _c:return Math.ceil(n/4)*Math.ceil(e/4)*8;case vc:case xc:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function xx(n){switch(n){case _i:case Qh:return{byteLength:1,components:1};case Bs:case ep:case Hs:return{byteLength:2,components:1};case iu:case ru:return{byteLength:2,components:4};case ar:case nu:case pi:return{byteLength:4,components:1};case tp:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:tu}}));typeof window!="undefined"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=tu);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Ep(){let n=null,e=!1,t=null,i=null;function r(s,o){t(s,o),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function Mx(n){const e=new WeakMap;function t(a,l){const c=a.array,u=a.usage,f=c.byteLength,h=n.createBuffer();n.bindBuffer(l,h),n.bufferData(l,c,u),a.onUploadCallback();let m;if(c instanceof Float32Array)m=n.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?m=n.HALF_FLOAT:m=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=n.SHORT;else if(c instanceof Uint32Array)m=n.UNSIGNED_INT;else if(c instanceof Int32Array)m=n.INT;else if(c instanceof Int8Array)m=n.BYTE;else if(c instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function i(a,l,c){const u=l.array,f=l.updateRanges;if(n.bindBuffer(c,a),f.length===0)n.bufferSubData(c,0,u);else{f.sort((m,_)=>m.start-_.start);let h=0;for(let m=1;m<f.length;m++){const _=f[h],g=f[m];g.start<=_.start+_.count+1?_.count=Math.max(_.count,g.start+g.count-_.start):(++h,f[h]=g)}f.length=h+1;for(let m=0,_=f.length;m<_;m++){const g=f[m];n.bufferSubData(c,g.start*u.BYTES_PER_ELEMENT,u,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}var yx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Sx=`#ifdef USE_ALPHAHASH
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
#endif`,Ex=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,bx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Tx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,wx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ax=`#ifdef USE_AOMAP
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
#endif`,Rx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Cx=`#ifdef USE_BATCHING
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
#endif`,Px=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Lx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Dx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ux=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ix=`#ifdef USE_IRIDESCENCE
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
#endif`,Nx=`#ifdef USE_BUMPMAP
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
#endif`,Fx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ox=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Bx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,kx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,zx=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Hx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Vx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Gx=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Wx=`#define PI 3.141592653589793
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
} // validated`,$x=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Xx=`vec3 transformedNormal = objectNormal;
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
#endif`,qx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Yx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Kx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,jx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Zx="gl_FragColor = linearToOutputTexel( gl_FragColor );",Jx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Qx=`#ifdef USE_ENVMAP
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
#endif`,eM=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,tM=`#ifdef USE_ENVMAP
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
#endif`,nM=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,iM=`#ifdef USE_ENVMAP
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
#endif`,rM=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,sM=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,oM=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,aM=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,lM=`#ifdef USE_GRADIENTMAP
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
}`,cM=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,uM=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,fM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,dM=`uniform bool receiveShadow;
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
#endif`,hM=`#ifdef USE_ENVMAP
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
#endif`,pM=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,mM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,gM=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,_M=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,vM=`PhysicalMaterial material;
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
#endif`,xM=`struct PhysicalMaterial {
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
}`,MM=`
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
#endif`,SM=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,EM=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,bM=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,TM=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,wM=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,AM=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,RM=`#ifdef USE_MAP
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
#endif`,PM=`#if defined( USE_POINTS_UV )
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
#endif`,LM=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,DM=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,UM=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,IM=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,NM=`#ifdef USE_MORPHNORMALS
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
#endif`,OM=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,BM=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,kM=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,zM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,HM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,VM=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,GM=`#ifdef USE_NORMALMAP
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
#endif`,WM=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,$M=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,XM=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,qM=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,YM=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,KM=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,jM=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ZM=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,JM=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,QM=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ey=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ty=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ny=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,iy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ry=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,sy=`float getShadowMask() {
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
}`,oy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ay=`#ifdef USE_SKINNING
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
#endif`,ly=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,cy=`#ifdef USE_SKINNING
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
#endif`,uy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,fy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,dy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,hy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,py=`#ifdef USE_TRANSMISSION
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
#endif`,my=`#ifdef USE_TRANSMISSION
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
#endif`,gy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_y=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const My=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,yy=`uniform sampler2D t2D;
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
}`,Sy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ey=`#ifdef ENVMAP_TYPE_CUBE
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
}`,by=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ty=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wy=`#include <common>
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
}`,Ay=`#if DEPTH_PACKING == 3200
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
}`,Ry=`#define DISTANCE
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
}`,Cy=`#define DISTANCE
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
}`,Py=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ly=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Dy=`uniform float scale;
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
}`,Uy=`uniform vec3 diffuse;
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
}`,Iy=`#include <common>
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
}`,Ny=`uniform vec3 diffuse;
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
}`,Fy=`#define LAMBERT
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
}`,Oy=`#define LAMBERT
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
}`,By=`#define MATCAP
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
}`,ky=`#define MATCAP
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
}`,zy=`#define NORMAL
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
}`,Hy=`#define NORMAL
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
}`,Vy=`#define PHONG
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
}`,Gy=`#define PHONG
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
}`,Wy=`#define STANDARD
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
}`,$y=`#define STANDARD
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
}`,Xy=`#define TOON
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
}`,qy=`#define TOON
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
}`,Yy=`uniform float size;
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
}`,Ky=`uniform vec3 diffuse;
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
}`,jy=`#include <common>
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
}`,Zy=`uniform vec3 color;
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
}`,Jy=`uniform float rotation;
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
}`,Qy=`uniform vec3 diffuse;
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
}`,je={alphahash_fragment:yx,alphahash_pars_fragment:Sx,alphamap_fragment:Ex,alphamap_pars_fragment:bx,alphatest_fragment:Tx,alphatest_pars_fragment:wx,aomap_fragment:Ax,aomap_pars_fragment:Rx,batching_pars_vertex:Cx,batching_vertex:Px,begin_vertex:Lx,beginnormal_vertex:Dx,bsdfs:Ux,iridescence_fragment:Ix,bumpmap_pars_fragment:Nx,clipping_planes_fragment:Fx,clipping_planes_pars_fragment:Ox,clipping_planes_pars_vertex:Bx,clipping_planes_vertex:kx,color_fragment:zx,color_pars_fragment:Hx,color_pars_vertex:Vx,color_vertex:Gx,common:Wx,cube_uv_reflection_fragment:$x,defaultnormal_vertex:Xx,displacementmap_pars_vertex:qx,displacementmap_vertex:Yx,emissivemap_fragment:Kx,emissivemap_pars_fragment:jx,colorspace_fragment:Zx,colorspace_pars_fragment:Jx,envmap_fragment:Qx,envmap_common_pars_fragment:eM,envmap_pars_fragment:tM,envmap_pars_vertex:nM,envmap_physical_pars_fragment:hM,envmap_vertex:iM,fog_vertex:rM,fog_pars_vertex:sM,fog_fragment:oM,fog_pars_fragment:aM,gradientmap_pars_fragment:lM,lightmap_pars_fragment:cM,lights_lambert_fragment:uM,lights_lambert_pars_fragment:fM,lights_pars_begin:dM,lights_toon_fragment:pM,lights_toon_pars_fragment:mM,lights_phong_fragment:gM,lights_phong_pars_fragment:_M,lights_physical_fragment:vM,lights_physical_pars_fragment:xM,lights_fragment_begin:MM,lights_fragment_maps:yM,lights_fragment_end:SM,logdepthbuf_fragment:EM,logdepthbuf_pars_fragment:bM,logdepthbuf_pars_vertex:TM,logdepthbuf_vertex:wM,map_fragment:AM,map_pars_fragment:RM,map_particle_fragment:CM,map_particle_pars_fragment:PM,metalnessmap_fragment:LM,metalnessmap_pars_fragment:DM,morphinstance_vertex:UM,morphcolor_vertex:IM,morphnormal_vertex:NM,morphtarget_pars_vertex:FM,morphtarget_vertex:OM,normal_fragment_begin:BM,normal_fragment_maps:kM,normal_pars_fragment:zM,normal_pars_vertex:HM,normal_vertex:VM,normalmap_pars_fragment:GM,clearcoat_normal_fragment_begin:WM,clearcoat_normal_fragment_maps:$M,clearcoat_pars_fragment:XM,iridescence_pars_fragment:qM,opaque_fragment:YM,packing:KM,premultiplied_alpha_fragment:jM,project_vertex:ZM,dithering_fragment:JM,dithering_pars_fragment:QM,roughnessmap_fragment:ey,roughnessmap_pars_fragment:ty,shadowmap_pars_fragment:ny,shadowmap_pars_vertex:iy,shadowmap_vertex:ry,shadowmask_pars_fragment:sy,skinbase_vertex:oy,skinning_pars_vertex:ay,skinning_vertex:ly,skinnormal_vertex:cy,specularmap_fragment:uy,specularmap_pars_fragment:fy,tonemapping_fragment:dy,tonemapping_pars_fragment:hy,transmission_fragment:py,transmission_pars_fragment:my,uv_pars_fragment:gy,uv_pars_vertex:_y,uv_vertex:vy,worldpos_vertex:xy,background_vert:My,background_frag:yy,backgroundCube_vert:Sy,backgroundCube_frag:Ey,cube_vert:by,cube_frag:Ty,depth_vert:wy,depth_frag:Ay,distanceRGBA_vert:Ry,distanceRGBA_frag:Cy,equirect_vert:Py,equirect_frag:Ly,linedashed_vert:Dy,linedashed_frag:Uy,meshbasic_vert:Iy,meshbasic_frag:Ny,meshlambert_vert:Fy,meshlambert_frag:Oy,meshmatcap_vert:By,meshmatcap_frag:ky,meshnormal_vert:zy,meshnormal_frag:Hy,meshphong_vert:Vy,meshphong_frag:Gy,meshphysical_vert:Wy,meshphysical_frag:$y,meshtoon_vert:Xy,meshtoon_frag:qy,points_vert:Yy,points_frag:Ky,shadow_vert:jy,shadow_frag:Zy,sprite_vert:Jy,sprite_frag:Qy},ye={common:{diffuse:{value:new Qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ke}},envmap:{envMap:{value:null},envMapRotation:{value:new Ke},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ke}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ke}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ke},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ke},normalScale:{value:new dt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ke},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ke}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ke}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ke}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Qe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0},uvTransform:{value:new Ke}},sprite:{diffuse:{value:new Qe(16777215)},opacity:{value:1},center:{value:new dt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}}},jn={basic:{uniforms:qt([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.fog]),vertexShader:je.meshbasic_vert,fragmentShader:je.meshbasic_frag},lambert:{uniforms:qt([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new Qe(0)}}]),vertexShader:je.meshlambert_vert,fragmentShader:je.meshlambert_frag},phong:{uniforms:qt([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new Qe(0)},specular:{value:new Qe(1118481)},shininess:{value:30}}]),vertexShader:je.meshphong_vert,fragmentShader:je.meshphong_frag},standard:{uniforms:qt([ye.common,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.roughnessmap,ye.metalnessmap,ye.fog,ye.lights,{emissive:{value:new Qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag},toon:{uniforms:qt([ye.common,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.gradientmap,ye.fog,ye.lights,{emissive:{value:new Qe(0)}}]),vertexShader:je.meshtoon_vert,fragmentShader:je.meshtoon_frag},matcap:{uniforms:qt([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,{matcap:{value:null}}]),vertexShader:je.meshmatcap_vert,fragmentShader:je.meshmatcap_frag},points:{uniforms:qt([ye.points,ye.fog]),vertexShader:je.points_vert,fragmentShader:je.points_frag},dashed:{uniforms:qt([ye.common,ye.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:je.linedashed_vert,fragmentShader:je.linedashed_frag},depth:{uniforms:qt([ye.common,ye.displacementmap]),vertexShader:je.depth_vert,fragmentShader:je.depth_frag},normal:{uniforms:qt([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,{opacity:{value:1}}]),vertexShader:je.meshnormal_vert,fragmentShader:je.meshnormal_frag},sprite:{uniforms:qt([ye.sprite,ye.fog]),vertexShader:je.sprite_vert,fragmentShader:je.sprite_frag},background:{uniforms:{uvTransform:{value:new Ke},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:je.background_vert,fragmentShader:je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ke}},vertexShader:je.backgroundCube_vert,fragmentShader:je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:je.cube_vert,fragmentShader:je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:je.equirect_vert,fragmentShader:je.equirect_frag},distanceRGBA:{uniforms:qt([ye.common,ye.displacementmap,{referencePosition:{value:new K},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:je.distanceRGBA_vert,fragmentShader:je.distanceRGBA_frag},shadow:{uniforms:qt([ye.lights,ye.fog,{color:{value:new Qe(0)},opacity:{value:1}}]),vertexShader:je.shadow_vert,fragmentShader:je.shadow_frag}};jn.physical={uniforms:qt([jn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ke},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ke},clearcoatNormalScale:{value:new dt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ke},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ke},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ke},sheen:{value:0},sheenColor:{value:new Qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ke},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ke},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ke},transmissionSamplerSize:{value:new dt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ke},attenuationDistance:{value:0},attenuationColor:{value:new Qe(0)},specularColor:{value:new Qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ke},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ke},anisotropyVector:{value:new dt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ke}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag};const wo={r:0,b:0,g:0},Xi=new vi,eS=new Mt;function tS(n,e,t,i,r,s,o){const a=new Qe(0);let l=s===!0?0:1,c,u,f=null,h=0,m=null;function _(M){let y=M.isScene===!0?M.background:null;return y&&y.isTexture&&(y=(M.backgroundBlurriness>0?t:e).get(y)),y}function g(M){let y=!1;const R=_(M);R===null?d(a,l):R&&R.isColor&&(d(R,1),y=!0);const A=n.xr.getEnvironmentBlendMode();A==="additive"?i.buffers.color.setClear(0,0,0,1,o):A==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||y)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function p(M,y){const R=_(y);R&&(R.isCubeTexture||R.mapping===Ea)?(u===void 0&&(u=new jt(new Xs(1,1,1),new Rn({name:"BackgroundCubeMaterial",uniforms:Kr(jn.backgroundCube.uniforms),vertexShader:jn.backgroundCube.vertexShader,fragmentShader:jn.backgroundCube.fragmentShader,side:ln,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(A,C,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),Xi.copy(y.backgroundRotation),Xi.x*=-1,Xi.y*=-1,Xi.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1&&(Xi.y*=-1,Xi.z*=-1),u.material.uniforms.envMap.value=R,u.material.uniforms.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(eS.makeRotationFromEuler(Xi)),u.material.toneMapped=st.getTransfer(R.colorSpace)!==ut,(f!==R||h!==R.version||m!==n.toneMapping)&&(u.material.needsUpdate=!0,f=R,h=R.version,m=n.toneMapping),u.layers.enableAll(),M.unshift(u,u.geometry,u.material,0,0,null)):R&&R.isTexture&&(c===void 0&&(c=new jt(new cr(2,2),new Rn({name:"BackgroundMaterial",uniforms:Kr(jn.background.uniforms),vertexShader:jn.background.vertexShader,fragmentShader:jn.background.fragmentShader,side:Oi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=R,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=st.getTransfer(R.colorSpace)!==ut,R.matrixAutoUpdate===!0&&R.updateMatrix(),c.material.uniforms.uvTransform.value.copy(R.matrix),(f!==R||h!==R.version||m!==n.toneMapping)&&(c.material.needsUpdate=!0,f=R,h=R.version,m=n.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function d(M,y){M.getRGB(wo,gp(n)),i.buffers.color.setClear(wo.r,wo.g,wo.b,y,o)}function S(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,y=1){a.set(M),l=y,d(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,d(a,l)},render:g,addToRenderList:p,dispose:S}}function nS(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=h(null);let s=r,o=!1;function a(x,L,U,I,z){let $=!1;const H=f(I,U,L);s!==H&&(s=H,c(s.object)),$=m(x,I,U,z),$&&_(x,I,U,z),z!==null&&e.update(z,n.ELEMENT_ARRAY_BUFFER),($||o)&&(o=!1,y(x,L,U,I),z!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(z).buffer))}function l(){return n.createVertexArray()}function c(x){return n.bindVertexArray(x)}function u(x){return n.deleteVertexArray(x)}function f(x,L,U){const I=U.wireframe===!0;let z=i[x.id];z===void 0&&(z={},i[x.id]=z);let $=z[L.id];$===void 0&&($={},z[L.id]=$);let H=$[I];return H===void 0&&(H=h(l()),$[I]=H),H}function h(x){const L=[],U=[],I=[];for(let z=0;z<t;z++)L[z]=0,U[z]=0,I[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:U,attributeDivisors:I,object:x,attributes:{},index:null}}function m(x,L,U,I){const z=s.attributes,$=L.attributes;let H=0;const F=U.getAttributes();for(const B in F)if(F[B].location>=0){const ce=z[B];let he=$[B];if(he===void 0&&(B==="instanceMatrix"&&x.instanceMatrix&&(he=x.instanceMatrix),B==="instanceColor"&&x.instanceColor&&(he=x.instanceColor)),ce===void 0||ce.attribute!==he||he&&ce.data!==he.data)return!0;H++}return s.attributesNum!==H||s.index!==I}function _(x,L,U,I){const z={},$=L.attributes;let H=0;const F=U.getAttributes();for(const B in F)if(F[B].location>=0){let ce=$[B];ce===void 0&&(B==="instanceMatrix"&&x.instanceMatrix&&(ce=x.instanceMatrix),B==="instanceColor"&&x.instanceColor&&(ce=x.instanceColor));const he={};he.attribute=ce,ce&&ce.data&&(he.data=ce.data),z[B]=he,H++}s.attributes=z,s.attributesNum=H,s.index=I}function g(){const x=s.newAttributes;for(let L=0,U=x.length;L<U;L++)x[L]=0}function p(x){d(x,0)}function d(x,L){const U=s.newAttributes,I=s.enabledAttributes,z=s.attributeDivisors;U[x]=1,I[x]===0&&(n.enableVertexAttribArray(x),I[x]=1),z[x]!==L&&(n.vertexAttribDivisor(x,L),z[x]=L)}function S(){const x=s.newAttributes,L=s.enabledAttributes;for(let U=0,I=L.length;U<I;U++)L[U]!==x[U]&&(n.disableVertexAttribArray(U),L[U]=0)}function M(x,L,U,I,z,$,H){H===!0?n.vertexAttribIPointer(x,L,U,z,$):n.vertexAttribPointer(x,L,U,I,z,$)}function y(x,L,U,I){g();const z=I.attributes,$=U.getAttributes(),H=L.defaultAttributeValues;for(const F in $){const B=$[F];if(B.location>=0){let le=z[F];if(le===void 0&&(F==="instanceMatrix"&&x.instanceMatrix&&(le=x.instanceMatrix),F==="instanceColor"&&x.instanceColor&&(le=x.instanceColor)),le!==void 0){const ce=le.normalized,he=le.itemSize,Le=e.get(le);if(Le===void 0)continue;const He=Le.buffer,te=Le.type,j=Le.bytesPerElement,ae=te===n.INT||te===n.UNSIGNED_INT||le.gpuType===nu;if(le.isInterleavedBufferAttribute){const se=le.data,_e=se.stride,Ue=le.offset;if(se.isInstancedInterleavedBuffer){for(let Be=0;Be<B.locationSize;Be++)d(B.location+Be,se.meshPerAttribute);x.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let Be=0;Be<B.locationSize;Be++)p(B.location+Be);n.bindBuffer(n.ARRAY_BUFFER,He);for(let Be=0;Be<B.locationSize;Be++)M(B.location+Be,he/B.locationSize,te,ce,_e*j,(Ue+he/B.locationSize*Be)*j,ae)}else{if(le.isInstancedBufferAttribute){for(let se=0;se<B.locationSize;se++)d(B.location+se,le.meshPerAttribute);x.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let se=0;se<B.locationSize;se++)p(B.location+se);n.bindBuffer(n.ARRAY_BUFFER,He);for(let se=0;se<B.locationSize;se++)M(B.location+se,he/B.locationSize,te,ce,he*j,he/B.locationSize*se*j,ae)}}else if(H!==void 0){const ce=H[F];if(ce!==void 0)switch(ce.length){case 2:n.vertexAttrib2fv(B.location,ce);break;case 3:n.vertexAttrib3fv(B.location,ce);break;case 4:n.vertexAttrib4fv(B.location,ce);break;default:n.vertexAttrib1fv(B.location,ce)}}}}S()}function R(){D();for(const x in i){const L=i[x];for(const U in L){const I=L[U];for(const z in I)u(I[z].object),delete I[z];delete L[U]}delete i[x]}}function A(x){if(i[x.id]===void 0)return;const L=i[x.id];for(const U in L){const I=L[U];for(const z in I)u(I[z].object),delete I[z];delete L[U]}delete i[x.id]}function C(x){for(const L in i){const U=i[L];if(U[x.id]===void 0)continue;const I=U[x.id];for(const z in I)u(I[z].object),delete I[z];delete U[x.id]}}function D(){E(),o=!0,s!==r&&(s=r,c(s.object))}function E(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:D,resetDefaultState:E,dispose:R,releaseStatesOfGeometry:A,releaseStatesOfProgram:C,initAttributes:g,enableAttribute:p,disableUnusedAttributes:S}}function iS(n,e,t){let i;function r(c){i=c}function s(c,u){n.drawArrays(i,c,u),t.update(u,i,1)}function o(c,u,f){f!==0&&(n.drawArraysInstanced(i,c,u,f),t.update(u,i,f))}function a(c,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,u,0,f);let m=0;for(let _=0;_<f;_++)m+=u[_];t.update(m,i,1)}function l(c,u,f,h){if(f===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let _=0;_<c.length;_++)o(c[_],u[_],h[_]);else{m.multiDrawArraysInstancedWEBGL(i,c,0,u,0,h,0,f);let _=0;for(let g=0;g<f;g++)_+=u[g]*h[g];t.update(_,i,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function rS(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const C=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(C){return!(C!==Tn&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){const D=C===Hs&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(C!==_i&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==pi&&!D)}function l(C){if(C==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const f=t.logarithmicDepthBuffer===!0,h=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),m=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),d=n.getParameter(n.MAX_VERTEX_ATTRIBS),S=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),M=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),R=_>0,A=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reverseDepthBuffer:h,maxTextures:m,maxVertexTextures:_,maxTextureSize:g,maxCubemapSize:p,maxAttributes:d,maxVertexUniforms:S,maxVaryings:M,maxFragmentUniforms:y,vertexTextures:R,maxSamples:A}}function sS(n){const e=this;let t=null,i=0,r=!1,s=!1;const o=new ji,a=new Ke,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){const m=f.length!==0||h||i!==0||r;return r=h,i=f.length,m},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,h){t=u(f,h,0)},this.setState=function(f,h,m){const _=f.clippingPlanes,g=f.clipIntersection,p=f.clipShadows,d=n.get(f);if(!r||_===null||_.length===0||s&&!p)s?u(null):c();else{const S=s?0:i,M=S*4;let y=d.clippingState||null;l.value=y,y=u(_,h,M,m);for(let R=0;R!==M;++R)y[R]=t[R];d.clippingState=y,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(f,h,m,_){const g=f!==null?f.length:0;let p=null;if(g!==0){if(p=l.value,_!==!0||p===null){const d=m+g*4,S=h.matrixWorldInverse;a.getNormalMatrix(S),(p===null||p.length<d)&&(p=new Float32Array(d));for(let M=0,y=m;M!==g;++M,y+=4)o.copy(f[M]).applyMatrix4(S,a),o.normal.toArray(p,y),p[y+3]=o.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,p}}function oS(n){let e=new WeakMap;function t(o,a){return a===$l?o.mapping=Wr:a===Xl&&(o.mapping=$r),o}function i(o){if(o&&o.isTexture){const a=o.mapping;if(a===$l||a===Xl)if(e.has(o)){const l=e.get(o).texture;return t(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new sx(l.height);return c.fromEquirectangularTexture(n,o),e.set(o,c),o.addEventListener("dispose",r),t(c.texture,o.mapping)}else return null}}return o}function r(o){const a=o.target;a.removeEventListener("dispose",r);const l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}const Ir=4,$f=[.125,.215,.35,.446,.526,.582],er=20,dl=new Sp,Xf=new Qe;let hl=null,pl=0,ml=0,gl=!1;const Zi=(1+Math.sqrt(5))/2,Rr=1/Zi,qf=[new K(-Zi,Rr,0),new K(Zi,Rr,0),new K(-Rr,0,Zi),new K(Rr,0,Zi),new K(0,Zi,-Rr),new K(0,Zi,Rr),new K(-1,1,-1),new K(1,1,-1),new K(-1,1,1),new K(1,1,1)];class Yf{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100){hl=this._renderer.getRenderTarget(),pl=this._renderer.getActiveCubeFace(),ml=this._renderer.getActiveMipmapLevel(),gl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,i,r,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Zf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=jf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(hl,pl,ml),this._renderer.xr.enabled=gl,e.scissorTest=!1,Ao(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Wr||e.mapping===$r?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),hl=this._renderer.getRenderTarget(),pl=this._renderer.getActiveCubeFace(),ml=this._renderer.getActiveMipmapLevel(),gl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:bn,minFilter:bn,generateMipmaps:!1,type:Hs,format:Tn,colorSpace:Yr,depthBuffer:!1},r=Kf(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Kf(e,t,i);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=aS(s)),this._blurMaterial=lS(s,e,t)}return r}_compileMaterial(e){const t=new jt(this._lodPlanes[0],e);this._renderer.compile(t,dl)}_sceneToCubeUV(e,t,i,r){const a=new yn(90,1,t,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,h=u.toneMapping;u.getClearColor(Xf),u.toneMapping=Ni,u.autoClear=!1;const m=new Dr({name:"PMREM.Background",side:ln,depthWrite:!1,depthTest:!1}),_=new jt(new Xs,m);let g=!1;const p=e.background;p?p.isColor&&(m.color.copy(p),e.background=null,g=!0):(m.color.copy(Xf),g=!0);for(let d=0;d<6;d++){const S=d%3;S===0?(a.up.set(0,l[d],0),a.lookAt(c[d],0,0)):S===1?(a.up.set(0,0,l[d]),a.lookAt(0,c[d],0)):(a.up.set(0,l[d],0),a.lookAt(0,0,c[d]));const M=this._cubeSize;Ao(r,S*M,d>2?M:0,M,M),u.setRenderTarget(r),g&&u.render(_,a),u.render(e,a)}_.geometry.dispose(),_.material.dispose(),u.toneMapping=h,u.autoClear=f,e.background=p}_textureToCubeUV(e,t){const i=this._renderer,r=e.mapping===Wr||e.mapping===$r;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Zf()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=jf());const s=r?this._cubemapMaterial:this._equirectMaterial,o=new jt(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;const l=this._cubeSize;Ao(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(o,dl)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const r=this._lodPlanes.length;for(let s=1;s<r;s++){const o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=qf[(r-s-1)%qf.length];this._blur(e,s-1,s,o,a)}t.autoClear=i}_blur(e,t,i,r,s){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,r,"latitudinal",s),this._halfBlur(o,e,i,i,r,"longitudinal",s)}_halfBlur(e,t,i,r,s,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,f=new jt(this._lodPlanes[r],c),h=c.uniforms,m=this._sizeLods[i]-1,_=isFinite(s)?Math.PI/(2*m):2*Math.PI/(2*er-1),g=s/_,p=isFinite(s)?1+Math.floor(u*g):er;p>er&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${er}`);const d=[];let S=0;for(let C=0;C<er;++C){const D=C/g,E=Math.exp(-D*D/2);d.push(E),C===0?S+=E:C<p&&(S+=2*E)}for(let C=0;C<d.length;C++)d[C]=d[C]/S;h.envMap.value=e.texture,h.samples.value=p,h.weights.value=d,h.latitudinal.value=o==="latitudinal",a&&(h.poleAxis.value=a);const{_lodMax:M}=this;h.dTheta.value=_,h.mipInt.value=M-i;const y=this._sizeLods[r],R=3*y*(r>M-Ir?r-M+Ir:0),A=4*(this._cubeSize-y);Ao(t,R,A,3*y,2*y),l.setRenderTarget(t),l.render(f,dl)}}function aS(n){const e=[],t=[],i=[];let r=n;const s=n-Ir+1+$f.length;for(let o=0;o<s;o++){const a=Math.pow(2,r);t.push(a);let l=1/a;o>n-Ir?l=$f[o-n+Ir-1]:o===0&&(l=0),i.push(l);const c=1/(a-2),u=-c,f=1+c,h=[u,u,f,u,f,f,u,u,f,f,u,f],m=6,_=6,g=3,p=2,d=1,S=new Float32Array(g*_*m),M=new Float32Array(p*_*m),y=new Float32Array(d*_*m);for(let A=0;A<m;A++){const C=A%3*2/3-1,D=A>2?0:-1,E=[C,D,0,C+2/3,D,0,C+2/3,D+1,0,C,D,0,C+2/3,D+1,0,C,D+1,0];S.set(E,g*_*A),M.set(h,p*_*A);const x=[A,A,A,A,A,A];y.set(x,d*_*A)}const R=new gn;R.setAttribute("position",new rn(S,g)),R.setAttribute("uv",new rn(M,p)),R.setAttribute("faceIndex",new rn(y,d)),e.push(R),r>Ir&&r--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Kf(n,e,t){const i=new lr(n,e,t);return i.texture.mapping=Ea,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Ao(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function lS(n,e,t){const i=new Float32Array(er),r=new K(0,1,0);return new Rn({name:"SphericalGaussianBlur",defines:{n:er,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:uu(),fragmentShader:`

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
		`,blending:Ii,depthTest:!1,depthWrite:!1})}function jf(){return new Rn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:uu(),fragmentShader:`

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
		`,blending:Ii,depthTest:!1,depthWrite:!1})}function Zf(){return new Rn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:uu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ii,depthTest:!1,depthWrite:!1})}function uu(){return`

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
	`}function cS(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){const l=a.mapping,c=l===$l||l===Xl,u=l===Wr||l===$r;if(c||u){let f=e.get(a);const h=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==h)return t===null&&(t=new Yf(n)),f=c?t.fromEquirectangular(a,f):t.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),f.texture;if(f!==void 0)return f.texture;{const m=a.image;return c&&m&&m.height>0||u&&m&&r(m)?(t===null&&(t=new Yf(n)),f=c?t.fromEquirectangular(a):t.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),a.addEventListener("dispose",s),f.texture):null}}}return a}function r(a){let l=0;const c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function s(a){const l=a.target;l.removeEventListener("dispose",s);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function uS(n){const e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const r=t(i);return r===null&&Pr("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function fS(n,e,t,i){const r={},s=new WeakMap;function o(f){const h=f.target;h.index!==null&&e.remove(h.index);for(const _ in h.attributes)e.remove(h.attributes[_]);h.removeEventListener("dispose",o),delete r[h.id];const m=s.get(h);m&&(e.remove(m),s.delete(h)),i.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function a(f,h){return r[h.id]===!0||(h.addEventListener("dispose",o),r[h.id]=!0,t.memory.geometries++),h}function l(f){const h=f.attributes;for(const m in h)e.update(h[m],n.ARRAY_BUFFER)}function c(f){const h=[],m=f.index,_=f.attributes.position;let g=0;if(m!==null){const S=m.array;g=m.version;for(let M=0,y=S.length;M<y;M+=3){const R=S[M+0],A=S[M+1],C=S[M+2];h.push(R,A,A,C,C,R)}}else if(_!==void 0){const S=_.array;g=_.version;for(let M=0,y=S.length/3-1;M<y;M+=3){const R=M+0,A=M+1,C=M+2;h.push(R,A,A,C,C,R)}}else return;const p=new(up(h)?mp:pp)(h,1);p.version=g;const d=s.get(f);d&&e.remove(d),s.set(f,p)}function u(f){const h=s.get(f);if(h){const m=f.index;m!==null&&h.version<m.version&&c(f)}else c(f);return s.get(f)}return{get:a,update:l,getWireframeAttribute:u}}function dS(n,e,t){let i;function r(h){i=h}let s,o;function a(h){s=h.type,o=h.bytesPerElement}function l(h,m){n.drawElements(i,m,s,h*o),t.update(m,i,1)}function c(h,m,_){_!==0&&(n.drawElementsInstanced(i,m,s,h*o,_),t.update(m,i,_))}function u(h,m,_){if(_===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,m,0,s,h,0,_);let p=0;for(let d=0;d<_;d++)p+=m[d];t.update(p,i,1)}function f(h,m,_,g){if(_===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let d=0;d<h.length;d++)c(h[d]/o,m[d],g[d]);else{p.multiDrawElementsInstancedWEBGL(i,m,0,s,h,0,g,0,_);let d=0;for(let S=0;S<_;S++)d+=m[S]*g[S];t.update(d,i,1)}}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=f}function hS(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(s/3);break;case n.LINES:t.lines+=a*(s/2);break;case n.LINE_STRIP:t.lines+=a*(s-1);break;case n.LINE_LOOP:t.lines+=a*s;break;case n.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function pS(n,e,t){const i=new WeakMap,r=new wt;function s(o,a,l){const c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0;let h=i.get(a);if(h===void 0||h.count!==f){let E=function(){C.dispose(),i.delete(a),a.removeEventListener("dispose",E)};h!==void 0&&h.texture.dispose();const m=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],d=a.morphAttributes.normal||[],S=a.morphAttributes.color||[];let M=0;m===!0&&(M=1),_===!0&&(M=2),g===!0&&(M=3);let y=a.attributes.position.count*M,R=1;y>e.maxTextureSize&&(R=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);const A=new Float32Array(y*R*4*f),C=new dp(A,y,R,f);C.type=pi,C.needsUpdate=!0;const D=M*4;for(let x=0;x<f;x++){const L=p[x],U=d[x],I=S[x],z=y*R*4*x;for(let $=0;$<L.count;$++){const H=$*D;m===!0&&(r.fromBufferAttribute(L,$),A[z+H+0]=r.x,A[z+H+1]=r.y,A[z+H+2]=r.z,A[z+H+3]=0),_===!0&&(r.fromBufferAttribute(U,$),A[z+H+4]=r.x,A[z+H+5]=r.y,A[z+H+6]=r.z,A[z+H+7]=0),g===!0&&(r.fromBufferAttribute(I,$),A[z+H+8]=r.x,A[z+H+9]=r.y,A[z+H+10]=r.z,A[z+H+11]=I.itemSize===4?r.w:1)}}h={count:f,texture:C,size:new dt(y,R)},i.set(a,h),a.addEventListener("dispose",E)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let m=0;for(let g=0;g<c.length;g++)m+=c[g];const _=a.morphTargetsRelative?1:1-m;l.getUniforms().setValue(n,"morphTargetBaseInfluence",_),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:s}}function mS(n,e,t,i){let r=new WeakMap;function s(l){const c=i.render.frame,u=l.geometry,f=e.get(l,u);if(r.get(f)!==c&&(e.update(f),r.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),r.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){const h=l.skeleton;r.get(h)!==c&&(h.update(),r.set(h,c))}return f}function o(){r=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:o}}const bp=new Qt,Jf=new yp(1,1),Tp=new dp,wp=new V0,Ap=new vp,Qf=[],ed=[],td=new Float32Array(16),nd=new Float32Array(9),id=new Float32Array(4);function is(n,e,t){const i=n[0];if(i<=0||i>0)return n;const r=e*t;let s=Qf[r];if(s===void 0&&(s=new Float32Array(r),Qf[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(s,a)}return s}function Dt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Ut(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Ta(n,e){let t=ed[e];t===void 0&&(t=new Int32Array(e),ed[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function gS(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function _S(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dt(t,e))return;n.uniform2fv(this.addr,e),Ut(t,e)}}function vS(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Dt(t,e))return;n.uniform3fv(this.addr,e),Ut(t,e)}}function xS(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dt(t,e))return;n.uniform4fv(this.addr,e),Ut(t,e)}}function MS(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Dt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Ut(t,e)}else{if(Dt(t,i))return;id.set(i),n.uniformMatrix2fv(this.addr,!1,id),Ut(t,i)}}function yS(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Dt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Ut(t,e)}else{if(Dt(t,i))return;nd.set(i),n.uniformMatrix3fv(this.addr,!1,nd),Ut(t,i)}}function SS(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Dt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Ut(t,e)}else{if(Dt(t,i))return;td.set(i),n.uniformMatrix4fv(this.addr,!1,td),Ut(t,i)}}function ES(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function bS(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dt(t,e))return;n.uniform2iv(this.addr,e),Ut(t,e)}}function TS(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Dt(t,e))return;n.uniform3iv(this.addr,e),Ut(t,e)}}function wS(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dt(t,e))return;n.uniform4iv(this.addr,e),Ut(t,e)}}function AS(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function RS(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dt(t,e))return;n.uniform2uiv(this.addr,e),Ut(t,e)}}function CS(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Dt(t,e))return;n.uniform3uiv(this.addr,e),Ut(t,e)}}function PS(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dt(t,e))return;n.uniform4uiv(this.addr,e),Ut(t,e)}}function LS(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(Jf.compareFunction=cp,s=Jf):s=bp,t.setTexture2D(e||s,r)}function DS(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||wp,r)}function US(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||Ap,r)}function IS(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||Tp,r)}function NS(n){switch(n){case 5126:return gS;case 35664:return _S;case 35665:return vS;case 35666:return xS;case 35674:return MS;case 35675:return yS;case 35676:return SS;case 5124:case 35670:return ES;case 35667:case 35671:return bS;case 35668:case 35672:return TS;case 35669:case 35673:return wS;case 5125:return AS;case 36294:return RS;case 36295:return CS;case 36296:return PS;case 35678:case 36198:case 36298:case 36306:case 35682:return LS;case 35679:case 36299:case 36307:return DS;case 35680:case 36300:case 36308:case 36293:return US;case 36289:case 36303:case 36311:case 36292:return IS}}function FS(n,e){n.uniform1fv(this.addr,e)}function OS(n,e){const t=is(e,this.size,2);n.uniform2fv(this.addr,t)}function BS(n,e){const t=is(e,this.size,3);n.uniform3fv(this.addr,t)}function kS(n,e){const t=is(e,this.size,4);n.uniform4fv(this.addr,t)}function zS(n,e){const t=is(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function HS(n,e){const t=is(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function VS(n,e){const t=is(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function GS(n,e){n.uniform1iv(this.addr,e)}function WS(n,e){n.uniform2iv(this.addr,e)}function $S(n,e){n.uniform3iv(this.addr,e)}function XS(n,e){n.uniform4iv(this.addr,e)}function qS(n,e){n.uniform1uiv(this.addr,e)}function YS(n,e){n.uniform2uiv(this.addr,e)}function KS(n,e){n.uniform3uiv(this.addr,e)}function jS(n,e){n.uniform4uiv(this.addr,e)}function ZS(n,e,t){const i=this.cache,r=e.length,s=Ta(t,r);Dt(i,s)||(n.uniform1iv(this.addr,s),Ut(i,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||bp,s[o])}function JS(n,e,t){const i=this.cache,r=e.length,s=Ta(t,r);Dt(i,s)||(n.uniform1iv(this.addr,s),Ut(i,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||wp,s[o])}function QS(n,e,t){const i=this.cache,r=e.length,s=Ta(t,r);Dt(i,s)||(n.uniform1iv(this.addr,s),Ut(i,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||Ap,s[o])}function eE(n,e,t){const i=this.cache,r=e.length,s=Ta(t,r);Dt(i,s)||(n.uniform1iv(this.addr,s),Ut(i,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||Tp,s[o])}function tE(n){switch(n){case 5126:return FS;case 35664:return OS;case 35665:return BS;case 35666:return kS;case 35674:return zS;case 35675:return HS;case 35676:return VS;case 5124:case 35670:return GS;case 35667:case 35671:return WS;case 35668:case 35672:return $S;case 35669:case 35673:return XS;case 5125:return qS;case 36294:return YS;case 36295:return KS;case 36296:return jS;case 35678:case 36198:case 36298:case 36306:case 35682:return ZS;case 35679:case 36299:case 36307:return JS;case 35680:case 36300:case 36308:case 36293:return QS;case 36289:case 36303:case 36311:case 36292:return eE}}class nE{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=NS(t.type)}}class iE{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=tE(t.type)}}class rE{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(e,t[a.id],i)}}}const _l=/(\w+)(\])?(\[|\.)?/g;function rd(n,e){n.seq.push(e),n.map[e.id]=e}function sE(n,e,t){const i=n.name,r=i.length;for(_l.lastIndex=0;;){const s=_l.exec(i),o=_l.lastIndex;let a=s[1];const l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){rd(t,c===void 0?new nE(a,n,e):new iE(a,n,e));break}else{let f=t.map[a];f===void 0&&(f=new rE(a),rd(t,f)),t=f}}}class Oo{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);sE(s,o,this)}}setValue(e,t,i,r){const s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){const r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,o=t.length;s!==o;++s){const a=t[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){const i=[];for(let r=0,s=e.length;r!==s;++r){const o=e[r];o.id in t&&i.push(o)}return i}}function sd(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const oE=37297;let aE=0;function lE(n,e){const t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){const a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}const od=new Ke;function cE(n){st._getMatrix(od,st.workingColorSpace,n);const e=`mat3( ${od.elements.map(t=>t.toFixed(4))} )`;switch(st.getTransfer(n)){case Qo:return[e,"LinearTransferOETF"];case ut:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function ad(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),r=n.getShaderInfoLog(e).trim();if(i&&r==="")return"";const s=/ERROR: 0:(\d+)/.exec(r);if(s){const o=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+lE(n.getShaderSource(e),o)}else return r}function uE(n,e){const t=cE(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function fE(n,e){let t;switch(e){case h0:t="Linear";break;case p0:t="Reinhard";break;case m0:t="Cineon";break;case g0:t="ACESFilmic";break;case v0:t="AgX";break;case x0:t="Neutral";break;case _0:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Ro=new K;function dE(){st.getLuminanceCoefficients(Ro);const n=Ro.x.toFixed(4),e=Ro.y.toFixed(4),t=Ro.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function hE(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(vs).join(`
`)}function pE(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function mE(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=n.getActiveAttrib(e,r),o=s.name;let a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function vs(n){return n!==""}function ld(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function cd(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const gE=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ec(n){return n.replace(gE,vE)}const _E=new Map;function vE(n,e){let t=je[e];if(t===void 0){const i=_E.get(e);if(i!==void 0)t=je[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Ec(t)}const xE=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ud(n){return n.replace(xE,ME)}function ME(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function fd(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function yE(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===jh?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Xv?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===ci&&(e="SHADOWMAP_TYPE_VSM"),e}function SE(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Wr:case $r:e="ENVMAP_TYPE_CUBE";break;case Ea:e="ENVMAP_TYPE_CUBE_UV";break}return e}function EE(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case $r:e="ENVMAP_MODE_REFRACTION";break}return e}function bE(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Zh:e="ENVMAP_BLENDING_MULTIPLY";break;case f0:e="ENVMAP_BLENDING_MIX";break;case d0:e="ENVMAP_BLENDING_ADD";break}return e}function TE(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function wE(n,e,t,i){const r=n.getContext(),s=t.defines;let o=t.vertexShader,a=t.fragmentShader;const l=yE(t),c=SE(t),u=EE(t),f=bE(t),h=TE(t),m=hE(t),_=pE(s),g=r.createProgram();let p,d,S=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(vs).join(`
`),p.length>0&&(p+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(vs).join(`
`),d.length>0&&(d+=`
`)):(p=[fd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(vs).join(`
`),d=[fd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ni?"#define TONE_MAPPING":"",t.toneMapping!==Ni?je.tonemapping_pars_fragment:"",t.toneMapping!==Ni?fE("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",je.colorspace_pars_fragment,uE("linearToOutputTexel",t.outputColorSpace),dE(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(vs).join(`
`)),o=Ec(o),o=ld(o,t),o=cd(o,t),a=Ec(a),a=ld(a,t),a=cd(a,t),o=ud(o),a=ud(a),t.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,p=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,d=["#define varying in",t.glslVersion===mf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===mf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);const M=S+p+o,y=S+d+a,R=sd(r,r.VERTEX_SHADER,M),A=sd(r,r.FRAGMENT_SHADER,y);r.attachShader(g,R),r.attachShader(g,A),t.index0AttributeName!==void 0?r.bindAttribLocation(g,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(g,0,"position"),r.linkProgram(g);function C(L){if(n.debug.checkShaderErrors){const U=r.getProgramInfoLog(g).trim(),I=r.getShaderInfoLog(R).trim(),z=r.getShaderInfoLog(A).trim();let $=!0,H=!0;if(r.getProgramParameter(g,r.LINK_STATUS)===!1)if($=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,g,R,A);else{const F=ad(r,R,"vertex"),B=ad(r,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(g,r.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+U+`
`+F+`
`+B)}else U!==""?console.warn("THREE.WebGLProgram: Program Info Log:",U):(I===""||z==="")&&(H=!1);H&&(L.diagnostics={runnable:$,programLog:U,vertexShader:{log:I,prefix:p},fragmentShader:{log:z,prefix:d}})}r.deleteShader(R),r.deleteShader(A),D=new Oo(r,g),E=mE(r,g)}let D;this.getUniforms=function(){return D===void 0&&C(this),D};let E;this.getAttributes=function(){return E===void 0&&C(this),E};let x=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=r.getProgramParameter(g,oE)),x},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=aE++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=R,this.fragmentShader=A,this}let AE=0;class RE{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new CE(e),t.set(e,i)),i}}class CE{constructor(e){this.id=AE++,this.code=e,this.usedTimes=0}}function PE(n,e,t,i,r,s,o){const a=new lu,l=new RE,c=new Set,u=[],f=r.logarithmicDepthBuffer,h=r.vertexTextures;let m=r.precision;const _={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(E){return c.add(E),E===0?"uv":`uv${E}`}function p(E,x,L,U,I){const z=U.fog,$=I.geometry,H=E.isMeshStandardMaterial?U.environment:null,F=(E.isMeshStandardMaterial?t:e).get(E.envMap||H),B=F&&F.mapping===Ea?F.image.height:null,le=_[E.type];E.precision!==null&&(m=r.getMaxPrecision(E.precision),m!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",m,"instead."));const ce=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,he=ce!==void 0?ce.length:0;let Le=0;$.morphAttributes.position!==void 0&&(Le=1),$.morphAttributes.normal!==void 0&&(Le=2),$.morphAttributes.color!==void 0&&(Le=3);let He,te,j,ae;if(le){const ct=jn[le];He=ct.vertexShader,te=ct.fragmentShader}else He=E.vertexShader,te=E.fragmentShader,l.update(E),j=l.getVertexShaderID(E),ae=l.getFragmentShaderID(E);const se=n.getRenderTarget(),_e=n.state.buffers.depth.getReversed(),Ue=I.isInstancedMesh===!0,Be=I.isBatchedMesh===!0,P=!!E.map,O=!!E.matcap,X=!!F,w=!!E.aoMap,oe=!!E.lightMap,Q=!!E.bumpMap,ue=!!E.normalMap,ne=!!E.displacementMap,fe=!!E.emissiveMap,q=!!E.metalnessMap,T=!!E.roughnessMap,v=E.anisotropy>0,k=E.clearcoat>0,Y=E.dispersion>0,ie=E.iridescence>0,ee=E.sheen>0,ve=E.transmission>0,me=v&&!!E.anisotropyMap,xe=k&&!!E.clearcoatMap,Ve=k&&!!E.clearcoatNormalMap,pe=k&&!!E.clearcoatRoughnessMap,Ee=ie&&!!E.iridescenceMap,Ne=ie&&!!E.iridescenceThicknessMap,Ie=ee&&!!E.sheenColorMap,Se=ee&&!!E.sheenRoughnessMap,Ze=!!E.specularMap,Xe=!!E.specularColorMap,mt=!!E.specularIntensityMap,V=ve&&!!E.transmissionMap,be=ve&&!!E.thicknessMap,re=!!E.gradientMap,de=!!E.alphaMap,Ae=E.alphaTest>0,we=!!E.alphaHash,Ye=!!E.extensions;let yt=Ni;E.toneMapped&&(se===null||se.isXRRenderTarget===!0)&&(yt=n.toneMapping);const zt={shaderID:le,shaderType:E.type,shaderName:E.name,vertexShader:He,fragmentShader:te,defines:E.defines,customVertexShaderID:j,customFragmentShaderID:ae,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:m,batching:Be,batchingColor:Be&&I._colorsTexture!==null,instancing:Ue,instancingColor:Ue&&I.instanceColor!==null,instancingMorph:Ue&&I.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:se===null?n.outputColorSpace:se.isXRRenderTarget===!0?se.texture.colorSpace:Yr,alphaToCoverage:!!E.alphaToCoverage,map:P,matcap:O,envMap:X,envMapMode:X&&F.mapping,envMapCubeUVHeight:B,aoMap:w,lightMap:oe,bumpMap:Q,normalMap:ue,displacementMap:h&&ne,emissiveMap:fe,normalMapObjectSpace:ue&&E.normalMapType===b0,normalMapTangentSpace:ue&&E.normalMapType===E0,metalnessMap:q,roughnessMap:T,anisotropy:v,anisotropyMap:me,clearcoat:k,clearcoatMap:xe,clearcoatNormalMap:Ve,clearcoatRoughnessMap:pe,dispersion:Y,iridescence:ie,iridescenceMap:Ee,iridescenceThicknessMap:Ne,sheen:ee,sheenColorMap:Ie,sheenRoughnessMap:Se,specularMap:Ze,specularColorMap:Xe,specularIntensityMap:mt,transmission:ve,transmissionMap:V,thicknessMap:be,gradientMap:re,opaque:E.transparent===!1&&E.blending===Fr&&E.alphaToCoverage===!1,alphaMap:de,alphaTest:Ae,alphaHash:we,combine:E.combine,mapUv:P&&g(E.map.channel),aoMapUv:w&&g(E.aoMap.channel),lightMapUv:oe&&g(E.lightMap.channel),bumpMapUv:Q&&g(E.bumpMap.channel),normalMapUv:ue&&g(E.normalMap.channel),displacementMapUv:ne&&g(E.displacementMap.channel),emissiveMapUv:fe&&g(E.emissiveMap.channel),metalnessMapUv:q&&g(E.metalnessMap.channel),roughnessMapUv:T&&g(E.roughnessMap.channel),anisotropyMapUv:me&&g(E.anisotropyMap.channel),clearcoatMapUv:xe&&g(E.clearcoatMap.channel),clearcoatNormalMapUv:Ve&&g(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:pe&&g(E.clearcoatRoughnessMap.channel),iridescenceMapUv:Ee&&g(E.iridescenceMap.channel),iridescenceThicknessMapUv:Ne&&g(E.iridescenceThicknessMap.channel),sheenColorMapUv:Ie&&g(E.sheenColorMap.channel),sheenRoughnessMapUv:Se&&g(E.sheenRoughnessMap.channel),specularMapUv:Ze&&g(E.specularMap.channel),specularColorMapUv:Xe&&g(E.specularColorMap.channel),specularIntensityMapUv:mt&&g(E.specularIntensityMap.channel),transmissionMapUv:V&&g(E.transmissionMap.channel),thicknessMapUv:be&&g(E.thicknessMap.channel),alphaMapUv:de&&g(E.alphaMap.channel),vertexTangents:!!$.attributes.tangent&&(ue||v),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!$.attributes.uv&&(P||de),fog:!!z,useFog:E.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:E.flatShading===!0,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:_e,skinning:I.isSkinnedMesh===!0,morphTargets:$.morphAttributes.position!==void 0,morphNormals:$.morphAttributes.normal!==void 0,morphColors:$.morphAttributes.color!==void 0,morphTargetsCount:he,morphTextureStride:Le,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:E.dithering,shadowMapEnabled:n.shadowMap.enabled&&L.length>0,shadowMapType:n.shadowMap.type,toneMapping:yt,decodeVideoTexture:P&&E.map.isVideoTexture===!0&&st.getTransfer(E.map.colorSpace)===ut,decodeVideoTextureEmissive:fe&&E.emissiveMap.isVideoTexture===!0&&st.getTransfer(E.emissiveMap.colorSpace)===ut,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===dn,flipSided:E.side===ln,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:Ye&&E.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ye&&E.extensions.multiDraw===!0||Be)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return zt.vertexUv1s=c.has(1),zt.vertexUv2s=c.has(2),zt.vertexUv3s=c.has(3),c.clear(),zt}function d(E){const x=[];if(E.shaderID?x.push(E.shaderID):(x.push(E.customVertexShaderID),x.push(E.customFragmentShaderID)),E.defines!==void 0)for(const L in E.defines)x.push(L),x.push(E.defines[L]);return E.isRawShaderMaterial===!1&&(S(x,E),M(x,E),x.push(n.outputColorSpace)),x.push(E.customProgramCacheKey),x.join()}function S(E,x){E.push(x.precision),E.push(x.outputColorSpace),E.push(x.envMapMode),E.push(x.envMapCubeUVHeight),E.push(x.mapUv),E.push(x.alphaMapUv),E.push(x.lightMapUv),E.push(x.aoMapUv),E.push(x.bumpMapUv),E.push(x.normalMapUv),E.push(x.displacementMapUv),E.push(x.emissiveMapUv),E.push(x.metalnessMapUv),E.push(x.roughnessMapUv),E.push(x.anisotropyMapUv),E.push(x.clearcoatMapUv),E.push(x.clearcoatNormalMapUv),E.push(x.clearcoatRoughnessMapUv),E.push(x.iridescenceMapUv),E.push(x.iridescenceThicknessMapUv),E.push(x.sheenColorMapUv),E.push(x.sheenRoughnessMapUv),E.push(x.specularMapUv),E.push(x.specularColorMapUv),E.push(x.specularIntensityMapUv),E.push(x.transmissionMapUv),E.push(x.thicknessMapUv),E.push(x.combine),E.push(x.fogExp2),E.push(x.sizeAttenuation),E.push(x.morphTargetsCount),E.push(x.morphAttributeCount),E.push(x.numDirLights),E.push(x.numPointLights),E.push(x.numSpotLights),E.push(x.numSpotLightMaps),E.push(x.numHemiLights),E.push(x.numRectAreaLights),E.push(x.numDirLightShadows),E.push(x.numPointLightShadows),E.push(x.numSpotLightShadows),E.push(x.numSpotLightShadowsWithMaps),E.push(x.numLightProbes),E.push(x.shadowMapType),E.push(x.toneMapping),E.push(x.numClippingPlanes),E.push(x.numClipIntersection),E.push(x.depthPacking)}function M(E,x){a.disableAll(),x.supportsVertexTextures&&a.enable(0),x.instancing&&a.enable(1),x.instancingColor&&a.enable(2),x.instancingMorph&&a.enable(3),x.matcap&&a.enable(4),x.envMap&&a.enable(5),x.normalMapObjectSpace&&a.enable(6),x.normalMapTangentSpace&&a.enable(7),x.clearcoat&&a.enable(8),x.iridescence&&a.enable(9),x.alphaTest&&a.enable(10),x.vertexColors&&a.enable(11),x.vertexAlphas&&a.enable(12),x.vertexUv1s&&a.enable(13),x.vertexUv2s&&a.enable(14),x.vertexUv3s&&a.enable(15),x.vertexTangents&&a.enable(16),x.anisotropy&&a.enable(17),x.alphaHash&&a.enable(18),x.batching&&a.enable(19),x.dispersion&&a.enable(20),x.batchingColor&&a.enable(21),E.push(a.mask),a.disableAll(),x.fog&&a.enable(0),x.useFog&&a.enable(1),x.flatShading&&a.enable(2),x.logarithmicDepthBuffer&&a.enable(3),x.reverseDepthBuffer&&a.enable(4),x.skinning&&a.enable(5),x.morphTargets&&a.enable(6),x.morphNormals&&a.enable(7),x.morphColors&&a.enable(8),x.premultipliedAlpha&&a.enable(9),x.shadowMapEnabled&&a.enable(10),x.doubleSided&&a.enable(11),x.flipSided&&a.enable(12),x.useDepthPacking&&a.enable(13),x.dithering&&a.enable(14),x.transmission&&a.enable(15),x.sheen&&a.enable(16),x.opaque&&a.enable(17),x.pointsUvs&&a.enable(18),x.decodeVideoTexture&&a.enable(19),x.decodeVideoTextureEmissive&&a.enable(20),x.alphaToCoverage&&a.enable(21),E.push(a.mask)}function y(E){const x=_[E.type];let L;if(x){const U=jn[x];L=tx.clone(U.uniforms)}else L=E.uniforms;return L}function R(E,x){let L;for(let U=0,I=u.length;U<I;U++){const z=u[U];if(z.cacheKey===x){L=z,++L.usedTimes;break}}return L===void 0&&(L=new wE(n,x,E,s),u.push(L)),L}function A(E){if(--E.usedTimes===0){const x=u.indexOf(E);u[x]=u[u.length-1],u.pop(),E.destroy()}}function C(E){l.remove(E)}function D(){l.dispose()}return{getParameters:p,getProgramCacheKey:d,getUniforms:y,acquireProgram:R,releaseProgram:A,releaseShaderCache:C,programs:u,dispose:D}}function LE(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,l){n.get(o)[a]=l}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function DE(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function dd(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function hd(){const n=[];let e=0;const t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function o(f,h,m,_,g,p){let d=n[e];return d===void 0?(d={id:f.id,object:f,geometry:h,material:m,groupOrder:_,renderOrder:f.renderOrder,z:g,group:p},n[e]=d):(d.id=f.id,d.object=f,d.geometry=h,d.material=m,d.groupOrder=_,d.renderOrder=f.renderOrder,d.z=g,d.group=p),e++,d}function a(f,h,m,_,g,p){const d=o(f,h,m,_,g,p);m.transmission>0?i.push(d):m.transparent===!0?r.push(d):t.push(d)}function l(f,h,m,_,g,p){const d=o(f,h,m,_,g,p);m.transmission>0?i.unshift(d):m.transparent===!0?r.unshift(d):t.unshift(d)}function c(f,h){t.length>1&&t.sort(f||DE),i.length>1&&i.sort(h||dd),r.length>1&&r.sort(h||dd)}function u(){for(let f=e,h=n.length;f<h;f++){const m=n[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:a,unshift:l,finish:u,sort:c}}function UE(){let n=new WeakMap;function e(i,r){const s=n.get(i);let o;return s===void 0?(o=new hd,n.set(i,[o])):r>=s.length?(o=new hd,s.push(o)):o=s[r],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function IE(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new K,color:new Qe};break;case"SpotLight":t={position:new K,direction:new K,color:new Qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new K,color:new Qe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new K,skyColor:new Qe,groundColor:new Qe};break;case"RectAreaLight":t={color:new Qe,position:new K,halfWidth:new K,halfHeight:new K};break}return n[e.id]=t,t}}}function NE(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let FE=0;function OE(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function BE(n){const e=new IE,t=NE(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new K);const r=new K,s=new Mt,o=new Mt;function a(c){let u=0,f=0,h=0;for(let E=0;E<9;E++)i.probe[E].set(0,0,0);let m=0,_=0,g=0,p=0,d=0,S=0,M=0,y=0,R=0,A=0,C=0;c.sort(OE);for(let E=0,x=c.length;E<x;E++){const L=c[E],U=L.color,I=L.intensity,z=L.distance,$=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)u+=U.r*I,f+=U.g*I,h+=U.b*I;else if(L.isLightProbe){for(let H=0;H<9;H++)i.probe[H].addScaledVector(L.sh.coefficients[H],I);C++}else if(L.isDirectionalLight){const H=e.get(L);if(H.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const F=L.shadow,B=t.get(L);B.shadowIntensity=F.intensity,B.shadowBias=F.bias,B.shadowNormalBias=F.normalBias,B.shadowRadius=F.radius,B.shadowMapSize=F.mapSize,i.directionalShadow[m]=B,i.directionalShadowMap[m]=$,i.directionalShadowMatrix[m]=L.shadow.matrix,S++}i.directional[m]=H,m++}else if(L.isSpotLight){const H=e.get(L);H.position.setFromMatrixPosition(L.matrixWorld),H.color.copy(U).multiplyScalar(I),H.distance=z,H.coneCos=Math.cos(L.angle),H.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),H.decay=L.decay,i.spot[g]=H;const F=L.shadow;if(L.map&&(i.spotLightMap[R]=L.map,R++,F.updateMatrices(L),L.castShadow&&A++),i.spotLightMatrix[g]=F.matrix,L.castShadow){const B=t.get(L);B.shadowIntensity=F.intensity,B.shadowBias=F.bias,B.shadowNormalBias=F.normalBias,B.shadowRadius=F.radius,B.shadowMapSize=F.mapSize,i.spotShadow[g]=B,i.spotShadowMap[g]=$,y++}g++}else if(L.isRectAreaLight){const H=e.get(L);H.color.copy(U).multiplyScalar(I),H.halfWidth.set(L.width*.5,0,0),H.halfHeight.set(0,L.height*.5,0),i.rectArea[p]=H,p++}else if(L.isPointLight){const H=e.get(L);if(H.color.copy(L.color).multiplyScalar(L.intensity),H.distance=L.distance,H.decay=L.decay,L.castShadow){const F=L.shadow,B=t.get(L);B.shadowIntensity=F.intensity,B.shadowBias=F.bias,B.shadowNormalBias=F.normalBias,B.shadowRadius=F.radius,B.shadowMapSize=F.mapSize,B.shadowCameraNear=F.camera.near,B.shadowCameraFar=F.camera.far,i.pointShadow[_]=B,i.pointShadowMap[_]=$,i.pointShadowMatrix[_]=L.shadow.matrix,M++}i.point[_]=H,_++}else if(L.isHemisphereLight){const H=e.get(L);H.skyColor.copy(L.color).multiplyScalar(I),H.groundColor.copy(L.groundColor).multiplyScalar(I),i.hemi[d]=H,d++}}p>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ye.LTC_FLOAT_1,i.rectAreaLTC2=ye.LTC_FLOAT_2):(i.rectAreaLTC1=ye.LTC_HALF_1,i.rectAreaLTC2=ye.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=f,i.ambient[2]=h;const D=i.hash;(D.directionalLength!==m||D.pointLength!==_||D.spotLength!==g||D.rectAreaLength!==p||D.hemiLength!==d||D.numDirectionalShadows!==S||D.numPointShadows!==M||D.numSpotShadows!==y||D.numSpotMaps!==R||D.numLightProbes!==C)&&(i.directional.length=m,i.spot.length=g,i.rectArea.length=p,i.point.length=_,i.hemi.length=d,i.directionalShadow.length=S,i.directionalShadowMap.length=S,i.pointShadow.length=M,i.pointShadowMap.length=M,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=S,i.pointShadowMatrix.length=M,i.spotLightMatrix.length=y+R-A,i.spotLightMap.length=R,i.numSpotLightShadowsWithMaps=A,i.numLightProbes=C,D.directionalLength=m,D.pointLength=_,D.spotLength=g,D.rectAreaLength=p,D.hemiLength=d,D.numDirectionalShadows=S,D.numPointShadows=M,D.numSpotShadows=y,D.numSpotMaps=R,D.numLightProbes=C,i.version=FE++)}function l(c,u){let f=0,h=0,m=0,_=0,g=0;const p=u.matrixWorldInverse;for(let d=0,S=c.length;d<S;d++){const M=c[d];if(M.isDirectionalLight){const y=i.directional[f];y.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(p),f++}else if(M.isSpotLight){const y=i.spot[m];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(p),y.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(p),m++}else if(M.isRectAreaLight){const y=i.rectArea[_];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(p),o.identity(),s.copy(M.matrixWorld),s.premultiply(p),o.extractRotation(s),y.halfWidth.set(M.width*.5,0,0),y.halfHeight.set(0,M.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),_++}else if(M.isPointLight){const y=i.point[h];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(p),h++}else if(M.isHemisphereLight){const y=i.hemi[g];y.direction.setFromMatrixPosition(M.matrixWorld),y.direction.transformDirection(p),g++}}}return{setup:a,setupView:l,state:i}}function pd(n){const e=new BE(n),t=[],i=[];function r(u){c.camera=u,t.length=0,i.length=0}function s(u){t.push(u)}function o(u){i.push(u)}function a(){e.setup(t)}function l(u){e.setupView(t,u)}const c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function kE(n){let e=new WeakMap;function t(r,s=0){const o=e.get(r);let a;return o===void 0?(a=new pd(n),e.set(r,[a])):s>=o.length?(a=new pd(n),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:t,dispose:i}}const zE=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,HE=`uniform sampler2D shadow_pass;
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
}`;function VE(n,e,t){let i=new xp;const r=new dt,s=new dt,o=new wt,a=new px({depthPacking:S0}),l=new mx,c={},u=t.maxTextureSize,f={[Oi]:ln,[ln]:Oi,[dn]:dn},h=new Rn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new dt},radius:{value:4}},vertexShader:zE,fragmentShader:HE}),m=h.clone();m.defines.HORIZONTAL_PASS=1;const _=new gn;_.setAttribute("position",new rn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const g=new jt(_,h),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=jh;let d=this.type;this.render=function(A,C,D){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||A.length===0)return;const E=n.getRenderTarget(),x=n.getActiveCubeFace(),L=n.getActiveMipmapLevel(),U=n.state;U.setBlending(Ii),U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);const I=d!==ci&&this.type===ci,z=d===ci&&this.type!==ci;for(let $=0,H=A.length;$<H;$++){const F=A[$],B=F.shadow;if(B===void 0){console.warn("THREE.WebGLShadowMap:",F,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;r.copy(B.mapSize);const le=B.getFrameExtents();if(r.multiply(le),s.copy(B.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/le.x),r.x=s.x*le.x,B.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/le.y),r.y=s.y*le.y,B.mapSize.y=s.y)),B.map===null||I===!0||z===!0){const he=this.type!==ci?{minFilter:pn,magFilter:pn}:{};B.map!==null&&B.map.dispose(),B.map=new lr(r.x,r.y,he),B.map.texture.name=F.name+".shadowMap",B.camera.updateProjectionMatrix()}n.setRenderTarget(B.map),n.clear();const ce=B.getViewportCount();for(let he=0;he<ce;he++){const Le=B.getViewport(he);o.set(s.x*Le.x,s.y*Le.y,s.x*Le.z,s.y*Le.w),U.viewport(o),B.updateMatrices(F,he),i=B.getFrustum(),y(C,D,B.camera,F,this.type)}B.isPointLightShadow!==!0&&this.type===ci&&S(B,D),B.needsUpdate=!1}d=this.type,p.needsUpdate=!1,n.setRenderTarget(E,x,L)};function S(A,C){const D=e.update(g);h.defines.VSM_SAMPLES!==A.blurSamples&&(h.defines.VSM_SAMPLES=A.blurSamples,m.defines.VSM_SAMPLES=A.blurSamples,h.needsUpdate=!0,m.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new lr(r.x,r.y)),h.uniforms.shadow_pass.value=A.map.texture,h.uniforms.resolution.value=A.mapSize,h.uniforms.radius.value=A.radius,n.setRenderTarget(A.mapPass),n.clear(),n.renderBufferDirect(C,null,D,h,g,null),m.uniforms.shadow_pass.value=A.mapPass.texture,m.uniforms.resolution.value=A.mapSize,m.uniforms.radius.value=A.radius,n.setRenderTarget(A.map),n.clear(),n.renderBufferDirect(C,null,D,m,g,null)}function M(A,C,D,E){let x=null;const L=D.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(L!==void 0)x=L;else if(x=D.isPointLight===!0?l:a,n.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){const U=x.uuid,I=C.uuid;let z=c[U];z===void 0&&(z={},c[U]=z);let $=z[I];$===void 0&&($=x.clone(),z[I]=$,C.addEventListener("dispose",R)),x=$}if(x.visible=C.visible,x.wireframe=C.wireframe,E===ci?x.side=C.shadowSide!==null?C.shadowSide:C.side:x.side=C.shadowSide!==null?C.shadowSide:f[C.side],x.alphaMap=C.alphaMap,x.alphaTest=C.alphaTest,x.map=C.map,x.clipShadows=C.clipShadows,x.clippingPlanes=C.clippingPlanes,x.clipIntersection=C.clipIntersection,x.displacementMap=C.displacementMap,x.displacementScale=C.displacementScale,x.displacementBias=C.displacementBias,x.wireframeLinewidth=C.wireframeLinewidth,x.linewidth=C.linewidth,D.isPointLight===!0&&x.isMeshDistanceMaterial===!0){const U=n.properties.get(x);U.light=D}return x}function y(A,C,D,E,x){if(A.visible===!1)return;if(A.layers.test(C.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&x===ci)&&(!A.frustumCulled||i.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,A.matrixWorld);const I=e.update(A),z=A.material;if(Array.isArray(z)){const $=I.groups;for(let H=0,F=$.length;H<F;H++){const B=$[H],le=z[B.materialIndex];if(le&&le.visible){const ce=M(A,le,E,x);A.onBeforeShadow(n,A,C,D,I,ce,B),n.renderBufferDirect(D,null,I,ce,A,B),A.onAfterShadow(n,A,C,D,I,ce,B)}}}else if(z.visible){const $=M(A,z,E,x);A.onBeforeShadow(n,A,C,D,I,$,null),n.renderBufferDirect(D,null,I,$,A,null),A.onAfterShadow(n,A,C,D,I,$,null)}}const U=A.children;for(let I=0,z=U.length;I<z;I++)y(U[I],C,D,E,x)}function R(A){A.target.removeEventListener("dispose",R);for(const D in c){const E=c[D],x=A.target.uuid;x in E&&(E[x].dispose(),delete E[x])}}}const GE={[Bl]:kl,[zl]:Gl,[Hl]:Wl,[Gr]:Vl,[kl]:Bl,[Gl]:zl,[Wl]:Hl,[Vl]:Gr};function WE(n,e){function t(){let V=!1;const be=new wt;let re=null;const de=new wt(0,0,0,0);return{setMask:function(Ae){re!==Ae&&!V&&(n.colorMask(Ae,Ae,Ae,Ae),re=Ae)},setLocked:function(Ae){V=Ae},setClear:function(Ae,we,Ye,yt,zt){zt===!0&&(Ae*=yt,we*=yt,Ye*=yt),be.set(Ae,we,Ye,yt),de.equals(be)===!1&&(n.clearColor(Ae,we,Ye,yt),de.copy(be))},reset:function(){V=!1,re=null,de.set(-1,0,0,0)}}}function i(){let V=!1,be=!1,re=null,de=null,Ae=null;return{setReversed:function(we){if(be!==we){const Ye=e.get("EXT_clip_control");be?Ye.clipControlEXT(Ye.LOWER_LEFT_EXT,Ye.ZERO_TO_ONE_EXT):Ye.clipControlEXT(Ye.LOWER_LEFT_EXT,Ye.NEGATIVE_ONE_TO_ONE_EXT);const yt=Ae;Ae=null,this.setClear(yt)}be=we},getReversed:function(){return be},setTest:function(we){we?se(n.DEPTH_TEST):_e(n.DEPTH_TEST)},setMask:function(we){re!==we&&!V&&(n.depthMask(we),re=we)},setFunc:function(we){if(be&&(we=GE[we]),de!==we){switch(we){case Bl:n.depthFunc(n.NEVER);break;case kl:n.depthFunc(n.ALWAYS);break;case zl:n.depthFunc(n.LESS);break;case Gr:n.depthFunc(n.LEQUAL);break;case Hl:n.depthFunc(n.EQUAL);break;case Vl:n.depthFunc(n.GEQUAL);break;case Gl:n.depthFunc(n.GREATER);break;case Wl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}de=we}},setLocked:function(we){V=we},setClear:function(we){Ae!==we&&(be&&(we=1-we),n.clearDepth(we),Ae=we)},reset:function(){V=!1,re=null,de=null,Ae=null,be=!1}}}function r(){let V=!1,be=null,re=null,de=null,Ae=null,we=null,Ye=null,yt=null,zt=null;return{setTest:function(ct){V||(ct?se(n.STENCIL_TEST):_e(n.STENCIL_TEST))},setMask:function(ct){be!==ct&&!V&&(n.stencilMask(ct),be=ct)},setFunc:function(ct,Dn,ni){(re!==ct||de!==Dn||Ae!==ni)&&(n.stencilFunc(ct,Dn,ni),re=ct,de=Dn,Ae=ni)},setOp:function(ct,Dn,ni){(we!==ct||Ye!==Dn||yt!==ni)&&(n.stencilOp(ct,Dn,ni),we=ct,Ye=Dn,yt=ni)},setLocked:function(ct){V=ct},setClear:function(ct){zt!==ct&&(n.clearStencil(ct),zt=ct)},reset:function(){V=!1,be=null,re=null,de=null,Ae=null,we=null,Ye=null,yt=null,zt=null}}}const s=new t,o=new i,a=new r,l=new WeakMap,c=new WeakMap;let u={},f={},h=new WeakMap,m=[],_=null,g=!1,p=null,d=null,S=null,M=null,y=null,R=null,A=null,C=new Qe(0,0,0),D=0,E=!1,x=null,L=null,U=null,I=null,z=null;const $=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let H=!1,F=0;const B=n.getParameter(n.VERSION);B.indexOf("WebGL")!==-1?(F=parseFloat(/^WebGL (\d)/.exec(B)[1]),H=F>=1):B.indexOf("OpenGL ES")!==-1&&(F=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),H=F>=2);let le=null,ce={};const he=n.getParameter(n.SCISSOR_BOX),Le=n.getParameter(n.VIEWPORT),He=new wt().fromArray(he),te=new wt().fromArray(Le);function j(V,be,re,de){const Ae=new Uint8Array(4),we=n.createTexture();n.bindTexture(V,we),n.texParameteri(V,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(V,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ye=0;Ye<re;Ye++)V===n.TEXTURE_3D||V===n.TEXTURE_2D_ARRAY?n.texImage3D(be,0,n.RGBA,1,1,de,0,n.RGBA,n.UNSIGNED_BYTE,Ae):n.texImage2D(be+Ye,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Ae);return we}const ae={};ae[n.TEXTURE_2D]=j(n.TEXTURE_2D,n.TEXTURE_2D,1),ae[n.TEXTURE_CUBE_MAP]=j(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),ae[n.TEXTURE_2D_ARRAY]=j(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ae[n.TEXTURE_3D]=j(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),se(n.DEPTH_TEST),o.setFunc(Gr),Q(!1),ue(uf),se(n.CULL_FACE),w(Ii);function se(V){u[V]!==!0&&(n.enable(V),u[V]=!0)}function _e(V){u[V]!==!1&&(n.disable(V),u[V]=!1)}function Ue(V,be){return f[V]!==be?(n.bindFramebuffer(V,be),f[V]=be,V===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=be),V===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=be),!0):!1}function Be(V,be){let re=m,de=!1;if(V){re=h.get(be),re===void 0&&(re=[],h.set(be,re));const Ae=V.textures;if(re.length!==Ae.length||re[0]!==n.COLOR_ATTACHMENT0){for(let we=0,Ye=Ae.length;we<Ye;we++)re[we]=n.COLOR_ATTACHMENT0+we;re.length=Ae.length,de=!0}}else re[0]!==n.BACK&&(re[0]=n.BACK,de=!0);de&&n.drawBuffers(re)}function P(V){return _!==V?(n.useProgram(V),_=V,!0):!1}const O={[Qi]:n.FUNC_ADD,[Yv]:n.FUNC_SUBTRACT,[Kv]:n.FUNC_REVERSE_SUBTRACT};O[jv]=n.MIN,O[Zv]=n.MAX;const X={[Jv]:n.ZERO,[Qv]:n.ONE,[e0]:n.SRC_COLOR,[Fl]:n.SRC_ALPHA,[o0]:n.SRC_ALPHA_SATURATE,[r0]:n.DST_COLOR,[n0]:n.DST_ALPHA,[t0]:n.ONE_MINUS_SRC_COLOR,[Ol]:n.ONE_MINUS_SRC_ALPHA,[s0]:n.ONE_MINUS_DST_COLOR,[i0]:n.ONE_MINUS_DST_ALPHA,[a0]:n.CONSTANT_COLOR,[l0]:n.ONE_MINUS_CONSTANT_COLOR,[c0]:n.CONSTANT_ALPHA,[u0]:n.ONE_MINUS_CONSTANT_ALPHA};function w(V,be,re,de,Ae,we,Ye,yt,zt,ct){if(V===Ii){g===!0&&(_e(n.BLEND),g=!1);return}if(g===!1&&(se(n.BLEND),g=!0),V!==qv){if(V!==p||ct!==E){if((d!==Qi||y!==Qi)&&(n.blendEquation(n.FUNC_ADD),d=Qi,y=Qi),ct)switch(V){case Fr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Jo:n.blendFunc(n.ONE,n.ONE);break;case ff:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case df:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}else switch(V){case Fr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Jo:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case ff:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case df:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}S=null,M=null,R=null,A=null,C.set(0,0,0),D=0,p=V,E=ct}return}Ae=Ae||be,we=we||re,Ye=Ye||de,(be!==d||Ae!==y)&&(n.blendEquationSeparate(O[be],O[Ae]),d=be,y=Ae),(re!==S||de!==M||we!==R||Ye!==A)&&(n.blendFuncSeparate(X[re],X[de],X[we],X[Ye]),S=re,M=de,R=we,A=Ye),(yt.equals(C)===!1||zt!==D)&&(n.blendColor(yt.r,yt.g,yt.b,zt),C.copy(yt),D=zt),p=V,E=!1}function oe(V,be){V.side===dn?_e(n.CULL_FACE):se(n.CULL_FACE);let re=V.side===ln;be&&(re=!re),Q(re),V.blending===Fr&&V.transparent===!1?w(Ii):w(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),o.setFunc(V.depthFunc),o.setTest(V.depthTest),o.setMask(V.depthWrite),s.setMask(V.colorWrite);const de=V.stencilWrite;a.setTest(de),de&&(a.setMask(V.stencilWriteMask),a.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),a.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),fe(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?se(n.SAMPLE_ALPHA_TO_COVERAGE):_e(n.SAMPLE_ALPHA_TO_COVERAGE)}function Q(V){x!==V&&(V?n.frontFace(n.CW):n.frontFace(n.CCW),x=V)}function ue(V){V!==Wv?(se(n.CULL_FACE),V!==L&&(V===uf?n.cullFace(n.BACK):V===$v?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):_e(n.CULL_FACE),L=V}function ne(V){V!==U&&(H&&n.lineWidth(V),U=V)}function fe(V,be,re){V?(se(n.POLYGON_OFFSET_FILL),(I!==be||z!==re)&&(n.polygonOffset(be,re),I=be,z=re)):_e(n.POLYGON_OFFSET_FILL)}function q(V){V?se(n.SCISSOR_TEST):_e(n.SCISSOR_TEST)}function T(V){V===void 0&&(V=n.TEXTURE0+$-1),le!==V&&(n.activeTexture(V),le=V)}function v(V,be,re){re===void 0&&(le===null?re=n.TEXTURE0+$-1:re=le);let de=ce[re];de===void 0&&(de={type:void 0,texture:void 0},ce[re]=de),(de.type!==V||de.texture!==be)&&(le!==re&&(n.activeTexture(re),le=re),n.bindTexture(V,be||ae[V]),de.type=V,de.texture=be)}function k(){const V=ce[le];V!==void 0&&V.type!==void 0&&(n.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function Y(){try{n.compressedTexImage2D.apply(n,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ie(){try{n.compressedTexImage3D.apply(n,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ee(){try{n.texSubImage2D.apply(n,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ve(){try{n.texSubImage3D.apply(n,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function me(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function xe(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Ve(){try{n.texStorage2D.apply(n,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function pe(){try{n.texStorage3D.apply(n,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Ee(){try{n.texImage2D.apply(n,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Ne(){try{n.texImage3D.apply(n,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Ie(V){He.equals(V)===!1&&(n.scissor(V.x,V.y,V.z,V.w),He.copy(V))}function Se(V){te.equals(V)===!1&&(n.viewport(V.x,V.y,V.z,V.w),te.copy(V))}function Ze(V,be){let re=c.get(be);re===void 0&&(re=new WeakMap,c.set(be,re));let de=re.get(V);de===void 0&&(de=n.getUniformBlockIndex(be,V.name),re.set(V,de))}function Xe(V,be){const de=c.get(be).get(V);l.get(be)!==de&&(n.uniformBlockBinding(be,de,V.__bindingPointIndex),l.set(be,de))}function mt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},le=null,ce={},f={},h=new WeakMap,m=[],_=null,g=!1,p=null,d=null,S=null,M=null,y=null,R=null,A=null,C=new Qe(0,0,0),D=0,E=!1,x=null,L=null,U=null,I=null,z=null,He.set(0,0,n.canvas.width,n.canvas.height),te.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:se,disable:_e,bindFramebuffer:Ue,drawBuffers:Be,useProgram:P,setBlending:w,setMaterial:oe,setFlipSided:Q,setCullFace:ue,setLineWidth:ne,setPolygonOffset:fe,setScissorTest:q,activeTexture:T,bindTexture:v,unbindTexture:k,compressedTexImage2D:Y,compressedTexImage3D:ie,texImage2D:Ee,texImage3D:Ne,updateUBOMapping:Ze,uniformBlockBinding:Xe,texStorage2D:Ve,texStorage3D:pe,texSubImage2D:ee,texSubImage3D:ve,compressedTexSubImage2D:me,compressedTexSubImage3D:xe,scissor:Ie,viewport:Se,reset:mt}}function $E(n,e,t,i,r,s,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new dt,u=new WeakMap;let f;const h=new WeakMap;let m=!1;try{m=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(T,v){return m?new OffscreenCanvas(T,v):ta("canvas")}function g(T,v,k){let Y=1;const ie=q(T);if((ie.width>k||ie.height>k)&&(Y=k/Math.max(ie.width,ie.height)),Y<1)if(typeof HTMLImageElement!="undefined"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&T instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&T instanceof ImageBitmap||typeof VideoFrame!="undefined"&&T instanceof VideoFrame){const ee=Math.floor(Y*ie.width),ve=Math.floor(Y*ie.height);f===void 0&&(f=_(ee,ve));const me=v?_(ee,ve):f;return me.width=ee,me.height=ve,me.getContext("2d").drawImage(T,0,0,ee,ve),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ie.width+"x"+ie.height+") to ("+ee+"x"+ve+")."),me}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ie.width+"x"+ie.height+")."),T;return T}function p(T){return T.generateMipmaps}function d(T){n.generateMipmap(T)}function S(T){return T.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?n.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(T,v,k,Y,ie=!1){if(T!==null){if(n[T]!==void 0)return n[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let ee=v;if(v===n.RED&&(k===n.FLOAT&&(ee=n.R32F),k===n.HALF_FLOAT&&(ee=n.R16F),k===n.UNSIGNED_BYTE&&(ee=n.R8)),v===n.RED_INTEGER&&(k===n.UNSIGNED_BYTE&&(ee=n.R8UI),k===n.UNSIGNED_SHORT&&(ee=n.R16UI),k===n.UNSIGNED_INT&&(ee=n.R32UI),k===n.BYTE&&(ee=n.R8I),k===n.SHORT&&(ee=n.R16I),k===n.INT&&(ee=n.R32I)),v===n.RG&&(k===n.FLOAT&&(ee=n.RG32F),k===n.HALF_FLOAT&&(ee=n.RG16F),k===n.UNSIGNED_BYTE&&(ee=n.RG8)),v===n.RG_INTEGER&&(k===n.UNSIGNED_BYTE&&(ee=n.RG8UI),k===n.UNSIGNED_SHORT&&(ee=n.RG16UI),k===n.UNSIGNED_INT&&(ee=n.RG32UI),k===n.BYTE&&(ee=n.RG8I),k===n.SHORT&&(ee=n.RG16I),k===n.INT&&(ee=n.RG32I)),v===n.RGB_INTEGER&&(k===n.UNSIGNED_BYTE&&(ee=n.RGB8UI),k===n.UNSIGNED_SHORT&&(ee=n.RGB16UI),k===n.UNSIGNED_INT&&(ee=n.RGB32UI),k===n.BYTE&&(ee=n.RGB8I),k===n.SHORT&&(ee=n.RGB16I),k===n.INT&&(ee=n.RGB32I)),v===n.RGBA_INTEGER&&(k===n.UNSIGNED_BYTE&&(ee=n.RGBA8UI),k===n.UNSIGNED_SHORT&&(ee=n.RGBA16UI),k===n.UNSIGNED_INT&&(ee=n.RGBA32UI),k===n.BYTE&&(ee=n.RGBA8I),k===n.SHORT&&(ee=n.RGBA16I),k===n.INT&&(ee=n.RGBA32I)),v===n.RGB&&k===n.UNSIGNED_INT_5_9_9_9_REV&&(ee=n.RGB9_E5),v===n.RGBA){const ve=ie?Qo:st.getTransfer(Y);k===n.FLOAT&&(ee=n.RGBA32F),k===n.HALF_FLOAT&&(ee=n.RGBA16F),k===n.UNSIGNED_BYTE&&(ee=ve===ut?n.SRGB8_ALPHA8:n.RGBA8),k===n.UNSIGNED_SHORT_4_4_4_4&&(ee=n.RGBA4),k===n.UNSIGNED_SHORT_5_5_5_1&&(ee=n.RGB5_A1)}return(ee===n.R16F||ee===n.R32F||ee===n.RG16F||ee===n.RG32F||ee===n.RGBA16F||ee===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ee}function y(T,v){let k;return T?v===null||v===ar||v===Xr?k=n.DEPTH24_STENCIL8:v===pi?k=n.DEPTH32F_STENCIL8:v===Bs&&(k=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===ar||v===Xr?k=n.DEPTH_COMPONENT24:v===pi?k=n.DEPTH_COMPONENT32F:v===Bs&&(k=n.DEPTH_COMPONENT16),k}function R(T,v){return p(T)===!0||T.isFramebufferTexture&&T.minFilter!==pn&&T.minFilter!==bn?Math.log2(Math.max(v.width,v.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?v.mipmaps.length:1}function A(T){const v=T.target;v.removeEventListener("dispose",A),D(v),v.isVideoTexture&&u.delete(v)}function C(T){const v=T.target;v.removeEventListener("dispose",C),x(v)}function D(T){const v=i.get(T);if(v.__webglInit===void 0)return;const k=T.source,Y=h.get(k);if(Y){const ie=Y[v.__cacheKey];ie.usedTimes--,ie.usedTimes===0&&E(T),Object.keys(Y).length===0&&h.delete(k)}i.remove(T)}function E(T){const v=i.get(T);n.deleteTexture(v.__webglTexture);const k=T.source,Y=h.get(k);delete Y[v.__cacheKey],o.memory.textures--}function x(T){const v=i.get(T);if(T.depthTexture&&(T.depthTexture.dispose(),i.remove(T.depthTexture)),T.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(v.__webglFramebuffer[Y]))for(let ie=0;ie<v.__webglFramebuffer[Y].length;ie++)n.deleteFramebuffer(v.__webglFramebuffer[Y][ie]);else n.deleteFramebuffer(v.__webglFramebuffer[Y]);v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer[Y])}else{if(Array.isArray(v.__webglFramebuffer))for(let Y=0;Y<v.__webglFramebuffer.length;Y++)n.deleteFramebuffer(v.__webglFramebuffer[Y]);else n.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&n.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let Y=0;Y<v.__webglColorRenderbuffer.length;Y++)v.__webglColorRenderbuffer[Y]&&n.deleteRenderbuffer(v.__webglColorRenderbuffer[Y]);v.__webglDepthRenderbuffer&&n.deleteRenderbuffer(v.__webglDepthRenderbuffer)}const k=T.textures;for(let Y=0,ie=k.length;Y<ie;Y++){const ee=i.get(k[Y]);ee.__webglTexture&&(n.deleteTexture(ee.__webglTexture),o.memory.textures--),i.remove(k[Y])}i.remove(T)}let L=0;function U(){L=0}function I(){const T=L;return T>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+r.maxTextures),L+=1,T}function z(T){const v=[];return v.push(T.wrapS),v.push(T.wrapT),v.push(T.wrapR||0),v.push(T.magFilter),v.push(T.minFilter),v.push(T.anisotropy),v.push(T.internalFormat),v.push(T.format),v.push(T.type),v.push(T.generateMipmaps),v.push(T.premultiplyAlpha),v.push(T.flipY),v.push(T.unpackAlignment),v.push(T.colorSpace),v.join()}function $(T,v){const k=i.get(T);if(T.isVideoTexture&&ne(T),T.isRenderTargetTexture===!1&&T.version>0&&k.__version!==T.version){const Y=T.image;if(Y===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{te(k,T,v);return}}t.bindTexture(n.TEXTURE_2D,k.__webglTexture,n.TEXTURE0+v)}function H(T,v){const k=i.get(T);if(T.version>0&&k.__version!==T.version){te(k,T,v);return}t.bindTexture(n.TEXTURE_2D_ARRAY,k.__webglTexture,n.TEXTURE0+v)}function F(T,v){const k=i.get(T);if(T.version>0&&k.__version!==T.version){te(k,T,v);return}t.bindTexture(n.TEXTURE_3D,k.__webglTexture,n.TEXTURE0+v)}function B(T,v){const k=i.get(T);if(T.version>0&&k.__version!==T.version){j(k,T,v);return}t.bindTexture(n.TEXTURE_CUBE_MAP,k.__webglTexture,n.TEXTURE0+v)}const le={[Os]:n.REPEAT,[nr]:n.CLAMP_TO_EDGE,[ql]:n.MIRRORED_REPEAT},ce={[pn]:n.NEAREST,[M0]:n.NEAREST_MIPMAP_NEAREST,[eo]:n.NEAREST_MIPMAP_LINEAR,[bn]:n.LINEAR,[Ha]:n.LINEAR_MIPMAP_NEAREST,[ir]:n.LINEAR_MIPMAP_LINEAR},he={[T0]:n.NEVER,[L0]:n.ALWAYS,[w0]:n.LESS,[cp]:n.LEQUAL,[A0]:n.EQUAL,[P0]:n.GEQUAL,[R0]:n.GREATER,[C0]:n.NOTEQUAL};function Le(T,v){if(v.type===pi&&e.has("OES_texture_float_linear")===!1&&(v.magFilter===bn||v.magFilter===Ha||v.magFilter===eo||v.magFilter===ir||v.minFilter===bn||v.minFilter===Ha||v.minFilter===eo||v.minFilter===ir)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(T,n.TEXTURE_WRAP_S,le[v.wrapS]),n.texParameteri(T,n.TEXTURE_WRAP_T,le[v.wrapT]),(T===n.TEXTURE_3D||T===n.TEXTURE_2D_ARRAY)&&n.texParameteri(T,n.TEXTURE_WRAP_R,le[v.wrapR]),n.texParameteri(T,n.TEXTURE_MAG_FILTER,ce[v.magFilter]),n.texParameteri(T,n.TEXTURE_MIN_FILTER,ce[v.minFilter]),v.compareFunction&&(n.texParameteri(T,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(T,n.TEXTURE_COMPARE_FUNC,he[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===pn||v.minFilter!==eo&&v.minFilter!==ir||v.type===pi&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||i.get(v).__currentAnisotropy){const k=e.get("EXT_texture_filter_anisotropic");n.texParameterf(T,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,r.getMaxAnisotropy())),i.get(v).__currentAnisotropy=v.anisotropy}}}function He(T,v){let k=!1;T.__webglInit===void 0&&(T.__webglInit=!0,v.addEventListener("dispose",A));const Y=v.source;let ie=h.get(Y);ie===void 0&&(ie={},h.set(Y,ie));const ee=z(v);if(ee!==T.__cacheKey){ie[ee]===void 0&&(ie[ee]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,k=!0),ie[ee].usedTimes++;const ve=ie[T.__cacheKey];ve!==void 0&&(ie[T.__cacheKey].usedTimes--,ve.usedTimes===0&&E(v)),T.__cacheKey=ee,T.__webglTexture=ie[ee].texture}return k}function te(T,v,k){let Y=n.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(Y=n.TEXTURE_2D_ARRAY),v.isData3DTexture&&(Y=n.TEXTURE_3D);const ie=He(T,v),ee=v.source;t.bindTexture(Y,T.__webglTexture,n.TEXTURE0+k);const ve=i.get(ee);if(ee.version!==ve.__version||ie===!0){t.activeTexture(n.TEXTURE0+k);const me=st.getPrimaries(st.workingColorSpace),xe=v.colorSpace===Pi?null:st.getPrimaries(v.colorSpace),Ve=v.colorSpace===Pi||me===xe?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ve);let pe=g(v.image,!1,r.maxTextureSize);pe=fe(v,pe);const Ee=s.convert(v.format,v.colorSpace),Ne=s.convert(v.type);let Ie=M(v.internalFormat,Ee,Ne,v.colorSpace,v.isVideoTexture);Le(Y,v);let Se;const Ze=v.mipmaps,Xe=v.isVideoTexture!==!0,mt=ve.__version===void 0||ie===!0,V=ee.dataReady,be=R(v,pe);if(v.isDepthTexture)Ie=y(v.format===qr,v.type),mt&&(Xe?t.texStorage2D(n.TEXTURE_2D,1,Ie,pe.width,pe.height):t.texImage2D(n.TEXTURE_2D,0,Ie,pe.width,pe.height,0,Ee,Ne,null));else if(v.isDataTexture)if(Ze.length>0){Xe&&mt&&t.texStorage2D(n.TEXTURE_2D,be,Ie,Ze[0].width,Ze[0].height);for(let re=0,de=Ze.length;re<de;re++)Se=Ze[re],Xe?V&&t.texSubImage2D(n.TEXTURE_2D,re,0,0,Se.width,Se.height,Ee,Ne,Se.data):t.texImage2D(n.TEXTURE_2D,re,Ie,Se.width,Se.height,0,Ee,Ne,Se.data);v.generateMipmaps=!1}else Xe?(mt&&t.texStorage2D(n.TEXTURE_2D,be,Ie,pe.width,pe.height),V&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,pe.width,pe.height,Ee,Ne,pe.data)):t.texImage2D(n.TEXTURE_2D,0,Ie,pe.width,pe.height,0,Ee,Ne,pe.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){Xe&&mt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,be,Ie,Ze[0].width,Ze[0].height,pe.depth);for(let re=0,de=Ze.length;re<de;re++)if(Se=Ze[re],v.format!==Tn)if(Ee!==null)if(Xe){if(V)if(v.layerUpdates.size>0){const Ae=Wf(Se.width,Se.height,v.format,v.type);for(const we of v.layerUpdates){const Ye=Se.data.subarray(we*Ae/Se.data.BYTES_PER_ELEMENT,(we+1)*Ae/Se.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,re,0,0,we,Se.width,Se.height,1,Ee,Ye)}v.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,re,0,0,0,Se.width,Se.height,pe.depth,Ee,Se.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,re,Ie,Se.width,Se.height,pe.depth,0,Se.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Xe?V&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,re,0,0,0,Se.width,Se.height,pe.depth,Ee,Ne,Se.data):t.texImage3D(n.TEXTURE_2D_ARRAY,re,Ie,Se.width,Se.height,pe.depth,0,Ee,Ne,Se.data)}else{Xe&&mt&&t.texStorage2D(n.TEXTURE_2D,be,Ie,Ze[0].width,Ze[0].height);for(let re=0,de=Ze.length;re<de;re++)Se=Ze[re],v.format!==Tn?Ee!==null?Xe?V&&t.compressedTexSubImage2D(n.TEXTURE_2D,re,0,0,Se.width,Se.height,Ee,Se.data):t.compressedTexImage2D(n.TEXTURE_2D,re,Ie,Se.width,Se.height,0,Se.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Xe?V&&t.texSubImage2D(n.TEXTURE_2D,re,0,0,Se.width,Se.height,Ee,Ne,Se.data):t.texImage2D(n.TEXTURE_2D,re,Ie,Se.width,Se.height,0,Ee,Ne,Se.data)}else if(v.isDataArrayTexture)if(Xe){if(mt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,be,Ie,pe.width,pe.height,pe.depth),V)if(v.layerUpdates.size>0){const re=Wf(pe.width,pe.height,v.format,v.type);for(const de of v.layerUpdates){const Ae=pe.data.subarray(de*re/pe.data.BYTES_PER_ELEMENT,(de+1)*re/pe.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,de,pe.width,pe.height,1,Ee,Ne,Ae)}v.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,pe.width,pe.height,pe.depth,Ee,Ne,pe.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Ie,pe.width,pe.height,pe.depth,0,Ee,Ne,pe.data);else if(v.isData3DTexture)Xe?(mt&&t.texStorage3D(n.TEXTURE_3D,be,Ie,pe.width,pe.height,pe.depth),V&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,pe.width,pe.height,pe.depth,Ee,Ne,pe.data)):t.texImage3D(n.TEXTURE_3D,0,Ie,pe.width,pe.height,pe.depth,0,Ee,Ne,pe.data);else if(v.isFramebufferTexture){if(mt)if(Xe)t.texStorage2D(n.TEXTURE_2D,be,Ie,pe.width,pe.height);else{let re=pe.width,de=pe.height;for(let Ae=0;Ae<be;Ae++)t.texImage2D(n.TEXTURE_2D,Ae,Ie,re,de,0,Ee,Ne,null),re>>=1,de>>=1}}else if(Ze.length>0){if(Xe&&mt){const re=q(Ze[0]);t.texStorage2D(n.TEXTURE_2D,be,Ie,re.width,re.height)}for(let re=0,de=Ze.length;re<de;re++)Se=Ze[re],Xe?V&&t.texSubImage2D(n.TEXTURE_2D,re,0,0,Ee,Ne,Se):t.texImage2D(n.TEXTURE_2D,re,Ie,Ee,Ne,Se);v.generateMipmaps=!1}else if(Xe){if(mt){const re=q(pe);t.texStorage2D(n.TEXTURE_2D,be,Ie,re.width,re.height)}V&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Ee,Ne,pe)}else t.texImage2D(n.TEXTURE_2D,0,Ie,Ee,Ne,pe);p(v)&&d(Y),ve.__version=ee.version,v.onUpdate&&v.onUpdate(v)}T.__version=v.version}function j(T,v,k){if(v.image.length!==6)return;const Y=He(T,v),ie=v.source;t.bindTexture(n.TEXTURE_CUBE_MAP,T.__webglTexture,n.TEXTURE0+k);const ee=i.get(ie);if(ie.version!==ee.__version||Y===!0){t.activeTexture(n.TEXTURE0+k);const ve=st.getPrimaries(st.workingColorSpace),me=v.colorSpace===Pi?null:st.getPrimaries(v.colorSpace),xe=v.colorSpace===Pi||ve===me?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,xe);const Ve=v.isCompressedTexture||v.image[0].isCompressedTexture,pe=v.image[0]&&v.image[0].isDataTexture,Ee=[];for(let de=0;de<6;de++)!Ve&&!pe?Ee[de]=g(v.image[de],!0,r.maxCubemapSize):Ee[de]=pe?v.image[de].image:v.image[de],Ee[de]=fe(v,Ee[de]);const Ne=Ee[0],Ie=s.convert(v.format,v.colorSpace),Se=s.convert(v.type),Ze=M(v.internalFormat,Ie,Se,v.colorSpace),Xe=v.isVideoTexture!==!0,mt=ee.__version===void 0||Y===!0,V=ie.dataReady;let be=R(v,Ne);Le(n.TEXTURE_CUBE_MAP,v);let re;if(Ve){Xe&&mt&&t.texStorage2D(n.TEXTURE_CUBE_MAP,be,Ze,Ne.width,Ne.height);for(let de=0;de<6;de++){re=Ee[de].mipmaps;for(let Ae=0;Ae<re.length;Ae++){const we=re[Ae];v.format!==Tn?Ie!==null?Xe?V&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ae,0,0,we.width,we.height,Ie,we.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ae,Ze,we.width,we.height,0,we.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Xe?V&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ae,0,0,we.width,we.height,Ie,Se,we.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ae,Ze,we.width,we.height,0,Ie,Se,we.data)}}}else{if(re=v.mipmaps,Xe&&mt){re.length>0&&be++;const de=q(Ee[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,be,Ze,de.width,de.height)}for(let de=0;de<6;de++)if(pe){Xe?V&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,0,0,Ee[de].width,Ee[de].height,Ie,Se,Ee[de].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,Ze,Ee[de].width,Ee[de].height,0,Ie,Se,Ee[de].data);for(let Ae=0;Ae<re.length;Ae++){const Ye=re[Ae].image[de].image;Xe?V&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ae+1,0,0,Ye.width,Ye.height,Ie,Se,Ye.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ae+1,Ze,Ye.width,Ye.height,0,Ie,Se,Ye.data)}}else{Xe?V&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,0,0,Ie,Se,Ee[de]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,Ze,Ie,Se,Ee[de]);for(let Ae=0;Ae<re.length;Ae++){const we=re[Ae];Xe?V&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ae+1,0,0,Ie,Se,we.image[de]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ae+1,Ze,Ie,Se,we.image[de])}}}p(v)&&d(n.TEXTURE_CUBE_MAP),ee.__version=ie.version,v.onUpdate&&v.onUpdate(v)}T.__version=v.version}function ae(T,v,k,Y,ie,ee){const ve=s.convert(k.format,k.colorSpace),me=s.convert(k.type),xe=M(k.internalFormat,ve,me,k.colorSpace),Ve=i.get(v),pe=i.get(k);if(pe.__renderTarget=v,!Ve.__hasExternalTextures){const Ee=Math.max(1,v.width>>ee),Ne=Math.max(1,v.height>>ee);ie===n.TEXTURE_3D||ie===n.TEXTURE_2D_ARRAY?t.texImage3D(ie,ee,xe,Ee,Ne,v.depth,0,ve,me,null):t.texImage2D(ie,ee,xe,Ee,Ne,0,ve,me,null)}t.bindFramebuffer(n.FRAMEBUFFER,T),ue(v)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Y,ie,pe.__webglTexture,0,Q(v)):(ie===n.TEXTURE_2D||ie>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Y,ie,pe.__webglTexture,ee),t.bindFramebuffer(n.FRAMEBUFFER,null)}function se(T,v,k){if(n.bindRenderbuffer(n.RENDERBUFFER,T),v.depthBuffer){const Y=v.depthTexture,ie=Y&&Y.isDepthTexture?Y.type:null,ee=y(v.stencilBuffer,ie),ve=v.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,me=Q(v);ue(v)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,me,ee,v.width,v.height):k?n.renderbufferStorageMultisample(n.RENDERBUFFER,me,ee,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,ee,v.width,v.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ve,n.RENDERBUFFER,T)}else{const Y=v.textures;for(let ie=0;ie<Y.length;ie++){const ee=Y[ie],ve=s.convert(ee.format,ee.colorSpace),me=s.convert(ee.type),xe=M(ee.internalFormat,ve,me,ee.colorSpace),Ve=Q(v);k&&ue(v)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ve,xe,v.width,v.height):ue(v)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ve,xe,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,xe,v.width,v.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function _e(T,v){if(v&&v.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,T),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Y=i.get(v.depthTexture);Y.__renderTarget=v,(!Y.__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),$(v.depthTexture,0);const ie=Y.__webglTexture,ee=Q(v);if(v.depthTexture.format===Or)ue(v)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ie,0,ee):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ie,0);else if(v.depthTexture.format===qr)ue(v)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ie,0,ee):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ie,0);else throw new Error("Unknown depthTexture format")}function Ue(T){const v=i.get(T),k=T.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==T.depthTexture){const Y=T.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),Y){const ie=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,Y.removeEventListener("dispose",ie)};Y.addEventListener("dispose",ie),v.__depthDisposeCallback=ie}v.__boundDepthTexture=Y}if(T.depthTexture&&!v.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");_e(v.__webglFramebuffer,T)}else if(k){v.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(t.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer[Y]),v.__webglDepthbuffer[Y]===void 0)v.__webglDepthbuffer[Y]=n.createRenderbuffer(),se(v.__webglDepthbuffer[Y],T,!1);else{const ie=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ee=v.__webglDepthbuffer[Y];n.bindRenderbuffer(n.RENDERBUFFER,ee),n.framebufferRenderbuffer(n.FRAMEBUFFER,ie,n.RENDERBUFFER,ee)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=n.createRenderbuffer(),se(v.__webglDepthbuffer,T,!1);else{const Y=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ie=v.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ie),n.framebufferRenderbuffer(n.FRAMEBUFFER,Y,n.RENDERBUFFER,ie)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Be(T,v,k){const Y=i.get(T);v!==void 0&&ae(Y.__webglFramebuffer,T,T.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),k!==void 0&&Ue(T)}function P(T){const v=T.texture,k=i.get(T),Y=i.get(v);T.addEventListener("dispose",C);const ie=T.textures,ee=T.isWebGLCubeRenderTarget===!0,ve=ie.length>1;if(ve||(Y.__webglTexture===void 0&&(Y.__webglTexture=n.createTexture()),Y.__version=v.version,o.memory.textures++),ee){k.__webglFramebuffer=[];for(let me=0;me<6;me++)if(v.mipmaps&&v.mipmaps.length>0){k.__webglFramebuffer[me]=[];for(let xe=0;xe<v.mipmaps.length;xe++)k.__webglFramebuffer[me][xe]=n.createFramebuffer()}else k.__webglFramebuffer[me]=n.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){k.__webglFramebuffer=[];for(let me=0;me<v.mipmaps.length;me++)k.__webglFramebuffer[me]=n.createFramebuffer()}else k.__webglFramebuffer=n.createFramebuffer();if(ve)for(let me=0,xe=ie.length;me<xe;me++){const Ve=i.get(ie[me]);Ve.__webglTexture===void 0&&(Ve.__webglTexture=n.createTexture(),o.memory.textures++)}if(T.samples>0&&ue(T)===!1){k.__webglMultisampledFramebuffer=n.createFramebuffer(),k.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let me=0;me<ie.length;me++){const xe=ie[me];k.__webglColorRenderbuffer[me]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,k.__webglColorRenderbuffer[me]);const Ve=s.convert(xe.format,xe.colorSpace),pe=s.convert(xe.type),Ee=M(xe.internalFormat,Ve,pe,xe.colorSpace,T.isXRRenderTarget===!0),Ne=Q(T);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ne,Ee,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+me,n.RENDERBUFFER,k.__webglColorRenderbuffer[me])}n.bindRenderbuffer(n.RENDERBUFFER,null),T.depthBuffer&&(k.__webglDepthRenderbuffer=n.createRenderbuffer(),se(k.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ee){t.bindTexture(n.TEXTURE_CUBE_MAP,Y.__webglTexture),Le(n.TEXTURE_CUBE_MAP,v);for(let me=0;me<6;me++)if(v.mipmaps&&v.mipmaps.length>0)for(let xe=0;xe<v.mipmaps.length;xe++)ae(k.__webglFramebuffer[me][xe],T,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+me,xe);else ae(k.__webglFramebuffer[me],T,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+me,0);p(v)&&d(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ve){for(let me=0,xe=ie.length;me<xe;me++){const Ve=ie[me],pe=i.get(Ve);t.bindTexture(n.TEXTURE_2D,pe.__webglTexture),Le(n.TEXTURE_2D,Ve),ae(k.__webglFramebuffer,T,Ve,n.COLOR_ATTACHMENT0+me,n.TEXTURE_2D,0),p(Ve)&&d(n.TEXTURE_2D)}t.unbindTexture()}else{let me=n.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(me=T.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(me,Y.__webglTexture),Le(me,v),v.mipmaps&&v.mipmaps.length>0)for(let xe=0;xe<v.mipmaps.length;xe++)ae(k.__webglFramebuffer[xe],T,v,n.COLOR_ATTACHMENT0,me,xe);else ae(k.__webglFramebuffer,T,v,n.COLOR_ATTACHMENT0,me,0);p(v)&&d(me),t.unbindTexture()}T.depthBuffer&&Ue(T)}function O(T){const v=T.textures;for(let k=0,Y=v.length;k<Y;k++){const ie=v[k];if(p(ie)){const ee=S(T),ve=i.get(ie).__webglTexture;t.bindTexture(ee,ve),d(ee),t.unbindTexture()}}}const X=[],w=[];function oe(T){if(T.samples>0){if(ue(T)===!1){const v=T.textures,k=T.width,Y=T.height;let ie=n.COLOR_BUFFER_BIT;const ee=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ve=i.get(T),me=v.length>1;if(me)for(let xe=0;xe<v.length;xe++)t.bindFramebuffer(n.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+xe,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,ve.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+xe,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,ve.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ve.__webglFramebuffer);for(let xe=0;xe<v.length;xe++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(ie|=n.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(ie|=n.STENCIL_BUFFER_BIT)),me){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ve.__webglColorRenderbuffer[xe]);const Ve=i.get(v[xe]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Ve,0)}n.blitFramebuffer(0,0,k,Y,0,0,k,Y,ie,n.NEAREST),l===!0&&(X.length=0,w.length=0,X.push(n.COLOR_ATTACHMENT0+xe),T.depthBuffer&&T.resolveDepthBuffer===!1&&(X.push(ee),w.push(ee),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,w)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,X))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),me)for(let xe=0;xe<v.length;xe++){t.bindFramebuffer(n.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+xe,n.RENDERBUFFER,ve.__webglColorRenderbuffer[xe]);const Ve=i.get(v[xe]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,ve.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+xe,n.TEXTURE_2D,Ve,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ve.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&l){const v=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[v])}}}function Q(T){return Math.min(r.maxSamples,T.samples)}function ue(T){const v=i.get(T);return T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function ne(T){const v=o.render.frame;u.get(T)!==v&&(u.set(T,v),T.update())}function fe(T,v){const k=T.colorSpace,Y=T.format,ie=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||k!==Yr&&k!==Pi&&(st.getTransfer(k)===ut?(Y!==Tn||ie!==_i)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",k)),v}function q(T){return typeof HTMLImageElement!="undefined"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame!="undefined"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=I,this.resetTextureUnits=U,this.setTexture2D=$,this.setTexture2DArray=H,this.setTexture3D=F,this.setTextureCube=B,this.rebindTextures=Be,this.setupRenderTarget=P,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=oe,this.setupDepthRenderbuffer=Ue,this.setupFrameBufferTexture=ae,this.useMultisampledRTT=ue}function XE(n,e){function t(i,r=Pi){let s;const o=st.getTransfer(r);if(i===_i)return n.UNSIGNED_BYTE;if(i===iu)return n.UNSIGNED_SHORT_4_4_4_4;if(i===ru)return n.UNSIGNED_SHORT_5_5_5_1;if(i===tp)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Qh)return n.BYTE;if(i===ep)return n.SHORT;if(i===Bs)return n.UNSIGNED_SHORT;if(i===nu)return n.INT;if(i===ar)return n.UNSIGNED_INT;if(i===pi)return n.FLOAT;if(i===Hs)return n.HALF_FLOAT;if(i===np)return n.ALPHA;if(i===ip)return n.RGB;if(i===Tn)return n.RGBA;if(i===rp)return n.LUMINANCE;if(i===sp)return n.LUMINANCE_ALPHA;if(i===Or)return n.DEPTH_COMPONENT;if(i===qr)return n.DEPTH_STENCIL;if(i===op)return n.RED;if(i===su)return n.RED_INTEGER;if(i===ap)return n.RG;if(i===ou)return n.RG_INTEGER;if(i===au)return n.RGBA_INTEGER;if(i===Lo||i===Do||i===Uo||i===Io)if(o===ut)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Lo)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Do)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Uo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Io)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Lo)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Do)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Uo)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Io)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Yl||i===Kl||i===jl||i===Zl)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Yl)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Kl)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===jl)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Zl)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Jl||i===Ql||i===ec)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Jl||i===Ql)return o===ut?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===ec)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===tc||i===nc||i===ic||i===rc||i===sc||i===oc||i===ac||i===lc||i===cc||i===uc||i===fc||i===dc||i===hc||i===pc)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===tc)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===nc)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===ic)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===rc)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===sc)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===oc)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ac)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===lc)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===cc)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===uc)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===fc)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===dc)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===hc)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===pc)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===No||i===mc||i===gc)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===No)return o===ut?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===mc)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===gc)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===lp||i===_c||i===vc||i===xc)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===No)return s.COMPRESSED_RED_RGTC1_EXT;if(i===_c)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===vc)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===xc)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Xr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const qE=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,YE=`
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

}`;class KE{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){const r=new Qt,s=e.properties.get(r);s.__webglTexture=t.texture,(t.depthNear!==i.depthNear||t.depthFar!==i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new Rn({vertexShader:qE,fragmentShader:YE,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new jt(new cr(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class jE extends ts{constructor(e,t){super();const i=this;let r=null,s=1,o=null,a="local-floor",l=1,c=null,u=null,f=null,h=null,m=null,_=null;const g=new KE,p=t.getContextAttributes();let d=null,S=null;const M=[],y=[],R=new dt;let A=null;const C=new yn;C.viewport=new wt;const D=new yn;D.viewport=new wt;const E=[C,D],x=new gx;let L=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(te){let j=M[te];return j===void 0&&(j=new ll,M[te]=j),j.getTargetRaySpace()},this.getControllerGrip=function(te){let j=M[te];return j===void 0&&(j=new ll,M[te]=j),j.getGripSpace()},this.getHand=function(te){let j=M[te];return j===void 0&&(j=new ll,M[te]=j),j.getHandSpace()};function I(te){const j=y.indexOf(te.inputSource);if(j===-1)return;const ae=M[j];ae!==void 0&&(ae.update(te.inputSource,te.frame,c||o),ae.dispatchEvent({type:te.type,data:te.inputSource}))}function z(){r.removeEventListener("select",I),r.removeEventListener("selectstart",I),r.removeEventListener("selectend",I),r.removeEventListener("squeeze",I),r.removeEventListener("squeezestart",I),r.removeEventListener("squeezeend",I),r.removeEventListener("end",z),r.removeEventListener("inputsourceschange",$);for(let te=0;te<M.length;te++){const j=y[te];j!==null&&(y[te]=null,M[te].disconnect(j))}L=null,U=null,g.reset(),e.setRenderTarget(d),m=null,h=null,f=null,r=null,S=null,He.stop(),i.isPresenting=!1,e.setPixelRatio(A),e.setSize(R.width,R.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(te){s=te,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(te){a=te,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(te){c=te},this.getBaseLayer=function(){return h!==null?h:m},this.getBinding=function(){return f},this.getFrame=function(){return _},this.getSession=function(){return r},this.setSession=async function(te){if(r=te,r!==null){if(d=e.getRenderTarget(),r.addEventListener("select",I),r.addEventListener("selectstart",I),r.addEventListener("selectend",I),r.addEventListener("squeeze",I),r.addEventListener("squeezestart",I),r.addEventListener("squeezeend",I),r.addEventListener("end",z),r.addEventListener("inputsourceschange",$),p.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(R),typeof XRWebGLBinding!="undefined"&&"createProjectionLayer"in XRWebGLBinding.prototype){let ae=null,se=null,_e=null;p.depth&&(_e=p.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ae=p.stencil?qr:Or,se=p.stencil?Xr:ar);const Ue={colorFormat:t.RGBA8,depthFormat:_e,scaleFactor:s};f=new XRWebGLBinding(r,t),h=f.createProjectionLayer(Ue),r.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),S=new lr(h.textureWidth,h.textureHeight,{format:Tn,type:_i,depthTexture:new yp(h.textureWidth,h.textureHeight,se,void 0,void 0,void 0,void 0,void 0,void 0,ae),stencilBuffer:p.stencil,colorSpace:e.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1})}else{const ae={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:s};m=new XRWebGLLayer(r,t,ae),r.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),S=new lr(m.framebufferWidth,m.framebufferHeight,{format:Tn,type:_i,colorSpace:e.outputColorSpace,stencilBuffer:p.stencil})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),He.setContext(r),He.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function $(te){for(let j=0;j<te.removed.length;j++){const ae=te.removed[j],se=y.indexOf(ae);se>=0&&(y[se]=null,M[se].disconnect(ae))}for(let j=0;j<te.added.length;j++){const ae=te.added[j];let se=y.indexOf(ae);if(se===-1){for(let Ue=0;Ue<M.length;Ue++)if(Ue>=y.length){y.push(ae),se=Ue;break}else if(y[Ue]===null){y[Ue]=ae,se=Ue;break}if(se===-1)break}const _e=M[se];_e&&_e.connect(ae)}}const H=new K,F=new K;function B(te,j,ae){H.setFromMatrixPosition(j.matrixWorld),F.setFromMatrixPosition(ae.matrixWorld);const se=H.distanceTo(F),_e=j.projectionMatrix.elements,Ue=ae.projectionMatrix.elements,Be=_e[14]/(_e[10]-1),P=_e[14]/(_e[10]+1),O=(_e[9]+1)/_e[5],X=(_e[9]-1)/_e[5],w=(_e[8]-1)/_e[0],oe=(Ue[8]+1)/Ue[0],Q=Be*w,ue=Be*oe,ne=se/(-w+oe),fe=ne*-w;if(j.matrixWorld.decompose(te.position,te.quaternion,te.scale),te.translateX(fe),te.translateZ(ne),te.matrixWorld.compose(te.position,te.quaternion,te.scale),te.matrixWorldInverse.copy(te.matrixWorld).invert(),_e[10]===-1)te.projectionMatrix.copy(j.projectionMatrix),te.projectionMatrixInverse.copy(j.projectionMatrixInverse);else{const q=Be+ne,T=P+ne,v=Q-fe,k=ue+(se-fe),Y=O*P/T*q,ie=X*P/T*q;te.projectionMatrix.makePerspective(v,k,Y,ie,q,T),te.projectionMatrixInverse.copy(te.projectionMatrix).invert()}}function le(te,j){j===null?te.matrixWorld.copy(te.matrix):te.matrixWorld.multiplyMatrices(j.matrixWorld,te.matrix),te.matrixWorldInverse.copy(te.matrixWorld).invert()}this.updateCamera=function(te){if(r===null)return;let j=te.near,ae=te.far;g.texture!==null&&(g.depthNear>0&&(j=g.depthNear),g.depthFar>0&&(ae=g.depthFar)),x.near=D.near=C.near=j,x.far=D.far=C.far=ae,(L!==x.near||U!==x.far)&&(r.updateRenderState({depthNear:x.near,depthFar:x.far}),L=x.near,U=x.far),C.layers.mask=te.layers.mask|2,D.layers.mask=te.layers.mask|4,x.layers.mask=C.layers.mask|D.layers.mask;const se=te.parent,_e=x.cameras;le(x,se);for(let Ue=0;Ue<_e.length;Ue++)le(_e[Ue],se);_e.length===2?B(x,C,D):x.projectionMatrix.copy(C.projectionMatrix),ce(te,x,se)};function ce(te,j,ae){ae===null?te.matrix.copy(j.matrixWorld):(te.matrix.copy(ae.matrixWorld),te.matrix.invert(),te.matrix.multiply(j.matrixWorld)),te.matrix.decompose(te.position,te.quaternion,te.scale),te.updateMatrixWorld(!0),te.projectionMatrix.copy(j.projectionMatrix),te.projectionMatrixInverse.copy(j.projectionMatrixInverse),te.isPerspectiveCamera&&(te.fov=Mc*2*Math.atan(1/te.projectionMatrix.elements[5]),te.zoom=1)}this.getCamera=function(){return x},this.getFoveation=function(){if(!(h===null&&m===null))return l},this.setFoveation=function(te){l=te,h!==null&&(h.fixedFoveation=te),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=te)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(x)};let he=null;function Le(te,j){if(u=j.getViewerPose(c||o),_=j,u!==null){const ae=u.views;m!==null&&(e.setRenderTargetFramebuffer(S,m.framebuffer),e.setRenderTarget(S));let se=!1;ae.length!==x.cameras.length&&(x.cameras.length=0,se=!0);for(let Be=0;Be<ae.length;Be++){const P=ae[Be];let O=null;if(m!==null)O=m.getViewport(P);else{const w=f.getViewSubImage(h,P);O=w.viewport,Be===0&&(e.setRenderTargetTextures(S,w.colorTexture,h.ignoreDepthValues?void 0:w.depthStencilTexture),e.setRenderTarget(S))}let X=E[Be];X===void 0&&(X=new yn,X.layers.enable(Be),X.viewport=new wt,E[Be]=X),X.matrix.fromArray(P.transform.matrix),X.matrix.decompose(X.position,X.quaternion,X.scale),X.projectionMatrix.fromArray(P.projectionMatrix),X.projectionMatrixInverse.copy(X.projectionMatrix).invert(),X.viewport.set(O.x,O.y,O.width,O.height),Be===0&&(x.matrix.copy(X.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale)),se===!0&&x.cameras.push(X)}const _e=r.enabledFeatures;if(_e&&_e.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&f){const Be=f.getDepthInformation(ae[0]);Be&&Be.isValid&&Be.texture&&g.init(e,Be,r.renderState)}}for(let ae=0;ae<M.length;ae++){const se=y[ae],_e=M[ae];se!==null&&_e!==void 0&&_e.update(se,j,c||o)}he&&he(te,j),j.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:j}),_=null}const He=new Ep;He.setAnimationLoop(Le),this.setAnimationLoop=function(te){he=te},this.dispose=function(){}}}const qi=new vi,ZE=new Mt;function JE(n,e){function t(p,d){p.matrixAutoUpdate===!0&&p.updateMatrix(),d.value.copy(p.matrix)}function i(p,d){d.color.getRGB(p.fogColor.value,gp(n)),d.isFog?(p.fogNear.value=d.near,p.fogFar.value=d.far):d.isFogExp2&&(p.fogDensity.value=d.density)}function r(p,d,S,M,y){d.isMeshBasicMaterial||d.isMeshLambertMaterial?s(p,d):d.isMeshToonMaterial?(s(p,d),f(p,d)):d.isMeshPhongMaterial?(s(p,d),u(p,d)):d.isMeshStandardMaterial?(s(p,d),h(p,d),d.isMeshPhysicalMaterial&&m(p,d,y)):d.isMeshMatcapMaterial?(s(p,d),_(p,d)):d.isMeshDepthMaterial?s(p,d):d.isMeshDistanceMaterial?(s(p,d),g(p,d)):d.isMeshNormalMaterial?s(p,d):d.isLineBasicMaterial?(o(p,d),d.isLineDashedMaterial&&a(p,d)):d.isPointsMaterial?l(p,d,S,M):d.isSpriteMaterial?c(p,d):d.isShadowMaterial?(p.color.value.copy(d.color),p.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function s(p,d){p.opacity.value=d.opacity,d.color&&p.diffuse.value.copy(d.color),d.emissive&&p.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(p.map.value=d.map,t(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,t(d.alphaMap,p.alphaMapTransform)),d.bumpMap&&(p.bumpMap.value=d.bumpMap,t(d.bumpMap,p.bumpMapTransform),p.bumpScale.value=d.bumpScale,d.side===ln&&(p.bumpScale.value*=-1)),d.normalMap&&(p.normalMap.value=d.normalMap,t(d.normalMap,p.normalMapTransform),p.normalScale.value.copy(d.normalScale),d.side===ln&&p.normalScale.value.negate()),d.displacementMap&&(p.displacementMap.value=d.displacementMap,t(d.displacementMap,p.displacementMapTransform),p.displacementScale.value=d.displacementScale,p.displacementBias.value=d.displacementBias),d.emissiveMap&&(p.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,p.emissiveMapTransform)),d.specularMap&&(p.specularMap.value=d.specularMap,t(d.specularMap,p.specularMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest);const S=e.get(d),M=S.envMap,y=S.envMapRotation;M&&(p.envMap.value=M,qi.copy(y),qi.x*=-1,qi.y*=-1,qi.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(qi.y*=-1,qi.z*=-1),p.envMapRotation.value.setFromMatrix4(ZE.makeRotationFromEuler(qi)),p.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=d.reflectivity,p.ior.value=d.ior,p.refractionRatio.value=d.refractionRatio),d.lightMap&&(p.lightMap.value=d.lightMap,p.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,p.lightMapTransform)),d.aoMap&&(p.aoMap.value=d.aoMap,p.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,p.aoMapTransform))}function o(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,d.map&&(p.map.value=d.map,t(d.map,p.mapTransform))}function a(p,d){p.dashSize.value=d.dashSize,p.totalSize.value=d.dashSize+d.gapSize,p.scale.value=d.scale}function l(p,d,S,M){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.size.value=d.size*S,p.scale.value=M*.5,d.map&&(p.map.value=d.map,t(d.map,p.uvTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,t(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function c(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.rotation.value=d.rotation,d.map&&(p.map.value=d.map,t(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,t(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function u(p,d){p.specular.value.copy(d.specular),p.shininess.value=Math.max(d.shininess,1e-4)}function f(p,d){d.gradientMap&&(p.gradientMap.value=d.gradientMap)}function h(p,d){p.metalness.value=d.metalness,d.metalnessMap&&(p.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,p.metalnessMapTransform)),p.roughness.value=d.roughness,d.roughnessMap&&(p.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,p.roughnessMapTransform)),d.envMap&&(p.envMapIntensity.value=d.envMapIntensity)}function m(p,d,S){p.ior.value=d.ior,d.sheen>0&&(p.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),p.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(p.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,p.sheenColorMapTransform)),d.sheenRoughnessMap&&(p.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,p.sheenRoughnessMapTransform))),d.clearcoat>0&&(p.clearcoat.value=d.clearcoat,p.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(p.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,p.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(p.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===ln&&p.clearcoatNormalScale.value.negate())),d.dispersion>0&&(p.dispersion.value=d.dispersion),d.iridescence>0&&(p.iridescence.value=d.iridescence,p.iridescenceIOR.value=d.iridescenceIOR,p.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(p.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,p.iridescenceMapTransform)),d.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),d.transmission>0&&(p.transmission.value=d.transmission,p.transmissionSamplerMap.value=S.texture,p.transmissionSamplerSize.value.set(S.width,S.height),d.transmissionMap&&(p.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,p.transmissionMapTransform)),p.thickness.value=d.thickness,d.thicknessMap&&(p.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=d.attenuationDistance,p.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(p.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(p.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=d.specularIntensity,p.specularColor.value.copy(d.specularColor),d.specularColorMap&&(p.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,p.specularColorMapTransform)),d.specularIntensityMap&&(p.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,p.specularIntensityMapTransform))}function _(p,d){d.matcap&&(p.matcap.value=d.matcap)}function g(p,d){const S=e.get(d).light;p.referencePosition.value.setFromMatrixPosition(S.matrixWorld),p.nearDistance.value=S.shadow.camera.near,p.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function QE(n,e,t,i){let r={},s={},o=[];const a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(S,M){const y=M.program;i.uniformBlockBinding(S,y)}function c(S,M){let y=r[S.id];y===void 0&&(_(S),y=u(S),r[S.id]=y,S.addEventListener("dispose",p));const R=M.program;i.updateUBOMapping(S,R);const A=e.render.frame;s[S.id]!==A&&(h(S),s[S.id]=A)}function u(S){const M=f();S.__bindingPointIndex=M;const y=n.createBuffer(),R=S.__size,A=S.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,R,A),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,M,y),y}function f(){for(let S=0;S<a;S++)if(o.indexOf(S)===-1)return o.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(S){const M=r[S.id],y=S.uniforms,R=S.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let A=0,C=y.length;A<C;A++){const D=Array.isArray(y[A])?y[A]:[y[A]];for(let E=0,x=D.length;E<x;E++){const L=D[E];if(m(L,A,E,R)===!0){const U=L.__offset,I=Array.isArray(L.value)?L.value:[L.value];let z=0;for(let $=0;$<I.length;$++){const H=I[$],F=g(H);typeof H=="number"||typeof H=="boolean"?(L.__data[0]=H,n.bufferSubData(n.UNIFORM_BUFFER,U+z,L.__data)):H.isMatrix3?(L.__data[0]=H.elements[0],L.__data[1]=H.elements[1],L.__data[2]=H.elements[2],L.__data[3]=0,L.__data[4]=H.elements[3],L.__data[5]=H.elements[4],L.__data[6]=H.elements[5],L.__data[7]=0,L.__data[8]=H.elements[6],L.__data[9]=H.elements[7],L.__data[10]=H.elements[8],L.__data[11]=0):(H.toArray(L.__data,z),z+=F.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,U,L.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function m(S,M,y,R){const A=S.value,C=M+"_"+y;if(R[C]===void 0)return typeof A=="number"||typeof A=="boolean"?R[C]=A:R[C]=A.clone(),!0;{const D=R[C];if(typeof A=="number"||typeof A=="boolean"){if(D!==A)return R[C]=A,!0}else if(D.equals(A)===!1)return D.copy(A),!0}return!1}function _(S){const M=S.uniforms;let y=0;const R=16;for(let C=0,D=M.length;C<D;C++){const E=Array.isArray(M[C])?M[C]:[M[C]];for(let x=0,L=E.length;x<L;x++){const U=E[x],I=Array.isArray(U.value)?U.value:[U.value];for(let z=0,$=I.length;z<$;z++){const H=I[z],F=g(H),B=y%R,le=B%F.boundary,ce=B+le;y+=le,ce!==0&&R-ce<F.storage&&(y+=R-ce),U.__data=new Float32Array(F.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=y,y+=F.storage}}}const A=y%R;return A>0&&(y+=R-A),S.__size=y,S.__cache={},this}function g(S){const M={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(M.boundary=4,M.storage=4):S.isVector2?(M.boundary=8,M.storage=8):S.isVector3||S.isColor?(M.boundary=16,M.storage=12):S.isVector4?(M.boundary=16,M.storage=16):S.isMatrix3?(M.boundary=48,M.storage=48):S.isMatrix4?(M.boundary=64,M.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),M}function p(S){const M=S.target;M.removeEventListener("dispose",p);const y=o.indexOf(M.__bindingPointIndex);o.splice(y,1),n.deleteBuffer(r[M.id]),delete r[M.id],delete s[M.id]}function d(){for(const S in r)n.deleteBuffer(r[S]);o=[],r={},s={}}return{bind:l,update:c,dispose:d}}class eb{constructor(e={}){const{canvas:t=U0(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:h=!1}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext!="undefined"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=o;const _=new Uint32Array(4),g=new Int32Array(4);let p=null,d=null;const S=[],M=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Mn,this.toneMapping=Ni,this.toneMappingExposure=1;const y=this;let R=!1,A=0,C=0,D=null,E=-1,x=null;const L=new wt,U=new wt;let I=null;const z=new Qe(0);let $=0,H=t.width,F=t.height,B=1,le=null,ce=null;const he=new wt(0,0,H,F),Le=new wt(0,0,H,F);let He=!1;const te=new xp;let j=!1,ae=!1;this.transmissionResolutionScale=1;const se=new Mt,_e=new Mt,Ue=new K,Be=new wt,P={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let O=!1;function X(){return D===null?B:1}let w=i;function oe(b,G){return t.getContext(b,G)}try{const b={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${tu}`),t.addEventListener("webglcontextlost",de,!1),t.addEventListener("webglcontextrestored",Ae,!1),t.addEventListener("webglcontextcreationerror",we,!1),w===null){const G="webgl2";if(w=oe(G,b),w===null)throw oe(G)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let Q,ue,ne,fe,q,T,v,k,Y,ie,ee,ve,me,xe,Ve,pe,Ee,Ne,Ie,Se,Ze,Xe,mt,V;function be(){Q=new uS(w),Q.init(),Xe=new XE(w,Q),ue=new rS(w,Q,e,Xe),ne=new WE(w,Q),ue.reverseDepthBuffer&&h&&ne.buffers.depth.setReversed(!0),fe=new hS(w),q=new LE,T=new $E(w,Q,ne,q,ue,Xe,fe),v=new oS(y),k=new cS(y),Y=new Mx(w),mt=new nS(w,Y),ie=new fS(w,Y,fe,mt),ee=new mS(w,ie,Y,fe),Ie=new pS(w,ue,T),pe=new sS(q),ve=new PE(y,v,k,Q,ue,mt,pe),me=new JE(y,q),xe=new UE,Ve=new kE(Q),Ne=new tS(y,v,k,ne,ee,m,l),Ee=new VE(y,ee,ue),V=new QE(w,fe,ue,ne),Se=new iS(w,Q,fe),Ze=new dS(w,Q,fe),fe.programs=ve.programs,y.capabilities=ue,y.extensions=Q,y.properties=q,y.renderLists=xe,y.shadowMap=Ee,y.state=ne,y.info=fe}be();const re=new jE(y,w);this.xr=re,this.getContext=function(){return w},this.getContextAttributes=function(){return w.getContextAttributes()},this.forceContextLoss=function(){const b=Q.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){const b=Q.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return B},this.setPixelRatio=function(b){b!==void 0&&(B=b,this.setSize(H,F,!1))},this.getSize=function(b){return b.set(H,F)},this.setSize=function(b,G,Z=!0){if(re.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}H=b,F=G,t.width=Math.floor(b*B),t.height=Math.floor(G*B),Z===!0&&(t.style.width=b+"px",t.style.height=G+"px"),this.setViewport(0,0,b,G)},this.getDrawingBufferSize=function(b){return b.set(H*B,F*B).floor()},this.setDrawingBufferSize=function(b,G,Z){H=b,F=G,B=Z,t.width=Math.floor(b*Z),t.height=Math.floor(G*Z),this.setViewport(0,0,b,G)},this.getCurrentViewport=function(b){return b.copy(L)},this.getViewport=function(b){return b.copy(he)},this.setViewport=function(b,G,Z,J){b.isVector4?he.set(b.x,b.y,b.z,b.w):he.set(b,G,Z,J),ne.viewport(L.copy(he).multiplyScalar(B).round())},this.getScissor=function(b){return b.copy(Le)},this.setScissor=function(b,G,Z,J){b.isVector4?Le.set(b.x,b.y,b.z,b.w):Le.set(b,G,Z,J),ne.scissor(U.copy(Le).multiplyScalar(B).round())},this.getScissorTest=function(){return He},this.setScissorTest=function(b){ne.setScissorTest(He=b)},this.setOpaqueSort=function(b){le=b},this.setTransparentSort=function(b){ce=b},this.getClearColor=function(b){return b.copy(Ne.getClearColor())},this.setClearColor=function(){Ne.setClearColor.apply(Ne,arguments)},this.getClearAlpha=function(){return Ne.getClearAlpha()},this.setClearAlpha=function(){Ne.setClearAlpha.apply(Ne,arguments)},this.clear=function(b=!0,G=!0,Z=!0){let J=0;if(b){let W=!1;if(D!==null){const ge=D.texture.format;W=ge===au||ge===ou||ge===su}if(W){const ge=D.texture.type,Te=ge===_i||ge===ar||ge===Bs||ge===Xr||ge===iu||ge===ru,Ce=Ne.getClearColor(),Pe=Ne.getClearAlpha(),Ge=Ce.r,$e=Ce.g,Fe=Ce.b;Te?(_[0]=Ge,_[1]=$e,_[2]=Fe,_[3]=Pe,w.clearBufferuiv(w.COLOR,0,_)):(g[0]=Ge,g[1]=$e,g[2]=Fe,g[3]=Pe,w.clearBufferiv(w.COLOR,0,g))}else J|=w.COLOR_BUFFER_BIT}G&&(J|=w.DEPTH_BUFFER_BIT),Z&&(J|=w.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),w.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",de,!1),t.removeEventListener("webglcontextrestored",Ae,!1),t.removeEventListener("webglcontextcreationerror",we,!1),Ne.dispose(),xe.dispose(),Ve.dispose(),q.dispose(),v.dispose(),k.dispose(),ee.dispose(),mt.dispose(),V.dispose(),ve.dispose(),re.dispose(),re.removeEventListener("sessionstart",fu),re.removeEventListener("sessionend",du),Bi.stop()};function de(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function Ae(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;const b=fe.autoReset,G=Ee.enabled,Z=Ee.autoUpdate,J=Ee.needsUpdate,W=Ee.type;be(),fe.autoReset=b,Ee.enabled=G,Ee.autoUpdate=Z,Ee.needsUpdate=J,Ee.type=W}function we(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function Ye(b){const G=b.target;G.removeEventListener("dispose",Ye),yt(G)}function yt(b){zt(b),q.remove(b)}function zt(b){const G=q.get(b).programs;G!==void 0&&(G.forEach(function(Z){ve.releaseProgram(Z)}),b.isShaderMaterial&&ve.releaseShaderCache(b))}this.renderBufferDirect=function(b,G,Z,J,W,ge){G===null&&(G=P);const Te=W.isMesh&&W.matrixWorld.determinant()<0,Ce=Pp(b,G,Z,J,W);ne.setMaterial(J,Te);let Pe=Z.index,Ge=1;if(J.wireframe===!0){if(Pe=ie.getWireframeAttribute(Z),Pe===void 0)return;Ge=2}const $e=Z.drawRange,Fe=Z.attributes.position;let nt=$e.start*Ge,ot=($e.start+$e.count)*Ge;ge!==null&&(nt=Math.max(nt,ge.start*Ge),ot=Math.min(ot,(ge.start+ge.count)*Ge)),Pe!==null?(nt=Math.max(nt,0),ot=Math.min(ot,Pe.count)):Fe!=null&&(nt=Math.max(nt,0),ot=Math.min(ot,Fe.count));const Rt=ot-nt;if(Rt<0||Rt===1/0)return;mt.setup(W,J,Ce,Z,Pe);let St,rt=Se;if(Pe!==null&&(St=Y.get(Pe),rt=Ze,rt.setIndex(St)),W.isMesh)J.wireframe===!0?(ne.setLineWidth(J.wireframeLinewidth*X()),rt.setMode(w.LINES)):rt.setMode(w.TRIANGLES);else if(W.isLine){let Oe=J.linewidth;Oe===void 0&&(Oe=1),ne.setLineWidth(Oe*X()),W.isLineSegments?rt.setMode(w.LINES):W.isLineLoop?rt.setMode(w.LINE_LOOP):rt.setMode(w.LINE_STRIP)}else W.isPoints?rt.setMode(w.POINTS):W.isSprite&&rt.setMode(w.TRIANGLES);if(W.isBatchedMesh)if(W._multiDrawInstances!==null)rt.renderMultiDrawInstances(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount,W._multiDrawInstances);else if(Q.get("WEBGL_multi_draw"))rt.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{const Oe=W._multiDrawStarts,Ot=W._multiDrawCounts,at=W._multiDrawCount,Un=Pe?Y.get(Pe).bytesPerElement:1,fr=q.get(J).currentProgram.getUniforms();for(let cn=0;cn<at;cn++)fr.setValue(w,"_gl_DrawID",cn),rt.render(Oe[cn]/Un,Ot[cn])}else if(W.isInstancedMesh)rt.renderInstances(nt,Rt,W.count);else if(Z.isInstancedBufferGeometry){const Oe=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Ot=Math.min(Z.instanceCount,Oe);rt.renderInstances(nt,Rt,Ot)}else rt.render(nt,Rt)};function ct(b,G,Z){b.transparent===!0&&b.side===dn&&b.forceSinglePass===!1?(b.side=ln,b.needsUpdate=!0,Ys(b,G,Z),b.side=Oi,b.needsUpdate=!0,Ys(b,G,Z),b.side=dn):Ys(b,G,Z)}this.compile=function(b,G,Z=null){Z===null&&(Z=b),d=Ve.get(Z),d.init(G),M.push(d),Z.traverseVisible(function(W){W.isLight&&W.layers.test(G.layers)&&(d.pushLight(W),W.castShadow&&d.pushShadow(W))}),b!==Z&&b.traverseVisible(function(W){W.isLight&&W.layers.test(G.layers)&&(d.pushLight(W),W.castShadow&&d.pushShadow(W))}),d.setupLights();const J=new Set;return b.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;const ge=W.material;if(ge)if(Array.isArray(ge))for(let Te=0;Te<ge.length;Te++){const Ce=ge[Te];ct(Ce,Z,W),J.add(Ce)}else ct(ge,Z,W),J.add(ge)}),M.pop(),d=null,J},this.compileAsync=function(b,G,Z=null){const J=this.compile(b,G,Z);return new Promise(W=>{function ge(){if(J.forEach(function(Te){q.get(Te).currentProgram.isReady()&&J.delete(Te)}),J.size===0){W(b);return}setTimeout(ge,10)}Q.get("KHR_parallel_shader_compile")!==null?ge():setTimeout(ge,10)})};let Dn=null;function ni(b){Dn&&Dn(b)}function fu(){Bi.stop()}function du(){Bi.start()}const Bi=new Ep;Bi.setAnimationLoop(ni),typeof self!="undefined"&&Bi.setContext(self),this.setAnimationLoop=function(b){Dn=b,re.setAnimationLoop(b),b===null?Bi.stop():Bi.start()},re.addEventListener("sessionstart",fu),re.addEventListener("sessionend",du),this.render=function(b,G){if(G!==void 0&&G.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),re.enabled===!0&&re.isPresenting===!0&&(re.cameraAutoUpdate===!0&&re.updateCamera(G),G=re.getCamera()),b.isScene===!0&&b.onBeforeRender(y,b,G,D),d=Ve.get(b,M.length),d.init(G),M.push(d),_e.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),te.setFromProjectionMatrix(_e),ae=this.localClippingEnabled,j=pe.init(this.clippingPlanes,ae),p=xe.get(b,S.length),p.init(),S.push(p),re.enabled===!0&&re.isPresenting===!0){const ge=y.xr.getDepthSensingMesh();ge!==null&&wa(ge,G,-1/0,y.sortObjects)}wa(b,G,0,y.sortObjects),p.finish(),y.sortObjects===!0&&p.sort(le,ce),O=re.enabled===!1||re.isPresenting===!1||re.hasDepthSensing()===!1,O&&Ne.addToRenderList(p,b),this.info.render.frame++,j===!0&&pe.beginShadows();const Z=d.state.shadowsArray;Ee.render(Z,b,G),j===!0&&pe.endShadows(),this.info.autoReset===!0&&this.info.reset();const J=p.opaque,W=p.transmissive;if(d.setupLights(),G.isArrayCamera){const ge=G.cameras;if(W.length>0)for(let Te=0,Ce=ge.length;Te<Ce;Te++){const Pe=ge[Te];pu(J,W,b,Pe)}O&&Ne.render(b);for(let Te=0,Ce=ge.length;Te<Ce;Te++){const Pe=ge[Te];hu(p,b,Pe,Pe.viewport)}}else W.length>0&&pu(J,W,b,G),O&&Ne.render(b),hu(p,b,G);D!==null&&C===0&&(T.updateMultisampleRenderTarget(D),T.updateRenderTargetMipmap(D)),b.isScene===!0&&b.onAfterRender(y,b,G),mt.resetDefaultState(),E=-1,x=null,M.pop(),M.length>0?(d=M[M.length-1],j===!0&&pe.setGlobalState(y.clippingPlanes,d.state.camera)):d=null,S.pop(),S.length>0?p=S[S.length-1]:p=null};function wa(b,G,Z,J){if(b.visible===!1)return;if(b.layers.test(G.layers)){if(b.isGroup)Z=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(G);else if(b.isLight)d.pushLight(b),b.castShadow&&d.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||te.intersectsSprite(b)){J&&Be.setFromMatrixPosition(b.matrixWorld).applyMatrix4(_e);const Te=ee.update(b),Ce=b.material;Ce.visible&&p.push(b,Te,Ce,Z,Be.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||te.intersectsObject(b))){const Te=ee.update(b),Ce=b.material;if(J&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Be.copy(b.boundingSphere.center)):(Te.boundingSphere===null&&Te.computeBoundingSphere(),Be.copy(Te.boundingSphere.center)),Be.applyMatrix4(b.matrixWorld).applyMatrix4(_e)),Array.isArray(Ce)){const Pe=Te.groups;for(let Ge=0,$e=Pe.length;Ge<$e;Ge++){const Fe=Pe[Ge],nt=Ce[Fe.materialIndex];nt&&nt.visible&&p.push(b,Te,nt,Z,Be.z,Fe)}}else Ce.visible&&p.push(b,Te,Ce,Z,Be.z,null)}}const ge=b.children;for(let Te=0,Ce=ge.length;Te<Ce;Te++)wa(ge[Te],G,Z,J)}function hu(b,G,Z,J){const W=b.opaque,ge=b.transmissive,Te=b.transparent;d.setupLightsView(Z),j===!0&&pe.setGlobalState(y.clippingPlanes,Z),J&&ne.viewport(L.copy(J)),W.length>0&&qs(W,G,Z),ge.length>0&&qs(ge,G,Z),Te.length>0&&qs(Te,G,Z),ne.buffers.depth.setTest(!0),ne.buffers.depth.setMask(!0),ne.buffers.color.setMask(!0),ne.setPolygonOffset(!1)}function pu(b,G,Z,J){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[J.id]===void 0&&(d.state.transmissionRenderTarget[J.id]=new lr(1,1,{generateMipmaps:!0,type:Q.has("EXT_color_buffer_half_float")||Q.has("EXT_color_buffer_float")?Hs:_i,minFilter:ir,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:st.workingColorSpace}));const ge=d.state.transmissionRenderTarget[J.id],Te=J.viewport||L;ge.setSize(Te.z*y.transmissionResolutionScale,Te.w*y.transmissionResolutionScale);const Ce=y.getRenderTarget();y.setRenderTarget(ge),y.getClearColor(z),$=y.getClearAlpha(),$<1&&y.setClearColor(16777215,.5),y.clear(),O&&Ne.render(Z);const Pe=y.toneMapping;y.toneMapping=Ni;const Ge=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),d.setupLightsView(J),j===!0&&pe.setGlobalState(y.clippingPlanes,J),qs(b,Z,J),T.updateMultisampleRenderTarget(ge),T.updateRenderTargetMipmap(ge),Q.has("WEBGL_multisampled_render_to_texture")===!1){let $e=!1;for(let Fe=0,nt=G.length;Fe<nt;Fe++){const ot=G[Fe],Rt=ot.object,St=ot.geometry,rt=ot.material,Oe=ot.group;if(rt.side===dn&&Rt.layers.test(J.layers)){const Ot=rt.side;rt.side=ln,rt.needsUpdate=!0,mu(Rt,Z,J,St,rt,Oe),rt.side=Ot,rt.needsUpdate=!0,$e=!0}}$e===!0&&(T.updateMultisampleRenderTarget(ge),T.updateRenderTargetMipmap(ge))}y.setRenderTarget(Ce),y.setClearColor(z,$),Ge!==void 0&&(J.viewport=Ge),y.toneMapping=Pe}function qs(b,G,Z){const J=G.isScene===!0?G.overrideMaterial:null;for(let W=0,ge=b.length;W<ge;W++){const Te=b[W],Ce=Te.object,Pe=Te.geometry,Ge=J===null?Te.material:J,$e=Te.group;Ce.layers.test(Z.layers)&&mu(Ce,G,Z,Pe,Ge,$e)}}function mu(b,G,Z,J,W,ge){b.onBeforeRender(y,G,Z,J,W,ge),b.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),W.onBeforeRender(y,G,Z,J,b,ge),W.transparent===!0&&W.side===dn&&W.forceSinglePass===!1?(W.side=ln,W.needsUpdate=!0,y.renderBufferDirect(Z,G,J,W,b,ge),W.side=Oi,W.needsUpdate=!0,y.renderBufferDirect(Z,G,J,W,b,ge),W.side=dn):y.renderBufferDirect(Z,G,J,W,b,ge),b.onAfterRender(y,G,Z,J,W,ge)}function Ys(b,G,Z){G.isScene!==!0&&(G=P);const J=q.get(b),W=d.state.lights,ge=d.state.shadowsArray,Te=W.state.version,Ce=ve.getParameters(b,W.state,ge,G,Z),Pe=ve.getProgramCacheKey(Ce);let Ge=J.programs;J.environment=b.isMeshStandardMaterial?G.environment:null,J.fog=G.fog,J.envMap=(b.isMeshStandardMaterial?k:v).get(b.envMap||J.environment),J.envMapRotation=J.environment!==null&&b.envMap===null?G.environmentRotation:b.envMapRotation,Ge===void 0&&(b.addEventListener("dispose",Ye),Ge=new Map,J.programs=Ge);let $e=Ge.get(Pe);if($e!==void 0){if(J.currentProgram===$e&&J.lightsStateVersion===Te)return _u(b,Ce),$e}else Ce.uniforms=ve.getUniforms(b),b.onBeforeCompile(Ce,y),$e=ve.acquireProgram(Ce,Pe),Ge.set(Pe,$e),J.uniforms=Ce.uniforms;const Fe=J.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Fe.clippingPlanes=pe.uniform),_u(b,Ce),J.needsLights=Dp(b),J.lightsStateVersion=Te,J.needsLights&&(Fe.ambientLightColor.value=W.state.ambient,Fe.lightProbe.value=W.state.probe,Fe.directionalLights.value=W.state.directional,Fe.directionalLightShadows.value=W.state.directionalShadow,Fe.spotLights.value=W.state.spot,Fe.spotLightShadows.value=W.state.spotShadow,Fe.rectAreaLights.value=W.state.rectArea,Fe.ltc_1.value=W.state.rectAreaLTC1,Fe.ltc_2.value=W.state.rectAreaLTC2,Fe.pointLights.value=W.state.point,Fe.pointLightShadows.value=W.state.pointShadow,Fe.hemisphereLights.value=W.state.hemi,Fe.directionalShadowMap.value=W.state.directionalShadowMap,Fe.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Fe.spotShadowMap.value=W.state.spotShadowMap,Fe.spotLightMatrix.value=W.state.spotLightMatrix,Fe.spotLightMap.value=W.state.spotLightMap,Fe.pointShadowMap.value=W.state.pointShadowMap,Fe.pointShadowMatrix.value=W.state.pointShadowMatrix),J.currentProgram=$e,J.uniformsList=null,$e}function gu(b){if(b.uniformsList===null){const G=b.currentProgram.getUniforms();b.uniformsList=Oo.seqWithValue(G.seq,b.uniforms)}return b.uniformsList}function _u(b,G){const Z=q.get(b);Z.outputColorSpace=G.outputColorSpace,Z.batching=G.batching,Z.batchingColor=G.batchingColor,Z.instancing=G.instancing,Z.instancingColor=G.instancingColor,Z.instancingMorph=G.instancingMorph,Z.skinning=G.skinning,Z.morphTargets=G.morphTargets,Z.morphNormals=G.morphNormals,Z.morphColors=G.morphColors,Z.morphTargetsCount=G.morphTargetsCount,Z.numClippingPlanes=G.numClippingPlanes,Z.numIntersection=G.numClipIntersection,Z.vertexAlphas=G.vertexAlphas,Z.vertexTangents=G.vertexTangents,Z.toneMapping=G.toneMapping}function Pp(b,G,Z,J,W){G.isScene!==!0&&(G=P),T.resetTextureUnits();const ge=G.fog,Te=J.isMeshStandardMaterial?G.environment:null,Ce=D===null?y.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:Yr,Pe=(J.isMeshStandardMaterial?k:v).get(J.envMap||Te),Ge=J.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,$e=!!Z.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),Fe=!!Z.morphAttributes.position,nt=!!Z.morphAttributes.normal,ot=!!Z.morphAttributes.color;let Rt=Ni;J.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(Rt=y.toneMapping);const St=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,rt=St!==void 0?St.length:0,Oe=q.get(J),Ot=d.state.lights;if(j===!0&&(ae===!0||b!==x)){const $t=b===x&&J.id===E;pe.setState(J,b,$t)}let at=!1;J.version===Oe.__version?(Oe.needsLights&&Oe.lightsStateVersion!==Ot.state.version||Oe.outputColorSpace!==Ce||W.isBatchedMesh&&Oe.batching===!1||!W.isBatchedMesh&&Oe.batching===!0||W.isBatchedMesh&&Oe.batchingColor===!0&&W.colorTexture===null||W.isBatchedMesh&&Oe.batchingColor===!1&&W.colorTexture!==null||W.isInstancedMesh&&Oe.instancing===!1||!W.isInstancedMesh&&Oe.instancing===!0||W.isSkinnedMesh&&Oe.skinning===!1||!W.isSkinnedMesh&&Oe.skinning===!0||W.isInstancedMesh&&Oe.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Oe.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Oe.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Oe.instancingMorph===!1&&W.morphTexture!==null||Oe.envMap!==Pe||J.fog===!0&&Oe.fog!==ge||Oe.numClippingPlanes!==void 0&&(Oe.numClippingPlanes!==pe.numPlanes||Oe.numIntersection!==pe.numIntersection)||Oe.vertexAlphas!==Ge||Oe.vertexTangents!==$e||Oe.morphTargets!==Fe||Oe.morphNormals!==nt||Oe.morphColors!==ot||Oe.toneMapping!==Rt||Oe.morphTargetsCount!==rt)&&(at=!0):(at=!0,Oe.__version=J.version);let Un=Oe.currentProgram;at===!0&&(Un=Ys(J,G,W));let fr=!1,cn=!1,rs=!1;const _t=Un.getUniforms(),_n=Oe.uniforms;if(ne.useProgram(Un.program)&&(fr=!0,cn=!0,rs=!0),J.id!==E&&(E=J.id,cn=!0),fr||x!==b){ne.buffers.depth.getReversed()?(se.copy(b.projectionMatrix),N0(se),F0(se),_t.setValue(w,"projectionMatrix",se)):_t.setValue(w,"projectionMatrix",b.projectionMatrix),_t.setValue(w,"viewMatrix",b.matrixWorldInverse);const tn=_t.map.cameraPosition;tn!==void 0&&tn.setValue(w,Ue.setFromMatrixPosition(b.matrixWorld)),ue.logarithmicDepthBuffer&&_t.setValue(w,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&_t.setValue(w,"isOrthographic",b.isOrthographicCamera===!0),x!==b&&(x=b,cn=!0,rs=!0)}if(W.isSkinnedMesh){_t.setOptional(w,W,"bindMatrix"),_t.setOptional(w,W,"bindMatrixInverse");const $t=W.skeleton;$t&&($t.boneTexture===null&&$t.computeBoneTexture(),_t.setValue(w,"boneTexture",$t.boneTexture,T))}W.isBatchedMesh&&(_t.setOptional(w,W,"batchingTexture"),_t.setValue(w,"batchingTexture",W._matricesTexture,T),_t.setOptional(w,W,"batchingIdTexture"),_t.setValue(w,"batchingIdTexture",W._indirectTexture,T),_t.setOptional(w,W,"batchingColorTexture"),W._colorsTexture!==null&&_t.setValue(w,"batchingColorTexture",W._colorsTexture,T));const vn=Z.morphAttributes;if((vn.position!==void 0||vn.normal!==void 0||vn.color!==void 0)&&Ie.update(W,Z,Un),(cn||Oe.receiveShadow!==W.receiveShadow)&&(Oe.receiveShadow=W.receiveShadow,_t.setValue(w,"receiveShadow",W.receiveShadow)),J.isMeshGouraudMaterial&&J.envMap!==null&&(_n.envMap.value=Pe,_n.flipEnvMap.value=Pe.isCubeTexture&&Pe.isRenderTargetTexture===!1?-1:1),J.isMeshStandardMaterial&&J.envMap===null&&G.environment!==null&&(_n.envMapIntensity.value=G.environmentIntensity),cn&&(_t.setValue(w,"toneMappingExposure",y.toneMappingExposure),Oe.needsLights&&Lp(_n,rs),ge&&J.fog===!0&&me.refreshFogUniforms(_n,ge),me.refreshMaterialUniforms(_n,J,B,F,d.state.transmissionRenderTarget[b.id]),Oo.upload(w,gu(Oe),_n,T)),J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(Oo.upload(w,gu(Oe),_n,T),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&_t.setValue(w,"center",W.center),_t.setValue(w,"modelViewMatrix",W.modelViewMatrix),_t.setValue(w,"normalMatrix",W.normalMatrix),_t.setValue(w,"modelMatrix",W.matrixWorld),J.isShaderMaterial||J.isRawShaderMaterial){const $t=J.uniformsGroups;for(let tn=0,Aa=$t.length;tn<Aa;tn++){const ki=$t[tn];V.update(ki,Un),V.bind(ki,Un)}}return Un}function Lp(b,G){b.ambientLightColor.needsUpdate=G,b.lightProbe.needsUpdate=G,b.directionalLights.needsUpdate=G,b.directionalLightShadows.needsUpdate=G,b.pointLights.needsUpdate=G,b.pointLightShadows.needsUpdate=G,b.spotLights.needsUpdate=G,b.spotLightShadows.needsUpdate=G,b.rectAreaLights.needsUpdate=G,b.hemisphereLights.needsUpdate=G}function Dp(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(b,G,Z){q.get(b.texture).__webglTexture=G,q.get(b.depthTexture).__webglTexture=Z;const J=q.get(b);J.__hasExternalTextures=!0,J.__autoAllocateDepthBuffer=Z===void 0,J.__autoAllocateDepthBuffer||Q.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),J.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(b,G){const Z=q.get(b);Z.__webglFramebuffer=G,Z.__useDefaultFramebuffer=G===void 0};const Up=w.createFramebuffer();this.setRenderTarget=function(b,G=0,Z=0){D=b,A=G,C=Z;let J=!0,W=null,ge=!1,Te=!1;if(b){const Pe=q.get(b);if(Pe.__useDefaultFramebuffer!==void 0)ne.bindFramebuffer(w.FRAMEBUFFER,null),J=!1;else if(Pe.__webglFramebuffer===void 0)T.setupRenderTarget(b);else if(Pe.__hasExternalTextures)T.rebindTextures(b,q.get(b.texture).__webglTexture,q.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){const Fe=b.depthTexture;if(Pe.__boundDepthTexture!==Fe){if(Fe!==null&&q.has(Fe)&&(b.width!==Fe.image.width||b.height!==Fe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");T.setupDepthRenderbuffer(b)}}const Ge=b.texture;(Ge.isData3DTexture||Ge.isDataArrayTexture||Ge.isCompressedArrayTexture)&&(Te=!0);const $e=q.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray($e[G])?W=$e[G][Z]:W=$e[G],ge=!0):b.samples>0&&T.useMultisampledRTT(b)===!1?W=q.get(b).__webglMultisampledFramebuffer:Array.isArray($e)?W=$e[Z]:W=$e,L.copy(b.viewport),U.copy(b.scissor),I=b.scissorTest}else L.copy(he).multiplyScalar(B).floor(),U.copy(Le).multiplyScalar(B).floor(),I=He;if(Z!==0&&(W=Up),ne.bindFramebuffer(w.FRAMEBUFFER,W)&&J&&ne.drawBuffers(b,W),ne.viewport(L),ne.scissor(U),ne.setScissorTest(I),ge){const Pe=q.get(b.texture);w.framebufferTexture2D(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_CUBE_MAP_POSITIVE_X+G,Pe.__webglTexture,Z)}else if(Te){const Pe=q.get(b.texture),Ge=G;w.framebufferTextureLayer(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0,Pe.__webglTexture,Z,Ge)}else if(b!==null&&Z!==0){const Pe=q.get(b.texture);w.framebufferTexture2D(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_2D,Pe.__webglTexture,Z)}E=-1},this.readRenderTargetPixels=function(b,G,Z,J,W,ge,Te){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ce=q.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Te!==void 0&&(Ce=Ce[Te]),Ce){ne.bindFramebuffer(w.FRAMEBUFFER,Ce);try{const Pe=b.texture,Ge=Pe.format,$e=Pe.type;if(!ue.textureFormatReadable(Ge)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ue.textureTypeReadable($e)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=b.width-J&&Z>=0&&Z<=b.height-W&&w.readPixels(G,Z,J,W,Xe.convert(Ge),Xe.convert($e),ge)}finally{const Pe=D!==null?q.get(D).__webglFramebuffer:null;ne.bindFramebuffer(w.FRAMEBUFFER,Pe)}}},this.readRenderTargetPixelsAsync=async function(b,G,Z,J,W,ge,Te){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ce=q.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Te!==void 0&&(Ce=Ce[Te]),Ce){const Pe=b.texture,Ge=Pe.format,$e=Pe.type;if(!ue.textureFormatReadable(Ge))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ue.textureTypeReadable($e))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(G>=0&&G<=b.width-J&&Z>=0&&Z<=b.height-W){ne.bindFramebuffer(w.FRAMEBUFFER,Ce);const Fe=w.createBuffer();w.bindBuffer(w.PIXEL_PACK_BUFFER,Fe),w.bufferData(w.PIXEL_PACK_BUFFER,ge.byteLength,w.STREAM_READ),w.readPixels(G,Z,J,W,Xe.convert(Ge),Xe.convert($e),0);const nt=D!==null?q.get(D).__webglFramebuffer:null;ne.bindFramebuffer(w.FRAMEBUFFER,nt);const ot=w.fenceSync(w.SYNC_GPU_COMMANDS_COMPLETE,0);return w.flush(),await I0(w,ot,4),w.bindBuffer(w.PIXEL_PACK_BUFFER,Fe),w.getBufferSubData(w.PIXEL_PACK_BUFFER,0,ge),w.deleteBuffer(Fe),w.deleteSync(ot),ge}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(b,G=null,Z=0){b.isTexture!==!0&&(Pr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),G=arguments[0]||null,b=arguments[1]);const J=Math.pow(2,-Z),W=Math.floor(b.image.width*J),ge=Math.floor(b.image.height*J),Te=G!==null?G.x:0,Ce=G!==null?G.y:0;T.setTexture2D(b,0),w.copyTexSubImage2D(w.TEXTURE_2D,Z,0,0,Te,Ce,W,ge),ne.unbindTexture()};const Ip=w.createFramebuffer(),Np=w.createFramebuffer();this.copyTextureToTexture=function(b,G,Z=null,J=null,W=0,ge=null){b.isTexture!==!0&&(Pr("WebGLRenderer: copyTextureToTexture function signature has changed."),J=arguments[0]||null,b=arguments[1],G=arguments[2],ge=arguments[3]||0,Z=null),ge===null&&(W!==0?(Pr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ge=W,W=0):ge=0);let Te,Ce,Pe,Ge,$e,Fe,nt,ot,Rt;const St=b.isCompressedTexture?b.mipmaps[ge]:b.image;if(Z!==null)Te=Z.max.x-Z.min.x,Ce=Z.max.y-Z.min.y,Pe=Z.isBox3?Z.max.z-Z.min.z:1,Ge=Z.min.x,$e=Z.min.y,Fe=Z.isBox3?Z.min.z:0;else{const vn=Math.pow(2,-W);Te=Math.floor(St.width*vn),Ce=Math.floor(St.height*vn),b.isDataArrayTexture?Pe=St.depth:b.isData3DTexture?Pe=Math.floor(St.depth*vn):Pe=1,Ge=0,$e=0,Fe=0}J!==null?(nt=J.x,ot=J.y,Rt=J.z):(nt=0,ot=0,Rt=0);const rt=Xe.convert(G.format),Oe=Xe.convert(G.type);let Ot;G.isData3DTexture?(T.setTexture3D(G,0),Ot=w.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(T.setTexture2DArray(G,0),Ot=w.TEXTURE_2D_ARRAY):(T.setTexture2D(G,0),Ot=w.TEXTURE_2D),w.pixelStorei(w.UNPACK_FLIP_Y_WEBGL,G.flipY),w.pixelStorei(w.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),w.pixelStorei(w.UNPACK_ALIGNMENT,G.unpackAlignment);const at=w.getParameter(w.UNPACK_ROW_LENGTH),Un=w.getParameter(w.UNPACK_IMAGE_HEIGHT),fr=w.getParameter(w.UNPACK_SKIP_PIXELS),cn=w.getParameter(w.UNPACK_SKIP_ROWS),rs=w.getParameter(w.UNPACK_SKIP_IMAGES);w.pixelStorei(w.UNPACK_ROW_LENGTH,St.width),w.pixelStorei(w.UNPACK_IMAGE_HEIGHT,St.height),w.pixelStorei(w.UNPACK_SKIP_PIXELS,Ge),w.pixelStorei(w.UNPACK_SKIP_ROWS,$e),w.pixelStorei(w.UNPACK_SKIP_IMAGES,Fe);const _t=b.isDataArrayTexture||b.isData3DTexture,_n=G.isDataArrayTexture||G.isData3DTexture;if(b.isDepthTexture){const vn=q.get(b),$t=q.get(G),tn=q.get(vn.__renderTarget),Aa=q.get($t.__renderTarget);ne.bindFramebuffer(w.READ_FRAMEBUFFER,tn.__webglFramebuffer),ne.bindFramebuffer(w.DRAW_FRAMEBUFFER,Aa.__webglFramebuffer);for(let ki=0;ki<Pe;ki++)_t&&(w.framebufferTextureLayer(w.READ_FRAMEBUFFER,w.COLOR_ATTACHMENT0,q.get(b).__webglTexture,W,Fe+ki),w.framebufferTextureLayer(w.DRAW_FRAMEBUFFER,w.COLOR_ATTACHMENT0,q.get(G).__webglTexture,ge,Rt+ki)),w.blitFramebuffer(Ge,$e,Te,Ce,nt,ot,Te,Ce,w.DEPTH_BUFFER_BIT,w.NEAREST);ne.bindFramebuffer(w.READ_FRAMEBUFFER,null),ne.bindFramebuffer(w.DRAW_FRAMEBUFFER,null)}else if(W!==0||b.isRenderTargetTexture||q.has(b)){const vn=q.get(b),$t=q.get(G);ne.bindFramebuffer(w.READ_FRAMEBUFFER,Ip),ne.bindFramebuffer(w.DRAW_FRAMEBUFFER,Np);for(let tn=0;tn<Pe;tn++)_t?w.framebufferTextureLayer(w.READ_FRAMEBUFFER,w.COLOR_ATTACHMENT0,vn.__webglTexture,W,Fe+tn):w.framebufferTexture2D(w.READ_FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_2D,vn.__webglTexture,W),_n?w.framebufferTextureLayer(w.DRAW_FRAMEBUFFER,w.COLOR_ATTACHMENT0,$t.__webglTexture,ge,Rt+tn):w.framebufferTexture2D(w.DRAW_FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_2D,$t.__webglTexture,ge),W!==0?w.blitFramebuffer(Ge,$e,Te,Ce,nt,ot,Te,Ce,w.COLOR_BUFFER_BIT,w.NEAREST):_n?w.copyTexSubImage3D(Ot,ge,nt,ot,Rt+tn,Ge,$e,Te,Ce):w.copyTexSubImage2D(Ot,ge,nt,ot,Ge,$e,Te,Ce);ne.bindFramebuffer(w.READ_FRAMEBUFFER,null),ne.bindFramebuffer(w.DRAW_FRAMEBUFFER,null)}else _n?b.isDataTexture||b.isData3DTexture?w.texSubImage3D(Ot,ge,nt,ot,Rt,Te,Ce,Pe,rt,Oe,St.data):G.isCompressedArrayTexture?w.compressedTexSubImage3D(Ot,ge,nt,ot,Rt,Te,Ce,Pe,rt,St.data):w.texSubImage3D(Ot,ge,nt,ot,Rt,Te,Ce,Pe,rt,Oe,St):b.isDataTexture?w.texSubImage2D(w.TEXTURE_2D,ge,nt,ot,Te,Ce,rt,Oe,St.data):b.isCompressedTexture?w.compressedTexSubImage2D(w.TEXTURE_2D,ge,nt,ot,St.width,St.height,rt,St.data):w.texSubImage2D(w.TEXTURE_2D,ge,nt,ot,Te,Ce,rt,Oe,St);w.pixelStorei(w.UNPACK_ROW_LENGTH,at),w.pixelStorei(w.UNPACK_IMAGE_HEIGHT,Un),w.pixelStorei(w.UNPACK_SKIP_PIXELS,fr),w.pixelStorei(w.UNPACK_SKIP_ROWS,cn),w.pixelStorei(w.UNPACK_SKIP_IMAGES,rs),ge===0&&G.generateMipmaps&&w.generateMipmap(Ot),ne.unbindTexture()},this.copyTextureToTexture3D=function(b,G,Z=null,J=null,W=0){return b.isTexture!==!0&&(Pr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Z=arguments[0]||null,J=arguments[1]||null,b=arguments[2],G=arguments[3],W=arguments[4]||0),Pr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(b,G,Z,J,W)},this.initRenderTarget=function(b){q.get(b).__webglFramebuffer===void 0&&T.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?T.setTextureCube(b,0):b.isData3DTexture?T.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?T.setTexture2DArray(b,0):T.setTexture2D(b,0),ne.unbindTexture()},this.resetState=function(){A=0,C=0,D=null,ne.reset(),mt.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return mi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=st._getDrawingBufferColorSpace(e),t.unpackColorSpace=st._getUnpackColorSpace()}}const tb=`attribute vec3 position;\r
attribute vec2 uv;\r
varying vec2 vUv;\r
\r
void main() {\r
  vUv = uv;\r
  gl_Position = vec4(position.xy, 0.0, 1.0);\r
}\r
`,nb=`precision mediump float;\r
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
`;function ib(n){const e=new eb({antialias:!0,alpha:!1,powerPreference:"high-performance"});e.setPixelRatio(Math.min(window.devicePixelRatio||1,1.75)),e.autoClear=!1,e.domElement.style.width="100%",e.domElement.style.height="100%",e.domElement.style.display="block",n.appendChild(e.domElement);const t=new Uf,i=new yn(42,1,.1,100);i.position.set(0,0,9.4),i.lookAt(0,0,0);const r=new Uf,s=new Sp(-1,1,1,-1,0,1),o=new Rn({vertexShader:tb,fragmentShader:nb,uniforms:{uTime:{value:0},uColorA:{value:new Qe("#040718")},uColorB:{value:new Qe("#1c2d68")}},depthTest:!1,depthWrite:!1}),a=new cr(2,2),l=new jt(a,o);r.add(l);const c=new _x,u=[];let f=0;function h(){const _=n.clientWidth||window.innerWidth,g=n.clientHeight||window.innerHeight;e.setSize(_,g,!1),i.aspect=_/Math.max(1,g),i.updateProjectionMatrix()}window.addEventListener("resize",h),h();function m(){f=requestAnimationFrame(m);const _=c.getDelta(),g=c.elapsedTime;o.uniforms.uTime.value=g;for(const p of u)p(_,g);e.clear(),e.render(r,s),e.clearDepth(),e.render(t,i)}return m(),{renderer:e,scene:t,camera:i,backgroundMaterial:o,onFrame(_){u.push(_)},dispose(){cancelAnimationFrame(f),window.removeEventListener("resize",h),a.dispose(),o.dispose(),e.dispose(),e.domElement.parentElement===n&&n.removeChild(e.domElement)}}}const rb=`attribute vec3 position;\r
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
`,sb=`precision mediump float;\r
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
`;function ob(n){return new Rn({vertexShader:rb,fragmentShader:sb,uniforms:{uTime:{value:0},uSpeed:{value:At.shaders.flowSpeed},uColor:{value:n.clone()}},transparent:!0,depthWrite:!1,blending:Jo})}function ab(n,e){n.uniforms.uTime.value=e}const lb=`attribute vec3 position;\r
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
`,cb=`precision mediump float;\r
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
`;function ub(){const e=new Uint8Array(16384);for(let i=0;i<64;i+=1)for(let r=0;r<64;r+=1){const s=Math.sin(r*12.9898+i*78.233)*43758.5453,o=Math.floor((.5+.5*Math.sin(s))*255),a=(i*64+r)*4;e[a]=o,e[a+1]=o,e[a+2]=o,e[a+3]=255}const t=new ax(e,64,64,Tn);return t.wrapS=Os,t.wrapT=Os,t.minFilter=bn,t.magFilter=bn,t.needsUpdate=!0,t}function fb(n,e){return new Rn({vertexShader:lb,fragmentShader:cb,uniforms:{uTime:{value:0},uHover:{value:0},uSelected:{value:0},uTint:{value:n.clone()},uNoise:{value:e}},transparent:!0,side:dn,depthWrite:!1})}function db(n,e,t){n.uniforms.uHover.value=e?1:0,n.uniforms.uSelected.value=t?1:0}function hb(n,e){n.uniforms.uTime.value=e}const md={dawn:"#ffd98a",tide:"#7fe8e0",shade:"#b79cff"},pb={player:"#8ee8ff",ai:"#ff9ec7"};class mb{constructor(e,t){lt(this,"scene");lt(this,"camera");lt(this,"root",new Ur);lt(this,"cellMeshes",[]);lt(this,"starVisuals",new Map);lt(this,"noise",ub());lt(this,"cardGeometry",new cr(1,1));lt(this,"pipGeometry",new cu(1,8,6));lt(this,"borderGeometry",new hx(new cr(1,1)));lt(this,"cellMaterial",new Dr({color:"#101a3a",transparent:!0,opacity:.68,side:dn}));lt(this,"sealedMaterial",new Dr({color:"#3a1f4d",transparent:!0,opacity:.82,side:dn}));lt(this,"borderMaterial",new Mp({color:"#46639c",transparent:!0,opacity:.7}));lt(this,"flowMaterial",ob(new Qe("#8fe9ff")));lt(this,"lineMesh",null);lt(this,"size",0);lt(this,"cell",1.2);lt(this,"signature","");lt(this,"hoverUid",null);lt(this,"selectedUid",null);lt(this,"hoverState",null);this.scene=e,this.camera=t,e.add(this.root)}worldOf(e,t){const i=(this.size-1)/2;return new K((t-i)*this.cell,(i-e)*this.cell,0)}clearGroup(){this.cellMeshes.forEach(e=>{e.material.dispose()}),this.root.clear(),this.cellMeshes.length=0,this.starVisuals.forEach(e=>e.material.dispose()),this.starVisuals.clear(),this.lineMesh!==null&&(this.lineMesh.geometry.dispose(),this.lineMesh=null)}rebuild(e){this.clearGroup(),this.size=e,this.cell=e<=4?1.35:1.12,this.signature="";for(let t=0;t<e;t+=1)for(let i=0;i<e;i+=1){const r=this.worldOf(t,i),s=new jt(this.cardGeometry,this.cellMaterial.clone());s.scale.set(this.cell*.9,this.cell*.9,1),s.position.copy(r),s.userData.row=t,s.userData.col=i,this.root.add(s),this.cellMeshes.push(s);const o=new Bf(this.borderGeometry,this.borderMaterial);o.scale.set(this.cell*.9,this.cell*.9,1),o.position.copy(r),o.position.z+=.01,this.root.add(o)}}stateSignature(e){const t=[`s${e.size}`,`t${e.turn}`,`p${e.phase}`];for(let i=0;i<e.size;i+=1)for(let r=0;r<e.size;r+=1){const s=An(e,i,r);if(s===null)continue;const o=s.star;if(o===null)t.push(`${i}.${r}.e.${s.sealedUntilPlayerTurn}`);else{const a=Nr.map(l=>o.ports[l]?"1":"0").join("");t.push(`${i}.${r}.${o.uid}.${o.faction}.${o.hue}.${o.lum}.${a}`)}}return t.join("|")}createStarVisual(e){const t=new Ur;t.position.copy(this.worldOf(e.row,e.col));const i=new jt(this.cardGeometry,new Dr({color:pb[e.faction],transparent:!0,opacity:.28,side:dn,depthWrite:!1}));i.scale.set(this.cell*.86,this.cell*.86,1),i.position.z=-.02,t.add(i);const r=fb(new Qe(md[e.hue]),this.noise),s=new jt(this.cardGeometry,r);s.scale.set(this.cell*.78,this.cell*.78,1),t.add(s);const o=new Dr({color:md[e.hue]});for(const a of Nr){if(!e.ports[a])continue;const l=Zr[a],c=new jt(this.pipGeometry,o);c.scale.setScalar(this.cell*.045),c.position.set(l.col*this.cell*.36,-l.row*this.cell*.36,.05),t.add(c)}for(let a=0;a<e.lum;a+=1){const l=new jt(this.pipGeometry,o);l.scale.setScalar(this.cell*.035),l.position.set((a-(e.lum-1)/2)*this.cell*.13,-this.cell*.3,.06),t.add(l)}return this.root.add(t),{group:t,material:r}}rebuildLines(e){this.lineMesh!==null&&(this.lineMesh.geometry.dispose(),this.root.remove(this.lineMesh),this.lineMesh=null);const t=[],i=[],r=[];for(let o=0;o<e.size;o+=1)for(let a=0;a<e.size;a+=1){const l=Tt(e,o,a);if(l!==null)for(const c of Nr){const u=Ki(e,o,a,c);if(u===null||u.uid<=l.uid)continue;const f=this.worldOf(o,a),h=this.worldOf(u.row,u.col);t.push(f.x,f.y,.12,h.x,h.y,.12),i.push(0,1);const m=(o*7+a*13)%11/11;r.push(m,m)}}if(t.length===0)return;const s=new gn;s.setAttribute("position",new Wt(t,3)),s.setAttribute("aT",new Wt(i,1)),s.setAttribute("aSeed",new Wt(r,1)),this.lineMesh=new Bf(s,this.flowMaterial),this.root.add(this.lineMesh)}sync(e){e.size!==this.size&&this.rebuild(e.size);const t=this.stateSignature(e);if(t!==this.signature){this.signature=t,this.starVisuals.forEach(i=>{this.root.remove(i.group),i.material.dispose()}),this.starVisuals.clear();for(let i=0;i<e.size;i+=1)for(let r=0;r<e.size;r+=1){const s=An(e,i,r);if(s===null)continue;const o=this.cellMeshes[i*e.size+r];o!==void 0&&o.material.color.set(e.turn<s.sealedUntilPlayerTurn?"#63386e":"#101a3a"),s.star!==null&&this.starVisuals.set(s.star.uid,this.createStarVisual(s.star))}this.rebuildLines(e),this.applyHighlights()}}setHover(e,t){var i,r;if(this.hoverState===null){this.hoverUid=null,this.applyHighlights();return}this.hoverUid=(r=(i=Tt(this.hoverState,e,t))==null?void 0:i.uid)!=null?r:null,this.applyHighlights()}setSnapshot(e){this.hoverState=e}setSelected(e){this.selectedUid=e,this.applyHighlights()}getStarObject(e){var t,i;return(i=(t=this.starVisuals.get(e))==null?void 0:t.group)!=null?i:null}applyHighlights(){this.starVisuals.forEach((e,t)=>{db(e.material,t===this.hoverUid,t===this.selectedUid)})}pick(e,t,i){var f;const r=(e-i.left)/i.width*2-1,s=-((t-i.top)/i.height)*2+1,o=new vx;o.setFromCamera(new dt(r,s),this.camera);const a=o.intersectObjects(this.cellMeshes,!1);if(a.length===0)return null;const l=(f=a[0])==null?void 0:f.object;if(l===void 0)return null;const c=l.userData.row,u=l.userData.col;return typeof c!="number"||typeof u!="number"?null:{row:c,col:u}}update(e){this.starVisuals.forEach(t=>hb(t.material,e)),ab(this.flowMaterial,e)}dispose(){this.clearGroup(),this.cardGeometry.dispose(),this.pipGeometry.dispose(),this.borderGeometry.dispose(),this.cellMaterial.dispose(),this.sealedMaterial.dispose(),this.borderMaterial.dispose(),this.flowMaterial.dispose(),this.noise.dispose(),this.scene.remove(this.root)}}const gb=`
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
`,_b=`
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
`;class vb{constructor(e,t=At.particles.maxAlive){lt(this,"points");lt(this,"material");lt(this,"geometry");lt(this,"positions");lt(this,"velocities");lt(this,"births");lt(this,"seeds");lt(this,"cursor",0);this.positions=new Float32Array(t*3),this.velocities=new Float32Array(t*3),this.births=new Float32Array(t),this.seeds=new Float32Array(t);for(let i=0;i<t;i+=1)this.births[i]=-1e3;this.geometry=new gn,this.geometry.setAttribute("position",new rn(this.positions,3)),this.geometry.setAttribute("aVelocity",new rn(this.velocities,3)),this.geometry.setAttribute("aBirth",new rn(this.births,1)),this.geometry.setAttribute("aSeed",new rn(this.seeds,1)),this.material=new Rn({vertexShader:gb,fragmentShader:_b,uniforms:{uTime:{value:0},uLife:{value:At.particles.lifetimeMs/1e3},uColor:{value:new Qe("#9fe6ff")}},transparent:!0,depthWrite:!1,blending:Jo}),this.points=new dx(this.geometry,this.material),this.points.frustumCulled=!1,e.add(this.points)}burst(e,t,i,r,s){const o=Math.min(At.particles.burstPerPlace,this.births.length);for(let a=0;a<o;a+=1){const l=this.cursor%this.births.length;this.cursor+=1;const c=a/o*Math.PI*2+s*.7,u=.45+.75*(.5+.5*Math.sin(a*7.31+s)),f=l*3;this.positions[f]=e,this.positions[f+1]=t,this.positions[f+2]=i+.05,this.velocities[f]=Math.cos(c)*u,this.velocities[f+1]=Math.sin(c)*u,this.velocities[f+2]=.2*Math.sin(a*3.7),this.births[l]=s,this.seeds[l]=.5+.5*Math.sin(a*13.17)}this.material.uniforms.uColor.value=r.clone(),this.geometry.attributes.position.needsUpdate=!0,this.geometry.attributes.aVelocity.needsUpdate=!0,this.geometry.attributes.aBirth.needsUpdate=!0,this.geometry.attributes.aSeed.needsUpdate=!0}update(e){this.material.uniforms.uTime.value=e}dispose(){this.geometry.dispose(),this.material.dispose(),this.points.parent!==null&&this.points.parent.remove(this.points)}}function xb(n){return 1-Math.pow(1-n,3)}class Mb{constructor(){lt(this,"items",[])}move(e,t,i,r=null){this.push(e,t,e.scale.clone(),i,r)}pop(e,t,i,r=null){const s=new K(t,t,t);this.push(e,e.position.clone(),s,i,r)}appear(e,t){e.scale.setScalar(.25),this.push(e,e.position.clone(),new K(1,1,1),t,null)}push(e,t,i,r,s){this.items.push({object:e,fromPosition:e.position.clone(),toPosition:t.clone(),fromScale:e.scale.clone(),toScale:i.clone(),startedAt:performance.now(),durationMs:r,onDone:s})}update(e){for(let t=this.items.length-1;t>=0;t-=1){const i=this.items[t],r=(e-i.startedAt)/Math.max(1,i.durationMs),s=xb(Math.min(1,Math.max(0,r)));i.object.position.lerpVectors(i.fromPosition,i.toPosition,s),i.object.scale.lerpVectors(i.fromScale,i.toScale,s),r>=1&&(this.items.splice(t,1),i.onDone!==null&&i.onDone())}}clear(){this.items.length=0}}const yb=It({__name:"StarBoard",setup(n){const e=kt(),t=We(null),i=We(null);let r=null,s=null,o=null,a=null,l=null;const c=new Mb;let u=new Set;const f={dawn:"#ffd98a",tide:"#7fe8e0",shade:"#b79cff"};function h(){var M,y,R;const d=e.game;if(d===null)return 0;let S=0;for(let A=0;A<d.size;A+=1)for(let C=0;C<d.size;C+=1)((R=(y=(M=d.board[A])==null?void 0:M[C])==null?void 0:y.star)==null?void 0:R.faction)==="player"&&(S+=1);return S}function m(){r==null||r.resize()}function _(d){r==null||r.setReduceMotion(d.matches)}Cn(()=>{t.value!==null&&(i.value!==null&&(r=es(i.value),r.setReduceMotion(window.matchMedia("(prefers-reduced-motion: reduce)").matches),s=window.matchMedia("(prefers-reduced-motion: reduce)"),s.addEventListener("change",_),window.addEventListener("resize",m)),o=ib(t.value),o.renderer.setPixelRatio(e.settings.quality==="low"?1:Math.min(window.devicePixelRatio||1,1.75)),a=new mb(o.scene,o.camera),l=new vb(o.scene),o.onFrame((d,S)=>{var R,A;const M=e.game;if(M===null||a===null)return;a.setSnapshot(M),a.sync(M),a.update(S),l==null||l.update(S),c.update(performance.now());const y=new Set;for(let C=0;C<M.size;C+=1)for(let D=0;D<M.size;D+=1){const E=(A=(R=M.board[C])==null?void 0:R[D])==null?void 0:A.star;if(E!=null&&(y.add(E.uid),!u.has(E.uid))){if(e.settings.quality==="high"){const L=a.worldOf(E.row,E.col);l==null||l.burst(L.x,L.y,L.z,new Qe(f[E.hue]),S)}const x=a.getStarObject(E.uid);x!==null&&c.appear(x,320)}}u=y}))});function g(d){if(a===null||o===null||e.game===null)return;a.setSnapshot(e.game);const S=o.renderer.domElement.getBoundingClientRect(),M=a.pick(d.clientX,d.clientY,S);M!==null&&a.setHover(M.row,M.col),o.renderer.domElement.style.cursor=M===null?"default":"pointer"}function p(d){if(a===null||o===null||e.game===null)return;const S=o.renderer.domElement.getBoundingClientRect(),M=a.pick(d.clientX,d.clientY,S);if(M===null)return;const y=h();if(e.clickCell(M),h()>y&&i.value!==null){const R=i.value.getBoundingClientRect();r==null||r.burst(d.clientX-R.left,d.clientY-R.top)}}return Zt(()=>e.selectedUid,d=>a==null?void 0:a.setSelected(d)),Zt(()=>e.settings.quality,d=>{o==null||o.renderer.setPixelRatio(d==="low"?1:Math.min(window.devicePixelRatio||1,1.75))}),Zt(()=>{var d;return(d=e.game)==null?void 0:d.levelId},()=>{u=new Set}),Pn(()=>{r==null||r.destroy(),window.removeEventListener("resize",m),s==null||s.removeEventListener("change",_),l==null||l.dispose(),a==null||a.dispose(),o==null||o.dispose(),c.clear()}),(d,S)=>(Me(),Re(ft,null,[N("div",{ref_key:"host",ref:t,class:"star-board",onPointermove:g,onClick:p},null,544),N("canvas",{ref_key:"fxCanvas",ref:i,class:"fx-canvas","aria-hidden":"true"},null,512)],64))}}),Sb=Ft(yb,[["__scopeId","data-v-b536578c"]]),Eb={class:"resource-bar panel"},bb={class:"seg seg-left"},Tb={class:"stage-name"},wb={class:"turn"},Ab={class:"seg seg-mid"},Rb=["title"],Cb={class:"seg seg-right"},Pb={class:"stat dust-stat"},Lb={class:"stat action-stat"},Db={class:"value"},Ub=It({__name:"ResourceBar",setup(n){const e=kt(),t=ke(()=>{var g,p;return(p=(g=e.game)==null?void 0:g.player.dust)!=null?p:0}),i=ke(()=>{var g,p;return(p=(g=e.game)==null?void 0:g.turn)!=null?p:0}),r=ke(()=>{var g,p;return(p=(g=e.game)==null?void 0:g.turnLimit)!=null?p:0}),s=ke(()=>{const g=e.game;return g===null?{main:!0,spell:!0,swap:!0}:{main:g.mainUsed,spell:g.spellUsed,swap:g.swapUsed}}),o=ke(()=>[s.value.main,s.value.spell,s.value.swap].filter(g=>!g).length),a=ke(()=>{var g,p;return(p=(g=e.game)==null?void 0:g.phase)!=null?p:"player"}),l=ke(()=>a.value==="over"?"结算阶段":"行动阶段"),c=ke(()=>a.value==="player"?"mine":a.value==="ai"?"foe":"idle"),u=ke(()=>a.value==="over"?"对局结束":a.value==="player"?"我方观星":"对手观星"),f=ke(()=>e.thinking?"对手正在观星…":e.message),h=We(!1);let m=null,_=!0;return Zt(t,()=>{h.value=!1,window.requestAnimationFrame(()=>{_&&(h.value=!0,m!==null&&clearTimeout(m),m=setTimeout(()=>{h.value=!1},200))})}),Pn(()=>{_=!1,m!==null&&clearTimeout(m)}),(g,p)=>(Me(),Re("div",Eb,[N("div",bb,[N("span",Tb,De(l.value),1),N("span",wb,"回合 "+De(i.value)+" / "+De(r.value),1)]),N("div",Ab,[N("span",{class:Je(["actor",c.value])},[p[0]||(p[0]=N("i",{class:"actor-dot","aria-hidden":"true"},null,-1)),Bn(" "+De(u.value),1)],2),N("span",{class:"hint",title:f.value},De(f.value),9,Rb)]),N("div",Cb,[N("div",Pb,[p[1]||(p[1]=N("span",{class:"label"},"星尘",-1)),N("strong",{class:Je(["value gold",{pulse:h.value}])},[Bn(De(t.value),1),N("em",null,"/"+De(bt(At).dust.max),1)],2)]),N("div",Lb,[p[3]||(p[3]=N("span",{class:"label"},"可用行动",-1)),N("strong",Db,[Bn(De(o.value),1),p[2]||(p[2]=N("em",null,"/3",-1))])])])]))}}),Ib=Ft(Ub,[["__scopeId","data-v-93dae820"]]),Nb={class:"detail-inner"},Fb={class:"detail-head"},Ob={class:"detail-sigil","aria-hidden":"true"},Bb={class:"detail-title"},kb={class:"detail-name"},zb={class:"detail-type"},Hb={class:"detail-cost"},Vb={key:0,class:"detail-ports","aria-label":"接口方向"},Gb={class:"port-grid"},Wb={class:"ports-summary"},$b={key:1,class:"detail-spell-tag"},Xb={class:"detail-desc"},qb={class:"detail-effect"},gd=268,Yb=It({__name:"CardDetail",props:{def:{},anchor:{},hueVar:{},hue:{}},setup(n){const e=n,t={dawn:"曦光",tide:"潮汐",shade:"幽影"},i={dawn:"☀",tide:"≋",shade:"☾"},r={refract:"将一枚己方星的色相改为另一种，重算连通收益。",pull:"将一枚己方星滑到相邻空格，立即结算相邻连通块。",flare:"己方星光度 +1（上限 3），提升后续连通计分。",seal:"封锁一个空格 2 个玩家回合，双方均不可落子。",bridge:"开启己方一枚星的一条闭合接口，补全连通。"},s=ke(()=>e.def.kind==="star"),o=ke(()=>e.def.kind==="star"?e.def:null),a=ke(()=>e.def.kind==="spell"?e.def:null),l=ke(()=>s.value?`${t[e.hue]}星卡`:"星术"),c=ke(()=>{var m,_,g,p;return s.value?(_=(m=o.value)==null?void 0:m.lum)!=null?_:0:(p=(g=a.value)==null?void 0:g.cost)!=null?p:0}),u=ke(()=>{var m,_;return(_=(m=o.value)==null?void 0:m.ports)!=null?_:null}),f=ke(()=>{var g;const m=o.value;if(m!==null)return`光度 ${m.lum}：连通块计分 = 光度 ×(块大小+1)；同色连通收益翻倍。`;const _=a.value;return _===null?"":(g=r[_.spell])!=null?g:_.desc}),h=ke(()=>{const m=typeof window=="undefined"?1280:window.innerWidth,_=typeof window=="undefined"?720:window.innerHeight,g=e.anchor.left+e.anchor.width/2,p=Math.min(Math.max(12,g-gd/2),Math.max(12,m-gd-12)),d=e.anchor.top>250,S=d?e.anchor.top-12:e.anchor.top+e.anchor.height+12,M=d?"translateY(-100%)":"none",y=Math.min(Math.max(12,S),_-12);return{left:`${p}px`,top:`${y}px`,transform:M,"--hue":e.hueVar}});return(m,_)=>(Me(),kn(ma,{to:"body"},[N("div",{class:"card-detail",style:ti(h.value),role:"tooltip"},[_[3]||(_[3]=N("div",{class:"detail-edge","aria-hidden":"true"},null,-1)),N("div",Nb,[N("div",Fb,[N("span",Ob,De(s.value?i[n.hue]:"✧"),1),N("div",Bb,[N("strong",kb,De(n.def.name),1),N("span",zb,De(l.value),1)]),N("span",Hb,[N("i",null,De(c.value),1),_[0]||(_[0]=N("small",null,"星尘",-1))])]),u.value!==null?(Me(),Re("div",Vb,[_[2]||(_[2]=N("span",{class:"ports-caption"},"接口方向",-1)),N("span",Gb,[N("i",{class:Je(["p up",{open:u.value.up}])},"↑",2),N("i",{class:Je(["p left",{open:u.value.left}])},"←",2),_[1]||(_[1]=N("i",{class:"p core"},"✦",-1)),N("i",{class:Je(["p right",{open:u.value.right}])},"→",2),N("i",{class:Je(["p down",{open:u.value.down}])},"↓",2)]),N("span",Wb,De([u.value.up&&"上",u.value.right&&"右",u.value.down&&"下",u.value.left&&"左"].filter(Boolean).join("·")||"全闭"),1)])):(Me(),Re("div",$b,"星术 · 本回合限一次")),N("p",Xb,De(n.def.desc),1),N("p",qb,De(f.value),1)])],4)]))}}),Kb=Ft(Yb,[["__scopeId","data-v-78db7275"]]),jb={class:"gate-hand"},Zb={key:0,class:"orbit","aria-hidden":"true"},Jb=["data-hand-card","data-active","disabled","aria-label","onMouseenter","onPointerdown","onClick"],Qb={class:"card-body"},eT={class:"card-head"},tT={class:"sigil","aria-hidden":"true"},nT={class:"type-label"},iT={class:"card-name"},rT={key:0,class:"ports","aria-label":"接口方向"},sT={key:1,class:"spell-glyph","aria-hidden":"true"},oT={class:"card-desc"},aT={class:"card-foot"},lT={class:"cost-badge"},cT={class:"lum-dots","aria-hidden":"true"},uT={class:"gate-actions"},fT=["disabled","title"],dT=["disabled","title"],hT=["disabled"],pT={key:0,class:"spell-hint"},mT=It({__name:"HandArea",setup(n){const e={dawn:"var(--gold)",tide:"var(--cyan)",shade:"var(--violet)"},t={dawn:"曦光",tide:"潮汐",shade:"幽影"},i={dawn:"☀",tide:"≋",shade:"☾"},r=kt(),s=ke(()=>{const j=r.game;if(j===null)return[];const ae=[];for(const se of j.player.hand){const _e=an(se.defId);if(_e===null)continue;let Ue=j.phase!=="player";_e.kind==="star"?Ue=Ue||_e.lum>j.player.dust:Ue=Ue||_e.cost>j.player.dust||j.spellUsed||Ui(j,"player",se.uid).length===0,ae.push({card:se,def:_e,disabled:Ue,label:_e.kind==="star"?`${t[_e.hue]}星卡 ${_e.name}，光度 ${_e.lum}`:`星术 ${_e.name}，费用 ${_e.cost}`,hueVar:_e.kind==="star"?e[_e.hue]:"var(--violet)",hue:_e.kind==="star"?_e.hue:"shade",ports:_e.kind==="star"?_e.ports:null,lum:_e.kind==="star"?_e.lum:0,cost:_e.kind==="star"?_e.lum:_e.cost})}return ae});function o(j){return r.selectedUid===j||r.pendingSpellUid===j}const a=We(null),l=We(null);let c=null,u=null,f=!1;function h(j,ae){u!==null&&(clearTimeout(u),u=null);const se=ae instanceof HTMLElement?ae.closest(".card"):null;if(se===null)return;const _e=se.getBoundingClientRect();l.value={left:_e.left,top:_e.top,width:_e.width,height:_e.height},a.value=j}function m(j=!1){c!==null&&(clearTimeout(c),c=null),u!==null&&(clearTimeout(u),u=null),j?(a.value=null,l.value=null):u=setTimeout(()=>{a.value=null,l.value=null,u=null},180)}function _(j,ae){window.matchMedia("(hover: hover)").matches&&h(j,ae.currentTarget)}function g(j,ae){if(ae.pointerType==="mouse")return;const se=ae.currentTarget;f=!1,c!==null&&clearTimeout(c),c=setTimeout(()=>{f=!0,h(j,se)},420)}function p(){c!==null&&(clearTimeout(c),c=null),f&&(u!==null&&clearTimeout(u),u=setTimeout(()=>{a.value=null,l.value=null,u=null},1400))}const d=We(typeof window=="undefined"?1280:window.innerWidth);function S(){d.value=window.innerWidth,D==null||D.resize()}function M(j,ae){const _e=(s.value.length-1)/2,Ue=ae-_e,Be=d.value<640,P=Be?76:120,O=Be?7:12,X=o(j.card.uid),w=X?0:Ue*P,oe=X?-12:Ue*Ue*O,Q=X?0:Ue*4,ue=X?1.16:1;return{"--tx":`${w}px`,"--ty":`${oe}px`,"--rot":`${Q}deg`,"--scale":`${ue}`,"--hue":j.hueVar,"--delay":`${ae*70}ms`}}function y(j){return j.def.kind==="star"?t[j.def.hue]:"星术"}function R(j){return j.def.kind==="star"?i[j.def.hue]:"✧"}const A=We(null),C=We(null);let D=null,E=!1,x=null;function L(j,ae){const se=A.value;if(se===null||D===null)return;const _e=se.getBoundingClientRect();D.burst(j-_e.left,ae-_e.top)}function U(j,ae){if(f){f=!1;return}if(L(j.clientX,j.clientY),o(ae)){r.selectedUid!==null&&(r.selectedUid=null),r.pendingSpellUid!==null&&(r.pendingSpellUid=null),r.message="已取消选牌，可重新选择。";return}r.selectCard(ae),o(ae)&&Qr("select")}const I=We(!1);let z=null;function $(){const j=C.value;if(j===null)return;const ae=j.getBoundingClientRect();L(ae.left+ae.width/2,ae.top+ae.height/2)}function H(){if(!F.value||I.value)return;I.value=!0,$();const j=E?0:260;z=window.setTimeout(()=>{zr(()=>{r.swapSelected(),I.value=!1})},j)}const F=ke(()=>{const j=r.game;return j===null||r.thinking||j.phase!=="player"||j.swapUsed?!1:r.selectedUid!==null||r.pendingSpellUid!==null}),B=ke(()=>{const j=r.game;return j===null||r.thinking||j.phase!=="player"||j.spellUsed?!1:s.value.some(ae=>ae.def.kind==="spell"&&!ae.disabled)}),le=ke(()=>{const j=r.game;return j!==null&&!r.thinking&&j.phase==="player"}),ce=We(!1);let he=null;function Le(){B.value&&(ce.value=!ce.value,he!==null&&clearTimeout(he),ce.value&&(he=window.setTimeout(()=>{ce.value=!1},3200)))}function He(j){return ce.value&&j.def.kind==="spell"&&!j.disabled}function te(j){D==null||D.setReduceMotion(j.matches)}return Cn(()=>{E=window.matchMedia("(prefers-reduced-motion: reduce)").matches;const j=A.value;j!==null&&(D=es(j),D.setReduceMotion(E)),window.addEventListener("resize",S),x=window.matchMedia("(prefers-reduced-motion: reduce)"),x.addEventListener("change",te)}),Pn(()=>{D==null||D.destroy(),z!==null&&clearTimeout(z),he!==null&&clearTimeout(he),c!==null&&clearTimeout(c),u!==null&&clearTimeout(u),window.removeEventListener("resize",S),x==null||x.removeEventListener("change",te)}),(j,ae)=>(Me(),Re("div",jb,[ae[9]||(ae[9]=N("div",{class:"gate-nebula gate-nebula-far","aria-hidden":"true"},null,-1)),ae[10]||(ae[10]=N("div",{class:"gate-nebula gate-nebula-near","aria-hidden":"true"},null,-1)),N("div",{ref_key:"anchorRef",ref:C,class:"gate-anchor","data-gate-anchor":"","aria-hidden":"true"},[...ae[4]||(ae[4]=[N("span",{class:"anchor-arc"},null,-1),N("span",{class:"anchor-core"},"✦",-1),N("span",{class:"anchor-label"},"玩家星门",-1)])],512),N("div",{class:Je(["arc-stage",{"is-redrawing":I.value}])},[(Me(!0),Re(ft,null,on(s.value,(se,_e)=>(Me(),Re("div",{key:se.card.uid,class:Je(["card-slot",{active:o(se.card.uid),sink:I.value}]),style:ti(M(se,_e))},[o(se.card.uid)?(Me(),Re("span",Zb)):Jt("",!0),N("button",{type:"button",class:Je(["card",[se.def.kind,{disabled:se.disabled,guided:He(se)}]]),"data-hand-card":se.card.uid,"data-active":o(se.card.uid)?"true":"false",disabled:se.disabled,"aria-label":se.label,onMouseenter:Ue=>_(se,Ue),onMouseleave:ae[0]||(ae[0]=Ue=>m()),onPointerdown:Ue=>g(se,Ue),onPointerup:ae[1]||(ae[1]=Ue=>p()),onPointercancel:ae[2]||(ae[2]=Ue=>p()),onClick:Ue=>U(Ue,se.card.uid)},[ae[6]||(ae[6]=N("span",{class:"card-edge","aria-hidden":"true"},null,-1)),ae[7]||(ae[7]=N("span",{class:"card-glass","aria-hidden":"true"},null,-1)),ae[8]||(ae[8]=N("span",{class:"tick-ring","aria-hidden":"true"},null,-1)),N("span",Qb,[N("span",eT,[N("span",tT,De(R(se)),1),N("span",nT,De(y(se)),1)]),N("span",iT,De(se.def.name),1),se.ports!==null?(Me(),Re("span",rT,[N("i",{class:Je(["port up",{open:se.ports.up}]),"aria-hidden":"true"},"↑",2),N("i",{class:Je(["port left",{open:se.ports.left}]),"aria-hidden":"true"},"←",2),ae[5]||(ae[5]=N("i",{class:"core","aria-hidden":"true"},"✦",-1)),N("i",{class:Je(["port right",{open:se.ports.right}]),"aria-hidden":"true"},"→",2),N("i",{class:Je(["port down",{open:se.ports.down}]),"aria-hidden":"true"},"↓",2)])):(Me(),Re("span",sT,"✧")),N("span",oT,De(se.def.desc),1),N("span",aT,[N("span",lT,[N("i",null,De(se.cost),1)]),N("span",cT,[(Me(),Re(ft,null,on(3,Ue=>N("i",{key:Ue,class:Je(["pip",{filled:Ue<=se.lum}])},null,2)),64))])])])],42,Jb)],6))),128))],2),N("div",uT,[N("button",{class:"gate-btn",type:"button",disabled:!F.value||I.value,title:F.value?"弃掉已选牌并重抽一张（不消耗星尘）":"先选中一张手牌，且本回合未弃抽",onClick:H},"星轨重抽",8,fT),N("button",{class:Je(["gate-btn spell-btn",{on:ce.value}]),type:"button",disabled:!B.value,title:B.value?"高亮本回合可用的星术牌":"本回合无可用星术",onClick:Le},"星术",10,dT),N("button",{class:"gate-btn end-btn",type:"button",disabled:!le.value,onClick:ae[3]||(ae[3]=se=>bt(r).endTurn())},"结束回合",8,hT),ce.value?(Me(),Re("span",pT,"点击高亮的星术牌 → 选棋盘目标")):Jt("",!0)]),N("canvas",{ref_key:"canvasRef",ref:A,class:"stardust-canvas","aria-hidden":"true"},null,512),a.value!==null&&l.value!==null?(Me(),kn(Kb,{key:0,def:a.value.def,anchor:l.value,"hue-var":a.value.hueVar,hue:a.value.hue},null,8,["def","anchor","hue-var","hue"])):Jt("",!0)]))}}),gT=Ft(mT,[["__scopeId","data-v-6c5a7748"]]),_T={class:"gate-track","aria-hidden":"true"},vT=["d"],xT=["d"],MT=It({__name:"GateTrack",setup(n){const e=kt(),t=We(null),i=ke(()=>{var p;return(p=e.selectedUid)!=null?p:e.pendingSpellUid}),r=We(""),s=We("");let o=0,a=!1,l=null;function c(){const p=i.value;if(p===null)return null;const d=document.querySelectorAll("[data-hand-card]");for(const S of d)if(S.dataset.handCard===p)return S;return null}function u(){const p=t.value;if(p===null)return;const d=c(),S=document.querySelector("[data-gate-anchor]");if(d===null||S===null){r.value="",s.value="";return}const M=p.getBoundingClientRect(),y=d.getBoundingClientRect(),R=S.getBoundingClientRect(),A=y.left+y.width/2-M.left,C=y.top+y.height*.12-M.top,D=R.left+R.width/2-M.left,E=R.top+R.height/2-M.top,x=Math.min(90,Math.abs(D-A)*.35+24);r.value=`M ${A.toFixed(1)} ${C.toFixed(1)} C ${(A-x).toFixed(1)} ${(C-46).toFixed(1)}, ${(D+x).toFixed(1)} ${(E+30).toFixed(1)}, ${D.toFixed(1)} ${E.toFixed(1)}`;const L=Math.max(16,E-104);s.value=`M ${D.toFixed(1)} ${E.toFixed(1)} Q ${(D+10).toFixed(1)} ${((E+L)/2).toFixed(1)}, ${D.toFixed(1)} ${L.toFixed(1)}`}function f(){u(),o=window.requestAnimationFrame(f)}function h(){a||o!==0||(o=window.requestAnimationFrame(f))}function m(){o!==0&&window.cancelAnimationFrame(o),o=0}function _(){u()}function g(p){a=p.matches,a?(m(),u()):i.value!==null&&h()}return Zt(i,p=>{p!==null?(u(),h()):(m(),r.value="",s.value="")},{flush:"post"}),Cn(()=>{a=window.matchMedia("(prefers-reduced-motion: reduce)").matches,l=window.matchMedia("(prefers-reduced-motion: reduce)"),l.addEventListener("change",g),window.addEventListener("resize",_),i.value!==null&&zr(()=>{u(),h()})}),Pn(()=>{m(),window.removeEventListener("resize",_),l==null||l.removeEventListener("change",g)}),(p,d)=>(Me(),Re("div",_T,[(Me(),Re("svg",{ref_key:"svgRef",ref:t,class:"track-svg",width:"100%",height:"100%"},[r.value?(Me(),Re("path",{key:0,d:r.value,class:"track-line"},null,8,vT)):Jt("",!0),s.value?(Me(),Re("path",{key:1,d:s.value,class:"track-beam"},null,8,xT)):Jt("",!0)],512))]))}}),yT=Ft(MT,[["__scopeId","data-v-b27f5a00"]]),ST=9.4,ET=It({__name:"BoardCellHints",setup(n){const e=kt(),t=We(null),i=We({w:0,h:0});let r=null;const s=Math.tan(42*Math.PI/180/2);function o(u){return u<=4?1.35:1.12}function a(u,f,h,m,_){const g=o(h),p=(h-1)/2,d=(f-p)*g,S=(p-u)*g,M=s*ST,y=M*(m/Math.max(1,_)),R=(d/y+1)/2*m,A=(1-S/M)/2*_,C=g*.43/M*(_/2);return{x:R,y:A,radius:C}}const l=ke(()=>{const u=e.game,{w:f,h}=i.value;if(u===null||f===0||h===0)return[];const m=e.selectedUid,_=e.pendingSpellUid;if(m===null&&_===null)return[];const g=u.size,p=[];if(m!==null){const S=u.player.hand.find(R=>R.uid===m),M=S===void 0?null:an(S.defId),y=M!==null&&M.kind==="star"?M.hue:"dawn";for(let R=0;R<g;R+=1)for(let A=0;A<g;A+=1){if(!Vr(u,"player",m,R,A))continue;const C=a(R,A,g,f,h);p.push({key:`p-${R}-${A}`,x:C.x,y:C.y,radius:C.radius,tone:"place",hue:y})}return p}const d=new Set;for(const S of Ui(u,"player",_))d.add(`${S.row}-${S.col}`);for(let S=0;S<g;S+=1)for(let M=0;M<g;M+=1){const y=a(S,M,g,f,h),R=d.has(`${S}-${M}`);p.push({key:`${R?"s":"d"}-${S}-${M}`,x:y.x,y:y.y,radius:y.radius,tone:R?"spell":"dim",hue:null})}return p});function c(){if(t.value===null)return;const u=t.value.getBoundingClientRect();i.value={w:u.width,h:u.height}}return Cn(()=>{c(),r=new ResizeObserver(c),t.value!==null&&r.observe(t.value),window.addEventListener("resize",c)}),Pn(()=>{r==null||r.disconnect(),window.removeEventListener("resize",c)}),(u,f)=>(Me(),Re("div",{ref_key:"host",ref:t,class:"cell-hints","aria-hidden":"true"},[(Me(!0),Re(ft,null,on(l.value,h=>{var m;return Me(),Re("span",{key:h.key,class:Je(["hint",[h.tone,(m=h.hue)!=null?m:""]]),style:ti({left:`${h.x}px`,top:`${h.y}px`,width:`${h.radius*2}px`,height:`${h.radius*2}px`})},null,6)}),128))],512))}}),bT=Ft(ET,[["__scopeId","data-v-049fc6dd"]]);let bc=null,Rp=0;function TT(n,e){bc=n,Rp=performance.now()+e}function wT(n){if(bc===n){const e=Rp-performance.now();return bc=null,Math.max(0,e)}return 0}const AT=9.4,RT=It({__name:"StarTokens",setup(n){const e=kt(),t=We(null),i=We({w:0,h:0});let r=null;const o=Math.tan(42*Math.PI/180/2)*AT;function a(d){return d<=4?1.35:1.12}const l=ke(()=>{var E,x;const d=e.game,{w:S,h:M}=i.value;if(d===null||S===0||M===0)return[];const y=d.size,R=a(y),A=(y-1)/2,C=o*(S/Math.max(1,M)),D=[];for(let L=0;L<y;L+=1)for(let U=0;U<y;U+=1){const I=(x=(E=d.board[L])==null?void 0:E[U])==null?void 0:x.star;if(I==null)continue;const z=(U-A)*R,$=(A-L)*R,H=(z/C+1)/2*S,F=(1-$/o)/2*M,B=R*.43/o*(M/2);D.push({uid:I.uid,hue:I.hue,faction:I.faction,x:H,y:F,size:Math.max(26,B*1.8)})}return D}),c=We(new Set),u=We(new Set);let f=new Set;const h=new Set;let m=!1;function _(){var M,y;const d=e.game;if(d===null)return[];const S=[];for(let R=0;R<d.size;R+=1)for(let A=0;A<d.size;A+=1){const C=(y=(M=d.board[R])==null?void 0:M[A])==null?void 0:y.star;C!=null&&S.push(C.uid)}return S}function g(d,S){const M=window.setTimeout(()=>{h.delete(M),d()},S);h.add(M)}Zt(l,d=>{const S=new Set;for(const M of d)S.add(M.uid);for(const M of d){if(f.has(M.uid))continue;f.add(M.uid);const y=m?0:wT(M.uid),R=()=>{c.value=new Set([...c.value,M.uid]),m||(u.value=new Set([...u.value,M.uid]),g(()=>{const A=new Set(u.value);A.delete(M.uid),u.value=A},320))};y>0?g(R,y):R()}for(const M of Array.from(f))if(!S.has(M)){f.delete(M);const y=new Set(c.value);y.delete(M),c.value=y}});function p(){if(t.value===null)return;const d=t.value.getBoundingClientRect();i.value={w:d.width,h:d.height}}return Cn(()=>{m=window.matchMedia("(prefers-reduced-motion: reduce)").matches;const d=_();f=new Set(d),c.value=new Set(d),p(),r=new ResizeObserver(p),t.value!==null&&r.observe(t.value),window.addEventListener("resize",p)}),Pn(()=>{r==null||r.disconnect(),window.removeEventListener("resize",p),h.forEach(d=>window.clearTimeout(d)),h.clear()}),(d,S)=>(Me(),Re("div",{ref_key:"host",ref:t,class:"star-tokens","aria-hidden":"true"},[(Me(!0),Re(ft,null,on(l.value,M=>Dm((Me(),Re("div",{key:M.uid,class:Je(["star-token",[M.hue,M.faction==="ai"?"foe":"mine",{spawning:u.value.has(M.uid)}]]),style:ti({left:`${M.x}px`,top:`${M.y}px`,width:`${M.size}px`,height:`${M.size}px`})},[...S[0]||(S[0]=[Lr('<span class="star-aura" data-v-b080cf73></span><span class="star-orbit" data-v-b080cf73></span><span class="star-core" data-v-b080cf73></span><span class="star-cross" data-v-b080cf73></span><i class="star-mote m1" data-v-b080cf73></i><i class="star-mote m2" data-v-b080cf73></i><i class="star-mote m3" data-v-b080cf73></i>',7)])],6)),[[Wg,c.value.has(M.uid)]])),128))],512))}}),CT=Ft(RT,[["__scopeId","data-v-b080cf73"]]),PT={class:"task-panel panel"},LT={class:"panel-head"},DT={class:"progress"},UT={class:"task-list"},IT=["data-task-id"],NT={class:"check","aria-hidden":"true"},FT={class:"task-text"},OT={key:0,class:"task-burst","aria-hidden":"true"},BT={key:0,class:"targets"},kT=["data-spell-row","data-spell-col","onClick"],zT={class:"foe-progress"},HT=It({__name:"TaskPanel",setup(n){const e=kt(),t=We([]),i=We(null);let r=null,s=!1,o=null,a=0,l=new Set;function c(d,S){var y,R,A;const M=(y=i.value)==null?void 0:y.getBoundingClientRect();return{x:d-((R=M==null?void 0:M.left)!=null?R:0),y:S-((A=M==null?void 0:M.top)!=null?A:0)}}function u(d){const S=document.querySelector(`[data-task-id="${d}"]`);if(S===null)return;const M=S.getBoundingClientRect(),y=c(M.left+14,M.top+9);s||r==null||r.burst(y.x,y.y,"255, 217, 138",16);const R=++a,A=`${d}-${R}`;t.value.push({id:R,key:A,taskId:d}),window.setTimeout(()=>{t.value=t.value.filter(C=>C.id!==R)},620)}const f=ke(()=>{const d=e.game;return d===null?[]:d.player.tasks.map(S=>{var y,R;const M=Bh(S);return{id:S,title:(y=M==null?void 0:M.title)!=null?y:S,detail:(R=M==null?void 0:M.detail)!=null?R:"",done:d.player.completed.includes(S)}})}),h=ke(()=>f.value.filter(d=>d.done).length),m=ke(()=>e.legalTargetsForSelected());function _(d){const S=[`(${d.row+1},${d.col+1})`];return d.edge!==void 0&&S.push(`接口 ${d.edge}`),d.hue!==void 0&&S.push(`色相 ${d.hue}`),S.join(" · ")}function g(d){return t.value.some(S=>S.taskId===d)}Zt(()=>{var d,S;return(S=(d=e.game)==null?void 0:d.player.completed.join("|"))!=null?S:""},()=>{var M,y;const d=new Set((y=(M=e.game)==null?void 0:M.player.completed)!=null?y:[]),S=[...d].filter(R=>!l.has(R));l=new Set(d);for(const R of S)u(R);S.length>0&&Qr("task")});function p(d){s=d.matches,r==null||r.setReduceMotion(s)}return Cn(()=>{var d,S;s=window.matchMedia("(prefers-reduced-motion: reduce)").matches,l=new Set((S=(d=e.game)==null?void 0:d.player.completed)!=null?S:[]),i.value!==null&&(r=es(i.value),r.setReduceMotion(s)),o=window.matchMedia("(prefers-reduced-motion: reduce)"),o.addEventListener("change",p)}),Pn(()=>{r==null||r.destroy(),o==null||o.removeEventListener("change",p)}),(d,S)=>{var M,y;return Me(),Re("div",PT,[N("div",LT,[S[0]||(S[0]=N("span",{class:"panel-title"},"星契任务",-1)),N("span",DT,De(h.value)+" / "+De(f.value.length),1)]),N("ul",UT,[(Me(!0),Re(ft,null,on(f.value,R=>(Me(),Re("li",{key:R.id,"data-task-id":R.id,class:Je(["task",{done:R.done}])},[N("span",NT,De(R.done?"✦":""),1),N("span",FT,[N("strong",null,De(R.title),1),N("small",null,De(R.detail),1)]),g(R.id)?(Me(),Re("span",OT,[...S[1]||(S[1]=[N("i",{class:"burst-ring"},null,-1),N("i",{class:"burst-star"},"✦",-1)])])):Jt("",!0)],10,IT))),128))]),N("canvas",{ref_key:"burstCanvas",ref:i,class:"task-burst-canvas","aria-hidden":"true"},null,512),m.value.length>0?(Me(),Re("div",BT,[S[2]||(S[2]=N("div",{class:"targets-title"},"星术目标",-1)),(Me(!0),Re(ft,null,on(m.value,(R,A)=>{var C,D;return Me(),Re("button",{key:`${R.row}-${R.col}-${(D=(C=R.edge)!=null?C:R.hue)!=null?D:A}`,type:"button",class:"target-btn","data-spell-row":R.row,"data-spell-col":R.col,onClick:E=>bt(e).castTarget(R)},De(_(R)),9,kT)}),128))])):Jt("",!0),N("div",zT,"对手已达成 "+De((y=(M=bt(e).game)==null?void 0:M.ai.completed.length)!=null?y:0)+" / "+De(f.value.length),1)])}}}),VT=Ft(HT,[["__scopeId","data-v-e9dc74a2"]]),GT={class:"score-board panel"},WT={class:"level-name"},$T={class:"score-row mine"},XT={class:"score-row foe"},qT={class:"row small"},YT={class:"row small"},KT=It({__name:"ScoreBoard",setup(n){const e=kt(),t=ke(()=>{var r,s;const i=e.game;return i===null?{mine:0,theirs:0,delta:0,level:""}:{mine:Ci(i,"player").length,theirs:Ci(i,"ai").length,delta:e.lastDelta,level:(s=(r=e.level)==null?void 0:r.name)!=null?s:""}});return(i,r)=>(Me(),Re("div",GT,[N("div",WT,De(t.value.level),1),N("div",$T,[r[0]||(r[0]=N("span",null,"我方共鸣",-1)),N("strong",null,De(bt(e).playerScore),1)]),N("div",XT,[r[1]||(r[1]=N("span",null,"对手共鸣",-1)),N("strong",null,De(bt(e).aiScore),1)]),r[4]||(r[4]=N("div",{class:"sep","aria-hidden":"true"},null,-1)),N("div",qT,[r[2]||(r[2]=N("span",null,"连通块 我/敌",-1)),N("strong",null,De(t.value.mine)+" / "+De(t.value.theirs),1)]),N("div",YT,[r[3]||(r[3]=N("span",null,"上次收益",-1)),N("strong",{class:Je(t.value.delta>=0?"up":"down")},De(t.value.delta>=0?"+":"")+De(t.value.delta),3)])]))}}),jT=Ft(KT,[["__scopeId","data-v-3b41cd60"]]),ZT={key:0,class:"overlay"},JT={class:"modal panel",role:"dialog","aria-modal":"true","aria-label":"对局结算"},QT={class:"reason"},e1={class:"scores"},t1={class:"win"},n1={class:"lose"},i1={class:"buttons"},r1=It({__name:"ResultModal",setup(n){const e=kt(),t=ke(()=>{var u,f;return(f=(u=e.game)==null?void 0:u.winner)!=null?f:"draw"});Zt(()=>e.resultOpen,(u,f)=>{!u||f||Qr(t.value==="player"?"win":"lose")});const i=ke(()=>t.value==="player"?"观星成功":t.value==="ai"?"观星失利":"平局"),r=ke(()=>t.value==="player"?"win":t.value==="ai"?"lose":"draw"),s=ke(()=>e.playerScore),o=ke(()=>e.aiScore),a=ke(()=>{var u,f;return(f=(u=e.game)==null?void 0:u.player.completed.length)!=null?f:0}),l=ke(()=>{var u,f;return(f=(u=e.game)==null?void 0:u.taskCount)!=null?f:0});function c(){e.setRoute("menu")}return(u,f)=>{var h;return bt(e).resultOpen?(Me(),Re("div",ZT,[N("div",JT,[N("h2",{class:Je(r.value)},De(i.value),3),N("p",QT,De((h=bt(e).game)==null?void 0:h.reason),1),N("div",e1,[N("div",null,[f[1]||(f[1]=N("span",null,"我方共鸣",-1)),N("strong",t1,De(s.value),1)]),N("div",null,[f[2]||(f[2]=N("span",null,"对手共鸣",-1)),N("strong",n1,De(o.value),1)]),N("div",null,[f[3]||(f[3]=N("span",null,"完成任务",-1)),N("strong",null,De(a.value)+" / "+De(l.value),1)])]),N("div",i1,[N("button",{class:"primary-btn",type:"button",onClick:f[0]||(f[0]=m=>bt(e).retry())},"再来一局"),N("button",{class:"ghost-btn",type:"button",onClick:c},"返回主菜单")])])])):Jt("",!0)}}}),s1=Ft(r1,[["__scopeId","data-v-a66ecf91"]]),o1={class:"v17-portal","aria-hidden":"true"},a1={class:"v17-label"},l1=9.4,c1=It({__name:"FeedbackLayer",setup(n){const e=kt(),t=We(null),i=We(null),r=We([]);let s=null,o=!1,a=null,l=0,c=null;const f=Math.tan(42*Math.PI/180/2)*l1;function h(x){return x<=4?1.35:1.12}function m(x){var U;return(U=Array.from(document.querySelectorAll("[data-hand-card]")).find(I=>I.dataset.handCard===x))!=null?U:null}function _(x){var I,z;const L=(I=e.game)==null?void 0:I.player.hand.find($=>$.uid===x),U=L===void 0?null:an(L.defId);return(z=U==null?void 0:U.name)!=null?z:"星卡"}function g(x,L,U,I){if(U.width===0||U.height===0)return null;const z=f*(U.width/U.height),$=((x-U.left)/U.width*2-1)*z,H=(1-(L-U.top)/U.height*2)*f,F=h(I),B=(I-1)/2,le=Math.round($/F+B),ce=Math.round(B-H/F);if(ce<0||ce>=I||le<0||le>=I)return null;const he=(le-B)*F,Le=(B-ce)*F;return Math.abs($-he)>F*.7||Math.abs(H-Le)>F*.7?null:{row:ce,col:le}}function p(x,L,U){const I=h(U),z=(U-1)/2,$=(x.col-z)*I,H=(z-x.row)*I,F=f*(L.width/L.height);return{x:L.left+($/F+1)/2*L.width,y:L.top+(1-H/f)/2*L.height,radius:I*.43/f*(L.height/2)}}function d(x,L){var I,z,$;const U=(I=t.value)==null?void 0:I.getBoundingClientRect();return{x:x-((z=U==null?void 0:U.left)!=null?z:0),y:L-(($=U==null?void 0:U.top)!=null?$:0)}}function S(x){o||x.animate([{transform:"translateX(0)",filter:"drop-shadow(0 0 0 rgba(255,107,122,0))"},{transform:"translateX(-4px)",filter:"drop-shadow(0 0 12px rgba(255,107,122,0.95))"},{transform:"translateX(4px)",filter:"drop-shadow(0 0 12px rgba(255,107,122,0.9))"},{transform:"translateX(-3px)",filter:"drop-shadow(0 0 8px rgba(255,107,122,0.6))"},{transform:"translateX(3px)",filter:"drop-shadow(0 0 6px rgba(255,107,122,0.4))"},{transform:"translateX(0)",filter:"drop-shadow(0 0 0 rgba(255,107,122,0))"}],{duration:240,easing:"ease-out"})}function M(){if(o)return;const x=document.querySelector(".game-view");x!==null&&(x.classList.remove("v17-shake"),x.offsetWidth,x.classList.add("v17-shake"),window.setTimeout(()=>x.classList.remove("v17-shake"),260))}function y(x,L,U,I,z,$){const H=++l;r.value.push({id:H,x,y:L,size:Math.max(40,U*3.8),label:I,tone:z,hue:$}),window.setTimeout(()=>{r.value=r.value.filter(F=>F.id!==H)},320)}function R(x,L,U,I){if(o||i.value===null){I();return}const z=x.cardRect,$=x.cardClone;i.value.appendChild($);const H=L-(z.left+z.width/2),F=U-(z.top+z.height/2),B=$.animate([{transform:"translate3d(0, 0, 0) scale(1)",opacity:.95},{transform:`translate3d(${H}px, ${F}px, 0) scale(0.28)`,opacity:0}],{duration:260,easing:"cubic-bezier(0.2, 0.8, 0.2, 1)",fill:"forwards"});let le=!1;const ce=()=>{le||(le=!0,$.remove(),I())};B.onfinish=ce,window.setTimeout(ce,280)}function A(x){const L=e.game;if(L===null||L.player.hand.some($=>$.uid===x.uid))return;Qr(x.kind==="star"?"place":"spell");const U=document.querySelector(".board-stage");if(U===null)return;const I=U.getBoundingClientRect(),z=p(x.coord,I,L.size);R(x,z.x,z.y,()=>{const $=d(z.x,z.y),H={dawn:"255, 217, 138",tide:"127, 232, 224",shade:"183, 156, 255"};s==null||s.burst($.x,$.y,H[x.hue],o?0:10),y(z.x,z.y,z.radius,x.kind==="star"?"星体就位":`${x.cardName} · 星术触发`,x.kind,x.hue),x.kind==="star"&&M()})}function C(x){var ae;const L=e.game;if(L===null||L.phase!=="player"||e.thinking)return;const U=(ae=e.pendingSpellUid)!=null?ae:e.selectedUid;if(U===null)return;const I=x.target;if(!(I instanceof HTMLElement))return;const z=I.closest("[data-spell-row]"),$=document.querySelector(".board-stage");let H=null;const F=e.pendingSpellUid!==null?"spell":"star";if(z!==null){const se=Number(z.dataset.spellRow),_e=Number(z.dataset.spellCol);if(!Number.isFinite(se)||!Number.isFinite(_e))return;H={row:se,col:_e}}else if($===null||!$.contains(I)||(H=g(x.clientX,x.clientY,$.getBoundingClientRect(),L.size),H===null))return;const B=m(U);if(B===null)return;const le=F==="star"?Vr(L,"player",U,H.row,H.col):Ui(L,"player",U).some(se=>se.row===H.row&&se.col===H.col),ce=L.player.hand.find(se=>se.uid===U),he=ce===void 0?null:an(ce.defId),Le=he!==null&&he.kind==="star"?he.hue:"shade",He=B.getBoundingClientRect(),te=B.cloneNode(!0);te.classList.add("v17-ghost"),te.style.left=`${He.left}px`,te.style.top=`${He.top}px`,te.style.width=`${He.width}px`,te.style.height=`${He.height}px`,te.style.animation="none";const j={uid:U,kind:F,coord:H,cardRect:He,cardName:_(U),hue:Le,cardClone:te};if(!le){S(B);return}F==="star"&&!o&&TT(U,540),window.setTimeout(()=>A(j),0)}function D(){s==null||s.resize()}function E(x){o=x.matches,s==null||s.setReduceMotion(o)}return Cn(()=>{o=window.matchMedia("(prefers-reduced-motion: reduce)").matches,t.value!==null&&(s=es(t.value),s.setReduceMotion(o)),a=window.matchMedia("(prefers-reduced-motion: reduce)"),a.addEventListener("change",E),window.addEventListener("resize",D),document.addEventListener("click",C,!0)}),Pn(()=>{document.removeEventListener("click",C,!0),window.removeEventListener("resize",D),a==null||a.removeEventListener("change",E),s==null||s.destroy()}),Zt([()=>e.selectedUid,()=>e.pendingSpellUid],([x,L])=>{const U=x!=null?x:L;if(U===null&&c!==null){const I=m(c);I!==null&&!o&&I.animate([{transform:"scale(0.94)",filter:"brightness(1.25)"},{transform:"scale(1)",filter:"brightness(1)"}],{duration:260,easing:"cubic-bezier(0.2, 0.8, 0.2, 1)"})}c=U}),(x,L)=>(Me(),kn(ma,{to:"body"},[N("div",o1,[N("canvas",{ref_key:"fxCanvas",ref:t,class:"v17-fx"},null,512),N("div",{ref_key:"ghostLayer",ref:i,class:"v17-ghosts"},null,512),(Me(!0),Re(ft,null,on(r.value,U=>(Me(),Re("div",{key:U.id,class:Je(["v17-effect",[U.tone,U.hue]]),style:ti({left:`${U.x}px`,top:`${U.y}px`,"--ring-size":`${U.size}px`})},[L[0]||(L[0]=N("span",{class:"v17-ring"},null,-1)),L[1]||(L[1]=N("span",{class:"v17-ring v17-ring-inner"},null,-1)),N("span",a1,De(U.label),1)],6))),128))])]))}}),u1=Ft(c1,[["__scopeId","data-v-77b12e83"]]),f1=It({__name:"TurnAtmosphere",setup(n){const e=kt(),t=ke(()=>{const i=e.game;return i===null||i.phase==="over"?!1:e.thinking||i.phase==="ai"});return(i,r)=>(Me(),kn(ma,{to:"body"},[N("div",{class:Je(["turn-atmosphere",{foe:t.value}]),"aria-hidden":"true"},[...r[0]||(r[0]=[N("span",{class:"vignette"},null,-1)])],2)]))}}),d1=Ft(f1,[["__scopeId","data-v-19d9171b"]]),h1={class:"v18-res-layer","aria-hidden":"true"},p1={key:0,class:"v18-wave-ring"},m1={key:1,class:"v18-wave-ring v18-wave-ring-2"},g1={class:"v18-wave-label"},_1=It({__name:"ResonanceFx",setup(n){const e=kt(),t=We(null),i=We([]);let r=null,s=!1,o=null,a=0,l=0,c="";function u(){const g=document.querySelector(".score-row.mine strong");if(g!==null){const p=g.getBoundingClientRect();return{x:p.right,y:p.top+p.height/2}}return{x:Math.min(220,window.innerWidth-40),y:118}}function f(g,p){var S,M,y;const d=(S=t.value)==null?void 0:S.getBoundingClientRect();return{x:g-((M=d==null?void 0:d.left)!=null?M:0),y:p-((y=d==null?void 0:d.top)!=null?y:0)}}function h(){if(s)return;const g=document.querySelector(".game-view");g!==null&&(g.classList.remove("v18-res-pulse"),g.offsetWidth,g.classList.add("v18-res-pulse"),window.setTimeout(()=>g.classList.remove("v18-res-pulse"),300))}function m(g){if(g<=0)return;const p=g/2,d=g>14?"big":g>4?"mid":"small",{x:S,y:M}=u(),y=f(S,M),R=d==="big"?"共鸣跃升":d==="mid"?`共鸣 +${Number.isInteger(p)?p:p.toFixed(1)}`:`共鸣 +${Number.isInteger(p)?p:p.toFixed(1)}`;if(!s){const C=d==="big"?"255, 214, 130":d==="mid"?"255, 226, 168":"205, 186, 255",D=d==="big"?34:d==="mid"?18:8;r==null||r.burst(y.x,y.y,C,D)}const A=++a;i.value.push({id:A,x:S,y:M,tier:d,label:R,delta2:g}),window.setTimeout(()=>{i.value=i.value.filter(C=>C.id!==A)},720),d==="big"&&h()}Zt(()=>{const g=e.game;return g===null?{key:"",res:0}:{key:`${g.levelId}-${g.turn}`,res:g.player.resonance2}},g=>{if(g.key===""){c="",l=0;return}if(g.key!==c){c=g.key,l=g.res;return}const p=g.res-l;l=g.res,!(p<=0)&&m(p)},{immediate:!0});function _(g){s=g.matches,r==null||r.setReduceMotion(s)}return Cn(()=>{s=window.matchMedia("(prefers-reduced-motion: reduce)").matches,t.value!==null&&(r=es(t.value),r.setReduceMotion(s)),o=window.matchMedia("(prefers-reduced-motion: reduce)"),o.addEventListener("change",_)}),Pn(()=>{o==null||o.removeEventListener("change",_),r==null||r.destroy()}),(g,p)=>(Me(),kn(ma,{to:"body"},[N("div",h1,[N("canvas",{ref_key:"canvas",ref:t,class:"v18-res-canvas"},null,512),(Me(!0),Re(ft,null,on(i.value,d=>(Me(),Re("div",{key:d.id,class:Je(["v18-wave",d.tier]),style:ti({left:`${d.x}px`,top:`${d.y}px`})},[d.tier!=="small"?(Me(),Re("span",p1)):Jt("",!0),d.tier==="big"?(Me(),Re("span",m1)):Jt("",!0),N("span",g1,De(d.label),1)],6))),128))])]))}}),v1=Ft(_1,[["__scopeId","data-v-2ffd08f4"]]),x1={key:0,class:"game-view"},M1={class:"board-stage"},y1=["aria-expanded"],S1={class:"hud"},E1={class:"top"},b1={class:"bottom"},T1={key:1,class:"empty"},w1=It({__name:"GameView",setup(n){const e=kt(),t=We(!1);return(i,r)=>bt(e).game!==null?(Me(),Re("div",x1,[N("div",M1,[Et(Sb),Et(CT),Et(bT)]),Et(u1),Et(v1),Et(d1),Et(yT),N("button",{class:"side-toggle",type:"button","aria-expanded":t.value,onClick:r[0]||(r[0]=s=>t.value=!t.value)},De(t.value?"收起面板":"战况 / 任务"),9,y1),N("div",S1,[N("div",E1,[Et(Ib)]),N("div",{class:Je(["left",{open:t.value}])},[Et(jT)],2),N("div",{class:Je(["right",{open:t.value}])},[Et(VT)],2),N("div",b1,[Et(gT)])]),Et(s1)])):(Me(),Re("div",T1,"尚未开始对局"))}}),A1=Ft(w1,[["__scopeId","data-v-8cf3615b"]]),R1={class:"settings"},C1={class:"card panel"},P1={class:"rows"},L1={class:"row"},D1={class:"choices"},U1={class:"row"},I1={class:"toggle-text"},N1={class:"row"},F1=It({__name:"SettingsView",setup(n){const e=kt();function t(){const i=e.settings.sound;e.toggleSound(),!i&&e.settings.sound&&Qr("select")}return(i,r)=>(Me(),Re("div",R1,[r[9]||(r[9]=N("div",{class:"nebula","aria-hidden":"true"},null,-1)),N("div",C1,[r[7]||(r[7]=N("header",{class:"card-head"},[N("p",{class:"eyebrow"},"SETTINGS"),N("h2",null,"设置"),N("p",{class:"sub"},"观星台的偏好与存档管理")],-1)),N("div",P1,[N("div",L1,[r[3]||(r[3]=N("div",{class:"row-label"},[N("span",{class:"row-title"},"画质档位"),N("small",null,"低画质关闭高像素比与粒子爆发")],-1)),N("div",D1,[N("button",{type:"button",class:Je({active:bt(e).settings.quality==="high"}),onClick:r[0]||(r[0]=s=>bt(e).setQuality("high"))},"高",2),N("button",{type:"button",class:Je({active:bt(e).settings.quality==="low"}),onClick:r[1]||(r[1]=s=>bt(e).setQuality("low"))},"低",2)])]),N("div",U1,[r[5]||(r[5]=N("div",{class:"row-label"},[N("span",{class:"row-title"},"音效提示"),N("small",null,"合成音效，开启时试听一声")],-1)),N("button",{class:Je(["toggle",{on:bt(e).settings.sound}]),type:"button",onClick:t},[r[4]||(r[4]=N("span",{class:"toggle-dot"},null,-1)),N("span",I1,De(bt(e).settings.sound?"开启":"关闭"),1)],2)]),N("div",N1,[r[6]||(r[6]=N("div",{class:"row-label"},[N("span",{class:"row-title"},"存档与进度"),N("small",null,"清除本地存档、解锁与最佳成绩")],-1)),N("button",{class:"reset-btn",type:"button",onClick:r[2]||(r[2]=s=>bt(e).resetAll())},"重置全部进度")])]),r[8]||(r[8]=N("p",{class:"note"},"存档使用 localStorage：star-pact.save.v1 / progress.v1 / settings.v1。重置不可撤销。",-1))])]))}}),O1=Ft(F1,[["__scopeId","data-v-b3625614"]]),B1={class:"score-info"},k1={class:"card panel"},z1=It({__name:"ScoreInfoView",setup(n){const e=[{item:"必做：着色器效果",done:"已实现",where:"src/render/shaders/*（6 个 GLSL ES 1.0 文件）",commit:"cae0284 feat(render)"},{item:"必做：完整可交互系统",done:"已实现",where:"src/core/* + src/ui/views/GameView.vue + src/state/store.ts",commit:"fa030e7 feat(core)"},{item:"加分：Git 多次提交",done:"已实现",where:"本地仓库历史（≥8 次规范提交）",commit:"git log --oneline"},{item:"可选：数据存储",done:"已实现",where:"src/state/persist.ts（localStorage 存档/读档/解锁）",commit:"阶段 7 提交"},{item:"终极：联机对战",done:"按最终要求不实现",where:"docs/GDD.md 备注",commit:"—"}];return(t,i)=>(Me(),Re("div",B1,[N("div",k1,[i[1]||(i[1]=N("h2",null,"课程作业评分信息",-1)),N("table",null,[i[0]||(i[0]=N("thead",null,[N("tr",null,[N("th",null,"评分项"),N("th",null,"状态"),N("th",null,"实现位置"),N("th",null,"提交")])],-1)),N("tbody",null,[(Me(),Re(ft,null,on(e,r=>N("tr",{key:r.item},[N("td",null,De(r.item),1),N("td",{class:Je(r.done==="已实现"?"ok":"muted")},De(r.done),3),N("td",null,[N("code",null,De(r.where),1)]),N("td",null,[N("code",null,De(r.commit),1)])])),64))])]),i[2]||(i[2]=Lr('<h3 data-v-173c5fb7>作业提交表字段（截图留存）</h3><table data-v-173c5fb7><thead data-v-173c5fb7><tr data-v-173c5fb7><th data-v-173c5fb7>项目名称</th><th data-v-173c5fb7>是否使用Git</th><th data-v-173c5fb7>代码托管平台</th><th data-v-173c5fb7>Git仓库链接</th><th data-v-173c5fb7>是否制作着色器</th><th data-v-173c5fb7>着色器说明</th><th data-v-173c5fb7>是否上线</th><th data-v-173c5fb7>上线链接</th></tr></thead><tbody data-v-173c5fb7><tr data-v-173c5fb7><td data-v-173c5fb7>星轨契约 Star Pact</td><td data-v-173c5fb7>是</td><td data-v-173c5fb7>GitHub</td><td data-v-173c5fb7>待填写</td><td data-v-173c5fb7>是</td><td data-v-173c5fb7>FBM 星云 / Fresnel 全息 / 流光连线</td><td data-v-173c5fb7>待填写</td><td data-v-173c5fb7>待填写</td></tr></tbody></table><p class="note" data-v-173c5fb7>完整映射与截图见 docs/评分信息表.md。</p>',3))])]))}}),H1=Ft(z1,[["__scopeId","data-v-173c5fb7"]]),V1={class:"app-root"},G1=It({__name:"App",setup(n){const e=kt(),t=ke(()=>e.route);Cn(()=>{e.restoreSettings(),Q_()}),Zt(()=>e.settings.sound,r=>ev(r),{immediate:!0});function i(){e.setRoute("menu")}return(r,s)=>(Me(),Re("div",V1,[t.value==="menu"?(Me(),kn(vv,{key:0})):t.value==="levels"?(Me(),kn(Gv,{key:1})):t.value==="game"?(Me(),kn(A1,{key:2})):t.value==="settings"?(Me(),kn(O1,{key:3})):t.value==="score"?(Me(),kn(H1,{key:4})):Jt("",!0),t.value!=="menu"?(Me(),Re("button",{key:5,class:"back-fab",type:"button",onClick:i},"返回主菜单")):Jt("",!0)]))}}),Cp=h_(G1);Cp.use(g_());Cp.mount("#app");
