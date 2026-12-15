var qc=Object.defineProperty;var jc=(i,e,t)=>e in i?qc(i,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):i[e]=t;var J=(i,e,t)=>jc(i,typeof e!="symbol"?e+"":e,t);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Za="170",Oi={ROTATE:0,DOLLY:1,PAN:2},Ui={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Yc=0,xo=1,$c=2,ql=1,Kc=2,Sn=3,Pn=0,Ft=1,pn=2,Xn=0,zi=1,fs=2,wo=3,So=4,Zc=5,ri=100,Jc=101,Qc=102,eh=103,th=104,nh=200,ih=201,sh=202,rh=203,aa=204,oa=205,ah=206,oh=207,lh=208,ch=209,hh=210,uh=211,dh=212,fh=213,ph=214,la=0,ca=1,ha=2,Gi=3,ua=4,da=5,fa=6,pa=7,jl=0,mh=1,gh=2,qn=0,yh=1,_h=2,vh=3,bh=4,xh=5,wh=6,Sh=7,Yl=300,Vi=301,Wi=302,ma=303,ga=304,_r=306,ya=1e3,oi=1001,_a=1002,rn=1003,Mh=1004,Ts=1005,qt=1006,Mr=1007,Vn=1008,kn=1009,$l=1010,Kl=1011,ps=1012,Ja=1013,ui=1014,Tn=1015,vs=1016,Qa=1017,eo=1018,Xi=1020,Zl=35902,Jl=1021,Ql=1022,sn=1023,ec=1024,tc=1025,Bi=1026,qi=1027,nc=1028,to=1029,ic=1030,no=1031,io=1033,sr=33776,rr=33777,ar=33778,or=33779,va=35840,ba=35841,xa=35842,wa=35843,Sa=36196,Ma=37492,Ea=37496,Ta=37808,Aa=37809,Ra=37810,Ca=37811,Pa=37812,ka=37813,Da=37814,La=37815,Ua=37816,Ia=37817,Na=37818,Fa=37819,Oa=37820,za=37821,lr=36492,Ba=36494,Ha=36495,sc=36283,Ga=36284,Va=36285,Wa=36286,Eh=3200,Th=3201,Ah=0,Rh=1,Gn="",bt="srgb",Yi="srgb-linear",vr="linear",Qe="srgb",gi=7680,Mo=519,Ch=512,Ph=513,kh=514,rc=515,Dh=516,Lh=517,Uh=518,Ih=519,Eo=35044,To="300 es",An=2e3,hr=2001;class pi{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const s=this._listeners[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const n=this._listeners[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}}const St=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Ao=1234567;const us=Math.PI/180,ms=180/Math.PI;function $i(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(St[i&255]+St[i>>8&255]+St[i>>16&255]+St[i>>24&255]+"-"+St[e&255]+St[e>>8&255]+"-"+St[e>>16&15|64]+St[e>>24&255]+"-"+St[t&63|128]+St[t>>8&255]+"-"+St[t>>16&255]+St[t>>24&255]+St[n&255]+St[n>>8&255]+St[n>>16&255]+St[n>>24&255]).toLowerCase()}function Tt(i,e,t){return Math.max(e,Math.min(t,i))}function so(i,e){return(i%e+e)%e}function Nh(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Fh(i,e,t){return i!==e?(t-i)/(e-i):0}function ds(i,e,t){return(1-t)*i+t*e}function Oh(i,e,t,n){return ds(i,e,1-Math.exp(-t*n))}function zh(i,e=1){return e-Math.abs(so(i,e*2)-e)}function Bh(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Hh(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Gh(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Vh(i,e){return i+Math.random()*(e-i)}function Wh(i){return i*(.5-Math.random())}function Xh(i){i!==void 0&&(Ao=i);let e=Ao+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function qh(i){return i*us}function jh(i){return i*ms}function Yh(i){return(i&i-1)===0&&i!==0}function $h(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Kh(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Zh(i,e,t,n,s){const r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),h=a((e+n)/2),u=r((e-n)/2),p=a((e-n)/2),m=r((n-e)/2),y=a((n-e)/2);switch(s){case"XYX":i.set(o*h,l*u,l*p,o*c);break;case"YZY":i.set(l*p,o*h,l*u,o*c);break;case"ZXZ":i.set(l*u,l*p,o*h,o*c);break;case"XZX":i.set(o*h,l*y,l*m,o*c);break;case"YXY":i.set(l*m,o*h,l*y,o*c);break;case"ZYZ":i.set(l*y,l*m,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Li(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Rt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const Xa={DEG2RAD:us,RAD2DEG:ms,generateUUID:$i,clamp:Tt,euclideanModulo:so,mapLinear:Nh,inverseLerp:Fh,lerp:ds,damp:Oh,pingpong:zh,smoothstep:Bh,smootherstep:Hh,randInt:Gh,randFloat:Vh,randFloatSpread:Wh,seededRandom:Xh,degToRad:qh,radToDeg:jh,isPowerOfTwo:Yh,ceilPowerOfTwo:$h,floorPowerOfTwo:Kh,setQuaternionFromProperEuler:Zh,normalize:Rt,denormalize:Li};class Ie{constructor(e=0,t=0){Ie.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Tt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class De{constructor(e,t,n,s,r,a,o,l,c){De.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){const h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],p=n[2],m=n[5],y=n[8],_=s[0],g=s[3],f=s[6],M=s[1],A=s[4],b=s[7],O=s[2],R=s[5],T=s[8];return r[0]=a*_+o*M+l*O,r[3]=a*g+o*A+l*R,r[6]=a*f+o*b+l*T,r[1]=c*_+h*M+u*O,r[4]=c*g+h*A+u*R,r[7]=c*f+h*b+u*T,r[2]=p*_+m*M+y*O,r[5]=p*g+m*A+y*R,r[8]=p*f+m*b+y*T,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,p=o*l-h*r,m=c*r-a*l,y=t*u+n*p+s*m;if(y===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/y;return e[0]=u*_,e[1]=(s*c-h*n)*_,e[2]=(o*n-s*a)*_,e[3]=p*_,e[4]=(h*t-s*l)*_,e[5]=(s*r-o*t)*_,e[6]=m*_,e[7]=(n*l-c*t)*_,e[8]=(a*t-n*r)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Er.makeScale(e,t)),this}rotate(e){return this.premultiply(Er.makeRotation(-e)),this}translate(e,t){return this.premultiply(Er.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Er=new De;function ac(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function ur(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Jh(){const i=ur("canvas");return i.style.display="block",i}const Ro={};function ls(i){i in Ro||(Ro[i]=!0,console.warn(i))}function Qh(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function eu(i){const e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function tu(i){const e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const qe={enabled:!0,workingColorSpace:Yi,spaces:{},convert:function(i,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===Qe&&(i.r=Rn(i.r),i.g=Rn(i.g),i.b=Rn(i.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(i.applyMatrix3(this.spaces[e].toXYZ),i.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===Qe&&(i.r=Hi(i.r),i.g=Hi(i.g),i.b=Hi(i.b))),i},fromWorkingColorSpace:function(i,e){return this.convert(i,this.workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Gn?vr:this.spaces[i].transfer},getLuminanceCoefficients:function(i,e=this.workingColorSpace){return i.fromArray(this.spaces[e].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,e,t){return i.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Rn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Hi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}const Co=[.64,.33,.3,.6,.15,.06],Po=[.2126,.7152,.0722],ko=[.3127,.329],Do=new De().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Lo=new De().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);qe.define({[Yi]:{primaries:Co,whitePoint:ko,transfer:vr,toXYZ:Do,fromXYZ:Lo,luminanceCoefficients:Po,workingColorSpaceConfig:{unpackColorSpace:bt},outputColorSpaceConfig:{drawingBufferColorSpace:bt}},[bt]:{primaries:Co,whitePoint:ko,transfer:Qe,toXYZ:Do,fromXYZ:Lo,luminanceCoefficients:Po,outputColorSpaceConfig:{drawingBufferColorSpace:bt}}});let yi;class nu{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{yi===void 0&&(yi=ur("canvas")),yi.width=e.width,yi.height=e.height;const n=yi.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=yi}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=ur("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Rn(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Rn(t[n]/255)*255):t[n]=Rn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let iu=0;class oc{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:iu++}),this.uuid=$i(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Tr(s[a].image)):r.push(Tr(s[a]))}else r=Tr(s);n.url=r}return t||(e.images[this.uuid]=n),n}}function Tr(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?nu.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let su=0;class kt extends pi{constructor(e=kt.DEFAULT_IMAGE,t=kt.DEFAULT_MAPPING,n=oi,s=oi,r=qt,a=Vn,o=sn,l=kn,c=kt.DEFAULT_ANISOTROPY,h=Gn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:su++}),this.uuid=$i(),this.name="",this.source=new oc(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ie(0,0),this.repeat=new Ie(1,1),this.center=new Ie(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new De,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Yl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ya:e.x=e.x-Math.floor(e.x);break;case oi:e.x=e.x<0?0:1;break;case _a:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ya:e.y=e.y-Math.floor(e.y);break;case oi:e.y=e.y<0?0:1;break;case _a:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}kt.DEFAULT_IMAGE=null;kt.DEFAULT_MAPPING=Yl;kt.DEFAULT_ANISOTROPY=1;class ft{constructor(e=0,t=0,n=0,s=1){ft.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r;const l=e.elements,c=l[0],h=l[4],u=l[8],p=l[1],m=l[5],y=l[9],_=l[2],g=l[6],f=l[10];if(Math.abs(h-p)<.01&&Math.abs(u-_)<.01&&Math.abs(y-g)<.01){if(Math.abs(h+p)<.1&&Math.abs(u+_)<.1&&Math.abs(y+g)<.1&&Math.abs(c+m+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const A=(c+1)/2,b=(m+1)/2,O=(f+1)/2,R=(h+p)/4,T=(u+_)/4,C=(y+g)/4;return A>b&&A>O?A<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(A),s=R/n,r=T/n):b>O?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=R/s,r=C/s):O<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(O),n=T/r,s=C/r),this.set(n,s,r,t),this}let M=Math.sqrt((g-y)*(g-y)+(u-_)*(u-_)+(p-h)*(p-h));return Math.abs(M)<.001&&(M=1),this.x=(g-y)/M,this.y=(u-_)/M,this.z=(p-h)/M,this.w=Math.acos((c+m+f-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class ru extends pi{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new ft(0,0,e,t),this.scissorTest=!1,this.viewport=new ft(0,0,e,t);const s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:qt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new kt(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new oc(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class di extends ru{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class lc extends kt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=rn,this.minFilter=rn,this.wrapR=oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class au extends kt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=rn,this.minFilter=rn,this.wrapR=oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class mn{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3];const p=r[a+0],m=r[a+1],y=r[a+2],_=r[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(o===1){e[t+0]=p,e[t+1]=m,e[t+2]=y,e[t+3]=_;return}if(u!==_||l!==p||c!==m||h!==y){let g=1-o;const f=l*p+c*m+h*y+u*_,M=f>=0?1:-1,A=1-f*f;if(A>Number.EPSILON){const O=Math.sqrt(A),R=Math.atan2(O,f*M);g=Math.sin(g*R)/O,o=Math.sin(o*R)/O}const b=o*M;if(l=l*g+p*b,c=c*g+m*b,h=h*g+y*b,u=u*g+_*b,g===1-o){const O=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=O,c*=O,h*=O,u*=O}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){const o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],p=r[a+1],m=r[a+2],y=r[a+3];return e[t]=o*y+h*u+l*m-c*p,e[t+1]=l*y+h*p+c*u-o*m,e[t+2]=c*y+h*m+o*p-l*u,e[t+3]=h*y-o*u-l*p-c*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),p=l(n/2),m=l(s/2),y=l(r/2);switch(a){case"XYZ":this._x=p*h*u+c*m*y,this._y=c*m*u-p*h*y,this._z=c*h*y+p*m*u,this._w=c*h*u-p*m*y;break;case"YXZ":this._x=p*h*u+c*m*y,this._y=c*m*u-p*h*y,this._z=c*h*y-p*m*u,this._w=c*h*u+p*m*y;break;case"ZXY":this._x=p*h*u-c*m*y,this._y=c*m*u+p*h*y,this._z=c*h*y+p*m*u,this._w=c*h*u-p*m*y;break;case"ZYX":this._x=p*h*u-c*m*y,this._y=c*m*u+p*h*y,this._z=c*h*y-p*m*u,this._w=c*h*u+p*m*y;break;case"YZX":this._x=p*h*u+c*m*y,this._y=c*m*u+p*h*y,this._z=c*h*y-p*m*u,this._w=c*h*u-p*m*y;break;case"XZY":this._x=p*h*u-c*m*y,this._y=c*m*u-p*h*y,this._z=c*h*y+p*m*u,this._w=c*h*u+p*m*y;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],p=n+o+u;if(p>0){const m=.5/Math.sqrt(p+1);this._w=.25/m,this._x=(h-l)*m,this._y=(r-c)*m,this._z=(a-s)*m}else if(n>o&&n>u){const m=2*Math.sqrt(1+n-o-u);this._w=(h-l)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+c)/m}else if(o>u){const m=2*Math.sqrt(1+o-n-u);this._w=(r-c)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(l+h)/m}else{const m=2*Math.sqrt(1+u-n-o);this._w=(a-s)/m,this._x=(r+c)/m,this._y=(l+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Tt(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,s=this._y,r=this._z,a=this._w;let o=a*e._w+n*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;const l=1-o*o;if(l<=Number.EPSILON){const m=1-t;return this._w=m*a+t*this._w,this._x=m*n+t*this._x,this._y=m*s+t*this._y,this._z=m*r+t*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-t)*h)/c,p=Math.sin(t*h)/c;return this._w=a*u+this._w*p,this._x=n*u+this._x*p,this._y=s*u+this._y*p,this._z=r*u+this._z*p,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class D{constructor(e=0,t=0,n=0){D.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Uo.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Uo.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),u=2*(r*n-a*t);return this.x=t+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ar.copy(this).projectOnVector(e),this.sub(Ar)}reflect(e){return this.sub(Ar.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Tt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ar=new D,Uo=new mn;class bs{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Kt.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Kt.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Kt.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Kt):Kt.fromBufferAttribute(r,a),Kt.applyMatrix4(e.matrixWorld),this.expandByPoint(Kt);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),As.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),As.copy(n.boundingBox)),As.applyMatrix4(e.matrixWorld),this.union(As)}const s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Kt),Kt.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ts),Rs.subVectors(this.max,ts),_i.subVectors(e.a,ts),vi.subVectors(e.b,ts),bi.subVectors(e.c,ts),Nn.subVectors(vi,_i),Fn.subVectors(bi,vi),$n.subVectors(_i,bi);let t=[0,-Nn.z,Nn.y,0,-Fn.z,Fn.y,0,-$n.z,$n.y,Nn.z,0,-Nn.x,Fn.z,0,-Fn.x,$n.z,0,-$n.x,-Nn.y,Nn.x,0,-Fn.y,Fn.x,0,-$n.y,$n.x,0];return!Rr(t,_i,vi,bi,Rs)||(t=[1,0,0,0,1,0,0,0,1],!Rr(t,_i,vi,bi,Rs))?!1:(Cs.crossVectors(Nn,Fn),t=[Cs.x,Cs.y,Cs.z],Rr(t,_i,vi,bi,Rs))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Kt).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Kt).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(_n[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),_n[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),_n[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),_n[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),_n[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),_n[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),_n[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),_n[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(_n),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const _n=[new D,new D,new D,new D,new D,new D,new D,new D],Kt=new D,As=new bs,_i=new D,vi=new D,bi=new D,Nn=new D,Fn=new D,$n=new D,ts=new D,Rs=new D,Cs=new D,Kn=new D;function Rr(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Kn.fromArray(i,r);const o=s.x*Math.abs(Kn.x)+s.y*Math.abs(Kn.y)+s.z*Math.abs(Kn.z),l=e.dot(Kn),c=t.dot(Kn),h=n.dot(Kn);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const ou=new bs,ns=new D,Cr=new D;class xs{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):ou.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ns.subVectors(e,this.center);const t=ns.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(ns,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Cr.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ns.copy(e.center).add(Cr)),this.expandByPoint(ns.copy(e.center).sub(Cr))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const vn=new D,Pr=new D,Ps=new D,On=new D,kr=new D,ks=new D,Dr=new D;class ws{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,vn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=vn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(vn.copy(this.origin).addScaledVector(this.direction,t),vn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Pr.copy(e).add(t).multiplyScalar(.5),Ps.copy(t).sub(e).normalize(),On.copy(this.origin).sub(Pr);const r=e.distanceTo(t)*.5,a=-this.direction.dot(Ps),o=On.dot(this.direction),l=-On.dot(Ps),c=On.lengthSq(),h=Math.abs(1-a*a);let u,p,m,y;if(h>0)if(u=a*l-o,p=a*o-l,y=r*h,u>=0)if(p>=-y)if(p<=y){const _=1/h;u*=_,p*=_,m=u*(u+a*p+2*o)+p*(a*u+p+2*l)+c}else p=r,u=Math.max(0,-(a*p+o)),m=-u*u+p*(p+2*l)+c;else p=-r,u=Math.max(0,-(a*p+o)),m=-u*u+p*(p+2*l)+c;else p<=-y?(u=Math.max(0,-(-a*r+o)),p=u>0?-r:Math.min(Math.max(-r,-l),r),m=-u*u+p*(p+2*l)+c):p<=y?(u=0,p=Math.min(Math.max(-r,-l),r),m=p*(p+2*l)+c):(u=Math.max(0,-(a*r+o)),p=u>0?r:Math.min(Math.max(-r,-l),r),m=-u*u+p*(p+2*l)+c);else p=a>0?-r:r,u=Math.max(0,-(a*p+o)),m=-u*u+p*(p+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Pr).addScaledVector(Ps,p),m}intersectSphere(e,t){vn.subVectors(e.center,this.origin);const n=vn.dot(this.direction),s=vn.dot(vn)-n*n,r=e.radius*e.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,p=this.origin;return c>=0?(n=(e.min.x-p.x)*c,s=(e.max.x-p.x)*c):(n=(e.max.x-p.x)*c,s=(e.min.x-p.x)*c),h>=0?(r=(e.min.y-p.y)*h,a=(e.max.y-p.y)*h):(r=(e.max.y-p.y)*h,a=(e.min.y-p.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-p.z)*u,l=(e.max.z-p.z)*u):(o=(e.max.z-p.z)*u,l=(e.min.z-p.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,vn)!==null}intersectTriangle(e,t,n,s,r){kr.subVectors(t,e),ks.subVectors(n,e),Dr.crossVectors(kr,ks);let a=this.direction.dot(Dr),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;On.subVectors(this.origin,e);const l=o*this.direction.dot(ks.crossVectors(On,ks));if(l<0)return null;const c=o*this.direction.dot(kr.cross(On));if(c<0||l+c>a)return null;const h=-o*On.dot(Dr);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ot{constructor(e,t,n,s,r,a,o,l,c,h,u,p,m,y,_,g){ot.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,u,p,m,y,_,g)}set(e,t,n,s,r,a,o,l,c,h,u,p,m,y,_,g){const f=this.elements;return f[0]=e,f[4]=t,f[8]=n,f[12]=s,f[1]=r,f[5]=a,f[9]=o,f[13]=l,f[2]=c,f[6]=h,f[10]=u,f[14]=p,f[3]=m,f[7]=y,f[11]=_,f[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ot().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,s=1/xi.setFromMatrixColumn(e,0).length(),r=1/xi.setFromMatrixColumn(e,1).length(),a=1/xi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){const p=a*h,m=a*u,y=o*h,_=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=m+y*c,t[5]=p-_*c,t[9]=-o*l,t[2]=_-p*c,t[6]=y+m*c,t[10]=a*l}else if(e.order==="YXZ"){const p=l*h,m=l*u,y=c*h,_=c*u;t[0]=p+_*o,t[4]=y*o-m,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=m*o-y,t[6]=_+p*o,t[10]=a*l}else if(e.order==="ZXY"){const p=l*h,m=l*u,y=c*h,_=c*u;t[0]=p-_*o,t[4]=-a*u,t[8]=y+m*o,t[1]=m+y*o,t[5]=a*h,t[9]=_-p*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const p=a*h,m=a*u,y=o*h,_=o*u;t[0]=l*h,t[4]=y*c-m,t[8]=p*c+_,t[1]=l*u,t[5]=_*c+p,t[9]=m*c-y,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const p=a*l,m=a*c,y=o*l,_=o*c;t[0]=l*h,t[4]=_-p*u,t[8]=y*u+m,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=m*u+y,t[10]=p-_*u}else if(e.order==="XZY"){const p=a*l,m=a*c,y=o*l,_=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=p*u+_,t[5]=a*h,t[9]=m*u-y,t[2]=y*u-m,t[6]=o*h,t[10]=_*u+p}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(lu,e,cu)}lookAt(e,t,n){const s=this.elements;return zt.subVectors(e,t),zt.lengthSq()===0&&(zt.z=1),zt.normalize(),zn.crossVectors(n,zt),zn.lengthSq()===0&&(Math.abs(n.z)===1?zt.x+=1e-4:zt.z+=1e-4,zt.normalize(),zn.crossVectors(n,zt)),zn.normalize(),Ds.crossVectors(zt,zn),s[0]=zn.x,s[4]=Ds.x,s[8]=zt.x,s[1]=zn.y,s[5]=Ds.y,s[9]=zt.y,s[2]=zn.z,s[6]=Ds.z,s[10]=zt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],p=n[9],m=n[13],y=n[2],_=n[6],g=n[10],f=n[14],M=n[3],A=n[7],b=n[11],O=n[15],R=s[0],T=s[4],C=s[8],S=s[12],d=s[1],w=s[5],I=s[9],P=s[13],N=s[2],q=s[6],W=s[10],V=s[14],G=s[3],ie=s[7],ue=s[11],ve=s[15];return r[0]=a*R+o*d+l*N+c*G,r[4]=a*T+o*w+l*q+c*ie,r[8]=a*C+o*I+l*W+c*ue,r[12]=a*S+o*P+l*V+c*ve,r[1]=h*R+u*d+p*N+m*G,r[5]=h*T+u*w+p*q+m*ie,r[9]=h*C+u*I+p*W+m*ue,r[13]=h*S+u*P+p*V+m*ve,r[2]=y*R+_*d+g*N+f*G,r[6]=y*T+_*w+g*q+f*ie,r[10]=y*C+_*I+g*W+f*ue,r[14]=y*S+_*P+g*V+f*ve,r[3]=M*R+A*d+b*N+O*G,r[7]=M*T+A*w+b*q+O*ie,r[11]=M*C+A*I+b*W+O*ue,r[15]=M*S+A*P+b*V+O*ve,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],p=e[10],m=e[14],y=e[3],_=e[7],g=e[11],f=e[15];return y*(+r*l*u-s*c*u-r*o*p+n*c*p+s*o*m-n*l*m)+_*(+t*l*m-t*c*p+r*a*p-s*a*m+s*c*h-r*l*h)+g*(+t*c*u-t*o*m-r*a*u+n*a*m+r*o*h-n*c*h)+f*(-s*o*h-t*l*u+t*o*p+s*a*u-n*a*p+n*l*h)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],p=e[10],m=e[11],y=e[12],_=e[13],g=e[14],f=e[15],M=u*g*c-_*p*c+_*l*m-o*g*m-u*l*f+o*p*f,A=y*p*c-h*g*c-y*l*m+a*g*m+h*l*f-a*p*f,b=h*_*c-y*u*c+y*o*m-a*_*m-h*o*f+a*u*f,O=y*u*l-h*_*l-y*o*p+a*_*p+h*o*g-a*u*g,R=t*M+n*A+s*b+r*O;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const T=1/R;return e[0]=M*T,e[1]=(_*p*r-u*g*r-_*s*m+n*g*m+u*s*f-n*p*f)*T,e[2]=(o*g*r-_*l*r+_*s*c-n*g*c-o*s*f+n*l*f)*T,e[3]=(u*l*r-o*p*r-u*s*c+n*p*c+o*s*m-n*l*m)*T,e[4]=A*T,e[5]=(h*g*r-y*p*r+y*s*m-t*g*m-h*s*f+t*p*f)*T,e[6]=(y*l*r-a*g*r-y*s*c+t*g*c+a*s*f-t*l*f)*T,e[7]=(a*p*r-h*l*r+h*s*c-t*p*c-a*s*m+t*l*m)*T,e[8]=b*T,e[9]=(y*u*r-h*_*r-y*n*m+t*_*m+h*n*f-t*u*f)*T,e[10]=(a*_*r-y*o*r+y*n*c-t*_*c-a*n*f+t*o*f)*T,e[11]=(h*o*r-a*u*r-h*n*c+t*u*c+a*n*m-t*o*m)*T,e[12]=O*T,e[13]=(h*_*s-y*u*s+y*n*p-t*_*p-h*n*g+t*u*g)*T,e[14]=(y*o*s-a*_*s-y*n*l+t*_*l+a*n*g-t*o*g)*T,e[15]=(a*u*s-h*o*s+h*n*l-t*u*l-a*n*p+t*o*p)*T,this}scale(e){const t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,u=o+o,p=r*c,m=r*h,y=r*u,_=a*h,g=a*u,f=o*u,M=l*c,A=l*h,b=l*u,O=n.x,R=n.y,T=n.z;return s[0]=(1-(_+f))*O,s[1]=(m+b)*O,s[2]=(y-A)*O,s[3]=0,s[4]=(m-b)*R,s[5]=(1-(p+f))*R,s[6]=(g+M)*R,s[7]=0,s[8]=(y+A)*T,s[9]=(g-M)*T,s[10]=(1-(p+_))*T,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;let r=xi.set(s[0],s[1],s[2]).length();const a=xi.set(s[4],s[5],s[6]).length(),o=xi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Zt.copy(this);const c=1/r,h=1/a,u=1/o;return Zt.elements[0]*=c,Zt.elements[1]*=c,Zt.elements[2]*=c,Zt.elements[4]*=h,Zt.elements[5]*=h,Zt.elements[6]*=h,Zt.elements[8]*=u,Zt.elements[9]*=u,Zt.elements[10]*=u,t.setFromRotationMatrix(Zt),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,s,r,a,o=An){const l=this.elements,c=2*r/(t-e),h=2*r/(n-s),u=(t+e)/(t-e),p=(n+s)/(n-s);let m,y;if(o===An)m=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===hr)m=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=y,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=An){const l=this.elements,c=1/(t-e),h=1/(n-s),u=1/(a-r),p=(t+e)*c,m=(n+s)*h;let y,_;if(o===An)y=(a+r)*u,_=-2*u;else if(o===hr)y=r*u,_=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-p,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-m,l[2]=0,l[6]=0,l[10]=_,l[14]=-y,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const xi=new D,Zt=new ot,lu=new D(0,0,0),cu=new D(1,1,1),zn=new D,Ds=new D,zt=new D,Io=new ot,No=new mn;class Dn{constructor(e=0,t=0,n=0,s=Dn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],p=s[6],m=s[10];switch(t){case"XYZ":this._y=Math.asin(Tt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Tt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Tt(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-u,m),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Tt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(p,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Tt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-Tt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Io.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Io,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return No.setFromEuler(this),this.setFromQuaternion(No,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Dn.DEFAULT_ORDER="XYZ";class ro{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let hu=0;const Fo=new D,wi=new mn,bn=new ot,Ls=new D,is=new D,uu=new D,du=new mn,Oo=new D(1,0,0),zo=new D(0,1,0),Bo=new D(0,0,1),Ho={type:"added"},fu={type:"removed"},Si={type:"childadded",child:null},Lr={type:"childremoved",child:null};class Dt extends pi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:hu++}),this.uuid=$i(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Dt.DEFAULT_UP.clone();const e=new D,t=new Dn,n=new mn,s=new D(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ot},normalMatrix:{value:new De}}),this.matrix=new ot,this.matrixWorld=new ot,this.matrixAutoUpdate=Dt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Dt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ro,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return wi.setFromAxisAngle(e,t),this.quaternion.multiply(wi),this}rotateOnWorldAxis(e,t){return wi.setFromAxisAngle(e,t),this.quaternion.premultiply(wi),this}rotateX(e){return this.rotateOnAxis(Oo,e)}rotateY(e){return this.rotateOnAxis(zo,e)}rotateZ(e){return this.rotateOnAxis(Bo,e)}translateOnAxis(e,t){return Fo.copy(e).applyQuaternion(this.quaternion),this.position.add(Fo.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Oo,e)}translateY(e){return this.translateOnAxis(zo,e)}translateZ(e){return this.translateOnAxis(Bo,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(bn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ls.copy(e):Ls.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),is.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?bn.lookAt(is,Ls,this.up):bn.lookAt(Ls,is,this.up),this.quaternion.setFromRotationMatrix(bn),s&&(bn.extractRotation(s.matrixWorld),wi.setFromRotationMatrix(bn),this.quaternion.premultiply(wi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ho),Si.child=e,this.dispatchEvent(Si),Si.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(fu),Lr.child=e,this.dispatchEvent(Lr),Lr.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),bn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),bn.multiply(e.parent.matrixWorld)),e.applyMatrix4(bn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ho),Si.child=e,this.dispatchEvent(Si),Si.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(is,e,uu),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(is,du,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),p=a(e.skeletons),m=a(e.animations),y=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),p.length>0&&(n.skeletons=p),m.length>0&&(n.animations=m),y.length>0&&(n.nodes=y)}return n.object=s,n;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}}Dt.DEFAULT_UP=new D(0,1,0);Dt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Dt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Jt=new D,xn=new D,Ur=new D,wn=new D,Mi=new D,Ei=new D,Go=new D,Ir=new D,Nr=new D,Fr=new D,Or=new ft,zr=new ft,Br=new ft;class nn{constructor(e=new D,t=new D,n=new D){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Jt.subVectors(e,t),s.cross(Jt);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Jt.subVectors(s,t),xn.subVectors(n,t),Ur.subVectors(e,t);const a=Jt.dot(Jt),o=Jt.dot(xn),l=Jt.dot(Ur),c=xn.dot(xn),h=xn.dot(Ur),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;const p=1/u,m=(c*l-o*h)*p,y=(a*h-o*l)*p;return r.set(1-m-y,y,m)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,wn)===null?!1:wn.x>=0&&wn.y>=0&&wn.x+wn.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,wn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,wn.x),l.addScaledVector(a,wn.y),l.addScaledVector(o,wn.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return Or.setScalar(0),zr.setScalar(0),Br.setScalar(0),Or.fromBufferAttribute(e,t),zr.fromBufferAttribute(e,n),Br.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Or,r.x),a.addScaledVector(zr,r.y),a.addScaledVector(Br,r.z),a}static isFrontFacing(e,t,n,s){return Jt.subVectors(n,t),xn.subVectors(e,t),Jt.cross(xn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Jt.subVectors(this.c,this.b),xn.subVectors(this.a,this.b),Jt.cross(xn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return nn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return nn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return nn.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return nn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return nn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,r=this.c;let a,o;Mi.subVectors(s,n),Ei.subVectors(r,n),Ir.subVectors(e,n);const l=Mi.dot(Ir),c=Ei.dot(Ir);if(l<=0&&c<=0)return t.copy(n);Nr.subVectors(e,s);const h=Mi.dot(Nr),u=Ei.dot(Nr);if(h>=0&&u<=h)return t.copy(s);const p=l*u-h*c;if(p<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(n).addScaledVector(Mi,a);Fr.subVectors(e,r);const m=Mi.dot(Fr),y=Ei.dot(Fr);if(y>=0&&m<=y)return t.copy(r);const _=m*c-l*y;if(_<=0&&c>=0&&y<=0)return o=c/(c-y),t.copy(n).addScaledVector(Ei,o);const g=h*y-m*u;if(g<=0&&u-h>=0&&m-y>=0)return Go.subVectors(r,s),o=(u-h)/(u-h+(m-y)),t.copy(s).addScaledVector(Go,o);const f=1/(g+_+p);return a=_*f,o=p*f,t.copy(n).addScaledVector(Mi,a).addScaledVector(Ei,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const cc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Bn={h:0,s:0,l:0},Us={h:0,s:0,l:0};function Hr(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class Fe{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=bt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,qe.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=qe.workingColorSpace){return this.r=e,this.g=t,this.b=n,qe.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=qe.workingColorSpace){if(e=so(e,1),t=Tt(t,0,1),n=Tt(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Hr(a,r,e+1/3),this.g=Hr(a,r,e),this.b=Hr(a,r,e-1/3)}return qe.toWorkingColorSpace(this,s),this}setStyle(e,t=bt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=bt){const n=cc[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Rn(e.r),this.g=Rn(e.g),this.b=Rn(e.b),this}copyLinearToSRGB(e){return this.r=Hi(e.r),this.g=Hi(e.g),this.b=Hi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=bt){return qe.fromWorkingColorSpace(Mt.copy(this),e),Math.round(Tt(Mt.r*255,0,255))*65536+Math.round(Tt(Mt.g*255,0,255))*256+Math.round(Tt(Mt.b*255,0,255))}getHexString(e=bt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=qe.workingColorSpace){qe.fromWorkingColorSpace(Mt.copy(this),t);const n=Mt.r,s=Mt.g,r=Mt.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=qe.workingColorSpace){return qe.fromWorkingColorSpace(Mt.copy(this),t),e.r=Mt.r,e.g=Mt.g,e.b=Mt.b,e}getStyle(e=bt){qe.fromWorkingColorSpace(Mt.copy(this),e);const t=Mt.r,n=Mt.g,s=Mt.b;return e!==bt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Bn),this.setHSL(Bn.h+e,Bn.s+t,Bn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Bn),e.getHSL(Us);const n=ds(Bn.h,Us.h,t),s=ds(Bn.s,Us.s,t),r=ds(Bn.l,Us.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Mt=new Fe;Fe.NAMES=cc;let pu=0;class Ki extends pi{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:pu++}),this.uuid=$i(),this.name="",this.blending=zi,this.side=Pn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=aa,this.blendDst=oa,this.blendEquation=ri,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Fe(0,0,0),this.blendAlpha=0,this.depthFunc=Gi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Mo,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=gi,this.stencilZFail=gi,this.stencilZPass=gi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==zi&&(n.blending=this.blending),this.side!==Pn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==aa&&(n.blendSrc=this.blendSrc),this.blendDst!==oa&&(n.blendDst=this.blendDst),this.blendEquation!==ri&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Gi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Mo&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==gi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==gi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==gi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(t){const r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class jn extends Ki{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Fe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Dn,this.combine=jl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const pt=new D,Is=new Ie;class Ht{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Eo,this.updateRanges=[],this.gpuType=Tn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Is.fromBufferAttribute(this,t),Is.applyMatrix3(e),this.setXY(t,Is.x,Is.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)pt.fromBufferAttribute(this,t),pt.applyMatrix3(e),this.setXYZ(t,pt.x,pt.y,pt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)pt.fromBufferAttribute(this,t),pt.applyMatrix4(e),this.setXYZ(t,pt.x,pt.y,pt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)pt.fromBufferAttribute(this,t),pt.applyNormalMatrix(e),this.setXYZ(t,pt.x,pt.y,pt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)pt.fromBufferAttribute(this,t),pt.transformDirection(e),this.setXYZ(t,pt.x,pt.y,pt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Li(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Rt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Li(t,this.array)),t}setX(e,t){return this.normalized&&(t=Rt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Li(t,this.array)),t}setY(e,t){return this.normalized&&(t=Rt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Li(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Rt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Li(t,this.array)),t}setW(e,t){return this.normalized&&(t=Rt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Rt(t,this.array),n=Rt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Rt(t,this.array),n=Rt(n,this.array),s=Rt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Rt(t,this.array),n=Rt(n,this.array),s=Rt(s,this.array),r=Rt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Eo&&(e.usage=this.usage),e}}class hc extends Ht{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class uc extends Ht{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class an extends Ht{constructor(e,t,n){super(new Float32Array(e),t,n)}}let mu=0;const Wt=new ot,Gr=new Dt,Ti=new D,Bt=new bs,ss=new bs,_t=new D;class jt extends pi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:mu++}),this.uuid=$i(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ac(e)?uc:hc)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new De().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Wt.makeRotationFromQuaternion(e),this.applyMatrix4(Wt),this}rotateX(e){return Wt.makeRotationX(e),this.applyMatrix4(Wt),this}rotateY(e){return Wt.makeRotationY(e),this.applyMatrix4(Wt),this}rotateZ(e){return Wt.makeRotationZ(e),this.applyMatrix4(Wt),this}translate(e,t,n){return Wt.makeTranslation(e,t,n),this.applyMatrix4(Wt),this}scale(e,t,n){return Wt.makeScale(e,t,n),this.applyMatrix4(Wt),this}lookAt(e){return Gr.lookAt(e),Gr.updateMatrix(),this.applyMatrix4(Gr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ti).negate(),this.translate(Ti.x,Ti.y,Ti.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,r=e.length;s<r;s++){const a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new an(n,3))}else{for(let n=0,s=t.count;n<s;n++){const r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new bs);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const r=t[n];Bt.setFromBufferAttribute(r),this.morphTargetsRelative?(_t.addVectors(this.boundingBox.min,Bt.min),this.boundingBox.expandByPoint(_t),_t.addVectors(this.boundingBox.max,Bt.max),this.boundingBox.expandByPoint(_t)):(this.boundingBox.expandByPoint(Bt.min),this.boundingBox.expandByPoint(Bt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new xs);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){const n=this.boundingSphere.center;if(Bt.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];ss.setFromBufferAttribute(o),this.morphTargetsRelative?(_t.addVectors(Bt.min,ss.min),Bt.expandByPoint(_t),_t.addVectors(Bt.max,ss.max),Bt.expandByPoint(_t)):(Bt.expandByPoint(ss.min),Bt.expandByPoint(ss.max))}Bt.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)_t.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(_t));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)_t.fromBufferAttribute(o,c),l&&(Ti.fromBufferAttribute(e,c),_t.add(Ti)),s=Math.max(s,n.distanceToSquared(_t))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ht(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let C=0;C<n.count;C++)o[C]=new D,l[C]=new D;const c=new D,h=new D,u=new D,p=new Ie,m=new Ie,y=new Ie,_=new D,g=new D;function f(C,S,d){c.fromBufferAttribute(n,C),h.fromBufferAttribute(n,S),u.fromBufferAttribute(n,d),p.fromBufferAttribute(r,C),m.fromBufferAttribute(r,S),y.fromBufferAttribute(r,d),h.sub(c),u.sub(c),m.sub(p),y.sub(p);const w=1/(m.x*y.y-y.x*m.y);isFinite(w)&&(_.copy(h).multiplyScalar(y.y).addScaledVector(u,-m.y).multiplyScalar(w),g.copy(u).multiplyScalar(m.x).addScaledVector(h,-y.x).multiplyScalar(w),o[C].add(_),o[S].add(_),o[d].add(_),l[C].add(g),l[S].add(g),l[d].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let C=0,S=M.length;C<S;++C){const d=M[C],w=d.start,I=d.count;for(let P=w,N=w+I;P<N;P+=3)f(e.getX(P+0),e.getX(P+1),e.getX(P+2))}const A=new D,b=new D,O=new D,R=new D;function T(C){O.fromBufferAttribute(s,C),R.copy(O);const S=o[C];A.copy(S),A.sub(O.multiplyScalar(O.dot(S))).normalize(),b.crossVectors(R,S);const w=b.dot(l[C])<0?-1:1;a.setXYZW(C,A.x,A.y,A.z,w)}for(let C=0,S=M.length;C<S;++C){const d=M[C],w=d.start,I=d.count;for(let P=w,N=w+I;P<N;P+=3)T(e.getX(P+0)),T(e.getX(P+1)),T(e.getX(P+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ht(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let p=0,m=n.count;p<m;p++)n.setXYZ(p,0,0,0);const s=new D,r=new D,a=new D,o=new D,l=new D,c=new D,h=new D,u=new D;if(e)for(let p=0,m=e.count;p<m;p+=3){const y=e.getX(p+0),_=e.getX(p+1),g=e.getX(p+2);s.fromBufferAttribute(t,y),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,g),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,y),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,g),o.add(h),l.add(h),c.add(h),n.setXYZ(y,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let p=0,m=t.count;p<m;p+=3)s.fromBufferAttribute(t,p+0),r.fromBufferAttribute(t,p+1),a.fromBufferAttribute(t,p+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(p+0,h.x,h.y,h.z),n.setXYZ(p+1,h.x,h.y,h.z),n.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)_t.fromBufferAttribute(e,t),_t.normalize(),e.setXYZ(t,_t.x,_t.y,_t.z)}toNonIndexed(){function e(o,l){const c=o.array,h=o.itemSize,u=o.normalized,p=new c.constructor(l.length*h);let m=0,y=0;for(let _=0,g=l.length;_<g;_++){o.isInterleavedBufferAttribute?m=l[_]*o.data.stride+o.offset:m=l[_]*h;for(let f=0;f<h;f++)p[y++]=c[m++]}return new Ht(p,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new jt,n=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=e(l,n);t.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){const p=c[h],m=e(p,n);l.push(m)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,p=c.length;u<p;u++){const m=c[u];h.push(m.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone(t));const s=e.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(t))}const r=e.morphAttributes;for(const c in r){const h=[],u=r[c];for(let p=0,m=u.length;p<m;p++)h.push(u[p].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,h=a.length;c<h;c++){const u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Vo=new ot,Zn=new ws,Ns=new xs,Wo=new D,Fs=new D,Os=new D,zs=new D,Vr=new D,Bs=new D,Xo=new D,Hs=new D;class At extends Dt{constructor(e=new jt,t=new jn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);const o=this.morphTargetInfluences;if(r&&o){Bs.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=o[l],u=r[l];h!==0&&(Vr.fromBufferAttribute(u,e),a?Bs.addScaledVector(Vr,h):Bs.addScaledVector(Vr.sub(t),h))}t.add(Bs)}return t}raycast(e,t){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ns.copy(n.boundingSphere),Ns.applyMatrix4(r),Zn.copy(e.ray).recast(e.near),!(Ns.containsPoint(Zn.origin)===!1&&(Zn.intersectSphere(Ns,Wo)===null||Zn.origin.distanceToSquared(Wo)>(e.far-e.near)**2))&&(Vo.copy(r).invert(),Zn.copy(e.ray).applyMatrix4(Vo),!(n.boundingBox!==null&&Zn.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Zn)))}_computeIntersections(e,t,n){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,p=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let y=0,_=p.length;y<_;y++){const g=p[y],f=a[g.materialIndex],M=Math.max(g.start,m.start),A=Math.min(o.count,Math.min(g.start+g.count,m.start+m.count));for(let b=M,O=A;b<O;b+=3){const R=o.getX(b),T=o.getX(b+1),C=o.getX(b+2);s=Gs(this,f,e,n,c,h,u,R,T,C),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{const y=Math.max(0,m.start),_=Math.min(o.count,m.start+m.count);for(let g=y,f=_;g<f;g+=3){const M=o.getX(g),A=o.getX(g+1),b=o.getX(g+2);s=Gs(this,a,e,n,c,h,u,M,A,b),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let y=0,_=p.length;y<_;y++){const g=p[y],f=a[g.materialIndex],M=Math.max(g.start,m.start),A=Math.min(l.count,Math.min(g.start+g.count,m.start+m.count));for(let b=M,O=A;b<O;b+=3){const R=b,T=b+1,C=b+2;s=Gs(this,f,e,n,c,h,u,R,T,C),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{const y=Math.max(0,m.start),_=Math.min(l.count,m.start+m.count);for(let g=y,f=_;g<f;g+=3){const M=g,A=g+1,b=g+2;s=Gs(this,a,e,n,c,h,u,M,A,b),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}}function gu(i,e,t,n,s,r,a,o){let l;if(e.side===Ft?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===Pn,o),l===null)return null;Hs.copy(o),Hs.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(Hs);return c<t.near||c>t.far?null:{distance:c,point:Hs.clone(),object:i}}function Gs(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,Fs),i.getVertexPosition(l,Os),i.getVertexPosition(c,zs);const h=gu(i,e,t,n,Fs,Os,zs,Xo);if(h){const u=new D;nn.getBarycoord(Xo,Fs,Os,zs,u),s&&(h.uv=nn.getInterpolatedAttribute(s,o,l,c,u,new Ie)),r&&(h.uv1=nn.getInterpolatedAttribute(r,o,l,c,u,new Ie)),a&&(h.normal=nn.getInterpolatedAttribute(a,o,l,c,u,new D),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const p={a:o,b:l,c,normal:new D,materialIndex:0};nn.getNormal(Fs,Os,zs,p.normal),h.face=p,h.barycoord=u}return h}class Ss extends jt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],h=[],u=[];let p=0,m=0;y("z","y","x",-1,-1,n,t,e,a,r,0),y("z","y","x",1,-1,n,t,-e,a,r,1),y("x","z","y",1,1,e,n,t,s,a,2),y("x","z","y",1,-1,e,n,-t,s,a,3),y("x","y","z",1,-1,e,t,n,s,r,4),y("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new an(c,3)),this.setAttribute("normal",new an(h,3)),this.setAttribute("uv",new an(u,2));function y(_,g,f,M,A,b,O,R,T,C,S){const d=b/T,w=O/C,I=b/2,P=O/2,N=R/2,q=T+1,W=C+1;let V=0,G=0;const ie=new D;for(let ue=0;ue<W;ue++){const ve=ue*w-P;for(let Ne=0;Ne<q;Ne++){const Ke=Ne*d-I;ie[_]=Ke*M,ie[g]=ve*A,ie[f]=N,c.push(ie.x,ie.y,ie.z),ie[_]=0,ie[g]=0,ie[f]=R>0?1:-1,h.push(ie.x,ie.y,ie.z),u.push(Ne/T),u.push(1-ue/C),V+=1}}for(let ue=0;ue<C;ue++)for(let ve=0;ve<T;ve++){const Ne=p+ve+q*ue,Ke=p+ve+q*(ue+1),j=p+(ve+1)+q*(ue+1),te=p+(ve+1)+q*ue;l.push(Ne,Ke,te),l.push(Ke,j,te),G+=6}o.addGroup(m,G,S),m+=G,p+=V}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ss(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function ji(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Ct(i){const e={};for(let t=0;t<i.length;t++){const n=ji(i[t]);for(const s in n)e[s]=n[s]}return e}function yu(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function dc(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:qe.workingColorSpace}const _u={clone:ji,merge:Ct};var vu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,bu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ln extends Ki{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=vu,this.fragmentShader=bu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ji(e.uniforms),this.uniformsGroups=yu(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class fc extends Dt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ot,this.projectionMatrix=new ot,this.projectionMatrixInverse=new ot,this.coordinateSystem=An}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Hn=new D,qo=new Ie,jo=new Ie;class Xt extends fc{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=ms*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(us*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ms*2*Math.atan(Math.tan(us*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Hn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Hn.x,Hn.y).multiplyScalar(-e/Hn.z),Hn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Hn.x,Hn.y).multiplyScalar(-e/Hn.z)}getViewSize(e,t){return this.getViewBounds(e,qo,jo),t.subVectors(jo,qo)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(us*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Ai=-90,Ri=1;class xu extends Dt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Xt(Ai,Ri,e,t);s.layers=this.layers,this.add(s);const r=new Xt(Ai,Ri,e,t);r.layers=this.layers,this.add(r);const a=new Xt(Ai,Ri,e,t);a.layers=this.layers,this.add(a);const o=new Xt(Ai,Ri,e,t);o.layers=this.layers,this.add(o);const l=new Xt(Ai,Ri,e,t);l.layers=this.layers,this.add(l);const c=new Xt(Ai,Ri,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(const c of t)this.remove(c);if(e===An)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===hr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,h]=this.children,u=e.getRenderTarget(),p=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),y=e.xr.enabled;e.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,p,m),e.xr.enabled=y,n.texture.needsPMREMUpdate=!0}}class pc extends kt{constructor(e,t,n,s,r,a,o,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:Vi,super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class wu extends di{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new pc(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:qt}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ss(5,5,5),r=new Ln({name:"CubemapFromEquirect",uniforms:ji(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ft,blending:Xn});r.uniforms.tEquirect.value=t;const a=new At(s,r),o=t.minFilter;return t.minFilter===Vn&&(t.minFilter=qt),new xu(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,s){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}}const Wr=new D,Su=new D,Mu=new De;class tn{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=Wr.subVectors(n,t).cross(Su.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(Wr),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||Mu.getNormalMatrix(e),s=this.coplanarPoint(Wr).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Jn=new xs,Vs=new D;class mc{constructor(e=new tn,t=new tn,n=new tn,s=new tn,r=new tn,a=new tn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=An){const n=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],u=s[6],p=s[7],m=s[8],y=s[9],_=s[10],g=s[11],f=s[12],M=s[13],A=s[14],b=s[15];if(n[0].setComponents(l-r,p-c,g-m,b-f).normalize(),n[1].setComponents(l+r,p+c,g+m,b+f).normalize(),n[2].setComponents(l+a,p+h,g+y,b+M).normalize(),n[3].setComponents(l-a,p-h,g-y,b-M).normalize(),n[4].setComponents(l-o,p-u,g-_,b-A).normalize(),t===An)n[5].setComponents(l+o,p+u,g+_,b+A).normalize();else if(t===hr)n[5].setComponents(o,u,_,A).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Jn.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Jn.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Jn)}intersectsSprite(e){return Jn.center.set(0,0,0),Jn.radius=.7071067811865476,Jn.applyMatrix4(e.matrixWorld),this.intersectsSphere(Jn)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(Vs.x=s.normal.x>0?e.max.x:e.min.x,Vs.y=s.normal.y>0?e.max.y:e.min.y,Vs.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Vs)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function gc(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Eu(i){const e=new WeakMap;function t(o,l){const c=o.array,h=o.usage,u=c.byteLength,p=i.createBuffer();i.bindBuffer(l,p),i.bufferData(l,c,h),o.onUploadCallback();let m;if(c instanceof Float32Array)m=i.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?m=i.HALF_FLOAT:m=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=i.SHORT;else if(c instanceof Uint32Array)m=i.UNSIGNED_INT;else if(c instanceof Int32Array)m=i.INT;else if(c instanceof Int8Array)m=i.BYTE;else if(c instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:p,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){const h=l.array,u=l.updateRanges;if(i.bindBuffer(c,o),u.length===0)i.bufferSubData(c,0,h);else{u.sort((m,y)=>m.start-y.start);let p=0;for(let m=1;m<u.length;m++){const y=u[p],_=u[m];_.start<=y.start+y.count+1?y.count=Math.max(y.count,_.start+_.count-y.start):(++p,u[p]=_)}u.length=p+1;for(let m=0,y=u.length;m<y;m++){const _=u[m];i.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}class Pt extends jt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=e/o,p=t/l,m=[],y=[],_=[],g=[];for(let f=0;f<h;f++){const M=f*p-a;for(let A=0;A<c;A++){const b=A*u-r;y.push(b,-M,0),_.push(0,0,1),g.push(A/o),g.push(1-f/l)}}for(let f=0;f<l;f++)for(let M=0;M<o;M++){const A=M+c*f,b=M+c*(f+1),O=M+1+c*(f+1),R=M+1+c*f;m.push(A,b,R),m.push(b,O,R)}this.setIndex(m),this.setAttribute("position",new an(y,3)),this.setAttribute("normal",new an(_,3)),this.setAttribute("uv",new an(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Pt(e.width,e.height,e.widthSegments,e.heightSegments)}}var Tu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Au=`#ifdef USE_ALPHAHASH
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
#endif`,Ru=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Cu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Pu=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ku=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Du=`#ifdef USE_AOMAP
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
#endif`,Lu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Uu=`#ifdef USE_BATCHING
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
#endif`,Iu=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Nu=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Fu=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ou=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,zu=`#ifdef USE_IRIDESCENCE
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
#endif`,Bu=`#ifdef USE_BUMPMAP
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
#endif`,Hu=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Gu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Vu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Wu=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Xu=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,qu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,ju=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Yu=`#if defined( USE_COLOR_ALPHA )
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
#endif`,$u=`#define PI 3.141592653589793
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
} // validated`,Ku=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Zu=`vec3 transformedNormal = objectNormal;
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
#endif`,Ju=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Qu=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ed=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,td=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,nd="gl_FragColor = linearToOutputTexel( gl_FragColor );",id=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,sd=`#ifdef USE_ENVMAP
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
#endif`,rd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,ad=`#ifdef USE_ENVMAP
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
#endif`,od=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ld=`#ifdef USE_ENVMAP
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
#endif`,cd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,hd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ud=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,dd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,fd=`#ifdef USE_GRADIENTMAP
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
}`,pd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,md=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,gd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,yd=`uniform bool receiveShadow;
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
#endif`,_d=`#ifdef USE_ENVMAP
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
#endif`,vd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,bd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,xd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,wd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Sd=`PhysicalMaterial material;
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
#endif`,Md=`struct PhysicalMaterial {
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
}`,Ed=`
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
#endif`,Td=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ad=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Rd=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Cd=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Pd=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,kd=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Dd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ld=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ud=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Id=`#if defined( USE_POINTS_UV )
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
#endif`,Nd=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Fd=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Od=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,zd=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Bd=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Hd=`#ifdef USE_MORPHTARGETS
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
#endif`,Gd=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Vd=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Wd=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Xd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,jd=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Yd=`#ifdef USE_NORMALMAP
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
#endif`,$d=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Kd=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Zd=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Jd=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Qd=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ef=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,tf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,nf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,sf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,rf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,af=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,of=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,lf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,cf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,hf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,uf=`float getShadowMask() {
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
}`,df=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ff=`#ifdef USE_SKINNING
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
#endif`,pf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,mf=`#ifdef USE_SKINNING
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
#endif`,gf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,yf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,_f=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,vf=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,bf=`#ifdef USE_TRANSMISSION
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
#endif`,xf=`#ifdef USE_TRANSMISSION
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
#endif`,wf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Sf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Mf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ef=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Tf=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Af=`uniform sampler2D t2D;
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
}`,Rf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Cf=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Pf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,kf=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Df=`#include <common>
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
}`,Lf=`#if DEPTH_PACKING == 3200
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
}`,Uf=`#define DISTANCE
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
}`,If=`#define DISTANCE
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
}`,Nf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ff=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Of=`uniform float scale;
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
}`,zf=`uniform vec3 diffuse;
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
}`,Bf=`#include <common>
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
}`,Hf=`uniform vec3 diffuse;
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
}`,Gf=`#define LAMBERT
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
}`,Vf=`#define LAMBERT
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
}`,Wf=`#define MATCAP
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
}`,Xf=`#define MATCAP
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
}`,qf=`#define NORMAL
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
}`,jf=`#define NORMAL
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
}`,Yf=`#define PHONG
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
}`,$f=`#define PHONG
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
}`,Kf=`#define STANDARD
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
}`,Zf=`#define STANDARD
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
}`,Jf=`#define TOON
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
}`,Qf=`#define TOON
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
}`,ep=`uniform float size;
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
}`,tp=`uniform vec3 diffuse;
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
}`,np=`#include <common>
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
}`,ip=`uniform vec3 color;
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
}`,sp=`uniform float rotation;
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
}`,rp=`uniform vec3 diffuse;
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
}`,Ue={alphahash_fragment:Tu,alphahash_pars_fragment:Au,alphamap_fragment:Ru,alphamap_pars_fragment:Cu,alphatest_fragment:Pu,alphatest_pars_fragment:ku,aomap_fragment:Du,aomap_pars_fragment:Lu,batching_pars_vertex:Uu,batching_vertex:Iu,begin_vertex:Nu,beginnormal_vertex:Fu,bsdfs:Ou,iridescence_fragment:zu,bumpmap_pars_fragment:Bu,clipping_planes_fragment:Hu,clipping_planes_pars_fragment:Gu,clipping_planes_pars_vertex:Vu,clipping_planes_vertex:Wu,color_fragment:Xu,color_pars_fragment:qu,color_pars_vertex:ju,color_vertex:Yu,common:$u,cube_uv_reflection_fragment:Ku,defaultnormal_vertex:Zu,displacementmap_pars_vertex:Ju,displacementmap_vertex:Qu,emissivemap_fragment:ed,emissivemap_pars_fragment:td,colorspace_fragment:nd,colorspace_pars_fragment:id,envmap_fragment:sd,envmap_common_pars_fragment:rd,envmap_pars_fragment:ad,envmap_pars_vertex:od,envmap_physical_pars_fragment:_d,envmap_vertex:ld,fog_vertex:cd,fog_pars_vertex:hd,fog_fragment:ud,fog_pars_fragment:dd,gradientmap_pars_fragment:fd,lightmap_pars_fragment:pd,lights_lambert_fragment:md,lights_lambert_pars_fragment:gd,lights_pars_begin:yd,lights_toon_fragment:vd,lights_toon_pars_fragment:bd,lights_phong_fragment:xd,lights_phong_pars_fragment:wd,lights_physical_fragment:Sd,lights_physical_pars_fragment:Md,lights_fragment_begin:Ed,lights_fragment_maps:Td,lights_fragment_end:Ad,logdepthbuf_fragment:Rd,logdepthbuf_pars_fragment:Cd,logdepthbuf_pars_vertex:Pd,logdepthbuf_vertex:kd,map_fragment:Dd,map_pars_fragment:Ld,map_particle_fragment:Ud,map_particle_pars_fragment:Id,metalnessmap_fragment:Nd,metalnessmap_pars_fragment:Fd,morphinstance_vertex:Od,morphcolor_vertex:zd,morphnormal_vertex:Bd,morphtarget_pars_vertex:Hd,morphtarget_vertex:Gd,normal_fragment_begin:Vd,normal_fragment_maps:Wd,normal_pars_fragment:Xd,normal_pars_vertex:qd,normal_vertex:jd,normalmap_pars_fragment:Yd,clearcoat_normal_fragment_begin:$d,clearcoat_normal_fragment_maps:Kd,clearcoat_pars_fragment:Zd,iridescence_pars_fragment:Jd,opaque_fragment:Qd,packing:ef,premultiplied_alpha_fragment:tf,project_vertex:nf,dithering_fragment:sf,dithering_pars_fragment:rf,roughnessmap_fragment:af,roughnessmap_pars_fragment:of,shadowmap_pars_fragment:lf,shadowmap_pars_vertex:cf,shadowmap_vertex:hf,shadowmask_pars_fragment:uf,skinbase_vertex:df,skinning_pars_vertex:ff,skinning_vertex:pf,skinnormal_vertex:mf,specularmap_fragment:gf,specularmap_pars_fragment:yf,tonemapping_fragment:_f,tonemapping_pars_fragment:vf,transmission_fragment:bf,transmission_pars_fragment:xf,uv_pars_fragment:wf,uv_pars_vertex:Sf,uv_vertex:Mf,worldpos_vertex:Ef,background_vert:Tf,background_frag:Af,backgroundCube_vert:Rf,backgroundCube_frag:Cf,cube_vert:Pf,cube_frag:kf,depth_vert:Df,depth_frag:Lf,distanceRGBA_vert:Uf,distanceRGBA_frag:If,equirect_vert:Nf,equirect_frag:Ff,linedashed_vert:Of,linedashed_frag:zf,meshbasic_vert:Bf,meshbasic_frag:Hf,meshlambert_vert:Gf,meshlambert_frag:Vf,meshmatcap_vert:Wf,meshmatcap_frag:Xf,meshnormal_vert:qf,meshnormal_frag:jf,meshphong_vert:Yf,meshphong_frag:$f,meshphysical_vert:Kf,meshphysical_frag:Zf,meshtoon_vert:Jf,meshtoon_frag:Qf,points_vert:ep,points_frag:tp,shadow_vert:np,shadow_frag:ip,sprite_vert:sp,sprite_frag:rp},se={common:{diffuse:{value:new Fe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new De},alphaMap:{value:null},alphaMapTransform:{value:new De},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new De}},envmap:{envMap:{value:null},envMapRotation:{value:new De},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new De}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new De}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new De},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new De},normalScale:{value:new Ie(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new De},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new De}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new De}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new De}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Fe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Fe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new De},alphaTest:{value:0},uvTransform:{value:new De}},sprite:{diffuse:{value:new Fe(16777215)},opacity:{value:1},center:{value:new Ie(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new De},alphaMap:{value:null},alphaMapTransform:{value:new De},alphaTest:{value:0}}},fn={basic:{uniforms:Ct([se.common,se.specularmap,se.envmap,se.aomap,se.lightmap,se.fog]),vertexShader:Ue.meshbasic_vert,fragmentShader:Ue.meshbasic_frag},lambert:{uniforms:Ct([se.common,se.specularmap,se.envmap,se.aomap,se.lightmap,se.emissivemap,se.bumpmap,se.normalmap,se.displacementmap,se.fog,se.lights,{emissive:{value:new Fe(0)}}]),vertexShader:Ue.meshlambert_vert,fragmentShader:Ue.meshlambert_frag},phong:{uniforms:Ct([se.common,se.specularmap,se.envmap,se.aomap,se.lightmap,se.emissivemap,se.bumpmap,se.normalmap,se.displacementmap,se.fog,se.lights,{emissive:{value:new Fe(0)},specular:{value:new Fe(1118481)},shininess:{value:30}}]),vertexShader:Ue.meshphong_vert,fragmentShader:Ue.meshphong_frag},standard:{uniforms:Ct([se.common,se.envmap,se.aomap,se.lightmap,se.emissivemap,se.bumpmap,se.normalmap,se.displacementmap,se.roughnessmap,se.metalnessmap,se.fog,se.lights,{emissive:{value:new Fe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ue.meshphysical_vert,fragmentShader:Ue.meshphysical_frag},toon:{uniforms:Ct([se.common,se.aomap,se.lightmap,se.emissivemap,se.bumpmap,se.normalmap,se.displacementmap,se.gradientmap,se.fog,se.lights,{emissive:{value:new Fe(0)}}]),vertexShader:Ue.meshtoon_vert,fragmentShader:Ue.meshtoon_frag},matcap:{uniforms:Ct([se.common,se.bumpmap,se.normalmap,se.displacementmap,se.fog,{matcap:{value:null}}]),vertexShader:Ue.meshmatcap_vert,fragmentShader:Ue.meshmatcap_frag},points:{uniforms:Ct([se.points,se.fog]),vertexShader:Ue.points_vert,fragmentShader:Ue.points_frag},dashed:{uniforms:Ct([se.common,se.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ue.linedashed_vert,fragmentShader:Ue.linedashed_frag},depth:{uniforms:Ct([se.common,se.displacementmap]),vertexShader:Ue.depth_vert,fragmentShader:Ue.depth_frag},normal:{uniforms:Ct([se.common,se.bumpmap,se.normalmap,se.displacementmap,{opacity:{value:1}}]),vertexShader:Ue.meshnormal_vert,fragmentShader:Ue.meshnormal_frag},sprite:{uniforms:Ct([se.sprite,se.fog]),vertexShader:Ue.sprite_vert,fragmentShader:Ue.sprite_frag},background:{uniforms:{uvTransform:{value:new De},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ue.background_vert,fragmentShader:Ue.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new De}},vertexShader:Ue.backgroundCube_vert,fragmentShader:Ue.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ue.cube_vert,fragmentShader:Ue.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ue.equirect_vert,fragmentShader:Ue.equirect_frag},distanceRGBA:{uniforms:Ct([se.common,se.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ue.distanceRGBA_vert,fragmentShader:Ue.distanceRGBA_frag},shadow:{uniforms:Ct([se.lights,se.fog,{color:{value:new Fe(0)},opacity:{value:1}}]),vertexShader:Ue.shadow_vert,fragmentShader:Ue.shadow_frag}};fn.physical={uniforms:Ct([fn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new De},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new De},clearcoatNormalScale:{value:new Ie(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new De},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new De},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new De},sheen:{value:0},sheenColor:{value:new Fe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new De},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new De},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new De},transmissionSamplerSize:{value:new Ie},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new De},attenuationDistance:{value:0},attenuationColor:{value:new Fe(0)},specularColor:{value:new Fe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new De},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new De},anisotropyVector:{value:new Ie},anisotropyMap:{value:null},anisotropyMapTransform:{value:new De}}]),vertexShader:Ue.meshphysical_vert,fragmentShader:Ue.meshphysical_frag};const Ws={r:0,b:0,g:0},Qn=new Dn,ap=new ot;function op(i,e,t,n,s,r,a){const o=new Fe(0);let l=r===!0?0:1,c,h,u=null,p=0,m=null;function y(M){let A=M.isScene===!0?M.background:null;return A&&A.isTexture&&(A=(M.backgroundBlurriness>0?t:e).get(A)),A}function _(M){let A=!1;const b=y(M);b===null?f(o,l):b&&b.isColor&&(f(b,1),A=!0);const O=i.xr.getEnvironmentBlendMode();O==="additive"?n.buffers.color.setClear(0,0,0,1,a):O==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||A)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(M,A){const b=y(A);b&&(b.isCubeTexture||b.mapping===_r)?(h===void 0&&(h=new At(new Ss(1,1,1),new Ln({name:"BackgroundCubeMaterial",uniforms:ji(fn.backgroundCube.uniforms),vertexShader:fn.backgroundCube.vertexShader,fragmentShader:fn.backgroundCube.fragmentShader,side:Ft,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(O,R,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Qn.copy(A.backgroundRotation),Qn.x*=-1,Qn.y*=-1,Qn.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Qn.y*=-1,Qn.z*=-1),h.material.uniforms.envMap.value=b,h.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(ap.makeRotationFromEuler(Qn)),h.material.toneMapped=qe.getTransfer(b.colorSpace)!==Qe,(u!==b||p!==b.version||m!==i.toneMapping)&&(h.material.needsUpdate=!0,u=b,p=b.version,m=i.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):b&&b.isTexture&&(c===void 0&&(c=new At(new Pt(2,2),new Ln({name:"BackgroundMaterial",uniforms:ji(fn.background.uniforms),vertexShader:fn.background.vertexShader,fragmentShader:fn.background.fragmentShader,side:Pn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=b,c.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,c.material.toneMapped=qe.getTransfer(b.colorSpace)!==Qe,b.matrixAutoUpdate===!0&&b.updateMatrix(),c.material.uniforms.uvTransform.value.copy(b.matrix),(u!==b||p!==b.version||m!==i.toneMapping)&&(c.material.needsUpdate=!0,u=b,p=b.version,m=i.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function f(M,A){M.getRGB(Ws,dc(i)),n.buffers.color.setClear(Ws.r,Ws.g,Ws.b,A,a)}return{getClearColor:function(){return o},setClearColor:function(M,A=1){o.set(M),l=A,f(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,f(o,l)},render:_,addToRenderList:g}}function lp(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=p(null);let r=s,a=!1;function o(d,w,I,P,N){let q=!1;const W=u(P,I,w);r!==W&&(r=W,c(r.object)),q=m(d,P,I,N),q&&y(d,P,I,N),N!==null&&e.update(N,i.ELEMENT_ARRAY_BUFFER),(q||a)&&(a=!1,b(d,w,I,P),N!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(N).buffer))}function l(){return i.createVertexArray()}function c(d){return i.bindVertexArray(d)}function h(d){return i.deleteVertexArray(d)}function u(d,w,I){const P=I.wireframe===!0;let N=n[d.id];N===void 0&&(N={},n[d.id]=N);let q=N[w.id];q===void 0&&(q={},N[w.id]=q);let W=q[P];return W===void 0&&(W=p(l()),q[P]=W),W}function p(d){const w=[],I=[],P=[];for(let N=0;N<t;N++)w[N]=0,I[N]=0,P[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:w,enabledAttributes:I,attributeDivisors:P,object:d,attributes:{},index:null}}function m(d,w,I,P){const N=r.attributes,q=w.attributes;let W=0;const V=I.getAttributes();for(const G in V)if(V[G].location>=0){const ue=N[G];let ve=q[G];if(ve===void 0&&(G==="instanceMatrix"&&d.instanceMatrix&&(ve=d.instanceMatrix),G==="instanceColor"&&d.instanceColor&&(ve=d.instanceColor)),ue===void 0||ue.attribute!==ve||ve&&ue.data!==ve.data)return!0;W++}return r.attributesNum!==W||r.index!==P}function y(d,w,I,P){const N={},q=w.attributes;let W=0;const V=I.getAttributes();for(const G in V)if(V[G].location>=0){let ue=q[G];ue===void 0&&(G==="instanceMatrix"&&d.instanceMatrix&&(ue=d.instanceMatrix),G==="instanceColor"&&d.instanceColor&&(ue=d.instanceColor));const ve={};ve.attribute=ue,ue&&ue.data&&(ve.data=ue.data),N[G]=ve,W++}r.attributes=N,r.attributesNum=W,r.index=P}function _(){const d=r.newAttributes;for(let w=0,I=d.length;w<I;w++)d[w]=0}function g(d){f(d,0)}function f(d,w){const I=r.newAttributes,P=r.enabledAttributes,N=r.attributeDivisors;I[d]=1,P[d]===0&&(i.enableVertexAttribArray(d),P[d]=1),N[d]!==w&&(i.vertexAttribDivisor(d,w),N[d]=w)}function M(){const d=r.newAttributes,w=r.enabledAttributes;for(let I=0,P=w.length;I<P;I++)w[I]!==d[I]&&(i.disableVertexAttribArray(I),w[I]=0)}function A(d,w,I,P,N,q,W){W===!0?i.vertexAttribIPointer(d,w,I,N,q):i.vertexAttribPointer(d,w,I,P,N,q)}function b(d,w,I,P){_();const N=P.attributes,q=I.getAttributes(),W=w.defaultAttributeValues;for(const V in q){const G=q[V];if(G.location>=0){let ie=N[V];if(ie===void 0&&(V==="instanceMatrix"&&d.instanceMatrix&&(ie=d.instanceMatrix),V==="instanceColor"&&d.instanceColor&&(ie=d.instanceColor)),ie!==void 0){const ue=ie.normalized,ve=ie.itemSize,Ne=e.get(ie);if(Ne===void 0)continue;const Ke=Ne.buffer,j=Ne.type,te=Ne.bytesPerElement,_e=j===i.INT||j===i.UNSIGNED_INT||ie.gpuType===Ja;if(ie.isInterleavedBufferAttribute){const ae=ie.data,Ee=ae.stride,Ce=ie.offset;if(ae.isInstancedInterleavedBuffer){for(let Oe=0;Oe<G.locationSize;Oe++)f(G.location+Oe,ae.meshPerAttribute);d.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let Oe=0;Oe<G.locationSize;Oe++)g(G.location+Oe);i.bindBuffer(i.ARRAY_BUFFER,Ke);for(let Oe=0;Oe<G.locationSize;Oe++)A(G.location+Oe,ve/G.locationSize,j,ue,Ee*te,(Ce+ve/G.locationSize*Oe)*te,_e)}else{if(ie.isInstancedBufferAttribute){for(let ae=0;ae<G.locationSize;ae++)f(G.location+ae,ie.meshPerAttribute);d.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let ae=0;ae<G.locationSize;ae++)g(G.location+ae);i.bindBuffer(i.ARRAY_BUFFER,Ke);for(let ae=0;ae<G.locationSize;ae++)A(G.location+ae,ve/G.locationSize,j,ue,ve*te,ve/G.locationSize*ae*te,_e)}}else if(W!==void 0){const ue=W[V];if(ue!==void 0)switch(ue.length){case 2:i.vertexAttrib2fv(G.location,ue);break;case 3:i.vertexAttrib3fv(G.location,ue);break;case 4:i.vertexAttrib4fv(G.location,ue);break;default:i.vertexAttrib1fv(G.location,ue)}}}}M()}function O(){C();for(const d in n){const w=n[d];for(const I in w){const P=w[I];for(const N in P)h(P[N].object),delete P[N];delete w[I]}delete n[d]}}function R(d){if(n[d.id]===void 0)return;const w=n[d.id];for(const I in w){const P=w[I];for(const N in P)h(P[N].object),delete P[N];delete w[I]}delete n[d.id]}function T(d){for(const w in n){const I=n[w];if(I[d.id]===void 0)continue;const P=I[d.id];for(const N in P)h(P[N].object),delete P[N];delete I[d.id]}}function C(){S(),a=!0,r!==s&&(r=s,c(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:C,resetDefaultState:S,dispose:O,releaseStatesOfGeometry:R,releaseStatesOfProgram:T,initAttributes:_,enableAttribute:g,disableUnusedAttributes:M}}function cp(i,e,t){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),t.update(h,n,1)}function a(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),t.update(h,n,u))}function o(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let m=0;for(let y=0;y<u;y++)m+=h[y];t.update(m,n,1)}function l(c,h,u,p){if(u===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let y=0;y<c.length;y++)a(c[y],h[y],p[y]);else{m.multiDrawArraysInstancedWEBGL(n,c,0,h,0,p,0,u);let y=0;for(let _=0;_<u;_++)y+=h[_]*p[_];t.update(y,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function hp(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const T=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(T){return!(T!==sn&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(T){const C=T===vs&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(T!==kn&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==Tn&&!C)}function l(T){if(T==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=t.logarithmicDepthBuffer===!0,p=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),A=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),O=y>0,R=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:p,maxTextures:m,maxVertexTextures:y,maxTextureSize:_,maxCubemapSize:g,maxAttributes:f,maxVertexUniforms:M,maxVaryings:A,maxFragmentUniforms:b,vertexTextures:O,maxSamples:R}}function up(i){const e=this;let t=null,n=0,s=!1,r=!1;const a=new tn,o=new De,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,p){const m=u.length!==0||p||n!==0||s;return s=p,n=u.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,p){t=h(u,p,0)},this.setState=function(u,p,m){const y=u.clippingPlanes,_=u.clipIntersection,g=u.clipShadows,f=i.get(u);if(!s||y===null||y.length===0||r&&!g)r?h(null):c();else{const M=r?0:n,A=M*4;let b=f.clippingState||null;l.value=b,b=h(y,p,A,m);for(let O=0;O!==A;++O)b[O]=t[O];f.clippingState=b,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,p,m,y){const _=u!==null?u.length:0;let g=null;if(_!==0){if(g=l.value,y!==!0||g===null){const f=m+_*4,M=p.matrixWorldInverse;o.getNormalMatrix(M),(g===null||g.length<f)&&(g=new Float32Array(f));for(let A=0,b=m;A!==_;++A,b+=4)a.copy(u[A]).applyMatrix4(M,o),a.normal.toArray(g,b),g[b+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,g}}function dp(i){let e=new WeakMap;function t(a,o){return o===ma?a.mapping=Vi:o===ga&&(a.mapping=Wi),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===ma||o===ga)if(e.has(a)){const l=e.get(a).texture;return t(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new wu(l.height);return c.fromEquirectangularTexture(i,a),e.set(a,c),a.addEventListener("dispose",s),t(c.texture,a.mapping)}else return null}}return a}function s(a){const o=a.target;o.removeEventListener("dispose",s);const l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}class fp extends fc{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const Ii=4,Yo=[.125,.215,.35,.446,.526,.582],ai=20,Xr=new fp,$o=new Fe;let qr=null,jr=0,Yr=0,$r=!1;const si=(1+Math.sqrt(5))/2,Ci=1/si,Ko=[new D(-si,Ci,0),new D(si,Ci,0),new D(-Ci,0,si),new D(Ci,0,si),new D(0,si,-Ci),new D(0,si,Ci),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)];class Zo{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){qr=this._renderer.getRenderTarget(),jr=this._renderer.getActiveCubeFace(),Yr=this._renderer.getActiveMipmapLevel(),$r=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=el(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Qo(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(qr,jr,Yr),this._renderer.xr.enabled=$r,e.scissorTest=!1,Xs(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Vi||e.mapping===Wi?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),qr=this._renderer.getRenderTarget(),jr=this._renderer.getActiveCubeFace(),Yr=this._renderer.getActiveMipmapLevel(),$r=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:qt,minFilter:qt,generateMipmaps:!1,type:vs,format:sn,colorSpace:Yi,depthBuffer:!1},s=Jo(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Jo(e,t,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=pp(r)),this._blurMaterial=mp(r,e,t)}return s}_compileMaterial(e){const t=new At(this._lodPlanes[0],e);this._renderer.compile(t,Xr)}_sceneToCubeUV(e,t,n,s){const o=new Xt(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,p=h.toneMapping;h.getClearColor($o),h.toneMapping=qn,h.autoClear=!1;const m=new jn({name:"PMREM.Background",side:Ft,depthWrite:!1,depthTest:!1}),y=new At(new Ss,m);let _=!1;const g=e.background;g?g.isColor&&(m.color.copy(g),e.background=null,_=!0):(m.color.copy($o),_=!0);for(let f=0;f<6;f++){const M=f%3;M===0?(o.up.set(0,l[f],0),o.lookAt(c[f],0,0)):M===1?(o.up.set(0,0,l[f]),o.lookAt(0,c[f],0)):(o.up.set(0,l[f],0),o.lookAt(0,0,c[f]));const A=this._cubeSize;Xs(s,M*A,f>2?A:0,A,A),h.setRenderTarget(s),_&&h.render(y,o),h.render(e,o)}y.geometry.dispose(),y.material.dispose(),h.toneMapping=p,h.autoClear=u,e.background=g}_textureToCubeUV(e,t){const n=this._renderer,s=e.mapping===Vi||e.mapping===Wi;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=el()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Qo());const r=s?this._cubemapMaterial:this._equirectMaterial,a=new At(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;const l=this._cubeSize;Xs(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,Xr)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Ko[(s-r-1)%Ko.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,s,r){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new At(this._lodPlanes[s],c),p=c.uniforms,m=this._sizeLods[n]-1,y=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*ai-1),_=r/y,g=isFinite(r)?1+Math.floor(h*_):ai;g>ai&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${ai}`);const f=[];let M=0;for(let T=0;T<ai;++T){const C=T/_,S=Math.exp(-C*C/2);f.push(S),T===0?M+=S:T<g&&(M+=2*S)}for(let T=0;T<f.length;T++)f[T]=f[T]/M;p.envMap.value=e.texture,p.samples.value=g,p.weights.value=f,p.latitudinal.value=a==="latitudinal",o&&(p.poleAxis.value=o);const{_lodMax:A}=this;p.dTheta.value=y,p.mipInt.value=A-n;const b=this._sizeLods[s],O=3*b*(s>A-Ii?s-A+Ii:0),R=4*(this._cubeSize-b);Xs(t,O,R,3*b,2*b),l.setRenderTarget(t),l.render(u,Xr)}}function pp(i){const e=[],t=[],n=[];let s=i;const r=i-Ii+1+Yo.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);t.push(o);let l=1/o;a>i-Ii?l=Yo[a-i+Ii-1]:a===0&&(l=0),n.push(l);const c=1/(o-2),h=-c,u=1+c,p=[h,h,u,h,u,u,h,h,u,u,h,u],m=6,y=6,_=3,g=2,f=1,M=new Float32Array(_*y*m),A=new Float32Array(g*y*m),b=new Float32Array(f*y*m);for(let R=0;R<m;R++){const T=R%3*2/3-1,C=R>2?0:-1,S=[T,C,0,T+2/3,C,0,T+2/3,C+1,0,T,C,0,T+2/3,C+1,0,T,C+1,0];M.set(S,_*y*R),A.set(p,g*y*R);const d=[R,R,R,R,R,R];b.set(d,f*y*R)}const O=new jt;O.setAttribute("position",new Ht(M,_)),O.setAttribute("uv",new Ht(A,g)),O.setAttribute("faceIndex",new Ht(b,f)),e.push(O),s>Ii&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Jo(i,e,t){const n=new di(i,e,t);return n.texture.mapping=_r,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Xs(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function mp(i,e,t){const n=new Float32Array(ai),s=new D(0,1,0);return new Ln({name:"SphericalGaussianBlur",defines:{n:ai,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:ao(),fragmentShader:`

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
		`,blending:Xn,depthTest:!1,depthWrite:!1})}function Qo(){return new Ln({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ao(),fragmentShader:`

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
		`,blending:Xn,depthTest:!1,depthWrite:!1})}function el(){return new Ln({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ao(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Xn,depthTest:!1,depthWrite:!1})}function ao(){return`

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
	`}function gp(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){const l=o.mapping,c=l===ma||l===ga,h=l===Vi||l===Wi;if(c||h){let u=e.get(o);const p=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==p)return t===null&&(t=new Zo(i)),u=c?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{const m=o.image;return c&&m&&m.height>0||h&&m&&s(m)?(t===null&&(t=new Zo(i)),u=c?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let l=0;const c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){const l=o.target;l.removeEventListener("dispose",r);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function yp(i){const e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&ls("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function _p(i,e,t,n){const s={},r=new WeakMap;function a(u){const p=u.target;p.index!==null&&e.remove(p.index);for(const y in p.attributes)e.remove(p.attributes[y]);for(const y in p.morphAttributes){const _=p.morphAttributes[y];for(let g=0,f=_.length;g<f;g++)e.remove(_[g])}p.removeEventListener("dispose",a),delete s[p.id];const m=r.get(p);m&&(e.remove(m),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function o(u,p){return s[p.id]===!0||(p.addEventListener("dispose",a),s[p.id]=!0,t.memory.geometries++),p}function l(u){const p=u.attributes;for(const y in p)e.update(p[y],i.ARRAY_BUFFER);const m=u.morphAttributes;for(const y in m){const _=m[y];for(let g=0,f=_.length;g<f;g++)e.update(_[g],i.ARRAY_BUFFER)}}function c(u){const p=[],m=u.index,y=u.attributes.position;let _=0;if(m!==null){const M=m.array;_=m.version;for(let A=0,b=M.length;A<b;A+=3){const O=M[A+0],R=M[A+1],T=M[A+2];p.push(O,R,R,T,T,O)}}else if(y!==void 0){const M=y.array;_=y.version;for(let A=0,b=M.length/3-1;A<b;A+=3){const O=A+0,R=A+1,T=A+2;p.push(O,R,R,T,T,O)}}else return;const g=new(ac(p)?uc:hc)(p,1);g.version=_;const f=r.get(u);f&&e.remove(f),r.set(u,g)}function h(u){const p=r.get(u);if(p){const m=u.index;m!==null&&p.version<m.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function vp(i,e,t){let n;function s(p){n=p}let r,a;function o(p){r=p.type,a=p.bytesPerElement}function l(p,m){i.drawElements(n,m,r,p*a),t.update(m,n,1)}function c(p,m,y){y!==0&&(i.drawElementsInstanced(n,m,r,p*a,y),t.update(m,n,y))}function h(p,m,y){if(y===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,r,p,0,y);let g=0;for(let f=0;f<y;f++)g+=m[f];t.update(g,n,1)}function u(p,m,y,_){if(y===0)return;const g=e.get("WEBGL_multi_draw");if(g===null)for(let f=0;f<p.length;f++)c(p[f]/a,m[f],_[f]);else{g.multiDrawElementsInstancedWEBGL(n,m,0,r,p,0,_,0,y);let f=0;for(let M=0;M<y;M++)f+=m[M]*_[M];t.update(f,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function bp(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function xp(i,e,t){const n=new WeakMap,s=new ft;function r(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let p=n.get(o);if(p===void 0||p.count!==u){let d=function(){C.dispose(),n.delete(o),o.removeEventListener("dispose",d)};var m=d;p!==void 0&&p.texture.dispose();const y=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],M=o.morphAttributes.normal||[],A=o.morphAttributes.color||[];let b=0;y===!0&&(b=1),_===!0&&(b=2),g===!0&&(b=3);let O=o.attributes.position.count*b,R=1;O>e.maxTextureSize&&(R=Math.ceil(O/e.maxTextureSize),O=e.maxTextureSize);const T=new Float32Array(O*R*4*u),C=new lc(T,O,R,u);C.type=Tn,C.needsUpdate=!0;const S=b*4;for(let w=0;w<u;w++){const I=f[w],P=M[w],N=A[w],q=O*R*4*w;for(let W=0;W<I.count;W++){const V=W*S;y===!0&&(s.fromBufferAttribute(I,W),T[q+V+0]=s.x,T[q+V+1]=s.y,T[q+V+2]=s.z,T[q+V+3]=0),_===!0&&(s.fromBufferAttribute(P,W),T[q+V+4]=s.x,T[q+V+5]=s.y,T[q+V+6]=s.z,T[q+V+7]=0),g===!0&&(s.fromBufferAttribute(N,W),T[q+V+8]=s.x,T[q+V+9]=s.y,T[q+V+10]=s.z,T[q+V+11]=N.itemSize===4?s.w:1)}}p={count:u,texture:C,size:new Ie(O,R)},n.set(o,p),o.addEventListener("dispose",d)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let y=0;for(let g=0;g<c.length;g++)y+=c[g];const _=o.morphTargetsRelative?1:1-y;l.getUniforms().setValue(i,"morphTargetBaseInfluence",_),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",p.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:r}}function wp(i,e,t,n){let s=new WeakMap;function r(l){const c=n.render.frame,h=l.geometry,u=e.get(l,h);if(s.get(u)!==c&&(e.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const p=l.skeleton;s.get(p)!==c&&(p.update(),s.set(p,c))}return u}function a(){s=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}class yc extends kt{constructor(e,t,n,s,r,a,o,l,c,h=Bi){if(h!==Bi&&h!==qi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Bi&&(n=ui),n===void 0&&h===qi&&(n=Xi),super(null,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:rn,this.minFilter=l!==void 0?l:rn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const _c=new kt,tl=new yc(1,1),vc=new lc,bc=new au,xc=new pc,nl=[],il=[],sl=new Float32Array(16),rl=new Float32Array(9),al=new Float32Array(4);function Zi(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let r=nl[s];if(r===void 0&&(r=new Float32Array(s),nl[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function gt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function yt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function br(i,e){let t=il[e];t===void 0&&(t=new Int32Array(e),il[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Sp(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Mp(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(gt(t,e))return;i.uniform2fv(this.addr,e),yt(t,e)}}function Ep(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(gt(t,e))return;i.uniform3fv(this.addr,e),yt(t,e)}}function Tp(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(gt(t,e))return;i.uniform4fv(this.addr,e),yt(t,e)}}function Ap(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(gt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),yt(t,e)}else{if(gt(t,n))return;al.set(n),i.uniformMatrix2fv(this.addr,!1,al),yt(t,n)}}function Rp(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(gt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),yt(t,e)}else{if(gt(t,n))return;rl.set(n),i.uniformMatrix3fv(this.addr,!1,rl),yt(t,n)}}function Cp(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(gt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),yt(t,e)}else{if(gt(t,n))return;sl.set(n),i.uniformMatrix4fv(this.addr,!1,sl),yt(t,n)}}function Pp(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function kp(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(gt(t,e))return;i.uniform2iv(this.addr,e),yt(t,e)}}function Dp(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(gt(t,e))return;i.uniform3iv(this.addr,e),yt(t,e)}}function Lp(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(gt(t,e))return;i.uniform4iv(this.addr,e),yt(t,e)}}function Up(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Ip(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(gt(t,e))return;i.uniform2uiv(this.addr,e),yt(t,e)}}function Np(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(gt(t,e))return;i.uniform3uiv(this.addr,e),yt(t,e)}}function Fp(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(gt(t,e))return;i.uniform4uiv(this.addr,e),yt(t,e)}}function Op(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(tl.compareFunction=rc,r=tl):r=_c,t.setTexture2D(e||r,s)}function zp(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||bc,s)}function Bp(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||xc,s)}function Hp(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||vc,s)}function Gp(i){switch(i){case 5126:return Sp;case 35664:return Mp;case 35665:return Ep;case 35666:return Tp;case 35674:return Ap;case 35675:return Rp;case 35676:return Cp;case 5124:case 35670:return Pp;case 35667:case 35671:return kp;case 35668:case 35672:return Dp;case 35669:case 35673:return Lp;case 5125:return Up;case 36294:return Ip;case 36295:return Np;case 36296:return Fp;case 35678:case 36198:case 36298:case 36306:case 35682:return Op;case 35679:case 36299:case 36307:return zp;case 35680:case 36300:case 36308:case 36293:return Bp;case 36289:case 36303:case 36311:case 36292:return Hp}}function Vp(i,e){i.uniform1fv(this.addr,e)}function Wp(i,e){const t=Zi(e,this.size,2);i.uniform2fv(this.addr,t)}function Xp(i,e){const t=Zi(e,this.size,3);i.uniform3fv(this.addr,t)}function qp(i,e){const t=Zi(e,this.size,4);i.uniform4fv(this.addr,t)}function jp(i,e){const t=Zi(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Yp(i,e){const t=Zi(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function $p(i,e){const t=Zi(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Kp(i,e){i.uniform1iv(this.addr,e)}function Zp(i,e){i.uniform2iv(this.addr,e)}function Jp(i,e){i.uniform3iv(this.addr,e)}function Qp(i,e){i.uniform4iv(this.addr,e)}function em(i,e){i.uniform1uiv(this.addr,e)}function tm(i,e){i.uniform2uiv(this.addr,e)}function nm(i,e){i.uniform3uiv(this.addr,e)}function im(i,e){i.uniform4uiv(this.addr,e)}function sm(i,e,t){const n=this.cache,s=e.length,r=br(t,s);gt(n,r)||(i.uniform1iv(this.addr,r),yt(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||_c,r[a])}function rm(i,e,t){const n=this.cache,s=e.length,r=br(t,s);gt(n,r)||(i.uniform1iv(this.addr,r),yt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||bc,r[a])}function am(i,e,t){const n=this.cache,s=e.length,r=br(t,s);gt(n,r)||(i.uniform1iv(this.addr,r),yt(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||xc,r[a])}function om(i,e,t){const n=this.cache,s=e.length,r=br(t,s);gt(n,r)||(i.uniform1iv(this.addr,r),yt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||vc,r[a])}function lm(i){switch(i){case 5126:return Vp;case 35664:return Wp;case 35665:return Xp;case 35666:return qp;case 35674:return jp;case 35675:return Yp;case 35676:return $p;case 5124:case 35670:return Kp;case 35667:case 35671:return Zp;case 35668:case 35672:return Jp;case 35669:case 35673:return Qp;case 5125:return em;case 36294:return tm;case 36295:return nm;case 36296:return im;case 35678:case 36198:case 36298:case 36306:case 35682:return sm;case 35679:case 36299:case 36307:return rm;case 35680:case 36300:case 36308:case 36293:return am;case 36289:case 36303:case 36311:case 36292:return om}}class cm{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Gp(t.type)}}class hm{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=lm(t.type)}}class um{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(e,t[o.id],n)}}}const Kr=/(\w+)(\])?(\[|\.)?/g;function ol(i,e){i.seq.push(e),i.map[e.id]=e}function dm(i,e,t){const n=i.name,s=n.length;for(Kr.lastIndex=0;;){const r=Kr.exec(n),a=Kr.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){ol(t,c===void 0?new cm(o,i,e):new hm(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new um(o),ol(t,u)),t=u}}}class cr{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);dm(r,a,this)}}setValue(e,t,n,s){const r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){const o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,r=e.length;s!==r;++s){const a=e[s];a.id in t&&n.push(a)}return n}}function ll(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const fm=37297;let pm=0;function mm(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}const cl=new De;function gm(i){qe._getMatrix(cl,qe.workingColorSpace,i);const e=`mat3( ${cl.elements.map(t=>t.toFixed(4))} )`;switch(qe.getTransfer(i)){case vr:return[e,"LinearTransferOETF"];case Qe:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function hl(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+mm(i.getShaderSource(e),a)}else return s}function ym(i,e){const t=gm(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function _m(i,e){let t;switch(e){case yh:t="Linear";break;case _h:t="Reinhard";break;case vh:t="Cineon";break;case bh:t="ACESFilmic";break;case wh:t="AgX";break;case Sh:t="Neutral";break;case xh:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const qs=new D;function vm(){qe.getLuminanceCoefficients(qs);const i=qs.x.toFixed(4),e=qs.y.toFixed(4),t=qs.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function bm(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(cs).join(`
`)}function xm(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function wm(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(e,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function cs(i){return i!==""}function ul(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function dl(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Sm=/^[ \t]*#include +<([\w\d./]+)>/gm;function qa(i){return i.replace(Sm,Em)}const Mm=new Map;function Em(i,e){let t=Ue[e];if(t===void 0){const n=Mm.get(e);if(n!==void 0)t=Ue[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return qa(t)}const Tm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function fl(i){return i.replace(Tm,Am)}function Am(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function pl(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function Rm(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===ql?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Kc?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Sn&&(e="SHADOWMAP_TYPE_VSM"),e}function Cm(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Vi:case Wi:e="ENVMAP_TYPE_CUBE";break;case _r:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Pm(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Wi:e="ENVMAP_MODE_REFRACTION";break}return e}function km(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case jl:e="ENVMAP_BLENDING_MULTIPLY";break;case mh:e="ENVMAP_BLENDING_MIX";break;case gh:e="ENVMAP_BLENDING_ADD";break}return e}function Dm(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function Lm(i,e,t,n){const s=i.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=Rm(t),c=Cm(t),h=Pm(t),u=km(t),p=Dm(t),m=bm(t),y=xm(r),_=s.createProgram();let g,f,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y].filter(cs).join(`
`),g.length>0&&(g+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y].filter(cs).join(`
`),f.length>0&&(f+=`
`)):(g=[pl(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(cs).join(`
`),f=[pl(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==qn?"#define TONE_MAPPING":"",t.toneMapping!==qn?Ue.tonemapping_pars_fragment:"",t.toneMapping!==qn?_m("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ue.colorspace_pars_fragment,ym("linearToOutputTexel",t.outputColorSpace),vm(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(cs).join(`
`)),a=qa(a),a=ul(a,t),a=dl(a,t),o=qa(o),o=ul(o,t),o=dl(o,t),a=fl(a),o=fl(o),t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,g=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,f=["#define varying in",t.glslVersion===To?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===To?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);const A=M+g+a,b=M+f+o,O=ll(s,s.VERTEX_SHADER,A),R=ll(s,s.FRAGMENT_SHADER,b);s.attachShader(_,O),s.attachShader(_,R),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function T(w){if(i.debug.checkShaderErrors){const I=s.getProgramInfoLog(_).trim(),P=s.getShaderInfoLog(O).trim(),N=s.getShaderInfoLog(R).trim();let q=!0,W=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(q=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,O,R);else{const V=hl(s,O,"vertex"),G=hl(s,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+I+`
`+V+`
`+G)}else I!==""?console.warn("THREE.WebGLProgram: Program Info Log:",I):(P===""||N==="")&&(W=!1);W&&(w.diagnostics={runnable:q,programLog:I,vertexShader:{log:P,prefix:g},fragmentShader:{log:N,prefix:f}})}s.deleteShader(O),s.deleteShader(R),C=new cr(s,_),S=wm(s,_)}let C;this.getUniforms=function(){return C===void 0&&T(this),C};let S;this.getAttributes=function(){return S===void 0&&T(this),S};let d=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return d===!1&&(d=s.getProgramParameter(_,fm)),d},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=pm++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=O,this.fragmentShader=R,this}let Um=0;class Im{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new Nm(e),t.set(e,n)),n}}class Nm{constructor(e){this.id=Um++,this.code=e,this.usedTimes=0}}function Fm(i,e,t,n,s,r,a){const o=new ro,l=new Im,c=new Set,h=[],u=s.logarithmicDepthBuffer,p=s.vertexTextures;let m=s.precision;const y={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(S){return c.add(S),S===0?"uv":`uv${S}`}function g(S,d,w,I,P){const N=I.fog,q=P.geometry,W=S.isMeshStandardMaterial?I.environment:null,V=(S.isMeshStandardMaterial?t:e).get(S.envMap||W),G=V&&V.mapping===_r?V.image.height:null,ie=y[S.type];S.precision!==null&&(m=s.getMaxPrecision(S.precision),m!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",m,"instead."));const ue=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,ve=ue!==void 0?ue.length:0;let Ne=0;q.morphAttributes.position!==void 0&&(Ne=1),q.morphAttributes.normal!==void 0&&(Ne=2),q.morphAttributes.color!==void 0&&(Ne=3);let Ke,j,te,_e;if(ie){const Ze=fn[ie];Ke=Ze.vertexShader,j=Ze.fragmentShader}else Ke=S.vertexShader,j=S.fragmentShader,l.update(S),te=l.getVertexShaderID(S),_e=l.getFragmentShaderID(S);const ae=i.getRenderTarget(),Ee=i.state.buffers.depth.getReversed(),Ce=P.isInstancedMesh===!0,Oe=P.isBatchedMesh===!0,at=!!S.map,We=!!S.matcap,ut=!!V,F=!!S.aoMap,Gt=!!S.lightMap,ze=!!S.bumpMap,Be=!!S.normalMap,Se=!!S.displacementMap,it=!!S.emissiveMap,we=!!S.metalnessMap,E=!!S.roughnessMap,v=S.anisotropy>0,z=S.clearcoat>0,$=S.dispersion>0,Z=S.iridescence>0,Y=S.sheen>0,be=S.transmission>0,oe=v&&!!S.anisotropyMap,de=z&&!!S.clearcoatMap,Xe=z&&!!S.clearcoatNormalMap,Q=z&&!!S.clearcoatRoughnessMap,fe=Z&&!!S.iridescenceMap,Me=Z&&!!S.iridescenceThicknessMap,Te=Y&&!!S.sheenColorMap,pe=Y&&!!S.sheenRoughnessMap,He=!!S.specularMap,Le=!!S.specularColorMap,tt=!!S.specularIntensityMap,k=be&&!!S.transmissionMap,re=be&&!!S.thicknessMap,X=!!S.gradientMap,K=!!S.alphaMap,he=S.alphaTest>0,le=!!S.alphaHash,Pe=!!S.extensions;let lt=qn;S.toneMapped&&(ae===null||ae.isXRRenderTarget===!0)&&(lt=i.toneMapping);const wt={shaderID:ie,shaderType:S.type,shaderName:S.name,vertexShader:Ke,fragmentShader:j,defines:S.defines,customVertexShaderID:te,customFragmentShaderID:_e,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:m,batching:Oe,batchingColor:Oe&&P._colorsTexture!==null,instancing:Ce,instancingColor:Ce&&P.instanceColor!==null,instancingMorph:Ce&&P.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:ae===null?i.outputColorSpace:ae.isXRRenderTarget===!0?ae.texture.colorSpace:Yi,alphaToCoverage:!!S.alphaToCoverage,map:at,matcap:We,envMap:ut,envMapMode:ut&&V.mapping,envMapCubeUVHeight:G,aoMap:F,lightMap:Gt,bumpMap:ze,normalMap:Be,displacementMap:p&&Se,emissiveMap:it,normalMapObjectSpace:Be&&S.normalMapType===Rh,normalMapTangentSpace:Be&&S.normalMapType===Ah,metalnessMap:we,roughnessMap:E,anisotropy:v,anisotropyMap:oe,clearcoat:z,clearcoatMap:de,clearcoatNormalMap:Xe,clearcoatRoughnessMap:Q,dispersion:$,iridescence:Z,iridescenceMap:fe,iridescenceThicknessMap:Me,sheen:Y,sheenColorMap:Te,sheenRoughnessMap:pe,specularMap:He,specularColorMap:Le,specularIntensityMap:tt,transmission:be,transmissionMap:k,thicknessMap:re,gradientMap:X,opaque:S.transparent===!1&&S.blending===zi&&S.alphaToCoverage===!1,alphaMap:K,alphaTest:he,alphaHash:le,combine:S.combine,mapUv:at&&_(S.map.channel),aoMapUv:F&&_(S.aoMap.channel),lightMapUv:Gt&&_(S.lightMap.channel),bumpMapUv:ze&&_(S.bumpMap.channel),normalMapUv:Be&&_(S.normalMap.channel),displacementMapUv:Se&&_(S.displacementMap.channel),emissiveMapUv:it&&_(S.emissiveMap.channel),metalnessMapUv:we&&_(S.metalnessMap.channel),roughnessMapUv:E&&_(S.roughnessMap.channel),anisotropyMapUv:oe&&_(S.anisotropyMap.channel),clearcoatMapUv:de&&_(S.clearcoatMap.channel),clearcoatNormalMapUv:Xe&&_(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Q&&_(S.clearcoatRoughnessMap.channel),iridescenceMapUv:fe&&_(S.iridescenceMap.channel),iridescenceThicknessMapUv:Me&&_(S.iridescenceThicknessMap.channel),sheenColorMapUv:Te&&_(S.sheenColorMap.channel),sheenRoughnessMapUv:pe&&_(S.sheenRoughnessMap.channel),specularMapUv:He&&_(S.specularMap.channel),specularColorMapUv:Le&&_(S.specularColorMap.channel),specularIntensityMapUv:tt&&_(S.specularIntensityMap.channel),transmissionMapUv:k&&_(S.transmissionMap.channel),thicknessMapUv:re&&_(S.thicknessMap.channel),alphaMapUv:K&&_(S.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(Be||v),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!q.attributes.uv&&(at||K),fog:!!N,useFog:S.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Ee,skinning:P.isSkinnedMesh===!0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:ve,morphTextureStride:Ne,numDirLights:d.directional.length,numPointLights:d.point.length,numSpotLights:d.spot.length,numSpotLightMaps:d.spotLightMap.length,numRectAreaLights:d.rectArea.length,numHemiLights:d.hemi.length,numDirLightShadows:d.directionalShadowMap.length,numPointLightShadows:d.pointShadowMap.length,numSpotLightShadows:d.spotShadowMap.length,numSpotLightShadowsWithMaps:d.numSpotLightShadowsWithMaps,numLightProbes:d.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&w.length>0,shadowMapType:i.shadowMap.type,toneMapping:lt,decodeVideoTexture:at&&S.map.isVideoTexture===!0&&qe.getTransfer(S.map.colorSpace)===Qe,decodeVideoTextureEmissive:it&&S.emissiveMap.isVideoTexture===!0&&qe.getTransfer(S.emissiveMap.colorSpace)===Qe,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===pn,flipSided:S.side===Ft,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Pe&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Pe&&S.extensions.multiDraw===!0||Oe)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return wt.vertexUv1s=c.has(1),wt.vertexUv2s=c.has(2),wt.vertexUv3s=c.has(3),c.clear(),wt}function f(S){const d=[];if(S.shaderID?d.push(S.shaderID):(d.push(S.customVertexShaderID),d.push(S.customFragmentShaderID)),S.defines!==void 0)for(const w in S.defines)d.push(w),d.push(S.defines[w]);return S.isRawShaderMaterial===!1&&(M(d,S),A(d,S),d.push(i.outputColorSpace)),d.push(S.customProgramCacheKey),d.join()}function M(S,d){S.push(d.precision),S.push(d.outputColorSpace),S.push(d.envMapMode),S.push(d.envMapCubeUVHeight),S.push(d.mapUv),S.push(d.alphaMapUv),S.push(d.lightMapUv),S.push(d.aoMapUv),S.push(d.bumpMapUv),S.push(d.normalMapUv),S.push(d.displacementMapUv),S.push(d.emissiveMapUv),S.push(d.metalnessMapUv),S.push(d.roughnessMapUv),S.push(d.anisotropyMapUv),S.push(d.clearcoatMapUv),S.push(d.clearcoatNormalMapUv),S.push(d.clearcoatRoughnessMapUv),S.push(d.iridescenceMapUv),S.push(d.iridescenceThicknessMapUv),S.push(d.sheenColorMapUv),S.push(d.sheenRoughnessMapUv),S.push(d.specularMapUv),S.push(d.specularColorMapUv),S.push(d.specularIntensityMapUv),S.push(d.transmissionMapUv),S.push(d.thicknessMapUv),S.push(d.combine),S.push(d.fogExp2),S.push(d.sizeAttenuation),S.push(d.morphTargetsCount),S.push(d.morphAttributeCount),S.push(d.numDirLights),S.push(d.numPointLights),S.push(d.numSpotLights),S.push(d.numSpotLightMaps),S.push(d.numHemiLights),S.push(d.numRectAreaLights),S.push(d.numDirLightShadows),S.push(d.numPointLightShadows),S.push(d.numSpotLightShadows),S.push(d.numSpotLightShadowsWithMaps),S.push(d.numLightProbes),S.push(d.shadowMapType),S.push(d.toneMapping),S.push(d.numClippingPlanes),S.push(d.numClipIntersection),S.push(d.depthPacking)}function A(S,d){o.disableAll(),d.supportsVertexTextures&&o.enable(0),d.instancing&&o.enable(1),d.instancingColor&&o.enable(2),d.instancingMorph&&o.enable(3),d.matcap&&o.enable(4),d.envMap&&o.enable(5),d.normalMapObjectSpace&&o.enable(6),d.normalMapTangentSpace&&o.enable(7),d.clearcoat&&o.enable(8),d.iridescence&&o.enable(9),d.alphaTest&&o.enable(10),d.vertexColors&&o.enable(11),d.vertexAlphas&&o.enable(12),d.vertexUv1s&&o.enable(13),d.vertexUv2s&&o.enable(14),d.vertexUv3s&&o.enable(15),d.vertexTangents&&o.enable(16),d.anisotropy&&o.enable(17),d.alphaHash&&o.enable(18),d.batching&&o.enable(19),d.dispersion&&o.enable(20),d.batchingColor&&o.enable(21),S.push(o.mask),o.disableAll(),d.fog&&o.enable(0),d.useFog&&o.enable(1),d.flatShading&&o.enable(2),d.logarithmicDepthBuffer&&o.enable(3),d.reverseDepthBuffer&&o.enable(4),d.skinning&&o.enable(5),d.morphTargets&&o.enable(6),d.morphNormals&&o.enable(7),d.morphColors&&o.enable(8),d.premultipliedAlpha&&o.enable(9),d.shadowMapEnabled&&o.enable(10),d.doubleSided&&o.enable(11),d.flipSided&&o.enable(12),d.useDepthPacking&&o.enable(13),d.dithering&&o.enable(14),d.transmission&&o.enable(15),d.sheen&&o.enable(16),d.opaque&&o.enable(17),d.pointsUvs&&o.enable(18),d.decodeVideoTexture&&o.enable(19),d.decodeVideoTextureEmissive&&o.enable(20),d.alphaToCoverage&&o.enable(21),S.push(o.mask)}function b(S){const d=y[S.type];let w;if(d){const I=fn[d];w=_u.clone(I.uniforms)}else w=S.uniforms;return w}function O(S,d){let w;for(let I=0,P=h.length;I<P;I++){const N=h[I];if(N.cacheKey===d){w=N,++w.usedTimes;break}}return w===void 0&&(w=new Lm(i,d,S,r),h.push(w)),w}function R(S){if(--S.usedTimes===0){const d=h.indexOf(S);h[d]=h[h.length-1],h.pop(),S.destroy()}}function T(S){l.remove(S)}function C(){l.dispose()}return{getParameters:g,getProgramCacheKey:f,getUniforms:b,acquireProgram:O,releaseProgram:R,releaseShaderCache:T,programs:h,dispose:C}}function Om(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function zm(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function ml(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function gl(){const i=[];let e=0;const t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u,p,m,y,_,g){let f=i[e];return f===void 0?(f={id:u.id,object:u,geometry:p,material:m,groupOrder:y,renderOrder:u.renderOrder,z:_,group:g},i[e]=f):(f.id=u.id,f.object=u,f.geometry=p,f.material=m,f.groupOrder=y,f.renderOrder=u.renderOrder,f.z=_,f.group=g),e++,f}function o(u,p,m,y,_,g){const f=a(u,p,m,y,_,g);m.transmission>0?n.push(f):m.transparent===!0?s.push(f):t.push(f)}function l(u,p,m,y,_,g){const f=a(u,p,m,y,_,g);m.transmission>0?n.unshift(f):m.transparent===!0?s.unshift(f):t.unshift(f)}function c(u,p){t.length>1&&t.sort(u||zm),n.length>1&&n.sort(p||ml),s.length>1&&s.sort(p||ml)}function h(){for(let u=e,p=i.length;u<p;u++){const m=i[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function Bm(){let i=new WeakMap;function e(n,s){const r=i.get(n);let a;return r===void 0?(a=new gl,i.set(n,[a])):s>=r.length?(a=new gl,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Hm(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new D,color:new Fe};break;case"SpotLight":t={position:new D,direction:new D,color:new Fe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new Fe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new Fe,groundColor:new Fe};break;case"RectAreaLight":t={color:new Fe,position:new D,halfWidth:new D,halfHeight:new D};break}return i[e.id]=t,t}}}function Gm(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ie};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ie};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ie,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let Vm=0;function Wm(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Xm(i){const e=new Hm,t=Gm(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new D);const s=new D,r=new ot,a=new ot;function o(c){let h=0,u=0,p=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let m=0,y=0,_=0,g=0,f=0,M=0,A=0,b=0,O=0,R=0,T=0;c.sort(Wm);for(let S=0,d=c.length;S<d;S++){const w=c[S],I=w.color,P=w.intensity,N=w.distance,q=w.shadow&&w.shadow.map?w.shadow.map.texture:null;if(w.isAmbientLight)h+=I.r*P,u+=I.g*P,p+=I.b*P;else if(w.isLightProbe){for(let W=0;W<9;W++)n.probe[W].addScaledVector(w.sh.coefficients[W],P);T++}else if(w.isDirectionalLight){const W=e.get(w);if(W.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){const V=w.shadow,G=t.get(w);G.shadowIntensity=V.intensity,G.shadowBias=V.bias,G.shadowNormalBias=V.normalBias,G.shadowRadius=V.radius,G.shadowMapSize=V.mapSize,n.directionalShadow[m]=G,n.directionalShadowMap[m]=q,n.directionalShadowMatrix[m]=w.shadow.matrix,M++}n.directional[m]=W,m++}else if(w.isSpotLight){const W=e.get(w);W.position.setFromMatrixPosition(w.matrixWorld),W.color.copy(I).multiplyScalar(P),W.distance=N,W.coneCos=Math.cos(w.angle),W.penumbraCos=Math.cos(w.angle*(1-w.penumbra)),W.decay=w.decay,n.spot[_]=W;const V=w.shadow;if(w.map&&(n.spotLightMap[O]=w.map,O++,V.updateMatrices(w),w.castShadow&&R++),n.spotLightMatrix[_]=V.matrix,w.castShadow){const G=t.get(w);G.shadowIntensity=V.intensity,G.shadowBias=V.bias,G.shadowNormalBias=V.normalBias,G.shadowRadius=V.radius,G.shadowMapSize=V.mapSize,n.spotShadow[_]=G,n.spotShadowMap[_]=q,b++}_++}else if(w.isRectAreaLight){const W=e.get(w);W.color.copy(I).multiplyScalar(P),W.halfWidth.set(w.width*.5,0,0),W.halfHeight.set(0,w.height*.5,0),n.rectArea[g]=W,g++}else if(w.isPointLight){const W=e.get(w);if(W.color.copy(w.color).multiplyScalar(w.intensity),W.distance=w.distance,W.decay=w.decay,w.castShadow){const V=w.shadow,G=t.get(w);G.shadowIntensity=V.intensity,G.shadowBias=V.bias,G.shadowNormalBias=V.normalBias,G.shadowRadius=V.radius,G.shadowMapSize=V.mapSize,G.shadowCameraNear=V.camera.near,G.shadowCameraFar=V.camera.far,n.pointShadow[y]=G,n.pointShadowMap[y]=q,n.pointShadowMatrix[y]=w.shadow.matrix,A++}n.point[y]=W,y++}else if(w.isHemisphereLight){const W=e.get(w);W.skyColor.copy(w.color).multiplyScalar(P),W.groundColor.copy(w.groundColor).multiplyScalar(P),n.hemi[f]=W,f++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=se.LTC_FLOAT_1,n.rectAreaLTC2=se.LTC_FLOAT_2):(n.rectAreaLTC1=se.LTC_HALF_1,n.rectAreaLTC2=se.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=p;const C=n.hash;(C.directionalLength!==m||C.pointLength!==y||C.spotLength!==_||C.rectAreaLength!==g||C.hemiLength!==f||C.numDirectionalShadows!==M||C.numPointShadows!==A||C.numSpotShadows!==b||C.numSpotMaps!==O||C.numLightProbes!==T)&&(n.directional.length=m,n.spot.length=_,n.rectArea.length=g,n.point.length=y,n.hemi.length=f,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=A,n.pointShadowMap.length=A,n.spotShadow.length=b,n.spotShadowMap.length=b,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=A,n.spotLightMatrix.length=b+O-R,n.spotLightMap.length=O,n.numSpotLightShadowsWithMaps=R,n.numLightProbes=T,C.directionalLength=m,C.pointLength=y,C.spotLength=_,C.rectAreaLength=g,C.hemiLength=f,C.numDirectionalShadows=M,C.numPointShadows=A,C.numSpotShadows=b,C.numSpotMaps=O,C.numLightProbes=T,n.version=Vm++)}function l(c,h){let u=0,p=0,m=0,y=0,_=0;const g=h.matrixWorldInverse;for(let f=0,M=c.length;f<M;f++){const A=c[f];if(A.isDirectionalLight){const b=n.directional[u];b.direction.setFromMatrixPosition(A.matrixWorld),s.setFromMatrixPosition(A.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(g),u++}else if(A.isSpotLight){const b=n.spot[m];b.position.setFromMatrixPosition(A.matrixWorld),b.position.applyMatrix4(g),b.direction.setFromMatrixPosition(A.matrixWorld),s.setFromMatrixPosition(A.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(g),m++}else if(A.isRectAreaLight){const b=n.rectArea[y];b.position.setFromMatrixPosition(A.matrixWorld),b.position.applyMatrix4(g),a.identity(),r.copy(A.matrixWorld),r.premultiply(g),a.extractRotation(r),b.halfWidth.set(A.width*.5,0,0),b.halfHeight.set(0,A.height*.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),y++}else if(A.isPointLight){const b=n.point[p];b.position.setFromMatrixPosition(A.matrixWorld),b.position.applyMatrix4(g),p++}else if(A.isHemisphereLight){const b=n.hemi[_];b.direction.setFromMatrixPosition(A.matrixWorld),b.direction.transformDirection(g),_++}}}return{setup:o,setupView:l,state:n}}function yl(i){const e=new Xm(i),t=[],n=[];function s(h){c.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function a(h){n.push(h)}function o(){e.setup(t)}function l(h){e.setupView(t,h)}const c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function qm(i){let e=new WeakMap;function t(s,r=0){const a=e.get(s);let o;return a===void 0?(o=new yl(i),e.set(s,[o])):r>=a.length?(o=new yl(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}class jm extends Ki{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Eh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Ym extends Ki{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const $m=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Km=`uniform sampler2D shadow_pass;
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
}`;function Zm(i,e,t){let n=new mc;const s=new Ie,r=new Ie,a=new ft,o=new jm({depthPacking:Th}),l=new Ym,c={},h=t.maxTextureSize,u={[Pn]:Ft,[Ft]:Pn,[pn]:pn},p=new Ln({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ie},radius:{value:4}},vertexShader:$m,fragmentShader:Km}),m=p.clone();m.defines.HORIZONTAL_PASS=1;const y=new jt;y.setAttribute("position",new Ht(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new At(y,p),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ql;let f=this.type;this.render=function(R,T,C){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||R.length===0)return;const S=i.getRenderTarget(),d=i.getActiveCubeFace(),w=i.getActiveMipmapLevel(),I=i.state;I.setBlending(Xn),I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);const P=f!==Sn&&this.type===Sn,N=f===Sn&&this.type!==Sn;for(let q=0,W=R.length;q<W;q++){const V=R[q],G=V.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",V,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);const ie=G.getFrameExtents();if(s.multiply(ie),r.copy(G.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ie.x),s.x=r.x*ie.x,G.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ie.y),s.y=r.y*ie.y,G.mapSize.y=r.y)),G.map===null||P===!0||N===!0){const ve=this.type!==Sn?{minFilter:rn,magFilter:rn}:{};G.map!==null&&G.map.dispose(),G.map=new di(s.x,s.y,ve),G.map.texture.name=V.name+".shadowMap",G.camera.updateProjectionMatrix()}i.setRenderTarget(G.map),i.clear();const ue=G.getViewportCount();for(let ve=0;ve<ue;ve++){const Ne=G.getViewport(ve);a.set(r.x*Ne.x,r.y*Ne.y,r.x*Ne.z,r.y*Ne.w),I.viewport(a),G.updateMatrices(V,ve),n=G.getFrustum(),b(T,C,G.camera,V,this.type)}G.isPointLightShadow!==!0&&this.type===Sn&&M(G,C),G.needsUpdate=!1}f=this.type,g.needsUpdate=!1,i.setRenderTarget(S,d,w)};function M(R,T){const C=e.update(_);p.defines.VSM_SAMPLES!==R.blurSamples&&(p.defines.VSM_SAMPLES=R.blurSamples,m.defines.VSM_SAMPLES=R.blurSamples,p.needsUpdate=!0,m.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new di(s.x,s.y)),p.uniforms.shadow_pass.value=R.map.texture,p.uniforms.resolution.value=R.mapSize,p.uniforms.radius.value=R.radius,i.setRenderTarget(R.mapPass),i.clear(),i.renderBufferDirect(T,null,C,p,_,null),m.uniforms.shadow_pass.value=R.mapPass.texture,m.uniforms.resolution.value=R.mapSize,m.uniforms.radius.value=R.radius,i.setRenderTarget(R.map),i.clear(),i.renderBufferDirect(T,null,C,m,_,null)}function A(R,T,C,S){let d=null;const w=C.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(w!==void 0)d=w;else if(d=C.isPointLight===!0?l:o,i.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){const I=d.uuid,P=T.uuid;let N=c[I];N===void 0&&(N={},c[I]=N);let q=N[P];q===void 0&&(q=d.clone(),N[P]=q,T.addEventListener("dispose",O)),d=q}if(d.visible=T.visible,d.wireframe=T.wireframe,S===Sn?d.side=T.shadowSide!==null?T.shadowSide:T.side:d.side=T.shadowSide!==null?T.shadowSide:u[T.side],d.alphaMap=T.alphaMap,d.alphaTest=T.alphaTest,d.map=T.map,d.clipShadows=T.clipShadows,d.clippingPlanes=T.clippingPlanes,d.clipIntersection=T.clipIntersection,d.displacementMap=T.displacementMap,d.displacementScale=T.displacementScale,d.displacementBias=T.displacementBias,d.wireframeLinewidth=T.wireframeLinewidth,d.linewidth=T.linewidth,C.isPointLight===!0&&d.isMeshDistanceMaterial===!0){const I=i.properties.get(d);I.light=C}return d}function b(R,T,C,S,d){if(R.visible===!1)return;if(R.layers.test(T.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&d===Sn)&&(!R.frustumCulled||n.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,R.matrixWorld);const P=e.update(R),N=R.material;if(Array.isArray(N)){const q=P.groups;for(let W=0,V=q.length;W<V;W++){const G=q[W],ie=N[G.materialIndex];if(ie&&ie.visible){const ue=A(R,ie,S,d);R.onBeforeShadow(i,R,T,C,P,ue,G),i.renderBufferDirect(C,null,P,ue,R,G),R.onAfterShadow(i,R,T,C,P,ue,G)}}}else if(N.visible){const q=A(R,N,S,d);R.onBeforeShadow(i,R,T,C,P,q,null),i.renderBufferDirect(C,null,P,q,R,null),R.onAfterShadow(i,R,T,C,P,q,null)}}const I=R.children;for(let P=0,N=I.length;P<N;P++)b(I[P],T,C,S,d)}function O(R){R.target.removeEventListener("dispose",O);for(const C in c){const S=c[C],d=R.target.uuid;d in S&&(S[d].dispose(),delete S[d])}}}const Jm={[la]:ca,[ha]:fa,[ua]:pa,[Gi]:da,[ca]:la,[fa]:ha,[pa]:ua,[da]:Gi};function Qm(i,e){function t(){let k=!1;const re=new ft;let X=null;const K=new ft(0,0,0,0);return{setMask:function(he){X!==he&&!k&&(i.colorMask(he,he,he,he),X=he)},setLocked:function(he){k=he},setClear:function(he,le,Pe,lt,wt){wt===!0&&(he*=lt,le*=lt,Pe*=lt),re.set(he,le,Pe,lt),K.equals(re)===!1&&(i.clearColor(he,le,Pe,lt),K.copy(re))},reset:function(){k=!1,X=null,K.set(-1,0,0,0)}}}function n(){let k=!1,re=!1,X=null,K=null,he=null;return{setReversed:function(le){if(re!==le){const Pe=e.get("EXT_clip_control");re?Pe.clipControlEXT(Pe.LOWER_LEFT_EXT,Pe.ZERO_TO_ONE_EXT):Pe.clipControlEXT(Pe.LOWER_LEFT_EXT,Pe.NEGATIVE_ONE_TO_ONE_EXT);const lt=he;he=null,this.setClear(lt)}re=le},getReversed:function(){return re},setTest:function(le){le?ae(i.DEPTH_TEST):Ee(i.DEPTH_TEST)},setMask:function(le){X!==le&&!k&&(i.depthMask(le),X=le)},setFunc:function(le){if(re&&(le=Jm[le]),K!==le){switch(le){case la:i.depthFunc(i.NEVER);break;case ca:i.depthFunc(i.ALWAYS);break;case ha:i.depthFunc(i.LESS);break;case Gi:i.depthFunc(i.LEQUAL);break;case ua:i.depthFunc(i.EQUAL);break;case da:i.depthFunc(i.GEQUAL);break;case fa:i.depthFunc(i.GREATER);break;case pa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}K=le}},setLocked:function(le){k=le},setClear:function(le){he!==le&&(re&&(le=1-le),i.clearDepth(le),he=le)},reset:function(){k=!1,X=null,K=null,he=null,re=!1}}}function s(){let k=!1,re=null,X=null,K=null,he=null,le=null,Pe=null,lt=null,wt=null;return{setTest:function(Ze){k||(Ze?ae(i.STENCIL_TEST):Ee(i.STENCIL_TEST))},setMask:function(Ze){re!==Ze&&!k&&(i.stencilMask(Ze),re=Ze)},setFunc:function(Ze,Yt,gn){(X!==Ze||K!==Yt||he!==gn)&&(i.stencilFunc(Ze,Yt,gn),X=Ze,K=Yt,he=gn)},setOp:function(Ze,Yt,gn){(le!==Ze||Pe!==Yt||lt!==gn)&&(i.stencilOp(Ze,Yt,gn),le=Ze,Pe=Yt,lt=gn)},setLocked:function(Ze){k=Ze},setClear:function(Ze){wt!==Ze&&(i.clearStencil(Ze),wt=Ze)},reset:function(){k=!1,re=null,X=null,K=null,he=null,le=null,Pe=null,lt=null,wt=null}}}const r=new t,a=new n,o=new s,l=new WeakMap,c=new WeakMap;let h={},u={},p=new WeakMap,m=[],y=null,_=!1,g=null,f=null,M=null,A=null,b=null,O=null,R=null,T=new Fe(0,0,0),C=0,S=!1,d=null,w=null,I=null,P=null,N=null;const q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let W=!1,V=0;const G=i.getParameter(i.VERSION);G.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(G)[1]),W=V>=1):G.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),W=V>=2);let ie=null,ue={};const ve=i.getParameter(i.SCISSOR_BOX),Ne=i.getParameter(i.VIEWPORT),Ke=new ft().fromArray(ve),j=new ft().fromArray(Ne);function te(k,re,X,K){const he=new Uint8Array(4),le=i.createTexture();i.bindTexture(k,le),i.texParameteri(k,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(k,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Pe=0;Pe<X;Pe++)k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY?i.texImage3D(re,0,i.RGBA,1,1,K,0,i.RGBA,i.UNSIGNED_BYTE,he):i.texImage2D(re+Pe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,he);return le}const _e={};_e[i.TEXTURE_2D]=te(i.TEXTURE_2D,i.TEXTURE_2D,1),_e[i.TEXTURE_CUBE_MAP]=te(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),_e[i.TEXTURE_2D_ARRAY]=te(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),_e[i.TEXTURE_3D]=te(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ae(i.DEPTH_TEST),a.setFunc(Gi),ze(!1),Be(xo),ae(i.CULL_FACE),F(Xn);function ae(k){h[k]!==!0&&(i.enable(k),h[k]=!0)}function Ee(k){h[k]!==!1&&(i.disable(k),h[k]=!1)}function Ce(k,re){return u[k]!==re?(i.bindFramebuffer(k,re),u[k]=re,k===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=re),k===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=re),!0):!1}function Oe(k,re){let X=m,K=!1;if(k){X=p.get(re),X===void 0&&(X=[],p.set(re,X));const he=k.textures;if(X.length!==he.length||X[0]!==i.COLOR_ATTACHMENT0){for(let le=0,Pe=he.length;le<Pe;le++)X[le]=i.COLOR_ATTACHMENT0+le;X.length=he.length,K=!0}}else X[0]!==i.BACK&&(X[0]=i.BACK,K=!0);K&&i.drawBuffers(X)}function at(k){return y!==k?(i.useProgram(k),y=k,!0):!1}const We={[ri]:i.FUNC_ADD,[Jc]:i.FUNC_SUBTRACT,[Qc]:i.FUNC_REVERSE_SUBTRACT};We[eh]=i.MIN,We[th]=i.MAX;const ut={[nh]:i.ZERO,[ih]:i.ONE,[sh]:i.SRC_COLOR,[aa]:i.SRC_ALPHA,[hh]:i.SRC_ALPHA_SATURATE,[lh]:i.DST_COLOR,[ah]:i.DST_ALPHA,[rh]:i.ONE_MINUS_SRC_COLOR,[oa]:i.ONE_MINUS_SRC_ALPHA,[ch]:i.ONE_MINUS_DST_COLOR,[oh]:i.ONE_MINUS_DST_ALPHA,[uh]:i.CONSTANT_COLOR,[dh]:i.ONE_MINUS_CONSTANT_COLOR,[fh]:i.CONSTANT_ALPHA,[ph]:i.ONE_MINUS_CONSTANT_ALPHA};function F(k,re,X,K,he,le,Pe,lt,wt,Ze){if(k===Xn){_===!0&&(Ee(i.BLEND),_=!1);return}if(_===!1&&(ae(i.BLEND),_=!0),k!==Zc){if(k!==g||Ze!==S){if((f!==ri||b!==ri)&&(i.blendEquation(i.FUNC_ADD),f=ri,b=ri),Ze)switch(k){case zi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case fs:i.blendFunc(i.ONE,i.ONE);break;case wo:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case So:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case zi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case fs:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case wo:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case So:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}M=null,A=null,O=null,R=null,T.set(0,0,0),C=0,g=k,S=Ze}return}he=he||re,le=le||X,Pe=Pe||K,(re!==f||he!==b)&&(i.blendEquationSeparate(We[re],We[he]),f=re,b=he),(X!==M||K!==A||le!==O||Pe!==R)&&(i.blendFuncSeparate(ut[X],ut[K],ut[le],ut[Pe]),M=X,A=K,O=le,R=Pe),(lt.equals(T)===!1||wt!==C)&&(i.blendColor(lt.r,lt.g,lt.b,wt),T.copy(lt),C=wt),g=k,S=!1}function Gt(k,re){k.side===pn?Ee(i.CULL_FACE):ae(i.CULL_FACE);let X=k.side===Ft;re&&(X=!X),ze(X),k.blending===zi&&k.transparent===!1?F(Xn):F(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),a.setFunc(k.depthFunc),a.setTest(k.depthTest),a.setMask(k.depthWrite),r.setMask(k.colorWrite);const K=k.stencilWrite;o.setTest(K),K&&(o.setMask(k.stencilWriteMask),o.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),o.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),it(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?ae(i.SAMPLE_ALPHA_TO_COVERAGE):Ee(i.SAMPLE_ALPHA_TO_COVERAGE)}function ze(k){d!==k&&(k?i.frontFace(i.CW):i.frontFace(i.CCW),d=k)}function Be(k){k!==Yc?(ae(i.CULL_FACE),k!==w&&(k===xo?i.cullFace(i.BACK):k===$c?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ee(i.CULL_FACE),w=k}function Se(k){k!==I&&(W&&i.lineWidth(k),I=k)}function it(k,re,X){k?(ae(i.POLYGON_OFFSET_FILL),(P!==re||N!==X)&&(i.polygonOffset(re,X),P=re,N=X)):Ee(i.POLYGON_OFFSET_FILL)}function we(k){k?ae(i.SCISSOR_TEST):Ee(i.SCISSOR_TEST)}function E(k){k===void 0&&(k=i.TEXTURE0+q-1),ie!==k&&(i.activeTexture(k),ie=k)}function v(k,re,X){X===void 0&&(ie===null?X=i.TEXTURE0+q-1:X=ie);let K=ue[X];K===void 0&&(K={type:void 0,texture:void 0},ue[X]=K),(K.type!==k||K.texture!==re)&&(ie!==X&&(i.activeTexture(X),ie=X),i.bindTexture(k,re||_e[k]),K.type=k,K.texture=re)}function z(){const k=ue[ie];k!==void 0&&k.type!==void 0&&(i.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function $(){try{i.compressedTexImage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Z(){try{i.compressedTexImage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Y(){try{i.texSubImage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function be(){try{i.texSubImage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function oe(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function de(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Xe(){try{i.texStorage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Q(){try{i.texStorage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function fe(){try{i.texImage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Me(){try{i.texImage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Te(k){Ke.equals(k)===!1&&(i.scissor(k.x,k.y,k.z,k.w),Ke.copy(k))}function pe(k){j.equals(k)===!1&&(i.viewport(k.x,k.y,k.z,k.w),j.copy(k))}function He(k,re){let X=c.get(re);X===void 0&&(X=new WeakMap,c.set(re,X));let K=X.get(k);K===void 0&&(K=i.getUniformBlockIndex(re,k.name),X.set(k,K))}function Le(k,re){const K=c.get(re).get(k);l.get(re)!==K&&(i.uniformBlockBinding(re,K,k.__bindingPointIndex),l.set(re,K))}function tt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},ie=null,ue={},u={},p=new WeakMap,m=[],y=null,_=!1,g=null,f=null,M=null,A=null,b=null,O=null,R=null,T=new Fe(0,0,0),C=0,S=!1,d=null,w=null,I=null,P=null,N=null,Ke.set(0,0,i.canvas.width,i.canvas.height),j.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ae,disable:Ee,bindFramebuffer:Ce,drawBuffers:Oe,useProgram:at,setBlending:F,setMaterial:Gt,setFlipSided:ze,setCullFace:Be,setLineWidth:Se,setPolygonOffset:it,setScissorTest:we,activeTexture:E,bindTexture:v,unbindTexture:z,compressedTexImage2D:$,compressedTexImage3D:Z,texImage2D:fe,texImage3D:Me,updateUBOMapping:He,uniformBlockBinding:Le,texStorage2D:Xe,texStorage3D:Q,texSubImage2D:Y,texSubImage3D:be,compressedTexSubImage2D:oe,compressedTexSubImage3D:de,scissor:Te,viewport:pe,reset:tt}}function _l(i,e,t,n){const s=eg(n);switch(t){case Jl:return i*e;case ec:return i*e;case tc:return i*e*2;case nc:return i*e/s.components*s.byteLength;case to:return i*e/s.components*s.byteLength;case ic:return i*e*2/s.components*s.byteLength;case no:return i*e*2/s.components*s.byteLength;case Ql:return i*e*3/s.components*s.byteLength;case sn:return i*e*4/s.components*s.byteLength;case io:return i*e*4/s.components*s.byteLength;case sr:case rr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ar:case or:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ba:case wa:return Math.max(i,16)*Math.max(e,8)/4;case va:case xa:return Math.max(i,8)*Math.max(e,8)/2;case Sa:case Ma:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ea:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ta:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Aa:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Ra:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Ca:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Pa:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case ka:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Da:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case La:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Ua:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Ia:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Na:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Fa:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Oa:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case za:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case lr:case Ba:case Ha:return Math.ceil(i/4)*Math.ceil(e/4)*16;case sc:case Ga:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Va:case Wa:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function eg(i){switch(i){case kn:case $l:return{byteLength:1,components:1};case ps:case Kl:case vs:return{byteLength:2,components:1};case Qa:case eo:return{byteLength:2,components:4};case ui:case Ja:case Tn:return{byteLength:4,components:1};case Zl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function tg(i,e,t,n,s,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ie,h=new WeakMap;let u;const p=new WeakMap;let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function y(E,v){return m?new OffscreenCanvas(E,v):ur("canvas")}function _(E,v,z){let $=1;const Z=we(E);if((Z.width>z||Z.height>z)&&($=z/Math.max(Z.width,Z.height)),$<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){const Y=Math.floor($*Z.width),be=Math.floor($*Z.height);u===void 0&&(u=y(Y,be));const oe=v?y(Y,be):u;return oe.width=Y,oe.height=be,oe.getContext("2d").drawImage(E,0,0,Y,be),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Z.width+"x"+Z.height+") to ("+Y+"x"+be+")."),oe}else return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Z.width+"x"+Z.height+")."),E;return E}function g(E){return E.generateMipmaps}function f(E){i.generateMipmap(E)}function M(E){return E.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?i.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function A(E,v,z,$,Z=!1){if(E!==null){if(i[E]!==void 0)return i[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let Y=v;if(v===i.RED&&(z===i.FLOAT&&(Y=i.R32F),z===i.HALF_FLOAT&&(Y=i.R16F),z===i.UNSIGNED_BYTE&&(Y=i.R8)),v===i.RED_INTEGER&&(z===i.UNSIGNED_BYTE&&(Y=i.R8UI),z===i.UNSIGNED_SHORT&&(Y=i.R16UI),z===i.UNSIGNED_INT&&(Y=i.R32UI),z===i.BYTE&&(Y=i.R8I),z===i.SHORT&&(Y=i.R16I),z===i.INT&&(Y=i.R32I)),v===i.RG&&(z===i.FLOAT&&(Y=i.RG32F),z===i.HALF_FLOAT&&(Y=i.RG16F),z===i.UNSIGNED_BYTE&&(Y=i.RG8)),v===i.RG_INTEGER&&(z===i.UNSIGNED_BYTE&&(Y=i.RG8UI),z===i.UNSIGNED_SHORT&&(Y=i.RG16UI),z===i.UNSIGNED_INT&&(Y=i.RG32UI),z===i.BYTE&&(Y=i.RG8I),z===i.SHORT&&(Y=i.RG16I),z===i.INT&&(Y=i.RG32I)),v===i.RGB_INTEGER&&(z===i.UNSIGNED_BYTE&&(Y=i.RGB8UI),z===i.UNSIGNED_SHORT&&(Y=i.RGB16UI),z===i.UNSIGNED_INT&&(Y=i.RGB32UI),z===i.BYTE&&(Y=i.RGB8I),z===i.SHORT&&(Y=i.RGB16I),z===i.INT&&(Y=i.RGB32I)),v===i.RGBA_INTEGER&&(z===i.UNSIGNED_BYTE&&(Y=i.RGBA8UI),z===i.UNSIGNED_SHORT&&(Y=i.RGBA16UI),z===i.UNSIGNED_INT&&(Y=i.RGBA32UI),z===i.BYTE&&(Y=i.RGBA8I),z===i.SHORT&&(Y=i.RGBA16I),z===i.INT&&(Y=i.RGBA32I)),v===i.RGB&&z===i.UNSIGNED_INT_5_9_9_9_REV&&(Y=i.RGB9_E5),v===i.RGBA){const be=Z?vr:qe.getTransfer($);z===i.FLOAT&&(Y=i.RGBA32F),z===i.HALF_FLOAT&&(Y=i.RGBA16F),z===i.UNSIGNED_BYTE&&(Y=be===Qe?i.SRGB8_ALPHA8:i.RGBA8),z===i.UNSIGNED_SHORT_4_4_4_4&&(Y=i.RGBA4),z===i.UNSIGNED_SHORT_5_5_5_1&&(Y=i.RGB5_A1)}return(Y===i.R16F||Y===i.R32F||Y===i.RG16F||Y===i.RG32F||Y===i.RGBA16F||Y===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Y}function b(E,v){let z;return E?v===null||v===ui||v===Xi?z=i.DEPTH24_STENCIL8:v===Tn?z=i.DEPTH32F_STENCIL8:v===ps&&(z=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===ui||v===Xi?z=i.DEPTH_COMPONENT24:v===Tn?z=i.DEPTH_COMPONENT32F:v===ps&&(z=i.DEPTH_COMPONENT16),z}function O(E,v){return g(E)===!0||E.isFramebufferTexture&&E.minFilter!==rn&&E.minFilter!==qt?Math.log2(Math.max(v.width,v.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?v.mipmaps.length:1}function R(E){const v=E.target;v.removeEventListener("dispose",R),C(v),v.isVideoTexture&&h.delete(v)}function T(E){const v=E.target;v.removeEventListener("dispose",T),d(v)}function C(E){const v=n.get(E);if(v.__webglInit===void 0)return;const z=E.source,$=p.get(z);if($){const Z=$[v.__cacheKey];Z.usedTimes--,Z.usedTimes===0&&S(E),Object.keys($).length===0&&p.delete(z)}n.remove(E)}function S(E){const v=n.get(E);i.deleteTexture(v.__webglTexture);const z=E.source,$=p.get(z);delete $[v.__cacheKey],a.memory.textures--}function d(E){const v=n.get(E);if(E.depthTexture&&(E.depthTexture.dispose(),n.remove(E.depthTexture)),E.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(v.__webglFramebuffer[$]))for(let Z=0;Z<v.__webglFramebuffer[$].length;Z++)i.deleteFramebuffer(v.__webglFramebuffer[$][Z]);else i.deleteFramebuffer(v.__webglFramebuffer[$]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[$])}else{if(Array.isArray(v.__webglFramebuffer))for(let $=0;$<v.__webglFramebuffer.length;$++)i.deleteFramebuffer(v.__webglFramebuffer[$]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let $=0;$<v.__webglColorRenderbuffer.length;$++)v.__webglColorRenderbuffer[$]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[$]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}const z=E.textures;for(let $=0,Z=z.length;$<Z;$++){const Y=n.get(z[$]);Y.__webglTexture&&(i.deleteTexture(Y.__webglTexture),a.memory.textures--),n.remove(z[$])}n.remove(E)}let w=0;function I(){w=0}function P(){const E=w;return E>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+s.maxTextures),w+=1,E}function N(E){const v=[];return v.push(E.wrapS),v.push(E.wrapT),v.push(E.wrapR||0),v.push(E.magFilter),v.push(E.minFilter),v.push(E.anisotropy),v.push(E.internalFormat),v.push(E.format),v.push(E.type),v.push(E.generateMipmaps),v.push(E.premultiplyAlpha),v.push(E.flipY),v.push(E.unpackAlignment),v.push(E.colorSpace),v.join()}function q(E,v){const z=n.get(E);if(E.isVideoTexture&&Se(E),E.isRenderTargetTexture===!1&&E.version>0&&z.__version!==E.version){const $=E.image;if($===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{j(z,E,v);return}}t.bindTexture(i.TEXTURE_2D,z.__webglTexture,i.TEXTURE0+v)}function W(E,v){const z=n.get(E);if(E.version>0&&z.__version!==E.version){j(z,E,v);return}t.bindTexture(i.TEXTURE_2D_ARRAY,z.__webglTexture,i.TEXTURE0+v)}function V(E,v){const z=n.get(E);if(E.version>0&&z.__version!==E.version){j(z,E,v);return}t.bindTexture(i.TEXTURE_3D,z.__webglTexture,i.TEXTURE0+v)}function G(E,v){const z=n.get(E);if(E.version>0&&z.__version!==E.version){te(z,E,v);return}t.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+v)}const ie={[ya]:i.REPEAT,[oi]:i.CLAMP_TO_EDGE,[_a]:i.MIRRORED_REPEAT},ue={[rn]:i.NEAREST,[Mh]:i.NEAREST_MIPMAP_NEAREST,[Ts]:i.NEAREST_MIPMAP_LINEAR,[qt]:i.LINEAR,[Mr]:i.LINEAR_MIPMAP_NEAREST,[Vn]:i.LINEAR_MIPMAP_LINEAR},ve={[Ch]:i.NEVER,[Ih]:i.ALWAYS,[Ph]:i.LESS,[rc]:i.LEQUAL,[kh]:i.EQUAL,[Uh]:i.GEQUAL,[Dh]:i.GREATER,[Lh]:i.NOTEQUAL};function Ne(E,v){if(v.type===Tn&&e.has("OES_texture_float_linear")===!1&&(v.magFilter===qt||v.magFilter===Mr||v.magFilter===Ts||v.magFilter===Vn||v.minFilter===qt||v.minFilter===Mr||v.minFilter===Ts||v.minFilter===Vn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(E,i.TEXTURE_WRAP_S,ie[v.wrapS]),i.texParameteri(E,i.TEXTURE_WRAP_T,ie[v.wrapT]),(E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY)&&i.texParameteri(E,i.TEXTURE_WRAP_R,ie[v.wrapR]),i.texParameteri(E,i.TEXTURE_MAG_FILTER,ue[v.magFilter]),i.texParameteri(E,i.TEXTURE_MIN_FILTER,ue[v.minFilter]),v.compareFunction&&(i.texParameteri(E,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(E,i.TEXTURE_COMPARE_FUNC,ve[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===rn||v.minFilter!==Ts&&v.minFilter!==Vn||v.type===Tn&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){const z=e.get("EXT_texture_filter_anisotropic");i.texParameterf(E,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function Ke(E,v){let z=!1;E.__webglInit===void 0&&(E.__webglInit=!0,v.addEventListener("dispose",R));const $=v.source;let Z=p.get($);Z===void 0&&(Z={},p.set($,Z));const Y=N(v);if(Y!==E.__cacheKey){Z[Y]===void 0&&(Z[Y]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,z=!0),Z[Y].usedTimes++;const be=Z[E.__cacheKey];be!==void 0&&(Z[E.__cacheKey].usedTimes--,be.usedTimes===0&&S(v)),E.__cacheKey=Y,E.__webglTexture=Z[Y].texture}return z}function j(E,v,z){let $=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&($=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&($=i.TEXTURE_3D);const Z=Ke(E,v),Y=v.source;t.bindTexture($,E.__webglTexture,i.TEXTURE0+z);const be=n.get(Y);if(Y.version!==be.__version||Z===!0){t.activeTexture(i.TEXTURE0+z);const oe=qe.getPrimaries(qe.workingColorSpace),de=v.colorSpace===Gn?null:qe.getPrimaries(v.colorSpace),Xe=v.colorSpace===Gn||oe===de?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Xe);let Q=_(v.image,!1,s.maxTextureSize);Q=it(v,Q);const fe=r.convert(v.format,v.colorSpace),Me=r.convert(v.type);let Te=A(v.internalFormat,fe,Me,v.colorSpace,v.isVideoTexture);Ne($,v);let pe;const He=v.mipmaps,Le=v.isVideoTexture!==!0,tt=be.__version===void 0||Z===!0,k=Y.dataReady,re=O(v,Q);if(v.isDepthTexture)Te=b(v.format===qi,v.type),tt&&(Le?t.texStorage2D(i.TEXTURE_2D,1,Te,Q.width,Q.height):t.texImage2D(i.TEXTURE_2D,0,Te,Q.width,Q.height,0,fe,Me,null));else if(v.isDataTexture)if(He.length>0){Le&&tt&&t.texStorage2D(i.TEXTURE_2D,re,Te,He[0].width,He[0].height);for(let X=0,K=He.length;X<K;X++)pe=He[X],Le?k&&t.texSubImage2D(i.TEXTURE_2D,X,0,0,pe.width,pe.height,fe,Me,pe.data):t.texImage2D(i.TEXTURE_2D,X,Te,pe.width,pe.height,0,fe,Me,pe.data);v.generateMipmaps=!1}else Le?(tt&&t.texStorage2D(i.TEXTURE_2D,re,Te,Q.width,Q.height),k&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Q.width,Q.height,fe,Me,Q.data)):t.texImage2D(i.TEXTURE_2D,0,Te,Q.width,Q.height,0,fe,Me,Q.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){Le&&tt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,re,Te,He[0].width,He[0].height,Q.depth);for(let X=0,K=He.length;X<K;X++)if(pe=He[X],v.format!==sn)if(fe!==null)if(Le){if(k)if(v.layerUpdates.size>0){const he=_l(pe.width,pe.height,v.format,v.type);for(const le of v.layerUpdates){const Pe=pe.data.subarray(le*he/pe.data.BYTES_PER_ELEMENT,(le+1)*he/pe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,X,0,0,le,pe.width,pe.height,1,fe,Pe)}v.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,X,0,0,0,pe.width,pe.height,Q.depth,fe,pe.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,X,Te,pe.width,pe.height,Q.depth,0,pe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Le?k&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,X,0,0,0,pe.width,pe.height,Q.depth,fe,Me,pe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,X,Te,pe.width,pe.height,Q.depth,0,fe,Me,pe.data)}else{Le&&tt&&t.texStorage2D(i.TEXTURE_2D,re,Te,He[0].width,He[0].height);for(let X=0,K=He.length;X<K;X++)pe=He[X],v.format!==sn?fe!==null?Le?k&&t.compressedTexSubImage2D(i.TEXTURE_2D,X,0,0,pe.width,pe.height,fe,pe.data):t.compressedTexImage2D(i.TEXTURE_2D,X,Te,pe.width,pe.height,0,pe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Le?k&&t.texSubImage2D(i.TEXTURE_2D,X,0,0,pe.width,pe.height,fe,Me,pe.data):t.texImage2D(i.TEXTURE_2D,X,Te,pe.width,pe.height,0,fe,Me,pe.data)}else if(v.isDataArrayTexture)if(Le){if(tt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,re,Te,Q.width,Q.height,Q.depth),k)if(v.layerUpdates.size>0){const X=_l(Q.width,Q.height,v.format,v.type);for(const K of v.layerUpdates){const he=Q.data.subarray(K*X/Q.data.BYTES_PER_ELEMENT,(K+1)*X/Q.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,K,Q.width,Q.height,1,fe,Me,he)}v.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,fe,Me,Q.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Te,Q.width,Q.height,Q.depth,0,fe,Me,Q.data);else if(v.isData3DTexture)Le?(tt&&t.texStorage3D(i.TEXTURE_3D,re,Te,Q.width,Q.height,Q.depth),k&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,fe,Me,Q.data)):t.texImage3D(i.TEXTURE_3D,0,Te,Q.width,Q.height,Q.depth,0,fe,Me,Q.data);else if(v.isFramebufferTexture){if(tt)if(Le)t.texStorage2D(i.TEXTURE_2D,re,Te,Q.width,Q.height);else{let X=Q.width,K=Q.height;for(let he=0;he<re;he++)t.texImage2D(i.TEXTURE_2D,he,Te,X,K,0,fe,Me,null),X>>=1,K>>=1}}else if(He.length>0){if(Le&&tt){const X=we(He[0]);t.texStorage2D(i.TEXTURE_2D,re,Te,X.width,X.height)}for(let X=0,K=He.length;X<K;X++)pe=He[X],Le?k&&t.texSubImage2D(i.TEXTURE_2D,X,0,0,fe,Me,pe):t.texImage2D(i.TEXTURE_2D,X,Te,fe,Me,pe);v.generateMipmaps=!1}else if(Le){if(tt){const X=we(Q);t.texStorage2D(i.TEXTURE_2D,re,Te,X.width,X.height)}k&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,fe,Me,Q)}else t.texImage2D(i.TEXTURE_2D,0,Te,fe,Me,Q);g(v)&&f($),be.__version=Y.version,v.onUpdate&&v.onUpdate(v)}E.__version=v.version}function te(E,v,z){if(v.image.length!==6)return;const $=Ke(E,v),Z=v.source;t.bindTexture(i.TEXTURE_CUBE_MAP,E.__webglTexture,i.TEXTURE0+z);const Y=n.get(Z);if(Z.version!==Y.__version||$===!0){t.activeTexture(i.TEXTURE0+z);const be=qe.getPrimaries(qe.workingColorSpace),oe=v.colorSpace===Gn?null:qe.getPrimaries(v.colorSpace),de=v.colorSpace===Gn||be===oe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,de);const Xe=v.isCompressedTexture||v.image[0].isCompressedTexture,Q=v.image[0]&&v.image[0].isDataTexture,fe=[];for(let K=0;K<6;K++)!Xe&&!Q?fe[K]=_(v.image[K],!0,s.maxCubemapSize):fe[K]=Q?v.image[K].image:v.image[K],fe[K]=it(v,fe[K]);const Me=fe[0],Te=r.convert(v.format,v.colorSpace),pe=r.convert(v.type),He=A(v.internalFormat,Te,pe,v.colorSpace),Le=v.isVideoTexture!==!0,tt=Y.__version===void 0||$===!0,k=Z.dataReady;let re=O(v,Me);Ne(i.TEXTURE_CUBE_MAP,v);let X;if(Xe){Le&&tt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,re,He,Me.width,Me.height);for(let K=0;K<6;K++){X=fe[K].mipmaps;for(let he=0;he<X.length;he++){const le=X[he];v.format!==sn?Te!==null?Le?k&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,he,0,0,le.width,le.height,Te,le.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,he,He,le.width,le.height,0,le.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Le?k&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,he,0,0,le.width,le.height,Te,pe,le.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,he,He,le.width,le.height,0,Te,pe,le.data)}}}else{if(X=v.mipmaps,Le&&tt){X.length>0&&re++;const K=we(fe[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,re,He,K.width,K.height)}for(let K=0;K<6;K++)if(Q){Le?k&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,fe[K].width,fe[K].height,Te,pe,fe[K].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,He,fe[K].width,fe[K].height,0,Te,pe,fe[K].data);for(let he=0;he<X.length;he++){const Pe=X[he].image[K].image;Le?k&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,he+1,0,0,Pe.width,Pe.height,Te,pe,Pe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,he+1,He,Pe.width,Pe.height,0,Te,pe,Pe.data)}}else{Le?k&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,Te,pe,fe[K]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,He,Te,pe,fe[K]);for(let he=0;he<X.length;he++){const le=X[he];Le?k&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,he+1,0,0,Te,pe,le.image[K]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,he+1,He,Te,pe,le.image[K])}}}g(v)&&f(i.TEXTURE_CUBE_MAP),Y.__version=Z.version,v.onUpdate&&v.onUpdate(v)}E.__version=v.version}function _e(E,v,z,$,Z,Y){const be=r.convert(z.format,z.colorSpace),oe=r.convert(z.type),de=A(z.internalFormat,be,oe,z.colorSpace),Xe=n.get(v),Q=n.get(z);if(Q.__renderTarget=v,!Xe.__hasExternalTextures){const fe=Math.max(1,v.width>>Y),Me=Math.max(1,v.height>>Y);Z===i.TEXTURE_3D||Z===i.TEXTURE_2D_ARRAY?t.texImage3D(Z,Y,de,fe,Me,v.depth,0,be,oe,null):t.texImage2D(Z,Y,de,fe,Me,0,be,oe,null)}t.bindFramebuffer(i.FRAMEBUFFER,E),Be(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,$,Z,Q.__webglTexture,0,ze(v)):(Z===i.TEXTURE_2D||Z>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Z<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,$,Z,Q.__webglTexture,Y),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ae(E,v,z){if(i.bindRenderbuffer(i.RENDERBUFFER,E),v.depthBuffer){const $=v.depthTexture,Z=$&&$.isDepthTexture?$.type:null,Y=b(v.stencilBuffer,Z),be=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,oe=ze(v);Be(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,oe,Y,v.width,v.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,oe,Y,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,Y,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,be,i.RENDERBUFFER,E)}else{const $=v.textures;for(let Z=0;Z<$.length;Z++){const Y=$[Z],be=r.convert(Y.format,Y.colorSpace),oe=r.convert(Y.type),de=A(Y.internalFormat,be,oe,Y.colorSpace),Xe=ze(v);z&&Be(v)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Xe,de,v.width,v.height):Be(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Xe,de,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,de,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ee(E,v){if(v&&v.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,E),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const $=n.get(v.depthTexture);$.__renderTarget=v,(!$.__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),q(v.depthTexture,0);const Z=$.__webglTexture,Y=ze(v);if(v.depthTexture.format===Bi)Be(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Z,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Z,0);else if(v.depthTexture.format===qi)Be(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Z,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Z,0);else throw new Error("Unknown depthTexture format")}function Ce(E){const v=n.get(E),z=E.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==E.depthTexture){const $=E.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),$){const Z=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,$.removeEventListener("dispose",Z)};$.addEventListener("dispose",Z),v.__depthDisposeCallback=Z}v.__boundDepthTexture=$}if(E.depthTexture&&!v.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");Ee(v.__webglFramebuffer,E)}else if(z){v.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[$]),v.__webglDepthbuffer[$]===void 0)v.__webglDepthbuffer[$]=i.createRenderbuffer(),ae(v.__webglDepthbuffer[$],E,!1);else{const Z=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Y=v.__webglDepthbuffer[$];i.bindRenderbuffer(i.RENDERBUFFER,Y),i.framebufferRenderbuffer(i.FRAMEBUFFER,Z,i.RENDERBUFFER,Y)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),ae(v.__webglDepthbuffer,E,!1);else{const $=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Z=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Z),i.framebufferRenderbuffer(i.FRAMEBUFFER,$,i.RENDERBUFFER,Z)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Oe(E,v,z){const $=n.get(E);v!==void 0&&_e($.__webglFramebuffer,E,E.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),z!==void 0&&Ce(E)}function at(E){const v=E.texture,z=n.get(E),$=n.get(v);E.addEventListener("dispose",T);const Z=E.textures,Y=E.isWebGLCubeRenderTarget===!0,be=Z.length>1;if(be||($.__webglTexture===void 0&&($.__webglTexture=i.createTexture()),$.__version=v.version,a.memory.textures++),Y){z.__webglFramebuffer=[];for(let oe=0;oe<6;oe++)if(v.mipmaps&&v.mipmaps.length>0){z.__webglFramebuffer[oe]=[];for(let de=0;de<v.mipmaps.length;de++)z.__webglFramebuffer[oe][de]=i.createFramebuffer()}else z.__webglFramebuffer[oe]=i.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){z.__webglFramebuffer=[];for(let oe=0;oe<v.mipmaps.length;oe++)z.__webglFramebuffer[oe]=i.createFramebuffer()}else z.__webglFramebuffer=i.createFramebuffer();if(be)for(let oe=0,de=Z.length;oe<de;oe++){const Xe=n.get(Z[oe]);Xe.__webglTexture===void 0&&(Xe.__webglTexture=i.createTexture(),a.memory.textures++)}if(E.samples>0&&Be(E)===!1){z.__webglMultisampledFramebuffer=i.createFramebuffer(),z.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let oe=0;oe<Z.length;oe++){const de=Z[oe];z.__webglColorRenderbuffer[oe]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,z.__webglColorRenderbuffer[oe]);const Xe=r.convert(de.format,de.colorSpace),Q=r.convert(de.type),fe=A(de.internalFormat,Xe,Q,de.colorSpace,E.isXRRenderTarget===!0),Me=ze(E);i.renderbufferStorageMultisample(i.RENDERBUFFER,Me,fe,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+oe,i.RENDERBUFFER,z.__webglColorRenderbuffer[oe])}i.bindRenderbuffer(i.RENDERBUFFER,null),E.depthBuffer&&(z.__webglDepthRenderbuffer=i.createRenderbuffer(),ae(z.__webglDepthRenderbuffer,E,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Y){t.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture),Ne(i.TEXTURE_CUBE_MAP,v);for(let oe=0;oe<6;oe++)if(v.mipmaps&&v.mipmaps.length>0)for(let de=0;de<v.mipmaps.length;de++)_e(z.__webglFramebuffer[oe][de],E,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,de);else _e(z.__webglFramebuffer[oe],E,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0);g(v)&&f(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(be){for(let oe=0,de=Z.length;oe<de;oe++){const Xe=Z[oe],Q=n.get(Xe);t.bindTexture(i.TEXTURE_2D,Q.__webglTexture),Ne(i.TEXTURE_2D,Xe),_e(z.__webglFramebuffer,E,Xe,i.COLOR_ATTACHMENT0+oe,i.TEXTURE_2D,0),g(Xe)&&f(i.TEXTURE_2D)}t.unbindTexture()}else{let oe=i.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(oe=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(oe,$.__webglTexture),Ne(oe,v),v.mipmaps&&v.mipmaps.length>0)for(let de=0;de<v.mipmaps.length;de++)_e(z.__webglFramebuffer[de],E,v,i.COLOR_ATTACHMENT0,oe,de);else _e(z.__webglFramebuffer,E,v,i.COLOR_ATTACHMENT0,oe,0);g(v)&&f(oe),t.unbindTexture()}E.depthBuffer&&Ce(E)}function We(E){const v=E.textures;for(let z=0,$=v.length;z<$;z++){const Z=v[z];if(g(Z)){const Y=M(E),be=n.get(Z).__webglTexture;t.bindTexture(Y,be),f(Y),t.unbindTexture()}}}const ut=[],F=[];function Gt(E){if(E.samples>0){if(Be(E)===!1){const v=E.textures,z=E.width,$=E.height;let Z=i.COLOR_BUFFER_BIT;const Y=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,be=n.get(E),oe=v.length>1;if(oe)for(let de=0;de<v.length;de++)t.bindFramebuffer(i.FRAMEBUFFER,be.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+de,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,be.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+de,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,be.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,be.__webglFramebuffer);for(let de=0;de<v.length;de++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(Z|=i.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(Z|=i.STENCIL_BUFFER_BIT)),oe){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,be.__webglColorRenderbuffer[de]);const Xe=n.get(v[de]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Xe,0)}i.blitFramebuffer(0,0,z,$,0,0,z,$,Z,i.NEAREST),l===!0&&(ut.length=0,F.length=0,ut.push(i.COLOR_ATTACHMENT0+de),E.depthBuffer&&E.resolveDepthBuffer===!1&&(ut.push(Y),F.push(Y),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,F)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ut))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),oe)for(let de=0;de<v.length;de++){t.bindFramebuffer(i.FRAMEBUFFER,be.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+de,i.RENDERBUFFER,be.__webglColorRenderbuffer[de]);const Xe=n.get(v[de]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,be.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+de,i.TEXTURE_2D,Xe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,be.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&l){const v=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function ze(E){return Math.min(s.maxSamples,E.samples)}function Be(E){const v=n.get(E);return E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function Se(E){const v=a.render.frame;h.get(E)!==v&&(h.set(E,v),E.update())}function it(E,v){const z=E.colorSpace,$=E.format,Z=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||z!==Yi&&z!==Gn&&(qe.getTransfer(z)===Qe?($!==sn||Z!==kn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),v}function we(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=P,this.resetTextureUnits=I,this.setTexture2D=q,this.setTexture2DArray=W,this.setTexture3D=V,this.setTextureCube=G,this.rebindTextures=Oe,this.setupRenderTarget=at,this.updateRenderTargetMipmap=We,this.updateMultisampleRenderTarget=Gt,this.setupDepthRenderbuffer=Ce,this.setupFrameBufferTexture=_e,this.useMultisampledRTT=Be}function ng(i,e){function t(n,s=Gn){let r;const a=qe.getTransfer(s);if(n===kn)return i.UNSIGNED_BYTE;if(n===Qa)return i.UNSIGNED_SHORT_4_4_4_4;if(n===eo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Zl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===$l)return i.BYTE;if(n===Kl)return i.SHORT;if(n===ps)return i.UNSIGNED_SHORT;if(n===Ja)return i.INT;if(n===ui)return i.UNSIGNED_INT;if(n===Tn)return i.FLOAT;if(n===vs)return i.HALF_FLOAT;if(n===Jl)return i.ALPHA;if(n===Ql)return i.RGB;if(n===sn)return i.RGBA;if(n===ec)return i.LUMINANCE;if(n===tc)return i.LUMINANCE_ALPHA;if(n===Bi)return i.DEPTH_COMPONENT;if(n===qi)return i.DEPTH_STENCIL;if(n===nc)return i.RED;if(n===to)return i.RED_INTEGER;if(n===ic)return i.RG;if(n===no)return i.RG_INTEGER;if(n===io)return i.RGBA_INTEGER;if(n===sr||n===rr||n===ar||n===or)if(a===Qe)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===sr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===rr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ar)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===or)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===sr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===rr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ar)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===or)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===va||n===ba||n===xa||n===wa)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===va)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ba)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===xa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===wa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Sa||n===Ma||n===Ea)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Sa||n===Ma)return a===Qe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ea)return a===Qe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ta||n===Aa||n===Ra||n===Ca||n===Pa||n===ka||n===Da||n===La||n===Ua||n===Ia||n===Na||n===Fa||n===Oa||n===za)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ta)return a===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Aa)return a===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ra)return a===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ca)return a===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Pa)return a===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ka)return a===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Da)return a===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===La)return a===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ua)return a===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ia)return a===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Na)return a===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Fa)return a===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Oa)return a===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===za)return a===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===lr||n===Ba||n===Ha)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===lr)return a===Qe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ba)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ha)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===sc||n===Ga||n===Va||n===Wa)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===lr)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ga)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Va)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Wa)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Xi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}class ig extends Xt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class li extends Dt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const sg={type:"move"};class Zr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new li,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new li,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new li,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const _ of e.hand.values()){const g=t.getJointPose(_,n),f=this._getHandJoint(c,_);g!==null&&(f.matrix.fromArray(g.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=g.radius),f.visible=g!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],p=h.position.distanceTo(u.position),m=.02,y=.005;c.inputState.pinching&&p>m+y?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&p<=m-y&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(sg)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new li;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const rg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ag=`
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

}`;class og{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){const s=new kt,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Ln({vertexShader:rg,fragmentShader:ag,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new At(new Pt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class lg extends pi{constructor(e,t){super();const n=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,p=null,m=null,y=null;const _=new og,g=t.getContextAttributes();let f=null,M=null;const A=[],b=[],O=new Ie;let R=null;const T=new Xt;T.viewport=new ft;const C=new Xt;C.viewport=new ft;const S=[T,C],d=new ig;let w=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let te=A[j];return te===void 0&&(te=new Zr,A[j]=te),te.getTargetRaySpace()},this.getControllerGrip=function(j){let te=A[j];return te===void 0&&(te=new Zr,A[j]=te),te.getGripSpace()},this.getHand=function(j){let te=A[j];return te===void 0&&(te=new Zr,A[j]=te),te.getHandSpace()};function P(j){const te=b.indexOf(j.inputSource);if(te===-1)return;const _e=A[te];_e!==void 0&&(_e.update(j.inputSource,j.frame,c||a),_e.dispatchEvent({type:j.type,data:j.inputSource}))}function N(){s.removeEventListener("select",P),s.removeEventListener("selectstart",P),s.removeEventListener("selectend",P),s.removeEventListener("squeeze",P),s.removeEventListener("squeezestart",P),s.removeEventListener("squeezeend",P),s.removeEventListener("end",N),s.removeEventListener("inputsourceschange",q);for(let j=0;j<A.length;j++){const te=b[j];te!==null&&(b[j]=null,A[j].disconnect(te))}w=null,I=null,_.reset(),e.setRenderTarget(f),m=null,p=null,u=null,s=null,M=null,Ke.stop(),n.isPresenting=!1,e.setPixelRatio(R),e.setSize(O.width,O.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){o=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return p!==null?p:m},this.getBinding=function(){return u},this.getFrame=function(){return y},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(f=e.getRenderTarget(),s.addEventListener("select",P),s.addEventListener("selectstart",P),s.addEventListener("selectend",P),s.addEventListener("squeeze",P),s.addEventListener("squeezestart",P),s.addEventListener("squeezeend",P),s.addEventListener("end",N),s.addEventListener("inputsourceschange",q),g.xrCompatible!==!0&&await t.makeXRCompatible(),R=e.getPixelRatio(),e.getSize(O),s.renderState.layers===void 0){const te={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,t,te),s.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),M=new di(m.framebufferWidth,m.framebufferHeight,{format:sn,type:kn,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil})}else{let te=null,_e=null,ae=null;g.depth&&(ae=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,te=g.stencil?qi:Bi,_e=g.stencil?Xi:ui);const Ee={colorFormat:t.RGBA8,depthFormat:ae,scaleFactor:r};u=new XRWebGLBinding(s,t),p=u.createProjectionLayer(Ee),s.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),M=new di(p.textureWidth,p.textureHeight,{format:sn,type:kn,depthTexture:new yc(p.textureWidth,p.textureHeight,_e,void 0,void 0,void 0,void 0,void 0,void 0,te),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Ke.setContext(s),Ke.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function q(j){for(let te=0;te<j.removed.length;te++){const _e=j.removed[te],ae=b.indexOf(_e);ae>=0&&(b[ae]=null,A[ae].disconnect(_e))}for(let te=0;te<j.added.length;te++){const _e=j.added[te];let ae=b.indexOf(_e);if(ae===-1){for(let Ce=0;Ce<A.length;Ce++)if(Ce>=b.length){b.push(_e),ae=Ce;break}else if(b[Ce]===null){b[Ce]=_e,ae=Ce;break}if(ae===-1)break}const Ee=A[ae];Ee&&Ee.connect(_e)}}const W=new D,V=new D;function G(j,te,_e){W.setFromMatrixPosition(te.matrixWorld),V.setFromMatrixPosition(_e.matrixWorld);const ae=W.distanceTo(V),Ee=te.projectionMatrix.elements,Ce=_e.projectionMatrix.elements,Oe=Ee[14]/(Ee[10]-1),at=Ee[14]/(Ee[10]+1),We=(Ee[9]+1)/Ee[5],ut=(Ee[9]-1)/Ee[5],F=(Ee[8]-1)/Ee[0],Gt=(Ce[8]+1)/Ce[0],ze=Oe*F,Be=Oe*Gt,Se=ae/(-F+Gt),it=Se*-F;if(te.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(it),j.translateZ(Se),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert(),Ee[10]===-1)j.projectionMatrix.copy(te.projectionMatrix),j.projectionMatrixInverse.copy(te.projectionMatrixInverse);else{const we=Oe+Se,E=at+Se,v=ze-it,z=Be+(ae-it),$=We*at/E*we,Z=ut*at/E*we;j.projectionMatrix.makePerspective(v,z,$,Z,we,E),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}}function ie(j,te){te===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(te.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let te=j.near,_e=j.far;_.texture!==null&&(_.depthNear>0&&(te=_.depthNear),_.depthFar>0&&(_e=_.depthFar)),d.near=C.near=T.near=te,d.far=C.far=T.far=_e,(w!==d.near||I!==d.far)&&(s.updateRenderState({depthNear:d.near,depthFar:d.far}),w=d.near,I=d.far),T.layers.mask=j.layers.mask|2,C.layers.mask=j.layers.mask|4,d.layers.mask=T.layers.mask|C.layers.mask;const ae=j.parent,Ee=d.cameras;ie(d,ae);for(let Ce=0;Ce<Ee.length;Ce++)ie(Ee[Ce],ae);Ee.length===2?G(d,T,C):d.projectionMatrix.copy(T.projectionMatrix),ue(j,d,ae)};function ue(j,te,_e){_e===null?j.matrix.copy(te.matrixWorld):(j.matrix.copy(_e.matrixWorld),j.matrix.invert(),j.matrix.multiply(te.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(te.projectionMatrix),j.projectionMatrixInverse.copy(te.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=ms*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return d},this.getFoveation=function(){if(!(p===null&&m===null))return l},this.setFoveation=function(j){l=j,p!==null&&(p.fixedFoveation=j),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=j)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(d)};let ve=null;function Ne(j,te){if(h=te.getViewerPose(c||a),y=te,h!==null){const _e=h.views;m!==null&&(e.setRenderTargetFramebuffer(M,m.framebuffer),e.setRenderTarget(M));let ae=!1;_e.length!==d.cameras.length&&(d.cameras.length=0,ae=!0);for(let Ce=0;Ce<_e.length;Ce++){const Oe=_e[Ce];let at=null;if(m!==null)at=m.getViewport(Oe);else{const ut=u.getViewSubImage(p,Oe);at=ut.viewport,Ce===0&&(e.setRenderTargetTextures(M,ut.colorTexture,p.ignoreDepthValues?void 0:ut.depthStencilTexture),e.setRenderTarget(M))}let We=S[Ce];We===void 0&&(We=new Xt,We.layers.enable(Ce),We.viewport=new ft,S[Ce]=We),We.matrix.fromArray(Oe.transform.matrix),We.matrix.decompose(We.position,We.quaternion,We.scale),We.projectionMatrix.fromArray(Oe.projectionMatrix),We.projectionMatrixInverse.copy(We.projectionMatrix).invert(),We.viewport.set(at.x,at.y,at.width,at.height),Ce===0&&(d.matrix.copy(We.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale)),ae===!0&&d.cameras.push(We)}const Ee=s.enabledFeatures;if(Ee&&Ee.includes("depth-sensing")){const Ce=u.getDepthInformation(_e[0]);Ce&&Ce.isValid&&Ce.texture&&_.init(e,Ce,s.renderState)}}for(let _e=0;_e<A.length;_e++){const ae=b[_e],Ee=A[_e];ae!==null&&Ee!==void 0&&Ee.update(ae,te,c||a)}ve&&ve(j,te),te.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:te}),y=null}const Ke=new gc;Ke.setAnimationLoop(Ne),this.setAnimationLoop=function(j){ve=j},this.dispose=function(){}}}const ei=new Dn,cg=new ot;function hg(i,e){function t(g,f){g.matrixAutoUpdate===!0&&g.updateMatrix(),f.value.copy(g.matrix)}function n(g,f){f.color.getRGB(g.fogColor.value,dc(i)),f.isFog?(g.fogNear.value=f.near,g.fogFar.value=f.far):f.isFogExp2&&(g.fogDensity.value=f.density)}function s(g,f,M,A,b){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(g,f):f.isMeshToonMaterial?(r(g,f),u(g,f)):f.isMeshPhongMaterial?(r(g,f),h(g,f)):f.isMeshStandardMaterial?(r(g,f),p(g,f),f.isMeshPhysicalMaterial&&m(g,f,b)):f.isMeshMatcapMaterial?(r(g,f),y(g,f)):f.isMeshDepthMaterial?r(g,f):f.isMeshDistanceMaterial?(r(g,f),_(g,f)):f.isMeshNormalMaterial?r(g,f):f.isLineBasicMaterial?(a(g,f),f.isLineDashedMaterial&&o(g,f)):f.isPointsMaterial?l(g,f,M,A):f.isSpriteMaterial?c(g,f):f.isShadowMaterial?(g.color.value.copy(f.color),g.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(g,f){g.opacity.value=f.opacity,f.color&&g.diffuse.value.copy(f.color),f.emissive&&g.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(g.map.value=f.map,t(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,t(f.alphaMap,g.alphaMapTransform)),f.bumpMap&&(g.bumpMap.value=f.bumpMap,t(f.bumpMap,g.bumpMapTransform),g.bumpScale.value=f.bumpScale,f.side===Ft&&(g.bumpScale.value*=-1)),f.normalMap&&(g.normalMap.value=f.normalMap,t(f.normalMap,g.normalMapTransform),g.normalScale.value.copy(f.normalScale),f.side===Ft&&g.normalScale.value.negate()),f.displacementMap&&(g.displacementMap.value=f.displacementMap,t(f.displacementMap,g.displacementMapTransform),g.displacementScale.value=f.displacementScale,g.displacementBias.value=f.displacementBias),f.emissiveMap&&(g.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,g.emissiveMapTransform)),f.specularMap&&(g.specularMap.value=f.specularMap,t(f.specularMap,g.specularMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest);const M=e.get(f),A=M.envMap,b=M.envMapRotation;A&&(g.envMap.value=A,ei.copy(b),ei.x*=-1,ei.y*=-1,ei.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(ei.y*=-1,ei.z*=-1),g.envMapRotation.value.setFromMatrix4(cg.makeRotationFromEuler(ei)),g.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=f.reflectivity,g.ior.value=f.ior,g.refractionRatio.value=f.refractionRatio),f.lightMap&&(g.lightMap.value=f.lightMap,g.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,g.lightMapTransform)),f.aoMap&&(g.aoMap.value=f.aoMap,g.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,g.aoMapTransform))}function a(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,f.map&&(g.map.value=f.map,t(f.map,g.mapTransform))}function o(g,f){g.dashSize.value=f.dashSize,g.totalSize.value=f.dashSize+f.gapSize,g.scale.value=f.scale}function l(g,f,M,A){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.size.value=f.size*M,g.scale.value=A*.5,f.map&&(g.map.value=f.map,t(f.map,g.uvTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,t(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function c(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.rotation.value=f.rotation,f.map&&(g.map.value=f.map,t(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,t(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function h(g,f){g.specular.value.copy(f.specular),g.shininess.value=Math.max(f.shininess,1e-4)}function u(g,f){f.gradientMap&&(g.gradientMap.value=f.gradientMap)}function p(g,f){g.metalness.value=f.metalness,f.metalnessMap&&(g.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,g.metalnessMapTransform)),g.roughness.value=f.roughness,f.roughnessMap&&(g.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,g.roughnessMapTransform)),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)}function m(g,f,M){g.ior.value=f.ior,f.sheen>0&&(g.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),g.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(g.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,g.sheenColorMapTransform)),f.sheenRoughnessMap&&(g.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,g.sheenRoughnessMapTransform))),f.clearcoat>0&&(g.clearcoat.value=f.clearcoat,g.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(g.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,g.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(g.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Ft&&g.clearcoatNormalScale.value.negate())),f.dispersion>0&&(g.dispersion.value=f.dispersion),f.iridescence>0&&(g.iridescence.value=f.iridescence,g.iridescenceIOR.value=f.iridescenceIOR,g.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(g.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,g.iridescenceMapTransform)),f.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),f.transmission>0&&(g.transmission.value=f.transmission,g.transmissionSamplerMap.value=M.texture,g.transmissionSamplerSize.value.set(M.width,M.height),f.transmissionMap&&(g.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,g.transmissionMapTransform)),g.thickness.value=f.thickness,f.thicknessMap&&(g.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=f.attenuationDistance,g.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(g.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(g.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=f.specularIntensity,g.specularColor.value.copy(f.specularColor),f.specularColorMap&&(g.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,g.specularColorMapTransform)),f.specularIntensityMap&&(g.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,g.specularIntensityMapTransform))}function y(g,f){f.matcap&&(g.matcap.value=f.matcap)}function _(g,f){const M=e.get(f).light;g.referencePosition.value.setFromMatrixPosition(M.matrixWorld),g.nearDistance.value=M.shadow.camera.near,g.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function ug(i,e,t,n){let s={},r={},a=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,A){const b=A.program;n.uniformBlockBinding(M,b)}function c(M,A){let b=s[M.id];b===void 0&&(y(M),b=h(M),s[M.id]=b,M.addEventListener("dispose",g));const O=A.program;n.updateUBOMapping(M,O);const R=e.render.frame;r[M.id]!==R&&(p(M),r[M.id]=R)}function h(M){const A=u();M.__bindingPointIndex=A;const b=i.createBuffer(),O=M.__size,R=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,O,R),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,A,b),b}function u(){for(let M=0;M<o;M++)if(a.indexOf(M)===-1)return a.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(M){const A=s[M.id],b=M.uniforms,O=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,A);for(let R=0,T=b.length;R<T;R++){const C=Array.isArray(b[R])?b[R]:[b[R]];for(let S=0,d=C.length;S<d;S++){const w=C[S];if(m(w,R,S,O)===!0){const I=w.__offset,P=Array.isArray(w.value)?w.value:[w.value];let N=0;for(let q=0;q<P.length;q++){const W=P[q],V=_(W);typeof W=="number"||typeof W=="boolean"?(w.__data[0]=W,i.bufferSubData(i.UNIFORM_BUFFER,I+N,w.__data)):W.isMatrix3?(w.__data[0]=W.elements[0],w.__data[1]=W.elements[1],w.__data[2]=W.elements[2],w.__data[3]=0,w.__data[4]=W.elements[3],w.__data[5]=W.elements[4],w.__data[6]=W.elements[5],w.__data[7]=0,w.__data[8]=W.elements[6],w.__data[9]=W.elements[7],w.__data[10]=W.elements[8],w.__data[11]=0):(W.toArray(w.__data,N),N+=V.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,I,w.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function m(M,A,b,O){const R=M.value,T=A+"_"+b;if(O[T]===void 0)return typeof R=="number"||typeof R=="boolean"?O[T]=R:O[T]=R.clone(),!0;{const C=O[T];if(typeof R=="number"||typeof R=="boolean"){if(C!==R)return O[T]=R,!0}else if(C.equals(R)===!1)return C.copy(R),!0}return!1}function y(M){const A=M.uniforms;let b=0;const O=16;for(let T=0,C=A.length;T<C;T++){const S=Array.isArray(A[T])?A[T]:[A[T]];for(let d=0,w=S.length;d<w;d++){const I=S[d],P=Array.isArray(I.value)?I.value:[I.value];for(let N=0,q=P.length;N<q;N++){const W=P[N],V=_(W),G=b%O,ie=G%V.boundary,ue=G+ie;b+=ie,ue!==0&&O-ue<V.storage&&(b+=O-ue),I.__data=new Float32Array(V.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=b,b+=V.storage}}}const R=b%O;return R>0&&(b+=O-R),M.__size=b,M.__cache={},this}function _(M){const A={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(A.boundary=4,A.storage=4):M.isVector2?(A.boundary=8,A.storage=8):M.isVector3||M.isColor?(A.boundary=16,A.storage=12):M.isVector4?(A.boundary=16,A.storage=16):M.isMatrix3?(A.boundary=48,A.storage=48):M.isMatrix4?(A.boundary=64,A.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),A}function g(M){const A=M.target;A.removeEventListener("dispose",g);const b=a.indexOf(A.__bindingPointIndex);a.splice(b,1),i.deleteBuffer(s[A.id]),delete s[A.id],delete r[A.id]}function f(){for(const M in s)i.deleteBuffer(s[M]);a=[],s={},r={}}return{bind:l,update:c,dispose:f}}class dg{constructor(e={}){const{canvas:t=Jh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:p=!1}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;const y=new Uint32Array(4),_=new Int32Array(4);let g=null,f=null;const M=[],A=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=bt,this.toneMapping=qn,this.toneMappingExposure=1;const b=this;let O=!1,R=0,T=0,C=null,S=-1,d=null;const w=new ft,I=new ft;let P=null;const N=new Fe(0);let q=0,W=t.width,V=t.height,G=1,ie=null,ue=null;const ve=new ft(0,0,W,V),Ne=new ft(0,0,W,V);let Ke=!1;const j=new mc;let te=!1,_e=!1;const ae=new ot,Ee=new ot,Ce=new D,Oe=new ft,at={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let We=!1;function ut(){return C===null?G:1}let F=n;function Gt(x,L){return t.getContext(x,L)}try{const x={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Za}`),t.addEventListener("webglcontextlost",K,!1),t.addEventListener("webglcontextrestored",he,!1),t.addEventListener("webglcontextcreationerror",le,!1),F===null){const L="webgl2";if(F=Gt(L,x),F===null)throw Gt(L)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(x){throw console.error("THREE.WebGLRenderer: "+x.message),x}let ze,Be,Se,it,we,E,v,z,$,Z,Y,be,oe,de,Xe,Q,fe,Me,Te,pe,He,Le,tt,k;function re(){ze=new yp(F),ze.init(),Le=new ng(F,ze),Be=new hp(F,ze,e,Le),Se=new Qm(F,ze),Be.reverseDepthBuffer&&p&&Se.buffers.depth.setReversed(!0),it=new bp(F),we=new Om,E=new tg(F,ze,Se,we,Be,Le,it),v=new dp(b),z=new gp(b),$=new Eu(F),tt=new lp(F,$),Z=new _p(F,$,it,tt),Y=new wp(F,Z,$,it),Te=new xp(F,Be,E),Q=new up(we),be=new Fm(b,v,z,ze,Be,tt,Q),oe=new hg(b,we),de=new Bm,Xe=new qm(ze),Me=new op(b,v,z,Se,Y,m,l),fe=new Zm(b,Y,Be),k=new ug(F,it,Be,Se),pe=new cp(F,ze,it),He=new vp(F,ze,it),it.programs=be.programs,b.capabilities=Be,b.extensions=ze,b.properties=we,b.renderLists=de,b.shadowMap=fe,b.state=Se,b.info=it}re();const X=new lg(b,F);this.xr=X,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){const x=ze.get("WEBGL_lose_context");x&&x.loseContext()},this.forceContextRestore=function(){const x=ze.get("WEBGL_lose_context");x&&x.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(x){x!==void 0&&(G=x,this.setSize(W,V,!1))},this.getSize=function(x){return x.set(W,V)},this.setSize=function(x,L,B=!0){if(X.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}W=x,V=L,t.width=Math.floor(x*G),t.height=Math.floor(L*G),B===!0&&(t.style.width=x+"px",t.style.height=L+"px"),this.setViewport(0,0,x,L)},this.getDrawingBufferSize=function(x){return x.set(W*G,V*G).floor()},this.setDrawingBufferSize=function(x,L,B){W=x,V=L,G=B,t.width=Math.floor(x*B),t.height=Math.floor(L*B),this.setViewport(0,0,x,L)},this.getCurrentViewport=function(x){return x.copy(w)},this.getViewport=function(x){return x.copy(ve)},this.setViewport=function(x,L,B,H){x.isVector4?ve.set(x.x,x.y,x.z,x.w):ve.set(x,L,B,H),Se.viewport(w.copy(ve).multiplyScalar(G).round())},this.getScissor=function(x){return x.copy(Ne)},this.setScissor=function(x,L,B,H){x.isVector4?Ne.set(x.x,x.y,x.z,x.w):Ne.set(x,L,B,H),Se.scissor(I.copy(Ne).multiplyScalar(G).round())},this.getScissorTest=function(){return Ke},this.setScissorTest=function(x){Se.setScissorTest(Ke=x)},this.setOpaqueSort=function(x){ie=x},this.setTransparentSort=function(x){ue=x},this.getClearColor=function(x){return x.copy(Me.getClearColor())},this.setClearColor=function(){Me.setClearColor.apply(Me,arguments)},this.getClearAlpha=function(){return Me.getClearAlpha()},this.setClearAlpha=function(){Me.setClearAlpha.apply(Me,arguments)},this.clear=function(x=!0,L=!0,B=!0){let H=0;if(x){let U=!1;if(C!==null){const ee=C.texture.format;U=ee===io||ee===no||ee===to}if(U){const ee=C.texture.type,ce=ee===kn||ee===ui||ee===ps||ee===Xi||ee===Qa||ee===eo,me=Me.getClearColor(),ge=Me.getClearAlpha(),Ae=me.r,ke=me.g,ye=me.b;ce?(y[0]=Ae,y[1]=ke,y[2]=ye,y[3]=ge,F.clearBufferuiv(F.COLOR,0,y)):(_[0]=Ae,_[1]=ke,_[2]=ye,_[3]=ge,F.clearBufferiv(F.COLOR,0,_))}else H|=F.COLOR_BUFFER_BIT}L&&(H|=F.DEPTH_BUFFER_BIT),B&&(H|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",K,!1),t.removeEventListener("webglcontextrestored",he,!1),t.removeEventListener("webglcontextcreationerror",le,!1),de.dispose(),Xe.dispose(),we.dispose(),v.dispose(),z.dispose(),Y.dispose(),tt.dispose(),k.dispose(),be.dispose(),X.dispose(),X.removeEventListener("sessionstart",fo),X.removeEventListener("sessionend",po),Yn.stop()};function K(x){x.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),O=!0}function he(){console.log("THREE.WebGLRenderer: Context Restored."),O=!1;const x=it.autoReset,L=fe.enabled,B=fe.autoUpdate,H=fe.needsUpdate,U=fe.type;re(),it.autoReset=x,fe.enabled=L,fe.autoUpdate=B,fe.needsUpdate=H,fe.type=U}function le(x){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",x.statusMessage)}function Pe(x){const L=x.target;L.removeEventListener("dispose",Pe),lt(L)}function lt(x){wt(x),we.remove(x)}function wt(x){const L=we.get(x).programs;L!==void 0&&(L.forEach(function(B){be.releaseProgram(B)}),x.isShaderMaterial&&be.releaseShaderCache(x))}this.renderBufferDirect=function(x,L,B,H,U,ee){L===null&&(L=at);const ce=U.isMesh&&U.matrixWorld.determinant()<0,me=Vc(x,L,B,H,U);Se.setMaterial(H,ce);let ge=B.index,Ae=1;if(H.wireframe===!0){if(ge=Z.getWireframeAttribute(B),ge===void 0)return;Ae=2}const ke=B.drawRange,ye=B.attributes.position;let je=ke.start*Ae,nt=(ke.start+ke.count)*Ae;ee!==null&&(je=Math.max(je,ee.start*Ae),nt=Math.min(nt,(ee.start+ee.count)*Ae)),ge!==null?(je=Math.max(je,0),nt=Math.min(nt,ge.count)):ye!=null&&(je=Math.max(je,0),nt=Math.min(nt,ye.count));const st=nt-je;if(st<0||st===1/0)return;tt.setup(U,H,me,B,ge);let Lt,Ye=pe;if(ge!==null&&(Lt=$.get(ge),Ye=He,Ye.setIndex(Lt)),U.isMesh)H.wireframe===!0?(Se.setLineWidth(H.wireframeLinewidth*ut()),Ye.setMode(F.LINES)):Ye.setMode(F.TRIANGLES);else if(U.isLine){let xe=H.linewidth;xe===void 0&&(xe=1),Se.setLineWidth(xe*ut()),U.isLineSegments?Ye.setMode(F.LINES):U.isLineLoop?Ye.setMode(F.LINE_LOOP):Ye.setMode(F.LINE_STRIP)}else U.isPoints?Ye.setMode(F.POINTS):U.isSprite&&Ye.setMode(F.TRIANGLES);if(U.isBatchedMesh)if(U._multiDrawInstances!==null)Ye.renderMultiDrawInstances(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount,U._multiDrawInstances);else if(ze.get("WEBGL_multi_draw"))Ye.renderMultiDraw(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount);else{const xe=U._multiDrawStarts,yn=U._multiDrawCounts,$e=U._multiDrawCount,$t=ge?$.get(ge).bytesPerElement:1,mi=we.get(H).currentProgram.getUniforms();for(let Ot=0;Ot<$e;Ot++)mi.setValue(F,"_gl_DrawID",Ot),Ye.render(xe[Ot]/$t,yn[Ot])}else if(U.isInstancedMesh)Ye.renderInstances(je,st,U.count);else if(B.isInstancedBufferGeometry){const xe=B._maxInstanceCount!==void 0?B._maxInstanceCount:1/0,yn=Math.min(B.instanceCount,xe);Ye.renderInstances(je,st,yn)}else Ye.render(je,st)};function Ze(x,L,B){x.transparent===!0&&x.side===pn&&x.forceSinglePass===!1?(x.side=Ft,x.needsUpdate=!0,Es(x,L,B),x.side=Pn,x.needsUpdate=!0,Es(x,L,B),x.side=pn):Es(x,L,B)}this.compile=function(x,L,B=null){B===null&&(B=x),f=Xe.get(B),f.init(L),A.push(f),B.traverseVisible(function(U){U.isLight&&U.layers.test(L.layers)&&(f.pushLight(U),U.castShadow&&f.pushShadow(U))}),x!==B&&x.traverseVisible(function(U){U.isLight&&U.layers.test(L.layers)&&(f.pushLight(U),U.castShadow&&f.pushShadow(U))}),f.setupLights();const H=new Set;return x.traverse(function(U){if(!(U.isMesh||U.isPoints||U.isLine||U.isSprite))return;const ee=U.material;if(ee)if(Array.isArray(ee))for(let ce=0;ce<ee.length;ce++){const me=ee[ce];Ze(me,B,U),H.add(me)}else Ze(ee,B,U),H.add(ee)}),A.pop(),f=null,H},this.compileAsync=function(x,L,B=null){const H=this.compile(x,L,B);return new Promise(U=>{function ee(){if(H.forEach(function(ce){we.get(ce).currentProgram.isReady()&&H.delete(ce)}),H.size===0){U(x);return}setTimeout(ee,10)}ze.get("KHR_parallel_shader_compile")!==null?ee():setTimeout(ee,10)})};let Yt=null;function gn(x){Yt&&Yt(x)}function fo(){Yn.stop()}function po(){Yn.start()}const Yn=new gc;Yn.setAnimationLoop(gn),typeof self<"u"&&Yn.setContext(self),this.setAnimationLoop=function(x){Yt=x,X.setAnimationLoop(x),x===null?Yn.stop():Yn.start()},X.addEventListener("sessionstart",fo),X.addEventListener("sessionend",po),this.render=function(x,L){if(L!==void 0&&L.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(O===!0)return;if(x.matrixWorldAutoUpdate===!0&&x.updateMatrixWorld(),L.parent===null&&L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),X.enabled===!0&&X.isPresenting===!0&&(X.cameraAutoUpdate===!0&&X.updateCamera(L),L=X.getCamera()),x.isScene===!0&&x.onBeforeRender(b,x,L,C),f=Xe.get(x,A.length),f.init(L),A.push(f),Ee.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),j.setFromProjectionMatrix(Ee),_e=this.localClippingEnabled,te=Q.init(this.clippingPlanes,_e),g=de.get(x,M.length),g.init(),M.push(g),X.enabled===!0&&X.isPresenting===!0){const ee=b.xr.getDepthSensingMesh();ee!==null&&Sr(ee,L,-1/0,b.sortObjects)}Sr(x,L,0,b.sortObjects),g.finish(),b.sortObjects===!0&&g.sort(ie,ue),We=X.enabled===!1||X.isPresenting===!1||X.hasDepthSensing()===!1,We&&Me.addToRenderList(g,x),this.info.render.frame++,te===!0&&Q.beginShadows();const B=f.state.shadowsArray;fe.render(B,x,L),te===!0&&Q.endShadows(),this.info.autoReset===!0&&this.info.reset();const H=g.opaque,U=g.transmissive;if(f.setupLights(),L.isArrayCamera){const ee=L.cameras;if(U.length>0)for(let ce=0,me=ee.length;ce<me;ce++){const ge=ee[ce];go(H,U,x,ge)}We&&Me.render(x);for(let ce=0,me=ee.length;ce<me;ce++){const ge=ee[ce];mo(g,x,ge,ge.viewport)}}else U.length>0&&go(H,U,x,L),We&&Me.render(x),mo(g,x,L);C!==null&&(E.updateMultisampleRenderTarget(C),E.updateRenderTargetMipmap(C)),x.isScene===!0&&x.onAfterRender(b,x,L),tt.resetDefaultState(),S=-1,d=null,A.pop(),A.length>0?(f=A[A.length-1],te===!0&&Q.setGlobalState(b.clippingPlanes,f.state.camera)):f=null,M.pop(),M.length>0?g=M[M.length-1]:g=null};function Sr(x,L,B,H){if(x.visible===!1)return;if(x.layers.test(L.layers)){if(x.isGroup)B=x.renderOrder;else if(x.isLOD)x.autoUpdate===!0&&x.update(L);else if(x.isLight)f.pushLight(x),x.castShadow&&f.pushShadow(x);else if(x.isSprite){if(!x.frustumCulled||j.intersectsSprite(x)){H&&Oe.setFromMatrixPosition(x.matrixWorld).applyMatrix4(Ee);const ce=Y.update(x),me=x.material;me.visible&&g.push(x,ce,me,B,Oe.z,null)}}else if((x.isMesh||x.isLine||x.isPoints)&&(!x.frustumCulled||j.intersectsObject(x))){const ce=Y.update(x),me=x.material;if(H&&(x.boundingSphere!==void 0?(x.boundingSphere===null&&x.computeBoundingSphere(),Oe.copy(x.boundingSphere.center)):(ce.boundingSphere===null&&ce.computeBoundingSphere(),Oe.copy(ce.boundingSphere.center)),Oe.applyMatrix4(x.matrixWorld).applyMatrix4(Ee)),Array.isArray(me)){const ge=ce.groups;for(let Ae=0,ke=ge.length;Ae<ke;Ae++){const ye=ge[Ae],je=me[ye.materialIndex];je&&je.visible&&g.push(x,ce,je,B,Oe.z,ye)}}else me.visible&&g.push(x,ce,me,B,Oe.z,null)}}const ee=x.children;for(let ce=0,me=ee.length;ce<me;ce++)Sr(ee[ce],L,B,H)}function mo(x,L,B,H){const U=x.opaque,ee=x.transmissive,ce=x.transparent;f.setupLightsView(B),te===!0&&Q.setGlobalState(b.clippingPlanes,B),H&&Se.viewport(w.copy(H)),U.length>0&&Ms(U,L,B),ee.length>0&&Ms(ee,L,B),ce.length>0&&Ms(ce,L,B),Se.buffers.depth.setTest(!0),Se.buffers.depth.setMask(!0),Se.buffers.color.setMask(!0),Se.setPolygonOffset(!1)}function go(x,L,B,H){if((B.isScene===!0?B.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[H.id]===void 0&&(f.state.transmissionRenderTarget[H.id]=new di(1,1,{generateMipmaps:!0,type:ze.has("EXT_color_buffer_half_float")||ze.has("EXT_color_buffer_float")?vs:kn,minFilter:Vn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:qe.workingColorSpace}));const ee=f.state.transmissionRenderTarget[H.id],ce=H.viewport||w;ee.setSize(ce.z,ce.w);const me=b.getRenderTarget();b.setRenderTarget(ee),b.getClearColor(N),q=b.getClearAlpha(),q<1&&b.setClearColor(16777215,.5),b.clear(),We&&Me.render(B);const ge=b.toneMapping;b.toneMapping=qn;const Ae=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),f.setupLightsView(H),te===!0&&Q.setGlobalState(b.clippingPlanes,H),Ms(x,B,H),E.updateMultisampleRenderTarget(ee),E.updateRenderTargetMipmap(ee),ze.has("WEBGL_multisampled_render_to_texture")===!1){let ke=!1;for(let ye=0,je=L.length;ye<je;ye++){const nt=L[ye],st=nt.object,Lt=nt.geometry,Ye=nt.material,xe=nt.group;if(Ye.side===pn&&st.layers.test(H.layers)){const yn=Ye.side;Ye.side=Ft,Ye.needsUpdate=!0,yo(st,B,H,Lt,Ye,xe),Ye.side=yn,Ye.needsUpdate=!0,ke=!0}}ke===!0&&(E.updateMultisampleRenderTarget(ee),E.updateRenderTargetMipmap(ee))}b.setRenderTarget(me),b.setClearColor(N,q),Ae!==void 0&&(H.viewport=Ae),b.toneMapping=ge}function Ms(x,L,B){const H=L.isScene===!0?L.overrideMaterial:null;for(let U=0,ee=x.length;U<ee;U++){const ce=x[U],me=ce.object,ge=ce.geometry,Ae=H===null?ce.material:H,ke=ce.group;me.layers.test(B.layers)&&yo(me,L,B,ge,Ae,ke)}}function yo(x,L,B,H,U,ee){x.onBeforeRender(b,L,B,H,U,ee),x.modelViewMatrix.multiplyMatrices(B.matrixWorldInverse,x.matrixWorld),x.normalMatrix.getNormalMatrix(x.modelViewMatrix),U.onBeforeRender(b,L,B,H,x,ee),U.transparent===!0&&U.side===pn&&U.forceSinglePass===!1?(U.side=Ft,U.needsUpdate=!0,b.renderBufferDirect(B,L,H,U,x,ee),U.side=Pn,U.needsUpdate=!0,b.renderBufferDirect(B,L,H,U,x,ee),U.side=pn):b.renderBufferDirect(B,L,H,U,x,ee),x.onAfterRender(b,L,B,H,U,ee)}function Es(x,L,B){L.isScene!==!0&&(L=at);const H=we.get(x),U=f.state.lights,ee=f.state.shadowsArray,ce=U.state.version,me=be.getParameters(x,U.state,ee,L,B),ge=be.getProgramCacheKey(me);let Ae=H.programs;H.environment=x.isMeshStandardMaterial?L.environment:null,H.fog=L.fog,H.envMap=(x.isMeshStandardMaterial?z:v).get(x.envMap||H.environment),H.envMapRotation=H.environment!==null&&x.envMap===null?L.environmentRotation:x.envMapRotation,Ae===void 0&&(x.addEventListener("dispose",Pe),Ae=new Map,H.programs=Ae);let ke=Ae.get(ge);if(ke!==void 0){if(H.currentProgram===ke&&H.lightsStateVersion===ce)return vo(x,me),ke}else me.uniforms=be.getUniforms(x),x.onBeforeCompile(me,b),ke=be.acquireProgram(me,ge),Ae.set(ge,ke),H.uniforms=me.uniforms;const ye=H.uniforms;return(!x.isShaderMaterial&&!x.isRawShaderMaterial||x.clipping===!0)&&(ye.clippingPlanes=Q.uniform),vo(x,me),H.needsLights=Xc(x),H.lightsStateVersion=ce,H.needsLights&&(ye.ambientLightColor.value=U.state.ambient,ye.lightProbe.value=U.state.probe,ye.directionalLights.value=U.state.directional,ye.directionalLightShadows.value=U.state.directionalShadow,ye.spotLights.value=U.state.spot,ye.spotLightShadows.value=U.state.spotShadow,ye.rectAreaLights.value=U.state.rectArea,ye.ltc_1.value=U.state.rectAreaLTC1,ye.ltc_2.value=U.state.rectAreaLTC2,ye.pointLights.value=U.state.point,ye.pointLightShadows.value=U.state.pointShadow,ye.hemisphereLights.value=U.state.hemi,ye.directionalShadowMap.value=U.state.directionalShadowMap,ye.directionalShadowMatrix.value=U.state.directionalShadowMatrix,ye.spotShadowMap.value=U.state.spotShadowMap,ye.spotLightMatrix.value=U.state.spotLightMatrix,ye.spotLightMap.value=U.state.spotLightMap,ye.pointShadowMap.value=U.state.pointShadowMap,ye.pointShadowMatrix.value=U.state.pointShadowMatrix),H.currentProgram=ke,H.uniformsList=null,ke}function _o(x){if(x.uniformsList===null){const L=x.currentProgram.getUniforms();x.uniformsList=cr.seqWithValue(L.seq,x.uniforms)}return x.uniformsList}function vo(x,L){const B=we.get(x);B.outputColorSpace=L.outputColorSpace,B.batching=L.batching,B.batchingColor=L.batchingColor,B.instancing=L.instancing,B.instancingColor=L.instancingColor,B.instancingMorph=L.instancingMorph,B.skinning=L.skinning,B.morphTargets=L.morphTargets,B.morphNormals=L.morphNormals,B.morphColors=L.morphColors,B.morphTargetsCount=L.morphTargetsCount,B.numClippingPlanes=L.numClippingPlanes,B.numIntersection=L.numClipIntersection,B.vertexAlphas=L.vertexAlphas,B.vertexTangents=L.vertexTangents,B.toneMapping=L.toneMapping}function Vc(x,L,B,H,U){L.isScene!==!0&&(L=at),E.resetTextureUnits();const ee=L.fog,ce=H.isMeshStandardMaterial?L.environment:null,me=C===null?b.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Yi,ge=(H.isMeshStandardMaterial?z:v).get(H.envMap||ce),Ae=H.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,ke=!!B.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),ye=!!B.morphAttributes.position,je=!!B.morphAttributes.normal,nt=!!B.morphAttributes.color;let st=qn;H.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(st=b.toneMapping);const Lt=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,Ye=Lt!==void 0?Lt.length:0,xe=we.get(H),yn=f.state.lights;if(te===!0&&(_e===!0||x!==d)){const Vt=x===d&&H.id===S;Q.setState(H,x,Vt)}let $e=!1;H.version===xe.__version?(xe.needsLights&&xe.lightsStateVersion!==yn.state.version||xe.outputColorSpace!==me||U.isBatchedMesh&&xe.batching===!1||!U.isBatchedMesh&&xe.batching===!0||U.isBatchedMesh&&xe.batchingColor===!0&&U.colorTexture===null||U.isBatchedMesh&&xe.batchingColor===!1&&U.colorTexture!==null||U.isInstancedMesh&&xe.instancing===!1||!U.isInstancedMesh&&xe.instancing===!0||U.isSkinnedMesh&&xe.skinning===!1||!U.isSkinnedMesh&&xe.skinning===!0||U.isInstancedMesh&&xe.instancingColor===!0&&U.instanceColor===null||U.isInstancedMesh&&xe.instancingColor===!1&&U.instanceColor!==null||U.isInstancedMesh&&xe.instancingMorph===!0&&U.morphTexture===null||U.isInstancedMesh&&xe.instancingMorph===!1&&U.morphTexture!==null||xe.envMap!==ge||H.fog===!0&&xe.fog!==ee||xe.numClippingPlanes!==void 0&&(xe.numClippingPlanes!==Q.numPlanes||xe.numIntersection!==Q.numIntersection)||xe.vertexAlphas!==Ae||xe.vertexTangents!==ke||xe.morphTargets!==ye||xe.morphNormals!==je||xe.morphColors!==nt||xe.toneMapping!==st||xe.morphTargetsCount!==Ye)&&($e=!0):($e=!0,xe.__version=H.version);let $t=xe.currentProgram;$e===!0&&($t=Es(H,L,U));let mi=!1,Ot=!1,Qi=!1;const rt=$t.getUniforms(),on=xe.uniforms;if(Se.useProgram($t.program)&&(mi=!0,Ot=!0,Qi=!0),H.id!==S&&(S=H.id,Ot=!0),mi||d!==x){Se.buffers.depth.getReversed()?(ae.copy(x.projectionMatrix),eu(ae),tu(ae),rt.setValue(F,"projectionMatrix",ae)):rt.setValue(F,"projectionMatrix",x.projectionMatrix),rt.setValue(F,"viewMatrix",x.matrixWorldInverse);const Un=rt.map.cameraPosition;Un!==void 0&&Un.setValue(F,Ce.setFromMatrixPosition(x.matrixWorld)),Be.logarithmicDepthBuffer&&rt.setValue(F,"logDepthBufFC",2/(Math.log(x.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&rt.setValue(F,"isOrthographic",x.isOrthographicCamera===!0),d!==x&&(d=x,Ot=!0,Qi=!0)}if(U.isSkinnedMesh){rt.setOptional(F,U,"bindMatrix"),rt.setOptional(F,U,"bindMatrixInverse");const Vt=U.skeleton;Vt&&(Vt.boneTexture===null&&Vt.computeBoneTexture(),rt.setValue(F,"boneTexture",Vt.boneTexture,E))}U.isBatchedMesh&&(rt.setOptional(F,U,"batchingTexture"),rt.setValue(F,"batchingTexture",U._matricesTexture,E),rt.setOptional(F,U,"batchingIdTexture"),rt.setValue(F,"batchingIdTexture",U._indirectTexture,E),rt.setOptional(F,U,"batchingColorTexture"),U._colorsTexture!==null&&rt.setValue(F,"batchingColorTexture",U._colorsTexture,E));const es=B.morphAttributes;if((es.position!==void 0||es.normal!==void 0||es.color!==void 0)&&Te.update(U,B,$t),(Ot||xe.receiveShadow!==U.receiveShadow)&&(xe.receiveShadow=U.receiveShadow,rt.setValue(F,"receiveShadow",U.receiveShadow)),H.isMeshGouraudMaterial&&H.envMap!==null&&(on.envMap.value=ge,on.flipEnvMap.value=ge.isCubeTexture&&ge.isRenderTargetTexture===!1?-1:1),H.isMeshStandardMaterial&&H.envMap===null&&L.environment!==null&&(on.envMapIntensity.value=L.environmentIntensity),Ot&&(rt.setValue(F,"toneMappingExposure",b.toneMappingExposure),xe.needsLights&&Wc(on,Qi),ee&&H.fog===!0&&oe.refreshFogUniforms(on,ee),oe.refreshMaterialUniforms(on,H,G,V,f.state.transmissionRenderTarget[x.id]),cr.upload(F,_o(xe),on,E)),H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(cr.upload(F,_o(xe),on,E),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&rt.setValue(F,"center",U.center),rt.setValue(F,"modelViewMatrix",U.modelViewMatrix),rt.setValue(F,"normalMatrix",U.normalMatrix),rt.setValue(F,"modelMatrix",U.matrixWorld),H.isShaderMaterial||H.isRawShaderMaterial){const Vt=H.uniformsGroups;for(let Un=0,In=Vt.length;Un<In;Un++){const bo=Vt[Un];k.update(bo,$t),k.bind(bo,$t)}}return $t}function Wc(x,L){x.ambientLightColor.needsUpdate=L,x.lightProbe.needsUpdate=L,x.directionalLights.needsUpdate=L,x.directionalLightShadows.needsUpdate=L,x.pointLights.needsUpdate=L,x.pointLightShadows.needsUpdate=L,x.spotLights.needsUpdate=L,x.spotLightShadows.needsUpdate=L,x.rectAreaLights.needsUpdate=L,x.hemisphereLights.needsUpdate=L}function Xc(x){return x.isMeshLambertMaterial||x.isMeshToonMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isShadowMaterial||x.isShaderMaterial&&x.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(x,L,B){we.get(x.texture).__webglTexture=L,we.get(x.depthTexture).__webglTexture=B;const H=we.get(x);H.__hasExternalTextures=!0,H.__autoAllocateDepthBuffer=B===void 0,H.__autoAllocateDepthBuffer||ze.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),H.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(x,L){const B=we.get(x);B.__webglFramebuffer=L,B.__useDefaultFramebuffer=L===void 0},this.setRenderTarget=function(x,L=0,B=0){C=x,R=L,T=B;let H=!0,U=null,ee=!1,ce=!1;if(x){const ge=we.get(x);if(ge.__useDefaultFramebuffer!==void 0)Se.bindFramebuffer(F.FRAMEBUFFER,null),H=!1;else if(ge.__webglFramebuffer===void 0)E.setupRenderTarget(x);else if(ge.__hasExternalTextures)E.rebindTextures(x,we.get(x.texture).__webglTexture,we.get(x.depthTexture).__webglTexture);else if(x.depthBuffer){const ye=x.depthTexture;if(ge.__boundDepthTexture!==ye){if(ye!==null&&we.has(ye)&&(x.width!==ye.image.width||x.height!==ye.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");E.setupDepthRenderbuffer(x)}}const Ae=x.texture;(Ae.isData3DTexture||Ae.isDataArrayTexture||Ae.isCompressedArrayTexture)&&(ce=!0);const ke=we.get(x).__webglFramebuffer;x.isWebGLCubeRenderTarget?(Array.isArray(ke[L])?U=ke[L][B]:U=ke[L],ee=!0):x.samples>0&&E.useMultisampledRTT(x)===!1?U=we.get(x).__webglMultisampledFramebuffer:Array.isArray(ke)?U=ke[B]:U=ke,w.copy(x.viewport),I.copy(x.scissor),P=x.scissorTest}else w.copy(ve).multiplyScalar(G).floor(),I.copy(Ne).multiplyScalar(G).floor(),P=Ke;if(Se.bindFramebuffer(F.FRAMEBUFFER,U)&&H&&Se.drawBuffers(x,U),Se.viewport(w),Se.scissor(I),Se.setScissorTest(P),ee){const ge=we.get(x.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+L,ge.__webglTexture,B)}else if(ce){const ge=we.get(x.texture),Ae=L||0;F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,ge.__webglTexture,B||0,Ae)}S=-1},this.readRenderTargetPixels=function(x,L,B,H,U,ee,ce){if(!(x&&x.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let me=we.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&ce!==void 0&&(me=me[ce]),me){Se.bindFramebuffer(F.FRAMEBUFFER,me);try{const ge=x.texture,Ae=ge.format,ke=ge.type;if(!Be.textureFormatReadable(Ae)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Be.textureTypeReadable(ke)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}L>=0&&L<=x.width-H&&B>=0&&B<=x.height-U&&F.readPixels(L,B,H,U,Le.convert(Ae),Le.convert(ke),ee)}finally{const ge=C!==null?we.get(C).__webglFramebuffer:null;Se.bindFramebuffer(F.FRAMEBUFFER,ge)}}},this.readRenderTargetPixelsAsync=async function(x,L,B,H,U,ee,ce){if(!(x&&x.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let me=we.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&ce!==void 0&&(me=me[ce]),me){const ge=x.texture,Ae=ge.format,ke=ge.type;if(!Be.textureFormatReadable(Ae))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Be.textureTypeReadable(ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(L>=0&&L<=x.width-H&&B>=0&&B<=x.height-U){Se.bindFramebuffer(F.FRAMEBUFFER,me);const ye=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,ye),F.bufferData(F.PIXEL_PACK_BUFFER,ee.byteLength,F.STREAM_READ),F.readPixels(L,B,H,U,Le.convert(Ae),Le.convert(ke),0);const je=C!==null?we.get(C).__webglFramebuffer:null;Se.bindFramebuffer(F.FRAMEBUFFER,je);const nt=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Qh(F,nt,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,ye),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,ee),F.deleteBuffer(ye),F.deleteSync(nt),ee}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(x,L=null,B=0){x.isTexture!==!0&&(ls("WebGLRenderer: copyFramebufferToTexture function signature has changed."),L=arguments[0]||null,x=arguments[1]);const H=Math.pow(2,-B),U=Math.floor(x.image.width*H),ee=Math.floor(x.image.height*H),ce=L!==null?L.x:0,me=L!==null?L.y:0;E.setTexture2D(x,0),F.copyTexSubImage2D(F.TEXTURE_2D,B,0,0,ce,me,U,ee),Se.unbindTexture()},this.copyTextureToTexture=function(x,L,B=null,H=null,U=0){x.isTexture!==!0&&(ls("WebGLRenderer: copyTextureToTexture function signature has changed."),H=arguments[0]||null,x=arguments[1],L=arguments[2],U=arguments[3]||0,B=null);let ee,ce,me,ge,Ae,ke,ye,je,nt;const st=x.isCompressedTexture?x.mipmaps[U]:x.image;B!==null?(ee=B.max.x-B.min.x,ce=B.max.y-B.min.y,me=B.isBox3?B.max.z-B.min.z:1,ge=B.min.x,Ae=B.min.y,ke=B.isBox3?B.min.z:0):(ee=st.width,ce=st.height,me=st.depth||1,ge=0,Ae=0,ke=0),H!==null?(ye=H.x,je=H.y,nt=H.z):(ye=0,je=0,nt=0);const Lt=Le.convert(L.format),Ye=Le.convert(L.type);let xe;L.isData3DTexture?(E.setTexture3D(L,0),xe=F.TEXTURE_3D):L.isDataArrayTexture||L.isCompressedArrayTexture?(E.setTexture2DArray(L,0),xe=F.TEXTURE_2D_ARRAY):(E.setTexture2D(L,0),xe=F.TEXTURE_2D),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,L.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,L.unpackAlignment);const yn=F.getParameter(F.UNPACK_ROW_LENGTH),$e=F.getParameter(F.UNPACK_IMAGE_HEIGHT),$t=F.getParameter(F.UNPACK_SKIP_PIXELS),mi=F.getParameter(F.UNPACK_SKIP_ROWS),Ot=F.getParameter(F.UNPACK_SKIP_IMAGES);F.pixelStorei(F.UNPACK_ROW_LENGTH,st.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,st.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,ge),F.pixelStorei(F.UNPACK_SKIP_ROWS,Ae),F.pixelStorei(F.UNPACK_SKIP_IMAGES,ke);const Qi=x.isDataArrayTexture||x.isData3DTexture,rt=L.isDataArrayTexture||L.isData3DTexture;if(x.isRenderTargetTexture||x.isDepthTexture){const on=we.get(x),es=we.get(L),Vt=we.get(on.__renderTarget),Un=we.get(es.__renderTarget);Se.bindFramebuffer(F.READ_FRAMEBUFFER,Vt.__webglFramebuffer),Se.bindFramebuffer(F.DRAW_FRAMEBUFFER,Un.__webglFramebuffer);for(let In=0;In<me;In++)Qi&&F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,we.get(x).__webglTexture,U,ke+In),x.isDepthTexture?(rt&&F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,we.get(L).__webglTexture,U,nt+In),F.blitFramebuffer(ge,Ae,ee,ce,ye,je,ee,ce,F.DEPTH_BUFFER_BIT,F.NEAREST)):rt?F.copyTexSubImage3D(xe,U,ye,je,nt+In,ge,Ae,ee,ce):F.copyTexSubImage2D(xe,U,ye,je,nt+In,ge,Ae,ee,ce);Se.bindFramebuffer(F.READ_FRAMEBUFFER,null),Se.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else rt?x.isDataTexture||x.isData3DTexture?F.texSubImage3D(xe,U,ye,je,nt,ee,ce,me,Lt,Ye,st.data):L.isCompressedArrayTexture?F.compressedTexSubImage3D(xe,U,ye,je,nt,ee,ce,me,Lt,st.data):F.texSubImage3D(xe,U,ye,je,nt,ee,ce,me,Lt,Ye,st):x.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,U,ye,je,ee,ce,Lt,Ye,st.data):x.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,U,ye,je,st.width,st.height,Lt,st.data):F.texSubImage2D(F.TEXTURE_2D,U,ye,je,ee,ce,Lt,Ye,st);F.pixelStorei(F.UNPACK_ROW_LENGTH,yn),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,$e),F.pixelStorei(F.UNPACK_SKIP_PIXELS,$t),F.pixelStorei(F.UNPACK_SKIP_ROWS,mi),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Ot),U===0&&L.generateMipmaps&&F.generateMipmap(xe),Se.unbindTexture()},this.copyTextureToTexture3D=function(x,L,B=null,H=null,U=0){return x.isTexture!==!0&&(ls("WebGLRenderer: copyTextureToTexture3D function signature has changed."),B=arguments[0]||null,H=arguments[1]||null,x=arguments[2],L=arguments[3],U=arguments[4]||0),ls('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(x,L,B,H,U)},this.initRenderTarget=function(x){we.get(x).__webglFramebuffer===void 0&&E.setupRenderTarget(x)},this.initTexture=function(x){x.isCubeTexture?E.setTextureCube(x,0):x.isData3DTexture?E.setTexture3D(x,0):x.isDataArrayTexture||x.isCompressedArrayTexture?E.setTexture2DArray(x,0):E.setTexture2D(x,0),Se.unbindTexture()},this.resetState=function(){R=0,T=0,C=null,Se.reset(),tt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return An}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=qe._getDrawingBufferColorSpace(e),t.unpackColorSpace=qe._getUnpackColorSpace()}}class oo{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Fe(e),this.near=t,this.far=n}clone(){return new oo(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class fg extends Dt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Dn,this.environmentIntensity=1,this.environmentRotation=new Dn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class lo extends Ki{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new Fe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const dr=new D,fr=new D,vl=new ot,rs=new ws,js=new xs,Jr=new D,bl=new D;class pg extends Dt{constructor(e=new jt,t=new lo){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)dr.fromBufferAttribute(t,s-1),fr.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=dr.distanceTo(fr);e.setAttribute("lineDistance",new an(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),js.copy(n.boundingSphere),js.applyMatrix4(s),js.radius+=r,e.ray.intersectsSphere(js)===!1)return;vl.copy(s).invert(),rs.copy(e.ray).applyMatrix4(vl);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,p=n.attributes.position;if(h!==null){const m=Math.max(0,a.start),y=Math.min(h.count,a.start+a.count);for(let _=m,g=y-1;_<g;_+=c){const f=h.getX(_),M=h.getX(_+1),A=Ys(this,e,rs,l,f,M);A&&t.push(A)}if(this.isLineLoop){const _=h.getX(y-1),g=h.getX(m),f=Ys(this,e,rs,l,_,g);f&&t.push(f)}}else{const m=Math.max(0,a.start),y=Math.min(p.count,a.start+a.count);for(let _=m,g=y-1;_<g;_+=c){const f=Ys(this,e,rs,l,_,_+1);f&&t.push(f)}if(this.isLineLoop){const _=Ys(this,e,rs,l,y-1,m);_&&t.push(_)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Ys(i,e,t,n,s,r){const a=i.geometry.attributes.position;if(dr.fromBufferAttribute(a,s),fr.fromBufferAttribute(a,r),t.distanceSqToSegment(dr,fr,Jr,bl)>n)return;Jr.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(Jr);if(!(l<e.near||l>e.far))return{distance:l,point:bl.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}const xl=new D,wl=new D;class wc extends pg{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)xl.fromBufferAttribute(t,s),wl.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+xl.distanceTo(wl);e.setAttribute("lineDistance",new an(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Sc extends Ki{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new Fe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Sl=new ot,ja=new ws,$s=new xs,Ks=new D;class mg extends Dt{constructor(e=new jt,t=new Sc){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),$s.copy(n.boundingSphere),$s.applyMatrix4(s),$s.radius+=r,e.ray.intersectsSphere($s)===!1)return;Sl.copy(s).invert(),ja.copy(e.ray).applyMatrix4(Sl);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){const p=Math.max(0,a.start),m=Math.min(c.count,a.start+a.count);for(let y=p,_=m;y<_;y++){const g=c.getX(y);Ks.fromBufferAttribute(u,g),Ml(Ks,g,l,s,e,t,this)}}else{const p=Math.max(0,a.start),m=Math.min(u.count,a.start+a.count);for(let y=p,_=m;y<_;y++)Ks.fromBufferAttribute(u,y),Ml(Ks,y,l,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Ml(i,e,t,n,s,r,a){const o=ja.distanceSqToPoint(i);if(o<t){const l=new D;ja.closestPointToPoint(i,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class Cn extends kt{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}const El=new ot;class gg{constructor(e,t,n=0,s=1/0){this.ray=new ws(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new ro,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return El.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(El),this}intersectObject(e,t=!0,n=[]){return Ya(e,this,n,t),n.sort(Tl),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Ya(e[s],this,n,t);return n.sort(Tl),n}}function Tl(i,e){return i.distance-e.distance}function Ya(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let a=0,o=r.length;a<o;a++)Ya(r[a],e,t,!0)}}class Al{constructor(e=1,t=0,n=0){return this.radius=e,this.phi=t,this.theta=n,this}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(Tt(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class yg extends wc{constructor(e=10,t=10,n=4473924,s=8947848){n=new Fe(n),s=new Fe(s);const r=t/2,a=e/t,o=e/2,l=[],c=[];for(let p=0,m=0,y=-o;p<=t;p++,y+=a){l.push(-o,0,y,o,0,y),l.push(y,0,-o,y,0,o);const _=p===r?n:s;_.toArray(c,m),m+=3,_.toArray(c,m),m+=3,_.toArray(c,m),m+=3,_.toArray(c,m),m+=3}const h=new jt;h.setAttribute("position",new an(l,3)),h.setAttribute("color",new an(c,3));const u=new lo({vertexColors:!0,toneMapped:!1});super(h,u),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}class _g extends pi{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Za}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Za);const Rl={type:"change"},co={type:"start"},Mc={type:"end"},Zs=new ws,Cl=new tn,vg=Math.cos(70*Xa.DEG2RAD),mt=new D,Ut=2*Math.PI,et={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Qr=1e-6;class bg extends _g{constructor(e,t=null){super(e,t),this.state=et.NONE,this.enabled=!0,this.target=new D,this.cursor=new D,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Oi.ROTATE,MIDDLE:Oi.DOLLY,RIGHT:Oi.PAN},this.touches={ONE:Ui.ROTATE,TWO:Ui.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new D,this._lastQuaternion=new mn,this._lastTargetPosition=new D,this._quat=new mn().setFromUnitVectors(e.up,new D(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Al,this._sphericalDelta=new Al,this._scale=1,this._panOffset=new D,this._rotateStart=new Ie,this._rotateEnd=new Ie,this._rotateDelta=new Ie,this._panStart=new Ie,this._panEnd=new Ie,this._panDelta=new Ie,this._dollyStart=new Ie,this._dollyEnd=new Ie,this._dollyDelta=new Ie,this._dollyDirection=new D,this._mouse=new Ie,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=wg.bind(this),this._onPointerDown=xg.bind(this),this._onPointerUp=Sg.bind(this),this._onContextMenu=Pg.bind(this),this._onMouseWheel=Tg.bind(this),this._onKeyDown=Ag.bind(this),this._onTouchStart=Rg.bind(this),this._onTouchMove=Cg.bind(this),this._onMouseDown=Mg.bind(this),this._onMouseMove=Eg.bind(this),this._interceptControlDown=kg.bind(this),this._interceptControlUp=Dg.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Rl),this.update(),this.state=et.NONE}update(e=null){const t=this.object.position;mt.copy(t).sub(this.target),mt.applyQuaternion(this._quat),this._spherical.setFromVector3(mt),this.autoRotate&&this.state===et.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=Ut:n>Math.PI&&(n-=Ut),s<-Math.PI?s+=Ut:s>Math.PI&&(s-=Ut),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(mt.setFromSpherical(this._spherical),mt.applyQuaternion(this._quatInverse),t.copy(this.target).add(mt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){const o=mt.length();a=this._clampDistance(o*this._scale);const l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){const o=new D(this._mouse.x,this._mouse.y,0);o.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;const c=new D(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=mt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(Zs.origin.copy(this.object.position),Zs.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Zs.direction))<vg?this.object.lookAt(this.target):(Cl.setFromNormalAndCoplanarPoint(this.object.up,this.target),Zs.intersectPlane(Cl,this.target))))}else if(this.object.isOrthographicCamera){const a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Qr||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Qr||this._lastTargetPosition.distanceToSquared(this.target)>Qr?(this.dispatchEvent(Rl),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Ut/60*this.autoRotateSpeed*e:Ut/60/60*this.autoRotateSpeed}_getZoomScale(e){const t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){mt.setFromMatrixColumn(t,0),mt.multiplyScalar(-e),this._panOffset.add(mt)}_panUp(e,t){this.screenSpacePanning===!0?mt.setFromMatrixColumn(t,1):(mt.setFromMatrixColumn(t,0),mt.crossVectors(this.object.up,mt)),mt.multiplyScalar(e),this._panOffset.add(mt)}_pan(e,t){const n=this.domElement;if(this.object.isPerspectiveCamera){const s=this.object.position;mt.copy(s).sub(this.target);let r=mt.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/n.clientHeight,this.object.matrix),this._panUp(2*t*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const n=this.domElement.getBoundingClientRect(),s=e-n.left,r=t-n.top,a=n.width,o=n.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(Ut*this._rotateDelta.x/t.clientHeight),this._rotateUp(Ut*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(Ut*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(-Ut*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(Ut*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(-Ut*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(n,s)}}_handleTouchStartDolly(e){const t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const n=this._getSecondPointerPosition(e),s=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(Ut*this._rotateDelta.x/t.clientHeight),this._rotateUp(Ut*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new Ie,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){const t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}function xg(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function wg(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function Sg(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Mc),this.state=et.NONE;break;case 1:const e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function Mg(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Oi.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=et.DOLLY;break;case Oi.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=et.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=et.ROTATE}break;case Oi.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=et.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=et.PAN}break;default:this.state=et.NONE}this.state!==et.NONE&&this.dispatchEvent(co)}function Eg(i){switch(this.state){case et.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case et.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case et.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function Tg(i){this.enabled===!1||this.enableZoom===!1||this.state!==et.NONE||(i.preventDefault(),this.dispatchEvent(co),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Mc))}function Ag(i){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(i)}function Rg(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Ui.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=et.TOUCH_ROTATE;break;case Ui.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=et.TOUCH_PAN;break;default:this.state=et.NONE}break;case 2:switch(this.touches.TWO){case Ui.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=et.TOUCH_DOLLY_PAN;break;case Ui.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=et.TOUCH_DOLLY_ROTATE;break;default:this.state=et.NONE}break;default:this.state=et.NONE}this.state!==et.NONE&&this.dispatchEvent(co)}function Cg(i){switch(this._trackPointer(i),this.state){case et.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case et.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case et.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case et.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=et.NONE}}function Pg(i){this.enabled!==!1&&i.preventDefault()}function kg(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Dg(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const Lg={bg:"#0d1520",border:"#2a3a50",text:"#c0d0e0",muted:"#6a7f96",accent:"#40a0f0",hover:"rgba(255,255,255,0.07)",divider:"#1e2a3a"},Ug=-40,Ig=40,Pi=2,Ge=188,Et=26,ct=24,Mn=30,Ec=24,ti=Et+ct*3+Mn+Ec,ni=22,as=6,ho="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace",Js=`11px ${ho}`,ea=`9px ${ho}`,Pl=`bold 9px ${ho}`,ln=14,dt=22,ki=10,Fi=class Fi{constructor(e,t={}){J(this,"mesh");J(this,"shadow");J(this,"panel",null);J(this,"canvas",document.createElement("canvas"));J(this,"texture");J(this,"colors");J(this,"display",{curvature:0,scanlines:!1,glow:!1,magnify:!1});J(this,"hover",null);J(this,"h",ti);J(this,"cols",null);J(this,"anchor",{x:0,y:0});J(this,"dpr",Math.min(window.devicePixelRatio||1,2));J(this,"scene",null);J(this,"redraw",null);this.ppu=e,this.colors={...Lg,...t},this.texture=new Cn(this.canvas),this.texture.colorSpace=bt,this.mesh=new At(new Pt(Ge/e,ti/e),new jn({map:this.texture,transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1})),this.mesh.renderOrder=1e6,this.mesh.visible=!1,this.shadow=new At(new Pt((Ge+ln*2)/e,(ti+ln*2)/e),new jn({transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1})),this.shadow.renderOrder=999999,this.shadow.position.z=-.04,this.mesh.add(this.shadow),this.layout(ti)}layout(e){var l;this.h=e;const t=this.dpr,n=this.ppu;this.canvas.width=Math.round(Ge*t),this.canvas.height=Math.round(e*t),this.texture.dispose(),this.texture=new Cn(this.canvas),this.texture.colorSpace=bt;const s=this.mesh.material;s.map=this.texture,s.needsUpdate=!0,this.mesh.geometry.dispose(),this.mesh.geometry=new Pt(Ge/n,e/n);const r=document.createElement("canvas");r.width=Math.round((Ge+ln*2)*t),r.height=Math.round((e+ln*2)*t);const a=r.getContext("2d");a.scale(t,t),a.shadowColor="rgba(0,0,0,0.55)",a.shadowBlur=ln*.8,a.shadowOffsetY=ln*.3,a.fillStyle="#000",a.fillRect(ln,ln,Ge,e);const o=this.shadow.material;(l=o.map)==null||l.dispose(),o.map=new Cn(r),o.map.colorSpace=bt,o.needsUpdate=!0,this.shadow.geometry.dispose(),this.shadow.geometry=new Pt((Ge+ln*2)/n,(e+ln*2)/n)}colRows(){const e=this.cols??[];if(!e.length)return[{row:null,label:"NONE HIDDEN",muted:!0}];const t=e.slice(0,as).map(n=>({row:`col:${n.id}`,label:`↺ ${n.label.toUpperCase()}`}));return e.length>as&&t.push({row:null,label:`+${e.length-as} MORE`,muted:!0}),e.length>=2&&t.push({row:"cols-all",label:"↺ RESTORE ALL"}),t}heightFor(e){return ti+(e?ni+(e.length?Math.min(e.length,as)+(e.length>as?1:0)+(e.length>=2?1:0):1)*ct:0)}get all(){return!!this.scene}get isOpen(){return!!this.panel||!!this.scene}get height(){return this.h}setColors(e){this.colors={...this.colors,...e},this.panel&&this.draw()}open(e,t,n,s){this.close(),this.panel=e,this.display={...s},this.hover=null,this.anchor={x:t,y:n},this.cols=e.content.columns?e.content.columns.hidden().map(r=>({id:r.id,label:r.label})):null,this.layout(this.heightFor(this.cols)),this.place(),e.group.add(this.mesh),this.mesh.visible=!0,this.draw()}place(){const e=this.panel;if(!e)return;const t=e.content.width,n=e.content.height,s=Math.max(4,Math.min(this.anchor.x,t-Ge-4)),r=Math.max(4,Math.min(this.anchor.y,n-this.h-4));this.mesh.position.set((s+Ge/2-t/2)/this.ppu,(n/2-(r+this.h/2))/this.ppu,.06)}refreshColumns(){const e=this.panel;if(!(e!=null&&e.content.columns))return;this.cols=e.content.columns.hidden().map(n=>({id:n.id,label:n.label}));const t=this.heightFor(this.cols);t!==this.h&&(this.layout(t),this.place()),this.hover=null,this.draw()}openAll(e,t,n,s){this.close(),this.scene=e,this.redraw=s,this.display={...n},this.hover=null,this.cols=null,this.layout(ti),this.mesh.position.set(t.x+Ge/2/this.ppu,t.y-ti/2/this.ppu,t.z+.06),e.add(this.mesh),this.mesh.visible=!0,this.draw()}close(){this.panel&&this.panel.group.remove(this.mesh),this.scene&&this.scene.remove(this.mesh),this.mesh.visible=!1,this.panel=null,this.scene=null,this.redraw=null,this.hover=null}update(e){this.display={...e},this.draw()}setHover(e){e!==this.hover&&(this.hover=e,this.draw())}rowAtUV(e,t){const n=e*Ge,s=(1-t)*this.h,r=s-Et;if(r<0)return null;if(r<ct*3)return["scanlines","glow","magnify"][Math.floor(r/ct)];if(r-ct*3<Mn){if(n>=Ge-ki-dt)return"curve+";if(n>=Ge-ki-dt-54-dt&&n<Ge-ki-dt-54)return"curve-"}if(this.cols){const o=s-Fi.COLS_Y-ni,l=this.colRows();if(o>=0&&o<l.length*ct)return l[Math.floor(o/ct)].row}return null}rowCentre(e){if(e==="cols-all"||e.startsWith("col:")){const t=this.colRows().findIndex(n=>n.row===e);return{x:90,y:Fi.COLS_Y+ni+ct*(Math.max(0,t)+.5)}}switch(e){case"scanlines":return{x:90,y:Et+ct*.5};case"glow":return{x:90,y:Et+ct*1.5};case"magnify":return{x:90,y:Et+ct*2.5};case"curve-":return{x:Ge-ki-dt-54-dt/2,y:Et+ct*3+Mn/2};case"curve+":return{x:Ge-ki-dt/2,y:Et+ct*3+Mn/2}}return{x:90,y:Et}}draw(){var u,p;const e=Math.min(window.devicePixelRatio||1,2),t=this.colors,n=this.canvas.getContext("2d");n.setTransform(e,0,0,e,0,0);const s=this.h;n.clearRect(0,0,Ge,s),n.fillStyle=t.bg,n.fillRect(0,0,Ge,s),n.textBaseline="middle",n.fillStyle=t.accent,n.globalAlpha=.12,n.fillRect(1,1,Ge-2,Et-2),n.globalAlpha=1,n.fillStyle=t.accent,n.font=Pl,n.letterSpacing="2px",n.textAlign="left",n.fillText(this.scene?"● ALL PANELS":"● DISPLAY",10,Et/2),n.letterSpacing="0px",n.fillStyle=t.muted,n.font=ea,n.textAlign="right",n.fillText(`CURVE ${this.display.curvature}`,Ge-10,Et/2),n.strokeStyle=t.divider,n.beginPath(),n.moveTo(0,Et-.5),n.lineTo(Ge,Et-.5),n.stroke(),[["scanlines","SCAN LINES",this.display.scanlines],["glow","GLOW",this.display.glow],["magnify","MAGNIFY (LENS)",this.display.magnify]].forEach(([m,y,_],g)=>{const f=Et+g*ct;this.hover===m&&(n.fillStyle=t.hover,n.fillRect(1,f,Ge-2,ct));const M=10,A=f+(ct-12)/2;n.strokeStyle=_?t.accent:t.muted,n.lineWidth=1,n.strokeRect(M+.5,A+.5,11,11),_&&(n.fillStyle=t.accent,n.fillRect(M+2.5,A+2.5,7,7)),n.fillStyle=t.text,n.font=Js,n.textAlign="left",n.fillText(y,30,f+ct/2)});const a=Et+ct*3;n.strokeStyle=t.divider,n.lineWidth=1,n.beginPath(),n.moveTo(0,a+.5),n.lineTo(Ge,a+.5),n.stroke(),n.fillStyle=t.text,n.font=Js,n.textAlign="left",n.fillText("BEND",10,a+Mn/2);const o=(m,y,_)=>{const g=a+(Mn-dt)/2;this.hover===m&&(n.fillStyle=t.hover,n.fillRect(y,g,dt,dt)),n.strokeStyle=this.hover===m?t.accent:t.border,n.lineWidth=1,n.strokeRect(y+.5,g+.5,dt-1,dt-1),n.strokeStyle=t.text,n.lineWidth=1.6,n.lineCap="round",n.beginPath(),n.moveTo(y+6,g+dt/2),n.lineTo(y+dt-6,g+dt/2),_&&(n.moveTo(y+dt/2,g+6),n.lineTo(y+dt/2,g+dt-6)),n.stroke()},l=Ge-ki-dt,c=l-54-dt;o("curve-",c,!1),o("curve+",l,!0),n.fillStyle=t.text,n.font=Js,n.textAlign="center",n.fillText(String(this.display.curvature),c+dt+27,a+Mn/2);let h=a+Mn;if(this.cols){n.strokeStyle=t.divider,n.lineWidth=1,n.beginPath(),n.moveTo(0,h+.5),n.lineTo(Ge,h+.5),n.stroke(),n.fillStyle=t.accent,n.globalAlpha=.12,n.fillRect(1,h+1,Ge-2,ni-2),n.globalAlpha=1,n.fillStyle=t.accent,n.font=Pl,n.textAlign="left",n.letterSpacing="2px",n.fillText("● COLUMNS",10,h+ni/2),n.letterSpacing="0px",n.fillStyle=t.muted,n.font=ea,n.textAlign="right",n.fillText(`HIDDEN ${this.cols.length}`,Ge-10,h+ni/2),h+=ni;for(const m of this.colRows()){m.row&&this.hover===m.row&&(n.fillStyle=t.hover,n.fillRect(1,h,Ge-2,ct)),n.fillStyle=m.muted?t.muted:m.row==="cols-all"?t.accent:t.text,n.font=Js,n.textAlign="left";let y=m.label;for(;n.measureText(y).width>Ge-20&&y.length>4;)y=y.slice(0,-2)+"…";n.fillText(y,10,h+ct/2),h+=ct}}n.strokeStyle=t.divider,n.lineWidth=1,n.beginPath(),n.moveTo(0,h+.5),n.lineTo(Ge,h+.5),n.stroke(),n.fillStyle=t.muted,n.font=ea,n.textAlign="left",n.fillText(this.cols?"DRAG A HEADER UP TO HIDE IT":"CMD+SHIFT +/−  BENDS THE PANEL",10,h+Ec/2),n.fillStyle="#000",n.globalAlpha=.09;for(let m=1;m<s;m+=3)n.fillRect(0,m,Ge,1);n.globalAlpha=1,n.strokeStyle=t.border,n.lineWidth=1,n.strokeRect(.5,.5,Ge-1,s-1),n.strokeStyle=t.accent,n.globalAlpha=.35,n.strokeRect(2.5,2.5,Ge-5,s-5),n.globalAlpha=1,this.texture.needsUpdate=!0,(u=this.panel)==null||u.invalidate(),(p=this.redraw)==null||p.call(this)}dispose(){var t;this.close(),this.mesh.geometry.dispose(),this.mesh.material.dispose(),this.texture.dispose(),this.shadow.geometry.dispose();const e=this.shadow.material;(t=e.map)==null||t.dispose(),e.dispose()}};J(Fi,"COLS_Y",Et+ct*3+Mn),J(Fi,"width",Ge);let pr=Fi;const kl={bg:"#08130e",bgFocused:"#0f2a1d",line:"#2f6b4c",lineFocused:"#6ee7a7",text:"#6fae8f",textFocused:"#b6f5d2",box:"#2f6b4c",boxFocused:"#3f8f6b",accent:"#6ee7a7",accentText:"#d5fbe6"},vt=26,Ng=2,Fg=5,Og=14,zg=14,Bg=24,Dl={n:"ns-resize",s:"ns-resize",e:"ew-resize",w:"ew-resize",nw:"nwse-resize",se:"nwse-resize",ne:"nesw-resize",sw:"nesw-resize"},Qs=20,er=18,tr=4,nr=8,ci=16,Ll="11px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace",Ul=4,Hg={w:240,h:160},Gg={w:4e3,h:2600},Vg=4096,Il=(i,e)=>Math.min(window.devicePixelRatio||1,Vg/Math.max(i,e));class Wg{constructor(e,t){J(this,"id");J(this,"content");J(this,"group",new li);J(this,"body");J(this,"bar");J(this,"glow");J(this,"_display",{curvature:0,scanlines:!0,glow:!0,magnify:!1});J(this,"dirty",!0);J(this,"barDirty",!0);J(this,"_title");J(this,"controls");J(this,"resizable");J(this,"movable");J(this,"minSize");J(this,"maxSize");J(this,"_grip",null);J(this,"_minimized",!1);J(this,"frame",null);J(this,"frameColor",null);J(this,"_maximized",!1);J(this,"hoverControl",null);J(this,"hoverAction",null);J(this,"_actions",[]);J(this,"barCanvas",document.createElement("canvas"));J(this,"barTexture");var l,c,h,u,p;this.stage=e,this.id=t.id,this._title=t.title??t.id,this.controls=t.controls??[],this._actions=(t.actions??[]).map(m=>({...m})),this.content=t.content,this.resizable=!!t.resizable&&typeof t.content.resize=="function",this.movable=t.movable!==!1,this.minSize=t.minSize??Hg,this.maxSize=t.maxSize??Gg,this.glow=t.glow??!0;const n=t.content.surface;if(n.mode!=="world")throw new Error("CathodeStage3D panels need a CathodeSurface created with mode: 'world'");const s=e.pxPerUnit,r=t.content.width/s,a=t.content.height/s,o=vt/s;if(this.body=new At(new Pt(r,a),n.material),this.barTexture=new Cn(this.barCanvas),this.barTexture.colorSpace=bt,this.bar=new At(new Pt(r,o),new jn({map:this.barTexture,toneMapped:!1})),this.bar.position.y=a/2+o/2,this.group.add(this.body,this.bar),t.border&&this.buildFrame(typeof t.border=="string"?t.border:null),this.body.userData.panel=this,this.bar.userData.panel=this,this.resizable){const m=ci/s,y=document.createElement("canvas");y.width=y.height=32;const _=y.getContext("2d");_.strokeStyle="#6ee7a7",_.lineWidth=3,_.lineCap="round",_.beginPath();for(const f of[10,18,26])_.moveTo(30,f),_.lineTo(f,30);_.stroke();const g=new Cn(y);g.colorSpace=bt,this._grip=new At(new Pt(m,m),new jn({map:g,transparent:!0,opacity:.55,depthWrite:!1,toneMapped:!1})),this.group.add(this._grip),this.placeGrip()}t.visible===!1&&(this.group.visible=!1),t.minimized&&(this._minimized=!0,this.body.visible=!1),t.position&&this.group.position.set(...t.position),this.group.rotation.y=t.rotationY??0,t.look&&n.setLook(t.look),this._display={curvature:((l=t.look)==null?void 0:l.curvature)??0,scanlines:((c=t.look)==null?void 0:c.scanlines)??!0,glow:this.glow,magnify:((h=t.look)==null?void 0:h.magnify)??!1},n.resize(t.content.width,t.content.height,Il(t.content.width,t.content.height)),(p=(u=t.content).attach)==null||p.call(u,()=>this.invalidate())}get grip(){return this._grip}get title(){return this._title}setTitle(e){e!==this._title&&(this._title=e,this.invalidateBar())}placeGrip(){if(!this.grip)return;const e=this.stage.pxPerUnit;this.grip.position.set((this.content.width-ci)/2/e,-(this.content.height-ci)/2/e,.003),this.grip.visible=!this._minimized}setHoverGrip(e){this.grip&&(this.grip.material.opacity=e?1:.55,this.stage.invalidate())}resize(e,t){if(!this.resizable||(e=Math.round(Math.min(this.maxSize.w,Math.max(this.minSize.w,e))),t=Math.round(Math.min(this.maxSize.h,Math.max(this.minSize.h,t))),e===this.content.width&&t===this.content.height))return!1;this.content.resize(e,t),this.content.surface.resize(e,t,Il(e,t));const n=this.stage.pxPerUnit,s=vt/n;return this.body.geometry.dispose(),this.body.geometry=new Pt(e/n,t/n),this.bar.geometry.dispose(),this.bar.geometry=new Pt(e/n,s),this.bar.position.y=t/n/2+s/2,this.placeGrip(),this.layoutFrame(),this.dirty=!0,this.barDirty=!0,this.stage.invalidate(),!0}get minimized(){return this._minimized}get maximized(){return this._maximized}buildFrame(e){this.frameColor=e;const t=new li,n=new Pt(1,1);for(let s=0;s<4;s++){const r=new At(n,new jn({color:e??"#2f6b4c",toneMapped:!1,depthWrite:!1}));r.raycast=()=>{},r.position.z=.002,t.add(r)}this.frame=t,this.group.add(t),this.layoutFrame()}layoutFrame(){if(!this.frame)return;const e=this.stage.pxPerUnit,t=this.content.width/e,n=this.content.height/e,s=vt/e,r=Ng/e,a=n/2+s,o=this._minimized?n/2:-n/2,l=(a+o)/2,c=a-o,[h,u,p,m]=this.frame.children;h.scale.set(t,r,1),h.position.set(0,a-r/2,.002),u.scale.set(t,r,1),u.position.set(0,o+r/2,.002),p.scale.set(r,c-2*r,1),p.position.set(-t/2+r/2,l,.002),m.scale.set(r,c-2*r,1),m.position.set(t/2-r/2,l,.002)}paintFrame(e){if(!this.frame||this.frameColor)return;const t=this.stage.barColors;for(const n of this.frame.children)n.material.color.set(e?t.lineFocused:t.line)}setMinimized(e){this._minimized!==e&&(this._minimized=e,this.body.visible=!e,this.grip&&(this.grip.visible=!e),this.layoutFrame(),this.invalidateBar(),e||this.invalidate())}setMaximized(e){this._maximized!==e&&(this._maximized=e,this.invalidateBar())}setHoverControl(e,t=null){this.hoverControl===e&&this.hoverAction===t||(this.hoverControl=e,this.hoverAction=t,this.invalidateBar())}get actions(){return this._actions.map(e=>({...e}))}setActions(e){e.length===this._actions.length&&e.every((n,s)=>n.id===this._actions[s].id&&n.label===this._actions[s].label&&!!n.active==!!this._actions[s].active)||(this._actions=e.map(n=>({...n})),this.invalidateBar())}controlsLeft(){return this.controls.length?this.content.width-nr-this.controls.length*(Qs+tr)+tr:this.content.width-nr}actionRects(){if(!this._actions.length)return[];const e=this.barCanvas.getContext("2d");e.font=Ll;const t=this._actions.map(r=>Math.ceil(e.measureText(r.label).width)+14),n=t.reduce((r,a)=>r+a,0)+(t.length-1)*Ul;let s=this.controlsLeft()-10-n;return this._actions.map((r,a)=>{const o={id:r.id,x:s,y:(vt-er)/2-1,w:t[a],h:er};return s+=t[a]+Ul,o})}controlRect(e){const t=this.controls.indexOf(e);if(t<0)return null;const n=this.controls.length;return{x:this.content.width-nr-(n-t)*Qs-(n-1-t)*tr,y:(vt-er)/2-1,w:Qs,h:er}}controlAt(e,t){for(const n of this.controls){const s=this.controlRect(n);if(e>=s.x&&e<=s.x+s.w&&t>=s.y&&t<=s.y+s.h)return n}return null}actionAt(e,t){for(const n of this.actionRects())if(e>=n.x&&e<=n.x+n.w&&t>=n.y&&t<=n.y+n.h)return n.id;return null}get visible(){return this.group.visible}setVisible(e){this.group.visible!==e&&(this.group.visible=e,e?this.invalidate():this.stage.invalidate())}invalidate(){this.dirty=!0,this.stage.invalidate()}invalidateBar(){this.barDirty=!0,this.stage.invalidate()}setLook(e){this.content.surface.setLook(e);const t=this._display;e.curvature!==void 0&&(t.curvature=e.curvature),e.scanlines!==void 0&&(t.scanlines=e.scanlines),e.magnify!==void 0&&(t.magnify=e.magnify),this.invalidate()}get display(){return{...this._display}}setDisplay(e){this._display={...this._display,...e};const t=this._display;this.content.surface.setLook({curvature:t.curvature,scanlines:t.scanlines,magnify:t.magnify}),this.glow=t.glow,t.magnify||this.content.surface.setLens(null),this.invalidate()}setPosition(e,t,n){this.group.position.set(e,t,n),this.stage.invalidate()}setRotationY(e){this.group.rotation.y=e,this.stage.invalidate()}paintIfDirty(){if(!this.group.visible)return;const e=this.content.surface;this.dirty&&(e.syncUniforms(),e.paint(this.glow),this.dirty=!1),this.barDirty&&(this.drawBar(),this.barDirty=!1)}drawBar(){const e=Math.min(window.devicePixelRatio||1,2),t=this.content.width,n=vt,s=this.barCanvas;(s.width!==Math.round(t*e)||s.height!==Math.round(n*e))&&(s.width=Math.round(t*e),s.height=Math.round(n*e),this.barTexture.dispose(),this.barTexture=new Cn(s),this.barTexture.colorSpace=bt,this.bar.material.map=this.barTexture,this.bar.material.needsUpdate=!0);const r=s.getContext("2d");r.setTransform(e,0,0,e,0,0);const a=this.stage.focusedId===this.id;this.paintFrame(a);const o=this.stage.barColors,l=this.stage.barStyle==="cockpit";r.fillStyle=a?o.bgFocused:o.bg,r.fillRect(0,0,t,n),r.fillStyle=a?o.lineFocused:o.line,r.fillRect(0,n-2,t,2),r.textBaseline="middle",r.font="12px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace";const c=this.actionRects(),h=l?23:10,u=c.length?c[0].x-8-h:this.controls.length?t-10-(nr+this.controls.length*(Qs+tr))-(h-10):t-10-h;l?(r.save(),r.fillStyle=o.accent,r.shadowColor=o.accent,r.shadowBlur=4,r.beginPath(),r.arc(12.5,n/2-1,2.5,0,Math.PI*2),r.fill(),r.restore(),r.font="bold 9px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace",r.letterSpacing="1.26px",r.fillStyle=(a?o.titleFocused:o.title)??(a?o.textFocused:o.text),r.fillText(this._title.toUpperCase(),h,n/2-1,Math.max(20,u)),r.letterSpacing="0px"):(r.fillStyle=a?o.textFocused:o.text,r.fillText(this._title,h,n/2-1,Math.max(20,u))),this.drawActions(r,a,c),this.drawControls(r,a),this.barTexture.needsUpdate=!0}drawActions(e,t,n){const s=this.stage.barColors;e.font=Ll,e.textAlign="center",e.textBaseline="middle",this._actions.forEach((r,a)=>{const o=n[a];r.active?this.fillAlpha(e,s.accent,.28,o):this.hoverAction===r.id&&this.fillAlpha(e,s.accent,.14,o),e.strokeStyle=r.active?s.accent:t?s.boxFocused:s.box,e.lineWidth=1,e.strokeRect(o.x+.5,o.y+.5,o.w-1,o.h-1),e.fillStyle=r.active?s.accentText:t?s.textFocused:s.text,e.fillText(r.label,o.x+o.w/2,o.y+o.h/2+.5)}),e.textAlign="left"}fillAlpha(e,t,n,s){const r=/^#([0-9a-f]{6})$/i.exec(t);if(r){const a=parseInt(r[1],16);e.fillStyle=`rgba(${a>>16&255},${a>>8&255},${a&255},${n})`,e.fillRect(s.x,s.y,s.w,s.h);return}e.save(),e.globalAlpha=n,e.fillStyle=t,e.fillRect(s.x,s.y,s.w,s.h),e.restore()}drawControls(e,t){const n=this.stage.barColors;for(const s of this.controls){const r=this.controlRect(s);this.hoverControl===s&&this.fillAlpha(e,n.accent,.2,r),e.strokeStyle=t?n.textFocused:n.text,e.lineWidth=1.4;const a=r.x+r.w/2,o=r.y+r.h/2;e.beginPath(),s==="info"?(e.arc(a,o,6,0,Math.PI*2),e.moveTo(a,o-.5),e.lineTo(a,o+3),e.moveTo(a,o-3.2),e.lineTo(a,o-2.6)):s==="close"?(e.moveTo(a-4,o-4),e.lineTo(a+4,o+4),e.moveTo(a+4,o-4),e.lineTo(a-4,o+4)):s==="minimize"?this._minimized?(e.moveTo(a-5,o),e.lineTo(a+5,o),e.moveTo(a,o-5),e.lineTo(a,o+5)):(e.moveTo(a-5,o+3),e.lineTo(a+5,o+3)):this._maximized?(e.rect(a-5,o-2,7,6),e.moveTo(a-2,o-2),e.lineTo(a-2,o-5),e.lineTo(a+5,o-5),e.lineTo(a+5,o+1),e.lineTo(a+2,o+1)):e.rect(a-5,o-4,10,8),e.stroke()}}dispose(){var e,t,n;if(this.body.geometry.dispose(),this.bar.geometry.dispose(),this.bar.material.dispose(),this.frame){this.frame.children[0].geometry.dispose();for(const s of this.frame.children)s.material.dispose()}if(this.barTexture.dispose(),this.grip){this.grip.geometry.dispose();const s=this.grip.material;(e=s.map)==null||e.dispose(),s.dispose()}(n=(t=this.content).dispose)==null||n.call(t)}}class Xg{constructor(e){J(this,"renderer");J(this,"scene",new fg);J(this,"camera");J(this,"canvas");J(this,"panels",new Map);J(this,"pxPerUnit");J(this,"focusedId",null);J(this,"barColors",{...kl});J(this,"barStyle","plain");J(this,"controls",null);J(this,"ray",new gg);J(this,"ndc",new Ie);J(this,"raf",0);J(this,"rendering",!1);J(this,"raiseCounter",0);J(this,"hovered",null);J(this,"pressed",null);J(this,"dragging",null);J(this,"suppressClick",!1);J(this,"menu",null);J(this,"lensPanel",null);J(this,"resizeObserver");J(this,"disposers",[]);J(this,"lastCursor","");J(this,"passThrough");J(this,"swallowClick",!1);J(this,"pressedControl",null);J(this,"resizing",null);J(this,"hoverGrip",null);J(this,"hoverBar",null);J(this,"cancelFly",null);J(this,"expandedState",null);J(this,"touchPointer",!1);J(this,"disposed",!1);this.o=e,this.pxPerUnit=e.pxPerUnit??360,this.passThrough=!!e.passThrough,this.renderer=new dg({antialias:!0,alpha:!!e.transparent}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.setClearColor(e.background??329738,e.transparent?0:1),this.canvas=this.renderer.domElement,this.passThrough||(this.canvas.tabIndex=0),this.canvas.style.cssText="display:block;width:100%;height:100%;outline:none;touch-action:none"+(this.passThrough?";pointer-events:none":""),e.container.appendChild(this.canvas),this.camera=new Xt(e.fov??45,1,e.near??.05,e.far??100);const t=e.cameraPosition??[0,.1,3.4];this.camera.position.set(...t),this.camera.lookAt(0,0,0),e.controls&&(this.controls=e.controls(this.camera,this.canvas),this.controls.addEventListener("change",()=>this.invalidate()));const n=this.passThrough?e.inputTarget??document:this.canvas;this.on(n,"pointerdown",s=>this.onPointerDown(s),{capture:!0}),this.on(n,"pointermove",s=>this.onPointerMove(s)),this.passThrough||this.on(this.canvas,"pointerleave",()=>this.setHover(null)),this.on(window,"pointerup",s=>this.onPointerUp(s)),this.on(window,"pointercancel",s=>this.onPointerUp(s)),this.on(n,"click",s=>this.onClick(s),{capture:this.passThrough}),this.on(n,"wheel",s=>this.onWheel(s),{capture:!0,passive:!1}),this.on(this.passThrough?window:this.canvas,"keydown",s=>this.onKey(s)),e.barColors&&(this.barColors={...kl,...e.barColors}),e.barStyle&&(this.barStyle=e.barStyle),e.displayMenu&&(this.menu=new pr(this.pxPerUnit,typeof e.displayMenu=="object"?e.displayMenu.colors:{}),this.on(n,"contextmenu",s=>this.onContextMenu(s),{capture:!0})),this.resizeObserver=new ResizeObserver(()=>this.resize()),this.resizeObserver.observe(e.container),this.resize()}on(e,t,n,s){e.addEventListener(t,n,s),this.disposers.push(()=>e.removeEventListener(t,n,s))}setCameraPose(e){var t,n;this.camera.position.set(...e.position),this.camera.lookAt(...e.target),this.camera.updateMatrixWorld(!0),(n=(t=this.controls)==null?void 0:t.target)==null||n.set(...e.target),this.invalidate()}facingPose(e,t={}){const n=this.panels.get(e);if(!n)return null;n.group.updateWorldMatrix(!0,!0);const s=this.pxPerUnit,r=n.content.height/s,a=vt/s,o=n.content.width/s,l=r/2+a,c=n.minimized?r/2:-r/2,h=l-c,u=n.body.localToWorld(new D(0,(l+c)/2,0)),p=new D(0,0,1).applyQuaternion(n.group.getWorldQuaternion(new mn)),m=Math.tan(Xa.degToRad(this.camera.fov/2)),y=Math.max(h/2/m,o/2/(m*this.camera.aspect))*(1+(t.margin??.12)),_=u.clone().addScaledVector(p,y);return{position:[_.x,_.y,_.z],target:[u.x,u.y,u.z]}}framePose(e,t={}){const n=(e??[...this.panels.keys()]).map(R=>this.panels.get(R)).filter(R=>!!R);if(!n.length)return null;const s=this.pxPerUnit,r=vt/s,a=new D;for(const R of n)R.group.updateWorldMatrix(!0,!0),a.add(new D(0,0,1).applyQuaternion(R.group.getWorldQuaternion(new mn)));a.normalize(),isFinite(a.x)||a.set(0,0,1);const o=new D().crossVectors(new D(0,1,0),a);o.lengthSq()<1e-6&&o.set(1,0,0),o.normalize();const l=new D().crossVectors(a,o).normalize();let c=1/0,h=-1/0,u=1/0,p=-1/0,m=0,y=0;for(const R of n){const T=R.content.width/s,C=R.content.height/s,S=C/2+r,d=R.minimized?C/2:-C/2;for(const[w,I]of[[-T/2,d],[T/2,d],[-T/2,S],[T/2,S]]){const P=R.body.localToWorld(new D(w,I,0)),N=P.dot(o),q=P.dot(l);c=Math.min(c,N),h=Math.max(h,N),u=Math.min(u,q),p=Math.max(p,q),m+=P.dot(a),y++}}const _=1+(t.margin??.08),g=(h-c)*_,f=(p-u)*_,M=Math.tan(Xa.degToRad(this.camera.fov/2)),A=Math.max(f/2/M,g/2/(M*this.camera.aspect),t.minDistance??0),b=o.clone().multiplyScalar((c+h)/2).addScaledVector(l,(u+p)/2).addScaledVector(a,m/y),O=b.clone().addScaledVector(a,A);return{position:[O.x,O.y,O.z],target:[b.x,b.y,b.z]}}flyTo(e,t=550){var s;if((s=this.cancelFly)==null||s.call(this),t<=0)return this.setCameraPose(e),Promise.resolve();const n=this.getCameraPose();return new Promise(r=>{const a=performance.now();let o=0;this.cancelFly=()=>{cancelAnimationFrame(o),this.cancelFly=null,r()};const l=c=>{const h=Math.min(1,(c-a)/t),u=h<.5?4*h*h*h:1-Math.pow(-2*h+2,3)/2,p=(m,y)=>[m[0]+(y[0]-m[0])*u,m[1]+(y[1]-m[1])*u,m[2]+(y[2]-m[2])*u];this.setCameraPose({position:p(n.position,e.position),target:p(n.target,e.target)}),h<1?o=requestAnimationFrame(l):(this.cancelFly=null,r())};o=requestAnimationFrame(l)})}getCameraPose(){const e=this.camera.position,t=this.camera.getWorldDirection(new D).add(e);return{position:[e.x,e.y,e.z],target:[t.x,t.y,t.z]}}footprint(e){const t=this.pxPerUnit,n=e.content.width/t,s=e.content.height/t,r=vt/t,a=s/2+r,o=e.minimized?s/2:-s/2;return{x0:e.group.position.x-n/2,x1:e.group.position.x+n/2,y0:e.group.position.y+o,y1:e.group.position.y+a}}freeSpot(e,t={}){const n=this.pxPerUnit,s=(t.gap??24)/n,r=e.w/n,a=(e.h+vt)/n,o=[...this.panels.values()].filter(b=>b.group.visible).map(b=>this.footprint(b)),l=[...this.panels.values()].map(b=>b.group.position.z),c=l.length?l.reduce((b,O)=>b+O,0)/l.length:0,h=(b,O)=>[b+r/2,O-vt/n-e.h/n/2,c];if(!o.length)return{position:[0,0,0]};const u=o.reduce((b,O)=>({x0:Math.min(b.x0,O.x0),x1:Math.max(b.x1,O.x1),y0:Math.min(b.y0,O.y0),y1:Math.max(b.y1,O.y1)}),{x0:1/0,x1:-1/0,y0:1/0,y1:-1/0}),p=t.near?this.panels.get(t.near):void 0,m=p?(()=>{const b=this.footprint(p);return{x:(b.x0+b.x1)/2,y:(b.y0+b.y1)/2}})():{x:(u.x0+u.x1)/2,y:(u.y0+u.y1)/2},y=[],_=["right","below","left","above"],g=b=>_.indexOf(t.prefer??"right")===_.indexOf(b)?0:1+(_.indexOf(b)-_.indexOf(t.prefer??"right")+4)%4*.01;for(const b of[...o,u]){const O=[b.x0,(b.x0+b.x1)/2-r/2,b.x1-r],R=[b.y1,(b.y0+b.y1)/2+a/2,b.y0+a];for(const T of R)y.push({x0:b.x1+s,y1:T,rank:g("right")}),y.push({x0:b.x0-s-r,y1:T,rank:g("left")});for(const T of O)y.push({x0:T,y1:b.y0-s,rank:g("below")}),y.push({x0:T,y1:b.y1+s+a,rank:g("above")})}const f=b=>o.every(O=>b.x0+r+s*.999<=O.x0||b.x0>=O.x1+s*.999||b.y1-a-s*.999>=O.y1||b.y1<=O.y0-s*.999);let M=null,A=1/0;for(const b of y){if(!f(b))continue;const O=Math.hypot(b.x0+r/2-m.x,b.y1-a/2-m.y)+b.rank*.01;O<A-1e-9&&(A=O,M=b)}return{position:h(M.x0,M.y1)}}get expandedId(){var e;return((e=this.expandedState)==null?void 0:e.id)??null}get expansion(){return this.expandedState?{id:this.expandedState.id,pose:{position:[...this.expandedState.pose.position],target:[...this.expandedState.pose.target]}}:null}restoreExpansion(e,t){const n=this.panels.get(e);n&&(this.expandedState={id:e,pose:t},n.setMaximized(!0),this.invalidate())}expand(e,t={}){var r;const n=this.panels.get(e);if(!n)return Promise.resolve();this.expandedState?(this.expandedState.id!==e&&((r=this.panels.get(this.expandedState.id))==null||r.setMaximized(!1)),this.expandedState.id=e):this.expandedState={id:e,pose:this.getCameraPose()},n.minimized&&this.setPanelMinimized(e,!1),n.setMaximized(!0);const s=this.facingPose(e,{margin:t.margin??.03});return s?this.flyTo(s,t.ms??650):Promise.resolve()}unexpand(e,t={}){var s;const n=this.expandedState;return!n||e!==void 0&&n.id!==e?Promise.resolve():((s=this.panels.get(n.id))==null||s.setMaximized(!1),this.expandedState=null,this.flyTo(n.pose,t.ms??650))}toggleExpand(e,t={}){var n;return((n=this.expandedState)==null?void 0:n.id)===e?this.unexpand(e,t):this.expand(e,t)}addPopup(e,t={}){const n=this.freeSpot({w:e.content.width,h:e.content.height},{near:t.near,gap:t.gap,prefer:t.prefer}),s=this.addPanel({...e,position:n.position,rotationY:0,controls:e.controls??["minimize","maximize","close"]});return this.setFocus(e.id),t.zoom!==!1&&this.expand(e.id,{margin:t.margin,ms:t.ms}),s}closePanel(e,t={}){const n=this.unexpand(e,t);return this.removePanel(e),n}addPanel(e){var n,s;if(this.panels.has(e.id))throw new Error(`CathodeStage3D: duplicate panel id "${e.id}"`);const t=new Wg(this,e);return t.content.surface.setAnisotropy(this.renderer.capabilities.getMaxAnisotropy()),(s=(n=t.content).attachMenu)==null||s.call(n,(r,a)=>this.openDisplayMenu(e.id,r,a)),this.panels.set(e.id,t),this.scene.add(t.group),this.raise(t),this.invalidate(),t}removePanel(e){var n,s;const t=this.panels.get(e);t&&(((n=this.expandedState)==null?void 0:n.id)===e&&(this.expandedState=null),this.focusedId===e&&this.setFocus(null),this.hovered===t&&(this.hovered=null),this.pressed===t&&(this.pressed=null),this.lensPanel===t&&(this.lensPanel=null),((s=this.menu)==null?void 0:s.panel)===t&&this.menu.close(),this.scene.remove(t.group),t.dispose(),this.panels.delete(e),this.invalidate())}setPanelVisible(e,t){var s;const n=this.panels.get(e);n&&(n.setVisible(t),t||(this.focusedId===e&&this.setFocus(null),this.hovered===n&&(this.hovered=null),this.pressed===n&&(this.pressed=null),((s=this.dragging)==null?void 0:s.panel)===n&&(this.dragging=null)),this.invalidate())}setPanelMinimized(e,t){const n=this.panels.get(e);n&&(n.setMinimized(t),t&&(this.hovered===n&&(this.hovered=null),this.pressed===n&&(this.pressed=null)),this.invalidate())}setFocus(e){var s,r;if(this.focusedId===e){e&&this.raise(this.panels.get(e));return}const t=this.focusedId&&this.panels.get(this.focusedId);this.focusedId=e,t&&t.invalidateBar();const n=e?this.panels.get(e):null;n&&(this.raise(n),n.invalidateBar()),(r=(s=this.o).onFocus)==null||r.call(s,e),this.invalidate()}raise(e){e.body.renderOrder=e.bar.renderOrder=++this.raiseCounter,e.grip&&(e.grip.renderOrder=e.body.renderOrder+.5)}getLayout(){const e={};for(const[t,n]of this.panels)e[t]={x:n.group.position.x,y:n.group.position.y,z:n.group.position.z,rotY:n.group.rotation.y,visible:n.visible,minimized:n.minimized,...n.resizable?{size:{w:n.content.width,h:n.content.height}}:{}};return e}applyLayout(e){for(const[t,n]of Object.entries(e)){const s=this.panels.get(t);s&&(s.group.position.set(n.x??s.group.position.x,n.y??s.group.position.y,n.z??s.group.position.z),n.rotY!==void 0&&(s.group.rotation.y=n.rotY),n.visible!==void 0&&this.setPanelVisible(t,n.visible),n.minimized!==void 0&&this.setPanelMinimized(t,n.minimized),n.size&&s.resize(n.size.w,n.size.h))}this.invalidate()}invalidate(){this.disposed||this.raf||this.rendering||(this.raf=requestAnimationFrame(()=>{this.raf=0,this.frame()}))}frame(){var e;if(!this.disposed){this.rendering=!0;for(const t of this.panels.values())t.paintIfDirty();(e=this.controls)==null||e.update(),this.renderer.render(this.scene,this.camera),this.rendering=!1}}resize(){const e=this.o.container.clientWidth,t=this.o.container.clientHeight;!e||!t||(this.renderer.setSize(e,t,!1),this.camera.aspect=e/t,this.camera.updateProjectionMatrix(),this.invalidate())}setRay(e,t){const n=this.canvas.getBoundingClientRect();this.ndc.set((e-n.left)/n.width*2-1,-((t-n.top)/n.height)*2+1),this.ray.setFromCamera(this.ndc,this.camera)}contentAt(e,t,n){this.setRay(t,n);const s=this.ray.intersectObject(e.body)[0];return s!=null&&s.uv?e.content.surface.contentPoint(s.uv.x,s.uv.y):null}hitScaleAt(e,t,n){const s=this.contentAt(e,t-4,n),r=this.contentAt(e,t+4,n);return!s||!r?1:Math.max(1,Math.abs(r.x-s.x)/8)}edgeAt(e,t,n,s){if(!e.resizable||e.minimized)return null;const r=this.touchPointer,a=r?Og:Fg,o=r?Bg:zg,l=e.content.width,c=e.content.height,h=-vt,u=n<o,p=n>l-o,m=s<h+o,y=s>c-o,_=n<a,g=n>l-a,f=s<h+a,M=s>c-a;return m&&u?"nw":m&&p?"ne":y&&u?"sw":y&&p?"se":f?"n":M?"s":_?"w":g?"e":null}pick(e,t){this.setRay(e,t);const n=[];for(const y of this.panels.values())y.visible&&(y.minimized||n.push(y.body),n.push(y.bar));const s=this.ray.intersectObjects(n,!1);if(!s.length)return null;const r=s[0].distance;let a=s[0];for(const y of s)y.distance-r<.001&&y.object.renderOrder>a.object.renderOrder&&(a=y);const o=a.object.userData.panel,l=a.object===o.bar?"bar":"body",c=l==="body"&&a.uv?o.content.surface.contentPoint(a.uv.x,a.uv.y):null,h=l==="bar"&&a.uv?o.controlAt(a.uv.x*o.content.width,(1-a.uv.y)*vt):null,u=l==="bar"&&a.uv&&!h?o.actionAt(a.uv.x*o.content.width,(1-a.uv.y)*vt):null,p=l==="body"&&o.resizable&&!o.minimized&&!!a.uv&&a.uv.x*o.content.width>o.content.width-ci&&(1-a.uv.y)*o.content.height>o.content.height-ci,m=a.uv?this.edgeAt(o,l,a.uv.x*o.content.width,l==="bar"?(1-a.uv.y)*vt-vt:(1-a.uv.y)*o.content.height):null;return{panel:o,part:l,content:c,control:m?null:h,action:m?null:u,handle:p,edge:m,uv:a.uv?{x:a.uv.x,y:a.uv.y}:null}}clientPointForContent(e,t,n){const s=this.panels.get(e);if(!s)return null;const r=s.content.surface,a=s.content.width,o=s.content.height;let l=t/a,c=1-n/o;const h=(y,_)=>r.contentPoint(y,_);for(let y=0;y<12;y++){const _=h(l,c);if(!_){l=.5+(l-.5)*.8,c=.5+(c-.5)*.8;continue}const g=_.x-t,f=_.y-n;if(Math.hypot(g,f)<.05)break;const M=1e-4,A=h(l+M,c),b=h(l,c+M);if(!A||!b)break;const O=(A.x-_.x)/M,R=(b.x-_.x)/M,T=(A.y-_.y)/M,C=(b.y-_.y)/M,S=O*C-R*T;if(Math.abs(S)<1e-9)break;l-=(C*g-R*f)/S,c-=(-T*g+O*f)/S}const u=h(l,c);if(!u||Math.hypot(u.x-t,u.y-n)>1.5)return null;s.group.updateWorldMatrix(!0,!0);const p=s.body.localToWorld(new D((l-.5)*(a/this.pxPerUnit),(c-.5)*(o/this.pxPerUnit),0));p.project(this.camera);const m=this.canvas.getBoundingClientRect();return{x:m.left+(p.x+1)/2*m.width,y:m.top+(1-p.y)/2*m.height}}clientPointForHandle(e){const t=this.panels.get(e);if(!t||!t.resizable)return null;t.group.updateWorldMatrix(!0,!0);const n=this.pxPerUnit,s=t.body.localToWorld(new D((t.content.width/2-ci/2)/n,-(t.content.height/2-ci/2)/n,0)).project(this.camera),r=this.canvas.getBoundingClientRect();return{x:r.left+(s.x+1)/2*r.width,y:r.top+(1-s.y)/2*r.height}}clientPointForAction(e,t){const n=this.panels.get(e),s=n==null?void 0:n.actionRects().find(l=>l.id===t);if(!n||!s)return null;n.group.updateWorldMatrix(!0,!0);const r=this.pxPerUnit,a=n.bar.localToWorld(new D((s.x+s.w/2-n.content.width/2)/r,-(s.y+s.h/2-vt/2)/r,0)).project(this.camera),o=this.canvas.getBoundingClientRect();return{x:o.left+(a.x+1)/2*o.width,y:o.top+(1-a.y)/2*o.height}}clientPointForControl(e,t){const n=this.panels.get(e),s=n==null?void 0:n.controlRect(t);if(!n||!s)return null;n.group.updateWorldMatrix(!0,!0);const r=this.pxPerUnit,a=new D((s.x+s.w/2-n.content.width/2)/r,0,0);a.y=(vt/2-(s.y+s.h/2))/r;const o=n.bar.localToWorld(a).project(this.camera),l=this.canvas.getBoundingClientRect();return{x:l.left+(o.x+1)/2*l.width,y:l.top+(1-o.y)/2*l.height}}clientPointForBar(e){const t=this.panels.get(e);if(!t)return null;t.group.updateWorldMatrix(!0,!0);const n=t.bar.getWorldPosition(new D).project(this.camera),s=this.canvas.getBoundingClientRect();return{x:s.left+(n.x+1)/2*s.width,y:s.top+(1-n.y)/2*s.height}}send(e,t,n,s={}){var o,l;const r=this.contentAt(e,n.clientX,n.clientY),a={kind:t,x:r?r.x:-1,y:r?r.y:-1,hitScale:r?this.hitScaleAt(e,n.clientX,n.clientY):1,clientX:n.clientX,clientY:n.clientY,deltaX:s.deltaX??0,deltaY:s.deltaY??0,detail:t==="click"?n.detail??0:0,shiftKey:!!n.shiftKey};return((l=(o=e.content).pointer)==null?void 0:l.call(o,a))??null}setCursor(e){e!==this.lastCursor&&(this.lastCursor=e,this.o.onCursor?this.o.onCursor(e):this.canvas.style.cursor=e)}setHover(e,t){this.hovered&&this.hovered!==e&&this.send(this.hovered,"leave",t??{clientX:-1,clientY:-1}),this.hovered=e,e||(this.setCursor(""),this.setLens(null))}accepts(e){return!this.passThrough||!this.o.shouldHandle||this.o.shouldHandle(e.target)}onPointerDown(e){var n;if(e.button!==0||!this.accepts(e))return;if(this.touchPointer=e.pointerType==="touch",(n=this.menu)!=null&&n.isOpen){const s=this.pickMenu(e.clientX,e.clientY);if(s){e.preventDefault(),e.stopPropagation(),this.suppressClick=!0,this.menuAct(s);return}this.menu.close(),this.invalidate()}this.passThrough||this.canvas.focus({preventScroll:!0});const t=this.pick(e.clientX,e.clientY);if(!t){this.passThrough&&this.setFocus(null);return}this.passThrough&&(e.stopPropagation(),this.swallowClick=!0),this.controls&&(this.controls.enabled=!1),this.setFocus(t.panel.id),this.suppressClick=!1,t.edge?(this.startResize(t.panel,t.edge),this.setCursor(Dl[t.edge])):t.part==="bar"&&(t.control||t.action)?(this.pressedControl={panel:t.panel,control:t.control,action:t.action},this.setCursor("pointer")):t.part==="bar"?t.panel.movable&&(this.startDrag(t.panel),this.setCursor("grabbing")):(this.pressed=t.panel,this.send(t.panel,"down",e))}onPointerMove(e){var s;if(this.resizing){this.resizeTo(e);return}if(this.dragging){this.dragTo(e);return}if(this.pressed){this.send(this.pressed,"drag",e);return}if(this.pressedControl)return;if(!this.accepts(e)){this.setHover(null,e),this.setHoverBar(null,null),this.setHoverGrip(null);return}if((s=this.menu)!=null&&s.isOpen){const r=this.pickMenu(e.clientX,e.clientY);if(this.menu.setHover(r),r){this.setHover(null,e),this.setHoverBar(null,null),this.setHoverGrip(null),this.setLens(null),this.setCursor("pointer");return}}this.touchPointer=e.pointerType==="touch";const t=this.pick(e.clientX,e.clientY);if(this.setLens(t&&t.part==="body"&&!t.edge?t:null),this.setHoverGrip(t!=null&&t.handle?t.panel:null),this.setHover(t&&t.part==="body"&&!t.edge?t.panel:null,e),this.setHoverBar(t&&t.part==="bar"?t.panel:null,(t==null?void 0:t.control)??null,(t==null?void 0:t.action)??null),!t){this.setCursor("");return}if(t.edge){this.setCursor(Dl[t.edge]);return}if(t.part==="bar"){this.setCursor(t.control||t.action?"pointer":"grab");return}const n=this.send(t.panel,"move",e);n&&this.setCursor(n)}setHoverBar(e,t,n=null){this.hoverBar&&this.hoverBar!==e&&this.hoverBar.setHoverControl(null,null),this.hoverBar=e,e==null||e.setHoverControl(t,n)}setHoverGrip(e){this.hoverGrip&&this.hoverGrip!==e&&this.hoverGrip.setHoverGrip(!1),this.hoverGrip=e,e==null||e.setHoverGrip(!0)}onPointerUp(e){var t,n,s,r;if(this.pressedControl=null,this.resizing){const a=this.resizing;if(this.resizing=null,a.moved){this.suppressClick=!0;const o=a.panel.group.position;(n=(t=this.o).onPanelResized)==null||n.call(t,a.panel.id,{w:a.panel.content.width,h:a.panel.content.height},{x:o.x,y:o.y,z:o.z})}this.setCursor("")}if(this.dragging){this.dragging.moved&&(this.suppressClick=!0);const a=this.dragging.panel;this.dragging=null,this.setCursor(""),(r=(s=this.o).onPanelMoved)==null||r.call(s,a.id,{x:a.group.position.x,y:a.group.position.y,z:a.group.position.z})}this.pressed&&(this.send(this.pressed,"up",e),this.pressed=null),this.controls&&(this.controls.enabled=!0)}onClick(e){var n,s,r,a,o,l;if(!this.accepts(e))return;if(this.passThrough&&this.swallowClick&&(this.swallowClick=!1,e.stopPropagation()),this.suppressClick){this.suppressClick=!1;return}const t=this.pick(e.clientX,e.clientY);t&&this.passThrough&&e.stopPropagation(),t&&t.part==="body"&&this.send(t.panel,"click",e),t&&t.part==="bar"&&(t.control?(s=(n=this.o).onPanelControl)==null||s.call(n,t.panel.id,t.control):t.action?(a=(r=this.o).onPanelAction)==null||a.call(r,t.panel.id,t.action):e.detail>=2&&((l=(o=this.o).onPanelActivate)==null||l.call(o,t.panel.id)))}onWheel(e){if(!this.accepts(e))return;const t=this.pick(e.clientX,e.clientY);!t||t.part!=="body"||(e.preventDefault(),e.stopImmediatePropagation(),this.send(t.panel,"wheel",e,{deltaX:e.deltaX,deltaY:e.deltaY}))}onKey(e){if(this.passThrough){const n=e.target;if(n&&(n.isContentEditable||/^(INPUT|TEXTAREA|SELECT)$/.test(n.tagName)))return}if(this.menu){if(e.key==="Escape"&&this.menu.isOpen){this.menu.close(),this.invalidate();return}if(e.metaKey&&e.shiftKey&&/^[=+\-_]$/.test(e.key)){const n=this.menu.panel??this.hovered;if(n){e.preventDefault(),this.stepBend(n,e.key==="="||e.key==="+"?Pi:-Pi);return}}}const t=this.focusedId?this.panels.get(this.focusedId):null;t!=null&&t.content.key&&(t.content.key(e),t.invalidate())}onContextMenu(e){if(!this.menu)return;if(!this.accepts(e)){this.menu.close(),this.invalidate();return}if(this.dragging||this.resizing)return;const t=this.pick(e.clientX,e.clientY);if(!t){this.openSceneMenu(e);return}e.preventDefault(),e.stopPropagation(),this.setFocus(t.panel.id);const n=t.panel.content.width,s=t.panel.content.height,r=t.part==="body"&&t.uv||t.uv?t.uv.x*n:0,a=t.part==="body"&&t.uv?(1-t.uv.y)*s:0;this.menu.open(t.panel,r,a,t.panel.display),this.invalidate()}openDisplayMenu(e,t=8,n=8){const s=this.panels.get(e);!this.menu||!s||(this.menu.open(s,t,n,s.display),this.invalidate())}setMenuColors(e){var t;(t=this.menu)==null||t.setColors(e),this.invalidate()}setBarColors(e){this.barColors={...this.barColors,...e};for(const t of this.panels.values())t.invalidateBar();this.invalidate()}setBarStyle(e){if(this.barStyle!==e){this.barStyle=e;for(const t of this.panels.values())t.invalidateBar();this.invalidate()}}closeDisplayMenu(){var e;(e=this.menu)!=null&&e.isOpen&&(this.menu.close(),this.invalidate())}get displayMenuPanel(){var e;return((e=this.menu)==null?void 0:e.panel)??null}pickMenu(e,t){var s;if(!((s=this.menu)!=null&&s.isOpen))return null;this.setRay(e,t);const n=this.ray.intersectObject(this.menu.mesh,!1)[0];return n!=null&&n.uv?this.menu.rowAtUV(n.uv.x,n.uv.y):null}clientPointForMenuRow(e){var a;if(!((a=this.menu)!=null&&a.isOpen))return null;const{x:t,y:n}=this.menu.rowCentre(e);this.menu.mesh.updateWorldMatrix(!0,!1);const s=this.menu.mesh.localToWorld(new D((t-pr.width/2)/this.pxPerUnit,(this.menu.height/2-n)/this.pxPerUnit,0)).project(this.camera),r=this.canvas.getBoundingClientRect();return{x:r.left+(s.x+1)/2*r.width,y:r.top+(1-s.y)/2*r.height}}openSceneMenu(e){const t=this.menu;if(typeof this.o.displayMenu=="object"&&this.o.displayMenu.scene===!1){t.isOpen&&(t.close(),this.invalidate());return}const n=[...this.panels.values()].filter(a=>a.visible);if(!n.length){t.isOpen&&(t.close(),this.invalidate());return}this.setRay(e.clientX,e.clientY);const s=n.reduce((a,o)=>a+o.group.position.z,0)/n.length,r=new D;if(!this.ray.ray.intersectPlane(new tn(new D(0,0,1),-s),r)){t.isOpen&&(t.close(),this.invalidate());return}e.preventDefault(),e.stopPropagation(),this.setFocus(null),t.openAll(this.scene,r,this.allDisplay(),()=>this.invalidate()),this.invalidate()}allDisplay(){const e=[...this.panels.values()].filter(t=>t.visible);return{scanlines:e.every(t=>t.display.scanlines),glow:e.every(t=>t.display.glow),magnify:e.every(t=>t.display.magnify),curvature:Math.round(e.reduce((t,n)=>t+n.display.curvature,0)/Math.max(1,e.length))}}menuAct(e){var r,a,o,l;if(e==="cols-all"||e.startsWith("col:")){const c=(a=(r=this.menu)==null?void 0:r.panel)==null?void 0:a.content.columns;if(!c)return;e==="cols-all"?c.restoreAll():c.restore(e.slice(4)),this.menu.refreshColumns(),this.invalidate();return}if((o=this.menu)!=null&&o.all){const c=[...this.panels.values()].filter(u=>u.visible),h=this.allDisplay();for(const u of c)if(e==="curve-"||e==="curve+")this.stepBend(u,e==="curve+"?Pi:-Pi);else{const p=e;this.applyDisplay(u,{[p]:!h[p]})}this.menu.update(this.allDisplay());return}const t=(l=this.menu)==null?void 0:l.panel;if(!t)return;const n=t.display;if(e==="curve-"||e==="curve+"){this.stepBend(t,e==="curve+"?Pi:-Pi);return}const s=e;this.applyDisplay(t,{[s]:!n[s]})}stepBend(e,t){this.applyDisplay(e,{curvature:Math.max(Ug,Math.min(Ig,e.display.curvature+t))})}applyDisplay(e,t){var n,s,r;e.setDisplay(t),((n=this.menu)==null?void 0:n.panel)===e&&this.menu.update(e.display),(r=(s=this.o).onPanelDisplay)==null||r.call(s,e.id,e.display),this.invalidate()}setLens(e){const t=e&&e.uv&&e.panel.display.magnify?e.panel:null;this.lensPanel&&this.lensPanel!==t&&(this.lensPanel.content.surface.setLens(null),this.lensPanel.invalidate()),this.lensPanel=t,t&&e.uv&&(t.content.surface.setLens({x:e.uv.x,y:e.uv.y}),t.invalidate())}startResize(e,t){var m;(m=this.menu)==null||m.close(),e.group.updateWorldMatrix(!0,!0);const n=e.group.getWorldQuaternion(new mn),s=new D(1,0,0).applyQuaternion(n),r=new D(0,1,0).applyQuaternion(n),a=new D(0,0,1).applyQuaternion(n),o=this.pxPerUnit,l=e.body.localToWorld(new D(-e.content.width/o/2,e.content.height/o/2,0)),c=new tn().setFromNormalAndCoplanarPoint(a,l),h=new D;let u=0,p=0;if(this.ray.ray.intersectPlane(c,h)){const y=h.sub(l);u=y.dot(s)*o,p=-y.dot(r)*o}this.resizing={panel:e,edge:t,tl:l,right:s,up:r,plane:c,w0:e.content.width,h0:e.content.height,u0:u,v0:p,moved:!1}}resizeTo(e){const t=this.resizing;this.setRay(e.clientX,e.clientY);const n=new D;if(!this.ray.ray.intersectPlane(t.plane,n))return;const s=this.pxPerUnit,r=n.sub(t.tl),a=r.dot(t.right)*s-t.u0,o=-r.dot(t.up)*s-t.v0,l=t.panel,c=b=>Math.round(Math.min(l.maxSize.w,Math.max(l.minSize.w,b))),h=b=>Math.round(Math.min(l.maxSize.h,Math.max(l.minSize.h,b))),u=t.edge.includes("w"),p=t.edge.includes("e"),m=t.edge.includes("n"),y=t.edge.includes("s"),_=u?c(t.w0-a):p?c(t.w0+a):t.w0,g=m?h(t.h0-o):y?h(t.h0+o):t.h0;if(_===l.content.width&&g===l.content.height)return;const f=u?t.w0-_:0,M=m?t.h0-g:0,A=t.tl.clone().addScaledVector(t.right,f/s).addScaledVector(t.up,-M/s);l.group.position.copy(A).addScaledVector(t.right,_/s/2).addScaledVector(t.up,-g/s/2),l.resize(_,g),t.moved=!0}startDrag(e){var a;(a=this.menu)==null||a.close(),e.group.updateWorldMatrix(!0,!0);const t=new D(0,0,1).applyQuaternion(e.group.quaternion),n=new tn().setFromNormalAndCoplanarPoint(t,e.group.position),s=new D,r=new D;this.ray.ray.intersectPlane(n,s)&&r.copy(e.group.position).sub(s),this.dragging={panel:e,plane:n,offset:r,moved:!1}}dragTo(e){const t=this.dragging;this.setRay(e.clientX,e.clientY);const n=new D;this.ray.ray.intersectPlane(t.plane,n)&&(t.panel.group.position.copy(n.add(t.offset)),t.moved=!0,this.invalidate())}dispose(){var e,t,n;this.disposed=!0,(e=this.cancelFly)==null||e.call(this),cancelAnimationFrame(this.raf),this.resizeObserver.disconnect();for(const s of this.disposers)s();for(const s of[...this.panels.values()])this.removePanel(s.id);(t=this.menu)==null||t.dispose(),(n=this.controls)==null||n.dispose();try{this.renderer.forceContextLoss()}catch{}this.renderer.dispose(),this.canvas.remove()}}const Di=1600,qg=24,jg=14,Nl=3,ta=-60,Tc=-1.7,Yg=2.6,Ac=459791;function $g(i,e={}){const t=!!e.reduceMotion,n=new li;n.name="tilewise-backdrop",i.add(n),i.fog=new oo(Ac,8,55);const s=new Float32Array(Di*3),r=new Float32Array(Di*3),a=new Float32Array(Di*6),o=[new Fe("#ffffff"),new Fe("#ff9ee6"),new Fe("#ffd7a0"),new Fe("#9fe8ff")],l=(R,T)=>{s[R*3]=(Math.random()*2-1)*qg,s[R*3+1]=(Math.random()*2-1)*jg,s[R*3+2]=T?ta+Math.random()*(Nl-ta):ta};for(let R=0;R<Di;R++){l(R,!0);const T=o[Math.floor(Math.random()*o.length)],C=.45+Math.random()*.55;r[R*3]=T.r*C,r[R*3+1]=T.g*C,r[R*3+2]=T.b*C}const c=new jt;c.setAttribute("position",new Ht(s,3)),c.setAttribute("color",new Ht(r,3));const h=(()=>{const R=document.createElement("canvas");R.width=R.height=64;const T=R.getContext("2d"),C=T.createRadialGradient(32,32,0,32,32,32);return C.addColorStop(0,"rgba(255,255,255,1)"),C.addColorStop(.3,"rgba(255,255,255,0.9)"),C.addColorStop(.6,"rgba(255,255,255,0.25)"),C.addColorStop(1,"rgba(255,255,255,0)"),T.fillStyle=C,T.fillRect(0,0,64,64),new Cn(R)})(),u=new mg(c,new Sc({size:.16,map:h,vertexColors:!0,transparent:!0,depthWrite:!1,blending:fs,sizeAttenuation:!0,fog:!1}));u.frustumCulled=!1,n.add(u);const p=new jt;p.setAttribute("position",new Ht(a,3));const m=new wc(p,new lo({color:16762096,transparent:!0,opacity:0,depthWrite:!1,blending:fs,fog:!1}));m.frustumCulled=!1,m.visible=!1,n.add(m);const y=(R,T,C,S)=>{const d=new yg(120,120,C,S),w=d.material;return w.transparent=!0,w.opacity=T,w.depthWrite=!1,d.position.set(0,R,-40),n.add(d),d},_=y(Tc,.7,16735435,14036639),g=y(Yg,.3,10124287,5980112);let f=0,M=0,A=0,b=0;const O=t?.12:1.1;return{update(R){A+=(b-A)*(1-Math.exp(-R*3)),M*=Math.exp(-R*2.5);const C=(O+M*7+A*38)*R;for(let d=0;d<Di;d++)s[d*3+2]+=C,s[d*3+2]>Nl&&l(d,!1);c.attributes.position.needsUpdate=!0;const S=A>.03;if(m.visible=S,S){const d=.1+A*3.2;for(let w=0;w<Di;w++){const I=s[w*3],P=s[w*3+1],N=s[w*3+2];a[w*6]=I,a[w*6+1]=P,a[w*6+2]=N,a[w*6+3]=I,a[w*6+4]=P,a[w*6+5]=N-d}p.attributes.position.needsUpdate=!0,m.material.opacity=Math.min(.9,A)}f=(f+C)%1,_.position.z=-40+f,g.position.z=-40+f},pulse(R=1){t||(M=Math.min(3,M+R))},warp(R){b=R&&!t?1:0},get warping(){return b>0},dispose(){i.remove(n),c.dispose(),p.dispose(),h.dispose(),i.fog=null}}}function Fl(i){return i/45*.55}const Kg=500,Rc=Kg/2,$a=1.6,Zg=`
  uniform vec2  uMouseUV;    // mouse position in UV space; (-999,-999) = lens off
  uniform float uLensR;      // lens radius in aspect-corrected units (0 = disabled)
  uniform float uLensZoom;   // lens magnification factor (~1.6)
  uniform vec3  uLensTint;   // ring tint (phosphor accent)
  uniform float uAspect;     // canvas W / H — needed to draw a circular lens
`,Jg=`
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
`,Qg=`
    // Lens ring — visually masks the magnification seam at the rim.
    if (uLensR > 0.0) {
      vec2  rd       = (vUv - uMouseUV) * vec2(uAspect, 1.0);
      float ringDist = abs(length(rd) - uLensR);
      float ring     = 1.0 - smoothstep(0.002, 0.012, ringDist);
      color.rgb     += uLensTint * ring * 0.32;
    }
`;function ey(){return{uMouseUV:{value:new Ie(-999,-999)},uLensR:{value:0},uLensZoom:{value:$a},uLensTint:{value:new Fe(7268263)},uAspect:{value:1}}}const hs={x:-999,y:-999};function ty(i,e,t,n,s){const r=e&&t.x!==-999;i.uniforms.uMouseUV.value.set(t.x,t.y),i.uniforms.uLensR.value=r&&s>0?Rc/s:0,i.uniforms.uAspect.value=s>0?n/s:1}const ny=`
  varying vec2 vUv;
  void main() {
    vUv         = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`,iy=`
  varying vec2 vUv;
  void main() {
    vUv         = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,sy=`
  uniform sampler2D uTex;
  uniform float     uStrength;
  uniform float     uScanlines;
  uniform float     uVignette;
  ${Zg}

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

  ${Jg}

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
    ${Qg}
    gl_FragColor = color;
  }
`;function ry(i,e,t){const n=i-.5,s=e-.5,r=Math.abs(t),a=(n*n+s*s)*r,o=(1+a)*a*Math.sign(t);let l=n+n*o,c=s+s*o;if(t<0){const h=.5*r,u=.5*(1+h)*h;l/=1-2*u,c/=1-2*u}return{x:.5+l,y:.5+c}}function ay(i,e,t,n,s,r){if(!n||t.x===hs.x||r<=0)return{x:i,y:e};const a=s/r,o=Rc/r,l=(i-t.x)*a,c=e-t.y,h=Math.hypot(l,c);if(h>=o)return{x:i,y:e};const u=h/o,p=Math.min(Math.max((u-.88)/(1-.88),0),1),m=p*p*(3-2*p),y=$a+(1-$a)*m;return{x:t.x+l/y/a,y:t.y+c/y}}class oy{constructor(e){J(this,"canvas");J(this,"material");J(this,"mode");J(this,"dpr",1);J(this,"logicalW",0);J(this,"logicalH",0);J(this,"screenW",0);J(this,"screenH",0);J(this,"texture");J(this,"painter");J(this,"maxDpr");J(this,"look",{curvature:0,scanlines:!0,vignette:!0,magnify:!1});J(this,"mouse",{x:hs.x,y:hs.y});J(this,"anisotropy",1);this.painter=e.paint,this.mode=e.mode??"screen",this.maxDpr=e.maxDpr??2,this.canvas=document.createElement("canvas"),this.texture=this.makeTexture(),this.material=new Ln({uniforms:{uTex:{value:this.texture},uStrength:{value:0},uScanlines:{value:1},uVignette:{value:1},...ey()},vertexShader:this.mode==="world"?iy:ny,fragmentShader:sy,transparent:!0,side:this.mode==="world"?pn:Pn})}setAnisotropy(e){this.anisotropy=Math.max(1,e),this.texture.anisotropy=this.anisotropy,this.texture.needsUpdate=!0}makeTexture(){const e=new Cn(this.canvas);return e.magFilter=qt,this.mode==="world"?(e.generateMipmaps=!0,e.minFilter=Vn,e.anisotropy=this.anisotropy):e.minFilter=qt,e}resize(e,t,n=window.devicePixelRatio||1){if(!e||!t)return!1;const s=Math.min(n,this.maxDpr),r=Math.round(e*s),a=Math.round(t*s);return this.canvas.width===r&&this.canvas.height===a&&this.dpr===s?!1:(this.dpr=s,this.logicalW=e,this.logicalH=t,this.canvas.width=r,this.canvas.height=a,this.texture.dispose(),this.texture=this.makeTexture(),this.material.uniforms.uTex.value=this.texture,!0)}setLook(e){this.look={...this.look,...e}}setScreenSize(e,t){this.screenW=e,this.screenH=t}setLens(e){this.mouse.x=e?e.x:hs.x,this.mouse.y=e?e.y:hs.y}syncUniforms(){const e=this.material.uniforms;e.uStrength.value=Fl(this.look.curvature),e.uScanlines.value=this.look.scanlines?1:0,e.uVignette.value=this.look.vignette?1:0,ty(this.material,this.look.magnify,this.mouse,this.screenW||this.logicalW||this.canvas.width,this.screenH||this.logicalH||this.canvas.height)}paint(e){this.canvas.width&&(this.painter(this.canvas,{dpr:this.dpr,glow:e}),this.texture.needsUpdate=!0)}paintOnly(e){this.canvas.width&&this.painter(this.canvas,{dpr:this.dpr,glow:e})}contentPoint(e,t){const n=ay(e,t,this.mouse,this.look.magnify,this.screenW||this.logicalW,this.screenH||this.logicalH),s=ry(n.x,n.y,Fl(this.look.curvature));return s.x<0||s.x>1||s.y<0||s.y>1?null:{x:s.x*this.logicalW,y:(1-s.y)*this.logicalH}}dispose(){this.texture.dispose(),this.material.dispose()}}function ly(i,e,t,n={}){return{surface:i,width:e,height:t,...n}}const cy="aahed aalii aargh abaca abaci aback abaft abaka abamp abase abash abate abbas abbes abbey abbot abeam abele abets abhor abide abler ables abmho abode abohm aboil aboma aboon abort about above abris abuse abuts abuzz abyes abysm abyss acari acerb aceta ached aches achoo acids acidy acing acini ackee acmes acmic acned acnes acock acold acorn acred acres acrid acted actin actor acute acyls adage adapt addax added adder addle adeem adept adieu adios adits adman admen admit admix adobe adobo adopt adore adorn adown adoze adult adunc adust adyta adzes aecia aedes aegis aeons aerie afars affix afire afoot afore afoul afrit after again agama agape agars agate agave agaze agene agent agers agger aggie aggro aghas agile aging agios agism agist aglee aglet agley aglow agmas agone agons agony agora agree agria agues ahead ahold ahull aided aider aides ailed aimed aimer aioli aired airer airns airth airts aisle aitch aiver ajiva ajuga akees akela akene alack alamo aland alane alang alans alant alarm alary alate albas album alcid alder aldol alecs alefs aleph alert alfas algae algal algas algid algin algor algum alias alibi alien alifs align alike aline alist alive aliya alkyd alkyl allay allee alley allod allot allow alloy allyl almah almas almeh almes almud almug aloes aloft aloha aloin alone along aloof aloud alpha altar alter altho altos alula alums alway amahs amain amass amaze amber ambit amble ambos ambry ameba ameer amend amens ament amias amice amici amide amido amids amies amiga amigo amine amino amins amirs amiss amity ammos amnia amnic amoks amole among amort amour ample amply ampul amuck amuse amyls ancon anear anele anent angas angel anger angle angry angst anile anils anima anime animi anion anise ankhs ankle ankus anlas annal annas annex annoy annul anoas anode anole anomy ansae antae antas anted antes antic antis antra antre antsy anvil aorta apace apart apeak apeek apers apery aphid aphis apian aping apish apnea apods aport appal appel apple apply apres apron apses apsis apter aptly aquae aquas araks arbor arced arcus ardeb ardor areae areal areas areca areic arena arete argal argil argle argol argon argot argue argus arhat arias ariel arils arise arles armed armer armet armor aroid aroma arose arpen arras array arris arrow arses arsis arson artal artel artsy arums arval arvos aryls asana ascot ascus asdic ashed ashen ashes aside asked asker askew askoi askos aspen asper aspic aspis assai assay asses asset aster astir asyla ataps ataxy atilt atlas atman atmas atoll atoms atomy atone atony atopy atria atrip attar attic audad audio audit auger aught augur aulic aunts aunty aurae aural aurar auras aurei aures auric auris aurum autos auxin avail avant avast avens avers avert avgas avian avion aviso avoid avows await awake award aware awash awful awing awned awoke awols axels axial axile axils axing axiom axion axite axled axles axman axmen axone axons ayahs ayins azans azide azido azine azlon azoic azole azons azote azoth azure baaed baals babas babel babes babka baboo babul babus bacca backs bacon baddy badge badly baffs baffy bagel baggy bahts bails bairn baith baits baiza baize baked baker bakes balas balds baldy baled baler bales balks balky balls bally balms balmy balsa banal banco bands bandy baned banes bangs banjo banks banns banty barbe barbs barde bards bared barer bares barfs barge baric barks barky barms barmy barns barny baron barre barye basal based baser bases basic basil basin basis basks bassi basso bassy baste basts batch bated bates bathe baths batik baton batts battu batty bauds baulk bawds bawdy bawls bawty bayed bayou bazar bazoo beach beads beady beaks beaky beams beamy beano beans beard bears beast beats beaus beaut beaux bebop becap becks bedel bedew bedim beech beefs beefy beeps beers beery beets befit befog began begat beget begin begot begum begun beige beigy being belay belch belga belie belle bells belly below belts bemas bemix bench bends bendy benes benne benni benny bents beret bergs berme berms berry berth beryl beset besom besot bests betas betel beths beton betta bevel bevor bewig bezel bezil bhang bhoot bhuts biali bialy bibbs bible bices biddy bided bider bides bidet bield biers biffs biffy bifid bight bigly bigot bijou biked biker bikes bikie bilbo biles bilge bilgy bilks bills billy bimah bimas bimbo binal bindi binds bines binge bingo binit bints biome biont biota biped bipod birch birds birks birle birls birrs birse birth bises bisks bison bitch biter bites bitsy bitts bitty bizes blabs black blade blahs blain blame blams bland blank blare blase blast blate blats blawn blaws blaze bleak blear bleat blebs bleed bleep blend blent bless blest blets blimp blimy blind blini blink blips bliss blite blitz bloat blobs block blocs bloke blond blood bloom bloop blots blown blows blowy blubs blued bluer blues bluet bluey bluff blume blunt blurb blurs blurt blush blype board boars boart boast boats bobby bocce bocci boche bocks boded bodes boffo boffs bogan bogey boggy bogie bogle bogus bohea boils boing boite bolar bolas bolds boles bolls bolos bolts bolus bombe bombs bonds boned boner bones boney bongo bongs bonks bonne bonny bonus bonze boobs booby booed boogy books booms boomy boons boors boost booth boots booty booze boozy boral boras borax bored borer bores boric borne boron borts borty bortz bosks bosky bosom boson bossy bosun botas botch botel bothy botts bough boule bound bourg bourn bouse bousy bouts bovid bowed bowel bower bowls bowse boxed boxer boxes boyar boyla boyos bozos brace brach bract brads braes brags braid brail brain brake braky brand brank brans brant brash brass brats brava brave bravi bravo brawl brawn braws braxy brays braza braze bread break bream brede breed brees brens brent breve brews briar bribe brick bride brief brier bries brigs brill brims brine bring brink brins briny brios brisk brits britt broad brock broil broke brome bromo bronc brood brook broom broos brose brosy broth brown brows brugh bruin bruit brume brunt brush brusk brute bubal bubby bucko bucks buddy budge buffi buffo buffs buffy buggy bugle buhls buhrs build built bulbs bulge bulgy bulks bulky bulla bulls bully bumfs bumph bumps bumpy bunch bunco bunds bundt bungs bunko bunks bunns bunny bunts bunya buoys buran buras burbs burds buret burgh burgs burin burke burls burly burns burnt burps burro burrs burry bursa burse burst busby bused buses bushy busks busts busty butch buteo butle butte butts butty butut butyl buxom buyer bwana bylaw byres byrls byssi bytes byway cabal cabby caber cabin cable cabob cacao cacas cache cacti caddy cades cadet cadge cadgy cadis cadre caeca cafes caffs caged cager cages cagey cahow caids cains caird cairn cajon caked cakes cakey calfs calif calix calks calla calls calms calve calyx camas camel cameo cames campi campo camps campy canal candy caned caner canes canid canna canny canoe canon canso canst canto cants canty caped caper capes caphs capon capos caput carat carbo carbs cards cared carer cares caret carex cargo carks carle carls carns carny carob carol carom carpi carps carrs carry carse carte carts carve casas cased cases casks casky caste casts casus catch cater cates catty cauld caulk cauls cause caved caver caves cavie cavil cawed cease cebid cecal cecum cedar ceded ceder cedes cedis ceiba ceils celeb cella celli cello cells celom celts cense cento cents ceorl cepes cerci cered ceres ceria ceric ceros cesta cesti cetes chads chafe chaff chain chair chalk champ chams chang chant chaos chape chaps chapt chard chare chark charm charr chars chart chary chase chasm chats chaws chays cheap cheat check cheek cheep cheer chefs chela chemo chert chess chest cheth chevy chews chewy chiao chias chick chico chics chide chief chiel child chile chili chill chimb chime chimp china chine chink chino chins chips chirk chirm chiro chirp chirr chits chive chivy chock choir choke choky cholo chomp chook chops chord chore chose chott chows chubs chuck chufa chuff chugs chump chums chunk churl churn churr chute chyle chyme cibol cider cigar cilia cimex cinch cines cions circa cires cirri cisco cissy cists cited citer cites civet civic civie civil civvy clach clack clade clads clags claim clamp clams clang clank clans claps clapt claro clary clash clasp class clast clave clavi claws clays clean clear cleat cleek clefs cleft clepe clept clerk clews click cliff clift climb clime cline cling clink clips clipt cloak clock clods clogs clomb clomp clone clonk clons cloot clops close cloth clots cloud clour clout clove clown cloys cloze clubs cluck clued clues clump clung clunk coach coact coala coals coaly coapt coast coati coats cobbs cobby cobia coble cobra cocas cocci cocks cocky cocoa cocos codas codec coded coden coder codes codex codon coeds coffs cogon cohog cohos coifs coign coils coins coirs coked cokes colas colds coled coles colic colin colly colog colon color colts colza comae comal comas combe combo combs comer comes comet comfy comic comix comma commy compo comps compt comte conch condo coned cones coney conga conge congo conic conin conks conky conns conte conto conus cooch cooed cooee cooer cooey coofs cooks cooky cools cooly coomb coons coops coopt coots copal coped copen coper copes copra copse coral corby cords cored corer cores corgi coria corks corky corms corns cornu corny corps corse cosec coses coset cosey cosie costa costs cotan coted cotes cotta couch coude cough could count coupe coups court couth coved coven cover coves covet covey covin cowed cower cowls cowry coxae coxal coxed coxes coyed coyer coyly coypu cozen cozes cozey cozie craal crabs crack craft crags crake cramp crams crane crank crape craps crash crass crate crave crawl craws craze crazy creak cream credo creed creek creel creep creme crepe crept crepy cress crest crews cribs crick cried crier cries crime crimp cripe crisp croak croci crock crocs croft crone crony crook croon crops crore cross croup crowd crown crows croze cruck crude cruds cruel cruet crumb crump cruor crura cruse crush crust crwth crypt cubby cubeb cubed cuber cubes cubic cubit cuddy cuffs cuifs cuing cuish cukes culch culet culex culls cully culms culpa culti cults cumin cunts cupel cupid cuppa cuppy curbs curch curds curdy cured curer cures curet curfs curia curie curio curls curly curns currs curry curse curst curve curvy cusec cushy cusks cusps cusso cutch cuter cutes cutey cutie cutin cutis cutty cutup cyano cyans cycad cycas cycle cyclo cyder cylix cymae cymar cymas cymes cymol cynic cysts cyton czars daces dacha dadas daddy dados daffs daffy dagga dagos dahls daily dairy daisy dales dally daman damar dames damns damps dance dandy dangs danio darbs dared darer dares daric darks darky darns darts dashi dashy dated dater dates datos datto datum daube daubs dauby daunt dauts daven davit dawed dawen dawks dawns dawts dazed dazes deads deair deals dealt deans dears deary deash death deave debar debit debts debug debut debye decaf decal decay decks decor decos decoy decry dedal deeds deedy deems deeps deers deets defat defer defis defog degas degum deice deify deign deils deism deist deity deked dekes dekko delay deled deles delfs delft delis dells delly delta delve demes demit demob demon demos demur denes denim dense dents deoxy depot depth derat deray derby derma derms derry desex desks deter detox deuce devas devel devil devon dewan dewar dewax dewed dexes dexie dhaks dhals dhobi dhole dhoti dhows dhuti dials diary diazo diced dicer dices dicey dicks dicky dicot dicta dicty didie didos didst diene diets dight digit diked diker dikes dikey dildo dills dilly dimer dimes dimly dinar dined diner dines dinge dingo dings dingy dinks dinky dints diode diols dippy dipso direr dirge dirks dirls dirts dirty disci disco discs dishy disks disme ditas ditch dites ditsy ditto ditty ditzy divan divas dived diver dives divot divvy diwan dixit dizen dizzy djinn djins doats dobby dobie dobla dobra docks dodge dodgy dodos doers doest doeth doffs doges dogey doggo doggy dogie dogma doily doing doits dojos dolce dolci doled doles dolls dolly dolma dolor dolts domal domed domes domic donas donee donga dongs donna donne donor donsy donut dooly dooms doomy doors doozy dopas doped doper dopes dopey dorks dorky dorms dormy dorps dorrs dorsa dorty dosed doser doses dotal doted doter dotes dotty doubt douce dough douma doums doura douse doven doves dowdy dowed dowel dower dowie downs downy dowry dowse doxie doyen doyly dozed dozen dozer dozes drabs draff draft drags drail drain drake drama drams drank drape drats drave drawl drawn draws drays dread dream drear dreck dreed drees dregs dreks dress drest dribs dried drier dries drift drill drily drink drips dript drive droit droll drone drool droop drops dropt dross drouk drove drown drubs drugs druid drums drunk drupe druse dryad dryer dryly duads duals ducal ducat duces duchy ducks ducky ducts duddy duded dudes duels duets duffs duits duked dukes dulia dulls dully dulse dumas dumbs dumka dumky dummy dumps dumpy dunam dunce dunch dunes dungs dungy dunks dunts duomi duomo duped duper dupes duple dural duras dured dures durns duroc duros durra durrs durst durum dusks dusky dusts dusty dutch duvet dwarf dweeb dwell dwelt dwine dyads dyers dying dyked dykes dykey dynel dynes eager eagle eagre eared earls early earns earth eased easel eases easts eaten eater eaved eaves ebbed ebbet ebons ebony eched eches echos eclat ecrus edema edged edger edges edict edify edile edits educe educt eerie egads egers egest eggar egged egger egret eider eidos eight eikon eject eking elain eland elans elate elbow elder elect elegy elemi elfin elide elint elite eloin elope elude elute elver elves embar embay embed ember embow emcee emeer emend emery emeus emirs emits emmer emmet emote empty emyde emyds enact enate ended ender endow endue enema enemy enjoy ennui enoki enols enorm enows enrol ensky ensue enter entia entry enure envoi envoy enzym eosin epact epees ephah ephas ephod ephor epics epoch epode epoxy equal equid equip erase erect ergot erica ernes erode erose erred error erses eruct erugo erupt ervil escar escot eskar esker essay esses ester estop etape ether ethic ethos ethyl etnas etude etuis etwee etyma euros evade evens event evert every evict evils evite evoke ewers exact exalt exams excel execs exert exile exine exist exits exons expat expel expos extol extra exude exult exurb eyers eying eyras eyres eyrie eyrir fable faced facer faces facet facia facts faddy faded fader fades fadge fados faena faery faggy fagin fagot fails faint fairs fairy faith faked faker fakes fakey fakir falls false famed fames fancy fanes fanga fangs fanny fanon fanos fanum faqir farad farce farci farcy fards fared farer fares farle farls farms faros farts fasts fatal fated fates fatly fatso fatty fatwa faugh fauld fault fauna fauns fauve favas faves favor favus fawns fawny faxed faxes fayed fazed fazes fears fease feast feats feaze fecal feces fecks feeds feels feeze feign feint feist felid fella fells felly felon felts femes femme femur fence fends fenny feods feoff feral feres feria ferly fermi ferns ferny ferry fesse fetal fetas fetch feted fetes fetid fetor fetus feuar feuds feued fever fewer feyer feyly fezes fiars fiats fiber fibre fices fiche fichu ficin ficus fidge fidos fiefs field fiend fiery fifed fifer fifes fifth fifty fight filar filch filed filer files filet fille fillo fills filly films filmy filos filth filum final finch finds fined finer fines finis finks finny finos fiord fique fired firer fires firms firns firry first firth fiscs fishy fists fitch fitly fiver fives fixed fixer fixes fixit fizzy fjeld fjord flabs flack flags flail flair flake flaky flame flams flamy flank flans flaps flare flash flask flats flaws flawy flaxy flays fleam fleas fleck fleer flees fleet flesh flews fleys flick flics flied flier flies fling flint flips flirt flite flits float flock flocs floes flogs flong flood floor flops flora floss flota flour flout flown flows flubs flued flues fluff fluid fluke fluky flume flump flung flunk fluor flush flute fluty fluyt flyby flyer flyte foals foams foamy focal focus foehn fogey foggy fogie fohns foils foins foist folds folia folio folks folky folly fonds fondu fonts foods fools foots footy foram foray forbs forby force fordo fords fores forge forgo forks forky forme forms forte forth forts forty forum fossa fosse fouls found fount fours fovea fowls foxed foxes foyer frags frail frame franc frank fraps frass frats fraud frays freak freed freer frees fremd frena frere fresh frets friar fried frier fries frigs frill frise frisk frith frits fritt fritz frizz frock froes frogs frond frons front frore frosh frost froth frown frows froze frugs fruit frump fryer fubsy fucks fucus fudge fuels fugal fuggy fugio fugle fugue fugus fujis fulls fully fumed fumer fumes fumet fundi funds fungi fungo funks funky funny furan furls furor furry furze furzy fused fusee fusel fuses fusil fussy fusty futon fuzed fuzee fuzes fuzil fuzzy fyces fykes fytte gabby gable gaddi gadid gadis gaffe gaffs gaged gager gages gaily gains gaits galah galas galax galea gales galls gally galop gamas gamay gamba gambe gambs gamed gamer games gamey gamic gamin gamma gammy gamps gamut ganef ganev gangs ganja ganof gaols gaped gaper gapes gappy garbs garni garth gases gasps gassy gasts gated gates gator gauds gaudy gauge gault gaums gaunt gaurs gauss gauze gauzy gavel gavot gawks gawky gawps gawsy gayal gayer gayly gazar gazed gazer gazes gears gecko gecks geeks geeky geese geest gelds gelee gelid gelts gemma gemmy gemot genes genet genic genie genii genip genoa genom genre genro gents genua genus geode geoid gerah germs germy gesso geste gests getas getup geums ghast ghats ghaut ghazi ghees ghost ghoul ghyll giant gibed giber gibes giddy gifts gigas gighe gigot gigue gilds gills gilly gilts gimel gimme gimps gimpy ginks ginny gipon gipsy girds girls girly girns giron giros girsh girth girts gismo gists given giver gives gizmo glace glade glads glady glair gland glans glare glary glass glaze glazy gleam glean gleba glebe glede gleds gleed gleek glees gleet glens gleys glial glias glide gliff glime glims glint glitz gloam gloat globe globs glogg gloms gloom glops glory gloss glost glout glove glows gloze glued gluer glues gluey glugs glume gluon gluts glyph gnarl gnarr gnars gnash gnats gnawn gnaws gnome goads goals goats goban gobos godet godly goers gofer gogos going golds golem golfs golly gombo gonad gonef goner gongs gonia gonif gonof gonzo goods goody gooey goofs goofy gooks gooky goons goony goops goopy goose goosy goral gored gores gorge gorps gorse gorsy gouge gourd gouts gouty gowan gowds gowks gowns goxes goyim graal grabs grace grade grads graft grail grain grama gramp grams grana grand grans grant grape graph grapy grasp grass grate grave gravy grays graze great grebe greed greek green grees greet grego greys gride grids grief griff grift grigs grill grime grimy grind grins griot gripe grips gript gripy grist grith grits groan groat grogs groin groom grope gross grosz grots group grout grove growl grown grows grubs gruel grues gruff grume grump grunt guaco guano guans guard guars guava gucks gudes guess guest guffs guide guids guild guile guilt guiro guise gulag gular gulch gules gulfs gulfy gulls gully gulps gulpy gumbo gumma gummy gunks gunky gunny guppy gurge gurry gursh gurus gushy gussy gusto gusts gusty gutsy gutta gutty guyed guyot gybed gybes gypsy gyral gyred gyres gyron gyros gyrus gyved gyves haafs haars habit habus hacek hacks hadal haded hades hadji hadst haems haets hafis hafiz hafts hahas haika haiks haiku hails hairs hairy hajes hajis hajji hakes hakim haled haler hales halid hallo halls halma halms halos halts halva halve hamal hames hammy hamza hance hands handy hangs hanks hanky hansa hanse hants haole hapax haply happy hards hardy hared harem hares harks harls harms harps harpy harry harsh harts hasps haste hasty hatch hated hater hates haugh haulm hauls haunt haute haven haver haves havoc hawed hawks hawse hayed hayer hazan hazed hazel hazer hazes heads heady heals heaps heard hears heart heath heats heave heavy hebes hecks heder hedge hedgy heeds heels heeze hefts hefty heigh heils heirs heist helio helix hello hells helms helos helot helps helve hemal hemes hemic hemin hemps hempy hence henna henry hents herbs herby herds heres herls herma herms herns heron heros herry hertz hests heths heuch heugh hewed hewer hexad hexed hexer hexes hexyl hicks hided hider hides highs hight hiked hiker hikes hilar hillo hills hilly hilts hilum hilus hinds hinge hinny hints hippo hippy hired hirer hires hissy hists hitch hived hives hoagy hoard hoars hoary hobby hobos hocks hocus hodad hoers hogan hoggs hoick hoise hoist hoked hokes hokey hokku hokum holds holed holes holey holks holla hollo holly holms holts homed homer homes homey homos honan honda honed honer hones honey hongs honks honky honor hooch hoods hoody hooey hoofs hooka hooks hooky hooly hoops hoots hooty hoped hoper hopes hoppy horah horal horas horde horns horny horse horst horsy hosed hosel hosen hoses hosta hosts hotch hotel hotly hound houri hours house hovel hover howdy howes howff howfs howks howls hoyas hoyle hubby hucks huffs huffy huger hulas hulks hulky hullo hulls human humic humid humor humph humps humpy humus hunch hunks hunky hunts hurds hurls hurly hurry hurst hurts husks husky hussy hutch huzza hydra hydro hyena hying hylas hymen hymns hyoid hyped hyper hypes hypha hypos hyrax hyson iambi iambs ichor icier icily icing icker icons ictic ictus ideal ideas idiom idiot idled idler idles idols idyll idyls igloo iglus ihram ikats ikons ileac ileal ileum ileus iliac iliad ilial ilium iller image imago imams imaum imbed imbue imide imido imids imine imino immix imped impel impis imply inane inapt inarm inbye incog incur incus index indie indol indow indri indue inept inert infer infix infos infra ingle ingot inion inked inker inkle inlay inlet inned inner input inset inter intis intro inure inurn invar iodic iodid iodin ionic iotas irade irate irids iring irked iroko irone irons irony isbas isled isles islet issei issue istle itchy items ither ivied ivies ivory ixias ixora ixtle izars jabot jacal jacks jacky jaded jades jager jaggs jaggy jagra jails jakes jalap jalop jambe jambs jammy janes janty japan japed japer japes jarls jatos jauks jaunt jaups javas jawan jawed jazzy jeans jebel jeeps jeers jefes jehad jehus jells jelly jemmy jenny jerid jerks jerky jerry jesse jests jetes jeton jetty jewed jewel jibbs jibed jiber jibes jiffs jiffy jihad jills jilts jimmy jimpy jingo jinks jinni jinns jisms jived jiver jives jivey jnana jocko jocks joeys johns joins joint joist joked joker jokes jokey joles jolly jolts jolty jones joram jorum jotas jotty joual jouks joule joust jowar jowed jowls jowly joyed jubas jubes judas judge judos jugal jugum juice juicy jujus juked jukes julep jumbo jumps jumpy junco junks junky junta junto jupes jupon jural jurat jurel juror justs jutes jutty kabab kabar kabob kadis kafir kagus kaiak kaifs kails kains kakas kakis kalam kales kalif kalpa kames kamik kanas kanes kanji kaons kapas kaphs kapok kappa kaput karat karma karns karoo karst karts kasha katas kauri kaury kavas kayak kayos kazoo kbars kebab kebar kebob kecks kedge keefs keeks keels keens keeps keets keeve kefir keirs kelep kelim kelly kelps kelpy kemps kempt kenaf kench kendo kenos kepis kerbs kerfs kerne kerns kerry ketch ketol kevel kevil kexes keyed khadi khafs khaki khans khaph khats kheda kheth khets khoum kiang kibbe kibbi kibei kibes kibla kicks kicky kiddo kiddy kiefs kiers kikes kilim kills kilns kilos kilts kilty kinas kinds kines kings kinin kinks kinky kinos kiosk kirks kirns kissy kists kited kiter kites kithe kiths kitty kivas kiwis klong kloof kluge klutz knack knaps knars knaur knave knead kneed kneel knees knell knelt knife knish knits knobs knock knoll knops knosp knots knout known knows knurl knurs koala koans koels kohls koine kolas kolos konks kooks kooky kopek kophs kopje koppa korai korat korun kotos kotow kraal kraft krait kraut kreep krill krona krone kroon krubi kudos kudus kudzu kugel kukri kulak kumys kurta kurus kusso kvass kyack kyaks kyars kyats kylix kyrie kytes kythe laari label labia labor labra laced lacer laces lacey lacks laded laden lader lades ladle laevo lagan lager lahar laich laics laigh laird lairs laith laity laked laker lakes lakhs lalls lamas lambs lamby lamed lamer lames lamia lamps lanai lance lands lanes lanky lapel lapin lapis lapse larch lards lardy laree lares large largo laris larks larky larum larva lased laser lases lasso lasts latch lated laten later latex lathe lathi laths lathy latke latte lauan lauds laugh laura lavas laved laver laves lawed lawns lawny laxer laxly layed layer layup lazar lazed lazes leach leads leady leafs leafy leaks leaky leans leant leaps leapt learn lears leary lease leash least leave leavy leben ledge ledgy leech leeks leers leery leets lefts lefty legal leger leges leggy legit lehrs lehua leman lemma lemon lemur lends lenes lenis lenos lense lento leone leper lepta letch lethe letup leuds levee level lever levin lewis lexes lexis lezzy liana liane liang liard liars libel liber libra libri lichi licht licit licks lidar lidos liege liens liers lieus lieve lifer lifts ligan liger light liked liken liker likes lilac lilts liman limas limba limbi limbo limbs limby limed limen limes limey limit limns limos limpa limps linac lindy lined linen liner lines liney linga lingo lings lingy linin links linky linns linos lints linty linum lions lipid lipin lippy liras lirot lisle lisps lists litai litas liter lithe litho litre lived liven liver lives livid livre llama llano loach loads loafs loams loamy loans loath lobar lobby lobed lobes lobos local lochs locks locos locum locus loden lodes lodge loess lofts lofty logan loges loggy logia logic logoi logos loins lolls lolly loner longe longs looby looed looey loofa loofs looie looks looms loons loony loops loopy loose loots loped loper lopes loppy loral loran lords lores loris lorry losel loser loses lossy lotah lotas lotic lotos lotte lotto lotus lough louie louis loupe loups lours loury louse lousy louts lovat loved lover loves lowed lower lowes lowly lowse loxed loxes loyal luaus lubes luces lucid lucks lucky lucre ludes ludic luffa luffs luged luger luges lulls lulus lumen lumps lumpy lunar lunas lunch lunes lunet lunge lungi lungs lunks lunts lupin lupus lurch lured lurer lures lurid lurks lusts lusty lusus lutea luted lutes luxes lweis lyard lyart lyase lycea lycee lying lymph lynch lyres lyric lysed lyses lysin lysis lyssa lytic lytta maars mabes macaw maced macer maces mache macho machs macks macle macon macro madam madly madre mafia mafic mages magic magma magot magus mahoe maids maile maill mails maims mains mairs maist maize major makar maker makes makos malar males malic malls malms malmy malts malty mamas mamba mambo mamey mamie mamma mammy manas maned manes mange mango mangy mania manic manly manna manor manos manse manta manus maple maqui march marcs mares marge maria marks marls marly marry marse marsh marts marvy maser mashy masks mason massa masse massy masts match mated mater mates matey maths matin matte matts matza matzo mauds mauls maund mauts mauve maven mavie mavin mavis mawed maxes maxim maxis mayan mayas maybe mayed mayor mayos mayst mazed mazer mazes mbira meads meals mealy means meant meany meats meaty mecca medal media medic medii meeds meets meiny melds melee melic mells melon melts memos menad mends mensa mense menta menus meous meows mercy merde merer meres merge merit merks merle merls merry mesas meshy mesic mesne meson messy metal meted meter metes meths metis metre metro mewed mewls mezes mezzo miaou miaow miasm miaul micas miche micks micra micro middy midge midis midst miens miffs miffy miggs might miked mikes mikra milch miler miles milia milks milky mille mills milos milpa milts milty mimed mimeo mimer mimes mimic minae minas mince mincy minds mined miner mines mingy minim minis minke minks minny minor mints minty minus mired mires mirex mirks mirky mirth mirza misdo miser mises misos missy mists misty miter mites mitis mitre mitts mixed mixer mixes mixup mizen moans moats mocha mocks modal model modem modes modus moggy mogul mohel mohur moils moira moire moist mojos mokes molal molar molas molds moldy moles molls molly molto molts momes momma mommy momus monad monas monde mondo money mongo monie monks monos monte month mooch moods moody mooed moola mools moons moony moors moory moose moots moped moper mopes mopey morae moral moras moray morel mores morns moron morph morro morse morts mosey mosks mosso mossy moste mosts motel motes motet motey moths mothy motif motor motte motto motts mouch moues mould moult mound mount mourn mouse mousy mouth moved mover moves movie mowed mower moxas moxie mozos mucid mucin mucks mucky mucor mucro mucus muddy mudra muffs mufti muggs muggy muhly mujik mulch mulct muled mules muley mulla mulls mumms mummy mumps mumus munch mungo munis muons mural muras mured mures murex murid murks murky murra murre murrs murry musca mused muser muses mushy music musks musky mussy musth musts musty mutch muted muter mutes muton mutts muzzy mynah mynas myoid myoma myope myopy myrrh mysid myths mythy naans nabes nabis nabob nacho nacre nadas nadir naevi naggy naiad naifs nails naira naive naked naled named namer names nanas nance nancy nanny napes nappe nappy narco narcs nards nares naric naris narks narky nasal nasty natal natch nates natty naval navar navel naves navvy nawab nazis neaps nears neath neats necks needs needy neems neeps negus neifs neigh neist nelly nemas neons nerds nerdy nerol nerts nertz nerve nervy nests netop netts netty neuks neume neums never neves nevus newel newer newie newly newsy newts nexus ngwee nicad nicer niche nicks nicol nidal nided nides nidus niece nieve nifty nighs night nihil nills nimbi nines ninja ninny ninon ninth nipas nippy nisei nisus niter nites nitid niton nitre nitro nitty nival nixed nixes nixie nizam nobby noble nobly nocks nodal noddy nodes nodus noels noggs nohow noils noily noirs noise noisy nolos nomad nomas nomen nomes nomoi nomos nonas nonce nones nonet nonyl nooks nooky noons noose nopal noria noris norms north nosed noses nosey notal notch noted noter notes notum nouns novae novas novel noway nowts nubby nubia nucha nuder nudes nudge nudie nudzh nuked nukes nulls numbs numen nurds nurls nurse nutsy nutty nyala nylon nymph oaken oakum oared oases oasis oasts oaten oater oaths oaves obeah obeli obese obeys obias obits objet oboes obole oboli obols occur ocean ocher ochre ochry ocker ocrea octad octal octan octet octyl oculi odder oddly odeon odeum odist odium odors odour odyle odyls ofays offal offed offer often ofter ogams ogees ogham ogive ogled ogler ogles ogres ohias ohing ohmic oidia oiled oiler oinks okapi okays okehs okras olden older oldie oleic olein oleos oleum olios olive ollas ology omasa omber ombre omega omens omers omits onery onion onium onset ontic oohed oomph oorie ootid oozed oozes opahs opals opens opera opine oping opium opsin opted optic orach orals orang orate orbed orbit orcas orcin order ordos oread organ orgic oribi oriel orles orlop ormer ornis orpin orris ortho orzos osier osmic osmol ossia ostia other ottar otter ottos ought ounce ouphe ouphs ourie ousel ousts outby outdo outed outer outgo outre ouzel ouzos ovals ovary ovate ovens overs overt ovine ovoid ovoli ovolo ovule owing owlet owned owner owsen oxbow oxeye oxide oxids oxime oxims oxlip oxter oyers ozone pacas paced pacer paces pacha packs pacts paddy padis padle padre padri paean paeon pagan paged pager pages pagod paiks pails pains paint pairs paisa paise palea paled paler pales palet palls pally palms palmy palpi palps palsy pampa panda pandy paned panel panes panga pangs panic panne pansy panto pants panty papal papas papaw paper pappi pappy paras parch pardi pards pardy pared pareo parer pares pareu parge pargo paris parka parks parle parol parrs parry parse parts party parve parvo paseo pases pasha passe pasta paste pasts pasty patch pated paten pater pates paths patin patio patly patsy patty pause pavan paved paver paves pavid pavin pavis pawed pawer pawky pawls pawns paxes payed payee payer payor peace peach peage peags peaks peaky peals peans pearl pears peart pease peats peaty peavy pecan pechs pecks pecky pedal pedes pedro peeks peels peens peeps peers peery peeve peins peise pekan pekes pekin pekoe peles pelfs pelon pelts penal pence pends penes pengo penis penna penne penni penny peons peony pepla pepos peppy perch perdu perdy perea peril peris perks perky perms perry perse pesky pesos pesto pests pesty petal peter petit petti petto petty pewee pewit phage phase phial phlox phone phono phons phony photo phots phpht phuts phyla phyle piano pians pibal pical picas picks picky picot picul piece piers pieta piety piggy pigmy piing pikas piked piker pikes pikis pilaf pilar pilau pilaw pilea piled pilei piles pilis pills pilot pilus pimas pimps pinas pinch pined pines piney pingo pings pinko pinks pinky pinna pinny pinon pinot pinta pinto pints pinup pions pious pipal piped piper pipes pipet pipit pique pirns pirog pisco pisos piste pitas pitch piths pithy piton pivot pixel pixes pixie pizza place plack plage plaid plain plait plane plank plans plant plash plasm plate plats platy playa plays plaza plead pleas pleat plebe plebs plena plews plica plied plier plies plink plods plonk plops plots plotz plows ploys pluck plugs plumb plume plump plums plumy plunk plush plyer poach pocks pocky podgy podia poems poesy poets pogey poilu poind point poise poked poker pokes pokey polar poled poler poles polio polis polka polls polos polyp polys pomes pommy pomps ponce ponds pones pongs pooch poods poofs poofy poohs pools poons poops poori poove popes poppa poppy popsy porch pored pores porgy porks porky porno porns porny ports posed poser poses posit posse posts potsy potto potty pouch pouff poufs poult pound pours pouts pouty power poxed poxes poyou praam prahu prams prang prank praos prase prate prats praus prawn prays preed preen prees preps presa prese press prest prexy preys price prick pricy pride pried prier pries prigs prill prima prime primi primo primp prims prink print prion prior prise prism priss privy prize proas probe prods proem profs progs prole promo proms prone prong proof props prose proso pross prost prosy proud prove prowl prows proxy prude prune pruta pryer psalm pseud pshaw psoae psoai psoas psych pubes pubic pubis puces pucka pucks pudgy pudic puffs puffy puggy pujah pujas puked pukes pukka puled puler pules pulik pulis pulls pulps pulpy pulse pumas pumps punas punch pungs punka punks punky punny punto punts punty pupae pupal pupas pupil puppy purda puree purer purge purin puris purls purrs purse pursy puses pushy pussy puton putti putto putts putty pygmy pyins pylon pyoid pyran pyres pyric pyxes pyxie pyxis qaids qanat qophs quack quads quaff quags quail quais quake quaky quale qualm quant quare quark quart quash quasi quass quate quays quean queen queer quell quern query quest queue queys quick quids quiet quiff quill quilt quins quint quips quipu quire quirk quirt quite quits quods quoin quoit quota quote quoth qursh rabat rabbi rabic rabid raced racer races racks racon radar radii radio radix radon raffs rafts ragas raged ragee rages raggy ragis raias raids rails rains rainy raise rajah rajas rajes raked rakee raker rakes rakis rales rally ralph ramee ramet ramie rammy ramps ramus rance ranch rands randy ranee range rangy ranid ranis ranks rants raped raper rapes raphe rapid rared rarer rares rased raser rases rasps raspy ratal ratan ratch rated ratel rater rates rathe ratio ratos ratty raved ravel raven raver raves ravin rawer rawin rawly raxed raxes rayah rayas rayed rayon razed razee razer razes razor reach react readd reads ready realm reals reams reaps rearm rears reata reave rebar rebbe rebec rebel rebid rebop rebus rebut rebuy recap recce recks recon recta recti recto recur recut redan redds reded redes redia redid redip redly redon redos redox redry redub redux redye reeds reedy reefs reefy reeks reeky reels reest reeve refed refel refer refit refix refly refry regal reges regma regna rehab rehem reifs reify reign reink reins reive rekey relax relay relet relic relit reman remap remet remex remit remix renal rends renew renig renin rente rents reoil repay repeg repel repin reply repos repot repps repro reran rerig rerun resaw resay resee reset resew resid resin resod resow rests retag retax retch retem retia retie retro retry reuse revel revet revue rewan rewax rewed rewet rewin rewon rexes rheas rheum rhino rhomb rhumb rhyme rhyta rials riant riata ribby ribes riced ricer rices ricin ricks rider rides ridge ridgy riels rifer riffs rifle rifts right rigid rigor riled riles riley rille rills rimed rimer rimes rinds rings rinks rinse rioja riots riped ripen riper ripes risen riser rises rishi risks risky risus rites ritzy rival rived riven river rives rivet riyal roach roads roams roans roars roast robed robes robin roble robot rocks rocky rodeo roger rogue roils roily roles rolfs rolls roman romeo romps rondo roods roofs rooks rooky rooms roomy roose roost roots rooty roped roper ropes ropey roque rosed roses roset rosin rotas rotch rotes rotis rotls rotor rotos rotte rouen roues rouge rough round roups roupy rouse roust route routh routs roved roven rover roves rowan rowdy rowed rowel rowen rower rowth royal ruana rubes ruble rubus ruche rucks rudds ruddy ruder ruers ruffe ruffs rugae rugal rugby ruing ruins ruled ruler rules rumba rumen rummy rumor rumps runes rungs runic runny runts runty rupee rural ruses rushy rusks rusts rusty ruths rutin rutty ryked rykes rynds ryots sabed saber sabes sabin sabir sable sabot sabra sabre sacks sacra sades sadhe sadhu sadis sadly safer safes sagas sager sages saggy sagos sagum sahib saice saids saiga sails sains saint saith sajou saker sakes sakis salad salal salep sales salic sally salmi salol salon salpa salps salsa salts salty salve salvo samba sambo samek samps sands sandy saned saner sanes sanga sangh santo sapid sapor sappy saran sards saree sarge sarin saris sarks sarky sarod saros sasin sassy satay sated satem sates satin satis satyr sauce sauch saucy saugh sauls sault sauna saury saute saved saver saves savin savor savoy savvy sawed sawer saxes sayer sayid sayst scabs scads scags scald scale scall scalp scaly scamp scams scans scant scape scare scarf scarp scars scart scary scats scatt scaup scaur scena scend scene scent schav schmo schul schwa scion scoff scold scone scoop scoot scope scops score scorn scots scour scout scowl scows scrag scram scrap scree screw scrim scrip scrod scrub scrum scuba scudi scudo scuds scuff sculk scull sculp scums scups scurf scuta scute scuts seals seams seamy sears seats sebum secco sects sedan seder sedge sedgy sedum seeds seedy seeks seels seely seems seeps seepy seers segni segno segos segue seifs seine seise seism seize selah selfs selle sells selva semen semes semis sends sengi senna senor sensa sense sente senti sepal sepia sepic sepoy septa septs serac serai seral sered serer seres serfs serge serif serin serow serry serum serve servo setae setal seton setts setup seven sever sewan sewar sewed sewer sexed sexes sexto sexts shack shade shads shady shaft shags shahs shake shako shaky shale shall shalt shaly shame shams shank shape shard share shark sharn sharp shaul shave shawl shawm shawn shaws shays sheaf sheal shear sheas sheds sheen sheep sheer sheet sheik shelf shell shend shent sheol sherd shewn shews shied shiel shier shies shift shill shily shims shine shins shiny ships shire shirk shirr shirt shist shits shiva shive shivs shlep shoal shoat shock shoed shoer shoes shogs shoji shone shook shool shoon shoos shoot shops shore shorl shorn short shote shots shott shout shove shown shows showy shoyu shred shrew shris shrub shrug shtik shuck shuln shuls shuns shunt shush shute shuts shyer shyly sials sibbs sibyl sices sicko sicks sided sides sidle siege sieur sieve sifts sighs sight sigil sigma signs siker sikes silds silex silks silky sills silly silos silts silty silva simar simas simps since sines sinew singe sings sinhs sinks sinus siped sipes sired siree siren sires sirra sirup sisal sises sissy sitar sited sites situp situs siver sixes sixmo sixte sixth sixty sizar sized sizer sizes skags skald skate skats skean skeed skeen skees skeet skegs skein skelm skelp skene skeps skews skids skied skier skies skiey skiff skill skimo skimp skims skink skins skint skips skirl skirr skirt skite skits skive skoal skosh skuas skulk skull skunk skyed skyey slabs slack slags slain slake slams slang slank slant slaps slash slate slats slaty slave slaws slays sleds sleek sleep sleet slept slews slice slick slide slier slily slime slims slimy sling slink slipe slips slipt slits slobs sloes slogs sloid slojd sloop slope slops slosh sloth slots slows sloyd slubs slued slues sluff slugs slump slums slung slunk slurb slurp slurs slush sluts slyer slyly slype smack small smalt smarm smart smash smaze smear smeek smell smelt smerk smews smile smirk smite smith smock smogs smoke smoky smolt smote smuts snack snafu snags snail snake snaky snaps snare snark snarl snash snath snaws sneak sneap sneck sneds sneer snell snibs snick snide sniff snipe snips snits snobs snogs snood snook snool snoop snoot snore snort snots snout snows snowy snubs snuck snuff snugs snyes soaks soaps soapy soars soave sober socko socks socle sodas soddy sodic sodom sofar sofas softa softs softy soggy soils sojas sokes sokol solan solar soldi soldo soled solei soles solid solon solos solum solus solve somas sonar sonde sones songs sonic sonly sonny sonsy sooey sooks sooth soots sooty sophs sophy sopor soppy soras sorbs sords sorel sorer sores sorgo sorns sorry sorts sorus soths sotol sough souks souls sound soups soupy sours souse south sowar sowed sower soyas soyuz sozin space spacy spade spado spaed spaes spahi spail spait spake spale spall spang spank spans spare spark spars spasm spate spats spawn spays speak spean spear speck specs speed speel speer speil speir spell spelt spend spent sperm spews spica spice spick spics spicy spied spiel spier spies spiff spike spiks spiky spile spill spilt spine spins spiny spire spirt spiry spite spits spitz spivs splat splay split spode spoil spoke spoof spook spool spoon spoor spore sport spots spout sprag sprat spray spree sprig sprit sprue sprug spuds spued spues spume spumy spunk spurn spurs spurt sputa squab squad squat squaw squeg squib squid stabs stack stade staff stage stags stagy staid staig stain stair stake stale stalk stall stamp stand stane stang stank staph stare stark stars start stash state stats stave stays stead steak steal steam steed steek steel steep steer stein stela stele stems steno steps stere stern stets stews stich stick stied sties stiff stile still stilt stime stimy sting stink stint stipe stirk stirp stirs stoae stoai stoas stoat stobs stock stogy stoic stoke stole stoma stomp stone stony stood stook stool stoop stope stops stopt store stork storm story stoss stoup stour stout stove stowp stows strap straw stray strep strew stria strip strop strow stroy strum strut stubs stuck studs study stuff stull stump stums stung stunk stuns stunt stupa stupe sturt styed styes style styli stymy suave subah subas suber sucks sucre sudds sudor sudsy suede suers suets suety sugar sughs suing suint suite suits sulci sulfa sulfo sulks sulky sully sulus sumac summa sumos sumps sunna sunns sunny sunup super supes supra surah sural suras surds surer surfs surfy surge surgy surly surra sushi sutra sutta swabs swage swags swail swain swale swami swamp swamy swang swank swans swaps sward sware swarf swarm swart swash swath swats sways swear sweat swede sweep sweer sweet swell swept swift swigs swill swims swine swing swink swipe swirl swish swiss swith swive swobs swoon swoop swops sword swore sworn swots swoun swung sycee syces sykes sylis sylph sylva synch syncs synod synth syphs syren syrup sysop tabby taber tabes tabid tabla table taboo tabor tabun tabus taces tacet tache tachs tacit tacks tacky tacos tacts taels taffy tafia tahrs taiga tails tains taint tajes taken taker takes takin talar talas talcs taler tales talks talky tally talon taluk talus tamal tamed tamer tames tamis tammy tamps tango tangs tangy tanka tanks tansy tanto tapas taped taper tapes tapir tapis tardo tardy tared tares targe tarns taroc tarok taros tarot tarps tarre tarry tarsi tarts tarty tasks tasse taste tasty tatar tater tates tatty taunt taupe tauts tawed tawer tawie tawny tawse taxed taxer taxes taxis taxon taxus tazza tazze teach teaks teals teams tears teary tease teats techy tecta teddy teels teems teens teeny teeth teffs tegua teiid teind telae teles telex telia telic tells telly teloi telos tempi tempo temps tempt tench tends tenet tenia tenon tenor tense tenth tents tenty tepal tepas tepee tepid tepoy terai terce terga terms terne terns terra terry terse tesla testa tests testy teths tetra teuch teugh tewed texas texts thack thane thank tharm thaws thebe theca theft thegn thein their theme thens there therm these theta thews thewy thick thief thigh thill thine thing think thins thiol third thirl thole thong thorn thoro thorp those thous thraw three threw thrip throb throe throw thrum thuds thugs thuja thumb thump thunk thurl thuya thyme thymi thymy tiara tibia tical ticks tidal tided tides tiers tiffs tiger tight tigon tikes tikis tilak tilde tiled tiler tiles tills tilth tilts timed timer times timid tinct tinea tined tines tinge tings tinny tints tipis tippy tipsy tired tires tirls tiros titan titer tithe titis title titre titty tizzy toads toady toast today toddy toffs toffy tofts tofus togae togas togue toile toils toits tokay toked token toker tokes tolan tolas toled toles tolls tolus tolyl toman tombs tomes tommy tonal tondi tondo toned toner tones toney tonga tongs tonic tonne tonus tools toons tooth toots topaz toped topee toper topes tophe tophi tophs topic topis topoi topos toque torah toras torch torcs tores toric torii toros torot torse torsi torsk torso torte torts torus total toted totem toter totes touch tough tours touse touts towed towel tower towie towns towny toxic toxin toyed toyer toyon toyos trace track tract trade tragi traik trail train trait tramp trams trank tranq trans traps trapt trash trass trave trawl trays tread treat treed treen trees treks trend tress trets trews treys triac triad trial tribe trice trick tried trier tries trigo trigs trike trill trims trine triol trios tripe trips trite troak trock trode trois troke troll tromp trona trone troop trooz trope troth trots trout trove trows troys truce truck trued truer trues trugs trull truly trump trunk truss trust truth tryma tryst tsade tsadi tsars tsked tsuba tubae tubal tubas tubby tubed tuber tubes tucks tufas tuffs tufts tufty tules tulip tulle tumid tummy tumor tumps tunas tuned tuner tunes tungs tunic tunny tupik tuque turbo turds turfs turfy turks turns turps tushy tusks tutee tutor tutti tutty tutus tuxes tuyer twaes twain twang twats tweak tweed tween tweet twerp twice twier twigs twill twine twins twiny twirl twirp twist twits twixt twyer tyees tyers tying tykes tyned tynes typal typed types typey typic typos typps tyred tyres tyros tythe tzars udder uhlan ukase ulama ulans ulcer ulema ulnad ulnae ulnar ulnas ulpan ultra ulvas umbel umber umbos umbra umiac umiak umiaq umped unais unapt unarm unary unaus unban unbar unbid unbox uncap uncia uncle uncos uncoy uncus uncut undee under undid undue unfed unfit unfix ungot unhat unhip unify union unite units unity unlay unled unlet unlit unman unmet unmew unmix unpeg unpen unpin unrig unrip unsay unset unsew unsex untie until unwed unwit unwon unzip upbow upbye updos updry upend uplit upped upper upset uraei urare urari urase urate urban urbia ureal ureas uredo ureic urged urger urges urial urine ursae usage users usher using usnea usque usual usurp usury uteri utile utter uveal uveas uvula vacua vagal vague vagus vails vairs vakil vales valet valid valor valse value valve vamps vanda vaned vanes vangs vapid vapor varas varia varix varna varus varve vasal vases vasts vasty vatic vatus vault vaunt veals vealy veena veeps veers veery vegan vegie veils veins veiny velar velds veldt velum venae venal vends venge venin venom vents venue verbs verge verse verso verst verts vertu verve vesta vests vetch vexed vexer vexes vexil vials viand vibes vicar viced vices vichy video viers views viewy vigas vigil vigor viler villa villi vills vimen vinal vinas vinca vined vines vinic vinos vinyl viola viols viper viral vireo vires virga virid virls virtu virus visas vised vises visit visor vista vitae vital vitta vivas vivid vixen vizir vizor vocal voces vodka vodun vogie vogue voice voids voila voile volar voled voles volta volte volti volts volva vomer vomit voted voter votes vouch vowed vowel vower vroom vrouw vrows vuggs vuggy vughs vulgo vulva vying wacke wacko wacks wacky waddy waded wader wades wadis wafer waffs wafts waged wager wages wagon wahoo waifs wails wains wairs waist waits waive waked waken waker wakes waled waler wales walks walla walls wally waltz wames wamus wands waned wanes waney wanly wants wards wared wares warks warms warns warps warts warty washy wasps waspy waste wasts watap watch water watts waugh wauks wauls waved waver waves wavey wawls waxed waxen waxer waxes weald weals weans wears weary weave webby weber wecht wedel wedge wedgy weeds weedy weeks weens weeny weeps weepy weest weets wefts weigh weird weirs wekas welch welds wells welly welsh welts wench wends wenny wests wetly whack whale whamo whams whang whaps wharf whats whaup wheal wheat wheel wheen wheep whelk whelm whelp whens where whets whews wheys which whids whiff whigs while whims whine whins whiny whips whipt whirl whirr whirs whish whisk whist white whits whity whizz whole whomp whoof whoop whops whore whorl whort whose whoso whump wicks widdy widen wider wides widow width wield wifed wifes wifty wigan wiggy wight wilco wilds wiled wiles wills willy wilts wimps wimpy wince winch winds windy wined wines winey wings wingy winks winos winze wiped wiper wipes wired wirer wires wirra wised wiser wises wisha wisps wispy wists witan witch wited wites withe withy witty wived wiver wives wizen wizes woads woald wodge woful woken wolds wolfs woman wombs womby women wonks wonky wonts woods woody wooed wooer woofs wools wooly woops woosh woozy words wordy works world worms wormy worry worse worst worth worts would wound woven wowed wrack wrang wraps wrapt wrath wreak wreck wrens wrest wrick wried wrier wries wring wrist write writs wrong wrote wroth wrung wryer wryly wurst wussy wyled wyles wynds wynns wyted wytes xebec xenia xenic xenon xeric xerox xerus xylan xylem xylol xylyl xysti xysts yacht yacks yaffs yager yagis yahoo yaird yamen yamun yangs yanks yapok yapon yards yarer yarns yauds yauld yaups yawed yawls yawns yawps yeans yearn years yeast yecch yechs yechy yeggs yelks yells yelps yenta yente yerba yerks yeses yetis yetts yeuks yeuky yield yikes yills yince yipes yirds yirrs yirth ylems yobbo yocks yodel yodhs yodle yogas yogee yoghs yogic yogin yogis yoked yokel yokes yolks yolky yomim yonic yonis yores young yourn yours youse youth yowed yowes yowie yowls yuans yucas yucca yucch yucks yucky yugas yulan yules yummy yupon yurta yurts zaire zamia zanza zappy zarfs zaxes zayin zazen zeals zebec zebra zebus zeins zerks zeros zests zesty zetas zibet zilch zills zincs zincy zineb zings zingy zinky zippy ziram zitis zizit zlote zloty zoeae zoeal zoeas zombi zonal zoned zoner zones zonks zooid zooks zooms zoons zooty zoril zoris zowie zymes",hy="about above actor adapt admit adopt adult after again agent agree ahead alarm album alert alike alive allow alone along alter amaze among anger angle angry ankle apart apple apply arena argue arise armor array arrow aside asset avoid awake award aware badly baker basic basin basis beach beard beast begin being belly below bench berry birth black blade blame blank blast blaze bleed blend bless blind block blood bloom board boast bonus books boost booth bound brain brake brand brave bread break breed brick bride brief bring broad brown brush build built bunch burst buyer cabin cable cakes candy cares carry carve cases catch cause cents chain chair chalk charm chart chase cheap cheat check cheek cheer chess chest chief child chill choir chunk civil claim class clean clear clerk click cliff climb clock close cloth cloud coach coast coins color cooks couch could count court cover crack craft crane crash crazy cream crime crisp cross crowd crown crush curve cycle daily dance dealt death debut delay depth devil diary dirty doors doubt dozen draft drain drama drank dream dress dried drift drill drink drive drown eagle early earth eight elbow elder elect empty enemy enjoy enter entry equal error essay event every exact exist extra faces facts faint fairy faith false fancy farms fault feast fence fever fiber field fifth fifty fight final fires first flags flame flash fleet flesh float flock flood floor flour fluid focus force forth forty forum found frame fraud fresh front frost fruit funny games ghost giant gifts girls given glass globe glory goals grace grade grain grand grant grape graph grasp grass grave great green greet grief grill grind gross group grown guard guess guest guide habit hands happy harsh heart heavy hedge hence honey honor horse hotel hours house human humor hurry ideal ideas image imply index inner input irony issue ivory jelly joint judge juice juicy kings knife knock known label labor lakes lamps lands large laser later laugh layer learn lease least leave legal lemon level light limit linen lines lists liver local logic loose lover lower loyal lucky lunch magic major maker march match maybe mayor meant medal media melon mercy merit metal meter might minor minus mixed model money month moons moral motor mount mouse mouth movie music naive names nerve never newly night noble noise north notes novel nurse ocean offer often olive onion opera orbit order other ought outer owner paint panel panic paper party pasta patch paths pause peace pearl pears phase phone photo piano piece pilot pitch pizza place plain plane plans plant plate plays plaza point polar pools pound power press price pride prime print prior prize proof proud prove pulse punch pupil queen quest quick quiet quite quote radar radio rains raise rally ranch range rapid ratio reach react ready realm rebel refer relax reply rider ridge rifle right rigid rings rival river roads roast robot rocky rooms rough round route royal rules rural salad sauce scale scare scene scope score scout screw seats sense serve seven shade shake shall shape share sharp sheep sheet shelf shell shift shine ships shirt shock shoot shops shore short shout sight signs silly since sixth sixty skill skirt sleep slice slide small smart smell smile smoke snake solar solid solve songs sorry sound south space spare speak speed spell spend spice spike spine spite split spoke sport squad stack staff stage stair stake stamp stand stare stars start state steak steam steel steep steer stick stiff still stock stone stood stops store storm story stove strap straw strip stuck study stuff style sugar suite sunny super sweat sweet swept swift swing sword table tales taste teach teams tenth tests thank their theme there these thick thief thing think third those three threw throw thumb tiger tight timer times tired title toast today token tooth topic torch total touch tough tower trace track trade trail train trait treat trees trend trial tribe trick tried tries troop truck truly trunk trust truth tulip twice twist uncle under union unite unity until upper upset urban usage usual valid value vapor vault venue verse video vigor virus visit vital vivid vocal voice voter wagon waist walls waste watch water weigh weird whale wheat wheel where which while white whole whose width wings woman words works world worry worse worst worth would wound write wrong yacht years young youth zebra",uy={about:"Approximately, or concerning",above:"Higher than; overhead",actor:"Performs on stage or screen",adapt:"Adjust to new conditions",admit:"Confess; let in",adopt:"Take in as your own child or pet",adult:"Grown-up person",after:"Following; later than",again:"One more time",agent:"Spy, or someone who acts for you",agree:"Say yes; see eye to eye",ahead:"In front; forward",alarm:"Wakes you with a buzz",album:"Collection of songs or photos",alert:"Wide awake and watchful",alike:"Similar; just the same",alive:"Living; not dead",allow:"Let; permit",alone:"By yourself",along:"Together with; forward",alter:"Change a little",amaze:"Fill with wonder",among:"In the middle of a group",anger:"Rage; being very mad",angle:"Corner shape, like 90 degrees",angry:"Very mad",ankle:"Joint between foot and leg",apart:"Separated; in pieces",apple:"Fruit that keeps the doctor away",apply:"Put on, or ask for a job",arena:"Big stadium for sports",argue:"Quarrel; disagree loudly",arise:"Get up; come about",armor:"Knight's metal protection",array:"Neat display or arrangement",arrow:"Shot from a bow",aside:"To one side",asset:"Something valuable you own",avoid:"Steer clear of",awake:"Not asleep",award:"Prize or trophy",aware:"Knowing about something",badly:"In a poor way",baker:"Makes bread and pastries",basic:"Simple; at the foundation",basin:"Wide bowl for washing",basis:"Foundation or main reason",beach:"Sandy shore by the sea",beard:"Hair on a man's chin",beast:"Wild animal; a brute",begin:"Start",being:"Living creature; existing",belly:"Tummy",below:"Under; beneath",bench:"Park seat for several people",berry:"Small fruit, like a blue one",birth:"Coming into the world",black:"Color of coal",blade:"Sharp edge of a knife",blame:"Say someone is at fault",blank:"Empty, with nothing written",blast:"Big explosion",blaze:"Large, bright fire",bleed:"Lose red fluid from a cut",blend:"Mix together smoothly",bless:"Grant holy favor to",blind:"Unable to see",block:"Chunk, like a toy cube",blood:"Red fluid in your veins",bloom:"Flower opening up",board:"Flat plank, or get on a train",boast:"Brag",bonus:"Extra reward",books:"Things you read, more than one",boost:"Give a lift or a push up",booth:"Small stall or phone cubicle",bound:"Tied up; headed for",brain:"Thinking organ in your head",brake:"Car part that makes it stop",brand:"Company's name on a product",brave:"Not afraid",bread:"Sliced loaf for toast",break:"Snap in two; rest time",breed:"Kind of dog; to raise young",brick:"Red block used in walls",bride:"Woman at her wedding",brief:"Short",bring:"Carry here",broad:"Wide",brown:"Color of chocolate",brush:"Used for hair or painting",build:"Construct",built:"Constructed, past tense",bunch:"Cluster, like grapes",burst:"Pop open suddenly",buyer:"Person who purchases",cabin:"Small log house in the woods",cable:"Thick wire or rope",cakes:"Birthday treats, more than one",candy:"Sweet treat on Halloween",cares:"Worries or looks after, he/she form",carry:"Hold and move along",carve:"Cut a turkey or a pumpkin",cases:"Boxes or lawsuits, more than one",catch:"Grab a ball",cause:"Reason something happens",cents:"Pennies and nickels",chain:"Linked metal rings",chair:"Seat with a back",chalk:"Teacher's writing stick",charm:"Appeal, or lucky trinket",chart:"Graph or table of data",chase:"Run after",cheap:"Low in price",cheat:"Break the rules to win",check:"Look over; bank slip",cheek:"Side of the face",cheer:"Shout for the team",chess:"Game with kings and pawns",chest:"Torso front, or treasure box",chief:"Head leader",child:"Young kid",chill:"Cool down; slight cold",choir:"Group that sings together",chunk:"Thick piece",civil:"Polite; of citizens",claim:"Say something is true",class:"Group of students",clean:"Not dirty",clear:"Easy to see through",clerk:"Store worker at the counter",click:"Mouse sound",cliff:"Steep rock edge",climb:"Go up a mountain",clock:"Tells time on a wall",close:"Shut; near",cloth:"Fabric",cloud:"Fluffy white thing in the sky",coach:"Team trainer",coast:"Land by the sea; glide",coins:"Metal money pieces",color:"Red, blue or green",cooks:"Chefs, or prepares meals",couch:"Sofa",could:"Was able to, or might",count:"Say one, two, three",court:"Where tennis is played",cover:"Lid; put over",crack:"Thin split in a wall",craft:"Skill, or a boat",crane:"Tall bird, or a lifting machine",crash:"Loud smash-up",crazy:"Wild; out of your mind",cream:"Rich milk topping",crime:"Law-breaking act",crisp:"Fresh and crunchy",cross:"Angry; X-shaped symbol",crowd:"Large group of people",crown:"King's headwear",crush:"Squash flat",curve:"Bend in the road",cycle:"Ride a bike; repeating loop",daily:"Every day",dance:"Move to music",dealt:"Handed out cards",death:"End of life",debut:"First public appearance",delay:"Make late",depth:"How deep something is",devil:"Satan",diary:"Private daily journal",dirty:"Not clean",doors:"Openings you walk through",doubt:"Not be sure",dozen:"Twelve",draft:"First rough version",drain:"Sink's outlet",drama:"Serious play or show",drank:"Sipped a glass of water",dream:"Seen while asleep",dress:"Gown",dried:"Made without moisture",drift:"Float slowly along",drill:"Tool that bores holes",drink:"Sip something",drive:"Steer a car",drown:"Sink in water",eagle:"Big bird of prey",early:"Ahead of time",earth:"Our planet",eight:"Number after seven",elbow:"Arm joint",elder:"Older person",elect:"Choose by vote",empty:"Holding nothing",enemy:"Foe",enjoy:"Take pleasure in",enter:"Go in",entry:"Way in",equal:"Same in amount",error:"Mistake",essay:"Short school composition",event:"Happening, like a party",every:"Each one",exact:"Precisely right",exist:"Be real",extra:"More than needed",faces:"Fronts of heads, more than one",facts:"True things, more than one",faint:"Pass out; barely seen",fairy:"Tiny winged magical being",faith:"Strong belief",false:"Not true",fancy:"Fine and decorated",farms:"Places with barns and crops",fault:"Blame; defect",feast:"Big, lavish meal",fence:"Yard barrier",fever:"High body temperature",fiber:"Thread; roughage in food",field:"Open grassy area",fifth:"Number five in line",fifty:"Half of one hundred",fight:"Brawl",final:"Last",fires:"Blazes, more than one",first:"Number one in line",flags:"Banners on poles",flame:"Burning part of a fire",flash:"Quick burst of light",fleet:"Group of ships",flesh:"Meat of the body",float:"Stay on top of water",flock:"Group of sheep or birds",flood:"Too much water on land",floor:"You walk on it indoors",flour:"Ground wheat for baking",fluid:"Liquid",focus:"Concentrate on",force:"Push or strength",forth:"Onward, as in back and ___",forty:"Four tens",forum:"Place for discussion",found:"Discovered",frame:"Border around a picture",fraud:"Scam; cheat",fresh:"Newly made",front:"Opposite of back",frost:"Icy coating on grass",fruit:"Apple or pear",funny:"Makes you laugh",games:"Chess and tag, for example",ghost:"Spooky spirit",giant:"Huge being in fairy tales",gifts:"Presents, more than one",girls:"Young females, more than one",given:"Handed over",glass:"See-through window material",globe:"Round model of Earth",glory:"Great fame and honor",goals:"Things scored in soccer",grace:"Elegant movement",grade:"A, B or C mark",grain:"Wheat or rice kernel",grand:"Very impressive",grant:"Give or allow",grape:"Wine fruit",graph:"Chart with lines or bars",grasp:"Hold tightly; understand",grass:"Green lawn cover",grave:"Burial spot",great:"Wonderful",green:"Color of grass",greet:"Say hello to",grief:"Deep sorrow",grill:"Backyard BBQ cooker",grind:"Crush into powder",gross:"Disgusting",group:"Team or bunch",grown:"Fully matured",guard:"Protect; sentry",guess:"Take a stab at an answer",guest:"Visitor at your home",guide:"Leader of a tour",habit:"Regular practice",hands:"You have two, with fingers",happy:"Feeling joyful",harsh:"Rough and severe",heart:"Pumps blood",heavy:"Hard to lift",hedge:"Row of bushes",hence:"For that reason",honey:"Sweet bee product",honor:"Great respect",horse:"Animal you can ride",hotel:"Place to stay on a trip",hours:"Sixty minutes each",house:"Where a family lives",human:"Person",humor:"Funniness",hurry:"Rush",ideal:"Perfect",ideas:"Thoughts, more than one",image:"Picture",imply:"Hint at without saying",index:"Alphabetical list in a book",inner:"Inside",input:"What you type in",irony:"Opposite of what's expected",issue:"Topic; magazine edition",ivory:"Elephant tusk material",jelly:"Wobbly fruit spread",joint:"Knee or elbow",judge:"Court official",juice:"Orange drink",juicy:"Full of tasty liquid",kings:"Male rulers, more than one",knife:"Cutting tool at dinner",knock:"Rap on the door",known:"Familiar; recognized",label:"Tag on clothes",labor:"Hard work",lakes:"Inland bodies of water",lamps:"Light fixtures on tables",lands:"Touches down",large:"Big",laser:"Focused beam of light",later:"After a while",laugh:"Ha ha ha",layer:"One level in a cake",learn:"Gain knowledge",lease:"Rent contract",least:"Smallest amount",leave:"Go away",legal:"Allowed by law",lemon:"Sour yellow fruit",level:"Flat; a floor in a game",light:"Not heavy",limit:"Maximum allowed",linen:"Fabric from flax",lines:"Straight marks",lists:"Grocery notes, more than one",liver:"Organ that filters blood",local:"Nearby",logic:"Reasoning",loose:"Not tight",lover:"Sweetheart",lower:"Move down",loyal:"Faithful",lucky:"Having good fortune",lunch:"Midday meal",magic:"Wizard's tricks",major:"Very important; army rank",maker:"One who creates",march:"Walk in step; spring month",match:"Fire starter; pair",maybe:"Perhaps",mayor:"City leader",meant:"Intended",medal:"Olympic award",media:"News and press",melon:"Big juicy summer fruit",mercy:"Kindness to the defeated",merit:"Worth or value",metal:"Iron or steel",meter:"Basic unit of length",might:"Strength; could",minor:"Small; not an adult",minus:"Take away sign",mixed:"Blended together",model:"Small copy; runway worker",money:"Cash",month:"May or June",moons:"Satellites of planets",moral:"Lesson of a story",motor:"Engine",mount:"Climb up on",mouse:"Small rodent; computer tool",mouth:"You eat with it",movie:"Film at the cinema",music:"Songs and tunes",naive:"Innocent and trusting",names:"What you call people",nerve:"Bundle that carries signals",never:"Not ever",newly:"Just recently",night:"When the moon is out",noble:"Of high rank; honorable",noise:"Loud sound",north:"Up on a map",notes:"Short written messages",novel:"Long book of fiction",nurse:"Hospital caregiver",ocean:"Vast salty water",offer:"Propose; bid",often:"Many times",olive:"Pizza topping, green or black",onion:"Makes you cry when cut",opera:"Sung drama",orbit:"Path around a planet",order:"Command; sequence",other:"Different one",ought:"Should",outer:"Outside",owner:"One who possesses it",paint:"Brush on a wall",panel:"Flat board section",panic:"Sudden fear",paper:"Write on it",party:"Fun gathering",pasta:"Spaghetti or penne",patch:"Fix a hole",paths:"Trails, more than one",pause:"Brief stop",peace:"Calm; no war",pearl:"Gem from an oyster",pears:"Green fruits, more than one",phase:"Stage in a process",phone:"Call on it",photo:"Picture from a camera",piano:"Keys and hammers instrument",piece:"Part of a whole",pilot:"Flies a jet",pitch:"Throw a baseball",pizza:"Cheesy Italian pie",place:"Put down; location",plain:"Simple; flat land",plane:"Flies in the sky",plans:"Ideas for the future",plant:"Grows in soil",plate:"Dinner dish",plays:"Acts on stage, or has fun",plaza:"Open town square",point:"Sharp tip; aim a finger",polar:"Of the North or South Pole",pools:"Places to swim",pound:"Hit hard; sixteen ounces",power:"Strength; electricity",press:"Push down on",price:"Cost tag",pride:"Group of lions; self-respect",prime:"Best; like the number seven",print:"Put ink on paper",prior:"Earlier",prize:"Reward for winning",proof:"Evidence",proud:"Pleased with an achievement",prove:"Show to be true",pulse:"Heartbeat you can feel",punch:"Strike with a fist",pupil:"Student; part of the eye",queen:"Female ruler",quest:"Hero's long search",quick:"Fast",quiet:"Not loud",quite:"Fairly; rather",quote:"Repeat someone's words",radar:"Plane-tracking system",radio:"Listen to songs on it",rains:"Falls from clouds, more than one",raise:"Lift up",rally:"Big public gathering",ranch:"Big cattle farm",range:"Stove; span of values",rapid:"Very fast",ratio:"Comparison of two numbers",reach:"Stretch out to touch",react:"Respond to something",ready:"Prepared",realm:"Kingdom",rebel:"One who fights authority",refer:"Point to; mention",relax:"Take it easy",reply:"Answer back",rider:"One on a horse or bike",ridge:"Long mountain top",rifle:"Long gun",right:"Correct; opposite of left",rigid:"Stiff; not bending",rings:"Wedding bands, more than one",rival:"Competitor",river:"Flowing stream to the sea",roads:"Cars drive on them",roast:"Cook in the oven",robot:"Metal machine helper",rocky:"Full of stones",rooms:"Spaces in a house",rough:"Not smooth",round:"Shaped like a ball",route:"Path to a place",royal:"Fit for a king",rules:"Game guidelines",rural:"Of the countryside",salad:"Bowl of leafy greens",sauce:"Goes on pasta",scale:"Weighs you; fish skin",scare:"Frighten",scene:"Part of a play or movie",scope:"Range, or a rifle sight",score:"Points in a game",scout:"Look around ahead of the group",screw:"Twisted fastener",seats:"Chairs, more than one",sense:"Sight or smell",serve:"Dish out food",seven:"Number after six",shade:"Cool shadowy spot",shake:"Wiggle; milk drink",shall:"Will, in formal talk",shape:"Circle or square",share:"Give some to others",sharp:"Pointy and cutting",sheep:"Woolly farm animal",sheet:"Bed cover",shelf:"Book holder on a wall",shell:"Snail's home",shift:"Move; work period",shine:"Glow brightly",ships:"Large sea vessels",shirt:"Top worn with buttons",shock:"Big surprise",shoot:"Fire; take a photo",shops:"Stores, more than one",shore:"Land by the water",short:"Not tall",shout:"Yell loudly",sight:"Ability to see",signs:"Road posts with words",silly:"Goofy",since:"From then until now",sixth:"Number six in line",sixty:"Six tens",skill:"Ability",skirt:"Garment from waist down",sleep:"Rest at night",slice:"Thin piece of cake",slide:"Playground fun",small:"Tiny",smart:"Clever",smell:"Use your nose",smile:"Happy face curve",smoke:"Rises from a fire",snake:"Slithering reptile",solar:"Of the sun",solid:"Not liquid or gas",solve:"Figure out a puzzle",songs:"Tunes you sing",sorry:"Apologetic",sound:"What you hear",south:"Down on a map",space:"Where the stars are",spare:"Extra; save from harm",speak:"Talk",speed:"How fast you go",spell:"Say letters in order; magic charm",spend:"Use your money",spice:"Pepper or cinnamon",spike:"Sharp point",spine:"Backbone",spite:"Mean feeling to hurt",split:"Break in two",spoke:"Talked; bike wheel rod",sport:"Soccer or tennis",squad:"Small team",stack:"Neat pile",staff:"Workers; musical lines",stage:"Where actors perform",stair:"One step of a flight",stake:"Pointed post; wager",stamp:"Goes on an envelope",stand:"Rise to your feet",stare:"Look at long and hard",stars:"Twinkle in the night sky",start:"Begin",state:"Texas or Ohio",steak:"Grilled beef cut",steam:"Hot water vapor",steel:"Strong iron alloy",steep:"Sharply sloped",steer:"Guide a car",stick:"Twig; glue",stiff:"Hard to bend",still:"Not moving",stock:"Shares in a company",stone:"Rock",stood:"Was on your feet",stops:"Ends moving, more than one",store:"Place to shop",storm:"Thunder and lightning",story:"Tale",stove:"Cooking appliance",strap:"Band on a bag",straw:"Sip through it",strip:"Long narrow piece",stuck:"Unable to move free",study:"Do homework",stuff:"Things",style:"Fashion",sugar:"Sweet white crystals",suite:"Set of hotel rooms",sunny:"Bright with daylight",super:"Great; excellent",sweat:"Perspiration",sweet:"Sugary",swept:"Cleaned with a broom",swift:"Quick",swing:"Playground seat on chains",sword:"Blade for a knight",table:"Dinner furniture",tales:"Stories, more than one",taste:"Flavor on the tongue",teach:"Instruct students",teams:"Groups that play together",tenth:"Number ten in line",tests:"School exams",thank:"Say you are grateful to",their:"Belonging to them",theme:"Main idea",there:"Not here",these:"Those ones near us",thick:"Not thin",thief:"One who steals",thing:"An object",think:"Use your brain",third:"Number three in line",those:"The ones over there",three:"Number after two",threw:"Tossed a ball",throw:"Toss",thumb:"Short, fat finger",tiger:"Striped big cat",tight:"Snug; not loose",timer:"Counts down the minutes",times:"Multiplication sign, or hours",tired:"Sleepy",title:"Name of a book",toast:"Browned bread slice",today:"This very day",token:"Coin for an arcade",tooth:"Chewing part in your mouth",topic:"Subject",torch:"Flaming stick",total:"Sum",touch:"Feel with your fingers",tough:"Hard to chew; strong",tower:"Tall narrow building",trace:"Faint sign left behind",track:"Path for a train",trade:"Swap",trail:"Hiking path",train:"Choo-choo on rails",trait:"Personal quality",treat:"Special goodie",trees:"Tall plants with leaves",trend:"Current fashion",trial:"Court case",tribe:"Group of people with one culture",trick:"Magician's act",tried:"Made an attempt",tries:"Attempts, more than one",troop:"Group of soldiers",truck:"Big hauling vehicle",truly:"Sincerely",trunk:"Elephant's nose",trust:"Rely on someone",truth:"Opposite of a lie",tulip:"Spring bulb flower",twice:"Two times",twist:"Turn and wind",uncle:"Your parent's brother",under:"Beneath",union:"Joining; labor group",unite:"Come together",unity:"Being as one",until:"Up to the time of",upper:"Higher",upset:"Sad or tip over",urban:"Of the city",usage:"How a word is used",usual:"Normal",valid:"Legally acceptable",value:"Worth",vapor:"Mist or steam",vault:"Bank's safe room",venue:"Place for an event",verse:"Poem line",video:"Moving pictures",vigor:"Energy and strength",virus:"Germ that gives you a cold",visit:"Drop in on",vital:"Absolutely necessary",vivid:"Bright and lively",vocal:"Of the voice",voice:"What you speak with",voter:"One who casts a ballot",wagon:"Cart with four wheels",waist:"Middle of the body",walls:"Room dividers",waste:"Trash; use badly",watch:"Wrist timepiece",water:"H2O",weigh:"Find how heavy",weird:"Strange",whale:"Huge sea mammal",wheat:"Grain for flour",wheel:"Round part on a car",where:"Asking about a place",which:"Asking about a choice",while:"During; short time",white:"Color of snow",whole:"Entire",whose:"Asking who owns",width:"How wide",wings:"Birds fly with them",woman:"Adult female",words:"Letters that make meaning",works:"Does a job",world:"The whole globe",worry:"Fret",worse:"More bad",worst:"Most bad",worth:"Value",would:"Past form of will",wound:"Injury; coiled up",write:"Put pen to paper",wrong:"Incorrect",yacht:"Fancy sailboat",years:"Twelve months each",young:"Not old",youth:"Early years of life",zebra:"Striped horse-like animal"},mr=hy.split(" "),gs=new Set(cy.split(" "));mr.forEach(i=>gs.add(i));const Ni={a:1,b:3,c:3,d:2,e:1,f:4,g:2,h:4,i:1,j:8,k:5,l:1,m:3,n:1,o:1,p:3,q:10,r:1,s:1,t:1,u:1,v:4,w:4,x:8,y:4,z:10},Ol="aaaaaaaaabbccddddeeeeeeeeeeeeffgggghhiiiiiiiiijkllllmmnnnnnnooooooooppqrrrrrrssssttttttuuuuvvwwxyyz",ys=6;function gr(i){const e=Math.max(0,Math.floor(i));return{extraDecoys:Math.min(e,3),lookalikes:e>=2?Math.min(e-1,3):0,maxPlays:e<2?6:e<4?5:4,maxHints:e<3?2:e<6?1:0,hintCost:Math.min(20+10*e,60),freeHint:e<3?"full":e<6?"letter":"none"}}function Cc(i){let e=1779033703^i.length;for(let n=0;n<i.length;n++)e=Math.imul(e^i.charCodeAt(n),3432918353),e=e<<13|e>>>19;let t=e>>>0;return()=>{t|=0,t=t+1831565813|0;let n=Math.imul(t^t>>>15,1|t);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}function uo(i,e){const t=i.slice();for(let n=t.length-1;n>0;n--){const s=Math.floor(e()*(n+1));[t[n],t[s]]=[t[s],t[n]]}return t}function dy(i){return Array.from({length:ys},()=>{let e=!1;return Array.from({length:5},()=>{const t=i();return t<.6?null:t<.82?"DL":t<.93?"TL":e?"DL":(e=!0,"DW")})})}function fy(i,e=5,t,n=0){const s=gr(n),r=Cc(i+"|"+e+"|"+s.extraDecoys),a=mr[Math.floor(r()*mr.length)],o=t&&/^[a-z]{5}$/.test(t)?t:a,l=[];for(;l.length<e+s.extraDecoys;)l.push(Ol[Math.floor(r()*Ol.length)]);for(let p=0;p<s.lookalikes;p++)l[p]=o[Math.floor(r()*5)];const c=uo([...o,...l],r).map((p,m)=>({id:m,ch:p})),h=dy(r),u=s.freeHint==="full"?wy(o):s.freeHint==="letter"?`It starts with ${o[0].toUpperCase()}.`:null;return{secret:o,rack:c,pm:h,guesses:[],cur:[],score:0,over:!1,won:!1,message:u?"Spell a 5-letter word. Free hint below.":"Spell a 5-letter word.",tone:"",hints:0,clue:u,reveals:[],level:n,maxPlays:s.maxPlays,maxHints:s.maxHints,hintCost:s.hintCost,pending:null,rejectedAt:-1e9}}const Pc=(i,e)=>i.rack.find(t=>t.id===e),py=i=>i.cur.map(e=>Pc(i,e).ch).join("");function my(i,e){const t=Array(5).fill("miss"),n={};for(let s=0;s<5;s++)i[s]===e[s]?t[s]="hit":n[e[s]]=(n[e[s]]||0)+1;for(let s=0;s<5;s++)t[s]!=="hit"&&n[i[s]]>0&&(t[s]="near",n[i[s]]--);return t}function gy(i,e){let t=0,n=!1;for(let s=0;s<5;s++){let r=Ni[i[s]];e[s]==="DL"&&(r*=2),e[s]==="TL"&&(r*=3),e[s]==="DW"&&(n=!0),t+=r}return n?t*2:t}function yy(i){const e={},t={miss:0,near:1,hit:2};for(const n of i.guesses)for(let s=0;s<5;s++){const r=n.word[s],a=n.res[s];a==="miss"?!i.secret.includes(r)&&!(r in e)&&(e[r]="miss"):(!(r in e)||t[a]>t[e[r]])&&(e[r]=a)}return e}function kc(i,e){i.over||i.cur.length>=5||i.cur.includes(e)||(i.cur.push(e),i.message="",i.tone="",i.pending=null)}function _y(i,e){const t=i.rack.find(n=>n.ch===e&&!i.cur.includes(n.id));t&&kc(i,t.id)}function zl(i){i.cur.pop(),i.message="",i.tone="",i.pending=null}function vy(i){i.cur=[],i.message="",i.tone="",i.pending=null}function by(i){i.rack=uo(i.rack,Math.random)}function xy(i,e){if(i.over||i.cur.length!==5)return null;const t=py(i),n=gs.has(t);if(!n&&i.pending!==t)return i.pending=t,i.rejectedAt=e,i.tone="bad",i.message=`${t.toUpperCase()} isn't a word. PLAY again to try it anyway (0 points), or CLEAR.`,null;const s={word:t,res:my(t,i.secret),pts:n?gy(t,i.pm[i.guesses.length]):0,at:e};i.guesses.push(s),i.score+=s.pts,i.cur=[],i.pending=null;const r=i.maxPlays-i.guesses.length;if(t===i.secret){const a=30*r;i.score+=a,i.over=i.won=!0,i.tone="good",i.message=`Solved! ${s.pts}${a?` + ${a} for plays to spare`:""}.`}else r===0?(i.over=!0,i.tone="bad",i.message=`Out of plays. It was ${i.secret.toUpperCase()}.`):(i.message=`${t.toUpperCase()} ${n?`scores ${s.pts}`:"was a probe: 0 points"}. ${r} play${r>1?"s":""} left.`,i.tone="");return s}const wy=i=>uy[i]??`It starts with ${i[0].toUpperCase()}.`;function Sy(i){if(i.over)return null;if(i.hints>=i.maxHints)return i.message=i.maxHints?"No more hints for this puzzle.":"No hints at this level.",i.tone="bad",null;const e=[0,1,2,3,4].filter(s=>!i.reveals.includes(s)),t=e[Math.floor(Math.random()*e.length)];i.reveals.push(t);const n=i.hintCost;return i.message=`Letter ${t+1} is ${i.secret[t].toUpperCase()} (−${n} points).`,i.hints++,i.score-=n,i.tone="",{pos:t,letter:i.secret[t],cost:n}}const ne={bg:"#120826",empty:"#1e1042",text:"#f2e9ff",dim:"#9d8fc8",good:"#9ff5c7",bad:"#ff8fb0",wood:"#f1dcb0",woodEdge:"#c29a5b",ink:"#2b1b3a",hit:"#27c9a0",hitEdge:"#169378",near:"#f5b83d",nearEdge:"#b8821f",miss:"#3b2f63",missEdge:"#2a2147",DL:"#15667f",TL:"#3b3bb8",DW:"#a3226b"},Re="'Bricolage Grotesque', system-ui, sans-serif",My={wood:[ne.wood,ne.woodEdge,ne.ink],hit:[ne.hit,ne.hitEdge,"#fff"],near:[ne.near,ne.nearEdge,"#2a1d05"],miss:[ne.miss,ne.missEdge,"#c9bfe6"]};function xt(i,e,t,n,s,r){i.beginPath(),i.roundRect(e,t,n,s,r)}function hi(i,e,t,n,s,r,a,o,l={}){const[c,h,u]=My[o];i.save(),i.globalAlpha=l.alpha??1;const p=l.scaleY??1;i.translate(e+n/2,t+s/2),i.scale(1,Math.max(.001,p)),i.translate(-(e+n/2),-(t+s/2)),l.glow&&(i.shadowColor=c,i.shadowBlur=10),i.fillStyle=h,xt(i,e,t+3,n,s-3,6),i.fill(),i.shadowBlur=0,i.fillStyle=c,xt(i,e,t,n,s-4,6),i.fill(),i.fillStyle=u,i.textAlign="center",i.textBaseline="middle",i.font=`800 ${Math.round(s*.5)}px ${Re}`,i.fillText(r.toUpperCase(),e+n/2,t+(s-4)/2+1),i.font=`700 ${Math.max(8,Math.round(s*.2))}px ${Re}`,i.textAlign="right",i.textBaseline="alphabetic",i.fillText(String(a),e+n-5,t+s-9),i.restore()}function Ey(i,e){const t=i.getContext("2d");if(!t)return null;const n=i.width/e,s=i.height/e;return t.setTransform(1,0,0,1,0,0),t.clearRect(0,0,i.width,i.height),t.setTransform(e,0,0,e,0,0),t.fillStyle=ne.bg,t.fillRect(0,0,n,s),{ctx:t,W:n,H:s}}const En=16,Ve=56,un=8,na=En*2+5*Ve+4*un,Bl=En+ys*Ve+(ys-1)*un+84,Dc=90,Lc=360,Uc=450;function Ty(i,e,t,n){for(let r=0;r<ys;r++){const a=En+r*(Ve+un),o=e.guesses[r],l=r>=e.maxPlays,c=r===e.guesses.length&&!e.over&&!l;if(l){for(let u=0;u<5;u++){const p=En+u*(Ve+un);i.fillStyle="#0c0620",xt(i,p,a,Ve,Ve,6),i.fill(),i.save(),xt(i,p,a,Ve,Ve,6),i.clip(),i.strokeStyle="#2a1850",i.lineWidth=2;for(let m=-Ve;m<Ve;m+=10)i.beginPath(),i.moveTo(p+m,a+Ve),i.lineTo(p+m+Ve,a),i.stroke();i.restore()}continue}const h=c?(t-e.rejectedAt)/Uc:2;i.save(),h>=0&&h<1&&i.translate(Math.sin(h*46)*6*(1-h),0);for(let u=0;u<5;u++){const p=En+u*(Ve+un),m=e.pm[r][u];if(i.fillStyle=m?ne[m]:ne.empty,xt(i,p,a,Ve,Ve,6),i.fill(),o){const y=(t-o.at-u*Dc)/Lc,_=o.word[u];y<0?hi(i,p,a,Ve,Ve,_,Ni[_],"wood"):y<1?hi(i,p,a,Ve,Ve,_,Ni[_],y<.5?"wood":o.res[u],{scaleY:Math.abs(Math.cos(Math.PI*y))}):hi(i,p,a,Ve,Ve,_,Ni[_],o.res[u],{glow:n&&o.res[u]==="hit"})}else if(c&&e.cur[u]!==void 0){const y=Pc(e,e.cur[u]).ch;hi(i,p,a,Ve,Ve,y,Ni[y],"wood")}(o||c&&e.cur[u]!==void 0)&&m?(i.fillStyle=ne[m],xt(i,p+3,a+3,20,12,3),i.fill(),i.fillStyle="#fff",i.font=`700 8px ${Re}`,i.textAlign="center",i.textBaseline="middle",i.fillText(m,p+13,a+9.5)):!o&&!(c&&e.cur[u]!==void 0)&&m&&(i.fillStyle="#fff",i.globalAlpha=.9,i.font=`700 10px ${Re}`,i.textAlign="center",i.textBaseline="alphabetic",i.fillText(m,p+Ve/2,a+Ve-8),i.globalAlpha=1)}c&&e.pending&&(i.strokeStyle=ne.bad,i.lineWidth=3,xt(i,En-4,a-4,5*Ve+4*un+8,Ve+8,9),i.stroke()),i.restore()}if(!e.over)for(const r of e.reveals){const a=En+r*(Ve+un),o=En+e.guesses.length*(Ve+un);e.cur[r]===void 0&&(i.strokeStyle=ne.good,i.lineWidth=2,i.setLineDash([5,4]),xt(i,a+1,o+1,Ve-2,Ve-2,6),i.stroke(),i.setLineDash([]),i.fillStyle=ne.good,i.globalAlpha=.55,i.font=`800 28px ${Re}`,i.textAlign="center",i.textBaseline="middle",i.fillText(e.secret[r].toUpperCase(),a+Ve/2,o+Ve/2+1),i.globalAlpha=1)}const s=En+ys*(Ve+un)-un+26;i.textAlign="center",i.textBaseline="middle",i.font=`500 14px ${Re}`,i.fillStyle=e.tone==="good"?ne.good:e.tone==="bad"?ne.bad:ne.dim,i.fillText(e.message,na/2,s),e.clue&&(i.fillStyle=ne.wood,i.font=`500 13px ${Re}`,i.fillText(`Hint: ${e.clue}`,na/2,s+26)),!e.over&&e.hints<e.maxHints&&(i.fillStyle=ne.dim,i.globalAlpha=.7,i.font=`500 12px ${Re}`,i.fillText(`Still stuck? HINT reveals a letter (−${e.hintCost}).`,na/2,s+46),i.globalAlpha=1)}const Ay=(i,e)=>i.guesses.some(t=>e-t.at<4*Dc+Lc+40)||e-i.rejectedAt<Uc+40,Ic=344,Ry=800,dn=18,Cy={x:dn,y:Ry-dn-40,w:Ic-2*dn,h:40};function Py(i,e,t){const n=[];let s="";for(const r of e.split(" ")){const a=s?`${s} ${r}`:r;i.measureText(a).width>t&&s?(n.push(s),s=r):s=a}return s&&n.push(s),n}function ky(i,e,t={}){let n=dn;const s=l=>{i.fillStyle=ne.wood,i.font=`800 13px ${Re}`,i.textAlign="left",i.textBaseline="alphabetic",i.fillText(l,dn,n+12),n+=22},r=(l,c=ne.text)=>{i.fillStyle=c,i.font=`500 13px ${Re}`,i.textAlign="left",i.textBaseline="alphabetic";for(const h of Py(i,l,Ic-2*dn))i.fillText(h,dn,n+12),n+=18;n+=8};i.fillStyle=ne.text,i.font=`800 24px ${Re}`,i.textAlign="left",i.textBaseline="alphabetic",i.fillText("How to win",dn,n+22),n+=38,s("THE GOAL"),r("A secret 5-letter word is hiding in your rack, and in today’s news: it is the blank in one of the headlines under IN THE NEWS. The rack holds its five letters plus extras that are NOT in it. Find it before you run out of plays."),s("EACH PLAY"),r("Tap tiles (or type) to spell a 5-letter word from the rack, then press PLAY. Every tile comes back coloured:");const a=[["S","hit","right letter, right spot"],["T","near","in the word, wrong spot"],["Z","miss","not in the word"]];for(const[l,c,h]of a)hi(i,dn,n,30,30,l,1,c),i.fillStyle=ne.text,i.font=`500 13px ${Re}`,i.textAlign="left",i.textBaseline="middle",i.fillText(h,dn+42,n+14),n+=36;if(n+=4,r("Use the colours to narrow it down. All five green wins. Not a word? PLAY again to try it anyway: it scores 0, but you still see the colours."),s("POINTS"),r("Every play scores its tile values, like Scrabble. Premium squares are scattered at random across the board, and your word scores on the row you play it: DL doubles a letter, TL triples it, DW doubles the word. Win early for +30 per unused play."),s("STUCK?"),r("You start with a free hint under the board. HINT reveals a letter in its spot and costs points, which come off your score.",ne.good),s("EVERY ROUND IS HARDER"),r("A bigger rack, fewer plays, a weaker free hint, and hints that cost more and run out.",ne.near),t.start===!1)return n;const o=Cy;return i.fillStyle=ne.wood,xt(i,o.x,o.y,o.w,o.h,8),i.fill(),i.fillStyle=ne.ink,i.font=`800 14px ${Re}`,i.textAlign="center",i.textBaseline="middle",i.fillText("START PLAYING",o.x+o.w/2,o.y+o.h/2+1),n}async function Dy(i=new Date,e=4500,t=fetch){const n=i.getUTCFullYear(),s=String(i.getUTCMonth()+1).padStart(2,"0"),r=String(i.getUTCDate()).padStart(2,"0"),a=new AbortController,o=setTimeout(()=>a.abort(),e);try{const l=await t(`https://en.wikipedia.org/api/rest_v1/feed/featured/${n}/${s}/${r}`,{signal:a.signal,headers:{Accept:"application/json"}});if(!l.ok)throw new Error(`news feed HTTP ${l.status}`);return Ly(await l.json())}finally{clearTimeout(o)}}function Ly(i){const e=i==null?void 0:i.news;if(!Array.isArray(e))throw new Error("news feed has no stories");const t=e.map(n=>Uy(typeof(n==null?void 0:n.story)=="string"?n.story:"")).filter(n=>n.length>12);if(!t.length)throw new Error("news feed has no usable stories");return t}function Uy(i){return i.replace(/<[^>]*>/g,"").replace(/&nbsp;/g," ").replace(/&amp;/g,"&").replace(/&quot;/g,'"').replace(/&#0?39;|&apos;/g,"'").replace(/&lt;/g,"<").replace(/&gt;/g,">").replace(/&#(\d+);/g,(e,t)=>String.fromCharCode(Number(t))).replace(/\s+/g," ").replace(/\s+([,.;:!?])/g,"$1").trim()}const Iy=new Set("about above after again their there these those where which while would could other under until since still might shall every being among along often first third whose whom whole today three seven eight its than then them they were what when will with have from into over also each both such very least large small early later newly other others times years month weeks right going taken makes made".split(" "));function Ny(i,e){const t=new Set,n=[];return i.forEach((s,r)=>{for(const a of s.match(/[A-Za-z]+/g)??[]){if(a.length!==5)continue;const o=a.toLowerCase();t.has(o)||Iy.has(o)||!e.has(o)||(t.add(o),n.push({word:o,story:r}))}}),n}function Nc(i,e){return i.replace(new RegExp(`\\b${e}\\b`,"gi"),"_____")}function Fy(i,e,t=15){const n=new RegExp(`\\b${e}\\b`,"i").exec(i);if(!n)return"";const s=n.index+e.length;let r=Math.max(0,n.index-t),a=Math.min(i.length,s+t);if(r>0){const o=i.indexOf(" ",r);o>=0&&o<n.index&&(r=o+1)}if(a<i.length){const o=i.lastIndexOf(" ",a);o>s&&(a=o)}return`${r>0?"…":""}${Nc(i.slice(r,a),e)}${a<i.length?"…":""}`}const ia=344,cn=16;function Hl(i,e,t){const n=[];let s="";for(const r of e.split(" ")){const a=s?`${s} ${r}`:r;i.measureText(a).width>t&&s?(n.push(s),s=r):s=a}return s&&n.push(s),n}function Oy(i,e,t){let n=cn;if(i.textBaseline="alphabetic",i.textAlign="left",i.fillStyle=ne.wood,i.font=`800 13px ${Re}`,i.fillText("TODAY’S HEADLINES",cn,n+12),n+=24,!e.stories.length){i.fillStyle=ne.dim,i.font=`500 13px ${Re}`;for(const s of Hl(i,e.status,ia-2*cn))i.fillText(s,cn,n+13),n+=19;return}i.fillStyle=ne.dim,i.font=`500 12px ${Re}`,i.fillText(e.story<0?"Today’s news (this puzzle is from the word list).":e.over?e.won?"Solved: here is where the word came from.":"Out of plays: here is where the word came from.":"The secret word is the blank in one of these.",cn,n+10),n+=24,e.stories.forEach((s,r)=>{const a=r===e.story;i.font=`${a?600:500} 13px ${Re}`;const o=a?e.over?s:Nc(s,e.secret):s,l=Hl(i,o,ia-2*cn-14),c=l.length*18;a&&(i.fillStyle=e.over?e.won?ne.hit:ne.bad:ne.near,i.fillRect(cn,n+1,3,c)),l.forEach((h,u)=>{i.fillStyle=a?ne.text:ne.dim,i.fillText(h,cn+12,n+13+u*18)}),a&&e.over&&(i.fillStyle=e.won?ne.good:ne.bad,i.font=`800 12px ${Re}`,i.fillText(e.secret.toUpperCase(),ia-cn-i.measureText(e.secret.toUpperCase()).width,n+13+l.length*18+2),n+=18),n+=c+12}),i.fillStyle=ne.dim,i.globalAlpha=.6,i.font=`500 10px ${Re}`,i.fillText("via Wikipedia · In the news",cn,t-10),i.globalAlpha=1}const ii=16,ir=8,Gl=36,Vl=344;function Fc(i){const e=i.rack.length,t=Math.ceil(e/2),n=Math.min(56,Math.floor((Vl-2*ii-(t-1)*ir)/t)),s=i.rack.map((h,u)=>({id:h.id,x:ii+u%t*(n+ir),y:ii+Math.floor(u/t)*(n+ir),w:n,h:n})),r=ii+2*n+ir+14,a=6,o=(Vl-2*ii-4*a)/5,c=["play","undo","clear","shuffle","hint"].map((h,u)=>({name:h,x:ii+u*(o+a),y:r,w:o,h:Gl}));return{tiles:s,btns:c,height:r+Gl+ii}}function zy(i,e,t){const n=Fc(e),s=yy(e);for(const a of n.tiles){const o=e.rack.find(h=>h.id===a.id).ch,l=s[o]??"wood",c=e.cur.includes(a.id);hi(i,a.x,a.y-(t===`t${a.id}`?3:0),a.w,a.h,o,Ni[o],l,{alpha:c?.22:1})}const r={play:e.over?"NEW":e.pending?"ANYWAY":"PLAY",undo:"UNDO",clear:"CLEAR",shuffle:"SHUFFLE",hint:"HINT"};for(const a of n.btns){const o=a.name==="play"?e.over||e.cur.length===5:a.name==="shuffle"?!e.over:a.name==="hint"?!e.over&&e.hints<e.maxHints:!e.over&&e.cur.length>0,l=a.name==="play";i.globalAlpha=o?1:.35,i.fillStyle=l?ne.wood:t===a.name&&o?"#4a2d8c":"#2e1a63",xt(i,a.x,a.y,a.w,a.h,8),i.fill(),i.fillStyle=l?ne.ink:ne.text,i.font=`700 11px ${Re}`,i.textAlign="center",i.textBaseline="middle",i.fillText(r[a.name],a.x+a.w/2,a.y+a.h/2+1),i.globalAlpha=1}}function By(i,e,t){const n=Fc(i);for(const s of n.tiles)if(e>=s.x&&e<=s.x+s.w&&t>=s.y&&t<=s.y+s.h&&!i.cur.includes(s.id)&&!i.over)return{type:"tile",id:s.id};for(const s of n.btns)if(e>=s.x&&e<=s.x+s.w&&t>=s.y&&t<=s.y+s.h)return{type:"btn",name:s.name};return null}const Hy=i=>i?i.type==="tile"?`t${i.id}`:i.name:null,Je=360,Ka=800,en=56,Oc=52,Qt=Ka-en-Oc,os=8,Gy=240,hn=[{id:"play",label:"PLAY"},{id:"score",label:"SCORE"},{id:"plays",label:"PLAYS"},{id:"news",label:"IN THE NEWS"},{id:"rules",label:"RULES"}],sa=[{cmd:"play",label:"Play"},{cmd:"score",label:"Score"},{cmd:"plays",label:"Plays"},{cmd:"news",label:"In the news"},{cmd:"rules",label:"Rules"},{cmd:"maximize",label:"Maximize",gap:!0},{cmd:"view",label:"Reset view"},{cmd:"new",label:"New puzzle"},{cmd:"restart",label:"Restart game"}],Wl=(i,e,t)=>e>=i.x&&e<=i.x+i.w&&t>=i.y&&t<=i.y+i.h,Vy=i=>i<.5?4*i*i*i:1-Math.pow(-2*i+2,3)/2;function Wy(i,e){let t=()=>{},n=0,s=0,r=null,a=null,o=null;const l={x:Je-232,y:en-2,w:224,h:sa.length*44+16},c={x:24,y:170,w:Je-48,h:340};function h(){if(r==="menu")return sa.map((w,I)=>({id:"m:"+w.cmd,x:l.x+6,y:l.y+8+I*44+(w.gap,0),w:l.w-12,h:44}));if(r==="result")return[{id:"r:again",x:c.x+16,y:c.y+c.h-64,w:c.w-32-96,h:48},{id:"r:close",x:c.x+c.w-16-88,y:c.y+c.h-64,w:88,h:48}];const d=[{id:"chip",x:10,y:8,w:150,h:40},{id:"menu",x:Je-54,y:8,w:46,h:40},{id:"prev",x:10,y:en+Qt+6,w:64,h:40},{id:"next",x:Je-74,y:en+Qt+6,w:64,h:40}];return hn.forEach((w,I)=>d.push({id:"dot:"+I,x:Je/2-hn.length*14+I*28,y:en+Qt+28,w:28,h:22})),s===1&&d.push({id:"b:new",x:24,y:en+Qt-116,w:Je-48,h:44},{id:"b:restart",x:24,y:en+Qt-60,w:Je-48,h:44}),d}const u=en+Bl;function p(d,w){for(const I of h())if(Wl(I,d,w))return{id:I.id};if(r==="menu"&&!Wl({...l},d,w))return{id:"backdrop"};if(r)return null;if(s===0&&!o){const I=By(i.game,d-os,w-u);if(I)return{id:"rack:"+Hy(I),rack:I}}return null}const m=(d,w,I,P={})=>{d.globalAlpha=P.dim?.35:1,d.fillStyle=P.primary?P.hot?"#f8e8c4":ne.wood:P.hot?"#4a2d8c":"#2e1a63",xt(d,w.x,w.y,w.w,w.h,10),d.fill(),d.fillStyle=P.primary?ne.ink:ne.text,d.font=`700 13px ${Re}`,d.textAlign="center",d.textBaseline="middle",d.fillText(I,w.x+w.w/2,w.y+w.h/2+1),d.globalAlpha=1},y=(d,w,I,P)=>{d.strokeStyle=ne.text,d.lineWidth=3,d.lineCap="round",d.lineJoin="round",d.beginPath(),d.moveTo(w-P*5,I-9),d.lineTo(w+P*5,I),d.lineTo(w-P*5,I+9),d.stroke()},_=(d,w,I)=>{const P=[];let N="";for(const q of w.split(" ")){const W=N?`${N} ${q}`:q;d.measureText(W).width>I&&N?(P.push(N),N=q):N=W}return N&&P.push(N),P};function g(d){const w=i.game,I=a;d.fillStyle=I==="chip"?"#2a1860":"#1e1042",xt(d,10,8,150,40,12),d.fill(),d.textAlign="left",d.textBaseline="alphabetic",d.fillStyle=ne.dim,d.font=`700 9px ${Re}`,d.fillText("SCORE",20,21),d.fillStyle=w.score<0?ne.bad:w.won?ne.good:"#ffd0f4",d.font=`800 24px ${Re}`,d.fillText(String(w.score),20,43),d.fillStyle=ne.text,d.font=`700 12px ${Re}`,d.fillText(`ROUND ${i.round}`,90,25),d.fillStyle=ne.dim,d.font=`500 11px ${Re}`,d.fillText(`Total ${i.banked+w.score}`,90,41),d.fillStyle=ne.dim,d.font=`500 11px ${Re}`,d.textAlign="right",d.fillText(`Play ${Math.min(w.guesses.length+(w.over?0:1),w.maxPlays)} of ${w.maxPlays}`,Je-64,31),d.fillStyle=I==="menu"||r==="menu"?"#4a2d8c":"#2e1a63",xt(d,Je-54,8,46,40,12),d.fill(),d.fillStyle=ne.text;for(const P of[-10,0,10])d.beginPath(),d.arc(Je-31+P,28,2.6,0,7),d.fill()}function f(d){const w=en+Qt;d.fillStyle="#0e0720",d.fillRect(0,w,Je,Oc),d.fillStyle="#2a1850",d.fillRect(0,w,Je,1);for(const[I,P]of[["prev",-1],["next",1]]){const N=h().find(q=>q.id===I)??{x:I==="prev"?10:Je-74,y:w+6,w:64,h:40};d.fillStyle=a===I?"#4a2d8c":"#2e1a63",xt(d,N.x,N.y,N.w,N.h,12),d.fill(),y(d,N.x+N.w/2,N.y+N.h/2,P)}d.fillStyle=ne.text,d.font=`800 12px ${Re}`,d.textAlign="center",d.textBaseline="alphabetic",d.fillText(hn[s].label,Je/2,w+20),hn.forEach((I,P)=>{const N=Je/2-hn.length*14+P*28+14;d.fillStyle=P===s?"#ff5ccb":a==="dot:"+P?"#9d8fc8":"#4a2b86",d.beginPath(),d.arc(N,w+39,P===s?4.5:3.5,0,7),d.fill()})}function M(d,w,I,P){const N=i.game;if(w===0)d.save(),d.translate(os,0),Ty(d,N,I,P),d.restore(),d.save(),d.translate(os,Bl),zy(d,N,a!=null&&a.startsWith("rack:")?a.slice(5):null),d.restore();else if(w===1){const q=N.level,W=gr(q),V=gr(q+1);d.textBaseline="alphabetic",d.textAlign="left",d.fillStyle=ne.dim,d.font=`700 11px ${Re}`,d.fillText("SCORE THIS ROUND",24,34),d.fillStyle=N.score<0?ne.bad:N.won?ne.good:"#ffd0f4",d.font=`800 72px ${Re}`,d.fillText(String(N.score),24,108),d.fillStyle=ne.text,d.font=`700 15px ${Re}`,d.fillText(`Total ${i.banked+N.score}  ·  Round ${i.round}`,24,140);const G=(ve,Ne,Ke,j=!1)=>{d.fillStyle=ne.dim,d.font=`500 13px ${Re}`,d.textAlign="left",d.fillText(Ne,24,ve),d.fillStyle=j?ne.near:ne.text,d.font=`600 13px ${Re}`,d.textAlign="right",d.fillText(Ke,Je-24,ve),d.textAlign="left"};d.fillStyle=ne.wood,d.font=`800 12px ${Re}`,d.fillText("THIS ROUND",24,184),G(208,"Play",`${Math.min(N.guesses.length+(N.over?0:1),N.maxPlays)} of ${N.maxPlays}`),G(230,"Hints used",N.maxHints?`${N.hints} of ${N.maxHints}  (−${N.hintCost} each)`:"none at this level"),G(252,"Rack",`${N.rack.length} tiles`),G(274,"Free hint",W.freeHint==="full"?"full clue":W.freeHint==="letter"?"first letter":"none"),d.fillStyle=ne.wood,d.font=`800 12px ${Re}`,d.fillText("NEXT ROUND IS HARDER",24,322),G(346,"Rack",`${N.rack.length-W.extraDecoys+V.extraDecoys} tiles`,V.extraDecoys>W.extraDecoys),G(368,"Plays",`${V.maxPlays}`,V.maxPlays<W.maxPlays),G(390,"Hints",V.maxHints?`${V.maxHints} × −${V.hintCost}`:"none",V.maxHints<W.maxHints||V.hintCost>W.hintCost),G(412,"Free hint",V.freeHint==="full"?"full clue":V.freeHint==="letter"?"first letter":"none",V.freeHint!==W.freeHint);const ie={x:24,y:Qt-116,w:Je-48,h:44},ue={x:24,y:Qt-60,w:Je-48,h:44};m(d,ie,"NEW PUZZLE",{primary:!0,hot:a==="b:new"}),m(d,ue,"RESTART GAME",{hot:a==="b:restart"})}else if(w===2){d.textBaseline="alphabetic",d.textAlign="left",d.fillStyle=ne.wood,d.font=`800 13px ${Re}`,d.fillText("THE PLAYS",20,30);const q=Math.floor((Qt-60)/20),W=i.entries.slice(-q);W.length||(d.fillStyle=ne.dim,d.font=`500 13px ${Re}`,d.fillText("Nothing yet. Your plays and hints show up here.",20,62)),W.forEach((V,G)=>{const ie=62+G*20;d.fillStyle=ne.dim,d.font=`600 11px ${Re}`,d.fillText(typeof V.ts=="number"?`#${V.ts}`:V.ts,20,ie),d.fillStyle=V.level==="success"?ne.good:V.level==="error"?ne.bad:V.level==="warn"?ne.near:V.level==="debug"?ne.dim:ne.text,d.font=`500 13px ${Re}`;const ue=V.text.length>38?V.text.slice(0,37)+"…":V.text;d.fillText(ue,64,ie)})}else w===3?(d.save(),d.translate(os,0),Oy(d,{stories:[...i.stories],story:i.story,secret:N.secret,over:N.over,won:N.won,status:i.newsStatus},Qt),d.restore()):(d.save(),d.translate(os,0),ky(d,!1,{start:!1}),d.restore())}function A(d){if(r)if(d.fillStyle="rgba(8,3,20,0.62)",d.fillRect(0,0,Je,Ka),r==="menu"){const w=l;d.fillStyle="#12062a",xt(d,w.x,w.y,w.w,w.h,14),d.fill(),d.strokeStyle="#7a3fd0",d.lineWidth=1.5,d.stroke(),sa.forEach((I,P)=>{const N=w.y+8+P*44;a==="m:"+I.cmd&&(d.fillStyle="#2e1a63",xt(d,w.x+6,N,w.w-12,44,8),d.fill()),I.gap&&(d.fillStyle="#3a2370",d.fillRect(w.x+14,N,w.w-28,1)),d.fillStyle=ne.text,d.font=`600 14px ${Re}`,d.textAlign="left",d.textBaseline="middle",d.fillText(I.label,w.x+20,N+23),I.cmd===hn[s].id&&(d.fillStyle="#ff5ccb",d.beginPath(),d.arc(w.x+w.w-22,N+22,4,0,7),d.fill())})}else{const w=c,I=i.game;d.fillStyle="#12062a",xt(d,w.x,w.y,w.w,w.h,18),d.fill(),d.strokeStyle=I.won?ne.hit:"#ff5ccb",d.lineWidth=2,d.stroke(),d.textAlign="center",d.textBaseline="alphabetic",d.fillStyle=I.won?ne.good:ne.bad,d.font=`800 24px ${Re}`,d.fillText(I.won?"SOLVED!":"OUT OF PLAYS",Je/2,w.y+44);const P=40,N=Je/2-(5*P+4*6)/2;for(let V=0;V<5;V++)hi(d,N+V*(P+6),w.y+62,P,P,I.secret[V],1,I.won?"hit":"near");d.fillStyle=ne.text,d.font=`700 15px ${Re}`,d.fillText(`${I.score} points this round`,Je/2,w.y+134),d.fillStyle=ne.dim,d.font=`500 13px ${Re}`,d.fillText(`Total ${i.banked+I.score} · Round ${i.round}`,Je/2,w.y+154),i.story>=0&&i.stories[i.story]?(d.fillStyle=ne.wood,d.font=`500 12px ${Re}`,d.textAlign="left",_(d,i.stories[i.story],w.w-40).slice(0,5).forEach((V,G)=>d.fillText(V,w.x+20,w.y+182+G*17))):(d.fillStyle=ne.dim,d.font=`500 12px ${Re}`,d.textAlign="center",d.fillText(I.won?"Nicely done. The next round is harder.":"The word is above. Try the next one.",Je/2,w.y+190));const[q,W]=h();m(d,q,"PLAY AGAIN",{primary:!0,hot:a==="r:again"}),m(d,W,"CLOSE",{hot:a==="r:close"})}}const b=new oy({mode:"world",paint:(d,{dpr:w,glow:I})=>{const P=Ey(d,w);if(!P)return;const{ctx:N}=P,q=performance.now();if(g(N),N.save(),N.beginPath(),N.rect(0,en,Je,Qt),N.clip(),N.translate(0,en),o){const W=Math.min(1,(q-o.t0)/Gy),V=Vy(W),G=o.to>o.from?1:-1;N.save(),N.translate(-G*V*Je,0),M(N,o.from,q,I),N.restore(),N.save(),N.translate(G*(1-V)*Je,0),M(N,o.to,q,I),N.restore(),W>=1&&(o=null)}else M(N,s,q,I);N.restore(),f(N),A(N)}}),O=()=>!!o||s===0&&Ay(i.game,performance.now()),R=()=>{t(),n=O()?requestAnimationFrame(R):0},T=()=>{t(),!n&&O()&&(n=requestAnimationFrame(R))},C=ly(b,Je,Ka,{attach:d=>{t=d},dispose:()=>{cancelAnimationFrame(n),t=()=>{},b.dispose()}}),S=(d,w=!1)=>{const I=(d%hn.length+hn.length)%hn.length;I===s&&!o||(w||matchMedia("(prefers-reduced-motion: reduce)").matches?(o=null,s=I):(o={from:s,to:I,t0:performance.now()},s=I),T())};return C.goto=S,C.next=()=>S(s+1),C.prev=()=>S(s-1),C.open=d=>{r=d,T()},C.close=()=>{r=null,T()},C.redraw=T,Object.defineProperty(C,"page",{get:()=>s}),Object.defineProperty(C,"popup",{get:()=>r}),C.pointer=d=>{if(d.kind==="wheel")return e.onZoom(d.deltaY),null;if(d.kind==="leave")return a&&(a=null,T()),null;if(d.x<0)return null;const w=p(d.x,d.y),I=(w==null?void 0:w.id)??null;if(d.kind==="move")return I!==a&&(a=I,T()),I&&I!=="backdrop"?"pointer":null;if(d.kind!=="click"||!w)return null;const P=w.id;return w.rack?(e.onRack(w.rack),"pointer"):P==="backdrop"?(C.close(),null):P==="chip"?(S(1),"pointer"):P==="menu"?(C.open("menu"),"pointer"):P==="prev"?(C.prev(),"pointer"):P==="next"?(C.next(),"pointer"):P.startsWith("dot:")?(S(Number(P.slice(4))),"pointer"):P==="b:new"?(e.onMenu("new"),"pointer"):P==="b:restart"?(e.onMenu("restart"),"pointer"):P.startsWith("m:")?(C.close(),e.onMenu(P.slice(2)),"pointer"):P==="r:again"?(C.close(),e.onAgain(),"pointer"):P==="r:close"?(C.close(),"pointer"):null},C}function Xy(i,e,t,n=()=>{}){const s=Number(i.get("decoys")??5);let r=i.get("seed")??new Date().toISOString().slice(0,10);const a=i.get("news")==="1"||i.get("news")!=="0"&&!i.has("seed"),o=new Date().toISOString().slice(0,10);let l=[],c=[],h=0,u=-1,p=a?"Loading today’s headlines…":"Headlines are off for this fixed puzzle (?seed= / ?news=0).",m=1,y=0,_=0,g=[];function f(T){u=T?T.story:-1;const C=fy(r,s,T==null?void 0:T.word,Math.max(0,m-1));return T&&l[T.story]&&C.level<3&&(C.clue=Fy(l[T.story],T.word)||C.clue),C}let M=f(void 0);const A=T=>{g=[...g,T]};function b(T=!0){r=`${Date.now()}-${Math.random()}`,T&&(y+=M.score),m++,_=0,M=f(c.length?c[h++%c.length]:void 0),A({ts:"··",level:"debug",text:`—— round ${m} ——`}),e()}function O(){if(M.over){b();return}const T=xy(M,performance.now());if(T){_++;const C=T.pts===0&&!gs.has(T.word);A({ts:_,level:M.won?"success":M.over?"error":C?"warn":"info",text:`${T.word.toUpperCase()}  ${C?"probe  0":"+"+T.pts}   ${T.res.map(S=>S==="hit"?"■":S==="near"?"◧":"□").join("")}`}),M.over&&u>=0&&A({ts:_,level:"info",text:`${M.secret.toUpperCase()} — ${l[u]}`}),n(),M.over&&t(M.won?"won":"lost")}e()}const R={get game(){return M},get entries(){return g},get round(){return m},get banked(){return y},get stories(){return l},get story(){return u},get newsStatus(){return p},act(T){if(T.type==="tile")kc(M,T.id);else{if(T.name==="play")return O();if(T.name==="undo")zl(M);else if(T.name==="clear")vy(M);else if(T.name==="hint"){const C=Sy(M);C&&A({ts:"hint",level:"warn",text:`HINT  letter ${C.pos+1} is ${C.letter.toUpperCase()}   −${C.cost}`})}else by(M)}e()},letter(T){M.over||(_y(M,T),e())},undo(){zl(M),e()},submit:O,newPuzzle:b,restart(){g=[],m=0,h=0,y=0,b(!1)},async loadNews(T){try{l=await Dy(new Date,4500,T),c=uo(Ny(l,gs),Cc(`news|${o}`)),p="",c.length?!M.guesses.length&&!M.cur.length&&!M.hints&&(M=f(c[h++%c.length])):(p="No usable words in today’s headlines — playing with the built-in word list.",l=[])}catch(C){p="Couldn’t reach today’s headlines — playing with the built-in word list.",l=[],console.info("tilewise2: headlines unavailable",C)}e()}};return a&&R.loadNews(),R}const xr=new URLSearchParams(location.search),zc=matchMedia("(prefers-reduced-motion: reduce)").matches,Ji=matchMedia("(max-width: 720px), (pointer: coarse)").matches,qy=Number(xr.get("curv")??(Ji?0:10)),jy=Number(xr.get("winms")??3200),Yy=!Ji&&!zc&&xr.get("float")!=="0",It=new Xg({container:document.getElementById("stage"),controls:(i,e)=>{const t=new bg(i,e);return t.enableRotate=!1,t.enablePan=!1,t.zoomToCursor=!1,t.minDistance=.9,t.maxDistance=14,t.zoomSpeed=.8,t},cameraPosition:[0,0,5.5],background:Ac,onPanelControl:(i,e)=>{e==="maximize"&&_s()},onPanelActivate:()=>_s(),barStyle:"cockpit",barColors:{bg:"#10062a",bgFocused:"#1a0b3d",line:"#4a2b86",lineFocused:"#ff5ccb",text:"#b79bff",textFocused:"#f2e9ff",box:"#4a2b86",boxFocused:"#7a3fd0",accent:"#ff5ccb",accentText:"#fff0fb",title:"#ff9ee6",titleFocused:"#ffd0f4"}}),fi=$g(It.scene,{reduceMotion:zc}),Nt=Xy(xr,$y,Ky,()=>fi.pulse()),ht=Wy(Nt,{onRack:i=>{ht.popup||Nt.act(i)},onMenu:i=>Bc(i),onAgain:()=>{Nt.newPuzzle(),ht.goto(0,!0)},onZoom:i=>Hc(i)});function $y(){!Nt.game.over&&ht.popup==="result"&&ht.close(),Nt.game.over||fi.warp(!1),ht.redraw()}function Ky(i){const e=Nt.game;i==="won"&&fi.warp(!0),setTimeout(()=>{Nt.game===e&&(fi.warp(!1),ht.goto(0,!0),ht.open("result"))},i==="won"?jy:900)}const Zy=Object.fromEntries(hn.map((i,e)=>[i.id,e]));function Bc(i){i==="view"?wr():i==="maximize"?_s():i==="new"?(Nt.newPuzzle(),ht.goto(0)):i==="restart"?(Nt.restart(),ht.goto(0)):ht.goto(Zy[i])}const Jy="#7a3fd0";It.addPanel({id:"deck",title:"Tilewise",content:ht,position:[0,.05,0],look:{curvature:qy},border:Ji?!1:Jy,controls:["maximize"],movable:!1});const yr=It.panels.get("deck");let Wn=null;function _s(){if(Wn){const e=Wn.back;Wn=null,document.body.classList.remove("maxed"),It.flyTo(e,700);return}const i=It.framePose(["deck"],{margin:.02});i&&(Wn={back:It.getCameraPose()},document.body.classList.add("maxed"),It.flyTo(i,700))}function Hc(i){const e=It.camera.position,t=e.z-yr.group.position.z,n=yr.group.position.z+Math.min(14,Math.max(1.3,t*Math.exp(i*.0012)));Wn=null,document.body.classList.remove("maxed"),It.setCameraPose({position:[e.x,e.y,n],target:[e.x,e.y,n-1]})}const wr=()=>{Wn=null,document.body.classList.remove("maxed");const i=It.framePose(["deck"],{margin:Ji?.02:.22});i&&It.flyTo(i,800)};wr();let ra=null;if(!Ji){const i=document.createElement("canvas");i.width=i.height=128;const e=i.getContext("2d"),t=e.createRadialGradient(64,64,0,64,64,64);t.addColorStop(0,"rgba(255,92,203,0.9)"),t.addColorStop(.45,"rgba(255,92,203,0.25)"),t.addColorStop(1,"rgba(255,92,203,0)"),e.fillStyle=t,e.fillRect(0,0,128,128),ra=new At(new Pt(2.6,1.1).rotateX(-Math.PI/2),new jn({map:new Cn(i),transparent:!0,depthWrite:!1,blending:fs,fog:!1,opacity:.55})),ra.position.set(0,Tc+.02,0),It.scene.add(ra)}let Xl=performance.now();const Gc=i=>{fi.update(Math.min(.05,(i-Xl)/1e3)),Xl=i,Yy&&(yr.group.rotation.y=Math.sin(i/1e3*.3)*.035),It.invalidate(),requestAnimationFrame(Gc)};requestAnimationFrame(Gc);window.addEventListener("keydown",i=>{if(!(i.metaKey||i.ctrlKey||i.altKey)){if(ht.popup){i.key==="Escape"?ht.close():i.key==="Enter"&&ht.popup==="result"&&(i.preventDefault(),Nt.newPuzzle(),ht.close(),ht.goto(0,!0));return}if(i.key==="Escape")Wn?_s():ht.page!==0?ht.goto(0):wr();else if(i.key==="ArrowRight")ht.next();else if(i.key==="ArrowLeft")ht.prev();else{if(ht.page!==0)return;i.key==="Enter"?(i.preventDefault(),Nt.submit()):i.key==="Backspace"?Nt.undo():/^[a-z]$/i.test(i.key)&&Nt.letter(i.key.toLowerCase())}}});window.__tilewise2={stage:It,deck:ht,session:Nt,backdrop:fi,appMode:Ji,frame:wr,command:Bc,panel:yr,toggleMax:_s,zoomBy:Hc,get maxed(){return!!Wn},get warping(){return fi.warping},rules:{VALID:gs,answers:mr,difficulty:gr}};
