var Ch=Object.defineProperty;var Ph=(i,e,t)=>e in i?Ch(i,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):i[e]=t;var se=(i,e,t)=>Ph(i,typeof e!="symbol"?e+"":e,t);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const uo="170",Xi={ROTATE:0,DOLLY:1,PAN:2},Gi={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},kh=0,Go=1,Dh=2,yc=1,Lh=2,An=3,Un=0,Bt=1,yn=2,Kn=0,ji=1,xs=2,Vo=3,Wo=4,Uh=5,di=100,Ih=101,Nh=102,Fh=103,Oh=104,zh=200,Bh=201,Hh=202,Gh=203,xa=204,wa=205,Vh=206,Wh=207,Xh=208,jh=209,qh=210,Yh=211,$h=212,Kh=213,Zh=214,Sa=0,Ma=1,Ea=2,$i=3,Ta=4,Aa=5,Ra=6,Ca=7,_c=0,Jh=1,Qh=2,Zn=0,eu=1,tu=2,nu=3,iu=4,su=5,ru=6,au=7,vc=300,Ki=301,Zi=302,Pa=303,ka=304,Dr=306,Da=1e3,pi=1001,La=1002,ln=1003,ou=1004,Is=1005,Kt=1006,Or=1007,qn=1008,In=1009,bc=1010,xc=1011,ws=1012,fo=1013,_i=1014,Pn=1015,Rs=1016,po=1017,mo=1018,Ji=1020,wc=35902,Sc=1021,Mc=1022,an=1023,Ec=1024,Tc=1025,qi=1026,Qi=1027,Ac=1028,go=1029,Rc=1030,yo=1031,_o=1033,gr=33776,yr=33777,_r=33778,vr=33779,Ua=35840,Ia=35841,Na=35842,Fa=35843,Oa=36196,za=37492,Ba=37496,Ha=37808,Ga=37809,Va=37810,Wa=37811,Xa=37812,ja=37813,qa=37814,Ya=37815,$a=37816,Ka=37817,Za=37818,Ja=37819,Qa=37820,eo=37821,br=36492,to=36494,no=36495,Cc=36283,io=36284,so=36285,ro=36286,lu=3200,cu=3201,hu=0,uu=1,jn="",St="srgb",ts="srgb-linear",Lr="linear",et="srgb",Si=7680,Xo=519,du=512,fu=513,pu=514,Pc=515,mu=516,gu=517,yu=518,_u=519,jo=35044,qo="300 es",kn=2e3,Sr=2001;class xi{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const s=this._listeners[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const n=this._listeners[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}}const Et=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Yo=1234567;const vs=Math.PI/180,Ss=180/Math.PI;function ns(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Et[i&255]+Et[i>>8&255]+Et[i>>16&255]+Et[i>>24&255]+"-"+Et[e&255]+Et[e>>8&255]+"-"+Et[e>>16&15|64]+Et[e>>24&255]+"-"+Et[t&63|128]+Et[t>>8&255]+"-"+Et[t>>16&255]+Et[t>>24&255]+Et[n&255]+Et[n>>8&255]+Et[n>>16&255]+Et[n>>24&255]).toLowerCase()}function Rt(i,e,t){return Math.max(e,Math.min(t,i))}function vo(i,e){return(i%e+e)%e}function vu(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function bu(i,e,t){return i!==e?(t-i)/(e-i):0}function bs(i,e,t){return(1-t)*i+t*e}function xu(i,e,t,n){return bs(i,e,1-Math.exp(-t*n))}function wu(i,e=1){return e-Math.abs(vo(i,e*2)-e)}function Su(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Mu(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Eu(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Tu(i,e){return i+Math.random()*(e-i)}function Au(i){return i*(.5-Math.random())}function Ru(i){i!==void 0&&(Yo=i);let e=Yo+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Cu(i){return i*vs}function Pu(i){return i*Ss}function ku(i){return(i&i-1)===0&&i!==0}function Du(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Lu(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Uu(i,e,t,n,s){const r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),h=a((e+n)/2),u=r((e-n)/2),f=a((e-n)/2),d=r((n-e)/2),g=a((n-e)/2);switch(s){case"XYX":i.set(o*h,l*u,l*f,o*c);break;case"YZY":i.set(l*f,o*h,l*u,o*c);break;case"ZXZ":i.set(l*u,l*f,o*h,o*c);break;case"XZX":i.set(o*h,l*g,l*d,o*c);break;case"YXY":i.set(l*d,o*h,l*g,o*c);break;case"ZYZ":i.set(l*g,l*d,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Hi(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function kt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const ao={DEG2RAD:vs,RAD2DEG:Ss,generateUUID:ns,clamp:Rt,euclideanModulo:vo,mapLinear:vu,inverseLerp:bu,lerp:bs,damp:xu,pingpong:wu,smoothstep:Su,smootherstep:Mu,randInt:Eu,randFloat:Tu,randFloatSpread:Au,seededRandom:Ru,degToRad:Cu,radToDeg:Pu,isPowerOfTwo:ku,ceilPowerOfTwo:Du,floorPowerOfTwo:Lu,setQuaternionFromProperEuler:Uu,normalize:kt,denormalize:Hi};class Oe{constructor(e=0,t=0){Oe.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Rt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ie{constructor(e,t,n,s,r,a,o,l,c){Ie.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){const h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],g=n[8],y=s[0],m=s[3],p=s[6],M=s[1],T=s[4],v=s[7],O=s[2],R=s[5],A=s[8];return r[0]=a*y+o*M+l*O,r[3]=a*m+o*T+l*R,r[6]=a*p+o*v+l*A,r[1]=c*y+h*M+u*O,r[4]=c*m+h*T+u*R,r[7]=c*p+h*v+u*A,r[2]=f*y+d*M+g*O,r[5]=f*m+d*T+g*R,r[8]=f*p+d*v+g*A,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,f=o*l-h*r,d=c*r-a*l,g=t*u+n*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const y=1/g;return e[0]=u*y,e[1]=(s*c-h*n)*y,e[2]=(o*n-s*a)*y,e[3]=f*y,e[4]=(h*t-s*l)*y,e[5]=(s*r-o*t)*y,e[6]=d*y,e[7]=(n*l-c*t)*y,e[8]=(a*t-n*r)*y,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(zr.makeScale(e,t)),this}rotate(e){return this.premultiply(zr.makeRotation(-e)),this}translate(e,t){return this.premultiply(zr.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const zr=new Ie;function kc(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Mr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Iu(){const i=Mr("canvas");return i.style.display="block",i}const $o={};function gs(i){i in $o||($o[i]=!0,console.warn(i))}function Nu(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function Fu(i){const e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Ou(i){const e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const qe={enabled:!0,workingColorSpace:ts,spaces:{},convert:function(i,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===et&&(i.r=Dn(i.r),i.g=Dn(i.g),i.b=Dn(i.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(i.applyMatrix3(this.spaces[e].toXYZ),i.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===et&&(i.r=Yi(i.r),i.g=Yi(i.g),i.b=Yi(i.b))),i},fromWorkingColorSpace:function(i,e){return this.convert(i,this.workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===jn?Lr:this.spaces[i].transfer},getLuminanceCoefficients:function(i,e=this.workingColorSpace){return i.fromArray(this.spaces[e].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,e,t){return i.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Dn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Yi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}const Ko=[.64,.33,.3,.6,.15,.06],Zo=[.2126,.7152,.0722],Jo=[.3127,.329],Qo=new Ie().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),el=new Ie().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);qe.define({[ts]:{primaries:Ko,whitePoint:Jo,transfer:Lr,toXYZ:Qo,fromXYZ:el,luminanceCoefficients:Zo,workingColorSpaceConfig:{unpackColorSpace:St},outputColorSpaceConfig:{drawingBufferColorSpace:St}},[St]:{primaries:Ko,whitePoint:Jo,transfer:et,toXYZ:Qo,fromXYZ:el,luminanceCoefficients:Zo,outputColorSpaceConfig:{drawingBufferColorSpace:St}}});let Mi;class zu{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Mi===void 0&&(Mi=Mr("canvas")),Mi.width=e.width,Mi.height=e.height;const n=Mi.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Mi}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Mr("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Dn(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Dn(t[n]/255)*255):t[n]=Dn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Bu=0;class Dc{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Bu++}),this.uuid=ns(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Br(s[a].image)):r.push(Br(s[a]))}else r=Br(s);n.url=r}return t||(e.images[this.uuid]=n),n}}function Br(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?zu.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Hu=0;class It extends xi{constructor(e=It.DEFAULT_IMAGE,t=It.DEFAULT_MAPPING,n=pi,s=pi,r=Kt,a=qn,o=an,l=In,c=It.DEFAULT_ANISOTROPY,h=jn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Hu++}),this.uuid=ns(),this.name="",this.source=new Dc(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Oe(0,0),this.repeat=new Oe(1,1),this.center=new Oe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ie,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==vc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Da:e.x=e.x-Math.floor(e.x);break;case pi:e.x=e.x<0?0:1;break;case La:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Da:e.y=e.y-Math.floor(e.y);break;case pi:e.y=e.y<0?0:1;break;case La:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}It.DEFAULT_IMAGE=null;It.DEFAULT_MAPPING=vc;It.DEFAULT_ANISOTROPY=1;class mt{constructor(e=0,t=0,n=0,s=1){mt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r;const l=e.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],g=l[9],y=l[2],m=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-y)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+y)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const T=(c+1)/2,v=(d+1)/2,O=(p+1)/2,R=(h+f)/4,A=(u+y)/4,P=(g+m)/4;return T>v&&T>O?T<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(T),s=R/n,r=A/n):v>O?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=R/s,r=P/s):O<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(O),n=A/r,s=P/r),this.set(n,s,r,t),this}let M=Math.sqrt((m-g)*(m-g)+(u-y)*(u-y)+(f-h)*(f-h));return Math.abs(M)<.001&&(M=1),this.x=(m-g)/M,this.y=(u-y)/M,this.z=(f-h)/M,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Gu extends xi{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new mt(0,0,e,t),this.scissorTest=!1,this.viewport=new mt(0,0,e,t);const s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Kt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new It(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new Dc(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class vi extends Gu{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Lc extends It{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=ln,this.minFilter=ln,this.wrapR=pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Vu extends It{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=ln,this.minFilter=ln,this.wrapR=pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class vn{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3];const f=r[a+0],d=r[a+1],g=r[a+2],y=r[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(o===1){e[t+0]=f,e[t+1]=d,e[t+2]=g,e[t+3]=y;return}if(u!==y||l!==f||c!==d||h!==g){let m=1-o;const p=l*f+c*d+h*g+u*y,M=p>=0?1:-1,T=1-p*p;if(T>Number.EPSILON){const O=Math.sqrt(T),R=Math.atan2(O,p*M);m=Math.sin(m*R)/O,o=Math.sin(o*R)/O}const v=o*M;if(l=l*m+f*v,c=c*m+d*v,h=h*m+g*v,u=u*m+y*v,m===1-o){const O=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=O,c*=O,h*=O,u*=O}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){const o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],f=r[a+1],d=r[a+2],g=r[a+3];return e[t]=o*g+h*u+l*d-c*f,e[t+1]=l*g+h*f+c*u-o*d,e[t+2]=c*g+h*d+o*f-l*u,e[t+3]=h*g-o*u-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),f=l(n/2),d=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"YZX":this._x=f*h*u+c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u-f*d*g;break;case"XZY":this._x=f*h*u-c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],f=n+o+u;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>o&&n>u){const d=2*Math.sqrt(1+n-o-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>u){const d=2*Math.sqrt(1+o-n-u);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+h)/d}else{const d=2*Math.sqrt(1+u-n-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Rt(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,s=this._y,r=this._z,a=this._w;let o=a*e._w+n*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;const l=1-o*o;if(l<=Number.EPSILON){const d=1-t;return this._w=d*a+t*this._w,this._x=d*n+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-t)*h)/c,f=Math.sin(t*h)/c;return this._w=a*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class D{constructor(e=0,t=0,n=0){D.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(tl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(tl.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),u=2*(r*n-a*t);return this.x=t+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Hr.copy(this).projectOnVector(e),this.sub(Hr)}reflect(e){return this.sub(Hr.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Rt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Hr=new D,tl=new vn;class Cs{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(en.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(en.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=en.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,en):en.fromBufferAttribute(r,a),en.applyMatrix4(e.matrixWorld),this.expandByPoint(en);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ns.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ns.copy(n.boundingBox)),Ns.applyMatrix4(e.matrixWorld),this.union(Ns)}const s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,en),en.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ls),Fs.subVectors(this.max,ls),Ei.subVectors(e.a,ls),Ti.subVectors(e.b,ls),Ai.subVectors(e.c,ls),Bn.subVectors(Ti,Ei),Hn.subVectors(Ai,Ti),ni.subVectors(Ei,Ai);let t=[0,-Bn.z,Bn.y,0,-Hn.z,Hn.y,0,-ni.z,ni.y,Bn.z,0,-Bn.x,Hn.z,0,-Hn.x,ni.z,0,-ni.x,-Bn.y,Bn.x,0,-Hn.y,Hn.x,0,-ni.y,ni.x,0];return!Gr(t,Ei,Ti,Ai,Fs)||(t=[1,0,0,0,1,0,0,0,1],!Gr(t,Ei,Ti,Ai,Fs))?!1:(Os.crossVectors(Bn,Hn),t=[Os.x,Os.y,Os.z],Gr(t,Ei,Ti,Ai,Fs))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,en).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(en).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(wn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),wn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),wn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),wn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),wn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),wn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),wn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),wn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(wn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const wn=[new D,new D,new D,new D,new D,new D,new D,new D],en=new D,Ns=new Cs,Ei=new D,Ti=new D,Ai=new D,Bn=new D,Hn=new D,ni=new D,ls=new D,Fs=new D,Os=new D,ii=new D;function Gr(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ii.fromArray(i,r);const o=s.x*Math.abs(ii.x)+s.y*Math.abs(ii.y)+s.z*Math.abs(ii.z),l=e.dot(ii),c=t.dot(ii),h=n.dot(ii);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const Wu=new Cs,cs=new D,Vr=new D;class Ps{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Wu.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;cs.subVectors(e,this.center);const t=cs.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(cs,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Vr.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(cs.copy(e.center).add(Vr)),this.expandByPoint(cs.copy(e.center).sub(Vr))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Sn=new D,Wr=new D,zs=new D,Gn=new D,Xr=new D,Bs=new D,jr=new D;class ks{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Sn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Sn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Sn.copy(this.origin).addScaledVector(this.direction,t),Sn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Wr.copy(e).add(t).multiplyScalar(.5),zs.copy(t).sub(e).normalize(),Gn.copy(this.origin).sub(Wr);const r=e.distanceTo(t)*.5,a=-this.direction.dot(zs),o=Gn.dot(this.direction),l=-Gn.dot(zs),c=Gn.lengthSq(),h=Math.abs(1-a*a);let u,f,d,g;if(h>0)if(u=a*l-o,f=a*o-l,g=r*h,u>=0)if(f>=-g)if(f<=g){const y=1/h;u*=y,f*=y,d=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Wr).addScaledVector(zs,f),d}intersectSphere(e,t){Sn.subVectors(e.center,this.origin);const n=Sn.dot(this.direction),s=Sn.dot(Sn)-n*n,r=e.radius*e.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,a=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,a=(e.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(o=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Sn)!==null}intersectTriangle(e,t,n,s,r){Xr.subVectors(t,e),Bs.subVectors(n,e),jr.crossVectors(Xr,Bs);let a=this.direction.dot(jr),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Gn.subVectors(this.origin,e);const l=o*this.direction.dot(Bs.crossVectors(Gn,Bs));if(l<0)return null;const c=o*this.direction.dot(Xr.cross(Gn));if(c<0||l+c>a)return null;const h=-o*Gn.dot(jr);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ut{constructor(e,t,n,s,r,a,o,l,c,h,u,f,d,g,y,m){ut.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,u,f,d,g,y,m)}set(e,t,n,s,r,a,o,l,c,h,u,f,d,g,y,m){const p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=y,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ut().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,s=1/Ri.setFromMatrixColumn(e,0).length(),r=1/Ri.setFromMatrixColumn(e,1).length(),a=1/Ri.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){const f=a*h,d=a*u,g=o*h,y=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=d+g*c,t[5]=f-y*c,t[9]=-o*l,t[2]=y-f*c,t[6]=g+d*c,t[10]=a*l}else if(e.order==="YXZ"){const f=l*h,d=l*u,g=c*h,y=c*u;t[0]=f+y*o,t[4]=g*o-d,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=d*o-g,t[6]=y+f*o,t[10]=a*l}else if(e.order==="ZXY"){const f=l*h,d=l*u,g=c*h,y=c*u;t[0]=f-y*o,t[4]=-a*u,t[8]=g+d*o,t[1]=d+g*o,t[5]=a*h,t[9]=y-f*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const f=a*h,d=a*u,g=o*h,y=o*u;t[0]=l*h,t[4]=g*c-d,t[8]=f*c+y,t[1]=l*u,t[5]=y*c+f,t[9]=d*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const f=a*l,d=a*c,g=o*l,y=o*c;t[0]=l*h,t[4]=y-f*u,t[8]=g*u+d,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=d*u+g,t[10]=f-y*u}else if(e.order==="XZY"){const f=a*l,d=a*c,g=o*l,y=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=f*u+y,t[5]=a*h,t[9]=d*u-g,t[2]=g*u-d,t[6]=o*h,t[10]=y*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Xu,e,ju)}lookAt(e,t,n){const s=this.elements;return Gt.subVectors(e,t),Gt.lengthSq()===0&&(Gt.z=1),Gt.normalize(),Vn.crossVectors(n,Gt),Vn.lengthSq()===0&&(Math.abs(n.z)===1?Gt.x+=1e-4:Gt.z+=1e-4,Gt.normalize(),Vn.crossVectors(n,Gt)),Vn.normalize(),Hs.crossVectors(Gt,Vn),s[0]=Vn.x,s[4]=Hs.x,s[8]=Gt.x,s[1]=Vn.y,s[5]=Hs.y,s[9]=Gt.y,s[2]=Vn.z,s[6]=Hs.z,s[10]=Gt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],g=n[2],y=n[6],m=n[10],p=n[14],M=n[3],T=n[7],v=n[11],O=n[15],R=s[0],A=s[4],P=s[8],S=s[12],x=s[1],C=s[5],Y=s[9],L=s[13],z=s[2],K=s[6],q=s[10],j=s[14],W=s[3],le=s[7],w=s[11],B=s[15];return r[0]=a*R+o*x+l*z+c*W,r[4]=a*A+o*C+l*K+c*le,r[8]=a*P+o*Y+l*q+c*w,r[12]=a*S+o*L+l*j+c*B,r[1]=h*R+u*x+f*z+d*W,r[5]=h*A+u*C+f*K+d*le,r[9]=h*P+u*Y+f*q+d*w,r[13]=h*S+u*L+f*j+d*B,r[2]=g*R+y*x+m*z+p*W,r[6]=g*A+y*C+m*K+p*le,r[10]=g*P+y*Y+m*q+p*w,r[14]=g*S+y*L+m*j+p*B,r[3]=M*R+T*x+v*z+O*W,r[7]=M*A+T*C+v*K+O*le,r[11]=M*P+T*Y+v*q+O*w,r[15]=M*S+T*L+v*j+O*B,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],f=e[10],d=e[14],g=e[3],y=e[7],m=e[11],p=e[15];return g*(+r*l*u-s*c*u-r*o*f+n*c*f+s*o*d-n*l*d)+y*(+t*l*d-t*c*f+r*a*f-s*a*d+s*c*h-r*l*h)+m*(+t*c*u-t*o*d-r*a*u+n*a*d+r*o*h-n*c*h)+p*(-s*o*h-t*l*u+t*o*f+s*a*u-n*a*f+n*l*h)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],f=e[10],d=e[11],g=e[12],y=e[13],m=e[14],p=e[15],M=u*m*c-y*f*c+y*l*d-o*m*d-u*l*p+o*f*p,T=g*f*c-h*m*c-g*l*d+a*m*d+h*l*p-a*f*p,v=h*y*c-g*u*c+g*o*d-a*y*d-h*o*p+a*u*p,O=g*u*l-h*y*l-g*o*f+a*y*f+h*o*m-a*u*m,R=t*M+n*T+s*v+r*O;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/R;return e[0]=M*A,e[1]=(y*f*r-u*m*r-y*s*d+n*m*d+u*s*p-n*f*p)*A,e[2]=(o*m*r-y*l*r+y*s*c-n*m*c-o*s*p+n*l*p)*A,e[3]=(u*l*r-o*f*r-u*s*c+n*f*c+o*s*d-n*l*d)*A,e[4]=T*A,e[5]=(h*m*r-g*f*r+g*s*d-t*m*d-h*s*p+t*f*p)*A,e[6]=(g*l*r-a*m*r-g*s*c+t*m*c+a*s*p-t*l*p)*A,e[7]=(a*f*r-h*l*r+h*s*c-t*f*c-a*s*d+t*l*d)*A,e[8]=v*A,e[9]=(g*u*r-h*y*r-g*n*d+t*y*d+h*n*p-t*u*p)*A,e[10]=(a*y*r-g*o*r+g*n*c-t*y*c-a*n*p+t*o*p)*A,e[11]=(h*o*r-a*u*r-h*n*c+t*u*c+a*n*d-t*o*d)*A,e[12]=O*A,e[13]=(h*y*s-g*u*s+g*n*f-t*y*f-h*n*m+t*u*m)*A,e[14]=(g*o*s-a*y*s-g*n*l+t*y*l+a*n*m-t*o*m)*A,e[15]=(a*u*s-h*o*s+h*n*l-t*u*l-a*n*f+t*o*f)*A,this}scale(e){const t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,u=o+o,f=r*c,d=r*h,g=r*u,y=a*h,m=a*u,p=o*u,M=l*c,T=l*h,v=l*u,O=n.x,R=n.y,A=n.z;return s[0]=(1-(y+p))*O,s[1]=(d+v)*O,s[2]=(g-T)*O,s[3]=0,s[4]=(d-v)*R,s[5]=(1-(f+p))*R,s[6]=(m+M)*R,s[7]=0,s[8]=(g+T)*A,s[9]=(m-M)*A,s[10]=(1-(f+y))*A,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;let r=Ri.set(s[0],s[1],s[2]).length();const a=Ri.set(s[4],s[5],s[6]).length(),o=Ri.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],tn.copy(this);const c=1/r,h=1/a,u=1/o;return tn.elements[0]*=c,tn.elements[1]*=c,tn.elements[2]*=c,tn.elements[4]*=h,tn.elements[5]*=h,tn.elements[6]*=h,tn.elements[8]*=u,tn.elements[9]*=u,tn.elements[10]*=u,t.setFromRotationMatrix(tn),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,s,r,a,o=kn){const l=this.elements,c=2*r/(t-e),h=2*r/(n-s),u=(t+e)/(t-e),f=(n+s)/(n-s);let d,g;if(o===kn)d=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===Sr)d=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=kn){const l=this.elements,c=1/(t-e),h=1/(n-s),u=1/(a-r),f=(t+e)*c,d=(n+s)*h;let g,y;if(o===kn)g=(a+r)*u,y=-2*u;else if(o===Sr)g=r*u,y=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=y,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const Ri=new D,tn=new ut,Xu=new D(0,0,0),ju=new D(1,1,1),Vn=new D,Hs=new D,Gt=new D,nl=new ut,il=new vn;class Nn{constructor(e=0,t=0,n=0,s=Nn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(Rt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Rt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Rt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Rt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Rt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Rt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return nl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(nl,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return il.setFromEuler(this),this.setFromQuaternion(il,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Nn.DEFAULT_ORDER="XYZ";class bo{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let qu=0;const sl=new D,Ci=new vn,Mn=new ut,Gs=new D,hs=new D,Yu=new D,$u=new vn,rl=new D(1,0,0),al=new D(0,1,0),ol=new D(0,0,1),ll={type:"added"},Ku={type:"removed"},Pi={type:"childadded",child:null},qr={type:"childremoved",child:null};class Nt extends xi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:qu++}),this.uuid=ns(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Nt.DEFAULT_UP.clone();const e=new D,t=new Nn,n=new vn,s=new D(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ut},normalMatrix:{value:new Ie}}),this.matrix=new ut,this.matrixWorld=new ut,this.matrixAutoUpdate=Nt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Nt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new bo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ci.setFromAxisAngle(e,t),this.quaternion.multiply(Ci),this}rotateOnWorldAxis(e,t){return Ci.setFromAxisAngle(e,t),this.quaternion.premultiply(Ci),this}rotateX(e){return this.rotateOnAxis(rl,e)}rotateY(e){return this.rotateOnAxis(al,e)}rotateZ(e){return this.rotateOnAxis(ol,e)}translateOnAxis(e,t){return sl.copy(e).applyQuaternion(this.quaternion),this.position.add(sl.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(rl,e)}translateY(e){return this.translateOnAxis(al,e)}translateZ(e){return this.translateOnAxis(ol,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Mn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Gs.copy(e):Gs.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),hs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Mn.lookAt(hs,Gs,this.up):Mn.lookAt(Gs,hs,this.up),this.quaternion.setFromRotationMatrix(Mn),s&&(Mn.extractRotation(s.matrixWorld),Ci.setFromRotationMatrix(Mn),this.quaternion.premultiply(Ci.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ll),Pi.child=e,this.dispatchEvent(Pi),Pi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ku),qr.child=e,this.dispatchEvent(qr),qr.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Mn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Mn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Mn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ll),Pi.child=e,this.dispatchEvent(Pi),Pi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(hs,e,Yu),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(hs,$u,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),f=a(e.skeletons),d=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}}Nt.DEFAULT_UP=new D(0,1,0);Nt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Nt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const nn=new D,En=new D,Yr=new D,Tn=new D,ki=new D,Di=new D,cl=new D,$r=new D,Kr=new D,Zr=new D,Jr=new mt,Qr=new mt,ea=new mt;class rn{constructor(e=new D,t=new D,n=new D){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),nn.subVectors(e,t),s.cross(nn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){nn.subVectors(s,t),En.subVectors(n,t),Yr.subVectors(e,t);const a=nn.dot(nn),o=nn.dot(En),l=nn.dot(Yr),c=En.dot(En),h=En.dot(Yr),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;const f=1/u,d=(c*l-o*h)*f,g=(a*h-o*l)*f;return r.set(1-d-g,g,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Tn)===null?!1:Tn.x>=0&&Tn.y>=0&&Tn.x+Tn.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,Tn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Tn.x),l.addScaledVector(a,Tn.y),l.addScaledVector(o,Tn.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return Jr.setScalar(0),Qr.setScalar(0),ea.setScalar(0),Jr.fromBufferAttribute(e,t),Qr.fromBufferAttribute(e,n),ea.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Jr,r.x),a.addScaledVector(Qr,r.y),a.addScaledVector(ea,r.z),a}static isFrontFacing(e,t,n,s){return nn.subVectors(n,t),En.subVectors(e,t),nn.cross(En).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return nn.subVectors(this.c,this.b),En.subVectors(this.a,this.b),nn.cross(En).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return rn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return rn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return rn.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return rn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return rn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,r=this.c;let a,o;ki.subVectors(s,n),Di.subVectors(r,n),$r.subVectors(e,n);const l=ki.dot($r),c=Di.dot($r);if(l<=0&&c<=0)return t.copy(n);Kr.subVectors(e,s);const h=ki.dot(Kr),u=Di.dot(Kr);if(h>=0&&u<=h)return t.copy(s);const f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(n).addScaledVector(ki,a);Zr.subVectors(e,r);const d=ki.dot(Zr),g=Di.dot(Zr);if(g>=0&&d<=g)return t.copy(r);const y=d*c-l*g;if(y<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(Di,o);const m=h*g-d*u;if(m<=0&&u-h>=0&&d-g>=0)return cl.subVectors(r,s),o=(u-h)/(u-h+(d-g)),t.copy(s).addScaledVector(cl,o);const p=1/(m+y+f);return a=y*p,o=f*p,t.copy(n).addScaledVector(ki,a).addScaledVector(Di,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Uc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Wn={h:0,s:0,l:0},Vs={h:0,s:0,l:0};function ta(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class ze{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=St){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,qe.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=qe.workingColorSpace){return this.r=e,this.g=t,this.b=n,qe.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=qe.workingColorSpace){if(e=vo(e,1),t=Rt(t,0,1),n=Rt(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=ta(a,r,e+1/3),this.g=ta(a,r,e),this.b=ta(a,r,e-1/3)}return qe.toWorkingColorSpace(this,s),this}setStyle(e,t=St){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=St){const n=Uc[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Dn(e.r),this.g=Dn(e.g),this.b=Dn(e.b),this}copyLinearToSRGB(e){return this.r=Yi(e.r),this.g=Yi(e.g),this.b=Yi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=St){return qe.fromWorkingColorSpace(Tt.copy(this),e),Math.round(Rt(Tt.r*255,0,255))*65536+Math.round(Rt(Tt.g*255,0,255))*256+Math.round(Rt(Tt.b*255,0,255))}getHexString(e=St){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=qe.workingColorSpace){qe.fromWorkingColorSpace(Tt.copy(this),t);const n=Tt.r,s=Tt.g,r=Tt.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=qe.workingColorSpace){return qe.fromWorkingColorSpace(Tt.copy(this),t),e.r=Tt.r,e.g=Tt.g,e.b=Tt.b,e}getStyle(e=St){qe.fromWorkingColorSpace(Tt.copy(this),e);const t=Tt.r,n=Tt.g,s=Tt.b;return e!==St?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Wn),this.setHSL(Wn.h+e,Wn.s+t,Wn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Wn),e.getHSL(Vs);const n=bs(Wn.h,Vs.h,t),s=bs(Wn.s,Vs.s,t),r=bs(Wn.l,Vs.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Tt=new ze;ze.NAMES=Uc;let Zu=0;class is extends xi{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Zu++}),this.uuid=ns(),this.name="",this.blending=ji,this.side=Un,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=xa,this.blendDst=wa,this.blendEquation=di,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ze(0,0,0),this.blendAlpha=0,this.depthFunc=$i,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Xo,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Si,this.stencilZFail=Si,this.stencilZPass=Si,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ji&&(n.blending=this.blending),this.side!==Un&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==xa&&(n.blendSrc=this.blendSrc),this.blendDst!==wa&&(n.blendDst=this.blendDst),this.blendEquation!==di&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==$i&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Xo&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Si&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Si&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Si&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(t){const r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Jn extends is{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Nn,this.combine=_c,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const gt=new D,Ws=new Oe;class Wt{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=jo,this.updateRanges=[],this.gpuType=Pn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ws.fromBufferAttribute(this,t),Ws.applyMatrix3(e),this.setXY(t,Ws.x,Ws.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)gt.fromBufferAttribute(this,t),gt.applyMatrix3(e),this.setXYZ(t,gt.x,gt.y,gt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)gt.fromBufferAttribute(this,t),gt.applyMatrix4(e),this.setXYZ(t,gt.x,gt.y,gt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)gt.fromBufferAttribute(this,t),gt.applyNormalMatrix(e),this.setXYZ(t,gt.x,gt.y,gt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)gt.fromBufferAttribute(this,t),gt.transformDirection(e),this.setXYZ(t,gt.x,gt.y,gt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Hi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=kt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Hi(t,this.array)),t}setX(e,t){return this.normalized&&(t=kt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Hi(t,this.array)),t}setY(e,t){return this.normalized&&(t=kt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Hi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=kt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Hi(t,this.array)),t}setW(e,t){return this.normalized&&(t=kt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=kt(t,this.array),n=kt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=kt(t,this.array),n=kt(n,this.array),s=kt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=kt(t,this.array),n=kt(n,this.array),s=kt(s,this.array),r=kt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==jo&&(e.usage=this.usage),e}}class Ic extends Wt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Nc extends Wt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class cn extends Wt{constructor(e,t,n){super(new Float32Array(e),t,n)}}let Ju=0;const qt=new ut,na=new Nt,Li=new D,Vt=new Cs,us=new Cs,xt=new D;class Zt extends xi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ju++}),this.uuid=ns(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(kc(e)?Nc:Ic)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Ie().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return qt.makeRotationFromQuaternion(e),this.applyMatrix4(qt),this}rotateX(e){return qt.makeRotationX(e),this.applyMatrix4(qt),this}rotateY(e){return qt.makeRotationY(e),this.applyMatrix4(qt),this}rotateZ(e){return qt.makeRotationZ(e),this.applyMatrix4(qt),this}translate(e,t,n){return qt.makeTranslation(e,t,n),this.applyMatrix4(qt),this}scale(e,t,n){return qt.makeScale(e,t,n),this.applyMatrix4(qt),this}lookAt(e){return na.lookAt(e),na.updateMatrix(),this.applyMatrix4(na.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Li).negate(),this.translate(Li.x,Li.y,Li.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,r=e.length;s<r;s++){const a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new cn(n,3))}else{for(let n=0,s=t.count;n<s;n++){const r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Cs);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const r=t[n];Vt.setFromBufferAttribute(r),this.morphTargetsRelative?(xt.addVectors(this.boundingBox.min,Vt.min),this.boundingBox.expandByPoint(xt),xt.addVectors(this.boundingBox.max,Vt.max),this.boundingBox.expandByPoint(xt)):(this.boundingBox.expandByPoint(Vt.min),this.boundingBox.expandByPoint(Vt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ps);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){const n=this.boundingSphere.center;if(Vt.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];us.setFromBufferAttribute(o),this.morphTargetsRelative?(xt.addVectors(Vt.min,us.min),Vt.expandByPoint(xt),xt.addVectors(Vt.max,us.max),Vt.expandByPoint(xt)):(Vt.expandByPoint(us.min),Vt.expandByPoint(us.max))}Vt.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)xt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(xt));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)xt.fromBufferAttribute(o,c),l&&(Li.fromBufferAttribute(e,c),xt.add(Li)),s=Math.max(s,n.distanceToSquared(xt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Wt(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let P=0;P<n.count;P++)o[P]=new D,l[P]=new D;const c=new D,h=new D,u=new D,f=new Oe,d=new Oe,g=new Oe,y=new D,m=new D;function p(P,S,x){c.fromBufferAttribute(n,P),h.fromBufferAttribute(n,S),u.fromBufferAttribute(n,x),f.fromBufferAttribute(r,P),d.fromBufferAttribute(r,S),g.fromBufferAttribute(r,x),h.sub(c),u.sub(c),d.sub(f),g.sub(f);const C=1/(d.x*g.y-g.x*d.y);isFinite(C)&&(y.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(C),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(C),o[P].add(y),o[S].add(y),o[x].add(y),l[P].add(m),l[S].add(m),l[x].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let P=0,S=M.length;P<S;++P){const x=M[P],C=x.start,Y=x.count;for(let L=C,z=C+Y;L<z;L+=3)p(e.getX(L+0),e.getX(L+1),e.getX(L+2))}const T=new D,v=new D,O=new D,R=new D;function A(P){O.fromBufferAttribute(s,P),R.copy(O);const S=o[P];T.copy(S),T.sub(O.multiplyScalar(O.dot(S))).normalize(),v.crossVectors(R,S);const C=v.dot(l[P])<0?-1:1;a.setXYZW(P,T.x,T.y,T.z,C)}for(let P=0,S=M.length;P<S;++P){const x=M[P],C=x.start,Y=x.count;for(let L=C,z=C+Y;L<z;L+=3)A(e.getX(L+0)),A(e.getX(L+1)),A(e.getX(L+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Wt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const s=new D,r=new D,a=new D,o=new D,l=new D,c=new D,h=new D,u=new D;if(e)for(let f=0,d=e.count;f<d;f+=3){const g=e.getX(f+0),y=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,y),a.fromBufferAttribute(t,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)xt.fromBufferAttribute(e,t),xt.normalize(),e.setXYZ(t,xt.x,xt.y,xt.z)}toNonIndexed(){function e(o,l){const c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h);let d=0,g=0;for(let y=0,m=l.length;y<m;y++){o.isInterleavedBufferAttribute?d=l[y]*o.data.stride+o.offset:d=l[y]*h;for(let p=0;p<h;p++)f[g++]=c[d++]}return new Wt(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Zt,n=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=e(l,n);t.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){const f=c[h],d=e(f,n);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){const d=c[u];h.push(d.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone(t));const s=e.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(t))}const r=e.morphAttributes;for(const c in r){const h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,h=a.length;c<h;c++){const u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const hl=new ut,si=new ks,Xs=new Ps,ul=new D,js=new D,qs=new D,Ys=new D,ia=new D,$s=new D,dl=new D,Ks=new D;class Ct extends Nt{constructor(e=new Zt,t=new Jn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);const o=this.morphTargetInfluences;if(r&&o){$s.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=o[l],u=r[l];h!==0&&(ia.fromBufferAttribute(u,e),a?$s.addScaledVector(ia,h):$s.addScaledVector(ia.sub(t),h))}t.add($s)}return t}raycast(e,t){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Xs.copy(n.boundingSphere),Xs.applyMatrix4(r),si.copy(e.ray).recast(e.near),!(Xs.containsPoint(si.origin)===!1&&(si.intersectSphere(Xs,ul)===null||si.origin.distanceToSquared(ul)>(e.far-e.near)**2))&&(hl.copy(r).invert(),si.copy(e.ray).applyMatrix4(hl),!(n.boundingBox!==null&&si.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,si)))}_computeIntersections(e,t,n){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,y=f.length;g<y;g++){const m=f[g],p=a[m.materialIndex],M=Math.max(m.start,d.start),T=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let v=M,O=T;v<O;v+=3){const R=o.getX(v),A=o.getX(v+1),P=o.getX(v+2);s=Zs(this,p,e,n,c,h,u,R,A,P),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const g=Math.max(0,d.start),y=Math.min(o.count,d.start+d.count);for(let m=g,p=y;m<p;m+=3){const M=o.getX(m),T=o.getX(m+1),v=o.getX(m+2);s=Zs(this,a,e,n,c,h,u,M,T,v),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,y=f.length;g<y;g++){const m=f[g],p=a[m.materialIndex],M=Math.max(m.start,d.start),T=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let v=M,O=T;v<O;v+=3){const R=v,A=v+1,P=v+2;s=Zs(this,p,e,n,c,h,u,R,A,P),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const g=Math.max(0,d.start),y=Math.min(l.count,d.start+d.count);for(let m=g,p=y;m<p;m+=3){const M=m,T=m+1,v=m+2;s=Zs(this,a,e,n,c,h,u,M,T,v),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}}function Qu(i,e,t,n,s,r,a,o){let l;if(e.side===Bt?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===Un,o),l===null)return null;Ks.copy(o),Ks.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(Ks);return c<t.near||c>t.far?null:{distance:c,point:Ks.clone(),object:i}}function Zs(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,js),i.getVertexPosition(l,qs),i.getVertexPosition(c,Ys);const h=Qu(i,e,t,n,js,qs,Ys,dl);if(h){const u=new D;rn.getBarycoord(dl,js,qs,Ys,u),s&&(h.uv=rn.getInterpolatedAttribute(s,o,l,c,u,new Oe)),r&&(h.uv1=rn.getInterpolatedAttribute(r,o,l,c,u,new Oe)),a&&(h.normal=rn.getInterpolatedAttribute(a,o,l,c,u,new D),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a:o,b:l,c,normal:new D,materialIndex:0};rn.getNormal(js,qs,Ys,f.normal),h.face=f,h.barycoord=u}return h}class Ds extends Zt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],h=[],u=[];let f=0,d=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new cn(c,3)),this.setAttribute("normal",new cn(h,3)),this.setAttribute("uv",new cn(u,2));function g(y,m,p,M,T,v,O,R,A,P,S){const x=v/A,C=O/P,Y=v/2,L=O/2,z=R/2,K=A+1,q=P+1;let j=0,W=0;const le=new D;for(let w=0;w<q;w++){const B=w*C-L;for(let ne=0;ne<K;ne++){const oe=ne*x-Y;le[y]=oe*M,le[m]=B*T,le[p]=z,c.push(le.x,le.y,le.z),le[y]=0,le[m]=0,le[p]=R>0?1:-1,h.push(le.x,le.y,le.z),u.push(ne/A),u.push(1-w/P),j+=1}}for(let w=0;w<P;w++)for(let B=0;B<A;B++){const ne=f+B+K*w,oe=f+B+K*(w+1),U=f+(B+1)+K*(w+1),ee=f+(B+1)+K*w;l.push(ne,oe,ee),l.push(oe,U,ee),W+=6}o.addGroup(d,W,S),d+=W,f+=j}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ds(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function es(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Lt(i){const e={};for(let t=0;t<i.length;t++){const n=es(i[t]);for(const s in n)e[s]=n[s]}return e}function ed(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Fc(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:qe.workingColorSpace}const td={clone:es,merge:Lt};var nd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,id=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Fn extends is{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=nd,this.fragmentShader=id,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=es(e.uniforms),this.uniformsGroups=ed(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class Oc extends Nt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ut,this.projectionMatrix=new ut,this.projectionMatrixInverse=new ut,this.coordinateSystem=kn}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Xn=new D,fl=new Oe,pl=new Oe;class $t extends Oc{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Ss*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(vs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ss*2*Math.atan(Math.tan(vs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Xn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Xn.x,Xn.y).multiplyScalar(-e/Xn.z),Xn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Xn.x,Xn.y).multiplyScalar(-e/Xn.z)}getViewSize(e,t){return this.getViewBounds(e,fl,pl),t.subVectors(pl,fl)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(vs*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Ui=-90,Ii=1;class sd extends Nt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new $t(Ui,Ii,e,t);s.layers=this.layers,this.add(s);const r=new $t(Ui,Ii,e,t);r.layers=this.layers,this.add(r);const a=new $t(Ui,Ii,e,t);a.layers=this.layers,this.add(a);const o=new $t(Ui,Ii,e,t);o.layers=this.layers,this.add(o);const l=new $t(Ui,Ii,e,t);l.layers=this.layers,this.add(l);const c=new $t(Ui,Ii,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(const c of t)this.remove(c);if(e===kn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Sr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const y=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=y,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class zc extends It{constructor(e,t,n,s,r,a,o,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:Ki,super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class rd extends vi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new zc(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Kt}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ds(5,5,5),r=new Fn({name:"CubemapFromEquirect",uniforms:es(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Bt,blending:Kn});r.uniforms.tEquirect.value=t;const a=new Ct(s,r),o=t.minFilter;return t.minFilter===qn&&(t.minFilter=Kt),new sd(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,s){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}}const sa=new D,ad=new D,od=new Ie;class sn{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=sa.subVectors(n,t).cross(ad.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(sa),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||od.getNormalMatrix(e),s=this.coplanarPoint(sa).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ri=new Ps,Js=new D;class Bc{constructor(e=new sn,t=new sn,n=new sn,s=new sn,r=new sn,a=new sn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=kn){const n=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],u=s[6],f=s[7],d=s[8],g=s[9],y=s[10],m=s[11],p=s[12],M=s[13],T=s[14],v=s[15];if(n[0].setComponents(l-r,f-c,m-d,v-p).normalize(),n[1].setComponents(l+r,f+c,m+d,v+p).normalize(),n[2].setComponents(l+a,f+h,m+g,v+M).normalize(),n[3].setComponents(l-a,f-h,m-g,v-M).normalize(),n[4].setComponents(l-o,f-u,m-y,v-T).normalize(),t===kn)n[5].setComponents(l+o,f+u,m+y,v+T).normalize();else if(t===Sr)n[5].setComponents(o,u,y,T).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ri.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ri.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ri)}intersectsSprite(e){return ri.center.set(0,0,0),ri.radius=.7071067811865476,ri.applyMatrix4(e.matrixWorld),this.intersectsSphere(ri)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(Js.x=s.normal.x>0?e.max.x:e.min.x,Js.y=s.normal.y>0?e.max.y:e.min.y,Js.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Js)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Hc(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function ld(i){const e=new WeakMap;function t(o,l){const c=o.array,h=o.usage,u=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),o.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){const h=l.array,u=l.updateRanges;if(i.bindBuffer(c,o),u.length===0)i.bufferSubData(c,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){const g=u[f],y=u[d];y.start<=g.start+g.count+1?g.count=Math.max(g.count,y.start+y.count-g.start):(++f,u[f]=y)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){const y=u[d];i.bufferSubData(c,y.start*h.BYTES_PER_ELEMENT,h,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}class Ut extends Zt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=e/o,f=t/l,d=[],g=[],y=[],m=[];for(let p=0;p<h;p++){const M=p*f-a;for(let T=0;T<c;T++){const v=T*u-r;g.push(v,-M,0),y.push(0,0,1),m.push(T/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let M=0;M<o;M++){const T=M+c*p,v=M+c*(p+1),O=M+1+c*(p+1),R=M+1+c*p;d.push(T,v,R),d.push(v,O,R)}this.setIndex(d),this.setAttribute("position",new cn(g,3)),this.setAttribute("normal",new cn(y,3)),this.setAttribute("uv",new cn(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ut(e.width,e.height,e.widthSegments,e.heightSegments)}}var cd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,hd=`#ifdef USE_ALPHAHASH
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
#endif`,ud=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,dd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,fd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,pd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,md=`#ifdef USE_AOMAP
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
#endif`,gd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,yd=`#ifdef USE_BATCHING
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
#endif`,_d=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,vd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,bd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,xd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,wd=`#ifdef USE_IRIDESCENCE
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
#endif`,Sd=`#ifdef USE_BUMPMAP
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
#endif`,Md=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ed=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Td=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ad=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Rd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Cd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Pd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,kd=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Dd=`#define PI 3.141592653589793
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
} // validated`,Ld=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Ud=`vec3 transformedNormal = objectNormal;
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
#endif`,Id=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Nd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Fd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Od=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,zd="gl_FragColor = linearToOutputTexel( gl_FragColor );",Bd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Hd=`#ifdef USE_ENVMAP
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
#endif`,Gd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Vd=`#ifdef USE_ENVMAP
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
#endif`,Wd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Xd=`#ifdef USE_ENVMAP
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
#endif`,jd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,qd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Yd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,$d=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Kd=`#ifdef USE_GRADIENTMAP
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
}`,Zd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Jd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Qd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ef=`uniform bool receiveShadow;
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
#endif`,tf=`#ifdef USE_ENVMAP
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
#endif`,nf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,sf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,rf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,af=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,of=`PhysicalMaterial material;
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
#endif`,lf=`struct PhysicalMaterial {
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
}`,cf=`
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
#endif`,hf=`#if defined( RE_IndirectDiffuse )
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
#endif`,uf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,df=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ff=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,pf=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,mf=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,gf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,yf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,_f=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,vf=`#if defined( USE_POINTS_UV )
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
#endif`,bf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,xf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,wf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Sf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Mf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ef=`#ifdef USE_MORPHTARGETS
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
#endif`,Tf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Af=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Rf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Cf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Pf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,kf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Df=`#ifdef USE_NORMALMAP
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
#endif`,Lf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Uf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,If=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Nf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ff=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Of=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,zf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Bf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Hf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Gf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Vf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Wf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Xf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,jf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,qf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Yf=`float getShadowMask() {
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
}`,$f=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Kf=`#ifdef USE_SKINNING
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
#endif`,Zf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Jf=`#ifdef USE_SKINNING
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
#endif`,Qf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ep=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,np=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ip=`#ifdef USE_TRANSMISSION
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
#endif`,sp=`#ifdef USE_TRANSMISSION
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
#endif`,rp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ap=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,op=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const cp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,hp=`uniform sampler2D t2D;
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
}`,up=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,dp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,fp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,pp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mp=`#include <common>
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
}`,gp=`#if DEPTH_PACKING == 3200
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
}`,yp=`#define DISTANCE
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
}`,_p=`#define DISTANCE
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
}`,vp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,bp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xp=`uniform float scale;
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
}`,wp=`uniform vec3 diffuse;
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
}`,Sp=`#include <common>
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
}`,Mp=`uniform vec3 diffuse;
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
}`,Ep=`#define LAMBERT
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
}`,Tp=`#define LAMBERT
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
}`,Ap=`#define MATCAP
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
}`,Rp=`#define MATCAP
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
}`,Cp=`#define NORMAL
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
}`,Pp=`#define NORMAL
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
}`,kp=`#define PHONG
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
}`,Dp=`#define PHONG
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
}`,Lp=`#define STANDARD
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
}`,Up=`#define STANDARD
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
}`,Ip=`#define TOON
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
}`,Np=`#define TOON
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
}`,Fp=`uniform float size;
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
}`,Op=`uniform vec3 diffuse;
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
}`,zp=`#include <common>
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
}`,Bp=`uniform vec3 color;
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
}`,Hp=`uniform float rotation;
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
}`,Gp=`uniform vec3 diffuse;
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
}`,Fe={alphahash_fragment:cd,alphahash_pars_fragment:hd,alphamap_fragment:ud,alphamap_pars_fragment:dd,alphatest_fragment:fd,alphatest_pars_fragment:pd,aomap_fragment:md,aomap_pars_fragment:gd,batching_pars_vertex:yd,batching_vertex:_d,begin_vertex:vd,beginnormal_vertex:bd,bsdfs:xd,iridescence_fragment:wd,bumpmap_pars_fragment:Sd,clipping_planes_fragment:Md,clipping_planes_pars_fragment:Ed,clipping_planes_pars_vertex:Td,clipping_planes_vertex:Ad,color_fragment:Rd,color_pars_fragment:Cd,color_pars_vertex:Pd,color_vertex:kd,common:Dd,cube_uv_reflection_fragment:Ld,defaultnormal_vertex:Ud,displacementmap_pars_vertex:Id,displacementmap_vertex:Nd,emissivemap_fragment:Fd,emissivemap_pars_fragment:Od,colorspace_fragment:zd,colorspace_pars_fragment:Bd,envmap_fragment:Hd,envmap_common_pars_fragment:Gd,envmap_pars_fragment:Vd,envmap_pars_vertex:Wd,envmap_physical_pars_fragment:tf,envmap_vertex:Xd,fog_vertex:jd,fog_pars_vertex:qd,fog_fragment:Yd,fog_pars_fragment:$d,gradientmap_pars_fragment:Kd,lightmap_pars_fragment:Zd,lights_lambert_fragment:Jd,lights_lambert_pars_fragment:Qd,lights_pars_begin:ef,lights_toon_fragment:nf,lights_toon_pars_fragment:sf,lights_phong_fragment:rf,lights_phong_pars_fragment:af,lights_physical_fragment:of,lights_physical_pars_fragment:lf,lights_fragment_begin:cf,lights_fragment_maps:hf,lights_fragment_end:uf,logdepthbuf_fragment:df,logdepthbuf_pars_fragment:ff,logdepthbuf_pars_vertex:pf,logdepthbuf_vertex:mf,map_fragment:gf,map_pars_fragment:yf,map_particle_fragment:_f,map_particle_pars_fragment:vf,metalnessmap_fragment:bf,metalnessmap_pars_fragment:xf,morphinstance_vertex:wf,morphcolor_vertex:Sf,morphnormal_vertex:Mf,morphtarget_pars_vertex:Ef,morphtarget_vertex:Tf,normal_fragment_begin:Af,normal_fragment_maps:Rf,normal_pars_fragment:Cf,normal_pars_vertex:Pf,normal_vertex:kf,normalmap_pars_fragment:Df,clearcoat_normal_fragment_begin:Lf,clearcoat_normal_fragment_maps:Uf,clearcoat_pars_fragment:If,iridescence_pars_fragment:Nf,opaque_fragment:Ff,packing:Of,premultiplied_alpha_fragment:zf,project_vertex:Bf,dithering_fragment:Hf,dithering_pars_fragment:Gf,roughnessmap_fragment:Vf,roughnessmap_pars_fragment:Wf,shadowmap_pars_fragment:Xf,shadowmap_pars_vertex:jf,shadowmap_vertex:qf,shadowmask_pars_fragment:Yf,skinbase_vertex:$f,skinning_pars_vertex:Kf,skinning_vertex:Zf,skinnormal_vertex:Jf,specularmap_fragment:Qf,specularmap_pars_fragment:ep,tonemapping_fragment:tp,tonemapping_pars_fragment:np,transmission_fragment:ip,transmission_pars_fragment:sp,uv_pars_fragment:rp,uv_pars_vertex:ap,uv_vertex:op,worldpos_vertex:lp,background_vert:cp,background_frag:hp,backgroundCube_vert:up,backgroundCube_frag:dp,cube_vert:fp,cube_frag:pp,depth_vert:mp,depth_frag:gp,distanceRGBA_vert:yp,distanceRGBA_frag:_p,equirect_vert:vp,equirect_frag:bp,linedashed_vert:xp,linedashed_frag:wp,meshbasic_vert:Sp,meshbasic_frag:Mp,meshlambert_vert:Ep,meshlambert_frag:Tp,meshmatcap_vert:Ap,meshmatcap_frag:Rp,meshnormal_vert:Cp,meshnormal_frag:Pp,meshphong_vert:kp,meshphong_frag:Dp,meshphysical_vert:Lp,meshphysical_frag:Up,meshtoon_vert:Ip,meshtoon_frag:Np,points_vert:Fp,points_frag:Op,shadow_vert:zp,shadow_frag:Bp,sprite_vert:Hp,sprite_frag:Gp},he={common:{diffuse:{value:new ze(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ie},alphaMap:{value:null},alphaMapTransform:{value:new Ie},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ie}},envmap:{envMap:{value:null},envMapRotation:{value:new Ie},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ie}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ie}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ie},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ie},normalScale:{value:new Oe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ie},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ie}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ie}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ie}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ze(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ze(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ie},alphaTest:{value:0},uvTransform:{value:new Ie}},sprite:{diffuse:{value:new ze(16777215)},opacity:{value:1},center:{value:new Oe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ie},alphaMap:{value:null},alphaMapTransform:{value:new Ie},alphaTest:{value:0}}},gn={basic:{uniforms:Lt([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.fog]),vertexShader:Fe.meshbasic_vert,fragmentShader:Fe.meshbasic_frag},lambert:{uniforms:Lt([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.fog,he.lights,{emissive:{value:new ze(0)}}]),vertexShader:Fe.meshlambert_vert,fragmentShader:Fe.meshlambert_frag},phong:{uniforms:Lt([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.fog,he.lights,{emissive:{value:new ze(0)},specular:{value:new ze(1118481)},shininess:{value:30}}]),vertexShader:Fe.meshphong_vert,fragmentShader:Fe.meshphong_frag},standard:{uniforms:Lt([he.common,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.roughnessmap,he.metalnessmap,he.fog,he.lights,{emissive:{value:new ze(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Fe.meshphysical_vert,fragmentShader:Fe.meshphysical_frag},toon:{uniforms:Lt([he.common,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.gradientmap,he.fog,he.lights,{emissive:{value:new ze(0)}}]),vertexShader:Fe.meshtoon_vert,fragmentShader:Fe.meshtoon_frag},matcap:{uniforms:Lt([he.common,he.bumpmap,he.normalmap,he.displacementmap,he.fog,{matcap:{value:null}}]),vertexShader:Fe.meshmatcap_vert,fragmentShader:Fe.meshmatcap_frag},points:{uniforms:Lt([he.points,he.fog]),vertexShader:Fe.points_vert,fragmentShader:Fe.points_frag},dashed:{uniforms:Lt([he.common,he.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Fe.linedashed_vert,fragmentShader:Fe.linedashed_frag},depth:{uniforms:Lt([he.common,he.displacementmap]),vertexShader:Fe.depth_vert,fragmentShader:Fe.depth_frag},normal:{uniforms:Lt([he.common,he.bumpmap,he.normalmap,he.displacementmap,{opacity:{value:1}}]),vertexShader:Fe.meshnormal_vert,fragmentShader:Fe.meshnormal_frag},sprite:{uniforms:Lt([he.sprite,he.fog]),vertexShader:Fe.sprite_vert,fragmentShader:Fe.sprite_frag},background:{uniforms:{uvTransform:{value:new Ie},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Fe.background_vert,fragmentShader:Fe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ie}},vertexShader:Fe.backgroundCube_vert,fragmentShader:Fe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Fe.cube_vert,fragmentShader:Fe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Fe.equirect_vert,fragmentShader:Fe.equirect_frag},distanceRGBA:{uniforms:Lt([he.common,he.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Fe.distanceRGBA_vert,fragmentShader:Fe.distanceRGBA_frag},shadow:{uniforms:Lt([he.lights,he.fog,{color:{value:new ze(0)},opacity:{value:1}}]),vertexShader:Fe.shadow_vert,fragmentShader:Fe.shadow_frag}};gn.physical={uniforms:Lt([gn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ie},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ie},clearcoatNormalScale:{value:new Oe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ie},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ie},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ie},sheen:{value:0},sheenColor:{value:new ze(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ie},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ie},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ie},transmissionSamplerSize:{value:new Oe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ie},attenuationDistance:{value:0},attenuationColor:{value:new ze(0)},specularColor:{value:new ze(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ie},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ie},anisotropyVector:{value:new Oe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ie}}]),vertexShader:Fe.meshphysical_vert,fragmentShader:Fe.meshphysical_frag};const Qs={r:0,b:0,g:0},ai=new Nn,Vp=new ut;function Wp(i,e,t,n,s,r,a){const o=new ze(0);let l=r===!0?0:1,c,h,u=null,f=0,d=null;function g(M){let T=M.isScene===!0?M.background:null;return T&&T.isTexture&&(T=(M.backgroundBlurriness>0?t:e).get(T)),T}function y(M){let T=!1;const v=g(M);v===null?p(o,l):v&&v.isColor&&(p(v,1),T=!0);const O=i.xr.getEnvironmentBlendMode();O==="additive"?n.buffers.color.setClear(0,0,0,1,a):O==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||T)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(M,T){const v=g(T);v&&(v.isCubeTexture||v.mapping===Dr)?(h===void 0&&(h=new Ct(new Ds(1,1,1),new Fn({name:"BackgroundCubeMaterial",uniforms:es(gn.backgroundCube.uniforms),vertexShader:gn.backgroundCube.vertexShader,fragmentShader:gn.backgroundCube.fragmentShader,side:Bt,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(O,R,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),ai.copy(T.backgroundRotation),ai.x*=-1,ai.y*=-1,ai.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(ai.y*=-1,ai.z*=-1),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Vp.makeRotationFromEuler(ai)),h.material.toneMapped=qe.getTransfer(v.colorSpace)!==et,(u!==v||f!==v.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=v,f=v.version,d=i.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new Ct(new Ut(2,2),new Fn({name:"BackgroundMaterial",uniforms:es(gn.background.uniforms),vertexShader:gn.background.vertexShader,fragmentShader:gn.background.fragmentShader,side:Un,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.toneMapped=qe.getTransfer(v.colorSpace)!==et,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||f!==v.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=v,f=v.version,d=i.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function p(M,T){M.getRGB(Qs,Fc(i)),n.buffers.color.setClear(Qs.r,Qs.g,Qs.b,T,a)}return{getClearColor:function(){return o},setClearColor:function(M,T=1){o.set(M),l=T,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,p(o,l)},render:y,addToRenderList:m}}function Xp(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null);let r=s,a=!1;function o(x,C,Y,L,z){let K=!1;const q=u(L,Y,C);r!==q&&(r=q,c(r.object)),K=d(x,L,Y,z),K&&g(x,L,Y,z),z!==null&&e.update(z,i.ELEMENT_ARRAY_BUFFER),(K||a)&&(a=!1,v(x,C,Y,L),z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(z).buffer))}function l(){return i.createVertexArray()}function c(x){return i.bindVertexArray(x)}function h(x){return i.deleteVertexArray(x)}function u(x,C,Y){const L=Y.wireframe===!0;let z=n[x.id];z===void 0&&(z={},n[x.id]=z);let K=z[C.id];K===void 0&&(K={},z[C.id]=K);let q=K[L];return q===void 0&&(q=f(l()),K[L]=q),q}function f(x){const C=[],Y=[],L=[];for(let z=0;z<t;z++)C[z]=0,Y[z]=0,L[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:Y,attributeDivisors:L,object:x,attributes:{},index:null}}function d(x,C,Y,L){const z=r.attributes,K=C.attributes;let q=0;const j=Y.getAttributes();for(const W in j)if(j[W].location>=0){const w=z[W];let B=K[W];if(B===void 0&&(W==="instanceMatrix"&&x.instanceMatrix&&(B=x.instanceMatrix),W==="instanceColor"&&x.instanceColor&&(B=x.instanceColor)),w===void 0||w.attribute!==B||B&&w.data!==B.data)return!0;q++}return r.attributesNum!==q||r.index!==L}function g(x,C,Y,L){const z={},K=C.attributes;let q=0;const j=Y.getAttributes();for(const W in j)if(j[W].location>=0){let w=K[W];w===void 0&&(W==="instanceMatrix"&&x.instanceMatrix&&(w=x.instanceMatrix),W==="instanceColor"&&x.instanceColor&&(w=x.instanceColor));const B={};B.attribute=w,w&&w.data&&(B.data=w.data),z[W]=B,q++}r.attributes=z,r.attributesNum=q,r.index=L}function y(){const x=r.newAttributes;for(let C=0,Y=x.length;C<Y;C++)x[C]=0}function m(x){p(x,0)}function p(x,C){const Y=r.newAttributes,L=r.enabledAttributes,z=r.attributeDivisors;Y[x]=1,L[x]===0&&(i.enableVertexAttribArray(x),L[x]=1),z[x]!==C&&(i.vertexAttribDivisor(x,C),z[x]=C)}function M(){const x=r.newAttributes,C=r.enabledAttributes;for(let Y=0,L=C.length;Y<L;Y++)C[Y]!==x[Y]&&(i.disableVertexAttribArray(Y),C[Y]=0)}function T(x,C,Y,L,z,K,q){q===!0?i.vertexAttribIPointer(x,C,Y,z,K):i.vertexAttribPointer(x,C,Y,L,z,K)}function v(x,C,Y,L){y();const z=L.attributes,K=Y.getAttributes(),q=C.defaultAttributeValues;for(const j in K){const W=K[j];if(W.location>=0){let le=z[j];if(le===void 0&&(j==="instanceMatrix"&&x.instanceMatrix&&(le=x.instanceMatrix),j==="instanceColor"&&x.instanceColor&&(le=x.instanceColor)),le!==void 0){const w=le.normalized,B=le.itemSize,ne=e.get(le);if(ne===void 0)continue;const oe=ne.buffer,U=ne.type,ee=ne.bytesPerElement,ce=U===i.INT||U===i.UNSIGNED_INT||le.gpuType===fo;if(le.isInterleavedBufferAttribute){const te=le.data,_e=te.stride,Ce=le.offset;if(te.isInstancedInterleavedBuffer){for(let De=0;De<W.locationSize;De++)p(W.location+De,te.meshPerAttribute);x.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let De=0;De<W.locationSize;De++)m(W.location+De);i.bindBuffer(i.ARRAY_BUFFER,oe);for(let De=0;De<W.locationSize;De++)T(W.location+De,B/W.locationSize,U,w,_e*ee,(Ce+B/W.locationSize*De)*ee,ce)}else{if(le.isInstancedBufferAttribute){for(let te=0;te<W.locationSize;te++)p(W.location+te,le.meshPerAttribute);x.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let te=0;te<W.locationSize;te++)m(W.location+te);i.bindBuffer(i.ARRAY_BUFFER,oe);for(let te=0;te<W.locationSize;te++)T(W.location+te,B/W.locationSize,U,w,B*ee,B/W.locationSize*te*ee,ce)}}else if(q!==void 0){const w=q[j];if(w!==void 0)switch(w.length){case 2:i.vertexAttrib2fv(W.location,w);break;case 3:i.vertexAttrib3fv(W.location,w);break;case 4:i.vertexAttrib4fv(W.location,w);break;default:i.vertexAttrib1fv(W.location,w)}}}}M()}function O(){P();for(const x in n){const C=n[x];for(const Y in C){const L=C[Y];for(const z in L)h(L[z].object),delete L[z];delete C[Y]}delete n[x]}}function R(x){if(n[x.id]===void 0)return;const C=n[x.id];for(const Y in C){const L=C[Y];for(const z in L)h(L[z].object),delete L[z];delete C[Y]}delete n[x.id]}function A(x){for(const C in n){const Y=n[C];if(Y[x.id]===void 0)continue;const L=Y[x.id];for(const z in L)h(L[z].object),delete L[z];delete Y[x.id]}}function P(){S(),a=!0,r!==s&&(r=s,c(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:P,resetDefaultState:S,dispose:O,releaseStatesOfGeometry:R,releaseStatesOfProgram:A,initAttributes:y,enableAttribute:m,disableUnusedAttributes:M}}function jp(i,e,t){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),t.update(h,n,1)}function a(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),t.update(h,n,u))}function o(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];t.update(d,n,1)}function l(c,h,u,f){if(u===0)return;const d=e.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<c.length;g++)a(c[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,u);let g=0;for(let y=0;y<u;y++)g+=h[y]*f[y];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function qp(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const A=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(A){return!(A!==an&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){const P=A===Rs&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==In&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==Pn&&!P)}function l(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),O=g>0,R=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:M,maxVaryings:T,maxFragmentUniforms:v,vertexTextures:O,maxSamples:R}}function Yp(i){const e=this;let t=null,n=0,s=!1,r=!1;const a=new sn,o=new Ie,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){const g=u.clippingPlanes,y=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{const M=r?0:n,T=M*4;let v=p.clippingState||null;l.value=v,v=h(g,f,T,d);for(let O=0;O!==T;++O)v[O]=t[O];p.clippingState=v,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,d,g){const y=u!==null?u.length:0;let m=null;if(y!==0){if(m=l.value,g!==!0||m===null){const p=d+y*4,M=f.matrixWorldInverse;o.getNormalMatrix(M),(m===null||m.length<p)&&(m=new Float32Array(p));for(let T=0,v=d;T!==y;++T,v+=4)a.copy(u[T]).applyMatrix4(M,o),a.normal.toArray(m,v),m[v+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,m}}function $p(i){let e=new WeakMap;function t(a,o){return o===Pa?a.mapping=Ki:o===ka&&(a.mapping=Zi),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===Pa||o===ka)if(e.has(a)){const l=e.get(a).texture;return t(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new rd(l.height);return c.fromEquirectangularTexture(i,a),e.set(a,c),a.addEventListener("dispose",s),t(c.texture,a.mapping)}else return null}}return a}function s(a){const o=a.target;o.removeEventListener("dispose",s);const l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}class Kp extends Oc{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const Vi=4,ml=[.125,.215,.35,.446,.526,.582],fi=20,ra=new Kp,gl=new ze;let aa=null,oa=0,la=0,ca=!1;const ui=(1+Math.sqrt(5))/2,Ni=1/ui,yl=[new D(-ui,Ni,0),new D(ui,Ni,0),new D(-Ni,0,ui),new D(Ni,0,ui),new D(0,ui,-Ni),new D(0,ui,Ni),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)];class _l{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){aa=this._renderer.getRenderTarget(),oa=this._renderer.getActiveCubeFace(),la=this._renderer.getActiveMipmapLevel(),ca=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=xl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=bl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(aa,oa,la),this._renderer.xr.enabled=ca,e.scissorTest=!1,er(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ki||e.mapping===Zi?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),aa=this._renderer.getRenderTarget(),oa=this._renderer.getActiveCubeFace(),la=this._renderer.getActiveMipmapLevel(),ca=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Kt,minFilter:Kt,generateMipmaps:!1,type:Rs,format:an,colorSpace:ts,depthBuffer:!1},s=vl(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=vl(e,t,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Zp(r)),this._blurMaterial=Jp(r,e,t)}return s}_compileMaterial(e){const t=new Ct(this._lodPlanes[0],e);this._renderer.compile(t,ra)}_sceneToCubeUV(e,t,n,s){const o=new $t(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(gl),h.toneMapping=Zn,h.autoClear=!1;const d=new Jn({name:"PMREM.Background",side:Bt,depthWrite:!1,depthTest:!1}),g=new Ct(new Ds,d);let y=!1;const m=e.background;m?m.isColor&&(d.color.copy(m),e.background=null,y=!0):(d.color.copy(gl),y=!0);for(let p=0;p<6;p++){const M=p%3;M===0?(o.up.set(0,l[p],0),o.lookAt(c[p],0,0)):M===1?(o.up.set(0,0,l[p]),o.lookAt(0,c[p],0)):(o.up.set(0,l[p],0),o.lookAt(0,0,c[p]));const T=this._cubeSize;er(s,M*T,p>2?T:0,T,T),h.setRenderTarget(s),y&&h.render(g,o),h.render(e,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=u,e.background=m}_textureToCubeUV(e,t){const n=this._renderer,s=e.mapping===Ki||e.mapping===Zi;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=xl()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=bl());const r=s?this._cubemapMaterial:this._equirectMaterial,a=new Ct(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;const l=this._cubeSize;er(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,ra)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=yl[(s-r-1)%yl.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,s,r){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new Ct(this._lodPlanes[s],c),f=c.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*fi-1),y=r/g,m=isFinite(r)?1+Math.floor(h*y):fi;m>fi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${fi}`);const p=[];let M=0;for(let A=0;A<fi;++A){const P=A/y,S=Math.exp(-P*P/2);p.push(S),A===0?M+=S:A<m&&(M+=2*S)}for(let A=0;A<p.length;A++)p[A]=p[A]/M;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);const{_lodMax:T}=this;f.dTheta.value=g,f.mipInt.value=T-n;const v=this._sizeLods[s],O=3*v*(s>T-Vi?s-T+Vi:0),R=4*(this._cubeSize-v);er(t,O,R,3*v,2*v),l.setRenderTarget(t),l.render(u,ra)}}function Zp(i){const e=[],t=[],n=[];let s=i;const r=i-Vi+1+ml.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);t.push(o);let l=1/o;a>i-Vi?l=ml[a-i+Vi-1]:a===0&&(l=0),n.push(l);const c=1/(o-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,y=3,m=2,p=1,M=new Float32Array(y*g*d),T=new Float32Array(m*g*d),v=new Float32Array(p*g*d);for(let R=0;R<d;R++){const A=R%3*2/3-1,P=R>2?0:-1,S=[A,P,0,A+2/3,P,0,A+2/3,P+1,0,A,P,0,A+2/3,P+1,0,A,P+1,0];M.set(S,y*g*R),T.set(f,m*g*R);const x=[R,R,R,R,R,R];v.set(x,p*g*R)}const O=new Zt;O.setAttribute("position",new Wt(M,y)),O.setAttribute("uv",new Wt(T,m)),O.setAttribute("faceIndex",new Wt(v,p)),e.push(O),s>Vi&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function vl(i,e,t){const n=new vi(i,e,t);return n.texture.mapping=Dr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function er(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Jp(i,e,t){const n=new Float32Array(fi),s=new D(0,1,0);return new Fn({name:"SphericalGaussianBlur",defines:{n:fi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:xo(),fragmentShader:`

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
		`,blending:Kn,depthTest:!1,depthWrite:!1})}function bl(){return new Fn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:xo(),fragmentShader:`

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
		`,blending:Kn,depthTest:!1,depthWrite:!1})}function xl(){return new Fn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:xo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Kn,depthTest:!1,depthWrite:!1})}function xo(){return`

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
	`}function Qp(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){const l=o.mapping,c=l===Pa||l===ka,h=l===Ki||l===Zi;if(c||h){let u=e.get(o);const f=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return t===null&&(t=new _l(i)),u=c?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{const d=o.image;return c&&d&&d.height>0||h&&d&&s(d)?(t===null&&(t=new _l(i)),u=c?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let l=0;const c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){const l=o.target;l.removeEventListener("dispose",r);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function em(i){const e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&gs("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function tm(i,e,t,n){const s={},r=new WeakMap;function a(u){const f=u.target;f.index!==null&&e.remove(f.index);for(const g in f.attributes)e.remove(f.attributes[g]);for(const g in f.morphAttributes){const y=f.morphAttributes[g];for(let m=0,p=y.length;m<p;m++)e.remove(y[m])}f.removeEventListener("dispose",a),delete s[f.id];const d=r.get(f);d&&(e.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function o(u,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,t.memory.geometries++),f}function l(u){const f=u.attributes;for(const g in f)e.update(f[g],i.ARRAY_BUFFER);const d=u.morphAttributes;for(const g in d){const y=d[g];for(let m=0,p=y.length;m<p;m++)e.update(y[m],i.ARRAY_BUFFER)}}function c(u){const f=[],d=u.index,g=u.attributes.position;let y=0;if(d!==null){const M=d.array;y=d.version;for(let T=0,v=M.length;T<v;T+=3){const O=M[T+0],R=M[T+1],A=M[T+2];f.push(O,R,R,A,A,O)}}else if(g!==void 0){const M=g.array;y=g.version;for(let T=0,v=M.length/3-1;T<v;T+=3){const O=T+0,R=T+1,A=T+2;f.push(O,R,R,A,A,O)}}else return;const m=new(kc(f)?Nc:Ic)(f,1);m.version=y;const p=r.get(u);p&&e.remove(p),r.set(u,m)}function h(u){const f=r.get(u);if(f){const d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function nm(i,e,t){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,d){i.drawElements(n,d,r,f*a),t.update(d,n,1)}function c(f,d,g){g!==0&&(i.drawElementsInstanced(n,d,r,f*a,g),t.update(d,n,g))}function h(f,d,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];t.update(m,n,1)}function u(f,d,g,y){if(g===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)c(f[p]/a,d[p],y[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,y,0,g);let p=0;for(let M=0;M<g;M++)p+=d[M]*y[M];t.update(p,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function im(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function sm(i,e,t){const n=new WeakMap,s=new mt;function r(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let f=n.get(o);if(f===void 0||f.count!==u){let x=function(){P.dispose(),n.delete(o),o.removeEventListener("dispose",x)};var d=x;f!==void 0&&f.texture.dispose();const g=o.morphAttributes.position!==void 0,y=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],M=o.morphAttributes.normal||[],T=o.morphAttributes.color||[];let v=0;g===!0&&(v=1),y===!0&&(v=2),m===!0&&(v=3);let O=o.attributes.position.count*v,R=1;O>e.maxTextureSize&&(R=Math.ceil(O/e.maxTextureSize),O=e.maxTextureSize);const A=new Float32Array(O*R*4*u),P=new Lc(A,O,R,u);P.type=Pn,P.needsUpdate=!0;const S=v*4;for(let C=0;C<u;C++){const Y=p[C],L=M[C],z=T[C],K=O*R*4*C;for(let q=0;q<Y.count;q++){const j=q*S;g===!0&&(s.fromBufferAttribute(Y,q),A[K+j+0]=s.x,A[K+j+1]=s.y,A[K+j+2]=s.z,A[K+j+3]=0),y===!0&&(s.fromBufferAttribute(L,q),A[K+j+4]=s.x,A[K+j+5]=s.y,A[K+j+6]=s.z,A[K+j+7]=0),m===!0&&(s.fromBufferAttribute(z,q),A[K+j+8]=s.x,A[K+j+9]=s.y,A[K+j+10]=s.z,A[K+j+11]=z.itemSize===4?s.w:1)}}f={count:u,texture:P,size:new Oe(O,R)},n.set(o,f),o.addEventListener("dispose",x)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let g=0;for(let m=0;m<c.length;m++)g+=c[m];const y=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(i,"morphTargetBaseInfluence",y),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function rm(i,e,t,n){let s=new WeakMap;function r(l){const c=n.render.frame,h=l.geometry,u=e.get(l,h);if(s.get(u)!==c&&(e.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return u}function a(){s=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}class Gc extends It{constructor(e,t,n,s,r,a,o,l,c,h=qi){if(h!==qi&&h!==Qi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===qi&&(n=_i),n===void 0&&h===Qi&&(n=Ji),super(null,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:ln,this.minFilter=l!==void 0?l:ln,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const Vc=new It,wl=new Gc(1,1),Wc=new Lc,Xc=new Vu,jc=new zc,Sl=[],Ml=[],El=new Float32Array(16),Tl=new Float32Array(9),Al=new Float32Array(4);function ss(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let r=Sl[s];if(r===void 0&&(r=new Float32Array(s),Sl[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function vt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function bt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Ur(i,e){let t=Ml[e];t===void 0&&(t=new Int32Array(e),Ml[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function am(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function om(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(vt(t,e))return;i.uniform2fv(this.addr,e),bt(t,e)}}function lm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(vt(t,e))return;i.uniform3fv(this.addr,e),bt(t,e)}}function cm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(vt(t,e))return;i.uniform4fv(this.addr,e),bt(t,e)}}function hm(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(vt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),bt(t,e)}else{if(vt(t,n))return;Al.set(n),i.uniformMatrix2fv(this.addr,!1,Al),bt(t,n)}}function um(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(vt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),bt(t,e)}else{if(vt(t,n))return;Tl.set(n),i.uniformMatrix3fv(this.addr,!1,Tl),bt(t,n)}}function dm(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(vt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),bt(t,e)}else{if(vt(t,n))return;El.set(n),i.uniformMatrix4fv(this.addr,!1,El),bt(t,n)}}function fm(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function pm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(vt(t,e))return;i.uniform2iv(this.addr,e),bt(t,e)}}function mm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(vt(t,e))return;i.uniform3iv(this.addr,e),bt(t,e)}}function gm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(vt(t,e))return;i.uniform4iv(this.addr,e),bt(t,e)}}function ym(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function _m(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(vt(t,e))return;i.uniform2uiv(this.addr,e),bt(t,e)}}function vm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(vt(t,e))return;i.uniform3uiv(this.addr,e),bt(t,e)}}function bm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(vt(t,e))return;i.uniform4uiv(this.addr,e),bt(t,e)}}function xm(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(wl.compareFunction=Pc,r=wl):r=Vc,t.setTexture2D(e||r,s)}function wm(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Xc,s)}function Sm(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||jc,s)}function Mm(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Wc,s)}function Em(i){switch(i){case 5126:return am;case 35664:return om;case 35665:return lm;case 35666:return cm;case 35674:return hm;case 35675:return um;case 35676:return dm;case 5124:case 35670:return fm;case 35667:case 35671:return pm;case 35668:case 35672:return mm;case 35669:case 35673:return gm;case 5125:return ym;case 36294:return _m;case 36295:return vm;case 36296:return bm;case 35678:case 36198:case 36298:case 36306:case 35682:return xm;case 35679:case 36299:case 36307:return wm;case 35680:case 36300:case 36308:case 36293:return Sm;case 36289:case 36303:case 36311:case 36292:return Mm}}function Tm(i,e){i.uniform1fv(this.addr,e)}function Am(i,e){const t=ss(e,this.size,2);i.uniform2fv(this.addr,t)}function Rm(i,e){const t=ss(e,this.size,3);i.uniform3fv(this.addr,t)}function Cm(i,e){const t=ss(e,this.size,4);i.uniform4fv(this.addr,t)}function Pm(i,e){const t=ss(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function km(i,e){const t=ss(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Dm(i,e){const t=ss(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Lm(i,e){i.uniform1iv(this.addr,e)}function Um(i,e){i.uniform2iv(this.addr,e)}function Im(i,e){i.uniform3iv(this.addr,e)}function Nm(i,e){i.uniform4iv(this.addr,e)}function Fm(i,e){i.uniform1uiv(this.addr,e)}function Om(i,e){i.uniform2uiv(this.addr,e)}function zm(i,e){i.uniform3uiv(this.addr,e)}function Bm(i,e){i.uniform4uiv(this.addr,e)}function Hm(i,e,t){const n=this.cache,s=e.length,r=Ur(t,s);vt(n,r)||(i.uniform1iv(this.addr,r),bt(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||Vc,r[a])}function Gm(i,e,t){const n=this.cache,s=e.length,r=Ur(t,s);vt(n,r)||(i.uniform1iv(this.addr,r),bt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Xc,r[a])}function Vm(i,e,t){const n=this.cache,s=e.length,r=Ur(t,s);vt(n,r)||(i.uniform1iv(this.addr,r),bt(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||jc,r[a])}function Wm(i,e,t){const n=this.cache,s=e.length,r=Ur(t,s);vt(n,r)||(i.uniform1iv(this.addr,r),bt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Wc,r[a])}function Xm(i){switch(i){case 5126:return Tm;case 35664:return Am;case 35665:return Rm;case 35666:return Cm;case 35674:return Pm;case 35675:return km;case 35676:return Dm;case 5124:case 35670:return Lm;case 35667:case 35671:return Um;case 35668:case 35672:return Im;case 35669:case 35673:return Nm;case 5125:return Fm;case 36294:return Om;case 36295:return zm;case 36296:return Bm;case 35678:case 36198:case 36298:case 36306:case 35682:return Hm;case 35679:case 36299:case 36307:return Gm;case 35680:case 36300:case 36308:case 36293:return Vm;case 36289:case 36303:case 36311:case 36292:return Wm}}class jm{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Em(t.type)}}class qm{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Xm(t.type)}}class Ym{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(e,t[o.id],n)}}}const ha=/(\w+)(\])?(\[|\.)?/g;function Rl(i,e){i.seq.push(e),i.map[e.id]=e}function $m(i,e,t){const n=i.name,s=n.length;for(ha.lastIndex=0;;){const r=ha.exec(n),a=ha.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Rl(t,c===void 0?new jm(o,i,e):new qm(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new Ym(o),Rl(t,u)),t=u}}}class xr{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);$m(r,a,this)}}setValue(e,t,n,s){const r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){const o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,r=e.length;s!==r;++s){const a=e[s];a.id in t&&n.push(a)}return n}}function Cl(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const Km=37297;let Zm=0;function Jm(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}const Pl=new Ie;function Qm(i){qe._getMatrix(Pl,qe.workingColorSpace,i);const e=`mat3( ${Pl.elements.map(t=>t.toFixed(4))} )`;switch(qe.getTransfer(i)){case Lr:return[e,"LinearTransferOETF"];case et:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function kl(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+Jm(i.getShaderSource(e),a)}else return s}function eg(i,e){const t=Qm(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function tg(i,e){let t;switch(e){case eu:t="Linear";break;case tu:t="Reinhard";break;case nu:t="Cineon";break;case iu:t="ACESFilmic";break;case ru:t="AgX";break;case au:t="Neutral";break;case su:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const tr=new D;function ng(){qe.getLuminanceCoefficients(tr);const i=tr.x.toFixed(4),e=tr.y.toFixed(4),t=tr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ig(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ys).join(`
`)}function sg(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function rg(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(e,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function ys(i){return i!==""}function Dl(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Ll(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const ag=/^[ \t]*#include +<([\w\d./]+)>/gm;function oo(i){return i.replace(ag,lg)}const og=new Map;function lg(i,e){let t=Fe[e];if(t===void 0){const n=og.get(e);if(n!==void 0)t=Fe[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return oo(t)}const cg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ul(i){return i.replace(cg,hg)}function hg(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Il(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function ug(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===yc?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Lh?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===An&&(e="SHADOWMAP_TYPE_VSM"),e}function dg(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ki:case Zi:e="ENVMAP_TYPE_CUBE";break;case Dr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function fg(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Zi:e="ENVMAP_MODE_REFRACTION";break}return e}function pg(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case _c:e="ENVMAP_BLENDING_MULTIPLY";break;case Jh:e="ENVMAP_BLENDING_MIX";break;case Qh:e="ENVMAP_BLENDING_ADD";break}return e}function mg(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function gg(i,e,t,n){const s=i.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=ug(t),c=dg(t),h=fg(t),u=pg(t),f=mg(t),d=ig(t),g=sg(r),y=s.createProgram();let m,p,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ys).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ys).join(`
`),p.length>0&&(p+=`
`)):(m=[Il(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ys).join(`
`),p=[Il(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Zn?"#define TONE_MAPPING":"",t.toneMapping!==Zn?Fe.tonemapping_pars_fragment:"",t.toneMapping!==Zn?tg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Fe.colorspace_pars_fragment,eg("linearToOutputTexel",t.outputColorSpace),ng(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ys).join(`
`)),a=oo(a),a=Dl(a,t),a=Ll(a,t),o=oo(o),o=Dl(o,t),o=Ll(o,t),a=Ul(a),o=Ul(o),t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===qo?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===qo?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const T=M+m+a,v=M+p+o,O=Cl(s,s.VERTEX_SHADER,T),R=Cl(s,s.FRAGMENT_SHADER,v);s.attachShader(y,O),s.attachShader(y,R),t.index0AttributeName!==void 0?s.bindAttribLocation(y,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function A(C){if(i.debug.checkShaderErrors){const Y=s.getProgramInfoLog(y).trim(),L=s.getShaderInfoLog(O).trim(),z=s.getShaderInfoLog(R).trim();let K=!0,q=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(K=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,y,O,R);else{const j=kl(s,O,"vertex"),W=kl(s,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+Y+`
`+j+`
`+W)}else Y!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Y):(L===""||z==="")&&(q=!1);q&&(C.diagnostics={runnable:K,programLog:Y,vertexShader:{log:L,prefix:m},fragmentShader:{log:z,prefix:p}})}s.deleteShader(O),s.deleteShader(R),P=new xr(s,y),S=rg(s,y)}let P;this.getUniforms=function(){return P===void 0&&A(this),P};let S;this.getAttributes=function(){return S===void 0&&A(this),S};let x=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=s.getProgramParameter(y,Km)),x},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Zm++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=O,this.fragmentShader=R,this}let yg=0;class _g{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new vg(e),t.set(e,n)),n}}class vg{constructor(e){this.id=yg++,this.code=e,this.usedTimes=0}}function bg(i,e,t,n,s,r,a){const o=new bo,l=new _g,c=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures;let d=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(S){return c.add(S),S===0?"uv":`uv${S}`}function m(S,x,C,Y,L){const z=Y.fog,K=L.geometry,q=S.isMeshStandardMaterial?Y.environment:null,j=(S.isMeshStandardMaterial?t:e).get(S.envMap||q),W=j&&j.mapping===Dr?j.image.height:null,le=g[S.type];S.precision!==null&&(d=s.getMaxPrecision(S.precision),d!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",d,"instead."));const w=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,B=w!==void 0?w.length:0;let ne=0;K.morphAttributes.position!==void 0&&(ne=1),K.morphAttributes.normal!==void 0&&(ne=2),K.morphAttributes.color!==void 0&&(ne=3);let oe,U,ee,ce;if(le){const Je=gn[le];oe=Je.vertexShader,U=Je.fragmentShader}else oe=S.vertexShader,U=S.fragmentShader,l.update(S),ee=l.getVertexShaderID(S),ce=l.getFragmentShaderID(S);const te=i.getRenderTarget(),_e=i.state.buffers.depth.getReversed(),Ce=L.isInstancedMesh===!0,De=L.isBatchedMesh===!0,nt=!!S.map,Be=!!S.matcap,ct=!!j,F=!!S.aoMap,Xt=!!S.lightMap,He=!!S.bumpMap,Ge=!!S.normalMap,Ae=!!S.displacementMap,rt=!!S.emissiveMap,Te=!!S.metalnessMap,E=!!S.roughnessMap,_=S.anisotropy>0,H=S.clearcoat>0,J=S.dispersion>0,ie=S.iridescence>0,Z=S.sheen>0,Me=S.transmission>0,de=_&&!!S.anisotropyMap,ye=H&&!!S.clearcoatMap,je=H&&!!S.clearcoatNormalMap,re=H&&!!S.clearcoatRoughnessMap,ve=ie&&!!S.iridescenceMap,Re=ie&&!!S.iridescenceThicknessMap,Pe=Z&&!!S.sheenColorMap,be=Z&&!!S.sheenRoughnessMap,Ve=!!S.specularMap,Ne=!!S.specularColorMap,it=!!S.specularIntensityMap,k=Me&&!!S.transmissionMap,ue=Me&&!!S.thicknessMap,X=!!S.gradientMap,Q=!!S.alphaMap,me=S.alphaTest>0,fe=!!S.alphaHash,Le=!!S.extensions;let dt=Zn;S.toneMapped&&(te===null||te.isXRRenderTarget===!0)&&(dt=i.toneMapping);const Mt={shaderID:le,shaderType:S.type,shaderName:S.name,vertexShader:oe,fragmentShader:U,defines:S.defines,customVertexShaderID:ee,customFragmentShaderID:ce,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:d,batching:De,batchingColor:De&&L._colorsTexture!==null,instancing:Ce,instancingColor:Ce&&L.instanceColor!==null,instancingMorph:Ce&&L.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:te===null?i.outputColorSpace:te.isXRRenderTarget===!0?te.texture.colorSpace:ts,alphaToCoverage:!!S.alphaToCoverage,map:nt,matcap:Be,envMap:ct,envMapMode:ct&&j.mapping,envMapCubeUVHeight:W,aoMap:F,lightMap:Xt,bumpMap:He,normalMap:Ge,displacementMap:f&&Ae,emissiveMap:rt,normalMapObjectSpace:Ge&&S.normalMapType===uu,normalMapTangentSpace:Ge&&S.normalMapType===hu,metalnessMap:Te,roughnessMap:E,anisotropy:_,anisotropyMap:de,clearcoat:H,clearcoatMap:ye,clearcoatNormalMap:je,clearcoatRoughnessMap:re,dispersion:J,iridescence:ie,iridescenceMap:ve,iridescenceThicknessMap:Re,sheen:Z,sheenColorMap:Pe,sheenRoughnessMap:be,specularMap:Ve,specularColorMap:Ne,specularIntensityMap:it,transmission:Me,transmissionMap:k,thicknessMap:ue,gradientMap:X,opaque:S.transparent===!1&&S.blending===ji&&S.alphaToCoverage===!1,alphaMap:Q,alphaTest:me,alphaHash:fe,combine:S.combine,mapUv:nt&&y(S.map.channel),aoMapUv:F&&y(S.aoMap.channel),lightMapUv:Xt&&y(S.lightMap.channel),bumpMapUv:He&&y(S.bumpMap.channel),normalMapUv:Ge&&y(S.normalMap.channel),displacementMapUv:Ae&&y(S.displacementMap.channel),emissiveMapUv:rt&&y(S.emissiveMap.channel),metalnessMapUv:Te&&y(S.metalnessMap.channel),roughnessMapUv:E&&y(S.roughnessMap.channel),anisotropyMapUv:de&&y(S.anisotropyMap.channel),clearcoatMapUv:ye&&y(S.clearcoatMap.channel),clearcoatNormalMapUv:je&&y(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:re&&y(S.clearcoatRoughnessMap.channel),iridescenceMapUv:ve&&y(S.iridescenceMap.channel),iridescenceThicknessMapUv:Re&&y(S.iridescenceThicknessMap.channel),sheenColorMapUv:Pe&&y(S.sheenColorMap.channel),sheenRoughnessMapUv:be&&y(S.sheenRoughnessMap.channel),specularMapUv:Ve&&y(S.specularMap.channel),specularColorMapUv:Ne&&y(S.specularColorMap.channel),specularIntensityMapUv:it&&y(S.specularIntensityMap.channel),transmissionMapUv:k&&y(S.transmissionMap.channel),thicknessMapUv:ue&&y(S.thicknessMap.channel),alphaMapUv:Q&&y(S.alphaMap.channel),vertexTangents:!!K.attributes.tangent&&(Ge||_),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!K.attributes.uv&&(nt||Q),fog:!!z,useFog:S.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:_e,skinning:L.isSkinnedMesh===!0,morphTargets:K.morphAttributes.position!==void 0,morphNormals:K.morphAttributes.normal!==void 0,morphColors:K.morphAttributes.color!==void 0,morphTargetsCount:B,morphTextureStride:ne,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:dt,decodeVideoTexture:nt&&S.map.isVideoTexture===!0&&qe.getTransfer(S.map.colorSpace)===et,decodeVideoTextureEmissive:rt&&S.emissiveMap.isVideoTexture===!0&&qe.getTransfer(S.emissiveMap.colorSpace)===et,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===yn,flipSided:S.side===Bt,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Le&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Le&&S.extensions.multiDraw===!0||De)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Mt.vertexUv1s=c.has(1),Mt.vertexUv2s=c.has(2),Mt.vertexUv3s=c.has(3),c.clear(),Mt}function p(S){const x=[];if(S.shaderID?x.push(S.shaderID):(x.push(S.customVertexShaderID),x.push(S.customFragmentShaderID)),S.defines!==void 0)for(const C in S.defines)x.push(C),x.push(S.defines[C]);return S.isRawShaderMaterial===!1&&(M(x,S),T(x,S),x.push(i.outputColorSpace)),x.push(S.customProgramCacheKey),x.join()}function M(S,x){S.push(x.precision),S.push(x.outputColorSpace),S.push(x.envMapMode),S.push(x.envMapCubeUVHeight),S.push(x.mapUv),S.push(x.alphaMapUv),S.push(x.lightMapUv),S.push(x.aoMapUv),S.push(x.bumpMapUv),S.push(x.normalMapUv),S.push(x.displacementMapUv),S.push(x.emissiveMapUv),S.push(x.metalnessMapUv),S.push(x.roughnessMapUv),S.push(x.anisotropyMapUv),S.push(x.clearcoatMapUv),S.push(x.clearcoatNormalMapUv),S.push(x.clearcoatRoughnessMapUv),S.push(x.iridescenceMapUv),S.push(x.iridescenceThicknessMapUv),S.push(x.sheenColorMapUv),S.push(x.sheenRoughnessMapUv),S.push(x.specularMapUv),S.push(x.specularColorMapUv),S.push(x.specularIntensityMapUv),S.push(x.transmissionMapUv),S.push(x.thicknessMapUv),S.push(x.combine),S.push(x.fogExp2),S.push(x.sizeAttenuation),S.push(x.morphTargetsCount),S.push(x.morphAttributeCount),S.push(x.numDirLights),S.push(x.numPointLights),S.push(x.numSpotLights),S.push(x.numSpotLightMaps),S.push(x.numHemiLights),S.push(x.numRectAreaLights),S.push(x.numDirLightShadows),S.push(x.numPointLightShadows),S.push(x.numSpotLightShadows),S.push(x.numSpotLightShadowsWithMaps),S.push(x.numLightProbes),S.push(x.shadowMapType),S.push(x.toneMapping),S.push(x.numClippingPlanes),S.push(x.numClipIntersection),S.push(x.depthPacking)}function T(S,x){o.disableAll(),x.supportsVertexTextures&&o.enable(0),x.instancing&&o.enable(1),x.instancingColor&&o.enable(2),x.instancingMorph&&o.enable(3),x.matcap&&o.enable(4),x.envMap&&o.enable(5),x.normalMapObjectSpace&&o.enable(6),x.normalMapTangentSpace&&o.enable(7),x.clearcoat&&o.enable(8),x.iridescence&&o.enable(9),x.alphaTest&&o.enable(10),x.vertexColors&&o.enable(11),x.vertexAlphas&&o.enable(12),x.vertexUv1s&&o.enable(13),x.vertexUv2s&&o.enable(14),x.vertexUv3s&&o.enable(15),x.vertexTangents&&o.enable(16),x.anisotropy&&o.enable(17),x.alphaHash&&o.enable(18),x.batching&&o.enable(19),x.dispersion&&o.enable(20),x.batchingColor&&o.enable(21),S.push(o.mask),o.disableAll(),x.fog&&o.enable(0),x.useFog&&o.enable(1),x.flatShading&&o.enable(2),x.logarithmicDepthBuffer&&o.enable(3),x.reverseDepthBuffer&&o.enable(4),x.skinning&&o.enable(5),x.morphTargets&&o.enable(6),x.morphNormals&&o.enable(7),x.morphColors&&o.enable(8),x.premultipliedAlpha&&o.enable(9),x.shadowMapEnabled&&o.enable(10),x.doubleSided&&o.enable(11),x.flipSided&&o.enable(12),x.useDepthPacking&&o.enable(13),x.dithering&&o.enable(14),x.transmission&&o.enable(15),x.sheen&&o.enable(16),x.opaque&&o.enable(17),x.pointsUvs&&o.enable(18),x.decodeVideoTexture&&o.enable(19),x.decodeVideoTextureEmissive&&o.enable(20),x.alphaToCoverage&&o.enable(21),S.push(o.mask)}function v(S){const x=g[S.type];let C;if(x){const Y=gn[x];C=td.clone(Y.uniforms)}else C=S.uniforms;return C}function O(S,x){let C;for(let Y=0,L=h.length;Y<L;Y++){const z=h[Y];if(z.cacheKey===x){C=z,++C.usedTimes;break}}return C===void 0&&(C=new gg(i,x,S,r),h.push(C)),C}function R(S){if(--S.usedTimes===0){const x=h.indexOf(S);h[x]=h[h.length-1],h.pop(),S.destroy()}}function A(S){l.remove(S)}function P(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:v,acquireProgram:O,releaseProgram:R,releaseShaderCache:A,programs:h,dispose:P}}function xg(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function wg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Nl(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Fl(){const i=[];let e=0;const t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u,f,d,g,y,m){let p=i[e];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:y,group:m},i[e]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=y,p.group=m),e++,p}function o(u,f,d,g,y,m){const p=a(u,f,d,g,y,m);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):t.push(p)}function l(u,f,d,g,y,m){const p=a(u,f,d,g,y,m);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):t.unshift(p)}function c(u,f){t.length>1&&t.sort(u||wg),n.length>1&&n.sort(f||Nl),s.length>1&&s.sort(f||Nl)}function h(){for(let u=e,f=i.length;u<f;u++){const d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function Sg(){let i=new WeakMap;function e(n,s){const r=i.get(n);let a;return r===void 0?(a=new Fl,i.set(n,[a])):s>=r.length?(a=new Fl,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Mg(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new D,color:new ze};break;case"SpotLight":t={position:new D,direction:new D,color:new ze,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new ze,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new ze,groundColor:new ze};break;case"RectAreaLight":t={color:new ze,position:new D,halfWidth:new D,halfHeight:new D};break}return i[e.id]=t,t}}}function Eg(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Oe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Oe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Oe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let Tg=0;function Ag(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Rg(i){const e=new Mg,t=Eg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new D);const s=new D,r=new ut,a=new ut;function o(c){let h=0,u=0,f=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let d=0,g=0,y=0,m=0,p=0,M=0,T=0,v=0,O=0,R=0,A=0;c.sort(Ag);for(let S=0,x=c.length;S<x;S++){const C=c[S],Y=C.color,L=C.intensity,z=C.distance,K=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=Y.r*L,u+=Y.g*L,f+=Y.b*L;else if(C.isLightProbe){for(let q=0;q<9;q++)n.probe[q].addScaledVector(C.sh.coefficients[q],L);A++}else if(C.isDirectionalLight){const q=e.get(C);if(q.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const j=C.shadow,W=t.get(C);W.shadowIntensity=j.intensity,W.shadowBias=j.bias,W.shadowNormalBias=j.normalBias,W.shadowRadius=j.radius,W.shadowMapSize=j.mapSize,n.directionalShadow[d]=W,n.directionalShadowMap[d]=K,n.directionalShadowMatrix[d]=C.shadow.matrix,M++}n.directional[d]=q,d++}else if(C.isSpotLight){const q=e.get(C);q.position.setFromMatrixPosition(C.matrixWorld),q.color.copy(Y).multiplyScalar(L),q.distance=z,q.coneCos=Math.cos(C.angle),q.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),q.decay=C.decay,n.spot[y]=q;const j=C.shadow;if(C.map&&(n.spotLightMap[O]=C.map,O++,j.updateMatrices(C),C.castShadow&&R++),n.spotLightMatrix[y]=j.matrix,C.castShadow){const W=t.get(C);W.shadowIntensity=j.intensity,W.shadowBias=j.bias,W.shadowNormalBias=j.normalBias,W.shadowRadius=j.radius,W.shadowMapSize=j.mapSize,n.spotShadow[y]=W,n.spotShadowMap[y]=K,v++}y++}else if(C.isRectAreaLight){const q=e.get(C);q.color.copy(Y).multiplyScalar(L),q.halfWidth.set(C.width*.5,0,0),q.halfHeight.set(0,C.height*.5,0),n.rectArea[m]=q,m++}else if(C.isPointLight){const q=e.get(C);if(q.color.copy(C.color).multiplyScalar(C.intensity),q.distance=C.distance,q.decay=C.decay,C.castShadow){const j=C.shadow,W=t.get(C);W.shadowIntensity=j.intensity,W.shadowBias=j.bias,W.shadowNormalBias=j.normalBias,W.shadowRadius=j.radius,W.shadowMapSize=j.mapSize,W.shadowCameraNear=j.camera.near,W.shadowCameraFar=j.camera.far,n.pointShadow[g]=W,n.pointShadowMap[g]=K,n.pointShadowMatrix[g]=C.shadow.matrix,T++}n.point[g]=q,g++}else if(C.isHemisphereLight){const q=e.get(C);q.skyColor.copy(C.color).multiplyScalar(L),q.groundColor.copy(C.groundColor).multiplyScalar(L),n.hemi[p]=q,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=he.LTC_FLOAT_1,n.rectAreaLTC2=he.LTC_FLOAT_2):(n.rectAreaLTC1=he.LTC_HALF_1,n.rectAreaLTC2=he.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;const P=n.hash;(P.directionalLength!==d||P.pointLength!==g||P.spotLength!==y||P.rectAreaLength!==m||P.hemiLength!==p||P.numDirectionalShadows!==M||P.numPointShadows!==T||P.numSpotShadows!==v||P.numSpotMaps!==O||P.numLightProbes!==A)&&(n.directional.length=d,n.spot.length=y,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=T,n.pointShadowMap.length=T,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=T,n.spotLightMatrix.length=v+O-R,n.spotLightMap.length=O,n.numSpotLightShadowsWithMaps=R,n.numLightProbes=A,P.directionalLength=d,P.pointLength=g,P.spotLength=y,P.rectAreaLength=m,P.hemiLength=p,P.numDirectionalShadows=M,P.numPointShadows=T,P.numSpotShadows=v,P.numSpotMaps=O,P.numLightProbes=A,n.version=Tg++)}function l(c,h){let u=0,f=0,d=0,g=0,y=0;const m=h.matrixWorldInverse;for(let p=0,M=c.length;p<M;p++){const T=c[p];if(T.isDirectionalLight){const v=n.directional[u];v.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),u++}else if(T.isSpotLight){const v=n.spot[d];v.position.setFromMatrixPosition(T.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),d++}else if(T.isRectAreaLight){const v=n.rectArea[g];v.position.setFromMatrixPosition(T.matrixWorld),v.position.applyMatrix4(m),a.identity(),r.copy(T.matrixWorld),r.premultiply(m),a.extractRotation(r),v.halfWidth.set(T.width*.5,0,0),v.halfHeight.set(0,T.height*.5,0),v.halfWidth.applyMatrix4(a),v.halfHeight.applyMatrix4(a),g++}else if(T.isPointLight){const v=n.point[f];v.position.setFromMatrixPosition(T.matrixWorld),v.position.applyMatrix4(m),f++}else if(T.isHemisphereLight){const v=n.hemi[y];v.direction.setFromMatrixPosition(T.matrixWorld),v.direction.transformDirection(m),y++}}}return{setup:o,setupView:l,state:n}}function Ol(i){const e=new Rg(i),t=[],n=[];function s(h){c.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function a(h){n.push(h)}function o(){e.setup(t)}function l(h){e.setupView(t,h)}const c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function Cg(i){let e=new WeakMap;function t(s,r=0){const a=e.get(s);let o;return a===void 0?(o=new Ol(i),e.set(s,[o])):r>=a.length?(o=new Ol(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}class Pg extends is{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=lu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class kg extends is{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const Dg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Lg=`uniform sampler2D shadow_pass;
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
}`;function Ug(i,e,t){let n=new Bc;const s=new Oe,r=new Oe,a=new mt,o=new Pg({depthPacking:cu}),l=new kg,c={},h=t.maxTextureSize,u={[Un]:Bt,[Bt]:Un,[yn]:yn},f=new Fn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Oe},radius:{value:4}},vertexShader:Dg,fragmentShader:Lg}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const g=new Zt;g.setAttribute("position",new Wt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const y=new Ct(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=yc;let p=this.type;this.render=function(R,A,P){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||R.length===0)return;const S=i.getRenderTarget(),x=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),Y=i.state;Y.setBlending(Kn),Y.buffers.color.setClear(1,1,1,1),Y.buffers.depth.setTest(!0),Y.setScissorTest(!1);const L=p!==An&&this.type===An,z=p===An&&this.type!==An;for(let K=0,q=R.length;K<q;K++){const j=R[K],W=j.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",j,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);const le=W.getFrameExtents();if(s.multiply(le),r.copy(W.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/le.x),s.x=r.x*le.x,W.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/le.y),s.y=r.y*le.y,W.mapSize.y=r.y)),W.map===null||L===!0||z===!0){const B=this.type!==An?{minFilter:ln,magFilter:ln}:{};W.map!==null&&W.map.dispose(),W.map=new vi(s.x,s.y,B),W.map.texture.name=j.name+".shadowMap",W.camera.updateProjectionMatrix()}i.setRenderTarget(W.map),i.clear();const w=W.getViewportCount();for(let B=0;B<w;B++){const ne=W.getViewport(B);a.set(r.x*ne.x,r.y*ne.y,r.x*ne.z,r.y*ne.w),Y.viewport(a),W.updateMatrices(j,B),n=W.getFrustum(),v(A,P,W.camera,j,this.type)}W.isPointLightShadow!==!0&&this.type===An&&M(W,P),W.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(S,x,C)};function M(R,A){const P=e.update(y);f.defines.VSM_SAMPLES!==R.blurSamples&&(f.defines.VSM_SAMPLES=R.blurSamples,d.defines.VSM_SAMPLES=R.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new vi(s.x,s.y)),f.uniforms.shadow_pass.value=R.map.texture,f.uniforms.resolution.value=R.mapSize,f.uniforms.radius.value=R.radius,i.setRenderTarget(R.mapPass),i.clear(),i.renderBufferDirect(A,null,P,f,y,null),d.uniforms.shadow_pass.value=R.mapPass.texture,d.uniforms.resolution.value=R.mapSize,d.uniforms.radius.value=R.radius,i.setRenderTarget(R.map),i.clear(),i.renderBufferDirect(A,null,P,d,y,null)}function T(R,A,P,S){let x=null;const C=P.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(C!==void 0)x=C;else if(x=P.isPointLight===!0?l:o,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){const Y=x.uuid,L=A.uuid;let z=c[Y];z===void 0&&(z={},c[Y]=z);let K=z[L];K===void 0&&(K=x.clone(),z[L]=K,A.addEventListener("dispose",O)),x=K}if(x.visible=A.visible,x.wireframe=A.wireframe,S===An?x.side=A.shadowSide!==null?A.shadowSide:A.side:x.side=A.shadowSide!==null?A.shadowSide:u[A.side],x.alphaMap=A.alphaMap,x.alphaTest=A.alphaTest,x.map=A.map,x.clipShadows=A.clipShadows,x.clippingPlanes=A.clippingPlanes,x.clipIntersection=A.clipIntersection,x.displacementMap=A.displacementMap,x.displacementScale=A.displacementScale,x.displacementBias=A.displacementBias,x.wireframeLinewidth=A.wireframeLinewidth,x.linewidth=A.linewidth,P.isPointLight===!0&&x.isMeshDistanceMaterial===!0){const Y=i.properties.get(x);Y.light=P}return x}function v(R,A,P,S,x){if(R.visible===!1)return;if(R.layers.test(A.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&x===An)&&(!R.frustumCulled||n.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,R.matrixWorld);const L=e.update(R),z=R.material;if(Array.isArray(z)){const K=L.groups;for(let q=0,j=K.length;q<j;q++){const W=K[q],le=z[W.materialIndex];if(le&&le.visible){const w=T(R,le,S,x);R.onBeforeShadow(i,R,A,P,L,w,W),i.renderBufferDirect(P,null,L,w,R,W),R.onAfterShadow(i,R,A,P,L,w,W)}}}else if(z.visible){const K=T(R,z,S,x);R.onBeforeShadow(i,R,A,P,L,K,null),i.renderBufferDirect(P,null,L,K,R,null),R.onAfterShadow(i,R,A,P,L,K,null)}}const Y=R.children;for(let L=0,z=Y.length;L<z;L++)v(Y[L],A,P,S,x)}function O(R){R.target.removeEventListener("dispose",O);for(const P in c){const S=c[P],x=R.target.uuid;x in S&&(S[x].dispose(),delete S[x])}}}const Ig={[Sa]:Ma,[Ea]:Ra,[Ta]:Ca,[$i]:Aa,[Ma]:Sa,[Ra]:Ea,[Ca]:Ta,[Aa]:$i};function Ng(i,e){function t(){let k=!1;const ue=new mt;let X=null;const Q=new mt(0,0,0,0);return{setMask:function(me){X!==me&&!k&&(i.colorMask(me,me,me,me),X=me)},setLocked:function(me){k=me},setClear:function(me,fe,Le,dt,Mt){Mt===!0&&(me*=dt,fe*=dt,Le*=dt),ue.set(me,fe,Le,dt),Q.equals(ue)===!1&&(i.clearColor(me,fe,Le,dt),Q.copy(ue))},reset:function(){k=!1,X=null,Q.set(-1,0,0,0)}}}function n(){let k=!1,ue=!1,X=null,Q=null,me=null;return{setReversed:function(fe){if(ue!==fe){const Le=e.get("EXT_clip_control");ue?Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.ZERO_TO_ONE_EXT):Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.NEGATIVE_ONE_TO_ONE_EXT);const dt=me;me=null,this.setClear(dt)}ue=fe},getReversed:function(){return ue},setTest:function(fe){fe?te(i.DEPTH_TEST):_e(i.DEPTH_TEST)},setMask:function(fe){X!==fe&&!k&&(i.depthMask(fe),X=fe)},setFunc:function(fe){if(ue&&(fe=Ig[fe]),Q!==fe){switch(fe){case Sa:i.depthFunc(i.NEVER);break;case Ma:i.depthFunc(i.ALWAYS);break;case Ea:i.depthFunc(i.LESS);break;case $i:i.depthFunc(i.LEQUAL);break;case Ta:i.depthFunc(i.EQUAL);break;case Aa:i.depthFunc(i.GEQUAL);break;case Ra:i.depthFunc(i.GREATER);break;case Ca:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Q=fe}},setLocked:function(fe){k=fe},setClear:function(fe){me!==fe&&(ue&&(fe=1-fe),i.clearDepth(fe),me=fe)},reset:function(){k=!1,X=null,Q=null,me=null,ue=!1}}}function s(){let k=!1,ue=null,X=null,Q=null,me=null,fe=null,Le=null,dt=null,Mt=null;return{setTest:function(Je){k||(Je?te(i.STENCIL_TEST):_e(i.STENCIL_TEST))},setMask:function(Je){ue!==Je&&!k&&(i.stencilMask(Je),ue=Je)},setFunc:function(Je,Jt,bn){(X!==Je||Q!==Jt||me!==bn)&&(i.stencilFunc(Je,Jt,bn),X=Je,Q=Jt,me=bn)},setOp:function(Je,Jt,bn){(fe!==Je||Le!==Jt||dt!==bn)&&(i.stencilOp(Je,Jt,bn),fe=Je,Le=Jt,dt=bn)},setLocked:function(Je){k=Je},setClear:function(Je){Mt!==Je&&(i.clearStencil(Je),Mt=Je)},reset:function(){k=!1,ue=null,X=null,Q=null,me=null,fe=null,Le=null,dt=null,Mt=null}}}const r=new t,a=new n,o=new s,l=new WeakMap,c=new WeakMap;let h={},u={},f=new WeakMap,d=[],g=null,y=!1,m=null,p=null,M=null,T=null,v=null,O=null,R=null,A=new ze(0,0,0),P=0,S=!1,x=null,C=null,Y=null,L=null,z=null;const K=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let q=!1,j=0;const W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(W)[1]),q=j>=1):W.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),q=j>=2);let le=null,w={};const B=i.getParameter(i.SCISSOR_BOX),ne=i.getParameter(i.VIEWPORT),oe=new mt().fromArray(B),U=new mt().fromArray(ne);function ee(k,ue,X,Q){const me=new Uint8Array(4),fe=i.createTexture();i.bindTexture(k,fe),i.texParameteri(k,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(k,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Le=0;Le<X;Le++)k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY?i.texImage3D(ue,0,i.RGBA,1,1,Q,0,i.RGBA,i.UNSIGNED_BYTE,me):i.texImage2D(ue+Le,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,me);return fe}const ce={};ce[i.TEXTURE_2D]=ee(i.TEXTURE_2D,i.TEXTURE_2D,1),ce[i.TEXTURE_CUBE_MAP]=ee(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ce[i.TEXTURE_2D_ARRAY]=ee(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ce[i.TEXTURE_3D]=ee(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),te(i.DEPTH_TEST),a.setFunc($i),He(!1),Ge(Go),te(i.CULL_FACE),F(Kn);function te(k){h[k]!==!0&&(i.enable(k),h[k]=!0)}function _e(k){h[k]!==!1&&(i.disable(k),h[k]=!1)}function Ce(k,ue){return u[k]!==ue?(i.bindFramebuffer(k,ue),u[k]=ue,k===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=ue),k===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=ue),!0):!1}function De(k,ue){let X=d,Q=!1;if(k){X=f.get(ue),X===void 0&&(X=[],f.set(ue,X));const me=k.textures;if(X.length!==me.length||X[0]!==i.COLOR_ATTACHMENT0){for(let fe=0,Le=me.length;fe<Le;fe++)X[fe]=i.COLOR_ATTACHMENT0+fe;X.length=me.length,Q=!0}}else X[0]!==i.BACK&&(X[0]=i.BACK,Q=!0);Q&&i.drawBuffers(X)}function nt(k){return g!==k?(i.useProgram(k),g=k,!0):!1}const Be={[di]:i.FUNC_ADD,[Ih]:i.FUNC_SUBTRACT,[Nh]:i.FUNC_REVERSE_SUBTRACT};Be[Fh]=i.MIN,Be[Oh]=i.MAX;const ct={[zh]:i.ZERO,[Bh]:i.ONE,[Hh]:i.SRC_COLOR,[xa]:i.SRC_ALPHA,[qh]:i.SRC_ALPHA_SATURATE,[Xh]:i.DST_COLOR,[Vh]:i.DST_ALPHA,[Gh]:i.ONE_MINUS_SRC_COLOR,[wa]:i.ONE_MINUS_SRC_ALPHA,[jh]:i.ONE_MINUS_DST_COLOR,[Wh]:i.ONE_MINUS_DST_ALPHA,[Yh]:i.CONSTANT_COLOR,[$h]:i.ONE_MINUS_CONSTANT_COLOR,[Kh]:i.CONSTANT_ALPHA,[Zh]:i.ONE_MINUS_CONSTANT_ALPHA};function F(k,ue,X,Q,me,fe,Le,dt,Mt,Je){if(k===Kn){y===!0&&(_e(i.BLEND),y=!1);return}if(y===!1&&(te(i.BLEND),y=!0),k!==Uh){if(k!==m||Je!==S){if((p!==di||v!==di)&&(i.blendEquation(i.FUNC_ADD),p=di,v=di),Je)switch(k){case ji:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case xs:i.blendFunc(i.ONE,i.ONE);break;case Vo:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Wo:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case ji:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case xs:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Vo:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Wo:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}M=null,T=null,O=null,R=null,A.set(0,0,0),P=0,m=k,S=Je}return}me=me||ue,fe=fe||X,Le=Le||Q,(ue!==p||me!==v)&&(i.blendEquationSeparate(Be[ue],Be[me]),p=ue,v=me),(X!==M||Q!==T||fe!==O||Le!==R)&&(i.blendFuncSeparate(ct[X],ct[Q],ct[fe],ct[Le]),M=X,T=Q,O=fe,R=Le),(dt.equals(A)===!1||Mt!==P)&&(i.blendColor(dt.r,dt.g,dt.b,Mt),A.copy(dt),P=Mt),m=k,S=!1}function Xt(k,ue){k.side===yn?_e(i.CULL_FACE):te(i.CULL_FACE);let X=k.side===Bt;ue&&(X=!X),He(X),k.blending===ji&&k.transparent===!1?F(Kn):F(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),a.setFunc(k.depthFunc),a.setTest(k.depthTest),a.setMask(k.depthWrite),r.setMask(k.colorWrite);const Q=k.stencilWrite;o.setTest(Q),Q&&(o.setMask(k.stencilWriteMask),o.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),o.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),rt(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?te(i.SAMPLE_ALPHA_TO_COVERAGE):_e(i.SAMPLE_ALPHA_TO_COVERAGE)}function He(k){x!==k&&(k?i.frontFace(i.CW):i.frontFace(i.CCW),x=k)}function Ge(k){k!==kh?(te(i.CULL_FACE),k!==C&&(k===Go?i.cullFace(i.BACK):k===Dh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):_e(i.CULL_FACE),C=k}function Ae(k){k!==Y&&(q&&i.lineWidth(k),Y=k)}function rt(k,ue,X){k?(te(i.POLYGON_OFFSET_FILL),(L!==ue||z!==X)&&(i.polygonOffset(ue,X),L=ue,z=X)):_e(i.POLYGON_OFFSET_FILL)}function Te(k){k?te(i.SCISSOR_TEST):_e(i.SCISSOR_TEST)}function E(k){k===void 0&&(k=i.TEXTURE0+K-1),le!==k&&(i.activeTexture(k),le=k)}function _(k,ue,X){X===void 0&&(le===null?X=i.TEXTURE0+K-1:X=le);let Q=w[X];Q===void 0&&(Q={type:void 0,texture:void 0},w[X]=Q),(Q.type!==k||Q.texture!==ue)&&(le!==X&&(i.activeTexture(X),le=X),i.bindTexture(k,ue||ce[k]),Q.type=k,Q.texture=ue)}function H(){const k=w[le];k!==void 0&&k.type!==void 0&&(i.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function J(){try{i.compressedTexImage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ie(){try{i.compressedTexImage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Z(){try{i.texSubImage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Me(){try{i.texSubImage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function de(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ye(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function je(){try{i.texStorage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function re(){try{i.texStorage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ve(){try{i.texImage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Re(){try{i.texImage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Pe(k){oe.equals(k)===!1&&(i.scissor(k.x,k.y,k.z,k.w),oe.copy(k))}function be(k){U.equals(k)===!1&&(i.viewport(k.x,k.y,k.z,k.w),U.copy(k))}function Ve(k,ue){let X=c.get(ue);X===void 0&&(X=new WeakMap,c.set(ue,X));let Q=X.get(k);Q===void 0&&(Q=i.getUniformBlockIndex(ue,k.name),X.set(k,Q))}function Ne(k,ue){const Q=c.get(ue).get(k);l.get(ue)!==Q&&(i.uniformBlockBinding(ue,Q,k.__bindingPointIndex),l.set(ue,Q))}function it(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},le=null,w={},u={},f=new WeakMap,d=[],g=null,y=!1,m=null,p=null,M=null,T=null,v=null,O=null,R=null,A=new ze(0,0,0),P=0,S=!1,x=null,C=null,Y=null,L=null,z=null,oe.set(0,0,i.canvas.width,i.canvas.height),U.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:te,disable:_e,bindFramebuffer:Ce,drawBuffers:De,useProgram:nt,setBlending:F,setMaterial:Xt,setFlipSided:He,setCullFace:Ge,setLineWidth:Ae,setPolygonOffset:rt,setScissorTest:Te,activeTexture:E,bindTexture:_,unbindTexture:H,compressedTexImage2D:J,compressedTexImage3D:ie,texImage2D:ve,texImage3D:Re,updateUBOMapping:Ve,uniformBlockBinding:Ne,texStorage2D:je,texStorage3D:re,texSubImage2D:Z,texSubImage3D:Me,compressedTexSubImage2D:de,compressedTexSubImage3D:ye,scissor:Pe,viewport:be,reset:it}}function zl(i,e,t,n){const s=Fg(n);switch(t){case Sc:return i*e;case Ec:return i*e;case Tc:return i*e*2;case Ac:return i*e/s.components*s.byteLength;case go:return i*e/s.components*s.byteLength;case Rc:return i*e*2/s.components*s.byteLength;case yo:return i*e*2/s.components*s.byteLength;case Mc:return i*e*3/s.components*s.byteLength;case an:return i*e*4/s.components*s.byteLength;case _o:return i*e*4/s.components*s.byteLength;case gr:case yr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case _r:case vr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ia:case Fa:return Math.max(i,16)*Math.max(e,8)/4;case Ua:case Na:return Math.max(i,8)*Math.max(e,8)/2;case Oa:case za:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ba:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ha:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ga:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Va:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Wa:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Xa:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case ja:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case qa:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Ya:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case $a:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Ka:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Za:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Ja:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Qa:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case eo:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case br:case to:case no:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Cc:case io:return Math.ceil(i/4)*Math.ceil(e/4)*8;case so:case ro:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Fg(i){switch(i){case In:case bc:return{byteLength:1,components:1};case ws:case xc:case Rs:return{byteLength:2,components:1};case po:case mo:return{byteLength:2,components:4};case _i:case fo:case Pn:return{byteLength:4,components:1};case wc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function Og(i,e,t,n,s,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Oe,h=new WeakMap;let u;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(E,_){return d?new OffscreenCanvas(E,_):Mr("canvas")}function y(E,_,H){let J=1;const ie=Te(E);if((ie.width>H||ie.height>H)&&(J=H/Math.max(ie.width,ie.height)),J<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){const Z=Math.floor(J*ie.width),Me=Math.floor(J*ie.height);u===void 0&&(u=g(Z,Me));const de=_?g(Z,Me):u;return de.width=Z,de.height=Me,de.getContext("2d").drawImage(E,0,0,Z,Me),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ie.width+"x"+ie.height+") to ("+Z+"x"+Me+")."),de}else return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ie.width+"x"+ie.height+")."),E;return E}function m(E){return E.generateMipmaps}function p(E){i.generateMipmap(E)}function M(E){return E.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?i.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(E,_,H,J,ie=!1){if(E!==null){if(i[E]!==void 0)return i[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let Z=_;if(_===i.RED&&(H===i.FLOAT&&(Z=i.R32F),H===i.HALF_FLOAT&&(Z=i.R16F),H===i.UNSIGNED_BYTE&&(Z=i.R8)),_===i.RED_INTEGER&&(H===i.UNSIGNED_BYTE&&(Z=i.R8UI),H===i.UNSIGNED_SHORT&&(Z=i.R16UI),H===i.UNSIGNED_INT&&(Z=i.R32UI),H===i.BYTE&&(Z=i.R8I),H===i.SHORT&&(Z=i.R16I),H===i.INT&&(Z=i.R32I)),_===i.RG&&(H===i.FLOAT&&(Z=i.RG32F),H===i.HALF_FLOAT&&(Z=i.RG16F),H===i.UNSIGNED_BYTE&&(Z=i.RG8)),_===i.RG_INTEGER&&(H===i.UNSIGNED_BYTE&&(Z=i.RG8UI),H===i.UNSIGNED_SHORT&&(Z=i.RG16UI),H===i.UNSIGNED_INT&&(Z=i.RG32UI),H===i.BYTE&&(Z=i.RG8I),H===i.SHORT&&(Z=i.RG16I),H===i.INT&&(Z=i.RG32I)),_===i.RGB_INTEGER&&(H===i.UNSIGNED_BYTE&&(Z=i.RGB8UI),H===i.UNSIGNED_SHORT&&(Z=i.RGB16UI),H===i.UNSIGNED_INT&&(Z=i.RGB32UI),H===i.BYTE&&(Z=i.RGB8I),H===i.SHORT&&(Z=i.RGB16I),H===i.INT&&(Z=i.RGB32I)),_===i.RGBA_INTEGER&&(H===i.UNSIGNED_BYTE&&(Z=i.RGBA8UI),H===i.UNSIGNED_SHORT&&(Z=i.RGBA16UI),H===i.UNSIGNED_INT&&(Z=i.RGBA32UI),H===i.BYTE&&(Z=i.RGBA8I),H===i.SHORT&&(Z=i.RGBA16I),H===i.INT&&(Z=i.RGBA32I)),_===i.RGB&&H===i.UNSIGNED_INT_5_9_9_9_REV&&(Z=i.RGB9_E5),_===i.RGBA){const Me=ie?Lr:qe.getTransfer(J);H===i.FLOAT&&(Z=i.RGBA32F),H===i.HALF_FLOAT&&(Z=i.RGBA16F),H===i.UNSIGNED_BYTE&&(Z=Me===et?i.SRGB8_ALPHA8:i.RGBA8),H===i.UNSIGNED_SHORT_4_4_4_4&&(Z=i.RGBA4),H===i.UNSIGNED_SHORT_5_5_5_1&&(Z=i.RGB5_A1)}return(Z===i.R16F||Z===i.R32F||Z===i.RG16F||Z===i.RG32F||Z===i.RGBA16F||Z===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Z}function v(E,_){let H;return E?_===null||_===_i||_===Ji?H=i.DEPTH24_STENCIL8:_===Pn?H=i.DEPTH32F_STENCIL8:_===ws&&(H=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===_i||_===Ji?H=i.DEPTH_COMPONENT24:_===Pn?H=i.DEPTH_COMPONENT32F:_===ws&&(H=i.DEPTH_COMPONENT16),H}function O(E,_){return m(E)===!0||E.isFramebufferTexture&&E.minFilter!==ln&&E.minFilter!==Kt?Math.log2(Math.max(_.width,_.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?_.mipmaps.length:1}function R(E){const _=E.target;_.removeEventListener("dispose",R),P(_),_.isVideoTexture&&h.delete(_)}function A(E){const _=E.target;_.removeEventListener("dispose",A),x(_)}function P(E){const _=n.get(E);if(_.__webglInit===void 0)return;const H=E.source,J=f.get(H);if(J){const ie=J[_.__cacheKey];ie.usedTimes--,ie.usedTimes===0&&S(E),Object.keys(J).length===0&&f.delete(H)}n.remove(E)}function S(E){const _=n.get(E);i.deleteTexture(_.__webglTexture);const H=E.source,J=f.get(H);delete J[_.__cacheKey],a.memory.textures--}function x(E){const _=n.get(E);if(E.depthTexture&&(E.depthTexture.dispose(),n.remove(E.depthTexture)),E.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(_.__webglFramebuffer[J]))for(let ie=0;ie<_.__webglFramebuffer[J].length;ie++)i.deleteFramebuffer(_.__webglFramebuffer[J][ie]);else i.deleteFramebuffer(_.__webglFramebuffer[J]);_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer[J])}else{if(Array.isArray(_.__webglFramebuffer))for(let J=0;J<_.__webglFramebuffer.length;J++)i.deleteFramebuffer(_.__webglFramebuffer[J]);else i.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&i.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let J=0;J<_.__webglColorRenderbuffer.length;J++)_.__webglColorRenderbuffer[J]&&i.deleteRenderbuffer(_.__webglColorRenderbuffer[J]);_.__webglDepthRenderbuffer&&i.deleteRenderbuffer(_.__webglDepthRenderbuffer)}const H=E.textures;for(let J=0,ie=H.length;J<ie;J++){const Z=n.get(H[J]);Z.__webglTexture&&(i.deleteTexture(Z.__webglTexture),a.memory.textures--),n.remove(H[J])}n.remove(E)}let C=0;function Y(){C=0}function L(){const E=C;return E>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+s.maxTextures),C+=1,E}function z(E){const _=[];return _.push(E.wrapS),_.push(E.wrapT),_.push(E.wrapR||0),_.push(E.magFilter),_.push(E.minFilter),_.push(E.anisotropy),_.push(E.internalFormat),_.push(E.format),_.push(E.type),_.push(E.generateMipmaps),_.push(E.premultiplyAlpha),_.push(E.flipY),_.push(E.unpackAlignment),_.push(E.colorSpace),_.join()}function K(E,_){const H=n.get(E);if(E.isVideoTexture&&Ae(E),E.isRenderTargetTexture===!1&&E.version>0&&H.__version!==E.version){const J=E.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{U(H,E,_);return}}t.bindTexture(i.TEXTURE_2D,H.__webglTexture,i.TEXTURE0+_)}function q(E,_){const H=n.get(E);if(E.version>0&&H.__version!==E.version){U(H,E,_);return}t.bindTexture(i.TEXTURE_2D_ARRAY,H.__webglTexture,i.TEXTURE0+_)}function j(E,_){const H=n.get(E);if(E.version>0&&H.__version!==E.version){U(H,E,_);return}t.bindTexture(i.TEXTURE_3D,H.__webglTexture,i.TEXTURE0+_)}function W(E,_){const H=n.get(E);if(E.version>0&&H.__version!==E.version){ee(H,E,_);return}t.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+_)}const le={[Da]:i.REPEAT,[pi]:i.CLAMP_TO_EDGE,[La]:i.MIRRORED_REPEAT},w={[ln]:i.NEAREST,[ou]:i.NEAREST_MIPMAP_NEAREST,[Is]:i.NEAREST_MIPMAP_LINEAR,[Kt]:i.LINEAR,[Or]:i.LINEAR_MIPMAP_NEAREST,[qn]:i.LINEAR_MIPMAP_LINEAR},B={[du]:i.NEVER,[_u]:i.ALWAYS,[fu]:i.LESS,[Pc]:i.LEQUAL,[pu]:i.EQUAL,[yu]:i.GEQUAL,[mu]:i.GREATER,[gu]:i.NOTEQUAL};function ne(E,_){if(_.type===Pn&&e.has("OES_texture_float_linear")===!1&&(_.magFilter===Kt||_.magFilter===Or||_.magFilter===Is||_.magFilter===qn||_.minFilter===Kt||_.minFilter===Or||_.minFilter===Is||_.minFilter===qn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(E,i.TEXTURE_WRAP_S,le[_.wrapS]),i.texParameteri(E,i.TEXTURE_WRAP_T,le[_.wrapT]),(E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY)&&i.texParameteri(E,i.TEXTURE_WRAP_R,le[_.wrapR]),i.texParameteri(E,i.TEXTURE_MAG_FILTER,w[_.magFilter]),i.texParameteri(E,i.TEXTURE_MIN_FILTER,w[_.minFilter]),_.compareFunction&&(i.texParameteri(E,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(E,i.TEXTURE_COMPARE_FUNC,B[_.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===ln||_.minFilter!==Is&&_.minFilter!==qn||_.type===Pn&&e.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||n.get(_).__currentAnisotropy){const H=e.get("EXT_texture_filter_anisotropic");i.texParameterf(E,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),n.get(_).__currentAnisotropy=_.anisotropy}}}function oe(E,_){let H=!1;E.__webglInit===void 0&&(E.__webglInit=!0,_.addEventListener("dispose",R));const J=_.source;let ie=f.get(J);ie===void 0&&(ie={},f.set(J,ie));const Z=z(_);if(Z!==E.__cacheKey){ie[Z]===void 0&&(ie[Z]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,H=!0),ie[Z].usedTimes++;const Me=ie[E.__cacheKey];Me!==void 0&&(ie[E.__cacheKey].usedTimes--,Me.usedTimes===0&&S(_)),E.__cacheKey=Z,E.__webglTexture=ie[Z].texture}return H}function U(E,_,H){let J=i.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(J=i.TEXTURE_2D_ARRAY),_.isData3DTexture&&(J=i.TEXTURE_3D);const ie=oe(E,_),Z=_.source;t.bindTexture(J,E.__webglTexture,i.TEXTURE0+H);const Me=n.get(Z);if(Z.version!==Me.__version||ie===!0){t.activeTexture(i.TEXTURE0+H);const de=qe.getPrimaries(qe.workingColorSpace),ye=_.colorSpace===jn?null:qe.getPrimaries(_.colorSpace),je=_.colorSpace===jn||de===ye?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,je);let re=y(_.image,!1,s.maxTextureSize);re=rt(_,re);const ve=r.convert(_.format,_.colorSpace),Re=r.convert(_.type);let Pe=T(_.internalFormat,ve,Re,_.colorSpace,_.isVideoTexture);ne(J,_);let be;const Ve=_.mipmaps,Ne=_.isVideoTexture!==!0,it=Me.__version===void 0||ie===!0,k=Z.dataReady,ue=O(_,re);if(_.isDepthTexture)Pe=v(_.format===Qi,_.type),it&&(Ne?t.texStorage2D(i.TEXTURE_2D,1,Pe,re.width,re.height):t.texImage2D(i.TEXTURE_2D,0,Pe,re.width,re.height,0,ve,Re,null));else if(_.isDataTexture)if(Ve.length>0){Ne&&it&&t.texStorage2D(i.TEXTURE_2D,ue,Pe,Ve[0].width,Ve[0].height);for(let X=0,Q=Ve.length;X<Q;X++)be=Ve[X],Ne?k&&t.texSubImage2D(i.TEXTURE_2D,X,0,0,be.width,be.height,ve,Re,be.data):t.texImage2D(i.TEXTURE_2D,X,Pe,be.width,be.height,0,ve,Re,be.data);_.generateMipmaps=!1}else Ne?(it&&t.texStorage2D(i.TEXTURE_2D,ue,Pe,re.width,re.height),k&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,re.width,re.height,ve,Re,re.data)):t.texImage2D(i.TEXTURE_2D,0,Pe,re.width,re.height,0,ve,Re,re.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){Ne&&it&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ue,Pe,Ve[0].width,Ve[0].height,re.depth);for(let X=0,Q=Ve.length;X<Q;X++)if(be=Ve[X],_.format!==an)if(ve!==null)if(Ne){if(k)if(_.layerUpdates.size>0){const me=zl(be.width,be.height,_.format,_.type);for(const fe of _.layerUpdates){const Le=be.data.subarray(fe*me/be.data.BYTES_PER_ELEMENT,(fe+1)*me/be.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,X,0,0,fe,be.width,be.height,1,ve,Le)}_.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,X,0,0,0,be.width,be.height,re.depth,ve,be.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,X,Pe,be.width,be.height,re.depth,0,be.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ne?k&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,X,0,0,0,be.width,be.height,re.depth,ve,Re,be.data):t.texImage3D(i.TEXTURE_2D_ARRAY,X,Pe,be.width,be.height,re.depth,0,ve,Re,be.data)}else{Ne&&it&&t.texStorage2D(i.TEXTURE_2D,ue,Pe,Ve[0].width,Ve[0].height);for(let X=0,Q=Ve.length;X<Q;X++)be=Ve[X],_.format!==an?ve!==null?Ne?k&&t.compressedTexSubImage2D(i.TEXTURE_2D,X,0,0,be.width,be.height,ve,be.data):t.compressedTexImage2D(i.TEXTURE_2D,X,Pe,be.width,be.height,0,be.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ne?k&&t.texSubImage2D(i.TEXTURE_2D,X,0,0,be.width,be.height,ve,Re,be.data):t.texImage2D(i.TEXTURE_2D,X,Pe,be.width,be.height,0,ve,Re,be.data)}else if(_.isDataArrayTexture)if(Ne){if(it&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ue,Pe,re.width,re.height,re.depth),k)if(_.layerUpdates.size>0){const X=zl(re.width,re.height,_.format,_.type);for(const Q of _.layerUpdates){const me=re.data.subarray(Q*X/re.data.BYTES_PER_ELEMENT,(Q+1)*X/re.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Q,re.width,re.height,1,ve,Re,me)}_.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,re.width,re.height,re.depth,ve,Re,re.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Pe,re.width,re.height,re.depth,0,ve,Re,re.data);else if(_.isData3DTexture)Ne?(it&&t.texStorage3D(i.TEXTURE_3D,ue,Pe,re.width,re.height,re.depth),k&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,re.width,re.height,re.depth,ve,Re,re.data)):t.texImage3D(i.TEXTURE_3D,0,Pe,re.width,re.height,re.depth,0,ve,Re,re.data);else if(_.isFramebufferTexture){if(it)if(Ne)t.texStorage2D(i.TEXTURE_2D,ue,Pe,re.width,re.height);else{let X=re.width,Q=re.height;for(let me=0;me<ue;me++)t.texImage2D(i.TEXTURE_2D,me,Pe,X,Q,0,ve,Re,null),X>>=1,Q>>=1}}else if(Ve.length>0){if(Ne&&it){const X=Te(Ve[0]);t.texStorage2D(i.TEXTURE_2D,ue,Pe,X.width,X.height)}for(let X=0,Q=Ve.length;X<Q;X++)be=Ve[X],Ne?k&&t.texSubImage2D(i.TEXTURE_2D,X,0,0,ve,Re,be):t.texImage2D(i.TEXTURE_2D,X,Pe,ve,Re,be);_.generateMipmaps=!1}else if(Ne){if(it){const X=Te(re);t.texStorage2D(i.TEXTURE_2D,ue,Pe,X.width,X.height)}k&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ve,Re,re)}else t.texImage2D(i.TEXTURE_2D,0,Pe,ve,Re,re);m(_)&&p(J),Me.__version=Z.version,_.onUpdate&&_.onUpdate(_)}E.__version=_.version}function ee(E,_,H){if(_.image.length!==6)return;const J=oe(E,_),ie=_.source;t.bindTexture(i.TEXTURE_CUBE_MAP,E.__webglTexture,i.TEXTURE0+H);const Z=n.get(ie);if(ie.version!==Z.__version||J===!0){t.activeTexture(i.TEXTURE0+H);const Me=qe.getPrimaries(qe.workingColorSpace),de=_.colorSpace===jn?null:qe.getPrimaries(_.colorSpace),ye=_.colorSpace===jn||Me===de?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ye);const je=_.isCompressedTexture||_.image[0].isCompressedTexture,re=_.image[0]&&_.image[0].isDataTexture,ve=[];for(let Q=0;Q<6;Q++)!je&&!re?ve[Q]=y(_.image[Q],!0,s.maxCubemapSize):ve[Q]=re?_.image[Q].image:_.image[Q],ve[Q]=rt(_,ve[Q]);const Re=ve[0],Pe=r.convert(_.format,_.colorSpace),be=r.convert(_.type),Ve=T(_.internalFormat,Pe,be,_.colorSpace),Ne=_.isVideoTexture!==!0,it=Z.__version===void 0||J===!0,k=ie.dataReady;let ue=O(_,Re);ne(i.TEXTURE_CUBE_MAP,_);let X;if(je){Ne&&it&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ue,Ve,Re.width,Re.height);for(let Q=0;Q<6;Q++){X=ve[Q].mipmaps;for(let me=0;me<X.length;me++){const fe=X[me];_.format!==an?Pe!==null?Ne?k&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,me,0,0,fe.width,fe.height,Pe,fe.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,me,Ve,fe.width,fe.height,0,fe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ne?k&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,me,0,0,fe.width,fe.height,Pe,be,fe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,me,Ve,fe.width,fe.height,0,Pe,be,fe.data)}}}else{if(X=_.mipmaps,Ne&&it){X.length>0&&ue++;const Q=Te(ve[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ue,Ve,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(re){Ne?k&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,ve[Q].width,ve[Q].height,Pe,be,ve[Q].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,Ve,ve[Q].width,ve[Q].height,0,Pe,be,ve[Q].data);for(let me=0;me<X.length;me++){const Le=X[me].image[Q].image;Ne?k&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,me+1,0,0,Le.width,Le.height,Pe,be,Le.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,me+1,Ve,Le.width,Le.height,0,Pe,be,Le.data)}}else{Ne?k&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,Pe,be,ve[Q]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,Ve,Pe,be,ve[Q]);for(let me=0;me<X.length;me++){const fe=X[me];Ne?k&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,me+1,0,0,Pe,be,fe.image[Q]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,me+1,Ve,Pe,be,fe.image[Q])}}}m(_)&&p(i.TEXTURE_CUBE_MAP),Z.__version=ie.version,_.onUpdate&&_.onUpdate(_)}E.__version=_.version}function ce(E,_,H,J,ie,Z){const Me=r.convert(H.format,H.colorSpace),de=r.convert(H.type),ye=T(H.internalFormat,Me,de,H.colorSpace),je=n.get(_),re=n.get(H);if(re.__renderTarget=_,!je.__hasExternalTextures){const ve=Math.max(1,_.width>>Z),Re=Math.max(1,_.height>>Z);ie===i.TEXTURE_3D||ie===i.TEXTURE_2D_ARRAY?t.texImage3D(ie,Z,ye,ve,Re,_.depth,0,Me,de,null):t.texImage2D(ie,Z,ye,ve,Re,0,Me,de,null)}t.bindFramebuffer(i.FRAMEBUFFER,E),Ge(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,J,ie,re.__webglTexture,0,He(_)):(ie===i.TEXTURE_2D||ie>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,J,ie,re.__webglTexture,Z),t.bindFramebuffer(i.FRAMEBUFFER,null)}function te(E,_,H){if(i.bindRenderbuffer(i.RENDERBUFFER,E),_.depthBuffer){const J=_.depthTexture,ie=J&&J.isDepthTexture?J.type:null,Z=v(_.stencilBuffer,ie),Me=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,de=He(_);Ge(_)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,de,Z,_.width,_.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,de,Z,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,Z,_.width,_.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Me,i.RENDERBUFFER,E)}else{const J=_.textures;for(let ie=0;ie<J.length;ie++){const Z=J[ie],Me=r.convert(Z.format,Z.colorSpace),de=r.convert(Z.type),ye=T(Z.internalFormat,Me,de,Z.colorSpace),je=He(_);H&&Ge(_)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,je,ye,_.width,_.height):Ge(_)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,je,ye,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,ye,_.width,_.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function _e(E,_){if(_&&_.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,E),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const J=n.get(_.depthTexture);J.__renderTarget=_,(!J.__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)&&(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),K(_.depthTexture,0);const ie=J.__webglTexture,Z=He(_);if(_.depthTexture.format===qi)Ge(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ie,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ie,0);else if(_.depthTexture.format===Qi)Ge(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ie,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ie,0);else throw new Error("Unknown depthTexture format")}function Ce(E){const _=n.get(E),H=E.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==E.depthTexture){const J=E.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),J){const ie=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,J.removeEventListener("dispose",ie)};J.addEventListener("dispose",ie),_.__depthDisposeCallback=ie}_.__boundDepthTexture=J}if(E.depthTexture&&!_.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");_e(_.__webglFramebuffer,E)}else if(H){_.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[J]),_.__webglDepthbuffer[J]===void 0)_.__webglDepthbuffer[J]=i.createRenderbuffer(),te(_.__webglDepthbuffer[J],E,!1);else{const ie=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Z=_.__webglDepthbuffer[J];i.bindRenderbuffer(i.RENDERBUFFER,Z),i.framebufferRenderbuffer(i.FRAMEBUFFER,ie,i.RENDERBUFFER,Z)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=i.createRenderbuffer(),te(_.__webglDepthbuffer,E,!1);else{const J=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ie=_.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ie),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,ie)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function De(E,_,H){const J=n.get(E);_!==void 0&&ce(J.__webglFramebuffer,E,E.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),H!==void 0&&Ce(E)}function nt(E){const _=E.texture,H=n.get(E),J=n.get(_);E.addEventListener("dispose",A);const ie=E.textures,Z=E.isWebGLCubeRenderTarget===!0,Me=ie.length>1;if(Me||(J.__webglTexture===void 0&&(J.__webglTexture=i.createTexture()),J.__version=_.version,a.memory.textures++),Z){H.__webglFramebuffer=[];for(let de=0;de<6;de++)if(_.mipmaps&&_.mipmaps.length>0){H.__webglFramebuffer[de]=[];for(let ye=0;ye<_.mipmaps.length;ye++)H.__webglFramebuffer[de][ye]=i.createFramebuffer()}else H.__webglFramebuffer[de]=i.createFramebuffer()}else{if(_.mipmaps&&_.mipmaps.length>0){H.__webglFramebuffer=[];for(let de=0;de<_.mipmaps.length;de++)H.__webglFramebuffer[de]=i.createFramebuffer()}else H.__webglFramebuffer=i.createFramebuffer();if(Me)for(let de=0,ye=ie.length;de<ye;de++){const je=n.get(ie[de]);je.__webglTexture===void 0&&(je.__webglTexture=i.createTexture(),a.memory.textures++)}if(E.samples>0&&Ge(E)===!1){H.__webglMultisampledFramebuffer=i.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let de=0;de<ie.length;de++){const ye=ie[de];H.__webglColorRenderbuffer[de]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,H.__webglColorRenderbuffer[de]);const je=r.convert(ye.format,ye.colorSpace),re=r.convert(ye.type),ve=T(ye.internalFormat,je,re,ye.colorSpace,E.isXRRenderTarget===!0),Re=He(E);i.renderbufferStorageMultisample(i.RENDERBUFFER,Re,ve,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+de,i.RENDERBUFFER,H.__webglColorRenderbuffer[de])}i.bindRenderbuffer(i.RENDERBUFFER,null),E.depthBuffer&&(H.__webglDepthRenderbuffer=i.createRenderbuffer(),te(H.__webglDepthRenderbuffer,E,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Z){t.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture),ne(i.TEXTURE_CUBE_MAP,_);for(let de=0;de<6;de++)if(_.mipmaps&&_.mipmaps.length>0)for(let ye=0;ye<_.mipmaps.length;ye++)ce(H.__webglFramebuffer[de][ye],E,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+de,ye);else ce(H.__webglFramebuffer[de],E,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0);m(_)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Me){for(let de=0,ye=ie.length;de<ye;de++){const je=ie[de],re=n.get(je);t.bindTexture(i.TEXTURE_2D,re.__webglTexture),ne(i.TEXTURE_2D,je),ce(H.__webglFramebuffer,E,je,i.COLOR_ATTACHMENT0+de,i.TEXTURE_2D,0),m(je)&&p(i.TEXTURE_2D)}t.unbindTexture()}else{let de=i.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(de=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(de,J.__webglTexture),ne(de,_),_.mipmaps&&_.mipmaps.length>0)for(let ye=0;ye<_.mipmaps.length;ye++)ce(H.__webglFramebuffer[ye],E,_,i.COLOR_ATTACHMENT0,de,ye);else ce(H.__webglFramebuffer,E,_,i.COLOR_ATTACHMENT0,de,0);m(_)&&p(de),t.unbindTexture()}E.depthBuffer&&Ce(E)}function Be(E){const _=E.textures;for(let H=0,J=_.length;H<J;H++){const ie=_[H];if(m(ie)){const Z=M(E),Me=n.get(ie).__webglTexture;t.bindTexture(Z,Me),p(Z),t.unbindTexture()}}}const ct=[],F=[];function Xt(E){if(E.samples>0){if(Ge(E)===!1){const _=E.textures,H=E.width,J=E.height;let ie=i.COLOR_BUFFER_BIT;const Z=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Me=n.get(E),de=_.length>1;if(de)for(let ye=0;ye<_.length;ye++)t.bindFramebuffer(i.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Me.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Me.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Me.__webglFramebuffer);for(let ye=0;ye<_.length;ye++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(ie|=i.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(ie|=i.STENCIL_BUFFER_BIT)),de){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Me.__webglColorRenderbuffer[ye]);const je=n.get(_[ye]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,je,0)}i.blitFramebuffer(0,0,H,J,0,0,H,J,ie,i.NEAREST),l===!0&&(ct.length=0,F.length=0,ct.push(i.COLOR_ATTACHMENT0+ye),E.depthBuffer&&E.resolveDepthBuffer===!1&&(ct.push(Z),F.push(Z),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,F)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ct))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),de)for(let ye=0;ye<_.length;ye++){t.bindFramebuffer(i.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.RENDERBUFFER,Me.__webglColorRenderbuffer[ye]);const je=n.get(_[ye]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Me.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.TEXTURE_2D,je,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Me.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&l){const _=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[_])}}}function He(E){return Math.min(s.maxSamples,E.samples)}function Ge(E){const _=n.get(E);return E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function Ae(E){const _=a.render.frame;h.get(E)!==_&&(h.set(E,_),E.update())}function rt(E,_){const H=E.colorSpace,J=E.format,ie=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||H!==ts&&H!==jn&&(qe.getTransfer(H)===et?(J!==an||ie!==In)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),_}function Te(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=L,this.resetTextureUnits=Y,this.setTexture2D=K,this.setTexture2DArray=q,this.setTexture3D=j,this.setTextureCube=W,this.rebindTextures=De,this.setupRenderTarget=nt,this.updateRenderTargetMipmap=Be,this.updateMultisampleRenderTarget=Xt,this.setupDepthRenderbuffer=Ce,this.setupFrameBufferTexture=ce,this.useMultisampledRTT=Ge}function zg(i,e){function t(n,s=jn){let r;const a=qe.getTransfer(s);if(n===In)return i.UNSIGNED_BYTE;if(n===po)return i.UNSIGNED_SHORT_4_4_4_4;if(n===mo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===wc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===bc)return i.BYTE;if(n===xc)return i.SHORT;if(n===ws)return i.UNSIGNED_SHORT;if(n===fo)return i.INT;if(n===_i)return i.UNSIGNED_INT;if(n===Pn)return i.FLOAT;if(n===Rs)return i.HALF_FLOAT;if(n===Sc)return i.ALPHA;if(n===Mc)return i.RGB;if(n===an)return i.RGBA;if(n===Ec)return i.LUMINANCE;if(n===Tc)return i.LUMINANCE_ALPHA;if(n===qi)return i.DEPTH_COMPONENT;if(n===Qi)return i.DEPTH_STENCIL;if(n===Ac)return i.RED;if(n===go)return i.RED_INTEGER;if(n===Rc)return i.RG;if(n===yo)return i.RG_INTEGER;if(n===_o)return i.RGBA_INTEGER;if(n===gr||n===yr||n===_r||n===vr)if(a===et)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===gr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===yr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===_r)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===vr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===gr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===yr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===_r)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===vr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ua||n===Ia||n===Na||n===Fa)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ua)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ia)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Na)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Fa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Oa||n===za||n===Ba)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Oa||n===za)return a===et?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ba)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ha||n===Ga||n===Va||n===Wa||n===Xa||n===ja||n===qa||n===Ya||n===$a||n===Ka||n===Za||n===Ja||n===Qa||n===eo)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ha)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ga)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Va)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Wa)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Xa)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ja)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===qa)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ya)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===$a)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ka)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Za)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ja)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Qa)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===eo)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===br||n===to||n===no)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===br)return a===et?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===to)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===no)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Cc||n===io||n===so||n===ro)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===br)return r.COMPRESSED_RED_RGTC1_EXT;if(n===io)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===so)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ro)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ji?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}class Bg extends $t{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class mi extends Nt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Hg={type:"move"};class ua{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new mi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new mi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new mi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const y of e.hand.values()){const m=t.getJointPose(y,n),p=this._getHandJoint(c,y);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Hg)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new mi;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const Gg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Vg=`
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

}`;class Wg{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){const s=new It,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Fn({vertexShader:Gg,fragmentShader:Vg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ct(new Ut(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Xg extends xi{constructor(e,t){super();const n=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,g=null;const y=new Wg,m=t.getContextAttributes();let p=null,M=null;const T=[],v=[],O=new Oe;let R=null;const A=new $t;A.viewport=new mt;const P=new $t;P.viewport=new mt;const S=[A,P],x=new Bg;let C=null,Y=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(U){let ee=T[U];return ee===void 0&&(ee=new ua,T[U]=ee),ee.getTargetRaySpace()},this.getControllerGrip=function(U){let ee=T[U];return ee===void 0&&(ee=new ua,T[U]=ee),ee.getGripSpace()},this.getHand=function(U){let ee=T[U];return ee===void 0&&(ee=new ua,T[U]=ee),ee.getHandSpace()};function L(U){const ee=v.indexOf(U.inputSource);if(ee===-1)return;const ce=T[ee];ce!==void 0&&(ce.update(U.inputSource,U.frame,c||a),ce.dispatchEvent({type:U.type,data:U.inputSource}))}function z(){s.removeEventListener("select",L),s.removeEventListener("selectstart",L),s.removeEventListener("selectend",L),s.removeEventListener("squeeze",L),s.removeEventListener("squeezestart",L),s.removeEventListener("squeezeend",L),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",K);for(let U=0;U<T.length;U++){const ee=v[U];ee!==null&&(v[U]=null,T[U].disconnect(ee))}C=null,Y=null,y.reset(),e.setRenderTarget(p),d=null,f=null,u=null,s=null,M=null,oe.stop(),n.isPresenting=!1,e.setPixelRatio(R),e.setSize(O.width,O.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(U){r=U,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(U){o=U,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(U){c=U},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(U){if(s=U,s!==null){if(p=e.getRenderTarget(),s.addEventListener("select",L),s.addEventListener("selectstart",L),s.addEventListener("selectend",L),s.addEventListener("squeeze",L),s.addEventListener("squeezestart",L),s.addEventListener("squeezeend",L),s.addEventListener("end",z),s.addEventListener("inputsourceschange",K),m.xrCompatible!==!0&&await t.makeXRCompatible(),R=e.getPixelRatio(),e.getSize(O),s.renderState.layers===void 0){const ee={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,ee),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new vi(d.framebufferWidth,d.framebufferHeight,{format:an,type:In,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let ee=null,ce=null,te=null;m.depth&&(te=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ee=m.stencil?Qi:qi,ce=m.stencil?Ji:_i);const _e={colorFormat:t.RGBA8,depthFormat:te,scaleFactor:r};u=new XRWebGLBinding(s,t),f=u.createProjectionLayer(_e),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),M=new vi(f.textureWidth,f.textureHeight,{format:an,type:In,depthTexture:new Gc(f.textureWidth,f.textureHeight,ce,void 0,void 0,void 0,void 0,void 0,void 0,ee),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),oe.setContext(s),oe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function K(U){for(let ee=0;ee<U.removed.length;ee++){const ce=U.removed[ee],te=v.indexOf(ce);te>=0&&(v[te]=null,T[te].disconnect(ce))}for(let ee=0;ee<U.added.length;ee++){const ce=U.added[ee];let te=v.indexOf(ce);if(te===-1){for(let Ce=0;Ce<T.length;Ce++)if(Ce>=v.length){v.push(ce),te=Ce;break}else if(v[Ce]===null){v[Ce]=ce,te=Ce;break}if(te===-1)break}const _e=T[te];_e&&_e.connect(ce)}}const q=new D,j=new D;function W(U,ee,ce){q.setFromMatrixPosition(ee.matrixWorld),j.setFromMatrixPosition(ce.matrixWorld);const te=q.distanceTo(j),_e=ee.projectionMatrix.elements,Ce=ce.projectionMatrix.elements,De=_e[14]/(_e[10]-1),nt=_e[14]/(_e[10]+1),Be=(_e[9]+1)/_e[5],ct=(_e[9]-1)/_e[5],F=(_e[8]-1)/_e[0],Xt=(Ce[8]+1)/Ce[0],He=De*F,Ge=De*Xt,Ae=te/(-F+Xt),rt=Ae*-F;if(ee.matrixWorld.decompose(U.position,U.quaternion,U.scale),U.translateX(rt),U.translateZ(Ae),U.matrixWorld.compose(U.position,U.quaternion,U.scale),U.matrixWorldInverse.copy(U.matrixWorld).invert(),_e[10]===-1)U.projectionMatrix.copy(ee.projectionMatrix),U.projectionMatrixInverse.copy(ee.projectionMatrixInverse);else{const Te=De+Ae,E=nt+Ae,_=He-rt,H=Ge+(te-rt),J=Be*nt/E*Te,ie=ct*nt/E*Te;U.projectionMatrix.makePerspective(_,H,J,ie,Te,E),U.projectionMatrixInverse.copy(U.projectionMatrix).invert()}}function le(U,ee){ee===null?U.matrixWorld.copy(U.matrix):U.matrixWorld.multiplyMatrices(ee.matrixWorld,U.matrix),U.matrixWorldInverse.copy(U.matrixWorld).invert()}this.updateCamera=function(U){if(s===null)return;let ee=U.near,ce=U.far;y.texture!==null&&(y.depthNear>0&&(ee=y.depthNear),y.depthFar>0&&(ce=y.depthFar)),x.near=P.near=A.near=ee,x.far=P.far=A.far=ce,(C!==x.near||Y!==x.far)&&(s.updateRenderState({depthNear:x.near,depthFar:x.far}),C=x.near,Y=x.far),A.layers.mask=U.layers.mask|2,P.layers.mask=U.layers.mask|4,x.layers.mask=A.layers.mask|P.layers.mask;const te=U.parent,_e=x.cameras;le(x,te);for(let Ce=0;Ce<_e.length;Ce++)le(_e[Ce],te);_e.length===2?W(x,A,P):x.projectionMatrix.copy(A.projectionMatrix),w(U,x,te)};function w(U,ee,ce){ce===null?U.matrix.copy(ee.matrixWorld):(U.matrix.copy(ce.matrixWorld),U.matrix.invert(),U.matrix.multiply(ee.matrixWorld)),U.matrix.decompose(U.position,U.quaternion,U.scale),U.updateMatrixWorld(!0),U.projectionMatrix.copy(ee.projectionMatrix),U.projectionMatrixInverse.copy(ee.projectionMatrixInverse),U.isPerspectiveCamera&&(U.fov=Ss*2*Math.atan(1/U.projectionMatrix.elements[5]),U.zoom=1)}this.getCamera=function(){return x},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(U){l=U,f!==null&&(f.fixedFoveation=U),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=U)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(x)};let B=null;function ne(U,ee){if(h=ee.getViewerPose(c||a),g=ee,h!==null){const ce=h.views;d!==null&&(e.setRenderTargetFramebuffer(M,d.framebuffer),e.setRenderTarget(M));let te=!1;ce.length!==x.cameras.length&&(x.cameras.length=0,te=!0);for(let Ce=0;Ce<ce.length;Ce++){const De=ce[Ce];let nt=null;if(d!==null)nt=d.getViewport(De);else{const ct=u.getViewSubImage(f,De);nt=ct.viewport,Ce===0&&(e.setRenderTargetTextures(M,ct.colorTexture,f.ignoreDepthValues?void 0:ct.depthStencilTexture),e.setRenderTarget(M))}let Be=S[Ce];Be===void 0&&(Be=new $t,Be.layers.enable(Ce),Be.viewport=new mt,S[Ce]=Be),Be.matrix.fromArray(De.transform.matrix),Be.matrix.decompose(Be.position,Be.quaternion,Be.scale),Be.projectionMatrix.fromArray(De.projectionMatrix),Be.projectionMatrixInverse.copy(Be.projectionMatrix).invert(),Be.viewport.set(nt.x,nt.y,nt.width,nt.height),Ce===0&&(x.matrix.copy(Be.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale)),te===!0&&x.cameras.push(Be)}const _e=s.enabledFeatures;if(_e&&_e.includes("depth-sensing")){const Ce=u.getDepthInformation(ce[0]);Ce&&Ce.isValid&&Ce.texture&&y.init(e,Ce,s.renderState)}}for(let ce=0;ce<T.length;ce++){const te=v[ce],_e=T[ce];te!==null&&_e!==void 0&&_e.update(te,ee,c||a)}B&&B(U,ee),ee.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ee}),g=null}const oe=new Hc;oe.setAnimationLoop(ne),this.setAnimationLoop=function(U){B=U},this.dispose=function(){}}}const oi=new Nn,jg=new ut;function qg(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Fc(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,M,T,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,v)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),y(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,M,T):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Bt&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Bt&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const M=e.get(p),T=M.envMap,v=M.envMapRotation;T&&(m.envMap.value=T,oi.copy(v),oi.x*=-1,oi.y*=-1,oi.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(oi.y*=-1,oi.z*=-1),m.envMapRotation.value.setFromMatrix4(jg.makeRotationFromEuler(oi)),m.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,M,T){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*M,m.scale.value=T*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,M){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Bt&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function y(m,p){const M=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Yg(i,e,t,n){let s={},r={},a=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,T){const v=T.program;n.uniformBlockBinding(M,v)}function c(M,T){let v=s[M.id];v===void 0&&(g(M),v=h(M),s[M.id]=v,M.addEventListener("dispose",m));const O=T.program;n.updateUBOMapping(M,O);const R=e.render.frame;r[M.id]!==R&&(f(M),r[M.id]=R)}function h(M){const T=u();M.__bindingPointIndex=T;const v=i.createBuffer(),O=M.__size,R=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,O,R),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,T,v),v}function u(){for(let M=0;M<o;M++)if(a.indexOf(M)===-1)return a.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(M){const T=s[M.id],v=M.uniforms,O=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let R=0,A=v.length;R<A;R++){const P=Array.isArray(v[R])?v[R]:[v[R]];for(let S=0,x=P.length;S<x;S++){const C=P[S];if(d(C,R,S,O)===!0){const Y=C.__offset,L=Array.isArray(C.value)?C.value:[C.value];let z=0;for(let K=0;K<L.length;K++){const q=L[K],j=y(q);typeof q=="number"||typeof q=="boolean"?(C.__data[0]=q,i.bufferSubData(i.UNIFORM_BUFFER,Y+z,C.__data)):q.isMatrix3?(C.__data[0]=q.elements[0],C.__data[1]=q.elements[1],C.__data[2]=q.elements[2],C.__data[3]=0,C.__data[4]=q.elements[3],C.__data[5]=q.elements[4],C.__data[6]=q.elements[5],C.__data[7]=0,C.__data[8]=q.elements[6],C.__data[9]=q.elements[7],C.__data[10]=q.elements[8],C.__data[11]=0):(q.toArray(C.__data,z),z+=j.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,Y,C.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(M,T,v,O){const R=M.value,A=T+"_"+v;if(O[A]===void 0)return typeof R=="number"||typeof R=="boolean"?O[A]=R:O[A]=R.clone(),!0;{const P=O[A];if(typeof R=="number"||typeof R=="boolean"){if(P!==R)return O[A]=R,!0}else if(P.equals(R)===!1)return P.copy(R),!0}return!1}function g(M){const T=M.uniforms;let v=0;const O=16;for(let A=0,P=T.length;A<P;A++){const S=Array.isArray(T[A])?T[A]:[T[A]];for(let x=0,C=S.length;x<C;x++){const Y=S[x],L=Array.isArray(Y.value)?Y.value:[Y.value];for(let z=0,K=L.length;z<K;z++){const q=L[z],j=y(q),W=v%O,le=W%j.boundary,w=W+le;v+=le,w!==0&&O-w<j.storage&&(v+=O-w),Y.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),Y.__offset=v,v+=j.storage}}}const R=v%O;return R>0&&(v+=O-R),M.__size=v,M.__cache={},this}function y(M){const T={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(T.boundary=4,T.storage=4):M.isVector2?(T.boundary=8,T.storage=8):M.isVector3||M.isColor?(T.boundary=16,T.storage=12):M.isVector4?(T.boundary=16,T.storage=16):M.isMatrix3?(T.boundary=48,T.storage=48):M.isMatrix4?(T.boundary=64,T.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),T}function m(M){const T=M.target;T.removeEventListener("dispose",m);const v=a.indexOf(T.__bindingPointIndex);a.splice(v,1),i.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function p(){for(const M in s)i.deleteBuffer(s[M]);a=[],s={},r={}}return{bind:l,update:c,dispose:p}}class $g{constructor(e={}){const{canvas:t=Iu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;const g=new Uint32Array(4),y=new Int32Array(4);let m=null,p=null;const M=[],T=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=St,this.toneMapping=Zn,this.toneMappingExposure=1;const v=this;let O=!1,R=0,A=0,P=null,S=-1,x=null;const C=new mt,Y=new mt;let L=null;const z=new ze(0);let K=0,q=t.width,j=t.height,W=1,le=null,w=null;const B=new mt(0,0,q,j),ne=new mt(0,0,q,j);let oe=!1;const U=new Bc;let ee=!1,ce=!1;const te=new ut,_e=new ut,Ce=new D,De=new mt,nt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Be=!1;function ct(){return P===null?W:1}let F=n;function Xt(b,I){return t.getContext(b,I)}try{const b={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${uo}`),t.addEventListener("webglcontextlost",Q,!1),t.addEventListener("webglcontextrestored",me,!1),t.addEventListener("webglcontextcreationerror",fe,!1),F===null){const I="webgl2";if(F=Xt(I,b),F===null)throw Xt(I)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let He,Ge,Ae,rt,Te,E,_,H,J,ie,Z,Me,de,ye,je,re,ve,Re,Pe,be,Ve,Ne,it,k;function ue(){He=new em(F),He.init(),Ne=new zg(F,He),Ge=new qp(F,He,e,Ne),Ae=new Ng(F,He),Ge.reverseDepthBuffer&&f&&Ae.buffers.depth.setReversed(!0),rt=new im(F),Te=new xg,E=new Og(F,He,Ae,Te,Ge,Ne,rt),_=new $p(v),H=new Qp(v),J=new ld(F),it=new Xp(F,J),ie=new tm(F,J,rt,it),Z=new rm(F,ie,J,rt),Pe=new sm(F,Ge,E),re=new Yp(Te),Me=new bg(v,_,H,He,Ge,it,re),de=new qg(v,Te),ye=new Sg,je=new Cg(He),Re=new Wp(v,_,H,Ae,Z,d,l),ve=new Ug(v,Z,Ge),k=new Yg(F,rt,Ge,Ae),be=new jp(F,He,rt),Ve=new nm(F,He,rt),rt.programs=Me.programs,v.capabilities=Ge,v.extensions=He,v.properties=Te,v.renderLists=ye,v.shadowMap=ve,v.state=Ae,v.info=rt}ue();const X=new Xg(v,F);this.xr=X,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){const b=He.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){const b=He.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(b){b!==void 0&&(W=b,this.setSize(q,j,!1))},this.getSize=function(b){return b.set(q,j)},this.setSize=function(b,I,G=!0){if(X.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}q=b,j=I,t.width=Math.floor(b*W),t.height=Math.floor(I*W),G===!0&&(t.style.width=b+"px",t.style.height=I+"px"),this.setViewport(0,0,b,I)},this.getDrawingBufferSize=function(b){return b.set(q*W,j*W).floor()},this.setDrawingBufferSize=function(b,I,G){q=b,j=I,W=G,t.width=Math.floor(b*G),t.height=Math.floor(I*G),this.setViewport(0,0,b,I)},this.getCurrentViewport=function(b){return b.copy(C)},this.getViewport=function(b){return b.copy(B)},this.setViewport=function(b,I,G,V){b.isVector4?B.set(b.x,b.y,b.z,b.w):B.set(b,I,G,V),Ae.viewport(C.copy(B).multiplyScalar(W).round())},this.getScissor=function(b){return b.copy(ne)},this.setScissor=function(b,I,G,V){b.isVector4?ne.set(b.x,b.y,b.z,b.w):ne.set(b,I,G,V),Ae.scissor(Y.copy(ne).multiplyScalar(W).round())},this.getScissorTest=function(){return oe},this.setScissorTest=function(b){Ae.setScissorTest(oe=b)},this.setOpaqueSort=function(b){le=b},this.setTransparentSort=function(b){w=b},this.getClearColor=function(b){return b.copy(Re.getClearColor())},this.setClearColor=function(){Re.setClearColor.apply(Re,arguments)},this.getClearAlpha=function(){return Re.getClearAlpha()},this.setClearAlpha=function(){Re.setClearAlpha.apply(Re,arguments)},this.clear=function(b=!0,I=!0,G=!0){let V=0;if(b){let N=!1;if(P!==null){const ae=P.texture.format;N=ae===_o||ae===yo||ae===go}if(N){const ae=P.texture.type,pe=ae===In||ae===_i||ae===ws||ae===Ji||ae===po||ae===mo,xe=Re.getClearColor(),we=Re.getClearAlpha(),ke=xe.r,Ue=xe.g,Se=xe.b;pe?(g[0]=ke,g[1]=Ue,g[2]=Se,g[3]=we,F.clearBufferuiv(F.COLOR,0,g)):(y[0]=ke,y[1]=Ue,y[2]=Se,y[3]=we,F.clearBufferiv(F.COLOR,0,y))}else V|=F.COLOR_BUFFER_BIT}I&&(V|=F.DEPTH_BUFFER_BIT),G&&(V|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Q,!1),t.removeEventListener("webglcontextrestored",me,!1),t.removeEventListener("webglcontextcreationerror",fe,!1),ye.dispose(),je.dispose(),Te.dispose(),_.dispose(),H.dispose(),Z.dispose(),it.dispose(),k.dispose(),Me.dispose(),X.dispose(),X.removeEventListener("sessionstart",Uo),X.removeEventListener("sessionend",Io),ti.stop()};function Q(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),O=!0}function me(){console.log("THREE.WebGLRenderer: Context Restored."),O=!1;const b=rt.autoReset,I=ve.enabled,G=ve.autoUpdate,V=ve.needsUpdate,N=ve.type;ue(),rt.autoReset=b,ve.enabled=I,ve.autoUpdate=G,ve.needsUpdate=V,ve.type=N}function fe(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function Le(b){const I=b.target;I.removeEventListener("dispose",Le),dt(I)}function dt(b){Mt(b),Te.remove(b)}function Mt(b){const I=Te.get(b).programs;I!==void 0&&(I.forEach(function(G){Me.releaseProgram(G)}),b.isShaderMaterial&&Me.releaseShaderCache(b))}this.renderBufferDirect=function(b,I,G,V,N,ae){I===null&&(I=nt);const pe=N.isMesh&&N.matrixWorld.determinant()<0,xe=Th(b,I,G,V,N);Ae.setMaterial(V,pe);let we=G.index,ke=1;if(V.wireframe===!0){if(we=ie.getWireframeAttribute(G),we===void 0)return;ke=2}const Ue=G.drawRange,Se=G.attributes.position;let $e=Ue.start*ke,st=(Ue.start+Ue.count)*ke;ae!==null&&($e=Math.max($e,ae.start*ke),st=Math.min(st,(ae.start+ae.count)*ke)),we!==null?($e=Math.max($e,0),st=Math.min(st,we.count)):Se!=null&&($e=Math.max($e,0),st=Math.min(st,Se.count));const at=st-$e;if(at<0||at===1/0)return;it.setup(N,V,xe,G,we);let Ft,Ke=be;if(we!==null&&(Ft=J.get(we),Ke=Ve,Ke.setIndex(Ft)),N.isMesh)V.wireframe===!0?(Ae.setLineWidth(V.wireframeLinewidth*ct()),Ke.setMode(F.LINES)):Ke.setMode(F.TRIANGLES);else if(N.isLine){let Ee=V.linewidth;Ee===void 0&&(Ee=1),Ae.setLineWidth(Ee*ct()),N.isLineSegments?Ke.setMode(F.LINES):N.isLineLoop?Ke.setMode(F.LINE_LOOP):Ke.setMode(F.LINE_STRIP)}else N.isPoints?Ke.setMode(F.POINTS):N.isSprite&&Ke.setMode(F.TRIANGLES);if(N.isBatchedMesh)if(N._multiDrawInstances!==null)Ke.renderMultiDrawInstances(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount,N._multiDrawInstances);else if(He.get("WEBGL_multi_draw"))Ke.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else{const Ee=N._multiDrawStarts,xn=N._multiDrawCounts,Ze=N._multiDrawCount,Qt=we?J.get(we).bytesPerElement:1,wi=Te.get(V).currentProgram.getUniforms();for(let Ht=0;Ht<Ze;Ht++)wi.setValue(F,"_gl_DrawID",Ht),Ke.render(Ee[Ht]/Qt,xn[Ht])}else if(N.isInstancedMesh)Ke.renderInstances($e,at,N.count);else if(G.isInstancedBufferGeometry){const Ee=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,xn=Math.min(G.instanceCount,Ee);Ke.renderInstances($e,at,xn)}else Ke.render($e,at)};function Je(b,I,G){b.transparent===!0&&b.side===yn&&b.forceSinglePass===!1?(b.side=Bt,b.needsUpdate=!0,Us(b,I,G),b.side=Un,b.needsUpdate=!0,Us(b,I,G),b.side=yn):Us(b,I,G)}this.compile=function(b,I,G=null){G===null&&(G=b),p=je.get(G),p.init(I),T.push(p),G.traverseVisible(function(N){N.isLight&&N.layers.test(I.layers)&&(p.pushLight(N),N.castShadow&&p.pushShadow(N))}),b!==G&&b.traverseVisible(function(N){N.isLight&&N.layers.test(I.layers)&&(p.pushLight(N),N.castShadow&&p.pushShadow(N))}),p.setupLights();const V=new Set;return b.traverse(function(N){if(!(N.isMesh||N.isPoints||N.isLine||N.isSprite))return;const ae=N.material;if(ae)if(Array.isArray(ae))for(let pe=0;pe<ae.length;pe++){const xe=ae[pe];Je(xe,G,N),V.add(xe)}else Je(ae,G,N),V.add(ae)}),T.pop(),p=null,V},this.compileAsync=function(b,I,G=null){const V=this.compile(b,I,G);return new Promise(N=>{function ae(){if(V.forEach(function(pe){Te.get(pe).currentProgram.isReady()&&V.delete(pe)}),V.size===0){N(b);return}setTimeout(ae,10)}He.get("KHR_parallel_shader_compile")!==null?ae():setTimeout(ae,10)})};let Jt=null;function bn(b){Jt&&Jt(b)}function Uo(){ti.stop()}function Io(){ti.start()}const ti=new Hc;ti.setAnimationLoop(bn),typeof self<"u"&&ti.setContext(self),this.setAnimationLoop=function(b){Jt=b,X.setAnimationLoop(b),b===null?ti.stop():ti.start()},X.addEventListener("sessionstart",Uo),X.addEventListener("sessionend",Io),this.render=function(b,I){if(I!==void 0&&I.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(O===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),I.parent===null&&I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),X.enabled===!0&&X.isPresenting===!0&&(X.cameraAutoUpdate===!0&&X.updateCamera(I),I=X.getCamera()),b.isScene===!0&&b.onBeforeRender(v,b,I,P),p=je.get(b,T.length),p.init(I),T.push(p),_e.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),U.setFromProjectionMatrix(_e),ce=this.localClippingEnabled,ee=re.init(this.clippingPlanes,ce),m=ye.get(b,M.length),m.init(),M.push(m),X.enabled===!0&&X.isPresenting===!0){const ae=v.xr.getDepthSensingMesh();ae!==null&&Fr(ae,I,-1/0,v.sortObjects)}Fr(b,I,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(le,w),Be=X.enabled===!1||X.isPresenting===!1||X.hasDepthSensing()===!1,Be&&Re.addToRenderList(m,b),this.info.render.frame++,ee===!0&&re.beginShadows();const G=p.state.shadowsArray;ve.render(G,b,I),ee===!0&&re.endShadows(),this.info.autoReset===!0&&this.info.reset();const V=m.opaque,N=m.transmissive;if(p.setupLights(),I.isArrayCamera){const ae=I.cameras;if(N.length>0)for(let pe=0,xe=ae.length;pe<xe;pe++){const we=ae[pe];Fo(V,N,b,we)}Be&&Re.render(b);for(let pe=0,xe=ae.length;pe<xe;pe++){const we=ae[pe];No(m,b,we,we.viewport)}}else N.length>0&&Fo(V,N,b,I),Be&&Re.render(b),No(m,b,I);P!==null&&(E.updateMultisampleRenderTarget(P),E.updateRenderTargetMipmap(P)),b.isScene===!0&&b.onAfterRender(v,b,I),it.resetDefaultState(),S=-1,x=null,T.pop(),T.length>0?(p=T[T.length-1],ee===!0&&re.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,M.pop(),M.length>0?m=M[M.length-1]:m=null};function Fr(b,I,G,V){if(b.visible===!1)return;if(b.layers.test(I.layers)){if(b.isGroup)G=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(I);else if(b.isLight)p.pushLight(b),b.castShadow&&p.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||U.intersectsSprite(b)){V&&De.setFromMatrixPosition(b.matrixWorld).applyMatrix4(_e);const pe=Z.update(b),xe=b.material;xe.visible&&m.push(b,pe,xe,G,De.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||U.intersectsObject(b))){const pe=Z.update(b),xe=b.material;if(V&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),De.copy(b.boundingSphere.center)):(pe.boundingSphere===null&&pe.computeBoundingSphere(),De.copy(pe.boundingSphere.center)),De.applyMatrix4(b.matrixWorld).applyMatrix4(_e)),Array.isArray(xe)){const we=pe.groups;for(let ke=0,Ue=we.length;ke<Ue;ke++){const Se=we[ke],$e=xe[Se.materialIndex];$e&&$e.visible&&m.push(b,pe,$e,G,De.z,Se)}}else xe.visible&&m.push(b,pe,xe,G,De.z,null)}}const ae=b.children;for(let pe=0,xe=ae.length;pe<xe;pe++)Fr(ae[pe],I,G,V)}function No(b,I,G,V){const N=b.opaque,ae=b.transmissive,pe=b.transparent;p.setupLightsView(G),ee===!0&&re.setGlobalState(v.clippingPlanes,G),V&&Ae.viewport(C.copy(V)),N.length>0&&Ls(N,I,G),ae.length>0&&Ls(ae,I,G),pe.length>0&&Ls(pe,I,G),Ae.buffers.depth.setTest(!0),Ae.buffers.depth.setMask(!0),Ae.buffers.color.setMask(!0),Ae.setPolygonOffset(!1)}function Fo(b,I,G,V){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[V.id]===void 0&&(p.state.transmissionRenderTarget[V.id]=new vi(1,1,{generateMipmaps:!0,type:He.has("EXT_color_buffer_half_float")||He.has("EXT_color_buffer_float")?Rs:In,minFilter:qn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:qe.workingColorSpace}));const ae=p.state.transmissionRenderTarget[V.id],pe=V.viewport||C;ae.setSize(pe.z,pe.w);const xe=v.getRenderTarget();v.setRenderTarget(ae),v.getClearColor(z),K=v.getClearAlpha(),K<1&&v.setClearColor(16777215,.5),v.clear(),Be&&Re.render(G);const we=v.toneMapping;v.toneMapping=Zn;const ke=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),p.setupLightsView(V),ee===!0&&re.setGlobalState(v.clippingPlanes,V),Ls(b,G,V),E.updateMultisampleRenderTarget(ae),E.updateRenderTargetMipmap(ae),He.has("WEBGL_multisampled_render_to_texture")===!1){let Ue=!1;for(let Se=0,$e=I.length;Se<$e;Se++){const st=I[Se],at=st.object,Ft=st.geometry,Ke=st.material,Ee=st.group;if(Ke.side===yn&&at.layers.test(V.layers)){const xn=Ke.side;Ke.side=Bt,Ke.needsUpdate=!0,Oo(at,G,V,Ft,Ke,Ee),Ke.side=xn,Ke.needsUpdate=!0,Ue=!0}}Ue===!0&&(E.updateMultisampleRenderTarget(ae),E.updateRenderTargetMipmap(ae))}v.setRenderTarget(xe),v.setClearColor(z,K),ke!==void 0&&(V.viewport=ke),v.toneMapping=we}function Ls(b,I,G){const V=I.isScene===!0?I.overrideMaterial:null;for(let N=0,ae=b.length;N<ae;N++){const pe=b[N],xe=pe.object,we=pe.geometry,ke=V===null?pe.material:V,Ue=pe.group;xe.layers.test(G.layers)&&Oo(xe,I,G,we,ke,Ue)}}function Oo(b,I,G,V,N,ae){b.onBeforeRender(v,I,G,V,N,ae),b.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),N.onBeforeRender(v,I,G,V,b,ae),N.transparent===!0&&N.side===yn&&N.forceSinglePass===!1?(N.side=Bt,N.needsUpdate=!0,v.renderBufferDirect(G,I,V,N,b,ae),N.side=Un,N.needsUpdate=!0,v.renderBufferDirect(G,I,V,N,b,ae),N.side=yn):v.renderBufferDirect(G,I,V,N,b,ae),b.onAfterRender(v,I,G,V,N,ae)}function Us(b,I,G){I.isScene!==!0&&(I=nt);const V=Te.get(b),N=p.state.lights,ae=p.state.shadowsArray,pe=N.state.version,xe=Me.getParameters(b,N.state,ae,I,G),we=Me.getProgramCacheKey(xe);let ke=V.programs;V.environment=b.isMeshStandardMaterial?I.environment:null,V.fog=I.fog,V.envMap=(b.isMeshStandardMaterial?H:_).get(b.envMap||V.environment),V.envMapRotation=V.environment!==null&&b.envMap===null?I.environmentRotation:b.envMapRotation,ke===void 0&&(b.addEventListener("dispose",Le),ke=new Map,V.programs=ke);let Ue=ke.get(we);if(Ue!==void 0){if(V.currentProgram===Ue&&V.lightsStateVersion===pe)return Bo(b,xe),Ue}else xe.uniforms=Me.getUniforms(b),b.onBeforeCompile(xe,v),Ue=Me.acquireProgram(xe,we),ke.set(we,Ue),V.uniforms=xe.uniforms;const Se=V.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Se.clippingPlanes=re.uniform),Bo(b,xe),V.needsLights=Rh(b),V.lightsStateVersion=pe,V.needsLights&&(Se.ambientLightColor.value=N.state.ambient,Se.lightProbe.value=N.state.probe,Se.directionalLights.value=N.state.directional,Se.directionalLightShadows.value=N.state.directionalShadow,Se.spotLights.value=N.state.spot,Se.spotLightShadows.value=N.state.spotShadow,Se.rectAreaLights.value=N.state.rectArea,Se.ltc_1.value=N.state.rectAreaLTC1,Se.ltc_2.value=N.state.rectAreaLTC2,Se.pointLights.value=N.state.point,Se.pointLightShadows.value=N.state.pointShadow,Se.hemisphereLights.value=N.state.hemi,Se.directionalShadowMap.value=N.state.directionalShadowMap,Se.directionalShadowMatrix.value=N.state.directionalShadowMatrix,Se.spotShadowMap.value=N.state.spotShadowMap,Se.spotLightMatrix.value=N.state.spotLightMatrix,Se.spotLightMap.value=N.state.spotLightMap,Se.pointShadowMap.value=N.state.pointShadowMap,Se.pointShadowMatrix.value=N.state.pointShadowMatrix),V.currentProgram=Ue,V.uniformsList=null,Ue}function zo(b){if(b.uniformsList===null){const I=b.currentProgram.getUniforms();b.uniformsList=xr.seqWithValue(I.seq,b.uniforms)}return b.uniformsList}function Bo(b,I){const G=Te.get(b);G.outputColorSpace=I.outputColorSpace,G.batching=I.batching,G.batchingColor=I.batchingColor,G.instancing=I.instancing,G.instancingColor=I.instancingColor,G.instancingMorph=I.instancingMorph,G.skinning=I.skinning,G.morphTargets=I.morphTargets,G.morphNormals=I.morphNormals,G.morphColors=I.morphColors,G.morphTargetsCount=I.morphTargetsCount,G.numClippingPlanes=I.numClippingPlanes,G.numIntersection=I.numClipIntersection,G.vertexAlphas=I.vertexAlphas,G.vertexTangents=I.vertexTangents,G.toneMapping=I.toneMapping}function Th(b,I,G,V,N){I.isScene!==!0&&(I=nt),E.resetTextureUnits();const ae=I.fog,pe=V.isMeshStandardMaterial?I.environment:null,xe=P===null?v.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:ts,we=(V.isMeshStandardMaterial?H:_).get(V.envMap||pe),ke=V.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,Ue=!!G.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Se=!!G.morphAttributes.position,$e=!!G.morphAttributes.normal,st=!!G.morphAttributes.color;let at=Zn;V.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(at=v.toneMapping);const Ft=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,Ke=Ft!==void 0?Ft.length:0,Ee=Te.get(V),xn=p.state.lights;if(ee===!0&&(ce===!0||b!==x)){const jt=b===x&&V.id===S;re.setState(V,b,jt)}let Ze=!1;V.version===Ee.__version?(Ee.needsLights&&Ee.lightsStateVersion!==xn.state.version||Ee.outputColorSpace!==xe||N.isBatchedMesh&&Ee.batching===!1||!N.isBatchedMesh&&Ee.batching===!0||N.isBatchedMesh&&Ee.batchingColor===!0&&N.colorTexture===null||N.isBatchedMesh&&Ee.batchingColor===!1&&N.colorTexture!==null||N.isInstancedMesh&&Ee.instancing===!1||!N.isInstancedMesh&&Ee.instancing===!0||N.isSkinnedMesh&&Ee.skinning===!1||!N.isSkinnedMesh&&Ee.skinning===!0||N.isInstancedMesh&&Ee.instancingColor===!0&&N.instanceColor===null||N.isInstancedMesh&&Ee.instancingColor===!1&&N.instanceColor!==null||N.isInstancedMesh&&Ee.instancingMorph===!0&&N.morphTexture===null||N.isInstancedMesh&&Ee.instancingMorph===!1&&N.morphTexture!==null||Ee.envMap!==we||V.fog===!0&&Ee.fog!==ae||Ee.numClippingPlanes!==void 0&&(Ee.numClippingPlanes!==re.numPlanes||Ee.numIntersection!==re.numIntersection)||Ee.vertexAlphas!==ke||Ee.vertexTangents!==Ue||Ee.morphTargets!==Se||Ee.morphNormals!==$e||Ee.morphColors!==st||Ee.toneMapping!==at||Ee.morphTargetsCount!==Ke)&&(Ze=!0):(Ze=!0,Ee.__version=V.version);let Qt=Ee.currentProgram;Ze===!0&&(Qt=Us(V,I,N));let wi=!1,Ht=!1,as=!1;const ot=Qt.getUniforms(),hn=Ee.uniforms;if(Ae.useProgram(Qt.program)&&(wi=!0,Ht=!0,as=!0),V.id!==S&&(S=V.id,Ht=!0),wi||x!==b){Ae.buffers.depth.getReversed()?(te.copy(b.projectionMatrix),Fu(te),Ou(te),ot.setValue(F,"projectionMatrix",te)):ot.setValue(F,"projectionMatrix",b.projectionMatrix),ot.setValue(F,"viewMatrix",b.matrixWorldInverse);const On=ot.map.cameraPosition;On!==void 0&&On.setValue(F,Ce.setFromMatrixPosition(b.matrixWorld)),Ge.logarithmicDepthBuffer&&ot.setValue(F,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&ot.setValue(F,"isOrthographic",b.isOrthographicCamera===!0),x!==b&&(x=b,Ht=!0,as=!0)}if(N.isSkinnedMesh){ot.setOptional(F,N,"bindMatrix"),ot.setOptional(F,N,"bindMatrixInverse");const jt=N.skeleton;jt&&(jt.boneTexture===null&&jt.computeBoneTexture(),ot.setValue(F,"boneTexture",jt.boneTexture,E))}N.isBatchedMesh&&(ot.setOptional(F,N,"batchingTexture"),ot.setValue(F,"batchingTexture",N._matricesTexture,E),ot.setOptional(F,N,"batchingIdTexture"),ot.setValue(F,"batchingIdTexture",N._indirectTexture,E),ot.setOptional(F,N,"batchingColorTexture"),N._colorsTexture!==null&&ot.setValue(F,"batchingColorTexture",N._colorsTexture,E));const os=G.morphAttributes;if((os.position!==void 0||os.normal!==void 0||os.color!==void 0)&&Pe.update(N,G,Qt),(Ht||Ee.receiveShadow!==N.receiveShadow)&&(Ee.receiveShadow=N.receiveShadow,ot.setValue(F,"receiveShadow",N.receiveShadow)),V.isMeshGouraudMaterial&&V.envMap!==null&&(hn.envMap.value=we,hn.flipEnvMap.value=we.isCubeTexture&&we.isRenderTargetTexture===!1?-1:1),V.isMeshStandardMaterial&&V.envMap===null&&I.environment!==null&&(hn.envMapIntensity.value=I.environmentIntensity),Ht&&(ot.setValue(F,"toneMappingExposure",v.toneMappingExposure),Ee.needsLights&&Ah(hn,as),ae&&V.fog===!0&&de.refreshFogUniforms(hn,ae),de.refreshMaterialUniforms(hn,V,W,j,p.state.transmissionRenderTarget[b.id]),xr.upload(F,zo(Ee),hn,E)),V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(xr.upload(F,zo(Ee),hn,E),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&ot.setValue(F,"center",N.center),ot.setValue(F,"modelViewMatrix",N.modelViewMatrix),ot.setValue(F,"normalMatrix",N.normalMatrix),ot.setValue(F,"modelMatrix",N.matrixWorld),V.isShaderMaterial||V.isRawShaderMaterial){const jt=V.uniformsGroups;for(let On=0,zn=jt.length;On<zn;On++){const Ho=jt[On];k.update(Ho,Qt),k.bind(Ho,Qt)}}return Qt}function Ah(b,I){b.ambientLightColor.needsUpdate=I,b.lightProbe.needsUpdate=I,b.directionalLights.needsUpdate=I,b.directionalLightShadows.needsUpdate=I,b.pointLights.needsUpdate=I,b.pointLightShadows.needsUpdate=I,b.spotLights.needsUpdate=I,b.spotLightShadows.needsUpdate=I,b.rectAreaLights.needsUpdate=I,b.hemisphereLights.needsUpdate=I}function Rh(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(b,I,G){Te.get(b.texture).__webglTexture=I,Te.get(b.depthTexture).__webglTexture=G;const V=Te.get(b);V.__hasExternalTextures=!0,V.__autoAllocateDepthBuffer=G===void 0,V.__autoAllocateDepthBuffer||He.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),V.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(b,I){const G=Te.get(b);G.__webglFramebuffer=I,G.__useDefaultFramebuffer=I===void 0},this.setRenderTarget=function(b,I=0,G=0){P=b,R=I,A=G;let V=!0,N=null,ae=!1,pe=!1;if(b){const we=Te.get(b);if(we.__useDefaultFramebuffer!==void 0)Ae.bindFramebuffer(F.FRAMEBUFFER,null),V=!1;else if(we.__webglFramebuffer===void 0)E.setupRenderTarget(b);else if(we.__hasExternalTextures)E.rebindTextures(b,Te.get(b.texture).__webglTexture,Te.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){const Se=b.depthTexture;if(we.__boundDepthTexture!==Se){if(Se!==null&&Te.has(Se)&&(b.width!==Se.image.width||b.height!==Se.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");E.setupDepthRenderbuffer(b)}}const ke=b.texture;(ke.isData3DTexture||ke.isDataArrayTexture||ke.isCompressedArrayTexture)&&(pe=!0);const Ue=Te.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Ue[I])?N=Ue[I][G]:N=Ue[I],ae=!0):b.samples>0&&E.useMultisampledRTT(b)===!1?N=Te.get(b).__webglMultisampledFramebuffer:Array.isArray(Ue)?N=Ue[G]:N=Ue,C.copy(b.viewport),Y.copy(b.scissor),L=b.scissorTest}else C.copy(B).multiplyScalar(W).floor(),Y.copy(ne).multiplyScalar(W).floor(),L=oe;if(Ae.bindFramebuffer(F.FRAMEBUFFER,N)&&V&&Ae.drawBuffers(b,N),Ae.viewport(C),Ae.scissor(Y),Ae.setScissorTest(L),ae){const we=Te.get(b.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+I,we.__webglTexture,G)}else if(pe){const we=Te.get(b.texture),ke=I||0;F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,we.__webglTexture,G||0,ke)}S=-1},this.readRenderTargetPixels=function(b,I,G,V,N,ae,pe){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let xe=Te.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&pe!==void 0&&(xe=xe[pe]),xe){Ae.bindFramebuffer(F.FRAMEBUFFER,xe);try{const we=b.texture,ke=we.format,Ue=we.type;if(!Ge.textureFormatReadable(ke)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ge.textureTypeReadable(Ue)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}I>=0&&I<=b.width-V&&G>=0&&G<=b.height-N&&F.readPixels(I,G,V,N,Ne.convert(ke),Ne.convert(Ue),ae)}finally{const we=P!==null?Te.get(P).__webglFramebuffer:null;Ae.bindFramebuffer(F.FRAMEBUFFER,we)}}},this.readRenderTargetPixelsAsync=async function(b,I,G,V,N,ae,pe){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let xe=Te.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&pe!==void 0&&(xe=xe[pe]),xe){const we=b.texture,ke=we.format,Ue=we.type;if(!Ge.textureFormatReadable(ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ge.textureTypeReadable(Ue))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(I>=0&&I<=b.width-V&&G>=0&&G<=b.height-N){Ae.bindFramebuffer(F.FRAMEBUFFER,xe);const Se=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,Se),F.bufferData(F.PIXEL_PACK_BUFFER,ae.byteLength,F.STREAM_READ),F.readPixels(I,G,V,N,Ne.convert(ke),Ne.convert(Ue),0);const $e=P!==null?Te.get(P).__webglFramebuffer:null;Ae.bindFramebuffer(F.FRAMEBUFFER,$e);const st=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Nu(F,st,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,Se),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,ae),F.deleteBuffer(Se),F.deleteSync(st),ae}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(b,I=null,G=0){b.isTexture!==!0&&(gs("WebGLRenderer: copyFramebufferToTexture function signature has changed."),I=arguments[0]||null,b=arguments[1]);const V=Math.pow(2,-G),N=Math.floor(b.image.width*V),ae=Math.floor(b.image.height*V),pe=I!==null?I.x:0,xe=I!==null?I.y:0;E.setTexture2D(b,0),F.copyTexSubImage2D(F.TEXTURE_2D,G,0,0,pe,xe,N,ae),Ae.unbindTexture()},this.copyTextureToTexture=function(b,I,G=null,V=null,N=0){b.isTexture!==!0&&(gs("WebGLRenderer: copyTextureToTexture function signature has changed."),V=arguments[0]||null,b=arguments[1],I=arguments[2],N=arguments[3]||0,G=null);let ae,pe,xe,we,ke,Ue,Se,$e,st;const at=b.isCompressedTexture?b.mipmaps[N]:b.image;G!==null?(ae=G.max.x-G.min.x,pe=G.max.y-G.min.y,xe=G.isBox3?G.max.z-G.min.z:1,we=G.min.x,ke=G.min.y,Ue=G.isBox3?G.min.z:0):(ae=at.width,pe=at.height,xe=at.depth||1,we=0,ke=0,Ue=0),V!==null?(Se=V.x,$e=V.y,st=V.z):(Se=0,$e=0,st=0);const Ft=Ne.convert(I.format),Ke=Ne.convert(I.type);let Ee;I.isData3DTexture?(E.setTexture3D(I,0),Ee=F.TEXTURE_3D):I.isDataArrayTexture||I.isCompressedArrayTexture?(E.setTexture2DArray(I,0),Ee=F.TEXTURE_2D_ARRAY):(E.setTexture2D(I,0),Ee=F.TEXTURE_2D),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,I.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,I.unpackAlignment);const xn=F.getParameter(F.UNPACK_ROW_LENGTH),Ze=F.getParameter(F.UNPACK_IMAGE_HEIGHT),Qt=F.getParameter(F.UNPACK_SKIP_PIXELS),wi=F.getParameter(F.UNPACK_SKIP_ROWS),Ht=F.getParameter(F.UNPACK_SKIP_IMAGES);F.pixelStorei(F.UNPACK_ROW_LENGTH,at.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,at.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,we),F.pixelStorei(F.UNPACK_SKIP_ROWS,ke),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Ue);const as=b.isDataArrayTexture||b.isData3DTexture,ot=I.isDataArrayTexture||I.isData3DTexture;if(b.isRenderTargetTexture||b.isDepthTexture){const hn=Te.get(b),os=Te.get(I),jt=Te.get(hn.__renderTarget),On=Te.get(os.__renderTarget);Ae.bindFramebuffer(F.READ_FRAMEBUFFER,jt.__webglFramebuffer),Ae.bindFramebuffer(F.DRAW_FRAMEBUFFER,On.__webglFramebuffer);for(let zn=0;zn<xe;zn++)as&&F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Te.get(b).__webglTexture,N,Ue+zn),b.isDepthTexture?(ot&&F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Te.get(I).__webglTexture,N,st+zn),F.blitFramebuffer(we,ke,ae,pe,Se,$e,ae,pe,F.DEPTH_BUFFER_BIT,F.NEAREST)):ot?F.copyTexSubImage3D(Ee,N,Se,$e,st+zn,we,ke,ae,pe):F.copyTexSubImage2D(Ee,N,Se,$e,st+zn,we,ke,ae,pe);Ae.bindFramebuffer(F.READ_FRAMEBUFFER,null),Ae.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else ot?b.isDataTexture||b.isData3DTexture?F.texSubImage3D(Ee,N,Se,$e,st,ae,pe,xe,Ft,Ke,at.data):I.isCompressedArrayTexture?F.compressedTexSubImage3D(Ee,N,Se,$e,st,ae,pe,xe,Ft,at.data):F.texSubImage3D(Ee,N,Se,$e,st,ae,pe,xe,Ft,Ke,at):b.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,N,Se,$e,ae,pe,Ft,Ke,at.data):b.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,N,Se,$e,at.width,at.height,Ft,at.data):F.texSubImage2D(F.TEXTURE_2D,N,Se,$e,ae,pe,Ft,Ke,at);F.pixelStorei(F.UNPACK_ROW_LENGTH,xn),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Ze),F.pixelStorei(F.UNPACK_SKIP_PIXELS,Qt),F.pixelStorei(F.UNPACK_SKIP_ROWS,wi),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Ht),N===0&&I.generateMipmaps&&F.generateMipmap(Ee),Ae.unbindTexture()},this.copyTextureToTexture3D=function(b,I,G=null,V=null,N=0){return b.isTexture!==!0&&(gs("WebGLRenderer: copyTextureToTexture3D function signature has changed."),G=arguments[0]||null,V=arguments[1]||null,b=arguments[2],I=arguments[3],N=arguments[4]||0),gs('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(b,I,G,V,N)},this.initRenderTarget=function(b){Te.get(b).__webglFramebuffer===void 0&&E.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?E.setTextureCube(b,0):b.isData3DTexture?E.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?E.setTexture2DArray(b,0):E.setTexture2D(b,0),Ae.unbindTexture()},this.resetState=function(){R=0,A=0,P=null,Ae.reset(),it.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return kn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=qe._getDrawingBufferColorSpace(e),t.unpackColorSpace=qe._getUnpackColorSpace()}}class wo{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new ze(e),this.near=t,this.far=n}clone(){return new wo(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Kg extends Nt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Nn,this.environmentIntensity=1,this.environmentRotation=new Nn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class So extends is{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new ze(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Er=new D,Tr=new D,Bl=new ut,ds=new ks,nr=new Ps,da=new D,Hl=new D;class Zg extends Nt{constructor(e=new Zt,t=new So){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Er.fromBufferAttribute(t,s-1),Tr.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Er.distanceTo(Tr);e.setAttribute("lineDistance",new cn(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),nr.copy(n.boundingSphere),nr.applyMatrix4(s),nr.radius+=r,e.ray.intersectsSphere(nr)===!1)return;Bl.copy(s).invert(),ds.copy(e.ray).applyMatrix4(Bl);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){const d=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let y=d,m=g-1;y<m;y+=c){const p=h.getX(y),M=h.getX(y+1),T=ir(this,e,ds,l,p,M);T&&t.push(T)}if(this.isLineLoop){const y=h.getX(g-1),m=h.getX(d),p=ir(this,e,ds,l,y,m);p&&t.push(p)}}else{const d=Math.max(0,a.start),g=Math.min(f.count,a.start+a.count);for(let y=d,m=g-1;y<m;y+=c){const p=ir(this,e,ds,l,y,y+1);p&&t.push(p)}if(this.isLineLoop){const y=ir(this,e,ds,l,g-1,d);y&&t.push(y)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function ir(i,e,t,n,s,r){const a=i.geometry.attributes.position;if(Er.fromBufferAttribute(a,s),Tr.fromBufferAttribute(a,r),t.distanceSqToSegment(Er,Tr,da,Hl)>n)return;da.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(da);if(!(l<e.near||l>e.far))return{distance:l,point:Hl.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}const Gl=new D,Vl=new D;class qc extends Zg{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Gl.fromBufferAttribute(t,s),Vl.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Gl.distanceTo(Vl);e.setAttribute("lineDistance",new cn(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Yc extends is{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new ze(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Wl=new ut,lo=new ks,sr=new Ps,rr=new D;class Jg extends Nt{constructor(e=new Zt,t=new Yc){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),sr.copy(n.boundingSphere),sr.applyMatrix4(s),sr.radius+=r,e.ray.intersectsSphere(sr)===!1)return;Wl.copy(s).invert(),lo.copy(e.ray).applyMatrix4(Wl);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){const f=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let g=f,y=d;g<y;g++){const m=c.getX(g);rr.fromBufferAttribute(u,m),Xl(rr,m,l,s,e,t,this)}}else{const f=Math.max(0,a.start),d=Math.min(u.count,a.start+a.count);for(let g=f,y=d;g<y;g++)rr.fromBufferAttribute(u,g),Xl(rr,g,l,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Xl(i,e,t,n,s,r,a){const o=lo.distanceSqToPoint(i);if(o<t){const l=new D;lo.closestPointToPoint(i,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class Ln extends It{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}const jl=new ut;class Qg{constructor(e,t,n=0,s=1/0){this.ray=new ks(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new bo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return jl.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(jl),this}intersectObject(e,t=!0,n=[]){return co(e,this,n,t),n.sort(ql),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)co(e[s],this,n,t);return n.sort(ql),n}}function ql(i,e){return i.distance-e.distance}function co(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let a=0,o=r.length;a<o;a++)co(r[a],e,t,!0)}}class Yl{constructor(e=1,t=0,n=0){return this.radius=e,this.phi=t,this.theta=n,this}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(Rt(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class ey extends qc{constructor(e=10,t=10,n=4473924,s=8947848){n=new ze(n),s=new ze(s);const r=t/2,a=e/t,o=e/2,l=[],c=[];for(let f=0,d=0,g=-o;f<=t;f++,g+=a){l.push(-o,0,g,o,0,g),l.push(g,0,-o,g,0,o);const y=f===r?n:s;y.toArray(c,d),d+=3,y.toArray(c,d),d+=3,y.toArray(c,d),d+=3,y.toArray(c,d),d+=3}const h=new Zt;h.setAttribute("position",new cn(l,3)),h.setAttribute("color",new cn(c,3));const u=new So({vertexColors:!0,toneMapped:!1});super(h,u),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}class ty extends xi{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:uo}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=uo);const $l={type:"change"},Mo={type:"start"},$c={type:"end"},ar=new ks,Kl=new sn,ny=Math.cos(70*ao.DEG2RAD),yt=new D,Ot=2*Math.PI,tt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},fa=1e-6;class iy extends ty{constructor(e,t=null){super(e,t),this.state=tt.NONE,this.enabled=!0,this.target=new D,this.cursor=new D,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Xi.ROTATE,MIDDLE:Xi.DOLLY,RIGHT:Xi.PAN},this.touches={ONE:Gi.ROTATE,TWO:Gi.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new D,this._lastQuaternion=new vn,this._lastTargetPosition=new D,this._quat=new vn().setFromUnitVectors(e.up,new D(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Yl,this._sphericalDelta=new Yl,this._scale=1,this._panOffset=new D,this._rotateStart=new Oe,this._rotateEnd=new Oe,this._rotateDelta=new Oe,this._panStart=new Oe,this._panEnd=new Oe,this._panDelta=new Oe,this._dollyStart=new Oe,this._dollyEnd=new Oe,this._dollyDelta=new Oe,this._dollyDirection=new D,this._mouse=new Oe,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=ry.bind(this),this._onPointerDown=sy.bind(this),this._onPointerUp=ay.bind(this),this._onContextMenu=fy.bind(this),this._onMouseWheel=cy.bind(this),this._onKeyDown=hy.bind(this),this._onTouchStart=uy.bind(this),this._onTouchMove=dy.bind(this),this._onMouseDown=oy.bind(this),this._onMouseMove=ly.bind(this),this._interceptControlDown=py.bind(this),this._interceptControlUp=my.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent($l),this.update(),this.state=tt.NONE}update(e=null){const t=this.object.position;yt.copy(t).sub(this.target),yt.applyQuaternion(this._quat),this._spherical.setFromVector3(yt),this.autoRotate&&this.state===tt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=Ot:n>Math.PI&&(n-=Ot),s<-Math.PI?s+=Ot:s>Math.PI&&(s-=Ot),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(yt.setFromSpherical(this._spherical),yt.applyQuaternion(this._quatInverse),t.copy(this.target).add(yt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){const o=yt.length();a=this._clampDistance(o*this._scale);const l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){const o=new D(this._mouse.x,this._mouse.y,0);o.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;const c=new D(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=yt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(ar.origin.copy(this.object.position),ar.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(ar.direction))<ny?this.object.lookAt(this.target):(Kl.setFromNormalAndCoplanarPoint(this.object.up,this.target),ar.intersectPlane(Kl,this.target))))}else if(this.object.isOrthographicCamera){const a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>fa||8*(1-this._lastQuaternion.dot(this.object.quaternion))>fa||this._lastTargetPosition.distanceToSquared(this.target)>fa?(this.dispatchEvent($l),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Ot/60*this.autoRotateSpeed*e:Ot/60/60*this.autoRotateSpeed}_getZoomScale(e){const t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){yt.setFromMatrixColumn(t,0),yt.multiplyScalar(-e),this._panOffset.add(yt)}_panUp(e,t){this.screenSpacePanning===!0?yt.setFromMatrixColumn(t,1):(yt.setFromMatrixColumn(t,0),yt.crossVectors(this.object.up,yt)),yt.multiplyScalar(e),this._panOffset.add(yt)}_pan(e,t){const n=this.domElement;if(this.object.isPerspectiveCamera){const s=this.object.position;yt.copy(s).sub(this.target);let r=yt.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/n.clientHeight,this.object.matrix),this._panUp(2*t*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const n=this.domElement.getBoundingClientRect(),s=e-n.left,r=t-n.top,a=n.width,o=n.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(Ot*this._rotateDelta.x/t.clientHeight),this._rotateUp(Ot*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(Ot*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(-Ot*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(Ot*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(-Ot*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(n,s)}}_handleTouchStartDolly(e){const t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const n=this._getSecondPointerPosition(e),s=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(Ot*this._rotateDelta.x/t.clientHeight),this._rotateUp(Ot*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new Oe,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){const t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}function sy(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function ry(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function ay(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent($c),this.state=tt.NONE;break;case 1:const e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function oy(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Xi.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=tt.DOLLY;break;case Xi.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=tt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=tt.ROTATE}break;case Xi.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=tt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=tt.PAN}break;default:this.state=tt.NONE}this.state!==tt.NONE&&this.dispatchEvent(Mo)}function ly(i){switch(this.state){case tt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case tt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case tt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function cy(i){this.enabled===!1||this.enableZoom===!1||this.state!==tt.NONE||(i.preventDefault(),this.dispatchEvent(Mo),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent($c))}function hy(i){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(i)}function uy(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Gi.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=tt.TOUCH_ROTATE;break;case Gi.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=tt.TOUCH_PAN;break;default:this.state=tt.NONE}break;case 2:switch(this.touches.TWO){case Gi.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=tt.TOUCH_DOLLY_PAN;break;case Gi.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=tt.TOUCH_DOLLY_ROTATE;break;default:this.state=tt.NONE}break;default:this.state=tt.NONE}this.state!==tt.NONE&&this.dispatchEvent(Mo)}function dy(i){switch(this._trackPointer(i),this.state){case tt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case tt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case tt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case tt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=tt.NONE}}function fy(i){this.enabled!==!1&&i.preventDefault()}function py(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function my(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const gy={bg:"#0d1520",border:"#2a3a50",text:"#c0d0e0",muted:"#6a7f96",accent:"#40a0f0",hover:"rgba(255,255,255,0.07)",divider:"#1e2a3a"},yy=-40,_y=40,Fi=2,We=188,At=26,ft=24,Rn=30,Kc=24,li=At+ft*3+Rn+Kc,ci=22,fs=6,Eo="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace",or=`11px ${Eo}`,pa=`9px ${Eo}`,Zl=`bold 9px ${Eo}`,un=14,pt=22,Oi=10,Wi=class Wi{constructor(e,t={}){se(this,"mesh");se(this,"shadow");se(this,"panel",null);se(this,"canvas",document.createElement("canvas"));se(this,"texture");se(this,"colors");se(this,"display",{curvature:0,scanlines:!1,glow:!1,magnify:!1});se(this,"hover",null);se(this,"h",li);se(this,"cols",null);se(this,"anchor",{x:0,y:0});se(this,"dpr",Math.min(window.devicePixelRatio||1,2));se(this,"scene",null);se(this,"redraw",null);this.ppu=e,this.colors={...gy,...t},this.texture=new Ln(this.canvas),this.texture.colorSpace=St,this.mesh=new Ct(new Ut(We/e,li/e),new Jn({map:this.texture,transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1})),this.mesh.renderOrder=1e6,this.mesh.visible=!1,this.shadow=new Ct(new Ut((We+un*2)/e,(li+un*2)/e),new Jn({transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1})),this.shadow.renderOrder=999999,this.shadow.position.z=-.04,this.mesh.add(this.shadow),this.layout(li)}layout(e){var l;this.h=e;const t=this.dpr,n=this.ppu;this.canvas.width=Math.round(We*t),this.canvas.height=Math.round(e*t),this.texture.dispose(),this.texture=new Ln(this.canvas),this.texture.colorSpace=St;const s=this.mesh.material;s.map=this.texture,s.needsUpdate=!0,this.mesh.geometry.dispose(),this.mesh.geometry=new Ut(We/n,e/n);const r=document.createElement("canvas");r.width=Math.round((We+un*2)*t),r.height=Math.round((e+un*2)*t);const a=r.getContext("2d");a.scale(t,t),a.shadowColor="rgba(0,0,0,0.55)",a.shadowBlur=un*.8,a.shadowOffsetY=un*.3,a.fillStyle="#000",a.fillRect(un,un,We,e);const o=this.shadow.material;(l=o.map)==null||l.dispose(),o.map=new Ln(r),o.map.colorSpace=St,o.needsUpdate=!0,this.shadow.geometry.dispose(),this.shadow.geometry=new Ut((We+un*2)/n,(e+un*2)/n)}colRows(){const e=this.cols??[];if(!e.length)return[{row:null,label:"NONE HIDDEN",muted:!0}];const t=e.slice(0,fs).map(n=>({row:`col:${n.id}`,label:`↺ ${n.label.toUpperCase()}`}));return e.length>fs&&t.push({row:null,label:`+${e.length-fs} MORE`,muted:!0}),e.length>=2&&t.push({row:"cols-all",label:"↺ RESTORE ALL"}),t}heightFor(e){return li+(e?ci+(e.length?Math.min(e.length,fs)+(e.length>fs?1:0)+(e.length>=2?1:0):1)*ft:0)}get all(){return!!this.scene}get isOpen(){return!!this.panel||!!this.scene}get height(){return this.h}setColors(e){this.colors={...this.colors,...e},this.panel&&this.draw()}open(e,t,n,s){this.close(),this.panel=e,this.display={...s},this.hover=null,this.anchor={x:t,y:n},this.cols=e.content.columns?e.content.columns.hidden().map(r=>({id:r.id,label:r.label})):null,this.layout(this.heightFor(this.cols)),this.place(),e.group.add(this.mesh),this.mesh.visible=!0,this.draw()}place(){const e=this.panel;if(!e)return;const t=e.content.width,n=e.content.height,s=Math.max(4,Math.min(this.anchor.x,t-We-4)),r=Math.max(4,Math.min(this.anchor.y,n-this.h-4));this.mesh.position.set((s+We/2-t/2)/this.ppu,(n/2-(r+this.h/2))/this.ppu,.06)}refreshColumns(){const e=this.panel;if(!(e!=null&&e.content.columns))return;this.cols=e.content.columns.hidden().map(n=>({id:n.id,label:n.label}));const t=this.heightFor(this.cols);t!==this.h&&(this.layout(t),this.place()),this.hover=null,this.draw()}openAll(e,t,n,s){this.close(),this.scene=e,this.redraw=s,this.display={...n},this.hover=null,this.cols=null,this.layout(li),this.mesh.position.set(t.x+We/2/this.ppu,t.y-li/2/this.ppu,t.z+.06),e.add(this.mesh),this.mesh.visible=!0,this.draw()}close(){this.panel&&this.panel.group.remove(this.mesh),this.scene&&this.scene.remove(this.mesh),this.mesh.visible=!1,this.panel=null,this.scene=null,this.redraw=null,this.hover=null}update(e){this.display={...e},this.draw()}setHover(e){e!==this.hover&&(this.hover=e,this.draw())}rowAtUV(e,t){const n=e*We,s=(1-t)*this.h,r=s-At;if(r<0)return null;if(r<ft*3)return["scanlines","glow","magnify"][Math.floor(r/ft)];if(r-ft*3<Rn){if(n>=We-Oi-pt)return"curve+";if(n>=We-Oi-pt-54-pt&&n<We-Oi-pt-54)return"curve-"}if(this.cols){const o=s-Wi.COLS_Y-ci,l=this.colRows();if(o>=0&&o<l.length*ft)return l[Math.floor(o/ft)].row}return null}rowCentre(e){if(e==="cols-all"||e.startsWith("col:")){const t=this.colRows().findIndex(n=>n.row===e);return{x:90,y:Wi.COLS_Y+ci+ft*(Math.max(0,t)+.5)}}switch(e){case"scanlines":return{x:90,y:At+ft*.5};case"glow":return{x:90,y:At+ft*1.5};case"magnify":return{x:90,y:At+ft*2.5};case"curve-":return{x:We-Oi-pt-54-pt/2,y:At+ft*3+Rn/2};case"curve+":return{x:We-Oi-pt/2,y:At+ft*3+Rn/2}}return{x:90,y:At}}draw(){var u,f;const e=Math.min(window.devicePixelRatio||1,2),t=this.colors,n=this.canvas.getContext("2d");n.setTransform(e,0,0,e,0,0);const s=this.h;n.clearRect(0,0,We,s),n.fillStyle=t.bg,n.fillRect(0,0,We,s),n.textBaseline="middle",n.fillStyle=t.accent,n.globalAlpha=.12,n.fillRect(1,1,We-2,At-2),n.globalAlpha=1,n.fillStyle=t.accent,n.font=Zl,n.letterSpacing="2px",n.textAlign="left",n.fillText(this.scene?"● ALL PANELS":"● DISPLAY",10,At/2),n.letterSpacing="0px",n.fillStyle=t.muted,n.font=pa,n.textAlign="right",n.fillText(`CURVE ${this.display.curvature}`,We-10,At/2),n.strokeStyle=t.divider,n.beginPath(),n.moveTo(0,At-.5),n.lineTo(We,At-.5),n.stroke(),[["scanlines","SCAN LINES",this.display.scanlines],["glow","GLOW",this.display.glow],["magnify","MAGNIFY (LENS)",this.display.magnify]].forEach(([d,g,y],m)=>{const p=At+m*ft;this.hover===d&&(n.fillStyle=t.hover,n.fillRect(1,p,We-2,ft));const M=10,T=p+(ft-12)/2;n.strokeStyle=y?t.accent:t.muted,n.lineWidth=1,n.strokeRect(M+.5,T+.5,11,11),y&&(n.fillStyle=t.accent,n.fillRect(M+2.5,T+2.5,7,7)),n.fillStyle=t.text,n.font=or,n.textAlign="left",n.fillText(g,30,p+ft/2)});const a=At+ft*3;n.strokeStyle=t.divider,n.lineWidth=1,n.beginPath(),n.moveTo(0,a+.5),n.lineTo(We,a+.5),n.stroke(),n.fillStyle=t.text,n.font=or,n.textAlign="left",n.fillText("BEND",10,a+Rn/2);const o=(d,g,y)=>{const m=a+(Rn-pt)/2;this.hover===d&&(n.fillStyle=t.hover,n.fillRect(g,m,pt,pt)),n.strokeStyle=this.hover===d?t.accent:t.border,n.lineWidth=1,n.strokeRect(g+.5,m+.5,pt-1,pt-1),n.strokeStyle=t.text,n.lineWidth=1.6,n.lineCap="round",n.beginPath(),n.moveTo(g+6,m+pt/2),n.lineTo(g+pt-6,m+pt/2),y&&(n.moveTo(g+pt/2,m+6),n.lineTo(g+pt/2,m+pt-6)),n.stroke()},l=We-Oi-pt,c=l-54-pt;o("curve-",c,!1),o("curve+",l,!0),n.fillStyle=t.text,n.font=or,n.textAlign="center",n.fillText(String(this.display.curvature),c+pt+27,a+Rn/2);let h=a+Rn;if(this.cols){n.strokeStyle=t.divider,n.lineWidth=1,n.beginPath(),n.moveTo(0,h+.5),n.lineTo(We,h+.5),n.stroke(),n.fillStyle=t.accent,n.globalAlpha=.12,n.fillRect(1,h+1,We-2,ci-2),n.globalAlpha=1,n.fillStyle=t.accent,n.font=Zl,n.textAlign="left",n.letterSpacing="2px",n.fillText("● COLUMNS",10,h+ci/2),n.letterSpacing="0px",n.fillStyle=t.muted,n.font=pa,n.textAlign="right",n.fillText(`HIDDEN ${this.cols.length}`,We-10,h+ci/2),h+=ci;for(const d of this.colRows()){d.row&&this.hover===d.row&&(n.fillStyle=t.hover,n.fillRect(1,h,We-2,ft)),n.fillStyle=d.muted?t.muted:d.row==="cols-all"?t.accent:t.text,n.font=or,n.textAlign="left";let g=d.label;for(;n.measureText(g).width>We-20&&g.length>4;)g=g.slice(0,-2)+"…";n.fillText(g,10,h+ft/2),h+=ft}}n.strokeStyle=t.divider,n.lineWidth=1,n.beginPath(),n.moveTo(0,h+.5),n.lineTo(We,h+.5),n.stroke(),n.fillStyle=t.muted,n.font=pa,n.textAlign="left",n.fillText(this.cols?"DRAG A HEADER UP TO HIDE IT":"CMD+SHIFT +/−  BENDS THE PANEL",10,h+Kc/2),n.fillStyle="#000",n.globalAlpha=.09;for(let d=1;d<s;d+=3)n.fillRect(0,d,We,1);n.globalAlpha=1,n.strokeStyle=t.border,n.lineWidth=1,n.strokeRect(.5,.5,We-1,s-1),n.strokeStyle=t.accent,n.globalAlpha=.35,n.strokeRect(2.5,2.5,We-5,s-5),n.globalAlpha=1,this.texture.needsUpdate=!0,(u=this.panel)==null||u.invalidate(),(f=this.redraw)==null||f.call(this)}dispose(){var t;this.close(),this.mesh.geometry.dispose(),this.mesh.material.dispose(),this.texture.dispose(),this.shadow.geometry.dispose();const e=this.shadow.material;(t=e.map)==null||t.dispose(),e.dispose()}};se(Wi,"COLS_Y",At+ft*3+Rn),se(Wi,"width",We);let Ar=Wi;const Jl={bg:"#08130e",bgFocused:"#0f2a1d",line:"#2f6b4c",lineFocused:"#6ee7a7",text:"#6fae8f",textFocused:"#b6f5d2",box:"#2f6b4c",boxFocused:"#3f8f6b",accent:"#6ee7a7",accentText:"#d5fbe6"},wt=26,vy=2,by=5,xy=14,wy=14,Sy=24,Ql={n:"ns-resize",s:"ns-resize",e:"ew-resize",w:"ew-resize",nw:"nwse-resize",se:"nwse-resize",ne:"nesw-resize",sw:"nesw-resize"},lr=20,cr=18,hr=4,ur=8,gi=16,ec="11px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace",tc=4,My={w:240,h:160},Ey={w:4e3,h:2600},Ty=4096,nc=(i,e)=>Math.min(window.devicePixelRatio||1,Ty/Math.max(i,e));class Ay{constructor(e,t){se(this,"id");se(this,"content");se(this,"group",new mi);se(this,"body");se(this,"bar");se(this,"glow");se(this,"_display",{curvature:0,scanlines:!0,glow:!0,magnify:!1});se(this,"dirty",!0);se(this,"barDirty",!0);se(this,"_title");se(this,"controls");se(this,"resizable");se(this,"movable");se(this,"minSize");se(this,"maxSize");se(this,"_grip",null);se(this,"_minimized",!1);se(this,"frame",null);se(this,"frameColor",null);se(this,"_maximized",!1);se(this,"hoverControl",null);se(this,"hoverAction",null);se(this,"_actions",[]);se(this,"barCanvas",document.createElement("canvas"));se(this,"barTexture");var l,c,h,u,f;this.stage=e,this.id=t.id,this._title=t.title??t.id,this.controls=t.controls??[],this._actions=(t.actions??[]).map(d=>({...d})),this.content=t.content,this.resizable=!!t.resizable&&typeof t.content.resize=="function",this.movable=t.movable!==!1,this.minSize=t.minSize??My,this.maxSize=t.maxSize??Ey,this.glow=t.glow??!0;const n=t.content.surface;if(n.mode!=="world")throw new Error("CathodeStage3D panels need a CathodeSurface created with mode: 'world'");const s=e.pxPerUnit,r=t.content.width/s,a=t.content.height/s,o=wt/s;if(this.body=new Ct(new Ut(r,a),n.material),this.barTexture=new Ln(this.barCanvas),this.barTexture.colorSpace=St,this.bar=new Ct(new Ut(r,o),new Jn({map:this.barTexture,toneMapped:!1})),this.bar.position.y=a/2+o/2,this.group.add(this.body,this.bar),t.border&&this.buildFrame(typeof t.border=="string"?t.border:null),this.body.userData.panel=this,this.bar.userData.panel=this,this.resizable){const d=gi/s,g=document.createElement("canvas");g.width=g.height=32;const y=g.getContext("2d");y.strokeStyle="#6ee7a7",y.lineWidth=3,y.lineCap="round",y.beginPath();for(const p of[10,18,26])y.moveTo(30,p),y.lineTo(p,30);y.stroke();const m=new Ln(g);m.colorSpace=St,this._grip=new Ct(new Ut(d,d),new Jn({map:m,transparent:!0,opacity:.55,depthWrite:!1,toneMapped:!1})),this.group.add(this._grip),this.placeGrip()}t.visible===!1&&(this.group.visible=!1),t.minimized&&(this._minimized=!0,this.body.visible=!1),t.position&&this.group.position.set(...t.position),this.group.rotation.y=t.rotationY??0,t.look&&n.setLook(t.look),this._display={curvature:((l=t.look)==null?void 0:l.curvature)??0,scanlines:((c=t.look)==null?void 0:c.scanlines)??!0,glow:this.glow,magnify:((h=t.look)==null?void 0:h.magnify)??!1},n.resize(t.content.width,t.content.height,nc(t.content.width,t.content.height)),(f=(u=t.content).attach)==null||f.call(u,()=>this.invalidate())}get grip(){return this._grip}get title(){return this._title}setTitle(e){e!==this._title&&(this._title=e,this.invalidateBar())}placeGrip(){if(!this.grip)return;const e=this.stage.pxPerUnit;this.grip.position.set((this.content.width-gi)/2/e,-(this.content.height-gi)/2/e,.003),this.grip.visible=!this._minimized}setHoverGrip(e){this.grip&&(this.grip.material.opacity=e?1:.55,this.stage.invalidate())}resize(e,t){if(!this.resizable||(e=Math.round(Math.min(this.maxSize.w,Math.max(this.minSize.w,e))),t=Math.round(Math.min(this.maxSize.h,Math.max(this.minSize.h,t))),e===this.content.width&&t===this.content.height))return!1;this.content.resize(e,t),this.content.surface.resize(e,t,nc(e,t));const n=this.stage.pxPerUnit,s=wt/n;return this.body.geometry.dispose(),this.body.geometry=new Ut(e/n,t/n),this.bar.geometry.dispose(),this.bar.geometry=new Ut(e/n,s),this.bar.position.y=t/n/2+s/2,this.placeGrip(),this.layoutFrame(),this.dirty=!0,this.barDirty=!0,this.stage.invalidate(),!0}get minimized(){return this._minimized}get maximized(){return this._maximized}buildFrame(e){this.frameColor=e;const t=new mi,n=new Ut(1,1);for(let s=0;s<4;s++){const r=new Ct(n,new Jn({color:e??"#2f6b4c",toneMapped:!1,depthWrite:!1}));r.raycast=()=>{},r.position.z=.002,t.add(r)}this.frame=t,this.group.add(t),this.layoutFrame()}layoutFrame(){if(!this.frame)return;const e=this.stage.pxPerUnit,t=this.content.width/e,n=this.content.height/e,s=wt/e,r=vy/e,a=n/2+s,o=this._minimized?n/2:-n/2,l=(a+o)/2,c=a-o,[h,u,f,d]=this.frame.children;h.scale.set(t,r,1),h.position.set(0,a-r/2,.002),u.scale.set(t,r,1),u.position.set(0,o+r/2,.002),f.scale.set(r,c-2*r,1),f.position.set(-t/2+r/2,l,.002),d.scale.set(r,c-2*r,1),d.position.set(t/2-r/2,l,.002)}paintFrame(e){if(!this.frame||this.frameColor)return;const t=this.stage.barColors;for(const n of this.frame.children)n.material.color.set(e?t.lineFocused:t.line)}setMinimized(e){this._minimized!==e&&(this._minimized=e,this.body.visible=!e,this.grip&&(this.grip.visible=!e),this.layoutFrame(),this.invalidateBar(),e||this.invalidate())}setMaximized(e){this._maximized!==e&&(this._maximized=e,this.invalidateBar())}setHoverControl(e,t=null){this.hoverControl===e&&this.hoverAction===t||(this.hoverControl=e,this.hoverAction=t,this.invalidateBar())}get actions(){return this._actions.map(e=>({...e}))}setActions(e){e.length===this._actions.length&&e.every((n,s)=>n.id===this._actions[s].id&&n.label===this._actions[s].label&&!!n.active==!!this._actions[s].active)||(this._actions=e.map(n=>({...n})),this.invalidateBar())}controlsLeft(){return this.controls.length?this.content.width-ur-this.controls.length*(lr+hr)+hr:this.content.width-ur}actionRects(){if(!this._actions.length)return[];const e=this.barCanvas.getContext("2d");e.font=ec;const t=this._actions.map(r=>Math.ceil(e.measureText(r.label).width)+14),n=t.reduce((r,a)=>r+a,0)+(t.length-1)*tc;let s=this.controlsLeft()-10-n;return this._actions.map((r,a)=>{const o={id:r.id,x:s,y:(wt-cr)/2-1,w:t[a],h:cr};return s+=t[a]+tc,o})}controlRect(e){const t=this.controls.indexOf(e);if(t<0)return null;const n=this.controls.length;return{x:this.content.width-ur-(n-t)*lr-(n-1-t)*hr,y:(wt-cr)/2-1,w:lr,h:cr}}controlAt(e,t){for(const n of this.controls){const s=this.controlRect(n);if(e>=s.x&&e<=s.x+s.w&&t>=s.y&&t<=s.y+s.h)return n}return null}actionAt(e,t){for(const n of this.actionRects())if(e>=n.x&&e<=n.x+n.w&&t>=n.y&&t<=n.y+n.h)return n.id;return null}get visible(){return this.group.visible}setVisible(e){this.group.visible!==e&&(this.group.visible=e,e?this.invalidate():this.stage.invalidate())}invalidate(){this.dirty=!0,this.stage.invalidate()}invalidateBar(){this.barDirty=!0,this.stage.invalidate()}setLook(e){this.content.surface.setLook(e);const t=this._display;e.curvature!==void 0&&(t.curvature=e.curvature),e.scanlines!==void 0&&(t.scanlines=e.scanlines),e.magnify!==void 0&&(t.magnify=e.magnify),this.invalidate()}get display(){return{...this._display}}setDisplay(e){this._display={...this._display,...e};const t=this._display;this.content.surface.setLook({curvature:t.curvature,scanlines:t.scanlines,magnify:t.magnify}),this.glow=t.glow,t.magnify||this.content.surface.setLens(null),this.invalidate()}setPosition(e,t,n){this.group.position.set(e,t,n),this.stage.invalidate()}setRotationY(e){this.group.rotation.y=e,this.stage.invalidate()}paintIfDirty(){if(!this.group.visible)return;const e=this.content.surface;this.dirty&&(e.syncUniforms(),e.paint(this.glow),this.dirty=!1),this.barDirty&&(this.drawBar(),this.barDirty=!1)}drawBar(){const e=Math.min(window.devicePixelRatio||1,2),t=this.content.width,n=wt,s=this.barCanvas;(s.width!==Math.round(t*e)||s.height!==Math.round(n*e))&&(s.width=Math.round(t*e),s.height=Math.round(n*e),this.barTexture.dispose(),this.barTexture=new Ln(s),this.barTexture.colorSpace=St,this.bar.material.map=this.barTexture,this.bar.material.needsUpdate=!0);const r=s.getContext("2d");r.setTransform(e,0,0,e,0,0);const a=this.stage.focusedId===this.id;this.paintFrame(a);const o=this.stage.barColors,l=this.stage.barStyle==="cockpit";r.fillStyle=a?o.bgFocused:o.bg,r.fillRect(0,0,t,n),r.fillStyle=a?o.lineFocused:o.line,r.fillRect(0,n-2,t,2),r.textBaseline="middle",r.font="12px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace";const c=this.actionRects(),h=l?23:10,u=c.length?c[0].x-8-h:this.controls.length?t-10-(ur+this.controls.length*(lr+hr))-(h-10):t-10-h;l?(r.save(),r.fillStyle=o.accent,r.shadowColor=o.accent,r.shadowBlur=4,r.beginPath(),r.arc(12.5,n/2-1,2.5,0,Math.PI*2),r.fill(),r.restore(),r.font="bold 9px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace",r.letterSpacing="1.26px",r.fillStyle=(a?o.titleFocused:o.title)??(a?o.textFocused:o.text),r.fillText(this._title.toUpperCase(),h,n/2-1,Math.max(20,u)),r.letterSpacing="0px"):(r.fillStyle=a?o.textFocused:o.text,r.fillText(this._title,h,n/2-1,Math.max(20,u))),this.drawActions(r,a,c),this.drawControls(r,a),this.barTexture.needsUpdate=!0}drawActions(e,t,n){const s=this.stage.barColors;e.font=ec,e.textAlign="center",e.textBaseline="middle",this._actions.forEach((r,a)=>{const o=n[a];r.active?this.fillAlpha(e,s.accent,.28,o):this.hoverAction===r.id&&this.fillAlpha(e,s.accent,.14,o),e.strokeStyle=r.active?s.accent:t?s.boxFocused:s.box,e.lineWidth=1,e.strokeRect(o.x+.5,o.y+.5,o.w-1,o.h-1),e.fillStyle=r.active?s.accentText:t?s.textFocused:s.text,e.fillText(r.label,o.x+o.w/2,o.y+o.h/2+.5)}),e.textAlign="left"}fillAlpha(e,t,n,s){const r=/^#([0-9a-f]{6})$/i.exec(t);if(r){const a=parseInt(r[1],16);e.fillStyle=`rgba(${a>>16&255},${a>>8&255},${a&255},${n})`,e.fillRect(s.x,s.y,s.w,s.h);return}e.save(),e.globalAlpha=n,e.fillStyle=t,e.fillRect(s.x,s.y,s.w,s.h),e.restore()}drawControls(e,t){const n=this.stage.barColors;for(const s of this.controls){const r=this.controlRect(s);this.hoverControl===s&&this.fillAlpha(e,n.accent,.2,r),e.strokeStyle=t?n.textFocused:n.text,e.lineWidth=1.4;const a=r.x+r.w/2,o=r.y+r.h/2;e.beginPath(),s==="info"?(e.arc(a,o,6,0,Math.PI*2),e.moveTo(a,o-.5),e.lineTo(a,o+3),e.moveTo(a,o-3.2),e.lineTo(a,o-2.6)):s==="close"?(e.moveTo(a-4,o-4),e.lineTo(a+4,o+4),e.moveTo(a+4,o-4),e.lineTo(a-4,o+4)):s==="minimize"?this._minimized?(e.moveTo(a-5,o),e.lineTo(a+5,o),e.moveTo(a,o-5),e.lineTo(a,o+5)):(e.moveTo(a-5,o+3),e.lineTo(a+5,o+3)):this._maximized?(e.rect(a-5,o-2,7,6),e.moveTo(a-2,o-2),e.lineTo(a-2,o-5),e.lineTo(a+5,o-5),e.lineTo(a+5,o+1),e.lineTo(a+2,o+1)):e.rect(a-5,o-4,10,8),e.stroke()}}dispose(){var e,t,n;if(this.body.geometry.dispose(),this.bar.geometry.dispose(),this.bar.material.dispose(),this.frame){this.frame.children[0].geometry.dispose();for(const s of this.frame.children)s.material.dispose()}if(this.barTexture.dispose(),this.grip){this.grip.geometry.dispose();const s=this.grip.material;(e=s.map)==null||e.dispose(),s.dispose()}(n=(t=this.content).dispose)==null||n.call(t)}}class Ry{constructor(e){se(this,"renderer");se(this,"scene",new Kg);se(this,"camera");se(this,"canvas");se(this,"panels",new Map);se(this,"pxPerUnit");se(this,"focusedId",null);se(this,"barColors",{...Jl});se(this,"barStyle","plain");se(this,"controls",null);se(this,"ray",new Qg);se(this,"ndc",new Oe);se(this,"raf",0);se(this,"rendering",!1);se(this,"raiseCounter",0);se(this,"hovered",null);se(this,"pressed",null);se(this,"dragging",null);se(this,"suppressClick",!1);se(this,"menu",null);se(this,"lensPanel",null);se(this,"resizeObserver");se(this,"disposers",[]);se(this,"lastCursor","");se(this,"passThrough");se(this,"swallowClick",!1);se(this,"pressedControl",null);se(this,"resizing",null);se(this,"hoverGrip",null);se(this,"hoverBar",null);se(this,"cancelFly",null);se(this,"expandedState",null);se(this,"touchPointer",!1);se(this,"disposed",!1);this.o=e,this.pxPerUnit=e.pxPerUnit??360,this.passThrough=!!e.passThrough,this.renderer=new $g({antialias:!0,alpha:!!e.transparent}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.setClearColor(e.background??329738,e.transparent?0:1),this.canvas=this.renderer.domElement,this.passThrough||(this.canvas.tabIndex=0),this.canvas.style.cssText="display:block;width:100%;height:100%;outline:none;touch-action:none"+(this.passThrough?";pointer-events:none":""),e.container.appendChild(this.canvas),this.camera=new $t(e.fov??45,1,e.near??.05,e.far??100);const t=e.cameraPosition??[0,.1,3.4];this.camera.position.set(...t),this.camera.lookAt(0,0,0),e.controls&&(this.controls=e.controls(this.camera,this.canvas),this.controls.addEventListener("change",()=>this.invalidate()));const n=this.passThrough?e.inputTarget??document:this.canvas;this.on(n,"pointerdown",s=>this.onPointerDown(s),{capture:!0}),this.on(n,"pointermove",s=>this.onPointerMove(s)),this.passThrough||this.on(this.canvas,"pointerleave",()=>this.setHover(null)),this.on(window,"pointerup",s=>this.onPointerUp(s)),this.on(window,"pointercancel",s=>this.onPointerUp(s)),this.on(n,"click",s=>this.onClick(s),{capture:this.passThrough}),this.on(n,"wheel",s=>this.onWheel(s),{capture:!0,passive:!1}),this.on(this.passThrough?window:this.canvas,"keydown",s=>this.onKey(s)),e.barColors&&(this.barColors={...Jl,...e.barColors}),e.barStyle&&(this.barStyle=e.barStyle),e.displayMenu&&(this.menu=new Ar(this.pxPerUnit,typeof e.displayMenu=="object"?e.displayMenu.colors:{}),this.on(n,"contextmenu",s=>this.onContextMenu(s),{capture:!0})),this.resizeObserver=new ResizeObserver(()=>this.resize()),this.resizeObserver.observe(e.container),this.resize()}on(e,t,n,s){e.addEventListener(t,n,s),this.disposers.push(()=>e.removeEventListener(t,n,s))}setCameraPose(e){var t,n;this.camera.position.set(...e.position),this.camera.lookAt(...e.target),this.camera.updateMatrixWorld(!0),(n=(t=this.controls)==null?void 0:t.target)==null||n.set(...e.target),this.invalidate()}facingPose(e,t={}){const n=this.panels.get(e);if(!n)return null;n.group.updateWorldMatrix(!0,!0);const s=this.pxPerUnit,r=n.content.height/s,a=wt/s,o=n.content.width/s,l=r/2+a,c=n.minimized?r/2:-r/2,h=l-c,u=n.body.localToWorld(new D(0,(l+c)/2,0)),f=new D(0,0,1).applyQuaternion(n.group.getWorldQuaternion(new vn)),d=Math.tan(ao.degToRad(this.camera.fov/2)),g=Math.max(h/2/d,o/2/(d*this.camera.aspect))*(1+(t.margin??.12)),y=u.clone().addScaledVector(f,g);return{position:[y.x,y.y,y.z],target:[u.x,u.y,u.z]}}framePose(e,t={}){const n=(e??[...this.panels.keys()]).map(R=>this.panels.get(R)).filter(R=>!!R);if(!n.length)return null;const s=this.pxPerUnit,r=wt/s,a=new D;for(const R of n)R.group.updateWorldMatrix(!0,!0),a.add(new D(0,0,1).applyQuaternion(R.group.getWorldQuaternion(new vn)));a.normalize(),isFinite(a.x)||a.set(0,0,1);const o=new D().crossVectors(new D(0,1,0),a);o.lengthSq()<1e-6&&o.set(1,0,0),o.normalize();const l=new D().crossVectors(a,o).normalize();let c=1/0,h=-1/0,u=1/0,f=-1/0,d=0,g=0;for(const R of n){const A=R.content.width/s,P=R.content.height/s,S=P/2+r,x=R.minimized?P/2:-P/2;for(const[C,Y]of[[-A/2,x],[A/2,x],[-A/2,S],[A/2,S]]){const L=R.body.localToWorld(new D(C,Y,0)),z=L.dot(o),K=L.dot(l);c=Math.min(c,z),h=Math.max(h,z),u=Math.min(u,K),f=Math.max(f,K),d+=L.dot(a),g++}}const y=1+(t.margin??.08),m=(h-c)*y,p=(f-u)*y,M=Math.tan(ao.degToRad(this.camera.fov/2)),T=Math.max(p/2/M,m/2/(M*this.camera.aspect),t.minDistance??0),v=o.clone().multiplyScalar((c+h)/2).addScaledVector(l,(u+f)/2).addScaledVector(a,d/g),O=v.clone().addScaledVector(a,T);return{position:[O.x,O.y,O.z],target:[v.x,v.y,v.z]}}flyTo(e,t=550){var s;if((s=this.cancelFly)==null||s.call(this),t<=0)return this.setCameraPose(e),Promise.resolve();const n=this.getCameraPose();return new Promise(r=>{const a=performance.now();let o=0;this.cancelFly=()=>{cancelAnimationFrame(o),this.cancelFly=null,r()};const l=c=>{const h=Math.min(1,(c-a)/t),u=h<.5?4*h*h*h:1-Math.pow(-2*h+2,3)/2,f=(d,g)=>[d[0]+(g[0]-d[0])*u,d[1]+(g[1]-d[1])*u,d[2]+(g[2]-d[2])*u];this.setCameraPose({position:f(n.position,e.position),target:f(n.target,e.target)}),h<1?o=requestAnimationFrame(l):(this.cancelFly=null,r())};o=requestAnimationFrame(l)})}getCameraPose(){const e=this.camera.position,t=this.camera.getWorldDirection(new D).add(e);return{position:[e.x,e.y,e.z],target:[t.x,t.y,t.z]}}footprint(e){const t=this.pxPerUnit,n=e.content.width/t,s=e.content.height/t,r=wt/t,a=s/2+r,o=e.minimized?s/2:-s/2;return{x0:e.group.position.x-n/2,x1:e.group.position.x+n/2,y0:e.group.position.y+o,y1:e.group.position.y+a}}freeSpot(e,t={}){const n=this.pxPerUnit,s=(t.gap??24)/n,r=e.w/n,a=(e.h+wt)/n,o=[...this.panels.values()].filter(v=>v.group.visible).map(v=>this.footprint(v)),l=[...this.panels.values()].map(v=>v.group.position.z),c=l.length?l.reduce((v,O)=>v+O,0)/l.length:0,h=(v,O)=>[v+r/2,O-wt/n-e.h/n/2,c];if(!o.length)return{position:[0,0,0]};const u=o.reduce((v,O)=>({x0:Math.min(v.x0,O.x0),x1:Math.max(v.x1,O.x1),y0:Math.min(v.y0,O.y0),y1:Math.max(v.y1,O.y1)}),{x0:1/0,x1:-1/0,y0:1/0,y1:-1/0}),f=t.near?this.panels.get(t.near):void 0,d=f?(()=>{const v=this.footprint(f);return{x:(v.x0+v.x1)/2,y:(v.y0+v.y1)/2}})():{x:(u.x0+u.x1)/2,y:(u.y0+u.y1)/2},g=[],y=["right","below","left","above"],m=v=>y.indexOf(t.prefer??"right")===y.indexOf(v)?0:1+(y.indexOf(v)-y.indexOf(t.prefer??"right")+4)%4*.01;for(const v of[...o,u]){const O=[v.x0,(v.x0+v.x1)/2-r/2,v.x1-r],R=[v.y1,(v.y0+v.y1)/2+a/2,v.y0+a];for(const A of R)g.push({x0:v.x1+s,y1:A,rank:m("right")}),g.push({x0:v.x0-s-r,y1:A,rank:m("left")});for(const A of O)g.push({x0:A,y1:v.y0-s,rank:m("below")}),g.push({x0:A,y1:v.y1+s+a,rank:m("above")})}const p=v=>o.every(O=>v.x0+r+s*.999<=O.x0||v.x0>=O.x1+s*.999||v.y1-a-s*.999>=O.y1||v.y1<=O.y0-s*.999);let M=null,T=1/0;for(const v of g){if(!p(v))continue;const O=Math.hypot(v.x0+r/2-d.x,v.y1-a/2-d.y)+v.rank*.01;O<T-1e-9&&(T=O,M=v)}return{position:h(M.x0,M.y1)}}get expandedId(){var e;return((e=this.expandedState)==null?void 0:e.id)??null}get expansion(){return this.expandedState?{id:this.expandedState.id,pose:{position:[...this.expandedState.pose.position],target:[...this.expandedState.pose.target]}}:null}restoreExpansion(e,t){const n=this.panels.get(e);n&&(this.expandedState={id:e,pose:t},n.setMaximized(!0),this.invalidate())}expand(e,t={}){var r;const n=this.panels.get(e);if(!n)return Promise.resolve();this.expandedState?(this.expandedState.id!==e&&((r=this.panels.get(this.expandedState.id))==null||r.setMaximized(!1)),this.expandedState.id=e):this.expandedState={id:e,pose:this.getCameraPose()},n.minimized&&this.setPanelMinimized(e,!1),n.setMaximized(!0);const s=this.facingPose(e,{margin:t.margin??.03});return s?this.flyTo(s,t.ms??650):Promise.resolve()}unexpand(e,t={}){var s;const n=this.expandedState;return!n||e!==void 0&&n.id!==e?Promise.resolve():((s=this.panels.get(n.id))==null||s.setMaximized(!1),this.expandedState=null,this.flyTo(n.pose,t.ms??650))}toggleExpand(e,t={}){var n;return((n=this.expandedState)==null?void 0:n.id)===e?this.unexpand(e,t):this.expand(e,t)}addPopup(e,t={}){const n=this.freeSpot({w:e.content.width,h:e.content.height},{near:t.near,gap:t.gap,prefer:t.prefer}),s=this.addPanel({...e,position:n.position,rotationY:0,controls:e.controls??["minimize","maximize","close"]});return this.setFocus(e.id),t.zoom!==!1&&this.expand(e.id,{margin:t.margin,ms:t.ms}),s}closePanel(e,t={}){const n=this.unexpand(e,t);return this.removePanel(e),n}addPanel(e){var n,s;if(this.panels.has(e.id))throw new Error(`CathodeStage3D: duplicate panel id "${e.id}"`);const t=new Ay(this,e);return t.content.surface.setAnisotropy(this.renderer.capabilities.getMaxAnisotropy()),(s=(n=t.content).attachMenu)==null||s.call(n,(r,a)=>this.openDisplayMenu(e.id,r,a)),this.panels.set(e.id,t),this.scene.add(t.group),this.raise(t),this.invalidate(),t}removePanel(e){var n,s;const t=this.panels.get(e);t&&(((n=this.expandedState)==null?void 0:n.id)===e&&(this.expandedState=null),this.focusedId===e&&this.setFocus(null),this.hovered===t&&(this.hovered=null),this.pressed===t&&(this.pressed=null),this.lensPanel===t&&(this.lensPanel=null),((s=this.menu)==null?void 0:s.panel)===t&&this.menu.close(),this.scene.remove(t.group),t.dispose(),this.panels.delete(e),this.invalidate())}setPanelVisible(e,t){var s;const n=this.panels.get(e);n&&(n.setVisible(t),t||(this.focusedId===e&&this.setFocus(null),this.hovered===n&&(this.hovered=null),this.pressed===n&&(this.pressed=null),((s=this.dragging)==null?void 0:s.panel)===n&&(this.dragging=null)),this.invalidate())}setPanelMinimized(e,t){const n=this.panels.get(e);n&&(n.setMinimized(t),t&&(this.hovered===n&&(this.hovered=null),this.pressed===n&&(this.pressed=null)),this.invalidate())}setFocus(e){var s,r;if(this.focusedId===e){e&&this.raise(this.panels.get(e));return}const t=this.focusedId&&this.panels.get(this.focusedId);this.focusedId=e,t&&t.invalidateBar();const n=e?this.panels.get(e):null;n&&(this.raise(n),n.invalidateBar()),(r=(s=this.o).onFocus)==null||r.call(s,e),this.invalidate()}raise(e){e.body.renderOrder=e.bar.renderOrder=++this.raiseCounter,e.grip&&(e.grip.renderOrder=e.body.renderOrder+.5)}getLayout(){const e={};for(const[t,n]of this.panels)e[t]={x:n.group.position.x,y:n.group.position.y,z:n.group.position.z,rotY:n.group.rotation.y,visible:n.visible,minimized:n.minimized,...n.resizable?{size:{w:n.content.width,h:n.content.height}}:{}};return e}applyLayout(e){for(const[t,n]of Object.entries(e)){const s=this.panels.get(t);s&&(s.group.position.set(n.x??s.group.position.x,n.y??s.group.position.y,n.z??s.group.position.z),n.rotY!==void 0&&(s.group.rotation.y=n.rotY),n.visible!==void 0&&this.setPanelVisible(t,n.visible),n.minimized!==void 0&&this.setPanelMinimized(t,n.minimized),n.size&&s.resize(n.size.w,n.size.h))}this.invalidate()}invalidate(){this.disposed||this.raf||this.rendering||(this.raf=requestAnimationFrame(()=>{this.raf=0,this.frame()}))}frame(){var e;if(!this.disposed){this.rendering=!0;for(const t of this.panels.values())t.paintIfDirty();(e=this.controls)==null||e.update(),this.renderer.render(this.scene,this.camera),this.rendering=!1}}resize(){const e=this.o.container.clientWidth,t=this.o.container.clientHeight;!e||!t||(this.renderer.setSize(e,t,!1),this.camera.aspect=e/t,this.camera.updateProjectionMatrix(),this.invalidate())}setRay(e,t){const n=this.canvas.getBoundingClientRect();this.ndc.set((e-n.left)/n.width*2-1,-((t-n.top)/n.height)*2+1),this.ray.setFromCamera(this.ndc,this.camera)}contentAt(e,t,n){this.setRay(t,n);const s=this.ray.intersectObject(e.body)[0];return s!=null&&s.uv?e.content.surface.contentPoint(s.uv.x,s.uv.y):null}hitScaleAt(e,t,n){const s=this.contentAt(e,t-4,n),r=this.contentAt(e,t+4,n);return!s||!r?1:Math.max(1,Math.abs(r.x-s.x)/8)}edgeAt(e,t,n,s){if(!e.resizable||e.minimized)return null;const r=this.touchPointer,a=r?xy:by,o=r?Sy:wy,l=e.content.width,c=e.content.height,h=-wt,u=n<o,f=n>l-o,d=s<h+o,g=s>c-o,y=n<a,m=n>l-a,p=s<h+a,M=s>c-a;return d&&u?"nw":d&&f?"ne":g&&u?"sw":g&&f?"se":p?"n":M?"s":y?"w":m?"e":null}pick(e,t){this.setRay(e,t);const n=[];for(const g of this.panels.values())g.visible&&(g.minimized||n.push(g.body),n.push(g.bar));const s=this.ray.intersectObjects(n,!1);if(!s.length)return null;const r=s[0].distance;let a=s[0];for(const g of s)g.distance-r<.001&&g.object.renderOrder>a.object.renderOrder&&(a=g);const o=a.object.userData.panel,l=a.object===o.bar?"bar":"body",c=l==="body"&&a.uv?o.content.surface.contentPoint(a.uv.x,a.uv.y):null,h=l==="bar"&&a.uv?o.controlAt(a.uv.x*o.content.width,(1-a.uv.y)*wt):null,u=l==="bar"&&a.uv&&!h?o.actionAt(a.uv.x*o.content.width,(1-a.uv.y)*wt):null,f=l==="body"&&o.resizable&&!o.minimized&&!!a.uv&&a.uv.x*o.content.width>o.content.width-gi&&(1-a.uv.y)*o.content.height>o.content.height-gi,d=a.uv?this.edgeAt(o,l,a.uv.x*o.content.width,l==="bar"?(1-a.uv.y)*wt-wt:(1-a.uv.y)*o.content.height):null;return{panel:o,part:l,content:c,control:d?null:h,action:d?null:u,handle:f,edge:d,uv:a.uv?{x:a.uv.x,y:a.uv.y}:null}}clientPointForContent(e,t,n){const s=this.panels.get(e);if(!s)return null;const r=s.content.surface,a=s.content.width,o=s.content.height;let l=t/a,c=1-n/o;const h=(g,y)=>r.contentPoint(g,y);for(let g=0;g<12;g++){const y=h(l,c);if(!y){l=.5+(l-.5)*.8,c=.5+(c-.5)*.8;continue}const m=y.x-t,p=y.y-n;if(Math.hypot(m,p)<.05)break;const M=1e-4,T=h(l+M,c),v=h(l,c+M);if(!T||!v)break;const O=(T.x-y.x)/M,R=(v.x-y.x)/M,A=(T.y-y.y)/M,P=(v.y-y.y)/M,S=O*P-R*A;if(Math.abs(S)<1e-9)break;l-=(P*m-R*p)/S,c-=(-A*m+O*p)/S}const u=h(l,c);if(!u||Math.hypot(u.x-t,u.y-n)>1.5)return null;s.group.updateWorldMatrix(!0,!0);const f=s.body.localToWorld(new D((l-.5)*(a/this.pxPerUnit),(c-.5)*(o/this.pxPerUnit),0));f.project(this.camera);const d=this.canvas.getBoundingClientRect();return{x:d.left+(f.x+1)/2*d.width,y:d.top+(1-f.y)/2*d.height}}clientPointForHandle(e){const t=this.panels.get(e);if(!t||!t.resizable)return null;t.group.updateWorldMatrix(!0,!0);const n=this.pxPerUnit,s=t.body.localToWorld(new D((t.content.width/2-gi/2)/n,-(t.content.height/2-gi/2)/n,0)).project(this.camera),r=this.canvas.getBoundingClientRect();return{x:r.left+(s.x+1)/2*r.width,y:r.top+(1-s.y)/2*r.height}}clientPointForAction(e,t){const n=this.panels.get(e),s=n==null?void 0:n.actionRects().find(l=>l.id===t);if(!n||!s)return null;n.group.updateWorldMatrix(!0,!0);const r=this.pxPerUnit,a=n.bar.localToWorld(new D((s.x+s.w/2-n.content.width/2)/r,-(s.y+s.h/2-wt/2)/r,0)).project(this.camera),o=this.canvas.getBoundingClientRect();return{x:o.left+(a.x+1)/2*o.width,y:o.top+(1-a.y)/2*o.height}}clientPointForControl(e,t){const n=this.panels.get(e),s=n==null?void 0:n.controlRect(t);if(!n||!s)return null;n.group.updateWorldMatrix(!0,!0);const r=this.pxPerUnit,a=new D((s.x+s.w/2-n.content.width/2)/r,0,0);a.y=(wt/2-(s.y+s.h/2))/r;const o=n.bar.localToWorld(a).project(this.camera),l=this.canvas.getBoundingClientRect();return{x:l.left+(o.x+1)/2*l.width,y:l.top+(1-o.y)/2*l.height}}clientPointForBar(e){const t=this.panels.get(e);if(!t)return null;t.group.updateWorldMatrix(!0,!0);const n=t.bar.getWorldPosition(new D).project(this.camera),s=this.canvas.getBoundingClientRect();return{x:s.left+(n.x+1)/2*s.width,y:s.top+(1-n.y)/2*s.height}}send(e,t,n,s={}){var o,l;const r=this.contentAt(e,n.clientX,n.clientY),a={kind:t,x:r?r.x:-1,y:r?r.y:-1,hitScale:r?this.hitScaleAt(e,n.clientX,n.clientY):1,clientX:n.clientX,clientY:n.clientY,deltaX:s.deltaX??0,deltaY:s.deltaY??0,detail:t==="click"?n.detail??0:0,shiftKey:!!n.shiftKey};return((l=(o=e.content).pointer)==null?void 0:l.call(o,a))??null}setCursor(e){e!==this.lastCursor&&(this.lastCursor=e,this.o.onCursor?this.o.onCursor(e):this.canvas.style.cursor=e)}setHover(e,t){this.hovered&&this.hovered!==e&&this.send(this.hovered,"leave",t??{clientX:-1,clientY:-1}),this.hovered=e,e||(this.setCursor(""),this.setLens(null))}accepts(e){return!this.passThrough||!this.o.shouldHandle||this.o.shouldHandle(e.target)}onPointerDown(e){var n;if(e.button!==0||!this.accepts(e))return;if(this.touchPointer=e.pointerType==="touch",(n=this.menu)!=null&&n.isOpen){const s=this.pickMenu(e.clientX,e.clientY);if(s){e.preventDefault(),e.stopPropagation(),this.suppressClick=!0,this.menuAct(s);return}this.menu.close(),this.invalidate()}this.passThrough||this.canvas.focus({preventScroll:!0});const t=this.pick(e.clientX,e.clientY);if(!t){this.passThrough&&this.setFocus(null);return}this.passThrough&&(e.stopPropagation(),this.swallowClick=!0),this.controls&&(this.controls.enabled=!1),this.setFocus(t.panel.id),this.suppressClick=!1,t.edge?(this.startResize(t.panel,t.edge),this.setCursor(Ql[t.edge])):t.part==="bar"&&(t.control||t.action)?(this.pressedControl={panel:t.panel,control:t.control,action:t.action},this.setCursor("pointer")):t.part==="bar"?t.panel.movable&&(this.startDrag(t.panel),this.setCursor("grabbing")):(this.pressed=t.panel,this.send(t.panel,"down",e))}onPointerMove(e){var s;if(this.resizing){this.resizeTo(e);return}if(this.dragging){this.dragTo(e);return}if(this.pressed){this.send(this.pressed,"drag",e);return}if(this.pressedControl)return;if(!this.accepts(e)){this.setHover(null,e),this.setHoverBar(null,null),this.setHoverGrip(null);return}if((s=this.menu)!=null&&s.isOpen){const r=this.pickMenu(e.clientX,e.clientY);if(this.menu.setHover(r),r){this.setHover(null,e),this.setHoverBar(null,null),this.setHoverGrip(null),this.setLens(null),this.setCursor("pointer");return}}this.touchPointer=e.pointerType==="touch";const t=this.pick(e.clientX,e.clientY);if(this.setLens(t&&t.part==="body"&&!t.edge?t:null),this.setHoverGrip(t!=null&&t.handle?t.panel:null),this.setHover(t&&t.part==="body"&&!t.edge?t.panel:null,e),this.setHoverBar(t&&t.part==="bar"?t.panel:null,(t==null?void 0:t.control)??null,(t==null?void 0:t.action)??null),!t){this.setCursor("");return}if(t.edge){this.setCursor(Ql[t.edge]);return}if(t.part==="bar"){this.setCursor(t.control||t.action?"pointer":"grab");return}const n=this.send(t.panel,"move",e);n&&this.setCursor(n)}setHoverBar(e,t,n=null){this.hoverBar&&this.hoverBar!==e&&this.hoverBar.setHoverControl(null,null),this.hoverBar=e,e==null||e.setHoverControl(t,n)}setHoverGrip(e){this.hoverGrip&&this.hoverGrip!==e&&this.hoverGrip.setHoverGrip(!1),this.hoverGrip=e,e==null||e.setHoverGrip(!0)}onPointerUp(e){var t,n,s,r;if(this.pressedControl=null,this.resizing){const a=this.resizing;if(this.resizing=null,a.moved){this.suppressClick=!0;const o=a.panel.group.position;(n=(t=this.o).onPanelResized)==null||n.call(t,a.panel.id,{w:a.panel.content.width,h:a.panel.content.height},{x:o.x,y:o.y,z:o.z})}this.setCursor("")}if(this.dragging){this.dragging.moved&&(this.suppressClick=!0);const a=this.dragging.panel;this.dragging=null,this.setCursor(""),(r=(s=this.o).onPanelMoved)==null||r.call(s,a.id,{x:a.group.position.x,y:a.group.position.y,z:a.group.position.z})}this.pressed&&(this.send(this.pressed,"up",e),this.pressed=null),this.controls&&(this.controls.enabled=!0)}onClick(e){var n,s,r,a,o,l;if(!this.accepts(e))return;if(this.passThrough&&this.swallowClick&&(this.swallowClick=!1,e.stopPropagation()),this.suppressClick){this.suppressClick=!1;return}const t=this.pick(e.clientX,e.clientY);t&&this.passThrough&&e.stopPropagation(),t&&t.part==="body"&&this.send(t.panel,"click",e),t&&t.part==="bar"&&(t.control?(s=(n=this.o).onPanelControl)==null||s.call(n,t.panel.id,t.control):t.action?(a=(r=this.o).onPanelAction)==null||a.call(r,t.panel.id,t.action):e.detail>=2&&((l=(o=this.o).onPanelActivate)==null||l.call(o,t.panel.id)))}onWheel(e){if(!this.accepts(e))return;const t=this.pick(e.clientX,e.clientY);!t||t.part!=="body"||(e.preventDefault(),e.stopImmediatePropagation(),this.send(t.panel,"wheel",e,{deltaX:e.deltaX,deltaY:e.deltaY}))}onKey(e){if(this.passThrough){const n=e.target;if(n&&(n.isContentEditable||/^(INPUT|TEXTAREA|SELECT)$/.test(n.tagName)))return}if(this.menu){if(e.key==="Escape"&&this.menu.isOpen){this.menu.close(),this.invalidate();return}if(e.metaKey&&e.shiftKey&&/^[=+\-_]$/.test(e.key)){const n=this.menu.panel??this.hovered;if(n){e.preventDefault(),this.stepBend(n,e.key==="="||e.key==="+"?Fi:-Fi);return}}}const t=this.focusedId?this.panels.get(this.focusedId):null;t!=null&&t.content.key&&(t.content.key(e),t.invalidate())}onContextMenu(e){if(!this.menu)return;if(!this.accepts(e)){this.menu.close(),this.invalidate();return}if(this.dragging||this.resizing)return;const t=this.pick(e.clientX,e.clientY);if(!t){this.openSceneMenu(e);return}e.preventDefault(),e.stopPropagation(),this.setFocus(t.panel.id);const n=t.panel.content.width,s=t.panel.content.height,r=t.part==="body"&&t.uv||t.uv?t.uv.x*n:0,a=t.part==="body"&&t.uv?(1-t.uv.y)*s:0;this.menu.open(t.panel,r,a,t.panel.display),this.invalidate()}openDisplayMenu(e,t=8,n=8){const s=this.panels.get(e);!this.menu||!s||(this.menu.open(s,t,n,s.display),this.invalidate())}setMenuColors(e){var t;(t=this.menu)==null||t.setColors(e),this.invalidate()}setBarColors(e){this.barColors={...this.barColors,...e};for(const t of this.panels.values())t.invalidateBar();this.invalidate()}setBarStyle(e){if(this.barStyle!==e){this.barStyle=e;for(const t of this.panels.values())t.invalidateBar();this.invalidate()}}closeDisplayMenu(){var e;(e=this.menu)!=null&&e.isOpen&&(this.menu.close(),this.invalidate())}get displayMenuPanel(){var e;return((e=this.menu)==null?void 0:e.panel)??null}pickMenu(e,t){var s;if(!((s=this.menu)!=null&&s.isOpen))return null;this.setRay(e,t);const n=this.ray.intersectObject(this.menu.mesh,!1)[0];return n!=null&&n.uv?this.menu.rowAtUV(n.uv.x,n.uv.y):null}clientPointForMenuRow(e){var a;if(!((a=this.menu)!=null&&a.isOpen))return null;const{x:t,y:n}=this.menu.rowCentre(e);this.menu.mesh.updateWorldMatrix(!0,!1);const s=this.menu.mesh.localToWorld(new D((t-Ar.width/2)/this.pxPerUnit,(this.menu.height/2-n)/this.pxPerUnit,0)).project(this.camera),r=this.canvas.getBoundingClientRect();return{x:r.left+(s.x+1)/2*r.width,y:r.top+(1-s.y)/2*r.height}}openSceneMenu(e){const t=this.menu;if(typeof this.o.displayMenu=="object"&&this.o.displayMenu.scene===!1){t.isOpen&&(t.close(),this.invalidate());return}const n=[...this.panels.values()].filter(a=>a.visible);if(!n.length){t.isOpen&&(t.close(),this.invalidate());return}this.setRay(e.clientX,e.clientY);const s=n.reduce((a,o)=>a+o.group.position.z,0)/n.length,r=new D;if(!this.ray.ray.intersectPlane(new sn(new D(0,0,1),-s),r)){t.isOpen&&(t.close(),this.invalidate());return}e.preventDefault(),e.stopPropagation(),this.setFocus(null),t.openAll(this.scene,r,this.allDisplay(),()=>this.invalidate()),this.invalidate()}allDisplay(){const e=[...this.panels.values()].filter(t=>t.visible);return{scanlines:e.every(t=>t.display.scanlines),glow:e.every(t=>t.display.glow),magnify:e.every(t=>t.display.magnify),curvature:Math.round(e.reduce((t,n)=>t+n.display.curvature,0)/Math.max(1,e.length))}}menuAct(e){var r,a,o,l;if(e==="cols-all"||e.startsWith("col:")){const c=(a=(r=this.menu)==null?void 0:r.panel)==null?void 0:a.content.columns;if(!c)return;e==="cols-all"?c.restoreAll():c.restore(e.slice(4)),this.menu.refreshColumns(),this.invalidate();return}if((o=this.menu)!=null&&o.all){const c=[...this.panels.values()].filter(u=>u.visible),h=this.allDisplay();for(const u of c)if(e==="curve-"||e==="curve+")this.stepBend(u,e==="curve+"?Fi:-Fi);else{const f=e;this.applyDisplay(u,{[f]:!h[f]})}this.menu.update(this.allDisplay());return}const t=(l=this.menu)==null?void 0:l.panel;if(!t)return;const n=t.display;if(e==="curve-"||e==="curve+"){this.stepBend(t,e==="curve+"?Fi:-Fi);return}const s=e;this.applyDisplay(t,{[s]:!n[s]})}stepBend(e,t){this.applyDisplay(e,{curvature:Math.max(yy,Math.min(_y,e.display.curvature+t))})}applyDisplay(e,t){var n,s,r;e.setDisplay(t),((n=this.menu)==null?void 0:n.panel)===e&&this.menu.update(e.display),(r=(s=this.o).onPanelDisplay)==null||r.call(s,e.id,e.display),this.invalidate()}setLens(e){const t=e&&e.uv&&e.panel.display.magnify?e.panel:null;this.lensPanel&&this.lensPanel!==t&&(this.lensPanel.content.surface.setLens(null),this.lensPanel.invalidate()),this.lensPanel=t,t&&e.uv&&(t.content.surface.setLens({x:e.uv.x,y:e.uv.y}),t.invalidate())}startResize(e,t){var d;(d=this.menu)==null||d.close(),e.group.updateWorldMatrix(!0,!0);const n=e.group.getWorldQuaternion(new vn),s=new D(1,0,0).applyQuaternion(n),r=new D(0,1,0).applyQuaternion(n),a=new D(0,0,1).applyQuaternion(n),o=this.pxPerUnit,l=e.body.localToWorld(new D(-e.content.width/o/2,e.content.height/o/2,0)),c=new sn().setFromNormalAndCoplanarPoint(a,l),h=new D;let u=0,f=0;if(this.ray.ray.intersectPlane(c,h)){const g=h.sub(l);u=g.dot(s)*o,f=-g.dot(r)*o}this.resizing={panel:e,edge:t,tl:l,right:s,up:r,plane:c,w0:e.content.width,h0:e.content.height,u0:u,v0:f,moved:!1}}resizeTo(e){const t=this.resizing;this.setRay(e.clientX,e.clientY);const n=new D;if(!this.ray.ray.intersectPlane(t.plane,n))return;const s=this.pxPerUnit,r=n.sub(t.tl),a=r.dot(t.right)*s-t.u0,o=-r.dot(t.up)*s-t.v0,l=t.panel,c=v=>Math.round(Math.min(l.maxSize.w,Math.max(l.minSize.w,v))),h=v=>Math.round(Math.min(l.maxSize.h,Math.max(l.minSize.h,v))),u=t.edge.includes("w"),f=t.edge.includes("e"),d=t.edge.includes("n"),g=t.edge.includes("s"),y=u?c(t.w0-a):f?c(t.w0+a):t.w0,m=d?h(t.h0-o):g?h(t.h0+o):t.h0;if(y===l.content.width&&m===l.content.height)return;const p=u?t.w0-y:0,M=d?t.h0-m:0,T=t.tl.clone().addScaledVector(t.right,p/s).addScaledVector(t.up,-M/s);l.group.position.copy(T).addScaledVector(t.right,y/s/2).addScaledVector(t.up,-m/s/2),l.resize(y,m),t.moved=!0}startDrag(e){var a;(a=this.menu)==null||a.close(),e.group.updateWorldMatrix(!0,!0);const t=new D(0,0,1).applyQuaternion(e.group.quaternion),n=new sn().setFromNormalAndCoplanarPoint(t,e.group.position),s=new D,r=new D;this.ray.ray.intersectPlane(n,s)&&r.copy(e.group.position).sub(s),this.dragging={panel:e,plane:n,offset:r,moved:!1}}dragTo(e){const t=this.dragging;this.setRay(e.clientX,e.clientY);const n=new D;this.ray.ray.intersectPlane(t.plane,n)&&(t.panel.group.position.copy(n.add(t.offset)),t.moved=!0,this.invalidate())}dispose(){var e,t,n;this.disposed=!0,(e=this.cancelFly)==null||e.call(this),cancelAnimationFrame(this.raf),this.resizeObserver.disconnect();for(const s of this.disposers)s();for(const s of[...this.panels.values()])this.removePanel(s.id);(t=this.menu)==null||t.dispose(),(n=this.controls)==null||n.dispose();try{this.renderer.forceContextLoss()}catch{}this.renderer.dispose(),this.canvas.remove()}}const zi=1600,Cy=24,Py=14,ic=3,ma=-60,Zc=-1.7,ky=2.6,Jc=459791;function Dy(i,e={}){const t=!!e.reduceMotion,n=new mi;n.name="tilewise-backdrop",i.add(n),i.fog=new wo(Jc,8,55);const s=new Float32Array(zi*3),r=new Float32Array(zi*3),a=new Float32Array(zi*6),o=[new ze("#ffffff"),new ze("#ff9ee6"),new ze("#ffd7a0"),new ze("#9fe8ff")],l=(R,A)=>{s[R*3]=(Math.random()*2-1)*Cy,s[R*3+1]=(Math.random()*2-1)*Py,s[R*3+2]=A?ma+Math.random()*(ic-ma):ma};for(let R=0;R<zi;R++){l(R,!0);const A=o[Math.floor(Math.random()*o.length)],P=.45+Math.random()*.55;r[R*3]=A.r*P,r[R*3+1]=A.g*P,r[R*3+2]=A.b*P}const c=new Zt;c.setAttribute("position",new Wt(s,3)),c.setAttribute("color",new Wt(r,3));const h=(()=>{const R=document.createElement("canvas");R.width=R.height=64;const A=R.getContext("2d"),P=A.createRadialGradient(32,32,0,32,32,32);return P.addColorStop(0,"rgba(255,255,255,1)"),P.addColorStop(.3,"rgba(255,255,255,0.9)"),P.addColorStop(.6,"rgba(255,255,255,0.25)"),P.addColorStop(1,"rgba(255,255,255,0)"),A.fillStyle=P,A.fillRect(0,0,64,64),new Ln(R)})(),u=new Jg(c,new Yc({size:.16,map:h,vertexColors:!0,transparent:!0,depthWrite:!1,blending:xs,sizeAttenuation:!0,fog:!1}));u.frustumCulled=!1,n.add(u);const f=new Zt;f.setAttribute("position",new Wt(a,3));const d=new qc(f,new So({color:16762096,transparent:!0,opacity:0,depthWrite:!1,blending:xs,fog:!1}));d.frustumCulled=!1,d.visible=!1,n.add(d);const g=(R,A,P,S)=>{const x=new ey(120,120,P,S),C=x.material;return C.transparent=!0,C.opacity=A,C.depthWrite=!1,x.position.set(0,R,-40),n.add(x),x},y=g(Zc,.7,16735435,14036639),m=g(ky,.3,10124287,5980112);let p=0,M=0,T=0,v=0;const O=t?.12:1.1;return{update(R){T+=(v-T)*(1-Math.exp(-R*3)),M*=Math.exp(-R*2.5);const P=(O+M*7+T*38)*R;for(let x=0;x<zi;x++)s[x*3+2]+=P,s[x*3+2]>ic&&l(x,!1);c.attributes.position.needsUpdate=!0;const S=T>.03;if(d.visible=S,S){const x=.1+T*3.2;for(let C=0;C<zi;C++){const Y=s[C*3],L=s[C*3+1],z=s[C*3+2];a[C*6]=Y,a[C*6+1]=L,a[C*6+2]=z,a[C*6+3]=Y,a[C*6+4]=L,a[C*6+5]=z-x}f.attributes.position.needsUpdate=!0,d.material.opacity=Math.min(.9,T)}p=(p+P)%1,y.position.z=-40+p,m.position.z=-40+p},pulse(R=1){t||(M=Math.min(3,M+R))},warp(R){v=R&&!t?1:0},get warping(){return v>0},dispose(){i.remove(n),c.dispose(),f.dispose(),h.dispose(),i.fog=null}}}function sc(i){return i/45*.55}const Ly=500,Qc=Ly/2,ho=1.6,Uy=`
  uniform vec2  uMouseUV;    // mouse position in UV space; (-999,-999) = lens off
  uniform float uLensR;      // lens radius in aspect-corrected units (0 = disabled)
  uniform float uLensZoom;   // lens magnification factor (~1.6)
  uniform vec3  uLensTint;   // ring tint (phosphor accent)
  uniform float uAspect;     // canvas W / H — needed to draw a circular lens
`,Iy=`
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
`,Ny=`
    // Lens ring — visually masks the magnification seam at the rim.
    if (uLensR > 0.0) {
      vec2  rd       = (vUv - uMouseUV) * vec2(uAspect, 1.0);
      float ringDist = abs(length(rd) - uLensR);
      float ring     = 1.0 - smoothstep(0.002, 0.012, ringDist);
      color.rgb     += uLensTint * ring * 0.32;
    }
`;function Fy(){return{uMouseUV:{value:new Oe(-999,-999)},uLensR:{value:0},uLensZoom:{value:ho},uLensTint:{value:new ze(7268263)},uAspect:{value:1}}}const _s={x:-999,y:-999};function Oy(i,e,t,n,s){const r=e&&t.x!==-999;i.uniforms.uMouseUV.value.set(t.x,t.y),i.uniforms.uLensR.value=r&&s>0?Qc/s:0,i.uniforms.uAspect.value=s>0?n/s:1}const zy=`
  varying vec2 vUv;
  void main() {
    vUv         = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`,By=`
  varying vec2 vUv;
  void main() {
    vUv         = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,Hy=`
  uniform sampler2D uTex;
  uniform float     uStrength;
  uniform float     uScanlines;
  uniform float     uVignette;
  ${Uy}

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

  ${Iy}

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
    ${Ny}
    gl_FragColor = color;
  }
`;function Gy(i,e,t){const n=i-.5,s=e-.5,r=Math.abs(t),a=(n*n+s*s)*r,o=(1+a)*a*Math.sign(t);let l=n+n*o,c=s+s*o;if(t<0){const h=.5*r,u=.5*(1+h)*h;l/=1-2*u,c/=1-2*u}return{x:.5+l,y:.5+c}}function Vy(i,e,t,n,s,r){if(!n||t.x===_s.x||r<=0)return{x:i,y:e};const a=s/r,o=Qc/r,l=(i-t.x)*a,c=e-t.y,h=Math.hypot(l,c);if(h>=o)return{x:i,y:e};const u=h/o,f=Math.min(Math.max((u-.88)/(1-.88),0),1),d=f*f*(3-2*f),g=ho+(1-ho)*d;return{x:t.x+l/g/a,y:t.y+c/g}}class Wy{constructor(e){se(this,"canvas");se(this,"material");se(this,"mode");se(this,"dpr",1);se(this,"logicalW",0);se(this,"logicalH",0);se(this,"screenW",0);se(this,"screenH",0);se(this,"texture");se(this,"painter");se(this,"maxDpr");se(this,"look",{curvature:0,scanlines:!0,vignette:!0,magnify:!1});se(this,"mouse",{x:_s.x,y:_s.y});se(this,"anisotropy",1);this.painter=e.paint,this.mode=e.mode??"screen",this.maxDpr=e.maxDpr??2,this.canvas=document.createElement("canvas"),this.texture=this.makeTexture(),this.material=new Fn({uniforms:{uTex:{value:this.texture},uStrength:{value:0},uScanlines:{value:1},uVignette:{value:1},...Fy()},vertexShader:this.mode==="world"?By:zy,fragmentShader:Hy,transparent:!0,side:this.mode==="world"?yn:Un})}setAnisotropy(e){this.anisotropy=Math.max(1,e),this.texture.anisotropy=this.anisotropy,this.texture.needsUpdate=!0}makeTexture(){const e=new Ln(this.canvas);return e.magFilter=Kt,this.mode==="world"?(e.generateMipmaps=!0,e.minFilter=qn,e.anisotropy=this.anisotropy):e.minFilter=Kt,e}resize(e,t,n=window.devicePixelRatio||1){if(!e||!t)return!1;const s=Math.min(n,this.maxDpr),r=Math.round(e*s),a=Math.round(t*s);return this.canvas.width===r&&this.canvas.height===a&&this.dpr===s?!1:(this.dpr=s,this.logicalW=e,this.logicalH=t,this.canvas.width=r,this.canvas.height=a,this.texture.dispose(),this.texture=this.makeTexture(),this.material.uniforms.uTex.value=this.texture,!0)}setLook(e){this.look={...this.look,...e}}setScreenSize(e,t){this.screenW=e,this.screenH=t}setLens(e){this.mouse.x=e?e.x:_s.x,this.mouse.y=e?e.y:_s.y}syncUniforms(){const e=this.material.uniforms;e.uStrength.value=sc(this.look.curvature),e.uScanlines.value=this.look.scanlines?1:0,e.uVignette.value=this.look.vignette?1:0,Oy(this.material,this.look.magnify,this.mouse,this.screenW||this.logicalW||this.canvas.width,this.screenH||this.logicalH||this.canvas.height)}paint(e){this.canvas.width&&(this.painter(this.canvas,{dpr:this.dpr,glow:e}),this.texture.needsUpdate=!0)}paintOnly(e){this.canvas.width&&this.painter(this.canvas,{dpr:this.dpr,glow:e})}contentPoint(e,t){const n=Vy(e,t,this.mouse,this.look.magnify,this.screenW||this.logicalW,this.screenH||this.logicalH),s=Gy(n.x,n.y,sc(this.look.curvature));return s.x<0||s.x>1||s.y<0||s.y>1?null:{x:s.x*this.logicalW,y:(1-s.y)*this.logicalH}}dispose(){this.texture.dispose(),this.material.dispose()}}function Xy(i,e,t,n={}){return{surface:i,width:e,height:t,...n}}const jy="aahed aalii aargh abaca abaci aback abaft abaka abamp abase abash abate abbas abbes abbey abbot abeam abele abets abhor abide abler ables abmho abode abohm aboil aboma aboon abort about above abris abuse abuts abuzz abyes abysm abyss acari acerb aceta ached aches achoo acids acidy acing acini ackee acmes acmic acned acnes acock acold acorn acred acres acrid acted actin actor acute acyls adage adapt addax added adder addle adeem adept adieu adios adits adman admen admit admix adobe adobo adopt adore adorn adown adoze adult adunc adust adyta adzes aecia aedes aegis aeons aerie afars affix afire afoot afore afoul afrit after again agama agape agars agate agave agaze agene agent agers agger aggie aggro aghas agile aging agios agism agist aglee aglet agley aglow agmas agone agons agony agora agree agria agues ahead ahold ahull aided aider aides ailed aimed aimer aioli aired airer airns airth airts aisle aitch aiver ajiva ajuga akees akela akene alack alamo aland alane alang alans alant alarm alary alate albas album alcid alder aldol alecs alefs aleph alert alfas algae algal algas algid algin algor algum alias alibi alien alifs align alike aline alist alive aliya alkyd alkyl allay allee alley allod allot allow alloy allyl almah almas almeh almes almud almug aloes aloft aloha aloin alone along aloof aloud alpha altar alter altho altos alula alums alway amahs amain amass amaze amber ambit amble ambos ambry ameba ameer amend amens ament amias amice amici amide amido amids amies amiga amigo amine amino amins amirs amiss amity ammos amnia amnic amoks amole among amort amour ample amply ampul amuck amuse amyls ancon anear anele anent angas angel anger angle angry angst anile anils anima anime animi anion anise ankhs ankle ankus anlas annal annas annex annoy annul anoas anode anole anomy ansae antae antas anted antes antic antis antra antre antsy anvil aorta apace apart apeak apeek apers apery aphid aphis apian aping apish apnea apods aport appal appel apple apply apres apron apses apsis apter aptly aquae aquas araks arbor arced arcus ardeb ardor areae areal areas areca areic arena arete argal argil argle argol argon argot argue argus arhat arias ariel arils arise arles armed armer armet armor aroid aroma arose arpen arras array arris arrow arses arsis arson artal artel artsy arums arval arvos aryls asana ascot ascus asdic ashed ashen ashes aside asked asker askew askoi askos aspen asper aspic aspis assai assay asses asset aster astir asyla ataps ataxy atilt atlas atman atmas atoll atoms atomy atone atony atopy atria atrip attar attic audad audio audit auger aught augur aulic aunts aunty aurae aural aurar auras aurei aures auric auris aurum autos auxin avail avant avast avens avers avert avgas avian avion aviso avoid avows await awake award aware awash awful awing awned awoke awols axels axial axile axils axing axiom axion axite axled axles axman axmen axone axons ayahs ayins azans azide azido azine azlon azoic azole azons azote azoth azure baaed baals babas babel babes babka baboo babul babus bacca backs bacon baddy badge badly baffs baffy bagel baggy bahts bails bairn baith baits baiza baize baked baker bakes balas balds baldy baled baler bales balks balky balls bally balms balmy balsa banal banco bands bandy baned banes bangs banjo banks banns banty barbe barbs barde bards bared barer bares barfs barge baric barks barky barms barmy barns barny baron barre barye basal based baser bases basic basil basin basis basks bassi basso bassy baste basts batch bated bates bathe baths batik baton batts battu batty bauds baulk bawds bawdy bawls bawty bayed bayou bazar bazoo beach beads beady beaks beaky beams beamy beano beans beard bears beast beats beaus beaut beaux bebop becap becks bedel bedew bedim beech beefs beefy beeps beers beery beets befit befog began begat beget begin begot begum begun beige beigy being belay belch belga belie belle bells belly below belts bemas bemix bench bends bendy benes benne benni benny bents beret bergs berme berms berry berth beryl beset besom besot bests betas betel beths beton betta bevel bevor bewig bezel bezil bhang bhoot bhuts biali bialy bibbs bible bices biddy bided bider bides bidet bield biers biffs biffy bifid bight bigly bigot bijou biked biker bikes bikie bilbo biles bilge bilgy bilks bills billy bimah bimas bimbo binal bindi binds bines binge bingo binit bints biome biont biota biped bipod birch birds birks birle birls birrs birse birth bises bisks bison bitch biter bites bitsy bitts bitty bizes blabs black blade blahs blain blame blams bland blank blare blase blast blate blats blawn blaws blaze bleak blear bleat blebs bleed bleep blend blent bless blest blets blimp blimy blind blini blink blips bliss blite blitz bloat blobs block blocs bloke blond blood bloom bloop blots blown blows blowy blubs blued bluer blues bluet bluey bluff blume blunt blurb blurs blurt blush blype board boars boart boast boats bobby bocce bocci boche bocks boded bodes boffo boffs bogan bogey boggy bogie bogle bogus bohea boils boing boite bolar bolas bolds boles bolls bolos bolts bolus bombe bombs bonds boned boner bones boney bongo bongs bonks bonne bonny bonus bonze boobs booby booed boogy books booms boomy boons boors boost booth boots booty booze boozy boral boras borax bored borer bores boric borne boron borts borty bortz bosks bosky bosom boson bossy bosun botas botch botel bothy botts bough boule bound bourg bourn bouse bousy bouts bovid bowed bowel bower bowls bowse boxed boxer boxes boyar boyla boyos bozos brace brach bract brads braes brags braid brail brain brake braky brand brank brans brant brash brass brats brava brave bravi bravo brawl brawn braws braxy brays braza braze bread break bream brede breed brees brens brent breve brews briar bribe brick bride brief brier bries brigs brill brims brine bring brink brins briny brios brisk brits britt broad brock broil broke brome bromo bronc brood brook broom broos brose brosy broth brown brows brugh bruin bruit brume brunt brush brusk brute bubal bubby bucko bucks buddy budge buffi buffo buffs buffy buggy bugle buhls buhrs build built bulbs bulge bulgy bulks bulky bulla bulls bully bumfs bumph bumps bumpy bunch bunco bunds bundt bungs bunko bunks bunns bunny bunts bunya buoys buran buras burbs burds buret burgh burgs burin burke burls burly burns burnt burps burro burrs burry bursa burse burst busby bused buses bushy busks busts busty butch buteo butle butte butts butty butut butyl buxom buyer bwana bylaw byres byrls byssi bytes byway cabal cabby caber cabin cable cabob cacao cacas cache cacti caddy cades cadet cadge cadgy cadis cadre caeca cafes caffs caged cager cages cagey cahow caids cains caird cairn cajon caked cakes cakey calfs calif calix calks calla calls calms calve calyx camas camel cameo cames campi campo camps campy canal candy caned caner canes canid canna canny canoe canon canso canst canto cants canty caped caper capes caphs capon capos caput carat carbo carbs cards cared carer cares caret carex cargo carks carle carls carns carny carob carol carom carpi carps carrs carry carse carte carts carve casas cased cases casks casky caste casts casus catch cater cates catty cauld caulk cauls cause caved caver caves cavie cavil cawed cease cebid cecal cecum cedar ceded ceder cedes cedis ceiba ceils celeb cella celli cello cells celom celts cense cento cents ceorl cepes cerci cered ceres ceria ceric ceros cesta cesti cetes chads chafe chaff chain chair chalk champ chams chang chant chaos chape chaps chapt chard chare chark charm charr chars chart chary chase chasm chats chaws chays cheap cheat check cheek cheep cheer chefs chela chemo chert chess chest cheth chevy chews chewy chiao chias chick chico chics chide chief chiel child chile chili chill chimb chime chimp china chine chink chino chins chips chirk chirm chiro chirp chirr chits chive chivy chock choir choke choky cholo chomp chook chops chord chore chose chott chows chubs chuck chufa chuff chugs chump chums chunk churl churn churr chute chyle chyme cibol cider cigar cilia cimex cinch cines cions circa cires cirri cisco cissy cists cited citer cites civet civic civie civil civvy clach clack clade clads clags claim clamp clams clang clank clans claps clapt claro clary clash clasp class clast clave clavi claws clays clean clear cleat cleek clefs cleft clepe clept clerk clews click cliff clift climb clime cline cling clink clips clipt cloak clock clods clogs clomb clomp clone clonk clons cloot clops close cloth clots cloud clour clout clove clown cloys cloze clubs cluck clued clues clump clung clunk coach coact coala coals coaly coapt coast coati coats cobbs cobby cobia coble cobra cocas cocci cocks cocky cocoa cocos codas codec coded coden coder codes codex codon coeds coffs cogon cohog cohos coifs coign coils coins coirs coked cokes colas colds coled coles colic colin colly colog colon color colts colza comae comal comas combe combo combs comer comes comet comfy comic comix comma commy compo comps compt comte conch condo coned cones coney conga conge congo conic conin conks conky conns conte conto conus cooch cooed cooee cooer cooey coofs cooks cooky cools cooly coomb coons coops coopt coots copal coped copen coper copes copra copse coral corby cords cored corer cores corgi coria corks corky corms corns cornu corny corps corse cosec coses coset cosey cosie costa costs cotan coted cotes cotta couch coude cough could count coupe coups court couth coved coven cover coves covet covey covin cowed cower cowls cowry coxae coxal coxed coxes coyed coyer coyly coypu cozen cozes cozey cozie craal crabs crack craft crags crake cramp crams crane crank crape craps crash crass crate crave crawl craws craze crazy creak cream credo creed creek creel creep creme crepe crept crepy cress crest crews cribs crick cried crier cries crime crimp cripe crisp croak croci crock crocs croft crone crony crook croon crops crore cross croup crowd crown crows croze cruck crude cruds cruel cruet crumb crump cruor crura cruse crush crust crwth crypt cubby cubeb cubed cuber cubes cubic cubit cuddy cuffs cuifs cuing cuish cukes culch culet culex culls cully culms culpa culti cults cumin cunts cupel cupid cuppa cuppy curbs curch curds curdy cured curer cures curet curfs curia curie curio curls curly curns currs curry curse curst curve curvy cusec cushy cusks cusps cusso cutch cuter cutes cutey cutie cutin cutis cutty cutup cyano cyans cycad cycas cycle cyclo cyder cylix cymae cymar cymas cymes cymol cynic cysts cyton czars daces dacha dadas daddy dados daffs daffy dagga dagos dahls daily dairy daisy dales dally daman damar dames damns damps dance dandy dangs danio darbs dared darer dares daric darks darky darns darts dashi dashy dated dater dates datos datto datum daube daubs dauby daunt dauts daven davit dawed dawen dawks dawns dawts dazed dazes deads deair deals dealt deans dears deary deash death deave debar debit debts debug debut debye decaf decal decay decks decor decos decoy decry dedal deeds deedy deems deeps deers deets defat defer defis defog degas degum deice deify deign deils deism deist deity deked dekes dekko delay deled deles delfs delft delis dells delly delta delve demes demit demob demon demos demur denes denim dense dents deoxy depot depth derat deray derby derma derms derry desex desks deter detox deuce devas devel devil devon dewan dewar dewax dewed dexes dexie dhaks dhals dhobi dhole dhoti dhows dhuti dials diary diazo diced dicer dices dicey dicks dicky dicot dicta dicty didie didos didst diene diets dight digit diked diker dikes dikey dildo dills dilly dimer dimes dimly dinar dined diner dines dinge dingo dings dingy dinks dinky dints diode diols dippy dipso direr dirge dirks dirls dirts dirty disci disco discs dishy disks disme ditas ditch dites ditsy ditto ditty ditzy divan divas dived diver dives divot divvy diwan dixit dizen dizzy djinn djins doats dobby dobie dobla dobra docks dodge dodgy dodos doers doest doeth doffs doges dogey doggo doggy dogie dogma doily doing doits dojos dolce dolci doled doles dolls dolly dolma dolor dolts domal domed domes domic donas donee donga dongs donna donne donor donsy donut dooly dooms doomy doors doozy dopas doped doper dopes dopey dorks dorky dorms dormy dorps dorrs dorsa dorty dosed doser doses dotal doted doter dotes dotty doubt douce dough douma doums doura douse doven doves dowdy dowed dowel dower dowie downs downy dowry dowse doxie doyen doyly dozed dozen dozer dozes drabs draff draft drags drail drain drake drama drams drank drape drats drave drawl drawn draws drays dread dream drear dreck dreed drees dregs dreks dress drest dribs dried drier dries drift drill drily drink drips dript drive droit droll drone drool droop drops dropt dross drouk drove drown drubs drugs druid drums drunk drupe druse dryad dryer dryly duads duals ducal ducat duces duchy ducks ducky ducts duddy duded dudes duels duets duffs duits duked dukes dulia dulls dully dulse dumas dumbs dumka dumky dummy dumps dumpy dunam dunce dunch dunes dungs dungy dunks dunts duomi duomo duped duper dupes duple dural duras dured dures durns duroc duros durra durrs durst durum dusks dusky dusts dusty dutch duvet dwarf dweeb dwell dwelt dwine dyads dyers dying dyked dykes dykey dynel dynes eager eagle eagre eared earls early earns earth eased easel eases easts eaten eater eaved eaves ebbed ebbet ebons ebony eched eches echos eclat ecrus edema edged edger edges edict edify edile edits educe educt eerie egads egers egest eggar egged egger egret eider eidos eight eikon eject eking elain eland elans elate elbow elder elect elegy elemi elfin elide elint elite eloin elope elude elute elver elves embar embay embed ember embow emcee emeer emend emery emeus emirs emits emmer emmet emote empty emyde emyds enact enate ended ender endow endue enema enemy enjoy ennui enoki enols enorm enows enrol ensky ensue enter entia entry enure envoi envoy enzym eosin epact epees ephah ephas ephod ephor epics epoch epode epoxy equal equid equip erase erect ergot erica ernes erode erose erred error erses eruct erugo erupt ervil escar escot eskar esker essay esses ester estop etape ether ethic ethos ethyl etnas etude etuis etwee etyma euros evade evens event evert every evict evils evite evoke ewers exact exalt exams excel execs exert exile exine exist exits exons expat expel expos extol extra exude exult exurb eyers eying eyras eyres eyrie eyrir fable faced facer faces facet facia facts faddy faded fader fades fadge fados faena faery faggy fagin fagot fails faint fairs fairy faith faked faker fakes fakey fakir falls false famed fames fancy fanes fanga fangs fanny fanon fanos fanum faqir farad farce farci farcy fards fared farer fares farle farls farms faros farts fasts fatal fated fates fatly fatso fatty fatwa faugh fauld fault fauna fauns fauve favas faves favor favus fawns fawny faxed faxes fayed fazed fazes fears fease feast feats feaze fecal feces fecks feeds feels feeze feign feint feist felid fella fells felly felon felts femes femme femur fence fends fenny feods feoff feral feres feria ferly fermi ferns ferny ferry fesse fetal fetas fetch feted fetes fetid fetor fetus feuar feuds feued fever fewer feyer feyly fezes fiars fiats fiber fibre fices fiche fichu ficin ficus fidge fidos fiefs field fiend fiery fifed fifer fifes fifth fifty fight filar filch filed filer files filet fille fillo fills filly films filmy filos filth filum final finch finds fined finer fines finis finks finny finos fiord fique fired firer fires firms firns firry first firth fiscs fishy fists fitch fitly fiver fives fixed fixer fixes fixit fizzy fjeld fjord flabs flack flags flail flair flake flaky flame flams flamy flank flans flaps flare flash flask flats flaws flawy flaxy flays fleam fleas fleck fleer flees fleet flesh flews fleys flick flics flied flier flies fling flint flips flirt flite flits float flock flocs floes flogs flong flood floor flops flora floss flota flour flout flown flows flubs flued flues fluff fluid fluke fluky flume flump flung flunk fluor flush flute fluty fluyt flyby flyer flyte foals foams foamy focal focus foehn fogey foggy fogie fohns foils foins foist folds folia folio folks folky folly fonds fondu fonts foods fools foots footy foram foray forbs forby force fordo fords fores forge forgo forks forky forme forms forte forth forts forty forum fossa fosse fouls found fount fours fovea fowls foxed foxes foyer frags frail frame franc frank fraps frass frats fraud frays freak freed freer frees fremd frena frere fresh frets friar fried frier fries frigs frill frise frisk frith frits fritt fritz frizz frock froes frogs frond frons front frore frosh frost froth frown frows froze frugs fruit frump fryer fubsy fucks fucus fudge fuels fugal fuggy fugio fugle fugue fugus fujis fulls fully fumed fumer fumes fumet fundi funds fungi fungo funks funky funny furan furls furor furry furze furzy fused fusee fusel fuses fusil fussy fusty futon fuzed fuzee fuzes fuzil fuzzy fyces fykes fytte gabby gable gaddi gadid gadis gaffe gaffs gaged gager gages gaily gains gaits galah galas galax galea gales galls gally galop gamas gamay gamba gambe gambs gamed gamer games gamey gamic gamin gamma gammy gamps gamut ganef ganev gangs ganja ganof gaols gaped gaper gapes gappy garbs garni garth gases gasps gassy gasts gated gates gator gauds gaudy gauge gault gaums gaunt gaurs gauss gauze gauzy gavel gavot gawks gawky gawps gawsy gayal gayer gayly gazar gazed gazer gazes gears gecko gecks geeks geeky geese geest gelds gelee gelid gelts gemma gemmy gemot genes genet genic genie genii genip genoa genom genre genro gents genua genus geode geoid gerah germs germy gesso geste gests getas getup geums ghast ghats ghaut ghazi ghees ghost ghoul ghyll giant gibed giber gibes giddy gifts gigas gighe gigot gigue gilds gills gilly gilts gimel gimme gimps gimpy ginks ginny gipon gipsy girds girls girly girns giron giros girsh girth girts gismo gists given giver gives gizmo glace glade glads glady glair gland glans glare glary glass glaze glazy gleam glean gleba glebe glede gleds gleed gleek glees gleet glens gleys glial glias glide gliff glime glims glint glitz gloam gloat globe globs glogg gloms gloom glops glory gloss glost glout glove glows gloze glued gluer glues gluey glugs glume gluon gluts glyph gnarl gnarr gnars gnash gnats gnawn gnaws gnome goads goals goats goban gobos godet godly goers gofer gogos going golds golem golfs golly gombo gonad gonef goner gongs gonia gonif gonof gonzo goods goody gooey goofs goofy gooks gooky goons goony goops goopy goose goosy goral gored gores gorge gorps gorse gorsy gouge gourd gouts gouty gowan gowds gowks gowns goxes goyim graal grabs grace grade grads graft grail grain grama gramp grams grana grand grans grant grape graph grapy grasp grass grate grave gravy grays graze great grebe greed greek green grees greet grego greys gride grids grief griff grift grigs grill grime grimy grind grins griot gripe grips gript gripy grist grith grits groan groat grogs groin groom grope gross grosz grots group grout grove growl grown grows grubs gruel grues gruff grume grump grunt guaco guano guans guard guars guava gucks gudes guess guest guffs guide guids guild guile guilt guiro guise gulag gular gulch gules gulfs gulfy gulls gully gulps gulpy gumbo gumma gummy gunks gunky gunny guppy gurge gurry gursh gurus gushy gussy gusto gusts gusty gutsy gutta gutty guyed guyot gybed gybes gypsy gyral gyred gyres gyron gyros gyrus gyved gyves haafs haars habit habus hacek hacks hadal haded hades hadji hadst haems haets hafis hafiz hafts hahas haika haiks haiku hails hairs hairy hajes hajis hajji hakes hakim haled haler hales halid hallo halls halma halms halos halts halva halve hamal hames hammy hamza hance hands handy hangs hanks hanky hansa hanse hants haole hapax haply happy hards hardy hared harem hares harks harls harms harps harpy harry harsh harts hasps haste hasty hatch hated hater hates haugh haulm hauls haunt haute haven haver haves havoc hawed hawks hawse hayed hayer hazan hazed hazel hazer hazes heads heady heals heaps heard hears heart heath heats heave heavy hebes hecks heder hedge hedgy heeds heels heeze hefts hefty heigh heils heirs heist helio helix hello hells helms helos helot helps helve hemal hemes hemic hemin hemps hempy hence henna henry hents herbs herby herds heres herls herma herms herns heron heros herry hertz hests heths heuch heugh hewed hewer hexad hexed hexer hexes hexyl hicks hided hider hides highs hight hiked hiker hikes hilar hillo hills hilly hilts hilum hilus hinds hinge hinny hints hippo hippy hired hirer hires hissy hists hitch hived hives hoagy hoard hoars hoary hobby hobos hocks hocus hodad hoers hogan hoggs hoick hoise hoist hoked hokes hokey hokku hokum holds holed holes holey holks holla hollo holly holms holts homed homer homes homey homos honan honda honed honer hones honey hongs honks honky honor hooch hoods hoody hooey hoofs hooka hooks hooky hooly hoops hoots hooty hoped hoper hopes hoppy horah horal horas horde horns horny horse horst horsy hosed hosel hosen hoses hosta hosts hotch hotel hotly hound houri hours house hovel hover howdy howes howff howfs howks howls hoyas hoyle hubby hucks huffs huffy huger hulas hulks hulky hullo hulls human humic humid humor humph humps humpy humus hunch hunks hunky hunts hurds hurls hurly hurry hurst hurts husks husky hussy hutch huzza hydra hydro hyena hying hylas hymen hymns hyoid hyped hyper hypes hypha hypos hyrax hyson iambi iambs ichor icier icily icing icker icons ictic ictus ideal ideas idiom idiot idled idler idles idols idyll idyls igloo iglus ihram ikats ikons ileac ileal ileum ileus iliac iliad ilial ilium iller image imago imams imaum imbed imbue imide imido imids imine imino immix imped impel impis imply inane inapt inarm inbye incog incur incus index indie indol indow indri indue inept inert infer infix infos infra ingle ingot inion inked inker inkle inlay inlet inned inner input inset inter intis intro inure inurn invar iodic iodid iodin ionic iotas irade irate irids iring irked iroko irone irons irony isbas isled isles islet issei issue istle itchy items ither ivied ivies ivory ixias ixora ixtle izars jabot jacal jacks jacky jaded jades jager jaggs jaggy jagra jails jakes jalap jalop jambe jambs jammy janes janty japan japed japer japes jarls jatos jauks jaunt jaups javas jawan jawed jazzy jeans jebel jeeps jeers jefes jehad jehus jells jelly jemmy jenny jerid jerks jerky jerry jesse jests jetes jeton jetty jewed jewel jibbs jibed jiber jibes jiffs jiffy jihad jills jilts jimmy jimpy jingo jinks jinni jinns jisms jived jiver jives jivey jnana jocko jocks joeys johns joins joint joist joked joker jokes jokey joles jolly jolts jolty jones joram jorum jotas jotty joual jouks joule joust jowar jowed jowls jowly joyed jubas jubes judas judge judos jugal jugum juice juicy jujus juked jukes julep jumbo jumps jumpy junco junks junky junta junto jupes jupon jural jurat jurel juror justs jutes jutty kabab kabar kabob kadis kafir kagus kaiak kaifs kails kains kakas kakis kalam kales kalif kalpa kames kamik kanas kanes kanji kaons kapas kaphs kapok kappa kaput karat karma karns karoo karst karts kasha katas kauri kaury kavas kayak kayos kazoo kbars kebab kebar kebob kecks kedge keefs keeks keels keens keeps keets keeve kefir keirs kelep kelim kelly kelps kelpy kemps kempt kenaf kench kendo kenos kepis kerbs kerfs kerne kerns kerry ketch ketol kevel kevil kexes keyed khadi khafs khaki khans khaph khats kheda kheth khets khoum kiang kibbe kibbi kibei kibes kibla kicks kicky kiddo kiddy kiefs kiers kikes kilim kills kilns kilos kilts kilty kinas kinds kines kings kinin kinks kinky kinos kiosk kirks kirns kissy kists kited kiter kites kithe kiths kitty kivas kiwis klong kloof kluge klutz knack knaps knars knaur knave knead kneed kneel knees knell knelt knife knish knits knobs knock knoll knops knosp knots knout known knows knurl knurs koala koans koels kohls koine kolas kolos konks kooks kooky kopek kophs kopje koppa korai korat korun kotos kotow kraal kraft krait kraut kreep krill krona krone kroon krubi kudos kudus kudzu kugel kukri kulak kumys kurta kurus kusso kvass kyack kyaks kyars kyats kylix kyrie kytes kythe laari label labia labor labra laced lacer laces lacey lacks laded laden lader lades ladle laevo lagan lager lahar laich laics laigh laird lairs laith laity laked laker lakes lakhs lalls lamas lambs lamby lamed lamer lames lamia lamps lanai lance lands lanes lanky lapel lapin lapis lapse larch lards lardy laree lares large largo laris larks larky larum larva lased laser lases lasso lasts latch lated laten later latex lathe lathi laths lathy latke latte lauan lauds laugh laura lavas laved laver laves lawed lawns lawny laxer laxly layed layer layup lazar lazed lazes leach leads leady leafs leafy leaks leaky leans leant leaps leapt learn lears leary lease leash least leave leavy leben ledge ledgy leech leeks leers leery leets lefts lefty legal leger leges leggy legit lehrs lehua leman lemma lemon lemur lends lenes lenis lenos lense lento leone leper lepta letch lethe letup leuds levee level lever levin lewis lexes lexis lezzy liana liane liang liard liars libel liber libra libri lichi licht licit licks lidar lidos liege liens liers lieus lieve lifer lifts ligan liger light liked liken liker likes lilac lilts liman limas limba limbi limbo limbs limby limed limen limes limey limit limns limos limpa limps linac lindy lined linen liner lines liney linga lingo lings lingy linin links linky linns linos lints linty linum lions lipid lipin lippy liras lirot lisle lisps lists litai litas liter lithe litho litre lived liven liver lives livid livre llama llano loach loads loafs loams loamy loans loath lobar lobby lobed lobes lobos local lochs locks locos locum locus loden lodes lodge loess lofts lofty logan loges loggy logia logic logoi logos loins lolls lolly loner longe longs looby looed looey loofa loofs looie looks looms loons loony loops loopy loose loots loped loper lopes loppy loral loran lords lores loris lorry losel loser loses lossy lotah lotas lotic lotos lotte lotto lotus lough louie louis loupe loups lours loury louse lousy louts lovat loved lover loves lowed lower lowes lowly lowse loxed loxes loyal luaus lubes luces lucid lucks lucky lucre ludes ludic luffa luffs luged luger luges lulls lulus lumen lumps lumpy lunar lunas lunch lunes lunet lunge lungi lungs lunks lunts lupin lupus lurch lured lurer lures lurid lurks lusts lusty lusus lutea luted lutes luxes lweis lyard lyart lyase lycea lycee lying lymph lynch lyres lyric lysed lyses lysin lysis lyssa lytic lytta maars mabes macaw maced macer maces mache macho machs macks macle macon macro madam madly madre mafia mafic mages magic magma magot magus mahoe maids maile maill mails maims mains mairs maist maize major makar maker makes makos malar males malic malls malms malmy malts malty mamas mamba mambo mamey mamie mamma mammy manas maned manes mange mango mangy mania manic manly manna manor manos manse manta manus maple maqui march marcs mares marge maria marks marls marly marry marse marsh marts marvy maser mashy masks mason massa masse massy masts match mated mater mates matey maths matin matte matts matza matzo mauds mauls maund mauts mauve maven mavie mavin mavis mawed maxes maxim maxis mayan mayas maybe mayed mayor mayos mayst mazed mazer mazes mbira meads meals mealy means meant meany meats meaty mecca medal media medic medii meeds meets meiny melds melee melic mells melon melts memos menad mends mensa mense menta menus meous meows mercy merde merer meres merge merit merks merle merls merry mesas meshy mesic mesne meson messy metal meted meter metes meths metis metre metro mewed mewls mezes mezzo miaou miaow miasm miaul micas miche micks micra micro middy midge midis midst miens miffs miffy miggs might miked mikes mikra milch miler miles milia milks milky mille mills milos milpa milts milty mimed mimeo mimer mimes mimic minae minas mince mincy minds mined miner mines mingy minim minis minke minks minny minor mints minty minus mired mires mirex mirks mirky mirth mirza misdo miser mises misos missy mists misty miter mites mitis mitre mitts mixed mixer mixes mixup mizen moans moats mocha mocks modal model modem modes modus moggy mogul mohel mohur moils moira moire moist mojos mokes molal molar molas molds moldy moles molls molly molto molts momes momma mommy momus monad monas monde mondo money mongo monie monks monos monte month mooch moods moody mooed moola mools moons moony moors moory moose moots moped moper mopes mopey morae moral moras moray morel mores morns moron morph morro morse morts mosey mosks mosso mossy moste mosts motel motes motet motey moths mothy motif motor motte motto motts mouch moues mould moult mound mount mourn mouse mousy mouth moved mover moves movie mowed mower moxas moxie mozos mucid mucin mucks mucky mucor mucro mucus muddy mudra muffs mufti muggs muggy muhly mujik mulch mulct muled mules muley mulla mulls mumms mummy mumps mumus munch mungo munis muons mural muras mured mures murex murid murks murky murra murre murrs murry musca mused muser muses mushy music musks musky mussy musth musts musty mutch muted muter mutes muton mutts muzzy mynah mynas myoid myoma myope myopy myrrh mysid myths mythy naans nabes nabis nabob nacho nacre nadas nadir naevi naggy naiad naifs nails naira naive naked naled named namer names nanas nance nancy nanny napes nappe nappy narco narcs nards nares naric naris narks narky nasal nasty natal natch nates natty naval navar navel naves navvy nawab nazis neaps nears neath neats necks needs needy neems neeps negus neifs neigh neist nelly nemas neons nerds nerdy nerol nerts nertz nerve nervy nests netop netts netty neuks neume neums never neves nevus newel newer newie newly newsy newts nexus ngwee nicad nicer niche nicks nicol nidal nided nides nidus niece nieve nifty nighs night nihil nills nimbi nines ninja ninny ninon ninth nipas nippy nisei nisus niter nites nitid niton nitre nitro nitty nival nixed nixes nixie nizam nobby noble nobly nocks nodal noddy nodes nodus noels noggs nohow noils noily noirs noise noisy nolos nomad nomas nomen nomes nomoi nomos nonas nonce nones nonet nonyl nooks nooky noons noose nopal noria noris norms north nosed noses nosey notal notch noted noter notes notum nouns novae novas novel noway nowts nubby nubia nucha nuder nudes nudge nudie nudzh nuked nukes nulls numbs numen nurds nurls nurse nutsy nutty nyala nylon nymph oaken oakum oared oases oasis oasts oaten oater oaths oaves obeah obeli obese obeys obias obits objet oboes obole oboli obols occur ocean ocher ochre ochry ocker ocrea octad octal octan octet octyl oculi odder oddly odeon odeum odist odium odors odour odyle odyls ofays offal offed offer often ofter ogams ogees ogham ogive ogled ogler ogles ogres ohias ohing ohmic oidia oiled oiler oinks okapi okays okehs okras olden older oldie oleic olein oleos oleum olios olive ollas ology omasa omber ombre omega omens omers omits onery onion onium onset ontic oohed oomph oorie ootid oozed oozes opahs opals opens opera opine oping opium opsin opted optic orach orals orang orate orbed orbit orcas orcin order ordos oread organ orgic oribi oriel orles orlop ormer ornis orpin orris ortho orzos osier osmic osmol ossia ostia other ottar otter ottos ought ounce ouphe ouphs ourie ousel ousts outby outdo outed outer outgo outre ouzel ouzos ovals ovary ovate ovens overs overt ovine ovoid ovoli ovolo ovule owing owlet owned owner owsen oxbow oxeye oxide oxids oxime oxims oxlip oxter oyers ozone pacas paced pacer paces pacha packs pacts paddy padis padle padre padri paean paeon pagan paged pager pages pagod paiks pails pains paint pairs paisa paise palea paled paler pales palet palls pally palms palmy palpi palps palsy pampa panda pandy paned panel panes panga pangs panic panne pansy panto pants panty papal papas papaw paper pappi pappy paras parch pardi pards pardy pared pareo parer pares pareu parge pargo paris parka parks parle parol parrs parry parse parts party parve parvo paseo pases pasha passe pasta paste pasts pasty patch pated paten pater pates paths patin patio patly patsy patty pause pavan paved paver paves pavid pavin pavis pawed pawer pawky pawls pawns paxes payed payee payer payor peace peach peage peags peaks peaky peals peans pearl pears peart pease peats peaty peavy pecan pechs pecks pecky pedal pedes pedro peeks peels peens peeps peers peery peeve peins peise pekan pekes pekin pekoe peles pelfs pelon pelts penal pence pends penes pengo penis penna penne penni penny peons peony pepla pepos peppy perch perdu perdy perea peril peris perks perky perms perry perse pesky pesos pesto pests pesty petal peter petit petti petto petty pewee pewit phage phase phial phlox phone phono phons phony photo phots phpht phuts phyla phyle piano pians pibal pical picas picks picky picot picul piece piers pieta piety piggy pigmy piing pikas piked piker pikes pikis pilaf pilar pilau pilaw pilea piled pilei piles pilis pills pilot pilus pimas pimps pinas pinch pined pines piney pingo pings pinko pinks pinky pinna pinny pinon pinot pinta pinto pints pinup pions pious pipal piped piper pipes pipet pipit pique pirns pirog pisco pisos piste pitas pitch piths pithy piton pivot pixel pixes pixie pizza place plack plage plaid plain plait plane plank plans plant plash plasm plate plats platy playa plays plaza plead pleas pleat plebe plebs plena plews plica plied plier plies plink plods plonk plops plots plotz plows ploys pluck plugs plumb plume plump plums plumy plunk plush plyer poach pocks pocky podgy podia poems poesy poets pogey poilu poind point poise poked poker pokes pokey polar poled poler poles polio polis polka polls polos polyp polys pomes pommy pomps ponce ponds pones pongs pooch poods poofs poofy poohs pools poons poops poori poove popes poppa poppy popsy porch pored pores porgy porks porky porno porns porny ports posed poser poses posit posse posts potsy potto potty pouch pouff poufs poult pound pours pouts pouty power poxed poxes poyou praam prahu prams prang prank praos prase prate prats praus prawn prays preed preen prees preps presa prese press prest prexy preys price prick pricy pride pried prier pries prigs prill prima prime primi primo primp prims prink print prion prior prise prism priss privy prize proas probe prods proem profs progs prole promo proms prone prong proof props prose proso pross prost prosy proud prove prowl prows proxy prude prune pruta pryer psalm pseud pshaw psoae psoai psoas psych pubes pubic pubis puces pucka pucks pudgy pudic puffs puffy puggy pujah pujas puked pukes pukka puled puler pules pulik pulis pulls pulps pulpy pulse pumas pumps punas punch pungs punka punks punky punny punto punts punty pupae pupal pupas pupil puppy purda puree purer purge purin puris purls purrs purse pursy puses pushy pussy puton putti putto putts putty pygmy pyins pylon pyoid pyran pyres pyric pyxes pyxie pyxis qaids qanat qophs quack quads quaff quags quail quais quake quaky quale qualm quant quare quark quart quash quasi quass quate quays quean queen queer quell quern query quest queue queys quick quids quiet quiff quill quilt quins quint quips quipu quire quirk quirt quite quits quods quoin quoit quota quote quoth qursh rabat rabbi rabic rabid raced racer races racks racon radar radii radio radix radon raffs rafts ragas raged ragee rages raggy ragis raias raids rails rains rainy raise rajah rajas rajes raked rakee raker rakes rakis rales rally ralph ramee ramet ramie rammy ramps ramus rance ranch rands randy ranee range rangy ranid ranis ranks rants raped raper rapes raphe rapid rared rarer rares rased raser rases rasps raspy ratal ratan ratch rated ratel rater rates rathe ratio ratos ratty raved ravel raven raver raves ravin rawer rawin rawly raxed raxes rayah rayas rayed rayon razed razee razer razes razor reach react readd reads ready realm reals reams reaps rearm rears reata reave rebar rebbe rebec rebel rebid rebop rebus rebut rebuy recap recce recks recon recta recti recto recur recut redan redds reded redes redia redid redip redly redon redos redox redry redub redux redye reeds reedy reefs reefy reeks reeky reels reest reeve refed refel refer refit refix refly refry regal reges regma regna rehab rehem reifs reify reign reink reins reive rekey relax relay relet relic relit reman remap remet remex remit remix renal rends renew renig renin rente rents reoil repay repeg repel repin reply repos repot repps repro reran rerig rerun resaw resay resee reset resew resid resin resod resow rests retag retax retch retem retia retie retro retry reuse revel revet revue rewan rewax rewed rewet rewin rewon rexes rheas rheum rhino rhomb rhumb rhyme rhyta rials riant riata ribby ribes riced ricer rices ricin ricks rider rides ridge ridgy riels rifer riffs rifle rifts right rigid rigor riled riles riley rille rills rimed rimer rimes rinds rings rinks rinse rioja riots riped ripen riper ripes risen riser rises rishi risks risky risus rites ritzy rival rived riven river rives rivet riyal roach roads roams roans roars roast robed robes robin roble robot rocks rocky rodeo roger rogue roils roily roles rolfs rolls roman romeo romps rondo roods roofs rooks rooky rooms roomy roose roost roots rooty roped roper ropes ropey roque rosed roses roset rosin rotas rotch rotes rotis rotls rotor rotos rotte rouen roues rouge rough round roups roupy rouse roust route routh routs roved roven rover roves rowan rowdy rowed rowel rowen rower rowth royal ruana rubes ruble rubus ruche rucks rudds ruddy ruder ruers ruffe ruffs rugae rugal rugby ruing ruins ruled ruler rules rumba rumen rummy rumor rumps runes rungs runic runny runts runty rupee rural ruses rushy rusks rusts rusty ruths rutin rutty ryked rykes rynds ryots sabed saber sabes sabin sabir sable sabot sabra sabre sacks sacra sades sadhe sadhu sadis sadly safer safes sagas sager sages saggy sagos sagum sahib saice saids saiga sails sains saint saith sajou saker sakes sakis salad salal salep sales salic sally salmi salol salon salpa salps salsa salts salty salve salvo samba sambo samek samps sands sandy saned saner sanes sanga sangh santo sapid sapor sappy saran sards saree sarge sarin saris sarks sarky sarod saros sasin sassy satay sated satem sates satin satis satyr sauce sauch saucy saugh sauls sault sauna saury saute saved saver saves savin savor savoy savvy sawed sawer saxes sayer sayid sayst scabs scads scags scald scale scall scalp scaly scamp scams scans scant scape scare scarf scarp scars scart scary scats scatt scaup scaur scena scend scene scent schav schmo schul schwa scion scoff scold scone scoop scoot scope scops score scorn scots scour scout scowl scows scrag scram scrap scree screw scrim scrip scrod scrub scrum scuba scudi scudo scuds scuff sculk scull sculp scums scups scurf scuta scute scuts seals seams seamy sears seats sebum secco sects sedan seder sedge sedgy sedum seeds seedy seeks seels seely seems seeps seepy seers segni segno segos segue seifs seine seise seism seize selah selfs selle sells selva semen semes semis sends sengi senna senor sensa sense sente senti sepal sepia sepic sepoy septa septs serac serai seral sered serer seres serfs serge serif serin serow serry serum serve servo setae setal seton setts setup seven sever sewan sewar sewed sewer sexed sexes sexto sexts shack shade shads shady shaft shags shahs shake shako shaky shale shall shalt shaly shame shams shank shape shard share shark sharn sharp shaul shave shawl shawm shawn shaws shays sheaf sheal shear sheas sheds sheen sheep sheer sheet sheik shelf shell shend shent sheol sherd shewn shews shied shiel shier shies shift shill shily shims shine shins shiny ships shire shirk shirr shirt shist shits shiva shive shivs shlep shoal shoat shock shoed shoer shoes shogs shoji shone shook shool shoon shoos shoot shops shore shorl shorn short shote shots shott shout shove shown shows showy shoyu shred shrew shris shrub shrug shtik shuck shuln shuls shuns shunt shush shute shuts shyer shyly sials sibbs sibyl sices sicko sicks sided sides sidle siege sieur sieve sifts sighs sight sigil sigma signs siker sikes silds silex silks silky sills silly silos silts silty silva simar simas simps since sines sinew singe sings sinhs sinks sinus siped sipes sired siree siren sires sirra sirup sisal sises sissy sitar sited sites situp situs siver sixes sixmo sixte sixth sixty sizar sized sizer sizes skags skald skate skats skean skeed skeen skees skeet skegs skein skelm skelp skene skeps skews skids skied skier skies skiey skiff skill skimo skimp skims skink skins skint skips skirl skirr skirt skite skits skive skoal skosh skuas skulk skull skunk skyed skyey slabs slack slags slain slake slams slang slank slant slaps slash slate slats slaty slave slaws slays sleds sleek sleep sleet slept slews slice slick slide slier slily slime slims slimy sling slink slipe slips slipt slits slobs sloes slogs sloid slojd sloop slope slops slosh sloth slots slows sloyd slubs slued slues sluff slugs slump slums slung slunk slurb slurp slurs slush sluts slyer slyly slype smack small smalt smarm smart smash smaze smear smeek smell smelt smerk smews smile smirk smite smith smock smogs smoke smoky smolt smote smuts snack snafu snags snail snake snaky snaps snare snark snarl snash snath snaws sneak sneap sneck sneds sneer snell snibs snick snide sniff snipe snips snits snobs snogs snood snook snool snoop snoot snore snort snots snout snows snowy snubs snuck snuff snugs snyes soaks soaps soapy soars soave sober socko socks socle sodas soddy sodic sodom sofar sofas softa softs softy soggy soils sojas sokes sokol solan solar soldi soldo soled solei soles solid solon solos solum solus solve somas sonar sonde sones songs sonic sonly sonny sonsy sooey sooks sooth soots sooty sophs sophy sopor soppy soras sorbs sords sorel sorer sores sorgo sorns sorry sorts sorus soths sotol sough souks souls sound soups soupy sours souse south sowar sowed sower soyas soyuz sozin space spacy spade spado spaed spaes spahi spail spait spake spale spall spang spank spans spare spark spars spasm spate spats spawn spays speak spean spear speck specs speed speel speer speil speir spell spelt spend spent sperm spews spica spice spick spics spicy spied spiel spier spies spiff spike spiks spiky spile spill spilt spine spins spiny spire spirt spiry spite spits spitz spivs splat splay split spode spoil spoke spoof spook spool spoon spoor spore sport spots spout sprag sprat spray spree sprig sprit sprue sprug spuds spued spues spume spumy spunk spurn spurs spurt sputa squab squad squat squaw squeg squib squid stabs stack stade staff stage stags stagy staid staig stain stair stake stale stalk stall stamp stand stane stang stank staph stare stark stars start stash state stats stave stays stead steak steal steam steed steek steel steep steer stein stela stele stems steno steps stere stern stets stews stich stick stied sties stiff stile still stilt stime stimy sting stink stint stipe stirk stirp stirs stoae stoai stoas stoat stobs stock stogy stoic stoke stole stoma stomp stone stony stood stook stool stoop stope stops stopt store stork storm story stoss stoup stour stout stove stowp stows strap straw stray strep strew stria strip strop strow stroy strum strut stubs stuck studs study stuff stull stump stums stung stunk stuns stunt stupa stupe sturt styed styes style styli stymy suave subah subas suber sucks sucre sudds sudor sudsy suede suers suets suety sugar sughs suing suint suite suits sulci sulfa sulfo sulks sulky sully sulus sumac summa sumos sumps sunna sunns sunny sunup super supes supra surah sural suras surds surer surfs surfy surge surgy surly surra sushi sutra sutta swabs swage swags swail swain swale swami swamp swamy swang swank swans swaps sward sware swarf swarm swart swash swath swats sways swear sweat swede sweep sweer sweet swell swept swift swigs swill swims swine swing swink swipe swirl swish swiss swith swive swobs swoon swoop swops sword swore sworn swots swoun swung sycee syces sykes sylis sylph sylva synch syncs synod synth syphs syren syrup sysop tabby taber tabes tabid tabla table taboo tabor tabun tabus taces tacet tache tachs tacit tacks tacky tacos tacts taels taffy tafia tahrs taiga tails tains taint tajes taken taker takes takin talar talas talcs taler tales talks talky tally talon taluk talus tamal tamed tamer tames tamis tammy tamps tango tangs tangy tanka tanks tansy tanto tapas taped taper tapes tapir tapis tardo tardy tared tares targe tarns taroc tarok taros tarot tarps tarre tarry tarsi tarts tarty tasks tasse taste tasty tatar tater tates tatty taunt taupe tauts tawed tawer tawie tawny tawse taxed taxer taxes taxis taxon taxus tazza tazze teach teaks teals teams tears teary tease teats techy tecta teddy teels teems teens teeny teeth teffs tegua teiid teind telae teles telex telia telic tells telly teloi telos tempi tempo temps tempt tench tends tenet tenia tenon tenor tense tenth tents tenty tepal tepas tepee tepid tepoy terai terce terga terms terne terns terra terry terse tesla testa tests testy teths tetra teuch teugh tewed texas texts thack thane thank tharm thaws thebe theca theft thegn thein their theme thens there therm these theta thews thewy thick thief thigh thill thine thing think thins thiol third thirl thole thong thorn thoro thorp those thous thraw three threw thrip throb throe throw thrum thuds thugs thuja thumb thump thunk thurl thuya thyme thymi thymy tiara tibia tical ticks tidal tided tides tiers tiffs tiger tight tigon tikes tikis tilak tilde tiled tiler tiles tills tilth tilts timed timer times timid tinct tinea tined tines tinge tings tinny tints tipis tippy tipsy tired tires tirls tiros titan titer tithe titis title titre titty tizzy toads toady toast today toddy toffs toffy tofts tofus togae togas togue toile toils toits tokay toked token toker tokes tolan tolas toled toles tolls tolus tolyl toman tombs tomes tommy tonal tondi tondo toned toner tones toney tonga tongs tonic tonne tonus tools toons tooth toots topaz toped topee toper topes tophe tophi tophs topic topis topoi topos toque torah toras torch torcs tores toric torii toros torot torse torsi torsk torso torte torts torus total toted totem toter totes touch tough tours touse touts towed towel tower towie towns towny toxic toxin toyed toyer toyon toyos trace track tract trade tragi traik trail train trait tramp trams trank tranq trans traps trapt trash trass trave trawl trays tread treat treed treen trees treks trend tress trets trews treys triac triad trial tribe trice trick tried trier tries trigo trigs trike trill trims trine triol trios tripe trips trite troak trock trode trois troke troll tromp trona trone troop trooz trope troth trots trout trove trows troys truce truck trued truer trues trugs trull truly trump trunk truss trust truth tryma tryst tsade tsadi tsars tsked tsuba tubae tubal tubas tubby tubed tuber tubes tucks tufas tuffs tufts tufty tules tulip tulle tumid tummy tumor tumps tunas tuned tuner tunes tungs tunic tunny tupik tuque turbo turds turfs turfy turks turns turps tushy tusks tutee tutor tutti tutty tutus tuxes tuyer twaes twain twang twats tweak tweed tween tweet twerp twice twier twigs twill twine twins twiny twirl twirp twist twits twixt twyer tyees tyers tying tykes tyned tynes typal typed types typey typic typos typps tyred tyres tyros tythe tzars udder uhlan ukase ulama ulans ulcer ulema ulnad ulnae ulnar ulnas ulpan ultra ulvas umbel umber umbos umbra umiac umiak umiaq umped unais unapt unarm unary unaus unban unbar unbid unbox uncap uncia uncle uncos uncoy uncus uncut undee under undid undue unfed unfit unfix ungot unhat unhip unify union unite units unity unlay unled unlet unlit unman unmet unmew unmix unpeg unpen unpin unrig unrip unsay unset unsew unsex untie until unwed unwit unwon unzip upbow upbye updos updry upend uplit upped upper upset uraei urare urari urase urate urban urbia ureal ureas uredo ureic urged urger urges urial urine ursae usage users usher using usnea usque usual usurp usury uteri utile utter uveal uveas uvula vacua vagal vague vagus vails vairs vakil vales valet valid valor valse value valve vamps vanda vaned vanes vangs vapid vapor varas varia varix varna varus varve vasal vases vasts vasty vatic vatus vault vaunt veals vealy veena veeps veers veery vegan vegie veils veins veiny velar velds veldt velum venae venal vends venge venin venom vents venue verbs verge verse verso verst verts vertu verve vesta vests vetch vexed vexer vexes vexil vials viand vibes vicar viced vices vichy video viers views viewy vigas vigil vigor viler villa villi vills vimen vinal vinas vinca vined vines vinic vinos vinyl viola viols viper viral vireo vires virga virid virls virtu virus visas vised vises visit visor vista vitae vital vitta vivas vivid vixen vizir vizor vocal voces vodka vodun vogie vogue voice voids voila voile volar voled voles volta volte volti volts volva vomer vomit voted voter votes vouch vowed vowel vower vroom vrouw vrows vuggs vuggy vughs vulgo vulva vying wacke wacko wacks wacky waddy waded wader wades wadis wafer waffs wafts waged wager wages wagon wahoo waifs wails wains wairs waist waits waive waked waken waker wakes waled waler wales walks walla walls wally waltz wames wamus wands waned wanes waney wanly wants wards wared wares warks warms warns warps warts warty washy wasps waspy waste wasts watap watch water watts waugh wauks wauls waved waver waves wavey wawls waxed waxen waxer waxes weald weals weans wears weary weave webby weber wecht wedel wedge wedgy weeds weedy weeks weens weeny weeps weepy weest weets wefts weigh weird weirs wekas welch welds wells welly welsh welts wench wends wenny wests wetly whack whale whamo whams whang whaps wharf whats whaup wheal wheat wheel wheen wheep whelk whelm whelp whens where whets whews wheys which whids whiff whigs while whims whine whins whiny whips whipt whirl whirr whirs whish whisk whist white whits whity whizz whole whomp whoof whoop whops whore whorl whort whose whoso whump wicks widdy widen wider wides widow width wield wifed wifes wifty wigan wiggy wight wilco wilds wiled wiles wills willy wilts wimps wimpy wince winch winds windy wined wines winey wings wingy winks winos winze wiped wiper wipes wired wirer wires wirra wised wiser wises wisha wisps wispy wists witan witch wited wites withe withy witty wived wiver wives wizen wizes woads woald wodge woful woken wolds wolfs woman wombs womby women wonks wonky wonts woods woody wooed wooer woofs wools wooly woops woosh woozy words wordy works world worms wormy worry worse worst worth worts would wound woven wowed wrack wrang wraps wrapt wrath wreak wreck wrens wrest wrick wried wrier wries wring wrist write writs wrong wrote wroth wrung wryer wryly wurst wussy wyled wyles wynds wynns wyted wytes xebec xenia xenic xenon xeric xerox xerus xylan xylem xylol xylyl xysti xysts yacht yacks yaffs yager yagis yahoo yaird yamen yamun yangs yanks yapok yapon yards yarer yarns yauds yauld yaups yawed yawls yawns yawps yeans yearn years yeast yecch yechs yechy yeggs yelks yells yelps yenta yente yerba yerks yeses yetis yetts yeuks yeuky yield yikes yills yince yipes yirds yirrs yirth ylems yobbo yocks yodel yodhs yodle yogas yogee yoghs yogic yogin yogis yoked yokel yokes yolks yolky yomim yonic yonis yores young yourn yours youse youth yowed yowes yowie yowls yuans yucas yucca yucch yucks yucky yugas yulan yules yummy yupon yurta yurts zaire zamia zanza zappy zarfs zaxes zayin zazen zeals zebec zebra zebus zeins zerks zeros zests zesty zetas zibet zilch zills zincs zincy zineb zings zingy zinky zippy ziram zitis zizit zlote zloty zoeae zoeal zoeas zombi zonal zoned zoner zones zonks zooid zooks zooms zoons zooty zoril zoris zowie zymes",qy="about above actor adapt admit adopt adult after again agent agree ahead alarm album alert alike alive allow alone along alter amaze among anger angle angry ankle apart apple apply arena argue arise armor array arrow aside asset avoid awake award aware badly baker basic basin basis beach beard beast begin being belly below bench berry birth black blade blame blank blast blaze bleed blend bless blind block blood bloom board boast bonus books boost booth bound brain brake brand brave bread break breed brick bride brief bring broad brown brush build built bunch burst buyer cabin cable cakes candy cares carry carve cases catch cause cents chain chair chalk charm chart chase cheap cheat check cheek cheer chess chest chief child chill choir chunk civil claim class clean clear clerk click cliff climb clock close cloth cloud coach coast coins color cooks couch could count court cover crack craft crane crash crazy cream crime crisp cross crowd crown crush curve cycle daily dance dealt death debut delay depth devil diary dirty doors doubt dozen draft drain drama drank dream dress dried drift drill drink drive drown eagle early earth eight elbow elder elect empty enemy enjoy enter entry equal error essay event every exact exist extra faces facts faint fairy faith false fancy farms fault feast fence fever fiber field fifth fifty fight final fires first flags flame flash fleet flesh float flock flood floor flour fluid focus force forth forty forum found frame fraud fresh front frost fruit funny games ghost giant gifts girls given glass globe glory goals grace grade grain grand grant grape graph grasp grass grave great green greet grief grill grind gross group grown guard guess guest guide habit hands happy harsh heart heavy hedge hence honey honor horse hotel hours house human humor hurry ideal ideas image imply index inner input irony issue ivory jelly joint judge juice juicy kings knife knock known label labor lakes lamps lands large laser later laugh layer learn lease least leave legal lemon level light limit linen lines lists liver local logic loose lover lower loyal lucky lunch magic major maker march match maybe mayor meant medal media melon mercy merit metal meter might minor minus mixed model money month moons moral motor mount mouse mouth movie music naive names nerve never newly night noble noise north notes novel nurse ocean offer often olive onion opera orbit order other ought outer owner paint panel panic paper party pasta patch paths pause peace pearl pears phase phone photo piano piece pilot pitch pizza place plain plane plans plant plate plays plaza point polar pools pound power press price pride prime print prior prize proof proud prove pulse punch pupil queen quest quick quiet quite quote radar radio rains raise rally ranch range rapid ratio reach react ready realm rebel refer relax reply rider ridge rifle right rigid rings rival river roads roast robot rocky rooms rough round route royal rules rural salad sauce scale scare scene scope score scout screw seats sense serve seven shade shake shall shape share sharp sheep sheet shelf shell shift shine ships shirt shock shoot shops shore short shout sight signs silly since sixth sixty skill skirt sleep slice slide small smart smell smile smoke snake solar solid solve songs sorry sound south space spare speak speed spell spend spice spike spine spite split spoke sport squad stack staff stage stair stake stamp stand stare stars start state steak steam steel steep steer stick stiff still stock stone stood stops store storm story stove strap straw strip stuck study stuff style sugar suite sunny super sweat sweet swept swift swing sword table tales taste teach teams tenth tests thank their theme there these thick thief thing think third those three threw throw thumb tiger tight timer times tired title toast today token tooth topic torch total touch tough tower trace track trade trail train trait treat trees trend trial tribe trick tried tries troop truck truly trunk trust truth tulip twice twist uncle under union unite unity until upper upset urban usage usual valid value vapor vault venue verse video vigor virus visit vital vivid vocal voice voter wagon waist walls waste watch water weigh weird whale wheat wheel where which while white whole whose width wings woman words works world worry worse worst worth would wound write wrong yacht years young youth zebra",Yy={about:"Approximately, or concerning",above:"Higher than; overhead",actor:"Performs on stage or screen",adapt:"Adjust to new conditions",admit:"Confess; let in",adopt:"Take in as your own child or pet",adult:"Grown-up person",after:"Following; later than",again:"One more time",agent:"Spy, or someone who acts for you",agree:"Say yes; see eye to eye",ahead:"In front; forward",alarm:"Wakes you with a buzz",album:"Collection of songs or photos",alert:"Wide awake and watchful",alike:"Similar; just the same",alive:"Living; not dead",allow:"Let; permit",alone:"By yourself",along:"Together with; forward",alter:"Change a little",amaze:"Fill with wonder",among:"In the middle of a group",anger:"Rage; being very mad",angle:"Corner shape, like 90 degrees",angry:"Very mad",ankle:"Joint between foot and leg",apart:"Separated; in pieces",apple:"Fruit that keeps the doctor away",apply:"Put on, or ask for a job",arena:"Big stadium for sports",argue:"Quarrel; disagree loudly",arise:"Get up; come about",armor:"Knight's metal protection",array:"Neat display or arrangement",arrow:"Shot from a bow",aside:"To one side",asset:"Something valuable you own",avoid:"Steer clear of",awake:"Not asleep",award:"Prize or trophy",aware:"Knowing about something",badly:"In a poor way",baker:"Makes bread and pastries",basic:"Simple; at the foundation",basin:"Wide bowl for washing",basis:"Foundation or main reason",beach:"Sandy shore by the sea",beard:"Hair on a man's chin",beast:"Wild animal; a brute",begin:"Start",being:"Living creature; existing",belly:"Tummy",below:"Under; beneath",bench:"Park seat for several people",berry:"Small fruit, like a blue one",birth:"Coming into the world",black:"Color of coal",blade:"Sharp edge of a knife",blame:"Say someone is at fault",blank:"Empty, with nothing written",blast:"Big explosion",blaze:"Large, bright fire",bleed:"Lose red fluid from a cut",blend:"Mix together smoothly",bless:"Grant holy favor to",blind:"Unable to see",block:"Chunk, like a toy cube",blood:"Red fluid in your veins",bloom:"Flower opening up",board:"Flat plank, or get on a train",boast:"Brag",bonus:"Extra reward",books:"Things you read, more than one",boost:"Give a lift or a push up",booth:"Small stall or phone cubicle",bound:"Tied up; headed for",brain:"Thinking organ in your head",brake:"Car part that makes it stop",brand:"Company's name on a product",brave:"Not afraid",bread:"Sliced loaf for toast",break:"Snap in two; rest time",breed:"Kind of dog; to raise young",brick:"Red block used in walls",bride:"Woman at her wedding",brief:"Short",bring:"Carry here",broad:"Wide",brown:"Color of chocolate",brush:"Used for hair or painting",build:"Construct",built:"Constructed, past tense",bunch:"Cluster, like grapes",burst:"Pop open suddenly",buyer:"Person who purchases",cabin:"Small log house in the woods",cable:"Thick wire or rope",cakes:"Birthday treats, more than one",candy:"Sweet treat on Halloween",cares:"Worries or looks after, he/she form",carry:"Hold and move along",carve:"Cut a turkey or a pumpkin",cases:"Boxes or lawsuits, more than one",catch:"Grab a ball",cause:"Reason something happens",cents:"Pennies and nickels",chain:"Linked metal rings",chair:"Seat with a back",chalk:"Teacher's writing stick",charm:"Appeal, or lucky trinket",chart:"Graph or table of data",chase:"Run after",cheap:"Low in price",cheat:"Break the rules to win",check:"Look over; bank slip",cheek:"Side of the face",cheer:"Shout for the team",chess:"Game with kings and pawns",chest:"Torso front, or treasure box",chief:"Head leader",child:"Young kid",chill:"Cool down; slight cold",choir:"Group that sings together",chunk:"Thick piece",civil:"Polite; of citizens",claim:"Say something is true",class:"Group of students",clean:"Not dirty",clear:"Easy to see through",clerk:"Store worker at the counter",click:"Mouse sound",cliff:"Steep rock edge",climb:"Go up a mountain",clock:"Tells time on a wall",close:"Shut; near",cloth:"Fabric",cloud:"Fluffy white thing in the sky",coach:"Team trainer",coast:"Land by the sea; glide",coins:"Metal money pieces",color:"Red, blue or green",cooks:"Chefs, or prepares meals",couch:"Sofa",could:"Was able to, or might",count:"Say one, two, three",court:"Where tennis is played",cover:"Lid; put over",crack:"Thin split in a wall",craft:"Skill, or a boat",crane:"Tall bird, or a lifting machine",crash:"Loud smash-up",crazy:"Wild; out of your mind",cream:"Rich milk topping",crime:"Law-breaking act",crisp:"Fresh and crunchy",cross:"Angry; X-shaped symbol",crowd:"Large group of people",crown:"King's headwear",crush:"Squash flat",curve:"Bend in the road",cycle:"Ride a bike; repeating loop",daily:"Every day",dance:"Move to music",dealt:"Handed out cards",death:"End of life",debut:"First public appearance",delay:"Make late",depth:"How deep something is",devil:"Satan",diary:"Private daily journal",dirty:"Not clean",doors:"Openings you walk through",doubt:"Not be sure",dozen:"Twelve",draft:"First rough version",drain:"Sink's outlet",drama:"Serious play or show",drank:"Sipped a glass of water",dream:"Seen while asleep",dress:"Gown",dried:"Made without moisture",drift:"Float slowly along",drill:"Tool that bores holes",drink:"Sip something",drive:"Steer a car",drown:"Sink in water",eagle:"Big bird of prey",early:"Ahead of time",earth:"Our planet",eight:"Number after seven",elbow:"Arm joint",elder:"Older person",elect:"Choose by vote",empty:"Holding nothing",enemy:"Foe",enjoy:"Take pleasure in",enter:"Go in",entry:"Way in",equal:"Same in amount",error:"Mistake",essay:"Short school composition",event:"Happening, like a party",every:"Each one",exact:"Precisely right",exist:"Be real",extra:"More than needed",faces:"Fronts of heads, more than one",facts:"True things, more than one",faint:"Pass out; barely seen",fairy:"Tiny winged magical being",faith:"Strong belief",false:"Not true",fancy:"Fine and decorated",farms:"Places with barns and crops",fault:"Blame; defect",feast:"Big, lavish meal",fence:"Yard barrier",fever:"High body temperature",fiber:"Thread; roughage in food",field:"Open grassy area",fifth:"Number five in line",fifty:"Half of one hundred",fight:"Brawl",final:"Last",fires:"Blazes, more than one",first:"Number one in line",flags:"Banners on poles",flame:"Burning part of a fire",flash:"Quick burst of light",fleet:"Group of ships",flesh:"Meat of the body",float:"Stay on top of water",flock:"Group of sheep or birds",flood:"Too much water on land",floor:"You walk on it indoors",flour:"Ground wheat for baking",fluid:"Liquid",focus:"Concentrate on",force:"Push or strength",forth:"Onward, as in back and ___",forty:"Four tens",forum:"Place for discussion",found:"Discovered",frame:"Border around a picture",fraud:"Scam; cheat",fresh:"Newly made",front:"Opposite of back",frost:"Icy coating on grass",fruit:"Apple or pear",funny:"Makes you laugh",games:"Chess and tag, for example",ghost:"Spooky spirit",giant:"Huge being in fairy tales",gifts:"Presents, more than one",girls:"Young females, more than one",given:"Handed over",glass:"See-through window material",globe:"Round model of Earth",glory:"Great fame and honor",goals:"Things scored in soccer",grace:"Elegant movement",grade:"A, B or C mark",grain:"Wheat or rice kernel",grand:"Very impressive",grant:"Give or allow",grape:"Wine fruit",graph:"Chart with lines or bars",grasp:"Hold tightly; understand",grass:"Green lawn cover",grave:"Burial spot",great:"Wonderful",green:"Color of grass",greet:"Say hello to",grief:"Deep sorrow",grill:"Backyard BBQ cooker",grind:"Crush into powder",gross:"Disgusting",group:"Team or bunch",grown:"Fully matured",guard:"Protect; sentry",guess:"Take a stab at an answer",guest:"Visitor at your home",guide:"Leader of a tour",habit:"Regular practice",hands:"You have two, with fingers",happy:"Feeling joyful",harsh:"Rough and severe",heart:"Pumps blood",heavy:"Hard to lift",hedge:"Row of bushes",hence:"For that reason",honey:"Sweet bee product",honor:"Great respect",horse:"Animal you can ride",hotel:"Place to stay on a trip",hours:"Sixty minutes each",house:"Where a family lives",human:"Person",humor:"Funniness",hurry:"Rush",ideal:"Perfect",ideas:"Thoughts, more than one",image:"Picture",imply:"Hint at without saying",index:"Alphabetical list in a book",inner:"Inside",input:"What you type in",irony:"Opposite of what's expected",issue:"Topic; magazine edition",ivory:"Elephant tusk material",jelly:"Wobbly fruit spread",joint:"Knee or elbow",judge:"Court official",juice:"Orange drink",juicy:"Full of tasty liquid",kings:"Male rulers, more than one",knife:"Cutting tool at dinner",knock:"Rap on the door",known:"Familiar; recognized",label:"Tag on clothes",labor:"Hard work",lakes:"Inland bodies of water",lamps:"Light fixtures on tables",lands:"Touches down",large:"Big",laser:"Focused beam of light",later:"After a while",laugh:"Ha ha ha",layer:"One level in a cake",learn:"Gain knowledge",lease:"Rent contract",least:"Smallest amount",leave:"Go away",legal:"Allowed by law",lemon:"Sour yellow fruit",level:"Flat; a floor in a game",light:"Not heavy",limit:"Maximum allowed",linen:"Fabric from flax",lines:"Straight marks",lists:"Grocery notes, more than one",liver:"Organ that filters blood",local:"Nearby",logic:"Reasoning",loose:"Not tight",lover:"Sweetheart",lower:"Move down",loyal:"Faithful",lucky:"Having good fortune",lunch:"Midday meal",magic:"Wizard's tricks",major:"Very important; army rank",maker:"One who creates",march:"Walk in step; spring month",match:"Fire starter; pair",maybe:"Perhaps",mayor:"City leader",meant:"Intended",medal:"Olympic award",media:"News and press",melon:"Big juicy summer fruit",mercy:"Kindness to the defeated",merit:"Worth or value",metal:"Iron or steel",meter:"Basic unit of length",might:"Strength; could",minor:"Small; not an adult",minus:"Take away sign",mixed:"Blended together",model:"Small copy; runway worker",money:"Cash",month:"May or June",moons:"Satellites of planets",moral:"Lesson of a story",motor:"Engine",mount:"Climb up on",mouse:"Small rodent; computer tool",mouth:"You eat with it",movie:"Film at the cinema",music:"Songs and tunes",naive:"Innocent and trusting",names:"What you call people",nerve:"Bundle that carries signals",never:"Not ever",newly:"Just recently",night:"When the moon is out",noble:"Of high rank; honorable",noise:"Loud sound",north:"Up on a map",notes:"Short written messages",novel:"Long book of fiction",nurse:"Hospital caregiver",ocean:"Vast salty water",offer:"Propose; bid",often:"Many times",olive:"Pizza topping, green or black",onion:"Makes you cry when cut",opera:"Sung drama",orbit:"Path around a planet",order:"Command; sequence",other:"Different one",ought:"Should",outer:"Outside",owner:"One who possesses it",paint:"Brush on a wall",panel:"Flat board section",panic:"Sudden fear",paper:"Write on it",party:"Fun gathering",pasta:"Spaghetti or penne",patch:"Fix a hole",paths:"Trails, more than one",pause:"Brief stop",peace:"Calm; no war",pearl:"Gem from an oyster",pears:"Green fruits, more than one",phase:"Stage in a process",phone:"Call on it",photo:"Picture from a camera",piano:"Keys and hammers instrument",piece:"Part of a whole",pilot:"Flies a jet",pitch:"Throw a baseball",pizza:"Cheesy Italian pie",place:"Put down; location",plain:"Simple; flat land",plane:"Flies in the sky",plans:"Ideas for the future",plant:"Grows in soil",plate:"Dinner dish",plays:"Acts on stage, or has fun",plaza:"Open town square",point:"Sharp tip; aim a finger",polar:"Of the North or South Pole",pools:"Places to swim",pound:"Hit hard; sixteen ounces",power:"Strength; electricity",press:"Push down on",price:"Cost tag",pride:"Group of lions; self-respect",prime:"Best; like the number seven",print:"Put ink on paper",prior:"Earlier",prize:"Reward for winning",proof:"Evidence",proud:"Pleased with an achievement",prove:"Show to be true",pulse:"Heartbeat you can feel",punch:"Strike with a fist",pupil:"Student; part of the eye",queen:"Female ruler",quest:"Hero's long search",quick:"Fast",quiet:"Not loud",quite:"Fairly; rather",quote:"Repeat someone's words",radar:"Plane-tracking system",radio:"Listen to songs on it",rains:"Falls from clouds, more than one",raise:"Lift up",rally:"Big public gathering",ranch:"Big cattle farm",range:"Stove; span of values",rapid:"Very fast",ratio:"Comparison of two numbers",reach:"Stretch out to touch",react:"Respond to something",ready:"Prepared",realm:"Kingdom",rebel:"One who fights authority",refer:"Point to; mention",relax:"Take it easy",reply:"Answer back",rider:"One on a horse or bike",ridge:"Long mountain top",rifle:"Long gun",right:"Correct; opposite of left",rigid:"Stiff; not bending",rings:"Wedding bands, more than one",rival:"Competitor",river:"Flowing stream to the sea",roads:"Cars drive on them",roast:"Cook in the oven",robot:"Metal machine helper",rocky:"Full of stones",rooms:"Spaces in a house",rough:"Not smooth",round:"Shaped like a ball",route:"Path to a place",royal:"Fit for a king",rules:"Game guidelines",rural:"Of the countryside",salad:"Bowl of leafy greens",sauce:"Goes on pasta",scale:"Weighs you; fish skin",scare:"Frighten",scene:"Part of a play or movie",scope:"Range, or a rifle sight",score:"Points in a game",scout:"Look around ahead of the group",screw:"Twisted fastener",seats:"Chairs, more than one",sense:"Sight or smell",serve:"Dish out food",seven:"Number after six",shade:"Cool shadowy spot",shake:"Wiggle; milk drink",shall:"Will, in formal talk",shape:"Circle or square",share:"Give some to others",sharp:"Pointy and cutting",sheep:"Woolly farm animal",sheet:"Bed cover",shelf:"Book holder on a wall",shell:"Snail's home",shift:"Move; work period",shine:"Glow brightly",ships:"Large sea vessels",shirt:"Top worn with buttons",shock:"Big surprise",shoot:"Fire; take a photo",shops:"Stores, more than one",shore:"Land by the water",short:"Not tall",shout:"Yell loudly",sight:"Ability to see",signs:"Road posts with words",silly:"Goofy",since:"From then until now",sixth:"Number six in line",sixty:"Six tens",skill:"Ability",skirt:"Garment from waist down",sleep:"Rest at night",slice:"Thin piece of cake",slide:"Playground fun",small:"Tiny",smart:"Clever",smell:"Use your nose",smile:"Happy face curve",smoke:"Rises from a fire",snake:"Slithering reptile",solar:"Of the sun",solid:"Not liquid or gas",solve:"Figure out a puzzle",songs:"Tunes you sing",sorry:"Apologetic",sound:"What you hear",south:"Down on a map",space:"Where the stars are",spare:"Extra; save from harm",speak:"Talk",speed:"How fast you go",spell:"Say letters in order; magic charm",spend:"Use your money",spice:"Pepper or cinnamon",spike:"Sharp point",spine:"Backbone",spite:"Mean feeling to hurt",split:"Break in two",spoke:"Talked; bike wheel rod",sport:"Soccer or tennis",squad:"Small team",stack:"Neat pile",staff:"Workers; musical lines",stage:"Where actors perform",stair:"One step of a flight",stake:"Pointed post; wager",stamp:"Goes on an envelope",stand:"Rise to your feet",stare:"Look at long and hard",stars:"Twinkle in the night sky",start:"Begin",state:"Texas or Ohio",steak:"Grilled beef cut",steam:"Hot water vapor",steel:"Strong iron alloy",steep:"Sharply sloped",steer:"Guide a car",stick:"Twig; glue",stiff:"Hard to bend",still:"Not moving",stock:"Shares in a company",stone:"Rock",stood:"Was on your feet",stops:"Ends moving, more than one",store:"Place to shop",storm:"Thunder and lightning",story:"Tale",stove:"Cooking appliance",strap:"Band on a bag",straw:"Sip through it",strip:"Long narrow piece",stuck:"Unable to move free",study:"Do homework",stuff:"Things",style:"Fashion",sugar:"Sweet white crystals",suite:"Set of hotel rooms",sunny:"Bright with daylight",super:"Great; excellent",sweat:"Perspiration",sweet:"Sugary",swept:"Cleaned with a broom",swift:"Quick",swing:"Playground seat on chains",sword:"Blade for a knight",table:"Dinner furniture",tales:"Stories, more than one",taste:"Flavor on the tongue",teach:"Instruct students",teams:"Groups that play together",tenth:"Number ten in line",tests:"School exams",thank:"Say you are grateful to",their:"Belonging to them",theme:"Main idea",there:"Not here",these:"Those ones near us",thick:"Not thin",thief:"One who steals",thing:"An object",think:"Use your brain",third:"Number three in line",those:"The ones over there",three:"Number after two",threw:"Tossed a ball",throw:"Toss",thumb:"Short, fat finger",tiger:"Striped big cat",tight:"Snug; not loose",timer:"Counts down the minutes",times:"Multiplication sign, or hours",tired:"Sleepy",title:"Name of a book",toast:"Browned bread slice",today:"This very day",token:"Coin for an arcade",tooth:"Chewing part in your mouth",topic:"Subject",torch:"Flaming stick",total:"Sum",touch:"Feel with your fingers",tough:"Hard to chew; strong",tower:"Tall narrow building",trace:"Faint sign left behind",track:"Path for a train",trade:"Swap",trail:"Hiking path",train:"Choo-choo on rails",trait:"Personal quality",treat:"Special goodie",trees:"Tall plants with leaves",trend:"Current fashion",trial:"Court case",tribe:"Group of people with one culture",trick:"Magician's act",tried:"Made an attempt",tries:"Attempts, more than one",troop:"Group of soldiers",truck:"Big hauling vehicle",truly:"Sincerely",trunk:"Elephant's nose",trust:"Rely on someone",truth:"Opposite of a lie",tulip:"Spring bulb flower",twice:"Two times",twist:"Turn and wind",uncle:"Your parent's brother",under:"Beneath",union:"Joining; labor group",unite:"Come together",unity:"Being as one",until:"Up to the time of",upper:"Higher",upset:"Sad or tip over",urban:"Of the city",usage:"How a word is used",usual:"Normal",valid:"Legally acceptable",value:"Worth",vapor:"Mist or steam",vault:"Bank's safe room",venue:"Place for an event",verse:"Poem line",video:"Moving pictures",vigor:"Energy and strength",virus:"Germ that gives you a cold",visit:"Drop in on",vital:"Absolutely necessary",vivid:"Bright and lively",vocal:"Of the voice",voice:"What you speak with",voter:"One who casts a ballot",wagon:"Cart with four wheels",waist:"Middle of the body",walls:"Room dividers",waste:"Trash; use badly",watch:"Wrist timepiece",water:"H2O",weigh:"Find how heavy",weird:"Strange",whale:"Huge sea mammal",wheat:"Grain for flour",wheel:"Round part on a car",where:"Asking about a place",which:"Asking about a choice",while:"During; short time",white:"Color of snow",whole:"Entire",whose:"Asking who owns",width:"How wide",wings:"Birds fly with them",woman:"Adult female",words:"Letters that make meaning",works:"Does a job",world:"The whole globe",worry:"Fret",worse:"More bad",worst:"Most bad",worth:"Value",would:"Past form of will",wound:"Injury; coiled up",write:"Put pen to paper",wrong:"Incorrect",yacht:"Fancy sailboat",years:"Twelve months each",young:"Not old",youth:"Early years of life",zebra:"Striped horse-like animal"},Rr=qy.split(" "),Yn=new Set(jy.split(" "));Rr.forEach(i=>Yn.add(i));const _n={a:1,b:3,c:3,d:2,e:1,f:4,g:2,h:4,i:1,j:8,k:5,l:1,m:3,n:1,o:1,p:3,q:10,r:1,s:1,t:1,u:1,v:4,w:4,x:8,y:4,z:10},rc="aaaaaaaaabbccddddeeeeeeeeeeeeffgggghhiiiiiiiiijkllllmmnnnnnnooooooooppqrrrrrrssssttttttuuuuvvwwxyyz",Ms=6;function Cr(i){const e=Math.max(0,Math.floor(i));return{extraDecoys:Math.min(e,3),lookalikes:e>=2?Math.min(e-1,3):0,maxPlays:e<2?6:e<4?5:4,maxHints:e<3?2:e<6?1:0,hintCost:Math.min(20+10*e,60),freeHint:e<3?"full":e<6?"letter":"none"}}function To(i){let e=1779033703^i.length;for(let n=0;n<i.length;n++)e=Math.imul(e^i.charCodeAt(n),3432918353),e=e<<13|e>>>19;let t=e>>>0;return()=>{t|=0,t=t+1831565813|0;let n=Math.imul(t^t>>>15,1|t);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}function Ao(i,e){const t=i.slice();for(let n=t.length-1;n>0;n--){const s=Math.floor(e()*(n+1));[t[n],t[s]]=[t[s],t[n]]}return t}function $y(i,e=Ms){return Array.from({length:e},()=>{let t=!1;return Array.from({length:5},()=>{const n=i();return n<.6?null:n<.82?"DL":n<.93?"TL":t?"DL":(t=!0,"DW")})})}function ac(i,e=5,t,n=0,s={}){const r=Cr(n),a=To(i+"|"+e+"|"+r.extraDecoys),o=Rr[Math.floor(a()*Rr.length)],l=t&&/^[a-z]{5}$/.test(t)?t:o,c=[];for(;c.length<e+r.extraDecoys;)c.push(rc[Math.floor(a()*rc.length)]);for(let d=0;d<r.lookalikes;d++)c[d]=l[Math.floor(a()*5)];const h=Ao([...l,...c],a).map((d,g)=>({id:g,ch:d})),u=$y(a,s.rows),f=r.freeHint==="full"?n_(l):r.freeHint==="letter"?`It starts with ${l[0].toUpperCase()}.`:null;return{secret:l,rack:h,pm:u,guesses:[],cur:[],score:0,over:!1,won:!1,message:f?"Spell a 5-letter word. Free hint below.":"Spell a 5-letter word.",tone:"",hints:0,clue:f,reveals:[],level:n,maxPlays:r.maxPlays,maxHints:r.maxHints,hintCost:r.hintCost,pending:null,rejectedAt:-1e9}}const Ro=(i,e)=>i.rack.find(t=>t.id===e),eh=i=>i.cur.map(e=>Ro(i,e).ch).join("");function Ky(i,e){const t=Array(5).fill("miss"),n={};for(let s=0;s<5;s++)i[s]===e[s]?t[s]="hit":n[e[s]]=(n[e[s]]||0)+1;for(let s=0;s<5;s++)t[s]!=="hit"&&n[i[s]]>0&&(t[s]="near",n[i[s]]--);return t}function Co(i,e){let t=0,n=!1;for(let s=0;s<5;s++){let r=_n[i[s]];e[s]==="DL"&&(r*=2),e[s]==="TL"&&(r*=3),e[s]==="DW"&&(n=!0),t+=r}return n?t*2:t}function Zy(i){const e={},t={miss:0,near:1,hit:2};for(const n of i.guesses)for(let s=0;s<5;s++){const r=n.word[s],a=n.res[s];a==="miss"?!i.secret.includes(r)&&!(r in e)&&(e[r]="miss"):(!(r in e)||t[a]>t[e[r]])&&(e[r]=a)}return e}function th(i,e){i.over||i.cur.length>=5||i.cur.includes(e)||(i.cur.push(e),i.message="",i.tone="",i.pending=null)}function Jy(i,e){const t=i.rack.find(n=>n.ch===e&&!i.cur.includes(n.id));t&&th(i,t.id)}function oc(i){i.cur.pop(),i.message="",i.tone="",i.pending=null}function Qy(i){i.cur=[],i.message="",i.tone="",i.pending=null}function e_(i){i.rack=Ao(i.rack,Math.random)}function t_(i,e,t=i.guesses.length){if(i.over||i.cur.length!==5)return null;const n=eh(i),s=Yn.has(n);if(!s&&i.pending!==n)return i.pending=n,i.rejectedAt=e,i.tone="bad",i.message=`${n.toUpperCase()} isn't a word. PLAY again to try it anyway (0 points), or CLEAR.`,null;const r={word:n,res:Ky(n,i.secret),pts:s?Co(n,i.pm[t]):0,at:e};i.guesses.push(r),i.score+=r.pts,i.cur=[],i.pending=null;const a=i.maxPlays-i.guesses.length;if(n===i.secret){const o=30*a;i.score+=o,i.over=i.won=!0,i.tone="good",i.message=`Solved! ${r.pts}${o?` + ${o} for plays to spare`:""}.`}else a===0?(i.over=!0,i.tone="bad",i.message=`Out of plays. It was ${i.secret.toUpperCase()}.`):(i.message=`${n.toUpperCase()} ${s?`scores ${r.pts}`:"was a probe: 0 points"}. ${a} play${a>1?"s":""} left.`,i.tone="");return r}const n_=i=>Yy[i]??`It starts with ${i[0].toUpperCase()}.`;function i_(i){if(i.over)return null;if(i.hints>=i.maxHints)return i.message=i.maxHints?"No more hints for this puzzle.":"No hints at this level.",i.tone="bad",null;const e=[0,1,2,3,4].filter(s=>!i.reveals.includes(s)),t=e[Math.floor(Math.random()*e.length)];i.reveals.push(t);const n=i.hintCost;return i.message=`Letter ${t+1} is ${i.secret[t].toUpperCase()} (−${n} points).`,i.hints++,i.score-=n,i.tone="",{pos:t,letter:i.secret[t],cost:n}}const $={bg:"#120826",empty:"#1e1042",text:"#f2e9ff",dim:"#9d8fc8",good:"#9ff5c7",bad:"#ff8fb0",wood:"#f1dcb0",woodEdge:"#c29a5b",ink:"#2b1b3a",hit:"#27c9a0",hitEdge:"#169378",near:"#f5b83d",nearEdge:"#b8821f",miss:"#3b2f63",missEdge:"#2a2147",DL:"#15667f",TL:"#3b3bb8",DW:"#a3226b"},ge="'Bricolage Grotesque', system-ui, sans-serif",s_={wood:[$.wood,$.woodEdge,$.ink],hit:[$.hit,$.hitEdge,"#fff"],near:[$.near,$.nearEdge,"#2a1d05"],miss:[$.miss,$.missEdge,"#c9bfe6"]};function lt(i,e,t,n,s,r){i.beginPath(),i.roundRect(e,t,n,s,r)}function on(i,e,t,n,s,r,a,o,l={}){const[c,h,u]=s_[o];i.save(),i.globalAlpha=l.alpha??1;const f=l.scaleY??1;i.translate(e+n/2,t+s/2),i.scale(1,Math.max(.001,f)),i.translate(-(e+n/2),-(t+s/2)),l.glow&&(i.shadowColor=c,i.shadowBlur=10),i.fillStyle=h,lt(i,e,t+3,n,s-3,6),i.fill(),i.shadowBlur=0,i.fillStyle=c,lt(i,e,t,n,s-4,6),i.fill(),i.fillStyle=u,i.textAlign="center",i.textBaseline="middle",i.font=`800 ${Math.round(s*.5)}px ${ge}`,i.fillText(r.toUpperCase(),e+n/2,t+(s-4)/2+1),i.font=`700 ${Math.max(8,Math.round(s*.2))}px ${ge}`,i.textAlign="right",i.textBaseline="alphabetic",i.fillText(String(a),e+n-5,t+s-9),i.restore()}function r_(i,e){const t=i.getContext("2d");if(!t)return null;const n=i.width/e,s=i.height/e;return t.setTransform(1,0,0,1,0,0),t.clearRect(0,0,i.width,i.height),t.setTransform(e,0,0,e,0,0),t.fillStyle=$.bg,t.fillRect(0,0,n,s),{ctx:t,W:n,H:s}}const Cn=16,Xe=56,pn=8,ga=Cn*2+5*Xe+4*pn,a_=Cn+Ms*Xe+(Ms-1)*pn+84,nh=90,ih=360,sh=450;function o_(i,e,t,n){for(let r=0;r<Ms;r++){const a=Cn+r*(Xe+pn),o=e.guesses[r],l=r>=e.maxPlays,c=r===e.guesses.length&&!e.over&&!l;if(l){for(let u=0;u<5;u++){const f=Cn+u*(Xe+pn);i.fillStyle="#0c0620",lt(i,f,a,Xe,Xe,6),i.fill(),i.save(),lt(i,f,a,Xe,Xe,6),i.clip(),i.strokeStyle="#2a1850",i.lineWidth=2;for(let d=-Xe;d<Xe;d+=10)i.beginPath(),i.moveTo(f+d,a+Xe),i.lineTo(f+d+Xe,a),i.stroke();i.restore()}continue}const h=c?(t-e.rejectedAt)/sh:2;i.save(),h>=0&&h<1&&i.translate(Math.sin(h*46)*6*(1-h),0);for(let u=0;u<5;u++){const f=Cn+u*(Xe+pn),d=e.pm[r][u];if(i.fillStyle=d?$[d]:$.empty,lt(i,f,a,Xe,Xe,6),i.fill(),o){const g=(t-o.at-u*nh)/ih,y=o.word[u];g<0?on(i,f,a,Xe,Xe,y,_n[y],"wood"):g<1?on(i,f,a,Xe,Xe,y,_n[y],g<.5?"wood":o.res[u],{scaleY:Math.abs(Math.cos(Math.PI*g))}):on(i,f,a,Xe,Xe,y,_n[y],o.res[u],{glow:n&&o.res[u]==="hit"})}else if(c&&e.cur[u]!==void 0){const g=Ro(e,e.cur[u]).ch;on(i,f,a,Xe,Xe,g,_n[g],"wood")}(o||c&&e.cur[u]!==void 0)&&d?(i.fillStyle=$[d],lt(i,f+3,a+3,20,12,3),i.fill(),i.fillStyle="#fff",i.font=`700 8px ${ge}`,i.textAlign="center",i.textBaseline="middle",i.fillText(d,f+13,a+9.5)):!o&&!(c&&e.cur[u]!==void 0)&&d&&(i.fillStyle="#fff",i.globalAlpha=.9,i.font=`700 10px ${ge}`,i.textAlign="center",i.textBaseline="alphabetic",i.fillText(d,f+Xe/2,a+Xe-8),i.globalAlpha=1)}c&&e.pending&&(i.strokeStyle=$.bad,i.lineWidth=3,lt(i,Cn-4,a-4,5*Xe+4*pn+8,Xe+8,9),i.stroke()),i.restore()}if(!e.over)for(const r of e.reveals){const a=Cn+r*(Xe+pn),o=Cn+e.guesses.length*(Xe+pn);e.cur[r]===void 0&&(i.strokeStyle=$.good,i.lineWidth=2,i.setLineDash([5,4]),lt(i,a+1,o+1,Xe-2,Xe-2,6),i.stroke(),i.setLineDash([]),i.fillStyle=$.good,i.globalAlpha=.55,i.font=`800 28px ${ge}`,i.textAlign="center",i.textBaseline="middle",i.fillText(e.secret[r].toUpperCase(),a+Xe/2,o+Xe/2+1),i.globalAlpha=1)}const s=Cn+Ms*(Xe+pn)-pn+26;i.textAlign="center",i.textBaseline="middle",i.font=`500 14px ${ge}`,i.fillStyle=e.tone==="good"?$.good:e.tone==="bad"?$.bad:$.dim,i.fillText(e.message,ga/2,s),e.clue&&(i.fillStyle=$.wood,i.font=`500 13px ${ge}`,i.fillText(`Hint: ${e.clue}`,ga/2,s+26)),!e.over&&e.hints<e.maxHints&&(i.fillStyle=$.dim,i.globalAlpha=.7,i.font=`500 12px ${ge}`,i.fillText(`Still stuck? HINT reveals a letter (−${e.hintCost}).`,ga/2,s+46),i.globalAlpha=1)}const l_=(i,e)=>i.guesses.some(t=>e-t.at<4*nh+ih+40)||e-i.rejectedAt<sh+40,rh=344,c_=800,mn=18,h_={x:mn,y:c_-mn-40,w:rh-2*mn,h:40};function u_(i,e,t){const n=[];let s="";for(const r of e.split(" ")){const a=s?`${s} ${r}`:r;i.measureText(a).width>t&&s?(n.push(s),s=r):s=a}return s&&n.push(s),n}function d_(i,e,t={}){let n=mn;const s=l=>{i.fillStyle=$.wood,i.font=`800 13px ${ge}`,i.textAlign="left",i.textBaseline="alphabetic",i.fillText(l,mn,n+12),n+=22},r=(l,c=$.text)=>{i.fillStyle=c,i.font=`500 13px ${ge}`,i.textAlign="left",i.textBaseline="alphabetic";for(const h of u_(i,l,rh-2*mn))i.fillText(h,mn,n+12),n+=18;n+=8};i.fillStyle=$.text,i.font=`800 24px ${ge}`,i.textAlign="left",i.textBaseline="alphabetic",i.fillText("How to win",mn,n+22),n+=38,s("THE GOAL"),r("A secret 5-letter word is hiding in your rack, and in today’s news: it is the blank in one of the headlines under IN THE NEWS. The rack holds its five letters plus extras that are NOT in it. Find it before you run out of plays."),s("EACH PLAY"),r("Tap tiles (or type) to spell a 5-letter word from the rack, then press PLAY. Every tile comes back coloured:");const a=[["S","hit","right letter, right spot"],["T","near","in the word, wrong spot"],["Z","miss","not in the word"]];for(const[l,c,h]of a)on(i,mn,n,30,30,l,1,c),i.fillStyle=$.text,i.font=`500 13px ${ge}`,i.textAlign="left",i.textBaseline="middle",i.fillText(h,mn+42,n+14),n+=36;if(n+=4,r("Use the colours to narrow it down. All five green wins. Not a word? PLAY again to try it anyway: it scores 0, but you still see the colours."),s("POINTS"),r("Every play scores its tile values, like Scrabble. Premium squares are scattered at random across the board, and your word scores on the row you play it: DL doubles a letter, TL triples it, DW doubles the word. Win early for +30 per unused play."),s("STUCK?"),r("You start with a free hint under the board. HINT reveals a letter in its spot and costs points, which come off your score.",$.good),s("EVERY ROUND IS HARDER"),r("A bigger rack, fewer plays, a weaker free hint, and hints that cost more and run out.",$.near),t.start===!1)return n;const o=h_;return i.fillStyle=$.wood,lt(i,o.x,o.y,o.w,o.h,8),i.fill(),i.fillStyle=$.ink,i.font=`800 14px ${ge}`,i.textAlign="center",i.textBaseline="middle",i.fillText("START PLAYING",o.x+o.w/2,o.y+o.h/2+1),n}async function f_(i=new Date,e=4500,t=fetch){const n=i.getUTCFullYear(),s=String(i.getUTCMonth()+1).padStart(2,"0"),r=String(i.getUTCDate()).padStart(2,"0"),a=new AbortController,o=setTimeout(()=>a.abort(),e);try{const l=await t(`https://en.wikipedia.org/api/rest_v1/feed/featured/${n}/${s}/${r}`,{signal:a.signal,headers:{Accept:"application/json"}});if(!l.ok)throw new Error(`news feed HTTP ${l.status}`);return p_(await l.json())}finally{clearTimeout(o)}}function p_(i){const e=i==null?void 0:i.news;if(!Array.isArray(e))throw new Error("news feed has no stories");const t=e.map(n=>ah(typeof(n==null?void 0:n.story)=="string"?n.story:"")).filter(n=>n.length>12);if(!t.length)throw new Error("news feed has no usable stories");return t}function ah(i){return i.replace(/<[^>]*>/g,"").replace(/&nbsp;/g," ").replace(/&amp;/g,"&").replace(/&quot;/g,'"').replace(/&#0?39;|&apos;/g,"'").replace(/&lt;/g,"<").replace(/&gt;/g,">").replace(/&#(\d+);/g,(e,t)=>String.fromCharCode(Number(t))).replace(/\s+/g," ").replace(/\s+([,.;:!?])/g,"$1").trim()}const oh=new Set("about above after again their there these those where which while would could other under until since still might shall every being among along often first third whose whom whole today three seven eight its than then them they were what when will with have from into over also each both such very least large small early later newly other others times years month weeks right going taken makes made".split(" "));function m_(i,e){const t=new Set,n=[];return i.forEach((s,r)=>{for(const a of s.match(/[A-Za-z]+/g)??[]){if(a.length!==5)continue;const o=a.toLowerCase();t.has(o)||oh.has(o)||!e.has(o)||(t.add(o),n.push({word:o,story:r}))}}),n}function Po(i,e){return i.replace(new RegExp(`\\b${e}\\b`,"gi"),"_____")}function lc(i,e,t=15){const n=new RegExp(`\\b${e}\\b`,"i").exec(i);if(!n)return"";const s=n.index+e.length;let r=Math.max(0,n.index-t),a=Math.min(i.length,s+t);if(r>0){const o=i.indexOf(" ",r);o>=0&&o<n.index&&(r=o+1)}if(a<i.length){const o=i.lastIndexOf(" ",a);o>s&&(a=o)}return`${r>0?"…":""}${Po(i.slice(r,a),e)}${a<i.length?"…":""}`}const ya=344,dn=16;function cc(i,e,t){const n=[];let s="";for(const r of e.split(" ")){const a=s?`${s} ${r}`:r;i.measureText(a).width>t&&s?(n.push(s),s=r):s=a}return s&&n.push(s),n}function g_(i,e,t){let n=dn;if(i.textBaseline="alphabetic",i.textAlign="left",i.fillStyle=$.wood,i.font=`800 13px ${ge}`,i.fillText("TODAY’S HEADLINES",dn,n+12),n+=24,!e.stories.length){i.fillStyle=$.dim,i.font=`500 13px ${ge}`;for(const s of cc(i,e.status,ya-2*dn))i.fillText(s,dn,n+13),n+=19;return}i.fillStyle=$.dim,i.font=`500 12px ${ge}`,i.fillText(e.story<0?"Today’s news (this puzzle is from the word list).":e.over?e.won?"Solved: here is where the word came from.":"Out of plays: here is where the word came from.":"The secret word is the blank in one of these.",dn,n+10),n+=24,e.stories.forEach((s,r)=>{const a=r===e.story;i.font=`${a?600:500} 13px ${ge}`;const o=a?e.over?s:Po(s,e.secret):s,l=cc(i,o,ya-2*dn-14),c=l.length*18;a&&(i.fillStyle=e.over?e.won?$.hit:$.bad:$.near,i.fillRect(dn,n+1,3,c)),l.forEach((h,u)=>{i.fillStyle=a?$.text:$.dim,i.fillText(h,dn+12,n+13+u*18)}),a&&e.over&&(i.fillStyle=e.won?$.good:$.bad,i.font=`800 12px ${ge}`,i.fillText(e.secret.toUpperCase(),ya-dn-i.measureText(e.secret.toUpperCase()).width,n+13+l.length*18+2),n+=18),n+=c+12}),i.fillStyle=$.dim,i.globalAlpha=.6,i.font=`500 10px ${ge}`,i.fillText("via Wikipedia · In the news",dn,t-10),i.globalAlpha=1}const hi=16,dr=8,hc=36,uc=344;function lh(i){const e=i.rack.length,t=Math.ceil(e/2),n=Math.min(56,Math.floor((uc-2*hi-(t-1)*dr)/t)),s=i.rack.map((h,u)=>({id:h.id,x:hi+u%t*(n+dr),y:hi+Math.floor(u/t)*(n+dr),w:n,h:n})),r=hi+2*n+dr+14,a=6,o=(uc-2*hi-4*a)/5,c=["play","undo","clear","shuffle","hint"].map((h,u)=>({name:h,x:hi+u*(o+a),y:r,w:o,h:hc}));return{tiles:s,btns:c,height:r+hc+hi}}function y_(i,e,t){const n=lh(e),s=Zy(e);for(const a of n.tiles){const o=e.rack.find(h=>h.id===a.id).ch,l=s[o]??"wood",c=e.cur.includes(a.id);on(i,a.x,a.y-(t===`t${a.id}`?3:0),a.w,a.h,o,_n[o],l,{alpha:c?.22:1})}const r={play:e.over?"NEW":e.pending?"ANYWAY":"PLAY",undo:"UNDO",clear:"CLEAR",shuffle:"SHUFFLE",hint:"HINT"};for(const a of n.btns){const o=a.name==="play"?e.over||e.cur.length===5:a.name==="shuffle"?!e.over:a.name==="hint"?!e.over&&e.hints<e.maxHints:!e.over&&e.cur.length>0,l=a.name==="play";i.globalAlpha=o?1:.35,i.fillStyle=l?$.wood:t===a.name&&o?"#4a2d8c":"#2e1a63",lt(i,a.x,a.y,a.w,a.h,8),i.fill(),i.fillStyle=l?$.ink:$.text,i.font=`700 11px ${ge}`,i.textAlign="center",i.textBaseline="middle",i.fillText(r[a.name],a.x+a.w/2,a.y+a.h/2+1),i.globalAlpha=1}}function __(i,e,t){const n=lh(i);for(const s of n.tiles)if(e>=s.x&&e<=s.x+s.w&&t>=s.y&&t<=s.y+s.h&&!i.cur.includes(s.id)&&!i.over)return{type:"tile",id:s.id};for(const s of n.btns)if(e>=s.x&&e<=s.x+s.w&&t>=s.y&&t<=s.y+s.h)return{type:"btn",name:s.name};return null}const v_=i=>i?i.type==="tile"?`t${i.id}`:i.name:null,Qe=360,b_=800,Yt=56,dc=52,ps=8,x_=240,fn=[{id:"play",label:"PLAY"},{id:"score",label:"SCORE"},{id:"plays",label:"PLAYS"},{id:"news",label:"IN THE NEWS"},{id:"rules",label:"RULES"}],_a=[{cmd:"play",label:"Play"},{cmd:"score",label:"Score"},{cmd:"plays",label:"Plays"},{cmd:"news",label:"In the news"},{cmd:"rules",label:"Rules"},{cmd:"maximize",label:"Maximize",gap:!0},{cmd:"view",label:"Reset view"},{cmd:"new",label:"New puzzle"},{cmd:"restart",label:"Restart game"}],fc=(i,e,t)=>e>=i.x&&e<=i.x+i.w&&t>=i.y&&t<=i.y+i.h,w_=i=>i<.5?4*i*i*i:1-Math.pow(-2*i+2,3)/2;function S_(i,e,t={}){var le;const n=t.height??b_,s=n-Yt-dc,r=((le=t.play)==null?void 0:le.height)??a_;let a=()=>{},o=0,l=0,c=null,h=null,u=null;const f={start:4,play:3},d={x:24,y:s-68,w:Qe-48,h:52};let g=null;const y={x:Qe-232,y:Yt-2,w:224,h:_a.length*44+16},m={x:24,y:170,w:Qe-48,h:340};function p(){if(c==="menu")return _a.map((B,ne)=>({id:"m:"+B.cmd,x:y.x+6,y:y.y+8+ne*44+(B.gap,0),w:y.w-12,h:44}));if(c==="result")return[{id:"r:again",x:m.x+16,y:m.y+m.h-64,w:m.w-32-96,h:48},{id:"r:close",x:m.x+m.w-16-88,y:m.y+m.h-64,w:88,h:48}];const w=[{id:"chip",x:10,y:8,w:150,h:40},{id:"menu",x:Qe-54,y:8,w:46,h:40},{id:"prev",x:10,y:Yt+s+6,w:64,h:40},{id:"next",x:Qe-74,y:Yt+s+6,w:64,h:40}];return fn.forEach((B,ne)=>w.push({id:"dot:"+ne,x:Qe/2-fn.length*14+ne*28,y:Yt+s+28,w:28,h:22})),u&&l===f[u]&&!g&&w.push({id:"cta",x:d.x,y:Yt+d.y,w:d.w,h:d.h}),l===1&&w.push({id:"b:new",x:24,y:Yt+s-116,w:Qe-48,h:44},{id:"b:restart",x:24,y:Yt+s-60,w:Qe-48,h:44}),w}const M=Yt+r;function T(w,B){for(const ne of p())if(fc(ne,w,B))return{id:ne.id};if(c==="menu"&&!fc({...y},w,B))return{id:"backdrop"};if(c)return null;if(l===0&&!g){const ne=__(i.game,w-ps,B-M);if(ne)return{id:"rack:"+v_(ne),rack:ne}}return null}const v=(w,B,ne,oe={})=>{w.globalAlpha=oe.dim?.35:1,w.fillStyle=oe.primary?oe.hot?"#f8e8c4":$.wood:oe.hot?"#4a2d8c":"#2e1a63",lt(w,B.x,B.y,B.w,B.h,10),w.fill(),w.fillStyle=oe.primary?$.ink:$.text,w.font=`700 13px ${ge}`,w.textAlign="center",w.textBaseline="middle",w.fillText(ne,B.x+B.w/2,B.y+B.h/2+1),w.globalAlpha=1},O=(w,B,ne,oe)=>{w.strokeStyle=$.text,w.lineWidth=3,w.lineCap="round",w.lineJoin="round",w.beginPath(),w.moveTo(B-oe*5,ne-9),w.lineTo(B+oe*5,ne),w.lineTo(B-oe*5,ne+9),w.stroke()},R=(w,B,ne)=>{const oe=[];let U="";for(const ee of B.split(" ")){const ce=U?`${U} ${ee}`:ee;w.measureText(ce).width>ne&&U?(oe.push(U),U=ee):U=ce}return U&&oe.push(U),oe};function A(w){const B=i.game,ne=h;w.fillStyle=ne==="chip"?"#2a1860":"#1e1042",lt(w,10,8,150,40,12),w.fill(),w.textAlign="left",w.textBaseline="alphabetic",w.fillStyle=$.dim,w.font=`700 9px ${ge}`,w.fillText("SCORE",20,21),w.fillStyle=B.score<0?$.bad:B.won?$.good:"#ffd0f4",w.font=`800 24px ${ge}`,w.fillText(String(B.score),20,43),w.fillStyle=$.text,w.font=`700 12px ${ge}`,w.fillText(`ROUND ${i.round}`,90,25),w.fillStyle=$.dim,w.font=`500 11px ${ge}`,w.fillText(`Total ${i.banked+B.score}`,90,41),w.fillStyle=$.dim,w.font=`500 11px ${ge}`,w.textAlign="right",w.fillText(`Play ${Math.min(B.guesses.length+(B.over?0:1),B.maxPlays)} of ${B.maxPlays}`,Qe-64,31),w.fillStyle=ne==="menu"||c==="menu"?"#4a2d8c":"#2e1a63",lt(w,Qe-54,8,46,40,12),w.fill(),w.fillStyle=$.text;for(const oe of[-10,0,10])w.beginPath(),w.arc(Qe-31+oe,28,2.6,0,7),w.fill()}function P(w){const B=Yt+s;w.fillStyle="#0e0720",w.fillRect(0,B,Qe,dc),w.fillStyle="#2a1850",w.fillRect(0,B,Qe,1);for(const[ne,oe]of[["prev",-1],["next",1]]){const U=p().find(ee=>ee.id===ne)??{x:ne==="prev"?10:Qe-74,y:B+6,w:64,h:40};w.fillStyle=h===ne?"#4a2d8c":"#2e1a63",lt(w,U.x,U.y,U.w,U.h,12),w.fill(),O(w,U.x+U.w/2,U.y+U.h/2,oe)}w.fillStyle=$.text,w.font=`800 12px ${ge}`,w.textAlign="center",w.textBaseline="alphabetic",w.fillText(fn[l].label,Qe/2,B+20),fn.forEach((ne,oe)=>{const U=Qe/2-fn.length*14+oe*28+14;w.fillStyle=oe===l?"#ff5ccb":h==="dot:"+oe?"#9d8fc8":"#4a2b86",w.beginPath(),w.arc(U,B+39,oe===l?4.5:3.5,0,7),w.fill()})}function S(w,B,ne,oe){x(w,B,ne,oe),u&&f[u]===B&&C(w)}function x(w,B,ne,oe){const U=i.game;if(B===0)w.save(),w.translate(ps,0),t.play?t.play.draw(w,ne,oe):o_(w,U,ne,oe),w.restore(),w.save(),w.translate(ps,r),y_(w,U,h!=null&&h.startsWith("rack:")?h.slice(5):null),w.restore();else if(B===1){const ee=U.level,ce=Cr(ee),te=Cr(ee+1);w.textBaseline="alphabetic",w.textAlign="left",w.fillStyle=$.dim,w.font=`700 11px ${ge}`,w.fillText("SCORE THIS ROUND",24,34),w.fillStyle=U.score<0?$.bad:U.won?$.good:"#ffd0f4",w.font=`800 72px ${ge}`,w.fillText(String(U.score),24,108),w.fillStyle=$.text,w.font=`700 15px ${ge}`,w.fillText(`Total ${i.banked+U.score}  ·  Round ${i.round}`,24,140);const _e=(nt,Be,ct,F=!1)=>{w.fillStyle=$.dim,w.font=`500 13px ${ge}`,w.textAlign="left",w.fillText(Be,24,nt),w.fillStyle=F?$.near:$.text,w.font=`600 13px ${ge}`,w.textAlign="right",w.fillText(ct,Qe-24,nt),w.textAlign="left"};w.fillStyle=$.wood,w.font=`800 12px ${ge}`,w.fillText("THIS ROUND",24,184),_e(208,"Play",`${Math.min(U.guesses.length+(U.over?0:1),U.maxPlays)} of ${U.maxPlays}`),_e(230,"Hints used",U.maxHints?`${U.hints} of ${U.maxHints}  (−${U.hintCost} each)`:"none at this level"),_e(252,"Rack",`${U.rack.length} tiles`),_e(274,"Free hint",ce.freeHint==="full"?"full clue":ce.freeHint==="letter"?"first letter":"none"),w.fillStyle=$.wood,w.font=`800 12px ${ge}`,w.fillText("NEXT ROUND IS HARDER",24,322),_e(346,"Rack",`${U.rack.length-ce.extraDecoys+te.extraDecoys} tiles`,te.extraDecoys>ce.extraDecoys),_e(368,"Plays",`${te.maxPlays}`,te.maxPlays<ce.maxPlays),_e(390,"Hints",te.maxHints?`${te.maxHints} × −${te.hintCost}`:"none",te.maxHints<ce.maxHints||te.hintCost>ce.hintCost),_e(412,"Free hint",te.freeHint==="full"?"full clue":te.freeHint==="letter"?"first letter":"none",te.freeHint!==ce.freeHint);const Ce={x:24,y:s-116,w:Qe-48,h:44},De={x:24,y:s-60,w:Qe-48,h:44};v(w,Ce,"NEW PUZZLE",{primary:!0,hot:h==="b:new"}),v(w,De,"RESTART GAME",{hot:h==="b:restart"})}else if(B===2){w.textBaseline="alphabetic",w.textAlign="left",w.fillStyle=$.wood,w.font=`800 13px ${ge}`,w.fillText("THE PLAYS",20,30);const ee=Math.floor((s-60)/20),ce=i.entries.slice(-ee);ce.length||(w.fillStyle=$.dim,w.font=`500 13px ${ge}`,w.fillText("Nothing yet. Your plays and hints show up here.",20,62)),ce.forEach((te,_e)=>{const Ce=62+_e*20;w.fillStyle=$.dim,w.font=`600 11px ${ge}`,w.fillText(typeof te.ts=="number"?`#${te.ts}`:te.ts,20,Ce),w.fillStyle=te.level==="success"?$.good:te.level==="error"?$.bad:te.level==="warn"?$.near:te.level==="debug"?$.dim:$.text,w.font=`500 13px ${ge}`;const De=te.text.length>38?te.text.slice(0,37)+"…":te.text;w.fillText(De,64,Ce)})}else if(B===3){w.save(),w.translate(ps,0);const ee=u==="play"?s-70:s;t.news?t.news(w,i,ee):g_(w,{stories:[...i.stories],story:i.story,secret:U.secret,over:U.over,won:U.won,status:i.newsStatus},ee)}else w.save(),w.translate(ps,0),t.rules?t.rules(w):d_(w,!1,{start:!1}),w.restore()}function C(w){const B=d,ne=h==="cta";w.fillStyle=ne?"#f8e8c4":$.wood,w.shadowColor="#ff5ccb",w.shadowBlur=14,lt(w,B.x,B.y,B.w,B.h,14),w.fill(),w.shadowBlur=0,w.fillStyle=$.ink,w.font=`800 18px ${ge}`,w.textAlign="center",w.textBaseline="middle",w.fillText(u==="start"?"START":"PLAY",B.x+B.w/2,B.y+B.h/2+1)}function Y(w){if(c)if(w.fillStyle="rgba(8,3,20,0.62)",w.fillRect(0,0,Qe,n),c==="menu"){const B=y;w.fillStyle="#12062a",lt(w,B.x,B.y,B.w,B.h,14),w.fill(),w.strokeStyle="#7a3fd0",w.lineWidth=1.5,w.stroke(),_a.forEach((ne,oe)=>{const U=B.y+8+oe*44;h==="m:"+ne.cmd&&(w.fillStyle="#2e1a63",lt(w,B.x+6,U,B.w-12,44,8),w.fill()),ne.gap&&(w.fillStyle="#3a2370",w.fillRect(B.x+14,U,B.w-28,1)),w.fillStyle=$.text,w.font=`600 14px ${ge}`,w.textAlign="left",w.textBaseline="middle",w.fillText(ne.label,B.x+20,U+23),ne.cmd===fn[l].id&&(w.fillStyle="#ff5ccb",w.beginPath(),w.arc(B.x+B.w-22,U+22,4,0,7),w.fill())})}else{const B=m,ne=i.game;w.fillStyle="#12062a",lt(w,B.x,B.y,B.w,B.h,18),w.fill(),w.strokeStyle=ne.won?$.hit:"#ff5ccb",w.lineWidth=2,w.stroke(),w.textAlign="center",w.textBaseline="alphabetic",w.fillStyle=ne.won?$.good:$.bad,w.font=`800 24px ${ge}`,w.fillText(ne.won?"SOLVED!":"OUT OF PLAYS",Qe/2,B.y+44);const oe=40,U=Qe/2-(5*oe+4*6)/2;for(let te=0;te<5;te++)on(w,U+te*(oe+6),B.y+62,oe,oe,ne.secret[te],1,ne.won?"hit":"near");w.fillStyle=$.text,w.font=`700 15px ${ge}`,w.fillText(`${ne.score} points this round`,Qe/2,B.y+134),w.fillStyle=$.dim,w.font=`500 13px ${ge}`,w.fillText(`Total ${i.banked+ne.score} · Round ${i.round}`,Qe/2,B.y+154),i.story>=0&&i.stories[i.story]?(w.fillStyle=$.wood,w.font=`500 12px ${ge}`,w.textAlign="left",R(w,i.stories[i.story],B.w-40).slice(0,5).forEach((te,_e)=>w.fillText(te,B.x+20,B.y+182+_e*17))):(w.fillStyle=$.dim,w.font=`500 12px ${ge}`,w.textAlign="center",w.fillText(ne.won?"Nicely done. The next round is harder.":"The word is above. Try the next one.",Qe/2,B.y+190));const[ee,ce]=p();v(w,ee,"PLAY AGAIN",{primary:!0,hot:h==="r:again"}),v(w,ce,"CLOSE",{hot:h==="r:close"})}}const L=new Wy({mode:"world",paint:(w,{dpr:B,glow:ne})=>{const oe=r_(w,B);if(!oe)return;const{ctx:U}=oe,ee=performance.now();if(A(U),U.save(),U.beginPath(),U.rect(0,Yt,Qe,s),U.clip(),U.translate(0,Yt),g){const ce=Math.min(1,(ee-g.t0)/x_),te=w_(ce),_e=g.to>g.from?1:-1;U.save(),U.translate(-_e*te*Qe,0),S(U,g.from,ee,ne),U.restore(),U.save(),U.translate(_e*(1-te)*Qe,0),S(U,g.to,ee,ne),U.restore(),ce>=1&&(g=null)}else S(U,l,ee,ne);U.restore(),P(U),Y(U)}}),z=()=>{var w;return!!g||l===0&&((w=t.play)!=null&&w.animating?t.play.animating():l_(i.game,performance.now()))},K=()=>{a(),o=z()?requestAnimationFrame(K):0},q=()=>{a(),!o&&z()&&(o=requestAnimationFrame(K))},j=Xy(L,Qe,n,{attach:w=>{a=w},dispose:()=>{cancelAnimationFrame(o),a=()=>{},L.dispose()}}),W=(w,B=!1)=>{const ne=(w%fn.length+fn.length)%fn.length;ne===l&&!g||(B||matchMedia("(prefers-reduced-motion: reduce)").matches?(g=null,l=ne):(g={from:l,to:ne,t0:performance.now()},l=ne),q())};return j.goto=W,j.next=()=>W(l+1),j.prev=()=>W(l-1),j.open=w=>{c=w,q()},j.close=()=>{c=null,q()},j.redraw=q,j.setCta=w=>{u=w,q()},j.pressCta=()=>{var B;if(!u||c||l!==f[u])return!1;const w=u;return(B=e.onCta)==null||B.call(e,w),!0},Object.defineProperty(j,"cta",{get:()=>u}),Object.defineProperty(j,"page",{get:()=>l}),Object.defineProperty(j,"popup",{get:()=>c}),j.pointer=w=>{if(w.kind==="wheel")return e.onZoom(w.deltaY),null;if(w.kind==="leave")return h&&(h=null,q()),null;if(w.x<0)return null;const B=T(w.x,w.y),ne=(B==null?void 0:B.id)??null;if(w.kind==="move")return ne!==h&&(h=ne,q()),ne&&ne!=="backdrop"?"pointer":null;if(w.kind!=="click"||!B)return null;const oe=B.id;return B.rack?(e.onRack(B.rack),"pointer"):oe==="backdrop"?(j.close(),null):oe==="cta"?(j.pressCta(),"pointer"):oe==="chip"?(W(1),"pointer"):oe==="menu"?(j.open("menu"),"pointer"):oe==="prev"?(j.prev(),"pointer"):oe==="next"?(j.next(),"pointer"):oe.startsWith("dot:")?(W(Number(oe.slice(4))),"pointer"):oe==="b:new"?(e.onMenu("new"),"pointer"):oe==="b:restart"?(e.onMenu("restart"),"pointer"):oe.startsWith("m:")?(j.close(),e.onMenu(oe.slice(2)),"pointer"):oe==="r:again"?(j.close(),e.onAgain(),"pointer"):oe==="r:close"?(j.close(),"pointer"):null},j}const M_=["January","February","March","April","May","June","July","August","September","October","November","December"],ko=i=>`${i.getUTCFullYear()}-${String(i.getUTCMonth()+1).padStart(2,"0")}-${String(i.getUTCDate()).padStart(2,"0")}`,E_=(i,e)=>new Date(i.getTime()-e*864e5),Do=i=>i.replace(/\s+/g," ").trim();async function Lo(i,e){const t=new AbortController,n=setTimeout(()=>t.abort(),i.timeoutMs);try{const s=await i.doFetch(e,{signal:t.signal,headers:{Accept:"application/json"}});if(!s.ok)throw new Error(`${e}: HTTP ${s.status}`);return await s.json()}finally{clearTimeout(n)}}function Ir(i){const e=/(?:\b[A-Z]|\b(?:Mr|Mrs|Ms|Dr|St|Sen|Rep|Gov|Gen|Col|Lt|Sgt|Prof|Jr|Sr|vs|No|Inc|Ltd|Co|Corp|Mt|Ft))\.$/,t=[];for(const n of i.split(new RegExp('(?<=[.!?])\\s+(?=["“‘(\\[]?[A-Z0-9])'))){const s=t[t.length-1];s!==void 0&&e.test(s)?t[t.length-1]=`${s} ${n}`:t.push(n)}return t.map(Do).filter(Boolean)}const ch=(i,e)=>Ir(i).slice(0,e).join(" ").trim()||i.trim();function hh(i,e){const t=i==null?void 0:i.news;if(!Array.isArray(t))return[];const n=[];return t.forEach((s,r)=>{const a=ah(typeof(s==null?void 0:s.story)=="string"?s.story:"");if(a.length<12)return;const o=(s.links??[]).map(l=>typeof(l==null?void 0:l.extract)=="string"?Do(l.extract):"").filter(Boolean).map(l=>ch(l,2));n.push({id:`itn:${e}:${r}`,source:"In the news",date:e,headline:a,text:[a,...o].join(" ")})}),n}const T_={name:"Wikipedia In the news",async fetch(i){const e=i.now,t=await Lo(i,`https://en.wikipedia.org/api/rest_v1/feed/featured/${e.getUTCFullYear()}/${String(e.getUTCMonth()+1).padStart(2,"0")}/${String(e.getUTCDate()).padStart(2,"0")}`);return hh(t,ko(e))}};function uh(i,e){const t=new DOMParser().parseFromString(i,"text/html"),n=[];return t.querySelectorAll("li").forEach(s=>{if(s.querySelector("ul, ol, li"))return;s.querySelectorAll("a").forEach(o=>{/^\s*\(.*\)\s*$/.test(o.textContent??"")&&o.remove()});let r=Do((s.textContent??"").replace(/\[\d+\]/g,""));for(let o="";o!==r;)o=r,r=r.replace(/\s*\((?:[^()]*)\)\s*$/,"").trim();if(r.length<40)return;const a=ch(r,1)||r;n.push({id:`ce:${e}:${n.length}`,source:"Current events",date:e,headline:a,text:r})}),n}const A_={name:"Wikipedia Current events",async fetch(i){const e=Array.from({length:i.days},(n,s)=>E_(i.now,s));return(await Promise.allSettled(e.map(async n=>{var a;const s=`Portal:Current_events/${n.getUTCFullYear()}_${M_[n.getUTCMonth()]}_${n.getUTCDate()}`,r=await Lo(i,`https://en.wikipedia.org/w/api.php?action=parse&page=${encodeURIComponent(s)}&prop=text&format=json&formatversion=2&origin=*`);return uh(((a=r.parse)==null?void 0:a.text)??"",ko(n))}))).flatMap(n=>n.status==="fulfilled"?n.value:[])}};function R_(i,e){return{name:i,async fetch(t){const n=await Lo(t,e).catch(()=>[]);return(Array.isArray(n)?n:[]).filter(s=>!!s&&typeof s.id=="string"&&typeof s.text=="string"&&typeof s.headline=="string"&&typeof s.date=="string")}}}const C_=[T_,A_],pc="tilewise:stories:v1",P_=30*6e4;async function dh(i={}){const e=i.now??new Date,t=i.cache!==!1;if(t)try{const a=JSON.parse(localStorage.getItem(pc)??"null");if(a&&Date.now()-a.at<P_&&Array.isArray(a.stories)&&a.stories.length)return a.stories}catch{}const n={now:e,days:i.days??6,doFetch:i.doFetch??((...a)=>fetch(...a)),timeoutMs:i.timeoutMs??6e3},r=(await Promise.allSettled((i.providers??C_).map(a=>a.fetch(n)))).flatMap(a=>a.status==="fulfilled"?a.value:[]).sort((a,o)=>a.date<o.date?1:a.date>o.date?-1:0);if(!r.length)throw new Error("no stories from any source");if(t)try{localStorage.setItem(pc,JSON.stringify({at:Date.now(),stories:r}))}catch{}return r}const fh=new Set("found holds state states woman women makes taken takes given gives place point group party shows using human users years times first lines named added going comes became begin begun asked later until after count total level could build times areas major minor early older young".split(" "));function ph(i,e){const t=new Set;for(const n of i.text.match(/[A-Za-z]+/g)??[]){if(n.length!==5)continue;const s=n.toLowerCase();e.has(s)&&!oh.has(s)&&t.add(s)}return[...t]}function mh(i,e){const t=new RegExp(`\\b${e}\\b`,"i");return Ir(i.text).find(n=>t.test(n))??i.headline}function gh(i,e,t=Math.random,n=new Date){const s=new Set,r=new Set;let a=null;const o=ko(n),l=h=>Math.round((Date.parse(o)-Date.parse(h.date))/864e5),c=h=>l(h)<=0?3:l(h)===1?2:1;return{get usedStories(){return s.size},get total(){return i.length},next(){const h=i.map(M=>({s:M,words:ph(M,e).filter(T=>!r.has(T))})).filter(M=>M.words.length),u=h.map(M=>({s:M.s,words:M.words.filter(T=>!fh.has(T))})).filter(M=>M.words.length),f=u.length?u:h;if(!f.length)return null;let d=f.filter(M=>!s.has(M.s.id));d.length||(s.clear(),d=f.filter(M=>M.s.id!==a),d.length||(d=f));const g=d.reduce((M,T)=>M+c(T.s),0);let y=t()*g,m=d[d.length-1];for(const M of d)if(y-=c(M.s),y<0){m=M;break}const p=m.words[Math.floor(t()*m.words.length)];return s.add(m.s.id),r.add(p),a=m.s.id,{story:m.s,word:p,sentence:mh(m.s,p)}}}}function k_(i,e,t,n=()=>{},s={}){const r=Number(i.get("decoys")??5);let a=i.get("seed")??new Date().toISOString().slice(0,10);const o=i.get("news")==="1"||i.get("news")!=="0"&&!i.has("seed"),l=new Date().toISOString().slice(0,10);let c=[],h=[],u=0,f=-1,d=o?"Loading today’s headlines…":"Headlines are off for this fixed puzzle (?seed= / ?news=0).",g=1,y=0,m=0,p=0,M=[],T=null,v=null;const O=!!s.stories;function R(L){v=L,L?(c=[L.sentence],f=0):(c=[],f=-1);const z=ac(a,r,L==null?void 0:L.word,Math.max(0,g-1),{rows:s.rows});return L&&z.level<3&&(z.clue=lc(L.sentence,L.word)||z.clue),z}function A(L){f=L?L.story:-1;const z=ac(a,r,L==null?void 0:L.word,Math.max(0,g-1),{rows:s.rows});return L&&c[L.story]&&z.level<3&&(z.clue=lc(c[L.story],L.word)||z.clue),z}let P=A(void 0);const S=L=>{M=[...M,L]};function x(L=!0){a=`${Date.now()}-${Math.random()}`,L&&(y+=P.score),g++,m=0,p++,P=O?R((T==null?void 0:T.next())??null):A(h.length?h[u++%h.length]:void 0),S({ts:"··",level:"debug",text:`—— round ${g} ——`}),e()}function C(){var K,q;if(P.over){x();return}const L=((K=s.playRow)==null?void 0:K.call(s))??P.guesses.length,z=t_(P,performance.now(),L);if(z){m++;const j=z.pts===0&&!Yn.has(z.word);S({ts:m,level:P.won?"success":P.over?"error":j?"warn":"info",text:`${z.word.toUpperCase()}  ${j?"probe  0":"+"+z.pts}   ${z.res.map(le=>le==="hit"?"■":le==="near"?"◧":"□").join("")}`});const W=(q=s.afterPlay)==null?void 0:q.call(s,z,L);W&&W.bonus&&(P.score+=W.bonus,S({ts:"drop",level:"success",text:W.text})),P.over&&f>=0&&S({ts:m,level:"info",text:`${P.secret.toUpperCase()} — ${c[f]}`}),n(),P.over&&t(P.won?"won":"lost")}e()}const Y={get game(){return P},get entries(){return M},get round(){return g},get serial(){return p},get banked(){return y},get stories(){return c},get story(){return f},get storyInfo(){return v?{story:v.story,sentence:v.sentence,word:v.word}:null},get newsStatus(){return d},act(L){if(L.type==="tile")th(P,L.id);else{if(L.name==="play")return C();if(L.name==="undo")oc(P);else if(L.name==="clear")Qy(P);else if(L.name==="hint"){const z=i_(P);z&&S({ts:"hint",level:"warn",text:`HINT  letter ${z.pos+1} is ${z.letter.toUpperCase()}   −${z.cost}`})}else e_(P)}e()},letter(L){P.over||(Jy(P,L),e())},undo(){oc(P),e()},submit:C,timeout(L){if(P.over)return;const z=P;if(z.cur.length===5){const q=z.cur.map(j=>z.rack.find(W=>W.id===j).ch).join("");Yn.has(q)||(z.pending=q),C();return}z.cur=[],z.pending=null,z.guesses.push({word:"·····",res:["miss","miss","miss","miss","miss"],pts:0,at:performance.now()}),m++,S({ts:m,level:"warn",text:`too slow  row ${L+1} landed empty`});const K=z.maxPlays-z.guesses.length;K<=0?(z.over=!0,z.tone="bad",z.message=`Out of plays. It was ${z.secret.toUpperCase()}.`,f>=0&&S({ts:m,level:"info",text:`${z.secret.toUpperCase()} — ${c[f]}`}),t("lost")):(z.message=`Too slow: the row landed empty. ${K} play${K>1?"s":""} left.`,z.tone="bad"),e()},newPuzzle:x,restart(){M=[],g=0,u=0,y=0,x(!1)},async loadNews(L){if(O){try{const z=await s.stories.load(L);T=gh(z,Yn,s.stories.rng??Math.random),d="",!P.guesses.length&&!P.cur.length&&!P.hints&&(P=R(T.next()))}catch(z){d="Couldn’t reach the news — playing with the built-in word list.",T=null,console.info("tilewise: stories unavailable",z)}e();return}try{c=await f_(new Date,4500,L),h=Ao(m_(c,Yn),To(`news|${l}`)),d="",h.length?!P.guesses.length&&!P.cur.length&&!P.hints&&(P=A(h[u++%h.length])):(d="No usable words in today’s headlines — playing with the built-in word list.",c=[])}catch(z){d="Couldn’t reach today’s headlines — playing with the built-in word list.",c=[],console.info("tilewise2: headlines unavailable",z)}e()}};return o&&Y.loadNews(),Y}const Pt=16,fr=344,va=(i,e,t)=>{const n=[];let s="";for(const r of e.split(" ")){const a=s?`${s} ${r}`:r;i.measureText(a).width>t&&s?(n.push(s),s=r):s=a}return s&&n.push(s),n},D_=["JAN","FEB","MAR","APR","MAY","JUN","JUL","AUG","SEP","OCT","NOV","DEC"],L_=i=>{const[,e,t]=i.split("-").map(Number);return`${t} ${D_[e-1]}`};function U_(i,e,t){const n=e.game,s=e.storyInfo;if(i.textAlign="left",i.textBaseline="alphabetic",!s){i.fillStyle=$.wood,i.font=`800 13px ${ge}`,i.fillText("THE STORY",Pt,Pt+12),i.fillStyle=$.dim,i.font=`500 13px ${ge}`;let d=Pt+38;for(const g of va(i,e.newsStatus||"This puzzle comes from the built-in word list, not from a news story.",fr-2*Pt))i.fillText(g,Pt,d),d+=19;return}const{story:r,sentence:a}=s,o=n.over,l=d=>o?d:Po(d,n.secret);let c=Pt;i.fillStyle=$.wood,i.font=`800 12px ${ge}`,i.fillText(`${r.credit?r.credit.toUpperCase():r.source.toUpperCase()} · ${L_(r.date)}`,Pt,c+12),c+=24,i.fillStyle=$.dim,i.font=`500 12px ${ge}`,i.fillText(o?n.won?"Solved: this is where the word came from.":"Out of plays: this is where the word came from.":"The secret word is the blank in this story.",Pt,c+8),c+=30,i.fillStyle=$.text,i.font=`800 17px ${ge}`;for(const d of va(i,l(r.headline),fr-2*Pt))i.fillText(d,Pt,c+14),c+=23;c+=8;const h=r.text.startsWith(r.headline)?r.text.slice(r.headline.length).trim():r.text,u=Ir(h),f=d=>new RegExp(`\\b${n.secret}\\b`,"i").test(d);!f(r.headline)&&!u.some(f)&&u.unshift(a),i.font=`500 13px ${ge}`;for(const d of u){const g=f(d),y=va(i,l(d),fr-2*Pt-14),m=y.length*18;if(c+m>t-34)break;g&&(i.fillStyle=o?n.won?$.hit:$.bad:$.near,i.fillRect(Pt,c+1,3,m)),i.fillStyle=g?$.text:$.dim,i.font=`${g?600:500} 13px ${ge}`,y.forEach((p,M)=>i.fillText(p,Pt+12,c+13+M*18)),c+=m+10}o&&(i.fillStyle=n.won?$.good:$.bad,i.font=`800 13px ${ge}`,i.textAlign="right",i.fillText(n.secret.toUpperCase(),fr-Pt,c+12),i.textAlign="left"),i.fillStyle=$.dim,i.globalAlpha=.6,i.font=`500 10px ${ge}`,i.fillText(r.source==="Podcast"?"from a podcast transcript":"via Wikipedia",Pt,t-10),i.globalAlpha=1}const ei=9,Es=4,I_=1200,yh=(i,e)=>i>0?Math.max(I_,i*Math.pow(.85,Math.max(0,e))):1/0;function N_(i,e,t){let n=0,s=null,r=-1;const a=()=>ei-i().guesses.length,o=()=>yh(e,i().level),l=()=>{const h=i();(h!==s||h.guesses.length!==r)&&(s=h,r=h.guesses.length,n=0)},c={get tickMs(){return o()},get freeRows(){return a()},get row(){return l(),Math.min(a()-1,Math.floor(n/o()))},get progress(){l();const h=o();return Number.isFinite(h)?n%h/h:0},get remaining(){return a()-1-c.row},get falling(){return Number.isFinite(o())&&!i().over},update(h,u){l();const f=i();if(!(!u||f.over||!Number.isFinite(o()))&&(n+=Math.min(h,100),n>=a()*o())){const d=a()-1;t(d),n=0}},bonus(){return c.falling?Math.max(0,c.remaining)*Es:0}};return c}const pr=344,yi=16,Dt=56,_t=40,wr=8,Pr=5,mr=i=>yi+i*(_t+Pr),ms=i=>yi+i*(Dt+wr),F_=yi+ei*_t+(ei-1)*Pr+92,_h=90,vh=360,bh=450,O_=(i,e,t)=>e.falling||i.guesses.some(n=>t-n.at<4*_h+vh+40)||t-i.rejectedAt<bh+40;function z_(i,e,t,n,s){const r=t.freeRows,a=t.row;for(let l=0;l<r;l++){const c=mr(l),h=l===a&&!e.over;for(let u=0;u<5;u++){const f=e.pm[l][u],d=ms(u);i.globalAlpha=h?1:.5,i.fillStyle=f?$[f]:$.empty,lt(i,d,c,Dt,_t,6),i.fill(),f&&(i.fillStyle="#fff",i.font=`700 9px ${ge}`,i.textAlign="center",i.textBaseline="alphabetic",i.fillText(f,d+Dt/2,c+_t-6)),i.globalAlpha=1}i.fillStyle=h?$.text:$.dim,i.globalAlpha=h?1:.5,i.font=`700 9px ${ge}`,i.textAlign="left",i.textBaseline="middle",i.fillText(String(l+1),3,c+_t/2),i.globalAlpha=1}if(e.over||(i.strokeStyle="rgba(255,92,203,0.45)",i.setLineDash([6,5]),i.lineWidth=1.5,lt(i,yi-4,mr(r-1)-3,5*Dt+4*wr+8,_t+6,8),i.stroke(),i.setLineDash([])),e.guesses.forEach((l,c)=>{const h=ei-1-c,u=mr(h),f=l.word==="·····";for(let d=0;d<5;d++){const g=ms(d);if(f){i.fillStyle="#0c0620",lt(i,g,u,Dt,_t,6),i.fill(),i.fillStyle=$.dim,i.globalAlpha=.5,i.font=`700 14px ${ge}`,i.textAlign="center",i.textBaseline="middle",i.fillText("×",g+Dt/2,u+_t/2),i.globalAlpha=1;continue}const y=l.word[d],m=(n-l.at-d*_h)/vh;i.fillStyle=$.empty,lt(i,g,u,Dt,_t,6),i.fill(),m<0?on(i,g,u,Dt,_t,y,_n[y],"wood"):m<1?on(i,g,u,Dt,_t,y,_n[y],m<.5?"wood":l.res[d],{scaleY:Math.abs(Math.cos(Math.PI*m))}):on(i,g,u,Dt,_t,y,_n[y],l.res[d],{glow:s&&l.res[d]==="hit"})}i.fillStyle=$.dim,i.font=`700 9px ${ge}`,i.textAlign="left",i.textBaseline="middle",i.fillText(`+${l.pts}`,2,u+_t/2)}),!e.over){const l=mr(a),c=(n-e.rejectedAt)/bh;i.save(),c>=0&&c<1&&i.translate(Math.sin(c*46)*6*(1-c),0);for(let h=0;h<5;h++)if(e.cur[h]!==void 0){const u=Ro(e,e.cur[h]).ch;on(i,ms(h),l,Dt,_t,u,_n[u],"wood")}for(const h of e.reveals)e.cur[h]===void 0&&(i.strokeStyle=$.good,i.lineWidth=2,i.setLineDash([5,4]),lt(i,ms(h)+1,l+1,Dt-2,_t-2,6),i.stroke(),i.setLineDash([]),i.fillStyle=$.good,i.globalAlpha=.55,i.font=`800 20px ${ge}`,i.textAlign="center",i.textBaseline="middle",i.fillText(e.secret[h].toUpperCase(),ms(h)+Dt/2,l+_t/2+1),i.globalAlpha=1);i.strokeStyle=e.pending?$.bad:"#ff5ccb",i.lineWidth=2.5,i.shadowColor="#ff5ccb",i.shadowBlur=s?10:0,lt(i,yi-4,l-3,5*Dt+4*wr+8,_t+6,8),i.stroke(),i.shadowBlur=0,t.falling&&(i.fillStyle="rgba(255,92,203,0.85)",i.fillRect(yi-4,l+_t+3,(5*Dt+4*wr+8)*t.progress,2.5)),i.restore()}const o=yi+ei*(_t+Pr)-Pr+22;if(i.textAlign="center",i.textBaseline="middle",i.font=`500 13px ${ge}`,i.fillStyle=e.tone==="good"?$.good:e.tone==="bad"?$.bad:$.dim,i.fillText(e.message,pr/2,o),e.clue&&(i.fillStyle=$.wood,i.font=`500 12px ${ge}`,i.fillText(`Hint: ${e.clue}`,pr/2,o+22)),i.font=`600 12px ${ge}`,!e.over&&e.cur.length===5){const l=eh(e),c=Yn.has(l),h=c?Co(l,e.pm[a]):0;i.fillStyle=c?"#ffd0f4":$.bad,i.fillText(c?`${l.toUpperCase()} is worth ${h} in row ${a+1}  +${t.bonus()} drop`:`${l.toUpperCase()} isn't a word: a probe, 0 points`,pr/2,o+44)}else e.over||(i.fillStyle=$.dim,i.globalAlpha=.8,i.font=`500 11px ${ge}`,i.fillText(t.falling?`Row ${a+1} of ${r}. PLAY early: +${Es} per row left.`:"Practice: the row does not fall.",pr/2,o+44),i.globalAlpha=1)}const Bi=16,B_=344,H_=(i,e,t)=>{const n=[];let s="";for(const r of e.split(" ")){const a=s?`${s} ${r}`:r;i.measureText(a).width>t&&s?(n.push(s),s=r):s=a}return s&&n.push(s),n};function G_(i,e=!1){let t=Bi;i.textAlign="left",i.textBaseline="alphabetic";const n=r=>{i.fillStyle=$.wood,i.font=`800 13px ${ge}`,i.fillText(r,Bi,t+12),t+=22},s=(r,a=$.text)=>{i.fillStyle=a,i.font=`500 13px ${ge}`;for(const o of H_(i,r,B_-2*Bi))i.fillText(o,Bi,t+12),t+=18;t+=8};return e?(i.fillStyle=$.text,i.font=`800 24px ${ge}`,i.fillText("Drop",Bi,t+22),t+=38,n("THE IDEA"),s("Find the secret word. The row you type in FALLS down the well over premium squares that differ row by row, and a word scores on the row it is in when you press PLAY."),n("EACH PLAY"),s("Tap tiles (or type), then PLAY. Green is the right spot, amber is in the word, dark is not in it. Not a word? PLAY again plays it as a 0-point probe."),n("THE FALL"),s("A row full of DL, TL and DW under your best letters is worth waiting for, but wait too long and the row lands. The dashed outline is where.",$.near),n("POINTS"),s("Tile values with that row’s premium squares. PLAY while rows are still to fall for a DROP BONUS of 4 per row left; the line under the well shows what your word is worth now."),n("THE STACK"),s("Every play joins the stack, so each play gets less room and time. A row that lands with five tiles plays itself; with fewer, the play is lost.",$.good),n("EVERY ROUND"),s("Each round falls 15% faster, with a bigger rack, fewer plays and dearer hints.",$.near),t):(i.fillStyle=$.text,i.font=`800 24px ${ge}`,i.fillText("Drop",Bi,t+22),t+=38,n("THE IDEA"),s("Find the secret word, but the row you are typing in FALLS down the well, one row at a time, over premium squares that are different in every row. A word scores on the row it is in when you press PLAY."),n("EACH PLAY"),s("Tap tiles (or type) to build a word in the falling row, then press PLAY. Colours work as before: green is the right spot, amber is in the word, dark is not in it. Not a word? PLAY again plays it as a 0-point probe."),n("THE FALL"),s("Watch the rows go by. A row full of DL, TL and DW under your best letters is worth waiting for, but wait too long and the row lands. The dashed outline is where it lands.",$.near),n("POINTS"),s("Tile values, with the premium squares of the row you are in. Press PLAY while rows are still to fall and you earn a DROP BONUS of 4 per row left. The line under the well shows what your word is worth right now."),n("THE STACK"),s("Every play joins the stack at the bottom, so the free space above shrinks and each play gives you less time. If the row lands with five tiles it plays by itself; with fewer, the play is lost.",$.good),n("EVERY ROUND FALLS FASTER"),s("Each round the rows fall 15% faster, and the usual things tighten: a bigger rack, fewer plays, hints that cost more and run out.",$.near),t)}const Qn=new URLSearchParams(location.search),xh=matchMedia("(prefers-reduced-motion: reduce)").matches,rs=matchMedia("(max-width: 720px), (pointer: coarse)").matches,V_=Number(Qn.get("curv")??(rs?0:10)),W_=Number(Qn.get("winms")??3200),X_=!rs&&!xh&&Qn.get("float")!=="0",zt=new Ry({container:document.getElementById("stage"),controls:(i,e)=>{const t=new iy(i,e);return t.enableRotate=!1,t.enablePan=!1,t.zoomToCursor=!1,t.minDistance=.9,t.maxDistance=14,t.zoomSpeed=.8,t},cameraPosition:[0,0,5.5],background:Jc,onPanelControl:(i,e)=>{e==="maximize"&&As()},onPanelActivate:()=>As(),barStyle:"cockpit",barColors:{bg:"#10062a",bgFocused:"#1a0b3d",line:"#4a2b86",lineFocused:"#ff5ccb",text:"#b79bff",textFocused:"#f2e9ff",box:"#4a2b86",boxFocused:"#7a3fd0",accent:"#ff5ccb",accentText:"#fff0fb",title:"#ff9ee6",titleFocused:"#ffd0f4"}}),bi=Dy(zt.scene,{reduceMotion:xh}),wh=Number(Qn.get("tick")??3e3),j_=840,ht=k_(Qn,q_,Y_,()=>bi.pulse(),{rows:ei,stories:{load:i=>dh({doFetch:i}),rng:Qn.has("seed")?To("stories|"+Qn.get("seed")):Math.random},playRow:()=>Ts.row,afterPlay:(i,e)=>{if(i.pts===0||!(wh>0))return null;const t=ei-(ht.game.guesses.length-1),n=Math.max(0,t-1-e);return n?{bonus:n*Es,text:`DROP  ${n} row${n>1?"s":""} to spare  +${n*Es}`}:null}}),Ts=N_(()=>ht.game,wh,i=>ht.timeout(i)),Ye=S_(ht,{onRack:i=>{Ye.popup||ht.act(i)},onMenu:i=>Sh(i),onAgain:()=>{ht.newPuzzle()},onCta:i=>{i==="start"?(Ye.goto(3),Ye.setCta("play")):(Ye.setCta(null),Ye.goto(0))},onZoom:i=>Mh(i)},{height:j_,play:{height:F_,draw:(i,e,t)=>z_(i,ht.game,Ts,e,t),animating:()=>O_(ht.game,Ts,performance.now())},news:(i,e,t)=>U_(i,e,t),rules:i=>{G_(i,!0)}});let mc=0;function q_(){ht.serial!==mc&&(mc=ht.serial,K_()),!ht.game.over&&Ye.popup==="result"&&Ye.close(),ht.game.over||bi.warp(!1),Ye.redraw()}function Y_(i){const e=ht.game;i==="won"&&bi.warp(!0),setTimeout(()=>{ht.game===e&&(bi.warp(!1),Ye.goto(0,!0),Ye.open("result"))},i==="won"?W_:900)}const $_=Object.fromEntries(fn.map((i,e)=>[i.id,e]));function K_(){Ye.close(),Ye.setCta("play"),Ye.goto(3,!0)}function Sh(i){i==="view"?Nr():i==="maximize"?As():i==="new"?ht.newPuzzle():i==="restart"?ht.restart():Ye.goto($_[i])}const Z_="#7a3fd0";zt.addPanel({id:"deck",title:"Tilewise · Drop",content:Ye,position:[0,.05,0],look:{curvature:V_},border:rs?!1:Z_,controls:["maximize"],movable:!1});const kr=zt.panels.get("deck");let $n=null;function As(){if($n){const e=$n.back;$n=null,document.body.classList.remove("maxed"),zt.flyTo(e,700);return}const i=zt.framePose(["deck"],{margin:.02});i&&($n={back:zt.getCameraPose()},document.body.classList.add("maxed"),zt.flyTo(i,700))}function Mh(i){const e=zt.camera.position,t=e.z-kr.group.position.z,n=kr.group.position.z+Math.min(14,Math.max(1.3,t*Math.exp(i*.0012)));$n=null,document.body.classList.remove("maxed"),zt.setCameraPose({position:[e.x,e.y,n],target:[e.x,e.y,n-1]})}const Nr=()=>{$n=null,document.body.classList.remove("maxed");const i=zt.framePose(["deck"],{margin:rs?.02:.22});i&&zt.flyTo(i,800)};Nr();Qn.get("skip")!=="1"&&(Ye.goto(4,!0),Ye.setCta("start"));let ba=null;if(!rs){const i=document.createElement("canvas");i.width=i.height=128;const e=i.getContext("2d"),t=e.createRadialGradient(64,64,0,64,64,64);t.addColorStop(0,"rgba(255,92,203,0.9)"),t.addColorStop(.45,"rgba(255,92,203,0.25)"),t.addColorStop(1,"rgba(255,92,203,0)"),e.fillStyle=t,e.fillRect(0,0,128,128),ba=new Ct(new Ut(2.6,1.1).rotateX(-Math.PI/2),new Jn({map:new Ln(i),transparent:!0,depthWrite:!1,blending:xs,fog:!1,opacity:.55})),ba.position.set(0,Zc+.02,0),zt.scene.add(ba)}let gc=performance.now();const Eh=i=>{const e=i-gc;bi.update(Math.min(.05,e/1e3)),gc=i,Ye.page===0&&Ye.cta&&Ye.setCta(null),Ts.update(e,Ye.page===0&&!Ye.popup&&!document.hidden&&!ht.game.over),X_&&(kr.group.rotation.y=Math.sin(i/1e3*.3)*.035),zt.invalidate(),requestAnimationFrame(Eh)};requestAnimationFrame(Eh);window.addEventListener("keydown",i=>{if(!(i.metaKey||i.ctrlKey||i.altKey)){if(Ye.popup){i.key==="Escape"?Ye.close():i.key==="Enter"&&Ye.popup==="result"&&(i.preventDefault(),ht.newPuzzle(),Ye.close());return}if(i.key==="Enter"&&Ye.pressCta()){i.preventDefault();return}if(i.key==="Escape")$n?As():Ye.page!==0?Ye.goto(0):Nr();else if(i.key==="ArrowRight")Ye.next();else if(i.key==="ArrowLeft")Ye.prev();else{if(Ye.page!==0)return;i.key==="Enter"?(i.preventDefault(),ht.submit()):i.key==="Backspace"?ht.undo():/^[a-z]$/i.test(i.key)&&ht.letter(i.key.toLowerCase())}}});window.__tilewise4={stage:zt,deck:Ye,session:ht,drop:Ts,stories:{BLAND:fh,splitSentences:Ir,fetchStories:dh,parseCurrentEvents:uh,parseItn:hh,createPicker:gh,wordsIn:ph,sentenceWith:mh,jsonProviderForTest:R_},get serial(){return ht.serial},backdrop:bi,appMode:rs,frame:Nr,command:Sh,panel:kr,toggleMax:As,zoomBy:Mh,get maxed(){return!!$n},get warping(){return bi.warping},rules:{VALID:Yn,answers:Rr,difficulty:Cr,tickFor:yh,WELL_ROWS:ei,DROP_PER_ROW:Es,scoreWord:Co}};
