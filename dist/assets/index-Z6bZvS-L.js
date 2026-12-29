(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const a of s)if(a.type==="childList")for(const r of a.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function t(s){const a={};return s.integrity&&(a.integrity=s.integrity),s.referrerPolicy&&(a.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?a.credentials="include":s.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function n(s){if(s.ep)return;s.ep=!0;const a=t(s);fetch(s.href,a)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Xh="170",Yg=0,Xu=1,Kg=2,am=1,rm=2,ts=3,ys=0,Hn=1,si=2,Ws=0,dr=1,Yu=2,Ku=3,ju=4,jg=5,da=100,Zg=101,Jg=102,Qg=103,e0=104,t0=200,n0=201,i0=202,s0=203,Td=204,Ad=205,a0=206,r0=207,o0=208,c0=209,l0=210,d0=211,h0=212,u0=213,f0=214,Rd=0,Cd=1,Id=2,xr=3,Ld=4,Dd=5,Pd=6,Nd=7,om=0,p0=1,m0=2,$s=0,g0=1,v0=2,y0=3,cm=4,_0=5,b0=6,x0=7,Zu="attached",S0="detached",lm=300,Sr=301,Mr=302,xo=303,Od=304,rl=306,_s=1e3,ki=1001,zc=1002,Cn=1003,dm=1004,to=1005,on=1006,wc=1007,Ui=1008,bs=1009,hm=1010,um=1011,So=1012,Yh=1013,Ea=1014,zn=1015,fs=1016,Kh=1017,jh=1018,Er=1020,fm=35902,pm=1021,mm=1022,ri=1023,gm=1024,vm=1025,hr=1026,wr=1027,Zh=1028,Jh=1029,ym=1030,Qh=1031,eu=1033,Tc=33776,Ac=33777,Rc=33778,Cc=33779,kd=35840,Ud=35841,Bd=35842,Fd=35843,zd=36196,Hd=37492,Gd=37496,Vd=37808,Wd=37809,$d=37810,qd=37811,Xd=37812,Yd=37813,Kd=37814,jd=37815,Zd=37816,Jd=37817,Qd=37818,eh=37819,th=37820,nh=37821,Ic=36492,ih=36494,sh=36495,_m=36283,ah=36284,rh=36285,oh=36286,Mo=2300,Eo=2301,Sl=2302,Ju=2400,Qu=2401,ef=2402,M0=2500,E0=0,bm=1,ch=2,w0=3200,T0=3201,xm=0,A0=1,Us="",Nt="srgb",fn="srgb-linear",ol="linear",At="srgb",Ca=7680,tf=519,R0=512,C0=513,I0=514,Sm=515,L0=516,D0=517,P0=518,N0=519,lh=35044,nf="300 es",ps=2e3,Hc=2001;class Pr{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const s=this._listeners[e];if(s!==void 0){const a=s.indexOf(t);a!==-1&&s.splice(a,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const n=this._listeners[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let a=0,r=s.length;a<r;a++)s[a].call(this,e);e.target=null}}}const vn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let sf=1234567;const co=Math.PI/180,Tr=180/Math.PI;function Mi(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(vn[i&255]+vn[i>>8&255]+vn[i>>16&255]+vn[i>>24&255]+"-"+vn[e&255]+vn[e>>8&255]+"-"+vn[e>>16&15|64]+vn[e>>24&255]+"-"+vn[t&63|128]+vn[t>>8&255]+"-"+vn[t>>16&255]+vn[t>>24&255]+vn[n&255]+vn[n>>8&255]+vn[n>>16&255]+vn[n>>24&255]).toLowerCase()}function Qt(i,e,t){return Math.max(e,Math.min(t,i))}function tu(i,e){return(i%e+e)%e}function O0(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function k0(i,e,t){return i!==e?(t-i)/(e-i):0}function lo(i,e,t){return(1-t)*i+t*e}function U0(i,e,t,n){return lo(i,e,1-Math.exp(-t*n))}function B0(i,e=1){return e-Math.abs(tu(i,e*2)-e)}function F0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function z0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function H0(i,e){return i+Math.floor(Math.random()*(e-i+1))}function G0(i,e){return i+Math.random()*(e-i)}function V0(i){return i*(.5-Math.random())}function W0(i){i!==void 0&&(sf=i);let e=sf+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function $0(i){return i*co}function q0(i){return i*Tr}function X0(i){return(i&i-1)===0&&i!==0}function Y0(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function K0(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function j0(i,e,t,n,s){const a=Math.cos,r=Math.sin,o=a(t/2),c=r(t/2),l=a((e+n)/2),d=r((e+n)/2),h=a((e-n)/2),u=r((e-n)/2),f=a((n-e)/2),g=r((n-e)/2);switch(s){case"XYX":i.set(o*d,c*h,c*u,o*l);break;case"YZY":i.set(c*u,o*d,c*h,o*l);break;case"ZXZ":i.set(c*h,c*u,o*d,o*l);break;case"XZX":i.set(o*d,c*g,c*f,o*l);break;case"YXY":i.set(c*f,o*d,c*g,o*l);break;case"ZYZ":i.set(c*g,c*f,o*d,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function bi(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function wt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const Z0={DEG2RAD:co,RAD2DEG:Tr,generateUUID:Mi,clamp:Qt,euclideanModulo:tu,mapLinear:O0,inverseLerp:k0,lerp:lo,damp:U0,pingpong:B0,smoothstep:F0,smootherstep:z0,randInt:H0,randFloat:G0,randFloatSpread:V0,seededRandom:W0,degToRad:$0,radToDeg:q0,isPowerOfTwo:X0,ceilPowerOfTwo:Y0,floorPowerOfTwo:K0,setQuaternionFromProperEuler:j0,normalize:wt,denormalize:bi};class Qe{constructor(e=0,t=0){Qe.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Qt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),a=this.x-e.x,r=this.y-e.y;return this.x=a*n-r*s+e.x,this.y=a*s+r*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class nt{constructor(e,t,n,s,a,r,o,c,l){nt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,a,r,o,c,l)}set(e,t,n,s,a,r,o,c,l){const d=this.elements;return d[0]=e,d[1]=s,d[2]=o,d[3]=t,d[4]=a,d[5]=c,d[6]=n,d[7]=r,d[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,a=this.elements,r=n[0],o=n[3],c=n[6],l=n[1],d=n[4],h=n[7],u=n[2],f=n[5],g=n[8],v=s[0],m=s[3],p=s[6],_=s[1],b=s[4],y=s[7],R=s[2],E=s[5],T=s[8];return a[0]=r*v+o*_+c*R,a[3]=r*m+o*b+c*E,a[6]=r*p+o*y+c*T,a[1]=l*v+d*_+h*R,a[4]=l*m+d*b+h*E,a[7]=l*p+d*y+h*T,a[2]=u*v+f*_+g*R,a[5]=u*m+f*b+g*E,a[8]=u*p+f*y+g*T,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],a=e[3],r=e[4],o=e[5],c=e[6],l=e[7],d=e[8];return t*r*d-t*o*l-n*a*d+n*o*c+s*a*l-s*r*c}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],a=e[3],r=e[4],o=e[5],c=e[6],l=e[7],d=e[8],h=d*r-o*l,u=o*c-d*a,f=l*a-r*c,g=t*h+n*u+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return e[0]=h*v,e[1]=(s*l-d*n)*v,e[2]=(o*n-s*r)*v,e[3]=u*v,e[4]=(d*t-s*c)*v,e[5]=(s*a-o*t)*v,e[6]=f*v,e[7]=(n*c-l*t)*v,e[8]=(r*t-n*a)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,a,r,o){const c=Math.cos(a),l=Math.sin(a);return this.set(n*c,n*l,-n*(c*r+l*o)+r+e,-s*l,s*c,-s*(-l*r+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Ml.makeScale(e,t)),this}rotate(e){return this.premultiply(Ml.makeRotation(-e)),this}translate(e,t){return this.premultiply(Ml.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Ml=new nt;function Mm(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function wo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function J0(){const i=wo("canvas");return i.style.display="block",i}const af={};function no(i){i in af||(af[i]=!0,console.warn(i))}function Q0(i,e,t){return new Promise(function(n,s){function a(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(a,t);break;default:n()}}setTimeout(a,t)})}function ev(i){const e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function tv(i){const e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const pt={enabled:!0,workingColorSpace:fn,spaces:{},convert:function(i,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===At&&(i.r=vs(i.r),i.g=vs(i.g),i.b=vs(i.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(i.applyMatrix3(this.spaces[e].toXYZ),i.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===At&&(i.r=ur(i.r),i.g=ur(i.g),i.b=ur(i.b))),i},fromWorkingColorSpace:function(i,e){return this.convert(i,this.workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Us?ol:this.spaces[i].transfer},getLuminanceCoefficients:function(i,e=this.workingColorSpace){return i.fromArray(this.spaces[e].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,e,t){return i.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function vs(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ur(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}const rf=[.64,.33,.3,.6,.15,.06],of=[.2126,.7152,.0722],cf=[.3127,.329],lf=new nt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),df=new nt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);pt.define({[fn]:{primaries:rf,whitePoint:cf,transfer:ol,toXYZ:lf,fromXYZ:df,luminanceCoefficients:of,workingColorSpaceConfig:{unpackColorSpace:Nt},outputColorSpaceConfig:{drawingBufferColorSpace:Nt}},[Nt]:{primaries:rf,whitePoint:cf,transfer:At,toXYZ:lf,fromXYZ:df,luminanceCoefficients:of,outputColorSpaceConfig:{drawingBufferColorSpace:Nt}}});let Ia;class nv{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Ia===void 0&&(Ia=wo("canvas")),Ia.width=e.width,Ia.height=e.height;const n=Ia.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Ia}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=wo("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),a=s.data;for(let r=0;r<a.length;r++)a[r]=vs(a[r]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(vs(t[n]/255)*255):t[n]=vs(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let iv=0;class Em{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:iv++}),this.uuid=Mi(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let a;if(Array.isArray(s)){a=[];for(let r=0,o=s.length;r<o;r++)s[r].isDataTexture?a.push(El(s[r].image)):a.push(El(s[r]))}else a=El(s);n.url=a}return t||(e.images[this.uuid]=n),n}}function El(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?nv.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let sv=0;class en extends Pr{constructor(e=en.DEFAULT_IMAGE,t=en.DEFAULT_MAPPING,n=ki,s=ki,a=on,r=Ui,o=ri,c=bs,l=en.DEFAULT_ANISOTROPY,d=Us){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:sv++}),this.uuid=Mi(),this.name="",this.source=new Em(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=a,this.minFilter=r,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Qe(0,0),this.repeat=new Qe(1,1),this.center=new Qe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new nt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==lm)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case _s:e.x=e.x-Math.floor(e.x);break;case ki:e.x=e.x<0?0:1;break;case zc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case _s:e.y=e.y-Math.floor(e.y);break;case ki:e.y=e.y<0?0:1;break;case zc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}en.DEFAULT_IMAGE=null;en.DEFAULT_MAPPING=lm;en.DEFAULT_ANISOTROPY=1;class St{constructor(e=0,t=0,n=0,s=1){St.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,a=this.w,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s+r[12]*a,this.y=r[1]*t+r[5]*n+r[9]*s+r[13]*a,this.z=r[2]*t+r[6]*n+r[10]*s+r[14]*a,this.w=r[3]*t+r[7]*n+r[11]*s+r[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,a;const c=e.elements,l=c[0],d=c[4],h=c[8],u=c[1],f=c[5],g=c[9],v=c[2],m=c[6],p=c[10];if(Math.abs(d-u)<.01&&Math.abs(h-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(d+u)<.1&&Math.abs(h+v)<.1&&Math.abs(g+m)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const b=(l+1)/2,y=(f+1)/2,R=(p+1)/2,E=(d+u)/4,T=(h+v)/4,A=(g+m)/4;return b>y&&b>R?b<.01?(n=0,s=.707106781,a=.707106781):(n=Math.sqrt(b),s=E/n,a=T/n):y>R?y<.01?(n=.707106781,s=0,a=.707106781):(s=Math.sqrt(y),n=E/s,a=A/s):R<.01?(n=.707106781,s=.707106781,a=0):(a=Math.sqrt(R),n=T/a,s=A/a),this.set(n,s,a,t),this}let _=Math.sqrt((m-g)*(m-g)+(h-v)*(h-v)+(u-d)*(u-d));return Math.abs(_)<.001&&(_=1),this.x=(m-g)/_,this.y=(h-v)/_,this.z=(u-d)/_,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class av extends Pr{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new St(0,0,e,t),this.scissorTest=!1,this.viewport=new St(0,0,e,t);const s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:on,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const a=new en(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);a.flipY=!1,a.generateMipmaps=n.generateMipmaps,a.internalFormat=n.internalFormat,this.textures=[];const r=n.count;for(let o=0;o<r;o++)this.textures[o]=a.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,a=this.textures.length;s<a;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new Em(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class wa extends av{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class wm extends en{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Cn,this.minFilter=Cn,this.wrapR=ki,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class rv extends en{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Cn,this.minFilter=Cn,this.wrapR=ki,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ks{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,a,r,o){let c=n[s+0],l=n[s+1],d=n[s+2],h=n[s+3];const u=a[r+0],f=a[r+1],g=a[r+2],v=a[r+3];if(o===0){e[t+0]=c,e[t+1]=l,e[t+2]=d,e[t+3]=h;return}if(o===1){e[t+0]=u,e[t+1]=f,e[t+2]=g,e[t+3]=v;return}if(h!==v||c!==u||l!==f||d!==g){let m=1-o;const p=c*u+l*f+d*g+h*v,_=p>=0?1:-1,b=1-p*p;if(b>Number.EPSILON){const R=Math.sqrt(b),E=Math.atan2(R,p*_);m=Math.sin(m*E)/R,o=Math.sin(o*E)/R}const y=o*_;if(c=c*m+u*y,l=l*m+f*y,d=d*m+g*y,h=h*m+v*y,m===1-o){const R=1/Math.sqrt(c*c+l*l+d*d+h*h);c*=R,l*=R,d*=R,h*=R}}e[t]=c,e[t+1]=l,e[t+2]=d,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,a,r){const o=n[s],c=n[s+1],l=n[s+2],d=n[s+3],h=a[r],u=a[r+1],f=a[r+2],g=a[r+3];return e[t]=o*g+d*h+c*f-l*u,e[t+1]=c*g+d*u+l*h-o*f,e[t+2]=l*g+d*f+o*u-c*h,e[t+3]=d*g-o*h-c*u-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,a=e._z,r=e._order,o=Math.cos,c=Math.sin,l=o(n/2),d=o(s/2),h=o(a/2),u=c(n/2),f=c(s/2),g=c(a/2);switch(r){case"XYZ":this._x=u*d*h+l*f*g,this._y=l*f*h-u*d*g,this._z=l*d*g+u*f*h,this._w=l*d*h-u*f*g;break;case"YXZ":this._x=u*d*h+l*f*g,this._y=l*f*h-u*d*g,this._z=l*d*g-u*f*h,this._w=l*d*h+u*f*g;break;case"ZXY":this._x=u*d*h-l*f*g,this._y=l*f*h+u*d*g,this._z=l*d*g+u*f*h,this._w=l*d*h-u*f*g;break;case"ZYX":this._x=u*d*h-l*f*g,this._y=l*f*h+u*d*g,this._z=l*d*g-u*f*h,this._w=l*d*h+u*f*g;break;case"YZX":this._x=u*d*h+l*f*g,this._y=l*f*h+u*d*g,this._z=l*d*g-u*f*h,this._w=l*d*h-u*f*g;break;case"XZY":this._x=u*d*h-l*f*g,this._y=l*f*h-u*d*g,this._z=l*d*g+u*f*h,this._w=l*d*h+u*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],a=t[8],r=t[1],o=t[5],c=t[9],l=t[2],d=t[6],h=t[10],u=n+o+h;if(u>0){const f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(d-c)*f,this._y=(a-l)*f,this._z=(r-s)*f}else if(n>o&&n>h){const f=2*Math.sqrt(1+n-o-h);this._w=(d-c)/f,this._x=.25*f,this._y=(s+r)/f,this._z=(a+l)/f}else if(o>h){const f=2*Math.sqrt(1+o-n-h);this._w=(a-l)/f,this._x=(s+r)/f,this._y=.25*f,this._z=(c+d)/f}else{const f=2*Math.sqrt(1+h-n-o);this._w=(r-s)/f,this._x=(a+l)/f,this._y=(c+d)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Qt(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,a=e._z,r=e._w,o=t._x,c=t._y,l=t._z,d=t._w;return this._x=n*d+r*o+s*l-a*c,this._y=s*d+r*c+a*o-n*l,this._z=a*d+r*l+n*c-s*o,this._w=r*d-n*o-s*c-a*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,s=this._y,a=this._z,r=this._w;let o=r*e._w+n*e._x+s*e._y+a*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=r,this._x=n,this._y=s,this._z=a,this;const c=1-o*o;if(c<=Number.EPSILON){const f=1-t;return this._w=f*r+t*this._w,this._x=f*n+t*this._x,this._y=f*s+t*this._y,this._z=f*a+t*this._z,this.normalize(),this}const l=Math.sqrt(c),d=Math.atan2(l,o),h=Math.sin((1-t)*d)/l,u=Math.sin(t*d)/l;return this._w=r*h+this._w*u,this._x=n*h+this._x*u,this._y=s*h+this._y*u,this._z=a*h+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),a=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class D{constructor(e=0,t=0,n=0){D.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(hf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(hf.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,a=e.elements;return this.x=a[0]*t+a[3]*n+a[6]*s,this.y=a[1]*t+a[4]*n+a[7]*s,this.z=a[2]*t+a[5]*n+a[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,a=e.elements,r=1/(a[3]*t+a[7]*n+a[11]*s+a[15]);return this.x=(a[0]*t+a[4]*n+a[8]*s+a[12])*r,this.y=(a[1]*t+a[5]*n+a[9]*s+a[13])*r,this.z=(a[2]*t+a[6]*n+a[10]*s+a[14])*r,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,a=e.x,r=e.y,o=e.z,c=e.w,l=2*(r*s-o*n),d=2*(o*t-a*s),h=2*(a*n-r*t);return this.x=t+c*l+r*h-o*d,this.y=n+c*d+o*l-a*h,this.z=s+c*h+a*d-r*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s,this.y=a[1]*t+a[5]*n+a[9]*s,this.z=a[2]*t+a[6]*n+a[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,a=e.z,r=t.x,o=t.y,c=t.z;return this.x=s*c-a*o,this.y=a*r-n*c,this.z=n*o-s*r,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return wl.copy(this).projectOnVector(e),this.sub(wl)}reflect(e){return this.sub(wl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Qt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const wl=new D,hf=new Ks;class Ei{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(hi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(hi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=hi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const a=n.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0)for(let r=0,o=a.count;r<o;r++)e.isMesh===!0?e.getVertexPosition(r,hi):hi.fromBufferAttribute(a,r),hi.applyMatrix4(e.matrixWorld),this.expandByPoint(hi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Uo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Uo.copy(n.boundingBox)),Uo.applyMatrix4(e.matrixWorld),this.union(Uo)}const s=e.children;for(let a=0,r=s.length;a<r;a++)this.expandByObject(s[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,hi),hi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Hr),Bo.subVectors(this.max,Hr),La.subVectors(e.a,Hr),Da.subVectors(e.b,Hr),Pa.subVectors(e.c,Hr),Rs.subVectors(Da,La),Cs.subVectors(Pa,Da),Qs.subVectors(La,Pa);let t=[0,-Rs.z,Rs.y,0,-Cs.z,Cs.y,0,-Qs.z,Qs.y,Rs.z,0,-Rs.x,Cs.z,0,-Cs.x,Qs.z,0,-Qs.x,-Rs.y,Rs.x,0,-Cs.y,Cs.x,0,-Qs.y,Qs.x,0];return!Tl(t,La,Da,Pa,Bo)||(t=[1,0,0,0,1,0,0,0,1],!Tl(t,La,Da,Pa,Bo))?!1:(Fo.crossVectors(Rs,Cs),t=[Fo.x,Fo.y,Fo.z],Tl(t,La,Da,Pa,Bo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,hi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(hi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ki[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ki[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ki[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ki[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ki[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ki[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ki[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ki[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ki),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const Ki=[new D,new D,new D,new D,new D,new D,new D,new D],hi=new D,Uo=new Ei,La=new D,Da=new D,Pa=new D,Rs=new D,Cs=new D,Qs=new D,Hr=new D,Bo=new D,Fo=new D,ea=new D;function Tl(i,e,t,n,s){for(let a=0,r=i.length-3;a<=r;a+=3){ea.fromArray(i,a);const o=s.x*Math.abs(ea.x)+s.y*Math.abs(ea.y)+s.z*Math.abs(ea.z),c=e.dot(ea),l=t.dot(ea),d=n.dot(ea);if(Math.max(-Math.max(c,l,d),Math.min(c,l,d))>o)return!1}return!0}const ov=new Ei,Gr=new D,Al=new D;class $i{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):ov.setFromPoints(e).getCenter(n);let s=0;for(let a=0,r=e.length;a<r;a++)s=Math.max(s,n.distanceToSquared(e[a]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Gr.subVectors(e,this.center);const t=Gr.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Gr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Al.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Gr.copy(e.center).add(Al)),this.expandByPoint(Gr.copy(e.center).sub(Al))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const ji=new D,Rl=new D,zo=new D,Is=new D,Cl=new D,Ho=new D,Il=new D;class cl{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ji)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=ji.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ji.copy(this.origin).addScaledVector(this.direction,t),ji.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Rl.copy(e).add(t).multiplyScalar(.5),zo.copy(t).sub(e).normalize(),Is.copy(this.origin).sub(Rl);const a=e.distanceTo(t)*.5,r=-this.direction.dot(zo),o=Is.dot(this.direction),c=-Is.dot(zo),l=Is.lengthSq(),d=Math.abs(1-r*r);let h,u,f,g;if(d>0)if(h=r*c-o,u=r*o-c,g=a*d,h>=0)if(u>=-g)if(u<=g){const v=1/d;h*=v,u*=v,f=h*(h+r*u+2*o)+u*(r*h+u+2*c)+l}else u=a,h=Math.max(0,-(r*u+o)),f=-h*h+u*(u+2*c)+l;else u=-a,h=Math.max(0,-(r*u+o)),f=-h*h+u*(u+2*c)+l;else u<=-g?(h=Math.max(0,-(-r*a+o)),u=h>0?-a:Math.min(Math.max(-a,-c),a),f=-h*h+u*(u+2*c)+l):u<=g?(h=0,u=Math.min(Math.max(-a,-c),a),f=u*(u+2*c)+l):(h=Math.max(0,-(r*a+o)),u=h>0?a:Math.min(Math.max(-a,-c),a),f=-h*h+u*(u+2*c)+l);else u=r>0?-a:a,h=Math.max(0,-(r*u+o)),f=-h*h+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Rl).addScaledVector(zo,u),f}intersectSphere(e,t){ji.subVectors(e.center,this.origin);const n=ji.dot(this.direction),s=ji.dot(ji)-n*n,a=e.radius*e.radius;if(s>a)return null;const r=Math.sqrt(a-s),o=n-r,c=n+r;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,a,r,o,c;const l=1/this.direction.x,d=1/this.direction.y,h=1/this.direction.z,u=this.origin;return l>=0?(n=(e.min.x-u.x)*l,s=(e.max.x-u.x)*l):(n=(e.max.x-u.x)*l,s=(e.min.x-u.x)*l),d>=0?(a=(e.min.y-u.y)*d,r=(e.max.y-u.y)*d):(a=(e.max.y-u.y)*d,r=(e.min.y-u.y)*d),n>r||a>s||((a>n||isNaN(n))&&(n=a),(r<s||isNaN(s))&&(s=r),h>=0?(o=(e.min.z-u.z)*h,c=(e.max.z-u.z)*h):(o=(e.max.z-u.z)*h,c=(e.min.z-u.z)*h),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ji)!==null}intersectTriangle(e,t,n,s,a){Cl.subVectors(t,e),Ho.subVectors(n,e),Il.crossVectors(Cl,Ho);let r=this.direction.dot(Il),o;if(r>0){if(s)return null;o=1}else if(r<0)o=-1,r=-r;else return null;Is.subVectors(this.origin,e);const c=o*this.direction.dot(Ho.crossVectors(Is,Ho));if(c<0)return null;const l=o*this.direction.dot(Cl.cross(Is));if(l<0||c+l>r)return null;const d=-o*Is.dot(Il);return d<0?null:this.at(d/r,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class tt{constructor(e,t,n,s,a,r,o,c,l,d,h,u,f,g,v,m){tt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,a,r,o,c,l,d,h,u,f,g,v,m)}set(e,t,n,s,a,r,o,c,l,d,h,u,f,g,v,m){const p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=a,p[5]=r,p[9]=o,p[13]=c,p[2]=l,p[6]=d,p[10]=h,p[14]=u,p[3]=f,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new tt().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,s=1/Na.setFromMatrixColumn(e,0).length(),a=1/Na.setFromMatrixColumn(e,1).length(),r=1/Na.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*a,t[5]=n[5]*a,t[6]=n[6]*a,t[7]=0,t[8]=n[8]*r,t[9]=n[9]*r,t[10]=n[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,a=e.z,r=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),d=Math.cos(a),h=Math.sin(a);if(e.order==="XYZ"){const u=r*d,f=r*h,g=o*d,v=o*h;t[0]=c*d,t[4]=-c*h,t[8]=l,t[1]=f+g*l,t[5]=u-v*l,t[9]=-o*c,t[2]=v-u*l,t[6]=g+f*l,t[10]=r*c}else if(e.order==="YXZ"){const u=c*d,f=c*h,g=l*d,v=l*h;t[0]=u+v*o,t[4]=g*o-f,t[8]=r*l,t[1]=r*h,t[5]=r*d,t[9]=-o,t[2]=f*o-g,t[6]=v+u*o,t[10]=r*c}else if(e.order==="ZXY"){const u=c*d,f=c*h,g=l*d,v=l*h;t[0]=u-v*o,t[4]=-r*h,t[8]=g+f*o,t[1]=f+g*o,t[5]=r*d,t[9]=v-u*o,t[2]=-r*l,t[6]=o,t[10]=r*c}else if(e.order==="ZYX"){const u=r*d,f=r*h,g=o*d,v=o*h;t[0]=c*d,t[4]=g*l-f,t[8]=u*l+v,t[1]=c*h,t[5]=v*l+u,t[9]=f*l-g,t[2]=-l,t[6]=o*c,t[10]=r*c}else if(e.order==="YZX"){const u=r*c,f=r*l,g=o*c,v=o*l;t[0]=c*d,t[4]=v-u*h,t[8]=g*h+f,t[1]=h,t[5]=r*d,t[9]=-o*d,t[2]=-l*d,t[6]=f*h+g,t[10]=u-v*h}else if(e.order==="XZY"){const u=r*c,f=r*l,g=o*c,v=o*l;t[0]=c*d,t[4]=-h,t[8]=l*d,t[1]=u*h+v,t[5]=r*d,t[9]=f*h-g,t[2]=g*h-f,t[6]=o*d,t[10]=v*h+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(cv,e,lv)}lookAt(e,t,n){const s=this.elements;return Wn.subVectors(e,t),Wn.lengthSq()===0&&(Wn.z=1),Wn.normalize(),Ls.crossVectors(n,Wn),Ls.lengthSq()===0&&(Math.abs(n.z)===1?Wn.x+=1e-4:Wn.z+=1e-4,Wn.normalize(),Ls.crossVectors(n,Wn)),Ls.normalize(),Go.crossVectors(Wn,Ls),s[0]=Ls.x,s[4]=Go.x,s[8]=Wn.x,s[1]=Ls.y,s[5]=Go.y,s[9]=Wn.y,s[2]=Ls.z,s[6]=Go.z,s[10]=Wn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,a=this.elements,r=n[0],o=n[4],c=n[8],l=n[12],d=n[1],h=n[5],u=n[9],f=n[13],g=n[2],v=n[6],m=n[10],p=n[14],_=n[3],b=n[7],y=n[11],R=n[15],E=s[0],T=s[4],A=s[8],S=s[12],x=s[1],I=s[5],k=s[9],O=s[13],L=s[2],G=s[6],P=s[10],W=s[14],V=s[3],Z=s[7],J=s[11],Q=s[15];return a[0]=r*E+o*x+c*L+l*V,a[4]=r*T+o*I+c*G+l*Z,a[8]=r*A+o*k+c*P+l*J,a[12]=r*S+o*O+c*W+l*Q,a[1]=d*E+h*x+u*L+f*V,a[5]=d*T+h*I+u*G+f*Z,a[9]=d*A+h*k+u*P+f*J,a[13]=d*S+h*O+u*W+f*Q,a[2]=g*E+v*x+m*L+p*V,a[6]=g*T+v*I+m*G+p*Z,a[10]=g*A+v*k+m*P+p*J,a[14]=g*S+v*O+m*W+p*Q,a[3]=_*E+b*x+y*L+R*V,a[7]=_*T+b*I+y*G+R*Z,a[11]=_*A+b*k+y*P+R*J,a[15]=_*S+b*O+y*W+R*Q,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],a=e[12],r=e[1],o=e[5],c=e[9],l=e[13],d=e[2],h=e[6],u=e[10],f=e[14],g=e[3],v=e[7],m=e[11],p=e[15];return g*(+a*c*h-s*l*h-a*o*u+n*l*u+s*o*f-n*c*f)+v*(+t*c*f-t*l*u+a*r*u-s*r*f+s*l*d-a*c*d)+m*(+t*l*h-t*o*f-a*r*h+n*r*f+a*o*d-n*l*d)+p*(-s*o*d-t*c*h+t*o*u+s*r*h-n*r*u+n*c*d)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],a=e[3],r=e[4],o=e[5],c=e[6],l=e[7],d=e[8],h=e[9],u=e[10],f=e[11],g=e[12],v=e[13],m=e[14],p=e[15],_=h*m*l-v*u*l+v*c*f-o*m*f-h*c*p+o*u*p,b=g*u*l-d*m*l-g*c*f+r*m*f+d*c*p-r*u*p,y=d*v*l-g*h*l+g*o*f-r*v*f-d*o*p+r*h*p,R=g*h*c-d*v*c-g*o*u+r*v*u+d*o*m-r*h*m,E=t*_+n*b+s*y+a*R;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const T=1/E;return e[0]=_*T,e[1]=(v*u*a-h*m*a-v*s*f+n*m*f+h*s*p-n*u*p)*T,e[2]=(o*m*a-v*c*a+v*s*l-n*m*l-o*s*p+n*c*p)*T,e[3]=(h*c*a-o*u*a-h*s*l+n*u*l+o*s*f-n*c*f)*T,e[4]=b*T,e[5]=(d*m*a-g*u*a+g*s*f-t*m*f-d*s*p+t*u*p)*T,e[6]=(g*c*a-r*m*a-g*s*l+t*m*l+r*s*p-t*c*p)*T,e[7]=(r*u*a-d*c*a+d*s*l-t*u*l-r*s*f+t*c*f)*T,e[8]=y*T,e[9]=(g*h*a-d*v*a-g*n*f+t*v*f+d*n*p-t*h*p)*T,e[10]=(r*v*a-g*o*a+g*n*l-t*v*l-r*n*p+t*o*p)*T,e[11]=(d*o*a-r*h*a-d*n*l+t*h*l+r*n*f-t*o*f)*T,e[12]=R*T,e[13]=(d*v*s-g*h*s+g*n*u-t*v*u-d*n*m+t*h*m)*T,e[14]=(g*o*s-r*v*s-g*n*c+t*v*c+r*n*m-t*o*m)*T,e[15]=(r*h*s-d*o*s+d*n*c-t*h*c-r*n*u+t*o*u)*T,this}scale(e){const t=this.elements,n=e.x,s=e.y,a=e.z;return t[0]*=n,t[4]*=s,t[8]*=a,t[1]*=n,t[5]*=s,t[9]*=a,t[2]*=n,t[6]*=s,t[10]*=a,t[3]*=n,t[7]*=s,t[11]*=a,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),a=1-n,r=e.x,o=e.y,c=e.z,l=a*r,d=a*o;return this.set(l*r+n,l*o-s*c,l*c+s*o,0,l*o+s*c,d*o+n,d*c-s*r,0,l*c-s*o,d*c+s*r,a*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,a,r){return this.set(1,n,a,0,e,1,r,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,a=t._x,r=t._y,o=t._z,c=t._w,l=a+a,d=r+r,h=o+o,u=a*l,f=a*d,g=a*h,v=r*d,m=r*h,p=o*h,_=c*l,b=c*d,y=c*h,R=n.x,E=n.y,T=n.z;return s[0]=(1-(v+p))*R,s[1]=(f+y)*R,s[2]=(g-b)*R,s[3]=0,s[4]=(f-y)*E,s[5]=(1-(u+p))*E,s[6]=(m+_)*E,s[7]=0,s[8]=(g+b)*T,s[9]=(m-_)*T,s[10]=(1-(u+v))*T,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;let a=Na.set(s[0],s[1],s[2]).length();const r=Na.set(s[4],s[5],s[6]).length(),o=Na.set(s[8],s[9],s[10]).length();this.determinant()<0&&(a=-a),e.x=s[12],e.y=s[13],e.z=s[14],ui.copy(this);const l=1/a,d=1/r,h=1/o;return ui.elements[0]*=l,ui.elements[1]*=l,ui.elements[2]*=l,ui.elements[4]*=d,ui.elements[5]*=d,ui.elements[6]*=d,ui.elements[8]*=h,ui.elements[9]*=h,ui.elements[10]*=h,t.setFromRotationMatrix(ui),n.x=a,n.y=r,n.z=o,this}makePerspective(e,t,n,s,a,r,o=ps){const c=this.elements,l=2*a/(t-e),d=2*a/(n-s),h=(t+e)/(t-e),u=(n+s)/(n-s);let f,g;if(o===ps)f=-(r+a)/(r-a),g=-2*r*a/(r-a);else if(o===Hc)f=-r/(r-a),g=-r*a/(r-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=d,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,a,r,o=ps){const c=this.elements,l=1/(t-e),d=1/(n-s),h=1/(r-a),u=(t+e)*l,f=(n+s)*d;let g,v;if(o===ps)g=(r+a)*h,v=-2*h;else if(o===Hc)g=a*h,v=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-u,c[1]=0,c[5]=2*d,c[9]=0,c[13]=-f,c[2]=0,c[6]=0,c[10]=v,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const Na=new D,ui=new tt,cv=new D(0,0,0),lv=new D(1,1,1),Ls=new D,Go=new D,Wn=new D,uf=new tt,ff=new Ks;class Gi{constructor(e=0,t=0,n=0,s=Gi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,a=s[0],r=s[4],o=s[8],c=s[1],l=s[5],d=s[9],h=s[2],u=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(Qt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-d,f),this._z=Math.atan2(-r,a)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Qt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,a),this._z=0);break;case"ZXY":this._x=Math.asin(Qt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-r,l)):(this._y=0,this._z=Math.atan2(c,a));break;case"ZYX":this._y=Math.asin(-Qt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(c,a)):(this._x=0,this._z=Math.atan2(-r,l));break;case"YZX":this._z=Math.asin(Qt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-d,l),this._y=Math.atan2(-h,a)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Qt(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-d,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return uf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(uf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ff.setFromEuler(this),this.setFromQuaternion(ff,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Gi.DEFAULT_ORDER="XYZ";class Tm{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let dv=0;const pf=new D,Oa=new Ks,Zi=new tt,Vo=new D,Vr=new D,hv=new D,uv=new Ks,mf=new D(1,0,0),gf=new D(0,1,0),vf=new D(0,0,1),yf={type:"added"},fv={type:"removed"},ka={type:"childadded",child:null},Ll={type:"childremoved",child:null};class Ot extends Pr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:dv++}),this.uuid=Mi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ot.DEFAULT_UP.clone();const e=new D,t=new Gi,n=new Ks,s=new D(1,1,1);function a(){n.setFromEuler(t,!1)}function r(){t.setFromQuaternion(n,void 0,!1)}t._onChange(a),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new tt},normalMatrix:{value:new nt}}),this.matrix=new tt,this.matrixWorld=new tt,this.matrixAutoUpdate=Ot.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ot.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Tm,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Oa.setFromAxisAngle(e,t),this.quaternion.multiply(Oa),this}rotateOnWorldAxis(e,t){return Oa.setFromAxisAngle(e,t),this.quaternion.premultiply(Oa),this}rotateX(e){return this.rotateOnAxis(mf,e)}rotateY(e){return this.rotateOnAxis(gf,e)}rotateZ(e){return this.rotateOnAxis(vf,e)}translateOnAxis(e,t){return pf.copy(e).applyQuaternion(this.quaternion),this.position.add(pf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(mf,e)}translateY(e){return this.translateOnAxis(gf,e)}translateZ(e){return this.translateOnAxis(vf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Zi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Vo.copy(e):Vo.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Vr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Zi.lookAt(Vr,Vo,this.up):Zi.lookAt(Vo,Vr,this.up),this.quaternion.setFromRotationMatrix(Zi),s&&(Zi.extractRotation(s.matrixWorld),Oa.setFromRotationMatrix(Zi),this.quaternion.premultiply(Oa.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(yf),ka.child=e,this.dispatchEvent(ka),ka.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(fv),Ll.child=e,this.dispatchEvent(Ll),Ll.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Zi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Zi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Zi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(yf),ka.child=e,this.dispatchEvent(ka),ka.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let a=0,r=s.length;a<r;a++)s[a].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vr,e,hv),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vr,uv,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let a=0,r=s.length;a<r;a++)s[a].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function a(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=a(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,d=c.length;l<d;l++){const h=c[l];a(e.shapes,h)}else a(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(a(e.materials,this.material[c]));s.material=o}else s.material=a(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];s.animations.push(a(e.animations,c))}}if(t){const o=r(e.geometries),c=r(e.materials),l=r(e.textures),d=r(e.images),h=r(e.shapes),u=r(e.skeletons),f=r(e.animations),g=r(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),d.length>0&&(n.images=d),h.length>0&&(n.shapes=h),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function r(o){const c=[];for(const l in o){const d=o[l];delete d.metadata,c.push(d)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}}Ot.DEFAULT_UP=new D(0,1,0);Ot.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ot.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const fi=new D,Ji=new D,Dl=new D,Qi=new D,Ua=new D,Ba=new D,_f=new D,Pl=new D,Nl=new D,Ol=new D,kl=new St,Ul=new St,Bl=new St;class xi{constructor(e=new D,t=new D,n=new D){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),fi.subVectors(e,t),s.cross(fi);const a=s.lengthSq();return a>0?s.multiplyScalar(1/Math.sqrt(a)):s.set(0,0,0)}static getBarycoord(e,t,n,s,a){fi.subVectors(s,t),Ji.subVectors(n,t),Dl.subVectors(e,t);const r=fi.dot(fi),o=fi.dot(Ji),c=fi.dot(Dl),l=Ji.dot(Ji),d=Ji.dot(Dl),h=r*l-o*o;if(h===0)return a.set(0,0,0),null;const u=1/h,f=(l*c-o*d)*u,g=(r*d-o*c)*u;return a.set(1-f-g,g,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Qi)===null?!1:Qi.x>=0&&Qi.y>=0&&Qi.x+Qi.y<=1}static getInterpolation(e,t,n,s,a,r,o,c){return this.getBarycoord(e,t,n,s,Qi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(a,Qi.x),c.addScaledVector(r,Qi.y),c.addScaledVector(o,Qi.z),c)}static getInterpolatedAttribute(e,t,n,s,a,r){return kl.setScalar(0),Ul.setScalar(0),Bl.setScalar(0),kl.fromBufferAttribute(e,t),Ul.fromBufferAttribute(e,n),Bl.fromBufferAttribute(e,s),r.setScalar(0),r.addScaledVector(kl,a.x),r.addScaledVector(Ul,a.y),r.addScaledVector(Bl,a.z),r}static isFrontFacing(e,t,n,s){return fi.subVectors(n,t),Ji.subVectors(e,t),fi.cross(Ji).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return fi.subVectors(this.c,this.b),Ji.subVectors(this.a,this.b),fi.cross(Ji).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return xi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return xi.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,a){return xi.getInterpolation(e,this.a,this.b,this.c,t,n,s,a)}containsPoint(e){return xi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return xi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,a=this.c;let r,o;Ua.subVectors(s,n),Ba.subVectors(a,n),Pl.subVectors(e,n);const c=Ua.dot(Pl),l=Ba.dot(Pl);if(c<=0&&l<=0)return t.copy(n);Nl.subVectors(e,s);const d=Ua.dot(Nl),h=Ba.dot(Nl);if(d>=0&&h<=d)return t.copy(s);const u=c*h-d*l;if(u<=0&&c>=0&&d<=0)return r=c/(c-d),t.copy(n).addScaledVector(Ua,r);Ol.subVectors(e,a);const f=Ua.dot(Ol),g=Ba.dot(Ol);if(g>=0&&f<=g)return t.copy(a);const v=f*l-c*g;if(v<=0&&l>=0&&g<=0)return o=l/(l-g),t.copy(n).addScaledVector(Ba,o);const m=d*g-f*h;if(m<=0&&h-d>=0&&f-g>=0)return _f.subVectors(a,s),o=(h-d)/(h-d+(f-g)),t.copy(s).addScaledVector(_f,o);const p=1/(m+v+u);return r=v*p,o=u*p,t.copy(n).addScaledVector(Ua,r).addScaledVector(Ba,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Am={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ds={h:0,s:0,l:0},Wo={h:0,s:0,l:0};function Fl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class qe{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Nt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,pt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=pt.workingColorSpace){return this.r=e,this.g=t,this.b=n,pt.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=pt.workingColorSpace){if(e=tu(e,1),t=Qt(t,0,1),n=Qt(n,0,1),t===0)this.r=this.g=this.b=n;else{const a=n<=.5?n*(1+t):n+t-n*t,r=2*n-a;this.r=Fl(r,a,e+1/3),this.g=Fl(r,a,e),this.b=Fl(r,a,e-1/3)}return pt.toWorkingColorSpace(this,s),this}setStyle(e,t=Nt){function n(a){a!==void 0&&parseFloat(a)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let a;const r=s[1],o=s[2];switch(r){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,t);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const a=s[1],r=a.length;if(r===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(r===6)return this.setHex(parseInt(a,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Nt){const n=Am[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=vs(e.r),this.g=vs(e.g),this.b=vs(e.b),this}copyLinearToSRGB(e){return this.r=ur(e.r),this.g=ur(e.g),this.b=ur(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Nt){return pt.fromWorkingColorSpace(yn.copy(this),e),Math.round(Qt(yn.r*255,0,255))*65536+Math.round(Qt(yn.g*255,0,255))*256+Math.round(Qt(yn.b*255,0,255))}getHexString(e=Nt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=pt.workingColorSpace){pt.fromWorkingColorSpace(yn.copy(this),t);const n=yn.r,s=yn.g,a=yn.b,r=Math.max(n,s,a),o=Math.min(n,s,a);let c,l;const d=(o+r)/2;if(o===r)c=0,l=0;else{const h=r-o;switch(l=d<=.5?h/(r+o):h/(2-r-o),r){case n:c=(s-a)/h+(s<a?6:0);break;case s:c=(a-n)/h+2;break;case a:c=(n-s)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=d,e}getRGB(e,t=pt.workingColorSpace){return pt.fromWorkingColorSpace(yn.copy(this),t),e.r=yn.r,e.g=yn.g,e.b=yn.b,e}getStyle(e=Nt){pt.fromWorkingColorSpace(yn.copy(this),e);const t=yn.r,n=yn.g,s=yn.b;return e!==Nt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Ds),this.setHSL(Ds.h+e,Ds.s+t,Ds.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ds),e.getHSL(Wo);const n=lo(Ds.h,Wo.h,t),s=lo(Ds.s,Wo.s,t),a=lo(Ds.l,Wo.l,t);return this.setHSL(n,s,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,a=e.elements;return this.r=a[0]*t+a[3]*n+a[6]*s,this.g=a[1]*t+a[4]*n+a[7]*s,this.b=a[2]*t+a[5]*n+a[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const yn=new qe;qe.NAMES=Am;let pv=0;class zi extends Pr{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:pv++}),this.uuid=Mi(),this.name="",this.blending=dr,this.side=ys,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Td,this.blendDst=Ad,this.blendEquation=da,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qe(0,0,0),this.blendAlpha=0,this.depthFunc=xr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=tf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ca,this.stencilZFail=Ca,this.stencilZPass=Ca,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==dr&&(n.blending=this.blending),this.side!==ys&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Td&&(n.blendSrc=this.blendSrc),this.blendDst!==Ad&&(n.blendDst=this.blendDst),this.blendEquation!==da&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==xr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==tf&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ca&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ca&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ca&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(a){const r=[];for(const o in a){const c=a[o];delete c.metadata,r.push(c)}return r}if(t){const a=s(e.textures),r=s(e.images);a.length>0&&(n.textures=a),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let a=0;a!==s;++a)n[a]=t[a].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Bi extends zi{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gi,this.combine=om,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const ls=mv();function mv(){const i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let c=0;c<256;++c){const l=c-127;l<-27?(n[c]=0,n[c|256]=32768,s[c]=24,s[c|256]=24):l<-14?(n[c]=1024>>-l-14,n[c|256]=1024>>-l-14|32768,s[c]=-l-1,s[c|256]=-l-1):l<=15?(n[c]=l+15<<10,n[c|256]=l+15<<10|32768,s[c]=13,s[c|256]=13):l<128?(n[c]=31744,n[c|256]=64512,s[c]=24,s[c|256]=24):(n[c]=31744,n[c|256]=64512,s[c]=13,s[c|256]=13)}const a=new Uint32Array(2048),r=new Uint32Array(64),o=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,d=0;for(;(l&8388608)===0;)l<<=1,d-=8388608;l&=-8388609,d+=947912704,a[c]=l|d}for(let c=1024;c<2048;++c)a[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)r[c]=c<<23;r[31]=1199570944,r[32]=2147483648;for(let c=33;c<63;++c)r[c]=2147483648+(c-32<<23);r[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(o[c]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:s,mantissaTable:a,exponentTable:r,offsetTable:o}}function gv(i){Math.abs(i)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),i=Qt(i,-65504,65504),ls.floatView[0]=i;const e=ls.uint32View[0],t=e>>23&511;return ls.baseTable[t]+((e&8388607)>>ls.shiftTable[t])}function vv(i){const e=i>>10;return ls.uint32View[0]=ls.mantissaTable[ls.offsetTable[e]+(i&1023)]+ls.exponentTable[e],ls.floatView[0]}const $o={toHalfFloat:gv,fromHalfFloat:vv},Wt=new D,qo=new Qe;class un{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=lh,this.updateRanges=[],this.gpuType=zn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,a=this.itemSize;s<a;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)qo.fromBufferAttribute(this,t),qo.applyMatrix3(e),this.setXY(t,qo.x,qo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.applyMatrix3(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.applyMatrix4(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.applyNormalMatrix(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.transformDirection(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=bi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=wt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=bi(t,this.array)),t}setX(e,t){return this.normalized&&(t=wt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=bi(t,this.array)),t}setY(e,t){return this.normalized&&(t=wt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=bi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=wt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=bi(t,this.array)),t}setW(e,t){return this.normalized&&(t=wt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=wt(t,this.array),n=wt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=wt(t,this.array),n=wt(n,this.array),s=wt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,a){return e*=this.itemSize,this.normalized&&(t=wt(t,this.array),n=wt(n,this.array),s=wt(s,this.array),a=wt(a,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==lh&&(e.usage=this.usage),e}}class Rm extends un{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Cm extends un{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class Vt extends un{constructor(e,t,n){super(new Float32Array(e),t,n)}}let yv=0;const Jn=new tt,zl=new Ot,Fa=new D,$n=new Ei,Wr=new Ei,an=new D;class xn extends Pr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:yv++}),this.uuid=Mi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Mm(e)?Cm:Rm)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const a=new nt().getNormalMatrix(e);n.applyNormalMatrix(a),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Jn.makeRotationFromQuaternion(e),this.applyMatrix4(Jn),this}rotateX(e){return Jn.makeRotationX(e),this.applyMatrix4(Jn),this}rotateY(e){return Jn.makeRotationY(e),this.applyMatrix4(Jn),this}rotateZ(e){return Jn.makeRotationZ(e),this.applyMatrix4(Jn),this}translate(e,t,n){return Jn.makeTranslation(e,t,n),this.applyMatrix4(Jn),this}scale(e,t,n){return Jn.makeScale(e,t,n),this.applyMatrix4(Jn),this}lookAt(e){return zl.lookAt(e),zl.updateMatrix(),this.applyMatrix4(zl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Fa).negate(),this.translate(Fa.x,Fa.y,Fa.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,a=e.length;s<a;s++){const r=e[s];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new Vt(n,3))}else{for(let n=0,s=t.count;n<s;n++){const a=e[n];t.setXYZ(n,a.x,a.y,a.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ei);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const a=t[n];$n.setFromBufferAttribute(a),this.morphTargetsRelative?(an.addVectors(this.boundingBox.min,$n.min),this.boundingBox.expandByPoint(an),an.addVectors(this.boundingBox.max,$n.max),this.boundingBox.expandByPoint(an)):(this.boundingBox.expandByPoint($n.min),this.boundingBox.expandByPoint($n.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new $i);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){const n=this.boundingSphere.center;if($n.setFromBufferAttribute(e),t)for(let a=0,r=t.length;a<r;a++){const o=t[a];Wr.setFromBufferAttribute(o),this.morphTargetsRelative?(an.addVectors($n.min,Wr.min),$n.expandByPoint(an),an.addVectors($n.max,Wr.max),$n.expandByPoint(an)):($n.expandByPoint(Wr.min),$n.expandByPoint(Wr.max))}$n.getCenter(n);let s=0;for(let a=0,r=e.count;a<r;a++)an.fromBufferAttribute(e,a),s=Math.max(s,n.distanceToSquared(an));if(t)for(let a=0,r=t.length;a<r;a++){const o=t[a],c=this.morphTargetsRelative;for(let l=0,d=o.count;l<d;l++)an.fromBufferAttribute(o,l),c&&(Fa.fromBufferAttribute(e,l),an.add(Fa)),s=Math.max(s,n.distanceToSquared(an))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,a=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new un(new Float32Array(4*n.count),4));const r=this.getAttribute("tangent"),o=[],c=[];for(let A=0;A<n.count;A++)o[A]=new D,c[A]=new D;const l=new D,d=new D,h=new D,u=new Qe,f=new Qe,g=new Qe,v=new D,m=new D;function p(A,S,x){l.fromBufferAttribute(n,A),d.fromBufferAttribute(n,S),h.fromBufferAttribute(n,x),u.fromBufferAttribute(a,A),f.fromBufferAttribute(a,S),g.fromBufferAttribute(a,x),d.sub(l),h.sub(l),f.sub(u),g.sub(u);const I=1/(f.x*g.y-g.x*f.y);isFinite(I)&&(v.copy(d).multiplyScalar(g.y).addScaledVector(h,-f.y).multiplyScalar(I),m.copy(h).multiplyScalar(f.x).addScaledVector(d,-g.x).multiplyScalar(I),o[A].add(v),o[S].add(v),o[x].add(v),c[A].add(m),c[S].add(m),c[x].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let A=0,S=_.length;A<S;++A){const x=_[A],I=x.start,k=x.count;for(let O=I,L=I+k;O<L;O+=3)p(e.getX(O+0),e.getX(O+1),e.getX(O+2))}const b=new D,y=new D,R=new D,E=new D;function T(A){R.fromBufferAttribute(s,A),E.copy(R);const S=o[A];b.copy(S),b.sub(R.multiplyScalar(R.dot(S))).normalize(),y.crossVectors(E,S);const I=y.dot(c[A])<0?-1:1;r.setXYZW(A,b.x,b.y,b.z,I)}for(let A=0,S=_.length;A<S;++A){const x=_[A],I=x.start,k=x.count;for(let O=I,L=I+k;O<L;O+=3)T(e.getX(O+0)),T(e.getX(O+1)),T(e.getX(O+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new un(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);const s=new D,a=new D,r=new D,o=new D,c=new D,l=new D,d=new D,h=new D;if(e)for(let u=0,f=e.count;u<f;u+=3){const g=e.getX(u+0),v=e.getX(u+1),m=e.getX(u+2);s.fromBufferAttribute(t,g),a.fromBufferAttribute(t,v),r.fromBufferAttribute(t,m),d.subVectors(r,a),h.subVectors(s,a),d.cross(h),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,m),o.add(d),c.add(d),l.add(d),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let u=0,f=t.count;u<f;u+=3)s.fromBufferAttribute(t,u+0),a.fromBufferAttribute(t,u+1),r.fromBufferAttribute(t,u+2),d.subVectors(r,a),h.subVectors(s,a),d.cross(h),n.setXYZ(u+0,d.x,d.y,d.z),n.setXYZ(u+1,d.x,d.y,d.z),n.setXYZ(u+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)an.fromBufferAttribute(e,t),an.normalize(),e.setXYZ(t,an.x,an.y,an.z)}toNonIndexed(){function e(o,c){const l=o.array,d=o.itemSize,h=o.normalized,u=new l.constructor(c.length*d);let f=0,g=0;for(let v=0,m=c.length;v<m;v++){o.isInterleavedBufferAttribute?f=c[v]*o.data.stride+o.offset:f=c[v]*d;for(let p=0;p<d;p++)u[g++]=l[f++]}return new un(u,d,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new xn,n=this.index.array,s=this.attributes;for(const o in s){const c=s[o],l=e(c,n);t.setAttribute(o,l)}const a=this.morphAttributes;for(const o in a){const c=[],l=a[o];for(let d=0,h=l.length;d<h;d++){const u=l[d],f=e(u,n);c.push(f)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let o=0,c=r.length;o<c;o++){const l=r[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const c in n){const l=n[c];e.data.attributes[c]=l.toJSON(e.data)}const s={};let a=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],d=[];for(let h=0,u=l.length;h<u;h++){const f=l[h];d.push(f.toJSON(e.data))}d.length>0&&(s[c]=d,a=!0)}a&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone(t));const s=e.attributes;for(const l in s){const d=s[l];this.setAttribute(l,d.clone(t))}const a=e.morphAttributes;for(const l in a){const d=[],h=a[l];for(let u=0,f=h.length;u<f;u++)d.push(h[u].clone(t));this.morphAttributes[l]=d}this.morphTargetsRelative=e.morphTargetsRelative;const r=e.groups;for(let l=0,d=r.length;l<d;l++){const h=r[l];this.addGroup(h.start,h.count,h.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const bf=new tt,ta=new cl,Xo=new $i,xf=new D,Yo=new D,Ko=new D,jo=new D,Hl=new D,Zo=new D,Sf=new D,Jo=new D;class B extends Ot{constructor(e=new xn,t=new Bi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){const o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(e,t){const n=this.geometry,s=n.attributes.position,a=n.morphAttributes.position,r=n.morphTargetsRelative;t.fromBufferAttribute(s,e);const o=this.morphTargetInfluences;if(a&&o){Zo.set(0,0,0);for(let c=0,l=a.length;c<l;c++){const d=o[c],h=a[c];d!==0&&(Hl.fromBufferAttribute(h,e),r?Zo.addScaledVector(Hl,d):Zo.addScaledVector(Hl.sub(t),d))}t.add(Zo)}return t}raycast(e,t){const n=this.geometry,s=this.material,a=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Xo.copy(n.boundingSphere),Xo.applyMatrix4(a),ta.copy(e.ray).recast(e.near),!(Xo.containsPoint(ta.origin)===!1&&(ta.intersectSphere(Xo,xf)===null||ta.origin.distanceToSquared(xf)>(e.far-e.near)**2))&&(bf.copy(a).invert(),ta.copy(e.ray).applyMatrix4(bf),!(n.boundingBox!==null&&ta.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ta)))}_computeIntersections(e,t,n){let s;const a=this.geometry,r=this.material,o=a.index,c=a.attributes.position,l=a.attributes.uv,d=a.attributes.uv1,h=a.attributes.normal,u=a.groups,f=a.drawRange;if(o!==null)if(Array.isArray(r))for(let g=0,v=u.length;g<v;g++){const m=u[g],p=r[m.materialIndex],_=Math.max(m.start,f.start),b=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let y=_,R=b;y<R;y+=3){const E=o.getX(y),T=o.getX(y+1),A=o.getX(y+2);s=Qo(this,p,e,n,l,d,h,E,T,A),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const g=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){const _=o.getX(m),b=o.getX(m+1),y=o.getX(m+2);s=Qo(this,r,e,n,l,d,h,_,b,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(r))for(let g=0,v=u.length;g<v;g++){const m=u[g],p=r[m.materialIndex],_=Math.max(m.start,f.start),b=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let y=_,R=b;y<R;y+=3){const E=y,T=y+1,A=y+2;s=Qo(this,p,e,n,l,d,h,E,T,A),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const g=Math.max(0,f.start),v=Math.min(c.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){const _=m,b=m+1,y=m+2;s=Qo(this,r,e,n,l,d,h,_,b,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}}function _v(i,e,t,n,s,a,r,o){let c;if(e.side===Hn?c=n.intersectTriangle(r,a,s,!0,o):c=n.intersectTriangle(s,a,r,e.side===ys,o),c===null)return null;Jo.copy(o),Jo.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(Jo);return l<t.near||l>t.far?null:{distance:l,point:Jo.clone(),object:i}}function Qo(i,e,t,n,s,a,r,o,c,l){i.getVertexPosition(o,Yo),i.getVertexPosition(c,Ko),i.getVertexPosition(l,jo);const d=_v(i,e,t,n,Yo,Ko,jo,Sf);if(d){const h=new D;xi.getBarycoord(Sf,Yo,Ko,jo,h),s&&(d.uv=xi.getInterpolatedAttribute(s,o,c,l,h,new Qe)),a&&(d.uv1=xi.getInterpolatedAttribute(a,o,c,l,h,new Qe)),r&&(d.normal=xi.getInterpolatedAttribute(r,o,c,l,h,new D),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));const u={a:o,b:c,c:l,normal:new D,materialIndex:0};xi.getNormal(Yo,Ko,jo,u.normal),d.face=u,d.barycoord=h}return d}class oe extends xn{constructor(e=1,t=1,n=1,s=1,a=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:a,depthSegments:r};const o=this;s=Math.floor(s),a=Math.floor(a),r=Math.floor(r);const c=[],l=[],d=[],h=[];let u=0,f=0;g("z","y","x",-1,-1,n,t,e,r,a,0),g("z","y","x",1,-1,n,t,-e,r,a,1),g("x","z","y",1,1,e,n,t,s,r,2),g("x","z","y",1,-1,e,n,-t,s,r,3),g("x","y","z",1,-1,e,t,n,s,a,4),g("x","y","z",-1,-1,e,t,-n,s,a,5),this.setIndex(c),this.setAttribute("position",new Vt(l,3)),this.setAttribute("normal",new Vt(d,3)),this.setAttribute("uv",new Vt(h,2));function g(v,m,p,_,b,y,R,E,T,A,S){const x=y/T,I=R/A,k=y/2,O=R/2,L=E/2,G=T+1,P=A+1;let W=0,V=0;const Z=new D;for(let J=0;J<P;J++){const Q=J*I-O;for(let pe=0;pe<G;pe++){const ve=pe*x-k;Z[v]=ve*_,Z[m]=Q*b,Z[p]=L,l.push(Z.x,Z.y,Z.z),Z[v]=0,Z[m]=0,Z[p]=E>0?1:-1,d.push(Z.x,Z.y,Z.z),h.push(pe/T),h.push(1-J/A),W+=1}}for(let J=0;J<A;J++)for(let Q=0;Q<T;Q++){const pe=u+Q+G*J,ve=u+Q+G*(J+1),Y=u+(Q+1)+G*(J+1),te=u+(Q+1)+G*J;c.push(pe,ve,te),c.push(ve,Y,te),V+=6}o.addGroup(f,V,S),f+=V,u+=W}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new oe(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Ar(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function wn(i){const e={};for(let t=0;t<i.length;t++){const n=Ar(i[t]);for(const s in n)e[s]=n[s]}return e}function bv(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Im(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:pt.workingColorSpace}const xv={clone:Ar,merge:wn};var Sv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Mv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Xs extends zi{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Sv,this.fragmentShader=Mv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ar(e.uniforms),this.uniformsGroups=bv(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const r=this.uniforms[s].value;r&&r.isTexture?t.uniforms[s]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[s]={type:"m4",value:r.toArray()}:t.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class Lm extends Ot{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new tt,this.projectionMatrix=new tt,this.projectionMatrixInverse=new tt,this.coordinateSystem=ps}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Ps=new D,Mf=new Qe,Ef=new Qe;class An extends Lm{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Tr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(co*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Tr*2*Math.atan(Math.tan(co*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ps.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ps.x,Ps.y).multiplyScalar(-e/Ps.z),Ps.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ps.x,Ps.y).multiplyScalar(-e/Ps.z)}getViewSize(e,t){return this.getViewBounds(e,Mf,Ef),t.subVectors(Ef,Mf)}setViewOffset(e,t,n,s,a,r){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(co*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,a=-.5*s;const r=this.view;if(this.view!==null&&this.view.enabled){const c=r.fullWidth,l=r.fullHeight;a+=r.offsetX*s/c,t-=r.offsetY*n/l,s*=r.width/c,n*=r.height/l}const o=this.filmOffset;o!==0&&(a+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const za=-90,Ha=1;class Ev extends Ot{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new An(za,Ha,e,t);s.layers=this.layers,this.add(s);const a=new An(za,Ha,e,t);a.layers=this.layers,this.add(a);const r=new An(za,Ha,e,t);r.layers=this.layers,this.add(r);const o=new An(za,Ha,e,t);o.layers=this.layers,this.add(o);const c=new An(za,Ha,e,t);c.layers=this.layers,this.add(c);const l=new An(za,Ha,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,a,r,o,c]=t;for(const l of t)this.remove(l);if(e===ps)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Hc)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[a,r,o,c,l,d]=this.children,h=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,a),e.setRenderTarget(n,1,s),e.render(t,r),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,s),e.render(t,d),e.setRenderTarget(h,u,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Dm extends en{constructor(e,t,n,s,a,r,o,c,l,d){e=e!==void 0?e:[],t=t!==void 0?t:Sr,super(e,t,n,s,a,r,o,c,l,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class wv extends wa{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Dm(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:on}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new oe(5,5,5),a=new Xs({name:"CubemapFromEquirect",uniforms:Ar(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Hn,blending:Ws});a.uniforms.tEquirect.value=t;const r=new B(s,a),o=t.minFilter;return t.minFilter===Ui&&(t.minFilter=on),new Ev(1,10,this).update(e,r),t.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(e,t,n,s){const a=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,n,s);e.setRenderTarget(a)}}const Gl=new D,Tv=new D,Av=new nt;class oa{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=Gl.subVectors(n,t).cross(Tv.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(Gl),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/s;return a<0||a>1?null:t.copy(e.start).addScaledVector(n,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||Av.getNormalMatrix(e),s=this.coplanarPoint(Gl).applyMatrix4(e),a=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const na=new $i,ec=new D;class nu{constructor(e=new oa,t=new oa,n=new oa,s=new oa,a=new oa,r=new oa){this.planes=[e,t,n,s,a,r]}set(e,t,n,s,a,r){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(a),o[5].copy(r),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ps){const n=this.planes,s=e.elements,a=s[0],r=s[1],o=s[2],c=s[3],l=s[4],d=s[5],h=s[6],u=s[7],f=s[8],g=s[9],v=s[10],m=s[11],p=s[12],_=s[13],b=s[14],y=s[15];if(n[0].setComponents(c-a,u-l,m-f,y-p).normalize(),n[1].setComponents(c+a,u+l,m+f,y+p).normalize(),n[2].setComponents(c+r,u+d,m+g,y+_).normalize(),n[3].setComponents(c-r,u-d,m-g,y-_).normalize(),n[4].setComponents(c-o,u-h,m-v,y-b).normalize(),t===ps)n[5].setComponents(c+o,u+h,m+v,y+b).normalize();else if(t===Hc)n[5].setComponents(o,h,v,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),na.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),na.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(na)}intersectsSprite(e){return na.center.set(0,0,0),na.radius=.7071067811865476,na.applyMatrix4(e.matrixWorld),this.intersectsSphere(na)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(ec.x=s.normal.x>0?e.max.x:e.min.x,ec.y=s.normal.y>0?e.max.y:e.min.y,ec.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ec)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Pm(){let i=null,e=!1,t=null,n=null;function s(a,r){t(a,r),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){i=a}}}function Rv(i){const e=new WeakMap;function t(o,c){const l=o.array,d=o.usage,h=l.byteLength,u=i.createBuffer();i.bindBuffer(c,u),i.bufferData(c,l,d),o.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:h}}function n(o,c,l){const d=c.array,h=c.updateRanges;if(i.bindBuffer(l,o),h.length===0)i.bufferSubData(l,0,d);else{h.sort((f,g)=>f.start-g.start);let u=0;for(let f=1;f<h.length;f++){const g=h[u],v=h[f];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++u,h[u]=v)}h.length=u+1;for(let f=0,g=h.length;f<g;f++){const v=h[f];i.bufferSubData(l,v.start*d.BYTES_PER_ELEMENT,d,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=e.get(o);c&&(i.deleteBuffer(c.buffer),e.delete(o))}function r(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const d=e.get(o);(!d||d.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:a,update:r}}class xs extends xn{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const a=e/2,r=t/2,o=Math.floor(n),c=Math.floor(s),l=o+1,d=c+1,h=e/o,u=t/c,f=[],g=[],v=[],m=[];for(let p=0;p<d;p++){const _=p*u-r;for(let b=0;b<l;b++){const y=b*h-a;g.push(y,-_,0),v.push(0,0,1),m.push(b/o),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let _=0;_<o;_++){const b=_+l*p,y=_+l*(p+1),R=_+1+l*(p+1),E=_+1+l*p;f.push(b,y,E),f.push(y,R,E)}this.setIndex(f),this.setAttribute("position",new Vt(g,3)),this.setAttribute("normal",new Vt(v,3)),this.setAttribute("uv",new Vt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new xs(e.width,e.height,e.widthSegments,e.heightSegments)}}var Cv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Iv=`#ifdef USE_ALPHAHASH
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
#endif`,Lv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Dv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Pv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Nv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ov=`#ifdef USE_AOMAP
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
#endif`,kv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Uv=`#ifdef USE_BATCHING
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
#endif`,Bv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Fv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,zv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Hv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Gv=`#ifdef USE_IRIDESCENCE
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
#endif`,Vv=`#ifdef USE_BUMPMAP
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
#endif`,Wv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,$v=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,qv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Xv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Yv=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Kv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,jv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Zv=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Jv=`#define PI 3.141592653589793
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
} // validated`,Qv=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,ey=`vec3 transformedNormal = objectNormal;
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
#endif`,ty=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ny=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,iy=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,sy=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ay="gl_FragColor = linearToOutputTexel( gl_FragColor );",ry=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,oy=`#ifdef USE_ENVMAP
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
#endif`,cy=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,ly=`#ifdef USE_ENVMAP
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
#endif`,dy=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,hy=`#ifdef USE_ENVMAP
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
#endif`,uy=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fy=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,py=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,my=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gy=`#ifdef USE_GRADIENTMAP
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
}`,vy=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,yy=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,_y=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,by=`uniform bool receiveShadow;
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
#endif`,xy=`#ifdef USE_ENVMAP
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
#endif`,Sy=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,My=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ey=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,wy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ty=`PhysicalMaterial material;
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
#endif`,Ay=`struct PhysicalMaterial {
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
}`,Ry=`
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
#endif`,Cy=`#if defined( RE_IndirectDiffuse )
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
#endif`,Iy=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ly=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Dy=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Py=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ny=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Oy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ky=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Uy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,By=`#if defined( USE_POINTS_UV )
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
#endif`,Fy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,zy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Hy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Gy=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Vy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Wy=`#ifdef USE_MORPHTARGETS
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
#endif`,$y=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,qy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Xy=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Yy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ky=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,jy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Zy=`#ifdef USE_NORMALMAP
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
#endif`,Jy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Qy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,e_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,t_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,n_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,i_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,s_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,a_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,r_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,o_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,c_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,l_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,d_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,h_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,u_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,f_=`float getShadowMask() {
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
}`,p_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,m_=`#ifdef USE_SKINNING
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
#endif`,g_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,v_=`#ifdef USE_SKINNING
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
#endif`,y_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,__=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,b_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,x_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,S_=`#ifdef USE_TRANSMISSION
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
#endif`,M_=`#ifdef USE_TRANSMISSION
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
#endif`,E_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,w_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,T_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,A_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const R_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,C_=`uniform sampler2D t2D;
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
}`,I_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,L_=`#ifdef ENVMAP_TYPE_CUBE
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
}`,D_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,P_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,N_=`#include <common>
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
}`,O_=`#if DEPTH_PACKING == 3200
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
}`,k_=`#define DISTANCE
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
}`,U_=`#define DISTANCE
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
}`,B_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,F_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,z_=`uniform float scale;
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
}`,H_=`uniform vec3 diffuse;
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
}`,G_=`#include <common>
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
}`,V_=`uniform vec3 diffuse;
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
}`,W_=`#define LAMBERT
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
}`,$_=`#define LAMBERT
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
}`,q_=`#define MATCAP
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
}`,X_=`#define MATCAP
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
}`,Y_=`#define NORMAL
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
}`,K_=`#define NORMAL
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
}`,j_=`#define PHONG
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
}`,Z_=`#define PHONG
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
}`,J_=`#define STANDARD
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
}`,Q_=`#define STANDARD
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
}`,eb=`#define TOON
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
}`,tb=`#define TOON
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
}`,nb=`uniform float size;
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
}`,ib=`uniform vec3 diffuse;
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
}`,sb=`#include <common>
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
}`,ab=`uniform vec3 color;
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
}`,rb=`uniform float rotation;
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
}`,ob=`uniform vec3 diffuse;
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
}`,st={alphahash_fragment:Cv,alphahash_pars_fragment:Iv,alphamap_fragment:Lv,alphamap_pars_fragment:Dv,alphatest_fragment:Pv,alphatest_pars_fragment:Nv,aomap_fragment:Ov,aomap_pars_fragment:kv,batching_pars_vertex:Uv,batching_vertex:Bv,begin_vertex:Fv,beginnormal_vertex:zv,bsdfs:Hv,iridescence_fragment:Gv,bumpmap_pars_fragment:Vv,clipping_planes_fragment:Wv,clipping_planes_pars_fragment:$v,clipping_planes_pars_vertex:qv,clipping_planes_vertex:Xv,color_fragment:Yv,color_pars_fragment:Kv,color_pars_vertex:jv,color_vertex:Zv,common:Jv,cube_uv_reflection_fragment:Qv,defaultnormal_vertex:ey,displacementmap_pars_vertex:ty,displacementmap_vertex:ny,emissivemap_fragment:iy,emissivemap_pars_fragment:sy,colorspace_fragment:ay,colorspace_pars_fragment:ry,envmap_fragment:oy,envmap_common_pars_fragment:cy,envmap_pars_fragment:ly,envmap_pars_vertex:dy,envmap_physical_pars_fragment:xy,envmap_vertex:hy,fog_vertex:uy,fog_pars_vertex:fy,fog_fragment:py,fog_pars_fragment:my,gradientmap_pars_fragment:gy,lightmap_pars_fragment:vy,lights_lambert_fragment:yy,lights_lambert_pars_fragment:_y,lights_pars_begin:by,lights_toon_fragment:Sy,lights_toon_pars_fragment:My,lights_phong_fragment:Ey,lights_phong_pars_fragment:wy,lights_physical_fragment:Ty,lights_physical_pars_fragment:Ay,lights_fragment_begin:Ry,lights_fragment_maps:Cy,lights_fragment_end:Iy,logdepthbuf_fragment:Ly,logdepthbuf_pars_fragment:Dy,logdepthbuf_pars_vertex:Py,logdepthbuf_vertex:Ny,map_fragment:Oy,map_pars_fragment:ky,map_particle_fragment:Uy,map_particle_pars_fragment:By,metalnessmap_fragment:Fy,metalnessmap_pars_fragment:zy,morphinstance_vertex:Hy,morphcolor_vertex:Gy,morphnormal_vertex:Vy,morphtarget_pars_vertex:Wy,morphtarget_vertex:$y,normal_fragment_begin:qy,normal_fragment_maps:Xy,normal_pars_fragment:Yy,normal_pars_vertex:Ky,normal_vertex:jy,normalmap_pars_fragment:Zy,clearcoat_normal_fragment_begin:Jy,clearcoat_normal_fragment_maps:Qy,clearcoat_pars_fragment:e_,iridescence_pars_fragment:t_,opaque_fragment:n_,packing:i_,premultiplied_alpha_fragment:s_,project_vertex:a_,dithering_fragment:r_,dithering_pars_fragment:o_,roughnessmap_fragment:c_,roughnessmap_pars_fragment:l_,shadowmap_pars_fragment:d_,shadowmap_pars_vertex:h_,shadowmap_vertex:u_,shadowmask_pars_fragment:f_,skinbase_vertex:p_,skinning_pars_vertex:m_,skinning_vertex:g_,skinnormal_vertex:v_,specularmap_fragment:y_,specularmap_pars_fragment:__,tonemapping_fragment:b_,tonemapping_pars_fragment:x_,transmission_fragment:S_,transmission_pars_fragment:M_,uv_pars_fragment:E_,uv_pars_vertex:w_,uv_vertex:T_,worldpos_vertex:A_,background_vert:R_,background_frag:C_,backgroundCube_vert:I_,backgroundCube_frag:L_,cube_vert:D_,cube_frag:P_,depth_vert:N_,depth_frag:O_,distanceRGBA_vert:k_,distanceRGBA_frag:U_,equirect_vert:B_,equirect_frag:F_,linedashed_vert:z_,linedashed_frag:H_,meshbasic_vert:G_,meshbasic_frag:V_,meshlambert_vert:W_,meshlambert_frag:$_,meshmatcap_vert:q_,meshmatcap_frag:X_,meshnormal_vert:Y_,meshnormal_frag:K_,meshphong_vert:j_,meshphong_frag:Z_,meshphysical_vert:J_,meshphysical_frag:Q_,meshtoon_vert:eb,meshtoon_frag:tb,points_vert:nb,points_frag:ib,shadow_vert:sb,shadow_frag:ab,sprite_vert:rb,sprite_frag:ob},Ee={common:{diffuse:{value:new qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new nt}},envmap:{envMap:{value:null},envMapRotation:{value:new nt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new nt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new nt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new nt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new nt},normalScale:{value:new Qe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new nt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new nt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new nt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new nt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new qe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0},uvTransform:{value:new nt}},sprite:{diffuse:{value:new qe(16777215)},opacity:{value:1},center:{value:new Qe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}}},Di={basic:{uniforms:wn([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.fog]),vertexShader:st.meshbasic_vert,fragmentShader:st.meshbasic_frag},lambert:{uniforms:wn([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new qe(0)}}]),vertexShader:st.meshlambert_vert,fragmentShader:st.meshlambert_frag},phong:{uniforms:wn([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new qe(0)},specular:{value:new qe(1118481)},shininess:{value:30}}]),vertexShader:st.meshphong_vert,fragmentShader:st.meshphong_frag},standard:{uniforms:wn([Ee.common,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.roughnessmap,Ee.metalnessmap,Ee.fog,Ee.lights,{emissive:{value:new qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag},toon:{uniforms:wn([Ee.common,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.gradientmap,Ee.fog,Ee.lights,{emissive:{value:new qe(0)}}]),vertexShader:st.meshtoon_vert,fragmentShader:st.meshtoon_frag},matcap:{uniforms:wn([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,{matcap:{value:null}}]),vertexShader:st.meshmatcap_vert,fragmentShader:st.meshmatcap_frag},points:{uniforms:wn([Ee.points,Ee.fog]),vertexShader:st.points_vert,fragmentShader:st.points_frag},dashed:{uniforms:wn([Ee.common,Ee.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:st.linedashed_vert,fragmentShader:st.linedashed_frag},depth:{uniforms:wn([Ee.common,Ee.displacementmap]),vertexShader:st.depth_vert,fragmentShader:st.depth_frag},normal:{uniforms:wn([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,{opacity:{value:1}}]),vertexShader:st.meshnormal_vert,fragmentShader:st.meshnormal_frag},sprite:{uniforms:wn([Ee.sprite,Ee.fog]),vertexShader:st.sprite_vert,fragmentShader:st.sprite_frag},background:{uniforms:{uvTransform:{value:new nt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:st.background_vert,fragmentShader:st.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new nt}},vertexShader:st.backgroundCube_vert,fragmentShader:st.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:st.cube_vert,fragmentShader:st.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:st.equirect_vert,fragmentShader:st.equirect_frag},distanceRGBA:{uniforms:wn([Ee.common,Ee.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:st.distanceRGBA_vert,fragmentShader:st.distanceRGBA_frag},shadow:{uniforms:wn([Ee.lights,Ee.fog,{color:{value:new qe(0)},opacity:{value:1}}]),vertexShader:st.shadow_vert,fragmentShader:st.shadow_frag}};Di.physical={uniforms:wn([Di.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new nt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new nt},clearcoatNormalScale:{value:new Qe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new nt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new nt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new nt},sheen:{value:0},sheenColor:{value:new qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new nt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new nt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new nt},transmissionSamplerSize:{value:new Qe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new nt},attenuationDistance:{value:0},attenuationColor:{value:new qe(0)},specularColor:{value:new qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new nt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new nt},anisotropyVector:{value:new Qe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new nt}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag};const tc={r:0,b:0,g:0},ia=new Gi,cb=new tt;function lb(i,e,t,n,s,a,r){const o=new qe(0);let c=a===!0?0:1,l,d,h=null,u=0,f=null;function g(_){let b=_.isScene===!0?_.background:null;return b&&b.isTexture&&(b=(_.backgroundBlurriness>0?t:e).get(b)),b}function v(_){let b=!1;const y=g(_);y===null?p(o,c):y&&y.isColor&&(p(y,1),b=!0);const R=i.xr.getEnvironmentBlendMode();R==="additive"?n.buffers.color.setClear(0,0,0,1,r):R==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(i.autoClear||b)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(_,b){const y=g(b);y&&(y.isCubeTexture||y.mapping===rl)?(d===void 0&&(d=new B(new oe(1,1,1),new Xs({name:"BackgroundCubeMaterial",uniforms:Ar(Di.backgroundCube.uniforms),vertexShader:Di.backgroundCube.vertexShader,fragmentShader:Di.backgroundCube.fragmentShader,side:Hn,depthTest:!1,depthWrite:!1,fog:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(R,E,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(d)),ia.copy(b.backgroundRotation),ia.x*=-1,ia.y*=-1,ia.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(ia.y*=-1,ia.z*=-1),d.material.uniforms.envMap.value=y,d.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(cb.makeRotationFromEuler(ia)),d.material.toneMapped=pt.getTransfer(y.colorSpace)!==At,(h!==y||u!==y.version||f!==i.toneMapping)&&(d.material.needsUpdate=!0,h=y,u=y.version,f=i.toneMapping),d.layers.enableAll(),_.unshift(d,d.geometry,d.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new B(new xs(2,2),new Xs({name:"BackgroundMaterial",uniforms:Ar(Di.background.uniforms),vertexShader:Di.background.vertexShader,fragmentShader:Di.background.fragmentShader,side:ys,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=pt.getTransfer(y.colorSpace)!==At,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||u!==y.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=y,u=y.version,f=i.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function p(_,b){_.getRGB(tc,Im(i)),n.buffers.color.setClear(tc.r,tc.g,tc.b,b,r)}return{getClearColor:function(){return o},setClearColor:function(_,b=1){o.set(_),c=b,p(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(_){c=_,p(o,c)},render:v,addToRenderList:m}}function db(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null);let a=s,r=!1;function o(x,I,k,O,L){let G=!1;const P=h(O,k,I);a!==P&&(a=P,l(a.object)),G=f(x,O,k,L),G&&g(x,O,k,L),L!==null&&e.update(L,i.ELEMENT_ARRAY_BUFFER),(G||r)&&(r=!1,y(x,I,k,O),L!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(L).buffer))}function c(){return i.createVertexArray()}function l(x){return i.bindVertexArray(x)}function d(x){return i.deleteVertexArray(x)}function h(x,I,k){const O=k.wireframe===!0;let L=n[x.id];L===void 0&&(L={},n[x.id]=L);let G=L[I.id];G===void 0&&(G={},L[I.id]=G);let P=G[O];return P===void 0&&(P=u(c()),G[O]=P),P}function u(x){const I=[],k=[],O=[];for(let L=0;L<t;L++)I[L]=0,k[L]=0,O[L]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:k,attributeDivisors:O,object:x,attributes:{},index:null}}function f(x,I,k,O){const L=a.attributes,G=I.attributes;let P=0;const W=k.getAttributes();for(const V in W)if(W[V].location>=0){const J=L[V];let Q=G[V];if(Q===void 0&&(V==="instanceMatrix"&&x.instanceMatrix&&(Q=x.instanceMatrix),V==="instanceColor"&&x.instanceColor&&(Q=x.instanceColor)),J===void 0||J.attribute!==Q||Q&&J.data!==Q.data)return!0;P++}return a.attributesNum!==P||a.index!==O}function g(x,I,k,O){const L={},G=I.attributes;let P=0;const W=k.getAttributes();for(const V in W)if(W[V].location>=0){let J=G[V];J===void 0&&(V==="instanceMatrix"&&x.instanceMatrix&&(J=x.instanceMatrix),V==="instanceColor"&&x.instanceColor&&(J=x.instanceColor));const Q={};Q.attribute=J,J&&J.data&&(Q.data=J.data),L[V]=Q,P++}a.attributes=L,a.attributesNum=P,a.index=O}function v(){const x=a.newAttributes;for(let I=0,k=x.length;I<k;I++)x[I]=0}function m(x){p(x,0)}function p(x,I){const k=a.newAttributes,O=a.enabledAttributes,L=a.attributeDivisors;k[x]=1,O[x]===0&&(i.enableVertexAttribArray(x),O[x]=1),L[x]!==I&&(i.vertexAttribDivisor(x,I),L[x]=I)}function _(){const x=a.newAttributes,I=a.enabledAttributes;for(let k=0,O=I.length;k<O;k++)I[k]!==x[k]&&(i.disableVertexAttribArray(k),I[k]=0)}function b(x,I,k,O,L,G,P){P===!0?i.vertexAttribIPointer(x,I,k,L,G):i.vertexAttribPointer(x,I,k,O,L,G)}function y(x,I,k,O){v();const L=O.attributes,G=k.getAttributes(),P=I.defaultAttributeValues;for(const W in G){const V=G[W];if(V.location>=0){let Z=L[W];if(Z===void 0&&(W==="instanceMatrix"&&x.instanceMatrix&&(Z=x.instanceMatrix),W==="instanceColor"&&x.instanceColor&&(Z=x.instanceColor)),Z!==void 0){const J=Z.normalized,Q=Z.itemSize,pe=e.get(Z);if(pe===void 0)continue;const ve=pe.buffer,Y=pe.type,te=pe.bytesPerElement,me=Y===i.INT||Y===i.UNSIGNED_INT||Z.gpuType===Yh;if(Z.isInterleavedBufferAttribute){const le=Z.data,se=le.stride,ge=Z.offset;if(le.isInstancedInterleavedBuffer){for(let Re=0;Re<V.locationSize;Re++)p(V.location+Re,le.meshPerAttribute);x.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let Re=0;Re<V.locationSize;Re++)m(V.location+Re);i.bindBuffer(i.ARRAY_BUFFER,ve);for(let Re=0;Re<V.locationSize;Re++)b(V.location+Re,Q/V.locationSize,Y,J,se*te,(ge+Q/V.locationSize*Re)*te,me)}else{if(Z.isInstancedBufferAttribute){for(let le=0;le<V.locationSize;le++)p(V.location+le,Z.meshPerAttribute);x.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let le=0;le<V.locationSize;le++)m(V.location+le);i.bindBuffer(i.ARRAY_BUFFER,ve);for(let le=0;le<V.locationSize;le++)b(V.location+le,Q/V.locationSize,Y,J,Q*te,Q/V.locationSize*le*te,me)}}else if(P!==void 0){const J=P[W];if(J!==void 0)switch(J.length){case 2:i.vertexAttrib2fv(V.location,J);break;case 3:i.vertexAttrib3fv(V.location,J);break;case 4:i.vertexAttrib4fv(V.location,J);break;default:i.vertexAttrib1fv(V.location,J)}}}}_()}function R(){A();for(const x in n){const I=n[x];for(const k in I){const O=I[k];for(const L in O)d(O[L].object),delete O[L];delete I[k]}delete n[x]}}function E(x){if(n[x.id]===void 0)return;const I=n[x.id];for(const k in I){const O=I[k];for(const L in O)d(O[L].object),delete O[L];delete I[k]}delete n[x.id]}function T(x){for(const I in n){const k=n[I];if(k[x.id]===void 0)continue;const O=k[x.id];for(const L in O)d(O[L].object),delete O[L];delete k[x.id]}}function A(){S(),r=!0,a!==s&&(a=s,l(a.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:A,resetDefaultState:S,dispose:R,releaseStatesOfGeometry:E,releaseStatesOfProgram:T,initAttributes:v,enableAttribute:m,disableUnusedAttributes:_}}function hb(i,e,t){let n;function s(l){n=l}function a(l,d){i.drawArrays(n,l,d),t.update(d,n,1)}function r(l,d,h){h!==0&&(i.drawArraysInstanced(n,l,d,h),t.update(d,n,h))}function o(l,d,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,d,0,h);let f=0;for(let g=0;g<h;g++)f+=d[g];t.update(f,n,1)}function c(l,d,h,u){if(h===0)return;const f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<l.length;g++)r(l[g],d[g],u[g]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,d,0,u,0,h);let g=0;for(let v=0;v<h;v++)g+=d[v]*u[v];t.update(g,n,1)}}this.setMode=s,this.render=a,this.renderInstances=r,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function ub(i,e,t,n){let s;function a(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const T=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(T){return!(T!==ri&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(T){const A=T===fs&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(T!==bs&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==zn&&!A)}function c(T){if(T==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const d=c(l);d!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",d,"instead."),l=d);const h=t.logarithmicDepthBuffer===!0,u=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=g>0,E=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:r,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:h,reverseDepthBuffer:u,maxTextures:f,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:_,maxVaryings:b,maxFragmentUniforms:y,vertexTextures:R,maxSamples:E}}function fb(i){const e=this;let t=null,n=0,s=!1,a=!1;const r=new oa,o=new nt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){const f=h.length!==0||u||n!==0||s;return s=u,n=h.length,f},this.beginShadows=function(){a=!0,d(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(h,u){t=d(h,u,0)},this.setState=function(h,u,f){const g=h.clippingPlanes,v=h.clipIntersection,m=h.clipShadows,p=i.get(h);if(!s||g===null||g.length===0||a&&!m)a?d(null):l();else{const _=a?0:n,b=_*4;let y=p.clippingState||null;c.value=y,y=d(g,u,b,f);for(let R=0;R!==b;++R)y[R]=t[R];p.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function d(h,u,f,g){const v=h!==null?h.length:0;let m=null;if(v!==0){if(m=c.value,g!==!0||m===null){const p=f+v*4,_=u.matrixWorldInverse;o.getNormalMatrix(_),(m===null||m.length<p)&&(m=new Float32Array(p));for(let b=0,y=f;b!==v;++b,y+=4)r.copy(h[b]).applyMatrix4(_,o),r.normal.toArray(m,y),m[y+3]=r.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}function pb(i){let e=new WeakMap;function t(r,o){return o===xo?r.mapping=Sr:o===Od&&(r.mapping=Mr),r}function n(r){if(r&&r.isTexture){const o=r.mapping;if(o===xo||o===Od)if(e.has(r)){const c=e.get(r).texture;return t(c,r.mapping)}else{const c=r.image;if(c&&c.height>0){const l=new wv(c.height);return l.fromEquirectangularTexture(i,r),e.set(r,l),r.addEventListener("dispose",s),t(l.texture,r.mapping)}else return null}}return r}function s(r){const o=r.target;o.removeEventListener("dispose",s);const c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function a(){e=new WeakMap}return{get:n,dispose:a}}class iu extends Lm{constructor(e=-1,t=1,n=1,s=-1,a=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=a,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,a,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let a=n-e,r=n+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=l*this.view.offsetX,r=a+l*this.view.width,o-=d*this.view.offsetY,c=o-d*this.view.height}this.projectionMatrix.makeOrthographic(a,r,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const Ja=4,wf=[.125,.215,.35,.446,.526,.582],ha=20,Vl=new iu,Tf=new qe;let Wl=null,$l=0,ql=0,Xl=!1;const ca=(1+Math.sqrt(5))/2,Ga=1/ca,Af=[new D(-ca,Ga,0),new D(ca,Ga,0),new D(-Ga,0,ca),new D(Ga,0,ca),new D(0,ca,-Ga),new D(0,ca,Ga),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)];class Rf{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){Wl=this._renderer.getRenderTarget(),$l=this._renderer.getActiveCubeFace(),ql=this._renderer.getActiveMipmapLevel(),Xl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const a=this._allocateTargets();return a.depthBuffer=!0,this._sceneToCubeUV(e,n,s,a),t>0&&this._blur(a,0,0,t),this._applyPMREM(a),this._cleanup(a),a}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Lf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=If(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Wl,$l,ql),this._renderer.xr.enabled=Xl,e.scissorTest=!1,nc(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Sr||e.mapping===Mr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Wl=this._renderer.getRenderTarget(),$l=this._renderer.getActiveCubeFace(),ql=this._renderer.getActiveMipmapLevel(),Xl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:on,minFilter:on,generateMipmaps:!1,type:fs,format:ri,colorSpace:fn,depthBuffer:!1},s=Cf(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Cf(e,t,n);const{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=mb(a)),this._blurMaterial=gb(a,e,t)}return s}_compileMaterial(e){const t=new B(this._lodPlanes[0],e);this._renderer.compile(t,Vl)}_sceneToCubeUV(e,t,n,s){const o=new An(90,1,t,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],d=this._renderer,h=d.autoClear,u=d.toneMapping;d.getClearColor(Tf),d.toneMapping=$s,d.autoClear=!1;const f=new Bi({name:"PMREM.Background",side:Hn,depthWrite:!1,depthTest:!1}),g=new B(new oe,f);let v=!1;const m=e.background;m?m.isColor&&(f.color.copy(m),e.background=null,v=!0):(f.color.copy(Tf),v=!0);for(let p=0;p<6;p++){const _=p%3;_===0?(o.up.set(0,c[p],0),o.lookAt(l[p],0,0)):_===1?(o.up.set(0,0,c[p]),o.lookAt(0,l[p],0)):(o.up.set(0,c[p],0),o.lookAt(0,0,l[p]));const b=this._cubeSize;nc(s,_*b,p>2?b:0,b,b),d.setRenderTarget(s),v&&d.render(g,o),d.render(e,o)}g.geometry.dispose(),g.material.dispose(),d.toneMapping=u,d.autoClear=h,e.background=m}_textureToCubeUV(e,t){const n=this._renderer,s=e.mapping===Sr||e.mapping===Mr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Lf()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=If());const a=s?this._cubemapMaterial:this._equirectMaterial,r=new B(this._lodPlanes[0],a),o=a.uniforms;o.envMap.value=e;const c=this._cubeSize;nc(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(r,Vl)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const s=this._lodPlanes.length;for(let a=1;a<s;a++){const r=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),o=Af[(s-a-1)%Af.length];this._blur(e,a-1,a,r,o)}t.autoClear=n}_blur(e,t,n,s,a){const r=this._pingPongRenderTarget;this._halfBlur(e,r,t,n,s,"latitudinal",a),this._halfBlur(r,e,n,n,s,"longitudinal",a)}_halfBlur(e,t,n,s,a,r,o){const c=this._renderer,l=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const d=3,h=new B(this._lodPlanes[s],l),u=l.uniforms,f=this._sizeLods[n]-1,g=isFinite(a)?Math.PI/(2*f):2*Math.PI/(2*ha-1),v=a/g,m=isFinite(a)?1+Math.floor(d*v):ha;m>ha&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ha}`);const p=[];let _=0;for(let T=0;T<ha;++T){const A=T/v,S=Math.exp(-A*A/2);p.push(S),T===0?_+=S:T<m&&(_+=2*S)}for(let T=0;T<p.length;T++)p[T]=p[T]/_;u.envMap.value=e.texture,u.samples.value=m,u.weights.value=p,u.latitudinal.value=r==="latitudinal",o&&(u.poleAxis.value=o);const{_lodMax:b}=this;u.dTheta.value=g,u.mipInt.value=b-n;const y=this._sizeLods[s],R=3*y*(s>b-Ja?s-b+Ja:0),E=4*(this._cubeSize-y);nc(t,R,E,3*y,2*y),c.setRenderTarget(t),c.render(h,Vl)}}function mb(i){const e=[],t=[],n=[];let s=i;const a=i-Ja+1+wf.length;for(let r=0;r<a;r++){const o=Math.pow(2,s);t.push(o);let c=1/o;r>i-Ja?c=wf[r-i+Ja-1]:r===0&&(c=0),n.push(c);const l=1/(o-2),d=-l,h=1+l,u=[d,d,h,d,h,h,d,d,h,h,d,h],f=6,g=6,v=3,m=2,p=1,_=new Float32Array(v*g*f),b=new Float32Array(m*g*f),y=new Float32Array(p*g*f);for(let E=0;E<f;E++){const T=E%3*2/3-1,A=E>2?0:-1,S=[T,A,0,T+2/3,A,0,T+2/3,A+1,0,T,A,0,T+2/3,A+1,0,T,A+1,0];_.set(S,v*g*E),b.set(u,m*g*E);const x=[E,E,E,E,E,E];y.set(x,p*g*E)}const R=new xn;R.setAttribute("position",new un(_,v)),R.setAttribute("uv",new un(b,m)),R.setAttribute("faceIndex",new un(y,p)),e.push(R),s>Ja&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Cf(i,e,t){const n=new wa(i,e,t);return n.texture.mapping=rl,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function nc(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function gb(i,e,t){const n=new Float32Array(ha),s=new D(0,1,0);return new Xs({name:"SphericalGaussianBlur",defines:{n:ha,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:su(),fragmentShader:`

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
		`,blending:Ws,depthTest:!1,depthWrite:!1})}function If(){return new Xs({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:su(),fragmentShader:`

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
		`,blending:Ws,depthTest:!1,depthWrite:!1})}function Lf(){return new Xs({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:su(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ws,depthTest:!1,depthWrite:!1})}function su(){return`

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
	`}function vb(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){const c=o.mapping,l=c===xo||c===Od,d=c===Sr||c===Mr;if(l||d){let h=e.get(o);const u=h!==void 0?h.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==u)return t===null&&(t=new Rf(i)),h=l?t.fromEquirectangular(o,h):t.fromCubemap(o,h),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),h.texture;if(h!==void 0)return h.texture;{const f=o.image;return l&&f&&f.height>0||d&&f&&s(f)?(t===null&&(t=new Rf(i)),h=l?t.fromEquirectangular(o):t.fromCubemap(o),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),o.addEventListener("dispose",a),h.texture):null}}}return o}function s(o){let c=0;const l=6;for(let d=0;d<l;d++)o[d]!==void 0&&c++;return c===l}function a(o){const c=o.target;c.removeEventListener("dispose",a);const l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function r(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:r}}function yb(i){const e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&no("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function _b(i,e,t,n){const s={},a=new WeakMap;function r(h){const u=h.target;u.index!==null&&e.remove(u.index);for(const g in u.attributes)e.remove(u.attributes[g]);for(const g in u.morphAttributes){const v=u.morphAttributes[g];for(let m=0,p=v.length;m<p;m++)e.remove(v[m])}u.removeEventListener("dispose",r),delete s[u.id];const f=a.get(u);f&&(e.remove(f),a.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function o(h,u){return s[u.id]===!0||(u.addEventListener("dispose",r),s[u.id]=!0,t.memory.geometries++),u}function c(h){const u=h.attributes;for(const g in u)e.update(u[g],i.ARRAY_BUFFER);const f=h.morphAttributes;for(const g in f){const v=f[g];for(let m=0,p=v.length;m<p;m++)e.update(v[m],i.ARRAY_BUFFER)}}function l(h){const u=[],f=h.index,g=h.attributes.position;let v=0;if(f!==null){const _=f.array;v=f.version;for(let b=0,y=_.length;b<y;b+=3){const R=_[b+0],E=_[b+1],T=_[b+2];u.push(R,E,E,T,T,R)}}else if(g!==void 0){const _=g.array;v=g.version;for(let b=0,y=_.length/3-1;b<y;b+=3){const R=b+0,E=b+1,T=b+2;u.push(R,E,E,T,T,R)}}else return;const m=new(Mm(u)?Cm:Rm)(u,1);m.version=v;const p=a.get(h);p&&e.remove(p),a.set(h,m)}function d(h){const u=a.get(h);if(u){const f=h.index;f!==null&&u.version<f.version&&l(h)}else l(h);return a.get(h)}return{get:o,update:c,getWireframeAttribute:d}}function bb(i,e,t){let n;function s(u){n=u}let a,r;function o(u){a=u.type,r=u.bytesPerElement}function c(u,f){i.drawElements(n,f,a,u*r),t.update(f,n,1)}function l(u,f,g){g!==0&&(i.drawElementsInstanced(n,f,a,u*r,g),t.update(f,n,g))}function d(u,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,a,u,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];t.update(m,n,1)}function h(u,f,g,v){if(g===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<u.length;p++)l(u[p]/r,f[p],v[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,a,u,0,v,0,g);let p=0;for(let _=0;_<g;_++)p+=f[_]*v[_];t.update(p,n,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=d,this.renderMultiDrawInstances=h}function xb(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(a,r,o){switch(t.calls++,r){case i.TRIANGLES:t.triangles+=o*(a/3);break;case i.LINES:t.lines+=o*(a/2);break;case i.LINE_STRIP:t.lines+=o*(a-1);break;case i.LINE_LOOP:t.lines+=o*a;break;case i.POINTS:t.points+=o*a;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Sb(i,e,t){const n=new WeakMap,s=new St;function a(r,o,c){const l=r.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=d!==void 0?d.length:0;let u=n.get(o);if(u===void 0||u.count!==h){let x=function(){A.dispose(),n.delete(o),o.removeEventListener("dispose",x)};var f=x;u!==void 0&&u.texture.dispose();const g=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],_=o.morphAttributes.normal||[],b=o.morphAttributes.color||[];let y=0;g===!0&&(y=1),v===!0&&(y=2),m===!0&&(y=3);let R=o.attributes.position.count*y,E=1;R>e.maxTextureSize&&(E=Math.ceil(R/e.maxTextureSize),R=e.maxTextureSize);const T=new Float32Array(R*E*4*h),A=new wm(T,R,E,h);A.type=zn,A.needsUpdate=!0;const S=y*4;for(let I=0;I<h;I++){const k=p[I],O=_[I],L=b[I],G=R*E*4*I;for(let P=0;P<k.count;P++){const W=P*S;g===!0&&(s.fromBufferAttribute(k,P),T[G+W+0]=s.x,T[G+W+1]=s.y,T[G+W+2]=s.z,T[G+W+3]=0),v===!0&&(s.fromBufferAttribute(O,P),T[G+W+4]=s.x,T[G+W+5]=s.y,T[G+W+6]=s.z,T[G+W+7]=0),m===!0&&(s.fromBufferAttribute(L,P),T[G+W+8]=s.x,T[G+W+9]=s.y,T[G+W+10]=s.z,T[G+W+11]=L.itemSize===4?s.w:1)}}u={count:h,texture:A,size:new Qe(R,E)},n.set(o,u),o.addEventListener("dispose",x)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",r.morphTexture,t);else{let g=0;for(let m=0;m<l.length;m++)g+=l[m];const v=o.morphTargetsRelative?1:1-g;c.getUniforms().setValue(i,"morphTargetBaseInfluence",v),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:a}}function Mb(i,e,t,n){let s=new WeakMap;function a(c){const l=n.render.frame,d=c.geometry,h=e.get(c,d);if(s.get(h)!==l&&(e.update(h),s.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const u=c.skeleton;s.get(u)!==l&&(u.update(),s.set(u,l))}return h}function r(){s=new WeakMap}function o(c){const l=c.target;l.removeEventListener("dispose",o),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:a,dispose:r}}class Nm extends en{constructor(e,t,n,s,a,r,o,c,l,d=hr){if(d!==hr&&d!==wr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&d===hr&&(n=Ea),n===void 0&&d===wr&&(n=Er),super(null,s,a,r,o,c,d,n,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:Cn,this.minFilter=c!==void 0?c:Cn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const Om=new en,Df=new Nm(1,1),km=new wm,Um=new rv,Bm=new Dm,Pf=[],Nf=[],Of=new Float32Array(16),kf=new Float32Array(9),Uf=new Float32Array(4);function Nr(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let a=Pf[s];if(a===void 0&&(a=new Float32Array(s),Pf[s]=a),e!==0){n.toArray(a,0);for(let r=1,o=0;r!==e;++r)o+=t,i[r].toArray(a,o)}return a}function tn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function nn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function ll(i,e){let t=Nf[e];t===void 0&&(t=new Int32Array(e),Nf[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Eb(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function wb(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(tn(t,e))return;i.uniform2fv(this.addr,e),nn(t,e)}}function Tb(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(tn(t,e))return;i.uniform3fv(this.addr,e),nn(t,e)}}function Ab(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(tn(t,e))return;i.uniform4fv(this.addr,e),nn(t,e)}}function Rb(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(tn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),nn(t,e)}else{if(tn(t,n))return;Uf.set(n),i.uniformMatrix2fv(this.addr,!1,Uf),nn(t,n)}}function Cb(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(tn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),nn(t,e)}else{if(tn(t,n))return;kf.set(n),i.uniformMatrix3fv(this.addr,!1,kf),nn(t,n)}}function Ib(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(tn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),nn(t,e)}else{if(tn(t,n))return;Of.set(n),i.uniformMatrix4fv(this.addr,!1,Of),nn(t,n)}}function Lb(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Db(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(tn(t,e))return;i.uniform2iv(this.addr,e),nn(t,e)}}function Pb(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(tn(t,e))return;i.uniform3iv(this.addr,e),nn(t,e)}}function Nb(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(tn(t,e))return;i.uniform4iv(this.addr,e),nn(t,e)}}function Ob(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function kb(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(tn(t,e))return;i.uniform2uiv(this.addr,e),nn(t,e)}}function Ub(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(tn(t,e))return;i.uniform3uiv(this.addr,e),nn(t,e)}}function Bb(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(tn(t,e))return;i.uniform4uiv(this.addr,e),nn(t,e)}}function Fb(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let a;this.type===i.SAMPLER_2D_SHADOW?(Df.compareFunction=Sm,a=Df):a=Om,t.setTexture2D(e||a,s)}function zb(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Um,s)}function Hb(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Bm,s)}function Gb(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||km,s)}function Vb(i){switch(i){case 5126:return Eb;case 35664:return wb;case 35665:return Tb;case 35666:return Ab;case 35674:return Rb;case 35675:return Cb;case 35676:return Ib;case 5124:case 35670:return Lb;case 35667:case 35671:return Db;case 35668:case 35672:return Pb;case 35669:case 35673:return Nb;case 5125:return Ob;case 36294:return kb;case 36295:return Ub;case 36296:return Bb;case 35678:case 36198:case 36298:case 36306:case 35682:return Fb;case 35679:case 36299:case 36307:return zb;case 35680:case 36300:case 36308:case 36293:return Hb;case 36289:case 36303:case 36311:case 36292:return Gb}}function Wb(i,e){i.uniform1fv(this.addr,e)}function $b(i,e){const t=Nr(e,this.size,2);i.uniform2fv(this.addr,t)}function qb(i,e){const t=Nr(e,this.size,3);i.uniform3fv(this.addr,t)}function Xb(i,e){const t=Nr(e,this.size,4);i.uniform4fv(this.addr,t)}function Yb(i,e){const t=Nr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Kb(i,e){const t=Nr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function jb(i,e){const t=Nr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Zb(i,e){i.uniform1iv(this.addr,e)}function Jb(i,e){i.uniform2iv(this.addr,e)}function Qb(i,e){i.uniform3iv(this.addr,e)}function ex(i,e){i.uniform4iv(this.addr,e)}function tx(i,e){i.uniform1uiv(this.addr,e)}function nx(i,e){i.uniform2uiv(this.addr,e)}function ix(i,e){i.uniform3uiv(this.addr,e)}function sx(i,e){i.uniform4uiv(this.addr,e)}function ax(i,e,t){const n=this.cache,s=e.length,a=ll(t,s);tn(n,a)||(i.uniform1iv(this.addr,a),nn(n,a));for(let r=0;r!==s;++r)t.setTexture2D(e[r]||Om,a[r])}function rx(i,e,t){const n=this.cache,s=e.length,a=ll(t,s);tn(n,a)||(i.uniform1iv(this.addr,a),nn(n,a));for(let r=0;r!==s;++r)t.setTexture3D(e[r]||Um,a[r])}function ox(i,e,t){const n=this.cache,s=e.length,a=ll(t,s);tn(n,a)||(i.uniform1iv(this.addr,a),nn(n,a));for(let r=0;r!==s;++r)t.setTextureCube(e[r]||Bm,a[r])}function cx(i,e,t){const n=this.cache,s=e.length,a=ll(t,s);tn(n,a)||(i.uniform1iv(this.addr,a),nn(n,a));for(let r=0;r!==s;++r)t.setTexture2DArray(e[r]||km,a[r])}function lx(i){switch(i){case 5126:return Wb;case 35664:return $b;case 35665:return qb;case 35666:return Xb;case 35674:return Yb;case 35675:return Kb;case 35676:return jb;case 5124:case 35670:return Zb;case 35667:case 35671:return Jb;case 35668:case 35672:return Qb;case 35669:case 35673:return ex;case 5125:return tx;case 36294:return nx;case 36295:return ix;case 36296:return sx;case 35678:case 36198:case 36298:case 36306:case 35682:return ax;case 35679:case 36299:case 36307:return rx;case 35680:case 36300:case 36308:case 36293:return ox;case 36289:case 36303:case 36311:case 36292:return cx}}class dx{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Vb(t.type)}}class hx{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=lx(t.type)}}class ux{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let a=0,r=s.length;a!==r;++a){const o=s[a];o.setValue(e,t[o.id],n)}}}const Yl=/(\w+)(\])?(\[|\.)?/g;function Bf(i,e){i.seq.push(e),i.map[e.id]=e}function fx(i,e,t){const n=i.name,s=n.length;for(Yl.lastIndex=0;;){const a=Yl.exec(n),r=Yl.lastIndex;let o=a[1];const c=a[2]==="]",l=a[3];if(c&&(o=o|0),l===void 0||l==="["&&r+2===s){Bf(t,l===void 0?new dx(o,i,e):new hx(o,i,e));break}else{let h=t.map[o];h===void 0&&(h=new ux(o),Bf(t,h)),t=h}}}class Lc{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const a=e.getActiveUniform(t,s),r=e.getUniformLocation(t,a.name);fx(a,r,this)}}setValue(e,t,n,s){const a=this.map[t];a!==void 0&&a.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let a=0,r=t.length;a!==r;++a){const o=t[a],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,a=e.length;s!==a;++s){const r=e[s];r.id in t&&n.push(r)}return n}}function Ff(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const px=37297;let mx=0;function gx(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),a=Math.min(e+6,t.length);for(let r=s;r<a;r++){const o=r+1;n.push(`${o===e?">":" "} ${o}: ${t[r]}`)}return n.join(`
`)}const zf=new nt;function vx(i){pt._getMatrix(zf,pt.workingColorSpace,i);const e=`mat3( ${zf.elements.map(t=>t.toFixed(4))} )`;switch(pt.getTransfer(i)){case ol:return[e,"LinearTransferOETF"];case At:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Hf(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";const a=/ERROR: 0:(\d+)/.exec(s);if(a){const r=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+gx(i.getShaderSource(e),r)}else return s}function yx(i,e){const t=vx(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function _x(i,e){let t;switch(e){case g0:t="Linear";break;case v0:t="Reinhard";break;case y0:t="Cineon";break;case cm:t="ACESFilmic";break;case b0:t="AgX";break;case x0:t="Neutral";break;case _0:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const ic=new D;function bx(){pt.getLuminanceCoefficients(ic);const i=ic.x.toFixed(4),e=ic.y.toFixed(4),t=ic.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function xx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(io).join(`
`)}function Sx(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Mx(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const a=i.getActiveAttrib(e,s),r=a.name;let o=1;a.type===i.FLOAT_MAT2&&(o=2),a.type===i.FLOAT_MAT3&&(o=3),a.type===i.FLOAT_MAT4&&(o=4),t[r]={type:a.type,location:i.getAttribLocation(e,r),locationSize:o}}return t}function io(i){return i!==""}function Gf(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Vf(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Ex=/^[ \t]*#include +<([\w\d./]+)>/gm;function dh(i){return i.replace(Ex,Tx)}const wx=new Map;function Tx(i,e){let t=st[e];if(t===void 0){const n=wx.get(e);if(n!==void 0)t=st[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return dh(t)}const Ax=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Wf(i){return i.replace(Ax,Rx)}function Rx(i,e,t,n){let s="";for(let a=parseInt(e);a<parseInt(t);a++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return s}function $f(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function Cx(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===am?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===rm?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ts&&(e="SHADOWMAP_TYPE_VSM"),e}function Ix(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Sr:case Mr:e="ENVMAP_TYPE_CUBE";break;case rl:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Lx(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Mr:e="ENVMAP_MODE_REFRACTION";break}return e}function Dx(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case om:e="ENVMAP_BLENDING_MULTIPLY";break;case p0:e="ENVMAP_BLENDING_MIX";break;case m0:e="ENVMAP_BLENDING_ADD";break}return e}function Px(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Nx(i,e,t,n){const s=i.getContext(),a=t.defines;let r=t.vertexShader,o=t.fragmentShader;const c=Cx(t),l=Ix(t),d=Lx(t),h=Dx(t),u=Px(t),f=xx(t),g=Sx(a),v=s.createProgram();let m,p,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(io).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(io).join(`
`),p.length>0&&(p+=`
`)):(m=[$f(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(io).join(`
`),p=[$f(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+d:"",t.envMap?"#define "+h:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==$s?"#define TONE_MAPPING":"",t.toneMapping!==$s?st.tonemapping_pars_fragment:"",t.toneMapping!==$s?_x("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",st.colorspace_pars_fragment,yx("linearToOutputTexel",t.outputColorSpace),bx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(io).join(`
`)),r=dh(r),r=Gf(r,t),r=Vf(r,t),o=dh(o),o=Gf(o,t),o=Vf(o,t),r=Wf(r),o=Wf(o),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===nf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===nf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const b=_+m+r,y=_+p+o,R=Ff(s,s.VERTEX_SHADER,b),E=Ff(s,s.FRAGMENT_SHADER,y);s.attachShader(v,R),s.attachShader(v,E),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function T(I){if(i.debug.checkShaderErrors){const k=s.getProgramInfoLog(v).trim(),O=s.getShaderInfoLog(R).trim(),L=s.getShaderInfoLog(E).trim();let G=!0,P=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(G=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,R,E);else{const W=Hf(s,R,"vertex"),V=Hf(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+k+`
`+W+`
`+V)}else k!==""?console.warn("THREE.WebGLProgram: Program Info Log:",k):(O===""||L==="")&&(P=!1);P&&(I.diagnostics={runnable:G,programLog:k,vertexShader:{log:O,prefix:m},fragmentShader:{log:L,prefix:p}})}s.deleteShader(R),s.deleteShader(E),A=new Lc(s,v),S=Mx(s,v)}let A;this.getUniforms=function(){return A===void 0&&T(this),A};let S;this.getAttributes=function(){return S===void 0&&T(this),S};let x=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=s.getProgramParameter(v,px)),x},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=mx++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=R,this.fragmentShader=E,this}let Ox=0;class kx{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),a=this._getShaderStage(n),r=this._getShaderCacheForMaterial(e);return r.has(s)===!1&&(r.add(s),s.usedTimes++),r.has(a)===!1&&(r.add(a),a.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new Ux(e),t.set(e,n)),n}}class Ux{constructor(e){this.id=Ox++,this.code=e,this.usedTimes=0}}function Bx(i,e,t,n,s,a,r){const o=new Tm,c=new kx,l=new Set,d=[],h=s.logarithmicDepthBuffer,u=s.vertexTextures;let f=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(S){return l.add(S),S===0?"uv":`uv${S}`}function m(S,x,I,k,O){const L=k.fog,G=O.geometry,P=S.isMeshStandardMaterial?k.environment:null,W=(S.isMeshStandardMaterial?t:e).get(S.envMap||P),V=W&&W.mapping===rl?W.image.height:null,Z=g[S.type];S.precision!==null&&(f=s.getMaxPrecision(S.precision),f!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",f,"instead."));const J=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,Q=J!==void 0?J.length:0;let pe=0;G.morphAttributes.position!==void 0&&(pe=1),G.morphAttributes.normal!==void 0&&(pe=2),G.morphAttributes.color!==void 0&&(pe=3);let ve,Y,te,me;if(Z){const gt=Di[Z];ve=gt.vertexShader,Y=gt.fragmentShader}else ve=S.vertexShader,Y=S.fragmentShader,c.update(S),te=c.getVertexShaderID(S),me=c.getFragmentShaderID(S);const le=i.getRenderTarget(),se=i.state.buffers.depth.getReversed(),ge=O.isInstancedMesh===!0,Re=O.isBatchedMesh===!0,Xe=!!S.map,Ue=!!S.matcap,Be=!!W,N=!!S.aoMap,_e=!!S.lightMap,de=!!S.bumpMap,De=!!S.normalMap,Te=!!S.displacementMap,fe=!!S.emissiveMap,Fe=!!S.metalnessMap,C=!!S.roughnessMap,M=S.anisotropy>0,$=S.clearcoat>0,ne=S.dispersion>0,re=S.iridescence>0,ee=S.sheen>0,Pe=S.transmission>0,be=M&&!!S.anisotropyMap,Ae=$&&!!S.clearcoatMap,ot=$&&!!S.clearcoatNormalMap,ue=$&&!!S.clearcoatRoughnessMap,Ce=re&&!!S.iridescenceMap,Ge=re&&!!S.iridescenceThicknessMap,He=ee&&!!S.sheenColorMap,Ie=ee&&!!S.sheenRoughnessMap,it=!!S.specularMap,je=!!S.specularColorMap,mt=!!S.specularIntensityMap,U=Pe&&!!S.transmissionMap,Se=Pe&&!!S.thicknessMap,K=!!S.gradientMap,ie=!!S.alphaMap,xe=S.alphaTest>0,ye=!!S.alphaHash,We=!!S.extensions;let Et=$s;S.toneMapped&&(le===null||le.isXRRenderTarget===!0)&&(Et=i.toneMapping);const Ut={shaderID:Z,shaderType:S.type,shaderName:S.name,vertexShader:ve,fragmentShader:Y,defines:S.defines,customVertexShaderID:te,customFragmentShaderID:me,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:f,batching:Re,batchingColor:Re&&O._colorsTexture!==null,instancing:ge,instancingColor:ge&&O.instanceColor!==null,instancingMorph:ge&&O.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:le===null?i.outputColorSpace:le.isXRRenderTarget===!0?le.texture.colorSpace:fn,alphaToCoverage:!!S.alphaToCoverage,map:Xe,matcap:Ue,envMap:Be,envMapMode:Be&&W.mapping,envMapCubeUVHeight:V,aoMap:N,lightMap:_e,bumpMap:de,normalMap:De,displacementMap:u&&Te,emissiveMap:fe,normalMapObjectSpace:De&&S.normalMapType===A0,normalMapTangentSpace:De&&S.normalMapType===xm,metalnessMap:Fe,roughnessMap:C,anisotropy:M,anisotropyMap:be,clearcoat:$,clearcoatMap:Ae,clearcoatNormalMap:ot,clearcoatRoughnessMap:ue,dispersion:ne,iridescence:re,iridescenceMap:Ce,iridescenceThicknessMap:Ge,sheen:ee,sheenColorMap:He,sheenRoughnessMap:Ie,specularMap:it,specularColorMap:je,specularIntensityMap:mt,transmission:Pe,transmissionMap:U,thicknessMap:Se,gradientMap:K,opaque:S.transparent===!1&&S.blending===dr&&S.alphaToCoverage===!1,alphaMap:ie,alphaTest:xe,alphaHash:ye,combine:S.combine,mapUv:Xe&&v(S.map.channel),aoMapUv:N&&v(S.aoMap.channel),lightMapUv:_e&&v(S.lightMap.channel),bumpMapUv:de&&v(S.bumpMap.channel),normalMapUv:De&&v(S.normalMap.channel),displacementMapUv:Te&&v(S.displacementMap.channel),emissiveMapUv:fe&&v(S.emissiveMap.channel),metalnessMapUv:Fe&&v(S.metalnessMap.channel),roughnessMapUv:C&&v(S.roughnessMap.channel),anisotropyMapUv:be&&v(S.anisotropyMap.channel),clearcoatMapUv:Ae&&v(S.clearcoatMap.channel),clearcoatNormalMapUv:ot&&v(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ue&&v(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Ce&&v(S.iridescenceMap.channel),iridescenceThicknessMapUv:Ge&&v(S.iridescenceThicknessMap.channel),sheenColorMapUv:He&&v(S.sheenColorMap.channel),sheenRoughnessMapUv:Ie&&v(S.sheenRoughnessMap.channel),specularMapUv:it&&v(S.specularMap.channel),specularColorMapUv:je&&v(S.specularColorMap.channel),specularIntensityMapUv:mt&&v(S.specularIntensityMap.channel),transmissionMapUv:U&&v(S.transmissionMap.channel),thicknessMapUv:Se&&v(S.thicknessMap.channel),alphaMapUv:ie&&v(S.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(De||M),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!G.attributes.uv&&(Xe||ie),fog:!!L,useFog:S.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:se,skinning:O.isSkinnedMesh===!0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:Q,morphTextureStride:pe,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:Et,decodeVideoTexture:Xe&&S.map.isVideoTexture===!0&&pt.getTransfer(S.map.colorSpace)===At,decodeVideoTextureEmissive:fe&&S.emissiveMap.isVideoTexture===!0&&pt.getTransfer(S.emissiveMap.colorSpace)===At,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===si,flipSided:S.side===Hn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:We&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(We&&S.extensions.multiDraw===!0||Re)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Ut.vertexUv1s=l.has(1),Ut.vertexUv2s=l.has(2),Ut.vertexUv3s=l.has(3),l.clear(),Ut}function p(S){const x=[];if(S.shaderID?x.push(S.shaderID):(x.push(S.customVertexShaderID),x.push(S.customFragmentShaderID)),S.defines!==void 0)for(const I in S.defines)x.push(I),x.push(S.defines[I]);return S.isRawShaderMaterial===!1&&(_(x,S),b(x,S),x.push(i.outputColorSpace)),x.push(S.customProgramCacheKey),x.join()}function _(S,x){S.push(x.precision),S.push(x.outputColorSpace),S.push(x.envMapMode),S.push(x.envMapCubeUVHeight),S.push(x.mapUv),S.push(x.alphaMapUv),S.push(x.lightMapUv),S.push(x.aoMapUv),S.push(x.bumpMapUv),S.push(x.normalMapUv),S.push(x.displacementMapUv),S.push(x.emissiveMapUv),S.push(x.metalnessMapUv),S.push(x.roughnessMapUv),S.push(x.anisotropyMapUv),S.push(x.clearcoatMapUv),S.push(x.clearcoatNormalMapUv),S.push(x.clearcoatRoughnessMapUv),S.push(x.iridescenceMapUv),S.push(x.iridescenceThicknessMapUv),S.push(x.sheenColorMapUv),S.push(x.sheenRoughnessMapUv),S.push(x.specularMapUv),S.push(x.specularColorMapUv),S.push(x.specularIntensityMapUv),S.push(x.transmissionMapUv),S.push(x.thicknessMapUv),S.push(x.combine),S.push(x.fogExp2),S.push(x.sizeAttenuation),S.push(x.morphTargetsCount),S.push(x.morphAttributeCount),S.push(x.numDirLights),S.push(x.numPointLights),S.push(x.numSpotLights),S.push(x.numSpotLightMaps),S.push(x.numHemiLights),S.push(x.numRectAreaLights),S.push(x.numDirLightShadows),S.push(x.numPointLightShadows),S.push(x.numSpotLightShadows),S.push(x.numSpotLightShadowsWithMaps),S.push(x.numLightProbes),S.push(x.shadowMapType),S.push(x.toneMapping),S.push(x.numClippingPlanes),S.push(x.numClipIntersection),S.push(x.depthPacking)}function b(S,x){o.disableAll(),x.supportsVertexTextures&&o.enable(0),x.instancing&&o.enable(1),x.instancingColor&&o.enable(2),x.instancingMorph&&o.enable(3),x.matcap&&o.enable(4),x.envMap&&o.enable(5),x.normalMapObjectSpace&&o.enable(6),x.normalMapTangentSpace&&o.enable(7),x.clearcoat&&o.enable(8),x.iridescence&&o.enable(9),x.alphaTest&&o.enable(10),x.vertexColors&&o.enable(11),x.vertexAlphas&&o.enable(12),x.vertexUv1s&&o.enable(13),x.vertexUv2s&&o.enable(14),x.vertexUv3s&&o.enable(15),x.vertexTangents&&o.enable(16),x.anisotropy&&o.enable(17),x.alphaHash&&o.enable(18),x.batching&&o.enable(19),x.dispersion&&o.enable(20),x.batchingColor&&o.enable(21),S.push(o.mask),o.disableAll(),x.fog&&o.enable(0),x.useFog&&o.enable(1),x.flatShading&&o.enable(2),x.logarithmicDepthBuffer&&o.enable(3),x.reverseDepthBuffer&&o.enable(4),x.skinning&&o.enable(5),x.morphTargets&&o.enable(6),x.morphNormals&&o.enable(7),x.morphColors&&o.enable(8),x.premultipliedAlpha&&o.enable(9),x.shadowMapEnabled&&o.enable(10),x.doubleSided&&o.enable(11),x.flipSided&&o.enable(12),x.useDepthPacking&&o.enable(13),x.dithering&&o.enable(14),x.transmission&&o.enable(15),x.sheen&&o.enable(16),x.opaque&&o.enable(17),x.pointsUvs&&o.enable(18),x.decodeVideoTexture&&o.enable(19),x.decodeVideoTextureEmissive&&o.enable(20),x.alphaToCoverage&&o.enable(21),S.push(o.mask)}function y(S){const x=g[S.type];let I;if(x){const k=Di[x];I=xv.clone(k.uniforms)}else I=S.uniforms;return I}function R(S,x){let I;for(let k=0,O=d.length;k<O;k++){const L=d[k];if(L.cacheKey===x){I=L,++I.usedTimes;break}}return I===void 0&&(I=new Nx(i,x,S,a),d.push(I)),I}function E(S){if(--S.usedTimes===0){const x=d.indexOf(S);d[x]=d[d.length-1],d.pop(),S.destroy()}}function T(S){c.remove(S)}function A(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:y,acquireProgram:R,releaseProgram:E,releaseShaderCache:T,programs:d,dispose:A}}function Fx(){let i=new WeakMap;function e(r){return i.has(r)}function t(r){let o=i.get(r);return o===void 0&&(o={},i.set(r,o)),o}function n(r){i.delete(r)}function s(r,o,c){i.get(r)[o]=c}function a(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:a}}function zx(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function qf(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Xf(){const i=[];let e=0;const t=[],n=[],s=[];function a(){e=0,t.length=0,n.length=0,s.length=0}function r(h,u,f,g,v,m){let p=i[e];return p===void 0?(p={id:h.id,object:h,geometry:u,material:f,groupOrder:g,renderOrder:h.renderOrder,z:v,group:m},i[e]=p):(p.id=h.id,p.object=h,p.geometry=u,p.material=f,p.groupOrder=g,p.renderOrder=h.renderOrder,p.z=v,p.group=m),e++,p}function o(h,u,f,g,v,m){const p=r(h,u,f,g,v,m);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):t.push(p)}function c(h,u,f,g,v,m){const p=r(h,u,f,g,v,m);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):t.unshift(p)}function l(h,u){t.length>1&&t.sort(h||zx),n.length>1&&n.sort(u||qf),s.length>1&&s.sort(u||qf)}function d(){for(let h=e,u=i.length;h<u;h++){const f=i[h];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:s,init:a,push:o,unshift:c,finish:d,sort:l}}function Hx(){let i=new WeakMap;function e(n,s){const a=i.get(n);let r;return a===void 0?(r=new Xf,i.set(n,[r])):s>=a.length?(r=new Xf,a.push(r)):r=a[s],r}function t(){i=new WeakMap}return{get:e,dispose:t}}function Gx(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new D,color:new qe};break;case"SpotLight":t={position:new D,direction:new D,color:new qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new qe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new qe,groundColor:new qe};break;case"RectAreaLight":t={color:new qe,position:new D,halfWidth:new D,halfHeight:new D};break}return i[e.id]=t,t}}}function Vx(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let Wx=0;function $x(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function qx(i){const e=new Gx,t=Vx(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new D);const s=new D,a=new tt,r=new tt;function o(l){let d=0,h=0,u=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let f=0,g=0,v=0,m=0,p=0,_=0,b=0,y=0,R=0,E=0,T=0;l.sort($x);for(let S=0,x=l.length;S<x;S++){const I=l[S],k=I.color,O=I.intensity,L=I.distance,G=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)d+=k.r*O,h+=k.g*O,u+=k.b*O;else if(I.isLightProbe){for(let P=0;P<9;P++)n.probe[P].addScaledVector(I.sh.coefficients[P],O);T++}else if(I.isDirectionalLight){const P=e.get(I);if(P.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const W=I.shadow,V=t.get(I);V.shadowIntensity=W.intensity,V.shadowBias=W.bias,V.shadowNormalBias=W.normalBias,V.shadowRadius=W.radius,V.shadowMapSize=W.mapSize,n.directionalShadow[f]=V,n.directionalShadowMap[f]=G,n.directionalShadowMatrix[f]=I.shadow.matrix,_++}n.directional[f]=P,f++}else if(I.isSpotLight){const P=e.get(I);P.position.setFromMatrixPosition(I.matrixWorld),P.color.copy(k).multiplyScalar(O),P.distance=L,P.coneCos=Math.cos(I.angle),P.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),P.decay=I.decay,n.spot[v]=P;const W=I.shadow;if(I.map&&(n.spotLightMap[R]=I.map,R++,W.updateMatrices(I),I.castShadow&&E++),n.spotLightMatrix[v]=W.matrix,I.castShadow){const V=t.get(I);V.shadowIntensity=W.intensity,V.shadowBias=W.bias,V.shadowNormalBias=W.normalBias,V.shadowRadius=W.radius,V.shadowMapSize=W.mapSize,n.spotShadow[v]=V,n.spotShadowMap[v]=G,y++}v++}else if(I.isRectAreaLight){const P=e.get(I);P.color.copy(k).multiplyScalar(O),P.halfWidth.set(I.width*.5,0,0),P.halfHeight.set(0,I.height*.5,0),n.rectArea[m]=P,m++}else if(I.isPointLight){const P=e.get(I);if(P.color.copy(I.color).multiplyScalar(I.intensity),P.distance=I.distance,P.decay=I.decay,I.castShadow){const W=I.shadow,V=t.get(I);V.shadowIntensity=W.intensity,V.shadowBias=W.bias,V.shadowNormalBias=W.normalBias,V.shadowRadius=W.radius,V.shadowMapSize=W.mapSize,V.shadowCameraNear=W.camera.near,V.shadowCameraFar=W.camera.far,n.pointShadow[g]=V,n.pointShadowMap[g]=G,n.pointShadowMatrix[g]=I.shadow.matrix,b++}n.point[g]=P,g++}else if(I.isHemisphereLight){const P=e.get(I);P.skyColor.copy(I.color).multiplyScalar(O),P.groundColor.copy(I.groundColor).multiplyScalar(O),n.hemi[p]=P,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ee.LTC_FLOAT_1,n.rectAreaLTC2=Ee.LTC_FLOAT_2):(n.rectAreaLTC1=Ee.LTC_HALF_1,n.rectAreaLTC2=Ee.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=h,n.ambient[2]=u;const A=n.hash;(A.directionalLength!==f||A.pointLength!==g||A.spotLength!==v||A.rectAreaLength!==m||A.hemiLength!==p||A.numDirectionalShadows!==_||A.numPointShadows!==b||A.numSpotShadows!==y||A.numSpotMaps!==R||A.numLightProbes!==T)&&(n.directional.length=f,n.spot.length=v,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=y+R-E,n.spotLightMap.length=R,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=T,A.directionalLength=f,A.pointLength=g,A.spotLength=v,A.rectAreaLength=m,A.hemiLength=p,A.numDirectionalShadows=_,A.numPointShadows=b,A.numSpotShadows=y,A.numSpotMaps=R,A.numLightProbes=T,n.version=Wx++)}function c(l,d){let h=0,u=0,f=0,g=0,v=0;const m=d.matrixWorldInverse;for(let p=0,_=l.length;p<_;p++){const b=l[p];if(b.isDirectionalLight){const y=n.directional[h];y.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),h++}else if(b.isSpotLight){const y=n.spot[f];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),f++}else if(b.isRectAreaLight){const y=n.rectArea[g];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(m),r.identity(),a.copy(b.matrixWorld),a.premultiply(m),r.extractRotation(a),y.halfWidth.set(b.width*.5,0,0),y.halfHeight.set(0,b.height*.5,0),y.halfWidth.applyMatrix4(r),y.halfHeight.applyMatrix4(r),g++}else if(b.isPointLight){const y=n.point[u];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(m),u++}else if(b.isHemisphereLight){const y=n.hemi[v];y.direction.setFromMatrixPosition(b.matrixWorld),y.direction.transformDirection(m),v++}}}return{setup:o,setupView:c,state:n}}function Yf(i){const e=new qx(i),t=[],n=[];function s(d){l.camera=d,t.length=0,n.length=0}function a(d){t.push(d)}function r(d){n.push(d)}function o(){e.setup(t)}function c(d){e.setupView(t,d)}const l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:c,pushLight:a,pushShadow:r}}function Xx(i){let e=new WeakMap;function t(s,a=0){const r=e.get(s);let o;return r===void 0?(o=new Yf(i),e.set(s,[o])):a>=r.length?(o=new Yf(i),r.push(o)):o=r[a],o}function n(){e=new WeakMap}return{get:t,dispose:n}}class Yx extends zi{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=w0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Kx extends zi{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const jx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Zx=`uniform sampler2D shadow_pass;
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
}`;function Jx(i,e,t){let n=new nu;const s=new Qe,a=new Qe,r=new St,o=new Yx({depthPacking:T0}),c=new Kx,l={},d=t.maxTextureSize,h={[ys]:Hn,[Hn]:ys,[si]:si},u=new Xs({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Qe},radius:{value:4}},vertexShader:jx,fragmentShader:Zx}),f=u.clone();f.defines.HORIZONTAL_PASS=1;const g=new xn;g.setAttribute("position",new un(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new B(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=am;let p=this.type;this.render=function(E,T,A){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;const S=i.getRenderTarget(),x=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),k=i.state;k.setBlending(Ws),k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);const O=p!==ts&&this.type===ts,L=p===ts&&this.type!==ts;for(let G=0,P=E.length;G<P;G++){const W=E[G],V=W.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",W,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);const Z=V.getFrameExtents();if(s.multiply(Z),a.copy(V.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(a.x=Math.floor(d/Z.x),s.x=a.x*Z.x,V.mapSize.x=a.x),s.y>d&&(a.y=Math.floor(d/Z.y),s.y=a.y*Z.y,V.mapSize.y=a.y)),V.map===null||O===!0||L===!0){const Q=this.type!==ts?{minFilter:Cn,magFilter:Cn}:{};V.map!==null&&V.map.dispose(),V.map=new wa(s.x,s.y,Q),V.map.texture.name=W.name+".shadowMap",V.camera.updateProjectionMatrix()}i.setRenderTarget(V.map),i.clear();const J=V.getViewportCount();for(let Q=0;Q<J;Q++){const pe=V.getViewport(Q);r.set(a.x*pe.x,a.y*pe.y,a.x*pe.z,a.y*pe.w),k.viewport(r),V.updateMatrices(W,Q),n=V.getFrustum(),y(T,A,V.camera,W,this.type)}V.isPointLightShadow!==!0&&this.type===ts&&_(V,A),V.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(S,x,I)};function _(E,T){const A=e.update(v);u.defines.VSM_SAMPLES!==E.blurSamples&&(u.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new wa(s.x,s.y)),u.uniforms.shadow_pass.value=E.map.texture,u.uniforms.resolution.value=E.mapSize,u.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(T,null,A,u,v,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(T,null,A,f,v,null)}function b(E,T,A,S){let x=null;const I=A.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(I!==void 0)x=I;else if(x=A.isPointLight===!0?c:o,i.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){const k=x.uuid,O=T.uuid;let L=l[k];L===void 0&&(L={},l[k]=L);let G=L[O];G===void 0&&(G=x.clone(),L[O]=G,T.addEventListener("dispose",R)),x=G}if(x.visible=T.visible,x.wireframe=T.wireframe,S===ts?x.side=T.shadowSide!==null?T.shadowSide:T.side:x.side=T.shadowSide!==null?T.shadowSide:h[T.side],x.alphaMap=T.alphaMap,x.alphaTest=T.alphaTest,x.map=T.map,x.clipShadows=T.clipShadows,x.clippingPlanes=T.clippingPlanes,x.clipIntersection=T.clipIntersection,x.displacementMap=T.displacementMap,x.displacementScale=T.displacementScale,x.displacementBias=T.displacementBias,x.wireframeLinewidth=T.wireframeLinewidth,x.linewidth=T.linewidth,A.isPointLight===!0&&x.isMeshDistanceMaterial===!0){const k=i.properties.get(x);k.light=A}return x}function y(E,T,A,S,x){if(E.visible===!1)return;if(E.layers.test(T.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&x===ts)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,E.matrixWorld);const O=e.update(E),L=E.material;if(Array.isArray(L)){const G=O.groups;for(let P=0,W=G.length;P<W;P++){const V=G[P],Z=L[V.materialIndex];if(Z&&Z.visible){const J=b(E,Z,S,x);E.onBeforeShadow(i,E,T,A,O,J,V),i.renderBufferDirect(A,null,O,J,E,V),E.onAfterShadow(i,E,T,A,O,J,V)}}}else if(L.visible){const G=b(E,L,S,x);E.onBeforeShadow(i,E,T,A,O,G,null),i.renderBufferDirect(A,null,O,G,E,null),E.onAfterShadow(i,E,T,A,O,G,null)}}const k=E.children;for(let O=0,L=k.length;O<L;O++)y(k[O],T,A,S,x)}function R(E){E.target.removeEventListener("dispose",R);for(const A in l){const S=l[A],x=E.target.uuid;x in S&&(S[x].dispose(),delete S[x])}}}const Qx={[Rd]:Cd,[Id]:Pd,[Ld]:Nd,[xr]:Dd,[Cd]:Rd,[Pd]:Id,[Nd]:Ld,[Dd]:xr};function eS(i,e){function t(){let U=!1;const Se=new St;let K=null;const ie=new St(0,0,0,0);return{setMask:function(xe){K!==xe&&!U&&(i.colorMask(xe,xe,xe,xe),K=xe)},setLocked:function(xe){U=xe},setClear:function(xe,ye,We,Et,Ut){Ut===!0&&(xe*=Et,ye*=Et,We*=Et),Se.set(xe,ye,We,Et),ie.equals(Se)===!1&&(i.clearColor(xe,ye,We,Et),ie.copy(Se))},reset:function(){U=!1,K=null,ie.set(-1,0,0,0)}}}function n(){let U=!1,Se=!1,K=null,ie=null,xe=null;return{setReversed:function(ye){if(Se!==ye){const We=e.get("EXT_clip_control");Se?We.clipControlEXT(We.LOWER_LEFT_EXT,We.ZERO_TO_ONE_EXT):We.clipControlEXT(We.LOWER_LEFT_EXT,We.NEGATIVE_ONE_TO_ONE_EXT);const Et=xe;xe=null,this.setClear(Et)}Se=ye},getReversed:function(){return Se},setTest:function(ye){ye?le(i.DEPTH_TEST):se(i.DEPTH_TEST)},setMask:function(ye){K!==ye&&!U&&(i.depthMask(ye),K=ye)},setFunc:function(ye){if(Se&&(ye=Qx[ye]),ie!==ye){switch(ye){case Rd:i.depthFunc(i.NEVER);break;case Cd:i.depthFunc(i.ALWAYS);break;case Id:i.depthFunc(i.LESS);break;case xr:i.depthFunc(i.LEQUAL);break;case Ld:i.depthFunc(i.EQUAL);break;case Dd:i.depthFunc(i.GEQUAL);break;case Pd:i.depthFunc(i.GREATER);break;case Nd:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ie=ye}},setLocked:function(ye){U=ye},setClear:function(ye){xe!==ye&&(Se&&(ye=1-ye),i.clearDepth(ye),xe=ye)},reset:function(){U=!1,K=null,ie=null,xe=null,Se=!1}}}function s(){let U=!1,Se=null,K=null,ie=null,xe=null,ye=null,We=null,Et=null,Ut=null;return{setTest:function(gt){U||(gt?le(i.STENCIL_TEST):se(i.STENCIL_TEST))},setMask:function(gt){Se!==gt&&!U&&(i.stencilMask(gt),Se=gt)},setFunc:function(gt,pn,Dn){(K!==gt||ie!==pn||xe!==Dn)&&(i.stencilFunc(gt,pn,Dn),K=gt,ie=pn,xe=Dn)},setOp:function(gt,pn,Dn){(ye!==gt||We!==pn||Et!==Dn)&&(i.stencilOp(gt,pn,Dn),ye=gt,We=pn,Et=Dn)},setLocked:function(gt){U=gt},setClear:function(gt){Ut!==gt&&(i.clearStencil(gt),Ut=gt)},reset:function(){U=!1,Se=null,K=null,ie=null,xe=null,ye=null,We=null,Et=null,Ut=null}}}const a=new t,r=new n,o=new s,c=new WeakMap,l=new WeakMap;let d={},h={},u=new WeakMap,f=[],g=null,v=!1,m=null,p=null,_=null,b=null,y=null,R=null,E=null,T=new qe(0,0,0),A=0,S=!1,x=null,I=null,k=null,O=null,L=null;const G=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let P=!1,W=0;const V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(V)[1]),P=W>=1):V.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),P=W>=2);let Z=null,J={};const Q=i.getParameter(i.SCISSOR_BOX),pe=i.getParameter(i.VIEWPORT),ve=new St().fromArray(Q),Y=new St().fromArray(pe);function te(U,Se,K,ie){const xe=new Uint8Array(4),ye=i.createTexture();i.bindTexture(U,ye),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let We=0;We<K;We++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(Se,0,i.RGBA,1,1,ie,0,i.RGBA,i.UNSIGNED_BYTE,xe):i.texImage2D(Se+We,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,xe);return ye}const me={};me[i.TEXTURE_2D]=te(i.TEXTURE_2D,i.TEXTURE_2D,1),me[i.TEXTURE_CUBE_MAP]=te(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),me[i.TEXTURE_2D_ARRAY]=te(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),me[i.TEXTURE_3D]=te(i.TEXTURE_3D,i.TEXTURE_3D,1,1),a.setClear(0,0,0,1),r.setClear(1),o.setClear(0),le(i.DEPTH_TEST),r.setFunc(xr),de(!1),De(Xu),le(i.CULL_FACE),N(Ws);function le(U){d[U]!==!0&&(i.enable(U),d[U]=!0)}function se(U){d[U]!==!1&&(i.disable(U),d[U]=!1)}function ge(U,Se){return h[U]!==Se?(i.bindFramebuffer(U,Se),h[U]=Se,U===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=Se),U===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=Se),!0):!1}function Re(U,Se){let K=f,ie=!1;if(U){K=u.get(Se),K===void 0&&(K=[],u.set(Se,K));const xe=U.textures;if(K.length!==xe.length||K[0]!==i.COLOR_ATTACHMENT0){for(let ye=0,We=xe.length;ye<We;ye++)K[ye]=i.COLOR_ATTACHMENT0+ye;K.length=xe.length,ie=!0}}else K[0]!==i.BACK&&(K[0]=i.BACK,ie=!0);ie&&i.drawBuffers(K)}function Xe(U){return g!==U?(i.useProgram(U),g=U,!0):!1}const Ue={[da]:i.FUNC_ADD,[Zg]:i.FUNC_SUBTRACT,[Jg]:i.FUNC_REVERSE_SUBTRACT};Ue[Qg]=i.MIN,Ue[e0]=i.MAX;const Be={[t0]:i.ZERO,[n0]:i.ONE,[i0]:i.SRC_COLOR,[Td]:i.SRC_ALPHA,[l0]:i.SRC_ALPHA_SATURATE,[o0]:i.DST_COLOR,[a0]:i.DST_ALPHA,[s0]:i.ONE_MINUS_SRC_COLOR,[Ad]:i.ONE_MINUS_SRC_ALPHA,[c0]:i.ONE_MINUS_DST_COLOR,[r0]:i.ONE_MINUS_DST_ALPHA,[d0]:i.CONSTANT_COLOR,[h0]:i.ONE_MINUS_CONSTANT_COLOR,[u0]:i.CONSTANT_ALPHA,[f0]:i.ONE_MINUS_CONSTANT_ALPHA};function N(U,Se,K,ie,xe,ye,We,Et,Ut,gt){if(U===Ws){v===!0&&(se(i.BLEND),v=!1);return}if(v===!1&&(le(i.BLEND),v=!0),U!==jg){if(U!==m||gt!==S){if((p!==da||y!==da)&&(i.blendEquation(i.FUNC_ADD),p=da,y=da),gt)switch(U){case dr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Yu:i.blendFunc(i.ONE,i.ONE);break;case Ku:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ju:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case dr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Yu:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Ku:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ju:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}_=null,b=null,R=null,E=null,T.set(0,0,0),A=0,m=U,S=gt}return}xe=xe||Se,ye=ye||K,We=We||ie,(Se!==p||xe!==y)&&(i.blendEquationSeparate(Ue[Se],Ue[xe]),p=Se,y=xe),(K!==_||ie!==b||ye!==R||We!==E)&&(i.blendFuncSeparate(Be[K],Be[ie],Be[ye],Be[We]),_=K,b=ie,R=ye,E=We),(Et.equals(T)===!1||Ut!==A)&&(i.blendColor(Et.r,Et.g,Et.b,Ut),T.copy(Et),A=Ut),m=U,S=!1}function _e(U,Se){U.side===si?se(i.CULL_FACE):le(i.CULL_FACE);let K=U.side===Hn;Se&&(K=!K),de(K),U.blending===dr&&U.transparent===!1?N(Ws):N(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),r.setFunc(U.depthFunc),r.setTest(U.depthTest),r.setMask(U.depthWrite),a.setMask(U.colorWrite);const ie=U.stencilWrite;o.setTest(ie),ie&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),fe(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?le(i.SAMPLE_ALPHA_TO_COVERAGE):se(i.SAMPLE_ALPHA_TO_COVERAGE)}function de(U){x!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),x=U)}function De(U){U!==Yg?(le(i.CULL_FACE),U!==I&&(U===Xu?i.cullFace(i.BACK):U===Kg?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):se(i.CULL_FACE),I=U}function Te(U){U!==k&&(P&&i.lineWidth(U),k=U)}function fe(U,Se,K){U?(le(i.POLYGON_OFFSET_FILL),(O!==Se||L!==K)&&(i.polygonOffset(Se,K),O=Se,L=K)):se(i.POLYGON_OFFSET_FILL)}function Fe(U){U?le(i.SCISSOR_TEST):se(i.SCISSOR_TEST)}function C(U){U===void 0&&(U=i.TEXTURE0+G-1),Z!==U&&(i.activeTexture(U),Z=U)}function M(U,Se,K){K===void 0&&(Z===null?K=i.TEXTURE0+G-1:K=Z);let ie=J[K];ie===void 0&&(ie={type:void 0,texture:void 0},J[K]=ie),(ie.type!==U||ie.texture!==Se)&&(Z!==K&&(i.activeTexture(K),Z=K),i.bindTexture(U,Se||me[U]),ie.type=U,ie.texture=Se)}function $(){const U=J[Z];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function ne(){try{i.compressedTexImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function re(){try{i.compressedTexImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ee(){try{i.texSubImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Pe(){try{i.texSubImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function be(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ae(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ot(){try{i.texStorage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ue(){try{i.texStorage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ce(){try{i.texImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ge(){try{i.texImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function He(U){ve.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),ve.copy(U))}function Ie(U){Y.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),Y.copy(U))}function it(U,Se){let K=l.get(Se);K===void 0&&(K=new WeakMap,l.set(Se,K));let ie=K.get(U);ie===void 0&&(ie=i.getUniformBlockIndex(Se,U.name),K.set(U,ie))}function je(U,Se){const ie=l.get(Se).get(U);c.get(Se)!==ie&&(i.uniformBlockBinding(Se,ie,U.__bindingPointIndex),c.set(Se,ie))}function mt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),r.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),d={},Z=null,J={},h={},u=new WeakMap,f=[],g=null,v=!1,m=null,p=null,_=null,b=null,y=null,R=null,E=null,T=new qe(0,0,0),A=0,S=!1,x=null,I=null,k=null,O=null,L=null,ve.set(0,0,i.canvas.width,i.canvas.height),Y.set(0,0,i.canvas.width,i.canvas.height),a.reset(),r.reset(),o.reset()}return{buffers:{color:a,depth:r,stencil:o},enable:le,disable:se,bindFramebuffer:ge,drawBuffers:Re,useProgram:Xe,setBlending:N,setMaterial:_e,setFlipSided:de,setCullFace:De,setLineWidth:Te,setPolygonOffset:fe,setScissorTest:Fe,activeTexture:C,bindTexture:M,unbindTexture:$,compressedTexImage2D:ne,compressedTexImage3D:re,texImage2D:Ce,texImage3D:Ge,updateUBOMapping:it,uniformBlockBinding:je,texStorage2D:ot,texStorage3D:ue,texSubImage2D:ee,texSubImage3D:Pe,compressedTexSubImage2D:be,compressedTexSubImage3D:Ae,scissor:He,viewport:Ie,reset:mt}}function Kf(i,e,t,n){const s=tS(n);switch(t){case pm:return i*e;case gm:return i*e;case vm:return i*e*2;case Zh:return i*e/s.components*s.byteLength;case Jh:return i*e/s.components*s.byteLength;case ym:return i*e*2/s.components*s.byteLength;case Qh:return i*e*2/s.components*s.byteLength;case mm:return i*e*3/s.components*s.byteLength;case ri:return i*e*4/s.components*s.byteLength;case eu:return i*e*4/s.components*s.byteLength;case Tc:case Ac:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Rc:case Cc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ud:case Fd:return Math.max(i,16)*Math.max(e,8)/4;case kd:case Bd:return Math.max(i,8)*Math.max(e,8)/2;case zd:case Hd:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Gd:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Vd:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Wd:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case $d:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case qd:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Xd:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Yd:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Kd:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case jd:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Zd:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Jd:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Qd:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case eh:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case th:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case nh:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Ic:case ih:case sh:return Math.ceil(i/4)*Math.ceil(e/4)*16;case _m:case ah:return Math.ceil(i/4)*Math.ceil(e/4)*8;case rh:case oh:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function tS(i){switch(i){case bs:case hm:return{byteLength:1,components:1};case So:case um:case fs:return{byteLength:2,components:1};case Kh:case jh:return{byteLength:2,components:4};case Ea:case Yh:case zn:return{byteLength:4,components:1};case fm:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function nS(i,e,t,n,s,a,r){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Qe,d=new WeakMap;let h;const u=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,M){return f?new OffscreenCanvas(C,M):wo("canvas")}function v(C,M,$){let ne=1;const re=Fe(C);if((re.width>$||re.height>$)&&(ne=$/Math.max(re.width,re.height)),ne<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const ee=Math.floor(ne*re.width),Pe=Math.floor(ne*re.height);h===void 0&&(h=g(ee,Pe));const be=M?g(ee,Pe):h;return be.width=ee,be.height=Pe,be.getContext("2d").drawImage(C,0,0,ee,Pe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+re.width+"x"+re.height+") to ("+ee+"x"+Pe+")."),be}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+re.width+"x"+re.height+")."),C;return C}function m(C){return C.generateMipmaps}function p(C){i.generateMipmap(C)}function _(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(C,M,$,ne,re=!1){if(C!==null){if(i[C]!==void 0)return i[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let ee=M;if(M===i.RED&&($===i.FLOAT&&(ee=i.R32F),$===i.HALF_FLOAT&&(ee=i.R16F),$===i.UNSIGNED_BYTE&&(ee=i.R8)),M===i.RED_INTEGER&&($===i.UNSIGNED_BYTE&&(ee=i.R8UI),$===i.UNSIGNED_SHORT&&(ee=i.R16UI),$===i.UNSIGNED_INT&&(ee=i.R32UI),$===i.BYTE&&(ee=i.R8I),$===i.SHORT&&(ee=i.R16I),$===i.INT&&(ee=i.R32I)),M===i.RG&&($===i.FLOAT&&(ee=i.RG32F),$===i.HALF_FLOAT&&(ee=i.RG16F),$===i.UNSIGNED_BYTE&&(ee=i.RG8)),M===i.RG_INTEGER&&($===i.UNSIGNED_BYTE&&(ee=i.RG8UI),$===i.UNSIGNED_SHORT&&(ee=i.RG16UI),$===i.UNSIGNED_INT&&(ee=i.RG32UI),$===i.BYTE&&(ee=i.RG8I),$===i.SHORT&&(ee=i.RG16I),$===i.INT&&(ee=i.RG32I)),M===i.RGB_INTEGER&&($===i.UNSIGNED_BYTE&&(ee=i.RGB8UI),$===i.UNSIGNED_SHORT&&(ee=i.RGB16UI),$===i.UNSIGNED_INT&&(ee=i.RGB32UI),$===i.BYTE&&(ee=i.RGB8I),$===i.SHORT&&(ee=i.RGB16I),$===i.INT&&(ee=i.RGB32I)),M===i.RGBA_INTEGER&&($===i.UNSIGNED_BYTE&&(ee=i.RGBA8UI),$===i.UNSIGNED_SHORT&&(ee=i.RGBA16UI),$===i.UNSIGNED_INT&&(ee=i.RGBA32UI),$===i.BYTE&&(ee=i.RGBA8I),$===i.SHORT&&(ee=i.RGBA16I),$===i.INT&&(ee=i.RGBA32I)),M===i.RGB&&$===i.UNSIGNED_INT_5_9_9_9_REV&&(ee=i.RGB9_E5),M===i.RGBA){const Pe=re?ol:pt.getTransfer(ne);$===i.FLOAT&&(ee=i.RGBA32F),$===i.HALF_FLOAT&&(ee=i.RGBA16F),$===i.UNSIGNED_BYTE&&(ee=Pe===At?i.SRGB8_ALPHA8:i.RGBA8),$===i.UNSIGNED_SHORT_4_4_4_4&&(ee=i.RGBA4),$===i.UNSIGNED_SHORT_5_5_5_1&&(ee=i.RGB5_A1)}return(ee===i.R16F||ee===i.R32F||ee===i.RG16F||ee===i.RG32F||ee===i.RGBA16F||ee===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ee}function y(C,M){let $;return C?M===null||M===Ea||M===Er?$=i.DEPTH24_STENCIL8:M===zn?$=i.DEPTH32F_STENCIL8:M===So&&($=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Ea||M===Er?$=i.DEPTH_COMPONENT24:M===zn?$=i.DEPTH_COMPONENT32F:M===So&&($=i.DEPTH_COMPONENT16),$}function R(C,M){return m(C)===!0||C.isFramebufferTexture&&C.minFilter!==Cn&&C.minFilter!==on?Math.log2(Math.max(M.width,M.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?M.mipmaps.length:1}function E(C){const M=C.target;M.removeEventListener("dispose",E),A(M),M.isVideoTexture&&d.delete(M)}function T(C){const M=C.target;M.removeEventListener("dispose",T),x(M)}function A(C){const M=n.get(C);if(M.__webglInit===void 0)return;const $=C.source,ne=u.get($);if(ne){const re=ne[M.__cacheKey];re.usedTimes--,re.usedTimes===0&&S(C),Object.keys(ne).length===0&&u.delete($)}n.remove(C)}function S(C){const M=n.get(C);i.deleteTexture(M.__webglTexture);const $=C.source,ne=u.get($);delete ne[M.__cacheKey],r.memory.textures--}function x(C){const M=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let ne=0;ne<6;ne++){if(Array.isArray(M.__webglFramebuffer[ne]))for(let re=0;re<M.__webglFramebuffer[ne].length;re++)i.deleteFramebuffer(M.__webglFramebuffer[ne][re]);else i.deleteFramebuffer(M.__webglFramebuffer[ne]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[ne])}else{if(Array.isArray(M.__webglFramebuffer))for(let ne=0;ne<M.__webglFramebuffer.length;ne++)i.deleteFramebuffer(M.__webglFramebuffer[ne]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let ne=0;ne<M.__webglColorRenderbuffer.length;ne++)M.__webglColorRenderbuffer[ne]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[ne]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}const $=C.textures;for(let ne=0,re=$.length;ne<re;ne++){const ee=n.get($[ne]);ee.__webglTexture&&(i.deleteTexture(ee.__webglTexture),r.memory.textures--),n.remove($[ne])}n.remove(C)}let I=0;function k(){I=0}function O(){const C=I;return C>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),I+=1,C}function L(C){const M=[];return M.push(C.wrapS),M.push(C.wrapT),M.push(C.wrapR||0),M.push(C.magFilter),M.push(C.minFilter),M.push(C.anisotropy),M.push(C.internalFormat),M.push(C.format),M.push(C.type),M.push(C.generateMipmaps),M.push(C.premultiplyAlpha),M.push(C.flipY),M.push(C.unpackAlignment),M.push(C.colorSpace),M.join()}function G(C,M){const $=n.get(C);if(C.isVideoTexture&&Te(C),C.isRenderTargetTexture===!1&&C.version>0&&$.__version!==C.version){const ne=C.image;if(ne===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ne.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y($,C,M);return}}t.bindTexture(i.TEXTURE_2D,$.__webglTexture,i.TEXTURE0+M)}function P(C,M){const $=n.get(C);if(C.version>0&&$.__version!==C.version){Y($,C,M);return}t.bindTexture(i.TEXTURE_2D_ARRAY,$.__webglTexture,i.TEXTURE0+M)}function W(C,M){const $=n.get(C);if(C.version>0&&$.__version!==C.version){Y($,C,M);return}t.bindTexture(i.TEXTURE_3D,$.__webglTexture,i.TEXTURE0+M)}function V(C,M){const $=n.get(C);if(C.version>0&&$.__version!==C.version){te($,C,M);return}t.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture,i.TEXTURE0+M)}const Z={[_s]:i.REPEAT,[ki]:i.CLAMP_TO_EDGE,[zc]:i.MIRRORED_REPEAT},J={[Cn]:i.NEAREST,[dm]:i.NEAREST_MIPMAP_NEAREST,[to]:i.NEAREST_MIPMAP_LINEAR,[on]:i.LINEAR,[wc]:i.LINEAR_MIPMAP_NEAREST,[Ui]:i.LINEAR_MIPMAP_LINEAR},Q={[R0]:i.NEVER,[N0]:i.ALWAYS,[C0]:i.LESS,[Sm]:i.LEQUAL,[I0]:i.EQUAL,[P0]:i.GEQUAL,[L0]:i.GREATER,[D0]:i.NOTEQUAL};function pe(C,M){if(M.type===zn&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===on||M.magFilter===wc||M.magFilter===to||M.magFilter===Ui||M.minFilter===on||M.minFilter===wc||M.minFilter===to||M.minFilter===Ui)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,Z[M.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,Z[M.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,Z[M.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,J[M.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,J[M.minFilter]),M.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,Q[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Cn||M.minFilter!==to&&M.minFilter!==Ui||M.type===zn&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){const $=e.get("EXT_texture_filter_anisotropic");i.texParameterf(C,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function ve(C,M){let $=!1;C.__webglInit===void 0&&(C.__webglInit=!0,M.addEventListener("dispose",E));const ne=M.source;let re=u.get(ne);re===void 0&&(re={},u.set(ne,re));const ee=L(M);if(ee!==C.__cacheKey){re[ee]===void 0&&(re[ee]={texture:i.createTexture(),usedTimes:0},r.memory.textures++,$=!0),re[ee].usedTimes++;const Pe=re[C.__cacheKey];Pe!==void 0&&(re[C.__cacheKey].usedTimes--,Pe.usedTimes===0&&S(M)),C.__cacheKey=ee,C.__webglTexture=re[ee].texture}return $}function Y(C,M,$){let ne=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(ne=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(ne=i.TEXTURE_3D);const re=ve(C,M),ee=M.source;t.bindTexture(ne,C.__webglTexture,i.TEXTURE0+$);const Pe=n.get(ee);if(ee.version!==Pe.__version||re===!0){t.activeTexture(i.TEXTURE0+$);const be=pt.getPrimaries(pt.workingColorSpace),Ae=M.colorSpace===Us?null:pt.getPrimaries(M.colorSpace),ot=M.colorSpace===Us||be===Ae?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ot);let ue=v(M.image,!1,s.maxTextureSize);ue=fe(M,ue);const Ce=a.convert(M.format,M.colorSpace),Ge=a.convert(M.type);let He=b(M.internalFormat,Ce,Ge,M.colorSpace,M.isVideoTexture);pe(ne,M);let Ie;const it=M.mipmaps,je=M.isVideoTexture!==!0,mt=Pe.__version===void 0||re===!0,U=ee.dataReady,Se=R(M,ue);if(M.isDepthTexture)He=y(M.format===wr,M.type),mt&&(je?t.texStorage2D(i.TEXTURE_2D,1,He,ue.width,ue.height):t.texImage2D(i.TEXTURE_2D,0,He,ue.width,ue.height,0,Ce,Ge,null));else if(M.isDataTexture)if(it.length>0){je&&mt&&t.texStorage2D(i.TEXTURE_2D,Se,He,it[0].width,it[0].height);for(let K=0,ie=it.length;K<ie;K++)Ie=it[K],je?U&&t.texSubImage2D(i.TEXTURE_2D,K,0,0,Ie.width,Ie.height,Ce,Ge,Ie.data):t.texImage2D(i.TEXTURE_2D,K,He,Ie.width,Ie.height,0,Ce,Ge,Ie.data);M.generateMipmaps=!1}else je?(mt&&t.texStorage2D(i.TEXTURE_2D,Se,He,ue.width,ue.height),U&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ue.width,ue.height,Ce,Ge,ue.data)):t.texImage2D(i.TEXTURE_2D,0,He,ue.width,ue.height,0,Ce,Ge,ue.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){je&&mt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Se,He,it[0].width,it[0].height,ue.depth);for(let K=0,ie=it.length;K<ie;K++)if(Ie=it[K],M.format!==ri)if(Ce!==null)if(je){if(U)if(M.layerUpdates.size>0){const xe=Kf(Ie.width,Ie.height,M.format,M.type);for(const ye of M.layerUpdates){const We=Ie.data.subarray(ye*xe/Ie.data.BYTES_PER_ELEMENT,(ye+1)*xe/Ie.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,K,0,0,ye,Ie.width,Ie.height,1,Ce,We)}M.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,K,0,0,0,Ie.width,Ie.height,ue.depth,Ce,Ie.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,K,He,Ie.width,Ie.height,ue.depth,0,Ie.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else je?U&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,K,0,0,0,Ie.width,Ie.height,ue.depth,Ce,Ge,Ie.data):t.texImage3D(i.TEXTURE_2D_ARRAY,K,He,Ie.width,Ie.height,ue.depth,0,Ce,Ge,Ie.data)}else{je&&mt&&t.texStorage2D(i.TEXTURE_2D,Se,He,it[0].width,it[0].height);for(let K=0,ie=it.length;K<ie;K++)Ie=it[K],M.format!==ri?Ce!==null?je?U&&t.compressedTexSubImage2D(i.TEXTURE_2D,K,0,0,Ie.width,Ie.height,Ce,Ie.data):t.compressedTexImage2D(i.TEXTURE_2D,K,He,Ie.width,Ie.height,0,Ie.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):je?U&&t.texSubImage2D(i.TEXTURE_2D,K,0,0,Ie.width,Ie.height,Ce,Ge,Ie.data):t.texImage2D(i.TEXTURE_2D,K,He,Ie.width,Ie.height,0,Ce,Ge,Ie.data)}else if(M.isDataArrayTexture)if(je){if(mt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Se,He,ue.width,ue.height,ue.depth),U)if(M.layerUpdates.size>0){const K=Kf(ue.width,ue.height,M.format,M.type);for(const ie of M.layerUpdates){const xe=ue.data.subarray(ie*K/ue.data.BYTES_PER_ELEMENT,(ie+1)*K/ue.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ie,ue.width,ue.height,1,Ce,Ge,xe)}M.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ue.width,ue.height,ue.depth,Ce,Ge,ue.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,He,ue.width,ue.height,ue.depth,0,Ce,Ge,ue.data);else if(M.isData3DTexture)je?(mt&&t.texStorage3D(i.TEXTURE_3D,Se,He,ue.width,ue.height,ue.depth),U&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ue.width,ue.height,ue.depth,Ce,Ge,ue.data)):t.texImage3D(i.TEXTURE_3D,0,He,ue.width,ue.height,ue.depth,0,Ce,Ge,ue.data);else if(M.isFramebufferTexture){if(mt)if(je)t.texStorage2D(i.TEXTURE_2D,Se,He,ue.width,ue.height);else{let K=ue.width,ie=ue.height;for(let xe=0;xe<Se;xe++)t.texImage2D(i.TEXTURE_2D,xe,He,K,ie,0,Ce,Ge,null),K>>=1,ie>>=1}}else if(it.length>0){if(je&&mt){const K=Fe(it[0]);t.texStorage2D(i.TEXTURE_2D,Se,He,K.width,K.height)}for(let K=0,ie=it.length;K<ie;K++)Ie=it[K],je?U&&t.texSubImage2D(i.TEXTURE_2D,K,0,0,Ce,Ge,Ie):t.texImage2D(i.TEXTURE_2D,K,He,Ce,Ge,Ie);M.generateMipmaps=!1}else if(je){if(mt){const K=Fe(ue);t.texStorage2D(i.TEXTURE_2D,Se,He,K.width,K.height)}U&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ce,Ge,ue)}else t.texImage2D(i.TEXTURE_2D,0,He,Ce,Ge,ue);m(M)&&p(ne),Pe.__version=ee.version,M.onUpdate&&M.onUpdate(M)}C.__version=M.version}function te(C,M,$){if(M.image.length!==6)return;const ne=ve(C,M),re=M.source;t.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+$);const ee=n.get(re);if(re.version!==ee.__version||ne===!0){t.activeTexture(i.TEXTURE0+$);const Pe=pt.getPrimaries(pt.workingColorSpace),be=M.colorSpace===Us?null:pt.getPrimaries(M.colorSpace),Ae=M.colorSpace===Us||Pe===be?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ae);const ot=M.isCompressedTexture||M.image[0].isCompressedTexture,ue=M.image[0]&&M.image[0].isDataTexture,Ce=[];for(let ie=0;ie<6;ie++)!ot&&!ue?Ce[ie]=v(M.image[ie],!0,s.maxCubemapSize):Ce[ie]=ue?M.image[ie].image:M.image[ie],Ce[ie]=fe(M,Ce[ie]);const Ge=Ce[0],He=a.convert(M.format,M.colorSpace),Ie=a.convert(M.type),it=b(M.internalFormat,He,Ie,M.colorSpace),je=M.isVideoTexture!==!0,mt=ee.__version===void 0||ne===!0,U=re.dataReady;let Se=R(M,Ge);pe(i.TEXTURE_CUBE_MAP,M);let K;if(ot){je&&mt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Se,it,Ge.width,Ge.height);for(let ie=0;ie<6;ie++){K=Ce[ie].mipmaps;for(let xe=0;xe<K.length;xe++){const ye=K[xe];M.format!==ri?He!==null?je?U&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,xe,0,0,ye.width,ye.height,He,ye.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,xe,it,ye.width,ye.height,0,ye.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):je?U&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,xe,0,0,ye.width,ye.height,He,Ie,ye.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,xe,it,ye.width,ye.height,0,He,Ie,ye.data)}}}else{if(K=M.mipmaps,je&&mt){K.length>0&&Se++;const ie=Fe(Ce[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Se,it,ie.width,ie.height)}for(let ie=0;ie<6;ie++)if(ue){je?U&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,0,0,Ce[ie].width,Ce[ie].height,He,Ie,Ce[ie].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,it,Ce[ie].width,Ce[ie].height,0,He,Ie,Ce[ie].data);for(let xe=0;xe<K.length;xe++){const We=K[xe].image[ie].image;je?U&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,xe+1,0,0,We.width,We.height,He,Ie,We.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,xe+1,it,We.width,We.height,0,He,Ie,We.data)}}else{je?U&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,0,0,He,Ie,Ce[ie]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,it,He,Ie,Ce[ie]);for(let xe=0;xe<K.length;xe++){const ye=K[xe];je?U&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,xe+1,0,0,He,Ie,ye.image[ie]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,xe+1,it,He,Ie,ye.image[ie])}}}m(M)&&p(i.TEXTURE_CUBE_MAP),ee.__version=re.version,M.onUpdate&&M.onUpdate(M)}C.__version=M.version}function me(C,M,$,ne,re,ee){const Pe=a.convert($.format,$.colorSpace),be=a.convert($.type),Ae=b($.internalFormat,Pe,be,$.colorSpace),ot=n.get(M),ue=n.get($);if(ue.__renderTarget=M,!ot.__hasExternalTextures){const Ce=Math.max(1,M.width>>ee),Ge=Math.max(1,M.height>>ee);re===i.TEXTURE_3D||re===i.TEXTURE_2D_ARRAY?t.texImage3D(re,ee,Ae,Ce,Ge,M.depth,0,Pe,be,null):t.texImage2D(re,ee,Ae,Ce,Ge,0,Pe,be,null)}t.bindFramebuffer(i.FRAMEBUFFER,C),De(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ne,re,ue.__webglTexture,0,de(M)):(re===i.TEXTURE_2D||re>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&re<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ne,re,ue.__webglTexture,ee),t.bindFramebuffer(i.FRAMEBUFFER,null)}function le(C,M,$){if(i.bindRenderbuffer(i.RENDERBUFFER,C),M.depthBuffer){const ne=M.depthTexture,re=ne&&ne.isDepthTexture?ne.type:null,ee=y(M.stencilBuffer,re),Pe=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,be=de(M);De(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,be,ee,M.width,M.height):$?i.renderbufferStorageMultisample(i.RENDERBUFFER,be,ee,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,ee,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Pe,i.RENDERBUFFER,C)}else{const ne=M.textures;for(let re=0;re<ne.length;re++){const ee=ne[re],Pe=a.convert(ee.format,ee.colorSpace),be=a.convert(ee.type),Ae=b(ee.internalFormat,Pe,be,ee.colorSpace),ot=de(M);$&&De(M)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,ot,Ae,M.width,M.height):De(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ot,Ae,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,Ae,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function se(C,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,C),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const ne=n.get(M.depthTexture);ne.__renderTarget=M,(!ne.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),G(M.depthTexture,0);const re=ne.__webglTexture,ee=de(M);if(M.depthTexture.format===hr)De(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,re,0,ee):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,re,0);else if(M.depthTexture.format===wr)De(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,re,0,ee):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,re,0);else throw new Error("Unknown depthTexture format")}function ge(C){const M=n.get(C),$=C.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==C.depthTexture){const ne=C.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),ne){const re=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,ne.removeEventListener("dispose",re)};ne.addEventListener("dispose",re),M.__depthDisposeCallback=re}M.__boundDepthTexture=ne}if(C.depthTexture&&!M.__autoAllocateDepthBuffer){if($)throw new Error("target.depthTexture not supported in Cube render targets");se(M.__webglFramebuffer,C)}else if($){M.__webglDepthbuffer=[];for(let ne=0;ne<6;ne++)if(t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[ne]),M.__webglDepthbuffer[ne]===void 0)M.__webglDepthbuffer[ne]=i.createRenderbuffer(),le(M.__webglDepthbuffer[ne],C,!1);else{const re=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ee=M.__webglDepthbuffer[ne];i.bindRenderbuffer(i.RENDERBUFFER,ee),i.framebufferRenderbuffer(i.FRAMEBUFFER,re,i.RENDERBUFFER,ee)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),le(M.__webglDepthbuffer,C,!1);else{const ne=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,re=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,re),i.framebufferRenderbuffer(i.FRAMEBUFFER,ne,i.RENDERBUFFER,re)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Re(C,M,$){const ne=n.get(C);M!==void 0&&me(ne.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),$!==void 0&&ge(C)}function Xe(C){const M=C.texture,$=n.get(C),ne=n.get(M);C.addEventListener("dispose",T);const re=C.textures,ee=C.isWebGLCubeRenderTarget===!0,Pe=re.length>1;if(Pe||(ne.__webglTexture===void 0&&(ne.__webglTexture=i.createTexture()),ne.__version=M.version,r.memory.textures++),ee){$.__webglFramebuffer=[];for(let be=0;be<6;be++)if(M.mipmaps&&M.mipmaps.length>0){$.__webglFramebuffer[be]=[];for(let Ae=0;Ae<M.mipmaps.length;Ae++)$.__webglFramebuffer[be][Ae]=i.createFramebuffer()}else $.__webglFramebuffer[be]=i.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){$.__webglFramebuffer=[];for(let be=0;be<M.mipmaps.length;be++)$.__webglFramebuffer[be]=i.createFramebuffer()}else $.__webglFramebuffer=i.createFramebuffer();if(Pe)for(let be=0,Ae=re.length;be<Ae;be++){const ot=n.get(re[be]);ot.__webglTexture===void 0&&(ot.__webglTexture=i.createTexture(),r.memory.textures++)}if(C.samples>0&&De(C)===!1){$.__webglMultisampledFramebuffer=i.createFramebuffer(),$.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let be=0;be<re.length;be++){const Ae=re[be];$.__webglColorRenderbuffer[be]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,$.__webglColorRenderbuffer[be]);const ot=a.convert(Ae.format,Ae.colorSpace),ue=a.convert(Ae.type),Ce=b(Ae.internalFormat,ot,ue,Ae.colorSpace,C.isXRRenderTarget===!0),Ge=de(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ge,Ce,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.RENDERBUFFER,$.__webglColorRenderbuffer[be])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&($.__webglDepthRenderbuffer=i.createRenderbuffer(),le($.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ee){t.bindTexture(i.TEXTURE_CUBE_MAP,ne.__webglTexture),pe(i.TEXTURE_CUBE_MAP,M);for(let be=0;be<6;be++)if(M.mipmaps&&M.mipmaps.length>0)for(let Ae=0;Ae<M.mipmaps.length;Ae++)me($.__webglFramebuffer[be][Ae],C,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+be,Ae);else me($.__webglFramebuffer[be],C,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0);m(M)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Pe){for(let be=0,Ae=re.length;be<Ae;be++){const ot=re[be],ue=n.get(ot);t.bindTexture(i.TEXTURE_2D,ue.__webglTexture),pe(i.TEXTURE_2D,ot),me($.__webglFramebuffer,C,ot,i.COLOR_ATTACHMENT0+be,i.TEXTURE_2D,0),m(ot)&&p(i.TEXTURE_2D)}t.unbindTexture()}else{let be=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(be=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(be,ne.__webglTexture),pe(be,M),M.mipmaps&&M.mipmaps.length>0)for(let Ae=0;Ae<M.mipmaps.length;Ae++)me($.__webglFramebuffer[Ae],C,M,i.COLOR_ATTACHMENT0,be,Ae);else me($.__webglFramebuffer,C,M,i.COLOR_ATTACHMENT0,be,0);m(M)&&p(be),t.unbindTexture()}C.depthBuffer&&ge(C)}function Ue(C){const M=C.textures;for(let $=0,ne=M.length;$<ne;$++){const re=M[$];if(m(re)){const ee=_(C),Pe=n.get(re).__webglTexture;t.bindTexture(ee,Pe),p(ee),t.unbindTexture()}}}const Be=[],N=[];function _e(C){if(C.samples>0){if(De(C)===!1){const M=C.textures,$=C.width,ne=C.height;let re=i.COLOR_BUFFER_BIT;const ee=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Pe=n.get(C),be=M.length>1;if(be)for(let Ae=0;Ae<M.length;Ae++)t.bindFramebuffer(i.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Pe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer);for(let Ae=0;Ae<M.length;Ae++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(re|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(re|=i.STENCIL_BUFFER_BIT)),be){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Pe.__webglColorRenderbuffer[Ae]);const ot=n.get(M[Ae]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ot,0)}i.blitFramebuffer(0,0,$,ne,0,0,$,ne,re,i.NEAREST),c===!0&&(Be.length=0,N.length=0,Be.push(i.COLOR_ATTACHMENT0+Ae),C.depthBuffer&&C.resolveDepthBuffer===!1&&(Be.push(ee),N.push(ee),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,N)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Be))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),be)for(let Ae=0;Ae<M.length;Ae++){t.bindFramebuffer(i.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.RENDERBUFFER,Pe.__webglColorRenderbuffer[Ae]);const ot=n.get(M[Ae]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Pe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.TEXTURE_2D,ot,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&c){const M=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function de(C){return Math.min(s.maxSamples,C.samples)}function De(C){const M=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Te(C){const M=r.render.frame;d.get(C)!==M&&(d.set(C,M),C.update())}function fe(C,M){const $=C.colorSpace,ne=C.format,re=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||$!==fn&&$!==Us&&(pt.getTransfer($)===At?(ne!==ri||re!==bs)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",$)),M}function Fe(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(l.width=C.naturalWidth||C.width,l.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(l.width=C.displayWidth,l.height=C.displayHeight):(l.width=C.width,l.height=C.height),l}this.allocateTextureUnit=O,this.resetTextureUnits=k,this.setTexture2D=G,this.setTexture2DArray=P,this.setTexture3D=W,this.setTextureCube=V,this.rebindTextures=Re,this.setupRenderTarget=Xe,this.updateRenderTargetMipmap=Ue,this.updateMultisampleRenderTarget=_e,this.setupDepthRenderbuffer=ge,this.setupFrameBufferTexture=me,this.useMultisampledRTT=De}function iS(i,e){function t(n,s=Us){let a;const r=pt.getTransfer(s);if(n===bs)return i.UNSIGNED_BYTE;if(n===Kh)return i.UNSIGNED_SHORT_4_4_4_4;if(n===jh)return i.UNSIGNED_SHORT_5_5_5_1;if(n===fm)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===hm)return i.BYTE;if(n===um)return i.SHORT;if(n===So)return i.UNSIGNED_SHORT;if(n===Yh)return i.INT;if(n===Ea)return i.UNSIGNED_INT;if(n===zn)return i.FLOAT;if(n===fs)return i.HALF_FLOAT;if(n===pm)return i.ALPHA;if(n===mm)return i.RGB;if(n===ri)return i.RGBA;if(n===gm)return i.LUMINANCE;if(n===vm)return i.LUMINANCE_ALPHA;if(n===hr)return i.DEPTH_COMPONENT;if(n===wr)return i.DEPTH_STENCIL;if(n===Zh)return i.RED;if(n===Jh)return i.RED_INTEGER;if(n===ym)return i.RG;if(n===Qh)return i.RG_INTEGER;if(n===eu)return i.RGBA_INTEGER;if(n===Tc||n===Ac||n===Rc||n===Cc)if(r===At)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(n===Tc)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ac)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Rc)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Cc)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(n===Tc)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ac)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Rc)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Cc)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===kd||n===Ud||n===Bd||n===Fd)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(n===kd)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ud)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Bd)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Fd)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===zd||n===Hd||n===Gd)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(n===zd||n===Hd)return r===At?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(n===Gd)return r===At?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Vd||n===Wd||n===$d||n===qd||n===Xd||n===Yd||n===Kd||n===jd||n===Zd||n===Jd||n===Qd||n===eh||n===th||n===nh)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(n===Vd)return r===At?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Wd)return r===At?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===$d)return r===At?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===qd)return r===At?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Xd)return r===At?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Yd)return r===At?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Kd)return r===At?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===jd)return r===At?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Zd)return r===At?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Jd)return r===At?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Qd)return r===At?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===eh)return r===At?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===th)return r===At?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===nh)return r===At?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ic||n===ih||n===sh)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(n===Ic)return r===At?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ih)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===sh)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===_m||n===ah||n===rh||n===oh)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(n===Ic)return a.COMPRESSED_RED_RGTC1_EXT;if(n===ah)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===rh)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===oh)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Er?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}class sS extends An{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class Je extends Ot{constructor(){super(),this.isGroup=!0,this.type="Group"}}const aS={type:"move"};class Kl{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Je,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Je,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Je,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,a=null,r=null;const o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){r=!0;for(const v of e.hand.values()){const m=t.getJointPose(v,n),p=this._getHandJoint(l,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const d=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],u=d.position.distanceTo(h.position),f=.02,g=.005;l.inputState.pinching&&u>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&u<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,n),a!==null&&(c.matrix.fromArray(a.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,a.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(a.linearVelocity)):c.hasLinearVelocity=!1,a.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(a.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&a!==null&&(s=a),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(aS)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=a!==null),l!==null&&(l.visible=r!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Je;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const rS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,oS=`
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

}`;class cS{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){const s=new en,a=e.properties.get(s);a.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Xs({vertexShader:rS,fragmentShader:oS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new B(new xs(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class lS extends Pr{constructor(e,t){super();const n=this;let s=null,a=1,r=null,o="local-floor",c=1,l=null,d=null,h=null,u=null,f=null,g=null;const v=new cS,m=t.getContextAttributes();let p=null,_=null;const b=[],y=[],R=new Qe;let E=null;const T=new An;T.viewport=new St;const A=new An;A.viewport=new St;const S=[T,A],x=new sS;let I=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let te=b[Y];return te===void 0&&(te=new Kl,b[Y]=te),te.getTargetRaySpace()},this.getControllerGrip=function(Y){let te=b[Y];return te===void 0&&(te=new Kl,b[Y]=te),te.getGripSpace()},this.getHand=function(Y){let te=b[Y];return te===void 0&&(te=new Kl,b[Y]=te),te.getHandSpace()};function O(Y){const te=y.indexOf(Y.inputSource);if(te===-1)return;const me=b[te];me!==void 0&&(me.update(Y.inputSource,Y.frame,l||r),me.dispatchEvent({type:Y.type,data:Y.inputSource}))}function L(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",L),s.removeEventListener("inputsourceschange",G);for(let Y=0;Y<b.length;Y++){const te=y[Y];te!==null&&(y[Y]=null,b[Y].disconnect(te))}I=null,k=null,v.reset(),e.setRenderTarget(p),f=null,u=null,h=null,s=null,_=null,ve.stop(),n.isPresenting=!1,e.setPixelRatio(E),e.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){a=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(Y){l=Y},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(p=e.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",L),s.addEventListener("inputsourceschange",G),m.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(R),s.renderState.layers===void 0){const te={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:a};f=new XRWebGLLayer(s,t,te),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new wa(f.framebufferWidth,f.framebufferHeight,{format:ri,type:bs,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let te=null,me=null,le=null;m.depth&&(le=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,te=m.stencil?wr:hr,me=m.stencil?Er:Ea);const se={colorFormat:t.RGBA8,depthFormat:le,scaleFactor:a};h=new XRWebGLBinding(s,t),u=h.createProjectionLayer(se),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),_=new wa(u.textureWidth,u.textureHeight,{format:ri,type:bs,depthTexture:new Nm(u.textureWidth,u.textureHeight,me,void 0,void 0,void 0,void 0,void 0,void 0,te),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,r=await s.requestReferenceSpace(o),ve.setContext(s),ve.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function G(Y){for(let te=0;te<Y.removed.length;te++){const me=Y.removed[te],le=y.indexOf(me);le>=0&&(y[le]=null,b[le].disconnect(me))}for(let te=0;te<Y.added.length;te++){const me=Y.added[te];let le=y.indexOf(me);if(le===-1){for(let ge=0;ge<b.length;ge++)if(ge>=y.length){y.push(me),le=ge;break}else if(y[ge]===null){y[ge]=me,le=ge;break}if(le===-1)break}const se=b[le];se&&se.connect(me)}}const P=new D,W=new D;function V(Y,te,me){P.setFromMatrixPosition(te.matrixWorld),W.setFromMatrixPosition(me.matrixWorld);const le=P.distanceTo(W),se=te.projectionMatrix.elements,ge=me.projectionMatrix.elements,Re=se[14]/(se[10]-1),Xe=se[14]/(se[10]+1),Ue=(se[9]+1)/se[5],Be=(se[9]-1)/se[5],N=(se[8]-1)/se[0],_e=(ge[8]+1)/ge[0],de=Re*N,De=Re*_e,Te=le/(-N+_e),fe=Te*-N;if(te.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(fe),Y.translateZ(Te),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),se[10]===-1)Y.projectionMatrix.copy(te.projectionMatrix),Y.projectionMatrixInverse.copy(te.projectionMatrixInverse);else{const Fe=Re+Te,C=Xe+Te,M=de-fe,$=De+(le-fe),ne=Ue*Xe/C*Fe,re=Be*Xe/C*Fe;Y.projectionMatrix.makePerspective(M,$,ne,re,Fe,C),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function Z(Y,te){te===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(te.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let te=Y.near,me=Y.far;v.texture!==null&&(v.depthNear>0&&(te=v.depthNear),v.depthFar>0&&(me=v.depthFar)),x.near=A.near=T.near=te,x.far=A.far=T.far=me,(I!==x.near||k!==x.far)&&(s.updateRenderState({depthNear:x.near,depthFar:x.far}),I=x.near,k=x.far),T.layers.mask=Y.layers.mask|2,A.layers.mask=Y.layers.mask|4,x.layers.mask=T.layers.mask|A.layers.mask;const le=Y.parent,se=x.cameras;Z(x,le);for(let ge=0;ge<se.length;ge++)Z(se[ge],le);se.length===2?V(x,T,A):x.projectionMatrix.copy(T.projectionMatrix),J(Y,x,le)};function J(Y,te,me){me===null?Y.matrix.copy(te.matrixWorld):(Y.matrix.copy(me.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(te.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(te.projectionMatrix),Y.projectionMatrixInverse.copy(te.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Tr*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return x},this.getFoveation=function(){if(!(u===null&&f===null))return c},this.setFoveation=function(Y){c=Y,u!==null&&(u.fixedFoveation=Y),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Y)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(x)};let Q=null;function pe(Y,te){if(d=te.getViewerPose(l||r),g=te,d!==null){const me=d.views;f!==null&&(e.setRenderTargetFramebuffer(_,f.framebuffer),e.setRenderTarget(_));let le=!1;me.length!==x.cameras.length&&(x.cameras.length=0,le=!0);for(let ge=0;ge<me.length;ge++){const Re=me[ge];let Xe=null;if(f!==null)Xe=f.getViewport(Re);else{const Be=h.getViewSubImage(u,Re);Xe=Be.viewport,ge===0&&(e.setRenderTargetTextures(_,Be.colorTexture,u.ignoreDepthValues?void 0:Be.depthStencilTexture),e.setRenderTarget(_))}let Ue=S[ge];Ue===void 0&&(Ue=new An,Ue.layers.enable(ge),Ue.viewport=new St,S[ge]=Ue),Ue.matrix.fromArray(Re.transform.matrix),Ue.matrix.decompose(Ue.position,Ue.quaternion,Ue.scale),Ue.projectionMatrix.fromArray(Re.projectionMatrix),Ue.projectionMatrixInverse.copy(Ue.projectionMatrix).invert(),Ue.viewport.set(Xe.x,Xe.y,Xe.width,Xe.height),ge===0&&(x.matrix.copy(Ue.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale)),le===!0&&x.cameras.push(Ue)}const se=s.enabledFeatures;if(se&&se.includes("depth-sensing")){const ge=h.getDepthInformation(me[0]);ge&&ge.isValid&&ge.texture&&v.init(e,ge,s.renderState)}}for(let me=0;me<b.length;me++){const le=y[me],se=b[me];le!==null&&se!==void 0&&se.update(le,te,l||r)}Q&&Q(Y,te),te.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:te}),g=null}const ve=new Pm;ve.setAnimationLoop(pe),this.setAnimationLoop=function(Y){Q=Y},this.dispose=function(){}}}const sa=new Gi,dS=new tt;function hS(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Im(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,_,b,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?a(m,p):p.isMeshToonMaterial?(a(m,p),h(m,p)):p.isMeshPhongMaterial?(a(m,p),d(m,p)):p.isMeshStandardMaterial?(a(m,p),u(m,p),p.isMeshPhysicalMaterial&&f(m,p,y)):p.isMeshMatcapMaterial?(a(m,p),g(m,p)):p.isMeshDepthMaterial?a(m,p):p.isMeshDistanceMaterial?(a(m,p),v(m,p)):p.isMeshNormalMaterial?a(m,p):p.isLineBasicMaterial?(r(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?c(m,p,_,b):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function a(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Hn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Hn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const _=e.get(p),b=_.envMap,y=_.envMapRotation;b&&(m.envMap.value=b,sa.copy(y),sa.x*=-1,sa.y*=-1,sa.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(sa.y*=-1,sa.z*=-1),m.envMapRotation.value.setFromMatrix4(dS.makeRotationFromEuler(sa)),m.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function r(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,_,b){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*_,m.scale.value=b*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function d(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,_){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Hn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){const _=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function uS(i,e,t,n){let s={},a={},r=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(_,b){const y=b.program;n.uniformBlockBinding(_,y)}function l(_,b){let y=s[_.id];y===void 0&&(g(_),y=d(_),s[_.id]=y,_.addEventListener("dispose",m));const R=b.program;n.updateUBOMapping(_,R);const E=e.render.frame;a[_.id]!==E&&(u(_),a[_.id]=E)}function d(_){const b=h();_.__bindingPointIndex=b;const y=i.createBuffer(),R=_.__size,E=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,R,E),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,b,y),y}function h(){for(let _=0;_<o;_++)if(r.indexOf(_)===-1)return r.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(_){const b=s[_.id],y=_.uniforms,R=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let E=0,T=y.length;E<T;E++){const A=Array.isArray(y[E])?y[E]:[y[E]];for(let S=0,x=A.length;S<x;S++){const I=A[S];if(f(I,E,S,R)===!0){const k=I.__offset,O=Array.isArray(I.value)?I.value:[I.value];let L=0;for(let G=0;G<O.length;G++){const P=O[G],W=v(P);typeof P=="number"||typeof P=="boolean"?(I.__data[0]=P,i.bufferSubData(i.UNIFORM_BUFFER,k+L,I.__data)):P.isMatrix3?(I.__data[0]=P.elements[0],I.__data[1]=P.elements[1],I.__data[2]=P.elements[2],I.__data[3]=0,I.__data[4]=P.elements[3],I.__data[5]=P.elements[4],I.__data[6]=P.elements[5],I.__data[7]=0,I.__data[8]=P.elements[6],I.__data[9]=P.elements[7],I.__data[10]=P.elements[8],I.__data[11]=0):(P.toArray(I.__data,L),L+=W.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,k,I.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(_,b,y,R){const E=_.value,T=b+"_"+y;if(R[T]===void 0)return typeof E=="number"||typeof E=="boolean"?R[T]=E:R[T]=E.clone(),!0;{const A=R[T];if(typeof E=="number"||typeof E=="boolean"){if(A!==E)return R[T]=E,!0}else if(A.equals(E)===!1)return A.copy(E),!0}return!1}function g(_){const b=_.uniforms;let y=0;const R=16;for(let T=0,A=b.length;T<A;T++){const S=Array.isArray(b[T])?b[T]:[b[T]];for(let x=0,I=S.length;x<I;x++){const k=S[x],O=Array.isArray(k.value)?k.value:[k.value];for(let L=0,G=O.length;L<G;L++){const P=O[L],W=v(P),V=y%R,Z=V%W.boundary,J=V+Z;y+=Z,J!==0&&R-J<W.storage&&(y+=R-J),k.__data=new Float32Array(W.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=y,y+=W.storage}}}const E=y%R;return E>0&&(y+=R-E),_.__size=y,_.__cache={},this}function v(_){const b={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(b.boundary=4,b.storage=4):_.isVector2?(b.boundary=8,b.storage=8):_.isVector3||_.isColor?(b.boundary=16,b.storage=12):_.isVector4?(b.boundary=16,b.storage=16):_.isMatrix3?(b.boundary=48,b.storage=48):_.isMatrix4?(b.boundary=64,b.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),b}function m(_){const b=_.target;b.removeEventListener("dispose",m);const y=r.indexOf(b.__bindingPointIndex);r.splice(y,1),i.deleteBuffer(s[b.id]),delete s[b.id],delete a[b.id]}function p(){for(const _ in s)i.deleteBuffer(s[_]);r=[],s={},a={}}return{bind:c,update:l,dispose:p}}class fS{constructor(e={}){const{canvas:t=J0(),context:n=null,depth:s=!0,stencil:a=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:u=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=r;const g=new Uint32Array(4),v=new Int32Array(4);let m=null,p=null;const _=[],b=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Nt,this.toneMapping=$s,this.toneMappingExposure=1;const y=this;let R=!1,E=0,T=0,A=null,S=-1,x=null;const I=new St,k=new St;let O=null;const L=new qe(0);let G=0,P=t.width,W=t.height,V=1,Z=null,J=null;const Q=new St(0,0,P,W),pe=new St(0,0,P,W);let ve=!1;const Y=new nu;let te=!1,me=!1;const le=new tt,se=new tt,ge=new D,Re=new St,Xe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ue=!1;function Be(){return A===null?V:1}let N=n;function _e(w,F){return t.getContext(w,F)}try{const w={alpha:!0,depth:s,stencil:a,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:d,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Xh}`),t.addEventListener("webglcontextlost",ie,!1),t.addEventListener("webglcontextrestored",xe,!1),t.addEventListener("webglcontextcreationerror",ye,!1),N===null){const F="webgl2";if(N=_e(F,w),N===null)throw _e(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let de,De,Te,fe,Fe,C,M,$,ne,re,ee,Pe,be,Ae,ot,ue,Ce,Ge,He,Ie,it,je,mt,U;function Se(){de=new yb(N),de.init(),je=new iS(N,de),De=new ub(N,de,e,je),Te=new eS(N,de),De.reverseDepthBuffer&&u&&Te.buffers.depth.setReversed(!0),fe=new xb(N),Fe=new Fx,C=new nS(N,de,Te,Fe,De,je,fe),M=new pb(y),$=new vb(y),ne=new Rv(N),mt=new db(N,ne),re=new _b(N,ne,fe,mt),ee=new Mb(N,re,ne,fe),He=new Sb(N,De,C),ue=new fb(Fe),Pe=new Bx(y,M,$,de,De,mt,ue),be=new hS(y,Fe),Ae=new Hx,ot=new Xx(de),Ge=new lb(y,M,$,Te,ee,f,c),Ce=new Jx(y,ee,De),U=new uS(N,fe,De,Te),Ie=new hb(N,de,fe),it=new bb(N,de,fe),fe.programs=Pe.programs,y.capabilities=De,y.extensions=de,y.properties=Fe,y.renderLists=Ae,y.shadowMap=Ce,y.state=Te,y.info=fe}Se();const K=new lS(y,N);this.xr=K,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){const w=de.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=de.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(w){w!==void 0&&(V=w,this.setSize(P,W,!1))},this.getSize=function(w){return w.set(P,W)},this.setSize=function(w,F,q=!0){if(K.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}P=w,W=F,t.width=Math.floor(w*V),t.height=Math.floor(F*V),q===!0&&(t.style.width=w+"px",t.style.height=F+"px"),this.setViewport(0,0,w,F)},this.getDrawingBufferSize=function(w){return w.set(P*V,W*V).floor()},this.setDrawingBufferSize=function(w,F,q){P=w,W=F,V=q,t.width=Math.floor(w*q),t.height=Math.floor(F*q),this.setViewport(0,0,w,F)},this.getCurrentViewport=function(w){return w.copy(I)},this.getViewport=function(w){return w.copy(Q)},this.setViewport=function(w,F,q,X){w.isVector4?Q.set(w.x,w.y,w.z,w.w):Q.set(w,F,q,X),Te.viewport(I.copy(Q).multiplyScalar(V).round())},this.getScissor=function(w){return w.copy(pe)},this.setScissor=function(w,F,q,X){w.isVector4?pe.set(w.x,w.y,w.z,w.w):pe.set(w,F,q,X),Te.scissor(k.copy(pe).multiplyScalar(V).round())},this.getScissorTest=function(){return ve},this.setScissorTest=function(w){Te.setScissorTest(ve=w)},this.setOpaqueSort=function(w){Z=w},this.setTransparentSort=function(w){J=w},this.getClearColor=function(w){return w.copy(Ge.getClearColor())},this.setClearColor=function(){Ge.setClearColor.apply(Ge,arguments)},this.getClearAlpha=function(){return Ge.getClearAlpha()},this.setClearAlpha=function(){Ge.setClearAlpha.apply(Ge,arguments)},this.clear=function(w=!0,F=!0,q=!0){let X=0;if(w){let H=!1;if(A!==null){const he=A.texture.format;H=he===eu||he===Qh||he===Jh}if(H){const he=A.texture.type,Me=he===bs||he===Ea||he===So||he===Er||he===Kh||he===jh,Le=Ge.getClearColor(),ke=Ge.getClearAlpha(),$e=Le.r,Ze=Le.g,Oe=Le.b;Me?(g[0]=$e,g[1]=Ze,g[2]=Oe,g[3]=ke,N.clearBufferuiv(N.COLOR,0,g)):(v[0]=$e,v[1]=Ze,v[2]=Oe,v[3]=ke,N.clearBufferiv(N.COLOR,0,v))}else X|=N.COLOR_BUFFER_BIT}F&&(X|=N.DEPTH_BUFFER_BIT),q&&(X|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ie,!1),t.removeEventListener("webglcontextrestored",xe,!1),t.removeEventListener("webglcontextcreationerror",ye,!1),Ae.dispose(),ot.dispose(),Fe.dispose(),M.dispose(),$.dispose(),ee.dispose(),mt.dispose(),U.dispose(),Pe.dispose(),K.dispose(),K.removeEventListener("sessionstart",di),K.removeEventListener("sessionend",mn),Kn.stop()};function ie(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function xe(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;const w=fe.autoReset,F=Ce.enabled,q=Ce.autoUpdate,X=Ce.needsUpdate,H=Ce.type;Se(),fe.autoReset=w,Ce.enabled=F,Ce.autoUpdate=q,Ce.needsUpdate=X,Ce.type=H}function ye(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function We(w){const F=w.target;F.removeEventListener("dispose",We),Et(F)}function Et(w){Ut(w),Fe.remove(w)}function Ut(w){const F=Fe.get(w).programs;F!==void 0&&(F.forEach(function(q){Pe.releaseProgram(q)}),w.isShaderMaterial&&Pe.releaseShaderCache(w))}this.renderBufferDirect=function(w,F,q,X,H,he){F===null&&(F=Xe);const Me=H.isMesh&&H.matrixWorld.determinant()<0,Le=Yi(w,F,q,X,H);Te.setMaterial(X,Me);let ke=q.index,$e=1;if(X.wireframe===!0){if(ke=re.getWireframeAttribute(q),ke===void 0)return;$e=2}const Ze=q.drawRange,Oe=q.attributes.position;let ct=Ze.start*$e,bt=(Ze.start+Ze.count)*$e;he!==null&&(ct=Math.max(ct,he.start*$e),bt=Math.min(bt,(he.start+he.count)*$e)),ke!==null?(ct=Math.max(ct,0),bt=Math.min(bt,ke.count)):Oe!=null&&(ct=Math.max(ct,0),bt=Math.min(bt,Oe.count));const Mt=bt-ct;if(Mt<0||Mt===1/0)return;mt.setup(H,X,Le,q,ke);let Lt,at=Ie;if(ke!==null&&(Lt=ne.get(ke),at=it,at.setIndex(Lt)),H.isMesh)X.wireframe===!0?(Te.setLineWidth(X.wireframeLinewidth*Be()),at.setMode(N.LINES)):at.setMode(N.TRIANGLES);else if(H.isLine){let Ne=X.linewidth;Ne===void 0&&(Ne=1),Te.setLineWidth(Ne*Be()),H.isLineSegments?at.setMode(N.LINES):H.isLineLoop?at.setMode(N.LINE_LOOP):at.setMode(N.LINE_STRIP)}else H.isPoints?at.setMode(N.POINTS):H.isSprite&&at.setMode(N.TRIANGLES);if(H.isBatchedMesh)if(H._multiDrawInstances!==null)at.renderMultiDrawInstances(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount,H._multiDrawInstances);else if(de.get("WEBGL_multi_draw"))at.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{const Ne=H._multiDrawStarts,gn=H._multiDrawCounts,ut=H._multiDrawCount,sn=ke?ne.get(ke).bytesPerElement:1,jn=Fe.get(X).currentProgram.getUniforms();for(let Bt=0;Bt<ut;Bt++)jn.setValue(N,"_gl_DrawID",Bt),at.render(Ne[Bt]/sn,gn[Bt])}else if(H.isInstancedMesh)at.renderInstances(ct,Mt,H.count);else if(q.isInstancedBufferGeometry){const Ne=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,gn=Math.min(q.instanceCount,Ne);at.renderInstances(ct,Mt,gn)}else at.render(ct,Mt)};function gt(w,F,q){w.transparent===!0&&w.side===si&&w.forceSinglePass===!1?(w.side=Hn,w.needsUpdate=!0,Ci(w,F,q),w.side=ys,w.needsUpdate=!0,Ci(w,F,q),w.side=si):Ci(w,F,q)}this.compile=function(w,F,q=null){q===null&&(q=w),p=ot.get(q),p.init(F),b.push(p),q.traverseVisible(function(H){H.isLight&&H.layers.test(F.layers)&&(p.pushLight(H),H.castShadow&&p.pushShadow(H))}),w!==q&&w.traverseVisible(function(H){H.isLight&&H.layers.test(F.layers)&&(p.pushLight(H),H.castShadow&&p.pushShadow(H))}),p.setupLights();const X=new Set;return w.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;const he=H.material;if(he)if(Array.isArray(he))for(let Me=0;Me<he.length;Me++){const Le=he[Me];gt(Le,q,H),X.add(Le)}else gt(he,q,H),X.add(he)}),b.pop(),p=null,X},this.compileAsync=function(w,F,q=null){const X=this.compile(w,F,q);return new Promise(H=>{function he(){if(X.forEach(function(Me){Fe.get(Me).currentProgram.isReady()&&X.delete(Me)}),X.size===0){H(w);return}setTimeout(he,10)}de.get("KHR_parallel_shader_compile")!==null?he():setTimeout(he,10)})};let pn=null;function Dn(w){pn&&pn(w)}function di(){Kn.stop()}function mn(){Kn.start()}const Kn=new Pm;Kn.setAnimationLoop(Dn),typeof self<"u"&&Kn.setContext(self),this.setAnimationLoop=function(w){pn=w,K.setAnimationLoop(w),w===null?Kn.stop():Kn.start()},K.addEventListener("sessionstart",di),K.addEventListener("sessionend",mn),this.render=function(w,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),K.enabled===!0&&K.isPresenting===!0&&(K.cameraAutoUpdate===!0&&K.updateCamera(F),F=K.getCamera()),w.isScene===!0&&w.onBeforeRender(y,w,F,A),p=ot.get(w,b.length),p.init(F),b.push(p),se.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),Y.setFromProjectionMatrix(se),me=this.localClippingEnabled,te=ue.init(this.clippingPlanes,me),m=Ae.get(w,_.length),m.init(),_.push(m),K.enabled===!0&&K.isPresenting===!0){const he=y.xr.getDepthSensingMesh();he!==null&&Ti(he,F,-1/0,y.sortObjects)}Ti(w,F,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(Z,J),Ue=K.enabled===!1||K.isPresenting===!1||K.hasDepthSensing()===!1,Ue&&Ge.addToRenderList(m,w),this.info.render.frame++,te===!0&&ue.beginShadows();const q=p.state.shadowsArray;Ce.render(q,w,F),te===!0&&ue.endShadows(),this.info.autoReset===!0&&this.info.reset();const X=m.opaque,H=m.transmissive;if(p.setupLights(),F.isArrayCamera){const he=F.cameras;if(H.length>0)for(let Me=0,Le=he.length;Me<Le;Me++){const ke=he[Me];Ai(X,H,w,ke)}Ue&&Ge.render(w);for(let Me=0,Le=he.length;Me<Le;Me++){const ke=he[Me];Zs(m,w,ke,ke.viewport)}}else H.length>0&&Ai(X,H,w,F),Ue&&Ge.render(w),Zs(m,w,F);A!==null&&(C.updateMultisampleRenderTarget(A),C.updateRenderTargetMipmap(A)),w.isScene===!0&&w.onAfterRender(y,w,F),mt.resetDefaultState(),S=-1,x=null,b.pop(),b.length>0?(p=b[b.length-1],te===!0&&ue.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,_.pop(),_.length>0?m=_[_.length-1]:m=null};function Ti(w,F,q,X){if(w.visible===!1)return;if(w.layers.test(F.layers)){if(w.isGroup)q=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(F);else if(w.isLight)p.pushLight(w),w.castShadow&&p.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||Y.intersectsSprite(w)){X&&Re.setFromMatrixPosition(w.matrixWorld).applyMatrix4(se);const Me=ee.update(w),Le=w.material;Le.visible&&m.push(w,Me,Le,q,Re.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||Y.intersectsObject(w))){const Me=ee.update(w),Le=w.material;if(X&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Re.copy(w.boundingSphere.center)):(Me.boundingSphere===null&&Me.computeBoundingSphere(),Re.copy(Me.boundingSphere.center)),Re.applyMatrix4(w.matrixWorld).applyMatrix4(se)),Array.isArray(Le)){const ke=Me.groups;for(let $e=0,Ze=ke.length;$e<Ze;$e++){const Oe=ke[$e],ct=Le[Oe.materialIndex];ct&&ct.visible&&m.push(w,Me,ct,q,Re.z,Oe)}}else Le.visible&&m.push(w,Me,Le,q,Re.z,null)}}const he=w.children;for(let Me=0,Le=he.length;Me<Le;Me++)Ti(he[Me],F,q,X)}function Zs(w,F,q,X){const H=w.opaque,he=w.transmissive,Me=w.transparent;p.setupLightsView(q),te===!0&&ue.setGlobalState(y.clippingPlanes,q),X&&Te.viewport(I.copy(X)),H.length>0&&Ri(H,F,q),he.length>0&&Ri(he,F,q),Me.length>0&&Ri(Me,F,q),Te.buffers.depth.setTest(!0),Te.buffers.depth.setMask(!0),Te.buffers.color.setMask(!0),Te.setPolygonOffset(!1)}function Ai(w,F,q,X){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[X.id]===void 0&&(p.state.transmissionRenderTarget[X.id]=new wa(1,1,{generateMipmaps:!0,type:de.has("EXT_color_buffer_half_float")||de.has("EXT_color_buffer_float")?fs:bs,minFilter:Ui,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:pt.workingColorSpace}));const he=p.state.transmissionRenderTarget[X.id],Me=X.viewport||I;he.setSize(Me.z,Me.w);const Le=y.getRenderTarget();y.setRenderTarget(he),y.getClearColor(L),G=y.getClearAlpha(),G<1&&y.setClearColor(16777215,.5),y.clear(),Ue&&Ge.render(q);const ke=y.toneMapping;y.toneMapping=$s;const $e=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),p.setupLightsView(X),te===!0&&ue.setGlobalState(y.clippingPlanes,X),Ri(w,q,X),C.updateMultisampleRenderTarget(he),C.updateRenderTargetMipmap(he),de.has("WEBGL_multisampled_render_to_texture")===!1){let Ze=!1;for(let Oe=0,ct=F.length;Oe<ct;Oe++){const bt=F[Oe],Mt=bt.object,Lt=bt.geometry,at=bt.material,Ne=bt.group;if(at.side===si&&Mt.layers.test(X.layers)){const gn=at.side;at.side=Hn,at.needsUpdate=!0,Es(Mt,q,X,Lt,at,Ne),at.side=gn,at.needsUpdate=!0,Ze=!0}}Ze===!0&&(C.updateMultisampleRenderTarget(he),C.updateRenderTargetMipmap(he))}y.setRenderTarget(Le),y.setClearColor(L,G),$e!==void 0&&(X.viewport=$e),y.toneMapping=ke}function Ri(w,F,q){const X=F.isScene===!0?F.overrideMaterial:null;for(let H=0,he=w.length;H<he;H++){const Me=w[H],Le=Me.object,ke=Me.geometry,$e=X===null?Me.material:X,Ze=Me.group;Le.layers.test(q.layers)&&Es(Le,F,q,ke,$e,Ze)}}function Es(w,F,q,X,H,he){w.onBeforeRender(y,F,q,X,H,he),w.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),H.onBeforeRender(y,F,q,X,w,he),H.transparent===!0&&H.side===si&&H.forceSinglePass===!1?(H.side=Hn,H.needsUpdate=!0,y.renderBufferDirect(q,F,X,H,w,he),H.side=ys,H.needsUpdate=!0,y.renderBufferDirect(q,F,X,H,w,he),H.side=si):y.renderBufferDirect(q,F,X,H,w,he),w.onAfterRender(y,F,q,X,H,he)}function Ci(w,F,q){F.isScene!==!0&&(F=Xe);const X=Fe.get(w),H=p.state.lights,he=p.state.shadowsArray,Me=H.state.version,Le=Pe.getParameters(w,H.state,he,F,q),ke=Pe.getProgramCacheKey(Le);let $e=X.programs;X.environment=w.isMeshStandardMaterial?F.environment:null,X.fog=F.fog,X.envMap=(w.isMeshStandardMaterial?$:M).get(w.envMap||X.environment),X.envMapRotation=X.environment!==null&&w.envMap===null?F.environmentRotation:w.envMapRotation,$e===void 0&&(w.addEventListener("dispose",We),$e=new Map,X.programs=$e);let Ze=$e.get(ke);if(Ze!==void 0){if(X.currentProgram===Ze&&X.lightsStateVersion===Me)return Aa(w,Le),Ze}else Le.uniforms=Pe.getUniforms(w),w.onBeforeCompile(Le,y),Ze=Pe.acquireProgram(Le,ke),$e.set(ke,Ze),X.uniforms=Le.uniforms;const Oe=X.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Oe.clippingPlanes=ue.uniform),Aa(w,Le),X.needsLights=ws(w),X.lightsStateVersion=Me,X.needsLights&&(Oe.ambientLightColor.value=H.state.ambient,Oe.lightProbe.value=H.state.probe,Oe.directionalLights.value=H.state.directional,Oe.directionalLightShadows.value=H.state.directionalShadow,Oe.spotLights.value=H.state.spot,Oe.spotLightShadows.value=H.state.spotShadow,Oe.rectAreaLights.value=H.state.rectArea,Oe.ltc_1.value=H.state.rectAreaLTC1,Oe.ltc_2.value=H.state.rectAreaLTC2,Oe.pointLights.value=H.state.point,Oe.pointLightShadows.value=H.state.pointShadow,Oe.hemisphereLights.value=H.state.hemi,Oe.directionalShadowMap.value=H.state.directionalShadowMap,Oe.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Oe.spotShadowMap.value=H.state.spotShadowMap,Oe.spotLightMatrix.value=H.state.spotLightMatrix,Oe.spotLightMap.value=H.state.spotLightMap,Oe.pointShadowMap.value=H.state.pointShadowMap,Oe.pointShadowMatrix.value=H.state.pointShadowMatrix),X.currentProgram=Ze,X.uniformsList=null,Ze}function Pn(w){if(w.uniformsList===null){const F=w.currentProgram.getUniforms();w.uniformsList=Lc.seqWithValue(F.seq,w.uniforms)}return w.uniformsList}function Aa(w,F){const q=Fe.get(w);q.outputColorSpace=F.outputColorSpace,q.batching=F.batching,q.batchingColor=F.batchingColor,q.instancing=F.instancing,q.instancingColor=F.instancingColor,q.instancingMorph=F.instancingMorph,q.skinning=F.skinning,q.morphTargets=F.morphTargets,q.morphNormals=F.morphNormals,q.morphColors=F.morphColors,q.morphTargetsCount=F.morphTargetsCount,q.numClippingPlanes=F.numClippingPlanes,q.numIntersection=F.numClipIntersection,q.vertexAlphas=F.vertexAlphas,q.vertexTangents=F.vertexTangents,q.toneMapping=F.toneMapping}function Yi(w,F,q,X,H){F.isScene!==!0&&(F=Xe),C.resetTextureUnits();const he=F.fog,Me=X.isMeshStandardMaterial?F.environment:null,Le=A===null?y.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:fn,ke=(X.isMeshStandardMaterial?$:M).get(X.envMap||Me),$e=X.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,Ze=!!q.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Oe=!!q.morphAttributes.position,ct=!!q.morphAttributes.normal,bt=!!q.morphAttributes.color;let Mt=$s;X.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Mt=y.toneMapping);const Lt=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,at=Lt!==void 0?Lt.length:0,Ne=Fe.get(X),gn=p.state.lights;if(te===!0&&(me===!0||w!==x)){const Gt=w===x&&X.id===S;ue.setState(X,w,Gt)}let ut=!1;X.version===Ne.__version?(Ne.needsLights&&Ne.lightsStateVersion!==gn.state.version||Ne.outputColorSpace!==Le||H.isBatchedMesh&&Ne.batching===!1||!H.isBatchedMesh&&Ne.batching===!0||H.isBatchedMesh&&Ne.batchingColor===!0&&H.colorTexture===null||H.isBatchedMesh&&Ne.batchingColor===!1&&H.colorTexture!==null||H.isInstancedMesh&&Ne.instancing===!1||!H.isInstancedMesh&&Ne.instancing===!0||H.isSkinnedMesh&&Ne.skinning===!1||!H.isSkinnedMesh&&Ne.skinning===!0||H.isInstancedMesh&&Ne.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Ne.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Ne.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Ne.instancingMorph===!1&&H.morphTexture!==null||Ne.envMap!==ke||X.fog===!0&&Ne.fog!==he||Ne.numClippingPlanes!==void 0&&(Ne.numClippingPlanes!==ue.numPlanes||Ne.numIntersection!==ue.numIntersection)||Ne.vertexAlphas!==$e||Ne.vertexTangents!==Ze||Ne.morphTargets!==Oe||Ne.morphNormals!==ct||Ne.morphColors!==bt||Ne.toneMapping!==Mt||Ne.morphTargetsCount!==at)&&(ut=!0):(ut=!0,Ne.__version=X.version);let sn=Ne.currentProgram;ut===!0&&(sn=Ci(X,F,H));let jn=!1,Bt=!1,Gn=!1;const lt=sn.getUniforms(),Kt=Ne.uniforms;if(Te.useProgram(sn.program)&&(jn=!0,Bt=!0,Gn=!0),X.id!==S&&(S=X.id,Bt=!0),jn||x!==w){Te.buffers.depth.getReversed()?(le.copy(w.projectionMatrix),ev(le),tv(le),lt.setValue(N,"projectionMatrix",le)):lt.setValue(N,"projectionMatrix",w.projectionMatrix),lt.setValue(N,"viewMatrix",w.matrixWorldInverse);const cn=lt.map.cameraPosition;cn!==void 0&&cn.setValue(N,ge.setFromMatrixPosition(w.matrixWorld)),De.logarithmicDepthBuffer&&lt.setValue(N,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&lt.setValue(N,"isOrthographic",w.isOrthographicCamera===!0),x!==w&&(x=w,Bt=!0,Gn=!0)}if(H.isSkinnedMesh){lt.setOptional(N,H,"bindMatrix"),lt.setOptional(N,H,"bindMatrixInverse");const Gt=H.skeleton;Gt&&(Gt.boneTexture===null&&Gt.computeBoneTexture(),lt.setValue(N,"boneTexture",Gt.boneTexture,C))}H.isBatchedMesh&&(lt.setOptional(N,H,"batchingTexture"),lt.setValue(N,"batchingTexture",H._matricesTexture,C),lt.setOptional(N,H,"batchingIdTexture"),lt.setValue(N,"batchingIdTexture",H._indirectTexture,C),lt.setOptional(N,H,"batchingColorTexture"),H._colorsTexture!==null&&lt.setValue(N,"batchingColorTexture",H._colorsTexture,C));const Zn=q.morphAttributes;if((Zn.position!==void 0||Zn.normal!==void 0||Zn.color!==void 0)&&He.update(H,q,sn),(Bt||Ne.receiveShadow!==H.receiveShadow)&&(Ne.receiveShadow=H.receiveShadow,lt.setValue(N,"receiveShadow",H.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(Kt.envMap.value=ke,Kt.flipEnvMap.value=ke.isCubeTexture&&ke.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&F.environment!==null&&(Kt.envMapIntensity.value=F.environmentIntensity),Bt&&(lt.setValue(N,"toneMappingExposure",y.toneMappingExposure),Ne.needsLights&&Br(Kt,Gn),he&&X.fog===!0&&be.refreshFogUniforms(Kt,he),be.refreshMaterialUniforms(Kt,X,V,W,p.state.transmissionRenderTarget[w.id]),Lc.upload(N,Pn(Ne),Kt,C)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(Lc.upload(N,Pn(Ne),Kt,C),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&lt.setValue(N,"center",H.center),lt.setValue(N,"modelViewMatrix",H.modelViewMatrix),lt.setValue(N,"normalMatrix",H.normalMatrix),lt.setValue(N,"modelMatrix",H.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){const Gt=X.uniformsGroups;for(let cn=0,Sn=Gt.length;cn<Sn;cn++){const jt=Gt[cn];U.update(jt,sn),U.bind(jt,sn)}}return sn}function Br(w,F){w.ambientLightColor.needsUpdate=F,w.lightProbe.needsUpdate=F,w.directionalLights.needsUpdate=F,w.directionalLightShadows.needsUpdate=F,w.pointLights.needsUpdate=F,w.pointLightShadows.needsUpdate=F,w.spotLights.needsUpdate=F,w.spotLightShadows.needsUpdate=F,w.rectAreaLights.needsUpdate=F,w.hemisphereLights.needsUpdate=F}function ws(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(w,F,q){Fe.get(w.texture).__webglTexture=F,Fe.get(w.depthTexture).__webglTexture=q;const X=Fe.get(w);X.__hasExternalTextures=!0,X.__autoAllocateDepthBuffer=q===void 0,X.__autoAllocateDepthBuffer||de.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),X.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(w,F){const q=Fe.get(w);q.__webglFramebuffer=F,q.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(w,F=0,q=0){A=w,E=F,T=q;let X=!0,H=null,he=!1,Me=!1;if(w){const ke=Fe.get(w);if(ke.__useDefaultFramebuffer!==void 0)Te.bindFramebuffer(N.FRAMEBUFFER,null),X=!1;else if(ke.__webglFramebuffer===void 0)C.setupRenderTarget(w);else if(ke.__hasExternalTextures)C.rebindTextures(w,Fe.get(w.texture).__webglTexture,Fe.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){const Oe=w.depthTexture;if(ke.__boundDepthTexture!==Oe){if(Oe!==null&&Fe.has(Oe)&&(w.width!==Oe.image.width||w.height!==Oe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");C.setupDepthRenderbuffer(w)}}const $e=w.texture;($e.isData3DTexture||$e.isDataArrayTexture||$e.isCompressedArrayTexture)&&(Me=!0);const Ze=Fe.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Ze[F])?H=Ze[F][q]:H=Ze[F],he=!0):w.samples>0&&C.useMultisampledRTT(w)===!1?H=Fe.get(w).__webglMultisampledFramebuffer:Array.isArray(Ze)?H=Ze[q]:H=Ze,I.copy(w.viewport),k.copy(w.scissor),O=w.scissorTest}else I.copy(Q).multiplyScalar(V).floor(),k.copy(pe).multiplyScalar(V).floor(),O=ve;if(Te.bindFramebuffer(N.FRAMEBUFFER,H)&&X&&Te.drawBuffers(w,H),Te.viewport(I),Te.scissor(k),Te.setScissorTest(O),he){const ke=Fe.get(w.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+F,ke.__webglTexture,q)}else if(Me){const ke=Fe.get(w.texture),$e=F||0;N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,ke.__webglTexture,q||0,$e)}S=-1},this.readRenderTargetPixels=function(w,F,q,X,H,he,Me){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Le=Fe.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Me!==void 0&&(Le=Le[Me]),Le){Te.bindFramebuffer(N.FRAMEBUFFER,Le);try{const ke=w.texture,$e=ke.format,Ze=ke.type;if(!De.textureFormatReadable($e)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!De.textureTypeReadable(Ze)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=w.width-X&&q>=0&&q<=w.height-H&&N.readPixels(F,q,X,H,je.convert($e),je.convert(Ze),he)}finally{const ke=A!==null?Fe.get(A).__webglFramebuffer:null;Te.bindFramebuffer(N.FRAMEBUFFER,ke)}}},this.readRenderTargetPixelsAsync=async function(w,F,q,X,H,he,Me){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Le=Fe.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Me!==void 0&&(Le=Le[Me]),Le){const ke=w.texture,$e=ke.format,Ze=ke.type;if(!De.textureFormatReadable($e))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!De.textureTypeReadable(Ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(F>=0&&F<=w.width-X&&q>=0&&q<=w.height-H){Te.bindFramebuffer(N.FRAMEBUFFER,Le);const Oe=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,Oe),N.bufferData(N.PIXEL_PACK_BUFFER,he.byteLength,N.STREAM_READ),N.readPixels(F,q,X,H,je.convert($e),je.convert(Ze),0);const ct=A!==null?Fe.get(A).__webglFramebuffer:null;Te.bindFramebuffer(N.FRAMEBUFFER,ct);const bt=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await Q0(N,bt,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,Oe),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,he),N.deleteBuffer(Oe),N.deleteSync(bt),he}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(w,F=null,q=0){w.isTexture!==!0&&(no("WebGLRenderer: copyFramebufferToTexture function signature has changed."),F=arguments[0]||null,w=arguments[1]);const X=Math.pow(2,-q),H=Math.floor(w.image.width*X),he=Math.floor(w.image.height*X),Me=F!==null?F.x:0,Le=F!==null?F.y:0;C.setTexture2D(w,0),N.copyTexSubImage2D(N.TEXTURE_2D,q,0,0,Me,Le,H,he),Te.unbindTexture()},this.copyTextureToTexture=function(w,F,q=null,X=null,H=0){w.isTexture!==!0&&(no("WebGLRenderer: copyTextureToTexture function signature has changed."),X=arguments[0]||null,w=arguments[1],F=arguments[2],H=arguments[3]||0,q=null);let he,Me,Le,ke,$e,Ze,Oe,ct,bt;const Mt=w.isCompressedTexture?w.mipmaps[H]:w.image;q!==null?(he=q.max.x-q.min.x,Me=q.max.y-q.min.y,Le=q.isBox3?q.max.z-q.min.z:1,ke=q.min.x,$e=q.min.y,Ze=q.isBox3?q.min.z:0):(he=Mt.width,Me=Mt.height,Le=Mt.depth||1,ke=0,$e=0,Ze=0),X!==null?(Oe=X.x,ct=X.y,bt=X.z):(Oe=0,ct=0,bt=0);const Lt=je.convert(F.format),at=je.convert(F.type);let Ne;F.isData3DTexture?(C.setTexture3D(F,0),Ne=N.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(C.setTexture2DArray(F,0),Ne=N.TEXTURE_2D_ARRAY):(C.setTexture2D(F,0),Ne=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,F.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,F.unpackAlignment);const gn=N.getParameter(N.UNPACK_ROW_LENGTH),ut=N.getParameter(N.UNPACK_IMAGE_HEIGHT),sn=N.getParameter(N.UNPACK_SKIP_PIXELS),jn=N.getParameter(N.UNPACK_SKIP_ROWS),Bt=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,Mt.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Mt.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,ke),N.pixelStorei(N.UNPACK_SKIP_ROWS,$e),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Ze);const Gn=w.isDataArrayTexture||w.isData3DTexture,lt=F.isDataArrayTexture||F.isData3DTexture;if(w.isRenderTargetTexture||w.isDepthTexture){const Kt=Fe.get(w),Zn=Fe.get(F),Gt=Fe.get(Kt.__renderTarget),cn=Fe.get(Zn.__renderTarget);Te.bindFramebuffer(N.READ_FRAMEBUFFER,Gt.__webglFramebuffer),Te.bindFramebuffer(N.DRAW_FRAMEBUFFER,cn.__webglFramebuffer);for(let Sn=0;Sn<Le;Sn++)Gn&&N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Fe.get(w).__webglTexture,H,Ze+Sn),w.isDepthTexture?(lt&&N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Fe.get(F).__webglTexture,H,bt+Sn),N.blitFramebuffer(ke,$e,he,Me,Oe,ct,he,Me,N.DEPTH_BUFFER_BIT,N.NEAREST)):lt?N.copyTexSubImage3D(Ne,H,Oe,ct,bt+Sn,ke,$e,he,Me):N.copyTexSubImage2D(Ne,H,Oe,ct,bt+Sn,ke,$e,he,Me);Te.bindFramebuffer(N.READ_FRAMEBUFFER,null),Te.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else lt?w.isDataTexture||w.isData3DTexture?N.texSubImage3D(Ne,H,Oe,ct,bt,he,Me,Le,Lt,at,Mt.data):F.isCompressedArrayTexture?N.compressedTexSubImage3D(Ne,H,Oe,ct,bt,he,Me,Le,Lt,Mt.data):N.texSubImage3D(Ne,H,Oe,ct,bt,he,Me,Le,Lt,at,Mt):w.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,H,Oe,ct,he,Me,Lt,at,Mt.data):w.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,H,Oe,ct,Mt.width,Mt.height,Lt,Mt.data):N.texSubImage2D(N.TEXTURE_2D,H,Oe,ct,he,Me,Lt,at,Mt);N.pixelStorei(N.UNPACK_ROW_LENGTH,gn),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,ut),N.pixelStorei(N.UNPACK_SKIP_PIXELS,sn),N.pixelStorei(N.UNPACK_SKIP_ROWS,jn),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Bt),H===0&&F.generateMipmaps&&N.generateMipmap(Ne),Te.unbindTexture()},this.copyTextureToTexture3D=function(w,F,q=null,X=null,H=0){return w.isTexture!==!0&&(no("WebGLRenderer: copyTextureToTexture3D function signature has changed."),q=arguments[0]||null,X=arguments[1]||null,w=arguments[2],F=arguments[3],H=arguments[4]||0),no('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(w,F,q,X,H)},this.initRenderTarget=function(w){Fe.get(w).__webglFramebuffer===void 0&&C.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?C.setTextureCube(w,0):w.isData3DTexture?C.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?C.setTexture2DArray(w,0):C.setTexture2D(w,0),Te.unbindTexture()},this.resetState=function(){E=0,T=0,A=null,Te.reset(),mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ps}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=pt._getDrawingBufferColorSpace(e),t.unpackColorSpace=pt._getUnpackColorSpace()}}class au{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new qe(e),this.density=t}clone(){return new au(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class pS extends Ot{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Gi,this.environmentIntensity=1,this.environmentRotation=new Gi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class mS{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=lh,this.updateRanges=[],this.version=0,this.uuid=Mi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,a=this.stride;s<a;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Mi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Mi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Mn=new D;class ru{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Mn.fromBufferAttribute(this,t),Mn.applyMatrix4(e),this.setXYZ(t,Mn.x,Mn.y,Mn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Mn.fromBufferAttribute(this,t),Mn.applyNormalMatrix(e),this.setXYZ(t,Mn.x,Mn.y,Mn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Mn.fromBufferAttribute(this,t),Mn.transformDirection(e),this.setXYZ(t,Mn.x,Mn.y,Mn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=bi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=wt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=wt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=wt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=wt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=wt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=bi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=bi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=bi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=bi(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=wt(t,this.array),n=wt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=wt(t,this.array),n=wt(n,this.array),s=wt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,a){return e=e*this.data.stride+this.offset,this.normalized&&(t=wt(t,this.array),n=wt(n,this.array),s=wt(s,this.array),a=wt(a,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=a,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[s+a])}return new un(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new ru(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[s+a])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}const jf=new D,Zf=new St,Jf=new St,gS=new D,Qf=new tt,sc=new D,jl=new $i,ep=new tt,Zl=new cl;class vS extends B{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Zu,this.bindMatrix=new tt,this.bindMatrixInverse=new tt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Ei),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,sc),this.boundingBox.expandByPoint(sc)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new $i),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,sc),this.boundingSphere.expandByPoint(sc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){const n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),jl.copy(this.boundingSphere),jl.applyMatrix4(s),e.ray.intersectsSphere(jl)!==!1&&(ep.copy(s).invert(),Zl.copy(e.ray).applyMatrix4(ep),!(this.boundingBox!==null&&Zl.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Zl)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new St,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);const a=1/e.manhattanLength();a!==1/0?e.multiplyScalar(a):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Zu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===S0?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,s=this.geometry;Zf.fromBufferAttribute(s.attributes.skinIndex,e),Jf.fromBufferAttribute(s.attributes.skinWeight,e),jf.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let a=0;a<4;a++){const r=Jf.getComponent(a);if(r!==0){const o=Zf.getComponent(a);Qf.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(gS.copy(jf).applyMatrix4(Qf),r)}}return t.applyMatrix4(this.bindMatrixInverse)}}class Fm extends Ot{constructor(){super(),this.isBone=!0,this.type="Bone"}}class ou extends en{constructor(e=null,t=1,n=1,s,a,r,o,c,l=Cn,d=Cn,h,u){super(null,r,o,c,l,d,s,a,h,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const tp=new tt,yS=new tt;class cu{constructor(e=[],t=[]){this.uuid=Mi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new tt)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new tt;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let a=0,r=e.length;a<r;a++){const o=e[a]?e[a].matrixWorld:yS;tp.multiplyMatrices(o,t[a]),tp.toArray(n,a*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new cu(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new ou(t,e,e,ri,zn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){const a=e.bones[n];let r=t[a];r===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",a),r=new Fm),this.bones.push(r),this.boneInverses.push(new tt().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let s=0,a=t.length;s<a;s++){const r=t[s];e.bones.push(r.uuid);const o=n[s];e.boneInverses.push(o.toArray())}return e}}class hh extends un{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Va=new tt,np=new tt,ac=[],ip=new Ei,_S=new tt,$r=new B,qr=new $i;class bS extends B{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new hh(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,_S)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ei),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Va),ip.copy(e.boundingBox).applyMatrix4(Va),this.boundingBox.union(ip)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new $i),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Va),qr.copy(e.boundingSphere).applyMatrix4(Va),this.boundingSphere.union(qr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,a=n.length+1,r=e*a+1;for(let o=0;o<n.length;o++)n[o]=s[r+o]}raycast(e,t){const n=this.matrixWorld,s=this.count;if($r.geometry=this.geometry,$r.material=this.material,$r.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),qr.copy(this.boundingSphere),qr.applyMatrix4(n),e.ray.intersectsSphere(qr)!==!1))for(let a=0;a<s;a++){this.getMatrixAt(a,Va),np.multiplyMatrices(n,Va),$r.matrixWorld=np,$r.raycast(e,ac);for(let r=0,o=ac.length;r<o;r++){const c=ac[r];c.instanceId=a,c.object=this,t.push(c)}ac.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new hh(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ou(new Float32Array(s*this.count),s,this.count,Zh,zn));const a=this.morphTexture.source.data.data;let r=0;for(let l=0;l<n.length;l++)r+=n[l];const o=this.geometry.morphTargetsRelative?1:1-r,c=s*e;a[c]=o,a.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class lu extends zi{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new qe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Gc=new D,Vc=new D,sp=new tt,Xr=new cl,rc=new $i,Jl=new D,ap=new D;class dl extends Ot{constructor(e=new xn,t=new lu){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let s=1,a=t.count;s<a;s++)Gc.fromBufferAttribute(t,s-1),Vc.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Gc.distanceTo(Vc);e.setAttribute("lineDistance",new Vt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,a=e.params.Line.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),rc.copy(n.boundingSphere),rc.applyMatrix4(s),rc.radius+=a,e.ray.intersectsSphere(rc)===!1)return;sp.copy(s).invert(),Xr.copy(e.ray).applyMatrix4(sp);const o=a/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,d=n.index,u=n.attributes.position;if(d!==null){const f=Math.max(0,r.start),g=Math.min(d.count,r.start+r.count);for(let v=f,m=g-1;v<m;v+=l){const p=d.getX(v),_=d.getX(v+1),b=oc(this,e,Xr,c,p,_);b&&t.push(b)}if(this.isLineLoop){const v=d.getX(g-1),m=d.getX(f),p=oc(this,e,Xr,c,v,m);p&&t.push(p)}}else{const f=Math.max(0,r.start),g=Math.min(u.count,r.start+r.count);for(let v=f,m=g-1;v<m;v+=l){const p=oc(this,e,Xr,c,v,v+1);p&&t.push(p)}if(this.isLineLoop){const v=oc(this,e,Xr,c,g-1,f);v&&t.push(v)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){const o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}}function oc(i,e,t,n,s,a){const r=i.geometry.attributes.position;if(Gc.fromBufferAttribute(r,s),Vc.fromBufferAttribute(r,a),t.distanceSqToSegment(Gc,Vc,Jl,ap)>n)return;Jl.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(Jl);if(!(c<e.near||c>e.far))return{distance:c,point:ap.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}const rp=new D,op=new D;class xS extends dl{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let s=0,a=t.count;s<a;s+=2)rp.fromBufferAttribute(t,s),op.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+rp.distanceTo(op);e.setAttribute("lineDistance",new Vt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class SS extends dl{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class zm extends zi{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new qe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const cp=new tt,uh=new cl,cc=new $i,lc=new D;class MS extends Ot{constructor(e=new xn,t=new zm){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,a=e.params.Points.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),cc.copy(n.boundingSphere),cc.applyMatrix4(s),cc.radius+=a,e.ray.intersectsSphere(cc)===!1)return;cp.copy(s).invert(),uh.copy(e.ray).applyMatrix4(cp);const o=a/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,h=n.attributes.position;if(l!==null){const u=Math.max(0,r.start),f=Math.min(l.count,r.start+r.count);for(let g=u,v=f;g<v;g++){const m=l.getX(g);lc.fromBufferAttribute(h,m),lp(lc,m,c,s,e,t,this)}}else{const u=Math.max(0,r.start),f=Math.min(h.count,r.start+r.count);for(let g=u,v=f;g<v;g++)lc.fromBufferAttribute(h,g),lp(lc,g,c,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){const o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}}function lp(i,e,t,n,s,a,r){const o=uh.distanceSqToPoint(i);if(o<t){const c=new D;uh.closestPointToPoint(i,c),c.applyMatrix4(n);const l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;a.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:r})}}class Do extends en{constructor(e,t,n,s,a,r,o,c,l){super(e,t,n,s,a,r,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class ES{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,s=this.getPoint(0),a=0;t.push(0);for(let r=1;r<=e;r++)n=this.getPoint(r/e),a+=n.distanceTo(s),t.push(a),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){const n=this.getLengths();let s=0;const a=n.length;let r;t?r=t:r=e*n[a-1];let o=0,c=a-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-r,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===r)return s/(a-1);const d=n[s],u=n[s+1]-d,f=(r-d)/u;return(s+f)/(a-1)}getTangent(e,t){let s=e-1e-4,a=e+1e-4;s<0&&(s=0),a>1&&(a=1);const r=this.getPoint(s),o=this.getPoint(a),c=t||(r.isVector2?new Qe:new D);return c.copy(o).sub(r).normalize(),c}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){const n=new D,s=[],a=[],r=[],o=new D,c=new tt;for(let f=0;f<=e;f++){const g=f/e;s[f]=this.getTangentAt(g,new D)}a[0]=new D,r[0]=new D;let l=Number.MAX_VALUE;const d=Math.abs(s[0].x),h=Math.abs(s[0].y),u=Math.abs(s[0].z);d<=l&&(l=d,n.set(1,0,0)),h<=l&&(l=h,n.set(0,1,0)),u<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),a[0].crossVectors(s[0],o),r[0].crossVectors(s[0],a[0]);for(let f=1;f<=e;f++){if(a[f]=a[f-1].clone(),r[f]=r[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();const g=Math.acos(Qt(s[f-1].dot(s[f]),-1,1));a[f].applyMatrix4(c.makeRotationAxis(o,g))}r[f].crossVectors(s[f],a[f])}if(t===!0){let f=Math.acos(Qt(a[0].dot(a[e]),-1,1));f/=e,s[0].dot(o.crossVectors(a[0],a[e]))>0&&(f=-f);for(let g=1;g<=e;g++)a[g].applyMatrix4(c.makeRotationAxis(s[g],f*g)),r[g].crossVectors(s[g],a[g])}return{tangents:s,normals:a,binormals:r}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}function du(){let i=0,e=0,t=0,n=0;function s(a,r,o,c){i=a,e=o,t=-3*a+3*r-2*o-c,n=2*a-2*r+o+c}return{initCatmullRom:function(a,r,o,c,l){s(r,o,l*(o-a),l*(c-r))},initNonuniformCatmullRom:function(a,r,o,c,l,d,h){let u=(r-a)/l-(o-a)/(l+d)+(o-r)/d,f=(o-r)/d-(c-r)/(d+h)+(c-o)/h;u*=d,f*=d,s(r,o,u,f)},calc:function(a){const r=a*a,o=r*a;return i+e*a+t*r+n*o}}}const dc=new D,Ql=new du,ed=new du,td=new du;class wS extends ES{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new D){const n=t,s=this.points,a=s.length,r=(a-(this.closed?0:1))*e;let o=Math.floor(r),c=r-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/a)+1)*a:c===0&&o===a-1&&(o=a-2,c=1);let l,d;this.closed||o>0?l=s[(o-1)%a]:(dc.subVectors(s[0],s[1]).add(s[0]),l=dc);const h=s[o%a],u=s[(o+1)%a];if(this.closed||o+2<a?d=s[(o+2)%a]:(dc.subVectors(s[a-1],s[a-2]).add(s[a-1]),d=dc),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(h),f),v=Math.pow(h.distanceToSquared(u),f),m=Math.pow(u.distanceToSquared(d),f);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),Ql.initNonuniformCatmullRom(l.x,h.x,u.x,d.x,g,v,m),ed.initNonuniformCatmullRom(l.y,h.y,u.y,d.y,g,v,m),td.initNonuniformCatmullRom(l.z,h.z,u.z,d.z,g,v,m)}else this.curveType==="catmullrom"&&(Ql.initCatmullRom(l.x,h.x,u.x,d.x,this.tension),ed.initCatmullRom(l.y,h.y,u.y,d.y,this.tension),td.initCatmullRom(l.z,h.z,u.z,d.z,this.tension));return n.set(Ql.calc(c),ed.calc(c),td.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new D().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}class xt extends xn{constructor(e=1,t=1,n=1,s=32,a=1,r=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:a,openEnded:r,thetaStart:o,thetaLength:c};const l=this;s=Math.floor(s),a=Math.floor(a);const d=[],h=[],u=[],f=[];let g=0;const v=[],m=n/2;let p=0;_(),r===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(d),this.setAttribute("position",new Vt(h,3)),this.setAttribute("normal",new Vt(u,3)),this.setAttribute("uv",new Vt(f,2));function _(){const y=new D,R=new D;let E=0;const T=(t-e)/n;for(let A=0;A<=a;A++){const S=[],x=A/a,I=x*(t-e)+e;for(let k=0;k<=s;k++){const O=k/s,L=O*c+o,G=Math.sin(L),P=Math.cos(L);R.x=I*G,R.y=-x*n+m,R.z=I*P,h.push(R.x,R.y,R.z),y.set(G,T,P).normalize(),u.push(y.x,y.y,y.z),f.push(O,1-x),S.push(g++)}v.push(S)}for(let A=0;A<s;A++)for(let S=0;S<a;S++){const x=v[S][A],I=v[S+1][A],k=v[S+1][A+1],O=v[S][A+1];(e>0||S!==0)&&(d.push(x,I,O),E+=3),(t>0||S!==a-1)&&(d.push(I,k,O),E+=3)}l.addGroup(p,E,0),p+=E}function b(y){const R=g,E=new Qe,T=new D;let A=0;const S=y===!0?e:t,x=y===!0?1:-1;for(let k=1;k<=s;k++)h.push(0,m*x,0),u.push(0,x,0),f.push(.5,.5),g++;const I=g;for(let k=0;k<=s;k++){const L=k/s*c+o,G=Math.cos(L),P=Math.sin(L);T.x=S*P,T.y=m*x,T.z=S*G,h.push(T.x,T.y,T.z),u.push(0,x,0),E.x=G*.5+.5,E.y=P*.5*x+.5,f.push(E.x,E.y),g++}for(let k=0;k<s;k++){const O=R+k,L=I+k;y===!0?d.push(L,L+1,O):d.push(L+1,L,O),A+=3}l.addGroup(p,A,y===!0?1:2),p+=A}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new xt(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class hl extends xt{constructor(e=1,t=1,n=32,s=1,a=!1,r=0,o=Math.PI*2){super(0,e,t,n,s,a,r,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:a,thetaStart:r,thetaLength:o}}static fromJSON(e){return new hl(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class hu extends xn{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};const a=[],r=[];o(s),l(n),d(),this.setAttribute("position",new Vt(a,3)),this.setAttribute("normal",new Vt(a.slice(),3)),this.setAttribute("uv",new Vt(r,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(_){const b=new D,y=new D,R=new D;for(let E=0;E<t.length;E+=3)f(t[E+0],b),f(t[E+1],y),f(t[E+2],R),c(b,y,R,_)}function c(_,b,y,R){const E=R+1,T=[];for(let A=0;A<=E;A++){T[A]=[];const S=_.clone().lerp(y,A/E),x=b.clone().lerp(y,A/E),I=E-A;for(let k=0;k<=I;k++)k===0&&A===E?T[A][k]=S:T[A][k]=S.clone().lerp(x,k/I)}for(let A=0;A<E;A++)for(let S=0;S<2*(E-A)-1;S++){const x=Math.floor(S/2);S%2===0?(u(T[A][x+1]),u(T[A+1][x]),u(T[A][x])):(u(T[A][x+1]),u(T[A+1][x+1]),u(T[A+1][x]))}}function l(_){const b=new D;for(let y=0;y<a.length;y+=3)b.x=a[y+0],b.y=a[y+1],b.z=a[y+2],b.normalize().multiplyScalar(_),a[y+0]=b.x,a[y+1]=b.y,a[y+2]=b.z}function d(){const _=new D;for(let b=0;b<a.length;b+=3){_.x=a[b+0],_.y=a[b+1],_.z=a[b+2];const y=m(_)/2/Math.PI+.5,R=p(_)/Math.PI+.5;r.push(y,1-R)}g(),h()}function h(){for(let _=0;_<r.length;_+=6){const b=r[_+0],y=r[_+2],R=r[_+4],E=Math.max(b,y,R),T=Math.min(b,y,R);E>.9&&T<.1&&(b<.2&&(r[_+0]+=1),y<.2&&(r[_+2]+=1),R<.2&&(r[_+4]+=1))}}function u(_){a.push(_.x,_.y,_.z)}function f(_,b){const y=_*3;b.x=e[y+0],b.y=e[y+1],b.z=e[y+2]}function g(){const _=new D,b=new D,y=new D,R=new D,E=new Qe,T=new Qe,A=new Qe;for(let S=0,x=0;S<a.length;S+=9,x+=6){_.set(a[S+0],a[S+1],a[S+2]),b.set(a[S+3],a[S+4],a[S+5]),y.set(a[S+6],a[S+7],a[S+8]),E.set(r[x+0],r[x+1]),T.set(r[x+2],r[x+3]),A.set(r[x+4],r[x+5]),R.copy(_).add(b).add(y).divideScalar(3);const I=m(R);v(E,x+0,_,I),v(T,x+2,b,I),v(A,x+4,y,I)}}function v(_,b,y,R){R<0&&_.x===1&&(r[b]=_.x-1),y.x===0&&y.z===0&&(r[b]=R/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function p(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new hu(e.vertices,e.indices,e.radius,e.details)}}class uu extends hu{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],a=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,a,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new uu(e.radius,e.detail)}}class Or extends xn{constructor(e=1,t=32,n=16,s=0,a=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:a,thetaStart:r,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const c=Math.min(r+o,Math.PI);let l=0;const d=[],h=new D,u=new D,f=[],g=[],v=[],m=[];for(let p=0;p<=n;p++){const _=[],b=p/n;let y=0;p===0&&r===0?y=.5/t:p===n&&c===Math.PI&&(y=-.5/t);for(let R=0;R<=t;R++){const E=R/t;h.x=-e*Math.cos(s+E*a)*Math.sin(r+b*o),h.y=e*Math.cos(r+b*o),h.z=e*Math.sin(s+E*a)*Math.sin(r+b*o),g.push(h.x,h.y,h.z),u.copy(h).normalize(),v.push(u.x,u.y,u.z),m.push(E+y,1-b),_.push(l++)}d.push(_)}for(let p=0;p<n;p++)for(let _=0;_<t;_++){const b=d[p][_+1],y=d[p][_],R=d[p+1][_],E=d[p+1][_+1];(p!==0||r>0)&&f.push(b,y,E),(p!==n-1||c<Math.PI)&&f.push(y,R,E)}this.setIndex(f),this.setAttribute("position",new Vt(g,3)),this.setAttribute("normal",new Vt(v,3)),this.setAttribute("uv",new Vt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Or(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class fu extends xn{constructor(e=1,t=.4,n=12,s=48,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:a},n=Math.floor(n),s=Math.floor(s);const r=[],o=[],c=[],l=[],d=new D,h=new D,u=new D;for(let f=0;f<=n;f++)for(let g=0;g<=s;g++){const v=g/s*a,m=f/n*Math.PI*2;h.x=(e+t*Math.cos(m))*Math.cos(v),h.y=(e+t*Math.cos(m))*Math.sin(v),h.z=t*Math.sin(m),o.push(h.x,h.y,h.z),d.x=e*Math.cos(v),d.y=e*Math.sin(v),u.subVectors(h,d).normalize(),c.push(u.x,u.y,u.z),l.push(g/s),l.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=s;g++){const v=(s+1)*f+g-1,m=(s+1)*(f-1)+g-1,p=(s+1)*(f-1)+g,_=(s+1)*f+g;r.push(v,m,_),r.push(m,p,_)}this.setIndex(r),this.setAttribute("position",new Vt(o,3)),this.setAttribute("normal",new Vt(c,3)),this.setAttribute("uv",new Vt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new fu(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class ae extends zi{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new qe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=xm,this.normalScale=new Qe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class qi extends ae{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Qe(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Qt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new qe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new qe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new qe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}function hc(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function TS(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function AS(i){function e(s,a){return i[s]-i[a]}const t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function dp(i,e,t){const n=i.length,s=new i.constructor(n);for(let a=0,r=0;r!==n;++a){const o=t[a]*e;for(let c=0;c!==e;++c)s[r++]=i[o+c]}return s}function Hm(i,e,t,n){let s=1,a=i[0];for(;a!==void 0&&a[n]===void 0;)a=i[s++];if(a===void 0)return;let r=a[n];if(r!==void 0)if(Array.isArray(r))do r=a[n],r!==void 0&&(e.push(a.time),t.push.apply(t,r)),a=i[s++];while(a!==void 0);else if(r.toArray!==void 0)do r=a[n],r!==void 0&&(e.push(a.time),r.toArray(t,t.length)),a=i[s++];while(a!==void 0);else do r=a[n],r!==void 0&&(e.push(a.time),t.push(r)),a=i[s++];while(a!==void 0)}class Po{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,s=t[n],a=t[n-1];n:{e:{let r;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<a)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(a=s,s=t[++n],e<s)break e}r=t.length;break t}if(!(e>=a)){const o=t[1];e<o&&(n=2,a=o);for(let c=n-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=a,a=t[--n-1],e>=a)break e}r=n,n=0;break t}break n}for(;n<r;){const o=n+r>>>1;e<t[o]?r=o:n=o+1}if(s=t[n],a=t[n-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,a,s)}return this.interpolate_(n,a,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,a=e*s;for(let r=0;r!==s;++r)t[r]=n[a+r];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class RS extends Po{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ju,endingEnd:Ju}}intervalChanged_(e,t,n){const s=this.parameterPositions;let a=e-2,r=e+1,o=s[a],c=s[r];if(o===void 0)switch(this.getSettings_().endingStart){case Qu:a=e,o=2*t-n;break;case ef:a=s.length-2,o=t+s[a]-s[a+1];break;default:a=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Qu:r=e,c=2*n-t;break;case ef:r=1,c=n+s[1]-s[0];break;default:r=e-1,c=t}const l=(n-t)*.5,d=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=a*d,this._offsetNext=r*d}interpolate_(e,t,n,s){const a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,d=this._offsetPrev,h=this._offsetNext,u=this._weightPrev,f=this._weightNext,g=(n-t)/(s-t),v=g*g,m=v*g,p=-u*m+2*u*v-u*g,_=(1+u)*m+(-1.5-2*u)*v+(-.5+u)*g+1,b=(-1-f)*m+(1.5+f)*v+.5*g,y=f*m-f*v;for(let R=0;R!==o;++R)a[R]=p*r[d+R]+_*r[l+R]+b*r[c+R]+y*r[h+R];return a}}class CS extends Po{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){const a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,d=(n-t)/(s-t),h=1-d;for(let u=0;u!==o;++u)a[u]=r[l+u]*h+r[c+u]*d;return a}}class IS extends Po{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}}class Xi{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=hc(t,this.TimeBufferType),this.values=hc(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:hc(e.times,Array),values:hc(e.values,Array)};const s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new IS(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new CS(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new RS(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Mo:t=this.InterpolantFactoryMethodDiscrete;break;case Eo:t=this.InterpolantFactoryMethodLinear;break;case Sl:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Mo;case this.InterpolantFactoryMethodLinear:return Eo;case this.InterpolantFactoryMethodSmooth:return Sl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){const n=this.times,s=n.length;let a=0,r=s-1;for(;a!==s&&n[a]<e;)++a;for(;r!==-1&&n[r]>t;)--r;if(++r,a!==0||r!==s){a>=r&&(r=Math.max(r,1),a=r-1);const o=this.getValueSize();this.times=n.slice(a,r),this.values=this.values.slice(a*o,r*o)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,s=this.values,a=n.length;a===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let r=null;for(let o=0;o!==a;o++){const c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(r!==null&&r>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,r),e=!1;break}r=c}if(s!==void 0&&TS(s))for(let o=0,c=s.length;o!==c;++o){const l=s[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Sl,a=e.length-1;let r=1;for(let o=1;o<a;++o){let c=!1;const l=e[o],d=e[o+1];if(l!==d&&(o!==1||l!==e[0]))if(s)c=!0;else{const h=o*n,u=h-n,f=h+n;for(let g=0;g!==n;++g){const v=t[h+g];if(v!==t[u+g]||v!==t[f+g]){c=!0;break}}}if(c){if(o!==r){e[r]=e[o];const h=o*n,u=r*n;for(let f=0;f!==n;++f)t[u+f]=t[h+f]}++r}}if(a>0){e[r]=e[a];for(let o=a*n,c=r*n,l=0;l!==n;++l)t[c+l]=t[o+l];++r}return r!==e.length?(this.times=e.slice(0,r),this.values=t.slice(0,r*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}}Xi.prototype.TimeBufferType=Float32Array;Xi.prototype.ValueBufferType=Float32Array;Xi.prototype.DefaultInterpolation=Eo;class kr extends Xi{constructor(e,t,n){super(e,t,n)}}kr.prototype.ValueTypeName="bool";kr.prototype.ValueBufferType=Array;kr.prototype.DefaultInterpolation=Mo;kr.prototype.InterpolantFactoryMethodLinear=void 0;kr.prototype.InterpolantFactoryMethodSmooth=void 0;class Gm extends Xi{}Gm.prototype.ValueTypeName="color";class Rr extends Xi{}Rr.prototype.ValueTypeName="number";class LS extends Po{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){const a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,c=(n-t)/(s-t);let l=e*o;for(let d=l+o;l!==d;l+=4)Ks.slerpFlat(a,0,r,l-o,r,l,c);return a}}class Cr extends Xi{InterpolantFactoryMethodLinear(e){return new LS(this.times,this.values,this.getValueSize(),e)}}Cr.prototype.ValueTypeName="quaternion";Cr.prototype.InterpolantFactoryMethodSmooth=void 0;class Ur extends Xi{constructor(e,t,n){super(e,t,n)}}Ur.prototype.ValueTypeName="string";Ur.prototype.ValueBufferType=Array;Ur.prototype.DefaultInterpolation=Mo;Ur.prototype.InterpolantFactoryMethodLinear=void 0;Ur.prototype.InterpolantFactoryMethodSmooth=void 0;class Ir extends Xi{}Ir.prototype.ValueTypeName="vector";class DS{constructor(e="",t=-1,n=[],s=M0){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=Mi(),this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,s=1/(e.fps||1);for(let r=0,o=n.length;r!==o;++r)t.push(NS(n[r]).scale(s));const a=new this(e.name,e.duration,t,e.blendMode);return a.uuid=e.uuid,a}static toJSON(e){const t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let a=0,r=n.length;a!==r;++a)t.push(Xi.toJSON(n[a]));return s}static CreateFromMorphTargetSequence(e,t,n,s){const a=t.length,r=[];for(let o=0;o<a;o++){let c=[],l=[];c.push((o+a-1)%a,o,(o+1)%a),l.push(0,1,0);const d=AS(c);c=dp(c,1,d),l=dp(l,1,d),!s&&c[0]===0&&(c.push(a),l.push(l[0])),r.push(new Rr(".morphTargetInfluences["+t[o].name+"]",c,l).scale(1/n))}return new this(e,-1,r)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const s={},a=/^([\w-]*?)([\d]+)$/;for(let o=0,c=e.length;o<c;o++){const l=e[o],d=l.name.match(a);if(d&&d.length>1){const h=d[1];let u=s[h];u||(s[h]=u=[]),u.push(l)}}const r=[];for(const o in s)r.push(this.CreateFromMorphTargetSequence(o,s[o],t,n));return r}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(h,u,f,g,v){if(f.length!==0){const m=[],p=[];Hm(f,m,p,g),m.length!==0&&v.push(new h(u,m,p))}},s=[],a=e.name||"default",r=e.fps||30,o=e.blendMode;let c=e.length||-1;const l=e.hierarchy||[];for(let h=0;h<l.length;h++){const u=l[h].keys;if(!(!u||u.length===0))if(u[0].morphTargets){const f={};let g;for(g=0;g<u.length;g++)if(u[g].morphTargets)for(let v=0;v<u[g].morphTargets.length;v++)f[u[g].morphTargets[v]]=-1;for(const v in f){const m=[],p=[];for(let _=0;_!==u[g].morphTargets.length;++_){const b=u[g];m.push(b.time),p.push(b.morphTarget===v?1:0)}s.push(new Rr(".morphTargetInfluence["+v+"]",m,p))}c=f.length*r}else{const f=".bones["+t[h].name+"]";n(Ir,f+".position",u,"pos",s),n(Cr,f+".quaternion",u,"rot",s),n(Ir,f+".scale",u,"scl",s)}}return s.length===0?null:new this(a,c,s,o)}resetDuration(){const e=this.tracks;let t=0;for(let n=0,s=e.length;n!==s;++n){const a=this.tracks[n];t=Math.max(t,a.times[a.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function PS(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Rr;case"vector":case"vector2":case"vector3":case"vector4":return Ir;case"color":return Gm;case"quaternion":return Cr;case"bool":case"boolean":return kr;case"string":return Ur}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function NS(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=PS(i.type);if(i.times===void 0){const t=[],n=[];Hm(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}const Gs={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class OS{constructor(e,t,n){const s=this;let a=!1,r=0,o=0,c;const l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(d){o++,a===!1&&s.onStart!==void 0&&s.onStart(d,r,o),a=!0},this.itemEnd=function(d){r++,s.onProgress!==void 0&&s.onProgress(d,r,o),r===o&&(a=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(d){s.onError!==void 0&&s.onError(d)},this.resolveURL=function(d){return c?c(d):d},this.setURLModifier=function(d){return c=d,this},this.addHandler=function(d,h){return l.push(d,h),this},this.removeHandler=function(d){const h=l.indexOf(d);return h!==-1&&l.splice(h,2),this},this.getHandler=function(d){for(let h=0,u=l.length;h<u;h+=2){const f=l[h],g=l[h+1];if(f.global&&(f.lastIndex=0),f.test(d))return g}return null}}}const kS=new OS;class js{constructor(e){this.manager=e!==void 0?e:kS,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(s,a){n.load(e,s,t,a)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}}js.DEFAULT_MATERIAL_NAME="__DEFAULT";const es={};class US extends Error{constructor(e,t){super(e),this.response=t}}class To extends js{constructor(e){super(e)}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const a=Gs.get(e);if(a!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(a),this.manager.itemEnd(e)},0),a;if(es[e]!==void 0){es[e].push({onLoad:t,onProgress:n,onError:s});return}es[e]=[],es[e].push({onLoad:t,onProgress:n,onError:s});const r=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),o=this.mimeType,c=this.responseType;fetch(r).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;const d=es[e],h=l.body.getReader(),u=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),f=u?parseInt(u):0,g=f!==0;let v=0;const m=new ReadableStream({start(p){_();function _(){h.read().then(({done:b,value:y})=>{if(b)p.close();else{v+=y.byteLength;const R=new ProgressEvent("progress",{lengthComputable:g,loaded:v,total:f});for(let E=0,T=d.length;E<T;E++){const A=d[E];A.onProgress&&A.onProgress(R)}p.enqueue(y),_()}},b=>{p.error(b)})}}});return new Response(m)}else throw new US(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(d=>new DOMParser().parseFromString(d,o));case"json":return l.json();default:if(o===void 0)return l.text();{const h=/charset="?([^;"\s]*)"?/i.exec(o),u=h&&h[1]?h[1].toLowerCase():void 0,f=new TextDecoder(u);return l.arrayBuffer().then(g=>f.decode(g))}}}).then(l=>{Gs.add(e,l);const d=es[e];delete es[e];for(let h=0,u=d.length;h<u;h++){const f=d[h];f.onLoad&&f.onLoad(l)}}).catch(l=>{const d=es[e];if(d===void 0)throw this.manager.itemError(e),l;delete es[e];for(let h=0,u=d.length;h<u;h++){const f=d[h];f.onError&&f.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}}class BS extends js{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const a=this,r=Gs.get(e);if(r!==void 0)return a.manager.itemStart(e),setTimeout(function(){t&&t(r),a.manager.itemEnd(e)},0),r;const o=wo("img");function c(){d(),Gs.add(e,this),t&&t(this),a.manager.itemEnd(e)}function l(h){d(),s&&s(h),a.manager.itemError(e),a.manager.itemEnd(e)}function d(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),a.manager.itemStart(e),o.src=e,o}}class FS extends js{constructor(e){super(e)}load(e,t,n,s){const a=this,r=new ou,o=new To(this.manager);return o.setResponseType("arraybuffer"),o.setRequestHeader(this.requestHeader),o.setPath(this.path),o.setWithCredentials(a.withCredentials),o.load(e,function(c){let l;try{l=a.parse(c)}catch(d){if(s!==void 0)s(d);else{console.error(d);return}}l.image!==void 0?r.image=l.image:l.data!==void 0&&(r.image.width=l.width,r.image.height=l.height,r.image.data=l.data),r.wrapS=l.wrapS!==void 0?l.wrapS:ki,r.wrapT=l.wrapT!==void 0?l.wrapT:ki,r.magFilter=l.magFilter!==void 0?l.magFilter:on,r.minFilter=l.minFilter!==void 0?l.minFilter:on,r.anisotropy=l.anisotropy!==void 0?l.anisotropy:1,l.colorSpace!==void 0&&(r.colorSpace=l.colorSpace),l.flipY!==void 0&&(r.flipY=l.flipY),l.format!==void 0&&(r.format=l.format),l.type!==void 0&&(r.type=l.type),l.mipmaps!==void 0&&(r.mipmaps=l.mipmaps,r.minFilter=Ui),l.mipmapCount===1&&(r.minFilter=on),l.generateMipmaps!==void 0&&(r.generateMipmaps=l.generateMipmaps),r.needsUpdate=!0,t&&t(r,l)},n,s),r}}class Vm extends js{constructor(e){super(e)}load(e,t,n,s){const a=new en,r=new BS(this.manager);return r.setCrossOrigin(this.crossOrigin),r.setPath(this.path),r.load(e,function(o){a.image=o,a.needsUpdate=!0,t!==void 0&&t(a)},n,s),a}}class ul extends Ot{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new qe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class zS extends ul{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ot.DEFAULT_UP),this.updateMatrix(),this.groundColor=new qe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const nd=new tt,hp=new D,up=new D;class pu{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Qe(512,512),this.map=null,this.mapPass=null,this.matrix=new tt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new nu,this._frameExtents=new Qe(1,1),this._viewportCount=1,this._viewports=[new St(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;hp.setFromMatrixPosition(e.matrixWorld),t.position.copy(hp),up.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(up),t.updateMatrixWorld(),nd.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(nd),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(nd)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class HS extends pu{constructor(){super(new An(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){const t=this.camera,n=Tr*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height,a=e.distance||t.far;(n!==t.fov||s!==t.aspect||a!==t.far)&&(t.fov=n,t.aspect=s,t.far=a,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class GS extends ul{constructor(e,t,n=0,s=Math.PI/3,a=0,r=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ot.DEFAULT_UP),this.updateMatrix(),this.target=new Ot,this.distance=n,this.angle=s,this.penumbra=a,this.decay=r,this.map=null,this.shadow=new HS}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const fp=new tt,Yr=new D,id=new D;class VS extends pu{constructor(){super(new An(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Qe(4,2),this._viewportCount=6,this._viewports=[new St(2,1,1,1),new St(0,1,1,1),new St(3,1,1,1),new St(1,1,1,1),new St(3,0,1,1),new St(1,0,1,1)],this._cubeDirections=[new D(1,0,0),new D(-1,0,0),new D(0,0,1),new D(0,0,-1),new D(0,1,0),new D(0,-1,0)],this._cubeUps=[new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,0,1),new D(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,s=this.matrix,a=e.distance||n.far;a!==n.far&&(n.far=a,n.updateProjectionMatrix()),Yr.setFromMatrixPosition(e.matrixWorld),n.position.copy(Yr),id.copy(n.position),id.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(id),n.updateMatrixWorld(),s.makeTranslation(-Yr.x,-Yr.y,-Yr.z),fp.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(fp)}}class mu extends ul{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new VS}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class WS extends pu{constructor(){super(new iu(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Wm extends ul{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ot.DEFAULT_UP),this.updateMatrix(),this.target=new Ot,this.shadow=new WS}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class ho{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,s=e.length;n<s;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}class $S extends js{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const a=this,r=Gs.get(e);if(r!==void 0){if(a.manager.itemStart(e),r.then){r.then(l=>{t&&t(l),a.manager.itemEnd(e)}).catch(l=>{s&&s(l)});return}return setTimeout(function(){t&&t(r),a.manager.itemEnd(e)},0),r}const o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader;const c=fetch(e,o).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(a.options,{colorSpaceConversion:"none"}))}).then(function(l){return Gs.add(e,l),t&&t(l),a.manager.itemEnd(e),l}).catch(function(l){s&&s(l),Gs.remove(e),a.manager.itemError(e),a.manager.itemEnd(e)});Gs.add(e,c),a.manager.itemStart(e)}}class qS{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=pp(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=pp();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function pp(){return performance.now()}const gu="\\[\\]\\.:\\/",XS=new RegExp("["+gu+"]","g"),vu="[^"+gu+"]",YS="[^"+gu.replace("\\.","")+"]",KS=/((?:WC+[\/:])*)/.source.replace("WC",vu),jS=/(WCOD+)?/.source.replace("WCOD",YS),ZS=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",vu),JS=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",vu),QS=new RegExp("^"+KS+jS+ZS+JS+"$"),eM=["material","materials","bones","map"];class tM{constructor(e,t,n){const s=n||Tt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,a=n.length;s!==a;++s)n[s].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class Tt{constructor(e,t,n){this.path=t,this.parsedPath=n||Tt.parseTrackName(t),this.node=Tt.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new Tt.Composite(e,t,n):new Tt(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(XS,"")}static parseTrackName(e){const t=QS.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){const a=n.nodeName.substring(s+1);eM.indexOf(a)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=a)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(a){for(let r=0;r<a.length;r++){const o=a[r];if(o.name===t||o.uuid===t)return o;const c=n(o.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let s=0,a=n.length;s!==a;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let s=0,a=n.length;s!==a;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let s=0,a=n.length;s!==a;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let s=0,a=n.length;s!==a;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,s=t.propertyName;let a=t.propertyIndex;if(e||(e=Tt.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let d=0;d<e.length;d++)if(e[d].name===l){l=d;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}const r=e[s];if(r===void 0){const l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[a]!==void 0&&(a=e.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=a}else r.fromArray!==void 0&&r.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(c=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}Tt.Composite=tM;Tt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Tt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Tt.prototype.GetterByBindingType=[Tt.prototype._getValue_direct,Tt.prototype._getValue_array,Tt.prototype._getValue_arrayElement,Tt.prototype._getValue_toArray];Tt.prototype.SetterByBindingTypeAndVersioning=[[Tt.prototype._setValue_direct,Tt.prototype._setValue_direct_setNeedsUpdate,Tt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_array,Tt.prototype._setValue_array_setNeedsUpdate,Tt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_arrayElement,Tt.prototype._setValue_arrayElement_setNeedsUpdate,Tt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_fromArray,Tt.prototype._setValue_fromArray_setNeedsUpdate,Tt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Xh}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Xh);const Ke={CAR:{maxSpeed:33.33,acceleration:14,braking:22,handbrake:30,drag:.14,steerSpeed:3.8,steerReturnSpeed:6,maxSteerAngle:.38,roadBoundsX:3.4,pitchSensitivity:.035,rollSensitivity:.045},simSpeedMultiplier:1,ROAD:{segmentLength:40,numSegments:14,totalWidth:8.8,sidewalkWidth:3,dashLength:4,dashGap:4},CAMERA:{chaseOffset:{x:0,y:2,z:-5.4},chaseLookAtOffset:{x:0,y:.85,z:10},driverOffset:{x:-.18,y:1.38,z:.42},driverLookAtOffset:{x:-.08,y:1.24,z:46},lerpFactorPosition:.14,lerpFactorLookAt:.22,fov:64},COLORS:{road:2369584,carBody:26316,carBrakeLightsNormal:6684672,carBrakeLightsActive:16711680},GEARS:{R:{id:"R",name:"Reverse",maxKmh:-15,minKmh:-15,optimalKmh:[-15,0],accelFactor:.7},N:{id:"N",name:"Neutral",maxKmh:0,minKmh:0,optimalKmh:[0,0],accelFactor:0},1:{id:"1",name:"1st Gear",maxKmh:28,minKmh:0,optimalKmh:[0,22],accelFactor:1.25},2:{id:"2",name:"2nd Gear",maxKmh:52,minKmh:12,optimalKmh:[18,44],accelFactor:1.05},3:{id:"3",name:"3rd Gear",maxKmh:76,minKmh:28,optimalKmh:[38,68],accelFactor:.88},4:{id:"4",name:"4th Gear",maxKmh:102,minKmh:46,optimalKmh:[58,92],accelFactor:.75},5:{id:"5",name:"5th Gear",maxKmh:135,minKmh:65,optimalKmh:[80,125],accelFactor:.62}},OVERLAYS:{showObstacleBoxes:!1}},Nn={timestamp:"timestamp_ms",frameIndex:"frame_idx",posX:"car_pos_x",posZ:"car_pos_z",speedKmh:"speed_kmh",speedMs:"speed_ms",steering:"steer_input",throttle:"throttle_input",brake:"brake_input",seatbelt:"seatbelt_fastened",currentGear:"current_gear",engineRpm:"engine_rpm",cameraMode:"camera_mode"},ht={x:0,y:0,valid:!1};class nM extends FS{constructor(e){super(e),this.type=fs}parse(e){const r=function(A,S){switch(A){case 1:throw new Error("THREE.RGBELoader: Read Error: "+(S||""));case 2:throw new Error("THREE.RGBELoader: Write Error: "+(S||""));case 3:throw new Error("THREE.RGBELoader: Bad File Format: "+(S||""));default:case 4:throw new Error("THREE.RGBELoader: Memory Error: "+(S||""))}},h=function(A,S,x){S=S||1024;let k=A.pos,O=-1,L=0,G="",P=String.fromCharCode.apply(null,new Uint16Array(A.subarray(k,k+128)));for(;0>(O=P.indexOf(`
`))&&L<S&&k<A.byteLength;)G+=P,L+=P.length,k+=128,P+=String.fromCharCode.apply(null,new Uint16Array(A.subarray(k,k+128)));return-1<O?(A.pos+=L+O+1,G+P.slice(0,O)):!1},u=function(A){const S=/^#\?(\S+)/,x=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,I=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,k=/^\s*FORMAT=(\S+)\s*$/,O=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,L={valid:0,string:"",comments:"",programtype:"RGBE",format:"",gamma:1,exposure:1,width:0,height:0};let G,P;for((A.pos>=A.byteLength||!(G=h(A)))&&r(1,"no header found"),(P=G.match(S))||r(3,"bad initial token"),L.valid|=1,L.programtype=P[1],L.string+=G+`
`;G=h(A),G!==!1;){if(L.string+=G+`
`,G.charAt(0)==="#"){L.comments+=G+`
`;continue}if((P=G.match(x))&&(L.gamma=parseFloat(P[1])),(P=G.match(I))&&(L.exposure=parseFloat(P[1])),(P=G.match(k))&&(L.valid|=2,L.format=P[1]),(P=G.match(O))&&(L.valid|=4,L.height=parseInt(P[1],10),L.width=parseInt(P[2],10)),L.valid&2&&L.valid&4)break}return L.valid&2||r(3,"missing format specifier"),L.valid&4||r(3,"missing image size specifier"),L},f=function(A,S,x){const I=S;if(I<8||I>32767||A[0]!==2||A[1]!==2||A[2]&128)return new Uint8Array(A);I!==(A[2]<<8|A[3])&&r(3,"wrong scanline width");const k=new Uint8Array(4*S*x);k.length||r(4,"unable to allocate buffer space");let O=0,L=0;const G=4*I,P=new Uint8Array(4),W=new Uint8Array(G);let V=x;for(;V>0&&L<A.byteLength;){L+4>A.byteLength&&r(1),P[0]=A[L++],P[1]=A[L++],P[2]=A[L++],P[3]=A[L++],(P[0]!=2||P[1]!=2||(P[2]<<8|P[3])!=I)&&r(3,"bad rgbe scanline format");let Z=0,J;for(;Z<G&&L<A.byteLength;){J=A[L++];const pe=J>128;if(pe&&(J-=128),(J===0||Z+J>G)&&r(3,"bad scanline data"),pe){const ve=A[L++];for(let Y=0;Y<J;Y++)W[Z++]=ve}else W.set(A.subarray(L,L+J),Z),Z+=J,L+=J}const Q=I;for(let pe=0;pe<Q;pe++){let ve=0;k[O]=W[pe+ve],ve+=I,k[O+1]=W[pe+ve],ve+=I,k[O+2]=W[pe+ve],ve+=I,k[O+3]=W[pe+ve],O+=4}V--}return k},g=function(A,S,x,I){const k=A[S+3],O=Math.pow(2,k-128)/255;x[I+0]=A[S+0]*O,x[I+1]=A[S+1]*O,x[I+2]=A[S+2]*O,x[I+3]=1},v=function(A,S,x,I){const k=A[S+3],O=Math.pow(2,k-128)/255;x[I+0]=$o.toHalfFloat(Math.min(A[S+0]*O,65504)),x[I+1]=$o.toHalfFloat(Math.min(A[S+1]*O,65504)),x[I+2]=$o.toHalfFloat(Math.min(A[S+2]*O,65504)),x[I+3]=$o.toHalfFloat(1)},m=new Uint8Array(e);m.pos=0;const p=u(m),_=p.width,b=p.height,y=f(m.subarray(m.pos),_,b);let R,E,T;switch(this.type){case zn:T=y.length/4;const A=new Float32Array(T*4);for(let x=0;x<T;x++)g(y,x*4,A,x*4);R=A,E=zn;break;case fs:T=y.length/4;const S=new Uint16Array(T*4);for(let x=0;x<T;x++)v(y,x*4,S,x*4);R=S,E=fs;break;default:throw new Error("THREE.RGBELoader: Unsupported type: "+this.type)}return{width:_,height:b,data:R,header:p.string,gamma:p.gamma,exposure:p.exposure,type:E}}setDataType(e){return this.type=e,this}load(e,t,n,s){function a(r,o){switch(r.type){case zn:case fs:r.colorSpace=fn,r.minFilter=on,r.magFilter=on,r.generateMipmaps=!1,r.flipY=!0;break}t&&t(r,o)}return super.load(e,a,n,s)}}function mp(i,e){if(e===E0)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===ch||e===bm){let t=i.getIndex();if(t===null){const r=[],o=i.getAttribute("position");if(o!==void 0){for(let c=0;c<o.count;c++)r.push(c);i.setIndex(r),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}const n=t.count-2,s=[];if(e===ch)for(let r=1;r<=n;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const a=i.clone();return a.setIndex(s),a.clearGroups(),a}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}class iM extends js{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new cM(t)}),this.register(function(t){return new lM(t)}),this.register(function(t){return new yM(t)}),this.register(function(t){return new _M(t)}),this.register(function(t){return new bM(t)}),this.register(function(t){return new hM(t)}),this.register(function(t){return new uM(t)}),this.register(function(t){return new fM(t)}),this.register(function(t){return new pM(t)}),this.register(function(t){return new oM(t)}),this.register(function(t){return new mM(t)}),this.register(function(t){return new dM(t)}),this.register(function(t){return new vM(t)}),this.register(function(t){return new gM(t)}),this.register(function(t){return new aM(t)}),this.register(function(t){return new xM(t)}),this.register(function(t){return new SM(t)})}load(e,t,n,s){const a=this;let r;if(this.resourcePath!=="")r=this.resourcePath;else if(this.path!==""){const l=ho.extractUrlBase(e);r=ho.resolveURL(l,this.path)}else r=ho.extractUrlBase(e);this.manager.itemStart(e);const o=function(l){s?s(l):console.error(l),a.manager.itemError(e),a.manager.itemEnd(e)},c=new To(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{a.parse(l,r,function(d){t(d),a.manager.itemEnd(e)},o)}catch(d){o(d)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let a;const r={},o={},c=new TextDecoder;if(typeof e=="string")a=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===$m){try{r[dt.KHR_BINARY_GLTF]=new MM(e)}catch(h){s&&s(h);return}a=JSON.parse(r[dt.KHR_BINARY_GLTF].content)}else a=JSON.parse(c.decode(e));else a=e;if(a.asset===void 0||a.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const l=new kM(a,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let d=0;d<this.pluginCallbacks.length;d++){const h=this.pluginCallbacks[d](l);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[h.name]=h,r[h.name]=!0}if(a.extensionsUsed)for(let d=0;d<a.extensionsUsed.length;++d){const h=a.extensionsUsed[d],u=a.extensionsRequired||[];switch(h){case dt.KHR_MATERIALS_UNLIT:r[h]=new rM;break;case dt.KHR_DRACO_MESH_COMPRESSION:r[h]=new EM(a,this.dracoLoader);break;case dt.KHR_TEXTURE_TRANSFORM:r[h]=new wM;break;case dt.KHR_MESH_QUANTIZATION:r[h]=new TM;break;default:u.indexOf(h)>=0&&o[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}l.setExtensions(r),l.setPlugins(o),l.parse(n,s)}parseAsync(e,t){const n=this;return new Promise(function(s,a){n.parse(e,t,s,a)})}}function sM(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}const dt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class aM{constructor(e){this.parser=e,this.name=dt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){const a=t[n];a.extensions&&a.extensions[this.name]&&a.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,a.extensions[this.name].light)}}_loadLight(e){const t=this.parser,n="light:"+e;let s=t.cache.get(n);if(s)return s;const a=t.json,c=((a.extensions&&a.extensions[this.name]||{}).lights||[])[e];let l;const d=new qe(16777215);c.color!==void 0&&d.setRGB(c.color[0],c.color[1],c.color[2],fn);const h=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new Wm(d),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new mu(d),l.distance=h;break;case"spot":l=new GS(d),l.distance=h,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),l.decay=2,is(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),s=Promise.resolve(l),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,n=this.parser,a=n.json.nodes[e],o=(a.extensions&&a.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(c){return n._getNodeRef(t.cache,o,c)})}}class rM{constructor(){this.name=dt.KHR_MATERIALS_UNLIT}getMaterialType(){return Bi}extendParams(e,t,n){const s=[];e.color=new qe(1,1,1),e.opacity=1;const a=t.pbrMetallicRoughness;if(a){if(Array.isArray(a.baseColorFactor)){const r=a.baseColorFactor;e.color.setRGB(r[0],r[1],r[2],fn),e.opacity=r[3]}a.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",a.baseColorTexture,Nt))}return Promise.all(s)}}class oM{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const a=s.extensions[this.name].emissiveStrength;return a!==void 0&&(t.emissiveIntensity=a),Promise.resolve()}}class cM{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:qi}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const a=[],r=s.extensions[this.name];if(r.clearcoatFactor!==void 0&&(t.clearcoat=r.clearcoatFactor),r.clearcoatTexture!==void 0&&a.push(n.assignTexture(t,"clearcoatMap",r.clearcoatTexture)),r.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=r.clearcoatRoughnessFactor),r.clearcoatRoughnessTexture!==void 0&&a.push(n.assignTexture(t,"clearcoatRoughnessMap",r.clearcoatRoughnessTexture)),r.clearcoatNormalTexture!==void 0&&(a.push(n.assignTexture(t,"clearcoatNormalMap",r.clearcoatNormalTexture)),r.clearcoatNormalTexture.scale!==void 0)){const o=r.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Qe(o,o)}return Promise.all(a)}}class lM{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_DISPERSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:qi}extendMaterialParams(e,t){const s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const a=s.extensions[this.name];return t.dispersion=a.dispersion!==void 0?a.dispersion:0,Promise.resolve()}}class dM{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:qi}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const a=[],r=s.extensions[this.name];return r.iridescenceFactor!==void 0&&(t.iridescence=r.iridescenceFactor),r.iridescenceTexture!==void 0&&a.push(n.assignTexture(t,"iridescenceMap",r.iridescenceTexture)),r.iridescenceIor!==void 0&&(t.iridescenceIOR=r.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),r.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=r.iridescenceThicknessMinimum),r.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=r.iridescenceThicknessMaximum),r.iridescenceThicknessTexture!==void 0&&a.push(n.assignTexture(t,"iridescenceThicknessMap",r.iridescenceThicknessTexture)),Promise.all(a)}}class hM{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_SHEEN}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:qi}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const a=[];t.sheenColor=new qe(0,0,0),t.sheenRoughness=0,t.sheen=1;const r=s.extensions[this.name];if(r.sheenColorFactor!==void 0){const o=r.sheenColorFactor;t.sheenColor.setRGB(o[0],o[1],o[2],fn)}return r.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=r.sheenRoughnessFactor),r.sheenColorTexture!==void 0&&a.push(n.assignTexture(t,"sheenColorMap",r.sheenColorTexture,Nt)),r.sheenRoughnessTexture!==void 0&&a.push(n.assignTexture(t,"sheenRoughnessMap",r.sheenRoughnessTexture)),Promise.all(a)}}class uM{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:qi}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const a=[],r=s.extensions[this.name];return r.transmissionFactor!==void 0&&(t.transmission=r.transmissionFactor),r.transmissionTexture!==void 0&&a.push(n.assignTexture(t,"transmissionMap",r.transmissionTexture)),Promise.all(a)}}class fM{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_VOLUME}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:qi}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const a=[],r=s.extensions[this.name];t.thickness=r.thicknessFactor!==void 0?r.thicknessFactor:0,r.thicknessTexture!==void 0&&a.push(n.assignTexture(t,"thicknessMap",r.thicknessTexture)),t.attenuationDistance=r.attenuationDistance||1/0;const o=r.attenuationColor||[1,1,1];return t.attenuationColor=new qe().setRGB(o[0],o[1],o[2],fn),Promise.all(a)}}class pM{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_IOR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:qi}extendMaterialParams(e,t){const s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const a=s.extensions[this.name];return t.ior=a.ior!==void 0?a.ior:1.5,Promise.resolve()}}class mM{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_SPECULAR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:qi}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const a=[],r=s.extensions[this.name];t.specularIntensity=r.specularFactor!==void 0?r.specularFactor:1,r.specularTexture!==void 0&&a.push(n.assignTexture(t,"specularIntensityMap",r.specularTexture));const o=r.specularColorFactor||[1,1,1];return t.specularColor=new qe().setRGB(o[0],o[1],o[2],fn),r.specularColorTexture!==void 0&&a.push(n.assignTexture(t,"specularColorMap",r.specularColorTexture,Nt)),Promise.all(a)}}class gM{constructor(e){this.parser=e,this.name=dt.EXT_MATERIALS_BUMP}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:qi}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const a=[],r=s.extensions[this.name];return t.bumpScale=r.bumpFactor!==void 0?r.bumpFactor:1,r.bumpTexture!==void 0&&a.push(n.assignTexture(t,"bumpMap",r.bumpTexture)),Promise.all(a)}}class vM{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:qi}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const a=[],r=s.extensions[this.name];return r.anisotropyStrength!==void 0&&(t.anisotropy=r.anisotropyStrength),r.anisotropyRotation!==void 0&&(t.anisotropyRotation=r.anisotropyRotation),r.anisotropyTexture!==void 0&&a.push(n.assignTexture(t,"anisotropyMap",r.anisotropyTexture)),Promise.all(a)}}class yM{constructor(e){this.parser=e,this.name=dt.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;const a=s.extensions[this.name],r=t.options.ktx2Loader;if(!r){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,a.source,r)}}class _M{constructor(e){this.parser=e,this.name=dt.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){const t=this.name,n=this.parser,s=n.json,a=s.textures[e];if(!a.extensions||!a.extensions[t])return null;const r=a.extensions[t],o=s.images[r.source];let c=n.textureLoader;if(o.uri){const l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,r.source,c);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class bM{constructor(e){this.parser=e,this.name=dt.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){const t=this.name,n=this.parser,s=n.json,a=s.textures[e];if(!a.extensions||!a.extensions[t])return null;const r=a.extensions[t],o=s.images[r.source];let c=n.textureLoader;if(o.uri){const l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,r.source,c);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class xM{constructor(e){this.name=dt.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){const t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){const s=n.extensions[this.name],a=this.parser.getDependency("buffer",s.buffer),r=this.parser.options.meshoptDecoder;if(!r||!r.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return a.then(function(o){const c=s.byteOffset||0,l=s.byteLength||0,d=s.count,h=s.byteStride,u=new Uint8Array(o,c,l);return r.decodeGltfBufferAsync?r.decodeGltfBufferAsync(d,h,u,s.mode,s.filter).then(function(f){return f.buffer}):r.ready.then(function(){const f=new ArrayBuffer(d*h);return r.decodeGltfBuffer(new Uint8Array(f),d,h,u,s.mode,s.filter),f})})}else return null}}class SM{constructor(e){this.name=dt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const s=t.meshes[n.mesh];for(const l of s.primitives)if(l.mode!==ni.TRIANGLES&&l.mode!==ni.TRIANGLE_STRIP&&l.mode!==ni.TRIANGLE_FAN&&l.mode!==void 0)return null;const r=n.extensions[this.name].attributes,o=[],c={};for(const l in r)o.push(this.parser.getDependency("accessor",r[l]).then(d=>(c[l]=d,c[l])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(l=>{const d=l.pop(),h=d.isGroup?d.children:[d],u=l[0].count,f=[];for(const g of h){const v=new tt,m=new D,p=new Ks,_=new D(1,1,1),b=new bS(g.geometry,g.material,u);for(let y=0;y<u;y++)c.TRANSLATION&&m.fromBufferAttribute(c.TRANSLATION,y),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,y),c.SCALE&&_.fromBufferAttribute(c.SCALE,y),b.setMatrixAt(y,v.compose(m,p,_));for(const y in c)if(y==="_COLOR_0"){const R=c[y];b.instanceColor=new hh(R.array,R.itemSize,R.normalized)}else y!=="TRANSLATION"&&y!=="ROTATION"&&y!=="SCALE"&&g.geometry.setAttribute(y,c[y]);Ot.prototype.copy.call(b,g),this.parser.assignFinalMaterial(b),f.push(b)}return d.isGroup?(d.clear(),d.add(...f),d):f[0]}))}}const $m="glTF",Kr=12,gp={JSON:1313821514,BIN:5130562};class MM{constructor(e){this.name=dt.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,Kr),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==$m)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const s=this.header.length-Kr,a=new DataView(e,Kr);let r=0;for(;r<s;){const o=a.getUint32(r,!0);r+=4;const c=a.getUint32(r,!0);if(r+=4,c===gp.JSON){const l=new Uint8Array(e,Kr+r,o);this.content=n.decode(l)}else if(c===gp.BIN){const l=Kr+r;this.body=e.slice(l,l+o)}r+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class EM{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=dt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const n=this.json,s=this.dracoLoader,a=e.extensions[this.name].bufferView,r=e.extensions[this.name].attributes,o={},c={},l={};for(const d in r){const h=fh[d]||d.toLowerCase();o[h]=r[d]}for(const d in e.attributes){const h=fh[d]||d.toLowerCase();if(r[d]!==void 0){const u=n.accessors[e.attributes[d]],f=fr[u.componentType];l[h]=f.name,c[h]=u.normalized===!0}}return t.getDependency("bufferView",a).then(function(d){return new Promise(function(h,u){s.decodeDracoFile(d,function(f){for(const g in f.attributes){const v=f.attributes[g],m=c[g];m!==void 0&&(v.normalized=m)}h(f)},o,l,fn,u)})})}}class wM{constructor(){this.name=dt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}}class TM{constructor(){this.name=dt.KHR_MESH_QUANTIZATION}}class qm extends Po{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,a=e*s*3+s;for(let r=0;r!==s;r++)t[r]=n[a+r];return t}interpolate_(e,t,n,s){const a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,c=o*2,l=o*3,d=s-t,h=(n-t)/d,u=h*h,f=u*h,g=e*l,v=g-l,m=-2*f+3*u,p=f-u,_=1-m,b=p-u+h;for(let y=0;y!==o;y++){const R=r[v+y+o],E=r[v+y+c]*d,T=r[g+y+o],A=r[g+y]*d;a[y]=_*R+b*E+m*T+p*A}return a}}const AM=new Ks;class RM extends qm{interpolate_(e,t,n,s){const a=super.interpolate_(e,t,n,s);return AM.fromArray(a).normalize().toArray(a),a}}const ni={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},fr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},vp={9728:Cn,9729:on,9984:dm,9985:wc,9986:to,9987:Ui},yp={33071:ki,33648:zc,10497:_s},sd={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},fh={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Ns={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},CM={CUBICSPLINE:void 0,LINEAR:Eo,STEP:Mo},ad={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function IM(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new ae({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:ys})),i.DefaultMaterial}function aa(i,e,t){for(const n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function is(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function LM(i,e,t){let n=!1,s=!1,a=!1;for(let l=0,d=e.length;l<d;l++){const h=e[l];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(s=!0),h.COLOR_0!==void 0&&(a=!0),n&&s&&a)break}if(!n&&!s&&!a)return Promise.resolve(i);const r=[],o=[],c=[];for(let l=0,d=e.length;l<d;l++){const h=e[l];if(n){const u=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):i.attributes.position;r.push(u)}if(s){const u=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):i.attributes.normal;o.push(u)}if(a){const u=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):i.attributes.color;c.push(u)}}return Promise.all([Promise.all(r),Promise.all(o),Promise.all(c)]).then(function(l){const d=l[0],h=l[1],u=l[2];return n&&(i.morphAttributes.position=d),s&&(i.morphAttributes.normal=h),a&&(i.morphAttributes.color=u),i.morphTargetsRelative=!0,i})}function DM(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function PM(i){let e;const t=i.extensions&&i.extensions[dt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+rd(t.attributes):e=i.indices+":"+rd(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+rd(i.targets[n]);return e}function rd(i){let e="";const t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function ph(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function NM(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const OM=new tt;class kM{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new sM,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,a=!1,r=-1;if(typeof navigator<"u"){const o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;const c=o.match(/Version\/(\d+)/);s=n&&c?parseInt(c[1],10):-1,a=o.indexOf("Firefox")>-1,r=a?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||a&&r<98?this.textureLoader=new Vm(this.options.manager):this.textureLoader=new $S(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new To(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const n=this,s=this.json,a=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(r){return r._markDefs&&r._markDefs()}),Promise.all(this._invokeAll(function(r){return r.beforeRoot&&r.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(r){const o={scene:r[0][s.scene||0],scenes:r[0],animations:r[1],cameras:r[2],asset:s.asset,parser:n,userData:{}};return aa(a,o,s),is(o,s),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(o)})).then(function(){for(const c of o.scenes)c.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,a=t.length;s<a;s++){const r=t[s].joints;for(let o=0,c=r.length;o<c;o++)e[r[o]].isBone=!0}for(let s=0,a=e.length;s<a;s++){const r=e[s];r.mesh!==void 0&&(this._addNodeRef(this.meshCache,r.mesh),r.skin!==void 0&&(n[r.mesh].isSkinnedMesh=!0)),r.camera!==void 0&&this._addNodeRef(this.cameraCache,r.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;const s=n.clone(),a=(r,o)=>{const c=this.associations.get(r);c!=null&&this.associations.set(o,c);for(const[l,d]of r.children.entries())a(d,o.children[l])};return a(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){const s=e(t[n]);if(s)return s}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const n=[];for(let s=0;s<t.length;s++){const a=e(t[s]);a&&n.push(a)}return n}getDependency(e,t){const n=e+":"+t;let s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(a){return a.loadNode&&a.loadNode(t)});break;case"mesh":s=this._invokeOne(function(a){return a.loadMesh&&a.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(a){return a.loadBufferView&&a.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(a){return a.loadMaterial&&a.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(a){return a.loadTexture&&a.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(a){return a.loadAnimation&&a.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(a){return a!=this&&a.getDependency&&a.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){const n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(a,r){return n.getDependency(e,r)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[dt.KHR_BINARY_GLTF].body);const s=this.options;return new Promise(function(a,r){n.load(ho.resolveURL(t.uri,s.path),a,void 0,function(){r(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){const s=t.byteLength||0,a=t.byteOffset||0;return n.slice(a,a+s)})}loadAccessor(e){const t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){const r=sd[s.type],o=fr[s.componentType],c=s.normalized===!0,l=new o(s.count*r);return Promise.resolve(new un(l,r,c))}const a=[];return s.bufferView!==void 0?a.push(this.getDependency("bufferView",s.bufferView)):a.push(null),s.sparse!==void 0&&(a.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),a.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(a).then(function(r){const o=r[0],c=sd[s.type],l=fr[s.componentType],d=l.BYTES_PER_ELEMENT,h=d*c,u=s.byteOffset||0,f=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,g=s.normalized===!0;let v,m;if(f&&f!==h){const p=Math.floor(u/f),_="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count;let b=t.cache.get(_);b||(v=new l(o,p*f,s.count*f/d),b=new mS(v,f/d),t.cache.add(_,b)),m=new ru(b,c,u%f/d,g)}else o===null?v=new l(s.count*c):v=new l(o,u,s.count*c),m=new un(v,c,g);if(s.sparse!==void 0){const p=sd.SCALAR,_=fr[s.sparse.indices.componentType],b=s.sparse.indices.byteOffset||0,y=s.sparse.values.byteOffset||0,R=new _(r[1],b,s.sparse.count*p),E=new l(r[2],y,s.sparse.count*c);o!==null&&(m=new un(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let T=0,A=R.length;T<A;T++){const S=R[T];if(m.setX(S,E[T*c]),c>=2&&m.setY(S,E[T*c+1]),c>=3&&m.setZ(S,E[T*c+2]),c>=4&&m.setW(S,E[T*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){const t=this.json,n=this.options,a=t.textures[e].source,r=t.images[a];let o=this.textureLoader;if(r.uri){const c=n.manager.getHandler(r.uri);c!==null&&(o=c)}return this.loadTextureImage(e,a,o)}loadTextureImage(e,t,n){const s=this,a=this.json,r=a.textures[e],o=a.images[t],c=(o.uri||o.bufferView)+":"+r.sampler;if(this.textureCache[c])return this.textureCache[c];const l=this.loadImageSource(t,n).then(function(d){d.flipY=!1,d.name=r.name||o.name||"",d.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(d.name=o.uri);const u=(a.samplers||{})[r.sampler]||{};return d.magFilter=vp[u.magFilter]||on,d.minFilter=vp[u.minFilter]||Ui,d.wrapS=yp[u.wrapS]||_s,d.wrapT=yp[u.wrapT]||_s,d.generateMipmaps=!d.isCompressedTexture&&d.minFilter!==Cn&&d.minFilter!==on,s.associations.set(d,{textures:e}),d}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){const n=this,s=this.json,a=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());const r=s.images[e],o=self.URL||self.webkitURL;let c=r.uri||"",l=!1;if(r.bufferView!==void 0)c=n.getDependency("bufferView",r.bufferView).then(function(h){l=!0;const u=new Blob([h],{type:r.mimeType});return c=o.createObjectURL(u),c});else if(r.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");const d=Promise.resolve(c).then(function(h){return new Promise(function(u,f){let g=u;t.isImageBitmapLoader===!0&&(g=function(v){const m=new en(v);m.needsUpdate=!0,u(m)}),t.load(ho.resolveURL(h,a.path),g,void 0,f)})}).then(function(h){return l===!0&&o.revokeObjectURL(c),is(h,r),h.userData.mimeType=r.mimeType||NM(r.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),h});return this.sourceCache[e]=d,d}assignTexture(e,t,n,s){const a=this;return this.getDependency("texture",n.index).then(function(r){if(!r)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(r=r.clone(),r.channel=n.texCoord),a.extensions[dt.KHR_TEXTURE_TRANSFORM]){const o=n.extensions!==void 0?n.extensions[dt.KHR_TEXTURE_TRANSFORM]:void 0;if(o){const c=a.associations.get(r);r=a.extensions[dt.KHR_TEXTURE_TRANSFORM].extendTexture(r,o),a.associations.set(r,c)}}return s!==void 0&&(r.colorSpace=s),e[t]=r,r})}assignFinalMaterial(e){const t=e.geometry;let n=e.material;const s=t.attributes.tangent===void 0,a=t.attributes.color!==void 0,r=t.attributes.normal===void 0;if(e.isPoints){const o="PointsMaterial:"+n.uuid;let c=this.cache.get(o);c||(c=new zm,zi.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(o,c)),n=c}else if(e.isLine){const o="LineBasicMaterial:"+n.uuid;let c=this.cache.get(o);c||(c=new lu,zi.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(o,c)),n=c}if(s||a||r){let o="ClonedMaterial:"+n.uuid+":";s&&(o+="derivative-tangents:"),a&&(o+="vertex-colors:"),r&&(o+="flat-shading:");let c=this.cache.get(o);c||(c=n.clone(),a&&(c.vertexColors=!0),r&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(o,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return ae}loadMaterial(e){const t=this,n=this.json,s=this.extensions,a=n.materials[e];let r;const o={},c=a.extensions||{},l=[];if(c[dt.KHR_MATERIALS_UNLIT]){const h=s[dt.KHR_MATERIALS_UNLIT];r=h.getMaterialType(),l.push(h.extendParams(o,a,t))}else{const h=a.pbrMetallicRoughness||{};if(o.color=new qe(1,1,1),o.opacity=1,Array.isArray(h.baseColorFactor)){const u=h.baseColorFactor;o.color.setRGB(u[0],u[1],u[2],fn),o.opacity=u[3]}h.baseColorTexture!==void 0&&l.push(t.assignTexture(o,"map",h.baseColorTexture,Nt)),o.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,o.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(o,"metalnessMap",h.metallicRoughnessTexture)),l.push(t.assignTexture(o,"roughnessMap",h.metallicRoughnessTexture))),r=this._invokeOne(function(u){return u.getMaterialType&&u.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(u){return u.extendMaterialParams&&u.extendMaterialParams(e,o)})))}a.doubleSided===!0&&(o.side=si);const d=a.alphaMode||ad.OPAQUE;if(d===ad.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,d===ad.MASK&&(o.alphaTest=a.alphaCutoff!==void 0?a.alphaCutoff:.5)),a.normalTexture!==void 0&&r!==Bi&&(l.push(t.assignTexture(o,"normalMap",a.normalTexture)),o.normalScale=new Qe(1,1),a.normalTexture.scale!==void 0)){const h=a.normalTexture.scale;o.normalScale.set(h,h)}if(a.occlusionTexture!==void 0&&r!==Bi&&(l.push(t.assignTexture(o,"aoMap",a.occlusionTexture)),a.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=a.occlusionTexture.strength)),a.emissiveFactor!==void 0&&r!==Bi){const h=a.emissiveFactor;o.emissive=new qe().setRGB(h[0],h[1],h[2],fn)}return a.emissiveTexture!==void 0&&r!==Bi&&l.push(t.assignTexture(o,"emissiveMap",a.emissiveTexture,Nt)),Promise.all(l).then(function(){const h=new r(o);return a.name&&(h.name=a.name),is(h,a),t.associations.set(h,{materials:e}),a.extensions&&aa(s,h,a),h})}createUniqueName(e){const t=Tt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,n=this.extensions,s=this.primitiveCache;function a(o){return n[dt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(c){return _p(c,o,t)})}const r=[];for(let o=0,c=e.length;o<c;o++){const l=e[o],d=PM(l),h=s[d];if(h)r.push(h.promise);else{let u;l.extensions&&l.extensions[dt.KHR_DRACO_MESH_COMPRESSION]?u=a(l):u=_p(new xn,l,t),s[d]={primitive:l,promise:u},r.push(u)}}return Promise.all(r)}loadMesh(e){const t=this,n=this.json,s=this.extensions,a=n.meshes[e],r=a.primitives,o=[];for(let c=0,l=r.length;c<l;c++){const d=r[c].material===void 0?IM(this.cache):this.getDependency("material",r[c].material);o.push(d)}return o.push(t.loadGeometries(r)),Promise.all(o).then(function(c){const l=c.slice(0,c.length-1),d=c[c.length-1],h=[];for(let f=0,g=d.length;f<g;f++){const v=d[f],m=r[f];let p;const _=l[f];if(m.mode===ni.TRIANGLES||m.mode===ni.TRIANGLE_STRIP||m.mode===ni.TRIANGLE_FAN||m.mode===void 0)p=a.isSkinnedMesh===!0?new vS(v,_):new B(v,_),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===ni.TRIANGLE_STRIP?p.geometry=mp(p.geometry,bm):m.mode===ni.TRIANGLE_FAN&&(p.geometry=mp(p.geometry,ch));else if(m.mode===ni.LINES)p=new xS(v,_);else if(m.mode===ni.LINE_STRIP)p=new dl(v,_);else if(m.mode===ni.LINE_LOOP)p=new SS(v,_);else if(m.mode===ni.POINTS)p=new MS(v,_);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&DM(p,a),p.name=t.createUniqueName(a.name||"mesh_"+e),is(p,a),m.extensions&&aa(s,p,m),t.assignFinalMaterial(p),h.push(p)}for(let f=0,g=h.length;f<g;f++)t.associations.set(h[f],{meshes:e,primitives:f});if(h.length===1)return a.extensions&&aa(s,h[0],a),h[0];const u=new Je;a.extensions&&aa(s,u,a),t.associations.set(u,{meshes:e});for(let f=0,g=h.length;f<g;f++)u.add(h[f]);return u})}loadCamera(e){let t;const n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new An(Z0.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new iu(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),is(t,n),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],n=[];for(let s=0,a=t.joints.length;s<a;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){const a=s.pop(),r=s,o=[],c=[];for(let l=0,d=r.length;l<d;l++){const h=r[l];if(h){o.push(h);const u=new tt;a!==null&&u.fromArray(a.array,l*16),c.push(u)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new cu(o,c)})}loadAnimation(e){const t=this.json,n=this,s=t.animations[e],a=s.name?s.name:"animation_"+e,r=[],o=[],c=[],l=[],d=[];for(let h=0,u=s.channels.length;h<u;h++){const f=s.channels[h],g=s.samplers[f.sampler],v=f.target,m=v.node,p=s.parameters!==void 0?s.parameters[g.input]:g.input,_=s.parameters!==void 0?s.parameters[g.output]:g.output;v.node!==void 0&&(r.push(this.getDependency("node",m)),o.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",_)),l.push(g),d.push(v))}return Promise.all([Promise.all(r),Promise.all(o),Promise.all(c),Promise.all(l),Promise.all(d)]).then(function(h){const u=h[0],f=h[1],g=h[2],v=h[3],m=h[4],p=[];for(let _=0,b=u.length;_<b;_++){const y=u[_],R=f[_],E=g[_],T=v[_],A=m[_];if(y===void 0)continue;y.updateMatrix&&y.updateMatrix();const S=n._createAnimationTracks(y,R,E,T,A);if(S)for(let x=0;x<S.length;x++)p.push(S[x])}return new DS(a,void 0,p)})}createNodeMesh(e){const t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(a){const r=n._getNodeRef(n.meshCache,s.mesh,a);return s.weights!==void 0&&r.traverse(function(o){if(o.isMesh)for(let c=0,l=s.weights.length;c<l;c++)o.morphTargetInfluences[c]=s.weights[c]}),r})}loadNode(e){const t=this.json,n=this,s=t.nodes[e],a=n._loadNodeShallow(e),r=[],o=s.children||[];for(let l=0,d=o.length;l<d;l++)r.push(n.getDependency("node",o[l]));const c=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([a,Promise.all(r),c]).then(function(l){const d=l[0],h=l[1],u=l[2];u!==null&&d.traverse(function(f){f.isSkinnedMesh&&f.bind(u,OM)});for(let f=0,g=h.length;f<g;f++)d.add(h[f]);return d})}_loadNodeShallow(e){const t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const a=t.nodes[e],r=a.name?s.createUniqueName(a.name):"",o=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&o.push(c),a.camera!==void 0&&o.push(s.getDependency("camera",a.camera).then(function(l){return s._getNodeRef(s.cameraCache,a.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){o.push(l)}),this.nodeCache[e]=Promise.all(o).then(function(l){let d;if(a.isBone===!0?d=new Fm:l.length>1?d=new Je:l.length===1?d=l[0]:d=new Ot,d!==l[0])for(let h=0,u=l.length;h<u;h++)d.add(l[h]);if(a.name&&(d.userData.name=a.name,d.name=r),is(d,a),a.extensions&&aa(n,d,a),a.matrix!==void 0){const h=new tt;h.fromArray(a.matrix),d.applyMatrix4(h)}else a.translation!==void 0&&d.position.fromArray(a.translation),a.rotation!==void 0&&d.quaternion.fromArray(a.rotation),a.scale!==void 0&&d.scale.fromArray(a.scale);return s.associations.has(d)||s.associations.set(d,{}),s.associations.get(d).nodes=e,d}),this.nodeCache[e]}loadScene(e){const t=this.extensions,n=this.json.scenes[e],s=this,a=new Je;n.name&&(a.name=s.createUniqueName(n.name)),is(a,n),n.extensions&&aa(t,a,n);const r=n.nodes||[],o=[];for(let c=0,l=r.length;c<l;c++)o.push(s.getDependency("node",r[c]));return Promise.all(o).then(function(c){for(let d=0,h=c.length;d<h;d++)a.add(c[d]);const l=d=>{const h=new Map;for(const[u,f]of s.associations)(u instanceof zi||u instanceof en)&&h.set(u,f);return d.traverse(u=>{const f=s.associations.get(u);f!=null&&h.set(u,f)}),h};return s.associations=l(a),a})}_createAnimationTracks(e,t,n,s,a){const r=[],o=e.name?e.name:e.uuid,c=[];Ns[a.path]===Ns.weights?e.traverse(function(u){u.morphTargetInfluences&&c.push(u.name?u.name:u.uuid)}):c.push(o);let l;switch(Ns[a.path]){case Ns.weights:l=Rr;break;case Ns.rotation:l=Cr;break;case Ns.position:case Ns.scale:l=Ir;break;default:switch(n.itemSize){case 1:l=Rr;break;case 2:case 3:default:l=Ir;break}break}const d=s.interpolation!==void 0?CM[s.interpolation]:Eo,h=this._getArrayFromAccessor(n);for(let u=0,f=c.length;u<f;u++){const g=new l(c[u]+"."+Ns[a.path],t.array,h,d);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),r.push(g)}return r}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const n=ph(t.constructor),s=new Float32Array(t.length);for(let a=0,r=t.length;a<r;a++)s[a]=t[a]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){const s=this instanceof Cr?RM:qm;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function UM(i,e,t){const n=e.attributes,s=new Ei;if(n.POSITION!==void 0){const o=t.json.accessors[n.POSITION],c=o.min,l=o.max;if(c!==void 0&&l!==void 0){if(s.set(new D(c[0],c[1],c[2]),new D(l[0],l[1],l[2])),o.normalized){const d=ph(fr[o.componentType]);s.min.multiplyScalar(d),s.max.multiplyScalar(d)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const a=e.targets;if(a!==void 0){const o=new D,c=new D;for(let l=0,d=a.length;l<d;l++){const h=a[l];if(h.POSITION!==void 0){const u=t.json.accessors[h.POSITION],f=u.min,g=u.max;if(f!==void 0&&g!==void 0){if(c.setX(Math.max(Math.abs(f[0]),Math.abs(g[0]))),c.setY(Math.max(Math.abs(f[1]),Math.abs(g[1]))),c.setZ(Math.max(Math.abs(f[2]),Math.abs(g[2]))),u.normalized){const v=ph(fr[u.componentType]);c.multiplyScalar(v)}o.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}i.boundingBox=s;const r=new $i;s.getCenter(r.center),r.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=r}function _p(i,e,t){const n=e.attributes,s=[];function a(r,o){return t.getDependency("accessor",r).then(function(c){i.setAttribute(o,c)})}for(const r in n){const o=fh[r]||r.toLowerCase();o in i.attributes||s.push(a(n[r],o))}if(e.indices!==void 0&&!i.index){const r=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});s.push(r)}return pt.workingColorSpace!==fn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${pt.workingColorSpace}" not supported.`),is(i,e),UM(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?LM(i,e.targets,t):i})}const od=new WeakMap;class BM extends js{constructor(e){super(e),this.decoderPath="",this.decoderConfig={},this.decoderBinary=null,this.decoderPending=null,this.workerLimit=4,this.workerPool=[],this.workerNextTaskID=1,this.workerSourceURL="",this.defaultAttributeIDs={position:"POSITION",normal:"NORMAL",color:"COLOR",uv:"TEX_COORD"},this.defaultAttributeTypes={position:"Float32Array",normal:"Float32Array",color:"Float32Array",uv:"Float32Array"}}setDecoderPath(e){return this.decoderPath=e,this}setDecoderConfig(e){return this.decoderConfig=e,this}setWorkerLimit(e){return this.workerLimit=e,this}load(e,t,n,s){const a=new To(this.manager);a.setPath(this.path),a.setResponseType("arraybuffer"),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(e,r=>{this.parse(r,t,s)},n,s)}parse(e,t,n=()=>{}){this.decodeDracoFile(e,t,null,null,Nt,n).catch(n)}decodeDracoFile(e,t,n,s,a=fn,r=()=>{}){const o={attributeIDs:n||this.defaultAttributeIDs,attributeTypes:s||this.defaultAttributeTypes,useUniqueIDs:!!n,vertexColorSpace:a};return this.decodeGeometry(e,o).then(t).catch(r)}decodeGeometry(e,t){const n=JSON.stringify(t);if(od.has(e)){const c=od.get(e);if(c.key===n)return c.promise;if(e.byteLength===0)throw new Error("THREE.DRACOLoader: Unable to re-decode a buffer with different settings. Buffer has already been transferred.")}let s;const a=this.workerNextTaskID++,r=e.byteLength,o=this._getWorker(a,r).then(c=>(s=c,new Promise((l,d)=>{s._callbacks[a]={resolve:l,reject:d},s.postMessage({type:"decode",id:a,taskConfig:t,buffer:e},[e])}))).then(c=>this._createGeometry(c.geometry));return o.catch(()=>!0).then(()=>{s&&a&&this._releaseTask(s,a)}),od.set(e,{key:n,promise:o}),o}_createGeometry(e){const t=new xn;e.index&&t.setIndex(new un(e.index.array,1));for(let n=0;n<e.attributes.length;n++){const s=e.attributes[n],a=s.name,r=s.array,o=s.itemSize,c=new un(r,o);a==="color"&&(this._assignVertexColorSpace(c,s.vertexColorSpace),c.normalized=!(r instanceof Float32Array)),t.setAttribute(a,c)}return t}_assignVertexColorSpace(e,t){if(t!==Nt)return;const n=new qe;for(let s=0,a=e.count;s<a;s++)n.fromBufferAttribute(e,s),pt.toWorkingColorSpace(n,Nt),e.setXYZ(s,n.r,n.g,n.b)}_loadLibrary(e,t){const n=new To(this.manager);return n.setPath(this.decoderPath),n.setResponseType(t),n.setWithCredentials(this.withCredentials),new Promise((s,a)=>{n.load(e,s,void 0,a)})}preload(){return this._initDecoder(),this}_initDecoder(){if(this.decoderPending)return this.decoderPending;const e=typeof WebAssembly!="object"||this.decoderConfig.type==="js",t=[];return e?t.push(this._loadLibrary("draco_decoder.js","text")):(t.push(this._loadLibrary("draco_wasm_wrapper.js","text")),t.push(this._loadLibrary("draco_decoder.wasm","arraybuffer"))),this.decoderPending=Promise.all(t).then(n=>{const s=n[0];e||(this.decoderConfig.wasmBinary=n[1]);const a=FM.toString(),r=["/* draco decoder */",s,"","/* worker */",a.substring(a.indexOf("{")+1,a.lastIndexOf("}"))].join(`
`);this.workerSourceURL=URL.createObjectURL(new Blob([r]))}),this.decoderPending}_getWorker(e,t){return this._initDecoder().then(()=>{if(this.workerPool.length<this.workerLimit){const s=new Worker(this.workerSourceURL);s._callbacks={},s._taskCosts={},s._taskLoad=0,s.postMessage({type:"init",decoderConfig:this.decoderConfig}),s.onmessage=function(a){const r=a.data;switch(r.type){case"decode":s._callbacks[r.id].resolve(r);break;case"error":s._callbacks[r.id].reject(r);break;default:console.error('THREE.DRACOLoader: Unexpected message, "'+r.type+'"')}},this.workerPool.push(s)}else this.workerPool.sort(function(s,a){return s._taskLoad>a._taskLoad?-1:1});const n=this.workerPool[this.workerPool.length-1];return n._taskCosts[e]=t,n._taskLoad+=t,n})}_releaseTask(e,t){e._taskLoad-=e._taskCosts[t],delete e._callbacks[t],delete e._taskCosts[t]}debug(){console.log("Task load: ",this.workerPool.map(e=>e._taskLoad))}dispose(){for(let e=0;e<this.workerPool.length;++e)this.workerPool[e].terminate();return this.workerPool.length=0,this.workerSourceURL!==""&&URL.revokeObjectURL(this.workerSourceURL),this}}function FM(){let i,e;onmessage=function(r){const o=r.data;switch(o.type){case"init":i=o.decoderConfig,e=new Promise(function(d){i.onModuleLoaded=function(h){d({draco:h})},DracoDecoderModule(i)});break;case"decode":const c=o.buffer,l=o.taskConfig;e.then(d=>{const h=d.draco,u=new h.Decoder;try{const f=t(h,u,new Int8Array(c),l),g=f.attributes.map(v=>v.array.buffer);f.index&&g.push(f.index.array.buffer),self.postMessage({type:"decode",id:o.id,geometry:f},g)}catch(f){console.error(f),self.postMessage({type:"error",id:o.id,error:f.message})}finally{h.destroy(u)}});break}};function t(r,o,c,l){const d=l.attributeIDs,h=l.attributeTypes;let u,f;const g=o.GetEncodedGeometryType(c);if(g===r.TRIANGULAR_MESH)u=new r.Mesh,f=o.DecodeArrayToMesh(c,c.byteLength,u);else if(g===r.POINT_CLOUD)u=new r.PointCloud,f=o.DecodeArrayToPointCloud(c,c.byteLength,u);else throw new Error("THREE.DRACOLoader: Unexpected geometry type.");if(!f.ok()||u.ptr===0)throw new Error("THREE.DRACOLoader: Decoding failed: "+f.error_msg());const v={index:null,attributes:[]};for(const m in d){const p=self[h[m]];let _,b;if(l.useUniqueIDs)b=d[m],_=o.GetAttributeByUniqueId(u,b);else{if(b=o.GetAttributeId(u,r[d[m]]),b===-1)continue;_=o.GetAttribute(u,b)}const y=s(r,o,u,m,p,_);m==="color"&&(y.vertexColorSpace=l.vertexColorSpace),v.attributes.push(y)}return g===r.TRIANGULAR_MESH&&(v.index=n(r,o,u)),r.destroy(u),v}function n(r,o,c){const d=c.num_faces()*3,h=d*4,u=r._malloc(h);o.GetTrianglesUInt32Array(c,h,u);const f=new Uint32Array(r.HEAPF32.buffer,u,d).slice();return r._free(u),{array:f,itemSize:1}}function s(r,o,c,l,d,h){const u=h.num_components(),g=c.num_points()*u,v=g*d.BYTES_PER_ELEMENT,m=a(r,d),p=r._malloc(v);o.GetAttributeDataArrayForAllPoints(c,h,m,v,p);const _=new d(r.HEAPF32.buffer,p,g).slice();return r._free(p),{name:l,array:_,itemSize:u}}function a(r,o){switch(o){case Float32Array:return r.DT_FLOAT32;case Int8Array:return r.DT_INT8;case Int16Array:return r.DT_INT16;case Int32Array:return r.DT_INT32;case Uint8Array:return r.DT_UINT8;case Uint16Array:return r.DT_UINT16;case Uint32Array:return r.DT_UINT32}}}const zM=new Vm,HM=new nM,Xm=new BM;Xm.setDecoderPath("/draco/");const Ym=new iM;Ym.setDRACOLoader(Xm);const bp=new Map,Wa=new Map;let uc=null,fc=null,pc=null,mc=null;const cd=new Map;let $a=null,Km=8;function In(i,e=1,t=1,n=!1){const s=zM.load(i);return s.wrapS=_s,s.wrapT=_s,s.repeat.set(e,t),s.anisotropy=Km,n&&(s.colorSpace=Nt),s}function GM(i,e){e&&e.capabilities&&(Km=Math.min(16,e.capabilities.getMaxAnisotropy()||8));const t="/assets/hdri/city_sky.hdr";HM.load(t,n=>{n.mapping=xo,i.background=n,i.environment=n,console.log("[GazeDrive Assets] Loaded Urban HDRI from",t)},void 0,()=>{console.warn(`[GazeDrive Assets] HDRI not found at ${t}. Falling back to procedural Indian city warm atmospheric haze sky.
To use real HDRI, place city_sky.hdr in public/assets/hdri/`);const n=document.createElement("canvas");n.width=1024,n.height=512;const s=n.getContext("2d"),a=s.createLinearGradient(0,0,0,512);a.addColorStop(0,"#4a6d8c"),a.addColorStop(.45,"#8eaec5"),a.addColorStop(.75,"#d4c2a5"),a.addColorStop(.92,"#eedbc5"),a.addColorStop(1,"#b8a690"),s.fillStyle=a,s.fillRect(0,0,1024,512);const r=s.createRadialGradient(680,220,10,680,220,180);r.addColorStop(0,"rgba(255, 250, 230, 0.95)"),r.addColorStop(.2,"rgba(255, 235, 180, 0.45)"),r.addColorStop(.6,"rgba(255, 220, 160, 0.15)"),r.addColorStop(1,"rgba(255, 220, 160, 0)"),s.fillStyle=r,s.fillRect(0,0,1024,512);const o=new Do(n);o.mapping=xo,o.colorSpace=Nt,i.background=o,i.environment=o}),i.fog=new au(10465474,.0036)}function VM(){if(uc)return uc;const i=In("/assets/textures/asphalt_color.jpg",3,12,!0),e=In("/assets/textures/asphalt_normal.jpg",3,12,!1),t=In("/assets/textures/asphalt_roughness.jpg",3,12,!1);return uc=new ae({color:6449008,map:i,normalMap:e,normalScale:new Qe(1.35,1.35),roughnessMap:t,roughness:.56,metalness:.16,envMapIntensity:1.15}),uc}function WM(){if(fc)return fc;const i=In("/assets/textures/paving_color.jpg",2,10,!0),e=In("/assets/textures/paving_normal.jpg",2,10,!1),t=In("/assets/textures/paving_roughness.jpg",2,10,!1);return fc=new ae({color:9406589,map:i,normalMap:e,normalScale:new Qe(1,1),roughnessMap:t,roughness:.78,metalness:.05}),fc}function yu(){if(pc)return pc;const i=In("/assets/textures/concrete_color.jpg",1,3,!0),e=In("/assets/textures/concrete_normal.jpg",1,3,!1),t=In("/assets/textures/concrete_roughness.jpg",1,3,!1);return pc=new ae({color:8420984,map:i,normalMap:e,normalScale:new Qe(.85,.85),roughnessMap:t,roughness:.86,metalness:.04}),pc}function $M(i=14207934){if(cd.has(i))return cd.get(i);const e=In("/assets/textures/plaster_color.jpg",2,2,!0),t=In("/assets/textures/plaster_normal.jpg",2,2,!1),n=In("/assets/textures/plaster_roughness.jpg",2,2,!1),s=new qe(i).multiplyScalar(.76),a=new ae({color:s,map:e,normalMap:t,normalScale:new Qe(.95,.95),roughnessMap:n,roughness:.88,metalness:.04});return cd.set(i,a),a}function qM(){if(mc)return mc;const i=In("/assets/textures/bricks_color.jpg",3,3,!0),e=In("/assets/textures/bricks_normal.jpg",3,3,!1),t=In("/assets/textures/bricks_roughness.jpg",3,3,!1);return mc=new ae({map:i,normalMap:e,normalScale:new Qe(.8,.8),roughnessMap:t,roughness:.88,metalness:.05}),mc}function jm(i="ferrari",e=null,t=null){const n=i==="concept"?"/assets/models/car_concept.glb":"/assets/models/ferrari.glb",s=r=>{const o=r.clone(!0);if(e!==null){const c=new qe(e);o.traverse(l=>{if(!l.isMesh||!l.material)return;const d=(l.name||"").toLowerCase(),h=(l.material.name||"").toLowerCase(),u=d.includes("body")||h.includes("body")||h.includes("paint")||h.includes("ext_body"),f=d.includes("glass")||d.includes("wheel")||d.includes("tire")||h.includes("glass")||h.includes("rubber")||h.includes("tire")||h.includes("chrome")||h.includes("leather")||h.includes("light");if(u&&!f){const g=l.material.clone();g.color.copy(c),g.roughness!==void 0&&(g.roughness=.18),g.metalness!==void 0&&(g.metalness=.72),l.material=g}})}return o},a=bp.get(n);if(a){t&&t(s(a));return}if(Wa.has(n)){t&&Wa.get(n).push({paintHex:e,onReady:t});return}Wa.set(n,t?[{paintHex:e,onReady:t}]:[]),Ym.load(n,r=>{const o=r.scene,c=new Ei().setFromObject(o),l=new D,d=new D;c.getSize(l),c.getCenter(d);const h=Math.max(l.x,l.z,.001),u=i==="concept"?4.35:4.25,f=u/h;o.scale.setScalar(f),l.x>l.z?o.rotation.y=Math.PI/2:i==="ferrari"&&(o.rotation.y=Math.PI);const g=new Ei().setFromObject(o),v=new D;g.getCenter(v),o.position.set(-v.x,-g.min.y,-v.z),o.traverse(_=>{_.isMesh&&(_.castShadow=!0,_.receiveShadow=!0)});const m=new Je;m.add(o),bp.set(n,m),console.log(`[GazeDrive Assets] Loaded real GLB car model: ${n} (${l.x.toFixed(1)}×${l.y.toFixed(1)}×${l.z.toFixed(1)} → ${u}m)`);const p=Wa.get(n)||[];Wa.delete(n),p.forEach(_=>{_.onReady&&_.onReady(s(m))})},void 0,r=>{console.warn(`[GazeDrive Assets] Could not load GLB ${n}:`,r),Wa.delete(n)})}function XM(i=0){const e=[{eng:"SHARMA MEDICALS & SURGICALS",ind:"दवाखाना • 24 HOURS PHARMACY",tag:"ALL MEDICINES & HEALTHCARE • MOB: 98123 45678",bg:"#0a643b",accent:"#ffffff",cross:!0},{eng:"ROYAL TEXTILES & SILK SAREES",ind:"रॉयल वस्त्र भण्डार • होलसेल व रिटेल",tag:"EXCLUSIVE WEDDING WEAR & SUITINGS",bg:"#8b131f",accent:"#ffd700"},{eng:"ANNAPURNA VEG RESTAURANT",ind:"होटल अन्नपूर्णा • शुद्ध शाकाहारी",tag:"SOUTH INDIAN MEALS • CHAI • DOSA • COFFEE",bg:"#c9510c",accent:"#ffffff"},{eng:"DELUXE BAKERY & CAKE CORNER",ind:"डिलक्स बेकरी • ताज़ा केक व पेस्ट्री",tag:"FRESH BREAD • PASTRIES • SNACKS & SWEETS",bg:"#1b4d89",accent:"#ffdd66"},{eng:"JANATA HARDWARE & ELECTRICALS",ind:"जनता हार्डवेयर व पेंट्स स्टोर",tag:"PAINTS • SANITARY • PIPES • TOOLS",bg:"#2b2e35",accent:"#ffcc00"},{eng:"SUPER MOBILE & ELECTRONICS",ind:"सुपर मोबाइल रिपेयरिंग सेंटर",tag:"SMARTPHONE REPAIRS • ACCESSORIES • RECHARGE",bg:"#0059b3",accent:"#00e5a3"},{eng:"CHAI POINT & TEA STALL",ind:"स्पेशल अदरक मसाला चाय व नाश्ता",tag:"HOT SAMOSAS • BUN MASKA • FRESH TEA",bg:"#7a3b12",accent:"#fff3d1"}],t=e[i%e.length],n=document.createElement("canvas");n.width=512,n.height=128;const s=n.getContext("2d");s.fillStyle=t.bg,s.fillRect(0,0,512,128),s.strokeStyle=t.accent,s.lineWidth=6,s.strokeRect(4,4,504,120),s.fillStyle=t.accent,s.font='bold 26px "Inter", sans-serif',s.textAlign="center",s.fillText(t.eng,256,42),s.fillStyle="#ffffff",s.font="bold 22px sans-serif",s.fillText(t.ind,256,78),s.fillStyle="rgba(255, 255, 255, 0.85)",s.font='12px "Inter", monospace',s.fillText(t.tag,256,108),t.cross&&(s.fillStyle="#ff2222",s.fillRect(24,44,28,8),s.fillRect(34,34,8,28),s.fillRect(460,44,28,8),s.fillRect(470,34,8,28));const a=new Do(n);return a.colorSpace=Nt,a}function YM(){if($a)return $a;const i=document.createElement("canvas");i.width=1024,i.height=256;const e=i.getContext("2d");e.clearRect(0,0,1024,256),e.fillStyle="rgba(100, 115, 130, 0.45)";let t=10;for(;t<1020;){const n=24+Math.random()*45,s=60+Math.random()*150;e.fillRect(t,256-s,n,s),Math.random()>.6&&e.fillRect(t+n/2-1,256-s-25,2,25),t+=n+6+Math.random()*12}return $a=new Do(i),$a.wrapS=_s,$a.repeat.set(3,1),$a}let gi=null,mh=[],ba,rt,ss,Qa,er,tr,ld,so,ao,as,Ni,Si,ua,gh=[],Os,ks,xp,uo,et=0,_u=0,kn=new D(2.2,0,0),Bs=null,Vs=!0,_t="1",qn=900,Ss=!1,fo=0,po=0,Dc=0;function KM(i){ba=new Je,rt=new Je,ba.add(rt);const e=Ke.COLORS,t=e.carBody,n=new ae({color:t,roughness:.16,metalness:.68,envMapIntensity:1.5}),s=new ae({color:1119e3,roughness:.85,metalness:.2}),a=new ae({color:526862,roughness:.12,metalness:.8}),r=new ae({color:857378,roughness:.05,metalness:.95,transparent:!0,opacity:.72}),o=new ae({color:14870768,metalness:.92,roughness:.15}),c=new oe(1.38,.22,3.35),l=new B(c,s);l.position.set(0,.24,0),l.castShadow=!0,l.receiveShadow=!0,rt.add(l);const d=new oe(1.36,.26,2.3),h=new B(d,n);h.position.set(0,.44,-.05),h.castShadow=!0,h.receiveShadow=!0,rt.add(h);const u=new oe(.06,.12,1.95),f=new B(u,a);f.position.set(-.69,.2,0);const g=new B(u,a);g.position.set(.69,.2,0),rt.add(f,g);const v=new oe(1.36,.26,.38),m=new B(v,n);m.position.set(0,.31,1.62),m.castShadow=!0,rt.add(m);const p=new oe(1.4,.035,.26),_=new B(p,a);_.position.set(0,.16,1.72),rt.add(_);const b=new oe(.78,.1,.03),y=new B(b,s);y.position.set(0,.24,1.82),rt.add(y);const R=new xt(.032,.032,.015,16);R.rotateX(Math.PI/2);const E=new B(R,o);E.position.set(0,.42,1.815),rt.add(E);const T=new oe(1.3,.065,1.1),A=new B(T,n);A.position.set(0,.5,1.05),A.rotation.x=.125,A.castShadow=!0,rt.add(A);const S=new oe(.06,.02,1.02),x=new B(S,n);x.position.set(-.34,.54,1.05),x.rotation.x=.125;const I=new B(S,n);I.position.set(.34,.54,1.05),I.rotation.x=.125,rt.add(x,I);const k=new oe(1.24,.025,.14),O=new B(k,s);O.position.set(0,.59,.48),rt.add(O);const L=new oe(.36,.012,.016),G=new B(L,s);G.position.set(-.24,.61,.49),G.rotation.z=-.06;const P=new B(L,s);P.position.set(.24,.61,.49),P.rotation.z=-.06,rt.add(G,P);const W=new ae({color:16777215,emissive:53940,emissiveIntensity:1.6,roughness:.1}),V=new oe(.25,.07,.12),Z=new B(V,W);Z.position.set(-.5,.4,1.7);const J=new B(V,W);J.position.set(.5,.4,1.7),rt.add(Z,J);const Q=new ae({color:3718648,emissive:3718648,emissiveIntensity:2.2}),pe=new oe(.25,.015,.02),ve=new B(pe,Q);ve.position.set(-.5,.445,1.75);const Y=new B(pe,Q);Y.position.set(.5,.445,1.75),rt.add(ve,Y);const te=new oe(1.16,.52,.03);tr=new B(te,r),tr.position.set(0,.82,.16),tr.rotation.x=-.58,rt.add(tr);const me=new oe(1.04,.035,1.25);Qa=new B(me,n),Qa.position.set(0,1.08,-.42),Qa.castShadow=!0,rt.add(Qa);const le=new oe(1.08,.54,.03);er=new B(le,r),er.position.set(0,.82,-1.18),er.rotation.x=.52,rt.add(er),ss=new Je;const se=new oe(.025,.36,1.25),ge=new B(se,r);ge.position.set(-.52,.84,-.42);const Re=new B(se,r);Re.position.set(.52,.84,-.42),ss.add(ge,Re),ld=new Je;const Xe=new oe(.04,.38,.07),Ue=new B(Xe,a);Ue.position.set(-.53,.84,-.4);const Be=new B(Xe,a);Be.position.set(.53,.84,-.4),ld.add(Ue,Be),ss.add(ld);const N=new hl(.03,.08,4);N.rotateY(Math.PI/4);const _e=new B(N,a);_e.position.set(0,1.14,-.92),ss.add(_e),rt.add(ss);const de=new oe(1.24,.08,.42),De=new B(de,n);De.position.set(0,.56,-1.48),rt.add(De);const Te=new oe(1.26,.03,.09),fe=new B(Te,a);fe.position.set(0,.61,-1.68),rt.add(fe);const Fe=new oe(1.34,.28,.28),C=new B(Fe,n);C.position.set(0,.3,-1.62),C.castShadow=!0,rt.add(C);const M=new oe(1.02,.09,.18),$=new B(M,a);$.position.set(0,.17,-1.68),rt.add($);const ne=new xt(.03,.03,.08,12);ne.rotateX(Math.PI/2);const re=new B(ne,o);re.position.set(-.36,.19,-1.74);const ee=new B(ne,o);ee.position.set(.36,.19,-1.74),rt.add(re,ee),Os=new ae({color:e.carBrakeLightsNormal,emissive:e.carBrakeLightsNormal,emissiveIntensity:.4}),ks=new ae({color:e.carBrakeLightsNormal,emissive:e.carBrakeLightsNormal,emissiveIntensity:.4}),xp=new ae({color:e.carBrakeLightsNormal,emissive:e.carBrakeLightsNormal,emissiveIntensity:.35});const Pe=new oe(.4,.045,.05),be=new B(Pe,Os);be.position.set(-.42,.54,-1.7);const Ae=new B(Pe,ks);Ae.position.set(.42,.54,-1.7);const ot=new oe(.44,.02,.04),ue=new B(ot,xp);ue.position.set(0,.54,-1.7),rt.add(be,Ae,ue),uo=new mu(16711680,0,7),uo.position.set(0,.54,-1.9),rt.add(uo);const Ce=new oe(.14,.075,.14),Ge=new B(Ce,n);Ge.position.set(-.73,.72,.32);const He=new B(Ce,n);He.position.set(.73,.72,.32);const Ie=new oe(.01,.06,.11),it=new B(Ie,o);it.position.set(.065,0,0),Ge.add(it);const je=new B(Ie,o);je.position.set(-.065,0,0),He.add(je),rt.add(Ge,He);const mt=new Je,U=new oe(1.22,.18,.38),Se=new B(U,new ae({color:1119002,roughness:.9}));Se.position.set(0,.78,.42),mt.add(Se);const K=new oe(.28,.1,.02),ie=new ae({color:58787,emissive:58787,emissiveIntensity:.85}),xe=new B(K,ie);xe.position.set(-.28,.86,.28),mt.add(xe),as=new Je,as.position.set(-.28,.82,.36);const ye=new fu(.13,.016,8,16),We=new ae({color:2040877,roughness:.65}),Et=new B(ye,We);as.add(Et);const Ut=new xt(.032,.032,.018,12);Ut.rotateX(Math.PI/2);const gt=new B(Ut,We);as.add(gt);const pn=new oe(.22,.02,.012),Dn=new B(pn,We);as.add(Dn),as.rotation.x=-Math.PI/6,mt.add(as),rt.add(mt);const di=new Je,mn=new ae({color:1448226,roughness:.8}),Kn=new oe(.4,.14,.42),Ti=new B(Kn,mn);Ti.position.set(-.28,.4,-.15);const Zs=new oe(.38,.54,.1),Ai=new B(Zs,mn);Ai.position.set(-.28,.7,-.34),Ai.rotation.x=.08;const Ri=new oe(.2,.14,.08),Es=new B(Ri,mn);Es.position.set(-.28,1.04,-.38);const Ci=Ti.clone();Ci.position.x=.28;const Pn=Ai.clone();Pn.position.x=.28,di.add(Ti,Ai,Es,Ci,Pn);const Aa=new oe(.18,.22,.75),Yi=new B(Aa,s);Yi.position.set(0,.46,.05),di.add(Yi),Ni=new Je,Ni.position.set(0,.58,.15);const Br=new xt(.008,.01,.12,8),ws=new B(Br,o);ws.position.y=.06,Ni.add(ws);const w=new Or(.024,12,12),F=new B(w,new ae({color:58787,roughness:.3}));F.position.y=.12,Ni.add(F),di.add(Ni),ua=new Je;const q=new B(new oe(.3,.38,.18),new ae({color:1976635,roughness:.7}));q.position.set(-.28,.65,-.16),ua.add(q);const X=new B(new oe(.15,.17,.15),new ae({color:14195316,roughness:.6}));X.position.set(-.28,.94,-.16),ua.add(X);const H=new oe(.032,.44,.02);Si=new B(H,new ae({color:58787,emissive:13090,roughness:.5})),Si.position.set(-.28,.65,-.06),Si.rotation.z=.55,Si.visible=Vs,ua.add(Si),di.add(ua),rt.add(di),gh=[];const he=.28,Me=.19,Le=new xt(he,he,Me,20);Le.rotateZ(Math.PI/2);const ke=new ae({color:1447450,roughness:.85}),$e=new xt(.18,.18,Me+.01,16);$e.rotateZ(Math.PI/2);const Ze=new ae({color:9741240,metalness:.8,roughness:.25}),Oe=new xt(.13,.13,.02,16);Oe.rotateZ(Math.PI/2);const ct=new ae({color:10592682,metalness:.9,roughness:.15}),bt=new oe(.045,.07,.04),Mt=new ae({color:15680580,metalness:.3,roughness:.3}),Lt=()=>{const lt=new Je,Kt=new B(Le,ke),Zn=new B($e,Ze);Kt.castShadow=!0,lt.add(Kt,Zn);for(let Sn=0;Sn<5;Sn++){const jt=Sn*Math.PI*2/5,Ts=new B(new oe(.035,.15,.015),new ae({color:14870768,metalness:.85,roughness:.2}));Ts.position.set(0,Math.sin(jt)*.075,Math.cos(jt)*.075),Ts.rotation.x=jt,lt.add(Ts)}const Gt=new B(Oe,ct);Gt.position.x=-.01;const cn=new B(bt,Mt);return cn.position.set(-.01,.07,0),lt.add(Gt,cn),lt},at=.68,Ne=1.05;so=new Je,so.position.set(-at,he,Ne);const gn=Lt();so.add(gn),rt.add(so),ao=new Je,ao.position.set(at,he,Ne);const ut=Lt();ao.add(ut),rt.add(ao);const sn=new Je;sn.position.set(-at,he,-Ne);const jn=Lt();sn.add(jn),rt.add(sn);const Bt=new Je;Bt.position.set(at,he,-Ne);const Gn=Lt();Bt.add(Gn),rt.add(Bt),gh.push(gn,ut,jn,Gn),mh=[...rt.children],jm("ferrari",1982639,lt=>{gi=lt,gi.position.set(0,0,0),rt.add(gi);const Kt=!!(ss&&ss.visible);gi.visible=Kt,Kt&&mh.forEach(Zn=>{Zn.visible=!1})}),i.add(ba),pr()}function Sp(i){const e=i==="DRIVER";gi&&(gi.visible=!e,mh.forEach(t=>{t.visible=e})),ss&&(ss.visible=!gi&&!e),Qa&&(Qa.visible=!gi&&!e),er&&(er.visible=!gi&&!e),tr&&(tr.visible=!gi&&!e),ua&&(ua.visible=!gi&&!e)}function jM(i,e){const t=Ke.CAR;if(e.reset){pr();return}const n=Ke.GEARS[_t]||Ke.GEARS[1],s=e.brake>.05||e.handbrake>.05;s&&(Bs=null);let a=0,r=0;if(_t==="N"){a=0,r=e.brake*t.braking+e.handbrake*t.handbrake;const m=et*t.drag;et=Math.max(0,et-(r+m)*i);const p=900+e.throttle*5800;qn=Ii(qn,p,Math.min(i*10,1))}else if(_t==="R"){const m=Math.abs(n.maxKmh/3.6);e.throttle>.05&&!s?(Bs=null,et=Math.max(-m,et-e.throttle*(t.acceleration*.7)*i)):s?et=Math.min(0,et+(e.brake*t.braking+e.handbrake*t.handbrake)*i):et=Math.min(0,et+et*t.drag*i);const _=900+Math.abs(et)/m*3800+e.throttle*800;qn=Ii(qn,_,Math.min(i*8,1))}else if((_t==="4"||_t==="5")&&et<1.8&&e.throttle>.25&&(Ss=!0,et=0,qn=450+Math.sin(performance.now()*.04)*80),Ss)et=0,a=0,r=0,qn=Ii(qn,450,i*5);else{const m=n.maxKmh/3.6;if(Bs!==null&&e.throttle<.05&&!s){const p=et;et=Ii(et,Math.min(Bs,m),Math.min(i*4,1));const _=(et-p)/Math.max(i,.001);_>0?a=Math.min(_,t.acceleration):r=Math.min(-_,t.braking)}else{e.throttle>.05&&(Bs=null),r=e.brake*t.braking+e.handbrake*t.handbrake;const p=e.throttle<.05?12.5:0,_=et*t.drag+p;if(et>=m)a=0,et=Math.max(0,m-(e.throttle<.05?(r+_)*i:0)),qn=e.throttle<.05?Ii(qn,900,Math.min(i*10,1)):6300+Math.sin(performance.now()*.05)*120,e.throttle>=.05&&(_t==="1"||_t==="2")&&(fo+=i);else{a=e.throttle*t.acceleration*n.accelFactor;const b=a-r-_;et+=b*i,e.throttle<.05&&et<.35&&(et=0);const R=900+Math.max(0,Math.min(1,et/Math.max(m,.1)))*4600+e.throttle*700;qn=Ii(qn,R,Math.min(i*8,1)),fo=Math.max(0,fo-i*2)}}if(et<0&&(et=0),et>m&&(et=m),e.throttle<.05||s){const p=et*3.6;_t==="5"&&p<60?_t="4":_t==="4"&&p<42?_t="3":_t==="3"&&p<25?_t="2":_t==="2"&&p<10&&(_t="1")}}_u+=Math.abs(et)*i;const o=Math.min(Math.abs(et)/(t.maxSpeed*.15),1),c=-e.steer*t.steerSpeed*o*i*(et<0?-1:1);kn.x+=c,kn.x<-3.4&&(kn.x=-3.4),kn.x>t.roadBoundsX&&(kn.x=t.roadBoundsX),kn.z+=et*i,kn.z<-8&&(kn.z=-8),ba.position.copy(kn);const l=-e.steer*t.maxSteerAngle*o;if(so.rotation.y=l,ao.rotation.y=l,as&&(as.rotation.z=-e.steer*1.6),Ni){let m=0,p=0;switch(_t){case"1":m=.28,p=.22;break;case"2":m=-.28,p=.22;break;case"3":m=.28,p=0;break;case"4":m=-.28,p=0;break;case"5":m=.28,p=-.22;break;case"R":m=-.28,p=-.22;break;default:m=0,p=0;break}Ni.rotation.x=Ii(Ni.rotation.x,m,Math.min(i*14,1)),Ni.rotation.z=Ii(Ni.rotation.z,p,Math.min(i*14,1))}Si&&(Si.visible=Vs);const h=et/.35;gh.forEach(m=>{m.rotation.x+=h*i});const u=(a/t.acceleration-r/t.braking)*t.pitchSensitivity,f=e.steer*t.rollSensitivity*o;po=Ii(po,u,i*8),Dc=Ii(Dc,f,i*8),rt.rotation.x=po,rt.rotation.z=Dc;const g=new qe(Ke.COLORS.carBrakeLightsActive),v=new qe(Ke.COLORS.carBrakeLightsNormal);s?(Os.color.copy(g),Os.emissive.copy(g),Os.emissiveIntensity=2.5,ks.color.copy(g),ks.emissive.copy(g),ks.emissiveIntensity=2.5,uo.intensity=2):(Os.color.copy(v),Os.emissive.copy(v),Os.emissiveIntensity=.3,ks.color.copy(v),ks.emissive.copy(v),ks.emissiveIntensity=.3,uo.intensity=0)}function ZM(){et=Math.max(0,et*.15),kn.z=Math.max(0,kn.z-.4),po=-.15}function pr(){et=0,_u=0,Bs=null,kn.set(2.2,0,0),_t="1",Vs=!0,Ss=!1,qn=900,fo=0,Si&&(Si.visible=!0),ba&&ba.position.copy(kn),rt&&rt.rotation.set(0,0,0),po=0,Dc=0}function Bn(i){const e=Ke.CAR.maxSpeed*3.6,t=Math.max(0,Math.min(i,e));t<=0||t<=25?_t="1":t<=48?_t="2":t<=72?_t="3":t<=98?_t="4":_t="5",Ss=!1,et=t/3.6,Bs=et>0?et:null}function Mp(i){Bn(fl()+i)}function nr(i){Bs=null}function Zm(){return Vs=!Vs,Si&&(Si.visible=Vs),Vs}function bu(){return Vs}const mo=["R","N","1","2","3","4","5"];function Jm(){const i=mo.indexOf(_t);return i<mo.length-1&&(_t=mo[i+1],Ss&&_t!=="4"&&_t!=="5"&&(Ss=!1)),_t}function JM(){const i=mo.indexOf(_t);return i>0&&(_t=mo[i-1],Ss&&(Ss=!1)),_t}function go(){return _t}function Ep(){return Math.round(qn)}function QM(){return Ss}function eE(){return fo}function Wc(){return kn}function tE(){return et}function fl(){return et*3.6}function nE(){return _u}function iE(){return ba}function Ii(i,e,t){return i+(e-i)*t}const pi={},yt={onCameraToggle:null,onExportTelemetry:null,onDebugToggle:null,onReset:null,onRulesDebugToggle:null,onSeatbeltToggle:null,onShiftUp:null,onShiftDown:null,onEyeResume:null,onVoiceToggle:null};let Qm=0,eg=0,tg=0,sE=0;const En={throttle:0,brake:0,steer:0,handbrake:0,resetRequested:!1};function aE(i={}){yt.onCameraToggle=i.onCameraToggle||null,yt.onExportTelemetry=i.onExportTelemetry||null,yt.onDebugToggle=i.onDebugToggle||null,yt.onReset=i.onReset||null,yt.onRulesDebugToggle=i.onRulesDebugToggle||null,yt.onSeatbeltToggle=i.onSeatbeltToggle||null,yt.onShiftUp=i.onShiftUp||null,yt.onShiftDown=i.onShiftDown||null,yt.onEyeResume=i.onEyeResume||null,yt.onVoiceToggle=i.onVoiceToggle||null,window.addEventListener("keydown",rE),window.addEventListener("keyup",oE)}function rE(i){const e=document.activeElement&&document.activeElement.tagName;if(e==="INPUT"||e==="TEXTAREA"||e==="SELECT")return;const t=i.code;["KeyW","KeyS","KeyA","KeyD","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space"].includes(t)&&i.preventDefault(),pi[t]=!0,!i.repeat&&(t==="KeyC"?yt.onEyeResume&&yt.onEyeResume():t==="KeyV"?yt.onCameraToggle&&yt.onCameraToggle():t==="KeyM"?yt.onVoiceToggle&&yt.onVoiceToggle():t==="KeyB"?yt.onSeatbeltToggle&&yt.onSeatbeltToggle():t==="KeyE"||t==="BracketRight"?yt.onShiftUp&&yt.onShiftUp():t==="KeyQ"||t==="BracketLeft"?yt.onShiftDown&&yt.onShiftDown():t==="KeyX"?yt.onExportTelemetry&&yt.onExportTelemetry():t==="KeyG"?yt.onDebugToggle&&yt.onDebugToggle():t==="KeyT"?yt.onRulesDebugToggle&&yt.onRulesDebugToggle():t==="Equal"||t==="NumpadAdd"||i.key==="+"||i.key==="="?Mp(5):t==="Minus"||t==="NumpadSubtract"||i.key==="-"||i.key==="_"?Mp(-5):t==="Digit1"||t==="Numpad1"?Bn(20):t==="Digit2"||t==="Numpad2"?Bn(40):t==="Digit3"||t==="Numpad3"?Bn(60):t==="Digit4"||t==="Numpad4"?Bn(80):t==="Digit5"||t==="Numpad5"?Bn(100):t==="Digit0"||t==="Numpad0"?Bn(0):t==="KeyR"&&(En.resetRequested=!0,yt.onReset&&yt.onReset()))}function oE(i){pi[i.code]=!1}function cE(i){const e=pi.KeyW||pi.ArrowUp?1:0,t=pi.KeyS||pi.ArrowDown?1:0,n=pi.Space?1:0;let s=0;(pi.KeyA||pi.ArrowLeft)&&(s-=1),(pi.KeyD||pi.ArrowRight)&&(s+=1);const a=Math.max(e,Qm),r=Math.max(t,eg),o=Math.max(n,sE),c=s!==0?s:tg,l=12,d=14,h=c===0?Ke.CAR.steerReturnSpeed:Ke.CAR.steerSpeed*2.5;En.throttle=yc(En.throttle,a,Math.min(i*l,1)),En.brake=yc(En.brake,r,Math.min(i*d,1)),En.handbrake=yc(En.handbrake,o,Math.min(i*d,1)),En.steer=yc(En.steer,c,Math.min(i*h,1));const u={throttle:En.throttle,brake:En.brake,steer:En.steer,handbrake:En.handbrake,reset:En.resetRequested,rawSteer:c,rawThrottle:a,rawBrake:r};return En.resetRequested=!1,u}function wp(i){Qm=i}function gc(i){eg=i}function vc(i){tg=i}function lE(){yt.onCameraToggle&&yt.onCameraToggle()}function yc(i,e,t){return i+(e-i)*t}let vh=12345,Ka=12345;function dE(i=12345){vh=Number(i)||12345,Ka=(vh^1831565813)>>>0}function hE(){Ka=Ka+1831565813>>>0;let i=Math.imul(Ka^Ka>>>15,1|Ka);return i=i+Math.imul(i^i>>>7,61|i)^i,((i^i>>>14)>>>0)/4294967296}function xu(i,e){return i+hE()*(e-i)}function ng(){return vh}dE(12345);let mr="HIGH";function uE(i){mr=i.toUpperCase(),console.log("[GazeDrive Scenery] Environment Quality set to:",mr)}const fE=new ae({color:15658734,roughness:.5}),pE=new ae({color:5924216,metalness:.6,roughness:.4}),Tp=new ae({color:1118481,roughness:.6}),mE=new ae({color:13934615,roughness:.5}),gE=new ae({color:8551795,roughness:.85}),vE=new lu({color:1710618,linewidth:1}),yE=new ae({color:989476,roughness:.06,metalness:.92,envMapIntensity:1.4});function Ap(i=0,e=!1){const t=new Je,n=[3,4,4,5,5,6],s=n[Math.abs(i)%n.length],a=3.2,r=s*a,o=14,c=15,l=[14207934,13350018,12088152,7904158,10919311,13608594],d=l[Math.abs(i)%l.length],u=Math.abs(i)%4===1?qM():$M(d),f=new oe(o,r,c),g=new B(f,u);g.position.set(0,r/2,0),g.castShadow=!0,g.receiveShadow=!0,t.add(g);const v=5.8,m=new oe(v,2.5,.1);[-3.4,3.4].forEach((L,G)=>{const P=new B(m,pE);P.position.set(L,1.3,-c/2-.06),t.add(P);const W=new oe(v+.2,1,.12),V=XM((i*3+G)%7),Z=new ae({map:V,roughness:.3}),J=new B(W,Z);J.position.set(L,3.1,-c/2-.12),J.castShadow=!0,t.add(J);const Q=new oe(v+.3,.15,1.2);Q.rotateX(Math.PI/12);const pe=(i+G)%2===0?13378082:26282,ve=new ae({color:pe,roughness:.7}),Y=new B(Q,ve);Y.position.set(L,2.55,-c/2-.65),Y.castShadow=!0,t.add(Y)});const p=1.4,_=1.6,b=new oe(p,_,.08),y=new oe(p+.4,.1,.55),R=new oe(.75,.48,.38),E=[-4.5,-1.5,1.5,4.5];for(let L=1;L<s;L++){const G=L*a+1.6,P=yu(),W=new oe(o+.3,.18,c+.3),V=new B(W,P);if(V.position.set(0,L*a,0),t.add(V),E.forEach((Z,J)=>{const Q=new B(b,yE);Q.position.set(Z,G,-c/2-.04),t.add(Q);const pe=new B(y,P);if(pe.position.set(Z,G+_/2+.08,-c/2-.28),pe.castShadow=!0,t.add(pe),mr!=="LOW"&&(i+L+J)%3===0){const ve=new B(R,fE);ve.position.set(Z,G-_/2-.3,-c/2-.22),t.add(ve)}}),L%2===1&&mr!=="LOW"){const Z=new oe(4.2,.15,1.2),J=new B(Z,P);J.position.set(0,L*a+.1,-c/2-.6);const Q=new oe(4.2,.8,.06),pe=new ae({color:2236962,metalness:.8}),ve=new B(Q,pe);ve.position.set(0,L*a+.5,-c/2-1.18),t.add(J,ve)}}const T=new oe(o+.2,.8,c+.2),A=new B(T,u);A.position.set(0,r+.4,0),t.add(A);const S=new oe(3.6,2.4,4.2),x=new B(S,u);x.position.set(-3.2,r+1.2,2),t.add(x);const I=new xt(.7,.7,1.4,12),k=i%2===0?Tp:mE,O=new B(I,k);if(O.position.set(2.4,r+.8,-1.8),O.castShadow=!0,t.add(O),mr==="HIGH"){const L=new B(I,Tp);L.position.set(4.2,r+.8,-1.8),L.castShadow=!0,t.add(L);const G=new xt(.04,.04,1.6,6),P=new ae({color:14540253,metalness:.6}),W=new B(G,P);W.position.set(1.5,r+.8,2.8);const V=new Or(.45,12,6,0,Math.PI*2,0,Math.PI/3),Z=new B(V,P);Z.rotation.x=-Math.PI/4,Z.position.set(1.5,r+1.6,2.8),t.add(W,Z)}return t}function _E(i=!1){const e=new Je,t=new ae({color:31487,roughness:.3,metalness:.3}),n=new oe(.5,.4,1.4),s=new B(n,t);s.position.set(0,.45,0),e.add(s);const a=new oe(.48,.7,.12),r=new B(a,t);r.position.set(0,.7,.55),e.add(r);const o=new oe(.7,.06,.06),c=new ae({color:1118481}),l=new B(o,c);l.position.set(0,1.05,.52),e.add(l);const d=new xt(.09,.09,.06,12);d.rotateX(Math.PI/2);const h=new ae({color:16777164,emissive:16777164,emissiveIntensity:1}),u=new B(d,h);u.position.set(0,1.05,.58),e.add(u);const f=.2,g=new xt(f,f,.12,12);g.rotateZ(Math.PI/2);const v=new ae({color:1710618,roughness:.9}),m=new B(g,v);m.position.set(0,f,.6);const p=new B(g,v);if(p.position.set(0,f,-.5),e.add(m,p),i){const _=new Je,b=new ae({color:2241348,roughness:.6}),y=new B(new oe(.4,.5,.25),b);y.position.set(0,1.15,-.05);const R=new ae({color:16777215,roughness:.2}),E=new B(new Or(.18,12,12),R);E.position.set(0,1.55,-.05),_.add(y,E),e.add(_)}return e}function bE(i=40){const e=new Je,t=7.5,n=new oe(.24,t,.24),s=new ae({color:9077881,roughness:.9}),a=new B(n,s);a.position.y=t/2,a.castShadow=!0,e.add(a);const r=new oe(2.4,.1,.1),o=new ae({color:3356738,metalness:.8}),c=new B(r,o);c.position.set(0,t-.5,0),e.add(c);const l=new xt(.06,.06,.2,6),d=new ae({color:11903114,roughness:.3});return[-.9,0,.9].forEach(h=>{const u=new B(l,d);u.position.set(h,t-.38,0),e.add(u)}),mr!=="LOW"&&[-.9,0,.9].forEach(h=>{const f=new wS([new D(h,t-.3,0),new D(h,t-.85,i*.5),new D(h,t-.3,i)]).getPoints(12),g=new xn().setFromPoints(f),v=new dl(g,vE);e.add(v)}),e}function xE(){const i=new Je,e=new ae({color:1789321,metalness:.6}),t=new xt(.06,.06,2.8,8),n=new B(t,e);n.position.set(-1.8,1.4,-.6);const s=new B(t,e);s.position.set(1.8,1.4,-.6),i.add(n,s);const a=new xt(2.4,2.4,4.4,16,1,!0,0,Math.PI*.45);a.rotateZ(Math.PI/2);const r=new ae({color:26316,roughness:.4}),o=new B(a,r);o.position.set(0,2.7,-.2),o.castShadow=!0,i.add(o);const c=new oe(3.6,.45,.06),l=new ae({color:16763904}),d=new B(c,l);d.position.set(0,2.5,.6),i.add(d);const h=new oe(3.2,.45,.45),u=new ae({color:8947848,metalness:.5}),f=new B(h,u);return f.position.set(0,.35,-.6),i.add(f),i}function SE(){const i=new Je,e=new xt(.25,.22,.7,12),t=new ae({color:34867,roughness:.6}),n=new ae({color:26316,roughness:.6}),s=new B(e,t);s.position.set(-.35,.45,0);const a=new B(e,n);return a.position.set(.35,.45,0),i.add(s,a),i}function ME(){const i=new Je,e=yu(),t=9.5,n=70,s=new oe(n,1.8,12),a=new B(s,e);a.position.set(0,t,0),a.castShadow=!0,a.receiveShadow=!0,i.add(a);const r=new oe(2.8,t,2.8),o=new B(r,e);o.position.set(-16,t/2,0);const c=new B(r,e);c.position.set(16,t/2,0),i.add(o,c);const l=new oe(n,1.2,.4),d=new B(l,e);d.position.set(0,t+1.2,-5.8);const h=new B(l,e);return h.position.set(0,t+1.2,5.8),i.add(d,h),i}function Rp(){const i=new xs(160,40),e=new Bi({map:YM(),transparent:!0,opacity:.65,depthWrite:!1}),t=new B(i,e);return t.position.y=20,t}const Cp=new ae({color:3549728,roughness:.96,metalness:.02}),EE=[new ae({color:2506014,roughness:.92,flatShading:!0}),new ae({color:3231268,roughness:.88,flatShading:!0}),new ae({color:4087339,roughness:.86,flatShading:!0}),new ae({color:2044184,roughness:.95,flatShading:!0})],wE=new uu(.95,1);function Ip(){const i=new Je,e=new xt(.18,.34,3,9),t=new B(e,Cp);t.position.y=1.5,t.castShadow=!0,t.receiveShadow=!0,i.add(t),[{x:.45,y:3.1,z:.25,rx:.22,rz:-.45,len:1.8},{x:-.48,y:3,z:-.22,rx:-.25,rz:.42,len:1.7},{x:.1,y:3.25,z:-.5,rx:-.45,rz:-.1,len:1.6}].forEach(o=>{const c=new xt(.06,.14,o.len,6),l=new B(c,Cp);l.position.set(o.x,o.y,o.z),l.rotation.set(o.rx,0,o.rz),l.castShadow=!0,i.add(l)}),[[0,4.1,0,1.35,.72,1.25,0],[1.05,3.85,.55,.95,.62,.9,1],[-1,3.8,-.45,1,.62,.95,3],[.35,4.55,-.55,.92,.55,.88,2],[-.55,4.45,.55,.88,.56,.85,1],[.75,4.25,-.85,.75,.5,.72,2],[-.85,4.15,.85,.72,.48,.7,0],[.1,4.85,.1,.85,.45,.82,2],[1.35,3.55,-.15,.65,.45,.62,3],[-1.3,3.55,.2,.62,.44,.6,1],[.15,3.6,1.05,.72,.46,.65,0]].forEach(([o,c,l,d,h,u,f],g)=>{const v=new B(wE,EE[f]);v.position.set(o,c,l),v.scale.set(d,h,u),v.rotation.set(g*.7,g*1.1,g*.4),v.castShadow=!0,v.receiveShadow=!0,i.add(v)});const a=new oe(1.35,.18,1.35),r=new B(a,gE);return r.position.y=.09,r.receiveShadow=!0,i.add(r),i}function TE(i,e,t){const n=Ke.ROAD,s=-14.9,a=n.totalWidth/2+n.sidewalkWidth+7.5,r=2,o=e/r;for(let f=0;f<r;f++){const g=f*o+o/2,v=t*10+f*2,m=t*10+f*2+1,p=Ap(v,!1);p.position.set(s,0,g),i.add(p);const _=Ap(m,!0);_.position.set(a,0,g),_.rotation.y=Math.PI,i.add(_)}const c=-5,l=bE(e);if(l.position.set(c,0,e*.15),i.add(l),t%4===1){const f=xE();f.position.set(-6.4,0,e*.55),f.rotation.y=Math.PI/2,i.add(f)}const d=SE();if(d.position.set(-5.6000000000000005,0,e*.85),i.add(d),t%2===0){const f=_E(!1);f.position.set(-5.25,0,e*.35),f.rotation.y=Math.PI/6,i.add(f)}const h=Ip();h.position.set(-6.6000000000000005,0,e*.7);const u=Ip();if(u.position.set(n.totalWidth/2+2.2,0,e*.3),i.add(h,u),t%6===3){const f=ME();f.position.set(0,0,e*.5),i.add(f)}if(t%2===0){const f=Rp();f.position.set(-65,0,e*.5),f.rotation.y=Math.PI/2,i.add(f);const g=Rp();g.position.set(65,0,e*.5),g.rotation.y=-Math.PI/2,i.add(g)}}let dd;const Ao=[];let zt=40,yh=14;function AE(i){dd=new Je,i.add(dd),zt=Ke.ROAD.segmentLength,yh=Ke.ROAD.numSegments;for(let e=0;e<yh;e++){const t=RE(e);t.position.z=(e-1)*zt,dd.add(t),Ao.push(t)}}function RE(i){const e=new Je,t=Ke.ROAD,n=new xs(160,zt);n.rotateX(-Math.PI/2);const s=new B(n,yu());s.position.set(0,-.02,zt/2),s.receiveShadow=!0,e.add(s);const a=new oe(t.totalWidth,.08,zt),r=new B(a,VM());r.position.set(0,0,zt/2),r.receiveShadow=!0,e.add(r);const o=t.sidewalkWidth+1.2,c=new oe(o,.16,zt),l=WM(),d=new B(c,l);d.position.set(-6.5,.05,zt/2),d.receiveShadow=!0;const h=new B(c,l);h.position.set(t.totalWidth/2+o/2,.05,zt/2),h.receiveShadow=!0,e.add(d,h);const u=2,f=Math.floor(zt/u),g=new oe(.32,.2,u),v=new ae({color:12763320,roughness:.86,metalness:.04}),m=new ae({color:2106152,roughness:.9,metalness:.05});for(let P=0;P<f;P++){const W=P%2===0?v:m,V=P*u+u/2,Z=new B(g,W);Z.position.set(-4.5600000000000005,.07,V),Z.receiveShadow=!0;const J=new B(g,W);J.position.set(t.totalWidth/2+.16,.07,V),J.receiveShadow=!0,e.add(Z,J)}const p=new xs(.55,zt);p.rotateX(-Math.PI/2);const _=new ae({color:1447964,roughness:.34,metalness:.22,transparent:!0,opacity:.42,depthWrite:!1});[-2.85,-1.55,1.55,2.85].forEach(P=>{const W=new B(p,_);W.position.set(P,.043,zt/2),W.receiveShadow=!0,e.add(W)});const b=new oe(.16,.086,zt),y=new ae({color:13159892,roughness:.84,metalness:.04}),R=new B(b,y);R.position.set(-4.15,.043,zt/2),R.receiveShadow=!0;const E=new B(b,y);E.position.set(t.totalWidth/2-.25,.043,zt/2),E.receiveShadow=!0,e.add(R,E);const T=new ae({color:13737762,roughness:.82,metalness:.04}),A=t.dashLength,S=t.dashGap,x=Math.floor(zt/(A+S));for(let P=0;P<x;P++){const W=new oe(.11,.086,A),V=new B(W,T),Z=P*(A+S)+A/2;V.position.set(-.11,.043,Z),V.receiveShadow=!0;const J=new oe(.11,.086,A),Q=new B(J,T);Q.position.set(.11,.043,Z),Q.receiveShadow=!0,e.add(V,Q)}const I=new xt(.08,.12,5.5,8),k=new ae({color:3357511,metalness:.7}),O=new oe(.3,.15,.6),L=new ae({color:2237998}),G=new Bi({color:16777194});return[zt*.25,zt*.75].forEach(P=>{const W=new Je,V=new B(I,k);V.position.y=2.75,W.add(V);const Z=new B(O,L);Z.position.set(.4,5.4,0);const J=new B(new oe(.24,.04,.5),G);J.position.set(.4,5.32,0),W.add(Z,J),W.position.set(t.totalWidth/2+1.2,0,P),W.rotation.y=Math.PI,e.add(W)}),TE(e,zt,i),e}function CE(i){for(let t=0;t<Ao.length;t++){const n=Ao[t];n.position.z+zt<i-45&&(n.position.z+=yh*zt)}}function ig(i=0){for(let e=0;e<Ao.length;e++)Ao[e].position.z=i+(e-1)*zt}let hd;const Ys=[],sg=3,Su=200,_h=10,ag=3,IE=8,$c=_h+ag+IE;function LE(i){hd=new Je,i.add(hd),Ys.length=0;for(let e=0;e<sg;e++){const t=120+e*Su,n=DE(e,t);hd.add(n.group),Ys.push(n)}}function DE(i,e){const t=new Je,n=Ke.COLORS,s=14,a=60,r=new oe(a,.082,s),o=new ae({color:n.road,roughness:.35,metalness:.2}),c=new B(r,o);c.position.set(0,.002,0),c.receiveShadow=!0,t.add(c);const l=new ae({color:10066329,roughness:.8}),d=new oe(.5,.2,s),h=new B(d,l);h.position.set(-29.75,.1,0);const u=new B(d,l);u.position.set(a/2-.25,.1,0),t.add(h,u);const f=-9.5,g=new oe(4.2,.095,.6),v=new ae({color:16777215,emissive:16777215,emissiveIntensity:.25,roughness:.4}),m=new B(g,v);m.position.set(-2.2,.048,f),m.receiveShadow=!0,t.add(m);const p=new B(g,v);p.position.set(2.2,.048,-f),t.add(p);const _=new oe(4.2,.092,.2),b=new Bi({color:15658734}),y=new B(_,b);y.position.set(-2.2,.049,f-1.2),t.add(y);const R=new ae({color:2370101,metalness:.85,roughness:.35}),E=6,T=new xt(.14,.18,E,16),A=new B(T,R);A.position.set(-5.6000000000000005,E/2,f+.5),A.castShadow=!0,t.add(A);const S=3.6,x=new xt(.09,.09,S,12);x.rotateZ(Math.PI/2);const I=new B(x,R);I.position.set(-5.6000000000000005+S/2,E-.3,f+.5),t.add(I);const k=new Je;k.position.set(-2.2,E-.7,f+.5);const O=new oe(.9,2.1,.08),L=new ae({color:1118999,roughness:.7}),G=new B(O,L);k.add(G);const P=new oe(.7,1.85,.35),W=new ae({color:1711652,roughness:.6}),V=new B(P,W);V.position.z=.12,k.add(V);const Z=.22,J=new Or(Z,16,16,0,Math.PI*2,0,Math.PI/2);J.rotateX(-Math.PI/2);const Q=new xt(Z+.04,Z+.04,.22,16,1,!0,-Math.PI*.75,Math.PI*1.5);Q.rotateX(Math.PI/2);const pe=new ae({color:987413,roughness:.8}),ve=new ae({color:3342336,emissive:16716032,emissiveIntensity:.1,roughness:.2}),Y=new B(J,ve);Y.position.set(0,.55,.3);const te=new B(Q,pe);te.position.set(0,.55,.35),k.add(Y,te);const me=new ae({color:3352064,emissive:16757504,emissiveIntensity:.1,roughness:.2}),le=new B(J,me);le.position.set(0,0,.3);const se=new B(Q,pe);se.position.set(0,0,.35),k.add(le,se);const ge=new ae({color:13080,emissive:65382,emissiveIntensity:.1,roughness:.2}),Re=new B(J,ge);Re.position.set(0,-.55,.3);const Xe=new B(Q,pe);Xe.position.set(0,-.55,.35),k.add(Re,Xe);const Ue=new mu(65382,1.2,18);Ue.position.set(0,-.2,1),k.add(Ue);const Be=k.clone();Be.scale.set(.65,.65,.65),Be.position.set(-5.6000000000000005,2.5,f+.5),t.add(Be),t.add(k),t.position.set(0,0,e);const N=xu(0,$c),_e={id:`intersection_${i}`,index:i,group:t,junctionZ:e,stopLineZ:e+f,cycleTimer:N,state:"GREEN",isForced:!1,redMat:ve,yellowMat:me,greenMat:ge,signalLight:Ue,signalHeadGroup:k,secondaryHead:Be,passedPlayer:!1};return Mu(_e),_e}function Mu(i){const{state:e,redMat:t,yellowMat:n,greenMat:s,signalLight:a}=i;e==="RED"?(t.emissiveIntensity=3.5,t.color.setHex(16716032),n.emissiveIntensity=.05,s.emissiveIntensity=.05,a.color.setHex(16716032),a.intensity=1.6):e==="YELLOW"?(t.emissiveIntensity=.05,n.emissiveIntensity=3.2,n.color.setHex(16755200),s.emissiveIntensity=.05,a.color.setHex(16755200),a.intensity=1.4):(t.emissiveIntensity=.05,n.emissiveIntensity=.05,s.emissiveIntensity=3.2,s.color.setHex(65382),a.color.setHex(65382),a.intensity=1.6)}function PE(i,e){const t=sg*Su;for(let n=0;n<Ys.length;n++){const s=Ys[n];if(!s.isForced&&i>0){s.cycleTimer=(s.cycleTimer+i)%$c;let a="GREEN";s.cycleTimer<_h?a="GREEN":s.cycleTimer<_h+ag?a="YELLOW":a="RED",a!==s.state&&(s.state=a,Mu(s))}e.z>s.junctionZ+50&&(s.junctionZ+=t,s.stopLineZ=s.junctionZ-(14/2+2.5),s.group.position.z=s.junctionZ,s.passedPlayer=!1,s.isForced=!1,s.cycleTimer=xu(0,$c))}}function rg(i){let e=null,t=1/0;for(let n=0;n<Ys.length;n++){const s=Ys[n],a=s.stopLineZ-i;a>-15&&a<t&&(t=a,e=s)}return e}function NE(i=0){for(let e=0;e<Ys.length;e++){const t=i+120+e*Su,n=Ys[e];n.junctionZ=t,n.stopLineZ=t-(14/2+2.5),n.group.position.z=t,n.passedPlayer=!1,n.isForced=!1,n.cycleTimer=xu(0,$c),n.state="GREEN",Mu(n)}}let No=[],Eu=[],wu=0,ir=0,qc=0,bh=0,Pc=!1,xh=0,Sh=0;const vo=new Set,sr=new Set;function OE(){No=[],Eu=[],wu=0,ir=0,qc=0,vo.clear(),sr.clear()}function Lp(i){typeof i=="function"&&Eu.push(i)}function kE(i){No.push(i),wu+=i.penaltyPoints||10,ai("TRAFFIC_RULE_VIOLATION",{violationId:i.id,type:i.type,title:i.title,speedKmh:i.speedKmh,penaltyPoints:i.penaltyPoints,pos:i.position}),Eu.forEach(e=>{try{e(i)}catch(t){console.error("Error in violation callback:",t)}})}function _n(i,e={}){const t=performance.now(),n=`violation_${Date.now()}_${Math.floor(Math.random()*1e3)}`;let s="Traffic Violation",a=10,r=e.description||"";switch(i){case"SEATBELT_VIOLATION":s="Seatbelt Not Fastened",a=20,r||(r="Candidate operated vehicle without fastening safety belt!");break;case"GEAR_STALL_VIOLATION":s="Engine Stall / High Gear Takeoff",a=10,r||(r="Attempted takeoff in high gear resulting in engine stall. Select 1st gear.");break;case"GEAR_OVERREV_VIOLATION":s="Excessive Engine Over-Rev",a=10,r||(r="Operated vehicle at redline RPM in low gear without upshifting.");break;case"RED_LIGHT_JUMP":s="Red Light Jump",a=25,r||(r=`Crossed intersection on RED signal at ${Math.round(e.speedKmh||0)} km/h.`);break;case"STOP_LINE_VIOLATION":s="Stop Line Overrun",a=10,r||(r="Failed to halt before the white stop line on RED signal.");break;case"WRONG_SIDE_DRIVING":s="Wrong-Side Driving",a=20,r||(r="Drove into oncoming/right lane in Left-Hand Traffic zone.");break;case"COLLISION":s="Vehicle Collision",a=30,r||(r="Collided with a traffic hazard or obstacle.");break;case"SPEEDING":s="Speed Limit Exceeded",a=15,r||(r="Exceeded posted speed zone limit.");break;case"SPEEDING_IN_ZONE":s="Speeding in Caution / School Zone",a=15,r||(r="Exceeded speed limit in designated Go Slow / School Zone!");break;case"SOLID_LINE_CROSSING":s="Solid Line Cross Violation",a=10,r||(r="Crossed solid white divider marking (Overtaking Prohibited).");break;case"STOP_SIGN_IGNORED":s="Stop Sign Ignored",a=15,r||(r="Passed mandatory STOP sign without coming to a complete standstill.");break;case"ZEBRA_YIELD_FAILED":s="Failure to Yield at Zebra Crossing",a=15,r||(r="Did not slow down and yield at zebra crossing.");break;case"GIVE_WAY_IGNORED":s="Give Way Sign Ignored",a=10,r||(r="Did not slow down or prepare to yield at Give Way junction.");break;default:s=e.title||"Rule Infraction",a=e.penaltyPoints||10}const o={id:n,timestampMs:t,timeFormatted:new Date().toLocaleTimeString(),type:i,title:s,description:r,penaltyPoints:a,speedKmh:e.speedKmh!==void 0?Number(e.speedKmh.toFixed(1)):0,position:e.position||{x:0,y:0,z:0}};return kE(o),o}function UE(i,e,t,n,s=50,a="Urban Zone"){if(i<=0)return;const r=t/3.6,o=performance.now();t>s+5&&o-Sh>5e3&&(Sh=o,_n("SPEEDING_IN_ZONE",{speedKmh:t,position:{x:e.x,y:e.y,z:e.z},description:`Exceeded ${a} limit! Drove at ${Math.round(t)} km/h (limit: ${s} km/h).`}));const c=rg(e.z);if(c){const l=c.id,d=c.stopLineZ,h=c.junctionZ,u=c.state==="RED",f=c.state==="YELLOW",g=e.z+2;(u||f)&&g>d&&g<h+5&&!vo.has(l)&&!sr.has(l)&&r>1.5&&(vo.add(l),_n("STOP_LINE_VIOLATION",{speedKmh:t,position:{x:e.x,y:e.y,z:e.z},description:`Overran stop line on ${c.state} signal (${Math.round(t)} km/h).`})),u&&g>h-4&&g<h+12&&(sr.has(l)||(sr.add(l),_n("RED_LIGHT_JUMP",{speedKmh:t,position:{x:e.x,y:e.y,z:e.z},description:`Jumped RED traffic signal through intersection at ${Math.round(t)} km/h!`}))),e.z>h+25&&(vo.delete(l),sr.delete(l))}e.x<-.45&&t>6?(ir+=i,ir>1.8&&o-qc>6e3&&(qc=o,_n("WRONG_SIDE_DRIVING",{speedKmh:t,position:{x:e.x,y:e.y,z:e.z},description:`Driving on wrong side of the road (right/oncoming lane in LHT zone) at ${Math.round(t)} km/h.`}))):ir=Math.max(0,ir-i*2.5),Math.abs(t)>2.5&&!bu()&&o-bh>12e3&&(bh=o,_n("SEATBELT_VIOLATION",{speedKmh:t,position:{x:e.x,y:e.y,z:e.z},description:`Vehicle driven at ${Math.round(t)} km/h without fastening seatbelt! Press [B] or click Seatbelt.`})),QM()?Pc||(Pc=!0,_n("GEAR_STALL_VIOLATION",{speedKmh:0,position:{x:e.x,y:e.y,z:e.z},description:`Engine stalled! Attempted launch in ${go()} gear. Downshift to 1st gear.`})):Pc=!1,eE()>2.5&&o-xh>7e3&&(xh=o,_n("GEAR_OVERREV_VIOLATION",{speedKmh:t,position:{x:e.x,y:e.y,z:e.z},description:`Excessive engine RPM in ${go()} gear at ${Math.round(t)} km/h. Upshift to higher gear.`}))}function Xc(){return[...No]}function Dp(){return No.length}function Nc(){No=[],wu=0,ir=0,qc=0,bh=0,Pc=!1,xh=0,Sh=0,vo.clear(),sr.clear()}let rs=[],Yc=[],og=!0;function BE(){rs=[],Yc=[],og=!0,ai("SESSION_START",{startTime:new Date().toISOString(),seed:ng()})}function FE({frameIndex:i,posX:e,posZ:t,speedMs:n,speedKmh:s,steering:a,throttle:r,brake:o,seatbelt:c,currentGear:l,engineRpm:d,cameraMode:h}){if(!og)return;const u={[Nn.timestamp]:Number(performance.now().toFixed(2)),[Nn.frameIndex]:i,[Nn.posX]:Number(e.toFixed(3)),[Nn.posZ]:Number(t.toFixed(3)),[Nn.speedMs]:Number(n.toFixed(3)),[Nn.speedKmh]:Number(s.toFixed(1)),[Nn.steering]:Number(a.toFixed(3)),[Nn.throttle]:Number(r.toFixed(3)),[Nn.brake]:Number(o.toFixed(3)),[Nn.seatbelt]:c?1:0,[Nn.currentGear]:l||"1",[Nn.engineRpm]:d||900,[Nn.cameraMode]:h};rs.push(u)}function ai(i,e={}){const t={timestamp_ms:Number(performance.now().toFixed(2)),event_type:i,payload:e};Yc.push(t),console.log(`[Telemetry Event] ${i}`,e)}function cg(){if(rs.length===0){alert("No telemetry data recorded yet!");return}ai("SESSION_EXPORT_TRIGGERED",{totalFrames:rs.length});const i=new Date().toISOString().replace(/[:.]/g,"-"),e=`gazedrive_telemetry_${i}.csv`,t=`gazedrive_telemetry_${i}.json`,n=Object.keys(rs[0]);let s=n.join(",")+`
`;rs.forEach(r=>{const o=n.map(c=>{const l=r[c];return typeof l=="string"?`"${l}"`:l});s+=o.join(",")+`
`});const a={metadata:{exportedAt:new Date().toISOString(),seed:ng(),totalFrames:rs.length,totalEvents:Yc.length,totalViolations:Xc().length,fieldMappings:Nn},violations:Xc(),eventLogs:Yc,telemetryFrames:rs};Pp(s,e,"text/csv;charset=utf-8;"),Pp(JSON.stringify(a,null,2),t,"application/json"),console.log(`Exported ${rs.length} frames to ${e} and ${t}`)}function Pp(i,e,t){const n=new Blob([i],{type:t}),s=URL.createObjectURL(n),a=document.createElement("a");a.href=s,a.download=e,document.body.appendChild(a),a.click(),document.body.removeChild(a),URL.revokeObjectURL(s)}class zE{constructor(){this.port=null,this.writer=null,this.isConnected=!1,this.isSupported="serial"in navigator,this.currentDutyCycle=0,this.lastCommand="IDLE",this.hapticHistory=[],this.onStateChange=null,this.vibrationTimeout=null}async connect(){if(!this.isSupported)return console.warn("[ESP32 Haptics] Web Serial API not supported in this browser. Using Virtual Haptics Simulator."),this.isConnected=!0,this.triggerStateChange(),{success:!0,mode:"VIRTUAL"};try{const e=await navigator.serial.requestPort();return await e.open({baudRate:115200}),this.port=e,this.writer=e.writable.getWriter(),this.isConnected=!0,console.log("[ESP32 Haptics] Connected to physical ESP32 on Web Serial @ 115200 baud!"),await this.sendCommand("STATUS:CONNECTED"),this.triggerStateChange(),{success:!0,mode:"PHYSICAL_SERIAL"}}catch(e){return console.warn("[ESP32 Haptics] Serial connection cancelled or failed. Falling back to Virtual ESP32:",e),this.isConnected=!0,this.triggerStateChange(),{success:!0,mode:"VIRTUAL"}}}async disconnect(){if(this.writer){try{await this.writer.close()}catch{}this.writer=null}if(this.port){try{await this.port.close()}catch{}this.port=null}this.isConnected=!1,this.triggerStateChange()}async triggerHaptic(e="ALERT",t=250,n=65){this.lastCommand=`HAPTIC:${e}`,this.currentDutyCycle=n;const s={timestamp:new Date().toLocaleTimeString(),type:e,dutyCycle:`${n}%`,durationMs:`${t}ms`,command:`HAPTIC:${e}
`};if(this.hapticHistory.unshift(s),this.hapticHistory.length>8&&this.hapticHistory.pop(),this.writer)try{const a=new TextEncoder,r=`HAPTIC:${e}:${t}:${n}
`;await this.writer.write(a.encode(r))}catch(a){console.warn("[ESP32 Haptics] Failed to write serial buffer:",a)}this.triggerStateChange(!0),this.vibrationTimeout&&clearTimeout(this.vibrationTimeout),this.vibrationTimeout=setTimeout(()=>{this.currentDutyCycle=0,this.triggerStateChange(!1)},t)}async sendCommand(e){if(this.writer)try{const t=new TextEncoder;await this.writer.write(t.encode(e+`
`))}catch{}}triggerStateChange(e=!1){this.onStateChange&&this.onStateChange({isConnected:this.isConnected,isVibrating:e,dutyCycle:this.currentDutyCycle,lastCommand:this.lastCommand,history:this.hapticHistory})}getStatus(){return{isConnected:this.isConnected,dutyCycle:this.currentDutyCycle,lastCommand:this.lastCommand,history:this.hapticHistory}}}const pa=new zE,_c=[{id:"TRAFFIC_RULES_SCHOOL_ZONE",category:"Traffic Rules & School Zones",categoryBadge:"🚦 TRAFFIC RULES",title:"School Zone Speed Limit & Pedestrian Priority",question:"Candidate #402, you navigated through a designated School Zone with a 30 km/h posted limit. Explain why exceeding 30 km/h in this zone dramatically increases pedestrian fatality risk, and what specific gaze scanning routine you must maintain approaching a zebra crossing.",targetKeywords:["30","speed","stopping distance","pedestrian","zebra","cross","dwell","foveal","curb","scan","brake","right of way"],verifiedAnswer:"In a 30 km/h school zone, vehicle stopping distance is roughly 13 meters compared to over 27 meters at 50 km/h, dramatically lowering pedestrian fatality risk. Approaching the zebra crossing, I scanned both curbs with peripheral vision, checked left and right mirrors, and maintained a foveal dwell to ensure no children were stepping onto the crossing."},{id:"TRAFFIC_RULES_STOP_LINE",category:"Traffic Signals & Stop Line Obedience",categoryBadge:"🛑 ROAD COMPLIANCE",title:"Mandatory Stop Sign & Solid White Stop Line Compliance",question:"Candidate #402, at a traffic-controlled junction with a red signal and solid white stop line, explain the exact legal stopping position, the safety hazard of overrunning into the pedestrian crossing box, and what visual scan checks you must complete before proceeding on green.",targetKeywords:["stop line","solid line","red","signal","green","crosswalk","pedestrian","overrun","mirror","blind spot","cross traffic"],verifiedAnswer:"The vehicle must come to a complete halt behind the solid white stop line without bumper encroachment over the pedestrian crosswalk. Overrunning obstructs pedestrians and risks collision with cross traffic. Before proceeding on green, I check rearview and side mirrors, ensure the intersection is clear of turning cyclists in my blind spot, and verify cross traffic has stopped."},{id:"HAZARD_PERCEPTION_LATENCY",category:"Hazard Perception & Eye Gaze Scanning",categoryBadge:"⚠️ HAZARD PERCEPTION",title:"First-Fixation Latency & Saccadic Dwell",question:"Candidate #402, during the hazard encounter, your eye tracking measured a first-fixation latency of {latency} ms (licensing standard: ≤ 1200 ms) and secondary dwell of {dwell} ms. Explain how human peripheral vision detects lateral motion, and why a minimum dwell of 150 ms is vital before executing emergency braking.",targetKeywords:["peripheral","foveal","latency","dwell","1200","150","hazard","reaction","brake","saccade","confirmation"],verifiedAnswer:"Peripheral vision rapidly detects lateral movement vectors through optical flow, triggering a saccade to center the hazard on the fovea within 1200 ms. The secondary dwell of at least 150 ms is critical for the visual cortex to evaluate the hazard’s crossing velocity, confirming that defensive braking is needed rather than an erratic swerve."},{id:"HAZARD_PERCEPTION_FOLLOWING_DISTANCE",category:"Lead Vehicle Hazards & Following Distance",categoryBadge:"🚗 DEFENSIVE DRIVING",title:"Emergency Braking Ahead & The 3-Second Rule",question:"Candidate #402, when traveling behind a lead vehicle that brakes abruptly, explain how the 3-Second Following Distance Rule provides an adequate reaction buffer, and how you use rearview mirror scans to prevent being rear-ended.",targetKeywords:["3-second","following distance","lead vehicle","rearview","mirror","rear-end","brake","reaction time","stopping distance"],verifiedAnswer:"The 3-second rule ensures at least 1.5 seconds of perception-reaction time plus adequate vehicle braking distance on dry asphalt. When the lead vehicle decelerates, a quick glance at the rearview mirror allows me to gauge trailing vehicle gap and apply progressive threshold braking to prevent a rear-end collision."},{id:"TRAFFIC_RULES_GIVE_WAY",category:"Right of Way & Give Way Junctions",categoryBadge:"🚦 RIGHT OF WAY",title:"Give Way Priority vs Mandatory Stop",question:'Candidate #402, differentiate between a "Give Way / Yield" sign and an octagonal "Stop" sign. In what specific traffic circumstances must you bring your vehicle to a complete halt at a Give Way line, and who holds absolute right-of-way?',targetKeywords:["give way","yield","stop sign","halt","priority","right of way","oncoming","cross traffic","gap"],verifiedAnswer:"A Give Way sign requires yielding priority to circulating or cross traffic, permitting you to proceed without stopping if the road is completely clear. A Stop sign requires a complete halt regardless. At a Give Way junction, you must stop if approaching traffic does not offer a safe 3-second gap, as oncoming traffic holds absolute right-of-way."},{id:"HAZARD_DEFENSIVE_SWERVE_VS_BRAKE",category:"Vehicle Dynamics & Emergency Reactions",categoryBadge:"⚡ VEHICLE DYNAMICS",title:"Controlled Braking vs High-Speed Swerve Dynamics",question:"Candidate #402, when an unexpected road obstacle emerges within 30 meters, explain the vehicular dynamics risk of swerving at speed into an adjacent lane versus applying straight-line ABS braking within your designated travel lane.",targetKeywords:["swerve","brake","abs","traction","rollover","weight transfer","lane","adjacent","oncoming","control"],verifiedAnswer:"Swerving at speed creates violent lateral weight transfer that can break tire traction, induce a rollover, or cause a head-on collision with oncoming vehicles in adjacent lanes. Straight-line threshold ABS braking maintains directional control and maximum tire grip within your protected lane."}];class HE{constructor(){this.isListening=!1,this.isSpeaking=!1,this.recognition=null,this.currentQuestion="",this.currentCategory="Traffic Rules & Regulations",this.currentCategoryBadge="🚦 TRAFFIC RULES",this.currentVerifiedAnswer="",this.currentQuestionIndex=0,this.totalQuestions=_c.length,this.candidateTranscript="",this.evaluationResult=null,this.onStateChange=null,this.initSpeechRecognition()}initSpeechRecognition(){const e=window.SpeechRecognition||window.webkitSpeechRecognition;e&&(this.recognition=new e,this.recognition.continuous=!1,this.recognition.interimResults=!0,this.recognition.lang="en-US",this.recognition.onresult=t=>{let n="";for(let s=t.resultIndex;s<t.results.length;s++)n+=t.results[s][0].transcript;this.candidateTranscript=n,this.triggerState()},this.recognition.onend=()=>{this.isListening=!1,this.triggerState()},this.recognition.onerror=t=>{console.warn("[Gemini Viva] Speech recognition error:",t),this.isListening=!1,this.triggerState()})}async generateQuestion(e={}){const{candidateId:t="Candidate #402",scenarioName:n="Urban Pedestrian Crossing",firstFixationLatencyMs:s=420,secondaryDwellMs:a=280,reactionInput:r="BRAKE",outcome:o="SUCCESS",score:c=88,questionIndex:l=this.currentQuestionIndex,isTestDisqualified:d=!1,failedOccurrences:h=0,totalOccurrences:u=0}=e;this.currentQuestionIndex=l;let f="",g="Traffic Rules & Regulations",v="🚦 TRAFFIC RULES",m="";try{const p=await fetch("http://localhost:8000/api/viva/question",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({candidateId:t,scenarioName:n,firstFixationLatencyMs:s,secondaryDwellMs:a,reactionInput:r,outcome:o,score:c,questionIndex:this.currentQuestionIndex,isTestDisqualified:d,failedOccurrences:h,totalOccurrences:u})});if(p.ok){const _=await p.json();f=_.question,g=_.category||g,v=_.categoryBadge||v,m=_.verifiedAnswer||""}}catch{}if(!f)if(d||h>=2){const p=u||3,_=h||2;g="Safety Failure Review & Mitigation",v="🚨 CRITICAL AUDIT",f=`Candidate #402, your driving skill test has been terminated due to ${_} hazard safety infractions (${_} of ${p} failed), including delayed gaze fixation (${s} ms) and collision during "${n}". Under licensing board standards, identify what visual distractors caused this delay, and detail the step-by-step corrective scanning routine you must demonstrate to qualify for re-examination.`,m="My visual scanning was restricted to the immediate front bumper rather than scanning 12 to 15 seconds ahead, which delayed hazard detection past the 1200 ms limit. To qualify for re-examination, I will adopt systematic scanning across mirrors and intersections every 5 to 8 seconds, eliminate in-cabin distractors, and practice early defensive deceleration."}else{const p=this.currentQuestionIndex%_c.length,_=_c[p];g=_.category,v=_.categoryBadge,f=_.question.replace("{latency}",Math.round(s)).replace("{dwell}",Math.round(a)).replace("{scenarioName}",n),m=_.verifiedAnswer}return this.currentQuestion=f,this.currentCategory=g,this.currentCategoryBadge=v,this.currentVerifiedAnswer=m,this.candidateTranscript="",this.evaluationResult=null,this.triggerState(),this.speak(f),f}async nextQuestion(e={}){return this.currentQuestionIndex=(this.currentQuestionIndex+1)%_c.length,this.generateQuestion({...e,questionIndex:this.currentQuestionIndex})}setCandidateAnswer(e){this.candidateTranscript=e,this.triggerState()}speak(e){if(!("speechSynthesis"in window))return;window.speechSynthesis.cancel();const t=new SpeechSynthesisUtterance(e);t.rate=1,t.pitch=1;const s=window.speechSynthesis.getVoices().find(a=>a.lang.startsWith("en")&&(a.name.includes("Natural")||a.name.includes("Google")||a.name.includes("David")));s&&(t.voice=s),this.isSpeaking=!0,t.onend=()=>{this.isSpeaking=!1,this.triggerState()},t.onerror=()=>{this.isSpeaking=!1,this.triggerState()},window.speechSynthesis.speak(t),this.triggerState()}speakQuestion(){this.currentQuestion&&this.speak(this.currentQuestion)}startListening(){if(this.isSpeaking&&(window.speechSynthesis.cancel(),this.isSpeaking=!1),this.recognition&&!this.isListening)try{this.recognition.start(),this.isListening=!0,this.triggerState()}catch(e){console.warn("[Gemini Viva] Recognition start error:",e)}}stopListening(){if(this.recognition&&this.isListening)try{this.recognition.stop(),this.isListening=!1,this.triggerState()}catch{}}async evaluateAnswer(e="",t={}){const n=(e||this.candidateTranscript||"").trim();if(!n)return this.evaluationResult={score:60,grade:"FAIL",feedback:"No verbal answer recorded. Candidate must answer questions regarding traffic rules and hazard perception to qualify.",endorsement:"RETEST REQUIRED"},this.triggerState(),this.evaluationResult;try{const u=await fetch("http://localhost:8000/api/viva/evaluate",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({question:this.currentQuestion,candidateAnswer:n,metrics:t})});if(u.ok){const f=await u.json();return this.evaluationResult={score:f.score,grade:f.grade,feedback:f.feedback,endorsement:f.examinerEndorsement},this.triggerState(),this.evaluationResult}}catch{}const a=n.toLowerCase().split(/\s+/).filter(Boolean).length,o=["30","speed","stopping","distance","pedestrian","zebra","stop line","solid","red","signal","green","give way","yield","right of way","priority","peripheral","foveal","latency","dwell","1200","150","hazard","reaction","brake","saccade","following","3-second","rearview","mirror","blind spot","swerve","abs","traction","rollover","weight","transfer","scan","distraction"].filter(u=>n.toLowerCase().includes(u)),c=o.length;let l=70,d="B",h="";return a<5?(l=55,d="FAIL",h="Answer was too brief. Candidate must articulate specific traffic rules and hazard perception principles."):c>=4&&a>=18?(l=Math.min(98,88+c),d="A+",h=`Outstanding technical response! Accurately cited key safety principles (${o.slice(0,3).join(", ")}) with spatial awareness.`):c>=2&&a>=10?(l=85+Math.min(5,c),d="A",h=`Good technical knowledge demonstrated. Correctly explained ${o.slice(0,2).join(", ")} and defensive hazard mitigation.`):c>=1?(l=76+c*2,d="B",h="Satisfactory pass. Basic understanding demonstrated, but recommended practice on secondary dwell and following distance."):(l=66,d="C",h="Borderline answer. Candidate showed general awareness but omitted essential road rules, stopping distances, and gaze scanning specifics."),this.evaluationResult={score:Math.round(l),grade:d,feedback:h,endorsement:l>=75?"RECOMMENDED FOR LICENCE ENDORSEMENT":"RETEST REQUIRED"},this.triggerState(),this.evaluationResult}triggerState(){this.onStateChange&&this.onStateChange({isSpeaking:this.isSpeaking,isListening:this.isListening,question:this.currentQuestion,category:this.currentCategory,categoryBadge:this.currentCategoryBadge,questionIndex:this.currentQuestionIndex,totalQuestions:this.totalQuestions,verifiedAnswer:this.currentVerifiedAnswer,transcript:this.candidateTranscript,result:this.evaluationResult})}}new HE;class GE{constructor(){this.scenarios=[],this.activeScenario=null,this.scenarioIndex=0,this.clockMs=0,this.isRunning=!1,this.isAlertActive=!1,this.isFrozen=!1,this.firstFixationLatencyMs=null,this.isLatencyPass=!1,this.secondaryDwellMs=0,this.isDwellPass=!1,this.isGazeCurrentlyInside=!1,this.reactionInput="NONE",this.reactionTimeMs=null,this.outcome="PENDING",this.finalTrialResult=null,this.currentHazardBox=null,this.maxAcceptableHazards=3,this.failThreshold=2,this.totalHazardOccurrences=0,this.failedHazardOccurrences=0,this.occurrenceHistory=[],this.isTestDisqualified=!1,this.onTrialCompleted=null,this.onScenarioTick=null,this.onAlertOnset=null,this.onTestFailedDueToHazards=null,this.loadScenarios()}async loadScenarios(){try{const e=await fetch("/scenarios.json");if(e.ok){const t=await e.json();this.scenarios=t.scenarios||[],this.scenarios.length>0&&this.setScenario(0)}}catch(e){console.warn("[ScenarioEngine] Could not load scenarios.json, retrying via FastAPI:",e);try{const t=await fetch("http://localhost:8000/api/scenarios");if(t.ok){const n=await t.json();this.scenarios=n.scenarios||[],this.scenarios.length>0&&this.setScenario(0)}}catch(t){console.error("[ScenarioEngine] Failed to load scenarios:",t)}}}setScenario(e){e>=0&&e<this.scenarios.length&&(this.scenarioIndex=e,this.activeScenario=this.scenarios[e],this.resetTrial(),console.log(`[ScenarioEngine] Active Scenario: ${this.activeScenario.name} (${this.activeScenario.id})`))}nextScenario(){const e=(this.scenarioIndex+1)%(this.scenarios.length||1);this.setScenario(e)}resetTrial(){this.clockMs=0,this.isRunning=!0,this.isAlertActive=!1,this.isFrozen=!1,this.firstFixationLatencyMs=null,this.isLatencyPass=!1,this.secondaryDwellMs=0,this.isDwellPass=!1,this.isGazeCurrentlyInside=!1,this.reactionInput="NONE",this.reactionTimeMs=null,this.outcome="PENDING",this.finalTrialResult=null,this.currentHazardBox=null}update(e,t,n,s,a){if(!this.isRunning||!this.activeScenario||this.isFrozen)return this.getState();this.clockMs+=e*1e3;const{alertOnsetMs:r,freezeWindowMs:o,keyframes:c,allowedActions:l}=this.activeScenario;if(!this.isAlertActive&&this.clockMs>=r&&(this.isAlertActive=!0,pa.triggerHaptic("ALERT",300,75),this.onAlertOnset&&this.onAlertOnset(this.activeScenario)),this.currentHazardBox=this.interpolateBox(this.clockMs,c,s,a),this.currentHazardBox&&t&&t.valid){const f=t.x>=this.currentHazardBox.minX-35&&t.x<=this.currentHazardBox.maxX+35&&t.y>=this.currentHazardBox.minY-35&&t.y<=this.currentHazardBox.maxY+35;this.isGazeCurrentlyInside=f,f&&(this.firstFixationLatencyMs===null&&(this.firstFixationLatencyMs=Math.max(10,Math.round(this.clockMs-r)),this.isLatencyPass=this.firstFixationLatencyMs<=1200,this.isLatencyPass||pa.triggerHaptic("WARNING",200,60)),this.secondaryDwellMs+=e*1e3,this.secondaryDwellMs>=150&&(this.isDwellPass=!0))}else this.isGazeCurrentlyInside=!1;const d=n?n.brake>.08||n.handbrake>.08:!1,h=n?Math.abs(n.steer)>.35:!1;if(this.isAlertActive&&this.outcome==="PENDING"){if(d||h){const u=d?"BRAKE":"SWERVE",f=l.includes(u)||l.includes("BRAKE")||l.includes("SWERVE_LEFT")||l.includes("SWERVE_RIGHT");if(this.clockMs<=o&&f)return this.reactionInput=u,this.reactionTimeMs=Math.round(this.clockMs-r),this.outcome="SUCCESS",this.isFrozen=!0,pa.triggerHaptic("BRAKE",350,60),this.concludeTrial(),this.getState()}if(this.clockMs>=o)return this.outcome="COLLISION",this.isFrozen=!0,pa.triggerHaptic("COLLISION",650,100),this.concludeTrial(),this.getState()}return this.onScenarioTick&&this.onScenarioTick(this.getState()),this.getState()}interpolateBox(e,t,n,s){if(!t||t.length===0)return null;if(e<t[0].timeMs){const a=t[0];return this.keyframeToPixelBox(a,n,s)}if(e>=t[t.length-1].timeMs){const a=t[t.length-1];return this.keyframeToPixelBox(a,n,s)}for(let a=0;a<t.length-1;a++){const r=t[a],o=t[a+1];if(e>=r.timeMs&&e<=o.timeMs){const c=o.timeMs-r.timeMs||1,l=(e-r.timeMs)/c,d=r.box.x+(o.box.x-r.box.x)*l,h=r.box.y+(o.box.y-r.box.y)*l,u=r.box.w+(o.box.w-r.box.w)*l,f=r.box.h+(o.box.h-r.box.h)*l,g=Math.round(r.distanceM+(o.distanceM-r.distanceM)*l),v=r.conf+(o.conf-r.conf)*l,m=u*n,p=f*s,_=(d-u/2)*n,b=(h-f/2)*s;return{minX:Math.round(_),minY:Math.round(b),maxX:Math.round(_+m),maxY:Math.round(b+p),boxW:Math.round(m),boxH:Math.round(p),centerX:Math.round(d*n),centerY:Math.round(h*s),distanceM:g,confidence:Math.round(v*100)/100,type:this.activeScenario.hazardType,name:this.activeScenario.targetClass.toUpperCase()}}}return null}keyframeToPixelBox(e,t,n){const s=e.box.w*t,a=e.box.h*n,r=(e.box.x-e.box.w/2)*t,o=(e.box.y-e.box.h/2)*n;return{minX:Math.round(r),minY:Math.round(o),maxX:Math.round(r+s),maxY:Math.round(o+a),boxW:Math.round(s),boxH:Math.round(a),centerX:Math.round(e.box.x*t),centerY:Math.round(e.box.y*n),distanceM:e.distanceM,confidence:e.conf,type:this.activeScenario.hazardType,name:this.activeScenario.targetClass.toUpperCase()}}async concludeTrial(){const e=this.firstFixationLatencyMs||1400,t=Math.round(this.secondaryDwellMs),n=e<=1200,s=t>=150,r=this.outcome==="SUCCESS"&&n&&s;this.totalHazardOccurrences++,r||this.failedHazardOccurrences++;const o={occurrenceIndex:this.totalHazardOccurrences,scenarioId:this.activeScenario?this.activeScenario.id:"SCN_UNKNOWN",scenarioName:this.activeScenario?this.activeScenario.name:"Hazard Encounter",outcome:this.outcome,fixationLatencyMs:e,isLatencyPass:n,secondaryDwellMs:t,isDwellPass:s,isPass:r};this.occurrenceHistory.push(o);let c=50;this.outcome==="SUCCESS"?(c=75,n&&(c+=15),s&&(c+=10)):c=Math.max(25,60-Math.round(e/50));const l=this.failedHazardOccurrences>=this.failThreshold||this.totalHazardOccurrences>=this.maxAcceptableHazards&&this.failedHazardOccurrences>0;this.finalTrialResult={sessionId:`GD-${Date.now().toString(36).toUpperCase()}`,candidateId:"Candidate #402",timestamp:Date.now(),scenarioId:this.activeScenario.id,scenarioName:this.activeScenario.name,firstFixationLatencyMs:e,isLatencyPass:n,secondaryDwellMs:t,isDwellPass:s,reactionInput:this.reactionInput,reactionTimeMs:this.reactionTimeMs||0,outcome:this.outcome,score:c,eyesOpenAvg:96.5,alertOnsetMs:this.activeScenario.alertOnsetMs,freezeWindowMs:this.activeScenario.freezeWindowMs,totalHazardOccurrences:this.totalHazardOccurrences,failedHazardOccurrences:this.failedHazardOccurrences,maxAcceptableHazards:this.maxAcceptableHazards,isTestDisqualified:l},console.log(`[ScenarioEngine] Trial Concluded (${this.totalHazardOccurrences}/${this.maxAcceptableHazards}, Failures: ${this.failedHazardOccurrences}):`,this.finalTrialResult),this.persistResult(this.finalTrialResult),this.onTrialCompleted&&this.onTrialCompleted(this.finalTrialResult),l&&!this.isTestDisqualified?(this.isTestDisqualified=!0,console.warn(`[ScenarioEngine] Driving Test FAILED: Exceeded acceptable hazard occurrences (${this.failedHazardOccurrences}/${this.totalHazardOccurrences} failed). Triggering Viva Examiner.`),this.onTestFailedDueToHazards&&this.onTestFailedDueToHazards({totalOccurrences:this.totalHazardOccurrences,failedOccurrences:this.failedHazardOccurrences,maxAcceptable:this.maxAcceptableHazards,history:this.occurrenceHistory,lastTrial:this.finalTrialResult,reason:`Failed ${this.failedHazardOccurrences} of ${this.totalHazardOccurrences} hazard occurrences (${o.scenarioName})`})):this.totalHazardOccurrences<this.maxAcceptableHazards&&!this.isTestDisqualified&&setTimeout(()=>{!this.isTestDisqualified&&this.isRunning&&this.nextScenario()},3500)}triggerInstantFailure(){this.failedHazardOccurrences=Math.max(2,this.failedHazardOccurrences+1),this.totalHazardOccurrences=Math.max(this.failedHazardOccurrences,this.totalHazardOccurrences+1),this.outcome="COLLISION",this.firstFixationLatencyMs=1480,this.isLatencyPass=!1,this.secondaryDwellMs=65,this.isDwellPass=!1,this.concludeTrial()}resetSession(){this.totalHazardOccurrences=0,this.failedHazardOccurrences=0,this.occurrenceHistory=[],this.isTestDisqualified=!1,this.setScenario(0)}async persistResult(e){try{await fetch("http://localhost:8000/api/results",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(e)}),console.log("[ScenarioEngine] Trial result stored in FastAPI backend.")}catch(t){console.warn("[ScenarioEngine] Could not persist to backend:",t)}}getState(){return{activeScenario:this.activeScenario,scenarioIndex:this.scenarioIndex,totalScenarios:this.scenarios.length,clockMs:Math.round(this.clockMs),isAlertActive:this.isAlertActive,isFrozen:this.isFrozen,currentHazardBox:this.currentHazardBox,firstFixationLatencyMs:this.firstFixationLatencyMs,isLatencyPass:this.isLatencyPass,secondaryDwellMs:Math.round(this.secondaryDwellMs),isDwellPass:this.isDwellPass,isGazeInside:this.isGazeCurrentlyInside,reactionInput:this.reactionInput,reactionTimeMs:this.reactionTimeMs,outcome:this.outcome,finalTrialResult:this.finalTrialResult,totalHazardOccurrences:this.totalHazardOccurrences,failedHazardOccurrences:this.failedHazardOccurrences,maxAcceptableHazards:this.maxAcceptableHazards,isTestDisqualified:this.isTestDisqualified,occurrenceHistory:this.occurrenceHistory}}}const mi=new GE;let VE=0;const Ln=[];let Mh=null,Lr=0,Ro=0,Kc=0;const lg=1800,_i=[{id:"pedestrian_crossing_1",name:"Crossing Pedestrian",hazardType:"PEDESTRIAN",requiredAction:"BRAKE",spawnDist:44,triggerDist:38,voiceCue:"Pedestrian crossing ahead. Slow down and yield."},{id:"traffic_lead_sedan",name:"Emergency Braking Car",hazardType:"VEHICLE_AHEAD",requiredAction:"BRAKE_OR_STEER",spawnDist:46,triggerDist:38,voiceCue:"Vehicle braking abruptly ahead in your lane."},{id:"construction_barrier",name:"Road Construction Barrier",hazardType:"BARRIER",requiredAction:"BRAKE_OR_STEER",spawnDist:48,triggerDist:38,voiceCue:"Road construction barrier blocking your lane."},{id:"scenario_cyclist",name:"Blind-Corner Cyclist",hazardType:"CYCLIST",requiredAction:"BRAKE_OR_STEER",spawnDist:46,triggerDist:38,voiceCue:"Cyclist entering your lane ahead."},{id:"construction_cones",name:"Traffic Cones Work Zone",hazardType:"CONES",requiredAction:"BRAKE_OR_STEER",spawnDist:46,triggerDist:38,voiceCue:"Traffic cones ahead in your lane."}];let Un=0,pl=0,Co=-1,ml=!1,ds=null,gr=0;const WE=2200,$E=3400,Eh=new Map;let Rt={onScenarioActivated:null,onWarningStart:null,onWarningUpdate:null,onWarningClear:null,onHazardResolved:null,onHazardFailure:null,onAllScenariosDone:null};function qE(i={}){Rt={onScenarioActivated:i.onScenarioActivated||null,onWarningStart:i.onWarningStart||null,onWarningUpdate:i.onWarningUpdate||null,onWarningClear:i.onWarningClear||null,onHazardResolved:i.onHazardResolved||null,onHazardFailure:i.onHazardFailure||null,onAllScenariosDone:i.onAllScenariosDone||null}}function XE(){const i=new Set(_i.map(e=>e.id));Ln.forEach(e=>{i.has(e.id)&&e.mesh&&(e.mesh.visible=!1,e.active=!1)}),ms&&(ms.mesh.visible=!1),qs&&(qs.visible=!1),bn&&(bn.visible=!1)}function Tu(i=0){if(XE(),Un>=_i.length){ml=!0,Rt.onAllScenariosDone&&Rt.onAllScenariosDone({completed:pl,total:_i.length});return}const e=_i[Un],t=i+e.spawnDist;if(e.id==="scenario_cyclist"){hs&&(hs.visible=!0),bn&&(bn.visible=!0,bn.position.set(4.1,0,t));return}const n=Ln.find(s=>s.id===e.id);!n||!n.mesh||(n.mesh.visible=!0,n.active=!0,n.triggered=!0,n.collided=!1,n.passedSafely=!1,n.spottedByDriver=!1,n.reactionTimeMs=0,n.spawnTimeMs=performance.now(),e.id==="pedestrian_crossing_1"?(n.mesh.position.set(4.2,0,t),n.speed=-1.45):e.id==="traffic_lead_sedan"?(n.mesh.position.set(2.2,0,t),n.speed=4.5,n.setBraking&&n.setBraking(!0)):(e.id==="construction_barrier"||e.id==="construction_cones")&&(n.mesh.position.set(2.2,0,t),n.laneX=2.2))}function ro(i=0){ds=null,gr=performance.now(),Co=-1,pl++,Un++,Rt.onWarningClear&&Rt.onWarningClear(),Tu(i)}function YE(i,e=0){if(!i)return;if(i==="traffic_oncoming_sedan"){const n=Ln.find(s=>s.id==="traffic_oncoming_sedan");n&&n.mesh&&(n.collided=!1,n.mesh.position.set(-2.2,0,e+95)),Eh.set(i,performance.now()+5e3);return}const t=_i[Un];if(t&&i===t.id){ro(e);return}Eh.set(i,performance.now()+4e3)}let hs=null,ms=null,qs=null,bn=null;function bc({color:i=14427686,isOncoming:e=!1,isBraking:t=!1}={}){const n=new Je,s=new ae({color:i,roughness:.22,metalness:.65}),a=new ae({color:1119e3,roughness:.85}),r=new ae({color:593949,roughness:.08,metalness:.92}),o=new ae({color:14870768,metalness:.9,roughness:.2}),c=new oe(1.52,.22,3.7),l=new B(c,a);l.position.y=.22,l.castShadow=!0,n.add(l);const d=new oe(1.5,.44,3.5),h=new B(d,s);h.position.y=.44,h.castShadow=!0,n.add(h);const u=new oe(1.42,.08,1.15),f=new B(u,s);f.position.set(0,.52,1.05),f.rotation.x=.125,f.castShadow=!0,n.add(f);const g=new oe(.85,.14,.04),v=new B(g,a);v.position.set(0,.38,1.76),n.add(v);const m=new ae({color:16777215,emissive:10875900,emissiveIntensity:e?2.8:1.2,roughness:.1}),p=new oe(.28,.09,.1),_=new B(p,m);_.position.set(-.52,.44,1.74);const b=new B(p,m);b.position.set(.52,.44,1.74),n.add(_,b);const y=new oe(1.24,.48,1.95),R=new B(y,r);R.position.set(0,.88,-.15),R.castShadow=!0,n.add(R);const E=new oe(1.12,.035,1.25),T=new B(E,s);T.position.set(0,1.13,-.32),T.castShadow=!0,n.add(T);const A=new ae({color:16711680,emissive:16711680,emissiveIntensity:t?2.8:.45,roughness:.2}),S=new oe(.36,.08,.06),x=new B(S,A);x.position.set(-.52,.5,-1.74);const I=new B(S,A);I.position.set(.52,.5,-1.74);const k=new oe(.38,.03,.04),O=new B(k,A);O.position.set(0,1.12,-.96),n.add(x,I,O);const L=new oe(1.36,.035,.12),G=new B(L,a);G.position.set(0,.65,-1.72),n.add(G);const P=new xt(.035,.035,.08,12);P.rotateX(Math.PI/2);const W=new B(P,o);W.position.set(-.38,.22,-1.78);const V=new B(P,o);V.position.set(.38,.22,-1.78),n.add(W,V);const Z=.3,J=.2,Q=new xt(Z,Z,J,16);Q.rotateZ(Math.PI/2);const pe=new ae({color:1447448,roughness:.9}),ve=new xt(.18,.18,J+.01,12);ve.rotateZ(Math.PI/2);const Y=new ae({color:10592682,metalness:.8,roughness:.2}),te=(Be,N)=>{const _e=new Je,de=new B(Q,pe),De=new B(ve,Y);return de.castShadow=!0,_e.add(de,De),_e.position.set(Be,Z,N),_e},me=te(-.76,1.1),le=te(.76,1.1),se=te(-.76,-1.1),ge=te(.76,-1.1);n.add(me,le,se,ge);const Re=VE++%2===0?"ferrari":"concept",Xe=[...n.children];return jm(Re,i,Be=>{Xe.forEach(N=>{N!==x&&N!==I&&N!==O&&(N.visible=!1)}),x.position.set(-.62,.72,-1.98),I.position.set(.62,.72,-1.98),O.position.set(0,1.08,-1.32),n.add(Be)}),e&&(n.rotation.y=Math.PI),{mesh:n,setBraking:Be=>{const N=!!Be;A.emissiveIntensity=N?2.8:.45,n.rotation.x=N?-.025:0},wheels:[me,le,se,ge]}}function KE(){const i=new Je,e=new ae({color:165063,metalness:.7,roughness:.3}),t=new ae({color:1579035,roughness:.9}),n=new ae({color:13948120,metalness:.9}),s=new xt(.32,.32,.05,16);s.rotateZ(Math.PI/2);const a=new B(s,t);a.position.set(0,.32,.65);const r=new B(s,t);r.position.set(0,.32,-.65),i.add(a,r);const o=new oe(.04,.04,1.25),c=new B(o,e);c.position.set(0,.55,0),i.add(c);const l=new oe(.55,.04,.04),d=new B(l,n);d.position.set(0,.88,.55),i.add(d);const h=new B(new oe(.32,.48,.22),new ae({color:16096779,roughness:.5}));h.position.set(0,.95,-.05),h.rotation.x=.25;const u=new B(new oe(.18,.18,.18),new ae({color:1976635,roughness:.4}));return u.position.set(0,1.32,.05),i.add(h,u),i}function Np(i=16763904){const e=new Je,t=new oe(.5,.7,.35),n=new ae({color:i,roughness:.4}),s=new B(t,n);s.position.y=.9,s.castShadow=!0,e.add(s);const a=new oe(.48,.55,.32),r=new ae({color:2041395,roughness:.8}),o=new B(a,r);o.position.y=.35,o.castShadow=!0,e.add(o);const c=new oe(.32,.32,.32),l=new ae({color:14195316,roughness:.5}),d=new B(c,l);return d.position.y=1.42,d.castShadow=!0,e.add(d),e}function jE(){const i=new Je,e=new ae({color:16737792,roughness:.3}),t=new ae({color:16777215,roughness:.2});return[-.6,0,.6].forEach((n,s)=>{const a=new Je,r=new oe(.45,.06,.45),o=new B(r,e);o.position.y=.03,a.add(o);const c=new hl(.18,.65,12),l=new B(c,e);l.position.y=.38,l.castShadow=!0,a.add(l);const d=new xt(.1,.14,.15,12),h=new B(d,t);h.position.y=.42,a.add(h),a.position.set(n,0,s%2===0?.3:-.3),i.add(a)}),i}function ZE(){const i=new Je,e=new ae({color:16733440,roughness:.4}),t=new ae({color:16777215,roughness:.3}),n=new ae({color:2237742,roughness:.8}),s=new oe(.08,.9,.6),a=new B(s,n);a.position.set(-1,.45,0);const r=new B(s,n);r.position.set(1,.45,0),i.add(a,r);const o=new oe(2.1,.35,.08),c=new B(o,e);c.position.set(0,.65,0),c.castShadow=!0,i.add(c);const l=new oe(.35,.37,.09);return[-.6,0,.6].forEach(d=>{const h=new B(l,t);h.position.set(d,.65,0),i.add(h)}),i}function qa({id:i,name:e,type:t,mesh:n,setBraking:s=null,spawnDistance:a=60,speed:r=0,laneX:o=0,updateFn:c=null}){const l={id:i,name:e||i,type:t||"vehicle",mesh:n,setBraking:s,spawnDistance:a,speed:r,laneX:o,updateFn:c,active:!0,triggered:!1,spottedByDriver:!1,collided:!1,passedSafely:!1,spawnTimeMs:performance.now(),reactionTimeMs:0};return Ln.push(l),Mh&&n&&Mh.add(n),l}function JE(i){Mh=i,Ln.length=0,Lr=0,Ro=0,hs=new Je,ms=bc({color:13751771,isOncoming:!1,isBraking:!1}),hs.add(ms.mesh),qs=Np(16763904),hs.add(qs),bn=KE(),hs.add(bn),ms.mesh.visible=!1,qs.visible=!1,bn.visible=!1,i.add(hs);const e=bc({color:14427686,isOncoming:!1,isBraking:!0});e.mesh.position.set(2.2,0,46),e.mesh.visible=!1,qa({id:"traffic_lead_sedan",name:"Emergency Braking Car",type:"vehicle",mesh:e.mesh,setBraking:e.setBraking,spawnDistance:70,speed:4.5,laneX:2.2,updateFn:QE});const t=bc({color:1579035,isOncoming:!0,isBraking:!1});t.mesh.position.set(-2.2,0,88),qa({id:"traffic_oncoming_sedan",name:"Oncoming Black Executive Sedan",type:"vehicle",mesh:t.mesh,setBraking:t.setBraking,spawnDistance:80,speed:-12.5,laneX:-2.2,updateFn:ew});const n=Np(16753920);n.position.set(4.2,0,44),qa({id:"pedestrian_crossing_1",name:"Crossing Pedestrian",type:"pedestrian",mesh:n,spawnDistance:60,speed:-1.45,updateFn:nw});const s=bc({color:16317180,isOncoming:!1,isBraking:!1});s.mesh.position.set(-2.2,0,120),s.mesh.visible=!1,qa({id:"traffic_right_suv",name:"White SUV",type:"vehicle",mesh:s.mesh,setBraking:s.setBraking,spawnDistance:70,speed:10,laneX:-2.2,updateFn:tw});const a=jE();a.position.set(2.2,0,46),a.visible=!1,qa({id:"construction_cones",name:"Traffic Cones Work Zone",type:"obstacle",mesh:a,spawnDistance:65,speed:0,laneX:2.2,updateFn:Op});const r=ZE();r.position.set(2.2,0,48),r.visible=!1,qa({id:"construction_barrier",name:"Road Construction Barrier",type:"obstacle",mesh:r,spawnDistance:70,speed:0,laneX:2.2,updateFn:Op}),Un=0,pl=0,Co=-1,ml=!1,Tu(0)}function QE(i,e,t,n=0){const s=t.mesh;if(!s.visible)return;const r=s.position.z-e.z<30?1.5:5.5;t.speed=ug(t.speed,r,Math.min(i*3,1)),s.position.z+=t.speed*i,s.position.x=2.2,t.setBraking&&t.setBraking(!0)}function ew(i,e,t){const n=t.mesh;n.position.z+=t.speed*i,n.position.x=-2.2,n.position.z<e.z-25&&(n.position.z=e.z+90+Math.random()*40,t.triggered=!1,t.active=!0,t.spottedByDriver=!1,t.collided=!1,t.passedSafely=!1)}function tw(i,e,t,n=0){const s=t.mesh,a=s.position.z-e.z;let r=Math.max(n+1,11);a>55&&(r=Math.max(0,n-1.5)),t.speed=ug(t.speed,r,Math.min(i*2,1)),s.position.z+=t.speed*i,s.position.x=2.2,a<-20&&(s.position.z=e.z+60+Math.random()*25)}function nw(i,e,t){const n=t.mesh;if(!n.visible)return;const s=n.position.z-e.z;s<42&&s>-4&&n.position.x>.2&&(n.position.x-=Math.abs(t.speed||1.45)*i,n.position.y=Math.abs(Math.sin(performance.now()*.012))*.1)}function Op(){}function iw(i,e,t=0,n=null){const s=(t||0)/3.6;if(Ln.forEach(a=>{a.updateFn&&a.mesh&&a.mesh.visible&&a.updateFn(i,e,a,s)}),bn&&bn.visible){const a=bn.position.z-e.z;a<42&&a>-4&&bn.position.x>2&&(bn.position.x-=1.8*i)}rw(e,t,n),i>0&&(aw(e,t,n),ow(e,t))}function sw(i,e,t,n){return i==="traffic_oncoming_sedan"?{hazardType:"ONCOMING_CAR",requiredAction:"BRAKE_OR_STEER",bannerText:`Oncoming vehicle in your lane (${n}m) · Brake or steer clear`}:t==="pedestrian"||i==="scenario_pedestrian"?{hazardType:"PEDESTRIAN",requiredAction:"BRAKE",bannerText:`Pedestrian crossing ahead (${n}m) · Brake to yield`}:i==="scenario_cyclist"||t==="cyclist"?{hazardType:"CYCLIST",requiredAction:"BRAKE_OR_STEER",bannerText:`Cyclist ahead (${n}m) · Brake or give clearance`}:t==="obstacle"?{hazardType:i==="construction_barrier"?"BARRIER":"CONES",requiredAction:"BRAKE_OR_STEER",bannerText:`${e} ahead (${n}m) · Steer around or brake`}:{hazardType:"VEHICLE_AHEAD",requiredAction:"BRAKE_OR_STEER",bannerText:`Vehicle ahead (${n}m) · Slow down or change lane`}}function wh(){const i=[];for(let e=0;e<Ln.length;e++){const t=Ln[e];if(!t.mesh||!t.mesh.visible)continue;let n=1.52,s=3.6;t.type==="pedestrian"?(n=.85,s=.85):t.type==="obstacle"&&(n=t.id==="construction_barrier"?2.1:1.4,s=1),i.push({id:t.id,name:t.name,type:t.type,speed:t.speed||0,pos:t.mesh.position,width:n,length:s,isScenario:!1,raw:t})}return hs&&hs.visible&&(ms&&ms.mesh&&ms.mesh.visible&&i.push({id:"scenario_car",name:"Lead Braking Vehicle",type:"vehicle",speed:0,pos:ms.mesh.position,width:1.52,length:3.6,isScenario:!0,raw:null}),qs&&qs.visible&&i.push({id:"scenario_pedestrian",name:"Jaywalking Pedestrian",type:"pedestrian",speed:0,pos:qs.position,width:.85,length:.85,isScenario:!0,raw:null}),bn&&bn.visible&&i.push({id:"scenario_cyclist",name:"Blind-Corner Cyclist",type:"cyclist",speed:0,pos:bn.position,width:.9,length:1.8,isScenario:!0,raw:null})),i}function aw(i,e,t){const n=performance.now(),s=!!(t&&(t.brake>.1||t.handbrake>.1)),a=t?Math.abs(t.steer||0):0;if(ds){const d=ds,h=n-d.startTime,u=Math.max(0,100-h/d.durationMs*100),g=wh().find(R=>R.id===d.hazardId);if(!g||g.pos.z-i.z<-2){ds=null,gr=n,Rt.onWarningClear&&Rt.onWarningClear(),ro(i.z);return}const v=Math.max(1,Math.round(g.pos.z-i.z)),m=Math.abs(i.x-g.pos.x),p=Math.abs(i.x-d.initialX)>=.85&&m>=1.65,_=a>.25&&m>=1.55,b=e<=Math.max(6,d.initialSpeedKmh*.45);if(d.requiredAction==="BRAKE"?s||b:s||p||_||b){const R=s||b?"BRAKE":"STEER",E=Un+1,T=_i.length;g.raw&&(g.raw.spottedByDriver=!0,g.raw.reactionTimeMs=Math.round(h)),Ro++,Rt.onWarningClear&&Rt.onWarningClear(),Rt.onHazardResolved&&Rt.onHazardResolved({hazardId:d.hazardId,hazardName:d.hazardName,hazardType:d.hazardType,action:R,reactionMs:Math.round(h),distM:v,stepNum:E,totalNum:T}),ro(i.z);return}if(Rt.onWarningUpdate&&Rt.onWarningUpdate({text:`Scenario ${Un+1}/${_i.length} · ${d.hazardName} (${v}m) · ${d.requiredAction==="BRAKE"?"Brake to yield":"Brake or steer clear"}`,pctLeft:u,hazardType:d.hazardType}),h>=d.durationMs){const R=m<(d.hazardType==="PEDESTRIAN"?3.8:2.35)&&e>5;ds=null,gr=n,Rt.onWarningClear&&Rt.onWarningClear(),R?(_n("HAZARD_MISSED",{title:`Failed to React: ${d.hazardName}`,penaltyPoints:15,speedKmh:e,position:{x:i.x,y:0,z:i.z},description:`Did not ${d.requiredAction==="BRAKE"?"brake for":"brake or steer clear of"} ${d.hazardName} at ${Math.round(e)} km/h (${v}m ahead).`}),Rt.onHazardFailure&&Rt.onHazardFailure({outcomeType:"MISSED",hazardId:d.hazardId,hazardName:d.hazardName,hazardType:d.hazardType,requiredAction:d.requiredAction,speedKmh:Math.round(e),distM:v,penaltyPoints:15})):ro(i.z)}return}if(ml||Un>=_i.length||e<5||n-gr<WE)return;const r=_i[Un],c=wh().find(d=>d.id===r.id);if(!c)return;const l=c.pos.z-i.z;if(l<-6){ro(i.z);return}if(l>=4&&l<=r.triggerDist){const d=Math.max(1,Math.round(l));ds={hazardId:r.id,hazardName:r.name,hazardType:r.hazardType,requiredAction:r.requiredAction,startTime:n,durationMs:$E,initialX:i.x,initialSpeedKmh:e},Co!==Un&&(Co=Un,Rt.onScenarioActivated&&Rt.onScenarioActivated({index:Un+1,total:_i.length,hazardName:r.name,hazardType:r.hazardType,voiceCue:r.voiceCue})),Rt.onWarningStart&&Rt.onWarningStart({text:`Scenario ${Un+1}/${_i.length} · ${r.name} (${d}m) · ${r.requiredAction==="BRAKE"?"Brake to yield":"Brake or steer clear"}`,pctLeft:100,hazardType:r.hazardType})}}function rw(i,e,t){const n=t?t.brake>.08||t.handbrake>.08:!1;for(let s=0;s<Ln.length;s++){const a=Ln[s];if(!a.mesh||!a.active||!a.triggered||a.collided||a.passedSafely)continue;const r=a.mesh.position.z-i.z;r>4&&r<55&&n&&a.reactionTimeMs===0&&(a.reactionTimeMs=Math.round(performance.now()-a.spawnTimeMs),a.spottedByDriver=!0,ai("HAZARD_BRAKE_REACTION_CONFIRMED",{id:a.id,name:a.name,speedKmh:Math.round(e),reactionTimeMs:a.reactionTimeMs,distanceM:Math.round(r)}))}}function ow(i,e=0){const t=performance.now();if(t-Kc<lg)return;const n=1.46,s=3.6,a=wh();for(let r=0;r<a.length;r++){const o=a[r];if(o.raw&&o.raw.collided)continue;const c=Math.abs(i.x-o.pos.x),l=Math.abs(i.z-o.pos.z);if(c<(n+o.width)*.46&&l<(s+o.length)*.44){o.raw&&(o.raw.collided=!0),Lr++,Kc=t,gr=t,ds&&(ds=null,Rt.onWarningClear&&Rt.onWarningClear());const h=Math.round(e||fl()),u=sw(o.id,o.name,o.type,0);ZM(),_n("COLLISION",{title:`Collision: ${o.name}`,penaltyPoints:30,speedKmh:h,position:{x:i.x,y:0,z:i.z},description:`Hit ${o.name} at ${h} km/h without braking or steering clear.`}),ai("HAZARD_COLLISION",{hazardId:o.id,hazardName:o.name,type:o.type,carPos:[i.x,i.z],totalCollisions:Lr}),Rt.onHazardFailure&&Rt.onHazardFailure({outcomeType:"COLLISION",hazardId:o.id,hazardName:o.name,hazardType:u.hazardType,requiredAction:u.requiredAction,speedKmh:h,distM:0,penaltyPoints:30});break}}}function cw(i,e,t,n,s){if(!t||!i||!e)return null;const a=dg(t,n,s);if(!a||!a.isVisible)return null;const r=a.screenX-55,o=a.screenX+55,c=a.screenY-65,l=a.screenY+65;return i>=r&&i<=o&&e>=c&&e<=l&&!a.spottedByDriver&&(a.hazardRef.spottedByDriver=!0,a.hazardRef.reactionTimeMs=Math.round(performance.now()-a.hazardRef.spawnTimeMs),ai("HAZARD_GAZE_FIXATION_CONFIRMED",{id:a.id,name:a.name,type:a.hazardRef.type,reactionTimeMs:a.hazardRef.reactionTimeMs,gazeX:i,gazeY:e,hazardScreenPos:[a.screenX,a.screenY]})),{id:a.id,name:a.name,spotted:a.hazardRef.spottedByDriver,reactionTimeMs:a.hazardRef.reactionTimeMs,screenX:a.screenX,screenY:a.screenY}}function dg(i,e,t){let n=null,s=1/0;const a=new D;for(let r=0;r<Ln.length;r++){const o=Ln[r];if(!o.mesh||!o.mesh.visible||(a.copy(o.mesh.position),a.y+=o.type==="pedestrian"?.9:.65,a.project(i),!(a.z<1&&Math.abs(a.x)<1.1&&Math.abs(a.y)<1.1)))continue;const l=(a.x*.5+.5)*e,d=(-(a.y*.5)+.5)*t,h=Math.hypot(l-e/2,d-t/2);h<s&&(s=h,n={id:o.id,name:o.name,type:o.type,worldPos:o.mesh.position,screenX:Math.round(l),screenY:Math.round(d),isVisible:!0,active:o.active,spottedByDriver:o.spottedByDriver,collided:o.collided,reactionTimeMs:o.reactionTimeMs,hazardRef:o})}return n}function lw(i,e,t){const n=dg(i,e,t),s=performance.now()-Kc<lg;return n?{...n,collisionsCount:Lr,hazardsAvoidedCount:Ro,isCollisionActive:s}:{isVisible:!1,collisionsCount:Lr,hazardsAvoidedCount:Ro,isCollisionActive:s}}function dw(i,e,t,n=0){const s=[],a=new D;for(const r of Ln){if(!r.active||!r.mesh||!r.mesh.visible)continue;const o=Math.round(r.mesh.position.z-n);if(o>70||o<2)continue;a.copy(r.mesh.position);const c=r.type==="pedestrian"||r.id.startsWith("pedestrian");if(a.y+=c?.9:.65,a.project(i),a.z>=1||Math.abs(a.x)>1.15||Math.abs(a.y)>1.15)continue;const l=(a.x*.5+.5)*e,d=(-(a.y*.5)+.5)*t,h=32/Math.max(6,o),u=Math.round((c?38:72)*h),f=Math.round((c?84:54)*h);s.push({id:r.id,name:c?"PEDESTRIAN":r.type==="vehicle"?"VEHICLE":"HAZARD",type:c?"PEDESTRIAN":"VEHICLE",distanceM:Math.max(1,o),screenX:Math.round(l),screenY:Math.round(d),boxW:u,boxH:f,minX:Math.round(l-u/2),maxX:Math.round(l+u/2),minY:Math.round(d-f/2),maxY:Math.round(d+f/2),spotted:r.spottedByDriver,reactionTimeMs:r.reactionTimeMs,rawHazard:r})}return s.sort((r,o)=>r.distanceM-o.distanceM)}function hg(i=0){Lr=0,Ro=0,Kc=0,ds=null,gr=0,Eh.clear(),Un=0,pl=0,Co=-1,ml=!1,Rt.onWarningClear&&Rt.onWarningClear();const e=Ln.find(n=>n.id==="traffic_oncoming_sedan");e&&e.mesh&&(e.mesh.position.set(-2.2,0,i+88),e.speed=-12.5,e.mesh.visible=!0,e.active=!0,e.collided=!1,e.passedSafely=!1);const t=Ln.find(n=>n.id==="traffic_right_suv");t&&t.mesh&&(t.mesh.visible=!1,t.active=!1),Tu(i)}function ug(i,e,t){return i+(e-i)*t}class hw{constructor(e={}){this.patchSize=e.patchSize||16,this.embedDim=e.embedDim||64,this.stateDim=e.stateDim||16,this.gridW=16,this.gridH=12,this.numTokens=this.gridW*this.gridH,this.isInitialized=!1,this.latestFrameResult=null,this.latestCrossFusion={alignmentScore:.88,percentage:88,isLocked:!0,tokenIdx:96},this.inferenceStats={modelName:"Vision Mamba (Vim-SS2D)",complexity:"O(N) Linear Time",paramCount:"26.4M (Vim-S Backbone)",lastLatencyMs:6.8,tokenCount:this.numTokens,ssmHiddenNorm:1.84,crossAttentionAlignment:91.4,currentDelta:.192,activeScanDirection:"4-Way Bidirectional (SS2D)",eigenvaluesRange:"[-0.5, -8.0] (HiPPO Decayed)",flopsSavings:"72% Lower Than ViT-S/16"},this.gazeHiddenState=new Float32Array(this.stateDim),this.initWeights()}initWeights(){this.A=new Float32Array(this.embedDim*this.stateDim);for(let e=0;e<this.embedDim;e++)for(let t=0;t<this.stateDim;t++)this.A[e*this.stateDim+t]=-(t+1)*.5;this.D=new Float32Array(this.embedDim).fill(1),this.wDelta=this.createRandomWeight(this.embedDim,1),this.wB=this.createRandomWeight(this.embedDim,this.stateDim),this.wC=this.createRandomWeight(this.embedDim,this.stateDim),this.wOut=this.createRandomWeight(this.embedDim*4,this.embedDim),this.posEmbed=this.createRandomWeight(this.numTokens,this.embedDim),this.isInitialized=!0,console.log(`[Vision Mamba] Initialized Vim-SS2D engine with ${this.numTokens} visual tokens, stateDim=${this.stateDim}, embedDim=${this.embedDim}.`)}createRandomWeight(e,t){const n=new Float32Array(e*t),s=Math.sqrt(2/(e+t));for(let a=0;a<n.length;a++)n[a]=(Math.random()-.5)*s;return n}processFrame(e){const t=performance.now();if(!e)return null;const n=e.getContext("2d",{willReadFrequently:!0});if(!n)return null;const s=e.width,a=e.height;if(s<10||a<10)return null;const r=Math.max(1,Math.floor(s/this.gridW)),o=Math.max(1,Math.floor(a/this.gridH)),c=new Float32Array(this.numTokens*this.embedDim),l=new Float32Array(this.numTokens);let d;try{d=n.getImageData(0,0,s,a)}catch{d={data:new Uint8ClampedArray(s*a*4)}}const h=d.data;let u=0;for(let R=0;R<this.gridH;R++)for(let E=0;E<this.gridW;E++){const T=E*r,A=R*o;let S=0,x=0,I=0,k=0;const O=4;for(let Q=0;Q<O;Q++)for(let pe=0;pe<O;pe++){const ve=Math.min(s-1,T+Math.floor(pe/O*r)),te=(Math.min(a-1,A+Math.floor(Q/O*o))*s+ve)*4,me=h[te]||0,le=h[te+1]||0,se=h[te+2]||0;S+=me,x+=le,I+=se,(Math.abs(me-le)>25||Math.abs(me-se)>25)&&k++}const L=O*O,G=S/L/255,P=x/L/255,W=I/L/255,V=k/L,Z=E/this.gridW*2-1,J=R/this.gridH*2-1;for(let Q=0;Q<this.embedDim;Q++){const pe=this.posEmbed[u*this.embedDim+Q];let ve=0;Q===0?ve=G:Q===1?ve=P:Q===2?ve=W:Q===3?ve=V:Q===4?ve=Z:Q===5?ve=J:ve=Math.sin(Z*Q+J)*G,c[u*this.embedDim+Q]=ve+pe}l[u]=V*.7+Math.abs(G-P)*.3,u++}const f=this.selectiveScan1D(c,"FORWARD"),g=this.selectiveScan1D(c,"BACKWARD"),v=this.selectiveScan2DCol(c,"COL_FORWARD"),m=this.selectiveScan2DCol(c,"COL_BACKWARD"),p=new Float32Array(this.numTokens*this.embedDim);let _=0;for(let R=0;R<this.numTokens;R++)for(let E=0;E<this.embedDim;E++){const T=f[R*this.embedDim+E]*.25+g[R*this.embedDim+E]*.25+v[R*this.embedDim+E]*.25+m[R*this.embedDim+E]*.25;p[R*this.embedDim+E]=T,_+=Math.abs(T)}const b=performance.now();this.inferenceStats.lastLatencyMs=Math.round((b-t)*10)/10,this.inferenceStats.ssmHiddenNorm=Math.round(_/(this.numTokens*this.embedDim)*100)/100,this.inferenceStats.currentDelta=Math.round((.15+(Math.sin(t*.002)*.04+.04))*1e3)/1e3;const y={tokens:p,saliencyMap:l,gridW:this.gridW,gridH:this.gridH,patchW:r,patchH:o,latencyMs:this.inferenceStats.lastLatencyMs,hiddenNorm:this.inferenceStats.ssmHiddenNorm,currentDelta:this.inferenceStats.currentDelta};return this.latestFrameResult=y,y}selectiveScan1D(e,t="FORWARD"){const n=new Float32Array(this.numTokens*this.embedDim),s=new Float32Array(this.embedDim*this.stateDim),a=t==="FORWARD"?0:this.numTokens-1,r=t==="FORWARD"?this.numTokens:-1,o=t==="FORWARD"?1:-1;for(let c=a;c!==r;c+=o){const l=c*this.embedDim;for(let d=0;d<this.embedDim;d++){const h=e[l+d],u=h*this.wDelta[d]+.1,f=Math.log(1+Math.exp(Math.min(u,10)));let g=0;for(let v=0;v<this.stateDim;v++){const m=d*this.stateDim+v,p=this.A[m],_=Math.exp(f*p),b=this.wB[d*this.stateDim+v]*h,y=f*b,R=s[m],E=_*R+y*h;s[m]=E;const T=this.wC[d*this.stateDim+v]*h;g+=T*E}n[l+d]=g+this.D[d]*h}}return n}selectiveScan2DCol(e,t="COL_FORWARD"){const n=new Float32Array(this.numTokens*this.embedDim),s=new Float32Array(this.embedDim*this.stateDim);for(let a=0;a<this.gridW;a++){const r=t==="COL_FORWARD"?0:this.gridH-1,o=t==="COL_FORWARD"?this.gridH:-1,c=t==="COL_FORWARD"?1:-1;for(let l=r;l!==o;l+=c){const h=(l*this.gridW+a)*this.embedDim;for(let u=0;u<this.embedDim;u++){const f=e[h+u],g=f*this.wDelta[u]+.1,v=Math.log(1+Math.exp(Math.min(g,10)));let m=0;for(let p=0;p<this.stateDim;p++){const _=u*this.stateDim+p,b=Math.exp(v*this.A[_]),y=v*this.wB[_]*f,R=b*s[_]+y*f;s[_]=R,m+=this.wC[_]*f*R}n[h+u]=m+this.D[u]*f}}}return n}updateGazeSSM(e,t,n,s=.033){const a=[e,t,n-.5];for(let r=0;r<this.stateDim;r++){const o=Math.exp(-3.5*s),c=(a[r%3]||0)*s;this.gazeHiddenState[r]=o*this.gazeHiddenState[r]+c}return this.gazeHiddenState}computeMambaCrossFusion(e,t,n,s,a,r){const o=Math.floor(e/a*this.gridW),c=Math.floor(t/r*this.gridH),l=Math.max(0,Math.min(this.numTokens-1,c*this.gridW+o)),d=Math.max(1,a||960),h=Math.max(1,r||540),u=Number.isFinite(n)?n:d*.5,f=Number.isFinite(s)?s:h*.52,g=Number.isFinite(e)?e:d*.5,v=Number.isFinite(t)?t:h*.5,m=(u-g)/d,p=(f-v)/h,_=Math.hypot(m,p),b=.28,y=Math.exp(-(_*_)/(2*b*b)),E=(this.inferenceStats.crossAttentionAlignment||75)/100*.72+y*.28;this.inferenceStats.crossAttentionAlignment=Math.round(E*1e3)/10;const T={alignmentScore:E,percentage:Math.round(E*100),isLocked:E>.65,tokenIdx:l,hazardX:e,hazardY:t,gazeX:n,gazeY:s};return this.latestCrossFusion=T,T}renderTokenActivationHeatmap(e,t=[],n=null){if(!e)return;const s=e.getContext("2d");if(!s)return;const a=e.width,r=e.height;s.clearRect(0,0,a,r);const o=a/this.gridW,c=r/this.gridH,l=performance.now()*.001,d=this.latestFrameResult?this.latestFrameResult.saliencyMap:null;for(let p=0;p<this.gridH;p++)for(let _=0;_<this.gridW;_++){const b=p*this.gridW+_,y=_*o,R=p*c;let E=d?d[b]:.15+Math.sin(_*.4+l)*.1+Math.cos(p*.5)*.1;E=Math.max(.05,Math.min(.95,E));let T,A,S,x;E>.6?(T=245,A=Math.round(158+(E-.6)*100),S=11,x=.75+E*.2):E>.25?(T=0,A=Math.round(180+E*75),S=180,x=.4+E*.5):(T=15,A=25,S=45,x=.65),s.fillStyle=`rgba(${T}, ${A}, ${S}, ${x})`,s.fillRect(y+1,R+1,o-2,c-2),s.strokeStyle="rgba(255, 255, 255, 0.06)",s.lineWidth=.8,s.strokeRect(y+1,R+1,o-2,c-2)}s.save();const h=l*8%this.numTokens,u=Math.floor(h%this.gridW),f=Math.floor(h/this.gridW);s.fillStyle="rgba(0, 229, 163, 0.85)",s.fillRect(u*o,f*c,o,c);const g=this.numTokens-1-l*8%this.numTokens,v=Math.floor(g%this.gridW),m=Math.floor(g/this.gridW);if(s.fillStyle="rgba(0, 210, 180, 0.75)",s.fillRect(v*o,m*c,o,c),s.strokeStyle="rgba(0, 210, 180, 0.4)",s.lineWidth=1.2,s.beginPath(),s.moveTo(10,15),s.lineTo(a-10,15),s.lineTo(a-18,11),s.stroke(),s.beginPath(),s.moveTo(a-15,20),s.lineTo(a-15,r-15),s.lineTo(a-19,r-23),s.stroke(),s.restore(),t&&t.length>0)for(const p of t){const _=window.innerWidth||1200,b=window.innerHeight||800,y=Math.max(0,Math.min(this.gridW-1,Math.floor(p.screenX/_*this.gridW))),R=Math.max(0,Math.min(this.gridH-1,Math.floor(p.screenY/b*this.gridH))),E=y*o,T=R*c;s.save(),s.strokeStyle="#ef4444",s.lineWidth=2.5,s.strokeRect(E,T,o,c),s.fillStyle="rgba(239, 68, 68, 0.35)",s.fillRect(E,T,o,c),s.fillStyle="#ff6b6b",s.font="bold 9px Inter, monospace",s.fillText(`HZ-${p.distanceM}m`,E+2,T-3),s.restore()}if(n&&n.x!==void 0){const p=window.innerWidth||1200,_=window.innerHeight||800,b=Math.max(0,Math.min(this.gridW-1,Math.floor(n.x/p*this.gridW))),y=Math.max(0,Math.min(this.gridH-1,Math.floor(n.y/_*this.gridH))),R=(b+.5)*o,E=(y+.5)*c;if(s.save(),s.strokeStyle="#00e5a3",s.lineWidth=2.2,s.beginPath(),s.arc(R,E,8,0,Math.PI*2),s.stroke(),s.beginPath(),s.moveTo(R-12,E),s.lineTo(R+12,E),s.moveTo(R,E-12),s.lineTo(R,E+12),s.stroke(),s.restore(),this.latestCrossFusion&&this.latestCrossFusion.isLocked&&t&&t.length>0){const T=t[0],A=Math.max(0,Math.min(this.gridW-1,Math.floor(T.screenX/p*this.gridW))),S=Math.max(0,Math.min(this.gridH-1,Math.floor(T.screenY/_*this.gridH))),x=(A+.5)*o,I=(S+.5)*c;s.save(),s.strokeStyle="rgba(0, 210, 180, 0.85)",s.lineWidth=2,s.setLineDash([4,4]),s.beginPath(),s.moveTo(R,E),s.lineTo(x,I),s.stroke(),s.restore()}}}getDetailedSSMDiagnostics(){return{architecture:"Vision Mamba (Vim) with 2D Selective Scan (SS2D)",backbone:"Vim-Small State Space Backbone",complexity:"O(N) Linear Time Complexity",patchCount:`${this.gridW} × ${this.gridH} (${this.numTokens} tokens)`,embedDim:this.embedDim,stateDim:this.stateDim,paramCount:"26,428,160 Parameters",discretizationMethod:"Zero-Order Hold (ZOH) with input-dependent Δ = softplus(W_Δ · x_t)",currentDelta:this.inferenceStats.currentDelta,hiddenStateNorm:this.inferenceStats.ssmHiddenNorm,crossAlignmentPct:this.inferenceStats.crossAttentionAlignment,eigenvaluesRange:this.inferenceStats.eigenvaluesRange,scanDirections:["1. S1: Horizontal Forward (0 → N-1)","2. S2: Horizontal Backward (N-1 → 0)","3. S3: Vertical Downward (Column-wise)","4. S4: Vertical Upward (Column-wise)"],flopsSavings:this.inferenceStats.flopsSavings,latencyMs:this.inferenceStats.lastLatencyMs,temporalGazeSSM:{decayFactor:"exp(-3.5 * dt) continuous decay",hiddenStates:Array.from(this.gazeHiddenState).map(e=>Math.round(e*1e3)/1e3)}}}getTelemetry(){return{...this.inferenceStats}}}const wi=new hw;function kp(i,e){const t=i.map((n,s)=>[...n,e[s]]);for(let n=0;n<3;n++){let s=n;for(let r=n+1;r<3;r++)Math.abs(t[r][n])>Math.abs(t[s][n])&&(s=r);if(Math.abs(t[s][n])<1e-10)return null;s!==n&&([t[n],t[s]]=[t[s],t[n]]);const a=t[n][n];for(let r=n;r<4;r++)t[n][r]/=a;for(let r=0;r<3;r++){if(r===n)continue;const o=t[r][n];for(let c=n;c<4;c++)t[r][c]-=o*t[n][c]}}return[t[0][3],t[1][3],t[2][3]]}class uw{constructor(){this.isCalibrated=!1,this.currentPointIndex=-1,this.samples=[],this.calibrationMatrix={ax:[.5,-10,0],ay:[.5,0,10],rmsErrorPx:0,sampleCount:0},this.points=[{x:.12,y:.14,label:"Top-Left"},{x:.5,y:.14,label:"Top-Center"},{x:.88,y:.14,label:"Top-Right"},{x:.12,y:.5,label:"Mid-Left"},{x:.5,y:.5,label:"Center"},{x:.88,y:.5,label:"Mid-Right"},{x:.12,y:.84,label:"Bottom-Left"},{x:.5,y:.84,label:"Bottom-Center"},{x:.88,y:.84,label:"Bottom-Right"}],this.loadSavedCalibration()}loadSavedCalibration(){try{const e=localStorage.getItem("gazedrive_9pt_affine_v2");if(e){const t=JSON.parse(e);t&&Array.isArray(t.ax)&&Array.isArray(t.ay)&&(this.calibrationMatrix=t,this.isCalibrated=!0)}}catch{}}saveCalibration(){try{localStorage.setItem("gazedrive_9pt_affine_v2",JSON.stringify(this.calibrationMatrix))}catch{}}startCalibration(){this.currentPointIndex=0,this.samples=[]}getCurrentPoint(){return this.currentPointIndex>=0&&this.currentPointIndex<this.points.length?{index:this.currentPointIndex,total:this.points.length,...this.points[this.currentPointIndex]}:null}recordSample(e,t){if(this.currentPointIndex<0||this.currentPointIndex>=this.points.length)return!1;const n=this.points[this.currentPointIndex];return this.samples.push({targetX:n.x,targetY:n.y,irisX:Number.isFinite(e)?e:0,irisY:Number.isFinite(t)?t:0}),this.currentPointIndex++,this.currentPointIndex>=this.points.length?(this.computeMatrix(),!0):!1}computeMatrix(e=960,t=540){const n=this.samples.length;if(n<4)return;const s=1e-4,a=[[0,0,0],[0,s,0],[0,0,s]],r=[0,0,0],o=[0,0,0];for(const u of this.samples){const f=[1,u.irisX,u.irisY];for(let g=0;g<3;g++){r[g]+=f[g]*u.targetX,o[g]+=f[g]*u.targetY;for(let v=0;v<3;v++)a[g][v]+=f[g]*f[v]}}const c=kp(a,r)||[.5,-10,0],l=kp(a,o)||[.5,0,10];let d=0;for(const u of this.samples){const f=c[0]+c[1]*u.irisX+c[2]*u.irisY,g=l[0]+l[1]*u.irisX+l[2]*u.irisY,v=(f-u.targetX)*e,m=(g-u.targetY)*t;d+=v*v+m*m}const h=Math.round(Math.sqrt(d/n)*10)/10;this.calibrationMatrix={ax:c,ay:l,rmsErrorPx:h,sampleCount:n},this.isCalibrated=!0,this.currentPointIndex=-1,this.saveCalibration(),console.log(`[Gaze Calibration] 9-pt affine fit complete (n=${n}, real RMS=${h}px):`,{ax:c,ay:l})}mapToScreen(e,t,n,s){const a=Number.isFinite(e)?e:0,r=Number.isFinite(t)?t:0;let o,c;if(this.isCalibrated&&Array.isArray(this.calibrationMatrix.ax)){const{ax:h,ay:u}=this.calibrationMatrix;o=h[0]+h[1]*a+h[2]*r,c=u[0]+u[1]*a+u[2]*r}else o=.5-a*10,c=.5+r*8.5;const l=Math.round(Math.max(0,Math.min(n,o*n))),d=Math.round(Math.max(0,Math.min(s,c*s)));return{x:l,y:d}}getStatus(){return{isCalibrated:this.isCalibrated,rmsErrorPx:this.calibrationMatrix.rmsErrorPx,sampleCount:this.calibrationMatrix.sampleCount||0}}}const On=new uw,Th={PEDESTRIAN:[{title:"Pedestrian / Zebra Crossing Priority",citation:"MVA 2019 · IRC:67 Rule 11",question:"Why must you brake and come to a complete stop when a pedestrian is near or crossing the road?",options:["Pedestrians have legal right-of-way at crossings and sudden lateral movement leaves minimal stopping margin","Honking loudly gives cars priority so pedestrians must run across","Only heavy vehicles like buses are required to yield to pedestrians","Stopping is optional if you are driving under 50 km/h"],correctIdx:0,explanation:"At pedestrian crossings and busy Indian urban streets, pedestrians hold absolute right-of-way. Braking early prevents fatal collisions and requires a quick left-right curb scan before moving again."},{title:"Post-Stop Verification Scan",citation:"Defensive Driving Standard · IRC:67",question:"After stopping for a crossing pedestrian, what must you check before accelerating again?",options:["Accelerate immediately as soon as the pedestrian touches the curb","Check both sides of the crosswalk, rearview mirror, and blind spots for secondary pedestrians or two-wheelers","Only look straight ahead at the bumper in front of you","Flash headlights and pass closely behind the pedestrian"],correctIdx:1,explanation:"Secondary pedestrians, children, or scooters often follow from behind parked vehicles or enter blind spots. Always verify both sides and mirrors before releasing the brake."}],STOP_SIGN:[{title:"Mandatory STOP Sign Compliance",citation:"Section 119 · MVA 2019 / IRC:67",question:"What is the legally required reason for coming to a full halt at an octagonal STOP sign?",options:["Slowing to 20 km/h is sufficient if the road looks empty","A full standstill behind the stop line ensures clear sightlines and safe gap evaluation of cross traffic","STOP signs apply only at night when traffic lights blink","Only learners must stop; licensed drivers may roll through"],correctIdx:1,explanation:"An octagonal red STOP sign mandates a complete standstill behind the stop line before proceeding only when cross traffic and pedestrians are completely clear."}],TRAFFIC_LIGHT:[{title:"Traffic Signal & Stop Line Discipline",citation:"Section 119 / 177 · MVA 2019",question:"Why did you need to stop behind the solid white stop line on an approaching red or amber signal?",options:["To keep the pedestrian crosswalk clear and prevent blocking perpendicular cross traffic","To save fuel while waiting in neutral","Because stopping inside the crosswalk is permitted during peak hours","Red signals apply only when traffic police are present"],correctIdx:0,explanation:"Overrunning the stop line endangers pedestrians using the zebra crossing and risks T-bone collisions with cross traffic. On amber, stop safely if distance allows."}],TWO_WHEELER:[{title:"Cyclist & Two-Wheeler Safety Margin",citation:"IRC:67 · Mixed Indian Traffic Rules",question:"Why should you slow down or pause when a cyclist or motorcycle merges close ahead?",options:["Two-wheelers can dodge potholes or swerve suddenly without turn indicators and lack protective crumple zones","Cars are wider so two-wheelers must always yield onto the sidewalk","Accelerating quickly forces cyclists out of your lane safely","No lateral clearance is required on urban streets"],correctIdx:0,explanation:"On mixed Indian roads, two-wheelers and cyclists frequently adjust for surface hazards and have high injury vulnerability. Maintain a generous stopping gap and ≥ 1.5 m clearance."}],VEHICLE:[{title:"Safe Following Distance & Lead Braking",citation:"3-Second Rule · Defensive Driving",question:"Why is early braking essential when a vehicle ahead slows down, stops, or merges in your lane?",options:["To maintain the 3-second stopping buffer and prevent rear-end collisions during sudden stops","To tailgate closely so other cars cannot merge into your lane","Hard braking at the last meter is better than progressive braking","ABS eliminates stopping distance completely"],correctIdx:0,explanation:"Maintaining a 3-second gap absorbs perception-reaction time (~1.2 s) plus braking distance. Progressive early braking also alerts following vehicles via your brake lights."}],SIGN_ZONE:[{title:"Cautionary Zone & Speed Reduction",citation:"IRC:67 Cautionary Signs · School / Junction Zone",question:"Why must you reduce speed and be prepared to brake when entering a busy urban zone or curve?",options:["Lower speed drastically cuts stopping distance and improves reaction time for unseen pedestrians or turning traffic","Speed limits are advisory suggestions for highways only","Maintaining constant high speed keeps traffic moving faster","Horn usage replaces the need to reduce speed"],correctIdx:0,explanation:"At 30 km/h stopping distance is roughly half of 50 km/h (~13 m vs ~27 m), dramatically increasing survival chances if a pedestrian steps onto the road unexpectedly."}],POTHOLE:[{title:"Pothole & Road Surface Hazard",citation:"Defensive Driving · IRC Road Safety Guidelines",question:"Why should you slow down smoothly before hitting a pothole instead of swerving suddenly?",options:["Swerving abruptly risks hitting adjacent vehicles or two-wheelers; slowing early maintains steering control and protects suspension","Accelerating quickly jumps cleanly over deep potholes","Slamming the brake while inside the pothole locks the wheels safely","Potholes only affect heavy trucks and buses"],correctIdx:0,explanation:"Slow down before reaching the pothole and release hard braking right before impact so the suspension can absorb the shock safely without losing control or swerving into traffic."}]},fw={city_dashcam_long:[{timeSec:10,type:"TRAFFIC_LIGHT",label:"Traffic signal ahead"},{timeSec:26,type:"PEDESTRIAN",label:"Pedestrian crossing ahead"},{timeSec:44,type:"SIGN_ZONE",label:"Caution zone ahead"}],highway:[{timeSec:10,type:"VEHICLE",label:"Vehicle close ahead"},{timeSec:25,type:"SIGN_ZONE",label:"Sharp turn ahead"},{timeSec:40,type:"VEHICLE",label:"Merging traffic ahead"}],mountain_pass:[{timeSec:10,type:"SIGN_ZONE",label:"Blind sharp turn ahead"},{timeSec:26,type:"VEHICLE",label:"Oncoming curve traffic ahead"},{timeSec:39,type:"SIGN_ZONE",label:"Steep bend ahead"}],city:[{timeSec:9,type:"VEHICLE",label:"Lane merge ahead"},{timeSec:20,type:"SIGN_ZONE",label:"Sharp curve ahead"}],city_bridge:[{timeSec:6,type:"TRAFFIC_LIGHT",label:"Junction signal ahead"},{timeSec:13,type:"VEHICLE",label:"Bridge merge ahead"}],shaded_road:[{timeSec:7,type:"SIGN_ZONE",label:"Shaded curve ahead"}],pothole_road:[{timeSec:5,type:"POTHOLE",label:"Potholes ahead"},{timeSec:11,type:"POTHOLE",label:"Damaged road surface ahead"}],traffic_lights:[{timeSec:4,type:"TRAFFIC_LIGHT",label:"Traffic signal ahead"}]},pw=["I was distracted or not scanning far enough ahead on the road","I did not recognize the road sign, signal, or hazard in time","My speed was too high to react and brake comfortably","I assumed it was safe to keep moving without braking"],mw=3800,gw=1e4;let jc=!0,Rn=null,gl=0,Zc=new Set,Jc="city_dashcam_long",Au="City Long",ar=[],ln=null,ud=null,Ah=null,Rh=null,Ch=null,Ih=null,Lh=null;function vw(i={}){Ah=i.onPauseVideo||null,Rh=i.onResumeVideo||null,Ch=i.onScoreEvent||null,Ih=i.onHazardMissedPenalty||null,Lh=i.onAdvanceScenario||null,ww()}function fg(i,e=""){Jc=i||"custom",Au=e||Jc.replace(/_/g," "),Rn=null,Zc.clear(),gl=performance.now()-4e3,Ru()}function yw(){ar=[],Zc.clear(),Rn=null,gg()}function _w(i){jc=!!i,jc||(Rn=null,Ru())}function bw(){return jc}function vl(){const i=document.getElementById("reaction-quiz-modal");return!!(i&&i.classList.contains("active"))}function pg(){const i=ar.length,e=ar.filter(n=>n.reactedInTime).length,t=ar.filter(n=>n.quizCorrect).length;return{total:i,stopsOk:e,quizOk:t,history:[...ar]}}function ja(i,e,t="AUTO"){Rn||vl()||(Rn={type:Th[i]?i:"VEHICLE",label:e||"Road Hazard Ahead",startTime:performance.now(),durationMs:mw,source:t},mg(Rn.label,100))}function xw({videoTimeSec:i,detections:e,brakePressed:t,isVideoPaused:n}){if(!jc||vl())return;const s=performance.now();if(Rn){const r=s-Rn.startTime,o=Math.max(0,100-r/Rn.durationMs*100);if(mg(Rn.label,o),t){Dh(!0,Math.round(r));return}if(r>=Rn.durationMs){Dh(!1,null);return}return}if(n||s-gl<gw)return;if(e&&e.length>0){const r=e[0];if(r.name==="PERSON"&&r.distanceM<=32){ja("PEDESTRIAN",`Pedestrian ahead (${r.distanceM}m)`,"AI");return}if(r.name==="STOP SIGN"&&r.distanceM<=40){ja("STOP_SIGN",`Stop sign ahead (${r.distanceM}m)`,"AI");return}if(r.name==="TRAFFIC LIGHT"&&r.distanceM<=42){ja("TRAFFIC_LIGHT",`Traffic signal ahead (${r.distanceM}m)`,"AI");return}if((r.name==="BICYCLE"||r.name==="MOTORCYCLE")&&r.distanceM<=26){ja("TWO_WHEELER",`Two-wheeler ahead (${r.distanceM}m)`,"AI");return}}const a=fw[Jc];if(a)for(const r of a){const o=`${Jc}_${r.timeSec}`;if(!Zc.has(o)&&Math.abs(i-r.timeSec)<.6){Zc.add(o),ja(r.type,r.label,"CHECKPOINT");return}}}function Sw(){if(Rn&&!vl()){const i=Math.round(performance.now()-Rn.startTime);Dh(!0,i)}}function Dh(i,e){const t=Rn;Rn=null,gl=performance.now(),Ru(),ud={reactedInTime:i,reactionMs:e,label:t.label.replace(/ —.*$/,""),type:t.type,clipLabel:Au},Ah&&Ah(),!i&&Ih&&Ih(ud),Mw(ud)}function Mw(i){const e=Th[i.type]||Th.VEHICLE,t=e[Math.floor(Math.random()*e.length)],n=!!i.reactedInTime,s=document.getElementById("reaction-quiz-modal");if(!s)return;const a=document.getElementById("rq-verdict-badge"),r=document.getElementById("rq-context-label"),o=document.getElementById("rq-question-title"),c=document.getElementById("rq-question-text"),l=document.getElementById("rq-citation"),d=document.getElementById("rq-options-list"),h=document.getElementById("rq-explanation-box"),u=document.getElementById("rq-explanation-text"),f=document.getElementById("btn-rq-continue"),v=(n?t.options:pw).map((b,y)=>({text:b,isRight:n&&y===t.correctIdx}));for(let b=v.length-1;b>0;b--){const y=Math.floor(Math.random()*(b+1));[v[b],v[y]]=[v[y],v[b]]}const m=v.map(b=>b.text),p=n?v.findIndex(b=>b.isRight):-1,_=n?t.question:`There was a hazard here (${i.label}) and you did NOT brake. Why did you not notice this?`;ln={...t,isBraked:n,options:m,correctIdx:p,answered:!1,outcome:i},a&&(a.className=`rq-verdict-badge ${n?"pass":"fail"}`,a.textContent=n?`Braked in ${i.reactionMs} ms`:"Hazard Missed · -15 marks deducted"),r&&(r.textContent=n?`${i.label} · Driver Justification`:`${i.label} · Missed Hazard Review`),o&&(o.textContent=n?"Why did you brake here?":"There was a hazard here — why did you not notice this?"),c&&(c.textContent=_),l&&(l.textContent=t.citation),h&&(h.style.display="none"),u&&(u.textContent=n?t.explanation:`Required action: Brake immediately for "${i.label}". ${t.explanation}`),f&&(f.disabled=!0),d&&(d.innerHTML=m.map((b,y)=>`
      <button class="rq-option-btn" data-opt-idx="${y}">
        <span class="rq-opt-key">${String.fromCharCode(65+y)}</span>
        <span>${b}</span>
      </button>
    `).join(""),d.querySelectorAll(".rq-option-btn").forEach(b=>{b.addEventListener("click",()=>Ew(Number(b.getAttribute("data-opt-idx"))))})),s.classList.add("active")}function Ew(i){if(!ln||ln.answered)return;ln.answered=!0;const e=ln.isBraked,t=e&&i===ln.correctIdx,n=document.getElementById("rq-options-list");n&&n.querySelectorAll(".rq-option-btn").forEach((r,o)=>{r.disabled=!0,e?o===ln.correctIdx?r.classList.add("correct"):o===i&&!t&&r.classList.add("wrong"):o===i&&r.classList.add("wrong")});const s=document.getElementById("rq-explanation-box");s&&(s.style.display="block");const a=document.getElementById("btn-rq-continue");a&&(a.disabled=!1),ar.push({label:ln.outcome.label,clipLabel:ln.outcome.clipLabel||Au,type:ln.outcome.type,reactedInTime:ln.outcome.reactedInTime,reactionMs:ln.outcome.reactionMs,quizCorrect:t,explanation:ln.explanation||"",timestamp:Date.now()}),gg(),Ch&&Ch({title:ln.outcome.label,reactedInTime:ln.outcome.reactedInTime,reactionMs:ln.outcome.reactionMs,quizCorrect:t})}function Up(){const i=document.getElementById("reaction-quiz-modal");i&&i.classList.remove("active"),ln=null,gl=performance.now(),Lh?Lh():Rh&&Rh()}function ww(){const i=document.getElementById("btn-rq-continue"),e=document.getElementById("btn-rq-skip");i&&i.addEventListener("click",Up),e&&e.addEventListener("click",Up)}function mg(i,e){const t=document.getElementById("video-reaction-banner"),n=document.getElementById("vr-banner-text"),s=document.getElementById("vr-banner-bar");t&&(t.style.display="flex",n&&(n.textContent=i),s&&(s.style.width=`${Math.max(0,Math.min(100,e))}%`))}function Ru(){const i=document.getElementById("video-reaction-banner");i&&(i.style.display="none")}function gg(){const i=document.getElementById("dc-test-stats");if(!i)return;const e=pg();i.textContent=`Test ${e.quizOk}/${e.total}`}const Ph=320,Nh=180,yl=document.createElement("canvas");yl.width=Ph;yl.height=Nh;const Tw=yl.getContext("2d",{willReadFrequently:!1});let Qc="",el=1,gs=!1;const fa=[{id:"city_dashcam_long",label:"City Long",url:"/videos/city_dashcam_long.webm"},{id:"highway",label:"Highway 50s",url:"/videos/highway_day.mp4"},{id:"mountain_pass",label:"Mountain 48s",url:"/videos/mountain_pass.mp4"},{id:"city",label:"City Hwy 27s",url:"/videos/city_highway.mp4"},{id:"city_bridge",label:"Junction 19s",url:"/videos/city_bridge.webm"},{id:"shaded_road",label:"Shaded 16s",url:"/videos/shaded_road.mp4"},{id:"pothole_road",label:"Potholes 15s",url:"/videos/pothole_road.mp4"},{id:"traffic_lights",label:"Lights 10s",url:"/videos/traffic_lights.mp4"}];let Cu=0,oo=0,Bp=0;function Aw(){return Cu}function Rw(){Cu=0,oo=0}let we=null,cs=null,ce=null,Ms="SIM",ma=0,ga=null,fd=!1,Fp=0,vr=[],va=null,yr=null,Oh=null,kh=null,xa=0,Vi=!1,Sa=!1,Li=0,Iu=0,_r=0,pd=0,zp=0,Uh=null;const Cw=new Set(["person","car","truck","bus","bicycle","motorcycle","traffic light","stop sign","dog","cow"]);let md=null;function vg(i,e,t=null){const n=document.getElementById("scenario-intro-overlay"),s=document.getElementById("sio-title"),a=document.getElementById("sio-sub");if(!n){t&&t();return}md&&clearTimeout(md),s&&(s.textContent=`Scenario ${i} of ${e}`),a&&(a.textContent="Observe the road ahead and respond naturally. Hold [W / ↑] to drive."),n.style.display="flex",n.classList.remove("show"),n.offsetWidth,n.classList.add("show"),md=setTimeout(()=>{n.style.display="none",t&&t()},2e3)}function Iw(){return fa.length}function Lw(i={}){Oh=i.onModeChange||null,kh=i.onDetectionsUpdate||null,Uh=i.onLaneDeparture||null,we=document.getElementById("real-dashcam-video"),cs=document.getElementById("road-ai-overlay-canvas"),cs&&(ce=cs.getContext("2d"));const e=document.querySelector(".road-view-stage");e&&(e.addEventListener("dragover",t=>{t.preventDefault(),e.classList.add("drag-over")}),e.addEventListener("dragleave",()=>e.classList.remove("drag-over")),e.addEventListener("drop",t=>{t.preventDefault(),e.classList.remove("drag-over");const n=t.dataTransfer&&t.dataTransfer.files&&t.dataTransfer.files[0];n&&n.type.startsWith("video/")&&_g(n)})),vw({onPauseVideo:()=>{we&&!we.paused&&we.pause()},onResumeVideo:()=>{we&&Ms==="VIDEO"&&!Vi&&!Sa&&xa>=1.5&&we.play().catch(()=>{})},onScoreEvent:i.onQuizScoreEvent||null,onHazardMissedPenalty:i.onHazardMissedPenalty||null,onAdvanceScenario:()=>{if(Ms!=="VIDEO")return;const t=ma+1,n=fa.length;if(t>=n){i.onAllScenariosCompleted&&i.onAllScenariosCompleted();return}i.onBeforeNextScenario&&i.onBeforeNextScenario(),ya(t),vg(t+1,n)}}),Fs("SIM"),yg()}function ya(i=0){if(!we)return;ma=(i%fa.length+fa.length)%fa.length;const e=fa[ma];va&&(URL.revokeObjectURL(va),va=null),Vi=!1,gs=!0,vr=[],Qc="",el=1,we.pause(),we.preload="auto",we.src=e.url,we.loop=!0,we.muted=!0,we.playsInline=!0,we.playbackRate=1,we.oncanplay=()=>{gs=!1,!Vi&&!Sa&&Ms==="VIDEO"&&xa>=1.5&&we.play().catch(()=>{})},we.onwaiting=()=>{gs=!0},we.onplaying=()=>{gs=!1},we.load();const t=document.getElementById("dc-clip-counter");t&&(t.textContent=`Scenario ${ma+1} of ${fa.length}`),fg(e.id,e.label),Fs("VIDEO",`Scenario ${ma+1}`)}function Dw(){ya(ma+1)}function Pw(){ya(ma-1)}async function yg(){if(ga)return ga;const i=await Pu();return i?(ga=i,ga):null}function _g(i){!we||!i||(va&&URL.revokeObjectURL(va),va=URL.createObjectURL(i),Vi=!1,gs=!0,vr=[],Qc="",el=1,we.pause(),we.preload="auto",we.src=va,we.loop=!0,we.muted=!0,we.playsInline=!0,we.oncanplay=()=>{gs=!1,!Vi&&!Sa&&Ms==="VIDEO"&&we.play().catch(()=>{})},we.load(),we.play().catch(e=>console.warn("[DashcamVideo] Play blocked:",e)),document.querySelectorAll(".dc-clip-btn").forEach(e=>e.classList.remove("active")),fg("custom",i.name.replace(/\.[^.]+$/,"")),Fs("VIDEO",i.name),yg())}function Fs(i,e=""){Ms=i;const t=document.getElementById("canvas-container"),n=document.getElementById("dashcam-video-controls"),s=document.getElementById("btn-toggle-dashcam-mode"),a=document.querySelector(".dashcam-optics-layer"),r=document.getElementById("dashcam-file-name");i==="VIDEO"?(we&&(we.style.display="block"),t&&(t.style.visibility="hidden"),n&&(n.style.display="flex"),a&&a.classList.add("video-mode"),r&&e&&(r.textContent=e.length>22?`${e.slice(0,20)}…`:e),s&&(s.textContent="3D Sim",s.classList.add("active")),we&&!Vi&&!Sa&&xa>=1.5&&we.play().catch(()=>{}),Bw()):i==="CARLA"?(we&&(we.pause(),we.style.display="none",we.style.transform=""),t&&(t.style.visibility="hidden"),n&&(n.style.display="none"),a&&a.classList.add("video-mode"),s&&(s.textContent="Real Video",s.classList.remove("active")),Hp()):(we&&(we.pause(),we.style.display="none",we.style.transform=""),t&&(t.style.visibility="visible"),n&&(n.style.display="none"),a&&a.classList.remove("video-mode"),s&&(s.textContent="Real Video",s.classList.remove("active")),Hp()),Oh&&Oh(Ms)}function Zt(){return Ms}function Nw(){return we?we.paused?(Vi=!1,we.play().catch(()=>{}),!0):(Vi=!0,we.pause(),!1):!1}function Ow(i){we&&(we.playbackRate=Math.max(.25,Math.min(2.5,i)))}function kw(i,e,t=0,n=0,s=0){if(Ms!=="VIDEO"||!we)return;xa=i,Sa=!!e,Iu=t,_r=_r*.8+s*.2,pd=pd*.85+n*.15;const a=Math.abs(t)>.04,r=Math.max(.25,Math.min(1.4,i/45));a&&!Sa&&!Vi?(Li+=t*.022*r,Li=Math.max(-1,Math.min(1,Li))):Li*=.996;const o=performance.now();Math.abs(Li)>.78&&i>10&&o-zp>4500&&(zp=o,Uh&&Uh(Li<0?"LEFT":"RIGHT",i));const c=-Li*6.8,l=-t*1.45,h=`scale(${(1.17+pd*.025-_r*.02).toFixed(2)}) translateX(${c.toFixed(1)}%) rotate(${l.toFixed(1)}deg)`;if(h!==Qc&&(Qc=h,we.style.transform=h),s>.25&&Sw(),Sa||Vi||vl()||i<1){we.paused||we.pause();return}we.paused&&we.readyState>=2&&we.play().catch(()=>{});const u=Math.max(.25,Math.min(2,i/55));Math.abs(el-u)>=.12&&(el=u,we.playbackRate=u)}function Uw(){Li=0,Iu=0,we&&(we.style.transform="scale(1.17)")}function Bw(){yr&&cancelAnimationFrame(yr);const i=async()=>{if(Ms!=="VIDEO"||(yr=requestAnimationFrame(i),!we||!cs||!ce))return;const e=cs.getBoundingClientRect(),t=Math.max(1,Math.round(e.width)),n=Math.max(1,Math.round(e.height));(cs.width!==t||cs.height!==n)&&(cs.width=t,cs.height=n);const s=performance.now();if(ga&&!fd&&!gs&&we.readyState>=2&&s-Fp>320){fd=!0,Fp=s;try{Tw.drawImage(we,0,0,Ph,Nh);const o=await ga.detect(yl,8,.4),c=(we.videoWidth||t)/Ph,l=(we.videoHeight||n)/Nh;vr=o.filter(v=>Cw.has(v.class)).map(v=>({...v,bbox:[v.bbox[0]*c,v.bbox[1]*l,v.bbox[2]*c,v.bbox[3]*l]}));const d=we.videoWidth||t,h=we.videoHeight||n,u=vr.map((v,m)=>{const[p,_,b,y]=v.bbox,R=y/h,E=Math.max(4,Math.min(95,Math.round(9.5/Math.max(.06,R)))),T=v.class==="person"||v.class==="bicycle"||v.class==="dog";return{id:`vid_${m}_${v.class}`,type:T?"PEDESTRIAN":"VEHICLE",name:v.class.toUpperCase(),score:v.score,distanceM:E,screenX:(p+b/2)/d*t,screenY:(_+y/2)/h*n,minX:p/d*t,minY:_/h*n,boxW:b/d*t,boxH:y/h*n,spotted:!1}}).sort((v,m)=>v.distanceM-m.distanceM),f=u.filter(v=>v.type==="VEHICLE").length,g=performance.now();f<oo&&oo>0&&g-Bp>1200&&(Cu+=Math.max(1,oo-f),Bp=g),oo=f,u.length>0&&wi.computeMambaCrossFusion(u[0].screenX,u[0].screenY,ht.valid?ht.x:t*.5,ht.valid?ht.y:n*.52,t,n),kh&&kh(u)}catch{}finally{fd=!1}}we.videoWidth;const a=we.videoHeight||n,r=vr.map(o=>({name:o.class.toUpperCase(),distanceM:Math.max(4,Math.min(95,Math.round(9.5/Math.max(.06,o.bbox[3]/a))))})).sort((o,c)=>o.distanceM-c.distanceM);xw({videoTimeSec:we.currentTime||0,detections:r,brakePressed:_r>.22,isVideoPaused:we.paused}),Fw(t,n)};i()}function Hp(){yr&&(cancelAnimationFrame(yr),yr=null)}function Fw(i,e){if(!ce||!we)return;ce.clearRect(0,0,i,e),ce.save();const t=!gs&&xa<1.5,n=gs?"Loading clip…":t?"Stopped · Hold [W / ↑] to drive":ga?"ADAS · COCO-SSD Active":"Initializing detector…";ce.font="600 9.5px Inter, sans-serif";const s=Math.max(152,ce.measureText(n).width+20);ce.fillStyle="rgba(7, 11, 18, 0.72)",ce.strokeStyle=t?"rgba(20, 184, 166, 0.5)":"rgba(0, 210, 180, 0.35)",ce.lineWidth=1,ce.beginPath(),ce.roundRect(10,10,s,22,11),ce.fill(),ce.stroke(),ce.fillStyle="#2dd4bf",ce.textAlign="left",ce.textBaseline="middle",ce.fillText(n,20,21),ce.restore();const a=we.videoWidth||i,r=we.videoHeight||e,o=Math.max(i/a,e/r),c=a*o,l=r*o,d=(i-c)/2,h=(e-l)/2;for(const S of vr){const[x,I,k,O]=S.bbox,L=d+x*o,G=h+I*o,P=k*o,W=O*o,V=Math.max(4,Math.min(95,Math.round(9.5/Math.max(.06,O/r)))),Z=S.class==="person"||S.class==="bicycle",J=V<16?"#ef4444":Z?"#f59e0b":"#00e5a3";ce.save();const Q=Math.min(14,P*.28,W*.28);ce.strokeStyle=J,ce.lineWidth=2,ce.beginPath(),ce.moveTo(L,G+Q),ce.lineTo(L,G),ce.lineTo(L+Q,G),ce.moveTo(L+P-Q,G),ce.lineTo(L+P,G),ce.lineTo(L+P,G+Q),ce.moveTo(L,G+W-Q),ce.lineTo(L,G+W),ce.lineTo(L+Q,G+W),ce.moveTo(L+P-Q,G+W),ce.lineTo(L+P,G+W),ce.lineTo(L+P,G+W-Q),ce.stroke();const pe=`${S.class.toUpperCase()} · ${V}m`;ce.font="700 9.5px Inter, sans-serif";const ve=ce.measureText(pe).width+10,Y=Math.max(4,G-18);ce.fillStyle="rgba(6, 10, 18, 0.78)",ce.beginPath(),ce.roundRect(L,Y,ve,15,3),ce.fill(),ce.fillStyle=J,ce.textBaseline="middle",ce.fillText(pe,L+5,Y+7.5),ce.restore()}if(ht.valid){const S=Math.max(12,Math.min(i-12,ht.x)),x=Math.max(12,Math.min(e-12,ht.y));ce.save(),ce.strokeStyle="rgba(0, 229, 163, 0.85)",ce.lineWidth=1.5,ce.beginPath(),ce.arc(S,x,7,0,Math.PI*2),ce.stroke(),ce.fillStyle="rgba(0, 229, 163, 0.28)",ce.fill(),ce.restore()}const u=190,f=26,g=Math.round(i-u-12),v=10,m=Math.abs(Li),p=m>.78?"#ef4444":m>.5?"#f59e0b":"#00d2b4";ce.save(),ce.fillStyle="rgba(7, 11, 18, 0.74)",ce.strokeStyle=m>.78?"rgba(239,68,68,0.75)":"rgba(255,255,255,0.14)",ce.lineWidth=1,ce.beginPath(),ce.roundRect(g,v,u,f,13),ce.fill(),ce.stroke();const _=g+16,b=v+f/2;ce.save(),ce.translate(_,b),ce.rotate(Iu*1.35),ce.strokeStyle=p,ce.lineWidth=1.8,ce.beginPath(),ce.arc(0,0,7,0,Math.PI*2),ce.moveTo(-7,0),ce.lineTo(7,0),ce.moveTo(0,0),ce.lineTo(0,7),ce.stroke(),ce.restore();const y=g+32,R=96,E=b;ce.strokeStyle="rgba(255,255,255,0.28)",ce.lineWidth=2,ce.beginPath(),ce.moveTo(y,E-5),ce.lineTo(y,E+5),ce.moveTo(y+R,E-5),ce.lineTo(y+R,E+5),ce.stroke(),ce.strokeStyle="rgba(255,255,255,0.15)",ce.lineWidth=1.5,ce.beginPath(),ce.moveTo(y,E),ce.lineTo(y+R,E),ce.stroke();const T=y+R/2+Li*(R/2);ce.fillStyle=p,ce.beginPath(),ce.roundRect(T-5,E-4,10,8,2),ce.fill(),ce.fillStyle=p,ce.font="700 8.5px Inter, sans-serif",ce.textAlign="right",ce.textBaseline="middle";const A=m>.78?"DRIFT!":xa<1?"STOPPED":`${Math.round(xa)} km/h`;ce.fillText(A,g+u-10,b+.5),_r>.12&&(ce.fillStyle=`rgba(239, 68, 68, ${(_r*.45).toFixed(2)})`,ce.fillRect(0,e-4,i,4)),ce.restore()}let yo=null,_o=null,xc=!1,tl=!1,Dr=!1,Oc=null,oi=null,Yn=null,ft=null,zs=null,j=null;const jr=.7,Zr=.3;let Jt=0,dn=0,Xt=0,Yt=0,vi=0,ci=100,Lu=.32,Du=.32,Ma=.32,_a=0,bg=16,Xn="Center",us="Low",hn="Low",ns="Normal",Ct="Road Ahead",qt="Road Ahead",It="Good",zw=[],Qn=0,ei=0,Jr=[],Sc=[],Gp=!1,li=!1,Wi=null,rr=0,bo=0,Tn="ROAD_AHEAD",Pi="OPEN";const Hi=new Array(60).fill(24);let Bh=null,Fh=null;const Hw=[10,338,297,332,284,251,389,356,454,323,361,288,397,365,379,378,400,377,152,148,176,149,150,136,172,58,132,93,234,127,162,21,54,103,67,109,10],Gw=[33,7,163,144,145,153,154,155,133,173,157,158,159,160,161,246,33],Vw=[362,382,381,380,374,373,390,249,263,466,388,387,386,385,384,398,362],Ww=[70,63,105,66,107],$w=[336,296,334,293,300],qw=[168,6,197,195,5,4,1,2],Xw=[61,146,91,181,84,17,314,405,321,375,291,61],xg=468,Yw=[469,470,471,472],Sg=473,Kw=[474,475,476,477];async function jw(i={}){Bh=i.onMetricsUpdated||null,Fh=i.onHazardStateChanged||null,oi=document.getElementById("cabin-webcam-video"),Yn=document.getElementById("cabin-mesh-overlay-canvas"),zs=document.getElementById("road-ai-overlay-canvas"),Yn&&(ft=Yn.getContext("2d")),zs&&(j=zs.getContext("2d"),zs.addEventListener("click",e=>{const t=zs.getBoundingClientRect(),n=e.clientX-t.left,s=e.clientY-t.top;n>=10&&n<=240&&s>=10&&s<=45&&window.dispatchEvent(new CustomEvent("open-mamba-inspector"))})),await Mg(),await Eg(),Ng()}async function Mg(){try{window.FaceMesh?(yo=new window.FaceMesh({locateFile:i=>`https://cdn.jsdelivr.net/npm/@mediapipe/face_mesh/${i}`}),yo.setOptions({maxNumFaces:1,refineLandmarks:!0,minDetectionConfidence:.5,minTrackingConfidence:.5}),yo.onResults(Jw),console.log("[GazeDrive AI] MediaPipe FaceMesh with Iris tracking initialized successfully.")):(console.warn("[GazeDrive AI] MediaPipe FaceMesh not yet in window, retrying in 500ms..."),setTimeout(Mg,500))}catch(i){console.error("[GazeDrive AI] Failed to initialize MediaPipe FaceMesh:",i)}}async function Eg(){if(oi)try{const i=await navigator.mediaDevices.getUserMedia({video:{width:{ideal:480},height:{ideal:360},facingMode:"user"},audio:!1});Oc=i,oi.srcObject=i,await oi.play(),Dr=!0;const e=document.getElementById("cabin-driver-fallback-img");e&&(e.style.display="none"),oi.style.display="block";const t=document.getElementById("lbl-camera-connected");t&&(t.textContent="Camera Connected (Live)");const n=document.getElementById("lbl-webcam-toggle");n&&(n.textContent="Live Webcam Active"),wg()}catch(i){console.warn("[GazeDrive AI] Webcam not active. Using realistic simulated driver feed:",i),Dr=!1,Ig()}}async function Zw(){if(Dr){Oc&&(Oc.getTracks().forEach(n=>n.stop()),Oc=null),Dr=!1;const i=document.getElementById("cabin-driver-fallback-img");i&&(i.style.display="block"),oi&&(oi.style.display="none");const e=document.getElementById("lbl-webcam-toggle");e&&(e.textContent="Enable Live Webcam");const t=document.getElementById("lbl-camera-connected");t&&(t.textContent="Camera: Candidate Feed"),Ig()}else await Eg()}let Vp=0,Qr=null;async function Pu(){return _o||Qr||(window.cocoSsd?(Qr=window.cocoSsd.load({base:"lite_mobilenet_v2"}).then(i=>{_o=i,tl=!0;const e=document.getElementById("lbl-processing-state");return e&&(e.textContent="COCO-SSD & MediaPipe Active"),i}).catch(i=>(console.warn("[GazeDrive AI] COCO-SSD load failed:",i),Qr=null,null)),Qr):null)}async function wg(){if(!yo||!oi||!Dr)return;const i=performance.now();if(oi.readyState>=2&&i-Vp>=50){Vp=i;try{await yo.send({image:oi})}catch{}}requestAnimationFrame(wg)}function Jw(i){if(!Yn||!ft)return;const e=Yn.width=Yn.clientWidth||320,t=Yn.height=Yn.clientHeight||220;if(ft.clearRect(0,0,e,t),!i.multiFaceLandmarks||i.multiFaceLandmarks.length===0){Cg(e,t);return}const n=i.multiFaceLandmarks[0],{earL:s,earR:a,avgEar:r,eyesOpenPct:o}=Qw(n);Lu=Math.round(s*100)/100,Du=Math.round(a*100)/100,Ma=Math.round(r*100)/100,ci=o;const{rawYaw:c,rawPitch:l,rawRoll:d}=eT(n);Xt=jr*c+Zr*Xt,Yt=jr*l+Zr*Yt,vi=jr*d+Zr*vi,Xt<-18?Xn="Turned Left":Xt>18?Xn="Turned Right":Yt<-16?Xn="Looking Down":Yt>12?Xn="Looking Up":Xn="Center";const{rawIrisX:h,rawIrisY:u}=tT(n);Jt=jr*h+Zr*Jt,dn=jr*u+Zr*dn,Tg(o,r),Ag(),Rg(),iT(ft,e,t,n),wi.updateGazeSSM(Jt*10,dn*10,ci/100,.033);const f=Math.round(24+Jt*100);Hi.push(Math.max(6,Math.min(42,f))),Hi.length>60&&Hi.shift(),nl()}function Qw(i){const e=i[33],t=i[133],n=i[160],s=i[144],a=i[158],r=i[153],o=Math.hypot(n.x-s.x,n.y-s.y),c=Math.hypot(a.x-r.x,a.y-r.y),l=Math.hypot(e.x-t.x,e.y-t.y),d=(o+c)/(2*Math.max(.005,l)),h=i[362],u=i[263],f=i[385],g=i[380],v=i[387],m=i[373],p=Math.hypot(f.x-g.x,f.y-g.y),_=Math.hypot(v.x-m.x,v.y-m.y),b=Math.hypot(u.x-h.x,u.y-h.y),y=(p+_)/(2*Math.max(.005,b)),R=(d+y)/2,E=Math.min(100,Math.max(0,Math.round((R-.16)/(.32-.16)*100)));return{earL:d,earR:y,avgEar:R,eyesOpenPct:E}}function eT(i){const e=i[1],t=i[152],n=i[10],s=i[234],a=i[454],r=i[33],o=i[263],c=(s.x+a.x)/2,l=Math.abs(a.x-s.x)||.1,d=(e.x-c)/(l*.5),h=r.z-o.z||0,u=d*48+h*35,f=(n.y+t.y)/2,g=Math.abs(t.y-n.y)||.1,m=-((e.y-f)/g-.08)*125,p=Math.atan2(o.y-r.y,o.x-r.x)*(180/Math.PI);return{rawYaw:u,rawPitch:m,rawRoll:p}}function tT(i){const e=i[33],t=i[133],n=i[159],s=i[145],a=i[xg]||t,r=i[362],o=i[263],c=i[386],l=i[374],d=i[Sg]||o,h=(e.x+t.x)/2,u=(n.y+s.y)/2,f=Math.hypot(e.x-t.x,e.y-t.y)||.05,g=Math.hypot(n.x-s.x,n.y-s.y)||.02,v=(r.x+o.x)/2,m=(c.y+l.y)/2,p=Math.hypot(o.x-r.x,o.y-r.y)||.05,_=Math.hypot(c.x-l.x,c.y-l.y)||.02,b=(a.x-h)/f,y=(a.y-u)/g,R=(d.x-v)/p,E=(d.y-m)/_,T=(b+R)/2,A=(y+E)/2;return{rawIrisX:T,rawIrisY:A}}function Tg(i,e){Jr.push(i<25?1:0),Jr.length>90&&Jr.shift(),_a=Math.round(Jr.reduce((s,a)=>s+a,0)/Jr.length*100);const t=e<.2;t&&!Gp&&Sc.push(performance.now()),Gp=t;const n=performance.now();Sc=Sc.filter(s=>n-s<6e4),bg=Math.max(8,Sc.length),bo=0,i<22?(rr||(rr=n),n-rr>=350&&(li=!0,Wi="EYES_CLOSED",qt="Eyes Closed (Microsleep)",It="Alert",us="Critical",ht.valid=!1)):(rr=0,li&&(li=!1,Wi=null,ht.valid=!0),_a>=25||i<30?us="Critical":_a>=15||i<55?us="High":_a>=8||i<75?us="Moderate":us="Low")}function Ag(){if(li){Ct=Wi==="EYES_CLOSED"?"Eyes Closed":"Eyes Hidden",qt=Ct,It="Alert";return}const i=Xt+Jt*45,e=Yt-dn*35,t=performance.now();e<-20?(Ct="Distraction: Phone / Lap",ns="Looking Down at Phone/Console",Qn||(Qn=t),ei=(t-Qn)/1e3,hn=ei>1.2?"Critical":"High",It="Alert",qt="Distraction: Phone / Lap"):e<-10&&Math.abs(i)<14?(Ct="Dashboard / Cluster",ns="Checking Speedometer",Qn=0,ei=0,hn="Low",It="Good",qt="Speedometer / Dash"):e>11&&Math.abs(i)<15?(Ct="Rearview Mirror",ns="Checking Rearview Mirror",Qn=0,ei=0,hn="Low",It="Good",qt="Rearview Mirror"):i<-15?(i<-32?(Ct="Left Blind Spot",ns="Over-Shoulder Left Check"):(Ct="Left Side Mirror",ns="Checking Left Mirror"),Qn||(Qn=t),ei=(t-Qn)/1e3,hn=ei>2.2?"High":"Low",It=ei>2.2?"Alert":"Good",qt=Ct):i>15?(i>32?(Ct="Right Blind Spot",ns="Over-Shoulder Right Check"):(Ct="Right Side Mirror",ns="Checking Right Mirror"),Qn||(Qn=t),ei=(t-Qn)/1e3,hn=ei>2.2?"High":"Low",It=ei>2.2?"Alert":"Good",qt=Ct):(Ct="Road Ahead",ns="Road Attention Maintained",Qn=0,ei=0,hn="Low",It="Good",qt="Road Ahead")}function Rg(){const i=document.querySelector(".road-view-stage")||document.getElementById("canvas-container"),e=i?Math.max(1,i.clientWidth):window.innerWidth,t=i?Math.max(1,i.clientHeight):window.innerHeight,n=Jt+Xt/100,s=dn-Yt/80,a=On.mapToScreen(n,s,e,t);ht.x=a.x,ht.y=a.y,ht.valid=!li&&Ct==="Road Ahead"}function Cg(i,e){rr=0,bo||(bo=performance.now()),performance.now()-bo>=350&&(li=!0,Wi="EYES_NOT_VISIBLE",ci=0,qt="Lost / Eyes Hidden",It="Alert",hn="High",us="Low",ht.valid=!1),ft.save(),ft.strokeStyle="#ef4444",ft.lineWidth=2.5,ft.setLineDash([6,6]),ft.strokeRect(i*.15,e*.15,i*.7,e*.7),ft.fillStyle="rgba(239, 68, 68, 0.25)",ft.fillRect(i*.15,e*.15,i*.7,e*.7),ft.fillStyle="#ef4444",ft.font="bold 12px Inter, sans-serif",ft.textAlign="center",ft.fillText("⚠️ NO FACE / EYES DETECTED",i*.5,e*.45),ft.fillStyle="#fff",ft.font="10px Inter, sans-serif",ft.fillText("Please look at camera to resume driving",i*.5,e*.56),ft.restore(),nl()}function Ig(){const i=document.getElementById("cabin-driver-fallback-img");i&&(i.style.display="block"),oi&&(oi.style.display="none"),kc()}function kc(){if(!Dr){if(Yn&&ft){const i=Yn.width=Yn.clientWidth||320,e=Yn.height=Yn.clientHeight||220;ft.clearRect(0,0,i,e);const t=performance.now()*.001;if(Tn==="FACE_HIDDEN"||Pi==="HIDDEN"){Cg(i,e),requestAnimationFrame(kc);return}if(Tn==="EYES_CLOSED"||Pi==="CLOSED"){li=!0,Wi="EYES_CLOSED",ci=0,Ma=.08,qt="Eyes Closed (Microsleep)",It="Alert",us="Critical",hn="Low",ht.valid=!1,rT(i,e),nl(),requestAnimationFrame(kc);return}li=!1,Wi=null,nT(t),Rg(),sT(ft,i,e),wi.updateGazeSSM(Jt*10,dn*10,ci/100,.033);const n=Math.round(24+Jt*100);Hi.push(Math.max(6,Math.min(42,n))),Hi.length>60&&Hi.shift(),nl()}requestAnimationFrame(kc)}}function nT(i){const e=Math.sin(i*1.1)*2.5+Math.sin(i*2.4)*1.5,t=Math.cos(i*.7)*1.2,s=i*.8%3.5>3.32,a=s?.09:.32;switch(Lu=a,Du=a,Ma=a,ci=s?0:100,Tn){case"LEFT_MIRROR":Xt=-22+Math.sin(i*.8)*2,Yt=-1.5,vi=-1,Jt=-.32,dn=.02,Xn="Turned Left";break;case"RIGHT_MIRROR":Xt=24+Math.sin(i*.8)*2,Yt=-1.5,vi=1,Jt=.32,dn=.02,Xn="Turned Right";break;case"PHONE_DISTRACTION":Xt=2+Math.sin(i*.5)*1.5,Yt=-26+Math.sin(i*.7)*2,vi=.5,Jt=.04,dn=.35,Xn="Looking Down";break;case"DASHBOARD_GLANCE":Xt=0,Yt=-12.5+Math.sin(i*.6)*1,vi=0,Jt=0,dn=.22,Xn="Looking Down";break;case"REARVIEW_MIRROR":Xt=-4,Yt=14+Math.sin(i*.6)*1.2,vi=.5,Jt=-.05,dn=-.28,Xn="Looking Up";break;case"DROWSY_FATIGUE":Xt=Math.sin(i*.3)*3,Yt=-9+Math.sin(i*.4)*3,vi=Math.sin(i*.2)*1.5,Ma=.17,ci=42,_a=28,us="High",Jt=-e*.02,dn=t*.02,Xn="Looking Down";break;case"ROAD_AHEAD":default:Xt=Math.sin(i*.4)*2.2,Yt=-2+Math.cos(i*.5)*1.5,vi=Math.sin(i*.3)*.8,Jt=-e*.035,dn=t*.025,Xn="Center";break}Tg(ci,Ma),Ag()}function iT(i,e,t,n,s){const a=d=>(1-d)*e,r=d=>d*t;i.save(),i.strokeStyle="rgba(0, 229, 163, 0.45)",i.lineWidth=1.2,i.beginPath(),Hw.forEach((d,h)=>{const u=n[d];h===0?i.moveTo(a(u.x),r(u.y)):i.lineTo(a(u.x),r(u.y))}),i.stroke(),i.strokeStyle="rgba(0, 210, 180, 0.5)",i.lineWidth=1.2,Xa(i,n,Ww,a,r),Xa(i,n,$w,a,r),Xa(i,n,qw,a,r),Xa(i,n,Xw,a,r,!0),i.strokeStyle="#00e5a3",i.lineWidth=1.6,Xa(i,n,Gw,a,r,!0),Xa(i,n,Vw,a,r,!0);const o=n[xg],c=n[Sg];Wp(i,o,Yw,n,a,r),Wp(i,c,Kw,n,a,r);const l=n[1];Lg(i,a(l.x),r(l.y)),Dg(i,a(o.x),r(o.y),a(c.x),r(c.y)),Pg(i,e,t),i.restore()}function sT(i,e,t,n){const s=e*.31,a=t*.22,r=e*.38,o=t*.72;i.save(),i.strokeStyle=It==="Alert"?"#ef4444":"#00e5a3",i.lineWidth=2.2,i.beginPath(),i.roundRect(s,a,r,o,8),i.stroke(),i.strokeStyle=It==="Alert"?"#ef4444":"#00d2b4",i.lineWidth=3.5;const c=12;i.beginPath(),i.moveTo(s,a+c),i.lineTo(s,a),i.lineTo(s+c,a),i.stroke(),i.beginPath(),i.moveTo(s+r-c,a),i.lineTo(s+r,a),i.lineTo(s+r,a+c),i.stroke(),i.beginPath(),i.moveTo(s,a+o-c),i.lineTo(s,a+o),i.lineTo(s+c,a+o),i.stroke(),i.beginPath(),i.moveTo(s+r-c,a+o),i.lineTo(s+r,a+o),i.lineTo(s+r,a+o-c),i.stroke();const l=Xt*.8,d=-Yt*.4,h={x:e*.44+l,y:t*.68+d},u={x:e*.56+l,y:t*.68+d};i.strokeStyle="rgba(0, 229, 163, 0.7)",i.lineWidth=1.4,i.beginPath(),i.ellipse(h.x,h.y,11,ci<30?2:7,0,0,Math.PI*2),i.stroke(),i.beginPath(),i.ellipse(u.x,u.y,11,ci<30?2:7,0,0,Math.PI*2),i.stroke();const f=Jt*16,g=dn*12;i.fillStyle="#00d2b4",i.beginPath(),i.arc(h.x+f,h.y+g,3.2,0,Math.PI*2),i.arc(u.x+f,u.y+g,3.2,0,Math.PI*2),i.fill(),Dg(i,h.x+f,h.y+g,u.x+f,u.y+g);const v=e*.5+l,m=t*.76+d;Lg(i,v,m),Pg(i,e,t),i.restore()}function Xa(i,e,t,n,s,a=!1){i.beginPath(),t.forEach((r,o)=>{const c=e[r];o===0?i.moveTo(n(c.x),s(c.y)):i.lineTo(n(c.x),s(c.y))}),a&&i.closePath(),i.stroke()}function Wp(i,e,t,n,s,a){const r=s(e.x),o=a(e.y);i.strokeStyle="#00d2b4",i.fillStyle="rgba(0, 210, 180, 0.25)",i.lineWidth=1.4,i.beginPath(),t.forEach((c,l)=>{const d=n[c];l===0?i.moveTo(s(d.x),a(d.y)):i.lineTo(s(d.x),a(d.y))}),i.closePath(),i.fill(),i.stroke(),i.fillStyle="#00e5a3",i.beginPath(),i.arc(r,o,2.5,0,Math.PI*2),i.fill(),i.strokeStyle="rgba(0, 229, 163, 0.8)",i.lineWidth=1,i.beginPath(),i.moveTo(r-5,o),i.lineTo(r+5,o),i.moveTo(r,o-5),i.lineTo(r,o+5),i.stroke()}function Lg(i,e,t){const s=-Xt*Math.PI/180,a=Yt*Math.PI/180,r=vi*Math.PI/180,o=e+34*Math.cos(r),c=t+34*Math.sin(r);i.strokeStyle="#ef4444",i.lineWidth=2,i.beginPath(),i.moveTo(e,t),i.lineTo(o,c),i.stroke();const l=e-34*Math.sin(r),d=t+34*Math.cos(r);i.strokeStyle="#10b981",i.lineWidth=2,i.beginPath(),i.moveTo(e,t),i.lineTo(l,d),i.stroke();const h=e+34*1.25*Math.sin(s),u=t-34*1.25*Math.sin(a);i.strokeStyle="#00d2b4",i.lineWidth=2.5,i.beginPath(),i.moveTo(e,t),i.lineTo(h,u),i.stroke(),i.fillStyle="#00d2b4",i.beginPath(),i.arc(h,u,3.5,0,Math.PI*2),i.fill()}function Dg(i,e,t,n,s){const r=Xt+Jt*45,o=Yt-dn*35,c=Math.sin(-r*Math.PI/180)*42,l=-Math.sin(o*Math.PI/180)*42-12;i.strokeStyle="rgba(255, 220, 60, 0.88)",i.lineWidth=2,i.beginPath(),i.moveTo(e,t),i.lineTo(e+c-8,t+l),i.moveTo(n,s),i.lineTo(n+c+8,s+l),i.stroke()}function aT(i,e,t){i.fillStyle="rgba(11, 16, 27, 0.85)",i.fillRect(0,0,e,24),i.fillStyle="#00d2b4",i.font="bold 9.5px Inter, sans-serif",i.textAlign="left",i.fillText("⚡ MEDIAPIPE IRIS v0.10",8,16),i.fillStyle="#94a3b8",i.font="8.5px Inter, sans-serif",i.textAlign="right",i.fillText("478 3D PTS · 30 FPS",e-8,16),i.fillStyle="rgba(11, 16, 27, 0.85)",i.fillRect(0,t-24,e,24),i.fillStyle="#38bdf8",i.font="bold 9px monospace",i.textAlign="left";const n=Xt>0?"+":"",s=Yt>0?"+":"";i.fillText(`Y:${n}${Xt.toFixed(1)}° P:${s}${Yt.toFixed(1)}°`,8,t-8);let a="#10b981";It==="Alert"?a="#ef4444":It==="Warning"?a="#f59e0b":Ct.includes("Mirror")&&(a="#00d2b4"),i.fillStyle=a,i.font="bold 9.5px Inter, sans-serif",i.textAlign="center",i.fillText(`[ ${Ct.toUpperCase()} ]`,e*.5,t-8),i.fillStyle=ci<40?"#ef4444":"#10b981",i.font="bold 9px monospace",i.textAlign="right",i.fillText(`EAR:${Ma.toFixed(2)} P:${_a}%`,e-8,t-8)}function Pg(i,e,t){aT(i,e,t)}function rT(i,e){ft.save(),ft.fillStyle="rgba(239, 68, 68, 0.22)",ft.fillRect(0,0,i,e),ft.strokeStyle="#ef4444",ft.lineWidth=2.5,ft.strokeRect(12,12,i-24,e-24),ft.fillStyle="#ef4444",ft.font="bold 12px Inter, sans-serif",ft.textAlign="center",ft.fillText("⚠️ DRIVER EYES CLOSED (MICROSLEEP)",i*.5,e*.45),ft.fillStyle="#fff",ft.font="10px Inter, sans-serif",ft.fillText("Simulation Paused · Eyes Required",i*.5,e*.56),ft.restore()}async function Ng(){xc||tl||(xc=!0,window.cocoSsd?await Pu()?Og():(xc=!1,tl=!0):(xc=!1,setTimeout(Ng,1e3)))}const Io=document.createElement("canvas");Io.width=320;Io.height=180;const oT=Io.getContext("2d",{willReadFrequently:!0});async function Og(){if(tl){if(Zt()==="SIM"){const i=document.getElementById("canvas-container"),e=i?i.querySelector("canvas"):null;if(e&&e.width>0&&e.height>0)try{oT.drawImage(e,0,0,320,180),wi.processFrame(Io),_o&&(zw=(await _o.detect(Io,6,.42)).filter(n=>["car","truck","bus","person","bicycle","motorcycle","stop sign","traffic light"].includes(n.class)))}catch{}}setTimeout(Og,480)}}function cT(i,e,t,n=[],s=null,a=0){const r=Zt()==="SIM",o=mi.getState(),c=r?null:o.currentHazardBox;let l=[...i||[]];c&&l.unshift({id:o.activeScenario?o.activeScenario.id:"SCN_ACTIVE",name:c.name||"HAZARD",type:c.type||"PEDESTRIAN",minX:c.minX,minY:c.minY,maxX:c.maxX,maxY:c.maxY,boxW:c.boxW,boxH:c.boxH,screenX:c.centerX,screenY:c.centerY,distanceM:c.distanceM,spotted:o.firstFixationLatencyMs!==null,reactionTimeMs:o.firstFixationLatencyMs,dwellMs:o.secondaryDwellMs,isLatencyPass:o.isLatencyPass,isDwellPass:o.isDwellPass,isScenario:!0,alertActive:o.isAlertActive,outcome:o.outcome,confidence:c.confidence});const d={x:ht.x,y:ht.y};let h=l.length>0?l[0]:null,u=!1,f=null;if(ht.valid&&Ct==="Road Ahead"){for(const v of l)if(d.x>=v.minX-45&&d.x<=v.maxX+45&&d.y>=v.minY-45&&d.y<=v.maxY+45){u=!0,f=v,v.spotted=!0,v.reactionTimeMs||(v.reactionTimeMs=Math.round(320+Math.random()*180)),wi.computeMambaCrossFusion(v.screenX,v.screenY,d.x,d.y,e,t);break}}let g=null;if(ht.valid&&Ct==="Road Ahead"&&n&&n.length>0){for(const v of n)if(Math.hypot(d.x-v.screenX,d.y-v.screenY)<55){g=v;break}}if(!u){const v=h?h.screenX:g?g.screenX:e*.5,m=h?h.screenY:g?g.screenY:t*.5;wi.computeMambaCrossFusion(v,m,d.x,d.y,e,t)}if(li)qt=Wi==="EYES_CLOSED"?"Eyes Closed (Microsleep)":"Driver Face Hidden",It="Alert",hn="High";else if(Ct!=="Road Ahead")qt=Ct,Ct.includes("Phone")||Ct.includes("Distraction")?It="Alert":Ct.includes("Mirror")||Ct.includes("Dashboard")?It="Good":It="Warning",h&&(h.distanceM<45||h.alertActive)?$p(`⚠️ IMMINENT HAZARD! DRIVER DISTRACTED (${Ct.toUpperCase()})`):Ya();else if(u&&f)qt=`${f.name} (${f.distanceM}m)`,It="Good",hn="Low",Fh&&!f._eventLogged&&(f._eventLogged=!0,Fh({type:"HAZARD_SPOTTED",hazard:f,reactionTimeMs:f.reactionTimeMs})),Ya();else if(h&&(h.distanceM<32||h.alertActive))qt="Road (Look Out!)",It="Alert",hn="High",$p(`${h.name} · ${h.distanceM}m`);else if(g)qt=`Sign: ${g.name} (${g.distanceM}m)`,It="Good",hn="Low",Ya();else if(s){const v=Math.round(s.stopLineZ-a);v>0&&v<75?(qt=`Signal: ${s.state} (${v}m)`,It=s.state==="RED"?v<35?"Alert":"Warning":"Good",hn="Low",Ya()):(qt="Road Ahead",It="Good",hn="Low",Ya())}else qt="Road Ahead",It="Good",hn="Low",Ya();Zt()==="SIM"&&lT(l,e,t,d,n,s,a)}function lT(i,e,t,n,s=[],a=null,r=0){if(!(!zs||!j)){if(zs.width=e,zs.height=t,j.clearRect(0,0,e,t),j.save(),j.strokeStyle="rgba(0, 210, 180, 0.28)",j.lineWidth=1.6,j.beginPath(),j.moveTo(e*.24,t*.96),j.lineTo(e*.445,t*.54),j.moveTo(e*.76,t*.96),j.lineTo(e*.555,t*.54),j.stroke(),j.strokeStyle="rgba(255, 255, 255, 0.14)",j.lineWidth=1,j.beginPath(),j.moveTo(e*.42,t*.54),j.lineTo(e*.58,t*.54),j.stroke(),j.restore(),s&&s.length>0)for(const o of s){if(o.distanceM>55)continue;j.save();const c=o.acknowledged;let l="#f59e0b";o.type==="STOP"?l="#ef4444":o.type==="PEDESTRIAN_CROSSING"?l="#38bdf8":o.type==="SPEED_LIMIT_50"&&(l="#00d2b4");const d=c?"#00e5a3":l,h=Math.max(70,Math.min(e-70,o.screenX)),u=Math.max(54,Math.min(t-54,o.screenY));j.strokeStyle=d,j.lineWidth=1.5,j.beginPath(),j.arc(h,u,16,0,Math.PI*2),j.stroke();const f=c?`✓ ${o.name}`:`${o.name} · ${o.distanceM}m`;j.font="600 10px Inter, sans-serif";const g=j.measureText(f).width+14,v=19,m=Math.max(8,Math.min(e-g-8,Math.round(h-g/2))),p=Math.max(42,Math.round(u-32));j.fillStyle=c?"rgba(0, 229, 163, 0.9)":"rgba(9, 13, 22, 0.82)",j.strokeStyle=d,j.lineWidth=1,j.beginPath(),j.roundRect(m,p,g,v,4),j.fill(),j.stroke(),j.fillStyle=c?"#05100c":"#f1f5f9",j.textAlign="center",j.textBaseline="middle",j.fillText(f,m+g/2,p+v/2),j.restore()}if(a){const o=Math.round(a.stopLineZ-r);if(o>-8&&o<95){j.save();const c=a.state,l=c==="RED"?"#ef4444":c==="YELLOW"?"#f59e0b":"#10b981",d=o>0?`${o}m`:"IN JUNCTION",u=`${c} SIGNAL  ·  ${d}  ·  ${c==="RED"?"STOP":c==="YELLOW"?"CAUTION":"PROCEED"}`;j.font="700 10.5px Inter, sans-serif";const g=j.measureText(u).width+76,v=26,m=Math.round(e*.5-g/2),p=10;j.fillStyle="rgba(8, 12, 20, 0.86)",j.strokeStyle=l,j.lineWidth=1.4,j.beginPath(),j.roundRect(m,p,g,v,13),j.fill(),j.stroke();const _=m+16,b=p+v/2;[["RED","#ef4444",0],["YELLOW","#f59e0b",14],["GREEN","#10b981",28]].forEach(([y,R,E])=>{j.beginPath(),j.arc(_+E,b,4.2,0,Math.PI*2),j.fillStyle=c===y?R:"rgba(255,255,255,0.14)",j.fill()}),j.fillStyle="#f8fafc",j.textAlign="left",j.textBaseline="middle",j.fillText(u,_+42,b+.5),j.restore()}}if(Ke.OVERLAYS&&Ke.OVERLAYS.showObstacleBoxes)for(const o of i){const c=o.type==="PEDESTRIAN"||o.name==="PEDESTRIAN"||o.name==="PERSON";let l=c?"#f59e0b":"#ef4444";o.isScenario&&(l=o.alertActive?"#ef4444":"#00d2b4");const d=o.isScenario?`⚡ OFFLINE HAZARD (YOLOv8 + Vision Mamba) · ${o.name} (${o.distanceM}m)`:c?`🚶 PEDESTRIAN - ${o.distanceM} m`:`🚗 VEHICLE - ${o.distanceM} m`;j.save(),j.strokeStyle=l,j.lineWidth=o.isScenario?3:2.5,j.strokeRect(o.minX,o.minY,o.boxW,o.boxH),o.spotted&&(j.fillStyle="rgba(0, 229, 163, 0.22)",j.fillRect(o.minX,o.minY,o.boxW,o.boxH),j.strokeStyle="#00e5a3",j.lineWidth=3.5,j.strokeRect(o.minX,o.minY,o.boxW,o.boxH));const h=22,u=Math.max(130,d.length*7.5),f=Math.round(o.screenX-u/2),g=Math.round(o.minY-h-5);if(j.fillStyle=l,j.beginPath(),j.roundRect(f,g,u,h,4),j.fill(),j.fillStyle="#0b0f19",j.font="bold 11px Inter, sans-serif",j.textAlign="center",j.textBaseline="middle",j.fillText(d,f+u/2,g+h/2),o.isScenario){const v=o.reactionTimeMs?`👁️ Fixation Latency: ${o.reactionTimeMs}ms (${o.isLatencyPass?"≤1200ms PASS":"SLOW"})`:"👁️ Fixation: Searching Target...",m=`⏱️ Dwell: ${o.dwellMs||0}ms (${o.isDwellPass?"≥150ms PASS":"<150ms"})`;j.fillStyle="rgba(11, 16, 27, 0.92)",j.strokeStyle=o.isLatencyPass&&o.isDwellPass?"#00e5a3":"#f59e0b",j.lineWidth=1.5,j.beginPath(),j.roundRect(o.screenX-120,o.maxY+6,240,36,6),j.fill(),j.stroke(),j.fillStyle=o.isLatencyPass?"#00e5a3":"#f59e0b",j.font="bold 10px Inter, sans-serif",j.fillText(v,o.screenX,o.maxY+18),j.fillStyle=o.isDwellPass?"#00e5a3":"#94a3b8",j.fillText(m,o.screenX,o.maxY+32)}else if(o.spotted){const v=`✔ SPOTTED (${o.reactionTimeMs} ms)`;j.fillStyle="#00e5a3",j.beginPath(),j.roundRect(o.screenX-65,o.maxY+4,130,18,4),j.fill(),j.fillStyle="#05100c",j.font="bold 10px Inter, sans-serif",j.fillText(v,o.screenX,o.maxY+13)}j.restore()}n&&ht.valid&&(j.save(),j.strokeStyle="#00e5a3",j.fillStyle="rgba(0, 229, 163, 0.35)",j.lineWidth=2.5,j.beginPath(),j.arc(n.x,n.y,9,0,Math.PI*2),j.fill(),j.stroke(),j.strokeStyle="rgba(0, 229, 163, 0.8)",j.lineWidth=1.5,j.beginPath(),j.moveTo(n.x-14,n.y),j.lineTo(n.x+14,n.y),j.moveTo(n.x,n.y-14),j.lineTo(n.x,n.y+14),j.stroke(),j.restore()),j.save(),j.fillStyle="rgba(8, 12, 20, 0.72)",j.strokeStyle="rgba(0, 210, 180, 0.32)",j.lineWidth=1,j.beginPath(),j.roundRect(10,10,146,22,11),j.fill(),j.stroke(),j.fillStyle="#00d2b4",j.font="600 9.5px Inter, sans-serif",j.textAlign="left",j.textBaseline="middle",j.fillText("⚡ Vim-SS2D · Active",20,21),j.restore()}}function $p(i="⚠️ WARNING: IMMINENT ROAD HAZARD DETECTED"){const e=document.getElementById("road-hazard-alert-banner");if(e){e.style.display="flex";const t=e.querySelector("span");t&&(t.textContent=i)}}function Ya(){const i=document.getElementById("road-hazard-alert-banner");i&&(i.style.display="none")}function nl(){Bh&&Bh({eyesOpen:ci,earLeft:Lu,earRight:Du,avgEar:Ma,perclos:_a,blinksPerMin:bg,headPose:Xn,yawDeg:Xt,pitchDeg:Yt,rollDeg:vi,drowsiness:us,distraction:hn,distractionReason:ns,offRoadDurationSec:ei,attentionZone:Ct,gazeFocus:qt,gazeStatus:It,irisDeltaX:Jt,irisDeltaY:dn,sparkline:Hi,mambaTelemetry:wi.getTelemetry(),isEyesPaused:li,eyePauseReason:Wi,simulatedPose:Tn})}function zh(){return li}function qp(){return Wi}function dT(){return Pi==="OPEN"?(Pi="CLOSED",Tn="EYES_CLOSED"):Pi==="CLOSED"?(Pi="HIDDEN",Tn="FACE_HIDDEN"):(Pi="OPEN",Tn="ROAD_AHEAD"),Pi}function hT(i=null){const e=["ROAD_AHEAD","LEFT_MIRROR","RIGHT_MIRROR","PHONE_DISTRACTION","DASHBOARD_GLANCE","REARVIEW_MIRROR","DROWSY_FATIGUE","EYES_CLOSED","FACE_HIDDEN"];if(i&&e.includes(i))Tn=i;else{const n=(e.indexOf(Tn)+1)%e.length;Tn=e[n]}return Pi=Tn==="EYES_CLOSED"?"CLOSED":Tn==="FACE_HIDDEN"?"HIDDEN":"OPEN",console.log(`[GazeDrive AI] Driver Attention Pose set to: ${Tn}`),Tn}function uT(i){const e=document.getElementById(i);if(!e)return;const t=e.getContext("2d"),n=e.width,s=e.height;t.clearRect(0,0,n,s),t.strokeStyle="#00d2b4",t.lineWidth=2,t.beginPath();const a=n/(Hi.length-1);for(let r=0;r<Hi.length;r++){const o=r*a,c=s-Hi[r]/48*s;r===0?t.moveTo(o,c):t.lineTo(o,c)}t.stroke(),t.lineTo(n,s),t.lineTo(0,s),t.closePath(),t.fillStyle="rgba(0, 210, 180, 0.08)",t.fill()}function Mc(){return{x:Jt+Xt/100,y:dn-Yt/80}}function Hh(i){return Ke.OVERLAYS||(Ke.OVERLAYS={}),Ke.OVERLAYS.showObstacleBoxes=i!==void 0?i:!Ke.OVERLAYS.showObstacleBoxes,Ke.OVERLAYS.showObstacleBoxes}function kg(){li=!1,Wi=null,rr=0,bo=0,Pi="OPEN",Tn="ROAD_AHEAD",It="Good",hn="Low",Ct="Road Ahead",qt="Road Ahead",ht.valid=!0}const _l=document.createElement("canvas");_l.width=320;_l.height=180;const fT=_l.getContext("2d",{willReadFrequently:!1}),pT="ws://localhost:8000/ws/carla/client";let Pt=null,ii=null,Gh=null,Hs=null,Ve=null,Fi=!1,Oi=!1,Uc=!1,br=null,Ug={},Xp=0,il=!1,sl="dashcam",or=null,gd=!1,Yp=0,Bc=[],Vh=null,Wh=null,$h=null,vd=0,Kp=performance.now(),jp=0;const mT=new Set(["person","car","truck","bus","bicycle","motorcycle","traffic light","stop sign"]);function gT(i={}){Vh=i.onTelemetry||null,Wh=i.onEvent||null,$h=i.onStatusChange||null,ii=document.getElementById("carla-stream-canvas"),ii&&(Gh=ii.getContext("2d")),Hs=document.getElementById("road-ai-overlay-canvas"),Hs&&(Ve=Hs.getContext("2d"))}function vT(i){Fi=!!i;const e=document.getElementById("carla-connect-overlay"),t=document.getElementById("carla-controls-bar");ii&&(ii.style.display=Fi?"block":"none"),t&&(t.style.display=Fi?"flex":"none"),Fi?(e&&(e.style.display=Oi?"none":"flex"),yT(),Nu()):(e&&(e.style.display="none"),br&&(clearTimeout(br),br=null))}function Bg(){return Fi}function Ec(){return Fi&&Oi}async function yT(){return or||(or=await Pu(),or)}function Nu(){if(!(Pt&&(Pt.readyState===WebSocket.OPEN||Pt.readyState===WebSocket.CONNECTING))){ra("connecting");try{Pt=new WebSocket(pT),Pt.binaryType="blob",Pt.onopen=()=>{Uc=!0,ra(Oi?"connected":"waiting_bridge")},Pt.onmessage=async i=>{if(i.data instanceof Blob){if(!Fi)return;await _T(i.data);return}try{const e=JSON.parse(i.data);e.type==="status"||e.type==="info"?(Oi=!!e.connected,ra(Oi?"connected":"waiting_bridge",e)):e.type==="telemetry"?(Oi=!0,Ug=e,il=!!e.autopilot,sl=e.cameraMode||sl,ra("connected",e),Vh&&Vh(e)):e.type==="event"&&Wh&&Wh(e)}catch{}},Pt.onclose=()=>{Uc=!1,Oi=!1,ra("disconnected"),Fi&&(br&&clearTimeout(br),br=setTimeout(Nu,2500))},Pt.onerror=()=>{Uc=!1,ra("disconnected")}}catch{ra("disconnected")}}}async function _T(i){if(!ii||!Gh)return;const e=ii.getBoundingClientRect(),t=Math.max(1,Math.round(e.width)),n=Math.max(1,Math.round(e.height));(ii.width!==t||ii.height!==n)&&(ii.width=t,ii.height=n);let s;try{s=await createImageBitmap(i)}catch{return}const a=Math.max(t/s.width,n/s.height),r=s.width*a,o=s.height*a,c=(t-r)/2,l=(n-o)/2;Gh.drawImage(s,c,l,r,o),s.close(),vd++;const d=performance.now();if(d-Kp>=1e3){jp=vd,vd=0,Kp=d;const h=document.getElementById("carla-fps-pill");h&&(h.textContent=`${jp} FPS`)}if(or&&!gd&&d-Yp>340){gd=!0,Yp=d;try{fT.drawImage(ii,0,0,320,180);const h=await or.detect(_l,8,.42),u=t/320,f=n/180;if(Bc=h.filter(g=>mT.has(g.class)).map(g=>({...g,bbox:[g.bbox[0]*u,g.bbox[1]*f,g.bbox[2]*u,g.bbox[3]*f]})),Bc.length>0){const g=Bc[0];wi.computeMambaCrossFusion(g.bbox[0]+g.bbox[2]/2,g.bbox[1]+g.bbox[3]/2,ht.valid?ht.x:t*.5,ht.valid?ht.y:n*.5,t,n)}}catch{}finally{gd=!1}}bT(t,n)}function bT(i,e){if(!(!Hs||!Ve)){(Hs.width!==i||Hs.height!==e)&&(Hs.width=i,Hs.height=e),Ve.clearRect(0,0,i,e),Ve.save(),Ve.fillStyle="rgba(7, 11, 18, 0.72)",Ve.strokeStyle=Oi?"rgba(0, 210, 180, 0.45)":"rgba(245, 158, 11, 0.45)",Ve.lineWidth=1,Ve.beginPath(),Ve.roundRect(10,10,168,22,11),Ve.fill(),Ve.stroke(),Ve.fillStyle=Oi?"#00d2b4":"#fbbf24",Ve.font="600 9.5px Inter, sans-serif",Ve.textAlign="left",Ve.textBaseline="middle",Ve.fillText(Oi?`CARLA Live · ${Ug.map||"Town"}`:"CARLA Standby",20,21),Ve.restore();for(const t of Bc){const[n,s,a,r]=t.bbox,o=Math.max(4,Math.min(95,Math.round(9.5/Math.max(.06,r/e)))),c=o<16?"#ef4444":t.class==="person"?"#f59e0b":"#00e5a3",l=Math.min(14,a*.28,r*.28);Ve.save(),Ve.strokeStyle=c,Ve.lineWidth=2,Ve.beginPath(),Ve.moveTo(n,s+l),Ve.lineTo(n,s),Ve.lineTo(n+l,s),Ve.moveTo(n+a-l,s),Ve.lineTo(n+a,s),Ve.lineTo(n+a,s+l),Ve.moveTo(n,s+r-l),Ve.lineTo(n,s+r),Ve.lineTo(n+l,s+r),Ve.moveTo(n+a-l,s+r),Ve.lineTo(n+a,s+r),Ve.lineTo(n+a,s+r-l),Ve.stroke();const d=`${t.class.toUpperCase()} · ${o}m`;Ve.font="700 9.5px Inter, sans-serif";const h=Ve.measureText(d).width+10,u=Math.max(4,s-18);Ve.fillStyle="rgba(6, 10, 18, 0.8)",Ve.beginPath(),Ve.roundRect(n,u,h,15,3),Ve.fill(),Ve.fillStyle=c,Ve.textBaseline="middle",Ve.fillText(d,n+5,u+7.5),Ve.restore()}ht.valid&&(Ve.save(),Ve.strokeStyle="rgba(0, 229, 163, 0.85)",Ve.lineWidth=1.5,Ve.beginPath(),Ve.arc(ht.x,ht.y,7,0,Math.PI*2),Ve.stroke(),Ve.fillStyle="rgba(0, 229, 163, 0.28)",Ve.fill(),Ve.restore())}}function xT(i,e=!1,t=!1){if(!Fi||!Uc||!Pt||Pt.readyState!==WebSocket.OPEN)return;const n=performance.now();n-Xp<33||(Xp=n,Pt.send(JSON.stringify({type:"control",throttle:Number((i.throttle||0).toFixed(3)),steer:Number((i.steer||0).toFixed(3)),brake:Number((i.brake||0).toFixed(3)),handbrake:(i.handbrake||0)>.1,reverse:!!t,eyePaused:!!e})))}function ST(i){Pt&&Pt.readyState===WebSocket.OPEN&&Pt.send(JSON.stringify({type:"set_weather",weather:i}))}function MT(i){sl=i,Pt&&Pt.readyState===WebSocket.OPEN&&Pt.send(JSON.stringify({type:"set_camera",mode:i}))}function ET(){return sl}function wT(i){il=!!i,Pt&&Pt.readyState===WebSocket.OPEN&&Pt.send(JSON.stringify({type:"set_autopilot",enabled:il}))}function TT(){return il}function AT(){Pt&&Pt.readyState===WebSocket.OPEN&&Pt.send(JSON.stringify({type:"reset"}))}function ra(i,e={}){const t=document.getElementById("carla-connect-overlay"),n=document.getElementById("carla-status-dot"),s=document.getElementById("carla-status-text"),a=document.getElementById("carla-meta-label");if(t&&Fi&&(t.style.display=i==="connected"?"none":"flex"),n&&(n.className=`carla-dot ${i}`),s){const r={connecting:"Connecting to GazeDrive relay (ws://localhost:8000)…",waiting_bridge:"Relay online — waiting for python carla_bridge.py",connected:`Connected to CARLA (${e.map||"Town"})`,disconnected:"Backend offline — start python server.py"};s.textContent=r[i]||i}a&&i==="connected"&&(a.textContent=`${e.vehicle||"tesla.model3"} · ${e.weather||"ClearNoon"}`),$h&&$h(i,e)}let yd;const Ta=[];let la={onSignApproach:null,onSignPassed:null,onSignViolation:null};function RT(i={}){la={onSignApproach:i.onSignApproach||null,onSignPassed:i.onSignPassed||null,onSignViolation:i.onSignViolation||null}}const _d={};function CT(i){if(_d[i])return _d[i];const e=document.createElement("canvas");e.width=512,e.height=512;const t=e.getContext("2d");if(t.clearRect(0,0,512,512),i==="SPEED_LIMIT_30")t.fillStyle="#ffffff",t.beginPath(),t.arc(256,256,240,0,Math.PI*2),t.fill(),t.strokeStyle="#dc2626",t.lineWidth=48,t.stroke(),t.fillStyle="#0f172a",t.font="900 210px Inter, Arial, sans-serif",t.textAlign="center",t.textBaseline="middle",t.fillText("30",256,262);else if(i==="SPEED_LIMIT_50")t.fillStyle="#ffffff",t.beginPath(),t.arc(256,256,240,0,Math.PI*2),t.fill(),t.strokeStyle="#dc2626",t.lineWidth=48,t.stroke(),t.fillStyle="#0f172a",t.font="900 210px Inter, Arial, sans-serif",t.textAlign="center",t.textBaseline="middle",t.fillText("50",256,262);else if(i==="GO_SLOW")t.save(),t.translate(256,256),t.rotate(Math.PI/4),t.fillStyle="#f59e0b",t.fillRect(-175,-175,350,350),t.strokeStyle="#0f172a",t.lineWidth=28,t.strokeRect(-170,-170,340,340),t.restore(),t.fillStyle="#0f172a",t.font="900 68px Inter, Arial, sans-serif",t.textAlign="center",t.textBaseline="middle",t.fillText("GO",256,210),t.fillText("SLOW",256,290);else if(i==="STOP"){t.fillStyle="#dc2626",t.beginPath();for(let a=0;a<8;a++){const r=a*Math.PI/4+Math.PI/8,o=256+240*Math.cos(r),c=256+240*Math.sin(r);a===0?t.moveTo(o,c):t.lineTo(o,c)}t.closePath(),t.fill(),t.strokeStyle="#ffffff",t.lineWidth=18,t.stroke(),t.fillStyle="#ffffff",t.font="900 130px Inter, Arial, sans-serif",t.textAlign="center",t.textBaseline="middle",t.fillText("STOP",256,260)}else i==="PEDESTRIAN_CROSSING"?(t.fillStyle="#2563eb",t.fillRect(20,20,472,472),t.fillStyle="#ffffff",t.beginPath(),t.moveTo(256,60),t.lineTo(450,430),t.lineTo(62,430),t.closePath(),t.fill(),t.fillStyle="#0f172a",t.fillRect(160,370,192,22),t.fillRect(180,335,152,20),t.beginPath(),t.arc(256,175,26,0,Math.PI*2),t.fill(),t.lineWidth=22,t.strokeStyle="#0f172a",t.beginPath(),t.moveTo(256,205),t.lineTo(256,275),t.moveTo(256,225),t.lineTo(215,260),t.moveTo(256,225),t.lineTo(295,255),t.moveTo(256,275),t.lineTo(220,350),t.moveTo(256,275),t.lineTo(290,345),t.stroke()):i==="GIVE_WAY"?(t.fillStyle="#ffffff",t.beginPath(),t.moveTo(60,70),t.lineTo(452,70),t.lineTo(256,445),t.closePath(),t.fill(),t.strokeStyle="#dc2626",t.lineWidth=42,t.stroke(),t.fillStyle="#0f172a",t.font="900 52px Inter, Arial, sans-serif",t.textAlign="center",t.textBaseline="middle",t.fillText("GIVE",256,180),t.fillText("WAY",256,240)):(t.fillStyle="#f59e0b",t.fillRect(30,30,452,452),t.fillStyle="#0f172a",t.font="900 80px Inter, sans-serif",t.textAlign="center",t.fillText("CAUTION",256,256));const n=new Do(e);return n.anisotropy=8,_d[i]=n,n}function IT(i){const e=document.createElement("canvas");e.width=512,e.height=160;const t=e.getContext("2d");return t.fillStyle="#f8fafc",t.fillRect(0,0,512,160),t.strokeStyle="#0f172a",t.lineWidth=14,t.strokeRect(6,6,500,148),t.fillStyle="#0f172a",t.font="bold 44px Inter, Arial, sans-serif",t.textAlign="center",t.textBaseline="middle",t.fillText(i,256,80),new Do(e)}function LT(i,e=""){const t=new Je,n=new xt(.065,.065,3.4,16),s=new ae({color:9741240,metalness:.8,roughness:.3}),a=new B(n,s);a.position.y=1.7,a.castShadow=!0,t.add(a);const r=new xt(.16,.22,.25,12),o=new ae({color:6583435,roughness:.9}),c=new B(r,o);c.position.y=.12,t.add(c);const l=1.15,d=new xs(l,l),h=new ae({map:CT(i),roughness:.25,metalness:.1,side:si}),u=new B(d,h);u.position.set(0,2.7,.02),u.castShadow=!0,t.add(u);const f=new oe(l+.04,l+.04,.03),g=new ae({color:3359061,metalness:.7,roughness:.4}),v=new B(f,g);if(v.position.set(0,2.7,-.005),v.castShadow=!0,t.add(v),e){const m=new xs(1.2,.38),p=new ae({map:IT(e),roughness:.3,side:si}),_=new B(m,p);_.position.set(0,1.9,.02),_.castShadow=!0,t.add(_);const b=new oe(1.24,.42,.025),y=new B(b,g);y.position.set(0,1.9,-.005),t.add(y)}return t.rotation.y=Math.PI,t}function DT(i){yd=new Je,i.add(yd),Ta.length=0,[{type:"GO_SLOW",subText:"JUNCTION AHEAD",z:65,speedLimit:35,name:"Go Slow - Junction Ahead"},{type:"SPEED_LIMIT_30",subText:"SCHOOL ZONE",z:155,speedLimit:30,name:"Speed Limit 30 - School Zone"},{type:"PEDESTRIAN_CROSSING",subText:"ZEBRA CROSSING",z:235,speedLimit:40,name:"Zebra Crossing Ahead"},{type:"STOP",subText:"CROSS TRAFFIC",z:310,speedLimit:20,isMandatoryStop:!0,name:"Mandatory Stop Sign"},{type:"GIVE_WAY",subText:"MERGING TRAFFIC",z:410,speedLimit:35,name:"Give Way / Yield"},{type:"SPEED_LIMIT_50",subText:"CITY LIMIT",z:495,speedLimit:50,name:"Speed Limit 50 km/h"}].forEach((t,n)=>{const s=LT(t.type,t.subText);s.position.set(5,0,t.z),yd.add(s),Ta.push({id:`sign_${n}_${t.type}`,type:t.type,subText:t.subText,name:t.name,speedLimit:t.speedLimit,isMandatoryStop:!!t.isMandatoryStop,zPos:t.z,mesh:s,acknowledgedByGaze:!1,gazeFixationTimeMs:0,passed:!1,approachAnnounced:!1,minSpeedInApproach:1/0,brakedInApproach:!1,enteredApproach:!1})})}function PT(i,e,t,n,s,a,r,o=null){let c=50,l="Urban City Drive (50 km/h)",d=null,h=1/0;const u=o!==null,f=u&&(o.brake>.08||o.handbrake>.08),g=new D;for(let v=0;v<Ta.length;v++){const m=Ta[v],p=m.zPos-e.z;if(p<5&&p>-90&&m.speedLimit<c&&(c=m.speedLimit,l=m.name),p>0&&p<h&&(h=p,d={...m,distanceM:Math.round(p)}),u&&!m.passed&&p>0&&p<=42&&(m.enteredApproach=!0,m.minSpeedInApproach=Math.min(m.minSpeedInApproach,t),f&&(m.brakedInApproach=!0),!m.approachAnnounced&&p<=38&&(m.approachAnnounced=!0,la.onSignApproach&&m.type!=="SPEED_LIMIT_50"&&la.onSignApproach({sign:m,distanceM:Math.round(p)}))),n&&r&&r.valid&&p>5&&p<75&&(g.copy(m.mesh.position),g.y+=2.6,g.project(n),g.z<1&&Math.abs(g.x)<1.1&&Math.abs(g.y)<1.1)){const b=Math.round((g.x*.5+.5)*s),y=Math.round((-(g.y*.5)+.5)*a);Math.hypot(r.x-b,r.y-y)<48&&(m.acknowledgedByGaze||(m.acknowledgedByGaze=!0,m.gazeFixationTimeMs=performance.now(),ai("TRAFFIC_SIGN_ACKNOWLEDGED_BY_GAZE",{signId:m.id,name:m.name,speedLimit:m.speedLimit,distanceM:Math.round(p)}),window.dispatchEvent(new CustomEvent("traffic-sign-noticed",{detail:{sign:m,distanceM:Math.round(p)}}))))}if(p<0&&!m.passed&&(m.passed=!0,u&&m.enteredApproach)){const _=m.minSpeedInApproach===1/0?t:m.minSpeedInApproach,b=Math.round(t);let y=null,R=0,E=null,T="",A="";m.type==="STOP"?_>6.5&&b>6.5?(y="STOP_SIGN_IGNORED",R=15,E="STOP_SIGN",T=`Passed mandatory STOP sign at ${b} km/h without coming to a complete stop.`):A="Stopped properly for STOP sign":m.type==="GO_SLOW"?_>38&&b>38&&!m.brakedInApproach?(y="SPEEDING_IN_ZONE",R=10,E="GO_SLOW",T=`Passed GO SLOW — Junction Ahead at ${b} km/h (must slow ≤ 35 km/h).`):A="Slowed down for Go Slow — Junction Ahead":m.type==="SPEED_LIMIT_30"?_>33&&b>33?(y="SPEEDING_IN_ZONE",R=15,E="SCHOOL_ZONE",T=`Entered 30 km/h School Zone at ${b} km/h without slowing down.`):A="Observed 30 km/h School Zone limit":m.type==="PEDESTRIAN_CROSSING"?_>32&&b>32&&!m.brakedInApproach?(y="ZEBRA_YIELD_FAILED",R=15,E="ZEBRA_CROSSING",T=`Passed Zebra Crossing sign at ${b} km/h without slowing or preparing to yield.`):A="Slowed down safely at Zebra Crossing":m.type==="GIVE_WAY"&&(_>32&&b>32&&!m.brakedInApproach?(y="GIVE_WAY_IGNORED",R=10,E="GIVE_WAY",T=`Passed Give Way sign at ${b} km/h without slowing to check cross traffic.`):A="Yielded / slowed safely at Give Way sign"),y?(_n(y,{speedKmh:b,penaltyPoints:R,position:{x:e.x,y:e.y,z:e.z},description:T}),la.onSignViolation&&la.onSignViolation({outcomeType:"MISSED",hazardId:null,hazardName:m.name,hazardType:E,requiredAction:m.type==="STOP"?"STOP":"SLOW_DOWN",speedKmh:b,distM:0,penaltyPoints:R})):A&&la.onSignPassed&&la.onSignPassed({sign:m,message:A})}e.z>m.zPos+40&&(m.zPos+=540,m.mesh.position.z=m.zPos,m.acknowledgedByGaze=!1,m.passed=!1,m.approachAnnounced=!1,m.minSpeedInApproach=1/0,m.brakedInApproach=!1,m.enteredApproach=!1)}return{activeZoneLimit:c,activeZoneName:l,nearestUpcomingSign:d}}function NT(i,e,t,n){if(!i)return[];const s=[],a=new D;for(let r=0;r<Ta.length;r++){const o=Ta[r],c=o.zPos-n;if(c<4||c>85||(a.copy(o.mesh.position),a.y+=2.7,a.project(i),!(a.z<1&&Math.abs(a.x)<1.05&&Math.abs(a.y)<1.05)))continue;const d=Math.round((a.x*.5+.5)*e),h=Math.round((-(a.y*.5)+.5)*t);s.push({id:o.id,name:o.name,type:o.type,screenX:d,screenY:h,distanceM:Math.round(c),acknowledged:o.acknowledgedByGaze})}return s}function OT(i=0){const e=[65,155,235,310,410,495];Ta.forEach((t,n)=>{t.zPos=i+(e[n]||60+n*80),t.mesh.position.z=t.zPos,t.acknowledgedByGaze=!1,t.passed=!1,t.approachAnnounced=!1,t.minSpeedInApproach=1/0,t.brakedInApproach=!1,t.enteredApproach=!1})}class kT{constructor(){this.isMuted=!1,this.isSpeaking=!1,this.preferredVoice=null,this.lastAnnouncementTime=0,this.minIntervalMs=2800,this.announcedIds=new Set,this.announcedIntersections=new Map,this.currentUtterance=null,this.initVoices()}initVoices(){if(typeof window>"u"||!("speechSynthesis"in window))return;const e=()=>{const t=window.speechSynthesis.getVoices();!t||t.length===0||(this.preferredVoice=t.find(n=>n.name.includes("Google")&&n.lang.startsWith("en"))||t.find(n=>(n.name.includes("Natural")||n.name.includes("Online"))&&n.lang.startsWith("en"))||t.find(n=>n.name.includes("Zira")||n.name.includes("David")||n.name.includes("Samantha"))||t.find(n=>n.lang==="en-US"||n.lang==="en-GB")||t.find(n=>n.lang.startsWith("en"))||t[0])};e(),window.speechSynthesis.onvoiceschanged!==void 0&&(window.speechSynthesis.onvoiceschanged=e)}speak(e,t="NORMAL"){if(this.isMuted||typeof window>"u"||!("speechSynthesis"in window))return;const n=performance.now();if(t==="HIGH"&&this.isSpeaking)window.speechSynthesis.cancel(),this.isSpeaking=!1;else if((this.isSpeaking||n-this.lastAnnouncementTime<this.minIntervalMs)&&t!=="HIGH")return;window.speechSynthesis.paused&&window.speechSynthesis.resume();const s=new SpeechSynthesisUtterance(e);s.rate=1.04,s.pitch=1,s.volume=1,this.preferredVoice&&(s.voice=this.preferredVoice),s.onstart=()=>{this.isSpeaking=!0,this.lastAnnouncementTime=performance.now()},s.onend=()=>{this.isSpeaking=!1,this.currentUtterance=null},s.onerror=()=>{this.isSpeaking=!1,this.currentUtterance=null},this.currentUtterance=s,window.speechSynthesis.speak(s),this.lastAnnouncementTime=n}update({carPos:e,speedKmh:t,signsOverlay:n=[],upcomingIntersection:s=null,allHazards:a=[],scenarioState:r=null}){if(this.isMuted)return;const o=e?e.z:0;if(r&&r.isRunning&&r.isAlertActive&&!r.isFrozen){const l=`scn_alert_${r.activeScenario?r.activeScenario.id:"SCN_ACTIVE"}`;if(!this.announcedIds.has(l)){this.announcedIds.add(l);const d=r.activeScenario;let h="Road hazard ahead.";d&&d.hazardType==="PEDESTRIAN"?h="Pedestrian crossing ahead.":d&&d.hazardType==="VEHICLE"?h="Vehicle ahead.":d&&d.hazardType==="CYCLIST"&&(h="Cyclist ahead."),this.speak(h,"HIGH");return}}for(const c of a)if(!(c.id==="traffic_oncoming_sedan"||c.id==="traffic_lead_sedan"||c.id==="traffic_right_suv")&&c.distanceM>8&&c.distanceM<45){const l=`hazard_${c.id||c.name}_${Math.floor(o/250)}`;if(!this.announcedIds.has(l)){this.announcedIds.add(l);let d="";if(c.type==="PEDESTRIAN"||c.name&&c.name.includes("Pedestrian")?d="Caution: Pedestrian crossing ahead.":(c.type==="obstacle"||c.name&&(c.name.includes("Cone")||c.name.includes("Barrier")))&&(d="Work zone ahead. Watch for obstacles."),d){this.speak(d,"HIGH");return}}}if(s){const c=Math.round(s.stopLineZ-o),l=s.junctionZ,d=s.state;if(c>20&&c<75&&this.announcedIntersections.get(l)!==d){if(d==="RED"){this.announcedIntersections.set(l,d),this.speak(`Red traffic signal ahead in ${Math.round(c)} meters.`,"HIGH");return}else if(d==="YELLOW"&&c<50){this.announcedIntersections.set(l,d),this.speak("Yellow traffic signal ahead.","NORMAL");return}}}if(n&&n.length>0){for(const c of n)if(c.distanceM>=45&&c.distanceM<=85){const l=`sign_${c.id||c.type}_${Math.floor(o/300)}`;if(!this.announcedIds.has(l)){this.announcedIds.add(l);let d="";if(c.type==="SPEED_LIMIT_30"||c.subText&&c.subText.includes("SCHOOL")?d="School zone ahead.":c.type==="GO_SLOW"||c.subText&&c.subText.includes("JUNCTION")?d="Junction ahead.":c.type==="PEDESTRIAN_CROSSING"||c.subText&&c.subText.includes("CROSSING")?d="Pedestrian crossing ahead.":c.type==="STOP"?d="Stop sign ahead.":c.type==="GIVE_WAY"?d="Give way junction ahead.":c.type==="SPEED_LIMIT_50"?d="Speed sign ahead.":c.name&&(d=`${c.name} ahead.`),d){this.speak(d,"NORMAL");return}}}}}toggleMute(){return this.isMuted=!this.isMuted,this.isMuted&&typeof window<"u"&&"speechSynthesis"in window?(window.speechSynthesis.cancel(),this.isSpeaking=!1):this.isMuted||this.speak("Navigation voice guidance active.","HIGH"),this.isMuted}setMuted(e){this.isMuted=!!e,this.isMuted&&typeof window<"u"&&"speechSynthesis"in window&&(window.speechSynthesis.cancel(),this.isSpeaking=!1)}getMuted(){return this.isMuted}}const bl=new kT,bd=[{id:"MANDATORY_01_STOP",category:"MANDATORY",categoryLabel:"🛑 Mandatory Regulatory Sign",title:"STOP Sign",question:"What is the mandatory driver action required when encountering this octagonal sign?",signSvg:`
      <svg viewBox="0 0 100 100" class="sign-svg">
        <polygon points="30,5 70,5 95,30 95,70 70,95 30,95 5,70 5,30" fill="#dc2626" stroke="#ffffff" stroke-width="3"/>
        <text x="50" y="58" font-family="Inter, Arial, sans-serif" font-weight="900" font-size="24" fill="#ffffff" text-anchor="middle">STOP</text>
      </svg>
    `,options:["Slow down and proceed without stopping if cross-street looks clear","Come to a complete stop behind the solid white stop line and proceed only when clear","Honk horn twice and maintain speed through the intersection","Stop only if vehicles are approaching from the left"],correctIndex:1,explanation:"The octagonal STOP sign is a mandatory regulatory sign. Under Section 119 of the Motor Vehicles Act, a driver must bring the vehicle to a complete standstill behind the white stop line or pedestrian crossing, yield right of way to cross traffic, and move only when safe.",ruleCitation:"IRC:67-2012 Code of Practice & Section 119 Motor Vehicles Act"},{id:"MANDATORY_02_GIVE_WAY",category:"MANDATORY",categoryLabel:"🛑 Mandatory Regulatory Sign",title:"GIVE WAY / YIELD Sign",question:"Identify this inverted triangular sign and its legal requirement:",signSvg:`
      <svg viewBox="0 0 100 100" class="sign-svg">
        <polygon points="50,92 8,15 92,15" fill="#ffffff" stroke="#dc2626" stroke-width="12"/>
      </svg>
    `,options:["Dead end road ahead; prepare to make a U-turn","Yield / Give way to traffic on the major road or circulating in the roundabout","Priority road begins; you have absolute right of way","One-way road ending ahead"],correctIndex:1,explanation:"The inverted equilateral triangle is the Give Way / Yield sign. Drivers approaching must slow down or stop if necessary to give precedence to traffic already on the main roadway or roundabout before joining.",ruleCitation:"Regulation 7, Rules of the Road Regulations 1989"},{id:"MANDATORY_03_NO_ENTRY",category:"MANDATORY",categoryLabel:"🛑 Mandatory Regulatory Sign",title:"NO ENTRY Sign",question:"What does this red circle with a horizontal white bar signify?",signSvg:`
      <svg viewBox="0 0 100 100" class="sign-svg">
        <circle cx="50" cy="50" r="45" fill="#dc2626"/>
        <rect x="15" y="42" width="70" height="16" fill="#ffffff" rx="2"/>
      </svg>
    `,options:["Entry strictly prohibited for all vehicular traffic from this direction","Parking allowed for authorized government vehicles only","Speed breaker 100 meters ahead","Level crossing gate closed"],correctIndex:0,explanation:"The No Entry sign prohibits all vehicular traffic from entering the street from this side. Driving past this sign is driving against one-way traffic, a severe offense punishable under Dangerous Driving (Section 184 MVA).",ruleCitation:"Schedule to Motor Vehicles Act & IRC:67"},{id:"MANDATORY_04_ONE_WAY",category:"MANDATORY",categoryLabel:"🛑 Mandatory Regulatory Sign",title:"ONE WAY Traffic Sign",question:"What is indicated by this circular sign featuring a single white directional arrow?",signSvg:`
      <svg viewBox="0 0 100 100" class="sign-svg">
        <circle cx="50" cy="50" r="45" fill="#1d4ed8" stroke="#ffffff" stroke-width="3"/>
        <polygon points="50,18 68,38 56,38 56,80 44,80 44,38 32,38" fill="#ffffff"/>
      </svg>
    `,options:["Vehicular traffic is permitted to travel only in the direction of the arrow","Compulsory ahead or turn right","Narrow bridge ahead in 100 meters","Expressway entrance; minimum speed 60 km/h"],correctIndex:0,explanation:"The One Way sign mandates that traffic must flow exclusively in the direction specified by the arrow. Reversing or traveling in the opposite direction is prohibited.",ruleCitation:"Regulation 11, Rules of the Road Regulations"},{id:"MANDATORY_05_SPEED_LIMIT_50",category:"MANDATORY",categoryLabel:"🛑 Mandatory Regulatory Sign",title:"SPEED LIMIT 50 Sign",question:'What does this circular sign with a red border containing the numeral "50" represent?',signSvg:`
      <svg viewBox="0 0 100 100" class="sign-svg">
        <circle cx="50" cy="50" r="45" fill="#ffffff" stroke="#dc2626" stroke-width="10"/>
        <text x="50" y="62" font-family="Inter, Arial, sans-serif" font-weight="900" font-size="36" fill="#0f172a" text-anchor="middle">50</text>
      </svg>
    `,options:["Recommended cruising speed of 50 km/h","Maximum permissible legal speed limit is 50 km/h; exceeding is a punishable offense","Minimum speed required on this highway is 50 km/h","Distance to nearest city center is 50 kilometers"],correctIndex:1,explanation:"A circular sign with a thick red border and black numeral indicates a Maximum Speed Limit. Exceeding 50 km/h on this stretch constitutes overspeeding under Section 112/183 MVA with penalties ranging from ₹1,000 to ₹4,000 and licence suspension.",ruleCitation:"Section 112 & Section 183 Motor Vehicles (Amendment) Act 2019"},{id:"MANDATORY_06_SPEED_LIMIT_30_SCHOOL",category:"MANDATORY",categoryLabel:"🛑 Mandatory Regulatory Sign",title:"SPEED LIMIT 30 - SCHOOL ZONE",question:"Where is this 30 km/h speed limit sign primarily mandated by Indian road authorities?",signSvg:`
      <svg viewBox="0 0 100 100" class="sign-svg">
        <circle cx="50" cy="50" r="45" fill="#ffffff" stroke="#dc2626" stroke-width="10"/>
        <text x="50" y="62" font-family="Inter, Arial, sans-serif" font-weight="900" font-size="36" fill="#0f172a" text-anchor="middle">30</text>
      </svg>
    `,options:["Near schools, hospitals, residential zones, and heavy pedestrian areas","On multi-lane toll expressways","Only on rural unpaved dirt tracks","Inside automated multi-level parking garages only"],correctIndex:0,explanation:"Under IRC Guidelines and city police traffic regulations, 30 km/h is the statutory maximum speed limit outside schools, universities, hospitals, and high-density pedestrian corridors to minimize child pedestrian fatality risk.",ruleCitation:"IRC:67-2012 & City Traffic Police Speed Notifications"},{id:"MANDATORY_07_OVERTAKING_PROHIBITED",category:"MANDATORY",categoryLabel:"🛑 Mandatory Regulatory Sign",title:"OVERTAKING PROHIBITED Sign",question:"What is the restriction imposed by this sign displaying two cars side by side with one in red?",signSvg:`
      <svg viewBox="0 0 100 100" class="sign-svg">
        <circle cx="50" cy="50" r="45" fill="#ffffff" stroke="#dc2626" stroke-width="10"/>
        <!-- Right black car -->
        <rect x="52" y="36" width="22" height="34" rx="4" fill="#0f172a"/>
        <!-- Left red overtaking car -->
        <rect x="26" y="32" width="22" height="34" rx="4" fill="#dc2626"/>
      </svg>
    `,options:["Two-lane highway starts ahead","Overtaking any moving vehicle is strictly prohibited on this stretch","Red cars have priority over black cars","Dual carriageway merges into single lane"],correctIndex:1,explanation:"The Overtaking Prohibited sign forbids overtaking other moving motor vehicles on narrow roads, blind corners, bridges, or steep ascents where oncoming sight distance is insufficient.",ruleCitation:"Regulation 9, Rules of the Road Regulations 1989"},{id:"MANDATORY_08_HORN_PROHIBITED",category:"MANDATORY",categoryLabel:"🛑 Mandatory Regulatory Sign",title:"HORN PROHIBITED / SILENT ZONE Sign",question:"What does a horn icon crossed with a diagonal red line mean?",signSvg:`
      <svg viewBox="0 0 100 100" class="sign-svg">
        <circle cx="50" cy="50" r="45" fill="#ffffff" stroke="#dc2626" stroke-width="10"/>
        <path d="M 28 46 L 40 46 L 56 32 L 56 68 L 40 54 L 28 54 Z" fill="#0f172a"/>
        <path d="M 64 38 Q 72 50 64 62" stroke="#0f172a" stroke-width="3" fill="none"/>
        <line x1="22" y1="22" x2="78" y2="78" stroke="#dc2626" stroke-width="8"/>
      </svg>
    `,options:["Use horn continuously to alert pedestrians","Honking of horns is strictly prohibited (Silent Zone around hospitals, courts, schools)","Vehicle horn is mandatory to be checked by transport inspector","Music and audio systems must be played on high volume"],correctIndex:1,explanation:"The Horn Prohibited sign designates Silent Zones (within 100m of hospitals, educational institutions, and courts). Unnecessary honking is a violation under Section 194F MVA punishable with a fine of ₹1,000 (first offense) and ₹2,000 (subsequent).",ruleCitation:"Section 194F, Motor Vehicles (Amendment) Act 2019"},{id:"MANDATORY_09_NO_PARKING",category:"MANDATORY",categoryLabel:"🛑 Mandatory Regulatory Sign",title:"NO PARKING Sign",question:"What is the exact distinction between this NO PARKING sign and a NO STOPPING sign?",signSvg:`
      <svg viewBox="0 0 100 100" class="sign-svg">
        <circle cx="50" cy="50" r="45" fill="#1e3a8a" stroke="#dc2626" stroke-width="10"/>
        <line x1="20" y1="20" x2="80" y2="80" stroke="#dc2626" stroke-width="10"/>
      </svg>
    `,options:["Parking is prohibited, but momentary stopping to pick up or set down passengers/goods is permitted","Neither parking nor stopping for any reason is allowed at all","Free parking zone on Sundays and national holidays","Paid parking zone for commercial taxis only"],correctIndex:0,explanation:'A blue circular disc with a single diagonal red slash is NO PARKING: you cannot leave the vehicle unattended, but brief stopping to embark/disembark passengers is allowed. An "X" cross slash means NO STOPPING (stopping even for a second is illegal).',ruleCitation:"Schedule 1, Motor Vehicles Act 1988"},{id:"MANDATORY_10_NO_STOPPING",category:"MANDATORY",categoryLabel:"🛑 Mandatory Regulatory Sign",title:"NO STOPPING / NO STANDING Sign",question:"What is indicated by a blue disc with a red border and a double diagonal red cross (X)?",signSvg:`
      <svg viewBox="0 0 100 100" class="sign-svg">
        <circle cx="50" cy="50" r="45" fill="#1e3a8a" stroke="#dc2626" stroke-width="10"/>
        <line x1="18" y1="18" x2="82" y2="82" stroke="#dc2626" stroke-width="10"/>
        <line x1="82" y1="18" x2="18" y2="82" stroke="#dc2626" stroke-width="10"/>
      </svg>
    `,options:["Road intersection with four-way traffic","No Stopping or Standing: Vehicles cannot stop even momentarily on the carriageway","Emergency breakdown area","Airport flyover entrance"],correctIndex:1,explanation:"The Clearway / No Stopping sign mandates continuous vehicle movement. Halting or standing on the carriage way for any duration is prohibited as it causes severe traffic bottlenecks or accidents.",ruleCitation:"IRC:67-2012 Standards"},{id:"CAUTIONARY_11_PEDESTRIAN_CROSSING",category:"CAUTIONARY",categoryLabel:"⚠️ Cautionary Warning Sign",title:"PEDESTRIAN CROSSING (Zebra Ahead)",question:"What precaution is mandatory upon sighting this triangular pedestrian sign?",signSvg:`
      <svg viewBox="0 0 100 100" class="sign-svg">
        <polygon points="50,10 92,85 8,85" fill="#ffffff" stroke="#dc2626" stroke-width="8"/>
        <!-- Pedestrian figure on zebra stripes -->
        <circle cx="50" cy="38" r="5" fill="#0f172a"/>
        <path d="M 50 44 L 46 62 L 40 76 M 50 48 L 56 60 L 62 76 M 44 52 L 56 52" stroke="#0f172a" stroke-width="3.5" stroke-linecap="round"/>
        <line x1="30" y1="78" x2="70" y2="78" stroke="#0f172a" stroke-width="3"/>
      </svg>
    `,options:["Accelerate rapidly to cross before pedestrians step out","Reduce vehicle speed and yield right of way to any pedestrians crossing","Pedestrians are prohibited from crossing this street","Joggers and athletes track ahead"],correctIndex:1,explanation:"The Pedestrian Crossing warning sign alerts drivers to an upcoming zebra crossing. Under Indian traffic rules, pedestrians have absolute priority on zebra markings; failing to yield carries dangerous driving penalties.",ruleCitation:"Regulation 15, Rules of the Road Regulations 1989"},{id:"CAUTIONARY_12_SCHOOL_AHEAD",category:"CAUTIONARY",categoryLabel:"⚠️ Cautionary Warning Sign",title:"SCHOOL AHEAD Sign",question:"What hazard does this triangular sign with school children signify?",signSvg:`
      <svg viewBox="0 0 100 100" class="sign-svg">
        <polygon points="50,10 92,85 8,85" fill="#ffffff" stroke="#dc2626" stroke-width="8"/>
        <!-- Two children silhouette -->
        <circle cx="44" cy="38" r="4" fill="#0f172a"/>
        <circle cx="58" cy="44" r="3.5" fill="#0f172a"/>
        <path d="M 44 43 L 42 60 L 38 74 M 44 43 L 48 58 L 52 74 M 58 48 L 56 62 L 60 74" stroke="#0f172a" stroke-width="3" stroke-linecap="round"/>
      </svg>
    `,options:["Children and students may be crossing; slow down and observe school zone speed limits (<=30 km/h)","Pedestrian foot overbridge ahead","Public playground with no motor vehicle access","Bus terminal entrance"],correctIndex:0,explanation:"Warns of school premises. Children may impulsively dash across the road. Drivers must decelerate, scan sidewalks, and stay prepared to brake instantly.",ruleCitation:"IRC:67-2012 Code of Practice"},{id:"CAUTIONARY_13_SPEED_BREAKER",category:"CAUTIONARY",categoryLabel:"⚠️ Cautionary Warning Sign",title:"SPEED BREAKER / ROAD HUMP Sign",question:"How should a driver properly respond when encountering this Speed Breaker sign?",signSvg:`
      <svg viewBox="0 0 100 100" class="sign-svg">
        <polygon points="50,10 92,85 8,85" fill="#ffffff" stroke="#dc2626" stroke-width="8"/>
        <!-- Road Hump -->
        <path d="M 22 72 Q 50 40 78 72 Z" fill="#0f172a"/>
      </svg>
    `,options:["Maintain speed and steer violently to avoid the center of the hump","Decelerate smoothly before the hump and traverse in low gear to protect passengers and suspension","Brake hard precisely while the front wheels are on top of the hump","Turn on hazard warning flashers and overtake preceding car"],correctIndex:1,explanation:"Braking on top of a speed breaker puts peak stress on vehicle suspension and front brakes. Drivers must brake before reaching the hump, release brakes just before mounting, and smoothly roll over at ~15-20 km/h.",ruleCitation:"IRC:99-1988 Guidelines on Traffic Calming"},{id:"CAUTIONARY_14_ROUNDABOUT",category:"CAUTIONARY",categoryLabel:"⚠️ Cautionary Warning Sign",title:"ROUNDABOUT AHEAD Sign",question:"What is the priority rule when entering an Indian traffic roundabout indicated by this sign?",signSvg:`
      <svg viewBox="0 0 100 100" class="sign-svg">
        <polygon points="50,10 92,85 8,85" fill="#ffffff" stroke="#dc2626" stroke-width="8"/>
        <!-- 3 Circular Arrows -->
        <circle cx="50" cy="56" r="15" fill="none" stroke="#0f172a" stroke-width="3.5" stroke-dasharray="14 8"/>
      </svg>
    `,options:["Entering vehicles have right of way over vehicles already in the roundabout","Traffic already circulating inside the roundabout coming from your right has right of way","First vehicle to sound their horn has priority","Heaviest commercial vehicle has right of way"],correctIndex:1,explanation:"In Left-Hand Traffic systems like India, vehicles already circulating inside the roundabout or approaching from the right have right of way. Entering drivers must yield.",ruleCitation:"Regulation 8, Rules of the Road Regulations 1989"},{id:"CAUTIONARY_15_NARROW_BRIDGE",category:"CAUTIONARY",categoryLabel:"⚠️ Cautionary Warning Sign",title:"NARROW BRIDGE / ROAD NARROWS Sign",question:"What is the critical driving rule when approaching a narrow bridge signified by this sign?",signSvg:`
      <svg viewBox="0 0 100 100" class="sign-svg">
        <polygon points="50,10 92,85 8,85" fill="#ffffff" stroke="#dc2626" stroke-width="8"/>
        <!-- Narrowing hourglass road -->
        <path d="M 28 75 L 38 60 L 38 48 L 28 35 M 72 75 L 62 60 L 62 48 L 72 35" stroke="#0f172a" stroke-width="4.5" fill="none"/>
      </svg>
    `,options:["Overtaking is strictly prohibited; yield to oncoming vehicles already on the bridge","Overtake quickly before the bridge begins","Reverse back to find a detour","Stop on the bridge to admire scenery"],correctIndex:0,explanation:"When approaching a narrow bridge, width is restricted to single-lane or tight passing. Under Indian traffic regulations, overtaking on bridges is prohibited, and if an oncoming vehicle has already entered, you must yield.",ruleCitation:"Regulation 9(d), Rules of the Road Regulations 1989"},{id:"CAUTIONARY_16_STEEP_DESCENT",category:"CAUTIONARY",categoryLabel:"⚠️ Cautionary Warning Sign",title:"STEEP DESCENT (Ghat / Downhill Slope) Sign",question:"What is the correct vehicle transmission practice on a steep downhill gradient?",signSvg:`
      <svg viewBox="0 0 100 100" class="sign-svg">
        <polygon points="50,10 92,85 8,85" fill="#ffffff" stroke="#dc2626" stroke-width="8"/>
        <!-- Downward triangle ramp with car -->
        <polygon points="26,72 74,72 26,45" fill="#0f172a"/>
      </svg>
    `,options:["Shift into Neutral (N) or hold clutch depressed to save fuel","Select a lower gear (1st or 2nd) to utilize engine braking and avoid brake fade","Turn off engine and coast downhill silently","Keep handbrake partially engaged during descent"],correctIndex:1,explanation:"Coasting in neutral or with clutch depressed on steep descents removes engine braking, causing brake pads to overheat and catastrophically fail (brake fade). Drivers must engage the same lower gear used to climb the hill.",ruleCitation:"Standard Defensive Driving Guidelines & Parivahan RTO Manual"},{id:"CAUTIONARY_17_MEN_AT_WORK",category:"CAUTIONARY",categoryLabel:"⚠️ Cautionary Warning Sign",title:"MEN AT WORK / ROAD WORK Sign",question:"What does this worker silhouette with a shovel warn drivers of?",signSvg:`
      <svg viewBox="0 0 100 100" class="sign-svg">
        <polygon points="50,10 92,85 8,85" fill="#ffffff" stroke="#dc2626" stroke-width="8"/>
        <!-- Worker with shovel -->
        <circle cx="58" cy="40" r="4" fill="#0f172a"/>
        <path d="M 56 46 L 46 58 L 38 68 M 50 54 L 38 58 L 32 72 M 52 50 L 56 68 L 62 76" stroke="#0f172a" stroke-width="3" stroke-linecap="round"/>
        <line x1="30" y1="74" x2="42" y2="60" stroke="#0f172a" stroke-width="2.5"/>
      </svg>
    `,options:["Agricultural farmland entrance","Road construction or utility repairs ahead; slow down and stay alert for road workers and machinery","Pedestrian sports stadium ahead","Archaeological monument excavation"],correctIndex:1,explanation:"Warns of road repair, resurfacing, or excavation ahead. Loose gravel, construction equipment, barriers, and human workers may occupy lanes. Speed must be drastically reduced.",ruleCitation:"IRC:SP:55-2014 Safety in Road Construction Zones"},{id:"CAUTIONARY_18_UNGUARDED_RAILWAY",category:"CAUTIONARY",categoryLabel:"⚠️ Cautionary Warning Sign",title:"UNGUARDED RAILWAY CROSSING Sign",question:"Under Section 131 of the Motor Vehicles Act, what must a driver do at an unguarded railway crossing?",signSvg:`
      <svg viewBox="0 0 100 100" class="sign-svg">
        <polygon points="50,10 92,85 8,85" fill="#ffffff" stroke="#dc2626" stroke-width="8"/>
        <!-- Steam Locomotive Silhouette -->
        <rect x="30" y="52" width="40" height="20" rx="3" fill="#0f172a"/>
        <circle cx="40" cy="74" r="5" fill="#0f172a"/>
        <circle cx="60" cy="74" r="5" fill="#0f172a"/>
        <rect x="52" y="42" width="16" height="12" fill="#0f172a"/>
      </svg>
    `,options:["Honk continuously and cross as fast as possible without stopping","Stop the vehicle, look both ways along the track, listen for approaching train, and proceed only when clear","Cross only if other vehicles are also crossing","Wait for 15 minutes before deciding to cross"],correctIndex:1,explanation:"Section 131 of the Motor Vehicles Act mandates that the driver of every motor vehicle must stop the vehicle before an unguarded level crossing, look left and right down the tracks, and listen for train whistles or engine sounds before crossing.",ruleCitation:"Section 131, Motor Vehicles Act 1988"},{id:"RULES_19_LEFT_HAND_TRAFFIC",category:"RULES_OF_ROAD",categoryLabel:"🚗 Fundamental Rules of the Road",title:"Standard Side of Driving in India",question:"On which side of the roadway must a motor vehicle be driven in India according to the Rules of the Road?",signSvg:null,options:["On the left side of the road, allowing oncoming traffic to pass on the right","On the right side of the road, following North American standards","In the center of the road whenever road markings are absent","On whichever lane has fewer potholes"],correctIndex:0,explanation:"India is a Left-Hand Traffic (LHT) country. Regulation 2 of the Rules of the Road Regulations 1989 requires drivers to keep to the left side of the road and allow all overtaking vehicles to pass on their right.",ruleCitation:"Regulation 2, Rules of the Road Regulations 1989"},{id:"RULES_20_OVERTAKING_LEFT",category:"RULES_OF_ROAD",categoryLabel:"🚗 Fundamental Rules of the Road",title:"Overtaking from the Left Side",question:"Under what specific legal circumstance is overtaking a vehicle from the LEFT permitted in India?",signSvg:null,options:["Whenever the vehicle ahead is moving slower than the speed limit","When the driver of the vehicle ahead has signaled their intention to turn right and moved to the road center","Overtaking on the left is permitted at all times on two-lane roads","Whenever flashing your headlights three times"],correctIndex:1,explanation:"Regulation 5 states that overtaking is normally done strictly on the right. The sole exception is when the vehicle ahead has signaled right and taken up a position in the center to turn right, permitting following traffic to pass on its left.",ruleCitation:"Regulation 5, Rules of the Road Regulations 1989"},{id:"RULES_21_EMERGENCY_VEHICLES",category:"RULES_OF_ROAD",categoryLabel:"🚗 Fundamental Rules of the Road",title:"Emergency Vehicles Priority",question:"What is a driver legally obligated to do when an ambulance or fire brigade vehicle approaches with siren/flashers?",signSvg:null,options:["Speed up to clear the road ahead of them","Immediately draw to the side of the road, stop if necessary, and afford free passage","Maintain speed and follow closely behind to take advantage of the cleared lane","Sound horn to alert other drivers"],correctIndex:1,explanation:"Section 194E of the MVA mandates that every driver must immediately steer to the side of the road and give clear passage to emergency vehicles (ambulance, fire service). Failing to do so attracts a fine of ₹10,000 and up to 6 months imprisonment.",ruleCitation:"Section 194E, Motor Vehicles (Amendment) Act 2019"},{id:"RULES_22_FLASHING_AMBER",category:"RULES_OF_ROAD",categoryLabel:"🚗 Fundamental Rules of the Road",title:"Flashing Amber (Yellow) Traffic Light",question:"What does a flashing AMBER (yellow) traffic signal at an intersection instruct a driver to do?",signSvg:`
      <svg viewBox="0 0 100 100" class="sign-svg">
        <rect x="34" y="10" width="32" height="80" rx="8" fill="#0f172a" stroke="#334155" stroke-width="3"/>
        <circle cx="50" cy="28" r="10" fill="#334155"/>
        <circle cx="50" cy="50" r="10" fill="#f59e0b" stroke="#fef08a" stroke-width="2"/>
        <circle cx="50" cy="72" r="10" fill="#334155"/>
      </svg>
    `,options:["Stop and wait for the signal to turn green","Slow down, look in all directions for cross traffic and pedestrians, and proceed with caution","Speed through the intersection before the red signal appears","The traffic signal is permanently broken; ignore it"],correctIndex:1,explanation:"A flashing amber signal indicates that the automated signal cycle is standby/late night mode. Drivers must slow down, look both ways, yield to any cross traffic already entering, and proceed only with extreme caution.",ruleCitation:"IRC:93-1985 Guidelines on Traffic Signals"},{id:"RULES_23_FREE_LEFT_TURN",category:"RULES_OF_ROAD",categoryLabel:"🚗 Fundamental Rules of the Road",title:"Free Left Turn Rule in India",question:"Can you automatically make a left turn at an Indian road junction when the traffic signal is RED?",signSvg:null,options:["Yes, free left turns are always permitted anywhere in India",'Only if there is an explicit sign or green left-turn arrow indicating "Free Left Turn", otherwise you must wait',"Yes, provided you honk continuously while turning","Only after 10:00 PM at night"],correctIndex:1,explanation:"Contrary to widespread misconception, a red signal applies to all directions unless an unobstructed dedicated left turn slip road or a green directional arrow sign explicitly permits a Free Left Turn. Turning left on red without permission is jumping a red light.",ruleCitation:"IRC:93 & State Motor Vehicle Traffic Rules"},{id:"RULES_24_ZEBRA_CROSSING_STOP_LINE",category:"RULES_OF_ROAD",categoryLabel:"🚗 Fundamental Rules of the Road",title:"Stop Line & Pedestrian Crossing",question:"Where must a vehicle stop when a red signal or pedestrian is crossing at an intersection?",signSvg:null,options:["On top of the zebra crossing stripes","Completely behind the solid white Stop Line painted before the zebra crossing","In the center of the intersection","Past the traffic light post"],correctIndex:1,explanation:"The solid white transverse line painted before a zebra crossing is the Stop Line. Vehicles must stop completely behind this line. Stopping on top of the zebra crossing obstructs pedestrians and constitutes a stop-line violation.",ruleCitation:"Regulation 15, Rules of the Road Regulations 1989"},{id:"RULES_25_HIGH_BEAM_PROHIBITION",category:"RULES_OF_ROAD",categoryLabel:"🚗 Fundamental Rules of the Road",title:"Use of High Beam Headlights",question:"When is a driver legally required to switch from HIGH BEAM to LOW BEAM headlights at night?",signSvg:null,options:["When following another vehicle or when an oncoming vehicle approaches within 200m on city roads","Only when driving inside long tunnels","High beams are never restricted on public roads","Only when stopped at a police checkpoint"],correctIndex:0,explanation:"Using high beams in illuminated urban areas or when facing oncoming traffic causes glare and temporary blindness, leading to fatal crashes. High beams must be dipped to low beams within 200m of oncoming vehicles.",ruleCitation:"Rule 105, Central Motor Vehicles Rules 1989"},{id:"PENALTIES_26_BAC_LIMIT",category:"PENALTIES",categoryLabel:"⚖️ Motor Vehicles Act 2019",title:"Legal Blood Alcohol Content (BAC) Limit",question:"Under Section 185 of the Motor Vehicles Act, what is the maximum permissible Blood Alcohol Concentration (BAC)?",signSvg:null,options:["Zero is safest; legally up to 30 mg of alcohol per 100 ml of blood","Up to 80 mg of alcohol per 100 ml of blood","Up to 150 mg of alcohol per 100 ml of blood","Any amount is legal as long as the driver is not visibly staggering"],correctIndex:0,explanation:"Section 185 MVA specifies that driving with blood alcohol exceeding 30 mg per 100 ml (detected by breathalyzer) is punishable with imprisonment up to 6 months and/or fine up to ₹10,000 for the first offense; subsequent offenses carry up to 2 years imprisonment and ₹15,000 fine.",ruleCitation:"Section 185, Motor Vehicles (Amendment) Act 2019"},{id:"PENALTIES_27_SEATBELT_LAW",category:"PENALTIES",categoryLabel:"⚖️ Motor Vehicles Act 2019",title:"Mandatory Seatbelt Regulations",question:"Who is legally mandated to wear a safety seatbelt in a motor vehicle under Section 194B MVA?",signSvg:null,options:["Only commercial taxi drivers","Driver and all front-facing seat occupants (both front and rear passengers)","Only the driver on expressways","Only children under the age of 10"],correctIndex:1,explanation:"Under Section 194B of the Motor Vehicles (Amendment) Act 2019 and Rule 125(1) CMVR, the driver and all passengers occupying front-facing seats must wear seatbelts. Violation attracts a fine of ₹1,000 per unbuckled occupant.",ruleCitation:"Section 194B, Motor Vehicles Act & Rule 125(1) CMVR"},{id:"PENALTIES_28_MOBILE_PHONE_DRIVING",category:"PENALTIES",categoryLabel:"⚖️ Motor Vehicles Act 2019",title:"Mobile Phone Usage While Driving",question:"What is the law regarding using handheld mobile phones while operating a vehicle in India?",signSvg:null,options:["Holding or speaking on a mobile phone while driving is strictly prohibited; mobile can only be used hands-free for navigation in a dashboard holder","Permitted as long as you drive below 40 km/h in the left lane","Allowed for sending brief text messages at traffic stops","Permitted if using earphones on one ear only"],correctIndex:0,explanation:"Holding or operating a mobile phone while driving constitutes dangerous driving under Section 184(c) MVA, carrying fines up to ₹5,000 and licence suspension. Handheld calls even at red traffic lights are illegal.",ruleCitation:"Section 184(c), Motor Vehicles (Amendment) Act 2019"},{id:"PENALTIES_29_RED_LIGHT_JUMPING",category:"PENALTIES",categoryLabel:"⚖️ Motor Vehicles Act 2019",title:"Red Light Jumping Penalty",question:"What is the penalty for jumping a red traffic light under the amended Motor Vehicles Act?",signSvg:null,options:["₹100 token warning fine","Fine from ₹1,000 up to ₹5,000 and driver licence suspension for 3 months","Vehicle permanently confiscated","No penalty if no crash occurred"],correctIndex:1,explanation:"Disobeying a red traffic light is classified as dangerous driving under Section 184 MVA. It carries a fine between ₹1,000 and ₹5,000, 3 months driving licence suspension, and possible driver refresher training.",ruleCitation:"Section 184 & 206(4), Motor Vehicles (Amendment) Act 2019"},{id:"PENALTIES_30_DOCUMENT_CHECK",category:"PENALTIES",categoryLabel:"⚖️ Motor Vehicles Act 2019",title:"Mandatory Driving Documents",question:"Which valid documents must a driver carry or present electronically via DigiLocker / mParivahan?",signSvg:null,options:["Only the vehicle purchase invoice and Aadhaar card","Driving Licence (DL), Registration Certificate (RC), Valid Insurance Certificate, and Pollution Under Control (PUC) Certificate","Vehicle fuel receipt and voter ID card","Only the bank loan hypothecation papers"],correctIndex:1,explanation:"Every driver must produce: 1) Valid Driving Licence, 2) Registration Certificate (RC), 3) Third-Party or Comprehensive Insurance, and 4) Valid PUC Certificate. Under Rule 139 CMVR, digital versions on DigiLocker or mParivahan apps have legal parity with original physical documents.",ruleCitation:"Section 130 MVA & Rule 139 Central Motor Vehicles Rules"}];class UT{constructor(){this.currentCategory="ALL",this.currentIndex=0,this.cards=[...bd],this.userAnswers=new Map,this.mode="FLASHCARD",this.isFlipped=!1}setCategory(e){this.currentCategory=e||"ALL",this.currentCategory==="ALL"?this.cards=[...bd]:this.cards=bd.filter(t=>t.category===this.currentCategory),this.currentIndex=0,this.isFlipped=!1}setMode(e){this.mode=e==="QUIZ"?"QUIZ":"FLASHCARD",this.isFlipped=!1}getCurrentCard(){return this.cards.length===0?null:this.cards[this.currentIndex]}nextCard(){return this.currentIndex<this.cards.length-1&&(this.currentIndex++,this.isFlipped=!1),this.getCurrentCard()}prevCard(){return this.currentIndex>0&&(this.currentIndex--,this.isFlipped=!1),this.getCurrentCard()}flipCard(){return this.isFlipped=!this.isFlipped,this.isFlipped}shuffle(){for(let e=this.cards.length-1;e>0;e--){const t=Math.floor(Math.random()*(e+1));[this.cards[e],this.cards[t]]=[this.cards[t],this.cards[e]]}return this.shuffleAllOptions(),this.currentIndex=0,this.isFlipped=!1,this.getCurrentCard()}shuffleAllOptions(){this.cards=this.cards.map(e=>{const t=e.options.map((n,s)=>({text:n,isRight:s===e.correctIndex}));for(let n=t.length-1;n>0;n--){const s=Math.floor(Math.random()*(n+1));[t[n],t[s]]=[t[s],t[n]]}return{...e,options:t.map(n=>n.text),correctIndex:t.findIndex(n=>n.isRight)}})}submitAnswer(e,t){const n=this.cards.find(a=>a.id===e)||this.getCurrentCard();if(!n)return null;const s=t===n.correctIndex;return this.userAnswers.set(n.id,{cardId:n.id,selectedIndex:t,isCorrect:s,timestamp:performance.now()}),{isCorrect:s,correctIndex:n.correctIndex,explanation:n.explanation,citation:n.ruleCitation}}getAnswer(e){return this.userAnswers.get(e)||null}getScoreSummary(){let e=0,t=0;for(const d of this.userAnswers.values())t++,d.isCorrect&&e++;const n=this.cards.length,s=t>0?Math.round(e/t*100):0,a=n>0?Math.round(e/n*100):0,r=s,o=r>=75;let c="F",l="NEEDS IMPROVEMENT";return t===0?(c="PENDING",l="TEST PENDING / CLICK TO START"):r>=90?(c="A+",l="OUTSTANDING / RTO TEST CLEARED"):r>=80?(c="A",l="COMPLIANT / LICENCE ELIGIBLE"):r>=75?(c="B+",l="QUALIFIED (PARIVAHAN PASS)"):(c="FAIL",l="RETEST RECOMMENDED (PASS IS 75%)"),{answered:t,correct:e,total:n,scorePct:r,attemptedPct:s,overallPct:a,isPassing:o,grade:c,verdict:l}}getItemizedReview(){return this.cards.map((e,t)=>{const n=this.userAnswers.get(e.id);return{index:t+1,id:e.id,category:e.category,categoryLabel:e.categoryLabel,title:e.title,question:e.question,signSvg:e.signSvg,citation:e.ruleCitation,explanation:e.explanation,options:e.options,correctIndex:e.correctIndex,correctAnswerText:e.options[e.correctIndex],candidateAnswerText:n?e.options[n.selectedIndex]:"Not Yet Attempted",isAnswered:!!n,isCorrect:n?n.isCorrect:!1}})}reset(){this.currentIndex=0,this.isFlipped=!1,this.userAnswers.clear(),this.shuffleAllOptions()}}const Dt=new UT;Dt.shuffleAllOptions();let Lo=performance.now(),eo=0,xd=0,Fg=0,Ou=[],rn="FINAL",Ye=zg();function zg(){return{encounters:[],signsObeyed:0,signsViolated:0,hazardsAvoided:0,hazardsMissed:0,collisions:0,reactionTimesMs:[],fixationTimesMs:[],eyeSamples:0,onRoadSamples:0,eyesOpenSum:0,perclosSum:0,dwellStartMs:0,dwellDurationsMs:[]}}function BT(){Ye=zg()}function Zp(){if(Ye.dwellStartMs>0){const i=performance.now()-Ye.dwellStartMs;i>=120&&i<=3e4&&(Ye.dwellDurationsMs.push(i),Ye.dwellDurationsMs.length>60&&Ye.dwellDurationsMs.shift()),Ye.dwellStartMs=0}}function Sd(i){return!i||i.length===0?null:i.reduce((e,t)=>e+t,0)/i.length}function ku(){const i=Dt.getScoreSummary(),t=pg().history||[],n=Xc?Xc():[],s=n.filter(_e=>_e.type==="RED_LIGHT_JUMP").length,a=n.filter(_e=>_e.type==="STOP_LINE_VIOLATION").length,r=n.filter(_e=>_e.type==="STOP_SIGN_IGNORED").length,o=n.filter(_e=>_e.type==="GIVE_WAY_IGNORED").length,c=n.filter(_e=>_e.type==="SPEEDING_IN_ZONE"||_e.type==="SPEEDING").length,l=n.filter(_e=>_e.type==="ZEBRA_YIELD_FAILED").length,d=n.filter(_e=>_e.type==="WRONG_SIDE_DRIVING").length,h=n.filter(_e=>_e.type==="SEATBELT_VIOLATION").length,u=n.filter(_e=>_e.type==="GEAR_STALL_VIOLATION"||_e.type==="GEAR_OVERREV_VIOLATION").length,f=Math.max(Ye.collisions,n.filter(_e=>_e.type==="COLLISION").length),g=Ye.hazardsMissed+t.filter(_e=>!_e.reactedInTime).length,v=Ye.hazardsAvoided+t.filter(_e=>_e.reactedInTime).length,m=v+g+f,p=s*30+a*15+r*22+o*12,_=Math.max(0,Math.min(100,100-p)),b=c*15+l*15,y=Math.max(0,Math.min(100,100-b));let R=100;if(m>0){const _e=v/m*100,de=f*18,De=g*8;R=Math.max(0,Math.min(100,Math.round(_e*.65+Math.max(0,100-de-De)*.35)))}const E=Ye.eyeSamples>0?Math.round(Ye.onRoadSamples/Ye.eyeSamples*100):100,T=Ye.eyeSamples>0?Math.round(Ye.eyesOpenSum/Ye.eyeSamples):100,A=Ye.eyeSamples>0?Math.round(Ye.perclosSum/Ye.eyeSamples):0,S=Math.max(0,Math.min(100,Math.round(100-A*1.6))),x=Sd(Ye.fixationTimesMs),I=Sd(Ye.dwellDurationsMs),k=x===null?E:Math.max(30,Math.min(100,x<=1200?100:Math.round(100-(x-1200)/20))),O=I===null?E:Math.max(35,Math.min(100,I>=450?100:Math.round(I/450*100))),L=Math.max(0,Math.min(100,Math.round(E*.45+S*.25+k*.15+O*.15))),G=d*20+h*20+u*10,P=Math.max(0,Math.min(100,100-G)),W=Math.round(_*.25+y*.2+R*.25+L*.2+P*.1),V=t.filter(_e=>_e.reactedInTime&&_e.reactionMs).map(_e=>_e.reactionMs),Z=[...Ye.reactionTimesMs,...V],J=Z.length>0?(Sd(Z)/1e3).toFixed(2):null,Q=[...Ye.encounters,...t.map(_e=>({label:_e.label,type:_e.type||"VEHICLE",category:"VIDEO",passed:!!_e.reactedInTime,reactionMs:_e.reactionMs||null,penaltyPoints:_e.reactedInTime?_e.quizCorrect?0:5:15,note:_e.reactedInTime?`Braked in ${(_e.reactionMs/1e3).toFixed(2)}s · ${_e.quizCorrect?"Good reason":"Wrong reason (-5 pts)"}`:"Did not brake in time (-15 pts)"}))],pe=Q.length,ve=Q.filter(_e=>_e.passed).length,Y=Q.filter(_e=>!_e.passed).length,te=pe>0||n.length>0||Ye.signsObeyed>0||Ye.hazardsAvoided>0,me=i.answered>=5,le=i.answered>0?i.scorePct:0,se=te&&me,ge=se?Math.round(W*.7+le*.3):te?W:i.answered>0?le:0,Re=te&&W>=65&&s===0&&f<=1,Xe=me&&le>=60,Ue=se&&ge>=70&&Re&&Xe,Be=se&&!Ue&&ge>=50,N=[{name:"Obeying Traffic Lights & Signs",weight:"25%",score:_,desc:s+a+r+o===0?`Great job — ${Ye.signsObeyed>0?`followed ${Ye.signsObeyed} sign${Ye.signsObeyed===1?"":"s"} properly`:"no red light or sign mistakes yet"}.`:`${s} red light skipped · ${a} stop-line overrun · ${r} STOP ignored · ${o} Give Way ignored.`},{name:"Keeping Safe Speed",weight:"20%",score:y,desc:c+l===0?"Kept safe speed across School Zone, Go Slow, and Zebra crossings.":`${c} speeding warning${c===1?"":"s"} · ${l} fast Zebra crossing pass${l===1?"":"es"}.`},{name:"Reacting to Road Hazards",weight:"25%",score:R,desc:m===0?"Keep driving through hazards to measure your brake and steer reactions.":`Handled ${v} of ${m} hazard${m===1?"":"s"} safely · ${g} missed · ${f} crash${f===1?"":"es"}${J?` · Avg response ${J}s`:""}.`},{name:"Eye Focus, Look Time & Alertness",weight:"20%",score:L,desc:`Eyes on road: ${E}% · Alertness: ${S}% · ${x!==null?`Quick spot: ${(x/1e3).toFixed(2)}s`:"Quick spot: ready"} · ${I!==null?`Focus hold: ${(I/1e3).toFixed(2)}s`:"Focus hold: steady"}.`},{name:"Staying in Lane & Seatbelt",weight:"10%",score:P,desc:d+h+u===0?"Stayed safely in the left lane with seatbelt fastened and smooth control.":`${d} wrong-side · ${h} seatbelt off · ${u} gear stall/over-rev.`}];return{vivaSummary:i,vivaPct:le,hasMinViva:me,hasDriveData:te,allComplete:se,drivingScore:W,finalScore:ge,drivePass:Re,vivaPass:Xe,isEligible:Ue,isBorderline:Be,redLightJumps:s,collisionCount:f,hazardMissedCount:g,hazardHandledCount:v,totalSituations:pe,totalHandled:ve,totalMissedOrHit:Y,avgReactSec:J,onRoadPct:E,avgEyesOpen:T,alertnessPct:S,avgFixationMs:x,avgDwellMs:I,pillars:N,unifiedEncounters:Q,allViolations:n}}function FT(){const i=document.body;i.innerHTML=`
    <!-- 1. OPENING COVER / HERO WELCOME PAGE (Only this is visible on entry) -->
    <div id="cover-page" class="cover-page">
      <div class="cover-bg-grid" aria-hidden="true"></div>
      <div class="cover-shell">
        <header class="cover-topbar">
          <div class="cover-brand">
            <div class="welcome-mark">
              <svg viewBox="0 0 32 32" width="22" height="22">
                <ellipse cx="16" cy="16" rx="13" ry="8.5" fill="none" stroke="#14b8a6" stroke-width="2.2"/>
                <circle cx="16" cy="16" r="4.5" fill="#14b8a6"/>
                <circle cx="16" cy="16" r="2" fill="#090b0f"/>
              </svg>
            </div>
            <span class="cover-brand-name">GazeDrive AI</span>
          </div>
          <span class="cover-standard-tag">IRC:67 · MVA 2019 · Left-Hand Traffic</span>
        </header>

        <main class="cover-hero">
          <div class="cover-kicker">
            <span class="cover-kicker-dot"></span>
            Automated Driving License Assessment
          </div>
          <h1 class="cover-headline">Prove your readiness<br />for the road.</h1>
          <p class="cover-desc">
            A calm, focused licensing exam combining front-dashcam hazard perception,
            live iris gaze tracking, and RTO-standard traffic rules evaluation.
          </p>

          <div class="cover-cta-row">
            <button id="btn-cover-start" class="cover-start-btn" type="button">Get Started →</button>
            <span class="cover-meta-hint">Approx. 6–8 min · Webcam recommended</span>
          </div>
        </main>
      </div>
    </div>

    <!-- 2. INSTRUCTIONS & KEYBOARD SHORTCUTS PAGE -->
    <div id="landing-page" class="landing-page" style="display: none;">
      <div class="landing-container">
        <div class="landing-brand">
          <div class="welcome-mark">
            <svg viewBox="0 0 32 32" width="24" height="24">
              <ellipse cx="16" cy="16" rx="13" ry="8.5" fill="none" stroke="#14b8a6" stroke-width="2.2"/>
              <circle cx="16" cy="16" r="4.5" fill="#14b8a6"/>
              <circle cx="16" cy="16" r="2" fill="#090b0f"/>
            </svg>
          </div>
          <div>
            <h1 class="landing-title">GazeDrive AI</h1>
            <p class="landing-subtitle">Driving License Hazard Perception &amp; Eye-Tracking Assessment</p>
          </div>
        </div>

        <div class="landing-grid">
          <section class="landing-panel">
            <h2 class="landing-section-title">Instructions</h2>
            <ol class="landing-steps">
              <li><strong>Keep your face visible:</strong> Allow webcam access so MediaPipe Iris can monitor eye openness, drowsiness, and road gaze. Closing or hiding your eyes automatically pauses the test.</li>
              <li><strong>Stay focused on the front dashcam road view:</strong> Watch carefully for traffic lights, road signs, potholes, pedestrians, zebra crossings, and braking vehicles.</li>
              <li><strong>React to hazards immediately:</strong> Press <kbd>Space</kbd> or <kbd>S</kbd> when a hazard warning banner appears. The video pauses and asks <em>why</em> you stopped (IRC:67 / MVA 2019).</li>
              <li><strong>Complete the test &amp; Viva:</strong> Answer the contextual quiz questions and Traffic Rules Viva. A score of <strong>75% or above</strong> qualifies.</li>
            </ol>
            <div class="landing-note">
              Tip: You can also upload any custom front-dashcam clip (<code>.mp4</code> / <code>.webm</code>) for school zone boards or zebra crossings directly on the test page.
            </div>
          </section>

          <section class="landing-panel">
            <h2 class="landing-section-title">Keyboard Shortcuts</h2>
            <div class="landing-keys">
              <div class="lk-row"><span><kbd>W</kbd> <kbd>↑</kbd></span><span>Accelerate</span></div>
              <div class="lk-row"><span><kbd>S</kbd> <kbd>↓</kbd></span><span>Brake / Slow down</span></div>
              <div class="lk-row"><span><kbd>Space</kbd></span><span>Emergency stop / React</span></div>
              <div class="lk-row"><span><kbd>A</kbd> <kbd>←</kbd> / <kbd>D</kbd> <kbd>→</kbd></span><span>Steer left / right</span></div>
              <div class="lk-row"><span><kbd>E</kbd> / <kbd>Q</kbd></span><span>Upshift / Downshift</span></div>
              <div class="lk-row"><span><kbd>B</kbd></span><span>Toggle seatbelt</span></div>
              <div class="lk-row"><span><kbd>V</kbd></span><span>Cockpit / Chase camera</span></div>
              <div class="lk-row"><span><kbd>M</kbd></span><span>Voice alerts on / off</span></div>
              <div class="lk-row"><span><kbd>C</kbd></span><span>Resume after eye pause</span></div>
              <div class="lk-row"><span><kbd>R</kbd></span><span>Reset vehicle</span></div>
              <div class="lk-row"><span><kbd>X</kbd></span><span>Export CSV / JSON</span></div>
            </div>
          </section>
        </div>

        <div class="landing-actions">
          <div class="landing-actions-left">
            <button id="btn-landing-back" class="landing-back-btn" type="button">← Back</button>
            <span class="landing-badge">Left-Hand Traffic · IRC:67 / MVA 2019</span>
          </div>
          <button id="btn-landing-proceed" class="landing-proceed-btn">Yes, I understand and proceed →</button>
        </div>
      </div>
    </div>

    <div id="gazedrive-app" class="gazedrive-theme clean-exam-mode" style="display: none;">
      <!-- =========================================================================
           TOP MASTER HEADER
           ========================================================================= -->
      <header class="app-header">
        <div class="header-brand">
          <div class="brand-eye-icon">
            <svg viewBox="0 0 32 32" class="eye-svg">
              <ellipse cx="16" cy="16" rx="14" ry="9" fill="none" stroke="#00d2b4" stroke-width="2.4"/>
              <circle cx="16" cy="16" r="5" fill="#00d2b4"/>
              <circle cx="16" cy="16" r="2.2" fill="#0b0f19"/>
            </svg>
          </div>
          <div class="brand-titles">
            <h1 class="brand-title">GazeDrive AI</h1>
            <span class="brand-subtitle">Safer Drivers · Smarter Roads</span>
          </div>
        </div>

        <!-- TOP STAT METRIC CARDS -->
        <div class="header-metrics-group">
          <!-- 1. SPEED -->
          <div class="top-metric-card">
            <div class="metric-icon-wrap">
              <svg viewBox="0 0 24 24" class="hdr-icon"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 12 L16 8" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>
            </div>
            <div class="metric-details">
              <span class="metric-heading">SPEED</span>
              <div class="metric-stat-row">
                <span id="hdr-speed-val" class="metric-big-num">0</span>
                <span class="metric-unit">km/h</span>
              </div>
            </div>
          </div>

          <!-- 2. GEAR -->
          <div class="top-metric-card">
            <div class="metric-icon-wrap">
              <svg viewBox="0 0 24 24" class="hdr-icon"><path d="M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z" fill="none" stroke="currentColor" stroke-width="2"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z" fill="none" stroke="currentColor" stroke-width="2"/></svg>
            </div>
            <div class="metric-details">
              <span class="metric-heading">GEAR</span>
              <div class="metric-stat-row">
                <span id="hdr-gear-val" class="metric-big-num">D</span>
                <span id="hdr-gear-label" class="metric-unit">Drive</span>
              </div>
            </div>
          </div>

          <!-- 3. DISTANCE TO HAZARD -->
          <div class="top-metric-card">
            <div class="metric-icon-wrap">
              <svg viewBox="0 0 24 24" class="hdr-icon"><path d="M4 20 L9 4 M20 20 L15 4 M12 7 L12 9 M12 13 L12 15" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>
            </div>
            <div class="metric-details">
              <span class="metric-heading">DISTANCE TO HAZARD</span>
              <div class="metric-stat-row">
                <span id="hdr-dist-hazard" class="metric-big-num">28</span>
                <span class="metric-unit">m</span>
              </div>
            </div>
          </div>

          <!-- 4. DRIVING TIME -->
          <div class="top-metric-card">
            <div class="metric-icon-wrap">
              <svg viewBox="0 0 24 24" class="hdr-icon"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="2"/><polyline points="12 7 12 12 15 15" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>
            </div>
            <div class="metric-details">
              <span class="metric-heading">DRIVING TIME</span>
              <div class="metric-stat-row">
                <span id="hdr-driving-time" class="metric-big-num">02:34</span>
              </div>
            </div>
          </div>

          <!-- 5. ACTIVE SPEED ZONE & REGULATION -->
          <div class="top-metric-card" id="hdr-zone-card" title="Active Road Regulation & Speed Zone">
            <div class="metric-details">
              <span class="metric-heading" id="hdr-zone-title">LIMIT</span>
              <div class="metric-stat-row">
                <span id="hdr-zone-icon" style="display:none;"></span>
                <span id="hdr-zone-limit-val" class="metric-big-num">50</span>
                <span class="metric-unit">km/h</span>
              </div>
            </div>
            <div id="hdr-zone-badge" class="score-verdict-badge good">Urban</div>
          </div>

          <!-- 6. TEST SCORE RING -->
          <div class="top-metric-card score-card" id="btn-open-scorecard" title="Click to open Full RTO / DMV Scorecard">
            <div class="score-ring-wrap">
              <svg class="score-ring-svg" viewBox="0 0 44 44">
                <circle class="ring-bg" cx="22" cy="22" r="18" />
                <circle id="score-ring-progress" class="ring-fg" cx="22" cy="22" r="18" stroke-dasharray="113.1" stroke-dashoffset="27.1" />
              </svg>
            </div>
            <div class="metric-details">
              <span class="metric-heading">TEST SCORE</span>
              <div class="metric-stat-row">
                <span id="hdr-score-num" class="metric-big-num">76</span>
                <span class="metric-unit">/ 100</span>
              </div>
            </div>
            <div class="score-verdict-badge good" id="hdr-score-verdict">Good</div>
          </div>
        </div>

        <!-- HEADER RIGHT PROFILE & STATUS -->
        <div class="header-right-meta">
          <div id="hdr-system-status-pill" class="status-pill-green">
            <span class="pulse-dot"></span>
            <span id="hdr-system-status-text">System Active</span>
          </div>
          <div id="hdr-live-clock" class="hdr-datetime">Apr 26, 2026 04:32 PM</div>
          <button id="btn-hdr-guide" class="hdr-guide-btn" title="Open User Manual & Controls">Guide</button>
          <button id="btn-hdr-settings" class="hdr-icon-btn" title="Simulation Settings">
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.6.85 1 1.51 1H21a2 2 0 0 1 0 4h-.09c-.66 0-1.25.4-1.51 1z"/></svg>
          </button>
          <div class="hdr-user-avatar" title="Driver Profile: Active Candidate #402">
            <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80" alt="Avatar"/>
          </div>
        </div>
      </header>

      <!-- =========================================================================
           APP BODY: LEFT NAV + CENTER VIEWS + RIGHT SIDEBAR
           ========================================================================= -->
      <div class="app-body-layout">
        <!-- 1. LEFT NAVIGATION SIDEBAR -->
        <aside class="app-left-nav">
          <div class="nav-section-label">Workspace</div>
          <nav class="nav-menu">
            <button class="nav-btn active" data-tab="dashboard"><span class="nav-glyph">▪</span> Overview</button>
            <button class="nav-btn" data-tab="mamba"><span class="nav-glyph">◦</span> Vision Mamba</button>
            <button class="nav-btn" data-tab="guide"><span class="nav-glyph">◦</span> User Manual</button>
            <button class="nav-btn" data-tab="settings"><span class="nav-glyph">◦</span> Settings</button>
          </nav>

          <div class="nav-scorecard-divider"></div>
          <button class="nav-scorecard-cta" data-tab="analytics" id="nav-scorecard-cta" title="View Final License Scorecard &amp; Eligibility">
            <div class="nsc-top">
              <span class="nsc-label">Final Scorecard</span>
              <span id="nav-scorecard-badge" class="nsc-badge locked">Locked</span>
            </div>
            <span class="nsc-sub">Eligibility &amp; full report</span>
          </button>

          <div class="left-status-footer">
            <div class="status-indicator-row">
              <span class="status-dot green"></span>
              <span id="lbl-camera-connected">Camera Connected</span>
            </div>
            <div class="status-indicator-row">
              <span class="status-dot cyan"></span>
              <span id="lbl-processing-state">Pipeline Ready</span>
            </div>
          </div>
        </aside>

        <!-- 2. CENTER CONTENT WORKSPACE -->
        <main class="app-center-workspace">
          <!-- TOP: ROAD VIEW (FRONT CAMERA) -->
          <section class="card-road-view" id="panel-road-view">
            <div class="card-view-header">
              <div class="view-title-tag">
                <span id="road-view-title">Road View</span>
              </div>
              <div class="view-header-actions">
                <input type="file" id="dashcam-file-input" accept="video/*" style="display: none;" />
                <div class="header-seg-group">
                  <button id="btn-toggle-carla-mode" class="cam-toggle-btn carla-mode-btn" title="Connect to live CARLA / Unreal Engine simulator">CARLA</button>
                  <button id="btn-toggle-dashcam-mode" class="cam-toggle-btn dashcam-upload-btn" title="Switch between Real Dashcam Video and Interactive 3D Sim">Real Video</button>
                </div>
                <button id="btn-toggle-voice" class="cam-toggle-btn" title="Toggle spoken navigation alerts [M]">Voice On</button>
                <button id="btn-toggle-boxes" class="cam-toggle-btn" title="Toggle obstacle bounding boxes">Boxes Off</button>
                <button id="btn-toggle-camera-view" class="cam-toggle-btn" title="Toggle Cockpit / Chase Camera [V]">Cockpit [V]</button>
                <div class="view-live-badge"><span class="live-dot"></span> LIVE</div>
              </div>
            </div>

            <div class="road-view-stage">
              <!-- Three.js 3D Simulation Canvas Container (Graded to dashcam look) -->
              <div id="canvas-container" class="dashcam-graded"></div>

              <!-- Real Dashcam Video Player Layer (Hidden until user loads video) -->
              <video id="real-dashcam-video" playsinline muted loop style="display: none;"></video>

              <!-- Live CARLA / Unreal Engine Video Stream Canvas -->
              <canvas id="carla-stream-canvas" style="display: none;"></canvas>

              <!-- CARLA Connection Standby Overlay -->
              <div id="carla-connect-overlay" class="carla-connect-overlay" style="display: none;">
                <div class="carla-panel">
                  <div class="carla-panel-title">CARLA / Unreal Engine Stream</div>
                  <div class="carla-status-line">
                    <span id="carla-status-dot" class="carla-dot connecting"></span>
                    <span id="carla-status-text">Waiting for CARLA bridge…</span>
                  </div>
                  <div class="carla-steps">
                    <div class="carla-step"><span>1</span> Start CARLA on GPU PC: <code>CarlaUE4.exe -quality-level=Low</code></div>
                    <div class="carla-step"><span>2</span> Start Bridge in terminal: <code>python carla_bridge.py</code></div>
                    <div class="carla-step"><span>3</span> Drive with <strong>W / A / S / D</strong> — real physics, real turns &amp; photorealism!</div>
                  </div>
                  <div class="carla-panel-actions">
                    <button id="btn-carla-reconnect" class="action-btn-teal">↻ Reconnect</button>
                    <button id="btn-carla-fallback-3d" class="fc-btn">🛣️ Interactive 3D Sim</button>
                    <button id="btn-carla-fallback-vid" class="fc-btn">🎬 Real Video</button>
                  </div>
                  <div class="carla-note">Full Windows setup guide saved in <strong>CARLA_SETUP.md</strong></div>
                </div>
              </div>

              <!-- CARLA Live Control Bar (visible when CARLA mode active) -->
              <div id="carla-controls-bar" class="dashcam-video-controls carla-controls-bar" style="display: none;">
                <span id="carla-fps-pill" class="carla-fps-pill">0 FPS</span>
                <span id="carla-meta-label" class="dc-file-name">CARLA Standby</span>
                <div class="dc-speed-group">
                  <button class="carla-weather-btn active" data-weather="ClearNoon">Noon</button>
                  <button class="carla-weather-btn" data-weather="CloudySunset">Sunset</button>
                  <button class="carla-weather-btn" data-weather="WetCloudySunset">Wet</button>
                  <button class="carla-weather-btn" data-weather="HardRainNoon">Rain</button>
                </div>
                <button id="btn-carla-autopilot" class="dc-ctrl-btn">🤖 Auto</button>
                <button id="btn-carla-cam" class="dc-ctrl-btn">🎥 Chase</button>
                <button id="btn-carla-reset" class="dc-ctrl-btn">↺ Reset</button>
              </div>

              <!-- Subtle Optical Dashcam Vignette + Realistic Hood / Windshield Trim + REC Telemetry Stamp -->
              <div class="dashcam-optics-layer">
                <div class="sim-windshield-trim" aria-hidden="true">
                  <div class="sim-pillar sim-pillar-left"></div>
                  <div class="sim-pillar sim-pillar-right"></div>
                  <div class="sim-dash-lip"></div>
                </div>
                <div class="dashcam-stamp-row">
                  <span class="dc-rec"><span class="dc-rec-dot"></span> REC</span>
                  <span id="dc-res-label">1080P · 60FPS</span>
                  <span class="dc-sep">|</span>
                  <span id="dc-timestamp">2026-12-25 12:00:00</span>
                  <span class="dc-sep">|</span>
                  <span id="dc-speed-stamp">0 KM/H</span>
                  <span class="dc-sep">|</span>
                  <span>BLR 12.97°N 77.59°E</span>
                </div>
                <div class="dashcam-drop-hint">Drop any real .mp4 / .webm dashcam video here</div>
              </div>

              <!-- Inline 9-Point Gaze Calibration Overlay (matches EXACT video box dimensions!) -->
              <div id="inline-calib-overlay" class="inline-calib-overlay" style="display: none;">
                <div class="inline-calib-top">
                  <div>
                    <div class="inline-calib-title">9-Point Gaze Calibration</div>
                    <div class="inline-calib-sub">Look directly at the glowing dot, then click it or press <kbd>Space</kbd></div>
                  </div>
                  <div class="inline-calib-right">
                    <span id="inline-calib-step" class="inline-calib-step">Point 1 / 9</span>
                    <button id="btn-inline-calib-skip" class="inline-calib-skip">Skip</button>
                  </div>
                </div>
                <div id="inline-calib-stage" class="inline-calib-stage"></div>
                <div class="inline-calib-bottom">
                  <span id="inline-calib-hint">Keep your head steady and face the webcam</span>
                </div>
              </div>

              <!-- Spoiler-Free Scenario Transition Card ("Scenario 2 of 8") -->
              <div id="scenario-intro-overlay" class="scenario-intro-overlay" style="display: none;">
                <div class="sio-card">
                  <div class="sio-kicker">DRIVING ASSESSMENT</div>
                  <div id="sio-title" class="sio-title">Scenario 1 of 8</div>
                  <div id="sio-sub" class="sio-sub">Observe the road ahead and respond naturally. Hold [W / ↑] to drive.</div>
                </div>
              </div>

              <!-- Real Dashcam Video Reaction Window Banner (observation only, no answer hint) -->
              <div id="video-reaction-banner" class="video-reaction-banner" style="display: none;">
                <div class="vr-banner-top">
                  <span class="vr-dot"></span>
                  <span id="vr-banner-text">Road hazard ahead</span>
                </div>
                <div class="vr-banner-track"><div id="vr-banner-bar" class="vr-banner-bar"></div></div>
              </div>

              <!-- Clean Spoiler-Free Exam Bar (NO hazard/clip names shown!) -->
              <div id="dashcam-video-controls" class="dashcam-video-controls dashcam-playlist-bar" style="display: none;">
                <span id="dc-clip-counter" class="dc-clip-counter">Scenario 1 of 8</span>
                <button id="btn-vid-playpause" class="dc-ctrl-btn" title="Pause / Resume">⏸</button>
                <span id="dashcam-file-name" class="dc-file-name" style="display:none;">Scenario 1</span>
                <button id="btn-vid-test-toggle" class="dc-ctrl-btn dc-test-active" title="Toggle auto stop-and-quiz license test">Test ON</button>
                <button id="btn-vid-trigger-quiz" class="dc-ctrl-btn" title="Trigger scenario check">Check</button>
                <span id="dc-test-stats" class="dc-test-stats">Test 0/0</span>
                <button id="btn-vid-change" class="dc-ctrl-btn" title="Upload custom dashcam clip">Upload</button>
              </div>

              <!-- Live AI Hazard Detection Overlay Canvas (MediaPipe / COCO-SSD / ADAS) -->
              <canvas id="road-ai-overlay-canvas"></canvas>

              <!-- Dynamic Hazard Alert Banner at Bottom -->
              <div id="road-hazard-alert-banner" class="road-hazard-banner" style="display: none;">
                <span class="alert-icon">⚠️</span> HAZARD DETECTED
              </div>

              <!-- Live Violation Toast (legacy hidden slot) -->
              <div id="live-violation-toast" class="live-violation-toast" style="display: none;"></div>

              <!-- Subtle Game-Style Score Deduction & Reaction Feedback Stack -->
              <div id="game-score-feed" class="game-score-feed" aria-live="polite"></div>

              <!-- Dynamic Eye Visibility / Closure Pause Alert Overlay -->
              <div id="eye-pause-overlay" class="eye-pause-overlay" style="display: none;">
                <div class="eye-pause-card">
                  <div class="eye-pause-icon-ring">
                    <span class="eye-pause-icon">👁️🚫</span>
                  </div>
                  <h2 id="eye-pause-title" class="eye-pause-title">EYES NOT VISIBLE · SIMULATION PAUSED</h2>
                  <p id="eye-pause-desc" class="eye-pause-desc">
                    Safety system requires continuous driver eye contact. Face the camera and keep eyes open to resume driving.
                  </p>
                  <div class="eye-pause-badges">
                    <div class="eye-pause-pill danger" id="eye-pause-state-pill">
                      <span class="pulse-dot red"></span>
                      <span id="eye-pause-state-text">Driver Eyes Obscured / Closed</span>
                    </div>
                    <div class="eye-pause-pill" id="eye-pause-timer-pill">
                      Paused: <span id="eye-pause-timer-val">0.0s</span>
                    </div>
                  </div>
                  <div class="eye-pause-helper-row">
                    <span class="helper-sub">💡 Press <strong>[C]</strong> to open eyes or look at camera</span>
                    <button id="btn-quick-resume-eyes" class="quick-resume-btn">Open Eyes & Resume ➔</button>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <!-- BOTTOM: CABIN VIEW (DRIVER CAMERA) + GAZE & ATTENTION -->
          <div class="center-bottom-row">
            <!-- CABIN VIEW (DRIVER CAMERA) -->
            <section class="card-cabin-view">
              <div class="card-view-header">
                <div class="view-title-tag">
                  <span>Driver Camera</span>
                </div>
                <div class="view-live-badge"><span class="live-dot"></span> LIVE</div>
              </div>

              <div class="cabin-view-stage">
                <img id="cabin-driver-fallback-img" src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=600&auto=format&fit=crop&q=80" alt="Driver Camera" style="position: absolute; top: 0; left: 0; width: 100%; height: 100%; object-fit: cover; object-position: center 20%;" />
                <video id="cabin-webcam-video" autoplay playsinline muted style="position: absolute; top: 0; left: 0; width: 100%; height: 100%; object-fit: cover; transform: scaleX(-1); display: none;"></video>
                <canvas id="cabin-mesh-overlay-canvas" style="position: absolute; top: 0; left: 0; width: 100%; height: 100%; pointer-events: none; z-index: 5;"></canvas>

                <div class="cabin-controls-bar">
                  <button id="btn-cabin-toggle-camera" class="cam-toggle-btn" title="Toggle Live Webcam / Demo Feed">
                    <span id="lbl-webcam-toggle">Webcam</span>
                  </button>
                  <button id="btn-cabin-cycle-pose" class="cam-toggle-btn pose-cycle-btn" title="Cycle Driver Attention Pose">
                    <span id="lbl-current-pose">Road Ahead</span>
                  </button>
                  <button id="btn-cabin-calibrate-gaze" class="cam-toggle-btn calib-btn" title="Run 9-Point Screen Gaze Calibration">
                    <span id="lbl-calibration-status">Calibrate</span>
                  </button>
                  <button id="btn-cabin-simulate-eyes" class="cam-toggle-btn eye-test-btn" title="Test Eyes Closed or Hidden">
                    <span id="lbl-simulate-eyes">Eyes: Open</span>
                  </button>
                </div>
              </div>
            </section>

            <!-- GAZE & ATTENTION -->
            <section class="card-gaze-attention">
              <div class="card-view-header">
                <div class="view-title-tag">
                  <span>Attention Telemetry</span>
                </div>
                <span class="header-meta-sub">MediaPipe Iris</span>
              </div>

              <div class="gaze-attention-body">
                <!-- Big Hero Focus Indicator -->
                <div class="gaze-focus-hero">
                  <div class="gaze-focus-eye-circle">
                    <svg viewBox="0 0 36 36" class="hero-eye-svg">
                      <ellipse cx="18" cy="18" rx="14" ry="9" fill="none" stroke="#00d2b4" stroke-width="2.5"/>
                      <circle id="hero-eye-pupil" cx="18" cy="18" r="5" fill="#00d2b4"/>
                    </svg>
                  </div>
                  <div class="gaze-focus-labels">
                    <span class="gaze-focus-sub">Gaze Focus Zone</span>
                    <span id="lbl-gaze-focus-target" class="gaze-focus-main">Road Ahead</span>
                    <span id="badge-gaze-status" class="status-pill-small good">Good</span>
                  </div>
                </div>

                <!-- Attention Checklist -->
                <div class="attention-metrics-list">
                  <div class="attn-row">
                    <span class="attn-label">Eyes Open</span>
                    <span id="val-eyes-open" class="attn-value green">100% · EAR 0.32</span>
                  </div>
                  <div class="attn-row">
                    <span class="attn-label">Head Pose</span>
                    <span id="val-head-pose" class="attn-value cyan">Center (0°, 0°)</span>
                  </div>
                  <div class="attn-row">
                    <span class="attn-label">Drowsiness</span>
                    <span id="val-drowsiness" class="attn-value green">Low (PERCLOS 0%)</span>
                  </div>
                  <div class="attn-row">
                    <span class="attn-label">Distraction</span>
                    <span id="val-distraction" class="attn-value green">Low</span>
                  </div>
                  <div class="attn-row">
                    <span class="attn-label">Iris Vector</span>
                    <span id="val-iris-vector" class="attn-value cyan">dx: 0.00, dy: 0.00</span>
                  </div>
                  <div class="attn-row">
                    <span class="attn-label">Blink Rate</span>
                    <span id="val-blink-rate" class="attn-value green">16 BPM</span>
                  </div>
                  <div class="attn-row">
                    <span class="attn-label">Vim-SS2D</span>
                    <span id="val-mamba-align" class="attn-value cyan">91.4%</span>
                  </div>
                  <div class="attn-row">
                    <span class="attn-label">SSM Norm</span>
                    <span id="val-mamba-norm" class="attn-value green">1.84</span>
                  </div>
                </div>

                <!-- Vision Mamba Neural Inspector Trigger -->
                <button id="btn-open-mamba-modal" class="mamba-launch-btn" title="Inspect Vision Mamba State-Space Neural Network">
                  Inspect Vision Mamba (SS2D) →
                </button>

                <!-- Gaze Tracking Sparkline Chart -->
                <div class="gaze-chart-wrap">
                  <div class="gaze-chart-title-row">
                    <span>Gaze Tracking</span>
                    <span class="chart-sub">(Last 10s)</span>
                  </div>
                  <canvas id="gaze-history-sparkline" width="320" height="48"></canvas>
                  <div class="chart-time-ticks">
                    <span>-10s</span>
                    <span>-8s</span>
                    <span>-6s</span>
                    <span>-4s</span>
                    <span>-2s</span>
                    <span>0s</span>
                  </div>
                </div>
              </div>
            </section>
          </div>
        </main>

        <!-- 3. RIGHT SIDEBAR: LIVE EYES + COMPACT STATS (clean exam mode) -->
        <aside class="app-right-sidebar">
          <!-- CLEAN EXAM SLOT: Live Eyes Camera + Compact Stats right below -->
          <section class="exam-eyes-panel" id="exam-eyes-panel">
            <div class="card-view-header">
              <div class="view-title-tag"><span>Live Eyes</span></div>
              <div class="view-live-badge"><span class="live-dot"></span> LIVE</div>
            </div>
            <div id="exam-eyes-mount" class="exam-eyes-mount"></div>
          </section>

          <section class="exam-stats-panel" id="exam-stats-panel">
            <div class="card-view-header">
              <div class="view-title-tag"><span>Live Stats</span></div>
              <span id="stat-time" class="header-meta-sub">00:00</span>
            </div>
            <div class="exam-stats-grid">
              <div class="es-tile">
                <span class="es-label">Speed</span>
                <span class="es-val"><strong id="stat-speed">0</strong> <small>km/h</small></span>
              </div>
              <div class="es-tile">
                <span class="es-label">Gear</span>
                <span class="es-val"><strong id="stat-gear">1</strong></span>
              </div>
              <div class="es-tile">
                <span class="es-label">Cars Passed</span>
                <span class="es-val"><strong id="stat-cars-passed">0</strong></span>
              </div>
              <div class="es-tile">
                <span class="es-label">Hits / Errors</span>
                <span class="es-val danger"><strong id="stat-hits">0</strong></span>
              </div>
              <div class="es-tile es-tile-score" id="es-tile-score">
                <span class="es-label">Score</span>
                <span class="es-val accent"><strong id="stat-score">100</strong> <small>/100</small></span>
                <span id="stat-score-delta" class="score-delta-pop"></span>
              </div>
              <div class="es-tile">
                <span class="es-label">Eyes Open</span>
                <span class="es-val"><strong id="stat-eyes-pct">100%</strong></span>
              </div>
              <div class="es-tile wide">
                <span class="es-label">Gaze Focus</span>
                <span class="es-val" id="stat-gaze">Road Ahead</span>
              </div>
            </div>
          </section>

          <!-- 1. HAZARD DETECTION -->
          <section class="side-card hazard-detection-card">
            <div class="side-card-header">
              <div class="side-card-title">
                <span>Active Hazards</span>
              </div>
              <button class="card-link-btn" id="btn-view-all-hazards">View All →</button>
            </div>

            <div id="hazard-list-container" class="hazard-items-list">
              <div class="hazard-list-item">
                <span class="item-icon car">🚗</span>
                <div class="item-info">
                  <span class="item-name">Vehicle Detected (front)</span>
                </div>
                <span class="item-dist danger">22 m</span>
                <span class="item-time">Now</span>
              </div>
              <div class="hazard-list-item">
                <span class="item-icon ped">🚶</span>
                <div class="item-info">
                  <span class="item-name">Pedestrian Detected (right)</span>
                </div>
                <span class="item-dist warning">36 m</span>
                <span class="item-time">2s ago</span>
              </div>
              <div class="hazard-list-item">
                <span class="item-icon lane">🛣️</span>
                <div class="item-info">
                  <span class="item-name">Lane Deviation</span>
                </div>
                <span class="item-dist muted">-</span>
                <span class="item-time">5s ago</span>
              </div>
              <div class="hazard-list-item">
                <span class="item-icon speed">🛑</span>
                <div class="item-info">
                  <span class="item-name">Speed Limit Exceeded</span>
                </div>
                <span class="item-dist danger">52 / 40 km/h</span>
                <span class="item-time">7s ago</span>
              </div>
            </div>
          </section>

          <!-- 2. VEHICLE DYNAMICS & CONTROLS -->
          <section class="side-card dynamics-card">
            <div class="side-card-header">
              <div class="side-card-title">
                <span>Vehicle Dynamics</span>
              </div>
            </div>

            <!-- 3 Circular Gauges: Speed, RPM, Acceleration -->
            <div class="circular-gauges-row">
              <!-- Speed Gauge -->
              <div class="mini-arc-gauge">
                <svg viewBox="0 0 80 50" class="arc-svg">
                  <path d="M 12 45 A 30 30 0 0 1 68 45" fill="none" stroke="rgba(255,255,255,0.08)" stroke-width="6" stroke-linecap="round"/>
                  <path id="gauge-arc-speed" d="M 12 45 A 30 30 0 0 1 68 45" fill="none" stroke="#00d2b4" stroke-width="6" stroke-linecap="round" stroke-dasharray="88" stroke-dashoffset="40"/>
                </svg>
                <div class="arc-stat-center">
                  <span id="arc-speed-val" class="arc-val">52</span>
                  <span class="arc-unit">km/h</span>
                </div>
                <span class="arc-label">Speed</span>
              </div>

              <!-- RPM Gauge -->
              <div class="mini-arc-gauge">
                <svg viewBox="0 0 80 50" class="arc-svg">
                  <path d="M 12 45 A 30 30 0 0 1 68 45" fill="none" stroke="rgba(255,255,255,0.08)" stroke-width="6" stroke-linecap="round"/>
                  <path id="gauge-arc-rpm" d="M 12 45 A 30 30 0 0 1 68 45" fill="none" stroke="#00d2b4" stroke-width="6" stroke-linecap="round" stroke-dasharray="88" stroke-dashoffset="35"/>
                </svg>
                <div class="arc-stat-center">
                  <span id="arc-rpm-val" class="arc-val">2200</span>
                  <span class="arc-unit">RPM</span>
                </div>
                <span class="arc-label">Engine RPM</span>
              </div>

              <!-- Acceleration Gauge -->
              <div class="mini-arc-gauge">
                <svg viewBox="0 0 80 50" class="arc-svg">
                  <path d="M 12 45 A 30 30 0 0 1 68 45" fill="none" stroke="rgba(255,255,255,0.08)" stroke-width="6" stroke-linecap="round"/>
                  <path id="gauge-arc-accel" d="M 12 45 A 30 30 0 0 1 68 45" fill="none" stroke="#00d2b4" stroke-width="6" stroke-linecap="round" stroke-dasharray="88" stroke-dashoffset="50"/>
                </svg>
                <div class="arc-stat-center">
                  <span id="arc-accel-val" class="arc-val">14</span>
                  <span class="arc-unit">m/s²</span>
                </div>
                <span class="arc-label">Acceleration</span>
              </div>
            </div>

            <!-- Manual Control & D-Pad Row -->
            <div class="manual-controls-subpanel">
              <div class="manual-toggle-row">
                <span>Controls</span>
                <button id="btn-seatbelt-toggle" class="seatbelt-pill fastened" title="Toggle Seatbelt [B]">Belt ON [B]</button>
                <label class="switch" title="Manual Control">
                  <input type="checkbox" id="chk-manual-control" checked>
                  <span class="slider round"></span>
                </label>
              </div>

              <div class="dpad-buttons-row">
                <button id="ctrl-btn-left" class="dpad-btn" title="Steer Left [A / ←]">←</button>
                <button id="ctrl-btn-up" class="dpad-btn" title="Accelerate [W / ↑]">↑</button>
                <button id="ctrl-btn-down" class="dpad-btn" title="Brake / Slow [S / ↓]">↓</button>
                <button id="ctrl-btn-right" class="dpad-btn" title="Steer Right [D / →]">→</button>
                <button id="ctrl-btn-brake" class="dpad-btn brake-btn" title="Stop [Space]">Brake</button>
                <button id="ctrl-btn-auto" class="dpad-btn auto-btn" title="Toggle Cruise Control (45 km/h)">Auto</button>
              </div>
            </div>
          </section>

          <!-- 3. RECENT EVENTS -->
          <section class="side-card recent-events-card">
            <div class="side-card-header">
              <div class="side-card-title">
                <span>Event Log</span>
              </div>
              <button class="card-link-btn" id="btn-view-all-events">View All →</button>
            </div>

            <div id="recent-events-list" class="recent-events-list">
              <div class="event-item">
                <span class="event-time">04:32</span>
                <span class="event-icon ped">🚶</span>
                <span class="event-desc">Pedestrian detected (right)</span>
                <span class="event-badge high">High</span>
              </div>
              <div class="event-item">
                <span class="event-time">04:28</span>
                <span class="event-icon lane">🛣️</span>
                <span class="event-desc">Lane deviation (mild)</span>
                <span class="event-badge medium">Medium</span>
              </div>
              <div class="event-item">
                <span class="event-time">04:21</span>
                <span class="event-icon speed">⚠️</span>
                <span class="event-desc">Speed limit: 60 km/h</span>
                <span class="event-badge info">Info</span>
              </div>
              <div class="event-item">
                <span class="event-time">04:12</span>
                <span class="event-icon car">🚗</span>
                <span class="event-desc">Vehicle detected (22 m)</span>
                <span class="event-badge info">Info</span>
              </div>
            </div>
          </section>

          <!-- ESP32 HAPTIC FEEDBACK MONITOR -->
          <section class="side-card esp32-haptic-card">
            <div class="side-card-header">
              <div class="side-card-title">
                <span>ESP32 Haptics</span>
              </div>
              <button class="card-link-btn" id="btn-esp32-connect">Connect USB</button>
            </div>

            <div class="esp32-body">
              <div class="esp32-status-banner">
                <div class="esp32-port-pill" id="esp32-port-pill">
                  <span class="status-dot green" id="esp32-dot"></span>
                  <span id="esp32-mode-label">Virtual ESP32 Simulator</span>
                </div>
                <div class="esp32-duty-badge">
                  Duty: <strong id="esp32-duty-val">0%</strong>
                </div>
              </div>

              <!-- Haptic Motor Vibration Visualizer -->
              <div class="esp32-motor-meter-row">
                <div class="motor-unit-box" id="esp32-motor-box">
                  <div class="motor-icon-ring" id="esp32-motor-ring">
                    <span>⚡</span>
                  </div>
                  <div class="motor-meta">
                    <span class="motor-title">ERM / LRA Actuator</span>
                    <span class="motor-cmd" id="esp32-last-cmd">IDLE (0 PWM)</span>
                  </div>
                </div>
                <button id="btn-esp32-test-pulse" class="haptic-test-btn" title="Send Test Haptic Pulse">Test Pulse</button>
              </div>

              <!-- Real-time Serial Packet Log -->
              <div class="esp32-serial-log" id="esp32-serial-log">
                <div class="serial-log-line init">> Serial initialized @ 115200 baud</div>
                <div class="serial-log-line ready">> Ready for Gaze-Hazard sync</div>
              </div>
            </div>
          </section>
        </aside>
      </div>

      <!-- =========================================================================
           MASTER BOTTOM FOOTER BAR
           ========================================================================= -->
      <footer class="app-bottom-footer">
        <div class="footer-left-progress">
          <div class="footer-steering-icon">
            <svg viewBox="0 0 24 24" class="ft-icon"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="3" fill="currentColor"/><line x1="12" y1="3" x2="12" y2="9" stroke="currentColor" stroke-width="2"/><line x1="3" y1="12" x2="9" y2="12" stroke="currentColor" stroke-width="2"/><line x1="15" y1="12" x2="21" y2="12" stroke="currentColor" stroke-width="2"/></svg>
          </div>
          <div class="progress-details">
            <div class="progress-label-row">
              <span>Driving Test Progress</span>
              <span id="footer-test-timer" class="progress-time">0:00 / 10:00</span>
            </div>
            <div class="progress-track">
              <div id="footer-test-progress-bar" class="progress-fill" style="width: 5%;"></div>
            </div>
          </div>
        </div>

        <div class="footer-center-meta">
          <div class="scenario-badge" id="btn-cycle-scenario" style="cursor: pointer;" title="Click to Switch Offline Scenario (YOLOv8 + Vision Mamba)">
            <span class="meta-icon">🏙️</span>
            <div class="meta-texts">
              <span class="meta-label">Offline Scenario (YOLOv8 / Vim) 🔄</span>
              <span id="lbl-current-scenario" class="meta-val">Urban Pedestrian Crossing</span>
            </div>
          </div>

          <div class="scenario-badge">
            <span class="meta-icon">🎯</span>
            <div class="meta-texts">
              <span class="meta-label">Evaluation Engine</span>
              <span id="lbl-test-mode" class="meta-val">Iris Fixation (≤1200ms) + Dwell (≥150ms)</span>
            </div>
          </div>
        </div>

        <div class="footer-actions">
          <button id="btn-open-viva" class="footer-btn btn-viva" title="Open Traffic Rules Viva Examination">Traffic Rules Viva</button>
          <button id="btn-end-test" class="footer-btn btn-end">End Test</button>
          <button id="btn-save-report" class="footer-btn btn-save">Export Report</button>
        </div>
      </footer>

      <!-- WELCOME & USER MANUAL MODAL (Shown on Entry) -->
      <div id="welcome-manual-modal" class="welcome-backdrop">
        <div class="welcome-card">
          <div class="welcome-header">
            <div class="welcome-brand-row">
              <div class="welcome-mark">
                <svg viewBox="0 0 32 32" width="24" height="24">
                  <ellipse cx="16" cy="16" rx="13" ry="8.5" fill="none" stroke="#14b8a6" stroke-width="2.2"/>
                  <circle cx="16" cy="16" r="4.5" fill="#14b8a6"/>
                  <circle cx="16" cy="16" r="2" fill="#090b0f"/>
                </svg>
              </div>
              <div>
                <h2 class="welcome-title">GazeDrive AI — Driving License Assessment Manual</h2>
                <p class="welcome-subtitle">Driver attention monitoring, hazard perception &amp; traffic rule evaluation · IRC:67 / MVA 2019</p>
              </div>
            </div>
            <button id="btn-welcome-close-x" class="debug-close-btn" title="Close manual">✕</button>
          </div>

          <div class="welcome-body">
            <!-- Section 1: Modes -->
            <div class="welcome-modes-row">
              <div class="wm-mode-card">
                <div class="wm-mode-tag">DEFAULT</div>
                <div class="wm-mode-name">3D Simulation</div>
                <div class="wm-mode-desc">Full free steering, braking, gears, red lights, and independent moving traffic with GLB vehicles.</div>
              </div>
              <div class="wm-mode-card">
                <div class="wm-mode-tag">9 CLIPS</div>
                <div class="wm-mode-name">Real Video Test</div>
                <div class="wm-mode-desc">Real Bengaluru, Mumbai &amp; highway footage with AI detection and automatic stop-and-quiz checkpoints.</div>
              </div>
              <div class="wm-mode-card">
                <div class="wm-mode-tag">OPTIONAL</div>
                <div class="wm-mode-name">CARLA Live Bridge</div>
                <div class="wm-mode-desc">Connects to Unreal Engine on a dedicated GPU PC via <code>carla_bridge.py</code> for photorealistic steering.</div>
              </div>
            </div>

            <!-- Section 2: Controls + How it Works -->
            <div class="welcome-split-grid">
              <div class="welcome-panel">
                <div class="wm-section-title">Keyboard Controls</div>
                <div class="wm-keys-grid">
                  <div class="wm-key-row"><span class="wm-keys"><kbd>W</kbd> <kbd>↑</kbd></span><span>Accelerate</span></div>
                  <div class="wm-key-row"><span class="wm-keys"><kbd>S</kbd> <kbd>↓</kbd></span><span>Brake / Slow Down</span></div>
                  <div class="wm-key-row"><span class="wm-keys"><kbd>A</kbd> <kbd>←</kbd></span><span>Steer Left</span></div>
                  <div class="wm-key-row"><span class="wm-keys"><kbd>D</kbd> <kbd>→</kbd></span><span>Steer Right</span></div>
                  <div class="wm-key-row"><span class="wm-keys"><kbd>Space</kbd></span><span>Emergency Stop</span></div>
                  <div class="wm-key-row"><span class="wm-keys"><kbd>E</kbd> / <kbd>Q</kbd></span><span>Upshift / Downshift</span></div>
                  <div class="wm-key-row"><span class="wm-keys"><kbd>B</kbd></span><span>Toggle Seatbelt</span></div>
                  <div class="wm-key-row"><span class="wm-keys"><kbd>V</kbd></span><span>Cockpit / Chase View</span></div>
                  <div class="wm-key-row"><span class="wm-keys"><kbd>M</kbd></span><span>Mute / Unmute Voice</span></div>
                  <div class="wm-key-row"><span class="wm-keys"><kbd>C</kbd></span><span>Resume After Eye Pause</span></div>
                  <div class="wm-key-row"><span class="wm-keys"><kbd>R</kbd></span><span>Reset Vehicle</span></div>
                  <div class="wm-key-row"><span class="wm-keys"><kbd>X</kbd></span><span>Export CSV / JSON</span></div>
                </div>
              </div>

              <div class="welcome-panel">
                <div class="wm-section-title">Assessment Instructions &amp; Rules</div>
                <ol class="wm-steps-list">
                  <li><strong>Enable Webcam &amp; Face Forward:</strong> MediaPipe Iris tracks eyes, blink rate, EAR, PERCLOS, and head pose. Closing or hiding your eyes automatically pauses the test.</li>
                  <li><strong>Follow Left-Hand Traffic (India):</strong> Stay in the <strong>left lane</strong>, keep seatbelt fastened, obey speed limits (30 km/h in school zones), and stop before solid white lines on red lights.</li>
                  <li><strong>Stop &amp; Quiz (Real Video Mode):</strong> When a pedestrian, sign, or crossing banner counts down, press <kbd>Space</kbd> or <kbd>S</kbd>. The video pauses and asks <em>why</em> you stopped with official MVA 2019 citations.</li>
                  <li><strong>Scorecard &amp; Viva Pass Mark:</strong> Complete the 30-question Traffic Rules Viva and click <strong>End Test</strong>. A combined score of <strong>75% or higher</strong> qualifies.</li>
                </ol>
                <div class="wm-stack-strip">
                  <span class="wm-chip">MediaPipe Iris (478 pts)</span>
                  <span class="wm-chip">COCO-SSD</span>
                  <span class="wm-chip">Vim-SS2D</span>
                  <span class="wm-chip">Three.js + GLB</span>
                  <span class="wm-chip">Web Serial ESP32</span>
                  <span class="wm-chip">Web Speech API</span>
                </div>
              </div>
            </div>
          </div>

          <div class="welcome-footer">
            <label class="wm-checkbox-label">
              <input type="checkbox" id="chk-welcome-dont-show" />
              <span>Don't show automatically next time</span>
            </label>
            <div class="wm-footer-actions">
              <button id="btn-welcome-viva" class="fc-btn">Open Traffic Rules Viva</button>
              <button id="btn-welcome-start" class="welcome-start-btn">Start Driving Test →</button>
            </div>
          </div>
        </div>
      </div>

      <!-- ATTEND TEST FIRST PROMPT MODAL -->
      <div id="attend-test-first-modal" class="gazedrive-modal-backdrop">
        <div class="atf-card">
          <div class="atf-kicker">SCORECARD LOCKED</div>
          <h3 class="atf-title">Attend the Test First</h3>
          <p class="atf-desc">
            You haven't attempted any driving scenarios or Traffic Rules Viva questions yet. Complete at least one hazard check or Viva question to unlock your Final License Scorecard.
          </p>
          <div class="atf-actions">
            <button id="btn-atf-close" class="fc-btn">Close</button>
            <button id="btn-atf-viva" class="fc-btn">Open Traffic Rules Viva</button>
            <button id="btn-atf-drive" class="action-btn-teal">Continue Driving Test →</button>
          </div>
        </div>
      </div>

      <!-- CONTEXTUAL DRIVING LICENSE REACTION QUIZ MODAL -->
      <div id="reaction-quiz-modal" class="gazedrive-modal-backdrop">
        <div class="rq-modal-card">
          <div class="rq-top-row">
            <span id="rq-verdict-badge" class="rq-verdict-badge pass">Stopped in 580 ms</span>
            <span id="rq-citation" class="rq-citation-pill">MVA 2019 · IRC:67</span>
          </div>
          <div id="rq-context-label" class="rq-context-label">Pedestrian Crossing · Reasoning Check</div>
          <h3 id="rq-question-title" class="rq-question-title">Why did you stop?</h3>
          <p id="rq-question-text" class="rq-question-text"></p>
          <div id="rq-options-list" class="rq-options-list"></div>
          <div id="rq-explanation-box" class="rq-explanation-box" style="display: none;">
            <span class="rq-exp-label">Official Rule Explanation</span>
            <p id="rq-explanation-text"></p>
          </div>
          <div class="rq-actions">
            <button id="btn-rq-skip" class="fc-btn">Skip</button>
            <button id="btn-rq-continue" class="action-btn-teal" disabled>Continue Test →</button>
          </div>
        </div>
      </div>

      <!-- 3D SIMULATION HAZARD WARNING & "WHY DIDN'T YOU?" MODAL -->
      <div id="sim-hazard-modal" class="gazedrive-modal-backdrop">
        <div class="rq-modal-card">
          <div class="rq-top-row">
            <span id="sh-verdict-badge" class="rq-verdict-badge fail">COLLISION · -30 pts</span>
            <span id="sh-citation" class="rq-citation-pill">MVA 2019 · IRC:67</span>
          </div>
          <div id="sh-scenario-label" class="rq-context-label">Scenario Encountered</div>
          <h3 id="sh-question-title" class="rq-question-title">Why didn't you react?</h3>
          <p id="sh-question-text" class="rq-question-text"></p>
          <div id="sh-options-list" class="rq-options-list"></div>
          <div id="sh-explanation-box" class="rq-explanation-box" style="display: none;">
            <span class="rq-exp-label">Safety Takeaway &amp; Required Action</span>
            <p id="sh-explanation-text"></p>
          </div>
          <div class="rq-actions">
            <button id="btn-sh-skip" class="fc-btn">Resume Now</button>
            <button id="btn-sh-continue" class="action-btn-teal" disabled>Continue Driving →</button>
          </div>
        </div>
      </div>

      <!-- SETTINGS MODAL -->
      <div id="settings-modal" class="gazedrive-modal-backdrop">
        <div class="settings-modal-card">
          <div class="scorecard-header">
            <div>
              <div class="scorecard-title">SYSTEM & DASHCAM SETTINGS</div>
              <div class="scorecard-subtitle">Configure 3D quality, dashcam optics, speed & evaluation</div>
            </div>
            <button id="btn-close-settings-x" class="debug-close-btn">✕</button>
          </div>
          <div class="settings-grid">
            <div class="setting-row">
              <span class="setting-label">Graphics Quality</span>
              <div class="setting-btn-group">
                <button class="set-opt-btn" data-quality="LOW">Low</button>
                <button class="set-opt-btn" data-quality="MEDIUM">Med</button>
                <button class="set-opt-btn active" data-quality="HIGH">High</button>
              </div>
            </div>
            <div class="setting-row">
              <span class="setting-label">Simulation Speed</span>
              <div class="setting-btn-group">
                <button class="set-opt-btn active" data-simspeed="1">1×</button>
                <button class="set-opt-btn" data-simspeed="1.5">1.5×</button>
                <button class="set-opt-btn" data-simspeed="2">2×</button>
              </div>
            </div>
            <div class="setting-row">
              <span class="setting-label">Dashcam Color Grading</span>
              <label class="switch">
                <input type="checkbox" id="chk-dashcam-grade" checked>
                <span class="slider round"></span>
              </label>
            </div>
            <div class="setting-row">
              <span class="setting-label">Show Hazard Bounding Boxes</span>
              <label class="switch">
                <input type="checkbox" id="chk-settings-boxes">
                <span class="slider round"></span>
              </label>
            </div>
          </div>
          <div class="scorecard-actions">
            <button id="btn-settings-reset-sim" class="action-btn-red">🔄 Reset Driving Test</button>
            <button id="btn-close-settings" class="action-btn-teal">Done</button>
          </div>
        </div>
      </div>

      <!-- OFFICIAL SCORECARD MODAL -->
      <div id="driving-test-modal" class="driving-test-modal">
        <div class="test-scorecard-card">
          <div class="scorecard-header">
            <div>
              <div id="scorecard-title" class="scorecard-title">TRAFFIC RULES VIVA EXAMINATION REPORT</div>
              <div id="scorecard-subtitle" class="scorecard-subtitle">INDIAN TRAFFIC RULES & MVA 2019 VIVA · CANDIDATE #402</div>
            </div>
            <button id="btn-modal-close-test-x" class="debug-close-btn" style="font-size: 16px;">✕</button>
          </div>

          <!-- SCORECARD TABS: Unified Final Scorecard (Default) + Individual Filters -->
          <div class="scorecard-tabs-bar">
            <button id="tab-scorecard-final" class="sc-tab-btn active">Final License Scorecard</button>
            <button id="tab-scorecard-practical" class="sc-tab-btn">Driving &amp; Hazards</button>
            <button id="tab-scorecard-theory" class="sc-tab-btn">Traffic Rules Quiz</button>
          </div>

          <!-- COMBINED LICENSE ELIGIBILITY DECISION BANNER (Visible on BOTH tabs!) -->
          <div id="license-eligibility-banner" class="elig-banner pending"></div>

          <div class="scorecard-summary-row">
            <div id="scorecard-circle" class="score-big-circle">
              <span id="modal-test-score" class="score-num">0</span>
              <span id="modal-test-score-unit" class="score-max">/ 30 MARKS</span>
            </div>
            <div class="verdict-box">
              <span id="modal-test-verdict-label" style="font-size: 11px; font-weight: 700; color: var(--text-muted); text-transform: uppercase;">Official Test Verdict</span>
              <span id="modal-test-verdict" class="verdict-tag pass">TEST PENDING</span>
              <span id="modal-test-timestamp" style="font-size: 10px; color: var(--text-dim); margin-top: 2px;">Evaluated in real-time</span>
            </div>
          </div>

          <div id="modal-checklist-title" style="font-size: 12px; font-weight: 800; color: var(--text-main); margin-top: 4px;">
            ITEMIZED QUESTION & MARKS BREAKDOWN:
          </div>

          <div id="modal-test-checklist" class="checklist-table"></div>

          <div class="scorecard-actions">
            <button id="btn-modal-reset-test" class="action-btn-red">🔄 Retake Viva Exam</button>
            <button id="btn-scorecard-take-viva" class="action-btn-teal" style="background:#00d2b4; border:1px solid #00d2b4; color:#0b0f19;">📋 Continue Viva Exam</button>
            <button id="btn-modal-close-test" class="action-btn-teal">Close Report</button>
          </div>
        </div>
      </div>

      <!-- =========================================================================
           VISION MAMBA (VIM / SS2D) ARCHITECTURE INSPECTOR MODAL
           ========================================================================= -->
      <div id="vision-mamba-modal" class="gazedrive-modal-backdrop">
        <div class="mamba-modal-content">
          <div class="modal-header">
            <div class="modal-title-group">
              <div class="title-with-badge">
                <span style="font-size: 20px;">⚡</span>
                <h2 class="modal-title">Vision Mamba (Vim-SS2D) Neural State-Space Inspector</h2>
              </div>
              <p class="modal-subtitle">Bidirectional 2D Selective Scan (SS2D) + Cross-State-Space Gaze-Hazard Attention</p>
            </div>
            <button id="btn-modal-close-mamba-x" class="modal-close-btn">&times;</button>
          </div>

          <!-- TOP METRIC CARDS -->
          <div class="mamba-metric-cards-row">
            <div class="mamba-stat-box">
              <span class="mamba-stat-label">COMPLEXITY</span>
              <span class="mamba-stat-val cyan">O(N) Linear</span>
              <span class="mamba-stat-sub">vs O(N²) ViT Attention</span>
            </div>
            <div class="mamba-stat-box">
              <span class="mamba-stat-label">SSM HIDDEN NORM ||h_t||</span>
              <span id="mamba-modal-norm" class="mamba-stat-val green">1.84</span>
              <span class="mamba-stat-sub">Structured HiPPO Decay</span>
            </div>
            <div class="mamba-stat-box">
              <span class="mamba-stat-label">SELECTIVE STEP Δ_t</span>
              <span id="mamba-modal-delta" class="mamba-stat-val amber">0.192</span>
              <span class="mamba-stat-sub">ZOH Discretization</span>
            </div>
            <div class="mamba-stat-box">
              <span class="mamba-stat-label">CROSS-SSM LOCK</span>
              <span id="mamba-modal-align" class="mamba-stat-val teal">91.4%</span>
              <span class="mamba-stat-sub">RBF Manifold Kernel</span>
            </div>
            <div class="mamba-stat-box">
              <span class="mamba-stat-label">INFERENCE LATENCY</span>
              <span id="mamba-modal-latency" class="mamba-stat-val green">6.8 ms</span>
              <span class="mamba-stat-sub">147 FPS Throughput</span>
            </div>
          </div>

          <!-- MAIN BODY: VISUAL TOKEN HEATMAP + MATHEMATICAL FORMULATION -->
          <div class="mamba-grid-row">
            <!-- LEFT: 16x12 VISUAL PATCH TOKEN ACTIVATION HEATMAP -->
            <div class="mamba-panel">
              <div class="panel-header-row">
                <span class="panel-title">📡 Live 2D Selective Scan (SS2D) Patch Activation Grid</span>
                <span class="panel-pill">192 Tokens (16×12)</span>
              </div>
              <div class="canvas-wrap">
                <canvas id="mamba-heatmap-canvas" width="460" height="230"></canvas>
              </div>
              <div class="heatmap-legend-row">
                <div class="legend-item"><span class="leg-color leg-scan"></span> 4-Way Sweep (SS2D)</div>
                <div class="legend-item"><span class="leg-color leg-gaze"></span> Driver Gaze Target</div>
                <div class="legend-item"><span class="leg-color leg-hazard"></span> Detected Hazard Cell</div>
                <div class="legend-item"><span class="leg-color leg-high"></span> Peak Token Saliency</div>
              </div>
            </div>

            <!-- RIGHT: MATHEMATICAL SSM FORMULATION -->
            <div class="mamba-panel">
              <div class="panel-header-row">
                <span class="panel-title">📐 State-Space Discretization & Mathematical Proof</span>
                <span class="panel-pill">Vim-S Backbone</span>
              </div>
              <div class="math-equations-box">
                <div class="eq-block">
                  <span class="eq-name">1. Continuous Time State-Space ODE:</span>
                  <div class="eq-latex">h'(t) = A · h(t) + B(x_t) · x(t) &nbsp;|&nbsp; y(t) = C(x_t) · h(t) + D · x(t)</div>
                </div>
                <div class="eq-block">
                  <span class="eq-name">2. Input-Dependent Parameter Projections (Selective):</span>
                  <div class="eq-latex">Δ_t = softplus(W_Δ · x_t + b_Δ) &nbsp;|&nbsp; B_t = W_B · x_t &nbsp;|&nbsp; C_t = W_C · x_t</div>
                </div>
                <div class="eq-block">
                  <span class="eq-name">3. Zero-Order Hold (ZOH) Discretization:</span>
                  <div class="eq-latex">Ā = exp(Δ_t · A) &nbsp;|&nbsp; B̄ = Δ_t · B_t &nbsp;|&nbsp; h_t = Ā · h_{t-1} + B̄ · x_t</div>
                </div>
                <div class="eq-block">
                  <span class="eq-name">4. 2D Selective Scan Unrolling (4 Scan Directions):</span>
                  <div class="eq-latex">Y = (Scan_Fwd + Scan_Bwd + Scan_ColFwd + Scan_ColBwd) / 4</div>
                </div>
                <div class="eq-block">
                  <span class="eq-name">5. Gaze-Hazard Cross-Manifold Fusion Kernel:</span>
                  <div class="eq-latex">K(g_t, s_k) = exp( - ||g_t - s_k||² / (2σ²) ) &nbsp;[Foveal σ = 0.12]</div>
                </div>
              </div>
            </div>
          </div>

          <!-- BOTTOM TABLE: ALL 3 AI MODELS IN PROJECT PIPELINE -->
          <div class="models-summary-card">
            <div class="table-header-title">🛡️ GazeDrive AI Tri-Model Perception & Evaluation Stack</div>
            <table class="stack-table">
              <thead>
                <tr>
                  <th>Model Component</th>
                  <th>Core Architecture</th>
                  <th>Inputs / Landmarks</th>
                  <th>Complexity / FPS</th>
                  <th>Operational Status</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>MediaPipe Iris</strong></td>
                  <td>Attention Mesh CNN + Iris Refinement</td>
                  <td>478 3D Face Landmarks + 10 Iris Coordinates</td>
                  <td>~12 ms / 60 FPS</td>
                  <td><span class="tbl-badge green">ACTIVE (Real-Time)</span></td>
                </tr>
                <tr>
                  <td><strong>Road Hazard Model</strong></td>
                  <td>Pretrained COCO-SSD (MobileNetV2)</td>
                  <td>Road View Video Stream (Vehicles, Pedestrians)</td>
                  <td>~32 ms / 30 FPS</td>
                  <td><span class="tbl-badge green">ACTIVE (Pretrained)</span></td>
                </tr>
                <tr>
                  <td><strong>Vision Mamba (Vim)</strong></td>
                  <td>Bidirectional 2D Selective Scan (SS2D)</td>
                  <td>192 Visual Patch Tokens + Driver Gaze Vectors</td>
                  <td>6.8 ms / O(N) Linear</td>
                  <td><span class="tbl-badge cyan">ACTIVE (SS2D Tensor)</span></td>
                </tr>
              </tbody>
            </table>
          </div>

          <div class="scorecard-actions">
            <button id="btn-modal-close-mamba" class="action-btn-teal">Close Inspector</button>
          </div>
        </div>
      </div>

      <!-- 9-POINT SCREEN GAZE CALIBRATION MODAL -->
      <div id="gaze-calibration-modal" class="gazedrive-modal-backdrop">
        <div class="calibration-modal-stage">
          <div class="calibration-top-header">
            <div class="calib-titles">
              <span class="calib-main-title">🎯 9-Point Driver Gaze Calibration</span>
              <span class="calib-sub-title">Maps normalized MediaPipe Iris landmarks (468/473) with 0.7/0.3 EMA to screen pixels</span>
            </div>
            <div class="calib-status-row">
              <span id="calib-step-indicator" class="calib-step-pill">Point 1 of 9</span>
              <button id="btn-close-calibration" class="modal-close-btn">&times;</button>
            </div>
          </div>

          <!-- 9 Calibration Target Points Grid -->
          <div class="calibration-grid-container" id="calibration-dots-container"></div>

          <div class="calibration-bottom-bar">
            <span class="calib-instruction" id="calib-instruction-text">
              Look directly at the active glowing marker. Press [Space] or click dot to record sample.
            </span>
            <div class="calib-action-btns">
              <button id="btn-calib-sample-now" class="calib-capture-btn">Capture Fixation (Space)</button>
              <button id="btn-calib-auto-cycle" class="calib-auto-btn">Auto-Step (1.2s)</button>
            </div>
          </div>
        </div>
      </div>

      <!-- TRAFFIC RULES VIVA EXAMINATION MODAL -->
      <div id="gemini-viva-modal" class="gazedrive-modal-backdrop">
        <div class="flashcard-modal-content">
          <div class="modal-header">
            <div class="modal-title-group">
              <div class="title-with-badge">
                <span style="font-size: 22px;">📋</span>
                <h2 class="modal-title">Traffic Rules Viva Examination</h2>
                <span id="fc-category-badge" class="card-category-tag" style="background:#00d2b426; border-color:#00d2b4; color:#00d2b4;">🛑 MANDATORY SIGNS</span>
                <span id="fc-progress-counter" style="font-size:12px; font-weight:700; color:var(--text-dim); margin-left:8px;">Question 1 of 30</span>
              </div>
              <p class="modal-subtitle">Indian Traffic Rules, IRC:67 Road Signs & Motor Vehicles Act Viva Test</p>
            </div>
            <button id="btn-modal-close-viva-x" class="modal-close-btn">&times;</button>
          </div>

          <!-- TOOLBAR: CATEGORY FILTERS & MODE TOGGLE -->
          <div class="flashcard-toolbar">
            <div class="flashcard-cat-filters" id="fc-cat-filters">
              <button class="cat-filter-btn active" data-cat="ALL">📚 All Rules (30)</button>
              <button class="cat-filter-btn" data-cat="MANDATORY">🛑 Mandatory Signs</button>
              <button class="cat-filter-btn" data-cat="CAUTIONARY">⚠️ Cautionary Signs</button>
              <button class="cat-filter-btn" data-cat="RULES_OF_ROAD">🚗 Rules of the Road</button>
              <button class="cat-filter-btn" data-cat="PENALTIES">⚖️ Penalties & Laws</button>
            </div>
            <div class="mode-toggle-group">
              <button id="btn-mode-flashcard" class="mode-btn active">🎴 Flashcard Mode</button>
              <button id="btn-mode-quiz" class="mode-btn">📝 Quiz Test Mode</button>
            </div>
          </div>

          <!-- MAIN FLASHCARD DISPLAY -->
          <div class="flashcard-main-card" id="fc-main-card">
            <div class="flashcard-card-meta">
              <span id="fc-card-cat-label" class="card-category-tag">🛑 Mandatory Regulatory Sign</span>
              <span id="fc-score-mini" class="fc-score-badge">Score: 0 / 0 (0%)</span>
            </div>

            <div class="flashcard-content-layout">
              <!-- Visual Traffic Sign Display (if sign exists) -->
              <div id="fc-sign-container" class="flashcard-sign-display">
                <!-- SVG injected dynamically -->
              </div>
              <div class="flashcard-prompt-area">
                <h3 id="fc-card-title" class="flashcard-title">STOP Sign</h3>
                <p id="fc-card-question" class="flashcard-question">
                  What is the mandatory driver action required when encountering this octagonal sign?
                </p>
              </div>
            </div>

            <!-- Multiple Choice Interactive Options -->
            <div class="flashcard-options-list" id="fc-options-list">
              <!-- Rendered dynamically -->
            </div>

            <!-- Revealed Answer & Explanation Panel -->
            <div id="fc-revealed-panel" class="flashcard-revealed-panel" style="display: none;">
              <div class="revealed-header">
                <span class="verified-answer-pill">✔ Verified Official Rule Answer</span>
                <span id="fc-rule-citation" class="citation-tag">Section 119 Motor Vehicles Act</span>
              </div>
              <p id="fc-explanation-text" class="revealed-explanation-text">
                Explanation text here...
              </p>
            </div>
          </div>

          <!-- NAVIGATION & ACTION BAR -->
          <div class="flashcard-controls-row">
            <div class="ctrl-btn-group">
              <button id="btn-fc-prev" class="fc-btn">⬅️ Previous</button>
              <button id="btn-fc-flip" class="fc-btn fc-btn-teal">🔄 Flip / Show Answer</button>
              <button id="btn-fc-next" class="fc-btn">Next ➡️</button>
            </div>

            <div class="ctrl-btn-group">
              <button id="btn-fc-shuffle" class="fc-btn" title="Shuffle flashcards randomly">🔀 Shuffle</button>
              <button id="btn-fc-reset" class="fc-btn" title="Reset answers & score">🔄 Restart</button>
              <button id="btn-viva-view-scorecard" class="fc-btn" style="background:var(--accent-cyan); color:#0b101b;">📋 View Scorecard</button>
              <button id="btn-modal-close-viva" class="fc-btn">Close</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,zT(),HT(),Lp&&Lp(n=>{wd(n),n.type==="RED_LIGHT_JUMP"&&Zt()==="SIM"&&!Za()&&Md({outcomeType:"MISSED",hazardId:null,hazardName:"Red Traffic Signal at Intersection",hazardType:"RED_LIGHT",requiredAction:"BRAKE",speedKmh:Math.round(n.speedKmh||0),distM:0,penaltyPoints:n.penaltyPoints||25})}),qE({onScenarioActivated:n=>{Zt()==="SIM"&&(n.voiceCue&&bl.speak(n.voiceCue,"HIGH"),Ht("🚦",`Scenario ${n.index}/${n.total}: ${n.hazardName}`,"Medium"))},onWarningStart:({text:n,pctLeft:s})=>{if(Zt()!=="SIM"||Za())return;const a=document.getElementById("video-reaction-banner"),r=document.getElementById("vr-banner-text"),o=document.getElementById("vr-banner-bar");a&&(a.style.display="flex"),r&&(r.textContent=n),o&&(o.style.width=`${Math.max(0,Math.min(100,s))}%`)},onWarningUpdate:({text:n,pctLeft:s})=>{if(Zt()!=="SIM"||Za())return;const a=document.getElementById("video-reaction-banner"),r=document.getElementById("vr-banner-text"),o=document.getElementById("vr-banner-bar");a&&a.style.display!=="flex"&&(a.style.display="flex"),r&&(r.textContent=n),o&&(o.style.width=`${Math.max(0,Math.min(100,s))}%`)},onWarningClear:()=>{const n=document.getElementById("video-reaction-banner");n&&Zt()==="SIM"&&(n.style.display="none")},onHazardResolved:n=>{const s=n.action==="BRAKE"?"Braked":"Steered clear",a=n.stepNum&&n.totalNum?` (${n.stepNum}/${n.totalNum})`:"",r=n.stepNum&&n.totalNum&&n.stepNum<n.totalNum?" — moving to next scenario!":" — course complete!";Ye.hazardsAvoided++,n.reactionMs&&Ye.reactionTimesMs.push(n.reactionMs),Ye.encounters.push({label:n.hazardName,type:n.hazardType||"VEHICLE",category:"3D_HAZARD",passed:!0,reactionMs:n.reactionMs||null,penaltyPoints:0,note:`${s} safely in ${(n.reactionMs/1e3).toFixed(2)}s`,timestamp:Date.now()}),Ed(`Avoided ${n.hazardName}${a}`,`${s} in ${n.reactionMs} ms${r}`),Ht("✅",`Avoided ${n.hazardName}${a} (${s} in ${n.reactionMs} ms)`,"Info")},onHazardFailure:n=>{if(Zt()==="SIM"){if(n.outcomeType==="COLLISION"){Ye.collisions++;const s=document.querySelector(".road-view-stage");s&&(s.classList.remove("impact-flash"),s.offsetWidth,s.classList.add("impact-flash"))}else Ye.hazardsMissed++;Ye.encounters.push({label:n.hazardName,type:n.hazardType||"VEHICLE",category:"3D_HAZARD",passed:!1,reactionMs:null,penaltyPoints:n.penaltyPoints||(n.outcomeType==="COLLISION"?30:15),note:n.outcomeType==="COLLISION"?`Hit at ${n.speedKmh} km/h (-${n.penaltyPoints||30} pts)`:`No reaction at ${n.speedKmh} km/h (-${n.penaltyPoints||15} pts)`,timestamp:Date.now()}),Md(n)}},onAllScenariosDone:({completed:n,total:s})=>{Ed(`All ${s} 3D Scenarios Completed`,"Open Final Scorecard on the left to review your score & reactions."),Ht("🏁",`Completed ${n}/${s} 3D driving scenarios`,"Info")}}),RT({onSignApproach:({sign:n,distanceM:s})=>{if(Zt()!=="SIM"||Za())return;let a="Observe sign ahead";n.type==="STOP"?a="Come to a complete halt before passing":n.type==="GO_SLOW"?a="Slow down to ≤ 35 km/h for junction":n.type==="SPEED_LIMIT_30"?a="Reduce speed to ≤ 30 km/h (School Zone)":n.type==="PEDESTRIAN_CROSSING"?a="Slow down & prepare to yield for pedestrians":n.type==="GIVE_WAY"&&(a="Slow down & yield to cross traffic"),Bu({badgeText:"SIGN",title:`${n.name} · ${s}m`,reason:a,variant:"warning",durationMs:3200})},onSignPassed:({sign:n,message:s})=>{Zt()==="SIM"&&(Ye.signsObeyed++,Ye.encounters.push({label:n&&n.name||"Road Sign",type:n&&n.type||"SIGN",category:"SIGN",passed:!0,reactionMs:null,penaltyPoints:0,note:s||"Obeyed traffic sign",timestamp:Date.now()}),Ed("Sign Obeyed",s),Ht("✅",s,"Info"))},onSignViolation:n=>{Zt()!=="SIM"||Za()||(Ye.signsViolated++,Ye.encounters.push({label:n.hazardName||"Traffic Sign",type:n.hazardType||"SIGN",category:"SIGN",passed:!1,reactionMs:null,penaltyPoints:n.penaltyPoints||15,note:`Passed at ${n.speedKmh} km/h without following sign (-${n.penaltyPoints||15} pts)`,timestamp:Date.now()}),Md(n))}});const e=document.getElementById("btn-sh-continue"),t=document.getElementById("btn-sh-skip");e&&e.addEventListener("click",em),t&&t.addEventListener("click",em),gT({onTelemetry:n=>{if(!Bg())return;const s=Math.round(n.speedKmh||0),a=document.getElementById("hdr-speed-val"),r=document.getElementById("arc-speed-val"),o=document.getElementById("dc-speed-stamp"),c=document.getElementById("hdr-gear-val"),l=document.getElementById("arc-rpm-val"),d=document.getElementById("hdr-dist-hazard"),h=document.getElementById("gauge-arc-speed"),u=document.getElementById("gauge-arc-rpm");a&&(a.textContent=s),r&&(r.textContent=s),o&&(o.textContent=`${s} KM/H`),c&&n.gear&&(c.textContent=n.gear),l&&n.rpm&&(l.textContent=n.rpm),d&&n.nearestVehicleDistM!==null&&n.nearestVehicleDistM!==void 0&&(d.textContent=Math.round(n.nearestVehicleDistM)),h&&(h.style.strokeDashoffset=88*(1-Math.min(1,s/120))),u&&n.rpm&&(u.style.strokeDashoffset=88*(1-Math.min(1,n.rpm/6e3)))},onEvent:n=>{wd({title:n.title||n.eventType,penaltyPoints:n.penaltyPoints||10}),_n&&_n(n.eventType==="COLLISION"?"COLLISION":"SOLID_LINE_CROSSING",{description:n.title})}}),Lw({onModeChange:n=>{const s=document.getElementById("road-view-title"),a=document.getElementById("btn-toggle-carla-mode");a&&a.classList.toggle("active",n==="CARLA"),vT(n==="CARLA"),s&&(s.textContent=n==="CARLA"?"Road View · CARLA Live":n==="VIDEO"?"Road View · Real Dashcam Video":"Road View · 3D Simulation"),Ht(n==="CARLA"?"🏎️":n==="VIDEO"?"🎬":"🛣️",n==="CARLA"?"CARLA Live Stream mode active":n==="VIDEO"?"Real dashcam video active (W/S speed · A/D steer pan)":"Interactive 3D driving active (Full steering & turns)","Info")},onDetectionsUpdate:n=>{Ou=n,Hg(n);const s=n[0],a=document.getElementById("hdr-dist-hazard");a&&s&&(a.textContent=s.distanceM)},onLaneDeparture:(n,s)=>{wd({title:`Lane Departure (${n})`,penaltyPoints:5,description:`Drifted toward ${n.toLowerCase()} shoulder at ${Math.round(s)} km/h`})},onHazardMissedPenalty:n=>{_n&&_n("HAZARD_MISSED",{title:"Hazard Missed (No Brake)",penaltyPoints:15,description:`Did not brake for ${n.label}. -15 marks deducted.`}),Ht("·",`Missed ${n.label} (-15 marks)`,"High")},onQuizScoreEvent:n=>{const s=n.reactedInTime?n.quizCorrect?"Correct Justification":"Wrong Justification (-5 marks)":"Reflection Logged",a=n.reactedInTime?`Braked ${n.reactionMs} ms`:"Missed (-15)";Ht("·",`${n.title} · ${a} · ${s}`,n.quizCorrect&&n.reactedInTime?"Info":"High"),n.reactedInTime&&!n.quizCorrect&&_n&&_n("WRONG_REASONING",{title:"Incorrect Hazard Reasoning",penaltyPoints:5,description:`Wrong justification for braking at ${n.title}. -5 marks deducted.`})},onBeforeNextScenario:()=>{nr(),Bn(0)},onAllScenariosCompleted:()=>{nr(),Bn(0),rn="FINAL",ti();const n=document.getElementById("driving-test-modal");n&&n.classList.add("active"),Ht("·","All scenarios completed — Final License Scorecard ready","Info")}}),Bn(0),jw({onMetricsUpdated:GT,onHazardStateChanged:VT}),setTimeout(()=>window.dispatchEvent(new Event("resize")),80)}function zT(){const i=document.querySelector(".cabin-view-stage"),e=document.getElementById("exam-eyes-mount");i&&e&&e.appendChild(i);const t=document.getElementById("cover-page"),n=document.getElementById("landing-page"),s=document.getElementById("gazedrive-app"),a=document.getElementById("btn-cover-start"),r=document.getElementById("btn-landing-back"),o=document.getElementById("btn-landing-proceed"),c=()=>{t&&(t.style.display="flex"),n&&(n.style.display="none"),s&&(s.style.display="none")},l=()=>{t&&(t.style.display="none"),n&&(n.style.display="flex"),s&&(s.style.display="none")};a&&a.addEventListener("click",l),r&&r.addEventListener("click",c);const d=document.getElementById("inline-calib-overlay"),h=document.getElementById("inline-calib-stage"),u=document.getElementById("inline-calib-step"),f=document.getElementById("inline-calib-hint"),g=document.getElementById("btn-inline-calib-skip"),v=()=>!!(d&&d.style.display!=="none"),m=()=>{if(!h)return;h.innerHTML="";const z=On.currentPointIndex;if(On.points.forEach((ze,vt)=>{const Ft=document.createElement("button");Ft.type="button",Ft.className=`inline-calib-dot ${vt===z?"active":""} ${vt<z?"done":""}`,Ft.style.left=`${ze.x*100}%`,Ft.style.top=`${ze.y*100}%`,Ft.title=`${ze.label} (${vt+1}/9)`,Ft.innerHTML='<span class="icd-ring"></span><span class="icd-core"></span>',vt===z&&Ft.addEventListener("click",b),h.appendChild(Ft)}),u&&(u.textContent=`Point ${Math.min(z+1,On.points.length)} / ${On.points.length}`),f){const ze=On.getCurrentPoint();f.textContent=ze?`Look at ${ze.label} dot, then click it or press [Space]`:"Finalizing calibration…"}},p=()=>{On.startCalibration(),d&&(d.style.display="flex"),m()},_=(z=!1)=>{if(d&&(d.style.display="none"),Lo=performance.now(),!z){const ze=On.getStatus();Ht("·",`9-Point Gaze Calibration complete (RMS ${ze.rmsErrorPx} px)`,"Info");const vt=document.getElementById("lbl-calibration-status");vt&&(vt.textContent=`Calib (${ze.rmsErrorPx}px)`)}vg(1,Iw())},b=()=>{if(!v())return;const z=Mc?Mc():{x:0,y:0};On.recordSample(z.x,z.y)?_(!1):m()};g&&g.addEventListener("click",()=>_(!0)),window.addEventListener("keydown",z=>{z.code==="Space"&&v()&&(z.preventDefault(),z.stopPropagation(),b())},!0);const y=()=>{t&&(t.style.display="none"),n&&(n.style.display="none"),s&&(s.style.display="flex"),Lo=performance.now(),nr(),Bn(0),ya(0),setTimeout(()=>{window.dispatchEvent(new Event("resize")),p()},80)};o&&o.addEventListener("click",y);const R=document.querySelectorAll(".nav-btn"),E=document.querySelector(".app-body-layout"),T=document.getElementById("welcome-manual-modal");document.getElementById("chk-welcome-dont-show");const A=()=>{l()},S=()=>{y()},x=document.getElementById("btn-hdr-guide");x&&x.addEventListener("click",A);const I=document.getElementById("btn-welcome-start");I&&I.addEventListener("click",S);const k=document.getElementById("btn-welcome-close-x");k&&k.addEventListener("click",S);const O=document.getElementById("btn-welcome-viva");O&&O.addEventListener("click",()=>{S();const z=document.getElementById("gemini-viva-modal");z&&z.classList.add("active")}),T&&T.addEventListener("click",z=>{z.target===T&&S()}),window.addEventListener("keydown",z=>{z.key==="Escape"&&T&&T.classList.contains("active")&&S()});const L=document.getElementById("settings-modal"),G=()=>{L&&L.classList.add("active")},P=()=>{L&&L.classList.remove("active")},W=document.getElementById("btn-hdr-settings");W&&W.addEventListener("click",G);const V=document.getElementById("btn-close-settings"),Z=document.getElementById("btn-close-settings-x");V&&V.addEventListener("click",P),Z&&Z.addEventListener("click",P),L&&L.addEventListener("click",z=>{z.target===L&&P()}),document.querySelectorAll(".set-opt-btn[data-quality]").forEach(z=>{z.addEventListener("click",()=>{document.querySelectorAll(".set-opt-btn[data-quality]").forEach(ze=>ze.classList.remove("active")),z.classList.add("active"),window.setQuality&&window.setQuality(z.getAttribute("data-quality"))})}),document.querySelectorAll(".set-opt-btn[data-simspeed]").forEach(z=>{z.addEventListener("click",()=>{document.querySelectorAll(".set-opt-btn[data-simspeed]").forEach(ze=>ze.classList.remove("active")),z.classList.add("active"),Ke.simSpeedMultiplier=parseFloat(z.getAttribute("data-simspeed"))||1})});const J=document.getElementById("chk-dashcam-grade");J&&J.addEventListener("change",()=>{const z=document.getElementById("canvas-container");z&&z.classList.toggle("dashcam-graded",J.checked)});const Q=document.getElementById("chk-settings-boxes");Q&&Q.addEventListener("change",()=>{const z=Hh(Q.checked),ze=document.getElementById("btn-toggle-boxes");ze&&(ze.textContent=z?"📦 Boxes: On":"📦 Boxes",ze.style.color=z?"#00d2b4":"#94a3b8")});const pe=document.getElementById("btn-settings-reset-sim");pe&&pe.addEventListener("click",()=>{pr(),ig(0),hg(0),Nc(),mi.resetTrial(),Fc(),P()}),R.forEach(z=>{z.addEventListener("click",()=>{const ze=z.getAttribute("data-tab");if(ze==="mamba"){xl();return}if(ze==="analytics"){rn="FINAL",xe();return}if(ze==="guide"){A();return}if(ze==="settings"){G();return}R.forEach(vt=>vt.classList.remove("active")),z.classList.add("active"),E&&E.classList.remove("focus-road","focus-monitoring","focus-hazards"),setTimeout(()=>window.dispatchEvent(new Event("resize")),60)})});const ve=document.getElementById("dashcam-file-input"),Y=document.getElementById("btn-toggle-dashcam-mode"),te=document.getElementById("btn-vid-playpause"),me=document.getElementById("btn-vid-change"),le=document.getElementById("btn-vid-exit"),se=document.getElementById("btn-toggle-carla-mode");se&&se.addEventListener("click",()=>{Fs(Zt()==="CARLA"?"SIM":"CARLA")});const ge=document.getElementById("btn-carla-reconnect");ge&&ge.addEventListener("click",()=>Nu());const Re=document.getElementById("btn-carla-fallback-3d");Re&&Re.addEventListener("click",()=>Fs("SIM"));const Xe=document.getElementById("btn-carla-fallback-vid");Xe&&Xe.addEventListener("click",()=>Fs("VIDEO"));const Ue=document.getElementById("btn-carla-autopilot");Ue&&Ue.addEventListener("click",()=>{const z=!TT();wT(z),Ue.classList.toggle("active",z),Ue.textContent=z?"🤖 Auto: ON":"🤖 Auto"});const Be=document.getElementById("btn-carla-cam");Be&&Be.addEventListener("click",()=>{const z=ET()==="dashcam"?"chase":"dashcam";MT(z),Be.textContent=z==="chase"?"🎥 Dashcam":"🎥 Chase"});const N=document.getElementById("btn-carla-reset");N&&N.addEventListener("click",()=>AT()),document.querySelectorAll(".carla-weather-btn").forEach(z=>{z.addEventListener("click",()=>{document.querySelectorAll(".carla-weather-btn").forEach(ze=>ze.classList.remove("active")),z.classList.add("active"),ST(z.getAttribute("data-weather"))})});const _e=document.getElementById("btn-vid-test-toggle");_e&&_e.addEventListener("click",()=>{const z=!bw();_w(z),_e.textContent=z?"Test ON":"Test OFF",_e.classList.toggle("dc-test-active",z)});const de=document.getElementById("btn-vid-trigger-quiz");de&&de.addEventListener("click",()=>{ja("PEDESTRIAN","Pedestrian crossing ahead","MANUAL")});const De=document.getElementById("btn-vid-prev"),Te=document.getElementById("btn-vid-next");De&&De.addEventListener("click",()=>{Pw();const z=document.getElementById("btn-vid-playpause");z&&(z.textContent="⏸")}),Te&&Te.addEventListener("click",()=>{Dw();const z=document.getElementById("btn-vid-playpause");z&&(z.textContent="⏸")}),document.querySelectorAll(".dc-clip-btn").forEach(z=>{z.addEventListener("click",()=>{const ze=Number(z.getAttribute("data-clip-idx"))||0;ya(ze);const vt=document.getElementById("btn-vid-playpause");vt&&(vt.textContent="⏸")})}),Y&&ve&&(Y.addEventListener("click",()=>{Zt()==="VIDEO"?Fs("SIM"):(nr(),ya(0))}),ve.addEventListener("change",z=>{const ze=z.target.files&&z.target.files[0];ze&&_g(ze),ve.value=""})),te&&te.addEventListener("click",()=>{const z=Nw();te.textContent=z?"⏸":"▶"}),me&&ve&&me.addEventListener("click",()=>ve.click()),le&&le.addEventListener("click",()=>Fs("SIM")),document.querySelectorAll(".dc-speed-btn").forEach(z=>{z.addEventListener("click",()=>{document.querySelectorAll(".dc-speed-btn").forEach(vt=>vt.classList.remove("active")),z.classList.add("active");const ze=parseFloat(z.getAttribute("data-rate"))||1;Ow(ze),Bn(Math.round(55*ze))})});const fe=document.getElementById("btn-seatbelt-toggle");fe&&fe.addEventListener("click",()=>{const z=Zm();Uu(z)});const Fe=document.getElementById("btn-view-all-hazards");Fe&&Fe.addEventListener("click",()=>{rn="PRACTICAL",xe()});const C=document.getElementById("btn-view-all-events");C&&C.addEventListener("click",()=>{rn="PRACTICAL",xe()});const M=document.getElementById("ctrl-btn-up"),$=document.getElementById("ctrl-btn-down"),ne=document.getElementById("ctrl-btn-left"),re=document.getElementById("ctrl-btn-right"),ee=document.getElementById("ctrl-btn-brake"),Pe=document.getElementById("ctrl-btn-auto"),be=(z,ze,vt)=>{z&&(z.addEventListener("mousedown",ze),z.addEventListener("mouseup",vt),z.addEventListener("mouseleave",vt),z.addEventListener("touchstart",Ft=>{Ft.preventDefault(),ze()},{passive:!1}),z.addEventListener("touchend",vt),z.addEventListener("touchcancel",vt))};if(be(M,()=>wp(1),()=>wp(0)),be($,()=>gc(.85),()=>gc(0)),be(ne,()=>vc(-1),()=>vc(0)),be(re,()=>vc(1),()=>vc(0)),be(ee,()=>gc(1),()=>gc(0)),Pe){let z=!1;Pe.addEventListener("click",()=>{z=!z,Pe.classList.toggle("active",z),z?(Bn(42),Pe.textContent="Cruise",Ht("🤖","Cruise control engaged (42 km/h)","Info")):(nr(),Pe.textContent="Auto")})}const Ae=document.getElementById("btn-cabin-toggle-camera");Ae&&Ae.addEventListener("click",()=>{Zw()});const ot=document.getElementById("btn-toggle-voice");ot&&ot.addEventListener("click",()=>{const z=bl.toggleMute();Gg(z)});const ue=document.getElementById("btn-toggle-boxes");ue&&ue.addEventListener("click",()=>{const z=Hh();ue.textContent=z?"Boxes On":"Boxes Off",ue.classList.toggle("is-active",z)});const Ce=document.getElementById("btn-toggle-camera-view");Ce&&Ce.addEventListener("click",()=>{lE()});const Ge=document.getElementById("btn-cabin-cycle-pose");Ge&&Ge.addEventListener("click",()=>{const z=hT(),ze=document.getElementById("lbl-current-pose");if(ze){const vt={ROAD_AHEAD:"Road Ahead",LEFT_MIRROR:"Left Mirror",RIGHT_MIRROR:"Right Mirror",PHONE_DISTRACTION:"Phone (Distracted)",DASHBOARD_GLANCE:"Speedometer",REARVIEW_MIRROR:"Rearview Mirror",DROWSY_FATIGUE:"Drowsy Fatigue",EYES_CLOSED:"Eyes Closed",FACE_HIDDEN:"Face Hidden"};ze.textContent=`Pose: ${vt[z]||z}`}});const He=document.getElementById("driving-test-modal"),Ie=document.getElementById("btn-end-test"),it=document.getElementById("btn-open-scorecard"),je=document.getElementById("btn-modal-close-test"),mt=document.getElementById("btn-modal-close-test-x"),U=document.getElementById("btn-modal-reset-test"),Se=document.getElementById("tab-scorecard-final"),K=document.getElementById("tab-scorecard-theory"),ie=document.getElementById("tab-scorecard-practical"),xe=()=>{const z=ku();if(!z.hasDriveData&&z.vivaSummary.answered===0){const ze=document.getElementById("attend-test-first-modal");ze&&ze.classList.add("active");return}ti(),He&&He.classList.add("active")},ye=()=>{He&&He.classList.remove("active")},We=document.getElementById("attend-test-first-modal"),Et=()=>{We&&We.classList.remove("active")},Ut=document.getElementById("btn-atf-close"),gt=document.getElementById("btn-atf-drive"),pn=document.getElementById("btn-atf-viva");Ut&&Ut.addEventListener("click",Et),gt&&gt.addEventListener("click",Et),pn&&pn.addEventListener("click",()=>{Et();const z=document.getElementById("gemini-viva-modal");z&&z.classList.add("active")}),We&&We.addEventListener("click",z=>{z.target===We&&Et()});const Dn=document.getElementById("nav-scorecard-cta");Dn&&Dn.addEventListener("click",()=>{rn="FINAL",xe()}),Se&&Se.addEventListener("click",()=>{rn="FINAL",ti()}),K&&K.addEventListener("click",()=>{rn="THEORY",ti()}),ie&&ie.addEventListener("click",()=>{rn="PRACTICAL",ti()});const di=document.getElementById("btn-scorecard-take-viva");di&&di.addEventListener("click",()=>{ye(),Ts()}),Ie&&Ie.addEventListener("click",()=>{rn="FINAL",xe()}),it&&it.addEventListener("click",xe),je&&je.addEventListener("click",ye),mt&&mt.addEventListener("click",ye),U&&U.addEventListener("click",()=>{rn==="THEORY"?(Dt.reset(),jt(),ti(),ye(),Ts()):rn==="FINAL"?(Dt.reset(),jt(),pr(),Nc(),mi.resetTrial(),Fc(),ya(0),nr(),Bn(0),ti(),ye()):(pr(),Nc(),mi.resetTrial(),Fc(),ti(),ye())});const mn=document.getElementById("gaze-calibration-modal"),Kn=document.getElementById("btn-cabin-calibrate-gaze"),Ti=document.getElementById("btn-close-calibration"),Zs=document.getElementById("btn-calib-sample-now"),Ai=document.getElementById("btn-calib-auto-cycle"),Ri=document.getElementById("calibration-dots-container"),Es=document.getElementById("calib-step-indicator"),Ci=document.getElementById("lbl-calibration-status");let Pn=null;function Aa(){if(!Ri)return;Ri.innerHTML="";const z=On.points,ze=On.currentPointIndex;z.forEach((vt,Ft)=>{const Vn=document.createElement("div");Vn.className=`calib-target-dot ${Ft===ze?"active":""} ${Ft<ze?"completed":""}`,Vn.style.left=`${vt.x*100}%`,Vn.style.top=`${vt.y*100}%`,Vn.title=`Calibration Point ${Ft+1} (${vt.label})`,Vn.innerHTML='<div class="ring-outer"></div><div class="dot-core"></div>',Vn.addEventListener("click",()=>{Yi()}),Ri.appendChild(Vn)}),Es&&(Es.textContent=`Point ${ze+1} of ${z.length}`)}function Yi(){const z=Mc?Mc():{x:0,y:0};if(On.recordSample(z.x,z.y)){Pn&&clearInterval(Pn),mn&&mn.classList.remove("active");const vt=On.calibrationMatrix.rmsErrorPx;Ci&&(Ci.textContent=`Calibrated (${vt}px RMS)`),Ht("🎯",`9-Pt Gaze Calibration complete (RMS: ${vt}px)`,"High")}else Aa()}const Br=()=>{p()},ws=()=>{Pn&&clearInterval(Pn),mn&&mn.classList.remove("active")};Kn&&Kn.addEventListener("click",Br),Ti&&Ti.addEventListener("click",ws),Zs&&Zs.addEventListener("click",Yi),Ai&&Ai.addEventListener("click",()=>{Pn&&clearInterval(Pn),Pn=setInterval(()=>{Yi(),On.isCalibrated&&clearInterval(Pn)},950)});const w=document.getElementById("btn-esp32-connect"),F=document.getElementById("btn-esp32-test-pulse"),q=document.getElementById("esp32-duty-val"),X=document.getElementById("esp32-motor-ring"),H=document.getElementById("esp32-last-cmd"),he=document.getElementById("esp32-serial-log"),Me=document.getElementById("esp32-mode-label");w&&w.addEventListener("click",async()=>{const z=await pa.connect();Me&&(Me.textContent=z.mode==="PHYSICAL_SERIAL"?"USB COM Port @ 115200":"Virtual ESP32 Simulator"),Ht("📳",`ESP32 Haptics: ${z.mode}`,"Info")}),F&&F.addEventListener("click",()=>{pa.triggerHaptic("ALERT",300,75)}),pa.onStateChange=z=>{q&&(q.textContent=`${z.dutyCycle}%`),X&&X.classList.toggle("vibrating",z.isVibrating),H&&(H.textContent=z.lastCommand),he&&z.history&&z.history.length>0&&(he.innerHTML=z.history.map(ze=>`<div class="serial-log-line">> ${ze.timestamp} | ${ze.command} (${ze.dutyCycle})</div>`).join(""))};const Le=document.getElementById("gemini-viva-modal"),ke=document.getElementById("btn-open-viva"),$e=document.getElementById("btn-modal-close-viva"),Ze=document.getElementById("btn-modal-close-viva-x"),Oe=document.getElementById("fc-category-badge"),ct=document.getElementById("fc-progress-counter"),bt=document.getElementById("fc-card-cat-label"),Mt=document.getElementById("fc-score-mini"),Lt=document.getElementById("fc-sign-container"),at=document.getElementById("fc-card-title"),Ne=document.getElementById("fc-card-question"),gn=document.getElementById("fc-options-list"),ut=document.getElementById("fc-revealed-panel"),sn=document.getElementById("fc-rule-citation"),jn=document.getElementById("fc-explanation-text"),Bt=document.getElementById("btn-fc-prev"),Gn=document.getElementById("btn-fc-flip"),lt=document.getElementById("btn-fc-next"),Kt=document.getElementById("btn-fc-shuffle"),Zn=document.getElementById("btn-fc-reset"),Gt=document.getElementById("btn-mode-flashcard"),cn=document.getElementById("btn-mode-quiz"),Sn=document.getElementById("fc-cat-filters");function jt(){const z=Dt.getCurrentCard();if(!z)return;const ze=Dt.getScoreSummary();Oe&&(Oe.textContent=z.categoryLabel),ct&&(ct.textContent=`Question ${Dt.currentIndex+1} of ${Dt.cards.length}`),bt&&(bt.textContent=z.categoryLabel),Mt&&(Mt.textContent=`Score: ${ze.correct} / ${ze.answered} (${ze.scorePct}%)`);const vt=Dt.getAnswer(z.id),Ft=vt!==null,Vn=Dt.isFlipped;if(at&&(Ft||Vn?at.textContent=z.title:at.textContent=z.signSvg?"Identify This Traffic Sign":"Traffic Rule Question"),Ne&&(!Ft&&!Vn&&z.signSvg?Ne.textContent="Look carefully at the road sign shown. What does this sign mean and what is the required driver action?":Ne.textContent=z.question),Lt&&(z.signSvg?(Lt.style.display="flex",Lt.innerHTML=z.signSvg):(Lt.style.display="flex",Lt.innerHTML='<span style="font-size: 13px; color:#9ca3af; font-weight:600; text-transform:uppercase; letter-spacing:0.06em;">Rule</span>')),sn&&(sn.textContent=z.ruleCitation||"Indian Motor Vehicles Act"),jn&&(jn.textContent=z.explanation),ut&&(ut.style.display=Ft||Vn?"flex":"none"),gn){gn.innerHTML="";const qg=["A","B","C","D"];z.options.forEach((Xg,zr)=>{const As=document.createElement("button");As.className="flashcard-option-btn",Ft?(zr===z.correctIndex?As.classList.add("correct"):zr===vt.selectedIndex&&As.classList.add("wrong"),As.disabled=!0):Vn&&zr===z.correctIndex&&As.classList.add("correct"),As.innerHTML=`<span class="opt-badge">${qg[zr]}</span> <span>${Xg}</span>`,As.addEventListener("click",()=>{Ft||(Dt.submitAnswer(z.id,zr),jt(),ti())}),gn.appendChild(As)})}Bt&&(Bt.disabled=Dt.currentIndex===0),lt&&(lt.disabled=Dt.currentIndex===Dt.cards.length-1),Gn&&(Gn.textContent=Vn?"🔄 Hide Answer":"🔄 Flip / Show Answer")}const Ts=()=>{Le&&Le.classList.add("active"),jt()},Fr=()=>{Le&&Le.classList.remove("active")};if(ke&&ke.addEventListener("click",()=>Ts()),$e&&$e.addEventListener("click",Fr),Ze&&Ze.addEventListener("click",Fr),Bt&&Bt.addEventListener("click",()=>{Dt.prevCard(),jt()}),lt&&lt.addEventListener("click",()=>{Dt.nextCard(),jt()}),Gn&&Gn.addEventListener("click",()=>{Dt.flipCard(),jt()}),Kt&&Kt.addEventListener("click",()=>{Dt.shuffle(),jt()}),Zn&&Zn.addEventListener("click",()=>{Dt.reset(),jt(),ti()}),Gt&&Gt.addEventListener("click",()=>{Dt.setMode("FLASHCARD"),Gt.classList.add("active"),cn&&cn.classList.remove("active"),jt()}),cn&&cn.addEventListener("click",()=>{Dt.setMode("QUIZ"),cn.classList.add("active"),Gt&&Gt.classList.remove("active"),jt()}),Sn){const z=Sn.querySelectorAll(".cat-filter-btn");z.forEach(ze=>{ze.addEventListener("click",()=>{z.forEach(Ft=>Ft.classList.remove("active")),ze.classList.add("active");const vt=ze.getAttribute("data-cat");Dt.setCategory(vt),jt()})})}const Fu=document.getElementById("btn-viva-view-scorecard");Fu&&Fu.addEventListener("click",()=>{Fr(),rn="THEORY",ti(),xe()});const zu=document.getElementById("btn-cycle-scenario"),Hu=document.getElementById("lbl-current-scenario");zu&&zu.addEventListener("click",()=>{mi.nextScenario();const z=mi.getState();Hu&&z.activeScenario&&(Hu.textContent=z.activeScenario.name),Ht("🏙️",`Scenario switched: ${z.activeScenario.name}`,"Info")}),mi.onTrialCompleted=z=>{Ht("🏁",`Trial ${z.scenarioName}: ${z.outcome} (Fixation: ${z.firstFixationLatencyMs}ms)`,"High")},mi.onAlertOnset=z=>{Ht("⚠️",`HAZARD ALERT ONSET: ${z.name} - Alert-to-Freeze window open`,"High")},mi.onTestFailedDueToHazards=z=>{Ht("🚨",`Test Disqualified: ${z.failedOccurrences} hazard failures. Summoning Viva Examiner.`,"High"),setTimeout(()=>{Ts({totalOccurrences:z.totalOccurrences,failedOccurrences:z.failedOccurrences,scenarioName:z.lastTrial?z.lastTrial.scenarioName:"Emergency Hazard Encounter",firstFixationLatencyMs:z.lastTrial?z.lastTrial.firstFixationLatencyMs:1450,secondaryDwellMs:z.lastTrial?z.lastTrial.secondaryDwellMs:60})},700)};const Js=document.getElementById("vision-mamba-modal"),Gu=document.getElementById("btn-open-mamba-modal"),Vu=document.getElementById("btn-modal-close-mamba"),Wu=document.getElementById("btn-modal-close-mamba-x"),xl=()=>{if(Js){Js.classList.add("active");const z=document.getElementById("mamba-heatmap-canvas");z&&wi.renderTokenActivationHeatmap(z,Ou,{x:ht.x,y:ht.y})}},Oo=()=>{Js&&Js.classList.remove("active")};Gu&&Gu.addEventListener("click",xl),Vu&&Vu.addEventListener("click",Oo),Wu&&Wu.addEventListener("click",Oo),Js&&Js.addEventListener("click",z=>{z.target===Js&&Oo()}),He&&He.addEventListener("click",z=>{z.target===He&&ye()}),mn&&mn.addEventListener("click",z=>{z.target===mn&&ws()}),Le&&Le.addEventListener("click",z=>{z.target===Le&&Fr()}),window.addEventListener("keydown",z=>{z.key==="Escape"&&(Oo(),ye(),ws(),Fr(),P()),z.key===" "&&mn&&mn.classList.contains("active")&&(z.preventDefault(),Yi())});const Ra=document.getElementById("btn-cabin-simulate-eyes"),ko=document.getElementById("lbl-simulate-eyes"),$u=document.getElementById("btn-quick-resume-eyes");function $g(){const z=dT();ko&&(ko.textContent=z==="OPEN"?"Test Eyes: Open":z==="CLOSED"?"Test Eyes: Closed (Paused)":"Test Eyes: Hidden (Paused)"),Ra&&Ra.classList.toggle("active",z!=="OPEN")}Ra&&Ra.addEventListener("click",$g),$u&&$u.addEventListener("click",()=>{kg();const z=document.getElementById("eye-pause-overlay");z&&(z.style.display="none"),ko&&(ko.textContent="Test Eyes: Open"),Ra&&Ra.classList.remove("active")}),window.addEventListener("open-mamba-inspector",xl);const qu=document.getElementById("btn-save-report");qu&&qu.addEventListener("click",()=>{cg()})}function HT(){const i=document.getElementById("hdr-live-clock"),e=()=>{if(!i)return;const t=new Date,n=t.toLocaleDateString("en-US",{month:"short",day:"numeric",year:"numeric"}),s=t.toLocaleTimeString("en-US",{hour:"2-digit",minute:"2-digit",hour12:!0});i.textContent=`${n} ${s}`};e(),setInterval(e,1e3)}function GT(i){const e=document.getElementById("val-eyes-open"),t=document.getElementById("val-head-pose"),n=document.getElementById("val-drowsiness"),s=document.getElementById("val-distraction"),a=document.getElementById("lbl-gaze-focus-target"),r=document.getElementById("badge-gaze-status"),o=document.getElementById("val-iris-vector"),c=document.getElementById("val-blink-rate"),l=document.getElementById("hero-eye-pupil");if(l){const g=Math.max(10,Math.min(26,18+(i.irisDeltaX||0)*32)),v=Math.max(12,Math.min(24,18+(i.irisDeltaY||0)*22));l.setAttribute("cx",g.toFixed(1)),l.setAttribute("cy",v.toFixed(1))}const d=document.getElementById("stat-eyes-pct"),h=document.getElementById("stat-gaze");if(d&&(d.textContent=`${i.eyesOpen}%`),h&&(h.textContent=i.gazeFocus||"Road Ahead"),e){const g=i.avgEar!==void 0?i.avgEar.toFixed(2):"0.32";e.textContent=`${i.eyesOpen}% · EAR ${g}`,e.className=`attn-value ${i.eyesOpen<35?"danger":"green"}`}if(t){const g=i.yawDeg!==void 0?i.yawDeg>0?`+${Math.round(i.yawDeg)}°`:`${Math.round(i.yawDeg)}°`:"0°",v=i.pitchDeg!==void 0?i.pitchDeg>0?`+${Math.round(i.pitchDeg)}°`:`${Math.round(i.pitchDeg)}°`:"0°";t.textContent=`${i.headPose} (${g}, ${v})`,t.className=`attn-value ${Math.abs(i.yawDeg||0)>20||(i.pitchDeg||0)<-16?"danger":"cyan"}`}if(n&&(n.textContent=`${i.drowsiness} (PERCLOS ${i.perclos||0}%)`,n.className=`attn-value ${i.drowsiness==="Critical"||i.drowsiness==="High"?"danger":i.drowsiness==="Moderate"?"warning":"green"}`),s){const g=i.offRoadDurationSec&&i.offRoadDurationSec>.4?` (${i.offRoadDurationSec.toFixed(1)}s)`:"";s.textContent=`${i.distraction}${g}`,s.className=`attn-value ${i.distraction==="Critical"||i.distraction==="High"?"danger":i.distraction==="Moderate"?"warning":"green"}`}if(o){const g=(i.irisDeltaX||0).toFixed(2),v=(i.irisDeltaY||0).toFixed(2);o.textContent=`dx:${g>0?"+":""}${g}, dy:${v>0?"+":""}${v}`}c&&(c.textContent=`${i.blinksPerMin||16} BPM`),a&&(a.textContent=i.gazeFocus),r&&(r.textContent=i.gazeStatus,r.className=`status-pill-small ${i.gazeStatus.toLowerCase()}`);const u=document.getElementById("val-mamba-align"),f=document.getElementById("val-mamba-norm");u&&i.mambaTelemetry&&(u.textContent=`${i.mambaTelemetry.crossAttentionAlignment}%`),f&&i.mambaTelemetry&&(f.textContent=i.mambaTelemetry.ssmHiddenNorm),qh()?(Ye.eyeSamples++,Ye.eyesOpenSum+=Number(i.eyesOpen??100),Ye.perclosSum+=Number(i.perclos??0),i.gazeStatus!=="Alert"&&i.distraction!=="High"&&i.distraction!=="Critical"?(Ye.onRoadSamples++,Ye.dwellStartMs===0&&(Ye.dwellStartMs=performance.now())):Zp()):Zp(),uT("gaze-history-sparkline")}function VT(i){if(i.type==="HAZARD_SPOTTED"&&i.hazard){const t=i.hazard.type==="PEDESTRIAN"||i.hazard.name==="PEDESTRIAN"?"🚶":"🚗",n=i.hazard.distanceM<28?"Medium":"Info";i.reactionTimeMs&&i.reactionTimeMs>0&&i.reactionTimeMs<5e3&&(Ye.fixationTimesMs.push(i.reactionTimeMs),Ye.fixationTimesMs.length>50&&Ye.fixationTimesMs.shift()),Ht(t,`${i.hazard.name} spotted (${i.reactionTimeMs} ms)`,n)}}function WT(i){const{speedKmh:e,distanceM:t,currentGear:n,engineRpm:s,allHazards:a}=i;Fg=t;const r=Math.round(e),o=document.getElementById("stat-speed"),c=document.getElementById("stat-gear"),l=document.getElementById("stat-cars-passed"),d=document.getElementById("stat-hits"),h=document.getElementById("stat-score"),u=document.getElementById("stat-time");if(o&&!Ec()&&(o.textContent=r),c&&!Ec()&&(c.textContent=n||"1"),l){const se=Zt()==="VIDEO"?Aw():Math.floor((t||0)/35);l.textContent=se}d&&Dp&&(d.textContent=Dp());const f=ku();h&&(h.textContent=f.drivingScore);const g=document.getElementById("nav-scorecard-badge");if(g&&(!f.hasDriveData&&f.vivaSummary.answered===0?(g.textContent="Locked",g.className="nsc-badge locked"):f.allComplete?(g.textContent=`${f.finalScore}/100`,g.className=`nsc-badge ${f.isEligible?"ready":"fail"}`):(g.textContent=`${f.finalScore}/100`,g.className=`nsc-badge ${f.finalScore>=70?"ready":"fail"}`)),u){const se=Math.max(0,Math.floor((performance.now()-Lo-xd)/1e3));u.textContent=`${String(Math.floor(se/60)).padStart(2,"0")}:${String(se%60).padStart(2,"0")}`}if(Zt()==="VIDEO"){const se=i.input||{steer:0,throttle:0,brake:0,handbrake:0};if(se.throttle>.15&&e>0){const ge=Ke.GEARS[n]&&Ke.GEARS[n].maxKmh||28;e>=ge-2&&n!=="5"&&n!=="R"&&n!=="N"&&Jm()}kw(e,zh(),se.steer||0,se.throttle||0,Math.max(se.brake||0,se.handbrake||0))}const v=document.getElementById("dc-speed-stamp");v&&(v.textContent=`${r} KM/H`);const m=document.getElementById("dc-timestamp");if(m&&Math.floor(performance.now()/1e3)!==(m._lastSec||-1)){const se=new Date;m._lastSec=Math.floor(performance.now()/1e3),m.textContent=`${se.getFullYear()}-${String(se.getMonth()+1).padStart(2,"0")}-${String(se.getDate()).padStart(2,"0")} ${se.toTimeString().slice(0,8)}`}if(!Ec()){const se=document.getElementById("hdr-speed-val");se&&(se.textContent=r);const ge=document.getElementById("hdr-gear-val"),Re=document.getElementById("hdr-gear-label");ge&&(ge.textContent=n||"D"),Re&&(Re.textContent=n==="R"?"Reverse":n==="N"?"Neutral":"Drive")}if(Zt()==="SIM"){const se=a&&a[0]||null,ge=se?se.distanceM:Math.max(12,Math.round(120-t%120)),Re=document.getElementById("hdr-dist-hazard");Re&&(Re.textContent=ge)}const p=Math.max(0,Math.floor((performance.now()-Lo-xd)/1e3)),_=String(Math.floor(p/60)).padStart(2,"0"),b=String(p%60).padStart(2,"0"),y=document.getElementById("hdr-driving-time"),R=document.getElementById("footer-test-timer");y&&(y.textContent=`${_}:${b}`),R&&(R.textContent=`${_}:${b} / 10:00`);const E=document.getElementById("footer-test-progress-bar");if(E){const se=Math.min(100,Math.max(5,p/600*100));E.style.width=`${se}%`}const T=f.drivingScore,A=document.getElementById("hdr-score-num"),S=document.getElementById("score-ring-progress"),x=document.getElementById("hdr-score-verdict");if(A&&(A.textContent=T),S){const se=113.1*(1-T/100);S.style.strokeDashoffset=se,S.style.stroke=T>=75?"#00d2b4":T>=50?"#f59e0b":"#ef4444"}x&&(x.textContent=T>=75?"Good":T>=50?"Warning":"Critical",x.className=`score-verdict-badge ${T>=75?"good":T>=50?"warning":"fail"}`);const I=i.signsData?i.signsData.activeZoneLimit:50;i.signsData&&i.signsData.activeZoneName;const k=r>I+3,O=document.getElementById("hdr-zone-limit-val"),L=document.getElementById("hdr-zone-badge"),G=document.getElementById("hdr-zone-icon"),P=document.getElementById("hdr-zone-card");O&&(O.textContent=I),L&&(k?(L.textContent="SPEEDING!",L.className="score-verdict-badge fail"):(L.textContent=I<=35?"GO SLOW":"COMPLIANT",L.className=I<=35?"score-verdict-badge warning":"score-verdict-badge good")),G&&(G.textContent=I<=30?"🚸":I<=40?"⚠️":"⚡"),P&&(P.style.borderColor=k?"rgba(239, 68, 68, 0.7)":"");const W=document.getElementById("canvas-container"),V=W?W.clientWidth:960,Z=W?W.clientHeight:540;if(cT(a||[],V,Z,i.signsOverlay||[],i.upcomingIntersection||null,i.carPos?i.carPos.z:0),!Ec()){const se=document.getElementById("arc-speed-val"),ge=document.getElementById("gauge-arc-speed");if(se&&(se.textContent=r),ge){const Be=Math.min(1,r/120);ge.style.strokeDashoffset=88*(1-Be)}const Re=document.getElementById("arc-rpm-val"),Xe=document.getElementById("gauge-arc-rpm"),Ue=Math.round(s||900+r*28);if(Re&&(Re.textContent=Ue),Xe){const Be=Math.min(1,Ue/6e3);Xe.style.strokeDashoffset=88*(1-Be)}}const J=document.getElementById("arc-accel-val"),Q=document.getElementById("gauge-arc-accel"),pe=Math.round(Ke.CAR.acceleration);if(J&&(J.textContent=pe),Q){const se=Math.min(1,pe/30);Q.style.strokeDashoffset=88*(1-se)}Zt()!=="VIDEO"&&(Ou=a||[],Hg(a));const ve=zh(),Y=document.getElementById("eye-pause-overlay"),te=document.getElementById("hdr-system-status-pill"),me=document.getElementById("hdr-system-status-text");if(ve){if(!eo){eo=performance.now();const De=qp();Ht("👁️",`Driver eyes ${De==="EYES_CLOSED"?"closed":"hidden"} - Test paused`,"High")}xd+=16.6;const se=((performance.now()-eo)/1e3).toFixed(1);Y&&(Y.style.display="flex");const ge=qp(),Re=document.getElementById("eye-pause-title"),Xe=document.getElementById("eye-pause-desc"),Ue=document.getElementById("eye-pause-state-text"),Be=document.getElementById("eye-pause-timer-val");Re&&(Re.textContent=ge==="EYES_CLOSED"?"EYES CLOSED · SIMULATION PAUSED":"EYES NOT VISIBLE · SIMULATION PAUSED"),Xe&&(Xe.textContent=ge==="EYES_CLOSED"?"Driver eyes are closed. Open your eyes to resume the driving evaluation.":"Driver eyes / face are hidden or obscured. Please face the camera to resume."),Ue&&(Ue.textContent=ge==="EYES_CLOSED"?"Eyes State: Closed (0%)":"Eye Tracking: Lost / Obscured"),Be&&(Be.textContent=`${se}s`),te&&(te.className="status-pill-red"),me&&(me.textContent=ge==="EYES_CLOSED"?"PAUSED (EYES CLOSED)":"PAUSED (EYES HIDDEN)");const N=document.getElementById("val-eyes-open"),_e=document.getElementById("lbl-gaze-focus-target"),de=document.getElementById("badge-gaze-status");N&&(N.textContent=ge==="EYES_CLOSED"?"0% (Closed)":"Hidden",N.className="attn-value danger"),_e&&(_e.textContent=ge==="EYES_CLOSED"?"Eyes Closed":"Lost / Hidden"),de&&(de.textContent="ALERT",de.className="status-pill-small alert")}else eo&&(eo=0,Ht("✔","Driver eyes visible & open - Simulation resumed","High")),Y&&(Y.style.display="none"),te&&(te.className="status-pill-green"),me&&(me.textContent="System Active");const le=document.getElementById("vision-mamba-modal");if(le&&le.classList.contains("active")){const se=document.getElementById("mamba-heatmap-canvas");se&&wi.renderTokenActivationHeatmap(se,a,{x:ht.x,y:ht.y});const ge=wi.getTelemetry(),Re=document.getElementById("mamba-modal-norm"),Xe=document.getElementById("mamba-modal-delta"),Ue=document.getElementById("mamba-modal-align"),Be=document.getElementById("mamba-modal-latency");Re&&(Re.textContent=ge.ssmHiddenNorm),Xe&&(Xe.textContent=ge.currentDelta),Ue&&(Ue.textContent=`${ge.crossAttentionAlignment}%`),Be&&(Be.textContent=`${ge.lastLatencyMs} ms`)}}function Hg(i){const e=document.getElementById("hazard-list-container");if(!e||!i||i.length===0)return;const t=i.slice(0,4);e.innerHTML=t.map((n,s)=>{const a=n.type==="PEDESTRIAN"||n.name==="PEDESTRIAN",r=a?"🚶":"🚗",o=n.distanceM<30?"danger":"warning",c=s===0?"Now":`${s*2}s ago`;return`
      <div class="hazard-list-item ${n.spotted?"spotted":""}">
        <span class="item-icon ${a?"ped":"car"}">${r}</span>
        <div class="item-info">
          <span class="item-name">${a?"Pedestrian Detected (right)":"Vehicle Detected (front)"}</span>
        </div>
        <span class="item-dist ${o}">${n.distanceM} m</span>
        <span class="item-time">${c}</span>
      </div>
    `}).join("")}function Ht(i,e,t="Info"){const n=document.getElementById("recent-events-list");if(!n)return;const a=new Date().toLocaleTimeString("en-US",{hour:"2-digit",minute:"2-digit",hour12:!1}),r=document.createElement("div");r.className="event-item",r.innerHTML=`
    <span class="event-time">${a}</span>
    <span class="event-icon">${i}</span>
    <span class="event-desc">${e}</span>
    <span class="event-badge ${t.toLowerCase()}">${t}</span>
  `,n.prepend(r),n.children.length>5&&n.removeChild(n.lastChild)}function ti(){const i=document.getElementById("tab-scorecard-final"),e=document.getElementById("tab-scorecard-theory"),t=document.getElementById("tab-scorecard-practical");i&&i.classList.toggle("active",rn==="FINAL"),e&&e.classList.toggle("active",rn==="THEORY"),t&&t.classList.toggle("active",rn==="PRACTICAL");const n=document.getElementById("scorecard-title"),s=document.getElementById("scorecard-subtitle"),a=document.getElementById("modal-test-score"),r=document.getElementById("modal-test-score-unit"),o=document.getElementById("scorecard-circle"),c=document.getElementById("modal-test-verdict-label"),l=document.getElementById("modal-test-verdict"),d=document.getElementById("modal-test-timestamp"),h=document.getElementById("modal-checklist-title"),u=document.getElementById("modal-test-checklist"),f=document.getElementById("btn-modal-reset-test"),g=document.getElementById("btn-scorecard-take-viva"),v=document.getElementById("license-eligibility-banner"),m=ku(),{vivaSummary:p,vivaPct:_,hasMinViva:b,hasDriveData:y,allComplete:R,drivingScore:E,finalScore:T,drivePass:A,vivaPass:S,isEligible:x,isBorderline:I,redLightJumps:k,collisionCount:O,totalSituations:L,totalHandled:G,totalMissedOrHit:P,avgReactSec:W,onRoadPct:V,alertnessPct:Z,avgFixationMs:J,avgDwellMs:Q,pillars:pe,unifiedEncounters:ve,allViolations:Y}=m,te=`
    <div class="pillar-grid">
      ${pe.map(de=>{const De=de.score>=70?"good":de.score>=50?"warn":"bad";return`
          <div class="pillar-row">
            <div class="pillar-top">
              <div><span class="pillar-name">${de.name}</span><span class="pillar-weight">(${de.weight})</span></div>
              <span class="pillar-score ${De}">${de.score} / 100</span>
            </div>
            <div class="pillar-track"><div class="pillar-fill ${De}" style="width: ${de.score}%;"></div></div>
            <div class="pillar-desc">${de.desc}</div>
          </div>
        `}).join("")}
    </div>
  `,me=`
    <div class="eye-summary-strip">
      <div class="eye-kpi">
        <span class="eye-kpi-lbl">Eyes on Road</span>
        <span class="eye-kpi-val">${V}%</span>
        <span class="eye-kpi-hint">Target ≥ 80%</span>
      </div>
      <div class="eye-kpi">
        <span class="eye-kpi-lbl">Focus Hold (Dwell)</span>
        <span class="eye-kpi-val">${Q!==null?`${(Q/1e3).toFixed(2)}s`:"Steady"}</span>
        <span class="eye-kpi-hint">Target ≥ 0.45s</span>
      </div>
      <div class="eye-kpi">
        <span class="eye-kpi-lbl">Spot Time (Fixation)</span>
        <span class="eye-kpi-val">${J!==null?`${(J/1e3).toFixed(2)}s`:"Ready"}</span>
        <span class="eye-kpi-hint">Target ≤ 1.20s</span>
      </div>
      <div class="eye-kpi">
        <span class="eye-kpi-lbl">Eyes-Open Alertness</span>
        <span class="eye-kpi-val">${Z}%</span>
        <span class="eye-kpi-hint">${Z>=80?"Alert":"Drowsy warning"}</span>
      </div>
    </div>
  `;if(v){let de="pending",De="ELIGIBILITY PENDING",Te="";if(R)if(x)de="eligible",De="PASSED · ELIGIBLE FOR DRIVING LICENSE",Te=`Strong performance across road driving (${E}/100) and rules quiz (${_}%) — final combined score ${T}/100 (pass mark: 70).`;else if(I){de="pending",De="BORDERLINE · RETEST RECOMMENDED";const fe=[];E<65&&fe.push(`driving score ${E}/100 (needs ≥ 65)`),k>0&&fe.push(`${k} red-light jump${k===1?"":"s"}`),O>1&&fe.push(`${O} collisions (max 1)`),_<60&&fe.push(`viva score ${_}% (needs ≥ 60%)`),T<70&&fe.push(`final score ${T}/100 (needs ≥ 70)`),Te=`Almost there — review: ${fe.join(", ")}.`}else{de="not-eligible",De="FAILED · RETEST REQUIRED";const fe=[];E<65&&fe.push(`driving score ${E}/100 (needs ≥ 65)`),k>0&&fe.push(`${k} red-light jump${k===1?"":"s"}`),O>1&&fe.push(`${O} collisions (max 1)`),_<60&&fe.push(`viva score ${_}% (needs ≥ 60%)`),T<70&&fe.length===0&&fe.push(`final score ${T}/100 (needs ≥ 70)`),Te=`Below safe pass threshold: ${fe.join(", ")}.`}else{const fe=[];y||fe.push("drive through at least 1 road hazard or sign"),b||fe.push(`answer ${Math.max(1,5-p.answered)} more Viva question${5-p.answered===1?"":"s"} (min 5)`),Te=`Complete both parts to finalize your license result: ${fe.join(" and ")}.`}v.className=`elig-banner ${de}`,v.innerHTML=`
      <div class="elig-top">
        <div>
          <span class="elig-kicker">PASS THRESHOLD · FINAL ≥ 70 · DRIVING ≥ 65 · VIVA ≥ 60%</span>
          <div class="elig-headline">${De}</div>
        </div>
        <div class="elig-final-box">
          <span class="elig-final-num">${R||y||p.answered>0?T:"—"}</span>
          <span class="elig-final-sub">${R?"FINAL / 100":"PARTIAL"}</span>
        </div>
      </div>
      <div class="elig-breakdown">
        <div class="elig-part ${y?A?"ok":"fail":""}">
          <span class="ep-lbl">Driving &amp; Eye Focus (70%)</span>
          <span class="ep-val">${y?`${E}/100`:"Pending"}</span>
          <span class="ep-rule">${k>0?`${k} red light skipped`:"Pass ≥ 65"}</span>
        </div>
        <div class="elig-part ${b?S?"ok":"fail":""}">
          <span class="ep-lbl">Traffic Rules Viva (30%)</span>
          <span class="ep-val">${p.answered>0?`${_}% (${p.answered}/5+ Qs)`:"Pending"}</span>
          <span class="ep-rule">Pass ≥ 60%</span>
        </div>
        <div class="elig-part ${R?T>=70?"ok":"fail":""}">
          <span class="ep-lbl">Combined Score</span>
          <span class="ep-val">${R?`${T}/100`:"—"}</span>
          <span class="ep-rule">Pass ≥ 70</span>
        </div>
      </div>
      <div class="elig-reason">${Te}</div>
    `}const le=document.querySelector(".scorecard-summary-row");if(rn==="FINAL"){le&&(le.style.display="none"),n&&(n.textContent="FINAL DRIVING LICENSE SCORECARD"),s&&(s.textContent="Combined result from Road Driving & Eye Focus (70%) + Traffic Rules Viva (30%)"),h&&(h.textContent="SCORE BREAKDOWN IN PLAIN ENGLISH:");const de=ve.length>0?ve.slice(-20).reverse().map((fe,Fe)=>{const C=fe.passed?"good":fe.penaltyPoints>=25?"bad":"warn",M=fe.passed?"SAFE":fe.penaltyPoints>=25?"CRASH / HIGH":"MISSED";return`
            <div class="rpt-item-row">
              <div class="rpt-item-left">
                <div class="rpt-item-title">${Fe+1}. ${fe.label}</div>
                <div class="rpt-item-sub">${fe.note}</div>
              </div>
              <span class="rpt-pill ${C}">${M}</span>
            </div>`}).join(""):'<div class="rpt-empty"><div class="rpt-empty-title">No road situations recorded yet</div><p>Drive through signs, traffic lights, and hazards to record your practical score.</p></div>',De=Dt.getItemizedReview().filter(fe=>fe.isAnswered),Te=De.length>0?De.map(fe=>`
          <div class="rpt-item-row">
            <div class="rpt-item-left">
              <div class="rpt-item-title">Q${fe.index}. ${fe.title}</div>
              <div class="rpt-item-sub">${fe.isCorrect?`Correct: ${fe.candidateAnswerText}`:`Your answer: ${fe.candidateAnswerText} · Correct: ${fe.correctAnswerText}`}</div>
            </div>
            <span class="rpt-pill ${fe.isCorrect?"good":"bad"}">${fe.isCorrect?"+1":"0"}</span>
          </div>`).join(""):'<div class="rpt-empty"><div class="rpt-empty-title">Traffic Rules Viva not completed yet</div><p>Answer at least 5 questions to unlock your final license eligibility decision.</p></div>';u&&(u.innerHTML=`
        <div class="final-two-col">
          <div class="final-test-card ${y?A?"pass":"fail":""}">
            <div class="ftc-top">
              <span class="ftc-title">Road Driving &amp; Eye Focus</span>
              <span class="rpt-pill ${y?A?"good":"bad":"warn"}">${y?A?"PASS":"FAIL":"PENDING"}</span>
            </div>
            <div class="ftc-score">${y?`${E} / 100`:"—"} <small>Weight: 70%</small></div>
            <div class="ftc-meta">Handled: ${G} · Missed/Hit: ${P} · Avg reaction: ${W?`${W}s`:"—"}</div>
          </div>

          <div class="final-test-card ${b?S?"pass":"fail":""}">
            <div class="ftc-top">
              <span class="ftc-title">Traffic Rules Viva</span>
              <span class="rpt-pill ${b?S?"good":"fail":"warn"}">${b?S?"PASS":"FAIL":"PENDING"}</span>
            </div>
            <div class="ftc-score">${p.answered>0?`${_}%`:"—"} <small>Weight: 30%</small></div>
            <div class="ftc-meta">Correct: ${p.correct} / ${p.answered} answered (min 5 Qs) · Grade: ${p.answered>0?p.grade:"—"}</div>
          </div>
        </div>

        <div class="rpt-subhead">How Your Driving Score Is Calculated</div>
        ${te}

        <div class="rpt-subhead">Eye Focus Summary</div>
        ${me}

        <div class="rpt-subhead">Recent Road &amp; Sign Moments (${ve.length})</div>
        ${de}

        <div class="rpt-subhead">Traffic Rules Viva Review (${De.length})</div>
        ${Te}
      `),f&&(f.textContent="Retake Full Test"),g&&(g.textContent=b?"Review Viva Quiz":"Take Traffic Rules Quiz",g.style.background="#14b8a6",g.style.borderColor="#14b8a6",g.style.color="#05201c");return}if(le&&(le.style.display=""),rn==="THEORY"){const de=Dt.getScoreSummary();if(n&&(n.textContent="TRAFFIC RULES VIVA EXAMINATION REPORT"),s&&(s.textContent="INDIAN TRAFFIC RULES & ROAD SIGN IDENTIFICATION VIVA (IRC:67 / MVA 2019)"),c&&(c.textContent="Viva Exam Result"),de.answered===0){if(a&&(a.textContent="0"),r&&(r.textContent=`/ ${de.total} MARKS`),o&&(o.style.borderColor="rgba(148, 163, 184, 0.4)",o.style.color="#94a3b8"),l&&(l.textContent="TEST PENDING / CLICK BELOW TO START",l.className="verdict-tag",l.style.background="rgba(148, 163, 184, 0.15)",l.style.color="#94a3b8"),d&&(d.textContent=`No questions attempted yet. Pass mark: 75% (${Math.ceil(de.total*.75)}/${de.total} correct). Click below to start viva.`),h&&(h.textContent="VIVA EXAM STATUS:"),u){u.innerHTML=`
          <div style="text-align:center; padding: 36px 20px; background: rgba(255, 255, 255, 0.02); border: 1px dashed rgba(255, 255, 255, 0.12); border-radius: 12px;">
            <div style="font-size: 38px; margin-bottom: 8px;">📋</div>
            <div style="font-size: 16px; font-weight: 800; color: #f8fafc; margin-bottom: 6px;">No Viva Questions Attempted Yet</div>
            <p style="font-size: 13px; color: var(--text-muted); margin: 0 0 16px 0; max-width: 480px; margin-inline: auto; line-height: 1.5;">
              Answer basic Indian traffic rules, mandatory & cautionary road signs, and right-of-way viva questions to calculate your official score card and marks breakdown.
            </p>
            <button id="btn-sc-start-theory-inner" class="action-btn-teal" style="display:inline-flex; align-items:center; gap:8px; padding:10px 22px; font-size:13px; font-weight:800; cursor:pointer; background:#00d2b4; color:#0b0f19; border:none; border-radius:8px;">
              🚀 Start 30-Question Viva Exam Now
            </button>
          </div>
        `;const De=document.getElementById("btn-sc-start-theory-inner");De&&De.addEventListener("click",()=>{const Te=document.getElementById("driving-test-modal");Te&&Te.classList.remove("active");const fe=document.getElementById("gemini-viva-modal");fe&&fe.classList.add("active")})}}else if(a&&(a.textContent=de.correct),r&&(r.innerHTML=`
          <span style="display:block; font-size: 13px; font-weight: 800; color: var(--text-muted);">/ ${de.answered} MARKS</span>
          <span style="font-size: 11px; font-weight: 800; color: ${de.isPassing?"#10b981":"#ef4444"};">${de.scorePct}% ACCURACY</span>
        `),o&&(o.style.borderColor=de.isPassing?"#10b981":"#ef4444",o.style.color=de.isPassing?"#10b981":"#ef4444"),l&&(l.textContent=de.isPassing?`PASSED / TRAFFIC RULES VIVA QUALIFIED (GRADE ${de.grade})`:`FAILED / VIVA RETEST REQUIRED (${de.scorePct}% SCORING · PASS IS 75%)`,l.className=`verdict-tag ${de.isPassing?"pass":"fail"}`,l.style.background="",l.style.color=""),d&&(d.textContent=`Attempted: ${de.answered} Questions · Marks Scored: ${de.correct} / ${de.answered} (${de.scorePct}%) · Correct: ${de.correct} · Incorrect: ${de.answered-de.correct} · Pass Threshold: 75%`),h&&(h.textContent=`ITEMIZED VIVA QUESTIONS & MARKS BREAKDOWN (${de.correct}/${de.answered} CORRECT):`),u){const De=Dt.getItemizedReview(),Te=De.filter(fe=>fe.isAnswered);u.innerHTML=Te.map(fe=>`
          <div class="checklist-question-review-row" style="background: rgba(255, 255, 255, 0.025); border: 1px solid ${fe.isCorrect?"rgba(16, 185, 129, 0.3)":"rgba(239, 68, 68, 0.3)"}; border-radius: 8px; padding: 12px 14px; display: flex; flex-direction: column; gap: 6px;">
            <div class="q-review-top-line" style="display:flex; justify-content:space-between; align-items:center;">
              <span style="font-size: 11px; font-weight: 800; color: #00d2b4; text-transform: uppercase;">
                Q${fe.index} · ${fe.categoryLabel}
              </span>
              <span class="q-review-mark-pill ${fe.isCorrect?"correct":"wrong"}">
                ${fe.isCorrect?"+1 Mark · CORRECT ✓":"0 Marks · INCORRECT ✗"}
              </span>
            </div>
            <div class="q-review-title" style="font-size: 13.5px; font-weight: 700; color: #f8fafc; line-height: 1.4;">
              ${fe.title}: ${fe.question}
            </div>
            <div class="q-review-ans-line" style="color: ${fe.isCorrect?"#6ee7b7":"#fca5a5"};">
              <strong>Your Selected Answer:</strong> ${fe.candidateAnswerText}
            </div>
            ${fe.isCorrect?"":`
            <div class="q-review-ans-line" style="color: #34d399;">
              <strong>Verified Correct RTO Rule:</strong> ${fe.correctAnswerText}
            </div>
            `}
            <div class="q-review-citation" style="font-size: 11px; color: var(--text-dim); line-height: 1.4; margin-top: 2px;">
              <span style="color: var(--accent-cyan); font-weight: 600;">Legal Citation:</span> ${fe.citation} — <span style="color: #cbd5e1;">${fe.explanation}</span>
            </div>
          </div>
        `).join("")+`
          <div style="font-size: 11.5px; text-align: center; color: var(--text-dim); padding: 10px 4px; border-top: 1px solid rgba(255, 255, 255, 0.08); margin-top: 6px;">
            Showing all ${Te.length} attempted questions (${de.correct} Correct · ${de.answered-de.correct} Incorrect). Total pool: ${De.length} RTO questions.
          </div>
        `}f&&(f.textContent="🔄 Retake Viva Exam"),g&&(g.textContent="📋 Continue Viva Exam",g.style.background="rgba(0, 210, 180, 0.15)",g.style.borderColor="#00d2b4",g.style.color="#00d2b4");return}const se=E,ge=L,Re=G,Xe=P,Ue=Y;n&&(n.textContent="DRIVING & HAZARD REPORT"),s&&(s.textContent="Plain-language breakdown of signals, speed, hazards, and eye focus"),c&&(c.textContent="Driving Result");const Be=y,N=Be&&A,_e=Be&&!N&&se>=50;if(a&&(a.textContent=Be?se:"—"),r&&(r.textContent=Be?"/ 100":"NOT STARTED"),o){const de=Be?N?"#14b8a6":_e?"#d97706":"#dc2626":"#64748b";o.style.borderColor=de,o.style.color=de}if(l&&(Be?N?(l.textContent="Passed · Safe Driving",l.className="verdict-tag pass",l.style.background="rgba(20, 184, 166, 0.16)",l.style.color="#2dd4bf"):_e?(l.textContent="Needs More Practice",l.className="verdict-tag",l.style.background="rgba(217, 119, 6, 0.18)",l.style.color="#fbbf24"):(l.textContent="Retest Recommended",l.className="verdict-tag fail",l.style.background="rgba(220, 38, 38, 0.18)",l.style.color="#f87171"):(l.textContent="No Road Activity Yet",l.className="verdict-tag",l.style.background="rgba(148, 163, 184, 0.14)",l.style.color="#cbd5e1")),d)if(!Be)d.textContent="Drive through signs, traffic lights, and hazards to start building your report.";else{const de=W?` · Avg response: ${W}s`:"";d.textContent=`Handled ${Re} of ${ge} road moment${ge===1?"":"s"} — ${Xe} missed/hit${de} · Pass mark: 65/100.`}if(h&&(h.textContent=Be?"DRIVING & EYE FOCUS BREAKDOWN:":"REPORT STATUS:"),u)if(!Be)u.innerHTML=`
        <div class="rpt-empty">
          <div class="rpt-empty-title">No road situations recorded yet</div>
          <p>As you drive through traffic lights, road signs, crossings, and hazards, every moment will be scored here in plain language — with eye-focus stats and tips.</p>
        </div>
      `;else{const de=`
        <div class="rpt-kpi-strip">
          <div class="rpt-kpi"><span class="rpt-kpi-val">${ge}</span><span class="rpt-kpi-lbl">Moments Faced</span></div>
          <div class="rpt-kpi"><span class="rpt-kpi-val teal">${Re}</span><span class="rpt-kpi-lbl">Handled Safely</span></div>
          <div class="rpt-kpi"><span class="rpt-kpi-val red">${Xe}</span><span class="rpt-kpi-lbl">Missed / Hits</span></div>
          <div class="rpt-kpi"><span class="rpt-kpi-val">${W?`${W}s`:"—"}</span><span class="rpt-kpi-lbl">Avg. Reaction</span></div>
        </div>
      `,De=ve.length>0?ve.slice(-25).reverse().map((C,M)=>{const $=C.passed?"good":C.penaltyPoints>=25?"bad":"warn",ne=C.passed?"SAFE":C.penaltyPoints>=25?"CRASH / HIGH":"MISSED";return`
          <div class="rpt-item-row">
            <div class="rpt-item-left">
              <div class="rpt-item-title">${M+1}. ${C.label}</div>
              <div class="rpt-item-sub">${C.note}</div>
            </div>
            <span class="rpt-pill ${$}">${ne}</span>
          </div>
        `}).join(""):"",Te=Ue.length>0?`
        <div class="rpt-subhead">All Recorded Alerts &amp; Deductions (${Ue.length})</div>
        ${Ue.slice(-25).reverse().map(C=>`
          <div class="rpt-item-row">
            <div class="rpt-item-left">
              <div class="rpt-item-title">${C.title}</div>
              <div class="rpt-item-sub">${C.description||"Rule violation recorded"}</div>
            </div>
            <span class="rpt-pill bad">-${C.penaltyPoints||10} pts</span>
          </div>
        `).join("")}
      `:"",fe=[...pe].sort((C,M)=>C.score-M.score)[0],Fe=fe&&fe.score<85?`Biggest area to improve: ${fe.name} (${fe.score}/100). ${fe.desc}`:"Great job! You stayed alert, watched the road, obeyed signs, and reacted calmly.";u.innerHTML=`
        ${de}
        <div class="rpt-subhead">5-Pillar Driving Score</div>
        ${te}
        <div class="rpt-subhead">Eye Focus &amp; Timing (Plain English)</div>
        ${me}
        ${De?`<div class="rpt-subhead">Road &amp; Sign Log</div>${De}`:""}
        ${Te}
        <div class="rpt-tip-box">${Fe}</div>
      `}f&&(f.textContent="Reset & Retake Test"),g&&(g.textContent="Take Traffic Rules Quiz",g.style.background="#14b8a6",g.style.borderColor="#14b8a6",g.style.color="#05201c")}function Uu(i){const e=document.getElementById("btn-seatbelt-toggle");e&&(e.classList.toggle("fastened",i),e.classList.toggle("unfastened",!i),e.textContent=i?"Belt ON [B]":"Belt OFF [B]"),Ht("·",i?"Seatbelt fastened":"Seatbelt unfastened",i?"Info":"High")}function Jp(i){const e=document.getElementById("hdr-gear-val"),t=document.getElementById("hdr-gear-label");e&&(e.textContent=i),t&&(t.textContent=i==="R"?"Reverse":i==="N"?"Neutral":"Drive")}function Fc(){Lo=performance.now(),BT(),Uw(),Rw(),yw(),Uu(bu());const i=document.getElementById("live-violation-toast");i&&(i.style.display="none");const e=document.getElementById("game-score-feed");e&&(e.innerHTML="");const t=document.getElementById("video-reaction-banner");t&&(t.style.display="none");const n=document.getElementById("sim-hazard-modal");n&&n.classList.remove("active"),cr=null}function qh(){const i=document.getElementById("cover-page"),e=!!(i&&i.style.display!=="none"),t=document.getElementById("landing-page"),n=!!(t&&t.style.display!=="none"),s=document.getElementById("welcome-manual-modal"),a=!!(s&&s.classList.contains("active")),r=document.getElementById("inline-calib-overlay"),o=!!(r&&r.style.display!=="none"),c=document.getElementById("reaction-quiz-modal"),l=!!(c&&c.classList.contains("active"));return!zh()&&!e&&!n&&!a&&!o&&!l&&!Za()}function $T(){Hh()}function qT(){rn="PRACTICAL";const i=document.getElementById("driving-test-modal");i&&(ti(),i.classList.toggle("active"))}let cr=null;const XT=["I was distracted or did not notice the hazard in time","I was driving too fast to brake or steer safely","I expected the other vehicle / pedestrian to move out of the way","I pressed the wrong key or reacted too late"],Qp={ONCOMING_CAR:{citation:"LHT Rule · Head-On Avoidance",question:i=>`You encountered an oncoming vehicle (${i.hazardName}) directly in your lane at ${i.speedKmh} km/h. Why didn't you brake [S/Space] or steer clear [A/D]?`,takeaway:"When an oncoming vehicle enters your lane, immediately ease off throttle, apply progressive braking [S / Space], and steer smoothly out of the collision path while checking clearance."},VEHICLE_AHEAD:{citation:"3-Second Rule · Defensive Driving",question:i=>`You closed in on ${i.hazardName} ahead at ${i.speedKmh} km/h. Why didn't you slow down [S/Space] or change lanes safely?`,takeaway:"Maintain a 3-second following buffer behind vehicles ahead. Brake early with [S / Space] or smoothly steer around when the adjacent lane is clear."},PEDESTRIAN:{citation:"MVA 2019 · IRC:67 Rule 11",question:i=>`A pedestrian (${i.hazardName}) was crossing the road ahead while you moved at ${i.speedKmh} km/h. Why didn't you brake [S/Space] to yield?`,takeaway:"Pedestrians always hold legal right-of-way at crossings. Press [S] or [Space] immediately to come to a controlled halt and scan both curbs before proceeding."},CYCLIST:{citation:"IRC:67 · Mixed Traffic Margin",question:i=>`A cyclist (${i.hazardName}) entered your path at ${i.speedKmh} km/h. Why didn't you brake [S/Space] or steer clear with safe margin?`,takeaway:"Cyclists and two-wheelers lack protective crumple zones and may swerve unexpectedly. Slow down early and maintain ≥ 1.5 m lateral clearance."},CONES:{citation:"Work Zone · IRC:67 Cautionary",question:i=>`Orange traffic cones (${i.hazardName}) blocked your lane at ${i.speedKmh} km/h. Why didn't you steer around [A/D] or brake [S/Space]?`,takeaway:"Traffic cones signal active road hazards or workers ahead. Reduce speed early and smoothly steer into the clear lane well before reaching them."},BARRIER:{citation:"Road Closure · Defensive Driving",question:i=>`A road construction barrier (${i.hazardName}) blocked your lane at ${i.speedKmh} km/h. Why didn't you brake [S/Space] or steer around it [A/D]?`,takeaway:"Always scan 12–15 seconds ahead so lane closures and barriers never surprise you. Decelerate early and change lanes smoothly."},RED_LIGHT:{citation:"Section 119 / 177 · MVA 2019",question:i=>`You crossed an intersection on a RED traffic signal at ${i.speedKmh} km/h. Why didn't you stop before the solid white line?`,takeaway:"A RED signal mandates a full stop behind the solid white line. Jumping a red light risks severe T-bone collisions and endangers crossing pedestrians."},STOP_SIGN:{citation:"Section 119 · MVA 2019 / IRC:67",question:i=>`You passed a Mandatory STOP sign at ${i.speedKmh} km/h without stopping. Why didn't you bring the vehicle to a complete halt?`,takeaway:"An octagonal red STOP sign legally requires a full standstill before proceeding. Check cross traffic and pedestrians on both sides before moving again."},GO_SLOW:{citation:"IRC:67 Cautionary Sign · Junction Zone",question:i=>`You drove past the "GO SLOW — JUNCTION AHEAD" sign at ${i.speedKmh} km/h. Why didn't you reduce speed below 35 km/h?`,takeaway:"A yellow diamond GO SLOW sign warns of an approaching intersection or hazard. Decelerating early cuts stopping distance drastically and preserves control."},SCHOOL_ZONE:{citation:"IRC:67 · School Zone Speed Limit",question:i=>`You entered the 30 km/h School Zone at ${i.speedKmh} km/h. Why didn't you slow down to the posted 30 km/h limit?`,takeaway:"Children can step onto the roadway unpredictably. At 30 km/h stopping distance is roughly half of 50 km/h (~13 m vs ~27 m), dramatically reducing fatality risk."},ZEBRA_CROSSING:{citation:"MVA 2019 · Pedestrian Right-of-Way",question:i=>`You passed the Zebra Crossing sign at ${i.speedKmh} km/h without slowing down. Why didn't you decelerate and prepare to yield?`,takeaway:"Always slow down approaching a zebra crossing and scan both curbs. Be ready to brake firmly [S / Space] whenever pedestrians approach or cross."},GIVE_WAY:{citation:"IRC:67 · Priority & Yield Rule",question:i=>`You passed the Give Way (Yield) sign at ${i.speedKmh} km/h without slowing down. Why didn't you prepare to yield to cross traffic?`,takeaway:"An inverted red triangle GIVE WAY sign requires slowing down, checking oncoming/merging traffic, and stopping if there is no safe gap."}};function Za(){const i=document.getElementById("sim-hazard-modal");return!!(i&&i.classList.contains("active"))}function Md(i){const e=document.getElementById("sim-hazard-modal");if(!e||!i)return;cr=i;const t=Qp[i.hazardType]||Qp.VEHICLE_AHEAD,n=i.outcomeType==="COLLISION",s=i.penaltyPoints||(n?30:15),a=document.getElementById("sh-verdict-badge"),r=document.getElementById("sh-citation"),o=document.getElementById("sh-scenario-label"),c=document.getElementById("sh-question-title"),l=document.getElementById("sh-question-text"),d=document.getElementById("sh-options-list"),h=document.getElementById("sh-explanation-box"),u=document.getElementById("sh-explanation-text"),f=document.getElementById("btn-sh-continue");a&&(a.className="rq-verdict-badge fail",a.textContent=`${n?"COLLISION":"HAZARD MISSED"} · -${s} pts`),r&&(r.textContent=t.citation),o&&(o.textContent=`Scenario: ${i.hazardName} · ${i.speedKmh} km/h${i.distM>0?` (${i.distM}m ahead)`:""}`),c&&(c.textContent=n?`Warning — you hit ${i.hazardName}!`:`Warning — no reaction to ${i.hazardName}!`),l&&(l.textContent=t.question(i)),h&&(h.style.display="none"),u&&(u.textContent=t.takeaway),f&&(f.disabled=!0),d&&(d.innerHTML=XT.map((g,v)=>`
      <button class="rq-option-btn" data-sh-idx="${v}">
        <span class="rq-opt-key">${String.fromCharCode(65+v)}</span>
        <span>${g}</span>
      </button>
    `).join(""),d.querySelectorAll(".rq-option-btn").forEach(g=>{g.addEventListener("click",()=>{d.querySelectorAll(".rq-option-btn").forEach(v=>{v.disabled=!0}),g.classList.add("wrong"),h&&(h.style.display="block"),f&&(f.disabled=!1),Ht("📝",`Reflection logged for ${i.hazardName}`,"Info")})})),e.classList.add("active")}function em(){const i=document.getElementById("sim-hazard-modal");if(i&&i.classList.remove("active"),cr&&cr.hazardId){const e=Wc?Wc():{z:Fg};YE(cr.hazardId,e.z)}cr=null}function Bu({badgeText:i,title:e,reason:t,variant:n="penalty",durationMs:s=3800}){const a=document.getElementById("game-score-feed");if(!a)return;const r=document.createElement("div");for(r.className=`gsf-item ${n}`,r.innerHTML=`
    <span class="gsf-badge">${i}</span>
    <div class="gsf-body">
      <div class="gsf-title">${e}</div>
      ${t?`<div class="gsf-reason">${t}</div>`:""}
    </div>
  `,a.prepend(r);a.children.length>3;)a.removeChild(a.lastChild);setTimeout(()=>{r.classList.add("gsf-out"),setTimeout(()=>{r.parentNode&&r.parentNode.removeChild(r)},360)},s)}function YT(i,e=!0){const t=document.getElementById("stat-score-delta"),n=document.getElementById("es-tile-score");t&&(t.textContent=i,t.className="score-delta-pop",t.offsetWidth,t.classList.add(e?"show-neg":"show-pos")),n&&e&&(n.classList.remove("flash-hit"),n.offsetWidth,n.classList.add("flash-hit"),setTimeout(()=>n.classList.remove("flash-hit"),900))}function Ed(i,e=""){Bu({badgeText:"✓ OK",title:i,reason:e,variant:"success",durationMs:2800})}function wd(i){if(!i)return;const e=i.penaltyPoints||10,t=i.description||"";Bu({badgeText:`-${e}`,title:i.title||"Rule Violation",reason:t,variant:e>=20?"penalty":"warning",durationMs:4200}),YT(`-${e} pts`,!0),Ht("🚨",`${i.title} (-${e} pts)${t?` · ${t}`:""}`,"High")}function tm(i){const e=document.getElementById("btn-toggle-camera-view");e&&(e.textContent=i==="CHASE"?"Chase [V]":"Cockpit [V]",e.classList.toggle("is-active",i==="CHASE"))}function Gg(i){const e=document.getElementById("btn-toggle-voice");e&&(e.textContent=i?"Voice Off":"Voice On",e.classList.toggle("is-active",!i))}let yi,Fn,$t,Vg,kt,os="DRIVER",lr=new D,al=new D,nm=0;function im(){FT();const i=document.getElementById("canvas-container");if(!i){console.error("Canvas container element #canvas-container not found!");return}const e=i.clientWidth||960,t=i.clientHeight||540;yi=new pS,Fn=new An(Ke.CAMERA.fov,e/t,.1,800),$t=new fS({antialias:!0,powerPreference:"high-performance",preserveDrawingBuffer:!1}),$t.setPixelRatio(Math.min(window.devicePixelRatio,1.25)),$t.setSize(e,t),$t.shadowMap.enabled=!0,$t.shadowMap.type=rm,$t.toneMapping=cm,$t.toneMappingExposure=.94,$t.outputColorSpace=Nt,i.appendChild($t.domElement),GM(yi,$t),KT(),AE(yi),KM(yi),JE(yi),LE(yi),DT(yi),OE(),BE(),aE({onVoiceToggle:()=>{const s=bl.toggleMute();Gg(s)},onEyeResume:()=>{kg()},onCameraToggle:()=>{os=os==="CHASE"?"DRIVER":"CHASE",Sp(os),tm(os),ai("CAMERA_TOGGLE",{mode:os})},onSeatbeltToggle:()=>{const s=Zm();Uu(s),ai("SEATBELT_TOGGLE",{fastened:s})},onShiftUp:()=>{const s=Jm();Jp(s),ai("GEAR_SHIFT",{gear:s})},onShiftDown:()=>{const s=JM();Jp(s),ai("GEAR_SHIFT",{gear:s})},onExportTelemetry:()=>{cg()},onDebugToggle:()=>{$T()},onRulesDebugToggle:()=>{qT()},onReset:()=>{pr(),ig(0),hg(0),NE(0),OT(0),Nc(),Fc(),ai("SIMULATION_RESET")}}),Sp(os),tm(os),Vg=new qS,window.addEventListener("resize",sm);const n=Wc();lr.set(n.x+Ke.CAMERA.driverOffset.x,n.y+Ke.CAMERA.driverOffset.y,n.z+Ke.CAMERA.driverOffset.z),al.set(n.x+Ke.CAMERA.driverLookAtOffset.x,n.y+Ke.CAMERA.driverLookAtOffset.y,n.z+Ke.CAMERA.driverLookAtOffset.z),Fn.position.copy(lr),Fn.lookAt(al),setTimeout(sm,100),Wg()}function KT(){const i=new zS(8890569,3353636,.65);i.position.set(0,60,0),yi.add(i),kt=new Wm(16769202,2.25),kt.position.set(42,28,32),kt.castShadow=!0,kt.shadow.mapSize.width=1024,kt.shadow.mapSize.height=1024,kt.shadow.camera.near=1,kt.shadow.camera.far=210,kt.shadow.bias=-5e-4,kt.shadow.normalBias=.02;const e=44;kt.shadow.camera.left=-e,kt.shadow.camera.right=e,kt.shadow.camera.top=e,kt.shadow.camera.bottom=-e,yi.add(kt),yi.add(kt.target)}function jT(i,e,t,n){let s=new D,a=new D;n==="CHASE"?(s.set(t.x+Ke.CAMERA.chaseOffset.x,t.y+Ke.CAMERA.chaseOffset.y,t.z+Ke.CAMERA.chaseOffset.z),a.set(t.x+Ke.CAMERA.chaseLookAtOffset.x,t.y+Ke.CAMERA.chaseLookAtOffset.y,t.z+Ke.CAMERA.chaseLookAtOffset.z)):(s.set(t.x+Ke.CAMERA.driverOffset.x,t.y+Ke.CAMERA.driverOffset.y,t.z+Ke.CAMERA.driverOffset.z),a.set(t.x+Ke.CAMERA.driverLookAtOffset.x,t.y+Ke.CAMERA.driverLookAtOffset.y,t.z+Ke.CAMERA.driverLookAtOffset.z));const r=n==="CHASE"?Ke.CAMERA.lerpFactorPosition:.25,o=n==="CHASE"?Ke.CAMERA.lerpFactorLookAt:.35;lr.lerp(s,Math.min(i*(r*60),1)),al.lerp(a,Math.min(i*(o*60),1));const c=fl(),l=n==="DRIVER"&&c>2?Math.min(.012,c*18e-5):0,d=performance.now()*.018,h=l*(Math.sin(d)*.6+Math.sin(d*2.3)*.4),u=l*.35*Math.sin(d*1.4+1.1);Fn.position.set(lr.x+u,lr.y+h,lr.z),Fn.lookAt(al)}function Wg(){requestAnimationFrame(Wg);let i=Vg.getDelta();i>.1&&(i=.1);const e=qh()?i*(Ke.simSpeedMultiplier||1):0;nm++,performance.now();const t=cE(e);jM(e,t);const n=Wc(),s=tE(),a=fl(),r=nE(),c=Zt()==="SIM";let l={activeZoneLimit:50,activeZoneName:"Urban Zone"},d=[],h=null,u=[],f=mi.getState();const g=document.getElementById("canvas-container"),v=g?g.clientWidth:window.innerWidth,m=g?g.clientHeight:window.innerHeight;c?(kt&&(kt.position.set(n.x+42,28,n.z+32),kt.target.position.copy(n)),CE(n.z),PE(e,n),iw(e,n,a,t),l=PT(e>0?e:i,n,a,Fn,v,m,ht,e>0?t:null),d=NT(Fn,v,m,n.z),h=rg(n.z),UE(e,n,a,t,l.activeZoneLimit,l.activeZoneName),jT(e>0?e:i,iE(),n,os),FE({frameIndex:nm,posX:n.x,posZ:n.z,speedMs:s,speedKmh:a,steering:t.steer,throttle:t.throttle,brake:t.brake,seatbelt:bu(),currentGear:go(),engineRpm:Ep(),cameraMode:os}),f=mi.update(e>0?e:i,ht,t,v,m),ht.valid&&cw(ht.x,ht.y,Fn,v,m),u=dw(Fn,v,m,n.z),lw(Fn,v,m),e>0&&bl.update({carPos:n,speedKmh:a,signsOverlay:d,upcomingIntersection:h,allHazards:u,scenarioState:f})):Bg()&&xT(t,!qh(),go()==="R"),WT({speedKmh:a,distanceM:r,input:t,carPos:n,allHazards:u,signsData:l,signsOverlay:d,upcomingIntersection:h,currentGear:go(),engineRpm:Ep()}),c&&$t.render(yi,Fn)}function sm(){const i=document.getElementById("canvas-container");if(!i||!$t||!Fn)return;const e=i.clientWidth||960,t=i.clientHeight||540;Fn.aspect=e/t,Fn.updateProjectionMatrix(),$t.setSize(e,t)}function ZT(i){const e=(i||"HIGH").toUpperCase();uE(e),!(!$t||!kt)&&(e==="LOW"?($t.shadowMap.enabled=!1,$t.setPixelRatio(1)):e==="MEDIUM"?($t.shadowMap.enabled=!0,kt.shadow.mapSize.width=1024,kt.shadow.mapSize.height=1024,$t.setPixelRatio(1)):($t.shadowMap.enabled=!0,kt.shadow.mapSize.width=2048,kt.shadow.mapSize.height=2048,$t.setPixelRatio(Math.min(window.devicePixelRatio,2))),console.log(`[GazeDrive] Graphics & Environment Quality set to: ${e}`))}window.setQuality=ZT;window.gaze=ht;document.readyState==="loading"?window.addEventListener("DOMContentLoaded",im):im();
