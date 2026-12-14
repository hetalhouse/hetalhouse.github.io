var ld=Object.defineProperty;var cd=(i,e,t)=>e in i?ld(i,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):i[e]=t;var Q=(i,e,t)=>cd(i,typeof e!="symbol"?e+"":e,t);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const a of s)if(a.type==="childList")for(const r of a.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function t(s){const a={};return s.integrity&&(a.integrity=s.integrity),s.referrerPolicy&&(a.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?a.credentials="include":s.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function n(s){if(s.ep)return;s.ep=!0;const a=t(s);fetch(s.href,a)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const gl="170",ps={ROTATE:0,DOLLY:1,PAN:2},cs={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},ud=0,fc=1,hd=2,Hu=1,dd=2,Pn=3,On=0,Ht=1,_n=2,si=0,ms=1,hr=2,pc=3,mc=4,fd=5,Mi=100,pd=101,md=102,gd=103,yd=104,vd=200,_d=201,bd=202,xd=203,fo=204,po=205,wd=206,Sd=207,Md=208,Ed=209,Td=210,Ad=211,Rd=212,kd=213,Cd=214,mo=0,go=1,yo=2,_s=3,vo=4,_o=5,bo=6,xo=7,Gu=0,Pd=1,Dd=2,ai=0,Ld=1,Ud=2,Id=3,Nd=4,Fd=5,Od=6,zd=7,Vu=300,bs=301,xs=302,wo=303,So=304,wr=306,Mo=1e3,Ai=1001,Eo=1002,ln=1003,Bd=1004,_a=1005,Zt=1006,Pr=1007,ni=1008,zn=1009,Wu=1010,Xu=1011,Qs=1012,yl=1013,Ni=1014,Un=1015,la=1016,vl=1017,_l=1018,ws=1020,ju=35902,qu=1021,Yu=1022,on=1023,$u=1024,Ku=1025,gs=1026,Ss=1027,Zu=1028,bl=1029,Ju=1030,xl=1031,wl=1033,nr=33776,ir=33777,sr=33778,ar=33779,To=35840,Ao=35841,Ro=35842,ko=35843,Co=36196,Po=37492,Do=37496,Lo=37808,Uo=37809,Io=37810,No=37811,Fo=37812,Oo=37813,zo=37814,Bo=37815,Ho=37816,Go=37817,Vo=37818,Wo=37819,Xo=37820,jo=37821,rr=36492,qo=36494,Yo=36495,Qu=36283,$o=36284,Ko=36285,Zo=36286,Hd=3200,Gd=3201,Vd=0,Wd=1,Qn="",St="srgb",Rs="srgb-linear",Sr="linear",et="srgb",Gi=7680,gc=519,Xd=512,jd=513,qd=514,eh=515,Yd=516,$d=517,Kd=518,Zd=519,yc=35044,vc="300 es",In=2e3,dr=2001;class Bi{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const s=this._listeners[e];if(s!==void 0){const a=s.indexOf(t);a!==-1&&s.splice(a,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const n=this._listeners[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let a=0,r=s.length;a<r;a++)s[a].call(this,e);e.target=null}}}const Tt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let _c=1234567;const Ws=Math.PI/180,ea=180/Math.PI;function ks(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Tt[i&255]+Tt[i>>8&255]+Tt[i>>16&255]+Tt[i>>24&255]+"-"+Tt[e&255]+Tt[e>>8&255]+"-"+Tt[e>>16&15|64]+Tt[e>>24&255]+"-"+Tt[t&63|128]+Tt[t>>8&255]+"-"+Tt[t>>16&255]+Tt[t>>24&255]+Tt[n&255]+Tt[n>>8&255]+Tt[n>>16&255]+Tt[n>>24&255]).toLowerCase()}function Ct(i,e,t){return Math.max(e,Math.min(t,i))}function Sl(i,e){return(i%e+e)%e}function Jd(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Qd(i,e,t){return i!==e?(t-i)/(e-i):0}function Xs(i,e,t){return(1-t)*i+t*e}function ef(i,e,t,n){return Xs(i,e,1-Math.exp(-t*n))}function tf(i,e=1){return e-Math.abs(Sl(i,e*2)-e)}function nf(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function sf(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function af(i,e){return i+Math.floor(Math.random()*(e-i+1))}function rf(i,e){return i+Math.random()*(e-i)}function of(i){return i*(.5-Math.random())}function lf(i){i!==void 0&&(_c=i);let e=_c+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function cf(i){return i*Ws}function uf(i){return i*ea}function hf(i){return(i&i-1)===0&&i!==0}function df(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function ff(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function pf(i,e,t,n,s){const a=Math.cos,r=Math.sin,o=a(t/2),l=r(t/2),c=a((e+n)/2),u=r((e+n)/2),h=a((e-n)/2),d=r((e-n)/2),p=a((n-e)/2),g=r((n-e)/2);switch(s){case"XYX":i.set(o*u,l*h,l*d,o*c);break;case"YZY":i.set(l*d,o*u,l*h,o*c);break;case"ZXZ":i.set(l*h,l*d,o*u,o*c);break;case"XZX":i.set(o*u,l*g,l*p,o*c);break;case"YXY":i.set(l*p,o*u,l*g,o*c);break;case"ZYZ":i.set(l*g,l*p,o*u,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function os(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Pt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const Jo={DEG2RAD:Ws,RAD2DEG:ea,generateUUID:ks,clamp:Ct,euclideanModulo:Sl,mapLinear:Jd,inverseLerp:Qd,lerp:Xs,damp:ef,pingpong:tf,smoothstep:nf,smootherstep:sf,randInt:af,randFloat:rf,randFloatSpread:of,seededRandom:lf,degToRad:cf,radToDeg:uf,isPowerOfTwo:hf,ceilPowerOfTwo:df,floorPowerOfTwo:ff,setQuaternionFromProperEuler:pf,normalize:Pt,denormalize:os};class ze{constructor(e=0,t=0){ze.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Ct(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),a=this.x-e.x,r=this.y-e.y;return this.x=a*n-r*s+e.x,this.y=a*s+r*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ie{constructor(e,t,n,s,a,r,o,l,c){Ie.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,a,r,o,l,c)}set(e,t,n,s,a,r,o,l,c){const u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=a,u[5]=l,u[6]=n,u[7]=r,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,a=this.elements,r=n[0],o=n[3],l=n[6],c=n[1],u=n[4],h=n[7],d=n[2],p=n[5],g=n[8],y=s[0],m=s[3],f=s[6],E=s[1],S=s[4],v=s[7],P=s[2],A=s[5],T=s[8];return a[0]=r*y+o*E+l*P,a[3]=r*m+o*S+l*A,a[6]=r*f+o*v+l*T,a[1]=c*y+u*E+h*P,a[4]=c*m+u*S+h*A,a[7]=c*f+u*v+h*T,a[2]=d*y+p*E+g*P,a[5]=d*m+p*S+g*A,a[8]=d*f+p*v+g*T,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],a=e[3],r=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*r*u-t*o*c-n*a*u+n*o*l+s*a*c-s*r*l}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],a=e[3],r=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=u*r-o*c,d=o*l-u*a,p=c*a-r*l,g=t*h+n*d+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const y=1/g;return e[0]=h*y,e[1]=(s*c-u*n)*y,e[2]=(o*n-s*r)*y,e[3]=d*y,e[4]=(u*t-s*l)*y,e[5]=(s*a-o*t)*y,e[6]=p*y,e[7]=(n*l-c*t)*y,e[8]=(r*t-n*a)*y,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,a,r,o){const l=Math.cos(a),c=Math.sin(a);return this.set(n*l,n*c,-n*(l*r+c*o)+r+e,-s*c,s*l,-s*(-c*r+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Dr.makeScale(e,t)),this}rotate(e){return this.premultiply(Dr.makeRotation(-e)),this}translate(e,t){return this.premultiply(Dr.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Dr=new Ie;function th(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function fr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function mf(){const i=fr("canvas");return i.style.display="block",i}const bc={};function Hs(i){i in bc||(bc[i]=!0,console.warn(i))}function gf(i,e,t){return new Promise(function(n,s){function a(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(a,t);break;default:n()}}setTimeout(a,t)})}function yf(i){const e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function vf(i){const e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const qe={enabled:!0,workingColorSpace:Rs,spaces:{},convert:function(i,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===et&&(i.r=Nn(i.r),i.g=Nn(i.g),i.b=Nn(i.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(i.applyMatrix3(this.spaces[e].toXYZ),i.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===et&&(i.r=ys(i.r),i.g=ys(i.g),i.b=ys(i.b))),i},fromWorkingColorSpace:function(i,e){return this.convert(i,this.workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Qn?Sr:this.spaces[i].transfer},getLuminanceCoefficients:function(i,e=this.workingColorSpace){return i.fromArray(this.spaces[e].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,e,t){return i.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Nn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ys(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}const xc=[.64,.33,.3,.6,.15,.06],wc=[.2126,.7152,.0722],Sc=[.3127,.329],Mc=new Ie().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ec=new Ie().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);qe.define({[Rs]:{primaries:xc,whitePoint:Sc,transfer:Sr,toXYZ:Mc,fromXYZ:Ec,luminanceCoefficients:wc,workingColorSpaceConfig:{unpackColorSpace:St},outputColorSpaceConfig:{drawingBufferColorSpace:St}},[St]:{primaries:xc,whitePoint:Sc,transfer:et,toXYZ:Mc,fromXYZ:Ec,luminanceCoefficients:wc,outputColorSpaceConfig:{drawingBufferColorSpace:St}}});let Vi;class _f{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Vi===void 0&&(Vi=fr("canvas")),Vi.width=e.width,Vi.height=e.height;const n=Vi.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Vi}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=fr("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),a=s.data;for(let r=0;r<a.length;r++)a[r]=Nn(a[r]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Nn(t[n]/255)*255):t[n]=Nn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let bf=0;class nh{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:bf++}),this.uuid=ks(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let a;if(Array.isArray(s)){a=[];for(let r=0,o=s.length;r<o;r++)s[r].isDataTexture?a.push(Lr(s[r].image)):a.push(Lr(s[r]))}else a=Lr(s);n.url=a}return t||(e.images[this.uuid]=n),n}}function Lr(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?_f.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let xf=0;class Ut extends Bi{constructor(e=Ut.DEFAULT_IMAGE,t=Ut.DEFAULT_MAPPING,n=Ai,s=Ai,a=Zt,r=ni,o=on,l=zn,c=Ut.DEFAULT_ANISOTROPY,u=Qn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:xf++}),this.uuid=ks(),this.name="",this.source=new nh(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=a,this.minFilter=r,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ze(0,0),this.repeat=new ze(1,1),this.center=new ze(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ie,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Vu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Mo:e.x=e.x-Math.floor(e.x);break;case Ai:e.x=e.x<0?0:1;break;case Eo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Mo:e.y=e.y-Math.floor(e.y);break;case Ai:e.y=e.y<0?0:1;break;case Eo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Ut.DEFAULT_IMAGE=null;Ut.DEFAULT_MAPPING=Vu;Ut.DEFAULT_ANISOTROPY=1;class mt{constructor(e=0,t=0,n=0,s=1){mt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,a=this.w,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s+r[12]*a,this.y=r[1]*t+r[5]*n+r[9]*s+r[13]*a,this.z=r[2]*t+r[6]*n+r[10]*s+r[14]*a,this.w=r[3]*t+r[7]*n+r[11]*s+r[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,a;const l=e.elements,c=l[0],u=l[4],h=l[8],d=l[1],p=l[5],g=l[9],y=l[2],m=l[6],f=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-y)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+y)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const S=(c+1)/2,v=(p+1)/2,P=(f+1)/2,A=(u+d)/4,T=(h+y)/4,k=(g+m)/4;return S>v&&S>P?S<.01?(n=0,s=.707106781,a=.707106781):(n=Math.sqrt(S),s=A/n,a=T/n):v>P?v<.01?(n=.707106781,s=0,a=.707106781):(s=Math.sqrt(v),n=A/s,a=k/s):P<.01?(n=.707106781,s=.707106781,a=0):(a=Math.sqrt(P),n=T/a,s=k/a),this.set(n,s,a,t),this}let E=Math.sqrt((m-g)*(m-g)+(h-y)*(h-y)+(d-u)*(d-u));return Math.abs(E)<.001&&(E=1),this.x=(m-g)/E,this.y=(h-y)/E,this.z=(d-u)/E,this.w=Math.acos((c+p+f-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class wf extends Bi{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new mt(0,0,e,t),this.scissorTest=!1,this.viewport=new mt(0,0,e,t);const s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Zt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const a=new Ut(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);a.flipY=!1,a.generateMipmaps=n.generateMipmaps,a.internalFormat=n.internalFormat,this.textures=[];const r=n.count;for(let o=0;o<r;o++)this.textures[o]=a.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,a=this.textures.length;s<a;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new nh(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Fi extends wf{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class ih extends Ut{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=ln,this.minFilter=ln,this.wrapR=Ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Sf extends Ut{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=ln,this.minFilter=ln,this.wrapR=Ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class xn{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,a,r,o){let l=n[s+0],c=n[s+1],u=n[s+2],h=n[s+3];const d=a[r+0],p=a[r+1],g=a[r+2],y=a[r+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h;return}if(o===1){e[t+0]=d,e[t+1]=p,e[t+2]=g,e[t+3]=y;return}if(h!==y||l!==d||c!==p||u!==g){let m=1-o;const f=l*d+c*p+u*g+h*y,E=f>=0?1:-1,S=1-f*f;if(S>Number.EPSILON){const P=Math.sqrt(S),A=Math.atan2(P,f*E);m=Math.sin(m*A)/P,o=Math.sin(o*A)/P}const v=o*E;if(l=l*m+d*v,c=c*m+p*v,u=u*m+g*v,h=h*m+y*v,m===1-o){const P=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=P,c*=P,u*=P,h*=P}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,a,r){const o=n[s],l=n[s+1],c=n[s+2],u=n[s+3],h=a[r],d=a[r+1],p=a[r+2],g=a[r+3];return e[t]=o*g+u*h+l*p-c*d,e[t+1]=l*g+u*d+c*h-o*p,e[t+2]=c*g+u*p+o*d-l*h,e[t+3]=u*g-o*h-l*d-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,a=e._z,r=e._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(s/2),h=o(a/2),d=l(n/2),p=l(s/2),g=l(a/2);switch(r){case"XYZ":this._x=d*u*h+c*p*g,this._y=c*p*h-d*u*g,this._z=c*u*g+d*p*h,this._w=c*u*h-d*p*g;break;case"YXZ":this._x=d*u*h+c*p*g,this._y=c*p*h-d*u*g,this._z=c*u*g-d*p*h,this._w=c*u*h+d*p*g;break;case"ZXY":this._x=d*u*h-c*p*g,this._y=c*p*h+d*u*g,this._z=c*u*g+d*p*h,this._w=c*u*h-d*p*g;break;case"ZYX":this._x=d*u*h-c*p*g,this._y=c*p*h+d*u*g,this._z=c*u*g-d*p*h,this._w=c*u*h+d*p*g;break;case"YZX":this._x=d*u*h+c*p*g,this._y=c*p*h+d*u*g,this._z=c*u*g-d*p*h,this._w=c*u*h-d*p*g;break;case"XZY":this._x=d*u*h-c*p*g,this._y=c*p*h-d*u*g,this._z=c*u*g+d*p*h,this._w=c*u*h+d*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],a=t[8],r=t[1],o=t[5],l=t[9],c=t[2],u=t[6],h=t[10],d=n+o+h;if(d>0){const p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(u-l)*p,this._y=(a-c)*p,this._z=(r-s)*p}else if(n>o&&n>h){const p=2*Math.sqrt(1+n-o-h);this._w=(u-l)/p,this._x=.25*p,this._y=(s+r)/p,this._z=(a+c)/p}else if(o>h){const p=2*Math.sqrt(1+o-n-h);this._w=(a-c)/p,this._x=(s+r)/p,this._y=.25*p,this._z=(l+u)/p}else{const p=2*Math.sqrt(1+h-n-o);this._w=(r-s)/p,this._x=(a+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ct(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,a=e._z,r=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+r*o+s*c-a*l,this._y=s*u+r*l+a*o-n*c,this._z=a*u+r*c+n*l-s*o,this._w=r*u-n*o-s*l-a*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,s=this._y,a=this._z,r=this._w;let o=r*e._w+n*e._x+s*e._y+a*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=r,this._x=n,this._y=s,this._z=a,this;const l=1-o*o;if(l<=Number.EPSILON){const p=1-t;return this._w=p*r+t*this._w,this._x=p*n+t*this._x,this._y=p*s+t*this._y,this._z=p*a+t*this._z,this.normalize(),this}const c=Math.sqrt(l),u=Math.atan2(c,o),h=Math.sin((1-t)*u)/c,d=Math.sin(t*u)/c;return this._w=r*h+this._w*d,this._x=n*h+this._x*d,this._y=s*h+this._y*d,this._z=a*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),a=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class L{constructor(e=0,t=0,n=0){L.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Tc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Tc.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,a=e.elements;return this.x=a[0]*t+a[3]*n+a[6]*s,this.y=a[1]*t+a[4]*n+a[7]*s,this.z=a[2]*t+a[5]*n+a[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,a=e.elements,r=1/(a[3]*t+a[7]*n+a[11]*s+a[15]);return this.x=(a[0]*t+a[4]*n+a[8]*s+a[12])*r,this.y=(a[1]*t+a[5]*n+a[9]*s+a[13])*r,this.z=(a[2]*t+a[6]*n+a[10]*s+a[14])*r,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,a=e.x,r=e.y,o=e.z,l=e.w,c=2*(r*s-o*n),u=2*(o*t-a*s),h=2*(a*n-r*t);return this.x=t+l*c+r*h-o*u,this.y=n+l*u+o*c-a*h,this.z=s+l*h+a*u-r*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s,this.y=a[1]*t+a[5]*n+a[9]*s,this.z=a[2]*t+a[6]*n+a[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,a=e.z,r=t.x,o=t.y,l=t.z;return this.x=s*l-a*o,this.y=a*r-n*l,this.z=n*o-s*r,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ur.copy(this).projectOnVector(e),this.sub(Ur)}reflect(e){return this.sub(Ur.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Ct(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ur=new L,Tc=new xn;class ca{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(tn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(tn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=tn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const a=n.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0)for(let r=0,o=a.count;r<o;r++)e.isMesh===!0?e.getVertexPosition(r,tn):tn.fromBufferAttribute(a,r),tn.applyMatrix4(e.matrixWorld),this.expandByPoint(tn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ba.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ba.copy(n.boundingBox)),ba.applyMatrix4(e.matrixWorld),this.union(ba)}const s=e.children;for(let a=0,r=s.length;a<r;a++)this.expandByObject(s[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,tn),tn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Us),xa.subVectors(this.max,Us),Wi.subVectors(e.a,Us),Xi.subVectors(e.b,Us),ji.subVectors(e.c,Us),Xn.subVectors(Xi,Wi),jn.subVectors(ji,Xi),hi.subVectors(Wi,ji);let t=[0,-Xn.z,Xn.y,0,-jn.z,jn.y,0,-hi.z,hi.y,Xn.z,0,-Xn.x,jn.z,0,-jn.x,hi.z,0,-hi.x,-Xn.y,Xn.x,0,-jn.y,jn.x,0,-hi.y,hi.x,0];return!Ir(t,Wi,Xi,ji,xa)||(t=[1,0,0,0,1,0,0,0,1],!Ir(t,Wi,Xi,ji,xa))?!1:(wa.crossVectors(Xn,jn),t=[wa.x,wa.y,wa.z],Ir(t,Wi,Xi,ji,xa))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,tn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(tn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(En[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),En[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),En[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),En[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),En[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),En[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),En[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),En[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(En),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const En=[new L,new L,new L,new L,new L,new L,new L,new L],tn=new L,ba=new ca,Wi=new L,Xi=new L,ji=new L,Xn=new L,jn=new L,hi=new L,Us=new L,xa=new L,wa=new L,di=new L;function Ir(i,e,t,n,s){for(let a=0,r=i.length-3;a<=r;a+=3){di.fromArray(i,a);const o=s.x*Math.abs(di.x)+s.y*Math.abs(di.y)+s.z*Math.abs(di.z),l=e.dot(di),c=t.dot(di),u=n.dot(di);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}const Mf=new ca,Is=new L,Nr=new L;class ua{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Mf.setFromPoints(e).getCenter(n);let s=0;for(let a=0,r=e.length;a<r;a++)s=Math.max(s,n.distanceToSquared(e[a]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Is.subVectors(e,this.center);const t=Is.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Is,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Nr.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Is.copy(e.center).add(Nr)),this.expandByPoint(Is.copy(e.center).sub(Nr))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Tn=new L,Fr=new L,Sa=new L,qn=new L,Or=new L,Ma=new L,zr=new L;class ha{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Tn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Tn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Tn.copy(this.origin).addScaledVector(this.direction,t),Tn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Fr.copy(e).add(t).multiplyScalar(.5),Sa.copy(t).sub(e).normalize(),qn.copy(this.origin).sub(Fr);const a=e.distanceTo(t)*.5,r=-this.direction.dot(Sa),o=qn.dot(this.direction),l=-qn.dot(Sa),c=qn.lengthSq(),u=Math.abs(1-r*r);let h,d,p,g;if(u>0)if(h=r*l-o,d=r*o-l,g=a*u,h>=0)if(d>=-g)if(d<=g){const y=1/u;h*=y,d*=y,p=h*(h+r*d+2*o)+d*(r*h+d+2*l)+c}else d=a,h=Math.max(0,-(r*d+o)),p=-h*h+d*(d+2*l)+c;else d=-a,h=Math.max(0,-(r*d+o)),p=-h*h+d*(d+2*l)+c;else d<=-g?(h=Math.max(0,-(-r*a+o)),d=h>0?-a:Math.min(Math.max(-a,-l),a),p=-h*h+d*(d+2*l)+c):d<=g?(h=0,d=Math.min(Math.max(-a,-l),a),p=d*(d+2*l)+c):(h=Math.max(0,-(r*a+o)),d=h>0?a:Math.min(Math.max(-a,-l),a),p=-h*h+d*(d+2*l)+c);else d=r>0?-a:a,h=Math.max(0,-(r*d+o)),p=-h*h+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Fr).addScaledVector(Sa,d),p}intersectSphere(e,t){Tn.subVectors(e.center,this.origin);const n=Tn.dot(this.direction),s=Tn.dot(Tn)-n*n,a=e.radius*e.radius;if(s>a)return null;const r=Math.sqrt(a-s),o=n-r,l=n+r;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,a,r,o,l;const c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),u>=0?(a=(e.min.y-d.y)*u,r=(e.max.y-d.y)*u):(a=(e.max.y-d.y)*u,r=(e.min.y-d.y)*u),n>r||a>s||((a>n||isNaN(n))&&(n=a),(r<s||isNaN(s))&&(s=r),h>=0?(o=(e.min.z-d.z)*h,l=(e.max.z-d.z)*h):(o=(e.max.z-d.z)*h,l=(e.min.z-d.z)*h),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Tn)!==null}intersectTriangle(e,t,n,s,a){Or.subVectors(t,e),Ma.subVectors(n,e),zr.crossVectors(Or,Ma);let r=this.direction.dot(zr),o;if(r>0){if(s)return null;o=1}else if(r<0)o=-1,r=-r;else return null;qn.subVectors(this.origin,e);const l=o*this.direction.dot(Ma.crossVectors(qn,Ma));if(l<0)return null;const c=o*this.direction.dot(Or.cross(qn));if(c<0||l+c>r)return null;const u=-o*qn.dot(zr);return u<0?null:this.at(u/r,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ut{constructor(e,t,n,s,a,r,o,l,c,u,h,d,p,g,y,m){ut.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,a,r,o,l,c,u,h,d,p,g,y,m)}set(e,t,n,s,a,r,o,l,c,u,h,d,p,g,y,m){const f=this.elements;return f[0]=e,f[4]=t,f[8]=n,f[12]=s,f[1]=a,f[5]=r,f[9]=o,f[13]=l,f[2]=c,f[6]=u,f[10]=h,f[14]=d,f[3]=p,f[7]=g,f[11]=y,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ut().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,s=1/qi.setFromMatrixColumn(e,0).length(),a=1/qi.setFromMatrixColumn(e,1).length(),r=1/qi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*a,t[5]=n[5]*a,t[6]=n[6]*a,t[7]=0,t[8]=n[8]*r,t[9]=n[9]*r,t[10]=n[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,a=e.z,r=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(a),h=Math.sin(a);if(e.order==="XYZ"){const d=r*u,p=r*h,g=o*u,y=o*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=p+g*c,t[5]=d-y*c,t[9]=-o*l,t[2]=y-d*c,t[6]=g+p*c,t[10]=r*l}else if(e.order==="YXZ"){const d=l*u,p=l*h,g=c*u,y=c*h;t[0]=d+y*o,t[4]=g*o-p,t[8]=r*c,t[1]=r*h,t[5]=r*u,t[9]=-o,t[2]=p*o-g,t[6]=y+d*o,t[10]=r*l}else if(e.order==="ZXY"){const d=l*u,p=l*h,g=c*u,y=c*h;t[0]=d-y*o,t[4]=-r*h,t[8]=g+p*o,t[1]=p+g*o,t[5]=r*u,t[9]=y-d*o,t[2]=-r*c,t[6]=o,t[10]=r*l}else if(e.order==="ZYX"){const d=r*u,p=r*h,g=o*u,y=o*h;t[0]=l*u,t[4]=g*c-p,t[8]=d*c+y,t[1]=l*h,t[5]=y*c+d,t[9]=p*c-g,t[2]=-c,t[6]=o*l,t[10]=r*l}else if(e.order==="YZX"){const d=r*l,p=r*c,g=o*l,y=o*c;t[0]=l*u,t[4]=y-d*h,t[8]=g*h+p,t[1]=h,t[5]=r*u,t[9]=-o*u,t[2]=-c*u,t[6]=p*h+g,t[10]=d-y*h}else if(e.order==="XZY"){const d=r*l,p=r*c,g=o*l,y=o*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=d*h+y,t[5]=r*u,t[9]=p*h-g,t[2]=g*h-p,t[6]=o*u,t[10]=y*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Ef,e,Tf)}lookAt(e,t,n){const s=this.elements;return Vt.subVectors(e,t),Vt.lengthSq()===0&&(Vt.z=1),Vt.normalize(),Yn.crossVectors(n,Vt),Yn.lengthSq()===0&&(Math.abs(n.z)===1?Vt.x+=1e-4:Vt.z+=1e-4,Vt.normalize(),Yn.crossVectors(n,Vt)),Yn.normalize(),Ea.crossVectors(Vt,Yn),s[0]=Yn.x,s[4]=Ea.x,s[8]=Vt.x,s[1]=Yn.y,s[5]=Ea.y,s[9]=Vt.y,s[2]=Yn.z,s[6]=Ea.z,s[10]=Vt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,a=this.elements,r=n[0],o=n[4],l=n[8],c=n[12],u=n[1],h=n[5],d=n[9],p=n[13],g=n[2],y=n[6],m=n[10],f=n[14],E=n[3],S=n[7],v=n[11],P=n[15],A=s[0],T=s[4],k=s[8],w=s[12],x=s[1],R=s[5],G=s[9],F=s[13],j=s[2],$=s[6],X=s[10],K=s[14],B=s[3],ae=s[7],de=s[11],we=s[15];return a[0]=r*A+o*x+l*j+c*B,a[4]=r*T+o*R+l*$+c*ae,a[8]=r*k+o*G+l*X+c*de,a[12]=r*w+o*F+l*K+c*we,a[1]=u*A+h*x+d*j+p*B,a[5]=u*T+h*R+d*$+p*ae,a[9]=u*k+h*G+d*X+p*de,a[13]=u*w+h*F+d*K+p*we,a[2]=g*A+y*x+m*j+f*B,a[6]=g*T+y*R+m*$+f*ae,a[10]=g*k+y*G+m*X+f*de,a[14]=g*w+y*F+m*K+f*we,a[3]=E*A+S*x+v*j+P*B,a[7]=E*T+S*R+v*$+P*ae,a[11]=E*k+S*G+v*X+P*de,a[15]=E*w+S*F+v*K+P*we,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],a=e[12],r=e[1],o=e[5],l=e[9],c=e[13],u=e[2],h=e[6],d=e[10],p=e[14],g=e[3],y=e[7],m=e[11],f=e[15];return g*(+a*l*h-s*c*h-a*o*d+n*c*d+s*o*p-n*l*p)+y*(+t*l*p-t*c*d+a*r*d-s*r*p+s*c*u-a*l*u)+m*(+t*c*h-t*o*p-a*r*h+n*r*p+a*o*u-n*c*u)+f*(-s*o*u-t*l*h+t*o*d+s*r*h-n*r*d+n*l*u)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],a=e[3],r=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=e[9],d=e[10],p=e[11],g=e[12],y=e[13],m=e[14],f=e[15],E=h*m*c-y*d*c+y*l*p-o*m*p-h*l*f+o*d*f,S=g*d*c-u*m*c-g*l*p+r*m*p+u*l*f-r*d*f,v=u*y*c-g*h*c+g*o*p-r*y*p-u*o*f+r*h*f,P=g*h*l-u*y*l-g*o*d+r*y*d+u*o*m-r*h*m,A=t*E+n*S+s*v+a*P;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const T=1/A;return e[0]=E*T,e[1]=(y*d*a-h*m*a-y*s*p+n*m*p+h*s*f-n*d*f)*T,e[2]=(o*m*a-y*l*a+y*s*c-n*m*c-o*s*f+n*l*f)*T,e[3]=(h*l*a-o*d*a-h*s*c+n*d*c+o*s*p-n*l*p)*T,e[4]=S*T,e[5]=(u*m*a-g*d*a+g*s*p-t*m*p-u*s*f+t*d*f)*T,e[6]=(g*l*a-r*m*a-g*s*c+t*m*c+r*s*f-t*l*f)*T,e[7]=(r*d*a-u*l*a+u*s*c-t*d*c-r*s*p+t*l*p)*T,e[8]=v*T,e[9]=(g*h*a-u*y*a-g*n*p+t*y*p+u*n*f-t*h*f)*T,e[10]=(r*y*a-g*o*a+g*n*c-t*y*c-r*n*f+t*o*f)*T,e[11]=(u*o*a-r*h*a-u*n*c+t*h*c+r*n*p-t*o*p)*T,e[12]=P*T,e[13]=(u*y*s-g*h*s+g*n*d-t*y*d-u*n*m+t*h*m)*T,e[14]=(g*o*s-r*y*s-g*n*l+t*y*l+r*n*m-t*o*m)*T,e[15]=(r*h*s-u*o*s+u*n*l-t*h*l-r*n*d+t*o*d)*T,this}scale(e){const t=this.elements,n=e.x,s=e.y,a=e.z;return t[0]*=n,t[4]*=s,t[8]*=a,t[1]*=n,t[5]*=s,t[9]*=a,t[2]*=n,t[6]*=s,t[10]*=a,t[3]*=n,t[7]*=s,t[11]*=a,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),a=1-n,r=e.x,o=e.y,l=e.z,c=a*r,u=a*o;return this.set(c*r+n,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+n,u*l-s*r,0,c*l-s*o,u*l+s*r,a*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,a,r){return this.set(1,n,a,0,e,1,r,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,a=t._x,r=t._y,o=t._z,l=t._w,c=a+a,u=r+r,h=o+o,d=a*c,p=a*u,g=a*h,y=r*u,m=r*h,f=o*h,E=l*c,S=l*u,v=l*h,P=n.x,A=n.y,T=n.z;return s[0]=(1-(y+f))*P,s[1]=(p+v)*P,s[2]=(g-S)*P,s[3]=0,s[4]=(p-v)*A,s[5]=(1-(d+f))*A,s[6]=(m+E)*A,s[7]=0,s[8]=(g+S)*T,s[9]=(m-E)*T,s[10]=(1-(d+y))*T,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;let a=qi.set(s[0],s[1],s[2]).length();const r=qi.set(s[4],s[5],s[6]).length(),o=qi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(a=-a),e.x=s[12],e.y=s[13],e.z=s[14],nn.copy(this);const c=1/a,u=1/r,h=1/o;return nn.elements[0]*=c,nn.elements[1]*=c,nn.elements[2]*=c,nn.elements[4]*=u,nn.elements[5]*=u,nn.elements[6]*=u,nn.elements[8]*=h,nn.elements[9]*=h,nn.elements[10]*=h,t.setFromRotationMatrix(nn),n.x=a,n.y=r,n.z=o,this}makePerspective(e,t,n,s,a,r,o=In){const l=this.elements,c=2*a/(t-e),u=2*a/(n-s),h=(t+e)/(t-e),d=(n+s)/(n-s);let p,g;if(o===In)p=-(r+a)/(r-a),g=-2*r*a/(r-a);else if(o===dr)p=-r/(r-a),g=-r*a/(r-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,a,r,o=In){const l=this.elements,c=1/(t-e),u=1/(n-s),h=1/(r-a),d=(t+e)*c,p=(n+s)*u;let g,y;if(o===In)g=(r+a)*h,y=-2*h;else if(o===dr)g=a*h,y=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=y,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const qi=new L,nn=new ut,Ef=new L(0,0,0),Tf=new L(1,1,1),Yn=new L,Ea=new L,Vt=new L,Ac=new ut,Rc=new xn;class Bn{constructor(e=0,t=0,n=0,s=Bn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,a=s[0],r=s[4],o=s[8],l=s[1],c=s[5],u=s[9],h=s[2],d=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(Ct(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-r,a)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ct(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,a),this._z=0);break;case"ZXY":this._x=Math.asin(Ct(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-Ct(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(Ct(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,a)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Ct(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-u,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Ac.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ac,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Rc.setFromEuler(this),this.setFromQuaternion(Rc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Bn.DEFAULT_ORDER="XYZ";class Ml{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Af=0;const kc=new L,Yi=new xn,An=new ut,Ta=new L,Ns=new L,Rf=new L,kf=new xn,Cc=new L(1,0,0),Pc=new L(0,1,0),Dc=new L(0,0,1),Lc={type:"added"},Cf={type:"removed"},$i={type:"childadded",child:null},Br={type:"childremoved",child:null};class It extends Bi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Af++}),this.uuid=ks(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=It.DEFAULT_UP.clone();const e=new L,t=new Bn,n=new xn,s=new L(1,1,1);function a(){n.setFromEuler(t,!1)}function r(){t.setFromQuaternion(n,void 0,!1)}t._onChange(a),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ut},normalMatrix:{value:new Ie}}),this.matrix=new ut,this.matrixWorld=new ut,this.matrixAutoUpdate=It.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=It.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ml,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Yi.setFromAxisAngle(e,t),this.quaternion.multiply(Yi),this}rotateOnWorldAxis(e,t){return Yi.setFromAxisAngle(e,t),this.quaternion.premultiply(Yi),this}rotateX(e){return this.rotateOnAxis(Cc,e)}rotateY(e){return this.rotateOnAxis(Pc,e)}rotateZ(e){return this.rotateOnAxis(Dc,e)}translateOnAxis(e,t){return kc.copy(e).applyQuaternion(this.quaternion),this.position.add(kc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Cc,e)}translateY(e){return this.translateOnAxis(Pc,e)}translateZ(e){return this.translateOnAxis(Dc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(An.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ta.copy(e):Ta.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Ns.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?An.lookAt(Ns,Ta,this.up):An.lookAt(Ta,Ns,this.up),this.quaternion.setFromRotationMatrix(An),s&&(An.extractRotation(s.matrixWorld),Yi.setFromRotationMatrix(An),this.quaternion.premultiply(Yi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Lc),$i.child=e,this.dispatchEvent($i),$i.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Cf),Br.child=e,this.dispatchEvent(Br),Br.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),An.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),An.multiply(e.parent.matrixWorld)),e.applyMatrix4(An),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Lc),$i.child=e,this.dispatchEvent($i),$i.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let a=0,r=s.length;a<r;a++)s[a].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ns,e,Rf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ns,kf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let a=0,r=s.length;a<r;a++)s[a].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function a(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=a(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const h=l[c];a(e.shapes,h)}else a(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(a(e.materials,this.material[l]));s.material=o}else s.material=a(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(a(e.animations,l))}}if(t){const o=r(e.geometries),l=r(e.materials),c=r(e.textures),u=r(e.images),h=r(e.shapes),d=r(e.skeletons),p=r(e.animations),g=r(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function r(o){const l=[];for(const c in o){const u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}}It.DEFAULT_UP=new L(0,1,0);It.DEFAULT_MATRIX_AUTO_UPDATE=!0;It.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const sn=new L,Rn=new L,Hr=new L,kn=new L,Ki=new L,Zi=new L,Uc=new L,Gr=new L,Vr=new L,Wr=new L,Xr=new mt,jr=new mt,qr=new mt;class rn{constructor(e=new L,t=new L,n=new L){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),sn.subVectors(e,t),s.cross(sn);const a=s.lengthSq();return a>0?s.multiplyScalar(1/Math.sqrt(a)):s.set(0,0,0)}static getBarycoord(e,t,n,s,a){sn.subVectors(s,t),Rn.subVectors(n,t),Hr.subVectors(e,t);const r=sn.dot(sn),o=sn.dot(Rn),l=sn.dot(Hr),c=Rn.dot(Rn),u=Rn.dot(Hr),h=r*c-o*o;if(h===0)return a.set(0,0,0),null;const d=1/h,p=(c*l-o*u)*d,g=(r*u-o*l)*d;return a.set(1-p-g,g,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,kn)===null?!1:kn.x>=0&&kn.y>=0&&kn.x+kn.y<=1}static getInterpolation(e,t,n,s,a,r,o,l){return this.getBarycoord(e,t,n,s,kn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,kn.x),l.addScaledVector(r,kn.y),l.addScaledVector(o,kn.z),l)}static getInterpolatedAttribute(e,t,n,s,a,r){return Xr.setScalar(0),jr.setScalar(0),qr.setScalar(0),Xr.fromBufferAttribute(e,t),jr.fromBufferAttribute(e,n),qr.fromBufferAttribute(e,s),r.setScalar(0),r.addScaledVector(Xr,a.x),r.addScaledVector(jr,a.y),r.addScaledVector(qr,a.z),r}static isFrontFacing(e,t,n,s){return sn.subVectors(n,t),Rn.subVectors(e,t),sn.cross(Rn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return sn.subVectors(this.c,this.b),Rn.subVectors(this.a,this.b),sn.cross(Rn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return rn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return rn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,a){return rn.getInterpolation(e,this.a,this.b,this.c,t,n,s,a)}containsPoint(e){return rn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return rn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,a=this.c;let r,o;Ki.subVectors(s,n),Zi.subVectors(a,n),Gr.subVectors(e,n);const l=Ki.dot(Gr),c=Zi.dot(Gr);if(l<=0&&c<=0)return t.copy(n);Vr.subVectors(e,s);const u=Ki.dot(Vr),h=Zi.dot(Vr);if(u>=0&&h<=u)return t.copy(s);const d=l*h-u*c;if(d<=0&&l>=0&&u<=0)return r=l/(l-u),t.copy(n).addScaledVector(Ki,r);Wr.subVectors(e,a);const p=Ki.dot(Wr),g=Zi.dot(Wr);if(g>=0&&p<=g)return t.copy(a);const y=p*c-l*g;if(y<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(Zi,o);const m=u*g-p*h;if(m<=0&&h-u>=0&&p-g>=0)return Uc.subVectors(a,s),o=(h-u)/(h-u+(p-g)),t.copy(s).addScaledVector(Uc,o);const f=1/(m+y+d);return r=y*f,o=d*f,t.copy(n).addScaledVector(Ki,r).addScaledVector(Zi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const sh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},$n={h:0,s:0,l:0},Aa={h:0,s:0,l:0};function Yr(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class Ge{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=St){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,qe.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=qe.workingColorSpace){return this.r=e,this.g=t,this.b=n,qe.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=qe.workingColorSpace){if(e=Sl(e,1),t=Ct(t,0,1),n=Ct(n,0,1),t===0)this.r=this.g=this.b=n;else{const a=n<=.5?n*(1+t):n+t-n*t,r=2*n-a;this.r=Yr(r,a,e+1/3),this.g=Yr(r,a,e),this.b=Yr(r,a,e-1/3)}return qe.toWorkingColorSpace(this,s),this}setStyle(e,t=St){function n(a){a!==void 0&&parseFloat(a)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let a;const r=s[1],o=s[2];switch(r){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,t);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const a=s[1],r=a.length;if(r===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(r===6)return this.setHex(parseInt(a,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=St){const n=sh[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Nn(e.r),this.g=Nn(e.g),this.b=Nn(e.b),this}copyLinearToSRGB(e){return this.r=ys(e.r),this.g=ys(e.g),this.b=ys(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=St){return qe.fromWorkingColorSpace(At.copy(this),e),Math.round(Ct(At.r*255,0,255))*65536+Math.round(Ct(At.g*255,0,255))*256+Math.round(Ct(At.b*255,0,255))}getHexString(e=St){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=qe.workingColorSpace){qe.fromWorkingColorSpace(At.copy(this),t);const n=At.r,s=At.g,a=At.b,r=Math.max(n,s,a),o=Math.min(n,s,a);let l,c;const u=(o+r)/2;if(o===r)l=0,c=0;else{const h=r-o;switch(c=u<=.5?h/(r+o):h/(2-r-o),r){case n:l=(s-a)/h+(s<a?6:0);break;case s:l=(a-n)/h+2;break;case a:l=(n-s)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=qe.workingColorSpace){return qe.fromWorkingColorSpace(At.copy(this),t),e.r=At.r,e.g=At.g,e.b=At.b,e}getStyle(e=St){qe.fromWorkingColorSpace(At.copy(this),e);const t=At.r,n=At.g,s=At.b;return e!==St?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL($n),this.setHSL($n.h+e,$n.s+t,$n.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL($n),e.getHSL(Aa);const n=Xs($n.h,Aa.h,t),s=Xs($n.s,Aa.s,t),a=Xs($n.l,Aa.l,t);return this.setHSL(n,s,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,a=e.elements;return this.r=a[0]*t+a[3]*n+a[6]*s,this.g=a[1]*t+a[4]*n+a[7]*s,this.b=a[2]*t+a[5]*n+a[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const At=new Ge;Ge.NAMES=sh;let Pf=0;class Cs extends Bi{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Pf++}),this.uuid=ks(),this.name="",this.blending=ms,this.side=On,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=fo,this.blendDst=po,this.blendEquation=Mi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ge(0,0,0),this.blendAlpha=0,this.depthFunc=_s,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=gc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Gi,this.stencilZFail=Gi,this.stencilZPass=Gi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ms&&(n.blending=this.blending),this.side!==On&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==fo&&(n.blendSrc=this.blendSrc),this.blendDst!==po&&(n.blendDst=this.blendDst),this.blendEquation!==Mi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==_s&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==gc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Gi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Gi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Gi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(a){const r=[];for(const o in a){const l=a[o];delete l.metadata,r.push(l)}return r}if(t){const a=s(e.textures),r=s(e.images);a.length>0&&(n.textures=a),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let a=0;a!==s;++a)n[a]=t[a].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Pi extends Cs{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bn,this.combine=Gu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const gt=new L,Ra=new ze;class Xt{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=yc,this.updateRanges=[],this.gpuType=Un,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,a=this.itemSize;s<a;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ra.fromBufferAttribute(this,t),Ra.applyMatrix3(e),this.setXY(t,Ra.x,Ra.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)gt.fromBufferAttribute(this,t),gt.applyMatrix3(e),this.setXYZ(t,gt.x,gt.y,gt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)gt.fromBufferAttribute(this,t),gt.applyMatrix4(e),this.setXYZ(t,gt.x,gt.y,gt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)gt.fromBufferAttribute(this,t),gt.applyNormalMatrix(e),this.setXYZ(t,gt.x,gt.y,gt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)gt.fromBufferAttribute(this,t),gt.transformDirection(e),this.setXYZ(t,gt.x,gt.y,gt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=os(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Pt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=os(t,this.array)),t}setX(e,t){return this.normalized&&(t=Pt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=os(t,this.array)),t}setY(e,t){return this.normalized&&(t=Pt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=os(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Pt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=os(t,this.array)),t}setW(e,t){return this.normalized&&(t=Pt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Pt(t,this.array),n=Pt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Pt(t,this.array),n=Pt(n,this.array),s=Pt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,a){return e*=this.itemSize,this.normalized&&(t=Pt(t,this.array),n=Pt(n,this.array),s=Pt(s,this.array),a=Pt(a,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==yc&&(e.usage=this.usage),e}}class ah extends Xt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class rh extends Xt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class cn extends Xt{constructor(e,t,n){super(new Float32Array(e),t,n)}}let Df=0;const qt=new ut,$r=new It,Ji=new L,Wt=new ca,Fs=new ca,xt=new L;class Jt extends Bi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Df++}),this.uuid=ks(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(th(e)?rh:ah)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const a=new Ie().getNormalMatrix(e);n.applyNormalMatrix(a),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return qt.makeRotationFromQuaternion(e),this.applyMatrix4(qt),this}rotateX(e){return qt.makeRotationX(e),this.applyMatrix4(qt),this}rotateY(e){return qt.makeRotationY(e),this.applyMatrix4(qt),this}rotateZ(e){return qt.makeRotationZ(e),this.applyMatrix4(qt),this}translate(e,t,n){return qt.makeTranslation(e,t,n),this.applyMatrix4(qt),this}scale(e,t,n){return qt.makeScale(e,t,n),this.applyMatrix4(qt),this}lookAt(e){return $r.lookAt(e),$r.updateMatrix(),this.applyMatrix4($r.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ji).negate(),this.translate(Ji.x,Ji.y,Ji.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,a=e.length;s<a;s++){const r=e[s];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new cn(n,3))}else{for(let n=0,s=t.count;n<s;n++){const a=e[n];t.setXYZ(n,a.x,a.y,a.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ca);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const a=t[n];Wt.setFromBufferAttribute(a),this.morphTargetsRelative?(xt.addVectors(this.boundingBox.min,Wt.min),this.boundingBox.expandByPoint(xt),xt.addVectors(this.boundingBox.max,Wt.max),this.boundingBox.expandByPoint(xt)):(this.boundingBox.expandByPoint(Wt.min),this.boundingBox.expandByPoint(Wt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ua);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(e){const n=this.boundingSphere.center;if(Wt.setFromBufferAttribute(e),t)for(let a=0,r=t.length;a<r;a++){const o=t[a];Fs.setFromBufferAttribute(o),this.morphTargetsRelative?(xt.addVectors(Wt.min,Fs.min),Wt.expandByPoint(xt),xt.addVectors(Wt.max,Fs.max),Wt.expandByPoint(xt)):(Wt.expandByPoint(Fs.min),Wt.expandByPoint(Fs.max))}Wt.getCenter(n);let s=0;for(let a=0,r=e.count;a<r;a++)xt.fromBufferAttribute(e,a),s=Math.max(s,n.distanceToSquared(xt));if(t)for(let a=0,r=t.length;a<r;a++){const o=t[a],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)xt.fromBufferAttribute(o,c),l&&(Ji.fromBufferAttribute(e,c),xt.add(Ji)),s=Math.max(s,n.distanceToSquared(xt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,a=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Xt(new Float32Array(4*n.count),4));const r=this.getAttribute("tangent"),o=[],l=[];for(let k=0;k<n.count;k++)o[k]=new L,l[k]=new L;const c=new L,u=new L,h=new L,d=new ze,p=new ze,g=new ze,y=new L,m=new L;function f(k,w,x){c.fromBufferAttribute(n,k),u.fromBufferAttribute(n,w),h.fromBufferAttribute(n,x),d.fromBufferAttribute(a,k),p.fromBufferAttribute(a,w),g.fromBufferAttribute(a,x),u.sub(c),h.sub(c),p.sub(d),g.sub(d);const R=1/(p.x*g.y-g.x*p.y);isFinite(R)&&(y.copy(u).multiplyScalar(g.y).addScaledVector(h,-p.y).multiplyScalar(R),m.copy(h).multiplyScalar(p.x).addScaledVector(u,-g.x).multiplyScalar(R),o[k].add(y),o[w].add(y),o[x].add(y),l[k].add(m),l[w].add(m),l[x].add(m))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let k=0,w=E.length;k<w;++k){const x=E[k],R=x.start,G=x.count;for(let F=R,j=R+G;F<j;F+=3)f(e.getX(F+0),e.getX(F+1),e.getX(F+2))}const S=new L,v=new L,P=new L,A=new L;function T(k){P.fromBufferAttribute(s,k),A.copy(P);const w=o[k];S.copy(w),S.sub(P.multiplyScalar(P.dot(w))).normalize(),v.crossVectors(A,w);const R=v.dot(l[k])<0?-1:1;r.setXYZW(k,S.x,S.y,S.z,R)}for(let k=0,w=E.length;k<w;++k){const x=E[k],R=x.start,G=x.count;for(let F=R,j=R+G;F<j;F+=3)T(e.getX(F+0)),T(e.getX(F+1)),T(e.getX(F+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Xt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);const s=new L,a=new L,r=new L,o=new L,l=new L,c=new L,u=new L,h=new L;if(e)for(let d=0,p=e.count;d<p;d+=3){const g=e.getX(d+0),y=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,g),a.fromBufferAttribute(t,y),r.fromBufferAttribute(t,m),u.subVectors(r,a),h.subVectors(s,a),u.cross(h),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,m),o.add(u),l.add(u),c.add(u),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,p=t.count;d<p;d+=3)s.fromBufferAttribute(t,d+0),a.fromBufferAttribute(t,d+1),r.fromBufferAttribute(t,d+2),u.subVectors(r,a),h.subVectors(s,a),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)xt.fromBufferAttribute(e,t),xt.normalize(),e.setXYZ(t,xt.x,xt.y,xt.z)}toNonIndexed(){function e(o,l){const c=o.array,u=o.itemSize,h=o.normalized,d=new c.constructor(l.length*u);let p=0,g=0;for(let y=0,m=l.length;y<m;y++){o.isInterleavedBufferAttribute?p=l[y]*o.data.stride+o.offset:p=l[y]*u;for(let f=0;f<u;f++)d[g++]=c[p++]}return new Xt(d,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Jt,n=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=e(l,n);t.setAttribute(o,c)}const a=this.morphAttributes;for(const o in a){const l=[],c=a[o];for(let u=0,h=c.length;u<h;u++){const d=c[u],p=e(d,n);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let o=0,l=r.length;o<l;o++){const c=r[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const s={};let a=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){const p=c[h];u.push(p.toJSON(e.data))}u.length>0&&(s[l]=u,a=!0)}a&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone(t));const s=e.attributes;for(const c in s){const u=s[c];this.setAttribute(c,u.clone(t))}const a=e.morphAttributes;for(const c in a){const u=[],h=a[c];for(let d=0,p=h.length;d<p;d++)u.push(h[d].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const r=e.groups;for(let c=0,u=r.length;c<u;c++){const h=r[c];this.addGroup(h.start,h.count,h.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Ic=new ut,fi=new ha,ka=new ua,Nc=new L,Ca=new L,Pa=new L,Da=new L,Kr=new L,La=new L,Fc=new L,Ua=new L;class Lt extends It{constructor(e=new Jt,t=new Pi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){const o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(e,t){const n=this.geometry,s=n.attributes.position,a=n.morphAttributes.position,r=n.morphTargetsRelative;t.fromBufferAttribute(s,e);const o=this.morphTargetInfluences;if(a&&o){La.set(0,0,0);for(let l=0,c=a.length;l<c;l++){const u=o[l],h=a[l];u!==0&&(Kr.fromBufferAttribute(h,e),r?La.addScaledVector(Kr,u):La.addScaledVector(Kr.sub(t),u))}t.add(La)}return t}raycast(e,t){const n=this.geometry,s=this.material,a=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ka.copy(n.boundingSphere),ka.applyMatrix4(a),fi.copy(e.ray).recast(e.near),!(ka.containsPoint(fi.origin)===!1&&(fi.intersectSphere(ka,Nc)===null||fi.origin.distanceToSquared(Nc)>(e.far-e.near)**2))&&(Ic.copy(a).invert(),fi.copy(e.ray).applyMatrix4(Ic),!(n.boundingBox!==null&&fi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,fi)))}_computeIntersections(e,t,n){let s;const a=this.geometry,r=this.material,o=a.index,l=a.attributes.position,c=a.attributes.uv,u=a.attributes.uv1,h=a.attributes.normal,d=a.groups,p=a.drawRange;if(o!==null)if(Array.isArray(r))for(let g=0,y=d.length;g<y;g++){const m=d[g],f=r[m.materialIndex],E=Math.max(m.start,p.start),S=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let v=E,P=S;v<P;v+=3){const A=o.getX(v),T=o.getX(v+1),k=o.getX(v+2);s=Ia(this,f,e,n,c,u,h,A,T,k),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const g=Math.max(0,p.start),y=Math.min(o.count,p.start+p.count);for(let m=g,f=y;m<f;m+=3){const E=o.getX(m),S=o.getX(m+1),v=o.getX(m+2);s=Ia(this,r,e,n,c,u,h,E,S,v),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(r))for(let g=0,y=d.length;g<y;g++){const m=d[g],f=r[m.materialIndex],E=Math.max(m.start,p.start),S=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let v=E,P=S;v<P;v+=3){const A=v,T=v+1,k=v+2;s=Ia(this,f,e,n,c,u,h,A,T,k),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const g=Math.max(0,p.start),y=Math.min(l.count,p.start+p.count);for(let m=g,f=y;m<f;m+=3){const E=m,S=m+1,v=m+2;s=Ia(this,r,e,n,c,u,h,E,S,v),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}}function Lf(i,e,t,n,s,a,r,o){let l;if(e.side===Ht?l=n.intersectTriangle(r,a,s,!0,o):l=n.intersectTriangle(s,a,r,e.side===On,o),l===null)return null;Ua.copy(o),Ua.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(Ua);return c<t.near||c>t.far?null:{distance:c,point:Ua.clone(),object:i}}function Ia(i,e,t,n,s,a,r,o,l,c){i.getVertexPosition(o,Ca),i.getVertexPosition(l,Pa),i.getVertexPosition(c,Da);const u=Lf(i,e,t,n,Ca,Pa,Da,Fc);if(u){const h=new L;rn.getBarycoord(Fc,Ca,Pa,Da,h),s&&(u.uv=rn.getInterpolatedAttribute(s,o,l,c,h,new ze)),a&&(u.uv1=rn.getInterpolatedAttribute(a,o,l,c,h,new ze)),r&&(u.normal=rn.getInterpolatedAttribute(r,o,l,c,h,new L),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const d={a:o,b:l,c,normal:new L,materialIndex:0};rn.getNormal(Ca,Pa,Da,d.normal),u.face=d,u.barycoord=h}return u}class da extends Jt{constructor(e=1,t=1,n=1,s=1,a=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:a,depthSegments:r};const o=this;s=Math.floor(s),a=Math.floor(a),r=Math.floor(r);const l=[],c=[],u=[],h=[];let d=0,p=0;g("z","y","x",-1,-1,n,t,e,r,a,0),g("z","y","x",1,-1,n,t,-e,r,a,1),g("x","z","y",1,1,e,n,t,s,r,2),g("x","z","y",1,-1,e,n,-t,s,r,3),g("x","y","z",1,-1,e,t,n,s,a,4),g("x","y","z",-1,-1,e,t,-n,s,a,5),this.setIndex(l),this.setAttribute("position",new cn(c,3)),this.setAttribute("normal",new cn(u,3)),this.setAttribute("uv",new cn(h,2));function g(y,m,f,E,S,v,P,A,T,k,w){const x=v/T,R=P/k,G=v/2,F=P/2,j=A/2,$=T+1,X=k+1;let K=0,B=0;const ae=new L;for(let de=0;de<X;de++){const we=de*R-F;for(let Be=0;Be<$;Be++){const Je=Be*x-G;ae[y]=Je*E,ae[m]=we*S,ae[f]=j,c.push(ae.x,ae.y,ae.z),ae[y]=0,ae[m]=0,ae[f]=A>0?1:-1,u.push(ae.x,ae.y,ae.z),h.push(Be/T),h.push(1-de/k),K+=1}}for(let de=0;de<k;de++)for(let we=0;we<T;we++){const Be=d+we+$*de,Je=d+we+$*(de+1),V=d+(we+1)+$*(de+1),ee=d+(we+1)+$*de;l.push(Be,Je,ee),l.push(Je,V,ee),B+=6}o.addGroup(p,B,w),p+=B,d+=K}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new da(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Ms(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Dt(i){const e={};for(let t=0;t<i.length;t++){const n=Ms(i[t]);for(const s in n)e[s]=n[s]}return e}function Uf(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function oh(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:qe.workingColorSpace}const If={clone:Ms,merge:Dt};var Nf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ff=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Hn extends Cs{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Nf,this.fragmentShader=Ff,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ms(e.uniforms),this.uniformsGroups=Uf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const r=this.uniforms[s].value;r&&r.isTexture?t.uniforms[s]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[s]={type:"m4",value:r.toArray()}:t.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class lh extends It{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ut,this.projectionMatrix=new ut,this.projectionMatrixInverse=new ut,this.coordinateSystem=In}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Kn=new L,Oc=new ze,zc=new ze;class Yt extends lh{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=ea*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Ws*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ea*2*Math.atan(Math.tan(Ws*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Kn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Kn.x,Kn.y).multiplyScalar(-e/Kn.z),Kn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Kn.x,Kn.y).multiplyScalar(-e/Kn.z)}getViewSize(e,t){return this.getViewBounds(e,Oc,zc),t.subVectors(zc,Oc)}setViewOffset(e,t,n,s,a,r){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Ws*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,a=-.5*s;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,c=r.fullHeight;a+=r.offsetX*s/l,t-=r.offsetY*n/c,s*=r.width/l,n*=r.height/c}const o=this.filmOffset;o!==0&&(a+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Qi=-90,es=1;class Of extends It{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Yt(Qi,es,e,t);s.layers=this.layers,this.add(s);const a=new Yt(Qi,es,e,t);a.layers=this.layers,this.add(a);const r=new Yt(Qi,es,e,t);r.layers=this.layers,this.add(r);const o=new Yt(Qi,es,e,t);o.layers=this.layers,this.add(o);const l=new Yt(Qi,es,e,t);l.layers=this.layers,this.add(l);const c=new Yt(Qi,es,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,a,r,o,l]=t;for(const c of t)this.remove(c);if(e===In)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===dr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[a,r,o,l,c,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const y=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,a),e.setRenderTarget(n,1,s),e.render(t,r),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=y,e.setRenderTarget(n,5,s),e.render(t,u),e.setRenderTarget(h,d,p),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class ch extends Ut{constructor(e,t,n,s,a,r,o,l,c,u){e=e!==void 0?e:[],t=t!==void 0?t:bs,super(e,t,n,s,a,r,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class zf extends Fi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new ch(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Zt}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new da(5,5,5),a=new Hn({name:"CubemapFromEquirect",uniforms:Ms(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ht,blending:si});a.uniforms.tEquirect.value=t;const r=new Lt(s,a),o=t.minFilter;return t.minFilter===ni&&(t.minFilter=Zt),new Of(1,10,this).update(e,r),t.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(e,t,n,s){const a=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,n,s);e.setRenderTarget(a)}}const Zr=new L,Bf=new L,Hf=new Ie;class an{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=Zr.subVectors(n,t).cross(Bf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(Zr),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/s;return a<0||a>1?null:t.copy(e.start).addScaledVector(n,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||Hf.getNormalMatrix(e),s=this.coplanarPoint(Zr).applyMatrix4(e),a=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const pi=new ua,Na=new L;class uh{constructor(e=new an,t=new an,n=new an,s=new an,a=new an,r=new an){this.planes=[e,t,n,s,a,r]}set(e,t,n,s,a,r){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(a),o[5].copy(r),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=In){const n=this.planes,s=e.elements,a=s[0],r=s[1],o=s[2],l=s[3],c=s[4],u=s[5],h=s[6],d=s[7],p=s[8],g=s[9],y=s[10],m=s[11],f=s[12],E=s[13],S=s[14],v=s[15];if(n[0].setComponents(l-a,d-c,m-p,v-f).normalize(),n[1].setComponents(l+a,d+c,m+p,v+f).normalize(),n[2].setComponents(l+r,d+u,m+g,v+E).normalize(),n[3].setComponents(l-r,d-u,m-g,v-E).normalize(),n[4].setComponents(l-o,d-h,m-y,v-S).normalize(),t===In)n[5].setComponents(l+o,d+h,m+y,v+S).normalize();else if(t===dr)n[5].setComponents(o,h,y,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),pi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),pi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(pi)}intersectsSprite(e){return pi.center.set(0,0,0),pi.radius=.7071067811865476,pi.applyMatrix4(e.matrixWorld),this.intersectsSphere(pi)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(Na.x=s.normal.x>0?e.max.x:e.min.x,Na.y=s.normal.y>0?e.max.y:e.min.y,Na.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Na)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function hh(){let i=null,e=!1,t=null,n=null;function s(a,r){t(a,r),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){i=a}}}function Gf(i){const e=new WeakMap;function t(o,l){const c=o.array,u=o.usage,h=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,u),o.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:h}}function n(o,l,c){const u=l.array,h=l.updateRanges;if(i.bindBuffer(c,o),h.length===0)i.bufferSubData(c,0,u);else{h.sort((p,g)=>p.start-g.start);let d=0;for(let p=1;p<h.length;p++){const g=h[d],y=h[p];y.start<=g.start+g.count+1?g.count=Math.max(g.count,y.start+y.count-g.start):(++d,h[d]=y)}h.length=d+1;for(let p=0,g=h.length;p<g;p++){const y=h[p];i.bufferSubData(c,y.start*u.BYTES_PER_ELEMENT,u,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function r(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:a,update:r}}class zt extends Jt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const a=e/2,r=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,u=l+1,h=e/o,d=t/l,p=[],g=[],y=[],m=[];for(let f=0;f<u;f++){const E=f*d-r;for(let S=0;S<c;S++){const v=S*h-a;g.push(v,-E,0),y.push(0,0,1),m.push(S/o),m.push(1-f/l)}}for(let f=0;f<l;f++)for(let E=0;E<o;E++){const S=E+c*f,v=E+c*(f+1),P=E+1+c*(f+1),A=E+1+c*f;p.push(S,v,A),p.push(v,P,A)}this.setIndex(p),this.setAttribute("position",new cn(g,3)),this.setAttribute("normal",new cn(y,3)),this.setAttribute("uv",new cn(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new zt(e.width,e.height,e.widthSegments,e.heightSegments)}}var Vf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Wf=`#ifdef USE_ALPHAHASH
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
#endif`,Xf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,jf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,qf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Yf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,$f=`#ifdef USE_AOMAP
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
#endif`,Kf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Zf=`#ifdef USE_BATCHING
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
#endif`,Jf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Qf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ep=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,tp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,np=`#ifdef USE_IRIDESCENCE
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
#endif`,ip=`#ifdef USE_BUMPMAP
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
#endif`,sp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ap=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,rp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,op=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,lp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,cp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,up=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,hp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,dp=`#define PI 3.141592653589793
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
} // validated`,fp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,pp=`vec3 transformedNormal = objectNormal;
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
#endif`,mp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,gp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,yp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,vp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,_p="gl_FragColor = linearToOutputTexel( gl_FragColor );",bp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,xp=`#ifdef USE_ENVMAP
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
#endif`,wp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Sp=`#ifdef USE_ENVMAP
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
#endif`,Mp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ep=`#ifdef USE_ENVMAP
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
#endif`,Tp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ap=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Rp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,kp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Cp=`#ifdef USE_GRADIENTMAP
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
}`,Pp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Dp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Lp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Up=`uniform bool receiveShadow;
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
#endif`,Ip=`#ifdef USE_ENVMAP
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
#endif`,Np=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Fp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Op=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,zp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Bp=`PhysicalMaterial material;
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
#endif`,Hp=`struct PhysicalMaterial {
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
}`,Gp=`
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
#endif`,Vp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Wp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Xp=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,jp=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qp=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Yp=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,$p=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Kp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Zp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Jp=`#if defined( USE_POINTS_UV )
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
#endif`,Qp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,em=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,tm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,nm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,im=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,sm=`#ifdef USE_MORPHTARGETS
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
#endif`,am=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,rm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,om=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,lm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,cm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,um=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,hm=`#ifdef USE_NORMALMAP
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
#endif`,dm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,fm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,pm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,mm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,gm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ym=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,vm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,_m=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,bm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,xm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,wm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Sm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Mm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Em=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Tm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Am=`float getShadowMask() {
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
}`,Rm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,km=`#ifdef USE_SKINNING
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
#endif`,Cm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Pm=`#ifdef USE_SKINNING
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
#endif`,Dm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Lm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Um=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Im=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Nm=`#ifdef USE_TRANSMISSION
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
#endif`,Fm=`#ifdef USE_TRANSMISSION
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
#endif`,Om=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Hm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Gm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Vm=`uniform sampler2D t2D;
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
}`,Wm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Xm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,jm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,qm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ym=`#include <common>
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
}`,$m=`#if DEPTH_PACKING == 3200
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
}`,Km=`#define DISTANCE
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
}`,Zm=`#define DISTANCE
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
}`,Jm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Qm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,eg=`uniform float scale;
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
}`,tg=`uniform vec3 diffuse;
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
}`,ng=`#include <common>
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
}`,ig=`uniform vec3 diffuse;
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
}`,sg=`#define LAMBERT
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
}`,ag=`#define LAMBERT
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
}`,rg=`#define MATCAP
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
}`,og=`#define MATCAP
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
}`,lg=`#define NORMAL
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
}`,cg=`#define NORMAL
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
}`,ug=`#define PHONG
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
}`,hg=`#define PHONG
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
}`,dg=`#define STANDARD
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
}`,fg=`#define STANDARD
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
}`,pg=`#define TOON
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
}`,mg=`#define TOON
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
}`,gg=`uniform float size;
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
}`,yg=`uniform vec3 diffuse;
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
}`,vg=`#include <common>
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
}`,_g=`uniform vec3 color;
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
}`,bg=`uniform float rotation;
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
}`,xg=`uniform vec3 diffuse;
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
}`,Oe={alphahash_fragment:Vf,alphahash_pars_fragment:Wf,alphamap_fragment:Xf,alphamap_pars_fragment:jf,alphatest_fragment:qf,alphatest_pars_fragment:Yf,aomap_fragment:$f,aomap_pars_fragment:Kf,batching_pars_vertex:Zf,batching_vertex:Jf,begin_vertex:Qf,beginnormal_vertex:ep,bsdfs:tp,iridescence_fragment:np,bumpmap_pars_fragment:ip,clipping_planes_fragment:sp,clipping_planes_pars_fragment:ap,clipping_planes_pars_vertex:rp,clipping_planes_vertex:op,color_fragment:lp,color_pars_fragment:cp,color_pars_vertex:up,color_vertex:hp,common:dp,cube_uv_reflection_fragment:fp,defaultnormal_vertex:pp,displacementmap_pars_vertex:mp,displacementmap_vertex:gp,emissivemap_fragment:yp,emissivemap_pars_fragment:vp,colorspace_fragment:_p,colorspace_pars_fragment:bp,envmap_fragment:xp,envmap_common_pars_fragment:wp,envmap_pars_fragment:Sp,envmap_pars_vertex:Mp,envmap_physical_pars_fragment:Ip,envmap_vertex:Ep,fog_vertex:Tp,fog_pars_vertex:Ap,fog_fragment:Rp,fog_pars_fragment:kp,gradientmap_pars_fragment:Cp,lightmap_pars_fragment:Pp,lights_lambert_fragment:Dp,lights_lambert_pars_fragment:Lp,lights_pars_begin:Up,lights_toon_fragment:Np,lights_toon_pars_fragment:Fp,lights_phong_fragment:Op,lights_phong_pars_fragment:zp,lights_physical_fragment:Bp,lights_physical_pars_fragment:Hp,lights_fragment_begin:Gp,lights_fragment_maps:Vp,lights_fragment_end:Wp,logdepthbuf_fragment:Xp,logdepthbuf_pars_fragment:jp,logdepthbuf_pars_vertex:qp,logdepthbuf_vertex:Yp,map_fragment:$p,map_pars_fragment:Kp,map_particle_fragment:Zp,map_particle_pars_fragment:Jp,metalnessmap_fragment:Qp,metalnessmap_pars_fragment:em,morphinstance_vertex:tm,morphcolor_vertex:nm,morphnormal_vertex:im,morphtarget_pars_vertex:sm,morphtarget_vertex:am,normal_fragment_begin:rm,normal_fragment_maps:om,normal_pars_fragment:lm,normal_pars_vertex:cm,normal_vertex:um,normalmap_pars_fragment:hm,clearcoat_normal_fragment_begin:dm,clearcoat_normal_fragment_maps:fm,clearcoat_pars_fragment:pm,iridescence_pars_fragment:mm,opaque_fragment:gm,packing:ym,premultiplied_alpha_fragment:vm,project_vertex:_m,dithering_fragment:bm,dithering_pars_fragment:xm,roughnessmap_fragment:wm,roughnessmap_pars_fragment:Sm,shadowmap_pars_fragment:Mm,shadowmap_pars_vertex:Em,shadowmap_vertex:Tm,shadowmask_pars_fragment:Am,skinbase_vertex:Rm,skinning_pars_vertex:km,skinning_vertex:Cm,skinnormal_vertex:Pm,specularmap_fragment:Dm,specularmap_pars_fragment:Lm,tonemapping_fragment:Um,tonemapping_pars_fragment:Im,transmission_fragment:Nm,transmission_pars_fragment:Fm,uv_pars_fragment:Om,uv_pars_vertex:zm,uv_vertex:Bm,worldpos_vertex:Hm,background_vert:Gm,background_frag:Vm,backgroundCube_vert:Wm,backgroundCube_frag:Xm,cube_vert:jm,cube_frag:qm,depth_vert:Ym,depth_frag:$m,distanceRGBA_vert:Km,distanceRGBA_frag:Zm,equirect_vert:Jm,equirect_frag:Qm,linedashed_vert:eg,linedashed_frag:tg,meshbasic_vert:ng,meshbasic_frag:ig,meshlambert_vert:sg,meshlambert_frag:ag,meshmatcap_vert:rg,meshmatcap_frag:og,meshnormal_vert:lg,meshnormal_frag:cg,meshphong_vert:ug,meshphong_frag:hg,meshphysical_vert:dg,meshphysical_frag:fg,meshtoon_vert:pg,meshtoon_frag:mg,points_vert:gg,points_frag:yg,shadow_vert:vg,shadow_frag:_g,sprite_vert:bg,sprite_frag:xg},ie={common:{diffuse:{value:new Ge(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ie},alphaMap:{value:null},alphaMapTransform:{value:new Ie},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ie}},envmap:{envMap:{value:null},envMapRotation:{value:new Ie},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ie}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ie}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ie},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ie},normalScale:{value:new ze(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ie},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ie}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ie}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ie}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ge(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ge(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ie},alphaTest:{value:0},uvTransform:{value:new Ie}},sprite:{diffuse:{value:new Ge(16777215)},opacity:{value:1},center:{value:new ze(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ie},alphaMap:{value:null},alphaMapTransform:{value:new Ie},alphaTest:{value:0}}},yn={basic:{uniforms:Dt([ie.common,ie.specularmap,ie.envmap,ie.aomap,ie.lightmap,ie.fog]),vertexShader:Oe.meshbasic_vert,fragmentShader:Oe.meshbasic_frag},lambert:{uniforms:Dt([ie.common,ie.specularmap,ie.envmap,ie.aomap,ie.lightmap,ie.emissivemap,ie.bumpmap,ie.normalmap,ie.displacementmap,ie.fog,ie.lights,{emissive:{value:new Ge(0)}}]),vertexShader:Oe.meshlambert_vert,fragmentShader:Oe.meshlambert_frag},phong:{uniforms:Dt([ie.common,ie.specularmap,ie.envmap,ie.aomap,ie.lightmap,ie.emissivemap,ie.bumpmap,ie.normalmap,ie.displacementmap,ie.fog,ie.lights,{emissive:{value:new Ge(0)},specular:{value:new Ge(1118481)},shininess:{value:30}}]),vertexShader:Oe.meshphong_vert,fragmentShader:Oe.meshphong_frag},standard:{uniforms:Dt([ie.common,ie.envmap,ie.aomap,ie.lightmap,ie.emissivemap,ie.bumpmap,ie.normalmap,ie.displacementmap,ie.roughnessmap,ie.metalnessmap,ie.fog,ie.lights,{emissive:{value:new Ge(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Oe.meshphysical_vert,fragmentShader:Oe.meshphysical_frag},toon:{uniforms:Dt([ie.common,ie.aomap,ie.lightmap,ie.emissivemap,ie.bumpmap,ie.normalmap,ie.displacementmap,ie.gradientmap,ie.fog,ie.lights,{emissive:{value:new Ge(0)}}]),vertexShader:Oe.meshtoon_vert,fragmentShader:Oe.meshtoon_frag},matcap:{uniforms:Dt([ie.common,ie.bumpmap,ie.normalmap,ie.displacementmap,ie.fog,{matcap:{value:null}}]),vertexShader:Oe.meshmatcap_vert,fragmentShader:Oe.meshmatcap_frag},points:{uniforms:Dt([ie.points,ie.fog]),vertexShader:Oe.points_vert,fragmentShader:Oe.points_frag},dashed:{uniforms:Dt([ie.common,ie.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Oe.linedashed_vert,fragmentShader:Oe.linedashed_frag},depth:{uniforms:Dt([ie.common,ie.displacementmap]),vertexShader:Oe.depth_vert,fragmentShader:Oe.depth_frag},normal:{uniforms:Dt([ie.common,ie.bumpmap,ie.normalmap,ie.displacementmap,{opacity:{value:1}}]),vertexShader:Oe.meshnormal_vert,fragmentShader:Oe.meshnormal_frag},sprite:{uniforms:Dt([ie.sprite,ie.fog]),vertexShader:Oe.sprite_vert,fragmentShader:Oe.sprite_frag},background:{uniforms:{uvTransform:{value:new Ie},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Oe.background_vert,fragmentShader:Oe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ie}},vertexShader:Oe.backgroundCube_vert,fragmentShader:Oe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Oe.cube_vert,fragmentShader:Oe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Oe.equirect_vert,fragmentShader:Oe.equirect_frag},distanceRGBA:{uniforms:Dt([ie.common,ie.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Oe.distanceRGBA_vert,fragmentShader:Oe.distanceRGBA_frag},shadow:{uniforms:Dt([ie.lights,ie.fog,{color:{value:new Ge(0)},opacity:{value:1}}]),vertexShader:Oe.shadow_vert,fragmentShader:Oe.shadow_frag}};yn.physical={uniforms:Dt([yn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ie},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ie},clearcoatNormalScale:{value:new ze(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ie},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ie},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ie},sheen:{value:0},sheenColor:{value:new Ge(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ie},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ie},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ie},transmissionSamplerSize:{value:new ze},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ie},attenuationDistance:{value:0},attenuationColor:{value:new Ge(0)},specularColor:{value:new Ge(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ie},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ie},anisotropyVector:{value:new ze},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ie}}]),vertexShader:Oe.meshphysical_vert,fragmentShader:Oe.meshphysical_frag};const Fa={r:0,b:0,g:0},mi=new Bn,wg=new ut;function Sg(i,e,t,n,s,a,r){const o=new Ge(0);let l=a===!0?0:1,c,u,h=null,d=0,p=null;function g(E){let S=E.isScene===!0?E.background:null;return S&&S.isTexture&&(S=(E.backgroundBlurriness>0?t:e).get(S)),S}function y(E){let S=!1;const v=g(E);v===null?f(o,l):v&&v.isColor&&(f(v,1),S=!0);const P=i.xr.getEnvironmentBlendMode();P==="additive"?n.buffers.color.setClear(0,0,0,1,r):P==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(E,S){const v=g(S);v&&(v.isCubeTexture||v.mapping===wr)?(u===void 0&&(u=new Lt(new da(1,1,1),new Hn({name:"BackgroundCubeMaterial",uniforms:Ms(yn.backgroundCube.uniforms),vertexShader:yn.backgroundCube.vertexShader,fragmentShader:yn.backgroundCube.fragmentShader,side:Ht,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(P,A,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),mi.copy(S.backgroundRotation),mi.x*=-1,mi.y*=-1,mi.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(mi.y*=-1,mi.z*=-1),u.material.uniforms.envMap.value=v,u.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(wg.makeRotationFromEuler(mi)),u.material.toneMapped=qe.getTransfer(v.colorSpace)!==et,(h!==v||d!==v.version||p!==i.toneMapping)&&(u.material.needsUpdate=!0,h=v,d=v.version,p=i.toneMapping),u.layers.enableAll(),E.unshift(u,u.geometry,u.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new Lt(new zt(2,2),new Hn({name:"BackgroundMaterial",uniforms:Ms(yn.background.uniforms),vertexShader:yn.background.vertexShader,fragmentShader:yn.background.fragmentShader,side:On,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.toneMapped=qe.getTransfer(v.colorSpace)!==et,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||d!==v.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,h=v,d=v.version,p=i.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null))}function f(E,S){E.getRGB(Fa,oh(i)),n.buffers.color.setClear(Fa.r,Fa.g,Fa.b,S,r)}return{getClearColor:function(){return o},setClearColor:function(E,S=1){o.set(E),l=S,f(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(E){l=E,f(o,l)},render:y,addToRenderList:m}}function Mg(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null);let a=s,r=!1;function o(x,R,G,F,j){let $=!1;const X=h(F,G,R);a!==X&&(a=X,c(a.object)),$=p(x,F,G,j),$&&g(x,F,G,j),j!==null&&e.update(j,i.ELEMENT_ARRAY_BUFFER),($||r)&&(r=!1,v(x,R,G,F),j!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(j).buffer))}function l(){return i.createVertexArray()}function c(x){return i.bindVertexArray(x)}function u(x){return i.deleteVertexArray(x)}function h(x,R,G){const F=G.wireframe===!0;let j=n[x.id];j===void 0&&(j={},n[x.id]=j);let $=j[R.id];$===void 0&&($={},j[R.id]=$);let X=$[F];return X===void 0&&(X=d(l()),$[F]=X),X}function d(x){const R=[],G=[],F=[];for(let j=0;j<t;j++)R[j]=0,G[j]=0,F[j]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:G,attributeDivisors:F,object:x,attributes:{},index:null}}function p(x,R,G,F){const j=a.attributes,$=R.attributes;let X=0;const K=G.getAttributes();for(const B in K)if(K[B].location>=0){const de=j[B];let we=$[B];if(we===void 0&&(B==="instanceMatrix"&&x.instanceMatrix&&(we=x.instanceMatrix),B==="instanceColor"&&x.instanceColor&&(we=x.instanceColor)),de===void 0||de.attribute!==we||we&&de.data!==we.data)return!0;X++}return a.attributesNum!==X||a.index!==F}function g(x,R,G,F){const j={},$=R.attributes;let X=0;const K=G.getAttributes();for(const B in K)if(K[B].location>=0){let de=$[B];de===void 0&&(B==="instanceMatrix"&&x.instanceMatrix&&(de=x.instanceMatrix),B==="instanceColor"&&x.instanceColor&&(de=x.instanceColor));const we={};we.attribute=de,de&&de.data&&(we.data=de.data),j[B]=we,X++}a.attributes=j,a.attributesNum=X,a.index=F}function y(){const x=a.newAttributes;for(let R=0,G=x.length;R<G;R++)x[R]=0}function m(x){f(x,0)}function f(x,R){const G=a.newAttributes,F=a.enabledAttributes,j=a.attributeDivisors;G[x]=1,F[x]===0&&(i.enableVertexAttribArray(x),F[x]=1),j[x]!==R&&(i.vertexAttribDivisor(x,R),j[x]=R)}function E(){const x=a.newAttributes,R=a.enabledAttributes;for(let G=0,F=R.length;G<F;G++)R[G]!==x[G]&&(i.disableVertexAttribArray(G),R[G]=0)}function S(x,R,G,F,j,$,X){X===!0?i.vertexAttribIPointer(x,R,G,j,$):i.vertexAttribPointer(x,R,G,F,j,$)}function v(x,R,G,F){y();const j=F.attributes,$=G.getAttributes(),X=R.defaultAttributeValues;for(const K in $){const B=$[K];if(B.location>=0){let ae=j[K];if(ae===void 0&&(K==="instanceMatrix"&&x.instanceMatrix&&(ae=x.instanceMatrix),K==="instanceColor"&&x.instanceColor&&(ae=x.instanceColor)),ae!==void 0){const de=ae.normalized,we=ae.itemSize,Be=e.get(ae);if(Be===void 0)continue;const Je=Be.buffer,V=Be.type,ee=Be.bytesPerElement,ge=V===i.INT||V===i.UNSIGNED_INT||ae.gpuType===yl;if(ae.isInterleavedBufferAttribute){const se=ae.data,Te=se.stride,ke=ae.offset;if(se.isInstancedInterleavedBuffer){for(let He=0;He<B.locationSize;He++)f(B.location+He,se.meshPerAttribute);x.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let He=0;He<B.locationSize;He++)m(B.location+He);i.bindBuffer(i.ARRAY_BUFFER,Je);for(let He=0;He<B.locationSize;He++)S(B.location+He,we/B.locationSize,V,de,Te*ee,(ke+we/B.locationSize*He)*ee,ge)}else{if(ae.isInstancedBufferAttribute){for(let se=0;se<B.locationSize;se++)f(B.location+se,ae.meshPerAttribute);x.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let se=0;se<B.locationSize;se++)m(B.location+se);i.bindBuffer(i.ARRAY_BUFFER,Je);for(let se=0;se<B.locationSize;se++)S(B.location+se,we/B.locationSize,V,de,we*ee,we/B.locationSize*se*ee,ge)}}else if(X!==void 0){const de=X[K];if(de!==void 0)switch(de.length){case 2:i.vertexAttrib2fv(B.location,de);break;case 3:i.vertexAttrib3fv(B.location,de);break;case 4:i.vertexAttrib4fv(B.location,de);break;default:i.vertexAttrib1fv(B.location,de)}}}}E()}function P(){k();for(const x in n){const R=n[x];for(const G in R){const F=R[G];for(const j in F)u(F[j].object),delete F[j];delete R[G]}delete n[x]}}function A(x){if(n[x.id]===void 0)return;const R=n[x.id];for(const G in R){const F=R[G];for(const j in F)u(F[j].object),delete F[j];delete R[G]}delete n[x.id]}function T(x){for(const R in n){const G=n[R];if(G[x.id]===void 0)continue;const F=G[x.id];for(const j in F)u(F[j].object),delete F[j];delete G[x.id]}}function k(){w(),r=!0,a!==s&&(a=s,c(a.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:k,resetDefaultState:w,dispose:P,releaseStatesOfGeometry:A,releaseStatesOfProgram:T,initAttributes:y,enableAttribute:m,disableUnusedAttributes:E}}function Eg(i,e,t){let n;function s(c){n=c}function a(c,u){i.drawArrays(n,c,u),t.update(u,n,1)}function r(c,u,h){h!==0&&(i.drawArraysInstanced(n,c,u,h),t.update(u,n,h))}function o(c,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,h);let p=0;for(let g=0;g<h;g++)p+=u[g];t.update(p,n,1)}function l(c,u,h,d){if(h===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)r(c[g],u[g],d[g]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,u,0,d,0,h);let g=0;for(let y=0;y<h;y++)g+=u[y]*d[y];t.update(g,n,1)}}this.setMode=s,this.render=a,this.renderInstances=r,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Tg(i,e,t,n){let s;function a(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const T=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(T){return!(T!==on&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(T){const k=T===la&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(T!==zn&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==Un&&!k)}function l(T){if(T==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const h=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),E=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),P=g>0,A=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reverseDepthBuffer:d,maxTextures:p,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:E,maxVaryings:S,maxFragmentUniforms:v,vertexTextures:P,maxSamples:A}}function Ag(i){const e=this;let t=null,n=0,s=!1,a=!1;const r=new an,o=new Ie,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){const p=h.length!==0||d||n!==0||s;return s=d,n=h.length,p},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,p){const g=h.clippingPlanes,y=h.clipIntersection,m=h.clipShadows,f=i.get(h);if(!s||g===null||g.length===0||a&&!m)a?u(null):c();else{const E=a?0:n,S=E*4;let v=f.clippingState||null;l.value=v,v=u(g,d,S,p);for(let P=0;P!==S;++P)v[P]=t[P];f.clippingState=v,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=E}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,d,p,g){const y=h!==null?h.length:0;let m=null;if(y!==0){if(m=l.value,g!==!0||m===null){const f=p+y*4,E=d.matrixWorldInverse;o.getNormalMatrix(E),(m===null||m.length<f)&&(m=new Float32Array(f));for(let S=0,v=p;S!==y;++S,v+=4)r.copy(h[S]).applyMatrix4(E,o),r.normal.toArray(m,v),m[v+3]=r.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,m}}function Rg(i){let e=new WeakMap;function t(r,o){return o===wo?r.mapping=bs:o===So&&(r.mapping=xs),r}function n(r){if(r&&r.isTexture){const o=r.mapping;if(o===wo||o===So)if(e.has(r)){const l=e.get(r).texture;return t(l,r.mapping)}else{const l=r.image;if(l&&l.height>0){const c=new zf(l.height);return c.fromEquirectangularTexture(i,r),e.set(r,c),r.addEventListener("dispose",s),t(c.texture,r.mapping)}else return null}}return r}function s(r){const o=r.target;o.removeEventListener("dispose",s);const l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function a(){e=new WeakMap}return{get:n,dispose:a}}class kg extends lh{constructor(e=-1,t=1,n=1,s=-1,a=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=a,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,a,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let a=n-e,r=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,r=a+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(a,r,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const us=4,Bc=[.125,.215,.35,.446,.526,.582],Ei=20,Jr=new kg,Hc=new Ge;let Qr=null,eo=0,to=0,no=!1;const wi=(1+Math.sqrt(5))/2,ts=1/wi,Gc=[new L(-wi,ts,0),new L(wi,ts,0),new L(-ts,0,wi),new L(ts,0,wi),new L(0,wi,-ts),new L(0,wi,ts),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)];class Vc{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){Qr=this._renderer.getRenderTarget(),eo=this._renderer.getActiveCubeFace(),to=this._renderer.getActiveMipmapLevel(),no=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const a=this._allocateTargets();return a.depthBuffer=!0,this._sceneToCubeUV(e,n,s,a),t>0&&this._blur(a,0,0,t),this._applyPMREM(a),this._cleanup(a),a}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=jc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Xc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Qr,eo,to),this._renderer.xr.enabled=no,e.scissorTest=!1,Oa(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===bs||e.mapping===xs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Qr=this._renderer.getRenderTarget(),eo=this._renderer.getActiveCubeFace(),to=this._renderer.getActiveMipmapLevel(),no=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Zt,minFilter:Zt,generateMipmaps:!1,type:la,format:on,colorSpace:Rs,depthBuffer:!1},s=Wc(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Wc(e,t,n);const{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Cg(a)),this._blurMaterial=Pg(a,e,t)}return s}_compileMaterial(e){const t=new Lt(this._lodPlanes[0],e);this._renderer.compile(t,Jr)}_sceneToCubeUV(e,t,n,s){const o=new Yt(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,d=u.toneMapping;u.getClearColor(Hc),u.toneMapping=ai,u.autoClear=!1;const p=new Pi({name:"PMREM.Background",side:Ht,depthWrite:!1,depthTest:!1}),g=new Lt(new da,p);let y=!1;const m=e.background;m?m.isColor&&(p.color.copy(m),e.background=null,y=!0):(p.color.copy(Hc),y=!0);for(let f=0;f<6;f++){const E=f%3;E===0?(o.up.set(0,l[f],0),o.lookAt(c[f],0,0)):E===1?(o.up.set(0,0,l[f]),o.lookAt(0,c[f],0)):(o.up.set(0,l[f],0),o.lookAt(0,0,c[f]));const S=this._cubeSize;Oa(s,E*S,f>2?S:0,S,S),u.setRenderTarget(s),y&&u.render(g,o),u.render(e,o)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=d,u.autoClear=h,e.background=m}_textureToCubeUV(e,t){const n=this._renderer,s=e.mapping===bs||e.mapping===xs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=jc()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Xc());const a=s?this._cubemapMaterial:this._equirectMaterial,r=new Lt(this._lodPlanes[0],a),o=a.uniforms;o.envMap.value=e;const l=this._cubeSize;Oa(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(r,Jr)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const s=this._lodPlanes.length;for(let a=1;a<s;a++){const r=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),o=Gc[(s-a-1)%Gc.length];this._blur(e,a-1,a,r,o)}t.autoClear=n}_blur(e,t,n,s,a){const r=this._pingPongRenderTarget;this._halfBlur(e,r,t,n,s,"latitudinal",a),this._halfBlur(r,e,n,n,s,"longitudinal",a)}_halfBlur(e,t,n,s,a,r,o){const l=this._renderer,c=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,h=new Lt(this._lodPlanes[s],c),d=c.uniforms,p=this._sizeLods[n]-1,g=isFinite(a)?Math.PI/(2*p):2*Math.PI/(2*Ei-1),y=a/g,m=isFinite(a)?1+Math.floor(u*y):Ei;m>Ei&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ei}`);const f=[];let E=0;for(let T=0;T<Ei;++T){const k=T/y,w=Math.exp(-k*k/2);f.push(w),T===0?E+=w:T<m&&(E+=2*w)}for(let T=0;T<f.length;T++)f[T]=f[T]/E;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=f,d.latitudinal.value=r==="latitudinal",o&&(d.poleAxis.value=o);const{_lodMax:S}=this;d.dTheta.value=g,d.mipInt.value=S-n;const v=this._sizeLods[s],P=3*v*(s>S-us?s-S+us:0),A=4*(this._cubeSize-v);Oa(t,P,A,3*v,2*v),l.setRenderTarget(t),l.render(h,Jr)}}function Cg(i){const e=[],t=[],n=[];let s=i;const a=i-us+1+Bc.length;for(let r=0;r<a;r++){const o=Math.pow(2,s);t.push(o);let l=1/o;r>i-us?l=Bc[r-i+us-1]:r===0&&(l=0),n.push(l);const c=1/(o-2),u=-c,h=1+c,d=[u,u,h,u,h,h,u,u,h,h,u,h],p=6,g=6,y=3,m=2,f=1,E=new Float32Array(y*g*p),S=new Float32Array(m*g*p),v=new Float32Array(f*g*p);for(let A=0;A<p;A++){const T=A%3*2/3-1,k=A>2?0:-1,w=[T,k,0,T+2/3,k,0,T+2/3,k+1,0,T,k,0,T+2/3,k+1,0,T,k+1,0];E.set(w,y*g*A),S.set(d,m*g*A);const x=[A,A,A,A,A,A];v.set(x,f*g*A)}const P=new Jt;P.setAttribute("position",new Xt(E,y)),P.setAttribute("uv",new Xt(S,m)),P.setAttribute("faceIndex",new Xt(v,f)),e.push(P),s>us&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Wc(i,e,t){const n=new Fi(i,e,t);return n.texture.mapping=wr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Oa(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Pg(i,e,t){const n=new Float32Array(Ei),s=new L(0,1,0);return new Hn({name:"SphericalGaussianBlur",defines:{n:Ei,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:El(),fragmentShader:`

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
		`,blending:si,depthTest:!1,depthWrite:!1})}function Xc(){return new Hn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:El(),fragmentShader:`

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
		`,blending:si,depthTest:!1,depthWrite:!1})}function jc(){return new Hn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:El(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:si,depthTest:!1,depthWrite:!1})}function El(){return`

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
	`}function Dg(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){const l=o.mapping,c=l===wo||l===So,u=l===bs||l===xs;if(c||u){let h=e.get(o);const d=h!==void 0?h.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return t===null&&(t=new Vc(i)),h=c?t.fromEquirectangular(o,h):t.fromCubemap(o,h),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),h.texture;if(h!==void 0)return h.texture;{const p=o.image;return c&&p&&p.height>0||u&&p&&s(p)?(t===null&&(t=new Vc(i)),h=c?t.fromEquirectangular(o):t.fromCubemap(o),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),o.addEventListener("dispose",a),h.texture):null}}}return o}function s(o){let l=0;const c=6;for(let u=0;u<c;u++)o[u]!==void 0&&l++;return l===c}function a(o){const l=o.target;l.removeEventListener("dispose",a);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function r(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:r}}function Lg(i){const e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&Hs("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Ug(i,e,t,n){const s={},a=new WeakMap;function r(h){const d=h.target;d.index!==null&&e.remove(d.index);for(const g in d.attributes)e.remove(d.attributes[g]);for(const g in d.morphAttributes){const y=d.morphAttributes[g];for(let m=0,f=y.length;m<f;m++)e.remove(y[m])}d.removeEventListener("dispose",r),delete s[d.id];const p=a.get(d);p&&(e.remove(p),a.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(h,d){return s[d.id]===!0||(d.addEventListener("dispose",r),s[d.id]=!0,t.memory.geometries++),d}function l(h){const d=h.attributes;for(const g in d)e.update(d[g],i.ARRAY_BUFFER);const p=h.morphAttributes;for(const g in p){const y=p[g];for(let m=0,f=y.length;m<f;m++)e.update(y[m],i.ARRAY_BUFFER)}}function c(h){const d=[],p=h.index,g=h.attributes.position;let y=0;if(p!==null){const E=p.array;y=p.version;for(let S=0,v=E.length;S<v;S+=3){const P=E[S+0],A=E[S+1],T=E[S+2];d.push(P,A,A,T,T,P)}}else if(g!==void 0){const E=g.array;y=g.version;for(let S=0,v=E.length/3-1;S<v;S+=3){const P=S+0,A=S+1,T=S+2;d.push(P,A,A,T,T,P)}}else return;const m=new(th(d)?rh:ah)(d,1);m.version=y;const f=a.get(h);f&&e.remove(f),a.set(h,m)}function u(h){const d=a.get(h);if(d){const p=h.index;p!==null&&d.version<p.version&&c(h)}else c(h);return a.get(h)}return{get:o,update:l,getWireframeAttribute:u}}function Ig(i,e,t){let n;function s(d){n=d}let a,r;function o(d){a=d.type,r=d.bytesPerElement}function l(d,p){i.drawElements(n,p,a,d*r),t.update(p,n,1)}function c(d,p,g){g!==0&&(i.drawElementsInstanced(n,p,a,d*r,g),t.update(p,n,g))}function u(d,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,a,d,0,g);let m=0;for(let f=0;f<g;f++)m+=p[f];t.update(m,n,1)}function h(d,p,g,y){if(g===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<d.length;f++)c(d[f]/r,p[f],y[f]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,a,d,0,y,0,g);let f=0;for(let E=0;E<g;E++)f+=p[E]*y[E];t.update(f,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function Ng(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(a,r,o){switch(t.calls++,r){case i.TRIANGLES:t.triangles+=o*(a/3);break;case i.LINES:t.lines+=o*(a/2);break;case i.LINE_STRIP:t.lines+=o*(a-1);break;case i.LINE_LOOP:t.lines+=o*a;break;case i.POINTS:t.points+=o*a;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Fg(i,e,t){const n=new WeakMap,s=new mt;function a(r,o,l){const c=r.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0;let d=n.get(o);if(d===void 0||d.count!==h){let x=function(){k.dispose(),n.delete(o),o.removeEventListener("dispose",x)};var p=x;d!==void 0&&d.texture.dispose();const g=o.morphAttributes.position!==void 0,y=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],E=o.morphAttributes.normal||[],S=o.morphAttributes.color||[];let v=0;g===!0&&(v=1),y===!0&&(v=2),m===!0&&(v=3);let P=o.attributes.position.count*v,A=1;P>e.maxTextureSize&&(A=Math.ceil(P/e.maxTextureSize),P=e.maxTextureSize);const T=new Float32Array(P*A*4*h),k=new ih(T,P,A,h);k.type=Un,k.needsUpdate=!0;const w=v*4;for(let R=0;R<h;R++){const G=f[R],F=E[R],j=S[R],$=P*A*4*R;for(let X=0;X<G.count;X++){const K=X*w;g===!0&&(s.fromBufferAttribute(G,X),T[$+K+0]=s.x,T[$+K+1]=s.y,T[$+K+2]=s.z,T[$+K+3]=0),y===!0&&(s.fromBufferAttribute(F,X),T[$+K+4]=s.x,T[$+K+5]=s.y,T[$+K+6]=s.z,T[$+K+7]=0),m===!0&&(s.fromBufferAttribute(j,X),T[$+K+8]=s.x,T[$+K+9]=s.y,T[$+K+10]=s.z,T[$+K+11]=j.itemSize===4?s.w:1)}}d={count:h,texture:k,size:new ze(P,A)},n.set(o,d),o.addEventListener("dispose",x)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",r.morphTexture,t);else{let g=0;for(let m=0;m<c.length;m++)g+=c[m];const y=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(i,"morphTargetBaseInfluence",y),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:a}}function Og(i,e,t,n){let s=new WeakMap;function a(l){const c=n.render.frame,u=l.geometry,h=e.get(l,u);if(s.get(h)!==c&&(e.update(h),s.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return h}function r(){s=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:a,dispose:r}}class dh extends Ut{constructor(e,t,n,s,a,r,o,l,c,u=gs){if(u!==gs&&u!==Ss)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===gs&&(n=Ni),n===void 0&&u===Ss&&(n=ws),super(null,s,a,r,o,l,u,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:ln,this.minFilter=l!==void 0?l:ln,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const fh=new Ut,qc=new dh(1,1),ph=new ih,mh=new Sf,gh=new ch,Yc=[],$c=[],Kc=new Float32Array(16),Zc=new Float32Array(9),Jc=new Float32Array(4);function Ps(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let a=Yc[s];if(a===void 0&&(a=new Float32Array(s),Yc[s]=a),e!==0){n.toArray(a,0);for(let r=1,o=0;r!==e;++r)o+=t,i[r].toArray(a,o)}return a}function _t(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function bt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Mr(i,e){let t=$c[e];t===void 0&&(t=new Int32Array(e),$c[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function zg(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Bg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(_t(t,e))return;i.uniform2fv(this.addr,e),bt(t,e)}}function Hg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(_t(t,e))return;i.uniform3fv(this.addr,e),bt(t,e)}}function Gg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(_t(t,e))return;i.uniform4fv(this.addr,e),bt(t,e)}}function Vg(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(_t(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),bt(t,e)}else{if(_t(t,n))return;Jc.set(n),i.uniformMatrix2fv(this.addr,!1,Jc),bt(t,n)}}function Wg(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(_t(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),bt(t,e)}else{if(_t(t,n))return;Zc.set(n),i.uniformMatrix3fv(this.addr,!1,Zc),bt(t,n)}}function Xg(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(_t(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),bt(t,e)}else{if(_t(t,n))return;Kc.set(n),i.uniformMatrix4fv(this.addr,!1,Kc),bt(t,n)}}function jg(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function qg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(_t(t,e))return;i.uniform2iv(this.addr,e),bt(t,e)}}function Yg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(_t(t,e))return;i.uniform3iv(this.addr,e),bt(t,e)}}function $g(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(_t(t,e))return;i.uniform4iv(this.addr,e),bt(t,e)}}function Kg(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Zg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(_t(t,e))return;i.uniform2uiv(this.addr,e),bt(t,e)}}function Jg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(_t(t,e))return;i.uniform3uiv(this.addr,e),bt(t,e)}}function Qg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(_t(t,e))return;i.uniform4uiv(this.addr,e),bt(t,e)}}function ey(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let a;this.type===i.SAMPLER_2D_SHADOW?(qc.compareFunction=eh,a=qc):a=fh,t.setTexture2D(e||a,s)}function ty(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||mh,s)}function ny(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||gh,s)}function iy(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||ph,s)}function sy(i){switch(i){case 5126:return zg;case 35664:return Bg;case 35665:return Hg;case 35666:return Gg;case 35674:return Vg;case 35675:return Wg;case 35676:return Xg;case 5124:case 35670:return jg;case 35667:case 35671:return qg;case 35668:case 35672:return Yg;case 35669:case 35673:return $g;case 5125:return Kg;case 36294:return Zg;case 36295:return Jg;case 36296:return Qg;case 35678:case 36198:case 36298:case 36306:case 35682:return ey;case 35679:case 36299:case 36307:return ty;case 35680:case 36300:case 36308:case 36293:return ny;case 36289:case 36303:case 36311:case 36292:return iy}}function ay(i,e){i.uniform1fv(this.addr,e)}function ry(i,e){const t=Ps(e,this.size,2);i.uniform2fv(this.addr,t)}function oy(i,e){const t=Ps(e,this.size,3);i.uniform3fv(this.addr,t)}function ly(i,e){const t=Ps(e,this.size,4);i.uniform4fv(this.addr,t)}function cy(i,e){const t=Ps(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function uy(i,e){const t=Ps(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function hy(i,e){const t=Ps(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function dy(i,e){i.uniform1iv(this.addr,e)}function fy(i,e){i.uniform2iv(this.addr,e)}function py(i,e){i.uniform3iv(this.addr,e)}function my(i,e){i.uniform4iv(this.addr,e)}function gy(i,e){i.uniform1uiv(this.addr,e)}function yy(i,e){i.uniform2uiv(this.addr,e)}function vy(i,e){i.uniform3uiv(this.addr,e)}function _y(i,e){i.uniform4uiv(this.addr,e)}function by(i,e,t){const n=this.cache,s=e.length,a=Mr(t,s);_t(n,a)||(i.uniform1iv(this.addr,a),bt(n,a));for(let r=0;r!==s;++r)t.setTexture2D(e[r]||fh,a[r])}function xy(i,e,t){const n=this.cache,s=e.length,a=Mr(t,s);_t(n,a)||(i.uniform1iv(this.addr,a),bt(n,a));for(let r=0;r!==s;++r)t.setTexture3D(e[r]||mh,a[r])}function wy(i,e,t){const n=this.cache,s=e.length,a=Mr(t,s);_t(n,a)||(i.uniform1iv(this.addr,a),bt(n,a));for(let r=0;r!==s;++r)t.setTextureCube(e[r]||gh,a[r])}function Sy(i,e,t){const n=this.cache,s=e.length,a=Mr(t,s);_t(n,a)||(i.uniform1iv(this.addr,a),bt(n,a));for(let r=0;r!==s;++r)t.setTexture2DArray(e[r]||ph,a[r])}function My(i){switch(i){case 5126:return ay;case 35664:return ry;case 35665:return oy;case 35666:return ly;case 35674:return cy;case 35675:return uy;case 35676:return hy;case 5124:case 35670:return dy;case 35667:case 35671:return fy;case 35668:case 35672:return py;case 35669:case 35673:return my;case 5125:return gy;case 36294:return yy;case 36295:return vy;case 36296:return _y;case 35678:case 36198:case 36298:case 36306:case 35682:return by;case 35679:case 36299:case 36307:return xy;case 35680:case 36300:case 36308:case 36293:return wy;case 36289:case 36303:case 36311:case 36292:return Sy}}class Ey{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=sy(t.type)}}class Ty{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=My(t.type)}}class Ay{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let a=0,r=s.length;a!==r;++a){const o=s[a];o.setValue(e,t[o.id],n)}}}const io=/(\w+)(\])?(\[|\.)?/g;function Qc(i,e){i.seq.push(e),i.map[e.id]=e}function Ry(i,e,t){const n=i.name,s=n.length;for(io.lastIndex=0;;){const a=io.exec(n),r=io.lastIndex;let o=a[1];const l=a[2]==="]",c=a[3];if(l&&(o=o|0),c===void 0||c==="["&&r+2===s){Qc(t,c===void 0?new Ey(o,i,e):new Ty(o,i,e));break}else{let h=t.map[o];h===void 0&&(h=new Ay(o),Qc(t,h)),t=h}}}class or{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const a=e.getActiveUniform(t,s),r=e.getUniformLocation(t,a.name);Ry(a,r,this)}}setValue(e,t,n,s){const a=this.map[t];a!==void 0&&a.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let a=0,r=t.length;a!==r;++a){const o=t[a],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,a=e.length;s!==a;++s){const r=e[s];r.id in t&&n.push(r)}return n}}function eu(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const ky=37297;let Cy=0;function Py(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),a=Math.min(e+6,t.length);for(let r=s;r<a;r++){const o=r+1;n.push(`${o===e?">":" "} ${o}: ${t[r]}`)}return n.join(`
`)}const tu=new Ie;function Dy(i){qe._getMatrix(tu,qe.workingColorSpace,i);const e=`mat3( ${tu.elements.map(t=>t.toFixed(4))} )`;switch(qe.getTransfer(i)){case Sr:return[e,"LinearTransferOETF"];case et:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function nu(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";const a=/ERROR: 0:(\d+)/.exec(s);if(a){const r=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+Py(i.getShaderSource(e),r)}else return s}function Ly(i,e){const t=Dy(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Uy(i,e){let t;switch(e){case Ld:t="Linear";break;case Ud:t="Reinhard";break;case Id:t="Cineon";break;case Nd:t="ACESFilmic";break;case Od:t="AgX";break;case zd:t="Neutral";break;case Fd:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const za=new L;function Iy(){qe.getLuminanceCoefficients(za);const i=za.x.toFixed(4),e=za.y.toFixed(4),t=za.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ny(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Gs).join(`
`)}function Fy(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Oy(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const a=i.getActiveAttrib(e,s),r=a.name;let o=1;a.type===i.FLOAT_MAT2&&(o=2),a.type===i.FLOAT_MAT3&&(o=3),a.type===i.FLOAT_MAT4&&(o=4),t[r]={type:a.type,location:i.getAttribLocation(e,r),locationSize:o}}return t}function Gs(i){return i!==""}function iu(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function su(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const zy=/^[ \t]*#include +<([\w\d./]+)>/gm;function Qo(i){return i.replace(zy,Hy)}const By=new Map;function Hy(i,e){let t=Oe[e];if(t===void 0){const n=By.get(e);if(n!==void 0)t=Oe[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Qo(t)}const Gy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function au(i){return i.replace(Gy,Vy)}function Vy(i,e,t,n){let s="";for(let a=parseInt(e);a<parseInt(t);a++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return s}function ru(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function Wy(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Hu?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===dd?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Pn&&(e="SHADOWMAP_TYPE_VSM"),e}function Xy(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case bs:case xs:e="ENVMAP_TYPE_CUBE";break;case wr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function jy(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case xs:e="ENVMAP_MODE_REFRACTION";break}return e}function qy(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Gu:e="ENVMAP_BLENDING_MULTIPLY";break;case Pd:e="ENVMAP_BLENDING_MIX";break;case Dd:e="ENVMAP_BLENDING_ADD";break}return e}function Yy(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function $y(i,e,t,n){const s=i.getContext(),a=t.defines;let r=t.vertexShader,o=t.fragmentShader;const l=Wy(t),c=Xy(t),u=jy(t),h=qy(t),d=Yy(t),p=Ny(t),g=Fy(a),y=s.createProgram();let m,f,E=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Gs).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Gs).join(`
`),f.length>0&&(f+=`
`)):(m=[ru(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Gs).join(`
`),f=[ru(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ai?"#define TONE_MAPPING":"",t.toneMapping!==ai?Oe.tonemapping_pars_fragment:"",t.toneMapping!==ai?Uy("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Oe.colorspace_pars_fragment,Ly("linearToOutputTexel",t.outputColorSpace),Iy(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Gs).join(`
`)),r=Qo(r),r=iu(r,t),r=su(r,t),o=Qo(o),o=iu(o,t),o=su(o,t),r=au(r),o=au(o),t.isRawShaderMaterial!==!0&&(E=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",t.glslVersion===vc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===vc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);const S=E+m+r,v=E+f+o,P=eu(s,s.VERTEX_SHADER,S),A=eu(s,s.FRAGMENT_SHADER,v);s.attachShader(y,P),s.attachShader(y,A),t.index0AttributeName!==void 0?s.bindAttribLocation(y,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function T(R){if(i.debug.checkShaderErrors){const G=s.getProgramInfoLog(y).trim(),F=s.getShaderInfoLog(P).trim(),j=s.getShaderInfoLog(A).trim();let $=!0,X=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if($=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,y,P,A);else{const K=nu(s,P,"vertex"),B=nu(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+G+`
`+K+`
`+B)}else G!==""?console.warn("THREE.WebGLProgram: Program Info Log:",G):(F===""||j==="")&&(X=!1);X&&(R.diagnostics={runnable:$,programLog:G,vertexShader:{log:F,prefix:m},fragmentShader:{log:j,prefix:f}})}s.deleteShader(P),s.deleteShader(A),k=new or(s,y),w=Oy(s,y)}let k;this.getUniforms=function(){return k===void 0&&T(this),k};let w;this.getAttributes=function(){return w===void 0&&T(this),w};let x=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=s.getProgramParameter(y,ky)),x},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Cy++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=P,this.fragmentShader=A,this}let Ky=0;class Zy{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),a=this._getShaderStage(n),r=this._getShaderCacheForMaterial(e);return r.has(s)===!1&&(r.add(s),s.usedTimes++),r.has(a)===!1&&(r.add(a),a.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new Jy(e),t.set(e,n)),n}}class Jy{constructor(e){this.id=Ky++,this.code=e,this.usedTimes=0}}function Qy(i,e,t,n,s,a,r){const o=new Ml,l=new Zy,c=new Set,u=[],h=s.logarithmicDepthBuffer,d=s.vertexTextures;let p=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(w){return c.add(w),w===0?"uv":`uv${w}`}function m(w,x,R,G,F){const j=G.fog,$=F.geometry,X=w.isMeshStandardMaterial?G.environment:null,K=(w.isMeshStandardMaterial?t:e).get(w.envMap||X),B=K&&K.mapping===wr?K.image.height:null,ae=g[w.type];w.precision!==null&&(p=s.getMaxPrecision(w.precision),p!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",p,"instead."));const de=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,we=de!==void 0?de.length:0;let Be=0;$.morphAttributes.position!==void 0&&(Be=1),$.morphAttributes.normal!==void 0&&(Be=2),$.morphAttributes.color!==void 0&&(Be=3);let Je,V,ee,ge;if(ae){const Qe=yn[ae];Je=Qe.vertexShader,V=Qe.fragmentShader}else Je=w.vertexShader,V=w.fragmentShader,l.update(w),ee=l.getVertexShaderID(w),ge=l.getFragmentShaderID(w);const se=i.getRenderTarget(),Te=i.state.buffers.depth.getReversed(),ke=F.isInstancedMesh===!0,He=F.isBatchedMesh===!0,Z=!!w.map,re=!!w.matcap,Me=!!K,C=!!w.aoMap,lt=!!w.lightMap,Pe=!!w.bumpMap,De=!!w.normalMap,Se=!!w.displacementMap,$e=!!w.emissiveMap,Ee=!!w.metalnessMap,M=!!w.roughnessMap,_=w.anisotropy>0,N=w.clearcoat>0,q=w.dispersion>0,J=w.iridescence>0,W=w.sheen>0,be=w.transmission>0,le=_&&!!w.anisotropyMap,fe=N&&!!w.clearcoatMap,Xe=N&&!!w.clearcoatNormalMap,te=N&&!!w.clearcoatRoughnessMap,pe=J&&!!w.iridescenceMap,Ae=J&&!!w.iridescenceThicknessMap,Re=W&&!!w.sheenColorMap,me=W&&!!w.sheenRoughnessMap,Ve=!!w.specularMap,Fe=!!w.specularColorMap,it=!!w.specularIntensityMap,D=be&&!!w.transmissionMap,oe=be&&!!w.thicknessMap,H=!!w.gradientMap,Y=!!w.alphaMap,he=w.alphaTest>0,ce=!!w.alphaHash,Le=!!w.extensions;let ht=ai;w.toneMapped&&(se===null||se.isXRRenderTarget===!0)&&(ht=i.toneMapping);const Et={shaderID:ae,shaderType:w.type,shaderName:w.name,vertexShader:Je,fragmentShader:V,defines:w.defines,customVertexShaderID:ee,customFragmentShaderID:ge,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:p,batching:He,batchingColor:He&&F._colorsTexture!==null,instancing:ke,instancingColor:ke&&F.instanceColor!==null,instancingMorph:ke&&F.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:se===null?i.outputColorSpace:se.isXRRenderTarget===!0?se.texture.colorSpace:Rs,alphaToCoverage:!!w.alphaToCoverage,map:Z,matcap:re,envMap:Me,envMapMode:Me&&K.mapping,envMapCubeUVHeight:B,aoMap:C,lightMap:lt,bumpMap:Pe,normalMap:De,displacementMap:d&&Se,emissiveMap:$e,normalMapObjectSpace:De&&w.normalMapType===Wd,normalMapTangentSpace:De&&w.normalMapType===Vd,metalnessMap:Ee,roughnessMap:M,anisotropy:_,anisotropyMap:le,clearcoat:N,clearcoatMap:fe,clearcoatNormalMap:Xe,clearcoatRoughnessMap:te,dispersion:q,iridescence:J,iridescenceMap:pe,iridescenceThicknessMap:Ae,sheen:W,sheenColorMap:Re,sheenRoughnessMap:me,specularMap:Ve,specularColorMap:Fe,specularIntensityMap:it,transmission:be,transmissionMap:D,thicknessMap:oe,gradientMap:H,opaque:w.transparent===!1&&w.blending===ms&&w.alphaToCoverage===!1,alphaMap:Y,alphaTest:he,alphaHash:ce,combine:w.combine,mapUv:Z&&y(w.map.channel),aoMapUv:C&&y(w.aoMap.channel),lightMapUv:lt&&y(w.lightMap.channel),bumpMapUv:Pe&&y(w.bumpMap.channel),normalMapUv:De&&y(w.normalMap.channel),displacementMapUv:Se&&y(w.displacementMap.channel),emissiveMapUv:$e&&y(w.emissiveMap.channel),metalnessMapUv:Ee&&y(w.metalnessMap.channel),roughnessMapUv:M&&y(w.roughnessMap.channel),anisotropyMapUv:le&&y(w.anisotropyMap.channel),clearcoatMapUv:fe&&y(w.clearcoatMap.channel),clearcoatNormalMapUv:Xe&&y(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:te&&y(w.clearcoatRoughnessMap.channel),iridescenceMapUv:pe&&y(w.iridescenceMap.channel),iridescenceThicknessMapUv:Ae&&y(w.iridescenceThicknessMap.channel),sheenColorMapUv:Re&&y(w.sheenColorMap.channel),sheenRoughnessMapUv:me&&y(w.sheenRoughnessMap.channel),specularMapUv:Ve&&y(w.specularMap.channel),specularColorMapUv:Fe&&y(w.specularColorMap.channel),specularIntensityMapUv:it&&y(w.specularIntensityMap.channel),transmissionMapUv:D&&y(w.transmissionMap.channel),thicknessMapUv:oe&&y(w.thicknessMap.channel),alphaMapUv:Y&&y(w.alphaMap.channel),vertexTangents:!!$.attributes.tangent&&(De||_),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!$.attributes.uv&&(Z||Y),fog:!!j,useFog:w.fog===!0,fogExp2:!!j&&j.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:Te,skinning:F.isSkinnedMesh===!0,morphTargets:$.morphAttributes.position!==void 0,morphNormals:$.morphAttributes.normal!==void 0,morphColors:$.morphAttributes.color!==void 0,morphTargetsCount:we,morphTextureStride:Be,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:w.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:ht,decodeVideoTexture:Z&&w.map.isVideoTexture===!0&&qe.getTransfer(w.map.colorSpace)===et,decodeVideoTextureEmissive:$e&&w.emissiveMap.isVideoTexture===!0&&qe.getTransfer(w.emissiveMap.colorSpace)===et,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===_n,flipSided:w.side===Ht,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Le&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Le&&w.extensions.multiDraw===!0||He)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return Et.vertexUv1s=c.has(1),Et.vertexUv2s=c.has(2),Et.vertexUv3s=c.has(3),c.clear(),Et}function f(w){const x=[];if(w.shaderID?x.push(w.shaderID):(x.push(w.customVertexShaderID),x.push(w.customFragmentShaderID)),w.defines!==void 0)for(const R in w.defines)x.push(R),x.push(w.defines[R]);return w.isRawShaderMaterial===!1&&(E(x,w),S(x,w),x.push(i.outputColorSpace)),x.push(w.customProgramCacheKey),x.join()}function E(w,x){w.push(x.precision),w.push(x.outputColorSpace),w.push(x.envMapMode),w.push(x.envMapCubeUVHeight),w.push(x.mapUv),w.push(x.alphaMapUv),w.push(x.lightMapUv),w.push(x.aoMapUv),w.push(x.bumpMapUv),w.push(x.normalMapUv),w.push(x.displacementMapUv),w.push(x.emissiveMapUv),w.push(x.metalnessMapUv),w.push(x.roughnessMapUv),w.push(x.anisotropyMapUv),w.push(x.clearcoatMapUv),w.push(x.clearcoatNormalMapUv),w.push(x.clearcoatRoughnessMapUv),w.push(x.iridescenceMapUv),w.push(x.iridescenceThicknessMapUv),w.push(x.sheenColorMapUv),w.push(x.sheenRoughnessMapUv),w.push(x.specularMapUv),w.push(x.specularColorMapUv),w.push(x.specularIntensityMapUv),w.push(x.transmissionMapUv),w.push(x.thicknessMapUv),w.push(x.combine),w.push(x.fogExp2),w.push(x.sizeAttenuation),w.push(x.morphTargetsCount),w.push(x.morphAttributeCount),w.push(x.numDirLights),w.push(x.numPointLights),w.push(x.numSpotLights),w.push(x.numSpotLightMaps),w.push(x.numHemiLights),w.push(x.numRectAreaLights),w.push(x.numDirLightShadows),w.push(x.numPointLightShadows),w.push(x.numSpotLightShadows),w.push(x.numSpotLightShadowsWithMaps),w.push(x.numLightProbes),w.push(x.shadowMapType),w.push(x.toneMapping),w.push(x.numClippingPlanes),w.push(x.numClipIntersection),w.push(x.depthPacking)}function S(w,x){o.disableAll(),x.supportsVertexTextures&&o.enable(0),x.instancing&&o.enable(1),x.instancingColor&&o.enable(2),x.instancingMorph&&o.enable(3),x.matcap&&o.enable(4),x.envMap&&o.enable(5),x.normalMapObjectSpace&&o.enable(6),x.normalMapTangentSpace&&o.enable(7),x.clearcoat&&o.enable(8),x.iridescence&&o.enable(9),x.alphaTest&&o.enable(10),x.vertexColors&&o.enable(11),x.vertexAlphas&&o.enable(12),x.vertexUv1s&&o.enable(13),x.vertexUv2s&&o.enable(14),x.vertexUv3s&&o.enable(15),x.vertexTangents&&o.enable(16),x.anisotropy&&o.enable(17),x.alphaHash&&o.enable(18),x.batching&&o.enable(19),x.dispersion&&o.enable(20),x.batchingColor&&o.enable(21),w.push(o.mask),o.disableAll(),x.fog&&o.enable(0),x.useFog&&o.enable(1),x.flatShading&&o.enable(2),x.logarithmicDepthBuffer&&o.enable(3),x.reverseDepthBuffer&&o.enable(4),x.skinning&&o.enable(5),x.morphTargets&&o.enable(6),x.morphNormals&&o.enable(7),x.morphColors&&o.enable(8),x.premultipliedAlpha&&o.enable(9),x.shadowMapEnabled&&o.enable(10),x.doubleSided&&o.enable(11),x.flipSided&&o.enable(12),x.useDepthPacking&&o.enable(13),x.dithering&&o.enable(14),x.transmission&&o.enable(15),x.sheen&&o.enable(16),x.opaque&&o.enable(17),x.pointsUvs&&o.enable(18),x.decodeVideoTexture&&o.enable(19),x.decodeVideoTextureEmissive&&o.enable(20),x.alphaToCoverage&&o.enable(21),w.push(o.mask)}function v(w){const x=g[w.type];let R;if(x){const G=yn[x];R=If.clone(G.uniforms)}else R=w.uniforms;return R}function P(w,x){let R;for(let G=0,F=u.length;G<F;G++){const j=u[G];if(j.cacheKey===x){R=j,++R.usedTimes;break}}return R===void 0&&(R=new $y(i,x,w,a),u.push(R)),R}function A(w){if(--w.usedTimes===0){const x=u.indexOf(w);u[x]=u[u.length-1],u.pop(),w.destroy()}}function T(w){l.remove(w)}function k(){l.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:v,acquireProgram:P,releaseProgram:A,releaseShaderCache:T,programs:u,dispose:k}}function ev(){let i=new WeakMap;function e(r){return i.has(r)}function t(r){let o=i.get(r);return o===void 0&&(o={},i.set(r,o)),o}function n(r){i.delete(r)}function s(r,o,l){i.get(r)[o]=l}function a(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:a}}function tv(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function ou(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function lu(){const i=[];let e=0;const t=[],n=[],s=[];function a(){e=0,t.length=0,n.length=0,s.length=0}function r(h,d,p,g,y,m){let f=i[e];return f===void 0?(f={id:h.id,object:h,geometry:d,material:p,groupOrder:g,renderOrder:h.renderOrder,z:y,group:m},i[e]=f):(f.id=h.id,f.object=h,f.geometry=d,f.material=p,f.groupOrder=g,f.renderOrder=h.renderOrder,f.z=y,f.group=m),e++,f}function o(h,d,p,g,y,m){const f=r(h,d,p,g,y,m);p.transmission>0?n.push(f):p.transparent===!0?s.push(f):t.push(f)}function l(h,d,p,g,y,m){const f=r(h,d,p,g,y,m);p.transmission>0?n.unshift(f):p.transparent===!0?s.unshift(f):t.unshift(f)}function c(h,d){t.length>1&&t.sort(h||tv),n.length>1&&n.sort(d||ou),s.length>1&&s.sort(d||ou)}function u(){for(let h=e,d=i.length;h<d;h++){const p=i[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:a,push:o,unshift:l,finish:u,sort:c}}function nv(){let i=new WeakMap;function e(n,s){const a=i.get(n);let r;return a===void 0?(r=new lu,i.set(n,[r])):s>=a.length?(r=new lu,a.push(r)):r=a[s],r}function t(){i=new WeakMap}return{get:e,dispose:t}}function iv(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new L,color:new Ge};break;case"SpotLight":t={position:new L,direction:new L,color:new Ge,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new Ge,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new Ge,groundColor:new Ge};break;case"RectAreaLight":t={color:new Ge,position:new L,halfWidth:new L,halfHeight:new L};break}return i[e.id]=t,t}}}function sv(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ze};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ze};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ze,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let av=0;function rv(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function ov(i){const e=new iv,t=sv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new L);const s=new L,a=new ut,r=new ut;function o(c){let u=0,h=0,d=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let p=0,g=0,y=0,m=0,f=0,E=0,S=0,v=0,P=0,A=0,T=0;c.sort(rv);for(let w=0,x=c.length;w<x;w++){const R=c[w],G=R.color,F=R.intensity,j=R.distance,$=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)u+=G.r*F,h+=G.g*F,d+=G.b*F;else if(R.isLightProbe){for(let X=0;X<9;X++)n.probe[X].addScaledVector(R.sh.coefficients[X],F);T++}else if(R.isDirectionalLight){const X=e.get(R);if(X.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){const K=R.shadow,B=t.get(R);B.shadowIntensity=K.intensity,B.shadowBias=K.bias,B.shadowNormalBias=K.normalBias,B.shadowRadius=K.radius,B.shadowMapSize=K.mapSize,n.directionalShadow[p]=B,n.directionalShadowMap[p]=$,n.directionalShadowMatrix[p]=R.shadow.matrix,E++}n.directional[p]=X,p++}else if(R.isSpotLight){const X=e.get(R);X.position.setFromMatrixPosition(R.matrixWorld),X.color.copy(G).multiplyScalar(F),X.distance=j,X.coneCos=Math.cos(R.angle),X.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),X.decay=R.decay,n.spot[y]=X;const K=R.shadow;if(R.map&&(n.spotLightMap[P]=R.map,P++,K.updateMatrices(R),R.castShadow&&A++),n.spotLightMatrix[y]=K.matrix,R.castShadow){const B=t.get(R);B.shadowIntensity=K.intensity,B.shadowBias=K.bias,B.shadowNormalBias=K.normalBias,B.shadowRadius=K.radius,B.shadowMapSize=K.mapSize,n.spotShadow[y]=B,n.spotShadowMap[y]=$,v++}y++}else if(R.isRectAreaLight){const X=e.get(R);X.color.copy(G).multiplyScalar(F),X.halfWidth.set(R.width*.5,0,0),X.halfHeight.set(0,R.height*.5,0),n.rectArea[m]=X,m++}else if(R.isPointLight){const X=e.get(R);if(X.color.copy(R.color).multiplyScalar(R.intensity),X.distance=R.distance,X.decay=R.decay,R.castShadow){const K=R.shadow,B=t.get(R);B.shadowIntensity=K.intensity,B.shadowBias=K.bias,B.shadowNormalBias=K.normalBias,B.shadowRadius=K.radius,B.shadowMapSize=K.mapSize,B.shadowCameraNear=K.camera.near,B.shadowCameraFar=K.camera.far,n.pointShadow[g]=B,n.pointShadowMap[g]=$,n.pointShadowMatrix[g]=R.shadow.matrix,S++}n.point[g]=X,g++}else if(R.isHemisphereLight){const X=e.get(R);X.skyColor.copy(R.color).multiplyScalar(F),X.groundColor.copy(R.groundColor).multiplyScalar(F),n.hemi[f]=X,f++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ie.LTC_FLOAT_1,n.rectAreaLTC2=ie.LTC_FLOAT_2):(n.rectAreaLTC1=ie.LTC_HALF_1,n.rectAreaLTC2=ie.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;const k=n.hash;(k.directionalLength!==p||k.pointLength!==g||k.spotLength!==y||k.rectAreaLength!==m||k.hemiLength!==f||k.numDirectionalShadows!==E||k.numPointShadows!==S||k.numSpotShadows!==v||k.numSpotMaps!==P||k.numLightProbes!==T)&&(n.directional.length=p,n.spot.length=y,n.rectArea.length=m,n.point.length=g,n.hemi.length=f,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.pointShadow.length=S,n.pointShadowMap.length=S,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=E,n.pointShadowMatrix.length=S,n.spotLightMatrix.length=v+P-A,n.spotLightMap.length=P,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=T,k.directionalLength=p,k.pointLength=g,k.spotLength=y,k.rectAreaLength=m,k.hemiLength=f,k.numDirectionalShadows=E,k.numPointShadows=S,k.numSpotShadows=v,k.numSpotMaps=P,k.numLightProbes=T,n.version=av++)}function l(c,u){let h=0,d=0,p=0,g=0,y=0;const m=u.matrixWorldInverse;for(let f=0,E=c.length;f<E;f++){const S=c[f];if(S.isDirectionalLight){const v=n.directional[h];v.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),h++}else if(S.isSpotLight){const v=n.spot[p];v.position.setFromMatrixPosition(S.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),p++}else if(S.isRectAreaLight){const v=n.rectArea[g];v.position.setFromMatrixPosition(S.matrixWorld),v.position.applyMatrix4(m),r.identity(),a.copy(S.matrixWorld),a.premultiply(m),r.extractRotation(a),v.halfWidth.set(S.width*.5,0,0),v.halfHeight.set(0,S.height*.5,0),v.halfWidth.applyMatrix4(r),v.halfHeight.applyMatrix4(r),g++}else if(S.isPointLight){const v=n.point[d];v.position.setFromMatrixPosition(S.matrixWorld),v.position.applyMatrix4(m),d++}else if(S.isHemisphereLight){const v=n.hemi[y];v.direction.setFromMatrixPosition(S.matrixWorld),v.direction.transformDirection(m),y++}}}return{setup:o,setupView:l,state:n}}function cu(i){const e=new ov(i),t=[],n=[];function s(u){c.camera=u,t.length=0,n.length=0}function a(u){t.push(u)}function r(u){n.push(u)}function o(){e.setup(t)}function l(u){e.setupView(t,u)}const c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:a,pushShadow:r}}function lv(i){let e=new WeakMap;function t(s,a=0){const r=e.get(s);let o;return r===void 0?(o=new cu(i),e.set(s,[o])):a>=r.length?(o=new cu(i),r.push(o)):o=r[a],o}function n(){e=new WeakMap}return{get:t,dispose:n}}class cv extends Cs{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Hd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class uv extends Cs{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const hv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,dv=`uniform sampler2D shadow_pass;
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
}`;function fv(i,e,t){let n=new uh;const s=new ze,a=new ze,r=new mt,o=new cv({depthPacking:Gd}),l=new uv,c={},u=t.maxTextureSize,h={[On]:Ht,[Ht]:On,[_n]:_n},d=new Hn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ze},radius:{value:4}},vertexShader:hv,fragmentShader:dv}),p=d.clone();p.defines.HORIZONTAL_PASS=1;const g=new Jt;g.setAttribute("position",new Xt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const y=new Lt(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Hu;let f=this.type;this.render=function(A,T,k){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;const w=i.getRenderTarget(),x=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),G=i.state;G.setBlending(si),G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);const F=f!==Pn&&this.type===Pn,j=f===Pn&&this.type!==Pn;for(let $=0,X=A.length;$<X;$++){const K=A[$],B=K.shadow;if(B===void 0){console.warn("THREE.WebGLShadowMap:",K,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);const ae=B.getFrameExtents();if(s.multiply(ae),a.copy(B.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(a.x=Math.floor(u/ae.x),s.x=a.x*ae.x,B.mapSize.x=a.x),s.y>u&&(a.y=Math.floor(u/ae.y),s.y=a.y*ae.y,B.mapSize.y=a.y)),B.map===null||F===!0||j===!0){const we=this.type!==Pn?{minFilter:ln,magFilter:ln}:{};B.map!==null&&B.map.dispose(),B.map=new Fi(s.x,s.y,we),B.map.texture.name=K.name+".shadowMap",B.camera.updateProjectionMatrix()}i.setRenderTarget(B.map),i.clear();const de=B.getViewportCount();for(let we=0;we<de;we++){const Be=B.getViewport(we);r.set(a.x*Be.x,a.y*Be.y,a.x*Be.z,a.y*Be.w),G.viewport(r),B.updateMatrices(K,we),n=B.getFrustum(),v(T,k,B.camera,K,this.type)}B.isPointLightShadow!==!0&&this.type===Pn&&E(B,k),B.needsUpdate=!1}f=this.type,m.needsUpdate=!1,i.setRenderTarget(w,x,R)};function E(A,T){const k=e.update(y);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,p.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new Fi(s.x,s.y)),d.uniforms.shadow_pass.value=A.map.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(T,null,k,d,y,null),p.uniforms.shadow_pass.value=A.mapPass.texture,p.uniforms.resolution.value=A.mapSize,p.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(T,null,k,p,y,null)}function S(A,T,k,w){let x=null;const R=k.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(R!==void 0)x=R;else if(x=k.isPointLight===!0?l:o,i.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){const G=x.uuid,F=T.uuid;let j=c[G];j===void 0&&(j={},c[G]=j);let $=j[F];$===void 0&&($=x.clone(),j[F]=$,T.addEventListener("dispose",P)),x=$}if(x.visible=T.visible,x.wireframe=T.wireframe,w===Pn?x.side=T.shadowSide!==null?T.shadowSide:T.side:x.side=T.shadowSide!==null?T.shadowSide:h[T.side],x.alphaMap=T.alphaMap,x.alphaTest=T.alphaTest,x.map=T.map,x.clipShadows=T.clipShadows,x.clippingPlanes=T.clippingPlanes,x.clipIntersection=T.clipIntersection,x.displacementMap=T.displacementMap,x.displacementScale=T.displacementScale,x.displacementBias=T.displacementBias,x.wireframeLinewidth=T.wireframeLinewidth,x.linewidth=T.linewidth,k.isPointLight===!0&&x.isMeshDistanceMaterial===!0){const G=i.properties.get(x);G.light=k}return x}function v(A,T,k,w,x){if(A.visible===!1)return;if(A.layers.test(T.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&x===Pn)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,A.matrixWorld);const F=e.update(A),j=A.material;if(Array.isArray(j)){const $=F.groups;for(let X=0,K=$.length;X<K;X++){const B=$[X],ae=j[B.materialIndex];if(ae&&ae.visible){const de=S(A,ae,w,x);A.onBeforeShadow(i,A,T,k,F,de,B),i.renderBufferDirect(k,null,F,de,A,B),A.onAfterShadow(i,A,T,k,F,de,B)}}}else if(j.visible){const $=S(A,j,w,x);A.onBeforeShadow(i,A,T,k,F,$,null),i.renderBufferDirect(k,null,F,$,A,null),A.onAfterShadow(i,A,T,k,F,$,null)}}const G=A.children;for(let F=0,j=G.length;F<j;F++)v(G[F],T,k,w,x)}function P(A){A.target.removeEventListener("dispose",P);for(const k in c){const w=c[k],x=A.target.uuid;x in w&&(w[x].dispose(),delete w[x])}}}const pv={[mo]:go,[yo]:bo,[vo]:xo,[_s]:_o,[go]:mo,[bo]:yo,[xo]:vo,[_o]:_s};function mv(i,e){function t(){let D=!1;const oe=new mt;let H=null;const Y=new mt(0,0,0,0);return{setMask:function(he){H!==he&&!D&&(i.colorMask(he,he,he,he),H=he)},setLocked:function(he){D=he},setClear:function(he,ce,Le,ht,Et){Et===!0&&(he*=ht,ce*=ht,Le*=ht),oe.set(he,ce,Le,ht),Y.equals(oe)===!1&&(i.clearColor(he,ce,Le,ht),Y.copy(oe))},reset:function(){D=!1,H=null,Y.set(-1,0,0,0)}}}function n(){let D=!1,oe=!1,H=null,Y=null,he=null;return{setReversed:function(ce){if(oe!==ce){const Le=e.get("EXT_clip_control");oe?Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.ZERO_TO_ONE_EXT):Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.NEGATIVE_ONE_TO_ONE_EXT);const ht=he;he=null,this.setClear(ht)}oe=ce},getReversed:function(){return oe},setTest:function(ce){ce?se(i.DEPTH_TEST):Te(i.DEPTH_TEST)},setMask:function(ce){H!==ce&&!D&&(i.depthMask(ce),H=ce)},setFunc:function(ce){if(oe&&(ce=pv[ce]),Y!==ce){switch(ce){case mo:i.depthFunc(i.NEVER);break;case go:i.depthFunc(i.ALWAYS);break;case yo:i.depthFunc(i.LESS);break;case _s:i.depthFunc(i.LEQUAL);break;case vo:i.depthFunc(i.EQUAL);break;case _o:i.depthFunc(i.GEQUAL);break;case bo:i.depthFunc(i.GREATER);break;case xo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Y=ce}},setLocked:function(ce){D=ce},setClear:function(ce){he!==ce&&(oe&&(ce=1-ce),i.clearDepth(ce),he=ce)},reset:function(){D=!1,H=null,Y=null,he=null,oe=!1}}}function s(){let D=!1,oe=null,H=null,Y=null,he=null,ce=null,Le=null,ht=null,Et=null;return{setTest:function(Qe){D||(Qe?se(i.STENCIL_TEST):Te(i.STENCIL_TEST))},setMask:function(Qe){oe!==Qe&&!D&&(i.stencilMask(Qe),oe=Qe)},setFunc:function(Qe,Qt,Sn){(H!==Qe||Y!==Qt||he!==Sn)&&(i.stencilFunc(Qe,Qt,Sn),H=Qe,Y=Qt,he=Sn)},setOp:function(Qe,Qt,Sn){(ce!==Qe||Le!==Qt||ht!==Sn)&&(i.stencilOp(Qe,Qt,Sn),ce=Qe,Le=Qt,ht=Sn)},setLocked:function(Qe){D=Qe},setClear:function(Qe){Et!==Qe&&(i.clearStencil(Qe),Et=Qe)},reset:function(){D=!1,oe=null,H=null,Y=null,he=null,ce=null,Le=null,ht=null,Et=null}}}const a=new t,r=new n,o=new s,l=new WeakMap,c=new WeakMap;let u={},h={},d=new WeakMap,p=[],g=null,y=!1,m=null,f=null,E=null,S=null,v=null,P=null,A=null,T=new Ge(0,0,0),k=0,w=!1,x=null,R=null,G=null,F=null,j=null;const $=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let X=!1,K=0;const B=i.getParameter(i.VERSION);B.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(B)[1]),X=K>=1):B.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),X=K>=2);let ae=null,de={};const we=i.getParameter(i.SCISSOR_BOX),Be=i.getParameter(i.VIEWPORT),Je=new mt().fromArray(we),V=new mt().fromArray(Be);function ee(D,oe,H,Y){const he=new Uint8Array(4),ce=i.createTexture();i.bindTexture(D,ce),i.texParameteri(D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(D,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Le=0;Le<H;Le++)D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?i.texImage3D(oe,0,i.RGBA,1,1,Y,0,i.RGBA,i.UNSIGNED_BYTE,he):i.texImage2D(oe+Le,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,he);return ce}const ge={};ge[i.TEXTURE_2D]=ee(i.TEXTURE_2D,i.TEXTURE_2D,1),ge[i.TEXTURE_CUBE_MAP]=ee(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ge[i.TEXTURE_2D_ARRAY]=ee(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ge[i.TEXTURE_3D]=ee(i.TEXTURE_3D,i.TEXTURE_3D,1,1),a.setClear(0,0,0,1),r.setClear(1),o.setClear(0),se(i.DEPTH_TEST),r.setFunc(_s),Pe(!1),De(fc),se(i.CULL_FACE),C(si);function se(D){u[D]!==!0&&(i.enable(D),u[D]=!0)}function Te(D){u[D]!==!1&&(i.disable(D),u[D]=!1)}function ke(D,oe){return h[D]!==oe?(i.bindFramebuffer(D,oe),h[D]=oe,D===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=oe),D===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=oe),!0):!1}function He(D,oe){let H=p,Y=!1;if(D){H=d.get(oe),H===void 0&&(H=[],d.set(oe,H));const he=D.textures;if(H.length!==he.length||H[0]!==i.COLOR_ATTACHMENT0){for(let ce=0,Le=he.length;ce<Le;ce++)H[ce]=i.COLOR_ATTACHMENT0+ce;H.length=he.length,Y=!0}}else H[0]!==i.BACK&&(H[0]=i.BACK,Y=!0);Y&&i.drawBuffers(H)}function Z(D){return g!==D?(i.useProgram(D),g=D,!0):!1}const re={[Mi]:i.FUNC_ADD,[pd]:i.FUNC_SUBTRACT,[md]:i.FUNC_REVERSE_SUBTRACT};re[gd]=i.MIN,re[yd]=i.MAX;const Me={[vd]:i.ZERO,[_d]:i.ONE,[bd]:i.SRC_COLOR,[fo]:i.SRC_ALPHA,[Td]:i.SRC_ALPHA_SATURATE,[Md]:i.DST_COLOR,[wd]:i.DST_ALPHA,[xd]:i.ONE_MINUS_SRC_COLOR,[po]:i.ONE_MINUS_SRC_ALPHA,[Ed]:i.ONE_MINUS_DST_COLOR,[Sd]:i.ONE_MINUS_DST_ALPHA,[Ad]:i.CONSTANT_COLOR,[Rd]:i.ONE_MINUS_CONSTANT_COLOR,[kd]:i.CONSTANT_ALPHA,[Cd]:i.ONE_MINUS_CONSTANT_ALPHA};function C(D,oe,H,Y,he,ce,Le,ht,Et,Qe){if(D===si){y===!0&&(Te(i.BLEND),y=!1);return}if(y===!1&&(se(i.BLEND),y=!0),D!==fd){if(D!==m||Qe!==w){if((f!==Mi||v!==Mi)&&(i.blendEquation(i.FUNC_ADD),f=Mi,v=Mi),Qe)switch(D){case ms:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case hr:i.blendFunc(i.ONE,i.ONE);break;case pc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case mc:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case ms:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case hr:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case pc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case mc:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}E=null,S=null,P=null,A=null,T.set(0,0,0),k=0,m=D,w=Qe}return}he=he||oe,ce=ce||H,Le=Le||Y,(oe!==f||he!==v)&&(i.blendEquationSeparate(re[oe],re[he]),f=oe,v=he),(H!==E||Y!==S||ce!==P||Le!==A)&&(i.blendFuncSeparate(Me[H],Me[Y],Me[ce],Me[Le]),E=H,S=Y,P=ce,A=Le),(ht.equals(T)===!1||Et!==k)&&(i.blendColor(ht.r,ht.g,ht.b,Et),T.copy(ht),k=Et),m=D,w=!1}function lt(D,oe){D.side===_n?Te(i.CULL_FACE):se(i.CULL_FACE);let H=D.side===Ht;oe&&(H=!H),Pe(H),D.blending===ms&&D.transparent===!1?C(si):C(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),r.setFunc(D.depthFunc),r.setTest(D.depthTest),r.setMask(D.depthWrite),a.setMask(D.colorWrite);const Y=D.stencilWrite;o.setTest(Y),Y&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),$e(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?se(i.SAMPLE_ALPHA_TO_COVERAGE):Te(i.SAMPLE_ALPHA_TO_COVERAGE)}function Pe(D){x!==D&&(D?i.frontFace(i.CW):i.frontFace(i.CCW),x=D)}function De(D){D!==ud?(se(i.CULL_FACE),D!==R&&(D===fc?i.cullFace(i.BACK):D===hd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Te(i.CULL_FACE),R=D}function Se(D){D!==G&&(X&&i.lineWidth(D),G=D)}function $e(D,oe,H){D?(se(i.POLYGON_OFFSET_FILL),(F!==oe||j!==H)&&(i.polygonOffset(oe,H),F=oe,j=H)):Te(i.POLYGON_OFFSET_FILL)}function Ee(D){D?se(i.SCISSOR_TEST):Te(i.SCISSOR_TEST)}function M(D){D===void 0&&(D=i.TEXTURE0+$-1),ae!==D&&(i.activeTexture(D),ae=D)}function _(D,oe,H){H===void 0&&(ae===null?H=i.TEXTURE0+$-1:H=ae);let Y=de[H];Y===void 0&&(Y={type:void 0,texture:void 0},de[H]=Y),(Y.type!==D||Y.texture!==oe)&&(ae!==H&&(i.activeTexture(H),ae=H),i.bindTexture(D,oe||ge[D]),Y.type=D,Y.texture=oe)}function N(){const D=de[ae];D!==void 0&&D.type!==void 0&&(i.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function q(){try{i.compressedTexImage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function J(){try{i.compressedTexImage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function W(){try{i.texSubImage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function be(){try{i.texSubImage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function le(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function fe(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Xe(){try{i.texStorage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function te(){try{i.texStorage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function pe(){try{i.texImage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Ae(){try{i.texImage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Re(D){Je.equals(D)===!1&&(i.scissor(D.x,D.y,D.z,D.w),Je.copy(D))}function me(D){V.equals(D)===!1&&(i.viewport(D.x,D.y,D.z,D.w),V.copy(D))}function Ve(D,oe){let H=c.get(oe);H===void 0&&(H=new WeakMap,c.set(oe,H));let Y=H.get(D);Y===void 0&&(Y=i.getUniformBlockIndex(oe,D.name),H.set(D,Y))}function Fe(D,oe){const Y=c.get(oe).get(D);l.get(oe)!==Y&&(i.uniformBlockBinding(oe,Y,D.__bindingPointIndex),l.set(oe,Y))}function it(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),r.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},ae=null,de={},h={},d=new WeakMap,p=[],g=null,y=!1,m=null,f=null,E=null,S=null,v=null,P=null,A=null,T=new Ge(0,0,0),k=0,w=!1,x=null,R=null,G=null,F=null,j=null,Je.set(0,0,i.canvas.width,i.canvas.height),V.set(0,0,i.canvas.width,i.canvas.height),a.reset(),r.reset(),o.reset()}return{buffers:{color:a,depth:r,stencil:o},enable:se,disable:Te,bindFramebuffer:ke,drawBuffers:He,useProgram:Z,setBlending:C,setMaterial:lt,setFlipSided:Pe,setCullFace:De,setLineWidth:Se,setPolygonOffset:$e,setScissorTest:Ee,activeTexture:M,bindTexture:_,unbindTexture:N,compressedTexImage2D:q,compressedTexImage3D:J,texImage2D:pe,texImage3D:Ae,updateUBOMapping:Ve,uniformBlockBinding:Fe,texStorage2D:Xe,texStorage3D:te,texSubImage2D:W,texSubImage3D:be,compressedTexSubImage2D:le,compressedTexSubImage3D:fe,scissor:Re,viewport:me,reset:it}}function uu(i,e,t,n){const s=gv(n);switch(t){case qu:return i*e;case $u:return i*e;case Ku:return i*e*2;case Zu:return i*e/s.components*s.byteLength;case bl:return i*e/s.components*s.byteLength;case Ju:return i*e*2/s.components*s.byteLength;case xl:return i*e*2/s.components*s.byteLength;case Yu:return i*e*3/s.components*s.byteLength;case on:return i*e*4/s.components*s.byteLength;case wl:return i*e*4/s.components*s.byteLength;case nr:case ir:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case sr:case ar:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ao:case ko:return Math.max(i,16)*Math.max(e,8)/4;case To:case Ro:return Math.max(i,8)*Math.max(e,8)/2;case Co:case Po:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Do:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Lo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Uo:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Io:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case No:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Fo:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Oo:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case zo:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Bo:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Ho:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Go:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Vo:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Wo:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Xo:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case jo:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case rr:case qo:case Yo:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Qu:case $o:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Ko:case Zo:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function gv(i){switch(i){case zn:case Wu:return{byteLength:1,components:1};case Qs:case Xu:case la:return{byteLength:2,components:1};case vl:case _l:return{byteLength:2,components:4};case Ni:case yl:case Un:return{byteLength:4,components:1};case ju:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function yv(i,e,t,n,s,a,r){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ze,u=new WeakMap;let h;const d=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(M,_){return p?new OffscreenCanvas(M,_):fr("canvas")}function y(M,_,N){let q=1;const J=Ee(M);if((J.width>N||J.height>N)&&(q=N/Math.max(J.width,J.height)),q<1)if(typeof HTMLImageElement<"u"&&M instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&M instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&M instanceof ImageBitmap||typeof VideoFrame<"u"&&M instanceof VideoFrame){const W=Math.floor(q*J.width),be=Math.floor(q*J.height);h===void 0&&(h=g(W,be));const le=_?g(W,be):h;return le.width=W,le.height=be,le.getContext("2d").drawImage(M,0,0,W,be),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+W+"x"+be+")."),le}else return"data"in M&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),M;return M}function m(M){return M.generateMipmaps}function f(M){i.generateMipmap(M)}function E(M){return M.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:M.isWebGL3DRenderTarget?i.TEXTURE_3D:M.isWebGLArrayRenderTarget||M.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(M,_,N,q,J=!1){if(M!==null){if(i[M]!==void 0)return i[M];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+M+"'")}let W=_;if(_===i.RED&&(N===i.FLOAT&&(W=i.R32F),N===i.HALF_FLOAT&&(W=i.R16F),N===i.UNSIGNED_BYTE&&(W=i.R8)),_===i.RED_INTEGER&&(N===i.UNSIGNED_BYTE&&(W=i.R8UI),N===i.UNSIGNED_SHORT&&(W=i.R16UI),N===i.UNSIGNED_INT&&(W=i.R32UI),N===i.BYTE&&(W=i.R8I),N===i.SHORT&&(W=i.R16I),N===i.INT&&(W=i.R32I)),_===i.RG&&(N===i.FLOAT&&(W=i.RG32F),N===i.HALF_FLOAT&&(W=i.RG16F),N===i.UNSIGNED_BYTE&&(W=i.RG8)),_===i.RG_INTEGER&&(N===i.UNSIGNED_BYTE&&(W=i.RG8UI),N===i.UNSIGNED_SHORT&&(W=i.RG16UI),N===i.UNSIGNED_INT&&(W=i.RG32UI),N===i.BYTE&&(W=i.RG8I),N===i.SHORT&&(W=i.RG16I),N===i.INT&&(W=i.RG32I)),_===i.RGB_INTEGER&&(N===i.UNSIGNED_BYTE&&(W=i.RGB8UI),N===i.UNSIGNED_SHORT&&(W=i.RGB16UI),N===i.UNSIGNED_INT&&(W=i.RGB32UI),N===i.BYTE&&(W=i.RGB8I),N===i.SHORT&&(W=i.RGB16I),N===i.INT&&(W=i.RGB32I)),_===i.RGBA_INTEGER&&(N===i.UNSIGNED_BYTE&&(W=i.RGBA8UI),N===i.UNSIGNED_SHORT&&(W=i.RGBA16UI),N===i.UNSIGNED_INT&&(W=i.RGBA32UI),N===i.BYTE&&(W=i.RGBA8I),N===i.SHORT&&(W=i.RGBA16I),N===i.INT&&(W=i.RGBA32I)),_===i.RGB&&N===i.UNSIGNED_INT_5_9_9_9_REV&&(W=i.RGB9_E5),_===i.RGBA){const be=J?Sr:qe.getTransfer(q);N===i.FLOAT&&(W=i.RGBA32F),N===i.HALF_FLOAT&&(W=i.RGBA16F),N===i.UNSIGNED_BYTE&&(W=be===et?i.SRGB8_ALPHA8:i.RGBA8),N===i.UNSIGNED_SHORT_4_4_4_4&&(W=i.RGBA4),N===i.UNSIGNED_SHORT_5_5_5_1&&(W=i.RGB5_A1)}return(W===i.R16F||W===i.R32F||W===i.RG16F||W===i.RG32F||W===i.RGBA16F||W===i.RGBA32F)&&e.get("EXT_color_buffer_float"),W}function v(M,_){let N;return M?_===null||_===Ni||_===ws?N=i.DEPTH24_STENCIL8:_===Un?N=i.DEPTH32F_STENCIL8:_===Qs&&(N=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===Ni||_===ws?N=i.DEPTH_COMPONENT24:_===Un?N=i.DEPTH_COMPONENT32F:_===Qs&&(N=i.DEPTH_COMPONENT16),N}function P(M,_){return m(M)===!0||M.isFramebufferTexture&&M.minFilter!==ln&&M.minFilter!==Zt?Math.log2(Math.max(_.width,_.height))+1:M.mipmaps!==void 0&&M.mipmaps.length>0?M.mipmaps.length:M.isCompressedTexture&&Array.isArray(M.image)?_.mipmaps.length:1}function A(M){const _=M.target;_.removeEventListener("dispose",A),k(_),_.isVideoTexture&&u.delete(_)}function T(M){const _=M.target;_.removeEventListener("dispose",T),x(_)}function k(M){const _=n.get(M);if(_.__webglInit===void 0)return;const N=M.source,q=d.get(N);if(q){const J=q[_.__cacheKey];J.usedTimes--,J.usedTimes===0&&w(M),Object.keys(q).length===0&&d.delete(N)}n.remove(M)}function w(M){const _=n.get(M);i.deleteTexture(_.__webglTexture);const N=M.source,q=d.get(N);delete q[_.__cacheKey],r.memory.textures--}function x(M){const _=n.get(M);if(M.depthTexture&&(M.depthTexture.dispose(),n.remove(M.depthTexture)),M.isWebGLCubeRenderTarget)for(let q=0;q<6;q++){if(Array.isArray(_.__webglFramebuffer[q]))for(let J=0;J<_.__webglFramebuffer[q].length;J++)i.deleteFramebuffer(_.__webglFramebuffer[q][J]);else i.deleteFramebuffer(_.__webglFramebuffer[q]);_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer[q])}else{if(Array.isArray(_.__webglFramebuffer))for(let q=0;q<_.__webglFramebuffer.length;q++)i.deleteFramebuffer(_.__webglFramebuffer[q]);else i.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&i.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let q=0;q<_.__webglColorRenderbuffer.length;q++)_.__webglColorRenderbuffer[q]&&i.deleteRenderbuffer(_.__webglColorRenderbuffer[q]);_.__webglDepthRenderbuffer&&i.deleteRenderbuffer(_.__webglDepthRenderbuffer)}const N=M.textures;for(let q=0,J=N.length;q<J;q++){const W=n.get(N[q]);W.__webglTexture&&(i.deleteTexture(W.__webglTexture),r.memory.textures--),n.remove(N[q])}n.remove(M)}let R=0;function G(){R=0}function F(){const M=R;return M>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+M+" texture units while this GPU supports only "+s.maxTextures),R+=1,M}function j(M){const _=[];return _.push(M.wrapS),_.push(M.wrapT),_.push(M.wrapR||0),_.push(M.magFilter),_.push(M.minFilter),_.push(M.anisotropy),_.push(M.internalFormat),_.push(M.format),_.push(M.type),_.push(M.generateMipmaps),_.push(M.premultiplyAlpha),_.push(M.flipY),_.push(M.unpackAlignment),_.push(M.colorSpace),_.join()}function $(M,_){const N=n.get(M);if(M.isVideoTexture&&Se(M),M.isRenderTargetTexture===!1&&M.version>0&&N.__version!==M.version){const q=M.image;if(q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{V(N,M,_);return}}t.bindTexture(i.TEXTURE_2D,N.__webglTexture,i.TEXTURE0+_)}function X(M,_){const N=n.get(M);if(M.version>0&&N.__version!==M.version){V(N,M,_);return}t.bindTexture(i.TEXTURE_2D_ARRAY,N.__webglTexture,i.TEXTURE0+_)}function K(M,_){const N=n.get(M);if(M.version>0&&N.__version!==M.version){V(N,M,_);return}t.bindTexture(i.TEXTURE_3D,N.__webglTexture,i.TEXTURE0+_)}function B(M,_){const N=n.get(M);if(M.version>0&&N.__version!==M.version){ee(N,M,_);return}t.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+_)}const ae={[Mo]:i.REPEAT,[Ai]:i.CLAMP_TO_EDGE,[Eo]:i.MIRRORED_REPEAT},de={[ln]:i.NEAREST,[Bd]:i.NEAREST_MIPMAP_NEAREST,[_a]:i.NEAREST_MIPMAP_LINEAR,[Zt]:i.LINEAR,[Pr]:i.LINEAR_MIPMAP_NEAREST,[ni]:i.LINEAR_MIPMAP_LINEAR},we={[Xd]:i.NEVER,[Zd]:i.ALWAYS,[jd]:i.LESS,[eh]:i.LEQUAL,[qd]:i.EQUAL,[Kd]:i.GEQUAL,[Yd]:i.GREATER,[$d]:i.NOTEQUAL};function Be(M,_){if(_.type===Un&&e.has("OES_texture_float_linear")===!1&&(_.magFilter===Zt||_.magFilter===Pr||_.magFilter===_a||_.magFilter===ni||_.minFilter===Zt||_.minFilter===Pr||_.minFilter===_a||_.minFilter===ni)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(M,i.TEXTURE_WRAP_S,ae[_.wrapS]),i.texParameteri(M,i.TEXTURE_WRAP_T,ae[_.wrapT]),(M===i.TEXTURE_3D||M===i.TEXTURE_2D_ARRAY)&&i.texParameteri(M,i.TEXTURE_WRAP_R,ae[_.wrapR]),i.texParameteri(M,i.TEXTURE_MAG_FILTER,de[_.magFilter]),i.texParameteri(M,i.TEXTURE_MIN_FILTER,de[_.minFilter]),_.compareFunction&&(i.texParameteri(M,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(M,i.TEXTURE_COMPARE_FUNC,we[_.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===ln||_.minFilter!==_a&&_.minFilter!==ni||_.type===Un&&e.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||n.get(_).__currentAnisotropy){const N=e.get("EXT_texture_filter_anisotropic");i.texParameterf(M,N.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),n.get(_).__currentAnisotropy=_.anisotropy}}}function Je(M,_){let N=!1;M.__webglInit===void 0&&(M.__webglInit=!0,_.addEventListener("dispose",A));const q=_.source;let J=d.get(q);J===void 0&&(J={},d.set(q,J));const W=j(_);if(W!==M.__cacheKey){J[W]===void 0&&(J[W]={texture:i.createTexture(),usedTimes:0},r.memory.textures++,N=!0),J[W].usedTimes++;const be=J[M.__cacheKey];be!==void 0&&(J[M.__cacheKey].usedTimes--,be.usedTimes===0&&w(_)),M.__cacheKey=W,M.__webglTexture=J[W].texture}return N}function V(M,_,N){let q=i.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(q=i.TEXTURE_2D_ARRAY),_.isData3DTexture&&(q=i.TEXTURE_3D);const J=Je(M,_),W=_.source;t.bindTexture(q,M.__webglTexture,i.TEXTURE0+N);const be=n.get(W);if(W.version!==be.__version||J===!0){t.activeTexture(i.TEXTURE0+N);const le=qe.getPrimaries(qe.workingColorSpace),fe=_.colorSpace===Qn?null:qe.getPrimaries(_.colorSpace),Xe=_.colorSpace===Qn||le===fe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Xe);let te=y(_.image,!1,s.maxTextureSize);te=$e(_,te);const pe=a.convert(_.format,_.colorSpace),Ae=a.convert(_.type);let Re=S(_.internalFormat,pe,Ae,_.colorSpace,_.isVideoTexture);Be(q,_);let me;const Ve=_.mipmaps,Fe=_.isVideoTexture!==!0,it=be.__version===void 0||J===!0,D=W.dataReady,oe=P(_,te);if(_.isDepthTexture)Re=v(_.format===Ss,_.type),it&&(Fe?t.texStorage2D(i.TEXTURE_2D,1,Re,te.width,te.height):t.texImage2D(i.TEXTURE_2D,0,Re,te.width,te.height,0,pe,Ae,null));else if(_.isDataTexture)if(Ve.length>0){Fe&&it&&t.texStorage2D(i.TEXTURE_2D,oe,Re,Ve[0].width,Ve[0].height);for(let H=0,Y=Ve.length;H<Y;H++)me=Ve[H],Fe?D&&t.texSubImage2D(i.TEXTURE_2D,H,0,0,me.width,me.height,pe,Ae,me.data):t.texImage2D(i.TEXTURE_2D,H,Re,me.width,me.height,0,pe,Ae,me.data);_.generateMipmaps=!1}else Fe?(it&&t.texStorage2D(i.TEXTURE_2D,oe,Re,te.width,te.height),D&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,te.width,te.height,pe,Ae,te.data)):t.texImage2D(i.TEXTURE_2D,0,Re,te.width,te.height,0,pe,Ae,te.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){Fe&&it&&t.texStorage3D(i.TEXTURE_2D_ARRAY,oe,Re,Ve[0].width,Ve[0].height,te.depth);for(let H=0,Y=Ve.length;H<Y;H++)if(me=Ve[H],_.format!==on)if(pe!==null)if(Fe){if(D)if(_.layerUpdates.size>0){const he=uu(me.width,me.height,_.format,_.type);for(const ce of _.layerUpdates){const Le=me.data.subarray(ce*he/me.data.BYTES_PER_ELEMENT,(ce+1)*he/me.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,H,0,0,ce,me.width,me.height,1,pe,Le)}_.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,H,0,0,0,me.width,me.height,te.depth,pe,me.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,H,Re,me.width,me.height,te.depth,0,me.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Fe?D&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,H,0,0,0,me.width,me.height,te.depth,pe,Ae,me.data):t.texImage3D(i.TEXTURE_2D_ARRAY,H,Re,me.width,me.height,te.depth,0,pe,Ae,me.data)}else{Fe&&it&&t.texStorage2D(i.TEXTURE_2D,oe,Re,Ve[0].width,Ve[0].height);for(let H=0,Y=Ve.length;H<Y;H++)me=Ve[H],_.format!==on?pe!==null?Fe?D&&t.compressedTexSubImage2D(i.TEXTURE_2D,H,0,0,me.width,me.height,pe,me.data):t.compressedTexImage2D(i.TEXTURE_2D,H,Re,me.width,me.height,0,me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Fe?D&&t.texSubImage2D(i.TEXTURE_2D,H,0,0,me.width,me.height,pe,Ae,me.data):t.texImage2D(i.TEXTURE_2D,H,Re,me.width,me.height,0,pe,Ae,me.data)}else if(_.isDataArrayTexture)if(Fe){if(it&&t.texStorage3D(i.TEXTURE_2D_ARRAY,oe,Re,te.width,te.height,te.depth),D)if(_.layerUpdates.size>0){const H=uu(te.width,te.height,_.format,_.type);for(const Y of _.layerUpdates){const he=te.data.subarray(Y*H/te.data.BYTES_PER_ELEMENT,(Y+1)*H/te.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Y,te.width,te.height,1,pe,Ae,he)}_.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,te.width,te.height,te.depth,pe,Ae,te.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Re,te.width,te.height,te.depth,0,pe,Ae,te.data);else if(_.isData3DTexture)Fe?(it&&t.texStorage3D(i.TEXTURE_3D,oe,Re,te.width,te.height,te.depth),D&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,te.width,te.height,te.depth,pe,Ae,te.data)):t.texImage3D(i.TEXTURE_3D,0,Re,te.width,te.height,te.depth,0,pe,Ae,te.data);else if(_.isFramebufferTexture){if(it)if(Fe)t.texStorage2D(i.TEXTURE_2D,oe,Re,te.width,te.height);else{let H=te.width,Y=te.height;for(let he=0;he<oe;he++)t.texImage2D(i.TEXTURE_2D,he,Re,H,Y,0,pe,Ae,null),H>>=1,Y>>=1}}else if(Ve.length>0){if(Fe&&it){const H=Ee(Ve[0]);t.texStorage2D(i.TEXTURE_2D,oe,Re,H.width,H.height)}for(let H=0,Y=Ve.length;H<Y;H++)me=Ve[H],Fe?D&&t.texSubImage2D(i.TEXTURE_2D,H,0,0,pe,Ae,me):t.texImage2D(i.TEXTURE_2D,H,Re,pe,Ae,me);_.generateMipmaps=!1}else if(Fe){if(it){const H=Ee(te);t.texStorage2D(i.TEXTURE_2D,oe,Re,H.width,H.height)}D&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,pe,Ae,te)}else t.texImage2D(i.TEXTURE_2D,0,Re,pe,Ae,te);m(_)&&f(q),be.__version=W.version,_.onUpdate&&_.onUpdate(_)}M.__version=_.version}function ee(M,_,N){if(_.image.length!==6)return;const q=Je(M,_),J=_.source;t.bindTexture(i.TEXTURE_CUBE_MAP,M.__webglTexture,i.TEXTURE0+N);const W=n.get(J);if(J.version!==W.__version||q===!0){t.activeTexture(i.TEXTURE0+N);const be=qe.getPrimaries(qe.workingColorSpace),le=_.colorSpace===Qn?null:qe.getPrimaries(_.colorSpace),fe=_.colorSpace===Qn||be===le?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,fe);const Xe=_.isCompressedTexture||_.image[0].isCompressedTexture,te=_.image[0]&&_.image[0].isDataTexture,pe=[];for(let Y=0;Y<6;Y++)!Xe&&!te?pe[Y]=y(_.image[Y],!0,s.maxCubemapSize):pe[Y]=te?_.image[Y].image:_.image[Y],pe[Y]=$e(_,pe[Y]);const Ae=pe[0],Re=a.convert(_.format,_.colorSpace),me=a.convert(_.type),Ve=S(_.internalFormat,Re,me,_.colorSpace),Fe=_.isVideoTexture!==!0,it=W.__version===void 0||q===!0,D=J.dataReady;let oe=P(_,Ae);Be(i.TEXTURE_CUBE_MAP,_);let H;if(Xe){Fe&&it&&t.texStorage2D(i.TEXTURE_CUBE_MAP,oe,Ve,Ae.width,Ae.height);for(let Y=0;Y<6;Y++){H=pe[Y].mipmaps;for(let he=0;he<H.length;he++){const ce=H[he];_.format!==on?Re!==null?Fe?D&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,he,0,0,ce.width,ce.height,Re,ce.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,he,Ve,ce.width,ce.height,0,ce.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Fe?D&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,he,0,0,ce.width,ce.height,Re,me,ce.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,he,Ve,ce.width,ce.height,0,Re,me,ce.data)}}}else{if(H=_.mipmaps,Fe&&it){H.length>0&&oe++;const Y=Ee(pe[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,oe,Ve,Y.width,Y.height)}for(let Y=0;Y<6;Y++)if(te){Fe?D&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,0,0,pe[Y].width,pe[Y].height,Re,me,pe[Y].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,Ve,pe[Y].width,pe[Y].height,0,Re,me,pe[Y].data);for(let he=0;he<H.length;he++){const Le=H[he].image[Y].image;Fe?D&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,he+1,0,0,Le.width,Le.height,Re,me,Le.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,he+1,Ve,Le.width,Le.height,0,Re,me,Le.data)}}else{Fe?D&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,0,0,Re,me,pe[Y]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,Ve,Re,me,pe[Y]);for(let he=0;he<H.length;he++){const ce=H[he];Fe?D&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,he+1,0,0,Re,me,ce.image[Y]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,he+1,Ve,Re,me,ce.image[Y])}}}m(_)&&f(i.TEXTURE_CUBE_MAP),W.__version=J.version,_.onUpdate&&_.onUpdate(_)}M.__version=_.version}function ge(M,_,N,q,J,W){const be=a.convert(N.format,N.colorSpace),le=a.convert(N.type),fe=S(N.internalFormat,be,le,N.colorSpace),Xe=n.get(_),te=n.get(N);if(te.__renderTarget=_,!Xe.__hasExternalTextures){const pe=Math.max(1,_.width>>W),Ae=Math.max(1,_.height>>W);J===i.TEXTURE_3D||J===i.TEXTURE_2D_ARRAY?t.texImage3D(J,W,fe,pe,Ae,_.depth,0,be,le,null):t.texImage2D(J,W,fe,pe,Ae,0,be,le,null)}t.bindFramebuffer(i.FRAMEBUFFER,M),De(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,q,J,te.__webglTexture,0,Pe(_)):(J===i.TEXTURE_2D||J>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,q,J,te.__webglTexture,W),t.bindFramebuffer(i.FRAMEBUFFER,null)}function se(M,_,N){if(i.bindRenderbuffer(i.RENDERBUFFER,M),_.depthBuffer){const q=_.depthTexture,J=q&&q.isDepthTexture?q.type:null,W=v(_.stencilBuffer,J),be=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,le=Pe(_);De(_)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,le,W,_.width,_.height):N?i.renderbufferStorageMultisample(i.RENDERBUFFER,le,W,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,W,_.width,_.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,be,i.RENDERBUFFER,M)}else{const q=_.textures;for(let J=0;J<q.length;J++){const W=q[J],be=a.convert(W.format,W.colorSpace),le=a.convert(W.type),fe=S(W.internalFormat,be,le,W.colorSpace),Xe=Pe(_);N&&De(_)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Xe,fe,_.width,_.height):De(_)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Xe,fe,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,fe,_.width,_.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Te(M,_){if(_&&_.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,M),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const q=n.get(_.depthTexture);q.__renderTarget=_,(!q.__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)&&(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),$(_.depthTexture,0);const J=q.__webglTexture,W=Pe(_);if(_.depthTexture.format===gs)De(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,J,0,W):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,J,0);else if(_.depthTexture.format===Ss)De(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,J,0,W):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,J,0);else throw new Error("Unknown depthTexture format")}function ke(M){const _=n.get(M),N=M.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==M.depthTexture){const q=M.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),q){const J=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,q.removeEventListener("dispose",J)};q.addEventListener("dispose",J),_.__depthDisposeCallback=J}_.__boundDepthTexture=q}if(M.depthTexture&&!_.__autoAllocateDepthBuffer){if(N)throw new Error("target.depthTexture not supported in Cube render targets");Te(_.__webglFramebuffer,M)}else if(N){_.__webglDepthbuffer=[];for(let q=0;q<6;q++)if(t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[q]),_.__webglDepthbuffer[q]===void 0)_.__webglDepthbuffer[q]=i.createRenderbuffer(),se(_.__webglDepthbuffer[q],M,!1);else{const J=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,W=_.__webglDepthbuffer[q];i.bindRenderbuffer(i.RENDERBUFFER,W),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,W)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=i.createRenderbuffer(),se(_.__webglDepthbuffer,M,!1);else{const q=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,J=_.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,J),i.framebufferRenderbuffer(i.FRAMEBUFFER,q,i.RENDERBUFFER,J)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function He(M,_,N){const q=n.get(M);_!==void 0&&ge(q.__webglFramebuffer,M,M.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),N!==void 0&&ke(M)}function Z(M){const _=M.texture,N=n.get(M),q=n.get(_);M.addEventListener("dispose",T);const J=M.textures,W=M.isWebGLCubeRenderTarget===!0,be=J.length>1;if(be||(q.__webglTexture===void 0&&(q.__webglTexture=i.createTexture()),q.__version=_.version,r.memory.textures++),W){N.__webglFramebuffer=[];for(let le=0;le<6;le++)if(_.mipmaps&&_.mipmaps.length>0){N.__webglFramebuffer[le]=[];for(let fe=0;fe<_.mipmaps.length;fe++)N.__webglFramebuffer[le][fe]=i.createFramebuffer()}else N.__webglFramebuffer[le]=i.createFramebuffer()}else{if(_.mipmaps&&_.mipmaps.length>0){N.__webglFramebuffer=[];for(let le=0;le<_.mipmaps.length;le++)N.__webglFramebuffer[le]=i.createFramebuffer()}else N.__webglFramebuffer=i.createFramebuffer();if(be)for(let le=0,fe=J.length;le<fe;le++){const Xe=n.get(J[le]);Xe.__webglTexture===void 0&&(Xe.__webglTexture=i.createTexture(),r.memory.textures++)}if(M.samples>0&&De(M)===!1){N.__webglMultisampledFramebuffer=i.createFramebuffer(),N.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,N.__webglMultisampledFramebuffer);for(let le=0;le<J.length;le++){const fe=J[le];N.__webglColorRenderbuffer[le]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,N.__webglColorRenderbuffer[le]);const Xe=a.convert(fe.format,fe.colorSpace),te=a.convert(fe.type),pe=S(fe.internalFormat,Xe,te,fe.colorSpace,M.isXRRenderTarget===!0),Ae=Pe(M);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ae,pe,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+le,i.RENDERBUFFER,N.__webglColorRenderbuffer[le])}i.bindRenderbuffer(i.RENDERBUFFER,null),M.depthBuffer&&(N.__webglDepthRenderbuffer=i.createRenderbuffer(),se(N.__webglDepthRenderbuffer,M,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(W){t.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture),Be(i.TEXTURE_CUBE_MAP,_);for(let le=0;le<6;le++)if(_.mipmaps&&_.mipmaps.length>0)for(let fe=0;fe<_.mipmaps.length;fe++)ge(N.__webglFramebuffer[le][fe],M,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+le,fe);else ge(N.__webglFramebuffer[le],M,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+le,0);m(_)&&f(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(be){for(let le=0,fe=J.length;le<fe;le++){const Xe=J[le],te=n.get(Xe);t.bindTexture(i.TEXTURE_2D,te.__webglTexture),Be(i.TEXTURE_2D,Xe),ge(N.__webglFramebuffer,M,Xe,i.COLOR_ATTACHMENT0+le,i.TEXTURE_2D,0),m(Xe)&&f(i.TEXTURE_2D)}t.unbindTexture()}else{let le=i.TEXTURE_2D;if((M.isWebGL3DRenderTarget||M.isWebGLArrayRenderTarget)&&(le=M.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(le,q.__webglTexture),Be(le,_),_.mipmaps&&_.mipmaps.length>0)for(let fe=0;fe<_.mipmaps.length;fe++)ge(N.__webglFramebuffer[fe],M,_,i.COLOR_ATTACHMENT0,le,fe);else ge(N.__webglFramebuffer,M,_,i.COLOR_ATTACHMENT0,le,0);m(_)&&f(le),t.unbindTexture()}M.depthBuffer&&ke(M)}function re(M){const _=M.textures;for(let N=0,q=_.length;N<q;N++){const J=_[N];if(m(J)){const W=E(M),be=n.get(J).__webglTexture;t.bindTexture(W,be),f(W),t.unbindTexture()}}}const Me=[],C=[];function lt(M){if(M.samples>0){if(De(M)===!1){const _=M.textures,N=M.width,q=M.height;let J=i.COLOR_BUFFER_BIT;const W=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,be=n.get(M),le=_.length>1;if(le)for(let fe=0;fe<_.length;fe++)t.bindFramebuffer(i.FRAMEBUFFER,be.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,be.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,be.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,be.__webglFramebuffer);for(let fe=0;fe<_.length;fe++){if(M.resolveDepthBuffer&&(M.depthBuffer&&(J|=i.DEPTH_BUFFER_BIT),M.stencilBuffer&&M.resolveStencilBuffer&&(J|=i.STENCIL_BUFFER_BIT)),le){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,be.__webglColorRenderbuffer[fe]);const Xe=n.get(_[fe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Xe,0)}i.blitFramebuffer(0,0,N,q,0,0,N,q,J,i.NEAREST),l===!0&&(Me.length=0,C.length=0,Me.push(i.COLOR_ATTACHMENT0+fe),M.depthBuffer&&M.resolveDepthBuffer===!1&&(Me.push(W),C.push(W),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,C)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Me))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),le)for(let fe=0;fe<_.length;fe++){t.bindFramebuffer(i.FRAMEBUFFER,be.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.RENDERBUFFER,be.__webglColorRenderbuffer[fe]);const Xe=n.get(_[fe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,be.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.TEXTURE_2D,Xe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,be.__webglMultisampledFramebuffer)}else if(M.depthBuffer&&M.resolveDepthBuffer===!1&&l){const _=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[_])}}}function Pe(M){return Math.min(s.maxSamples,M.samples)}function De(M){const _=n.get(M);return M.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function Se(M){const _=r.render.frame;u.get(M)!==_&&(u.set(M,_),M.update())}function $e(M,_){const N=M.colorSpace,q=M.format,J=M.type;return M.isCompressedTexture===!0||M.isVideoTexture===!0||N!==Rs&&N!==Qn&&(qe.getTransfer(N)===et?(q!==on||J!==zn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",N)),_}function Ee(M){return typeof HTMLImageElement<"u"&&M instanceof HTMLImageElement?(c.width=M.naturalWidth||M.width,c.height=M.naturalHeight||M.height):typeof VideoFrame<"u"&&M instanceof VideoFrame?(c.width=M.displayWidth,c.height=M.displayHeight):(c.width=M.width,c.height=M.height),c}this.allocateTextureUnit=F,this.resetTextureUnits=G,this.setTexture2D=$,this.setTexture2DArray=X,this.setTexture3D=K,this.setTextureCube=B,this.rebindTextures=He,this.setupRenderTarget=Z,this.updateRenderTargetMipmap=re,this.updateMultisampleRenderTarget=lt,this.setupDepthRenderbuffer=ke,this.setupFrameBufferTexture=ge,this.useMultisampledRTT=De}function vv(i,e){function t(n,s=Qn){let a;const r=qe.getTransfer(s);if(n===zn)return i.UNSIGNED_BYTE;if(n===vl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===_l)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ju)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Wu)return i.BYTE;if(n===Xu)return i.SHORT;if(n===Qs)return i.UNSIGNED_SHORT;if(n===yl)return i.INT;if(n===Ni)return i.UNSIGNED_INT;if(n===Un)return i.FLOAT;if(n===la)return i.HALF_FLOAT;if(n===qu)return i.ALPHA;if(n===Yu)return i.RGB;if(n===on)return i.RGBA;if(n===$u)return i.LUMINANCE;if(n===Ku)return i.LUMINANCE_ALPHA;if(n===gs)return i.DEPTH_COMPONENT;if(n===Ss)return i.DEPTH_STENCIL;if(n===Zu)return i.RED;if(n===bl)return i.RED_INTEGER;if(n===Ju)return i.RG;if(n===xl)return i.RG_INTEGER;if(n===wl)return i.RGBA_INTEGER;if(n===nr||n===ir||n===sr||n===ar)if(r===et)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(n===nr)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ir)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===sr)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ar)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(n===nr)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ir)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===sr)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ar)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===To||n===Ao||n===Ro||n===ko)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(n===To)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ao)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ro)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ko)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Co||n===Po||n===Do)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(n===Co||n===Po)return r===et?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(n===Do)return r===et?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Lo||n===Uo||n===Io||n===No||n===Fo||n===Oo||n===zo||n===Bo||n===Ho||n===Go||n===Vo||n===Wo||n===Xo||n===jo)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(n===Lo)return r===et?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Uo)return r===et?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Io)return r===et?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===No)return r===et?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Fo)return r===et?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Oo)return r===et?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===zo)return r===et?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Bo)return r===et?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ho)return r===et?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Go)return r===et?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Vo)return r===et?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Wo)return r===et?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Xo)return r===et?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===jo)return r===et?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===rr||n===qo||n===Yo)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(n===rr)return r===et?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===qo)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Yo)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Qu||n===$o||n===Ko||n===Zo)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(n===rr)return a.COMPRESSED_RED_RGTC1_EXT;if(n===$o)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ko)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Zo)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ws?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}class _v extends Yt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class Ri extends It{constructor(){super(),this.isGroup=!0,this.type="Group"}}const bv={type:"move"};class so{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ri,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ri,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ri,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,a=null,r=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){r=!0;for(const y of e.hand.values()){const m=t.getJointPose(y,n),f=this._getHandJoint(c,y);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}const u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),p=.02,g=.005;c.inputState.pinching&&d>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,n),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&a!==null&&(s=a),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(bv)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=a!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Ri;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const xv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,wv=`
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

}`;class Sv{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){const s=new Ut,a=e.properties.get(s);a.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Hn({vertexShader:xv,fragmentShader:wv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Lt(new zt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Mv extends Bi{constructor(e,t){super();const n=this;let s=null,a=1,r=null,o="local-floor",l=1,c=null,u=null,h=null,d=null,p=null,g=null;const y=new Sv,m=t.getContextAttributes();let f=null,E=null;const S=[],v=[],P=new ze;let A=null;const T=new Yt;T.viewport=new mt;const k=new Yt;k.viewport=new mt;const w=[T,k],x=new _v;let R=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(V){let ee=S[V];return ee===void 0&&(ee=new so,S[V]=ee),ee.getTargetRaySpace()},this.getControllerGrip=function(V){let ee=S[V];return ee===void 0&&(ee=new so,S[V]=ee),ee.getGripSpace()},this.getHand=function(V){let ee=S[V];return ee===void 0&&(ee=new so,S[V]=ee),ee.getHandSpace()};function F(V){const ee=v.indexOf(V.inputSource);if(ee===-1)return;const ge=S[ee];ge!==void 0&&(ge.update(V.inputSource,V.frame,c||r),ge.dispatchEvent({type:V.type,data:V.inputSource}))}function j(){s.removeEventListener("select",F),s.removeEventListener("selectstart",F),s.removeEventListener("selectend",F),s.removeEventListener("squeeze",F),s.removeEventListener("squeezestart",F),s.removeEventListener("squeezeend",F),s.removeEventListener("end",j),s.removeEventListener("inputsourceschange",$);for(let V=0;V<S.length;V++){const ee=v[V];ee!==null&&(v[V]=null,S[V].disconnect(ee))}R=null,G=null,y.reset(),e.setRenderTarget(f),p=null,d=null,h=null,s=null,E=null,Je.stop(),n.isPresenting=!1,e.setPixelRatio(A),e.setSize(P.width,P.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(V){a=V,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(V){o=V,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(V){c=V},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(V){if(s=V,s!==null){if(f=e.getRenderTarget(),s.addEventListener("select",F),s.addEventListener("selectstart",F),s.addEventListener("selectend",F),s.addEventListener("squeeze",F),s.addEventListener("squeezestart",F),s.addEventListener("squeezeend",F),s.addEventListener("end",j),s.addEventListener("inputsourceschange",$),m.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(P),s.renderState.layers===void 0){const ee={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:a};p=new XRWebGLLayer(s,t,ee),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),E=new Fi(p.framebufferWidth,p.framebufferHeight,{format:on,type:zn,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let ee=null,ge=null,se=null;m.depth&&(se=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ee=m.stencil?Ss:gs,ge=m.stencil?ws:Ni);const Te={colorFormat:t.RGBA8,depthFormat:se,scaleFactor:a};h=new XRWebGLBinding(s,t),d=h.createProjectionLayer(Te),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),E=new Fi(d.textureWidth,d.textureHeight,{format:on,type:zn,depthTexture:new dh(d.textureWidth,d.textureHeight,ge,void 0,void 0,void 0,void 0,void 0,void 0,ee),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await s.requestReferenceSpace(o),Je.setContext(s),Je.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function $(V){for(let ee=0;ee<V.removed.length;ee++){const ge=V.removed[ee],se=v.indexOf(ge);se>=0&&(v[se]=null,S[se].disconnect(ge))}for(let ee=0;ee<V.added.length;ee++){const ge=V.added[ee];let se=v.indexOf(ge);if(se===-1){for(let ke=0;ke<S.length;ke++)if(ke>=v.length){v.push(ge),se=ke;break}else if(v[ke]===null){v[ke]=ge,se=ke;break}if(se===-1)break}const Te=S[se];Te&&Te.connect(ge)}}const X=new L,K=new L;function B(V,ee,ge){X.setFromMatrixPosition(ee.matrixWorld),K.setFromMatrixPosition(ge.matrixWorld);const se=X.distanceTo(K),Te=ee.projectionMatrix.elements,ke=ge.projectionMatrix.elements,He=Te[14]/(Te[10]-1),Z=Te[14]/(Te[10]+1),re=(Te[9]+1)/Te[5],Me=(Te[9]-1)/Te[5],C=(Te[8]-1)/Te[0],lt=(ke[8]+1)/ke[0],Pe=He*C,De=He*lt,Se=se/(-C+lt),$e=Se*-C;if(ee.matrixWorld.decompose(V.position,V.quaternion,V.scale),V.translateX($e),V.translateZ(Se),V.matrixWorld.compose(V.position,V.quaternion,V.scale),V.matrixWorldInverse.copy(V.matrixWorld).invert(),Te[10]===-1)V.projectionMatrix.copy(ee.projectionMatrix),V.projectionMatrixInverse.copy(ee.projectionMatrixInverse);else{const Ee=He+Se,M=Z+Se,_=Pe-$e,N=De+(se-$e),q=re*Z/M*Ee,J=Me*Z/M*Ee;V.projectionMatrix.makePerspective(_,N,q,J,Ee,M),V.projectionMatrixInverse.copy(V.projectionMatrix).invert()}}function ae(V,ee){ee===null?V.matrixWorld.copy(V.matrix):V.matrixWorld.multiplyMatrices(ee.matrixWorld,V.matrix),V.matrixWorldInverse.copy(V.matrixWorld).invert()}this.updateCamera=function(V){if(s===null)return;let ee=V.near,ge=V.far;y.texture!==null&&(y.depthNear>0&&(ee=y.depthNear),y.depthFar>0&&(ge=y.depthFar)),x.near=k.near=T.near=ee,x.far=k.far=T.far=ge,(R!==x.near||G!==x.far)&&(s.updateRenderState({depthNear:x.near,depthFar:x.far}),R=x.near,G=x.far),T.layers.mask=V.layers.mask|2,k.layers.mask=V.layers.mask|4,x.layers.mask=T.layers.mask|k.layers.mask;const se=V.parent,Te=x.cameras;ae(x,se);for(let ke=0;ke<Te.length;ke++)ae(Te[ke],se);Te.length===2?B(x,T,k):x.projectionMatrix.copy(T.projectionMatrix),de(V,x,se)};function de(V,ee,ge){ge===null?V.matrix.copy(ee.matrixWorld):(V.matrix.copy(ge.matrixWorld),V.matrix.invert(),V.matrix.multiply(ee.matrixWorld)),V.matrix.decompose(V.position,V.quaternion,V.scale),V.updateMatrixWorld(!0),V.projectionMatrix.copy(ee.projectionMatrix),V.projectionMatrixInverse.copy(ee.projectionMatrixInverse),V.isPerspectiveCamera&&(V.fov=ea*2*Math.atan(1/V.projectionMatrix.elements[5]),V.zoom=1)}this.getCamera=function(){return x},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(V){l=V,d!==null&&(d.fixedFoveation=V),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=V)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(x)};let we=null;function Be(V,ee){if(u=ee.getViewerPose(c||r),g=ee,u!==null){const ge=u.views;p!==null&&(e.setRenderTargetFramebuffer(E,p.framebuffer),e.setRenderTarget(E));let se=!1;ge.length!==x.cameras.length&&(x.cameras.length=0,se=!0);for(let ke=0;ke<ge.length;ke++){const He=ge[ke];let Z=null;if(p!==null)Z=p.getViewport(He);else{const Me=h.getViewSubImage(d,He);Z=Me.viewport,ke===0&&(e.setRenderTargetTextures(E,Me.colorTexture,d.ignoreDepthValues?void 0:Me.depthStencilTexture),e.setRenderTarget(E))}let re=w[ke];re===void 0&&(re=new Yt,re.layers.enable(ke),re.viewport=new mt,w[ke]=re),re.matrix.fromArray(He.transform.matrix),re.matrix.decompose(re.position,re.quaternion,re.scale),re.projectionMatrix.fromArray(He.projectionMatrix),re.projectionMatrixInverse.copy(re.projectionMatrix).invert(),re.viewport.set(Z.x,Z.y,Z.width,Z.height),ke===0&&(x.matrix.copy(re.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale)),se===!0&&x.cameras.push(re)}const Te=s.enabledFeatures;if(Te&&Te.includes("depth-sensing")){const ke=h.getDepthInformation(ge[0]);ke&&ke.isValid&&ke.texture&&y.init(e,ke,s.renderState)}}for(let ge=0;ge<S.length;ge++){const se=v[ge],Te=S[ge];se!==null&&Te!==void 0&&Te.update(se,ee,c||r)}we&&we(V,ee),ee.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ee}),g=null}const Je=new hh;Je.setAnimationLoop(Be),this.setAnimationLoop=function(V){we=V},this.dispose=function(){}}}const gi=new Bn,Ev=new ut;function Tv(i,e){function t(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function n(m,f){f.color.getRGB(m.fogColor.value,oh(i)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function s(m,f,E,S,v){f.isMeshBasicMaterial||f.isMeshLambertMaterial?a(m,f):f.isMeshToonMaterial?(a(m,f),h(m,f)):f.isMeshPhongMaterial?(a(m,f),u(m,f)):f.isMeshStandardMaterial?(a(m,f),d(m,f),f.isMeshPhysicalMaterial&&p(m,f,v)):f.isMeshMatcapMaterial?(a(m,f),g(m,f)):f.isMeshDepthMaterial?a(m,f):f.isMeshDistanceMaterial?(a(m,f),y(m,f)):f.isMeshNormalMaterial?a(m,f):f.isLineBasicMaterial?(r(m,f),f.isLineDashedMaterial&&o(m,f)):f.isPointsMaterial?l(m,f,E,S):f.isSpriteMaterial?c(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function a(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,t(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===Ht&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,t(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===Ht&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,t(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,t(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);const E=e.get(f),S=E.envMap,v=E.envMapRotation;S&&(m.envMap.value=S,gi.copy(v),gi.x*=-1,gi.y*=-1,gi.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(gi.y*=-1,gi.z*=-1),m.envMapRotation.value.setFromMatrix4(Ev.makeRotationFromEuler(gi)),m.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,m.aoMapTransform))}function r(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform))}function o(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function l(m,f,E,S){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*E,m.scale.value=S*.5,f.map&&(m.map.value=f.map,t(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function u(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function h(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function d(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,E){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Ht&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=E.texture,m.transmissionSamplerSize.value.set(E.width,E.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function y(m,f){const E=e.get(f).light;m.referencePosition.value.setFromMatrixPosition(E.matrixWorld),m.nearDistance.value=E.shadow.camera.near,m.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Av(i,e,t,n){let s={},a={},r=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(E,S){const v=S.program;n.uniformBlockBinding(E,v)}function c(E,S){let v=s[E.id];v===void 0&&(g(E),v=u(E),s[E.id]=v,E.addEventListener("dispose",m));const P=S.program;n.updateUBOMapping(E,P);const A=e.render.frame;a[E.id]!==A&&(d(E),a[E.id]=A)}function u(E){const S=h();E.__bindingPointIndex=S;const v=i.createBuffer(),P=E.__size,A=E.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,P,A),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,S,v),v}function h(){for(let E=0;E<o;E++)if(r.indexOf(E)===-1)return r.push(E),E;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(E){const S=s[E.id],v=E.uniforms,P=E.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let A=0,T=v.length;A<T;A++){const k=Array.isArray(v[A])?v[A]:[v[A]];for(let w=0,x=k.length;w<x;w++){const R=k[w];if(p(R,A,w,P)===!0){const G=R.__offset,F=Array.isArray(R.value)?R.value:[R.value];let j=0;for(let $=0;$<F.length;$++){const X=F[$],K=y(X);typeof X=="number"||typeof X=="boolean"?(R.__data[0]=X,i.bufferSubData(i.UNIFORM_BUFFER,G+j,R.__data)):X.isMatrix3?(R.__data[0]=X.elements[0],R.__data[1]=X.elements[1],R.__data[2]=X.elements[2],R.__data[3]=0,R.__data[4]=X.elements[3],R.__data[5]=X.elements[4],R.__data[6]=X.elements[5],R.__data[7]=0,R.__data[8]=X.elements[6],R.__data[9]=X.elements[7],R.__data[10]=X.elements[8],R.__data[11]=0):(X.toArray(R.__data,j),j+=K.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,G,R.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(E,S,v,P){const A=E.value,T=S+"_"+v;if(P[T]===void 0)return typeof A=="number"||typeof A=="boolean"?P[T]=A:P[T]=A.clone(),!0;{const k=P[T];if(typeof A=="number"||typeof A=="boolean"){if(k!==A)return P[T]=A,!0}else if(k.equals(A)===!1)return k.copy(A),!0}return!1}function g(E){const S=E.uniforms;let v=0;const P=16;for(let T=0,k=S.length;T<k;T++){const w=Array.isArray(S[T])?S[T]:[S[T]];for(let x=0,R=w.length;x<R;x++){const G=w[x],F=Array.isArray(G.value)?G.value:[G.value];for(let j=0,$=F.length;j<$;j++){const X=F[j],K=y(X),B=v%P,ae=B%K.boundary,de=B+ae;v+=ae,de!==0&&P-de<K.storage&&(v+=P-de),G.__data=new Float32Array(K.storage/Float32Array.BYTES_PER_ELEMENT),G.__offset=v,v+=K.storage}}}const A=v%P;return A>0&&(v+=P-A),E.__size=v,E.__cache={},this}function y(E){const S={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(S.boundary=4,S.storage=4):E.isVector2?(S.boundary=8,S.storage=8):E.isVector3||E.isColor?(S.boundary=16,S.storage=12):E.isVector4?(S.boundary=16,S.storage=16):E.isMatrix3?(S.boundary=48,S.storage=48):E.isMatrix4?(S.boundary=64,S.storage=64):E.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",E),S}function m(E){const S=E.target;S.removeEventListener("dispose",m);const v=r.indexOf(S.__bindingPointIndex);r.splice(v,1),i.deleteBuffer(s[S.id]),delete s[S.id],delete a[S.id]}function f(){for(const E in s)i.deleteBuffer(s[E]);r=[],s={},a={}}return{bind:l,update:c,dispose:f}}class Rv{constructor(e={}){const{canvas:t=mf(),context:n=null,depth:s=!0,stencil:a=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=r;const g=new Uint32Array(4),y=new Int32Array(4);let m=null,f=null;const E=[],S=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=St,this.toneMapping=ai,this.toneMappingExposure=1;const v=this;let P=!1,A=0,T=0,k=null,w=-1,x=null;const R=new mt,G=new mt;let F=null;const j=new Ge(0);let $=0,X=t.width,K=t.height,B=1,ae=null,de=null;const we=new mt(0,0,X,K),Be=new mt(0,0,X,K);let Je=!1;const V=new uh;let ee=!1,ge=!1;const se=new ut,Te=new ut,ke=new L,He=new mt,Z={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let re=!1;function Me(){return k===null?B:1}let C=n;function lt(b,U){return t.getContext(b,U)}try{const b={alpha:!0,depth:s,stencil:a,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${gl}`),t.addEventListener("webglcontextlost",Y,!1),t.addEventListener("webglcontextrestored",he,!1),t.addEventListener("webglcontextcreationerror",ce,!1),C===null){const U="webgl2";if(C=lt(U,b),C===null)throw lt(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let Pe,De,Se,$e,Ee,M,_,N,q,J,W,be,le,fe,Xe,te,pe,Ae,Re,me,Ve,Fe,it,D;function oe(){Pe=new Lg(C),Pe.init(),Fe=new vv(C,Pe),De=new Tg(C,Pe,e,Fe),Se=new mv(C,Pe),De.reverseDepthBuffer&&d&&Se.buffers.depth.setReversed(!0),$e=new Ng(C),Ee=new ev,M=new yv(C,Pe,Se,Ee,De,Fe,$e),_=new Rg(v),N=new Dg(v),q=new Gf(C),it=new Mg(C,q),J=new Ug(C,q,$e,it),W=new Og(C,J,q,$e),Re=new Fg(C,De,M),te=new Ag(Ee),be=new Qy(v,_,N,Pe,De,it,te),le=new Tv(v,Ee),fe=new nv,Xe=new lv(Pe),Ae=new Sg(v,_,N,Se,W,p,l),pe=new fv(v,W,De),D=new Av(C,$e,De,Se),me=new Eg(C,Pe,$e),Ve=new Ig(C,Pe,$e),$e.programs=be.programs,v.capabilities=De,v.extensions=Pe,v.properties=Ee,v.renderLists=fe,v.shadowMap=pe,v.state=Se,v.info=$e}oe();const H=new Mv(v,C);this.xr=H,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){const b=Pe.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){const b=Pe.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return B},this.setPixelRatio=function(b){b!==void 0&&(B=b,this.setSize(X,K,!1))},this.getSize=function(b){return b.set(X,K)},this.setSize=function(b,U,O=!0){if(H.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=b,K=U,t.width=Math.floor(b*B),t.height=Math.floor(U*B),O===!0&&(t.style.width=b+"px",t.style.height=U+"px"),this.setViewport(0,0,b,U)},this.getDrawingBufferSize=function(b){return b.set(X*B,K*B).floor()},this.setDrawingBufferSize=function(b,U,O){X=b,K=U,B=O,t.width=Math.floor(b*O),t.height=Math.floor(U*O),this.setViewport(0,0,b,U)},this.getCurrentViewport=function(b){return b.copy(R)},this.getViewport=function(b){return b.copy(we)},this.setViewport=function(b,U,O,z){b.isVector4?we.set(b.x,b.y,b.z,b.w):we.set(b,U,O,z),Se.viewport(R.copy(we).multiplyScalar(B).round())},this.getScissor=function(b){return b.copy(Be)},this.setScissor=function(b,U,O,z){b.isVector4?Be.set(b.x,b.y,b.z,b.w):Be.set(b,U,O,z),Se.scissor(G.copy(Be).multiplyScalar(B).round())},this.getScissorTest=function(){return Je},this.setScissorTest=function(b){Se.setScissorTest(Je=b)},this.setOpaqueSort=function(b){ae=b},this.setTransparentSort=function(b){de=b},this.getClearColor=function(b){return b.copy(Ae.getClearColor())},this.setClearColor=function(){Ae.setClearColor.apply(Ae,arguments)},this.getClearAlpha=function(){return Ae.getClearAlpha()},this.setClearAlpha=function(){Ae.setClearAlpha.apply(Ae,arguments)},this.clear=function(b=!0,U=!0,O=!0){let z=0;if(b){let I=!1;if(k!==null){const ne=k.texture.format;I=ne===wl||ne===xl||ne===bl}if(I){const ne=k.texture.type,ue=ne===zn||ne===Ni||ne===Qs||ne===ws||ne===vl||ne===_l,ye=Ae.getClearColor(),ve=Ae.getClearAlpha(),Ce=ye.r,Ue=ye.g,_e=ye.b;ue?(g[0]=Ce,g[1]=Ue,g[2]=_e,g[3]=ve,C.clearBufferuiv(C.COLOR,0,g)):(y[0]=Ce,y[1]=Ue,y[2]=_e,y[3]=ve,C.clearBufferiv(C.COLOR,0,y))}else z|=C.COLOR_BUFFER_BIT}U&&(z|=C.DEPTH_BUFFER_BIT),O&&(z|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),C.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Y,!1),t.removeEventListener("webglcontextrestored",he,!1),t.removeEventListener("webglcontextcreationerror",ce,!1),fe.dispose(),Xe.dispose(),Ee.dispose(),_.dispose(),N.dispose(),W.dispose(),it.dispose(),D.dispose(),be.dispose(),H.dispose(),H.removeEventListener("sessionstart",ac),H.removeEventListener("sessionend",rc),ui.stop()};function Y(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),P=!0}function he(){console.log("THREE.WebGLRenderer: Context Restored."),P=!1;const b=$e.autoReset,U=pe.enabled,O=pe.autoUpdate,z=pe.needsUpdate,I=pe.type;oe(),$e.autoReset=b,pe.enabled=U,pe.autoUpdate=O,pe.needsUpdate=z,pe.type=I}function ce(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function Le(b){const U=b.target;U.removeEventListener("dispose",Le),ht(U)}function ht(b){Et(b),Ee.remove(b)}function Et(b){const U=Ee.get(b).programs;U!==void 0&&(U.forEach(function(O){be.releaseProgram(O)}),b.isShaderMaterial&&be.releaseShaderCache(b))}this.renderBufferDirect=function(b,U,O,z,I,ne){U===null&&(U=Z);const ue=I.isMesh&&I.matrixWorld.determinant()<0,ye=ad(b,U,O,z,I);Se.setMaterial(z,ue);let ve=O.index,Ce=1;if(z.wireframe===!0){if(ve=J.getWireframeAttribute(O),ve===void 0)return;Ce=2}const Ue=O.drawRange,_e=O.attributes.position;let Ye=Ue.start*Ce,st=(Ue.start+Ue.count)*Ce;ne!==null&&(Ye=Math.max(Ye,ne.start*Ce),st=Math.min(st,(ne.start+ne.count)*Ce)),ve!==null?(Ye=Math.max(Ye,0),st=Math.min(st,ve.count)):_e!=null&&(Ye=Math.max(Ye,0),st=Math.min(st,_e.count));const rt=st-Ye;if(rt<0||rt===1/0)return;it.setup(I,z,ye,O,ve);let Nt,Ke=me;if(ve!==null&&(Nt=q.get(ve),Ke=Ve,Ke.setIndex(Nt)),I.isMesh)z.wireframe===!0?(Se.setLineWidth(z.wireframeLinewidth*Me()),Ke.setMode(C.LINES)):Ke.setMode(C.TRIANGLES);else if(I.isLine){let xe=z.linewidth;xe===void 0&&(xe=1),Se.setLineWidth(xe*Me()),I.isLineSegments?Ke.setMode(C.LINES):I.isLineLoop?Ke.setMode(C.LINE_LOOP):Ke.setMode(C.LINE_STRIP)}else I.isPoints?Ke.setMode(C.POINTS):I.isSprite&&Ke.setMode(C.TRIANGLES);if(I.isBatchedMesh)if(I._multiDrawInstances!==null)Ke.renderMultiDrawInstances(I._multiDrawStarts,I._multiDrawCounts,I._multiDrawCount,I._multiDrawInstances);else if(Pe.get("WEBGL_multi_draw"))Ke.renderMultiDraw(I._multiDrawStarts,I._multiDrawCounts,I._multiDrawCount);else{const xe=I._multiDrawStarts,Mn=I._multiDrawCounts,Ze=I._multiDrawCount,en=ve?q.get(ve).bytesPerElement:1,Hi=Ee.get(z).currentProgram.getUniforms();for(let Gt=0;Gt<Ze;Gt++)Hi.setValue(C,"_gl_DrawID",Gt),Ke.render(xe[Gt]/en,Mn[Gt])}else if(I.isInstancedMesh)Ke.renderInstances(Ye,rt,I.count);else if(O.isInstancedBufferGeometry){const xe=O._maxInstanceCount!==void 0?O._maxInstanceCount:1/0,Mn=Math.min(O.instanceCount,xe);Ke.renderInstances(Ye,rt,Mn)}else Ke.render(Ye,rt)};function Qe(b,U,O){b.transparent===!0&&b.side===_n&&b.forceSinglePass===!1?(b.side=Ht,b.needsUpdate=!0,va(b,U,O),b.side=On,b.needsUpdate=!0,va(b,U,O),b.side=_n):va(b,U,O)}this.compile=function(b,U,O=null){O===null&&(O=b),f=Xe.get(O),f.init(U),S.push(f),O.traverseVisible(function(I){I.isLight&&I.layers.test(U.layers)&&(f.pushLight(I),I.castShadow&&f.pushShadow(I))}),b!==O&&b.traverseVisible(function(I){I.isLight&&I.layers.test(U.layers)&&(f.pushLight(I),I.castShadow&&f.pushShadow(I))}),f.setupLights();const z=new Set;return b.traverse(function(I){if(!(I.isMesh||I.isPoints||I.isLine||I.isSprite))return;const ne=I.material;if(ne)if(Array.isArray(ne))for(let ue=0;ue<ne.length;ue++){const ye=ne[ue];Qe(ye,O,I),z.add(ye)}else Qe(ne,O,I),z.add(ne)}),S.pop(),f=null,z},this.compileAsync=function(b,U,O=null){const z=this.compile(b,U,O);return new Promise(I=>{function ne(){if(z.forEach(function(ue){Ee.get(ue).currentProgram.isReady()&&z.delete(ue)}),z.size===0){I(b);return}setTimeout(ne,10)}Pe.get("KHR_parallel_shader_compile")!==null?ne():setTimeout(ne,10)})};let Qt=null;function Sn(b){Qt&&Qt(b)}function ac(){ui.stop()}function rc(){ui.start()}const ui=new hh;ui.setAnimationLoop(Sn),typeof self<"u"&&ui.setContext(self),this.setAnimationLoop=function(b){Qt=b,H.setAnimationLoop(b),b===null?ui.stop():ui.start()},H.addEventListener("sessionstart",ac),H.addEventListener("sessionend",rc),this.render=function(b,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),H.enabled===!0&&H.isPresenting===!0&&(H.cameraAutoUpdate===!0&&H.updateCamera(U),U=H.getCamera()),b.isScene===!0&&b.onBeforeRender(v,b,U,k),f=Xe.get(b,S.length),f.init(U),S.push(f),Te.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),V.setFromProjectionMatrix(Te),ge=this.localClippingEnabled,ee=te.init(this.clippingPlanes,ge),m=fe.get(b,E.length),m.init(),E.push(m),H.enabled===!0&&H.isPresenting===!0){const ne=v.xr.getDepthSensingMesh();ne!==null&&Cr(ne,U,-1/0,v.sortObjects)}Cr(b,U,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(ae,de),re=H.enabled===!1||H.isPresenting===!1||H.hasDepthSensing()===!1,re&&Ae.addToRenderList(m,b),this.info.render.frame++,ee===!0&&te.beginShadows();const O=f.state.shadowsArray;pe.render(O,b,U),ee===!0&&te.endShadows(),this.info.autoReset===!0&&this.info.reset();const z=m.opaque,I=m.transmissive;if(f.setupLights(),U.isArrayCamera){const ne=U.cameras;if(I.length>0)for(let ue=0,ye=ne.length;ue<ye;ue++){const ve=ne[ue];lc(z,I,b,ve)}re&&Ae.render(b);for(let ue=0,ye=ne.length;ue<ye;ue++){const ve=ne[ue];oc(m,b,ve,ve.viewport)}}else I.length>0&&lc(z,I,b,U),re&&Ae.render(b),oc(m,b,U);k!==null&&(M.updateMultisampleRenderTarget(k),M.updateRenderTargetMipmap(k)),b.isScene===!0&&b.onAfterRender(v,b,U),it.resetDefaultState(),w=-1,x=null,S.pop(),S.length>0?(f=S[S.length-1],ee===!0&&te.setGlobalState(v.clippingPlanes,f.state.camera)):f=null,E.pop(),E.length>0?m=E[E.length-1]:m=null};function Cr(b,U,O,z){if(b.visible===!1)return;if(b.layers.test(U.layers)){if(b.isGroup)O=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(U);else if(b.isLight)f.pushLight(b),b.castShadow&&f.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||V.intersectsSprite(b)){z&&He.setFromMatrixPosition(b.matrixWorld).applyMatrix4(Te);const ue=W.update(b),ye=b.material;ye.visible&&m.push(b,ue,ye,O,He.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||V.intersectsObject(b))){const ue=W.update(b),ye=b.material;if(z&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),He.copy(b.boundingSphere.center)):(ue.boundingSphere===null&&ue.computeBoundingSphere(),He.copy(ue.boundingSphere.center)),He.applyMatrix4(b.matrixWorld).applyMatrix4(Te)),Array.isArray(ye)){const ve=ue.groups;for(let Ce=0,Ue=ve.length;Ce<Ue;Ce++){const _e=ve[Ce],Ye=ye[_e.materialIndex];Ye&&Ye.visible&&m.push(b,ue,Ye,O,He.z,_e)}}else ye.visible&&m.push(b,ue,ye,O,He.z,null)}}const ne=b.children;for(let ue=0,ye=ne.length;ue<ye;ue++)Cr(ne[ue],U,O,z)}function oc(b,U,O,z){const I=b.opaque,ne=b.transmissive,ue=b.transparent;f.setupLightsView(O),ee===!0&&te.setGlobalState(v.clippingPlanes,O),z&&Se.viewport(R.copy(z)),I.length>0&&ya(I,U,O),ne.length>0&&ya(ne,U,O),ue.length>0&&ya(ue,U,O),Se.buffers.depth.setTest(!0),Se.buffers.depth.setMask(!0),Se.buffers.color.setMask(!0),Se.setPolygonOffset(!1)}function lc(b,U,O,z){if((O.isScene===!0?O.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[z.id]===void 0&&(f.state.transmissionRenderTarget[z.id]=new Fi(1,1,{generateMipmaps:!0,type:Pe.has("EXT_color_buffer_half_float")||Pe.has("EXT_color_buffer_float")?la:zn,minFilter:ni,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:qe.workingColorSpace}));const ne=f.state.transmissionRenderTarget[z.id],ue=z.viewport||R;ne.setSize(ue.z,ue.w);const ye=v.getRenderTarget();v.setRenderTarget(ne),v.getClearColor(j),$=v.getClearAlpha(),$<1&&v.setClearColor(16777215,.5),v.clear(),re&&Ae.render(O);const ve=v.toneMapping;v.toneMapping=ai;const Ce=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),f.setupLightsView(z),ee===!0&&te.setGlobalState(v.clippingPlanes,z),ya(b,O,z),M.updateMultisampleRenderTarget(ne),M.updateRenderTargetMipmap(ne),Pe.has("WEBGL_multisampled_render_to_texture")===!1){let Ue=!1;for(let _e=0,Ye=U.length;_e<Ye;_e++){const st=U[_e],rt=st.object,Nt=st.geometry,Ke=st.material,xe=st.group;if(Ke.side===_n&&rt.layers.test(z.layers)){const Mn=Ke.side;Ke.side=Ht,Ke.needsUpdate=!0,cc(rt,O,z,Nt,Ke,xe),Ke.side=Mn,Ke.needsUpdate=!0,Ue=!0}}Ue===!0&&(M.updateMultisampleRenderTarget(ne),M.updateRenderTargetMipmap(ne))}v.setRenderTarget(ye),v.setClearColor(j,$),Ce!==void 0&&(z.viewport=Ce),v.toneMapping=ve}function ya(b,U,O){const z=U.isScene===!0?U.overrideMaterial:null;for(let I=0,ne=b.length;I<ne;I++){const ue=b[I],ye=ue.object,ve=ue.geometry,Ce=z===null?ue.material:z,Ue=ue.group;ye.layers.test(O.layers)&&cc(ye,U,O,ve,Ce,Ue)}}function cc(b,U,O,z,I,ne){b.onBeforeRender(v,U,O,z,I,ne),b.modelViewMatrix.multiplyMatrices(O.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),I.onBeforeRender(v,U,O,z,b,ne),I.transparent===!0&&I.side===_n&&I.forceSinglePass===!1?(I.side=Ht,I.needsUpdate=!0,v.renderBufferDirect(O,U,z,I,b,ne),I.side=On,I.needsUpdate=!0,v.renderBufferDirect(O,U,z,I,b,ne),I.side=_n):v.renderBufferDirect(O,U,z,I,b,ne),b.onAfterRender(v,U,O,z,I,ne)}function va(b,U,O){U.isScene!==!0&&(U=Z);const z=Ee.get(b),I=f.state.lights,ne=f.state.shadowsArray,ue=I.state.version,ye=be.getParameters(b,I.state,ne,U,O),ve=be.getProgramCacheKey(ye);let Ce=z.programs;z.environment=b.isMeshStandardMaterial?U.environment:null,z.fog=U.fog,z.envMap=(b.isMeshStandardMaterial?N:_).get(b.envMap||z.environment),z.envMapRotation=z.environment!==null&&b.envMap===null?U.environmentRotation:b.envMapRotation,Ce===void 0&&(b.addEventListener("dispose",Le),Ce=new Map,z.programs=Ce);let Ue=Ce.get(ve);if(Ue!==void 0){if(z.currentProgram===Ue&&z.lightsStateVersion===ue)return hc(b,ye),Ue}else ye.uniforms=be.getUniforms(b),b.onBeforeCompile(ye,v),Ue=be.acquireProgram(ye,ve),Ce.set(ve,Ue),z.uniforms=ye.uniforms;const _e=z.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(_e.clippingPlanes=te.uniform),hc(b,ye),z.needsLights=od(b),z.lightsStateVersion=ue,z.needsLights&&(_e.ambientLightColor.value=I.state.ambient,_e.lightProbe.value=I.state.probe,_e.directionalLights.value=I.state.directional,_e.directionalLightShadows.value=I.state.directionalShadow,_e.spotLights.value=I.state.spot,_e.spotLightShadows.value=I.state.spotShadow,_e.rectAreaLights.value=I.state.rectArea,_e.ltc_1.value=I.state.rectAreaLTC1,_e.ltc_2.value=I.state.rectAreaLTC2,_e.pointLights.value=I.state.point,_e.pointLightShadows.value=I.state.pointShadow,_e.hemisphereLights.value=I.state.hemi,_e.directionalShadowMap.value=I.state.directionalShadowMap,_e.directionalShadowMatrix.value=I.state.directionalShadowMatrix,_e.spotShadowMap.value=I.state.spotShadowMap,_e.spotLightMatrix.value=I.state.spotLightMatrix,_e.spotLightMap.value=I.state.spotLightMap,_e.pointShadowMap.value=I.state.pointShadowMap,_e.pointShadowMatrix.value=I.state.pointShadowMatrix),z.currentProgram=Ue,z.uniformsList=null,Ue}function uc(b){if(b.uniformsList===null){const U=b.currentProgram.getUniforms();b.uniformsList=or.seqWithValue(U.seq,b.uniforms)}return b.uniformsList}function hc(b,U){const O=Ee.get(b);O.outputColorSpace=U.outputColorSpace,O.batching=U.batching,O.batchingColor=U.batchingColor,O.instancing=U.instancing,O.instancingColor=U.instancingColor,O.instancingMorph=U.instancingMorph,O.skinning=U.skinning,O.morphTargets=U.morphTargets,O.morphNormals=U.morphNormals,O.morphColors=U.morphColors,O.morphTargetsCount=U.morphTargetsCount,O.numClippingPlanes=U.numClippingPlanes,O.numIntersection=U.numClipIntersection,O.vertexAlphas=U.vertexAlphas,O.vertexTangents=U.vertexTangents,O.toneMapping=U.toneMapping}function ad(b,U,O,z,I){U.isScene!==!0&&(U=Z),M.resetTextureUnits();const ne=U.fog,ue=z.isMeshStandardMaterial?U.environment:null,ye=k===null?v.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:Rs,ve=(z.isMeshStandardMaterial?N:_).get(z.envMap||ue),Ce=z.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,Ue=!!O.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),_e=!!O.morphAttributes.position,Ye=!!O.morphAttributes.normal,st=!!O.morphAttributes.color;let rt=ai;z.toneMapped&&(k===null||k.isXRRenderTarget===!0)&&(rt=v.toneMapping);const Nt=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,Ke=Nt!==void 0?Nt.length:0,xe=Ee.get(z),Mn=f.state.lights;if(ee===!0&&(ge===!0||b!==x)){const jt=b===x&&z.id===w;te.setState(z,b,jt)}let Ze=!1;z.version===xe.__version?(xe.needsLights&&xe.lightsStateVersion!==Mn.state.version||xe.outputColorSpace!==ye||I.isBatchedMesh&&xe.batching===!1||!I.isBatchedMesh&&xe.batching===!0||I.isBatchedMesh&&xe.batchingColor===!0&&I.colorTexture===null||I.isBatchedMesh&&xe.batchingColor===!1&&I.colorTexture!==null||I.isInstancedMesh&&xe.instancing===!1||!I.isInstancedMesh&&xe.instancing===!0||I.isSkinnedMesh&&xe.skinning===!1||!I.isSkinnedMesh&&xe.skinning===!0||I.isInstancedMesh&&xe.instancingColor===!0&&I.instanceColor===null||I.isInstancedMesh&&xe.instancingColor===!1&&I.instanceColor!==null||I.isInstancedMesh&&xe.instancingMorph===!0&&I.morphTexture===null||I.isInstancedMesh&&xe.instancingMorph===!1&&I.morphTexture!==null||xe.envMap!==ve||z.fog===!0&&xe.fog!==ne||xe.numClippingPlanes!==void 0&&(xe.numClippingPlanes!==te.numPlanes||xe.numIntersection!==te.numIntersection)||xe.vertexAlphas!==Ce||xe.vertexTangents!==Ue||xe.morphTargets!==_e||xe.morphNormals!==Ye||xe.morphColors!==st||xe.toneMapping!==rt||xe.morphTargetsCount!==Ke)&&(Ze=!0):(Ze=!0,xe.__version=z.version);let en=xe.currentProgram;Ze===!0&&(en=va(z,U,I));let Hi=!1,Gt=!1,Ds=!1;const ot=en.getUniforms(),dn=xe.uniforms;if(Se.useProgram(en.program)&&(Hi=!0,Gt=!0,Ds=!0),z.id!==w&&(w=z.id,Gt=!0),Hi||x!==b){Se.buffers.depth.getReversed()?(se.copy(b.projectionMatrix),yf(se),vf(se),ot.setValue(C,"projectionMatrix",se)):ot.setValue(C,"projectionMatrix",b.projectionMatrix),ot.setValue(C,"viewMatrix",b.matrixWorldInverse);const Vn=ot.map.cameraPosition;Vn!==void 0&&Vn.setValue(C,ke.setFromMatrixPosition(b.matrixWorld)),De.logarithmicDepthBuffer&&ot.setValue(C,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&ot.setValue(C,"isOrthographic",b.isOrthographicCamera===!0),x!==b&&(x=b,Gt=!0,Ds=!0)}if(I.isSkinnedMesh){ot.setOptional(C,I,"bindMatrix"),ot.setOptional(C,I,"bindMatrixInverse");const jt=I.skeleton;jt&&(jt.boneTexture===null&&jt.computeBoneTexture(),ot.setValue(C,"boneTexture",jt.boneTexture,M))}I.isBatchedMesh&&(ot.setOptional(C,I,"batchingTexture"),ot.setValue(C,"batchingTexture",I._matricesTexture,M),ot.setOptional(C,I,"batchingIdTexture"),ot.setValue(C,"batchingIdTexture",I._indirectTexture,M),ot.setOptional(C,I,"batchingColorTexture"),I._colorsTexture!==null&&ot.setValue(C,"batchingColorTexture",I._colorsTexture,M));const Ls=O.morphAttributes;if((Ls.position!==void 0||Ls.normal!==void 0||Ls.color!==void 0)&&Re.update(I,O,en),(Gt||xe.receiveShadow!==I.receiveShadow)&&(xe.receiveShadow=I.receiveShadow,ot.setValue(C,"receiveShadow",I.receiveShadow)),z.isMeshGouraudMaterial&&z.envMap!==null&&(dn.envMap.value=ve,dn.flipEnvMap.value=ve.isCubeTexture&&ve.isRenderTargetTexture===!1?-1:1),z.isMeshStandardMaterial&&z.envMap===null&&U.environment!==null&&(dn.envMapIntensity.value=U.environmentIntensity),Gt&&(ot.setValue(C,"toneMappingExposure",v.toneMappingExposure),xe.needsLights&&rd(dn,Ds),ne&&z.fog===!0&&le.refreshFogUniforms(dn,ne),le.refreshMaterialUniforms(dn,z,B,K,f.state.transmissionRenderTarget[b.id]),or.upload(C,uc(xe),dn,M)),z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(or.upload(C,uc(xe),dn,M),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&ot.setValue(C,"center",I.center),ot.setValue(C,"modelViewMatrix",I.modelViewMatrix),ot.setValue(C,"normalMatrix",I.normalMatrix),ot.setValue(C,"modelMatrix",I.matrixWorld),z.isShaderMaterial||z.isRawShaderMaterial){const jt=z.uniformsGroups;for(let Vn=0,Wn=jt.length;Vn<Wn;Vn++){const dc=jt[Vn];D.update(dc,en),D.bind(dc,en)}}return en}function rd(b,U){b.ambientLightColor.needsUpdate=U,b.lightProbe.needsUpdate=U,b.directionalLights.needsUpdate=U,b.directionalLightShadows.needsUpdate=U,b.pointLights.needsUpdate=U,b.pointLightShadows.needsUpdate=U,b.spotLights.needsUpdate=U,b.spotLightShadows.needsUpdate=U,b.rectAreaLights.needsUpdate=U,b.hemisphereLights.needsUpdate=U}function od(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return k},this.setRenderTargetTextures=function(b,U,O){Ee.get(b.texture).__webglTexture=U,Ee.get(b.depthTexture).__webglTexture=O;const z=Ee.get(b);z.__hasExternalTextures=!0,z.__autoAllocateDepthBuffer=O===void 0,z.__autoAllocateDepthBuffer||Pe.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),z.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(b,U){const O=Ee.get(b);O.__webglFramebuffer=U,O.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(b,U=0,O=0){k=b,A=U,T=O;let z=!0,I=null,ne=!1,ue=!1;if(b){const ve=Ee.get(b);if(ve.__useDefaultFramebuffer!==void 0)Se.bindFramebuffer(C.FRAMEBUFFER,null),z=!1;else if(ve.__webglFramebuffer===void 0)M.setupRenderTarget(b);else if(ve.__hasExternalTextures)M.rebindTextures(b,Ee.get(b.texture).__webglTexture,Ee.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){const _e=b.depthTexture;if(ve.__boundDepthTexture!==_e){if(_e!==null&&Ee.has(_e)&&(b.width!==_e.image.width||b.height!==_e.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");M.setupDepthRenderbuffer(b)}}const Ce=b.texture;(Ce.isData3DTexture||Ce.isDataArrayTexture||Ce.isCompressedArrayTexture)&&(ue=!0);const Ue=Ee.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Ue[U])?I=Ue[U][O]:I=Ue[U],ne=!0):b.samples>0&&M.useMultisampledRTT(b)===!1?I=Ee.get(b).__webglMultisampledFramebuffer:Array.isArray(Ue)?I=Ue[O]:I=Ue,R.copy(b.viewport),G.copy(b.scissor),F=b.scissorTest}else R.copy(we).multiplyScalar(B).floor(),G.copy(Be).multiplyScalar(B).floor(),F=Je;if(Se.bindFramebuffer(C.FRAMEBUFFER,I)&&z&&Se.drawBuffers(b,I),Se.viewport(R),Se.scissor(G),Se.setScissorTest(F),ne){const ve=Ee.get(b.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+U,ve.__webglTexture,O)}else if(ue){const ve=Ee.get(b.texture),Ce=U||0;C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,ve.__webglTexture,O||0,Ce)}w=-1},this.readRenderTargetPixels=function(b,U,O,z,I,ne,ue){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ye=Ee.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&ue!==void 0&&(ye=ye[ue]),ye){Se.bindFramebuffer(C.FRAMEBUFFER,ye);try{const ve=b.texture,Ce=ve.format,Ue=ve.type;if(!De.textureFormatReadable(Ce)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!De.textureTypeReadable(Ue)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=b.width-z&&O>=0&&O<=b.height-I&&C.readPixels(U,O,z,I,Fe.convert(Ce),Fe.convert(Ue),ne)}finally{const ve=k!==null?Ee.get(k).__webglFramebuffer:null;Se.bindFramebuffer(C.FRAMEBUFFER,ve)}}},this.readRenderTargetPixelsAsync=async function(b,U,O,z,I,ne,ue){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ye=Ee.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&ue!==void 0&&(ye=ye[ue]),ye){const ve=b.texture,Ce=ve.format,Ue=ve.type;if(!De.textureFormatReadable(Ce))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!De.textureTypeReadable(Ue))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(U>=0&&U<=b.width-z&&O>=0&&O<=b.height-I){Se.bindFramebuffer(C.FRAMEBUFFER,ye);const _e=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,_e),C.bufferData(C.PIXEL_PACK_BUFFER,ne.byteLength,C.STREAM_READ),C.readPixels(U,O,z,I,Fe.convert(Ce),Fe.convert(Ue),0);const Ye=k!==null?Ee.get(k).__webglFramebuffer:null;Se.bindFramebuffer(C.FRAMEBUFFER,Ye);const st=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await gf(C,st,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,_e),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,ne),C.deleteBuffer(_e),C.deleteSync(st),ne}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(b,U=null,O=0){b.isTexture!==!0&&(Hs("WebGLRenderer: copyFramebufferToTexture function signature has changed."),U=arguments[0]||null,b=arguments[1]);const z=Math.pow(2,-O),I=Math.floor(b.image.width*z),ne=Math.floor(b.image.height*z),ue=U!==null?U.x:0,ye=U!==null?U.y:0;M.setTexture2D(b,0),C.copyTexSubImage2D(C.TEXTURE_2D,O,0,0,ue,ye,I,ne),Se.unbindTexture()},this.copyTextureToTexture=function(b,U,O=null,z=null,I=0){b.isTexture!==!0&&(Hs("WebGLRenderer: copyTextureToTexture function signature has changed."),z=arguments[0]||null,b=arguments[1],U=arguments[2],I=arguments[3]||0,O=null);let ne,ue,ye,ve,Ce,Ue,_e,Ye,st;const rt=b.isCompressedTexture?b.mipmaps[I]:b.image;O!==null?(ne=O.max.x-O.min.x,ue=O.max.y-O.min.y,ye=O.isBox3?O.max.z-O.min.z:1,ve=O.min.x,Ce=O.min.y,Ue=O.isBox3?O.min.z:0):(ne=rt.width,ue=rt.height,ye=rt.depth||1,ve=0,Ce=0,Ue=0),z!==null?(_e=z.x,Ye=z.y,st=z.z):(_e=0,Ye=0,st=0);const Nt=Fe.convert(U.format),Ke=Fe.convert(U.type);let xe;U.isData3DTexture?(M.setTexture3D(U,0),xe=C.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(M.setTexture2DArray(U,0),xe=C.TEXTURE_2D_ARRAY):(M.setTexture2D(U,0),xe=C.TEXTURE_2D),C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,U.flipY),C.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),C.pixelStorei(C.UNPACK_ALIGNMENT,U.unpackAlignment);const Mn=C.getParameter(C.UNPACK_ROW_LENGTH),Ze=C.getParameter(C.UNPACK_IMAGE_HEIGHT),en=C.getParameter(C.UNPACK_SKIP_PIXELS),Hi=C.getParameter(C.UNPACK_SKIP_ROWS),Gt=C.getParameter(C.UNPACK_SKIP_IMAGES);C.pixelStorei(C.UNPACK_ROW_LENGTH,rt.width),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,rt.height),C.pixelStorei(C.UNPACK_SKIP_PIXELS,ve),C.pixelStorei(C.UNPACK_SKIP_ROWS,Ce),C.pixelStorei(C.UNPACK_SKIP_IMAGES,Ue);const Ds=b.isDataArrayTexture||b.isData3DTexture,ot=U.isDataArrayTexture||U.isData3DTexture;if(b.isRenderTargetTexture||b.isDepthTexture){const dn=Ee.get(b),Ls=Ee.get(U),jt=Ee.get(dn.__renderTarget),Vn=Ee.get(Ls.__renderTarget);Se.bindFramebuffer(C.READ_FRAMEBUFFER,jt.__webglFramebuffer),Se.bindFramebuffer(C.DRAW_FRAMEBUFFER,Vn.__webglFramebuffer);for(let Wn=0;Wn<ye;Wn++)Ds&&C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Ee.get(b).__webglTexture,I,Ue+Wn),b.isDepthTexture?(ot&&C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Ee.get(U).__webglTexture,I,st+Wn),C.blitFramebuffer(ve,Ce,ne,ue,_e,Ye,ne,ue,C.DEPTH_BUFFER_BIT,C.NEAREST)):ot?C.copyTexSubImage3D(xe,I,_e,Ye,st+Wn,ve,Ce,ne,ue):C.copyTexSubImage2D(xe,I,_e,Ye,st+Wn,ve,Ce,ne,ue);Se.bindFramebuffer(C.READ_FRAMEBUFFER,null),Se.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else ot?b.isDataTexture||b.isData3DTexture?C.texSubImage3D(xe,I,_e,Ye,st,ne,ue,ye,Nt,Ke,rt.data):U.isCompressedArrayTexture?C.compressedTexSubImage3D(xe,I,_e,Ye,st,ne,ue,ye,Nt,rt.data):C.texSubImage3D(xe,I,_e,Ye,st,ne,ue,ye,Nt,Ke,rt):b.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,I,_e,Ye,ne,ue,Nt,Ke,rt.data):b.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,I,_e,Ye,rt.width,rt.height,Nt,rt.data):C.texSubImage2D(C.TEXTURE_2D,I,_e,Ye,ne,ue,Nt,Ke,rt);C.pixelStorei(C.UNPACK_ROW_LENGTH,Mn),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,Ze),C.pixelStorei(C.UNPACK_SKIP_PIXELS,en),C.pixelStorei(C.UNPACK_SKIP_ROWS,Hi),C.pixelStorei(C.UNPACK_SKIP_IMAGES,Gt),I===0&&U.generateMipmaps&&C.generateMipmap(xe),Se.unbindTexture()},this.copyTextureToTexture3D=function(b,U,O=null,z=null,I=0){return b.isTexture!==!0&&(Hs("WebGLRenderer: copyTextureToTexture3D function signature has changed."),O=arguments[0]||null,z=arguments[1]||null,b=arguments[2],U=arguments[3],I=arguments[4]||0),Hs('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(b,U,O,z,I)},this.initRenderTarget=function(b){Ee.get(b).__webglFramebuffer===void 0&&M.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?M.setTextureCube(b,0):b.isData3DTexture?M.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?M.setTexture2DArray(b,0):M.setTexture2D(b,0),Se.unbindTexture()},this.resetState=function(){A=0,T=0,k=null,Se.reset(),it.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return In}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=qe._getDrawingBufferColorSpace(e),t.unpackColorSpace=qe._getUnpackColorSpace()}}class Tl{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ge(e),this.near=t,this.far=n}clone(){return new Tl(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class kv extends It{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Bn,this.environmentIntensity=1,this.environmentRotation=new Bn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Al extends Cs{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new Ge(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const pr=new L,mr=new L,hu=new ut,Os=new ha,Ba=new ua,ao=new L,du=new L;class Cv extends It{constructor(e=new Jt,t=new Al){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let s=1,a=t.count;s<a;s++)pr.fromBufferAttribute(t,s-1),mr.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=pr.distanceTo(mr);e.setAttribute("lineDistance",new cn(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,a=e.params.Line.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ba.copy(n.boundingSphere),Ba.applyMatrix4(s),Ba.radius+=a,e.ray.intersectsSphere(Ba)===!1)return;hu.copy(s).invert(),Os.copy(e.ray).applyMatrix4(hu);const o=a/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,u=n.index,d=n.attributes.position;if(u!==null){const p=Math.max(0,r.start),g=Math.min(u.count,r.start+r.count);for(let y=p,m=g-1;y<m;y+=c){const f=u.getX(y),E=u.getX(y+1),S=Ha(this,e,Os,l,f,E);S&&t.push(S)}if(this.isLineLoop){const y=u.getX(g-1),m=u.getX(p),f=Ha(this,e,Os,l,y,m);f&&t.push(f)}}else{const p=Math.max(0,r.start),g=Math.min(d.count,r.start+r.count);for(let y=p,m=g-1;y<m;y+=c){const f=Ha(this,e,Os,l,y,y+1);f&&t.push(f)}if(this.isLineLoop){const y=Ha(this,e,Os,l,g-1,p);y&&t.push(y)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){const o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}}function Ha(i,e,t,n,s,a){const r=i.geometry.attributes.position;if(pr.fromBufferAttribute(r,s),mr.fromBufferAttribute(r,a),t.distanceSqToSegment(pr,mr,ao,du)>n)return;ao.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(ao);if(!(l<e.near||l>e.far))return{distance:l,point:du.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}const fu=new L,pu=new L;class yh extends Cv{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let s=0,a=t.count;s<a;s+=2)fu.fromBufferAttribute(t,s),pu.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+fu.distanceTo(pu);e.setAttribute("lineDistance",new cn(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class vh extends Cs{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new Ge(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const mu=new ut,el=new ha,Ga=new ua,Va=new L;class Pv extends It{constructor(e=new Jt,t=new vh){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,a=e.params.Points.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ga.copy(n.boundingSphere),Ga.applyMatrix4(s),Ga.radius+=a,e.ray.intersectsSphere(Ga)===!1)return;mu.copy(s).invert(),el.copy(e.ray).applyMatrix4(mu);const o=a/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,h=n.attributes.position;if(c!==null){const d=Math.max(0,r.start),p=Math.min(c.count,r.start+r.count);for(let g=d,y=p;g<y;g++){const m=c.getX(g);Va.fromBufferAttribute(h,m),gu(Va,m,l,s,e,t,this)}}else{const d=Math.max(0,r.start),p=Math.min(h.count,r.start+r.count);for(let g=d,y=p;g<y;g++)Va.fromBufferAttribute(h,g),gu(Va,g,l,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){const o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}}function gu(i,e,t,n,s,a,r){const o=el.distanceSqToPoint(i);if(o<t){const l=new L;el.closestPointToPoint(i,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;a.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:r})}}class ri extends Ut{constructor(e,t,n,s,a,r,o,l,c){super(e,t,n,s,a,r,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}const yu=new ut;class Dv{constructor(e,t,n=0,s=1/0){this.ray=new ha(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Ml,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return yu.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(yu),this}intersectObject(e,t=!0,n=[]){return tl(e,this,n,t),n.sort(vu),n}intersectObjects(e,t=!0,n=[]){for(let s=0,a=e.length;s<a;s++)tl(e[s],this,n,t);return n.sort(vu),n}}function vu(i,e){return i.distance-e.distance}function tl(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){const a=i.children;for(let r=0,o=a.length;r<o;r++)tl(a[r],e,t,!0)}}class _u{constructor(e=1,t=0,n=0){return this.radius=e,this.phi=t,this.theta=n,this}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(Ct(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class Lv extends yh{constructor(e=10,t=10,n=4473924,s=8947848){n=new Ge(n),s=new Ge(s);const a=t/2,r=e/t,o=e/2,l=[],c=[];for(let d=0,p=0,g=-o;d<=t;d++,g+=r){l.push(-o,0,g,o,0,g),l.push(g,0,-o,g,0,o);const y=d===a?n:s;y.toArray(c,p),p+=3,y.toArray(c,p),p+=3,y.toArray(c,p),p+=3,y.toArray(c,p),p+=3}const u=new Jt;u.setAttribute("position",new cn(l,3)),u.setAttribute("color",new cn(c,3));const h=new Al({vertexColors:!0,toneMapped:!1});super(u,h),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}class Uv extends Bi{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:gl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=gl);const bu={type:"change"},Rl={type:"start"},_h={type:"end"},Wa=new ha,xu=new an,Iv=Math.cos(70*Jo.DEG2RAD),vt=new L,Ft=2*Math.PI,tt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},ro=1e-6;class Nv extends Uv{constructor(e,t=null){super(e,t),this.state=tt.NONE,this.enabled=!0,this.target=new L,this.cursor=new L,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:ps.ROTATE,MIDDLE:ps.DOLLY,RIGHT:ps.PAN},this.touches={ONE:cs.ROTATE,TWO:cs.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new L,this._lastQuaternion=new xn,this._lastTargetPosition=new L,this._quat=new xn().setFromUnitVectors(e.up,new L(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new _u,this._sphericalDelta=new _u,this._scale=1,this._panOffset=new L,this._rotateStart=new ze,this._rotateEnd=new ze,this._rotateDelta=new ze,this._panStart=new ze,this._panEnd=new ze,this._panDelta=new ze,this._dollyStart=new ze,this._dollyEnd=new ze,this._dollyDelta=new ze,this._dollyDirection=new L,this._mouse=new ze,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Ov.bind(this),this._onPointerDown=Fv.bind(this),this._onPointerUp=zv.bind(this),this._onContextMenu=jv.bind(this),this._onMouseWheel=Gv.bind(this),this._onKeyDown=Vv.bind(this),this._onTouchStart=Wv.bind(this),this._onTouchMove=Xv.bind(this),this._onMouseDown=Bv.bind(this),this._onMouseMove=Hv.bind(this),this._interceptControlDown=qv.bind(this),this._interceptControlUp=Yv.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(bu),this.update(),this.state=tt.NONE}update(e=null){const t=this.object.position;vt.copy(t).sub(this.target),vt.applyQuaternion(this._quat),this._spherical.setFromVector3(vt),this.autoRotate&&this.state===tt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=Ft:n>Math.PI&&(n-=Ft),s<-Math.PI?s+=Ft:s>Math.PI&&(s-=Ft),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let a=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const r=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),a=r!=this._spherical.radius}if(vt.setFromSpherical(this._spherical),vt.applyQuaternion(this._quatInverse),t.copy(this.target).add(vt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let r=null;if(this.object.isPerspectiveCamera){const o=vt.length();r=this._clampDistance(o*this._scale);const l=o-r;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),a=!!l}else if(this.object.isOrthographicCamera){const o=new L(this._mouse.x,this._mouse.y,0);o.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),a=l!==this.object.zoom;const c=new L(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),r=vt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;r!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(r).add(this.object.position):(Wa.origin.copy(this.object.position),Wa.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Wa.direction))<Iv?this.object.lookAt(this.target):(xu.setFromNormalAndCoplanarPoint(this.object.up,this.target),Wa.intersectPlane(xu,this.target))))}else if(this.object.isOrthographicCamera){const r=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),r!==this.object.zoom&&(this.object.updateProjectionMatrix(),a=!0)}return this._scale=1,this._performCursorZoom=!1,a||this._lastPosition.distanceToSquared(this.object.position)>ro||8*(1-this._lastQuaternion.dot(this.object.quaternion))>ro||this._lastTargetPosition.distanceToSquared(this.target)>ro?(this.dispatchEvent(bu),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Ft/60*this.autoRotateSpeed*e:Ft/60/60*this.autoRotateSpeed}_getZoomScale(e){const t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){vt.setFromMatrixColumn(t,0),vt.multiplyScalar(-e),this._panOffset.add(vt)}_panUp(e,t){this.screenSpacePanning===!0?vt.setFromMatrixColumn(t,1):(vt.setFromMatrixColumn(t,0),vt.crossVectors(this.object.up,vt)),vt.multiplyScalar(e),this._panOffset.add(vt)}_pan(e,t){const n=this.domElement;if(this.object.isPerspectiveCamera){const s=this.object.position;vt.copy(s).sub(this.target);let a=vt.length();a*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*a/n.clientHeight,this.object.matrix),this._panUp(2*t*a/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const n=this.domElement.getBoundingClientRect(),s=e-n.left,a=t-n.top,r=n.width,o=n.height;this._mouse.x=s/r*2-1,this._mouse.y=-(a/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(Ft*this._rotateDelta.x/t.clientHeight),this._rotateUp(Ft*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(Ft*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(-Ft*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(Ft*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(-Ft*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(n,s)}}_handleTouchStartDolly(e){const t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,a=Math.sqrt(n*n+s*s);this._dollyStart.set(0,a)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const n=this._getSecondPointerPosition(e),s=.5*(e.pageX+n.x),a=.5*(e.pageY+n.y);this._rotateEnd.set(s,a)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(Ft*this._rotateDelta.x/t.clientHeight),this._rotateUp(Ft*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,a=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,a),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const r=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(r,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new ze,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){const t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}function Fv(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function Ov(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function zv(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(_h),this.state=tt.NONE;break;case 1:const e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function Bv(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case ps.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=tt.DOLLY;break;case ps.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=tt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=tt.ROTATE}break;case ps.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=tt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=tt.PAN}break;default:this.state=tt.NONE}this.state!==tt.NONE&&this.dispatchEvent(Rl)}function Hv(i){switch(this.state){case tt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case tt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case tt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function Gv(i){this.enabled===!1||this.enableZoom===!1||this.state!==tt.NONE||(i.preventDefault(),this.dispatchEvent(Rl),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(_h))}function Vv(i){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(i)}function Wv(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case cs.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=tt.TOUCH_ROTATE;break;case cs.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=tt.TOUCH_PAN;break;default:this.state=tt.NONE}break;case 2:switch(this.touches.TWO){case cs.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=tt.TOUCH_DOLLY_PAN;break;case cs.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=tt.TOUCH_DOLLY_ROTATE;break;default:this.state=tt.NONE}break;default:this.state=tt.NONE}this.state!==tt.NONE&&this.dispatchEvent(Rl)}function Xv(i){switch(this._trackPointer(i),this.state){case tt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case tt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case tt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case tt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=tt.NONE}}function jv(i){this.enabled!==!1&&i.preventDefault()}function qv(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Yv(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const $v={bg:"#0d1520",border:"#2a3a50",text:"#c0d0e0",muted:"#6a7f96",accent:"#40a0f0",hover:"rgba(255,255,255,0.07)",divider:"#1e2a3a"},Kv=-40,Zv=40,ns=2,We=188,Rt=26,dt=24,Dn=30,bh=24,yi=Rt+dt*3+Dn+bh,vi=22,zs=6,kl="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace",Xa=`11px ${kl}`,oo=`9px ${kl}`,wu=`bold 9px ${kl}`,fn=14,pt=22,is=10,fs=class fs{constructor(e,t={}){Q(this,"mesh");Q(this,"shadow");Q(this,"panel",null);Q(this,"canvas",document.createElement("canvas"));Q(this,"texture");Q(this,"colors");Q(this,"display",{curvature:0,scanlines:!1,glow:!1,magnify:!1});Q(this,"hover",null);Q(this,"h",yi);Q(this,"cols",null);Q(this,"anchor",{x:0,y:0});Q(this,"dpr",Math.min(window.devicePixelRatio||1,2));Q(this,"scene",null);Q(this,"redraw",null);this.ppu=e,this.colors={...$v,...t},this.texture=new ri(this.canvas),this.texture.colorSpace=St,this.mesh=new Lt(new zt(We/e,yi/e),new Pi({map:this.texture,transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1})),this.mesh.renderOrder=1e6,this.mesh.visible=!1,this.shadow=new Lt(new zt((We+fn*2)/e,(yi+fn*2)/e),new Pi({transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1})),this.shadow.renderOrder=999999,this.shadow.position.z=-.04,this.mesh.add(this.shadow),this.layout(yi)}layout(e){var l;this.h=e;const t=this.dpr,n=this.ppu;this.canvas.width=Math.round(We*t),this.canvas.height=Math.round(e*t),this.texture.dispose(),this.texture=new ri(this.canvas),this.texture.colorSpace=St;const s=this.mesh.material;s.map=this.texture,s.needsUpdate=!0,this.mesh.geometry.dispose(),this.mesh.geometry=new zt(We/n,e/n);const a=document.createElement("canvas");a.width=Math.round((We+fn*2)*t),a.height=Math.round((e+fn*2)*t);const r=a.getContext("2d");r.scale(t,t),r.shadowColor="rgba(0,0,0,0.55)",r.shadowBlur=fn*.8,r.shadowOffsetY=fn*.3,r.fillStyle="#000",r.fillRect(fn,fn,We,e);const o=this.shadow.material;(l=o.map)==null||l.dispose(),o.map=new ri(a),o.map.colorSpace=St,o.needsUpdate=!0,this.shadow.geometry.dispose(),this.shadow.geometry=new zt((We+fn*2)/n,(e+fn*2)/n)}colRows(){const e=this.cols??[];if(!e.length)return[{row:null,label:"NONE HIDDEN",muted:!0}];const t=e.slice(0,zs).map(n=>({row:`col:${n.id}`,label:`↺ ${n.label.toUpperCase()}`}));return e.length>zs&&t.push({row:null,label:`+${e.length-zs} MORE`,muted:!0}),e.length>=2&&t.push({row:"cols-all",label:"↺ RESTORE ALL"}),t}heightFor(e){return yi+(e?vi+(e.length?Math.min(e.length,zs)+(e.length>zs?1:0)+(e.length>=2?1:0):1)*dt:0)}get all(){return!!this.scene}get isOpen(){return!!this.panel||!!this.scene}get height(){return this.h}setColors(e){this.colors={...this.colors,...e},this.panel&&this.draw()}open(e,t,n,s){this.close(),this.panel=e,this.display={...s},this.hover=null,this.anchor={x:t,y:n},this.cols=e.content.columns?e.content.columns.hidden().map(a=>({id:a.id,label:a.label})):null,this.layout(this.heightFor(this.cols)),this.place(),e.group.add(this.mesh),this.mesh.visible=!0,this.draw()}place(){const e=this.panel;if(!e)return;const t=e.content.width,n=e.content.height,s=Math.max(4,Math.min(this.anchor.x,t-We-4)),a=Math.max(4,Math.min(this.anchor.y,n-this.h-4));this.mesh.position.set((s+We/2-t/2)/this.ppu,(n/2-(a+this.h/2))/this.ppu,.06)}refreshColumns(){const e=this.panel;if(!(e!=null&&e.content.columns))return;this.cols=e.content.columns.hidden().map(n=>({id:n.id,label:n.label}));const t=this.heightFor(this.cols);t!==this.h&&(this.layout(t),this.place()),this.hover=null,this.draw()}openAll(e,t,n,s){this.close(),this.scene=e,this.redraw=s,this.display={...n},this.hover=null,this.cols=null,this.layout(yi),this.mesh.position.set(t.x+We/2/this.ppu,t.y-yi/2/this.ppu,t.z+.06),e.add(this.mesh),this.mesh.visible=!0,this.draw()}close(){this.panel&&this.panel.group.remove(this.mesh),this.scene&&this.scene.remove(this.mesh),this.mesh.visible=!1,this.panel=null,this.scene=null,this.redraw=null,this.hover=null}update(e){this.display={...e},this.draw()}setHover(e){e!==this.hover&&(this.hover=e,this.draw())}rowAtUV(e,t){const n=e*We,s=(1-t)*this.h,a=s-Rt;if(a<0)return null;if(a<dt*3)return["scanlines","glow","magnify"][Math.floor(a/dt)];if(a-dt*3<Dn){if(n>=We-is-pt)return"curve+";if(n>=We-is-pt-54-pt&&n<We-is-pt-54)return"curve-"}if(this.cols){const o=s-fs.COLS_Y-vi,l=this.colRows();if(o>=0&&o<l.length*dt)return l[Math.floor(o/dt)].row}return null}rowCentre(e){if(e==="cols-all"||e.startsWith("col:")){const t=this.colRows().findIndex(n=>n.row===e);return{x:90,y:fs.COLS_Y+vi+dt*(Math.max(0,t)+.5)}}switch(e){case"scanlines":return{x:90,y:Rt+dt*.5};case"glow":return{x:90,y:Rt+dt*1.5};case"magnify":return{x:90,y:Rt+dt*2.5};case"curve-":return{x:We-is-pt-54-pt/2,y:Rt+dt*3+Dn/2};case"curve+":return{x:We-is-pt/2,y:Rt+dt*3+Dn/2}}return{x:90,y:Rt}}draw(){var h,d;const e=Math.min(window.devicePixelRatio||1,2),t=this.colors,n=this.canvas.getContext("2d");n.setTransform(e,0,0,e,0,0);const s=this.h;n.clearRect(0,0,We,s),n.fillStyle=t.bg,n.fillRect(0,0,We,s),n.textBaseline="middle",n.fillStyle=t.accent,n.globalAlpha=.12,n.fillRect(1,1,We-2,Rt-2),n.globalAlpha=1,n.fillStyle=t.accent,n.font=wu,n.letterSpacing="2px",n.textAlign="left",n.fillText(this.scene?"● ALL PANELS":"● DISPLAY",10,Rt/2),n.letterSpacing="0px",n.fillStyle=t.muted,n.font=oo,n.textAlign="right",n.fillText(`CURVE ${this.display.curvature}`,We-10,Rt/2),n.strokeStyle=t.divider,n.beginPath(),n.moveTo(0,Rt-.5),n.lineTo(We,Rt-.5),n.stroke(),[["scanlines","SCAN LINES",this.display.scanlines],["glow","GLOW",this.display.glow],["magnify","MAGNIFY (LENS)",this.display.magnify]].forEach(([p,g,y],m)=>{const f=Rt+m*dt;this.hover===p&&(n.fillStyle=t.hover,n.fillRect(1,f,We-2,dt));const E=10,S=f+(dt-12)/2;n.strokeStyle=y?t.accent:t.muted,n.lineWidth=1,n.strokeRect(E+.5,S+.5,11,11),y&&(n.fillStyle=t.accent,n.fillRect(E+2.5,S+2.5,7,7)),n.fillStyle=t.text,n.font=Xa,n.textAlign="left",n.fillText(g,30,f+dt/2)});const r=Rt+dt*3;n.strokeStyle=t.divider,n.lineWidth=1,n.beginPath(),n.moveTo(0,r+.5),n.lineTo(We,r+.5),n.stroke(),n.fillStyle=t.text,n.font=Xa,n.textAlign="left",n.fillText("BEND",10,r+Dn/2);const o=(p,g,y)=>{const m=r+(Dn-pt)/2;this.hover===p&&(n.fillStyle=t.hover,n.fillRect(g,m,pt,pt)),n.strokeStyle=this.hover===p?t.accent:t.border,n.lineWidth=1,n.strokeRect(g+.5,m+.5,pt-1,pt-1),n.strokeStyle=t.text,n.lineWidth=1.6,n.lineCap="round",n.beginPath(),n.moveTo(g+6,m+pt/2),n.lineTo(g+pt-6,m+pt/2),y&&(n.moveTo(g+pt/2,m+6),n.lineTo(g+pt/2,m+pt-6)),n.stroke()},l=We-is-pt,c=l-54-pt;o("curve-",c,!1),o("curve+",l,!0),n.fillStyle=t.text,n.font=Xa,n.textAlign="center",n.fillText(String(this.display.curvature),c+pt+27,r+Dn/2);let u=r+Dn;if(this.cols){n.strokeStyle=t.divider,n.lineWidth=1,n.beginPath(),n.moveTo(0,u+.5),n.lineTo(We,u+.5),n.stroke(),n.fillStyle=t.accent,n.globalAlpha=.12,n.fillRect(1,u+1,We-2,vi-2),n.globalAlpha=1,n.fillStyle=t.accent,n.font=wu,n.textAlign="left",n.letterSpacing="2px",n.fillText("● COLUMNS",10,u+vi/2),n.letterSpacing="0px",n.fillStyle=t.muted,n.font=oo,n.textAlign="right",n.fillText(`HIDDEN ${this.cols.length}`,We-10,u+vi/2),u+=vi;for(const p of this.colRows()){p.row&&this.hover===p.row&&(n.fillStyle=t.hover,n.fillRect(1,u,We-2,dt)),n.fillStyle=p.muted?t.muted:p.row==="cols-all"?t.accent:t.text,n.font=Xa,n.textAlign="left";let g=p.label;for(;n.measureText(g).width>We-20&&g.length>4;)g=g.slice(0,-2)+"…";n.fillText(g,10,u+dt/2),u+=dt}}n.strokeStyle=t.divider,n.lineWidth=1,n.beginPath(),n.moveTo(0,u+.5),n.lineTo(We,u+.5),n.stroke(),n.fillStyle=t.muted,n.font=oo,n.textAlign="left",n.fillText(this.cols?"DRAG A HEADER UP TO HIDE IT":"CMD+SHIFT +/−  BENDS THE PANEL",10,u+bh/2),n.fillStyle="#000",n.globalAlpha=.09;for(let p=1;p<s;p+=3)n.fillRect(0,p,We,1);n.globalAlpha=1,n.strokeStyle=t.border,n.lineWidth=1,n.strokeRect(.5,.5,We-1,s-1),n.strokeStyle=t.accent,n.globalAlpha=.35,n.strokeRect(2.5,2.5,We-5,s-5),n.globalAlpha=1,this.texture.needsUpdate=!0,(h=this.panel)==null||h.invalidate(),(d=this.redraw)==null||d.call(this)}dispose(){var t;this.close(),this.mesh.geometry.dispose(),this.mesh.material.dispose(),this.texture.dispose(),this.shadow.geometry.dispose();const e=this.shadow.material;(t=e.map)==null||t.dispose(),e.dispose()}};Q(fs,"COLS_Y",Rt+dt*3+Dn),Q(fs,"width",We);let gr=fs;const Su={bg:"#08130e",bgFocused:"#0f2a1d",line:"#2f6b4c",lineFocused:"#6ee7a7",text:"#6fae8f",textFocused:"#b6f5d2",box:"#2f6b4c",boxFocused:"#3f8f6b",accent:"#6ee7a7",accentText:"#d5fbe6"},wt=26,Jv=2,Qv=5,e_=14,t_=14,n_=24,Mu={n:"ns-resize",s:"ns-resize",e:"ew-resize",w:"ew-resize",nw:"nwse-resize",se:"nwse-resize",ne:"nesw-resize",sw:"nesw-resize"},ja=20,qa=18,Ya=4,$a=8,ki=16,Eu="11px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace",Tu=4,i_={w:240,h:160},s_={w:4e3,h:2600},a_=4096,Au=(i,e)=>Math.min(window.devicePixelRatio||1,a_/Math.max(i,e));class r_{constructor(e,t){Q(this,"id");Q(this,"content");Q(this,"group",new Ri);Q(this,"body");Q(this,"bar");Q(this,"glow");Q(this,"_display",{curvature:0,scanlines:!0,glow:!0,magnify:!1});Q(this,"dirty",!0);Q(this,"barDirty",!0);Q(this,"_title");Q(this,"controls");Q(this,"resizable");Q(this,"minSize");Q(this,"maxSize");Q(this,"_grip",null);Q(this,"_minimized",!1);Q(this,"frame",null);Q(this,"frameColor",null);Q(this,"_maximized",!1);Q(this,"hoverControl",null);Q(this,"hoverAction",null);Q(this,"_actions",[]);Q(this,"barCanvas",document.createElement("canvas"));Q(this,"barTexture");var l,c,u,h,d;this.stage=e,this.id=t.id,this._title=t.title??t.id,this.controls=t.controls??[],this._actions=(t.actions??[]).map(p=>({...p})),this.content=t.content,this.resizable=!!t.resizable&&typeof t.content.resize=="function",this.minSize=t.minSize??i_,this.maxSize=t.maxSize??s_,this.glow=t.glow??!0;const n=t.content.surface;if(n.mode!=="world")throw new Error("CathodeStage3D panels need a CathodeSurface created with mode: 'world'");const s=e.pxPerUnit,a=t.content.width/s,r=t.content.height/s,o=wt/s;if(this.body=new Lt(new zt(a,r),n.material),this.barTexture=new ri(this.barCanvas),this.barTexture.colorSpace=St,this.bar=new Lt(new zt(a,o),new Pi({map:this.barTexture,toneMapped:!1})),this.bar.position.y=r/2+o/2,this.group.add(this.body,this.bar),t.border&&this.buildFrame(typeof t.border=="string"?t.border:null),this.body.userData.panel=this,this.bar.userData.panel=this,this.resizable){const p=ki/s,g=document.createElement("canvas");g.width=g.height=32;const y=g.getContext("2d");y.strokeStyle="#6ee7a7",y.lineWidth=3,y.lineCap="round",y.beginPath();for(const f of[10,18,26])y.moveTo(30,f),y.lineTo(f,30);y.stroke();const m=new ri(g);m.colorSpace=St,this._grip=new Lt(new zt(p,p),new Pi({map:m,transparent:!0,opacity:.55,depthWrite:!1,toneMapped:!1})),this.group.add(this._grip),this.placeGrip()}t.visible===!1&&(this.group.visible=!1),t.minimized&&(this._minimized=!0,this.body.visible=!1),t.position&&this.group.position.set(...t.position),this.group.rotation.y=t.rotationY??0,t.look&&n.setLook(t.look),this._display={curvature:((l=t.look)==null?void 0:l.curvature)??0,scanlines:((c=t.look)==null?void 0:c.scanlines)??!0,glow:this.glow,magnify:((u=t.look)==null?void 0:u.magnify)??!1},n.resize(t.content.width,t.content.height,Au(t.content.width,t.content.height)),(d=(h=t.content).attach)==null||d.call(h,()=>this.invalidate())}get grip(){return this._grip}get title(){return this._title}setTitle(e){e!==this._title&&(this._title=e,this.invalidateBar())}placeGrip(){if(!this.grip)return;const e=this.stage.pxPerUnit;this.grip.position.set((this.content.width-ki)/2/e,-(this.content.height-ki)/2/e,.003),this.grip.visible=!this._minimized}setHoverGrip(e){this.grip&&(this.grip.material.opacity=e?1:.55,this.stage.invalidate())}resize(e,t){if(!this.resizable||(e=Math.round(Math.min(this.maxSize.w,Math.max(this.minSize.w,e))),t=Math.round(Math.min(this.maxSize.h,Math.max(this.minSize.h,t))),e===this.content.width&&t===this.content.height))return!1;this.content.resize(e,t),this.content.surface.resize(e,t,Au(e,t));const n=this.stage.pxPerUnit,s=wt/n;return this.body.geometry.dispose(),this.body.geometry=new zt(e/n,t/n),this.bar.geometry.dispose(),this.bar.geometry=new zt(e/n,s),this.bar.position.y=t/n/2+s/2,this.placeGrip(),this.layoutFrame(),this.dirty=!0,this.barDirty=!0,this.stage.invalidate(),!0}get minimized(){return this._minimized}get maximized(){return this._maximized}buildFrame(e){this.frameColor=e;const t=new Ri,n=new zt(1,1);for(let s=0;s<4;s++){const a=new Lt(n,new Pi({color:e??"#2f6b4c",toneMapped:!1,depthWrite:!1}));a.raycast=()=>{},a.position.z=.002,t.add(a)}this.frame=t,this.group.add(t),this.layoutFrame()}layoutFrame(){if(!this.frame)return;const e=this.stage.pxPerUnit,t=this.content.width/e,n=this.content.height/e,s=wt/e,a=Jv/e,r=n/2+s,o=this._minimized?n/2:-n/2,l=(r+o)/2,c=r-o,[u,h,d,p]=this.frame.children;u.scale.set(t,a,1),u.position.set(0,r-a/2,.002),h.scale.set(t,a,1),h.position.set(0,o+a/2,.002),d.scale.set(a,c-2*a,1),d.position.set(-t/2+a/2,l,.002),p.scale.set(a,c-2*a,1),p.position.set(t/2-a/2,l,.002)}paintFrame(e){if(!this.frame||this.frameColor)return;const t=this.stage.barColors;for(const n of this.frame.children)n.material.color.set(e?t.lineFocused:t.line)}setMinimized(e){this._minimized!==e&&(this._minimized=e,this.body.visible=!e,this.grip&&(this.grip.visible=!e),this.layoutFrame(),this.invalidateBar(),e||this.invalidate())}setMaximized(e){this._maximized!==e&&(this._maximized=e,this.invalidateBar())}setHoverControl(e,t=null){this.hoverControl===e&&this.hoverAction===t||(this.hoverControl=e,this.hoverAction=t,this.invalidateBar())}get actions(){return this._actions.map(e=>({...e}))}setActions(e){e.length===this._actions.length&&e.every((n,s)=>n.id===this._actions[s].id&&n.label===this._actions[s].label&&!!n.active==!!this._actions[s].active)||(this._actions=e.map(n=>({...n})),this.invalidateBar())}controlsLeft(){return this.controls.length?this.content.width-$a-this.controls.length*(ja+Ya)+Ya:this.content.width-$a}actionRects(){if(!this._actions.length)return[];const e=this.barCanvas.getContext("2d");e.font=Eu;const t=this._actions.map(a=>Math.ceil(e.measureText(a.label).width)+14),n=t.reduce((a,r)=>a+r,0)+(t.length-1)*Tu;let s=this.controlsLeft()-10-n;return this._actions.map((a,r)=>{const o={id:a.id,x:s,y:(wt-qa)/2-1,w:t[r],h:qa};return s+=t[r]+Tu,o})}controlRect(e){const t=this.controls.indexOf(e);if(t<0)return null;const n=this.controls.length;return{x:this.content.width-$a-(n-t)*ja-(n-1-t)*Ya,y:(wt-qa)/2-1,w:ja,h:qa}}controlAt(e,t){for(const n of this.controls){const s=this.controlRect(n);if(e>=s.x&&e<=s.x+s.w&&t>=s.y&&t<=s.y+s.h)return n}return null}actionAt(e,t){for(const n of this.actionRects())if(e>=n.x&&e<=n.x+n.w&&t>=n.y&&t<=n.y+n.h)return n.id;return null}get visible(){return this.group.visible}setVisible(e){this.group.visible!==e&&(this.group.visible=e,e?this.invalidate():this.stage.invalidate())}invalidate(){this.dirty=!0,this.stage.invalidate()}invalidateBar(){this.barDirty=!0,this.stage.invalidate()}setLook(e){this.content.surface.setLook(e);const t=this._display;e.curvature!==void 0&&(t.curvature=e.curvature),e.scanlines!==void 0&&(t.scanlines=e.scanlines),e.magnify!==void 0&&(t.magnify=e.magnify),this.invalidate()}get display(){return{...this._display}}setDisplay(e){this._display={...this._display,...e};const t=this._display;this.content.surface.setLook({curvature:t.curvature,scanlines:t.scanlines,magnify:t.magnify}),this.glow=t.glow,t.magnify||this.content.surface.setLens(null),this.invalidate()}setPosition(e,t,n){this.group.position.set(e,t,n),this.stage.invalidate()}setRotationY(e){this.group.rotation.y=e,this.stage.invalidate()}paintIfDirty(){if(!this.group.visible)return;const e=this.content.surface;this.dirty&&(e.syncUniforms(),e.paint(this.glow),this.dirty=!1),this.barDirty&&(this.drawBar(),this.barDirty=!1)}drawBar(){const e=Math.min(window.devicePixelRatio||1,2),t=this.content.width,n=wt,s=this.barCanvas;(s.width!==Math.round(t*e)||s.height!==Math.round(n*e))&&(s.width=Math.round(t*e),s.height=Math.round(n*e),this.barTexture.dispose(),this.barTexture=new ri(s),this.barTexture.colorSpace=St,this.bar.material.map=this.barTexture,this.bar.material.needsUpdate=!0);const a=s.getContext("2d");a.setTransform(e,0,0,e,0,0);const r=this.stage.focusedId===this.id;this.paintFrame(r);const o=this.stage.barColors,l=this.stage.barStyle==="cockpit";a.fillStyle=r?o.bgFocused:o.bg,a.fillRect(0,0,t,n),a.fillStyle=r?o.lineFocused:o.line,a.fillRect(0,n-2,t,2),a.textBaseline="middle",a.font="12px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace";const c=this.actionRects(),u=l?23:10,h=c.length?c[0].x-8-u:this.controls.length?t-10-($a+this.controls.length*(ja+Ya))-(u-10):t-10-u;l?(a.save(),a.fillStyle=o.accent,a.shadowColor=o.accent,a.shadowBlur=4,a.beginPath(),a.arc(12.5,n/2-1,2.5,0,Math.PI*2),a.fill(),a.restore(),a.font="bold 9px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace",a.letterSpacing="1.26px",a.fillStyle=(r?o.titleFocused:o.title)??(r?o.textFocused:o.text),a.fillText(this._title.toUpperCase(),u,n/2-1,Math.max(20,h)),a.letterSpacing="0px"):(a.fillStyle=r?o.textFocused:o.text,a.fillText(this._title,u,n/2-1,Math.max(20,h))),this.drawActions(a,r,c),this.drawControls(a,r),this.barTexture.needsUpdate=!0}drawActions(e,t,n){const s=this.stage.barColors;e.font=Eu,e.textAlign="center",e.textBaseline="middle",this._actions.forEach((a,r)=>{const o=n[r];a.active?this.fillAlpha(e,s.accent,.28,o):this.hoverAction===a.id&&this.fillAlpha(e,s.accent,.14,o),e.strokeStyle=a.active?s.accent:t?s.boxFocused:s.box,e.lineWidth=1,e.strokeRect(o.x+.5,o.y+.5,o.w-1,o.h-1),e.fillStyle=a.active?s.accentText:t?s.textFocused:s.text,e.fillText(a.label,o.x+o.w/2,o.y+o.h/2+.5)}),e.textAlign="left"}fillAlpha(e,t,n,s){const a=/^#([0-9a-f]{6})$/i.exec(t);if(a){const r=parseInt(a[1],16);e.fillStyle=`rgba(${r>>16&255},${r>>8&255},${r&255},${n})`,e.fillRect(s.x,s.y,s.w,s.h);return}e.save(),e.globalAlpha=n,e.fillStyle=t,e.fillRect(s.x,s.y,s.w,s.h),e.restore()}drawControls(e,t){const n=this.stage.barColors;for(const s of this.controls){const a=this.controlRect(s);this.hoverControl===s&&this.fillAlpha(e,n.accent,.2,a),e.strokeStyle=t?n.textFocused:n.text,e.lineWidth=1.4;const r=a.x+a.w/2,o=a.y+a.h/2;e.beginPath(),s==="info"?(e.arc(r,o,6,0,Math.PI*2),e.moveTo(r,o-.5),e.lineTo(r,o+3),e.moveTo(r,o-3.2),e.lineTo(r,o-2.6)):s==="close"?(e.moveTo(r-4,o-4),e.lineTo(r+4,o+4),e.moveTo(r+4,o-4),e.lineTo(r-4,o+4)):s==="minimize"?this._minimized?(e.moveTo(r-5,o),e.lineTo(r+5,o),e.moveTo(r,o-5),e.lineTo(r,o+5)):(e.moveTo(r-5,o+3),e.lineTo(r+5,o+3)):this._maximized?(e.rect(r-5,o-2,7,6),e.moveTo(r-2,o-2),e.lineTo(r-2,o-5),e.lineTo(r+5,o-5),e.lineTo(r+5,o+1),e.lineTo(r+2,o+1)):e.rect(r-5,o-4,10,8),e.stroke()}}dispose(){var e,t,n;if(this.body.geometry.dispose(),this.bar.geometry.dispose(),this.bar.material.dispose(),this.frame){this.frame.children[0].geometry.dispose();for(const s of this.frame.children)s.material.dispose()}if(this.barTexture.dispose(),this.grip){this.grip.geometry.dispose();const s=this.grip.material;(e=s.map)==null||e.dispose(),s.dispose()}(n=(t=this.content).dispose)==null||n.call(t)}}class o_{constructor(e){Q(this,"renderer");Q(this,"scene",new kv);Q(this,"camera");Q(this,"canvas");Q(this,"panels",new Map);Q(this,"pxPerUnit");Q(this,"focusedId",null);Q(this,"barColors",{...Su});Q(this,"barStyle","plain");Q(this,"controls",null);Q(this,"ray",new Dv);Q(this,"ndc",new ze);Q(this,"raf",0);Q(this,"rendering",!1);Q(this,"raiseCounter",0);Q(this,"hovered",null);Q(this,"pressed",null);Q(this,"dragging",null);Q(this,"suppressClick",!1);Q(this,"menu",null);Q(this,"lensPanel",null);Q(this,"resizeObserver");Q(this,"disposers",[]);Q(this,"lastCursor","");Q(this,"passThrough");Q(this,"swallowClick",!1);Q(this,"pressedControl",null);Q(this,"resizing",null);Q(this,"hoverGrip",null);Q(this,"hoverBar",null);Q(this,"cancelFly",null);Q(this,"expandedState",null);Q(this,"touchPointer",!1);Q(this,"disposed",!1);this.o=e,this.pxPerUnit=e.pxPerUnit??360,this.passThrough=!!e.passThrough,this.renderer=new Rv({antialias:!0,alpha:!!e.transparent}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.setClearColor(e.background??329738,e.transparent?0:1),this.canvas=this.renderer.domElement,this.passThrough||(this.canvas.tabIndex=0),this.canvas.style.cssText="display:block;width:100%;height:100%;outline:none;touch-action:none"+(this.passThrough?";pointer-events:none":""),e.container.appendChild(this.canvas),this.camera=new Yt(e.fov??45,1,e.near??.05,e.far??100);const t=e.cameraPosition??[0,.1,3.4];this.camera.position.set(...t),this.camera.lookAt(0,0,0),e.controls&&(this.controls=e.controls(this.camera,this.canvas),this.controls.addEventListener("change",()=>this.invalidate()));const n=this.passThrough?e.inputTarget??document:this.canvas;this.on(n,"pointerdown",s=>this.onPointerDown(s),{capture:!0}),this.on(n,"pointermove",s=>this.onPointerMove(s)),this.passThrough||this.on(this.canvas,"pointerleave",()=>this.setHover(null)),this.on(window,"pointerup",s=>this.onPointerUp(s)),this.on(window,"pointercancel",s=>this.onPointerUp(s)),this.on(n,"click",s=>this.onClick(s),{capture:this.passThrough}),this.on(n,"wheel",s=>this.onWheel(s),{capture:!0,passive:!1}),this.on(this.passThrough?window:this.canvas,"keydown",s=>this.onKey(s)),e.barColors&&(this.barColors={...Su,...e.barColors}),e.barStyle&&(this.barStyle=e.barStyle),e.displayMenu&&(this.menu=new gr(this.pxPerUnit,typeof e.displayMenu=="object"?e.displayMenu.colors:{}),this.on(n,"contextmenu",s=>this.onContextMenu(s),{capture:!0})),this.resizeObserver=new ResizeObserver(()=>this.resize()),this.resizeObserver.observe(e.container),this.resize()}on(e,t,n,s){e.addEventListener(t,n,s),this.disposers.push(()=>e.removeEventListener(t,n,s))}setCameraPose(e){var t,n;this.camera.position.set(...e.position),this.camera.lookAt(...e.target),this.camera.updateMatrixWorld(!0),(n=(t=this.controls)==null?void 0:t.target)==null||n.set(...e.target),this.invalidate()}facingPose(e,t={}){const n=this.panels.get(e);if(!n)return null;n.group.updateWorldMatrix(!0,!0);const s=this.pxPerUnit,a=n.content.height/s,r=wt/s,o=n.content.width/s,l=a/2+r,c=n.minimized?a/2:-a/2,u=l-c,h=n.body.localToWorld(new L(0,(l+c)/2,0)),d=new L(0,0,1).applyQuaternion(n.group.getWorldQuaternion(new xn)),p=Math.tan(Jo.degToRad(this.camera.fov/2)),g=Math.max(u/2/p,o/2/(p*this.camera.aspect))*(1+(t.margin??.12)),y=h.clone().addScaledVector(d,g);return{position:[y.x,y.y,y.z],target:[h.x,h.y,h.z]}}framePose(e,t={}){const n=(e??[...this.panels.keys()]).map(A=>this.panels.get(A)).filter(A=>!!A);if(!n.length)return null;const s=this.pxPerUnit,a=wt/s,r=new L;for(const A of n)A.group.updateWorldMatrix(!0,!0),r.add(new L(0,0,1).applyQuaternion(A.group.getWorldQuaternion(new xn)));r.normalize(),isFinite(r.x)||r.set(0,0,1);const o=new L().crossVectors(new L(0,1,0),r);o.lengthSq()<1e-6&&o.set(1,0,0),o.normalize();const l=new L().crossVectors(r,o).normalize();let c=1/0,u=-1/0,h=1/0,d=-1/0,p=0,g=0;for(const A of n){const T=A.content.width/s,k=A.content.height/s,w=k/2+a,x=A.minimized?k/2:-k/2;for(const[R,G]of[[-T/2,x],[T/2,x],[-T/2,w],[T/2,w]]){const F=A.body.localToWorld(new L(R,G,0)),j=F.dot(o),$=F.dot(l);c=Math.min(c,j),u=Math.max(u,j),h=Math.min(h,$),d=Math.max(d,$),p+=F.dot(r),g++}}const y=1+(t.margin??.08),m=(u-c)*y,f=(d-h)*y,E=Math.tan(Jo.degToRad(this.camera.fov/2)),S=Math.max(f/2/E,m/2/(E*this.camera.aspect),t.minDistance??0),v=o.clone().multiplyScalar((c+u)/2).addScaledVector(l,(h+d)/2).addScaledVector(r,p/g),P=v.clone().addScaledVector(r,S);return{position:[P.x,P.y,P.z],target:[v.x,v.y,v.z]}}flyTo(e,t=550){var s;if((s=this.cancelFly)==null||s.call(this),t<=0)return this.setCameraPose(e),Promise.resolve();const n=this.getCameraPose();return new Promise(a=>{const r=performance.now();let o=0;this.cancelFly=()=>{cancelAnimationFrame(o),this.cancelFly=null,a()};const l=c=>{const u=Math.min(1,(c-r)/t),h=u<.5?4*u*u*u:1-Math.pow(-2*u+2,3)/2,d=(p,g)=>[p[0]+(g[0]-p[0])*h,p[1]+(g[1]-p[1])*h,p[2]+(g[2]-p[2])*h];this.setCameraPose({position:d(n.position,e.position),target:d(n.target,e.target)}),u<1?o=requestAnimationFrame(l):(this.cancelFly=null,a())};o=requestAnimationFrame(l)})}getCameraPose(){const e=this.camera.position,t=this.camera.getWorldDirection(new L).add(e);return{position:[e.x,e.y,e.z],target:[t.x,t.y,t.z]}}footprint(e){const t=this.pxPerUnit,n=e.content.width/t,s=e.content.height/t,a=wt/t,r=s/2+a,o=e.minimized?s/2:-s/2;return{x0:e.group.position.x-n/2,x1:e.group.position.x+n/2,y0:e.group.position.y+o,y1:e.group.position.y+r}}freeSpot(e,t={}){const n=this.pxPerUnit,s=(t.gap??24)/n,a=e.w/n,r=(e.h+wt)/n,o=[...this.panels.values()].filter(v=>v.group.visible).map(v=>this.footprint(v)),l=[...this.panels.values()].map(v=>v.group.position.z),c=l.length?l.reduce((v,P)=>v+P,0)/l.length:0,u=(v,P)=>[v+a/2,P-wt/n-e.h/n/2,c];if(!o.length)return{position:[0,0,0]};const h=o.reduce((v,P)=>({x0:Math.min(v.x0,P.x0),x1:Math.max(v.x1,P.x1),y0:Math.min(v.y0,P.y0),y1:Math.max(v.y1,P.y1)}),{x0:1/0,x1:-1/0,y0:1/0,y1:-1/0}),d=t.near?this.panels.get(t.near):void 0,p=d?(()=>{const v=this.footprint(d);return{x:(v.x0+v.x1)/2,y:(v.y0+v.y1)/2}})():{x:(h.x0+h.x1)/2,y:(h.y0+h.y1)/2},g=[],y=["right","below","left","above"],m=v=>y.indexOf(t.prefer??"right")===y.indexOf(v)?0:1+(y.indexOf(v)-y.indexOf(t.prefer??"right")+4)%4*.01;for(const v of[...o,h]){const P=[v.x0,(v.x0+v.x1)/2-a/2,v.x1-a],A=[v.y1,(v.y0+v.y1)/2+r/2,v.y0+r];for(const T of A)g.push({x0:v.x1+s,y1:T,rank:m("right")}),g.push({x0:v.x0-s-a,y1:T,rank:m("left")});for(const T of P)g.push({x0:T,y1:v.y0-s,rank:m("below")}),g.push({x0:T,y1:v.y1+s+r,rank:m("above")})}const f=v=>o.every(P=>v.x0+a+s*.999<=P.x0||v.x0>=P.x1+s*.999||v.y1-r-s*.999>=P.y1||v.y1<=P.y0-s*.999);let E=null,S=1/0;for(const v of g){if(!f(v))continue;const P=Math.hypot(v.x0+a/2-p.x,v.y1-r/2-p.y)+v.rank*.01;P<S-1e-9&&(S=P,E=v)}return{position:u(E.x0,E.y1)}}get expandedId(){var e;return((e=this.expandedState)==null?void 0:e.id)??null}get expansion(){return this.expandedState?{id:this.expandedState.id,pose:{position:[...this.expandedState.pose.position],target:[...this.expandedState.pose.target]}}:null}restoreExpansion(e,t){const n=this.panels.get(e);n&&(this.expandedState={id:e,pose:t},n.setMaximized(!0),this.invalidate())}expand(e,t={}){var a;const n=this.panels.get(e);if(!n)return Promise.resolve();this.expandedState?(this.expandedState.id!==e&&((a=this.panels.get(this.expandedState.id))==null||a.setMaximized(!1)),this.expandedState.id=e):this.expandedState={id:e,pose:this.getCameraPose()},n.minimized&&this.setPanelMinimized(e,!1),n.setMaximized(!0);const s=this.facingPose(e,{margin:t.margin??.03});return s?this.flyTo(s,t.ms??650):Promise.resolve()}unexpand(e,t={}){var s;const n=this.expandedState;return!n||e!==void 0&&n.id!==e?Promise.resolve():((s=this.panels.get(n.id))==null||s.setMaximized(!1),this.expandedState=null,this.flyTo(n.pose,t.ms??650))}toggleExpand(e,t={}){var n;return((n=this.expandedState)==null?void 0:n.id)===e?this.unexpand(e,t):this.expand(e,t)}addPopup(e,t={}){const n=this.freeSpot({w:e.content.width,h:e.content.height},{near:t.near,gap:t.gap,prefer:t.prefer}),s=this.addPanel({...e,position:n.position,rotationY:0,controls:e.controls??["minimize","maximize","close"]});return this.setFocus(e.id),t.zoom!==!1&&this.expand(e.id,{margin:t.margin,ms:t.ms}),s}closePanel(e,t={}){const n=this.unexpand(e,t);return this.removePanel(e),n}addPanel(e){var n,s;if(this.panels.has(e.id))throw new Error(`CathodeStage3D: duplicate panel id "${e.id}"`);const t=new r_(this,e);return t.content.surface.setAnisotropy(this.renderer.capabilities.getMaxAnisotropy()),(s=(n=t.content).attachMenu)==null||s.call(n,(a,r)=>this.openDisplayMenu(e.id,a,r)),this.panels.set(e.id,t),this.scene.add(t.group),this.raise(t),this.invalidate(),t}removePanel(e){var n,s;const t=this.panels.get(e);t&&(((n=this.expandedState)==null?void 0:n.id)===e&&(this.expandedState=null),this.focusedId===e&&this.setFocus(null),this.hovered===t&&(this.hovered=null),this.pressed===t&&(this.pressed=null),this.lensPanel===t&&(this.lensPanel=null),((s=this.menu)==null?void 0:s.panel)===t&&this.menu.close(),this.scene.remove(t.group),t.dispose(),this.panels.delete(e),this.invalidate())}setPanelVisible(e,t){var s;const n=this.panels.get(e);n&&(n.setVisible(t),t||(this.focusedId===e&&this.setFocus(null),this.hovered===n&&(this.hovered=null),this.pressed===n&&(this.pressed=null),((s=this.dragging)==null?void 0:s.panel)===n&&(this.dragging=null)),this.invalidate())}setPanelMinimized(e,t){const n=this.panels.get(e);n&&(n.setMinimized(t),t&&(this.hovered===n&&(this.hovered=null),this.pressed===n&&(this.pressed=null)),this.invalidate())}setFocus(e){var s,a;if(this.focusedId===e){e&&this.raise(this.panels.get(e));return}const t=this.focusedId&&this.panels.get(this.focusedId);this.focusedId=e,t&&t.invalidateBar();const n=e?this.panels.get(e):null;n&&(this.raise(n),n.invalidateBar()),(a=(s=this.o).onFocus)==null||a.call(s,e),this.invalidate()}raise(e){e.body.renderOrder=e.bar.renderOrder=++this.raiseCounter,e.grip&&(e.grip.renderOrder=e.body.renderOrder+.5)}getLayout(){const e={};for(const[t,n]of this.panels)e[t]={x:n.group.position.x,y:n.group.position.y,z:n.group.position.z,rotY:n.group.rotation.y,visible:n.visible,minimized:n.minimized,...n.resizable?{size:{w:n.content.width,h:n.content.height}}:{}};return e}applyLayout(e){for(const[t,n]of Object.entries(e)){const s=this.panels.get(t);s&&(s.group.position.set(n.x??s.group.position.x,n.y??s.group.position.y,n.z??s.group.position.z),n.rotY!==void 0&&(s.group.rotation.y=n.rotY),n.visible!==void 0&&this.setPanelVisible(t,n.visible),n.minimized!==void 0&&this.setPanelMinimized(t,n.minimized),n.size&&s.resize(n.size.w,n.size.h))}this.invalidate()}invalidate(){this.disposed||this.raf||this.rendering||(this.raf=requestAnimationFrame(()=>{this.raf=0,this.frame()}))}frame(){var e;if(!this.disposed){this.rendering=!0;for(const t of this.panels.values())t.paintIfDirty();(e=this.controls)==null||e.update(),this.renderer.render(this.scene,this.camera),this.rendering=!1}}resize(){const e=this.o.container.clientWidth,t=this.o.container.clientHeight;!e||!t||(this.renderer.setSize(e,t,!1),this.camera.aspect=e/t,this.camera.updateProjectionMatrix(),this.invalidate())}setRay(e,t){const n=this.canvas.getBoundingClientRect();this.ndc.set((e-n.left)/n.width*2-1,-((t-n.top)/n.height)*2+1),this.ray.setFromCamera(this.ndc,this.camera)}contentAt(e,t,n){this.setRay(t,n);const s=this.ray.intersectObject(e.body)[0];return s!=null&&s.uv?e.content.surface.contentPoint(s.uv.x,s.uv.y):null}hitScaleAt(e,t,n){const s=this.contentAt(e,t-4,n),a=this.contentAt(e,t+4,n);return!s||!a?1:Math.max(1,Math.abs(a.x-s.x)/8)}edgeAt(e,t,n,s){if(!e.resizable||e.minimized)return null;const a=this.touchPointer,r=a?e_:Qv,o=a?n_:t_,l=e.content.width,c=e.content.height,u=-wt,h=n<o,d=n>l-o,p=s<u+o,g=s>c-o,y=n<r,m=n>l-r,f=s<u+r,E=s>c-r;return p&&h?"nw":p&&d?"ne":g&&h?"sw":g&&d?"se":f?"n":E?"s":y?"w":m?"e":null}pick(e,t){this.setRay(e,t);const n=[];for(const g of this.panels.values())g.visible&&(g.minimized||n.push(g.body),n.push(g.bar));const s=this.ray.intersectObjects(n,!1);if(!s.length)return null;const a=s[0].distance;let r=s[0];for(const g of s)g.distance-a<.001&&g.object.renderOrder>r.object.renderOrder&&(r=g);const o=r.object.userData.panel,l=r.object===o.bar?"bar":"body",c=l==="body"&&r.uv?o.content.surface.contentPoint(r.uv.x,r.uv.y):null,u=l==="bar"&&r.uv?o.controlAt(r.uv.x*o.content.width,(1-r.uv.y)*wt):null,h=l==="bar"&&r.uv&&!u?o.actionAt(r.uv.x*o.content.width,(1-r.uv.y)*wt):null,d=l==="body"&&o.resizable&&!o.minimized&&!!r.uv&&r.uv.x*o.content.width>o.content.width-ki&&(1-r.uv.y)*o.content.height>o.content.height-ki,p=r.uv?this.edgeAt(o,l,r.uv.x*o.content.width,l==="bar"?(1-r.uv.y)*wt-wt:(1-r.uv.y)*o.content.height):null;return{panel:o,part:l,content:c,control:p?null:u,action:p?null:h,handle:d,edge:p,uv:r.uv?{x:r.uv.x,y:r.uv.y}:null}}clientPointForContent(e,t,n){const s=this.panels.get(e);if(!s)return null;const a=s.content.surface,r=s.content.width,o=s.content.height;let l=t/r,c=1-n/o;const u=(g,y)=>a.contentPoint(g,y);for(let g=0;g<12;g++){const y=u(l,c);if(!y){l=.5+(l-.5)*.8,c=.5+(c-.5)*.8;continue}const m=y.x-t,f=y.y-n;if(Math.hypot(m,f)<.05)break;const E=1e-4,S=u(l+E,c),v=u(l,c+E);if(!S||!v)break;const P=(S.x-y.x)/E,A=(v.x-y.x)/E,T=(S.y-y.y)/E,k=(v.y-y.y)/E,w=P*k-A*T;if(Math.abs(w)<1e-9)break;l-=(k*m-A*f)/w,c-=(-T*m+P*f)/w}const h=u(l,c);if(!h||Math.hypot(h.x-t,h.y-n)>1.5)return null;s.group.updateWorldMatrix(!0,!0);const d=s.body.localToWorld(new L((l-.5)*(r/this.pxPerUnit),(c-.5)*(o/this.pxPerUnit),0));d.project(this.camera);const p=this.canvas.getBoundingClientRect();return{x:p.left+(d.x+1)/2*p.width,y:p.top+(1-d.y)/2*p.height}}clientPointForHandle(e){const t=this.panels.get(e);if(!t||!t.resizable)return null;t.group.updateWorldMatrix(!0,!0);const n=this.pxPerUnit,s=t.body.localToWorld(new L((t.content.width/2-ki/2)/n,-(t.content.height/2-ki/2)/n,0)).project(this.camera),a=this.canvas.getBoundingClientRect();return{x:a.left+(s.x+1)/2*a.width,y:a.top+(1-s.y)/2*a.height}}clientPointForAction(e,t){const n=this.panels.get(e),s=n==null?void 0:n.actionRects().find(l=>l.id===t);if(!n||!s)return null;n.group.updateWorldMatrix(!0,!0);const a=this.pxPerUnit,r=n.bar.localToWorld(new L((s.x+s.w/2-n.content.width/2)/a,-(s.y+s.h/2-wt/2)/a,0)).project(this.camera),o=this.canvas.getBoundingClientRect();return{x:o.left+(r.x+1)/2*o.width,y:o.top+(1-r.y)/2*o.height}}clientPointForControl(e,t){const n=this.panels.get(e),s=n==null?void 0:n.controlRect(t);if(!n||!s)return null;n.group.updateWorldMatrix(!0,!0);const a=this.pxPerUnit,r=new L((s.x+s.w/2-n.content.width/2)/a,0,0);r.y=(wt/2-(s.y+s.h/2))/a;const o=n.bar.localToWorld(r).project(this.camera),l=this.canvas.getBoundingClientRect();return{x:l.left+(o.x+1)/2*l.width,y:l.top+(1-o.y)/2*l.height}}clientPointForBar(e){const t=this.panels.get(e);if(!t)return null;t.group.updateWorldMatrix(!0,!0);const n=t.bar.getWorldPosition(new L).project(this.camera),s=this.canvas.getBoundingClientRect();return{x:s.left+(n.x+1)/2*s.width,y:s.top+(1-n.y)/2*s.height}}send(e,t,n,s={}){var o,l;const a=this.contentAt(e,n.clientX,n.clientY),r={kind:t,x:a?a.x:-1,y:a?a.y:-1,hitScale:a?this.hitScaleAt(e,n.clientX,n.clientY):1,clientX:n.clientX,clientY:n.clientY,deltaX:s.deltaX??0,deltaY:s.deltaY??0,detail:t==="click"?n.detail??0:0,shiftKey:!!n.shiftKey};return((l=(o=e.content).pointer)==null?void 0:l.call(o,r))??null}setCursor(e){e!==this.lastCursor&&(this.lastCursor=e,this.o.onCursor?this.o.onCursor(e):this.canvas.style.cursor=e)}setHover(e,t){this.hovered&&this.hovered!==e&&this.send(this.hovered,"leave",t??{clientX:-1,clientY:-1}),this.hovered=e,e||(this.setCursor(""),this.setLens(null))}accepts(e){return!this.passThrough||!this.o.shouldHandle||this.o.shouldHandle(e.target)}onPointerDown(e){var n;if(e.button!==0||!this.accepts(e))return;if(this.touchPointer=e.pointerType==="touch",(n=this.menu)!=null&&n.isOpen){const s=this.pickMenu(e.clientX,e.clientY);if(s){e.preventDefault(),e.stopPropagation(),this.suppressClick=!0,this.menuAct(s);return}this.menu.close(),this.invalidate()}this.passThrough||this.canvas.focus({preventScroll:!0});const t=this.pick(e.clientX,e.clientY);if(!t){this.passThrough&&this.setFocus(null);return}this.passThrough&&(e.stopPropagation(),this.swallowClick=!0),this.controls&&(this.controls.enabled=!1),this.setFocus(t.panel.id),this.suppressClick=!1,t.edge?(this.startResize(t.panel,t.edge),this.setCursor(Mu[t.edge])):t.part==="bar"&&(t.control||t.action)?(this.pressedControl={panel:t.panel,control:t.control,action:t.action},this.setCursor("pointer")):t.part==="bar"?(this.startDrag(t.panel),this.setCursor("grabbing")):(this.pressed=t.panel,this.send(t.panel,"down",e))}onPointerMove(e){var s;if(this.resizing){this.resizeTo(e);return}if(this.dragging){this.dragTo(e);return}if(this.pressed){this.send(this.pressed,"drag",e);return}if(this.pressedControl)return;if(!this.accepts(e)){this.setHover(null,e),this.setHoverBar(null,null),this.setHoverGrip(null);return}if((s=this.menu)!=null&&s.isOpen){const a=this.pickMenu(e.clientX,e.clientY);if(this.menu.setHover(a),a){this.setHover(null,e),this.setHoverBar(null,null),this.setHoverGrip(null),this.setLens(null),this.setCursor("pointer");return}}this.touchPointer=e.pointerType==="touch";const t=this.pick(e.clientX,e.clientY);if(this.setLens(t&&t.part==="body"&&!t.edge?t:null),this.setHoverGrip(t!=null&&t.handle?t.panel:null),this.setHover(t&&t.part==="body"&&!t.edge?t.panel:null,e),this.setHoverBar(t&&t.part==="bar"?t.panel:null,(t==null?void 0:t.control)??null,(t==null?void 0:t.action)??null),!t){this.setCursor("");return}if(t.edge){this.setCursor(Mu[t.edge]);return}if(t.part==="bar"){this.setCursor(t.control||t.action?"pointer":"grab");return}const n=this.send(t.panel,"move",e);n&&this.setCursor(n)}setHoverBar(e,t,n=null){this.hoverBar&&this.hoverBar!==e&&this.hoverBar.setHoverControl(null,null),this.hoverBar=e,e==null||e.setHoverControl(t,n)}setHoverGrip(e){this.hoverGrip&&this.hoverGrip!==e&&this.hoverGrip.setHoverGrip(!1),this.hoverGrip=e,e==null||e.setHoverGrip(!0)}onPointerUp(e){var t,n,s,a;if(this.pressedControl=null,this.resizing){const r=this.resizing;if(this.resizing=null,r.moved){this.suppressClick=!0;const o=r.panel.group.position;(n=(t=this.o).onPanelResized)==null||n.call(t,r.panel.id,{w:r.panel.content.width,h:r.panel.content.height},{x:o.x,y:o.y,z:o.z})}this.setCursor("")}if(this.dragging){this.dragging.moved&&(this.suppressClick=!0);const r=this.dragging.panel;this.dragging=null,this.setCursor(""),(a=(s=this.o).onPanelMoved)==null||a.call(s,r.id,{x:r.group.position.x,y:r.group.position.y,z:r.group.position.z})}this.pressed&&(this.send(this.pressed,"up",e),this.pressed=null),this.controls&&(this.controls.enabled=!0)}onClick(e){var n,s,a,r,o,l;if(!this.accepts(e))return;if(this.passThrough&&this.swallowClick&&(this.swallowClick=!1,e.stopPropagation()),this.suppressClick){this.suppressClick=!1;return}const t=this.pick(e.clientX,e.clientY);t&&this.passThrough&&e.stopPropagation(),t&&t.part==="body"&&this.send(t.panel,"click",e),t&&t.part==="bar"&&(t.control?(s=(n=this.o).onPanelControl)==null||s.call(n,t.panel.id,t.control):t.action?(r=(a=this.o).onPanelAction)==null||r.call(a,t.panel.id,t.action):e.detail>=2&&((l=(o=this.o).onPanelActivate)==null||l.call(o,t.panel.id)))}onWheel(e){if(!this.accepts(e))return;const t=this.pick(e.clientX,e.clientY);!t||t.part!=="body"||(e.preventDefault(),e.stopImmediatePropagation(),this.send(t.panel,"wheel",e,{deltaX:e.deltaX,deltaY:e.deltaY}))}onKey(e){if(this.passThrough){const n=e.target;if(n&&(n.isContentEditable||/^(INPUT|TEXTAREA|SELECT)$/.test(n.tagName)))return}if(this.menu){if(e.key==="Escape"&&this.menu.isOpen){this.menu.close(),this.invalidate();return}if(e.metaKey&&e.shiftKey&&/^[=+\-_]$/.test(e.key)){const n=this.menu.panel??this.hovered;if(n){e.preventDefault(),this.stepBend(n,e.key==="="||e.key==="+"?ns:-ns);return}}}const t=this.focusedId?this.panels.get(this.focusedId):null;t!=null&&t.content.key&&(t.content.key(e),t.invalidate())}onContextMenu(e){if(!this.menu)return;if(!this.accepts(e)){this.menu.close(),this.invalidate();return}if(this.dragging||this.resizing)return;const t=this.pick(e.clientX,e.clientY);if(!t){this.openSceneMenu(e);return}e.preventDefault(),e.stopPropagation(),this.setFocus(t.panel.id);const n=t.panel.content.width,s=t.panel.content.height,a=t.part==="body"&&t.uv||t.uv?t.uv.x*n:0,r=t.part==="body"&&t.uv?(1-t.uv.y)*s:0;this.menu.open(t.panel,a,r,t.panel.display),this.invalidate()}openDisplayMenu(e,t=8,n=8){const s=this.panels.get(e);!this.menu||!s||(this.menu.open(s,t,n,s.display),this.invalidate())}setMenuColors(e){var t;(t=this.menu)==null||t.setColors(e),this.invalidate()}setBarColors(e){this.barColors={...this.barColors,...e};for(const t of this.panels.values())t.invalidateBar();this.invalidate()}setBarStyle(e){if(this.barStyle!==e){this.barStyle=e;for(const t of this.panels.values())t.invalidateBar();this.invalidate()}}closeDisplayMenu(){var e;(e=this.menu)!=null&&e.isOpen&&(this.menu.close(),this.invalidate())}get displayMenuPanel(){var e;return((e=this.menu)==null?void 0:e.panel)??null}pickMenu(e,t){var s;if(!((s=this.menu)!=null&&s.isOpen))return null;this.setRay(e,t);const n=this.ray.intersectObject(this.menu.mesh,!1)[0];return n!=null&&n.uv?this.menu.rowAtUV(n.uv.x,n.uv.y):null}clientPointForMenuRow(e){var r;if(!((r=this.menu)!=null&&r.isOpen))return null;const{x:t,y:n}=this.menu.rowCentre(e);this.menu.mesh.updateWorldMatrix(!0,!1);const s=this.menu.mesh.localToWorld(new L((t-gr.width/2)/this.pxPerUnit,(this.menu.height/2-n)/this.pxPerUnit,0)).project(this.camera),a=this.canvas.getBoundingClientRect();return{x:a.left+(s.x+1)/2*a.width,y:a.top+(1-s.y)/2*a.height}}openSceneMenu(e){const t=this.menu;if(typeof this.o.displayMenu=="object"&&this.o.displayMenu.scene===!1){t.isOpen&&(t.close(),this.invalidate());return}const n=[...this.panels.values()].filter(r=>r.visible);if(!n.length){t.isOpen&&(t.close(),this.invalidate());return}this.setRay(e.clientX,e.clientY);const s=n.reduce((r,o)=>r+o.group.position.z,0)/n.length,a=new L;if(!this.ray.ray.intersectPlane(new an(new L(0,0,1),-s),a)){t.isOpen&&(t.close(),this.invalidate());return}e.preventDefault(),e.stopPropagation(),this.setFocus(null),t.openAll(this.scene,a,this.allDisplay(),()=>this.invalidate()),this.invalidate()}allDisplay(){const e=[...this.panels.values()].filter(t=>t.visible);return{scanlines:e.every(t=>t.display.scanlines),glow:e.every(t=>t.display.glow),magnify:e.every(t=>t.display.magnify),curvature:Math.round(e.reduce((t,n)=>t+n.display.curvature,0)/Math.max(1,e.length))}}menuAct(e){var a,r,o,l;if(e==="cols-all"||e.startsWith("col:")){const c=(r=(a=this.menu)==null?void 0:a.panel)==null?void 0:r.content.columns;if(!c)return;e==="cols-all"?c.restoreAll():c.restore(e.slice(4)),this.menu.refreshColumns(),this.invalidate();return}if((o=this.menu)!=null&&o.all){const c=[...this.panels.values()].filter(h=>h.visible),u=this.allDisplay();for(const h of c)if(e==="curve-"||e==="curve+")this.stepBend(h,e==="curve+"?ns:-ns);else{const d=e;this.applyDisplay(h,{[d]:!u[d]})}this.menu.update(this.allDisplay());return}const t=(l=this.menu)==null?void 0:l.panel;if(!t)return;const n=t.display;if(e==="curve-"||e==="curve+"){this.stepBend(t,e==="curve+"?ns:-ns);return}const s=e;this.applyDisplay(t,{[s]:!n[s]})}stepBend(e,t){this.applyDisplay(e,{curvature:Math.max(Kv,Math.min(Zv,e.display.curvature+t))})}applyDisplay(e,t){var n,s,a;e.setDisplay(t),((n=this.menu)==null?void 0:n.panel)===e&&this.menu.update(e.display),(a=(s=this.o).onPanelDisplay)==null||a.call(s,e.id,e.display),this.invalidate()}setLens(e){const t=e&&e.uv&&e.panel.display.magnify?e.panel:null;this.lensPanel&&this.lensPanel!==t&&(this.lensPanel.content.surface.setLens(null),this.lensPanel.invalidate()),this.lensPanel=t,t&&e.uv&&(t.content.surface.setLens({x:e.uv.x,y:e.uv.y}),t.invalidate())}startResize(e,t){var p;(p=this.menu)==null||p.close(),e.group.updateWorldMatrix(!0,!0);const n=e.group.getWorldQuaternion(new xn),s=new L(1,0,0).applyQuaternion(n),a=new L(0,1,0).applyQuaternion(n),r=new L(0,0,1).applyQuaternion(n),o=this.pxPerUnit,l=e.body.localToWorld(new L(-e.content.width/o/2,e.content.height/o/2,0)),c=new an().setFromNormalAndCoplanarPoint(r,l),u=new L;let h=0,d=0;if(this.ray.ray.intersectPlane(c,u)){const g=u.sub(l);h=g.dot(s)*o,d=-g.dot(a)*o}this.resizing={panel:e,edge:t,tl:l,right:s,up:a,plane:c,w0:e.content.width,h0:e.content.height,u0:h,v0:d,moved:!1}}resizeTo(e){const t=this.resizing;this.setRay(e.clientX,e.clientY);const n=new L;if(!this.ray.ray.intersectPlane(t.plane,n))return;const s=this.pxPerUnit,a=n.sub(t.tl),r=a.dot(t.right)*s-t.u0,o=-a.dot(t.up)*s-t.v0,l=t.panel,c=v=>Math.round(Math.min(l.maxSize.w,Math.max(l.minSize.w,v))),u=v=>Math.round(Math.min(l.maxSize.h,Math.max(l.minSize.h,v))),h=t.edge.includes("w"),d=t.edge.includes("e"),p=t.edge.includes("n"),g=t.edge.includes("s"),y=h?c(t.w0-r):d?c(t.w0+r):t.w0,m=p?u(t.h0-o):g?u(t.h0+o):t.h0;if(y===l.content.width&&m===l.content.height)return;const f=h?t.w0-y:0,E=p?t.h0-m:0,S=t.tl.clone().addScaledVector(t.right,f/s).addScaledVector(t.up,-E/s);l.group.position.copy(S).addScaledVector(t.right,y/s/2).addScaledVector(t.up,-m/s/2),l.resize(y,m),t.moved=!0}startDrag(e){var r;(r=this.menu)==null||r.close(),e.group.updateWorldMatrix(!0,!0);const t=new L(0,0,1).applyQuaternion(e.group.quaternion),n=new an().setFromNormalAndCoplanarPoint(t,e.group.position),s=new L,a=new L;this.ray.ray.intersectPlane(n,s)&&a.copy(e.group.position).sub(s),this.dragging={panel:e,plane:n,offset:a,moved:!1}}dragTo(e){const t=this.dragging;this.setRay(e.clientX,e.clientY);const n=new L;this.ray.ray.intersectPlane(t.plane,n)&&(t.panel.group.position.copy(n.add(t.offset)),t.moved=!0,this.invalidate())}dispose(){var e,t,n;this.disposed=!0,(e=this.cancelFly)==null||e.call(this),cancelAnimationFrame(this.raf),this.resizeObserver.disconnect();for(const s of this.disposers)s();for(const s of[...this.panels.values()])this.removePanel(s.id);(t=this.menu)==null||t.dispose(),(n=this.controls)==null||n.dispose();try{this.renderer.forceContextLoss()}catch{}this.renderer.dispose(),this.canvas.remove()}}function Ru(i){return i/45*.55}const l_=500,xh=l_/2,nl=1.6,c_=`
  uniform vec2  uMouseUV;    // mouse position in UV space; (-999,-999) = lens off
  uniform float uLensR;      // lens radius in aspect-corrected units (0 = disabled)
  uniform float uLensZoom;   // lens magnification factor (~1.6)
  uniform vec3  uLensTint;   // ring tint (phosphor accent)
  uniform float uAspect;     // canvas W / H — needed to draw a circular lens
`,u_=`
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
`,h_=`
    // Lens ring — visually masks the magnification seam at the rim.
    if (uLensR > 0.0) {
      vec2  rd       = (vUv - uMouseUV) * vec2(uAspect, 1.0);
      float ringDist = abs(length(rd) - uLensR);
      float ring     = 1.0 - smoothstep(0.002, 0.012, ringDist);
      color.rgb     += uLensTint * ring * 0.32;
    }
`;function d_(){return{uMouseUV:{value:new ze(-999,-999)},uLensR:{value:0},uLensZoom:{value:nl},uLensTint:{value:new Ge(7268263)},uAspect:{value:1}}}const Vs={x:-999,y:-999};function f_(i,e,t,n,s){const a=e&&t.x!==-999;i.uniforms.uMouseUV.value.set(t.x,t.y),i.uniforms.uLensR.value=a&&s>0?xh/s:0,i.uniforms.uAspect.value=s>0?n/s:1}const p_=`
  varying vec2 vUv;
  void main() {
    vUv         = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`,m_=`
  varying vec2 vUv;
  void main() {
    vUv         = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,g_=`
  uniform sampler2D uTex;
  uniform float     uStrength;
  uniform float     uScanlines;
  uniform float     uVignette;
  ${c_}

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

  ${u_}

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
    ${h_}
    gl_FragColor = color;
  }
`;function y_(i,e,t){const n=i-.5,s=e-.5,a=Math.abs(t),r=(n*n+s*s)*a,o=(1+r)*r*Math.sign(t);let l=n+n*o,c=s+s*o;if(t<0){const u=.5*a,h=.5*(1+u)*u;l/=1-2*h,c/=1-2*h}return{x:.5+l,y:.5+c}}function v_(i,e,t,n,s,a){if(!n||t.x===Vs.x||a<=0)return{x:i,y:e};const r=s/a,o=xh/a,l=(i-t.x)*r,c=e-t.y,u=Math.hypot(l,c);if(u>=o)return{x:i,y:e};const h=u/o,d=Math.min(Math.max((h-.88)/(1-.88),0),1),p=d*d*(3-2*d),g=nl+(1-nl)*p;return{x:t.x+l/g/r,y:t.y+c/g}}class fa{constructor(e){Q(this,"canvas");Q(this,"material");Q(this,"mode");Q(this,"dpr",1);Q(this,"logicalW",0);Q(this,"logicalH",0);Q(this,"screenW",0);Q(this,"screenH",0);Q(this,"texture");Q(this,"painter");Q(this,"maxDpr");Q(this,"look",{curvature:0,scanlines:!0,vignette:!0,magnify:!1});Q(this,"mouse",{x:Vs.x,y:Vs.y});Q(this,"anisotropy",1);this.painter=e.paint,this.mode=e.mode??"screen",this.maxDpr=e.maxDpr??2,this.canvas=document.createElement("canvas"),this.texture=this.makeTexture(),this.material=new Hn({uniforms:{uTex:{value:this.texture},uStrength:{value:0},uScanlines:{value:1},uVignette:{value:1},...d_()},vertexShader:this.mode==="world"?m_:p_,fragmentShader:g_,transparent:!0,side:this.mode==="world"?_n:On})}setAnisotropy(e){this.anisotropy=Math.max(1,e),this.texture.anisotropy=this.anisotropy,this.texture.needsUpdate=!0}makeTexture(){const e=new ri(this.canvas);return e.magFilter=Zt,this.mode==="world"?(e.generateMipmaps=!0,e.minFilter=ni,e.anisotropy=this.anisotropy):e.minFilter=Zt,e}resize(e,t,n=window.devicePixelRatio||1){if(!e||!t)return!1;const s=Math.min(n,this.maxDpr),a=Math.round(e*s),r=Math.round(t*s);return this.canvas.width===a&&this.canvas.height===r&&this.dpr===s?!1:(this.dpr=s,this.logicalW=e,this.logicalH=t,this.canvas.width=a,this.canvas.height=r,this.texture.dispose(),this.texture=this.makeTexture(),this.material.uniforms.uTex.value=this.texture,!0)}setLook(e){this.look={...this.look,...e}}setScreenSize(e,t){this.screenW=e,this.screenH=t}setLens(e){this.mouse.x=e?e.x:Vs.x,this.mouse.y=e?e.y:Vs.y}syncUniforms(){const e=this.material.uniforms;e.uStrength.value=Ru(this.look.curvature),e.uScanlines.value=this.look.scanlines?1:0,e.uVignette.value=this.look.vignette?1:0,f_(this.material,this.look.magnify,this.mouse,this.screenW||this.logicalW||this.canvas.width,this.screenH||this.logicalH||this.canvas.height)}paint(e){this.canvas.width&&(this.painter(this.canvas,{dpr:this.dpr,glow:e}),this.texture.needsUpdate=!0)}paintOnly(e){this.canvas.width&&this.painter(this.canvas,{dpr:this.dpr,glow:e})}contentPoint(e,t){const n=v_(e,t,this.mouse,this.look.magnify,this.screenW||this.logicalW,this.screenH||this.logicalH),s=y_(n.x,n.y,Ru(this.look.curvature));return s.x<0||s.x>1||s.y<0||s.y>1?null:{x:s.x*this.logicalW,y:(1-s.y)*this.logicalH}}dispose(){this.texture.dispose(),this.material.dispose()}}/**
* @vue/shared v3.5.32
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/function __(i){const e=Object.create(null);for(const t of i.split(","))e[t]=1;return t=>t in e}const Cl={},lr=()=>{},Pl=Object.assign,b_=(i,e)=>{const t=i.indexOf(e);t>-1&&i.splice(t,1)},x_=Object.prototype.hasOwnProperty,il=(i,e)=>x_.call(i,e),wn=Array.isArray,js=i=>Er(i)==="[object Map]",w_=i=>Er(i)==="[object Set]",oi=i=>typeof i=="function",S_=i=>typeof i=="string",pa=i=>typeof i=="symbol",Oi=i=>i!==null&&typeof i=="object",M_=i=>(Oi(i)||oi(i))&&oi(i.then)&&oi(i.catch),E_=Object.prototype.toString,Er=i=>E_.call(i),T_=i=>Er(i).slice(8,-1),A_=i=>Er(i)==="[object Object]",Dl=i=>S_(i)&&i!=="NaN"&&i[0]!=="-"&&""+parseInt(i,10)===i,bn=(i,e)=>!Object.is(i,e);let ku;const Ll=()=>ku||(ku=typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:typeof global<"u"?global:{});/**
* @vue/reactivity v3.5.32
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/let Ot;class R_{constructor(e=!1){this.detached=e,this._active=!0,this._on=0,this.effects=[],this.cleanups=[],this._isPaused=!1,this.__v_skip=!0,this.parent=Ot,!e&&Ot&&(this.index=(Ot.scopes||(Ot.scopes=[])).push(this)-1)}get active(){return this._active}pause(){if(this._active){this._isPaused=!0;let e,t;if(this.scopes)for(e=0,t=this.scopes.length;e<t;e++)this.scopes[e].pause();for(e=0,t=this.effects.length;e<t;e++)this.effects[e].pause()}}resume(){if(this._active&&this._isPaused){this._isPaused=!1;let e,t;if(this.scopes)for(e=0,t=this.scopes.length;e<t;e++)this.scopes[e].resume();for(e=0,t=this.effects.length;e<t;e++)this.effects[e].resume()}}run(e){if(this._active){const t=Ot;try{return Ot=this,e()}finally{Ot=t}}}on(){++this._on===1&&(this.prevScope=Ot,Ot=this)}off(){this._on>0&&--this._on===0&&(Ot=this.prevScope,this.prevScope=void 0)}stop(e){if(this._active){this._active=!1;let t,n;for(t=0,n=this.effects.length;t<n;t++)this.effects[t].stop();for(this.effects.length=0,t=0,n=this.cleanups.length;t<n;t++)this.cleanups[t]();if(this.cleanups.length=0,this.scopes){for(t=0,n=this.scopes.length;t<n;t++)this.scopes[t].stop(!0);this.scopes.length=0}if(!this.detached&&this.parent&&!e){const s=this.parent.scopes.pop();s&&s!==this&&(this.parent.scopes[this.index]=s,s.index=this.index)}this.parent=void 0}}}function k_(i){return new R_(i)}function C_(){return Ot}let at;const lo=new WeakSet;class P_{constructor(e){this.fn=e,this.deps=void 0,this.depsTail=void 0,this.flags=5,this.next=void 0,this.cleanup=void 0,this.scheduler=void 0,Ot&&Ot.active&&Ot.effects.push(this)}pause(){this.flags|=64}resume(){this.flags&64&&(this.flags&=-65,lo.has(this)&&(lo.delete(this),this.trigger()))}notify(){this.flags&2&&!(this.flags&32)||this.flags&8||Sh(this)}run(){if(!(this.flags&1))return this.fn();this.flags|=2,Cu(this),Mh(this);const e=at,t=un;at=this,un=!0;try{return this.fn()}finally{Eh(this),at=e,un=t,this.flags&=-3}}stop(){if(this.flags&1){for(let e=this.deps;e;e=e.nextDep)Nl(e);this.deps=this.depsTail=void 0,Cu(this),this.onStop&&this.onStop(),this.flags&=-2}}trigger(){this.flags&64?lo.add(this):this.scheduler?this.scheduler():this.runIfDirty()}runIfDirty(){sl(this)&&this.run()}get dirty(){return sl(this)}}let wh=0,qs,Ys;function Sh(i,e=!1){if(i.flags|=8,e){i.next=Ys,Ys=i;return}i.next=qs,qs=i}function Ul(){wh++}function Il(){if(--wh>0)return;if(Ys){let e=Ys;for(Ys=void 0;e;){const t=e.next;e.next=void 0,e.flags&=-9,e=t}}let i;for(;qs;){let e=qs;for(qs=void 0;e;){const t=e.next;if(e.next=void 0,e.flags&=-9,e.flags&1)try{e.trigger()}catch(n){i||(i=n)}e=t}}if(i)throw i}function Mh(i){for(let e=i.deps;e;e=e.nextDep)e.version=-1,e.prevActiveLink=e.dep.activeLink,e.dep.activeLink=e}function Eh(i){let e,t=i.depsTail,n=t;for(;n;){const s=n.prevDep;n.version===-1?(n===t&&(t=s),Nl(n),D_(n)):e=n,n.dep.activeLink=n.prevActiveLink,n.prevActiveLink=void 0,n=s}i.deps=e,i.depsTail=t}function sl(i){for(let e=i.deps;e;e=e.nextDep)if(e.dep.version!==e.version||e.dep.computed&&(Th(e.dep.computed)||e.dep.version!==e.version))return!0;return!!i._dirty}function Th(i){if(i.flags&4&&!(i.flags&16)||(i.flags&=-17,i.globalVersion===ta)||(i.globalVersion=ta,!i.isSSR&&i.flags&128&&(!i.deps&&!i._dirty||!sl(i))))return;i.flags|=2;const e=i.dep,t=at,n=un;at=i,un=!0;try{Mh(i);const s=i.fn(i._value);(e.version===0||bn(s,i._value))&&(i.flags|=128,i._value=s,e.version++)}catch(s){throw e.version++,s}finally{at=t,un=n,Eh(i),i.flags&=-3}}function Nl(i,e=!1){const{dep:t,prevSub:n,nextSub:s}=i;if(n&&(n.nextSub=s,i.prevSub=void 0),s&&(s.prevSub=n,i.nextSub=void 0),t.subs===i&&(t.subs=n,!n&&t.computed)){t.computed.flags&=-5;for(let a=t.computed.deps;a;a=a.nextDep)Nl(a,!0)}!e&&!--t.sc&&t.map&&t.map.delete(t.key)}function D_(i){const{prevDep:e,nextDep:t}=i;e&&(e.nextDep=t,i.prevDep=void 0),t&&(t.prevDep=e,i.nextDep=void 0)}let un=!0;const Ah=[];function Fl(){Ah.push(un),un=!1}function Ol(){const i=Ah.pop();un=i===void 0?!0:i}function Cu(i){const{cleanup:e}=i;if(i.cleanup=void 0,e){const t=at;at=void 0;try{e()}finally{at=t}}}let ta=0;class L_{constructor(e,t){this.sub=e,this.dep=t,this.version=t.version,this.nextDep=this.prevDep=this.nextSub=this.prevSub=this.prevActiveLink=void 0}}class zl{constructor(e){this.computed=e,this.version=0,this.activeLink=void 0,this.subs=void 0,this.map=void 0,this.key=void 0,this.sc=0,this.__v_skip=!0}track(e){if(!at||!un||at===this.computed)return;let t=this.activeLink;if(t===void 0||t.sub!==at)t=this.activeLink=new L_(at,this),at.deps?(t.prevDep=at.depsTail,at.depsTail.nextDep=t,at.depsTail=t):at.deps=at.depsTail=t,Rh(t);else if(t.version===-1&&(t.version=this.version,t.nextDep)){const n=t.nextDep;n.prevDep=t.prevDep,t.prevDep&&(t.prevDep.nextDep=n),t.prevDep=at.depsTail,t.nextDep=void 0,at.depsTail.nextDep=t,at.depsTail=t,at.deps===t&&(at.deps=n)}return t}trigger(e){this.version++,ta++,this.notify(e)}notify(e){Ul();try{for(let t=this.subs;t;t=t.prevSub)t.sub.notify()&&t.sub.dep.notify()}finally{Il()}}}function Rh(i){if(i.dep.sc++,i.sub.flags&4){const e=i.dep.computed;if(e&&!i.dep.subs){e.flags|=20;for(let n=e.deps;n;n=n.nextDep)Rh(n)}const t=i.dep.subs;t!==i&&(i.prevSub=t,t&&(t.nextSub=i)),i.dep.subs=i}}const al=new WeakMap,Di=Symbol(""),rl=Symbol(""),na=Symbol("");function Bt(i,e,t){if(un&&at){let n=al.get(i);n||al.set(i,n=new Map);let s=n.get(t);s||(n.set(t,s=new zl),s.map=n,s.key=t),s.track()}}function ei(i,e,t,n,s,a){const r=al.get(i);if(!r){ta++;return}const o=l=>{l&&l.trigger()};if(Ul(),e==="clear")r.forEach(o);else{const l=wn(i),c=l&&Dl(t);if(l&&t==="length"){const u=Number(n);r.forEach((h,d)=>{(d==="length"||d===na||!pa(d)&&d>=u)&&o(h)})}else switch((t!==void 0||r.has(void 0))&&o(r.get(t)),c&&o(r.get(na)),e){case"add":l?c&&o(r.get("length")):(o(r.get(Di)),js(i)&&o(r.get(rl)));break;case"delete":l||(o(r.get(Di)),js(i)&&o(r.get(rl)));break;case"set":js(i)&&o(r.get(Di));break}}Il()}function ss(i){const e=nt(i);return e===i?e:(Bt(e,"iterate",na),hn(i)?e:e.map(Gn))}function Bl(i){return Bt(i=nt(i),"iterate",na),i}function vn(i,e){return ci(i)?ia($s(i)?Gn(e):e):Gn(e)}const U_={__proto__:null,[Symbol.iterator](){return co(this,Symbol.iterator,i=>vn(this,i))},concat(...i){return ss(this).concat(...i.map(e=>wn(e)?ss(e):e))},entries(){return co(this,"entries",i=>(i[1]=vn(this,i[1]),i))},every(i,e){return Cn(this,"every",i,e,void 0,arguments)},filter(i,e){return Cn(this,"filter",i,e,t=>t.map(n=>vn(this,n)),arguments)},find(i,e){return Cn(this,"find",i,e,t=>vn(this,t),arguments)},findIndex(i,e){return Cn(this,"findIndex",i,e,void 0,arguments)},findLast(i,e){return Cn(this,"findLast",i,e,t=>vn(this,t),arguments)},findLastIndex(i,e){return Cn(this,"findLastIndex",i,e,void 0,arguments)},forEach(i,e){return Cn(this,"forEach",i,e,void 0,arguments)},includes(...i){return uo(this,"includes",i)},indexOf(...i){return uo(this,"indexOf",i)},join(i){return ss(this).join(i)},lastIndexOf(...i){return uo(this,"lastIndexOf",i)},map(i,e){return Cn(this,"map",i,e,void 0,arguments)},pop(){return Bs(this,"pop")},push(...i){return Bs(this,"push",i)},reduce(i,...e){return Pu(this,"reduce",i,e)},reduceRight(i,...e){return Pu(this,"reduceRight",i,e)},shift(){return Bs(this,"shift")},some(i,e){return Cn(this,"some",i,e,void 0,arguments)},splice(...i){return Bs(this,"splice",i)},toReversed(){return ss(this).toReversed()},toSorted(i){return ss(this).toSorted(i)},toSpliced(...i){return ss(this).toSpliced(...i)},unshift(...i){return Bs(this,"unshift",i)},values(){return co(this,"values",i=>vn(this,i))}};function co(i,e,t){const n=Bl(i),s=n[e]();return n!==i&&!hn(i)&&(s._next=s.next,s.next=()=>{const a=s._next();return a.done||(a.value=t(a.value)),a}),s}const I_=Array.prototype;function Cn(i,e,t,n,s,a){const r=Bl(i),o=r!==i&&!hn(i),l=r[e];if(l!==I_[e]){const h=l.apply(i,a);return o?Gn(h):h}let c=t;r!==i&&(o?c=function(h,d){return t.call(this,vn(i,h),d,i)}:t.length>2&&(c=function(h,d){return t.call(this,h,d,i)}));const u=l.call(r,c,n);return o&&s?s(u):u}function Pu(i,e,t,n){const s=Bl(i),a=s!==i&&!hn(i);let r=t,o=!1;s!==i&&(a?(o=n.length===0,r=function(c,u,h){return o&&(o=!1,c=vn(i,c)),t.call(this,c,vn(i,u),h,i)}):t.length>3&&(r=function(c,u,h){return t.call(this,c,u,h,i)}));const l=s[e](r,...n);return o?vn(i,l):l}function uo(i,e,t){const n=nt(i);Bt(n,"iterate",na);const s=n[e](...t);return(s===-1||s===!1)&&Z_(t[0])?(t[0]=nt(t[0]),n[e](...t)):s}function Bs(i,e,t=[]){Fl(),Ul();const n=nt(i)[e].apply(i,t);return Il(),Ol(),n}const N_=__("__proto__,__v_isRef,__isVue"),kh=new Set(Object.getOwnPropertyNames(Symbol).filter(i=>i!=="arguments"&&i!=="caller").map(i=>Symbol[i]).filter(pa));function F_(i){pa(i)||(i=String(i));const e=nt(this);return Bt(e,"has",i),e.hasOwnProperty(i)}class Ch{constructor(e=!1,t=!1){this._isReadonly=e,this._isShallow=t}get(e,t,n){if(t==="__v_skip")return e.__v_skip;const s=this._isReadonly,a=this._isShallow;if(t==="__v_isReactive")return!s;if(t==="__v_isReadonly")return s;if(t==="__v_isShallow")return a;if(t==="__v_raw")return n===(s?a?q_:Uh:a?Lh:Dh).get(e)||Object.getPrototypeOf(e)===Object.getPrototypeOf(n)?e:void 0;const r=wn(e);if(!s){let l;if(r&&(l=U_[t]))return l;if(t==="hasOwnProperty")return F_}const o=Reflect.get(e,t,Fn(e)?e:n);if((pa(t)?kh.has(t):N_(t))||(s||Bt(e,"get",t),a))return o;if(Fn(o)){const l=r&&Dl(t)?o:o.value;return s&&Oi(l)?ll(l):l}return Oi(o)?s?ll(o):Ih(o):o}}class Ph extends Ch{constructor(e=!1){super(!1,e)}set(e,t,n,s){let a=e[t];const r=wn(e)&&Dl(t);if(!this._isShallow){const c=ci(a);if(!hn(n)&&!ci(n)&&(a=nt(a),n=nt(n)),!r&&Fn(a)&&!Fn(n))return c||(a.value=n),!0}const o=r?Number(t)<e.length:il(e,t),l=Reflect.set(e,t,n,Fn(e)?e:s);return e===nt(s)&&(o?bn(n,a)&&ei(e,"set",t,n):ei(e,"add",t,n)),l}deleteProperty(e,t){const n=il(e,t);e[t];const s=Reflect.deleteProperty(e,t);return s&&n&&ei(e,"delete",t,void 0),s}has(e,t){const n=Reflect.has(e,t);return(!pa(t)||!kh.has(t))&&Bt(e,"has",t),n}ownKeys(e){return Bt(e,"iterate",wn(e)?"length":Di),Reflect.ownKeys(e)}}class O_ extends Ch{constructor(e=!1){super(!0,e)}set(e,t){return!0}deleteProperty(e,t){return!0}}const z_=new Ph,B_=new O_,H_=new Ph(!0),ol=i=>i,Ka=i=>Reflect.getPrototypeOf(i);function G_(i,e,t){return function(...n){const s=this.__v_raw,a=nt(s),r=js(a),o=i==="entries"||i===Symbol.iterator&&r,l=i==="keys"&&r,c=s[i](...n),u=t?ol:e?ia:Gn;return!e&&Bt(a,"iterate",l?rl:Di),Pl(Object.create(c),{next(){const{value:h,done:d}=c.next();return d?{value:h,done:d}:{value:o?[u(h[0]),u(h[1])]:u(h),done:d}}})}}function Za(i){return function(...e){return i==="delete"?!1:i==="clear"?void 0:this}}function V_(i,e){const t={get(s){const a=this.__v_raw,r=nt(a),o=nt(s);i||(bn(s,o)&&Bt(r,"get",s),Bt(r,"get",o));const{has:l}=Ka(r),c=e?ol:i?ia:Gn;if(l.call(r,s))return c(a.get(s));if(l.call(r,o))return c(a.get(o));a!==r&&a.get(s)},get size(){const s=this.__v_raw;return!i&&Bt(nt(s),"iterate",Di),s.size},has(s){const a=this.__v_raw,r=nt(a),o=nt(s);return i||(bn(s,o)&&Bt(r,"has",s),Bt(r,"has",o)),s===o?a.has(s):a.has(s)||a.has(o)},forEach(s,a){const r=this,o=r.__v_raw,l=nt(o),c=e?ol:i?ia:Gn;return!i&&Bt(l,"iterate",Di),o.forEach((u,h)=>s.call(a,c(u),c(h),r))}};return Pl(t,i?{add:Za("add"),set:Za("set"),delete:Za("delete"),clear:Za("clear")}:{add(s){const a=nt(this),r=Ka(a),o=nt(s),l=!e&&!hn(s)&&!ci(s)?o:s;return r.has.call(a,l)||bn(s,l)&&r.has.call(a,s)||bn(o,l)&&r.has.call(a,o)||(a.add(l),ei(a,"add",l,l)),this},set(s,a){!e&&!hn(a)&&!ci(a)&&(a=nt(a));const r=nt(this),{has:o,get:l}=Ka(r);let c=o.call(r,s);c||(s=nt(s),c=o.call(r,s));const u=l.call(r,s);return r.set(s,a),c?bn(a,u)&&ei(r,"set",s,a):ei(r,"add",s,a),this},delete(s){const a=nt(this),{has:r,get:o}=Ka(a);let l=r.call(a,s);l||(s=nt(s),l=r.call(a,s)),o&&o.call(a,s);const c=a.delete(s);return l&&ei(a,"delete",s,void 0),c},clear(){const s=nt(this),a=s.size!==0,r=s.clear();return a&&ei(s,"clear",void 0,void 0),r}}),["keys","values","entries",Symbol.iterator].forEach(s=>{t[s]=G_(s,i,e)}),t}function Hl(i,e){const t=V_(i,e);return(n,s,a)=>s==="__v_isReactive"?!i:s==="__v_isReadonly"?i:s==="__v_raw"?n:Reflect.get(il(t,s)&&s in n?t:n,s,a)}const W_={get:Hl(!1,!1)},X_={get:Hl(!1,!0)},j_={get:Hl(!0,!1)},Dh=new WeakMap,Lh=new WeakMap,Uh=new WeakMap,q_=new WeakMap;function Y_(i){switch(i){case"Object":case"Array":return 1;case"Map":case"Set":case"WeakMap":case"WeakSet":return 2;default:return 0}}function $_(i){return i.__v_skip||!Object.isExtensible(i)?0:Y_(T_(i))}function Ih(i){return ci(i)?i:Gl(i,!1,z_,W_,Dh)}function K_(i){return Gl(i,!1,H_,X_,Lh)}function ll(i){return Gl(i,!0,B_,j_,Uh)}function Gl(i,e,t,n,s){if(!Oi(i)||i.__v_raw&&!(e&&i.__v_isReactive))return i;const a=$_(i);if(a===0)return i;const r=s.get(i);if(r)return r;const o=new Proxy(i,a===2?n:t);return s.set(i,o),o}function $s(i){return ci(i)?$s(i.__v_raw):!!(i&&i.__v_isReactive)}function ci(i){return!!(i&&i.__v_isReadonly)}function hn(i){return!!(i&&i.__v_isShallow)}function Z_(i){return i?!!i.__v_raw:!1}function nt(i){const e=i&&i.__v_raw;return e?nt(e):i}const Gn=i=>Oi(i)?Ih(i):i,ia=i=>Oi(i)?ll(i):i;function Fn(i){return i?i.__v_isRef===!0:!1}function pn(i){return J_(i,!1)}function J_(i,e){return Fn(i)?i:new Q_(i,e)}class Q_{constructor(e,t){this.dep=new zl,this.__v_isRef=!0,this.__v_isShallow=!1,this._rawValue=t?e:nt(e),this._value=t?e:Gn(e),this.__v_isShallow=t}get value(){return this.dep.track(),this._value}set value(e){const t=this._rawValue,n=this.__v_isShallow||hn(e)||ci(e);e=n?e:nt(e),bn(e,t)&&(this._rawValue=e,this._value=n?e:Gn(e),this.dep.trigger())}}class eb{constructor(e,t,n){this.fn=e,this.setter=t,this._value=void 0,this.dep=new zl(this),this.__v_isRef=!0,this.deps=void 0,this.depsTail=void 0,this.flags=16,this.globalVersion=ta-1,this.next=void 0,this.effect=this,this.__v_isReadonly=!t,this.isSSR=n}notify(){if(this.flags|=16,!(this.flags&8)&&at!==this)return Sh(this,!0),!0}get value(){const e=this.dep.track();return Th(this),e&&(e.version=this.dep.version),this._value}set value(e){this.setter&&this.setter(e)}}function tb(i,e,t=!1){let n,s;return oi(i)?n=i:(n=i.get,s=i.set),new eb(n,s,t)}const Ja={},yr=new WeakMap;let Si;function nb(i,e=!1,t=Si){if(t){let n=yr.get(t);n||yr.set(t,n=[]),n.push(i)}}function ib(i,e,t=Cl){const{immediate:n,deep:s,once:a,scheduler:r,augmentJob:o,call:l}=t,c=v=>s?v:hn(v)||s===!1||s===0?ti(v,1):ti(v);let u,h,d,p,g=!1,y=!1;if(Fn(i)?(h=()=>i.value,g=hn(i)):$s(i)?(h=()=>c(i),g=!0):wn(i)?(y=!0,g=i.some(v=>$s(v)||hn(v)),h=()=>i.map(v=>{if(Fn(v))return v.value;if($s(v))return c(v);if(oi(v))return l?l(v,2):v()})):oi(i)?e?h=l?()=>l(i,2):i:h=()=>{if(d){Fl();try{d()}finally{Ol()}}const v=Si;Si=u;try{return l?l(i,3,[p]):i(p)}finally{Si=v}}:h=lr,e&&s){const v=h,P=s===!0?1/0:s;h=()=>ti(v(),P)}const m=C_(),f=()=>{u.stop(),m&&m.active&&b_(m.effects,u)};if(a&&e){const v=e;e=(...P)=>{v(...P),f()}}let E=y?new Array(i.length).fill(Ja):Ja;const S=v=>{if(!(!(u.flags&1)||!u.dirty&&!v))if(e){const P=u.run();if(s||g||(y?P.some((A,T)=>bn(A,E[T])):bn(P,E))){d&&d();const A=Si;Si=u;try{const T=[P,E===Ja?void 0:y&&E[0]===Ja?[]:E,p];E=P,l?l(e,3,T):e(...T)}finally{Si=A}}}else u.run()};return o&&o(S),u=new P_(h),u.scheduler=r?()=>r(S,!1):S,p=v=>nb(v,!1,u),d=u.onStop=()=>{const v=yr.get(u);if(v){if(l)l(v,4);else for(const P of v)P();yr.delete(u)}},e?n?S(!0):E=u.run():r?r(S.bind(null,!0),!0):u.run(),f.pause=u.pause.bind(u),f.resume=u.resume.bind(u),f.stop=f,f}function ti(i,e=1/0,t){if(e<=0||!Oi(i)||i.__v_skip||(t=t||new Map,(t.get(i)||0)>=e))return i;if(t.set(i,e),e--,Fn(i))ti(i.value,e,t);else if(wn(i))for(let n=0;n<i.length;n++)ti(i[n],e,t);else if(w_(i)||js(i))i.forEach(n=>{ti(n,e,t)});else if(A_(i)){for(const n in i)ti(i[n],e,t);for(const n of Object.getOwnPropertySymbols(i))Object.prototype.propertyIsEnumerable.call(i,n)&&ti(i[n],e,t)}return i}/**
* @vue/runtime-core v3.5.32
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/function Vl(i,e,t,n){try{return n?i(...n):i()}catch(s){Fh(s,e,t)}}function Nh(i,e,t,n){if(oi(i)){const s=Vl(i,e,t,n);return s&&M_(s)&&s.catch(a=>{Fh(a,e,t)}),s}if(wn(i)){const s=[];for(let a=0;a<i.length;a++)s.push(Nh(i[a],e,t,n));return s}}function Fh(i,e,t,n=!0){const s=e?e.vnode:null,{errorHandler:a,throwUnhandledErrorInProduction:r}=e&&e.appContext.config||Cl;if(e){let o=e.parent;const l=e.proxy,c=`https://vuejs.org/error-reference/#runtime-${t}`;for(;o;){const u=o.ec;if(u){for(let h=0;h<u.length;h++)if(u[h](i,l,c)===!1)return}o=o.parent}if(a){Fl(),Vl(a,null,10,[i,l,c]),Ol();return}}sb(i,t,s,n,r)}function sb(i,e,t,n=!0,s=!1){if(s)throw i;console.error(i)}const $t=[];let Ln=-1;const vs=[];let Zn=null,ls=0;const Oh=Promise.resolve();let vr=null;function ab(i){const e=vr||Oh;return i?e.then(this?i.bind(this):i):e}function rb(i){let e=Ln+1,t=$t.length;for(;e<t;){const n=e+t>>>1,s=$t[n],a=sa(s);a<i||a===i&&s.flags&2?e=n+1:t=n}return e}function ob(i){if(!(i.flags&1)){const e=sa(i),t=$t[$t.length-1];!t||!(i.flags&2)&&e>=sa(t)?$t.push(i):$t.splice(rb(e),0,i),i.flags|=1,zh()}}function zh(){vr||(vr=Oh.then(Bh))}function lb(i){wn(i)?vs.push(...i):Zn&&i.id===-1?Zn.splice(ls+1,0,i):i.flags&1||(vs.push(i),i.flags|=1),zh()}function cb(i){if(vs.length){const e=[...new Set(vs)].sort((t,n)=>sa(t)-sa(n));if(vs.length=0,Zn){Zn.push(...e);return}for(Zn=e,ls=0;ls<Zn.length;ls++){const t=Zn[ls];t.flags&4&&(t.flags&=-2),t.flags&8||t(),t.flags&=-2}Zn=null,ls=0}}const sa=i=>i.id==null?i.flags&2?-1:1/0:i.id;function Bh(i){try{for(Ln=0;Ln<$t.length;Ln++){const e=$t[Ln];e&&!(e.flags&8)&&(e.flags&4&&(e.flags&=-2),Vl(e,e.i,e.i?15:14),e.flags&4||(e.flags&=-2))}}finally{for(;Ln<$t.length;Ln++){const e=$t[Ln];e&&(e.flags&=-2)}Ln=-1,$t.length=0,cb(),vr=null,($t.length||vs.length)&&Bh()}}let ub=null;function hb(i,e,t=!1){const n=vb();if(n||mb){let s=n?n.parent==null||n.ce?n.vnode.appContext&&n.vnode.appContext.provides:n.parent.provides:void 0;if(s&&i in s)return s[i];if(arguments.length>1)return t&&oi(e)?e.call(n&&n.proxy):e}}const db=Symbol.for("v-scx"),fb=()=>hb(db);function _i(i,e,t){return pb(i,e,t)}function pb(i,e,t=Cl){const{immediate:n,deep:s,flush:a,once:r}=t,o=Pl({},t),l=e&&n||!e&&a!=="post";let c;if(_r){if(a==="sync"){const p=fb();c=p.__watcherHandles||(p.__watcherHandles=[])}else if(!l){const p=()=>{};return p.stop=lr,p.resume=lr,p.pause=lr,p}}const u=Wl;o.call=(p,g,y)=>Nh(p,u,g,y);let h=!1;a==="post"?o.scheduler=p=>{gb(p,u&&u.suspense)}:a!=="sync"&&(h=!0,o.scheduler=(p,g)=>{g?p():ob(p)}),o.augmentJob=p=>{e&&(p.flags|=4),h&&(p.flags|=2,u&&(p.id=u.uid,p.i=u))};const d=ib(i,e,o);return _r&&(c?c.push(d):l&&d()),d}Ll().requestIdleCallback;Ll().cancelIdleCallback;let mb=null;const gb=yb;function yb(i,e){e&&e.pendingBranch?wn(i)?e.effects.push(...i):e.effects.push(i):lb(i)}let Wl=null;const vb=()=>Wl||ub;{const i=Ll(),e=(t,n)=>{let s;return(s=i[t])||(s=i[t]=[]),s.push(n),a=>{s.length>1?s.forEach(r=>r(a)):s[0](a)}};e("__VUE_INSTANCE_SETTERS__",t=>Wl=t),e("__VUE_SSR_SETTERS__",t=>_r=t)}let _r=!1;const as=(i,e)=>tb(i,e,_r),cl={none:{bg:"rgba(0,0,0,0)",text:"#f0f8ff",border:"#2a3a50",accent:"#60c0ff",rowAlt:"rgba(255,255,255,0.018)",levelInfo:"#e0eaf4",levelWarn:"#ffd890",levelError:"#ff9a9a",levelDebug:"#a0b8d0",levelSuccess:"#a0e8c0",timestamp:"#90b8d8"},paper:{bg:"rgba(0,0,0,0)",text:"#222222",border:"#dee2e6",accent:"#158cba",rowAlt:"rgba(0,0,0,0.020)",levelInfo:"#444444",levelWarn:"#a06000",levelError:"#c0392b",levelDebug:"#888888",levelSuccess:"#1a8038",timestamp:"#888888"},phosphor:{bg:"#060d06",text:"#80ff80",border:"#0a250a",accent:"#a0ffa0",rowAlt:"rgba(51,255,51,0.025)",levelInfo:"#80ff80",levelWarn:"#d0ff60",levelError:"#ff8080",levelDebug:"#5fcc5f",levelSuccess:"#80ffa0",timestamp:"#60dd60"},amber:{bg:"#0a0700",text:"#ffd060",border:"#2a1500",accent:"#ffe080",rowAlt:"rgba(255,176,0,0.025)",levelInfo:"#ffd060",levelWarn:"#ffe040",levelError:"#ff7030",levelDebug:"#cc9030",levelSuccess:"#ffe890",timestamp:"#ffe080"}};function _b(i,e){switch(e){case"warn":return i.levelWarn;case"error":return i.levelError;case"debug":return i.levelDebug;case"success":return i.levelSuccess;case"info":default:return i.levelInfo}}const bb=12,Mt=18,Ks=10,Li=6,Xl=`${bb}px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`;function xb(i,e,t){if(t<=0||!e)return[e];const n=[];for(const s of e.split(`
`)){if(!s){n.push("");continue}if(i.measureText(s).width<=t){n.push(s);continue}const a=s.split(/(\s+)/);let r="";for(const o of a){const l=r+o;if(i.measureText(l).width<=t)r=l;else if(r&&(n.push(r.replace(/\s+$/,"")),r=""),i.measureText(o).width>t){let c="";for(const u of o)i.measureText(c+u).width>t?(c&&n.push(c),c=u):c+=u;r=c}else r=o.replace(/^\s+/,"")}r&&n.push(r.replace(/\s+$/,""))}return n.length?n:[""]}function Hh(i){if(typeof i=="number"){const e=new Date(i),t=String(e.getHours()).padStart(2,"0"),n=String(e.getMinutes()).padStart(2,"0"),s=String(e.getSeconds()).padStart(2,"0");return`${t}:${n}:${s}`}return i}function wb(i,e){return Math.ceil(i.measureText(e).width)+12}function Sb(i){const{entries:e,ctx:t,textMaxWidth:n,showTimestamps:s,wordWrap:a}=i,r=i.formatTs??Hh;t.font=Xl;const o=[];for(let l=0;l<e.length;l++){const c=e[l],u=c.level??"info",h=s&&c.ts!=null?r(c.ts):"",d=a?xb(t,c.text,n):c.text.split(`
`);for(let p=0;p<d.length;p++)o.push({entryIdx:l,text:d[p],level:u,timestamp:p===0?h:"",isFirstFrag:p===0,widthPx:t.measureText(d[p]).width})}return o}function Mb(i,e){const t=i.getContext("2d");if(!t)return;const n=e.dpr??1,s=i.width/n,a=i.height/n,r=cl[e.theme]??cl.none;t.setTransform(1,0,0,1,0,0),t.clearRect(0,0,i.width,i.height),t.setTransform(n,0,0,n,0,0),t.fillStyle=r.bg,t.fillRect(0,0,s,a),t.save(),t.beginPath(),t.rect(0,0,s,a),t.clip(),t.font=Xl,t.textBaseline="middle";const o=e.visualLines,l=Ks-e.scrollX,c=(e.showTimestamps?Ks+e.timestampWidth:Ks)-e.scrollX,u=Math.max(0,Math.floor((e.scrollY-Li)/Mt)),h=Math.min(o.length,Math.ceil((e.scrollY+a-Li)/Mt)+1);for(let d=u;d<h;d++){const p=o[d],g=Li+d*Mt-e.scrollY+Mt/2;if(p.entryIdx%2===1&&p.isFirstFrag){t.fillStyle=r.rowAlt;let m=1;for(;d+m<h&&o[d+m].entryIdx===p.entryIdx;)m++;t.fillRect(0,g-Mt/2,s,Mt*m)}e.selectionStart>=0&&d>=e.selectionStart&&d<=e.selectionEnd&&(t.fillStyle=r.selection??"rgba(110, 231, 167, 0.16)",t.fillRect(0,g-Mt/2,s,Mt)),d===e.hoveredLine&&(t.fillStyle="rgba(255,255,255,0.045)",t.fillRect(0,g-Mt/2,s,Mt)),e.showTimestamps&&p.timestamp&&(t.fillStyle=r.timestamp,t.textAlign="left",e.glow&&(t.shadowBlur=6,t.shadowColor=r.timestamp),t.fillText(p.timestamp,l,g),t.shadowBlur=0);const y=_b(r,p.level);t.fillStyle=y,t.textAlign="left",e.glow?(t.shadowColor=y,t.shadowBlur=14,t.fillText(p.text,c,g),t.shadowBlur=7,t.fillText(p.text,c,g),t.shadowBlur=3,t.fillText(p.text,c,g),t.shadowBlur=0):t.fillText(p.text,c,g)}t.restore()}function Du(i,e,t){if(i<0)return-1;const n=Math.floor((i+e-Li)/Mt);return n<0||n>=t?-1:n}function Eb(i){return Li*2+i*Mt}function Tb(i){const e=k_();return e.run(()=>{const t=()=>{var Z;return((Z=i.showTimestamps)==null?void 0:Z.call(i))??!0},n=()=>{var Z;return((Z=i.wordWrap)==null?void 0:Z.call(i))??!0},s=pn(0),a=pn(0),r=pn(0),o=pn(0),l=pn(-1),c=pn(!0),u=pn(-1),h=pn(-1),d=document.createElement("canvas"),p=as(()=>{var Me;const Z=i.entries()??[],re=((Me=i.maxLines)==null?void 0:Me.call(i))??0;return re>0&&Z.length>re?Z.slice(Z.length-re):Z}),g=as(()=>{var Me;if(!t())return"";const Z=((Me=i.formatTs)==null?void 0:Me.call(i))??Hh;let re="00:00:00";for(const C of p.value){if(C.ts==null)continue;const lt=Z(C.ts);lt.length>re.length&&(re=lt)}return re}),y=pn(0),m=pn([]);function f(){var Me;const Z=d.getContext("2d");if(!Z)return;Z.font=Xl;const re=t()?wb(Z,g.value):0;y.value=re,m.value=Sb({entries:p.value,ctx:Z,textMaxWidth:Math.max(1,s.value-Ks*2-re),showTimestamps:t(),formatTs:(Me=i.formatTs)==null?void 0:Me.call(i),wordWrap:n()})}const E=as(()=>Eb(m.value.length)),S=as(()=>Math.max(0,E.value-a.value)),v=as(()=>{let Z=0;for(const re of m.value)re.widthPx>Z&&(Z=re.widthPx);return Ks*2+y.value+Z}),P=as(()=>Math.max(0,v.value-s.value));_i(S,()=>{c.value?r.value=S.value:r.value=Math.min(r.value,S.value)}),_i(P,()=>{o.value=Math.min(o.value,P.value)}),_i([p,s,t,n,g],()=>{f(),ab(()=>i.host.redraw())},{deep:!1}),_i(r,()=>i.host.redraw()),_i(o,()=>i.host.redraw()),_i(l,()=>i.host.redraw()),_i([u,h],()=>i.host.redraw());function A(Z,re){s.value=Z,a.value=re,f(),c.value&&(r.value=Math.max(0,E.value-a.value))}function T(Z){r.value=Math.max(0,Math.min(S.value,Z)),c.value=r.value>=S.value-4}function k(Z){o.value=Math.max(0,Math.min(P.value,Z))}function w(Z,re,Me){Me?k(o.value+re):Math.abs(Z)>Math.abs(re)?k(o.value+Z):T(r.value+re)}function x(){c.value=!0,r.value=S.value}function R(Z){T(Li+Z*Mt)}let G=!1,F=!1,j=0,$=0,X=0,K=0;function B(Z,re){G=!0,F=!1,j=Z,$=re,X=o.value,K=r.value}function ae(Z,re){if(!G)return!1;const Me=j-Z,C=$-re;return(Math.abs(Me)>4||Math.abs(C)>4)&&(F=!0),k(X+Me),T(K+C),!0}function de(){G&&(G=!1,F&&(F=!1))}const we=()=>G;function Be(Z){l.value=Z<0?-1:Du(Z,r.value,m.value.length)}function Je(){l.value=-1}function V(Z,re){if(F){F=!1;return}const Me=Z<0?-1:Du(Z,r.value,m.value.length);if(Me<0){u.value=-1,h.value=-1;return}re&&u.value>=0||(u.value=Me),h.value=Me}function ee(Z,re){const Me=m.value.length;if(Me===0)return;const C=h.value<0?0:h.value,lt=Math.max(0,Math.min(Me-1,C+Z));h.value=lt,(!re||u.value<0)&&(u.value=lt),l.value=lt;const Pe=Li+lt*Mt,De=Pe+Mt;Pe<r.value?T(Pe):De>r.value+a.value&&T(De-a.value)}function ge(){const Z=Math.min(u.value,h.value),re=Math.max(u.value,h.value);if(Z<0)return"";const Me=m.value,C=new Set,lt=[];for(let Pe=Z;Pe<=re&&Pe<Me.length;Pe++){const De=Me[Pe];if(C.has(De.entryIdx))continue;C.add(De.entryIdx);let Se="";for(let $e=0;$e<Me.length;$e++)Me[$e].entryIdx===De.entryIdx&&(Se+=(Se&&!Me[$e].isFirstFrag?" ":"")+Me[$e].text);lt.push(De.timestamp?`${De.timestamp}  ${Se}`:Se)}return lt.join(`
`)}async function se(){const Z=ge();if(Z)try{await navigator.clipboard.writeText(Z)}catch{const re=document.createElement("textarea");re.value=Z,re.style.position="fixed",re.style.opacity="0",document.body.appendChild(re),re.select();try{document.execCommand("copy")}catch{}document.body.removeChild(re)}}function Te(Z){if((Z.metaKey||Z.ctrlKey)&&(Z.key==="c"||Z.key==="C")){u.value>=0&&(Z.preventDefault(),se());return}if((Z.metaKey||Z.ctrlKey)&&(Z.key==="a"||Z.key==="A")){Z.preventDefault(),u.value=0,h.value=m.value.length-1;return}switch(Z.key){case"ArrowDown":Z.preventDefault(),ee(1,Z.shiftKey);break;case"ArrowUp":Z.preventDefault(),ee(-1,Z.shiftKey);break;case"ArrowRight":Z.preventDefault(),k(o.value+Mt*2);break;case"ArrowLeft":Z.preventDefault(),k(o.value-Mt*2);break;case"PageDown":Z.preventDefault(),T(r.value+a.value);break;case"PageUp":Z.preventDefault(),T(r.value-a.value);break;case"Home":Z.preventDefault(),T(0),k(0);break;case"End":Z.preventDefault(),T(S.value);break;case"Escape":u.value=-1,h.value=-1;break}}function ke(Z,{dpr:re,glow:Me}){Mb(Z,{visualLines:m.value,scrollY:r.value,scrollX:o.value,theme:i.theme(),glow:Me,showTimestamps:t(),timestampWidth:y.value,hoveredLine:l.value,selectionStart:Math.min(u.value,h.value),selectionEnd:Math.max(u.value,h.value),dpr:re})}function He(){e.stop()}return{canvasW:s,canvasH:a,scrollY:r,scrollX:o,hoveredLine:l,stuckToBottom:c,selectionAnchor:u,selectionActive:h,visualLines:m,tsWidth:y,contentH:E,maxScrollY:S,maxScrollX:P,setViewport:A,setScroll:T,setScrollX:k,wheel:w,scrollToBottom:x,scrollToLine:R,panStart:B,panMove:ae,panEnd:de,panning:we,hover:Be,leave:Je,click:V,keyDown:Te,moveSelection:ee,selectionAsText:ge,copySelection:se,paint:ke,dispose:He}})}function Tr(i,e,t,n={}){return{surface:i,width:e,height:t,...n}}function Ab(i){let e=()=>{};const t=K_({entries:i.entries,theme:i.theme??"phosphor",showTimestamps:i.showTimestamps,formatTs:i.formatTs,wordWrap:i.wordWrap,maxLines:i.maxLines}),n=Tb({entries:()=>t.entries,theme:()=>t.theme??"phosphor",showTimestamps:()=>t.showTimestamps??!0,formatTs:()=>t.formatTs,wordWrap:()=>t.wordWrap??!0,maxLines:()=>t.maxLines??0,host:{redraw:()=>e()}});n.setViewport(i.width,i.height),n.scrollToBottom();const s=new fa({mode:"world",paint:(c,u)=>n.paint(c,u)});let a={x:0,y:0},r=!1;const o=c=>{switch(c.kind){case"move":return n.hover(c.x<0?-1:c.y),null;case"leave":return n.leave(),null;case"down":return a={x:c.clientX,y:c.clientY},r=!1,n.panStart(c.clientX*c.hitScale,c.clientY*c.hitScale),null;case"drag":return Math.hypot(c.clientX-a.x,c.clientY-a.y)>4&&(r=!0),n.panMove(c.clientX*c.hitScale,c.clientY*c.hitScale),null;case"up":return n.panEnd(),null;case"click":return r||n.click(c.x<0?-1:c.y,c.shiftKey),r=!1,null;case"wheel":return n.wheel(c.deltaX,c.deltaY,c.shiftKey),null}},l={model:n,surface:s,width:i.width,height:i.height,attach:c=>{e=c},pointer:o,key:c=>n.keyDown(c),update(c){Object.assign(t,c),e()},resize(c,u){l.width=c,l.height=u,n.setViewport(c,u),e()},dispose:()=>{n.dispose(),s.dispose()}};return l}const Rb="aalii abaca aback abacs abaff abaft abase abash abask abate abave abaze abbas abbey abbot abdal abdat abeam abear abeds abele abets abeys abhor abide abidi abilo abirs abkar abler ables ablow ablys abmho abnet abode abody abohm aboil aboma aboon abord abort about above aboxs abret abrim abrin absit abuna abura abuse abuts abuzz abwab abysm abyss acana acapu acara acari acate accas accoy acedy acerb achar acher aches achor achys acids acier acker ackey acles aclys acmes acmic acnes acock acoin acold acoma acone acorn acors acred acres acrid acron acryl actas actin acton actor actus acute acyls adads adage adapt adati adats adawe adawn adaws adays addas addax added adder addle adead adeem adeep adept adets adfix adieu adion adits adjag adlay adlet adman admin admis admit admix adnex adobe adopt adore adorn adown adoxy adoze adpao adrip adrop adrue adrys adult adunc adusk adust adyta adzer adzes aegis aeons aeric aerie aeros aerys aevia aface afara afars afear affas affix affys afire aflat aflow afoam afoot afore afoul afret after again agals agama agami agamy agape agars agasp agate agaty agaze ageds agees agens agent agers agger aggry aggur aghas agile aging agios agist agita aglas aglet agley aglow agnel agnus agoge agogs agoho agone agons agony agora agrah agral agree agres agria agrin agrom agsam aguas agues aguey agush agust ahead aheap ahems aheys ahind ahint ahong ahoys ahsan ahull ahums ahunt ahura ahush ahwal aider aides aiels ailes aillt aimer ainoi aints aions airan airer aires airts airys aisle aitch aiwan aizle ajaja ajari ajars ajava ajhar ajogs akala akasa akebi akees akeki akeys akias akins aknee akovs akpek akras akule akund alack alada alala alamo aland alani alans alarm alars alary alate alban albas albee albes album albus alcos alder aldim aldol aleak alecs alees alefs aleft alems alens aleph alert alfas alfet algae algal algas algic algid algin algor algum alias alibi alien alifs align alike alima alins alish aliso alisp alist alite alits alive alkyd alkyl alkys allan allay aller alley allot allow alloy allyl allys almas almes almon almud almug alods alody aloed aloes aloft alogy aloid aloin aloma alone along aloof alops alose aloud alowe alows alpha alsos altar alter altho altin altos altun alula alums alure aluta alvar alvus alway amaas amaga amahs amain amala amang amani amapa amars amass amaze amban ambar ambas ambay amber ambit amble ambon ambos ambry ameed ameen amelu amend amene amens ament amhar amice amics amide amido amids amils amine amini amino amins amirs amiss amity amlas amlis amman ammas ammer ammos ammus amnia amnic amoke amoks amole among amors amort amour amove amper ample amply ampul ampyx amras amsel amuck amula amuse amuze amvis amylo amyls anabo anals anama anams anana anans anays anbas ancon andas anear anele anend anent anews angel anger angle angor angos angry angst anigh anile anils anima anime animi anion anise anjan ankee anker ankhs ankle ankus annal annas annat annet annex annoy annul anoas anode anoil anole anoli anomy anons ansar ansas ansus antal antas antes antic antis antra antre antus anury anvil aorta apace apaid apars apart apeak apers apert apery apexs aphid apian apiin apiis aping apios apish apism apnea apods apoop aport apout appay appet apple apply apron apses apsis aptly aquas aquos araba araca arado arads arain arake arara arars arati arbas arbor arcas arche archs archy ardeb ardor ardri ardus aread areal arear areas areds areek areel arena arend areng arent arete argal argel argil argol argon argos argot argue arhar arhat arias arids ariel arils ariot arise arist arite arjun arles armed armer armet armil armor armys arnas arnee arnis arnut aroar arock aroid aroma aroon arose arows arpen arrah arras arrau array arrie arris arrow arses arsis arsle arson arsyl artal artar artel artha artys aruis aruke arupa arusa arval arvel aryls arzan arzun asaks asale asana ascan ascii ascis ascon ascot ascry ascus asdic asems ashen ashes ashet ashur ashys aside askar asker askew askip askos aslop asoak asoka asoks asops asors aspen asper aspic assai assay asses asset assis astas astay aster astir astor asway aswim asyla ataps atavi ataxy atefs atelo athar atilt atips atlas atlee atles atman atmas atmid atmos atoke atoll atoms atomy atone atony atops atopy atour atria atrip atrys attar attas atter attic attid atule atune atwin atwos atypy aubes aucas audio audit augen auger auges aughs aught augur aulae aulas aulds aulic auloi aulos aulus aumil aunes aunts aurae aural aurar auras auric aurin aurir aurum auryl ausus autem autes autos auxin avahi avail avals avast avens avera avers avert avian avick avids avine aviso avoid avows awabi awaft awags await awake awald awalt awane award aware awash awats awave aways awber aweek aweel awees awest aweto awful awfus awhet awhir awide awing awink awins awiwi awned awner awnys awoke awork awrys axals axeds axial axile axils axine axiom axion axite axled axles axman axoid axons ayahs ayelp ayins aylet ayllu ayond ayont ayous azide azine azoch azofy azoic azole azons azote azoth azoxs azoxy azure azury azyme baals baars babai babas babby babes baboo babul babus babys bacao bacca bache bachs backs bacon badan bades badge badly baffs baffy bafta bafts bagas bagel baggy bagos bagre bahan bahar bahay bahoe bahoo bahos bahts bahur bahut bails bains baioc bairn baith baits baize bajan bajra bajri bakal bakas baked baken baker bakes bakie bakli bakus balai balao balas balds baldy balei baler bales balis balks balky balli balls bally balms balmy baloo balow balsa balus balut balza banak banal banat banca banco bancs banda bande bandi bando bands bandy banes banga bange bangs banig banis banjo banks banky banns bants banty banya barad baras barbe barbs bardo bards bardy barer bares barff barge bargh baria baric barid barie baris barit barks barky barms barmy barns barny baroi baron barra barry barse barth barus barye basal based bases bashs basic basil basin basis basks bason basos basso basta baste basto basts batad batch batea bated batel bater bates bathe baths batik baton batta batts batty batzs bauch bauds bauls bauno bauns bauta bavin bawds bawls bawns bayal bayas bayed bayok bayou bazes bazoo beach beads beady beaks beaky beala beals beams beamy beano beans beant beany beard bearm bears beast beata beath beats beaus beaut beaux bebar bebat bebay bebed bebog bebop becap becks becry becut bedad beday bedel beden bedew bedim bedin bedip bedog bedot bedub bedur bedye beech beefs beefy beeks beens beers beery beest beeth beets beety beeve befan befit befog befop begad begar begat begay begem beget begin begob begos begum begun begut behap behen behns beice beige being beira beisa bejan bejel bejig bekah bekko belah belam belar belas belay belch belds belee belga belie belle bells belly below belts belve belys bemad beman bemar bemas bemat bemix bemud benab benas bench benda bends bendy benes benet bengs benis benjs benjy benne benns benny benos bensh bents benty benzo beode bepat bepaw bepen bepun berat beray beres beret bergs bergy berms berne berri berry berth beryl besan besas besee beset besin besit besom besot bespy besra bests betag betas betel beths betis betso betty bevel bever bevue bevys bewet bewig bezel bezzi bezzo bhalu bhang bhara bhats bhava bhoys bhuts biabo bibbs bibis bices bichy bicks bidar biddy bider bides bidet bidri bield biens biers bifer biffs bifid bigas biggs bigha bight bigot bijas bijou bikes bikhs bilbo bilby bilch biles bilge bilgy bilic bilio bilks billa bills billy bilos bilsh binal binds bines binge bingo bings bingy binhs binks binna binos bints biods biome bions biose biota biped bipod birch birds birdy biris birks birle birls birma birns birny birrs birse birsy birth bison bisti bitch biter bites bitis bitos bitts bitty biune biwas bixin bizet bizzs blabs black blade blads blady blaes blaff blahs blain blair blake blame blanc bland blank blans blare blart blase blash blast blate blats blaws blays blaze blazy bleak blear bleat blebs bleck bleds bleed blees blend blent bleos bless blest blets blibe blick blimp blimy blind blink blips bliss blite blitz blizz bloat blobs block blocs bloke blood bloom bloop blore blots blout blown blows blowy blubs bluer blues bluet bluey bluff blunk blunt blups blurb blurs blurt blush blype board boars boast boats bobac bobas bobby bobos bocal bocca bocce boces bocks bocoy boden boder bodes bodge bodhi bodle bodys bogan bogas bogey boggy bogie bogle bogos bogue bogum bogus bogys bohea bohor bohos boids boils boily boist bojos bokes bokom bolar bolas boldo bolds boled boles bolis bolks bolls bolly bolos bolti bolts bolus bomas bombo bombs bonce bonds boned boner bones bongo bongs bonks bonny bonus bonys bonze boobs booby boods boody boofs books booky bools booly booms boomy boonk boons boors boort boose boost boosy booth boots booty booze boozy borak boral boras borax bords bored boree borer bores borgh borgs borhs boric borne borns boron boros borts borty bortz boryl bosch boser boses boshs bosks bosky bosns bosom bossy bosun botas botch botes boths bothy botts bouds bouge bough bouks boule bound bouns bourd bourg bourn bouse bousy bouto bouts bouws bovid bowed bowel bower bowet bowie bowks bowla bowls bowly boxen boxer boxty boxys boyar boyer boyla bozal bozas bozos bozze brabs braca brace brach brack bract brads braes brags braid brail brain brake braky brand brank brans brant brash brass brats brave bravo brawl brawn braws braxy brays braza braze bread break bream breba breck brede bredi breds breed breek brees breis breme brent breth brets brett breva breve brews breys briar bribe brick bride brief brier brigs brill brims brine bring brink brins briny brisk briss brith brits brizz broad brobs broch brock brods brogs broil broke broll broma brome bronc bronk brood brook brool broom broon broos brose brosy broth brots brown brows brugh bruin bruit bruke brume brunt brush brute bruts bruzz buals buaze bubal bubas bubby bubos bucca buchu bucko bucks bucky budas buddy budge buffs buffy bufos bugan buggy bugle bugre buhls buhrs build built buist bukhs bulak bulbs bulby bulge bulgy bulks bulky bulla bulls bully bulse bults bumbo bumps bumpy bunas bunce bunch bunds bundy bungo bungs bungy bunko bunks bunny bunts bunty bunya buoys buran burao burds burel bures buret burgh burgs burin buris burka burke burls burly burns burnt burny buros burps burro burrs burry bursa burse burst burts burys busby bushi bushs bushy busks busky bussu busts busys butch butic butte butts butty butyl butyr buxom buyer buzzs buzzy byees bygos bylaw byons byous byres bysen byths byway caama caams cabal caban cabas cabby cabda caber cabin cabio cable cabob cabot cacam cacao cache cacks cacti cacur caddy cader cades cadet cadew cadge cadgy cadis cados cadre cadua cadus caeca caffa cafhs cafiz caged cager cages cagey caggy cagit cahiz cahot cahow caids cains caird cairn cajun caker cakes cakey cakys calfs calid calix calks calli callo calls calms calmy calor calps calve calxs calyx caman cambs camel cameo cames campo camps camus canal canch cands candy canel caner canes canid canks canna canny canoe canon canso canto cants canty canun canys caoba capax caped capel caper capes caphs capon capot cappy capsa carat carbo cardo cards cared carer cares caret carga cargo carid carks carls caroa carob carol carom carps carrs carry carse carte carts carty carua carve caryl casal casco cased caser cases casha cashs casks casse caste casts catan catch cater cates catty cauch cauda cauks cauld cauls cauma caums caupo caups cause cavae caval cavas cavel caves cavie cavil cavus cavys cawks cawky caxon cazas cease cebid cebil cebur cedar ceder cedes cedre cedry ceibo ceile ceils cella cello cells celts cense cento cents ceorl cepas cepes cequi ceral ceras cerci cered cerer ceres ceria ceric cerin cerns ceros certy ceryl cests cetic cetin cetis cetyl chaas chabs chack chads chafe chaff chaft chain chair chais chaja chaka chalk chals champ chams chang chank chant chaos chape chaps chapt chard chare chark charm charr chars chart chary chase chasm chati chats chauk chaus chawk chawl chaws chaya chays cheap cheat check cheek cheep cheer chees cheet chefs cheir cheke cheki chela chelp chena cheng chert chess chest cheth cheve chevy chews chewy chias chick chico chics chide chids chief chien chihs child chile chili chill chils chime china chine ching chink chino chins chint chips chirk chirm chiro chirp chirr chits chive chlor chobs choca chock choel choga choil choir choke choky chola chold choli chols chomp choop chopa chops chord chore chort chose chott choup chous chowk chows choya chria chubs chuck chufa chuff chugs chump chums chunk chuns churl churm churn churr chute chuts chyak chyle chyme cibol cicad cicer cider cigar cigua cilia cimex cinch cinct cinel cines cions cipos circa cirri cisco cises cista cists citee citer cites citua citys cives civet civic civil civvy clack clads clags claim clamb clame clamp clams clang clank clans claps clapt clark claro clart clary clash clasp class clats claut clava clave clavy clawk claws clays clead cleam clean clear cleat cleck cleds cleek clees clefs cleft clegs clems cleps clerk cleve clews click cliff clift clima climb clime cline cling clink clint clips clipt clite clits clive cloak cloam clock clods cloff clogs cloit clomb clone cloof cloop cloot clops close closh clote cloth clots cloud clour clout clove clown clows cloys clubs cluck clues cluff clump clung clunk clyer clype cnida coach coact coaid coaks coals coaly coapt coarb coast coati coats coaxs coaxy cobby cobia coble cobra cocas cocci cocco cocks cocky cocoa cocos codas coder codes codex codol codon codos coeds coffs cofts cogon cogue cohol cohos coifs coign coils coins coiny coirs coker cokes cokys colas colds coles colic colin colis colks colls colly colon color colps colts colys colza comal comas combs comby comer comes comet comfy comic comma compo conal conch conds coned coner cones conga conic conin conks conky conns conte conto conus conys cooba cooee cooer coofs cooja cooks cooky cools cooly coomb cooms coomy coons coony coops coost coots copal copas copei copen coper copes copis coppy copra coprs copse copsy copus copys coque corah coral coram coras cords cordy cored corer cores corfs corge corgi corke corks corky corms corns cornu corny coroa corol corps corse corta coryl cosec coset coshs cosse costa costs cosys cotch cotes cothe coths cothy cotos cotta cotte cotty couac couch coude coues cough could couls couma count coupe coups courb court couth coved cover coves covet covey covid covin cowal cower cowle cowls cowys coxal coxas coxys coyan coyly coyol coyos coypu cozen cozes cozys crabs crack craft crags crain crake cramp crams crane crank crans crape craps crapy crare crash crass crate crave cravo crawl crawm craws craze crazy creak cream creas creat creed creek creel creem creen creep crees crena crepe crept crepy cress crest creta crews cribo cribs crick crics cried crier criey crigs crile crime crimp crine crink crins crisp criss crith croak croci crock crocs croft crome crone cronk crony crood crook crool croon crops crore crosa cross croup crout crowd crowl crown crows croys croze cruce cruck crude cruel cruet crumb crump crums crunk crunt cruor cruse crush crust cruth cruxs crypt ctene cubby cubeb cuber cubes cubic cubis cubit cucks cuddy cueca cuffs cuffy cuirs cukes culet culla culls cully culms culmy culpa cults cumal cumay cumbu cumic cumin cumol cumps cumyl cunye cupay cupel cuppy curbs curby curch curds curdy curer cures curie curin curio curls curly curns currs curry curse curst curts curua curve curvy cusec cushs cushy cusie cusks cusps cusso cutch cutes cutie cutin cutis cutty cutup cuvys cuyas cyans cyath cycad cycle cykes cylix cymar cymas cymba cymes cynic cypre cyrus cysts cyton czars dabba dabbs dabby daces dadap dadas daddy dades dados daers daffs daffy dafts dagga daggy daily dains daira dairi dairy daisy daiva daker dakir dalar daler dales dalis dalks dalle dally dalts daman damas dames damie damme damns damps dampy dance danda dands dandy dangs danio danks danli danta darac daraf darat darby darer dares dargs daric daris darks darky darns daroo darrs darst darts dashs dashy dasis dasnt dassy datas datch dated dater dates datil datum daube daubs dauby dauds daunt dauts dauws daven daver davit davys dawdy dawns dawny dawut dayal dazed dazes dazys deads deafs deair deals dealt deans dears deary deash death deave debar debby deben debit debts debus debut decad decal decan decap decay decil decke decks decoy decry decus decyl dedos deeds deedy deems deeps deers defat defer defog defts defys degas degum degus deice deify deign deink deism deist deity dekko dekle delay deles delfs delft dells delta delve demal demes demis demit demob demon demos demys denat denda denes denim dense dents denty denys deota depas depoh depot depth derah derat deray derby deres deric derma derms derns derry desex desis desks desma dessa desyl detar detax deter detin detur deuce deuls devas devil devow dewan dewax dewer dewys dhabb dhais dhaks dhans dhava dhaws dheri dhobi dhole dhoni dhoon dhoti dhoul dhows dhyal diact dials diamb dians diary dicer dices dichs dicks dicky dicot dicta diddy didie didle didna didnt didst didym diebs diems diene diers diets dight digit dikas diker dikes dildo dilli dills dilly dilos dimer dimes dimit dimly dimps dinar dined diner dines dinge dingo dings dingy dinic dinks dinky dints dinus diode diols diose diota dioxy dirds dires dirge dirks dirls dirts dirty discs dishs disks disme disna dital ditas ditch diter dites ditto ditty divan divas divel diver dives divot divus divvy dixie dixit dixys dizen dizzy djave doabs doats dobby dobes dobla dobra dobys docks dodds doddy dodge dodgy dodos doers doest doffs dogal doges doggo doggy dogie dogly dogma dogys doigt doily doina doing doits dokes dolas doles dolia dolis dolls dolly dolor dolts domal domba domer domes domic domns dompt domys donax donee dones doney donga dongs donna donor donts donum doobs dooja dooks dooli dools dooly dooms doons doors dopas doper dopes dopey dorab dorad doree doria dorje dorms dormy dorns dorps dorts dorty dorys dosas doser doses dosis dotal doted doter dotes dotty dotys douar doubt douce doucs dough doums doups dours douse douts dover doves dowds dowdy dowed dowel dower dowfs dowie dowls downs downy dowps dowry dowse doxas doxys dozed dozen dozer dozes dozys drabs draff draft drago drags drail drain drake drama dramm drams drang drank drant drape drate drats drawk drawl drawn draws drays dread dream drear dreep drees dregs dreng dress drest drews drias dribs dried drier drift drill drink drinn drips drisk drive drogh droit droll drome drona drone drony drool droop drops dropt dross droud drouk drove drovy drown drows drubs drugs druid drums drung drunk drupe druse drusy druxy dryad dryas dryly dryth duads duali duals dubba dubbs dubby ducal ducat duces duchy ducks ducts dudes duels duers duets duffs dugal duhat duims duits dujan dukes dukhn duler dulia dulls dully dulse dults dulys dumas dumba dumbs dummy dumps dumpy dunal dunce dunch dunes dungs dungy dunks dunne dunny dunst dunts dunys duole duper dupes dupla duple duppy dural duras durax dures durns duros durra durry durst duryl dushs dusio dusks dusky dusts dusty dutch dutra dutys duvet dwale dwalm dwang dwarf dwell dwelt dwine dyads dyces dyers dying dyker dykes dynes eachs eager eagle eagre eared earls early earns earth easel easer eases easts easys eaten eater eaved eaver eaves eboes ebons ebony ecads echea eches echos ecize eclat ecoid ecole ecrus ectad ectal edder eddos eddys edeas edema edged edger edges edgys edict edify edits educe educt eeler eelys eerie egads egest egger eggys egmas egols egret eheus eider eight eigne eimer eject ejoos ekaha ekers eking ekkas elain eland elate elbow elder eldin elect elegy elemi elfic elfin elide elite elles elmys elods eloge elope elops elses elsin elude elute elvan elver elves elvet embar embay embed ember embog embow embox embus emcee emeer emend emery emirs emits emmas emmer emmet emote empts empty emyds enact enage enams enapt enarm enate encup ended ender endew endow endue enema enemy engem enhat eniac enjoy ennui enoil enols enorm enows enray enrib enrol enrut enses ensky ensue entad ental enter entia entry enure envoy envys enzym eoans eosin epact epees ephah ephas ephod ephor epics epoch epode epopt epulo equal equid equip erade erals erase erbia erect erept ergal ergon ergot erias erics erika erizo ernes erode erose error erths eruca erucs eruct erupt escas esere eshin esker esnes espys essay essed ester estoc estop estre estus etchs ethal ethel ether ethic ethid ethos ethyl etnas ettle etuas etude etuis etyms euges eupad eusol evade evase evens event evers evert every evict evils evoes evoke ewder ewers ewery ewrys exact exalt exams excel exdie exeat exert exile exist exite exits exlex exode exody exons expel exter extol extra exude exult eyahs eyeds eyens eyers eyeys eying eynes eyots eyoty eyras eyres eyrie eyrir ezbas fabes fable faced facer faces facet facia facks facts facty facys faddy faded faden fader fades fadge fadys faery faffs faffy fager fages fagot faham fails fains faint fairm fairs fairy faith faker fakes fakir fakys falls fally false falxs fames fanal fanam fanas fancy fands fangs fangy fanon fants faons farad farce farcy farde fardh fardo fared farer fares farls farms farmy faros farse fashs fasts fatal fated fates fatil fatly fatty fatwa faugh fauld fault fauns fause faust fauve favns favor favus fawns fawny fazes feaks feals fears feast feats featy feaze fecal feces fecks feeds feedy feels feere feers feeze feifs feign feils feint feist felid fells felly felon felts felty femes femic femur fence fends fendy fenks fenny fents feods feoff feral feria ferie ferks ferly ferme ferns ferny ferri ferry ferus fests fetal fetch fetid fetor fetus feuar feuds feued fever fezzy fiard fiars fiats fiber fibry fices fiche fichu ficos fides fidge field fiend fient fiery fifer fifes fifie fifos fifth fifty figgy fight fikes fikie filao filar filch filer files filet fills filly films filmy filos filth final finch finds fined finer fines finis finks finny fiord fique firca fired firer fires firks firms firns firry first firth fiscs fises fishs fishy fists fisty fitch fitly fitty fiver fives fixed fixer fizzs fizzy fjeld flack flaff flags flail flair flake flaks flaky flamb flame flams flamy flane flank flans flaps flare flary flash flask flats flavo flawn flaws flawy flaxs flaxy flays fleam fleas fleay fleck fleds fleer flees fleet flesh flets flews flexs fleys flick flier flimp fling flint flipe flips flirt flisk flite flits flixs float flobs flock flocs floes floey flogs flong flood floor flops flora flory flosh floss flota flots flour flout flown flows flubs flued fluer flues fluey fluff fluid fluke fluky flume flump flung flunk fluor flurn flurr flush flusk flute fluty fluxs flyer flype foals foaly foams foamy focal focis focus fodda foder fodge foehn fogey foggy fogle fogon fogos fogou fogus fogys fohat foils foist folds foldy foles folia folie folio folks folky folly fomes fonds fondu fonly fonos fonts foods foody fools foots footy foppy foras foray forbs forby force fordo fords fordy forel fores forge forgo forks forky forme forms formy forte forth forts forty forum foshs fosie fossa fosse fotch fotui fouds fouls found founs fount fours foute fouth fovea fowks fowls foxer foxys foyer fozys frabs frack fraes fraid fraik frail frame franc frank fraps frase frass frats fraud frawn frayn frays fraze freak fream freck freed freer frees freet freir freit fremd fresh frets frett friar fribs fried frier frigs frike frill frims frisk frist frith frits fritt frize frizs frizz frock froes frogs froms frond front froom frore frory frosh frost froth frots frowl frown frows frowy froze fruit frump frush fryer fubby fubsy fucis fucus fuder fudge fudgy fuels fuffs fuffy fugal fuggy fugle fugue fugus fujis fulks fulls fully fulth fulwa fumer fumes fumet fumys fundi funds fungi fungo funis funks funky funny funts fural furan furca furil furls furor furry furyl furys furze furzy fuscs fused fusee fuses fusht fusil fussy fusts fusty futes futwa fuyes fuzes fuzzs fuzzy fykes fyrds gabby gabis gable gabys gaddi gades gadge gadid gaens gaets gaffe gaffs gagee gager gages gagor gaily gaine gains gairs gaits gaize galah galas galea galee gales galet galey galis galla galls gally galop galps galts gamba gambs gamed games gamic gamin gamma gammy gamps gamut gamys ganam ganch ganef ganes ganga gange gangs ganja gansy ganta gants ganza gaols gapas gaper gapes gapos gappy gapys garad garas garbs garce gardy gareh gares garle garns garoo garse garth garum gashs gashy gasps gaspy gassy gasts gatas gatch gated gater gates gator gaubs gauby gauds gaudy gauge gault gaums gaumy gauns gaunt gaups gaurs gauss gauts gauze gauzy gavel gaves gawby gawks gawky gawms gawns gayal gazed gazee gazel gazer gazes gazis gazon gazys geals geans gears gease geats gebur gecko gecks geeks geese geest geets geggs geins geira gelds gelid gells gelly gelts gemel gemma gemmy gemot gemul genal genas genep genes genet genic genie genii genin genip genom genos genre genro gents genty genua genus genys geode geoid geoty gerah gerbe gerbs gerim gerip germs germy gesso geste gests getah getas getup geums geyan ghats ghazi ghees ghoom ghost ghoul giant gibby gibel giber gibes gibus giddy gieds giens gifts gigot gilds gilia gilim gills gilly gilos gilpy gilse gilts gimel gimps gings ginks ginny gipon girba girds girls girly girns girny giros girrs girse girsh girth girts gishs gisla gists giths given giver gives givey gizzs glace glack glade glads glady glaga glaik glair glaky glams gland glans glare glars glary glass glaum glaur glaze glazy gleam glean gleba glebe glede gledy gleed gleek glees gleet glegs glens glent glial glias glibs glide gliff glime glink glint glisk gloam gloat globe globy gloea glome gloms gloom glops glore glors glory gloss glost glout glove glows gloys gloze glubs gluck glued gluer glues gluey glugs gluma glume glump glums gluts glyph gnarl gnars gnash gnats gnawn gnaws gnome goads goafs goals goats goaty goave goban gobbe gobby gobis gobos gobys godes godet godly goels goers goety goffs gogga gogos going golas golds goldy golee golem golfs golis golly goloe golpe gomer gonad gonal goner gones gongs gonia gonid gonne gonys goods goody goofs goofy gooks gools gooma goons goose goosy goral goran goras gorbs gorce gorer gores gorge goric gorra gorry gorse gorsy gorys goshs gossy gotch gotes gotra gouge goumi goups gourd gouts gouty goves gowan gowfs gowks gowls gowns goyim goyin goyle grabs grace grade grads graff graft grail grain graip grama grame gramp grams grand grane grank grano grant grape graph grapy grasp grass grate grats grave gravy grays graze great grebe grece greed green grees greet grege grego grein grews greys grice gride grids grief griff grift grigs grike grill grime grimp grims grimy grind grins gripe grips gripy grist grith grits groan groat groff grogs groin groom groop groot grope gross grosz grots grouf group grout grove grovy growl grown grows grubs gruel grues gruff grume grump grums gruns grunt grush gruss gryde guaba guaco guaka guama guana guano guans guaos guara guard guars guasa guava guaza gubbo gucki gudes gudge gudok guess guest gufas guffs guffy gugal gugus guhrs guiba guibs guide guige guijo guild guile guilt guily guise gulae gular gulas gulch gules gulfs gulfy gulix gulls gully gulps gulpy gumbo gumby gumly gumma gummy gumps gunas gundi gundy gunge gunjs gunks gunls gunne gunny guppy gurge gurks gurls gurly gurrs gurry gurts gurus gushs gushy gusla gusle gusto gusts gusty gutta gutte gutti gutts gutty guyer guzes gwags gweed gwely gwine gyles gymel gynes gynic gypes gypsy gyral gyres gyric gyris gyron gyros gyrus gytes gyves haabs haafs habit habus hache hacks hacky haddo hades hadji hadjs haecs haems haets haffs hafiz hafts haggy hagia hagis haiks hails haily haine hains haire hairs hairy hajes hajib hakam hakes hakim hakos hakus halal halas halch haler hales halfs halls halma halos halse halts halve hamal hamel hames hamis hammy hamsa hamus hamza hance hanch hands handy hange hanif hanks hanky hanna hansa hanse hants haole haoma haori haply happy hapus harbi hards hardy harem hares harka harks harls harms harns harps harrs harry harsh harts hasan hashs hashy hasks hasky hasps hasta haste hasty hatch hated hater hates hathi haths hatts hatty haugh hauld haulm hauls haunt hause havel haven haver haves havoc hawer hawks hawky hawms hawok hawse hayas hayey hayzs hazel hazen hazer hazes hazle hazys heads heady heafs heald heals heaps heapy hears heart heath heats heave heavy hechs hecks hecte heder hedge hedgy heeds heedy heels heers heeze heezy hefts hefty heiau heigh heiis heirs heles helio helix hello hells helly helms heloe helps helve hemad hemal hemen hemes hemic hemin hemls hemol hemps hempy henad hence hends henna henny henry hents hepar herbs herby herds herem heres herls herma herne herns heron heros herse hertz hests heuau heugh hevis hewel hewer hewns hewts hexad hexas hexer hexis hexyl hiant hiate hicks hided hider hides hield highs hight hiker hikes hilch hills hilly hilsa hilts hilum hilus himps hinau hinch hinds hinge hings hinny hints hiper hipes hippo hippy hired hirer hires hiros hirse hishs hisns hists hitch hithe hiver hives hizzs hoard hoars hoary hoast hoaxs hobby hobos hocco hocks hocky hocus hoddy hoers hogan hogas hoggy hoick hoins hoise hoist hoits hojus hokey hokum holds holer holes holey holia holla hollo holls holly holms holts holys homer homes homey homos homys honda hondo hones honey hongs honks honor hooch hoods hooey hoofs hoofy hooks hooky hooly hoons hoops hoose hoosh hoots hoove hoped hoper hopes hopis hoppy horal horas horde horme horns horny horse horst horsy horys hosed hosel hoses hosts hotch hotel hotis hotly hough hound houri hours house housy hovel hoven hover hoves howdy howel howes howff howks howls howso hoyle huaca huaco hubba hubbs hubby hucho hucks hueds huers huffs huffy huges huias hukes hulas hulks hulky hulls hulus human humbo humet humic humid humin humor humph humps humpy humus hunch hundi hungs hunhs hunks hunky hunts huras hurds hures hurls hurly huron hurrs hurry hurst hurts hurty huses husho hushs husks husky husos hussy hutch hutia huzza huzzs hydro hyena hying hykes hyleg hyles hylic hymen hymns hynde hynes hyoid hyper hypha hypho hypos hyrax hyson iambi iambs ibexs ibids ibota icaco iceds ichor ichos ichus icica icily icing icons ictic ictus idant iddat ideal ideas idgah idics idiom idiot idite idled idler idles idlys idola idols idose idryl idyls iffys igloo ihram iiwis ijmas ikats ikeys ikona ikras ileac ileon ileum ileus ilexs iliac ilial ilias iliau ilima ilium ilkas illth illys ilots image imago imams imban imbat imbed imber imbes imbue imide imine imino immew immis immit immix impar impel impen impis imply impot impys imshi inaja inane inapt inarm inbes inbys inchs incog incur incus incut indan indes index indic indri indue indyl indys inept inerm inert infer infit infix infra ingle ingot inial inion inken inker inket inkle inkys inlaw inlay inlet inlys inner innet inoma inone inorb input inros inrub inrun insea insee inset inter intil intos intue inula inure inurn inwit iodic iodol iodos ionic iotas ipids ipils irade irate irene irian irids iroko iroks irone irons irony isbas islay isles islet islot ismal ismys issei issue istle itchs itchy itcze items itemy iters ither itmos ivied ivins ivory izard izars izles izote iztle jabia jabot jabul jacal jacko jacks jacus jaded jades jadys jagat jager jaggy jagir jagla jagua jails jakes jakos jalap jaman jamas jambo jambs jamis jammy janes janks janns jantu janua jaobs japan japer japes jaras jargs jarls jarra jarry jasey jatha jatis jatos jauks jauns jaunt jaups javer jawab jawed jawys jazzs jazzy jeans jeels jeeps jeers jeery jeffs jehup jehus jelab jells jelly jemmy jenna jenny jerez jerib jerks jerky jerls jerms jerry jerts jests jetes jetty jewel jheel jhool jhows jibby jibes jibis jiboa jiffs jiffy jiggy jihad jilts jimmy jimps jinas jingo jings jinja jinks jinni jinns jinny jinxs jiqui jirga jitis jitro jivas jives jixie jobos jochs jocko jocks jocum jocus jodel joeys joins joint joist joked joker jokes jokul jokys jolls jolly jolts jolty joola jooms joree jorum joshi joshs josie jotas jotty jough jougs jouks joule jours joust jowar jowel jower jowls jowly jowpy jubas jubbe jubes jucks judex judge judos jufti jugal juger jugum juice juicy jujus jukes julep julid julio jumba jumbo jumby jumma jumps jumpy junes junks junta junto junts jupes jupon jural jurat jurel jures juror jurys justo justs jutes jutka jutty juvia jynxs kabel kados kafir kafiz kafta kagos kagus kahar kahas kahau kahus kaids kaiks kails kaiwi kakar kakas kakis kakke kalas kales kalis kalon kalos kamao kamas kames kamik kanae kanap kanas kanat kande kaneh kanga kangs kapai kapas kapok kappa kappe kapps kapur kaput karbi karch karma karos karou karri karst kasas kashi kasms kassu katar katha kaths katun kauri kavas kayak kayos kazis kazoo keach keawe kebab kecks kecky kedge keech keeks keels keena keens keeps keest keets keeve kefir keita kelds keleh kelek kelep keles kelks kella kells kelly kelps kelpy kelts kelty kembs kemps kempt kempy kenaf kench kends kenno kenos kents kepis kepts kerat kerel kerfs kerns kerry ketal ketas ketch keten ketol ketos kette ketty ketyl keups kevel kexys keyed khadi khair khaja khaki khans khars khass khats khets khirs khoja khoka khots khula khvat kiack kiaki kiang kibei kibes kibys kicks kiddy kiels kiers kieye kikar kikes kikis kikus kilah kilan kileh kiley kilim kills killy kilns kilos kilps kilts kinah kinas kinch kinds kings kinks kinky kinos kioea kiosk kipes kippy kiris kirks kirns kirve kishs kishy kisra kissy kists kiswa kitab kitar kites kithe kiths kitty kivas kiver kivus kiwis kiyas kiyis klams klips kloms klops klosh kmets knabs knack knags knape knaps knark knars knave knead kneed kneel knees knell knelt knets knews knezi knezs kniaz knick knife knits knobs knock knoll knops knosp knots knout knowe known knows knubs knurl knurs knuts knyaz koaes koala koali koban kobis kobus kodak kodas kodro koels koffs kofts kohls kohua koila koils koine kokam kokan kokil kokio kokos kokra kokum kokus kolas kolea kolos kombu konak konas kongu kooka kophs kopis koppa koras korec kores korin koris kosin kotal kotos kouza kovil koyan kozos kraal kraft krait krals krama krans kraut kreis krems kreng krina krome krona krone kroon krosa kuans kubas kubba kudos kudus kudzu kueis kugel kuges kukri kukui kukus kulah kulak kulas kulms kumbi kunai kungs kunks kurus kusam kusas kusha kusti kusum kvass kvint kwans kyack kyahs kyars kyats kyles kylix kytes laang labba label labia labis labor labra lacca laced lacer laces lacet lache lacis lacks lacto lacys laden lader lades ladle ladys laeti laets lagan lagen lager lagna laich laics laids laigh laine lains laird lairs lairy laity laker lakes lakie lakys lalls lalos lamas lamba lambs lamby lamel lames lamia lamin lammy lamps lanas lanaz lance lands lanes laney langi lanks lanky lants lanum lanxs lapel lapon lapse lapsi larch lards lardy large largo larid larin laris larks larky larry larva larve lasas laser lashs lasks lasso lasts lasty latah latas latch lated laten later lates latex lathe laths lathy latro latus lauan lauds laugh lauia laund launs laura laurs lavas laver laves lavic lawks lawns lawny lawzy laxly layer layne lazar lazes lazys leach leads leady leafs leafy leaks leaky leals leams leans leant leaps leapt learn lears lease leash least leath leats leave leavy leban lechs lecks leden ledes ledge ledgy ledol leech leeds leeks leeky leeps leers leery leets lefts legal leger leges leggy legit legoa legua lehrs lehua lekha leman lemel lemma lemon lemur lenad lench lends lenes lenis lenos lenth lento lents lepas leper lepra lerot lerps lesiy lessn lests letch letes letup leuch leuco leuds leuks leuma levee level lever levin levir levos levys lewds lewis lewth lexia liana liang liard liars libel liber libra licca lices lichi lichs licit licks lidos lieds liefs liege liens liers liesh lieue lieus lieve lifer lifes lifey lifos lifts ligas light ligne liins lijas liked liken liker likes likin lilac liles lills lilts lilys liman limbo limbs limby limen limer limes limey limit limma limmu limns limos limps limpy limsy limus limys linas linch lindo linea lined linen liner lines linga linge lingo lings lingy linha linie linin linja linje links linky linns linon linos lints linty linys lions lipas lipin lippy liras lires lishs lisks lisle lisps lists litas litch liter lites lithe lithi litho liths lithy litra litus litzs lived liven liver lives livid livor livre liwan llama llano llyns loach loads loafs loams loamy loans loath loave lobal lobar lobby lobed lobes lobos local locas lochs lochy locis locks locky locos locum locus lodes lodge loess lofts lofty loges logia logic logie login logoi logos logys lohan loins loirs lokao lokas lokes loket lolls lolly lomas lones longa longe longs looby loods loofs looks looms loons loony loops loopy loose loots loper lopes loppy loral loran loras lords lordy lored lores loric loris lorns loros lorry lorum lorys losel loser loses loshs losts lotas lotes lotic lotto lotus louch louds louey lough louks loulu loupe loups lours louse lousy louts louty loved lover loves lowan lowas lower lowly lowns lowth lowys loxia loxic loyal lubes lubra luces lucet lucid lucks lucky lucre lucys ludos luffs luger luges lukes lulab lulls lulus lumen lummy lumps lumpy lunar lunas lunch lunes lunge lungi lungs lungy lunns lunts lupes lupis lupus lural luras lurch lured lurer lures lurgs lurid lurks lurky lurry lushs lushy lusks lusky lusts lusty luteo luter lutes luxes luxus lyams lyard lycid lyery lying lymph lynch lynxs lyras lyres lyric lyses lysin lysis lyssa lytic lytta maams mabis macan macao macaw macco macer maces machi macks macle macos macro madam mades madid madly mados mafic mafoo magas mages magic magis magma magot mahar mahas mahoe mahua maids maidy maiid mails maims mains maint maire maize major majos maker makes makis makos makuk malar malas malax maleo males malic malik malis malls malms malmy malos malts malty mamba mambo mamma mammy mamos manal manas mands maned manei manes maney manga mange mangi mango mangs mangy mania manic manid manis maniu manks manly manna manny manoc manor manos manse manso manta manto mants manul manus manys mapau maple mapos mappy maqui marae maral march marco marcs mardy mares marge maria marid maris marka marks marli marls marly marms marok maros marry marsh marts marus marys masas masha mashs mashy masks mason massa masse massy masts masty masus matai matax match mated mater mates matey maths matin matka matra matsu matta matte matti matys matzo mauds maugh mauls maund mauns mauve mauxs mavis mawks mawky mawps maxim mayas maybe maynt mayor mazas mazed mazer mazes mazic mazut mazys mbori meads meaks meals mealy means meant mease meats meaty mecon medal media medic medio meece meeds meeks meese meets meile meins meios meith melam melas melch melds melee meles melic mells meloe melon melos melts memos mends mengs mensa mense mensk menus menys merch mercy merel meres merge mergh meril merit merks merle merls merop meros merry merse mesad mesal mesas mesem meses meshs meshy mesic mesne meson mesos messe messy metad metal metas metel meter metes metic metis metra metze meuse meute mewer mewls mezzo mians miaow miasm miaul micas mices miche micht micks micos micro middy mides midge midgy midst miens miffs miffy might mijls mikes mikie milas milch milds miler miles milha milks milky milla mille mills milos milpa milts milty mimas mimeo mimer mimes mimic mimly mimps minar minas mince minds miner mines minge mings mingy minim minks minny minor minos minot mints minty minus minxs minys miqra mirds mires mirid mirks miros mirth mirys mirza misdo miser mises misgo misky missy mists misty miter mites mitis mitra mitre mitts mitty mitys mixed mixen mixer mixys mizzy mneme moans moats mobby mobed moble mocha mocks modal model modes moffs moggy mogos mohar mohas mohel mohos mohrs mohur moils moios moire moise moist moits moity mojos mokes mokis mokos mokum mokys molal molar molas molds moldy moler moles molka molle molls molly molpe molts molys momes momme mommy momos monad monal monas monel moner mones money mongs monks monny monos monte month mooch moods moody mools moons moony moops moorn moors moory moosa moose moost mooth moots moper mopes mophs mopla moppy mopsy mopus moral moras morat moray morel mores morga morgs moric morin mormo morne morns moroc moron moros morph morse morth morts mosey mossy moste mosts moted motel moter motes motet motey moths mothy motif motor motte motto motts mouds moudy mould moule mouls mouly mound mount moups mourn mouse mousy mouth mouts moved mover moves movie mowch mower mowha mowie mowns mowra mowse mowth mowts moxas moyen moyle moyos mpret muang muchs mucic mucid mucin mucks mucky mucor mucro mucus mudar mudde mudds muddy mudee mudir mudra muffs muffy mufti mufty mugas muggs muggy muids muirs muist mukti mulch mulct mules muley mulga mulks mulla mulls mulse mults mummy mumps munch munds munga munge mungo mungs mungy munjs munts mural muras mures murex murga murid murks murky murly murra murre murva murza musal musar mused muser muses musha mushs mushy music musie musks musky mussy musts musty mutas mutch muted mutes muths mutic mutts muzzs muzzy myall myals mynas myoid myoma myope myops myopy myron myrrh mysel mysid mysts myths myxas myxos naams nabak nabks nabla nable nabob naces nachs nacre nacry nadir naels nagas naggy naght nagor naiad naids naifs naigs naiks nails naily nains naios nairy naish naive naked naker nakes nakoo nakos namaz namda named namer names nanas nancy nandi nandu nanes nanga nanny nants napal napas napes napoo nappe nappy napus nards nares naric narks narky narra narrs narys nasab nasal nasch nashs nasis nasts nasty nasus natal natch nates nathe natrs natty naumk naunt nauts naval navar navel naves navet navew navvy navys nawab nawts nazes nazim nazir neals neaps nears neath neats nebby nebel necks neddy needs needy neeld neele neems neeps neers neese neets neeze neffy neger negro negus neifs neigh neist nemas nenta neons neoza neper nerve nervy neses neshs nests nesty neter netes neths netis netop netty neuma neume nevel never neves nevos nevoy nevus newel newly newsy newts nexal nexts nexum nexus ngaio ngais ngapi niata nibby nices niche nicks nicky nidal nides nidge nidis nidor nidus niece niepa nieve nifes nific nifle nifty nighs night nigre nigua nikau nimbi nimbs nines ninny ninon ninth nintu ninut niogs niota nipas nippy nisei nisse nisus nitch niter nitid niton nitos nitro nitty nival nixie nizam nizys njave nobby noble nobly nocks nodal noddy noded nodes nodis nodus noels nogal nohow noils noily noint noirs noise noisy nokta nolle nolls nolos nomad nomas nomes nomic nomos nonce nonda nondo nones nonet nonic nonly nonya nonyl nooks nooky noons noops noose nopal nopes noria norie noris norma norms north nosed noser noses nosey noshs nosys notal notan notch noted noter notes notum nouns noups novas novel novem noway nowed nowel nowts nowys noxal noxas noyau nubby nubia nucal nucha nucin nudes nudge nukes nullo nulls numbs numda numen nummi numud nunch nunky nunni nuque nurly nurse nursy nutty nylon nymil nymph nyxis oadal oaken oakum oakys oared oaric oarys oasal oases oasis oasts oaten oaths oatys obans obeah obese obexs obeys obits obley oboes obole obols occur ocean ocher ochro ochts ocote ocque ocrea octad octan octet octic octyl ocuby odals oddly odels odeon odeum odics odist odium odoom odors odsos odums odyls oecus oenin offal offer often ofter oftly ogams ogeed ogees ogham ogive ogler ogles ogmic ogres ogums ohelo ohias ohmic ohoys oiled oiler oilys oimes oints oisin okapi okees okets okias okras okrug olams olden older oldie oleic olein olena olent oleos olids olios oliva olive ollas ology olona olpes omaos omber omega omens omers omina omits omlah oncas onces oncia oncin ondys oners onery onion onium onkos onlay onlys onset ontal ontos onyms onymy onyxs onzas oofys ooids oolak oolly oonts oopak oopod oords ootid oozes oozys opahs opals opens opera ophic opine opium opsys optic orach orads orage orals orang orant orary orate orbed orbic orbit orbys orcin order ordus oread organ orgia orgic orgue orgys oribi oriel orles orlet orlop orlos ormer ornas ornis orris orsel ortet ortho oscin osela oshac oside osier osmic osmin osone ossal osses otary otate other otics otkon ottar otter ottos ouabe ouchs oughs ought oukia oulap ounce ounds ouphe ourie ousts outby outdo outed outen outer outgo outly outre ouzel ovals ovant ovary ovate ovens overs overt ovest oveys ovile ovine ovism ovist ovoid ovolo ovule ovums owers owght owing owler owlet owlys owned owner owsen owser owses oxane oxans oxbow oxboy oxeas oxens oxers oxeye oxfly oxide oxime oxlip oxman oxter oxyls oyers ozena ozone paals paars paauw pablo pacas pacay paced pacer paces packs pacos pacts paddy padge padle padre paean paeon pagan pagas paged pager pages pagus pahas pahis pahmi pahos paiks pails pains paint paips pairs paisa palar palas palay palch palea paled paler pales palet palis palla palli palls pally palma palmo palms palmy palpi palps palsy palts palus palys panax panda pands pandy paned panel panes pangi pangs panic panks panne panse pansy panto pants panty paolo paons papal papas papaw paper papes papey pappi pappy papyr parah param parao paras parch pardo pards pared parel paren parer pares parge pargo paris parka parks parky parle parly parma parol parrs parry parse parto parts party pasan pasha pashm pashs pasis pasmo passe passo pasta paste pasts pasty pasul patao patas patch patel paten pater pates paths pathy patio patly patos patta patte pattu patty patus patys paups pause pauts pauxi pavan paver paves pavid pavis pavys pawer pawks pawky pawls pawns payed payee payer payor peace peach peage peags peais peaks peaky peals peans pearl pears peart peasy peats peaty peavy pebas pecan pechs pecht pecks pecky pedal pedas pedee pedes pedro pedum peeds peeks peele peels peens peeoy peeps peepy peers peery peeve pegas peggy pehos peine peise pekan pekin pekoe pelfs pells pelon pelta pelts pelus penal pence penda pends pengo penis penks penna penni penny pensy penta pents peons peony pepos peppy perch perdu peres peril peris perit perks perky perle perms perns perry perse perts perty pesas pesky pesos peste pests petal peter petes petit petos petre petty peuhl pewee pewit pewys pfuis pfund phage phano phare phase phasm pheal phene pheon phews phial phits phizs phoby phoca phohs phone phono phons phony phoos phose photo phots phuts phyla phyle phyma piaba pials piano pians pical picas pices pichi picks picky picos picot picra picts picul pidan piece pieds piend piens piers piets piety piezo piffs piggy pigly pikas piked pikel piker pikes pikey pikis pikle pikys pilar pilau pilch piled piler piles pilin pilis pills pilms pilmy pilon pilot pilum pilus pilys pimps pinas pinax pinch pinda pinds pindy pined piner pines piney pings pinic pinks pinky pinna pinny pinon pinos pinta pinte pinto pints pinyl pinys pious pipal pipas piped piper pipes pipet pipis pipit pippy pipys pique pirls pirns pirny pirol pirrs pisay pisco pises pishs pishu pisks pisky pisos pists pitas pitau pitch piths pithy pitys piuri pivot pixie pixys pizes pizza place plack plaga plage plaid plain plait plaks plane plang plank plans plant plaps plash plasm plass plate plats platy plaud playa plays plaza plead pleas pleat plebe plebs pleck pleds pleny pleon plews plexs plica plied plier plies plims ploat ploce plock plods plomb plook plops plote plots plouk plout plows ploys pluck pluds pluff plugs pluma plumb plume plump plums plumy plunk plups plush plyer poach pobby poche pocks pocky pocos podal poddy podex podge podgy poems poesy poets pogge poggy pogys pohas pohna poils poilu poind point poise poked poker pokes pokey pokys polar poler poles poley polio polis polka polks polls polos polts polyp polys pombe pombo pomes pomey pomme pommy pompa pomps ponce ponds pondy pones poney ponga pongs ponja ponto ponts ponys pooas pooch poofs poohs pooka pooks pooli pools pooly poons poops poors poots popal popes poppa poppy poral porch pored porer pores porge porgy porks porky poros porrs porry porta porto ports porty porus porys posca posed poser poses posey poshs posit posse posts posys potch poter potes potoo potto potts potty pouce pouch poufs poulp poult pound pours pouts pouty power poxys poyou praam prads prams prana prank prase prate prats praus prawn praya prays preen preps press prest prexy preys price prich prick pride pridy pried prier prigs prill prima prime primp prims primy prine prink print prion prior prism priss prius privy prize proal proas probe probs prods proem profs progs proke prone prong proof proos props prore prose proso pross prosy prote proto proud prove prowl prows proxy prude pruhs prune prunt pruts pryer pryse psalm pshas pshaw psoas psora psych puans pubal pubes pubic pubis puces pucka pucks puddy pudge pudgy pudic pudsy pudus puffs puffy puggi puggy pughs pugil puist pujas pukas puker pukes pukka pukus pukys puler pules pulis pulka pulks pulli pulls pulps pulpy pulse pulus pulys pumas pumps punas punch punct punga pungi pungs punks punky punta punti punto punts punty punys pupal pupas pupil puppy purdy pured puree purer pures purga purge purls purre purrs purry purse pursy pushs pussy putid putts putty puxys pyals pyche pygal pygmy pyics pyins pykes pylar pylas pylic pylon pyoid pyral pyran pyres pyrex pyros pyxie pyxis qeres qeris qophs quabs quack quads quaff quags quail quake quaky quale qualm quans quant quare quark quarl quars quart quash quasi quata quats quauk quave quawk quaws quays qubba queak queal quean queen queer queet quegh queis quell queme querl quern query quest quets queue queys quibs quica quick quids quiet quiff quila quill quilt quina quink quins quint quipo quips quipu quira quire quirk quirl quirt quite quits quizs quods quoin quoit quops quota quote quoth quots raads raash rabat rabbi rabic rabid raced racer races rache rachs racks racon racys radar radas radii radio radix radon raffe raffs rafts rafty ragas raged rager rages raggy raias raids rails rains rainy raise rajah rajas rakan raked raker rakes rakhs rakis rakit rakus rales rally ralph ramal ramed rames ramet ramex ramie ramis rammy ramps ramus ranal ranas rance ranch rands randy ranes range rangs rangy ranid ranis ranks ranns ranny rants ranty raper rapes raphe rapic rapid rappe rapts rares rasas rasen raser rases rashs rasps raspy rasse ratal ratas ratch rated ratel rater rates rathe raths ratio ratti ratty ratwa rauks rauli rauns raupo ravel raven raver raves ravin rayas rayed rayon razee razer razes razoo razor razzs reaal reach react readd reads ready reaks realm reals reams reamy reaps rearm rears reask reasy reave rebab rebag reban rebar rebec rebed rebeg rebel rebia rebid rebob rebop rebox rebud rebus rebut rebuy recap recce recco reccy recks recon recta recti recto rects recur recut redan redds reddy redes redia redid redig redip redly redos redox redry redub redue redux redye reeds reedy reefs reefy reeks reeky reels reems reens reese reesk reest reets reeve refan refel refer refit refix refly refts regal reges reget regia regin regle regma regur rehoe reifs reify reign reims reina reins reits relap relax relay relet relic relot relys reman remap remex remit remix remop renal rends reneg renes renet renew renin renks renky renne rents reoil reown repay repeg repel repen repew repic repin reply repot repps reree rerig rerob rerow rerub rerun resaw resay resee reset resew resex reshs resin resow resps rests resty resue resun resup retag retan retax retch retem rethe retia retie retin retip retry reune reuse revel rever reves revet revie revue rewax rewed rewet rewin rexen rhamn rheas rheen rheic rhein rhema rheme rheum rhine rhino rhomb rhumb rhyme rhymy rials riant riata ribat ribby ribes ricer rices ricey richs richt ricin ricks riden rider rides ridge ridgy riems riers rifes riffs rifle rifts rifty right rigid rigol rigor rikks riled riles riley rills rilly rimal rimas rimer rimes rimpi rimus rimys rinch rinds rindy rines ringe rings ringy rinka rinks rinse riots ripal ripas ripen riper ripes ripup risen riser rises rishi risks risky risps rists ritas rites ritzy rival rivas rivel riven river rives rivet rixys riyal roach roads roams roans roars roast rober robes robin roble robot robur rocks rocky rocta rodds rodeo rodes rodge roeds roers roeys rogan roger rogue rohan rohob rohun roids roils roily roits rokas rokee roker rokes rokey rokys roleo roles rolls romal romps rompu rompy ronco ronde rondo ronds rones roods roofs roofy rooks rooky rools rooms roomy roons roosa roost roots rooty roove roped roper ropes ropps ropys roque roral roric rorty rorys rosal rosed rosel roses roset rosin rosys rotal rotan rotas rotch roter rotes rotge rotor rotos roubs rouds roues rouge rough rougy rouky round rouns roups roupy rouse roust route routh routs roved rover roves rovet rowan rowdy rowed rowel rowen rower rowet rowty rowys roxys royal royet royts rozum ruach ruana ruble rubor rubys ruche rucks rucky rudas rudds ruddy rudes rudge ruens ruers ruffs rufus rugas ruggy ruing ruins rukhs ruled ruler rules rulls rumal rumbo rumen rumly rummy rumor rumps runby runch runed runer runes rungs runic runny runts runty rupas rupee rupia rupie rural rurus ruses rushs rushy rusks rusky rusma rusot rusts rusty rutch ruths rutic rutin rutty rutyl ruvid ryals rybat ryder ryens rymes rynds rynts ryots rypes saber sabes sable sably sabot sabra sabzi sacks sacos sacra sacro sades sadhe sadhs sadhu sadic sadly sados sadrs safen safes safts sagas sages saggy sagos sagum sagys sahhs sahib sahme saics saids saiga sails saily saims saimy sains saint saips sairs sairy sajou saker sakes sakis salad salal salar salat salay salep sales salic salix salle sally salma salol salon salpa salps salse salta salts salty salve salvo salvy samaj saman samba sambo samel samen sames samhs sammy sampi samps sanai sanct sands sandy sanes sanga sangs sanks sansi sants sapan sapas sapek sapid sapin saple sapor sapos sappy saraf sards sares sargo sarif sarip saris sarks sarna sarod saron saros sarpo sarra sarsa sarts sarus sasan sasas sashs sasin sassy satan sates satin satyr sauce saucy saufs saugh sauld sault saums sauna saurs saury saute sauts sauty sauve saved saver saves savin savor savoy savvy sawah sawed sawer sawns sawts sayas sayer sayid sazen scabs scads scaff scala scald scale scall scalp scalt scaly scamp scams scans scant scape scaps scare scarf scarn scarp scars scart scary scase scats scaul scaum scaup scaur scaut scawd scawl scaws sceat scena scend scene scent schos schuh schwa scind scion sclaw scler sclim scoad scobs scoff scogs scoke scolb scold scone scoon scoop scoot scopa scope scops score scorn scote scots scouk scoup scour scout scove scovy scowl scows scrab scrae scrag scram scran scrap scrat scraw scray scree screw scrim scrin scrip scrob scrod scrog scroo scrow scrub scruf scrum scrys scudi scudo scuds scuff scuft scugs scull sculp scums scuns scups scurf scurs scuse scuta scute scuts scyes scyts seahs seaks seals seams seamy sears seary seats seave seavy seaxs sebum sechs secks secos secre sects sedan sedge sedgy sedum seech seeds seedy seege seeks seels seely seems seens seeps seepy seers segol segos segue seine seise seism seits seity seize sekos selah seles selfs sella sells selly selts selva semen semes semic semis senam sence sends senna sensa sense senso sents sepad sepal sepia sepic sepoy septa septs sequa serab serai seral seras serau seraw sereh seres serfs serge serif serin serio sermo seron seros serow serra serry serta serts serum serut serve servo sesma sesti setae setal setas seths seton setts setup seugh seven sever sewan sewed sewen sewer sewns sexed sexly sexto sexts sexys sfoot shabs shack shade shads shady shaft shags shahi shahs shake shako shaku shaky shale shall shalt shaly shama shame shams shank shans shant shape shaps shapy shard share shark sharn sharp shats shaul shaup shave shawl shawm shaws shawy shays sheaf sheal shear sheas sheat sheds sheen sheep sheer shees sheet sheik shela sheld shelf shell shend sheng shers sheth sheva shewa shice shide shied shiel shier shies shift shihs shiko shilf shill shims shine shins shiny ships shire shirk shirl shirr shirt shish shisn shita shive shivs shivy shoad shoal shoat shock shode shods shoer shoes shogi shogs shoji shola shole shone shood shooi shook shool shoop shoor shoos shoot shops shoqs shore shorn shors short shote shots shott shous shout shove shown shows showy shoya shrab shraf shrag shram shrap shred shree shrew shrip shrog shrub shrug shuba shuck shuff shugs shuls shune shuns shunt shure shurf shush shuts shyer shyly siaks sials sibby sibyl sicca sices sicks sided sider sides sidhe sidis sidle sidth sidys siege siers sieve sievy sifac sifes sifts sighs sight sigil sigla sigma signs sikar sikas sikes siket silen siles silex silks silky sills silly silos silts silty silva silyl simal simar simas simes simps sinal sinas since sinds sines sinew singe singh sings sinhs sinks sinky sinus siols sions siper sipes sipid siren sires sirih siris sirki sirky siroc sirup sisal sisel sises sishs sisis sissy sists sitao sitar sitch sites sithe siths sitio situs sivas siver sixer sixte sixth sixty sizal sizar sized sizer sizes sizys sizzs skaff skags skair skals skart skate skats skaws skean skeed skeeg skeel skeen skeer skees skeet skegs skeif skein skelf skell skelp skels skemp skene skens skeos skeps skere skers skete skewl skews skewy skeys skice skids skied skier skies skiff skift skill skils skime skimp skims skink skins skips skirl skirp skirr skirt skite skits skive skivs skoal skoos skout skuas skulk skull skulp skunk skuns skuse skyey skyre slabs slack slade slads slaes slags slain slait slake slaky slamp slams slane slang slank slant slape slaps slare slart slash slate slath slats slaty slaum slave slaws slays sleck sleds sleek sleep sleer slees sleet slent slept slete slews sleys slice slich slick slide slids slime slims slimy sline sling slink slipe slips slirt slish slite slits slive sloan slobs slock slods sloes slogs sloka sloke slone slonk slons sloom sloop sloos slope slops slopy slorp slosh slote sloth slots slour slows sloyd slubs sluds sluer slues slugs sluig sluit slump slums slung slunk slurp slurs slush sluts slyly slype smack smaik small smalm smalt smarm smart smash smaze smear smeek smeer smees smell smelt smeth smews smich smile smily smirk smite smith smits smock smogs smoke smoky smolt smook smoot smore smote smous smout smugs smurr smurs smuse smush smuts smyth snabs snack snaff snafu snags snail snake snaky snape snaps snapy snare snark snarl snary snath snaws snead sneak sneap snebs sneck sneds sneer snees snell snerp snews snibs snick snide sniff snift snigs snipe snips snipy snirl snirt snite snivy snobs snock snods snoek snoga snogs snoke snood snook snoop snoot snops snore snork snort snots snout snowk snowl snows snowy snubs snuck snuff snugs snums snups snurl snurp snurs snurt soaks soaky soams soaps soapy soars soary sobby sober soces socht socii socks socky socle socos sodas soddy sodic sodio sodys sofar sofas softa softs softy soger soget soggy sohos soils soily sojas sokas soken sokes solan solar solas solay soldi soldo solds solea solen soler soles solid solio solis solod solon solos solum solve somal somas somes somma sonar sonds songs songy sonic sonks sonly sonny sonsy sooks sooky sools soons soord sooth soots sooty sopes sophs sophy sopor soppy soral soras sorbs sorda soree sores sorgo soris sorns sorra sorry sorts sorty sorus sorva sorys soshs sosos sotie sotol souds sough souls souly soums sound soups soupy sours soury souse south sowan sowar sowel sower sowle sowls sowns sowse sowte sowts soyas sozin space spack spacy spade spads spaer spaes spahi spaid spaik spaks spald spale spall spalt spams spane spang spank spann spans spare spark sparm spars spart spary spasm spate spats spave spawn spays speak speal spean spear spece speck specs speds speed speel speen speer spelk spell spelt spend spent speos sperm spets spews spewy spexs spica spice spick spicy spied spiel spier spiff spigs spike spiky spile spill spilt spina spine spink spins spiny spire spiro spirt spiry spise spite spits spitz spivs splat splay splet split spode spoil spoke spoky spole spong spoof spook spool spoom spoon spoor spoot spore spors sport sposh spots spout sprad sprag sprat spray spree spret sprew sprig sprit sprod sprue sprug sprys spuds spugs spuke spume spumy spung spunk spuns spurl spurn spurs spurt sputa sputs spyer squab squad squam squat squaw squib squid squin squit sruti staab stabs stack stade staff stage stags stagy staia staid stain staio stair stake stale stalk stall stamp stams stand stane stang stank staps stare stark starn stars start stary stash state stauk staun staup stave stawn staws stays stchi stead steak steal steam stean stech steed steek steel steen steep steer stegs steid stein stela stele stell stema stems stend steng steno stens stent steps stept stere steri sterk stern stero stert stets stews stewy steys stibs stich stick stids stife stiff stile still stilt stime stims stimy stine sting stink stint stion stipe stirk stirp stirs stite stith stive stivy stoas stoat stobs stock stods stoep stoff stofs stoga stogs stogy stoic stoke stola stole stoma stomp stond stone stong stony stood stoof stook stool stoon stoop stoot stopa stope stops store stork storm story stosh stoss stots stoun stoup stour stout stove stows strad strae strag stram strap stras straw stray stree stres stret strew strey stria strid strig strip strit strix strom strop strow stroy strub strue strum strut struv stubb stubs stuck stude studs study stues stuff stugs stull stulm stump stums stung stunk stuns stunt stupa stupe stupp sturk sturt stuss stuts styan styca style stylo suade suant suave subah suber succi suchs sucks sucre sudds suddy sudsy suede suers suets suety suffs sugan sugar sughs sugis suids suine suing suint suist suite suits suity sujis sulds sulea sulfa sulka sulks sulky sulla sulls sully sumac sumph sumps sunes sungs sunks sunns sunny sunts sunup supas super supes surah sural suras surat surds sures surfs surfy surge surgy surly surma surra susis susus sutor sutra suums suwes swabs swack swads swage swags swain swale swami swamp swams swang swank swans swape swaps sward sware swarf swarm swart swash swath swats sways sweal swear sweat sweep sweer sweet swego swell swelp swelt sweps swept swerd swick swift swigs swile swill swims swimy swine swing swink swipe swipy swird swire swirl swish swiss swith swizs swobs swoms swoon swoop sword swore sworn swosh swots swows swums swung swure sycee syces sylid sylph sylva synch syncs synes synod syres syrma syrts syrup taars tabby tabes tabet tabic tabid tabla table tabog taboo tabor tabus tabut tache tachs tacit tacks tacky tacso tacts tades taels taens taffy tafia tafts taggy tagua tahas tahil tahin tahrs tahua taich taiga tails taily tains taint taipo tairn taise taits takar taken taker takes takin takts takyr takys talak talao talar talas talcs talds taled taler tales talis talks talky talls tally talma talon taluk talus tamas tambo tamer tames tamis tammy tamps tanak tanan tanas tanes tanga tangi tango tangs tangy tanha tanhs tania tanka tanks tanoa tansy tanti tanzy tapas tapen taper tapes tapet tapia tapir tapis tapoa tappa tapul tapus taqua taraf taras tarau tardy tarea tares tarfa targe tarie tarin taris tarns taroc tarok taros tarot tarps tarri tarrs tarry tarse tarsi tarts tarve tasco tashs tasks tasse taste tasty tasus tater tates taths tatie tatou tatta tatty tatus taula taums tauns taunt taupe taupo taurs tauts taver taves tawas tawer tawie tawns tawny tawpi tawse taxed taxer taxis taxon taxor taxys tayer tayir tayra tazia tchai tches tchus teach teads teaer teaey teaks teals teams teans teaps tears teart teary tease teasy teats teaty teave teaze tecas techs techy tecks tecon tecum tedge teels teems teens teeny teers teest teeth teets teety teffs tegua teils teind tejon tejus tekke tekya telar teles telic telis tells tellt telts telyn teman tembe temin tempi tempo temps tempt temse tenai tench tends tenet tengs tengu tenio tenne tenon tenor tense tenth tents tenty tepal tepee tepid tepor terap teras terek tereu terma terms terna terne terns terps terry terse terzo testa teste tests testy tetch tetel tetes teths tetra teuks tewel tewer tewit tewly texts thack thana thane thank thans tharf tharm thars thatn thats thave thawn thaws thawy theah theat thebs theca theek theer thees theet theft thegn their thema theme thems thens theow there therm these theta thews thewy theys thick thief thigh thigs thilk thill thine thing think thins thiol thios third thirl thirs thirt thisn thobs thofs thoft thoke thole tholi thone thong thons thoom thoos thore thorn thoro thorp thort those thous thows thowt thram thrap thraw three threw thrip throb throe thros throu throw thrum thruv thuds thugs thulr thumb thump thung thuoc thurl thurm thurt thyme thymy tiang tiaos tiara tiars tibby tibet tibey tibia tical ticca ticer tices ticks ticky ticul tidal tiddy tided tides tidys tieds tiens tiers tiffs tiffy tifts tiger tiges tight tikka tikor tikur tilde tiled tiler tiles tills tilly tilth tilts tilty timar timbe timbo timed timer times timid timon timor tinct tinds tinea tined tines tinge tingi tings tinks tinny tinta tints tinty tinys tipes tiple tippy tipsy tipup tired tirer tires tirls tirma tirrs tirve tisar titar titer tites tithe titis title titre titty tiver tivys tizas tizzy tlaco tmema toads toady toast toats tobes tobys tocks tocos today toddy todes todys toeds toffs toffy tofts tofus togas togts togue toher tohos toils toise toits toity tokay token tokes tokos tolan toldo tolds toles tolls tolly tolts tolus tolyl toman tombe tombs tomes tomin tommy tonal toned toner tones tonga tongs tonic tonks tonus tonys tooks tools tooms toons toops toosh tooth toots topaz topee toper topes tophs topia topic topis topos toppy topsl toque torah toral toran toras torch torcs tored tores toric torii torma torns toros torse torsk torso torta torts torus torve torys toshs toshy tossy tosts tosys total toted totem toter totes totos totty totum totys touch tough tougs tould toups tourn tours touse tousy touts tovar towai towan towds towel tower towns towny towys toxas toxic toxin toxon toyed toyer toyon tozee tozer tozes trace track tract trade trady tragi trags trahs traik trail train trait trama trame tramp trams trank trant traps trash trass trasy trave trawl trays tread treat treed treen trees treey trefs treks trend tress trest trets trews treys triad trial tribe trica trice trick tried trier tries trifa trigs trike trill trims trine trink trins trior trios tripe trips tripy trist trite troat troca trock troco trode trods troft trogs troke troll tromp trona tronc trone trons troop troot trope troth trots trout trove trows troys trubs trubu truce truck truer trues truff trugs trull truly trump trunk truns trush truss trust truth tryma trypa tryps tryst tryts tsars tsere tsias tsine tsuba tsubo tsuns tuans tuarn tuart tuath tubae tubal tubar tubas tubba tubby tuber tubes tubig tubik tucks tucky tucum tudel tufan tufas tuffs tufts tufty tugui tuiks tuism tukes tukra tulas tules tulip tulle tulsi tumes tumid tummy tumor tumps tunas tunca tunds tuned tuner tunes tungo tungs tunic tunks tunna tunny tunos tunus tunys tupek tupik tuque turbo turbs turco turds turfs turfy turgy turio turks turma turms turns turps turrs turse turus tushs tusks tusky tutee tutes tuths tutin tutly tutor tutti tutty tutus tuwis tuzas twaes twain twale twals twalt twang twank twant twats tways tweag tweak tweed tweeg tweel tween twees tweet tweil twere twerp twice twick twigs twill twilt twine twink twins twiny twire twirk twirl twist twite twits twixt tydie tyees tying tyken tykes tylus tymps tynds typal typed typer types typic typos typps typys tyres tyros tyste uangs uayeb uckia udals udasi udder udell uglys uhlan uhllo uilys uinal ukase ulcer ulema ulexs ullas uller ulmic ulmin ulmos ulnad ulnae ulnar ulnas uloid ultra uluas uluhi ululu umbel umber umble umbos umbra umiak umiri umphs umpty unact unadd unals unamo unapt unark unarm unary unaus unbag unbar unbay unbed unbes unbet unbid unbit unbog unbow unbox unboy unbud uncap uncas uncia uncis uncle uncos uncoy uncus uncut undam unden under undes undid undig undim undog undon undos undry undub undue undug undye undys uneye unfar unfed unfew unfit unfix unfur ungag unget ungka ungod ungot ungum unhad unhap unhat unhex unhid unhit unhot uniat unice unies unify uninn union unios unite units unity unjam unked unken unket unkey unkid unkin unlap unlaw unlay unled unlet unlid unlie unlit unmad unman unmet unmew unmix unnew unode unoil unold unorn unown unpeg unpen unpin unpot unput unram unray unred unrid unrig unrip unrow unrun unsad unsay unsee unset unsew unsex unshy unsin unsly unson unsty unsun untap untar untax untie until untin untop untos untzs unurn unuse unwan unwax unweb unwed unwet unwig unwon unzen unzes uparm upbar upbay upbid upbuy upcry upcut updos updry upeat upend upfly upget upgos upher upjet uplas uplay upleg upmix upons upper uppop uprid uprip uprun upset upsey upsit upsun upsup uptie upwax upway urali urals urans uraos urare urari urase urate urban urbic urdee urdes ureal ureas uredo ureic ureid urent urger urges urial urics urine urite urlar urled urman urnae urnal urnas ursal urson ursuk urubu urucu urvas usage usara usars useds usees usent users usher usnea usnic usque uster usual usure usurp usury utais utchs utchy utees uteri utick utile utrum utsuk utter utums uvals uvate uveal uveas uvics uvids uviol uvito uvrou uvula uvver uzans uzara vache vacoa vades vadys vagal vagas vages vague vagus vails vains vaire vairs vairy vajra vakia vakil vales valet valid valis valls valor valse value valva valve valyl vamps vaned vanes vangs vapid vapor varan varas vardy varec vares varis varix varna varus varve varys vasal vasas vases vasts vasty vasus vatic vaudy vault vaunt veals vealy vedro veens veeps veers veery veils veily veins veiny velal velar velas veldt velic vells velos velte velum venal vends venie venin venom vents venue veras verbs verby verds verek verge vergi veris verre verse verso verst verts verve verys vests vetas vetch vetos veuve vexed vexer vexil vexts vials viand vibex vibix vicar vices video vidry vidya viers views viewy vifda vigas vigia vigil vigor vijao vilas viles villa ville vills vimen vinal vinas vinea vined viner vines vinic vinny vinos vinta vints vinyl vinys viola viols viper viral vireo vires virga virid virls viron virtu virus visas vises visie visit visne vison visor vista visto vital vitas vitta viuva vivas vivax viver vives vivid vixen vleis voars vocal vodka voets vogue voice voids voile volar voles volet volts volva vomer vomit votal votas voter votes vouch vouge vowed vowel vower vraic vuggy vulns vulva vying waags waapa waars wabby wabes waces wacke wacks wacky waddy wader wades wadis wadna waegs waers wafer waffs wafts wafty waged wager wages waggy wagon wahoo waifs waiks wails waily wains waird waise waist waits waive wakan wakas waked waken waker wakes wakfs wakif wakon wakys waled waler wales walis walks walls wally walsh walth walts waltz wamel wames wamps wamus wands wandy waned wanes wanga wangs wanle wanly wanny wants wanty wanys wapps warch wards wares warfs warks warls warly warms warns warnt warps warse warst warth warts warty warve warys wasel wases washs washy wasnt wasps waspy waste wasts wasty watap watch water waths watts wauch waufs waugh wauls wauns waups waurs wauve waved waver waves wavey wavys wawah wawas waxen waxer waxys weaks weaky weald weals weams weans wears weary weave webby weber wecht wedes wedge wedgy weeda weeds weedy weeks weels weens weeny weeps weepy weesh weets weeze wefts wefty weigh weird weirs weism wekas wekau wekis welds welks wells welly welsh welts wench wende wends wenes wenny wents wepts weres werfs weris werts weses weste wests westy wetas wetly weves wevet whack whale whalm whalp whaly whame whamp whams whand whang whank whans whaps whare wharf wharl wharp whars whart whase whata whats whauk whaup whaur whaus wheal wheam wheat wheel wheem wheen wheep wheer whees wheft whein wheki whelk whelm whelp whens where whets whewl whews whewt wheys whiba which whick whids whiff whift whigs while whilk whill whils whims whine whing whins whiny whips whipt whirl whirs whish whisk whisp whist white whits whity whizs whoas whole whoms whone whoof whoop whoos whops whore whorl whort whose whuds whuff whulk whuns whups whush whute whuzs whyos wices wicht wicks wicky widdy widen wides widow width widus wield wifes wifie wigan wiggy wight wilds wiles wilga wilks wills willy wilts wilys wimes wimps wince winch winds windy wined winer wines wings wingy winks winly winna wints winys winze wiped wiper wipes wirds wired wirer wires wirls wirra wirrs wirys wised wisen wiser wises wisha wishs wisht wisps wispy wisse wiste wists witan witch wites withe withs withy witty wiver wives wizen wloka woads woady woaks woald woans wodes wodge wodgy wofts woibe wokas wokes wolds woldy wolfs wolve woman wombs womby wones wonga wongs wonky wonna wonts woods woody wooer woofs woofy woold wools wooms woons woosh wootz woozy words wordy wores works worky world worms wormy worns worry worse worst worth worts wotes wouch woufs wough would wound woven woves wowts wrack wramp wrang wrans wraps wrath wrawl wraws wreak wreat wreck wrens wrest wrick wride wried wrier wrigs wring wrist write writh writs wrive wroke wrong wrote wroth wroxs wrung wryly wudge wudus wuggs wulks wulls wunna wushs wusps wusts wuzus wuzzy wydes wykes wyles wynds wynes wynns wypes wyson wyver wyves xebec xenia xenon xenyl xeric xoana xurel xylan xylas xylem xylic xylol xylon xylyl xyrid xysti xysts yabas yabbi yabby yabus yacal yacca yacht yades yaffs yagis yagua yahan yahoo yaird yairs yajes yakin yakka yalbs yales yalis yalla yamen yampa yamph yamps yangs yanks yanky yapas yaply yapok yapps yappy yarak yaray yarbs yards yares yarke yarks yarls yarly yarms yarns yarrs yarth yates yatis yauds yauld yavas yawls yawns yawny yawps yawys yayas ycies ydays yeahs yeans yeara yeard yearn years yeast yeats yedes yeels yeggs yelds yelks yells yelms yelps yelts yenis yerba yerbs yerds yeres yerga yerks yerns yerth yeses yesos yesso yests yesty yetas yeths yeuks yeuky yeven yezzy ygapo yield yighs yills yilts yince yinst yirds yirks yirms yirns yirrs yirth yites yobis yocco yocks yodel yodhs yogas yoghs yogin yogis yoick yojan yoked yokel yoker yokes yokys yolks yolky yomer yonds yonts yooks yoops yores yorks yotes youds youff youls young youps yourn yours youse youth youve youze yoven yowie yowls yowts yuans yucas yucca yucks yucky yufts yulan yules yummy yurta yurts yutus zabra zabti zains zaman zambo zante zants zanys zanze zapas zarfs zarps zatis zayat zayin zeals zebra zebub zebus zeeds zeins zeism zeist zemis zemmi zemni zenus zerda zeros zests zesty zetas ziara zibet ziega ziffs zihar zimbi zimbs zimme zimmi zinco zincs zings zinks zippy zirai ziras zizzs zloty zobos zocco zoeal zoeas zogan zogos zoics zoids zoism zoist zokor zolle zolls zombi zonal zonar zoned zones zonic zooid zooks zooms zoons zoril zorro zowie zudda zuzas zygal zygas zygon zymes zymic zymin",kb="about above actor adapt admit adopt adult after again agent agree ahead alarm album alert alike alive allow alone along alter amaze among anger angle angry ankle apart apple apply arena argue arise armor array arrow aside asset avoid awake award aware badly baker basic basin basis beach beard beast begin being belly below bench berry birth black blade blame blank blast blaze bleed blend bless blind block blood bloom board boast bonus books boost booth bound brain brake brand brave bread break breed brick bride brief bring broad brown brush build built bunch burst buyer cabin cable cakes candy cares carry carve cases catch cause cents chain chair chalk charm chart chase cheap cheat check cheek cheer chess chest chief child chill choir chunk civil claim class clean clear clerk click cliff climb clock close cloth cloud coach coast coins color cooks couch could count court cover crack craft crane crash crazy cream crime crisp cross crowd crown crush curve cycle daily dance dealt death debut delay depth devil diary dirty doors doubt dozen draft drain drama drank dream dress dried drift drill drink drive drown eagle early earth eight elbow elder elect empty enemy enjoy enter entry equal error essay event every exact exist extra faces facts faint fairy faith false fancy farms fault feast fence fever fiber field fifth fifty fight final fires first flags flame flash fleet flesh float flock flood floor flour fluid focus force forth forty forum found frame fraud fresh front frost fruit funny games ghost giant gifts girls given glass globe glory goals grace grade grain grand grant grape graph grasp grass grave great green greet grief grill grind gross group grown guard guess guest guide habit hands happy harsh heart heavy hedge hence honey honor horse hotel hours house human humor hurry ideal ideas image imply index inner input irony issue ivory jelly joint judge juice juicy kings knife knock known label labor lakes lamps lands large laser later laugh layer learn lease least leave legal lemon level light limit linen lines lists liver local logic loose lover lower loyal lucky lunch magic major maker march match maybe mayor meant medal media melon mercy merit metal meter might minor minus mixed model money month moons moral motor mount mouse mouth movie music naive names nerve never newly night noble noise north notes novel nurse ocean offer often olive onion opera orbit order other ought outer owner paint panel panic paper party pasta patch paths pause peace pearl pears phase phone photo piano piece pilot pitch pizza place plain plane plans plant plate plays plaza point polar pools pound power press price pride prime print prior prize proof proud prove pulse punch pupil queen quest quick quiet quite quote radar radio rains raise rally ranch range rapid ratio reach react ready realm rebel refer relax reply rider ridge rifle right rigid rings rival river roads roast robot rocky rooms rough round route royal rules rural salad sauce scale scare scene scope score scout screw seats sense serve seven shade shake shall shape share sharp sheep sheet shelf shell shift shine ships shirt shock shoot shops shore short shout sight signs silly since sixth sixty skill skirt sleep slice slide small smart smell smile smoke snake solar solid solve songs sorry sound south space spare speak speed spell spend spice spike spine spite split spoke sport squad stack staff stage stair stake stamp stand stare stars start state steak steam steel steep steer stick stiff still stock stone stood stops store storm story stove strap straw strip stuck study stuff style sugar suite sunny super sweat sweet swept swift swing sword table tales taste teach teams tenth tests thank their theme there these thick thief thing think third those three threw throw thumb tiger tight timer times tired title toast today token tooth topic torch total touch tough tower trace track trade trail train trait treat trees trend trial tribe trick tried tries troop truck truly trunk trust truth tulip twice twist uncle under union unite unity until upper upset urban usage usual valid value vapor vault venue verse video vigor virus visit vital vivid vocal voice voter wagon waist walls waste watch water weigh weird whale wheat wheel where which while white whole whose width wings woman words works world worry worse worst worth would wound write wrong yacht years young youth zebra",Cb={about:"Approximately, or concerning",above:"Higher than; overhead",actor:"Performs on stage or screen",adapt:"Adjust to new conditions",admit:"Confess; let in",adopt:"Take in as your own child or pet",adult:"Grown-up person",after:"Following; later than",again:"One more time",agent:"Spy, or someone who acts for you",agree:"Say yes; see eye to eye",ahead:"In front; forward",alarm:"Wakes you with a buzz",album:"Collection of songs or photos",alert:"Wide awake and watchful",alike:"Similar; just the same",alive:"Living; not dead",allow:"Let; permit",alone:"By yourself",along:"Together with; forward",alter:"Change a little",amaze:"Fill with wonder",among:"In the middle of a group",anger:"Rage; being very mad",angle:"Corner shape, like 90 degrees",angry:"Very mad",ankle:"Joint between foot and leg",apart:"Separated; in pieces",apple:"Fruit that keeps the doctor away",apply:"Put on, or ask for a job",arena:"Big stadium for sports",argue:"Quarrel; disagree loudly",arise:"Get up; come about",armor:"Knight's metal protection",array:"Neat display or arrangement",arrow:"Shot from a bow",aside:"To one side",asset:"Something valuable you own",avoid:"Steer clear of",awake:"Not asleep",award:"Prize or trophy",aware:"Knowing about something",badly:"In a poor way",baker:"Makes bread and pastries",basic:"Simple; at the foundation",basin:"Wide bowl for washing",basis:"Foundation or main reason",beach:"Sandy shore by the sea",beard:"Hair on a man's chin",beast:"Wild animal; a brute",begin:"Start",being:"Living creature; existing",belly:"Tummy",below:"Under; beneath",bench:"Park seat for several people",berry:"Small fruit, like a blue one",birth:"Coming into the world",black:"Color of coal",blade:"Sharp edge of a knife",blame:"Say someone is at fault",blank:"Empty, with nothing written",blast:"Big explosion",blaze:"Large, bright fire",bleed:"Lose red fluid from a cut",blend:"Mix together smoothly",bless:"Grant holy favor to",blind:"Unable to see",block:"Chunk, like a toy cube",blood:"Red fluid in your veins",bloom:"Flower opening up",board:"Flat plank, or get on a train",boast:"Brag",bonus:"Extra reward",books:"Things you read, more than one",boost:"Give a lift or a push up",booth:"Small stall or phone cubicle",bound:"Tied up; headed for",brain:"Thinking organ in your head",brake:"Car part that makes it stop",brand:"Company's name on a product",brave:"Not afraid",bread:"Sliced loaf for toast",break:"Snap in two; rest time",breed:"Kind of dog; to raise young",brick:"Red block used in walls",bride:"Woman at her wedding",brief:"Short",bring:"Carry here",broad:"Wide",brown:"Color of chocolate",brush:"Used for hair or painting",build:"Construct",built:"Constructed, past tense",bunch:"Cluster, like grapes",burst:"Pop open suddenly",buyer:"Person who purchases",cabin:"Small log house in the woods",cable:"Thick wire or rope",cakes:"Birthday treats, more than one",candy:"Sweet treat on Halloween",cares:"Worries or looks after, he/she form",carry:"Hold and move along",carve:"Cut a turkey or a pumpkin",cases:"Boxes or lawsuits, more than one",catch:"Grab a ball",cause:"Reason something happens",cents:"Pennies and nickels",chain:"Linked metal rings",chair:"Seat with a back",chalk:"Teacher's writing stick",charm:"Appeal, or lucky trinket",chart:"Graph or table of data",chase:"Run after",cheap:"Low in price",cheat:"Break the rules to win",check:"Look over; bank slip",cheek:"Side of the face",cheer:"Shout for the team",chess:"Game with kings and pawns",chest:"Torso front, or treasure box",chief:"Head leader",child:"Young kid",chill:"Cool down; slight cold",choir:"Group that sings together",chunk:"Thick piece",civil:"Polite; of citizens",claim:"Say something is true",class:"Group of students",clean:"Not dirty",clear:"Easy to see through",clerk:"Store worker at the counter",click:"Mouse sound",cliff:"Steep rock edge",climb:"Go up a mountain",clock:"Tells time on a wall",close:"Shut; near",cloth:"Fabric",cloud:"Fluffy white thing in the sky",coach:"Team trainer",coast:"Land by the sea; glide",coins:"Metal money pieces",color:"Red, blue or green",cooks:"Chefs, or prepares meals",couch:"Sofa",could:"Was able to, or might",count:"Say one, two, three",court:"Where tennis is played",cover:"Lid; put over",crack:"Thin split in a wall",craft:"Skill, or a boat",crane:"Tall bird, or a lifting machine",crash:"Loud smash-up",crazy:"Wild; out of your mind",cream:"Rich milk topping",crime:"Law-breaking act",crisp:"Fresh and crunchy",cross:"Angry; X-shaped symbol",crowd:"Large group of people",crown:"King's headwear",crush:"Squash flat",curve:"Bend in the road",cycle:"Ride a bike; repeating loop",daily:"Every day",dance:"Move to music",dealt:"Handed out cards",death:"End of life",debut:"First public appearance",delay:"Make late",depth:"How deep something is",devil:"Satan",diary:"Private daily journal",dirty:"Not clean",doors:"Openings you walk through",doubt:"Not be sure",dozen:"Twelve",draft:"First rough version",drain:"Sink's outlet",drama:"Serious play or show",drank:"Sipped a glass of water",dream:"Seen while asleep",dress:"Gown",dried:"Made without moisture",drift:"Float slowly along",drill:"Tool that bores holes",drink:"Sip something",drive:"Steer a car",drown:"Sink in water",eagle:"Big bird of prey",early:"Ahead of time",earth:"Our planet",eight:"Number after seven",elbow:"Arm joint",elder:"Older person",elect:"Choose by vote",empty:"Holding nothing",enemy:"Foe",enjoy:"Take pleasure in",enter:"Go in",entry:"Way in",equal:"Same in amount",error:"Mistake",essay:"Short school composition",event:"Happening, like a party",every:"Each one",exact:"Precisely right",exist:"Be real",extra:"More than needed",faces:"Fronts of heads, more than one",facts:"True things, more than one",faint:"Pass out; barely seen",fairy:"Tiny winged magical being",faith:"Strong belief",false:"Not true",fancy:"Fine and decorated",farms:"Places with barns and crops",fault:"Blame; defect",feast:"Big, lavish meal",fence:"Yard barrier",fever:"High body temperature",fiber:"Thread; roughage in food",field:"Open grassy area",fifth:"Number five in line",fifty:"Half of one hundred",fight:"Brawl",final:"Last",fires:"Blazes, more than one",first:"Number one in line",flags:"Banners on poles",flame:"Burning part of a fire",flash:"Quick burst of light",fleet:"Group of ships",flesh:"Meat of the body",float:"Stay on top of water",flock:"Group of sheep or birds",flood:"Too much water on land",floor:"You walk on it indoors",flour:"Ground wheat for baking",fluid:"Liquid",focus:"Concentrate on",force:"Push or strength",forth:"Onward, as in back and ___",forty:"Four tens",forum:"Place for discussion",found:"Discovered",frame:"Border around a picture",fraud:"Scam; cheat",fresh:"Newly made",front:"Opposite of back",frost:"Icy coating on grass",fruit:"Apple or pear",funny:"Makes you laugh",games:"Chess and tag, for example",ghost:"Spooky spirit",giant:"Huge being in fairy tales",gifts:"Presents, more than one",girls:"Young females, more than one",given:"Handed over",glass:"See-through window material",globe:"Round model of Earth",glory:"Great fame and honor",goals:"Things scored in soccer",grace:"Elegant movement",grade:"A, B or C mark",grain:"Wheat or rice kernel",grand:"Very impressive",grant:"Give or allow",grape:"Wine fruit",graph:"Chart with lines or bars",grasp:"Hold tightly; understand",grass:"Green lawn cover",grave:"Burial spot",great:"Wonderful",green:"Color of grass",greet:"Say hello to",grief:"Deep sorrow",grill:"Backyard BBQ cooker",grind:"Crush into powder",gross:"Disgusting",group:"Team or bunch",grown:"Fully matured",guard:"Protect; sentry",guess:"Take a stab at an answer",guest:"Visitor at your home",guide:"Leader of a tour",habit:"Regular practice",hands:"You have two, with fingers",happy:"Feeling joyful",harsh:"Rough and severe",heart:"Pumps blood",heavy:"Hard to lift",hedge:"Row of bushes",hence:"For that reason",honey:"Sweet bee product",honor:"Great respect",horse:"Animal you can ride",hotel:"Place to stay on a trip",hours:"Sixty minutes each",house:"Where a family lives",human:"Person",humor:"Funniness",hurry:"Rush",ideal:"Perfect",ideas:"Thoughts, more than one",image:"Picture",imply:"Hint at without saying",index:"Alphabetical list in a book",inner:"Inside",input:"What you type in",irony:"Opposite of what's expected",issue:"Topic; magazine edition",ivory:"Elephant tusk material",jelly:"Wobbly fruit spread",joint:"Knee or elbow",judge:"Court official",juice:"Orange drink",juicy:"Full of tasty liquid",kings:"Male rulers, more than one",knife:"Cutting tool at dinner",knock:"Rap on the door",known:"Familiar; recognized",label:"Tag on clothes",labor:"Hard work",lakes:"Inland bodies of water",lamps:"Light fixtures on tables",lands:"Touches down",large:"Big",laser:"Focused beam of light",later:"After a while",laugh:"Ha ha ha",layer:"One level in a cake",learn:"Gain knowledge",lease:"Rent contract",least:"Smallest amount",leave:"Go away",legal:"Allowed by law",lemon:"Sour yellow fruit",level:"Flat; a floor in a game",light:"Not heavy",limit:"Maximum allowed",linen:"Fabric from flax",lines:"Straight marks",lists:"Grocery notes, more than one",liver:"Organ that filters blood",local:"Nearby",logic:"Reasoning",loose:"Not tight",lover:"Sweetheart",lower:"Move down",loyal:"Faithful",lucky:"Having good fortune",lunch:"Midday meal",magic:"Wizard's tricks",major:"Very important; army rank",maker:"One who creates",march:"Walk in step; spring month",match:"Fire starter; pair",maybe:"Perhaps",mayor:"City leader",meant:"Intended",medal:"Olympic award",media:"News and press",melon:"Big juicy summer fruit",mercy:"Kindness to the defeated",merit:"Worth or value",metal:"Iron or steel",meter:"Basic unit of length",might:"Strength; could",minor:"Small; not an adult",minus:"Take away sign",mixed:"Blended together",model:"Small copy; runway worker",money:"Cash",month:"May or June",moons:"Satellites of planets",moral:"Lesson of a story",motor:"Engine",mount:"Climb up on",mouse:"Small rodent; computer tool",mouth:"You eat with it",movie:"Film at the cinema",music:"Songs and tunes",naive:"Innocent and trusting",names:"What you call people",nerve:"Bundle that carries signals",never:"Not ever",newly:"Just recently",night:"When the moon is out",noble:"Of high rank; honorable",noise:"Loud sound",north:"Up on a map",notes:"Short written messages",novel:"Long book of fiction",nurse:"Hospital caregiver",ocean:"Vast salty water",offer:"Propose; bid",often:"Many times",olive:"Pizza topping, green or black",onion:"Makes you cry when cut",opera:"Sung drama",orbit:"Path around a planet",order:"Command; sequence",other:"Different one",ought:"Should",outer:"Outside",owner:"One who possesses it",paint:"Brush on a wall",panel:"Flat board section",panic:"Sudden fear",paper:"Write on it",party:"Fun gathering",pasta:"Spaghetti or penne",patch:"Fix a hole",paths:"Trails, more than one",pause:"Brief stop",peace:"Calm; no war",pearl:"Gem from an oyster",pears:"Green fruits, more than one",phase:"Stage in a process",phone:"Call on it",photo:"Picture from a camera",piano:"Keys and hammers instrument",piece:"Part of a whole",pilot:"Flies a jet",pitch:"Throw a baseball",pizza:"Cheesy Italian pie",place:"Put down; location",plain:"Simple; flat land",plane:"Flies in the sky",plans:"Ideas for the future",plant:"Grows in soil",plate:"Dinner dish",plays:"Acts on stage, or has fun",plaza:"Open town square",point:"Sharp tip; aim a finger",polar:"Of the North or South Pole",pools:"Places to swim",pound:"Hit hard; sixteen ounces",power:"Strength; electricity",press:"Push down on",price:"Cost tag",pride:"Group of lions; self-respect",prime:"Best; like the number seven",print:"Put ink on paper",prior:"Earlier",prize:"Reward for winning",proof:"Evidence",proud:"Pleased with an achievement",prove:"Show to be true",pulse:"Heartbeat you can feel",punch:"Strike with a fist",pupil:"Student; part of the eye",queen:"Female ruler",quest:"Hero's long search",quick:"Fast",quiet:"Not loud",quite:"Fairly; rather",quote:"Repeat someone's words",radar:"Plane-tracking system",radio:"Listen to songs on it",rains:"Falls from clouds, more than one",raise:"Lift up",rally:"Big public gathering",ranch:"Big cattle farm",range:"Stove; span of values",rapid:"Very fast",ratio:"Comparison of two numbers",reach:"Stretch out to touch",react:"Respond to something",ready:"Prepared",realm:"Kingdom",rebel:"One who fights authority",refer:"Point to; mention",relax:"Take it easy",reply:"Answer back",rider:"One on a horse or bike",ridge:"Long mountain top",rifle:"Long gun",right:"Correct; opposite of left",rigid:"Stiff; not bending",rings:"Wedding bands, more than one",rival:"Competitor",river:"Flowing stream to the sea",roads:"Cars drive on them",roast:"Cook in the oven",robot:"Metal machine helper",rocky:"Full of stones",rooms:"Spaces in a house",rough:"Not smooth",round:"Shaped like a ball",route:"Path to a place",royal:"Fit for a king",rules:"Game guidelines",rural:"Of the countryside",salad:"Bowl of leafy greens",sauce:"Goes on pasta",scale:"Weighs you; fish skin",scare:"Frighten",scene:"Part of a play or movie",scope:"Range, or a rifle sight",score:"Points in a game",scout:"Look around ahead of the group",screw:"Twisted fastener",seats:"Chairs, more than one",sense:"Sight or smell",serve:"Dish out food",seven:"Number after six",shade:"Cool shadowy spot",shake:"Wiggle; milk drink",shall:"Will, in formal talk",shape:"Circle or square",share:"Give some to others",sharp:"Pointy and cutting",sheep:"Woolly farm animal",sheet:"Bed cover",shelf:"Book holder on a wall",shell:"Snail's home",shift:"Move; work period",shine:"Glow brightly",ships:"Large sea vessels",shirt:"Top worn with buttons",shock:"Big surprise",shoot:"Fire; take a photo",shops:"Stores, more than one",shore:"Land by the water",short:"Not tall",shout:"Yell loudly",sight:"Ability to see",signs:"Road posts with words",silly:"Goofy",since:"From then until now",sixth:"Number six in line",sixty:"Six tens",skill:"Ability",skirt:"Garment from waist down",sleep:"Rest at night",slice:"Thin piece of cake",slide:"Playground fun",small:"Tiny",smart:"Clever",smell:"Use your nose",smile:"Happy face curve",smoke:"Rises from a fire",snake:"Slithering reptile",solar:"Of the sun",solid:"Not liquid or gas",solve:"Figure out a puzzle",songs:"Tunes you sing",sorry:"Apologetic",sound:"What you hear",south:"Down on a map",space:"Where the stars are",spare:"Extra; save from harm",speak:"Talk",speed:"How fast you go",spell:"Say letters in order; magic charm",spend:"Use your money",spice:"Pepper or cinnamon",spike:"Sharp point",spine:"Backbone",spite:"Mean feeling to hurt",split:"Break in two",spoke:"Talked; bike wheel rod",sport:"Soccer or tennis",squad:"Small team",stack:"Neat pile",staff:"Workers; musical lines",stage:"Where actors perform",stair:"One step of a flight",stake:"Pointed post; wager",stamp:"Goes on an envelope",stand:"Rise to your feet",stare:"Look at long and hard",stars:"Twinkle in the night sky",start:"Begin",state:"Texas or Ohio",steak:"Grilled beef cut",steam:"Hot water vapor",steel:"Strong iron alloy",steep:"Sharply sloped",steer:"Guide a car",stick:"Twig; glue",stiff:"Hard to bend",still:"Not moving",stock:"Shares in a company",stone:"Rock",stood:"Was on your feet",stops:"Ends moving, more than one",store:"Place to shop",storm:"Thunder and lightning",story:"Tale",stove:"Cooking appliance",strap:"Band on a bag",straw:"Sip through it",strip:"Long narrow piece",stuck:"Unable to move free",study:"Do homework",stuff:"Things",style:"Fashion",sugar:"Sweet white crystals",suite:"Set of hotel rooms",sunny:"Bright with daylight",super:"Great; excellent",sweat:"Perspiration",sweet:"Sugary",swept:"Cleaned with a broom",swift:"Quick",swing:"Playground seat on chains",sword:"Blade for a knight",table:"Dinner furniture",tales:"Stories, more than one",taste:"Flavor on the tongue",teach:"Instruct students",teams:"Groups that play together",tenth:"Number ten in line",tests:"School exams",thank:"Say you are grateful to",their:"Belonging to them",theme:"Main idea",there:"Not here",these:"Those ones near us",thick:"Not thin",thief:"One who steals",thing:"An object",think:"Use your brain",third:"Number three in line",those:"The ones over there",three:"Number after two",threw:"Tossed a ball",throw:"Toss",thumb:"Short, fat finger",tiger:"Striped big cat",tight:"Snug; not loose",timer:"Counts down the minutes",times:"Multiplication sign, or hours",tired:"Sleepy",title:"Name of a book",toast:"Browned bread slice",today:"This very day",token:"Coin for an arcade",tooth:"Chewing part in your mouth",topic:"Subject",torch:"Flaming stick",total:"Sum",touch:"Feel with your fingers",tough:"Hard to chew; strong",tower:"Tall narrow building",trace:"Faint sign left behind",track:"Path for a train",trade:"Swap",trail:"Hiking path",train:"Choo-choo on rails",trait:"Personal quality",treat:"Special goodie",trees:"Tall plants with leaves",trend:"Current fashion",trial:"Court case",tribe:"Group of people with one culture",trick:"Magician's act",tried:"Made an attempt",tries:"Attempts, more than one",troop:"Group of soldiers",truck:"Big hauling vehicle",truly:"Sincerely",trunk:"Elephant's nose",trust:"Rely on someone",truth:"Opposite of a lie",tulip:"Spring bulb flower",twice:"Two times",twist:"Turn and wind",uncle:"Your parent's brother",under:"Beneath",union:"Joining; labor group",unite:"Come together",unity:"Being as one",until:"Up to the time of",upper:"Higher",upset:"Sad or tip over",urban:"Of the city",usage:"How a word is used",usual:"Normal",valid:"Legally acceptable",value:"Worth",vapor:"Mist or steam",vault:"Bank's safe room",venue:"Place for an event",verse:"Poem line",video:"Moving pictures",vigor:"Energy and strength",virus:"Germ that gives you a cold",visit:"Drop in on",vital:"Absolutely necessary",vivid:"Bright and lively",vocal:"Of the voice",voice:"What you speak with",voter:"One who casts a ballot",wagon:"Cart with four wheels",waist:"Middle of the body",walls:"Room dividers",waste:"Trash; use badly",watch:"Wrist timepiece",water:"H2O",weigh:"Find how heavy",weird:"Strange",whale:"Huge sea mammal",wheat:"Grain for flour",wheel:"Round part on a car",where:"Asking about a place",which:"Asking about a choice",while:"During; short time",white:"Color of snow",whole:"Entire",whose:"Asking who owns",width:"How wide",wings:"Birds fly with them",woman:"Adult female",words:"Letters that make meaning",works:"Does a job",world:"The whole globe",worry:"Fret",worse:"More bad",worst:"Most bad",worth:"Value",would:"Past form of will",wound:"Injury; coiled up",write:"Put pen to paper",wrong:"Incorrect",yacht:"Fancy sailboat",years:"Twelve months each",young:"Not old",youth:"Early years of life",zebra:"Striped horse-like animal"},ul=kb.split(" "),Ar=new Set(Rb.split(" "));ul.forEach(i=>Ar.add(i));const hs={a:1,b:3,c:3,d:2,e:1,f:4,g:2,h:4,i:1,j:8,k:5,l:1,m:3,n:1,o:1,p:3,q:10,r:1,s:1,t:1,u:1,v:4,w:4,x:8,y:4,z:10},Lu="aaaaaaaaabbccddddeeeeeeeeeeeeffgggghhiiiiiiiiijkllllmmnnnnnnooooooooppqrrrrrrssssttttttuuuuvvwwxyyz",Es=6;function Gh(i){let e=1779033703^i.length;for(let n=0;n<i.length;n++)e=Math.imul(e^i.charCodeAt(n),3432918353),e=e<<13|e>>>19;let t=e>>>0;return()=>{t|=0,t=t+1831565813|0;let n=Math.imul(t^t>>>15,1|t);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}function jl(i,e){const t=i.slice();for(let n=t.length-1;n>0;n--){const s=Math.floor(e()*(n+1));[t[n],t[s]]=[t[s],t[n]]}return t}function Pb(i){return Array.from({length:Es},()=>{let e=!1;return Array.from({length:5},()=>{const t=i();return t<.6?null:t<.82?"DL":t<.93?"TL":e?"DL":(e=!0,"DW")})})}function Vh(i,e=5,t){const n=Gh(i+"|"+e),s=ul[Math.floor(n()*ul.length)],a=t&&/^[a-z]{5}$/.test(t)?t:s,r=[];for(;r.length<e;)r.push(Lu[Math.floor(n()*Lu.length)]);const o=jl([...a,...r],n).map((c,u)=>({id:u,ch:c})),l=Pb(n);return{secret:a,rack:o,pm:l,guesses:[],cur:[],score:0,over:!1,won:!1,message:"Spell a 5-letter word. Free hint below.",tone:"",hints:0,clue:Ob(a),reveals:[]}}const Wh=(i,e)=>i.rack.find(t=>t.id===e),Xh=i=>i.cur.map(e=>Wh(i,e).ch).join("");function Db(i,e){const t=Array(5).fill("miss"),n={};for(let s=0;s<5;s++)i[s]===e[s]?t[s]="hit":n[e[s]]=(n[e[s]]||0)+1;for(let s=0;s<5;s++)t[s]!=="hit"&&n[i[s]]>0&&(t[s]="near",n[i[s]]--);return t}function jh(i,e){let t=0,n=!1;for(let s=0;s<5;s++){let a=hs[i[s]];e[s]==="DL"&&(a*=2),e[s]==="TL"&&(a*=3),e[s]==="DW"&&(n=!0),t+=a}return n?t*2:t}function Lb(i){const e={},t={miss:0,near:1,hit:2};for(const n of i.guesses)for(let s=0;s<5;s++){const a=n.word[s],r=n.res[s];r==="miss"?!i.secret.includes(a)&&!(a in e)&&(e[a]="miss"):(!(a in e)||t[r]>t[e[a]])&&(e[a]=r)}return e}function qh(i,e){i.over||i.cur.length>=5||i.cur.includes(e)||(i.cur.push(e),i.message="",i.tone="")}function Ub(i,e){const t=i.rack.find(n=>n.ch===e&&!i.cur.includes(n.id));t&&qh(i,t.id)}function Yh(i){i.cur.pop(),i.message="",i.tone=""}function Ib(i){i.cur=[],i.message="",i.tone=""}function Nb(i){i.rack=jl(i.rack,Math.random)}function Fb(i,e){if(i.over||i.cur.length!==5)return null;const t=Xh(i);if(!Ar.has(t))return i.message=`${t.toUpperCase()} is not in the word list.`,i.tone="bad",null;const n={word:t,res:Db(t,i.secret),pts:jh(t,i.pm[i.guesses.length]),at:e};i.guesses.push(n),i.score+=n.pts,i.cur=[];const s=Es-i.guesses.length;if(t===i.secret){const a=30*s;i.score+=a,i.over=i.won=!0,i.tone="good",i.message=`Solved! ${n.pts}${a?` + ${a} for plays to spare`:""}.`}else s===0?(i.over=!0,i.tone="bad",i.message=`Out of plays. It was ${i.secret.toUpperCase()}.`):(i.message=`${t.toUpperCase()} scores ${n.pts}. ${s} play${s>1?"s":""} left.`,i.tone="");return n}const Ob=i=>Cb[i]??`It starts with ${i[0].toUpperCase()}.`,ql=2,zb=20,Bb=()=>zb;function Hb(i){if(i.over)return!1;if(i.hints>=ql)return i.message="No more hints for this puzzle.",i.tone="bad",!1;const e=Bb(),t=[0,1,2,3,4].filter(s=>!i.reveals.includes(s)),n=t[Math.floor(Math.random()*t.length)];return i.reveals.push(n),i.message=`Letter ${n+1} is ${i.secret[n].toUpperCase()} (-${e} points).`,i.hints++,i.score=Math.max(0,i.score-e),i.tone="",!0}const Ne={bg:"#120826",empty:"#1e1042",text:"#f2e9ff",dim:"#9d8fc8",good:"#9ff5c7",bad:"#ff8fb0",wood:"#f1dcb0",woodEdge:"#c29a5b",ink:"#2b1b3a",hit:"#27c9a0",hitEdge:"#169378",near:"#f5b83d",nearEdge:"#b8821f",miss:"#3b2f63",missEdge:"#2a2147",DL:"#15667f",TL:"#3b3bb8",DW:"#a3226b"},yt="'Bricolage Grotesque', system-ui, sans-serif",Gb={wood:[Ne.wood,Ne.woodEdge,Ne.ink],hit:[Ne.hit,Ne.hitEdge,"#fff"],near:[Ne.near,Ne.nearEdge,"#2a1d05"],miss:[Ne.miss,Ne.missEdge,"#c9bfe6"]};function Ui(i,e,t,n,s,a){i.beginPath(),i.roundRect(e,t,n,s,a)}function ds(i,e,t,n,s,a,r,o,l={}){const[c,u,h]=Gb[o];i.save(),i.globalAlpha=l.alpha??1;const d=l.scaleY??1;i.translate(e+n/2,t+s/2),i.scale(1,Math.max(.001,d)),i.translate(-(e+n/2),-(t+s/2)),l.glow&&(i.shadowColor=c,i.shadowBlur=10),i.fillStyle=u,Ui(i,e,t+3,n,s-3,6),i.fill(),i.shadowBlur=0,i.fillStyle=c,Ui(i,e,t,n,s-4,6),i.fill(),i.fillStyle=h,i.textAlign="center",i.textBaseline="middle",i.font=`800 ${Math.round(s*.5)}px ${yt}`,i.fillText(a.toUpperCase(),e+n/2,t+(s-4)/2+1),i.font=`700 ${Math.max(8,Math.round(s*.2))}px ${yt}`,i.textAlign="right",i.textBaseline="alphabetic",i.fillText(String(r),e+n-5,t+s-9),i.restore()}function Rr(i,e){const t=i.getContext("2d");if(!t)return null;const n=i.width/e,s=i.height/e;return t.setTransform(1,0,0,1,0,0),t.clearRect(0,0,i.width,i.height),t.setTransform(e,0,0,e,0,0),t.fillStyle=Ne.bg,t.fillRect(0,0,n,s),{ctx:t,W:n,H:s}}const Ti=16,ct=56,Jn=8,Qa=Ti*2+5*ct+4*Jn,Yl=Ti+Es*ct+(Es-1)*Jn+84,Uu=90,Iu=360;function Vb(i){let e=()=>{},t=0;const n=o=>i().guesses.some(l=>o-l.at<4*Uu+Iu+40),s=new fa({mode:"world",paint:(o,{dpr:l,glow:c})=>{const u=Rr(o,l);if(!u)return;const{ctx:h}=u,d=i(),p=performance.now();for(let y=0;y<Es;y++){const m=Ti+y*(ct+Jn),f=d.guesses[y],E=y===d.guesses.length&&!d.over;for(let S=0;S<5;S++){const v=Ti+S*(ct+Jn),P=d.pm[y][S];if(h.fillStyle=P?Ne[P]:Ne.empty,Ui(h,v,m,ct,ct,6),h.fill(),f){const A=(p-f.at-S*Uu)/Iu,T=f.word[S];A<0?ds(h,v,m,ct,ct,T,hs[T],"wood"):A<1?ds(h,v,m,ct,ct,T,hs[T],A<.5?"wood":f.res[S],{scaleY:Math.abs(Math.cos(Math.PI*A))}):ds(h,v,m,ct,ct,T,hs[T],f.res[S],{glow:c&&f.res[S]==="hit"})}else if(E&&d.cur[S]!==void 0){const A=Wh(d,d.cur[S]).ch;ds(h,v,m,ct,ct,A,hs[A],"wood")}(f||E&&d.cur[S]!==void 0)&&P?(h.fillStyle=Ne[P],Ui(h,v+3,m+3,20,12,3),h.fill(),h.fillStyle="#fff",h.font=`700 8px ${yt}`,h.textAlign="center",h.textBaseline="middle",h.fillText(P,v+13,m+9.5)):!f&&!(E&&d.cur[S]!==void 0)&&P&&(h.fillStyle="#fff",h.globalAlpha=.9,h.font=`700 10px ${yt}`,h.textAlign="center",h.textBaseline="alphabetic",h.fillText(P,v+ct/2,m+ct-8),h.globalAlpha=1)}}if(!d.over)for(const y of d.reveals){const m=Ti+y*(ct+Jn),f=Ti+d.guesses.length*(ct+Jn);d.cur[y]===void 0&&(h.strokeStyle=Ne.good,h.lineWidth=2,h.setLineDash([5,4]),Ui(h,m+1,f+1,ct-2,ct-2,6),h.stroke(),h.setLineDash([]),h.fillStyle=Ne.good,h.globalAlpha=.55,h.font=`800 28px ${yt}`,h.textAlign="center",h.textBaseline="middle",h.fillText(d.secret[y].toUpperCase(),m+ct/2,f+ct/2+1),h.globalAlpha=1)}const g=Ti+Es*(ct+Jn)-Jn+26;h.textAlign="center",h.textBaseline="middle",h.font=`500 14px ${yt}`,h.fillStyle=d.tone==="good"?Ne.good:d.tone==="bad"?Ne.bad:Ne.dim,h.fillText(d.message,Qa/2,g),d.clue&&(h.fillStyle=Ne.wood,h.font=`500 13px ${yt}`,h.fillText(`Hint: ${d.clue}`,Qa/2,g+26)),!d.over&&d.hints<ql&&(h.fillStyle=Ne.dim,h.globalAlpha=.7,h.font=`500 12px ${yt}`,h.fillText("Still stuck? HINT reveals a letter (-20).",Qa/2,g+46),h.globalAlpha=1)}}),a=()=>{e(),t=n(performance.now())?requestAnimationFrame(a):0},r=Tr(s,Qa,Yl,{attach:o=>{e=o},dispose:()=>{cancelAnimationFrame(t),e=()=>{},s.dispose()}});return r.redraw=()=>{e(),!t&&n(performance.now())&&(t=requestAnimationFrame(a))},r}const rs=1600,Wb=24,Xb=14,Nu=3,ho=-60,jb=-1.7,qb=2.6,$h=459791;function Yb(i,e={}){const t=!!e.reduceMotion,n=new Ri;n.name="tilewise-backdrop",i.add(n),i.fog=new Tl($h,8,55);const s=new Float32Array(rs*3),a=new Float32Array(rs*3),r=new Float32Array(rs*6),o=[new Ge("#ffffff"),new Ge("#ff9ee6"),new Ge("#ffd7a0"),new Ge("#9fe8ff")],l=(A,T)=>{s[A*3]=(Math.random()*2-1)*Wb,s[A*3+1]=(Math.random()*2-1)*Xb,s[A*3+2]=T?ho+Math.random()*(Nu-ho):ho};for(let A=0;A<rs;A++){l(A,!0);const T=o[Math.floor(Math.random()*o.length)],k=.45+Math.random()*.55;a[A*3]=T.r*k,a[A*3+1]=T.g*k,a[A*3+2]=T.b*k}const c=new Jt;c.setAttribute("position",new Xt(s,3)),c.setAttribute("color",new Xt(a,3));const u=(()=>{const A=document.createElement("canvas");A.width=A.height=64;const T=A.getContext("2d"),k=T.createRadialGradient(32,32,0,32,32,32);return k.addColorStop(0,"rgba(255,255,255,1)"),k.addColorStop(.3,"rgba(255,255,255,0.9)"),k.addColorStop(.6,"rgba(255,255,255,0.25)"),k.addColorStop(1,"rgba(255,255,255,0)"),T.fillStyle=k,T.fillRect(0,0,64,64),new ri(A)})(),h=new Pv(c,new vh({size:.16,map:u,vertexColors:!0,transparent:!0,depthWrite:!1,blending:hr,sizeAttenuation:!0,fog:!1}));h.frustumCulled=!1,n.add(h);const d=new Jt;d.setAttribute("position",new Xt(r,3));const p=new yh(d,new Al({color:16762096,transparent:!0,opacity:0,depthWrite:!1,blending:hr,fog:!1}));p.frustumCulled=!1,p.visible=!1,n.add(p);const g=(A,T,k,w)=>{const x=new Lv(120,120,k,w),R=x.material;return R.transparent=!0,R.opacity=T,R.depthWrite=!1,x.position.set(0,A,-40),n.add(x),x},y=g(jb,.7,16735435,14036639),m=g(qb,.3,10124287,5980112);let f=0,E=0,S=0,v=0;const P=t?.12:1.1;return{update(A){S+=(v-S)*(1-Math.exp(-A*3)),E*=Math.exp(-A*2.5);const k=(P+E*7+S*38)*A;for(let x=0;x<rs;x++)s[x*3+2]+=k,s[x*3+2]>Nu&&l(x,!1);c.attributes.position.needsUpdate=!0;const w=S>.03;if(p.visible=w,w){const x=.1+S*3.2;for(let R=0;R<rs;R++){const G=s[R*3],F=s[R*3+1],j=s[R*3+2];r[R*6]=G,r[R*6+1]=F,r[R*6+2]=j,r[R*6+3]=G,r[R*6+4]=F,r[R*6+5]=j-x}d.attributes.position.needsUpdate=!0,p.material.opacity=Math.min(.9,S)}f=(f+k)%1,y.position.z=-40+f,m.position.z=-40+f},pulse(A=1){t||(E=Math.min(3,E+A))},warp(A){v=A&&!t?1:0},get warping(){return v>0},dispose(){i.remove(n),c.dispose(),d.dispose(),u.dispose(),i.fog=null}}}const hl=344,$l=740,gn=18,bi={x:gn,y:$l-gn-40,w:hl-2*gn,h:40};function $b(i,e,t){const n=[];let s="";for(const a of e.split(" ")){const r=s?`${s} ${a}`:a;i.measureText(r).width>t&&s?(n.push(s),s=a):s=r}return s&&n.push(s),n}function Kb(i){let e=()=>{},t=!1;const n=new fa({mode:"world",paint:(r,{dpr:o})=>{const l=Rr(r,o);if(!l)return;const{ctx:c}=l;let u=gn;const h=y=>{c.fillStyle=Ne.wood,c.font=`800 13px ${yt}`,c.textAlign="left",c.textBaseline="alphabetic",c.fillText(y,gn,u+12),u+=22},d=(y,m=Ne.text)=>{c.fillStyle=m,c.font=`500 13px ${yt}`,c.textAlign="left",c.textBaseline="alphabetic";for(const f of $b(c,y,hl-2*gn))c.fillText(f,gn,u+12),u+=18;u+=8};c.fillStyle=Ne.text,c.font=`800 24px ${yt}`,c.textAlign="left",c.textBaseline="alphabetic",c.fillText("How to win",gn,u+22),u+=38,h("THE GOAL"),d("A secret 5-letter word is hiding in your rack, and in today’s news: it is the blank in one of the headlines under IN THE NEWS. The rack holds its five letters plus a few extras that are NOT in it. Find the word in 6 plays."),h("EACH PLAY"),d("Tap tiles (or type) to spell any real 5-letter word from the rack, then press PLAY. Every tile of your word comes back coloured:");const p=[["S","hit","right letter, right spot"],["T","near","in the word, wrong spot"],["Z","miss","not in the word"]];for(const[y,m,f]of p)ds(c,gn,u,30,30,y,1,m),c.fillStyle=Ne.text,c.font=`500 13px ${yt}`,c.textAlign="left",c.textBaseline="middle",c.fillText(f,gn+42,u+14),u+=36;u+=4,d("Use the colours to work out the secret word, then play it. You win when all five tiles are green."),h("POINTS"),d("Every play scores its tile values, like Scrabble. Premium squares are scattered at random across the board, and your word scores on the row you play it: DL doubles a letter, TL triples it, DW doubles the word. Win early for +30 per unused play."),h("STUCK?"),d("You start with a free hint: the clue under the board. Still stuck? Press HINT to reveal a letter in its spot (-20 points each, up to two).",Ne.good);const g=bi;c.fillStyle=t?"#f2dfb4":Ne.wood,Ui(c,g.x,g.y,g.w,g.h,8),c.fill(),c.fillStyle=Ne.ink,c.font=`800 14px ${yt}`,c.textAlign="center",c.textBaseline="middle",c.fillText("START PLAYING",g.x+g.w/2,g.y+g.h/2+1)}}),s=(r,o)=>r>=bi.x&&r<=bi.x+bi.w&&o>=bi.y&&o<=bi.y+bi.h,a=Tr(n,hl,$l,{attach:r=>{e=r},dispose:()=>{e=()=>{},n.dispose()}});return a.pointer=r=>{if(r.kind==="leave")return t&&(t=!1,e()),null;if(r.x<0)return null;const o=s(r.x,r.y);return r.kind==="move"?(o!==t&&(t=o,e()),o?"pointer":null):r.kind==="click"&&o?(i(),"pointer"):null},a}async function Zb(i=new Date,e=4500,t=fetch){const n=i.getUTCFullYear(),s=String(i.getUTCMonth()+1).padStart(2,"0"),a=String(i.getUTCDate()).padStart(2,"0"),r=new AbortController,o=setTimeout(()=>r.abort(),e);try{const l=await t(`https://en.wikipedia.org/api/rest_v1/feed/featured/${n}/${s}/${a}`,{signal:r.signal,headers:{Accept:"application/json"}});if(!l.ok)throw new Error(`news feed HTTP ${l.status}`);return Jb(await l.json())}finally{clearTimeout(o)}}function Jb(i){const e=i==null?void 0:i.news;if(!Array.isArray(e))throw new Error("news feed has no stories");const t=e.map(n=>Qb(typeof(n==null?void 0:n.story)=="string"?n.story:"")).filter(n=>n.length>12);if(!t.length)throw new Error("news feed has no usable stories");return t}function Qb(i){return i.replace(/<[^>]*>/g,"").replace(/&nbsp;/g," ").replace(/&amp;/g,"&").replace(/&quot;/g,'"').replace(/&#0?39;|&apos;/g,"'").replace(/&lt;/g,"<").replace(/&gt;/g,">").replace(/&#(\d+);/g,(e,t)=>String.fromCharCode(Number(t))).replace(/\s+/g," ").replace(/\s+([,.;:!?])/g,"$1").trim()}const ex=new Set("about above after again their there these those where which while would could other under until since still might shall every being among along often first third whose whom whole today three seven eight its than then them they were what when will with have from into over also each both such very least large small early later newly other others times years month weeks right going taken makes made".split(" "));function tx(i,e){const t=new Set,n=[];return i.forEach((s,a)=>{for(const r of s.match(/[A-Za-z]+/g)??[]){if(r.length!==5)continue;const o=r.toLowerCase();t.has(o)||ex.has(o)||!e.has(o)||(t.add(o),n.push({word:o,story:a}))}}),n}function nx(i,e){return i.replace(new RegExp(`\\b${e}\\b`,"gi"),"_____")}const er=344,dl=360,mn=16;function Fu(i,e,t){const n=[];let s="";for(const a of e.split(" ")){const r=s?`${s} ${a}`:a;i.measureText(r).width>t&&s?(n.push(s),s=a):s=r}return s&&n.push(s),n}function ix(i){let e=()=>{};const t=new fa({mode:"world",paint:(s,{dpr:a})=>{const r=Rr(s,a);if(!r)return;const{ctx:o}=r,l=i();let c=mn;if(o.textBaseline="alphabetic",o.textAlign="left",o.fillStyle=Ne.wood,o.font=`800 13px ${yt}`,o.fillText("TODAY’S HEADLINES",mn,c+12),c+=24,!l.stories.length){o.fillStyle=Ne.dim,o.font=`500 13px ${yt}`;for(const u of Fu(o,l.status,er-2*mn))o.fillText(u,mn,c+13),c+=19;return}o.fillStyle=Ne.dim,o.font=`500 12px ${yt}`,o.fillText(l.story<0?"Today’s news (this puzzle is from the word list).":l.over?l.won?"Solved: here is where the word came from.":"Out of plays: here is where the word came from.":"The secret word is the blank in one of these.",mn,c+10),c+=24,l.stories.forEach((u,h)=>{const d=h===l.story;o.font=`${d?600:500} 13px ${yt}`;const p=d?l.over?u:nx(u,l.secret):u,g=Fu(o,p,er-2*mn-14),y=g.length*18;d&&(o.fillStyle=l.over?l.won?Ne.hit:Ne.bad:Ne.near,o.fillRect(mn,c+1,3,y)),g.forEach((m,f)=>{o.fillStyle=d?Ne.text:Ne.dim,o.fillText(m,mn+12,c+13+f*18)}),d&&l.over&&(o.fillStyle=l.won?Ne.good:Ne.bad,o.font=`800 12px ${yt}`,o.fillText(l.secret.toUpperCase(),er-mn-o.measureText(l.secret.toUpperCase()).width,c+13+g.length*18+2),c+=18),c+=y+12}),o.fillStyle=Ne.dim,o.globalAlpha=.6,o.font=`500 10px ${yt}`,o.fillText("via Wikipedia · In the news",mn,dl-10),o.globalAlpha=1}}),n=Tr(t,er,dl,{attach:s=>{e=s},dispose:()=>{e=()=>{},t.dispose()}});return n.redraw=()=>e(),n}const xi=16,tr=8,Ou=36,aa=344;function fl(i){const e=i.rack.length,t=Math.ceil(e/2),n=Math.min(56,Math.floor((aa-2*xi-(t-1)*tr)/t)),s=i.rack.map((u,h)=>({id:u.id,x:xi+h%t*(n+tr),y:xi+Math.floor(h/t)*(n+tr),w:n,h:n})),a=xi+2*n+tr+14,r=6,o=(aa-2*xi-4*r)/5,c=["play","undo","clear","shuffle","hint"].map((u,h)=>({name:u,x:xi+h*(o+r),y:a,w:o,h:Ou}));return{tiles:s,btns:c,height:a+Ou+xi}}const zu=i=>fl(i).height;function sx(i,e){let t=()=>{},n=null;const s=l=>l?l.type==="tile"?`t${l.id}`:l.name:null,a=(l,c)=>{const u=fl(i()),h=i();for(const d of u.tiles)if(l>=d.x&&l<=d.x+d.w&&c>=d.y&&c<=d.y+d.h&&!h.cur.includes(d.id)&&!h.over)return{type:"tile",id:d.id};for(const d of u.btns)if(l>=d.x&&l<=d.x+d.w&&c>=d.y&&c<=d.y+d.h)return{type:"btn",name:d.name};return null},r=new fa({mode:"world",paint:(l,{dpr:c})=>{const u=Rr(l,c);if(!u)return;const{ctx:h}=u,d=i(),p=fl(d),g=Lb(d);for(const m of p.tiles){const f=d.rack.find(v=>v.id===m.id).ch,E=g[f]??"wood",S=d.cur.includes(m.id);ds(h,m.x,m.y-(n===`t${m.id}`?3:0),m.w,m.h,f,hs[f],E,{alpha:S?.22:1})}const y={play:d.over?"NEW":"PLAY",undo:"UNDO",clear:"CLEAR",shuffle:"SHUFFLE",hint:"HINT"};for(const m of p.btns){const f=m.name==="play"?d.over||d.cur.length===5:m.name==="shuffle"?!d.over:m.name==="hint"?!d.over&&d.hints<ql:!d.over&&d.cur.length>0,E=m.name==="play";h.globalAlpha=f?1:.35,h.fillStyle=E?Ne.wood:n===m.name&&f?"#4a2d8c":"#2e1a63",Ui(h,m.x,m.y,m.w,m.h,8),h.fill(),h.fillStyle=E?Ne.ink:Ne.text,h.font=`700 11px ${yt}`,h.textAlign="center",h.textBaseline="middle",h.fillText(y[m.name],m.x+m.w/2,m.y+m.h/2+1),h.globalAlpha=1}}}),o=Tr(r,aa,zu(i()),{attach:l=>{t=l},dispose:()=>{t=()=>{},r.dispose()}});return o.pointer=l=>{if(l.kind==="leave")return n&&(n=null,t()),null;if(l.x<0)return null;const c=a(l.x,l.y);return l.kind==="move"?(s(c)!==n&&(n=s(c),t()),c?"pointer":null):l.kind==="click"&&c?(e(c),"pointer"):null},o.redraw=()=>{o.height=zu(i()),t()},o}const li=new URLSearchParams(location.search),ax=Number(li.get("curv")??18),rx=Number(li.get("decoys")??5);let Kh=li.get("seed")??new Date().toISOString().slice(0,10);const Zh=li.get("news")==="1"||li.get("news")!=="0"&&!li.has("seed"),ox=new Date().toISOString().slice(0,10);let Ci=[],ii=[],Kl=0,ra=-1,Zs=Zh?"Loading today’s headlines…":"Headlines are off for this fixed puzzle (?seed= / ?news=0).";function Zl(i){return ra=i?i.story:-1,Vh(Kh,rx,i==null?void 0:i.word)}let je=Zl(void 0),Kt=[],cr=0,br=1;const lx=Number(li.get("winms")??3600),Jh=Vb(()=>je),pl=sx(()=>je,id),cx=Kb(()=>nd()),Js=ix(()=>({stories:Ci,story:ra,secret:je.secret,over:je.over,won:je.won,status:Zs}));cl.synthwave={bg:"#120826",text:"#f2e9ff",border:"#4a2b86",accent:"#ff5ccb",rowAlt:"rgba(255,92,203,0.05)",levelInfo:"#b79bff",levelWarn:"#f5b83d",levelError:"#ff8fb0",levelDebug:"#7d6aa8",levelSuccess:"#7dffc4",timestamp:"#8c78c0"};const xr=Ab({width:aa,height:300,entries:Kt,theme:"synthwave",formatTs:i=>typeof i=="number"?`#${i}`:String(i)}),ft=new o_({container:document.getElementById("stage"),controls:(i,e)=>{const t=new Nv(i,e);return t.enableRotate=!1,t.enablePan=!1,t.zoomToCursor=!0,t.minDistance=.9,t.maxDistance=12,t.zoomSpeed=.8,t},cameraPosition:[0,0,5.2],background:$h,barStyle:"cockpit",barColors:{bg:"#10062a",bgFocused:"#1a0b3d",line:"#4a2b86",lineFocused:"#ff5ccb",text:"#b79bff",textFocused:"#f2e9ff",box:"#4a2b86",boxFocused:"#7a52d6",accent:"#ff5ccb",accentText:"#fff0fb",title:"#ff9ee6",titleFocused:"#ffd0f4"},displayMenu:!0,onPanelActivate:i=>tc(i),onPanelControl:(i,e)=>ed(i,e)}),ma={curvature:ax},ga="#7a3fd0",Jl=.35,Ql=aa/360+.14,ec=Jl+Yl/720;ft.addPanel({id:"board",title:"Tilewise",content:Jh,position:[0,Jl,0],look:ma,border:ga,controls:["maximize"]});ft.addPanel({id:"help",title:"How to win",content:cx,position:[-Ql,ec-$l/720,0],look:ma,border:ga,controls:["maximize"]});ft.addPanel({id:"rack",title:"Rack",content:pl,position:[0,Jl-Yl/720-.1-pl.height/720,0],look:ma,border:ga,controls:["maximize"]});ft.addPanel({id:"log",title:"Plays",content:xr,position:[Ql,ec-300/720,0],look:ma,border:ga,controls:["maximize"]});ft.addPanel({id:"news",title:"In the news",content:Js,position:[Ql,ec-300/360-.1-dl/720,0],look:ma,border:ga,controls:["maximize"]});const ux=matchMedia("(prefers-reduced-motion: reduce)").matches,Ii=Yb(ft.scene,{reduceMotion:ux});let Bu=performance.now();const Qh=i=>{Ii.update(Math.min(.05,(i-Bu)/1e3)),Bu=i,ft.invalidate(),requestAnimationFrame(Qh)};requestAnimationFrame(Qh);let kt=null;function tc(i){if((kt==null?void 0:kt.id)===i){nc();return}const e=ft.facingPose(i,{margin:.04});e&&(kt={id:i,back:(kt==null?void 0:kt.back)??ft.getCameraPose()},ft.flyTo(e,700))}function ed(i,e){e==="maximize"&&tc(i)}function nc(){if(!kt)return;const i=kt.back;kt=null,ft.flyTo(i,700)}const kr=()=>{kt=null;const i=ft.framePose(["board","rack"],{margin:.14});i&&ft.flyTo(i,700)},td=()=>{kt=null;const i=ft.framePose(void 0,{margin:.1});i&&ft.flyTo(i,900)},hx=li.get("skip")==="1";function nd(){kr()}if(hx)nd();else{const i=ft.facingPose("help",{margin:.1});i&&ft.flyTo(i,700)}function Ts(){Jh.redraw(),pl.redraw(),Js.redraw()}function ic(){if(je.over){As();return}const i=Fb(je,performance.now());if(i){if(cr++,Kt=[...Kt,{ts:cr,level:je.won?"success":je.over?"error":"info",text:`${i.word.toUpperCase()}  +${i.pts}   ${i.res.map(e=>e==="hit"?"■":e==="near"?"◧":"□").join("")}`}],xr.update({entries:Kt}),Ii.pulse(),je.won){const e=je;Ii.warp(!0),setTimeout(()=>{Ii.warp(!1),je===e&&(dx()?fx():As())},lx)}if(je.over&&ra>=0&&(Kt=[...Kt,{ts:cr,level:"info",text:`${je.secret.toUpperCase()} — ${Ci[ra]}`}],xr.update({entries:Kt})),je.over&&!je.won){const e=je;setTimeout(()=>{je===e&&kr()},1400)}}Ts()}const sc=document.getElementById("play-again"),dx=()=>matchMedia("(max-width: 720px)").matches;function fx(){kt=null;const i=ft.framePose(["log","news"],{margin:.12});i&&ft.flyTo(i,900),sc.hidden=!1}sc.addEventListener("click",()=>As());function As(){sc.hidden=!0,Kh=`${Date.now()}-${Math.random()}`,je=Zl(ii.length?ii[Kl++%ii.length]:void 0),br++,cr=0,Kt=[...Kt,{ts:"··",level:"debug",text:`—— round ${br} ——`}],xr.update({entries:Kt}),Ii.warp(!1),Ts(),kr()}function id(i){if(i.type==="tile")qh(je,i.id);else{if(i.name==="play")return ic();i.name==="undo"?Yh(je):i.name==="clear"?Ib(je):i.name==="hint"?Hb(je):Nb(je)}Ts()}const ml=document.getElementById("menu-btn"),zi=document.getElementById("menu-list"),sd=()=>[...zi.querySelectorAll("button")];function oa(i,e=!1){var t;zi.hidden=!i,ml.setAttribute("aria-expanded",String(i)),i?(t=sd()[0])==null||t.focus():e&&ml.focus()}function px(){kt=null;const i=ft.facingPose("help",{margin:.1});i&&ft.flyTo(i,800)}function mx(){Kt=[],br=0,Kl=0,As()}const ur={play:kr,wall:td,rules:px,new:As,restart:mx};ml.addEventListener("click",()=>oa(zi.hidden));zi.addEventListener("click",i=>{var t,n;const e=(t=i.target.closest("[data-act]"))==null?void 0:t.dataset.act;e&&(oa(!1,!0),(n=ur[e])==null||n.call(ur))});document.addEventListener("pointerdown",i=>{!zi.hidden&&!i.target.closest("#menu")&&oa(!1)},!0);window.addEventListener("keydown",i=>{var e,t,n;if(!(i.metaKey||i.ctrlKey||i.altKey)){if((t=(e=i.target)==null?void 0:e.closest)!=null&&t.call(e,"#menu")){if(i.key==="Escape")oa(!1,!0),i.preventDefault();else if(i.key==="ArrowDown"||i.key==="ArrowUp"){const s=sd(),a=s.indexOf(document.activeElement);i.preventDefault(),zi.hidden||(n=s[(a+(i.key==="ArrowDown"?1:s.length-1))%s.length])==null||n.focus()}return}if(i.key==="Escape"&&!zi.hidden){oa(!1);return}i.key==="Escape"?kt?nc():td():i.key==="Enter"?(i.preventDefault(),ic()):i.key==="Backspace"?(Yh(je),Ts()):/^[a-z]$/i.test(i.key)&&!je.over&&(Ub(je,i.key.toLowerCase()),Ts())}});async function gx(i){try{if(Ci=await Zb(new Date,4500,i),ii=jl(tx(Ci,Ar),Gh(`news|${ox}`)),Zs="",!ii.length){Zs="No usable words in today’s headlines — playing with the built-in word list.",Ci=[],Js.redraw();return}!je.guesses.length&&!je.cur.length&&!je.hints?(je=Zl(ii[Kl++%ii.length]),Ts()):Js.redraw()}catch(e){Zs="Couldn’t reach today’s headlines — playing with the built-in word list.",Ci=[],Js.redraw(),console.info("tilewise: headlines unavailable",e)}}Zh&&gx();window.__tilewise={stage:ft,backdrop:Ii,menu:ur,get entries(){return Kt},get round(){return br},get warping(){return Ii.warping},rules:{scoreWord:jh,VALID:Ar,newGame:Vh},onControl:ed,facePanel:tc,goBack:nc,get faced(){return kt},get game(){return je},onAction:id,doPlay:ic,newPuzzle:As,curWord:()=>Xh(je),get story(){return ra},get stories(){return Ci},get pool(){return ii},get newsStatus(){return Zs}};
