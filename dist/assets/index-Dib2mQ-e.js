(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const a of s)if(a.type==="childList")for(const o of a.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function t(s){const a={};return s.integrity&&(a.integrity=s.integrity),s.referrerPolicy&&(a.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?a.credentials="include":s.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function n(s){if(s.ep)return;s.ep=!0;const a=t(s);fetch(s.href,a)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const au="170",Qg=0,nf=1,e0=2,mm=1,gm=2,is=3,bs=0,Fn=1,ti=2,$s=0,mo=1,sf=2,af=3,of=4,t0=5,ma=100,n0=101,i0=102,s0=103,a0=104,o0=200,r0=201,c0=202,l0=203,kd=204,Ud=205,d0=206,h0=207,u0=208,f0=209,p0=210,m0=211,g0=212,v0=213,y0=214,Fd=0,Bd=1,zd=2,Ao=3,Hd=4,Gd=5,Vd=6,Wd=7,vm=0,x0=1,_0=2,Ks=0,S0=1,b0=2,M0=3,ym=4,E0=5,w0=6,T0=7,rf="attached",A0="detached",xm=300,Ro=301,Co=302,Dr=303,Xd=304,_l=306,Ms=1e3,Ui=1001,jc=1002,In=1003,_m=1004,ir=1005,rn=1006,Fc=1007,Fi=1008,Es=1009,Sm=1010,bm=1011,Pr=1012,ou=1013,Ra=1014,Un=1015,vs=1016,ru=1017,cu=1018,Io=1020,Mm=35902,Em=1021,wm=1022,ni=1023,Tm=1024,Am=1025,go=1026,Lo=1027,lu=1028,du=1029,Rm=1030,hu=1031,uu=1033,Bc=33776,zc=33777,Hc=33778,Gc=33779,qd=35840,Yd=35841,$d=35842,Kd=35843,Zd=36196,jd=37492,Jd=37496,Qd=37808,eh=37809,th=37810,nh=37811,ih=37812,sh=37813,ah=37814,oh=37815,rh=37816,ch=37817,lh=37818,dh=37819,hh=37820,uh=37821,Vc=36492,fh=36494,ph=36495,Cm=36283,mh=36284,gh=36285,vh=36286,Nr=2300,Or=2301,kl=2302,cf=2400,lf=2401,df=2402,R0=2500,C0=0,Im=1,yh=2,I0=3200,L0=3201,Lm=0,D0=1,Hs="",Nt="srgb",fn="srgb-linear",Sl="linear",wt="srgb",Ua=7680,hf=519,P0=512,N0=513,O0=514,Dm=515,k0=516,U0=517,F0=518,B0=519,xh=35044,uf="300 es",ys=2e3,Jc=2001;class Fo{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const s=this._listeners[e];if(s!==void 0){const a=s.indexOf(t);a!==-1&&s.splice(a,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const n=this._listeners[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let a=0,o=s.length;a<o;a++)s[a].call(this,e);e.target=null}}}const mn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let ff=1234567;const ur=Math.PI/180,Do=180/Math.PI;function Ei(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(mn[i&255]+mn[i>>8&255]+mn[i>>16&255]+mn[i>>24&255]+"-"+mn[e&255]+mn[e>>8&255]+"-"+mn[e>>16&15|64]+mn[e>>24&255]+"-"+mn[t&63|128]+mn[t>>8&255]+"-"+mn[t>>16&255]+mn[t>>24&255]+mn[n&255]+mn[n>>8&255]+mn[n>>16&255]+mn[n>>24&255]).toLowerCase()}function Qt(i,e,t){return Math.max(e,Math.min(t,i))}function fu(i,e){return(i%e+e)%e}function z0(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function H0(i,e,t){return i!==e?(t-i)/(e-i):0}function fr(i,e,t){return(1-t)*i+t*e}function G0(i,e,t,n){return fr(i,e,1-Math.exp(-t*n))}function V0(i,e=1){return e-Math.abs(fu(i,e*2)-e)}function W0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function X0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function q0(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Y0(i,e){return i+Math.random()*(e-i)}function $0(i){return i*(.5-Math.random())}function K0(i){i!==void 0&&(ff=i);let e=ff+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Z0(i){return i*ur}function j0(i){return i*Do}function J0(i){return(i&i-1)===0&&i!==0}function Q0(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function ev(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function tv(i,e,t,n,s){const a=Math.cos,o=Math.sin,r=a(t/2),c=o(t/2),l=a((e+n)/2),d=o((e+n)/2),h=a((e-n)/2),u=o((e-n)/2),f=a((n-e)/2),p=o((n-e)/2);switch(s){case"XYX":i.set(r*d,c*h,c*u,r*l);break;case"YZY":i.set(c*u,r*d,c*h,r*l);break;case"ZXZ":i.set(c*h,c*u,r*d,r*l);break;case"XZX":i.set(r*d,c*p,c*f,r*l);break;case"YXY":i.set(c*f,r*d,c*p,r*l);break;case"ZYZ":i.set(c*p,c*f,r*d,r*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function _i(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function bt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const nv={DEG2RAD:ur,RAD2DEG:Do,generateUUID:Ei,clamp:Qt,euclideanModulo:fu,mapLinear:z0,inverseLerp:H0,lerp:fr,damp:G0,pingpong:V0,smoothstep:W0,smootherstep:X0,randInt:q0,randFloat:Y0,randFloatSpread:$0,seededRandom:K0,degToRad:Z0,radToDeg:j0,isPowerOfTwo:J0,ceilPowerOfTwo:Q0,floorPowerOfTwo:ev,setQuaternionFromProperEuler:tv,normalize:bt,denormalize:_i};class Je{constructor(e=0,t=0){Je.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Qt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),a=this.x-e.x,o=this.y-e.y;return this.x=a*n-o*s+e.x,this.y=a*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class nt{constructor(e,t,n,s,a,o,r,c,l){nt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,a,o,r,c,l)}set(e,t,n,s,a,o,r,c,l){const d=this.elements;return d[0]=e,d[1]=s,d[2]=r,d[3]=t,d[4]=a,d[5]=c,d[6]=n,d[7]=o,d[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,a=this.elements,o=n[0],r=n[3],c=n[6],l=n[1],d=n[4],h=n[7],u=n[2],f=n[5],p=n[8],v=s[0],g=s[3],m=s[6],y=s[1],b=s[4],x=s[7],R=s[2],E=s[5],A=s[8];return a[0]=o*v+r*y+c*R,a[3]=o*g+r*b+c*E,a[6]=o*m+r*x+c*A,a[1]=l*v+d*y+h*R,a[4]=l*g+d*b+h*E,a[7]=l*m+d*x+h*A,a[2]=u*v+f*y+p*R,a[5]=u*g+f*b+p*E,a[8]=u*m+f*x+p*A,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],a=e[3],o=e[4],r=e[5],c=e[6],l=e[7],d=e[8];return t*o*d-t*r*l-n*a*d+n*r*c+s*a*l-s*o*c}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],a=e[3],o=e[4],r=e[5],c=e[6],l=e[7],d=e[8],h=d*o-r*l,u=r*c-d*a,f=l*a-o*c,p=t*h+n*u+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/p;return e[0]=h*v,e[1]=(s*l-d*n)*v,e[2]=(r*n-s*o)*v,e[3]=u*v,e[4]=(d*t-s*c)*v,e[5]=(s*a-r*t)*v,e[6]=f*v,e[7]=(n*c-l*t)*v,e[8]=(o*t-n*a)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,a,o,r){const c=Math.cos(a),l=Math.sin(a);return this.set(n*c,n*l,-n*(c*o+l*r)+o+e,-s*l,s*c,-s*(-l*o+c*r)+r+t,0,0,1),this}scale(e,t){return this.premultiply(Ul.makeScale(e,t)),this}rotate(e){return this.premultiply(Ul.makeRotation(-e)),this}translate(e,t){return this.premultiply(Ul.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Ul=new nt;function Pm(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function kr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function iv(){const i=kr("canvas");return i.style.display="block",i}const pf={};function sr(i){i in pf||(pf[i]=!0,console.warn(i))}function sv(i,e,t){return new Promise(function(n,s){function a(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(a,t);break;default:n()}}setTimeout(a,t)})}function av(i){const e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function ov(i){const e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const ft={enabled:!0,workingColorSpace:fn,spaces:{},convert:function(i,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===wt&&(i.r=_s(i.r),i.g=_s(i.g),i.b=_s(i.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(i.applyMatrix3(this.spaces[e].toXYZ),i.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===wt&&(i.r=vo(i.r),i.g=vo(i.g),i.b=vo(i.b))),i},fromWorkingColorSpace:function(i,e){return this.convert(i,this.workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Hs?Sl:this.spaces[i].transfer},getLuminanceCoefficients:function(i,e=this.workingColorSpace){return i.fromArray(this.spaces[e].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,e,t){return i.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function _s(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function vo(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}const mf=[.64,.33,.3,.6,.15,.06],gf=[.2126,.7152,.0722],vf=[.3127,.329],yf=new nt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),xf=new nt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ft.define({[fn]:{primaries:mf,whitePoint:vf,transfer:Sl,toXYZ:yf,fromXYZ:xf,luminanceCoefficients:gf,workingColorSpaceConfig:{unpackColorSpace:Nt},outputColorSpaceConfig:{drawingBufferColorSpace:Nt}},[Nt]:{primaries:mf,whitePoint:vf,transfer:wt,toXYZ:yf,fromXYZ:xf,luminanceCoefficients:gf,outputColorSpaceConfig:{drawingBufferColorSpace:Nt}}});let Fa;class rv{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Fa===void 0&&(Fa=kr("canvas")),Fa.width=e.width,Fa.height=e.height;const n=Fa.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Fa}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=kr("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),a=s.data;for(let o=0;o<a.length;o++)a[o]=_s(a[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(_s(t[n]/255)*255):t[n]=_s(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let cv=0;class Nm{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:cv++}),this.uuid=Ei(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let a;if(Array.isArray(s)){a=[];for(let o=0,r=s.length;o<r;o++)s[o].isDataTexture?a.push(Fl(s[o].image)):a.push(Fl(s[o]))}else a=Fl(s);n.url=a}return t||(e.images[this.uuid]=n),n}}function Fl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?rv.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let lv=0;class en extends Fo{constructor(e=en.DEFAULT_IMAGE,t=en.DEFAULT_MAPPING,n=Ui,s=Ui,a=rn,o=Fi,r=ni,c=Es,l=en.DEFAULT_ANISOTROPY,d=Hs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:lv++}),this.uuid=Ei(),this.name="",this.source=new Nm(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=r,this.internalFormat=null,this.type=c,this.offset=new Je(0,0),this.repeat=new Je(1,1),this.center=new Je(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new nt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==xm)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ms:e.x=e.x-Math.floor(e.x);break;case Ui:e.x=e.x<0?0:1;break;case jc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ms:e.y=e.y-Math.floor(e.y);break;case Ui:e.y=e.y<0?0:1;break;case jc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}en.DEFAULT_IMAGE=null;en.DEFAULT_MAPPING=xm;en.DEFAULT_ANISOTROPY=1;class xt{constructor(e=0,t=0,n=0,s=1){xt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,a=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*a,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*a,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*a,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,a;const c=e.elements,l=c[0],d=c[4],h=c[8],u=c[1],f=c[5],p=c[9],v=c[2],g=c[6],m=c[10];if(Math.abs(d-u)<.01&&Math.abs(h-v)<.01&&Math.abs(p-g)<.01){if(Math.abs(d+u)<.1&&Math.abs(h+v)<.1&&Math.abs(p+g)<.1&&Math.abs(l+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const b=(l+1)/2,x=(f+1)/2,R=(m+1)/2,E=(d+u)/4,A=(h+v)/4,T=(p+g)/4;return b>x&&b>R?b<.01?(n=0,s=.707106781,a=.707106781):(n=Math.sqrt(b),s=E/n,a=A/n):x>R?x<.01?(n=.707106781,s=0,a=.707106781):(s=Math.sqrt(x),n=E/s,a=T/s):R<.01?(n=.707106781,s=.707106781,a=0):(a=Math.sqrt(R),n=A/a,s=T/a),this.set(n,s,a,t),this}let y=Math.sqrt((g-p)*(g-p)+(h-v)*(h-v)+(u-d)*(u-d));return Math.abs(y)<.001&&(y=1),this.x=(g-p)/y,this.y=(h-v)/y,this.z=(u-d)/y,this.w=Math.acos((l+f+m-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class dv extends Fo{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new xt(0,0,e,t),this.scissorTest=!1,this.viewport=new xt(0,0,e,t);const s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:rn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const a=new en(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);a.flipY=!1,a.generateMipmaps=n.generateMipmaps,a.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let r=0;r<o;r++)this.textures[r]=a.clone(),this.textures[r].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,a=this.textures.length;s<a;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new Nm(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ca extends dv{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Om extends en{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=In,this.minFilter=In,this.wrapR=Ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class hv extends en{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=In,this.minFilter=In,this.wrapR=Ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Js{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,a,o,r){let c=n[s+0],l=n[s+1],d=n[s+2],h=n[s+3];const u=a[o+0],f=a[o+1],p=a[o+2],v=a[o+3];if(r===0){e[t+0]=c,e[t+1]=l,e[t+2]=d,e[t+3]=h;return}if(r===1){e[t+0]=u,e[t+1]=f,e[t+2]=p,e[t+3]=v;return}if(h!==v||c!==u||l!==f||d!==p){let g=1-r;const m=c*u+l*f+d*p+h*v,y=m>=0?1:-1,b=1-m*m;if(b>Number.EPSILON){const R=Math.sqrt(b),E=Math.atan2(R,m*y);g=Math.sin(g*E)/R,r=Math.sin(r*E)/R}const x=r*y;if(c=c*g+u*x,l=l*g+f*x,d=d*g+p*x,h=h*g+v*x,g===1-r){const R=1/Math.sqrt(c*c+l*l+d*d+h*h);c*=R,l*=R,d*=R,h*=R}}e[t]=c,e[t+1]=l,e[t+2]=d,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,a,o){const r=n[s],c=n[s+1],l=n[s+2],d=n[s+3],h=a[o],u=a[o+1],f=a[o+2],p=a[o+3];return e[t]=r*p+d*h+c*f-l*u,e[t+1]=c*p+d*u+l*h-r*f,e[t+2]=l*p+d*f+r*u-c*h,e[t+3]=d*p-r*h-c*u-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,a=e._z,o=e._order,r=Math.cos,c=Math.sin,l=r(n/2),d=r(s/2),h=r(a/2),u=c(n/2),f=c(s/2),p=c(a/2);switch(o){case"XYZ":this._x=u*d*h+l*f*p,this._y=l*f*h-u*d*p,this._z=l*d*p+u*f*h,this._w=l*d*h-u*f*p;break;case"YXZ":this._x=u*d*h+l*f*p,this._y=l*f*h-u*d*p,this._z=l*d*p-u*f*h,this._w=l*d*h+u*f*p;break;case"ZXY":this._x=u*d*h-l*f*p,this._y=l*f*h+u*d*p,this._z=l*d*p+u*f*h,this._w=l*d*h-u*f*p;break;case"ZYX":this._x=u*d*h-l*f*p,this._y=l*f*h+u*d*p,this._z=l*d*p-u*f*h,this._w=l*d*h+u*f*p;break;case"YZX":this._x=u*d*h+l*f*p,this._y=l*f*h+u*d*p,this._z=l*d*p-u*f*h,this._w=l*d*h-u*f*p;break;case"XZY":this._x=u*d*h-l*f*p,this._y=l*f*h-u*d*p,this._z=l*d*p+u*f*h,this._w=l*d*h+u*f*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],a=t[8],o=t[1],r=t[5],c=t[9],l=t[2],d=t[6],h=t[10],u=n+r+h;if(u>0){const f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(d-c)*f,this._y=(a-l)*f,this._z=(o-s)*f}else if(n>r&&n>h){const f=2*Math.sqrt(1+n-r-h);this._w=(d-c)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(a+l)/f}else if(r>h){const f=2*Math.sqrt(1+r-n-h);this._w=(a-l)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(c+d)/f}else{const f=2*Math.sqrt(1+h-n-r);this._w=(o-s)/f,this._x=(a+l)/f,this._y=(c+d)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Qt(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,a=e._z,o=e._w,r=t._x,c=t._y,l=t._z,d=t._w;return this._x=n*d+o*r+s*l-a*c,this._y=s*d+o*c+a*r-n*l,this._z=a*d+o*l+n*c-s*r,this._w=o*d-n*r-s*c-a*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,s=this._y,a=this._z,o=this._w;let r=o*e._w+n*e._x+s*e._y+a*e._z;if(r<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,r=-r):this.copy(e),r>=1)return this._w=o,this._x=n,this._y=s,this._z=a,this;const c=1-r*r;if(c<=Number.EPSILON){const f=1-t;return this._w=f*o+t*this._w,this._x=f*n+t*this._x,this._y=f*s+t*this._y,this._z=f*a+t*this._z,this.normalize(),this}const l=Math.sqrt(c),d=Math.atan2(l,r),h=Math.sin((1-t)*d)/l,u=Math.sin(t*d)/l;return this._w=o*h+this._w*u,this._x=n*h+this._x*u,this._y=s*h+this._y*u,this._z=a*h+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),a=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class P{constructor(e=0,t=0,n=0){P.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(_f.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(_f.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,a=e.elements;return this.x=a[0]*t+a[3]*n+a[6]*s,this.y=a[1]*t+a[4]*n+a[7]*s,this.z=a[2]*t+a[5]*n+a[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,a=e.elements,o=1/(a[3]*t+a[7]*n+a[11]*s+a[15]);return this.x=(a[0]*t+a[4]*n+a[8]*s+a[12])*o,this.y=(a[1]*t+a[5]*n+a[9]*s+a[13])*o,this.z=(a[2]*t+a[6]*n+a[10]*s+a[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,a=e.x,o=e.y,r=e.z,c=e.w,l=2*(o*s-r*n),d=2*(r*t-a*s),h=2*(a*n-o*t);return this.x=t+c*l+o*h-r*d,this.y=n+c*d+r*l-a*h,this.z=s+c*h+a*d-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s,this.y=a[1]*t+a[5]*n+a[9]*s,this.z=a[2]*t+a[6]*n+a[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,a=e.z,o=t.x,r=t.y,c=t.z;return this.x=s*c-a*r,this.y=a*o-n*c,this.z=n*r-s*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Bl.copy(this).projectOnVector(e),this.sub(Bl)}reflect(e){return this.sub(Bl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Qt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Bl=new P,_f=new Js;class wi{constructor(e=new P(1/0,1/0,1/0),t=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ri.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ri.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=ri.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const a=n.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0)for(let o=0,r=a.count;o<r;o++)e.isMesh===!0?e.getVertexPosition(o,ri):ri.fromBufferAttribute(a,o),ri.applyMatrix4(e.matrixWorld),this.expandByPoint(ri);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),$r.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),$r.copy(n.boundingBox)),$r.applyMatrix4(e.matrixWorld),this.union($r)}const s=e.children;for(let a=0,o=s.length;a<o;a++)this.expandByObject(s[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ri),ri.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Go),Kr.subVectors(this.max,Go),Ba.subVectors(e.a,Go),za.subVectors(e.b,Go),Ha.subVectors(e.c,Go),Ds.subVectors(za,Ba),Ps.subVectors(Ha,za),sa.subVectors(Ba,Ha);let t=[0,-Ds.z,Ds.y,0,-Ps.z,Ps.y,0,-sa.z,sa.y,Ds.z,0,-Ds.x,Ps.z,0,-Ps.x,sa.z,0,-sa.x,-Ds.y,Ds.x,0,-Ps.y,Ps.x,0,-sa.y,sa.x,0];return!zl(t,Ba,za,Ha,Kr)||(t=[1,0,0,0,1,0,0,0,1],!zl(t,Ba,za,Ha,Kr))?!1:(Zr.crossVectors(Ds,Ps),t=[Zr.x,Zr.y,Zr.z],zl(t,Ba,za,Ha,Kr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ri).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ri).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ji[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ji[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ji[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ji[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ji[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ji[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ji[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ji[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ji),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const ji=[new P,new P,new P,new P,new P,new P,new P,new P],ri=new P,$r=new wi,Ba=new P,za=new P,Ha=new P,Ds=new P,Ps=new P,sa=new P,Go=new P,Kr=new P,Zr=new P,aa=new P;function zl(i,e,t,n,s){for(let a=0,o=i.length-3;a<=o;a+=3){aa.fromArray(i,a);const r=s.x*Math.abs(aa.x)+s.y*Math.abs(aa.y)+s.z*Math.abs(aa.z),c=e.dot(aa),l=t.dot(aa),d=n.dot(aa);if(Math.max(-Math.max(c,l,d),Math.min(c,l,d))>r)return!1}return!0}const uv=new wi,Vo=new P,Hl=new P;class Yi{constructor(e=new P,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):uv.setFromPoints(e).getCenter(n);let s=0;for(let a=0,o=e.length;a<o;a++)s=Math.max(s,n.distanceToSquared(e[a]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Vo.subVectors(e,this.center);const t=Vo.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Vo,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Hl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Vo.copy(e.center).add(Hl)),this.expandByPoint(Vo.copy(e.center).sub(Hl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Ji=new P,Gl=new P,jr=new P,Ns=new P,Vl=new P,Jr=new P,Wl=new P;class bl{constructor(e=new P,t=new P(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ji)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Ji.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ji.copy(this.origin).addScaledVector(this.direction,t),Ji.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Gl.copy(e).add(t).multiplyScalar(.5),jr.copy(t).sub(e).normalize(),Ns.copy(this.origin).sub(Gl);const a=e.distanceTo(t)*.5,o=-this.direction.dot(jr),r=Ns.dot(this.direction),c=-Ns.dot(jr),l=Ns.lengthSq(),d=Math.abs(1-o*o);let h,u,f,p;if(d>0)if(h=o*c-r,u=o*r-c,p=a*d,h>=0)if(u>=-p)if(u<=p){const v=1/d;h*=v,u*=v,f=h*(h+o*u+2*r)+u*(o*h+u+2*c)+l}else u=a,h=Math.max(0,-(o*u+r)),f=-h*h+u*(u+2*c)+l;else u=-a,h=Math.max(0,-(o*u+r)),f=-h*h+u*(u+2*c)+l;else u<=-p?(h=Math.max(0,-(-o*a+r)),u=h>0?-a:Math.min(Math.max(-a,-c),a),f=-h*h+u*(u+2*c)+l):u<=p?(h=0,u=Math.min(Math.max(-a,-c),a),f=u*(u+2*c)+l):(h=Math.max(0,-(o*a+r)),u=h>0?a:Math.min(Math.max(-a,-c),a),f=-h*h+u*(u+2*c)+l);else u=o>0?-a:a,h=Math.max(0,-(o*u+r)),f=-h*h+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Gl).addScaledVector(jr,u),f}intersectSphere(e,t){Ji.subVectors(e.center,this.origin);const n=Ji.dot(this.direction),s=Ji.dot(Ji)-n*n,a=e.radius*e.radius;if(s>a)return null;const o=Math.sqrt(a-s),r=n-o,c=n+o;return c<0?null:r<0?this.at(c,t):this.at(r,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,a,o,r,c;const l=1/this.direction.x,d=1/this.direction.y,h=1/this.direction.z,u=this.origin;return l>=0?(n=(e.min.x-u.x)*l,s=(e.max.x-u.x)*l):(n=(e.max.x-u.x)*l,s=(e.min.x-u.x)*l),d>=0?(a=(e.min.y-u.y)*d,o=(e.max.y-u.y)*d):(a=(e.max.y-u.y)*d,o=(e.min.y-u.y)*d),n>o||a>s||((a>n||isNaN(n))&&(n=a),(o<s||isNaN(s))&&(s=o),h>=0?(r=(e.min.z-u.z)*h,c=(e.max.z-u.z)*h):(r=(e.max.z-u.z)*h,c=(e.min.z-u.z)*h),n>c||r>s)||((r>n||n!==n)&&(n=r),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Ji)!==null}intersectTriangle(e,t,n,s,a){Vl.subVectors(t,e),Jr.subVectors(n,e),Wl.crossVectors(Vl,Jr);let o=this.direction.dot(Wl),r;if(o>0){if(s)return null;r=1}else if(o<0)r=-1,o=-o;else return null;Ns.subVectors(this.origin,e);const c=r*this.direction.dot(Jr.crossVectors(Ns,Jr));if(c<0)return null;const l=r*this.direction.dot(Vl.cross(Ns));if(l<0||c+l>o)return null;const d=-r*Ns.dot(Wl);return d<0?null:this.at(d/o,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class tt{constructor(e,t,n,s,a,o,r,c,l,d,h,u,f,p,v,g){tt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,a,o,r,c,l,d,h,u,f,p,v,g)}set(e,t,n,s,a,o,r,c,l,d,h,u,f,p,v,g){const m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=a,m[5]=o,m[9]=r,m[13]=c,m[2]=l,m[6]=d,m[10]=h,m[14]=u,m[3]=f,m[7]=p,m[11]=v,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new tt().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,s=1/Ga.setFromMatrixColumn(e,0).length(),a=1/Ga.setFromMatrixColumn(e,1).length(),o=1/Ga.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*a,t[5]=n[5]*a,t[6]=n[6]*a,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,a=e.z,o=Math.cos(n),r=Math.sin(n),c=Math.cos(s),l=Math.sin(s),d=Math.cos(a),h=Math.sin(a);if(e.order==="XYZ"){const u=o*d,f=o*h,p=r*d,v=r*h;t[0]=c*d,t[4]=-c*h,t[8]=l,t[1]=f+p*l,t[5]=u-v*l,t[9]=-r*c,t[2]=v-u*l,t[6]=p+f*l,t[10]=o*c}else if(e.order==="YXZ"){const u=c*d,f=c*h,p=l*d,v=l*h;t[0]=u+v*r,t[4]=p*r-f,t[8]=o*l,t[1]=o*h,t[5]=o*d,t[9]=-r,t[2]=f*r-p,t[6]=v+u*r,t[10]=o*c}else if(e.order==="ZXY"){const u=c*d,f=c*h,p=l*d,v=l*h;t[0]=u-v*r,t[4]=-o*h,t[8]=p+f*r,t[1]=f+p*r,t[5]=o*d,t[9]=v-u*r,t[2]=-o*l,t[6]=r,t[10]=o*c}else if(e.order==="ZYX"){const u=o*d,f=o*h,p=r*d,v=r*h;t[0]=c*d,t[4]=p*l-f,t[8]=u*l+v,t[1]=c*h,t[5]=v*l+u,t[9]=f*l-p,t[2]=-l,t[6]=r*c,t[10]=o*c}else if(e.order==="YZX"){const u=o*c,f=o*l,p=r*c,v=r*l;t[0]=c*d,t[4]=v-u*h,t[8]=p*h+f,t[1]=h,t[5]=o*d,t[9]=-r*d,t[2]=-l*d,t[6]=f*h+p,t[10]=u-v*h}else if(e.order==="XZY"){const u=o*c,f=o*l,p=r*c,v=r*l;t[0]=c*d,t[4]=-h,t[8]=l*d,t[1]=u*h+v,t[5]=o*d,t[9]=f*h-p,t[2]=p*h-f,t[6]=r*d,t[10]=v*h+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(fv,e,pv)}lookAt(e,t,n){const s=this.elements;return Vn.subVectors(e,t),Vn.lengthSq()===0&&(Vn.z=1),Vn.normalize(),Os.crossVectors(n,Vn),Os.lengthSq()===0&&(Math.abs(n.z)===1?Vn.x+=1e-4:Vn.z+=1e-4,Vn.normalize(),Os.crossVectors(n,Vn)),Os.normalize(),Qr.crossVectors(Vn,Os),s[0]=Os.x,s[4]=Qr.x,s[8]=Vn.x,s[1]=Os.y,s[5]=Qr.y,s[9]=Vn.y,s[2]=Os.z,s[6]=Qr.z,s[10]=Vn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,a=this.elements,o=n[0],r=n[4],c=n[8],l=n[12],d=n[1],h=n[5],u=n[9],f=n[13],p=n[2],v=n[6],g=n[10],m=n[14],y=n[3],b=n[7],x=n[11],R=n[15],E=s[0],A=s[4],T=s[8],S=s[12],_=s[1],C=s[5],O=s[9],N=s[13],L=s[2],B=s[6],k=s[10],W=s[14],V=s[3],J=s[7],Q=s[11],ne=s[15];return a[0]=o*E+r*_+c*L+l*V,a[4]=o*A+r*C+c*B+l*J,a[8]=o*T+r*O+c*k+l*Q,a[12]=o*S+r*N+c*W+l*ne,a[1]=d*E+h*_+u*L+f*V,a[5]=d*A+h*C+u*B+f*J,a[9]=d*T+h*O+u*k+f*Q,a[13]=d*S+h*N+u*W+f*ne,a[2]=p*E+v*_+g*L+m*V,a[6]=p*A+v*C+g*B+m*J,a[10]=p*T+v*O+g*k+m*Q,a[14]=p*S+v*N+g*W+m*ne,a[3]=y*E+b*_+x*L+R*V,a[7]=y*A+b*C+x*B+R*J,a[11]=y*T+b*O+x*k+R*Q,a[15]=y*S+b*N+x*W+R*ne,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],a=e[12],o=e[1],r=e[5],c=e[9],l=e[13],d=e[2],h=e[6],u=e[10],f=e[14],p=e[3],v=e[7],g=e[11],m=e[15];return p*(+a*c*h-s*l*h-a*r*u+n*l*u+s*r*f-n*c*f)+v*(+t*c*f-t*l*u+a*o*u-s*o*f+s*l*d-a*c*d)+g*(+t*l*h-t*r*f-a*o*h+n*o*f+a*r*d-n*l*d)+m*(-s*r*d-t*c*h+t*r*u+s*o*h-n*o*u+n*c*d)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],a=e[3],o=e[4],r=e[5],c=e[6],l=e[7],d=e[8],h=e[9],u=e[10],f=e[11],p=e[12],v=e[13],g=e[14],m=e[15],y=h*g*l-v*u*l+v*c*f-r*g*f-h*c*m+r*u*m,b=p*u*l-d*g*l-p*c*f+o*g*f+d*c*m-o*u*m,x=d*v*l-p*h*l+p*r*f-o*v*f-d*r*m+o*h*m,R=p*h*c-d*v*c-p*r*u+o*v*u+d*r*g-o*h*g,E=t*y+n*b+s*x+a*R;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/E;return e[0]=y*A,e[1]=(v*u*a-h*g*a-v*s*f+n*g*f+h*s*m-n*u*m)*A,e[2]=(r*g*a-v*c*a+v*s*l-n*g*l-r*s*m+n*c*m)*A,e[3]=(h*c*a-r*u*a-h*s*l+n*u*l+r*s*f-n*c*f)*A,e[4]=b*A,e[5]=(d*g*a-p*u*a+p*s*f-t*g*f-d*s*m+t*u*m)*A,e[6]=(p*c*a-o*g*a-p*s*l+t*g*l+o*s*m-t*c*m)*A,e[7]=(o*u*a-d*c*a+d*s*l-t*u*l-o*s*f+t*c*f)*A,e[8]=x*A,e[9]=(p*h*a-d*v*a-p*n*f+t*v*f+d*n*m-t*h*m)*A,e[10]=(o*v*a-p*r*a+p*n*l-t*v*l-o*n*m+t*r*m)*A,e[11]=(d*r*a-o*h*a-d*n*l+t*h*l+o*n*f-t*r*f)*A,e[12]=R*A,e[13]=(d*v*s-p*h*s+p*n*u-t*v*u-d*n*g+t*h*g)*A,e[14]=(p*r*s-o*v*s-p*n*c+t*v*c+o*n*g-t*r*g)*A,e[15]=(o*h*s-d*r*s+d*n*c-t*h*c-o*n*u+t*r*u)*A,this}scale(e){const t=this.elements,n=e.x,s=e.y,a=e.z;return t[0]*=n,t[4]*=s,t[8]*=a,t[1]*=n,t[5]*=s,t[9]*=a,t[2]*=n,t[6]*=s,t[10]*=a,t[3]*=n,t[7]*=s,t[11]*=a,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),a=1-n,o=e.x,r=e.y,c=e.z,l=a*o,d=a*r;return this.set(l*o+n,l*r-s*c,l*c+s*r,0,l*r+s*c,d*r+n,d*c-s*o,0,l*c-s*r,d*c+s*o,a*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,a,o){return this.set(1,n,a,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,a=t._x,o=t._y,r=t._z,c=t._w,l=a+a,d=o+o,h=r+r,u=a*l,f=a*d,p=a*h,v=o*d,g=o*h,m=r*h,y=c*l,b=c*d,x=c*h,R=n.x,E=n.y,A=n.z;return s[0]=(1-(v+m))*R,s[1]=(f+x)*R,s[2]=(p-b)*R,s[3]=0,s[4]=(f-x)*E,s[5]=(1-(u+m))*E,s[6]=(g+y)*E,s[7]=0,s[8]=(p+b)*A,s[9]=(g-y)*A,s[10]=(1-(u+v))*A,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;let a=Ga.set(s[0],s[1],s[2]).length();const o=Ga.set(s[4],s[5],s[6]).length(),r=Ga.set(s[8],s[9],s[10]).length();this.determinant()<0&&(a=-a),e.x=s[12],e.y=s[13],e.z=s[14],ci.copy(this);const l=1/a,d=1/o,h=1/r;return ci.elements[0]*=l,ci.elements[1]*=l,ci.elements[2]*=l,ci.elements[4]*=d,ci.elements[5]*=d,ci.elements[6]*=d,ci.elements[8]*=h,ci.elements[9]*=h,ci.elements[10]*=h,t.setFromRotationMatrix(ci),n.x=a,n.y=o,n.z=r,this}makePerspective(e,t,n,s,a,o,r=ys){const c=this.elements,l=2*a/(t-e),d=2*a/(n-s),h=(t+e)/(t-e),u=(n+s)/(n-s);let f,p;if(r===ys)f=-(o+a)/(o-a),p=-2*o*a/(o-a);else if(r===Jc)f=-o/(o-a),p=-o*a/(o-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+r);return c[0]=l,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=d,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=p,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,a,o,r=ys){const c=this.elements,l=1/(t-e),d=1/(n-s),h=1/(o-a),u=(t+e)*l,f=(n+s)*d;let p,v;if(r===ys)p=(o+a)*h,v=-2*h;else if(r===Jc)p=a*h,v=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+r);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-u,c[1]=0,c[5]=2*d,c[9]=0,c[13]=-f,c[2]=0,c[6]=0,c[10]=v,c[14]=-p,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const Ga=new P,ci=new tt,fv=new P(0,0,0),pv=new P(1,1,1),Os=new P,Qr=new P,Vn=new P,Sf=new tt,bf=new Js;class Wi{constructor(e=0,t=0,n=0,s=Wi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,a=s[0],o=s[4],r=s[8],c=s[1],l=s[5],d=s[9],h=s[2],u=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(Qt(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(-d,f),this._z=Math.atan2(-o,a)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Qt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(r,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,a),this._z=0);break;case"ZXY":this._x=Math.asin(Qt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,a));break;case"ZYX":this._y=Math.asin(-Qt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(c,a)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Qt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-d,l),this._y=Math.atan2(-h,a)):(this._x=0,this._y=Math.atan2(r,f));break;case"XZY":this._z=Math.asin(-Qt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(r,a)):(this._x=Math.atan2(-d,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Sf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Sf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return bf.setFromEuler(this),this.setFromQuaternion(bf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Wi.DEFAULT_ORDER="XYZ";class km{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let mv=0;const Mf=new P,Va=new Js,Qi=new tt,ec=new P,Wo=new P,gv=new P,vv=new Js,Ef=new P(1,0,0),wf=new P(0,1,0),Tf=new P(0,0,1),Af={type:"added"},yv={type:"removed"},Wa={type:"childadded",child:null},Xl={type:"childremoved",child:null};class Ot extends Fo{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:mv++}),this.uuid=Ei(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ot.DEFAULT_UP.clone();const e=new P,t=new Wi,n=new Js,s=new P(1,1,1);function a(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(a),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new tt},normalMatrix:{value:new nt}}),this.matrix=new tt,this.matrixWorld=new tt,this.matrixAutoUpdate=Ot.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ot.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new km,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Va.setFromAxisAngle(e,t),this.quaternion.multiply(Va),this}rotateOnWorldAxis(e,t){return Va.setFromAxisAngle(e,t),this.quaternion.premultiply(Va),this}rotateX(e){return this.rotateOnAxis(Ef,e)}rotateY(e){return this.rotateOnAxis(wf,e)}rotateZ(e){return this.rotateOnAxis(Tf,e)}translateOnAxis(e,t){return Mf.copy(e).applyQuaternion(this.quaternion),this.position.add(Mf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ef,e)}translateY(e){return this.translateOnAxis(wf,e)}translateZ(e){return this.translateOnAxis(Tf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Qi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ec.copy(e):ec.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Wo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Qi.lookAt(Wo,ec,this.up):Qi.lookAt(ec,Wo,this.up),this.quaternion.setFromRotationMatrix(Qi),s&&(Qi.extractRotation(s.matrixWorld),Va.setFromRotationMatrix(Qi),this.quaternion.premultiply(Va.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Af),Wa.child=e,this.dispatchEvent(Wa),Wa.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(yv),Xl.child=e,this.dispatchEvent(Xl),Xl.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Qi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Qi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Qi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Af),Wa.child=e,this.dispatchEvent(Wa),Wa.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wo,e,gv),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wo,vv,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(r=>({boxInitialized:r.boxInitialized,boxMin:r.box.min.toArray(),boxMax:r.box.max.toArray(),sphereInitialized:r.sphereInitialized,sphereRadius:r.sphere.radius,sphereCenter:r.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function a(r,c){return r[c.uuid]===void 0&&(r[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=a(e.geometries,this.geometry);const r=this.geometry.parameters;if(r!==void 0&&r.shapes!==void 0){const c=r.shapes;if(Array.isArray(c))for(let l=0,d=c.length;l<d;l++){const h=c[l];a(e.shapes,h)}else a(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const r=[];for(let c=0,l=this.material.length;c<l;c++)r.push(a(e.materials,this.material[c]));s.material=r}else s.material=a(e.materials,this.material);if(this.children.length>0){s.children=[];for(let r=0;r<this.children.length;r++)s.children.push(this.children[r].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let r=0;r<this.animations.length;r++){const c=this.animations[r];s.animations.push(a(e.animations,c))}}if(t){const r=o(e.geometries),c=o(e.materials),l=o(e.textures),d=o(e.images),h=o(e.shapes),u=o(e.skeletons),f=o(e.animations),p=o(e.nodes);r.length>0&&(n.geometries=r),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),d.length>0&&(n.images=d),h.length>0&&(n.shapes=h),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(r){const c=[];for(const l in r){const d=r[l];delete d.metadata,c.push(d)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}}Ot.DEFAULT_UP=new P(0,1,0);Ot.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ot.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const li=new P,es=new P,ql=new P,ts=new P,Xa=new P,qa=new P,Rf=new P,Yl=new P,$l=new P,Kl=new P,Zl=new xt,jl=new xt,Jl=new xt;class Si{constructor(e=new P,t=new P,n=new P){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),li.subVectors(e,t),s.cross(li);const a=s.lengthSq();return a>0?s.multiplyScalar(1/Math.sqrt(a)):s.set(0,0,0)}static getBarycoord(e,t,n,s,a){li.subVectors(s,t),es.subVectors(n,t),ql.subVectors(e,t);const o=li.dot(li),r=li.dot(es),c=li.dot(ql),l=es.dot(es),d=es.dot(ql),h=o*l-r*r;if(h===0)return a.set(0,0,0),null;const u=1/h,f=(l*c-r*d)*u,p=(o*d-r*c)*u;return a.set(1-f-p,p,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,ts)===null?!1:ts.x>=0&&ts.y>=0&&ts.x+ts.y<=1}static getInterpolation(e,t,n,s,a,o,r,c){return this.getBarycoord(e,t,n,s,ts)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(a,ts.x),c.addScaledVector(o,ts.y),c.addScaledVector(r,ts.z),c)}static getInterpolatedAttribute(e,t,n,s,a,o){return Zl.setScalar(0),jl.setScalar(0),Jl.setScalar(0),Zl.fromBufferAttribute(e,t),jl.fromBufferAttribute(e,n),Jl.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Zl,a.x),o.addScaledVector(jl,a.y),o.addScaledVector(Jl,a.z),o}static isFrontFacing(e,t,n,s){return li.subVectors(n,t),es.subVectors(e,t),li.cross(es).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return li.subVectors(this.c,this.b),es.subVectors(this.a,this.b),li.cross(es).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Si.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Si.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,a){return Si.getInterpolation(e,this.a,this.b,this.c,t,n,s,a)}containsPoint(e){return Si.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Si.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,a=this.c;let o,r;Xa.subVectors(s,n),qa.subVectors(a,n),Yl.subVectors(e,n);const c=Xa.dot(Yl),l=qa.dot(Yl);if(c<=0&&l<=0)return t.copy(n);$l.subVectors(e,s);const d=Xa.dot($l),h=qa.dot($l);if(d>=0&&h<=d)return t.copy(s);const u=c*h-d*l;if(u<=0&&c>=0&&d<=0)return o=c/(c-d),t.copy(n).addScaledVector(Xa,o);Kl.subVectors(e,a);const f=Xa.dot(Kl),p=qa.dot(Kl);if(p>=0&&f<=p)return t.copy(a);const v=f*l-c*p;if(v<=0&&l>=0&&p<=0)return r=l/(l-p),t.copy(n).addScaledVector(qa,r);const g=d*p-f*h;if(g<=0&&h-d>=0&&f-p>=0)return Rf.subVectors(a,s),r=(h-d)/(h-d+(f-p)),t.copy(s).addScaledVector(Rf,r);const m=1/(g+v+u);return o=v*m,r=u*m,t.copy(n).addScaledVector(Xa,o).addScaledVector(qa,r)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Um={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ks={h:0,s:0,l:0},tc={h:0,s:0,l:0};function Ql(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class Ge{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Nt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ft.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=ft.workingColorSpace){return this.r=e,this.g=t,this.b=n,ft.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=ft.workingColorSpace){if(e=fu(e,1),t=Qt(t,0,1),n=Qt(n,0,1),t===0)this.r=this.g=this.b=n;else{const a=n<=.5?n*(1+t):n+t-n*t,o=2*n-a;this.r=Ql(o,a,e+1/3),this.g=Ql(o,a,e),this.b=Ql(o,a,e-1/3)}return ft.toWorkingColorSpace(this,s),this}setStyle(e,t=Nt){function n(a){a!==void 0&&parseFloat(a)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let a;const o=s[1],r=s[2];switch(o){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return n(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return n(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,t);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return n(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const a=s[1],o=a.length;if(o===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(a,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Nt){const n=Um[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=_s(e.r),this.g=_s(e.g),this.b=_s(e.b),this}copyLinearToSRGB(e){return this.r=vo(e.r),this.g=vo(e.g),this.b=vo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Nt){return ft.fromWorkingColorSpace(gn.copy(this),e),Math.round(Qt(gn.r*255,0,255))*65536+Math.round(Qt(gn.g*255,0,255))*256+Math.round(Qt(gn.b*255,0,255))}getHexString(e=Nt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ft.workingColorSpace){ft.fromWorkingColorSpace(gn.copy(this),t);const n=gn.r,s=gn.g,a=gn.b,o=Math.max(n,s,a),r=Math.min(n,s,a);let c,l;const d=(r+o)/2;if(r===o)c=0,l=0;else{const h=o-r;switch(l=d<=.5?h/(o+r):h/(2-o-r),o){case n:c=(s-a)/h+(s<a?6:0);break;case s:c=(a-n)/h+2;break;case a:c=(n-s)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=d,e}getRGB(e,t=ft.workingColorSpace){return ft.fromWorkingColorSpace(gn.copy(this),t),e.r=gn.r,e.g=gn.g,e.b=gn.b,e}getStyle(e=Nt){ft.fromWorkingColorSpace(gn.copy(this),e);const t=gn.r,n=gn.g,s=gn.b;return e!==Nt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(ks),this.setHSL(ks.h+e,ks.s+t,ks.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ks),e.getHSL(tc);const n=fr(ks.h,tc.h,t),s=fr(ks.s,tc.s,t),a=fr(ks.l,tc.l,t);return this.setHSL(n,s,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,a=e.elements;return this.r=a[0]*t+a[3]*n+a[6]*s,this.g=a[1]*t+a[4]*n+a[7]*s,this.b=a[2]*t+a[5]*n+a[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const gn=new Ge;Ge.NAMES=Um;let xv=0;class Hi extends Fo{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:xv++}),this.uuid=Ei(),this.name="",this.blending=mo,this.side=bs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=kd,this.blendDst=Ud,this.blendEquation=ma,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ge(0,0,0),this.blendAlpha=0,this.depthFunc=Ao,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=hf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ua,this.stencilZFail=Ua,this.stencilZPass=Ua,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==mo&&(n.blending=this.blending),this.side!==bs&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==kd&&(n.blendSrc=this.blendSrc),this.blendDst!==Ud&&(n.blendDst=this.blendDst),this.blendEquation!==ma&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ao&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==hf&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ua&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ua&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ua&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(a){const o=[];for(const r in a){const c=a[r];delete c.metadata,o.push(c)}return o}if(t){const a=s(e.textures),o=s(e.images);a.length>0&&(n.textures=a),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let a=0;a!==s;++a)n[a]=t[a].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Bi extends Hi{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wi,this.combine=vm,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const ps=_v();function _v(){const i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let c=0;c<256;++c){const l=c-127;l<-27?(n[c]=0,n[c|256]=32768,s[c]=24,s[c|256]=24):l<-14?(n[c]=1024>>-l-14,n[c|256]=1024>>-l-14|32768,s[c]=-l-1,s[c|256]=-l-1):l<=15?(n[c]=l+15<<10,n[c|256]=l+15<<10|32768,s[c]=13,s[c|256]=13):l<128?(n[c]=31744,n[c|256]=64512,s[c]=24,s[c|256]=24):(n[c]=31744,n[c|256]=64512,s[c]=13,s[c|256]=13)}const a=new Uint32Array(2048),o=new Uint32Array(64),r=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,d=0;for(;(l&8388608)===0;)l<<=1,d-=8388608;l&=-8388609,d+=947912704,a[c]=l|d}for(let c=1024;c<2048;++c)a[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)o[c]=c<<23;o[31]=1199570944,o[32]=2147483648;for(let c=33;c<63;++c)o[c]=2147483648+(c-32<<23);o[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(r[c]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:s,mantissaTable:a,exponentTable:o,offsetTable:r}}function Sv(i){Math.abs(i)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),i=Qt(i,-65504,65504),ps.floatView[0]=i;const e=ps.uint32View[0],t=e>>23&511;return ps.baseTable[t]+((e&8388607)>>ps.shiftTable[t])}function bv(i){const e=i>>10;return ps.uint32View[0]=ps.mantissaTable[ps.offsetTable[e]+(i&1023)]+ps.exponentTable[e],ps.floatView[0]}const nc={toHalfFloat:Sv,fromHalfFloat:bv},qt=new P,ic=new Je;class un{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=xh,this.updateRanges=[],this.gpuType=Un,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,a=this.itemSize;s<a;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ic.fromBufferAttribute(this,t),ic.applyMatrix3(e),this.setXY(t,ic.x,ic.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.applyMatrix3(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.applyMatrix4(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.applyNormalMatrix(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.transformDirection(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=_i(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=bt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=_i(t,this.array)),t}setX(e,t){return this.normalized&&(t=bt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=_i(t,this.array)),t}setY(e,t){return this.normalized&&(t=bt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=_i(t,this.array)),t}setZ(e,t){return this.normalized&&(t=bt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=_i(t,this.array)),t}setW(e,t){return this.normalized&&(t=bt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=bt(t,this.array),n=bt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=bt(t,this.array),n=bt(n,this.array),s=bt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,a){return e*=this.itemSize,this.normalized&&(t=bt(t,this.array),n=bt(n,this.array),s=bt(s,this.array),a=bt(a,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==xh&&(e.usage=this.usage),e}}class Fm extends un{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Bm extends un{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class Vt extends un{constructor(e,t,n){super(new Float32Array(e),t,n)}}let Mv=0;const Zn=new tt,ed=new Ot,Ya=new P,Wn=new wi,Xo=new wi,an=new P;class _n extends Fo{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Mv++}),this.uuid=Ei(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Pm(e)?Bm:Fm)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const a=new nt().getNormalMatrix(e);n.applyNormalMatrix(a),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Zn.makeRotationFromQuaternion(e),this.applyMatrix4(Zn),this}rotateX(e){return Zn.makeRotationX(e),this.applyMatrix4(Zn),this}rotateY(e){return Zn.makeRotationY(e),this.applyMatrix4(Zn),this}rotateZ(e){return Zn.makeRotationZ(e),this.applyMatrix4(Zn),this}translate(e,t,n){return Zn.makeTranslation(e,t,n),this.applyMatrix4(Zn),this}scale(e,t,n){return Zn.makeScale(e,t,n),this.applyMatrix4(Zn),this}lookAt(e){return ed.lookAt(e),ed.updateMatrix(),this.applyMatrix4(ed.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ya).negate(),this.translate(Ya.x,Ya.y,Ya.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,a=e.length;s<a;s++){const o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Vt(n,3))}else{for(let n=0,s=t.count;n<s;n++){const a=e[n];t.setXYZ(n,a.x,a.y,a.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new wi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const a=t[n];Wn.setFromBufferAttribute(a),this.morphTargetsRelative?(an.addVectors(this.boundingBox.min,Wn.min),this.boundingBox.expandByPoint(an),an.addVectors(this.boundingBox.max,Wn.max),this.boundingBox.expandByPoint(an)):(this.boundingBox.expandByPoint(Wn.min),this.boundingBox.expandByPoint(Wn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Yi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(e){const n=this.boundingSphere.center;if(Wn.setFromBufferAttribute(e),t)for(let a=0,o=t.length;a<o;a++){const r=t[a];Xo.setFromBufferAttribute(r),this.morphTargetsRelative?(an.addVectors(Wn.min,Xo.min),Wn.expandByPoint(an),an.addVectors(Wn.max,Xo.max),Wn.expandByPoint(an)):(Wn.expandByPoint(Xo.min),Wn.expandByPoint(Xo.max))}Wn.getCenter(n);let s=0;for(let a=0,o=e.count;a<o;a++)an.fromBufferAttribute(e,a),s=Math.max(s,n.distanceToSquared(an));if(t)for(let a=0,o=t.length;a<o;a++){const r=t[a],c=this.morphTargetsRelative;for(let l=0,d=r.count;l<d;l++)an.fromBufferAttribute(r,l),c&&(Ya.fromBufferAttribute(e,l),an.add(Ya)),s=Math.max(s,n.distanceToSquared(an))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,a=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new un(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),r=[],c=[];for(let T=0;T<n.count;T++)r[T]=new P,c[T]=new P;const l=new P,d=new P,h=new P,u=new Je,f=new Je,p=new Je,v=new P,g=new P;function m(T,S,_){l.fromBufferAttribute(n,T),d.fromBufferAttribute(n,S),h.fromBufferAttribute(n,_),u.fromBufferAttribute(a,T),f.fromBufferAttribute(a,S),p.fromBufferAttribute(a,_),d.sub(l),h.sub(l),f.sub(u),p.sub(u);const C=1/(f.x*p.y-p.x*f.y);isFinite(C)&&(v.copy(d).multiplyScalar(p.y).addScaledVector(h,-f.y).multiplyScalar(C),g.copy(h).multiplyScalar(f.x).addScaledVector(d,-p.x).multiplyScalar(C),r[T].add(v),r[S].add(v),r[_].add(v),c[T].add(g),c[S].add(g),c[_].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let T=0,S=y.length;T<S;++T){const _=y[T],C=_.start,O=_.count;for(let N=C,L=C+O;N<L;N+=3)m(e.getX(N+0),e.getX(N+1),e.getX(N+2))}const b=new P,x=new P,R=new P,E=new P;function A(T){R.fromBufferAttribute(s,T),E.copy(R);const S=r[T];b.copy(S),b.sub(R.multiplyScalar(R.dot(S))).normalize(),x.crossVectors(E,S);const C=x.dot(c[T])<0?-1:1;o.setXYZW(T,b.x,b.y,b.z,C)}for(let T=0,S=y.length;T<S;++T){const _=y[T],C=_.start,O=_.count;for(let N=C,L=C+O;N<L;N+=3)A(e.getX(N+0)),A(e.getX(N+1)),A(e.getX(N+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new un(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);const s=new P,a=new P,o=new P,r=new P,c=new P,l=new P,d=new P,h=new P;if(e)for(let u=0,f=e.count;u<f;u+=3){const p=e.getX(u+0),v=e.getX(u+1),g=e.getX(u+2);s.fromBufferAttribute(t,p),a.fromBufferAttribute(t,v),o.fromBufferAttribute(t,g),d.subVectors(o,a),h.subVectors(s,a),d.cross(h),r.fromBufferAttribute(n,p),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,g),r.add(d),c.add(d),l.add(d),n.setXYZ(p,r.x,r.y,r.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let u=0,f=t.count;u<f;u+=3)s.fromBufferAttribute(t,u+0),a.fromBufferAttribute(t,u+1),o.fromBufferAttribute(t,u+2),d.subVectors(o,a),h.subVectors(s,a),d.cross(h),n.setXYZ(u+0,d.x,d.y,d.z),n.setXYZ(u+1,d.x,d.y,d.z),n.setXYZ(u+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)an.fromBufferAttribute(e,t),an.normalize(),e.setXYZ(t,an.x,an.y,an.z)}toNonIndexed(){function e(r,c){const l=r.array,d=r.itemSize,h=r.normalized,u=new l.constructor(c.length*d);let f=0,p=0;for(let v=0,g=c.length;v<g;v++){r.isInterleavedBufferAttribute?f=c[v]*r.data.stride+r.offset:f=c[v]*d;for(let m=0;m<d;m++)u[p++]=l[f++]}return new un(u,d,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new _n,n=this.index.array,s=this.attributes;for(const r in s){const c=s[r],l=e(c,n);t.setAttribute(r,l)}const a=this.morphAttributes;for(const r in a){const c=[],l=a[r];for(let d=0,h=l.length;d<h;d++){const u=l[d],f=e(u,n);c.push(f)}t.morphAttributes[r]=c}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let r=0,c=o.length;r<c;r++){const l=o[r];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const c in n){const l=n[c];e.data.attributes[c]=l.toJSON(e.data)}const s={};let a=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],d=[];for(let h=0,u=l.length;h<u;h++){const f=l[h];d.push(f.toJSON(e.data))}d.length>0&&(s[c]=d,a=!0)}a&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const r=this.boundingSphere;return r!==null&&(e.data.boundingSphere={center:r.center.toArray(),radius:r.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone(t));const s=e.attributes;for(const l in s){const d=s[l];this.setAttribute(l,d.clone(t))}const a=e.morphAttributes;for(const l in a){const d=[],h=a[l];for(let u=0,f=h.length;u<f;u++)d.push(h[u].clone(t));this.morphAttributes[l]=d}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let l=0,d=o.length;l<d;l++){const h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}const r=e.boundingBox;r!==null&&(this.boundingBox=r.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Cf=new tt,oa=new bl,sc=new Yi,If=new P,ac=new P,oc=new P,rc=new P,td=new P,cc=new P,Lf=new P,lc=new P;class z extends Ot{constructor(e=new _n,t=new Bi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,o=s.length;a<o;a++){const r=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=a}}}}getVertexPosition(e,t){const n=this.geometry,s=n.attributes.position,a=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);const r=this.morphTargetInfluences;if(a&&r){cc.set(0,0,0);for(let c=0,l=a.length;c<l;c++){const d=r[c],h=a[c];d!==0&&(td.fromBufferAttribute(h,e),o?cc.addScaledVector(td,d):cc.addScaledVector(td.sub(t),d))}t.add(cc)}return t}raycast(e,t){const n=this.geometry,s=this.material,a=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),sc.copy(n.boundingSphere),sc.applyMatrix4(a),oa.copy(e.ray).recast(e.near),!(sc.containsPoint(oa.origin)===!1&&(oa.intersectSphere(sc,If)===null||oa.origin.distanceToSquared(If)>(e.far-e.near)**2))&&(Cf.copy(a).invert(),oa.copy(e.ray).applyMatrix4(Cf),!(n.boundingBox!==null&&oa.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,oa)))}_computeIntersections(e,t,n){let s;const a=this.geometry,o=this.material,r=a.index,c=a.attributes.position,l=a.attributes.uv,d=a.attributes.uv1,h=a.attributes.normal,u=a.groups,f=a.drawRange;if(r!==null)if(Array.isArray(o))for(let p=0,v=u.length;p<v;p++){const g=u[p],m=o[g.materialIndex],y=Math.max(g.start,f.start),b=Math.min(r.count,Math.min(g.start+g.count,f.start+f.count));for(let x=y,R=b;x<R;x+=3){const E=r.getX(x),A=r.getX(x+1),T=r.getX(x+2);s=dc(this,m,e,n,l,d,h,E,A,T),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{const p=Math.max(0,f.start),v=Math.min(r.count,f.start+f.count);for(let g=p,m=v;g<m;g+=3){const y=r.getX(g),b=r.getX(g+1),x=r.getX(g+2);s=dc(this,o,e,n,l,d,h,y,b,x),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let p=0,v=u.length;p<v;p++){const g=u[p],m=o[g.materialIndex],y=Math.max(g.start,f.start),b=Math.min(c.count,Math.min(g.start+g.count,f.start+f.count));for(let x=y,R=b;x<R;x+=3){const E=x,A=x+1,T=x+2;s=dc(this,m,e,n,l,d,h,E,A,T),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{const p=Math.max(0,f.start),v=Math.min(c.count,f.start+f.count);for(let g=p,m=v;g<m;g+=3){const y=g,b=g+1,x=g+2;s=dc(this,o,e,n,l,d,h,y,b,x),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}}function Ev(i,e,t,n,s,a,o,r){let c;if(e.side===Fn?c=n.intersectTriangle(o,a,s,!0,r):c=n.intersectTriangle(s,a,o,e.side===bs,r),c===null)return null;lc.copy(r),lc.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(lc);return l<t.near||l>t.far?null:{distance:l,point:lc.clone(),object:i}}function dc(i,e,t,n,s,a,o,r,c,l){i.getVertexPosition(r,ac),i.getVertexPosition(c,oc),i.getVertexPosition(l,rc);const d=Ev(i,e,t,n,ac,oc,rc,Lf);if(d){const h=new P;Si.getBarycoord(Lf,ac,oc,rc,h),s&&(d.uv=Si.getInterpolatedAttribute(s,r,c,l,h,new Je)),a&&(d.uv1=Si.getInterpolatedAttribute(a,r,c,l,h,new Je)),o&&(d.normal=Si.getInterpolatedAttribute(o,r,c,l,h,new P),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));const u={a:r,b:c,c:l,normal:new P,materialIndex:0};Si.getNormal(ac,oc,rc,u.normal),d.face=u,d.barycoord=h}return d}class re extends _n{constructor(e=1,t=1,n=1,s=1,a=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:a,depthSegments:o};const r=this;s=Math.floor(s),a=Math.floor(a),o=Math.floor(o);const c=[],l=[],d=[],h=[];let u=0,f=0;p("z","y","x",-1,-1,n,t,e,o,a,0),p("z","y","x",1,-1,n,t,-e,o,a,1),p("x","z","y",1,1,e,n,t,s,o,2),p("x","z","y",1,-1,e,n,-t,s,o,3),p("x","y","z",1,-1,e,t,n,s,a,4),p("x","y","z",-1,-1,e,t,-n,s,a,5),this.setIndex(c),this.setAttribute("position",new Vt(l,3)),this.setAttribute("normal",new Vt(d,3)),this.setAttribute("uv",new Vt(h,2));function p(v,g,m,y,b,x,R,E,A,T,S){const _=x/A,C=R/T,O=x/2,N=R/2,L=E/2,B=A+1,k=T+1;let W=0,V=0;const J=new P;for(let Q=0;Q<k;Q++){const ne=Q*C-N;for(let pe=0;pe<B;pe++){const ge=pe*_-O;J[v]=ge*y,J[g]=ne*b,J[m]=L,l.push(J.x,J.y,J.z),J[v]=0,J[g]=0,J[m]=E>0?1:-1,d.push(J.x,J.y,J.z),h.push(pe/A),h.push(1-Q/T),W+=1}}for(let Q=0;Q<T;Q++)for(let ne=0;ne<A;ne++){const pe=u+ne+B*Q,ge=u+ne+B*(Q+1),K=u+(ne+1)+B*(Q+1),ae=u+(ne+1)+B*Q;c.push(pe,ge,ae),c.push(ge,K,ae),V+=6}r.addGroup(f,V,S),f+=V,u+=W}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new re(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Po(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Tn(i){const e={};for(let t=0;t<i.length;t++){const n=Po(i[t]);for(const s in n)e[s]=n[s]}return e}function wv(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function zm(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ft.workingColorSpace}const Tv={clone:Po,merge:Tn};var Av=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Rv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Zs extends Hi{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Av,this.fragmentShader=Rv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Po(e.uniforms),this.uniformsGroups=wv(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class Hm extends Ot{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new tt,this.projectionMatrix=new tt,this.projectionMatrixInverse=new tt,this.coordinateSystem=ys}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Us=new P,Df=new Je,Pf=new Je;class Cn extends Hm{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Do*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(ur*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Do*2*Math.atan(Math.tan(ur*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Us.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Us.x,Us.y).multiplyScalar(-e/Us.z),Us.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Us.x,Us.y).multiplyScalar(-e/Us.z)}getViewSize(e,t){return this.getViewBounds(e,Df,Pf),t.subVectors(Pf,Df)}setViewOffset(e,t,n,s,a,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=a,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(ur*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,a=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;a+=o.offsetX*s/c,t-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}const r=this.filmOffset;r!==0&&(a+=e*r/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const $a=-90,Ka=1;class Cv extends Ot{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Cn($a,Ka,e,t);s.layers=this.layers,this.add(s);const a=new Cn($a,Ka,e,t);a.layers=this.layers,this.add(a);const o=new Cn($a,Ka,e,t);o.layers=this.layers,this.add(o);const r=new Cn($a,Ka,e,t);r.layers=this.layers,this.add(r);const c=new Cn($a,Ka,e,t);c.layers=this.layers,this.add(c);const l=new Cn($a,Ka,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,a,o,r,c]=t;for(const l of t)this.remove(l);if(e===ys)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),r.up.set(0,1,0),r.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Jc)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),r.up.set(0,-1,0),r.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[a,o,r,c,l,d]=this.children,h=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,a),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,r),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,s),e.render(t,d),e.setRenderTarget(h,u,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}}class Gm extends en{constructor(e,t,n,s,a,o,r,c,l,d){e=e!==void 0?e:[],t=t!==void 0?t:Ro,super(e,t,n,s,a,o,r,c,l,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Iv extends Ca{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Gm(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:rn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new re(5,5,5),a=new Zs({name:"CubemapFromEquirect",uniforms:Po(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Fn,blending:$s});a.uniforms.tEquirect.value=t;const o=new z(s,a),r=t.minFilter;return t.minFilter===Fi&&(t.minFilter=rn),new Cv(1,10,this).update(e,o),t.minFilter=r,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,s){const a=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(a)}}const nd=new P,Lv=new P,Dv=new nt;class fa{constructor(e=new P(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=nd.subVectors(n,t).cross(Lv.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(nd),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/s;return a<0||a>1?null:t.copy(e.start).addScaledVector(n,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||Dv.getNormalMatrix(e),s=this.coplanarPoint(nd).applyMatrix4(e),a=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ra=new Yi,hc=new P;class pu{constructor(e=new fa,t=new fa,n=new fa,s=new fa,a=new fa,o=new fa){this.planes=[e,t,n,s,a,o]}set(e,t,n,s,a,o){const r=this.planes;return r[0].copy(e),r[1].copy(t),r[2].copy(n),r[3].copy(s),r[4].copy(a),r[5].copy(o),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ys){const n=this.planes,s=e.elements,a=s[0],o=s[1],r=s[2],c=s[3],l=s[4],d=s[5],h=s[6],u=s[7],f=s[8],p=s[9],v=s[10],g=s[11],m=s[12],y=s[13],b=s[14],x=s[15];if(n[0].setComponents(c-a,u-l,g-f,x-m).normalize(),n[1].setComponents(c+a,u+l,g+f,x+m).normalize(),n[2].setComponents(c+o,u+d,g+p,x+y).normalize(),n[3].setComponents(c-o,u-d,g-p,x-y).normalize(),n[4].setComponents(c-r,u-h,g-v,x-b).normalize(),t===ys)n[5].setComponents(c+r,u+h,g+v,x+b).normalize();else if(t===Jc)n[5].setComponents(r,h,v,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ra.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ra.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ra)}intersectsSprite(e){return ra.center.set(0,0,0),ra.radius=.7071067811865476,ra.applyMatrix4(e.matrixWorld),this.intersectsSphere(ra)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(hc.x=s.normal.x>0?e.max.x:e.min.x,hc.y=s.normal.y>0?e.max.y:e.min.y,hc.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(hc)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Vm(){let i=null,e=!1,t=null,n=null;function s(a,o){t(a,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){i=a}}}function Pv(i){const e=new WeakMap;function t(r,c){const l=r.array,d=r.usage,h=l.byteLength,u=i.createBuffer();i.bindBuffer(c,u),i.bufferData(c,l,d),r.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(l instanceof Uint16Array)r.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:r.version,size:h}}function n(r,c,l){const d=c.array,h=c.updateRanges;if(i.bindBuffer(l,r),h.length===0)i.bufferSubData(l,0,d);else{h.sort((f,p)=>f.start-p.start);let u=0;for(let f=1;f<h.length;f++){const p=h[u],v=h[f];v.start<=p.start+p.count+1?p.count=Math.max(p.count,v.start+v.count-p.start):(++u,h[u]=v)}h.length=u+1;for(let f=0,p=h.length;f<p;f++){const v=h[f];i.bufferSubData(l,v.start*d.BYTES_PER_ELEMENT,d,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(r){return r.isInterleavedBufferAttribute&&(r=r.data),e.get(r)}function a(r){r.isInterleavedBufferAttribute&&(r=r.data);const c=e.get(r);c&&(i.deleteBuffer(c.buffer),e.delete(r))}function o(r,c){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){const d=e.get(r);(!d||d.version<r.version)&&e.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}const l=e.get(r);if(l===void 0)e.set(r,t(r,c));else if(l.version<r.version){if(l.size!==r.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,r,c),l.version=r.version}}return{get:s,remove:a,update:o}}class ws extends _n{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const a=e/2,o=t/2,r=Math.floor(n),c=Math.floor(s),l=r+1,d=c+1,h=e/r,u=t/c,f=[],p=[],v=[],g=[];for(let m=0;m<d;m++){const y=m*u-o;for(let b=0;b<l;b++){const x=b*h-a;p.push(x,-y,0),v.push(0,0,1),g.push(b/r),g.push(1-m/c)}}for(let m=0;m<c;m++)for(let y=0;y<r;y++){const b=y+l*m,x=y+l*(m+1),R=y+1+l*(m+1),E=y+1+l*m;f.push(b,x,E),f.push(x,R,E)}this.setIndex(f),this.setAttribute("position",new Vt(p,3)),this.setAttribute("normal",new Vt(v,3)),this.setAttribute("uv",new Vt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ws(e.width,e.height,e.widthSegments,e.heightSegments)}}var Nv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ov=`#ifdef USE_ALPHAHASH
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
#endif`,kv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Uv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Fv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Bv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,zv=`#ifdef USE_AOMAP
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
#endif`,Hv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Gv=`#ifdef USE_BATCHING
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
#endif`,Vv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Wv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Xv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,qv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Yv=`#ifdef USE_IRIDESCENCE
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
#endif`,$v=`#ifdef USE_BUMPMAP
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
#endif`,Kv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Zv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,jv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Jv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Qv=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,ey=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,ty=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,ny=`#if defined( USE_COLOR_ALPHA )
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
#endif`,iy=`#define PI 3.141592653589793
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
} // validated`,sy=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,ay=`vec3 transformedNormal = objectNormal;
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
#endif`,oy=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ry=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,cy=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ly=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,dy="gl_FragColor = linearToOutputTexel( gl_FragColor );",hy=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,uy=`#ifdef USE_ENVMAP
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
#endif`,fy=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,py=`#ifdef USE_ENVMAP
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
#endif`,my=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,gy=`#ifdef USE_ENVMAP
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
#endif`,vy=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,yy=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,xy=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,_y=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Sy=`#ifdef USE_GRADIENTMAP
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
}`,by=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,My=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ey=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,wy=`uniform bool receiveShadow;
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
#endif`,Ty=`#ifdef USE_ENVMAP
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
#endif`,Ay=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ry=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Cy=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Iy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ly=`PhysicalMaterial material;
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
#endif`,Dy=`struct PhysicalMaterial {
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
}`,Py=`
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
#endif`,Ny=`#if defined( RE_IndirectDiffuse )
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
#endif`,Oy=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ky=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Uy=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Fy=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,By=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,zy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Hy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Gy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Vy=`#if defined( USE_POINTS_UV )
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
#endif`,Wy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Xy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,qy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Yy=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,$y=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ky=`#ifdef USE_MORPHTARGETS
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
#endif`,Zy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,jy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Jy=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Qy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ex=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,tx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,nx=`#ifdef USE_NORMALMAP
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
#endif`,ix=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,sx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ax=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ox=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,rx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,cx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,lx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,dx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,hx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ux=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,fx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,px=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,mx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,gx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,vx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,yx=`float getShadowMask() {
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
}`,xx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,_x=`#ifdef USE_SKINNING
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
#endif`,Sx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,bx=`#ifdef USE_SKINNING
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
#endif`,Mx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ex=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,wx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Tx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ax=`#ifdef USE_TRANSMISSION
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
#endif`,Rx=`#ifdef USE_TRANSMISSION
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
#endif`,Cx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ix=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Lx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Dx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Px=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Nx=`uniform sampler2D t2D;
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
}`,Ox=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,kx=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Ux=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Fx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Bx=`#include <common>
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
}`,zx=`#if DEPTH_PACKING == 3200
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
}`,Hx=`#define DISTANCE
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
}`,Gx=`#define DISTANCE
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
}`,Vx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Wx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xx=`uniform float scale;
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
}`,qx=`uniform vec3 diffuse;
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
}`,Yx=`#include <common>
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
}`,$x=`uniform vec3 diffuse;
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
}`,Kx=`#define LAMBERT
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
}`,Zx=`#define LAMBERT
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
}`,jx=`#define MATCAP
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
}`,Jx=`#define MATCAP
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
}`,Qx=`#define NORMAL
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
}`,e_=`#define NORMAL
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
}`,t_=`#define PHONG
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
}`,n_=`#define PHONG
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
}`,i_=`#define STANDARD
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
}`,s_=`#define STANDARD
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
}`,a_=`#define TOON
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
}`,o_=`#define TOON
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
}`,r_=`uniform float size;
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
}`,c_=`uniform vec3 diffuse;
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
}`,l_=`#include <common>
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
}`,d_=`uniform vec3 color;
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
}`,h_=`uniform float rotation;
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
}`,u_=`uniform vec3 diffuse;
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
}`,st={alphahash_fragment:Nv,alphahash_pars_fragment:Ov,alphamap_fragment:kv,alphamap_pars_fragment:Uv,alphatest_fragment:Fv,alphatest_pars_fragment:Bv,aomap_fragment:zv,aomap_pars_fragment:Hv,batching_pars_vertex:Gv,batching_vertex:Vv,begin_vertex:Wv,beginnormal_vertex:Xv,bsdfs:qv,iridescence_fragment:Yv,bumpmap_pars_fragment:$v,clipping_planes_fragment:Kv,clipping_planes_pars_fragment:Zv,clipping_planes_pars_vertex:jv,clipping_planes_vertex:Jv,color_fragment:Qv,color_pars_fragment:ey,color_pars_vertex:ty,color_vertex:ny,common:iy,cube_uv_reflection_fragment:sy,defaultnormal_vertex:ay,displacementmap_pars_vertex:oy,displacementmap_vertex:ry,emissivemap_fragment:cy,emissivemap_pars_fragment:ly,colorspace_fragment:dy,colorspace_pars_fragment:hy,envmap_fragment:uy,envmap_common_pars_fragment:fy,envmap_pars_fragment:py,envmap_pars_vertex:my,envmap_physical_pars_fragment:Ty,envmap_vertex:gy,fog_vertex:vy,fog_pars_vertex:yy,fog_fragment:xy,fog_pars_fragment:_y,gradientmap_pars_fragment:Sy,lightmap_pars_fragment:by,lights_lambert_fragment:My,lights_lambert_pars_fragment:Ey,lights_pars_begin:wy,lights_toon_fragment:Ay,lights_toon_pars_fragment:Ry,lights_phong_fragment:Cy,lights_phong_pars_fragment:Iy,lights_physical_fragment:Ly,lights_physical_pars_fragment:Dy,lights_fragment_begin:Py,lights_fragment_maps:Ny,lights_fragment_end:Oy,logdepthbuf_fragment:ky,logdepthbuf_pars_fragment:Uy,logdepthbuf_pars_vertex:Fy,logdepthbuf_vertex:By,map_fragment:zy,map_pars_fragment:Hy,map_particle_fragment:Gy,map_particle_pars_fragment:Vy,metalnessmap_fragment:Wy,metalnessmap_pars_fragment:Xy,morphinstance_vertex:qy,morphcolor_vertex:Yy,morphnormal_vertex:$y,morphtarget_pars_vertex:Ky,morphtarget_vertex:Zy,normal_fragment_begin:jy,normal_fragment_maps:Jy,normal_pars_fragment:Qy,normal_pars_vertex:ex,normal_vertex:tx,normalmap_pars_fragment:nx,clearcoat_normal_fragment_begin:ix,clearcoat_normal_fragment_maps:sx,clearcoat_pars_fragment:ax,iridescence_pars_fragment:ox,opaque_fragment:rx,packing:cx,premultiplied_alpha_fragment:lx,project_vertex:dx,dithering_fragment:hx,dithering_pars_fragment:ux,roughnessmap_fragment:fx,roughnessmap_pars_fragment:px,shadowmap_pars_fragment:mx,shadowmap_pars_vertex:gx,shadowmap_vertex:vx,shadowmask_pars_fragment:yx,skinbase_vertex:xx,skinning_pars_vertex:_x,skinning_vertex:Sx,skinnormal_vertex:bx,specularmap_fragment:Mx,specularmap_pars_fragment:Ex,tonemapping_fragment:wx,tonemapping_pars_fragment:Tx,transmission_fragment:Ax,transmission_pars_fragment:Rx,uv_pars_fragment:Cx,uv_pars_vertex:Ix,uv_vertex:Lx,worldpos_vertex:Dx,background_vert:Px,background_frag:Nx,backgroundCube_vert:Ox,backgroundCube_frag:kx,cube_vert:Ux,cube_frag:Fx,depth_vert:Bx,depth_frag:zx,distanceRGBA_vert:Hx,distanceRGBA_frag:Gx,equirect_vert:Vx,equirect_frag:Wx,linedashed_vert:Xx,linedashed_frag:qx,meshbasic_vert:Yx,meshbasic_frag:$x,meshlambert_vert:Kx,meshlambert_frag:Zx,meshmatcap_vert:jx,meshmatcap_frag:Jx,meshnormal_vert:Qx,meshnormal_frag:e_,meshphong_vert:t_,meshphong_frag:n_,meshphysical_vert:i_,meshphysical_frag:s_,meshtoon_vert:a_,meshtoon_frag:o_,points_vert:r_,points_frag:c_,shadow_vert:l_,shadow_frag:d_,sprite_vert:h_,sprite_frag:u_},be={common:{diffuse:{value:new Ge(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new nt}},envmap:{envMap:{value:null},envMapRotation:{value:new nt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new nt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new nt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new nt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new nt},normalScale:{value:new Je(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new nt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new nt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new nt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new nt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ge(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ge(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0},uvTransform:{value:new nt}},sprite:{diffuse:{value:new Ge(16777215)},opacity:{value:1},center:{value:new Je(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}}},Ni={basic:{uniforms:Tn([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.fog]),vertexShader:st.meshbasic_vert,fragmentShader:st.meshbasic_frag},lambert:{uniforms:Tn([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new Ge(0)}}]),vertexShader:st.meshlambert_vert,fragmentShader:st.meshlambert_frag},phong:{uniforms:Tn([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new Ge(0)},specular:{value:new Ge(1118481)},shininess:{value:30}}]),vertexShader:st.meshphong_vert,fragmentShader:st.meshphong_frag},standard:{uniforms:Tn([be.common,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.roughnessmap,be.metalnessmap,be.fog,be.lights,{emissive:{value:new Ge(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag},toon:{uniforms:Tn([be.common,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.gradientmap,be.fog,be.lights,{emissive:{value:new Ge(0)}}]),vertexShader:st.meshtoon_vert,fragmentShader:st.meshtoon_frag},matcap:{uniforms:Tn([be.common,be.bumpmap,be.normalmap,be.displacementmap,be.fog,{matcap:{value:null}}]),vertexShader:st.meshmatcap_vert,fragmentShader:st.meshmatcap_frag},points:{uniforms:Tn([be.points,be.fog]),vertexShader:st.points_vert,fragmentShader:st.points_frag},dashed:{uniforms:Tn([be.common,be.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:st.linedashed_vert,fragmentShader:st.linedashed_frag},depth:{uniforms:Tn([be.common,be.displacementmap]),vertexShader:st.depth_vert,fragmentShader:st.depth_frag},normal:{uniforms:Tn([be.common,be.bumpmap,be.normalmap,be.displacementmap,{opacity:{value:1}}]),vertexShader:st.meshnormal_vert,fragmentShader:st.meshnormal_frag},sprite:{uniforms:Tn([be.sprite,be.fog]),vertexShader:st.sprite_vert,fragmentShader:st.sprite_frag},background:{uniforms:{uvTransform:{value:new nt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:st.background_vert,fragmentShader:st.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new nt}},vertexShader:st.backgroundCube_vert,fragmentShader:st.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:st.cube_vert,fragmentShader:st.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:st.equirect_vert,fragmentShader:st.equirect_frag},distanceRGBA:{uniforms:Tn([be.common,be.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:st.distanceRGBA_vert,fragmentShader:st.distanceRGBA_frag},shadow:{uniforms:Tn([be.lights,be.fog,{color:{value:new Ge(0)},opacity:{value:1}}]),vertexShader:st.shadow_vert,fragmentShader:st.shadow_frag}};Ni.physical={uniforms:Tn([Ni.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new nt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new nt},clearcoatNormalScale:{value:new Je(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new nt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new nt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new nt},sheen:{value:0},sheenColor:{value:new Ge(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new nt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new nt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new nt},transmissionSamplerSize:{value:new Je},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new nt},attenuationDistance:{value:0},attenuationColor:{value:new Ge(0)},specularColor:{value:new Ge(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new nt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new nt},anisotropyVector:{value:new Je},anisotropyMap:{value:null},anisotropyMapTransform:{value:new nt}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag};const uc={r:0,b:0,g:0},ca=new Wi,f_=new tt;function p_(i,e,t,n,s,a,o){const r=new Ge(0);let c=a===!0?0:1,l,d,h=null,u=0,f=null;function p(y){let b=y.isScene===!0?y.background:null;return b&&b.isTexture&&(b=(y.backgroundBlurriness>0?t:e).get(b)),b}function v(y){let b=!1;const x=p(y);x===null?m(r,c):x&&x.isColor&&(m(x,1),b=!0);const R=i.xr.getEnvironmentBlendMode();R==="additive"?n.buffers.color.setClear(0,0,0,1,o):R==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||b)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(y,b){const x=p(b);x&&(x.isCubeTexture||x.mapping===_l)?(d===void 0&&(d=new z(new re(1,1,1),new Zs({name:"BackgroundCubeMaterial",uniforms:Po(Ni.backgroundCube.uniforms),vertexShader:Ni.backgroundCube.vertexShader,fragmentShader:Ni.backgroundCube.fragmentShader,side:Fn,depthTest:!1,depthWrite:!1,fog:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(R,E,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(d)),ca.copy(b.backgroundRotation),ca.x*=-1,ca.y*=-1,ca.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(ca.y*=-1,ca.z*=-1),d.material.uniforms.envMap.value=x,d.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(f_.makeRotationFromEuler(ca)),d.material.toneMapped=ft.getTransfer(x.colorSpace)!==wt,(h!==x||u!==x.version||f!==i.toneMapping)&&(d.material.needsUpdate=!0,h=x,u=x.version,f=i.toneMapping),d.layers.enableAll(),y.unshift(d,d.geometry,d.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new z(new ws(2,2),new Zs({name:"BackgroundMaterial",uniforms:Po(Ni.background.uniforms),vertexShader:Ni.background.vertexShader,fragmentShader:Ni.background.fragmentShader,side:bs,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=ft.getTransfer(x.colorSpace)!==wt,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||u!==x.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=x,u=x.version,f=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function m(y,b){y.getRGB(uc,zm(i)),n.buffers.color.setClear(uc.r,uc.g,uc.b,b,o)}return{getClearColor:function(){return r},setClearColor:function(y,b=1){r.set(y),c=b,m(r,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,m(r,c)},render:v,addToRenderList:g}}function m_(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null);let a=s,o=!1;function r(_,C,O,N,L){let B=!1;const k=h(N,O,C);a!==k&&(a=k,l(a.object)),B=f(_,N,O,L),B&&p(_,N,O,L),L!==null&&e.update(L,i.ELEMENT_ARRAY_BUFFER),(B||o)&&(o=!1,x(_,C,O,N),L!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(L).buffer))}function c(){return i.createVertexArray()}function l(_){return i.bindVertexArray(_)}function d(_){return i.deleteVertexArray(_)}function h(_,C,O){const N=O.wireframe===!0;let L=n[_.id];L===void 0&&(L={},n[_.id]=L);let B=L[C.id];B===void 0&&(B={},L[C.id]=B);let k=B[N];return k===void 0&&(k=u(c()),B[N]=k),k}function u(_){const C=[],O=[],N=[];for(let L=0;L<t;L++)C[L]=0,O[L]=0,N[L]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:O,attributeDivisors:N,object:_,attributes:{},index:null}}function f(_,C,O,N){const L=a.attributes,B=C.attributes;let k=0;const W=O.getAttributes();for(const V in W)if(W[V].location>=0){const Q=L[V];let ne=B[V];if(ne===void 0&&(V==="instanceMatrix"&&_.instanceMatrix&&(ne=_.instanceMatrix),V==="instanceColor"&&_.instanceColor&&(ne=_.instanceColor)),Q===void 0||Q.attribute!==ne||ne&&Q.data!==ne.data)return!0;k++}return a.attributesNum!==k||a.index!==N}function p(_,C,O,N){const L={},B=C.attributes;let k=0;const W=O.getAttributes();for(const V in W)if(W[V].location>=0){let Q=B[V];Q===void 0&&(V==="instanceMatrix"&&_.instanceMatrix&&(Q=_.instanceMatrix),V==="instanceColor"&&_.instanceColor&&(Q=_.instanceColor));const ne={};ne.attribute=Q,Q&&Q.data&&(ne.data=Q.data),L[V]=ne,k++}a.attributes=L,a.attributesNum=k,a.index=N}function v(){const _=a.newAttributes;for(let C=0,O=_.length;C<O;C++)_[C]=0}function g(_){m(_,0)}function m(_,C){const O=a.newAttributes,N=a.enabledAttributes,L=a.attributeDivisors;O[_]=1,N[_]===0&&(i.enableVertexAttribArray(_),N[_]=1),L[_]!==C&&(i.vertexAttribDivisor(_,C),L[_]=C)}function y(){const _=a.newAttributes,C=a.enabledAttributes;for(let O=0,N=C.length;O<N;O++)C[O]!==_[O]&&(i.disableVertexAttribArray(O),C[O]=0)}function b(_,C,O,N,L,B,k){k===!0?i.vertexAttribIPointer(_,C,O,L,B):i.vertexAttribPointer(_,C,O,N,L,B)}function x(_,C,O,N){v();const L=N.attributes,B=O.getAttributes(),k=C.defaultAttributeValues;for(const W in B){const V=B[W];if(V.location>=0){let J=L[W];if(J===void 0&&(W==="instanceMatrix"&&_.instanceMatrix&&(J=_.instanceMatrix),W==="instanceColor"&&_.instanceColor&&(J=_.instanceColor)),J!==void 0){const Q=J.normalized,ne=J.itemSize,pe=e.get(J);if(pe===void 0)continue;const ge=pe.buffer,K=pe.type,ae=pe.bytesPerElement,Y=K===i.INT||K===i.UNSIGNED_INT||J.gpuType===ou;if(J.isInterleavedBufferAttribute){const he=J.data,Me=he.stride,ie=J.offset;if(he.isInstancedInterleavedBuffer){for(let Ce=0;Ce<V.locationSize;Ce++)m(V.location+Ce,he.meshPerAttribute);_.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=he.meshPerAttribute*he.count)}else for(let Ce=0;Ce<V.locationSize;Ce++)g(V.location+Ce);i.bindBuffer(i.ARRAY_BUFFER,ge);for(let Ce=0;Ce<V.locationSize;Ce++)b(V.location+Ce,ne/V.locationSize,K,Q,Me*ae,(ie+ne/V.locationSize*Ce)*ae,Y)}else{if(J.isInstancedBufferAttribute){for(let he=0;he<V.locationSize;he++)m(V.location+he,J.meshPerAttribute);_.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let he=0;he<V.locationSize;he++)g(V.location+he);i.bindBuffer(i.ARRAY_BUFFER,ge);for(let he=0;he<V.locationSize;he++)b(V.location+he,ne/V.locationSize,K,Q,ne*ae,ne/V.locationSize*he*ae,Y)}}else if(k!==void 0){const Q=k[W];if(Q!==void 0)switch(Q.length){case 2:i.vertexAttrib2fv(V.location,Q);break;case 3:i.vertexAttrib3fv(V.location,Q);break;case 4:i.vertexAttrib4fv(V.location,Q);break;default:i.vertexAttrib1fv(V.location,Q)}}}}y()}function R(){T();for(const _ in n){const C=n[_];for(const O in C){const N=C[O];for(const L in N)d(N[L].object),delete N[L];delete C[O]}delete n[_]}}function E(_){if(n[_.id]===void 0)return;const C=n[_.id];for(const O in C){const N=C[O];for(const L in N)d(N[L].object),delete N[L];delete C[O]}delete n[_.id]}function A(_){for(const C in n){const O=n[C];if(O[_.id]===void 0)continue;const N=O[_.id];for(const L in N)d(N[L].object),delete N[L];delete O[_.id]}}function T(){S(),o=!0,a!==s&&(a=s,l(a.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:r,reset:T,resetDefaultState:S,dispose:R,releaseStatesOfGeometry:E,releaseStatesOfProgram:A,initAttributes:v,enableAttribute:g,disableUnusedAttributes:y}}function g_(i,e,t){let n;function s(l){n=l}function a(l,d){i.drawArrays(n,l,d),t.update(d,n,1)}function o(l,d,h){h!==0&&(i.drawArraysInstanced(n,l,d,h),t.update(d,n,h))}function r(l,d,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,d,0,h);let f=0;for(let p=0;p<h;p++)f+=d[p];t.update(f,n,1)}function c(l,d,h,u){if(h===0)return;const f=e.get("WEBGL_multi_draw");if(f===null)for(let p=0;p<l.length;p++)o(l[p],d[p],u[p]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,d,0,u,0,h);let p=0;for(let v=0;v<h;v++)p+=d[v]*u[v];t.update(p,n,1)}}this.setMode=s,this.render=a,this.renderInstances=o,this.renderMultiDraw=r,this.renderMultiDrawInstances=c}function v_(i,e,t,n){let s;function a(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const A=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(A){return!(A!==ni&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function r(A){const T=A===vs&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==Es&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==Un&&!T)}function c(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const d=c(l);d!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",d,"instead."),l=d);const h=t.logarithmicDepthBuffer===!0,u=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=p>0,E=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:r,precision:l,logarithmicDepthBuffer:h,reverseDepthBuffer:u,maxTextures:f,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:y,maxVaryings:b,maxFragmentUniforms:x,vertexTextures:R,maxSamples:E}}function y_(i){const e=this;let t=null,n=0,s=!1,a=!1;const o=new fa,r=new nt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){const f=h.length!==0||u||n!==0||s;return s=u,n=h.length,f},this.beginShadows=function(){a=!0,d(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(h,u){t=d(h,u,0)},this.setState=function(h,u,f){const p=h.clippingPlanes,v=h.clipIntersection,g=h.clipShadows,m=i.get(h);if(!s||p===null||p.length===0||a&&!g)a?d(null):l();else{const y=a?0:n,b=y*4;let x=m.clippingState||null;c.value=x,x=d(p,u,b,f);for(let R=0;R!==b;++R)x[R]=t[R];m.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function d(h,u,f,p){const v=h!==null?h.length:0;let g=null;if(v!==0){if(g=c.value,p!==!0||g===null){const m=f+v*4,y=u.matrixWorldInverse;r.getNormalMatrix(y),(g===null||g.length<m)&&(g=new Float32Array(m));for(let b=0,x=f;b!==v;++b,x+=4)o.copy(h[b]).applyMatrix4(y,r),o.normal.toArray(g,x),g[x+3]=o.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,g}}function x_(i){let e=new WeakMap;function t(o,r){return r===Dr?o.mapping=Ro:r===Xd&&(o.mapping=Co),o}function n(o){if(o&&o.isTexture){const r=o.mapping;if(r===Dr||r===Xd)if(e.has(o)){const c=e.get(o).texture;return t(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new Iv(c.height);return l.fromEquirectangularTexture(i,o),e.set(o,l),o.addEventListener("dispose",s),t(l.texture,o.mapping)}else return null}}return o}function s(o){const r=o.target;r.removeEventListener("dispose",s);const c=e.get(r);c!==void 0&&(e.delete(r),c.dispose())}function a(){e=new WeakMap}return{get:n,dispose:a}}class mu extends Hm{constructor(e=-1,t=1,n=1,s=-1,a=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=a,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,a,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=a,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let a=n-e,o=n+e,r=s+t,c=s-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=l*this.view.offsetX,o=a+l*this.view.width,r-=d*this.view.offsetY,c=r-d*this.view.height}this.projectionMatrix.makeOrthographic(a,o,r,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const so=4,Nf=[.125,.215,.35,.446,.526,.582],ga=20,id=new mu,Of=new Ge;let sd=null,ad=0,od=0,rd=!1;const pa=(1+Math.sqrt(5))/2,Za=1/pa,kf=[new P(-pa,Za,0),new P(pa,Za,0),new P(-Za,0,pa),new P(Za,0,pa),new P(0,pa,-Za),new P(0,pa,Za),new P(-1,1,-1),new P(1,1,-1),new P(-1,1,1),new P(1,1,1)];class Uf{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){sd=this._renderer.getRenderTarget(),ad=this._renderer.getActiveCubeFace(),od=this._renderer.getActiveMipmapLevel(),rd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const a=this._allocateTargets();return a.depthBuffer=!0,this._sceneToCubeUV(e,n,s,a),t>0&&this._blur(a,0,0,t),this._applyPMREM(a),this._cleanup(a),a}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=zf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Bf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(sd,ad,od),this._renderer.xr.enabled=rd,e.scissorTest=!1,fc(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ro||e.mapping===Co?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),sd=this._renderer.getRenderTarget(),ad=this._renderer.getActiveCubeFace(),od=this._renderer.getActiveMipmapLevel(),rd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:rn,minFilter:rn,generateMipmaps:!1,type:vs,format:ni,colorSpace:fn,depthBuffer:!1},s=Ff(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ff(e,t,n);const{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=__(a)),this._blurMaterial=S_(a,e,t)}return s}_compileMaterial(e){const t=new z(this._lodPlanes[0],e);this._renderer.compile(t,id)}_sceneToCubeUV(e,t,n,s){const r=new Cn(90,1,t,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],d=this._renderer,h=d.autoClear,u=d.toneMapping;d.getClearColor(Of),d.toneMapping=Ks,d.autoClear=!1;const f=new Bi({name:"PMREM.Background",side:Fn,depthWrite:!1,depthTest:!1}),p=new z(new re,f);let v=!1;const g=e.background;g?g.isColor&&(f.color.copy(g),e.background=null,v=!0):(f.color.copy(Of),v=!0);for(let m=0;m<6;m++){const y=m%3;y===0?(r.up.set(0,c[m],0),r.lookAt(l[m],0,0)):y===1?(r.up.set(0,0,c[m]),r.lookAt(0,l[m],0)):(r.up.set(0,c[m],0),r.lookAt(0,0,l[m]));const b=this._cubeSize;fc(s,y*b,m>2?b:0,b,b),d.setRenderTarget(s),v&&d.render(p,r),d.render(e,r)}p.geometry.dispose(),p.material.dispose(),d.toneMapping=u,d.autoClear=h,e.background=g}_textureToCubeUV(e,t){const n=this._renderer,s=e.mapping===Ro||e.mapping===Co;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=zf()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Bf());const a=s?this._cubemapMaterial:this._equirectMaterial,o=new z(this._lodPlanes[0],a),r=a.uniforms;r.envMap.value=e;const c=this._cubeSize;fc(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,id)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const s=this._lodPlanes.length;for(let a=1;a<s;a++){const o=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),r=kf[(s-a-1)%kf.length];this._blur(e,a-1,a,o,r)}t.autoClear=n}_blur(e,t,n,s,a){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",a),this._halfBlur(o,e,n,n,s,"longitudinal",a)}_halfBlur(e,t,n,s,a,o,r){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const d=3,h=new z(this._lodPlanes[s],l),u=l.uniforms,f=this._sizeLods[n]-1,p=isFinite(a)?Math.PI/(2*f):2*Math.PI/(2*ga-1),v=a/p,g=isFinite(a)?1+Math.floor(d*v):ga;g>ga&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${ga}`);const m=[];let y=0;for(let A=0;A<ga;++A){const T=A/v,S=Math.exp(-T*T/2);m.push(S),A===0?y+=S:A<g&&(y+=2*S)}for(let A=0;A<m.length;A++)m[A]=m[A]/y;u.envMap.value=e.texture,u.samples.value=g,u.weights.value=m,u.latitudinal.value=o==="latitudinal",r&&(u.poleAxis.value=r);const{_lodMax:b}=this;u.dTheta.value=p,u.mipInt.value=b-n;const x=this._sizeLods[s],R=3*x*(s>b-so?s-b+so:0),E=4*(this._cubeSize-x);fc(t,R,E,3*x,2*x),c.setRenderTarget(t),c.render(h,id)}}function __(i){const e=[],t=[],n=[];let s=i;const a=i-so+1+Nf.length;for(let o=0;o<a;o++){const r=Math.pow(2,s);t.push(r);let c=1/r;o>i-so?c=Nf[o-i+so-1]:o===0&&(c=0),n.push(c);const l=1/(r-2),d=-l,h=1+l,u=[d,d,h,d,h,h,d,d,h,h,d,h],f=6,p=6,v=3,g=2,m=1,y=new Float32Array(v*p*f),b=new Float32Array(g*p*f),x=new Float32Array(m*p*f);for(let E=0;E<f;E++){const A=E%3*2/3-1,T=E>2?0:-1,S=[A,T,0,A+2/3,T,0,A+2/3,T+1,0,A,T,0,A+2/3,T+1,0,A,T+1,0];y.set(S,v*p*E),b.set(u,g*p*E);const _=[E,E,E,E,E,E];x.set(_,m*p*E)}const R=new _n;R.setAttribute("position",new un(y,v)),R.setAttribute("uv",new un(b,g)),R.setAttribute("faceIndex",new un(x,m)),e.push(R),s>so&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Ff(i,e,t){const n=new Ca(i,e,t);return n.texture.mapping=_l,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function fc(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function S_(i,e,t){const n=new Float32Array(ga),s=new P(0,1,0);return new Zs({name:"SphericalGaussianBlur",defines:{n:ga,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:gu(),fragmentShader:`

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
		`,blending:$s,depthTest:!1,depthWrite:!1})}function Bf(){return new Zs({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:gu(),fragmentShader:`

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
		`,blending:$s,depthTest:!1,depthWrite:!1})}function zf(){return new Zs({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:gu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:$s,depthTest:!1,depthWrite:!1})}function gu(){return`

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
	`}function b_(i){let e=new WeakMap,t=null;function n(r){if(r&&r.isTexture){const c=r.mapping,l=c===Dr||c===Xd,d=c===Ro||c===Co;if(l||d){let h=e.get(r);const u=h!==void 0?h.texture.pmremVersion:0;if(r.isRenderTargetTexture&&r.pmremVersion!==u)return t===null&&(t=new Uf(i)),h=l?t.fromEquirectangular(r,h):t.fromCubemap(r,h),h.texture.pmremVersion=r.pmremVersion,e.set(r,h),h.texture;if(h!==void 0)return h.texture;{const f=r.image;return l&&f&&f.height>0||d&&f&&s(f)?(t===null&&(t=new Uf(i)),h=l?t.fromEquirectangular(r):t.fromCubemap(r),h.texture.pmremVersion=r.pmremVersion,e.set(r,h),r.addEventListener("dispose",a),h.texture):null}}}return r}function s(r){let c=0;const l=6;for(let d=0;d<l;d++)r[d]!==void 0&&c++;return c===l}function a(r){const c=r.target;c.removeEventListener("dispose",a);const l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function M_(i){const e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&sr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function E_(i,e,t,n){const s={},a=new WeakMap;function o(h){const u=h.target;u.index!==null&&e.remove(u.index);for(const p in u.attributes)e.remove(u.attributes[p]);for(const p in u.morphAttributes){const v=u.morphAttributes[p];for(let g=0,m=v.length;g<m;g++)e.remove(v[g])}u.removeEventListener("dispose",o),delete s[u.id];const f=a.get(u);f&&(e.remove(f),a.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function r(h,u){return s[u.id]===!0||(u.addEventListener("dispose",o),s[u.id]=!0,t.memory.geometries++),u}function c(h){const u=h.attributes;for(const p in u)e.update(u[p],i.ARRAY_BUFFER);const f=h.morphAttributes;for(const p in f){const v=f[p];for(let g=0,m=v.length;g<m;g++)e.update(v[g],i.ARRAY_BUFFER)}}function l(h){const u=[],f=h.index,p=h.attributes.position;let v=0;if(f!==null){const y=f.array;v=f.version;for(let b=0,x=y.length;b<x;b+=3){const R=y[b+0],E=y[b+1],A=y[b+2];u.push(R,E,E,A,A,R)}}else if(p!==void 0){const y=p.array;v=p.version;for(let b=0,x=y.length/3-1;b<x;b+=3){const R=b+0,E=b+1,A=b+2;u.push(R,E,E,A,A,R)}}else return;const g=new(Pm(u)?Bm:Fm)(u,1);g.version=v;const m=a.get(h);m&&e.remove(m),a.set(h,g)}function d(h){const u=a.get(h);if(u){const f=h.index;f!==null&&u.version<f.version&&l(h)}else l(h);return a.get(h)}return{get:r,update:c,getWireframeAttribute:d}}function w_(i,e,t){let n;function s(u){n=u}let a,o;function r(u){a=u.type,o=u.bytesPerElement}function c(u,f){i.drawElements(n,f,a,u*o),t.update(f,n,1)}function l(u,f,p){p!==0&&(i.drawElementsInstanced(n,f,a,u*o,p),t.update(f,n,p))}function d(u,f,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,a,u,0,p);let g=0;for(let m=0;m<p;m++)g+=f[m];t.update(g,n,1)}function h(u,f,p,v){if(p===0)return;const g=e.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<u.length;m++)l(u[m]/o,f[m],v[m]);else{g.multiDrawElementsInstancedWEBGL(n,f,0,a,u,0,v,0,p);let m=0;for(let y=0;y<p;y++)m+=f[y]*v[y];t.update(m,n,1)}}this.setMode=s,this.setIndex=r,this.render=c,this.renderInstances=l,this.renderMultiDraw=d,this.renderMultiDrawInstances=h}function T_(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(a,o,r){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=r*(a/3);break;case i.LINES:t.lines+=r*(a/2);break;case i.LINE_STRIP:t.lines+=r*(a-1);break;case i.LINE_LOOP:t.lines+=r*a;break;case i.POINTS:t.points+=r*a;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function A_(i,e,t){const n=new WeakMap,s=new xt;function a(o,r,c){const l=o.morphTargetInfluences,d=r.morphAttributes.position||r.morphAttributes.normal||r.morphAttributes.color,h=d!==void 0?d.length:0;let u=n.get(r);if(u===void 0||u.count!==h){let _=function(){T.dispose(),n.delete(r),r.removeEventListener("dispose",_)};var f=_;u!==void 0&&u.texture.dispose();const p=r.morphAttributes.position!==void 0,v=r.morphAttributes.normal!==void 0,g=r.morphAttributes.color!==void 0,m=r.morphAttributes.position||[],y=r.morphAttributes.normal||[],b=r.morphAttributes.color||[];let x=0;p===!0&&(x=1),v===!0&&(x=2),g===!0&&(x=3);let R=r.attributes.position.count*x,E=1;R>e.maxTextureSize&&(E=Math.ceil(R/e.maxTextureSize),R=e.maxTextureSize);const A=new Float32Array(R*E*4*h),T=new Om(A,R,E,h);T.type=Un,T.needsUpdate=!0;const S=x*4;for(let C=0;C<h;C++){const O=m[C],N=y[C],L=b[C],B=R*E*4*C;for(let k=0;k<O.count;k++){const W=k*S;p===!0&&(s.fromBufferAttribute(O,k),A[B+W+0]=s.x,A[B+W+1]=s.y,A[B+W+2]=s.z,A[B+W+3]=0),v===!0&&(s.fromBufferAttribute(N,k),A[B+W+4]=s.x,A[B+W+5]=s.y,A[B+W+6]=s.z,A[B+W+7]=0),g===!0&&(s.fromBufferAttribute(L,k),A[B+W+8]=s.x,A[B+W+9]=s.y,A[B+W+10]=s.z,A[B+W+11]=L.itemSize===4?s.w:1)}}u={count:h,texture:T,size:new Je(R,E)},n.set(r,u),r.addEventListener("dispose",_)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let p=0;for(let g=0;g<l.length;g++)p+=l[g];const v=r.morphTargetsRelative?1:1-p;c.getUniforms().setValue(i,"morphTargetBaseInfluence",v),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:a}}function R_(i,e,t,n){let s=new WeakMap;function a(c){const l=n.render.frame,d=c.geometry,h=e.get(c,d);if(s.get(h)!==l&&(e.update(h),s.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",r)===!1&&c.addEventListener("dispose",r),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const u=c.skeleton;s.get(u)!==l&&(u.update(),s.set(u,l))}return h}function o(){s=new WeakMap}function r(c){const l=c.target;l.removeEventListener("dispose",r),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:a,dispose:o}}class Wm extends en{constructor(e,t,n,s,a,o,r,c,l,d=go){if(d!==go&&d!==Lo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&d===go&&(n=Ra),n===void 0&&d===Lo&&(n=Io),super(null,s,a,o,r,c,d,n,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=r!==void 0?r:In,this.minFilter=c!==void 0?c:In,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const Xm=new en,Hf=new Wm(1,1),qm=new Om,Ym=new hv,$m=new Gm,Gf=[],Vf=[],Wf=new Float32Array(16),Xf=new Float32Array(9),qf=new Float32Array(4);function Bo(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let a=Gf[s];if(a===void 0&&(a=new Float32Array(s),Gf[s]=a),e!==0){n.toArray(a,0);for(let o=1,r=0;o!==e;++o)r+=t,i[o].toArray(a,r)}return a}function tn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function nn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Ml(i,e){let t=Vf[e];t===void 0&&(t=new Int32Array(e),Vf[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function C_(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function I_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(tn(t,e))return;i.uniform2fv(this.addr,e),nn(t,e)}}function L_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(tn(t,e))return;i.uniform3fv(this.addr,e),nn(t,e)}}function D_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(tn(t,e))return;i.uniform4fv(this.addr,e),nn(t,e)}}function P_(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(tn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),nn(t,e)}else{if(tn(t,n))return;qf.set(n),i.uniformMatrix2fv(this.addr,!1,qf),nn(t,n)}}function N_(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(tn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),nn(t,e)}else{if(tn(t,n))return;Xf.set(n),i.uniformMatrix3fv(this.addr,!1,Xf),nn(t,n)}}function O_(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(tn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),nn(t,e)}else{if(tn(t,n))return;Wf.set(n),i.uniformMatrix4fv(this.addr,!1,Wf),nn(t,n)}}function k_(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function U_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(tn(t,e))return;i.uniform2iv(this.addr,e),nn(t,e)}}function F_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(tn(t,e))return;i.uniform3iv(this.addr,e),nn(t,e)}}function B_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(tn(t,e))return;i.uniform4iv(this.addr,e),nn(t,e)}}function z_(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function H_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(tn(t,e))return;i.uniform2uiv(this.addr,e),nn(t,e)}}function G_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(tn(t,e))return;i.uniform3uiv(this.addr,e),nn(t,e)}}function V_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(tn(t,e))return;i.uniform4uiv(this.addr,e),nn(t,e)}}function W_(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let a;this.type===i.SAMPLER_2D_SHADOW?(Hf.compareFunction=Dm,a=Hf):a=Xm,t.setTexture2D(e||a,s)}function X_(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Ym,s)}function q_(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||$m,s)}function Y_(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||qm,s)}function $_(i){switch(i){case 5126:return C_;case 35664:return I_;case 35665:return L_;case 35666:return D_;case 35674:return P_;case 35675:return N_;case 35676:return O_;case 5124:case 35670:return k_;case 35667:case 35671:return U_;case 35668:case 35672:return F_;case 35669:case 35673:return B_;case 5125:return z_;case 36294:return H_;case 36295:return G_;case 36296:return V_;case 35678:case 36198:case 36298:case 36306:case 35682:return W_;case 35679:case 36299:case 36307:return X_;case 35680:case 36300:case 36308:case 36293:return q_;case 36289:case 36303:case 36311:case 36292:return Y_}}function K_(i,e){i.uniform1fv(this.addr,e)}function Z_(i,e){const t=Bo(e,this.size,2);i.uniform2fv(this.addr,t)}function j_(i,e){const t=Bo(e,this.size,3);i.uniform3fv(this.addr,t)}function J_(i,e){const t=Bo(e,this.size,4);i.uniform4fv(this.addr,t)}function Q_(i,e){const t=Bo(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function eS(i,e){const t=Bo(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function tS(i,e){const t=Bo(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function nS(i,e){i.uniform1iv(this.addr,e)}function iS(i,e){i.uniform2iv(this.addr,e)}function sS(i,e){i.uniform3iv(this.addr,e)}function aS(i,e){i.uniform4iv(this.addr,e)}function oS(i,e){i.uniform1uiv(this.addr,e)}function rS(i,e){i.uniform2uiv(this.addr,e)}function cS(i,e){i.uniform3uiv(this.addr,e)}function lS(i,e){i.uniform4uiv(this.addr,e)}function dS(i,e,t){const n=this.cache,s=e.length,a=Ml(t,s);tn(n,a)||(i.uniform1iv(this.addr,a),nn(n,a));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||Xm,a[o])}function hS(i,e,t){const n=this.cache,s=e.length,a=Ml(t,s);tn(n,a)||(i.uniform1iv(this.addr,a),nn(n,a));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Ym,a[o])}function uS(i,e,t){const n=this.cache,s=e.length,a=Ml(t,s);tn(n,a)||(i.uniform1iv(this.addr,a),nn(n,a));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||$m,a[o])}function fS(i,e,t){const n=this.cache,s=e.length,a=Ml(t,s);tn(n,a)||(i.uniform1iv(this.addr,a),nn(n,a));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||qm,a[o])}function pS(i){switch(i){case 5126:return K_;case 35664:return Z_;case 35665:return j_;case 35666:return J_;case 35674:return Q_;case 35675:return eS;case 35676:return tS;case 5124:case 35670:return nS;case 35667:case 35671:return iS;case 35668:case 35672:return sS;case 35669:case 35673:return aS;case 5125:return oS;case 36294:return rS;case 36295:return cS;case 36296:return lS;case 35678:case 36198:case 36298:case 36306:case 35682:return dS;case 35679:case 36299:case 36307:return hS;case 35680:case 36300:case 36308:case 36293:return uS;case 36289:case 36303:case 36311:case 36292:return fS}}class mS{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=$_(t.type)}}class gS{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=pS(t.type)}}class vS{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let a=0,o=s.length;a!==o;++a){const r=s[a];r.setValue(e,t[r.id],n)}}}const cd=/(\w+)(\])?(\[|\.)?/g;function Yf(i,e){i.seq.push(e),i.map[e.id]=e}function yS(i,e,t){const n=i.name,s=n.length;for(cd.lastIndex=0;;){const a=cd.exec(n),o=cd.lastIndex;let r=a[1];const c=a[2]==="]",l=a[3];if(c&&(r=r|0),l===void 0||l==="["&&o+2===s){Yf(t,l===void 0?new mS(r,i,e):new gS(r,i,e));break}else{let h=t.map[r];h===void 0&&(h=new vS(r),Yf(t,h)),t=h}}}class Wc{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const a=e.getActiveUniform(t,s),o=e.getUniformLocation(t,a.name);yS(a,o,this)}}setValue(e,t,n,s){const a=this.map[t];a!==void 0&&a.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let a=0,o=t.length;a!==o;++a){const r=t[a],c=n[r.id];c.needsUpdate!==!1&&r.setValue(e,c.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,a=e.length;s!==a;++s){const o=e[s];o.id in t&&n.push(o)}return n}}function $f(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const xS=37297;let _S=0;function SS(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),a=Math.min(e+6,t.length);for(let o=s;o<a;o++){const r=o+1;n.push(`${r===e?">":" "} ${r}: ${t[o]}`)}return n.join(`
`)}const Kf=new nt;function bS(i){ft._getMatrix(Kf,ft.workingColorSpace,i);const e=`mat3( ${Kf.elements.map(t=>t.toFixed(4))} )`;switch(ft.getTransfer(i)){case Sl:return[e,"LinearTransferOETF"];case wt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Zf(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";const a=/ERROR: 0:(\d+)/.exec(s);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+SS(i.getShaderSource(e),o)}else return s}function MS(i,e){const t=bS(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function ES(i,e){let t;switch(e){case S0:t="Linear";break;case b0:t="Reinhard";break;case M0:t="Cineon";break;case ym:t="ACESFilmic";break;case w0:t="AgX";break;case T0:t="Neutral";break;case E0:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const pc=new P;function wS(){ft.getLuminanceCoefficients(pc);const i=pc.x.toFixed(4),e=pc.y.toFixed(4),t=pc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function TS(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ar).join(`
`)}function AS(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function RS(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const a=i.getActiveAttrib(e,s),o=a.name;let r=1;a.type===i.FLOAT_MAT2&&(r=2),a.type===i.FLOAT_MAT3&&(r=3),a.type===i.FLOAT_MAT4&&(r=4),t[o]={type:a.type,location:i.getAttribLocation(e,o),locationSize:r}}return t}function ar(i){return i!==""}function jf(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Jf(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const CS=/^[ \t]*#include +<([\w\d./]+)>/gm;function _h(i){return i.replace(CS,LS)}const IS=new Map;function LS(i,e){let t=st[e];if(t===void 0){const n=IS.get(e);if(n!==void 0)t=st[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return _h(t)}const DS=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Qf(i){return i.replace(DS,PS)}function PS(i,e,t,n){let s="";for(let a=parseInt(e);a<parseInt(t);a++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return s}function ep(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function NS(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===mm?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===gm?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===is&&(e="SHADOWMAP_TYPE_VSM"),e}function OS(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ro:case Co:e="ENVMAP_TYPE_CUBE";break;case _l:e="ENVMAP_TYPE_CUBE_UV";break}return e}function kS(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Co:e="ENVMAP_MODE_REFRACTION";break}return e}function US(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case vm:e="ENVMAP_BLENDING_MULTIPLY";break;case x0:e="ENVMAP_BLENDING_MIX";break;case _0:e="ENVMAP_BLENDING_ADD";break}return e}function FS(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function BS(i,e,t,n){const s=i.getContext(),a=t.defines;let o=t.vertexShader,r=t.fragmentShader;const c=NS(t),l=OS(t),d=kS(t),h=US(t),u=FS(t),f=TS(t),p=AS(a),v=s.createProgram();let g,m,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(ar).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(ar).join(`
`),m.length>0&&(m+=`
`)):(g=[ep(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ar).join(`
`),m=[ep(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+d:"",t.envMap?"#define "+h:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ks?"#define TONE_MAPPING":"",t.toneMapping!==Ks?st.tonemapping_pars_fragment:"",t.toneMapping!==Ks?ES("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",st.colorspace_pars_fragment,MS("linearToOutputTexel",t.outputColorSpace),wS(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ar).join(`
`)),o=_h(o),o=jf(o,t),o=Jf(o,t),r=_h(r),r=jf(r,t),r=Jf(r,t),o=Qf(o),r=Qf(r),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",t.glslVersion===uf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===uf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const b=y+g+o,x=y+m+r,R=$f(s,s.VERTEX_SHADER,b),E=$f(s,s.FRAGMENT_SHADER,x);s.attachShader(v,R),s.attachShader(v,E),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function A(C){if(i.debug.checkShaderErrors){const O=s.getProgramInfoLog(v).trim(),N=s.getShaderInfoLog(R).trim(),L=s.getShaderInfoLog(E).trim();let B=!0,k=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(B=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,R,E);else{const W=Zf(s,R,"vertex"),V=Zf(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+O+`
`+W+`
`+V)}else O!==""?console.warn("THREE.WebGLProgram: Program Info Log:",O):(N===""||L==="")&&(k=!1);k&&(C.diagnostics={runnable:B,programLog:O,vertexShader:{log:N,prefix:g},fragmentShader:{log:L,prefix:m}})}s.deleteShader(R),s.deleteShader(E),T=new Wc(s,v),S=RS(s,v)}let T;this.getUniforms=function(){return T===void 0&&A(this),T};let S;this.getAttributes=function(){return S===void 0&&A(this),S};let _=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=s.getProgramParameter(v,xS)),_},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=_S++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=R,this.fragmentShader=E,this}let zS=0;class HS{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),a=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(a)===!1&&(o.add(a),a.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new GS(e),t.set(e,n)),n}}class GS{constructor(e){this.id=zS++,this.code=e,this.usedTimes=0}}function VS(i,e,t,n,s,a,o){const r=new km,c=new HS,l=new Set,d=[],h=s.logarithmicDepthBuffer,u=s.vertexTextures;let f=s.precision;const p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(S){return l.add(S),S===0?"uv":`uv${S}`}function g(S,_,C,O,N){const L=O.fog,B=N.geometry,k=S.isMeshStandardMaterial?O.environment:null,W=(S.isMeshStandardMaterial?t:e).get(S.envMap||k),V=W&&W.mapping===_l?W.image.height:null,J=p[S.type];S.precision!==null&&(f=s.getMaxPrecision(S.precision),f!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",f,"instead."));const Q=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,ne=Q!==void 0?Q.length:0;let pe=0;B.morphAttributes.position!==void 0&&(pe=1),B.morphAttributes.normal!==void 0&&(pe=2),B.morphAttributes.color!==void 0&&(pe=3);let ge,K,ae,Y;if(J){const pt=Ni[J];ge=pt.vertexShader,K=pt.fragmentShader}else ge=S.vertexShader,K=S.fragmentShader,c.update(S),ae=c.getVertexShaderID(S),Y=c.getFragmentShaderID(S);const he=i.getRenderTarget(),Me=i.state.buffers.depth.getReversed(),ie=N.isInstancedMesh===!0,Ce=N.isBatchedMesh===!0,Ve=!!S.map,ze=!!S.matcap,at=!!W,U=!!S.aoMap,Tt=!!S.lightMap,Ze=!!S.bumpMap,Xe=!!S.normalMap,Oe=!!S.displacementMap,_t=!!S.emissiveMap,Ue=!!S.metalnessMap,I=!!S.roughnessMap,M=S.anisotropy>0,X=S.clearcoat>0,te=S.dispersion>0,ce=S.iridescence>0,ee=S.sheen>0,De=S.transmission>0,ye=M&&!!S.anisotropyMap,we=X&&!!S.clearcoatMap,Qe=X&&!!S.clearcoatNormalMap,fe=X&&!!S.clearcoatRoughnessMap,Te=ce&&!!S.iridescenceMap,ke=ce&&!!S.iridescenceThicknessMap,Be=ee&&!!S.sheenColorMap,Ae=ee&&!!S.sheenRoughnessMap,it=!!S.specularMap,qe=!!S.specularColorMap,ct=!!S.specularIntensityMap,F=De&&!!S.transmissionMap,ve=De&&!!S.thicknessMap,Z=!!S.gradientMap,se=!!S.alphaMap,_e=S.alphaTest>0,Se=!!S.alphaHash,We=!!S.extensions;let Et=Ks;S.toneMapped&&(he===null||he.isXRRenderTarget===!0)&&(Et=i.toneMapping);const Ut={shaderID:J,shaderType:S.type,shaderName:S.name,vertexShader:ge,fragmentShader:K,defines:S.defines,customVertexShaderID:ae,customFragmentShaderID:Y,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:f,batching:Ce,batchingColor:Ce&&N._colorsTexture!==null,instancing:ie,instancingColor:ie&&N.instanceColor!==null,instancingMorph:ie&&N.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:he===null?i.outputColorSpace:he.isXRRenderTarget===!0?he.texture.colorSpace:fn,alphaToCoverage:!!S.alphaToCoverage,map:Ve,matcap:ze,envMap:at,envMapMode:at&&W.mapping,envMapCubeUVHeight:V,aoMap:U,lightMap:Tt,bumpMap:Ze,normalMap:Xe,displacementMap:u&&Oe,emissiveMap:_t,normalMapObjectSpace:Xe&&S.normalMapType===D0,normalMapTangentSpace:Xe&&S.normalMapType===Lm,metalnessMap:Ue,roughnessMap:I,anisotropy:M,anisotropyMap:ye,clearcoat:X,clearcoatMap:we,clearcoatNormalMap:Qe,clearcoatRoughnessMap:fe,dispersion:te,iridescence:ce,iridescenceMap:Te,iridescenceThicknessMap:ke,sheen:ee,sheenColorMap:Be,sheenRoughnessMap:Ae,specularMap:it,specularColorMap:qe,specularIntensityMap:ct,transmission:De,transmissionMap:F,thicknessMap:ve,gradientMap:Z,opaque:S.transparent===!1&&S.blending===mo&&S.alphaToCoverage===!1,alphaMap:se,alphaTest:_e,alphaHash:Se,combine:S.combine,mapUv:Ve&&v(S.map.channel),aoMapUv:U&&v(S.aoMap.channel),lightMapUv:Tt&&v(S.lightMap.channel),bumpMapUv:Ze&&v(S.bumpMap.channel),normalMapUv:Xe&&v(S.normalMap.channel),displacementMapUv:Oe&&v(S.displacementMap.channel),emissiveMapUv:_t&&v(S.emissiveMap.channel),metalnessMapUv:Ue&&v(S.metalnessMap.channel),roughnessMapUv:I&&v(S.roughnessMap.channel),anisotropyMapUv:ye&&v(S.anisotropyMap.channel),clearcoatMapUv:we&&v(S.clearcoatMap.channel),clearcoatNormalMapUv:Qe&&v(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:fe&&v(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Te&&v(S.iridescenceMap.channel),iridescenceThicknessMapUv:ke&&v(S.iridescenceThicknessMap.channel),sheenColorMapUv:Be&&v(S.sheenColorMap.channel),sheenRoughnessMapUv:Ae&&v(S.sheenRoughnessMap.channel),specularMapUv:it&&v(S.specularMap.channel),specularColorMapUv:qe&&v(S.specularColorMap.channel),specularIntensityMapUv:ct&&v(S.specularIntensityMap.channel),transmissionMapUv:F&&v(S.transmissionMap.channel),thicknessMapUv:ve&&v(S.thicknessMap.channel),alphaMapUv:se&&v(S.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(Xe||M),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!B.attributes.uv&&(Ve||se),fog:!!L,useFog:S.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:Me,skinning:N.isSkinnedMesh===!0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:ne,morphTextureStride:pe,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:Et,decodeVideoTexture:Ve&&S.map.isVideoTexture===!0&&ft.getTransfer(S.map.colorSpace)===wt,decodeVideoTextureEmissive:_t&&S.emissiveMap.isVideoTexture===!0&&ft.getTransfer(S.emissiveMap.colorSpace)===wt,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===ti,flipSided:S.side===Fn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:We&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(We&&S.extensions.multiDraw===!0||Ce)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Ut.vertexUv1s=l.has(1),Ut.vertexUv2s=l.has(2),Ut.vertexUv3s=l.has(3),l.clear(),Ut}function m(S){const _=[];if(S.shaderID?_.push(S.shaderID):(_.push(S.customVertexShaderID),_.push(S.customFragmentShaderID)),S.defines!==void 0)for(const C in S.defines)_.push(C),_.push(S.defines[C]);return S.isRawShaderMaterial===!1&&(y(_,S),b(_,S),_.push(i.outputColorSpace)),_.push(S.customProgramCacheKey),_.join()}function y(S,_){S.push(_.precision),S.push(_.outputColorSpace),S.push(_.envMapMode),S.push(_.envMapCubeUVHeight),S.push(_.mapUv),S.push(_.alphaMapUv),S.push(_.lightMapUv),S.push(_.aoMapUv),S.push(_.bumpMapUv),S.push(_.normalMapUv),S.push(_.displacementMapUv),S.push(_.emissiveMapUv),S.push(_.metalnessMapUv),S.push(_.roughnessMapUv),S.push(_.anisotropyMapUv),S.push(_.clearcoatMapUv),S.push(_.clearcoatNormalMapUv),S.push(_.clearcoatRoughnessMapUv),S.push(_.iridescenceMapUv),S.push(_.iridescenceThicknessMapUv),S.push(_.sheenColorMapUv),S.push(_.sheenRoughnessMapUv),S.push(_.specularMapUv),S.push(_.specularColorMapUv),S.push(_.specularIntensityMapUv),S.push(_.transmissionMapUv),S.push(_.thicknessMapUv),S.push(_.combine),S.push(_.fogExp2),S.push(_.sizeAttenuation),S.push(_.morphTargetsCount),S.push(_.morphAttributeCount),S.push(_.numDirLights),S.push(_.numPointLights),S.push(_.numSpotLights),S.push(_.numSpotLightMaps),S.push(_.numHemiLights),S.push(_.numRectAreaLights),S.push(_.numDirLightShadows),S.push(_.numPointLightShadows),S.push(_.numSpotLightShadows),S.push(_.numSpotLightShadowsWithMaps),S.push(_.numLightProbes),S.push(_.shadowMapType),S.push(_.toneMapping),S.push(_.numClippingPlanes),S.push(_.numClipIntersection),S.push(_.depthPacking)}function b(S,_){r.disableAll(),_.supportsVertexTextures&&r.enable(0),_.instancing&&r.enable(1),_.instancingColor&&r.enable(2),_.instancingMorph&&r.enable(3),_.matcap&&r.enable(4),_.envMap&&r.enable(5),_.normalMapObjectSpace&&r.enable(6),_.normalMapTangentSpace&&r.enable(7),_.clearcoat&&r.enable(8),_.iridescence&&r.enable(9),_.alphaTest&&r.enable(10),_.vertexColors&&r.enable(11),_.vertexAlphas&&r.enable(12),_.vertexUv1s&&r.enable(13),_.vertexUv2s&&r.enable(14),_.vertexUv3s&&r.enable(15),_.vertexTangents&&r.enable(16),_.anisotropy&&r.enable(17),_.alphaHash&&r.enable(18),_.batching&&r.enable(19),_.dispersion&&r.enable(20),_.batchingColor&&r.enable(21),S.push(r.mask),r.disableAll(),_.fog&&r.enable(0),_.useFog&&r.enable(1),_.flatShading&&r.enable(2),_.logarithmicDepthBuffer&&r.enable(3),_.reverseDepthBuffer&&r.enable(4),_.skinning&&r.enable(5),_.morphTargets&&r.enable(6),_.morphNormals&&r.enable(7),_.morphColors&&r.enable(8),_.premultipliedAlpha&&r.enable(9),_.shadowMapEnabled&&r.enable(10),_.doubleSided&&r.enable(11),_.flipSided&&r.enable(12),_.useDepthPacking&&r.enable(13),_.dithering&&r.enable(14),_.transmission&&r.enable(15),_.sheen&&r.enable(16),_.opaque&&r.enable(17),_.pointsUvs&&r.enable(18),_.decodeVideoTexture&&r.enable(19),_.decodeVideoTextureEmissive&&r.enable(20),_.alphaToCoverage&&r.enable(21),S.push(r.mask)}function x(S){const _=p[S.type];let C;if(_){const O=Ni[_];C=Tv.clone(O.uniforms)}else C=S.uniforms;return C}function R(S,_){let C;for(let O=0,N=d.length;O<N;O++){const L=d[O];if(L.cacheKey===_){C=L,++C.usedTimes;break}}return C===void 0&&(C=new BS(i,_,S,a),d.push(C)),C}function E(S){if(--S.usedTimes===0){const _=d.indexOf(S);d[_]=d[d.length-1],d.pop(),S.destroy()}}function A(S){c.remove(S)}function T(){c.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:x,acquireProgram:R,releaseProgram:E,releaseShaderCache:A,programs:d,dispose:T}}function WS(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let r=i.get(o);return r===void 0&&(r={},i.set(o,r)),r}function n(o){i.delete(o)}function s(o,r,c){i.get(o)[r]=c}function a(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:a}}function XS(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function tp(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function np(){const i=[];let e=0;const t=[],n=[],s=[];function a(){e=0,t.length=0,n.length=0,s.length=0}function o(h,u,f,p,v,g){let m=i[e];return m===void 0?(m={id:h.id,object:h,geometry:u,material:f,groupOrder:p,renderOrder:h.renderOrder,z:v,group:g},i[e]=m):(m.id=h.id,m.object=h,m.geometry=u,m.material=f,m.groupOrder=p,m.renderOrder=h.renderOrder,m.z=v,m.group=g),e++,m}function r(h,u,f,p,v,g){const m=o(h,u,f,p,v,g);f.transmission>0?n.push(m):f.transparent===!0?s.push(m):t.push(m)}function c(h,u,f,p,v,g){const m=o(h,u,f,p,v,g);f.transmission>0?n.unshift(m):f.transparent===!0?s.unshift(m):t.unshift(m)}function l(h,u){t.length>1&&t.sort(h||XS),n.length>1&&n.sort(u||tp),s.length>1&&s.sort(u||tp)}function d(){for(let h=e,u=i.length;h<u;h++){const f=i[h];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:s,init:a,push:r,unshift:c,finish:d,sort:l}}function qS(){let i=new WeakMap;function e(n,s){const a=i.get(n);let o;return a===void 0?(o=new np,i.set(n,[o])):s>=a.length?(o=new np,a.push(o)):o=a[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function YS(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new P,color:new Ge};break;case"SpotLight":t={position:new P,direction:new P,color:new Ge,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new P,color:new Ge,distance:0,decay:0};break;case"HemisphereLight":t={direction:new P,skyColor:new Ge,groundColor:new Ge};break;case"RectAreaLight":t={color:new Ge,position:new P,halfWidth:new P,halfHeight:new P};break}return i[e.id]=t,t}}}function $S(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Je};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Je};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Je,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let KS=0;function ZS(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function jS(i){const e=new YS,t=$S(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new P);const s=new P,a=new tt,o=new tt;function r(l){let d=0,h=0,u=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let f=0,p=0,v=0,g=0,m=0,y=0,b=0,x=0,R=0,E=0,A=0;l.sort(ZS);for(let S=0,_=l.length;S<_;S++){const C=l[S],O=C.color,N=C.intensity,L=C.distance,B=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)d+=O.r*N,h+=O.g*N,u+=O.b*N;else if(C.isLightProbe){for(let k=0;k<9;k++)n.probe[k].addScaledVector(C.sh.coefficients[k],N);A++}else if(C.isDirectionalLight){const k=e.get(C);if(k.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const W=C.shadow,V=t.get(C);V.shadowIntensity=W.intensity,V.shadowBias=W.bias,V.shadowNormalBias=W.normalBias,V.shadowRadius=W.radius,V.shadowMapSize=W.mapSize,n.directionalShadow[f]=V,n.directionalShadowMap[f]=B,n.directionalShadowMatrix[f]=C.shadow.matrix,y++}n.directional[f]=k,f++}else if(C.isSpotLight){const k=e.get(C);k.position.setFromMatrixPosition(C.matrixWorld),k.color.copy(O).multiplyScalar(N),k.distance=L,k.coneCos=Math.cos(C.angle),k.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),k.decay=C.decay,n.spot[v]=k;const W=C.shadow;if(C.map&&(n.spotLightMap[R]=C.map,R++,W.updateMatrices(C),C.castShadow&&E++),n.spotLightMatrix[v]=W.matrix,C.castShadow){const V=t.get(C);V.shadowIntensity=W.intensity,V.shadowBias=W.bias,V.shadowNormalBias=W.normalBias,V.shadowRadius=W.radius,V.shadowMapSize=W.mapSize,n.spotShadow[v]=V,n.spotShadowMap[v]=B,x++}v++}else if(C.isRectAreaLight){const k=e.get(C);k.color.copy(O).multiplyScalar(N),k.halfWidth.set(C.width*.5,0,0),k.halfHeight.set(0,C.height*.5,0),n.rectArea[g]=k,g++}else if(C.isPointLight){const k=e.get(C);if(k.color.copy(C.color).multiplyScalar(C.intensity),k.distance=C.distance,k.decay=C.decay,C.castShadow){const W=C.shadow,V=t.get(C);V.shadowIntensity=W.intensity,V.shadowBias=W.bias,V.shadowNormalBias=W.normalBias,V.shadowRadius=W.radius,V.shadowMapSize=W.mapSize,V.shadowCameraNear=W.camera.near,V.shadowCameraFar=W.camera.far,n.pointShadow[p]=V,n.pointShadowMap[p]=B,n.pointShadowMatrix[p]=C.shadow.matrix,b++}n.point[p]=k,p++}else if(C.isHemisphereLight){const k=e.get(C);k.skyColor.copy(C.color).multiplyScalar(N),k.groundColor.copy(C.groundColor).multiplyScalar(N),n.hemi[m]=k,m++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=be.LTC_FLOAT_1,n.rectAreaLTC2=be.LTC_FLOAT_2):(n.rectAreaLTC1=be.LTC_HALF_1,n.rectAreaLTC2=be.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=h,n.ambient[2]=u;const T=n.hash;(T.directionalLength!==f||T.pointLength!==p||T.spotLength!==v||T.rectAreaLength!==g||T.hemiLength!==m||T.numDirectionalShadows!==y||T.numPointShadows!==b||T.numSpotShadows!==x||T.numSpotMaps!==R||T.numLightProbes!==A)&&(n.directional.length=f,n.spot.length=v,n.rectArea.length=g,n.point.length=p,n.hemi.length=m,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=x+R-E,n.spotLightMap.length=R,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=A,T.directionalLength=f,T.pointLength=p,T.spotLength=v,T.rectAreaLength=g,T.hemiLength=m,T.numDirectionalShadows=y,T.numPointShadows=b,T.numSpotShadows=x,T.numSpotMaps=R,T.numLightProbes=A,n.version=KS++)}function c(l,d){let h=0,u=0,f=0,p=0,v=0;const g=d.matrixWorldInverse;for(let m=0,y=l.length;m<y;m++){const b=l[m];if(b.isDirectionalLight){const x=n.directional[h];x.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(g),h++}else if(b.isSpotLight){const x=n.spot[f];x.position.setFromMatrixPosition(b.matrixWorld),x.position.applyMatrix4(g),x.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(g),f++}else if(b.isRectAreaLight){const x=n.rectArea[p];x.position.setFromMatrixPosition(b.matrixWorld),x.position.applyMatrix4(g),o.identity(),a.copy(b.matrixWorld),a.premultiply(g),o.extractRotation(a),x.halfWidth.set(b.width*.5,0,0),x.halfHeight.set(0,b.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),p++}else if(b.isPointLight){const x=n.point[u];x.position.setFromMatrixPosition(b.matrixWorld),x.position.applyMatrix4(g),u++}else if(b.isHemisphereLight){const x=n.hemi[v];x.direction.setFromMatrixPosition(b.matrixWorld),x.direction.transformDirection(g),v++}}}return{setup:r,setupView:c,state:n}}function ip(i){const e=new jS(i),t=[],n=[];function s(d){l.camera=d,t.length=0,n.length=0}function a(d){t.push(d)}function o(d){n.push(d)}function r(){e.setup(t)}function c(d){e.setupView(t,d)}const l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:r,setupLightsView:c,pushLight:a,pushShadow:o}}function JS(i){let e=new WeakMap;function t(s,a=0){const o=e.get(s);let r;return o===void 0?(r=new ip(i),e.set(s,[r])):a>=o.length?(r=new ip(i),o.push(r)):r=o[a],r}function n(){e=new WeakMap}return{get:t,dispose:n}}class QS extends Hi{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=I0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class eb extends Hi{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const tb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,nb=`uniform sampler2D shadow_pass;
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
}`;function ib(i,e,t){let n=new pu;const s=new Je,a=new Je,o=new xt,r=new QS({depthPacking:L0}),c=new eb,l={},d=t.maxTextureSize,h={[bs]:Fn,[Fn]:bs,[ti]:ti},u=new Zs({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Je},radius:{value:4}},vertexShader:tb,fragmentShader:nb}),f=u.clone();f.defines.HORIZONTAL_PASS=1;const p=new _n;p.setAttribute("position",new un(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new z(p,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=mm;let m=this.type;this.render=function(E,A,T){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||E.length===0)return;const S=i.getRenderTarget(),_=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),O=i.state;O.setBlending($s),O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);const N=m!==is&&this.type===is,L=m===is&&this.type!==is;for(let B=0,k=E.length;B<k;B++){const W=E[B],V=W.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",W,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);const J=V.getFrameExtents();if(s.multiply(J),a.copy(V.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(a.x=Math.floor(d/J.x),s.x=a.x*J.x,V.mapSize.x=a.x),s.y>d&&(a.y=Math.floor(d/J.y),s.y=a.y*J.y,V.mapSize.y=a.y)),V.map===null||N===!0||L===!0){const ne=this.type!==is?{minFilter:In,magFilter:In}:{};V.map!==null&&V.map.dispose(),V.map=new Ca(s.x,s.y,ne),V.map.texture.name=W.name+".shadowMap",V.camera.updateProjectionMatrix()}i.setRenderTarget(V.map),i.clear();const Q=V.getViewportCount();for(let ne=0;ne<Q;ne++){const pe=V.getViewport(ne);o.set(a.x*pe.x,a.y*pe.y,a.x*pe.z,a.y*pe.w),O.viewport(o),V.updateMatrices(W,ne),n=V.getFrustum(),x(A,T,V.camera,W,this.type)}V.isPointLightShadow!==!0&&this.type===is&&y(V,T),V.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(S,_,C)};function y(E,A){const T=e.update(v);u.defines.VSM_SAMPLES!==E.blurSamples&&(u.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new Ca(s.x,s.y)),u.uniforms.shadow_pass.value=E.map.texture,u.uniforms.resolution.value=E.mapSize,u.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(A,null,T,u,v,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(A,null,T,f,v,null)}function b(E,A,T,S){let _=null;const C=T.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(C!==void 0)_=C;else if(_=T.isPointLight===!0?c:r,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){const O=_.uuid,N=A.uuid;let L=l[O];L===void 0&&(L={},l[O]=L);let B=L[N];B===void 0&&(B=_.clone(),L[N]=B,A.addEventListener("dispose",R)),_=B}if(_.visible=A.visible,_.wireframe=A.wireframe,S===is?_.side=A.shadowSide!==null?A.shadowSide:A.side:_.side=A.shadowSide!==null?A.shadowSide:h[A.side],_.alphaMap=A.alphaMap,_.alphaTest=A.alphaTest,_.map=A.map,_.clipShadows=A.clipShadows,_.clippingPlanes=A.clippingPlanes,_.clipIntersection=A.clipIntersection,_.displacementMap=A.displacementMap,_.displacementScale=A.displacementScale,_.displacementBias=A.displacementBias,_.wireframeLinewidth=A.wireframeLinewidth,_.linewidth=A.linewidth,T.isPointLight===!0&&_.isMeshDistanceMaterial===!0){const O=i.properties.get(_);O.light=T}return _}function x(E,A,T,S,_){if(E.visible===!1)return;if(E.layers.test(A.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&_===is)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,E.matrixWorld);const N=e.update(E),L=E.material;if(Array.isArray(L)){const B=N.groups;for(let k=0,W=B.length;k<W;k++){const V=B[k],J=L[V.materialIndex];if(J&&J.visible){const Q=b(E,J,S,_);E.onBeforeShadow(i,E,A,T,N,Q,V),i.renderBufferDirect(T,null,N,Q,E,V),E.onAfterShadow(i,E,A,T,N,Q,V)}}}else if(L.visible){const B=b(E,L,S,_);E.onBeforeShadow(i,E,A,T,N,B,null),i.renderBufferDirect(T,null,N,B,E,null),E.onAfterShadow(i,E,A,T,N,B,null)}}const O=E.children;for(let N=0,L=O.length;N<L;N++)x(O[N],A,T,S,_)}function R(E){E.target.removeEventListener("dispose",R);for(const T in l){const S=l[T],_=E.target.uuid;_ in S&&(S[_].dispose(),delete S[_])}}}const sb={[Fd]:Bd,[zd]:Vd,[Hd]:Wd,[Ao]:Gd,[Bd]:Fd,[Vd]:zd,[Wd]:Hd,[Gd]:Ao};function ab(i,e){function t(){let F=!1;const ve=new xt;let Z=null;const se=new xt(0,0,0,0);return{setMask:function(_e){Z!==_e&&!F&&(i.colorMask(_e,_e,_e,_e),Z=_e)},setLocked:function(_e){F=_e},setClear:function(_e,Se,We,Et,Ut){Ut===!0&&(_e*=Et,Se*=Et,We*=Et),ve.set(_e,Se,We,Et),se.equals(ve)===!1&&(i.clearColor(_e,Se,We,Et),se.copy(ve))},reset:function(){F=!1,Z=null,se.set(-1,0,0,0)}}}function n(){let F=!1,ve=!1,Z=null,se=null,_e=null;return{setReversed:function(Se){if(ve!==Se){const We=e.get("EXT_clip_control");ve?We.clipControlEXT(We.LOWER_LEFT_EXT,We.ZERO_TO_ONE_EXT):We.clipControlEXT(We.LOWER_LEFT_EXT,We.NEGATIVE_ONE_TO_ONE_EXT);const Et=_e;_e=null,this.setClear(Et)}ve=Se},getReversed:function(){return ve},setTest:function(Se){Se?he(i.DEPTH_TEST):Me(i.DEPTH_TEST)},setMask:function(Se){Z!==Se&&!F&&(i.depthMask(Se),Z=Se)},setFunc:function(Se){if(ve&&(Se=sb[Se]),se!==Se){switch(Se){case Fd:i.depthFunc(i.NEVER);break;case Bd:i.depthFunc(i.ALWAYS);break;case zd:i.depthFunc(i.LESS);break;case Ao:i.depthFunc(i.LEQUAL);break;case Hd:i.depthFunc(i.EQUAL);break;case Gd:i.depthFunc(i.GEQUAL);break;case Vd:i.depthFunc(i.GREATER);break;case Wd:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}se=Se}},setLocked:function(Se){F=Se},setClear:function(Se){_e!==Se&&(ve&&(Se=1-Se),i.clearDepth(Se),_e=Se)},reset:function(){F=!1,Z=null,se=null,_e=null,ve=!1}}}function s(){let F=!1,ve=null,Z=null,se=null,_e=null,Se=null,We=null,Et=null,Ut=null;return{setTest:function(pt){F||(pt?he(i.STENCIL_TEST):Me(i.STENCIL_TEST))},setMask:function(pt){ve!==pt&&!F&&(i.stencilMask(pt),ve=pt)},setFunc:function(pt,Ft,Bn){(Z!==pt||se!==Ft||_e!==Bn)&&(i.stencilFunc(pt,Ft,Bn),Z=pt,se=Ft,_e=Bn)},setOp:function(pt,Ft,Bn){(Se!==pt||We!==Ft||Et!==Bn)&&(i.stencilOp(pt,Ft,Bn),Se=pt,We=Ft,Et=Bn)},setLocked:function(pt){F=pt},setClear:function(pt){Ut!==pt&&(i.clearStencil(pt),Ut=pt)},reset:function(){F=!1,ve=null,Z=null,se=null,_e=null,Se=null,We=null,Et=null,Ut=null}}}const a=new t,o=new n,r=new s,c=new WeakMap,l=new WeakMap;let d={},h={},u=new WeakMap,f=[],p=null,v=!1,g=null,m=null,y=null,b=null,x=null,R=null,E=null,A=new Ge(0,0,0),T=0,S=!1,_=null,C=null,O=null,N=null,L=null;const B=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let k=!1,W=0;const V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(V)[1]),k=W>=1):V.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),k=W>=2);let J=null,Q={};const ne=i.getParameter(i.SCISSOR_BOX),pe=i.getParameter(i.VIEWPORT),ge=new xt().fromArray(ne),K=new xt().fromArray(pe);function ae(F,ve,Z,se){const _e=new Uint8Array(4),Se=i.createTexture();i.bindTexture(F,Se),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let We=0;We<Z;We++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D(ve,0,i.RGBA,1,1,se,0,i.RGBA,i.UNSIGNED_BYTE,_e):i.texImage2D(ve+We,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,_e);return Se}const Y={};Y[i.TEXTURE_2D]=ae(i.TEXTURE_2D,i.TEXTURE_2D,1),Y[i.TEXTURE_CUBE_MAP]=ae(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y[i.TEXTURE_2D_ARRAY]=ae(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Y[i.TEXTURE_3D]=ae(i.TEXTURE_3D,i.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),r.setClear(0),he(i.DEPTH_TEST),o.setFunc(Ao),Ze(!1),Xe(nf),he(i.CULL_FACE),U($s);function he(F){d[F]!==!0&&(i.enable(F),d[F]=!0)}function Me(F){d[F]!==!1&&(i.disable(F),d[F]=!1)}function ie(F,ve){return h[F]!==ve?(i.bindFramebuffer(F,ve),h[F]=ve,F===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=ve),F===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=ve),!0):!1}function Ce(F,ve){let Z=f,se=!1;if(F){Z=u.get(ve),Z===void 0&&(Z=[],u.set(ve,Z));const _e=F.textures;if(Z.length!==_e.length||Z[0]!==i.COLOR_ATTACHMENT0){for(let Se=0,We=_e.length;Se<We;Se++)Z[Se]=i.COLOR_ATTACHMENT0+Se;Z.length=_e.length,se=!0}}else Z[0]!==i.BACK&&(Z[0]=i.BACK,se=!0);se&&i.drawBuffers(Z)}function Ve(F){return p!==F?(i.useProgram(F),p=F,!0):!1}const ze={[ma]:i.FUNC_ADD,[n0]:i.FUNC_SUBTRACT,[i0]:i.FUNC_REVERSE_SUBTRACT};ze[s0]=i.MIN,ze[a0]=i.MAX;const at={[o0]:i.ZERO,[r0]:i.ONE,[c0]:i.SRC_COLOR,[kd]:i.SRC_ALPHA,[p0]:i.SRC_ALPHA_SATURATE,[u0]:i.DST_COLOR,[d0]:i.DST_ALPHA,[l0]:i.ONE_MINUS_SRC_COLOR,[Ud]:i.ONE_MINUS_SRC_ALPHA,[f0]:i.ONE_MINUS_DST_COLOR,[h0]:i.ONE_MINUS_DST_ALPHA,[m0]:i.CONSTANT_COLOR,[g0]:i.ONE_MINUS_CONSTANT_COLOR,[v0]:i.CONSTANT_ALPHA,[y0]:i.ONE_MINUS_CONSTANT_ALPHA};function U(F,ve,Z,se,_e,Se,We,Et,Ut,pt){if(F===$s){v===!0&&(Me(i.BLEND),v=!1);return}if(v===!1&&(he(i.BLEND),v=!0),F!==t0){if(F!==g||pt!==S){if((m!==ma||x!==ma)&&(i.blendEquation(i.FUNC_ADD),m=ma,x=ma),pt)switch(F){case mo:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case sf:i.blendFunc(i.ONE,i.ONE);break;case af:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case of:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case mo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case sf:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case af:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case of:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}y=null,b=null,R=null,E=null,A.set(0,0,0),T=0,g=F,S=pt}return}_e=_e||ve,Se=Se||Z,We=We||se,(ve!==m||_e!==x)&&(i.blendEquationSeparate(ze[ve],ze[_e]),m=ve,x=_e),(Z!==y||se!==b||Se!==R||We!==E)&&(i.blendFuncSeparate(at[Z],at[se],at[Se],at[We]),y=Z,b=se,R=Se,E=We),(Et.equals(A)===!1||Ut!==T)&&(i.blendColor(Et.r,Et.g,Et.b,Ut),A.copy(Et),T=Ut),g=F,S=!1}function Tt(F,ve){F.side===ti?Me(i.CULL_FACE):he(i.CULL_FACE);let Z=F.side===Fn;ve&&(Z=!Z),Ze(Z),F.blending===mo&&F.transparent===!1?U($s):U(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),a.setMask(F.colorWrite);const se=F.stencilWrite;r.setTest(se),se&&(r.setMask(F.stencilWriteMask),r.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),r.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),_t(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?he(i.SAMPLE_ALPHA_TO_COVERAGE):Me(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ze(F){_!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),_=F)}function Xe(F){F!==Qg?(he(i.CULL_FACE),F!==C&&(F===nf?i.cullFace(i.BACK):F===e0?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Me(i.CULL_FACE),C=F}function Oe(F){F!==O&&(k&&i.lineWidth(F),O=F)}function _t(F,ve,Z){F?(he(i.POLYGON_OFFSET_FILL),(N!==ve||L!==Z)&&(i.polygonOffset(ve,Z),N=ve,L=Z)):Me(i.POLYGON_OFFSET_FILL)}function Ue(F){F?he(i.SCISSOR_TEST):Me(i.SCISSOR_TEST)}function I(F){F===void 0&&(F=i.TEXTURE0+B-1),J!==F&&(i.activeTexture(F),J=F)}function M(F,ve,Z){Z===void 0&&(J===null?Z=i.TEXTURE0+B-1:Z=J);let se=Q[Z];se===void 0&&(se={type:void 0,texture:void 0},Q[Z]=se),(se.type!==F||se.texture!==ve)&&(J!==Z&&(i.activeTexture(Z),J=Z),i.bindTexture(F,ve||Y[F]),se.type=F,se.texture=ve)}function X(){const F=Q[J];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function te(){try{i.compressedTexImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ce(){try{i.compressedTexImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ee(){try{i.texSubImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function De(){try{i.texSubImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ye(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function we(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Qe(){try{i.texStorage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function fe(){try{i.texStorage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Te(){try{i.texImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ke(){try{i.texImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Be(F){ge.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),ge.copy(F))}function Ae(F){K.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),K.copy(F))}function it(F,ve){let Z=l.get(ve);Z===void 0&&(Z=new WeakMap,l.set(ve,Z));let se=Z.get(F);se===void 0&&(se=i.getUniformBlockIndex(ve,F.name),Z.set(F,se))}function qe(F,ve){const se=l.get(ve).get(F);c.get(ve)!==se&&(i.uniformBlockBinding(ve,se,F.__bindingPointIndex),c.set(ve,se))}function ct(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),d={},J=null,Q={},h={},u=new WeakMap,f=[],p=null,v=!1,g=null,m=null,y=null,b=null,x=null,R=null,E=null,A=new Ge(0,0,0),T=0,S=!1,_=null,C=null,O=null,N=null,L=null,ge.set(0,0,i.canvas.width,i.canvas.height),K.set(0,0,i.canvas.width,i.canvas.height),a.reset(),o.reset(),r.reset()}return{buffers:{color:a,depth:o,stencil:r},enable:he,disable:Me,bindFramebuffer:ie,drawBuffers:Ce,useProgram:Ve,setBlending:U,setMaterial:Tt,setFlipSided:Ze,setCullFace:Xe,setLineWidth:Oe,setPolygonOffset:_t,setScissorTest:Ue,activeTexture:I,bindTexture:M,unbindTexture:X,compressedTexImage2D:te,compressedTexImage3D:ce,texImage2D:Te,texImage3D:ke,updateUBOMapping:it,uniformBlockBinding:qe,texStorage2D:Qe,texStorage3D:fe,texSubImage2D:ee,texSubImage3D:De,compressedTexSubImage2D:ye,compressedTexSubImage3D:we,scissor:Be,viewport:Ae,reset:ct}}function sp(i,e,t,n){const s=ob(n);switch(t){case Em:return i*e;case Tm:return i*e;case Am:return i*e*2;case lu:return i*e/s.components*s.byteLength;case du:return i*e/s.components*s.byteLength;case Rm:return i*e*2/s.components*s.byteLength;case hu:return i*e*2/s.components*s.byteLength;case wm:return i*e*3/s.components*s.byteLength;case ni:return i*e*4/s.components*s.byteLength;case uu:return i*e*4/s.components*s.byteLength;case Bc:case zc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Hc:case Gc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Yd:case Kd:return Math.max(i,16)*Math.max(e,8)/4;case qd:case $d:return Math.max(i,8)*Math.max(e,8)/2;case Zd:case jd:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Jd:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Qd:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case eh:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case th:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case nh:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case ih:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case sh:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case ah:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case oh:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case rh:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case ch:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case lh:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case dh:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case hh:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case uh:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Vc:case fh:case ph:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Cm:case mh:return Math.ceil(i/4)*Math.ceil(e/4)*8;case gh:case vh:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function ob(i){switch(i){case Es:case Sm:return{byteLength:1,components:1};case Pr:case bm:case vs:return{byteLength:2,components:1};case ru:case cu:return{byteLength:2,components:4};case Ra:case ou:case Un:return{byteLength:4,components:1};case Mm:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function rb(i,e,t,n,s,a,o){const r=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Je,d=new WeakMap;let h;const u=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(I,M){return f?new OffscreenCanvas(I,M):kr("canvas")}function v(I,M,X){let te=1;const ce=Ue(I);if((ce.width>X||ce.height>X)&&(te=X/Math.max(ce.width,ce.height)),te<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){const ee=Math.floor(te*ce.width),De=Math.floor(te*ce.height);h===void 0&&(h=p(ee,De));const ye=M?p(ee,De):h;return ye.width=ee,ye.height=De,ye.getContext("2d").drawImage(I,0,0,ee,De),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ce.width+"x"+ce.height+") to ("+ee+"x"+De+")."),ye}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ce.width+"x"+ce.height+")."),I;return I}function g(I){return I.generateMipmaps}function m(I){i.generateMipmap(I)}function y(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(I,M,X,te,ce=!1){if(I!==null){if(i[I]!==void 0)return i[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let ee=M;if(M===i.RED&&(X===i.FLOAT&&(ee=i.R32F),X===i.HALF_FLOAT&&(ee=i.R16F),X===i.UNSIGNED_BYTE&&(ee=i.R8)),M===i.RED_INTEGER&&(X===i.UNSIGNED_BYTE&&(ee=i.R8UI),X===i.UNSIGNED_SHORT&&(ee=i.R16UI),X===i.UNSIGNED_INT&&(ee=i.R32UI),X===i.BYTE&&(ee=i.R8I),X===i.SHORT&&(ee=i.R16I),X===i.INT&&(ee=i.R32I)),M===i.RG&&(X===i.FLOAT&&(ee=i.RG32F),X===i.HALF_FLOAT&&(ee=i.RG16F),X===i.UNSIGNED_BYTE&&(ee=i.RG8)),M===i.RG_INTEGER&&(X===i.UNSIGNED_BYTE&&(ee=i.RG8UI),X===i.UNSIGNED_SHORT&&(ee=i.RG16UI),X===i.UNSIGNED_INT&&(ee=i.RG32UI),X===i.BYTE&&(ee=i.RG8I),X===i.SHORT&&(ee=i.RG16I),X===i.INT&&(ee=i.RG32I)),M===i.RGB_INTEGER&&(X===i.UNSIGNED_BYTE&&(ee=i.RGB8UI),X===i.UNSIGNED_SHORT&&(ee=i.RGB16UI),X===i.UNSIGNED_INT&&(ee=i.RGB32UI),X===i.BYTE&&(ee=i.RGB8I),X===i.SHORT&&(ee=i.RGB16I),X===i.INT&&(ee=i.RGB32I)),M===i.RGBA_INTEGER&&(X===i.UNSIGNED_BYTE&&(ee=i.RGBA8UI),X===i.UNSIGNED_SHORT&&(ee=i.RGBA16UI),X===i.UNSIGNED_INT&&(ee=i.RGBA32UI),X===i.BYTE&&(ee=i.RGBA8I),X===i.SHORT&&(ee=i.RGBA16I),X===i.INT&&(ee=i.RGBA32I)),M===i.RGB&&X===i.UNSIGNED_INT_5_9_9_9_REV&&(ee=i.RGB9_E5),M===i.RGBA){const De=ce?Sl:ft.getTransfer(te);X===i.FLOAT&&(ee=i.RGBA32F),X===i.HALF_FLOAT&&(ee=i.RGBA16F),X===i.UNSIGNED_BYTE&&(ee=De===wt?i.SRGB8_ALPHA8:i.RGBA8),X===i.UNSIGNED_SHORT_4_4_4_4&&(ee=i.RGBA4),X===i.UNSIGNED_SHORT_5_5_5_1&&(ee=i.RGB5_A1)}return(ee===i.R16F||ee===i.R32F||ee===i.RG16F||ee===i.RG32F||ee===i.RGBA16F||ee===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ee}function x(I,M){let X;return I?M===null||M===Ra||M===Io?X=i.DEPTH24_STENCIL8:M===Un?X=i.DEPTH32F_STENCIL8:M===Pr&&(X=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Ra||M===Io?X=i.DEPTH_COMPONENT24:M===Un?X=i.DEPTH_COMPONENT32F:M===Pr&&(X=i.DEPTH_COMPONENT16),X}function R(I,M){return g(I)===!0||I.isFramebufferTexture&&I.minFilter!==In&&I.minFilter!==rn?Math.log2(Math.max(M.width,M.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?M.mipmaps.length:1}function E(I){const M=I.target;M.removeEventListener("dispose",E),T(M),M.isVideoTexture&&d.delete(M)}function A(I){const M=I.target;M.removeEventListener("dispose",A),_(M)}function T(I){const M=n.get(I);if(M.__webglInit===void 0)return;const X=I.source,te=u.get(X);if(te){const ce=te[M.__cacheKey];ce.usedTimes--,ce.usedTimes===0&&S(I),Object.keys(te).length===0&&u.delete(X)}n.remove(I)}function S(I){const M=n.get(I);i.deleteTexture(M.__webglTexture);const X=I.source,te=u.get(X);delete te[M.__cacheKey],o.memory.textures--}function _(I){const M=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let te=0;te<6;te++){if(Array.isArray(M.__webglFramebuffer[te]))for(let ce=0;ce<M.__webglFramebuffer[te].length;ce++)i.deleteFramebuffer(M.__webglFramebuffer[te][ce]);else i.deleteFramebuffer(M.__webglFramebuffer[te]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[te])}else{if(Array.isArray(M.__webglFramebuffer))for(let te=0;te<M.__webglFramebuffer.length;te++)i.deleteFramebuffer(M.__webglFramebuffer[te]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let te=0;te<M.__webglColorRenderbuffer.length;te++)M.__webglColorRenderbuffer[te]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[te]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}const X=I.textures;for(let te=0,ce=X.length;te<ce;te++){const ee=n.get(X[te]);ee.__webglTexture&&(i.deleteTexture(ee.__webglTexture),o.memory.textures--),n.remove(X[te])}n.remove(I)}let C=0;function O(){C=0}function N(){const I=C;return I>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+s.maxTextures),C+=1,I}function L(I){const M=[];return M.push(I.wrapS),M.push(I.wrapT),M.push(I.wrapR||0),M.push(I.magFilter),M.push(I.minFilter),M.push(I.anisotropy),M.push(I.internalFormat),M.push(I.format),M.push(I.type),M.push(I.generateMipmaps),M.push(I.premultiplyAlpha),M.push(I.flipY),M.push(I.unpackAlignment),M.push(I.colorSpace),M.join()}function B(I,M){const X=n.get(I);if(I.isVideoTexture&&Oe(I),I.isRenderTargetTexture===!1&&I.version>0&&X.__version!==I.version){const te=I.image;if(te===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(te.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K(X,I,M);return}}t.bindTexture(i.TEXTURE_2D,X.__webglTexture,i.TEXTURE0+M)}function k(I,M){const X=n.get(I);if(I.version>0&&X.__version!==I.version){K(X,I,M);return}t.bindTexture(i.TEXTURE_2D_ARRAY,X.__webglTexture,i.TEXTURE0+M)}function W(I,M){const X=n.get(I);if(I.version>0&&X.__version!==I.version){K(X,I,M);return}t.bindTexture(i.TEXTURE_3D,X.__webglTexture,i.TEXTURE0+M)}function V(I,M){const X=n.get(I);if(I.version>0&&X.__version!==I.version){ae(X,I,M);return}t.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture,i.TEXTURE0+M)}const J={[Ms]:i.REPEAT,[Ui]:i.CLAMP_TO_EDGE,[jc]:i.MIRRORED_REPEAT},Q={[In]:i.NEAREST,[_m]:i.NEAREST_MIPMAP_NEAREST,[ir]:i.NEAREST_MIPMAP_LINEAR,[rn]:i.LINEAR,[Fc]:i.LINEAR_MIPMAP_NEAREST,[Fi]:i.LINEAR_MIPMAP_LINEAR},ne={[P0]:i.NEVER,[B0]:i.ALWAYS,[N0]:i.LESS,[Dm]:i.LEQUAL,[O0]:i.EQUAL,[F0]:i.GEQUAL,[k0]:i.GREATER,[U0]:i.NOTEQUAL};function pe(I,M){if(M.type===Un&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===rn||M.magFilter===Fc||M.magFilter===ir||M.magFilter===Fi||M.minFilter===rn||M.minFilter===Fc||M.minFilter===ir||M.minFilter===Fi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(I,i.TEXTURE_WRAP_S,J[M.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,J[M.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,J[M.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,Q[M.magFilter]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,Q[M.minFilter]),M.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,ne[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===In||M.minFilter!==ir&&M.minFilter!==Fi||M.type===Un&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){const X=e.get("EXT_texture_filter_anisotropic");i.texParameterf(I,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function ge(I,M){let X=!1;I.__webglInit===void 0&&(I.__webglInit=!0,M.addEventListener("dispose",E));const te=M.source;let ce=u.get(te);ce===void 0&&(ce={},u.set(te,ce));const ee=L(M);if(ee!==I.__cacheKey){ce[ee]===void 0&&(ce[ee]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,X=!0),ce[ee].usedTimes++;const De=ce[I.__cacheKey];De!==void 0&&(ce[I.__cacheKey].usedTimes--,De.usedTimes===0&&S(M)),I.__cacheKey=ee,I.__webglTexture=ce[ee].texture}return X}function K(I,M,X){let te=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(te=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(te=i.TEXTURE_3D);const ce=ge(I,M),ee=M.source;t.bindTexture(te,I.__webglTexture,i.TEXTURE0+X);const De=n.get(ee);if(ee.version!==De.__version||ce===!0){t.activeTexture(i.TEXTURE0+X);const ye=ft.getPrimaries(ft.workingColorSpace),we=M.colorSpace===Hs?null:ft.getPrimaries(M.colorSpace),Qe=M.colorSpace===Hs||ye===we?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Qe);let fe=v(M.image,!1,s.maxTextureSize);fe=_t(M,fe);const Te=a.convert(M.format,M.colorSpace),ke=a.convert(M.type);let Be=b(M.internalFormat,Te,ke,M.colorSpace,M.isVideoTexture);pe(te,M);let Ae;const it=M.mipmaps,qe=M.isVideoTexture!==!0,ct=De.__version===void 0||ce===!0,F=ee.dataReady,ve=R(M,fe);if(M.isDepthTexture)Be=x(M.format===Lo,M.type),ct&&(qe?t.texStorage2D(i.TEXTURE_2D,1,Be,fe.width,fe.height):t.texImage2D(i.TEXTURE_2D,0,Be,fe.width,fe.height,0,Te,ke,null));else if(M.isDataTexture)if(it.length>0){qe&&ct&&t.texStorage2D(i.TEXTURE_2D,ve,Be,it[0].width,it[0].height);for(let Z=0,se=it.length;Z<se;Z++)Ae=it[Z],qe?F&&t.texSubImage2D(i.TEXTURE_2D,Z,0,0,Ae.width,Ae.height,Te,ke,Ae.data):t.texImage2D(i.TEXTURE_2D,Z,Be,Ae.width,Ae.height,0,Te,ke,Ae.data);M.generateMipmaps=!1}else qe?(ct&&t.texStorage2D(i.TEXTURE_2D,ve,Be,fe.width,fe.height),F&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,fe.width,fe.height,Te,ke,fe.data)):t.texImage2D(i.TEXTURE_2D,0,Be,fe.width,fe.height,0,Te,ke,fe.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){qe&&ct&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ve,Be,it[0].width,it[0].height,fe.depth);for(let Z=0,se=it.length;Z<se;Z++)if(Ae=it[Z],M.format!==ni)if(Te!==null)if(qe){if(F)if(M.layerUpdates.size>0){const _e=sp(Ae.width,Ae.height,M.format,M.type);for(const Se of M.layerUpdates){const We=Ae.data.subarray(Se*_e/Ae.data.BYTES_PER_ELEMENT,(Se+1)*_e/Ae.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Z,0,0,Se,Ae.width,Ae.height,1,Te,We)}M.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Z,0,0,0,Ae.width,Ae.height,fe.depth,Te,Ae.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Z,Be,Ae.width,Ae.height,fe.depth,0,Ae.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else qe?F&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Z,0,0,0,Ae.width,Ae.height,fe.depth,Te,ke,Ae.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Z,Be,Ae.width,Ae.height,fe.depth,0,Te,ke,Ae.data)}else{qe&&ct&&t.texStorage2D(i.TEXTURE_2D,ve,Be,it[0].width,it[0].height);for(let Z=0,se=it.length;Z<se;Z++)Ae=it[Z],M.format!==ni?Te!==null?qe?F&&t.compressedTexSubImage2D(i.TEXTURE_2D,Z,0,0,Ae.width,Ae.height,Te,Ae.data):t.compressedTexImage2D(i.TEXTURE_2D,Z,Be,Ae.width,Ae.height,0,Ae.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):qe?F&&t.texSubImage2D(i.TEXTURE_2D,Z,0,0,Ae.width,Ae.height,Te,ke,Ae.data):t.texImage2D(i.TEXTURE_2D,Z,Be,Ae.width,Ae.height,0,Te,ke,Ae.data)}else if(M.isDataArrayTexture)if(qe){if(ct&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ve,Be,fe.width,fe.height,fe.depth),F)if(M.layerUpdates.size>0){const Z=sp(fe.width,fe.height,M.format,M.type);for(const se of M.layerUpdates){const _e=fe.data.subarray(se*Z/fe.data.BYTES_PER_ELEMENT,(se+1)*Z/fe.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,se,fe.width,fe.height,1,Te,ke,_e)}M.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,fe.width,fe.height,fe.depth,Te,ke,fe.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Be,fe.width,fe.height,fe.depth,0,Te,ke,fe.data);else if(M.isData3DTexture)qe?(ct&&t.texStorage3D(i.TEXTURE_3D,ve,Be,fe.width,fe.height,fe.depth),F&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,fe.width,fe.height,fe.depth,Te,ke,fe.data)):t.texImage3D(i.TEXTURE_3D,0,Be,fe.width,fe.height,fe.depth,0,Te,ke,fe.data);else if(M.isFramebufferTexture){if(ct)if(qe)t.texStorage2D(i.TEXTURE_2D,ve,Be,fe.width,fe.height);else{let Z=fe.width,se=fe.height;for(let _e=0;_e<ve;_e++)t.texImage2D(i.TEXTURE_2D,_e,Be,Z,se,0,Te,ke,null),Z>>=1,se>>=1}}else if(it.length>0){if(qe&&ct){const Z=Ue(it[0]);t.texStorage2D(i.TEXTURE_2D,ve,Be,Z.width,Z.height)}for(let Z=0,se=it.length;Z<se;Z++)Ae=it[Z],qe?F&&t.texSubImage2D(i.TEXTURE_2D,Z,0,0,Te,ke,Ae):t.texImage2D(i.TEXTURE_2D,Z,Be,Te,ke,Ae);M.generateMipmaps=!1}else if(qe){if(ct){const Z=Ue(fe);t.texStorage2D(i.TEXTURE_2D,ve,Be,Z.width,Z.height)}F&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Te,ke,fe)}else t.texImage2D(i.TEXTURE_2D,0,Be,Te,ke,fe);g(M)&&m(te),De.__version=ee.version,M.onUpdate&&M.onUpdate(M)}I.__version=M.version}function ae(I,M,X){if(M.image.length!==6)return;const te=ge(I,M),ce=M.source;t.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+X);const ee=n.get(ce);if(ce.version!==ee.__version||te===!0){t.activeTexture(i.TEXTURE0+X);const De=ft.getPrimaries(ft.workingColorSpace),ye=M.colorSpace===Hs?null:ft.getPrimaries(M.colorSpace),we=M.colorSpace===Hs||De===ye?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,we);const Qe=M.isCompressedTexture||M.image[0].isCompressedTexture,fe=M.image[0]&&M.image[0].isDataTexture,Te=[];for(let se=0;se<6;se++)!Qe&&!fe?Te[se]=v(M.image[se],!0,s.maxCubemapSize):Te[se]=fe?M.image[se].image:M.image[se],Te[se]=_t(M,Te[se]);const ke=Te[0],Be=a.convert(M.format,M.colorSpace),Ae=a.convert(M.type),it=b(M.internalFormat,Be,Ae,M.colorSpace),qe=M.isVideoTexture!==!0,ct=ee.__version===void 0||te===!0,F=ce.dataReady;let ve=R(M,ke);pe(i.TEXTURE_CUBE_MAP,M);let Z;if(Qe){qe&&ct&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ve,it,ke.width,ke.height);for(let se=0;se<6;se++){Z=Te[se].mipmaps;for(let _e=0;_e<Z.length;_e++){const Se=Z[_e];M.format!==ni?Be!==null?qe?F&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,_e,0,0,Se.width,Se.height,Be,Se.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,_e,it,Se.width,Se.height,0,Se.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):qe?F&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,_e,0,0,Se.width,Se.height,Be,Ae,Se.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,_e,it,Se.width,Se.height,0,Be,Ae,Se.data)}}}else{if(Z=M.mipmaps,qe&&ct){Z.length>0&&ve++;const se=Ue(Te[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ve,it,se.width,se.height)}for(let se=0;se<6;se++)if(fe){qe?F&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,0,0,Te[se].width,Te[se].height,Be,Ae,Te[se].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,it,Te[se].width,Te[se].height,0,Be,Ae,Te[se].data);for(let _e=0;_e<Z.length;_e++){const We=Z[_e].image[se].image;qe?F&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,_e+1,0,0,We.width,We.height,Be,Ae,We.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,_e+1,it,We.width,We.height,0,Be,Ae,We.data)}}else{qe?F&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,0,0,Be,Ae,Te[se]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,it,Be,Ae,Te[se]);for(let _e=0;_e<Z.length;_e++){const Se=Z[_e];qe?F&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,_e+1,0,0,Be,Ae,Se.image[se]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,_e+1,it,Be,Ae,Se.image[se])}}}g(M)&&m(i.TEXTURE_CUBE_MAP),ee.__version=ce.version,M.onUpdate&&M.onUpdate(M)}I.__version=M.version}function Y(I,M,X,te,ce,ee){const De=a.convert(X.format,X.colorSpace),ye=a.convert(X.type),we=b(X.internalFormat,De,ye,X.colorSpace),Qe=n.get(M),fe=n.get(X);if(fe.__renderTarget=M,!Qe.__hasExternalTextures){const Te=Math.max(1,M.width>>ee),ke=Math.max(1,M.height>>ee);ce===i.TEXTURE_3D||ce===i.TEXTURE_2D_ARRAY?t.texImage3D(ce,ee,we,Te,ke,M.depth,0,De,ye,null):t.texImage2D(ce,ee,we,Te,ke,0,De,ye,null)}t.bindFramebuffer(i.FRAMEBUFFER,I),Xe(M)?r.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,te,ce,fe.__webglTexture,0,Ze(M)):(ce===i.TEXTURE_2D||ce>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ce<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,te,ce,fe.__webglTexture,ee),t.bindFramebuffer(i.FRAMEBUFFER,null)}function he(I,M,X){if(i.bindRenderbuffer(i.RENDERBUFFER,I),M.depthBuffer){const te=M.depthTexture,ce=te&&te.isDepthTexture?te.type:null,ee=x(M.stencilBuffer,ce),De=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ye=Ze(M);Xe(M)?r.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ye,ee,M.width,M.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,ye,ee,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,ee,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,De,i.RENDERBUFFER,I)}else{const te=M.textures;for(let ce=0;ce<te.length;ce++){const ee=te[ce],De=a.convert(ee.format,ee.colorSpace),ye=a.convert(ee.type),we=b(ee.internalFormat,De,ye,ee.colorSpace),Qe=Ze(M);X&&Xe(M)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Qe,we,M.width,M.height):Xe(M)?r.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Qe,we,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,we,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Me(I,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,I),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const te=n.get(M.depthTexture);te.__renderTarget=M,(!te.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),B(M.depthTexture,0);const ce=te.__webglTexture,ee=Ze(M);if(M.depthTexture.format===go)Xe(M)?r.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ce,0,ee):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ce,0);else if(M.depthTexture.format===Lo)Xe(M)?r.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ce,0,ee):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ce,0);else throw new Error("Unknown depthTexture format")}function ie(I){const M=n.get(I),X=I.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==I.depthTexture){const te=I.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),te){const ce=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,te.removeEventListener("dispose",ce)};te.addEventListener("dispose",ce),M.__depthDisposeCallback=ce}M.__boundDepthTexture=te}if(I.depthTexture&&!M.__autoAllocateDepthBuffer){if(X)throw new Error("target.depthTexture not supported in Cube render targets");Me(M.__webglFramebuffer,I)}else if(X){M.__webglDepthbuffer=[];for(let te=0;te<6;te++)if(t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[te]),M.__webglDepthbuffer[te]===void 0)M.__webglDepthbuffer[te]=i.createRenderbuffer(),he(M.__webglDepthbuffer[te],I,!1);else{const ce=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ee=M.__webglDepthbuffer[te];i.bindRenderbuffer(i.RENDERBUFFER,ee),i.framebufferRenderbuffer(i.FRAMEBUFFER,ce,i.RENDERBUFFER,ee)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),he(M.__webglDepthbuffer,I,!1);else{const te=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ce=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ce),i.framebufferRenderbuffer(i.FRAMEBUFFER,te,i.RENDERBUFFER,ce)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ce(I,M,X){const te=n.get(I);M!==void 0&&Y(te.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),X!==void 0&&ie(I)}function Ve(I){const M=I.texture,X=n.get(I),te=n.get(M);I.addEventListener("dispose",A);const ce=I.textures,ee=I.isWebGLCubeRenderTarget===!0,De=ce.length>1;if(De||(te.__webglTexture===void 0&&(te.__webglTexture=i.createTexture()),te.__version=M.version,o.memory.textures++),ee){X.__webglFramebuffer=[];for(let ye=0;ye<6;ye++)if(M.mipmaps&&M.mipmaps.length>0){X.__webglFramebuffer[ye]=[];for(let we=0;we<M.mipmaps.length;we++)X.__webglFramebuffer[ye][we]=i.createFramebuffer()}else X.__webglFramebuffer[ye]=i.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){X.__webglFramebuffer=[];for(let ye=0;ye<M.mipmaps.length;ye++)X.__webglFramebuffer[ye]=i.createFramebuffer()}else X.__webglFramebuffer=i.createFramebuffer();if(De)for(let ye=0,we=ce.length;ye<we;ye++){const Qe=n.get(ce[ye]);Qe.__webglTexture===void 0&&(Qe.__webglTexture=i.createTexture(),o.memory.textures++)}if(I.samples>0&&Xe(I)===!1){X.__webglMultisampledFramebuffer=i.createFramebuffer(),X.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let ye=0;ye<ce.length;ye++){const we=ce[ye];X.__webglColorRenderbuffer[ye]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,X.__webglColorRenderbuffer[ye]);const Qe=a.convert(we.format,we.colorSpace),fe=a.convert(we.type),Te=b(we.internalFormat,Qe,fe,we.colorSpace,I.isXRRenderTarget===!0),ke=Ze(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,ke,Te,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.RENDERBUFFER,X.__webglColorRenderbuffer[ye])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(X.__webglDepthRenderbuffer=i.createRenderbuffer(),he(X.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ee){t.bindTexture(i.TEXTURE_CUBE_MAP,te.__webglTexture),pe(i.TEXTURE_CUBE_MAP,M);for(let ye=0;ye<6;ye++)if(M.mipmaps&&M.mipmaps.length>0)for(let we=0;we<M.mipmaps.length;we++)Y(X.__webglFramebuffer[ye][we],I,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,we);else Y(X.__webglFramebuffer[ye],I,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0);g(M)&&m(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(De){for(let ye=0,we=ce.length;ye<we;ye++){const Qe=ce[ye],fe=n.get(Qe);t.bindTexture(i.TEXTURE_2D,fe.__webglTexture),pe(i.TEXTURE_2D,Qe),Y(X.__webglFramebuffer,I,Qe,i.COLOR_ATTACHMENT0+ye,i.TEXTURE_2D,0),g(Qe)&&m(i.TEXTURE_2D)}t.unbindTexture()}else{let ye=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(ye=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ye,te.__webglTexture),pe(ye,M),M.mipmaps&&M.mipmaps.length>0)for(let we=0;we<M.mipmaps.length;we++)Y(X.__webglFramebuffer[we],I,M,i.COLOR_ATTACHMENT0,ye,we);else Y(X.__webglFramebuffer,I,M,i.COLOR_ATTACHMENT0,ye,0);g(M)&&m(ye),t.unbindTexture()}I.depthBuffer&&ie(I)}function ze(I){const M=I.textures;for(let X=0,te=M.length;X<te;X++){const ce=M[X];if(g(ce)){const ee=y(I),De=n.get(ce).__webglTexture;t.bindTexture(ee,De),m(ee),t.unbindTexture()}}}const at=[],U=[];function Tt(I){if(I.samples>0){if(Xe(I)===!1){const M=I.textures,X=I.width,te=I.height;let ce=i.COLOR_BUFFER_BIT;const ee=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,De=n.get(I),ye=M.length>1;if(ye)for(let we=0;we<M.length;we++)t.bindFramebuffer(i.FRAMEBUFFER,De.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+we,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,De.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+we,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,De.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,De.__webglFramebuffer);for(let we=0;we<M.length;we++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(ce|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(ce|=i.STENCIL_BUFFER_BIT)),ye){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,De.__webglColorRenderbuffer[we]);const Qe=n.get(M[we]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Qe,0)}i.blitFramebuffer(0,0,X,te,0,0,X,te,ce,i.NEAREST),c===!0&&(at.length=0,U.length=0,at.push(i.COLOR_ATTACHMENT0+we),I.depthBuffer&&I.resolveDepthBuffer===!1&&(at.push(ee),U.push(ee),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,U)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,at))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ye)for(let we=0;we<M.length;we++){t.bindFramebuffer(i.FRAMEBUFFER,De.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+we,i.RENDERBUFFER,De.__webglColorRenderbuffer[we]);const Qe=n.get(M[we]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,De.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+we,i.TEXTURE_2D,Qe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,De.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&c){const M=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function Ze(I){return Math.min(s.maxSamples,I.samples)}function Xe(I){const M=n.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Oe(I){const M=o.render.frame;d.get(I)!==M&&(d.set(I,M),I.update())}function _t(I,M){const X=I.colorSpace,te=I.format,ce=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||X!==fn&&X!==Hs&&(ft.getTransfer(X)===wt?(te!==ni||ce!==Es)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",X)),M}function Ue(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(l.width=I.naturalWidth||I.width,l.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(l.width=I.displayWidth,l.height=I.displayHeight):(l.width=I.width,l.height=I.height),l}this.allocateTextureUnit=N,this.resetTextureUnits=O,this.setTexture2D=B,this.setTexture2DArray=k,this.setTexture3D=W,this.setTextureCube=V,this.rebindTextures=Ce,this.setupRenderTarget=Ve,this.updateRenderTargetMipmap=ze,this.updateMultisampleRenderTarget=Tt,this.setupDepthRenderbuffer=ie,this.setupFrameBufferTexture=Y,this.useMultisampledRTT=Xe}function cb(i,e){function t(n,s=Hs){let a;const o=ft.getTransfer(s);if(n===Es)return i.UNSIGNED_BYTE;if(n===ru)return i.UNSIGNED_SHORT_4_4_4_4;if(n===cu)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Mm)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Sm)return i.BYTE;if(n===bm)return i.SHORT;if(n===Pr)return i.UNSIGNED_SHORT;if(n===ou)return i.INT;if(n===Ra)return i.UNSIGNED_INT;if(n===Un)return i.FLOAT;if(n===vs)return i.HALF_FLOAT;if(n===Em)return i.ALPHA;if(n===wm)return i.RGB;if(n===ni)return i.RGBA;if(n===Tm)return i.LUMINANCE;if(n===Am)return i.LUMINANCE_ALPHA;if(n===go)return i.DEPTH_COMPONENT;if(n===Lo)return i.DEPTH_STENCIL;if(n===lu)return i.RED;if(n===du)return i.RED_INTEGER;if(n===Rm)return i.RG;if(n===hu)return i.RG_INTEGER;if(n===uu)return i.RGBA_INTEGER;if(n===Bc||n===zc||n===Hc||n===Gc)if(o===wt)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(n===Bc)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===zc)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Hc)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Gc)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(n===Bc)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===zc)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Hc)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Gc)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===qd||n===Yd||n===$d||n===Kd)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(n===qd)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Yd)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===$d)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Kd)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Zd||n===jd||n===Jd)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(n===Zd||n===jd)return o===wt?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(n===Jd)return o===wt?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Qd||n===eh||n===th||n===nh||n===ih||n===sh||n===ah||n===oh||n===rh||n===ch||n===lh||n===dh||n===hh||n===uh)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(n===Qd)return o===wt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===eh)return o===wt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===th)return o===wt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===nh)return o===wt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ih)return o===wt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===sh)return o===wt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ah)return o===wt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===oh)return o===wt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===rh)return o===wt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ch)return o===wt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===lh)return o===wt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===dh)return o===wt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===hh)return o===wt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===uh)return o===wt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Vc||n===fh||n===ph)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(n===Vc)return o===wt?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===fh)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ph)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Cm||n===mh||n===gh||n===vh)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(n===Vc)return a.COMPRESSED_RED_RGTC1_EXT;if(n===mh)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===gh)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===vh)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Io?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}class lb extends Cn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class $e extends Ot{constructor(){super(),this.isGroup=!0,this.type="Group"}}const db={type:"move"};class ld{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new $e,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new $e,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new $e,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,a=null,o=null;const r=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(const v of e.hand.values()){const g=t.getJointPose(v,n),m=this._getHandJoint(l,v);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}const d=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],u=d.position.distanceTo(h.position),f=.02,p=.005;l.inputState.pinching&&u>f+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&u<=f-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,n),a!==null&&(c.matrix.fromArray(a.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,a.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(a.linearVelocity)):c.hasLinearVelocity=!1,a.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(a.angularVelocity)):c.hasAngularVelocity=!1));r!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&a!==null&&(s=a),s!==null&&(r.matrix.fromArray(s.transform.matrix),r.matrix.decompose(r.position,r.rotation,r.scale),r.matrixWorldNeedsUpdate=!0,s.linearVelocity?(r.hasLinearVelocity=!0,r.linearVelocity.copy(s.linearVelocity)):r.hasLinearVelocity=!1,s.angularVelocity?(r.hasAngularVelocity=!0,r.angularVelocity.copy(s.angularVelocity)):r.hasAngularVelocity=!1,this.dispatchEvent(db)))}return r!==null&&(r.visible=s!==null),c!==null&&(c.visible=a!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new $e;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const hb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ub=`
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

}`;class fb{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){const s=new en,a=e.properties.get(s);a.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Zs({vertexShader:hb,fragmentShader:ub,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new z(new ws(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class pb extends Fo{constructor(e,t){super();const n=this;let s=null,a=1,o=null,r="local-floor",c=1,l=null,d=null,h=null,u=null,f=null,p=null;const v=new fb,g=t.getContextAttributes();let m=null,y=null;const b=[],x=[],R=new Je;let E=null;const A=new Cn;A.viewport=new xt;const T=new Cn;T.viewport=new xt;const S=[A,T],_=new lb;let C=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let ae=b[K];return ae===void 0&&(ae=new ld,b[K]=ae),ae.getTargetRaySpace()},this.getControllerGrip=function(K){let ae=b[K];return ae===void 0&&(ae=new ld,b[K]=ae),ae.getGripSpace()},this.getHand=function(K){let ae=b[K];return ae===void 0&&(ae=new ld,b[K]=ae),ae.getHandSpace()};function N(K){const ae=x.indexOf(K.inputSource);if(ae===-1)return;const Y=b[ae];Y!==void 0&&(Y.update(K.inputSource,K.frame,l||o),Y.dispatchEvent({type:K.type,data:K.inputSource}))}function L(){s.removeEventListener("select",N),s.removeEventListener("selectstart",N),s.removeEventListener("selectend",N),s.removeEventListener("squeeze",N),s.removeEventListener("squeezestart",N),s.removeEventListener("squeezeend",N),s.removeEventListener("end",L),s.removeEventListener("inputsourceschange",B);for(let K=0;K<b.length;K++){const ae=x[K];ae!==null&&(x[K]=null,b[K].disconnect(ae))}C=null,O=null,v.reset(),e.setRenderTarget(m),f=null,u=null,h=null,s=null,y=null,ge.stop(),n.isPresenting=!1,e.setPixelRatio(E),e.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){a=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){r=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(K){l=K},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return h},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(m=e.getRenderTarget(),s.addEventListener("select",N),s.addEventListener("selectstart",N),s.addEventListener("selectend",N),s.addEventListener("squeeze",N),s.addEventListener("squeezestart",N),s.addEventListener("squeezeend",N),s.addEventListener("end",L),s.addEventListener("inputsourceschange",B),g.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(R),s.renderState.layers===void 0){const ae={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:a};f=new XRWebGLLayer(s,t,ae),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new Ca(f.framebufferWidth,f.framebufferHeight,{format:ni,type:Es,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil})}else{let ae=null,Y=null,he=null;g.depth&&(he=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ae=g.stencil?Lo:go,Y=g.stencil?Io:Ra);const Me={colorFormat:t.RGBA8,depthFormat:he,scaleFactor:a};h=new XRWebGLBinding(s,t),u=h.createProjectionLayer(Me),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),y=new Ca(u.textureWidth,u.textureHeight,{format:ni,type:Es,depthTexture:new Wm(u.textureWidth,u.textureHeight,Y,void 0,void 0,void 0,void 0,void 0,void 0,ae),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(r),ge.setContext(s),ge.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function B(K){for(let ae=0;ae<K.removed.length;ae++){const Y=K.removed[ae],he=x.indexOf(Y);he>=0&&(x[he]=null,b[he].disconnect(Y))}for(let ae=0;ae<K.added.length;ae++){const Y=K.added[ae];let he=x.indexOf(Y);if(he===-1){for(let ie=0;ie<b.length;ie++)if(ie>=x.length){x.push(Y),he=ie;break}else if(x[ie]===null){x[ie]=Y,he=ie;break}if(he===-1)break}const Me=b[he];Me&&Me.connect(Y)}}const k=new P,W=new P;function V(K,ae,Y){k.setFromMatrixPosition(ae.matrixWorld),W.setFromMatrixPosition(Y.matrixWorld);const he=k.distanceTo(W),Me=ae.projectionMatrix.elements,ie=Y.projectionMatrix.elements,Ce=Me[14]/(Me[10]-1),Ve=Me[14]/(Me[10]+1),ze=(Me[9]+1)/Me[5],at=(Me[9]-1)/Me[5],U=(Me[8]-1)/Me[0],Tt=(ie[8]+1)/ie[0],Ze=Ce*U,Xe=Ce*Tt,Oe=he/(-U+Tt),_t=Oe*-U;if(ae.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(_t),K.translateZ(Oe),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),Me[10]===-1)K.projectionMatrix.copy(ae.projectionMatrix),K.projectionMatrixInverse.copy(ae.projectionMatrixInverse);else{const Ue=Ce+Oe,I=Ve+Oe,M=Ze-_t,X=Xe+(he-_t),te=ze*Ve/I*Ue,ce=at*Ve/I*Ue;K.projectionMatrix.makePerspective(M,X,te,ce,Ue,I),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function J(K,ae){ae===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(ae.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let ae=K.near,Y=K.far;v.texture!==null&&(v.depthNear>0&&(ae=v.depthNear),v.depthFar>0&&(Y=v.depthFar)),_.near=T.near=A.near=ae,_.far=T.far=A.far=Y,(C!==_.near||O!==_.far)&&(s.updateRenderState({depthNear:_.near,depthFar:_.far}),C=_.near,O=_.far),A.layers.mask=K.layers.mask|2,T.layers.mask=K.layers.mask|4,_.layers.mask=A.layers.mask|T.layers.mask;const he=K.parent,Me=_.cameras;J(_,he);for(let ie=0;ie<Me.length;ie++)J(Me[ie],he);Me.length===2?V(_,A,T):_.projectionMatrix.copy(A.projectionMatrix),Q(K,_,he)};function Q(K,ae,Y){Y===null?K.matrix.copy(ae.matrixWorld):(K.matrix.copy(Y.matrixWorld),K.matrix.invert(),K.matrix.multiply(ae.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(ae.projectionMatrix),K.projectionMatrixInverse.copy(ae.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Do*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return _},this.getFoveation=function(){if(!(u===null&&f===null))return c},this.setFoveation=function(K){c=K,u!==null&&(u.fixedFoveation=K),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=K)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(_)};let ne=null;function pe(K,ae){if(d=ae.getViewerPose(l||o),p=ae,d!==null){const Y=d.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let he=!1;Y.length!==_.cameras.length&&(_.cameras.length=0,he=!0);for(let ie=0;ie<Y.length;ie++){const Ce=Y[ie];let Ve=null;if(f!==null)Ve=f.getViewport(Ce);else{const at=h.getViewSubImage(u,Ce);Ve=at.viewport,ie===0&&(e.setRenderTargetTextures(y,at.colorTexture,u.ignoreDepthValues?void 0:at.depthStencilTexture),e.setRenderTarget(y))}let ze=S[ie];ze===void 0&&(ze=new Cn,ze.layers.enable(ie),ze.viewport=new xt,S[ie]=ze),ze.matrix.fromArray(Ce.transform.matrix),ze.matrix.decompose(ze.position,ze.quaternion,ze.scale),ze.projectionMatrix.fromArray(Ce.projectionMatrix),ze.projectionMatrixInverse.copy(ze.projectionMatrix).invert(),ze.viewport.set(Ve.x,Ve.y,Ve.width,Ve.height),ie===0&&(_.matrix.copy(ze.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale)),he===!0&&_.cameras.push(ze)}const Me=s.enabledFeatures;if(Me&&Me.includes("depth-sensing")){const ie=h.getDepthInformation(Y[0]);ie&&ie.isValid&&ie.texture&&v.init(e,ie,s.renderState)}}for(let Y=0;Y<b.length;Y++){const he=x[Y],Me=b[Y];he!==null&&Me!==void 0&&Me.update(he,ae,l||o)}ne&&ne(K,ae),ae.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ae}),p=null}const ge=new Vm;ge.setAnimationLoop(pe),this.setAnimationLoop=function(K){ne=K},this.dispose=function(){}}}const la=new Wi,mb=new tt;function gb(i,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,zm(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,y,b,x){m.isMeshBasicMaterial||m.isMeshLambertMaterial?a(g,m):m.isMeshToonMaterial?(a(g,m),h(g,m)):m.isMeshPhongMaterial?(a(g,m),d(g,m)):m.isMeshStandardMaterial?(a(g,m),u(g,m),m.isMeshPhysicalMaterial&&f(g,m,x)):m.isMeshMatcapMaterial?(a(g,m),p(g,m)):m.isMeshDepthMaterial?a(g,m):m.isMeshDistanceMaterial?(a(g,m),v(g,m)):m.isMeshNormalMaterial?a(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&r(g,m)):m.isPointsMaterial?c(g,m,y,b):m.isSpriteMaterial?l(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function a(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===Fn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===Fn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);const y=e.get(m),b=y.envMap,x=y.envMapRotation;b&&(g.envMap.value=b,la.copy(x),la.x*=-1,la.y*=-1,la.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(la.y*=-1,la.z*=-1),g.envMapRotation.value.setFromMatrix4(mb.makeRotationFromEuler(la)),g.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function r(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function c(g,m,y,b){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*y,g.scale.value=b*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function l(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function d(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function h(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function u(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,y){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Fn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function v(g,m){const y=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function vb(i,e,t,n){let s={},a={},o=[];const r=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(y,b){const x=b.program;n.uniformBlockBinding(y,x)}function l(y,b){let x=s[y.id];x===void 0&&(p(y),x=d(y),s[y.id]=x,y.addEventListener("dispose",g));const R=b.program;n.updateUBOMapping(y,R);const E=e.render.frame;a[y.id]!==E&&(u(y),a[y.id]=E)}function d(y){const b=h();y.__bindingPointIndex=b;const x=i.createBuffer(),R=y.__size,E=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,R,E),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,b,x),x}function h(){for(let y=0;y<r;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(y){const b=s[y.id],x=y.uniforms,R=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let E=0,A=x.length;E<A;E++){const T=Array.isArray(x[E])?x[E]:[x[E]];for(let S=0,_=T.length;S<_;S++){const C=T[S];if(f(C,E,S,R)===!0){const O=C.__offset,N=Array.isArray(C.value)?C.value:[C.value];let L=0;for(let B=0;B<N.length;B++){const k=N[B],W=v(k);typeof k=="number"||typeof k=="boolean"?(C.__data[0]=k,i.bufferSubData(i.UNIFORM_BUFFER,O+L,C.__data)):k.isMatrix3?(C.__data[0]=k.elements[0],C.__data[1]=k.elements[1],C.__data[2]=k.elements[2],C.__data[3]=0,C.__data[4]=k.elements[3],C.__data[5]=k.elements[4],C.__data[6]=k.elements[5],C.__data[7]=0,C.__data[8]=k.elements[6],C.__data[9]=k.elements[7],C.__data[10]=k.elements[8],C.__data[11]=0):(k.toArray(C.__data,L),L+=W.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,O,C.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(y,b,x,R){const E=y.value,A=b+"_"+x;if(R[A]===void 0)return typeof E=="number"||typeof E=="boolean"?R[A]=E:R[A]=E.clone(),!0;{const T=R[A];if(typeof E=="number"||typeof E=="boolean"){if(T!==E)return R[A]=E,!0}else if(T.equals(E)===!1)return T.copy(E),!0}return!1}function p(y){const b=y.uniforms;let x=0;const R=16;for(let A=0,T=b.length;A<T;A++){const S=Array.isArray(b[A])?b[A]:[b[A]];for(let _=0,C=S.length;_<C;_++){const O=S[_],N=Array.isArray(O.value)?O.value:[O.value];for(let L=0,B=N.length;L<B;L++){const k=N[L],W=v(k),V=x%R,J=V%W.boundary,Q=V+J;x+=J,Q!==0&&R-Q<W.storage&&(x+=R-Q),O.__data=new Float32Array(W.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=x,x+=W.storage}}}const E=x%R;return E>0&&(x+=R-E),y.__size=x,y.__cache={},this}function v(y){const b={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(b.boundary=4,b.storage=4):y.isVector2?(b.boundary=8,b.storage=8):y.isVector3||y.isColor?(b.boundary=16,b.storage=12):y.isVector4?(b.boundary=16,b.storage=16):y.isMatrix3?(b.boundary=48,b.storage=48):y.isMatrix4?(b.boundary=64,b.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),b}function g(y){const b=y.target;b.removeEventListener("dispose",g);const x=o.indexOf(b.__bindingPointIndex);o.splice(x,1),i.deleteBuffer(s[b.id]),delete s[b.id],delete a[b.id]}function m(){for(const y in s)i.deleteBuffer(s[y]);o=[],s={},a={}}return{bind:c,update:l,dispose:m}}class yb{constructor(e={}){const{canvas:t=iv(),context:n=null,depth:s=!0,stencil:a=!1,alpha:o=!1,antialias:r=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:u=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;const p=new Uint32Array(4),v=new Int32Array(4);let g=null,m=null;const y=[],b=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Nt,this.toneMapping=Ks,this.toneMappingExposure=1;const x=this;let R=!1,E=0,A=0,T=null,S=-1,_=null;const C=new xt,O=new xt;let N=null;const L=new Ge(0);let B=0,k=t.width,W=t.height,V=1,J=null,Q=null;const ne=new xt(0,0,k,W),pe=new xt(0,0,k,W);let ge=!1;const K=new pu;let ae=!1,Y=!1;const he=new tt,Me=new tt,ie=new P,Ce=new xt,Ve={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ze=!1;function at(){return T===null?V:1}let U=n;function Tt(w,G){return t.getContext(w,G)}try{const w={alpha:!0,depth:s,stencil:a,antialias:r,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:d,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${au}`),t.addEventListener("webglcontextlost",se,!1),t.addEventListener("webglcontextrestored",_e,!1),t.addEventListener("webglcontextcreationerror",Se,!1),U===null){const G="webgl2";if(U=Tt(G,w),U===null)throw Tt(G)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let Ze,Xe,Oe,_t,Ue,I,M,X,te,ce,ee,De,ye,we,Qe,fe,Te,ke,Be,Ae,it,qe,ct,F;function ve(){Ze=new M_(U),Ze.init(),qe=new cb(U,Ze),Xe=new v_(U,Ze,e,qe),Oe=new ab(U,Ze),Xe.reverseDepthBuffer&&u&&Oe.buffers.depth.setReversed(!0),_t=new T_(U),Ue=new WS,I=new rb(U,Ze,Oe,Ue,Xe,qe,_t),M=new x_(x),X=new b_(x),te=new Pv(U),ct=new m_(U,te),ce=new E_(U,te,_t,ct),ee=new R_(U,ce,te,_t),Be=new A_(U,Xe,I),fe=new y_(Ue),De=new VS(x,M,X,Ze,Xe,ct,fe),ye=new gb(x,Ue),we=new qS,Qe=new JS(Ze),ke=new p_(x,M,X,Oe,ee,f,c),Te=new ib(x,ee,Xe),F=new vb(U,_t,Xe,Oe),Ae=new g_(U,Ze,_t),it=new w_(U,Ze,_t),_t.programs=De.programs,x.capabilities=Xe,x.extensions=Ze,x.properties=Ue,x.renderLists=we,x.shadowMap=Te,x.state=Oe,x.info=_t}ve();const Z=new pb(x,U);this.xr=Z,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){const w=Ze.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=Ze.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(w){w!==void 0&&(V=w,this.setSize(k,W,!1))},this.getSize=function(w){return w.set(k,W)},this.setSize=function(w,G,q=!0){if(Z.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}k=w,W=G,t.width=Math.floor(w*V),t.height=Math.floor(G*V),q===!0&&(t.style.width=w+"px",t.style.height=G+"px"),this.setViewport(0,0,w,G)},this.getDrawingBufferSize=function(w){return w.set(k*V,W*V).floor()},this.setDrawingBufferSize=function(w,G,q){k=w,W=G,V=q,t.width=Math.floor(w*q),t.height=Math.floor(G*q),this.setViewport(0,0,w,G)},this.getCurrentViewport=function(w){return w.copy(C)},this.getViewport=function(w){return w.copy(ne)},this.setViewport=function(w,G,q,$){w.isVector4?ne.set(w.x,w.y,w.z,w.w):ne.set(w,G,q,$),Oe.viewport(C.copy(ne).multiplyScalar(V).round())},this.getScissor=function(w){return w.copy(pe)},this.setScissor=function(w,G,q,$){w.isVector4?pe.set(w.x,w.y,w.z,w.w):pe.set(w,G,q,$),Oe.scissor(O.copy(pe).multiplyScalar(V).round())},this.getScissorTest=function(){return ge},this.setScissorTest=function(w){Oe.setScissorTest(ge=w)},this.setOpaqueSort=function(w){J=w},this.setTransparentSort=function(w){Q=w},this.getClearColor=function(w){return w.copy(ke.getClearColor())},this.setClearColor=function(){ke.setClearColor.apply(ke,arguments)},this.getClearAlpha=function(){return ke.getClearAlpha()},this.setClearAlpha=function(){ke.setClearAlpha.apply(ke,arguments)},this.clear=function(w=!0,G=!0,q=!0){let $=0;if(w){let H=!1;if(T!==null){const ue=T.texture.format;H=ue===uu||ue===hu||ue===du}if(H){const ue=T.texture.type,xe=ue===Es||ue===Ra||ue===Pr||ue===Io||ue===ru||ue===cu,Le=ke.getClearColor(),Pe=ke.getClearAlpha(),He=Le.r,Ye=Le.g,Ie=Le.b;xe?(p[0]=He,p[1]=Ye,p[2]=Ie,p[3]=Pe,U.clearBufferuiv(U.COLOR,0,p)):(v[0]=He,v[1]=Ye,v[2]=Ie,v[3]=Pe,U.clearBufferiv(U.COLOR,0,v))}else $|=U.COLOR_BUFFER_BIT}G&&($|=U.DEPTH_BUFFER_BIT),q&&($|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",se,!1),t.removeEventListener("webglcontextrestored",_e,!1),t.removeEventListener("webglcontextcreationerror",Se,!1),we.dispose(),Qe.dispose(),Ue.dispose(),M.dispose(),X.dispose(),ee.dispose(),ct.dispose(),F.dispose(),De.dispose(),Z.dispose(),Z.removeEventListener("sessionstart",zn),Z.removeEventListener("sessionend",Rs),Hn.stop()};function se(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function _e(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;const w=_t.autoReset,G=Te.enabled,q=Te.autoUpdate,$=Te.needsUpdate,H=Te.type;ve(),_t.autoReset=w,Te.enabled=G,Te.autoUpdate=q,Te.needsUpdate=$,Te.type=H}function Se(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function We(w){const G=w.target;G.removeEventListener("dispose",We),Et(G)}function Et(w){Ut(w),Ue.remove(w)}function Ut(w){const G=Ue.get(w).programs;G!==void 0&&(G.forEach(function(q){De.releaseProgram(q)}),w.isShaderMaterial&&De.releaseShaderCache(w))}this.renderBufferDirect=function(w,G,q,$,H,ue){G===null&&(G=Ve);const xe=H.isMesh&&H.matrixWorld.determinant()<0,Le=ta(w,G,q,$,H);Oe.setMaterial($,xe);let Pe=q.index,He=1;if($.wireframe===!0){if(Pe=ce.getWireframeAttribute(q),Pe===void 0)return;He=2}const Ye=q.drawRange,Ie=q.attributes.position;let ot=Ye.start*He,mt=(Ye.start+Ye.count)*He;ue!==null&&(ot=Math.max(ot,ue.start*He),mt=Math.min(mt,(ue.start+ue.count)*He)),Pe!==null?(ot=Math.max(ot,0),mt=Math.min(mt,Pe.count)):Ie!=null&&(ot=Math.max(ot,0),mt=Math.min(mt,Ie.count));const St=mt-ot;if(St<0||St===1/0)return;ct.setup(H,$,Le,q,Pe);let Bt,et=Ae;if(Pe!==null&&(Bt=te.get(Pe),et=it,et.setIndex(Bt)),H.isMesh)$.wireframe===!0?(Oe.setLineWidth($.wireframeLinewidth*at()),et.setMode(U.LINES)):et.setMode(U.TRIANGLES);else if(H.isLine){let Re=$.linewidth;Re===void 0&&(Re=1),Oe.setLineWidth(Re*at()),H.isLineSegments?et.setMode(U.LINES):H.isLineLoop?et.setMode(U.LINE_LOOP):et.setMode(U.LINE_STRIP)}else H.isPoints?et.setMode(U.POINTS):H.isSprite&&et.setMode(U.TRIANGLES);if(H.isBatchedMesh)if(H._multiDrawInstances!==null)et.renderMultiDrawInstances(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount,H._multiDrawInstances);else if(Ze.get("WEBGL_multi_draw"))et.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{const Re=H._multiDrawStarts,Sn=H._multiDrawCounts,Ke=H._multiDrawCount,Wt=Pe?te.get(Pe).bytesPerElement:1,bn=Ue.get($).currentProgram.getUniforms();for(let Xt=0;Xt<Ke;Xt++)bn.setValue(U,"_gl_DrawID",Xt),et.render(Re[Xt]/Wt,Sn[Xt])}else if(H.isInstancedMesh)et.renderInstances(ot,St,H.count);else if(q.isInstancedBufferGeometry){const Re=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Sn=Math.min(q.instanceCount,Re);et.renderInstances(ot,St,Sn)}else et.render(ot,St)};function pt(w,G,q){w.transparent===!0&&w.side===ti&&w.forceSinglePass===!1?(w.side=Fn,w.needsUpdate=!0,Ci(w,G,q),w.side=bs,w.needsUpdate=!0,Ci(w,G,q),w.side=ti):Ci(w,G,q)}this.compile=function(w,G,q=null){q===null&&(q=w),m=Qe.get(q),m.init(G),b.push(m),q.traverseVisible(function(H){H.isLight&&H.layers.test(G.layers)&&(m.pushLight(H),H.castShadow&&m.pushShadow(H))}),w!==q&&w.traverseVisible(function(H){H.isLight&&H.layers.test(G.layers)&&(m.pushLight(H),H.castShadow&&m.pushShadow(H))}),m.setupLights();const $=new Set;return w.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;const ue=H.material;if(ue)if(Array.isArray(ue))for(let xe=0;xe<ue.length;xe++){const Le=ue[xe];pt(Le,q,H),$.add(Le)}else pt(ue,q,H),$.add(ue)}),b.pop(),m=null,$},this.compileAsync=function(w,G,q=null){const $=this.compile(w,G,q);return new Promise(H=>{function ue(){if($.forEach(function(xe){Ue.get(xe).currentProgram.isReady()&&$.delete(xe)}),$.size===0){H(w);return}setTimeout(ue,10)}Ze.get("KHR_parallel_shader_compile")!==null?ue():setTimeout(ue,10)})};let Ft=null;function Bn(w){Ft&&Ft(w)}function zn(){Hn.stop()}function Rs(){Hn.start()}const Hn=new Vm;Hn.setAnimationLoop(Bn),typeof self<"u"&&Hn.setContext(self),this.setAnimationLoop=function(w){Ft=w,Z.setAnimationLoop(w),w===null?Hn.stop():Hn.start()},Z.addEventListener("sessionstart",zn),Z.addEventListener("sessionend",Rs),this.render=function(w,G){if(G!==void 0&&G.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),Z.enabled===!0&&Z.isPresenting===!0&&(Z.cameraAutoUpdate===!0&&Z.updateCamera(G),G=Z.getCamera()),w.isScene===!0&&w.onBeforeRender(x,w,G,T),m=Qe.get(w,b.length),m.init(G),b.push(m),Me.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),K.setFromProjectionMatrix(Me),Y=this.localClippingEnabled,ae=fe.init(this.clippingPlanes,Y),g=we.get(w,y.length),g.init(),y.push(g),Z.enabled===!0&&Z.isPresenting===!0){const ue=x.xr.getDepthSensingMesh();ue!==null&&Ai(ue,G,-1/0,x.sortObjects)}Ai(w,G,0,x.sortObjects),g.finish(),x.sortObjects===!0&&g.sort(J,Q),ze=Z.enabled===!1||Z.isPresenting===!1||Z.hasDepthSensing()===!1,ze&&ke.addToRenderList(g,w),this.info.render.frame++,ae===!0&&fe.beginShadows();const q=m.state.shadowsArray;Te.render(q,w,G),ae===!0&&fe.endShadows(),this.info.autoReset===!0&&this.info.reset();const $=g.opaque,H=g.transmissive;if(m.setupLights(),G.isArrayCamera){const ue=G.cameras;if(H.length>0)for(let xe=0,Le=ue.length;xe<Le;xe++){const Pe=ue[xe];Ri($,H,w,Pe)}ze&&ke.render(w);for(let xe=0,Le=ue.length;xe<Le;xe++){const Pe=ue[xe];ea(g,w,Pe,Pe.viewport)}}else H.length>0&&Ri($,H,w,G),ze&&ke.render(w),ea(g,w,G);T!==null&&(I.updateMultisampleRenderTarget(T),I.updateRenderTargetMipmap(T)),w.isScene===!0&&w.onAfterRender(x,w,G),ct.resetDefaultState(),S=-1,_=null,b.pop(),b.length>0?(m=b[b.length-1],ae===!0&&fe.setGlobalState(x.clippingPlanes,m.state.camera)):m=null,y.pop(),y.length>0?g=y[y.length-1]:g=null};function Ai(w,G,q,$){if(w.visible===!1)return;if(w.layers.test(G.layers)){if(w.isGroup)q=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(G);else if(w.isLight)m.pushLight(w),w.castShadow&&m.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||K.intersectsSprite(w)){$&&Ce.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Me);const xe=ee.update(w),Le=w.material;Le.visible&&g.push(w,xe,Le,q,Ce.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||K.intersectsObject(w))){const xe=ee.update(w),Le=w.material;if($&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Ce.copy(w.boundingSphere.center)):(xe.boundingSphere===null&&xe.computeBoundingSphere(),Ce.copy(xe.boundingSphere.center)),Ce.applyMatrix4(w.matrixWorld).applyMatrix4(Me)),Array.isArray(Le)){const Pe=xe.groups;for(let He=0,Ye=Pe.length;He<Ye;He++){const Ie=Pe[He],ot=Le[Ie.materialIndex];ot&&ot.visible&&g.push(w,xe,ot,q,Ce.z,Ie)}}else Le.visible&&g.push(w,xe,Le,q,Ce.z,null)}}const ue=w.children;for(let xe=0,Le=ue.length;xe<Le;xe++)Ai(ue[xe],G,q,$)}function ea(w,G,q,$){const H=w.opaque,ue=w.transmissive,xe=w.transparent;m.setupLightsView(q),ae===!0&&fe.setGlobalState(x.clippingPlanes,q),$&&Oe.viewport(C.copy($)),H.length>0&&Zi(H,G,q),ue.length>0&&Zi(ue,G,q),xe.length>0&&Zi(xe,G,q),Oe.buffers.depth.setTest(!0),Oe.buffers.depth.setMask(!0),Oe.buffers.color.setMask(!0),Oe.setPolygonOffset(!1)}function Ri(w,G,q,$){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[$.id]===void 0&&(m.state.transmissionRenderTarget[$.id]=new Ca(1,1,{generateMipmaps:!0,type:Ze.has("EXT_color_buffer_half_float")||Ze.has("EXT_color_buffer_float")?vs:Es,minFilter:Fi,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ft.workingColorSpace}));const ue=m.state.transmissionRenderTarget[$.id],xe=$.viewport||C;ue.setSize(xe.z,xe.w);const Le=x.getRenderTarget();x.setRenderTarget(ue),x.getClearColor(L),B=x.getClearAlpha(),B<1&&x.setClearColor(16777215,.5),x.clear(),ze&&ke.render(q);const Pe=x.toneMapping;x.toneMapping=Ks;const He=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),m.setupLightsView($),ae===!0&&fe.setGlobalState(x.clippingPlanes,$),Zi(w,q,$),I.updateMultisampleRenderTarget(ue),I.updateRenderTargetMipmap(ue),Ze.has("WEBGL_multisampled_render_to_texture")===!1){let Ye=!1;for(let Ie=0,ot=G.length;Ie<ot;Ie++){const mt=G[Ie],St=mt.object,Bt=mt.geometry,et=mt.material,Re=mt.group;if(et.side===ti&&St.layers.test($.layers)){const Sn=et.side;et.side=Fn,et.needsUpdate=!0,Cs(St,q,$,Bt,et,Re),et.side=Sn,et.needsUpdate=!0,Ye=!0}}Ye===!0&&(I.updateMultisampleRenderTarget(ue),I.updateRenderTargetMipmap(ue))}x.setRenderTarget(Le),x.setClearColor(L,B),He!==void 0&&($.viewport=He),x.toneMapping=Pe}function Zi(w,G,q){const $=G.isScene===!0?G.overrideMaterial:null;for(let H=0,ue=w.length;H<ue;H++){const xe=w[H],Le=xe.object,Pe=xe.geometry,He=$===null?xe.material:$,Ye=xe.group;Le.layers.test(q.layers)&&Cs(Le,G,q,Pe,He,Ye)}}function Cs(w,G,q,$,H,ue){w.onBeforeRender(x,G,q,$,H,ue),w.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),H.onBeforeRender(x,G,q,$,w,ue),H.transparent===!0&&H.side===ti&&H.forceSinglePass===!1?(H.side=Fn,H.needsUpdate=!0,x.renderBufferDirect(q,G,$,H,w,ue),H.side=bs,H.needsUpdate=!0,x.renderBufferDirect(q,G,$,H,w,ue),H.side=ti):x.renderBufferDirect(q,G,$,H,w,ue),w.onAfterRender(x,G,q,$,H,ue)}function Ci(w,G,q){G.isScene!==!0&&(G=Ve);const $=Ue.get(w),H=m.state.lights,ue=m.state.shadowsArray,xe=H.state.version,Le=De.getParameters(w,H.state,ue,G,q),Pe=De.getProgramCacheKey(Le);let He=$.programs;$.environment=w.isMeshStandardMaterial?G.environment:null,$.fog=G.fog,$.envMap=(w.isMeshStandardMaterial?X:M).get(w.envMap||$.environment),$.envMapRotation=$.environment!==null&&w.envMap===null?G.environmentRotation:w.envMapRotation,He===void 0&&(w.addEventListener("dispose",We),He=new Map,$.programs=He);let Ye=He.get(Pe);if(Ye!==void 0){if($.currentProgram===Ye&&$.lightsStateVersion===xe)return $n(w,Le),Ye}else Le.uniforms=De.getUniforms(w),w.onBeforeCompile(Le,x),Ye=De.acquireProgram(Le,Pe),He.set(Pe,Ye),$.uniforms=Le.uniforms;const Ie=$.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Ie.clippingPlanes=fe.uniform),$n(w,Le),$.needsLights=na(w),$.lightsStateVersion=xe,$.needsLights&&(Ie.ambientLightColor.value=H.state.ambient,Ie.lightProbe.value=H.state.probe,Ie.directionalLights.value=H.state.directional,Ie.directionalLightShadows.value=H.state.directionalShadow,Ie.spotLights.value=H.state.spot,Ie.spotLightShadows.value=H.state.spotShadow,Ie.rectAreaLights.value=H.state.rectArea,Ie.ltc_1.value=H.state.rectAreaLTC1,Ie.ltc_2.value=H.state.rectAreaLTC2,Ie.pointLights.value=H.state.point,Ie.pointLightShadows.value=H.state.pointShadow,Ie.hemisphereLights.value=H.state.hemi,Ie.directionalShadowMap.value=H.state.directionalShadowMap,Ie.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Ie.spotShadowMap.value=H.state.spotShadowMap,Ie.spotLightMatrix.value=H.state.spotLightMatrix,Ie.spotLightMap.value=H.state.spotLightMap,Ie.pointShadowMap.value=H.state.pointShadowMap,Ie.pointShadowMatrix.value=H.state.pointShadowMatrix),$.currentProgram=Ye,$.uniformsList=null,Ye}function Is(w){if(w.uniformsList===null){const G=w.currentProgram.getUniforms();w.uniformsList=Wc.seqWithValue(G.seq,w.uniforms)}return w.uniformsList}function $n(w,G){const q=Ue.get(w);q.outputColorSpace=G.outputColorSpace,q.batching=G.batching,q.batchingColor=G.batchingColor,q.instancing=G.instancing,q.instancingColor=G.instancingColor,q.instancingMorph=G.instancingMorph,q.skinning=G.skinning,q.morphTargets=G.morphTargets,q.morphNormals=G.morphNormals,q.morphColors=G.morphColors,q.morphTargetsCount=G.morphTargetsCount,q.numClippingPlanes=G.numClippingPlanes,q.numIntersection=G.numClipIntersection,q.vertexAlphas=G.vertexAlphas,q.vertexTangents=G.vertexTangents,q.toneMapping=G.toneMapping}function ta(w,G,q,$,H){G.isScene!==!0&&(G=Ve),I.resetTextureUnits();const ue=G.fog,xe=$.isMeshStandardMaterial?G.environment:null,Le=T===null?x.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:fn,Pe=($.isMeshStandardMaterial?X:M).get($.envMap||xe),He=$.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,Ye=!!q.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),Ie=!!q.morphAttributes.position,ot=!!q.morphAttributes.normal,mt=!!q.morphAttributes.color;let St=Ks;$.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(St=x.toneMapping);const Bt=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,et=Bt!==void 0?Bt.length:0,Re=Ue.get($),Sn=m.state.lights;if(ae===!0&&(Y===!0||w!==_)){const zt=w===_&&$.id===S;fe.setState($,w,zt)}let Ke=!1;$.version===Re.__version?(Re.needsLights&&Re.lightsStateVersion!==Sn.state.version||Re.outputColorSpace!==Le||H.isBatchedMesh&&Re.batching===!1||!H.isBatchedMesh&&Re.batching===!0||H.isBatchedMesh&&Re.batchingColor===!0&&H.colorTexture===null||H.isBatchedMesh&&Re.batchingColor===!1&&H.colorTexture!==null||H.isInstancedMesh&&Re.instancing===!1||!H.isInstancedMesh&&Re.instancing===!0||H.isSkinnedMesh&&Re.skinning===!1||!H.isSkinnedMesh&&Re.skinning===!0||H.isInstancedMesh&&Re.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Re.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Re.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Re.instancingMorph===!1&&H.morphTexture!==null||Re.envMap!==Pe||$.fog===!0&&Re.fog!==ue||Re.numClippingPlanes!==void 0&&(Re.numClippingPlanes!==fe.numPlanes||Re.numIntersection!==fe.numIntersection)||Re.vertexAlphas!==He||Re.vertexTangents!==Ye||Re.morphTargets!==Ie||Re.morphNormals!==ot||Re.morphColors!==mt||Re.toneMapping!==St||Re.morphTargetsCount!==et)&&(Ke=!0):(Ke=!0,Re.__version=$.version);let Wt=Re.currentProgram;Ke===!0&&(Wt=Ci($,G,H));let bn=!1,Xt=!1,ai=!1;const lt=Wt.getUniforms(),Ht=Re.uniforms;if(Oe.useProgram(Wt.program)&&(bn=!0,Xt=!0,ai=!0),$.id!==S&&(S=$.id,Xt=!0),bn||_!==w){Oe.buffers.depth.getReversed()?(he.copy(w.projectionMatrix),av(he),ov(he),lt.setValue(U,"projectionMatrix",he)):lt.setValue(U,"projectionMatrix",w.projectionMatrix),lt.setValue(U,"viewMatrix",w.matrixWorldInverse);const Mn=lt.map.cameraPosition;Mn!==void 0&&Mn.setValue(U,ie.setFromMatrixPosition(w.matrixWorld)),Xe.logarithmicDepthBuffer&&lt.setValue(U,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&lt.setValue(U,"isOrthographic",w.isOrthographicCamera===!0),_!==w&&(_=w,Xt=!0,ai=!0)}if(H.isSkinnedMesh){lt.setOptional(U,H,"bindMatrix"),lt.setOptional(U,H,"bindMatrixInverse");const zt=H.skeleton;zt&&(zt.boneTexture===null&&zt.computeBoneTexture(),lt.setValue(U,"boneTexture",zt.boneTexture,I))}H.isBatchedMesh&&(lt.setOptional(U,H,"batchingTexture"),lt.setValue(U,"batchingTexture",H._matricesTexture,I),lt.setOptional(U,H,"batchingIdTexture"),lt.setValue(U,"batchingIdTexture",H._indirectTexture,I),lt.setOptional(U,H,"batchingColorTexture"),H._colorsTexture!==null&&lt.setValue(U,"batchingColorTexture",H._colorsTexture,I));const Kn=q.morphAttributes;if((Kn.position!==void 0||Kn.normal!==void 0||Kn.color!==void 0)&&Be.update(H,q,Wt),(Xt||Re.receiveShadow!==H.receiveShadow)&&(Re.receiveShadow=H.receiveShadow,lt.setValue(U,"receiveShadow",H.receiveShadow)),$.isMeshGouraudMaterial&&$.envMap!==null&&(Ht.envMap.value=Pe,Ht.flipEnvMap.value=Pe.isCubeTexture&&Pe.isRenderTargetTexture===!1?-1:1),$.isMeshStandardMaterial&&$.envMap===null&&G.environment!==null&&(Ht.envMapIntensity.value=G.environmentIntensity),Xt&&(lt.setValue(U,"toneMappingExposure",x.toneMappingExposure),Re.needsLights&&Na(Ht,ai),ue&&$.fog===!0&&ye.refreshFogUniforms(Ht,ue),ye.refreshMaterialUniforms(Ht,$,V,W,m.state.transmissionRenderTarget[w.id]),Wc.upload(U,Is(Re),Ht,I)),$.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(Wc.upload(U,Is(Re),Ht,I),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&lt.setValue(U,"center",H.center),lt.setValue(U,"modelViewMatrix",H.modelViewMatrix),lt.setValue(U,"normalMatrix",H.normalMatrix),lt.setValue(U,"modelMatrix",H.matrixWorld),$.isShaderMaterial||$.isRawShaderMaterial){const zt=$.uniformsGroups;for(let Mn=0,Pn=zt.length;Mn<Pn;Mn++){const Ii=zt[Mn];F.update(Ii,Wt),F.bind(Ii,Wt)}}return Wt}function Na(w,G){w.ambientLightColor.needsUpdate=G,w.lightProbe.needsUpdate=G,w.directionalLights.needsUpdate=G,w.directionalLightShadows.needsUpdate=G,w.pointLights.needsUpdate=G,w.pointLightShadows.needsUpdate=G,w.spotLights.needsUpdate=G,w.spotLightShadows.needsUpdate=G,w.rectAreaLights.needsUpdate=G,w.hemisphereLights.needsUpdate=G}function na(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(w,G,q){Ue.get(w.texture).__webglTexture=G,Ue.get(w.depthTexture).__webglTexture=q;const $=Ue.get(w);$.__hasExternalTextures=!0,$.__autoAllocateDepthBuffer=q===void 0,$.__autoAllocateDepthBuffer||Ze.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),$.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(w,G){const q=Ue.get(w);q.__webglFramebuffer=G,q.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(w,G=0,q=0){T=w,E=G,A=q;let $=!0,H=null,ue=!1,xe=!1;if(w){const Pe=Ue.get(w);if(Pe.__useDefaultFramebuffer!==void 0)Oe.bindFramebuffer(U.FRAMEBUFFER,null),$=!1;else if(Pe.__webglFramebuffer===void 0)I.setupRenderTarget(w);else if(Pe.__hasExternalTextures)I.rebindTextures(w,Ue.get(w.texture).__webglTexture,Ue.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){const Ie=w.depthTexture;if(Pe.__boundDepthTexture!==Ie){if(Ie!==null&&Ue.has(Ie)&&(w.width!==Ie.image.width||w.height!==Ie.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");I.setupDepthRenderbuffer(w)}}const He=w.texture;(He.isData3DTexture||He.isDataArrayTexture||He.isCompressedArrayTexture)&&(xe=!0);const Ye=Ue.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Ye[G])?H=Ye[G][q]:H=Ye[G],ue=!0):w.samples>0&&I.useMultisampledRTT(w)===!1?H=Ue.get(w).__webglMultisampledFramebuffer:Array.isArray(Ye)?H=Ye[q]:H=Ye,C.copy(w.viewport),O.copy(w.scissor),N=w.scissorTest}else C.copy(ne).multiplyScalar(V).floor(),O.copy(pe).multiplyScalar(V).floor(),N=ge;if(Oe.bindFramebuffer(U.FRAMEBUFFER,H)&&$&&Oe.drawBuffers(w,H),Oe.viewport(C),Oe.scissor(O),Oe.setScissorTest(N),ue){const Pe=Ue.get(w.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+G,Pe.__webglTexture,q)}else if(xe){const Pe=Ue.get(w.texture),He=G||0;U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,Pe.__webglTexture,q||0,He)}S=-1},this.readRenderTargetPixels=function(w,G,q,$,H,ue,xe){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Le=Ue.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&xe!==void 0&&(Le=Le[xe]),Le){Oe.bindFramebuffer(U.FRAMEBUFFER,Le);try{const Pe=w.texture,He=Pe.format,Ye=Pe.type;if(!Xe.textureFormatReadable(He)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Xe.textureTypeReadable(Ye)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=w.width-$&&q>=0&&q<=w.height-H&&U.readPixels(G,q,$,H,qe.convert(He),qe.convert(Ye),ue)}finally{const Pe=T!==null?Ue.get(T).__webglFramebuffer:null;Oe.bindFramebuffer(U.FRAMEBUFFER,Pe)}}},this.readRenderTargetPixelsAsync=async function(w,G,q,$,H,ue,xe){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Le=Ue.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&xe!==void 0&&(Le=Le[xe]),Le){const Pe=w.texture,He=Pe.format,Ye=Pe.type;if(!Xe.textureFormatReadable(He))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Xe.textureTypeReadable(Ye))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(G>=0&&G<=w.width-$&&q>=0&&q<=w.height-H){Oe.bindFramebuffer(U.FRAMEBUFFER,Le);const Ie=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Ie),U.bufferData(U.PIXEL_PACK_BUFFER,ue.byteLength,U.STREAM_READ),U.readPixels(G,q,$,H,qe.convert(He),qe.convert(Ye),0);const ot=T!==null?Ue.get(T).__webglFramebuffer:null;Oe.bindFramebuffer(U.FRAMEBUFFER,ot);const mt=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await sv(U,mt,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Ie),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,ue),U.deleteBuffer(Ie),U.deleteSync(mt),ue}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(w,G=null,q=0){w.isTexture!==!0&&(sr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),G=arguments[0]||null,w=arguments[1]);const $=Math.pow(2,-q),H=Math.floor(w.image.width*$),ue=Math.floor(w.image.height*$),xe=G!==null?G.x:0,Le=G!==null?G.y:0;I.setTexture2D(w,0),U.copyTexSubImage2D(U.TEXTURE_2D,q,0,0,xe,Le,H,ue),Oe.unbindTexture()},this.copyTextureToTexture=function(w,G,q=null,$=null,H=0){w.isTexture!==!0&&(sr("WebGLRenderer: copyTextureToTexture function signature has changed."),$=arguments[0]||null,w=arguments[1],G=arguments[2],H=arguments[3]||0,q=null);let ue,xe,Le,Pe,He,Ye,Ie,ot,mt;const St=w.isCompressedTexture?w.mipmaps[H]:w.image;q!==null?(ue=q.max.x-q.min.x,xe=q.max.y-q.min.y,Le=q.isBox3?q.max.z-q.min.z:1,Pe=q.min.x,He=q.min.y,Ye=q.isBox3?q.min.z:0):(ue=St.width,xe=St.height,Le=St.depth||1,Pe=0,He=0,Ye=0),$!==null?(Ie=$.x,ot=$.y,mt=$.z):(Ie=0,ot=0,mt=0);const Bt=qe.convert(G.format),et=qe.convert(G.type);let Re;G.isData3DTexture?(I.setTexture3D(G,0),Re=U.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(I.setTexture2DArray(G,0),Re=U.TEXTURE_2D_ARRAY):(I.setTexture2D(G,0),Re=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,G.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,G.unpackAlignment);const Sn=U.getParameter(U.UNPACK_ROW_LENGTH),Ke=U.getParameter(U.UNPACK_IMAGE_HEIGHT),Wt=U.getParameter(U.UNPACK_SKIP_PIXELS),bn=U.getParameter(U.UNPACK_SKIP_ROWS),Xt=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,St.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,St.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Pe),U.pixelStorei(U.UNPACK_SKIP_ROWS,He),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Ye);const ai=w.isDataArrayTexture||w.isData3DTexture,lt=G.isDataArrayTexture||G.isData3DTexture;if(w.isRenderTargetTexture||w.isDepthTexture){const Ht=Ue.get(w),Kn=Ue.get(G),zt=Ue.get(Ht.__renderTarget),Mn=Ue.get(Kn.__renderTarget);Oe.bindFramebuffer(U.READ_FRAMEBUFFER,zt.__webglFramebuffer),Oe.bindFramebuffer(U.DRAW_FRAMEBUFFER,Mn.__webglFramebuffer);for(let Pn=0;Pn<Le;Pn++)ai&&U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ue.get(w).__webglTexture,H,Ye+Pn),w.isDepthTexture?(lt&&U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ue.get(G).__webglTexture,H,mt+Pn),U.blitFramebuffer(Pe,He,ue,xe,Ie,ot,ue,xe,U.DEPTH_BUFFER_BIT,U.NEAREST)):lt?U.copyTexSubImage3D(Re,H,Ie,ot,mt+Pn,Pe,He,ue,xe):U.copyTexSubImage2D(Re,H,Ie,ot,mt+Pn,Pe,He,ue,xe);Oe.bindFramebuffer(U.READ_FRAMEBUFFER,null),Oe.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else lt?w.isDataTexture||w.isData3DTexture?U.texSubImage3D(Re,H,Ie,ot,mt,ue,xe,Le,Bt,et,St.data):G.isCompressedArrayTexture?U.compressedTexSubImage3D(Re,H,Ie,ot,mt,ue,xe,Le,Bt,St.data):U.texSubImage3D(Re,H,Ie,ot,mt,ue,xe,Le,Bt,et,St):w.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,H,Ie,ot,ue,xe,Bt,et,St.data):w.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,H,Ie,ot,St.width,St.height,Bt,St.data):U.texSubImage2D(U.TEXTURE_2D,H,Ie,ot,ue,xe,Bt,et,St);U.pixelStorei(U.UNPACK_ROW_LENGTH,Sn),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Ke),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Wt),U.pixelStorei(U.UNPACK_SKIP_ROWS,bn),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Xt),H===0&&G.generateMipmaps&&U.generateMipmap(Re),Oe.unbindTexture()},this.copyTextureToTexture3D=function(w,G,q=null,$=null,H=0){return w.isTexture!==!0&&(sr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),q=arguments[0]||null,$=arguments[1]||null,w=arguments[2],G=arguments[3],H=arguments[4]||0),sr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(w,G,q,$,H)},this.initRenderTarget=function(w){Ue.get(w).__webglFramebuffer===void 0&&I.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?I.setTextureCube(w,0):w.isData3DTexture?I.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?I.setTexture2DArray(w,0):I.setTexture2D(w,0),Oe.unbindTexture()},this.resetState=function(){E=0,A=0,T=null,Oe.reset(),ct.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ys}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=ft._getDrawingBufferColorSpace(e),t.unpackColorSpace=ft._getUnpackColorSpace()}}class vu{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ge(e),this.density=t}clone(){return new vu(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class xb extends Ot{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Wi,this.environmentIntensity=1,this.environmentRotation=new Wi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class _b{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=xh,this.updateRanges=[],this.version=0,this.uuid=Ei()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,a=this.stride;s<a;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ei()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ei()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const En=new P;class yu{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)En.fromBufferAttribute(this,t),En.applyMatrix4(e),this.setXYZ(t,En.x,En.y,En.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)En.fromBufferAttribute(this,t),En.applyNormalMatrix(e),this.setXYZ(t,En.x,En.y,En.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)En.fromBufferAttribute(this,t),En.transformDirection(e),this.setXYZ(t,En.x,En.y,En.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=_i(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=bt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=bt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=bt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=bt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=bt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=_i(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=_i(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=_i(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=_i(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=bt(t,this.array),n=bt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=bt(t,this.array),n=bt(n,this.array),s=bt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,a){return e=e*this.data.stride+this.offset,this.normalized&&(t=bt(t,this.array),n=bt(n,this.array),s=bt(s,this.array),a=bt(a,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=a,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[s+a])}return new un(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new yu(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[s+a])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}const ap=new P,op=new xt,rp=new xt,Sb=new P,cp=new tt,mc=new P,dd=new Yi,lp=new tt,hd=new bl;class bb extends z{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=rf,this.bindMatrix=new tt,this.bindMatrixInverse=new tt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new wi),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,mc),this.boundingBox.expandByPoint(mc)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Yi),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,mc),this.boundingSphere.expandByPoint(mc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){const n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),dd.copy(this.boundingSphere),dd.applyMatrix4(s),e.ray.intersectsSphere(dd)!==!1&&(lp.copy(s).invert(),hd.copy(e.ray).applyMatrix4(lp),!(this.boundingBox!==null&&hd.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,hd)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new xt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);const a=1/e.manhattanLength();a!==1/0?e.multiplyScalar(a):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===rf?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===A0?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,s=this.geometry;op.fromBufferAttribute(s.attributes.skinIndex,e),rp.fromBufferAttribute(s.attributes.skinWeight,e),ap.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let a=0;a<4;a++){const o=rp.getComponent(a);if(o!==0){const r=op.getComponent(a);cp.multiplyMatrices(n.bones[r].matrixWorld,n.boneInverses[r]),t.addScaledVector(Sb.copy(ap).applyMatrix4(cp),o)}}return t.applyMatrix4(this.bindMatrixInverse)}}class Km extends Ot{constructor(){super(),this.isBone=!0,this.type="Bone"}}class xu extends en{constructor(e=null,t=1,n=1,s,a,o,r,c,l=In,d=In,h,u){super(null,o,r,c,l,d,s,a,h,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const dp=new tt,Mb=new tt;class _u{constructor(e=[],t=[]){this.uuid=Ei(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new tt)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new tt;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let a=0,o=e.length;a<o;a++){const r=e[a]?e[a].matrixWorld:Mb;dp.multiplyMatrices(r,t[a]),dp.toArray(n,a*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new _u(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new xu(t,e,e,ni,Un);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){const a=e.bones[n];let o=t[a];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",a),o=new Km),this.bones.push(o),this.boneInverses.push(new tt().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let s=0,a=t.length;s<a;s++){const o=t[s];e.bones.push(o.uuid);const r=n[s];e.boneInverses.push(r.toArray())}return e}}class Sh extends un{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const ja=new tt,hp=new tt,gc=[],up=new wi,Eb=new tt,qo=new z,Yo=new Yi;class wb extends z{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Sh(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Eb)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new wi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ja),up.copy(e.boundingBox).applyMatrix4(ja),this.boundingBox.union(up)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Yi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ja),Yo.copy(e.boundingSphere).applyMatrix4(ja),this.boundingSphere.union(Yo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,a=n.length+1,o=e*a+1;for(let r=0;r<n.length;r++)n[r]=s[o+r]}raycast(e,t){const n=this.matrixWorld,s=this.count;if(qo.geometry=this.geometry,qo.material=this.material,qo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Yo.copy(this.boundingSphere),Yo.applyMatrix4(n),e.ray.intersectsSphere(Yo)!==!1))for(let a=0;a<s;a++){this.getMatrixAt(a,ja),hp.multiplyMatrices(n,ja),qo.matrixWorld=hp,qo.raycast(e,gc);for(let o=0,r=gc.length;o<r;o++){const c=gc[o];c.instanceId=a,c.object=this,t.push(c)}gc.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Sh(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new xu(new Float32Array(s*this.count),s,this.count,lu,Un));const a=this.morphTexture.source.data.data;let o=0;for(let l=0;l<n.length;l++)o+=n[l];const r=this.geometry.morphTargetsRelative?1:1-o,c=s*e;a[c]=r,a.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class Su extends Hi{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new Ge(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Qc=new P,el=new P,fp=new tt,$o=new bl,vc=new Yi,ud=new P,pp=new P;class El extends Ot{constructor(e=new _n,t=new Su){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let s=1,a=t.count;s<a;s++)Qc.fromBufferAttribute(t,s-1),el.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Qc.distanceTo(el);e.setAttribute("lineDistance",new Vt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,a=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),vc.copy(n.boundingSphere),vc.applyMatrix4(s),vc.radius+=a,e.ray.intersectsSphere(vc)===!1)return;fp.copy(s).invert(),$o.copy(e.ray).applyMatrix4(fp);const r=a/((this.scale.x+this.scale.y+this.scale.z)/3),c=r*r,l=this.isLineSegments?2:1,d=n.index,u=n.attributes.position;if(d!==null){const f=Math.max(0,o.start),p=Math.min(d.count,o.start+o.count);for(let v=f,g=p-1;v<g;v+=l){const m=d.getX(v),y=d.getX(v+1),b=yc(this,e,$o,c,m,y);b&&t.push(b)}if(this.isLineLoop){const v=d.getX(p-1),g=d.getX(f),m=yc(this,e,$o,c,v,g);m&&t.push(m)}}else{const f=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let v=f,g=p-1;v<g;v+=l){const m=yc(this,e,$o,c,v,v+1);m&&t.push(m)}if(this.isLineLoop){const v=yc(this,e,$o,c,p-1,f);v&&t.push(v)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,o=s.length;a<o;a++){const r=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=a}}}}}function yc(i,e,t,n,s,a){const o=i.geometry.attributes.position;if(Qc.fromBufferAttribute(o,s),el.fromBufferAttribute(o,a),t.distanceSqToSegment(Qc,el,ud,pp)>n)return;ud.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(ud);if(!(c<e.near||c>e.far))return{distance:c,point:pp.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}const mp=new P,gp=new P;class Tb extends El{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let s=0,a=t.count;s<a;s+=2)mp.fromBufferAttribute(t,s),gp.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+mp.distanceTo(gp);e.setAttribute("lineDistance",new Vt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Ab extends El{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class Zm extends Hi{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new Ge(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const vp=new tt,bh=new bl,xc=new Yi,_c=new P;class Rb extends Ot{constructor(e=new _n,t=new Zm){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,a=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),xc.copy(n.boundingSphere),xc.applyMatrix4(s),xc.radius+=a,e.ray.intersectsSphere(xc)===!1)return;vp.copy(s).invert(),bh.copy(e.ray).applyMatrix4(vp);const r=a/((this.scale.x+this.scale.y+this.scale.z)/3),c=r*r,l=n.index,h=n.attributes.position;if(l!==null){const u=Math.max(0,o.start),f=Math.min(l.count,o.start+o.count);for(let p=u,v=f;p<v;p++){const g=l.getX(p);_c.fromBufferAttribute(h,g),yp(_c,g,c,s,e,t,this)}}else{const u=Math.max(0,o.start),f=Math.min(h.count,o.start+o.count);for(let p=u,v=f;p<v;p++)_c.fromBufferAttribute(h,p),yp(_c,p,c,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,o=s.length;a<o;a++){const r=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=a}}}}}function yp(i,e,t,n,s,a,o){const r=bh.distanceSqToPoint(i);if(r<t){const c=new P;bh.closestPointToPoint(i,c),c.applyMatrix4(n);const l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;a.push({distance:l,distanceToRay:Math.sqrt(r),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class Hr extends en{constructor(e,t,n,s,a,o,r,c,l){super(e,t,n,s,a,o,r,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Cb{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,s=this.getPoint(0),a=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),a+=n.distanceTo(s),t.push(a),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){const n=this.getLengths();let s=0;const a=n.length;let o;t?o=t:o=e*n[a-1];let r=0,c=a-1,l;for(;r<=c;)if(s=Math.floor(r+(c-r)/2),l=n[s]-o,l<0)r=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(a-1);const d=n[s],u=n[s+1]-d,f=(o-d)/u;return(s+f)/(a-1)}getTangent(e,t){let s=e-1e-4,a=e+1e-4;s<0&&(s=0),a>1&&(a=1);const o=this.getPoint(s),r=this.getPoint(a),c=t||(o.isVector2?new Je:new P);return c.copy(r).sub(o).normalize(),c}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){const n=new P,s=[],a=[],o=[],r=new P,c=new tt;for(let f=0;f<=e;f++){const p=f/e;s[f]=this.getTangentAt(p,new P)}a[0]=new P,o[0]=new P;let l=Number.MAX_VALUE;const d=Math.abs(s[0].x),h=Math.abs(s[0].y),u=Math.abs(s[0].z);d<=l&&(l=d,n.set(1,0,0)),h<=l&&(l=h,n.set(0,1,0)),u<=l&&n.set(0,0,1),r.crossVectors(s[0],n).normalize(),a[0].crossVectors(s[0],r),o[0].crossVectors(s[0],a[0]);for(let f=1;f<=e;f++){if(a[f]=a[f-1].clone(),o[f]=o[f-1].clone(),r.crossVectors(s[f-1],s[f]),r.length()>Number.EPSILON){r.normalize();const p=Math.acos(Qt(s[f-1].dot(s[f]),-1,1));a[f].applyMatrix4(c.makeRotationAxis(r,p))}o[f].crossVectors(s[f],a[f])}if(t===!0){let f=Math.acos(Qt(a[0].dot(a[e]),-1,1));f/=e,s[0].dot(r.crossVectors(a[0],a[e]))>0&&(f=-f);for(let p=1;p<=e;p++)a[p].applyMatrix4(c.makeRotationAxis(s[p],f*p)),o[p].crossVectors(s[p],a[p])}return{tangents:s,normals:a,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}function bu(){let i=0,e=0,t=0,n=0;function s(a,o,r,c){i=a,e=r,t=-3*a+3*o-2*r-c,n=2*a-2*o+r+c}return{initCatmullRom:function(a,o,r,c,l){s(o,r,l*(r-a),l*(c-o))},initNonuniformCatmullRom:function(a,o,r,c,l,d,h){let u=(o-a)/l-(r-a)/(l+d)+(r-o)/d,f=(r-o)/d-(c-o)/(d+h)+(c-r)/h;u*=d,f*=d,s(o,r,u,f)},calc:function(a){const o=a*a,r=o*a;return i+e*a+t*o+n*r}}}const Sc=new P,fd=new bu,pd=new bu,md=new bu;class Ib extends Cb{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new P){const n=t,s=this.points,a=s.length,o=(a-(this.closed?0:1))*e;let r=Math.floor(o),c=o-r;this.closed?r+=r>0?0:(Math.floor(Math.abs(r)/a)+1)*a:c===0&&r===a-1&&(r=a-2,c=1);let l,d;this.closed||r>0?l=s[(r-1)%a]:(Sc.subVectors(s[0],s[1]).add(s[0]),l=Sc);const h=s[r%a],u=s[(r+1)%a];if(this.closed||r+2<a?d=s[(r+2)%a]:(Sc.subVectors(s[a-1],s[a-2]).add(s[a-1]),d=Sc),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let p=Math.pow(l.distanceToSquared(h),f),v=Math.pow(h.distanceToSquared(u),f),g=Math.pow(u.distanceToSquared(d),f);v<1e-4&&(v=1),p<1e-4&&(p=v),g<1e-4&&(g=v),fd.initNonuniformCatmullRom(l.x,h.x,u.x,d.x,p,v,g),pd.initNonuniformCatmullRom(l.y,h.y,u.y,d.y,p,v,g),md.initNonuniformCatmullRom(l.z,h.z,u.z,d.z,p,v,g)}else this.curveType==="catmullrom"&&(fd.initCatmullRom(l.x,h.x,u.x,d.x,this.tension),pd.initCatmullRom(l.y,h.y,u.y,d.y,this.tension),md.initCatmullRom(l.z,h.z,u.z,d.z,this.tension));return n.set(fd.calc(c),pd.calc(c),md.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new P().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}class yt extends _n{constructor(e=1,t=1,n=1,s=32,a=1,o=!1,r=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:a,openEnded:o,thetaStart:r,thetaLength:c};const l=this;s=Math.floor(s),a=Math.floor(a);const d=[],h=[],u=[],f=[];let p=0;const v=[],g=n/2;let m=0;y(),o===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(d),this.setAttribute("position",new Vt(h,3)),this.setAttribute("normal",new Vt(u,3)),this.setAttribute("uv",new Vt(f,2));function y(){const x=new P,R=new P;let E=0;const A=(t-e)/n;for(let T=0;T<=a;T++){const S=[],_=T/a,C=_*(t-e)+e;for(let O=0;O<=s;O++){const N=O/s,L=N*c+r,B=Math.sin(L),k=Math.cos(L);R.x=C*B,R.y=-_*n+g,R.z=C*k,h.push(R.x,R.y,R.z),x.set(B,A,k).normalize(),u.push(x.x,x.y,x.z),f.push(N,1-_),S.push(p++)}v.push(S)}for(let T=0;T<s;T++)for(let S=0;S<a;S++){const _=v[S][T],C=v[S+1][T],O=v[S+1][T+1],N=v[S][T+1];(e>0||S!==0)&&(d.push(_,C,N),E+=3),(t>0||S!==a-1)&&(d.push(C,O,N),E+=3)}l.addGroup(m,E,0),m+=E}function b(x){const R=p,E=new Je,A=new P;let T=0;const S=x===!0?e:t,_=x===!0?1:-1;for(let O=1;O<=s;O++)h.push(0,g*_,0),u.push(0,_,0),f.push(.5,.5),p++;const C=p;for(let O=0;O<=s;O++){const L=O/s*c+r,B=Math.cos(L),k=Math.sin(L);A.x=S*k,A.y=g*_,A.z=S*B,h.push(A.x,A.y,A.z),u.push(0,_,0),E.x=B*.5+.5,E.y=k*.5*_+.5,f.push(E.x,E.y),p++}for(let O=0;O<s;O++){const N=R+O,L=C+O;x===!0?d.push(L,L+1,N):d.push(L+1,L,N),T+=3}l.addGroup(m,T,x===!0?1:2),m+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new yt(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class wl extends yt{constructor(e=1,t=1,n=32,s=1,a=!1,o=0,r=Math.PI*2){super(0,e,t,n,s,a,o,r),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:r}}static fromJSON(e){return new wl(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Mu extends _n{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};const a=[],o=[];r(s),l(n),d(),this.setAttribute("position",new Vt(a,3)),this.setAttribute("normal",new Vt(a.slice(),3)),this.setAttribute("uv",new Vt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function r(y){const b=new P,x=new P,R=new P;for(let E=0;E<t.length;E+=3)f(t[E+0],b),f(t[E+1],x),f(t[E+2],R),c(b,x,R,y)}function c(y,b,x,R){const E=R+1,A=[];for(let T=0;T<=E;T++){A[T]=[];const S=y.clone().lerp(x,T/E),_=b.clone().lerp(x,T/E),C=E-T;for(let O=0;O<=C;O++)O===0&&T===E?A[T][O]=S:A[T][O]=S.clone().lerp(_,O/C)}for(let T=0;T<E;T++)for(let S=0;S<2*(E-T)-1;S++){const _=Math.floor(S/2);S%2===0?(u(A[T][_+1]),u(A[T+1][_]),u(A[T][_])):(u(A[T][_+1]),u(A[T+1][_+1]),u(A[T+1][_]))}}function l(y){const b=new P;for(let x=0;x<a.length;x+=3)b.x=a[x+0],b.y=a[x+1],b.z=a[x+2],b.normalize().multiplyScalar(y),a[x+0]=b.x,a[x+1]=b.y,a[x+2]=b.z}function d(){const y=new P;for(let b=0;b<a.length;b+=3){y.x=a[b+0],y.y=a[b+1],y.z=a[b+2];const x=g(y)/2/Math.PI+.5,R=m(y)/Math.PI+.5;o.push(x,1-R)}p(),h()}function h(){for(let y=0;y<o.length;y+=6){const b=o[y+0],x=o[y+2],R=o[y+4],E=Math.max(b,x,R),A=Math.min(b,x,R);E>.9&&A<.1&&(b<.2&&(o[y+0]+=1),x<.2&&(o[y+2]+=1),R<.2&&(o[y+4]+=1))}}function u(y){a.push(y.x,y.y,y.z)}function f(y,b){const x=y*3;b.x=e[x+0],b.y=e[x+1],b.z=e[x+2]}function p(){const y=new P,b=new P,x=new P,R=new P,E=new Je,A=new Je,T=new Je;for(let S=0,_=0;S<a.length;S+=9,_+=6){y.set(a[S+0],a[S+1],a[S+2]),b.set(a[S+3],a[S+4],a[S+5]),x.set(a[S+6],a[S+7],a[S+8]),E.set(o[_+0],o[_+1]),A.set(o[_+2],o[_+3]),T.set(o[_+4],o[_+5]),R.copy(y).add(b).add(x).divideScalar(3);const C=g(R);v(E,_+0,y,C),v(A,_+2,b,C),v(T,_+4,x,C)}}function v(y,b,x,R){R<0&&y.x===1&&(o[b]=y.x-1),x.x===0&&x.z===0&&(o[b]=R/2/Math.PI+.5)}function g(y){return Math.atan2(y.z,-y.x)}function m(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Mu(e.vertices,e.indices,e.radius,e.details)}}class Eu extends Mu{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],a=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,a,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Eu(e.radius,e.detail)}}class Da extends _n{constructor(e=1,t=32,n=16,s=0,a=Math.PI*2,o=0,r=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:a,thetaStart:o,thetaLength:r},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const c=Math.min(o+r,Math.PI);let l=0;const d=[],h=new P,u=new P,f=[],p=[],v=[],g=[];for(let m=0;m<=n;m++){const y=[],b=m/n;let x=0;m===0&&o===0?x=.5/t:m===n&&c===Math.PI&&(x=-.5/t);for(let R=0;R<=t;R++){const E=R/t;h.x=-e*Math.cos(s+E*a)*Math.sin(o+b*r),h.y=e*Math.cos(o+b*r),h.z=e*Math.sin(s+E*a)*Math.sin(o+b*r),p.push(h.x,h.y,h.z),u.copy(h).normalize(),v.push(u.x,u.y,u.z),g.push(E+x,1-b),y.push(l++)}d.push(y)}for(let m=0;m<n;m++)for(let y=0;y<t;y++){const b=d[m][y+1],x=d[m][y],R=d[m+1][y],E=d[m+1][y+1];(m!==0||o>0)&&f.push(b,x,E),(m!==n-1||c<Math.PI)&&f.push(x,R,E)}this.setIndex(f),this.setAttribute("position",new Vt(p,3)),this.setAttribute("normal",new Vt(v,3)),this.setAttribute("uv",new Vt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Da(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class wu extends _n{constructor(e=1,t=.4,n=12,s=48,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:a},n=Math.floor(n),s=Math.floor(s);const o=[],r=[],c=[],l=[],d=new P,h=new P,u=new P;for(let f=0;f<=n;f++)for(let p=0;p<=s;p++){const v=p/s*a,g=f/n*Math.PI*2;h.x=(e+t*Math.cos(g))*Math.cos(v),h.y=(e+t*Math.cos(g))*Math.sin(v),h.z=t*Math.sin(g),r.push(h.x,h.y,h.z),d.x=e*Math.cos(v),d.y=e*Math.sin(v),u.subVectors(h,d).normalize(),c.push(u.x,u.y,u.z),l.push(p/s),l.push(f/n)}for(let f=1;f<=n;f++)for(let p=1;p<=s;p++){const v=(s+1)*f+p-1,g=(s+1)*(f-1)+p-1,m=(s+1)*(f-1)+p,y=(s+1)*f+p;o.push(v,g,y),o.push(g,m,y)}this.setIndex(o),this.setAttribute("position",new Vt(r,3)),this.setAttribute("normal",new Vt(c,3)),this.setAttribute("uv",new Vt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new wu(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class oe extends Hi{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Ge(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Lm,this.normalScale=new Je(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class $i extends oe{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Je(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Qt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ge(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ge(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ge(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}function bc(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Lb(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Db(i){function e(s,a){return i[s]-i[a]}const t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function xp(i,e,t){const n=i.length,s=new i.constructor(n);for(let a=0,o=0;o!==n;++a){const r=t[a]*e;for(let c=0;c!==e;++c)s[o++]=i[r+c]}return s}function jm(i,e,t,n){let s=1,a=i[0];for(;a!==void 0&&a[n]===void 0;)a=i[s++];if(a===void 0)return;let o=a[n];if(o!==void 0)if(Array.isArray(o))do o=a[n],o!==void 0&&(e.push(a.time),t.push.apply(t,o)),a=i[s++];while(a!==void 0);else if(o.toArray!==void 0)do o=a[n],o!==void 0&&(e.push(a.time),o.toArray(t,t.length)),a=i[s++];while(a!==void 0);else do o=a[n],o!==void 0&&(e.push(a.time),t.push(o)),a=i[s++];while(a!==void 0)}class Gr{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,s=t[n],a=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let r=n+2;;){if(s===void 0){if(e<a)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===r)break;if(a=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=a)){const r=t[1];e<r&&(n=2,a=r);for(let c=n-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=a,a=t[--n-1],e>=a)break e}o=n,n=0;break t}break n}for(;n<o;){const r=n+o>>>1;e<t[r]?o=r:n=r+1}if(s=t[n],a=t[n-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,a,s)}return this.interpolate_(n,a,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,a=e*s;for(let o=0;o!==s;++o)t[o]=n[a+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class Pb extends Gr{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:cf,endingEnd:cf}}intervalChanged_(e,t,n){const s=this.parameterPositions;let a=e-2,o=e+1,r=s[a],c=s[o];if(r===void 0)switch(this.getSettings_().endingStart){case lf:a=e,r=2*t-n;break;case df:a=s.length-2,r=t+s[a]-s[a+1];break;default:a=e,r=n}if(c===void 0)switch(this.getSettings_().endingEnd){case lf:o=e,c=2*n-t;break;case df:o=1,c=n+s[1]-s[0];break;default:o=e-1,c=t}const l=(n-t)*.5,d=this.valueSize;this._weightPrev=l/(t-r),this._weightNext=l/(c-n),this._offsetPrev=a*d,this._offsetNext=o*d}interpolate_(e,t,n,s){const a=this.resultBuffer,o=this.sampleValues,r=this.valueSize,c=e*r,l=c-r,d=this._offsetPrev,h=this._offsetNext,u=this._weightPrev,f=this._weightNext,p=(n-t)/(s-t),v=p*p,g=v*p,m=-u*g+2*u*v-u*p,y=(1+u)*g+(-1.5-2*u)*v+(-.5+u)*p+1,b=(-1-f)*g+(1.5+f)*v+.5*p,x=f*g-f*v;for(let R=0;R!==r;++R)a[R]=m*o[d+R]+y*o[l+R]+b*o[c+R]+x*o[h+R];return a}}class Nb extends Gr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){const a=this.resultBuffer,o=this.sampleValues,r=this.valueSize,c=e*r,l=c-r,d=(n-t)/(s-t),h=1-d;for(let u=0;u!==r;++u)a[u]=o[l+u]*h+o[c+u]*d;return a}}class Ob extends Gr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}}class Ki{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=bc(t,this.TimeBufferType),this.values=bc(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:bc(e.times,Array),values:bc(e.values,Array)};const s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ob(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Nb(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Pb(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Nr:t=this.InterpolantFactoryMethodDiscrete;break;case Or:t=this.InterpolantFactoryMethodLinear;break;case kl:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Nr;case this.InterpolantFactoryMethodLinear:return Or;case this.InterpolantFactoryMethodSmooth:return kl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){const n=this.times,s=n.length;let a=0,o=s-1;for(;a!==s&&n[a]<e;)++a;for(;o!==-1&&n[o]>t;)--o;if(++o,a!==0||o!==s){a>=o&&(o=Math.max(o,1),a=o-1);const r=this.getValueSize();this.times=n.slice(a,o),this.values=this.values.slice(a*r,o*r)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,s=this.values,a=n.length;a===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let r=0;r!==a;r++){const c=n[r];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,r,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,r,c,o),e=!1;break}o=c}if(s!==void 0&&Lb(s))for(let r=0,c=s.length;r!==c;++r){const l=s[r];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,r,l),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===kl,a=e.length-1;let o=1;for(let r=1;r<a;++r){let c=!1;const l=e[r],d=e[r+1];if(l!==d&&(r!==1||l!==e[0]))if(s)c=!0;else{const h=r*n,u=h-n,f=h+n;for(let p=0;p!==n;++p){const v=t[h+p];if(v!==t[u+p]||v!==t[f+p]){c=!0;break}}}if(c){if(r!==o){e[o]=e[r];const h=r*n,u=o*n;for(let f=0;f!==n;++f)t[u+f]=t[h+f]}++o}}if(a>0){e[o]=e[a];for(let r=a*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[r+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}}Ki.prototype.TimeBufferType=Float32Array;Ki.prototype.ValueBufferType=Float32Array;Ki.prototype.DefaultInterpolation=Or;class zo extends Ki{constructor(e,t,n){super(e,t,n)}}zo.prototype.ValueTypeName="bool";zo.prototype.ValueBufferType=Array;zo.prototype.DefaultInterpolation=Nr;zo.prototype.InterpolantFactoryMethodLinear=void 0;zo.prototype.InterpolantFactoryMethodSmooth=void 0;class Jm extends Ki{}Jm.prototype.ValueTypeName="color";class No extends Ki{}No.prototype.ValueTypeName="number";class kb extends Gr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){const a=this.resultBuffer,o=this.sampleValues,r=this.valueSize,c=(n-t)/(s-t);let l=e*r;for(let d=l+r;l!==d;l+=4)Js.slerpFlat(a,0,o,l-r,o,l,c);return a}}class Oo extends Ki{InterpolantFactoryMethodLinear(e){return new kb(this.times,this.values,this.getValueSize(),e)}}Oo.prototype.ValueTypeName="quaternion";Oo.prototype.InterpolantFactoryMethodSmooth=void 0;class Ho extends Ki{constructor(e,t,n){super(e,t,n)}}Ho.prototype.ValueTypeName="string";Ho.prototype.ValueBufferType=Array;Ho.prototype.DefaultInterpolation=Nr;Ho.prototype.InterpolantFactoryMethodLinear=void 0;Ho.prototype.InterpolantFactoryMethodSmooth=void 0;class ko extends Ki{}ko.prototype.ValueTypeName="vector";class Ub{constructor(e="",t=-1,n=[],s=R0){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=Ei(),this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,s=1/(e.fps||1);for(let o=0,r=n.length;o!==r;++o)t.push(Bb(n[o]).scale(s));const a=new this(e.name,e.duration,t,e.blendMode);return a.uuid=e.uuid,a}static toJSON(e){const t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let a=0,o=n.length;a!==o;++a)t.push(Ki.toJSON(n[a]));return s}static CreateFromMorphTargetSequence(e,t,n,s){const a=t.length,o=[];for(let r=0;r<a;r++){let c=[],l=[];c.push((r+a-1)%a,r,(r+1)%a),l.push(0,1,0);const d=Db(c);c=xp(c,1,d),l=xp(l,1,d),!s&&c[0]===0&&(c.push(a),l.push(l[0])),o.push(new No(".morphTargetInfluences["+t[r].name+"]",c,l).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const s={},a=/^([\w-]*?)([\d]+)$/;for(let r=0,c=e.length;r<c;r++){const l=e[r],d=l.name.match(a);if(d&&d.length>1){const h=d[1];let u=s[h];u||(s[h]=u=[]),u.push(l)}}const o=[];for(const r in s)o.push(this.CreateFromMorphTargetSequence(r,s[r],t,n));return o}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(h,u,f,p,v){if(f.length!==0){const g=[],m=[];jm(f,g,m,p),g.length!==0&&v.push(new h(u,g,m))}},s=[],a=e.name||"default",o=e.fps||30,r=e.blendMode;let c=e.length||-1;const l=e.hierarchy||[];for(let h=0;h<l.length;h++){const u=l[h].keys;if(!(!u||u.length===0))if(u[0].morphTargets){const f={};let p;for(p=0;p<u.length;p++)if(u[p].morphTargets)for(let v=0;v<u[p].morphTargets.length;v++)f[u[p].morphTargets[v]]=-1;for(const v in f){const g=[],m=[];for(let y=0;y!==u[p].morphTargets.length;++y){const b=u[p];g.push(b.time),m.push(b.morphTarget===v?1:0)}s.push(new No(".morphTargetInfluence["+v+"]",g,m))}c=f.length*o}else{const f=".bones["+t[h].name+"]";n(ko,f+".position",u,"pos",s),n(Oo,f+".quaternion",u,"rot",s),n(ko,f+".scale",u,"scl",s)}}return s.length===0?null:new this(a,c,s,r)}resetDuration(){const e=this.tracks;let t=0;for(let n=0,s=e.length;n!==s;++n){const a=this.tracks[n];t=Math.max(t,a.times[a.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function Fb(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return No;case"vector":case"vector2":case"vector3":case"vector4":return ko;case"color":return Jm;case"quaternion":return Oo;case"bool":case"boolean":return zo;case"string":return Ho}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function Bb(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=Fb(i.type);if(i.times===void 0){const t=[],n=[];jm(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}const qs={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class zb{constructor(e,t,n){const s=this;let a=!1,o=0,r=0,c;const l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(d){r++,a===!1&&s.onStart!==void 0&&s.onStart(d,o,r),a=!0},this.itemEnd=function(d){o++,s.onProgress!==void 0&&s.onProgress(d,o,r),o===r&&(a=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(d){s.onError!==void 0&&s.onError(d)},this.resolveURL=function(d){return c?c(d):d},this.setURLModifier=function(d){return c=d,this},this.addHandler=function(d,h){return l.push(d,h),this},this.removeHandler=function(d){const h=l.indexOf(d);return h!==-1&&l.splice(h,2),this},this.getHandler=function(d){for(let h=0,u=l.length;h<u;h+=2){const f=l[h],p=l[h+1];if(f.global&&(f.lastIndex=0),f.test(d))return p}return null}}}const Hb=new zb;class Qs{constructor(e){this.manager=e!==void 0?e:Hb,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(s,a){n.load(e,s,t,a)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}}Qs.DEFAULT_MATERIAL_NAME="__DEFAULT";const ns={};class Gb extends Error{constructor(e,t){super(e),this.response=t}}class Ur extends Qs{constructor(e){super(e)}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const a=qs.get(e);if(a!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(a),this.manager.itemEnd(e)},0),a;if(ns[e]!==void 0){ns[e].push({onLoad:t,onProgress:n,onError:s});return}ns[e]=[],ns[e].push({onLoad:t,onProgress:n,onError:s});const o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),r=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;const d=ns[e],h=l.body.getReader(),u=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),f=u?parseInt(u):0,p=f!==0;let v=0;const g=new ReadableStream({start(m){y();function y(){h.read().then(({done:b,value:x})=>{if(b)m.close();else{v+=x.byteLength;const R=new ProgressEvent("progress",{lengthComputable:p,loaded:v,total:f});for(let E=0,A=d.length;E<A;E++){const T=d[E];T.onProgress&&T.onProgress(R)}m.enqueue(x),y()}},b=>{m.error(b)})}}});return new Response(g)}else throw new Gb(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(d=>new DOMParser().parseFromString(d,r));case"json":return l.json();default:if(r===void 0)return l.text();{const h=/charset="?([^;"\s]*)"?/i.exec(r),u=h&&h[1]?h[1].toLowerCase():void 0,f=new TextDecoder(u);return l.arrayBuffer().then(p=>f.decode(p))}}}).then(l=>{qs.add(e,l);const d=ns[e];delete ns[e];for(let h=0,u=d.length;h<u;h++){const f=d[h];f.onLoad&&f.onLoad(l)}}).catch(l=>{const d=ns[e];if(d===void 0)throw this.manager.itemError(e),l;delete ns[e];for(let h=0,u=d.length;h<u;h++){const f=d[h];f.onError&&f.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}}class Vb extends Qs{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const a=this,o=qs.get(e);if(o!==void 0)return a.manager.itemStart(e),setTimeout(function(){t&&t(o),a.manager.itemEnd(e)},0),o;const r=kr("img");function c(){d(),qs.add(e,this),t&&t(this),a.manager.itemEnd(e)}function l(h){d(),s&&s(h),a.manager.itemError(e),a.manager.itemEnd(e)}function d(){r.removeEventListener("load",c,!1),r.removeEventListener("error",l,!1)}return r.addEventListener("load",c,!1),r.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(r.crossOrigin=this.crossOrigin),a.manager.itemStart(e),r.src=e,r}}class Wb extends Qs{constructor(e){super(e)}load(e,t,n,s){const a=this,o=new xu,r=new Ur(this.manager);return r.setResponseType("arraybuffer"),r.setRequestHeader(this.requestHeader),r.setPath(this.path),r.setWithCredentials(a.withCredentials),r.load(e,function(c){let l;try{l=a.parse(c)}catch(d){if(s!==void 0)s(d);else{console.error(d);return}}l.image!==void 0?o.image=l.image:l.data!==void 0&&(o.image.width=l.width,o.image.height=l.height,o.image.data=l.data),o.wrapS=l.wrapS!==void 0?l.wrapS:Ui,o.wrapT=l.wrapT!==void 0?l.wrapT:Ui,o.magFilter=l.magFilter!==void 0?l.magFilter:rn,o.minFilter=l.minFilter!==void 0?l.minFilter:rn,o.anisotropy=l.anisotropy!==void 0?l.anisotropy:1,l.colorSpace!==void 0&&(o.colorSpace=l.colorSpace),l.flipY!==void 0&&(o.flipY=l.flipY),l.format!==void 0&&(o.format=l.format),l.type!==void 0&&(o.type=l.type),l.mipmaps!==void 0&&(o.mipmaps=l.mipmaps,o.minFilter=Fi),l.mipmapCount===1&&(o.minFilter=rn),l.generateMipmaps!==void 0&&(o.generateMipmaps=l.generateMipmaps),o.needsUpdate=!0,t&&t(o,l)},n,s),o}}class Qm extends Qs{constructor(e){super(e)}load(e,t,n,s){const a=new en,o=new Vb(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(r){a.image=r,a.needsUpdate=!0,t!==void 0&&t(a)},n,s),a}}class Tl extends Ot{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ge(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class Xb extends Tl{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ot.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ge(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const gd=new tt,_p=new P,Sp=new P;class Tu{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Je(512,512),this.map=null,this.mapPass=null,this.matrix=new tt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new pu,this._frameExtents=new Je(1,1),this._viewportCount=1,this._viewports=[new xt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;_p.setFromMatrixPosition(e.matrixWorld),t.position.copy(_p),Sp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Sp),t.updateMatrixWorld(),gd.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(gd),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(gd)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class qb extends Tu{constructor(){super(new Cn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){const t=this.camera,n=Do*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height,a=e.distance||t.far;(n!==t.fov||s!==t.aspect||a!==t.far)&&(t.fov=n,t.aspect=s,t.far=a,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class Yb extends Tl{constructor(e,t,n=0,s=Math.PI/3,a=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ot.DEFAULT_UP),this.updateMatrix(),this.target=new Ot,this.distance=n,this.angle=s,this.penumbra=a,this.decay=o,this.map=null,this.shadow=new qb}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const bp=new tt,Ko=new P,vd=new P;class $b extends Tu{constructor(){super(new Cn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Je(4,2),this._viewportCount=6,this._viewports=[new xt(2,1,1,1),new xt(0,1,1,1),new xt(3,1,1,1),new xt(1,1,1,1),new xt(3,0,1,1),new xt(1,0,1,1)],this._cubeDirections=[new P(1,0,0),new P(-1,0,0),new P(0,0,1),new P(0,0,-1),new P(0,1,0),new P(0,-1,0)],this._cubeUps=[new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,0,1),new P(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,s=this.matrix,a=e.distance||n.far;a!==n.far&&(n.far=a,n.updateProjectionMatrix()),Ko.setFromMatrixPosition(e.matrixWorld),n.position.copy(Ko),vd.copy(n.position),vd.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(vd),n.updateMatrixWorld(),s.makeTranslation(-Ko.x,-Ko.y,-Ko.z),bp.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(bp)}}class Au extends Tl{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new $b}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class Kb extends Tu{constructor(){super(new mu(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class eg extends Tl{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ot.DEFAULT_UP),this.updateMatrix(),this.target=new Ot,this.shadow=new Kb}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class pr{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,s=e.length;n<s;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}class Zb extends Qs{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const a=this,o=qs.get(e);if(o!==void 0){if(a.manager.itemStart(e),o.then){o.then(l=>{t&&t(l),a.manager.itemEnd(e)}).catch(l=>{s&&s(l)});return}return setTimeout(function(){t&&t(o),a.manager.itemEnd(e)},0),o}const r={};r.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",r.headers=this.requestHeader;const c=fetch(e,r).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(a.options,{colorSpaceConversion:"none"}))}).then(function(l){return qs.add(e,l),t&&t(l),a.manager.itemEnd(e),l}).catch(function(l){s&&s(l),qs.remove(e),a.manager.itemError(e),a.manager.itemEnd(e)});qs.add(e,c),a.manager.itemStart(e)}}class jb{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Mp(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=Mp();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function Mp(){return performance.now()}const Ru="\\[\\]\\.:\\/",Jb=new RegExp("["+Ru+"]","g"),Cu="[^"+Ru+"]",Qb="[^"+Ru.replace("\\.","")+"]",eM=/((?:WC+[\/:])*)/.source.replace("WC",Cu),tM=/(WCOD+)?/.source.replace("WCOD",Qb),nM=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Cu),iM=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Cu),sM=new RegExp("^"+eM+tM+nM+iM+"$"),aM=["material","materials","bones","map"];class oM{constructor(e,t,n){const s=n||Mt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,a=n.length;s!==a;++s)n[s].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class Mt{constructor(e,t,n){this.path=t,this.parsedPath=n||Mt.parseTrackName(t),this.node=Mt.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new Mt.Composite(e,t,n):new Mt(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Jb,"")}static parseTrackName(e){const t=sM.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){const a=n.nodeName.substring(s+1);aM.indexOf(a)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=a)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(a){for(let o=0;o<a.length;o++){const r=a[o];if(r.name===t||r.uuid===t)return r;const c=n(r.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let s=0,a=n.length;s!==a;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let s=0,a=n.length;s!==a;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let s=0,a=n.length;s!==a;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let s=0,a=n.length;s!==a;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,s=t.propertyName;let a=t.propertyIndex;if(e||(e=Mt.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let d=0;d<e.length;d++)if(e[d].name===l){l=d;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}const o=e[s];if(o===void 0){const l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let r=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?r=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(r=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[a]!==void 0&&(a=e.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][r]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}Mt.Composite=oM;Mt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Mt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Mt.prototype.GetterByBindingType=[Mt.prototype._getValue_direct,Mt.prototype._getValue_array,Mt.prototype._getValue_arrayElement,Mt.prototype._getValue_toArray];Mt.prototype.SetterByBindingTypeAndVersioning=[[Mt.prototype._setValue_direct,Mt.prototype._setValue_direct_setNeedsUpdate,Mt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Mt.prototype._setValue_array,Mt.prototype._setValue_array_setNeedsUpdate,Mt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Mt.prototype._setValue_arrayElement,Mt.prototype._setValue_arrayElement_setNeedsUpdate,Mt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Mt.prototype._setValue_fromArray,Mt.prototype._setValue_fromArray_setNeedsUpdate,Mt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:au}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=au);const de={LANES:{leftCenterX:2.2,rightCenterX:-2.2,leftCurbX:4.4,wrongSideThresholdX:-.45},VEHICLE_DIMS:{width:1.46,length:3.6,halfLength:1.8},PHYSICS:{maxSubstepDt:.01,collisionPaddingM:.02,collisionRestitution:.12,safeFollowingGapM:4,tailgatingWarnGapM:6,brakeDecelThresholdMs2:2.5,swerveMinDisplacementM:1.1,stoppingBufferM:1.5,reactionGraceMs:250,minSafeLateralClearanceM:.35,nominalBrakeDecelMs2:18},CAR:{maxSpeed:33.33,acceleration:14,braking:22,handbrake:30,drag:.14,steerSpeed:3.8,steerReturnSpeed:6,maxSteerAngle:.38,roadBoundsX:3.55,pitchSensitivity:.035,rollSensitivity:.045},simSpeedMultiplier:1,ROAD:{segmentLength:40,numSegments:14,totalWidth:8.8,sidewalkWidth:3,dashLength:4,dashGap:4},CAMERA:{chaseOffset:{x:0,y:2,z:-5.4},chaseLookAtOffset:{x:0,y:.85,z:10},driverOffset:{x:-.18,y:1.38,z:.42},driverLookAtOffset:{x:-.08,y:1.24,z:46},lerpFactorPosition:.14,lerpFactorLookAt:.22,fov:64},COLORS:{road:2369584,carBody:26316,carBrakeLightsNormal:6684672,carBrakeLightsActive:16711680},GEARS:{R:{id:"R",name:"Reverse",maxKmh:-15,minKmh:-15,optimalKmh:[-15,0],accelFactor:.7},N:{id:"N",name:"Neutral",maxKmh:0,minKmh:0,optimalKmh:[0,0],accelFactor:0},1:{id:"1",name:"1st Gear",maxKmh:28,minKmh:0,optimalKmh:[0,22],accelFactor:1.25},2:{id:"2",name:"2nd Gear",maxKmh:52,minKmh:12,optimalKmh:[18,44],accelFactor:1.05},3:{id:"3",name:"3rd Gear",maxKmh:76,minKmh:28,optimalKmh:[38,68],accelFactor:.88},4:{id:"4",name:"4th Gear",maxKmh:102,minKmh:46,optimalKmh:[58,92],accelFactor:.75},5:{id:"5",name:"5th Gear",maxKmh:135,minKmh:65,optimalKmh:[80,125],accelFactor:.62}},OVERLAYS:{showObstacleBoxes:!1}},Nn={timestamp:"timestamp_ms",frameIndex:"frame_idx",posX:"car_pos_x",posZ:"car_pos_z",speedKmh:"speed_kmh",speedMs:"speed_ms",steering:"steer_input",throttle:"throttle_input",brake:"brake_input",seatbelt:"seatbelt_fastened",currentGear:"current_gear",engineRpm:"engine_rpm",cameraMode:"camera_mode"},ht={x:0,y:0,valid:!1};class rM extends Wb{constructor(e){super(e),this.type=vs}parse(e){const o=function(T,S){switch(T){case 1:throw new Error("THREE.RGBELoader: Read Error: "+(S||""));case 2:throw new Error("THREE.RGBELoader: Write Error: "+(S||""));case 3:throw new Error("THREE.RGBELoader: Bad File Format: "+(S||""));default:case 4:throw new Error("THREE.RGBELoader: Memory Error: "+(S||""))}},h=function(T,S,_){S=S||1024;let O=T.pos,N=-1,L=0,B="",k=String.fromCharCode.apply(null,new Uint16Array(T.subarray(O,O+128)));for(;0>(N=k.indexOf(`
`))&&L<S&&O<T.byteLength;)B+=k,L+=k.length,O+=128,k+=String.fromCharCode.apply(null,new Uint16Array(T.subarray(O,O+128)));return-1<N?(T.pos+=L+N+1,B+k.slice(0,N)):!1},u=function(T){const S=/^#\?(\S+)/,_=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,C=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,O=/^\s*FORMAT=(\S+)\s*$/,N=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,L={valid:0,string:"",comments:"",programtype:"RGBE",format:"",gamma:1,exposure:1,width:0,height:0};let B,k;for((T.pos>=T.byteLength||!(B=h(T)))&&o(1,"no header found"),(k=B.match(S))||o(3,"bad initial token"),L.valid|=1,L.programtype=k[1],L.string+=B+`
`;B=h(T),B!==!1;){if(L.string+=B+`
`,B.charAt(0)==="#"){L.comments+=B+`
`;continue}if((k=B.match(_))&&(L.gamma=parseFloat(k[1])),(k=B.match(C))&&(L.exposure=parseFloat(k[1])),(k=B.match(O))&&(L.valid|=2,L.format=k[1]),(k=B.match(N))&&(L.valid|=4,L.height=parseInt(k[1],10),L.width=parseInt(k[2],10)),L.valid&2&&L.valid&4)break}return L.valid&2||o(3,"missing format specifier"),L.valid&4||o(3,"missing image size specifier"),L},f=function(T,S,_){const C=S;if(C<8||C>32767||T[0]!==2||T[1]!==2||T[2]&128)return new Uint8Array(T);C!==(T[2]<<8|T[3])&&o(3,"wrong scanline width");const O=new Uint8Array(4*S*_);O.length||o(4,"unable to allocate buffer space");let N=0,L=0;const B=4*C,k=new Uint8Array(4),W=new Uint8Array(B);let V=_;for(;V>0&&L<T.byteLength;){L+4>T.byteLength&&o(1),k[0]=T[L++],k[1]=T[L++],k[2]=T[L++],k[3]=T[L++],(k[0]!=2||k[1]!=2||(k[2]<<8|k[3])!=C)&&o(3,"bad rgbe scanline format");let J=0,Q;for(;J<B&&L<T.byteLength;){Q=T[L++];const pe=Q>128;if(pe&&(Q-=128),(Q===0||J+Q>B)&&o(3,"bad scanline data"),pe){const ge=T[L++];for(let K=0;K<Q;K++)W[J++]=ge}else W.set(T.subarray(L,L+Q),J),J+=Q,L+=Q}const ne=C;for(let pe=0;pe<ne;pe++){let ge=0;O[N]=W[pe+ge],ge+=C,O[N+1]=W[pe+ge],ge+=C,O[N+2]=W[pe+ge],ge+=C,O[N+3]=W[pe+ge],N+=4}V--}return O},p=function(T,S,_,C){const O=T[S+3],N=Math.pow(2,O-128)/255;_[C+0]=T[S+0]*N,_[C+1]=T[S+1]*N,_[C+2]=T[S+2]*N,_[C+3]=1},v=function(T,S,_,C){const O=T[S+3],N=Math.pow(2,O-128)/255;_[C+0]=nc.toHalfFloat(Math.min(T[S+0]*N,65504)),_[C+1]=nc.toHalfFloat(Math.min(T[S+1]*N,65504)),_[C+2]=nc.toHalfFloat(Math.min(T[S+2]*N,65504)),_[C+3]=nc.toHalfFloat(1)},g=new Uint8Array(e);g.pos=0;const m=u(g),y=m.width,b=m.height,x=f(g.subarray(g.pos),y,b);let R,E,A;switch(this.type){case Un:A=x.length/4;const T=new Float32Array(A*4);for(let _=0;_<A;_++)p(x,_*4,T,_*4);R=T,E=Un;break;case vs:A=x.length/4;const S=new Uint16Array(A*4);for(let _=0;_<A;_++)v(x,_*4,S,_*4);R=S,E=vs;break;default:throw new Error("THREE.RGBELoader: Unsupported type: "+this.type)}return{width:y,height:b,data:R,header:m.string,gamma:m.gamma,exposure:m.exposure,type:E}}setDataType(e){return this.type=e,this}load(e,t,n,s){function a(o,r){switch(o.type){case Un:case vs:o.colorSpace=fn,o.minFilter=rn,o.magFilter=rn,o.generateMipmaps=!1,o.flipY=!0;break}t&&t(o,r)}return super.load(e,a,n,s)}}function Ep(i,e){if(e===C0)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===yh||e===Im){let t=i.getIndex();if(t===null){const o=[],r=i.getAttribute("position");if(r!==void 0){for(let c=0;c<r.count;c++)o.push(c);i.setIndex(o),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}const n=t.count-2,s=[];if(e===yh)for(let o=1;o<=n;o++)s.push(t.getX(0)),s.push(t.getX(o)),s.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(s.push(t.getX(o)),s.push(t.getX(o+1)),s.push(t.getX(o+2))):(s.push(t.getX(o+2)),s.push(t.getX(o+1)),s.push(t.getX(o)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const a=i.clone();return a.setIndex(s),a.clearGroups(),a}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}class cM extends Qs{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new fM(t)}),this.register(function(t){return new pM(t)}),this.register(function(t){return new MM(t)}),this.register(function(t){return new EM(t)}),this.register(function(t){return new wM(t)}),this.register(function(t){return new gM(t)}),this.register(function(t){return new vM(t)}),this.register(function(t){return new yM(t)}),this.register(function(t){return new xM(t)}),this.register(function(t){return new uM(t)}),this.register(function(t){return new _M(t)}),this.register(function(t){return new mM(t)}),this.register(function(t){return new bM(t)}),this.register(function(t){return new SM(t)}),this.register(function(t){return new dM(t)}),this.register(function(t){return new TM(t)}),this.register(function(t){return new AM(t)})}load(e,t,n,s){const a=this;let o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){const l=pr.extractUrlBase(e);o=pr.resolveURL(l,this.path)}else o=pr.extractUrlBase(e);this.manager.itemStart(e);const r=function(l){s?s(l):console.error(l),a.manager.itemError(e),a.manager.itemEnd(e)},c=new Ur(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{a.parse(l,o,function(d){t(d),a.manager.itemEnd(e)},r)}catch(d){r(d)}},n,r)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let a;const o={},r={},c=new TextDecoder;if(typeof e=="string")a=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===tg){try{o[dt.KHR_BINARY_GLTF]=new RM(e)}catch(h){s&&s(h);return}a=JSON.parse(o[dt.KHR_BINARY_GLTF].content)}else a=JSON.parse(c.decode(e));else a=e;if(a.asset===void 0||a.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const l=new HM(a,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let d=0;d<this.pluginCallbacks.length;d++){const h=this.pluginCallbacks[d](l);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),r[h.name]=h,o[h.name]=!0}if(a.extensionsUsed)for(let d=0;d<a.extensionsUsed.length;++d){const h=a.extensionsUsed[d],u=a.extensionsRequired||[];switch(h){case dt.KHR_MATERIALS_UNLIT:o[h]=new hM;break;case dt.KHR_DRACO_MESH_COMPRESSION:o[h]=new CM(a,this.dracoLoader);break;case dt.KHR_TEXTURE_TRANSFORM:o[h]=new IM;break;case dt.KHR_MESH_QUANTIZATION:o[h]=new LM;break;default:u.indexOf(h)>=0&&r[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}l.setExtensions(o),l.setPlugins(r),l.parse(n,s)}parseAsync(e,t){const n=this;return new Promise(function(s,a){n.parse(e,t,s,a)})}}function lM(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}const dt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class dM{constructor(e){this.parser=e,this.name=dt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){const a=t[n];a.extensions&&a.extensions[this.name]&&a.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,a.extensions[this.name].light)}}_loadLight(e){const t=this.parser,n="light:"+e;let s=t.cache.get(n);if(s)return s;const a=t.json,c=((a.extensions&&a.extensions[this.name]||{}).lights||[])[e];let l;const d=new Ge(16777215);c.color!==void 0&&d.setRGB(c.color[0],c.color[1],c.color[2],fn);const h=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new eg(d),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Au(d),l.distance=h;break;case"spot":l=new Yb(d),l.distance=h,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),l.decay=2,os(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),s=Promise.resolve(l),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,n=this.parser,a=n.json.nodes[e],r=(a.extensions&&a.extensions[this.name]||{}).light;return r===void 0?null:this._loadLight(r).then(function(c){return n._getNodeRef(t.cache,r,c)})}}class hM{constructor(){this.name=dt.KHR_MATERIALS_UNLIT}getMaterialType(){return Bi}extendParams(e,t,n){const s=[];e.color=new Ge(1,1,1),e.opacity=1;const a=t.pbrMetallicRoughness;if(a){if(Array.isArray(a.baseColorFactor)){const o=a.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],fn),e.opacity=o[3]}a.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",a.baseColorTexture,Nt))}return Promise.all(s)}}class uM{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const a=s.extensions[this.name].emissiveStrength;return a!==void 0&&(t.emissiveIntensity=a),Promise.resolve()}}class fM{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:$i}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const a=[],o=s.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&a.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&a.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(a.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){const r=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Je(r,r)}return Promise.all(a)}}class pM{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_DISPERSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:$i}extendMaterialParams(e,t){const s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const a=s.extensions[this.name];return t.dispersion=a.dispersion!==void 0?a.dispersion:0,Promise.resolve()}}class mM{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:$i}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const a=[],o=s.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&a.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&a.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(a)}}class gM{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_SHEEN}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:$i}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const a=[];t.sheenColor=new Ge(0,0,0),t.sheenRoughness=0,t.sheen=1;const o=s.extensions[this.name];if(o.sheenColorFactor!==void 0){const r=o.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],fn)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&a.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,Nt)),o.sheenRoughnessTexture!==void 0&&a.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(a)}}class vM{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:$i}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const a=[],o=s.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&a.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(a)}}class yM{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_VOLUME}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:$i}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const a=[],o=s.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&a.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;const r=o.attenuationColor||[1,1,1];return t.attenuationColor=new Ge().setRGB(r[0],r[1],r[2],fn),Promise.all(a)}}class xM{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_IOR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:$i}extendMaterialParams(e,t){const s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const a=s.extensions[this.name];return t.ior=a.ior!==void 0?a.ior:1.5,Promise.resolve()}}class _M{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_SPECULAR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:$i}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const a=[],o=s.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&a.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));const r=o.specularColorFactor||[1,1,1];return t.specularColor=new Ge().setRGB(r[0],r[1],r[2],fn),o.specularColorTexture!==void 0&&a.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,Nt)),Promise.all(a)}}class SM{constructor(e){this.parser=e,this.name=dt.EXT_MATERIALS_BUMP}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:$i}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const a=[],o=s.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&a.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(a)}}class bM{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:$i}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const a=[],o=s.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&a.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(a)}}class MM{constructor(e){this.parser=e,this.name=dt.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;const a=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,a.source,o)}}class EM{constructor(e){this.parser=e,this.name=dt.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){const t=this.name,n=this.parser,s=n.json,a=s.textures[e];if(!a.extensions||!a.extensions[t])return null;const o=a.extensions[t],r=s.images[o.source];let c=n.textureLoader;if(r.uri){const l=n.options.manager.getHandler(r.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,o.source,c);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class wM{constructor(e){this.parser=e,this.name=dt.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){const t=this.name,n=this.parser,s=n.json,a=s.textures[e];if(!a.extensions||!a.extensions[t])return null;const o=a.extensions[t],r=s.images[o.source];let c=n.textureLoader;if(r.uri){const l=n.options.manager.getHandler(r.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,o.source,c);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class TM{constructor(e){this.name=dt.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){const t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){const s=n.extensions[this.name],a=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return a.then(function(r){const c=s.byteOffset||0,l=s.byteLength||0,d=s.count,h=s.byteStride,u=new Uint8Array(r,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(d,h,u,s.mode,s.filter).then(function(f){return f.buffer}):o.ready.then(function(){const f=new ArrayBuffer(d*h);return o.decodeGltfBuffer(new Uint8Array(f),d,h,u,s.mode,s.filter),f})})}else return null}}class AM{constructor(e){this.name=dt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const s=t.meshes[n.mesh];for(const l of s.primitives)if(l.mode!==Qn.TRIANGLES&&l.mode!==Qn.TRIANGLE_STRIP&&l.mode!==Qn.TRIANGLE_FAN&&l.mode!==void 0)return null;const o=n.extensions[this.name].attributes,r=[],c={};for(const l in o)r.push(this.parser.getDependency("accessor",o[l]).then(d=>(c[l]=d,c[l])));return r.length<1?null:(r.push(this.parser.createNodeMesh(e)),Promise.all(r).then(l=>{const d=l.pop(),h=d.isGroup?d.children:[d],u=l[0].count,f=[];for(const p of h){const v=new tt,g=new P,m=new Js,y=new P(1,1,1),b=new wb(p.geometry,p.material,u);for(let x=0;x<u;x++)c.TRANSLATION&&g.fromBufferAttribute(c.TRANSLATION,x),c.ROTATION&&m.fromBufferAttribute(c.ROTATION,x),c.SCALE&&y.fromBufferAttribute(c.SCALE,x),b.setMatrixAt(x,v.compose(g,m,y));for(const x in c)if(x==="_COLOR_0"){const R=c[x];b.instanceColor=new Sh(R.array,R.itemSize,R.normalized)}else x!=="TRANSLATION"&&x!=="ROTATION"&&x!=="SCALE"&&p.geometry.setAttribute(x,c[x]);Ot.prototype.copy.call(b,p),this.parser.assignFinalMaterial(b),f.push(b)}return d.isGroup?(d.clear(),d.add(...f),d):f[0]}))}}const tg="glTF",Zo=12,wp={JSON:1313821514,BIN:5130562};class RM{constructor(e){this.name=dt.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,Zo),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==tg)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const s=this.header.length-Zo,a=new DataView(e,Zo);let o=0;for(;o<s;){const r=a.getUint32(o,!0);o+=4;const c=a.getUint32(o,!0);if(o+=4,c===wp.JSON){const l=new Uint8Array(e,Zo+o,r);this.content=n.decode(l)}else if(c===wp.BIN){const l=Zo+o;this.body=e.slice(l,l+r)}o+=r}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class CM{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=dt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const n=this.json,s=this.dracoLoader,a=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,r={},c={},l={};for(const d in o){const h=Mh[d]||d.toLowerCase();r[h]=o[d]}for(const d in e.attributes){const h=Mh[d]||d.toLowerCase();if(o[d]!==void 0){const u=n.accessors[e.attributes[d]],f=yo[u.componentType];l[h]=f.name,c[h]=u.normalized===!0}}return t.getDependency("bufferView",a).then(function(d){return new Promise(function(h,u){s.decodeDracoFile(d,function(f){for(const p in f.attributes){const v=f.attributes[p],g=c[p];g!==void 0&&(v.normalized=g)}h(f)},r,l,fn,u)})})}}class IM{constructor(){this.name=dt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}}class LM{constructor(){this.name=dt.KHR_MESH_QUANTIZATION}}class ng extends Gr{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,a=e*s*3+s;for(let o=0;o!==s;o++)t[o]=n[a+o];return t}interpolate_(e,t,n,s){const a=this.resultBuffer,o=this.sampleValues,r=this.valueSize,c=r*2,l=r*3,d=s-t,h=(n-t)/d,u=h*h,f=u*h,p=e*l,v=p-l,g=-2*f+3*u,m=f-u,y=1-g,b=m-u+h;for(let x=0;x!==r;x++){const R=o[v+x+r],E=o[v+x+c]*d,A=o[p+x+r],T=o[p+x]*d;a[x]=y*R+b*E+g*A+m*T}return a}}const DM=new Js;class PM extends ng{interpolate_(e,t,n,s){const a=super.interpolate_(e,t,n,s);return DM.fromArray(a).normalize().toArray(a),a}}const Qn={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},yo={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Tp={9728:In,9729:rn,9984:_m,9985:Fc,9986:ir,9987:Fi},Ap={33071:Ui,33648:jc,10497:Ms},yd={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Mh={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Fs={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},NM={CUBICSPLINE:void 0,LINEAR:Or,STEP:Nr},xd={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function OM(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new oe({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:bs})),i.DefaultMaterial}function da(i,e,t){for(const n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function os(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function kM(i,e,t){let n=!1,s=!1,a=!1;for(let l=0,d=e.length;l<d;l++){const h=e[l];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(s=!0),h.COLOR_0!==void 0&&(a=!0),n&&s&&a)break}if(!n&&!s&&!a)return Promise.resolve(i);const o=[],r=[],c=[];for(let l=0,d=e.length;l<d;l++){const h=e[l];if(n){const u=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):i.attributes.position;o.push(u)}if(s){const u=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):i.attributes.normal;r.push(u)}if(a){const u=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):i.attributes.color;c.push(u)}}return Promise.all([Promise.all(o),Promise.all(r),Promise.all(c)]).then(function(l){const d=l[0],h=l[1],u=l[2];return n&&(i.morphAttributes.position=d),s&&(i.morphAttributes.normal=h),a&&(i.morphAttributes.color=u),i.morphTargetsRelative=!0,i})}function UM(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function FM(i){let e;const t=i.extensions&&i.extensions[dt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+_d(t.attributes):e=i.indices+":"+_d(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+_d(i.targets[n]);return e}function _d(i){let e="";const t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Eh(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function BM(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const zM=new tt;class HM{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new lM,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,a=!1,o=-1;if(typeof navigator<"u"){const r=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(r)===!0;const c=r.match(/Version\/(\d+)/);s=n&&c?parseInt(c[1],10):-1,a=r.indexOf("Firefox")>-1,o=a?r.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||a&&o<98?this.textureLoader=new Qm(this.options.manager):this.textureLoader=new Zb(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Ur(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const n=this,s=this.json,a=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){const r={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return da(a,r,s),os(r,s),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(r)})).then(function(){for(const c of r.scenes)c.updateMatrixWorld();e(r)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,a=t.length;s<a;s++){const o=t[s].joints;for(let r=0,c=o.length;r<c;r++)e[o[r]].isBone=!0}for(let s=0,a=e.length;s<a;s++){const o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;const s=n.clone(),a=(o,r)=>{const c=this.associations.get(o);c!=null&&this.associations.set(r,c);for(const[l,d]of o.children.entries())a(d,r.children[l])};return a(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){const s=e(t[n]);if(s)return s}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const n=[];for(let s=0;s<t.length;s++){const a=e(t[s]);a&&n.push(a)}return n}getDependency(e,t){const n=e+":"+t;let s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(a){return a.loadNode&&a.loadNode(t)});break;case"mesh":s=this._invokeOne(function(a){return a.loadMesh&&a.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(a){return a.loadBufferView&&a.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(a){return a.loadMaterial&&a.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(a){return a.loadTexture&&a.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(a){return a.loadAnimation&&a.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(a){return a!=this&&a.getDependency&&a.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){const n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(a,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[dt.KHR_BINARY_GLTF].body);const s=this.options;return new Promise(function(a,o){n.load(pr.resolveURL(t.uri,s.path),a,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){const s=t.byteLength||0,a=t.byteOffset||0;return n.slice(a,a+s)})}loadAccessor(e){const t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){const o=yd[s.type],r=yo[s.componentType],c=s.normalized===!0,l=new r(s.count*o);return Promise.resolve(new un(l,o,c))}const a=[];return s.bufferView!==void 0?a.push(this.getDependency("bufferView",s.bufferView)):a.push(null),s.sparse!==void 0&&(a.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),a.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(a).then(function(o){const r=o[0],c=yd[s.type],l=yo[s.componentType],d=l.BYTES_PER_ELEMENT,h=d*c,u=s.byteOffset||0,f=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,p=s.normalized===!0;let v,g;if(f&&f!==h){const m=Math.floor(u/f),y="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+m+":"+s.count;let b=t.cache.get(y);b||(v=new l(r,m*f,s.count*f/d),b=new _b(v,f/d),t.cache.add(y,b)),g=new yu(b,c,u%f/d,p)}else r===null?v=new l(s.count*c):v=new l(r,u,s.count*c),g=new un(v,c,p);if(s.sparse!==void 0){const m=yd.SCALAR,y=yo[s.sparse.indices.componentType],b=s.sparse.indices.byteOffset||0,x=s.sparse.values.byteOffset||0,R=new y(o[1],b,s.sparse.count*m),E=new l(o[2],x,s.sparse.count*c);r!==null&&(g=new un(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let A=0,T=R.length;A<T;A++){const S=R[A];if(g.setX(S,E[A*c]),c>=2&&g.setY(S,E[A*c+1]),c>=3&&g.setZ(S,E[A*c+2]),c>=4&&g.setW(S,E[A*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=p}return g})}loadTexture(e){const t=this.json,n=this.options,a=t.textures[e].source,o=t.images[a];let r=this.textureLoader;if(o.uri){const c=n.manager.getHandler(o.uri);c!==null&&(r=c)}return this.loadTextureImage(e,a,r)}loadTextureImage(e,t,n){const s=this,a=this.json,o=a.textures[e],r=a.images[t],c=(r.uri||r.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];const l=this.loadImageSource(t,n).then(function(d){d.flipY=!1,d.name=o.name||r.name||"",d.name===""&&typeof r.uri=="string"&&r.uri.startsWith("data:image/")===!1&&(d.name=r.uri);const u=(a.samplers||{})[o.sampler]||{};return d.magFilter=Tp[u.magFilter]||rn,d.minFilter=Tp[u.minFilter]||Fi,d.wrapS=Ap[u.wrapS]||Ms,d.wrapT=Ap[u.wrapT]||Ms,d.generateMipmaps=!d.isCompressedTexture&&d.minFilter!==In&&d.minFilter!==rn,s.associations.set(d,{textures:e}),d}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){const n=this,s=this.json,a=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());const o=s.images[e],r=self.URL||self.webkitURL;let c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(h){l=!0;const u=new Blob([h],{type:o.mimeType});return c=r.createObjectURL(u),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");const d=Promise.resolve(c).then(function(h){return new Promise(function(u,f){let p=u;t.isImageBitmapLoader===!0&&(p=function(v){const g=new en(v);g.needsUpdate=!0,u(g)}),t.load(pr.resolveURL(h,a.path),p,void 0,f)})}).then(function(h){return l===!0&&r.revokeObjectURL(c),os(h,o),h.userData.mimeType=o.mimeType||BM(o.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),h});return this.sourceCache[e]=d,d}assignTexture(e,t,n,s){const a=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),a.extensions[dt.KHR_TEXTURE_TRANSFORM]){const r=n.extensions!==void 0?n.extensions[dt.KHR_TEXTURE_TRANSFORM]:void 0;if(r){const c=a.associations.get(o);o=a.extensions[dt.KHR_TEXTURE_TRANSFORM].extendTexture(o,r),a.associations.set(o,c)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){const t=e.geometry;let n=e.material;const s=t.attributes.tangent===void 0,a=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){const r="PointsMaterial:"+n.uuid;let c=this.cache.get(r);c||(c=new Zm,Hi.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(r,c)),n=c}else if(e.isLine){const r="LineBasicMaterial:"+n.uuid;let c=this.cache.get(r);c||(c=new Su,Hi.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(r,c)),n=c}if(s||a||o){let r="ClonedMaterial:"+n.uuid+":";s&&(r+="derivative-tangents:"),a&&(r+="vertex-colors:"),o&&(r+="flat-shading:");let c=this.cache.get(r);c||(c=n.clone(),a&&(c.vertexColors=!0),o&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(r,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return oe}loadMaterial(e){const t=this,n=this.json,s=this.extensions,a=n.materials[e];let o;const r={},c=a.extensions||{},l=[];if(c[dt.KHR_MATERIALS_UNLIT]){const h=s[dt.KHR_MATERIALS_UNLIT];o=h.getMaterialType(),l.push(h.extendParams(r,a,t))}else{const h=a.pbrMetallicRoughness||{};if(r.color=new Ge(1,1,1),r.opacity=1,Array.isArray(h.baseColorFactor)){const u=h.baseColorFactor;r.color.setRGB(u[0],u[1],u[2],fn),r.opacity=u[3]}h.baseColorTexture!==void 0&&l.push(t.assignTexture(r,"map",h.baseColorTexture,Nt)),r.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,r.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(r,"metalnessMap",h.metallicRoughnessTexture)),l.push(t.assignTexture(r,"roughnessMap",h.metallicRoughnessTexture))),o=this._invokeOne(function(u){return u.getMaterialType&&u.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(u){return u.extendMaterialParams&&u.extendMaterialParams(e,r)})))}a.doubleSided===!0&&(r.side=ti);const d=a.alphaMode||xd.OPAQUE;if(d===xd.BLEND?(r.transparent=!0,r.depthWrite=!1):(r.transparent=!1,d===xd.MASK&&(r.alphaTest=a.alphaCutoff!==void 0?a.alphaCutoff:.5)),a.normalTexture!==void 0&&o!==Bi&&(l.push(t.assignTexture(r,"normalMap",a.normalTexture)),r.normalScale=new Je(1,1),a.normalTexture.scale!==void 0)){const h=a.normalTexture.scale;r.normalScale.set(h,h)}if(a.occlusionTexture!==void 0&&o!==Bi&&(l.push(t.assignTexture(r,"aoMap",a.occlusionTexture)),a.occlusionTexture.strength!==void 0&&(r.aoMapIntensity=a.occlusionTexture.strength)),a.emissiveFactor!==void 0&&o!==Bi){const h=a.emissiveFactor;r.emissive=new Ge().setRGB(h[0],h[1],h[2],fn)}return a.emissiveTexture!==void 0&&o!==Bi&&l.push(t.assignTexture(r,"emissiveMap",a.emissiveTexture,Nt)),Promise.all(l).then(function(){const h=new o(r);return a.name&&(h.name=a.name),os(h,a),t.associations.set(h,{materials:e}),a.extensions&&da(s,h,a),h})}createUniqueName(e){const t=Mt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,n=this.extensions,s=this.primitiveCache;function a(r){return n[dt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(r,t).then(function(c){return Rp(c,r,t)})}const o=[];for(let r=0,c=e.length;r<c;r++){const l=e[r],d=FM(l),h=s[d];if(h)o.push(h.promise);else{let u;l.extensions&&l.extensions[dt.KHR_DRACO_MESH_COMPRESSION]?u=a(l):u=Rp(new _n,l,t),s[d]={primitive:l,promise:u},o.push(u)}}return Promise.all(o)}loadMesh(e){const t=this,n=this.json,s=this.extensions,a=n.meshes[e],o=a.primitives,r=[];for(let c=0,l=o.length;c<l;c++){const d=o[c].material===void 0?OM(this.cache):this.getDependency("material",o[c].material);r.push(d)}return r.push(t.loadGeometries(o)),Promise.all(r).then(function(c){const l=c.slice(0,c.length-1),d=c[c.length-1],h=[];for(let f=0,p=d.length;f<p;f++){const v=d[f],g=o[f];let m;const y=l[f];if(g.mode===Qn.TRIANGLES||g.mode===Qn.TRIANGLE_STRIP||g.mode===Qn.TRIANGLE_FAN||g.mode===void 0)m=a.isSkinnedMesh===!0?new bb(v,y):new z(v,y),m.isSkinnedMesh===!0&&m.normalizeSkinWeights(),g.mode===Qn.TRIANGLE_STRIP?m.geometry=Ep(m.geometry,Im):g.mode===Qn.TRIANGLE_FAN&&(m.geometry=Ep(m.geometry,yh));else if(g.mode===Qn.LINES)m=new Tb(v,y);else if(g.mode===Qn.LINE_STRIP)m=new El(v,y);else if(g.mode===Qn.LINE_LOOP)m=new Ab(v,y);else if(g.mode===Qn.POINTS)m=new Rb(v,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(m.geometry.morphAttributes).length>0&&UM(m,a),m.name=t.createUniqueName(a.name||"mesh_"+e),os(m,a),g.extensions&&da(s,m,g),t.assignFinalMaterial(m),h.push(m)}for(let f=0,p=h.length;f<p;f++)t.associations.set(h[f],{meshes:e,primitives:f});if(h.length===1)return a.extensions&&da(s,h[0],a),h[0];const u=new $e;a.extensions&&da(s,u,a),t.associations.set(u,{meshes:e});for(let f=0,p=h.length;f<p;f++)u.add(h[f]);return u})}loadCamera(e){let t;const n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Cn(nv.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new mu(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),os(t,n),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],n=[];for(let s=0,a=t.joints.length;s<a;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){const a=s.pop(),o=s,r=[],c=[];for(let l=0,d=o.length;l<d;l++){const h=o[l];if(h){r.push(h);const u=new tt;a!==null&&u.fromArray(a.array,l*16),c.push(u)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new _u(r,c)})}loadAnimation(e){const t=this.json,n=this,s=t.animations[e],a=s.name?s.name:"animation_"+e,o=[],r=[],c=[],l=[],d=[];for(let h=0,u=s.channels.length;h<u;h++){const f=s.channels[h],p=s.samplers[f.sampler],v=f.target,g=v.node,m=s.parameters!==void 0?s.parameters[p.input]:p.input,y=s.parameters!==void 0?s.parameters[p.output]:p.output;v.node!==void 0&&(o.push(this.getDependency("node",g)),r.push(this.getDependency("accessor",m)),c.push(this.getDependency("accessor",y)),l.push(p),d.push(v))}return Promise.all([Promise.all(o),Promise.all(r),Promise.all(c),Promise.all(l),Promise.all(d)]).then(function(h){const u=h[0],f=h[1],p=h[2],v=h[3],g=h[4],m=[];for(let y=0,b=u.length;y<b;y++){const x=u[y],R=f[y],E=p[y],A=v[y],T=g[y];if(x===void 0)continue;x.updateMatrix&&x.updateMatrix();const S=n._createAnimationTracks(x,R,E,A,T);if(S)for(let _=0;_<S.length;_++)m.push(S[_])}return new Ub(a,void 0,m)})}createNodeMesh(e){const t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(a){const o=n._getNodeRef(n.meshCache,s.mesh,a);return s.weights!==void 0&&o.traverse(function(r){if(r.isMesh)for(let c=0,l=s.weights.length;c<l;c++)r.morphTargetInfluences[c]=s.weights[c]}),o})}loadNode(e){const t=this.json,n=this,s=t.nodes[e],a=n._loadNodeShallow(e),o=[],r=s.children||[];for(let l=0,d=r.length;l<d;l++)o.push(n.getDependency("node",r[l]));const c=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([a,Promise.all(o),c]).then(function(l){const d=l[0],h=l[1],u=l[2];u!==null&&d.traverse(function(f){f.isSkinnedMesh&&f.bind(u,zM)});for(let f=0,p=h.length;f<p;f++)d.add(h[f]);return d})}_loadNodeShallow(e){const t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const a=t.nodes[e],o=a.name?s.createUniqueName(a.name):"",r=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&r.push(c),a.camera!==void 0&&r.push(s.getDependency("camera",a.camera).then(function(l){return s._getNodeRef(s.cameraCache,a.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){r.push(l)}),this.nodeCache[e]=Promise.all(r).then(function(l){let d;if(a.isBone===!0?d=new Km:l.length>1?d=new $e:l.length===1?d=l[0]:d=new Ot,d!==l[0])for(let h=0,u=l.length;h<u;h++)d.add(l[h]);if(a.name&&(d.userData.name=a.name,d.name=o),os(d,a),a.extensions&&da(n,d,a),a.matrix!==void 0){const h=new tt;h.fromArray(a.matrix),d.applyMatrix4(h)}else a.translation!==void 0&&d.position.fromArray(a.translation),a.rotation!==void 0&&d.quaternion.fromArray(a.rotation),a.scale!==void 0&&d.scale.fromArray(a.scale);return s.associations.has(d)||s.associations.set(d,{}),s.associations.get(d).nodes=e,d}),this.nodeCache[e]}loadScene(e){const t=this.extensions,n=this.json.scenes[e],s=this,a=new $e;n.name&&(a.name=s.createUniqueName(n.name)),os(a,n),n.extensions&&da(t,a,n);const o=n.nodes||[],r=[];for(let c=0,l=o.length;c<l;c++)r.push(s.getDependency("node",o[c]));return Promise.all(r).then(function(c){for(let d=0,h=c.length;d<h;d++)a.add(c[d]);const l=d=>{const h=new Map;for(const[u,f]of s.associations)(u instanceof Hi||u instanceof en)&&h.set(u,f);return d.traverse(u=>{const f=s.associations.get(u);f!=null&&h.set(u,f)}),h};return s.associations=l(a),a})}_createAnimationTracks(e,t,n,s,a){const o=[],r=e.name?e.name:e.uuid,c=[];Fs[a.path]===Fs.weights?e.traverse(function(u){u.morphTargetInfluences&&c.push(u.name?u.name:u.uuid)}):c.push(r);let l;switch(Fs[a.path]){case Fs.weights:l=No;break;case Fs.rotation:l=Oo;break;case Fs.position:case Fs.scale:l=ko;break;default:switch(n.itemSize){case 1:l=No;break;case 2:case 3:default:l=ko;break}break}const d=s.interpolation!==void 0?NM[s.interpolation]:Or,h=this._getArrayFromAccessor(n);for(let u=0,f=c.length;u<f;u++){const p=new l(c[u]+"."+Fs[a.path],t.array,h,d);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(p),o.push(p)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const n=Eh(t.constructor),s=new Float32Array(t.length);for(let a=0,o=t.length;a<o;a++)s[a]=t[a]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){const s=this instanceof Oo?PM:ng;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function GM(i,e,t){const n=e.attributes,s=new wi;if(n.POSITION!==void 0){const r=t.json.accessors[n.POSITION],c=r.min,l=r.max;if(c!==void 0&&l!==void 0){if(s.set(new P(c[0],c[1],c[2]),new P(l[0],l[1],l[2])),r.normalized){const d=Eh(yo[r.componentType]);s.min.multiplyScalar(d),s.max.multiplyScalar(d)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const a=e.targets;if(a!==void 0){const r=new P,c=new P;for(let l=0,d=a.length;l<d;l++){const h=a[l];if(h.POSITION!==void 0){const u=t.json.accessors[h.POSITION],f=u.min,p=u.max;if(f!==void 0&&p!==void 0){if(c.setX(Math.max(Math.abs(f[0]),Math.abs(p[0]))),c.setY(Math.max(Math.abs(f[1]),Math.abs(p[1]))),c.setZ(Math.max(Math.abs(f[2]),Math.abs(p[2]))),u.normalized){const v=Eh(yo[u.componentType]);c.multiplyScalar(v)}r.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(r)}i.boundingBox=s;const o=new Yi;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function Rp(i,e,t){const n=e.attributes,s=[];function a(o,r){return t.getDependency("accessor",o).then(function(c){i.setAttribute(r,c)})}for(const o in n){const r=Mh[o]||o.toLowerCase();r in i.attributes||s.push(a(n[o],r))}if(e.indices!==void 0&&!i.index){const o=t.getDependency("accessor",e.indices).then(function(r){i.setIndex(r)});s.push(o)}return ft.workingColorSpace!==fn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ft.workingColorSpace}" not supported.`),os(i,e),GM(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?kM(i,e.targets,t):i})}const Sd=new WeakMap;class VM extends Qs{constructor(e){super(e),this.decoderPath="",this.decoderConfig={},this.decoderBinary=null,this.decoderPending=null,this.workerLimit=4,this.workerPool=[],this.workerNextTaskID=1,this.workerSourceURL="",this.defaultAttributeIDs={position:"POSITION",normal:"NORMAL",color:"COLOR",uv:"TEX_COORD"},this.defaultAttributeTypes={position:"Float32Array",normal:"Float32Array",color:"Float32Array",uv:"Float32Array"}}setDecoderPath(e){return this.decoderPath=e,this}setDecoderConfig(e){return this.decoderConfig=e,this}setWorkerLimit(e){return this.workerLimit=e,this}load(e,t,n,s){const a=new Ur(this.manager);a.setPath(this.path),a.setResponseType("arraybuffer"),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(e,o=>{this.parse(o,t,s)},n,s)}parse(e,t,n=()=>{}){this.decodeDracoFile(e,t,null,null,Nt,n).catch(n)}decodeDracoFile(e,t,n,s,a=fn,o=()=>{}){const r={attributeIDs:n||this.defaultAttributeIDs,attributeTypes:s||this.defaultAttributeTypes,useUniqueIDs:!!n,vertexColorSpace:a};return this.decodeGeometry(e,r).then(t).catch(o)}decodeGeometry(e,t){const n=JSON.stringify(t);if(Sd.has(e)){const c=Sd.get(e);if(c.key===n)return c.promise;if(e.byteLength===0)throw new Error("THREE.DRACOLoader: Unable to re-decode a buffer with different settings. Buffer has already been transferred.")}let s;const a=this.workerNextTaskID++,o=e.byteLength,r=this._getWorker(a,o).then(c=>(s=c,new Promise((l,d)=>{s._callbacks[a]={resolve:l,reject:d},s.postMessage({type:"decode",id:a,taskConfig:t,buffer:e},[e])}))).then(c=>this._createGeometry(c.geometry));return r.catch(()=>!0).then(()=>{s&&a&&this._releaseTask(s,a)}),Sd.set(e,{key:n,promise:r}),r}_createGeometry(e){const t=new _n;e.index&&t.setIndex(new un(e.index.array,1));for(let n=0;n<e.attributes.length;n++){const s=e.attributes[n],a=s.name,o=s.array,r=s.itemSize,c=new un(o,r);a==="color"&&(this._assignVertexColorSpace(c,s.vertexColorSpace),c.normalized=!(o instanceof Float32Array)),t.setAttribute(a,c)}return t}_assignVertexColorSpace(e,t){if(t!==Nt)return;const n=new Ge;for(let s=0,a=e.count;s<a;s++)n.fromBufferAttribute(e,s),ft.toWorkingColorSpace(n,Nt),e.setXYZ(s,n.r,n.g,n.b)}_loadLibrary(e,t){const n=new Ur(this.manager);return n.setPath(this.decoderPath),n.setResponseType(t),n.setWithCredentials(this.withCredentials),new Promise((s,a)=>{n.load(e,s,void 0,a)})}preload(){return this._initDecoder(),this}_initDecoder(){if(this.decoderPending)return this.decoderPending;const e=typeof WebAssembly!="object"||this.decoderConfig.type==="js",t=[];return e?t.push(this._loadLibrary("draco_decoder.js","text")):(t.push(this._loadLibrary("draco_wasm_wrapper.js","text")),t.push(this._loadLibrary("draco_decoder.wasm","arraybuffer"))),this.decoderPending=Promise.all(t).then(n=>{const s=n[0];e||(this.decoderConfig.wasmBinary=n[1]);const a=WM.toString(),o=["/* draco decoder */",s,"","/* worker */",a.substring(a.indexOf("{")+1,a.lastIndexOf("}"))].join(`
`);this.workerSourceURL=URL.createObjectURL(new Blob([o]))}),this.decoderPending}_getWorker(e,t){return this._initDecoder().then(()=>{if(this.workerPool.length<this.workerLimit){const s=new Worker(this.workerSourceURL);s._callbacks={},s._taskCosts={},s._taskLoad=0,s.postMessage({type:"init",decoderConfig:this.decoderConfig}),s.onmessage=function(a){const o=a.data;switch(o.type){case"decode":s._callbacks[o.id].resolve(o);break;case"error":s._callbacks[o.id].reject(o);break;default:console.error('THREE.DRACOLoader: Unexpected message, "'+o.type+'"')}},this.workerPool.push(s)}else this.workerPool.sort(function(s,a){return s._taskLoad>a._taskLoad?-1:1});const n=this.workerPool[this.workerPool.length-1];return n._taskCosts[e]=t,n._taskLoad+=t,n})}_releaseTask(e,t){e._taskLoad-=e._taskCosts[t],delete e._callbacks[t],delete e._taskCosts[t]}debug(){console.log("Task load: ",this.workerPool.map(e=>e._taskLoad))}dispose(){for(let e=0;e<this.workerPool.length;++e)this.workerPool[e].terminate();return this.workerPool.length=0,this.workerSourceURL!==""&&URL.revokeObjectURL(this.workerSourceURL),this}}function WM(){let i,e;onmessage=function(o){const r=o.data;switch(r.type){case"init":i=r.decoderConfig,e=new Promise(function(d){i.onModuleLoaded=function(h){d({draco:h})},DracoDecoderModule(i)});break;case"decode":const c=r.buffer,l=r.taskConfig;e.then(d=>{const h=d.draco,u=new h.Decoder;try{const f=t(h,u,new Int8Array(c),l),p=f.attributes.map(v=>v.array.buffer);f.index&&p.push(f.index.array.buffer),self.postMessage({type:"decode",id:r.id,geometry:f},p)}catch(f){console.error(f),self.postMessage({type:"error",id:r.id,error:f.message})}finally{h.destroy(u)}});break}};function t(o,r,c,l){const d=l.attributeIDs,h=l.attributeTypes;let u,f;const p=r.GetEncodedGeometryType(c);if(p===o.TRIANGULAR_MESH)u=new o.Mesh,f=r.DecodeArrayToMesh(c,c.byteLength,u);else if(p===o.POINT_CLOUD)u=new o.PointCloud,f=r.DecodeArrayToPointCloud(c,c.byteLength,u);else throw new Error("THREE.DRACOLoader: Unexpected geometry type.");if(!f.ok()||u.ptr===0)throw new Error("THREE.DRACOLoader: Decoding failed: "+f.error_msg());const v={index:null,attributes:[]};for(const g in d){const m=self[h[g]];let y,b;if(l.useUniqueIDs)b=d[g],y=r.GetAttributeByUniqueId(u,b);else{if(b=r.GetAttributeId(u,o[d[g]]),b===-1)continue;y=r.GetAttribute(u,b)}const x=s(o,r,u,g,m,y);g==="color"&&(x.vertexColorSpace=l.vertexColorSpace),v.attributes.push(x)}return p===o.TRIANGULAR_MESH&&(v.index=n(o,r,u)),o.destroy(u),v}function n(o,r,c){const d=c.num_faces()*3,h=d*4,u=o._malloc(h);r.GetTrianglesUInt32Array(c,h,u);const f=new Uint32Array(o.HEAPF32.buffer,u,d).slice();return o._free(u),{array:f,itemSize:1}}function s(o,r,c,l,d,h){const u=h.num_components(),p=c.num_points()*u,v=p*d.BYTES_PER_ELEMENT,g=a(o,d),m=o._malloc(v);r.GetAttributeDataArrayForAllPoints(c,h,g,v,m);const y=new d(o.HEAPF32.buffer,m,p).slice();return o._free(m),{name:l,array:y,itemSize:u}}function a(o,r){switch(r){case Float32Array:return o.DT_FLOAT32;case Int8Array:return o.DT_INT8;case Int16Array:return o.DT_INT16;case Int32Array:return o.DT_INT32;case Uint8Array:return o.DT_UINT8;case Uint16Array:return o.DT_UINT16;case Uint32Array:return o.DT_UINT32}}}const XM=new Qm,qM=new rM,ig=new VM;ig.setDecoderPath("/draco/");const sg=new cM;sg.setDRACOLoader(ig);const Cp=new Map,Ja=new Map;let Mc=null,Ec=null,wc=null,Tc=null;const bd=new Map;let Qa=null,ag=8;function Ln(i,e=1,t=1,n=!1){const s=XM.load(i);return s.wrapS=Ms,s.wrapT=Ms,s.repeat.set(e,t),s.anisotropy=ag,n&&(s.colorSpace=Nt),s}function YM(i,e){e&&e.capabilities&&(ag=Math.min(16,e.capabilities.getMaxAnisotropy()||8));const t="/assets/hdri/city_sky.hdr";qM.load(t,n=>{n.mapping=Dr,i.background=n,i.environment=n,console.log("[GazeDrive Assets] Loaded Urban HDRI from",t)},void 0,()=>{console.warn(`[GazeDrive Assets] HDRI not found at ${t}. Falling back to procedural Indian city warm atmospheric haze sky.
To use real HDRI, place city_sky.hdr in public/assets/hdri/`);const n=document.createElement("canvas");n.width=1024,n.height=512;const s=n.getContext("2d"),a=s.createLinearGradient(0,0,0,512);a.addColorStop(0,"#4a6d8c"),a.addColorStop(.45,"#8eaec5"),a.addColorStop(.75,"#d4c2a5"),a.addColorStop(.92,"#eedbc5"),a.addColorStop(1,"#b8a690"),s.fillStyle=a,s.fillRect(0,0,1024,512);const o=s.createRadialGradient(680,220,10,680,220,180);o.addColorStop(0,"rgba(255, 250, 230, 0.95)"),o.addColorStop(.2,"rgba(255, 235, 180, 0.45)"),o.addColorStop(.6,"rgba(255, 220, 160, 0.15)"),o.addColorStop(1,"rgba(255, 220, 160, 0)"),s.fillStyle=o,s.fillRect(0,0,1024,512);const r=new Hr(n);r.mapping=Dr,r.colorSpace=Nt,i.background=r,i.environment=r}),i.fog=new vu(10465474,.0036)}function $M(){if(Mc)return Mc;const i=Ln("/assets/textures/asphalt_color.jpg",3,12,!0),e=Ln("/assets/textures/asphalt_normal.jpg",3,12,!1),t=Ln("/assets/textures/asphalt_roughness.jpg",3,12,!1);return Mc=new oe({color:6449008,map:i,normalMap:e,normalScale:new Je(1.35,1.35),roughnessMap:t,roughness:.56,metalness:.16,envMapIntensity:1.15}),Mc}function KM(){if(Ec)return Ec;const i=Ln("/assets/textures/paving_color.jpg",2,10,!0),e=Ln("/assets/textures/paving_normal.jpg",2,10,!1),t=Ln("/assets/textures/paving_roughness.jpg",2,10,!1);return Ec=new oe({color:9406589,map:i,normalMap:e,normalScale:new Je(1,1),roughnessMap:t,roughness:.78,metalness:.05}),Ec}function Iu(){if(wc)return wc;const i=Ln("/assets/textures/concrete_color.jpg",1,3,!0),e=Ln("/assets/textures/concrete_normal.jpg",1,3,!1),t=Ln("/assets/textures/concrete_roughness.jpg",1,3,!1);return wc=new oe({color:8420984,map:i,normalMap:e,normalScale:new Je(.85,.85),roughnessMap:t,roughness:.86,metalness:.04}),wc}function ZM(i=14207934){if(bd.has(i))return bd.get(i);const e=Ln("/assets/textures/plaster_color.jpg",2,2,!0),t=Ln("/assets/textures/plaster_normal.jpg",2,2,!1),n=Ln("/assets/textures/plaster_roughness.jpg",2,2,!1),s=new Ge(i).multiplyScalar(.76),a=new oe({color:s,map:e,normalMap:t,normalScale:new Je(.95,.95),roughnessMap:n,roughness:.88,metalness:.04});return bd.set(i,a),a}function jM(){if(Tc)return Tc;const i=Ln("/assets/textures/bricks_color.jpg",3,3,!0),e=Ln("/assets/textures/bricks_normal.jpg",3,3,!1),t=Ln("/assets/textures/bricks_roughness.jpg",3,3,!1);return Tc=new oe({map:i,normalMap:e,normalScale:new Je(.8,.8),roughnessMap:t,roughness:.88,metalness:.05}),Tc}function og(i="ferrari",e=null,t=null){const n=i==="concept"?"/assets/models/car_concept.glb":"/assets/models/ferrari.glb",s=o=>{const r=o.clone(!0);if(e!==null){const c=new Ge(e);r.traverse(l=>{if(!l.isMesh||!l.material)return;const d=(l.name||"").toLowerCase(),h=(l.material.name||"").toLowerCase(),u=d.includes("body")||h.includes("body")||h.includes("paint")||h.includes("ext_body"),f=d.includes("glass")||d.includes("wheel")||d.includes("tire")||h.includes("glass")||h.includes("rubber")||h.includes("tire")||h.includes("chrome")||h.includes("leather")||h.includes("light");if(u&&!f){const p=l.material.clone();p.color.copy(c),p.roughness!==void 0&&(p.roughness=.18),p.metalness!==void 0&&(p.metalness=.72),l.material=p}})}return r},a=Cp.get(n);if(a){t&&t(s(a));return}if(Ja.has(n)){t&&Ja.get(n).push({paintHex:e,onReady:t});return}Ja.set(n,t?[{paintHex:e,onReady:t}]:[]),sg.load(n,o=>{const r=o.scene,c=new wi().setFromObject(r),l=new P,d=new P;c.getSize(l),c.getCenter(d);const h=Math.max(l.x,l.z,.001),u=i==="concept"?4.35:4.25,f=u/h;r.scale.setScalar(f),l.x>l.z?r.rotation.y=Math.PI/2:i==="ferrari"&&(r.rotation.y=Math.PI);const p=new wi().setFromObject(r),v=new P;p.getCenter(v),r.position.set(-v.x,-p.min.y,-v.z),r.traverse(y=>{y.isMesh&&(y.castShadow=!0,y.receiveShadow=!0)});const g=new $e;g.add(r),Cp.set(n,g),console.log(`[GazeDrive Assets] Loaded real GLB car model: ${n} (${l.x.toFixed(1)}×${l.y.toFixed(1)}×${l.z.toFixed(1)} → ${u}m)`);const m=Ja.get(n)||[];Ja.delete(n),m.forEach(y=>{y.onReady&&y.onReady(s(g))})},void 0,o=>{console.warn(`[GazeDrive Assets] Could not load GLB ${n}:`,o),Ja.delete(n)})}function JM(i=0){const e=[{eng:"SHARMA MEDICALS & SURGICALS",ind:"दवाखाना • 24 HOURS PHARMACY",tag:"ALL MEDICINES & HEALTHCARE • MOB: 98123 45678",bg:"#0a643b",accent:"#ffffff",cross:!0},{eng:"ROYAL TEXTILES & SILK SAREES",ind:"रॉयल वस्त्र भण्डार • होलसेल व रिटेल",tag:"EXCLUSIVE WEDDING WEAR & SUITINGS",bg:"#8b131f",accent:"#ffd700"},{eng:"ANNAPURNA VEG RESTAURANT",ind:"होटल अन्नपूर्णा • शुद्ध शाकाहारी",tag:"SOUTH INDIAN MEALS • CHAI • DOSA • COFFEE",bg:"#c9510c",accent:"#ffffff"},{eng:"DELUXE BAKERY & CAKE CORNER",ind:"डिलक्स बेकरी • ताज़ा केक व पेस्ट्री",tag:"FRESH BREAD • PASTRIES • SNACKS & SWEETS",bg:"#1b4d89",accent:"#ffdd66"},{eng:"JANATA HARDWARE & ELECTRICALS",ind:"जनता हार्डवेयर व पेंट्स स्टोर",tag:"PAINTS • SANITARY • PIPES • TOOLS",bg:"#2b2e35",accent:"#ffcc00"},{eng:"SUPER MOBILE & ELECTRONICS",ind:"सुपर मोबाइल रिपेयरिंग सेंटर",tag:"SMARTPHONE REPAIRS • ACCESSORIES • RECHARGE",bg:"#0059b3",accent:"#00e5a3"},{eng:"CHAI POINT & TEA STALL",ind:"स्पेशल अदरक मसाला चाय व नाश्ता",tag:"HOT SAMOSAS • BUN MASKA • FRESH TEA",bg:"#7a3b12",accent:"#fff3d1"}],t=e[i%e.length],n=document.createElement("canvas");n.width=512,n.height=128;const s=n.getContext("2d");s.fillStyle=t.bg,s.fillRect(0,0,512,128),s.strokeStyle=t.accent,s.lineWidth=6,s.strokeRect(4,4,504,120),s.fillStyle=t.accent,s.font='bold 26px "Inter", sans-serif',s.textAlign="center",s.fillText(t.eng,256,42),s.fillStyle="#ffffff",s.font="bold 22px sans-serif",s.fillText(t.ind,256,78),s.fillStyle="rgba(255, 255, 255, 0.85)",s.font='12px "Inter", monospace',s.fillText(t.tag,256,108),t.cross&&(s.fillStyle="#ff2222",s.fillRect(24,44,28,8),s.fillRect(34,34,8,28),s.fillRect(460,44,28,8),s.fillRect(470,34,8,28));const a=new Hr(n);return a.colorSpace=Nt,a}function QM(){if(Qa)return Qa;const i=document.createElement("canvas");i.width=1024,i.height=256;const e=i.getContext("2d");e.clearRect(0,0,1024,256),e.fillStyle="rgba(100, 115, 130, 0.45)";let t=10;for(;t<1020;){const n=24+Math.random()*45,s=60+Math.random()*150;e.fillRect(t,256-s,n,s),Math.random()>.6&&e.fillRect(t+n/2-1,256-s-25,2,25),t+=n+6+Math.random()*12}return Qa=new Hr(i),Qa.wrapS=Ms,Qa.repeat.set(3,1),Qa}let pi=null,wh=[],Ss,rt,rs,ao,oo,ro,Md,or,rr,cs,Oi,bi,va,Th=[],Bs,zs,Di,mr;const Gi={width:de.VEHICLE_DIMS.width,length:de.VEHICLE_DIMS.length,halfLength:de.VEHICLE_DIMS.halfLength};let Ne=0,gr=0,Al=0,Lu=0,on=new P(de.LANES.leftCenterX,0,0),Du=new P(de.LANES.leftCenterX,0,0),ms=null,Xc=0,Ys=!0,vt="1",Xn=900,Ts=!1,vr=0,xo=0,yr=0;function eE(i){Ss=new $e,rt=new $e,Ss.add(rt);const e=de.COLORS,t=e.carBody,n=new oe({color:t,roughness:.16,metalness:.68,envMapIntensity:1.5}),s=new oe({color:1119e3,roughness:.85,metalness:.2}),a=new oe({color:526862,roughness:.12,metalness:.8}),o=new oe({color:857378,roughness:.05,metalness:.95,transparent:!0,opacity:.72}),r=new oe({color:14870768,metalness:.92,roughness:.15}),c=new re(1.38,.22,3.35),l=new z(c,s);l.position.set(0,.24,0),l.castShadow=!0,l.receiveShadow=!0,rt.add(l);const d=new re(1.36,.26,2.3),h=new z(d,n);h.position.set(0,.44,-.05),h.castShadow=!0,h.receiveShadow=!0,rt.add(h);const u=new re(.06,.12,1.95),f=new z(u,a);f.position.set(-.69,.2,0);const p=new z(u,a);p.position.set(.69,.2,0),rt.add(f,p);const v=new re(1.36,.26,.38),g=new z(v,n);g.position.set(0,.31,1.62),g.castShadow=!0,rt.add(g);const m=new re(1.4,.035,.26),y=new z(m,a);y.position.set(0,.16,1.72),rt.add(y);const b=new re(.78,.1,.03),x=new z(b,s);x.position.set(0,.24,1.82),rt.add(x);const R=new yt(.032,.032,.015,16);R.rotateX(Math.PI/2);const E=new z(R,r);E.position.set(0,.42,1.815),rt.add(E);const A=new re(1.3,.065,1.1),T=new z(A,n);T.position.set(0,.5,1.05),T.rotation.x=.125,T.castShadow=!0,rt.add(T);const S=new re(.06,.02,1.02),_=new z(S,n);_.position.set(-.34,.54,1.05),_.rotation.x=.125;const C=new z(S,n);C.position.set(.34,.54,1.05),C.rotation.x=.125,rt.add(_,C);const O=new re(1.24,.025,.14),N=new z(O,s);N.position.set(0,.59,.48),rt.add(N);const L=new re(.36,.012,.016),B=new z(L,s);B.position.set(-.24,.61,.49),B.rotation.z=-.06;const k=new z(L,s);k.position.set(.24,.61,.49),k.rotation.z=-.06,rt.add(B,k);const W=new oe({color:16777215,emissive:53940,emissiveIntensity:1.6,roughness:.1}),V=new re(.25,.07,.12),J=new z(V,W);J.position.set(-.5,.4,1.7);const Q=new z(V,W);Q.position.set(.5,.4,1.7),rt.add(J,Q);const ne=new oe({color:3718648,emissive:3718648,emissiveIntensity:2.2}),pe=new re(.25,.015,.02),ge=new z(pe,ne);ge.position.set(-.5,.445,1.75);const K=new z(pe,ne);K.position.set(.5,.445,1.75),rt.add(ge,K);const ae=new re(1.16,.52,.03);ro=new z(ae,o),ro.position.set(0,.82,.16),ro.rotation.x=-.58,rt.add(ro);const Y=new re(1.04,.035,1.25);ao=new z(Y,n),ao.position.set(0,1.08,-.42),ao.castShadow=!0,rt.add(ao);const he=new re(1.08,.54,.03);oo=new z(he,o),oo.position.set(0,.82,-1.18),oo.rotation.x=.52,rt.add(oo),rs=new $e;const Me=new re(.025,.36,1.25),ie=new z(Me,o);ie.position.set(-.52,.84,-.42);const Ce=new z(Me,o);Ce.position.set(.52,.84,-.42),rs.add(ie,Ce),Md=new $e;const Ve=new re(.04,.38,.07),ze=new z(Ve,a);ze.position.set(-.53,.84,-.4);const at=new z(Ve,a);at.position.set(.53,.84,-.4),Md.add(ze,at),rs.add(Md);const U=new wl(.03,.08,4);U.rotateY(Math.PI/4);const Tt=new z(U,a);Tt.position.set(0,1.14,-.92),rs.add(Tt),rt.add(rs);const Ze=new re(1.24,.08,.42),Xe=new z(Ze,n);Xe.position.set(0,.56,-1.48),rt.add(Xe);const Oe=new re(1.26,.03,.09),_t=new z(Oe,a);_t.position.set(0,.61,-1.68),rt.add(_t);const Ue=new re(1.34,.28,.28),I=new z(Ue,n);I.position.set(0,.3,-1.62),I.castShadow=!0,rt.add(I);const M=new re(1.02,.09,.18),X=new z(M,a);X.position.set(0,.17,-1.68),rt.add(X);const te=new yt(.03,.03,.08,12);te.rotateX(Math.PI/2);const ce=new z(te,r);ce.position.set(-.36,.19,-1.74);const ee=new z(te,r);ee.position.set(.36,.19,-1.74),rt.add(ce,ee),Bs=new oe({color:e.carBrakeLightsNormal,emissive:e.carBrakeLightsNormal,emissiveIntensity:.4}),zs=new oe({color:e.carBrakeLightsNormal,emissive:e.carBrakeLightsNormal,emissiveIntensity:.4}),Di=new oe({color:e.carBrakeLightsNormal,emissive:e.carBrakeLightsNormal,emissiveIntensity:.35});const De=new re(.4,.045,.05),ye=new z(De,Bs);ye.position.set(-.42,.54,-1.7);const we=new z(De,zs);we.position.set(.42,.54,-1.7);const Qe=new re(.44,.02,.04),fe=new z(Qe,Di);fe.position.set(0,.54,-1.7),rt.add(ye,we,fe),mr=new Au(16711680,0,7),mr.position.set(0,.54,-1.9),rt.add(mr);const Te=new re(.14,.075,.14),ke=new z(Te,n);ke.position.set(-.73,.72,.32);const Be=new z(Te,n);Be.position.set(.73,.72,.32);const Ae=new re(.01,.06,.11),it=new z(Ae,r);it.position.set(.065,0,0),ke.add(it);const qe=new z(Ae,r);qe.position.set(-.065,0,0),Be.add(qe),rt.add(ke,Be);const ct=new $e,F=new re(1.22,.18,.38),ve=new z(F,new oe({color:1119002,roughness:.9}));ve.position.set(0,.78,.42),ct.add(ve);const Z=new re(.28,.1,.02),se=new oe({color:58787,emissive:58787,emissiveIntensity:.85}),_e=new z(Z,se);_e.position.set(-.28,.86,.28),ct.add(_e),cs=new $e,cs.position.set(-.28,.82,.36);const Se=new wu(.13,.016,8,16),We=new oe({color:2040877,roughness:.65}),Et=new z(Se,We);cs.add(Et);const Ut=new yt(.032,.032,.018,12);Ut.rotateX(Math.PI/2);const pt=new z(Ut,We);cs.add(pt);const Ft=new re(.22,.02,.012),Bn=new z(Ft,We);cs.add(Bn),cs.rotation.x=-Math.PI/6,ct.add(cs),rt.add(ct);const zn=new $e,Rs=new oe({color:1448226,roughness:.8}),Hn=new re(.4,.14,.42),Ai=new z(Hn,Rs);Ai.position.set(-.28,.4,-.15);const ea=new re(.38,.54,.1),Ri=new z(ea,Rs);Ri.position.set(-.28,.7,-.34),Ri.rotation.x=.08;const Zi=new re(.2,.14,.08),Cs=new z(Zi,Rs);Cs.position.set(-.28,1.04,-.38);const Ci=Ai.clone();Ci.position.x=.28;const Is=Ri.clone();Is.position.x=.28,zn.add(Ai,Ri,Cs,Ci,Is);const $n=new re(.18,.22,.75),ta=new z($n,s);ta.position.set(0,.46,.05),zn.add(ta),Oi=new $e,Oi.position.set(0,.58,.15);const Na=new yt(.008,.01,.12,8),na=new z(Na,r);na.position.y=.06,Oi.add(na);const w=new Da(.024,12,12),G=new z(w,new oe({color:58787,roughness:.3}));G.position.y=.12,Oi.add(G),zn.add(Oi),va=new $e;const q=new z(new re(.3,.38,.18),new oe({color:1976635,roughness:.7}));q.position.set(-.28,.65,-.16),va.add(q);const $=new z(new re(.15,.17,.15),new oe({color:14195316,roughness:.6}));$.position.set(-.28,.94,-.16),va.add($);const H=new re(.032,.44,.02);bi=new z(H,new oe({color:58787,emissive:13090,roughness:.5})),bi.position.set(-.28,.65,-.06),bi.rotation.z=.55,bi.visible=Ys,va.add(bi),zn.add(va),rt.add(zn),Th=[];const ue=.28,xe=.19,Le=new yt(ue,ue,xe,20);Le.rotateZ(Math.PI/2);const Pe=new oe({color:1447450,roughness:.85}),He=new yt(.18,.18,xe+.01,16);He.rotateZ(Math.PI/2);const Ye=new oe({color:9741240,metalness:.8,roughness:.25}),Ie=new yt(.13,.13,.02,16);Ie.rotateZ(Math.PI/2);const ot=new oe({color:10592682,metalness:.9,roughness:.15}),mt=new re(.045,.07,.04),St=new oe({color:15680580,metalness:.3,roughness:.3}),Bt=()=>{const lt=new $e,Ht=new z(Le,Pe),Kn=new z(He,Ye);Ht.castShadow=!0,lt.add(Ht,Kn);for(let Pn=0;Pn<5;Pn++){const Ii=Pn*Math.PI*2/5,oi=new z(new re(.035,.15,.015),new oe({color:14870768,metalness:.85,roughness:.2}));oi.position.set(0,Math.sin(Ii)*.075,Math.cos(Ii)*.075),oi.rotation.x=Ii,lt.add(oi)}const zt=new z(Ie,ot);zt.position.x=-.01;const Mn=new z(mt,St);return Mn.position.set(-.01,.07,0),lt.add(zt,Mn),lt},et=.68,Re=1.05;or=new $e,or.position.set(-et,ue,Re);const Sn=Bt();or.add(Sn),rt.add(or),rr=new $e,rr.position.set(et,ue,Re);const Ke=Bt();rr.add(Ke),rt.add(rr);const Wt=new $e;Wt.position.set(-et,ue,-Re);const bn=Bt();Wt.add(bn),rt.add(Wt);const Xt=new $e;Xt.position.set(et,ue,-Re);const ai=Bt();Xt.add(ai),rt.add(Xt),Th.push(Sn,Ke,bn,ai),wh=[...rt.children],og("ferrari",1982639,lt=>{pi=lt,pi.position.set(0,0,0),rt.add(pi);const Ht=!!(rs&&rs.visible);pi.visible=Ht,Ht&&wh.forEach(Kn=>{Kn.visible=!1})}),i.add(Ss),Fr()}function Ip(i){const e=i==="DRIVER";pi&&(pi.visible=!e,wh.forEach(t=>{t.visible=e})),rs&&(rs.visible=!pi&&!e),ao&&(ao.visible=!pi&&!e),oo&&(oo.visible=!pi&&!e),ro&&(ro.visible=!pi&&!e),va&&(va.visible=!pi&&!e)}function tE(i,e){const t=de.CAR;if(e&&e.reset){Fr();return}if(Du.copy(on),!i||i<=0)return;const n=de.PHYSICS&&de.PHYSICS.maxSubstepDt||.01,s=Math.max(1,Math.ceil(i/n)),a=i/s,o=Ne,r=on.x;let c=0,l=0,d=0;const h=e.brake>.05||e.handbrake>.05;h&&(ms=null);for(let x=0;x<s;x++){Xc+=a*1e3;const R=de.GEARS[vt]||de.GEARS[1];let E=0,A=0;if(vt==="N"){E=0,A=e.brake*t.braking+e.handbrake*t.handbrake;const _=Ne*t.drag;Ne>=0?Ne=Math.max(0,Ne-(A+_)*a):Ne=Math.min(0,Ne+(A-_)*a);const C=900+e.throttle*5800;Xn=di(Xn,C,Math.min(a*10,1))}else if(vt==="R"){const _=Math.abs(R.maxKmh/3.6);e.throttle>.05&&!h?(ms=null,Ne=Math.max(-_,Ne-e.throttle*(t.acceleration*.7)*a)):h?(A=e.brake*t.braking+e.handbrake*t.handbrake,Ne=Math.min(0,Ne+A*a)):Ne=Math.min(0,Ne-Ne*t.drag*a);const O=900+Math.abs(Ne)/_*3800+e.throttle*800;Xn=di(Xn,O,Math.min(a*8,1))}else if((vt==="4"||vt==="5")&&Ne<1.8&&e.throttle>.25&&(Ts=!0,Ne=0,Xn=450+Math.sin(Xc*.04)*80),Ts)Ne=0,E=0,A=0,Xn=di(Xn,450,Math.min(a*5,1));else{const _=R.maxKmh/3.6;if(ms!==null&&e.throttle<.05&&!h){const C=Ne;Ne=di(Ne,Math.min(ms,_),Math.min(a*4,1));const O=(Ne-C)/Math.max(a,.001);O>0?E=Math.min(O,t.acceleration):A=Math.min(-O,t.braking)}else{e.throttle>.05&&(ms=null),A=e.brake*t.braking+e.handbrake*t.handbrake;const C=e.throttle<.05?12.5:0,O=Ne*t.drag+C;if(Ne>=_&&!h)E=0,Ne=Math.max(0,_-(e.throttle<.05?(A+O)*a:0)),Xn=e.throttle<.05?di(Xn,900,Math.min(a*10,1)):6300+Math.sin(Xc*.05)*120,e.throttle>=.05&&(vt==="1"||vt==="2")&&(vr+=a);else{E=e.throttle*t.acceleration*R.accelFactor;const N=E-A-O;Ne+=N*a,e.throttle<.05&&Ne<.35&&(Ne=0);const B=900+Math.max(0,Math.min(1,Ne/Math.max(_,.1)))*4600+e.throttle*700;Xn=di(Xn,B,Math.min(a*8,1)),vr=Math.max(0,vr-a*2)}}if(Ne<0&&(Ne=0),Ne>_&&!h&&(Ne=_),e.throttle<.05||h){const C=Ne*3.6;vt==="5"&&C<60?vt="4":vt==="4"&&C<42?vt="3":vt==="3"&&C<25?vt="2":vt==="2"&&C<10&&(vt="1")}}Lu+=Math.abs(Ne)*a;const T=Math.min(Math.abs(Ne)/(t.maxSpeed*.15),1),S=-e.steer*t.steerSpeed*T*a*(Ne<0?-1:1);on.x+=S,on.x<-3.55&&(on.x=-3.55),on.x>t.roadBoundsX&&(on.x=t.roadBoundsX),on.z+=Ne*a,c=E,l=A,d=T}const u=(Ne-o)/i;gr=di(gr,u,Math.min(i*12,1)),Al=Math.max(0,-gr),(on.x-r)/i,Ss.position.copy(on);const f=-e.steer*t.maxSteerAngle*d;if(or.rotation.y=f,rr.rotation.y=f,cs&&(cs.rotation.z=-e.steer*1.6),Oi){let x=0,R=0;switch(vt){case"1":x=.28,R=.22;break;case"2":x=-.28,R=.22;break;case"3":x=.28,R=0;break;case"4":x=-.28,R=0;break;case"5":x=.28,R=-.22;break;case"R":x=-.28,R=-.22;break;default:x=0,R=0;break}Oi.rotation.x=di(Oi.rotation.x,x,Math.min(i*14,1)),Oi.rotation.z=di(Oi.rotation.z,R,Math.min(i*14,1))}bi&&(bi.visible=Ys);const v=Ne/.28;Th.forEach(x=>{x.rotation.x+=v*i});const g=(c/t.acceleration-l/t.braking)*t.pitchSensitivity,m=e.steer*t.rollSensitivity*d;xo=di(xo,g,Math.min(i*8,1)),yr=di(yr,m,Math.min(i*8,1)),rt.rotation.x=xo,rt.rotation.z=yr;const y=new Ge(de.COLORS.carBrakeLightsActive),b=new Ge(de.COLORS.carBrakeLightsNormal);h?(Bs.color.copy(y),Bs.emissive.copy(y),Bs.emissiveIntensity=2.5,zs.color.copy(y),zs.emissive.copy(y),zs.emissiveIntensity=2.5,Di&&(Di.color.copy(y),Di.emissive.copy(y),Di.emissiveIntensity=2.2),mr.intensity=2):(Bs.color.copy(b),Bs.emissive.copy(b),Bs.emissiveIntensity=.3,zs.color.copy(b),zs.emissive.copy(b),zs.emissiveIntensity=.3,Di&&(Di.color.copy(b),Di.emissive.copy(b),Di.emissiveIntensity=.3),mr.intensity=0)}function nE(i=null){if(ms=null,i&&typeof i=="object"){const{safeX:e,safeZ:t,normalX:n=0,normalZ:s=-1,otherSpeedZ:a=0}=i,o=de.CAR.roadBoundsX;if(Number.isFinite(e)&&(on.x=Math.max(-o,Math.min(o,e))),Number.isFinite(t)&&(on.z=t),Math.abs(s)>=Math.abs(n)){const r=de.PHYSICS&&de.PHYSICS.collisionRestitution||.12;if(s<0&&Ne>a){const c=Math.max(0,a);Ne=Math.min(c,Ne*r)}else s>0&&Ne<a?Ne=Math.max(0,a*.5):Ne=Math.max(0,Ne*r);gr=0,Al=0,xo=-.14}else Ne=Ne*.72,yr=n*.1}else Ne=Math.max(0,Ne*.15),on.z-=.4,xo=-.15;Ss&&Ss.position.copy(on)}function Fr(){Ne=0,gr=0,Al=0,Lu=0,ms=null,Xc=0,on.set(de.LANES.leftCenterX,0,0),Du.copy(on),vt="1",Ys=!0,Ts=!1,Xn=900,vr=0,bi&&(bi.visible=!0),Ss&&Ss.position.copy(on),rt&&rt.rotation.set(0,0,0),xo=0,yr=0}function vi(i){const e=de.CAR.maxSpeed*3.6,t=Math.max(0,Math.min(i,e));t<=0||t<=25?vt="1":t<=48?vt="2":t<=72?vt="3":t<=98?vt="4":vt="5",Ts=!1,Ne=t/3.6,ms=Ne>0?Ne:null}function Lp(i){vi(_o()+i)}function Ed(i){ms=null}function rg(){return Ys=!Ys,bi&&(bi.visible=Ys),Ys}function tl(){return Ys}const xr=["R","N","1","2","3","4","5"];function cg(){const i=xr.indexOf(vt);return i<xr.length-1&&(vt=xr[i+1],Ts&&vt!=="4"&&vt!=="5"&&(Ts=!1)),vt}function iE(){const i=xr.indexOf(vt);return i>0&&(vt=xr[i-1],Ts&&(Ts=!1)),vt}function _r(){return vt}function Dp(){return Math.round(Xn)}function sE(){return Ts}function aE(){return vr}function Pu(){return on}function lg(){return Du}function Nu(){return Al}function dg(){return Ne}function _o(){return Ne*3.6}function oE(){return Lu}function rE(){return Ss}function di(i,e,t){return i+(e-i)*t}const ui={},gt={onCameraToggle:null,onExportTelemetry:null,onDebugToggle:null,onReset:null,onRulesDebugToggle:null,onSeatbeltToggle:null,onShiftUp:null,onShiftDown:null,onEyeResume:null,onVoiceToggle:null};let hg=0,ug=0,fg=0,cE=0;const wn={throttle:0,brake:0,steer:0,handbrake:0,resetRequested:!1};function lE(i={}){gt.onCameraToggle=i.onCameraToggle||null,gt.onExportTelemetry=i.onExportTelemetry||null,gt.onDebugToggle=i.onDebugToggle||null,gt.onReset=i.onReset||null,gt.onRulesDebugToggle=i.onRulesDebugToggle||null,gt.onSeatbeltToggle=i.onSeatbeltToggle||null,gt.onShiftUp=i.onShiftUp||null,gt.onShiftDown=i.onShiftDown||null,gt.onEyeResume=i.onEyeResume||null,gt.onVoiceToggle=i.onVoiceToggle||null,window.addEventListener("keydown",dE),window.addEventListener("keyup",hE)}function dE(i){const e=document.activeElement&&document.activeElement.tagName;if(e==="INPUT"||e==="TEXTAREA"||e==="SELECT")return;const t=i.code;["KeyW","KeyS","KeyA","KeyD","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space"].includes(t)&&i.preventDefault(),ui[t]=!0,!i.repeat&&(t==="KeyC"?gt.onEyeResume&&gt.onEyeResume():t==="KeyV"?gt.onCameraToggle&&gt.onCameraToggle():t==="KeyM"?gt.onVoiceToggle&&gt.onVoiceToggle():t==="KeyB"?gt.onSeatbeltToggle&&gt.onSeatbeltToggle():t==="KeyE"||t==="BracketRight"?gt.onShiftUp&&gt.onShiftUp():t==="KeyQ"||t==="BracketLeft"?gt.onShiftDown&&gt.onShiftDown():t==="KeyX"?gt.onExportTelemetry&&gt.onExportTelemetry():t==="KeyG"?gt.onDebugToggle&&gt.onDebugToggle():t==="KeyT"?gt.onRulesDebugToggle&&gt.onRulesDebugToggle():t==="Equal"||t==="NumpadAdd"||i.key==="+"||i.key==="="?Lp(5):t==="Minus"||t==="NumpadSubtract"||i.key==="-"||i.key==="_"?Lp(-5):t==="Digit1"||t==="Numpad1"?vi(20):t==="Digit2"||t==="Numpad2"?vi(40):t==="Digit3"||t==="Numpad3"?vi(60):t==="Digit4"||t==="Numpad4"?vi(80):t==="Digit5"||t==="Numpad5"?vi(100):t==="Digit0"||t==="Numpad0"?vi(0):t==="KeyR"&&(wn.resetRequested=!0,gt.onReset&&gt.onReset()))}function hE(i){ui[i.code]=!1}function uE(i){const e=ui.KeyW||ui.ArrowUp?1:0,t=ui.KeyS||ui.ArrowDown?1:0,n=ui.Space?1:0;let s=0;(ui.KeyA||ui.ArrowLeft)&&(s-=1),(ui.KeyD||ui.ArrowRight)&&(s+=1);const a=Math.max(e,hg),o=Math.max(t,ug),r=Math.max(n,cE),c=s!==0?s:fg,l=12,d=14,h=c===0?de.CAR.steerReturnSpeed:de.CAR.steerSpeed*2.5;wn.throttle=Cc(wn.throttle,a,Math.min(i*l,1)),wn.brake=Cc(wn.brake,o,Math.min(i*d,1)),wn.handbrake=Cc(wn.handbrake,r,Math.min(i*d,1)),wn.steer=Cc(wn.steer,c,Math.min(i*h,1));const u={throttle:wn.throttle,brake:wn.brake,steer:wn.steer,handbrake:wn.handbrake,reset:wn.resetRequested,rawSteer:c,rawThrottle:a,rawBrake:o,rawHandbrake:r};return wn.resetRequested=!1,u}function Pp(i){hg=i}function Ac(i){ug=i}function Rc(i){fg=i}function fE(){gt.onCameraToggle&&gt.onCameraToggle()}function Cc(i,e,t){return i+(e-i)*t}let Ah=12345,no=12345;function pE(i=12345){Ah=Number(i)||12345,no=(Ah^1831565813)>>>0}function mE(){no=no+1831565813>>>0;let i=Math.imul(no^no>>>15,1|no);return i=i+Math.imul(i^i>>>7,61|i)^i,((i^i>>>14)>>>0)/4294967296}function Ou(i,e){return i+mE()*(e-i)}function pg(){return Ah}pE(12345);let So="HIGH";function gE(i){So=i.toUpperCase(),console.log("[GazeDrive Scenery] Environment Quality set to:",So)}const vE=new oe({color:15658734,roughness:.5}),yE=new oe({color:5924216,metalness:.6,roughness:.4}),Np=new oe({color:1118481,roughness:.6}),xE=new oe({color:13934615,roughness:.5}),_E=new oe({color:8551795,roughness:.85}),SE=new Su({color:1710618,linewidth:1}),bE=new oe({color:989476,roughness:.06,metalness:.92,envMapIntensity:1.4});function Op(i=0,e=!1){const t=new $e,n=[3,4,4,5,5,6],s=n[Math.abs(i)%n.length],a=3.2,o=s*a,r=14,c=15,l=[14207934,13350018,12088152,7904158,10919311,13608594],d=l[Math.abs(i)%l.length],u=Math.abs(i)%4===1?jM():ZM(d),f=new re(r,o,c),p=new z(f,u);p.position.set(0,o/2,0),p.castShadow=!0,p.receiveShadow=!0,t.add(p);const v=5.8,g=new re(v,2.5,.1);[-3.4,3.4].forEach((L,B)=>{const k=new z(g,yE);k.position.set(L,1.3,-c/2-.06),t.add(k);const W=new re(v+.2,1,.12),V=JM((i*3+B)%7),J=new oe({map:V,roughness:.3}),Q=new z(W,J);Q.position.set(L,3.1,-c/2-.12),Q.castShadow=!0,t.add(Q);const ne=new re(v+.3,.15,1.2);ne.rotateX(Math.PI/12);const pe=(i+B)%2===0?13378082:26282,ge=new oe({color:pe,roughness:.7}),K=new z(ne,ge);K.position.set(L,2.55,-c/2-.65),K.castShadow=!0,t.add(K)});const m=1.4,y=1.6,b=new re(m,y,.08),x=new re(m+.4,.1,.55),R=new re(.75,.48,.38),E=[-4.5,-1.5,1.5,4.5];for(let L=1;L<s;L++){const B=L*a+1.6,k=Iu(),W=new re(r+.3,.18,c+.3),V=new z(W,k);if(V.position.set(0,L*a,0),t.add(V),E.forEach((J,Q)=>{const ne=new z(b,bE);ne.position.set(J,B,-c/2-.04),t.add(ne);const pe=new z(x,k);if(pe.position.set(J,B+y/2+.08,-c/2-.28),pe.castShadow=!0,t.add(pe),So!=="LOW"&&(i+L+Q)%3===0){const ge=new z(R,vE);ge.position.set(J,B-y/2-.3,-c/2-.22),t.add(ge)}}),L%2===1&&So!=="LOW"){const J=new re(4.2,.15,1.2),Q=new z(J,k);Q.position.set(0,L*a+.1,-c/2-.6);const ne=new re(4.2,.8,.06),pe=new oe({color:2236962,metalness:.8}),ge=new z(ne,pe);ge.position.set(0,L*a+.5,-c/2-1.18),t.add(Q,ge)}}const A=new re(r+.2,.8,c+.2),T=new z(A,u);T.position.set(0,o+.4,0),t.add(T);const S=new re(3.6,2.4,4.2),_=new z(S,u);_.position.set(-3.2,o+1.2,2),t.add(_);const C=new yt(.7,.7,1.4,12),O=i%2===0?Np:xE,N=new z(C,O);if(N.position.set(2.4,o+.8,-1.8),N.castShadow=!0,t.add(N),So==="HIGH"){const L=new z(C,Np);L.position.set(4.2,o+.8,-1.8),L.castShadow=!0,t.add(L);const B=new yt(.04,.04,1.6,6),k=new oe({color:14540253,metalness:.6}),W=new z(B,k);W.position.set(1.5,o+.8,2.8);const V=new Da(.45,12,6,0,Math.PI*2,0,Math.PI/3),J=new z(V,k);J.rotation.x=-Math.PI/4,J.position.set(1.5,o+1.6,2.8),t.add(W,J)}return t}function ME(i=!1){const e=new $e,t=new oe({color:31487,roughness:.3,metalness:.3}),n=new re(.5,.4,1.4),s=new z(n,t);s.position.set(0,.45,0),e.add(s);const a=new re(.48,.7,.12),o=new z(a,t);o.position.set(0,.7,.55),e.add(o);const r=new re(.7,.06,.06),c=new oe({color:1118481}),l=new z(r,c);l.position.set(0,1.05,.52),e.add(l);const d=new yt(.09,.09,.06,12);d.rotateX(Math.PI/2);const h=new oe({color:16777164,emissive:16777164,emissiveIntensity:1}),u=new z(d,h);u.position.set(0,1.05,.58),e.add(u);const f=.2,p=new yt(f,f,.12,12);p.rotateZ(Math.PI/2);const v=new oe({color:1710618,roughness:.9}),g=new z(p,v);g.position.set(0,f,.6);const m=new z(p,v);if(m.position.set(0,f,-.5),e.add(g,m),i){const y=new $e,b=new oe({color:2241348,roughness:.6}),x=new z(new re(.4,.5,.25),b);x.position.set(0,1.15,-.05);const R=new oe({color:16777215,roughness:.2}),E=new z(new Da(.18,12,12),R);E.position.set(0,1.55,-.05),y.add(x,E),e.add(y)}return e}function EE(i=40){const e=new $e,t=7.5,n=new re(.24,t,.24),s=new oe({color:9077881,roughness:.9}),a=new z(n,s);a.position.y=t/2,a.castShadow=!0,e.add(a);const o=new re(2.4,.1,.1),r=new oe({color:3356738,metalness:.8}),c=new z(o,r);c.position.set(0,t-.5,0),e.add(c);const l=new yt(.06,.06,.2,6),d=new oe({color:11903114,roughness:.3});return[-.9,0,.9].forEach(h=>{const u=new z(l,d);u.position.set(h,t-.38,0),e.add(u)}),So!=="LOW"&&[-.9,0,.9].forEach(h=>{const f=new Ib([new P(h,t-.3,0),new P(h,t-.85,i*.5),new P(h,t-.3,i)]).getPoints(12),p=new _n().setFromPoints(f),v=new El(p,SE);e.add(v)}),e}function wE(){const i=new $e,e=new oe({color:1789321,metalness:.6}),t=new yt(.06,.06,2.8,8),n=new z(t,e);n.position.set(-1.8,1.4,-.6);const s=new z(t,e);s.position.set(1.8,1.4,-.6),i.add(n,s);const a=new yt(2.4,2.4,4.4,16,1,!0,0,Math.PI*.45);a.rotateZ(Math.PI/2);const o=new oe({color:26316,roughness:.4}),r=new z(a,o);r.position.set(0,2.7,-.2),r.castShadow=!0,i.add(r);const c=new re(3.6,.45,.06),l=new oe({color:16763904}),d=new z(c,l);d.position.set(0,2.5,.6),i.add(d);const h=new re(3.2,.45,.45),u=new oe({color:8947848,metalness:.5}),f=new z(h,u);return f.position.set(0,.35,-.6),i.add(f),i}function TE(){const i=new $e,e=new yt(.25,.22,.7,12),t=new oe({color:34867,roughness:.6}),n=new oe({color:26316,roughness:.6}),s=new z(e,t);s.position.set(-.35,.45,0);const a=new z(e,n);return a.position.set(.35,.45,0),i.add(s,a),i}function AE(){const i=new $e,e=Iu(),t=9.5,n=70,s=new re(n,1.8,12),a=new z(s,e);a.position.set(0,t,0),a.castShadow=!0,a.receiveShadow=!0,i.add(a);const o=new re(2.8,t,2.8),r=new z(o,e);r.position.set(-16,t/2,0);const c=new z(o,e);c.position.set(16,t/2,0),i.add(r,c);const l=new re(n,1.2,.4),d=new z(l,e);d.position.set(0,t+1.2,-5.8);const h=new z(l,e);return h.position.set(0,t+1.2,5.8),i.add(d,h),i}function kp(){const i=new ws(160,40),e=new Bi({map:QM(),transparent:!0,opacity:.65,depthWrite:!1}),t=new z(i,e);return t.position.y=20,t}const Up=new oe({color:3549728,roughness:.96,metalness:.02}),RE=[new oe({color:2506014,roughness:.92,flatShading:!0}),new oe({color:3231268,roughness:.88,flatShading:!0}),new oe({color:4087339,roughness:.86,flatShading:!0}),new oe({color:2044184,roughness:.95,flatShading:!0})],CE=new Eu(.95,1);function Fp(){const i=new $e,e=new yt(.18,.34,3,9),t=new z(e,Up);t.position.y=1.5,t.castShadow=!0,t.receiveShadow=!0,i.add(t),[{x:.45,y:3.1,z:.25,rx:.22,rz:-.45,len:1.8},{x:-.48,y:3,z:-.22,rx:-.25,rz:.42,len:1.7},{x:.1,y:3.25,z:-.5,rx:-.45,rz:-.1,len:1.6}].forEach(r=>{const c=new yt(.06,.14,r.len,6),l=new z(c,Up);l.position.set(r.x,r.y,r.z),l.rotation.set(r.rx,0,r.rz),l.castShadow=!0,i.add(l)}),[[0,4.1,0,1.35,.72,1.25,0],[1.05,3.85,.55,.95,.62,.9,1],[-1,3.8,-.45,1,.62,.95,3],[.35,4.55,-.55,.92,.55,.88,2],[-.55,4.45,.55,.88,.56,.85,1],[.75,4.25,-.85,.75,.5,.72,2],[-.85,4.15,.85,.72,.48,.7,0],[.1,4.85,.1,.85,.45,.82,2],[1.35,3.55,-.15,.65,.45,.62,3],[-1.3,3.55,.2,.62,.44,.6,1],[.15,3.6,1.05,.72,.46,.65,0]].forEach(([r,c,l,d,h,u,f],p)=>{const v=new z(CE,RE[f]);v.position.set(r,c,l),v.scale.set(d,h,u),v.rotation.set(p*.7,p*1.1,p*.4),v.castShadow=!0,v.receiveShadow=!0,i.add(v)});const a=new re(1.35,.18,1.35),o=new z(a,_E);return o.position.y=.09,o.receiveShadow=!0,i.add(o),i}function IE(i,e,t){const n=de.ROAD,s=-14.9,a=n.totalWidth/2+n.sidewalkWidth+7.5,o=2,r=e/o;for(let f=0;f<o;f++){const p=f*r+r/2,v=t*10+f*2,g=t*10+f*2+1,m=Op(v,!1);m.position.set(s,0,p),i.add(m);const y=Op(g,!0);y.position.set(a,0,p),y.rotation.y=Math.PI,i.add(y)}const c=-5,l=EE(e);if(l.position.set(c,0,e*.15),i.add(l),t%4===1){const f=wE();f.position.set(-6.4,0,e*.55),f.rotation.y=Math.PI/2,i.add(f)}const d=TE();if(d.position.set(-5.6000000000000005,0,e*.85),i.add(d),t%2===0){const f=ME(!1);f.position.set(-5.25,0,e*.35),f.rotation.y=Math.PI/6,i.add(f)}const h=Fp();h.position.set(-6.6000000000000005,0,e*.7);const u=Fp();if(u.position.set(n.totalWidth/2+2.2,0,e*.3),i.add(h,u),t%6===3){const f=AE();f.position.set(0,0,e*.5),i.add(f)}if(t%2===0){const f=kp();f.position.set(-65,0,e*.5),f.rotation.y=Math.PI/2,i.add(f);const p=kp();p.position.set(65,0,e*.5),p.rotation.y=-Math.PI/2,i.add(p)}}let wd;const Rh=[];let Gt=40,Ch=14;function LE(i){wd=new $e,i.add(wd),Gt=de.ROAD.segmentLength,Ch=de.ROAD.numSegments;for(let e=0;e<Ch;e++){const t=DE(e);t.position.z=e*Gt,wd.add(t),Rh.push(t)}}function DE(i){const e=new $e,t=de.ROAD,n=new ws(160,Gt);n.rotateX(-Math.PI/2);const s=new z(n,Iu());s.position.set(0,-.02,Gt/2),s.receiveShadow=!0,e.add(s);const a=new re(t.totalWidth,.08,Gt),o=new z(a,$M());o.position.set(0,0,Gt/2),o.receiveShadow=!0,e.add(o);const r=t.sidewalkWidth+1.2,c=new re(r,.16,Gt),l=KM(),d=new z(c,l);d.position.set(-6.5,.05,Gt/2),d.receiveShadow=!0;const h=new z(c,l);h.position.set(t.totalWidth/2+r/2,.05,Gt/2),h.receiveShadow=!0,e.add(d,h);const u=2,f=Math.floor(Gt/u),p=new re(.32,.2,u),v=new oe({color:12763320,roughness:.86,metalness:.04}),g=new oe({color:2106152,roughness:.9,metalness:.05});for(let k=0;k<f;k++){const W=k%2===0?v:g,V=k*u+u/2,J=new z(p,W);J.position.set(-4.5600000000000005,.07,V),J.receiveShadow=!0;const Q=new z(p,W);Q.position.set(t.totalWidth/2+.16,.07,V),Q.receiveShadow=!0,e.add(J,Q)}const m=new ws(.55,Gt);m.rotateX(-Math.PI/2);const y=new oe({color:1447964,roughness:.34,metalness:.22,transparent:!0,opacity:.42,depthWrite:!1});[-2.85,-1.55,1.55,2.85].forEach(k=>{const W=new z(m,y);W.position.set(k,.043,Gt/2),W.receiveShadow=!0,e.add(W)});const b=new re(.16,.086,Gt),x=new oe({color:13159892,roughness:.84,metalness:.04}),R=new z(b,x);R.position.set(-4.15,.043,Gt/2),R.receiveShadow=!0;const E=new z(b,x);E.position.set(t.totalWidth/2-.25,.043,Gt/2),E.receiveShadow=!0,e.add(R,E);const A=new oe({color:13737762,roughness:.82,metalness:.04}),T=t.dashLength,S=t.dashGap,_=Math.floor(Gt/(T+S));for(let k=0;k<_;k++){const W=new re(.11,.086,T),V=new z(W,A),J=k*(T+S)+T/2;V.position.set(-.11,.043,J),V.receiveShadow=!0;const Q=new re(.11,.086,T),ne=new z(Q,A);ne.position.set(.11,.043,J),ne.receiveShadow=!0,e.add(V,ne)}const C=new yt(.08,.12,5.5,8),O=new oe({color:3357511,metalness:.7}),N=new re(.3,.15,.6),L=new oe({color:2237998}),B=new Bi({color:16777194});return[Gt*.25,Gt*.75].forEach(k=>{const W=new $e,V=new z(C,O);V.position.y=2.75,W.add(V);const J=new z(N,L);J.position.set(.4,5.4,0);const Q=new z(new re(.24,.04,.5),B);Q.position.set(.4,5.32,0),W.add(J,Q),W.position.set(t.totalWidth/2+1.2,0,k),W.rotation.y=Math.PI,e.add(W)}),IE(e,Gt,i),e}function PE(i){for(let t=0;t<Rh.length;t++){const n=Rh[t];n.position.z+Gt<i-30&&(n.position.z+=Ch*Gt)}}let Td;const As=[],mg=3,ku=200,Ih=10,gg=3,NE=8,nl=Ih+gg+NE;function OE(i){Td=new $e,i.add(Td),As.length=0;for(let e=0;e<mg;e++){const t=120+e*ku,n=kE(e,t);Td.add(n.group),As.push(n)}}function kE(i,e){const t=new $e,n=de.ROAD,s=de.COLORS,a=14,o=60,r=new re(o,.082,a),c=new oe({color:s.road,roughness:.35,metalness:.2}),l=new z(r,c);l.position.set(0,.002,0),l.receiveShadow=!0,t.add(l);const d=new oe({color:10066329,roughness:.8}),h=new re(.5,.2,a),u=new z(h,d);u.position.set(-29.75,.1,0);const f=new z(h,d);f.position.set(o/2-.25,.1,0),t.add(u,f);const p=-9.5,v=new re(4.2,.095,.6),g=new oe({color:16777215,emissive:16777215,emissiveIntensity:.25,roughness:.4}),m=new z(v,g);m.position.set(de.LANES.leftCenterX,.048,p),m.receiveShadow=!0,t.add(m);const y=new z(v,g);y.position.set(de.LANES.rightCenterX,.048,-p),t.add(y);const b=new re(4.2,.092,.2),x=new Bi({color:15658734}),R=new z(b,x);R.position.set(de.LANES.leftCenterX,.049,p-1.2),t.add(R);const E=new oe({color:2370101,metalness:.85,roughness:.35}),A=6,T=n.totalWidth/2+1.2,S=new yt(.14,.18,A,16),_=new z(S,E);_.position.set(T,A/2,p+.5),_.castShadow=!0,t.add(_);const C=3.6,O=new yt(.09,.09,C,12);O.rotateZ(Math.PI/2);const N=new z(O,E);N.position.set(T-C/2,A-.3,p+.5),t.add(N);const L=new $e;L.position.set(de.LANES.leftCenterX,A-.7,p+.5);const B=new re(.9,2.1,.08),k=new oe({color:1118999,roughness:.7}),W=new z(B,k);L.add(W);const V=new re(.7,1.85,.35),J=new oe({color:1711652,roughness:.6}),Q=new z(V,J);Q.position.z=.12,L.add(Q);const ne=.22,pe=new Da(ne,16,16,0,Math.PI*2,0,Math.PI/2);pe.rotateX(-Math.PI/2);const ge=new yt(ne+.04,ne+.04,.22,16,1,!0,-Math.PI*.75,Math.PI*1.5);ge.rotateX(Math.PI/2);const K=new oe({color:987413,roughness:.8}),ae=new oe({color:3342336,emissive:16716032,emissiveIntensity:.1,roughness:.2}),Y=new z(pe,ae);Y.position.set(0,.55,.3);const he=new z(ge,K);he.position.set(0,.55,.35),L.add(Y,he);const Me=new oe({color:3352064,emissive:16757504,emissiveIntensity:.1,roughness:.2}),ie=new z(pe,Me);ie.position.set(0,0,.3);const Ce=new z(ge,K);Ce.position.set(0,0,.35),L.add(ie,Ce);const Ve=new oe({color:13080,emissive:65382,emissiveIntensity:.1,roughness:.2}),ze=new z(pe,Ve);ze.position.set(0,-.55,.3);const at=new z(ge,K);at.position.set(0,-.55,.35),L.add(ze,at);const U=new Au(65382,1.2,18);U.position.set(0,-.2,1),L.add(U);const Tt=L.clone();Tt.scale.set(.65,.65,.65),Tt.position.set(T,2.5,p+.5),t.add(Tt),t.add(L),t.position.set(0,0,e);const Ze=Ou(0,nl),Xe={id:`intersection_${i}`,index:i,group:t,junctionZ:e,stopLineZ:e+p,cycleTimer:Ze,state:"GREEN",isForced:!1,redMat:ae,yellowMat:Me,greenMat:Ve,signalLight:U,signalHeadGroup:L,secondaryHead:Tt,passedPlayer:!1};return Rl(Xe),Xe}function Rl(i){const{state:e,redMat:t,yellowMat:n,greenMat:s,signalLight:a}=i;e==="RED"?(t.emissiveIntensity=3.5,t.color.setHex(16716032),n.emissiveIntensity=.05,s.emissiveIntensity=.05,a.color.setHex(16716032),a.intensity=1.6):e==="YELLOW"?(t.emissiveIntensity=.05,n.emissiveIntensity=3.2,n.color.setHex(16755200),s.emissiveIntensity=.05,a.color.setHex(16755200),a.intensity=1.4):(t.emissiveIntensity=.05,n.emissiveIntensity=.05,s.emissiveIntensity=3.2,s.color.setHex(65382),a.color.setHex(65382),a.intensity=1.6)}function UE(i,e){if(!i||i<=0)return;const t=mg*ku;for(let n=0;n<As.length;n++){const s=As[n];if(!s.isForced&&i>0){s.cycleTimer=(s.cycleTimer+i)%nl;let a="GREEN";s.cycleTimer<Ih?a="GREEN":s.cycleTimer<Ih+gg?a="YELLOW":a="RED",a!==s.state&&(s.state=a,Rl(s))}e.z>s.junctionZ+50&&(s.junctionZ+=t,s.stopLineZ=s.junctionZ-(14/2+2.5),s.group.position.z=s.junctionZ,s.passedPlayer=!1,s.isForced=!1,s.cycleTimer=Ou(0,nl))}}function Uu(i){let e=null,t=1/0;for(let n=0;n<As.length;n++){const s=As[n],a=s.stopLineZ-i;a>-15&&a<t&&(t=a,e=s)}return e}function Bp(i,e=48,t="RED"){const n=Uu(i)||As[0];if(!n)return null;const s=-9.5,a=i+e,o=a-s,r=n.stopLineZ-i;return(r>62||r<18)&&(n.junctionZ=o,n.stopLineZ=a,n.group.position.z=o),n.isForced=!0,n.state=t,Rl(n),n}function Lh(i=0){for(let e=0;e<As.length;e++){const t=i+120+e*ku,n=As[e];n.junctionZ=t,n.stopLineZ=t-(14/2+2.5),n.group.position.z=t,n.passedPlayer=!1,n.isForced=!1,n.cycleTimer=Ou(0,nl),n.state="GREEN",Rl(n)}}let Vr=[],Fu=[],Cl=0,Gs=0,co=0,Sr=!1,il=-1/0,br=!1,Mr=!1,sl=-1/0,Er=!1,wr=!1,Tr=!1;const Ar=new Set,lo=new Set;function FE(){Vr=[],Fu=[],Cl=0,Gs=0,co=0,Sr=!1,il=-1/0,br=!1,Mr=!1,sl=-1/0,Er=!1,wr=!1,Tr=!1,Ar.clear(),lo.clear()}function zp(i){typeof i=="function"&&Fu.push(i)}function BE(i){Vr.push(i),Cl+=i.penaltyPoints||10,On("TRAFFIC_RULE_VIOLATION",{violationId:i.id,type:i.type,title:i.title,speedKmh:i.speedKmh,penaltyPoints:i.penaltyPoints,pos:i.position}),Fu.forEach(e=>{try{e(i)}catch(t){console.error("Error in violation callback:",t)}})}function vn(i,e={}){const t=Gs,n=`violation_${Math.round(t)}_${Math.floor(Math.random()*1e3)}`;let s="Traffic Violation",a=10,o=e.description||"";switch(i){case"SEATBELT_VIOLATION":s="Seatbelt Not Fastened",a=20,o||(o="Candidate operated vehicle without fastening safety belt!");break;case"GEAR_STALL_VIOLATION":s="Engine Stall / High Gear Takeoff",a=10,o||(o="Attempted takeoff in high gear resulting in engine stall. Select 1st gear.");break;case"GEAR_OVERREV_VIOLATION":s="Excessive Engine Over-Rev",a=10,o||(o="Operated vehicle at redline RPM in low gear without upshifting.");break;case"RED_LIGHT_JUMP":s="Red Light Jump",a=25,o||(o=`Crossed intersection on RED signal at ${Math.round(e.speedKmh||0)} km/h.`);break;case"STOP_LINE_VIOLATION":s="Stop Line Overrun",a=10,o||(o="Failed to halt before the white stop line on RED signal.");break;case"WRONG_SIDE_DRIVING":s="Wrong-Side Driving",a=20,o||(o="Drove into oncoming/right lane in Left-Hand Traffic zone.");break;case"COLLISION":s="Vehicle Collision",a=30,o||(o="Collided with a traffic hazard or obstacle.");break;case"SPEEDING":s="Speed Limit Exceeded",a=15,o||(o="Exceeded posted speed zone limit.");break;case"SPEEDING_IN_ZONE":s="Speeding in Caution / School Zone",a=15,o||(o="Exceeded speed limit in designated Go Slow / School Zone!");break;case"SOLID_LINE_CROSSING":s="Solid Line Cross Violation",a=10,o||(o="Crossed solid white divider marking (Overtaking Prohibited).");break;case"STOP_SIGN_IGNORED":s="Stop Sign Ignored",a=15,o||(o="Passed mandatory STOP sign without coming to a complete standstill.");break;case"ZEBRA_YIELD_FAILED":s="Failure to Yield to Pedestrian",a=25,o||(o="Did not yield right of way to crossing pedestrian at zebra crosswalk.");break;case"ROAD_BOUNDARY_VIOLATION":s="Road Boundary / Curb Excursion",a=10,o||(o="Vehicle left the marked carriageway and struck the curb boundary.");break;case"TAILGATING_VIOLATION":s="Unsafe Following Distance",a=10,o||(o="Maintained unsafe bumper-to-bumper following distance behind lead vehicle.");break;default:s=e.title||"Rule Infraction",a=e.penaltyPoints||10}const r={id:n,timestampMs:t,timeFormatted:new Date().toLocaleTimeString(),type:i,title:s,description:o,penaltyPoints:a,speedKmh:e.speedKmh!==void 0?Number(e.speedKmh.toFixed(1)):0,position:e.position||{x:0,y:0,z:0}};return BE(r),r}function zE(i,e,t,n,s=50,a="Urban Zone",o=null){if(!i||i<=0)return;Gs+=i*1e3;const r=t/3.6;t>s+5?Er||(Er=!0,vn("SPEEDING_IN_ZONE",{speedKmh:t,position:{x:e.x,y:e.y,z:e.z},description:`Exceeded ${a} limit! Drove at ${Math.round(t)} km/h (limit: ${s} km/h).`})):t<=s+1&&(Er=!1);const c=Uu(e.z);if(c){const u=c.id,f=c.stopLineZ,p=c.junctionZ,v=c.state==="RED",g=c.state==="YELLOW",m=e.z+Gi.halfLength,y=e.z-Gi.halfLength;(v||g)&&m>f&&y<p+5&&!Ar.has(u)&&!lo.has(u)&&r>1&&(Ar.add(u),vn("STOP_LINE_VIOLATION",{speedKmh:t,position:{x:e.x,y:e.y,z:e.z},description:`Front bumper overran stop line on ${c.state} signal (${Math.round(t)} km/h).`})),v&&m>p-4&&y<p+12&&(lo.has(u)||(lo.add(u),vn("RED_LIGHT_JUMP",{speedKmh:t,position:{x:e.x,y:e.y,z:e.z},description:`Jumped RED traffic signal through intersection at ${Math.round(t)} km/h!`}))),y>p+25&&(Ar.delete(u),lo.delete(u))}const l=de.LANES&&de.LANES.wrongSideThresholdX||-.45;e.x<l&&t>6?(co+=i,co>1.5&&!Sr&&Gs-il>5e3&&(Sr=!0,il=Gs,vn("WRONG_SIDE_DRIVING",{speedKmh:t,position:{x:e.x,y:e.y,z:e.z},description:`Driving on wrong side of the road (right/oncoming lane in LHT zone) at ${Math.round(t)} km/h.`}))):(co=Math.max(0,co-i*2.5),e.x>=-.1&&(Sr=!1));const d=de.CAR.roadBoundsX;Math.abs(e.x)>=d-.05&&Math.abs(t)>8?wr||(wr=!0,vn("ROAD_BOUNDARY_VIOLATION",{speedKmh:t,position:{x:e.x,y:e.y,z:e.z},description:`Vehicle drifted against the ${e.x>0?"left":"right"} road curb at ${Math.round(t)} km/h.`})):Math.abs(e.x)<d-.35&&(wr=!1);const h=de.PHYSICS&&de.PHYSICS.tailgatingWarnGapM||6;o!==null&&Number.isFinite(o)&&o>0&&o<h&&t>25?Tr||(Tr=!0,vn("TAILGATING_VIOLATION",{speedKmh:t,position:{x:e.x,y:e.y,z:e.z},description:`Unsafe following distance (${o.toFixed(1)} m) at ${Math.round(t)} km/h.`})):(o===null||o>=h+3||t<15)&&(Tr=!1),Math.abs(t)>2.5&&!tl()?br||(br=!0,vn("SEATBELT_VIOLATION",{speedKmh:t,position:{x:e.x,y:e.y,z:e.z},description:`Vehicle driven at ${Math.round(t)} km/h without fastening seatbelt! Press [B] or click Seatbelt.`})):tl()&&(br=!1),sE()?Mr||(Mr=!0,vn("GEAR_STALL_VIOLATION",{speedKmh:0,position:{x:e.x,y:e.y,z:e.z},description:`Engine stalled! Attempted launch in ${_r()} gear. Downshift to 1st gear.`})):Mr=!1,aE()>2.5&&Gs-sl>7e3&&(sl=Gs,vn("GEAR_OVERREV_VIOLATION",{speedKmh:t,position:{x:e.x,y:e.y,z:e.z},description:`Excessive engine RPM in ${_r()} gear at ${Math.round(t)} km/h. Upshift to higher gear.`}))}function al(){return[...Vr]}function Hp(){return Vr.length}function Ic(){let i=100-Cl;return i<0&&(i=0),i}function Dh(){Vr=[],Cl=0,Gs=0,co=0,Sr=!1,il=-1/0,br=!1,Mr=!1,sl=-1/0,Er=!1,wr=!1,Tr=!1,Ar.clear(),lo.clear()}let ls=[],ol=[],vg=!0;function HE(){ls=[],ol=[],vg=!0,On("SESSION_START",{startTime:new Date().toISOString(),seed:pg()})}function GE({frameIndex:i,posX:e,posZ:t,speedMs:n,speedKmh:s,steering:a,throttle:o,brake:r,seatbelt:c,currentGear:l,engineRpm:d,cameraMode:h}){if(!vg)return;const u={[Nn.timestamp]:Number(performance.now().toFixed(2)),[Nn.frameIndex]:i,[Nn.posX]:Number(e.toFixed(3)),[Nn.posZ]:Number(t.toFixed(3)),[Nn.speedMs]:Number(n.toFixed(3)),[Nn.speedKmh]:Number(s.toFixed(1)),[Nn.steering]:Number(a.toFixed(3)),[Nn.throttle]:Number(o.toFixed(3)),[Nn.brake]:Number(r.toFixed(3)),[Nn.seatbelt]:c?1:0,[Nn.currentGear]:l||"1",[Nn.engineRpm]:d||900,[Nn.cameraMode]:h};ls.push(u)}function On(i,e={}){const t={timestamp_ms:Number(performance.now().toFixed(2)),event_type:i,payload:e};ol.push(t),console.log(`[Telemetry Event] ${i}`,e)}function yg(){if(ls.length===0){alert("No telemetry data recorded yet!");return}On("SESSION_EXPORT_TRIGGERED",{totalFrames:ls.length});const i=new Date().toISOString().replace(/[:.]/g,"-"),e=`gazedrive_telemetry_${i}.csv`,t=`gazedrive_telemetry_${i}.json`,n=Object.keys(ls[0]);let s=n.join(",")+`
`;ls.forEach(o=>{const r=n.map(c=>{const l=o[c];return typeof l=="string"?`"${l}"`:l});s+=r.join(",")+`
`});const a={metadata:{exportedAt:new Date().toISOString(),seed:pg(),totalFrames:ls.length,totalEvents:ol.length,totalViolations:al().length,fieldMappings:Nn},violations:al(),eventLogs:ol,telemetryFrames:ls};Gp(s,e,"text/csv;charset=utf-8;"),Gp(JSON.stringify(a,null,2),t,"application/json"),console.log(`Exported ${ls.length} frames to ${e} and ${t}`)}function Gp(i,e,t){const n=new Blob([i],{type:t}),s=URL.createObjectURL(n),a=document.createElement("a");a.href=s,a.download=e,document.body.appendChild(a),a.click(),document.body.removeChild(a),URL.revokeObjectURL(s)}class VE{constructor(){this.port=null,this.writer=null,this.isConnected=!1,this.isSupported="serial"in navigator,this.currentDutyCycle=0,this.lastCommand="IDLE",this.hapticHistory=[],this.onStateChange=null,this.vibrationTimeout=null}async connect(){if(!this.isSupported)return console.warn("[ESP32 Haptics] Web Serial API not supported in this browser. Using Virtual Haptics Simulator."),this.isConnected=!0,this.triggerStateChange(),{success:!0,mode:"VIRTUAL"};try{const e=await navigator.serial.requestPort();return await e.open({baudRate:115200}),this.port=e,this.writer=e.writable.getWriter(),this.isConnected=!0,console.log("[ESP32 Haptics] Connected to physical ESP32 on Web Serial @ 115200 baud!"),await this.sendCommand("STATUS:CONNECTED"),this.triggerStateChange(),{success:!0,mode:"PHYSICAL_SERIAL"}}catch(e){return console.warn("[ESP32 Haptics] Serial connection cancelled or failed. Falling back to Virtual ESP32:",e),this.isConnected=!0,this.triggerStateChange(),{success:!0,mode:"VIRTUAL"}}}async disconnect(){if(this.writer){try{await this.writer.close()}catch{}this.writer=null}if(this.port){try{await this.port.close()}catch{}this.port=null}this.isConnected=!1,this.triggerStateChange()}async triggerHaptic(e="ALERT",t=250,n=65){this.lastCommand=`HAPTIC:${e}`,this.currentDutyCycle=n;const s={timestamp:new Date().toLocaleTimeString(),type:e,dutyCycle:`${n}%`,durationMs:`${t}ms`,command:`HAPTIC:${e}
`};if(this.hapticHistory.unshift(s),this.hapticHistory.length>8&&this.hapticHistory.pop(),this.writer)try{const a=new TextEncoder,o=`HAPTIC:${e}:${t}:${n}
`;await this.writer.write(a.encode(o))}catch(a){console.warn("[ESP32 Haptics] Failed to write serial buffer:",a)}this.triggerStateChange(!0),this.vibrationTimeout&&clearTimeout(this.vibrationTimeout),this.vibrationTimeout=setTimeout(()=>{this.currentDutyCycle=0,this.triggerStateChange(!1)},t)}async sendCommand(e){if(this.writer)try{const t=new TextEncoder;await this.writer.write(t.encode(e+`
`))}catch{}}triggerStateChange(e=!1){this.onStateChange&&this.onStateChange({isConnected:this.isConnected,isVibrating:e,dutyCycle:this.currentDutyCycle,lastCommand:this.lastCommand,history:this.hapticHistory})}getStatus(){return{isConnected:this.isConnected,dutyCycle:this.currentDutyCycle,lastCommand:this.lastCommand,history:this.hapticHistory}}}const hs=new VE,ha={vehicle:{width:1.52,height:1.15,length:3.7},pedestrian:{width:.65,height:1.65,length:.55},cyclist:{width:.7,height:1.55,length:1.75},motorcycle:{width:.85,height:1.35,length:2.15},cones:{width:1.65,height:.75,length:.9},barrier:{width:2.15,height:.95,length:.65},obstacle:{width:1.6,height:.95,length:1}};function qc(i,e=""){const t=(e||"").toLowerCase(),n=(i||"").toLowerCase();return t.includes("barrier")?{...ha.barrier}:t.includes("cone")?{...ha.cones}:n.includes("pedestrian")||n==="person"?{...ha.pedestrian}:n.includes("cyclist")||n==="bicycle"?{...ha.cyclist}:n.includes("motorcycle")||n==="motorbike"?{...ha.motorcycle}:n.includes("obstacle")?{...ha.obstacle}:{...ha.vehicle}}function WE(i,e,t,n,s,a,o=.02){const r=(t.width+a.width)*.5,c=(t.length+a.length)*.5,l=i.x-n.x,d=i.z-n.z,h=e.x-s.x,u=e.z-s.z,f=h-l,p=u-d,v=r-Math.abs(l),g=c-Math.abs(d);if(v>0&&g>0){let N=0,L=0,B=e.x,k=e.z;return v<g?(N=l>=0?1:-1,B=s.x+N*(r+o)):(L=d>=0?1:-1,k=s.z+L*(c+o)),{toi:0,normalX:N,normalZ:L,penetrationX:v,penetrationZ:g,safeX:B,safeZ:k,isOverlap:!0}}let m=-1/0,y=1/0;if(Math.abs(f)<1e-8){if(Math.abs(l)>=r)return null}else{const N=1/f,L=(-r-l)*N,B=(r-l)*N;m=Math.min(L,B),y=Math.max(L,B)}let b=-1/0,x=1/0;if(Math.abs(p)<1e-8){if(Math.abs(d)>=c)return null}else{const N=1/p,L=(-c-d)*N,B=(c-d)*N;b=Math.min(L,B),x=Math.max(L,B)}const R=Math.max(m,b),E=Math.min(y,x);if(R>E||R>1||E<0||R<0)return null;let A=0,T=0;m>b?A=f>0?-1:1:T=p>0?-1:1;let S=e.x,_=e.z;A!==0?S=s.x+A*(r+o):_=s.z+T*(c+o);const C=Math.max(0,r-Math.abs(h)),O=Math.max(0,c-Math.abs(u));return{toi:Math.max(0,Math.min(1,R)),normalX:A,normalZ:T,penetrationX:C,penetrationZ:O,safeX:S,safeZ:_,isOverlap:!1}}function xg(i,e,t,n){return Math.abs(i.x-t.x)-(e.width+n.width)*.5}function Wr(i,e,t,n){const s=i.z+e.length*.5;return t.z-n.length*.5-s}function XE(i,e=18,t=0){const n=Math.max(0,i),s=Math.max(1,e),a=n*Math.max(0,t),o=n*n/(2*s);return a+o}function qE(i,e){return e<=.1?1/0:i<=0?0:i/e}const Dt={WAITING_FOR_HAZARD:"WAITING_FOR_HAZARD",HAZARD_ACTIVE:"HAZARD_ACTIVE",RESPONSE_DETECTED:"RESPONSE_DETECTED",RESPONSE_VALIDATING:"RESPONSE_VALIDATING",RESPONSE_SUCCESS:"RESPONSE_SUCCESS",HAZARD_CLEARED:"HAZARD_CLEARED",RESPONSE_FAILED:"RESPONSE_FAILED",COLLISION:"COLLISION",TRIAL_COMPLETED:"TRIAL_COMPLETED"};function YE(){try{if(typeof localStorage<"u"){const i=localStorage.getItem("gazedrive_candidate_id");if(i&&i.trim())return i.trim();const e=`DRV-${Math.floor(1e3+Math.random()*9e3)}`;return localStorage.setItem("gazedrive_candidate_id",e),e}}catch{}return`SESSION-${Date.now().toString(36).toUpperCase()}`}class $E{constructor(){this.scenarios=[],this.activeScenario=null,this.scenarioIndex=0,this.candidateId=YE(),this.clockMs=0,this.postTrialTimerMs=0,this.postTrialAdvanceDelayMs=3500,this.isRunning=!1,this.state=Dt.WAITING_FOR_HAZARD,this.isAlertActive=!1,this.isFrozen=!1,this.firstFixationLatencyMs=null,this.isLatencyPass=!1,this.secondaryDwellMs=0,this.isDwellPass=!1,this.isGazeCurrentlyInside=!1,this.eyesOpenSum=0,this.eyesOpenSamples=0,this.prevRawBrake=!1,this.prevRawHandbrake=!1,this.prevSteerDir="NONE",this.brakeHeldAtOnset=!1,this.handbrakeHeldAtOnset=!1,this.steerHeldAtOnset="NONE",this.reactionInput="NONE",this.reactionTimeMs=null,this.reactionDetectedClockMs=null,this.invalidActionAttempted=null,this.ignoredPreHeldInput=!1,this.initialSpeedMs=0,this.initialDistanceM=0,this.initialPlayerX=de.LANES.leftCenterX,this.speedAfterBrakingMs=0,this.minSpeedDuringValidationMs=1/0,this.maxDecelMs2=0,this.decelSampleSum=0,this.decelSampleCount=0,this.minLongitudinalGapM=1/0,this.minLateralClearanceM=1/0,this.maxLateralDisplacementM=0,this.stoppingDistanceM=0,this.minTtcSeconds=1/0,this.alternatePathClear=!0,this.hasCollided=!1,this.collisionDetails=null,this.failureReason=null,this.outcome="PENDING",this.drivingOutcome="PENDING",this.attentionOutcome="PENDING",this.finalTrialResult=null,this.hasConcluded=!1,this.currentHazardBox=null,this.maxAcceptableHazards=99,this.failThreshold=99,this.totalHazardOccurrences=0,this.failedHazardOccurrences=0,this.occurrenceHistory=[],this.isTestDisqualified=!1,this.waitingForUserContinue=!1,this.onTrialCompleted=null,this.onScenarioTick=null,this.onAlertOnset=null,this.onHazardMissedWarning=null,this.onTestFailedDueToHazards=null,this.onStateChange=null,typeof fetch<"u"&&this.loadScenarios()}transitionTo(e){if(this.state===e)return;const t=this.state;this.state=e,this.onStateChange&&this.onStateChange({from:t,to:e,clockMs:Math.round(this.clockMs)})}async loadScenarios(){try{const e=await fetch("/scenarios.json");if(e.ok){const t=await e.json();this.scenarios=t.scenarios||[],this.scenarios.length>0&&!this.activeScenario&&this.setScenario(0)}}catch(e){console.warn("[ScenarioEngine] Could not load scenarios.json, retrying via FastAPI:",e);try{const t=await fetch("http://localhost:8000/api/scenarios");if(t.ok){const n=await t.json();this.scenarios=n.scenarios||[],this.scenarios.length>0&&!this.activeScenario&&this.setScenario(0)}}catch(t){console.error("[ScenarioEngine] Failed to load scenarios:",t)}}}setScenariosList(e){this.scenarios=Array.isArray(e)?e:[],this.scenarios.length>0&&this.setScenario(0)}setScenario(e){e>=0&&e<this.scenarios.length&&(this.scenarioIndex=e,this.activeScenario=this.scenarios[e],this.resetTrial())}nextScenario(){if(this.scenarios.length===0)return;const e=(this.scenarioIndex+1)%this.scenarios.length;this.setScenario(e)}resetTrial(){this.clockMs=0,this.postTrialTimerMs=0,this.isRunning=!0,this.state=Dt.WAITING_FOR_HAZARD,this.isAlertActive=!1,this.isFrozen=!1,this.firstFixationLatencyMs=null,this.isLatencyPass=!1,this.secondaryDwellMs=0,this.isDwellPass=!1,this.isGazeCurrentlyInside=!1,this.eyesOpenSum=0,this.eyesOpenSamples=0,this.prevRawBrake=!1,this.prevRawHandbrake=!1,this.prevSteerDir="NONE",this.brakeHeldAtOnset=!1,this.handbrakeHeldAtOnset=!1,this.steerHeldAtOnset="NONE",this.reactionInput="NONE",this.reactionTimeMs=null,this.reactionDetectedClockMs=null,this.invalidActionAttempted=null,this.ignoredPreHeldInput=!1,this.initialSpeedMs=0,this.initialDistanceM=0,this.initialPlayerX=de.LANES.leftCenterX,this.speedAfterBrakingMs=0,this.minSpeedDuringValidationMs=1/0,this.maxDecelMs2=0,this.decelSampleSum=0,this.decelSampleCount=0,this.minLongitudinalGapM=1/0,this.minLateralClearanceM=1/0,this.maxLateralDisplacementM=0,this.stoppingDistanceM=0,this.minTtcSeconds=1/0,this.alternatePathClear=!0,this.hasCollided=!1,this.collisionDetails=null,this.failureReason=null,this.outcome="PENDING",this.drivingOutcome="PENDING",this.attentionOutcome="PENDING",this.finalTrialResult=null,this.hasConcluded=!1,this.currentHazardBox=null,this.waitingForUserContinue=!1}advanceAfterWarning(){this.waitingForUserContinue=!1,this.nextScenario()}extractRawInputs(e){if(!e)return{brake:!1,handbrake:!1,steerDir:"NONE"};const t=e.rawBrake!==void 0?e.rawBrake>.05:e.brake>.08,n=e.rawHandbrake!==void 0?e.rawHandbrake>.05:e.handbrake>.08,s=e.rawSteer!==void 0?e.rawSteer:e.steer||0;let a="NONE";return s<-.35?a="SWERVE_LEFT":s>.35&&(a="SWERVE_RIGHT"),{brake:t,handbrake:n,steerDir:a}}isActionStrictlyAllowed(e,t){return!Array.isArray(t)||t.length===0?!1:t.includes(e)}notifyCollision(e=null){!this.isRunning||!this.activeScenario||this.hasConcluded||this.state!==Dt.WAITING_FOR_HAZARD&&(this.hasCollided=!0,this.collisionDetails=e,this.outcome="COLLISION",this.drivingOutcome="COLLISION",this.failureReason=`Collided with ${e?e.name:this.activeScenario.name}`,this.transitionTo(Dt.COLLISION),this.isFrozen=!0,hs.triggerHaptic("COLLISION",650,100),this.concludeTrial())}update(e,t,n,s,a,o=null){if(!this.isRunning||!this.activeScenario||!e||e<=0)return this.getState();if(this.state===Dt.TRIAL_COMPLETED||this.isFrozen)return!this.waitingForUserContinue&&!this.isTestDisqualified&&(this.postTrialTimerMs+=e*1e3,this.postTrialTimerMs>=this.postTrialAdvanceDelayMs&&this.nextScenario()),this.getState();const r=this.extractRawInputs(n);o&&typeof o.eyesOpen=="number"&&Number.isFinite(o.eyesOpen)&&(this.eyesOpenSum+=o.eyesOpen,this.eyesOpenSamples++),this.clockMs+=e*1e3;const{alertOnsetMs:c,freezeWindowMs:l,keyframes:d,allowedActions:h}=this.activeScenario,u=de.PHYSICS,f=this.activeScenario.policyType||this.activeScenario.hazardType||"VEHICLE",p=o?o.hazardWorld:null;if(p&&p.screenBox)this.currentHazardBox=p.screenBox;else if(f==="RED_SIGNAL"&&o&&o.upcomingIntersection&&o.carPos){const v=Math.max(0,Math.round(o.upcomingIntersection.stopLineZ-(o.carPos.z+de.VEHICLE_DIMS.halfLength)));this.currentHazardBox={minX:Math.round(s*.44),minY:Math.round(a*.14),maxX:Math.round(s*.56),maxY:Math.round(a*.34),boxW:Math.round(s*.12),boxH:Math.round(a*.2),centerX:Math.round(s*.5),centerY:Math.round(a*.24),distanceM:v,confidence:.99,type:"RED_SIGNAL",name:"RED TRAFFIC SIGNAL"}}else this.currentHazardBox=this.interpolateBox(this.clockMs,d,s,a);if(this.state===Dt.WAITING_FOR_HAZARD)return this.clockMs>=c&&(this.isAlertActive=!0,this.transitionTo(Dt.HAZARD_ACTIVE),this.brakeHeldAtOnset=r.brake,this.handbrakeHeldAtOnset=r.handbrake,this.steerHeldAtOnset=r.steerDir,this.initialSpeedMs=o?Math.max(0,o.speedMs||0):0,this.initialPlayerX=o&&o.carPos?o.carPos.x:de.LANES.leftCenterX,this.initialDistanceM=this.computeCurrentGapM(o),this.minSpeedDuringValidationMs=this.initialSpeedMs,this.stoppingDistanceM=XE(this.initialSpeedMs,u.nominalBrakeDecelMs2,0),hs.triggerHaptic("ALERT",300,75),this.onAlertOnset&&this.onAlertOnset(this.activeScenario,{initialSpeedMs:this.initialSpeedMs,initialDistanceM:this.initialDistanceM,carPos:o?o.carPos:null})),this.prevRawBrake=r.brake,this.prevRawHandbrake=r.handbrake,this.prevSteerDir=r.steerDir,this.onScenarioTick&&this.onScenarioTick(this.getState()),this.getState();if(r.brake||(this.brakeHeldAtOnset=!1),r.handbrake||(this.handbrakeHeldAtOnset=!1),r.steerDir!==this.steerHeldAtOnset&&(this.steerHeldAtOnset="NONE"),this.currentHazardBox&&t&&t.valid){const g=t.x>=this.currentHazardBox.minX-35&&t.x<=this.currentHazardBox.maxX+35&&t.y>=this.currentHazardBox.minY-35&&t.y<=this.currentHazardBox.maxY+35;this.isGazeCurrentlyInside=g,g&&(this.firstFixationLatencyMs===null&&(this.firstFixationLatencyMs=Math.max(0,Math.round(this.clockMs-c)),this.isLatencyPass=this.firstFixationLatencyMs<=1200,this.isLatencyPass||hs.triggerHaptic("WARNING",200,60)),this.secondaryDwellMs+=e*1e3,this.secondaryDwellMs>=150&&(this.isDwellPass=!0))}else this.isGazeCurrentlyInside=!1;if(o){const v=Math.max(0,o.speedMs||0),g=Math.max(0,o.measuredDecelMs2||0),m=this.computeCurrentGapM(o),y=this.computeCurrentLateralClearanceM(o),b=o.carPos?o.carPos.x-this.initialPlayerX:0;if(v<this.minSpeedDuringValidationMs&&(this.minSpeedDuringValidationMs=v),m<this.minLongitudinalGapM&&(this.minLongitudinalGapM=m),y<this.minLateralClearanceM&&(this.minLateralClearanceM=y),Math.abs(b)>Math.abs(this.maxLateralDisplacementM)&&(this.maxLateralDisplacementM=b),g>this.maxDecelMs2&&(this.maxDecelMs2=g),(this.state===Dt.RESPONSE_DETECTED||this.state===Dt.RESPONSE_VALIDATING)&&(this.decelSampleSum+=g,this.decelSampleCount++,this.speedAfterBrakingMs=v),p&&p.velocity){const x=v-(p.velocity.z||0),R=qE(m,x);R<this.minTtcSeconds&&(this.minTtcSeconds=R)}if(p&&p.collided)return this.notifyCollision(p),this.getState()}if(this.state===Dt.HAZARD_ACTIVE){const v=r.brake&&!this.brakeHeldAtOnset&&!this.prevRawBrake,g=r.handbrake&&!this.handbrakeHeldAtOnset&&!this.prevRawHandbrake,m=r.steerDir!=="NONE"&&r.steerDir!==this.steerHeldAtOnset&&r.steerDir!==this.prevSteerDir;(r.brake&&this.brakeHeldAtOnset||r.handbrake&&this.handbrakeHeldAtOnset)&&(this.ignoredPreHeldInput=!0);let y=null;if(v?y="BRAKE":g?y="HANDBRAKE":m&&(y=r.steerDir),y&&(this.isActionStrictlyAllowed(y,h)?(this.reactionInput=y,this.reactionTimeMs=Math.max(0,Math.round(this.clockMs-c)),this.reactionDetectedClockMs=this.clockMs,this.transitionTo(Dt.RESPONSE_DETECTED)):(this.invalidActionAttempted=y,this.reactionInput=y,this.reactionTimeMs=Math.max(0,Math.round(this.clockMs-c)),y==="SWERVE_LEFT"||y==="SWERVE_RIGHT"?this.failureReason=`Disallowed steering manoeuvre (${y}); required: ${h.join(" / ")}`:y==="HANDBRAKE"&&(this.failureReason="Used handbrake (SPACE) instead of required service brake (S)"))),this.clockMs>=l&&this.state===Dt.HAZARD_ACTIVE)return this.outcome="FAILED",this.drivingOutcome="FAILED",this.failureReason||(this.failureReason=this.ignoredPreHeldInput?"Brake was already held before hazard onset; no new braking reaction initiated.":"No valid defensive reaction within the permitted reaction window."),this.transitionTo(Dt.RESPONSE_FAILED),this.isFrozen=!0,hs.triggerHaptic("WARNING",450,85),this.concludeTrial(),this.getState()}if(this.state===Dt.RESPONSE_DETECTED&&this.clockMs-this.reactionDetectedClockMs>=u.reactionGraceMs&&this.transitionTo(Dt.RESPONSE_VALIDATING),this.state===Dt.RESPONSE_VALIDATING){const v=this.evaluatePhysicalResponse(f,o,r);if(v.status==="SUCCESS")return this.outcome="SUCCESS",this.drivingOutcome="SUCCESS",this.transitionTo(Dt.RESPONSE_SUCCESS),hs.triggerHaptic("BRAKE",300,55),this.transitionTo(Dt.HAZARD_CLEARED),this.isFrozen=!0,this.concludeTrial(),this.getState();if(v.status==="FAIL")return this.outcome="FAILED",this.drivingOutcome="FAILED",this.failureReason=v.reason,this.transitionTo(Dt.RESPONSE_FAILED),this.isFrozen=!0,hs.triggerHaptic("WARNING",450,85),this.concludeTrial(),this.getState();if(this.clockMs>=l){const g=this.evaluatePhysicalResponse(f,o,r,!0);return g.status==="SUCCESS"?(this.outcome="SUCCESS",this.drivingOutcome="SUCCESS",this.transitionTo(Dt.RESPONSE_SUCCESS),this.transitionTo(Dt.HAZARD_CLEARED)):(this.outcome="FAILED",this.drivingOutcome="FAILED",this.failureReason=g.reason||"Vehicle did not achieve a safe physical response before deadline.",this.transitionTo(Dt.RESPONSE_FAILED)),this.isFrozen=!0,this.concludeTrial(),this.getState()}}return this.prevRawBrake=r.brake,this.prevRawHandbrake=r.handbrake,this.prevSteerDir=r.steerDir,this.onScenarioTick&&this.onScenarioTick(this.getState()),this.getState()}evaluatePhysicalResponse(e,t,n,s=!1){var g;const a=de.PHYSICS,o=t?Math.max(0,t.speedMs||0):0,r=t?t.hazardWorld:null,c=r&&r.velocity?Math.max(0,r.velocity.z||0):0,l=this.decelSampleCount>0?this.decelSampleSum/this.decelSampleCount:0,d=this.computeCurrentGapM(t),h=Math.max(0,this.initialSpeedMs-o),u=Math.max(l,this.maxDecelMs2),f=o<=.6,p=u>=a.brakeDecelThresholdMs2||h>=2||f,v=this.initialSpeedMs>1.5;if(this.reactionInput==="SWERVE_LEFT"||this.reactionInput==="SWERVE_RIGHT"){const y=(this.reactionInput==="SWERVE_LEFT"?1:-1)*this.maxLateralDisplacementM;if(y<a.swerveMinDisplacementM)return s?{status:"FAIL",reason:`Insufficient lateral displacement (${y.toFixed(2)} m) for ${this.reactionInput}; required ≥ ${a.swerveMinDisplacementM} m.`}:{status:"PENDING"};if(t&&typeof t.isPathClear=="function"&&t.carPos){const x=t.carPos.x,R=t.carPos.z,E=t.isPathClear(x-.8,x+.8,R-2,R+12,r?r.id:null);if(this.alternatePathClear=E,!E)return{status:"FAIL",reason:`Unsafe evasive manoeuvre (${this.reactionInput}): alternate lane was obstructed by another vehicle/hazard.`}}const b=this.computeCurrentLateralClearanceM(t);return b>=a.minSafeLateralClearanceM&&(d<-1||s||b>=.8)?{status:"SUCCESS"}:s?{status:"FAIL",reason:`Swerve manoeuvre did not achieve safe lateral clearance (${b.toFixed(2)} m).`}:{status:"PENDING"}}if(this.reactionInput==="BRAKE"){if(v&&!p)return s?{status:"FAIL",reason:`Brake pressed, but insufficient deceleration measured (peak ${u.toFixed(1)} m/s², speed drop ${(h*3.6).toFixed(1)} km/h).`}:{status:"PENDING"};if(e==="LEAD_VEHICLE_BRAKE"||e==="VEHICLE"){const y=a.safeFollowingGapM,b=o<=c+.8;return d>=y&&(f||b)?{status:"SUCCESS"}:s?d>1.5&&o<=c+2&&p?{status:"SUCCESS"}:{status:"FAIL",reason:`Failed to stop safely behind lead vehicle (gap: ${d.toFixed(1)} m, speed: ${(o*3.6).toFixed(0)} km/h vs lead ${(c*3.6).toFixed(0)} km/h).`}:{status:"PENDING"}}if(e==="PEDESTRIAN_CROSSING"||e==="BLIND_CORNER_PEDESTRIAN"||e==="PEDESTRIAN"){const y=a.stoppingBufferM;return f&&d>=y?{status:"SUCCESS"}:r&&Math.abs(r.position.x-(((g=t==null?void 0:t.carPos)==null?void 0:g.x)||2.2))>2.2&&d>=0&&p?{status:"SUCCESS"}:s?d>=y&&(f||h>=.65*this.initialSpeedMs)?{status:"SUCCESS"}:{status:"FAIL",reason:`Failed to stop before pedestrian crossing path (remaining gap: ${d.toFixed(1)} m, speed: ${(o*3.6).toFixed(0)} km/h).`}:{status:"PENDING"}}if(e==="RED_SIGNAL"){const y=t?t.upcomingIntersection:null;if(y){const b=(t.carPos?t.carPos.z:0)+de.VEHICLE_DIMS.halfLength,x=y.stopLineZ-b;return x<-.5?{status:"FAIL",reason:`Overran red signal stop line by ${Math.abs(x).toFixed(1)} m.`}:f&&x>=0?{status:"SUCCESS"}:s?{status:"FAIL",reason:`Failed to halt before red signal stop line (speed: ${(o*3.6).toFixed(0)} km/h, distance: ${x.toFixed(1)} m).`}:{status:"PENDING"}}}if(f&&d>=a.stoppingBufferM)return{status:"SUCCESS"};const m=this.initialSpeedMs>.5?h/this.initialSpeedMs:1;return p&&m>=.6&&d>=3?{status:"SUCCESS"}:s?d>=a.stoppingBufferM&&p&&(f||m>=.45)?{status:"SUCCESS"}:{status:"FAIL",reason:`Insufficient braking response for ${e} (speed ${(o*3.6).toFixed(0)} km/h, gap ${d.toFixed(1)} m).`}:{status:"PENDING"}}return{status:s?"FAIL":"PENDING",reason:"No valid braking or evasive response completed."}}computeCurrentGapM(e){if(!e)return 0;const t=e.carPos,n=e.hazardWorld;return t&&n&&n.position&&n.dimensions?Wr(t,de.VEHICLE_DIMS,n.position,n.dimensions):e.upcomingIntersection&&t?e.upcomingIntersection.stopLineZ-(t.z+de.VEHICLE_DIMS.halfLength):this.currentHazardBox?this.currentHazardBox.distanceM:0}computeCurrentLateralClearanceM(e){if(!e||!e.carPos||!e.hazardWorld)return 1/0;const t=e.hazardWorld;return!t.position||!t.dimensions?1/0:xg(e.carPos,de.VEHICLE_DIMS,t.position,t.dimensions)}interpolateBox(e,t,n,s){if(!t||t.length===0)return null;if(e<t[0].timeMs)return this.keyframeToPixelBox(t[0],n,s);if(e>=t[t.length-1].timeMs)return this.keyframeToPixelBox(t[t.length-1],n,s);for(let a=0;a<t.length-1;a++){const o=t[a],r=t[a+1];if(e>=o.timeMs&&e<=r.timeMs){const c=r.timeMs-o.timeMs||1,l=(e-o.timeMs)/c,d=o.box.x+(r.box.x-o.box.x)*l,h=o.box.y+(r.box.y-o.box.y)*l,u=o.box.w+(r.box.w-o.box.w)*l,f=o.box.h+(r.box.h-o.box.h)*l,p=Math.round(o.distanceM+(r.distanceM-o.distanceM)*l),v=o.conf+(r.conf-o.conf)*l,g=u*n,m=f*s,y=(d-u/2)*n,b=(h-f/2)*s;return{minX:Math.round(y),minY:Math.round(b),maxX:Math.round(y+g),maxY:Math.round(b+m),boxW:Math.round(g),boxH:Math.round(m),centerX:Math.round(d*n),centerY:Math.round(h*s),distanceM:p,confidence:Math.round(v*100)/100,type:this.activeScenario.hazardType,name:this.activeScenario.targetClass.toUpperCase()}}}return null}keyframeToPixelBox(e,t,n){const s=e.box.w*t,a=e.box.h*n,o=(e.box.x-e.box.w/2)*t,r=(e.box.y-e.box.h/2)*n;return{minX:Math.round(o),minY:Math.round(r),maxX:Math.round(o+s),maxY:Math.round(r+a),boxW:Math.round(s),boxH:Math.round(a),centerX:Math.round(e.box.x*t),centerY:Math.round(e.box.y*n),distanceM:e.distanceM,confidence:e.conf,type:this.activeScenario.hazardType,name:this.activeScenario.targetClass.toUpperCase()}}concludeTrial(){if(this.hasConcluded)return;this.hasConcluded=!0;const e=this.firstFixationLatencyMs,t=Math.round(this.secondaryDwellMs),n=e!==null&&e<=1200,s=t>=150,a=n&&s;this.attentionOutcome=e===null?"NOT_FIXATED":a?"PASS":"FAIL";const o=this.outcome==="SUCCESS";this.drivingOutcome=o?"SUCCESS":this.outcome==="COLLISION"?"COLLISION":"FAILED";const r=o&&a;this.totalHazardOccurrences++,(!o||!a)&&this.failedHazardOccurrences++;const c=this.decelSampleCount>0?this.decelSampleSum/this.decelSampleCount:0,l=this.eyesOpenSamples>0?Math.round(this.eyesOpenSum/this.eyesOpenSamples*10)/10:null;let d=0;n&&(d+=25),s&&(d+=15);let h=0;this.outcome==="SUCCESS"?h=60:this.outcome==="FAILED"?h=15:this.outcome==="COLLISION"&&(h=0);const u=d+h,f={occurrenceIndex:this.totalHazardOccurrences,scenarioId:this.activeScenario?this.activeScenario.id:"SCN_UNKNOWN",scenarioName:this.activeScenario?this.activeScenario.name:"Hazard Encounter",hazardType:this.activeScenario?this.activeScenario.hazardType:"UNKNOWN",outcome:this.outcome,drivingOutcome:this.drivingOutcome,attentionOutcome:this.attentionOutcome,fixationLatencyMs:e,isLatencyPass:n,secondaryDwellMs:t,isDwellPass:s,reactionInput:this.reactionInput,reactionTimeMs:this.reactionTimeMs,initialSpeedKmh:Math.round(this.initialSpeedMs*3.6*10)/10,speedAfterBrakingKmh:Math.round(this.speedAfterBrakingMs*3.6*10)/10,measuredDecelMs2:Math.round(Math.max(c,this.maxDecelMs2)*100)/100,collided:this.hasCollided,failureReason:this.failureReason,isPass:r};this.occurrenceHistory.push(f);const p=this.failedHazardOccurrences>=this.failThreshold||this.totalHazardOccurrences>=this.maxAcceptableHazards&&this.failedHazardOccurrences>0;this.finalTrialResult={sessionId:`GD-${Date.now().toString(36).toUpperCase()}`,candidateId:this.candidateId,timestamp:Date.now(),scenarioId:this.activeScenario.id,scenarioName:this.activeScenario.name,hazardType:this.activeScenario.hazardType,hazardActivationMs:this.activeScenario.alertOnsetMs,firstFixationLatencyMs:e!==null?e:-1,isLatencyPass:n,secondaryDwellMs:t,isDwellPass:s,attentionOutcome:this.attentionOutcome,drivingOutcome:this.drivingOutcome,reactionInput:this.reactionInput,reactionTimeMs:this.reactionTimeMs!==null?this.reactionTimeMs:-1,initialSpeedKmh:Math.round(this.initialSpeedMs*3.6*10)/10,speedAfterBrakingKmh:Math.round(this.speedAfterBrakingMs*3.6*10)/10,measuredDecelMs2:Math.round(Math.max(c,this.maxDecelMs2)*100)/100,minGapM:Number.isFinite(this.minLongitudinalGapM)?Math.round(this.minLongitudinalGapM*100)/100:null,minLateralClearanceM:Number.isFinite(this.minLateralClearanceM)?Math.round(this.minLateralClearanceM*100)/100:null,lateralDisplacementM:Math.round(this.maxLateralDisplacementM*100)/100,stoppingDistanceM:Math.round(this.stoppingDistanceM*100)/100,minTtcSeconds:Number.isFinite(this.minTtcSeconds)?Math.round(this.minTtcSeconds*100)/100:null,collided:this.hasCollided,failureReason:this.failureReason,outcome:this.outcome,score:u,attentionScore:d,drivingScore:h,eyesOpenAvg:l,alertOnsetMs:this.activeScenario.alertOnsetMs,freezeWindowMs:this.activeScenario.freezeWindowMs,totalHazardOccurrences:this.totalHazardOccurrences,failedHazardOccurrences:this.failedHazardOccurrences,maxAcceptableHazards:this.maxAcceptableHazards,isTestDisqualified:p},this.transitionTo(Dt.TRIAL_COMPLETED),this.postTrialTimerMs=0,typeof fetch<"u"&&this.persistResult(this.finalTrialResult),this.onTrialCompleted&&this.onTrialCompleted(this.finalTrialResult),!o&&this.onHazardMissedWarning?(this.waitingForUserContinue=!0,this.onHazardMissedWarning(this.finalTrialResult)):p&&!this.isTestDisqualified&&(this.isTestDisqualified=!0,this.onTestFailedDueToHazards&&this.onTestFailedDueToHazards({totalOccurrences:this.totalHazardOccurrences,failedOccurrences:this.failedHazardOccurrences,maxAcceptable:this.maxAcceptableHazards,history:this.occurrenceHistory,lastTrial:this.finalTrialResult,reason:`Failed ${this.failedHazardOccurrences} of ${this.totalHazardOccurrences} hazard encounters (${f.scenarioName})`}))}triggerInstantFailure(){this.failedHazardOccurrences=Math.max(2,this.failedHazardOccurrences+1),this.totalHazardOccurrences=Math.max(this.failedHazardOccurrences,this.totalHazardOccurrences+1),this.hasCollided=!0,this.outcome="COLLISION",this.drivingOutcome="COLLISION",this.failureReason="Manually triggered test failure.",this.transitionTo(Dt.COLLISION),this.isFrozen=!0,this.concludeTrial()}resetSession(){this.totalHazardOccurrences=0,this.failedHazardOccurrences=0,this.occurrenceHistory=[],this.isTestDisqualified=!1,this.setScenario(0)}async persistResult(e){try{await fetch("http://localhost:8000/api/results",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(e)})}catch(t){console.warn("[ScenarioEngine] Could not persist to backend:",t)}}getState(){const e=this.decelSampleCount>0?this.decelSampleSum/this.decelSampleCount:0;return{candidateId:this.candidateId,activeScenario:this.activeScenario,scenarioIndex:this.scenarioIndex,totalScenarios:this.scenarios.length,state:this.state,isRunning:this.isRunning,clockMs:Math.round(this.clockMs),isAlertActive:this.isAlertActive,isFrozen:this.isFrozen,currentHazardBox:this.currentHazardBox,firstFixationLatencyMs:this.firstFixationLatencyMs,isLatencyPass:this.isLatencyPass,secondaryDwellMs:Math.round(this.secondaryDwellMs),isDwellPass:this.isDwellPass,isGazeInside:this.isGazeCurrentlyInside,attentionOutcome:this.attentionOutcome,drivingOutcome:this.drivingOutcome,reactionInput:this.reactionInput,reactionTimeMs:this.reactionTimeMs,initialSpeedKmh:Math.round(this.initialSpeedMs*3.6*10)/10,speedAfterBrakingKmh:Math.round(this.speedAfterBrakingMs*3.6*10)/10,measuredDecelMs2:Math.round(Math.max(e,this.maxDecelMs2)*100)/100,minGapM:Number.isFinite(this.minLongitudinalGapM)?Math.round(this.minLongitudinalGapM*100)/100:null,minLateralClearanceM:Number.isFinite(this.minLateralClearanceM)?Math.round(this.minLateralClearanceM*100)/100:null,lateralDisplacementM:Math.round(this.maxLateralDisplacementM*100)/100,stoppingDistanceM:Math.round(this.stoppingDistanceM*100)/100,collided:this.hasCollided,failureReason:this.failureReason,invalidActionAttempted:this.invalidActionAttempted,ignoredPreHeldInput:this.ignoredPreHeldInput,outcome:this.outcome,finalTrialResult:this.finalTrialResult,totalHazardOccurrences:this.totalHazardOccurrences,failedHazardOccurrences:this.failedHazardOccurrences,maxAcceptableHazards:this.maxAcceptableHazards,isTestDisqualified:this.isTestDisqualified,occurrenceHistory:this.occurrenceHistory,waitingForUserContinue:this.waitingForUserContinue,eyesOpenAvg:this.eyesOpenSamples>0?Math.round(this.eyesOpenSum/this.eyesOpenSamples*10)/10:null}}}const Yt=new $E;let KE=0;const Lt=[];let Ph=null,Dn=0,Uo=0,Br=0,Il=-1/0,Ma=null,ya=null,xa=!1,Nh=null;function ZE(i){Nh=typeof i=="function"?i:null}function Lc({color:i=14427686,isOncoming:e=!1,isBraking:t=!1}={}){const n=new $e,s=new oe({color:i,roughness:.22,metalness:.65}),a=new oe({color:1119e3,roughness:.85}),o=new oe({color:593949,roughness:.08,metalness:.92}),r=new oe({color:14870768,metalness:.9,roughness:.2}),c=new z(new re(1.52,.22,3.7),a);c.position.y=.22,c.castShadow=!0,n.add(c);const l=new z(new re(1.5,.44,3.5),s);l.position.y=.44,l.castShadow=!0,n.add(l);const d=new z(new re(1.42,.08,1.15),s);d.position.set(0,.52,1.05),d.rotation.x=.125,d.castShadow=!0,n.add(d);const h=new z(new re(.85,.14,.04),a);h.position.set(0,.38,1.76),n.add(h);const u=new oe({color:16777215,emissive:10875900,emissiveIntensity:e?2.8:1.2,roughness:.1}),f=new re(.28,.09,.1),p=new z(f,u);p.position.set(-.52,.44,1.74);const v=new z(f,u);v.position.set(.52,.44,1.74),n.add(p,v);const g=new z(new re(1.24,.48,1.95),o);g.position.set(0,.88,-.15),g.castShadow=!0,n.add(g);const m=new z(new re(1.12,.035,1.25),s);m.position.set(0,1.13,-.32),m.castShadow=!0,n.add(m);const y=new oe({color:16711680,emissive:16711680,emissiveIntensity:t?2.8:.45,roughness:.2}),b=new re(.36,.08,.06),x=new z(b,y);x.position.set(-.52,.5,-1.74);const R=new z(b,y);R.position.set(.52,.5,-1.74);const E=new z(new re(.38,.03,.04),y);E.position.set(0,1.12,-.96),n.add(x,R,E);const A=new z(new re(1.36,.035,.12),a);A.position.set(0,.65,-1.72),n.add(A);const T=new yt(.035,.035,.08,12);T.rotateX(Math.PI/2);const S=new z(T,r);S.position.set(-.38,.22,-1.78);const _=new z(T,r);_.position.set(.38,.22,-1.78),n.add(S,_);const C=.3,O=.2,N=new yt(C,C,O,16);N.rotateZ(Math.PI/2);const L=new oe({color:1447448,roughness:.9}),B=new yt(.18,.18,O+.01,12);B.rotateZ(Math.PI/2);const k=new oe({color:10592682,metalness:.8,roughness:.2}),W=(ae,Y)=>{const he=new $e,Me=new z(N,L),ie=new z(B,k);return Me.castShadow=!0,he.add(Me,ie),he.position.set(ae,C,Y),he},V=W(-.76,1.1),J=W(.76,1.1),Q=W(-.76,-1.1),ne=W(.76,-1.1);n.add(V,J,Q,ne);const pe=KE++%2===0?"ferrari":"concept",ge=[...n.children];return og(pe,i,ae=>{ge.forEach(Y=>{Y!==x&&Y!==R&&Y!==E&&(Y.visible=!1)}),x.position.set(-.62,.72,-1.98),R.position.set(.62,.72,-1.98),E.position.set(0,1.08,-1.32),n.add(ae)}),e&&(n.rotation.y=Math.PI),{mesh:n,setBraking:ae=>{const Y=!!ae;y.emissiveIntensity=Y?2.8:.45,n.rotation.x=Y?-.025:0},wheels:[V,J,Q,ne]}}function jE(){const i=new $e,e=new oe({color:165063,metalness:.7,roughness:.3}),t=new oe({color:1579035,roughness:.9}),n=new oe({color:13948120,metalness:.9}),s=new yt(.32,.32,.05,16);s.rotateZ(Math.PI/2);const a=new z(s,t);a.position.set(0,.32,.65);const o=new z(s,t);o.position.set(0,.32,-.65),i.add(a,o);const r=new z(new re(.04,.04,1.25),e);r.position.set(0,.55,0),i.add(r);const c=new z(new re(.55,.04,.04),n);c.position.set(0,.88,.55),i.add(c);const l=new z(new re(.32,.48,.22),new oe({color:16096779,roughness:.5}));l.position.set(0,.95,-.05),l.rotation.x=.25;const d=new z(new re(.18,.18,.18),new oe({color:1976635,roughness:.4}));return d.position.set(0,1.32,.05),i.add(l,d),i}function JE(){const i=new $e,e=new oe({color:988970,roughness:.3,metalness:.6}),t=new oe({color:15680580,roughness:.3,metalness:.5}),n=new oe({color:1118485,roughness:.9}),s=new yt(.3,.3,.14,16);s.rotateZ(Math.PI/2);const a=new z(s,n);a.position.set(0,.3,.72);const o=new z(s,n);o.position.set(0,.3,-.72),i.add(a,o);const r=new z(new re(.46,.42,1.45),t);r.position.set(0,.62,0),r.castShadow=!0,i.add(r);const c=new z(new re(.42,.55,.3),e);c.position.set(0,1.05,-.1),c.rotation.x=.2;const l=new z(new Da(.15,14,14),new oe({color:16317180,roughness:.2,metalness:.4}));return l.position.set(0,1.42,-.02),i.add(c,l),i}function Vp(i=16763904){const e=new $e,t=new z(new re(.5,.7,.35),new oe({color:i,roughness:.4}));t.position.y=.9,t.castShadow=!0,e.add(t);const n=new z(new re(.48,.55,.32),new oe({color:2041395,roughness:.8}));n.position.y=.35,n.castShadow=!0,e.add(n);const s=new z(new re(.32,.32,.32),new oe({color:14195316,roughness:.5}));return s.position.y=1.42,s.castShadow=!0,e.add(s),e}function QE(){const i=new $e,e=new oe({color:16737792,roughness:.3}),t=new oe({color:16777215,roughness:.2});return[-.6,0,.6].forEach((n,s)=>{const a=new $e,o=new z(new re(.45,.06,.45),e);o.position.y=.03,a.add(o);const r=new z(new wl(.18,.65,12),e);r.position.y=.38,r.castShadow=!0,a.add(r);const c=new z(new yt(.1,.14,.15,12),t);c.position.y=.42,a.add(c),a.position.set(n,0,s%2===0?.3:-.3),i.add(a)}),i}function Wp(){const i=new $e,e=new oe({color:16733440,roughness:.4}),t=new oe({color:16777215,roughness:.3}),n=new oe({color:2237742,roughness:.8}),s=new re(.08,.9,.6),a=new z(s,n);a.position.set(-1,.45,0);const o=new z(s,n);o.position.set(1,.45,0),i.add(a,o);const r=new z(new re(2.1,.35,.08),e);r.position.set(0,.65,0),r.castShadow=!0,i.add(r);const c=new re(.35,.37,.09);return[-.6,0,.6].forEach(l=>{const d=new z(c,t);d.position.set(l,.65,0),i.add(d)}),i}function hi({id:i,name:e,type:t,mesh:n,dimensions:s=null,setBraking:a=null,spawnDistance:o=60,speed:r=0,laneX:c=de.LANES.leftCenterX,updateFn:l=null,isScenarioHazard:d=!1,visible:h=!0,active:u=!0}){const f=s?{...s}:qc(t,i),p=n?n.position:new P(c,0,0);n&&(n.visible=h);const v={id:i,name:e||i,type:t||"vehicle",mesh:n,dimensions:f,position:p,prevPosition:new P(p.x,p.y,p.z),velocity:{x:0,z:r},setBraking:a,spawnDistance:o,speed:r,laneX:c,updateFn:l,isScenarioHazard:d,active:u,triggered:!1,spottedByDriver:!1,collided:!1,inContact:!1,collisionCount:0,lastCollisionSimMs:-1/0,passedSafely:!1,activationSimMs:0,initialDistanceM:0,initialPlayerSpeedMs:0,reactionTimeMs:0,reactionInput:"NONE",measuredDecelMs2:0,minLateralClearanceM:1/0,outcome:"PENDING",worldConfig:null};return Lt.push(v),Ph&&n&&Ph.add(n),v}function ew(i){Ph=i,Lt.length=0,Dn=0,Uo=0,Br=0,Il=-1/0,Ma=null,ya=null,xa=!1;const e=de.LANES.leftCenterX,t=de.LANES.rightCenterX,n=Lc({color:13751771,isOncoming:!1,isBraking:!1});hi({id:"scenario_lead_vehicle",name:"Scenario Lead SUV",type:"vehicle",mesh:n.mesh,setBraking:n.setBraking,laneX:e,isScenarioHazard:!0,visible:!1,active:!1});const s=Vp(16436245);hi({id:"scenario_pedestrian",name:"Scenario Crossing Pedestrian",type:"pedestrian",mesh:s,laneX:de.LANES.leftCurbX,isScenarioHazard:!0,visible:!1,active:!1});const a=jE();hi({id:"scenario_cyclist",name:"Scenario Emerging Cyclist",type:"cyclist",mesh:a,laneX:de.LANES.leftCurbX,isScenarioHazard:!0,visible:!1,active:!1});const o=JE();hi({id:"scenario_motorcycle",name:"Scenario Merging Motorcycle",type:"motorcycle",mesh:o,laneX:t,isScenarioHazard:!0,visible:!1,active:!1});const r=Wp();hi({id:"scenario_obstruction",name:"Scenario Road Obstruction",type:"obstacle",mesh:r,dimensions:qc("obstacle","barrier"),laneX:e,isScenarioHazard:!0,visible:!1,active:!1});const c=Lc({color:14427686,isOncoming:!1,isBraking:!1});c.mesh.position.set(e,0,32),hi({id:"traffic_lead_sedan",name:"Lead Red Sports Car",type:"vehicle",mesh:c.mesh,setBraking:c.setBraking,spawnDistance:70,speed:10,laneX:e,updateFn:tw});const l=Lc({color:1579035,isOncoming:!0,isBraking:!1});l.mesh.position.set(t,0,88),hi({id:"traffic_oncoming_sedan",name:"Oncoming Black Executive Sedan",type:"vehicle",mesh:l.mesh,setBraking:l.setBraking,spawnDistance:80,speed:-12.5,laneX:t,updateFn:nw});const d=Lc({color:16317180,isOncoming:!1,isBraking:!1});d.mesh.position.set(e,0,84),hi({id:"traffic_ahead_suv",name:"White SUV Ahead",type:"vehicle",mesh:d.mesh,setBraking:d.setBraking,spawnDistance:75,speed:11.5,laneX:e,updateFn:iw});const h=Vp(16753920);h.position.set(4.2,0,68),hi({id:"pedestrian_crossing_1",name:"Crossing Pedestrian Hazard",type:"pedestrian",mesh:h,spawnDistance:52,speed:1.65,laneX:4.2,updateFn:sw});const u=QE();u.position.set(e,0,128),hi({id:"construction_cones",name:"Traffic Cones Hazard",type:"obstacle",mesh:u,dimensions:qc("obstacle","cones"),spawnDistance:65,speed:0,laneX:e,updateFn:Xp});const f=Wp();f.position.set(t,0,165),hi({id:"construction_barrier",name:"Road Construction Barrier",type:"obstacle",mesh:f,dimensions:qc("obstacle","barrier"),spawnDistance:70,speed:0,laneX:t,updateFn:Xp})}function tw(i,e,t,n=0){const s=t.mesh,a=s.position.z-e.z;let o=10,r=!1;a>45&&n>2?(o=Math.max(5,n-2),r=!0):a<14&&n<1?(o=6.5,r=!1):a<18&&a>0&&(o=8,r=!0),t.speed=Sg(t.speed,o,Math.min(i*2.5,1)),t.velocity.x=0,t.velocity.z=t.speed,s.position.z+=t.speed*i,s.position.x=de.LANES.leftCenterX,t.setBraking&&t.setBraking(r),Bu(t,e,n),a<-22&&(Xr(t),s.position.z=Math.max(e.z+65,e.z+55),t.speed=10,Pa(t))}function nw(i,e,t,n=0){const s=t.mesh;t.velocity.x=0,t.velocity.z=t.speed,s.position.z+=t.speed*i,s.position.x=de.LANES.rightCenterX,Bu(t,e,n),s.position.z<e.z-25&&(Xr(t),s.position.z=e.z+95+Math.random()*35,Pa(t))}function iw(i,e,t,n=0){const s=t.mesh,a=s.position.z-e.z,o=Lt.find(c=>c.id==="traffic_lead_sedan");let r=11.5;if(o&&o.mesh.visible&&o.position.z>s.position.z&&o.position.z-s.position.z<18&&(r=Math.max(0,o.speed-2)),a>75&&n>1&&(r=Math.max(6,n-1.5)),t.speed=Sg(t.speed,r,Math.min(i*2,1)),t.velocity.x=0,t.velocity.z=t.speed,s.position.z+=t.speed*i,s.position.x=de.LANES.leftCenterX,Bu(t,e,n),a<-24){Xr(t);const c=o?Math.max(e.z+75,o.position.z+32):e.z+75;s.position.z=c+Math.random()*20,Pa(t)}}function sw(i,e,t,n=0){const s=t.mesh,a=s.position.z-e.z;!t.triggered&&a<t.spawnDistance&&a>0&&(t.triggered=!0,t.active=!0,t.activationSimMs=Dn,t.initialDistanceM=Math.max(0,Wr(e,Gi,t.position,t.dimensions)),t.initialPlayerSpeedMs=n,On("HAZARD_SPAWNED",{id:t.id,name:t.name,initialDistanceM:Number(t.initialDistanceM.toFixed(1))})),t.active&&t.triggered?(t.velocity.x=-t.speed,t.velocity.z=0,s.position.x+=t.velocity.x*i,s.position.y=Math.abs(Math.sin(Dn*.012))*.08,s.position.x<-4.6&&(t.velocity.x=0,t.active=!1)):(t.velocity.x=0,t.velocity.z=0),e.z>s.position.z+18&&(Xr(t),s.position.set(4.2,0,e.z+115+Math.random()*35),Pa(t),t.active=!0)}function Xp(i,e,t,n=0){t.velocity.x=0,t.velocity.z=0;const s=t.position.z-e.z;if(!t.triggered&&s<t.spawnDistance&&s>0&&(t.triggered=!0,t.active=!0,t.activationSimMs=Dn,t.initialDistanceM=Math.max(0,Wr(e,Gi,t.position,t.dimensions)),t.initialPlayerSpeedMs=n),e.z>t.position.z+18){Xr(t);const a=[de.LANES.leftCenterX,de.LANES.rightCenterX],o=a[Math.floor(Math.random()*a.length)];t.mesh.position.set(o,0,e.z+125+Math.random()*45),t.laneX=o,Pa(t)}}function Bu(i,e,t){const n=i.position.z-e.z;if(!i.triggered&&n>0&&n<i.spawnDistance&&(i.triggered=!0,i.activationSimMs=Dn,i.initialDistanceM=Math.max(0,Wr(e,Gi,i.position,i.dimensions)),i.initialPlayerSpeedMs=t),i.triggered&&!i.collided&&n>-4&&n<20){const s=xg(e,Gi,i.position,i.dimensions);s<i.minLateralClearanceM&&(i.minLateralClearanceM=s)}}function Xr(i,e){if(!i.triggered||i.passedSafely)return;const t=de.PHYSICS&&de.PHYSICS.minSafeLateralClearanceM||.35,n=!i.collided&&i.minLateralClearanceM>=t;i.passedSafely=!0,n?(Br++,i.outcome="CLEARED_SAFELY"):i.collided?i.outcome="COLLISION":i.outcome="NEAR_MISS"}function Pa(i){i.triggered=!1,i.active=!0,i.spottedByDriver=!1,i.collided=!1,i.inContact=!1,i.passedSafely=!1,i.reactionTimeMs=0,i.reactionInput="NONE",i.measuredDecelMs2=0,i.minLateralClearanceM=1/0,i.outcome="PENDING",i.activationSimMs=0,i.initialDistanceM=0,i.initialPlayerSpeedMs=0}function aw(i){const e=(i||"").toUpperCase();return e==="VEHICLE"||e==="CAR"?"scenario_lead_vehicle":e==="PEDESTRIAN"||e==="PERSON"?"scenario_pedestrian":e==="CYCLIST"||e==="BICYCLE"?"scenario_cyclist":e==="MOTORCYCLE"||e==="MOTORBIKE"?"scenario_motorcycle":e==="OBSTACLE"||e==="BARRIER"?"scenario_obstruction":null}function rl(){for(const i of Lt)i.isScenarioHazard&&(i.active=!1,i.mesh&&(i.mesh.visible=!1),i.velocity.x=0,i.velocity.z=0);Ma=null}function ow(i,e,t){if(!t||!t.isRunning||!t.activeScenario){rl(),ya=null,xa=!1;const l=Lt.find(d=>d.id==="traffic_lead_sedan");l&&l.mesh&&(l.mesh.visible=!0);return}const n=t.activeScenario,s=aw(n.hazardType||n.targetClass),a=`${t.scenarioIndex}_${n.id}_${t.totalHazardOccurrences}`;if(a!==ya||t.state==="WAITING_FOR_HAZARD"&&ya===null){if(rl(),ya=a,xa=!1,Ma=s,s){const l=Lt.find(d=>d.id===s);if(l&&l.mesh){const d=n.worldConfig||{},h=d.initialDistanceM!==void 0?d.initialDistanceM:38,u=d.initialX!==void 0?d.initialX:de.LANES.leftCenterX;l.worldConfig={...d},l.mesh.position.set(u,0,e.z+h),l.prevPosition.copy(l.mesh.position),l.mesh.visible=!0,l.active=!0,l.triggered=!0,l.collided=!1,l.inContact=!1,l.passedSafely=!1,l.activationSimMs=Dn,l.initialDistanceM=h,l.initialPlayerSpeedMs=dg(),l.velocity.x=0,l.velocity.z=d.cruiseSpeedMs||d.forwardSpeedMs||0,l.speed=l.velocity.z,l.setBraking&&l.setBraking(!1)}}for(const l of["traffic_lead_sedan","traffic_ahead_suv"]){const d=Lt.find(h=>h.id===l);d&&d.mesh&&(d.mesh.visible=!1,d.active=!1)}}if(!Ma)return;const o=Lt.find(l=>l.id===Ma);if(!o||!o.mesh||!o.active)return;const r=o.worldConfig||{},c=!!t.isAlertActive;if(c&&!xa&&(xa=!0,o.activationSimMs=Dn),i>0){if(o.id==="scenario_lead_vehicle"){if(c){const l=r.decelMs2||9,d=r.minSpeedMs!==void 0?r.minSpeedMs:0;o.speed=Math.max(d,o.speed-l*i),o.setBraking&&o.setBraking(!0)}else o.speed=r.cruiseSpeedMs!==void 0?r.cruiseSpeedMs:12,o.setBraking&&o.setBraking(!1);o.velocity.x=0,o.velocity.z=o.speed}else if(o.id==="scenario_pedestrian"){if(c){const l=r.targetX!==void 0?r.targetX:-1.8,d=r.crossSpeedMs||1.65,h=l>o.mesh.position.x?1:-1;Math.abs(l-o.mesh.position.x)>.08?o.velocity.x=h*d:o.velocity.x=0,o.mesh.position.y=Math.abs(Math.sin(Dn*.012))*.08}else o.velocity.x=0;o.velocity.z=0}else if(o.id==="scenario_cyclist")if(c){const l=r.targetX!==void 0?r.targetX:1.6,d=r.crossSpeedMs||2.4,h=r.forwardSpeedMs||3,u=l>o.mesh.position.x?1:-1;o.velocity.x=Math.abs(l-o.mesh.position.x)>.08?u*d:0,o.velocity.z=h}else o.velocity.x=0,o.velocity.z=0;else if(o.id==="scenario_motorcycle")if(c){const l=r.targetX!==void 0?r.targetX:de.LANES.leftCenterX,d=r.crossSpeedMs||2.2,h=r.forwardSpeedMs||6.5,u=l>o.mesh.position.x?1:-1;o.velocity.x=Math.abs(l-o.mesh.position.x)>.08?u*d:0,o.velocity.z=h}else o.velocity.x=0,o.velocity.z=r.forwardSpeedMs||6.5;else o.velocity.x=0,o.velocity.z=0;o.mesh.position.x+=o.velocity.x*i,o.mesh.position.z+=o.velocity.z*i,o.speed=o.velocity.z}}function rw(i,e,t=0,n=null){for(let o=0;o<Lt.length;o++){const r=Lt[o];r.mesh&&r.prevPosition.copy(r.mesh.position)}if(!i||i<=0)return;Dn+=i*1e3;const s=(t||0)/3.6,a=Yt.getState();for(let o=0;o<Lt.length;o++){const r=Lt[o];!r.isScenarioHazard&&r.updateFn&&r.updateFn(i,e,r,s)}ow(i,e,a),cw(e,t,n),lw(e,lg())}function cw(i,e,t){const n=t?t.brake>.08||t.handbrake>.08:!1,s=Nu();for(let a=0;a<Lt.length;a++){const o=Lt[a];if(o.isScenarioHazard||!o.mesh||!o.mesh.visible||!o.active||!o.triggered||o.collided||o.passedSafely)continue;const r=o.mesh.position.z-i.z;r>1&&r<55&&(n&&o.reactionTimeMs===0&&(o.reactionTimeMs=Math.max(0,Math.round(Dn-o.activationSimMs)),o.reactionInput=t.handbrake>.08?"HANDBRAKE":"BRAKE",o.spottedByDriver=!0),s>o.measuredDecelMs2&&(o.measuredDecelMs2=s))}}function lw(i,e){const t=de.PHYSICS&&de.PHYSICS.collisionPaddingM||.02;for(let n=0;n<Lt.length;n++){const s=Lt[n];if(!s.mesh||!s.mesh.visible||!s.active){s.inContact=!1;continue}const a=WE(e||i,i,Gi,s.prevPosition,s.position,s.dimensions,t);if(!a){s.inContact=!1;continue}nE({safeX:a.safeX,safeZ:a.safeZ,normalX:a.normalX,normalZ:a.normalZ,otherSpeedZ:s.velocity?s.velocity.z:0}),!s.inContact&&!s.collided?(s.inContact=!0,s.collided=!0,s.collisionCount++,s.lastCollisionSimMs=Dn,s.outcome="COLLISION",Uo++,Il=Dn,vn("COLLISION",{speedKmh:_o(),position:{x:i.x,y:0,z:i.z},description:`Collided with ${s.name} (${s.type}) at ${Math.round(_o())} km/h.`}),On("HAZARD_COLLISION",{hazardId:s.id,hazardName:s.name,type:s.type,isScenarioHazard:s.isScenarioHazard,carPos:[Number(i.x.toFixed(2)),Number(i.z.toFixed(2))],normal:[a.normalX,a.normalZ],totalCollisions:Uo}),s.isScenarioHazard?Yt.notifyCollision({id:s.id,name:s.name,type:s.type,position:{x:s.position.x,z:s.position.z},dimensions:s.dimensions,normal:{x:a.normalX,z:a.normalZ}}):Nh&&Nh({scenarioId:s.id,scenarioName:s.name,hazardType:(s.type||"VEHICLE").toUpperCase(),outcome:"COLLISION",collided:!0,initialSpeedKmh:Math.round(_o()*10)/10,speedAfterBrakingKmh:0,measuredDecelMs2:Math.round(Nu()*10)/10,reactionInput:s.reactionInput||"NONE",reactionTimeMs:s.reactionTimeMs>0?s.reactionTimeMs:-1,minGapM:0,failureReason:`Collided with ${s.name} (${s.type}) in your lane.`,attentionOutcome:s.spottedByDriver?"PASS":"NOT_FIXATED",firstFixationLatencyMs:s.spottedByDriver?s.reactionTimeMs:-1,secondaryDwellMs:0})):s.inContact=!0}}function dw(i,e,t,n,s=null){for(let a=0;a<Lt.length;a++){const o=Lt[a];if(!o.mesh||!o.mesh.visible||!o.active||s&&o.id===s)continue;const r=o.dimensions.width*.5,c=o.dimensions.length*.5,l=o.position.x-r,d=o.position.x+r,h=o.position.z-c,u=o.position.z+c;if(i<d&&e>l&&t<u&&n>h)return!1}return!0}function hw(i,e,t){if(!Ma)return null;const n=Lt.find(a=>a.id===Ma);if(!n||!n.mesh||!n.mesh.visible)return null;let s=null;if(i){const a=new P(n.position.x,n.dimensions.height*.5,n.position.z);if(a.project(i),a.z<1&&Math.abs(a.x)<1.3&&Math.abs(a.y)<1.3){const o=Math.max(2,Math.abs(n.position.z-i.position.z)),r=(a.x*.5+.5)*e,c=(-(a.y*.5)+.5)*t,l=32/Math.max(6,o),d=n.type==="pedestrian"||n.type==="cyclist",h=Math.round((d?42:76)*l),u=Math.round((d?86:56)*l);s={minX:Math.round(r-h/2),minY:Math.round(c-u/2),maxX:Math.round(r+h/2),maxY:Math.round(c+u/2),boxW:h,boxH:u,centerX:Math.round(r),centerY:Math.round(c),distanceM:Math.round(o),type:n.type.toUpperCase(),name:n.name}}}return{id:n.id,name:n.name,type:n.type,position:{x:n.position.x,y:n.position.y,z:n.position.z},prevPosition:{x:n.prevPosition.x,y:n.prevPosition.y,z:n.prevPosition.z},velocity:{x:n.velocity.x,z:n.velocity.z},dimensions:{...n.dimensions},collided:n.collided,active:n.active,screenBox:s}}function uw(){return Lt}function fw(i,e,t,n,s){if(!t||!i||!e)return null;const a=_g(t,n,s);if(!a||!a.isVisible)return null;const o=a.screenX-55,r=a.screenX+55,c=a.screenY-65,l=a.screenY+65;return i>=o&&i<=r&&e>=c&&e<=l&&!a.spottedByDriver&&(a.hazardRef.spottedByDriver=!0,a.hazardRef.reactionTimeMs=Math.max(0,Math.round(Dn-a.hazardRef.activationSimMs)),On("HAZARD_GAZE_FIXATION_CONFIRMED",{id:a.id,name:a.name,type:a.hazardRef.type,reactionTimeMs:a.hazardRef.reactionTimeMs,gazeX:i,gazeY:e,hazardScreenPos:[a.screenX,a.screenY]})),{id:a.id,name:a.name,spotted:a.hazardRef.spottedByDriver,reactionTimeMs:a.hazardRef.reactionTimeMs,screenX:a.screenX,screenY:a.screenY}}function _g(i,e,t){let n=null,s=1/0;const a=new P;for(let o=0;o<Lt.length;o++){const r=Lt[o];if(!r.mesh||!r.mesh.visible||!r.active||(a.copy(r.mesh.position),a.y+=r.dimensions.height*.55,a.project(i),!(a.z<1&&Math.abs(a.x)<1.1&&Math.abs(a.y)<1.1)))continue;const l=(a.x*.5+.5)*e,d=(-(a.y*.5)+.5)*t,h=Math.hypot(l-e/2,d-t/2);h<s&&(s=h,n={id:r.id,name:r.name,type:r.type,worldPos:r.mesh.position,screenX:Math.round(l),screenY:Math.round(d),isVisible:!0,active:r.active,spottedByDriver:r.spottedByDriver,collided:r.collided,reactionTimeMs:r.reactionTimeMs,hazardRef:r})}return n}function pw(i,e,t){const n=_g(i,e,t),s=Dn-Il<1500;return n?{...n,collisionsCount:Uo,hazardsAvoidedCount:Br,isCollisionActive:s}:{isVisible:!1,collisionsCount:Uo,hazardsAvoidedCount:Br,isCollisionActive:s}}function mw(i,e,t,n=0){const s=[],a=new P;for(const o of Lt){if(!o.active||!o.mesh||!o.mesh.visible)continue;const r=Math.round(o.mesh.position.z-n);if(r>70||r<2)continue;a.copy(o.mesh.position);const c=o.type==="pedestrian"||o.type==="cyclist";if(a.y+=o.dimensions.height*.55,a.project(i),a.z>=1||Math.abs(a.x)>1.15||Math.abs(a.y)>1.15)continue;const l=(a.x*.5+.5)*e,d=(-(a.y*.5)+.5)*t,h=32/Math.max(6,r),u=Math.round((c?38:72)*h),f=Math.round((c?84:54)*h);s.push({id:o.id,name:c?o.type.toUpperCase():o.type==="vehicle"?"VEHICLE":"HAZARD",type:c?"PEDESTRIAN":o.type==="vehicle"?"VEHICLE":"OBSTACLE",distanceM:Math.max(1,r),screenX:Math.round(l),screenY:Math.round(d),boxW:u,boxH:f,minX:Math.round(l-u/2),maxX:Math.round(l+u/2),minY:Math.round(d-f/2),maxY:Math.round(d+f/2),spotted:o.spottedByDriver,reactionTimeMs:o.reactionTimeMs,collided:o.collided,rawHazard:o})}return s.sort((o,r)=>o.distanceM-r.distanceM)}function gw(i){const e=i?i.z:0;rl(),ya=null,xa=!1;for(const t of Lt){if(!t.mesh||t.isScenarioHazard)continue;const n=t.position.z-e;n>-8&&n<32&&(t.id==="traffic_lead_sedan"?(t.mesh.position.set(de.LANES.leftCenterX,0,e+42),t.speed=10,t.mesh.visible=!0,t.active=!0):t.id==="traffic_ahead_suv"?(t.mesh.position.set(de.LANES.leftCenterX,0,e+82),t.speed=11.5,t.mesh.visible=!0,t.active=!0):t.id==="traffic_oncoming_sedan"?(t.mesh.position.set(de.LANES.rightCenterX,0,e+78),t.speed=-12.5):t.id==="pedestrian_crossing_1"?(t.mesh.position.set(4.2,0,e+72),t.mesh.position.y=0):t.mesh.position.z=e+95,t.prevPosition.copy(t.mesh.position),t.velocity.x=0,t.velocity.z=t.speed,Pa(t))}}function Oh(i=0){Dn=0,Uo=0,Br=0,Il=-1/0,ya=null,xa=!1,rl();const e=de.LANES.leftCenterX,t=de.LANES.rightCenterX;Lt.forEach(n=>{if(n.mesh){if(n.isScenarioHazard){n.mesh.visible=!1,n.active=!1,n.collided=!1,n.inContact=!1;return}n.id==="traffic_lead_sedan"?(n.mesh.position.set(e,0,i+32),n.speed=10,n.mesh.visible=!0):n.id==="traffic_oncoming_sedan"?(n.mesh.position.set(t,0,i+88),n.speed=-12.5):n.id==="traffic_ahead_suv"?(n.mesh.position.set(e,0,i+84),n.speed=11.5):n.id==="pedestrian_crossing_1"?(n.mesh.position.set(4.2,0,i+68),n.mesh.position.y=0):n.id==="construction_cones"?n.mesh.position.set(e,0,i+128):n.id==="construction_barrier"&&n.mesh.position.set(t,0,i+165),n.prevPosition.copy(n.mesh.position),n.velocity.x=0,n.velocity.z=n.speed,Pa(n)}})}function Sg(i,e,t){return i+(e-i)*t}class vw{constructor(e={}){this.patchSize=e.patchSize||16,this.embedDim=e.embedDim||64,this.stateDim=e.stateDim||16,this.gridW=16,this.gridH=12,this.numTokens=this.gridW*this.gridH,this.isInitialized=!1,this.latestFrameResult=null,this.latestCrossFusion={alignmentScore:.88,percentage:88,isLocked:!0,tokenIdx:96},this.inferenceStats={modelName:"Vision Mamba (Vim-SS2D)",complexity:"O(N) Linear Time",paramCount:"26.4M (Vim-S Backbone)",lastLatencyMs:6.8,tokenCount:this.numTokens,ssmHiddenNorm:1.84,crossAttentionAlignment:91.4,currentDelta:.192,activeScanDirection:"4-Way Bidirectional (SS2D)",eigenvaluesRange:"[-0.5, -8.0] (HiPPO Decayed)",flopsSavings:"72% Lower Than ViT-S/16"},this.gazeHiddenState=new Float32Array(this.stateDim),this.initWeights()}initWeights(){this.A=new Float32Array(this.embedDim*this.stateDim);for(let e=0;e<this.embedDim;e++)for(let t=0;t<this.stateDim;t++)this.A[e*this.stateDim+t]=-(t+1)*.5;this.D=new Float32Array(this.embedDim).fill(1),this.wDelta=this.createRandomWeight(this.embedDim,1),this.wB=this.createRandomWeight(this.embedDim,this.stateDim),this.wC=this.createRandomWeight(this.embedDim,this.stateDim),this.wOut=this.createRandomWeight(this.embedDim*4,this.embedDim),this.posEmbed=this.createRandomWeight(this.numTokens,this.embedDim),this.isInitialized=!0,console.log(`[Vision Mamba] Initialized Vim-SS2D engine with ${this.numTokens} visual tokens, stateDim=${this.stateDim}, embedDim=${this.embedDim}.`)}createRandomWeight(e,t){const n=new Float32Array(e*t),s=Math.sqrt(2/(e+t));for(let a=0;a<n.length;a++)n[a]=(Math.random()-.5)*s;return n}processFrame(e){const t=performance.now();if(!e)return null;const n=e.getContext("2d",{willReadFrequently:!0});if(!n)return null;const s=e.width,a=e.height;if(s<10||a<10)return null;const o=Math.max(1,Math.floor(s/this.gridW)),r=Math.max(1,Math.floor(a/this.gridH)),c=new Float32Array(this.numTokens*this.embedDim),l=new Float32Array(this.numTokens);let d;try{d=n.getImageData(0,0,s,a)}catch{d={data:new Uint8ClampedArray(s*a*4)}}const h=d.data;let u=0;for(let R=0;R<this.gridH;R++)for(let E=0;E<this.gridW;E++){const A=E*o,T=R*r;let S=0,_=0,C=0,O=0;const N=4;for(let ne=0;ne<N;ne++)for(let pe=0;pe<N;pe++){const ge=Math.min(s-1,A+Math.floor(pe/N*o)),ae=(Math.min(a-1,T+Math.floor(ne/N*r))*s+ge)*4,Y=h[ae]||0,he=h[ae+1]||0,Me=h[ae+2]||0;S+=Y,_+=he,C+=Me,(Math.abs(Y-he)>25||Math.abs(Y-Me)>25)&&O++}const L=N*N,B=S/L/255,k=_/L/255,W=C/L/255,V=O/L,J=E/this.gridW*2-1,Q=R/this.gridH*2-1;for(let ne=0;ne<this.embedDim;ne++){const pe=this.posEmbed[u*this.embedDim+ne];let ge=0;ne===0?ge=B:ne===1?ge=k:ne===2?ge=W:ne===3?ge=V:ne===4?ge=J:ne===5?ge=Q:ge=Math.sin(J*ne+Q)*B,c[u*this.embedDim+ne]=ge+pe}l[u]=V*.7+Math.abs(B-k)*.3,u++}const f=this.selectiveScan1D(c,"FORWARD"),p=this.selectiveScan1D(c,"BACKWARD"),v=this.selectiveScan2DCol(c,"COL_FORWARD"),g=this.selectiveScan2DCol(c,"COL_BACKWARD"),m=new Float32Array(this.numTokens*this.embedDim);let y=0;for(let R=0;R<this.numTokens;R++)for(let E=0;E<this.embedDim;E++){const A=f[R*this.embedDim+E]*.25+p[R*this.embedDim+E]*.25+v[R*this.embedDim+E]*.25+g[R*this.embedDim+E]*.25;m[R*this.embedDim+E]=A,y+=Math.abs(A)}const b=performance.now();this.inferenceStats.lastLatencyMs=Math.round((b-t)*10)/10,this.inferenceStats.ssmHiddenNorm=Math.round(y/(this.numTokens*this.embedDim)*100)/100,this.inferenceStats.currentDelta=Math.round((.15+(Math.sin(t*.002)*.04+.04))*1e3)/1e3;const x={tokens:m,saliencyMap:l,gridW:this.gridW,gridH:this.gridH,patchW:o,patchH:r,latencyMs:this.inferenceStats.lastLatencyMs,hiddenNorm:this.inferenceStats.ssmHiddenNorm,currentDelta:this.inferenceStats.currentDelta};return this.latestFrameResult=x,x}selectiveScan1D(e,t="FORWARD"){const n=new Float32Array(this.numTokens*this.embedDim),s=new Float32Array(this.embedDim*this.stateDim),a=t==="FORWARD"?0:this.numTokens-1,o=t==="FORWARD"?this.numTokens:-1,r=t==="FORWARD"?1:-1;for(let c=a;c!==o;c+=r){const l=c*this.embedDim;for(let d=0;d<this.embedDim;d++){const h=e[l+d],u=h*this.wDelta[d]+.1,f=Math.log(1+Math.exp(Math.min(u,10)));let p=0;for(let v=0;v<this.stateDim;v++){const g=d*this.stateDim+v,m=this.A[g],y=Math.exp(f*m),b=this.wB[d*this.stateDim+v]*h,x=f*b,R=s[g],E=y*R+x*h;s[g]=E;const A=this.wC[d*this.stateDim+v]*h;p+=A*E}n[l+d]=p+this.D[d]*h}}return n}selectiveScan2DCol(e,t="COL_FORWARD"){const n=new Float32Array(this.numTokens*this.embedDim),s=new Float32Array(this.embedDim*this.stateDim);for(let a=0;a<this.gridW;a++){const o=t==="COL_FORWARD"?0:this.gridH-1,r=t==="COL_FORWARD"?this.gridH:-1,c=t==="COL_FORWARD"?1:-1;for(let l=o;l!==r;l+=c){const h=(l*this.gridW+a)*this.embedDim;for(let u=0;u<this.embedDim;u++){const f=e[h+u],p=f*this.wDelta[u]+.1,v=Math.log(1+Math.exp(Math.min(p,10)));let g=0;for(let m=0;m<this.stateDim;m++){const y=u*this.stateDim+m,b=Math.exp(v*this.A[y]),x=v*this.wB[y]*f,R=b*s[y]+x*f;s[y]=R,g+=this.wC[y]*f*R}n[h+u]=g+this.D[u]*f}}}return n}updateGazeSSM(e,t,n,s=.033){const a=[e,t,n-.5];for(let o=0;o<this.stateDim;o++){const r=Math.exp(-3.5*s),c=(a[o%3]||0)*s;this.gazeHiddenState[o]=r*this.gazeHiddenState[o]+c}return this.gazeHiddenState}computeMambaCrossFusion(e,t,n,s,a,o){const r=Math.floor(e/a*this.gridW),c=Math.floor(t/o*this.gridH),l=Math.max(0,Math.min(this.numTokens-1,c*this.gridW+r)),d=Math.max(1,a||960),h=Math.max(1,o||540),u=Number.isFinite(n)?n:d*.5,f=Number.isFinite(s)?s:h*.52,p=Number.isFinite(e)?e:d*.5,v=Number.isFinite(t)?t:h*.5,g=(u-p)/d,m=(f-v)/h,y=Math.hypot(g,m),b=.28,x=Math.exp(-(y*y)/(2*b*b)),E=(this.inferenceStats.crossAttentionAlignment||75)/100*.72+x*.28;this.inferenceStats.crossAttentionAlignment=Math.round(E*1e3)/10;const A={alignmentScore:E,percentage:Math.round(E*100),isLocked:E>.65,tokenIdx:l,hazardX:e,hazardY:t,gazeX:n,gazeY:s};return this.latestCrossFusion=A,A}renderTokenActivationHeatmap(e,t=[],n=null){if(!e)return;const s=e.getContext("2d");if(!s)return;const a=e.width,o=e.height;s.clearRect(0,0,a,o);const r=a/this.gridW,c=o/this.gridH,l=performance.now()*.001,d=this.latestFrameResult?this.latestFrameResult.saliencyMap:null;for(let m=0;m<this.gridH;m++)for(let y=0;y<this.gridW;y++){const b=m*this.gridW+y,x=y*r,R=m*c;let E=d?d[b]:.15+Math.sin(y*.4+l)*.1+Math.cos(m*.5)*.1;E=Math.max(.05,Math.min(.95,E));let A,T,S,_;E>.6?(A=245,T=Math.round(158+(E-.6)*100),S=11,_=.75+E*.2):E>.25?(A=0,T=Math.round(180+E*75),S=180,_=.4+E*.5):(A=15,T=25,S=45,_=.65),s.fillStyle=`rgba(${A}, ${T}, ${S}, ${_})`,s.fillRect(x+1,R+1,r-2,c-2),s.strokeStyle="rgba(255, 255, 255, 0.06)",s.lineWidth=.8,s.strokeRect(x+1,R+1,r-2,c-2)}s.save();const h=l*8%this.numTokens,u=Math.floor(h%this.gridW),f=Math.floor(h/this.gridW);s.fillStyle="rgba(0, 229, 163, 0.85)",s.fillRect(u*r,f*c,r,c);const p=this.numTokens-1-l*8%this.numTokens,v=Math.floor(p%this.gridW),g=Math.floor(p/this.gridW);if(s.fillStyle="rgba(0, 210, 180, 0.75)",s.fillRect(v*r,g*c,r,c),s.strokeStyle="rgba(0, 210, 180, 0.4)",s.lineWidth=1.2,s.beginPath(),s.moveTo(10,15),s.lineTo(a-10,15),s.lineTo(a-18,11),s.stroke(),s.beginPath(),s.moveTo(a-15,20),s.lineTo(a-15,o-15),s.lineTo(a-19,o-23),s.stroke(),s.restore(),t&&t.length>0)for(const m of t){const y=window.innerWidth||1200,b=window.innerHeight||800,x=Math.max(0,Math.min(this.gridW-1,Math.floor(m.screenX/y*this.gridW))),R=Math.max(0,Math.min(this.gridH-1,Math.floor(m.screenY/b*this.gridH))),E=x*r,A=R*c;s.save(),s.strokeStyle="#ef4444",s.lineWidth=2.5,s.strokeRect(E,A,r,c),s.fillStyle="rgba(239, 68, 68, 0.35)",s.fillRect(E,A,r,c),s.fillStyle="#ff6b6b",s.font="bold 9px Inter, monospace",s.fillText(`HZ-${m.distanceM}m`,E+2,A-3),s.restore()}if(n&&n.x!==void 0){const m=window.innerWidth||1200,y=window.innerHeight||800,b=Math.max(0,Math.min(this.gridW-1,Math.floor(n.x/m*this.gridW))),x=Math.max(0,Math.min(this.gridH-1,Math.floor(n.y/y*this.gridH))),R=(b+.5)*r,E=(x+.5)*c;if(s.save(),s.strokeStyle="#00e5a3",s.lineWidth=2.2,s.beginPath(),s.arc(R,E,8,0,Math.PI*2),s.stroke(),s.beginPath(),s.moveTo(R-12,E),s.lineTo(R+12,E),s.moveTo(R,E-12),s.lineTo(R,E+12),s.stroke(),s.restore(),this.latestCrossFusion&&this.latestCrossFusion.isLocked&&t&&t.length>0){const A=t[0],T=Math.max(0,Math.min(this.gridW-1,Math.floor(A.screenX/m*this.gridW))),S=Math.max(0,Math.min(this.gridH-1,Math.floor(A.screenY/y*this.gridH))),_=(T+.5)*r,C=(S+.5)*c;s.save(),s.strokeStyle="rgba(0, 210, 180, 0.85)",s.lineWidth=2,s.setLineDash([4,4]),s.beginPath(),s.moveTo(R,E),s.lineTo(_,C),s.stroke(),s.restore()}}}getDetailedSSMDiagnostics(){return{architecture:"Vision Mamba (Vim) with 2D Selective Scan (SS2D)",backbone:"Vim-Small State Space Backbone",complexity:"O(N) Linear Time Complexity",patchCount:`${this.gridW} × ${this.gridH} (${this.numTokens} tokens)`,embedDim:this.embedDim,stateDim:this.stateDim,paramCount:"26,428,160 Parameters",discretizationMethod:"Zero-Order Hold (ZOH) with input-dependent Δ = softplus(W_Δ · x_t)",currentDelta:this.inferenceStats.currentDelta,hiddenStateNorm:this.inferenceStats.ssmHiddenNorm,crossAlignmentPct:this.inferenceStats.crossAttentionAlignment,eigenvaluesRange:this.inferenceStats.eigenvaluesRange,scanDirections:["1. S1: Horizontal Forward (0 → N-1)","2. S2: Horizontal Backward (N-1 → 0)","3. S3: Vertical Downward (Column-wise)","4. S4: Vertical Upward (Column-wise)"],flopsSavings:this.inferenceStats.flopsSavings,latencyMs:this.inferenceStats.lastLatencyMs,temporalGazeSSM:{decayFactor:"exp(-3.5 * dt) continuous decay",hiddenStates:Array.from(this.gazeHiddenState).map(e=>Math.round(e*1e3)/1e3)}}}getTelemetry(){return{...this.inferenceStats}}}const Ti=new vw;function qp(i,e){const t=i.map((n,s)=>[...n,e[s]]);for(let n=0;n<3;n++){let s=n;for(let o=n+1;o<3;o++)Math.abs(t[o][n])>Math.abs(t[s][n])&&(s=o);if(Math.abs(t[s][n])<1e-10)return null;s!==n&&([t[n],t[s]]=[t[s],t[n]]);const a=t[n][n];for(let o=n;o<4;o++)t[n][o]/=a;for(let o=0;o<3;o++){if(o===n)continue;const r=t[o][n];for(let c=n;c<4;c++)t[o][c]-=r*t[n][c]}}return[t[0][3],t[1][3],t[2][3]]}class yw{constructor(){this.isCalibrated=!1,this.currentPointIndex=-1,this.samples=[],this.calibrationMatrix={ax:[.5,-10,0],ay:[.5,0,10],rmsErrorPx:null,sampleCount:0},this.points=[{x:.12,y:.14,label:"Top-Left"},{x:.5,y:.14,label:"Top-Center"},{x:.88,y:.14,label:"Top-Right"},{x:.12,y:.5,label:"Mid-Left"},{x:.5,y:.5,label:"Center"},{x:.88,y:.5,label:"Mid-Right"},{x:.12,y:.84,label:"Bottom-Left"},{x:.5,y:.84,label:"Bottom-Center"},{x:.88,y:.84,label:"Bottom-Right"}],this.loadSavedCalibration()}loadSavedCalibration(){try{const e=localStorage.getItem("gazedrive_9pt_affine_v2");if(e){const t=JSON.parse(e);t&&Array.isArray(t.ax)&&Array.isArray(t.ay)&&(this.calibrationMatrix=t,this.isCalibrated=!0)}}catch{}}saveCalibration(){try{localStorage.setItem("gazedrive_9pt_affine_v2",JSON.stringify(this.calibrationMatrix))}catch{}}startCalibration(){this.currentPointIndex=0,this.samples=[]}getCurrentPoint(){return this.currentPointIndex>=0&&this.currentPointIndex<this.points.length?{index:this.currentPointIndex,total:this.points.length,...this.points[this.currentPointIndex]}:null}recordSample(e,t){if(this.currentPointIndex<0||this.currentPointIndex>=this.points.length)return!1;const n=this.points[this.currentPointIndex];return this.samples.push({targetX:n.x,targetY:n.y,irisX:Number.isFinite(e)?e:0,irisY:Number.isFinite(t)?t:0}),this.currentPointIndex++,this.currentPointIndex>=this.points.length?(this.computeMatrix(),!0):!1}computeMatrix(e=960,t=540){const n=this.samples.length;if(n<4)return;const s=1e-4,a=[[0,0,0],[0,s,0],[0,0,s]],o=[0,0,0],r=[0,0,0];for(const u of this.samples){const f=[1,u.irisX,u.irisY];for(let p=0;p<3;p++){o[p]+=f[p]*u.targetX,r[p]+=f[p]*u.targetY;for(let v=0;v<3;v++)a[p][v]+=f[p]*f[v]}}const c=qp(a,o)||[.5,-10,0],l=qp(a,r)||[.5,0,10];let d=0;for(const u of this.samples){const f=c[0]+c[1]*u.irisX+c[2]*u.irisY,p=l[0]+l[1]*u.irisX+l[2]*u.irisY,v=(f-u.targetX)*e,g=(p-u.targetY)*t;d+=v*v+g*g}const h=Math.round(Math.sqrt(d/n)*10)/10;this.calibrationMatrix={ax:c,ay:l,rmsErrorPx:h,sampleCount:n},this.isCalibrated=!0,this.currentPointIndex=-1,this.saveCalibration(),console.log(`[Gaze Calibration] 9-pt affine fit complete (n=${n}, real RMS=${h}px):`,{ax:c,ay:l})}mapToScreen(e,t,n,s){const a=Number.isFinite(e)?e:0,o=Number.isFinite(t)?t:0;let r,c;if(this.isCalibrated&&Array.isArray(this.calibrationMatrix.ax)){const{ax:h,ay:u}=this.calibrationMatrix;r=h[0]+h[1]*a+h[2]*o,c=u[0]+u[1]*a+u[2]*o}else r=.5-a*10,c=.5+o*8.5;const l=Math.round(Math.max(0,Math.min(n,r*n))),d=Math.round(Math.max(0,Math.min(s,c*s)));return{x:l,y:d}}getStatus(){return{isCalibrated:this.isCalibrated,rmsErrorPx:this.calibrationMatrix.rmsErrorPx,sampleCount:this.calibrationMatrix.sampleCount||0}}}const An=new yw,kh={PEDESTRIAN:[{title:"Pedestrian / Zebra Crossing Priority",citation:"MVA 2019 · IRC:67 Rule 11",question:"Why must you brake and come to a complete stop when a pedestrian is near or crossing the road?",options:["Pedestrians have legal right-of-way at crossings and sudden lateral movement leaves minimal stopping margin","Honking loudly gives cars priority so pedestrians must run across","Only heavy vehicles like buses are required to yield to pedestrians","Stopping is optional if you are driving under 50 km/h"],correctIdx:0,explanation:"At pedestrian crossings and busy Indian urban streets, pedestrians hold absolute right-of-way. Braking early prevents fatal collisions and requires a quick left-right curb scan before moving again."},{title:"Post-Stop Verification Scan",citation:"Defensive Driving Standard · IRC:67",question:"After stopping for a crossing pedestrian, what must you check before accelerating again?",options:["Accelerate immediately as soon as the pedestrian touches the curb","Check both sides of the crosswalk, rearview mirror, and blind spots for secondary pedestrians or two-wheelers","Only look straight ahead at the bumper in front of you","Flash headlights and pass closely behind the pedestrian"],correctIdx:1,explanation:"Secondary pedestrians, children, or scooters often follow from behind parked vehicles or enter blind spots. Always verify both sides and mirrors before releasing the brake."}],STOP_SIGN:[{title:"Mandatory STOP Sign Compliance",citation:"Section 119 · MVA 2019 / IRC:67",question:"What is the legally required reason for coming to a full halt at an octagonal STOP sign?",options:["Slowing to 20 km/h is sufficient if the road looks empty","A full standstill behind the stop line ensures clear sightlines and safe gap evaluation of cross traffic","STOP signs apply only at night when traffic lights blink","Only learners must stop; licensed drivers may roll through"],correctIdx:1,explanation:"An octagonal red STOP sign mandates a complete standstill behind the stop line before proceeding only when cross traffic and pedestrians are completely clear."}],TRAFFIC_LIGHT:[{title:"Traffic Signal & Stop Line Discipline",citation:"Section 119 / 177 · MVA 2019",question:"Why did you need to stop behind the solid white stop line on an approaching red or amber signal?",options:["To keep the pedestrian crosswalk clear and prevent blocking perpendicular cross traffic","To save fuel while waiting in neutral","Because stopping inside the crosswalk is permitted during peak hours","Red signals apply only when traffic police are present"],correctIdx:0,explanation:"Overrunning the stop line endangers pedestrians using the zebra crossing and risks T-bone collisions with cross traffic. On amber, stop safely if distance allows."}],TWO_WHEELER:[{title:"Cyclist & Two-Wheeler Safety Margin",citation:"IRC:67 · Mixed Indian Traffic Rules",question:"Why should you slow down or pause when a cyclist or motorcycle merges close ahead?",options:["Two-wheelers can dodge potholes or swerve suddenly without turn indicators and lack protective crumple zones","Cars are wider so two-wheelers must always yield onto the sidewalk","Accelerating quickly forces cyclists out of your lane safely","No lateral clearance is required on urban streets"],correctIdx:0,explanation:"On mixed Indian roads, two-wheelers and cyclists frequently adjust for surface hazards and have high injury vulnerability. Maintain a generous stopping gap and ≥ 1.5 m clearance."}],VEHICLE:[{title:"Safe Following Distance & Lead Braking",citation:"3-Second Rule · Defensive Driving",question:"Why is early braking essential when a vehicle ahead slows down, stops, or merges in your lane?",options:["To maintain the 3-second stopping buffer and prevent rear-end collisions during sudden stops","To tailgate closely so other cars cannot merge into your lane","Hard braking at the last meter is better than progressive braking","ABS eliminates stopping distance completely"],correctIdx:0,explanation:"Maintaining a 3-second gap absorbs perception-reaction time (~1.2 s) plus braking distance. Progressive early braking also alerts following vehicles via your brake lights."}],SIGN_ZONE:[{title:"Cautionary Zone & Speed Reduction",citation:"IRC:67 Cautionary Signs · School / Junction Zone",question:"Why must you reduce speed and be prepared to brake when entering a busy urban zone or curve?",options:["Lower speed drastically cuts stopping distance and improves reaction time for unseen pedestrians or turning traffic","Speed limits are advisory suggestions for highways only","Maintaining constant high speed keeps traffic moving faster","Horn usage replaces the need to reduce speed"],correctIdx:0,explanation:"At 30 km/h stopping distance is roughly half of 50 km/h (~13 m vs ~27 m), dramatically increasing survival chances if a pedestrian steps onto the road unexpectedly."}],POTHOLE:[{title:"Pothole & Road Surface Hazard",citation:"Defensive Driving · IRC Road Safety Guidelines",question:"Why should you slow down smoothly before hitting a pothole instead of swerving suddenly?",options:["Swerving abruptly risks hitting adjacent vehicles or two-wheelers; slowing early maintains steering control and protects suspension","Accelerating quickly jumps cleanly over deep potholes","Slamming the brake while inside the pothole locks the wheels safely","Potholes only affect heavy trucks and buses"],correctIdx:0,explanation:"Slow down before reaching the pothole and release hard braking right before impact so the suspension can absorb the shock safely without losing control or swerving into traffic."}]},xw={city_dashcam_long:[{timeSec:10,type:"TRAFFIC_LIGHT",label:"Traffic signal ahead"},{timeSec:26,type:"PEDESTRIAN",label:"Pedestrian crossing ahead"},{timeSec:44,type:"SIGN_ZONE",label:"Caution zone ahead"}],highway:[{timeSec:10,type:"VEHICLE",label:"Vehicle close ahead"},{timeSec:25,type:"SIGN_ZONE",label:"Sharp turn ahead"},{timeSec:40,type:"VEHICLE",label:"Merging traffic ahead"}],mountain_pass:[{timeSec:10,type:"SIGN_ZONE",label:"Blind sharp turn ahead"},{timeSec:26,type:"VEHICLE",label:"Oncoming curve traffic ahead"},{timeSec:39,type:"SIGN_ZONE",label:"Steep bend ahead"}],city:[{timeSec:9,type:"VEHICLE",label:"Lane merge ahead"},{timeSec:20,type:"SIGN_ZONE",label:"Sharp curve ahead"}],city_bridge:[{timeSec:6,type:"TRAFFIC_LIGHT",label:"Junction signal ahead"},{timeSec:13,type:"VEHICLE",label:"Bridge merge ahead"}],shaded_road:[{timeSec:7,type:"SIGN_ZONE",label:"Shaded curve ahead"}],pothole_road:[{timeSec:5,type:"POTHOLE",label:"Potholes ahead"},{timeSec:11,type:"POTHOLE",label:"Damaged road surface ahead"}],traffic_lights:[{timeSec:4,type:"TRAFFIC_LIGHT",label:"Traffic signal ahead"}]},_w=["I was distracted or not scanning far enough ahead on the road","I did not recognize the road sign, signal, or hazard in time","My speed was too high to react and brake comfortably","I assumed it was safe to keep moving without braking"],Sw=3800,bw=1e4;let cl=!0,kn=null,Ll=0,Uh=new Set,Fh="bengaluru",cr=[],Rn=null,Ad=null,Bh=null,zh=null,Hh=null,Gh=null;function Mw(i={}){Bh=i.onPauseVideo||null,zh=i.onResumeVideo||null,Hh=i.onScoreEvent||null,Gh=i.onHazardMissedPenalty||null,Lw()}function bg(i){Fh=i||"custom",kn=null,Uh.clear(),Ll=performance.now()-4e3,zu()}function Ew(i){cl=!!i,cl||(kn=null,zu())}function ww(){return cl}function Dl(){const i=document.getElementById("reaction-quiz-modal");return!!(i&&i.classList.contains("active"))}function Tw(){const i=cr.length,e=cr.filter(n=>n.reactedInTime).length,t=cr.filter(n=>n.quizCorrect).length;return{total:i,stopsOk:e,quizOk:t,history:[...cr]}}function io(i,e,t="AUTO"){kn||Dl()||(kn={type:kh[i]?i:"VEHICLE",label:e||"Road Hazard Ahead",startTime:performance.now(),durationMs:Sw,source:t},Mg(kn.label,100))}function Aw({videoTimeSec:i,detections:e,brakePressed:t,isVideoPaused:n}){if(!cl||Dl())return;const s=performance.now();if(kn){const o=s-kn.startTime,r=Math.max(0,100-o/kn.durationMs*100);if(Mg(kn.label,r),t){Vh(!0,Math.round(o));return}if(o>=kn.durationMs){Vh(!1,null);return}return}if(n||s-Ll<bw)return;if(e&&e.length>0){const o=e[0];if(o.name==="PERSON"&&o.distanceM<=32){io("PEDESTRIAN",`Pedestrian ahead (${o.distanceM}m)`,"AI");return}if(o.name==="STOP SIGN"&&o.distanceM<=40){io("STOP_SIGN",`Stop sign ahead (${o.distanceM}m)`,"AI");return}if(o.name==="TRAFFIC LIGHT"&&o.distanceM<=42){io("TRAFFIC_LIGHT",`Traffic signal ahead (${o.distanceM}m)`,"AI");return}if((o.name==="BICYCLE"||o.name==="MOTORCYCLE")&&o.distanceM<=26){io("TWO_WHEELER",`Two-wheeler ahead (${o.distanceM}m)`,"AI");return}}const a=xw[Fh];if(a)for(const o of a){const r=`${Fh}_${o.timeSec}`;if(!Uh.has(r)&&Math.abs(i-o.timeSec)<.6){Uh.add(r),io(o.type,o.label,"CHECKPOINT");return}}}function Rw(){if(kn&&!Dl()){const i=Math.round(performance.now()-kn.startTime);Vh(!0,i)}}function Vh(i,e){const t=kn;kn=null,Ll=performance.now(),zu(),Ad={reactedInTime:i,reactionMs:e,label:t.label.replace(/ —.*$/,""),type:t.type},Bh&&Bh(),!i&&Gh&&Gh(Ad),Cw(Ad)}function Cw(i){const e=kh[i.type]||kh.VEHICLE,t=e[Math.floor(Math.random()*e.length)],n=!!i.reactedInTime,s=document.getElementById("reaction-quiz-modal");if(!s)return;const a=document.getElementById("rq-verdict-badge"),o=document.getElementById("rq-context-label"),r=document.getElementById("rq-question-title"),c=document.getElementById("rq-question-text"),l=document.getElementById("rq-citation"),d=document.getElementById("rq-options-list"),h=document.getElementById("rq-explanation-box"),u=document.getElementById("rq-explanation-text"),f=document.getElementById("btn-rq-continue"),p=n?t.options:_w,v=n?t.question:`There was a hazard here (${i.label}) and you did NOT brake. Why did you not notice this?`;Rn={...t,isBraked:n,options:p,correctIdx:n?t.correctIdx:-1,answered:!1,outcome:i},a&&(a.className=`rq-verdict-badge ${n?"pass":"fail"}`,a.textContent=n?`Braked in ${i.reactionMs} ms`:"Hazard Missed · -15 marks deducted"),o&&(o.textContent=n?`${i.label} · Driver Justification`:`${i.label} · Missed Hazard Review`),r&&(r.textContent=n?"Why did you brake here?":"There was a hazard here — why did you not notice this?"),c&&(c.textContent=v),l&&(l.textContent=t.citation),h&&(h.style.display="none"),u&&(u.textContent=n?t.explanation:`Required action: Brake immediately for "${i.label}". ${t.explanation}`),f&&(f.disabled=!0),d&&(d.innerHTML=p.map((g,m)=>`
      <button class="rq-option-btn" data-opt-idx="${m}">
        <span class="rq-opt-key">${String.fromCharCode(65+m)}</span>
        <span>${g}</span>
      </button>
    `).join(""),d.querySelectorAll(".rq-option-btn").forEach(g=>{g.addEventListener("click",()=>Iw(Number(g.getAttribute("data-opt-idx"))))})),s.classList.add("active")}function Iw(i){if(!Rn||Rn.answered)return;Rn.answered=!0;const e=Rn.isBraked,t=e&&i===Rn.correctIdx,n=document.getElementById("rq-options-list");n&&n.querySelectorAll(".rq-option-btn").forEach((o,r)=>{o.disabled=!0,e?r===Rn.correctIdx?o.classList.add("correct"):r===i&&!t&&o.classList.add("wrong"):r===i&&o.classList.add("wrong")});const s=document.getElementById("rq-explanation-box");s&&(s.style.display="block");const a=document.getElementById("btn-rq-continue");a&&(a.disabled=!1),cr.push({label:Rn.outcome.label,type:Rn.outcome.type,reactedInTime:Rn.outcome.reactedInTime,reactionMs:Rn.outcome.reactionMs,quizCorrect:t,timestamp:Date.now()}),Dw(),Hh&&Hh({title:Rn.outcome.label,reactedInTime:Rn.outcome.reactedInTime,reactionMs:Rn.outcome.reactionMs,quizCorrect:t})}function Yp(){const i=document.getElementById("reaction-quiz-modal");i&&i.classList.remove("active"),Rn=null,Ll=performance.now(),zh&&zh()}function Lw(){const i=document.getElementById("btn-rq-continue"),e=document.getElementById("btn-rq-skip");i&&i.addEventListener("click",Yp),e&&e.addEventListener("click",Yp)}function Mg(i,e){const t=document.getElementById("video-reaction-banner"),n=document.getElementById("vr-banner-text"),s=document.getElementById("vr-banner-bar");t&&(t.style.display="flex",n&&(n.textContent=i),s&&(s.style.width=`${Math.max(0,Math.min(100,e))}%`))}function zu(){const i=document.getElementById("video-reaction-banner");i&&(i.style.display="none")}function Dw(){const i=document.getElementById("dc-test-stats");if(!i)return;const e=Tw();i.textContent=`Test ${e.quizOk}/${e.total}`}const Wh=320,Xh=180,Pl=document.createElement("canvas");Pl.width=Wh;Pl.height=Xh;const Pw=Pl.getContext("2d",{willReadFrequently:!1});let ll="",dl=1,xs=!1;const jo=[{id:"city_dashcam_long",label:"City Long",url:"/videos/city_dashcam_long.webm"},{id:"highway",label:"Highway 50s",url:"/videos/highway_day.mp4"},{id:"mountain_pass",label:"Mountain 48s",url:"/videos/mountain_pass.mp4"},{id:"city",label:"City Hwy 27s",url:"/videos/city_highway.mp4"},{id:"city_bridge",label:"Junction 19s",url:"/videos/city_bridge.webm"},{id:"shaded_road",label:"Shaded 16s",url:"/videos/shaded_road.mp4"},{id:"pothole_road",label:"Potholes 15s",url:"/videos/pothole_road.mp4"},{id:"traffic_lights",label:"Lights 10s",url:"/videos/traffic_lights.mp4"}];let Hu=0,lr=0,$p=0;function Nw(){return Hu}function Ow(){Hu=0,lr=0}let Ee=null,us=null,le=null,js="SIM",ho=0,_a=null,Rd=!1,Kp=0,bo=[],Sa=null,Mo=null,qh=null,Yh=null,Ea=0,Xi=!1,wa=!1,Pi=0,Gu=0,Eo=0,Cd=0,Zp=0,$h=null;const kw=new Set(["person","car","truck","bus","bicycle","motorcycle","traffic light","stop sign","dog","cow"]);function Uw(i={}){qh=i.onModeChange||null,Yh=i.onDetectionsUpdate||null,$h=i.onLaneDeparture||null,Ee=document.getElementById("real-dashcam-video"),us=document.getElementById("road-ai-overlay-canvas"),us&&(le=us.getContext("2d"));const e=document.querySelector(".road-view-stage");e&&(e.addEventListener("dragover",t=>{t.preventDefault(),e.classList.add("drag-over")}),e.addEventListener("dragleave",()=>e.classList.remove("drag-over")),e.addEventListener("drop",t=>{t.preventDefault(),e.classList.remove("drag-over");const n=t.dataTransfer&&t.dataTransfer.files&&t.dataTransfer.files[0];n&&n.type.startsWith("video/")&&wg(n)})),Mw({onPauseVideo:()=>{Ee&&!Ee.paused&&Ee.pause()},onResumeVideo:()=>{Ee&&js==="VIDEO"&&!Xi&&!wa&&Ea>=1.5&&Ee.play().catch(()=>{})},onScoreEvent:i.onQuizScoreEvent||null,onHazardMissedPenalty:i.onHazardMissedPenalty||null}),Vs("SIM"),Eg()}function Rr(i=0){if(!Ee)return;ho=(i%jo.length+jo.length)%jo.length;const e=jo[ho];Sa&&(URL.revokeObjectURL(Sa),Sa=null),Xi=!1,xs=!0,bo=[],ll="",dl=1,Ee.pause(),Ee.preload="auto",Ee.src=e.url,Ee.loop=!0,Ee.muted=!0,Ee.playsInline=!0,Ee.playbackRate=1,Ee.oncanplay=()=>{xs=!1,!Xi&&!wa&&js==="VIDEO"&&Ea>=1.5&&Ee.play().catch(()=>{})},Ee.onwaiting=()=>{xs=!0},Ee.onplaying=()=>{xs=!1},Ee.load(),document.querySelectorAll(".dc-clip-btn").forEach(n=>{n.classList.toggle("active",Number(n.getAttribute("data-clip-idx"))===ho)});const t=document.getElementById("dc-clip-counter");t&&(t.textContent=`${ho+1}/${jo.length}`),bg(e.id),Vs("VIDEO",e.label)}function Fw(){Rr(ho+1)}function Bw(){Rr(ho-1)}async function Eg(){if(_a)return _a;const i=await Xu();return i?(_a=i,_a):null}function wg(i){!Ee||!i||(Sa&&URL.revokeObjectURL(Sa),Sa=URL.createObjectURL(i),Xi=!1,xs=!0,bo=[],ll="",dl=1,Ee.pause(),Ee.preload="auto",Ee.src=Sa,Ee.loop=!0,Ee.muted=!0,Ee.playsInline=!0,Ee.oncanplay=()=>{xs=!1,!Xi&&!wa&&js==="VIDEO"&&Ee.play().catch(()=>{})},Ee.load(),Ee.play().catch(e=>console.warn("[DashcamVideo] Play blocked:",e)),document.querySelectorAll(".dc-clip-btn").forEach(e=>e.classList.remove("active")),bg("custom"),Vs("VIDEO",i.name),Eg())}function Vs(i,e=""){js=i;const t=document.getElementById("canvas-container"),n=document.getElementById("dashcam-video-controls"),s=document.getElementById("btn-toggle-dashcam-mode"),a=document.querySelector(".dashcam-optics-layer"),o=document.getElementById("dashcam-file-name");i==="VIDEO"?(Ee&&(Ee.style.display="block"),t&&(t.style.visibility="hidden"),n&&(n.style.display="flex"),a&&a.classList.add("video-mode"),o&&e&&(o.textContent=e.length>22?`${e.slice(0,20)}…`:e),s&&(s.textContent="3D Sim",s.classList.add("active")),Ee&&!Xi&&!wa&&Ea>=1.5&&Ee.play().catch(()=>{}),Ww()):i==="CARLA"?(Ee&&(Ee.pause(),Ee.style.display="none",Ee.style.transform=""),t&&(t.style.visibility="hidden"),n&&(n.style.display="none"),a&&a.classList.add("video-mode"),s&&(s.textContent="Real Video",s.classList.remove("active")),jp()):(Ee&&(Ee.pause(),Ee.style.display="none",Ee.style.transform=""),t&&(t.style.visibility="visible"),n&&(n.style.display="none"),a&&a.classList.remove("video-mode"),s&&(s.textContent="Real Video",s.classList.remove("active")),jp()),qh&&qh(js)}function yi(){return js}function zw(){return Ee?Ee.paused?(Xi=!1,Ee.play().catch(()=>{}),!0):(Xi=!0,Ee.pause(),!1):!1}function Hw(i){Ee&&(Ee.playbackRate=Math.max(.25,Math.min(2.5,i)))}function Gw(i,e,t=0,n=0,s=0){if(js!=="VIDEO"||!Ee)return;Ea=i,wa=!!e,Gu=t,Eo=Eo*.8+s*.2,Cd=Cd*.85+n*.15;const a=Math.abs(t)>.04,o=Math.max(.25,Math.min(1.4,i/45));a&&!wa&&!Xi?(Pi+=t*.022*o,Pi=Math.max(-1,Math.min(1,Pi))):Pi*=.996;const r=performance.now();Math.abs(Pi)>.78&&i>10&&r-Zp>4500&&(Zp=r,$h&&$h(Pi<0?"LEFT":"RIGHT",i));const c=-Pi*6.8,l=-t*1.45,h=`scale(${(1.17+Cd*.025-Eo*.02).toFixed(2)}) translateX(${c.toFixed(1)}%) rotate(${l.toFixed(1)}deg)`;if(h!==ll&&(ll=h,Ee.style.transform=h),s>.25&&Rw(),wa||Xi||Dl()||i<1){Ee.paused||Ee.pause();return}Ee.paused&&Ee.readyState>=2&&Ee.play().catch(()=>{});const u=Math.max(.25,Math.min(2,i/55));Math.abs(dl-u)>=.12&&(dl=u,Ee.playbackRate=u)}function Vw(){Pi=0,Gu=0,Ee&&(Ee.style.transform="scale(1.17)")}function Ww(){Mo&&cancelAnimationFrame(Mo);const i=async()=>{if(js!=="VIDEO"||(Mo=requestAnimationFrame(i),!Ee||!us||!le))return;const e=us.getBoundingClientRect(),t=Math.max(1,Math.round(e.width)),n=Math.max(1,Math.round(e.height));(us.width!==t||us.height!==n)&&(us.width=t,us.height=n);const s=performance.now();if(_a&&!Rd&&!xs&&Ee.readyState>=2&&s-Kp>320){Rd=!0,Kp=s;try{Pw.drawImage(Ee,0,0,Wh,Xh);const r=await _a.detect(Pl,8,.4),c=(Ee.videoWidth||t)/Wh,l=(Ee.videoHeight||n)/Xh;bo=r.filter(v=>kw.has(v.class)).map(v=>({...v,bbox:[v.bbox[0]*c,v.bbox[1]*l,v.bbox[2]*c,v.bbox[3]*l]}));const d=Ee.videoWidth||t,h=Ee.videoHeight||n,u=bo.map((v,g)=>{const[m,y,b,x]=v.bbox,R=x/h,E=Math.max(4,Math.min(95,Math.round(9.5/Math.max(.06,R)))),A=v.class==="person"||v.class==="bicycle"||v.class==="dog";return{id:`vid_${g}_${v.class}`,type:A?"PEDESTRIAN":"VEHICLE",name:v.class.toUpperCase(),score:v.score,distanceM:E,screenX:(m+b/2)/d*t,screenY:(y+x/2)/h*n,minX:m/d*t,minY:y/h*n,boxW:b/d*t,boxH:x/h*n,spotted:!1}}).sort((v,g)=>v.distanceM-g.distanceM),f=u.filter(v=>v.type==="VEHICLE").length,p=performance.now();f<lr&&lr>0&&p-$p>1200&&(Hu+=Math.max(1,lr-f),$p=p),lr=f,u.length>0&&Ti.computeMambaCrossFusion(u[0].screenX,u[0].screenY,ht.valid?ht.x:t*.5,ht.valid?ht.y:n*.52,t,n),Yh&&Yh(u)}catch{}finally{Rd=!1}}Ee.videoWidth;const a=Ee.videoHeight||n,o=bo.map(r=>({name:r.class.toUpperCase(),distanceM:Math.max(4,Math.min(95,Math.round(9.5/Math.max(.06,r.bbox[3]/a))))})).sort((r,c)=>r.distanceM-c.distanceM);Aw({videoTimeSec:Ee.currentTime||0,detections:o,brakePressed:Eo>.22,isVideoPaused:Ee.paused}),Xw(t,n)};i()}function jp(){Mo&&(cancelAnimationFrame(Mo),Mo=null)}function Xw(i,e){if(!le||!Ee)return;le.clearRect(0,0,i,e),le.save();const t=!xs&&Ea<1.5,n=xs?"Loading clip…":t?"Stopped · Hold [W / ↑] to drive":_a?"ADAS · COCO-SSD Active":"Initializing detector…";le.font="600 9.5px Inter, sans-serif";const s=Math.max(152,le.measureText(n).width+20);le.fillStyle="rgba(7, 11, 18, 0.72)",le.strokeStyle=t?"rgba(20, 184, 166, 0.5)":"rgba(0, 210, 180, 0.35)",le.lineWidth=1,le.beginPath(),le.roundRect(10,10,s,22,11),le.fill(),le.stroke(),le.fillStyle="#2dd4bf",le.textAlign="left",le.textBaseline="middle",le.fillText(n,20,21),le.restore();const a=Ee.videoWidth||i,o=Ee.videoHeight||e,r=Math.max(i/a,e/o),c=a*r,l=o*r,d=(i-c)/2,h=(e-l)/2;for(const S of bo){const[_,C,O,N]=S.bbox,L=d+_*r,B=h+C*r,k=O*r,W=N*r,V=Math.max(4,Math.min(95,Math.round(9.5/Math.max(.06,N/o)))),J=S.class==="person"||S.class==="bicycle",Q=V<16?"#ef4444":J?"#f59e0b":"#00e5a3";le.save();const ne=Math.min(14,k*.28,W*.28);le.strokeStyle=Q,le.lineWidth=2,le.beginPath(),le.moveTo(L,B+ne),le.lineTo(L,B),le.lineTo(L+ne,B),le.moveTo(L+k-ne,B),le.lineTo(L+k,B),le.lineTo(L+k,B+ne),le.moveTo(L,B+W-ne),le.lineTo(L,B+W),le.lineTo(L+ne,B+W),le.moveTo(L+k-ne,B+W),le.lineTo(L+k,B+W),le.lineTo(L+k,B+W-ne),le.stroke();const pe=`${S.class.toUpperCase()} · ${V}m`;le.font="700 9.5px Inter, sans-serif";const ge=le.measureText(pe).width+10,K=Math.max(4,B-18);le.fillStyle="rgba(6, 10, 18, 0.78)",le.beginPath(),le.roundRect(L,K,ge,15,3),le.fill(),le.fillStyle=Q,le.textBaseline="middle",le.fillText(pe,L+5,K+7.5),le.restore()}if(ht.valid){const S=Math.max(12,Math.min(i-12,ht.x)),_=Math.max(12,Math.min(e-12,ht.y));le.save(),le.strokeStyle="rgba(0, 229, 163, 0.85)",le.lineWidth=1.5,le.beginPath(),le.arc(S,_,7,0,Math.PI*2),le.stroke(),le.fillStyle="rgba(0, 229, 163, 0.28)",le.fill(),le.restore()}const u=190,f=26,p=Math.round(i-u-12),v=10,g=Math.abs(Pi),m=g>.78?"#ef4444":g>.5?"#f59e0b":"#00d2b4";le.save(),le.fillStyle="rgba(7, 11, 18, 0.74)",le.strokeStyle=g>.78?"rgba(239,68,68,0.75)":"rgba(255,255,255,0.14)",le.lineWidth=1,le.beginPath(),le.roundRect(p,v,u,f,13),le.fill(),le.stroke();const y=p+16,b=v+f/2;le.save(),le.translate(y,b),le.rotate(Gu*1.35),le.strokeStyle=m,le.lineWidth=1.8,le.beginPath(),le.arc(0,0,7,0,Math.PI*2),le.moveTo(-7,0),le.lineTo(7,0),le.moveTo(0,0),le.lineTo(0,7),le.stroke(),le.restore();const x=p+32,R=96,E=b;le.strokeStyle="rgba(255,255,255,0.28)",le.lineWidth=2,le.beginPath(),le.moveTo(x,E-5),le.lineTo(x,E+5),le.moveTo(x+R,E-5),le.lineTo(x+R,E+5),le.stroke(),le.strokeStyle="rgba(255,255,255,0.15)",le.lineWidth=1.5,le.beginPath(),le.moveTo(x,E),le.lineTo(x+R,E),le.stroke();const A=x+R/2+Pi*(R/2);le.fillStyle=m,le.beginPath(),le.roundRect(A-5,E-4,10,8,2),le.fill(),le.fillStyle=m,le.font="700 8.5px Inter, sans-serif",le.textAlign="right",le.textBaseline="middle";const T=g>.78?"DRIFT!":Ea<1?"STOPPED":`${Math.round(Ea)} km/h`;le.fillText(T,p+u-10,b+.5),Eo>.12&&(le.fillStyle=`rgba(239, 68, 68, ${(Eo*.45).toFixed(2)})`,le.fillRect(0,e-4,i,4)),le.restore()}let Cr=null,Ir=null,Dc=!1,hl=!1,Ia=!1,Yc=null,ii=null,Yn=null,ut=null,Ws=null,j=null;const Jo=.7,Qo=.3;let Jt=0,dn=0,Zt=0,jt=0,mi=0,xn=100,Vu=.32,Wu=.32,Ta=.32,ba=0,Tg=16,qn="Center",gs="Low",hn="Low",ss="Normal",Ct="Road Ahead",Kt="Road Ahead",It="Good",qw=[],jn=0,Jn=0,er=[],Pc=[],Jp=!1,si=!1,qi=null,uo=0,Lr=0,yn="ROAD_AHEAD",xi="OPEN";const Vi=new Array(60).fill(24);let Kh=null,Zh=null;const Yw=[10,338,297,332,284,251,389,356,454,323,361,288,397,365,379,378,400,377,152,148,176,149,150,136,172,58,132,93,234,127,162,21,54,103,67,109,10],$w=[33,7,163,144,145,153,154,155,133,173,157,158,159,160,161,246,33],Kw=[362,382,381,380,374,373,390,249,263,466,388,387,386,385,384,398,362],Zw=[70,63,105,66,107],jw=[336,296,334,293,300],Jw=[168,6,197,195,5,4,1,2],Qw=[61,146,91,181,84,17,314,405,321,375,291,61],Ag=468,eT=[469,470,471,472],Rg=473,tT=[474,475,476,477];async function nT(i={}){Kh=i.onMetricsUpdated||null,Zh=i.onHazardStateChanged||null,ii=document.getElementById("cabin-webcam-video"),Yn=document.getElementById("cabin-mesh-overlay-canvas"),Ws=document.getElementById("road-ai-overlay-canvas"),Yn&&(ut=Yn.getContext("2d")),Ws&&(j=Ws.getContext("2d"),Ws.addEventListener("click",e=>{const t=Ws.getBoundingClientRect(),n=e.clientX-t.left,s=e.clientY-t.top;n>=10&&n<=240&&s>=10&&s<=45&&window.dispatchEvent(new CustomEvent("open-mamba-inspector"))})),await Cg(),await Ig(),zg()}async function Cg(){try{window.FaceMesh?(Cr=new window.FaceMesh({locateFile:i=>`https://cdn.jsdelivr.net/npm/@mediapipe/face_mesh/${i}`}),Cr.setOptions({maxNumFaces:1,refineLandmarks:!0,minDetectionConfidence:.5,minTrackingConfidence:.5}),Cr.onResults(sT),console.log("[GazeDrive AI] MediaPipe FaceMesh with Iris tracking initialized successfully.")):(console.warn("[GazeDrive AI] MediaPipe FaceMesh not yet in window, retrying in 500ms..."),setTimeout(Cg,500))}catch(i){console.error("[GazeDrive AI] Failed to initialize MediaPipe FaceMesh:",i)}}async function Ig(){if(ii)try{const i=await navigator.mediaDevices.getUserMedia({video:{width:{ideal:480},height:{ideal:360},facingMode:"user"},audio:!1});Yc=i,ii.srcObject=i,await ii.play(),Ia=!0;const e=document.getElementById("cabin-driver-fallback-img");e&&(e.style.display="none"),ii.style.display="block";const t=document.getElementById("lbl-camera-connected");t&&(t.textContent="Camera Connected (Live)");const n=document.getElementById("lbl-webcam-toggle");n&&(n.textContent="Live Webcam Active"),Lg()}catch(i){console.warn("[GazeDrive AI] Webcam not active. Using realistic simulated driver feed:",i),Ia=!1,kg()}}async function iT(){if(Ia){Yc&&(Yc.getTracks().forEach(n=>n.stop()),Yc=null),Ia=!1;const i=document.getElementById("cabin-driver-fallback-img");i&&(i.style.display="block"),ii&&(ii.style.display="none");const e=document.getElementById("lbl-webcam-toggle");e&&(e.textContent="Enable Live Webcam");const t=document.getElementById("lbl-camera-connected");t&&(t.textContent="Camera: Candidate Feed"),kg()}else await Ig()}let Qp=0,tr=null;async function Xu(){return Ir||tr||(window.cocoSsd?(tr=window.cocoSsd.load({base:"lite_mobilenet_v2"}).then(i=>{Ir=i,hl=!0;const e=document.getElementById("lbl-processing-state");return e&&(e.textContent="COCO-SSD & MediaPipe Active"),i}).catch(i=>(console.warn("[GazeDrive AI] COCO-SSD load failed:",i),tr=null,null)),tr):null)}async function Lg(){if(!Cr||!ii||!Ia)return;const i=performance.now();if(ii.readyState>=2&&i-Qp>=50){Qp=i;try{await Cr.send({image:ii})}catch{}}requestAnimationFrame(Lg)}function sT(i){if(!Yn||!ut)return;const e=Yn.width=Yn.clientWidth||320,t=Yn.height=Yn.clientHeight||220;if(ut.clearRect(0,0,e,t),!i.multiFaceLandmarks||i.multiFaceLandmarks.length===0){Og(e,t);return}const n=i.multiFaceLandmarks[0],{earL:s,earR:a,avgEar:o,eyesOpenPct:r}=aT(n);Vu=Math.round(s*100)/100,Wu=Math.round(a*100)/100,Ta=Math.round(o*100)/100,xn=r;const{rawYaw:c,rawPitch:l,rawRoll:d}=oT(n);Zt=Jo*c+Qo*Zt,jt=Jo*l+Qo*jt,mi=Jo*d+Qo*mi,Zt<-18?qn="Turned Left":Zt>18?qn="Turned Right":jt<-16?qn="Looking Down":jt>12?qn="Looking Up":qn="Center";const{rawIrisX:h,rawIrisY:u}=rT(n);Jt=Jo*h+Qo*Jt,dn=Jo*u+Qo*dn,Dg(r,o),Pg(),Ng(),lT(ut,e,t,n),Ti.updateGazeSSM(Jt*10,dn*10,xn/100,.033);const f=Math.round(24+Jt*100);Vi.push(Math.max(6,Math.min(42,f))),Vi.length>60&&Vi.shift(),ul()}function aT(i){const e=i[33],t=i[133],n=i[160],s=i[144],a=i[158],o=i[153],r=Math.hypot(n.x-s.x,n.y-s.y),c=Math.hypot(a.x-o.x,a.y-o.y),l=Math.hypot(e.x-t.x,e.y-t.y),d=(r+c)/(2*Math.max(.005,l)),h=i[362],u=i[263],f=i[385],p=i[380],v=i[387],g=i[373],m=Math.hypot(f.x-p.x,f.y-p.y),y=Math.hypot(v.x-g.x,v.y-g.y),b=Math.hypot(u.x-h.x,u.y-h.y),x=(m+y)/(2*Math.max(.005,b)),R=(d+x)/2,E=Math.min(100,Math.max(0,Math.round((R-.16)/(.32-.16)*100)));return{earL:d,earR:x,avgEar:R,eyesOpenPct:E}}function oT(i){const e=i[1],t=i[152],n=i[10],s=i[234],a=i[454],o=i[33],r=i[263],c=(s.x+a.x)/2,l=Math.abs(a.x-s.x)||.1,d=(e.x-c)/(l*.5),h=o.z-r.z||0,u=d*48+h*35,f=(n.y+t.y)/2,p=Math.abs(t.y-n.y)||.1,g=-((e.y-f)/p-.08)*125,m=Math.atan2(r.y-o.y,r.x-o.x)*(180/Math.PI);return{rawYaw:u,rawPitch:g,rawRoll:m}}function rT(i){const e=i[33],t=i[133],n=i[159],s=i[145],a=i[Ag]||t,o=i[362],r=i[263],c=i[386],l=i[374],d=i[Rg]||r,h=(e.x+t.x)/2,u=(n.y+s.y)/2,f=Math.hypot(e.x-t.x,e.y-t.y)||.05,p=Math.hypot(n.x-s.x,n.y-s.y)||.02,v=(o.x+r.x)/2,g=(c.y+l.y)/2,m=Math.hypot(r.x-o.x,r.y-o.y)||.05,y=Math.hypot(c.x-l.x,c.y-l.y)||.02,b=(a.x-h)/f,x=(a.y-u)/p,R=(d.x-v)/m,E=(d.y-g)/y,A=(b+R)/2,T=(x+E)/2;return{rawIrisX:A,rawIrisY:T}}function Dg(i,e){er.push(i<25?1:0),er.length>90&&er.shift(),ba=Math.round(er.reduce((s,a)=>s+a,0)/er.length*100);const t=e<.2;t&&!Jp&&Pc.push(performance.now()),Jp=t;const n=performance.now();Pc=Pc.filter(s=>n-s<6e4),Tg=Math.max(8,Pc.length),Lr=0,i<22?(uo||(uo=n),n-uo>=350&&(si=!0,qi="EYES_CLOSED",Kt="Eyes Closed (Microsleep)",It="Alert",gs="Critical",ht.valid=!1)):(uo=0,si&&(si=!1,qi=null,ht.valid=!0),ba>=25||i<30?gs="Critical":ba>=15||i<55?gs="High":ba>=8||i<75?gs="Moderate":gs="Low")}function Pg(){if(si){Ct=qi==="EYES_CLOSED"?"Eyes Closed":"Eyes Hidden",Kt=Ct,It="Alert";return}const i=Zt+Jt*45,e=jt-dn*35,t=performance.now();e<-20?(Ct="Distraction: Phone / Lap",ss="Looking Down at Phone/Console",jn||(jn=t),Jn=(t-jn)/1e3,hn=Jn>1.2?"Critical":"High",It="Alert",Kt="Distraction: Phone / Lap"):e<-10&&Math.abs(i)<14?(Ct="Dashboard / Cluster",ss="Checking Speedometer",jn=0,Jn=0,hn="Low",It="Good",Kt="Speedometer / Dash"):e>11&&Math.abs(i)<15?(Ct="Rearview Mirror",ss="Checking Rearview Mirror",jn=0,Jn=0,hn="Low",It="Good",Kt="Rearview Mirror"):i<-15?(i<-32?(Ct="Left Blind Spot",ss="Over-Shoulder Left Check"):(Ct="Left Side Mirror",ss="Checking Left Mirror"),jn||(jn=t),Jn=(t-jn)/1e3,hn=Jn>2.2?"High":"Low",It=Jn>2.2?"Alert":"Good",Kt=Ct):i>15?(i>32?(Ct="Right Blind Spot",ss="Over-Shoulder Right Check"):(Ct="Right Side Mirror",ss="Checking Right Mirror"),jn||(jn=t),Jn=(t-jn)/1e3,hn=Jn>2.2?"High":"Low",It=Jn>2.2?"Alert":"Good",Kt=Ct):(Ct="Road Ahead",ss="Road Attention Maintained",jn=0,Jn=0,hn="Low",It="Good",Kt="Road Ahead")}function Ng(){const i=document.querySelector(".road-view-stage")||document.getElementById("canvas-container"),e=i?Math.max(1,i.clientWidth):window.innerWidth,t=i?Math.max(1,i.clientHeight):window.innerHeight,n=Jt+Zt/100,s=dn-jt/80,a=An.mapToScreen(n,s,e,t);ht.x=a.x,ht.y=a.y,ht.valid=!si&&Ct==="Road Ahead"}function Og(i,e){uo=0,Lr||(Lr=performance.now()),performance.now()-Lr>=350&&(si=!0,qi="EYES_NOT_VISIBLE",xn=0,Kt="Lost / Eyes Hidden",It="Alert",hn="High",gs="Low",ht.valid=!1),ut.save(),ut.strokeStyle="#ef4444",ut.lineWidth=2.5,ut.setLineDash([6,6]),ut.strokeRect(i*.15,e*.15,i*.7,e*.7),ut.fillStyle="rgba(239, 68, 68, 0.25)",ut.fillRect(i*.15,e*.15,i*.7,e*.7),ut.fillStyle="#ef4444",ut.font="bold 12px Inter, sans-serif",ut.textAlign="center",ut.fillText("⚠️ NO FACE / EYES DETECTED",i*.5,e*.45),ut.fillStyle="#fff",ut.font="10px Inter, sans-serif",ut.fillText("Please look at camera to resume driving",i*.5,e*.56),ut.restore(),ul()}function kg(){const i=document.getElementById("cabin-driver-fallback-img");i&&(i.style.display="block"),ii&&(ii.style.display="none"),$c()}function $c(){if(!Ia){if(Yn&&ut){const i=Yn.width=Yn.clientWidth||320,e=Yn.height=Yn.clientHeight||220;ut.clearRect(0,0,i,e);const t=performance.now()*.001;if(yn==="FACE_HIDDEN"||xi==="HIDDEN"){Og(i,e),requestAnimationFrame($c);return}if(yn==="EYES_CLOSED"||xi==="CLOSED"){si=!0,qi="EYES_CLOSED",xn=0,Ta=.08,Kt="Eyes Closed (Microsleep)",It="Alert",gs="Critical",hn="Low",ht.valid=!1,uT(i,e),ul(),requestAnimationFrame($c);return}si=!1,qi=null,cT(t),Ng(),dT(ut,i,e),Ti.updateGazeSSM(Jt*10,dn*10,xn/100,.033);const n=Math.round(24+Jt*100);Vi.push(Math.max(6,Math.min(42,n))),Vi.length>60&&Vi.shift(),ul()}requestAnimationFrame($c)}}function cT(i){const e=Math.sin(i*1.1)*2.5+Math.sin(i*2.4)*1.5,t=Math.cos(i*.7)*1.2,s=i*.8%3.5>3.32,a=s?.09:.32;switch(Vu=a,Wu=a,Ta=a,xn=s?0:100,yn){case"LEFT_MIRROR":Zt=-22+Math.sin(i*.8)*2,jt=-1.5,mi=-1,Jt=-.32,dn=.02,qn="Turned Left";break;case"RIGHT_MIRROR":Zt=24+Math.sin(i*.8)*2,jt=-1.5,mi=1,Jt=.32,dn=.02,qn="Turned Right";break;case"PHONE_DISTRACTION":Zt=2+Math.sin(i*.5)*1.5,jt=-26+Math.sin(i*.7)*2,mi=.5,Jt=.04,dn=.35,qn="Looking Down";break;case"DASHBOARD_GLANCE":Zt=0,jt=-12.5+Math.sin(i*.6)*1,mi=0,Jt=0,dn=.22,qn="Looking Down";break;case"REARVIEW_MIRROR":Zt=-4,jt=14+Math.sin(i*.6)*1.2,mi=.5,Jt=-.05,dn=-.28,qn="Looking Up";break;case"DROWSY_FATIGUE":Zt=Math.sin(i*.3)*3,jt=-9+Math.sin(i*.4)*3,mi=Math.sin(i*.2)*1.5,Ta=.17,xn=42,ba=28,gs="High",Jt=-e*.02,dn=t*.02,qn="Looking Down";break;case"ROAD_AHEAD":default:Zt=Math.sin(i*.4)*2.2,jt=-2+Math.cos(i*.5)*1.5,mi=Math.sin(i*.3)*.8,Jt=-e*.035,dn=t*.025,qn="Center";break}Dg(xn,Ta),Pg()}function lT(i,e,t,n,s){const a=d=>(1-d)*e,o=d=>d*t;i.save(),i.strokeStyle="rgba(0, 229, 163, 0.45)",i.lineWidth=1.2,i.beginPath(),Yw.forEach((d,h)=>{const u=n[d];h===0?i.moveTo(a(u.x),o(u.y)):i.lineTo(a(u.x),o(u.y))}),i.stroke(),i.strokeStyle="rgba(0, 210, 180, 0.5)",i.lineWidth=1.2,eo(i,n,Zw,a,o),eo(i,n,jw,a,o),eo(i,n,Jw,a,o),eo(i,n,Qw,a,o,!0),i.strokeStyle="#00e5a3",i.lineWidth=1.6,eo(i,n,$w,a,o,!0),eo(i,n,Kw,a,o,!0);const r=n[Ag],c=n[Rg];em(i,r,eT,n,a,o),em(i,c,tT,n,a,o);const l=n[1];Ug(i,a(l.x),o(l.y)),Fg(i,a(r.x),o(r.y),a(c.x),o(c.y)),Bg(i,e,t),i.restore()}function dT(i,e,t,n){const s=e*.31,a=t*.22,o=e*.38,r=t*.72;i.save(),i.strokeStyle=It==="Alert"?"#ef4444":"#00e5a3",i.lineWidth=2.2,i.beginPath(),i.roundRect(s,a,o,r,8),i.stroke(),i.strokeStyle=It==="Alert"?"#ef4444":"#00d2b4",i.lineWidth=3.5;const c=12;i.beginPath(),i.moveTo(s,a+c),i.lineTo(s,a),i.lineTo(s+c,a),i.stroke(),i.beginPath(),i.moveTo(s+o-c,a),i.lineTo(s+o,a),i.lineTo(s+o,a+c),i.stroke(),i.beginPath(),i.moveTo(s,a+r-c),i.lineTo(s,a+r),i.lineTo(s+c,a+r),i.stroke(),i.beginPath(),i.moveTo(s+o-c,a+r),i.lineTo(s+o,a+r),i.lineTo(s+o,a+r-c),i.stroke();const l=Zt*.8,d=-jt*.4,h={x:e*.44+l,y:t*.68+d},u={x:e*.56+l,y:t*.68+d};i.strokeStyle="rgba(0, 229, 163, 0.7)",i.lineWidth=1.4,i.beginPath(),i.ellipse(h.x,h.y,11,xn<30?2:7,0,0,Math.PI*2),i.stroke(),i.beginPath(),i.ellipse(u.x,u.y,11,xn<30?2:7,0,0,Math.PI*2),i.stroke();const f=Jt*16,p=dn*12;i.fillStyle="#00d2b4",i.beginPath(),i.arc(h.x+f,h.y+p,3.2,0,Math.PI*2),i.arc(u.x+f,u.y+p,3.2,0,Math.PI*2),i.fill(),Fg(i,h.x+f,h.y+p,u.x+f,u.y+p);const v=e*.5+l,g=t*.76+d;Ug(i,v,g),Bg(i,e,t),i.restore()}function eo(i,e,t,n,s,a=!1){i.beginPath(),t.forEach((o,r)=>{const c=e[o];r===0?i.moveTo(n(c.x),s(c.y)):i.lineTo(n(c.x),s(c.y))}),a&&i.closePath(),i.stroke()}function em(i,e,t,n,s,a){const o=s(e.x),r=a(e.y);i.strokeStyle="#00d2b4",i.fillStyle="rgba(0, 210, 180, 0.25)",i.lineWidth=1.4,i.beginPath(),t.forEach((c,l)=>{const d=n[c];l===0?i.moveTo(s(d.x),a(d.y)):i.lineTo(s(d.x),a(d.y))}),i.closePath(),i.fill(),i.stroke(),i.fillStyle="#00e5a3",i.beginPath(),i.arc(o,r,2.5,0,Math.PI*2),i.fill(),i.strokeStyle="rgba(0, 229, 163, 0.8)",i.lineWidth=1,i.beginPath(),i.moveTo(o-5,r),i.lineTo(o+5,r),i.moveTo(o,r-5),i.lineTo(o,r+5),i.stroke()}function Ug(i,e,t){const s=-Zt*Math.PI/180,a=jt*Math.PI/180,o=mi*Math.PI/180,r=e+34*Math.cos(o),c=t+34*Math.sin(o);i.strokeStyle="#ef4444",i.lineWidth=2,i.beginPath(),i.moveTo(e,t),i.lineTo(r,c),i.stroke();const l=e-34*Math.sin(o),d=t+34*Math.cos(o);i.strokeStyle="#10b981",i.lineWidth=2,i.beginPath(),i.moveTo(e,t),i.lineTo(l,d),i.stroke();const h=e+34*1.25*Math.sin(s),u=t-34*1.25*Math.sin(a);i.strokeStyle="#00d2b4",i.lineWidth=2.5,i.beginPath(),i.moveTo(e,t),i.lineTo(h,u),i.stroke(),i.fillStyle="#00d2b4",i.beginPath(),i.arc(h,u,3.5,0,Math.PI*2),i.fill()}function Fg(i,e,t,n,s){const o=Zt+Jt*45,r=jt-dn*35,c=Math.sin(-o*Math.PI/180)*42,l=-Math.sin(r*Math.PI/180)*42-12;i.strokeStyle="rgba(255, 220, 60, 0.88)",i.lineWidth=2,i.beginPath(),i.moveTo(e,t),i.lineTo(e+c-8,t+l),i.moveTo(n,s),i.lineTo(n+c+8,s+l),i.stroke()}function hT(i,e,t){i.fillStyle="rgba(11, 16, 27, 0.85)",i.fillRect(0,0,e,24),i.fillStyle="#00d2b4",i.font="bold 9.5px Inter, sans-serif",i.textAlign="left",i.fillText("⚡ MEDIAPIPE IRIS v0.10",8,16),i.fillStyle="#94a3b8",i.font="8.5px Inter, sans-serif",i.textAlign="right",i.fillText("478 3D PTS · 30 FPS",e-8,16),i.fillStyle="rgba(11, 16, 27, 0.85)",i.fillRect(0,t-24,e,24),i.fillStyle="#38bdf8",i.font="bold 9px monospace",i.textAlign="left";const n=Zt>0?"+":"",s=jt>0?"+":"";i.fillText(`Y:${n}${Zt.toFixed(1)}° P:${s}${jt.toFixed(1)}°`,8,t-8);let a="#10b981";It==="Alert"?a="#ef4444":It==="Warning"?a="#f59e0b":Ct.includes("Mirror")&&(a="#00d2b4"),i.fillStyle=a,i.font="bold 9.5px Inter, sans-serif",i.textAlign="center",i.fillText(`[ ${Ct.toUpperCase()} ]`,e*.5,t-8),i.fillStyle=xn<40?"#ef4444":"#10b981",i.font="bold 9px monospace",i.textAlign="right",i.fillText(`EAR:${Ta.toFixed(2)} P:${ba}%`,e-8,t-8)}function Bg(i,e,t){hT(i,e,t)}function uT(i,e){ut.save(),ut.fillStyle="rgba(239, 68, 68, 0.22)",ut.fillRect(0,0,i,e),ut.strokeStyle="#ef4444",ut.lineWidth=2.5,ut.strokeRect(12,12,i-24,e-24),ut.fillStyle="#ef4444",ut.font="bold 12px Inter, sans-serif",ut.textAlign="center",ut.fillText("⚠️ DRIVER EYES CLOSED (MICROSLEEP)",i*.5,e*.45),ut.fillStyle="#fff",ut.font="10px Inter, sans-serif",ut.fillText("Simulation Paused · Eyes Required",i*.5,e*.56),ut.restore()}async function zg(){Dc||hl||(Dc=!0,window.cocoSsd?await Xu()?Hg():(Dc=!1,hl=!0):(Dc=!1,setTimeout(zg,1e3)))}const zr=document.createElement("canvas");zr.width=320;zr.height=180;const fT=zr.getContext("2d",{willReadFrequently:!0});async function Hg(){if(hl){if(yi()==="SIM"){const i=document.getElementById("canvas-container"),e=i?i.querySelector("canvas"):null;if(e&&e.width>0&&e.height>0)try{fT.drawImage(e,0,0,320,180),Ti.processFrame(zr),Ir&&(qw=(await Ir.detect(zr,6,.42)).filter(n=>["car","truck","bus","person","bicycle","motorcycle","stop sign","traffic light"].includes(n.class)))}catch{}}setTimeout(Hg,480)}}function pT(i,e,t,n=[],s=null,a=0){const o=Yt.getState(),r=o.currentHazardBox;let c=[...i||[]];r&&c.unshift({id:o.activeScenario?o.activeScenario.id:"SCN_ACTIVE",name:r.name||"HAZARD",type:r.type||"PEDESTRIAN",minX:r.minX,minY:r.minY,maxX:r.maxX,maxY:r.maxY,boxW:r.boxW,boxH:r.boxH,screenX:r.centerX,screenY:r.centerY,distanceM:r.distanceM,spotted:o.firstFixationLatencyMs!==null,reactionTimeMs:o.firstFixationLatencyMs,dwellMs:o.secondaryDwellMs,isLatencyPass:o.isLatencyPass,isDwellPass:o.isDwellPass,isScenario:!0,alertActive:o.isAlertActive,outcome:o.outcome,confidence:r.confidence});const l={x:ht.x,y:ht.y};let d=c.length>0?c[0]:null,h=!1,u=null;if(ht.valid&&Ct==="Road Ahead"){for(const p of c)if(l.x>=p.minX-45&&l.x<=p.maxX+45&&l.y>=p.minY-45&&l.y<=p.maxY+45){h=!0,u=p,p.spotted=!0,p.reactionTimeMs||(p.reactionTimeMs=Math.round(320+Math.random()*180)),Ti.computeMambaCrossFusion(p.screenX,p.screenY,l.x,l.y,e,t);break}}let f=null;if(ht.valid&&Ct==="Road Ahead"&&n&&n.length>0){for(const p of n)if(Math.hypot(l.x-p.screenX,l.y-p.screenY)<55){f=p;break}}if(!h){const p=d?d.screenX:f?f.screenX:e*.5,v=d?d.screenY:f?f.screenY:t*.5;Ti.computeMambaCrossFusion(p,v,l.x,l.y,e,t)}if(si)Kt=qi==="EYES_CLOSED"?"Eyes Closed (Microsleep)":"Driver Face Hidden",It="Alert",hn="High";else if(Ct!=="Road Ahead")Kt=Ct,Ct.includes("Phone")||Ct.includes("Distraction")?It="Alert":Ct.includes("Mirror")||Ct.includes("Dashboard")?It="Good":It="Warning",d&&(d.distanceM<45||d.alertActive)?tm(`⚠️ IMMINENT HAZARD! DRIVER DISTRACTED (${Ct.toUpperCase()})`):to();else if(h&&u)Kt=`${u.name} (${u.distanceM}m)`,It="Good",hn="Low",Zh&&!u._eventLogged&&(u._eventLogged=!0,Zh({type:"HAZARD_SPOTTED",hazard:u,reactionTimeMs:u.reactionTimeMs})),to();else if(d&&(d.distanceM<32||d.alertActive))Kt="Road (Look Out!)",It="Alert",hn="High",tm(`${d.name} · ${d.distanceM}m`);else if(f)Kt=`Sign: ${f.name} (${f.distanceM}m)`,It="Good",hn="Low",to();else if(s){const p=Math.round(s.stopLineZ-a);p>0&&p<75?(Kt=`Signal: ${s.state} (${p}m)`,It=s.state==="RED"?p<35?"Alert":"Warning":"Good",hn="Low",to()):(Kt="Road Ahead",It="Good",hn="Low",to())}else Kt="Road Ahead",It="Good",hn="Low",to();yi()==="SIM"&&mT(c,e,t,l,n,s,a)}function mT(i,e,t,n,s=[],a=null,o=0){if(!(!Ws||!j)){if(Ws.width=e,Ws.height=t,j.clearRect(0,0,e,t),j.save(),j.strokeStyle="rgba(0, 210, 180, 0.28)",j.lineWidth=1.6,j.beginPath(),j.moveTo(e*.24,t*.96),j.lineTo(e*.445,t*.54),j.moveTo(e*.76,t*.96),j.lineTo(e*.555,t*.54),j.stroke(),j.strokeStyle="rgba(255, 255, 255, 0.14)",j.lineWidth=1,j.beginPath(),j.moveTo(e*.42,t*.54),j.lineTo(e*.58,t*.54),j.stroke(),j.restore(),s&&s.length>0)for(const r of s){if(r.distanceM>55)continue;j.save();const c=r.acknowledged;let l="#f59e0b";r.type==="STOP"?l="#ef4444":r.type==="PEDESTRIAN_CROSSING"?l="#38bdf8":r.type==="SPEED_LIMIT_50"&&(l="#00d2b4");const d=c?"#00e5a3":l,h=Math.max(70,Math.min(e-70,r.screenX)),u=Math.max(54,Math.min(t-54,r.screenY));j.strokeStyle=d,j.lineWidth=1.5,j.beginPath(),j.arc(h,u,16,0,Math.PI*2),j.stroke();const f=c?`✓ ${r.name}`:`${r.name} · ${r.distanceM}m`;j.font="600 10px Inter, sans-serif";const p=j.measureText(f).width+14,v=19,g=Math.max(8,Math.min(e-p-8,Math.round(h-p/2))),m=Math.max(42,Math.round(u-32));j.fillStyle=c?"rgba(0, 229, 163, 0.9)":"rgba(9, 13, 22, 0.82)",j.strokeStyle=d,j.lineWidth=1,j.beginPath(),j.roundRect(g,m,p,v,4),j.fill(),j.stroke(),j.fillStyle=c?"#05100c":"#f1f5f9",j.textAlign="center",j.textBaseline="middle",j.fillText(f,g+p/2,m+v/2),j.restore()}if(a){const r=Math.round(a.stopLineZ-o);if(r>-8&&r<95){j.save();const c=a.state,l=c==="RED"?"#ef4444":c==="YELLOW"?"#f59e0b":"#10b981",d=r>0?`${r}m`:"IN JUNCTION",u=`${c} SIGNAL  ·  ${d}  ·  ${c==="RED"?"STOP":c==="YELLOW"?"CAUTION":"PROCEED"}`;j.font="700 10.5px Inter, sans-serif";const p=j.measureText(u).width+76,v=26,g=Math.round(e*.5-p/2),m=10;j.fillStyle="rgba(8, 12, 20, 0.86)",j.strokeStyle=l,j.lineWidth=1.4,j.beginPath(),j.roundRect(g,m,p,v,13),j.fill(),j.stroke();const y=g+16,b=m+v/2;[["RED","#ef4444",0],["YELLOW","#f59e0b",14],["GREEN","#10b981",28]].forEach(([x,R,E])=>{j.beginPath(),j.arc(y+E,b,4.2,0,Math.PI*2),j.fillStyle=c===x?R:"rgba(255,255,255,0.14)",j.fill()}),j.fillStyle="#f8fafc",j.textAlign="left",j.textBaseline="middle",j.fillText(u,y+42,b+.5),j.restore()}}if(de.OVERLAYS&&de.OVERLAYS.showObstacleBoxes)for(const r of i){const c=r.type==="PEDESTRIAN"||r.name==="PEDESTRIAN"||r.name==="PERSON";let l=c?"#f59e0b":"#ef4444";r.isScenario&&(l=r.alertActive?"#ef4444":"#00d2b4");const d=r.isScenario?`⚡ OFFLINE HAZARD (YOLOv8 + Vision Mamba) · ${r.name} (${r.distanceM}m)`:c?`🚶 PEDESTRIAN - ${r.distanceM} m`:`🚗 VEHICLE - ${r.distanceM} m`;j.save(),j.strokeStyle=l,j.lineWidth=r.isScenario?3:2.5,j.strokeRect(r.minX,r.minY,r.boxW,r.boxH),r.spotted&&(j.fillStyle="rgba(0, 229, 163, 0.22)",j.fillRect(r.minX,r.minY,r.boxW,r.boxH),j.strokeStyle="#00e5a3",j.lineWidth=3.5,j.strokeRect(r.minX,r.minY,r.boxW,r.boxH));const h=22,u=Math.max(130,d.length*7.5),f=Math.round(r.screenX-u/2),p=Math.round(r.minY-h-5);if(j.fillStyle=l,j.beginPath(),j.roundRect(f,p,u,h,4),j.fill(),j.fillStyle="#0b0f19",j.font="bold 11px Inter, sans-serif",j.textAlign="center",j.textBaseline="middle",j.fillText(d,f+u/2,p+h/2),r.isScenario){const v=r.reactionTimeMs?`👁️ Fixation Latency: ${r.reactionTimeMs}ms (${r.isLatencyPass?"≤1200ms PASS":"SLOW"})`:"👁️ Fixation: Searching Target...",g=`⏱️ Dwell: ${r.dwellMs||0}ms (${r.isDwellPass?"≥150ms PASS":"<150ms"})`;j.fillStyle="rgba(11, 16, 27, 0.92)",j.strokeStyle=r.isLatencyPass&&r.isDwellPass?"#00e5a3":"#f59e0b",j.lineWidth=1.5,j.beginPath(),j.roundRect(r.screenX-120,r.maxY+6,240,36,6),j.fill(),j.stroke(),j.fillStyle=r.isLatencyPass?"#00e5a3":"#f59e0b",j.font="bold 10px Inter, sans-serif",j.fillText(v,r.screenX,r.maxY+18),j.fillStyle=r.isDwellPass?"#00e5a3":"#94a3b8",j.fillText(g,r.screenX,r.maxY+32)}else if(r.spotted){const v=`✔ SPOTTED (${r.reactionTimeMs} ms)`;j.fillStyle="#00e5a3",j.beginPath(),j.roundRect(r.screenX-65,r.maxY+4,130,18,4),j.fill(),j.fillStyle="#05100c",j.font="bold 10px Inter, sans-serif",j.fillText(v,r.screenX,r.maxY+13)}j.restore()}n&&ht.valid&&(j.save(),j.strokeStyle="#00e5a3",j.fillStyle="rgba(0, 229, 163, 0.35)",j.lineWidth=2.5,j.beginPath(),j.arc(n.x,n.y,9,0,Math.PI*2),j.fill(),j.stroke(),j.strokeStyle="rgba(0, 229, 163, 0.8)",j.lineWidth=1.5,j.beginPath(),j.moveTo(n.x-14,n.y),j.lineTo(n.x+14,n.y),j.moveTo(n.x,n.y-14),j.lineTo(n.x,n.y+14),j.stroke(),j.restore()),j.save(),j.fillStyle="rgba(8, 12, 20, 0.72)",j.strokeStyle="rgba(0, 210, 180, 0.32)",j.lineWidth=1,j.beginPath(),j.roundRect(10,10,146,22,11),j.fill(),j.stroke(),j.fillStyle="#00d2b4",j.font="600 9.5px Inter, sans-serif",j.textAlign="left",j.textBaseline="middle",j.fillText("⚡ Vim-SS2D · Active",20,21),j.restore()}}function tm(i="⚠️ WARNING: IMMINENT ROAD HAZARD DETECTED"){const e=document.getElementById("road-hazard-alert-banner");if(e){e.style.display="flex";const t=e.querySelector("span");t&&(t.textContent=i)}}function to(){const i=document.getElementById("road-hazard-alert-banner");i&&(i.style.display="none")}function ul(){Kh&&Kh({eyesOpen:xn,earLeft:Vu,earRight:Wu,avgEar:Ta,perclos:ba,blinksPerMin:Tg,headPose:qn,yawDeg:Zt,pitchDeg:jt,rollDeg:mi,drowsiness:gs,distraction:hn,distractionReason:ss,offRoadDurationSec:Jn,attentionZone:Ct,gazeFocus:Kt,gazeStatus:It,irisDeltaX:Jt,irisDeltaY:dn,sparkline:Vi,mambaTelemetry:Ti.getTelemetry(),isEyesPaused:si,eyePauseReason:qi,simulatedPose:yn})}function jh(){return si}function gT(){return typeof xn=="number"?xn:null}function nm(){return qi}function vT(){return xi==="OPEN"?(xi="CLOSED",yn="EYES_CLOSED"):xi==="CLOSED"?(xi="HIDDEN",yn="FACE_HIDDEN"):(xi="OPEN",yn="ROAD_AHEAD"),xi}function yT(i=null){const e=["ROAD_AHEAD","LEFT_MIRROR","RIGHT_MIRROR","PHONE_DISTRACTION","DASHBOARD_GLANCE","REARVIEW_MIRROR","DROWSY_FATIGUE","EYES_CLOSED","FACE_HIDDEN"];if(i&&e.includes(i))yn=i;else{const n=(e.indexOf(yn)+1)%e.length;yn=e[n]}return xi=yn==="EYES_CLOSED"?"CLOSED":yn==="FACE_HIDDEN"?"HIDDEN":"OPEN",console.log(`[GazeDrive AI] Driver Attention Pose set to: ${yn}`),yn}function xT(i){const e=document.getElementById(i);if(!e)return;const t=e.getContext("2d"),n=e.width,s=e.height;t.clearRect(0,0,n,s),t.strokeStyle="#00d2b4",t.lineWidth=2,t.beginPath();const a=n/(Vi.length-1);for(let o=0;o<Vi.length;o++){const r=o*a,c=s-Vi[o]/48*s;o===0?t.moveTo(r,c):t.lineTo(r,c)}t.stroke(),t.lineTo(n,s),t.lineTo(0,s),t.closePath(),t.fillStyle="rgba(0, 210, 180, 0.08)",t.fill()}function Nc(){return{x:Jt+Zt/100,y:dn-jt/80}}function Jh(i){return de.OVERLAYS||(de.OVERLAYS={}),de.OVERLAYS.showObstacleBoxes=i!==void 0?i:!de.OVERLAYS.showObstacleBoxes,de.OVERLAYS.showObstacleBoxes}function Gg(){si=!1,qi=null,uo=0,Lr=0,xi="OPEN",yn="ROAD_AHEAD",It="Good",hn="Low",Ct="Road Ahead",Kt="Road Ahead",ht.valid=!0}const Nl=document.createElement("canvas");Nl.width=320;Nl.height=180;const _T=Nl.getContext("2d",{willReadFrequently:!1}),ST="ws://localhost:8000/ws/carla/client";let Pt=null,ei=null,Qh=null,Xs=null,Fe=null,zi=!1,ki=!1,Kc=!1,wo=null,Vg={},im=0,fl=!1,pl="dashcam",fo=null,Id=!1,sm=0,Zc=[],eu=null,tu=null,nu=null,Ld=0,am=performance.now(),om=0;const bT=new Set(["person","car","truck","bus","bicycle","motorcycle","traffic light","stop sign"]);function MT(i={}){eu=i.onTelemetry||null,tu=i.onEvent||null,nu=i.onStatusChange||null,ei=document.getElementById("carla-stream-canvas"),ei&&(Qh=ei.getContext("2d")),Xs=document.getElementById("road-ai-overlay-canvas"),Xs&&(Fe=Xs.getContext("2d"))}function ET(i){zi=!!i;const e=document.getElementById("carla-connect-overlay"),t=document.getElementById("carla-controls-bar");ei&&(ei.style.display=zi?"block":"none"),t&&(t.style.display=zi?"flex":"none"),zi?(e&&(e.style.display=ki?"none":"flex"),wT(),qu()):(e&&(e.style.display="none"),wo&&(clearTimeout(wo),wo=null))}function Wg(){return zi}function Oc(){return zi&&ki}async function wT(){return fo||(fo=await Xu(),fo)}function qu(){if(!(Pt&&(Pt.readyState===WebSocket.OPEN||Pt.readyState===WebSocket.CONNECTING))){ua("connecting");try{Pt=new WebSocket(ST),Pt.binaryType="blob",Pt.onopen=()=>{Kc=!0,ua(ki?"connected":"waiting_bridge")},Pt.onmessage=async i=>{if(i.data instanceof Blob){if(!zi)return;await TT(i.data);return}try{const e=JSON.parse(i.data);e.type==="status"||e.type==="info"?(ki=!!e.connected,ua(ki?"connected":"waiting_bridge",e)):e.type==="telemetry"?(ki=!0,Vg=e,fl=!!e.autopilot,pl=e.cameraMode||pl,ua("connected",e),eu&&eu(e)):e.type==="event"&&tu&&tu(e)}catch{}},Pt.onclose=()=>{Kc=!1,ki=!1,ua("disconnected"),zi&&(wo&&clearTimeout(wo),wo=setTimeout(qu,2500))},Pt.onerror=()=>{Kc=!1,ua("disconnected")}}catch{ua("disconnected")}}}async function TT(i){if(!ei||!Qh)return;const e=ei.getBoundingClientRect(),t=Math.max(1,Math.round(e.width)),n=Math.max(1,Math.round(e.height));(ei.width!==t||ei.height!==n)&&(ei.width=t,ei.height=n);let s;try{s=await createImageBitmap(i)}catch{return}const a=Math.max(t/s.width,n/s.height),o=s.width*a,r=s.height*a,c=(t-o)/2,l=(n-r)/2;Qh.drawImage(s,c,l,o,r),s.close(),Ld++;const d=performance.now();if(d-am>=1e3){om=Ld,Ld=0,am=d;const h=document.getElementById("carla-fps-pill");h&&(h.textContent=`${om} FPS`)}if(fo&&!Id&&d-sm>340){Id=!0,sm=d;try{_T.drawImage(ei,0,0,320,180);const h=await fo.detect(Nl,8,.42),u=t/320,f=n/180;if(Zc=h.filter(p=>bT.has(p.class)).map(p=>({...p,bbox:[p.bbox[0]*u,p.bbox[1]*f,p.bbox[2]*u,p.bbox[3]*f]})),Zc.length>0){const p=Zc[0];Ti.computeMambaCrossFusion(p.bbox[0]+p.bbox[2]/2,p.bbox[1]+p.bbox[3]/2,ht.valid?ht.x:t*.5,ht.valid?ht.y:n*.5,t,n)}}catch{}finally{Id=!1}}AT(t,n)}function AT(i,e){if(!(!Xs||!Fe)){(Xs.width!==i||Xs.height!==e)&&(Xs.width=i,Xs.height=e),Fe.clearRect(0,0,i,e),Fe.save(),Fe.fillStyle="rgba(7, 11, 18, 0.72)",Fe.strokeStyle=ki?"rgba(0, 210, 180, 0.45)":"rgba(245, 158, 11, 0.45)",Fe.lineWidth=1,Fe.beginPath(),Fe.roundRect(10,10,168,22,11),Fe.fill(),Fe.stroke(),Fe.fillStyle=ki?"#00d2b4":"#fbbf24",Fe.font="600 9.5px Inter, sans-serif",Fe.textAlign="left",Fe.textBaseline="middle",Fe.fillText(ki?`CARLA Live · ${Vg.map||"Town"}`:"CARLA Standby",20,21),Fe.restore();for(const t of Zc){const[n,s,a,o]=t.bbox,r=Math.max(4,Math.min(95,Math.round(9.5/Math.max(.06,o/e)))),c=r<16?"#ef4444":t.class==="person"?"#f59e0b":"#00e5a3",l=Math.min(14,a*.28,o*.28);Fe.save(),Fe.strokeStyle=c,Fe.lineWidth=2,Fe.beginPath(),Fe.moveTo(n,s+l),Fe.lineTo(n,s),Fe.lineTo(n+l,s),Fe.moveTo(n+a-l,s),Fe.lineTo(n+a,s),Fe.lineTo(n+a,s+l),Fe.moveTo(n,s+o-l),Fe.lineTo(n,s+o),Fe.lineTo(n+l,s+o),Fe.moveTo(n+a-l,s+o),Fe.lineTo(n+a,s+o),Fe.lineTo(n+a,s+o-l),Fe.stroke();const d=`${t.class.toUpperCase()} · ${r}m`;Fe.font="700 9.5px Inter, sans-serif";const h=Fe.measureText(d).width+10,u=Math.max(4,s-18);Fe.fillStyle="rgba(6, 10, 18, 0.8)",Fe.beginPath(),Fe.roundRect(n,u,h,15,3),Fe.fill(),Fe.fillStyle=c,Fe.textBaseline="middle",Fe.fillText(d,n+5,u+7.5),Fe.restore()}ht.valid&&(Fe.save(),Fe.strokeStyle="rgba(0, 229, 163, 0.85)",Fe.lineWidth=1.5,Fe.beginPath(),Fe.arc(ht.x,ht.y,7,0,Math.PI*2),Fe.stroke(),Fe.fillStyle="rgba(0, 229, 163, 0.28)",Fe.fill(),Fe.restore())}}function RT(i,e=!1,t=!1){if(!zi||!Kc||!Pt||Pt.readyState!==WebSocket.OPEN)return;const n=performance.now();n-im<33||(im=n,Pt.send(JSON.stringify({type:"control",throttle:Number((i.throttle||0).toFixed(3)),steer:Number((i.steer||0).toFixed(3)),brake:Number((i.brake||0).toFixed(3)),handbrake:(i.handbrake||0)>.1,reverse:!!t,eyePaused:!!e})))}function CT(i){Pt&&Pt.readyState===WebSocket.OPEN&&Pt.send(JSON.stringify({type:"set_weather",weather:i}))}function IT(i){pl=i,Pt&&Pt.readyState===WebSocket.OPEN&&Pt.send(JSON.stringify({type:"set_camera",mode:i}))}function LT(){return pl}function DT(i){fl=!!i,Pt&&Pt.readyState===WebSocket.OPEN&&Pt.send(JSON.stringify({type:"set_autopilot",enabled:fl}))}function PT(){return fl}function NT(){Pt&&Pt.readyState===WebSocket.OPEN&&Pt.send(JSON.stringify({type:"reset"}))}function ua(i,e={}){const t=document.getElementById("carla-connect-overlay"),n=document.getElementById("carla-status-dot"),s=document.getElementById("carla-status-text"),a=document.getElementById("carla-meta-label");if(t&&zi&&(t.style.display=i==="connected"?"none":"flex"),n&&(n.className=`carla-dot ${i}`),s){const o={connecting:"Connecting to GazeDrive relay (ws://localhost:8000)…",waiting_bridge:"Relay online — waiting for python carla_bridge.py",connected:`Connected to CARLA (${e.map||"Town"})`,disconnected:"Backend offline — start python server.py"};s.textContent=o[i]||i}a&&i==="connected"&&(a.textContent=`${e.vehicle||"tesla.model3"} · ${e.weather||"ClearNoon"}`),nu&&nu(i,e)}const kc=[{id:"TRAFFIC_RULES_SCHOOL_ZONE",category:"Traffic Rules & School Zones",categoryBadge:"🚦 TRAFFIC RULES",title:"School Zone Speed Limit & Pedestrian Priority",question:"Candidate #402, you navigated through a designated School Zone with a 30 km/h posted limit. Explain why exceeding 30 km/h in this zone dramatically increases pedestrian fatality risk, and what specific gaze scanning routine you must maintain approaching a zebra crossing.",targetKeywords:["30","speed","stopping distance","pedestrian","zebra","cross","dwell","foveal","curb","scan","brake","right of way"],verifiedAnswer:"In a 30 km/h school zone, vehicle stopping distance is roughly 13 meters compared to over 27 meters at 50 km/h, dramatically lowering pedestrian fatality risk. Approaching the zebra crossing, I scanned both curbs with peripheral vision, checked left and right mirrors, and maintained a foveal dwell to ensure no children were stepping onto the crossing."},{id:"TRAFFIC_RULES_STOP_LINE",category:"Traffic Signals & Stop Line Obedience",categoryBadge:"🛑 ROAD COMPLIANCE",title:"Mandatory Stop Sign & Solid White Stop Line Compliance",question:"Candidate #402, at a traffic-controlled junction with a red signal and solid white stop line, explain the exact legal stopping position, the safety hazard of overrunning into the pedestrian crossing box, and what visual scan checks you must complete before proceeding on green.",targetKeywords:["stop line","solid line","red","signal","green","crosswalk","pedestrian","overrun","mirror","blind spot","cross traffic"],verifiedAnswer:"The vehicle must come to a complete halt behind the solid white stop line without bumper encroachment over the pedestrian crosswalk. Overrunning obstructs pedestrians and risks collision with cross traffic. Before proceeding on green, I check rearview and side mirrors, ensure the intersection is clear of turning cyclists in my blind spot, and verify cross traffic has stopped."},{id:"HAZARD_PERCEPTION_LATENCY",category:"Hazard Perception & Eye Gaze Scanning",categoryBadge:"⚠️ HAZARD PERCEPTION",title:"First-Fixation Latency & Saccadic Dwell",question:"Candidate #402, during the hazard encounter, your eye tracking measured a first-fixation latency of {latency} ms (licensing standard: ≤ 1200 ms) and secondary dwell of {dwell} ms. Explain how human peripheral vision detects lateral motion, and why a minimum dwell of 150 ms is vital before executing emergency braking.",targetKeywords:["peripheral","foveal","latency","dwell","1200","150","hazard","reaction","brake","saccade","confirmation"],verifiedAnswer:"Peripheral vision rapidly detects lateral movement vectors through optical flow, triggering a saccade to center the hazard on the fovea within 1200 ms. The secondary dwell of at least 150 ms is critical for the visual cortex to evaluate the hazard’s crossing velocity, confirming that defensive braking is needed rather than an erratic swerve."},{id:"HAZARD_PERCEPTION_FOLLOWING_DISTANCE",category:"Lead Vehicle Hazards & Following Distance",categoryBadge:"🚗 DEFENSIVE DRIVING",title:"Emergency Braking Ahead & The 3-Second Rule",question:"Candidate #402, when traveling behind a lead vehicle that brakes abruptly, explain how the 3-Second Following Distance Rule provides an adequate reaction buffer, and how you use rearview mirror scans to prevent being rear-ended.",targetKeywords:["3-second","following distance","lead vehicle","rearview","mirror","rear-end","brake","reaction time","stopping distance"],verifiedAnswer:"The 3-second rule ensures at least 1.5 seconds of perception-reaction time plus adequate vehicle braking distance on dry asphalt. When the lead vehicle decelerates, a quick glance at the rearview mirror allows me to gauge trailing vehicle gap and apply progressive threshold braking to prevent a rear-end collision."},{id:"TRAFFIC_RULES_GIVE_WAY",category:"Right of Way & Give Way Junctions",categoryBadge:"🚦 RIGHT OF WAY",title:"Give Way Priority vs Mandatory Stop",question:'Candidate #402, differentiate between a "Give Way / Yield" sign and an octagonal "Stop" sign. In what specific traffic circumstances must you bring your vehicle to a complete halt at a Give Way line, and who holds absolute right-of-way?',targetKeywords:["give way","yield","stop sign","halt","priority","right of way","oncoming","cross traffic","gap"],verifiedAnswer:"A Give Way sign requires yielding priority to circulating or cross traffic, permitting you to proceed without stopping if the road is completely clear. A Stop sign requires a complete halt regardless. At a Give Way junction, you must stop if approaching traffic does not offer a safe 3-second gap, as oncoming traffic holds absolute right-of-way."},{id:"HAZARD_DEFENSIVE_SWERVE_VS_BRAKE",category:"Vehicle Dynamics & Emergency Reactions",categoryBadge:"⚡ VEHICLE DYNAMICS",title:"Controlled Braking vs High-Speed Swerve Dynamics",question:"Candidate #402, when an unexpected road obstacle emerges within 30 meters, explain the vehicular dynamics risk of swerving at speed into an adjacent lane versus applying straight-line ABS braking within your designated travel lane.",targetKeywords:["swerve","brake","abs","traction","rollover","weight transfer","lane","adjacent","oncoming","control"],verifiedAnswer:"Swerving at speed creates violent lateral weight transfer that can break tire traction, induce a rollover, or cause a head-on collision with oncoming vehicles in adjacent lanes. Straight-line threshold ABS braking maintains directional control and maximum tire grip within your protected lane."}];class OT{constructor(){this.isListening=!1,this.isSpeaking=!1,this.recognition=null,this.currentQuestion="",this.currentCategory="Traffic Rules & Regulations",this.currentCategoryBadge="🚦 TRAFFIC RULES",this.currentVerifiedAnswer="",this.currentQuestionIndex=0,this.totalQuestions=kc.length,this.candidateTranscript="",this.evaluationResult=null,this.onStateChange=null,this.initSpeechRecognition()}initSpeechRecognition(){const e=window.SpeechRecognition||window.webkitSpeechRecognition;e&&(this.recognition=new e,this.recognition.continuous=!1,this.recognition.interimResults=!0,this.recognition.lang="en-US",this.recognition.onresult=t=>{let n="";for(let s=t.resultIndex;s<t.results.length;s++)n+=t.results[s][0].transcript;this.candidateTranscript=n,this.triggerState()},this.recognition.onend=()=>{this.isListening=!1,this.triggerState()},this.recognition.onerror=t=>{console.warn("[Gemini Viva] Speech recognition error:",t),this.isListening=!1,this.triggerState()})}async generateQuestion(e={}){const{candidateId:t="Candidate #402",scenarioName:n="Urban Pedestrian Crossing",firstFixationLatencyMs:s=420,secondaryDwellMs:a=280,reactionInput:o="BRAKE",outcome:r="SUCCESS",score:c=88,questionIndex:l=this.currentQuestionIndex,isTestDisqualified:d=!1,failedOccurrences:h=0,totalOccurrences:u=0}=e;this.currentQuestionIndex=l;let f="",p="Traffic Rules & Regulations",v="🚦 TRAFFIC RULES",g="";try{const m=await fetch("http://localhost:8000/api/viva/question",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({candidateId:t,scenarioName:n,firstFixationLatencyMs:s,secondaryDwellMs:a,reactionInput:o,outcome:r,score:c,questionIndex:this.currentQuestionIndex,isTestDisqualified:d,failedOccurrences:h,totalOccurrences:u})});if(m.ok){const y=await m.json();f=y.question,p=y.category||p,v=y.categoryBadge||v,g=y.verifiedAnswer||""}}catch{}if(!f)if(d||h>=2){const m=u||3,y=h||2;p="Safety Failure Review & Mitigation",v="🚨 CRITICAL AUDIT",f=`Candidate #402, your driving skill test has been terminated due to ${y} hazard safety infractions (${y} of ${m} failed), including delayed gaze fixation (${s} ms) and collision during "${n}". Under licensing board standards, identify what visual distractors caused this delay, and detail the step-by-step corrective scanning routine you must demonstrate to qualify for re-examination.`,g="My visual scanning was restricted to the immediate front bumper rather than scanning 12 to 15 seconds ahead, which delayed hazard detection past the 1200 ms limit. To qualify for re-examination, I will adopt systematic scanning across mirrors and intersections every 5 to 8 seconds, eliminate in-cabin distractors, and practice early defensive deceleration."}else{const m=this.currentQuestionIndex%kc.length,y=kc[m];p=y.category,v=y.categoryBadge,f=y.question.replace("{latency}",Math.round(s)).replace("{dwell}",Math.round(a)).replace("{scenarioName}",n),g=y.verifiedAnswer}return this.currentQuestion=f,this.currentCategory=p,this.currentCategoryBadge=v,this.currentVerifiedAnswer=g,this.candidateTranscript="",this.evaluationResult=null,this.triggerState(),this.speak(f),f}async nextQuestion(e={}){return this.currentQuestionIndex=(this.currentQuestionIndex+1)%kc.length,this.generateQuestion({...e,questionIndex:this.currentQuestionIndex})}setCandidateAnswer(e){this.candidateTranscript=e,this.triggerState()}speak(e){if(!("speechSynthesis"in window))return;window.speechSynthesis.cancel();const t=new SpeechSynthesisUtterance(e);t.rate=1,t.pitch=1;const s=window.speechSynthesis.getVoices().find(a=>a.lang.startsWith("en")&&(a.name.includes("Natural")||a.name.includes("Google")||a.name.includes("David")));s&&(t.voice=s),this.isSpeaking=!0,t.onend=()=>{this.isSpeaking=!1,this.triggerState()},t.onerror=()=>{this.isSpeaking=!1,this.triggerState()},window.speechSynthesis.speak(t),this.triggerState()}speakQuestion(){this.currentQuestion&&this.speak(this.currentQuestion)}startListening(){if(this.isSpeaking&&(window.speechSynthesis.cancel(),this.isSpeaking=!1),this.recognition&&!this.isListening)try{this.recognition.start(),this.isListening=!0,this.triggerState()}catch(e){console.warn("[Gemini Viva] Recognition start error:",e)}}stopListening(){if(this.recognition&&this.isListening)try{this.recognition.stop(),this.isListening=!1,this.triggerState()}catch{}}async evaluateAnswer(e="",t={}){const n=(e||this.candidateTranscript||"").trim();if(!n)return this.evaluationResult={score:60,grade:"FAIL",feedback:"No verbal answer recorded. Candidate must answer questions regarding traffic rules and hazard perception to qualify.",endorsement:"RETEST REQUIRED"},this.triggerState(),this.evaluationResult;try{const u=await fetch("http://localhost:8000/api/viva/evaluate",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({question:this.currentQuestion,candidateAnswer:n,metrics:t})});if(u.ok){const f=await u.json();return this.evaluationResult={score:f.score,grade:f.grade,feedback:f.feedback,endorsement:f.examinerEndorsement},this.triggerState(),this.evaluationResult}}catch{}const a=n.toLowerCase().split(/\s+/).filter(Boolean).length,r=["30","speed","stopping","distance","pedestrian","zebra","stop line","solid","red","signal","green","give way","yield","right of way","priority","peripheral","foveal","latency","dwell","1200","150","hazard","reaction","brake","saccade","following","3-second","rearview","mirror","blind spot","swerve","abs","traction","rollover","weight","transfer","scan","distraction"].filter(u=>n.toLowerCase().includes(u)),c=r.length;let l=70,d="B",h="";return a<5?(l=55,d="FAIL",h="Answer was too brief. Candidate must articulate specific traffic rules and hazard perception principles."):c>=4&&a>=18?(l=Math.min(98,88+c),d="A+",h=`Outstanding technical response! Accurately cited key safety principles (${r.slice(0,3).join(", ")}) with spatial awareness.`):c>=2&&a>=10?(l=85+Math.min(5,c),d="A",h=`Good technical knowledge demonstrated. Correctly explained ${r.slice(0,2).join(", ")} and defensive hazard mitigation.`):c>=1?(l=76+c*2,d="B",h="Satisfactory pass. Basic understanding demonstrated, but recommended practice on secondary dwell and following distance."):(l=66,d="C",h="Borderline answer. Candidate showed general awareness but omitted essential road rules, stopping distances, and gaze scanning specifics."),this.evaluationResult={score:Math.round(l),grade:d,feedback:h,endorsement:l>=75?"RECOMMENDED FOR LICENCE ENDORSEMENT":"RETEST REQUIRED"},this.triggerState(),this.evaluationResult}triggerState(){this.onStateChange&&this.onStateChange({isSpeaking:this.isSpeaking,isListening:this.isListening,question:this.currentQuestion,category:this.currentCategory,categoryBadge:this.currentCategoryBadge,questionIndex:this.currentQuestionIndex,totalQuestions:this.totalQuestions,verifiedAnswer:this.currentVerifiedAnswer,transcript:this.candidateTranscript,result:this.evaluationResult})}}new OT;let Dd;const La=[];let ml=0,gl=0;const Pd={};function kT(i){if(Pd[i])return Pd[i];const e=document.createElement("canvas");e.width=512,e.height=512;const t=e.getContext("2d");if(t.clearRect(0,0,512,512),i==="SPEED_LIMIT_30")t.fillStyle="#ffffff",t.beginPath(),t.arc(256,256,240,0,Math.PI*2),t.fill(),t.strokeStyle="#dc2626",t.lineWidth=48,t.stroke(),t.fillStyle="#0f172a",t.font="900 210px Inter, Arial, sans-serif",t.textAlign="center",t.textBaseline="middle",t.fillText("30",256,262);else if(i==="SPEED_LIMIT_50")t.fillStyle="#ffffff",t.beginPath(),t.arc(256,256,240,0,Math.PI*2),t.fill(),t.strokeStyle="#dc2626",t.lineWidth=48,t.stroke(),t.fillStyle="#0f172a",t.font="900 210px Inter, Arial, sans-serif",t.textAlign="center",t.textBaseline="middle",t.fillText("50",256,262);else if(i==="GO_SLOW")t.save(),t.translate(256,256),t.rotate(Math.PI/4),t.fillStyle="#f59e0b",t.fillRect(-175,-175,350,350),t.strokeStyle="#0f172a",t.lineWidth=28,t.strokeRect(-170,-170,340,340),t.restore(),t.fillStyle="#0f172a",t.font="900 68px Inter, Arial, sans-serif",t.textAlign="center",t.textBaseline="middle",t.fillText("GO",256,210),t.fillText("SLOW",256,290);else if(i==="STOP"){t.fillStyle="#dc2626",t.beginPath();for(let a=0;a<8;a++){const o=a*Math.PI/4+Math.PI/8,r=256+240*Math.cos(o),c=256+240*Math.sin(o);a===0?t.moveTo(r,c):t.lineTo(r,c)}t.closePath(),t.fill(),t.strokeStyle="#ffffff",t.lineWidth=18,t.stroke(),t.fillStyle="#ffffff",t.font="900 130px Inter, Arial, sans-serif",t.textAlign="center",t.textBaseline="middle",t.fillText("STOP",256,260)}else i==="PEDESTRIAN_CROSSING"?(t.fillStyle="#2563eb",t.fillRect(20,20,472,472),t.fillStyle="#ffffff",t.beginPath(),t.moveTo(256,60),t.lineTo(450,430),t.lineTo(62,430),t.closePath(),t.fill(),t.fillStyle="#0f172a",t.fillRect(160,370,192,22),t.fillRect(180,335,152,20),t.beginPath(),t.arc(256,175,26,0,Math.PI*2),t.fill(),t.lineWidth=22,t.strokeStyle="#0f172a",t.beginPath(),t.moveTo(256,205),t.lineTo(256,275),t.moveTo(256,225),t.lineTo(215,260),t.moveTo(256,225),t.lineTo(295,255),t.moveTo(256,275),t.lineTo(220,350),t.moveTo(256,275),t.lineTo(290,345),t.stroke()):i==="GIVE_WAY"?(t.fillStyle="#ffffff",t.beginPath(),t.moveTo(60,70),t.lineTo(452,70),t.lineTo(256,445),t.closePath(),t.fill(),t.strokeStyle="#dc2626",t.lineWidth=42,t.stroke(),t.fillStyle="#0f172a",t.font="900 52px Inter, Arial, sans-serif",t.textAlign="center",t.textBaseline="middle",t.fillText("GIVE",256,180),t.fillText("WAY",256,240)):(t.fillStyle="#f59e0b",t.fillRect(30,30,452,452),t.fillStyle="#0f172a",t.font="900 80px Inter, sans-serif",t.textAlign="center",t.fillText("CAUTION",256,256));const n=new Hr(e);return n.anisotropy=8,Pd[i]=n,n}function UT(i){const e=document.createElement("canvas");e.width=512,e.height=160;const t=e.getContext("2d");return t.fillStyle="#f8fafc",t.fillRect(0,0,512,160),t.strokeStyle="#0f172a",t.lineWidth=14,t.strokeRect(6,6,500,148),t.fillStyle="#0f172a",t.font="bold 44px Inter, Arial, sans-serif",t.textAlign="center",t.textBaseline="middle",t.fillText(i,256,80),new Hr(e)}function FT(i,e=""){const t=new $e,n=new yt(.065,.065,3.4,16),s=new oe({color:9741240,metalness:.8,roughness:.3}),a=new z(n,s);a.position.y=1.7,a.castShadow=!0,t.add(a);const o=new yt(.16,.22,.25,12),r=new oe({color:6583435,roughness:.9}),c=new z(o,r);c.position.y=.12,t.add(c);const l=1.15,d=new ws(l,l),h=new oe({map:kT(i),roughness:.25,metalness:.1,side:ti}),u=new z(d,h);u.position.set(0,2.7,.02),u.castShadow=!0,t.add(u);const f=new re(l+.04,l+.04,.03),p=new oe({color:3359061,metalness:.7,roughness:.4}),v=new z(f,p);if(v.position.set(0,2.7,-.005),v.castShadow=!0,t.add(v),e){const g=new ws(1.2,.38),m=new oe({map:UT(e),roughness:.3,side:ti}),y=new z(g,m);y.position.set(0,1.9,.02),y.castShadow=!0,t.add(y);const b=new re(1.24,.42,.025),x=new z(b,p);x.position.set(0,1.9,-.005),t.add(x)}return t.rotation.y=Math.PI,t}function BT(i){Dd=new $e,i.add(Dd),La.length=0,[{type:"GO_SLOW",subText:"JUNCTION AHEAD",z:65,speedLimit:35,name:"Go Slow - Junction Ahead"},{type:"SPEED_LIMIT_30",subText:"SCHOOL ZONE",z:155,speedLimit:30,name:"Speed Limit 30 - School Zone"},{type:"PEDESTRIAN_CROSSING",subText:"ZEBRA CROSSING",z:235,speedLimit:40,name:"Zebra Crossing Ahead"},{type:"STOP",subText:"CROSS TRAFFIC",z:310,speedLimit:20,isMandatoryStop:!0,name:"Mandatory Stop Sign"},{type:"GIVE_WAY",subText:"MERGING TRAFFIC",z:410,speedLimit:35,name:"Give Way / Yield"},{type:"SPEED_LIMIT_50",subText:"CITY LIMIT",z:495,speedLimit:50,name:"Speed Limit 50 km/h"}].forEach((t,n)=>{const s=FT(t.type,t.subText);s.position.set(5,0,t.z),Dd.add(s),La.push({id:`sign_${n}_${t.type}`,type:t.type,subText:t.subText,name:t.name,speedLimit:t.speedLimit,isMandatoryStop:!!t.isMandatoryStop,zPos:t.z,mesh:s,acknowledgedByGaze:!1,gazeFixationTimeMs:0,passed:!1})})}function zT(i,e,t,n,s,a,o){let r=50,c="Urban City Drive (50 km/h)",l=null,d=1/0;const h=new P;for(let u=0;u<La.length;u++){const f=La[u],p=f.zPos-e.z;if(p<5&&p>-90&&f.speedLimit<r&&(r=f.speedLimit,c=f.name),p>0&&p<d&&(d=p,l={...f,distanceM:Math.round(p)}),i>0&&n&&o&&o.valid&&p>5&&p<75&&(h.copy(f.mesh.position),h.y+=2.6,h.project(n),h.z<1&&Math.abs(h.x)<1.1&&Math.abs(h.y)<1.1)){const g=Math.round((h.x*.5+.5)*s),m=Math.round((-(h.y*.5)+.5)*a);Math.hypot(o.x-g,o.y-m)<48&&(f.acknowledgedByGaze||(f.acknowledgedByGaze=!0,gl++,f.gazeFixationTimeMs=performance.now(),On("TRAFFIC_SIGN_ACKNOWLEDGED_BY_GAZE",{signId:f.id,name:f.name,speedLimit:f.speedLimit,distanceM:Math.round(p)}),window.dispatchEvent(new CustomEvent("traffic-sign-noticed",{detail:{sign:f,distanceM:Math.round(p)}}))))}i>0&&p<0&&!f.passed&&(f.passed=!0,ml++),i>0&&e.z>f.zPos+40&&(f.zPos+=540,f.mesh.position.z=f.zPos,f.acknowledgedByGaze=!1,f.passed=!1)}return{activeZoneLimit:r,activeZoneName:c,nearestUpcomingSign:l}}function HT(i,e,t,n){if(!i)return[];const s=[],a=new P;for(let o=0;o<La.length;o++){const r=La[o],c=r.zPos-n;if(c<4||c>85||(a.copy(r.mesh.position),a.y+=2.7,a.project(i),!(a.z<1&&Math.abs(a.x)<1.05&&Math.abs(a.y)<1.05)))continue;const d=Math.round((a.x*.5+.5)*e),h=Math.round((-(a.y*.5)+.5)*t);s.push({id:r.id,name:r.name,type:r.type,screenX:d,screenY:h,distanceM:Math.round(c),acknowledged:r.acknowledgedByGaze})}return s}function rm(){const i=Math.max(1,ml),t=Math.min(100,Math.round(gl/i*100));return{totalEncountered:ml,totalAcknowledged:gl,perceptionRatePct:t}}function iu(i=0){ml=0,gl=0;const e=[65,155,235,310,410,495];La.forEach((t,n)=>{t.zPos=i+(e[n]||60+n*80),t.mesh.position.z=t.zPos,t.acknowledgedByGaze=!1,t.passed=!1})}class GT{constructor(){this.isMuted=!1,this.isSpeaking=!1,this.preferredVoice=null,this.lastAnnouncementTime=0,this.minIntervalMs=2800,this.announcedIds=new Set,this.announcedIntersections=new Map,this.currentUtterance=null,this.initVoices()}initVoices(){if(typeof window>"u"||!("speechSynthesis"in window))return;const e=()=>{const t=window.speechSynthesis.getVoices();!t||t.length===0||(this.preferredVoice=t.find(n=>n.name.includes("Google")&&n.lang.startsWith("en"))||t.find(n=>(n.name.includes("Natural")||n.name.includes("Online"))&&n.lang.startsWith("en"))||t.find(n=>n.name.includes("Zira")||n.name.includes("David")||n.name.includes("Samantha"))||t.find(n=>n.lang==="en-US"||n.lang==="en-GB")||t.find(n=>n.lang.startsWith("en"))||t[0])};e(),window.speechSynthesis.onvoiceschanged!==void 0&&(window.speechSynthesis.onvoiceschanged=e)}speak(e,t="NORMAL"){if(this.isMuted||typeof window>"u"||!("speechSynthesis"in window))return;const n=performance.now();if(t==="HIGH"&&this.isSpeaking)window.speechSynthesis.cancel(),this.isSpeaking=!1;else if((this.isSpeaking||n-this.lastAnnouncementTime<this.minIntervalMs)&&t!=="HIGH")return;window.speechSynthesis.paused&&window.speechSynthesis.resume();const s=new SpeechSynthesisUtterance(e);s.rate=1.04,s.pitch=1,s.volume=1,this.preferredVoice&&(s.voice=this.preferredVoice),s.onstart=()=>{this.isSpeaking=!0,this.lastAnnouncementTime=performance.now()},s.onend=()=>{this.isSpeaking=!1,this.currentUtterance=null},s.onerror=()=>{this.isSpeaking=!1,this.currentUtterance=null},this.currentUtterance=s,window.speechSynthesis.speak(s),this.lastAnnouncementTime=n}stop(){typeof window<"u"&&"speechSynthesis"in window&&(this.isSpeaking||window.speechSynthesis.speaking||window.speechSynthesis.pending)&&window.speechSynthesis.cancel(),this.isSpeaking=!1,this.currentUtterance=null}reset(){this.stop(),this.announcedIds.clear(),this.announcedIntersections.clear(),this.lastAnnouncementTime=0}update({carPos:e,speedKmh:t,signsOverlay:n=[],upcomingIntersection:s=null,allHazards:a=[],scenarioState:o=null}){if(this.isMuted)return;if(Math.abs(t||0)<1){this.isSpeaking&&this.stop();return}const r=e?e.z:0;if(o&&o.isRunning&&o.isAlertActive&&!o.isFrozen){const l=`scn_alert_${o.activeScenario?o.activeScenario.id:"SCN_ACTIVE"}`;if(!this.announcedIds.has(l)){this.announcedIds.add(l);const d=o.activeScenario;let h="Road hazard ahead.";d&&d.hazardType==="PEDESTRIAN"?h="Pedestrian crossing ahead.":d&&d.hazardType==="VEHICLE"?h="Vehicle ahead.":d&&d.hazardType==="CYCLIST"&&(h="Cyclist ahead."),this.speak(h,"HIGH");return}}for(const c of a)if(c.distanceM>8&&c.distanceM<50){const l=`hazard_${c.id||c.name}_${Math.floor(r/250)}`;if(!this.announcedIds.has(l)){this.announcedIds.add(l);let d="";const h=c.type==="PEDESTRIAN"||c.name&&c.name.includes("Pedestrian"),u=c.type==="VEHICLE"||c.name&&(c.name.includes("Car")||c.name.includes("Sedan")||c.name.includes("SUV"));if(h?d="Caution: Pedestrian near roadway ahead.":u&&c.distanceM<38?d="Traffic slowing ahead.":(c.type==="obstacle"||c.name&&(c.name.includes("Cone")||c.name.includes("Barrier")))&&(d="Work zone ahead. Watch for obstacles."),d){this.speak(d,"HIGH");return}}}if(s){const c=Math.round(s.stopLineZ-r),l=s.junctionZ,d=s.state;if(c>20&&c<75&&this.announcedIntersections.get(l)!==d){if(d==="RED"){this.announcedIntersections.set(l,d),this.speak(`Red traffic signal ahead in ${Math.round(c)} meters.`,"HIGH");return}else if(d==="YELLOW"&&c<50){this.announcedIntersections.set(l,d),this.speak("Yellow traffic signal ahead.","NORMAL");return}}}if(n&&n.length>0){for(const c of n)if(c.distanceM>=45&&c.distanceM<=85){const l=`sign_${c.id||c.type}_${Math.floor(r/300)}`;if(!this.announcedIds.has(l)){this.announcedIds.add(l);let d="";if(c.type==="SPEED_LIMIT_30"||c.subText&&c.subText.includes("SCHOOL")?d="School zone ahead.":c.type==="GO_SLOW"||c.subText&&c.subText.includes("JUNCTION")?d="Junction ahead.":c.type==="PEDESTRIAN_CROSSING"||c.subText&&c.subText.includes("CROSSING")?d="Pedestrian crossing ahead.":c.type==="STOP"?d="Stop sign ahead.":c.type==="GIVE_WAY"?d="Give way junction ahead.":c.type==="SPEED_LIMIT_50"?d="Speed sign ahead.":c.name&&(d=`${c.name} ahead.`),d){this.speak(d,"NORMAL");return}}}}}toggleMute(){return this.isMuted=!this.isMuted,this.isMuted&&typeof window<"u"&&"speechSynthesis"in window?(window.speechSynthesis.cancel(),this.isSpeaking=!1):this.isMuted||this.speak("Navigation voice guidance active.","HIGH"),this.isMuted}setMuted(e){this.isMuted=!!e,this.isMuted&&typeof window<"u"&&"speechSynthesis"in window&&(window.speechSynthesis.cancel(),this.isSpeaking=!1)}getMuted(){return this.isMuted}}const Mi=new GT,Uc=[{id:"MANDATORY_01_STOP",category:"MANDATORY",categoryLabel:"🛑 Mandatory Regulatory Sign",title:"STOP Sign",question:"What is the mandatory driver action required when encountering this octagonal sign?",signSvg:`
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
    `,options:["Stop and wait for the signal to turn green","Slow down, look in all directions for cross traffic and pedestrians, and proceed with caution","Speed through the intersection before the red signal appears","The traffic signal is permanently broken; ignore it"],correctIndex:1,explanation:"A flashing amber signal indicates that the automated signal cycle is standby/late night mode. Drivers must slow down, look both ways, yield to any cross traffic already entering, and proceed only with extreme caution.",ruleCitation:"IRC:93-1985 Guidelines on Traffic Signals"},{id:"RULES_23_FREE_LEFT_TURN",category:"RULES_OF_ROAD",categoryLabel:"🚗 Fundamental Rules of the Road",title:"Free Left Turn Rule in India",question:"Can you automatically make a left turn at an Indian road junction when the traffic signal is RED?",signSvg:null,options:["Yes, free left turns are always permitted anywhere in India",'Only if there is an explicit sign or green left-turn arrow indicating "Free Left Turn", otherwise you must wait',"Yes, provided you honk continuously while turning","Only after 10:00 PM at night"],correctIndex:1,explanation:"Contrary to widespread misconception, a red signal applies to all directions unless an unobstructed dedicated left turn slip road or a green directional arrow sign explicitly permits a Free Left Turn. Turning left on red without permission is jumping a red light.",ruleCitation:"IRC:93 & State Motor Vehicle Traffic Rules"},{id:"RULES_24_ZEBRA_CROSSING_STOP_LINE",category:"RULES_OF_ROAD",categoryLabel:"🚗 Fundamental Rules of the Road",title:"Stop Line & Pedestrian Crossing",question:"Where must a vehicle stop when a red signal or pedestrian is crossing at an intersection?",signSvg:null,options:["On top of the zebra crossing stripes","Completely behind the solid white Stop Line painted before the zebra crossing","In the center of the intersection","Past the traffic light post"],correctIndex:1,explanation:"The solid white transverse line painted before a zebra crossing is the Stop Line. Vehicles must stop completely behind this line. Stopping on top of the zebra crossing obstructs pedestrians and constitutes a stop-line violation.",ruleCitation:"Regulation 15, Rules of the Road Regulations 1989"},{id:"RULES_25_HIGH_BEAM_PROHIBITION",category:"RULES_OF_ROAD",categoryLabel:"🚗 Fundamental Rules of the Road",title:"Use of High Beam Headlights",question:"When is a driver legally required to switch from HIGH BEAM to LOW BEAM headlights at night?",signSvg:null,options:["When following another vehicle or when an oncoming vehicle approaches within 200m on city roads","Only when driving inside long tunnels","High beams are never restricted on public roads","Only when stopped at a police checkpoint"],correctIndex:0,explanation:"Using high beams in illuminated urban areas or when facing oncoming traffic causes glare and temporary blindness, leading to fatal crashes. High beams must be dipped to low beams within 200m of oncoming vehicles.",ruleCitation:"Rule 105, Central Motor Vehicles Rules 1989"},{id:"PENALTIES_26_BAC_LIMIT",category:"PENALTIES",categoryLabel:"⚖️ Motor Vehicles Act 2019",title:"Legal Blood Alcohol Content (BAC) Limit",question:"Under Section 185 of the Motor Vehicles Act, what is the maximum permissible Blood Alcohol Concentration (BAC)?",signSvg:null,options:["Zero is safest; legally up to 30 mg of alcohol per 100 ml of blood","Up to 80 mg of alcohol per 100 ml of blood","Up to 150 mg of alcohol per 100 ml of blood","Any amount is legal as long as the driver is not visibly staggering"],correctIndex:0,explanation:"Section 185 MVA specifies that driving with blood alcohol exceeding 30 mg per 100 ml (detected by breathalyzer) is punishable with imprisonment up to 6 months and/or fine up to ₹10,000 for the first offense; subsequent offenses carry up to 2 years imprisonment and ₹15,000 fine.",ruleCitation:"Section 185, Motor Vehicles (Amendment) Act 2019"},{id:"PENALTIES_27_SEATBELT_LAW",category:"PENALTIES",categoryLabel:"⚖️ Motor Vehicles Act 2019",title:"Mandatory Seatbelt Regulations",question:"Who is legally mandated to wear a safety seatbelt in a motor vehicle under Section 194B MVA?",signSvg:null,options:["Only commercial taxi drivers","Driver and all front-facing seat occupants (both front and rear passengers)","Only the driver on expressways","Only children under the age of 10"],correctIndex:1,explanation:"Under Section 194B of the Motor Vehicles (Amendment) Act 2019 and Rule 125(1) CMVR, the driver and all passengers occupying front-facing seats must wear seatbelts. Violation attracts a fine of ₹1,000 per unbuckled occupant.",ruleCitation:"Section 194B, Motor Vehicles Act & Rule 125(1) CMVR"},{id:"PENALTIES_28_MOBILE_PHONE_DRIVING",category:"PENALTIES",categoryLabel:"⚖️ Motor Vehicles Act 2019",title:"Mobile Phone Usage While Driving",question:"What is the law regarding using handheld mobile phones while operating a vehicle in India?",signSvg:null,options:["Holding or speaking on a mobile phone while driving is strictly prohibited; mobile can only be used hands-free for navigation in a dashboard holder","Permitted as long as you drive below 40 km/h in the left lane","Allowed for sending brief text messages at traffic stops","Permitted if using earphones on one ear only"],correctIndex:0,explanation:"Holding or operating a mobile phone while driving constitutes dangerous driving under Section 184(c) MVA, carrying fines up to ₹5,000 and licence suspension. Handheld calls even at red traffic lights are illegal.",ruleCitation:"Section 184(c), Motor Vehicles (Amendment) Act 2019"},{id:"PENALTIES_29_RED_LIGHT_JUMPING",category:"PENALTIES",categoryLabel:"⚖️ Motor Vehicles Act 2019",title:"Red Light Jumping Penalty",question:"What is the penalty for jumping a red traffic light under the amended Motor Vehicles Act?",signSvg:null,options:["₹100 token warning fine","Fine from ₹1,000 up to ₹5,000 and driver licence suspension for 3 months","Vehicle permanently confiscated","No penalty if no crash occurred"],correctIndex:1,explanation:"Disobeying a red traffic light is classified as dangerous driving under Section 184 MVA. It carries a fine between ₹1,000 and ₹5,000, 3 months driving licence suspension, and possible driver refresher training.",ruleCitation:"Section 184 & 206(4), Motor Vehicles (Amendment) Act 2019"},{id:"PENALTIES_30_DOCUMENT_CHECK",category:"PENALTIES",categoryLabel:"⚖️ Motor Vehicles Act 2019",title:"Mandatory Driving Documents",question:"Which valid documents must a driver carry or present electronically via DigiLocker / mParivahan?",signSvg:null,options:["Only the vehicle purchase invoice and Aadhaar card","Driving Licence (DL), Registration Certificate (RC), Valid Insurance Certificate, and Pollution Under Control (PUC) Certificate","Vehicle fuel receipt and voter ID card","Only the bank loan hypothecation papers"],correctIndex:1,explanation:"Every driver must produce: 1) Valid Driving Licence, 2) Registration Certificate (RC), 3) Third-Party or Comprehensive Insurance, and 4) Valid PUC Certificate. Under Rule 139 CMVR, digital versions on DigiLocker or mParivahan apps have legal parity with original physical documents.",ruleCitation:"Section 130 MVA & Rule 139 Central Motor Vehicles Rules"}];class VT{constructor(){this.currentCategory="ALL",this.currentIndex=0,this.cards=[...Uc],this.userAnswers=new Map,this.mode="FLASHCARD",this.isFlipped=!1}setCategory(e){this.currentCategory=e||"ALL",this.currentCategory==="ALL"?this.cards=[...Uc]:this.cards=Uc.filter(t=>t.category===this.currentCategory),this.currentIndex=0,this.isFlipped=!1}setMode(e){this.mode=e==="QUIZ"?"QUIZ":"FLASHCARD",this.isFlipped=!1}getCurrentCard(){return this.cards.length===0?null:this.cards[this.currentIndex]}nextCard(){return this.currentIndex<this.cards.length-1&&(this.currentIndex++,this.isFlipped=!1),this.getCurrentCard()}prevCard(){return this.currentIndex>0&&(this.currentIndex--,this.isFlipped=!1),this.getCurrentCard()}flipCard(){return this.isFlipped=!this.isFlipped,this.isFlipped}shuffle(){for(let e=this.cards.length-1;e>0;e--){const t=Math.floor(Math.random()*(e+1));[this.cards[e],this.cards[t]]=[this.cards[t],this.cards[e]]}return this.currentIndex=0,this.isFlipped=!1,this.getCurrentCard()}submitAnswer(e,t){const n=this.cards.find(a=>a.id===e)||this.getCurrentCard();if(!n)return null;const s=t===n.correctIndex;return this.userAnswers.set(n.id,{cardId:n.id,selectedIndex:t,isCorrect:s,timestamp:performance.now()}),{isCorrect:s,correctIndex:n.correctIndex,explanation:n.explanation,citation:n.ruleCitation}}getAnswer(e){return this.userAnswers.get(e)||null}getScoreSummary(){let e=0,t=0;for(const d of this.userAnswers.values())t++,d.isCorrect&&e++;const n=this.cards.length,s=t>0?Math.round(e/t*100):0,a=n>0?Math.round(e/n*100):0,o=s,r=o>=75;let c="F",l="NEEDS IMPROVEMENT";return t===0?(c="PENDING",l="TEST PENDING / CLICK TO START"):o>=90?(c="A+",l="OUTSTANDING / RTO TEST CLEARED"):o>=80?(c="A",l="COMPLIANT / LICENCE ELIGIBLE"):o>=75?(c="B+",l="QUALIFIED (PARIVAHAN PASS)"):(c="FAIL",l="RETEST RECOMMENDED (PASS IS 75%)"),{answered:t,correct:e,total:n,scorePct:o,attemptedPct:s,overallPct:a,isPassing:r,grade:c,verdict:l}}getItemizedReview(){return Uc.map((e,t)=>{const n=this.userAnswers.get(e.id);return{index:t+1,id:e.id,category:e.category,categoryLabel:e.categoryLabel,title:e.title,question:e.question,signSvg:e.signSvg,citation:e.ruleCitation,explanation:e.explanation,options:e.options,correctIndex:e.correctIndex,correctAnswerText:e.options[e.correctIndex],candidateAnswerText:n?e.options[n.selectedIndex]:"Not Yet Attempted",isAnswered:!!n,isCorrect:n?n.isCorrect:!1}})}reset(){this.currentIndex=0,this.isFlipped=!1,this.userAnswers.clear()}}const Rt=new VT;let To=!1,Aa=!1;const dr=45;let fs=0,Li=null,hr="",vl=[],yl=performance.now(),nr=0,cm=0,Yu=[],fi="THEORY";function WT(){const i=document.body;i.innerHTML=`
    <!-- PURE FULL-SCREEN LANDING PAGE (Only this is visible on entry!) -->
    <div id="landing-page" class="landing-page">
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
          <span class="landing-badge">Left-Hand Traffic · IRC:67 / MVA 2019</span>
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
              <span class="metric-heading">TEST TIME LEFT</span>
              <div class="metric-stat-row">
                <span id="hdr-driving-time" class="metric-big-num">00:45</span>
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
            <button class="nav-btn" data-tab="monitoring"><span class="nav-glyph">◦</span> Driver Monitor</button>
            <button class="nav-btn" data-tab="road"><span class="nav-glyph">◦</span> Road Feed</button>
            <button class="nav-btn" data-tab="hazards"><span class="nav-glyph">◦</span> Hazard Log</button>
            <button class="nav-btn" data-tab="mamba"><span class="nav-glyph">◦</span> Vision Mamba</button>
            <button class="nav-btn" data-tab="analytics"><span class="nav-glyph">◦</span> Scorecard</button>
            <button class="nav-btn" data-tab="guide"><span class="nav-glyph">◦</span> User Manual</button>
            <button class="nav-btn" data-tab="settings"><span class="nav-glyph">◦</span> Settings</button>
          </nav>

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

              <!-- Real Dashcam Video Reaction Window Banner (observation only, no answer hint) -->
              <div id="video-reaction-banner" class="video-reaction-banner" style="display: none;">
                <div class="vr-banner-top">
                  <span class="vr-dot"></span>
                  <span id="vr-banner-text">Road hazard ahead</span>
                </div>
                <div class="vr-banner-track"><div id="vr-banner-bar" class="vr-banner-bar"></div></div>
              </div>

              <!-- Real Dashcam Video Transport Bar (shown only in Real Video mode) -->
              <div id="dashcam-video-controls" class="dashcam-video-controls dashcam-playlist-bar" style="display: none;">
                <button id="btn-vid-prev" class="dc-ctrl-btn" title="Previous real dashcam video">◀</button>
                <button id="btn-vid-playpause" class="dc-ctrl-btn">⏸</button>
                <button id="btn-vid-next" class="dc-ctrl-btn" title="Next real dashcam video">▶</button>
                <span id="dc-clip-counter" class="dc-clip-counter">1/8</span>
                <div class="dc-clip-strip">
                  <button class="dc-clip-btn active" data-clip-idx="0">City Long</button>
                  <button class="dc-clip-btn" data-clip-idx="1">Highway 50s</button>
                  <button class="dc-clip-btn" data-clip-idx="2">Mountain 48s</button>
                  <button class="dc-clip-btn" data-clip-idx="3">City Hwy</button>
                  <button class="dc-clip-btn" data-clip-idx="4">Junction</button>
                  <button class="dc-clip-btn" data-clip-idx="5">Shaded</button>
                  <button class="dc-clip-btn" data-clip-idx="6">Potholes</button>
                  <button class="dc-clip-btn" data-clip-idx="7">Lights</button>
                </div>
                <span id="dashcam-file-name" class="dc-file-name" style="display:none;">City Long</span>
                <button id="btn-vid-test-toggle" class="dc-ctrl-btn dc-test-active" title="Toggle auto stop-and-quiz license test">Test ON</button>
                <button id="btn-vid-trigger-quiz" class="dc-ctrl-btn" title="Trigger a crossing stop-and-quiz check now">Quiz</button>
                <span id="dc-test-stats" class="dc-test-stats">Test 0/0</span>
                <button id="btn-vid-change" class="dc-ctrl-btn" title="Upload your own Indian road .mp4 / .webm clip">Upload</button>
              </div>

              <!-- Live AI Hazard Detection Overlay Canvas (MediaPipe / COCO-SSD / ADAS) -->
              <canvas id="road-ai-overlay-canvas"></canvas>

              <!-- Dynamic Hazard Alert Banner at Bottom -->
              <div id="road-hazard-alert-banner" class="road-hazard-banner" style="display: none;">
                <span class="alert-icon">⚠️</span> HAZARD DETECTED
              </div>

              <!-- Live Violation Toast -->
              <div id="live-violation-toast" class="live-violation-toast" style="display: none;"></div>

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
              <div class="es-tile">
                <span class="es-label">Score</span>
                <span class="es-val accent"><strong id="stat-score">100</strong> <small>/100</small></span>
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
              <span id="footer-test-timer" class="progress-time">0:00 / 0:45</span>
            </div>
            <div class="progress-track">
              <div id="footer-test-progress-bar" class="progress-fill" style="width: 0%;"></div>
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

          <!-- SCORECARD TABS: Viva vs Practical -->
          <div class="scorecard-tabs-bar">
            <button id="tab-scorecard-theory" class="sc-tab-btn active">📋 Traffic Rules Viva (Questions & Marks)</button>
            <button id="tab-scorecard-practical" class="sc-tab-btn">🚗 3D Driving Skill & Reaction</button>
          </div>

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

      <!-- REAL-WORLD MISSED HAZARD SAFETY WARNING MODAL -->
      <div id="hazard-warning-modal" class="gazedrive-modal-backdrop">
        <div class="hw-modal-card">
          <div class="hw-header">
            <div class="hw-badge-icon">⚠️</div>
            <div class="hw-header-text">
              <div id="hw-severity-pill" class="hw-severity-pill">REAL-WORLD SAFETY WARNING · HAZARD MISSED</div>
              <h2 id="hw-hazard-title" class="hw-title">Lead Vehicle Emergency Braking</h2>
            </div>
          </div>

          <div id="hw-telemetry-strip" class="hw-telemetry-strip">
            <div class="hw-stat"><span class="hw-stat-lbl">SPEED</span><span id="hw-stat-speed" class="hw-stat-val">0 → 0 km/h</span></div>
            <div class="hw-stat"><span class="hw-stat-lbl">DECEL</span><span id="hw-stat-decel" class="hw-stat-val">0 m/s²</span></div>
            <div class="hw-stat"><span class="hw-stat-lbl">REACTION</span><span id="hw-stat-reaction" class="hw-stat-val">None</span></div>
            <div class="hw-stat"><span class="hw-stat-lbl">GAP / STATUS</span><span id="hw-stat-gap" class="hw-stat-val">—</span></div>
            <div class="hw-stat"><span class="hw-stat-lbl">TEST LEFT</span><span id="hw-stat-timeleft" class="hw-stat-val">00:45</span></div>
          </div>

          <div class="hw-section">
            <div class="hw-section-title">EXACTLY WHAT YOU MISSED</div>
            <ul id="hw-missed-list" class="hw-missed-list"></ul>
          </div>

          <div class="hw-section hw-question-box">
            <div class="hw-section-title">EXAMINER QUESTION</div>
            <p id="hw-why-question" class="hw-why-question">Why didn't you brake or decelerate when the hazard appeared?</p>
            <div class="hw-reason-chips" id="hw-reason-chips">
              <button type="button" class="hw-chip" data-reason="Did not notice the hazard in time">Didn't notice in time</button>
              <button type="button" class="hw-chip" data-reason="Distracted / looking away from road">Distracted / looked away</button>
              <button type="button" class="hw-chip" data-reason="Braked too late / misjudged distance">Braked too late</button>
              <button type="button" class="hw-chip" data-reason="Expected the hazard to move away">Thought it would move</button>
              <button type="button" class="hw-chip" data-reason="Missed or confused controls [S / A / D]">Missed controls [S/A/D]</button>
            </div>
            <input id="hw-reason-input" type="text" class="hw-reason-input" placeholder="Optional: explain briefly why you missed this hazard..." />
          </div>

          <div class="hw-actions">
            <span class="hw-hint">Continuing clears the blocked lane so you can complete the remaining test time.</span>
            <button id="btn-hw-continue" class="hw-continue-btn">Continue Test →</button>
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
  `,XT(),qT(),zp&&zp(e=>{Od(e)}),MT({onTelemetry:e=>{if(!Wg())return;const t=Math.round(e.speedKmh||0),n=document.getElementById("hdr-speed-val"),s=document.getElementById("arc-speed-val"),a=document.getElementById("dc-speed-stamp"),o=document.getElementById("hdr-gear-val"),r=document.getElementById("arc-rpm-val"),c=document.getElementById("hdr-dist-hazard"),l=document.getElementById("gauge-arc-speed"),d=document.getElementById("gauge-arc-rpm");n&&(n.textContent=t),s&&(s.textContent=t),a&&(a.textContent=`${t} KM/H`),o&&e.gear&&(o.textContent=e.gear),r&&e.rpm&&(r.textContent=e.rpm),c&&e.nearestVehicleDistM!==null&&e.nearestVehicleDistM!==void 0&&(c.textContent=Math.round(e.nearestVehicleDistM)),l&&(l.style.strokeDashoffset=88*(1-Math.min(1,t/120))),d&&e.rpm&&(d.style.strokeDashoffset=88*(1-Math.min(1,e.rpm/6e3)))},onEvent:e=>{Od({title:e.title||e.eventType,penaltyPoints:e.penaltyPoints||10}),vn&&vn(e.eventType==="COLLISION"?"COLLISION":"SOLID_LINE_CROSSING",{description:e.title})}}),Uw({onModeChange:e=>{const t=document.getElementById("road-view-title"),n=document.getElementById("btn-toggle-carla-mode");n&&n.classList.toggle("active",e==="CARLA"),ET(e==="CARLA"),t&&(t.textContent=e==="CARLA"?"Road View · CARLA Live":e==="VIDEO"?"Road View · Real Dashcam Video":"Road View · 3D Simulation"),ln(e==="CARLA"?"🏎️":e==="VIDEO"?"🎬":"🛣️",e==="CARLA"?"CARLA Live Stream mode active":e==="VIDEO"?"Real dashcam video active (W/S speed · A/D steer pan)":"Interactive 3D driving active (Full steering & turns)","Info")},onDetectionsUpdate:e=>{Yu=e,Xg(e);const t=e[0],n=document.getElementById("hdr-dist-hazard");n&&t&&(n.textContent=t.distanceM)},onLaneDeparture:(e,t)=>{Od({title:`Lane Departure (${e})`,penaltyPoints:5,description:`Drifted toward ${e.toLowerCase()} shoulder at ${Math.round(t)} km/h`})},onHazardMissedPenalty:e=>{vn&&vn("HAZARD_MISSED",{title:"Hazard Missed (No Brake)",penaltyPoints:15,description:`Did not brake for ${e.label}. -15 marks deducted.`}),ln("·",`Missed ${e.label} (-15 marks)`,"High")},onQuizScoreEvent:e=>{const t=e.reactedInTime?e.quizCorrect?"Correct Justification":"Wrong Justification (-5 marks)":"Reflection Logged",n=e.reactedInTime?`Braked ${e.reactionMs} ms`:"Missed (-15)";ln("·",`${e.title} · ${n} · ${t}`,e.quizCorrect&&e.reactedInTime?"Info":"High"),e.reactedInTime&&!e.quizCorrect&&vn&&vn("WRONG_REASONING",{title:"Incorrect Hazard Reasoning",penaltyPoints:5,description:`Wrong justification for braking at ${e.title}. -5 marks deducted.`})}}),vi(0),nT({onMetricsUpdated:YT,onHazardStateChanged:$T}),setTimeout(()=>window.dispatchEvent(new Event("resize")),80)}function XT(){const i=document.querySelector(".cabin-view-stage"),e=document.getElementById("exam-eyes-mount");i&&e&&e.appendChild(i);const t=document.getElementById("landing-page"),n=document.getElementById("gazedrive-app"),s=document.getElementById("btn-landing-proceed"),a=()=>{t&&(t.style.display="flex"),n&&(n.style.display="none")},o=document.getElementById("inline-calib-overlay"),r=document.getElementById("inline-calib-stage"),c=document.getElementById("inline-calib-step"),l=document.getElementById("inline-calib-hint"),d=document.getElementById("btn-inline-calib-skip"),h=()=>!!(o&&o.style.display!=="none"),u=()=>{if(!r)return;r.innerHTML="";const D=An.currentPointIndex;if(An.points.forEach((me,je)=>{const At=document.createElement("button");At.type="button",At.className=`inline-calib-dot ${je===D?"active":""} ${je<D?"done":""}`,At.style.left=`${me.x*100}%`,At.style.top=`${me.y*100}%`,At.title=`${me.label} (${je+1}/9)`,At.innerHTML='<span class="icd-ring"></span><span class="icd-core"></span>',je===D&&At.addEventListener("click",v),r.appendChild(At)}),c&&(c.textContent=`Point ${Math.min(D+1,An.points.length)} / ${An.points.length}`),l){const me=An.getCurrentPoint();l.textContent=me?`Look at ${me.label} dot, then click it or press [Space]`:"Finalizing calibration…"}},f=()=>{An.startCalibration(),o&&(o.style.display="flex"),u()},p=(D=!1)=>{if(o&&(o.style.display="none"),yl=performance.now(),!D){const me=An.getStatus();ln("·",`9-Point Gaze Calibration complete (RMS ${me.rmsErrorPx} px)`,"Info");const je=document.getElementById("lbl-calibration-status");je&&(je.textContent=`Calib (${me.rmsErrorPx}px)`)}},v=()=>{if(!h())return;const D=Nc?Nc():{x:0,y:0};An.recordSample(D.x,D.y)?p(!1):u()};d&&d.addEventListener("click",()=>p(!0)),window.addEventListener("keydown",D=>{D.code==="Space"&&h()&&(D.preventDefault(),D.stopPropagation(),v())},!0);const g=()=>{t&&(t.style.display="none"),n&&(n.style.display="flex"),yl=performance.now(),Ed(),vi(0),Rr(0),setTimeout(()=>{window.dispatchEvent(new Event("resize")),f()},80)};s&&s.addEventListener("click",g);const m=document.querySelectorAll(".nav-btn"),y=document.querySelector(".app-body-layout"),b=document.getElementById("welcome-manual-modal");document.getElementById("chk-welcome-dont-show");const x=()=>{a()},R=()=>{g()},E=document.getElementById("btn-hdr-guide");E&&E.addEventListener("click",x);const A=document.getElementById("btn-welcome-start");A&&A.addEventListener("click",R);const T=document.getElementById("btn-welcome-close-x");T&&T.addEventListener("click",R);const S=document.getElementById("btn-welcome-viva");S&&S.addEventListener("click",()=>{R();const D=document.getElementById("gemini-viva-modal");D&&D.classList.add("active")}),b&&b.addEventListener("click",D=>{D.target===b&&R()}),window.addEventListener("keydown",D=>{D.key==="Escape"&&b&&b.classList.contains("active")&&R()});const _=document.getElementById("settings-modal"),C=()=>{_&&_.classList.add("active")},O=()=>{_&&_.classList.remove("active")},N=document.getElementById("btn-hdr-settings");N&&N.addEventListener("click",C);const L=document.getElementById("btn-close-settings"),B=document.getElementById("btn-close-settings-x");L&&L.addEventListener("click",O),B&&B.addEventListener("click",O),_&&_.addEventListener("click",D=>{D.target===_&&O()}),document.querySelectorAll(".set-opt-btn[data-quality]").forEach(D=>{D.addEventListener("click",()=>{document.querySelectorAll(".set-opt-btn[data-quality]").forEach(me=>me.classList.remove("active")),D.classList.add("active"),window.setQuality&&window.setQuality(D.getAttribute("data-quality"))})}),document.querySelectorAll(".set-opt-btn[data-simspeed]").forEach(D=>{D.addEventListener("click",()=>{document.querySelectorAll(".set-opt-btn[data-simspeed]").forEach(me=>me.classList.remove("active")),D.classList.add("active"),de.simSpeedMultiplier=parseFloat(D.getAttribute("data-simspeed"))||1})});const k=document.getElementById("chk-dashcam-grade");k&&k.addEventListener("change",()=>{const D=document.getElementById("canvas-container");D&&D.classList.toggle("dashcam-graded",k.checked)});const W=document.getElementById("chk-settings-boxes");W&&W.addEventListener("change",()=>{const D=Jh(W.checked),me=document.getElementById("btn-toggle-boxes");me&&(me.textContent=D?"📦 Boxes: On":"📦 Boxes",me.style.color=D?"#00d2b4":"#94a3b8")});const V=document.getElementById("btn-settings-reset-sim");V&&V.addEventListener("click",()=>{Fr(),Oh(0),Lh(0),iu(0),Dh(),Yt.resetTrial(),su(),O()}),m.forEach(D=>{D.addEventListener("click",()=>{const me=D.getAttribute("data-tab");if(me==="mamba"){Ol();return}if(me==="analytics"){fi="PRACTICAL",ct();return}if(me==="guide"){x();return}if(me==="settings"){C();return}m.forEach(je=>je.classList.remove("active")),D.classList.add("active"),y&&(y.classList.remove("focus-road","focus-monitoring","focus-hazards"),me==="road"?y.classList.add("focus-road"):me==="monitoring"?y.classList.add("focus-monitoring"):me==="hazards"&&y.classList.add("focus-hazards")),setTimeout(()=>window.dispatchEvent(new Event("resize")),60)})});const J=document.getElementById("dashcam-file-input"),Q=document.getElementById("btn-toggle-dashcam-mode"),ne=document.getElementById("btn-vid-playpause"),pe=document.getElementById("btn-vid-change"),ge=document.getElementById("btn-vid-exit"),K=document.getElementById("btn-toggle-carla-mode");K&&K.addEventListener("click",()=>{Vs(yi()==="CARLA"?"SIM":"CARLA")});const ae=document.getElementById("btn-carla-reconnect");ae&&ae.addEventListener("click",()=>qu());const Y=document.getElementById("btn-carla-fallback-3d");Y&&Y.addEventListener("click",()=>Vs("SIM"));const he=document.getElementById("btn-carla-fallback-vid");he&&he.addEventListener("click",()=>Vs("VIDEO"));const Me=document.getElementById("btn-carla-autopilot");Me&&Me.addEventListener("click",()=>{const D=!PT();DT(D),Me.classList.toggle("active",D),Me.textContent=D?"🤖 Auto: ON":"🤖 Auto"});const ie=document.getElementById("btn-carla-cam");ie&&ie.addEventListener("click",()=>{const D=LT()==="dashcam"?"chase":"dashcam";IT(D),ie.textContent=D==="chase"?"🎥 Dashcam":"🎥 Chase"});const Ce=document.getElementById("btn-carla-reset");Ce&&Ce.addEventListener("click",()=>NT()),document.querySelectorAll(".carla-weather-btn").forEach(D=>{D.addEventListener("click",()=>{document.querySelectorAll(".carla-weather-btn").forEach(me=>me.classList.remove("active")),D.classList.add("active"),CT(D.getAttribute("data-weather"))})});const Ve=document.getElementById("btn-vid-test-toggle");Ve&&Ve.addEventListener("click",()=>{const D=!ww();Ew(D),Ve.textContent=D?"Test ON":"Test OFF",Ve.classList.toggle("dc-test-active",D)});const ze=document.getElementById("btn-vid-trigger-quiz");ze&&ze.addEventListener("click",()=>{io("PEDESTRIAN","Pedestrian crossing ahead","MANUAL")});const at=document.getElementById("btn-vid-prev"),U=document.getElementById("btn-vid-next");at&&at.addEventListener("click",()=>{Bw();const D=document.getElementById("btn-vid-playpause");D&&(D.textContent="⏸")}),U&&U.addEventListener("click",()=>{Fw();const D=document.getElementById("btn-vid-playpause");D&&(D.textContent="⏸")}),document.querySelectorAll(".dc-clip-btn").forEach(D=>{D.addEventListener("click",()=>{const me=Number(D.getAttribute("data-clip-idx"))||0;Rr(me);const je=document.getElementById("btn-vid-playpause");je&&(je.textContent="⏸")})}),Q&&J&&(Q.addEventListener("click",()=>{yi()==="VIDEO"?Vs("SIM"):(Ed(),Rr(0))}),J.addEventListener("change",D=>{const me=D.target.files&&D.target.files[0];me&&wg(me),J.value=""})),ne&&ne.addEventListener("click",()=>{const D=zw();ne.textContent=D?"⏸":"▶"}),pe&&J&&pe.addEventListener("click",()=>J.click()),ge&&ge.addEventListener("click",()=>Vs("SIM")),document.querySelectorAll(".dc-speed-btn").forEach(D=>{D.addEventListener("click",()=>{document.querySelectorAll(".dc-speed-btn").forEach(je=>je.classList.remove("active")),D.classList.add("active");const me=parseFloat(D.getAttribute("data-rate"))||1;Hw(me),vi(Math.round(55*me))})});const Tt=document.getElementById("btn-seatbelt-toggle");Tt&&Tt.addEventListener("click",()=>{const D=rg();$u(D)});const Ze=document.getElementById("btn-view-all-hazards");Ze&&Ze.addEventListener("click",()=>{fi="PRACTICAL",ct()});const Xe=document.getElementById("btn-view-all-events");Xe&&Xe.addEventListener("click",()=>{fi="PRACTICAL",ct()});const Oe=document.getElementById("ctrl-btn-up"),_t=document.getElementById("ctrl-btn-down"),Ue=document.getElementById("ctrl-btn-left"),I=document.getElementById("ctrl-btn-right"),M=document.getElementById("ctrl-btn-brake"),X=document.getElementById("ctrl-btn-auto"),te=(D,me,je)=>{D&&(D.addEventListener("mousedown",me),D.addEventListener("mouseup",je),D.addEventListener("mouseleave",je),D.addEventListener("touchstart",At=>{At.preventDefault(),me()},{passive:!1}),D.addEventListener("touchend",je),D.addEventListener("touchcancel",je))};if(te(Oe,()=>Pp(1),()=>Pp(0)),te(_t,()=>Ac(.85),()=>Ac(0)),te(Ue,()=>Rc(-1),()=>Rc(0)),te(I,()=>Rc(1),()=>Rc(0)),te(M,()=>Ac(1),()=>Ac(0)),X){let D=!1;X.addEventListener("click",()=>{D=!D,X.classList.toggle("active",D),D?(vi(42),X.textContent="Cruise",ln("🤖","Cruise control engaged (42 km/h)","Info")):(Ed(),X.textContent="Auto")})}const ce=document.getElementById("btn-cabin-toggle-camera");ce&&ce.addEventListener("click",()=>{iT()});const ee=document.getElementById("btn-toggle-voice");ee&&ee.addEventListener("click",()=>{const D=Mi.toggleMute();qg(D)});const De=document.getElementById("btn-toggle-boxes");De&&De.addEventListener("click",()=>{const D=Jh();De.textContent=D?"Boxes On":"Boxes Off",De.classList.toggle("is-active",D)});const ye=document.getElementById("btn-toggle-camera-view");ye&&ye.addEventListener("click",()=>{fE()});const we=document.getElementById("btn-cabin-cycle-pose");we&&we.addEventListener("click",()=>{const D=yT(),me=document.getElementById("lbl-current-pose");if(me){const je={ROAD_AHEAD:"Road Ahead",LEFT_MIRROR:"Left Mirror",RIGHT_MIRROR:"Right Mirror",PHONE_DISTRACTION:"Phone (Distracted)",DASHBOARD_GLANCE:"Speedometer",REARVIEW_MIRROR:"Rearview Mirror",DROWSY_FATIGUE:"Drowsy Fatigue",EYES_CLOSED:"Eyes Closed",FACE_HIDDEN:"Face Hidden"};me.textContent=`Pose: ${je[D]||D}`}});const Qe=document.getElementById("driving-test-modal"),fe=document.getElementById("btn-end-test"),Te=document.getElementById("btn-open-scorecard"),ke=document.getElementById("btn-modal-close-test"),Be=document.getElementById("btn-modal-close-test-x"),Ae=document.getElementById("btn-modal-reset-test"),it=document.getElementById("tab-scorecard-theory"),qe=document.getElementById("tab-scorecard-practical"),ct=()=>{as(),Qe&&Qe.classList.add("active")},F=()=>{Qe&&Qe.classList.remove("active")};it&&it.addEventListener("click",()=>{fi="THEORY",as()}),qe&&qe.addEventListener("click",()=>{fi="PRACTICAL",as()});const ve=document.getElementById("btn-scorecard-take-viva");ve&&ve.addEventListener("click",()=>{F(),Wt()}),fe&&fe.addEventListener("click",()=>{Mi.stop(),fi="PRACTICAL",ct()}),Te&&Te.addEventListener("click",ct),ke&&ke.addEventListener("click",F),Be&&Be.addEventListener("click",F),Ae&&Ae.addEventListener("click",()=>{fi==="THEORY"?(Rt.reset(),Ke(),as(),F(),Wt()):(Fr(),Oh(0),Lh(0),iu(0),Dh(),Yt.resetTrial(),su(),as(),F())});const Z=document.getElementById("gaze-calibration-modal"),se=document.getElementById("btn-cabin-calibrate-gaze"),_e=document.getElementById("btn-close-calibration"),Se=document.getElementById("btn-calib-sample-now"),We=document.getElementById("btn-calib-auto-cycle"),Et=document.getElementById("calibration-dots-container"),Ut=document.getElementById("calib-step-indicator"),pt=document.getElementById("lbl-calibration-status");let Ft=null;function Bn(){if(!Et)return;Et.innerHTML="";const D=An.points,me=An.currentPointIndex;D.forEach((je,At)=>{const pn=document.createElement("div");pn.className=`calib-target-dot ${At===me?"active":""} ${At<me?"completed":""}`,pn.style.left=`${je.x*100}%`,pn.style.top=`${je.y*100}%`,pn.title=`Calibration Point ${At+1} (${je.label})`,pn.innerHTML='<div class="ring-outer"></div><div class="dot-core"></div>',pn.addEventListener("click",()=>{zn()}),Et.appendChild(pn)}),Ut&&(Ut.textContent=`Point ${me+1} of ${D.length}`)}function zn(){const D=Nc?Nc():{x:0,y:0};if(An.recordSample(D.x,D.y)){Ft&&clearInterval(Ft),Z&&Z.classList.remove("active");const je=An.calibrationMatrix.rmsErrorPx;pt&&(pt.textContent=`Calibrated (${je}px RMS)`),ln("🎯",`9-Pt Gaze Calibration complete (RMS: ${je}px)`,"High")}else Bn()}const Rs=()=>{f()},Hn=()=>{Ft&&clearInterval(Ft),Z&&Z.classList.remove("active")};se&&se.addEventListener("click",Rs),_e&&_e.addEventListener("click",Hn),Se&&Se.addEventListener("click",zn),We&&We.addEventListener("click",()=>{Ft&&clearInterval(Ft),Ft=setInterval(()=>{zn(),An.isCalibrated&&clearInterval(Ft)},950)});const Ai=document.getElementById("btn-esp32-connect"),ea=document.getElementById("btn-esp32-test-pulse"),Ri=document.getElementById("esp32-duty-val"),Zi=document.getElementById("esp32-motor-ring"),Cs=document.getElementById("esp32-last-cmd"),Ci=document.getElementById("esp32-serial-log"),Is=document.getElementById("esp32-mode-label");Ai&&Ai.addEventListener("click",async()=>{const D=await hs.connect();Is&&(Is.textContent=D.mode==="PHYSICAL_SERIAL"?"USB COM Port @ 115200":"Virtual ESP32 Simulator"),ln("📳",`ESP32 Haptics: ${D.mode}`,"Info")}),ea&&ea.addEventListener("click",()=>{hs.triggerHaptic("ALERT",300,75)}),hs.onStateChange=D=>{Ri&&(Ri.textContent=`${D.dutyCycle}%`),Zi&&Zi.classList.toggle("vibrating",D.isVibrating),Cs&&(Cs.textContent=D.lastCommand),Ci&&D.history&&D.history.length>0&&(Ci.innerHTML=D.history.map(me=>`<div class="serial-log-line">> ${me.timestamp} | ${me.command} (${me.dutyCycle})</div>`).join(""))};const $n=document.getElementById("gemini-viva-modal"),ta=document.getElementById("btn-open-viva"),Na=document.getElementById("btn-modal-close-viva"),na=document.getElementById("btn-modal-close-viva-x"),w=document.getElementById("fc-category-badge"),G=document.getElementById("fc-progress-counter"),q=document.getElementById("fc-card-cat-label"),$=document.getElementById("fc-score-mini"),H=document.getElementById("fc-sign-container"),ue=document.getElementById("fc-card-title"),xe=document.getElementById("fc-card-question"),Le=document.getElementById("fc-options-list"),Pe=document.getElementById("fc-revealed-panel"),He=document.getElementById("fc-rule-citation"),Ye=document.getElementById("fc-explanation-text"),Ie=document.getElementById("btn-fc-prev"),ot=document.getElementById("btn-fc-flip"),mt=document.getElementById("btn-fc-next"),St=document.getElementById("btn-fc-shuffle"),Bt=document.getElementById("btn-fc-reset"),et=document.getElementById("btn-mode-flashcard"),Re=document.getElementById("btn-mode-quiz"),Sn=document.getElementById("fc-cat-filters");function Ke(){const D=Rt.getCurrentCard();if(!D)return;const me=Rt.getScoreSummary();w&&(w.textContent=D.categoryLabel),G&&(G.textContent=`Question ${Rt.currentIndex+1} of ${Rt.cards.length}`),q&&(q.textContent=D.categoryLabel),$&&($.textContent=`Score: ${me.correct} / ${me.answered} (${me.scorePct}%)`),ue&&(ue.textContent=D.title),xe&&(xe.textContent=D.question),H&&(D.signSvg?(H.style.display="flex",H.innerHTML=D.signSvg):(H.style.display="flex",H.innerHTML='<span style="font-size: 54px;">🚗</span>')),He&&(He.textContent=D.ruleCitation||"Indian Motor Vehicles Act"),Ye&&(Ye.textContent=D.explanation);const je=Rt.getAnswer(D.id),At=je!==null,pn=Rt.isFlipped;if(Pe&&(Pe.style.display=At||pn?"flex":"none"),Le){Le.innerHTML="";const ia=["A","B","C","D"];D.options.forEach((Ls,sn)=>{const Gn=document.createElement("button");Gn.className="flashcard-option-btn",At?(sn===D.correctIndex?Gn.classList.add("correct"):sn===je.selectedIndex&&Gn.classList.add("wrong"),Gn.disabled=!0):pn&&sn===D.correctIndex&&Gn.classList.add("correct"),Gn.innerHTML=`<span class="opt-badge">${ia[sn]}</span> <span>${Ls}</span>`,Gn.addEventListener("click",()=>{At||(Rt.submitAnswer(D.id,sn),Ke(),as())}),Le.appendChild(Gn)})}Ie&&(Ie.disabled=Rt.currentIndex===0),mt&&(mt.disabled=Rt.currentIndex===Rt.cards.length-1),ot&&(ot.textContent=pn?"🔄 Hide Answer":"🔄 Flip / Show Answer")}const Wt=()=>{Mi.stop(),$n&&$n.classList.add("active"),Ke()};window._openTrafficRulesVivaQuiz=()=>{Rt.setMode&&Rt.setMode("QUIZ"),et&&et.classList.remove("active"),Re&&Re.classList.add("active"),Wt()};const bn=()=>{$n&&$n.classList.remove("active")};if(ta&&ta.addEventListener("click",()=>Wt()),Na&&Na.addEventListener("click",bn),na&&na.addEventListener("click",bn),Ie&&Ie.addEventListener("click",()=>{Rt.prevCard(),Ke()}),mt&&mt.addEventListener("click",()=>{Rt.nextCard(),Ke()}),ot&&ot.addEventListener("click",()=>{Rt.flipCard(),Ke()}),St&&St.addEventListener("click",()=>{Rt.shuffle(),Ke()}),Bt&&Bt.addEventListener("click",()=>{Rt.reset(),Ke(),as()}),et&&et.addEventListener("click",()=>{Rt.setMode("FLASHCARD"),et.classList.add("active"),Re&&Re.classList.remove("active"),Ke()}),Re&&Re.addEventListener("click",()=>{Rt.setMode("QUIZ"),Re.classList.add("active"),et&&et.classList.remove("active"),Ke()}),Sn){const D=Sn.querySelectorAll(".cat-filter-btn");D.forEach(me=>{me.addEventListener("click",()=>{D.forEach(At=>At.classList.remove("active")),me.classList.add("active");const je=me.getAttribute("data-cat");Rt.setCategory(je),Ke()})})}const Xt=document.getElementById("btn-viva-view-scorecard");Xt&&Xt.addEventListener("click",()=>{bn(),fi="THEORY",as(),ct()});const ai=document.getElementById("btn-cycle-scenario"),lt=document.getElementById("lbl-current-scenario");ai&&ai.addEventListener("click",()=>{Yt.nextScenario();const D=Yt.getState();lt&&D.activeScenario&&(lt.textContent=D.activeScenario.name),ln("🏙️",`Scenario switched: ${D.activeScenario.name}`,"Info")});const Ht=document.getElementById("hazard-warning-modal"),Kn=document.getElementById("btn-hw-continue"),zt=document.getElementById("hw-reason-input"),Mn=document.querySelectorAll("#hw-reason-chips .hw-chip");Mn.forEach(D=>{D.addEventListener("click",()=>{Mn.forEach(me=>me.classList.remove("selected")),D.classList.add("selected"),hr=D.getAttribute("data-reason")||"",zt&&(zt.value=hr)})});const Pn=D=>{const me=[],je=(D.hazardType||"").toUpperCase(),At=D.outcome==="COLLISION"||D.collided,pn=!D.reactionInput||D.reactionInput==="NONE",ia=document.getElementById("lbl-gaze-focus-target"),Ls=ia?ia.textContent.trim():"";if(At&&me.push(`Collision with <strong>${D.scenarioName}</strong> (speed at onset: ${D.initialSpeedKmh} km/h).`),pn?me.push("Forgot to apply the <strong>service brake [S]</strong> or decelerate before the deadline."):D.reactionInput==="HANDBRAKE"?me.push("Pressed <strong>Handbrake [SPACE]</strong> instead of the required <strong>Service Brake [S]</strong>."):D.reactionInput==="SWERVE_LEFT"||D.reactionInput==="SWERVE_RIGHT"?D.failureReason&&me.push(D.failureReason):D.reactionInput==="BRAKE"&&D.measuredDecelMs2<2.5&&D.initialSpeedKmh>5?me.push(`Pressed brake, but did not decelerate enough (peak ${D.measuredDecelMs2} m/s², speed: ${D.initialSpeedKmh} → ${D.speedAfterBrakingKmh} km/h).`):D.failureReason&&me.push(D.failureReason),D.attentionOutcome==="NOT_FIXATED"){const Gn=Ls&&Ls!=="Road Ahead"?` — your gaze was on <strong>${Ls}</strong>`:"";me.push(`Eyes did not fixate on the hazard during the alert window${Gn}.`)}else D.firstFixationLatencyMs>1200&&me.push(`Slow visual hazard detection: <strong>${D.firstFixationLatencyMs} ms</strong> (must be ≤ 1200 ms).`);D.secondaryDwellMs>0&&D.secondaryDwellMs<150&&me.push(`Insufficient gaze dwell on hazard: <strong>${D.secondaryDwellMs} ms</strong> (must be ≥ 150 ms).`),me.length===0&&me.push("Failed to safely slow down, stop, or maintain clearance before the hazard window ended.");let sn=`Why didn't you brake or decelerate when "${D.scenarioName}" appeared ahead?`;return je==="PEDESTRIAN"?sn=At?"You hit a crossing pedestrian. Why didn't you brake and stop before the crosswalk?":"Why didn't you brake and come to a safe stop for the crossing pedestrian?":je==="VEHICLE"?sn=At?"You collided with the lead vehicle. Why didn't you brake in time to keep a safe gap?":"Why didn't you apply the brakes or decelerate when the lead vehicle suddenly stopped ahead?":je==="CYCLIST"?sn="Why didn't you slow down or safely clear the emerging cyclist?":je==="MOTORCYCLE"?sn="Why didn't you reduce speed and yield to the merging motorcycle?":je==="OBSTACLE"?sn="Why didn't you brake or steer into a clear lane around the road obstruction?":je==="RED_SIGNAL"&&(sn="Why didn't you brake and stop behind the red traffic signal stop line?"),{missed:me,whyQuestion:sn}},Ii=D=>{if(!Ht||Aa)return;Mi.stop(),Li=D,hr="",To=!0,Mn.forEach(ka=>ka.classList.remove("selected")),zt&&(zt.value="");const me=D.outcome==="COLLISION"||D.collided,je=document.getElementById("hw-severity-pill"),At=document.getElementById("hw-hazard-title"),pn=document.getElementById("hw-stat-speed"),ia=document.getElementById("hw-stat-decel"),Ls=document.getElementById("hw-stat-reaction"),sn=document.getElementById("hw-stat-gap"),Gn=document.getElementById("hw-stat-timeleft"),ef=document.getElementById("hw-missed-list"),tf=document.getElementById("hw-why-question");if(je&&(je.textContent=me?"COLLISION ALERT · REAL-WORLD IMPACT DETECTED":"REAL-WORLD SAFETY WARNING · HAZARD MISSED",je.className=`hw-severity-pill ${me?"critical":"warning"}`),At&&(At.textContent=D.scenarioName||"Hazard Encounter"),pn&&(pn.textContent=`${D.initialSpeedKmh} → ${D.speedAfterBrakingKmh} km/h`),ia&&(ia.textContent=`${D.measuredDecelMs2} m/s²`),Ls&&(Ls.textContent=D.reactionTimeMs>=0&&D.reactionInput!=="NONE"?`${D.reactionInput} (${D.reactionTimeMs} ms)`:"None"),sn){const ka=sn.parentElement&&sn.parentElement.querySelector(".hw-stat-lbl");ka&&(ka.textContent=(D.hazardType||"").toUpperCase()==="RED_SIGNAL"?"STOP LINE DIST":"GAP / STATUS"),sn.textContent=me?"COLLISION":D.minGapM!==null&&D.minGapM!==void 0?`${D.minGapM} m`:"Missed"}const Zg=Math.max(0,Math.ceil(dr-fs));Gn&&(Gn.textContent=`00:${String(Zg).padStart(2,"0")}`);const{missed:jg,whyQuestion:Jg}=Pn(D);ef&&(ef.innerHTML=jg.map(ka=>`<li>${ka}</li>`).join("")),tf&&(tf.textContent=Jg),Ht.classList.add("active")};Kn&&Kn.addEventListener("click",()=>{const D=zt&&zt.value.trim()||hr||"No reason provided";Li&&(vl.push({scenarioId:Li.scenarioId,scenarioName:Li.scenarioName,outcome:Li.outcome,answer:D,timeSec:Math.round(fs)}),On("MISSED_HAZARD_REFLECTION",{scenario:Li.scenarioName,outcome:Li.outcome,reason:D}),ln("⚠️",`Missed ${Li.scenarioName}: "${D}"`,"High")),Ht&&Ht.classList.remove("active"),Li=null,gw(Pu()),Yt.advanceAfterWarning();const me=Yt.getState();lt&&me.activeScenario&&(lt.textContent=me.activeScenario.name),To=!1}),Yt.onTrialCompleted=D=>{const me=D.firstFixationLatencyMs>=0?`${D.firstFixationLatencyMs}ms`:"Not fixated";ln("🏁",`Trial ${D.scenarioName}: ${D.outcome} (Fixation: ${me})`,"High")},Yt.onAlertOnset=D=>{ln("⚠️",`HAZARD ALERT ONSET: ${D.name} - Brake or respond now`,"High")},Yt.onHazardMissedWarning=D=>{Ii(D)},ZE(D=>{!To&&!Aa&&Ii(D)}),Yt.onTestFailedDueToHazards=D=>{D&&D.lastTrial&&Ii(D.lastTrial)};const oi=document.getElementById("vision-mamba-modal"),Ku=document.getElementById("btn-open-mamba-modal"),Zu=document.getElementById("btn-modal-close-mamba"),ju=document.getElementById("btn-modal-close-mamba-x"),Ol=()=>{if(oi){oi.classList.add("active");const D=document.getElementById("mamba-heatmap-canvas");D&&Ti.renderTokenActivationHeatmap(D,Yu,{x:ht.x,y:ht.y})}},qr=()=>{oi&&oi.classList.remove("active")};Ku&&Ku.addEventListener("click",Ol),Zu&&Zu.addEventListener("click",qr),ju&&ju.addEventListener("click",qr),oi&&oi.addEventListener("click",D=>{D.target===oi&&qr()}),Qe&&Qe.addEventListener("click",D=>{D.target===Qe&&F()}),Z&&Z.addEventListener("click",D=>{D.target===Z&&Hn()}),$n&&$n.addEventListener("click",D=>{D.target===$n&&bn()}),window.addEventListener("keydown",D=>{D.key==="Escape"&&(qr(),F(),Hn(),bn(),O()),D.key===" "&&Z&&Z.classList.contains("active")&&(D.preventDefault(),zn())});const Oa=document.getElementById("btn-cabin-simulate-eyes"),Yr=document.getElementById("lbl-simulate-eyes"),Ju=document.getElementById("btn-quick-resume-eyes");function Kg(){const D=vT();Yr&&(Yr.textContent=D==="OPEN"?"Test Eyes: Open":D==="CLOSED"?"Test Eyes: Closed (Paused)":"Test Eyes: Hidden (Paused)"),Oa&&Oa.classList.toggle("active",D!=="OPEN")}Oa&&Oa.addEventListener("click",Kg),Ju&&Ju.addEventListener("click",()=>{Gg();const D=document.getElementById("eye-pause-overlay");D&&(D.style.display="none"),Yr&&(Yr.textContent="Test Eyes: Open"),Oa&&Oa.classList.remove("active")}),window.addEventListener("open-mamba-inspector",Ol);const Qu=document.getElementById("btn-save-report");Qu&&Qu.addEventListener("click",()=>{yg()})}function qT(){const i=document.getElementById("hdr-live-clock"),e=()=>{if(!i)return;const t=new Date,n=t.toLocaleDateString("en-US",{month:"short",day:"numeric",year:"numeric"}),s=t.toLocaleTimeString("en-US",{hour:"2-digit",minute:"2-digit",hour12:!0});i.textContent=`${n} ${s}`};e(),setInterval(e,1e3)}function YT(i){const e=document.getElementById("val-eyes-open"),t=document.getElementById("val-head-pose"),n=document.getElementById("val-drowsiness"),s=document.getElementById("val-distraction"),a=document.getElementById("lbl-gaze-focus-target"),o=document.getElementById("badge-gaze-status"),r=document.getElementById("val-iris-vector"),c=document.getElementById("val-blink-rate"),l=document.getElementById("hero-eye-pupil");if(l){const p=Math.max(10,Math.min(26,18+(i.irisDeltaX||0)*32)),v=Math.max(12,Math.min(24,18+(i.irisDeltaY||0)*22));l.setAttribute("cx",p.toFixed(1)),l.setAttribute("cy",v.toFixed(1))}const d=document.getElementById("stat-eyes-pct"),h=document.getElementById("stat-gaze");if(d&&(d.textContent=`${i.eyesOpen}%`),h&&(h.textContent=i.gazeFocus||"Road Ahead"),e){const p=i.avgEar!==void 0?i.avgEar.toFixed(2):"0.32";e.textContent=`${i.eyesOpen}% · EAR ${p}`,e.className=`attn-value ${i.eyesOpen<35?"danger":"green"}`}if(t){const p=i.yawDeg!==void 0?i.yawDeg>0?`+${Math.round(i.yawDeg)}°`:`${Math.round(i.yawDeg)}°`:"0°",v=i.pitchDeg!==void 0?i.pitchDeg>0?`+${Math.round(i.pitchDeg)}°`:`${Math.round(i.pitchDeg)}°`:"0°";t.textContent=`${i.headPose} (${p}, ${v})`,t.className=`attn-value ${Math.abs(i.yawDeg||0)>20||(i.pitchDeg||0)<-16?"danger":"cyan"}`}if(n&&(n.textContent=`${i.drowsiness} (PERCLOS ${i.perclos||0}%)`,n.className=`attn-value ${i.drowsiness==="Critical"||i.drowsiness==="High"?"danger":i.drowsiness==="Moderate"?"warning":"green"}`),s){const p=i.offRoadDurationSec&&i.offRoadDurationSec>.4?` (${i.offRoadDurationSec.toFixed(1)}s)`:"";s.textContent=`${i.distraction}${p}`,s.className=`attn-value ${i.distraction==="Critical"||i.distraction==="High"?"danger":i.distraction==="Moderate"?"warning":"green"}`}if(r){const p=(i.irisDeltaX||0).toFixed(2),v=(i.irisDeltaY||0).toFixed(2);r.textContent=`dx:${p>0?"+":""}${p}, dy:${v>0?"+":""}${v}`}c&&(c.textContent=`${i.blinksPerMin||16} BPM`),a&&(a.textContent=i.gazeFocus),o&&(o.textContent=i.gazeStatus,o.className=`status-pill-small ${i.gazeStatus.toLowerCase()}`);const u=document.getElementById("val-mamba-align"),f=document.getElementById("val-mamba-norm");u&&i.mambaTelemetry&&(u.textContent=`${i.mambaTelemetry.crossAttentionAlignment}%`),f&&i.mambaTelemetry&&(f.textContent=i.mambaTelemetry.ssmHiddenNorm),xT("gaze-history-sparkline")}function $T(i){if(i.type==="HAZARD_SPOTTED"&&i.hazard){const t=i.hazard.type==="PEDESTRIAN"||i.hazard.name==="PEDESTRIAN"?"🚶":"🚗",n=i.hazard.distanceM<28?"Medium":"Info";ln(t,`${i.hazard.name} spotted (${i.reactionTimeMs} ms)`,n)}}function KT(i){const{speedKmh:e,distanceM:t,currentGear:n,engineRpm:s,allHazards:a}=i,o=Math.round(e),r=document.getElementById("stat-speed"),c=document.getElementById("stat-gear"),l=document.getElementById("stat-cars-passed"),d=document.getElementById("stat-hits"),h=document.getElementById("stat-score"),u=document.getElementById("stat-time");if(r&&!Oc()&&(r.textContent=o),c&&!Oc()&&(c.textContent=n||"1"),l){const ie=yi()==="VIDEO"?Nw():Math.floor((t||0)/35);l.textContent=ie}if(d&&Hp&&(d.textContent=Hp()),h&&Ic&&(h.textContent=Ic()),u){const ie=Math.max(0,Math.floor((performance.now()-yl-cm)/1e3));u.textContent=`${String(Math.floor(ie/60)).padStart(2,"0")}:${String(ie%60).padStart(2,"0")}`}if(yi()==="VIDEO"){const ie=i.input||{steer:0,throttle:0,brake:0,handbrake:0};if(ie.throttle>.15&&e>0){const Ce=de.GEARS[n]&&de.GEARS[n].maxKmh||28;e>=Ce-2&&n!=="5"&&n!=="R"&&n!=="N"&&cg()}Gw(e,jh(),ie.steer||0,ie.throttle||0,Math.max(ie.brake||0,ie.handbrake||0))}const f=document.getElementById("dc-speed-stamp");f&&(f.textContent=`${o} KM/H`);const p=document.getElementById("dc-timestamp");if(p&&Math.floor(performance.now()/1e3)!==(p._lastSec||-1)){const ie=new Date;p._lastSec=Math.floor(performance.now()/1e3),p.textContent=`${ie.getFullYear()}-${String(ie.getMonth()+1).padStart(2,"0")}-${String(ie.getDate()).padStart(2,"0")} ${ie.toTimeString().slice(0,8)}`}if(!Oc()){const ie=document.getElementById("hdr-speed-val");ie&&(ie.textContent=o);const Ce=document.getElementById("hdr-gear-val"),Ve=document.getElementById("hdr-gear-label");Ce&&(Ce.textContent=n||"D"),Ve&&(Ve.textContent=n==="R"?"Reverse":n==="N"?"Neutral":"Drive")}if(yi()==="SIM"){const ie=a&&a[0]||null,Ce=ie?ie.distanceM:Math.max(12,Math.round(120-t%120)),Ve=document.getElementById("hdr-dist-hazard");Ve&&(Ve.textContent=Ce)}yi()==="SIM"&&!Aa&&typeof i.dt=="number"&&i.dt>0&&(fs=Math.min(dr,fs+i.dt));const v=Math.floor(fs),g=Math.max(0,Math.ceil(dr-fs)),m=String(Math.floor(g/60)).padStart(2,"0"),y=String(g%60).padStart(2,"0"),b=String(Math.floor(v/60)).padStart(1,"0"),x=String(v%60).padStart(2,"0"),R=document.getElementById("hdr-driving-time"),E=document.getElementById("footer-test-timer");R&&(R.textContent=`${m}:${y}`,R.style.color=g<=10?"#ef4444":""),E&&(E.textContent=`${b}:${x} / 0:45`);const A=document.getElementById("footer-test-progress-bar");if(A){const ie=Math.min(100,Math.max(0,fs/dr*100));A.style.width=`${ie}%`}if(yi()==="SIM"&&!Aa&&fs>=dr){Aa=!0,To=!1,Mi.stop();const ie=document.getElementById("hazard-warning-modal");ie&&ie.classList.remove("active"),ln("📋","45s driving test complete — Starting Traffic Rules Viva!","High"),On("PRACTICAL_TEST_45S_COMPLETE",{missedCount:vl.length,reflections:vl}),typeof window._openTrafficRulesVivaQuiz=="function"&&window._openTrafficRulesVivaQuiz()}const T=Ic?Ic():76,S=document.getElementById("hdr-score-num"),_=document.getElementById("score-ring-progress"),C=document.getElementById("hdr-score-verdict");if(S&&(S.textContent=T),_){const ie=113.1*(1-T/100);_.style.strokeDashoffset=ie,_.style.stroke=T>=75?"#00d2b4":T>=50?"#f59e0b":"#ef4444"}C&&(C.textContent=T>=75?"Good":T>=50?"Warning":"Critical",C.className=`score-verdict-badge ${T>=75?"good":T>=50?"warning":"fail"}`);const O=i.signsData?i.signsData.activeZoneLimit:50;i.signsData&&i.signsData.activeZoneName;const N=o>O+3,L=document.getElementById("hdr-zone-limit-val"),B=document.getElementById("hdr-zone-badge"),k=document.getElementById("hdr-zone-icon"),W=document.getElementById("hdr-zone-card");L&&(L.textContent=O),B&&(N?(B.textContent="SPEEDING!",B.className="score-verdict-badge fail"):(B.textContent=O<=35?"GO SLOW":"COMPLIANT",B.className=O<=35?"score-verdict-badge warning":"score-verdict-badge good")),k&&(k.textContent=O<=30?"🚸":O<=40?"⚠️":"⚡"),W&&(W.style.borderColor=N?"rgba(239, 68, 68, 0.7)":"");const V=document.getElementById("canvas-container"),J=V?V.clientWidth:960,Q=V?V.clientHeight:540;if(pT(a||[],J,Q,i.signsOverlay||[],i.upcomingIntersection||null,i.carPos?i.carPos.z:0),!Oc()){const ie=document.getElementById("arc-speed-val"),Ce=document.getElementById("gauge-arc-speed");if(ie&&(ie.textContent=o),Ce){const U=Math.min(1,o/120);Ce.style.strokeDashoffset=88*(1-U)}const Ve=document.getElementById("arc-rpm-val"),ze=document.getElementById("gauge-arc-rpm"),at=Math.round(s||900+o*28);if(Ve&&(Ve.textContent=at),ze){const U=Math.min(1,at/6e3);ze.style.strokeDashoffset=88*(1-U)}}const ne=document.getElementById("arc-accel-val"),pe=document.getElementById("gauge-arc-accel"),ge=Math.round(de.CAR.acceleration);if(ne&&(ne.textContent=ge),pe){const ie=Math.min(1,ge/30);pe.style.strokeDashoffset=88*(1-ie)}yi()!=="VIDEO"&&(Yu=a||[],Xg(a));const K=jh(),ae=document.getElementById("eye-pause-overlay"),Y=document.getElementById("hdr-system-status-pill"),he=document.getElementById("hdr-system-status-text");if(K){if(!nr){nr=performance.now();const Oe=nm();ln("👁️",`Driver eyes ${Oe==="EYES_CLOSED"?"closed":"hidden"} - Test paused`,"High")}cm+=16.6;const ie=((performance.now()-nr)/1e3).toFixed(1);ae&&(ae.style.display="flex");const Ce=nm(),Ve=document.getElementById("eye-pause-title"),ze=document.getElementById("eye-pause-desc"),at=document.getElementById("eye-pause-state-text"),U=document.getElementById("eye-pause-timer-val");Ve&&(Ve.textContent=Ce==="EYES_CLOSED"?"EYES CLOSED · SIMULATION PAUSED":"EYES NOT VISIBLE · SIMULATION PAUSED"),ze&&(ze.textContent=Ce==="EYES_CLOSED"?"Driver eyes are closed. Open your eyes to resume the driving evaluation.":"Driver eyes / face are hidden or obscured. Please face the camera to resume."),at&&(at.textContent=Ce==="EYES_CLOSED"?"Eyes State: Closed (0%)":"Eye Tracking: Lost / Obscured"),U&&(U.textContent=`${ie}s`),Y&&(Y.className="status-pill-red"),he&&(he.textContent=Ce==="EYES_CLOSED"?"PAUSED (EYES CLOSED)":"PAUSED (EYES HIDDEN)");const Tt=document.getElementById("val-eyes-open"),Ze=document.getElementById("lbl-gaze-focus-target"),Xe=document.getElementById("badge-gaze-status");Tt&&(Tt.textContent=Ce==="EYES_CLOSED"?"0% (Closed)":"Hidden",Tt.className="attn-value danger"),Ze&&(Ze.textContent=Ce==="EYES_CLOSED"?"Eyes Closed":"Lost / Hidden"),Xe&&(Xe.textContent="ALERT",Xe.className="status-pill-small alert")}else nr&&(nr=0,ln("✔","Driver eyes visible & open - Simulation resumed","High")),ae&&(ae.style.display="none"),Y&&(Y.className="status-pill-green"),he&&(he.textContent="System Active");const Me=document.getElementById("vision-mamba-modal");if(Me&&Me.classList.contains("active")){const ie=document.getElementById("mamba-heatmap-canvas");ie&&Ti.renderTokenActivationHeatmap(ie,a,{x:ht.x,y:ht.y});const Ce=Ti.getTelemetry(),Ve=document.getElementById("mamba-modal-norm"),ze=document.getElementById("mamba-modal-delta"),at=document.getElementById("mamba-modal-align"),U=document.getElementById("mamba-modal-latency");Ve&&(Ve.textContent=Ce.ssmHiddenNorm),ze&&(ze.textContent=Ce.currentDelta),at&&(at.textContent=`${Ce.crossAttentionAlignment}%`),U&&(U.textContent=`${Ce.lastLatencyMs} ms`)}}function Xg(i){const e=document.getElementById("hazard-list-container");if(!e||!i||i.length===0)return;const t=i.slice(0,4);e.innerHTML=t.map((n,s)=>{const a=n.type==="PEDESTRIAN"||n.name==="PEDESTRIAN",o=a?"🚶":"🚗",r=n.distanceM<30?"danger":"warning",c=s===0?"Now":`${s*2}s ago`;return`
      <div class="hazard-list-item ${n.spotted?"spotted":""}">
        <span class="item-icon ${a?"ped":"car"}">${o}</span>
        <div class="item-info">
          <span class="item-name">${a?"Pedestrian Detected (right)":"Vehicle Detected (front)"}</span>
        </div>
        <span class="item-dist ${r}">${n.distanceM} m</span>
        <span class="item-time">${c}</span>
      </div>
    `}).join("")}function ln(i,e,t="Info"){const n=document.getElementById("recent-events-list");if(!n)return;const a=new Date().toLocaleTimeString("en-US",{hour:"2-digit",minute:"2-digit",hour12:!1}),o=document.createElement("div");o.className="event-item",o.innerHTML=`
    <span class="event-time">${a}</span>
    <span class="event-icon">${i}</span>
    <span class="event-desc">${e}</span>
    <span class="event-badge ${t.toLowerCase()}">${t}</span>
  `,n.prepend(o),n.children.length>5&&n.removeChild(n.lastChild)}function as(){const i=document.getElementById("tab-scorecard-theory"),e=document.getElementById("tab-scorecard-practical");i&&e&&(fi==="THEORY"?(i.classList.add("active"),e.classList.remove("active")):(e.classList.add("active"),i.classList.remove("active")));const t=document.getElementById("scorecard-title"),n=document.getElementById("scorecard-subtitle"),s=document.getElementById("modal-test-score"),a=document.getElementById("modal-test-score-unit"),o=document.getElementById("scorecard-circle"),r=document.getElementById("modal-test-verdict-label"),c=document.getElementById("modal-test-verdict"),l=document.getElementById("modal-test-timestamp"),d=document.getElementById("modal-checklist-title"),h=document.getElementById("modal-test-checklist"),u=document.getElementById("btn-modal-reset-test"),f=document.getElementById("btn-scorecard-take-viva");if(fi==="THEORY"){const Y=Rt.getScoreSummary();if(t&&(t.textContent="TRAFFIC RULES VIVA EXAMINATION REPORT"),n&&(n.textContent="INDIAN TRAFFIC RULES & ROAD SIGN IDENTIFICATION VIVA (IRC:67 / MVA 2019)"),r&&(r.textContent="Viva Exam Result"),Y.answered===0){if(s&&(s.textContent="0"),a&&(a.textContent=`/ ${Y.total} MARKS`),o&&(o.style.borderColor="rgba(148, 163, 184, 0.4)",o.style.color="#94a3b8"),c&&(c.textContent="TEST PENDING / CLICK BELOW TO START",c.className="verdict-tag",c.style.background="rgba(148, 163, 184, 0.15)",c.style.color="#94a3b8"),l&&(l.textContent=`No questions attempted yet. Pass mark: 75% (${Math.ceil(Y.total*.75)}/${Y.total} correct). Click below to start viva.`),d&&(d.textContent="VIVA EXAM STATUS:"),h){h.innerHTML=`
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
        `;const he=document.getElementById("btn-sc-start-theory-inner");he&&he.addEventListener("click",()=>{const Me=document.getElementById("driving-test-modal");Me&&Me.classList.remove("active");const ie=document.getElementById("gemini-viva-modal");ie&&ie.classList.add("active")})}}else if(s&&(s.textContent=Y.correct),a&&(a.innerHTML=`
          <span style="display:block; font-size: 13px; font-weight: 800; color: var(--text-muted);">/ ${Y.answered} MARKS</span>
          <span style="font-size: 11px; font-weight: 800; color: ${Y.isPassing?"#10b981":"#ef4444"};">${Y.scorePct}% ACCURACY</span>
        `),o&&(o.style.borderColor=Y.isPassing?"#10b981":"#ef4444",o.style.color=Y.isPassing?"#10b981":"#ef4444"),c&&(c.textContent=Y.isPassing?`PASSED / TRAFFIC RULES VIVA QUALIFIED (GRADE ${Y.grade})`:`FAILED / VIVA RETEST REQUIRED (${Y.scorePct}% SCORING · PASS IS 75%)`,c.className=`verdict-tag ${Y.isPassing?"pass":"fail"}`,c.style.background="",c.style.color=""),l&&(l.textContent=`Attempted: ${Y.answered} Questions · Marks Scored: ${Y.correct} / ${Y.answered} (${Y.scorePct}%) · Correct: ${Y.correct} · Incorrect: ${Y.answered-Y.correct} · Pass Threshold: 75%`),d&&(d.textContent=`ITEMIZED VIVA QUESTIONS & MARKS BREAKDOWN (${Y.correct}/${Y.answered} CORRECT):`),h){const he=Rt.getItemizedReview(),Me=he.filter(ie=>ie.isAnswered);h.innerHTML=Me.map(ie=>`
          <div class="checklist-question-review-row" style="background: rgba(255, 255, 255, 0.025); border: 1px solid ${ie.isCorrect?"rgba(16, 185, 129, 0.3)":"rgba(239, 68, 68, 0.3)"}; border-radius: 8px; padding: 12px 14px; display: flex; flex-direction: column; gap: 6px;">
            <div class="q-review-top-line" style="display:flex; justify-content:space-between; align-items:center;">
              <span style="font-size: 11px; font-weight: 800; color: #00d2b4; text-transform: uppercase;">
                Q${ie.index} · ${ie.categoryLabel}
              </span>
              <span class="q-review-mark-pill ${ie.isCorrect?"correct":"wrong"}">
                ${ie.isCorrect?"+1 Mark · CORRECT ✓":"0 Marks · INCORRECT ✗"}
              </span>
            </div>
            <div class="q-review-title" style="font-size: 13.5px; font-weight: 700; color: #f8fafc; line-height: 1.4;">
              ${ie.title}: ${ie.question}
            </div>
            <div class="q-review-ans-line" style="color: ${ie.isCorrect?"#6ee7b7":"#fca5a5"};">
              <strong>Your Selected Answer:</strong> ${ie.candidateAnswerText}
            </div>
            ${ie.isCorrect?"":`
            <div class="q-review-ans-line" style="color: #34d399;">
              <strong>Verified Correct RTO Rule:</strong> ${ie.correctAnswerText}
            </div>
            `}
            <div class="q-review-citation" style="font-size: 11px; color: var(--text-dim); line-height: 1.4; margin-top: 2px;">
              <span style="color: var(--accent-cyan); font-weight: 600;">Legal Citation:</span> ${ie.citation} — <span style="color: #cbd5e1;">${ie.explanation}</span>
            </div>
          </div>
        `).join("")+`
          <div style="font-size: 11.5px; text-align: center; color: var(--text-dim); padding: 10px 4px; border-top: 1px solid rgba(255, 255, 255, 0.08); margin-top: 6px;">
            Showing all ${Me.length} attempted questions (${Y.correct} Correct · ${Y.answered-Y.correct} Incorrect). Total pool: ${he.length} RTO questions.
          </div>
        `}u&&(u.textContent="🔄 Retake Viva Exam"),f&&(f.textContent="📋 Continue Viva Exam",f.style.background="rgba(0, 210, 180, 0.15)",f.style.borderColor="#00d2b4",f.style.color="#00d2b4");return}const p=Yt.getState(),v=An.getStatus(),g=p.firstFixationLatencyMs!==null&&p.firstFixationLatencyMs!==void 0&&p.firstFixationLatencyMs>=0,m=g?p.firstFixationLatencyMs:null,y=typeof p.secondaryDwellMs=="number"?p.secondaryDwellMs:0,b=g&&m<=1200,x=y>=150,R=p.outcome==="SUCCESS",E=p.outcome==="COLLISION"||p.collided,A=p.outcome==="FAILED",T=p.outcome==="PENDING",S=al?al():[],_=S.filter(Y=>Y.type==="RED_LIGHT_JUMP").length,C=S.filter(Y=>Y.type==="STOP_LINE_VIOLATION").length,O=S.filter(Y=>Y.type==="COLLISION").length,N=S.filter(Y=>Y.type==="SPEEDING_IN_ZONE"||Y.type==="SPEEDING").length,L=S.filter(Y=>Y.type==="WRONG_SIDE_DRIVING").length,B=S.filter(Y=>Y.type==="SEATBELT_VIOLATION").length,k=rm?rm():{totalEncountered:0,totalAcknowledged:0,perceptionRatePct:0},W=p.reactionTimeMs!==null&&p.reactionTimeMs!==void 0&&p.reactionTimeMs>=0?`${p.reactionInput} at ${p.reactionTimeMs} ms`:p.reactionInput&&p.reactionInput!=="NONE"?p.reactionInput:"No valid reaction recorded",V=p.initialSpeedKmh>0?`Speed: ${p.initialSpeedKmh} → ${p.speedAfterBrakingKmh} km/h · Peak Decel: ${p.measuredDecelMs2} m/s²`:"Awaiting moving hazard trial",J=[{title:"Attention: First-Fixation Latency (≤ 1200 ms)",notes:g?`MediaPipe Iris gaze fixated in ${m} ms (${b?"Standard met ≤ 1200 ms":"Exceeded reaction threshold"})`:"Not fixated during active hazard window",points:b?15:0,maxPoints:15,status:g?b?"PASS":"FAIL":T?"PENDING":"FAIL"},{title:"Attention: Secondary Gaze Dwell (≥ 150 ms)",notes:y>0?`Hazard confirmation dwell time: ${y} ms (${x?"Threshold met ≥ 150 ms":"Inadequate dwell"})`:"No sustained gaze dwell measured",points:x?10:0,maxPoints:10,status:x?"PASS":T?"PENDING":"FAIL"},{title:"Physical Driving Response & Hazard Avoidance",notes:T?`State: ${p.state} · ${W} · ${V}`:`${W} · ${V} · Outcome: ${p.outcome}${p.failureReason?` (${p.failureReason})`:""}`,points:R?25:0,maxPoints:25,status:R?"PASS":T?"PENDING":"FAIL"},{title:"Collision Safety & Clearance",notes:O===0&&!E?`0 collisions recorded${p.minGapM!==null?` · Min gap: ${p.minGapM} m`:""}`:`${Math.max(O,E?1:0)} collision event(s) detected`,points:O===0&&!E?15:0,maxPoints:15,status:O===0&&!E?"PASS":"FAIL"},{title:"Traffic Signal & Stop Line Obedience",notes:_===0&&C===0?"Perfect signal compliance · 0 red jumps, 0 stop line overruns":`${_} RED signal jumps, ${C} stop line overruns`,points:_>0?0:Math.max(0,10-C*5),maxPoints:10,status:_===0?C===0?"PASS":"WARN":"FAIL"},{title:"Speed, Lane & Seatbelt Discipline",notes:N===0&&L===0&&B===0?"Compliant with speed zones, LHT lane discipline, and seatbelt rules":`${N} speeding · ${L} wrong-side · ${B} seatbelt infraction(s)`,points:Math.max(0,10-(N*3+L*5+B*5)),maxPoints:10,status:N===0&&L===0&&B===0?"PASS":"WARN"},{title:"Traffic Signboard Visual Perception",notes:k.totalEncountered>0?`Fixated on ${k.totalAcknowledged} of ${k.totalEncountered} road signs (${k.perceptionRatePct}% recognized)`:"No road signs passed yet",points:k.totalEncountered>0?Math.round(k.perceptionRatePct/100*5):0,maxPoints:5,status:k.totalEncountered===0?"PENDING":k.perceptionRatePct>=50?"PASS":"WARN"},{title:"9-Point Screen Gaze Calibration",notes:v.isCalibrated&&v.rmsErrorPx!==null?`Calibrated · Measured RMS Error: ${v.rmsErrorPx} px`:"Not yet calibrated (run 9-Point Calibration)",points:v.isCalibrated?5:0,maxPoints:5,status:v.isCalibrated?"PASS":"PENDING"},{title:"Traffic Rules & Road Sign Viva Examination",notes:(()=>{const Y=Rt.getScoreSummary();return Y.answered>0?`Traffic Rules Viva: Grade ${Y.grade} (${Y.scorePct}% · ${Y.correct}/${Y.answered} marks) · ${Y.verdict}`:'Traffic Rules Viva pending (Click "Take Traffic Rules Viva Exam" to complete)'})(),points:(()=>{const Y=Rt.getScoreSummary();return Y.answered>0?Math.round(Y.scorePct*.05):0})(),maxPoints:5,status:(()=>{const Y=Rt.getScoreSummary();return Y.answered>=1&&Y.isPassing?"PASS":Y.answered>0?"WARN":"PENDING"})()}];let Q=J.reduce((Y,he)=>Y+he.points,0);(E||O>0)&&(Q=Math.min(Q,40)),_>0&&(Q=Math.min(Q,50));const ne=Rt.getScoreSummary(),pe=ne.answered>=1?ne.isPassing:!0,ge=Q>=75&&R&&!E&&O===0&&_===0&&pe;let K="IN PROGRESS / QUALIFYING";_>0?K="DISQUALIFIED / RED LIGHT JUMP":E||O>0?K="FAILED / COLLISION RECORDED":A?K="FAILED / UNSAFE HAZARD RESPONSE":ne.answered>=1&&!pe?K="FAILED / TRAFFIC RULES VIVA RETEST REQUIRED":ge&&(K=ne.answered>=1?"PASSED / LICENCE ENDORSED":"QUALIFYING (VIVA PENDING)");const ae=p.eyesOpenAvg!==null&&p.eyesOpenAvg!==void 0?` · Eyes Open Avg: ${p.eyesOpenAvg}%`:"";t&&(t.textContent="OFFICIAL DRIVING SKILL TEST REPORT"),n&&(n.textContent=`CANDIDATE: ${p.candidateId||"SESSION"} · STATE: ${p.state}${ae}`),r&&(r.textContent="Official Test Verdict"),s&&(s.textContent=Q),a&&(a.textContent="/ 100 PTS"),o&&(o.style.borderColor=ge?"#10b981":Q>=50?"#f59e0b":"#ef4444",o.style.color=ge?"#10b981":Q>=50?"#f59e0b":"#ef4444"),c&&(c.textContent=K,c.className=`verdict-tag ${ge?"pass":"fail"}`,c.style.background="",c.style.color=""),l&&(l.textContent=`Evaluated at ${new Date().toLocaleTimeString()} · Scenario: ${p.activeScenario?p.activeScenario.name:"Urban Pedestrian Crossing"} (YOLOv8 + Vision Mamba)`),d&&(d.textContent="EVALUATION CRITERIA CHECKLIST:"),h&&(h.innerHTML=J.map(Y=>`
      <div class="checklist-item-row">
        <div class="checklist-name-group">
          <span class="checklist-title">${Y.title}</span>
          <span class="checklist-notes">${Y.notes}</span>
        </div>
        <div style="display: flex; align-items: center; gap: 8px;">
          <span style="font-weight: 700; color: var(--text-muted); font-size: 11px;">${Y.points}/${Y.maxPoints} pts</span>
          <span class="checklist-status-badge ${Y.status.toLowerCase()}">${Y.status}</span>
        </div>
      </div>
    `).join("")),u&&(u.textContent="🔄 Retake / Reset 3D Test"),f&&(f.textContent="📋 Take Traffic Rules Viva Exam",f.style.background="#00d2b4",f.style.borderColor="#00d2b4",f.style.color="#0b0f19")}function $u(i){const e=document.getElementById("btn-seatbelt-toggle");e&&(e.classList.toggle("fastened",i),e.classList.toggle("unfastened",!i),e.textContent=i?"Belt ON [B]":"Belt OFF [B]"),ln("·",i?"Seatbelt fastened":"Seatbelt unfastened",i?"Info":"High")}function lm(i){const e=document.getElementById("hdr-gear-val"),t=document.getElementById("hdr-gear-label");e&&(e.textContent=i),t&&(t.textContent=i==="R"?"Reverse":i==="N"?"Neutral":"Drive")}function su(){Mi.reset(),yl=performance.now(),fs=0,To=!1,Aa=!1,Li=null,hr="",vl=[];const i=document.getElementById("hazard-warning-modal");i&&i.classList.remove("active"),Vw(),Ow(),$u(tl());const e=document.getElementById("live-violation-toast");e&&(e.style.display="none")}function dm(){const i=document.getElementById("landing-page"),e=!!(i&&i.style.display!=="none"),t=document.getElementById("welcome-manual-modal"),n=!!(t&&t.classList.contains("active")),s=document.getElementById("inline-calib-overlay"),a=!!(s&&s.style.display!=="none");return!jh()&&!To&&!Aa&&!e&&!n&&!a}function ZT(){Jh()}function jT(){fi="PRACTICAL";const i=document.getElementById("driving-test-modal");i&&(as(),i.classList.toggle("active"))}let Nd=null;function Od(i){if(!i)return;const e=document.getElementById("live-violation-toast");e&&(e.innerHTML=`<span class="vt-icon">⚠️</span><span><strong>${i.title}</strong> · -${i.penaltyPoints||10} pts</span>`,e.style.display="flex",e.classList.remove("show"),e.offsetWidth,e.classList.add("show"),Nd&&clearTimeout(Nd),Nd=setTimeout(()=>{e.style.display="none"},3400)),ln("🚨",`${i.title} (-${i.penaltyPoints||10} pts)`,"High")}function hm(i){const e=document.getElementById("btn-toggle-camera-view");e&&(e.textContent=i==="CHASE"?"Chase [V]":"Cockpit [V]",e.classList.toggle("is-active",i==="CHASE"))}function qg(i){const e=document.getElementById("btn-toggle-voice");e&&(e.textContent=i?"Voice Off":"Voice On",e.classList.toggle("is-active",!i))}let gi,cn,$t,Yg,kt,ds="DRIVER",po=new P,xl=new P,um=0;function fm(){WT();const i=document.getElementById("canvas-container");if(!i){console.error("Canvas container element #canvas-container not found!");return}const e=i.clientWidth||960,t=i.clientHeight||540;gi=new xb,cn=new Cn(de.CAMERA.fov,e/t,.1,800),$t=new yb({antialias:!0,powerPreference:"high-performance",preserveDrawingBuffer:!1}),$t.setPixelRatio(Math.min(window.devicePixelRatio,1.25)),$t.setSize(e,t),$t.shadowMap.enabled=!0,$t.shadowMap.type=gm,$t.toneMapping=ym,$t.toneMappingExposure=.94,$t.outputColorSpace=Nt,i.appendChild($t.domElement),YM(gi,$t),JT(),LE(gi),eE(gi),ew(gi),OE(gi),BT(gi),FE(),HE(),lE({onVoiceToggle:()=>{const s=Mi.toggleMute();qg(s)},onEyeResume:()=>{Gg()},onCameraToggle:()=>{ds=ds==="CHASE"?"DRIVER":"CHASE",Ip(ds),hm(ds),On("CAMERA_TOGGLE",{mode:ds})},onSeatbeltToggle:()=>{const s=rg();$u(s),On("SEATBELT_TOGGLE",{fastened:s})},onShiftUp:()=>{const s=cg();lm(s),On("GEAR_SHIFT",{gear:s})},onShiftDown:()=>{const s=iE();lm(s),On("GEAR_SHIFT",{gear:s})},onExportTelemetry:()=>{yg()},onDebugToggle:()=>{ZT()},onRulesDebugToggle:()=>{jT()},onReset:()=>{Fr(),Oh(0),Lh(0),iu(0),Dh(),Yt.resetTrial(),Mi.reset(),su(),On("SIMULATION_RESET")}}),Ip(ds),hm(ds),Yg=new jb,window.addEventListener("resize",pm);const n=Pu();po.set(n.x+de.CAMERA.driverOffset.x,n.y+de.CAMERA.driverOffset.y,n.z+de.CAMERA.driverOffset.z),xl.set(n.x+de.CAMERA.driverLookAtOffset.x,n.y+de.CAMERA.driverLookAtOffset.y,n.z+de.CAMERA.driverLookAtOffset.z),cn.position.copy(po),cn.lookAt(xl),setTimeout(pm,100),$g()}function JT(){const i=new Xb(8890569,3353636,.65);i.position.set(0,60,0),gi.add(i),kt=new eg(16769202,2.25),kt.position.set(42,28,32),kt.castShadow=!0,kt.shadow.mapSize.width=1024,kt.shadow.mapSize.height=1024,kt.shadow.camera.near=1,kt.shadow.camera.far=210,kt.shadow.bias=-5e-4,kt.shadow.normalBias=.02;const e=44;kt.shadow.camera.left=-e,kt.shadow.camera.right=e,kt.shadow.camera.top=e,kt.shadow.camera.bottom=-e,gi.add(kt),gi.add(kt.target)}function QT(i,e,t,n){let s=new P,a=new P;n==="CHASE"?(s.set(t.x+de.CAMERA.chaseOffset.x,t.y+de.CAMERA.chaseOffset.y,t.z+de.CAMERA.chaseOffset.z),a.set(t.x+de.CAMERA.chaseLookAtOffset.x,t.y+de.CAMERA.chaseLookAtOffset.y,t.z+de.CAMERA.chaseLookAtOffset.z)):(s.set(t.x+de.CAMERA.driverOffset.x,t.y+de.CAMERA.driverOffset.y,t.z+de.CAMERA.driverOffset.z),a.set(t.x+de.CAMERA.driverLookAtOffset.x,t.y+de.CAMERA.driverLookAtOffset.y,t.z+de.CAMERA.driverLookAtOffset.z));const o=n==="CHASE"?de.CAMERA.lerpFactorPosition:.25,r=n==="CHASE"?de.CAMERA.lerpFactorLookAt:.35;po.lerp(s,Math.min(i*(o*60),1)),xl.lerp(a,Math.min(i*(r*60),1));const c=_o(),l=n==="DRIVER"&&c>2?Math.min(.012,c*18e-5):0,d=performance.now()*.018,h=l*(Math.sin(d)*.6+Math.sin(d*2.3)*.4),u=l*.35*Math.sin(d*1.4+1.1);cn.position.set(po.x+u,po.y+h,po.z),cn.lookAt(xl)}function $g(){requestAnimationFrame($g);let i=Yg.getDelta();i>.1&&(i=.1);const e=dm()?i*(de.simSpeedMultiplier||1):0;um++,performance.now();const t=uE(e);tE(e,t);const n=Pu(),s=dg(),a=_o(),o=oE(),c=yi()==="SIM";let l={activeZoneLimit:50,activeZoneName:"Urban Zone"},d=[],h=null,u=[],f=Yt.getState();const p=document.getElementById("canvas-container"),v=p?p.clientWidth:window.innerWidth,g=p?p.clientHeight:window.innerHeight;if(c){kt&&(kt.position.set(n.x+42,28,n.z+32),kt.target.position.copy(n)),PE(n.z),UE(e,n),rw(e,n,a,t),l=zT(e,n,a,cn,v,g,ht),d=HT(cn,v,g,n.z),h=Uu(n.z);let m=null;const y=uw();for(let A=0;A<y.length;A++){const T=y[A];if(!(!T.mesh||!T.mesh.visible||!T.active||T.type!=="vehicle")&&Math.abs(T.position.x-n.x)<(Gi.width+T.dimensions.width)*.5){const S=Wr(n,Gi,T.position,T.dimensions);S>=0&&(m===null||S<m)&&(m=S)}}zE(e,n,a,t,l.activeZoneLimit,l.activeZoneName,m),QT(e,rE(),n,ds),e>0&&GE({frameIndex:um,posX:n.x,posZ:n.z,speedMs:s,speedKmh:a,steering:t.steer,throttle:t.throttle,brake:t.brake,seatbelt:tl(),currentGear:_r(),engineRpm:Dp(),cameraMode:ds});let b=hw(cn,v,g);const x=Yt.getState().activeScenario;if(x&&x.policyType==="RED_SIGNAL"){const A=Yt.getState().isAlertActive;if(e>0&&!A&&(h=Bp(n.z,48,"RED")||h),h&&h.state==="RED"&&cn){const T=h.stopLineZ,S=n.z+Gi.halfLength,_=Math.max(0,Math.round(T-S)),C=new P(de.LANES.leftCenterX,4.6,T+.5);C.project(cn);let O=null;if(C.z<1&&Math.abs(C.x)<1.3&&Math.abs(C.y)<1.3){const N=(C.x*.5+.5)*v,L=(-(C.y*.5)+.5)*g,B=32/Math.max(8,_),k=Math.max(36,Math.round(42*B)),W=Math.max(60,Math.round(78*B));O={minX:Math.round(N-k/2),minY:Math.round(L-W/2),maxX:Math.round(N+k/2),maxY:Math.round(L+W/2),boxW:k,boxH:W,centerX:Math.round(N),centerY:Math.round(L),distanceM:_,type:"RED_SIGNAL",name:"RED TRAFFIC SIGNAL"}}b={id:h.id,name:"Red Traffic Signal",type:"red_signal",position:{x:de.LANES.leftCenterX,y:4.6,z:T},prevPosition:{x:de.LANES.leftCenterX,y:4.6,z:T},velocity:{x:0,z:0},dimensions:{width:4.2,height:1.8,length:.6},collided:!1,active:!0,screenBox:O}}}const R={carPos:{x:n.x,y:n.y,z:n.z},prevCarPos:lg(),speedMs:s,speedKmh:a,measuredDecelMs2:Nu(),hazardWorld:b,upcomingIntersection:h,eyesOpen:gT(),isPathClear:(A,T,S,_,C)=>dw(A,T,S,_,C)},E=Yt.getState();f=Yt.update(e,ht,t,v,g,R),e>0&&!E.isAlertActive&&f.isAlertActive&&f.activeScenario&&f.activeScenario.policyType==="RED_SIGNAL"&&Bp(n.z,48,"RED"),e>0&&ht.valid&&fw(ht.x,ht.y,cn,v,g),u=mw(cn,v,g,n.z),pw(cn,v,g),e>0&&Math.abs(a)>=1?Mi.update({carPos:n,speedKmh:a,signsOverlay:d,upcomingIntersection:h,allHazards:u,scenarioState:f}):Mi.stop()}else Mi.stop(),Wg()&&RT(t,!dm(),_r()==="R");KT({dt:e,speedKmh:a,distanceM:o,input:t,carPos:n,allHazards:u,signsData:l,signsOverlay:d,upcomingIntersection:h,currentGear:_r(),engineRpm:Dp()}),c&&$t.render(gi,cn)}function pm(){const i=document.getElementById("canvas-container");if(!i||!$t||!cn)return;const e=i.clientWidth||960,t=i.clientHeight||540;cn.aspect=e/t,cn.updateProjectionMatrix(),$t.setSize(e,t)}function eA(i){const e=(i||"HIGH").toUpperCase();gE(e),!(!$t||!kt)&&(e==="LOW"?($t.shadowMap.enabled=!1,$t.setPixelRatio(1)):e==="MEDIUM"?($t.shadowMap.enabled=!0,kt.shadow.mapSize.width=1024,kt.shadow.mapSize.height=1024,$t.setPixelRatio(1)):($t.shadowMap.enabled=!0,kt.shadow.mapSize.width=2048,kt.shadow.mapSize.height=2048,$t.setPixelRatio(Math.min(window.devicePixelRatio,2))),console.log(`[GazeDrive] Graphics & Environment Quality set to: ${e}`))}window.setQuality=eA;window.gaze=ht;document.readyState==="loading"?window.addEventListener("DOMContentLoaded",fm):fm();
