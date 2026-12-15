var ch=Object.defineProperty;var hh=(i,e,t)=>e in i?ch(i,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):i[e]=t;var se=(i,e,t)=>hh(i,typeof e!="symbol"?e+"":e,t);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const oo="170",Vi={ROTATE:0,DOLLY:1,PAN:2},Bi={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},uh=0,Do=1,dh=2,rc=1,fh=2,Tn=3,Dn=0,zt=1,gn=2,Yn=0,Wi=1,bs=2,Uo=3,Io=4,ph=5,ci=100,mh=101,gh=102,yh=103,_h=104,vh=200,bh=201,xh=202,wh=203,ya=204,_a=205,Sh=206,Mh=207,Eh=208,Th=209,Ah=210,Rh=211,Ch=212,Ph=213,kh=214,va=0,ba=1,xa=2,ji=3,wa=4,Sa=5,Ma=6,Ea=7,ac=0,Lh=1,Dh=2,$n=0,Uh=1,Ih=2,Nh=3,Fh=4,Oh=5,zh=6,Bh=7,oc=300,Yi=301,$i=302,Ta=303,Aa=304,Pr=306,Ra=1e3,ui=1001,Ca=1002,on=1003,Hh=1004,Us=1005,$t=1006,Ir=1007,qn=1008,Un=1009,lc=1010,cc=1011,xs=1012,lo=1013,gi=1014,Cn=1015,As=1016,co=1017,ho=1018,Ki=1020,hc=35902,uc=1021,dc=1022,rn=1023,fc=1024,pc=1025,Xi=1026,Zi=1027,mc=1028,uo=1029,gc=1030,fo=1031,po=1033,pr=33776,mr=33777,gr=33778,yr=33779,Pa=35840,ka=35841,La=35842,Da=35843,Ua=36196,Ia=37492,Na=37496,Fa=37808,Oa=37809,za=37810,Ba=37811,Ha=37812,Ga=37813,Va=37814,Wa=37815,Xa=37816,qa=37817,ja=37818,Ya=37819,$a=37820,Ka=37821,_r=36492,Za=36494,Ja=36495,yc=36283,Qa=36284,eo=36285,to=36286,Gh=3200,Vh=3201,Wh=0,Xh=1,Xn="",St="srgb",Qi="srgb-linear",kr="linear",et="srgb",xi=7680,No=519,qh=512,jh=513,Yh=514,_c=515,$h=516,Kh=517,Zh=518,Jh=519,Fo=35044,Oo="300 es",Pn=2e3,xr=2001;class vi{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const s=this._listeners[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const n=this._listeners[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}}const Et=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let zo=1234567;const _s=Math.PI/180,ws=180/Math.PI;function es(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Et[i&255]+Et[i>>8&255]+Et[i>>16&255]+Et[i>>24&255]+"-"+Et[e&255]+Et[e>>8&255]+"-"+Et[e>>16&15|64]+Et[e>>24&255]+"-"+Et[t&63|128]+Et[t>>8&255]+"-"+Et[t>>16&255]+Et[t>>24&255]+Et[n&255]+Et[n>>8&255]+Et[n>>16&255]+Et[n>>24&255]).toLowerCase()}function Rt(i,e,t){return Math.max(e,Math.min(t,i))}function mo(i,e){return(i%e+e)%e}function Qh(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function eu(i,e,t){return i!==e?(t-i)/(e-i):0}function vs(i,e,t){return(1-t)*i+t*e}function tu(i,e,t,n){return vs(i,e,1-Math.exp(-t*n))}function nu(i,e=1){return e-Math.abs(mo(i,e*2)-e)}function iu(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function su(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function ru(i,e){return i+Math.floor(Math.random()*(e-i+1))}function au(i,e){return i+Math.random()*(e-i)}function ou(i){return i*(.5-Math.random())}function lu(i){i!==void 0&&(zo=i);let e=zo+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function cu(i){return i*_s}function hu(i){return i*ws}function uu(i){return(i&i-1)===0&&i!==0}function du(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function fu(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function pu(i,e,t,n,s){const r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),h=a((e+n)/2),u=r((e-n)/2),d=a((e-n)/2),p=r((n-e)/2),g=a((n-e)/2);switch(s){case"XYX":i.set(o*h,l*u,l*d,o*c);break;case"YZY":i.set(l*d,o*h,l*u,o*c);break;case"ZXZ":i.set(l*u,l*d,o*h,o*c);break;case"XZX":i.set(o*h,l*g,l*p,o*c);break;case"YXY":i.set(l*p,o*h,l*g,o*c);break;case"ZYZ":i.set(l*g,l*p,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function zi(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Pt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const no={DEG2RAD:_s,RAD2DEG:ws,generateUUID:es,clamp:Rt,euclideanModulo:mo,mapLinear:Qh,inverseLerp:eu,lerp:vs,damp:tu,pingpong:nu,smoothstep:iu,smootherstep:su,randInt:ru,randFloat:au,randFloatSpread:ou,seededRandom:lu,degToRad:cu,radToDeg:hu,isPowerOfTwo:uu,ceilPowerOfTwo:du,floorPowerOfTwo:fu,setQuaternionFromProperEuler:pu,normalize:Pt,denormalize:zi};class Oe{constructor(e=0,t=0){Oe.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Rt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ie{constructor(e,t,n,s,r,a,o,l,c){Ie.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){const h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],p=n[5],g=n[8],y=s[0],m=s[3],f=s[6],T=s[1],E=s[4],_=s[7],F=s[2],R=s[5],A=s[8];return r[0]=a*y+o*T+l*F,r[3]=a*m+o*E+l*R,r[6]=a*f+o*_+l*A,r[1]=c*y+h*T+u*F,r[4]=c*m+h*E+u*R,r[7]=c*f+h*_+u*A,r[2]=d*y+p*T+g*F,r[5]=d*m+p*E+g*R,r[8]=d*f+p*_+g*A,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,d=o*l-h*r,p=c*r-a*l,g=t*u+n*d+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const y=1/g;return e[0]=u*y,e[1]=(s*c-h*n)*y,e[2]=(o*n-s*a)*y,e[3]=d*y,e[4]=(h*t-s*l)*y,e[5]=(s*r-o*t)*y,e[6]=p*y,e[7]=(n*l-c*t)*y,e[8]=(a*t-n*r)*y,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Nr.makeScale(e,t)),this}rotate(e){return this.premultiply(Nr.makeRotation(-e)),this}translate(e,t){return this.premultiply(Nr.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Nr=new Ie;function vc(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function wr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function mu(){const i=wr("canvas");return i.style.display="block",i}const Bo={};function ms(i){i in Bo||(Bo[i]=!0,console.warn(i))}function gu(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function yu(i){const e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function _u(i){const e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const je={enabled:!0,workingColorSpace:Qi,spaces:{},convert:function(i,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===et&&(i.r=kn(i.r),i.g=kn(i.g),i.b=kn(i.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(i.applyMatrix3(this.spaces[e].toXYZ),i.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===et&&(i.r=qi(i.r),i.g=qi(i.g),i.b=qi(i.b))),i},fromWorkingColorSpace:function(i,e){return this.convert(i,this.workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Xn?kr:this.spaces[i].transfer},getLuminanceCoefficients:function(i,e=this.workingColorSpace){return i.fromArray(this.spaces[e].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,e,t){return i.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function kn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function qi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}const Ho=[.64,.33,.3,.6,.15,.06],Go=[.2126,.7152,.0722],Vo=[.3127,.329],Wo=new Ie().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Xo=new Ie().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);je.define({[Qi]:{primaries:Ho,whitePoint:Vo,transfer:kr,toXYZ:Wo,fromXYZ:Xo,luminanceCoefficients:Go,workingColorSpaceConfig:{unpackColorSpace:St},outputColorSpaceConfig:{drawingBufferColorSpace:St}},[St]:{primaries:Ho,whitePoint:Vo,transfer:et,toXYZ:Wo,fromXYZ:Xo,luminanceCoefficients:Go,outputColorSpaceConfig:{drawingBufferColorSpace:St}}});let wi;class vu{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{wi===void 0&&(wi=wr("canvas")),wi.width=e.width,wi.height=e.height;const n=wi.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=wi}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=wr("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=kn(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(kn(t[n]/255)*255):t[n]=kn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let bu=0;class bc{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:bu++}),this.uuid=es(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Fr(s[a].image)):r.push(Fr(s[a]))}else r=Fr(s);n.url=r}return t||(e.images[this.uuid]=n),n}}function Fr(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?vu.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let xu=0;class Ut extends vi{constructor(e=Ut.DEFAULT_IMAGE,t=Ut.DEFAULT_MAPPING,n=ui,s=ui,r=$t,a=qn,o=rn,l=Un,c=Ut.DEFAULT_ANISOTROPY,h=Xn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:xu++}),this.uuid=es(),this.name="",this.source=new bc(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Oe(0,0),this.repeat=new Oe(1,1),this.center=new Oe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ie,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==oc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ra:e.x=e.x-Math.floor(e.x);break;case ui:e.x=e.x<0?0:1;break;case Ca:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ra:e.y=e.y-Math.floor(e.y);break;case ui:e.y=e.y<0?0:1;break;case Ca:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Ut.DEFAULT_IMAGE=null;Ut.DEFAULT_MAPPING=oc;Ut.DEFAULT_ANISOTROPY=1;class mt{constructor(e=0,t=0,n=0,s=1){mt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r;const l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],p=l[5],g=l[9],y=l[2],m=l[6],f=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-y)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+y)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const E=(c+1)/2,_=(p+1)/2,F=(f+1)/2,R=(h+d)/4,A=(u+y)/4,L=(g+m)/4;return E>_&&E>F?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=R/n,r=A/n):_>F?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=R/s,r=L/s):F<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(F),n=A/r,s=L/r),this.set(n,s,r,t),this}let T=Math.sqrt((m-g)*(m-g)+(u-y)*(u-y)+(d-h)*(d-h));return Math.abs(T)<.001&&(T=1),this.x=(m-g)/T,this.y=(u-y)/T,this.z=(d-h)/T,this.w=Math.acos((c+p+f-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class wu extends vi{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new mt(0,0,e,t),this.scissorTest=!1,this.viewport=new mt(0,0,e,t);const s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:$t,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new Ut(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new bc(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class yi extends wu{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class xc extends Ut{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=on,this.minFilter=on,this.wrapR=ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Su extends Ut{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=on,this.minFilter=on,this.wrapR=ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class _n{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3];const d=r[a+0],p=r[a+1],g=r[a+2],y=r[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(o===1){e[t+0]=d,e[t+1]=p,e[t+2]=g,e[t+3]=y;return}if(u!==y||l!==d||c!==p||h!==g){let m=1-o;const f=l*d+c*p+h*g+u*y,T=f>=0?1:-1,E=1-f*f;if(E>Number.EPSILON){const F=Math.sqrt(E),R=Math.atan2(F,f*T);m=Math.sin(m*R)/F,o=Math.sin(o*R)/F}const _=o*T;if(l=l*m+d*_,c=c*m+p*_,h=h*m+g*_,u=u*m+y*_,m===1-o){const F=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=F,c*=F,h*=F,u*=F}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){const o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],d=r[a+1],p=r[a+2],g=r[a+3];return e[t]=o*g+h*u+l*p-c*d,e[t+1]=l*g+h*d+c*u-o*p,e[t+2]=c*g+h*p+o*d-l*u,e[t+3]=h*g-o*u-l*d-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),d=l(n/2),p=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u-d*p*g;break;case"YXZ":this._x=d*h*u+c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u+d*p*g;break;case"ZXY":this._x=d*h*u-c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u-d*p*g;break;case"ZYX":this._x=d*h*u-c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u+d*p*g;break;case"YZX":this._x=d*h*u+c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u-d*p*g;break;case"XZY":this._x=d*h*u-c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u+d*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+o+u;if(d>0){const p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(n>o&&n>u){const p=2*Math.sqrt(1+n-o-u);this._w=(h-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>u){const p=2*Math.sqrt(1+o-n-u);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+h)/p}else{const p=2*Math.sqrt(1+u-n-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Rt(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,s=this._y,r=this._z,a=this._w;let o=a*e._w+n*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;const l=1-o*o;if(l<=Number.EPSILON){const p=1-t;return this._w=p*a+t*this._w,this._x=p*n+t*this._x,this._y=p*s+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class k{constructor(e=0,t=0,n=0){k.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(qo.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(qo.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),u=2*(r*n-a*t);return this.x=t+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Or.copy(this).projectOnVector(e),this.sub(Or)}reflect(e){return this.sub(Or.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Rt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Or=new k,qo=new _n;class Rs{constructor(e=new k(1/0,1/0,1/0),t=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Qt.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Qt.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Qt.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Qt):Qt.fromBufferAttribute(r,a),Qt.applyMatrix4(e.matrixWorld),this.expandByPoint(Qt);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Is.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Is.copy(n.boundingBox)),Is.applyMatrix4(e.matrixWorld),this.union(Is)}const s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Qt),Qt.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(os),Ns.subVectors(this.max,os),Si.subVectors(e.a,os),Mi.subVectors(e.b,os),Ei.subVectors(e.c,os),zn.subVectors(Mi,Si),Bn.subVectors(Ei,Mi),Qn.subVectors(Si,Ei);let t=[0,-zn.z,zn.y,0,-Bn.z,Bn.y,0,-Qn.z,Qn.y,zn.z,0,-zn.x,Bn.z,0,-Bn.x,Qn.z,0,-Qn.x,-zn.y,zn.x,0,-Bn.y,Bn.x,0,-Qn.y,Qn.x,0];return!zr(t,Si,Mi,Ei,Ns)||(t=[1,0,0,0,1,0,0,0,1],!zr(t,Si,Mi,Ei,Ns))?!1:(Fs.crossVectors(zn,Bn),t=[Fs.x,Fs.y,Fs.z],zr(t,Si,Mi,Ei,Ns))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Qt).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Qt).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(xn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),xn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),xn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),xn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),xn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),xn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),xn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),xn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(xn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const xn=[new k,new k,new k,new k,new k,new k,new k,new k],Qt=new k,Is=new Rs,Si=new k,Mi=new k,Ei=new k,zn=new k,Bn=new k,Qn=new k,os=new k,Ns=new k,Fs=new k,ei=new k;function zr(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ei.fromArray(i,r);const o=s.x*Math.abs(ei.x)+s.y*Math.abs(ei.y)+s.z*Math.abs(ei.z),l=e.dot(ei),c=t.dot(ei),h=n.dot(ei);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const Mu=new Rs,ls=new k,Br=new k;class Cs{constructor(e=new k,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Mu.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ls.subVectors(e,this.center);const t=ls.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(ls,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Br.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ls.copy(e.center).add(Br)),this.expandByPoint(ls.copy(e.center).sub(Br))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const wn=new k,Hr=new k,Os=new k,Hn=new k,Gr=new k,zs=new k,Vr=new k;class Ps{constructor(e=new k,t=new k(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,wn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=wn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(wn.copy(this.origin).addScaledVector(this.direction,t),wn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Hr.copy(e).add(t).multiplyScalar(.5),Os.copy(t).sub(e).normalize(),Hn.copy(this.origin).sub(Hr);const r=e.distanceTo(t)*.5,a=-this.direction.dot(Os),o=Hn.dot(this.direction),l=-Hn.dot(Os),c=Hn.lengthSq(),h=Math.abs(1-a*a);let u,d,p,g;if(h>0)if(u=a*l-o,d=a*o-l,g=r*h,u>=0)if(d>=-g)if(d<=g){const y=1/h;u*=y,d*=y,p=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),p=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Hr).addScaledVector(Os,d),p}intersectSphere(e,t){wn.subVectors(e.center,this.origin);const n=wn.dot(this.direction),s=wn.dot(wn)-n*n,r=e.radius*e.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,wn)!==null}intersectTriangle(e,t,n,s,r){Gr.subVectors(t,e),zs.subVectors(n,e),Vr.crossVectors(Gr,zs);let a=this.direction.dot(Vr),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Hn.subVectors(this.origin,e);const l=o*this.direction.dot(zs.crossVectors(Hn,zs));if(l<0)return null;const c=o*this.direction.dot(Gr.cross(Hn));if(c<0||l+c>a)return null;const h=-o*Hn.dot(Vr);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ut{constructor(e,t,n,s,r,a,o,l,c,h,u,d,p,g,y,m){ut.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,u,d,p,g,y,m)}set(e,t,n,s,r,a,o,l,c,h,u,d,p,g,y,m){const f=this.elements;return f[0]=e,f[4]=t,f[8]=n,f[12]=s,f[1]=r,f[5]=a,f[9]=o,f[13]=l,f[2]=c,f[6]=h,f[10]=u,f[14]=d,f[3]=p,f[7]=g,f[11]=y,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ut().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,s=1/Ti.setFromMatrixColumn(e,0).length(),r=1/Ti.setFromMatrixColumn(e,1).length(),a=1/Ti.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){const d=a*h,p=a*u,g=o*h,y=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=p+g*c,t[5]=d-y*c,t[9]=-o*l,t[2]=y-d*c,t[6]=g+p*c,t[10]=a*l}else if(e.order==="YXZ"){const d=l*h,p=l*u,g=c*h,y=c*u;t[0]=d+y*o,t[4]=g*o-p,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=p*o-g,t[6]=y+d*o,t[10]=a*l}else if(e.order==="ZXY"){const d=l*h,p=l*u,g=c*h,y=c*u;t[0]=d-y*o,t[4]=-a*u,t[8]=g+p*o,t[1]=p+g*o,t[5]=a*h,t[9]=y-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const d=a*h,p=a*u,g=o*h,y=o*u;t[0]=l*h,t[4]=g*c-p,t[8]=d*c+y,t[1]=l*u,t[5]=y*c+d,t[9]=p*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const d=a*l,p=a*c,g=o*l,y=o*c;t[0]=l*h,t[4]=y-d*u,t[8]=g*u+p,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=p*u+g,t[10]=d-y*u}else if(e.order==="XZY"){const d=a*l,p=a*c,g=o*l,y=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+y,t[5]=a*h,t[9]=p*u-g,t[2]=g*u-p,t[6]=o*h,t[10]=y*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Eu,e,Tu)}lookAt(e,t,n){const s=this.elements;return Ht.subVectors(e,t),Ht.lengthSq()===0&&(Ht.z=1),Ht.normalize(),Gn.crossVectors(n,Ht),Gn.lengthSq()===0&&(Math.abs(n.z)===1?Ht.x+=1e-4:Ht.z+=1e-4,Ht.normalize(),Gn.crossVectors(n,Ht)),Gn.normalize(),Bs.crossVectors(Ht,Gn),s[0]=Gn.x,s[4]=Bs.x,s[8]=Ht.x,s[1]=Gn.y,s[5]=Bs.y,s[9]=Ht.y,s[2]=Gn.z,s[6]=Bs.z,s[10]=Ht.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],p=n[13],g=n[2],y=n[6],m=n[10],f=n[14],T=n[3],E=n[7],_=n[11],F=n[15],R=s[0],A=s[4],L=s[8],w=s[12],v=s[1],C=s[5],X=s[9],B=s[13],j=s[2],K=s[6],Y=s[10],q=s[14],V=s[3],he=s[7],S=s[11],O=s[15];return r[0]=a*R+o*v+l*j+c*V,r[4]=a*A+o*C+l*K+c*he,r[8]=a*L+o*X+l*Y+c*S,r[12]=a*w+o*B+l*q+c*O,r[1]=h*R+u*v+d*j+p*V,r[5]=h*A+u*C+d*K+p*he,r[9]=h*L+u*X+d*Y+p*S,r[13]=h*w+u*B+d*q+p*O,r[2]=g*R+y*v+m*j+f*V,r[6]=g*A+y*C+m*K+f*he,r[10]=g*L+y*X+m*Y+f*S,r[14]=g*w+y*B+m*q+f*O,r[3]=T*R+E*v+_*j+F*V,r[7]=T*A+E*C+_*K+F*he,r[11]=T*L+E*X+_*Y+F*S,r[15]=T*w+E*B+_*q+F*O,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],p=e[14],g=e[3],y=e[7],m=e[11],f=e[15];return g*(+r*l*u-s*c*u-r*o*d+n*c*d+s*o*p-n*l*p)+y*(+t*l*p-t*c*d+r*a*d-s*a*p+s*c*h-r*l*h)+m*(+t*c*u-t*o*p-r*a*u+n*a*p+r*o*h-n*c*h)+f*(-s*o*h-t*l*u+t*o*d+s*a*u-n*a*d+n*l*h)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],p=e[11],g=e[12],y=e[13],m=e[14],f=e[15],T=u*m*c-y*d*c+y*l*p-o*m*p-u*l*f+o*d*f,E=g*d*c-h*m*c-g*l*p+a*m*p+h*l*f-a*d*f,_=h*y*c-g*u*c+g*o*p-a*y*p-h*o*f+a*u*f,F=g*u*l-h*y*l-g*o*d+a*y*d+h*o*m-a*u*m,R=t*T+n*E+s*_+r*F;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/R;return e[0]=T*A,e[1]=(y*d*r-u*m*r-y*s*p+n*m*p+u*s*f-n*d*f)*A,e[2]=(o*m*r-y*l*r+y*s*c-n*m*c-o*s*f+n*l*f)*A,e[3]=(u*l*r-o*d*r-u*s*c+n*d*c+o*s*p-n*l*p)*A,e[4]=E*A,e[5]=(h*m*r-g*d*r+g*s*p-t*m*p-h*s*f+t*d*f)*A,e[6]=(g*l*r-a*m*r-g*s*c+t*m*c+a*s*f-t*l*f)*A,e[7]=(a*d*r-h*l*r+h*s*c-t*d*c-a*s*p+t*l*p)*A,e[8]=_*A,e[9]=(g*u*r-h*y*r-g*n*p+t*y*p+h*n*f-t*u*f)*A,e[10]=(a*y*r-g*o*r+g*n*c-t*y*c-a*n*f+t*o*f)*A,e[11]=(h*o*r-a*u*r-h*n*c+t*u*c+a*n*p-t*o*p)*A,e[12]=F*A,e[13]=(h*y*s-g*u*s+g*n*d-t*y*d-h*n*m+t*u*m)*A,e[14]=(g*o*s-a*y*s-g*n*l+t*y*l+a*n*m-t*o*m)*A,e[15]=(a*u*s-h*o*s+h*n*l-t*u*l-a*n*d+t*o*d)*A,this}scale(e){const t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,u=o+o,d=r*c,p=r*h,g=r*u,y=a*h,m=a*u,f=o*u,T=l*c,E=l*h,_=l*u,F=n.x,R=n.y,A=n.z;return s[0]=(1-(y+f))*F,s[1]=(p+_)*F,s[2]=(g-E)*F,s[3]=0,s[4]=(p-_)*R,s[5]=(1-(d+f))*R,s[6]=(m+T)*R,s[7]=0,s[8]=(g+E)*A,s[9]=(m-T)*A,s[10]=(1-(d+y))*A,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;let r=Ti.set(s[0],s[1],s[2]).length();const a=Ti.set(s[4],s[5],s[6]).length(),o=Ti.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],en.copy(this);const c=1/r,h=1/a,u=1/o;return en.elements[0]*=c,en.elements[1]*=c,en.elements[2]*=c,en.elements[4]*=h,en.elements[5]*=h,en.elements[6]*=h,en.elements[8]*=u,en.elements[9]*=u,en.elements[10]*=u,t.setFromRotationMatrix(en),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,s,r,a,o=Pn){const l=this.elements,c=2*r/(t-e),h=2*r/(n-s),u=(t+e)/(t-e),d=(n+s)/(n-s);let p,g;if(o===Pn)p=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===xr)p=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Pn){const l=this.elements,c=1/(t-e),h=1/(n-s),u=1/(a-r),d=(t+e)*c,p=(n+s)*h;let g,y;if(o===Pn)g=(a+r)*u,y=-2*u;else if(o===xr)g=r*u,y=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=y,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const Ti=new k,en=new ut,Eu=new k(0,0,0),Tu=new k(1,1,1),Gn=new k,Bs=new k,Ht=new k,jo=new ut,Yo=new _n;class In{constructor(e=0,t=0,n=0,s=In.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(Rt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Rt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Rt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Rt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Rt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Rt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return jo.makeRotationFromQuaternion(e),this.setFromRotationMatrix(jo,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Yo.setFromEuler(this),this.setFromQuaternion(Yo,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}In.DEFAULT_ORDER="XYZ";class go{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Au=0;const $o=new k,Ai=new _n,Sn=new ut,Hs=new k,cs=new k,Ru=new k,Cu=new _n,Ko=new k(1,0,0),Zo=new k(0,1,0),Jo=new k(0,0,1),Qo={type:"added"},Pu={type:"removed"},Ri={type:"childadded",child:null},Wr={type:"childremoved",child:null};class It extends vi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Au++}),this.uuid=es(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=It.DEFAULT_UP.clone();const e=new k,t=new In,n=new _n,s=new k(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ut},normalMatrix:{value:new Ie}}),this.matrix=new ut,this.matrixWorld=new ut,this.matrixAutoUpdate=It.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=It.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new go,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ai.setFromAxisAngle(e,t),this.quaternion.multiply(Ai),this}rotateOnWorldAxis(e,t){return Ai.setFromAxisAngle(e,t),this.quaternion.premultiply(Ai),this}rotateX(e){return this.rotateOnAxis(Ko,e)}rotateY(e){return this.rotateOnAxis(Zo,e)}rotateZ(e){return this.rotateOnAxis(Jo,e)}translateOnAxis(e,t){return $o.copy(e).applyQuaternion(this.quaternion),this.position.add($o.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ko,e)}translateY(e){return this.translateOnAxis(Zo,e)}translateZ(e){return this.translateOnAxis(Jo,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Sn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Hs.copy(e):Hs.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),cs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Sn.lookAt(cs,Hs,this.up):Sn.lookAt(Hs,cs,this.up),this.quaternion.setFromRotationMatrix(Sn),s&&(Sn.extractRotation(s.matrixWorld),Ai.setFromRotationMatrix(Sn),this.quaternion.premultiply(Ai.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Qo),Ri.child=e,this.dispatchEvent(Ri),Ri.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Pu),Wr.child=e,this.dispatchEvent(Wr),Wr.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Sn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Sn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Sn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Qo),Ri.child=e,this.dispatchEvent(Ri),Ri.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(cs,e,Ru),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(cs,Cu,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),p=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}}It.DEFAULT_UP=new k(0,1,0);It.DEFAULT_MATRIX_AUTO_UPDATE=!0;It.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const tn=new k,Mn=new k,Xr=new k,En=new k,Ci=new k,Pi=new k,el=new k,qr=new k,jr=new k,Yr=new k,$r=new mt,Kr=new mt,Zr=new mt;class sn{constructor(e=new k,t=new k,n=new k){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),tn.subVectors(e,t),s.cross(tn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){tn.subVectors(s,t),Mn.subVectors(n,t),Xr.subVectors(e,t);const a=tn.dot(tn),o=tn.dot(Mn),l=tn.dot(Xr),c=Mn.dot(Mn),h=Mn.dot(Xr),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;const d=1/u,p=(c*l-o*h)*d,g=(a*h-o*l)*d;return r.set(1-p-g,g,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,En)===null?!1:En.x>=0&&En.y>=0&&En.x+En.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,En)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,En.x),l.addScaledVector(a,En.y),l.addScaledVector(o,En.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return $r.setScalar(0),Kr.setScalar(0),Zr.setScalar(0),$r.fromBufferAttribute(e,t),Kr.fromBufferAttribute(e,n),Zr.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector($r,r.x),a.addScaledVector(Kr,r.y),a.addScaledVector(Zr,r.z),a}static isFrontFacing(e,t,n,s){return tn.subVectors(n,t),Mn.subVectors(e,t),tn.cross(Mn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return tn.subVectors(this.c,this.b),Mn.subVectors(this.a,this.b),tn.cross(Mn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return sn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return sn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return sn.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return sn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return sn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,r=this.c;let a,o;Ci.subVectors(s,n),Pi.subVectors(r,n),qr.subVectors(e,n);const l=Ci.dot(qr),c=Pi.dot(qr);if(l<=0&&c<=0)return t.copy(n);jr.subVectors(e,s);const h=Ci.dot(jr),u=Pi.dot(jr);if(h>=0&&u<=h)return t.copy(s);const d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(n).addScaledVector(Ci,a);Yr.subVectors(e,r);const p=Ci.dot(Yr),g=Pi.dot(Yr);if(g>=0&&p<=g)return t.copy(r);const y=p*c-l*g;if(y<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(Pi,o);const m=h*g-p*u;if(m<=0&&u-h>=0&&p-g>=0)return el.subVectors(r,s),o=(u-h)/(u-h+(p-g)),t.copy(s).addScaledVector(el,o);const f=1/(m+y+d);return a=y*f,o=d*f,t.copy(n).addScaledVector(Ci,a).addScaledVector(Pi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const wc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Vn={h:0,s:0,l:0},Gs={h:0,s:0,l:0};function Jr(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class ze{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=St){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,je.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=je.workingColorSpace){return this.r=e,this.g=t,this.b=n,je.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=je.workingColorSpace){if(e=mo(e,1),t=Rt(t,0,1),n=Rt(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Jr(a,r,e+1/3),this.g=Jr(a,r,e),this.b=Jr(a,r,e-1/3)}return je.toWorkingColorSpace(this,s),this}setStyle(e,t=St){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=St){const n=wc[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=kn(e.r),this.g=kn(e.g),this.b=kn(e.b),this}copyLinearToSRGB(e){return this.r=qi(e.r),this.g=qi(e.g),this.b=qi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=St){return je.fromWorkingColorSpace(Tt.copy(this),e),Math.round(Rt(Tt.r*255,0,255))*65536+Math.round(Rt(Tt.g*255,0,255))*256+Math.round(Rt(Tt.b*255,0,255))}getHexString(e=St){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=je.workingColorSpace){je.fromWorkingColorSpace(Tt.copy(this),t);const n=Tt.r,s=Tt.g,r=Tt.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=je.workingColorSpace){return je.fromWorkingColorSpace(Tt.copy(this),t),e.r=Tt.r,e.g=Tt.g,e.b=Tt.b,e}getStyle(e=St){je.fromWorkingColorSpace(Tt.copy(this),e);const t=Tt.r,n=Tt.g,s=Tt.b;return e!==St?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Vn),this.setHSL(Vn.h+e,Vn.s+t,Vn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Vn),e.getHSL(Gs);const n=vs(Vn.h,Gs.h,t),s=vs(Vn.s,Gs.s,t),r=vs(Vn.l,Gs.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Tt=new ze;ze.NAMES=wc;let ku=0;class ts extends vi{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ku++}),this.uuid=es(),this.name="",this.blending=Wi,this.side=Dn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ya,this.blendDst=_a,this.blendEquation=ci,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ze(0,0,0),this.blendAlpha=0,this.depthFunc=ji,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=No,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=xi,this.stencilZFail=xi,this.stencilZPass=xi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Wi&&(n.blending=this.blending),this.side!==Dn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ya&&(n.blendSrc=this.blendSrc),this.blendDst!==_a&&(n.blendDst=this.blendDst),this.blendEquation!==ci&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ji&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==No&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==xi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==xi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==xi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(t){const r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Kn extends ts{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new In,this.combine=ac,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const gt=new k,Vs=new Oe;class Vt{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Fo,this.updateRanges=[],this.gpuType=Cn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Vs.fromBufferAttribute(this,t),Vs.applyMatrix3(e),this.setXY(t,Vs.x,Vs.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)gt.fromBufferAttribute(this,t),gt.applyMatrix3(e),this.setXYZ(t,gt.x,gt.y,gt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)gt.fromBufferAttribute(this,t),gt.applyMatrix4(e),this.setXYZ(t,gt.x,gt.y,gt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)gt.fromBufferAttribute(this,t),gt.applyNormalMatrix(e),this.setXYZ(t,gt.x,gt.y,gt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)gt.fromBufferAttribute(this,t),gt.transformDirection(e),this.setXYZ(t,gt.x,gt.y,gt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=zi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Pt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=zi(t,this.array)),t}setX(e,t){return this.normalized&&(t=Pt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=zi(t,this.array)),t}setY(e,t){return this.normalized&&(t=Pt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=zi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Pt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=zi(t,this.array)),t}setW(e,t){return this.normalized&&(t=Pt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Pt(t,this.array),n=Pt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Pt(t,this.array),n=Pt(n,this.array),s=Pt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Pt(t,this.array),n=Pt(n,this.array),s=Pt(s,this.array),r=Pt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Fo&&(e.usage=this.usage),e}}class Sc extends Vt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Mc extends Vt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class ln extends Vt{constructor(e,t,n){super(new Float32Array(e),t,n)}}let Lu=0;const qt=new ut,Qr=new It,ki=new k,Gt=new Rs,hs=new Rs,xt=new k;class Kt extends vi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Lu++}),this.uuid=es(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(vc(e)?Mc:Sc)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Ie().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return qt.makeRotationFromQuaternion(e),this.applyMatrix4(qt),this}rotateX(e){return qt.makeRotationX(e),this.applyMatrix4(qt),this}rotateY(e){return qt.makeRotationY(e),this.applyMatrix4(qt),this}rotateZ(e){return qt.makeRotationZ(e),this.applyMatrix4(qt),this}translate(e,t,n){return qt.makeTranslation(e,t,n),this.applyMatrix4(qt),this}scale(e,t,n){return qt.makeScale(e,t,n),this.applyMatrix4(qt),this}lookAt(e){return Qr.lookAt(e),Qr.updateMatrix(),this.applyMatrix4(Qr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ki).negate(),this.translate(ki.x,ki.y,ki.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,r=e.length;s<r;s++){const a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ln(n,3))}else{for(let n=0,s=t.count;n<s;n++){const r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Rs);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const r=t[n];Gt.setFromBufferAttribute(r),this.morphTargetsRelative?(xt.addVectors(this.boundingBox.min,Gt.min),this.boundingBox.expandByPoint(xt),xt.addVectors(this.boundingBox.max,Gt.max),this.boundingBox.expandByPoint(xt)):(this.boundingBox.expandByPoint(Gt.min),this.boundingBox.expandByPoint(Gt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Cs);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(e){const n=this.boundingSphere.center;if(Gt.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];hs.setFromBufferAttribute(o),this.morphTargetsRelative?(xt.addVectors(Gt.min,hs.min),Gt.expandByPoint(xt),xt.addVectors(Gt.max,hs.max),Gt.expandByPoint(xt)):(Gt.expandByPoint(hs.min),Gt.expandByPoint(hs.max))}Gt.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)xt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(xt));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)xt.fromBufferAttribute(o,c),l&&(ki.fromBufferAttribute(e,c),xt.add(ki)),s=Math.max(s,n.distanceToSquared(xt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Vt(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let L=0;L<n.count;L++)o[L]=new k,l[L]=new k;const c=new k,h=new k,u=new k,d=new Oe,p=new Oe,g=new Oe,y=new k,m=new k;function f(L,w,v){c.fromBufferAttribute(n,L),h.fromBufferAttribute(n,w),u.fromBufferAttribute(n,v),d.fromBufferAttribute(r,L),p.fromBufferAttribute(r,w),g.fromBufferAttribute(r,v),h.sub(c),u.sub(c),p.sub(d),g.sub(d);const C=1/(p.x*g.y-g.x*p.y);isFinite(C)&&(y.copy(h).multiplyScalar(g.y).addScaledVector(u,-p.y).multiplyScalar(C),m.copy(u).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(C),o[L].add(y),o[w].add(y),o[v].add(y),l[L].add(m),l[w].add(m),l[v].add(m))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let L=0,w=T.length;L<w;++L){const v=T[L],C=v.start,X=v.count;for(let B=C,j=C+X;B<j;B+=3)f(e.getX(B+0),e.getX(B+1),e.getX(B+2))}const E=new k,_=new k,F=new k,R=new k;function A(L){F.fromBufferAttribute(s,L),R.copy(F);const w=o[L];E.copy(w),E.sub(F.multiplyScalar(F.dot(w))).normalize(),_.crossVectors(R,w);const C=_.dot(l[L])<0?-1:1;a.setXYZW(L,E.x,E.y,E.z,C)}for(let L=0,w=T.length;L<w;++L){const v=T[L],C=v.start,X=v.count;for(let B=C,j=C+X;B<j;B+=3)A(e.getX(B+0)),A(e.getX(B+1)),A(e.getX(B+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Vt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);const s=new k,r=new k,a=new k,o=new k,l=new k,c=new k,h=new k,u=new k;if(e)for(let d=0,p=e.count;d<p;d+=3){const g=e.getX(d+0),y=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,y),a.fromBufferAttribute(t,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,p=t.count;d<p;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)xt.fromBufferAttribute(e,t),xt.normalize(),e.setXYZ(t,xt.x,xt.y,xt.z)}toNonIndexed(){function e(o,l){const c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h);let p=0,g=0;for(let y=0,m=l.length;y<m;y++){o.isInterleavedBufferAttribute?p=l[y]*o.data.stride+o.offset:p=l[y]*h;for(let f=0;f<h;f++)d[g++]=c[p++]}return new Vt(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Kt,n=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=e(l,n);t.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){const d=c[h],p=e(d,n);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){const p=c[u];h.push(p.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone(t));const s=e.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(t))}const r=e.morphAttributes;for(const c in r){const h=[],u=r[c];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,h=a.length;c<h;c++){const u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const tl=new ut,ti=new Ps,Ws=new Cs,nl=new k,Xs=new k,qs=new k,js=new k,ea=new k,Ys=new k,il=new k,$s=new k;class Ct extends It{constructor(e=new Kt,t=new Kn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);const o=this.morphTargetInfluences;if(r&&o){Ys.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=o[l],u=r[l];h!==0&&(ea.fromBufferAttribute(u,e),a?Ys.addScaledVector(ea,h):Ys.addScaledVector(ea.sub(t),h))}t.add(Ys)}return t}raycast(e,t){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ws.copy(n.boundingSphere),Ws.applyMatrix4(r),ti.copy(e.ray).recast(e.near),!(Ws.containsPoint(ti.origin)===!1&&(ti.intersectSphere(Ws,nl)===null||ti.origin.distanceToSquared(nl)>(e.far-e.near)**2))&&(tl.copy(r).invert(),ti.copy(e.ray).applyMatrix4(tl),!(n.boundingBox!==null&&ti.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ti)))}_computeIntersections(e,t,n){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,y=d.length;g<y;g++){const m=d[g],f=a[m.materialIndex],T=Math.max(m.start,p.start),E=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let _=T,F=E;_<F;_+=3){const R=o.getX(_),A=o.getX(_+1),L=o.getX(_+2);s=Ks(this,f,e,n,c,h,u,R,A,L),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const g=Math.max(0,p.start),y=Math.min(o.count,p.start+p.count);for(let m=g,f=y;m<f;m+=3){const T=o.getX(m),E=o.getX(m+1),_=o.getX(m+2);s=Ks(this,a,e,n,c,h,u,T,E,_),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,y=d.length;g<y;g++){const m=d[g],f=a[m.materialIndex],T=Math.max(m.start,p.start),E=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let _=T,F=E;_<F;_+=3){const R=_,A=_+1,L=_+2;s=Ks(this,f,e,n,c,h,u,R,A,L),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const g=Math.max(0,p.start),y=Math.min(l.count,p.start+p.count);for(let m=g,f=y;m<f;m+=3){const T=m,E=m+1,_=m+2;s=Ks(this,a,e,n,c,h,u,T,E,_),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}}function Du(i,e,t,n,s,r,a,o){let l;if(e.side===zt?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===Dn,o),l===null)return null;$s.copy(o),$s.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo($s);return c<t.near||c>t.far?null:{distance:c,point:$s.clone(),object:i}}function Ks(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,Xs),i.getVertexPosition(l,qs),i.getVertexPosition(c,js);const h=Du(i,e,t,n,Xs,qs,js,il);if(h){const u=new k;sn.getBarycoord(il,Xs,qs,js,u),s&&(h.uv=sn.getInterpolatedAttribute(s,o,l,c,u,new Oe)),r&&(h.uv1=sn.getInterpolatedAttribute(r,o,l,c,u,new Oe)),a&&(h.normal=sn.getInterpolatedAttribute(a,o,l,c,u,new k),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a:o,b:l,c,normal:new k,materialIndex:0};sn.getNormal(Xs,qs,js,d.normal),h.face=d,h.barycoord=u}return h}class ks extends Kt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],h=[],u=[];let d=0,p=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ln(c,3)),this.setAttribute("normal",new ln(h,3)),this.setAttribute("uv",new ln(u,2));function g(y,m,f,T,E,_,F,R,A,L,w){const v=_/A,C=F/L,X=_/2,B=F/2,j=R/2,K=A+1,Y=L+1;let q=0,V=0;const he=new k;for(let S=0;S<Y;S++){const O=S*C-B;for(let ne=0;ne<K;ne++){const oe=ne*v-X;he[y]=oe*T,he[m]=O*E,he[f]=j,c.push(he.x,he.y,he.z),he[y]=0,he[m]=0,he[f]=R>0?1:-1,h.push(he.x,he.y,he.z),u.push(ne/A),u.push(1-S/L),q+=1}}for(let S=0;S<L;S++)for(let O=0;O<A;O++){const ne=d+O+K*S,oe=d+O+K*(S+1),D=d+(O+1)+K*(S+1),te=d+(O+1)+K*S;l.push(ne,oe,te),l.push(oe,D,te),V+=6}o.addGroup(p,V,w),p+=V,d+=q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ks(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Ji(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Lt(i){const e={};for(let t=0;t<i.length;t++){const n=Ji(i[t]);for(const s in n)e[s]=n[s]}return e}function Uu(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Ec(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:je.workingColorSpace}const Iu={clone:Ji,merge:Lt};var Nu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Fu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Nn extends ts{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Nu,this.fragmentShader=Fu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ji(e.uniforms),this.uniformsGroups=Uu(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class Tc extends It{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ut,this.projectionMatrix=new ut,this.projectionMatrixInverse=new ut,this.coordinateSystem=Pn}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Wn=new k,sl=new Oe,rl=new Oe;class Yt extends Tc{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=ws*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(_s*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ws*2*Math.atan(Math.tan(_s*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Wn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Wn.x,Wn.y).multiplyScalar(-e/Wn.z),Wn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Wn.x,Wn.y).multiplyScalar(-e/Wn.z)}getViewSize(e,t){return this.getViewBounds(e,sl,rl),t.subVectors(rl,sl)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(_s*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Li=-90,Di=1;class Ou extends It{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Yt(Li,Di,e,t);s.layers=this.layers,this.add(s);const r=new Yt(Li,Di,e,t);r.layers=this.layers,this.add(r);const a=new Yt(Li,Di,e,t);a.layers=this.layers,this.add(a);const o=new Yt(Li,Di,e,t);o.layers=this.layers,this.add(o);const l=new Yt(Li,Di,e,t);l.layers=this.layers,this.add(l);const c=new Yt(Li,Di,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(const c of t)this.remove(c);if(e===Pn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===xr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const y=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=y,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,d,p),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Ac extends Ut{constructor(e,t,n,s,r,a,o,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:Yi,super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class zu extends yi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Ac(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:$t}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ks(5,5,5),r=new Nn({name:"CubemapFromEquirect",uniforms:Ji(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:zt,blending:Yn});r.uniforms.tEquirect.value=t;const a=new Ct(s,r),o=t.minFilter;return t.minFilter===qn&&(t.minFilter=$t),new Ou(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,s){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}}const ta=new k,Bu=new k,Hu=new Ie;class nn{constructor(e=new k(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=ta.subVectors(n,t).cross(Bu.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(ta),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||Hu.getNormalMatrix(e),s=this.coplanarPoint(ta).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ni=new Cs,Zs=new k;class Rc{constructor(e=new nn,t=new nn,n=new nn,s=new nn,r=new nn,a=new nn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Pn){const n=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],u=s[6],d=s[7],p=s[8],g=s[9],y=s[10],m=s[11],f=s[12],T=s[13],E=s[14],_=s[15];if(n[0].setComponents(l-r,d-c,m-p,_-f).normalize(),n[1].setComponents(l+r,d+c,m+p,_+f).normalize(),n[2].setComponents(l+a,d+h,m+g,_+T).normalize(),n[3].setComponents(l-a,d-h,m-g,_-T).normalize(),n[4].setComponents(l-o,d-u,m-y,_-E).normalize(),t===Pn)n[5].setComponents(l+o,d+u,m+y,_+E).normalize();else if(t===xr)n[5].setComponents(o,u,y,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ni.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ni.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ni)}intersectsSprite(e){return ni.center.set(0,0,0),ni.radius=.7071067811865476,ni.applyMatrix4(e.matrixWorld),this.intersectsSphere(ni)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(Zs.x=s.normal.x>0?e.max.x:e.min.x,Zs.y=s.normal.y>0?e.max.y:e.min.y,Zs.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Zs)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Cc(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Gu(i){const e=new WeakMap;function t(o,l){const c=o.array,h=o.usage,u=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),o.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){const h=l.array,u=l.updateRanges;if(i.bindBuffer(c,o),u.length===0)i.bufferSubData(c,0,h);else{u.sort((p,g)=>p.start-g.start);let d=0;for(let p=1;p<u.length;p++){const g=u[d],y=u[p];y.start<=g.start+g.count+1?g.count=Math.max(g.count,y.start+y.count-g.start):(++d,u[d]=y)}u.length=d+1;for(let p=0,g=u.length;p<g;p++){const y=u[p];i.bufferSubData(c,y.start*h.BYTES_PER_ELEMENT,h,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}class Dt extends Kt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=e/o,d=t/l,p=[],g=[],y=[],m=[];for(let f=0;f<h;f++){const T=f*d-a;for(let E=0;E<c;E++){const _=E*u-r;g.push(_,-T,0),y.push(0,0,1),m.push(E/o),m.push(1-f/l)}}for(let f=0;f<l;f++)for(let T=0;T<o;T++){const E=T+c*f,_=T+c*(f+1),F=T+1+c*(f+1),R=T+1+c*f;p.push(E,_,R),p.push(_,F,R)}this.setIndex(p),this.setAttribute("position",new ln(g,3)),this.setAttribute("normal",new ln(y,3)),this.setAttribute("uv",new ln(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Dt(e.width,e.height,e.widthSegments,e.heightSegments)}}var Vu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Wu=`#ifdef USE_ALPHAHASH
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
#endif`,Xu=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,qu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ju=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Yu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,$u=`#ifdef USE_AOMAP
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
#endif`,Ku=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Zu=`#ifdef USE_BATCHING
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
#endif`,Ju=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Qu=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ed=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,td=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,nd=`#ifdef USE_IRIDESCENCE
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
#endif`,id=`#ifdef USE_BUMPMAP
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
#endif`,sd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,rd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ad=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,od=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ld=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,cd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,hd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,ud=`#if defined( USE_COLOR_ALPHA )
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
#endif`,dd=`#define PI 3.141592653589793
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
} // validated`,fd=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,pd=`vec3 transformedNormal = objectNormal;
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
#endif`,md=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,gd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,yd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,_d=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,vd="gl_FragColor = linearToOutputTexel( gl_FragColor );",bd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,xd=`#ifdef USE_ENVMAP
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
#endif`,wd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Sd=`#ifdef USE_ENVMAP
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
#endif`,Md=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ed=`#ifdef USE_ENVMAP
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
#endif`,Td=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ad=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Rd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Cd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Pd=`#ifdef USE_GRADIENTMAP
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
}`,kd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ld=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Dd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ud=`uniform bool receiveShadow;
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
#endif`,Id=`#ifdef USE_ENVMAP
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
#endif`,Nd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Fd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Od=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,zd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Bd=`PhysicalMaterial material;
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
#endif`,Hd=`struct PhysicalMaterial {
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
}`,Gd=`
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
#endif`,Vd=`#if defined( RE_IndirectDiffuse )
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
#endif`,Wd=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Xd=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,qd=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,jd=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Yd=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,$d=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Kd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Zd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Jd=`#if defined( USE_POINTS_UV )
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
#endif`,Qd=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ef=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,tf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,nf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,sf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,rf=`#ifdef USE_MORPHTARGETS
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
#endif`,af=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,of=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,lf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,cf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,hf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,uf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,df=`#ifdef USE_NORMALMAP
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
#endif`,ff=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,pf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,mf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,gf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,yf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,_f=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,vf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,bf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,xf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,wf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Sf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Mf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ef=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Tf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Af=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Rf=`float getShadowMask() {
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
}`,Cf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Pf=`#ifdef USE_SKINNING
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
#endif`,kf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Lf=`#ifdef USE_SKINNING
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
#endif`,Df=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Uf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,If=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Nf=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ff=`#ifdef USE_TRANSMISSION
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
#endif`,Of=`#ifdef USE_TRANSMISSION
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
#endif`,zf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Hf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gf=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Vf=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Wf=`uniform sampler2D t2D;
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
}`,Xf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,qf=`#ifdef ENVMAP_TYPE_CUBE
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
}`,jf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Yf=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$f=`#include <common>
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
}`,Kf=`#if DEPTH_PACKING == 3200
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
}`,Zf=`#define DISTANCE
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
}`,Jf=`#define DISTANCE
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
}`,Qf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ep=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,tp=`uniform float scale;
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
}`,np=`uniform vec3 diffuse;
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
}`,ip=`#include <common>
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
}`,sp=`uniform vec3 diffuse;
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
}`,rp=`#define LAMBERT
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
}`,ap=`#define LAMBERT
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
}`,op=`#define MATCAP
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
}`,lp=`#define MATCAP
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
}`,cp=`#define NORMAL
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
}`,hp=`#define NORMAL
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
}`,up=`#define PHONG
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
}`,dp=`#define PHONG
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
}`,fp=`#define STANDARD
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
}`,pp=`#define STANDARD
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
}`,mp=`#define TOON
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
}`,gp=`#define TOON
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
}`,yp=`uniform float size;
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
}`,_p=`uniform vec3 diffuse;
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
}`,vp=`#include <common>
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
}`,bp=`uniform vec3 color;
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
}`,xp=`uniform float rotation;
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
}`,wp=`uniform vec3 diffuse;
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
}`,Fe={alphahash_fragment:Vu,alphahash_pars_fragment:Wu,alphamap_fragment:Xu,alphamap_pars_fragment:qu,alphatest_fragment:ju,alphatest_pars_fragment:Yu,aomap_fragment:$u,aomap_pars_fragment:Ku,batching_pars_vertex:Zu,batching_vertex:Ju,begin_vertex:Qu,beginnormal_vertex:ed,bsdfs:td,iridescence_fragment:nd,bumpmap_pars_fragment:id,clipping_planes_fragment:sd,clipping_planes_pars_fragment:rd,clipping_planes_pars_vertex:ad,clipping_planes_vertex:od,color_fragment:ld,color_pars_fragment:cd,color_pars_vertex:hd,color_vertex:ud,common:dd,cube_uv_reflection_fragment:fd,defaultnormal_vertex:pd,displacementmap_pars_vertex:md,displacementmap_vertex:gd,emissivemap_fragment:yd,emissivemap_pars_fragment:_d,colorspace_fragment:vd,colorspace_pars_fragment:bd,envmap_fragment:xd,envmap_common_pars_fragment:wd,envmap_pars_fragment:Sd,envmap_pars_vertex:Md,envmap_physical_pars_fragment:Id,envmap_vertex:Ed,fog_vertex:Td,fog_pars_vertex:Ad,fog_fragment:Rd,fog_pars_fragment:Cd,gradientmap_pars_fragment:Pd,lightmap_pars_fragment:kd,lights_lambert_fragment:Ld,lights_lambert_pars_fragment:Dd,lights_pars_begin:Ud,lights_toon_fragment:Nd,lights_toon_pars_fragment:Fd,lights_phong_fragment:Od,lights_phong_pars_fragment:zd,lights_physical_fragment:Bd,lights_physical_pars_fragment:Hd,lights_fragment_begin:Gd,lights_fragment_maps:Vd,lights_fragment_end:Wd,logdepthbuf_fragment:Xd,logdepthbuf_pars_fragment:qd,logdepthbuf_pars_vertex:jd,logdepthbuf_vertex:Yd,map_fragment:$d,map_pars_fragment:Kd,map_particle_fragment:Zd,map_particle_pars_fragment:Jd,metalnessmap_fragment:Qd,metalnessmap_pars_fragment:ef,morphinstance_vertex:tf,morphcolor_vertex:nf,morphnormal_vertex:sf,morphtarget_pars_vertex:rf,morphtarget_vertex:af,normal_fragment_begin:of,normal_fragment_maps:lf,normal_pars_fragment:cf,normal_pars_vertex:hf,normal_vertex:uf,normalmap_pars_fragment:df,clearcoat_normal_fragment_begin:ff,clearcoat_normal_fragment_maps:pf,clearcoat_pars_fragment:mf,iridescence_pars_fragment:gf,opaque_fragment:yf,packing:_f,premultiplied_alpha_fragment:vf,project_vertex:bf,dithering_fragment:xf,dithering_pars_fragment:wf,roughnessmap_fragment:Sf,roughnessmap_pars_fragment:Mf,shadowmap_pars_fragment:Ef,shadowmap_pars_vertex:Tf,shadowmap_vertex:Af,shadowmask_pars_fragment:Rf,skinbase_vertex:Cf,skinning_pars_vertex:Pf,skinning_vertex:kf,skinnormal_vertex:Lf,specularmap_fragment:Df,specularmap_pars_fragment:Uf,tonemapping_fragment:If,tonemapping_pars_fragment:Nf,transmission_fragment:Ff,transmission_pars_fragment:Of,uv_pars_fragment:zf,uv_pars_vertex:Bf,uv_vertex:Hf,worldpos_vertex:Gf,background_vert:Vf,background_frag:Wf,backgroundCube_vert:Xf,backgroundCube_frag:qf,cube_vert:jf,cube_frag:Yf,depth_vert:$f,depth_frag:Kf,distanceRGBA_vert:Zf,distanceRGBA_frag:Jf,equirect_vert:Qf,equirect_frag:ep,linedashed_vert:tp,linedashed_frag:np,meshbasic_vert:ip,meshbasic_frag:sp,meshlambert_vert:rp,meshlambert_frag:ap,meshmatcap_vert:op,meshmatcap_frag:lp,meshnormal_vert:cp,meshnormal_frag:hp,meshphong_vert:up,meshphong_frag:dp,meshphysical_vert:fp,meshphysical_frag:pp,meshtoon_vert:mp,meshtoon_frag:gp,points_vert:yp,points_frag:_p,shadow_vert:vp,shadow_frag:bp,sprite_vert:xp,sprite_frag:wp},ce={common:{diffuse:{value:new ze(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ie},alphaMap:{value:null},alphaMapTransform:{value:new Ie},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ie}},envmap:{envMap:{value:null},envMapRotation:{value:new Ie},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ie}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ie}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ie},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ie},normalScale:{value:new Oe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ie},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ie}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ie}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ie}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ze(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ze(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ie},alphaTest:{value:0},uvTransform:{value:new Ie}},sprite:{diffuse:{value:new ze(16777215)},opacity:{value:1},center:{value:new Oe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ie},alphaMap:{value:null},alphaMapTransform:{value:new Ie},alphaTest:{value:0}}},mn={basic:{uniforms:Lt([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.fog]),vertexShader:Fe.meshbasic_vert,fragmentShader:Fe.meshbasic_frag},lambert:{uniforms:Lt([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,ce.lights,{emissive:{value:new ze(0)}}]),vertexShader:Fe.meshlambert_vert,fragmentShader:Fe.meshlambert_frag},phong:{uniforms:Lt([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,ce.lights,{emissive:{value:new ze(0)},specular:{value:new ze(1118481)},shininess:{value:30}}]),vertexShader:Fe.meshphong_vert,fragmentShader:Fe.meshphong_frag},standard:{uniforms:Lt([ce.common,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.roughnessmap,ce.metalnessmap,ce.fog,ce.lights,{emissive:{value:new ze(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Fe.meshphysical_vert,fragmentShader:Fe.meshphysical_frag},toon:{uniforms:Lt([ce.common,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.gradientmap,ce.fog,ce.lights,{emissive:{value:new ze(0)}}]),vertexShader:Fe.meshtoon_vert,fragmentShader:Fe.meshtoon_frag},matcap:{uniforms:Lt([ce.common,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,{matcap:{value:null}}]),vertexShader:Fe.meshmatcap_vert,fragmentShader:Fe.meshmatcap_frag},points:{uniforms:Lt([ce.points,ce.fog]),vertexShader:Fe.points_vert,fragmentShader:Fe.points_frag},dashed:{uniforms:Lt([ce.common,ce.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Fe.linedashed_vert,fragmentShader:Fe.linedashed_frag},depth:{uniforms:Lt([ce.common,ce.displacementmap]),vertexShader:Fe.depth_vert,fragmentShader:Fe.depth_frag},normal:{uniforms:Lt([ce.common,ce.bumpmap,ce.normalmap,ce.displacementmap,{opacity:{value:1}}]),vertexShader:Fe.meshnormal_vert,fragmentShader:Fe.meshnormal_frag},sprite:{uniforms:Lt([ce.sprite,ce.fog]),vertexShader:Fe.sprite_vert,fragmentShader:Fe.sprite_frag},background:{uniforms:{uvTransform:{value:new Ie},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Fe.background_vert,fragmentShader:Fe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ie}},vertexShader:Fe.backgroundCube_vert,fragmentShader:Fe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Fe.cube_vert,fragmentShader:Fe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Fe.equirect_vert,fragmentShader:Fe.equirect_frag},distanceRGBA:{uniforms:Lt([ce.common,ce.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Fe.distanceRGBA_vert,fragmentShader:Fe.distanceRGBA_frag},shadow:{uniforms:Lt([ce.lights,ce.fog,{color:{value:new ze(0)},opacity:{value:1}}]),vertexShader:Fe.shadow_vert,fragmentShader:Fe.shadow_frag}};mn.physical={uniforms:Lt([mn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ie},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ie},clearcoatNormalScale:{value:new Oe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ie},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ie},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ie},sheen:{value:0},sheenColor:{value:new ze(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ie},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ie},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ie},transmissionSamplerSize:{value:new Oe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ie},attenuationDistance:{value:0},attenuationColor:{value:new ze(0)},specularColor:{value:new ze(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ie},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ie},anisotropyVector:{value:new Oe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ie}}]),vertexShader:Fe.meshphysical_vert,fragmentShader:Fe.meshphysical_frag};const Js={r:0,b:0,g:0},ii=new In,Sp=new ut;function Mp(i,e,t,n,s,r,a){const o=new ze(0);let l=r===!0?0:1,c,h,u=null,d=0,p=null;function g(T){let E=T.isScene===!0?T.background:null;return E&&E.isTexture&&(E=(T.backgroundBlurriness>0?t:e).get(E)),E}function y(T){let E=!1;const _=g(T);_===null?f(o,l):_&&_.isColor&&(f(_,1),E=!0);const F=i.xr.getEnvironmentBlendMode();F==="additive"?n.buffers.color.setClear(0,0,0,1,a):F==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||E)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(T,E){const _=g(E);_&&(_.isCubeTexture||_.mapping===Pr)?(h===void 0&&(h=new Ct(new ks(1,1,1),new Nn({name:"BackgroundCubeMaterial",uniforms:Ji(mn.backgroundCube.uniforms),vertexShader:mn.backgroundCube.vertexShader,fragmentShader:mn.backgroundCube.fragmentShader,side:zt,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(F,R,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),ii.copy(E.backgroundRotation),ii.x*=-1,ii.y*=-1,ii.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(ii.y*=-1,ii.z*=-1),h.material.uniforms.envMap.value=_,h.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Sp.makeRotationFromEuler(ii)),h.material.toneMapped=je.getTransfer(_.colorSpace)!==et,(u!==_||d!==_.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,u=_,d=_.version,p=i.toneMapping),h.layers.enableAll(),T.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new Ct(new Dt(2,2),new Nn({name:"BackgroundMaterial",uniforms:Ji(mn.background.uniforms),vertexShader:mn.background.vertexShader,fragmentShader:mn.background.fragmentShader,side:Dn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.toneMapped=je.getTransfer(_.colorSpace)!==et,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||d!==_.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,u=_,d=_.version,p=i.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null))}function f(T,E){T.getRGB(Js,Ec(i)),n.buffers.color.setClear(Js.r,Js.g,Js.b,E,a)}return{getClearColor:function(){return o},setClearColor:function(T,E=1){o.set(T),l=E,f(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(T){l=T,f(o,l)},render:y,addToRenderList:m}}function Ep(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null);let r=s,a=!1;function o(v,C,X,B,j){let K=!1;const Y=u(B,X,C);r!==Y&&(r=Y,c(r.object)),K=p(v,B,X,j),K&&g(v,B,X,j),j!==null&&e.update(j,i.ELEMENT_ARRAY_BUFFER),(K||a)&&(a=!1,_(v,C,X,B),j!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(j).buffer))}function l(){return i.createVertexArray()}function c(v){return i.bindVertexArray(v)}function h(v){return i.deleteVertexArray(v)}function u(v,C,X){const B=X.wireframe===!0;let j=n[v.id];j===void 0&&(j={},n[v.id]=j);let K=j[C.id];K===void 0&&(K={},j[C.id]=K);let Y=K[B];return Y===void 0&&(Y=d(l()),K[B]=Y),Y}function d(v){const C=[],X=[],B=[];for(let j=0;j<t;j++)C[j]=0,X[j]=0,B[j]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:X,attributeDivisors:B,object:v,attributes:{},index:null}}function p(v,C,X,B){const j=r.attributes,K=C.attributes;let Y=0;const q=X.getAttributes();for(const V in q)if(q[V].location>=0){const S=j[V];let O=K[V];if(O===void 0&&(V==="instanceMatrix"&&v.instanceMatrix&&(O=v.instanceMatrix),V==="instanceColor"&&v.instanceColor&&(O=v.instanceColor)),S===void 0||S.attribute!==O||O&&S.data!==O.data)return!0;Y++}return r.attributesNum!==Y||r.index!==B}function g(v,C,X,B){const j={},K=C.attributes;let Y=0;const q=X.getAttributes();for(const V in q)if(q[V].location>=0){let S=K[V];S===void 0&&(V==="instanceMatrix"&&v.instanceMatrix&&(S=v.instanceMatrix),V==="instanceColor"&&v.instanceColor&&(S=v.instanceColor));const O={};O.attribute=S,S&&S.data&&(O.data=S.data),j[V]=O,Y++}r.attributes=j,r.attributesNum=Y,r.index=B}function y(){const v=r.newAttributes;for(let C=0,X=v.length;C<X;C++)v[C]=0}function m(v){f(v,0)}function f(v,C){const X=r.newAttributes,B=r.enabledAttributes,j=r.attributeDivisors;X[v]=1,B[v]===0&&(i.enableVertexAttribArray(v),B[v]=1),j[v]!==C&&(i.vertexAttribDivisor(v,C),j[v]=C)}function T(){const v=r.newAttributes,C=r.enabledAttributes;for(let X=0,B=C.length;X<B;X++)C[X]!==v[X]&&(i.disableVertexAttribArray(X),C[X]=0)}function E(v,C,X,B,j,K,Y){Y===!0?i.vertexAttribIPointer(v,C,X,j,K):i.vertexAttribPointer(v,C,X,B,j,K)}function _(v,C,X,B){y();const j=B.attributes,K=X.getAttributes(),Y=C.defaultAttributeValues;for(const q in K){const V=K[q];if(V.location>=0){let he=j[q];if(he===void 0&&(q==="instanceMatrix"&&v.instanceMatrix&&(he=v.instanceMatrix),q==="instanceColor"&&v.instanceColor&&(he=v.instanceColor)),he!==void 0){const S=he.normalized,O=he.itemSize,ne=e.get(he);if(ne===void 0)continue;const oe=ne.buffer,D=ne.type,te=ne.bytesPerElement,le=D===i.INT||D===i.UNSIGNED_INT||he.gpuType===lo;if(he.isInterleavedBufferAttribute){const ee=he.data,ye=ee.stride,Ce=he.offset;if(ee.isInstancedInterleavedBuffer){for(let Le=0;Le<V.locationSize;Le++)f(V.location+Le,ee.meshPerAttribute);v.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let Le=0;Le<V.locationSize;Le++)m(V.location+Le);i.bindBuffer(i.ARRAY_BUFFER,oe);for(let Le=0;Le<V.locationSize;Le++)E(V.location+Le,O/V.locationSize,D,S,ye*te,(Ce+O/V.locationSize*Le)*te,le)}else{if(he.isInstancedBufferAttribute){for(let ee=0;ee<V.locationSize;ee++)f(V.location+ee,he.meshPerAttribute);v.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=he.meshPerAttribute*he.count)}else for(let ee=0;ee<V.locationSize;ee++)m(V.location+ee);i.bindBuffer(i.ARRAY_BUFFER,oe);for(let ee=0;ee<V.locationSize;ee++)E(V.location+ee,O/V.locationSize,D,S,O*te,O/V.locationSize*ee*te,le)}}else if(Y!==void 0){const S=Y[q];if(S!==void 0)switch(S.length){case 2:i.vertexAttrib2fv(V.location,S);break;case 3:i.vertexAttrib3fv(V.location,S);break;case 4:i.vertexAttrib4fv(V.location,S);break;default:i.vertexAttrib1fv(V.location,S)}}}}T()}function F(){L();for(const v in n){const C=n[v];for(const X in C){const B=C[X];for(const j in B)h(B[j].object),delete B[j];delete C[X]}delete n[v]}}function R(v){if(n[v.id]===void 0)return;const C=n[v.id];for(const X in C){const B=C[X];for(const j in B)h(B[j].object),delete B[j];delete C[X]}delete n[v.id]}function A(v){for(const C in n){const X=n[C];if(X[v.id]===void 0)continue;const B=X[v.id];for(const j in B)h(B[j].object),delete B[j];delete X[v.id]}}function L(){w(),a=!0,r!==s&&(r=s,c(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:L,resetDefaultState:w,dispose:F,releaseStatesOfGeometry:R,releaseStatesOfProgram:A,initAttributes:y,enableAttribute:m,disableUnusedAttributes:T}}function Tp(i,e,t){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),t.update(h,n,1)}function a(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),t.update(h,n,u))}function o(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let p=0;for(let g=0;g<u;g++)p+=h[g];t.update(p,n,1)}function l(c,h,u,d){if(u===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)a(c[g],h[g],d[g]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let g=0;for(let y=0;y<u;y++)g+=h[y]*d[y];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Ap(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const A=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(A){return!(A!==rn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){const L=A===As&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==Un&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==Cn&&!L)}function l(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),T=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),F=g>0,R=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:p,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:T,maxVaryings:E,maxFragmentUniforms:_,vertexTextures:F,maxSamples:R}}function Rp(i){const e=this;let t=null,n=0,s=!1,r=!1;const a=new nn,o=new Ie,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const p=u.length!==0||d||n!==0||s;return s=d,n=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,p){const g=u.clippingPlanes,y=u.clipIntersection,m=u.clipShadows,f=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{const T=r?0:n,E=T*4;let _=f.clippingState||null;l.value=_,_=h(g,d,E,p);for(let F=0;F!==E;++F)_[F]=t[F];f.clippingState=_,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=T}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,p,g){const y=u!==null?u.length:0;let m=null;if(y!==0){if(m=l.value,g!==!0||m===null){const f=p+y*4,T=d.matrixWorldInverse;o.getNormalMatrix(T),(m===null||m.length<f)&&(m=new Float32Array(f));for(let E=0,_=p;E!==y;++E,_+=4)a.copy(u[E]).applyMatrix4(T,o),a.normal.toArray(m,_),m[_+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,m}}function Cp(i){let e=new WeakMap;function t(a,o){return o===Ta?a.mapping=Yi:o===Aa&&(a.mapping=$i),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===Ta||o===Aa)if(e.has(a)){const l=e.get(a).texture;return t(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new zu(l.height);return c.fromEquirectangularTexture(i,a),e.set(a,c),a.addEventListener("dispose",s),t(c.texture,a.mapping)}else return null}}return a}function s(a){const o=a.target;o.removeEventListener("dispose",s);const l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}class Pp extends Tc{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const Hi=4,al=[.125,.215,.35,.446,.526,.582],hi=20,na=new Pp,ol=new ze;let ia=null,sa=0,ra=0,aa=!1;const li=(1+Math.sqrt(5))/2,Ui=1/li,ll=[new k(-li,Ui,0),new k(li,Ui,0),new k(-Ui,0,li),new k(Ui,0,li),new k(0,li,-Ui),new k(0,li,Ui),new k(-1,1,-1),new k(1,1,-1),new k(-1,1,1),new k(1,1,1)];class cl{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){ia=this._renderer.getRenderTarget(),sa=this._renderer.getActiveCubeFace(),ra=this._renderer.getActiveMipmapLevel(),aa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=dl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ul(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(ia,sa,ra),this._renderer.xr.enabled=aa,e.scissorTest=!1,Qs(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Yi||e.mapping===$i?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),ia=this._renderer.getRenderTarget(),sa=this._renderer.getActiveCubeFace(),ra=this._renderer.getActiveMipmapLevel(),aa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:$t,minFilter:$t,generateMipmaps:!1,type:As,format:rn,colorSpace:Qi,depthBuffer:!1},s=hl(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=hl(e,t,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=kp(r)),this._blurMaterial=Lp(r,e,t)}return s}_compileMaterial(e){const t=new Ct(this._lodPlanes[0],e);this._renderer.compile(t,na)}_sceneToCubeUV(e,t,n,s){const o=new Yt(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(ol),h.toneMapping=$n,h.autoClear=!1;const p=new Kn({name:"PMREM.Background",side:zt,depthWrite:!1,depthTest:!1}),g=new Ct(new ks,p);let y=!1;const m=e.background;m?m.isColor&&(p.color.copy(m),e.background=null,y=!0):(p.color.copy(ol),y=!0);for(let f=0;f<6;f++){const T=f%3;T===0?(o.up.set(0,l[f],0),o.lookAt(c[f],0,0)):T===1?(o.up.set(0,0,l[f]),o.lookAt(0,c[f],0)):(o.up.set(0,l[f],0),o.lookAt(0,0,c[f]));const E=this._cubeSize;Qs(s,T*E,f>2?E:0,E,E),h.setRenderTarget(s),y&&h.render(g,o),h.render(e,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,e.background=m}_textureToCubeUV(e,t){const n=this._renderer,s=e.mapping===Yi||e.mapping===$i;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=dl()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ul());const r=s?this._cubemapMaterial:this._equirectMaterial,a=new Ct(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;const l=this._cubeSize;Qs(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,na)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=ll[(s-r-1)%ll.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,s,r){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new Ct(this._lodPlanes[s],c),d=c.uniforms,p=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*hi-1),y=r/g,m=isFinite(r)?1+Math.floor(h*y):hi;m>hi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${hi}`);const f=[];let T=0;for(let A=0;A<hi;++A){const L=A/y,w=Math.exp(-L*L/2);f.push(w),A===0?T+=w:A<m&&(T+=2*w)}for(let A=0;A<f.length;A++)f[A]=f[A]/T;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=f,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);const{_lodMax:E}=this;d.dTheta.value=g,d.mipInt.value=E-n;const _=this._sizeLods[s],F=3*_*(s>E-Hi?s-E+Hi:0),R=4*(this._cubeSize-_);Qs(t,F,R,3*_,2*_),l.setRenderTarget(t),l.render(u,na)}}function kp(i){const e=[],t=[],n=[];let s=i;const r=i-Hi+1+al.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);t.push(o);let l=1/o;a>i-Hi?l=al[a-i+Hi-1]:a===0&&(l=0),n.push(l);const c=1/(o-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,g=6,y=3,m=2,f=1,T=new Float32Array(y*g*p),E=new Float32Array(m*g*p),_=new Float32Array(f*g*p);for(let R=0;R<p;R++){const A=R%3*2/3-1,L=R>2?0:-1,w=[A,L,0,A+2/3,L,0,A+2/3,L+1,0,A,L,0,A+2/3,L+1,0,A,L+1,0];T.set(w,y*g*R),E.set(d,m*g*R);const v=[R,R,R,R,R,R];_.set(v,f*g*R)}const F=new Kt;F.setAttribute("position",new Vt(T,y)),F.setAttribute("uv",new Vt(E,m)),F.setAttribute("faceIndex",new Vt(_,f)),e.push(F),s>Hi&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function hl(i,e,t){const n=new yi(i,e,t);return n.texture.mapping=Pr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Qs(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Lp(i,e,t){const n=new Float32Array(hi),s=new k(0,1,0);return new Nn({name:"SphericalGaussianBlur",defines:{n:hi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:yo(),fragmentShader:`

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
		`,blending:Yn,depthTest:!1,depthWrite:!1})}function ul(){return new Nn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:yo(),fragmentShader:`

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
		`,blending:Yn,depthTest:!1,depthWrite:!1})}function dl(){return new Nn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:yo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Yn,depthTest:!1,depthWrite:!1})}function yo(){return`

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
	`}function Dp(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){const l=o.mapping,c=l===Ta||l===Aa,h=l===Yi||l===$i;if(c||h){let u=e.get(o);const d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return t===null&&(t=new cl(i)),u=c?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{const p=o.image;return c&&p&&p.height>0||h&&p&&s(p)?(t===null&&(t=new cl(i)),u=c?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let l=0;const c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){const l=o.target;l.removeEventListener("dispose",r);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function Up(i){const e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&ms("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Ip(i,e,t,n){const s={},r=new WeakMap;function a(u){const d=u.target;d.index!==null&&e.remove(d.index);for(const g in d.attributes)e.remove(d.attributes[g]);for(const g in d.morphAttributes){const y=d.morphAttributes[g];for(let m=0,f=y.length;m<f;m++)e.remove(y[m])}d.removeEventListener("dispose",a),delete s[d.id];const p=r.get(d);p&&(e.remove(p),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(u,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,t.memory.geometries++),d}function l(u){const d=u.attributes;for(const g in d)e.update(d[g],i.ARRAY_BUFFER);const p=u.morphAttributes;for(const g in p){const y=p[g];for(let m=0,f=y.length;m<f;m++)e.update(y[m],i.ARRAY_BUFFER)}}function c(u){const d=[],p=u.index,g=u.attributes.position;let y=0;if(p!==null){const T=p.array;y=p.version;for(let E=0,_=T.length;E<_;E+=3){const F=T[E+0],R=T[E+1],A=T[E+2];d.push(F,R,R,A,A,F)}}else if(g!==void 0){const T=g.array;y=g.version;for(let E=0,_=T.length/3-1;E<_;E+=3){const F=E+0,R=E+1,A=E+2;d.push(F,R,R,A,A,F)}}else return;const m=new(vc(d)?Mc:Sc)(d,1);m.version=y;const f=r.get(u);f&&e.remove(f),r.set(u,m)}function h(u){const d=r.get(u);if(d){const p=u.index;p!==null&&d.version<p.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function Np(i,e,t){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,p){i.drawElements(n,p,r,d*a),t.update(p,n,1)}function c(d,p,g){g!==0&&(i.drawElementsInstanced(n,p,r,d*a,g),t.update(p,n,g))}function h(d,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,d,0,g);let m=0;for(let f=0;f<g;f++)m+=p[f];t.update(m,n,1)}function u(d,p,g,y){if(g===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<d.length;f++)c(d[f]/a,p[f],y[f]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,d,0,y,0,g);let f=0;for(let T=0;T<g;T++)f+=p[T]*y[T];t.update(f,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Fp(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Op(i,e,t){const n=new WeakMap,s=new mt;function r(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let d=n.get(o);if(d===void 0||d.count!==u){let v=function(){L.dispose(),n.delete(o),o.removeEventListener("dispose",v)};var p=v;d!==void 0&&d.texture.dispose();const g=o.morphAttributes.position!==void 0,y=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],T=o.morphAttributes.normal||[],E=o.morphAttributes.color||[];let _=0;g===!0&&(_=1),y===!0&&(_=2),m===!0&&(_=3);let F=o.attributes.position.count*_,R=1;F>e.maxTextureSize&&(R=Math.ceil(F/e.maxTextureSize),F=e.maxTextureSize);const A=new Float32Array(F*R*4*u),L=new xc(A,F,R,u);L.type=Cn,L.needsUpdate=!0;const w=_*4;for(let C=0;C<u;C++){const X=f[C],B=T[C],j=E[C],K=F*R*4*C;for(let Y=0;Y<X.count;Y++){const q=Y*w;g===!0&&(s.fromBufferAttribute(X,Y),A[K+q+0]=s.x,A[K+q+1]=s.y,A[K+q+2]=s.z,A[K+q+3]=0),y===!0&&(s.fromBufferAttribute(B,Y),A[K+q+4]=s.x,A[K+q+5]=s.y,A[K+q+6]=s.z,A[K+q+7]=0),m===!0&&(s.fromBufferAttribute(j,Y),A[K+q+8]=s.x,A[K+q+9]=s.y,A[K+q+10]=s.z,A[K+q+11]=j.itemSize===4?s.w:1)}}d={count:u,texture:L,size:new Oe(F,R)},n.set(o,d),o.addEventListener("dispose",v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let g=0;for(let m=0;m<c.length;m++)g+=c[m];const y=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(i,"morphTargetBaseInfluence",y),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function zp(i,e,t,n){let s=new WeakMap;function r(l){const c=n.render.frame,h=l.geometry,u=e.get(l,h);if(s.get(u)!==c&&(e.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function a(){s=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}class Pc extends Ut{constructor(e,t,n,s,r,a,o,l,c,h=Xi){if(h!==Xi&&h!==Zi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Xi&&(n=gi),n===void 0&&h===Zi&&(n=Ki),super(null,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:on,this.minFilter=l!==void 0?l:on,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const kc=new Ut,fl=new Pc(1,1),Lc=new xc,Dc=new Su,Uc=new Ac,pl=[],ml=[],gl=new Float32Array(16),yl=new Float32Array(9),_l=new Float32Array(4);function ns(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let r=pl[s];if(r===void 0&&(r=new Float32Array(s),pl[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function vt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function bt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Lr(i,e){let t=ml[e];t===void 0&&(t=new Int32Array(e),ml[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Bp(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Hp(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(vt(t,e))return;i.uniform2fv(this.addr,e),bt(t,e)}}function Gp(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(vt(t,e))return;i.uniform3fv(this.addr,e),bt(t,e)}}function Vp(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(vt(t,e))return;i.uniform4fv(this.addr,e),bt(t,e)}}function Wp(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(vt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),bt(t,e)}else{if(vt(t,n))return;_l.set(n),i.uniformMatrix2fv(this.addr,!1,_l),bt(t,n)}}function Xp(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(vt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),bt(t,e)}else{if(vt(t,n))return;yl.set(n),i.uniformMatrix3fv(this.addr,!1,yl),bt(t,n)}}function qp(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(vt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),bt(t,e)}else{if(vt(t,n))return;gl.set(n),i.uniformMatrix4fv(this.addr,!1,gl),bt(t,n)}}function jp(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Yp(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(vt(t,e))return;i.uniform2iv(this.addr,e),bt(t,e)}}function $p(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(vt(t,e))return;i.uniform3iv(this.addr,e),bt(t,e)}}function Kp(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(vt(t,e))return;i.uniform4iv(this.addr,e),bt(t,e)}}function Zp(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Jp(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(vt(t,e))return;i.uniform2uiv(this.addr,e),bt(t,e)}}function Qp(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(vt(t,e))return;i.uniform3uiv(this.addr,e),bt(t,e)}}function em(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(vt(t,e))return;i.uniform4uiv(this.addr,e),bt(t,e)}}function tm(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(fl.compareFunction=_c,r=fl):r=kc,t.setTexture2D(e||r,s)}function nm(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Dc,s)}function im(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Uc,s)}function sm(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Lc,s)}function rm(i){switch(i){case 5126:return Bp;case 35664:return Hp;case 35665:return Gp;case 35666:return Vp;case 35674:return Wp;case 35675:return Xp;case 35676:return qp;case 5124:case 35670:return jp;case 35667:case 35671:return Yp;case 35668:case 35672:return $p;case 35669:case 35673:return Kp;case 5125:return Zp;case 36294:return Jp;case 36295:return Qp;case 36296:return em;case 35678:case 36198:case 36298:case 36306:case 35682:return tm;case 35679:case 36299:case 36307:return nm;case 35680:case 36300:case 36308:case 36293:return im;case 36289:case 36303:case 36311:case 36292:return sm}}function am(i,e){i.uniform1fv(this.addr,e)}function om(i,e){const t=ns(e,this.size,2);i.uniform2fv(this.addr,t)}function lm(i,e){const t=ns(e,this.size,3);i.uniform3fv(this.addr,t)}function cm(i,e){const t=ns(e,this.size,4);i.uniform4fv(this.addr,t)}function hm(i,e){const t=ns(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function um(i,e){const t=ns(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function dm(i,e){const t=ns(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function fm(i,e){i.uniform1iv(this.addr,e)}function pm(i,e){i.uniform2iv(this.addr,e)}function mm(i,e){i.uniform3iv(this.addr,e)}function gm(i,e){i.uniform4iv(this.addr,e)}function ym(i,e){i.uniform1uiv(this.addr,e)}function _m(i,e){i.uniform2uiv(this.addr,e)}function vm(i,e){i.uniform3uiv(this.addr,e)}function bm(i,e){i.uniform4uiv(this.addr,e)}function xm(i,e,t){const n=this.cache,s=e.length,r=Lr(t,s);vt(n,r)||(i.uniform1iv(this.addr,r),bt(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||kc,r[a])}function wm(i,e,t){const n=this.cache,s=e.length,r=Lr(t,s);vt(n,r)||(i.uniform1iv(this.addr,r),bt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Dc,r[a])}function Sm(i,e,t){const n=this.cache,s=e.length,r=Lr(t,s);vt(n,r)||(i.uniform1iv(this.addr,r),bt(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||Uc,r[a])}function Mm(i,e,t){const n=this.cache,s=e.length,r=Lr(t,s);vt(n,r)||(i.uniform1iv(this.addr,r),bt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Lc,r[a])}function Em(i){switch(i){case 5126:return am;case 35664:return om;case 35665:return lm;case 35666:return cm;case 35674:return hm;case 35675:return um;case 35676:return dm;case 5124:case 35670:return fm;case 35667:case 35671:return pm;case 35668:case 35672:return mm;case 35669:case 35673:return gm;case 5125:return ym;case 36294:return _m;case 36295:return vm;case 36296:return bm;case 35678:case 36198:case 36298:case 36306:case 35682:return xm;case 35679:case 36299:case 36307:return wm;case 35680:case 36300:case 36308:case 36293:return Sm;case 36289:case 36303:case 36311:case 36292:return Mm}}class Tm{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=rm(t.type)}}class Am{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Em(t.type)}}class Rm{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(e,t[o.id],n)}}}const oa=/(\w+)(\])?(\[|\.)?/g;function vl(i,e){i.seq.push(e),i.map[e.id]=e}function Cm(i,e,t){const n=i.name,s=n.length;for(oa.lastIndex=0;;){const r=oa.exec(n),a=oa.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){vl(t,c===void 0?new Tm(o,i,e):new Am(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new Rm(o),vl(t,u)),t=u}}}class vr{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);Cm(r,a,this)}}setValue(e,t,n,s){const r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){const o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,r=e.length;s!==r;++s){const a=e[s];a.id in t&&n.push(a)}return n}}function bl(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const Pm=37297;let km=0;function Lm(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}const xl=new Ie;function Dm(i){je._getMatrix(xl,je.workingColorSpace,i);const e=`mat3( ${xl.elements.map(t=>t.toFixed(4))} )`;switch(je.getTransfer(i)){case kr:return[e,"LinearTransferOETF"];case et:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function wl(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+Lm(i.getShaderSource(e),a)}else return s}function Um(i,e){const t=Dm(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Im(i,e){let t;switch(e){case Uh:t="Linear";break;case Ih:t="Reinhard";break;case Nh:t="Cineon";break;case Fh:t="ACESFilmic";break;case zh:t="AgX";break;case Bh:t="Neutral";break;case Oh:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const er=new k;function Nm(){je.getLuminanceCoefficients(er);const i=er.x.toFixed(4),e=er.y.toFixed(4),t=er.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Fm(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(gs).join(`
`)}function Om(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function zm(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(e,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function gs(i){return i!==""}function Sl(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Ml(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Bm=/^[ \t]*#include +<([\w\d./]+)>/gm;function io(i){return i.replace(Bm,Gm)}const Hm=new Map;function Gm(i,e){let t=Fe[e];if(t===void 0){const n=Hm.get(e);if(n!==void 0)t=Fe[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return io(t)}const Vm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function El(i){return i.replace(Vm,Wm)}function Wm(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Tl(i){let e=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Xm(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===rc?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===fh?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Tn&&(e="SHADOWMAP_TYPE_VSM"),e}function qm(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Yi:case $i:e="ENVMAP_TYPE_CUBE";break;case Pr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function jm(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case $i:e="ENVMAP_MODE_REFRACTION";break}return e}function Ym(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case ac:e="ENVMAP_BLENDING_MULTIPLY";break;case Lh:e="ENVMAP_BLENDING_MIX";break;case Dh:e="ENVMAP_BLENDING_ADD";break}return e}function $m(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function Km(i,e,t,n){const s=i.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=Xm(t),c=qm(t),h=jm(t),u=Ym(t),d=$m(t),p=Fm(t),g=Om(r),y=s.createProgram();let m,f,T=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(gs).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(gs).join(`
`),f.length>0&&(f+=`
`)):(m=[Tl(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(gs).join(`
`),f=[Tl(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==$n?"#define TONE_MAPPING":"",t.toneMapping!==$n?Fe.tonemapping_pars_fragment:"",t.toneMapping!==$n?Im("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Fe.colorspace_pars_fragment,Um("linearToOutputTexel",t.outputColorSpace),Nm(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(gs).join(`
`)),a=io(a),a=Sl(a,t),a=Ml(a,t),o=io(o),o=Sl(o,t),o=Ml(o,t),a=El(a),o=El(o),t.isRawShaderMaterial!==!0&&(T=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",t.glslVersion===Oo?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Oo?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);const E=T+m+a,_=T+f+o,F=bl(s,s.VERTEX_SHADER,E),R=bl(s,s.FRAGMENT_SHADER,_);s.attachShader(y,F),s.attachShader(y,R),t.index0AttributeName!==void 0?s.bindAttribLocation(y,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function A(C){if(i.debug.checkShaderErrors){const X=s.getProgramInfoLog(y).trim(),B=s.getShaderInfoLog(F).trim(),j=s.getShaderInfoLog(R).trim();let K=!0,Y=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(K=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,y,F,R);else{const q=wl(s,F,"vertex"),V=wl(s,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+X+`
`+q+`
`+V)}else X!==""?console.warn("THREE.WebGLProgram: Program Info Log:",X):(B===""||j==="")&&(Y=!1);Y&&(C.diagnostics={runnable:K,programLog:X,vertexShader:{log:B,prefix:m},fragmentShader:{log:j,prefix:f}})}s.deleteShader(F),s.deleteShader(R),L=new vr(s,y),w=zm(s,y)}let L;this.getUniforms=function(){return L===void 0&&A(this),L};let w;this.getAttributes=function(){return w===void 0&&A(this),w};let v=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=s.getProgramParameter(y,Pm)),v},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=km++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=F,this.fragmentShader=R,this}let Zm=0;class Jm{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new Qm(e),t.set(e,n)),n}}class Qm{constructor(e){this.id=Zm++,this.code=e,this.usedTimes=0}}function eg(i,e,t,n,s,r,a){const o=new go,l=new Jm,c=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures;let p=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(w){return c.add(w),w===0?"uv":`uv${w}`}function m(w,v,C,X,B){const j=X.fog,K=B.geometry,Y=w.isMeshStandardMaterial?X.environment:null,q=(w.isMeshStandardMaterial?t:e).get(w.envMap||Y),V=q&&q.mapping===Pr?q.image.height:null,he=g[w.type];w.precision!==null&&(p=s.getMaxPrecision(w.precision),p!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",p,"instead."));const S=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,O=S!==void 0?S.length:0;let ne=0;K.morphAttributes.position!==void 0&&(ne=1),K.morphAttributes.normal!==void 0&&(ne=2),K.morphAttributes.color!==void 0&&(ne=3);let oe,D,te,le;if(he){const Je=mn[he];oe=Je.vertexShader,D=Je.fragmentShader}else oe=w.vertexShader,D=w.fragmentShader,l.update(w),te=l.getVertexShaderID(w),le=l.getFragmentShaderID(w);const ee=i.getRenderTarget(),ye=i.state.buffers.depth.getReversed(),Ce=B.isInstancedMesh===!0,Le=B.isBatchedMesh===!0,nt=!!w.map,Be=!!w.matcap,ct=!!q,N=!!w.aoMap,Wt=!!w.lightMap,He=!!w.bumpMap,Ge=!!w.normalMap,Ae=!!w.displacementMap,rt=!!w.emissiveMap,Te=!!w.metalnessMap,M=!!w.roughnessMap,b=w.anisotropy>0,z=w.clearcoat>0,J=w.dispersion>0,ie=w.iridescence>0,$=w.sheen>0,Me=w.transmission>0,de=b&&!!w.anisotropyMap,ge=z&&!!w.clearcoatMap,qe=z&&!!w.clearcoatNormalMap,re=z&&!!w.clearcoatRoughnessMap,_e=ie&&!!w.iridescenceMap,Re=ie&&!!w.iridescenceThicknessMap,Pe=$&&!!w.sheenColorMap,ve=$&&!!w.sheenRoughnessMap,Ve=!!w.specularMap,Ne=!!w.specularColorMap,it=!!w.specularIntensityMap,P=Me&&!!w.transmissionMap,ue=Me&&!!w.thicknessMap,W=!!w.gradientMap,Q=!!w.alphaMap,me=w.alphaTest>0,fe=!!w.alphaHash,De=!!w.extensions;let dt=$n;w.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(dt=i.toneMapping);const Mt={shaderID:he,shaderType:w.type,shaderName:w.name,vertexShader:oe,fragmentShader:D,defines:w.defines,customVertexShaderID:te,customFragmentShaderID:le,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:p,batching:Le,batchingColor:Le&&B._colorsTexture!==null,instancing:Ce,instancingColor:Ce&&B.instanceColor!==null,instancingMorph:Ce&&B.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ee===null?i.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:Qi,alphaToCoverage:!!w.alphaToCoverage,map:nt,matcap:Be,envMap:ct,envMapMode:ct&&q.mapping,envMapCubeUVHeight:V,aoMap:N,lightMap:Wt,bumpMap:He,normalMap:Ge,displacementMap:d&&Ae,emissiveMap:rt,normalMapObjectSpace:Ge&&w.normalMapType===Xh,normalMapTangentSpace:Ge&&w.normalMapType===Wh,metalnessMap:Te,roughnessMap:M,anisotropy:b,anisotropyMap:de,clearcoat:z,clearcoatMap:ge,clearcoatNormalMap:qe,clearcoatRoughnessMap:re,dispersion:J,iridescence:ie,iridescenceMap:_e,iridescenceThicknessMap:Re,sheen:$,sheenColorMap:Pe,sheenRoughnessMap:ve,specularMap:Ve,specularColorMap:Ne,specularIntensityMap:it,transmission:Me,transmissionMap:P,thicknessMap:ue,gradientMap:W,opaque:w.transparent===!1&&w.blending===Wi&&w.alphaToCoverage===!1,alphaMap:Q,alphaTest:me,alphaHash:fe,combine:w.combine,mapUv:nt&&y(w.map.channel),aoMapUv:N&&y(w.aoMap.channel),lightMapUv:Wt&&y(w.lightMap.channel),bumpMapUv:He&&y(w.bumpMap.channel),normalMapUv:Ge&&y(w.normalMap.channel),displacementMapUv:Ae&&y(w.displacementMap.channel),emissiveMapUv:rt&&y(w.emissiveMap.channel),metalnessMapUv:Te&&y(w.metalnessMap.channel),roughnessMapUv:M&&y(w.roughnessMap.channel),anisotropyMapUv:de&&y(w.anisotropyMap.channel),clearcoatMapUv:ge&&y(w.clearcoatMap.channel),clearcoatNormalMapUv:qe&&y(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:re&&y(w.clearcoatRoughnessMap.channel),iridescenceMapUv:_e&&y(w.iridescenceMap.channel),iridescenceThicknessMapUv:Re&&y(w.iridescenceThicknessMap.channel),sheenColorMapUv:Pe&&y(w.sheenColorMap.channel),sheenRoughnessMapUv:ve&&y(w.sheenRoughnessMap.channel),specularMapUv:Ve&&y(w.specularMap.channel),specularColorMapUv:Ne&&y(w.specularColorMap.channel),specularIntensityMapUv:it&&y(w.specularIntensityMap.channel),transmissionMapUv:P&&y(w.transmissionMap.channel),thicknessMapUv:ue&&y(w.thicknessMap.channel),alphaMapUv:Q&&y(w.alphaMap.channel),vertexTangents:!!K.attributes.tangent&&(Ge||b),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!K.attributes.uv&&(nt||Q),fog:!!j,useFog:w.fog===!0,fogExp2:!!j&&j.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:ye,skinning:B.isSkinnedMesh===!0,morphTargets:K.morphAttributes.position!==void 0,morphNormals:K.morphAttributes.normal!==void 0,morphColors:K.morphAttributes.color!==void 0,morphTargetsCount:O,morphTextureStride:ne,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:w.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:dt,decodeVideoTexture:nt&&w.map.isVideoTexture===!0&&je.getTransfer(w.map.colorSpace)===et,decodeVideoTextureEmissive:rt&&w.emissiveMap.isVideoTexture===!0&&je.getTransfer(w.emissiveMap.colorSpace)===et,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===gn,flipSided:w.side===zt,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:De&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(De&&w.extensions.multiDraw===!0||Le)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return Mt.vertexUv1s=c.has(1),Mt.vertexUv2s=c.has(2),Mt.vertexUv3s=c.has(3),c.clear(),Mt}function f(w){const v=[];if(w.shaderID?v.push(w.shaderID):(v.push(w.customVertexShaderID),v.push(w.customFragmentShaderID)),w.defines!==void 0)for(const C in w.defines)v.push(C),v.push(w.defines[C]);return w.isRawShaderMaterial===!1&&(T(v,w),E(v,w),v.push(i.outputColorSpace)),v.push(w.customProgramCacheKey),v.join()}function T(w,v){w.push(v.precision),w.push(v.outputColorSpace),w.push(v.envMapMode),w.push(v.envMapCubeUVHeight),w.push(v.mapUv),w.push(v.alphaMapUv),w.push(v.lightMapUv),w.push(v.aoMapUv),w.push(v.bumpMapUv),w.push(v.normalMapUv),w.push(v.displacementMapUv),w.push(v.emissiveMapUv),w.push(v.metalnessMapUv),w.push(v.roughnessMapUv),w.push(v.anisotropyMapUv),w.push(v.clearcoatMapUv),w.push(v.clearcoatNormalMapUv),w.push(v.clearcoatRoughnessMapUv),w.push(v.iridescenceMapUv),w.push(v.iridescenceThicknessMapUv),w.push(v.sheenColorMapUv),w.push(v.sheenRoughnessMapUv),w.push(v.specularMapUv),w.push(v.specularColorMapUv),w.push(v.specularIntensityMapUv),w.push(v.transmissionMapUv),w.push(v.thicknessMapUv),w.push(v.combine),w.push(v.fogExp2),w.push(v.sizeAttenuation),w.push(v.morphTargetsCount),w.push(v.morphAttributeCount),w.push(v.numDirLights),w.push(v.numPointLights),w.push(v.numSpotLights),w.push(v.numSpotLightMaps),w.push(v.numHemiLights),w.push(v.numRectAreaLights),w.push(v.numDirLightShadows),w.push(v.numPointLightShadows),w.push(v.numSpotLightShadows),w.push(v.numSpotLightShadowsWithMaps),w.push(v.numLightProbes),w.push(v.shadowMapType),w.push(v.toneMapping),w.push(v.numClippingPlanes),w.push(v.numClipIntersection),w.push(v.depthPacking)}function E(w,v){o.disableAll(),v.supportsVertexTextures&&o.enable(0),v.instancing&&o.enable(1),v.instancingColor&&o.enable(2),v.instancingMorph&&o.enable(3),v.matcap&&o.enable(4),v.envMap&&o.enable(5),v.normalMapObjectSpace&&o.enable(6),v.normalMapTangentSpace&&o.enable(7),v.clearcoat&&o.enable(8),v.iridescence&&o.enable(9),v.alphaTest&&o.enable(10),v.vertexColors&&o.enable(11),v.vertexAlphas&&o.enable(12),v.vertexUv1s&&o.enable(13),v.vertexUv2s&&o.enable(14),v.vertexUv3s&&o.enable(15),v.vertexTangents&&o.enable(16),v.anisotropy&&o.enable(17),v.alphaHash&&o.enable(18),v.batching&&o.enable(19),v.dispersion&&o.enable(20),v.batchingColor&&o.enable(21),w.push(o.mask),o.disableAll(),v.fog&&o.enable(0),v.useFog&&o.enable(1),v.flatShading&&o.enable(2),v.logarithmicDepthBuffer&&o.enable(3),v.reverseDepthBuffer&&o.enable(4),v.skinning&&o.enable(5),v.morphTargets&&o.enable(6),v.morphNormals&&o.enable(7),v.morphColors&&o.enable(8),v.premultipliedAlpha&&o.enable(9),v.shadowMapEnabled&&o.enable(10),v.doubleSided&&o.enable(11),v.flipSided&&o.enable(12),v.useDepthPacking&&o.enable(13),v.dithering&&o.enable(14),v.transmission&&o.enable(15),v.sheen&&o.enable(16),v.opaque&&o.enable(17),v.pointsUvs&&o.enable(18),v.decodeVideoTexture&&o.enable(19),v.decodeVideoTextureEmissive&&o.enable(20),v.alphaToCoverage&&o.enable(21),w.push(o.mask)}function _(w){const v=g[w.type];let C;if(v){const X=mn[v];C=Iu.clone(X.uniforms)}else C=w.uniforms;return C}function F(w,v){let C;for(let X=0,B=h.length;X<B;X++){const j=h[X];if(j.cacheKey===v){C=j,++C.usedTimes;break}}return C===void 0&&(C=new Km(i,v,w,r),h.push(C)),C}function R(w){if(--w.usedTimes===0){const v=h.indexOf(w);h[v]=h[h.length-1],h.pop(),w.destroy()}}function A(w){l.remove(w)}function L(){l.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:_,acquireProgram:F,releaseProgram:R,releaseShaderCache:A,programs:h,dispose:L}}function tg(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function ng(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Al(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Rl(){const i=[];let e=0;const t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u,d,p,g,y,m){let f=i[e];return f===void 0?(f={id:u.id,object:u,geometry:d,material:p,groupOrder:g,renderOrder:u.renderOrder,z:y,group:m},i[e]=f):(f.id=u.id,f.object=u,f.geometry=d,f.material=p,f.groupOrder=g,f.renderOrder=u.renderOrder,f.z=y,f.group=m),e++,f}function o(u,d,p,g,y,m){const f=a(u,d,p,g,y,m);p.transmission>0?n.push(f):p.transparent===!0?s.push(f):t.push(f)}function l(u,d,p,g,y,m){const f=a(u,d,p,g,y,m);p.transmission>0?n.unshift(f):p.transparent===!0?s.unshift(f):t.unshift(f)}function c(u,d){t.length>1&&t.sort(u||ng),n.length>1&&n.sort(d||Al),s.length>1&&s.sort(d||Al)}function h(){for(let u=e,d=i.length;u<d;u++){const p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function ig(){let i=new WeakMap;function e(n,s){const r=i.get(n);let a;return r===void 0?(a=new Rl,i.set(n,[a])):s>=r.length?(a=new Rl,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function sg(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new k,color:new ze};break;case"SpotLight":t={position:new k,direction:new k,color:new ze,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new k,color:new ze,distance:0,decay:0};break;case"HemisphereLight":t={direction:new k,skyColor:new ze,groundColor:new ze};break;case"RectAreaLight":t={color:new ze,position:new k,halfWidth:new k,halfHeight:new k};break}return i[e.id]=t,t}}}function rg(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Oe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Oe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Oe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let ag=0;function og(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function lg(i){const e=new sg,t=rg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new k);const s=new k,r=new ut,a=new ut;function o(c){let h=0,u=0,d=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let p=0,g=0,y=0,m=0,f=0,T=0,E=0,_=0,F=0,R=0,A=0;c.sort(og);for(let w=0,v=c.length;w<v;w++){const C=c[w],X=C.color,B=C.intensity,j=C.distance,K=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=X.r*B,u+=X.g*B,d+=X.b*B;else if(C.isLightProbe){for(let Y=0;Y<9;Y++)n.probe[Y].addScaledVector(C.sh.coefficients[Y],B);A++}else if(C.isDirectionalLight){const Y=e.get(C);if(Y.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const q=C.shadow,V=t.get(C);V.shadowIntensity=q.intensity,V.shadowBias=q.bias,V.shadowNormalBias=q.normalBias,V.shadowRadius=q.radius,V.shadowMapSize=q.mapSize,n.directionalShadow[p]=V,n.directionalShadowMap[p]=K,n.directionalShadowMatrix[p]=C.shadow.matrix,T++}n.directional[p]=Y,p++}else if(C.isSpotLight){const Y=e.get(C);Y.position.setFromMatrixPosition(C.matrixWorld),Y.color.copy(X).multiplyScalar(B),Y.distance=j,Y.coneCos=Math.cos(C.angle),Y.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),Y.decay=C.decay,n.spot[y]=Y;const q=C.shadow;if(C.map&&(n.spotLightMap[F]=C.map,F++,q.updateMatrices(C),C.castShadow&&R++),n.spotLightMatrix[y]=q.matrix,C.castShadow){const V=t.get(C);V.shadowIntensity=q.intensity,V.shadowBias=q.bias,V.shadowNormalBias=q.normalBias,V.shadowRadius=q.radius,V.shadowMapSize=q.mapSize,n.spotShadow[y]=V,n.spotShadowMap[y]=K,_++}y++}else if(C.isRectAreaLight){const Y=e.get(C);Y.color.copy(X).multiplyScalar(B),Y.halfWidth.set(C.width*.5,0,0),Y.halfHeight.set(0,C.height*.5,0),n.rectArea[m]=Y,m++}else if(C.isPointLight){const Y=e.get(C);if(Y.color.copy(C.color).multiplyScalar(C.intensity),Y.distance=C.distance,Y.decay=C.decay,C.castShadow){const q=C.shadow,V=t.get(C);V.shadowIntensity=q.intensity,V.shadowBias=q.bias,V.shadowNormalBias=q.normalBias,V.shadowRadius=q.radius,V.shadowMapSize=q.mapSize,V.shadowCameraNear=q.camera.near,V.shadowCameraFar=q.camera.far,n.pointShadow[g]=V,n.pointShadowMap[g]=K,n.pointShadowMatrix[g]=C.shadow.matrix,E++}n.point[g]=Y,g++}else if(C.isHemisphereLight){const Y=e.get(C);Y.skyColor.copy(C.color).multiplyScalar(B),Y.groundColor.copy(C.groundColor).multiplyScalar(B),n.hemi[f]=Y,f++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ce.LTC_FLOAT_1,n.rectAreaLTC2=ce.LTC_FLOAT_2):(n.rectAreaLTC1=ce.LTC_HALF_1,n.rectAreaLTC2=ce.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;const L=n.hash;(L.directionalLength!==p||L.pointLength!==g||L.spotLength!==y||L.rectAreaLength!==m||L.hemiLength!==f||L.numDirectionalShadows!==T||L.numPointShadows!==E||L.numSpotShadows!==_||L.numSpotMaps!==F||L.numLightProbes!==A)&&(n.directional.length=p,n.spot.length=y,n.rectArea.length=m,n.point.length=g,n.hemi.length=f,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.pointShadow.length=E,n.pointShadowMap.length=E,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=T,n.pointShadowMatrix.length=E,n.spotLightMatrix.length=_+F-R,n.spotLightMap.length=F,n.numSpotLightShadowsWithMaps=R,n.numLightProbes=A,L.directionalLength=p,L.pointLength=g,L.spotLength=y,L.rectAreaLength=m,L.hemiLength=f,L.numDirectionalShadows=T,L.numPointShadows=E,L.numSpotShadows=_,L.numSpotMaps=F,L.numLightProbes=A,n.version=ag++)}function l(c,h){let u=0,d=0,p=0,g=0,y=0;const m=h.matrixWorldInverse;for(let f=0,T=c.length;f<T;f++){const E=c[f];if(E.isDirectionalLight){const _=n.directional[u];_.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),u++}else if(E.isSpotLight){const _=n.spot[p];_.position.setFromMatrixPosition(E.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),p++}else if(E.isRectAreaLight){const _=n.rectArea[g];_.position.setFromMatrixPosition(E.matrixWorld),_.position.applyMatrix4(m),a.identity(),r.copy(E.matrixWorld),r.premultiply(m),a.extractRotation(r),_.halfWidth.set(E.width*.5,0,0),_.halfHeight.set(0,E.height*.5,0),_.halfWidth.applyMatrix4(a),_.halfHeight.applyMatrix4(a),g++}else if(E.isPointLight){const _=n.point[d];_.position.setFromMatrixPosition(E.matrixWorld),_.position.applyMatrix4(m),d++}else if(E.isHemisphereLight){const _=n.hemi[y];_.direction.setFromMatrixPosition(E.matrixWorld),_.direction.transformDirection(m),y++}}}return{setup:o,setupView:l,state:n}}function Cl(i){const e=new lg(i),t=[],n=[];function s(h){c.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function a(h){n.push(h)}function o(){e.setup(t)}function l(h){e.setupView(t,h)}const c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function cg(i){let e=new WeakMap;function t(s,r=0){const a=e.get(s);let o;return a===void 0?(o=new Cl(i),e.set(s,[o])):r>=a.length?(o=new Cl(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}class hg extends ts{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Gh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class ug extends ts{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const dg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fg=`uniform sampler2D shadow_pass;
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
}`;function pg(i,e,t){let n=new Rc;const s=new Oe,r=new Oe,a=new mt,o=new hg({depthPacking:Vh}),l=new ug,c={},h=t.maxTextureSize,u={[Dn]:zt,[zt]:Dn,[gn]:gn},d=new Nn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Oe},radius:{value:4}},vertexShader:dg,fragmentShader:fg}),p=d.clone();p.defines.HORIZONTAL_PASS=1;const g=new Kt;g.setAttribute("position",new Vt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const y=new Ct(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=rc;let f=this.type;this.render=function(R,A,L){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||R.length===0)return;const w=i.getRenderTarget(),v=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),X=i.state;X.setBlending(Yn),X.buffers.color.setClear(1,1,1,1),X.buffers.depth.setTest(!0),X.setScissorTest(!1);const B=f!==Tn&&this.type===Tn,j=f===Tn&&this.type!==Tn;for(let K=0,Y=R.length;K<Y;K++){const q=R[K],V=q.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",q,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);const he=V.getFrameExtents();if(s.multiply(he),r.copy(V.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/he.x),s.x=r.x*he.x,V.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/he.y),s.y=r.y*he.y,V.mapSize.y=r.y)),V.map===null||B===!0||j===!0){const O=this.type!==Tn?{minFilter:on,magFilter:on}:{};V.map!==null&&V.map.dispose(),V.map=new yi(s.x,s.y,O),V.map.texture.name=q.name+".shadowMap",V.camera.updateProjectionMatrix()}i.setRenderTarget(V.map),i.clear();const S=V.getViewportCount();for(let O=0;O<S;O++){const ne=V.getViewport(O);a.set(r.x*ne.x,r.y*ne.y,r.x*ne.z,r.y*ne.w),X.viewport(a),V.updateMatrices(q,O),n=V.getFrustum(),_(A,L,V.camera,q,this.type)}V.isPointLightShadow!==!0&&this.type===Tn&&T(V,L),V.needsUpdate=!1}f=this.type,m.needsUpdate=!1,i.setRenderTarget(w,v,C)};function T(R,A){const L=e.update(y);d.defines.VSM_SAMPLES!==R.blurSamples&&(d.defines.VSM_SAMPLES=R.blurSamples,p.defines.VSM_SAMPLES=R.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new yi(s.x,s.y)),d.uniforms.shadow_pass.value=R.map.texture,d.uniforms.resolution.value=R.mapSize,d.uniforms.radius.value=R.radius,i.setRenderTarget(R.mapPass),i.clear(),i.renderBufferDirect(A,null,L,d,y,null),p.uniforms.shadow_pass.value=R.mapPass.texture,p.uniforms.resolution.value=R.mapSize,p.uniforms.radius.value=R.radius,i.setRenderTarget(R.map),i.clear(),i.renderBufferDirect(A,null,L,p,y,null)}function E(R,A,L,w){let v=null;const C=L.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(C!==void 0)v=C;else if(v=L.isPointLight===!0?l:o,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){const X=v.uuid,B=A.uuid;let j=c[X];j===void 0&&(j={},c[X]=j);let K=j[B];K===void 0&&(K=v.clone(),j[B]=K,A.addEventListener("dispose",F)),v=K}if(v.visible=A.visible,v.wireframe=A.wireframe,w===Tn?v.side=A.shadowSide!==null?A.shadowSide:A.side:v.side=A.shadowSide!==null?A.shadowSide:u[A.side],v.alphaMap=A.alphaMap,v.alphaTest=A.alphaTest,v.map=A.map,v.clipShadows=A.clipShadows,v.clippingPlanes=A.clippingPlanes,v.clipIntersection=A.clipIntersection,v.displacementMap=A.displacementMap,v.displacementScale=A.displacementScale,v.displacementBias=A.displacementBias,v.wireframeLinewidth=A.wireframeLinewidth,v.linewidth=A.linewidth,L.isPointLight===!0&&v.isMeshDistanceMaterial===!0){const X=i.properties.get(v);X.light=L}return v}function _(R,A,L,w,v){if(R.visible===!1)return;if(R.layers.test(A.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&v===Tn)&&(!R.frustumCulled||n.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,R.matrixWorld);const B=e.update(R),j=R.material;if(Array.isArray(j)){const K=B.groups;for(let Y=0,q=K.length;Y<q;Y++){const V=K[Y],he=j[V.materialIndex];if(he&&he.visible){const S=E(R,he,w,v);R.onBeforeShadow(i,R,A,L,B,S,V),i.renderBufferDirect(L,null,B,S,R,V),R.onAfterShadow(i,R,A,L,B,S,V)}}}else if(j.visible){const K=E(R,j,w,v);R.onBeforeShadow(i,R,A,L,B,K,null),i.renderBufferDirect(L,null,B,K,R,null),R.onAfterShadow(i,R,A,L,B,K,null)}}const X=R.children;for(let B=0,j=X.length;B<j;B++)_(X[B],A,L,w,v)}function F(R){R.target.removeEventListener("dispose",F);for(const L in c){const w=c[L],v=R.target.uuid;v in w&&(w[v].dispose(),delete w[v])}}}const mg={[va]:ba,[xa]:Ma,[wa]:Ea,[ji]:Sa,[ba]:va,[Ma]:xa,[Ea]:wa,[Sa]:ji};function gg(i,e){function t(){let P=!1;const ue=new mt;let W=null;const Q=new mt(0,0,0,0);return{setMask:function(me){W!==me&&!P&&(i.colorMask(me,me,me,me),W=me)},setLocked:function(me){P=me},setClear:function(me,fe,De,dt,Mt){Mt===!0&&(me*=dt,fe*=dt,De*=dt),ue.set(me,fe,De,dt),Q.equals(ue)===!1&&(i.clearColor(me,fe,De,dt),Q.copy(ue))},reset:function(){P=!1,W=null,Q.set(-1,0,0,0)}}}function n(){let P=!1,ue=!1,W=null,Q=null,me=null;return{setReversed:function(fe){if(ue!==fe){const De=e.get("EXT_clip_control");ue?De.clipControlEXT(De.LOWER_LEFT_EXT,De.ZERO_TO_ONE_EXT):De.clipControlEXT(De.LOWER_LEFT_EXT,De.NEGATIVE_ONE_TO_ONE_EXT);const dt=me;me=null,this.setClear(dt)}ue=fe},getReversed:function(){return ue},setTest:function(fe){fe?ee(i.DEPTH_TEST):ye(i.DEPTH_TEST)},setMask:function(fe){W!==fe&&!P&&(i.depthMask(fe),W=fe)},setFunc:function(fe){if(ue&&(fe=mg[fe]),Q!==fe){switch(fe){case va:i.depthFunc(i.NEVER);break;case ba:i.depthFunc(i.ALWAYS);break;case xa:i.depthFunc(i.LESS);break;case ji:i.depthFunc(i.LEQUAL);break;case wa:i.depthFunc(i.EQUAL);break;case Sa:i.depthFunc(i.GEQUAL);break;case Ma:i.depthFunc(i.GREATER);break;case Ea:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Q=fe}},setLocked:function(fe){P=fe},setClear:function(fe){me!==fe&&(ue&&(fe=1-fe),i.clearDepth(fe),me=fe)},reset:function(){P=!1,W=null,Q=null,me=null,ue=!1}}}function s(){let P=!1,ue=null,W=null,Q=null,me=null,fe=null,De=null,dt=null,Mt=null;return{setTest:function(Je){P||(Je?ee(i.STENCIL_TEST):ye(i.STENCIL_TEST))},setMask:function(Je){ue!==Je&&!P&&(i.stencilMask(Je),ue=Je)},setFunc:function(Je,Zt,vn){(W!==Je||Q!==Zt||me!==vn)&&(i.stencilFunc(Je,Zt,vn),W=Je,Q=Zt,me=vn)},setOp:function(Je,Zt,vn){(fe!==Je||De!==Zt||dt!==vn)&&(i.stencilOp(Je,Zt,vn),fe=Je,De=Zt,dt=vn)},setLocked:function(Je){P=Je},setClear:function(Je){Mt!==Je&&(i.clearStencil(Je),Mt=Je)},reset:function(){P=!1,ue=null,W=null,Q=null,me=null,fe=null,De=null,dt=null,Mt=null}}}const r=new t,a=new n,o=new s,l=new WeakMap,c=new WeakMap;let h={},u={},d=new WeakMap,p=[],g=null,y=!1,m=null,f=null,T=null,E=null,_=null,F=null,R=null,A=new ze(0,0,0),L=0,w=!1,v=null,C=null,X=null,B=null,j=null;const K=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let Y=!1,q=0;const V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(V)[1]),Y=q>=1):V.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),Y=q>=2);let he=null,S={};const O=i.getParameter(i.SCISSOR_BOX),ne=i.getParameter(i.VIEWPORT),oe=new mt().fromArray(O),D=new mt().fromArray(ne);function te(P,ue,W,Q){const me=new Uint8Array(4),fe=i.createTexture();i.bindTexture(P,fe),i.texParameteri(P,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(P,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let De=0;De<W;De++)P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY?i.texImage3D(ue,0,i.RGBA,1,1,Q,0,i.RGBA,i.UNSIGNED_BYTE,me):i.texImage2D(ue+De,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,me);return fe}const le={};le[i.TEXTURE_2D]=te(i.TEXTURE_2D,i.TEXTURE_2D,1),le[i.TEXTURE_CUBE_MAP]=te(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),le[i.TEXTURE_2D_ARRAY]=te(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),le[i.TEXTURE_3D]=te(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ee(i.DEPTH_TEST),a.setFunc(ji),He(!1),Ge(Do),ee(i.CULL_FACE),N(Yn);function ee(P){h[P]!==!0&&(i.enable(P),h[P]=!0)}function ye(P){h[P]!==!1&&(i.disable(P),h[P]=!1)}function Ce(P,ue){return u[P]!==ue?(i.bindFramebuffer(P,ue),u[P]=ue,P===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=ue),P===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=ue),!0):!1}function Le(P,ue){let W=p,Q=!1;if(P){W=d.get(ue),W===void 0&&(W=[],d.set(ue,W));const me=P.textures;if(W.length!==me.length||W[0]!==i.COLOR_ATTACHMENT0){for(let fe=0,De=me.length;fe<De;fe++)W[fe]=i.COLOR_ATTACHMENT0+fe;W.length=me.length,Q=!0}}else W[0]!==i.BACK&&(W[0]=i.BACK,Q=!0);Q&&i.drawBuffers(W)}function nt(P){return g!==P?(i.useProgram(P),g=P,!0):!1}const Be={[ci]:i.FUNC_ADD,[mh]:i.FUNC_SUBTRACT,[gh]:i.FUNC_REVERSE_SUBTRACT};Be[yh]=i.MIN,Be[_h]=i.MAX;const ct={[vh]:i.ZERO,[bh]:i.ONE,[xh]:i.SRC_COLOR,[ya]:i.SRC_ALPHA,[Ah]:i.SRC_ALPHA_SATURATE,[Eh]:i.DST_COLOR,[Sh]:i.DST_ALPHA,[wh]:i.ONE_MINUS_SRC_COLOR,[_a]:i.ONE_MINUS_SRC_ALPHA,[Th]:i.ONE_MINUS_DST_COLOR,[Mh]:i.ONE_MINUS_DST_ALPHA,[Rh]:i.CONSTANT_COLOR,[Ch]:i.ONE_MINUS_CONSTANT_COLOR,[Ph]:i.CONSTANT_ALPHA,[kh]:i.ONE_MINUS_CONSTANT_ALPHA};function N(P,ue,W,Q,me,fe,De,dt,Mt,Je){if(P===Yn){y===!0&&(ye(i.BLEND),y=!1);return}if(y===!1&&(ee(i.BLEND),y=!0),P!==ph){if(P!==m||Je!==w){if((f!==ci||_!==ci)&&(i.blendEquation(i.FUNC_ADD),f=ci,_=ci),Je)switch(P){case Wi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case bs:i.blendFunc(i.ONE,i.ONE);break;case Uo:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Io:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",P);break}else switch(P){case Wi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case bs:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Uo:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Io:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",P);break}T=null,E=null,F=null,R=null,A.set(0,0,0),L=0,m=P,w=Je}return}me=me||ue,fe=fe||W,De=De||Q,(ue!==f||me!==_)&&(i.blendEquationSeparate(Be[ue],Be[me]),f=ue,_=me),(W!==T||Q!==E||fe!==F||De!==R)&&(i.blendFuncSeparate(ct[W],ct[Q],ct[fe],ct[De]),T=W,E=Q,F=fe,R=De),(dt.equals(A)===!1||Mt!==L)&&(i.blendColor(dt.r,dt.g,dt.b,Mt),A.copy(dt),L=Mt),m=P,w=!1}function Wt(P,ue){P.side===gn?ye(i.CULL_FACE):ee(i.CULL_FACE);let W=P.side===zt;ue&&(W=!W),He(W),P.blending===Wi&&P.transparent===!1?N(Yn):N(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),a.setFunc(P.depthFunc),a.setTest(P.depthTest),a.setMask(P.depthWrite),r.setMask(P.colorWrite);const Q=P.stencilWrite;o.setTest(Q),Q&&(o.setMask(P.stencilWriteMask),o.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),o.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),rt(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?ee(i.SAMPLE_ALPHA_TO_COVERAGE):ye(i.SAMPLE_ALPHA_TO_COVERAGE)}function He(P){v!==P&&(P?i.frontFace(i.CW):i.frontFace(i.CCW),v=P)}function Ge(P){P!==uh?(ee(i.CULL_FACE),P!==C&&(P===Do?i.cullFace(i.BACK):P===dh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ye(i.CULL_FACE),C=P}function Ae(P){P!==X&&(Y&&i.lineWidth(P),X=P)}function rt(P,ue,W){P?(ee(i.POLYGON_OFFSET_FILL),(B!==ue||j!==W)&&(i.polygonOffset(ue,W),B=ue,j=W)):ye(i.POLYGON_OFFSET_FILL)}function Te(P){P?ee(i.SCISSOR_TEST):ye(i.SCISSOR_TEST)}function M(P){P===void 0&&(P=i.TEXTURE0+K-1),he!==P&&(i.activeTexture(P),he=P)}function b(P,ue,W){W===void 0&&(he===null?W=i.TEXTURE0+K-1:W=he);let Q=S[W];Q===void 0&&(Q={type:void 0,texture:void 0},S[W]=Q),(Q.type!==P||Q.texture!==ue)&&(he!==W&&(i.activeTexture(W),he=W),i.bindTexture(P,ue||le[P]),Q.type=P,Q.texture=ue)}function z(){const P=S[he];P!==void 0&&P.type!==void 0&&(i.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function J(){try{i.compressedTexImage2D.apply(i,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function ie(){try{i.compressedTexImage3D.apply(i,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function $(){try{i.texSubImage2D.apply(i,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Me(){try{i.texSubImage3D.apply(i,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function de(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function ge(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function qe(){try{i.texStorage2D.apply(i,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function re(){try{i.texStorage3D.apply(i,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function _e(){try{i.texImage2D.apply(i,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Re(){try{i.texImage3D.apply(i,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Pe(P){oe.equals(P)===!1&&(i.scissor(P.x,P.y,P.z,P.w),oe.copy(P))}function ve(P){D.equals(P)===!1&&(i.viewport(P.x,P.y,P.z,P.w),D.copy(P))}function Ve(P,ue){let W=c.get(ue);W===void 0&&(W=new WeakMap,c.set(ue,W));let Q=W.get(P);Q===void 0&&(Q=i.getUniformBlockIndex(ue,P.name),W.set(P,Q))}function Ne(P,ue){const Q=c.get(ue).get(P);l.get(ue)!==Q&&(i.uniformBlockBinding(ue,Q,P.__bindingPointIndex),l.set(ue,Q))}function it(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},he=null,S={},u={},d=new WeakMap,p=[],g=null,y=!1,m=null,f=null,T=null,E=null,_=null,F=null,R=null,A=new ze(0,0,0),L=0,w=!1,v=null,C=null,X=null,B=null,j=null,oe.set(0,0,i.canvas.width,i.canvas.height),D.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ee,disable:ye,bindFramebuffer:Ce,drawBuffers:Le,useProgram:nt,setBlending:N,setMaterial:Wt,setFlipSided:He,setCullFace:Ge,setLineWidth:Ae,setPolygonOffset:rt,setScissorTest:Te,activeTexture:M,bindTexture:b,unbindTexture:z,compressedTexImage2D:J,compressedTexImage3D:ie,texImage2D:_e,texImage3D:Re,updateUBOMapping:Ve,uniformBlockBinding:Ne,texStorage2D:qe,texStorage3D:re,texSubImage2D:$,texSubImage3D:Me,compressedTexSubImage2D:de,compressedTexSubImage3D:ge,scissor:Pe,viewport:ve,reset:it}}function Pl(i,e,t,n){const s=yg(n);switch(t){case uc:return i*e;case fc:return i*e;case pc:return i*e*2;case mc:return i*e/s.components*s.byteLength;case uo:return i*e/s.components*s.byteLength;case gc:return i*e*2/s.components*s.byteLength;case fo:return i*e*2/s.components*s.byteLength;case dc:return i*e*3/s.components*s.byteLength;case rn:return i*e*4/s.components*s.byteLength;case po:return i*e*4/s.components*s.byteLength;case pr:case mr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case gr:case yr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ka:case Da:return Math.max(i,16)*Math.max(e,8)/4;case Pa:case La:return Math.max(i,8)*Math.max(e,8)/2;case Ua:case Ia:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Na:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Fa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Oa:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case za:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Ba:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Ha:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Ga:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Va:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Wa:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Xa:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case qa:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case ja:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Ya:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case $a:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Ka:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case _r:case Za:case Ja:return Math.ceil(i/4)*Math.ceil(e/4)*16;case yc:case Qa:return Math.ceil(i/4)*Math.ceil(e/4)*8;case eo:case to:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function yg(i){switch(i){case Un:case lc:return{byteLength:1,components:1};case xs:case cc:case As:return{byteLength:2,components:1};case co:case ho:return{byteLength:2,components:4};case gi:case lo:case Cn:return{byteLength:4,components:1};case hc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function _g(i,e,t,n,s,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Oe,h=new WeakMap;let u;const d=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(M,b){return p?new OffscreenCanvas(M,b):wr("canvas")}function y(M,b,z){let J=1;const ie=Te(M);if((ie.width>z||ie.height>z)&&(J=z/Math.max(ie.width,ie.height)),J<1)if(typeof HTMLImageElement<"u"&&M instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&M instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&M instanceof ImageBitmap||typeof VideoFrame<"u"&&M instanceof VideoFrame){const $=Math.floor(J*ie.width),Me=Math.floor(J*ie.height);u===void 0&&(u=g($,Me));const de=b?g($,Me):u;return de.width=$,de.height=Me,de.getContext("2d").drawImage(M,0,0,$,Me),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ie.width+"x"+ie.height+") to ("+$+"x"+Me+")."),de}else return"data"in M&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ie.width+"x"+ie.height+")."),M;return M}function m(M){return M.generateMipmaps}function f(M){i.generateMipmap(M)}function T(M){return M.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:M.isWebGL3DRenderTarget?i.TEXTURE_3D:M.isWebGLArrayRenderTarget||M.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(M,b,z,J,ie=!1){if(M!==null){if(i[M]!==void 0)return i[M];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+M+"'")}let $=b;if(b===i.RED&&(z===i.FLOAT&&($=i.R32F),z===i.HALF_FLOAT&&($=i.R16F),z===i.UNSIGNED_BYTE&&($=i.R8)),b===i.RED_INTEGER&&(z===i.UNSIGNED_BYTE&&($=i.R8UI),z===i.UNSIGNED_SHORT&&($=i.R16UI),z===i.UNSIGNED_INT&&($=i.R32UI),z===i.BYTE&&($=i.R8I),z===i.SHORT&&($=i.R16I),z===i.INT&&($=i.R32I)),b===i.RG&&(z===i.FLOAT&&($=i.RG32F),z===i.HALF_FLOAT&&($=i.RG16F),z===i.UNSIGNED_BYTE&&($=i.RG8)),b===i.RG_INTEGER&&(z===i.UNSIGNED_BYTE&&($=i.RG8UI),z===i.UNSIGNED_SHORT&&($=i.RG16UI),z===i.UNSIGNED_INT&&($=i.RG32UI),z===i.BYTE&&($=i.RG8I),z===i.SHORT&&($=i.RG16I),z===i.INT&&($=i.RG32I)),b===i.RGB_INTEGER&&(z===i.UNSIGNED_BYTE&&($=i.RGB8UI),z===i.UNSIGNED_SHORT&&($=i.RGB16UI),z===i.UNSIGNED_INT&&($=i.RGB32UI),z===i.BYTE&&($=i.RGB8I),z===i.SHORT&&($=i.RGB16I),z===i.INT&&($=i.RGB32I)),b===i.RGBA_INTEGER&&(z===i.UNSIGNED_BYTE&&($=i.RGBA8UI),z===i.UNSIGNED_SHORT&&($=i.RGBA16UI),z===i.UNSIGNED_INT&&($=i.RGBA32UI),z===i.BYTE&&($=i.RGBA8I),z===i.SHORT&&($=i.RGBA16I),z===i.INT&&($=i.RGBA32I)),b===i.RGB&&z===i.UNSIGNED_INT_5_9_9_9_REV&&($=i.RGB9_E5),b===i.RGBA){const Me=ie?kr:je.getTransfer(J);z===i.FLOAT&&($=i.RGBA32F),z===i.HALF_FLOAT&&($=i.RGBA16F),z===i.UNSIGNED_BYTE&&($=Me===et?i.SRGB8_ALPHA8:i.RGBA8),z===i.UNSIGNED_SHORT_4_4_4_4&&($=i.RGBA4),z===i.UNSIGNED_SHORT_5_5_5_1&&($=i.RGB5_A1)}return($===i.R16F||$===i.R32F||$===i.RG16F||$===i.RG32F||$===i.RGBA16F||$===i.RGBA32F)&&e.get("EXT_color_buffer_float"),$}function _(M,b){let z;return M?b===null||b===gi||b===Ki?z=i.DEPTH24_STENCIL8:b===Cn?z=i.DEPTH32F_STENCIL8:b===xs&&(z=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===gi||b===Ki?z=i.DEPTH_COMPONENT24:b===Cn?z=i.DEPTH_COMPONENT32F:b===xs&&(z=i.DEPTH_COMPONENT16),z}function F(M,b){return m(M)===!0||M.isFramebufferTexture&&M.minFilter!==on&&M.minFilter!==$t?Math.log2(Math.max(b.width,b.height))+1:M.mipmaps!==void 0&&M.mipmaps.length>0?M.mipmaps.length:M.isCompressedTexture&&Array.isArray(M.image)?b.mipmaps.length:1}function R(M){const b=M.target;b.removeEventListener("dispose",R),L(b),b.isVideoTexture&&h.delete(b)}function A(M){const b=M.target;b.removeEventListener("dispose",A),v(b)}function L(M){const b=n.get(M);if(b.__webglInit===void 0)return;const z=M.source,J=d.get(z);if(J){const ie=J[b.__cacheKey];ie.usedTimes--,ie.usedTimes===0&&w(M),Object.keys(J).length===0&&d.delete(z)}n.remove(M)}function w(M){const b=n.get(M);i.deleteTexture(b.__webglTexture);const z=M.source,J=d.get(z);delete J[b.__cacheKey],a.memory.textures--}function v(M){const b=n.get(M);if(M.depthTexture&&(M.depthTexture.dispose(),n.remove(M.depthTexture)),M.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(b.__webglFramebuffer[J]))for(let ie=0;ie<b.__webglFramebuffer[J].length;ie++)i.deleteFramebuffer(b.__webglFramebuffer[J][ie]);else i.deleteFramebuffer(b.__webglFramebuffer[J]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[J])}else{if(Array.isArray(b.__webglFramebuffer))for(let J=0;J<b.__webglFramebuffer.length;J++)i.deleteFramebuffer(b.__webglFramebuffer[J]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let J=0;J<b.__webglColorRenderbuffer.length;J++)b.__webglColorRenderbuffer[J]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[J]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const z=M.textures;for(let J=0,ie=z.length;J<ie;J++){const $=n.get(z[J]);$.__webglTexture&&(i.deleteTexture($.__webglTexture),a.memory.textures--),n.remove(z[J])}n.remove(M)}let C=0;function X(){C=0}function B(){const M=C;return M>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+M+" texture units while this GPU supports only "+s.maxTextures),C+=1,M}function j(M){const b=[];return b.push(M.wrapS),b.push(M.wrapT),b.push(M.wrapR||0),b.push(M.magFilter),b.push(M.minFilter),b.push(M.anisotropy),b.push(M.internalFormat),b.push(M.format),b.push(M.type),b.push(M.generateMipmaps),b.push(M.premultiplyAlpha),b.push(M.flipY),b.push(M.unpackAlignment),b.push(M.colorSpace),b.join()}function K(M,b){const z=n.get(M);if(M.isVideoTexture&&Ae(M),M.isRenderTargetTexture===!1&&M.version>0&&z.__version!==M.version){const J=M.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{D(z,M,b);return}}t.bindTexture(i.TEXTURE_2D,z.__webglTexture,i.TEXTURE0+b)}function Y(M,b){const z=n.get(M);if(M.version>0&&z.__version!==M.version){D(z,M,b);return}t.bindTexture(i.TEXTURE_2D_ARRAY,z.__webglTexture,i.TEXTURE0+b)}function q(M,b){const z=n.get(M);if(M.version>0&&z.__version!==M.version){D(z,M,b);return}t.bindTexture(i.TEXTURE_3D,z.__webglTexture,i.TEXTURE0+b)}function V(M,b){const z=n.get(M);if(M.version>0&&z.__version!==M.version){te(z,M,b);return}t.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+b)}const he={[Ra]:i.REPEAT,[ui]:i.CLAMP_TO_EDGE,[Ca]:i.MIRRORED_REPEAT},S={[on]:i.NEAREST,[Hh]:i.NEAREST_MIPMAP_NEAREST,[Us]:i.NEAREST_MIPMAP_LINEAR,[$t]:i.LINEAR,[Ir]:i.LINEAR_MIPMAP_NEAREST,[qn]:i.LINEAR_MIPMAP_LINEAR},O={[qh]:i.NEVER,[Jh]:i.ALWAYS,[jh]:i.LESS,[_c]:i.LEQUAL,[Yh]:i.EQUAL,[Zh]:i.GEQUAL,[$h]:i.GREATER,[Kh]:i.NOTEQUAL};function ne(M,b){if(b.type===Cn&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===$t||b.magFilter===Ir||b.magFilter===Us||b.magFilter===qn||b.minFilter===$t||b.minFilter===Ir||b.minFilter===Us||b.minFilter===qn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(M,i.TEXTURE_WRAP_S,he[b.wrapS]),i.texParameteri(M,i.TEXTURE_WRAP_T,he[b.wrapT]),(M===i.TEXTURE_3D||M===i.TEXTURE_2D_ARRAY)&&i.texParameteri(M,i.TEXTURE_WRAP_R,he[b.wrapR]),i.texParameteri(M,i.TEXTURE_MAG_FILTER,S[b.magFilter]),i.texParameteri(M,i.TEXTURE_MIN_FILTER,S[b.minFilter]),b.compareFunction&&(i.texParameteri(M,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(M,i.TEXTURE_COMPARE_FUNC,O[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===on||b.minFilter!==Us&&b.minFilter!==qn||b.type===Cn&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){const z=e.get("EXT_texture_filter_anisotropic");i.texParameterf(M,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function oe(M,b){let z=!1;M.__webglInit===void 0&&(M.__webglInit=!0,b.addEventListener("dispose",R));const J=b.source;let ie=d.get(J);ie===void 0&&(ie={},d.set(J,ie));const $=j(b);if($!==M.__cacheKey){ie[$]===void 0&&(ie[$]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,z=!0),ie[$].usedTimes++;const Me=ie[M.__cacheKey];Me!==void 0&&(ie[M.__cacheKey].usedTimes--,Me.usedTimes===0&&w(b)),M.__cacheKey=$,M.__webglTexture=ie[$].texture}return z}function D(M,b,z){let J=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(J=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(J=i.TEXTURE_3D);const ie=oe(M,b),$=b.source;t.bindTexture(J,M.__webglTexture,i.TEXTURE0+z);const Me=n.get($);if($.version!==Me.__version||ie===!0){t.activeTexture(i.TEXTURE0+z);const de=je.getPrimaries(je.workingColorSpace),ge=b.colorSpace===Xn?null:je.getPrimaries(b.colorSpace),qe=b.colorSpace===Xn||de===ge?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,qe);let re=y(b.image,!1,s.maxTextureSize);re=rt(b,re);const _e=r.convert(b.format,b.colorSpace),Re=r.convert(b.type);let Pe=E(b.internalFormat,_e,Re,b.colorSpace,b.isVideoTexture);ne(J,b);let ve;const Ve=b.mipmaps,Ne=b.isVideoTexture!==!0,it=Me.__version===void 0||ie===!0,P=$.dataReady,ue=F(b,re);if(b.isDepthTexture)Pe=_(b.format===Zi,b.type),it&&(Ne?t.texStorage2D(i.TEXTURE_2D,1,Pe,re.width,re.height):t.texImage2D(i.TEXTURE_2D,0,Pe,re.width,re.height,0,_e,Re,null));else if(b.isDataTexture)if(Ve.length>0){Ne&&it&&t.texStorage2D(i.TEXTURE_2D,ue,Pe,Ve[0].width,Ve[0].height);for(let W=0,Q=Ve.length;W<Q;W++)ve=Ve[W],Ne?P&&t.texSubImage2D(i.TEXTURE_2D,W,0,0,ve.width,ve.height,_e,Re,ve.data):t.texImage2D(i.TEXTURE_2D,W,Pe,ve.width,ve.height,0,_e,Re,ve.data);b.generateMipmaps=!1}else Ne?(it&&t.texStorage2D(i.TEXTURE_2D,ue,Pe,re.width,re.height),P&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,re.width,re.height,_e,Re,re.data)):t.texImage2D(i.TEXTURE_2D,0,Pe,re.width,re.height,0,_e,Re,re.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){Ne&&it&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ue,Pe,Ve[0].width,Ve[0].height,re.depth);for(let W=0,Q=Ve.length;W<Q;W++)if(ve=Ve[W],b.format!==rn)if(_e!==null)if(Ne){if(P)if(b.layerUpdates.size>0){const me=Pl(ve.width,ve.height,b.format,b.type);for(const fe of b.layerUpdates){const De=ve.data.subarray(fe*me/ve.data.BYTES_PER_ELEMENT,(fe+1)*me/ve.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,W,0,0,fe,ve.width,ve.height,1,_e,De)}b.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,W,0,0,0,ve.width,ve.height,re.depth,_e,ve.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,W,Pe,ve.width,ve.height,re.depth,0,ve.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ne?P&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,W,0,0,0,ve.width,ve.height,re.depth,_e,Re,ve.data):t.texImage3D(i.TEXTURE_2D_ARRAY,W,Pe,ve.width,ve.height,re.depth,0,_e,Re,ve.data)}else{Ne&&it&&t.texStorage2D(i.TEXTURE_2D,ue,Pe,Ve[0].width,Ve[0].height);for(let W=0,Q=Ve.length;W<Q;W++)ve=Ve[W],b.format!==rn?_e!==null?Ne?P&&t.compressedTexSubImage2D(i.TEXTURE_2D,W,0,0,ve.width,ve.height,_e,ve.data):t.compressedTexImage2D(i.TEXTURE_2D,W,Pe,ve.width,ve.height,0,ve.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ne?P&&t.texSubImage2D(i.TEXTURE_2D,W,0,0,ve.width,ve.height,_e,Re,ve.data):t.texImage2D(i.TEXTURE_2D,W,Pe,ve.width,ve.height,0,_e,Re,ve.data)}else if(b.isDataArrayTexture)if(Ne){if(it&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ue,Pe,re.width,re.height,re.depth),P)if(b.layerUpdates.size>0){const W=Pl(re.width,re.height,b.format,b.type);for(const Q of b.layerUpdates){const me=re.data.subarray(Q*W/re.data.BYTES_PER_ELEMENT,(Q+1)*W/re.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Q,re.width,re.height,1,_e,Re,me)}b.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,re.width,re.height,re.depth,_e,Re,re.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Pe,re.width,re.height,re.depth,0,_e,Re,re.data);else if(b.isData3DTexture)Ne?(it&&t.texStorage3D(i.TEXTURE_3D,ue,Pe,re.width,re.height,re.depth),P&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,re.width,re.height,re.depth,_e,Re,re.data)):t.texImage3D(i.TEXTURE_3D,0,Pe,re.width,re.height,re.depth,0,_e,Re,re.data);else if(b.isFramebufferTexture){if(it)if(Ne)t.texStorage2D(i.TEXTURE_2D,ue,Pe,re.width,re.height);else{let W=re.width,Q=re.height;for(let me=0;me<ue;me++)t.texImage2D(i.TEXTURE_2D,me,Pe,W,Q,0,_e,Re,null),W>>=1,Q>>=1}}else if(Ve.length>0){if(Ne&&it){const W=Te(Ve[0]);t.texStorage2D(i.TEXTURE_2D,ue,Pe,W.width,W.height)}for(let W=0,Q=Ve.length;W<Q;W++)ve=Ve[W],Ne?P&&t.texSubImage2D(i.TEXTURE_2D,W,0,0,_e,Re,ve):t.texImage2D(i.TEXTURE_2D,W,Pe,_e,Re,ve);b.generateMipmaps=!1}else if(Ne){if(it){const W=Te(re);t.texStorage2D(i.TEXTURE_2D,ue,Pe,W.width,W.height)}P&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,_e,Re,re)}else t.texImage2D(i.TEXTURE_2D,0,Pe,_e,Re,re);m(b)&&f(J),Me.__version=$.version,b.onUpdate&&b.onUpdate(b)}M.__version=b.version}function te(M,b,z){if(b.image.length!==6)return;const J=oe(M,b),ie=b.source;t.bindTexture(i.TEXTURE_CUBE_MAP,M.__webglTexture,i.TEXTURE0+z);const $=n.get(ie);if(ie.version!==$.__version||J===!0){t.activeTexture(i.TEXTURE0+z);const Me=je.getPrimaries(je.workingColorSpace),de=b.colorSpace===Xn?null:je.getPrimaries(b.colorSpace),ge=b.colorSpace===Xn||Me===de?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ge);const qe=b.isCompressedTexture||b.image[0].isCompressedTexture,re=b.image[0]&&b.image[0].isDataTexture,_e=[];for(let Q=0;Q<6;Q++)!qe&&!re?_e[Q]=y(b.image[Q],!0,s.maxCubemapSize):_e[Q]=re?b.image[Q].image:b.image[Q],_e[Q]=rt(b,_e[Q]);const Re=_e[0],Pe=r.convert(b.format,b.colorSpace),ve=r.convert(b.type),Ve=E(b.internalFormat,Pe,ve,b.colorSpace),Ne=b.isVideoTexture!==!0,it=$.__version===void 0||J===!0,P=ie.dataReady;let ue=F(b,Re);ne(i.TEXTURE_CUBE_MAP,b);let W;if(qe){Ne&&it&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ue,Ve,Re.width,Re.height);for(let Q=0;Q<6;Q++){W=_e[Q].mipmaps;for(let me=0;me<W.length;me++){const fe=W[me];b.format!==rn?Pe!==null?Ne?P&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,me,0,0,fe.width,fe.height,Pe,fe.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,me,Ve,fe.width,fe.height,0,fe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ne?P&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,me,0,0,fe.width,fe.height,Pe,ve,fe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,me,Ve,fe.width,fe.height,0,Pe,ve,fe.data)}}}else{if(W=b.mipmaps,Ne&&it){W.length>0&&ue++;const Q=Te(_e[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ue,Ve,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(re){Ne?P&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,_e[Q].width,_e[Q].height,Pe,ve,_e[Q].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,Ve,_e[Q].width,_e[Q].height,0,Pe,ve,_e[Q].data);for(let me=0;me<W.length;me++){const De=W[me].image[Q].image;Ne?P&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,me+1,0,0,De.width,De.height,Pe,ve,De.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,me+1,Ve,De.width,De.height,0,Pe,ve,De.data)}}else{Ne?P&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,Pe,ve,_e[Q]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,Ve,Pe,ve,_e[Q]);for(let me=0;me<W.length;me++){const fe=W[me];Ne?P&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,me+1,0,0,Pe,ve,fe.image[Q]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,me+1,Ve,Pe,ve,fe.image[Q])}}}m(b)&&f(i.TEXTURE_CUBE_MAP),$.__version=ie.version,b.onUpdate&&b.onUpdate(b)}M.__version=b.version}function le(M,b,z,J,ie,$){const Me=r.convert(z.format,z.colorSpace),de=r.convert(z.type),ge=E(z.internalFormat,Me,de,z.colorSpace),qe=n.get(b),re=n.get(z);if(re.__renderTarget=b,!qe.__hasExternalTextures){const _e=Math.max(1,b.width>>$),Re=Math.max(1,b.height>>$);ie===i.TEXTURE_3D||ie===i.TEXTURE_2D_ARRAY?t.texImage3D(ie,$,ge,_e,Re,b.depth,0,Me,de,null):t.texImage2D(ie,$,ge,_e,Re,0,Me,de,null)}t.bindFramebuffer(i.FRAMEBUFFER,M),Ge(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,J,ie,re.__webglTexture,0,He(b)):(ie===i.TEXTURE_2D||ie>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,J,ie,re.__webglTexture,$),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ee(M,b,z){if(i.bindRenderbuffer(i.RENDERBUFFER,M),b.depthBuffer){const J=b.depthTexture,ie=J&&J.isDepthTexture?J.type:null,$=_(b.stencilBuffer,ie),Me=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,de=He(b);Ge(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,de,$,b.width,b.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,de,$,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,$,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Me,i.RENDERBUFFER,M)}else{const J=b.textures;for(let ie=0;ie<J.length;ie++){const $=J[ie],Me=r.convert($.format,$.colorSpace),de=r.convert($.type),ge=E($.internalFormat,Me,de,$.colorSpace),qe=He(b);z&&Ge(b)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,qe,ge,b.width,b.height):Ge(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,qe,ge,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,ge,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ye(M,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,M),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const J=n.get(b.depthTexture);J.__renderTarget=b,(!J.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),K(b.depthTexture,0);const ie=J.__webglTexture,$=He(b);if(b.depthTexture.format===Xi)Ge(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ie,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ie,0);else if(b.depthTexture.format===Zi)Ge(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ie,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ie,0);else throw new Error("Unknown depthTexture format")}function Ce(M){const b=n.get(M),z=M.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==M.depthTexture){const J=M.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),J){const ie=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,J.removeEventListener("dispose",ie)};J.addEventListener("dispose",ie),b.__depthDisposeCallback=ie}b.__boundDepthTexture=J}if(M.depthTexture&&!b.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");ye(b.__webglFramebuffer,M)}else if(z){b.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[J]),b.__webglDepthbuffer[J]===void 0)b.__webglDepthbuffer[J]=i.createRenderbuffer(),ee(b.__webglDepthbuffer[J],M,!1);else{const ie=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,$=b.__webglDepthbuffer[J];i.bindRenderbuffer(i.RENDERBUFFER,$),i.framebufferRenderbuffer(i.FRAMEBUFFER,ie,i.RENDERBUFFER,$)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),ee(b.__webglDepthbuffer,M,!1);else{const J=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ie=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ie),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,ie)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Le(M,b,z){const J=n.get(M);b!==void 0&&le(J.__webglFramebuffer,M,M.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),z!==void 0&&Ce(M)}function nt(M){const b=M.texture,z=n.get(M),J=n.get(b);M.addEventListener("dispose",A);const ie=M.textures,$=M.isWebGLCubeRenderTarget===!0,Me=ie.length>1;if(Me||(J.__webglTexture===void 0&&(J.__webglTexture=i.createTexture()),J.__version=b.version,a.memory.textures++),$){z.__webglFramebuffer=[];for(let de=0;de<6;de++)if(b.mipmaps&&b.mipmaps.length>0){z.__webglFramebuffer[de]=[];for(let ge=0;ge<b.mipmaps.length;ge++)z.__webglFramebuffer[de][ge]=i.createFramebuffer()}else z.__webglFramebuffer[de]=i.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){z.__webglFramebuffer=[];for(let de=0;de<b.mipmaps.length;de++)z.__webglFramebuffer[de]=i.createFramebuffer()}else z.__webglFramebuffer=i.createFramebuffer();if(Me)for(let de=0,ge=ie.length;de<ge;de++){const qe=n.get(ie[de]);qe.__webglTexture===void 0&&(qe.__webglTexture=i.createTexture(),a.memory.textures++)}if(M.samples>0&&Ge(M)===!1){z.__webglMultisampledFramebuffer=i.createFramebuffer(),z.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let de=0;de<ie.length;de++){const ge=ie[de];z.__webglColorRenderbuffer[de]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,z.__webglColorRenderbuffer[de]);const qe=r.convert(ge.format,ge.colorSpace),re=r.convert(ge.type),_e=E(ge.internalFormat,qe,re,ge.colorSpace,M.isXRRenderTarget===!0),Re=He(M);i.renderbufferStorageMultisample(i.RENDERBUFFER,Re,_e,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+de,i.RENDERBUFFER,z.__webglColorRenderbuffer[de])}i.bindRenderbuffer(i.RENDERBUFFER,null),M.depthBuffer&&(z.__webglDepthRenderbuffer=i.createRenderbuffer(),ee(z.__webglDepthRenderbuffer,M,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if($){t.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture),ne(i.TEXTURE_CUBE_MAP,b);for(let de=0;de<6;de++)if(b.mipmaps&&b.mipmaps.length>0)for(let ge=0;ge<b.mipmaps.length;ge++)le(z.__webglFramebuffer[de][ge],M,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+de,ge);else le(z.__webglFramebuffer[de],M,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0);m(b)&&f(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Me){for(let de=0,ge=ie.length;de<ge;de++){const qe=ie[de],re=n.get(qe);t.bindTexture(i.TEXTURE_2D,re.__webglTexture),ne(i.TEXTURE_2D,qe),le(z.__webglFramebuffer,M,qe,i.COLOR_ATTACHMENT0+de,i.TEXTURE_2D,0),m(qe)&&f(i.TEXTURE_2D)}t.unbindTexture()}else{let de=i.TEXTURE_2D;if((M.isWebGL3DRenderTarget||M.isWebGLArrayRenderTarget)&&(de=M.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(de,J.__webglTexture),ne(de,b),b.mipmaps&&b.mipmaps.length>0)for(let ge=0;ge<b.mipmaps.length;ge++)le(z.__webglFramebuffer[ge],M,b,i.COLOR_ATTACHMENT0,de,ge);else le(z.__webglFramebuffer,M,b,i.COLOR_ATTACHMENT0,de,0);m(b)&&f(de),t.unbindTexture()}M.depthBuffer&&Ce(M)}function Be(M){const b=M.textures;for(let z=0,J=b.length;z<J;z++){const ie=b[z];if(m(ie)){const $=T(M),Me=n.get(ie).__webglTexture;t.bindTexture($,Me),f($),t.unbindTexture()}}}const ct=[],N=[];function Wt(M){if(M.samples>0){if(Ge(M)===!1){const b=M.textures,z=M.width,J=M.height;let ie=i.COLOR_BUFFER_BIT;const $=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Me=n.get(M),de=b.length>1;if(de)for(let ge=0;ge<b.length;ge++)t.bindFramebuffer(i.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Me.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Me.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Me.__webglFramebuffer);for(let ge=0;ge<b.length;ge++){if(M.resolveDepthBuffer&&(M.depthBuffer&&(ie|=i.DEPTH_BUFFER_BIT),M.stencilBuffer&&M.resolveStencilBuffer&&(ie|=i.STENCIL_BUFFER_BIT)),de){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Me.__webglColorRenderbuffer[ge]);const qe=n.get(b[ge]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,qe,0)}i.blitFramebuffer(0,0,z,J,0,0,z,J,ie,i.NEAREST),l===!0&&(ct.length=0,N.length=0,ct.push(i.COLOR_ATTACHMENT0+ge),M.depthBuffer&&M.resolveDepthBuffer===!1&&(ct.push($),N.push($),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,N)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ct))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),de)for(let ge=0;ge<b.length;ge++){t.bindFramebuffer(i.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.RENDERBUFFER,Me.__webglColorRenderbuffer[ge]);const qe=n.get(b[ge]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Me.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.TEXTURE_2D,qe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Me.__webglMultisampledFramebuffer)}else if(M.depthBuffer&&M.resolveDepthBuffer===!1&&l){const b=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function He(M){return Math.min(s.maxSamples,M.samples)}function Ge(M){const b=n.get(M);return M.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Ae(M){const b=a.render.frame;h.get(M)!==b&&(h.set(M,b),M.update())}function rt(M,b){const z=M.colorSpace,J=M.format,ie=M.type;return M.isCompressedTexture===!0||M.isVideoTexture===!0||z!==Qi&&z!==Xn&&(je.getTransfer(z)===et?(J!==rn||ie!==Un)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),b}function Te(M){return typeof HTMLImageElement<"u"&&M instanceof HTMLImageElement?(c.width=M.naturalWidth||M.width,c.height=M.naturalHeight||M.height):typeof VideoFrame<"u"&&M instanceof VideoFrame?(c.width=M.displayWidth,c.height=M.displayHeight):(c.width=M.width,c.height=M.height),c}this.allocateTextureUnit=B,this.resetTextureUnits=X,this.setTexture2D=K,this.setTexture2DArray=Y,this.setTexture3D=q,this.setTextureCube=V,this.rebindTextures=Le,this.setupRenderTarget=nt,this.updateRenderTargetMipmap=Be,this.updateMultisampleRenderTarget=Wt,this.setupDepthRenderbuffer=Ce,this.setupFrameBufferTexture=le,this.useMultisampledRTT=Ge}function vg(i,e){function t(n,s=Xn){let r;const a=je.getTransfer(s);if(n===Un)return i.UNSIGNED_BYTE;if(n===co)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ho)return i.UNSIGNED_SHORT_5_5_5_1;if(n===hc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===lc)return i.BYTE;if(n===cc)return i.SHORT;if(n===xs)return i.UNSIGNED_SHORT;if(n===lo)return i.INT;if(n===gi)return i.UNSIGNED_INT;if(n===Cn)return i.FLOAT;if(n===As)return i.HALF_FLOAT;if(n===uc)return i.ALPHA;if(n===dc)return i.RGB;if(n===rn)return i.RGBA;if(n===fc)return i.LUMINANCE;if(n===pc)return i.LUMINANCE_ALPHA;if(n===Xi)return i.DEPTH_COMPONENT;if(n===Zi)return i.DEPTH_STENCIL;if(n===mc)return i.RED;if(n===uo)return i.RED_INTEGER;if(n===gc)return i.RG;if(n===fo)return i.RG_INTEGER;if(n===po)return i.RGBA_INTEGER;if(n===pr||n===mr||n===gr||n===yr)if(a===et)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===pr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===mr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===gr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===yr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===pr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===mr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===gr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===yr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Pa||n===ka||n===La||n===Da)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Pa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ka)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===La)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Da)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ua||n===Ia||n===Na)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ua||n===Ia)return a===et?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Na)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Fa||n===Oa||n===za||n===Ba||n===Ha||n===Ga||n===Va||n===Wa||n===Xa||n===qa||n===ja||n===Ya||n===$a||n===Ka)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Fa)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Oa)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===za)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ba)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ha)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ga)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Va)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Wa)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Xa)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===qa)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ja)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ya)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===$a)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ka)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===_r||n===Za||n===Ja)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===_r)return a===et?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Za)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ja)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===yc||n===Qa||n===eo||n===to)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===_r)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Qa)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===eo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===to)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ki?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}class bg extends Yt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class di extends It{constructor(){super(),this.isGroup=!0,this.type="Group"}}const xg={type:"move"};class la{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new di,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new di,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new di,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const y of e.hand.values()){const m=t.getJointPose(y,n),f=this._getHandJoint(c,y);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,g=.005;c.inputState.pinching&&d>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(xg)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new di;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const wg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Sg=`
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

}`;class Mg{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){const s=new Ut,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Nn({vertexShader:wg,fragmentShader:Sg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ct(new Dt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Eg extends vi{constructor(e,t){super();const n=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,p=null,g=null;const y=new Mg,m=t.getContextAttributes();let f=null,T=null;const E=[],_=[],F=new Oe;let R=null;const A=new Yt;A.viewport=new mt;const L=new Yt;L.viewport=new mt;const w=[A,L],v=new bg;let C=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(D){let te=E[D];return te===void 0&&(te=new la,E[D]=te),te.getTargetRaySpace()},this.getControllerGrip=function(D){let te=E[D];return te===void 0&&(te=new la,E[D]=te),te.getGripSpace()},this.getHand=function(D){let te=E[D];return te===void 0&&(te=new la,E[D]=te),te.getHandSpace()};function B(D){const te=_.indexOf(D.inputSource);if(te===-1)return;const le=E[te];le!==void 0&&(le.update(D.inputSource,D.frame,c||a),le.dispatchEvent({type:D.type,data:D.inputSource}))}function j(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",j),s.removeEventListener("inputsourceschange",K);for(let D=0;D<E.length;D++){const te=_[D];te!==null&&(_[D]=null,E[D].disconnect(te))}C=null,X=null,y.reset(),e.setRenderTarget(f),p=null,d=null,u=null,s=null,T=null,oe.stop(),n.isPresenting=!1,e.setPixelRatio(R),e.setSize(F.width,F.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(D){r=D,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(D){o=D,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(D){c=D},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(D){if(s=D,s!==null){if(f=e.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",j),s.addEventListener("inputsourceschange",K),m.xrCompatible!==!0&&await t.makeXRCompatible(),R=e.getPixelRatio(),e.getSize(F),s.renderState.layers===void 0){const te={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,te),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),T=new yi(p.framebufferWidth,p.framebufferHeight,{format:rn,type:Un,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let te=null,le=null,ee=null;m.depth&&(ee=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,te=m.stencil?Zi:Xi,le=m.stencil?Ki:gi);const ye={colorFormat:t.RGBA8,depthFormat:ee,scaleFactor:r};u=new XRWebGLBinding(s,t),d=u.createProjectionLayer(ye),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),T=new yi(d.textureWidth,d.textureHeight,{format:rn,type:Un,depthTexture:new Pc(d.textureWidth,d.textureHeight,le,void 0,void 0,void 0,void 0,void 0,void 0,te),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),oe.setContext(s),oe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function K(D){for(let te=0;te<D.removed.length;te++){const le=D.removed[te],ee=_.indexOf(le);ee>=0&&(_[ee]=null,E[ee].disconnect(le))}for(let te=0;te<D.added.length;te++){const le=D.added[te];let ee=_.indexOf(le);if(ee===-1){for(let Ce=0;Ce<E.length;Ce++)if(Ce>=_.length){_.push(le),ee=Ce;break}else if(_[Ce]===null){_[Ce]=le,ee=Ce;break}if(ee===-1)break}const ye=E[ee];ye&&ye.connect(le)}}const Y=new k,q=new k;function V(D,te,le){Y.setFromMatrixPosition(te.matrixWorld),q.setFromMatrixPosition(le.matrixWorld);const ee=Y.distanceTo(q),ye=te.projectionMatrix.elements,Ce=le.projectionMatrix.elements,Le=ye[14]/(ye[10]-1),nt=ye[14]/(ye[10]+1),Be=(ye[9]+1)/ye[5],ct=(ye[9]-1)/ye[5],N=(ye[8]-1)/ye[0],Wt=(Ce[8]+1)/Ce[0],He=Le*N,Ge=Le*Wt,Ae=ee/(-N+Wt),rt=Ae*-N;if(te.matrixWorld.decompose(D.position,D.quaternion,D.scale),D.translateX(rt),D.translateZ(Ae),D.matrixWorld.compose(D.position,D.quaternion,D.scale),D.matrixWorldInverse.copy(D.matrixWorld).invert(),ye[10]===-1)D.projectionMatrix.copy(te.projectionMatrix),D.projectionMatrixInverse.copy(te.projectionMatrixInverse);else{const Te=Le+Ae,M=nt+Ae,b=He-rt,z=Ge+(ee-rt),J=Be*nt/M*Te,ie=ct*nt/M*Te;D.projectionMatrix.makePerspective(b,z,J,ie,Te,M),D.projectionMatrixInverse.copy(D.projectionMatrix).invert()}}function he(D,te){te===null?D.matrixWorld.copy(D.matrix):D.matrixWorld.multiplyMatrices(te.matrixWorld,D.matrix),D.matrixWorldInverse.copy(D.matrixWorld).invert()}this.updateCamera=function(D){if(s===null)return;let te=D.near,le=D.far;y.texture!==null&&(y.depthNear>0&&(te=y.depthNear),y.depthFar>0&&(le=y.depthFar)),v.near=L.near=A.near=te,v.far=L.far=A.far=le,(C!==v.near||X!==v.far)&&(s.updateRenderState({depthNear:v.near,depthFar:v.far}),C=v.near,X=v.far),A.layers.mask=D.layers.mask|2,L.layers.mask=D.layers.mask|4,v.layers.mask=A.layers.mask|L.layers.mask;const ee=D.parent,ye=v.cameras;he(v,ee);for(let Ce=0;Ce<ye.length;Ce++)he(ye[Ce],ee);ye.length===2?V(v,A,L):v.projectionMatrix.copy(A.projectionMatrix),S(D,v,ee)};function S(D,te,le){le===null?D.matrix.copy(te.matrixWorld):(D.matrix.copy(le.matrixWorld),D.matrix.invert(),D.matrix.multiply(te.matrixWorld)),D.matrix.decompose(D.position,D.quaternion,D.scale),D.updateMatrixWorld(!0),D.projectionMatrix.copy(te.projectionMatrix),D.projectionMatrixInverse.copy(te.projectionMatrixInverse),D.isPerspectiveCamera&&(D.fov=ws*2*Math.atan(1/D.projectionMatrix.elements[5]),D.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(D){l=D,d!==null&&(d.fixedFoveation=D),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=D)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(v)};let O=null;function ne(D,te){if(h=te.getViewerPose(c||a),g=te,h!==null){const le=h.views;p!==null&&(e.setRenderTargetFramebuffer(T,p.framebuffer),e.setRenderTarget(T));let ee=!1;le.length!==v.cameras.length&&(v.cameras.length=0,ee=!0);for(let Ce=0;Ce<le.length;Ce++){const Le=le[Ce];let nt=null;if(p!==null)nt=p.getViewport(Le);else{const ct=u.getViewSubImage(d,Le);nt=ct.viewport,Ce===0&&(e.setRenderTargetTextures(T,ct.colorTexture,d.ignoreDepthValues?void 0:ct.depthStencilTexture),e.setRenderTarget(T))}let Be=w[Ce];Be===void 0&&(Be=new Yt,Be.layers.enable(Ce),Be.viewport=new mt,w[Ce]=Be),Be.matrix.fromArray(Le.transform.matrix),Be.matrix.decompose(Be.position,Be.quaternion,Be.scale),Be.projectionMatrix.fromArray(Le.projectionMatrix),Be.projectionMatrixInverse.copy(Be.projectionMatrix).invert(),Be.viewport.set(nt.x,nt.y,nt.width,nt.height),Ce===0&&(v.matrix.copy(Be.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),ee===!0&&v.cameras.push(Be)}const ye=s.enabledFeatures;if(ye&&ye.includes("depth-sensing")){const Ce=u.getDepthInformation(le[0]);Ce&&Ce.isValid&&Ce.texture&&y.init(e,Ce,s.renderState)}}for(let le=0;le<E.length;le++){const ee=_[le],ye=E[le];ee!==null&&ye!==void 0&&ye.update(ee,te,c||a)}O&&O(D,te),te.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:te}),g=null}const oe=new Cc;oe.setAnimationLoop(ne),this.setAnimationLoop=function(D){O=D},this.dispose=function(){}}}const si=new In,Tg=new ut;function Ag(i,e){function t(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function n(m,f){f.color.getRGB(m.fogColor.value,Ec(i)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function s(m,f,T,E,_){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(m,f):f.isMeshToonMaterial?(r(m,f),u(m,f)):f.isMeshPhongMaterial?(r(m,f),h(m,f)):f.isMeshStandardMaterial?(r(m,f),d(m,f),f.isMeshPhysicalMaterial&&p(m,f,_)):f.isMeshMatcapMaterial?(r(m,f),g(m,f)):f.isMeshDepthMaterial?r(m,f):f.isMeshDistanceMaterial?(r(m,f),y(m,f)):f.isMeshNormalMaterial?r(m,f):f.isLineBasicMaterial?(a(m,f),f.isLineDashedMaterial&&o(m,f)):f.isPointsMaterial?l(m,f,T,E):f.isSpriteMaterial?c(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,t(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===zt&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,t(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===zt&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,t(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,t(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);const T=e.get(f),E=T.envMap,_=T.envMapRotation;E&&(m.envMap.value=E,si.copy(_),si.x*=-1,si.y*=-1,si.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(si.y*=-1,si.z*=-1),m.envMapRotation.value.setFromMatrix4(Tg.makeRotationFromEuler(si)),m.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,m.aoMapTransform))}function a(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform))}function o(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function l(m,f,T,E){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*T,m.scale.value=E*.5,f.map&&(m.map.value=f.map,t(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function u(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function d(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,T){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===zt&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=T.texture,m.transmissionSamplerSize.value.set(T.width,T.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function y(m,f){const T=e.get(f).light;m.referencePosition.value.setFromMatrixPosition(T.matrixWorld),m.nearDistance.value=T.shadow.camera.near,m.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Rg(i,e,t,n){let s={},r={},a=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(T,E){const _=E.program;n.uniformBlockBinding(T,_)}function c(T,E){let _=s[T.id];_===void 0&&(g(T),_=h(T),s[T.id]=_,T.addEventListener("dispose",m));const F=E.program;n.updateUBOMapping(T,F);const R=e.render.frame;r[T.id]!==R&&(d(T),r[T.id]=R)}function h(T){const E=u();T.__bindingPointIndex=E;const _=i.createBuffer(),F=T.__size,R=T.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,F,R),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,E,_),_}function u(){for(let T=0;T<o;T++)if(a.indexOf(T)===-1)return a.push(T),T;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(T){const E=s[T.id],_=T.uniforms,F=T.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let R=0,A=_.length;R<A;R++){const L=Array.isArray(_[R])?_[R]:[_[R]];for(let w=0,v=L.length;w<v;w++){const C=L[w];if(p(C,R,w,F)===!0){const X=C.__offset,B=Array.isArray(C.value)?C.value:[C.value];let j=0;for(let K=0;K<B.length;K++){const Y=B[K],q=y(Y);typeof Y=="number"||typeof Y=="boolean"?(C.__data[0]=Y,i.bufferSubData(i.UNIFORM_BUFFER,X+j,C.__data)):Y.isMatrix3?(C.__data[0]=Y.elements[0],C.__data[1]=Y.elements[1],C.__data[2]=Y.elements[2],C.__data[3]=0,C.__data[4]=Y.elements[3],C.__data[5]=Y.elements[4],C.__data[6]=Y.elements[5],C.__data[7]=0,C.__data[8]=Y.elements[6],C.__data[9]=Y.elements[7],C.__data[10]=Y.elements[8],C.__data[11]=0):(Y.toArray(C.__data,j),j+=q.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,X,C.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(T,E,_,F){const R=T.value,A=E+"_"+_;if(F[A]===void 0)return typeof R=="number"||typeof R=="boolean"?F[A]=R:F[A]=R.clone(),!0;{const L=F[A];if(typeof R=="number"||typeof R=="boolean"){if(L!==R)return F[A]=R,!0}else if(L.equals(R)===!1)return L.copy(R),!0}return!1}function g(T){const E=T.uniforms;let _=0;const F=16;for(let A=0,L=E.length;A<L;A++){const w=Array.isArray(E[A])?E[A]:[E[A]];for(let v=0,C=w.length;v<C;v++){const X=w[v],B=Array.isArray(X.value)?X.value:[X.value];for(let j=0,K=B.length;j<K;j++){const Y=B[j],q=y(Y),V=_%F,he=V%q.boundary,S=V+he;_+=he,S!==0&&F-S<q.storage&&(_+=F-S),X.__data=new Float32Array(q.storage/Float32Array.BYTES_PER_ELEMENT),X.__offset=_,_+=q.storage}}}const R=_%F;return R>0&&(_+=F-R),T.__size=_,T.__cache={},this}function y(T){const E={boundary:0,storage:0};return typeof T=="number"||typeof T=="boolean"?(E.boundary=4,E.storage=4):T.isVector2?(E.boundary=8,E.storage=8):T.isVector3||T.isColor?(E.boundary=16,E.storage=12):T.isVector4?(E.boundary=16,E.storage=16):T.isMatrix3?(E.boundary=48,E.storage=48):T.isMatrix4?(E.boundary=64,E.storage=64):T.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",T),E}function m(T){const E=T.target;E.removeEventListener("dispose",m);const _=a.indexOf(E.__bindingPointIndex);a.splice(_,1),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function f(){for(const T in s)i.deleteBuffer(s[T]);a=[],s={},r={}}return{bind:l,update:c,dispose:f}}class Cg{constructor(e={}){const{canvas:t=mu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;const g=new Uint32Array(4),y=new Int32Array(4);let m=null,f=null;const T=[],E=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=St,this.toneMapping=$n,this.toneMappingExposure=1;const _=this;let F=!1,R=0,A=0,L=null,w=-1,v=null;const C=new mt,X=new mt;let B=null;const j=new ze(0);let K=0,Y=t.width,q=t.height,V=1,he=null,S=null;const O=new mt(0,0,Y,q),ne=new mt(0,0,Y,q);let oe=!1;const D=new Rc;let te=!1,le=!1;const ee=new ut,ye=new ut,Ce=new k,Le=new mt,nt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Be=!1;function ct(){return L===null?V:1}let N=n;function Wt(x,U){return t.getContext(x,U)}try{const x={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${oo}`),t.addEventListener("webglcontextlost",Q,!1),t.addEventListener("webglcontextrestored",me,!1),t.addEventListener("webglcontextcreationerror",fe,!1),N===null){const U="webgl2";if(N=Wt(U,x),N===null)throw Wt(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(x){throw console.error("THREE.WebGLRenderer: "+x.message),x}let He,Ge,Ae,rt,Te,M,b,z,J,ie,$,Me,de,ge,qe,re,_e,Re,Pe,ve,Ve,Ne,it,P;function ue(){He=new Up(N),He.init(),Ne=new vg(N,He),Ge=new Ap(N,He,e,Ne),Ae=new gg(N,He),Ge.reverseDepthBuffer&&d&&Ae.buffers.depth.setReversed(!0),rt=new Fp(N),Te=new tg,M=new _g(N,He,Ae,Te,Ge,Ne,rt),b=new Cp(_),z=new Dp(_),J=new Gu(N),it=new Ep(N,J),ie=new Ip(N,J,rt,it),$=new zp(N,ie,J,rt),Pe=new Op(N,Ge,M),re=new Rp(Te),Me=new eg(_,b,z,He,Ge,it,re),de=new Ag(_,Te),ge=new ig,qe=new cg(He),Re=new Mp(_,b,z,Ae,$,p,l),_e=new pg(_,$,Ge),P=new Rg(N,rt,Ge,Ae),ve=new Tp(N,He,rt),Ve=new Np(N,He,rt),rt.programs=Me.programs,_.capabilities=Ge,_.extensions=He,_.properties=Te,_.renderLists=ge,_.shadowMap=_e,_.state=Ae,_.info=rt}ue();const W=new Eg(_,N);this.xr=W,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){const x=He.get("WEBGL_lose_context");x&&x.loseContext()},this.forceContextRestore=function(){const x=He.get("WEBGL_lose_context");x&&x.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(x){x!==void 0&&(V=x,this.setSize(Y,q,!1))},this.getSize=function(x){return x.set(Y,q)},this.setSize=function(x,U,H=!0){if(W.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Y=x,q=U,t.width=Math.floor(x*V),t.height=Math.floor(U*V),H===!0&&(t.style.width=x+"px",t.style.height=U+"px"),this.setViewport(0,0,x,U)},this.getDrawingBufferSize=function(x){return x.set(Y*V,q*V).floor()},this.setDrawingBufferSize=function(x,U,H){Y=x,q=U,V=H,t.width=Math.floor(x*H),t.height=Math.floor(U*H),this.setViewport(0,0,x,U)},this.getCurrentViewport=function(x){return x.copy(C)},this.getViewport=function(x){return x.copy(O)},this.setViewport=function(x,U,H,G){x.isVector4?O.set(x.x,x.y,x.z,x.w):O.set(x,U,H,G),Ae.viewport(C.copy(O).multiplyScalar(V).round())},this.getScissor=function(x){return x.copy(ne)},this.setScissor=function(x,U,H,G){x.isVector4?ne.set(x.x,x.y,x.z,x.w):ne.set(x,U,H,G),Ae.scissor(X.copy(ne).multiplyScalar(V).round())},this.getScissorTest=function(){return oe},this.setScissorTest=function(x){Ae.setScissorTest(oe=x)},this.setOpaqueSort=function(x){he=x},this.setTransparentSort=function(x){S=x},this.getClearColor=function(x){return x.copy(Re.getClearColor())},this.setClearColor=function(){Re.setClearColor.apply(Re,arguments)},this.getClearAlpha=function(){return Re.getClearAlpha()},this.setClearAlpha=function(){Re.setClearAlpha.apply(Re,arguments)},this.clear=function(x=!0,U=!0,H=!0){let G=0;if(x){let I=!1;if(L!==null){const ae=L.texture.format;I=ae===po||ae===fo||ae===uo}if(I){const ae=L.texture.type,pe=ae===Un||ae===gi||ae===xs||ae===Ki||ae===co||ae===ho,be=Re.getClearColor(),xe=Re.getClearAlpha(),ke=be.r,Ue=be.g,we=be.b;pe?(g[0]=ke,g[1]=Ue,g[2]=we,g[3]=xe,N.clearBufferuiv(N.COLOR,0,g)):(y[0]=ke,y[1]=Ue,y[2]=we,y[3]=xe,N.clearBufferiv(N.COLOR,0,y))}else G|=N.COLOR_BUFFER_BIT}U&&(G|=N.DEPTH_BUFFER_BIT),H&&(G|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Q,!1),t.removeEventListener("webglcontextrestored",me,!1),t.removeEventListener("webglcontextcreationerror",fe,!1),ge.dispose(),qe.dispose(),Te.dispose(),b.dispose(),z.dispose(),$.dispose(),it.dispose(),P.dispose(),Me.dispose(),W.dispose(),W.removeEventListener("sessionstart",Eo),W.removeEventListener("sessionend",To),Jn.stop()};function Q(x){x.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),F=!0}function me(){console.log("THREE.WebGLRenderer: Context Restored."),F=!1;const x=rt.autoReset,U=_e.enabled,H=_e.autoUpdate,G=_e.needsUpdate,I=_e.type;ue(),rt.autoReset=x,_e.enabled=U,_e.autoUpdate=H,_e.needsUpdate=G,_e.type=I}function fe(x){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",x.statusMessage)}function De(x){const U=x.target;U.removeEventListener("dispose",De),dt(U)}function dt(x){Mt(x),Te.remove(x)}function Mt(x){const U=Te.get(x).programs;U!==void 0&&(U.forEach(function(H){Me.releaseProgram(H)}),x.isShaderMaterial&&Me.releaseShaderCache(x))}this.renderBufferDirect=function(x,U,H,G,I,ae){U===null&&(U=nt);const pe=I.isMesh&&I.matrixWorld.determinant()<0,be=ah(x,U,H,G,I);Ae.setMaterial(G,pe);let xe=H.index,ke=1;if(G.wireframe===!0){if(xe=ie.getWireframeAttribute(H),xe===void 0)return;ke=2}const Ue=H.drawRange,we=H.attributes.position;let $e=Ue.start*ke,st=(Ue.start+Ue.count)*ke;ae!==null&&($e=Math.max($e,ae.start*ke),st=Math.min(st,(ae.start+ae.count)*ke)),xe!==null?($e=Math.max($e,0),st=Math.min(st,xe.count)):we!=null&&($e=Math.max($e,0),st=Math.min(st,we.count));const at=st-$e;if(at<0||at===1/0)return;it.setup(I,G,be,H,xe);let Nt,Ke=ve;if(xe!==null&&(Nt=J.get(xe),Ke=Ve,Ke.setIndex(Nt)),I.isMesh)G.wireframe===!0?(Ae.setLineWidth(G.wireframeLinewidth*ct()),Ke.setMode(N.LINES)):Ke.setMode(N.TRIANGLES);else if(I.isLine){let Ee=G.linewidth;Ee===void 0&&(Ee=1),Ae.setLineWidth(Ee*ct()),I.isLineSegments?Ke.setMode(N.LINES):I.isLineLoop?Ke.setMode(N.LINE_LOOP):Ke.setMode(N.LINE_STRIP)}else I.isPoints?Ke.setMode(N.POINTS):I.isSprite&&Ke.setMode(N.TRIANGLES);if(I.isBatchedMesh)if(I._multiDrawInstances!==null)Ke.renderMultiDrawInstances(I._multiDrawStarts,I._multiDrawCounts,I._multiDrawCount,I._multiDrawInstances);else if(He.get("WEBGL_multi_draw"))Ke.renderMultiDraw(I._multiDrawStarts,I._multiDrawCounts,I._multiDrawCount);else{const Ee=I._multiDrawStarts,bn=I._multiDrawCounts,Ze=I._multiDrawCount,Jt=xe?J.get(xe).bytesPerElement:1,bi=Te.get(G).currentProgram.getUniforms();for(let Bt=0;Bt<Ze;Bt++)bi.setValue(N,"_gl_DrawID",Bt),Ke.render(Ee[Bt]/Jt,bn[Bt])}else if(I.isInstancedMesh)Ke.renderInstances($e,at,I.count);else if(H.isInstancedBufferGeometry){const Ee=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,bn=Math.min(H.instanceCount,Ee);Ke.renderInstances($e,at,bn)}else Ke.render($e,at)};function Je(x,U,H){x.transparent===!0&&x.side===gn&&x.forceSinglePass===!1?(x.side=zt,x.needsUpdate=!0,Ds(x,U,H),x.side=Dn,x.needsUpdate=!0,Ds(x,U,H),x.side=gn):Ds(x,U,H)}this.compile=function(x,U,H=null){H===null&&(H=x),f=qe.get(H),f.init(U),E.push(f),H.traverseVisible(function(I){I.isLight&&I.layers.test(U.layers)&&(f.pushLight(I),I.castShadow&&f.pushShadow(I))}),x!==H&&x.traverseVisible(function(I){I.isLight&&I.layers.test(U.layers)&&(f.pushLight(I),I.castShadow&&f.pushShadow(I))}),f.setupLights();const G=new Set;return x.traverse(function(I){if(!(I.isMesh||I.isPoints||I.isLine||I.isSprite))return;const ae=I.material;if(ae)if(Array.isArray(ae))for(let pe=0;pe<ae.length;pe++){const be=ae[pe];Je(be,H,I),G.add(be)}else Je(ae,H,I),G.add(ae)}),E.pop(),f=null,G},this.compileAsync=function(x,U,H=null){const G=this.compile(x,U,H);return new Promise(I=>{function ae(){if(G.forEach(function(pe){Te.get(pe).currentProgram.isReady()&&G.delete(pe)}),G.size===0){I(x);return}setTimeout(ae,10)}He.get("KHR_parallel_shader_compile")!==null?ae():setTimeout(ae,10)})};let Zt=null;function vn(x){Zt&&Zt(x)}function Eo(){Jn.stop()}function To(){Jn.start()}const Jn=new Cc;Jn.setAnimationLoop(vn),typeof self<"u"&&Jn.setContext(self),this.setAnimationLoop=function(x){Zt=x,W.setAnimationLoop(x),x===null?Jn.stop():Jn.start()},W.addEventListener("sessionstart",Eo),W.addEventListener("sessionend",To),this.render=function(x,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;if(x.matrixWorldAutoUpdate===!0&&x.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),W.enabled===!0&&W.isPresenting===!0&&(W.cameraAutoUpdate===!0&&W.updateCamera(U),U=W.getCamera()),x.isScene===!0&&x.onBeforeRender(_,x,U,L),f=qe.get(x,E.length),f.init(U),E.push(f),ye.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),D.setFromProjectionMatrix(ye),le=this.localClippingEnabled,te=re.init(this.clippingPlanes,le),m=ge.get(x,T.length),m.init(),T.push(m),W.enabled===!0&&W.isPresenting===!0){const ae=_.xr.getDepthSensingMesh();ae!==null&&Ur(ae,U,-1/0,_.sortObjects)}Ur(x,U,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(he,S),Be=W.enabled===!1||W.isPresenting===!1||W.hasDepthSensing()===!1,Be&&Re.addToRenderList(m,x),this.info.render.frame++,te===!0&&re.beginShadows();const H=f.state.shadowsArray;_e.render(H,x,U),te===!0&&re.endShadows(),this.info.autoReset===!0&&this.info.reset();const G=m.opaque,I=m.transmissive;if(f.setupLights(),U.isArrayCamera){const ae=U.cameras;if(I.length>0)for(let pe=0,be=ae.length;pe<be;pe++){const xe=ae[pe];Ro(G,I,x,xe)}Be&&Re.render(x);for(let pe=0,be=ae.length;pe<be;pe++){const xe=ae[pe];Ao(m,x,xe,xe.viewport)}}else I.length>0&&Ro(G,I,x,U),Be&&Re.render(x),Ao(m,x,U);L!==null&&(M.updateMultisampleRenderTarget(L),M.updateRenderTargetMipmap(L)),x.isScene===!0&&x.onAfterRender(_,x,U),it.resetDefaultState(),w=-1,v=null,E.pop(),E.length>0?(f=E[E.length-1],te===!0&&re.setGlobalState(_.clippingPlanes,f.state.camera)):f=null,T.pop(),T.length>0?m=T[T.length-1]:m=null};function Ur(x,U,H,G){if(x.visible===!1)return;if(x.layers.test(U.layers)){if(x.isGroup)H=x.renderOrder;else if(x.isLOD)x.autoUpdate===!0&&x.update(U);else if(x.isLight)f.pushLight(x),x.castShadow&&f.pushShadow(x);else if(x.isSprite){if(!x.frustumCulled||D.intersectsSprite(x)){G&&Le.setFromMatrixPosition(x.matrixWorld).applyMatrix4(ye);const pe=$.update(x),be=x.material;be.visible&&m.push(x,pe,be,H,Le.z,null)}}else if((x.isMesh||x.isLine||x.isPoints)&&(!x.frustumCulled||D.intersectsObject(x))){const pe=$.update(x),be=x.material;if(G&&(x.boundingSphere!==void 0?(x.boundingSphere===null&&x.computeBoundingSphere(),Le.copy(x.boundingSphere.center)):(pe.boundingSphere===null&&pe.computeBoundingSphere(),Le.copy(pe.boundingSphere.center)),Le.applyMatrix4(x.matrixWorld).applyMatrix4(ye)),Array.isArray(be)){const xe=pe.groups;for(let ke=0,Ue=xe.length;ke<Ue;ke++){const we=xe[ke],$e=be[we.materialIndex];$e&&$e.visible&&m.push(x,pe,$e,H,Le.z,we)}}else be.visible&&m.push(x,pe,be,H,Le.z,null)}}const ae=x.children;for(let pe=0,be=ae.length;pe<be;pe++)Ur(ae[pe],U,H,G)}function Ao(x,U,H,G){const I=x.opaque,ae=x.transmissive,pe=x.transparent;f.setupLightsView(H),te===!0&&re.setGlobalState(_.clippingPlanes,H),G&&Ae.viewport(C.copy(G)),I.length>0&&Ls(I,U,H),ae.length>0&&Ls(ae,U,H),pe.length>0&&Ls(pe,U,H),Ae.buffers.depth.setTest(!0),Ae.buffers.depth.setMask(!0),Ae.buffers.color.setMask(!0),Ae.setPolygonOffset(!1)}function Ro(x,U,H,G){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[G.id]===void 0&&(f.state.transmissionRenderTarget[G.id]=new yi(1,1,{generateMipmaps:!0,type:He.has("EXT_color_buffer_half_float")||He.has("EXT_color_buffer_float")?As:Un,minFilter:qn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:je.workingColorSpace}));const ae=f.state.transmissionRenderTarget[G.id],pe=G.viewport||C;ae.setSize(pe.z,pe.w);const be=_.getRenderTarget();_.setRenderTarget(ae),_.getClearColor(j),K=_.getClearAlpha(),K<1&&_.setClearColor(16777215,.5),_.clear(),Be&&Re.render(H);const xe=_.toneMapping;_.toneMapping=$n;const ke=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),f.setupLightsView(G),te===!0&&re.setGlobalState(_.clippingPlanes,G),Ls(x,H,G),M.updateMultisampleRenderTarget(ae),M.updateRenderTargetMipmap(ae),He.has("WEBGL_multisampled_render_to_texture")===!1){let Ue=!1;for(let we=0,$e=U.length;we<$e;we++){const st=U[we],at=st.object,Nt=st.geometry,Ke=st.material,Ee=st.group;if(Ke.side===gn&&at.layers.test(G.layers)){const bn=Ke.side;Ke.side=zt,Ke.needsUpdate=!0,Co(at,H,G,Nt,Ke,Ee),Ke.side=bn,Ke.needsUpdate=!0,Ue=!0}}Ue===!0&&(M.updateMultisampleRenderTarget(ae),M.updateRenderTargetMipmap(ae))}_.setRenderTarget(be),_.setClearColor(j,K),ke!==void 0&&(G.viewport=ke),_.toneMapping=xe}function Ls(x,U,H){const G=U.isScene===!0?U.overrideMaterial:null;for(let I=0,ae=x.length;I<ae;I++){const pe=x[I],be=pe.object,xe=pe.geometry,ke=G===null?pe.material:G,Ue=pe.group;be.layers.test(H.layers)&&Co(be,U,H,xe,ke,Ue)}}function Co(x,U,H,G,I,ae){x.onBeforeRender(_,U,H,G,I,ae),x.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,x.matrixWorld),x.normalMatrix.getNormalMatrix(x.modelViewMatrix),I.onBeforeRender(_,U,H,G,x,ae),I.transparent===!0&&I.side===gn&&I.forceSinglePass===!1?(I.side=zt,I.needsUpdate=!0,_.renderBufferDirect(H,U,G,I,x,ae),I.side=Dn,I.needsUpdate=!0,_.renderBufferDirect(H,U,G,I,x,ae),I.side=gn):_.renderBufferDirect(H,U,G,I,x,ae),x.onAfterRender(_,U,H,G,I,ae)}function Ds(x,U,H){U.isScene!==!0&&(U=nt);const G=Te.get(x),I=f.state.lights,ae=f.state.shadowsArray,pe=I.state.version,be=Me.getParameters(x,I.state,ae,U,H),xe=Me.getProgramCacheKey(be);let ke=G.programs;G.environment=x.isMeshStandardMaterial?U.environment:null,G.fog=U.fog,G.envMap=(x.isMeshStandardMaterial?z:b).get(x.envMap||G.environment),G.envMapRotation=G.environment!==null&&x.envMap===null?U.environmentRotation:x.envMapRotation,ke===void 0&&(x.addEventListener("dispose",De),ke=new Map,G.programs=ke);let Ue=ke.get(xe);if(Ue!==void 0){if(G.currentProgram===Ue&&G.lightsStateVersion===pe)return ko(x,be),Ue}else be.uniforms=Me.getUniforms(x),x.onBeforeCompile(be,_),Ue=Me.acquireProgram(be,xe),ke.set(xe,Ue),G.uniforms=be.uniforms;const we=G.uniforms;return(!x.isShaderMaterial&&!x.isRawShaderMaterial||x.clipping===!0)&&(we.clippingPlanes=re.uniform),ko(x,be),G.needsLights=lh(x),G.lightsStateVersion=pe,G.needsLights&&(we.ambientLightColor.value=I.state.ambient,we.lightProbe.value=I.state.probe,we.directionalLights.value=I.state.directional,we.directionalLightShadows.value=I.state.directionalShadow,we.spotLights.value=I.state.spot,we.spotLightShadows.value=I.state.spotShadow,we.rectAreaLights.value=I.state.rectArea,we.ltc_1.value=I.state.rectAreaLTC1,we.ltc_2.value=I.state.rectAreaLTC2,we.pointLights.value=I.state.point,we.pointLightShadows.value=I.state.pointShadow,we.hemisphereLights.value=I.state.hemi,we.directionalShadowMap.value=I.state.directionalShadowMap,we.directionalShadowMatrix.value=I.state.directionalShadowMatrix,we.spotShadowMap.value=I.state.spotShadowMap,we.spotLightMatrix.value=I.state.spotLightMatrix,we.spotLightMap.value=I.state.spotLightMap,we.pointShadowMap.value=I.state.pointShadowMap,we.pointShadowMatrix.value=I.state.pointShadowMatrix),G.currentProgram=Ue,G.uniformsList=null,Ue}function Po(x){if(x.uniformsList===null){const U=x.currentProgram.getUniforms();x.uniformsList=vr.seqWithValue(U.seq,x.uniforms)}return x.uniformsList}function ko(x,U){const H=Te.get(x);H.outputColorSpace=U.outputColorSpace,H.batching=U.batching,H.batchingColor=U.batchingColor,H.instancing=U.instancing,H.instancingColor=U.instancingColor,H.instancingMorph=U.instancingMorph,H.skinning=U.skinning,H.morphTargets=U.morphTargets,H.morphNormals=U.morphNormals,H.morphColors=U.morphColors,H.morphTargetsCount=U.morphTargetsCount,H.numClippingPlanes=U.numClippingPlanes,H.numIntersection=U.numClipIntersection,H.vertexAlphas=U.vertexAlphas,H.vertexTangents=U.vertexTangents,H.toneMapping=U.toneMapping}function ah(x,U,H,G,I){U.isScene!==!0&&(U=nt),M.resetTextureUnits();const ae=U.fog,pe=G.isMeshStandardMaterial?U.environment:null,be=L===null?_.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:Qi,xe=(G.isMeshStandardMaterial?z:b).get(G.envMap||pe),ke=G.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,Ue=!!H.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),we=!!H.morphAttributes.position,$e=!!H.morphAttributes.normal,st=!!H.morphAttributes.color;let at=$n;G.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(at=_.toneMapping);const Nt=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,Ke=Nt!==void 0?Nt.length:0,Ee=Te.get(G),bn=f.state.lights;if(te===!0&&(le===!0||x!==v)){const Xt=x===v&&G.id===w;re.setState(G,x,Xt)}let Ze=!1;G.version===Ee.__version?(Ee.needsLights&&Ee.lightsStateVersion!==bn.state.version||Ee.outputColorSpace!==be||I.isBatchedMesh&&Ee.batching===!1||!I.isBatchedMesh&&Ee.batching===!0||I.isBatchedMesh&&Ee.batchingColor===!0&&I.colorTexture===null||I.isBatchedMesh&&Ee.batchingColor===!1&&I.colorTexture!==null||I.isInstancedMesh&&Ee.instancing===!1||!I.isInstancedMesh&&Ee.instancing===!0||I.isSkinnedMesh&&Ee.skinning===!1||!I.isSkinnedMesh&&Ee.skinning===!0||I.isInstancedMesh&&Ee.instancingColor===!0&&I.instanceColor===null||I.isInstancedMesh&&Ee.instancingColor===!1&&I.instanceColor!==null||I.isInstancedMesh&&Ee.instancingMorph===!0&&I.morphTexture===null||I.isInstancedMesh&&Ee.instancingMorph===!1&&I.morphTexture!==null||Ee.envMap!==xe||G.fog===!0&&Ee.fog!==ae||Ee.numClippingPlanes!==void 0&&(Ee.numClippingPlanes!==re.numPlanes||Ee.numIntersection!==re.numIntersection)||Ee.vertexAlphas!==ke||Ee.vertexTangents!==Ue||Ee.morphTargets!==we||Ee.morphNormals!==$e||Ee.morphColors!==st||Ee.toneMapping!==at||Ee.morphTargetsCount!==Ke)&&(Ze=!0):(Ze=!0,Ee.__version=G.version);let Jt=Ee.currentProgram;Ze===!0&&(Jt=Ds(G,U,I));let bi=!1,Bt=!1,rs=!1;const ot=Jt.getUniforms(),cn=Ee.uniforms;if(Ae.useProgram(Jt.program)&&(bi=!0,Bt=!0,rs=!0),G.id!==w&&(w=G.id,Bt=!0),bi||v!==x){Ae.buffers.depth.getReversed()?(ee.copy(x.projectionMatrix),yu(ee),_u(ee),ot.setValue(N,"projectionMatrix",ee)):ot.setValue(N,"projectionMatrix",x.projectionMatrix),ot.setValue(N,"viewMatrix",x.matrixWorldInverse);const Fn=ot.map.cameraPosition;Fn!==void 0&&Fn.setValue(N,Ce.setFromMatrixPosition(x.matrixWorld)),Ge.logarithmicDepthBuffer&&ot.setValue(N,"logDepthBufFC",2/(Math.log(x.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&ot.setValue(N,"isOrthographic",x.isOrthographicCamera===!0),v!==x&&(v=x,Bt=!0,rs=!0)}if(I.isSkinnedMesh){ot.setOptional(N,I,"bindMatrix"),ot.setOptional(N,I,"bindMatrixInverse");const Xt=I.skeleton;Xt&&(Xt.boneTexture===null&&Xt.computeBoneTexture(),ot.setValue(N,"boneTexture",Xt.boneTexture,M))}I.isBatchedMesh&&(ot.setOptional(N,I,"batchingTexture"),ot.setValue(N,"batchingTexture",I._matricesTexture,M),ot.setOptional(N,I,"batchingIdTexture"),ot.setValue(N,"batchingIdTexture",I._indirectTexture,M),ot.setOptional(N,I,"batchingColorTexture"),I._colorsTexture!==null&&ot.setValue(N,"batchingColorTexture",I._colorsTexture,M));const as=H.morphAttributes;if((as.position!==void 0||as.normal!==void 0||as.color!==void 0)&&Pe.update(I,H,Jt),(Bt||Ee.receiveShadow!==I.receiveShadow)&&(Ee.receiveShadow=I.receiveShadow,ot.setValue(N,"receiveShadow",I.receiveShadow)),G.isMeshGouraudMaterial&&G.envMap!==null&&(cn.envMap.value=xe,cn.flipEnvMap.value=xe.isCubeTexture&&xe.isRenderTargetTexture===!1?-1:1),G.isMeshStandardMaterial&&G.envMap===null&&U.environment!==null&&(cn.envMapIntensity.value=U.environmentIntensity),Bt&&(ot.setValue(N,"toneMappingExposure",_.toneMappingExposure),Ee.needsLights&&oh(cn,rs),ae&&G.fog===!0&&de.refreshFogUniforms(cn,ae),de.refreshMaterialUniforms(cn,G,V,q,f.state.transmissionRenderTarget[x.id]),vr.upload(N,Po(Ee),cn,M)),G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(vr.upload(N,Po(Ee),cn,M),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&ot.setValue(N,"center",I.center),ot.setValue(N,"modelViewMatrix",I.modelViewMatrix),ot.setValue(N,"normalMatrix",I.normalMatrix),ot.setValue(N,"modelMatrix",I.matrixWorld),G.isShaderMaterial||G.isRawShaderMaterial){const Xt=G.uniformsGroups;for(let Fn=0,On=Xt.length;Fn<On;Fn++){const Lo=Xt[Fn];P.update(Lo,Jt),P.bind(Lo,Jt)}}return Jt}function oh(x,U){x.ambientLightColor.needsUpdate=U,x.lightProbe.needsUpdate=U,x.directionalLights.needsUpdate=U,x.directionalLightShadows.needsUpdate=U,x.pointLights.needsUpdate=U,x.pointLightShadows.needsUpdate=U,x.spotLights.needsUpdate=U,x.spotLightShadows.needsUpdate=U,x.rectAreaLights.needsUpdate=U,x.hemisphereLights.needsUpdate=U}function lh(x){return x.isMeshLambertMaterial||x.isMeshToonMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isShadowMaterial||x.isShaderMaterial&&x.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(x,U,H){Te.get(x.texture).__webglTexture=U,Te.get(x.depthTexture).__webglTexture=H;const G=Te.get(x);G.__hasExternalTextures=!0,G.__autoAllocateDepthBuffer=H===void 0,G.__autoAllocateDepthBuffer||He.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),G.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(x,U){const H=Te.get(x);H.__webglFramebuffer=U,H.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(x,U=0,H=0){L=x,R=U,A=H;let G=!0,I=null,ae=!1,pe=!1;if(x){const xe=Te.get(x);if(xe.__useDefaultFramebuffer!==void 0)Ae.bindFramebuffer(N.FRAMEBUFFER,null),G=!1;else if(xe.__webglFramebuffer===void 0)M.setupRenderTarget(x);else if(xe.__hasExternalTextures)M.rebindTextures(x,Te.get(x.texture).__webglTexture,Te.get(x.depthTexture).__webglTexture);else if(x.depthBuffer){const we=x.depthTexture;if(xe.__boundDepthTexture!==we){if(we!==null&&Te.has(we)&&(x.width!==we.image.width||x.height!==we.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");M.setupDepthRenderbuffer(x)}}const ke=x.texture;(ke.isData3DTexture||ke.isDataArrayTexture||ke.isCompressedArrayTexture)&&(pe=!0);const Ue=Te.get(x).__webglFramebuffer;x.isWebGLCubeRenderTarget?(Array.isArray(Ue[U])?I=Ue[U][H]:I=Ue[U],ae=!0):x.samples>0&&M.useMultisampledRTT(x)===!1?I=Te.get(x).__webglMultisampledFramebuffer:Array.isArray(Ue)?I=Ue[H]:I=Ue,C.copy(x.viewport),X.copy(x.scissor),B=x.scissorTest}else C.copy(O).multiplyScalar(V).floor(),X.copy(ne).multiplyScalar(V).floor(),B=oe;if(Ae.bindFramebuffer(N.FRAMEBUFFER,I)&&G&&Ae.drawBuffers(x,I),Ae.viewport(C),Ae.scissor(X),Ae.setScissorTest(B),ae){const xe=Te.get(x.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+U,xe.__webglTexture,H)}else if(pe){const xe=Te.get(x.texture),ke=U||0;N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,xe.__webglTexture,H||0,ke)}w=-1},this.readRenderTargetPixels=function(x,U,H,G,I,ae,pe){if(!(x&&x.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let be=Te.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&pe!==void 0&&(be=be[pe]),be){Ae.bindFramebuffer(N.FRAMEBUFFER,be);try{const xe=x.texture,ke=xe.format,Ue=xe.type;if(!Ge.textureFormatReadable(ke)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ge.textureTypeReadable(Ue)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=x.width-G&&H>=0&&H<=x.height-I&&N.readPixels(U,H,G,I,Ne.convert(ke),Ne.convert(Ue),ae)}finally{const xe=L!==null?Te.get(L).__webglFramebuffer:null;Ae.bindFramebuffer(N.FRAMEBUFFER,xe)}}},this.readRenderTargetPixelsAsync=async function(x,U,H,G,I,ae,pe){if(!(x&&x.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let be=Te.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&pe!==void 0&&(be=be[pe]),be){const xe=x.texture,ke=xe.format,Ue=xe.type;if(!Ge.textureFormatReadable(ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ge.textureTypeReadable(Ue))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(U>=0&&U<=x.width-G&&H>=0&&H<=x.height-I){Ae.bindFramebuffer(N.FRAMEBUFFER,be);const we=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,we),N.bufferData(N.PIXEL_PACK_BUFFER,ae.byteLength,N.STREAM_READ),N.readPixels(U,H,G,I,Ne.convert(ke),Ne.convert(Ue),0);const $e=L!==null?Te.get(L).__webglFramebuffer:null;Ae.bindFramebuffer(N.FRAMEBUFFER,$e);const st=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await gu(N,st,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,we),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,ae),N.deleteBuffer(we),N.deleteSync(st),ae}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(x,U=null,H=0){x.isTexture!==!0&&(ms("WebGLRenderer: copyFramebufferToTexture function signature has changed."),U=arguments[0]||null,x=arguments[1]);const G=Math.pow(2,-H),I=Math.floor(x.image.width*G),ae=Math.floor(x.image.height*G),pe=U!==null?U.x:0,be=U!==null?U.y:0;M.setTexture2D(x,0),N.copyTexSubImage2D(N.TEXTURE_2D,H,0,0,pe,be,I,ae),Ae.unbindTexture()},this.copyTextureToTexture=function(x,U,H=null,G=null,I=0){x.isTexture!==!0&&(ms("WebGLRenderer: copyTextureToTexture function signature has changed."),G=arguments[0]||null,x=arguments[1],U=arguments[2],I=arguments[3]||0,H=null);let ae,pe,be,xe,ke,Ue,we,$e,st;const at=x.isCompressedTexture?x.mipmaps[I]:x.image;H!==null?(ae=H.max.x-H.min.x,pe=H.max.y-H.min.y,be=H.isBox3?H.max.z-H.min.z:1,xe=H.min.x,ke=H.min.y,Ue=H.isBox3?H.min.z:0):(ae=at.width,pe=at.height,be=at.depth||1,xe=0,ke=0,Ue=0),G!==null?(we=G.x,$e=G.y,st=G.z):(we=0,$e=0,st=0);const Nt=Ne.convert(U.format),Ke=Ne.convert(U.type);let Ee;U.isData3DTexture?(M.setTexture3D(U,0),Ee=N.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(M.setTexture2DArray(U,0),Ee=N.TEXTURE_2D_ARRAY):(M.setTexture2D(U,0),Ee=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,U.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,U.unpackAlignment);const bn=N.getParameter(N.UNPACK_ROW_LENGTH),Ze=N.getParameter(N.UNPACK_IMAGE_HEIGHT),Jt=N.getParameter(N.UNPACK_SKIP_PIXELS),bi=N.getParameter(N.UNPACK_SKIP_ROWS),Bt=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,at.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,at.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,xe),N.pixelStorei(N.UNPACK_SKIP_ROWS,ke),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Ue);const rs=x.isDataArrayTexture||x.isData3DTexture,ot=U.isDataArrayTexture||U.isData3DTexture;if(x.isRenderTargetTexture||x.isDepthTexture){const cn=Te.get(x),as=Te.get(U),Xt=Te.get(cn.__renderTarget),Fn=Te.get(as.__renderTarget);Ae.bindFramebuffer(N.READ_FRAMEBUFFER,Xt.__webglFramebuffer),Ae.bindFramebuffer(N.DRAW_FRAMEBUFFER,Fn.__webglFramebuffer);for(let On=0;On<be;On++)rs&&N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Te.get(x).__webglTexture,I,Ue+On),x.isDepthTexture?(ot&&N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Te.get(U).__webglTexture,I,st+On),N.blitFramebuffer(xe,ke,ae,pe,we,$e,ae,pe,N.DEPTH_BUFFER_BIT,N.NEAREST)):ot?N.copyTexSubImage3D(Ee,I,we,$e,st+On,xe,ke,ae,pe):N.copyTexSubImage2D(Ee,I,we,$e,st+On,xe,ke,ae,pe);Ae.bindFramebuffer(N.READ_FRAMEBUFFER,null),Ae.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else ot?x.isDataTexture||x.isData3DTexture?N.texSubImage3D(Ee,I,we,$e,st,ae,pe,be,Nt,Ke,at.data):U.isCompressedArrayTexture?N.compressedTexSubImage3D(Ee,I,we,$e,st,ae,pe,be,Nt,at.data):N.texSubImage3D(Ee,I,we,$e,st,ae,pe,be,Nt,Ke,at):x.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,I,we,$e,ae,pe,Nt,Ke,at.data):x.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,I,we,$e,at.width,at.height,Nt,at.data):N.texSubImage2D(N.TEXTURE_2D,I,we,$e,ae,pe,Nt,Ke,at);N.pixelStorei(N.UNPACK_ROW_LENGTH,bn),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Ze),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Jt),N.pixelStorei(N.UNPACK_SKIP_ROWS,bi),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Bt),I===0&&U.generateMipmaps&&N.generateMipmap(Ee),Ae.unbindTexture()},this.copyTextureToTexture3D=function(x,U,H=null,G=null,I=0){return x.isTexture!==!0&&(ms("WebGLRenderer: copyTextureToTexture3D function signature has changed."),H=arguments[0]||null,G=arguments[1]||null,x=arguments[2],U=arguments[3],I=arguments[4]||0),ms('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(x,U,H,G,I)},this.initRenderTarget=function(x){Te.get(x).__webglFramebuffer===void 0&&M.setupRenderTarget(x)},this.initTexture=function(x){x.isCubeTexture?M.setTextureCube(x,0):x.isData3DTexture?M.setTexture3D(x,0):x.isDataArrayTexture||x.isCompressedArrayTexture?M.setTexture2DArray(x,0):M.setTexture2D(x,0),Ae.unbindTexture()},this.resetState=function(){R=0,A=0,L=null,Ae.reset(),it.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Pn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=je._getDrawingBufferColorSpace(e),t.unpackColorSpace=je._getUnpackColorSpace()}}class _o{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new ze(e),this.near=t,this.far=n}clone(){return new _o(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Pg extends It{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new In,this.environmentIntensity=1,this.environmentRotation=new In,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class vo extends ts{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new ze(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Sr=new k,Mr=new k,kl=new ut,us=new Ps,tr=new Cs,ca=new k,Ll=new k;class kg extends It{constructor(e=new Kt,t=new vo){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Sr.fromBufferAttribute(t,s-1),Mr.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Sr.distanceTo(Mr);e.setAttribute("lineDistance",new ln(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),tr.copy(n.boundingSphere),tr.applyMatrix4(s),tr.radius+=r,e.ray.intersectsSphere(tr)===!1)return;kl.copy(s).invert(),us.copy(e.ray).applyMatrix4(kl);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){const p=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let y=p,m=g-1;y<m;y+=c){const f=h.getX(y),T=h.getX(y+1),E=nr(this,e,us,l,f,T);E&&t.push(E)}if(this.isLineLoop){const y=h.getX(g-1),m=h.getX(p),f=nr(this,e,us,l,y,m);f&&t.push(f)}}else{const p=Math.max(0,a.start),g=Math.min(d.count,a.start+a.count);for(let y=p,m=g-1;y<m;y+=c){const f=nr(this,e,us,l,y,y+1);f&&t.push(f)}if(this.isLineLoop){const y=nr(this,e,us,l,g-1,p);y&&t.push(y)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function nr(i,e,t,n,s,r){const a=i.geometry.attributes.position;if(Sr.fromBufferAttribute(a,s),Mr.fromBufferAttribute(a,r),t.distanceSqToSegment(Sr,Mr,ca,Ll)>n)return;ca.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(ca);if(!(l<e.near||l>e.far))return{distance:l,point:Ll.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}const Dl=new k,Ul=new k;class Ic extends kg{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Dl.fromBufferAttribute(t,s),Ul.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Dl.distanceTo(Ul);e.setAttribute("lineDistance",new ln(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Nc extends ts{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new ze(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Il=new ut,so=new Ps,ir=new Cs,sr=new k;class Lg extends It{constructor(e=new Kt,t=new Nc){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ir.copy(n.boundingSphere),ir.applyMatrix4(s),ir.radius+=r,e.ray.intersectsSphere(ir)===!1)return;Il.copy(s).invert(),so.copy(e.ray).applyMatrix4(Il);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){const d=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let g=d,y=p;g<y;g++){const m=c.getX(g);sr.fromBufferAttribute(u,m),Nl(sr,m,l,s,e,t,this)}}else{const d=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let g=d,y=p;g<y;g++)sr.fromBufferAttribute(u,g),Nl(sr,g,l,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Nl(i,e,t,n,s,r,a){const o=so.distanceSqToPoint(i);if(o<t){const l=new k;so.closestPointToPoint(i,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class Ln extends Ut{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}const Fl=new ut;class Dg{constructor(e,t,n=0,s=1/0){this.ray=new Ps(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new go,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Fl.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Fl),this}intersectObject(e,t=!0,n=[]){return ro(e,this,n,t),n.sort(Ol),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)ro(e[s],this,n,t);return n.sort(Ol),n}}function Ol(i,e){return i.distance-e.distance}function ro(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let a=0,o=r.length;a<o;a++)ro(r[a],e,t,!0)}}class zl{constructor(e=1,t=0,n=0){return this.radius=e,this.phi=t,this.theta=n,this}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(Rt(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class Ug extends Ic{constructor(e=10,t=10,n=4473924,s=8947848){n=new ze(n),s=new ze(s);const r=t/2,a=e/t,o=e/2,l=[],c=[];for(let d=0,p=0,g=-o;d<=t;d++,g+=a){l.push(-o,0,g,o,0,g),l.push(g,0,-o,g,0,o);const y=d===r?n:s;y.toArray(c,p),p+=3,y.toArray(c,p),p+=3,y.toArray(c,p),p+=3,y.toArray(c,p),p+=3}const h=new Kt;h.setAttribute("position",new ln(l,3)),h.setAttribute("color",new ln(c,3));const u=new vo({vertexColors:!0,toneMapped:!1});super(h,u),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}class Ig extends vi{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:oo}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=oo);const Bl={type:"change"},bo={type:"start"},Fc={type:"end"},rr=new Ps,Hl=new nn,Ng=Math.cos(70*no.DEG2RAD),yt=new k,Ft=2*Math.PI,tt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},ha=1e-6;class Fg extends Ig{constructor(e,t=null){super(e,t),this.state=tt.NONE,this.enabled=!0,this.target=new k,this.cursor=new k,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Vi.ROTATE,MIDDLE:Vi.DOLLY,RIGHT:Vi.PAN},this.touches={ONE:Bi.ROTATE,TWO:Bi.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new k,this._lastQuaternion=new _n,this._lastTargetPosition=new k,this._quat=new _n().setFromUnitVectors(e.up,new k(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new zl,this._sphericalDelta=new zl,this._scale=1,this._panOffset=new k,this._rotateStart=new Oe,this._rotateEnd=new Oe,this._rotateDelta=new Oe,this._panStart=new Oe,this._panEnd=new Oe,this._panDelta=new Oe,this._dollyStart=new Oe,this._dollyEnd=new Oe,this._dollyDelta=new Oe,this._dollyDirection=new k,this._mouse=new Oe,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=zg.bind(this),this._onPointerDown=Og.bind(this),this._onPointerUp=Bg.bind(this),this._onContextMenu=jg.bind(this),this._onMouseWheel=Vg.bind(this),this._onKeyDown=Wg.bind(this),this._onTouchStart=Xg.bind(this),this._onTouchMove=qg.bind(this),this._onMouseDown=Hg.bind(this),this._onMouseMove=Gg.bind(this),this._interceptControlDown=Yg.bind(this),this._interceptControlUp=$g.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Bl),this.update(),this.state=tt.NONE}update(e=null){const t=this.object.position;yt.copy(t).sub(this.target),yt.applyQuaternion(this._quat),this._spherical.setFromVector3(yt),this.autoRotate&&this.state===tt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=Ft:n>Math.PI&&(n-=Ft),s<-Math.PI?s+=Ft:s>Math.PI&&(s-=Ft),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(yt.setFromSpherical(this._spherical),yt.applyQuaternion(this._quatInverse),t.copy(this.target).add(yt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){const o=yt.length();a=this._clampDistance(o*this._scale);const l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){const o=new k(this._mouse.x,this._mouse.y,0);o.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;const c=new k(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=yt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(rr.origin.copy(this.object.position),rr.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(rr.direction))<Ng?this.object.lookAt(this.target):(Hl.setFromNormalAndCoplanarPoint(this.object.up,this.target),rr.intersectPlane(Hl,this.target))))}else if(this.object.isOrthographicCamera){const a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>ha||8*(1-this._lastQuaternion.dot(this.object.quaternion))>ha||this._lastTargetPosition.distanceToSquared(this.target)>ha?(this.dispatchEvent(Bl),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Ft/60*this.autoRotateSpeed*e:Ft/60/60*this.autoRotateSpeed}_getZoomScale(e){const t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){yt.setFromMatrixColumn(t,0),yt.multiplyScalar(-e),this._panOffset.add(yt)}_panUp(e,t){this.screenSpacePanning===!0?yt.setFromMatrixColumn(t,1):(yt.setFromMatrixColumn(t,0),yt.crossVectors(this.object.up,yt)),yt.multiplyScalar(e),this._panOffset.add(yt)}_pan(e,t){const n=this.domElement;if(this.object.isPerspectiveCamera){const s=this.object.position;yt.copy(s).sub(this.target);let r=yt.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/n.clientHeight,this.object.matrix),this._panUp(2*t*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const n=this.domElement.getBoundingClientRect(),s=e-n.left,r=t-n.top,a=n.width,o=n.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(Ft*this._rotateDelta.x/t.clientHeight),this._rotateUp(Ft*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(Ft*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(-Ft*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(Ft*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(-Ft*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(n,s)}}_handleTouchStartDolly(e){const t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const n=this._getSecondPointerPosition(e),s=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(Ft*this._rotateDelta.x/t.clientHeight),this._rotateUp(Ft*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new Oe,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){const t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}function Og(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function zg(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function Bg(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Fc),this.state=tt.NONE;break;case 1:const e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function Hg(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Vi.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=tt.DOLLY;break;case Vi.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=tt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=tt.ROTATE}break;case Vi.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=tt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=tt.PAN}break;default:this.state=tt.NONE}this.state!==tt.NONE&&this.dispatchEvent(bo)}function Gg(i){switch(this.state){case tt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case tt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case tt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function Vg(i){this.enabled===!1||this.enableZoom===!1||this.state!==tt.NONE||(i.preventDefault(),this.dispatchEvent(bo),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Fc))}function Wg(i){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(i)}function Xg(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Bi.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=tt.TOUCH_ROTATE;break;case Bi.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=tt.TOUCH_PAN;break;default:this.state=tt.NONE}break;case 2:switch(this.touches.TWO){case Bi.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=tt.TOUCH_DOLLY_PAN;break;case Bi.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=tt.TOUCH_DOLLY_ROTATE;break;default:this.state=tt.NONE}break;default:this.state=tt.NONE}this.state!==tt.NONE&&this.dispatchEvent(bo)}function qg(i){switch(this._trackPointer(i),this.state){case tt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case tt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case tt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case tt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=tt.NONE}}function jg(i){this.enabled!==!1&&i.preventDefault()}function Yg(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function $g(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const Kg={bg:"#0d1520",border:"#2a3a50",text:"#c0d0e0",muted:"#6a7f96",accent:"#40a0f0",hover:"rgba(255,255,255,0.07)",divider:"#1e2a3a"},Zg=-40,Jg=40,Ii=2,We=188,At=26,ft=24,An=30,Oc=24,ri=At+ft*3+An+Oc,ai=22,ds=6,xo="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace",ar=`11px ${xo}`,ua=`9px ${xo}`,Gl=`bold 9px ${xo}`,hn=14,pt=22,Ni=10,Gi=class Gi{constructor(e,t={}){se(this,"mesh");se(this,"shadow");se(this,"panel",null);se(this,"canvas",document.createElement("canvas"));se(this,"texture");se(this,"colors");se(this,"display",{curvature:0,scanlines:!1,glow:!1,magnify:!1});se(this,"hover",null);se(this,"h",ri);se(this,"cols",null);se(this,"anchor",{x:0,y:0});se(this,"dpr",Math.min(window.devicePixelRatio||1,2));se(this,"scene",null);se(this,"redraw",null);this.ppu=e,this.colors={...Kg,...t},this.texture=new Ln(this.canvas),this.texture.colorSpace=St,this.mesh=new Ct(new Dt(We/e,ri/e),new Kn({map:this.texture,transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1})),this.mesh.renderOrder=1e6,this.mesh.visible=!1,this.shadow=new Ct(new Dt((We+hn*2)/e,(ri+hn*2)/e),new Kn({transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1})),this.shadow.renderOrder=999999,this.shadow.position.z=-.04,this.mesh.add(this.shadow),this.layout(ri)}layout(e){var l;this.h=e;const t=this.dpr,n=this.ppu;this.canvas.width=Math.round(We*t),this.canvas.height=Math.round(e*t),this.texture.dispose(),this.texture=new Ln(this.canvas),this.texture.colorSpace=St;const s=this.mesh.material;s.map=this.texture,s.needsUpdate=!0,this.mesh.geometry.dispose(),this.mesh.geometry=new Dt(We/n,e/n);const r=document.createElement("canvas");r.width=Math.round((We+hn*2)*t),r.height=Math.round((e+hn*2)*t);const a=r.getContext("2d");a.scale(t,t),a.shadowColor="rgba(0,0,0,0.55)",a.shadowBlur=hn*.8,a.shadowOffsetY=hn*.3,a.fillStyle="#000",a.fillRect(hn,hn,We,e);const o=this.shadow.material;(l=o.map)==null||l.dispose(),o.map=new Ln(r),o.map.colorSpace=St,o.needsUpdate=!0,this.shadow.geometry.dispose(),this.shadow.geometry=new Dt((We+hn*2)/n,(e+hn*2)/n)}colRows(){const e=this.cols??[];if(!e.length)return[{row:null,label:"NONE HIDDEN",muted:!0}];const t=e.slice(0,ds).map(n=>({row:`col:${n.id}`,label:`↺ ${n.label.toUpperCase()}`}));return e.length>ds&&t.push({row:null,label:`+${e.length-ds} MORE`,muted:!0}),e.length>=2&&t.push({row:"cols-all",label:"↺ RESTORE ALL"}),t}heightFor(e){return ri+(e?ai+(e.length?Math.min(e.length,ds)+(e.length>ds?1:0)+(e.length>=2?1:0):1)*ft:0)}get all(){return!!this.scene}get isOpen(){return!!this.panel||!!this.scene}get height(){return this.h}setColors(e){this.colors={...this.colors,...e},this.panel&&this.draw()}open(e,t,n,s){this.close(),this.panel=e,this.display={...s},this.hover=null,this.anchor={x:t,y:n},this.cols=e.content.columns?e.content.columns.hidden().map(r=>({id:r.id,label:r.label})):null,this.layout(this.heightFor(this.cols)),this.place(),e.group.add(this.mesh),this.mesh.visible=!0,this.draw()}place(){const e=this.panel;if(!e)return;const t=e.content.width,n=e.content.height,s=Math.max(4,Math.min(this.anchor.x,t-We-4)),r=Math.max(4,Math.min(this.anchor.y,n-this.h-4));this.mesh.position.set((s+We/2-t/2)/this.ppu,(n/2-(r+this.h/2))/this.ppu,.06)}refreshColumns(){const e=this.panel;if(!(e!=null&&e.content.columns))return;this.cols=e.content.columns.hidden().map(n=>({id:n.id,label:n.label}));const t=this.heightFor(this.cols);t!==this.h&&(this.layout(t),this.place()),this.hover=null,this.draw()}openAll(e,t,n,s){this.close(),this.scene=e,this.redraw=s,this.display={...n},this.hover=null,this.cols=null,this.layout(ri),this.mesh.position.set(t.x+We/2/this.ppu,t.y-ri/2/this.ppu,t.z+.06),e.add(this.mesh),this.mesh.visible=!0,this.draw()}close(){this.panel&&this.panel.group.remove(this.mesh),this.scene&&this.scene.remove(this.mesh),this.mesh.visible=!1,this.panel=null,this.scene=null,this.redraw=null,this.hover=null}update(e){this.display={...e},this.draw()}setHover(e){e!==this.hover&&(this.hover=e,this.draw())}rowAtUV(e,t){const n=e*We,s=(1-t)*this.h,r=s-At;if(r<0)return null;if(r<ft*3)return["scanlines","glow","magnify"][Math.floor(r/ft)];if(r-ft*3<An){if(n>=We-Ni-pt)return"curve+";if(n>=We-Ni-pt-54-pt&&n<We-Ni-pt-54)return"curve-"}if(this.cols){const o=s-Gi.COLS_Y-ai,l=this.colRows();if(o>=0&&o<l.length*ft)return l[Math.floor(o/ft)].row}return null}rowCentre(e){if(e==="cols-all"||e.startsWith("col:")){const t=this.colRows().findIndex(n=>n.row===e);return{x:90,y:Gi.COLS_Y+ai+ft*(Math.max(0,t)+.5)}}switch(e){case"scanlines":return{x:90,y:At+ft*.5};case"glow":return{x:90,y:At+ft*1.5};case"magnify":return{x:90,y:At+ft*2.5};case"curve-":return{x:We-Ni-pt-54-pt/2,y:At+ft*3+An/2};case"curve+":return{x:We-Ni-pt/2,y:At+ft*3+An/2}}return{x:90,y:At}}draw(){var u,d;const e=Math.min(window.devicePixelRatio||1,2),t=this.colors,n=this.canvas.getContext("2d");n.setTransform(e,0,0,e,0,0);const s=this.h;n.clearRect(0,0,We,s),n.fillStyle=t.bg,n.fillRect(0,0,We,s),n.textBaseline="middle",n.fillStyle=t.accent,n.globalAlpha=.12,n.fillRect(1,1,We-2,At-2),n.globalAlpha=1,n.fillStyle=t.accent,n.font=Gl,n.letterSpacing="2px",n.textAlign="left",n.fillText(this.scene?"● ALL PANELS":"● DISPLAY",10,At/2),n.letterSpacing="0px",n.fillStyle=t.muted,n.font=ua,n.textAlign="right",n.fillText(`CURVE ${this.display.curvature}`,We-10,At/2),n.strokeStyle=t.divider,n.beginPath(),n.moveTo(0,At-.5),n.lineTo(We,At-.5),n.stroke(),[["scanlines","SCAN LINES",this.display.scanlines],["glow","GLOW",this.display.glow],["magnify","MAGNIFY (LENS)",this.display.magnify]].forEach(([p,g,y],m)=>{const f=At+m*ft;this.hover===p&&(n.fillStyle=t.hover,n.fillRect(1,f,We-2,ft));const T=10,E=f+(ft-12)/2;n.strokeStyle=y?t.accent:t.muted,n.lineWidth=1,n.strokeRect(T+.5,E+.5,11,11),y&&(n.fillStyle=t.accent,n.fillRect(T+2.5,E+2.5,7,7)),n.fillStyle=t.text,n.font=ar,n.textAlign="left",n.fillText(g,30,f+ft/2)});const a=At+ft*3;n.strokeStyle=t.divider,n.lineWidth=1,n.beginPath(),n.moveTo(0,a+.5),n.lineTo(We,a+.5),n.stroke(),n.fillStyle=t.text,n.font=ar,n.textAlign="left",n.fillText("BEND",10,a+An/2);const o=(p,g,y)=>{const m=a+(An-pt)/2;this.hover===p&&(n.fillStyle=t.hover,n.fillRect(g,m,pt,pt)),n.strokeStyle=this.hover===p?t.accent:t.border,n.lineWidth=1,n.strokeRect(g+.5,m+.5,pt-1,pt-1),n.strokeStyle=t.text,n.lineWidth=1.6,n.lineCap="round",n.beginPath(),n.moveTo(g+6,m+pt/2),n.lineTo(g+pt-6,m+pt/2),y&&(n.moveTo(g+pt/2,m+6),n.lineTo(g+pt/2,m+pt-6)),n.stroke()},l=We-Ni-pt,c=l-54-pt;o("curve-",c,!1),o("curve+",l,!0),n.fillStyle=t.text,n.font=ar,n.textAlign="center",n.fillText(String(this.display.curvature),c+pt+27,a+An/2);let h=a+An;if(this.cols){n.strokeStyle=t.divider,n.lineWidth=1,n.beginPath(),n.moveTo(0,h+.5),n.lineTo(We,h+.5),n.stroke(),n.fillStyle=t.accent,n.globalAlpha=.12,n.fillRect(1,h+1,We-2,ai-2),n.globalAlpha=1,n.fillStyle=t.accent,n.font=Gl,n.textAlign="left",n.letterSpacing="2px",n.fillText("● COLUMNS",10,h+ai/2),n.letterSpacing="0px",n.fillStyle=t.muted,n.font=ua,n.textAlign="right",n.fillText(`HIDDEN ${this.cols.length}`,We-10,h+ai/2),h+=ai;for(const p of this.colRows()){p.row&&this.hover===p.row&&(n.fillStyle=t.hover,n.fillRect(1,h,We-2,ft)),n.fillStyle=p.muted?t.muted:p.row==="cols-all"?t.accent:t.text,n.font=ar,n.textAlign="left";let g=p.label;for(;n.measureText(g).width>We-20&&g.length>4;)g=g.slice(0,-2)+"…";n.fillText(g,10,h+ft/2),h+=ft}}n.strokeStyle=t.divider,n.lineWidth=1,n.beginPath(),n.moveTo(0,h+.5),n.lineTo(We,h+.5),n.stroke(),n.fillStyle=t.muted,n.font=ua,n.textAlign="left",n.fillText(this.cols?"DRAG A HEADER UP TO HIDE IT":"CMD+SHIFT +/−  BENDS THE PANEL",10,h+Oc/2),n.fillStyle="#000",n.globalAlpha=.09;for(let p=1;p<s;p+=3)n.fillRect(0,p,We,1);n.globalAlpha=1,n.strokeStyle=t.border,n.lineWidth=1,n.strokeRect(.5,.5,We-1,s-1),n.strokeStyle=t.accent,n.globalAlpha=.35,n.strokeRect(2.5,2.5,We-5,s-5),n.globalAlpha=1,this.texture.needsUpdate=!0,(u=this.panel)==null||u.invalidate(),(d=this.redraw)==null||d.call(this)}dispose(){var t;this.close(),this.mesh.geometry.dispose(),this.mesh.material.dispose(),this.texture.dispose(),this.shadow.geometry.dispose();const e=this.shadow.material;(t=e.map)==null||t.dispose(),e.dispose()}};se(Gi,"COLS_Y",At+ft*3+An),se(Gi,"width",We);let Er=Gi;const Vl={bg:"#08130e",bgFocused:"#0f2a1d",line:"#2f6b4c",lineFocused:"#6ee7a7",text:"#6fae8f",textFocused:"#b6f5d2",box:"#2f6b4c",boxFocused:"#3f8f6b",accent:"#6ee7a7",accentText:"#d5fbe6"},wt=26,Qg=2,ey=5,ty=14,ny=14,iy=24,Wl={n:"ns-resize",s:"ns-resize",e:"ew-resize",w:"ew-resize",nw:"nwse-resize",se:"nwse-resize",ne:"nesw-resize",sw:"nesw-resize"},or=20,lr=18,cr=4,hr=8,fi=16,Xl="11px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace",ql=4,sy={w:240,h:160},ry={w:4e3,h:2600},ay=4096,jl=(i,e)=>Math.min(window.devicePixelRatio||1,ay/Math.max(i,e));class oy{constructor(e,t){se(this,"id");se(this,"content");se(this,"group",new di);se(this,"body");se(this,"bar");se(this,"glow");se(this,"_display",{curvature:0,scanlines:!0,glow:!0,magnify:!1});se(this,"dirty",!0);se(this,"barDirty",!0);se(this,"_title");se(this,"controls");se(this,"resizable");se(this,"movable");se(this,"minSize");se(this,"maxSize");se(this,"_grip",null);se(this,"_minimized",!1);se(this,"frame",null);se(this,"frameColor",null);se(this,"_maximized",!1);se(this,"hoverControl",null);se(this,"hoverAction",null);se(this,"_actions",[]);se(this,"barCanvas",document.createElement("canvas"));se(this,"barTexture");var l,c,h,u,d;this.stage=e,this.id=t.id,this._title=t.title??t.id,this.controls=t.controls??[],this._actions=(t.actions??[]).map(p=>({...p})),this.content=t.content,this.resizable=!!t.resizable&&typeof t.content.resize=="function",this.movable=t.movable!==!1,this.minSize=t.minSize??sy,this.maxSize=t.maxSize??ry,this.glow=t.glow??!0;const n=t.content.surface;if(n.mode!=="world")throw new Error("CathodeStage3D panels need a CathodeSurface created with mode: 'world'");const s=e.pxPerUnit,r=t.content.width/s,a=t.content.height/s,o=wt/s;if(this.body=new Ct(new Dt(r,a),n.material),this.barTexture=new Ln(this.barCanvas),this.barTexture.colorSpace=St,this.bar=new Ct(new Dt(r,o),new Kn({map:this.barTexture,toneMapped:!1})),this.bar.position.y=a/2+o/2,this.group.add(this.body,this.bar),t.border&&this.buildFrame(typeof t.border=="string"?t.border:null),this.body.userData.panel=this,this.bar.userData.panel=this,this.resizable){const p=fi/s,g=document.createElement("canvas");g.width=g.height=32;const y=g.getContext("2d");y.strokeStyle="#6ee7a7",y.lineWidth=3,y.lineCap="round",y.beginPath();for(const f of[10,18,26])y.moveTo(30,f),y.lineTo(f,30);y.stroke();const m=new Ln(g);m.colorSpace=St,this._grip=new Ct(new Dt(p,p),new Kn({map:m,transparent:!0,opacity:.55,depthWrite:!1,toneMapped:!1})),this.group.add(this._grip),this.placeGrip()}t.visible===!1&&(this.group.visible=!1),t.minimized&&(this._minimized=!0,this.body.visible=!1),t.position&&this.group.position.set(...t.position),this.group.rotation.y=t.rotationY??0,t.look&&n.setLook(t.look),this._display={curvature:((l=t.look)==null?void 0:l.curvature)??0,scanlines:((c=t.look)==null?void 0:c.scanlines)??!0,glow:this.glow,magnify:((h=t.look)==null?void 0:h.magnify)??!1},n.resize(t.content.width,t.content.height,jl(t.content.width,t.content.height)),(d=(u=t.content).attach)==null||d.call(u,()=>this.invalidate())}get grip(){return this._grip}get title(){return this._title}setTitle(e){e!==this._title&&(this._title=e,this.invalidateBar())}placeGrip(){if(!this.grip)return;const e=this.stage.pxPerUnit;this.grip.position.set((this.content.width-fi)/2/e,-(this.content.height-fi)/2/e,.003),this.grip.visible=!this._minimized}setHoverGrip(e){this.grip&&(this.grip.material.opacity=e?1:.55,this.stage.invalidate())}resize(e,t){if(!this.resizable||(e=Math.round(Math.min(this.maxSize.w,Math.max(this.minSize.w,e))),t=Math.round(Math.min(this.maxSize.h,Math.max(this.minSize.h,t))),e===this.content.width&&t===this.content.height))return!1;this.content.resize(e,t),this.content.surface.resize(e,t,jl(e,t));const n=this.stage.pxPerUnit,s=wt/n;return this.body.geometry.dispose(),this.body.geometry=new Dt(e/n,t/n),this.bar.geometry.dispose(),this.bar.geometry=new Dt(e/n,s),this.bar.position.y=t/n/2+s/2,this.placeGrip(),this.layoutFrame(),this.dirty=!0,this.barDirty=!0,this.stage.invalidate(),!0}get minimized(){return this._minimized}get maximized(){return this._maximized}buildFrame(e){this.frameColor=e;const t=new di,n=new Dt(1,1);for(let s=0;s<4;s++){const r=new Ct(n,new Kn({color:e??"#2f6b4c",toneMapped:!1,depthWrite:!1}));r.raycast=()=>{},r.position.z=.002,t.add(r)}this.frame=t,this.group.add(t),this.layoutFrame()}layoutFrame(){if(!this.frame)return;const e=this.stage.pxPerUnit,t=this.content.width/e,n=this.content.height/e,s=wt/e,r=Qg/e,a=n/2+s,o=this._minimized?n/2:-n/2,l=(a+o)/2,c=a-o,[h,u,d,p]=this.frame.children;h.scale.set(t,r,1),h.position.set(0,a-r/2,.002),u.scale.set(t,r,1),u.position.set(0,o+r/2,.002),d.scale.set(r,c-2*r,1),d.position.set(-t/2+r/2,l,.002),p.scale.set(r,c-2*r,1),p.position.set(t/2-r/2,l,.002)}paintFrame(e){if(!this.frame||this.frameColor)return;const t=this.stage.barColors;for(const n of this.frame.children)n.material.color.set(e?t.lineFocused:t.line)}setMinimized(e){this._minimized!==e&&(this._minimized=e,this.body.visible=!e,this.grip&&(this.grip.visible=!e),this.layoutFrame(),this.invalidateBar(),e||this.invalidate())}setMaximized(e){this._maximized!==e&&(this._maximized=e,this.invalidateBar())}setHoverControl(e,t=null){this.hoverControl===e&&this.hoverAction===t||(this.hoverControl=e,this.hoverAction=t,this.invalidateBar())}get actions(){return this._actions.map(e=>({...e}))}setActions(e){e.length===this._actions.length&&e.every((n,s)=>n.id===this._actions[s].id&&n.label===this._actions[s].label&&!!n.active==!!this._actions[s].active)||(this._actions=e.map(n=>({...n})),this.invalidateBar())}controlsLeft(){return this.controls.length?this.content.width-hr-this.controls.length*(or+cr)+cr:this.content.width-hr}actionRects(){if(!this._actions.length)return[];const e=this.barCanvas.getContext("2d");e.font=Xl;const t=this._actions.map(r=>Math.ceil(e.measureText(r.label).width)+14),n=t.reduce((r,a)=>r+a,0)+(t.length-1)*ql;let s=this.controlsLeft()-10-n;return this._actions.map((r,a)=>{const o={id:r.id,x:s,y:(wt-lr)/2-1,w:t[a],h:lr};return s+=t[a]+ql,o})}controlRect(e){const t=this.controls.indexOf(e);if(t<0)return null;const n=this.controls.length;return{x:this.content.width-hr-(n-t)*or-(n-1-t)*cr,y:(wt-lr)/2-1,w:or,h:lr}}controlAt(e,t){for(const n of this.controls){const s=this.controlRect(n);if(e>=s.x&&e<=s.x+s.w&&t>=s.y&&t<=s.y+s.h)return n}return null}actionAt(e,t){for(const n of this.actionRects())if(e>=n.x&&e<=n.x+n.w&&t>=n.y&&t<=n.y+n.h)return n.id;return null}get visible(){return this.group.visible}setVisible(e){this.group.visible!==e&&(this.group.visible=e,e?this.invalidate():this.stage.invalidate())}invalidate(){this.dirty=!0,this.stage.invalidate()}invalidateBar(){this.barDirty=!0,this.stage.invalidate()}setLook(e){this.content.surface.setLook(e);const t=this._display;e.curvature!==void 0&&(t.curvature=e.curvature),e.scanlines!==void 0&&(t.scanlines=e.scanlines),e.magnify!==void 0&&(t.magnify=e.magnify),this.invalidate()}get display(){return{...this._display}}setDisplay(e){this._display={...this._display,...e};const t=this._display;this.content.surface.setLook({curvature:t.curvature,scanlines:t.scanlines,magnify:t.magnify}),this.glow=t.glow,t.magnify||this.content.surface.setLens(null),this.invalidate()}setPosition(e,t,n){this.group.position.set(e,t,n),this.stage.invalidate()}setRotationY(e){this.group.rotation.y=e,this.stage.invalidate()}paintIfDirty(){if(!this.group.visible)return;const e=this.content.surface;this.dirty&&(e.syncUniforms(),e.paint(this.glow),this.dirty=!1),this.barDirty&&(this.drawBar(),this.barDirty=!1)}drawBar(){const e=Math.min(window.devicePixelRatio||1,2),t=this.content.width,n=wt,s=this.barCanvas;(s.width!==Math.round(t*e)||s.height!==Math.round(n*e))&&(s.width=Math.round(t*e),s.height=Math.round(n*e),this.barTexture.dispose(),this.barTexture=new Ln(s),this.barTexture.colorSpace=St,this.bar.material.map=this.barTexture,this.bar.material.needsUpdate=!0);const r=s.getContext("2d");r.setTransform(e,0,0,e,0,0);const a=this.stage.focusedId===this.id;this.paintFrame(a);const o=this.stage.barColors,l=this.stage.barStyle==="cockpit";r.fillStyle=a?o.bgFocused:o.bg,r.fillRect(0,0,t,n),r.fillStyle=a?o.lineFocused:o.line,r.fillRect(0,n-2,t,2),r.textBaseline="middle",r.font="12px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace";const c=this.actionRects(),h=l?23:10,u=c.length?c[0].x-8-h:this.controls.length?t-10-(hr+this.controls.length*(or+cr))-(h-10):t-10-h;l?(r.save(),r.fillStyle=o.accent,r.shadowColor=o.accent,r.shadowBlur=4,r.beginPath(),r.arc(12.5,n/2-1,2.5,0,Math.PI*2),r.fill(),r.restore(),r.font="bold 9px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace",r.letterSpacing="1.26px",r.fillStyle=(a?o.titleFocused:o.title)??(a?o.textFocused:o.text),r.fillText(this._title.toUpperCase(),h,n/2-1,Math.max(20,u)),r.letterSpacing="0px"):(r.fillStyle=a?o.textFocused:o.text,r.fillText(this._title,h,n/2-1,Math.max(20,u))),this.drawActions(r,a,c),this.drawControls(r,a),this.barTexture.needsUpdate=!0}drawActions(e,t,n){const s=this.stage.barColors;e.font=Xl,e.textAlign="center",e.textBaseline="middle",this._actions.forEach((r,a)=>{const o=n[a];r.active?this.fillAlpha(e,s.accent,.28,o):this.hoverAction===r.id&&this.fillAlpha(e,s.accent,.14,o),e.strokeStyle=r.active?s.accent:t?s.boxFocused:s.box,e.lineWidth=1,e.strokeRect(o.x+.5,o.y+.5,o.w-1,o.h-1),e.fillStyle=r.active?s.accentText:t?s.textFocused:s.text,e.fillText(r.label,o.x+o.w/2,o.y+o.h/2+.5)}),e.textAlign="left"}fillAlpha(e,t,n,s){const r=/^#([0-9a-f]{6})$/i.exec(t);if(r){const a=parseInt(r[1],16);e.fillStyle=`rgba(${a>>16&255},${a>>8&255},${a&255},${n})`,e.fillRect(s.x,s.y,s.w,s.h);return}e.save(),e.globalAlpha=n,e.fillStyle=t,e.fillRect(s.x,s.y,s.w,s.h),e.restore()}drawControls(e,t){const n=this.stage.barColors;for(const s of this.controls){const r=this.controlRect(s);this.hoverControl===s&&this.fillAlpha(e,n.accent,.2,r),e.strokeStyle=t?n.textFocused:n.text,e.lineWidth=1.4;const a=r.x+r.w/2,o=r.y+r.h/2;e.beginPath(),s==="info"?(e.arc(a,o,6,0,Math.PI*2),e.moveTo(a,o-.5),e.lineTo(a,o+3),e.moveTo(a,o-3.2),e.lineTo(a,o-2.6)):s==="close"?(e.moveTo(a-4,o-4),e.lineTo(a+4,o+4),e.moveTo(a+4,o-4),e.lineTo(a-4,o+4)):s==="minimize"?this._minimized?(e.moveTo(a-5,o),e.lineTo(a+5,o),e.moveTo(a,o-5),e.lineTo(a,o+5)):(e.moveTo(a-5,o+3),e.lineTo(a+5,o+3)):this._maximized?(e.rect(a-5,o-2,7,6),e.moveTo(a-2,o-2),e.lineTo(a-2,o-5),e.lineTo(a+5,o-5),e.lineTo(a+5,o+1),e.lineTo(a+2,o+1)):e.rect(a-5,o-4,10,8),e.stroke()}}dispose(){var e,t,n;if(this.body.geometry.dispose(),this.bar.geometry.dispose(),this.bar.material.dispose(),this.frame){this.frame.children[0].geometry.dispose();for(const s of this.frame.children)s.material.dispose()}if(this.barTexture.dispose(),this.grip){this.grip.geometry.dispose();const s=this.grip.material;(e=s.map)==null||e.dispose(),s.dispose()}(n=(t=this.content).dispose)==null||n.call(t)}}class ly{constructor(e){se(this,"renderer");se(this,"scene",new Pg);se(this,"camera");se(this,"canvas");se(this,"panels",new Map);se(this,"pxPerUnit");se(this,"focusedId",null);se(this,"barColors",{...Vl});se(this,"barStyle","plain");se(this,"controls",null);se(this,"ray",new Dg);se(this,"ndc",new Oe);se(this,"raf",0);se(this,"rendering",!1);se(this,"raiseCounter",0);se(this,"hovered",null);se(this,"pressed",null);se(this,"dragging",null);se(this,"suppressClick",!1);se(this,"menu",null);se(this,"lensPanel",null);se(this,"resizeObserver");se(this,"disposers",[]);se(this,"lastCursor","");se(this,"passThrough");se(this,"swallowClick",!1);se(this,"pressedControl",null);se(this,"resizing",null);se(this,"hoverGrip",null);se(this,"hoverBar",null);se(this,"cancelFly",null);se(this,"expandedState",null);se(this,"touchPointer",!1);se(this,"disposed",!1);this.o=e,this.pxPerUnit=e.pxPerUnit??360,this.passThrough=!!e.passThrough,this.renderer=new Cg({antialias:!0,alpha:!!e.transparent}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.setClearColor(e.background??329738,e.transparent?0:1),this.canvas=this.renderer.domElement,this.passThrough||(this.canvas.tabIndex=0),this.canvas.style.cssText="display:block;width:100%;height:100%;outline:none;touch-action:none"+(this.passThrough?";pointer-events:none":""),e.container.appendChild(this.canvas),this.camera=new Yt(e.fov??45,1,e.near??.05,e.far??100);const t=e.cameraPosition??[0,.1,3.4];this.camera.position.set(...t),this.camera.lookAt(0,0,0),e.controls&&(this.controls=e.controls(this.camera,this.canvas),this.controls.addEventListener("change",()=>this.invalidate()));const n=this.passThrough?e.inputTarget??document:this.canvas;this.on(n,"pointerdown",s=>this.onPointerDown(s),{capture:!0}),this.on(n,"pointermove",s=>this.onPointerMove(s)),this.passThrough||this.on(this.canvas,"pointerleave",()=>this.setHover(null)),this.on(window,"pointerup",s=>this.onPointerUp(s)),this.on(window,"pointercancel",s=>this.onPointerUp(s)),this.on(n,"click",s=>this.onClick(s),{capture:this.passThrough}),this.on(n,"wheel",s=>this.onWheel(s),{capture:!0,passive:!1}),this.on(this.passThrough?window:this.canvas,"keydown",s=>this.onKey(s)),e.barColors&&(this.barColors={...Vl,...e.barColors}),e.barStyle&&(this.barStyle=e.barStyle),e.displayMenu&&(this.menu=new Er(this.pxPerUnit,typeof e.displayMenu=="object"?e.displayMenu.colors:{}),this.on(n,"contextmenu",s=>this.onContextMenu(s),{capture:!0})),this.resizeObserver=new ResizeObserver(()=>this.resize()),this.resizeObserver.observe(e.container),this.resize()}on(e,t,n,s){e.addEventListener(t,n,s),this.disposers.push(()=>e.removeEventListener(t,n,s))}setCameraPose(e){var t,n;this.camera.position.set(...e.position),this.camera.lookAt(...e.target),this.camera.updateMatrixWorld(!0),(n=(t=this.controls)==null?void 0:t.target)==null||n.set(...e.target),this.invalidate()}facingPose(e,t={}){const n=this.panels.get(e);if(!n)return null;n.group.updateWorldMatrix(!0,!0);const s=this.pxPerUnit,r=n.content.height/s,a=wt/s,o=n.content.width/s,l=r/2+a,c=n.minimized?r/2:-r/2,h=l-c,u=n.body.localToWorld(new k(0,(l+c)/2,0)),d=new k(0,0,1).applyQuaternion(n.group.getWorldQuaternion(new _n)),p=Math.tan(no.degToRad(this.camera.fov/2)),g=Math.max(h/2/p,o/2/(p*this.camera.aspect))*(1+(t.margin??.12)),y=u.clone().addScaledVector(d,g);return{position:[y.x,y.y,y.z],target:[u.x,u.y,u.z]}}framePose(e,t={}){const n=(e??[...this.panels.keys()]).map(R=>this.panels.get(R)).filter(R=>!!R);if(!n.length)return null;const s=this.pxPerUnit,r=wt/s,a=new k;for(const R of n)R.group.updateWorldMatrix(!0,!0),a.add(new k(0,0,1).applyQuaternion(R.group.getWorldQuaternion(new _n)));a.normalize(),isFinite(a.x)||a.set(0,0,1);const o=new k().crossVectors(new k(0,1,0),a);o.lengthSq()<1e-6&&o.set(1,0,0),o.normalize();const l=new k().crossVectors(a,o).normalize();let c=1/0,h=-1/0,u=1/0,d=-1/0,p=0,g=0;for(const R of n){const A=R.content.width/s,L=R.content.height/s,w=L/2+r,v=R.minimized?L/2:-L/2;for(const[C,X]of[[-A/2,v],[A/2,v],[-A/2,w],[A/2,w]]){const B=R.body.localToWorld(new k(C,X,0)),j=B.dot(o),K=B.dot(l);c=Math.min(c,j),h=Math.max(h,j),u=Math.min(u,K),d=Math.max(d,K),p+=B.dot(a),g++}}const y=1+(t.margin??.08),m=(h-c)*y,f=(d-u)*y,T=Math.tan(no.degToRad(this.camera.fov/2)),E=Math.max(f/2/T,m/2/(T*this.camera.aspect),t.minDistance??0),_=o.clone().multiplyScalar((c+h)/2).addScaledVector(l,(u+d)/2).addScaledVector(a,p/g),F=_.clone().addScaledVector(a,E);return{position:[F.x,F.y,F.z],target:[_.x,_.y,_.z]}}flyTo(e,t=550){var s;if((s=this.cancelFly)==null||s.call(this),t<=0)return this.setCameraPose(e),Promise.resolve();const n=this.getCameraPose();return new Promise(r=>{const a=performance.now();let o=0;this.cancelFly=()=>{cancelAnimationFrame(o),this.cancelFly=null,r()};const l=c=>{const h=Math.min(1,(c-a)/t),u=h<.5?4*h*h*h:1-Math.pow(-2*h+2,3)/2,d=(p,g)=>[p[0]+(g[0]-p[0])*u,p[1]+(g[1]-p[1])*u,p[2]+(g[2]-p[2])*u];this.setCameraPose({position:d(n.position,e.position),target:d(n.target,e.target)}),h<1?o=requestAnimationFrame(l):(this.cancelFly=null,r())};o=requestAnimationFrame(l)})}getCameraPose(){const e=this.camera.position,t=this.camera.getWorldDirection(new k).add(e);return{position:[e.x,e.y,e.z],target:[t.x,t.y,t.z]}}footprint(e){const t=this.pxPerUnit,n=e.content.width/t,s=e.content.height/t,r=wt/t,a=s/2+r,o=e.minimized?s/2:-s/2;return{x0:e.group.position.x-n/2,x1:e.group.position.x+n/2,y0:e.group.position.y+o,y1:e.group.position.y+a}}freeSpot(e,t={}){const n=this.pxPerUnit,s=(t.gap??24)/n,r=e.w/n,a=(e.h+wt)/n,o=[...this.panels.values()].filter(_=>_.group.visible).map(_=>this.footprint(_)),l=[...this.panels.values()].map(_=>_.group.position.z),c=l.length?l.reduce((_,F)=>_+F,0)/l.length:0,h=(_,F)=>[_+r/2,F-wt/n-e.h/n/2,c];if(!o.length)return{position:[0,0,0]};const u=o.reduce((_,F)=>({x0:Math.min(_.x0,F.x0),x1:Math.max(_.x1,F.x1),y0:Math.min(_.y0,F.y0),y1:Math.max(_.y1,F.y1)}),{x0:1/0,x1:-1/0,y0:1/0,y1:-1/0}),d=t.near?this.panels.get(t.near):void 0,p=d?(()=>{const _=this.footprint(d);return{x:(_.x0+_.x1)/2,y:(_.y0+_.y1)/2}})():{x:(u.x0+u.x1)/2,y:(u.y0+u.y1)/2},g=[],y=["right","below","left","above"],m=_=>y.indexOf(t.prefer??"right")===y.indexOf(_)?0:1+(y.indexOf(_)-y.indexOf(t.prefer??"right")+4)%4*.01;for(const _ of[...o,u]){const F=[_.x0,(_.x0+_.x1)/2-r/2,_.x1-r],R=[_.y1,(_.y0+_.y1)/2+a/2,_.y0+a];for(const A of R)g.push({x0:_.x1+s,y1:A,rank:m("right")}),g.push({x0:_.x0-s-r,y1:A,rank:m("left")});for(const A of F)g.push({x0:A,y1:_.y0-s,rank:m("below")}),g.push({x0:A,y1:_.y1+s+a,rank:m("above")})}const f=_=>o.every(F=>_.x0+r+s*.999<=F.x0||_.x0>=F.x1+s*.999||_.y1-a-s*.999>=F.y1||_.y1<=F.y0-s*.999);let T=null,E=1/0;for(const _ of g){if(!f(_))continue;const F=Math.hypot(_.x0+r/2-p.x,_.y1-a/2-p.y)+_.rank*.01;F<E-1e-9&&(E=F,T=_)}return{position:h(T.x0,T.y1)}}get expandedId(){var e;return((e=this.expandedState)==null?void 0:e.id)??null}get expansion(){return this.expandedState?{id:this.expandedState.id,pose:{position:[...this.expandedState.pose.position],target:[...this.expandedState.pose.target]}}:null}restoreExpansion(e,t){const n=this.panels.get(e);n&&(this.expandedState={id:e,pose:t},n.setMaximized(!0),this.invalidate())}expand(e,t={}){var r;const n=this.panels.get(e);if(!n)return Promise.resolve();this.expandedState?(this.expandedState.id!==e&&((r=this.panels.get(this.expandedState.id))==null||r.setMaximized(!1)),this.expandedState.id=e):this.expandedState={id:e,pose:this.getCameraPose()},n.minimized&&this.setPanelMinimized(e,!1),n.setMaximized(!0);const s=this.facingPose(e,{margin:t.margin??.03});return s?this.flyTo(s,t.ms??650):Promise.resolve()}unexpand(e,t={}){var s;const n=this.expandedState;return!n||e!==void 0&&n.id!==e?Promise.resolve():((s=this.panels.get(n.id))==null||s.setMaximized(!1),this.expandedState=null,this.flyTo(n.pose,t.ms??650))}toggleExpand(e,t={}){var n;return((n=this.expandedState)==null?void 0:n.id)===e?this.unexpand(e,t):this.expand(e,t)}addPopup(e,t={}){const n=this.freeSpot({w:e.content.width,h:e.content.height},{near:t.near,gap:t.gap,prefer:t.prefer}),s=this.addPanel({...e,position:n.position,rotationY:0,controls:e.controls??["minimize","maximize","close"]});return this.setFocus(e.id),t.zoom!==!1&&this.expand(e.id,{margin:t.margin,ms:t.ms}),s}closePanel(e,t={}){const n=this.unexpand(e,t);return this.removePanel(e),n}addPanel(e){var n,s;if(this.panels.has(e.id))throw new Error(`CathodeStage3D: duplicate panel id "${e.id}"`);const t=new oy(this,e);return t.content.surface.setAnisotropy(this.renderer.capabilities.getMaxAnisotropy()),(s=(n=t.content).attachMenu)==null||s.call(n,(r,a)=>this.openDisplayMenu(e.id,r,a)),this.panels.set(e.id,t),this.scene.add(t.group),this.raise(t),this.invalidate(),t}removePanel(e){var n,s;const t=this.panels.get(e);t&&(((n=this.expandedState)==null?void 0:n.id)===e&&(this.expandedState=null),this.focusedId===e&&this.setFocus(null),this.hovered===t&&(this.hovered=null),this.pressed===t&&(this.pressed=null),this.lensPanel===t&&(this.lensPanel=null),((s=this.menu)==null?void 0:s.panel)===t&&this.menu.close(),this.scene.remove(t.group),t.dispose(),this.panels.delete(e),this.invalidate())}setPanelVisible(e,t){var s;const n=this.panels.get(e);n&&(n.setVisible(t),t||(this.focusedId===e&&this.setFocus(null),this.hovered===n&&(this.hovered=null),this.pressed===n&&(this.pressed=null),((s=this.dragging)==null?void 0:s.panel)===n&&(this.dragging=null)),this.invalidate())}setPanelMinimized(e,t){const n=this.panels.get(e);n&&(n.setMinimized(t),t&&(this.hovered===n&&(this.hovered=null),this.pressed===n&&(this.pressed=null)),this.invalidate())}setFocus(e){var s,r;if(this.focusedId===e){e&&this.raise(this.panels.get(e));return}const t=this.focusedId&&this.panels.get(this.focusedId);this.focusedId=e,t&&t.invalidateBar();const n=e?this.panels.get(e):null;n&&(this.raise(n),n.invalidateBar()),(r=(s=this.o).onFocus)==null||r.call(s,e),this.invalidate()}raise(e){e.body.renderOrder=e.bar.renderOrder=++this.raiseCounter,e.grip&&(e.grip.renderOrder=e.body.renderOrder+.5)}getLayout(){const e={};for(const[t,n]of this.panels)e[t]={x:n.group.position.x,y:n.group.position.y,z:n.group.position.z,rotY:n.group.rotation.y,visible:n.visible,minimized:n.minimized,...n.resizable?{size:{w:n.content.width,h:n.content.height}}:{}};return e}applyLayout(e){for(const[t,n]of Object.entries(e)){const s=this.panels.get(t);s&&(s.group.position.set(n.x??s.group.position.x,n.y??s.group.position.y,n.z??s.group.position.z),n.rotY!==void 0&&(s.group.rotation.y=n.rotY),n.visible!==void 0&&this.setPanelVisible(t,n.visible),n.minimized!==void 0&&this.setPanelMinimized(t,n.minimized),n.size&&s.resize(n.size.w,n.size.h))}this.invalidate()}invalidate(){this.disposed||this.raf||this.rendering||(this.raf=requestAnimationFrame(()=>{this.raf=0,this.frame()}))}frame(){var e;if(!this.disposed){this.rendering=!0;for(const t of this.panels.values())t.paintIfDirty();(e=this.controls)==null||e.update(),this.renderer.render(this.scene,this.camera),this.rendering=!1}}resize(){const e=this.o.container.clientWidth,t=this.o.container.clientHeight;!e||!t||(this.renderer.setSize(e,t,!1),this.camera.aspect=e/t,this.camera.updateProjectionMatrix(),this.invalidate())}setRay(e,t){const n=this.canvas.getBoundingClientRect();this.ndc.set((e-n.left)/n.width*2-1,-((t-n.top)/n.height)*2+1),this.ray.setFromCamera(this.ndc,this.camera)}contentAt(e,t,n){this.setRay(t,n);const s=this.ray.intersectObject(e.body)[0];return s!=null&&s.uv?e.content.surface.contentPoint(s.uv.x,s.uv.y):null}hitScaleAt(e,t,n){const s=this.contentAt(e,t-4,n),r=this.contentAt(e,t+4,n);return!s||!r?1:Math.max(1,Math.abs(r.x-s.x)/8)}edgeAt(e,t,n,s){if(!e.resizable||e.minimized)return null;const r=this.touchPointer,a=r?ty:ey,o=r?iy:ny,l=e.content.width,c=e.content.height,h=-wt,u=n<o,d=n>l-o,p=s<h+o,g=s>c-o,y=n<a,m=n>l-a,f=s<h+a,T=s>c-a;return p&&u?"nw":p&&d?"ne":g&&u?"sw":g&&d?"se":f?"n":T?"s":y?"w":m?"e":null}pick(e,t){this.setRay(e,t);const n=[];for(const g of this.panels.values())g.visible&&(g.minimized||n.push(g.body),n.push(g.bar));const s=this.ray.intersectObjects(n,!1);if(!s.length)return null;const r=s[0].distance;let a=s[0];for(const g of s)g.distance-r<.001&&g.object.renderOrder>a.object.renderOrder&&(a=g);const o=a.object.userData.panel,l=a.object===o.bar?"bar":"body",c=l==="body"&&a.uv?o.content.surface.contentPoint(a.uv.x,a.uv.y):null,h=l==="bar"&&a.uv?o.controlAt(a.uv.x*o.content.width,(1-a.uv.y)*wt):null,u=l==="bar"&&a.uv&&!h?o.actionAt(a.uv.x*o.content.width,(1-a.uv.y)*wt):null,d=l==="body"&&o.resizable&&!o.minimized&&!!a.uv&&a.uv.x*o.content.width>o.content.width-fi&&(1-a.uv.y)*o.content.height>o.content.height-fi,p=a.uv?this.edgeAt(o,l,a.uv.x*o.content.width,l==="bar"?(1-a.uv.y)*wt-wt:(1-a.uv.y)*o.content.height):null;return{panel:o,part:l,content:c,control:p?null:h,action:p?null:u,handle:d,edge:p,uv:a.uv?{x:a.uv.x,y:a.uv.y}:null}}clientPointForContent(e,t,n){const s=this.panels.get(e);if(!s)return null;const r=s.content.surface,a=s.content.width,o=s.content.height;let l=t/a,c=1-n/o;const h=(g,y)=>r.contentPoint(g,y);for(let g=0;g<12;g++){const y=h(l,c);if(!y){l=.5+(l-.5)*.8,c=.5+(c-.5)*.8;continue}const m=y.x-t,f=y.y-n;if(Math.hypot(m,f)<.05)break;const T=1e-4,E=h(l+T,c),_=h(l,c+T);if(!E||!_)break;const F=(E.x-y.x)/T,R=(_.x-y.x)/T,A=(E.y-y.y)/T,L=(_.y-y.y)/T,w=F*L-R*A;if(Math.abs(w)<1e-9)break;l-=(L*m-R*f)/w,c-=(-A*m+F*f)/w}const u=h(l,c);if(!u||Math.hypot(u.x-t,u.y-n)>1.5)return null;s.group.updateWorldMatrix(!0,!0);const d=s.body.localToWorld(new k((l-.5)*(a/this.pxPerUnit),(c-.5)*(o/this.pxPerUnit),0));d.project(this.camera);const p=this.canvas.getBoundingClientRect();return{x:p.left+(d.x+1)/2*p.width,y:p.top+(1-d.y)/2*p.height}}clientPointForHandle(e){const t=this.panels.get(e);if(!t||!t.resizable)return null;t.group.updateWorldMatrix(!0,!0);const n=this.pxPerUnit,s=t.body.localToWorld(new k((t.content.width/2-fi/2)/n,-(t.content.height/2-fi/2)/n,0)).project(this.camera),r=this.canvas.getBoundingClientRect();return{x:r.left+(s.x+1)/2*r.width,y:r.top+(1-s.y)/2*r.height}}clientPointForAction(e,t){const n=this.panels.get(e),s=n==null?void 0:n.actionRects().find(l=>l.id===t);if(!n||!s)return null;n.group.updateWorldMatrix(!0,!0);const r=this.pxPerUnit,a=n.bar.localToWorld(new k((s.x+s.w/2-n.content.width/2)/r,-(s.y+s.h/2-wt/2)/r,0)).project(this.camera),o=this.canvas.getBoundingClientRect();return{x:o.left+(a.x+1)/2*o.width,y:o.top+(1-a.y)/2*o.height}}clientPointForControl(e,t){const n=this.panels.get(e),s=n==null?void 0:n.controlRect(t);if(!n||!s)return null;n.group.updateWorldMatrix(!0,!0);const r=this.pxPerUnit,a=new k((s.x+s.w/2-n.content.width/2)/r,0,0);a.y=(wt/2-(s.y+s.h/2))/r;const o=n.bar.localToWorld(a).project(this.camera),l=this.canvas.getBoundingClientRect();return{x:l.left+(o.x+1)/2*l.width,y:l.top+(1-o.y)/2*l.height}}clientPointForBar(e){const t=this.panels.get(e);if(!t)return null;t.group.updateWorldMatrix(!0,!0);const n=t.bar.getWorldPosition(new k).project(this.camera),s=this.canvas.getBoundingClientRect();return{x:s.left+(n.x+1)/2*s.width,y:s.top+(1-n.y)/2*s.height}}send(e,t,n,s={}){var o,l;const r=this.contentAt(e,n.clientX,n.clientY),a={kind:t,x:r?r.x:-1,y:r?r.y:-1,hitScale:r?this.hitScaleAt(e,n.clientX,n.clientY):1,clientX:n.clientX,clientY:n.clientY,deltaX:s.deltaX??0,deltaY:s.deltaY??0,detail:t==="click"?n.detail??0:0,shiftKey:!!n.shiftKey};return((l=(o=e.content).pointer)==null?void 0:l.call(o,a))??null}setCursor(e){e!==this.lastCursor&&(this.lastCursor=e,this.o.onCursor?this.o.onCursor(e):this.canvas.style.cursor=e)}setHover(e,t){this.hovered&&this.hovered!==e&&this.send(this.hovered,"leave",t??{clientX:-1,clientY:-1}),this.hovered=e,e||(this.setCursor(""),this.setLens(null))}accepts(e){return!this.passThrough||!this.o.shouldHandle||this.o.shouldHandle(e.target)}onPointerDown(e){var n;if(e.button!==0||!this.accepts(e))return;if(this.touchPointer=e.pointerType==="touch",(n=this.menu)!=null&&n.isOpen){const s=this.pickMenu(e.clientX,e.clientY);if(s){e.preventDefault(),e.stopPropagation(),this.suppressClick=!0,this.menuAct(s);return}this.menu.close(),this.invalidate()}this.passThrough||this.canvas.focus({preventScroll:!0});const t=this.pick(e.clientX,e.clientY);if(!t){this.passThrough&&this.setFocus(null);return}this.passThrough&&(e.stopPropagation(),this.swallowClick=!0),this.controls&&(this.controls.enabled=!1),this.setFocus(t.panel.id),this.suppressClick=!1,t.edge?(this.startResize(t.panel,t.edge),this.setCursor(Wl[t.edge])):t.part==="bar"&&(t.control||t.action)?(this.pressedControl={panel:t.panel,control:t.control,action:t.action},this.setCursor("pointer")):t.part==="bar"?t.panel.movable&&(this.startDrag(t.panel),this.setCursor("grabbing")):(this.pressed=t.panel,this.send(t.panel,"down",e))}onPointerMove(e){var s;if(this.resizing){this.resizeTo(e);return}if(this.dragging){this.dragTo(e);return}if(this.pressed){this.send(this.pressed,"drag",e);return}if(this.pressedControl)return;if(!this.accepts(e)){this.setHover(null,e),this.setHoverBar(null,null),this.setHoverGrip(null);return}if((s=this.menu)!=null&&s.isOpen){const r=this.pickMenu(e.clientX,e.clientY);if(this.menu.setHover(r),r){this.setHover(null,e),this.setHoverBar(null,null),this.setHoverGrip(null),this.setLens(null),this.setCursor("pointer");return}}this.touchPointer=e.pointerType==="touch";const t=this.pick(e.clientX,e.clientY);if(this.setLens(t&&t.part==="body"&&!t.edge?t:null),this.setHoverGrip(t!=null&&t.handle?t.panel:null),this.setHover(t&&t.part==="body"&&!t.edge?t.panel:null,e),this.setHoverBar(t&&t.part==="bar"?t.panel:null,(t==null?void 0:t.control)??null,(t==null?void 0:t.action)??null),!t){this.setCursor("");return}if(t.edge){this.setCursor(Wl[t.edge]);return}if(t.part==="bar"){this.setCursor(t.control||t.action?"pointer":"grab");return}const n=this.send(t.panel,"move",e);n&&this.setCursor(n)}setHoverBar(e,t,n=null){this.hoverBar&&this.hoverBar!==e&&this.hoverBar.setHoverControl(null,null),this.hoverBar=e,e==null||e.setHoverControl(t,n)}setHoverGrip(e){this.hoverGrip&&this.hoverGrip!==e&&this.hoverGrip.setHoverGrip(!1),this.hoverGrip=e,e==null||e.setHoverGrip(!0)}onPointerUp(e){var t,n,s,r;if(this.pressedControl=null,this.resizing){const a=this.resizing;if(this.resizing=null,a.moved){this.suppressClick=!0;const o=a.panel.group.position;(n=(t=this.o).onPanelResized)==null||n.call(t,a.panel.id,{w:a.panel.content.width,h:a.panel.content.height},{x:o.x,y:o.y,z:o.z})}this.setCursor("")}if(this.dragging){this.dragging.moved&&(this.suppressClick=!0);const a=this.dragging.panel;this.dragging=null,this.setCursor(""),(r=(s=this.o).onPanelMoved)==null||r.call(s,a.id,{x:a.group.position.x,y:a.group.position.y,z:a.group.position.z})}this.pressed&&(this.send(this.pressed,"up",e),this.pressed=null),this.controls&&(this.controls.enabled=!0)}onClick(e){var n,s,r,a,o,l;if(!this.accepts(e))return;if(this.passThrough&&this.swallowClick&&(this.swallowClick=!1,e.stopPropagation()),this.suppressClick){this.suppressClick=!1;return}const t=this.pick(e.clientX,e.clientY);t&&this.passThrough&&e.stopPropagation(),t&&t.part==="body"&&this.send(t.panel,"click",e),t&&t.part==="bar"&&(t.control?(s=(n=this.o).onPanelControl)==null||s.call(n,t.panel.id,t.control):t.action?(a=(r=this.o).onPanelAction)==null||a.call(r,t.panel.id,t.action):e.detail>=2&&((l=(o=this.o).onPanelActivate)==null||l.call(o,t.panel.id)))}onWheel(e){if(!this.accepts(e))return;const t=this.pick(e.clientX,e.clientY);!t||t.part!=="body"||(e.preventDefault(),e.stopImmediatePropagation(),this.send(t.panel,"wheel",e,{deltaX:e.deltaX,deltaY:e.deltaY}))}onKey(e){if(this.passThrough){const n=e.target;if(n&&(n.isContentEditable||/^(INPUT|TEXTAREA|SELECT)$/.test(n.tagName)))return}if(this.menu){if(e.key==="Escape"&&this.menu.isOpen){this.menu.close(),this.invalidate();return}if(e.metaKey&&e.shiftKey&&/^[=+\-_]$/.test(e.key)){const n=this.menu.panel??this.hovered;if(n){e.preventDefault(),this.stepBend(n,e.key==="="||e.key==="+"?Ii:-Ii);return}}}const t=this.focusedId?this.panels.get(this.focusedId):null;t!=null&&t.content.key&&(t.content.key(e),t.invalidate())}onContextMenu(e){if(!this.menu)return;if(!this.accepts(e)){this.menu.close(),this.invalidate();return}if(this.dragging||this.resizing)return;const t=this.pick(e.clientX,e.clientY);if(!t){this.openSceneMenu(e);return}e.preventDefault(),e.stopPropagation(),this.setFocus(t.panel.id);const n=t.panel.content.width,s=t.panel.content.height,r=t.part==="body"&&t.uv||t.uv?t.uv.x*n:0,a=t.part==="body"&&t.uv?(1-t.uv.y)*s:0;this.menu.open(t.panel,r,a,t.panel.display),this.invalidate()}openDisplayMenu(e,t=8,n=8){const s=this.panels.get(e);!this.menu||!s||(this.menu.open(s,t,n,s.display),this.invalidate())}setMenuColors(e){var t;(t=this.menu)==null||t.setColors(e),this.invalidate()}setBarColors(e){this.barColors={...this.barColors,...e};for(const t of this.panels.values())t.invalidateBar();this.invalidate()}setBarStyle(e){if(this.barStyle!==e){this.barStyle=e;for(const t of this.panels.values())t.invalidateBar();this.invalidate()}}closeDisplayMenu(){var e;(e=this.menu)!=null&&e.isOpen&&(this.menu.close(),this.invalidate())}get displayMenuPanel(){var e;return((e=this.menu)==null?void 0:e.panel)??null}pickMenu(e,t){var s;if(!((s=this.menu)!=null&&s.isOpen))return null;this.setRay(e,t);const n=this.ray.intersectObject(this.menu.mesh,!1)[0];return n!=null&&n.uv?this.menu.rowAtUV(n.uv.x,n.uv.y):null}clientPointForMenuRow(e){var a;if(!((a=this.menu)!=null&&a.isOpen))return null;const{x:t,y:n}=this.menu.rowCentre(e);this.menu.mesh.updateWorldMatrix(!0,!1);const s=this.menu.mesh.localToWorld(new k((t-Er.width/2)/this.pxPerUnit,(this.menu.height/2-n)/this.pxPerUnit,0)).project(this.camera),r=this.canvas.getBoundingClientRect();return{x:r.left+(s.x+1)/2*r.width,y:r.top+(1-s.y)/2*r.height}}openSceneMenu(e){const t=this.menu;if(typeof this.o.displayMenu=="object"&&this.o.displayMenu.scene===!1){t.isOpen&&(t.close(),this.invalidate());return}const n=[...this.panels.values()].filter(a=>a.visible);if(!n.length){t.isOpen&&(t.close(),this.invalidate());return}this.setRay(e.clientX,e.clientY);const s=n.reduce((a,o)=>a+o.group.position.z,0)/n.length,r=new k;if(!this.ray.ray.intersectPlane(new nn(new k(0,0,1),-s),r)){t.isOpen&&(t.close(),this.invalidate());return}e.preventDefault(),e.stopPropagation(),this.setFocus(null),t.openAll(this.scene,r,this.allDisplay(),()=>this.invalidate()),this.invalidate()}allDisplay(){const e=[...this.panels.values()].filter(t=>t.visible);return{scanlines:e.every(t=>t.display.scanlines),glow:e.every(t=>t.display.glow),magnify:e.every(t=>t.display.magnify),curvature:Math.round(e.reduce((t,n)=>t+n.display.curvature,0)/Math.max(1,e.length))}}menuAct(e){var r,a,o,l;if(e==="cols-all"||e.startsWith("col:")){const c=(a=(r=this.menu)==null?void 0:r.panel)==null?void 0:a.content.columns;if(!c)return;e==="cols-all"?c.restoreAll():c.restore(e.slice(4)),this.menu.refreshColumns(),this.invalidate();return}if((o=this.menu)!=null&&o.all){const c=[...this.panels.values()].filter(u=>u.visible),h=this.allDisplay();for(const u of c)if(e==="curve-"||e==="curve+")this.stepBend(u,e==="curve+"?Ii:-Ii);else{const d=e;this.applyDisplay(u,{[d]:!h[d]})}this.menu.update(this.allDisplay());return}const t=(l=this.menu)==null?void 0:l.panel;if(!t)return;const n=t.display;if(e==="curve-"||e==="curve+"){this.stepBend(t,e==="curve+"?Ii:-Ii);return}const s=e;this.applyDisplay(t,{[s]:!n[s]})}stepBend(e,t){this.applyDisplay(e,{curvature:Math.max(Zg,Math.min(Jg,e.display.curvature+t))})}applyDisplay(e,t){var n,s,r;e.setDisplay(t),((n=this.menu)==null?void 0:n.panel)===e&&this.menu.update(e.display),(r=(s=this.o).onPanelDisplay)==null||r.call(s,e.id,e.display),this.invalidate()}setLens(e){const t=e&&e.uv&&e.panel.display.magnify?e.panel:null;this.lensPanel&&this.lensPanel!==t&&(this.lensPanel.content.surface.setLens(null),this.lensPanel.invalidate()),this.lensPanel=t,t&&e.uv&&(t.content.surface.setLens({x:e.uv.x,y:e.uv.y}),t.invalidate())}startResize(e,t){var p;(p=this.menu)==null||p.close(),e.group.updateWorldMatrix(!0,!0);const n=e.group.getWorldQuaternion(new _n),s=new k(1,0,0).applyQuaternion(n),r=new k(0,1,0).applyQuaternion(n),a=new k(0,0,1).applyQuaternion(n),o=this.pxPerUnit,l=e.body.localToWorld(new k(-e.content.width/o/2,e.content.height/o/2,0)),c=new nn().setFromNormalAndCoplanarPoint(a,l),h=new k;let u=0,d=0;if(this.ray.ray.intersectPlane(c,h)){const g=h.sub(l);u=g.dot(s)*o,d=-g.dot(r)*o}this.resizing={panel:e,edge:t,tl:l,right:s,up:r,plane:c,w0:e.content.width,h0:e.content.height,u0:u,v0:d,moved:!1}}resizeTo(e){const t=this.resizing;this.setRay(e.clientX,e.clientY);const n=new k;if(!this.ray.ray.intersectPlane(t.plane,n))return;const s=this.pxPerUnit,r=n.sub(t.tl),a=r.dot(t.right)*s-t.u0,o=-r.dot(t.up)*s-t.v0,l=t.panel,c=_=>Math.round(Math.min(l.maxSize.w,Math.max(l.minSize.w,_))),h=_=>Math.round(Math.min(l.maxSize.h,Math.max(l.minSize.h,_))),u=t.edge.includes("w"),d=t.edge.includes("e"),p=t.edge.includes("n"),g=t.edge.includes("s"),y=u?c(t.w0-a):d?c(t.w0+a):t.w0,m=p?h(t.h0-o):g?h(t.h0+o):t.h0;if(y===l.content.width&&m===l.content.height)return;const f=u?t.w0-y:0,T=p?t.h0-m:0,E=t.tl.clone().addScaledVector(t.right,f/s).addScaledVector(t.up,-T/s);l.group.position.copy(E).addScaledVector(t.right,y/s/2).addScaledVector(t.up,-m/s/2),l.resize(y,m),t.moved=!0}startDrag(e){var a;(a=this.menu)==null||a.close(),e.group.updateWorldMatrix(!0,!0);const t=new k(0,0,1).applyQuaternion(e.group.quaternion),n=new nn().setFromNormalAndCoplanarPoint(t,e.group.position),s=new k,r=new k;this.ray.ray.intersectPlane(n,s)&&r.copy(e.group.position).sub(s),this.dragging={panel:e,plane:n,offset:r,moved:!1}}dragTo(e){const t=this.dragging;this.setRay(e.clientX,e.clientY);const n=new k;this.ray.ray.intersectPlane(t.plane,n)&&(t.panel.group.position.copy(n.add(t.offset)),t.moved=!0,this.invalidate())}dispose(){var e,t,n;this.disposed=!0,(e=this.cancelFly)==null||e.call(this),cancelAnimationFrame(this.raf),this.resizeObserver.disconnect();for(const s of this.disposers)s();for(const s of[...this.panels.values()])this.removePanel(s.id);(t=this.menu)==null||t.dispose(),(n=this.controls)==null||n.dispose();try{this.renderer.forceContextLoss()}catch{}this.renderer.dispose(),this.canvas.remove()}}const Fi=1600,cy=24,hy=14,Yl=3,da=-60,zc=-1.7,uy=2.6,Bc=459791;function dy(i,e={}){const t=!!e.reduceMotion,n=new di;n.name="tilewise-backdrop",i.add(n),i.fog=new _o(Bc,8,55);const s=new Float32Array(Fi*3),r=new Float32Array(Fi*3),a=new Float32Array(Fi*6),o=[new ze("#ffffff"),new ze("#ff9ee6"),new ze("#ffd7a0"),new ze("#9fe8ff")],l=(R,A)=>{s[R*3]=(Math.random()*2-1)*cy,s[R*3+1]=(Math.random()*2-1)*hy,s[R*3+2]=A?da+Math.random()*(Yl-da):da};for(let R=0;R<Fi;R++){l(R,!0);const A=o[Math.floor(Math.random()*o.length)],L=.45+Math.random()*.55;r[R*3]=A.r*L,r[R*3+1]=A.g*L,r[R*3+2]=A.b*L}const c=new Kt;c.setAttribute("position",new Vt(s,3)),c.setAttribute("color",new Vt(r,3));const h=(()=>{const R=document.createElement("canvas");R.width=R.height=64;const A=R.getContext("2d"),L=A.createRadialGradient(32,32,0,32,32,32);return L.addColorStop(0,"rgba(255,255,255,1)"),L.addColorStop(.3,"rgba(255,255,255,0.9)"),L.addColorStop(.6,"rgba(255,255,255,0.25)"),L.addColorStop(1,"rgba(255,255,255,0)"),A.fillStyle=L,A.fillRect(0,0,64,64),new Ln(R)})(),u=new Lg(c,new Nc({size:.16,map:h,vertexColors:!0,transparent:!0,depthWrite:!1,blending:bs,sizeAttenuation:!0,fog:!1}));u.frustumCulled=!1,n.add(u);const d=new Kt;d.setAttribute("position",new Vt(a,3));const p=new Ic(d,new vo({color:16762096,transparent:!0,opacity:0,depthWrite:!1,blending:bs,fog:!1}));p.frustumCulled=!1,p.visible=!1,n.add(p);const g=(R,A,L,w)=>{const v=new Ug(120,120,L,w),C=v.material;return C.transparent=!0,C.opacity=A,C.depthWrite=!1,v.position.set(0,R,-40),n.add(v),v},y=g(zc,.7,16735435,14036639),m=g(uy,.3,10124287,5980112);let f=0,T=0,E=0,_=0;const F=t?.12:1.1;return{update(R){E+=(_-E)*(1-Math.exp(-R*3)),T*=Math.exp(-R*2.5);const L=(F+T*7+E*38)*R;for(let v=0;v<Fi;v++)s[v*3+2]+=L,s[v*3+2]>Yl&&l(v,!1);c.attributes.position.needsUpdate=!0;const w=E>.03;if(p.visible=w,w){const v=.1+E*3.2;for(let C=0;C<Fi;C++){const X=s[C*3],B=s[C*3+1],j=s[C*3+2];a[C*6]=X,a[C*6+1]=B,a[C*6+2]=j,a[C*6+3]=X,a[C*6+4]=B,a[C*6+5]=j-v}d.attributes.position.needsUpdate=!0,p.material.opacity=Math.min(.9,E)}f=(f+L)%1,y.position.z=-40+f,m.position.z=-40+f},pulse(R=1){t||(T=Math.min(3,T+R))},warp(R){_=R&&!t?1:0},get warping(){return _>0},dispose(){i.remove(n),c.dispose(),d.dispose(),h.dispose(),i.fog=null}}}function $l(i){return i/45*.55}const fy=500,Hc=fy/2,ao=1.6,py=`
  uniform vec2  uMouseUV;    // mouse position in UV space; (-999,-999) = lens off
  uniform float uLensR;      // lens radius in aspect-corrected units (0 = disabled)
  uniform float uLensZoom;   // lens magnification factor (~1.6)
  uniform vec3  uLensTint;   // ring tint (phosphor accent)
  uniform float uAspect;     // canvas W / H — needed to draw a circular lens
`,my=`
  // Pull sample position toward mouse when within lens radius — compresses
  // the sampled region so it displays magnified. Distance is computed in
  // aspect-corrected space (x scaled by W/H) so the lens is circular in
  // pixels regardless of canvas proportions; the inverse aspect scale is
  // applied when reconstructing the sample UV.
  //
  // Magnification is FLAT across the inner ~88% of the lens, then tapers
  // through the outer rim — just enough taper to read as a real glass curl
  // at the edge without becoming a fish-eye orb. The inner-flat percentage
  // (smoothstep first arg) controls how much "magnifier" vs "convex" the
  // lens reads as: smaller number = more orb-like.
  vec2 applyLens(vec2 uv) {
    if (uLensR <= 0.0) return uv;
    vec2  d    = (uv - uMouseUV) * vec2(uAspect, 1.0);
    float dist = length(d);
    if (dist >= uLensR) return uv;
    float t    = dist / uLensR;
    float zoom = mix(uLensZoom, 1.0, smoothstep(0.88, 1.0, t));
    vec2  newD = (d / zoom) * vec2(1.0 / uAspect, 1.0);
    return uMouseUV + newD;
  }
`,gy=`
    // Lens ring — visually masks the magnification seam at the rim.
    if (uLensR > 0.0) {
      vec2  rd       = (vUv - uMouseUV) * vec2(uAspect, 1.0);
      float ringDist = abs(length(rd) - uLensR);
      float ring     = 1.0 - smoothstep(0.002, 0.012, ringDist);
      color.rgb     += uLensTint * ring * 0.32;
    }
`;function yy(){return{uMouseUV:{value:new Oe(-999,-999)},uLensR:{value:0},uLensZoom:{value:ao},uLensTint:{value:new ze(7268263)},uAspect:{value:1}}}const ys={x:-999,y:-999};function _y(i,e,t,n,s){const r=e&&t.x!==-999;i.uniforms.uMouseUV.value.set(t.x,t.y),i.uniforms.uLensR.value=r&&s>0?Hc/s:0,i.uniforms.uAspect.value=s>0?n/s:1}const vy=`
  varying vec2 vUv;
  void main() {
    vUv         = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`,by=`
  varying vec2 vUv;
  void main() {
    vUv         = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,xy=`
  uniform sampler2D uTex;
  uniform float     uStrength;
  uniform float     uScanlines;
  uniform float     uVignette;
  ${py}

  varying vec2 vUv;

  vec2 barrel(vec2 uv) {
    vec2  cc   = uv - 0.5;
    float as   = abs(uStrength);
    float dist = dot(cc, cc) * as;
    vec2  m    = cc + cc * (1.0 + dist) * dist * sign(uStrength);
    if (uStrength < 0.0) {
      float cd = 0.5 * as;
      float cp = 0.5 * (1.0 + cd) * cd;
      m /= (1.0 - 2.0 * cp);
    }
    return vec2(0.5) + m;
  }

  ${my}

  void main() {
    vec2 lensUV = applyLens(vUv);
    vec2 uv     = barrel(lensUV);
    if (uv.x < 0.0 || uv.x > 1.0 || uv.y < 0.0 || uv.y > 1.0) {
      gl_FragColor = vec4(0.0, 0.0, 0.0, 0.0);
      return;
    }
    vec4 color = texture2D(uTex, uv);
    if (uScanlines > 0.5 && mod(gl_FragCoord.y, 2.0) < 1.0) color.rgb *= 0.87;
    if (uVignette > 0.5) {
      vec2  vc   = uv - 0.5;
      float vign = 1.0 - dot(vc, vc) * 0.6;
      color.rgb  *= clamp(vign, 0.0, 1.0);
    }
    ${gy}
    gl_FragColor = color;
  }
`;function wy(i,e,t){const n=i-.5,s=e-.5,r=Math.abs(t),a=(n*n+s*s)*r,o=(1+a)*a*Math.sign(t);let l=n+n*o,c=s+s*o;if(t<0){const h=.5*r,u=.5*(1+h)*h;l/=1-2*u,c/=1-2*u}return{x:.5+l,y:.5+c}}function Sy(i,e,t,n,s,r){if(!n||t.x===ys.x||r<=0)return{x:i,y:e};const a=s/r,o=Hc/r,l=(i-t.x)*a,c=e-t.y,h=Math.hypot(l,c);if(h>=o)return{x:i,y:e};const u=h/o,d=Math.min(Math.max((u-.88)/(1-.88),0),1),p=d*d*(3-2*d),g=ao+(1-ao)*p;return{x:t.x+l/g/a,y:t.y+c/g}}class My{constructor(e){se(this,"canvas");se(this,"material");se(this,"mode");se(this,"dpr",1);se(this,"logicalW",0);se(this,"logicalH",0);se(this,"screenW",0);se(this,"screenH",0);se(this,"texture");se(this,"painter");se(this,"maxDpr");se(this,"look",{curvature:0,scanlines:!0,vignette:!0,magnify:!1});se(this,"mouse",{x:ys.x,y:ys.y});se(this,"anisotropy",1);this.painter=e.paint,this.mode=e.mode??"screen",this.maxDpr=e.maxDpr??2,this.canvas=document.createElement("canvas"),this.texture=this.makeTexture(),this.material=new Nn({uniforms:{uTex:{value:this.texture},uStrength:{value:0},uScanlines:{value:1},uVignette:{value:1},...yy()},vertexShader:this.mode==="world"?by:vy,fragmentShader:xy,transparent:!0,side:this.mode==="world"?gn:Dn})}setAnisotropy(e){this.anisotropy=Math.max(1,e),this.texture.anisotropy=this.anisotropy,this.texture.needsUpdate=!0}makeTexture(){const e=new Ln(this.canvas);return e.magFilter=$t,this.mode==="world"?(e.generateMipmaps=!0,e.minFilter=qn,e.anisotropy=this.anisotropy):e.minFilter=$t,e}resize(e,t,n=window.devicePixelRatio||1){if(!e||!t)return!1;const s=Math.min(n,this.maxDpr),r=Math.round(e*s),a=Math.round(t*s);return this.canvas.width===r&&this.canvas.height===a&&this.dpr===s?!1:(this.dpr=s,this.logicalW=e,this.logicalH=t,this.canvas.width=r,this.canvas.height=a,this.texture.dispose(),this.texture=this.makeTexture(),this.material.uniforms.uTex.value=this.texture,!0)}setLook(e){this.look={...this.look,...e}}setScreenSize(e,t){this.screenW=e,this.screenH=t}setLens(e){this.mouse.x=e?e.x:ys.x,this.mouse.y=e?e.y:ys.y}syncUniforms(){const e=this.material.uniforms;e.uStrength.value=$l(this.look.curvature),e.uScanlines.value=this.look.scanlines?1:0,e.uVignette.value=this.look.vignette?1:0,_y(this.material,this.look.magnify,this.mouse,this.screenW||this.logicalW||this.canvas.width,this.screenH||this.logicalH||this.canvas.height)}paint(e){this.canvas.width&&(this.painter(this.canvas,{dpr:this.dpr,glow:e}),this.texture.needsUpdate=!0)}paintOnly(e){this.canvas.width&&this.painter(this.canvas,{dpr:this.dpr,glow:e})}contentPoint(e,t){const n=Sy(e,t,this.mouse,this.look.magnify,this.screenW||this.logicalW,this.screenH||this.logicalH),s=wy(n.x,n.y,$l(this.look.curvature));return s.x<0||s.x>1||s.y<0||s.y>1?null:{x:s.x*this.logicalW,y:(1-s.y)*this.logicalH}}dispose(){this.texture.dispose(),this.material.dispose()}}function Ey(i,e,t,n={}){return{surface:i,width:e,height:t,...n}}const Ty="aahed aalii aargh abaca abaci aback abaft abaka abamp abase abash abate abbas abbes abbey abbot abeam abele abets abhor abide abler ables abmho abode abohm aboil aboma aboon abort about above abris abuse abuts abuzz abyes abysm abyss acari acerb aceta ached aches achoo acids acidy acing acini ackee acmes acmic acned acnes acock acold acorn acred acres acrid acted actin actor acute acyls adage adapt addax added adder addle adeem adept adieu adios adits adman admen admit admix adobe adobo adopt adore adorn adown adoze adult adunc adust adyta adzes aecia aedes aegis aeons aerie afars affix afire afoot afore afoul afrit after again agama agape agars agate agave agaze agene agent agers agger aggie aggro aghas agile aging agios agism agist aglee aglet agley aglow agmas agone agons agony agora agree agria agues ahead ahold ahull aided aider aides ailed aimed aimer aioli aired airer airns airth airts aisle aitch aiver ajiva ajuga akees akela akene alack alamo aland alane alang alans alant alarm alary alate albas album alcid alder aldol alecs alefs aleph alert alfas algae algal algas algid algin algor algum alias alibi alien alifs align alike aline alist alive aliya alkyd alkyl allay allee alley allod allot allow alloy allyl almah almas almeh almes almud almug aloes aloft aloha aloin alone along aloof aloud alpha altar alter altho altos alula alums alway amahs amain amass amaze amber ambit amble ambos ambry ameba ameer amend amens ament amias amice amici amide amido amids amies amiga amigo amine amino amins amirs amiss amity ammos amnia amnic amoks amole among amort amour ample amply ampul amuck amuse amyls ancon anear anele anent angas angel anger angle angry angst anile anils anima anime animi anion anise ankhs ankle ankus anlas annal annas annex annoy annul anoas anode anole anomy ansae antae antas anted antes antic antis antra antre antsy anvil aorta apace apart apeak apeek apers apery aphid aphis apian aping apish apnea apods aport appal appel apple apply apres apron apses apsis apter aptly aquae aquas araks arbor arced arcus ardeb ardor areae areal areas areca areic arena arete argal argil argle argol argon argot argue argus arhat arias ariel arils arise arles armed armer armet armor aroid aroma arose arpen arras array arris arrow arses arsis arson artal artel artsy arums arval arvos aryls asana ascot ascus asdic ashed ashen ashes aside asked asker askew askoi askos aspen asper aspic aspis assai assay asses asset aster astir asyla ataps ataxy atilt atlas atman atmas atoll atoms atomy atone atony atopy atria atrip attar attic audad audio audit auger aught augur aulic aunts aunty aurae aural aurar auras aurei aures auric auris aurum autos auxin avail avant avast avens avers avert avgas avian avion aviso avoid avows await awake award aware awash awful awing awned awoke awols axels axial axile axils axing axiom axion axite axled axles axman axmen axone axons ayahs ayins azans azide azido azine azlon azoic azole azons azote azoth azure baaed baals babas babel babes babka baboo babul babus bacca backs bacon baddy badge badly baffs baffy bagel baggy bahts bails bairn baith baits baiza baize baked baker bakes balas balds baldy baled baler bales balks balky balls bally balms balmy balsa banal banco bands bandy baned banes bangs banjo banks banns banty barbe barbs barde bards bared barer bares barfs barge baric barks barky barms barmy barns barny baron barre barye basal based baser bases basic basil basin basis basks bassi basso bassy baste basts batch bated bates bathe baths batik baton batts battu batty bauds baulk bawds bawdy bawls bawty bayed bayou bazar bazoo beach beads beady beaks beaky beams beamy beano beans beard bears beast beats beaus beaut beaux bebop becap becks bedel bedew bedim beech beefs beefy beeps beers beery beets befit befog began begat beget begin begot begum begun beige beigy being belay belch belga belie belle bells belly below belts bemas bemix bench bends bendy benes benne benni benny bents beret bergs berme berms berry berth beryl beset besom besot bests betas betel beths beton betta bevel bevor bewig bezel bezil bhang bhoot bhuts biali bialy bibbs bible bices biddy bided bider bides bidet bield biers biffs biffy bifid bight bigly bigot bijou biked biker bikes bikie bilbo biles bilge bilgy bilks bills billy bimah bimas bimbo binal bindi binds bines binge bingo binit bints biome biont biota biped bipod birch birds birks birle birls birrs birse birth bises bisks bison bitch biter bites bitsy bitts bitty bizes blabs black blade blahs blain blame blams bland blank blare blase blast blate blats blawn blaws blaze bleak blear bleat blebs bleed bleep blend blent bless blest blets blimp blimy blind blini blink blips bliss blite blitz bloat blobs block blocs bloke blond blood bloom bloop blots blown blows blowy blubs blued bluer blues bluet bluey bluff blume blunt blurb blurs blurt blush blype board boars boart boast boats bobby bocce bocci boche bocks boded bodes boffo boffs bogan bogey boggy bogie bogle bogus bohea boils boing boite bolar bolas bolds boles bolls bolos bolts bolus bombe bombs bonds boned boner bones boney bongo bongs bonks bonne bonny bonus bonze boobs booby booed boogy books booms boomy boons boors boost booth boots booty booze boozy boral boras borax bored borer bores boric borne boron borts borty bortz bosks bosky bosom boson bossy bosun botas botch botel bothy botts bough boule bound bourg bourn bouse bousy bouts bovid bowed bowel bower bowls bowse boxed boxer boxes boyar boyla boyos bozos brace brach bract brads braes brags braid brail brain brake braky brand brank brans brant brash brass brats brava brave bravi bravo brawl brawn braws braxy brays braza braze bread break bream brede breed brees brens brent breve brews briar bribe brick bride brief brier bries brigs brill brims brine bring brink brins briny brios brisk brits britt broad brock broil broke brome bromo bronc brood brook broom broos brose brosy broth brown brows brugh bruin bruit brume brunt brush brusk brute bubal bubby bucko bucks buddy budge buffi buffo buffs buffy buggy bugle buhls buhrs build built bulbs bulge bulgy bulks bulky bulla bulls bully bumfs bumph bumps bumpy bunch bunco bunds bundt bungs bunko bunks bunns bunny bunts bunya buoys buran buras burbs burds buret burgh burgs burin burke burls burly burns burnt burps burro burrs burry bursa burse burst busby bused buses bushy busks busts busty butch buteo butle butte butts butty butut butyl buxom buyer bwana bylaw byres byrls byssi bytes byway cabal cabby caber cabin cable cabob cacao cacas cache cacti caddy cades cadet cadge cadgy cadis cadre caeca cafes caffs caged cager cages cagey cahow caids cains caird cairn cajon caked cakes cakey calfs calif calix calks calla calls calms calve calyx camas camel cameo cames campi campo camps campy canal candy caned caner canes canid canna canny canoe canon canso canst canto cants canty caped caper capes caphs capon capos caput carat carbo carbs cards cared carer cares caret carex cargo carks carle carls carns carny carob carol carom carpi carps carrs carry carse carte carts carve casas cased cases casks casky caste casts casus catch cater cates catty cauld caulk cauls cause caved caver caves cavie cavil cawed cease cebid cecal cecum cedar ceded ceder cedes cedis ceiba ceils celeb cella celli cello cells celom celts cense cento cents ceorl cepes cerci cered ceres ceria ceric ceros cesta cesti cetes chads chafe chaff chain chair chalk champ chams chang chant chaos chape chaps chapt chard chare chark charm charr chars chart chary chase chasm chats chaws chays cheap cheat check cheek cheep cheer chefs chela chemo chert chess chest cheth chevy chews chewy chiao chias chick chico chics chide chief chiel child chile chili chill chimb chime chimp china chine chink chino chins chips chirk chirm chiro chirp chirr chits chive chivy chock choir choke choky cholo chomp chook chops chord chore chose chott chows chubs chuck chufa chuff chugs chump chums chunk churl churn churr chute chyle chyme cibol cider cigar cilia cimex cinch cines cions circa cires cirri cisco cissy cists cited citer cites civet civic civie civil civvy clach clack clade clads clags claim clamp clams clang clank clans claps clapt claro clary clash clasp class clast clave clavi claws clays clean clear cleat cleek clefs cleft clepe clept clerk clews click cliff clift climb clime cline cling clink clips clipt cloak clock clods clogs clomb clomp clone clonk clons cloot clops close cloth clots cloud clour clout clove clown cloys cloze clubs cluck clued clues clump clung clunk coach coact coala coals coaly coapt coast coati coats cobbs cobby cobia coble cobra cocas cocci cocks cocky cocoa cocos codas codec coded coden coder codes codex codon coeds coffs cogon cohog cohos coifs coign coils coins coirs coked cokes colas colds coled coles colic colin colly colog colon color colts colza comae comal comas combe combo combs comer comes comet comfy comic comix comma commy compo comps compt comte conch condo coned cones coney conga conge congo conic conin conks conky conns conte conto conus cooch cooed cooee cooer cooey coofs cooks cooky cools cooly coomb coons coops coopt coots copal coped copen coper copes copra copse coral corby cords cored corer cores corgi coria corks corky corms corns cornu corny corps corse cosec coses coset cosey cosie costa costs cotan coted cotes cotta couch coude cough could count coupe coups court couth coved coven cover coves covet covey covin cowed cower cowls cowry coxae coxal coxed coxes coyed coyer coyly coypu cozen cozes cozey cozie craal crabs crack craft crags crake cramp crams crane crank crape craps crash crass crate crave crawl craws craze crazy creak cream credo creed creek creel creep creme crepe crept crepy cress crest crews cribs crick cried crier cries crime crimp cripe crisp croak croci crock crocs croft crone crony crook croon crops crore cross croup crowd crown crows croze cruck crude cruds cruel cruet crumb crump cruor crura cruse crush crust crwth crypt cubby cubeb cubed cuber cubes cubic cubit cuddy cuffs cuifs cuing cuish cukes culch culet culex culls cully culms culpa culti cults cumin cunts cupel cupid cuppa cuppy curbs curch curds curdy cured curer cures curet curfs curia curie curio curls curly curns currs curry curse curst curve curvy cusec cushy cusks cusps cusso cutch cuter cutes cutey cutie cutin cutis cutty cutup cyano cyans cycad cycas cycle cyclo cyder cylix cymae cymar cymas cymes cymol cynic cysts cyton czars daces dacha dadas daddy dados daffs daffy dagga dagos dahls daily dairy daisy dales dally daman damar dames damns damps dance dandy dangs danio darbs dared darer dares daric darks darky darns darts dashi dashy dated dater dates datos datto datum daube daubs dauby daunt dauts daven davit dawed dawen dawks dawns dawts dazed dazes deads deair deals dealt deans dears deary deash death deave debar debit debts debug debut debye decaf decal decay decks decor decos decoy decry dedal deeds deedy deems deeps deers deets defat defer defis defog degas degum deice deify deign deils deism deist deity deked dekes dekko delay deled deles delfs delft delis dells delly delta delve demes demit demob demon demos demur denes denim dense dents deoxy depot depth derat deray derby derma derms derry desex desks deter detox deuce devas devel devil devon dewan dewar dewax dewed dexes dexie dhaks dhals dhobi dhole dhoti dhows dhuti dials diary diazo diced dicer dices dicey dicks dicky dicot dicta dicty didie didos didst diene diets dight digit diked diker dikes dikey dildo dills dilly dimer dimes dimly dinar dined diner dines dinge dingo dings dingy dinks dinky dints diode diols dippy dipso direr dirge dirks dirls dirts dirty disci disco discs dishy disks disme ditas ditch dites ditsy ditto ditty ditzy divan divas dived diver dives divot divvy diwan dixit dizen dizzy djinn djins doats dobby dobie dobla dobra docks dodge dodgy dodos doers doest doeth doffs doges dogey doggo doggy dogie dogma doily doing doits dojos dolce dolci doled doles dolls dolly dolma dolor dolts domal domed domes domic donas donee donga dongs donna donne donor donsy donut dooly dooms doomy doors doozy dopas doped doper dopes dopey dorks dorky dorms dormy dorps dorrs dorsa dorty dosed doser doses dotal doted doter dotes dotty doubt douce dough douma doums doura douse doven doves dowdy dowed dowel dower dowie downs downy dowry dowse doxie doyen doyly dozed dozen dozer dozes drabs draff draft drags drail drain drake drama drams drank drape drats drave drawl drawn draws drays dread dream drear dreck dreed drees dregs dreks dress drest dribs dried drier dries drift drill drily drink drips dript drive droit droll drone drool droop drops dropt dross drouk drove drown drubs drugs druid drums drunk drupe druse dryad dryer dryly duads duals ducal ducat duces duchy ducks ducky ducts duddy duded dudes duels duets duffs duits duked dukes dulia dulls dully dulse dumas dumbs dumka dumky dummy dumps dumpy dunam dunce dunch dunes dungs dungy dunks dunts duomi duomo duped duper dupes duple dural duras dured dures durns duroc duros durra durrs durst durum dusks dusky dusts dusty dutch duvet dwarf dweeb dwell dwelt dwine dyads dyers dying dyked dykes dykey dynel dynes eager eagle eagre eared earls early earns earth eased easel eases easts eaten eater eaved eaves ebbed ebbet ebons ebony eched eches echos eclat ecrus edema edged edger edges edict edify edile edits educe educt eerie egads egers egest eggar egged egger egret eider eidos eight eikon eject eking elain eland elans elate elbow elder elect elegy elemi elfin elide elint elite eloin elope elude elute elver elves embar embay embed ember embow emcee emeer emend emery emeus emirs emits emmer emmet emote empty emyde emyds enact enate ended ender endow endue enema enemy enjoy ennui enoki enols enorm enows enrol ensky ensue enter entia entry enure envoi envoy enzym eosin epact epees ephah ephas ephod ephor epics epoch epode epoxy equal equid equip erase erect ergot erica ernes erode erose erred error erses eruct erugo erupt ervil escar escot eskar esker essay esses ester estop etape ether ethic ethos ethyl etnas etude etuis etwee etyma euros evade evens event evert every evict evils evite evoke ewers exact exalt exams excel execs exert exile exine exist exits exons expat expel expos extol extra exude exult exurb eyers eying eyras eyres eyrie eyrir fable faced facer faces facet facia facts faddy faded fader fades fadge fados faena faery faggy fagin fagot fails faint fairs fairy faith faked faker fakes fakey fakir falls false famed fames fancy fanes fanga fangs fanny fanon fanos fanum faqir farad farce farci farcy fards fared farer fares farle farls farms faros farts fasts fatal fated fates fatly fatso fatty fatwa faugh fauld fault fauna fauns fauve favas faves favor favus fawns fawny faxed faxes fayed fazed fazes fears fease feast feats feaze fecal feces fecks feeds feels feeze feign feint feist felid fella fells felly felon felts femes femme femur fence fends fenny feods feoff feral feres feria ferly fermi ferns ferny ferry fesse fetal fetas fetch feted fetes fetid fetor fetus feuar feuds feued fever fewer feyer feyly fezes fiars fiats fiber fibre fices fiche fichu ficin ficus fidge fidos fiefs field fiend fiery fifed fifer fifes fifth fifty fight filar filch filed filer files filet fille fillo fills filly films filmy filos filth filum final finch finds fined finer fines finis finks finny finos fiord fique fired firer fires firms firns firry first firth fiscs fishy fists fitch fitly fiver fives fixed fixer fixes fixit fizzy fjeld fjord flabs flack flags flail flair flake flaky flame flams flamy flank flans flaps flare flash flask flats flaws flawy flaxy flays fleam fleas fleck fleer flees fleet flesh flews fleys flick flics flied flier flies fling flint flips flirt flite flits float flock flocs floes flogs flong flood floor flops flora floss flota flour flout flown flows flubs flued flues fluff fluid fluke fluky flume flump flung flunk fluor flush flute fluty fluyt flyby flyer flyte foals foams foamy focal focus foehn fogey foggy fogie fohns foils foins foist folds folia folio folks folky folly fonds fondu fonts foods fools foots footy foram foray forbs forby force fordo fords fores forge forgo forks forky forme forms forte forth forts forty forum fossa fosse fouls found fount fours fovea fowls foxed foxes foyer frags frail frame franc frank fraps frass frats fraud frays freak freed freer frees fremd frena frere fresh frets friar fried frier fries frigs frill frise frisk frith frits fritt fritz frizz frock froes frogs frond frons front frore frosh frost froth frown frows froze frugs fruit frump fryer fubsy fucks fucus fudge fuels fugal fuggy fugio fugle fugue fugus fujis fulls fully fumed fumer fumes fumet fundi funds fungi fungo funks funky funny furan furls furor furry furze furzy fused fusee fusel fuses fusil fussy fusty futon fuzed fuzee fuzes fuzil fuzzy fyces fykes fytte gabby gable gaddi gadid gadis gaffe gaffs gaged gager gages gaily gains gaits galah galas galax galea gales galls gally galop gamas gamay gamba gambe gambs gamed gamer games gamey gamic gamin gamma gammy gamps gamut ganef ganev gangs ganja ganof gaols gaped gaper gapes gappy garbs garni garth gases gasps gassy gasts gated gates gator gauds gaudy gauge gault gaums gaunt gaurs gauss gauze gauzy gavel gavot gawks gawky gawps gawsy gayal gayer gayly gazar gazed gazer gazes gears gecko gecks geeks geeky geese geest gelds gelee gelid gelts gemma gemmy gemot genes genet genic genie genii genip genoa genom genre genro gents genua genus geode geoid gerah germs germy gesso geste gests getas getup geums ghast ghats ghaut ghazi ghees ghost ghoul ghyll giant gibed giber gibes giddy gifts gigas gighe gigot gigue gilds gills gilly gilts gimel gimme gimps gimpy ginks ginny gipon gipsy girds girls girly girns giron giros girsh girth girts gismo gists given giver gives gizmo glace glade glads glady glair gland glans glare glary glass glaze glazy gleam glean gleba glebe glede gleds gleed gleek glees gleet glens gleys glial glias glide gliff glime glims glint glitz gloam gloat globe globs glogg gloms gloom glops glory gloss glost glout glove glows gloze glued gluer glues gluey glugs glume gluon gluts glyph gnarl gnarr gnars gnash gnats gnawn gnaws gnome goads goals goats goban gobos godet godly goers gofer gogos going golds golem golfs golly gombo gonad gonef goner gongs gonia gonif gonof gonzo goods goody gooey goofs goofy gooks gooky goons goony goops goopy goose goosy goral gored gores gorge gorps gorse gorsy gouge gourd gouts gouty gowan gowds gowks gowns goxes goyim graal grabs grace grade grads graft grail grain grama gramp grams grana grand grans grant grape graph grapy grasp grass grate grave gravy grays graze great grebe greed greek green grees greet grego greys gride grids grief griff grift grigs grill grime grimy grind grins griot gripe grips gript gripy grist grith grits groan groat grogs groin groom grope gross grosz grots group grout grove growl grown grows grubs gruel grues gruff grume grump grunt guaco guano guans guard guars guava gucks gudes guess guest guffs guide guids guild guile guilt guiro guise gulag gular gulch gules gulfs gulfy gulls gully gulps gulpy gumbo gumma gummy gunks gunky gunny guppy gurge gurry gursh gurus gushy gussy gusto gusts gusty gutsy gutta gutty guyed guyot gybed gybes gypsy gyral gyred gyres gyron gyros gyrus gyved gyves haafs haars habit habus hacek hacks hadal haded hades hadji hadst haems haets hafis hafiz hafts hahas haika haiks haiku hails hairs hairy hajes hajis hajji hakes hakim haled haler hales halid hallo halls halma halms halos halts halva halve hamal hames hammy hamza hance hands handy hangs hanks hanky hansa hanse hants haole hapax haply happy hards hardy hared harem hares harks harls harms harps harpy harry harsh harts hasps haste hasty hatch hated hater hates haugh haulm hauls haunt haute haven haver haves havoc hawed hawks hawse hayed hayer hazan hazed hazel hazer hazes heads heady heals heaps heard hears heart heath heats heave heavy hebes hecks heder hedge hedgy heeds heels heeze hefts hefty heigh heils heirs heist helio helix hello hells helms helos helot helps helve hemal hemes hemic hemin hemps hempy hence henna henry hents herbs herby herds heres herls herma herms herns heron heros herry hertz hests heths heuch heugh hewed hewer hexad hexed hexer hexes hexyl hicks hided hider hides highs hight hiked hiker hikes hilar hillo hills hilly hilts hilum hilus hinds hinge hinny hints hippo hippy hired hirer hires hissy hists hitch hived hives hoagy hoard hoars hoary hobby hobos hocks hocus hodad hoers hogan hoggs hoick hoise hoist hoked hokes hokey hokku hokum holds holed holes holey holks holla hollo holly holms holts homed homer homes homey homos honan honda honed honer hones honey hongs honks honky honor hooch hoods hoody hooey hoofs hooka hooks hooky hooly hoops hoots hooty hoped hoper hopes hoppy horah horal horas horde horns horny horse horst horsy hosed hosel hosen hoses hosta hosts hotch hotel hotly hound houri hours house hovel hover howdy howes howff howfs howks howls hoyas hoyle hubby hucks huffs huffy huger hulas hulks hulky hullo hulls human humic humid humor humph humps humpy humus hunch hunks hunky hunts hurds hurls hurly hurry hurst hurts husks husky hussy hutch huzza hydra hydro hyena hying hylas hymen hymns hyoid hyped hyper hypes hypha hypos hyrax hyson iambi iambs ichor icier icily icing icker icons ictic ictus ideal ideas idiom idiot idled idler idles idols idyll idyls igloo iglus ihram ikats ikons ileac ileal ileum ileus iliac iliad ilial ilium iller image imago imams imaum imbed imbue imide imido imids imine imino immix imped impel impis imply inane inapt inarm inbye incog incur incus index indie indol indow indri indue inept inert infer infix infos infra ingle ingot inion inked inker inkle inlay inlet inned inner input inset inter intis intro inure inurn invar iodic iodid iodin ionic iotas irade irate irids iring irked iroko irone irons irony isbas isled isles islet issei issue istle itchy items ither ivied ivies ivory ixias ixora ixtle izars jabot jacal jacks jacky jaded jades jager jaggs jaggy jagra jails jakes jalap jalop jambe jambs jammy janes janty japan japed japer japes jarls jatos jauks jaunt jaups javas jawan jawed jazzy jeans jebel jeeps jeers jefes jehad jehus jells jelly jemmy jenny jerid jerks jerky jerry jesse jests jetes jeton jetty jewed jewel jibbs jibed jiber jibes jiffs jiffy jihad jills jilts jimmy jimpy jingo jinks jinni jinns jisms jived jiver jives jivey jnana jocko jocks joeys johns joins joint joist joked joker jokes jokey joles jolly jolts jolty jones joram jorum jotas jotty joual jouks joule joust jowar jowed jowls jowly joyed jubas jubes judas judge judos jugal jugum juice juicy jujus juked jukes julep jumbo jumps jumpy junco junks junky junta junto jupes jupon jural jurat jurel juror justs jutes jutty kabab kabar kabob kadis kafir kagus kaiak kaifs kails kains kakas kakis kalam kales kalif kalpa kames kamik kanas kanes kanji kaons kapas kaphs kapok kappa kaput karat karma karns karoo karst karts kasha katas kauri kaury kavas kayak kayos kazoo kbars kebab kebar kebob kecks kedge keefs keeks keels keens keeps keets keeve kefir keirs kelep kelim kelly kelps kelpy kemps kempt kenaf kench kendo kenos kepis kerbs kerfs kerne kerns kerry ketch ketol kevel kevil kexes keyed khadi khafs khaki khans khaph khats kheda kheth khets khoum kiang kibbe kibbi kibei kibes kibla kicks kicky kiddo kiddy kiefs kiers kikes kilim kills kilns kilos kilts kilty kinas kinds kines kings kinin kinks kinky kinos kiosk kirks kirns kissy kists kited kiter kites kithe kiths kitty kivas kiwis klong kloof kluge klutz knack knaps knars knaur knave knead kneed kneel knees knell knelt knife knish knits knobs knock knoll knops knosp knots knout known knows knurl knurs koala koans koels kohls koine kolas kolos konks kooks kooky kopek kophs kopje koppa korai korat korun kotos kotow kraal kraft krait kraut kreep krill krona krone kroon krubi kudos kudus kudzu kugel kukri kulak kumys kurta kurus kusso kvass kyack kyaks kyars kyats kylix kyrie kytes kythe laari label labia labor labra laced lacer laces lacey lacks laded laden lader lades ladle laevo lagan lager lahar laich laics laigh laird lairs laith laity laked laker lakes lakhs lalls lamas lambs lamby lamed lamer lames lamia lamps lanai lance lands lanes lanky lapel lapin lapis lapse larch lards lardy laree lares large largo laris larks larky larum larva lased laser lases lasso lasts latch lated laten later latex lathe lathi laths lathy latke latte lauan lauds laugh laura lavas laved laver laves lawed lawns lawny laxer laxly layed layer layup lazar lazed lazes leach leads leady leafs leafy leaks leaky leans leant leaps leapt learn lears leary lease leash least leave leavy leben ledge ledgy leech leeks leers leery leets lefts lefty legal leger leges leggy legit lehrs lehua leman lemma lemon lemur lends lenes lenis lenos lense lento leone leper lepta letch lethe letup leuds levee level lever levin lewis lexes lexis lezzy liana liane liang liard liars libel liber libra libri lichi licht licit licks lidar lidos liege liens liers lieus lieve lifer lifts ligan liger light liked liken liker likes lilac lilts liman limas limba limbi limbo limbs limby limed limen limes limey limit limns limos limpa limps linac lindy lined linen liner lines liney linga lingo lings lingy linin links linky linns linos lints linty linum lions lipid lipin lippy liras lirot lisle lisps lists litai litas liter lithe litho litre lived liven liver lives livid livre llama llano loach loads loafs loams loamy loans loath lobar lobby lobed lobes lobos local lochs locks locos locum locus loden lodes lodge loess lofts lofty logan loges loggy logia logic logoi logos loins lolls lolly loner longe longs looby looed looey loofa loofs looie looks looms loons loony loops loopy loose loots loped loper lopes loppy loral loran lords lores loris lorry losel loser loses lossy lotah lotas lotic lotos lotte lotto lotus lough louie louis loupe loups lours loury louse lousy louts lovat loved lover loves lowed lower lowes lowly lowse loxed loxes loyal luaus lubes luces lucid lucks lucky lucre ludes ludic luffa luffs luged luger luges lulls lulus lumen lumps lumpy lunar lunas lunch lunes lunet lunge lungi lungs lunks lunts lupin lupus lurch lured lurer lures lurid lurks lusts lusty lusus lutea luted lutes luxes lweis lyard lyart lyase lycea lycee lying lymph lynch lyres lyric lysed lyses lysin lysis lyssa lytic lytta maars mabes macaw maced macer maces mache macho machs macks macle macon macro madam madly madre mafia mafic mages magic magma magot magus mahoe maids maile maill mails maims mains mairs maist maize major makar maker makes makos malar males malic malls malms malmy malts malty mamas mamba mambo mamey mamie mamma mammy manas maned manes mange mango mangy mania manic manly manna manor manos manse manta manus maple maqui march marcs mares marge maria marks marls marly marry marse marsh marts marvy maser mashy masks mason massa masse massy masts match mated mater mates matey maths matin matte matts matza matzo mauds mauls maund mauts mauve maven mavie mavin mavis mawed maxes maxim maxis mayan mayas maybe mayed mayor mayos mayst mazed mazer mazes mbira meads meals mealy means meant meany meats meaty mecca medal media medic medii meeds meets meiny melds melee melic mells melon melts memos menad mends mensa mense menta menus meous meows mercy merde merer meres merge merit merks merle merls merry mesas meshy mesic mesne meson messy metal meted meter metes meths metis metre metro mewed mewls mezes mezzo miaou miaow miasm miaul micas miche micks micra micro middy midge midis midst miens miffs miffy miggs might miked mikes mikra milch miler miles milia milks milky mille mills milos milpa milts milty mimed mimeo mimer mimes mimic minae minas mince mincy minds mined miner mines mingy minim minis minke minks minny minor mints minty minus mired mires mirex mirks mirky mirth mirza misdo miser mises misos missy mists misty miter mites mitis mitre mitts mixed mixer mixes mixup mizen moans moats mocha mocks modal model modem modes modus moggy mogul mohel mohur moils moira moire moist mojos mokes molal molar molas molds moldy moles molls molly molto molts momes momma mommy momus monad monas monde mondo money mongo monie monks monos monte month mooch moods moody mooed moola mools moons moony moors moory moose moots moped moper mopes mopey morae moral moras moray morel mores morns moron morph morro morse morts mosey mosks mosso mossy moste mosts motel motes motet motey moths mothy motif motor motte motto motts mouch moues mould moult mound mount mourn mouse mousy mouth moved mover moves movie mowed mower moxas moxie mozos mucid mucin mucks mucky mucor mucro mucus muddy mudra muffs mufti muggs muggy muhly mujik mulch mulct muled mules muley mulla mulls mumms mummy mumps mumus munch mungo munis muons mural muras mured mures murex murid murks murky murra murre murrs murry musca mused muser muses mushy music musks musky mussy musth musts musty mutch muted muter mutes muton mutts muzzy mynah mynas myoid myoma myope myopy myrrh mysid myths mythy naans nabes nabis nabob nacho nacre nadas nadir naevi naggy naiad naifs nails naira naive naked naled named namer names nanas nance nancy nanny napes nappe nappy narco narcs nards nares naric naris narks narky nasal nasty natal natch nates natty naval navar navel naves navvy nawab nazis neaps nears neath neats necks needs needy neems neeps negus neifs neigh neist nelly nemas neons nerds nerdy nerol nerts nertz nerve nervy nests netop netts netty neuks neume neums never neves nevus newel newer newie newly newsy newts nexus ngwee nicad nicer niche nicks nicol nidal nided nides nidus niece nieve nifty nighs night nihil nills nimbi nines ninja ninny ninon ninth nipas nippy nisei nisus niter nites nitid niton nitre nitro nitty nival nixed nixes nixie nizam nobby noble nobly nocks nodal noddy nodes nodus noels noggs nohow noils noily noirs noise noisy nolos nomad nomas nomen nomes nomoi nomos nonas nonce nones nonet nonyl nooks nooky noons noose nopal noria noris norms north nosed noses nosey notal notch noted noter notes notum nouns novae novas novel noway nowts nubby nubia nucha nuder nudes nudge nudie nudzh nuked nukes nulls numbs numen nurds nurls nurse nutsy nutty nyala nylon nymph oaken oakum oared oases oasis oasts oaten oater oaths oaves obeah obeli obese obeys obias obits objet oboes obole oboli obols occur ocean ocher ochre ochry ocker ocrea octad octal octan octet octyl oculi odder oddly odeon odeum odist odium odors odour odyle odyls ofays offal offed offer often ofter ogams ogees ogham ogive ogled ogler ogles ogres ohias ohing ohmic oidia oiled oiler oinks okapi okays okehs okras olden older oldie oleic olein oleos oleum olios olive ollas ology omasa omber ombre omega omens omers omits onery onion onium onset ontic oohed oomph oorie ootid oozed oozes opahs opals opens opera opine oping opium opsin opted optic orach orals orang orate orbed orbit orcas orcin order ordos oread organ orgic oribi oriel orles orlop ormer ornis orpin orris ortho orzos osier osmic osmol ossia ostia other ottar otter ottos ought ounce ouphe ouphs ourie ousel ousts outby outdo outed outer outgo outre ouzel ouzos ovals ovary ovate ovens overs overt ovine ovoid ovoli ovolo ovule owing owlet owned owner owsen oxbow oxeye oxide oxids oxime oxims oxlip oxter oyers ozone pacas paced pacer paces pacha packs pacts paddy padis padle padre padri paean paeon pagan paged pager pages pagod paiks pails pains paint pairs paisa paise palea paled paler pales palet palls pally palms palmy palpi palps palsy pampa panda pandy paned panel panes panga pangs panic panne pansy panto pants panty papal papas papaw paper pappi pappy paras parch pardi pards pardy pared pareo parer pares pareu parge pargo paris parka parks parle parol parrs parry parse parts party parve parvo paseo pases pasha passe pasta paste pasts pasty patch pated paten pater pates paths patin patio patly patsy patty pause pavan paved paver paves pavid pavin pavis pawed pawer pawky pawls pawns paxes payed payee payer payor peace peach peage peags peaks peaky peals peans pearl pears peart pease peats peaty peavy pecan pechs pecks pecky pedal pedes pedro peeks peels peens peeps peers peery peeve peins peise pekan pekes pekin pekoe peles pelfs pelon pelts penal pence pends penes pengo penis penna penne penni penny peons peony pepla pepos peppy perch perdu perdy perea peril peris perks perky perms perry perse pesky pesos pesto pests pesty petal peter petit petti petto petty pewee pewit phage phase phial phlox phone phono phons phony photo phots phpht phuts phyla phyle piano pians pibal pical picas picks picky picot picul piece piers pieta piety piggy pigmy piing pikas piked piker pikes pikis pilaf pilar pilau pilaw pilea piled pilei piles pilis pills pilot pilus pimas pimps pinas pinch pined pines piney pingo pings pinko pinks pinky pinna pinny pinon pinot pinta pinto pints pinup pions pious pipal piped piper pipes pipet pipit pique pirns pirog pisco pisos piste pitas pitch piths pithy piton pivot pixel pixes pixie pizza place plack plage plaid plain plait plane plank plans plant plash plasm plate plats platy playa plays plaza plead pleas pleat plebe plebs plena plews plica plied plier plies plink plods plonk plops plots plotz plows ploys pluck plugs plumb plume plump plums plumy plunk plush plyer poach pocks pocky podgy podia poems poesy poets pogey poilu poind point poise poked poker pokes pokey polar poled poler poles polio polis polka polls polos polyp polys pomes pommy pomps ponce ponds pones pongs pooch poods poofs poofy poohs pools poons poops poori poove popes poppa poppy popsy porch pored pores porgy porks porky porno porns porny ports posed poser poses posit posse posts potsy potto potty pouch pouff poufs poult pound pours pouts pouty power poxed poxes poyou praam prahu prams prang prank praos prase prate prats praus prawn prays preed preen prees preps presa prese press prest prexy preys price prick pricy pride pried prier pries prigs prill prima prime primi primo primp prims prink print prion prior prise prism priss privy prize proas probe prods proem profs progs prole promo proms prone prong proof props prose proso pross prost prosy proud prove prowl prows proxy prude prune pruta pryer psalm pseud pshaw psoae psoai psoas psych pubes pubic pubis puces pucka pucks pudgy pudic puffs puffy puggy pujah pujas puked pukes pukka puled puler pules pulik pulis pulls pulps pulpy pulse pumas pumps punas punch pungs punka punks punky punny punto punts punty pupae pupal pupas pupil puppy purda puree purer purge purin puris purls purrs purse pursy puses pushy pussy puton putti putto putts putty pygmy pyins pylon pyoid pyran pyres pyric pyxes pyxie pyxis qaids qanat qophs quack quads quaff quags quail quais quake quaky quale qualm quant quare quark quart quash quasi quass quate quays quean queen queer quell quern query quest queue queys quick quids quiet quiff quill quilt quins quint quips quipu quire quirk quirt quite quits quods quoin quoit quota quote quoth qursh rabat rabbi rabic rabid raced racer races racks racon radar radii radio radix radon raffs rafts ragas raged ragee rages raggy ragis raias raids rails rains rainy raise rajah rajas rajes raked rakee raker rakes rakis rales rally ralph ramee ramet ramie rammy ramps ramus rance ranch rands randy ranee range rangy ranid ranis ranks rants raped raper rapes raphe rapid rared rarer rares rased raser rases rasps raspy ratal ratan ratch rated ratel rater rates rathe ratio ratos ratty raved ravel raven raver raves ravin rawer rawin rawly raxed raxes rayah rayas rayed rayon razed razee razer razes razor reach react readd reads ready realm reals reams reaps rearm rears reata reave rebar rebbe rebec rebel rebid rebop rebus rebut rebuy recap recce recks recon recta recti recto recur recut redan redds reded redes redia redid redip redly redon redos redox redry redub redux redye reeds reedy reefs reefy reeks reeky reels reest reeve refed refel refer refit refix refly refry regal reges regma regna rehab rehem reifs reify reign reink reins reive rekey relax relay relet relic relit reman remap remet remex remit remix renal rends renew renig renin rente rents reoil repay repeg repel repin reply repos repot repps repro reran rerig rerun resaw resay resee reset resew resid resin resod resow rests retag retax retch retem retia retie retro retry reuse revel revet revue rewan rewax rewed rewet rewin rewon rexes rheas rheum rhino rhomb rhumb rhyme rhyta rials riant riata ribby ribes riced ricer rices ricin ricks rider rides ridge ridgy riels rifer riffs rifle rifts right rigid rigor riled riles riley rille rills rimed rimer rimes rinds rings rinks rinse rioja riots riped ripen riper ripes risen riser rises rishi risks risky risus rites ritzy rival rived riven river rives rivet riyal roach roads roams roans roars roast robed robes robin roble robot rocks rocky rodeo roger rogue roils roily roles rolfs rolls roman romeo romps rondo roods roofs rooks rooky rooms roomy roose roost roots rooty roped roper ropes ropey roque rosed roses roset rosin rotas rotch rotes rotis rotls rotor rotos rotte rouen roues rouge rough round roups roupy rouse roust route routh routs roved roven rover roves rowan rowdy rowed rowel rowen rower rowth royal ruana rubes ruble rubus ruche rucks rudds ruddy ruder ruers ruffe ruffs rugae rugal rugby ruing ruins ruled ruler rules rumba rumen rummy rumor rumps runes rungs runic runny runts runty rupee rural ruses rushy rusks rusts rusty ruths rutin rutty ryked rykes rynds ryots sabed saber sabes sabin sabir sable sabot sabra sabre sacks sacra sades sadhe sadhu sadis sadly safer safes sagas sager sages saggy sagos sagum sahib saice saids saiga sails sains saint saith sajou saker sakes sakis salad salal salep sales salic sally salmi salol salon salpa salps salsa salts salty salve salvo samba sambo samek samps sands sandy saned saner sanes sanga sangh santo sapid sapor sappy saran sards saree sarge sarin saris sarks sarky sarod saros sasin sassy satay sated satem sates satin satis satyr sauce sauch saucy saugh sauls sault sauna saury saute saved saver saves savin savor savoy savvy sawed sawer saxes sayer sayid sayst scabs scads scags scald scale scall scalp scaly scamp scams scans scant scape scare scarf scarp scars scart scary scats scatt scaup scaur scena scend scene scent schav schmo schul schwa scion scoff scold scone scoop scoot scope scops score scorn scots scour scout scowl scows scrag scram scrap scree screw scrim scrip scrod scrub scrum scuba scudi scudo scuds scuff sculk scull sculp scums scups scurf scuta scute scuts seals seams seamy sears seats sebum secco sects sedan seder sedge sedgy sedum seeds seedy seeks seels seely seems seeps seepy seers segni segno segos segue seifs seine seise seism seize selah selfs selle sells selva semen semes semis sends sengi senna senor sensa sense sente senti sepal sepia sepic sepoy septa septs serac serai seral sered serer seres serfs serge serif serin serow serry serum serve servo setae setal seton setts setup seven sever sewan sewar sewed sewer sexed sexes sexto sexts shack shade shads shady shaft shags shahs shake shako shaky shale shall shalt shaly shame shams shank shape shard share shark sharn sharp shaul shave shawl shawm shawn shaws shays sheaf sheal shear sheas sheds sheen sheep sheer sheet sheik shelf shell shend shent sheol sherd shewn shews shied shiel shier shies shift shill shily shims shine shins shiny ships shire shirk shirr shirt shist shits shiva shive shivs shlep shoal shoat shock shoed shoer shoes shogs shoji shone shook shool shoon shoos shoot shops shore shorl shorn short shote shots shott shout shove shown shows showy shoyu shred shrew shris shrub shrug shtik shuck shuln shuls shuns shunt shush shute shuts shyer shyly sials sibbs sibyl sices sicko sicks sided sides sidle siege sieur sieve sifts sighs sight sigil sigma signs siker sikes silds silex silks silky sills silly silos silts silty silva simar simas simps since sines sinew singe sings sinhs sinks sinus siped sipes sired siree siren sires sirra sirup sisal sises sissy sitar sited sites situp situs siver sixes sixmo sixte sixth sixty sizar sized sizer sizes skags skald skate skats skean skeed skeen skees skeet skegs skein skelm skelp skene skeps skews skids skied skier skies skiey skiff skill skimo skimp skims skink skins skint skips skirl skirr skirt skite skits skive skoal skosh skuas skulk skull skunk skyed skyey slabs slack slags slain slake slams slang slank slant slaps slash slate slats slaty slave slaws slays sleds sleek sleep sleet slept slews slice slick slide slier slily slime slims slimy sling slink slipe slips slipt slits slobs sloes slogs sloid slojd sloop slope slops slosh sloth slots slows sloyd slubs slued slues sluff slugs slump slums slung slunk slurb slurp slurs slush sluts slyer slyly slype smack small smalt smarm smart smash smaze smear smeek smell smelt smerk smews smile smirk smite smith smock smogs smoke smoky smolt smote smuts snack snafu snags snail snake snaky snaps snare snark snarl snash snath snaws sneak sneap sneck sneds sneer snell snibs snick snide sniff snipe snips snits snobs snogs snood snook snool snoop snoot snore snort snots snout snows snowy snubs snuck snuff snugs snyes soaks soaps soapy soars soave sober socko socks socle sodas soddy sodic sodom sofar sofas softa softs softy soggy soils sojas sokes sokol solan solar soldi soldo soled solei soles solid solon solos solum solus solve somas sonar sonde sones songs sonic sonly sonny sonsy sooey sooks sooth soots sooty sophs sophy sopor soppy soras sorbs sords sorel sorer sores sorgo sorns sorry sorts sorus soths sotol sough souks souls sound soups soupy sours souse south sowar sowed sower soyas soyuz sozin space spacy spade spado spaed spaes spahi spail spait spake spale spall spang spank spans spare spark spars spasm spate spats spawn spays speak spean spear speck specs speed speel speer speil speir spell spelt spend spent sperm spews spica spice spick spics spicy spied spiel spier spies spiff spike spiks spiky spile spill spilt spine spins spiny spire spirt spiry spite spits spitz spivs splat splay split spode spoil spoke spoof spook spool spoon spoor spore sport spots spout sprag sprat spray spree sprig sprit sprue sprug spuds spued spues spume spumy spunk spurn spurs spurt sputa squab squad squat squaw squeg squib squid stabs stack stade staff stage stags stagy staid staig stain stair stake stale stalk stall stamp stand stane stang stank staph stare stark stars start stash state stats stave stays stead steak steal steam steed steek steel steep steer stein stela stele stems steno steps stere stern stets stews stich stick stied sties stiff stile still stilt stime stimy sting stink stint stipe stirk stirp stirs stoae stoai stoas stoat stobs stock stogy stoic stoke stole stoma stomp stone stony stood stook stool stoop stope stops stopt store stork storm story stoss stoup stour stout stove stowp stows strap straw stray strep strew stria strip strop strow stroy strum strut stubs stuck studs study stuff stull stump stums stung stunk stuns stunt stupa stupe sturt styed styes style styli stymy suave subah subas suber sucks sucre sudds sudor sudsy suede suers suets suety sugar sughs suing suint suite suits sulci sulfa sulfo sulks sulky sully sulus sumac summa sumos sumps sunna sunns sunny sunup super supes supra surah sural suras surds surer surfs surfy surge surgy surly surra sushi sutra sutta swabs swage swags swail swain swale swami swamp swamy swang swank swans swaps sward sware swarf swarm swart swash swath swats sways swear sweat swede sweep sweer sweet swell swept swift swigs swill swims swine swing swink swipe swirl swish swiss swith swive swobs swoon swoop swops sword swore sworn swots swoun swung sycee syces sykes sylis sylph sylva synch syncs synod synth syphs syren syrup sysop tabby taber tabes tabid tabla table taboo tabor tabun tabus taces tacet tache tachs tacit tacks tacky tacos tacts taels taffy tafia tahrs taiga tails tains taint tajes taken taker takes takin talar talas talcs taler tales talks talky tally talon taluk talus tamal tamed tamer tames tamis tammy tamps tango tangs tangy tanka tanks tansy tanto tapas taped taper tapes tapir tapis tardo tardy tared tares targe tarns taroc tarok taros tarot tarps tarre tarry tarsi tarts tarty tasks tasse taste tasty tatar tater tates tatty taunt taupe tauts tawed tawer tawie tawny tawse taxed taxer taxes taxis taxon taxus tazza tazze teach teaks teals teams tears teary tease teats techy tecta teddy teels teems teens teeny teeth teffs tegua teiid teind telae teles telex telia telic tells telly teloi telos tempi tempo temps tempt tench tends tenet tenia tenon tenor tense tenth tents tenty tepal tepas tepee tepid tepoy terai terce terga terms terne terns terra terry terse tesla testa tests testy teths tetra teuch teugh tewed texas texts thack thane thank tharm thaws thebe theca theft thegn thein their theme thens there therm these theta thews thewy thick thief thigh thill thine thing think thins thiol third thirl thole thong thorn thoro thorp those thous thraw three threw thrip throb throe throw thrum thuds thugs thuja thumb thump thunk thurl thuya thyme thymi thymy tiara tibia tical ticks tidal tided tides tiers tiffs tiger tight tigon tikes tikis tilak tilde tiled tiler tiles tills tilth tilts timed timer times timid tinct tinea tined tines tinge tings tinny tints tipis tippy tipsy tired tires tirls tiros titan titer tithe titis title titre titty tizzy toads toady toast today toddy toffs toffy tofts tofus togae togas togue toile toils toits tokay toked token toker tokes tolan tolas toled toles tolls tolus tolyl toman tombs tomes tommy tonal tondi tondo toned toner tones toney tonga tongs tonic tonne tonus tools toons tooth toots topaz toped topee toper topes tophe tophi tophs topic topis topoi topos toque torah toras torch torcs tores toric torii toros torot torse torsi torsk torso torte torts torus total toted totem toter totes touch tough tours touse touts towed towel tower towie towns towny toxic toxin toyed toyer toyon toyos trace track tract trade tragi traik trail train trait tramp trams trank tranq trans traps trapt trash trass trave trawl trays tread treat treed treen trees treks trend tress trets trews treys triac triad trial tribe trice trick tried trier tries trigo trigs trike trill trims trine triol trios tripe trips trite troak trock trode trois troke troll tromp trona trone troop trooz trope troth trots trout trove trows troys truce truck trued truer trues trugs trull truly trump trunk truss trust truth tryma tryst tsade tsadi tsars tsked tsuba tubae tubal tubas tubby tubed tuber tubes tucks tufas tuffs tufts tufty tules tulip tulle tumid tummy tumor tumps tunas tuned tuner tunes tungs tunic tunny tupik tuque turbo turds turfs turfy turks turns turps tushy tusks tutee tutor tutti tutty tutus tuxes tuyer twaes twain twang twats tweak tweed tween tweet twerp twice twier twigs twill twine twins twiny twirl twirp twist twits twixt twyer tyees tyers tying tykes tyned tynes typal typed types typey typic typos typps tyred tyres tyros tythe tzars udder uhlan ukase ulama ulans ulcer ulema ulnad ulnae ulnar ulnas ulpan ultra ulvas umbel umber umbos umbra umiac umiak umiaq umped unais unapt unarm unary unaus unban unbar unbid unbox uncap uncia uncle uncos uncoy uncus uncut undee under undid undue unfed unfit unfix ungot unhat unhip unify union unite units unity unlay unled unlet unlit unman unmet unmew unmix unpeg unpen unpin unrig unrip unsay unset unsew unsex untie until unwed unwit unwon unzip upbow upbye updos updry upend uplit upped upper upset uraei urare urari urase urate urban urbia ureal ureas uredo ureic urged urger urges urial urine ursae usage users usher using usnea usque usual usurp usury uteri utile utter uveal uveas uvula vacua vagal vague vagus vails vairs vakil vales valet valid valor valse value valve vamps vanda vaned vanes vangs vapid vapor varas varia varix varna varus varve vasal vases vasts vasty vatic vatus vault vaunt veals vealy veena veeps veers veery vegan vegie veils veins veiny velar velds veldt velum venae venal vends venge venin venom vents venue verbs verge verse verso verst verts vertu verve vesta vests vetch vexed vexer vexes vexil vials viand vibes vicar viced vices vichy video viers views viewy vigas vigil vigor viler villa villi vills vimen vinal vinas vinca vined vines vinic vinos vinyl viola viols viper viral vireo vires virga virid virls virtu virus visas vised vises visit visor vista vitae vital vitta vivas vivid vixen vizir vizor vocal voces vodka vodun vogie vogue voice voids voila voile volar voled voles volta volte volti volts volva vomer vomit voted voter votes vouch vowed vowel vower vroom vrouw vrows vuggs vuggy vughs vulgo vulva vying wacke wacko wacks wacky waddy waded wader wades wadis wafer waffs wafts waged wager wages wagon wahoo waifs wails wains wairs waist waits waive waked waken waker wakes waled waler wales walks walla walls wally waltz wames wamus wands waned wanes waney wanly wants wards wared wares warks warms warns warps warts warty washy wasps waspy waste wasts watap watch water watts waugh wauks wauls waved waver waves wavey wawls waxed waxen waxer waxes weald weals weans wears weary weave webby weber wecht wedel wedge wedgy weeds weedy weeks weens weeny weeps weepy weest weets wefts weigh weird weirs wekas welch welds wells welly welsh welts wench wends wenny wests wetly whack whale whamo whams whang whaps wharf whats whaup wheal wheat wheel wheen wheep whelk whelm whelp whens where whets whews wheys which whids whiff whigs while whims whine whins whiny whips whipt whirl whirr whirs whish whisk whist white whits whity whizz whole whomp whoof whoop whops whore whorl whort whose whoso whump wicks widdy widen wider wides widow width wield wifed wifes wifty wigan wiggy wight wilco wilds wiled wiles wills willy wilts wimps wimpy wince winch winds windy wined wines winey wings wingy winks winos winze wiped wiper wipes wired wirer wires wirra wised wiser wises wisha wisps wispy wists witan witch wited wites withe withy witty wived wiver wives wizen wizes woads woald wodge woful woken wolds wolfs woman wombs womby women wonks wonky wonts woods woody wooed wooer woofs wools wooly woops woosh woozy words wordy works world worms wormy worry worse worst worth worts would wound woven wowed wrack wrang wraps wrapt wrath wreak wreck wrens wrest wrick wried wrier wries wring wrist write writs wrong wrote wroth wrung wryer wryly wurst wussy wyled wyles wynds wynns wyted wytes xebec xenia xenic xenon xeric xerox xerus xylan xylem xylol xylyl xysti xysts yacht yacks yaffs yager yagis yahoo yaird yamen yamun yangs yanks yapok yapon yards yarer yarns yauds yauld yaups yawed yawls yawns yawps yeans yearn years yeast yecch yechs yechy yeggs yelks yells yelps yenta yente yerba yerks yeses yetis yetts yeuks yeuky yield yikes yills yince yipes yirds yirrs yirth ylems yobbo yocks yodel yodhs yodle yogas yogee yoghs yogic yogin yogis yoked yokel yokes yolks yolky yomim yonic yonis yores young yourn yours youse youth yowed yowes yowie yowls yuans yucas yucca yucch yucks yucky yugas yulan yules yummy yupon yurta yurts zaire zamia zanza zappy zarfs zaxes zayin zazen zeals zebec zebra zebus zeins zerks zeros zests zesty zetas zibet zilch zills zincs zincy zineb zings zingy zinky zippy ziram zitis zizit zlote zloty zoeae zoeal zoeas zombi zonal zoned zoner zones zonks zooid zooks zooms zoons zooty zoril zoris zowie zymes",Ay="about above actor adapt admit adopt adult after again agent agree ahead alarm album alert alike alive allow alone along alter amaze among anger angle angry ankle apart apple apply arena argue arise armor array arrow aside asset avoid awake award aware badly baker basic basin basis beach beard beast begin being belly below bench berry birth black blade blame blank blast blaze bleed blend bless blind block blood bloom board boast bonus books boost booth bound brain brake brand brave bread break breed brick bride brief bring broad brown brush build built bunch burst buyer cabin cable cakes candy cares carry carve cases catch cause cents chain chair chalk charm chart chase cheap cheat check cheek cheer chess chest chief child chill choir chunk civil claim class clean clear clerk click cliff climb clock close cloth cloud coach coast coins color cooks couch could count court cover crack craft crane crash crazy cream crime crisp cross crowd crown crush curve cycle daily dance dealt death debut delay depth devil diary dirty doors doubt dozen draft drain drama drank dream dress dried drift drill drink drive drown eagle early earth eight elbow elder elect empty enemy enjoy enter entry equal error essay event every exact exist extra faces facts faint fairy faith false fancy farms fault feast fence fever fiber field fifth fifty fight final fires first flags flame flash fleet flesh float flock flood floor flour fluid focus force forth forty forum found frame fraud fresh front frost fruit funny games ghost giant gifts girls given glass globe glory goals grace grade grain grand grant grape graph grasp grass grave great green greet grief grill grind gross group grown guard guess guest guide habit hands happy harsh heart heavy hedge hence honey honor horse hotel hours house human humor hurry ideal ideas image imply index inner input irony issue ivory jelly joint judge juice juicy kings knife knock known label labor lakes lamps lands large laser later laugh layer learn lease least leave legal lemon level light limit linen lines lists liver local logic loose lover lower loyal lucky lunch magic major maker march match maybe mayor meant medal media melon mercy merit metal meter might minor minus mixed model money month moons moral motor mount mouse mouth movie music naive names nerve never newly night noble noise north notes novel nurse ocean offer often olive onion opera orbit order other ought outer owner paint panel panic paper party pasta patch paths pause peace pearl pears phase phone photo piano piece pilot pitch pizza place plain plane plans plant plate plays plaza point polar pools pound power press price pride prime print prior prize proof proud prove pulse punch pupil queen quest quick quiet quite quote radar radio rains raise rally ranch range rapid ratio reach react ready realm rebel refer relax reply rider ridge rifle right rigid rings rival river roads roast robot rocky rooms rough round route royal rules rural salad sauce scale scare scene scope score scout screw seats sense serve seven shade shake shall shape share sharp sheep sheet shelf shell shift shine ships shirt shock shoot shops shore short shout sight signs silly since sixth sixty skill skirt sleep slice slide small smart smell smile smoke snake solar solid solve songs sorry sound south space spare speak speed spell spend spice spike spine spite split spoke sport squad stack staff stage stair stake stamp stand stare stars start state steak steam steel steep steer stick stiff still stock stone stood stops store storm story stove strap straw strip stuck study stuff style sugar suite sunny super sweat sweet swept swift swing sword table tales taste teach teams tenth tests thank their theme there these thick thief thing think third those three threw throw thumb tiger tight timer times tired title toast today token tooth topic torch total touch tough tower trace track trade trail train trait treat trees trend trial tribe trick tried tries troop truck truly trunk trust truth tulip twice twist uncle under union unite unity until upper upset urban usage usual valid value vapor vault venue verse video vigor virus visit vital vivid vocal voice voter wagon waist walls waste watch water weigh weird whale wheat wheel where which while white whole whose width wings woman words works world worry worse worst worth would wound write wrong yacht years young youth zebra",Ry={about:"Approximately, or concerning",above:"Higher than; overhead",actor:"Performs on stage or screen",adapt:"Adjust to new conditions",admit:"Confess; let in",adopt:"Take in as your own child or pet",adult:"Grown-up person",after:"Following; later than",again:"One more time",agent:"Spy, or someone who acts for you",agree:"Say yes; see eye to eye",ahead:"In front; forward",alarm:"Wakes you with a buzz",album:"Collection of songs or photos",alert:"Wide awake and watchful",alike:"Similar; just the same",alive:"Living; not dead",allow:"Let; permit",alone:"By yourself",along:"Together with; forward",alter:"Change a little",amaze:"Fill with wonder",among:"In the middle of a group",anger:"Rage; being very mad",angle:"Corner shape, like 90 degrees",angry:"Very mad",ankle:"Joint between foot and leg",apart:"Separated; in pieces",apple:"Fruit that keeps the doctor away",apply:"Put on, or ask for a job",arena:"Big stadium for sports",argue:"Quarrel; disagree loudly",arise:"Get up; come about",armor:"Knight's metal protection",array:"Neat display or arrangement",arrow:"Shot from a bow",aside:"To one side",asset:"Something valuable you own",avoid:"Steer clear of",awake:"Not asleep",award:"Prize or trophy",aware:"Knowing about something",badly:"In a poor way",baker:"Makes bread and pastries",basic:"Simple; at the foundation",basin:"Wide bowl for washing",basis:"Foundation or main reason",beach:"Sandy shore by the sea",beard:"Hair on a man's chin",beast:"Wild animal; a brute",begin:"Start",being:"Living creature; existing",belly:"Tummy",below:"Under; beneath",bench:"Park seat for several people",berry:"Small fruit, like a blue one",birth:"Coming into the world",black:"Color of coal",blade:"Sharp edge of a knife",blame:"Say someone is at fault",blank:"Empty, with nothing written",blast:"Big explosion",blaze:"Large, bright fire",bleed:"Lose red fluid from a cut",blend:"Mix together smoothly",bless:"Grant holy favor to",blind:"Unable to see",block:"Chunk, like a toy cube",blood:"Red fluid in your veins",bloom:"Flower opening up",board:"Flat plank, or get on a train",boast:"Brag",bonus:"Extra reward",books:"Things you read, more than one",boost:"Give a lift or a push up",booth:"Small stall or phone cubicle",bound:"Tied up; headed for",brain:"Thinking organ in your head",brake:"Car part that makes it stop",brand:"Company's name on a product",brave:"Not afraid",bread:"Sliced loaf for toast",break:"Snap in two; rest time",breed:"Kind of dog; to raise young",brick:"Red block used in walls",bride:"Woman at her wedding",brief:"Short",bring:"Carry here",broad:"Wide",brown:"Color of chocolate",brush:"Used for hair or painting",build:"Construct",built:"Constructed, past tense",bunch:"Cluster, like grapes",burst:"Pop open suddenly",buyer:"Person who purchases",cabin:"Small log house in the woods",cable:"Thick wire or rope",cakes:"Birthday treats, more than one",candy:"Sweet treat on Halloween",cares:"Worries or looks after, he/she form",carry:"Hold and move along",carve:"Cut a turkey or a pumpkin",cases:"Boxes or lawsuits, more than one",catch:"Grab a ball",cause:"Reason something happens",cents:"Pennies and nickels",chain:"Linked metal rings",chair:"Seat with a back",chalk:"Teacher's writing stick",charm:"Appeal, or lucky trinket",chart:"Graph or table of data",chase:"Run after",cheap:"Low in price",cheat:"Break the rules to win",check:"Look over; bank slip",cheek:"Side of the face",cheer:"Shout for the team",chess:"Game with kings and pawns",chest:"Torso front, or treasure box",chief:"Head leader",child:"Young kid",chill:"Cool down; slight cold",choir:"Group that sings together",chunk:"Thick piece",civil:"Polite; of citizens",claim:"Say something is true",class:"Group of students",clean:"Not dirty",clear:"Easy to see through",clerk:"Store worker at the counter",click:"Mouse sound",cliff:"Steep rock edge",climb:"Go up a mountain",clock:"Tells time on a wall",close:"Shut; near",cloth:"Fabric",cloud:"Fluffy white thing in the sky",coach:"Team trainer",coast:"Land by the sea; glide",coins:"Metal money pieces",color:"Red, blue or green",cooks:"Chefs, or prepares meals",couch:"Sofa",could:"Was able to, or might",count:"Say one, two, three",court:"Where tennis is played",cover:"Lid; put over",crack:"Thin split in a wall",craft:"Skill, or a boat",crane:"Tall bird, or a lifting machine",crash:"Loud smash-up",crazy:"Wild; out of your mind",cream:"Rich milk topping",crime:"Law-breaking act",crisp:"Fresh and crunchy",cross:"Angry; X-shaped symbol",crowd:"Large group of people",crown:"King's headwear",crush:"Squash flat",curve:"Bend in the road",cycle:"Ride a bike; repeating loop",daily:"Every day",dance:"Move to music",dealt:"Handed out cards",death:"End of life",debut:"First public appearance",delay:"Make late",depth:"How deep something is",devil:"Satan",diary:"Private daily journal",dirty:"Not clean",doors:"Openings you walk through",doubt:"Not be sure",dozen:"Twelve",draft:"First rough version",drain:"Sink's outlet",drama:"Serious play or show",drank:"Sipped a glass of water",dream:"Seen while asleep",dress:"Gown",dried:"Made without moisture",drift:"Float slowly along",drill:"Tool that bores holes",drink:"Sip something",drive:"Steer a car",drown:"Sink in water",eagle:"Big bird of prey",early:"Ahead of time",earth:"Our planet",eight:"Number after seven",elbow:"Arm joint",elder:"Older person",elect:"Choose by vote",empty:"Holding nothing",enemy:"Foe",enjoy:"Take pleasure in",enter:"Go in",entry:"Way in",equal:"Same in amount",error:"Mistake",essay:"Short school composition",event:"Happening, like a party",every:"Each one",exact:"Precisely right",exist:"Be real",extra:"More than needed",faces:"Fronts of heads, more than one",facts:"True things, more than one",faint:"Pass out; barely seen",fairy:"Tiny winged magical being",faith:"Strong belief",false:"Not true",fancy:"Fine and decorated",farms:"Places with barns and crops",fault:"Blame; defect",feast:"Big, lavish meal",fence:"Yard barrier",fever:"High body temperature",fiber:"Thread; roughage in food",field:"Open grassy area",fifth:"Number five in line",fifty:"Half of one hundred",fight:"Brawl",final:"Last",fires:"Blazes, more than one",first:"Number one in line",flags:"Banners on poles",flame:"Burning part of a fire",flash:"Quick burst of light",fleet:"Group of ships",flesh:"Meat of the body",float:"Stay on top of water",flock:"Group of sheep or birds",flood:"Too much water on land",floor:"You walk on it indoors",flour:"Ground wheat for baking",fluid:"Liquid",focus:"Concentrate on",force:"Push or strength",forth:"Onward, as in back and ___",forty:"Four tens",forum:"Place for discussion",found:"Discovered",frame:"Border around a picture",fraud:"Scam; cheat",fresh:"Newly made",front:"Opposite of back",frost:"Icy coating on grass",fruit:"Apple or pear",funny:"Makes you laugh",games:"Chess and tag, for example",ghost:"Spooky spirit",giant:"Huge being in fairy tales",gifts:"Presents, more than one",girls:"Young females, more than one",given:"Handed over",glass:"See-through window material",globe:"Round model of Earth",glory:"Great fame and honor",goals:"Things scored in soccer",grace:"Elegant movement",grade:"A, B or C mark",grain:"Wheat or rice kernel",grand:"Very impressive",grant:"Give or allow",grape:"Wine fruit",graph:"Chart with lines or bars",grasp:"Hold tightly; understand",grass:"Green lawn cover",grave:"Burial spot",great:"Wonderful",green:"Color of grass",greet:"Say hello to",grief:"Deep sorrow",grill:"Backyard BBQ cooker",grind:"Crush into powder",gross:"Disgusting",group:"Team or bunch",grown:"Fully matured",guard:"Protect; sentry",guess:"Take a stab at an answer",guest:"Visitor at your home",guide:"Leader of a tour",habit:"Regular practice",hands:"You have two, with fingers",happy:"Feeling joyful",harsh:"Rough and severe",heart:"Pumps blood",heavy:"Hard to lift",hedge:"Row of bushes",hence:"For that reason",honey:"Sweet bee product",honor:"Great respect",horse:"Animal you can ride",hotel:"Place to stay on a trip",hours:"Sixty minutes each",house:"Where a family lives",human:"Person",humor:"Funniness",hurry:"Rush",ideal:"Perfect",ideas:"Thoughts, more than one",image:"Picture",imply:"Hint at without saying",index:"Alphabetical list in a book",inner:"Inside",input:"What you type in",irony:"Opposite of what's expected",issue:"Topic; magazine edition",ivory:"Elephant tusk material",jelly:"Wobbly fruit spread",joint:"Knee or elbow",judge:"Court official",juice:"Orange drink",juicy:"Full of tasty liquid",kings:"Male rulers, more than one",knife:"Cutting tool at dinner",knock:"Rap on the door",known:"Familiar; recognized",label:"Tag on clothes",labor:"Hard work",lakes:"Inland bodies of water",lamps:"Light fixtures on tables",lands:"Touches down",large:"Big",laser:"Focused beam of light",later:"After a while",laugh:"Ha ha ha",layer:"One level in a cake",learn:"Gain knowledge",lease:"Rent contract",least:"Smallest amount",leave:"Go away",legal:"Allowed by law",lemon:"Sour yellow fruit",level:"Flat; a floor in a game",light:"Not heavy",limit:"Maximum allowed",linen:"Fabric from flax",lines:"Straight marks",lists:"Grocery notes, more than one",liver:"Organ that filters blood",local:"Nearby",logic:"Reasoning",loose:"Not tight",lover:"Sweetheart",lower:"Move down",loyal:"Faithful",lucky:"Having good fortune",lunch:"Midday meal",magic:"Wizard's tricks",major:"Very important; army rank",maker:"One who creates",march:"Walk in step; spring month",match:"Fire starter; pair",maybe:"Perhaps",mayor:"City leader",meant:"Intended",medal:"Olympic award",media:"News and press",melon:"Big juicy summer fruit",mercy:"Kindness to the defeated",merit:"Worth or value",metal:"Iron or steel",meter:"Basic unit of length",might:"Strength; could",minor:"Small; not an adult",minus:"Take away sign",mixed:"Blended together",model:"Small copy; runway worker",money:"Cash",month:"May or June",moons:"Satellites of planets",moral:"Lesson of a story",motor:"Engine",mount:"Climb up on",mouse:"Small rodent; computer tool",mouth:"You eat with it",movie:"Film at the cinema",music:"Songs and tunes",naive:"Innocent and trusting",names:"What you call people",nerve:"Bundle that carries signals",never:"Not ever",newly:"Just recently",night:"When the moon is out",noble:"Of high rank; honorable",noise:"Loud sound",north:"Up on a map",notes:"Short written messages",novel:"Long book of fiction",nurse:"Hospital caregiver",ocean:"Vast salty water",offer:"Propose; bid",often:"Many times",olive:"Pizza topping, green or black",onion:"Makes you cry when cut",opera:"Sung drama",orbit:"Path around a planet",order:"Command; sequence",other:"Different one",ought:"Should",outer:"Outside",owner:"One who possesses it",paint:"Brush on a wall",panel:"Flat board section",panic:"Sudden fear",paper:"Write on it",party:"Fun gathering",pasta:"Spaghetti or penne",patch:"Fix a hole",paths:"Trails, more than one",pause:"Brief stop",peace:"Calm; no war",pearl:"Gem from an oyster",pears:"Green fruits, more than one",phase:"Stage in a process",phone:"Call on it",photo:"Picture from a camera",piano:"Keys and hammers instrument",piece:"Part of a whole",pilot:"Flies a jet",pitch:"Throw a baseball",pizza:"Cheesy Italian pie",place:"Put down; location",plain:"Simple; flat land",plane:"Flies in the sky",plans:"Ideas for the future",plant:"Grows in soil",plate:"Dinner dish",plays:"Acts on stage, or has fun",plaza:"Open town square",point:"Sharp tip; aim a finger",polar:"Of the North or South Pole",pools:"Places to swim",pound:"Hit hard; sixteen ounces",power:"Strength; electricity",press:"Push down on",price:"Cost tag",pride:"Group of lions; self-respect",prime:"Best; like the number seven",print:"Put ink on paper",prior:"Earlier",prize:"Reward for winning",proof:"Evidence",proud:"Pleased with an achievement",prove:"Show to be true",pulse:"Heartbeat you can feel",punch:"Strike with a fist",pupil:"Student; part of the eye",queen:"Female ruler",quest:"Hero's long search",quick:"Fast",quiet:"Not loud",quite:"Fairly; rather",quote:"Repeat someone's words",radar:"Plane-tracking system",radio:"Listen to songs on it",rains:"Falls from clouds, more than one",raise:"Lift up",rally:"Big public gathering",ranch:"Big cattle farm",range:"Stove; span of values",rapid:"Very fast",ratio:"Comparison of two numbers",reach:"Stretch out to touch",react:"Respond to something",ready:"Prepared",realm:"Kingdom",rebel:"One who fights authority",refer:"Point to; mention",relax:"Take it easy",reply:"Answer back",rider:"One on a horse or bike",ridge:"Long mountain top",rifle:"Long gun",right:"Correct; opposite of left",rigid:"Stiff; not bending",rings:"Wedding bands, more than one",rival:"Competitor",river:"Flowing stream to the sea",roads:"Cars drive on them",roast:"Cook in the oven",robot:"Metal machine helper",rocky:"Full of stones",rooms:"Spaces in a house",rough:"Not smooth",round:"Shaped like a ball",route:"Path to a place",royal:"Fit for a king",rules:"Game guidelines",rural:"Of the countryside",salad:"Bowl of leafy greens",sauce:"Goes on pasta",scale:"Weighs you; fish skin",scare:"Frighten",scene:"Part of a play or movie",scope:"Range, or a rifle sight",score:"Points in a game",scout:"Look around ahead of the group",screw:"Twisted fastener",seats:"Chairs, more than one",sense:"Sight or smell",serve:"Dish out food",seven:"Number after six",shade:"Cool shadowy spot",shake:"Wiggle; milk drink",shall:"Will, in formal talk",shape:"Circle or square",share:"Give some to others",sharp:"Pointy and cutting",sheep:"Woolly farm animal",sheet:"Bed cover",shelf:"Book holder on a wall",shell:"Snail's home",shift:"Move; work period",shine:"Glow brightly",ships:"Large sea vessels",shirt:"Top worn with buttons",shock:"Big surprise",shoot:"Fire; take a photo",shops:"Stores, more than one",shore:"Land by the water",short:"Not tall",shout:"Yell loudly",sight:"Ability to see",signs:"Road posts with words",silly:"Goofy",since:"From then until now",sixth:"Number six in line",sixty:"Six tens",skill:"Ability",skirt:"Garment from waist down",sleep:"Rest at night",slice:"Thin piece of cake",slide:"Playground fun",small:"Tiny",smart:"Clever",smell:"Use your nose",smile:"Happy face curve",smoke:"Rises from a fire",snake:"Slithering reptile",solar:"Of the sun",solid:"Not liquid or gas",solve:"Figure out a puzzle",songs:"Tunes you sing",sorry:"Apologetic",sound:"What you hear",south:"Down on a map",space:"Where the stars are",spare:"Extra; save from harm",speak:"Talk",speed:"How fast you go",spell:"Say letters in order; magic charm",spend:"Use your money",spice:"Pepper or cinnamon",spike:"Sharp point",spine:"Backbone",spite:"Mean feeling to hurt",split:"Break in two",spoke:"Talked; bike wheel rod",sport:"Soccer or tennis",squad:"Small team",stack:"Neat pile",staff:"Workers; musical lines",stage:"Where actors perform",stair:"One step of a flight",stake:"Pointed post; wager",stamp:"Goes on an envelope",stand:"Rise to your feet",stare:"Look at long and hard",stars:"Twinkle in the night sky",start:"Begin",state:"Texas or Ohio",steak:"Grilled beef cut",steam:"Hot water vapor",steel:"Strong iron alloy",steep:"Sharply sloped",steer:"Guide a car",stick:"Twig; glue",stiff:"Hard to bend",still:"Not moving",stock:"Shares in a company",stone:"Rock",stood:"Was on your feet",stops:"Ends moving, more than one",store:"Place to shop",storm:"Thunder and lightning",story:"Tale",stove:"Cooking appliance",strap:"Band on a bag",straw:"Sip through it",strip:"Long narrow piece",stuck:"Unable to move free",study:"Do homework",stuff:"Things",style:"Fashion",sugar:"Sweet white crystals",suite:"Set of hotel rooms",sunny:"Bright with daylight",super:"Great; excellent",sweat:"Perspiration",sweet:"Sugary",swept:"Cleaned with a broom",swift:"Quick",swing:"Playground seat on chains",sword:"Blade for a knight",table:"Dinner furniture",tales:"Stories, more than one",taste:"Flavor on the tongue",teach:"Instruct students",teams:"Groups that play together",tenth:"Number ten in line",tests:"School exams",thank:"Say you are grateful to",their:"Belonging to them",theme:"Main idea",there:"Not here",these:"Those ones near us",thick:"Not thin",thief:"One who steals",thing:"An object",think:"Use your brain",third:"Number three in line",those:"The ones over there",three:"Number after two",threw:"Tossed a ball",throw:"Toss",thumb:"Short, fat finger",tiger:"Striped big cat",tight:"Snug; not loose",timer:"Counts down the minutes",times:"Multiplication sign, or hours",tired:"Sleepy",title:"Name of a book",toast:"Browned bread slice",today:"This very day",token:"Coin for an arcade",tooth:"Chewing part in your mouth",topic:"Subject",torch:"Flaming stick",total:"Sum",touch:"Feel with your fingers",tough:"Hard to chew; strong",tower:"Tall narrow building",trace:"Faint sign left behind",track:"Path for a train",trade:"Swap",trail:"Hiking path",train:"Choo-choo on rails",trait:"Personal quality",treat:"Special goodie",trees:"Tall plants with leaves",trend:"Current fashion",trial:"Court case",tribe:"Group of people with one culture",trick:"Magician's act",tried:"Made an attempt",tries:"Attempts, more than one",troop:"Group of soldiers",truck:"Big hauling vehicle",truly:"Sincerely",trunk:"Elephant's nose",trust:"Rely on someone",truth:"Opposite of a lie",tulip:"Spring bulb flower",twice:"Two times",twist:"Turn and wind",uncle:"Your parent's brother",under:"Beneath",union:"Joining; labor group",unite:"Come together",unity:"Being as one",until:"Up to the time of",upper:"Higher",upset:"Sad or tip over",urban:"Of the city",usage:"How a word is used",usual:"Normal",valid:"Legally acceptable",value:"Worth",vapor:"Mist or steam",vault:"Bank's safe room",venue:"Place for an event",verse:"Poem line",video:"Moving pictures",vigor:"Energy and strength",virus:"Germ that gives you a cold",visit:"Drop in on",vital:"Absolutely necessary",vivid:"Bright and lively",vocal:"Of the voice",voice:"What you speak with",voter:"One who casts a ballot",wagon:"Cart with four wheels",waist:"Middle of the body",walls:"Room dividers",waste:"Trash; use badly",watch:"Wrist timepiece",water:"H2O",weigh:"Find how heavy",weird:"Strange",whale:"Huge sea mammal",wheat:"Grain for flour",wheel:"Round part on a car",where:"Asking about a place",which:"Asking about a choice",while:"During; short time",white:"Color of snow",whole:"Entire",whose:"Asking who owns",width:"How wide",wings:"Birds fly with them",woman:"Adult female",words:"Letters that make meaning",works:"Does a job",world:"The whole globe",worry:"Fret",worse:"More bad",worst:"Most bad",worth:"Value",would:"Past form of will",wound:"Injury; coiled up",write:"Put pen to paper",wrong:"Incorrect",yacht:"Fancy sailboat",years:"Twelve months each",young:"Not old",youth:"Early years of life",zebra:"Striped horse-like animal"},Tr=Ay.split(" "),mi=new Set(Ty.split(" "));Tr.forEach(i=>mi.add(i));const yn={a:1,b:3,c:3,d:2,e:1,f:4,g:2,h:4,i:1,j:8,k:5,l:1,m:3,n:1,o:1,p:3,q:10,r:1,s:1,t:1,u:1,v:4,w:4,x:8,y:4,z:10},Kl="aaaaaaaaabbccddddeeeeeeeeeeeeffgggghhiiiiiiiiijkllllmmnnnnnnooooooooppqrrrrrrssssttttttuuuuvvwwxyyz",Ss=6;function Ar(i){const e=Math.max(0,Math.floor(i));return{extraDecoys:Math.min(e,3),lookalikes:e>=2?Math.min(e-1,3):0,maxPlays:e<2?6:e<4?5:4,maxHints:e<3?2:e<6?1:0,hintCost:Math.min(20+10*e,60),freeHint:e<3?"full":e<6?"letter":"none"}}function Gc(i){let e=1779033703^i.length;for(let n=0;n<i.length;n++)e=Math.imul(e^i.charCodeAt(n),3432918353),e=e<<13|e>>>19;let t=e>>>0;return()=>{t|=0,t=t+1831565813|0;let n=Math.imul(t^t>>>15,1|t);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}function wo(i,e){const t=i.slice();for(let n=t.length-1;n>0;n--){const s=Math.floor(e()*(n+1));[t[n],t[s]]=[t[s],t[n]]}return t}function Cy(i,e=Ss){return Array.from({length:e},()=>{let t=!1;return Array.from({length:5},()=>{const n=i();return n<.6?null:n<.82?"DL":n<.93?"TL":t?"DL":(t=!0,"DW")})})}function Py(i,e=5,t,n=0,s={}){const r=Ar(n),a=Gc(i+"|"+e+"|"+r.extraDecoys),o=Tr[Math.floor(a()*Tr.length)],l=t&&/^[a-z]{5}$/.test(t)?t:o,c=[];for(;c.length<e+r.extraDecoys;)c.push(Kl[Math.floor(a()*Kl.length)]);for(let p=0;p<r.lookalikes;p++)c[p]=l[Math.floor(a()*5)];const h=wo([...l,...c],a).map((p,g)=>({id:g,ch:p})),u=Cy(a,s.rows),d=r.freeHint==="full"?Fy(l):r.freeHint==="letter"?`It starts with ${l[0].toUpperCase()}.`:null;return{secret:l,rack:h,pm:u,guesses:[],cur:[],score:0,over:!1,won:!1,message:d?"Spell a 5-letter word. Free hint below.":"Spell a 5-letter word.",tone:"",hints:0,clue:d,reveals:[],level:n,maxPlays:r.maxPlays,maxHints:r.maxHints,hintCost:r.hintCost,pending:null,rejectedAt:-1e9}}const So=(i,e)=>i.rack.find(t=>t.id===e),Vc=i=>i.cur.map(e=>So(i,e).ch).join("");function ky(i,e){const t=Array(5).fill("miss"),n={};for(let s=0;s<5;s++)i[s]===e[s]?t[s]="hit":n[e[s]]=(n[e[s]]||0)+1;for(let s=0;s<5;s++)t[s]!=="hit"&&n[i[s]]>0&&(t[s]="near",n[i[s]]--);return t}function Mo(i,e){let t=0,n=!1;for(let s=0;s<5;s++){let r=yn[i[s]];e[s]==="DL"&&(r*=2),e[s]==="TL"&&(r*=3),e[s]==="DW"&&(n=!0),t+=r}return n?t*2:t}function Ly(i){const e={},t={miss:0,near:1,hit:2};for(const n of i.guesses)for(let s=0;s<5;s++){const r=n.word[s],a=n.res[s];a==="miss"?!i.secret.includes(r)&&!(r in e)&&(e[r]="miss"):(!(r in e)||t[a]>t[e[r]])&&(e[r]=a)}return e}function Wc(i,e){i.over||i.cur.length>=5||i.cur.includes(e)||(i.cur.push(e),i.message="",i.tone="",i.pending=null)}function Dy(i,e){const t=i.rack.find(n=>n.ch===e&&!i.cur.includes(n.id));t&&Wc(i,t.id)}function Zl(i){i.cur.pop(),i.message="",i.tone="",i.pending=null}function Uy(i){i.cur=[],i.message="",i.tone="",i.pending=null}function Iy(i){i.rack=wo(i.rack,Math.random)}function Ny(i,e,t=i.guesses.length){if(i.over||i.cur.length!==5)return null;const n=Vc(i),s=mi.has(n);if(!s&&i.pending!==n)return i.pending=n,i.rejectedAt=e,i.tone="bad",i.message=`${n.toUpperCase()} isn't a word. PLAY again to try it anyway (0 points), or CLEAR.`,null;const r={word:n,res:ky(n,i.secret),pts:s?Mo(n,i.pm[t]):0,at:e};i.guesses.push(r),i.score+=r.pts,i.cur=[],i.pending=null;const a=i.maxPlays-i.guesses.length;if(n===i.secret){const o=30*a;i.score+=o,i.over=i.won=!0,i.tone="good",i.message=`Solved! ${r.pts}${o?` + ${o} for plays to spare`:""}.`}else a===0?(i.over=!0,i.tone="bad",i.message=`Out of plays. It was ${i.secret.toUpperCase()}.`):(i.message=`${n.toUpperCase()} ${s?`scores ${r.pts}`:"was a probe: 0 points"}. ${a} play${a>1?"s":""} left.`,i.tone="");return r}const Fy=i=>Ry[i]??`It starts with ${i[0].toUpperCase()}.`;function Oy(i){if(i.over)return null;if(i.hints>=i.maxHints)return i.message=i.maxHints?"No more hints for this puzzle.":"No hints at this level.",i.tone="bad",null;const e=[0,1,2,3,4].filter(s=>!i.reveals.includes(s)),t=e[Math.floor(Math.random()*e.length)];i.reveals.push(t);const n=i.hintCost;return i.message=`Letter ${t+1} is ${i.secret[t].toUpperCase()} (−${n} points).`,i.hints++,i.score-=n,i.tone="",{pos:t,letter:i.secret[t],cost:n}}const Z={bg:"#120826",empty:"#1e1042",text:"#f2e9ff",dim:"#9d8fc8",good:"#9ff5c7",bad:"#ff8fb0",wood:"#f1dcb0",woodEdge:"#c29a5b",ink:"#2b1b3a",hit:"#27c9a0",hitEdge:"#169378",near:"#f5b83d",nearEdge:"#b8821f",miss:"#3b2f63",missEdge:"#2a2147",DL:"#15667f",TL:"#3b3bb8",DW:"#a3226b"},Se="'Bricolage Grotesque', system-ui, sans-serif",zy={wood:[Z.wood,Z.woodEdge,Z.ink],hit:[Z.hit,Z.hitEdge,"#fff"],near:[Z.near,Z.nearEdge,"#2a1d05"],miss:[Z.miss,Z.missEdge,"#c9bfe6"]};function lt(i,e,t,n,s,r){i.beginPath(),i.roundRect(e,t,n,s,r)}function an(i,e,t,n,s,r,a,o,l={}){const[c,h,u]=zy[o];i.save(),i.globalAlpha=l.alpha??1;const d=l.scaleY??1;i.translate(e+n/2,t+s/2),i.scale(1,Math.max(.001,d)),i.translate(-(e+n/2),-(t+s/2)),l.glow&&(i.shadowColor=c,i.shadowBlur=10),i.fillStyle=h,lt(i,e,t+3,n,s-3,6),i.fill(),i.shadowBlur=0,i.fillStyle=c,lt(i,e,t,n,s-4,6),i.fill(),i.fillStyle=u,i.textAlign="center",i.textBaseline="middle",i.font=`800 ${Math.round(s*.5)}px ${Se}`,i.fillText(r.toUpperCase(),e+n/2,t+(s-4)/2+1),i.font=`700 ${Math.max(8,Math.round(s*.2))}px ${Se}`,i.textAlign="right",i.textBaseline="alphabetic",i.fillText(String(a),e+n-5,t+s-9),i.restore()}function By(i,e){const t=i.getContext("2d");if(!t)return null;const n=i.width/e,s=i.height/e;return t.setTransform(1,0,0,1,0,0),t.clearRect(0,0,i.width,i.height),t.setTransform(e,0,0,e,0,0),t.fillStyle=Z.bg,t.fillRect(0,0,n,s),{ctx:t,W:n,H:s}}const Rn=16,Xe=56,fn=8,fa=Rn*2+5*Xe+4*fn,Hy=Rn+Ss*Xe+(Ss-1)*fn+84,Xc=90,qc=360,jc=450;function Gy(i,e,t,n){for(let r=0;r<Ss;r++){const a=Rn+r*(Xe+fn),o=e.guesses[r],l=r>=e.maxPlays,c=r===e.guesses.length&&!e.over&&!l;if(l){for(let u=0;u<5;u++){const d=Rn+u*(Xe+fn);i.fillStyle="#0c0620",lt(i,d,a,Xe,Xe,6),i.fill(),i.save(),lt(i,d,a,Xe,Xe,6),i.clip(),i.strokeStyle="#2a1850",i.lineWidth=2;for(let p=-Xe;p<Xe;p+=10)i.beginPath(),i.moveTo(d+p,a+Xe),i.lineTo(d+p+Xe,a),i.stroke();i.restore()}continue}const h=c?(t-e.rejectedAt)/jc:2;i.save(),h>=0&&h<1&&i.translate(Math.sin(h*46)*6*(1-h),0);for(let u=0;u<5;u++){const d=Rn+u*(Xe+fn),p=e.pm[r][u];if(i.fillStyle=p?Z[p]:Z.empty,lt(i,d,a,Xe,Xe,6),i.fill(),o){const g=(t-o.at-u*Xc)/qc,y=o.word[u];g<0?an(i,d,a,Xe,Xe,y,yn[y],"wood"):g<1?an(i,d,a,Xe,Xe,y,yn[y],g<.5?"wood":o.res[u],{scaleY:Math.abs(Math.cos(Math.PI*g))}):an(i,d,a,Xe,Xe,y,yn[y],o.res[u],{glow:n&&o.res[u]==="hit"})}else if(c&&e.cur[u]!==void 0){const g=So(e,e.cur[u]).ch;an(i,d,a,Xe,Xe,g,yn[g],"wood")}(o||c&&e.cur[u]!==void 0)&&p?(i.fillStyle=Z[p],lt(i,d+3,a+3,20,12,3),i.fill(),i.fillStyle="#fff",i.font=`700 8px ${Se}`,i.textAlign="center",i.textBaseline="middle",i.fillText(p,d+13,a+9.5)):!o&&!(c&&e.cur[u]!==void 0)&&p&&(i.fillStyle="#fff",i.globalAlpha=.9,i.font=`700 10px ${Se}`,i.textAlign="center",i.textBaseline="alphabetic",i.fillText(p,d+Xe/2,a+Xe-8),i.globalAlpha=1)}c&&e.pending&&(i.strokeStyle=Z.bad,i.lineWidth=3,lt(i,Rn-4,a-4,5*Xe+4*fn+8,Xe+8,9),i.stroke()),i.restore()}if(!e.over)for(const r of e.reveals){const a=Rn+r*(Xe+fn),o=Rn+e.guesses.length*(Xe+fn);e.cur[r]===void 0&&(i.strokeStyle=Z.good,i.lineWidth=2,i.setLineDash([5,4]),lt(i,a+1,o+1,Xe-2,Xe-2,6),i.stroke(),i.setLineDash([]),i.fillStyle=Z.good,i.globalAlpha=.55,i.font=`800 28px ${Se}`,i.textAlign="center",i.textBaseline="middle",i.fillText(e.secret[r].toUpperCase(),a+Xe/2,o+Xe/2+1),i.globalAlpha=1)}const s=Rn+Ss*(Xe+fn)-fn+26;i.textAlign="center",i.textBaseline="middle",i.font=`500 14px ${Se}`,i.fillStyle=e.tone==="good"?Z.good:e.tone==="bad"?Z.bad:Z.dim,i.fillText(e.message,fa/2,s),e.clue&&(i.fillStyle=Z.wood,i.font=`500 13px ${Se}`,i.fillText(`Hint: ${e.clue}`,fa/2,s+26)),!e.over&&e.hints<e.maxHints&&(i.fillStyle=Z.dim,i.globalAlpha=.7,i.font=`500 12px ${Se}`,i.fillText(`Still stuck? HINT reveals a letter (−${e.hintCost}).`,fa/2,s+46),i.globalAlpha=1)}const Vy=(i,e)=>i.guesses.some(t=>e-t.at<4*Xc+qc+40)||e-i.rejectedAt<jc+40,Yc=344,Wy=800,pn=18,Xy={x:pn,y:Wy-pn-40,w:Yc-2*pn,h:40};function qy(i,e,t){const n=[];let s="";for(const r of e.split(" ")){const a=s?`${s} ${r}`:r;i.measureText(a).width>t&&s?(n.push(s),s=r):s=a}return s&&n.push(s),n}function jy(i,e,t={}){let n=pn;const s=l=>{i.fillStyle=Z.wood,i.font=`800 13px ${Se}`,i.textAlign="left",i.textBaseline="alphabetic",i.fillText(l,pn,n+12),n+=22},r=(l,c=Z.text)=>{i.fillStyle=c,i.font=`500 13px ${Se}`,i.textAlign="left",i.textBaseline="alphabetic";for(const h of qy(i,l,Yc-2*pn))i.fillText(h,pn,n+12),n+=18;n+=8};i.fillStyle=Z.text,i.font=`800 24px ${Se}`,i.textAlign="left",i.textBaseline="alphabetic",i.fillText("How to win",pn,n+22),n+=38,s("THE GOAL"),r("A secret 5-letter word is hiding in your rack, and in today’s news: it is the blank in one of the headlines under IN THE NEWS. The rack holds its five letters plus extras that are NOT in it. Find it before you run out of plays."),s("EACH PLAY"),r("Tap tiles (or type) to spell a 5-letter word from the rack, then press PLAY. Every tile comes back coloured:");const a=[["S","hit","right letter, right spot"],["T","near","in the word, wrong spot"],["Z","miss","not in the word"]];for(const[l,c,h]of a)an(i,pn,n,30,30,l,1,c),i.fillStyle=Z.text,i.font=`500 13px ${Se}`,i.textAlign="left",i.textBaseline="middle",i.fillText(h,pn+42,n+14),n+=36;if(n+=4,r("Use the colours to narrow it down. All five green wins. Not a word? PLAY again to try it anyway: it scores 0, but you still see the colours."),s("POINTS"),r("Every play scores its tile values, like Scrabble. Premium squares are scattered at random across the board, and your word scores on the row you play it: DL doubles a letter, TL triples it, DW doubles the word. Win early for +30 per unused play."),s("STUCK?"),r("You start with a free hint under the board. HINT reveals a letter in its spot and costs points, which come off your score.",Z.good),s("EVERY ROUND IS HARDER"),r("A bigger rack, fewer plays, a weaker free hint, and hints that cost more and run out.",Z.near),t.start===!1)return n;const o=Xy;return i.fillStyle=Z.wood,lt(i,o.x,o.y,o.w,o.h,8),i.fill(),i.fillStyle=Z.ink,i.font=`800 14px ${Se}`,i.textAlign="center",i.textBaseline="middle",i.fillText("START PLAYING",o.x+o.w/2,o.y+o.h/2+1),n}async function Yy(i=new Date,e=4500,t=fetch){const n=i.getUTCFullYear(),s=String(i.getUTCMonth()+1).padStart(2,"0"),r=String(i.getUTCDate()).padStart(2,"0"),a=new AbortController,o=setTimeout(()=>a.abort(),e);try{const l=await t(`https://en.wikipedia.org/api/rest_v1/feed/featured/${n}/${s}/${r}`,{signal:a.signal,headers:{Accept:"application/json"}});if(!l.ok)throw new Error(`news feed HTTP ${l.status}`);return $y(await l.json())}finally{clearTimeout(o)}}function $y(i){const e=i==null?void 0:i.news;if(!Array.isArray(e))throw new Error("news feed has no stories");const t=e.map(n=>Ky(typeof(n==null?void 0:n.story)=="string"?n.story:"")).filter(n=>n.length>12);if(!t.length)throw new Error("news feed has no usable stories");return t}function Ky(i){return i.replace(/<[^>]*>/g,"").replace(/&nbsp;/g," ").replace(/&amp;/g,"&").replace(/&quot;/g,'"').replace(/&#0?39;|&apos;/g,"'").replace(/&lt;/g,"<").replace(/&gt;/g,">").replace(/&#(\d+);/g,(e,t)=>String.fromCharCode(Number(t))).replace(/\s+/g," ").replace(/\s+([,.;:!?])/g,"$1").trim()}const Zy=new Set("about above after again their there these those where which while would could other under until since still might shall every being among along often first third whose whom whole today three seven eight its than then them they were what when will with have from into over also each both such very least large small early later newly other others times years month weeks right going taken makes made".split(" "));function Jy(i,e){const t=new Set,n=[];return i.forEach((s,r)=>{for(const a of s.match(/[A-Za-z]+/g)??[]){if(a.length!==5)continue;const o=a.toLowerCase();t.has(o)||Zy.has(o)||!e.has(o)||(t.add(o),n.push({word:o,story:r}))}}),n}function $c(i,e){return i.replace(new RegExp(`\\b${e}\\b`,"gi"),"_____")}function Qy(i,e,t=15){const n=new RegExp(`\\b${e}\\b`,"i").exec(i);if(!n)return"";const s=n.index+e.length;let r=Math.max(0,n.index-t),a=Math.min(i.length,s+t);if(r>0){const o=i.indexOf(" ",r);o>=0&&o<n.index&&(r=o+1)}if(a<i.length){const o=i.lastIndexOf(" ",a);o>s&&(a=o)}return`${r>0?"…":""}${$c(i.slice(r,a),e)}${a<i.length?"…":""}`}const pa=344,un=16;function Jl(i,e,t){const n=[];let s="";for(const r of e.split(" ")){const a=s?`${s} ${r}`:r;i.measureText(a).width>t&&s?(n.push(s),s=r):s=a}return s&&n.push(s),n}function e_(i,e,t){let n=un;if(i.textBaseline="alphabetic",i.textAlign="left",i.fillStyle=Z.wood,i.font=`800 13px ${Se}`,i.fillText("TODAY’S HEADLINES",un,n+12),n+=24,!e.stories.length){i.fillStyle=Z.dim,i.font=`500 13px ${Se}`;for(const s of Jl(i,e.status,pa-2*un))i.fillText(s,un,n+13),n+=19;return}i.fillStyle=Z.dim,i.font=`500 12px ${Se}`,i.fillText(e.story<0?"Today’s news (this puzzle is from the word list).":e.over?e.won?"Solved: here is where the word came from.":"Out of plays: here is where the word came from.":"The secret word is the blank in one of these.",un,n+10),n+=24,e.stories.forEach((s,r)=>{const a=r===e.story;i.font=`${a?600:500} 13px ${Se}`;const o=a?e.over?s:$c(s,e.secret):s,l=Jl(i,o,pa-2*un-14),c=l.length*18;a&&(i.fillStyle=e.over?e.won?Z.hit:Z.bad:Z.near,i.fillRect(un,n+1,3,c)),l.forEach((h,u)=>{i.fillStyle=a?Z.text:Z.dim,i.fillText(h,un+12,n+13+u*18)}),a&&e.over&&(i.fillStyle=e.won?Z.good:Z.bad,i.font=`800 12px ${Se}`,i.fillText(e.secret.toUpperCase(),pa-un-i.measureText(e.secret.toUpperCase()).width,n+13+l.length*18+2),n+=18),n+=c+12}),i.fillStyle=Z.dim,i.globalAlpha=.6,i.font=`500 10px ${Se}`,i.fillText("via Wikipedia · In the news",un,t-10),i.globalAlpha=1}const oi=16,ur=8,Ql=36,ec=344;function Kc(i){const e=i.rack.length,t=Math.ceil(e/2),n=Math.min(56,Math.floor((ec-2*oi-(t-1)*ur)/t)),s=i.rack.map((h,u)=>({id:h.id,x:oi+u%t*(n+ur),y:oi+Math.floor(u/t)*(n+ur),w:n,h:n})),r=oi+2*n+ur+14,a=6,o=(ec-2*oi-4*a)/5,c=["play","undo","clear","shuffle","hint"].map((h,u)=>({name:h,x:oi+u*(o+a),y:r,w:o,h:Ql}));return{tiles:s,btns:c,height:r+Ql+oi}}function t_(i,e,t){const n=Kc(e),s=Ly(e);for(const a of n.tiles){const o=e.rack.find(h=>h.id===a.id).ch,l=s[o]??"wood",c=e.cur.includes(a.id);an(i,a.x,a.y-(t===`t${a.id}`?3:0),a.w,a.h,o,yn[o],l,{alpha:c?.22:1})}const r={play:e.over?"NEW":e.pending?"ANYWAY":"PLAY",undo:"UNDO",clear:"CLEAR",shuffle:"SHUFFLE",hint:"HINT"};for(const a of n.btns){const o=a.name==="play"?e.over||e.cur.length===5:a.name==="shuffle"?!e.over:a.name==="hint"?!e.over&&e.hints<e.maxHints:!e.over&&e.cur.length>0,l=a.name==="play";i.globalAlpha=o?1:.35,i.fillStyle=l?Z.wood:t===a.name&&o?"#4a2d8c":"#2e1a63",lt(i,a.x,a.y,a.w,a.h,8),i.fill(),i.fillStyle=l?Z.ink:Z.text,i.font=`700 11px ${Se}`,i.textAlign="center",i.textBaseline="middle",i.fillText(r[a.name],a.x+a.w/2,a.y+a.h/2+1),i.globalAlpha=1}}function n_(i,e,t){const n=Kc(i);for(const s of n.tiles)if(e>=s.x&&e<=s.x+s.w&&t>=s.y&&t<=s.y+s.h&&!i.cur.includes(s.id)&&!i.over)return{type:"tile",id:s.id};for(const s of n.btns)if(e>=s.x&&e<=s.x+s.w&&t>=s.y&&t<=s.y+s.h)return{type:"btn",name:s.name};return null}const i_=i=>i?i.type==="tile"?`t${i.id}`:i.name:null,Qe=360,s_=800,jt=56,tc=52,fs=8,r_=240,dn=[{id:"play",label:"PLAY"},{id:"score",label:"SCORE"},{id:"plays",label:"PLAYS"},{id:"news",label:"IN THE NEWS"},{id:"rules",label:"RULES"}],ma=[{cmd:"play",label:"Play"},{cmd:"score",label:"Score"},{cmd:"plays",label:"Plays"},{cmd:"news",label:"In the news"},{cmd:"rules",label:"Rules"},{cmd:"maximize",label:"Maximize",gap:!0},{cmd:"view",label:"Reset view"},{cmd:"new",label:"New puzzle"},{cmd:"restart",label:"Restart game"}],nc=(i,e,t)=>e>=i.x&&e<=i.x+i.w&&t>=i.y&&t<=i.y+i.h,a_=i=>i<.5?4*i*i*i:1-Math.pow(-2*i+2,3)/2;function o_(i,e,t={}){var he;const n=t.height??s_,s=n-jt-tc,r=((he=t.play)==null?void 0:he.height)??Hy;let a=()=>{},o=0,l=0,c=null,h=null,u=null;const d={start:4,play:3},p={x:24,y:s-68,w:Qe-48,h:52};let g=null;const y={x:Qe-232,y:jt-2,w:224,h:ma.length*44+16},m={x:24,y:170,w:Qe-48,h:340};function f(){if(c==="menu")return ma.map((O,ne)=>({id:"m:"+O.cmd,x:y.x+6,y:y.y+8+ne*44+(O.gap,0),w:y.w-12,h:44}));if(c==="result")return[{id:"r:again",x:m.x+16,y:m.y+m.h-64,w:m.w-32-96,h:48},{id:"r:close",x:m.x+m.w-16-88,y:m.y+m.h-64,w:88,h:48}];const S=[{id:"chip",x:10,y:8,w:150,h:40},{id:"menu",x:Qe-54,y:8,w:46,h:40},{id:"prev",x:10,y:jt+s+6,w:64,h:40},{id:"next",x:Qe-74,y:jt+s+6,w:64,h:40}];return dn.forEach((O,ne)=>S.push({id:"dot:"+ne,x:Qe/2-dn.length*14+ne*28,y:jt+s+28,w:28,h:22})),u&&l===d[u]&&!g&&S.push({id:"cta",x:p.x,y:jt+p.y,w:p.w,h:p.h}),l===1&&S.push({id:"b:new",x:24,y:jt+s-116,w:Qe-48,h:44},{id:"b:restart",x:24,y:jt+s-60,w:Qe-48,h:44}),S}const T=jt+r;function E(S,O){for(const ne of f())if(nc(ne,S,O))return{id:ne.id};if(c==="menu"&&!nc({...y},S,O))return{id:"backdrop"};if(c)return null;if(l===0&&!g){const ne=n_(i.game,S-fs,O-T);if(ne)return{id:"rack:"+i_(ne),rack:ne}}return null}const _=(S,O,ne,oe={})=>{S.globalAlpha=oe.dim?.35:1,S.fillStyle=oe.primary?oe.hot?"#f8e8c4":Z.wood:oe.hot?"#4a2d8c":"#2e1a63",lt(S,O.x,O.y,O.w,O.h,10),S.fill(),S.fillStyle=oe.primary?Z.ink:Z.text,S.font=`700 13px ${Se}`,S.textAlign="center",S.textBaseline="middle",S.fillText(ne,O.x+O.w/2,O.y+O.h/2+1),S.globalAlpha=1},F=(S,O,ne,oe)=>{S.strokeStyle=Z.text,S.lineWidth=3,S.lineCap="round",S.lineJoin="round",S.beginPath(),S.moveTo(O-oe*5,ne-9),S.lineTo(O+oe*5,ne),S.lineTo(O-oe*5,ne+9),S.stroke()},R=(S,O,ne)=>{const oe=[];let D="";for(const te of O.split(" ")){const le=D?`${D} ${te}`:te;S.measureText(le).width>ne&&D?(oe.push(D),D=te):D=le}return D&&oe.push(D),oe};function A(S){const O=i.game,ne=h;S.fillStyle=ne==="chip"?"#2a1860":"#1e1042",lt(S,10,8,150,40,12),S.fill(),S.textAlign="left",S.textBaseline="alphabetic",S.fillStyle=Z.dim,S.font=`700 9px ${Se}`,S.fillText("SCORE",20,21),S.fillStyle=O.score<0?Z.bad:O.won?Z.good:"#ffd0f4",S.font=`800 24px ${Se}`,S.fillText(String(O.score),20,43),S.fillStyle=Z.text,S.font=`700 12px ${Se}`,S.fillText(`ROUND ${i.round}`,90,25),S.fillStyle=Z.dim,S.font=`500 11px ${Se}`,S.fillText(`Total ${i.banked+O.score}`,90,41),S.fillStyle=Z.dim,S.font=`500 11px ${Se}`,S.textAlign="right",S.fillText(`Play ${Math.min(O.guesses.length+(O.over?0:1),O.maxPlays)} of ${O.maxPlays}`,Qe-64,31),S.fillStyle=ne==="menu"||c==="menu"?"#4a2d8c":"#2e1a63",lt(S,Qe-54,8,46,40,12),S.fill(),S.fillStyle=Z.text;for(const oe of[-10,0,10])S.beginPath(),S.arc(Qe-31+oe,28,2.6,0,7),S.fill()}function L(S){const O=jt+s;S.fillStyle="#0e0720",S.fillRect(0,O,Qe,tc),S.fillStyle="#2a1850",S.fillRect(0,O,Qe,1);for(const[ne,oe]of[["prev",-1],["next",1]]){const D=f().find(te=>te.id===ne)??{x:ne==="prev"?10:Qe-74,y:O+6,w:64,h:40};S.fillStyle=h===ne?"#4a2d8c":"#2e1a63",lt(S,D.x,D.y,D.w,D.h,12),S.fill(),F(S,D.x+D.w/2,D.y+D.h/2,oe)}S.fillStyle=Z.text,S.font=`800 12px ${Se}`,S.textAlign="center",S.textBaseline="alphabetic",S.fillText(dn[l].label,Qe/2,O+20),dn.forEach((ne,oe)=>{const D=Qe/2-dn.length*14+oe*28+14;S.fillStyle=oe===l?"#ff5ccb":h==="dot:"+oe?"#9d8fc8":"#4a2b86",S.beginPath(),S.arc(D,O+39,oe===l?4.5:3.5,0,7),S.fill()})}function w(S,O,ne,oe){v(S,O,ne,oe),u&&d[u]===O&&C(S)}function v(S,O,ne,oe){const D=i.game;if(O===0)S.save(),S.translate(fs,0),t.play?t.play.draw(S,ne,oe):Gy(S,D,ne,oe),S.restore(),S.save(),S.translate(fs,r),t_(S,D,h!=null&&h.startsWith("rack:")?h.slice(5):null),S.restore();else if(O===1){const te=D.level,le=Ar(te),ee=Ar(te+1);S.textBaseline="alphabetic",S.textAlign="left",S.fillStyle=Z.dim,S.font=`700 11px ${Se}`,S.fillText("SCORE THIS ROUND",24,34),S.fillStyle=D.score<0?Z.bad:D.won?Z.good:"#ffd0f4",S.font=`800 72px ${Se}`,S.fillText(String(D.score),24,108),S.fillStyle=Z.text,S.font=`700 15px ${Se}`,S.fillText(`Total ${i.banked+D.score}  ·  Round ${i.round}`,24,140);const ye=(nt,Be,ct,N=!1)=>{S.fillStyle=Z.dim,S.font=`500 13px ${Se}`,S.textAlign="left",S.fillText(Be,24,nt),S.fillStyle=N?Z.near:Z.text,S.font=`600 13px ${Se}`,S.textAlign="right",S.fillText(ct,Qe-24,nt),S.textAlign="left"};S.fillStyle=Z.wood,S.font=`800 12px ${Se}`,S.fillText("THIS ROUND",24,184),ye(208,"Play",`${Math.min(D.guesses.length+(D.over?0:1),D.maxPlays)} of ${D.maxPlays}`),ye(230,"Hints used",D.maxHints?`${D.hints} of ${D.maxHints}  (−${D.hintCost} each)`:"none at this level"),ye(252,"Rack",`${D.rack.length} tiles`),ye(274,"Free hint",le.freeHint==="full"?"full clue":le.freeHint==="letter"?"first letter":"none"),S.fillStyle=Z.wood,S.font=`800 12px ${Se}`,S.fillText("NEXT ROUND IS HARDER",24,322),ye(346,"Rack",`${D.rack.length-le.extraDecoys+ee.extraDecoys} tiles`,ee.extraDecoys>le.extraDecoys),ye(368,"Plays",`${ee.maxPlays}`,ee.maxPlays<le.maxPlays),ye(390,"Hints",ee.maxHints?`${ee.maxHints} × −${ee.hintCost}`:"none",ee.maxHints<le.maxHints||ee.hintCost>le.hintCost),ye(412,"Free hint",ee.freeHint==="full"?"full clue":ee.freeHint==="letter"?"first letter":"none",ee.freeHint!==le.freeHint);const Ce={x:24,y:s-116,w:Qe-48,h:44},Le={x:24,y:s-60,w:Qe-48,h:44};_(S,Ce,"NEW PUZZLE",{primary:!0,hot:h==="b:new"}),_(S,Le,"RESTART GAME",{hot:h==="b:restart"})}else if(O===2){S.textBaseline="alphabetic",S.textAlign="left",S.fillStyle=Z.wood,S.font=`800 13px ${Se}`,S.fillText("THE PLAYS",20,30);const te=Math.floor((s-60)/20),le=i.entries.slice(-te);le.length||(S.fillStyle=Z.dim,S.font=`500 13px ${Se}`,S.fillText("Nothing yet. Your plays and hints show up here.",20,62)),le.forEach((ee,ye)=>{const Ce=62+ye*20;S.fillStyle=Z.dim,S.font=`600 11px ${Se}`,S.fillText(typeof ee.ts=="number"?`#${ee.ts}`:ee.ts,20,Ce),S.fillStyle=ee.level==="success"?Z.good:ee.level==="error"?Z.bad:ee.level==="warn"?Z.near:ee.level==="debug"?Z.dim:Z.text,S.font=`500 13px ${Se}`;const Le=ee.text.length>38?ee.text.slice(0,37)+"…":ee.text;S.fillText(Le,64,Ce)})}else O===3?(S.save(),S.translate(fs,0),e_(S,{stories:[...i.stories],story:i.story,secret:D.secret,over:D.over,won:D.won,status:i.newsStatus},u==="play"?s-70:s)):(S.save(),S.translate(fs,0),t.rules?t.rules(S):jy(S,!1,{start:!1}),S.restore())}function C(S){const O=p,ne=h==="cta";S.fillStyle=ne?"#f8e8c4":Z.wood,S.shadowColor="#ff5ccb",S.shadowBlur=14,lt(S,O.x,O.y,O.w,O.h,14),S.fill(),S.shadowBlur=0,S.fillStyle=Z.ink,S.font=`800 18px ${Se}`,S.textAlign="center",S.textBaseline="middle",S.fillText(u==="start"?"START":"PLAY",O.x+O.w/2,O.y+O.h/2+1)}function X(S){if(c)if(S.fillStyle="rgba(8,3,20,0.62)",S.fillRect(0,0,Qe,n),c==="menu"){const O=y;S.fillStyle="#12062a",lt(S,O.x,O.y,O.w,O.h,14),S.fill(),S.strokeStyle="#7a3fd0",S.lineWidth=1.5,S.stroke(),ma.forEach((ne,oe)=>{const D=O.y+8+oe*44;h==="m:"+ne.cmd&&(S.fillStyle="#2e1a63",lt(S,O.x+6,D,O.w-12,44,8),S.fill()),ne.gap&&(S.fillStyle="#3a2370",S.fillRect(O.x+14,D,O.w-28,1)),S.fillStyle=Z.text,S.font=`600 14px ${Se}`,S.textAlign="left",S.textBaseline="middle",S.fillText(ne.label,O.x+20,D+23),ne.cmd===dn[l].id&&(S.fillStyle="#ff5ccb",S.beginPath(),S.arc(O.x+O.w-22,D+22,4,0,7),S.fill())})}else{const O=m,ne=i.game;S.fillStyle="#12062a",lt(S,O.x,O.y,O.w,O.h,18),S.fill(),S.strokeStyle=ne.won?Z.hit:"#ff5ccb",S.lineWidth=2,S.stroke(),S.textAlign="center",S.textBaseline="alphabetic",S.fillStyle=ne.won?Z.good:Z.bad,S.font=`800 24px ${Se}`,S.fillText(ne.won?"SOLVED!":"OUT OF PLAYS",Qe/2,O.y+44);const oe=40,D=Qe/2-(5*oe+4*6)/2;for(let ee=0;ee<5;ee++)an(S,D+ee*(oe+6),O.y+62,oe,oe,ne.secret[ee],1,ne.won?"hit":"near");S.fillStyle=Z.text,S.font=`700 15px ${Se}`,S.fillText(`${ne.score} points this round`,Qe/2,O.y+134),S.fillStyle=Z.dim,S.font=`500 13px ${Se}`,S.fillText(`Total ${i.banked+ne.score} · Round ${i.round}`,Qe/2,O.y+154),i.story>=0&&i.stories[i.story]?(S.fillStyle=Z.wood,S.font=`500 12px ${Se}`,S.textAlign="left",R(S,i.stories[i.story],O.w-40).slice(0,5).forEach((ee,ye)=>S.fillText(ee,O.x+20,O.y+182+ye*17))):(S.fillStyle=Z.dim,S.font=`500 12px ${Se}`,S.textAlign="center",S.fillText(ne.won?"Nicely done. The next round is harder.":"The word is above. Try the next one.",Qe/2,O.y+190));const[te,le]=f();_(S,te,"PLAY AGAIN",{primary:!0,hot:h==="r:again"}),_(S,le,"CLOSE",{hot:h==="r:close"})}}const B=new My({mode:"world",paint:(S,{dpr:O,glow:ne})=>{const oe=By(S,O);if(!oe)return;const{ctx:D}=oe,te=performance.now();if(A(D),D.save(),D.beginPath(),D.rect(0,jt,Qe,s),D.clip(),D.translate(0,jt),g){const le=Math.min(1,(te-g.t0)/r_),ee=a_(le),ye=g.to>g.from?1:-1;D.save(),D.translate(-ye*ee*Qe,0),w(D,g.from,te,ne),D.restore(),D.save(),D.translate(ye*(1-ee)*Qe,0),w(D,g.to,te,ne),D.restore(),le>=1&&(g=null)}else w(D,l,te,ne);D.restore(),L(D),X(D)}}),j=()=>{var S;return!!g||l===0&&((S=t.play)!=null&&S.animating?t.play.animating():Vy(i.game,performance.now()))},K=()=>{a(),o=j()?requestAnimationFrame(K):0},Y=()=>{a(),!o&&j()&&(o=requestAnimationFrame(K))},q=Ey(B,Qe,n,{attach:S=>{a=S},dispose:()=>{cancelAnimationFrame(o),a=()=>{},B.dispose()}}),V=(S,O=!1)=>{const ne=(S%dn.length+dn.length)%dn.length;ne===l&&!g||(O||matchMedia("(prefers-reduced-motion: reduce)").matches?(g=null,l=ne):(g={from:l,to:ne,t0:performance.now()},l=ne),Y())};return q.goto=V,q.next=()=>V(l+1),q.prev=()=>V(l-1),q.open=S=>{c=S,Y()},q.close=()=>{c=null,Y()},q.redraw=Y,q.setCta=S=>{u=S,Y()},q.pressCta=()=>{var O;if(!u||c||l!==d[u])return!1;const S=u;return(O=e.onCta)==null||O.call(e,S),!0},Object.defineProperty(q,"cta",{get:()=>u}),Object.defineProperty(q,"page",{get:()=>l}),Object.defineProperty(q,"popup",{get:()=>c}),q.pointer=S=>{if(S.kind==="wheel")return e.onZoom(S.deltaY),null;if(S.kind==="leave")return h&&(h=null,Y()),null;if(S.x<0)return null;const O=E(S.x,S.y),ne=(O==null?void 0:O.id)??null;if(S.kind==="move")return ne!==h&&(h=ne,Y()),ne&&ne!=="backdrop"?"pointer":null;if(S.kind!=="click"||!O)return null;const oe=O.id;return O.rack?(e.onRack(O.rack),"pointer"):oe==="backdrop"?(q.close(),null):oe==="cta"?(q.pressCta(),"pointer"):oe==="chip"?(V(1),"pointer"):oe==="menu"?(q.open("menu"),"pointer"):oe==="prev"?(q.prev(),"pointer"):oe==="next"?(q.next(),"pointer"):oe.startsWith("dot:")?(V(Number(oe.slice(4))),"pointer"):oe==="b:new"?(e.onMenu("new"),"pointer"):oe==="b:restart"?(e.onMenu("restart"),"pointer"):oe.startsWith("m:")?(q.close(),e.onMenu(oe.slice(2)),"pointer"):oe==="r:again"?(q.close(),e.onAgain(),"pointer"):oe==="r:close"?(q.close(),"pointer"):null},q}function l_(i,e,t,n=()=>{},s={}){const r=Number(i.get("decoys")??5);let a=i.get("seed")??new Date().toISOString().slice(0,10);const o=i.get("news")==="1"||i.get("news")!=="0"&&!i.has("seed"),l=new Date().toISOString().slice(0,10);let c=[],h=[],u=0,d=-1,p=o?"Loading today’s headlines…":"Headlines are off for this fixed puzzle (?seed= / ?news=0).",g=1,y=0,m=0,f=0,T=[];function E(w){d=w?w.story:-1;const v=Py(a,r,w==null?void 0:w.word,Math.max(0,g-1),{rows:s.rows});return w&&c[w.story]&&v.level<3&&(v.clue=Qy(c[w.story],w.word)||v.clue),v}let _=E(void 0);const F=w=>{T=[...T,w]};function R(w=!0){a=`${Date.now()}-${Math.random()}`,w&&(y+=_.score),g++,m=0,f++,_=E(h.length?h[u++%h.length]:void 0),F({ts:"··",level:"debug",text:`—— round ${g} ——`}),e()}function A(){var C,X;if(_.over){R();return}const w=((C=s.playRow)==null?void 0:C.call(s))??_.guesses.length,v=Ny(_,performance.now(),w);if(v){m++;const B=v.pts===0&&!mi.has(v.word);F({ts:m,level:_.won?"success":_.over?"error":B?"warn":"info",text:`${v.word.toUpperCase()}  ${B?"probe  0":"+"+v.pts}   ${v.res.map(K=>K==="hit"?"■":K==="near"?"◧":"□").join("")}`});const j=(X=s.afterPlay)==null?void 0:X.call(s,v,w);j&&j.bonus&&(_.score+=j.bonus,F({ts:"drop",level:"success",text:j.text})),_.over&&d>=0&&F({ts:m,level:"info",text:`${_.secret.toUpperCase()} — ${c[d]}`}),n(),_.over&&t(_.won?"won":"lost")}e()}const L={get game(){return _},get entries(){return T},get round(){return g},get serial(){return f},get banked(){return y},get stories(){return c},get story(){return d},get newsStatus(){return p},act(w){if(w.type==="tile")Wc(_,w.id);else{if(w.name==="play")return A();if(w.name==="undo")Zl(_);else if(w.name==="clear")Uy(_);else if(w.name==="hint"){const v=Oy(_);v&&F({ts:"hint",level:"warn",text:`HINT  letter ${v.pos+1} is ${v.letter.toUpperCase()}   −${v.cost}`})}else Iy(_)}e()},letter(w){_.over||(Dy(_,w),e())},undo(){Zl(_),e()},submit:A,timeout(w){if(_.over)return;const v=_;if(v.cur.length===5){const X=v.cur.map(B=>v.rack.find(j=>j.id===B).ch).join("");mi.has(X)||(v.pending=X),A();return}v.cur=[],v.pending=null,v.guesses.push({word:"·····",res:["miss","miss","miss","miss","miss"],pts:0,at:performance.now()}),m++,F({ts:m,level:"warn",text:`too slow  row ${w+1} landed empty`});const C=v.maxPlays-v.guesses.length;C<=0?(v.over=!0,v.tone="bad",v.message=`Out of plays. It was ${v.secret.toUpperCase()}.`,d>=0&&F({ts:m,level:"info",text:`${v.secret.toUpperCase()} — ${c[d]}`}),t("lost")):(v.message=`Too slow: the row landed empty. ${C} play${C>1?"s":""} left.`,v.tone="bad"),e()},newPuzzle:R,restart(){T=[],g=0,u=0,y=0,R(!1)},async loadNews(w){try{c=await Yy(new Date,4500,w),h=wo(Jy(c,mi),Gc(`news|${l}`)),p="",h.length?!_.guesses.length&&!_.cur.length&&!_.hints&&(_=E(h[u++%h.length])):(p="No usable words in today’s headlines — playing with the built-in word list.",c=[])}catch(v){p="Couldn’t reach today’s headlines — playing with the built-in word list.",c=[],console.info("tilewise2: headlines unavailable",v)}e()}};return o&&L.loadNews(),L}const Zn=9,Ms=4,c_=1200,Zc=(i,e)=>i>0?Math.max(c_,i*Math.pow(.85,Math.max(0,e))):1/0;function h_(i,e,t){let n=0,s=null,r=-1;const a=()=>Zn-i().guesses.length,o=()=>Zc(e,i().level),l=()=>{const h=i();(h!==s||h.guesses.length!==r)&&(s=h,r=h.guesses.length,n=0)},c={get tickMs(){return o()},get freeRows(){return a()},get row(){return l(),Math.min(a()-1,Math.floor(n/o()))},get progress(){l();const h=o();return Number.isFinite(h)?n%h/h:0},get remaining(){return a()-1-c.row},get falling(){return Number.isFinite(o())&&!i().over},update(h,u){l();const d=i();if(!(!u||d.over||!Number.isFinite(o()))&&(n+=Math.min(h,100),n>=a()*o())){const p=a()-1;t(p),n=0}},bonus(){return c.falling?Math.max(0,c.remaining)*Ms:0}};return c}const dr=344,pi=16,kt=56,_t=40,br=8,Rr=5,fr=i=>pi+i*(_t+Rr),ps=i=>pi+i*(kt+br),u_=pi+Zn*_t+(Zn-1)*Rr+92,Jc=90,Qc=360,eh=450,d_=(i,e,t)=>e.falling||i.guesses.some(n=>t-n.at<4*Jc+Qc+40)||t-i.rejectedAt<eh+40;function f_(i,e,t,n,s){const r=t.freeRows,a=t.row;for(let l=0;l<r;l++){const c=fr(l),h=l===a&&!e.over;for(let u=0;u<5;u++){const d=e.pm[l][u],p=ps(u);i.globalAlpha=h?1:.5,i.fillStyle=d?Z[d]:Z.empty,lt(i,p,c,kt,_t,6),i.fill(),d&&(i.fillStyle="#fff",i.font=`700 9px ${Se}`,i.textAlign="center",i.textBaseline="alphabetic",i.fillText(d,p+kt/2,c+_t-6)),i.globalAlpha=1}i.fillStyle=h?Z.text:Z.dim,i.globalAlpha=h?1:.5,i.font=`700 9px ${Se}`,i.textAlign="left",i.textBaseline="middle",i.fillText(String(l+1),3,c+_t/2),i.globalAlpha=1}if(e.over||(i.strokeStyle="rgba(255,92,203,0.45)",i.setLineDash([6,5]),i.lineWidth=1.5,lt(i,pi-4,fr(r-1)-3,5*kt+4*br+8,_t+6,8),i.stroke(),i.setLineDash([])),e.guesses.forEach((l,c)=>{const h=Zn-1-c,u=fr(h),d=l.word==="·····";for(let p=0;p<5;p++){const g=ps(p);if(d){i.fillStyle="#0c0620",lt(i,g,u,kt,_t,6),i.fill(),i.fillStyle=Z.dim,i.globalAlpha=.5,i.font=`700 14px ${Se}`,i.textAlign="center",i.textBaseline="middle",i.fillText("×",g+kt/2,u+_t/2),i.globalAlpha=1;continue}const y=l.word[p],m=(n-l.at-p*Jc)/Qc;i.fillStyle=Z.empty,lt(i,g,u,kt,_t,6),i.fill(),m<0?an(i,g,u,kt,_t,y,yn[y],"wood"):m<1?an(i,g,u,kt,_t,y,yn[y],m<.5?"wood":l.res[p],{scaleY:Math.abs(Math.cos(Math.PI*m))}):an(i,g,u,kt,_t,y,yn[y],l.res[p],{glow:s&&l.res[p]==="hit"})}i.fillStyle=Z.dim,i.font=`700 9px ${Se}`,i.textAlign="left",i.textBaseline="middle",i.fillText(`+${l.pts}`,2,u+_t/2)}),!e.over){const l=fr(a),c=(n-e.rejectedAt)/eh;i.save(),c>=0&&c<1&&i.translate(Math.sin(c*46)*6*(1-c),0);for(let h=0;h<5;h++)if(e.cur[h]!==void 0){const u=So(e,e.cur[h]).ch;an(i,ps(h),l,kt,_t,u,yn[u],"wood")}for(const h of e.reveals)e.cur[h]===void 0&&(i.strokeStyle=Z.good,i.lineWidth=2,i.setLineDash([5,4]),lt(i,ps(h)+1,l+1,kt-2,_t-2,6),i.stroke(),i.setLineDash([]),i.fillStyle=Z.good,i.globalAlpha=.55,i.font=`800 20px ${Se}`,i.textAlign="center",i.textBaseline="middle",i.fillText(e.secret[h].toUpperCase(),ps(h)+kt/2,l+_t/2+1),i.globalAlpha=1);i.strokeStyle=e.pending?Z.bad:"#ff5ccb",i.lineWidth=2.5,i.shadowColor="#ff5ccb",i.shadowBlur=s?10:0,lt(i,pi-4,l-3,5*kt+4*br+8,_t+6,8),i.stroke(),i.shadowBlur=0,t.falling&&(i.fillStyle="rgba(255,92,203,0.85)",i.fillRect(pi-4,l+_t+3,(5*kt+4*br+8)*t.progress,2.5)),i.restore()}const o=pi+Zn*(_t+Rr)-Rr+22;if(i.textAlign="center",i.textBaseline="middle",i.font=`500 13px ${Se}`,i.fillStyle=e.tone==="good"?Z.good:e.tone==="bad"?Z.bad:Z.dim,i.fillText(e.message,dr/2,o),e.clue&&(i.fillStyle=Z.wood,i.font=`500 12px ${Se}`,i.fillText(`Hint: ${e.clue}`,dr/2,o+22)),i.font=`600 12px ${Se}`,!e.over&&e.cur.length===5){const l=Vc(e),c=mi.has(l),h=c?Mo(l,e.pm[a]):0;i.fillStyle=c?"#ffd0f4":Z.bad,i.fillText(c?`${l.toUpperCase()} is worth ${h} in row ${a+1}  +${t.bonus()} drop`:`${l.toUpperCase()} isn't a word: a probe, 0 points`,dr/2,o+44)}else e.over||(i.fillStyle=Z.dim,i.globalAlpha=.8,i.font=`500 11px ${Se}`,i.fillText(t.falling?`Row ${a+1} of ${r}. PLAY early: +${Ms} per row left.`:"Practice: the row does not fall.",dr/2,o+44),i.globalAlpha=1)}const Oi=16,p_=344,m_=(i,e,t)=>{const n=[];let s="";for(const r of e.split(" ")){const a=s?`${s} ${r}`:r;i.measureText(a).width>t&&s?(n.push(s),s=r):s=a}return s&&n.push(s),n};function g_(i,e=!1){let t=Oi;i.textAlign="left",i.textBaseline="alphabetic";const n=r=>{i.fillStyle=Z.wood,i.font=`800 13px ${Se}`,i.fillText(r,Oi,t+12),t+=22},s=(r,a=Z.text)=>{i.fillStyle=a,i.font=`500 13px ${Se}`;for(const o of m_(i,r,p_-2*Oi))i.fillText(o,Oi,t+12),t+=18;t+=8};return e?(i.fillStyle=Z.text,i.font=`800 24px ${Se}`,i.fillText("Drop",Oi,t+22),t+=38,n("THE IDEA"),s("Find the secret word. The row you type in FALLS down the well over premium squares that differ row by row, and a word scores on the row it is in when you press PLAY."),n("EACH PLAY"),s("Tap tiles (or type), then PLAY. Green is the right spot, amber is in the word, dark is not in it. Not a word? PLAY again plays it as a 0-point probe."),n("THE FALL"),s("A row full of DL, TL and DW under your best letters is worth waiting for, but wait too long and the row lands. The dashed outline is where.",Z.near),n("POINTS"),s("Tile values with that row’s premium squares. PLAY while rows are still to fall for a DROP BONUS of 4 per row left; the line under the well shows what your word is worth now."),n("THE STACK"),s("Every play joins the stack, so each play gets less room and time. A row that lands with five tiles plays itself; with fewer, the play is lost.",Z.good),n("EVERY ROUND"),s("Each round falls 15% faster, with a bigger rack, fewer plays and dearer hints.",Z.near),t):(i.fillStyle=Z.text,i.font=`800 24px ${Se}`,i.fillText("Drop",Oi,t+22),t+=38,n("THE IDEA"),s("Find the secret word, but the row you are typing in FALLS down the well, one row at a time, over premium squares that are different in every row. A word scores on the row it is in when you press PLAY."),n("EACH PLAY"),s("Tap tiles (or type) to build a word in the falling row, then press PLAY. Colours work as before: green is the right spot, amber is in the word, dark is not in it. Not a word? PLAY again plays it as a 0-point probe."),n("THE FALL"),s("Watch the rows go by. A row full of DL, TL and DW under your best letters is worth waiting for, but wait too long and the row lands. The dashed outline is where it lands.",Z.near),n("POINTS"),s("Tile values, with the premium squares of the row you are in. Press PLAY while rows are still to fall and you earn a DROP BONUS of 4 per row left. The line under the well shows what your word is worth right now."),n("THE STACK"),s("Every play joins the stack at the bottom, so the free space above shrinks and each play gives you less time. If the row lands with five tiles it plays by itself; with fewer, the play is lost.",Z.good),n("EVERY ROUND FALLS FASTER"),s("Each round the rows fall 15% faster, and the usual things tighten: a bigger rack, fewer plays, hints that cost more and run out.",Z.near),t)}const is=new URLSearchParams(location.search),th=matchMedia("(prefers-reduced-motion: reduce)").matches,ss=matchMedia("(max-width: 720px), (pointer: coarse)").matches,y_=Number(is.get("curv")??(ss?0:10)),__=Number(is.get("winms")??3200),v_=!ss&&!th&&is.get("float")!=="0",Ot=new ly({container:document.getElementById("stage"),controls:(i,e)=>{const t=new Fg(i,e);return t.enableRotate=!1,t.enablePan=!1,t.zoomToCursor=!1,t.minDistance=.9,t.maxDistance=14,t.zoomSpeed=.8,t},cameraPosition:[0,0,5.5],background:Bc,onPanelControl:(i,e)=>{e==="maximize"&&Ts()},onPanelActivate:()=>Ts(),barStyle:"cockpit",barColors:{bg:"#10062a",bgFocused:"#1a0b3d",line:"#4a2b86",lineFocused:"#ff5ccb",text:"#b79bff",textFocused:"#f2e9ff",box:"#4a2b86",boxFocused:"#7a3fd0",accent:"#ff5ccb",accentText:"#fff0fb",title:"#ff9ee6",titleFocused:"#ffd0f4"}}),_i=dy(Ot.scene,{reduceMotion:th}),nh=Number(is.get("tick")??3e3),b_=840,ht=l_(is,x_,w_,()=>_i.pulse(),{rows:Zn,playRow:()=>Es.row,afterPlay:(i,e)=>{if(i.pts===0||!(nh>0))return null;const t=Zn-(ht.game.guesses.length-1),n=Math.max(0,t-1-e);return n?{bonus:n*Ms,text:`DROP  ${n} row${n>1?"s":""} to spare  +${n*Ms}`}:null}}),Es=h_(()=>ht.game,nh,i=>ht.timeout(i)),Ye=o_(ht,{onRack:i=>{Ye.popup||ht.act(i)},onMenu:i=>ih(i),onAgain:()=>{ht.newPuzzle()},onCta:i=>{i==="start"?(Ye.goto(3),Ye.setCta("play")):(Ye.setCta(null),Ye.goto(0))},onZoom:i=>sh(i)},{height:b_,play:{height:u_,draw:(i,e,t)=>f_(i,ht.game,Es,e,t),animating:()=>d_(ht.game,Es,performance.now())},rules:i=>{g_(i,!0)}});let ic=0;function x_(){ht.serial!==ic&&(ic=ht.serial,M_()),!ht.game.over&&Ye.popup==="result"&&Ye.close(),ht.game.over||_i.warp(!1),Ye.redraw()}function w_(i){const e=ht.game;i==="won"&&_i.warp(!0),setTimeout(()=>{ht.game===e&&(_i.warp(!1),Ye.goto(0,!0),Ye.open("result"))},i==="won"?__:900)}const S_=Object.fromEntries(dn.map((i,e)=>[i.id,e]));function M_(){Ye.close(),Ye.setCta("play"),Ye.goto(3,!0)}function ih(i){i==="view"?Dr():i==="maximize"?Ts():i==="new"?ht.newPuzzle():i==="restart"?ht.restart():Ye.goto(S_[i])}const E_="#7a3fd0";Ot.addPanel({id:"deck",title:"Tilewise · Drop",content:Ye,position:[0,.05,0],look:{curvature:y_},border:ss?!1:E_,controls:["maximize"],movable:!1});const Cr=Ot.panels.get("deck");let jn=null;function Ts(){if(jn){const e=jn.back;jn=null,document.body.classList.remove("maxed"),Ot.flyTo(e,700);return}const i=Ot.framePose(["deck"],{margin:.02});i&&(jn={back:Ot.getCameraPose()},document.body.classList.add("maxed"),Ot.flyTo(i,700))}function sh(i){const e=Ot.camera.position,t=e.z-Cr.group.position.z,n=Cr.group.position.z+Math.min(14,Math.max(1.3,t*Math.exp(i*.0012)));jn=null,document.body.classList.remove("maxed"),Ot.setCameraPose({position:[e.x,e.y,n],target:[e.x,e.y,n-1]})}const Dr=()=>{jn=null,document.body.classList.remove("maxed");const i=Ot.framePose(["deck"],{margin:ss?.02:.22});i&&Ot.flyTo(i,800)};Dr();is.get("skip")!=="1"&&(Ye.goto(4,!0),Ye.setCta("start"));let ga=null;if(!ss){const i=document.createElement("canvas");i.width=i.height=128;const e=i.getContext("2d"),t=e.createRadialGradient(64,64,0,64,64,64);t.addColorStop(0,"rgba(255,92,203,0.9)"),t.addColorStop(.45,"rgba(255,92,203,0.25)"),t.addColorStop(1,"rgba(255,92,203,0)"),e.fillStyle=t,e.fillRect(0,0,128,128),ga=new Ct(new Dt(2.6,1.1).rotateX(-Math.PI/2),new Kn({map:new Ln(i),transparent:!0,depthWrite:!1,blending:bs,fog:!1,opacity:.55})),ga.position.set(0,zc+.02,0),Ot.scene.add(ga)}let sc=performance.now();const rh=i=>{const e=i-sc;_i.update(Math.min(.05,e/1e3)),sc=i,Ye.page===0&&Ye.cta&&Ye.setCta(null),Es.update(e,Ye.page===0&&!Ye.popup&&!document.hidden&&!ht.game.over),v_&&(Cr.group.rotation.y=Math.sin(i/1e3*.3)*.035),Ot.invalidate(),requestAnimationFrame(rh)};requestAnimationFrame(rh);window.addEventListener("keydown",i=>{if(!(i.metaKey||i.ctrlKey||i.altKey)){if(Ye.popup){i.key==="Escape"?Ye.close():i.key==="Enter"&&Ye.popup==="result"&&(i.preventDefault(),ht.newPuzzle(),Ye.close());return}if(i.key==="Enter"&&Ye.pressCta()){i.preventDefault();return}if(i.key==="Escape")jn?Ts():Ye.page!==0?Ye.goto(0):Dr();else if(i.key==="ArrowRight")Ye.next();else if(i.key==="ArrowLeft")Ye.prev();else{if(Ye.page!==0)return;i.key==="Enter"?(i.preventDefault(),ht.submit()):i.key==="Backspace"?ht.undo():/^[a-z]$/i.test(i.key)&&ht.letter(i.key.toLowerCase())}}});window.__tilewise4={stage:Ot,deck:Ye,session:ht,drop:Es,get serial(){return ht.serial},backdrop:_i,appMode:ss,frame:Dr,command:ih,panel:Cr,toggleMax:Ts,zoomBy:sh,get maxed(){return!!jn},get warping(){return _i.warping},rules:{VALID:mi,answers:Tr,difficulty:Ar,tickFor:Zc,WELL_ROWS:Zn,DROP_PER_ROW:Ms,scoreWord:Mo}};
