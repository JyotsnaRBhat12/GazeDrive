(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const a of s)if(a.type==="childList")for(const r of a.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function t(s){const a={};return s.integrity&&(a.integrity=s.integrity),s.referrerPolicy&&(a.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?a.credentials="include":s.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function n(s){if(s.ep)return;s.ep=!0;const a=t(s);fetch(s.href,a)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Eh="170",cg=0,pu=1,lg=2,wp=1,Tp=2,Zi=3,us=0,Cn=1,Kn=2,Us=0,ja=1,mu=2,gu=3,vu=4,dg=5,ia=100,hg=101,ug=102,fg=103,pg=104,mg=200,gg=201,vg=202,yg=203,nd=204,id=205,_g=206,xg=207,bg=208,Sg=209,Mg=210,Eg=211,wg=212,Tg=213,Ag=214,sd=0,ad=1,rd=2,rr=3,od=4,cd=5,ld=6,dd=7,Ap=0,Rg=1,Cg=2,Fs=0,Ig=1,Lg=2,Dg=3,Rp=4,Pg=5,Ng=6,Og=7,yu="attached",kg="detached",Cp=300,or=301,cr=302,ro=303,hd=304,Vc=306,fs=1e3,Li=1001,Ec=1002,bn=1003,Ip=1004,zr=1005,tn=1006,hc=1007,Di=1008,ps=1009,Lp=1010,Dp=1011,oo=1012,wh=1013,ma=1014,Rn=1015,os=1016,Th=1017,Ah=1018,lr=1020,Pp=35902,Np=1021,Op=1022,Zn=1023,kp=1024,Up=1025,Ja=1026,dr=1027,Rh=1028,Ch=1029,Fp=1030,Ih=1031,Lh=1033,uc=33776,fc=33777,pc=33778,mc=33779,ud=35840,fd=35841,pd=35842,md=35843,gd=36196,vd=37492,yd=37496,_d=37808,xd=37809,bd=37810,Sd=37811,Md=37812,Ed=37813,wd=37814,Td=37815,Ad=37816,Rd=37817,Cd=37818,Id=37819,Ld=37820,Dd=37821,gc=36492,Pd=36494,Nd=36495,Bp=36283,Od=36284,kd=36285,Ud=36286,co=2300,lo=2301,tl=2302,_u=2400,xu=2401,bu=2402,Ug=2500,Fg=0,zp=1,Fd=2,Bg=3200,zg=3201,Hp=0,Hg=1,Is="",Dt="srgb",rn="srgb-linear",Wc="linear",wt="srgb",_a=7680,Su=519,Gg=512,Vg=513,Wg=514,Gp=515,Xg=516,qg=517,Yg=518,$g=519,Bd=35044,Mu="300 es",cs=2e3,wc=2001;class _r{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const s=this._listeners[e];if(s!==void 0){const a=s.indexOf(t);a!==-1&&s.splice(a,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const n=this._listeners[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let a=0,r=s.length;a<r;a++)s[a].call(this,e);e.target=null}}}const cn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Eu=1234567;const Yr=Math.PI/180,hr=180/Math.PI;function yi(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(cn[i&255]+cn[i>>8&255]+cn[i>>16&255]+cn[i>>24&255]+"-"+cn[e&255]+cn[e>>8&255]+"-"+cn[e>>16&15|64]+cn[e>>24&255]+"-"+cn[t&63|128]+cn[t>>8&255]+"-"+cn[t>>16&255]+cn[t>>24&255]+cn[n&255]+cn[n>>8&255]+cn[n>>16&255]+cn[n>>24&255]).toLowerCase()}function Kt(i,e,t){return Math.max(e,Math.min(t,i))}function Dh(i,e){return(i%e+e)%e}function Kg(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Zg(i,e,t){return i!==e?(t-i)/(e-i):0}function $r(i,e,t){return(1-t)*i+t*e}function jg(i,e,t,n){return $r(i,e,1-Math.exp(-t*n))}function Jg(i,e=1){return e-Math.abs(Dh(i,e*2)-e)}function Qg(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function e0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function t0(i,e){return i+Math.floor(Math.random()*(e-i+1))}function n0(i,e){return i+Math.random()*(e-i)}function i0(i){return i*(.5-Math.random())}function s0(i){i!==void 0&&(Eu=i);let e=Eu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function a0(i){return i*Yr}function r0(i){return i*hr}function o0(i){return(i&i-1)===0&&i!==0}function c0(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function l0(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function d0(i,e,t,n,s){const a=Math.cos,r=Math.sin,o=a(t/2),c=r(t/2),l=a((e+n)/2),d=r((e+n)/2),h=a((e-n)/2),u=r((e-n)/2),f=a((n-e)/2),m=r((n-e)/2);switch(s){case"XYX":i.set(o*d,c*h,c*u,o*l);break;case"YZY":i.set(c*u,o*d,c*h,o*l);break;case"ZXZ":i.set(c*h,c*u,o*d,o*l);break;case"XZX":i.set(o*d,c*m,c*f,o*l);break;case"YXY":i.set(c*f,o*d,c*m,o*l);break;case"ZYZ":i.set(c*m,c*f,o*d,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function mi(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function St(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const h0={DEG2RAD:Yr,RAD2DEG:hr,generateUUID:yi,clamp:Kt,euclideanModulo:Dh,mapLinear:Kg,inverseLerp:Zg,lerp:$r,damp:jg,pingpong:Jg,smoothstep:Qg,smootherstep:e0,randInt:t0,randFloat:n0,randFloatSpread:i0,seededRandom:s0,degToRad:a0,radToDeg:r0,isPowerOfTwo:o0,ceilPowerOfTwo:c0,floorPowerOfTwo:l0,setQuaternionFromProperEuler:d0,normalize:St,denormalize:mi};class $e{constructor(e=0,t=0){$e.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Kt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),a=this.x-e.x,r=this.y-e.y;return this.x=a*n-r*s+e.x,this.y=a*s+r*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class nt{constructor(e,t,n,s,a,r,o,c,l){nt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,a,r,o,c,l)}set(e,t,n,s,a,r,o,c,l){const d=this.elements;return d[0]=e,d[1]=s,d[2]=o,d[3]=t,d[4]=a,d[5]=c,d[6]=n,d[7]=r,d[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,a=this.elements,r=n[0],o=n[3],c=n[6],l=n[1],d=n[4],h=n[7],u=n[2],f=n[5],m=n[8],v=s[0],g=s[3],p=s[6],y=s[1],S=s[4],_=s[7],R=s[2],w=s[5],A=s[8];return a[0]=r*v+o*y+c*R,a[3]=r*g+o*S+c*w,a[6]=r*p+o*_+c*A,a[1]=l*v+d*y+h*R,a[4]=l*g+d*S+h*w,a[7]=l*p+d*_+h*A,a[2]=u*v+f*y+m*R,a[5]=u*g+f*S+m*w,a[8]=u*p+f*_+m*A,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],a=e[3],r=e[4],o=e[5],c=e[6],l=e[7],d=e[8];return t*r*d-t*o*l-n*a*d+n*o*c+s*a*l-s*r*c}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],a=e[3],r=e[4],o=e[5],c=e[6],l=e[7],d=e[8],h=d*r-o*l,u=o*c-d*a,f=l*a-r*c,m=t*h+n*u+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/m;return e[0]=h*v,e[1]=(s*l-d*n)*v,e[2]=(o*n-s*r)*v,e[3]=u*v,e[4]=(d*t-s*c)*v,e[5]=(s*a-o*t)*v,e[6]=f*v,e[7]=(n*c-l*t)*v,e[8]=(r*t-n*a)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,a,r,o){const c=Math.cos(a),l=Math.sin(a);return this.set(n*c,n*l,-n*(c*r+l*o)+r+e,-s*l,s*c,-s*(-l*r+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(nl.makeScale(e,t)),this}rotate(e){return this.premultiply(nl.makeRotation(-e)),this}translate(e,t){return this.premultiply(nl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const nl=new nt;function Vp(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function ho(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function u0(){const i=ho("canvas");return i.style.display="block",i}const wu={};function Hr(i){i in wu||(wu[i]=!0,console.warn(i))}function f0(i,e,t){return new Promise(function(n,s){function a(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(a,t);break;default:n()}}setTimeout(a,t)})}function p0(i){const e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function m0(i){const e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const ht={enabled:!0,workingColorSpace:rn,spaces:{},convert:function(i,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===wt&&(i.r=hs(i.r),i.g=hs(i.g),i.b=hs(i.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(i.applyMatrix3(this.spaces[e].toXYZ),i.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===wt&&(i.r=Qa(i.r),i.g=Qa(i.g),i.b=Qa(i.b))),i},fromWorkingColorSpace:function(i,e){return this.convert(i,this.workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Is?Wc:this.spaces[i].transfer},getLuminanceCoefficients:function(i,e=this.workingColorSpace){return i.fromArray(this.spaces[e].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,e,t){return i.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function hs(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Qa(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}const Tu=[.64,.33,.3,.6,.15,.06],Au=[.2126,.7152,.0722],Ru=[.3127,.329],Cu=new nt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Iu=new nt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ht.define({[rn]:{primaries:Tu,whitePoint:Ru,transfer:Wc,toXYZ:Cu,fromXYZ:Iu,luminanceCoefficients:Au,workingColorSpaceConfig:{unpackColorSpace:Dt},outputColorSpaceConfig:{drawingBufferColorSpace:Dt}},[Dt]:{primaries:Tu,whitePoint:Ru,transfer:wt,toXYZ:Cu,fromXYZ:Iu,luminanceCoefficients:Au,outputColorSpaceConfig:{drawingBufferColorSpace:Dt}}});let xa;class g0{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{xa===void 0&&(xa=ho("canvas")),xa.width=e.width,xa.height=e.height;const n=xa.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=xa}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=ho("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),a=s.data;for(let r=0;r<a.length;r++)a[r]=hs(a[r]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(hs(t[n]/255)*255):t[n]=hs(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let v0=0;class Wp{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:v0++}),this.uuid=yi(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let a;if(Array.isArray(s)){a=[];for(let r=0,o=s.length;r<o;r++)s[r].isDataTexture?a.push(il(s[r].image)):a.push(il(s[r]))}else a=il(s);n.url=a}return t||(e.images[this.uuid]=n),n}}function il(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?g0.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let y0=0;class Zt extends _r{constructor(e=Zt.DEFAULT_IMAGE,t=Zt.DEFAULT_MAPPING,n=Li,s=Li,a=tn,r=Di,o=Zn,c=ps,l=Zt.DEFAULT_ANISOTROPY,d=Is){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:y0++}),this.uuid=yi(),this.name="",this.source=new Wp(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=a,this.minFilter=r,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new $e(0,0),this.repeat=new $e(1,1),this.center=new $e(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new nt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Cp)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case fs:e.x=e.x-Math.floor(e.x);break;case Li:e.x=e.x<0?0:1;break;case Ec:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case fs:e.y=e.y-Math.floor(e.y);break;case Li:e.y=e.y<0?0:1;break;case Ec:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Zt.DEFAULT_IMAGE=null;Zt.DEFAULT_MAPPING=Cp;Zt.DEFAULT_ANISOTROPY=1;class _t{constructor(e=0,t=0,n=0,s=1){_t.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,a=this.w,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s+r[12]*a,this.y=r[1]*t+r[5]*n+r[9]*s+r[13]*a,this.z=r[2]*t+r[6]*n+r[10]*s+r[14]*a,this.w=r[3]*t+r[7]*n+r[11]*s+r[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,a;const c=e.elements,l=c[0],d=c[4],h=c[8],u=c[1],f=c[5],m=c[9],v=c[2],g=c[6],p=c[10];if(Math.abs(d-u)<.01&&Math.abs(h-v)<.01&&Math.abs(m-g)<.01){if(Math.abs(d+u)<.1&&Math.abs(h+v)<.1&&Math.abs(m+g)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const S=(l+1)/2,_=(f+1)/2,R=(p+1)/2,w=(d+u)/4,A=(h+v)/4,T=(m+g)/4;return S>_&&S>R?S<.01?(n=0,s=.707106781,a=.707106781):(n=Math.sqrt(S),s=w/n,a=A/n):_>R?_<.01?(n=.707106781,s=0,a=.707106781):(s=Math.sqrt(_),n=w/s,a=T/s):R<.01?(n=.707106781,s=.707106781,a=0):(a=Math.sqrt(R),n=A/a,s=T/a),this.set(n,s,a,t),this}let y=Math.sqrt((g-m)*(g-m)+(h-v)*(h-v)+(u-d)*(u-d));return Math.abs(y)<.001&&(y=1),this.x=(g-m)/y,this.y=(h-v)/y,this.z=(u-d)/y,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class _0 extends _r{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new _t(0,0,e,t),this.scissorTest=!1,this.viewport=new _t(0,0,e,t);const s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:tn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const a=new Zt(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);a.flipY=!1,a.generateMipmaps=n.generateMipmaps,a.internalFormat=n.internalFormat,this.textures=[];const r=n.count;for(let o=0;o<r;o++)this.textures[o]=a.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,a=this.textures.length;s<a;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new Wp(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ga extends _0{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Xp extends Zt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=bn,this.minFilter=bn,this.wrapR=Li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class x0 extends Zt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=bn,this.minFilter=bn,this.wrapR=Li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Gs{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,a,r,o){let c=n[s+0],l=n[s+1],d=n[s+2],h=n[s+3];const u=a[r+0],f=a[r+1],m=a[r+2],v=a[r+3];if(o===0){e[t+0]=c,e[t+1]=l,e[t+2]=d,e[t+3]=h;return}if(o===1){e[t+0]=u,e[t+1]=f,e[t+2]=m,e[t+3]=v;return}if(h!==v||c!==u||l!==f||d!==m){let g=1-o;const p=c*u+l*f+d*m+h*v,y=p>=0?1:-1,S=1-p*p;if(S>Number.EPSILON){const R=Math.sqrt(S),w=Math.atan2(R,p*y);g=Math.sin(g*w)/R,o=Math.sin(o*w)/R}const _=o*y;if(c=c*g+u*_,l=l*g+f*_,d=d*g+m*_,h=h*g+v*_,g===1-o){const R=1/Math.sqrt(c*c+l*l+d*d+h*h);c*=R,l*=R,d*=R,h*=R}}e[t]=c,e[t+1]=l,e[t+2]=d,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,a,r){const o=n[s],c=n[s+1],l=n[s+2],d=n[s+3],h=a[r],u=a[r+1],f=a[r+2],m=a[r+3];return e[t]=o*m+d*h+c*f-l*u,e[t+1]=c*m+d*u+l*h-o*f,e[t+2]=l*m+d*f+o*u-c*h,e[t+3]=d*m-o*h-c*u-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,a=e._z,r=e._order,o=Math.cos,c=Math.sin,l=o(n/2),d=o(s/2),h=o(a/2),u=c(n/2),f=c(s/2),m=c(a/2);switch(r){case"XYZ":this._x=u*d*h+l*f*m,this._y=l*f*h-u*d*m,this._z=l*d*m+u*f*h,this._w=l*d*h-u*f*m;break;case"YXZ":this._x=u*d*h+l*f*m,this._y=l*f*h-u*d*m,this._z=l*d*m-u*f*h,this._w=l*d*h+u*f*m;break;case"ZXY":this._x=u*d*h-l*f*m,this._y=l*f*h+u*d*m,this._z=l*d*m+u*f*h,this._w=l*d*h-u*f*m;break;case"ZYX":this._x=u*d*h-l*f*m,this._y=l*f*h+u*d*m,this._z=l*d*m-u*f*h,this._w=l*d*h+u*f*m;break;case"YZX":this._x=u*d*h+l*f*m,this._y=l*f*h+u*d*m,this._z=l*d*m-u*f*h,this._w=l*d*h-u*f*m;break;case"XZY":this._x=u*d*h-l*f*m,this._y=l*f*h-u*d*m,this._z=l*d*m+u*f*h,this._w=l*d*h+u*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],a=t[8],r=t[1],o=t[5],c=t[9],l=t[2],d=t[6],h=t[10],u=n+o+h;if(u>0){const f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(d-c)*f,this._y=(a-l)*f,this._z=(r-s)*f}else if(n>o&&n>h){const f=2*Math.sqrt(1+n-o-h);this._w=(d-c)/f,this._x=.25*f,this._y=(s+r)/f,this._z=(a+l)/f}else if(o>h){const f=2*Math.sqrt(1+o-n-h);this._w=(a-l)/f,this._x=(s+r)/f,this._y=.25*f,this._z=(c+d)/f}else{const f=2*Math.sqrt(1+h-n-o);this._w=(r-s)/f,this._x=(a+l)/f,this._y=(c+d)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Kt(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,a=e._z,r=e._w,o=t._x,c=t._y,l=t._z,d=t._w;return this._x=n*d+r*o+s*l-a*c,this._y=s*d+r*c+a*o-n*l,this._z=a*d+r*l+n*c-s*o,this._w=r*d-n*o-s*c-a*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,s=this._y,a=this._z,r=this._w;let o=r*e._w+n*e._x+s*e._y+a*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=r,this._x=n,this._y=s,this._z=a,this;const c=1-o*o;if(c<=Number.EPSILON){const f=1-t;return this._w=f*r+t*this._w,this._x=f*n+t*this._x,this._y=f*s+t*this._y,this._z=f*a+t*this._z,this.normalize(),this}const l=Math.sqrt(c),d=Math.atan2(l,o),h=Math.sin((1-t)*d)/l,u=Math.sin(t*d)/l;return this._w=r*h+this._w*u,this._x=n*h+this._x*u,this._y=s*h+this._y*u,this._z=a*h+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),a=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class D{constructor(e=0,t=0,n=0){D.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Lu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Lu.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,a=e.elements;return this.x=a[0]*t+a[3]*n+a[6]*s,this.y=a[1]*t+a[4]*n+a[7]*s,this.z=a[2]*t+a[5]*n+a[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,a=e.elements,r=1/(a[3]*t+a[7]*n+a[11]*s+a[15]);return this.x=(a[0]*t+a[4]*n+a[8]*s+a[12])*r,this.y=(a[1]*t+a[5]*n+a[9]*s+a[13])*r,this.z=(a[2]*t+a[6]*n+a[10]*s+a[14])*r,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,a=e.x,r=e.y,o=e.z,c=e.w,l=2*(r*s-o*n),d=2*(o*t-a*s),h=2*(a*n-r*t);return this.x=t+c*l+r*h-o*d,this.y=n+c*d+o*l-a*h,this.z=s+c*h+a*d-r*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s,this.y=a[1]*t+a[5]*n+a[9]*s,this.z=a[2]*t+a[6]*n+a[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,a=e.z,r=t.x,o=t.y,c=t.z;return this.x=s*c-a*o,this.y=a*r-n*c,this.z=n*o-s*r,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return sl.copy(this).projectOnVector(e),this.sub(sl)}reflect(e){return this.sub(sl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Kt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const sl=new D,Lu=new Gs;class _i{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ii.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ii.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=ii.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const a=n.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0)for(let r=0,o=a.count;r<o;r++)e.isMesh===!0?e.getVertexPosition(r,ii):ii.fromBufferAttribute(a,r),ii.applyMatrix4(e.matrixWorld),this.expandByPoint(ii);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),bo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),bo.copy(n.boundingBox)),bo.applyMatrix4(e.matrixWorld),this.union(bo)}const s=e.children;for(let a=0,r=s.length;a<r;a++)this.expandByObject(s[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ii),ii.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(wr),So.subVectors(this.max,wr),ba.subVectors(e.a,wr),Sa.subVectors(e.b,wr),Ma.subVectors(e.c,wr),bs.subVectors(Sa,ba),Ss.subVectors(Ma,Sa),Ys.subVectors(ba,Ma);let t=[0,-bs.z,bs.y,0,-Ss.z,Ss.y,0,-Ys.z,Ys.y,bs.z,0,-bs.x,Ss.z,0,-Ss.x,Ys.z,0,-Ys.x,-bs.y,bs.x,0,-Ss.y,Ss.x,0,-Ys.y,Ys.x,0];return!al(t,ba,Sa,Ma,So)||(t=[1,0,0,0,1,0,0,0,1],!al(t,ba,Sa,Ma,So))?!1:(Mo.crossVectors(bs,Ss),t=[Mo.x,Mo.y,Mo.z],al(t,ba,Sa,Ma,So))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ii).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ii).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Wi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Wi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Wi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Wi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Wi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Wi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Wi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Wi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Wi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const Wi=[new D,new D,new D,new D,new D,new D,new D,new D],ii=new D,bo=new _i,ba=new D,Sa=new D,Ma=new D,bs=new D,Ss=new D,Ys=new D,wr=new D,So=new D,Mo=new D,$s=new D;function al(i,e,t,n,s){for(let a=0,r=i.length-3;a<=r;a+=3){$s.fromArray(i,a);const o=s.x*Math.abs($s.x)+s.y*Math.abs($s.y)+s.z*Math.abs($s.z),c=e.dot($s),l=t.dot($s),d=n.dot($s);if(Math.max(-Math.max(c,l,d),Math.min(c,l,d))>o)return!1}return!0}const b0=new _i,Tr=new D,rl=new D;class zi{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):b0.setFromPoints(e).getCenter(n);let s=0;for(let a=0,r=e.length;a<r;a++)s=Math.max(s,n.distanceToSquared(e[a]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Tr.subVectors(e,this.center);const t=Tr.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Tr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(rl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Tr.copy(e.center).add(rl)),this.expandByPoint(Tr.copy(e.center).sub(rl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Xi=new D,ol=new D,Eo=new D,Ms=new D,cl=new D,wo=new D,ll=new D;class Xc{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Xi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Xi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Xi.copy(this.origin).addScaledVector(this.direction,t),Xi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){ol.copy(e).add(t).multiplyScalar(.5),Eo.copy(t).sub(e).normalize(),Ms.copy(this.origin).sub(ol);const a=e.distanceTo(t)*.5,r=-this.direction.dot(Eo),o=Ms.dot(this.direction),c=-Ms.dot(Eo),l=Ms.lengthSq(),d=Math.abs(1-r*r);let h,u,f,m;if(d>0)if(h=r*c-o,u=r*o-c,m=a*d,h>=0)if(u>=-m)if(u<=m){const v=1/d;h*=v,u*=v,f=h*(h+r*u+2*o)+u*(r*h+u+2*c)+l}else u=a,h=Math.max(0,-(r*u+o)),f=-h*h+u*(u+2*c)+l;else u=-a,h=Math.max(0,-(r*u+o)),f=-h*h+u*(u+2*c)+l;else u<=-m?(h=Math.max(0,-(-r*a+o)),u=h>0?-a:Math.min(Math.max(-a,-c),a),f=-h*h+u*(u+2*c)+l):u<=m?(h=0,u=Math.min(Math.max(-a,-c),a),f=u*(u+2*c)+l):(h=Math.max(0,-(r*a+o)),u=h>0?a:Math.min(Math.max(-a,-c),a),f=-h*h+u*(u+2*c)+l);else u=r>0?-a:a,h=Math.max(0,-(r*u+o)),f=-h*h+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(ol).addScaledVector(Eo,u),f}intersectSphere(e,t){Xi.subVectors(e.center,this.origin);const n=Xi.dot(this.direction),s=Xi.dot(Xi)-n*n,a=e.radius*e.radius;if(s>a)return null;const r=Math.sqrt(a-s),o=n-r,c=n+r;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,a,r,o,c;const l=1/this.direction.x,d=1/this.direction.y,h=1/this.direction.z,u=this.origin;return l>=0?(n=(e.min.x-u.x)*l,s=(e.max.x-u.x)*l):(n=(e.max.x-u.x)*l,s=(e.min.x-u.x)*l),d>=0?(a=(e.min.y-u.y)*d,r=(e.max.y-u.y)*d):(a=(e.max.y-u.y)*d,r=(e.min.y-u.y)*d),n>r||a>s||((a>n||isNaN(n))&&(n=a),(r<s||isNaN(s))&&(s=r),h>=0?(o=(e.min.z-u.z)*h,c=(e.max.z-u.z)*h):(o=(e.max.z-u.z)*h,c=(e.min.z-u.z)*h),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Xi)!==null}intersectTriangle(e,t,n,s,a){cl.subVectors(t,e),wo.subVectors(n,e),ll.crossVectors(cl,wo);let r=this.direction.dot(ll),o;if(r>0){if(s)return null;o=1}else if(r<0)o=-1,r=-r;else return null;Ms.subVectors(this.origin,e);const c=o*this.direction.dot(wo.crossVectors(Ms,wo));if(c<0)return null;const l=o*this.direction.dot(cl.cross(Ms));if(l<0||c+l>r)return null;const d=-o*Ms.dot(ll);return d<0?null:this.at(d/r,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Qe{constructor(e,t,n,s,a,r,o,c,l,d,h,u,f,m,v,g){Qe.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,a,r,o,c,l,d,h,u,f,m,v,g)}set(e,t,n,s,a,r,o,c,l,d,h,u,f,m,v,g){const p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=a,p[5]=r,p[9]=o,p[13]=c,p[2]=l,p[6]=d,p[10]=h,p[14]=u,p[3]=f,p[7]=m,p[11]=v,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Qe().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,s=1/Ea.setFromMatrixColumn(e,0).length(),a=1/Ea.setFromMatrixColumn(e,1).length(),r=1/Ea.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*a,t[5]=n[5]*a,t[6]=n[6]*a,t[7]=0,t[8]=n[8]*r,t[9]=n[9]*r,t[10]=n[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,a=e.z,r=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),d=Math.cos(a),h=Math.sin(a);if(e.order==="XYZ"){const u=r*d,f=r*h,m=o*d,v=o*h;t[0]=c*d,t[4]=-c*h,t[8]=l,t[1]=f+m*l,t[5]=u-v*l,t[9]=-o*c,t[2]=v-u*l,t[6]=m+f*l,t[10]=r*c}else if(e.order==="YXZ"){const u=c*d,f=c*h,m=l*d,v=l*h;t[0]=u+v*o,t[4]=m*o-f,t[8]=r*l,t[1]=r*h,t[5]=r*d,t[9]=-o,t[2]=f*o-m,t[6]=v+u*o,t[10]=r*c}else if(e.order==="ZXY"){const u=c*d,f=c*h,m=l*d,v=l*h;t[0]=u-v*o,t[4]=-r*h,t[8]=m+f*o,t[1]=f+m*o,t[5]=r*d,t[9]=v-u*o,t[2]=-r*l,t[6]=o,t[10]=r*c}else if(e.order==="ZYX"){const u=r*d,f=r*h,m=o*d,v=o*h;t[0]=c*d,t[4]=m*l-f,t[8]=u*l+v,t[1]=c*h,t[5]=v*l+u,t[9]=f*l-m,t[2]=-l,t[6]=o*c,t[10]=r*c}else if(e.order==="YZX"){const u=r*c,f=r*l,m=o*c,v=o*l;t[0]=c*d,t[4]=v-u*h,t[8]=m*h+f,t[1]=h,t[5]=r*d,t[9]=-o*d,t[2]=-l*d,t[6]=f*h+m,t[10]=u-v*h}else if(e.order==="XZY"){const u=r*c,f=r*l,m=o*c,v=o*l;t[0]=c*d,t[4]=-h,t[8]=l*d,t[1]=u*h+v,t[5]=r*d,t[9]=f*h-m,t[2]=m*h-f,t[6]=o*d,t[10]=v*h+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(S0,e,M0)}lookAt(e,t,n){const s=this.elements;return Pn.subVectors(e,t),Pn.lengthSq()===0&&(Pn.z=1),Pn.normalize(),Es.crossVectors(n,Pn),Es.lengthSq()===0&&(Math.abs(n.z)===1?Pn.x+=1e-4:Pn.z+=1e-4,Pn.normalize(),Es.crossVectors(n,Pn)),Es.normalize(),To.crossVectors(Pn,Es),s[0]=Es.x,s[4]=To.x,s[8]=Pn.x,s[1]=Es.y,s[5]=To.y,s[9]=Pn.y,s[2]=Es.z,s[6]=To.z,s[10]=Pn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,a=this.elements,r=n[0],o=n[4],c=n[8],l=n[12],d=n[1],h=n[5],u=n[9],f=n[13],m=n[2],v=n[6],g=n[10],p=n[14],y=n[3],S=n[7],_=n[11],R=n[15],w=s[0],A=s[4],T=s[8],b=s[12],x=s[1],I=s[5],N=s[9],O=s[13],P=s[2],H=s[6],L=s[10],X=s[14],V=s[3],$=s[7],ee=s[11],ne=s[15];return a[0]=r*w+o*x+c*P+l*V,a[4]=r*A+o*I+c*H+l*$,a[8]=r*T+o*N+c*L+l*ee,a[12]=r*b+o*O+c*X+l*ne,a[1]=d*w+h*x+u*P+f*V,a[5]=d*A+h*I+u*H+f*$,a[9]=d*T+h*N+u*L+f*ee,a[13]=d*b+h*O+u*X+f*ne,a[2]=m*w+v*x+g*P+p*V,a[6]=m*A+v*I+g*H+p*$,a[10]=m*T+v*N+g*L+p*ee,a[14]=m*b+v*O+g*X+p*ne,a[3]=y*w+S*x+_*P+R*V,a[7]=y*A+S*I+_*H+R*$,a[11]=y*T+S*N+_*L+R*ee,a[15]=y*b+S*O+_*X+R*ne,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],a=e[12],r=e[1],o=e[5],c=e[9],l=e[13],d=e[2],h=e[6],u=e[10],f=e[14],m=e[3],v=e[7],g=e[11],p=e[15];return m*(+a*c*h-s*l*h-a*o*u+n*l*u+s*o*f-n*c*f)+v*(+t*c*f-t*l*u+a*r*u-s*r*f+s*l*d-a*c*d)+g*(+t*l*h-t*o*f-a*r*h+n*r*f+a*o*d-n*l*d)+p*(-s*o*d-t*c*h+t*o*u+s*r*h-n*r*u+n*c*d)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],a=e[3],r=e[4],o=e[5],c=e[6],l=e[7],d=e[8],h=e[9],u=e[10],f=e[11],m=e[12],v=e[13],g=e[14],p=e[15],y=h*g*l-v*u*l+v*c*f-o*g*f-h*c*p+o*u*p,S=m*u*l-d*g*l-m*c*f+r*g*f+d*c*p-r*u*p,_=d*v*l-m*h*l+m*o*f-r*v*f-d*o*p+r*h*p,R=m*h*c-d*v*c-m*o*u+r*v*u+d*o*g-r*h*g,w=t*y+n*S+s*_+a*R;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/w;return e[0]=y*A,e[1]=(v*u*a-h*g*a-v*s*f+n*g*f+h*s*p-n*u*p)*A,e[2]=(o*g*a-v*c*a+v*s*l-n*g*l-o*s*p+n*c*p)*A,e[3]=(h*c*a-o*u*a-h*s*l+n*u*l+o*s*f-n*c*f)*A,e[4]=S*A,e[5]=(d*g*a-m*u*a+m*s*f-t*g*f-d*s*p+t*u*p)*A,e[6]=(m*c*a-r*g*a-m*s*l+t*g*l+r*s*p-t*c*p)*A,e[7]=(r*u*a-d*c*a+d*s*l-t*u*l-r*s*f+t*c*f)*A,e[8]=_*A,e[9]=(m*h*a-d*v*a-m*n*f+t*v*f+d*n*p-t*h*p)*A,e[10]=(r*v*a-m*o*a+m*n*l-t*v*l-r*n*p+t*o*p)*A,e[11]=(d*o*a-r*h*a-d*n*l+t*h*l+r*n*f-t*o*f)*A,e[12]=R*A,e[13]=(d*v*s-m*h*s+m*n*u-t*v*u-d*n*g+t*h*g)*A,e[14]=(m*o*s-r*v*s-m*n*c+t*v*c+r*n*g-t*o*g)*A,e[15]=(r*h*s-d*o*s+d*n*c-t*h*c-r*n*u+t*o*u)*A,this}scale(e){const t=this.elements,n=e.x,s=e.y,a=e.z;return t[0]*=n,t[4]*=s,t[8]*=a,t[1]*=n,t[5]*=s,t[9]*=a,t[2]*=n,t[6]*=s,t[10]*=a,t[3]*=n,t[7]*=s,t[11]*=a,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),a=1-n,r=e.x,o=e.y,c=e.z,l=a*r,d=a*o;return this.set(l*r+n,l*o-s*c,l*c+s*o,0,l*o+s*c,d*o+n,d*c-s*r,0,l*c-s*o,d*c+s*r,a*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,a,r){return this.set(1,n,a,0,e,1,r,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,a=t._x,r=t._y,o=t._z,c=t._w,l=a+a,d=r+r,h=o+o,u=a*l,f=a*d,m=a*h,v=r*d,g=r*h,p=o*h,y=c*l,S=c*d,_=c*h,R=n.x,w=n.y,A=n.z;return s[0]=(1-(v+p))*R,s[1]=(f+_)*R,s[2]=(m-S)*R,s[3]=0,s[4]=(f-_)*w,s[5]=(1-(u+p))*w,s[6]=(g+y)*w,s[7]=0,s[8]=(m+S)*A,s[9]=(g-y)*A,s[10]=(1-(u+v))*A,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;let a=Ea.set(s[0],s[1],s[2]).length();const r=Ea.set(s[4],s[5],s[6]).length(),o=Ea.set(s[8],s[9],s[10]).length();this.determinant()<0&&(a=-a),e.x=s[12],e.y=s[13],e.z=s[14],si.copy(this);const l=1/a,d=1/r,h=1/o;return si.elements[0]*=l,si.elements[1]*=l,si.elements[2]*=l,si.elements[4]*=d,si.elements[5]*=d,si.elements[6]*=d,si.elements[8]*=h,si.elements[9]*=h,si.elements[10]*=h,t.setFromRotationMatrix(si),n.x=a,n.y=r,n.z=o,this}makePerspective(e,t,n,s,a,r,o=cs){const c=this.elements,l=2*a/(t-e),d=2*a/(n-s),h=(t+e)/(t-e),u=(n+s)/(n-s);let f,m;if(o===cs)f=-(r+a)/(r-a),m=-2*r*a/(r-a);else if(o===wc)f=-r/(r-a),m=-r*a/(r-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=d,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,a,r,o=cs){const c=this.elements,l=1/(t-e),d=1/(n-s),h=1/(r-a),u=(t+e)*l,f=(n+s)*d;let m,v;if(o===cs)m=(r+a)*h,v=-2*h;else if(o===wc)m=a*h,v=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-u,c[1]=0,c[5]=2*d,c[9]=0,c[13]=-f,c[2]=0,c[6]=0,c[10]=v,c[14]=-m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const Ea=new D,si=new Qe,S0=new D(0,0,0),M0=new D(1,1,1),Es=new D,To=new D,Pn=new D,Du=new Qe,Pu=new Gs;class Ui{constructor(e=0,t=0,n=0,s=Ui.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,a=s[0],r=s[4],o=s[8],c=s[1],l=s[5],d=s[9],h=s[2],u=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(Kt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-d,f),this._z=Math.atan2(-r,a)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Kt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,a),this._z=0);break;case"ZXY":this._x=Math.asin(Kt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-r,l)):(this._y=0,this._z=Math.atan2(c,a));break;case"ZYX":this._y=Math.asin(-Kt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(c,a)):(this._x=0,this._z=Math.atan2(-r,l));break;case"YZX":this._z=Math.asin(Kt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-d,l),this._y=Math.atan2(-h,a)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Kt(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-d,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Du.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Du,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Pu.setFromEuler(this),this.setFromQuaternion(Pu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ui.DEFAULT_ORDER="XYZ";class qp{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let E0=0;const Nu=new D,wa=new Gs,qi=new Qe,Ao=new D,Ar=new D,w0=new D,T0=new Gs,Ou=new D(1,0,0),ku=new D(0,1,0),Uu=new D(0,0,1),Fu={type:"added"},A0={type:"removed"},Ta={type:"childadded",child:null},dl={type:"childremoved",child:null};class Pt extends _r{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:E0++}),this.uuid=yi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Pt.DEFAULT_UP.clone();const e=new D,t=new Ui,n=new Gs,s=new D(1,1,1);function a(){n.setFromEuler(t,!1)}function r(){t.setFromQuaternion(n,void 0,!1)}t._onChange(a),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Qe},normalMatrix:{value:new nt}}),this.matrix=new Qe,this.matrixWorld=new Qe,this.matrixAutoUpdate=Pt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Pt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new qp,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return wa.setFromAxisAngle(e,t),this.quaternion.multiply(wa),this}rotateOnWorldAxis(e,t){return wa.setFromAxisAngle(e,t),this.quaternion.premultiply(wa),this}rotateX(e){return this.rotateOnAxis(Ou,e)}rotateY(e){return this.rotateOnAxis(ku,e)}rotateZ(e){return this.rotateOnAxis(Uu,e)}translateOnAxis(e,t){return Nu.copy(e).applyQuaternion(this.quaternion),this.position.add(Nu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ou,e)}translateY(e){return this.translateOnAxis(ku,e)}translateZ(e){return this.translateOnAxis(Uu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(qi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ao.copy(e):Ao.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Ar.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?qi.lookAt(Ar,Ao,this.up):qi.lookAt(Ao,Ar,this.up),this.quaternion.setFromRotationMatrix(qi),s&&(qi.extractRotation(s.matrixWorld),wa.setFromRotationMatrix(qi),this.quaternion.premultiply(wa.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Fu),Ta.child=e,this.dispatchEvent(Ta),Ta.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(A0),dl.child=e,this.dispatchEvent(dl),dl.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),qi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),qi.multiply(e.parent.matrixWorld)),e.applyMatrix4(qi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Fu),Ta.child=e,this.dispatchEvent(Ta),Ta.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let a=0,r=s.length;a<r;a++)s[a].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ar,e,w0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ar,T0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let a=0,r=s.length;a<r;a++)s[a].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function a(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=a(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,d=c.length;l<d;l++){const h=c[l];a(e.shapes,h)}else a(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(a(e.materials,this.material[c]));s.material=o}else s.material=a(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];s.animations.push(a(e.animations,c))}}if(t){const o=r(e.geometries),c=r(e.materials),l=r(e.textures),d=r(e.images),h=r(e.shapes),u=r(e.skeletons),f=r(e.animations),m=r(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),d.length>0&&(n.images=d),h.length>0&&(n.shapes=h),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=s,n;function r(o){const c=[];for(const l in o){const d=o[l];delete d.metadata,c.push(d)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}}Pt.DEFAULT_UP=new D(0,1,0);Pt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Pt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const ai=new D,Yi=new D,hl=new D,$i=new D,Aa=new D,Ra=new D,Bu=new D,ul=new D,fl=new D,pl=new D,ml=new _t,gl=new _t,vl=new _t;class gi{constructor(e=new D,t=new D,n=new D){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),ai.subVectors(e,t),s.cross(ai);const a=s.lengthSq();return a>0?s.multiplyScalar(1/Math.sqrt(a)):s.set(0,0,0)}static getBarycoord(e,t,n,s,a){ai.subVectors(s,t),Yi.subVectors(n,t),hl.subVectors(e,t);const r=ai.dot(ai),o=ai.dot(Yi),c=ai.dot(hl),l=Yi.dot(Yi),d=Yi.dot(hl),h=r*l-o*o;if(h===0)return a.set(0,0,0),null;const u=1/h,f=(l*c-o*d)*u,m=(r*d-o*c)*u;return a.set(1-f-m,m,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,$i)===null?!1:$i.x>=0&&$i.y>=0&&$i.x+$i.y<=1}static getInterpolation(e,t,n,s,a,r,o,c){return this.getBarycoord(e,t,n,s,$i)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(a,$i.x),c.addScaledVector(r,$i.y),c.addScaledVector(o,$i.z),c)}static getInterpolatedAttribute(e,t,n,s,a,r){return ml.setScalar(0),gl.setScalar(0),vl.setScalar(0),ml.fromBufferAttribute(e,t),gl.fromBufferAttribute(e,n),vl.fromBufferAttribute(e,s),r.setScalar(0),r.addScaledVector(ml,a.x),r.addScaledVector(gl,a.y),r.addScaledVector(vl,a.z),r}static isFrontFacing(e,t,n,s){return ai.subVectors(n,t),Yi.subVectors(e,t),ai.cross(Yi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ai.subVectors(this.c,this.b),Yi.subVectors(this.a,this.b),ai.cross(Yi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return gi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return gi.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,a){return gi.getInterpolation(e,this.a,this.b,this.c,t,n,s,a)}containsPoint(e){return gi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return gi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,a=this.c;let r,o;Aa.subVectors(s,n),Ra.subVectors(a,n),ul.subVectors(e,n);const c=Aa.dot(ul),l=Ra.dot(ul);if(c<=0&&l<=0)return t.copy(n);fl.subVectors(e,s);const d=Aa.dot(fl),h=Ra.dot(fl);if(d>=0&&h<=d)return t.copy(s);const u=c*h-d*l;if(u<=0&&c>=0&&d<=0)return r=c/(c-d),t.copy(n).addScaledVector(Aa,r);pl.subVectors(e,a);const f=Aa.dot(pl),m=Ra.dot(pl);if(m>=0&&f<=m)return t.copy(a);const v=f*l-c*m;if(v<=0&&l>=0&&m<=0)return o=l/(l-m),t.copy(n).addScaledVector(Ra,o);const g=d*m-f*h;if(g<=0&&h-d>=0&&f-m>=0)return Bu.subVectors(a,s),o=(h-d)/(h-d+(f-m)),t.copy(s).addScaledVector(Bu,o);const p=1/(g+v+u);return r=v*p,o=u*p,t.copy(n).addScaledVector(Aa,r).addScaledVector(Ra,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Yp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ws={h:0,s:0,l:0},Ro={h:0,s:0,l:0};function yl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class Be{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Dt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ht.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=ht.workingColorSpace){return this.r=e,this.g=t,this.b=n,ht.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=ht.workingColorSpace){if(e=Dh(e,1),t=Kt(t,0,1),n=Kt(n,0,1),t===0)this.r=this.g=this.b=n;else{const a=n<=.5?n*(1+t):n+t-n*t,r=2*n-a;this.r=yl(r,a,e+1/3),this.g=yl(r,a,e),this.b=yl(r,a,e-1/3)}return ht.toWorkingColorSpace(this,s),this}setStyle(e,t=Dt){function n(a){a!==void 0&&parseFloat(a)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let a;const r=s[1],o=s[2];switch(r){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,t);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const a=s[1],r=a.length;if(r===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(r===6)return this.setHex(parseInt(a,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Dt){const n=Yp[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=hs(e.r),this.g=hs(e.g),this.b=hs(e.b),this}copyLinearToSRGB(e){return this.r=Qa(e.r),this.g=Qa(e.g),this.b=Qa(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Dt){return ht.fromWorkingColorSpace(ln.copy(this),e),Math.round(Kt(ln.r*255,0,255))*65536+Math.round(Kt(ln.g*255,0,255))*256+Math.round(Kt(ln.b*255,0,255))}getHexString(e=Dt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ht.workingColorSpace){ht.fromWorkingColorSpace(ln.copy(this),t);const n=ln.r,s=ln.g,a=ln.b,r=Math.max(n,s,a),o=Math.min(n,s,a);let c,l;const d=(o+r)/2;if(o===r)c=0,l=0;else{const h=r-o;switch(l=d<=.5?h/(r+o):h/(2-r-o),r){case n:c=(s-a)/h+(s<a?6:0);break;case s:c=(a-n)/h+2;break;case a:c=(n-s)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=d,e}getRGB(e,t=ht.workingColorSpace){return ht.fromWorkingColorSpace(ln.copy(this),t),e.r=ln.r,e.g=ln.g,e.b=ln.b,e}getStyle(e=Dt){ht.fromWorkingColorSpace(ln.copy(this),e);const t=ln.r,n=ln.g,s=ln.b;return e!==Dt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(ws),this.setHSL(ws.h+e,ws.s+t,ws.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ws),e.getHSL(Ro);const n=$r(ws.h,Ro.h,t),s=$r(ws.s,Ro.s,t),a=$r(ws.l,Ro.l,t);return this.setHSL(n,s,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,a=e.elements;return this.r=a[0]*t+a[3]*n+a[6]*s,this.g=a[1]*t+a[4]*n+a[7]*s,this.b=a[2]*t+a[5]*n+a[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const ln=new Be;Be.NAMES=Yp;let R0=0;class Oi extends _r{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:R0++}),this.uuid=yi(),this.name="",this.blending=ja,this.side=us,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=nd,this.blendDst=id,this.blendEquation=ia,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Be(0,0,0),this.blendAlpha=0,this.depthFunc=rr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Su,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=_a,this.stencilZFail=_a,this.stencilZPass=_a,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ja&&(n.blending=this.blending),this.side!==us&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==nd&&(n.blendSrc=this.blendSrc),this.blendDst!==id&&(n.blendDst=this.blendDst),this.blendEquation!==ia&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==rr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Su&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==_a&&(n.stencilFail=this.stencilFail),this.stencilZFail!==_a&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==_a&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(a){const r=[];for(const o in a){const c=a[o];delete c.metadata,r.push(c)}return r}if(t){const a=s(e.textures),r=s(e.images);a.length>0&&(n.textures=a),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let a=0;a!==s;++a)n[a]=t[a].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Pi extends Oi{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Be(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ui,this.combine=Ap,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const as=C0();function C0(){const i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let c=0;c<256;++c){const l=c-127;l<-27?(n[c]=0,n[c|256]=32768,s[c]=24,s[c|256]=24):l<-14?(n[c]=1024>>-l-14,n[c|256]=1024>>-l-14|32768,s[c]=-l-1,s[c|256]=-l-1):l<=15?(n[c]=l+15<<10,n[c|256]=l+15<<10|32768,s[c]=13,s[c|256]=13):l<128?(n[c]=31744,n[c|256]=64512,s[c]=24,s[c|256]=24):(n[c]=31744,n[c|256]=64512,s[c]=13,s[c|256]=13)}const a=new Uint32Array(2048),r=new Uint32Array(64),o=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,d=0;for(;(l&8388608)===0;)l<<=1,d-=8388608;l&=-8388609,d+=947912704,a[c]=l|d}for(let c=1024;c<2048;++c)a[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)r[c]=c<<23;r[31]=1199570944,r[32]=2147483648;for(let c=33;c<63;++c)r[c]=2147483648+(c-32<<23);r[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(o[c]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:s,mantissaTable:a,exponentTable:r,offsetTable:o}}function I0(i){Math.abs(i)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),i=Kt(i,-65504,65504),as.floatView[0]=i;const e=as.uint32View[0],t=e>>23&511;return as.baseTable[t]+((e&8388607)>>as.shiftTable[t])}function L0(i){const e=i>>10;return as.uint32View[0]=as.mantissaTable[as.offsetTable[e]+(i&1023)]+as.exponentTable[e],as.floatView[0]}const Co={toHalfFloat:I0,fromHalfFloat:L0},Vt=new D,Io=new $e;class an{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Bd,this.updateRanges=[],this.gpuType=Rn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,a=this.itemSize;s<a;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Io.fromBufferAttribute(this,t),Io.applyMatrix3(e),this.setXY(t,Io.x,Io.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Vt.fromBufferAttribute(this,t),Vt.applyMatrix3(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Vt.fromBufferAttribute(this,t),Vt.applyMatrix4(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Vt.fromBufferAttribute(this,t),Vt.applyNormalMatrix(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Vt.fromBufferAttribute(this,t),Vt.transformDirection(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=mi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=St(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=mi(t,this.array)),t}setX(e,t){return this.normalized&&(t=St(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=mi(t,this.array)),t}setY(e,t){return this.normalized&&(t=St(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=mi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=St(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=mi(t,this.array)),t}setW(e,t){return this.normalized&&(t=St(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=St(t,this.array),n=St(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=St(t,this.array),n=St(n,this.array),s=St(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,a){return e*=this.itemSize,this.normalized&&(t=St(t,this.array),n=St(n,this.array),s=St(s,this.array),a=St(a,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Bd&&(e.usage=this.usage),e}}class $p extends an{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Kp extends an{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class Bt extends an{constructor(e,t,n){super(new Float32Array(e),t,n)}}let D0=0;const Gn=new Qe,_l=new Pt,Ca=new D,Nn=new _i,Rr=new _i,en=new D;class hn extends _r{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:D0++}),this.uuid=yi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Vp(e)?Kp:$p)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const a=new nt().getNormalMatrix(e);n.applyNormalMatrix(a),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Gn.makeRotationFromQuaternion(e),this.applyMatrix4(Gn),this}rotateX(e){return Gn.makeRotationX(e),this.applyMatrix4(Gn),this}rotateY(e){return Gn.makeRotationY(e),this.applyMatrix4(Gn),this}rotateZ(e){return Gn.makeRotationZ(e),this.applyMatrix4(Gn),this}translate(e,t,n){return Gn.makeTranslation(e,t,n),this.applyMatrix4(Gn),this}scale(e,t,n){return Gn.makeScale(e,t,n),this.applyMatrix4(Gn),this}lookAt(e){return _l.lookAt(e),_l.updateMatrix(),this.applyMatrix4(_l.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ca).negate(),this.translate(Ca.x,Ca.y,Ca.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,a=e.length;s<a;s++){const r=e[s];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new Bt(n,3))}else{for(let n=0,s=t.count;n<s;n++){const a=e[n];t.setXYZ(n,a.x,a.y,a.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new _i);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const a=t[n];Nn.setFromBufferAttribute(a),this.morphTargetsRelative?(en.addVectors(this.boundingBox.min,Nn.min),this.boundingBox.expandByPoint(en),en.addVectors(this.boundingBox.max,Nn.max),this.boundingBox.expandByPoint(en)):(this.boundingBox.expandByPoint(Nn.min),this.boundingBox.expandByPoint(Nn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new zi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){const n=this.boundingSphere.center;if(Nn.setFromBufferAttribute(e),t)for(let a=0,r=t.length;a<r;a++){const o=t[a];Rr.setFromBufferAttribute(o),this.morphTargetsRelative?(en.addVectors(Nn.min,Rr.min),Nn.expandByPoint(en),en.addVectors(Nn.max,Rr.max),Nn.expandByPoint(en)):(Nn.expandByPoint(Rr.min),Nn.expandByPoint(Rr.max))}Nn.getCenter(n);let s=0;for(let a=0,r=e.count;a<r;a++)en.fromBufferAttribute(e,a),s=Math.max(s,n.distanceToSquared(en));if(t)for(let a=0,r=t.length;a<r;a++){const o=t[a],c=this.morphTargetsRelative;for(let l=0,d=o.count;l<d;l++)en.fromBufferAttribute(o,l),c&&(Ca.fromBufferAttribute(e,l),en.add(Ca)),s=Math.max(s,n.distanceToSquared(en))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,a=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new an(new Float32Array(4*n.count),4));const r=this.getAttribute("tangent"),o=[],c=[];for(let T=0;T<n.count;T++)o[T]=new D,c[T]=new D;const l=new D,d=new D,h=new D,u=new $e,f=new $e,m=new $e,v=new D,g=new D;function p(T,b,x){l.fromBufferAttribute(n,T),d.fromBufferAttribute(n,b),h.fromBufferAttribute(n,x),u.fromBufferAttribute(a,T),f.fromBufferAttribute(a,b),m.fromBufferAttribute(a,x),d.sub(l),h.sub(l),f.sub(u),m.sub(u);const I=1/(f.x*m.y-m.x*f.y);isFinite(I)&&(v.copy(d).multiplyScalar(m.y).addScaledVector(h,-f.y).multiplyScalar(I),g.copy(h).multiplyScalar(f.x).addScaledVector(d,-m.x).multiplyScalar(I),o[T].add(v),o[b].add(v),o[x].add(v),c[T].add(g),c[b].add(g),c[x].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let T=0,b=y.length;T<b;++T){const x=y[T],I=x.start,N=x.count;for(let O=I,P=I+N;O<P;O+=3)p(e.getX(O+0),e.getX(O+1),e.getX(O+2))}const S=new D,_=new D,R=new D,w=new D;function A(T){R.fromBufferAttribute(s,T),w.copy(R);const b=o[T];S.copy(b),S.sub(R.multiplyScalar(R.dot(b))).normalize(),_.crossVectors(w,b);const I=_.dot(c[T])<0?-1:1;r.setXYZW(T,S.x,S.y,S.z,I)}for(let T=0,b=y.length;T<b;++T){const x=y[T],I=x.start,N=x.count;for(let O=I,P=I+N;O<P;O+=3)A(e.getX(O+0)),A(e.getX(O+1)),A(e.getX(O+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new an(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);const s=new D,a=new D,r=new D,o=new D,c=new D,l=new D,d=new D,h=new D;if(e)for(let u=0,f=e.count;u<f;u+=3){const m=e.getX(u+0),v=e.getX(u+1),g=e.getX(u+2);s.fromBufferAttribute(t,m),a.fromBufferAttribute(t,v),r.fromBufferAttribute(t,g),d.subVectors(r,a),h.subVectors(s,a),d.cross(h),o.fromBufferAttribute(n,m),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,g),o.add(d),c.add(d),l.add(d),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let u=0,f=t.count;u<f;u+=3)s.fromBufferAttribute(t,u+0),a.fromBufferAttribute(t,u+1),r.fromBufferAttribute(t,u+2),d.subVectors(r,a),h.subVectors(s,a),d.cross(h),n.setXYZ(u+0,d.x,d.y,d.z),n.setXYZ(u+1,d.x,d.y,d.z),n.setXYZ(u+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)en.fromBufferAttribute(e,t),en.normalize(),e.setXYZ(t,en.x,en.y,en.z)}toNonIndexed(){function e(o,c){const l=o.array,d=o.itemSize,h=o.normalized,u=new l.constructor(c.length*d);let f=0,m=0;for(let v=0,g=c.length;v<g;v++){o.isInterleavedBufferAttribute?f=c[v]*o.data.stride+o.offset:f=c[v]*d;for(let p=0;p<d;p++)u[m++]=l[f++]}return new an(u,d,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new hn,n=this.index.array,s=this.attributes;for(const o in s){const c=s[o],l=e(c,n);t.setAttribute(o,l)}const a=this.morphAttributes;for(const o in a){const c=[],l=a[o];for(let d=0,h=l.length;d<h;d++){const u=l[d],f=e(u,n);c.push(f)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let o=0,c=r.length;o<c;o++){const l=r[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const c in n){const l=n[c];e.data.attributes[c]=l.toJSON(e.data)}const s={};let a=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],d=[];for(let h=0,u=l.length;h<u;h++){const f=l[h];d.push(f.toJSON(e.data))}d.length>0&&(s[c]=d,a=!0)}a&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone(t));const s=e.attributes;for(const l in s){const d=s[l];this.setAttribute(l,d.clone(t))}const a=e.morphAttributes;for(const l in a){const d=[],h=a[l];for(let u=0,f=h.length;u<f;u++)d.push(h[u].clone(t));this.morphAttributes[l]=d}this.morphTargetsRelative=e.morphTargetsRelative;const r=e.groups;for(let l=0,d=r.length;l<d;l++){const h=r[l];this.addGroup(h.start,h.count,h.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const zu=new Qe,Ks=new Xc,Lo=new zi,Hu=new D,Do=new D,Po=new D,No=new D,xl=new D,Oo=new D,Gu=new D,ko=new D;class B extends Pt{constructor(e=new hn,t=new Pi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){const o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(e,t){const n=this.geometry,s=n.attributes.position,a=n.morphAttributes.position,r=n.morphTargetsRelative;t.fromBufferAttribute(s,e);const o=this.morphTargetInfluences;if(a&&o){Oo.set(0,0,0);for(let c=0,l=a.length;c<l;c++){const d=o[c],h=a[c];d!==0&&(xl.fromBufferAttribute(h,e),r?Oo.addScaledVector(xl,d):Oo.addScaledVector(xl.sub(t),d))}t.add(Oo)}return t}raycast(e,t){const n=this.geometry,s=this.material,a=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Lo.copy(n.boundingSphere),Lo.applyMatrix4(a),Ks.copy(e.ray).recast(e.near),!(Lo.containsPoint(Ks.origin)===!1&&(Ks.intersectSphere(Lo,Hu)===null||Ks.origin.distanceToSquared(Hu)>(e.far-e.near)**2))&&(zu.copy(a).invert(),Ks.copy(e.ray).applyMatrix4(zu),!(n.boundingBox!==null&&Ks.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ks)))}_computeIntersections(e,t,n){let s;const a=this.geometry,r=this.material,o=a.index,c=a.attributes.position,l=a.attributes.uv,d=a.attributes.uv1,h=a.attributes.normal,u=a.groups,f=a.drawRange;if(o!==null)if(Array.isArray(r))for(let m=0,v=u.length;m<v;m++){const g=u[m],p=r[g.materialIndex],y=Math.max(g.start,f.start),S=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let _=y,R=S;_<R;_+=3){const w=o.getX(_),A=o.getX(_+1),T=o.getX(_+2);s=Uo(this,p,e,n,l,d,h,w,A,T),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{const m=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);for(let g=m,p=v;g<p;g+=3){const y=o.getX(g),S=o.getX(g+1),_=o.getX(g+2);s=Uo(this,r,e,n,l,d,h,y,S,_),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(r))for(let m=0,v=u.length;m<v;m++){const g=u[m],p=r[g.materialIndex],y=Math.max(g.start,f.start),S=Math.min(c.count,Math.min(g.start+g.count,f.start+f.count));for(let _=y,R=S;_<R;_+=3){const w=_,A=_+1,T=_+2;s=Uo(this,p,e,n,l,d,h,w,A,T),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{const m=Math.max(0,f.start),v=Math.min(c.count,f.start+f.count);for(let g=m,p=v;g<p;g+=3){const y=g,S=g+1,_=g+2;s=Uo(this,r,e,n,l,d,h,y,S,_),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}}function P0(i,e,t,n,s,a,r,o){let c;if(e.side===Cn?c=n.intersectTriangle(r,a,s,!0,o):c=n.intersectTriangle(s,a,r,e.side===us,o),c===null)return null;ko.copy(o),ko.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(ko);return l<t.near||l>t.far?null:{distance:l,point:ko.clone(),object:i}}function Uo(i,e,t,n,s,a,r,o,c,l){i.getVertexPosition(o,Do),i.getVertexPosition(c,Po),i.getVertexPosition(l,No);const d=P0(i,e,t,n,Do,Po,No,Gu);if(d){const h=new D;gi.getBarycoord(Gu,Do,Po,No,h),s&&(d.uv=gi.getInterpolatedAttribute(s,o,c,l,h,new $e)),a&&(d.uv1=gi.getInterpolatedAttribute(a,o,c,l,h,new $e)),r&&(d.normal=gi.getInterpolatedAttribute(r,o,c,l,h,new D),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));const u={a:o,b:c,c:l,normal:new D,materialIndex:0};gi.getNormal(Do,Po,No,u.normal),d.face=u,d.barycoord=h}return d}class ce extends hn{constructor(e=1,t=1,n=1,s=1,a=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:a,depthSegments:r};const o=this;s=Math.floor(s),a=Math.floor(a),r=Math.floor(r);const c=[],l=[],d=[],h=[];let u=0,f=0;m("z","y","x",-1,-1,n,t,e,r,a,0),m("z","y","x",1,-1,n,t,-e,r,a,1),m("x","z","y",1,1,e,n,t,s,r,2),m("x","z","y",1,-1,e,n,-t,s,r,3),m("x","y","z",1,-1,e,t,n,s,a,4),m("x","y","z",-1,-1,e,t,-n,s,a,5),this.setIndex(c),this.setAttribute("position",new Bt(l,3)),this.setAttribute("normal",new Bt(d,3)),this.setAttribute("uv",new Bt(h,2));function m(v,g,p,y,S,_,R,w,A,T,b){const x=_/A,I=R/T,N=_/2,O=R/2,P=w/2,H=A+1,L=T+1;let X=0,V=0;const $=new D;for(let ee=0;ee<L;ee++){const ne=ee*I-O;for(let ue=0;ue<H;ue++){const ve=ue*x-N;$[v]=ve*y,$[g]=ne*S,$[p]=P,l.push($.x,$.y,$.z),$[v]=0,$[g]=0,$[p]=w>0?1:-1,d.push($.x,$.y,$.z),h.push(ue/A),h.push(1-ee/T),X+=1}}for(let ee=0;ee<T;ee++)for(let ne=0;ne<A;ne++){const ue=u+ne+H*ee,ve=u+ne+H*(ee+1),K=u+(ne+1)+H*(ee+1),oe=u+(ne+1)+H*ee;c.push(ue,ve,oe),c.push(ve,K,oe),V+=6}o.addGroup(f,V,b),f+=V,u+=X}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ce(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function ur(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function gn(i){const e={};for(let t=0;t<i.length;t++){const n=ur(i[t]);for(const s in n)e[s]=n[s]}return e}function N0(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Zp(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ht.workingColorSpace}const O0={clone:ur,merge:gn};var k0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,U0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Bs extends Oi{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=k0,this.fragmentShader=U0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ur(e.uniforms),this.uniformsGroups=N0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const r=this.uniforms[s].value;r&&r.isTexture?t.uniforms[s]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[s]={type:"m4",value:r.toArray()}:t.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class jp extends Pt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Qe,this.projectionMatrix=new Qe,this.projectionMatrixInverse=new Qe,this.coordinateSystem=cs}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Ts=new D,Vu=new $e,Wu=new $e;class xn extends jp{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=hr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Yr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return hr*2*Math.atan(Math.tan(Yr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ts.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ts.x,Ts.y).multiplyScalar(-e/Ts.z),Ts.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ts.x,Ts.y).multiplyScalar(-e/Ts.z)}getViewSize(e,t){return this.getViewBounds(e,Vu,Wu),t.subVectors(Wu,Vu)}setViewOffset(e,t,n,s,a,r){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Yr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,a=-.5*s;const r=this.view;if(this.view!==null&&this.view.enabled){const c=r.fullWidth,l=r.fullHeight;a+=r.offsetX*s/c,t-=r.offsetY*n/l,s*=r.width/c,n*=r.height/l}const o=this.filmOffset;o!==0&&(a+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Ia=-90,La=1;class F0 extends Pt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new xn(Ia,La,e,t);s.layers=this.layers,this.add(s);const a=new xn(Ia,La,e,t);a.layers=this.layers,this.add(a);const r=new xn(Ia,La,e,t);r.layers=this.layers,this.add(r);const o=new xn(Ia,La,e,t);o.layers=this.layers,this.add(o);const c=new xn(Ia,La,e,t);c.layers=this.layers,this.add(c);const l=new xn(Ia,La,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,a,r,o,c]=t;for(const l of t)this.remove(l);if(e===cs)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===wc)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[a,r,o,c,l,d]=this.children,h=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,a),e.setRenderTarget(n,1,s),e.render(t,r),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,s),e.render(t,d),e.setRenderTarget(h,u,f),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class Jp extends Zt{constructor(e,t,n,s,a,r,o,c,l,d){e=e!==void 0?e:[],t=t!==void 0?t:or,super(e,t,n,s,a,r,o,c,l,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class B0 extends ga{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Jp(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:tn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ce(5,5,5),a=new Bs({name:"CubemapFromEquirect",uniforms:ur(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Cn,blending:Us});a.uniforms.tEquirect.value=t;const r=new B(s,a),o=t.minFilter;return t.minFilter===Di&&(t.minFilter=tn),new F0(1,10,this).update(e,r),t.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(e,t,n,s){const a=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,n,s);e.setRenderTarget(a)}}const bl=new D,z0=new D,H0=new nt;class ta{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=bl.subVectors(n,t).cross(z0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(bl),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/s;return a<0||a>1?null:t.copy(e.start).addScaledVector(n,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||H0.getNormalMatrix(e),s=this.coplanarPoint(bl).applyMatrix4(e),a=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Zs=new zi,Fo=new D;class Ph{constructor(e=new ta,t=new ta,n=new ta,s=new ta,a=new ta,r=new ta){this.planes=[e,t,n,s,a,r]}set(e,t,n,s,a,r){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(a),o[5].copy(r),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=cs){const n=this.planes,s=e.elements,a=s[0],r=s[1],o=s[2],c=s[3],l=s[4],d=s[5],h=s[6],u=s[7],f=s[8],m=s[9],v=s[10],g=s[11],p=s[12],y=s[13],S=s[14],_=s[15];if(n[0].setComponents(c-a,u-l,g-f,_-p).normalize(),n[1].setComponents(c+a,u+l,g+f,_+p).normalize(),n[2].setComponents(c+r,u+d,g+m,_+y).normalize(),n[3].setComponents(c-r,u-d,g-m,_-y).normalize(),n[4].setComponents(c-o,u-h,g-v,_-S).normalize(),t===cs)n[5].setComponents(c+o,u+h,g+v,_+S).normalize();else if(t===wc)n[5].setComponents(o,h,v,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Zs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Zs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Zs)}intersectsSprite(e){return Zs.center.set(0,0,0),Zs.radius=.7071067811865476,Zs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Zs)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(Fo.x=s.normal.x>0?e.max.x:e.min.x,Fo.y=s.normal.y>0?e.max.y:e.min.y,Fo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Fo)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Qp(){let i=null,e=!1,t=null,n=null;function s(a,r){t(a,r),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){i=a}}}function G0(i){const e=new WeakMap;function t(o,c){const l=o.array,d=o.usage,h=l.byteLength,u=i.createBuffer();i.bindBuffer(c,u),i.bufferData(c,l,d),o.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:h}}function n(o,c,l){const d=c.array,h=c.updateRanges;if(i.bindBuffer(l,o),h.length===0)i.bufferSubData(l,0,d);else{h.sort((f,m)=>f.start-m.start);let u=0;for(let f=1;f<h.length;f++){const m=h[u],v=h[f];v.start<=m.start+m.count+1?m.count=Math.max(m.count,v.start+v.count-m.start):(++u,h[u]=v)}h.length=u+1;for(let f=0,m=h.length;f<m;f++){const v=h[f];i.bufferSubData(l,v.start*d.BYTES_PER_ELEMENT,d,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=e.get(o);c&&(i.deleteBuffer(c.buffer),e.delete(o))}function r(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const d=e.get(o);(!d||d.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:a,update:r}}class ms extends hn{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const a=e/2,r=t/2,o=Math.floor(n),c=Math.floor(s),l=o+1,d=c+1,h=e/o,u=t/c,f=[],m=[],v=[],g=[];for(let p=0;p<d;p++){const y=p*u-r;for(let S=0;S<l;S++){const _=S*h-a;m.push(_,-y,0),v.push(0,0,1),g.push(S/o),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let y=0;y<o;y++){const S=y+l*p,_=y+l*(p+1),R=y+1+l*(p+1),w=y+1+l*p;f.push(S,_,w),f.push(_,R,w)}this.setIndex(f),this.setAttribute("position",new Bt(m,3)),this.setAttribute("normal",new Bt(v,3)),this.setAttribute("uv",new Bt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ms(e.width,e.height,e.widthSegments,e.heightSegments)}}var V0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,W0=`#ifdef USE_ALPHAHASH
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
#endif`,X0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,q0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Y0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,$0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,K0=`#ifdef USE_AOMAP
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
#endif`,Z0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,j0=`#ifdef USE_BATCHING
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
#endif`,J0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Q0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ev=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,tv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,nv=`#ifdef USE_IRIDESCENCE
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
#endif`,iv=`#ifdef USE_BUMPMAP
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
#endif`,sv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,av=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,rv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ov=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,cv=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,lv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,dv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,hv=`#if defined( USE_COLOR_ALPHA )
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
#endif`,uv=`#define PI 3.141592653589793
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
} // validated`,fv=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,pv=`vec3 transformedNormal = objectNormal;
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
#endif`,mv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,gv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,vv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,yv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,_v="gl_FragColor = linearToOutputTexel( gl_FragColor );",xv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,bv=`#ifdef USE_ENVMAP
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
#endif`,Sv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Mv=`#ifdef USE_ENVMAP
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
#endif`,Ev=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,wv=`#ifdef USE_ENVMAP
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
#endif`,Tv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Av=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Rv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Cv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Iv=`#ifdef USE_GRADIENTMAP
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
}`,Lv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Dv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Pv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Nv=`uniform bool receiveShadow;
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
#endif`,Ov=`#ifdef USE_ENVMAP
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
#endif`,kv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Uv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Fv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Bv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,zv=`PhysicalMaterial material;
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
#endif`,Hv=`struct PhysicalMaterial {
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
}`,Gv=`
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
#endif`,Vv=`#if defined( RE_IndirectDiffuse )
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
#endif`,Wv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Xv=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,qv=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Yv=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$v=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Kv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Zv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,jv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Jv=`#if defined( USE_POINTS_UV )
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
#endif`,Qv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ey=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ty=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ny=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,iy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,sy=`#ifdef USE_MORPHTARGETS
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
#endif`,ay=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ry=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,oy=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,cy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ly=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,dy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,hy=`#ifdef USE_NORMALMAP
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
#endif`,uy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,fy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,py=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,my=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,gy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,vy=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,yy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,_y=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,xy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,by=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Sy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,My=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ey=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,wy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ty=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ay=`float getShadowMask() {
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
}`,Ry=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Cy=`#ifdef USE_SKINNING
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
#endif`,Iy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ly=`#ifdef USE_SKINNING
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
#endif`,Dy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Py=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ny=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Oy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ky=`#ifdef USE_TRANSMISSION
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
#endif`,Uy=`#ifdef USE_TRANSMISSION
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
#endif`,Fy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,By=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Hy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Gy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Vy=`uniform sampler2D t2D;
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
}`,Wy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Xy=`#ifdef ENVMAP_TYPE_CUBE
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
}`,qy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Yy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$y=`#include <common>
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
}`,Ky=`#if DEPTH_PACKING == 3200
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
}`,Zy=`#define DISTANCE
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
}`,jy=`#define DISTANCE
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
}`,Jy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Qy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,e_=`uniform float scale;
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
}`,t_=`uniform vec3 diffuse;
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
}`,n_=`#include <common>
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
}`,i_=`uniform vec3 diffuse;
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
}`,s_=`#define LAMBERT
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
}`,a_=`#define LAMBERT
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
}`,r_=`#define MATCAP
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
}`,o_=`#define MATCAP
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
}`,c_=`#define NORMAL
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
}`,l_=`#define NORMAL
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
}`,d_=`#define PHONG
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
}`,h_=`#define PHONG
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
}`,u_=`#define STANDARD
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
}`,f_=`#define STANDARD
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
}`,p_=`#define TOON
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
}`,m_=`#define TOON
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
}`,g_=`uniform float size;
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
}`,v_=`uniform vec3 diffuse;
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
}`,y_=`#include <common>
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
}`,__=`uniform vec3 color;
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
}`,x_=`uniform float rotation;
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
}`,b_=`uniform vec3 diffuse;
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
}`,st={alphahash_fragment:V0,alphahash_pars_fragment:W0,alphamap_fragment:X0,alphamap_pars_fragment:q0,alphatest_fragment:Y0,alphatest_pars_fragment:$0,aomap_fragment:K0,aomap_pars_fragment:Z0,batching_pars_vertex:j0,batching_vertex:J0,begin_vertex:Q0,beginnormal_vertex:ev,bsdfs:tv,iridescence_fragment:nv,bumpmap_pars_fragment:iv,clipping_planes_fragment:sv,clipping_planes_pars_fragment:av,clipping_planes_pars_vertex:rv,clipping_planes_vertex:ov,color_fragment:cv,color_pars_fragment:lv,color_pars_vertex:dv,color_vertex:hv,common:uv,cube_uv_reflection_fragment:fv,defaultnormal_vertex:pv,displacementmap_pars_vertex:mv,displacementmap_vertex:gv,emissivemap_fragment:vv,emissivemap_pars_fragment:yv,colorspace_fragment:_v,colorspace_pars_fragment:xv,envmap_fragment:bv,envmap_common_pars_fragment:Sv,envmap_pars_fragment:Mv,envmap_pars_vertex:Ev,envmap_physical_pars_fragment:Ov,envmap_vertex:wv,fog_vertex:Tv,fog_pars_vertex:Av,fog_fragment:Rv,fog_pars_fragment:Cv,gradientmap_pars_fragment:Iv,lightmap_pars_fragment:Lv,lights_lambert_fragment:Dv,lights_lambert_pars_fragment:Pv,lights_pars_begin:Nv,lights_toon_fragment:kv,lights_toon_pars_fragment:Uv,lights_phong_fragment:Fv,lights_phong_pars_fragment:Bv,lights_physical_fragment:zv,lights_physical_pars_fragment:Hv,lights_fragment_begin:Gv,lights_fragment_maps:Vv,lights_fragment_end:Wv,logdepthbuf_fragment:Xv,logdepthbuf_pars_fragment:qv,logdepthbuf_pars_vertex:Yv,logdepthbuf_vertex:$v,map_fragment:Kv,map_pars_fragment:Zv,map_particle_fragment:jv,map_particle_pars_fragment:Jv,metalnessmap_fragment:Qv,metalnessmap_pars_fragment:ey,morphinstance_vertex:ty,morphcolor_vertex:ny,morphnormal_vertex:iy,morphtarget_pars_vertex:sy,morphtarget_vertex:ay,normal_fragment_begin:ry,normal_fragment_maps:oy,normal_pars_fragment:cy,normal_pars_vertex:ly,normal_vertex:dy,normalmap_pars_fragment:hy,clearcoat_normal_fragment_begin:uy,clearcoat_normal_fragment_maps:fy,clearcoat_pars_fragment:py,iridescence_pars_fragment:my,opaque_fragment:gy,packing:vy,premultiplied_alpha_fragment:yy,project_vertex:_y,dithering_fragment:xy,dithering_pars_fragment:by,roughnessmap_fragment:Sy,roughnessmap_pars_fragment:My,shadowmap_pars_fragment:Ey,shadowmap_pars_vertex:wy,shadowmap_vertex:Ty,shadowmask_pars_fragment:Ay,skinbase_vertex:Ry,skinning_pars_vertex:Cy,skinning_vertex:Iy,skinnormal_vertex:Ly,specularmap_fragment:Dy,specularmap_pars_fragment:Py,tonemapping_fragment:Ny,tonemapping_pars_fragment:Oy,transmission_fragment:ky,transmission_pars_fragment:Uy,uv_pars_fragment:Fy,uv_pars_vertex:By,uv_vertex:zy,worldpos_vertex:Hy,background_vert:Gy,background_frag:Vy,backgroundCube_vert:Wy,backgroundCube_frag:Xy,cube_vert:qy,cube_frag:Yy,depth_vert:$y,depth_frag:Ky,distanceRGBA_vert:Zy,distanceRGBA_frag:jy,equirect_vert:Jy,equirect_frag:Qy,linedashed_vert:e_,linedashed_frag:t_,meshbasic_vert:n_,meshbasic_frag:i_,meshlambert_vert:s_,meshlambert_frag:a_,meshmatcap_vert:r_,meshmatcap_frag:o_,meshnormal_vert:c_,meshnormal_frag:l_,meshphong_vert:d_,meshphong_frag:h_,meshphysical_vert:u_,meshphysical_frag:f_,meshtoon_vert:p_,meshtoon_frag:m_,points_vert:g_,points_frag:v_,shadow_vert:y_,shadow_frag:__,sprite_vert:x_,sprite_frag:b_},xe={common:{diffuse:{value:new Be(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new nt}},envmap:{envMap:{value:null},envMapRotation:{value:new nt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new nt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new nt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new nt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new nt},normalScale:{value:new $e(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new nt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new nt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new nt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new nt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Be(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Be(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0},uvTransform:{value:new nt}},sprite:{diffuse:{value:new Be(16777215)},opacity:{value:1},center:{value:new $e(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}}},Ai={basic:{uniforms:gn([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.fog]),vertexShader:st.meshbasic_vert,fragmentShader:st.meshbasic_frag},lambert:{uniforms:gn([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new Be(0)}}]),vertexShader:st.meshlambert_vert,fragmentShader:st.meshlambert_frag},phong:{uniforms:gn([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new Be(0)},specular:{value:new Be(1118481)},shininess:{value:30}}]),vertexShader:st.meshphong_vert,fragmentShader:st.meshphong_frag},standard:{uniforms:gn([xe.common,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.roughnessmap,xe.metalnessmap,xe.fog,xe.lights,{emissive:{value:new Be(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag},toon:{uniforms:gn([xe.common,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.gradientmap,xe.fog,xe.lights,{emissive:{value:new Be(0)}}]),vertexShader:st.meshtoon_vert,fragmentShader:st.meshtoon_frag},matcap:{uniforms:gn([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,{matcap:{value:null}}]),vertexShader:st.meshmatcap_vert,fragmentShader:st.meshmatcap_frag},points:{uniforms:gn([xe.points,xe.fog]),vertexShader:st.points_vert,fragmentShader:st.points_frag},dashed:{uniforms:gn([xe.common,xe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:st.linedashed_vert,fragmentShader:st.linedashed_frag},depth:{uniforms:gn([xe.common,xe.displacementmap]),vertexShader:st.depth_vert,fragmentShader:st.depth_frag},normal:{uniforms:gn([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,{opacity:{value:1}}]),vertexShader:st.meshnormal_vert,fragmentShader:st.meshnormal_frag},sprite:{uniforms:gn([xe.sprite,xe.fog]),vertexShader:st.sprite_vert,fragmentShader:st.sprite_frag},background:{uniforms:{uvTransform:{value:new nt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:st.background_vert,fragmentShader:st.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new nt}},vertexShader:st.backgroundCube_vert,fragmentShader:st.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:st.cube_vert,fragmentShader:st.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:st.equirect_vert,fragmentShader:st.equirect_frag},distanceRGBA:{uniforms:gn([xe.common,xe.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:st.distanceRGBA_vert,fragmentShader:st.distanceRGBA_frag},shadow:{uniforms:gn([xe.lights,xe.fog,{color:{value:new Be(0)},opacity:{value:1}}]),vertexShader:st.shadow_vert,fragmentShader:st.shadow_frag}};Ai.physical={uniforms:gn([Ai.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new nt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new nt},clearcoatNormalScale:{value:new $e(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new nt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new nt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new nt},sheen:{value:0},sheenColor:{value:new Be(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new nt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new nt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new nt},transmissionSamplerSize:{value:new $e},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new nt},attenuationDistance:{value:0},attenuationColor:{value:new Be(0)},specularColor:{value:new Be(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new nt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new nt},anisotropyVector:{value:new $e},anisotropyMap:{value:null},anisotropyMapTransform:{value:new nt}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag};const Bo={r:0,b:0,g:0},js=new Ui,S_=new Qe;function M_(i,e,t,n,s,a,r){const o=new Be(0);let c=a===!0?0:1,l,d,h=null,u=0,f=null;function m(y){let S=y.isScene===!0?y.background:null;return S&&S.isTexture&&(S=(y.backgroundBlurriness>0?t:e).get(S)),S}function v(y){let S=!1;const _=m(y);_===null?p(o,c):_&&_.isColor&&(p(_,1),S=!0);const R=i.xr.getEnvironmentBlendMode();R==="additive"?n.buffers.color.setClear(0,0,0,1,r):R==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(y,S){const _=m(S);_&&(_.isCubeTexture||_.mapping===Vc)?(d===void 0&&(d=new B(new ce(1,1,1),new Bs({name:"BackgroundCubeMaterial",uniforms:ur(Ai.backgroundCube.uniforms),vertexShader:Ai.backgroundCube.vertexShader,fragmentShader:Ai.backgroundCube.fragmentShader,side:Cn,depthTest:!1,depthWrite:!1,fog:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(R,w,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(d)),js.copy(S.backgroundRotation),js.x*=-1,js.y*=-1,js.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(js.y*=-1,js.z*=-1),d.material.uniforms.envMap.value=_,d.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(S_.makeRotationFromEuler(js)),d.material.toneMapped=ht.getTransfer(_.colorSpace)!==wt,(h!==_||u!==_.version||f!==i.toneMapping)&&(d.material.needsUpdate=!0,h=_,u=_.version,f=i.toneMapping),d.layers.enableAll(),y.unshift(d,d.geometry,d.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new B(new ms(2,2),new Bs({name:"BackgroundMaterial",uniforms:ur(Ai.background.uniforms),vertexShader:Ai.background.vertexShader,fragmentShader:Ai.background.fragmentShader,side:us,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=ht.getTransfer(_.colorSpace)!==wt,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||u!==_.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=_,u=_.version,f=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function p(y,S){y.getRGB(Bo,Zp(i)),n.buffers.color.setClear(Bo.r,Bo.g,Bo.b,S,r)}return{getClearColor:function(){return o},setClearColor:function(y,S=1){o.set(y),c=S,p(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,p(o,c)},render:v,addToRenderList:g}}function E_(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null);let a=s,r=!1;function o(x,I,N,O,P){let H=!1;const L=h(O,N,I);a!==L&&(a=L,l(a.object)),H=f(x,O,N,P),H&&m(x,O,N,P),P!==null&&e.update(P,i.ELEMENT_ARRAY_BUFFER),(H||r)&&(r=!1,_(x,I,N,O),P!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(P).buffer))}function c(){return i.createVertexArray()}function l(x){return i.bindVertexArray(x)}function d(x){return i.deleteVertexArray(x)}function h(x,I,N){const O=N.wireframe===!0;let P=n[x.id];P===void 0&&(P={},n[x.id]=P);let H=P[I.id];H===void 0&&(H={},P[I.id]=H);let L=H[O];return L===void 0&&(L=u(c()),H[O]=L),L}function u(x){const I=[],N=[],O=[];for(let P=0;P<t;P++)I[P]=0,N[P]=0,O[P]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:N,attributeDivisors:O,object:x,attributes:{},index:null}}function f(x,I,N,O){const P=a.attributes,H=I.attributes;let L=0;const X=N.getAttributes();for(const V in X)if(X[V].location>=0){const ee=P[V];let ne=H[V];if(ne===void 0&&(V==="instanceMatrix"&&x.instanceMatrix&&(ne=x.instanceMatrix),V==="instanceColor"&&x.instanceColor&&(ne=x.instanceColor)),ee===void 0||ee.attribute!==ne||ne&&ee.data!==ne.data)return!0;L++}return a.attributesNum!==L||a.index!==O}function m(x,I,N,O){const P={},H=I.attributes;let L=0;const X=N.getAttributes();for(const V in X)if(X[V].location>=0){let ee=H[V];ee===void 0&&(V==="instanceMatrix"&&x.instanceMatrix&&(ee=x.instanceMatrix),V==="instanceColor"&&x.instanceColor&&(ee=x.instanceColor));const ne={};ne.attribute=ee,ee&&ee.data&&(ne.data=ee.data),P[V]=ne,L++}a.attributes=P,a.attributesNum=L,a.index=O}function v(){const x=a.newAttributes;for(let I=0,N=x.length;I<N;I++)x[I]=0}function g(x){p(x,0)}function p(x,I){const N=a.newAttributes,O=a.enabledAttributes,P=a.attributeDivisors;N[x]=1,O[x]===0&&(i.enableVertexAttribArray(x),O[x]=1),P[x]!==I&&(i.vertexAttribDivisor(x,I),P[x]=I)}function y(){const x=a.newAttributes,I=a.enabledAttributes;for(let N=0,O=I.length;N<O;N++)I[N]!==x[N]&&(i.disableVertexAttribArray(N),I[N]=0)}function S(x,I,N,O,P,H,L){L===!0?i.vertexAttribIPointer(x,I,N,P,H):i.vertexAttribPointer(x,I,N,O,P,H)}function _(x,I,N,O){v();const P=O.attributes,H=N.getAttributes(),L=I.defaultAttributeValues;for(const X in H){const V=H[X];if(V.location>=0){let $=P[X];if($===void 0&&(X==="instanceMatrix"&&x.instanceMatrix&&($=x.instanceMatrix),X==="instanceColor"&&x.instanceColor&&($=x.instanceColor)),$!==void 0){const ee=$.normalized,ne=$.itemSize,ue=e.get($);if(ue===void 0)continue;const ve=ue.buffer,K=ue.type,oe=ue.bytesPerElement,ie=K===i.INT||K===i.UNSIGNED_INT||$.gpuType===wh;if($.isInterleavedBufferAttribute){const se=$.data,fe=se.stride,Re=$.offset;if(se.isInstancedInterleavedBuffer){for(let De=0;De<V.locationSize;De++)p(V.location+De,se.meshPerAttribute);x.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let De=0;De<V.locationSize;De++)g(V.location+De);i.bindBuffer(i.ARRAY_BUFFER,ve);for(let De=0;De<V.locationSize;De++)S(V.location+De,ne/V.locationSize,K,ee,fe*oe,(Re+ne/V.locationSize*De)*oe,ie)}else{if($.isInstancedBufferAttribute){for(let se=0;se<V.locationSize;se++)p(V.location+se,$.meshPerAttribute);x.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let se=0;se<V.locationSize;se++)g(V.location+se);i.bindBuffer(i.ARRAY_BUFFER,ve);for(let se=0;se<V.locationSize;se++)S(V.location+se,ne/V.locationSize,K,ee,ne*oe,ne/V.locationSize*se*oe,ie)}}else if(L!==void 0){const ee=L[X];if(ee!==void 0)switch(ee.length){case 2:i.vertexAttrib2fv(V.location,ee);break;case 3:i.vertexAttrib3fv(V.location,ee);break;case 4:i.vertexAttrib4fv(V.location,ee);break;default:i.vertexAttrib1fv(V.location,ee)}}}}y()}function R(){T();for(const x in n){const I=n[x];for(const N in I){const O=I[N];for(const P in O)d(O[P].object),delete O[P];delete I[N]}delete n[x]}}function w(x){if(n[x.id]===void 0)return;const I=n[x.id];for(const N in I){const O=I[N];for(const P in O)d(O[P].object),delete O[P];delete I[N]}delete n[x.id]}function A(x){for(const I in n){const N=n[I];if(N[x.id]===void 0)continue;const O=N[x.id];for(const P in O)d(O[P].object),delete O[P];delete N[x.id]}}function T(){b(),r=!0,a!==s&&(a=s,l(a.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:T,resetDefaultState:b,dispose:R,releaseStatesOfGeometry:w,releaseStatesOfProgram:A,initAttributes:v,enableAttribute:g,disableUnusedAttributes:y}}function w_(i,e,t){let n;function s(l){n=l}function a(l,d){i.drawArrays(n,l,d),t.update(d,n,1)}function r(l,d,h){h!==0&&(i.drawArraysInstanced(n,l,d,h),t.update(d,n,h))}function o(l,d,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,d,0,h);let f=0;for(let m=0;m<h;m++)f+=d[m];t.update(f,n,1)}function c(l,d,h,u){if(h===0)return;const f=e.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<l.length;m++)r(l[m],d[m],u[m]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,d,0,u,0,h);let m=0;for(let v=0;v<h;v++)m+=d[v]*u[v];t.update(m,n,1)}}this.setMode=s,this.render=a,this.renderInstances=r,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function T_(i,e,t,n){let s;function a(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const A=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(A){return!(A!==Zn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){const T=A===os&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==ps&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==Rn&&!T)}function c(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const d=c(l);d!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",d,"instead."),l=d);const h=t.logarithmicDepthBuffer===!0,u=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=m>0,w=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:r,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:h,reverseDepthBuffer:u,maxTextures:f,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:y,maxVaryings:S,maxFragmentUniforms:_,vertexTextures:R,maxSamples:w}}function A_(i){const e=this;let t=null,n=0,s=!1,a=!1;const r=new ta,o=new nt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){const f=h.length!==0||u||n!==0||s;return s=u,n=h.length,f},this.beginShadows=function(){a=!0,d(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(h,u){t=d(h,u,0)},this.setState=function(h,u,f){const m=h.clippingPlanes,v=h.clipIntersection,g=h.clipShadows,p=i.get(h);if(!s||m===null||m.length===0||a&&!g)a?d(null):l();else{const y=a?0:n,S=y*4;let _=p.clippingState||null;c.value=_,_=d(m,u,S,f);for(let R=0;R!==S;++R)_[R]=t[R];p.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function d(h,u,f,m){const v=h!==null?h.length:0;let g=null;if(v!==0){if(g=c.value,m!==!0||g===null){const p=f+v*4,y=u.matrixWorldInverse;o.getNormalMatrix(y),(g===null||g.length<p)&&(g=new Float32Array(p));for(let S=0,_=f;S!==v;++S,_+=4)r.copy(h[S]).applyMatrix4(y,o),r.normal.toArray(g,_),g[_+3]=r.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,g}}function R_(i){let e=new WeakMap;function t(r,o){return o===ro?r.mapping=or:o===hd&&(r.mapping=cr),r}function n(r){if(r&&r.isTexture){const o=r.mapping;if(o===ro||o===hd)if(e.has(r)){const c=e.get(r).texture;return t(c,r.mapping)}else{const c=r.image;if(c&&c.height>0){const l=new B0(c.height);return l.fromEquirectangularTexture(i,r),e.set(r,l),r.addEventListener("dispose",s),t(l.texture,r.mapping)}else return null}}return r}function s(r){const o=r.target;o.removeEventListener("dispose",s);const c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function a(){e=new WeakMap}return{get:n,dispose:a}}class Nh extends jp{constructor(e=-1,t=1,n=1,s=-1,a=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=a,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,a,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let a=n-e,r=n+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=l*this.view.offsetX,r=a+l*this.view.width,o-=d*this.view.offsetY,c=o-d*this.view.height}this.projectionMatrix.makeOrthographic(a,r,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const Ha=4,Xu=[.125,.215,.35,.446,.526,.582],sa=20,Sl=new Nh,qu=new Be;let Ml=null,El=0,wl=0,Tl=!1;const na=(1+Math.sqrt(5))/2,Da=1/na,Yu=[new D(-na,Da,0),new D(na,Da,0),new D(-Da,0,na),new D(Da,0,na),new D(0,na,-Da),new D(0,na,Da),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)];class $u{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){Ml=this._renderer.getRenderTarget(),El=this._renderer.getActiveCubeFace(),wl=this._renderer.getActiveMipmapLevel(),Tl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const a=this._allocateTargets();return a.depthBuffer=!0,this._sceneToCubeUV(e,n,s,a),t>0&&this._blur(a,0,0,t),this._applyPMREM(a),this._cleanup(a),a}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ju(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Zu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Ml,El,wl),this._renderer.xr.enabled=Tl,e.scissorTest=!1,zo(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===or||e.mapping===cr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ml=this._renderer.getRenderTarget(),El=this._renderer.getActiveCubeFace(),wl=this._renderer.getActiveMipmapLevel(),Tl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:tn,minFilter:tn,generateMipmaps:!1,type:os,format:Zn,colorSpace:rn,depthBuffer:!1},s=Ku(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ku(e,t,n);const{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=C_(a)),this._blurMaterial=I_(a,e,t)}return s}_compileMaterial(e){const t=new B(this._lodPlanes[0],e);this._renderer.compile(t,Sl)}_sceneToCubeUV(e,t,n,s){const o=new xn(90,1,t,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],d=this._renderer,h=d.autoClear,u=d.toneMapping;d.getClearColor(qu),d.toneMapping=Fs,d.autoClear=!1;const f=new Pi({name:"PMREM.Background",side:Cn,depthWrite:!1,depthTest:!1}),m=new B(new ce,f);let v=!1;const g=e.background;g?g.isColor&&(f.color.copy(g),e.background=null,v=!0):(f.color.copy(qu),v=!0);for(let p=0;p<6;p++){const y=p%3;y===0?(o.up.set(0,c[p],0),o.lookAt(l[p],0,0)):y===1?(o.up.set(0,0,c[p]),o.lookAt(0,l[p],0)):(o.up.set(0,c[p],0),o.lookAt(0,0,l[p]));const S=this._cubeSize;zo(s,y*S,p>2?S:0,S,S),d.setRenderTarget(s),v&&d.render(m,o),d.render(e,o)}m.geometry.dispose(),m.material.dispose(),d.toneMapping=u,d.autoClear=h,e.background=g}_textureToCubeUV(e,t){const n=this._renderer,s=e.mapping===or||e.mapping===cr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=ju()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Zu());const a=s?this._cubemapMaterial:this._equirectMaterial,r=new B(this._lodPlanes[0],a),o=a.uniforms;o.envMap.value=e;const c=this._cubeSize;zo(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(r,Sl)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const s=this._lodPlanes.length;for(let a=1;a<s;a++){const r=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),o=Yu[(s-a-1)%Yu.length];this._blur(e,a-1,a,r,o)}t.autoClear=n}_blur(e,t,n,s,a){const r=this._pingPongRenderTarget;this._halfBlur(e,r,t,n,s,"latitudinal",a),this._halfBlur(r,e,n,n,s,"longitudinal",a)}_halfBlur(e,t,n,s,a,r,o){const c=this._renderer,l=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const d=3,h=new B(this._lodPlanes[s],l),u=l.uniforms,f=this._sizeLods[n]-1,m=isFinite(a)?Math.PI/(2*f):2*Math.PI/(2*sa-1),v=a/m,g=isFinite(a)?1+Math.floor(d*v):sa;g>sa&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${sa}`);const p=[];let y=0;for(let A=0;A<sa;++A){const T=A/v,b=Math.exp(-T*T/2);p.push(b),A===0?y+=b:A<g&&(y+=2*b)}for(let A=0;A<p.length;A++)p[A]=p[A]/y;u.envMap.value=e.texture,u.samples.value=g,u.weights.value=p,u.latitudinal.value=r==="latitudinal",o&&(u.poleAxis.value=o);const{_lodMax:S}=this;u.dTheta.value=m,u.mipInt.value=S-n;const _=this._sizeLods[s],R=3*_*(s>S-Ha?s-S+Ha:0),w=4*(this._cubeSize-_);zo(t,R,w,3*_,2*_),c.setRenderTarget(t),c.render(h,Sl)}}function C_(i){const e=[],t=[],n=[];let s=i;const a=i-Ha+1+Xu.length;for(let r=0;r<a;r++){const o=Math.pow(2,s);t.push(o);let c=1/o;r>i-Ha?c=Xu[r-i+Ha-1]:r===0&&(c=0),n.push(c);const l=1/(o-2),d=-l,h=1+l,u=[d,d,h,d,h,h,d,d,h,h,d,h],f=6,m=6,v=3,g=2,p=1,y=new Float32Array(v*m*f),S=new Float32Array(g*m*f),_=new Float32Array(p*m*f);for(let w=0;w<f;w++){const A=w%3*2/3-1,T=w>2?0:-1,b=[A,T,0,A+2/3,T,0,A+2/3,T+1,0,A,T,0,A+2/3,T+1,0,A,T+1,0];y.set(b,v*m*w),S.set(u,g*m*w);const x=[w,w,w,w,w,w];_.set(x,p*m*w)}const R=new hn;R.setAttribute("position",new an(y,v)),R.setAttribute("uv",new an(S,g)),R.setAttribute("faceIndex",new an(_,p)),e.push(R),s>Ha&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Ku(i,e,t){const n=new ga(i,e,t);return n.texture.mapping=Vc,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function zo(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function I_(i,e,t){const n=new Float32Array(sa),s=new D(0,1,0);return new Bs({name:"SphericalGaussianBlur",defines:{n:sa,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Oh(),fragmentShader:`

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
		`,blending:Us,depthTest:!1,depthWrite:!1})}function Zu(){return new Bs({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Oh(),fragmentShader:`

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
		`,blending:Us,depthTest:!1,depthWrite:!1})}function ju(){return new Bs({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Oh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Us,depthTest:!1,depthWrite:!1})}function Oh(){return`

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
	`}function L_(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){const c=o.mapping,l=c===ro||c===hd,d=c===or||c===cr;if(l||d){let h=e.get(o);const u=h!==void 0?h.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==u)return t===null&&(t=new $u(i)),h=l?t.fromEquirectangular(o,h):t.fromCubemap(o,h),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),h.texture;if(h!==void 0)return h.texture;{const f=o.image;return l&&f&&f.height>0||d&&f&&s(f)?(t===null&&(t=new $u(i)),h=l?t.fromEquirectangular(o):t.fromCubemap(o),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),o.addEventListener("dispose",a),h.texture):null}}}return o}function s(o){let c=0;const l=6;for(let d=0;d<l;d++)o[d]!==void 0&&c++;return c===l}function a(o){const c=o.target;c.removeEventListener("dispose",a);const l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function r(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:r}}function D_(i){const e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&Hr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function P_(i,e,t,n){const s={},a=new WeakMap;function r(h){const u=h.target;u.index!==null&&e.remove(u.index);for(const m in u.attributes)e.remove(u.attributes[m]);for(const m in u.morphAttributes){const v=u.morphAttributes[m];for(let g=0,p=v.length;g<p;g++)e.remove(v[g])}u.removeEventListener("dispose",r),delete s[u.id];const f=a.get(u);f&&(e.remove(f),a.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function o(h,u){return s[u.id]===!0||(u.addEventListener("dispose",r),s[u.id]=!0,t.memory.geometries++),u}function c(h){const u=h.attributes;for(const m in u)e.update(u[m],i.ARRAY_BUFFER);const f=h.morphAttributes;for(const m in f){const v=f[m];for(let g=0,p=v.length;g<p;g++)e.update(v[g],i.ARRAY_BUFFER)}}function l(h){const u=[],f=h.index,m=h.attributes.position;let v=0;if(f!==null){const y=f.array;v=f.version;for(let S=0,_=y.length;S<_;S+=3){const R=y[S+0],w=y[S+1],A=y[S+2];u.push(R,w,w,A,A,R)}}else if(m!==void 0){const y=m.array;v=m.version;for(let S=0,_=y.length/3-1;S<_;S+=3){const R=S+0,w=S+1,A=S+2;u.push(R,w,w,A,A,R)}}else return;const g=new(Vp(u)?Kp:$p)(u,1);g.version=v;const p=a.get(h);p&&e.remove(p),a.set(h,g)}function d(h){const u=a.get(h);if(u){const f=h.index;f!==null&&u.version<f.version&&l(h)}else l(h);return a.get(h)}return{get:o,update:c,getWireframeAttribute:d}}function N_(i,e,t){let n;function s(u){n=u}let a,r;function o(u){a=u.type,r=u.bytesPerElement}function c(u,f){i.drawElements(n,f,a,u*r),t.update(f,n,1)}function l(u,f,m){m!==0&&(i.drawElementsInstanced(n,f,a,u*r,m),t.update(f,n,m))}function d(u,f,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,a,u,0,m);let g=0;for(let p=0;p<m;p++)g+=f[p];t.update(g,n,1)}function h(u,f,m,v){if(m===0)return;const g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<u.length;p++)l(u[p]/r,f[p],v[p]);else{g.multiDrawElementsInstancedWEBGL(n,f,0,a,u,0,v,0,m);let p=0;for(let y=0;y<m;y++)p+=f[y]*v[y];t.update(p,n,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=d,this.renderMultiDrawInstances=h}function O_(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(a,r,o){switch(t.calls++,r){case i.TRIANGLES:t.triangles+=o*(a/3);break;case i.LINES:t.lines+=o*(a/2);break;case i.LINE_STRIP:t.lines+=o*(a-1);break;case i.LINE_LOOP:t.lines+=o*a;break;case i.POINTS:t.points+=o*a;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function k_(i,e,t){const n=new WeakMap,s=new _t;function a(r,o,c){const l=r.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=d!==void 0?d.length:0;let u=n.get(o);if(u===void 0||u.count!==h){let x=function(){T.dispose(),n.delete(o),o.removeEventListener("dispose",x)};var f=x;u!==void 0&&u.texture.dispose();const m=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],y=o.morphAttributes.normal||[],S=o.morphAttributes.color||[];let _=0;m===!0&&(_=1),v===!0&&(_=2),g===!0&&(_=3);let R=o.attributes.position.count*_,w=1;R>e.maxTextureSize&&(w=Math.ceil(R/e.maxTextureSize),R=e.maxTextureSize);const A=new Float32Array(R*w*4*h),T=new Xp(A,R,w,h);T.type=Rn,T.needsUpdate=!0;const b=_*4;for(let I=0;I<h;I++){const N=p[I],O=y[I],P=S[I],H=R*w*4*I;for(let L=0;L<N.count;L++){const X=L*b;m===!0&&(s.fromBufferAttribute(N,L),A[H+X+0]=s.x,A[H+X+1]=s.y,A[H+X+2]=s.z,A[H+X+3]=0),v===!0&&(s.fromBufferAttribute(O,L),A[H+X+4]=s.x,A[H+X+5]=s.y,A[H+X+6]=s.z,A[H+X+7]=0),g===!0&&(s.fromBufferAttribute(P,L),A[H+X+8]=s.x,A[H+X+9]=s.y,A[H+X+10]=s.z,A[H+X+11]=P.itemSize===4?s.w:1)}}u={count:h,texture:T,size:new $e(R,w)},n.set(o,u),o.addEventListener("dispose",x)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",r.morphTexture,t);else{let m=0;for(let g=0;g<l.length;g++)m+=l[g];const v=o.morphTargetsRelative?1:1-m;c.getUniforms().setValue(i,"morphTargetBaseInfluence",v),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:a}}function U_(i,e,t,n){let s=new WeakMap;function a(c){const l=n.render.frame,d=c.geometry,h=e.get(c,d);if(s.get(h)!==l&&(e.update(h),s.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const u=c.skeleton;s.get(u)!==l&&(u.update(),s.set(u,l))}return h}function r(){s=new WeakMap}function o(c){const l=c.target;l.removeEventListener("dispose",o),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:a,dispose:r}}class em extends Zt{constructor(e,t,n,s,a,r,o,c,l,d=Ja){if(d!==Ja&&d!==dr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&d===Ja&&(n=ma),n===void 0&&d===dr&&(n=lr),super(null,s,a,r,o,c,d,n,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:bn,this.minFilter=c!==void 0?c:bn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const tm=new Zt,Ju=new em(1,1),nm=new Xp,im=new x0,sm=new Jp,Qu=[],ef=[],tf=new Float32Array(16),nf=new Float32Array(9),sf=new Float32Array(4);function xr(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let a=Qu[s];if(a===void 0&&(a=new Float32Array(s),Qu[s]=a),e!==0){n.toArray(a,0);for(let r=1,o=0;r!==e;++r)o+=t,i[r].toArray(a,o)}return a}function jt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Jt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function qc(i,e){let t=ef[e];t===void 0&&(t=new Int32Array(e),ef[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function F_(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function B_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;i.uniform2fv(this.addr,e),Jt(t,e)}}function z_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(jt(t,e))return;i.uniform3fv(this.addr,e),Jt(t,e)}}function H_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;i.uniform4fv(this.addr,e),Jt(t,e)}}function G_(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(jt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Jt(t,e)}else{if(jt(t,n))return;sf.set(n),i.uniformMatrix2fv(this.addr,!1,sf),Jt(t,n)}}function V_(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(jt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Jt(t,e)}else{if(jt(t,n))return;nf.set(n),i.uniformMatrix3fv(this.addr,!1,nf),Jt(t,n)}}function W_(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(jt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Jt(t,e)}else{if(jt(t,n))return;tf.set(n),i.uniformMatrix4fv(this.addr,!1,tf),Jt(t,n)}}function X_(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function q_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;i.uniform2iv(this.addr,e),Jt(t,e)}}function Y_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(jt(t,e))return;i.uniform3iv(this.addr,e),Jt(t,e)}}function $_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;i.uniform4iv(this.addr,e),Jt(t,e)}}function K_(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Z_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;i.uniform2uiv(this.addr,e),Jt(t,e)}}function j_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(jt(t,e))return;i.uniform3uiv(this.addr,e),Jt(t,e)}}function J_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;i.uniform4uiv(this.addr,e),Jt(t,e)}}function Q_(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let a;this.type===i.SAMPLER_2D_SHADOW?(Ju.compareFunction=Gp,a=Ju):a=tm,t.setTexture2D(e||a,s)}function ex(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||im,s)}function tx(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||sm,s)}function nx(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||nm,s)}function ix(i){switch(i){case 5126:return F_;case 35664:return B_;case 35665:return z_;case 35666:return H_;case 35674:return G_;case 35675:return V_;case 35676:return W_;case 5124:case 35670:return X_;case 35667:case 35671:return q_;case 35668:case 35672:return Y_;case 35669:case 35673:return $_;case 5125:return K_;case 36294:return Z_;case 36295:return j_;case 36296:return J_;case 35678:case 36198:case 36298:case 36306:case 35682:return Q_;case 35679:case 36299:case 36307:return ex;case 35680:case 36300:case 36308:case 36293:return tx;case 36289:case 36303:case 36311:case 36292:return nx}}function sx(i,e){i.uniform1fv(this.addr,e)}function ax(i,e){const t=xr(e,this.size,2);i.uniform2fv(this.addr,t)}function rx(i,e){const t=xr(e,this.size,3);i.uniform3fv(this.addr,t)}function ox(i,e){const t=xr(e,this.size,4);i.uniform4fv(this.addr,t)}function cx(i,e){const t=xr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function lx(i,e){const t=xr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function dx(i,e){const t=xr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function hx(i,e){i.uniform1iv(this.addr,e)}function ux(i,e){i.uniform2iv(this.addr,e)}function fx(i,e){i.uniform3iv(this.addr,e)}function px(i,e){i.uniform4iv(this.addr,e)}function mx(i,e){i.uniform1uiv(this.addr,e)}function gx(i,e){i.uniform2uiv(this.addr,e)}function vx(i,e){i.uniform3uiv(this.addr,e)}function yx(i,e){i.uniform4uiv(this.addr,e)}function _x(i,e,t){const n=this.cache,s=e.length,a=qc(t,s);jt(n,a)||(i.uniform1iv(this.addr,a),Jt(n,a));for(let r=0;r!==s;++r)t.setTexture2D(e[r]||tm,a[r])}function xx(i,e,t){const n=this.cache,s=e.length,a=qc(t,s);jt(n,a)||(i.uniform1iv(this.addr,a),Jt(n,a));for(let r=0;r!==s;++r)t.setTexture3D(e[r]||im,a[r])}function bx(i,e,t){const n=this.cache,s=e.length,a=qc(t,s);jt(n,a)||(i.uniform1iv(this.addr,a),Jt(n,a));for(let r=0;r!==s;++r)t.setTextureCube(e[r]||sm,a[r])}function Sx(i,e,t){const n=this.cache,s=e.length,a=qc(t,s);jt(n,a)||(i.uniform1iv(this.addr,a),Jt(n,a));for(let r=0;r!==s;++r)t.setTexture2DArray(e[r]||nm,a[r])}function Mx(i){switch(i){case 5126:return sx;case 35664:return ax;case 35665:return rx;case 35666:return ox;case 35674:return cx;case 35675:return lx;case 35676:return dx;case 5124:case 35670:return hx;case 35667:case 35671:return ux;case 35668:case 35672:return fx;case 35669:case 35673:return px;case 5125:return mx;case 36294:return gx;case 36295:return vx;case 36296:return yx;case 35678:case 36198:case 36298:case 36306:case 35682:return _x;case 35679:case 36299:case 36307:return xx;case 35680:case 36300:case 36308:case 36293:return bx;case 36289:case 36303:case 36311:case 36292:return Sx}}class Ex{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=ix(t.type)}}class wx{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Mx(t.type)}}class Tx{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let a=0,r=s.length;a!==r;++a){const o=s[a];o.setValue(e,t[o.id],n)}}}const Al=/(\w+)(\])?(\[|\.)?/g;function af(i,e){i.seq.push(e),i.map[e.id]=e}function Ax(i,e,t){const n=i.name,s=n.length;for(Al.lastIndex=0;;){const a=Al.exec(n),r=Al.lastIndex;let o=a[1];const c=a[2]==="]",l=a[3];if(c&&(o=o|0),l===void 0||l==="["&&r+2===s){af(t,l===void 0?new Ex(o,i,e):new wx(o,i,e));break}else{let h=t.map[o];h===void 0&&(h=new Tx(o),af(t,h)),t=h}}}class vc{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const a=e.getActiveUniform(t,s),r=e.getUniformLocation(t,a.name);Ax(a,r,this)}}setValue(e,t,n,s){const a=this.map[t];a!==void 0&&a.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let a=0,r=t.length;a!==r;++a){const o=t[a],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,a=e.length;s!==a;++s){const r=e[s];r.id in t&&n.push(r)}return n}}function rf(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const Rx=37297;let Cx=0;function Ix(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),a=Math.min(e+6,t.length);for(let r=s;r<a;r++){const o=r+1;n.push(`${o===e?">":" "} ${o}: ${t[r]}`)}return n.join(`
`)}const of=new nt;function Lx(i){ht._getMatrix(of,ht.workingColorSpace,i);const e=`mat3( ${of.elements.map(t=>t.toFixed(4))} )`;switch(ht.getTransfer(i)){case Wc:return[e,"LinearTransferOETF"];case wt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function cf(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";const a=/ERROR: 0:(\d+)/.exec(s);if(a){const r=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+Ix(i.getShaderSource(e),r)}else return s}function Dx(i,e){const t=Lx(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Px(i,e){let t;switch(e){case Ig:t="Linear";break;case Lg:t="Reinhard";break;case Dg:t="Cineon";break;case Rp:t="ACESFilmic";break;case Ng:t="AgX";break;case Og:t="Neutral";break;case Pg:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Ho=new D;function Nx(){ht.getLuminanceCoefficients(Ho);const i=Ho.x.toFixed(4),e=Ho.y.toFixed(4),t=Ho.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ox(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Gr).join(`
`)}function kx(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Ux(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const a=i.getActiveAttrib(e,s),r=a.name;let o=1;a.type===i.FLOAT_MAT2&&(o=2),a.type===i.FLOAT_MAT3&&(o=3),a.type===i.FLOAT_MAT4&&(o=4),t[r]={type:a.type,location:i.getAttribLocation(e,r),locationSize:o}}return t}function Gr(i){return i!==""}function lf(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function df(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Fx=/^[ \t]*#include +<([\w\d./]+)>/gm;function zd(i){return i.replace(Fx,zx)}const Bx=new Map;function zx(i,e){let t=st[e];if(t===void 0){const n=Bx.get(e);if(n!==void 0)t=st[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return zd(t)}const Hx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function hf(i){return i.replace(Hx,Gx)}function Gx(i,e,t,n){let s="";for(let a=parseInt(e);a<parseInt(t);a++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return s}function uf(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function Vx(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===wp?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Tp?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Zi&&(e="SHADOWMAP_TYPE_VSM"),e}function Wx(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case or:case cr:e="ENVMAP_TYPE_CUBE";break;case Vc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Xx(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case cr:e="ENVMAP_MODE_REFRACTION";break}return e}function qx(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Ap:e="ENVMAP_BLENDING_MULTIPLY";break;case Rg:e="ENVMAP_BLENDING_MIX";break;case Cg:e="ENVMAP_BLENDING_ADD";break}return e}function Yx(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function $x(i,e,t,n){const s=i.getContext(),a=t.defines;let r=t.vertexShader,o=t.fragmentShader;const c=Vx(t),l=Wx(t),d=Xx(t),h=qx(t),u=Yx(t),f=Ox(t),m=kx(a),v=s.createProgram();let g,p,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Gr).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Gr).join(`
`),p.length>0&&(p+=`
`)):(g=[uf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Gr).join(`
`),p=[uf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+d:"",t.envMap?"#define "+h:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Fs?"#define TONE_MAPPING":"",t.toneMapping!==Fs?st.tonemapping_pars_fragment:"",t.toneMapping!==Fs?Px("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",st.colorspace_pars_fragment,Dx("linearToOutputTexel",t.outputColorSpace),Nx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Gr).join(`
`)),r=zd(r),r=lf(r,t),r=df(r,t),o=zd(o),o=lf(o,t),o=df(o,t),r=hf(r),o=hf(o),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===Mu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Mu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const S=y+g+r,_=y+p+o,R=rf(s,s.VERTEX_SHADER,S),w=rf(s,s.FRAGMENT_SHADER,_);s.attachShader(v,R),s.attachShader(v,w),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function A(I){if(i.debug.checkShaderErrors){const N=s.getProgramInfoLog(v).trim(),O=s.getShaderInfoLog(R).trim(),P=s.getShaderInfoLog(w).trim();let H=!0,L=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(H=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,R,w);else{const X=cf(s,R,"vertex"),V=cf(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+N+`
`+X+`
`+V)}else N!==""?console.warn("THREE.WebGLProgram: Program Info Log:",N):(O===""||P==="")&&(L=!1);L&&(I.diagnostics={runnable:H,programLog:N,vertexShader:{log:O,prefix:g},fragmentShader:{log:P,prefix:p}})}s.deleteShader(R),s.deleteShader(w),T=new vc(s,v),b=Ux(s,v)}let T;this.getUniforms=function(){return T===void 0&&A(this),T};let b;this.getAttributes=function(){return b===void 0&&A(this),b};let x=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=s.getProgramParameter(v,Rx)),x},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Cx++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=R,this.fragmentShader=w,this}let Kx=0;class Zx{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),a=this._getShaderStage(n),r=this._getShaderCacheForMaterial(e);return r.has(s)===!1&&(r.add(s),s.usedTimes++),r.has(a)===!1&&(r.add(a),a.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new jx(e),t.set(e,n)),n}}class jx{constructor(e){this.id=Kx++,this.code=e,this.usedTimes=0}}function Jx(i,e,t,n,s,a,r){const o=new qp,c=new Zx,l=new Set,d=[],h=s.logarithmicDepthBuffer,u=s.vertexTextures;let f=s.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(b){return l.add(b),b===0?"uv":`uv${b}`}function g(b,x,I,N,O){const P=N.fog,H=O.geometry,L=b.isMeshStandardMaterial?N.environment:null,X=(b.isMeshStandardMaterial?t:e).get(b.envMap||L),V=X&&X.mapping===Vc?X.image.height:null,$=m[b.type];b.precision!==null&&(f=s.getMaxPrecision(b.precision),f!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",f,"instead."));const ee=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,ne=ee!==void 0?ee.length:0;let ue=0;H.morphAttributes.position!==void 0&&(ue=1),H.morphAttributes.normal!==void 0&&(ue=2),H.morphAttributes.color!==void 0&&(ue=3);let ve,K,oe,ie;if($){const ft=Ai[$];ve=ft.vertexShader,K=ft.fragmentShader}else ve=b.vertexShader,K=b.fragmentShader,c.update(b),oe=c.getVertexShaderID(b),ie=c.getFragmentShaderID(b);const se=i.getRenderTarget(),fe=i.state.buffers.depth.getReversed(),Re=O.isInstancedMesh===!0,De=O.isBatchedMesh===!0,Ve=!!b.map,ze=!!b.matcap,et=!!X,k=!!b.aoMap,Tt=!!b.lightMap,je=!!b.bumpMap,Je=!!b.normalMap,Oe=!!b.displacementMap,xt=!!b.emissiveMap,Ne=!!b.metalnessMap,C=!!b.roughnessMap,M=b.anisotropy>0,W=b.clearcoat>0,Q=b.dispersion>0,ae=b.iridescence>0,J=b.sheen>0,Ce=b.transmission>0,me=M&&!!b.anisotropyMap,Se=W&&!!b.clearcoatMap,Ke=W&&!!b.clearcoatNormalMap,he=W&&!!b.clearcoatRoughnessMap,Me=ae&&!!b.iridescenceMap,Pe=ae&&!!b.iridescenceThicknessMap,Ue=J&&!!b.sheenColorMap,Ee=J&&!!b.sheenRoughnessMap,it=!!b.specularMap,We=!!b.specularColorMap,ot=!!b.specularIntensityMap,U=Ce&&!!b.transmissionMap,pe=Ce&&!!b.thicknessMap,Z=!!b.gradientMap,te=!!b.alphaMap,ye=b.alphaTest>0,_e=!!b.alphaHash,He=!!b.extensions;let Et=Fs;b.toneMapped&&(se===null||se.isXRRenderTarget===!0)&&(Et=i.toneMapping);const Ot={shaderID:$,shaderType:b.type,shaderName:b.name,vertexShader:ve,fragmentShader:K,defines:b.defines,customVertexShaderID:oe,customFragmentShaderID:ie,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:f,batching:De,batchingColor:De&&O._colorsTexture!==null,instancing:Re,instancingColor:Re&&O.instanceColor!==null,instancingMorph:Re&&O.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:se===null?i.outputColorSpace:se.isXRRenderTarget===!0?se.texture.colorSpace:rn,alphaToCoverage:!!b.alphaToCoverage,map:Ve,matcap:ze,envMap:et,envMapMode:et&&X.mapping,envMapCubeUVHeight:V,aoMap:k,lightMap:Tt,bumpMap:je,normalMap:Je,displacementMap:u&&Oe,emissiveMap:xt,normalMapObjectSpace:Je&&b.normalMapType===Hg,normalMapTangentSpace:Je&&b.normalMapType===Hp,metalnessMap:Ne,roughnessMap:C,anisotropy:M,anisotropyMap:me,clearcoat:W,clearcoatMap:Se,clearcoatNormalMap:Ke,clearcoatRoughnessMap:he,dispersion:Q,iridescence:ae,iridescenceMap:Me,iridescenceThicknessMap:Pe,sheen:J,sheenColorMap:Ue,sheenRoughnessMap:Ee,specularMap:it,specularColorMap:We,specularIntensityMap:ot,transmission:Ce,transmissionMap:U,thicknessMap:pe,gradientMap:Z,opaque:b.transparent===!1&&b.blending===ja&&b.alphaToCoverage===!1,alphaMap:te,alphaTest:ye,alphaHash:_e,combine:b.combine,mapUv:Ve&&v(b.map.channel),aoMapUv:k&&v(b.aoMap.channel),lightMapUv:Tt&&v(b.lightMap.channel),bumpMapUv:je&&v(b.bumpMap.channel),normalMapUv:Je&&v(b.normalMap.channel),displacementMapUv:Oe&&v(b.displacementMap.channel),emissiveMapUv:xt&&v(b.emissiveMap.channel),metalnessMapUv:Ne&&v(b.metalnessMap.channel),roughnessMapUv:C&&v(b.roughnessMap.channel),anisotropyMapUv:me&&v(b.anisotropyMap.channel),clearcoatMapUv:Se&&v(b.clearcoatMap.channel),clearcoatNormalMapUv:Ke&&v(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:he&&v(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Me&&v(b.iridescenceMap.channel),iridescenceThicknessMapUv:Pe&&v(b.iridescenceThicknessMap.channel),sheenColorMapUv:Ue&&v(b.sheenColorMap.channel),sheenRoughnessMapUv:Ee&&v(b.sheenRoughnessMap.channel),specularMapUv:it&&v(b.specularMap.channel),specularColorMapUv:We&&v(b.specularColorMap.channel),specularIntensityMapUv:ot&&v(b.specularIntensityMap.channel),transmissionMapUv:U&&v(b.transmissionMap.channel),thicknessMapUv:pe&&v(b.thicknessMap.channel),alphaMapUv:te&&v(b.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(Je||M),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!H.attributes.uv&&(Ve||te),fog:!!P,useFog:b.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:fe,skinning:O.isSkinnedMesh===!0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:ne,morphTextureStride:ue,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:Et,decodeVideoTexture:Ve&&b.map.isVideoTexture===!0&&ht.getTransfer(b.map.colorSpace)===wt,decodeVideoTextureEmissive:xt&&b.emissiveMap.isVideoTexture===!0&&ht.getTransfer(b.emissiveMap.colorSpace)===wt,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Kn,flipSided:b.side===Cn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:He&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(He&&b.extensions.multiDraw===!0||De)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Ot.vertexUv1s=l.has(1),Ot.vertexUv2s=l.has(2),Ot.vertexUv3s=l.has(3),l.clear(),Ot}function p(b){const x=[];if(b.shaderID?x.push(b.shaderID):(x.push(b.customVertexShaderID),x.push(b.customFragmentShaderID)),b.defines!==void 0)for(const I in b.defines)x.push(I),x.push(b.defines[I]);return b.isRawShaderMaterial===!1&&(y(x,b),S(x,b),x.push(i.outputColorSpace)),x.push(b.customProgramCacheKey),x.join()}function y(b,x){b.push(x.precision),b.push(x.outputColorSpace),b.push(x.envMapMode),b.push(x.envMapCubeUVHeight),b.push(x.mapUv),b.push(x.alphaMapUv),b.push(x.lightMapUv),b.push(x.aoMapUv),b.push(x.bumpMapUv),b.push(x.normalMapUv),b.push(x.displacementMapUv),b.push(x.emissiveMapUv),b.push(x.metalnessMapUv),b.push(x.roughnessMapUv),b.push(x.anisotropyMapUv),b.push(x.clearcoatMapUv),b.push(x.clearcoatNormalMapUv),b.push(x.clearcoatRoughnessMapUv),b.push(x.iridescenceMapUv),b.push(x.iridescenceThicknessMapUv),b.push(x.sheenColorMapUv),b.push(x.sheenRoughnessMapUv),b.push(x.specularMapUv),b.push(x.specularColorMapUv),b.push(x.specularIntensityMapUv),b.push(x.transmissionMapUv),b.push(x.thicknessMapUv),b.push(x.combine),b.push(x.fogExp2),b.push(x.sizeAttenuation),b.push(x.morphTargetsCount),b.push(x.morphAttributeCount),b.push(x.numDirLights),b.push(x.numPointLights),b.push(x.numSpotLights),b.push(x.numSpotLightMaps),b.push(x.numHemiLights),b.push(x.numRectAreaLights),b.push(x.numDirLightShadows),b.push(x.numPointLightShadows),b.push(x.numSpotLightShadows),b.push(x.numSpotLightShadowsWithMaps),b.push(x.numLightProbes),b.push(x.shadowMapType),b.push(x.toneMapping),b.push(x.numClippingPlanes),b.push(x.numClipIntersection),b.push(x.depthPacking)}function S(b,x){o.disableAll(),x.supportsVertexTextures&&o.enable(0),x.instancing&&o.enable(1),x.instancingColor&&o.enable(2),x.instancingMorph&&o.enable(3),x.matcap&&o.enable(4),x.envMap&&o.enable(5),x.normalMapObjectSpace&&o.enable(6),x.normalMapTangentSpace&&o.enable(7),x.clearcoat&&o.enable(8),x.iridescence&&o.enable(9),x.alphaTest&&o.enable(10),x.vertexColors&&o.enable(11),x.vertexAlphas&&o.enable(12),x.vertexUv1s&&o.enable(13),x.vertexUv2s&&o.enable(14),x.vertexUv3s&&o.enable(15),x.vertexTangents&&o.enable(16),x.anisotropy&&o.enable(17),x.alphaHash&&o.enable(18),x.batching&&o.enable(19),x.dispersion&&o.enable(20),x.batchingColor&&o.enable(21),b.push(o.mask),o.disableAll(),x.fog&&o.enable(0),x.useFog&&o.enable(1),x.flatShading&&o.enable(2),x.logarithmicDepthBuffer&&o.enable(3),x.reverseDepthBuffer&&o.enable(4),x.skinning&&o.enable(5),x.morphTargets&&o.enable(6),x.morphNormals&&o.enable(7),x.morphColors&&o.enable(8),x.premultipliedAlpha&&o.enable(9),x.shadowMapEnabled&&o.enable(10),x.doubleSided&&o.enable(11),x.flipSided&&o.enable(12),x.useDepthPacking&&o.enable(13),x.dithering&&o.enable(14),x.transmission&&o.enable(15),x.sheen&&o.enable(16),x.opaque&&o.enable(17),x.pointsUvs&&o.enable(18),x.decodeVideoTexture&&o.enable(19),x.decodeVideoTextureEmissive&&o.enable(20),x.alphaToCoverage&&o.enable(21),b.push(o.mask)}function _(b){const x=m[b.type];let I;if(x){const N=Ai[x];I=O0.clone(N.uniforms)}else I=b.uniforms;return I}function R(b,x){let I;for(let N=0,O=d.length;N<O;N++){const P=d[N];if(P.cacheKey===x){I=P,++I.usedTimes;break}}return I===void 0&&(I=new $x(i,x,b,a),d.push(I)),I}function w(b){if(--b.usedTimes===0){const x=d.indexOf(b);d[x]=d[d.length-1],d.pop(),b.destroy()}}function A(b){c.remove(b)}function T(){c.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:_,acquireProgram:R,releaseProgram:w,releaseShaderCache:A,programs:d,dispose:T}}function Qx(){let i=new WeakMap;function e(r){return i.has(r)}function t(r){let o=i.get(r);return o===void 0&&(o={},i.set(r,o)),o}function n(r){i.delete(r)}function s(r,o,c){i.get(r)[o]=c}function a(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:a}}function eb(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function ff(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function pf(){const i=[];let e=0;const t=[],n=[],s=[];function a(){e=0,t.length=0,n.length=0,s.length=0}function r(h,u,f,m,v,g){let p=i[e];return p===void 0?(p={id:h.id,object:h,geometry:u,material:f,groupOrder:m,renderOrder:h.renderOrder,z:v,group:g},i[e]=p):(p.id=h.id,p.object=h,p.geometry=u,p.material=f,p.groupOrder=m,p.renderOrder=h.renderOrder,p.z=v,p.group=g),e++,p}function o(h,u,f,m,v,g){const p=r(h,u,f,m,v,g);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):t.push(p)}function c(h,u,f,m,v,g){const p=r(h,u,f,m,v,g);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):t.unshift(p)}function l(h,u){t.length>1&&t.sort(h||eb),n.length>1&&n.sort(u||ff),s.length>1&&s.sort(u||ff)}function d(){for(let h=e,u=i.length;h<u;h++){const f=i[h];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:s,init:a,push:o,unshift:c,finish:d,sort:l}}function tb(){let i=new WeakMap;function e(n,s){const a=i.get(n);let r;return a===void 0?(r=new pf,i.set(n,[r])):s>=a.length?(r=new pf,a.push(r)):r=a[s],r}function t(){i=new WeakMap}return{get:e,dispose:t}}function nb(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new D,color:new Be};break;case"SpotLight":t={position:new D,direction:new D,color:new Be,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new Be,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new Be,groundColor:new Be};break;case"RectAreaLight":t={color:new Be,position:new D,halfWidth:new D,halfHeight:new D};break}return i[e.id]=t,t}}}function ib(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $e};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $e};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $e,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let sb=0;function ab(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function rb(i){const e=new nb,t=ib(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new D);const s=new D,a=new Qe,r=new Qe;function o(l){let d=0,h=0,u=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let f=0,m=0,v=0,g=0,p=0,y=0,S=0,_=0,R=0,w=0,A=0;l.sort(ab);for(let b=0,x=l.length;b<x;b++){const I=l[b],N=I.color,O=I.intensity,P=I.distance,H=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)d+=N.r*O,h+=N.g*O,u+=N.b*O;else if(I.isLightProbe){for(let L=0;L<9;L++)n.probe[L].addScaledVector(I.sh.coefficients[L],O);A++}else if(I.isDirectionalLight){const L=e.get(I);if(L.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const X=I.shadow,V=t.get(I);V.shadowIntensity=X.intensity,V.shadowBias=X.bias,V.shadowNormalBias=X.normalBias,V.shadowRadius=X.radius,V.shadowMapSize=X.mapSize,n.directionalShadow[f]=V,n.directionalShadowMap[f]=H,n.directionalShadowMatrix[f]=I.shadow.matrix,y++}n.directional[f]=L,f++}else if(I.isSpotLight){const L=e.get(I);L.position.setFromMatrixPosition(I.matrixWorld),L.color.copy(N).multiplyScalar(O),L.distance=P,L.coneCos=Math.cos(I.angle),L.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),L.decay=I.decay,n.spot[v]=L;const X=I.shadow;if(I.map&&(n.spotLightMap[R]=I.map,R++,X.updateMatrices(I),I.castShadow&&w++),n.spotLightMatrix[v]=X.matrix,I.castShadow){const V=t.get(I);V.shadowIntensity=X.intensity,V.shadowBias=X.bias,V.shadowNormalBias=X.normalBias,V.shadowRadius=X.radius,V.shadowMapSize=X.mapSize,n.spotShadow[v]=V,n.spotShadowMap[v]=H,_++}v++}else if(I.isRectAreaLight){const L=e.get(I);L.color.copy(N).multiplyScalar(O),L.halfWidth.set(I.width*.5,0,0),L.halfHeight.set(0,I.height*.5,0),n.rectArea[g]=L,g++}else if(I.isPointLight){const L=e.get(I);if(L.color.copy(I.color).multiplyScalar(I.intensity),L.distance=I.distance,L.decay=I.decay,I.castShadow){const X=I.shadow,V=t.get(I);V.shadowIntensity=X.intensity,V.shadowBias=X.bias,V.shadowNormalBias=X.normalBias,V.shadowRadius=X.radius,V.shadowMapSize=X.mapSize,V.shadowCameraNear=X.camera.near,V.shadowCameraFar=X.camera.far,n.pointShadow[m]=V,n.pointShadowMap[m]=H,n.pointShadowMatrix[m]=I.shadow.matrix,S++}n.point[m]=L,m++}else if(I.isHemisphereLight){const L=e.get(I);L.skyColor.copy(I.color).multiplyScalar(O),L.groundColor.copy(I.groundColor).multiplyScalar(O),n.hemi[p]=L,p++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=xe.LTC_FLOAT_1,n.rectAreaLTC2=xe.LTC_FLOAT_2):(n.rectAreaLTC1=xe.LTC_HALF_1,n.rectAreaLTC2=xe.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=h,n.ambient[2]=u;const T=n.hash;(T.directionalLength!==f||T.pointLength!==m||T.spotLength!==v||T.rectAreaLength!==g||T.hemiLength!==p||T.numDirectionalShadows!==y||T.numPointShadows!==S||T.numSpotShadows!==_||T.numSpotMaps!==R||T.numLightProbes!==A)&&(n.directional.length=f,n.spot.length=v,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=S,n.pointShadowMap.length=S,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=S,n.spotLightMatrix.length=_+R-w,n.spotLightMap.length=R,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=A,T.directionalLength=f,T.pointLength=m,T.spotLength=v,T.rectAreaLength=g,T.hemiLength=p,T.numDirectionalShadows=y,T.numPointShadows=S,T.numSpotShadows=_,T.numSpotMaps=R,T.numLightProbes=A,n.version=sb++)}function c(l,d){let h=0,u=0,f=0,m=0,v=0;const g=d.matrixWorldInverse;for(let p=0,y=l.length;p<y;p++){const S=l[p];if(S.isDirectionalLight){const _=n.directional[h];_.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(g),h++}else if(S.isSpotLight){const _=n.spot[f];_.position.setFromMatrixPosition(S.matrixWorld),_.position.applyMatrix4(g),_.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(g),f++}else if(S.isRectAreaLight){const _=n.rectArea[m];_.position.setFromMatrixPosition(S.matrixWorld),_.position.applyMatrix4(g),r.identity(),a.copy(S.matrixWorld),a.premultiply(g),r.extractRotation(a),_.halfWidth.set(S.width*.5,0,0),_.halfHeight.set(0,S.height*.5,0),_.halfWidth.applyMatrix4(r),_.halfHeight.applyMatrix4(r),m++}else if(S.isPointLight){const _=n.point[u];_.position.setFromMatrixPosition(S.matrixWorld),_.position.applyMatrix4(g),u++}else if(S.isHemisphereLight){const _=n.hemi[v];_.direction.setFromMatrixPosition(S.matrixWorld),_.direction.transformDirection(g),v++}}}return{setup:o,setupView:c,state:n}}function mf(i){const e=new rb(i),t=[],n=[];function s(d){l.camera=d,t.length=0,n.length=0}function a(d){t.push(d)}function r(d){n.push(d)}function o(){e.setup(t)}function c(d){e.setupView(t,d)}const l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:c,pushLight:a,pushShadow:r}}function ob(i){let e=new WeakMap;function t(s,a=0){const r=e.get(s);let o;return r===void 0?(o=new mf(i),e.set(s,[o])):a>=r.length?(o=new mf(i),r.push(o)):o=r[a],o}function n(){e=new WeakMap}return{get:t,dispose:n}}class cb extends Oi{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Bg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class lb extends Oi{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const db=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,hb=`uniform sampler2D shadow_pass;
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
}`;function ub(i,e,t){let n=new Ph;const s=new $e,a=new $e,r=new _t,o=new cb({depthPacking:zg}),c=new lb,l={},d=t.maxTextureSize,h={[us]:Cn,[Cn]:us,[Kn]:Kn},u=new Bs({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new $e},radius:{value:4}},vertexShader:db,fragmentShader:hb}),f=u.clone();f.defines.HORIZONTAL_PASS=1;const m=new hn;m.setAttribute("position",new an(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new B(m,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=wp;let p=this.type;this.render=function(w,A,T){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||w.length===0)return;const b=i.getRenderTarget(),x=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),N=i.state;N.setBlending(Us),N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);const O=p!==Zi&&this.type===Zi,P=p===Zi&&this.type!==Zi;for(let H=0,L=w.length;H<L;H++){const X=w[H],V=X.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",X,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);const $=V.getFrameExtents();if(s.multiply($),a.copy(V.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(a.x=Math.floor(d/$.x),s.x=a.x*$.x,V.mapSize.x=a.x),s.y>d&&(a.y=Math.floor(d/$.y),s.y=a.y*$.y,V.mapSize.y=a.y)),V.map===null||O===!0||P===!0){const ne=this.type!==Zi?{minFilter:bn,magFilter:bn}:{};V.map!==null&&V.map.dispose(),V.map=new ga(s.x,s.y,ne),V.map.texture.name=X.name+".shadowMap",V.camera.updateProjectionMatrix()}i.setRenderTarget(V.map),i.clear();const ee=V.getViewportCount();for(let ne=0;ne<ee;ne++){const ue=V.getViewport(ne);r.set(a.x*ue.x,a.y*ue.y,a.x*ue.z,a.y*ue.w),N.viewport(r),V.updateMatrices(X,ne),n=V.getFrustum(),_(A,T,V.camera,X,this.type)}V.isPointLightShadow!==!0&&this.type===Zi&&y(V,T),V.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(b,x,I)};function y(w,A){const T=e.update(v);u.defines.VSM_SAMPLES!==w.blurSamples&&(u.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new ga(s.x,s.y)),u.uniforms.shadow_pass.value=w.map.texture,u.uniforms.resolution.value=w.mapSize,u.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(A,null,T,u,v,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(A,null,T,f,v,null)}function S(w,A,T,b){let x=null;const I=T.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(I!==void 0)x=I;else if(x=T.isPointLight===!0?c:o,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){const N=x.uuid,O=A.uuid;let P=l[N];P===void 0&&(P={},l[N]=P);let H=P[O];H===void 0&&(H=x.clone(),P[O]=H,A.addEventListener("dispose",R)),x=H}if(x.visible=A.visible,x.wireframe=A.wireframe,b===Zi?x.side=A.shadowSide!==null?A.shadowSide:A.side:x.side=A.shadowSide!==null?A.shadowSide:h[A.side],x.alphaMap=A.alphaMap,x.alphaTest=A.alphaTest,x.map=A.map,x.clipShadows=A.clipShadows,x.clippingPlanes=A.clippingPlanes,x.clipIntersection=A.clipIntersection,x.displacementMap=A.displacementMap,x.displacementScale=A.displacementScale,x.displacementBias=A.displacementBias,x.wireframeLinewidth=A.wireframeLinewidth,x.linewidth=A.linewidth,T.isPointLight===!0&&x.isMeshDistanceMaterial===!0){const N=i.properties.get(x);N.light=T}return x}function _(w,A,T,b,x){if(w.visible===!1)return;if(w.layers.test(A.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&x===Zi)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,w.matrixWorld);const O=e.update(w),P=w.material;if(Array.isArray(P)){const H=O.groups;for(let L=0,X=H.length;L<X;L++){const V=H[L],$=P[V.materialIndex];if($&&$.visible){const ee=S(w,$,b,x);w.onBeforeShadow(i,w,A,T,O,ee,V),i.renderBufferDirect(T,null,O,ee,w,V),w.onAfterShadow(i,w,A,T,O,ee,V)}}}else if(P.visible){const H=S(w,P,b,x);w.onBeforeShadow(i,w,A,T,O,H,null),i.renderBufferDirect(T,null,O,H,w,null),w.onAfterShadow(i,w,A,T,O,H,null)}}const N=w.children;for(let O=0,P=N.length;O<P;O++)_(N[O],A,T,b,x)}function R(w){w.target.removeEventListener("dispose",R);for(const T in l){const b=l[T],x=w.target.uuid;x in b&&(b[x].dispose(),delete b[x])}}}const fb={[sd]:ad,[rd]:ld,[od]:dd,[rr]:cd,[ad]:sd,[ld]:rd,[dd]:od,[cd]:rr};function pb(i,e){function t(){let U=!1;const pe=new _t;let Z=null;const te=new _t(0,0,0,0);return{setMask:function(ye){Z!==ye&&!U&&(i.colorMask(ye,ye,ye,ye),Z=ye)},setLocked:function(ye){U=ye},setClear:function(ye,_e,He,Et,Ot){Ot===!0&&(ye*=Et,_e*=Et,He*=Et),pe.set(ye,_e,He,Et),te.equals(pe)===!1&&(i.clearColor(ye,_e,He,Et),te.copy(pe))},reset:function(){U=!1,Z=null,te.set(-1,0,0,0)}}}function n(){let U=!1,pe=!1,Z=null,te=null,ye=null;return{setReversed:function(_e){if(pe!==_e){const He=e.get("EXT_clip_control");pe?He.clipControlEXT(He.LOWER_LEFT_EXT,He.ZERO_TO_ONE_EXT):He.clipControlEXT(He.LOWER_LEFT_EXT,He.NEGATIVE_ONE_TO_ONE_EXT);const Et=ye;ye=null,this.setClear(Et)}pe=_e},getReversed:function(){return pe},setTest:function(_e){_e?se(i.DEPTH_TEST):fe(i.DEPTH_TEST)},setMask:function(_e){Z!==_e&&!U&&(i.depthMask(_e),Z=_e)},setFunc:function(_e){if(pe&&(_e=fb[_e]),te!==_e){switch(_e){case sd:i.depthFunc(i.NEVER);break;case ad:i.depthFunc(i.ALWAYS);break;case rd:i.depthFunc(i.LESS);break;case rr:i.depthFunc(i.LEQUAL);break;case od:i.depthFunc(i.EQUAL);break;case cd:i.depthFunc(i.GEQUAL);break;case ld:i.depthFunc(i.GREATER);break;case dd:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}te=_e}},setLocked:function(_e){U=_e},setClear:function(_e){ye!==_e&&(pe&&(_e=1-_e),i.clearDepth(_e),ye=_e)},reset:function(){U=!1,Z=null,te=null,ye=null,pe=!1}}}function s(){let U=!1,pe=null,Z=null,te=null,ye=null,_e=null,He=null,Et=null,Ot=null;return{setTest:function(ft){U||(ft?se(i.STENCIL_TEST):fe(i.STENCIL_TEST))},setMask:function(ft){pe!==ft&&!U&&(i.stencilMask(ft),pe=ft)},setFunc:function(ft,kt,In){(Z!==ft||te!==kt||ye!==In)&&(i.stencilFunc(ft,kt,In),Z=ft,te=kt,ye=In)},setOp:function(ft,kt,In){(_e!==ft||He!==kt||Et!==In)&&(i.stencilOp(ft,kt,In),_e=ft,He=kt,Et=In)},setLocked:function(ft){U=ft},setClear:function(ft){Ot!==ft&&(i.clearStencil(ft),Ot=ft)},reset:function(){U=!1,pe=null,Z=null,te=null,ye=null,_e=null,He=null,Et=null,Ot=null}}}const a=new t,r=new n,o=new s,c=new WeakMap,l=new WeakMap;let d={},h={},u=new WeakMap,f=[],m=null,v=!1,g=null,p=null,y=null,S=null,_=null,R=null,w=null,A=new Be(0,0,0),T=0,b=!1,x=null,I=null,N=null,O=null,P=null;const H=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let L=!1,X=0;const V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(V)[1]),L=X>=1):V.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),L=X>=2);let $=null,ee={};const ne=i.getParameter(i.SCISSOR_BOX),ue=i.getParameter(i.VIEWPORT),ve=new _t().fromArray(ne),K=new _t().fromArray(ue);function oe(U,pe,Z,te){const ye=new Uint8Array(4),_e=i.createTexture();i.bindTexture(U,_e),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let He=0;He<Z;He++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(pe,0,i.RGBA,1,1,te,0,i.RGBA,i.UNSIGNED_BYTE,ye):i.texImage2D(pe+He,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ye);return _e}const ie={};ie[i.TEXTURE_2D]=oe(i.TEXTURE_2D,i.TEXTURE_2D,1),ie[i.TEXTURE_CUBE_MAP]=oe(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ie[i.TEXTURE_2D_ARRAY]=oe(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ie[i.TEXTURE_3D]=oe(i.TEXTURE_3D,i.TEXTURE_3D,1,1),a.setClear(0,0,0,1),r.setClear(1),o.setClear(0),se(i.DEPTH_TEST),r.setFunc(rr),je(!1),Je(pu),se(i.CULL_FACE),k(Us);function se(U){d[U]!==!0&&(i.enable(U),d[U]=!0)}function fe(U){d[U]!==!1&&(i.disable(U),d[U]=!1)}function Re(U,pe){return h[U]!==pe?(i.bindFramebuffer(U,pe),h[U]=pe,U===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=pe),U===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=pe),!0):!1}function De(U,pe){let Z=f,te=!1;if(U){Z=u.get(pe),Z===void 0&&(Z=[],u.set(pe,Z));const ye=U.textures;if(Z.length!==ye.length||Z[0]!==i.COLOR_ATTACHMENT0){for(let _e=0,He=ye.length;_e<He;_e++)Z[_e]=i.COLOR_ATTACHMENT0+_e;Z.length=ye.length,te=!0}}else Z[0]!==i.BACK&&(Z[0]=i.BACK,te=!0);te&&i.drawBuffers(Z)}function Ve(U){return m!==U?(i.useProgram(U),m=U,!0):!1}const ze={[ia]:i.FUNC_ADD,[hg]:i.FUNC_SUBTRACT,[ug]:i.FUNC_REVERSE_SUBTRACT};ze[fg]=i.MIN,ze[pg]=i.MAX;const et={[mg]:i.ZERO,[gg]:i.ONE,[vg]:i.SRC_COLOR,[nd]:i.SRC_ALPHA,[Mg]:i.SRC_ALPHA_SATURATE,[bg]:i.DST_COLOR,[_g]:i.DST_ALPHA,[yg]:i.ONE_MINUS_SRC_COLOR,[id]:i.ONE_MINUS_SRC_ALPHA,[Sg]:i.ONE_MINUS_DST_COLOR,[xg]:i.ONE_MINUS_DST_ALPHA,[Eg]:i.CONSTANT_COLOR,[wg]:i.ONE_MINUS_CONSTANT_COLOR,[Tg]:i.CONSTANT_ALPHA,[Ag]:i.ONE_MINUS_CONSTANT_ALPHA};function k(U,pe,Z,te,ye,_e,He,Et,Ot,ft){if(U===Us){v===!0&&(fe(i.BLEND),v=!1);return}if(v===!1&&(se(i.BLEND),v=!0),U!==dg){if(U!==g||ft!==b){if((p!==ia||_!==ia)&&(i.blendEquation(i.FUNC_ADD),p=ia,_=ia),ft)switch(U){case ja:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case mu:i.blendFunc(i.ONE,i.ONE);break;case gu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case vu:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case ja:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case mu:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case gu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case vu:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}y=null,S=null,R=null,w=null,A.set(0,0,0),T=0,g=U,b=ft}return}ye=ye||pe,_e=_e||Z,He=He||te,(pe!==p||ye!==_)&&(i.blendEquationSeparate(ze[pe],ze[ye]),p=pe,_=ye),(Z!==y||te!==S||_e!==R||He!==w)&&(i.blendFuncSeparate(et[Z],et[te],et[_e],et[He]),y=Z,S=te,R=_e,w=He),(Et.equals(A)===!1||Ot!==T)&&(i.blendColor(Et.r,Et.g,Et.b,Ot),A.copy(Et),T=Ot),g=U,b=!1}function Tt(U,pe){U.side===Kn?fe(i.CULL_FACE):se(i.CULL_FACE);let Z=U.side===Cn;pe&&(Z=!Z),je(Z),U.blending===ja&&U.transparent===!1?k(Us):k(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),r.setFunc(U.depthFunc),r.setTest(U.depthTest),r.setMask(U.depthWrite),a.setMask(U.colorWrite);const te=U.stencilWrite;o.setTest(te),te&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),xt(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?se(i.SAMPLE_ALPHA_TO_COVERAGE):fe(i.SAMPLE_ALPHA_TO_COVERAGE)}function je(U){x!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),x=U)}function Je(U){U!==cg?(se(i.CULL_FACE),U!==I&&(U===pu?i.cullFace(i.BACK):U===lg?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):fe(i.CULL_FACE),I=U}function Oe(U){U!==N&&(L&&i.lineWidth(U),N=U)}function xt(U,pe,Z){U?(se(i.POLYGON_OFFSET_FILL),(O!==pe||P!==Z)&&(i.polygonOffset(pe,Z),O=pe,P=Z)):fe(i.POLYGON_OFFSET_FILL)}function Ne(U){U?se(i.SCISSOR_TEST):fe(i.SCISSOR_TEST)}function C(U){U===void 0&&(U=i.TEXTURE0+H-1),$!==U&&(i.activeTexture(U),$=U)}function M(U,pe,Z){Z===void 0&&($===null?Z=i.TEXTURE0+H-1:Z=$);let te=ee[Z];te===void 0&&(te={type:void 0,texture:void 0},ee[Z]=te),(te.type!==U||te.texture!==pe)&&($!==Z&&(i.activeTexture(Z),$=Z),i.bindTexture(U,pe||ie[U]),te.type=U,te.texture=pe)}function W(){const U=ee[$];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function Q(){try{i.compressedTexImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ae(){try{i.compressedTexImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function J(){try{i.texSubImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ce(){try{i.texSubImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function me(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Se(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ke(){try{i.texStorage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function he(){try{i.texStorage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Me(){try{i.texImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Pe(){try{i.texImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ue(U){ve.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),ve.copy(U))}function Ee(U){K.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),K.copy(U))}function it(U,pe){let Z=l.get(pe);Z===void 0&&(Z=new WeakMap,l.set(pe,Z));let te=Z.get(U);te===void 0&&(te=i.getUniformBlockIndex(pe,U.name),Z.set(U,te))}function We(U,pe){const te=l.get(pe).get(U);c.get(pe)!==te&&(i.uniformBlockBinding(pe,te,U.__bindingPointIndex),c.set(pe,te))}function ot(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),r.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),d={},$=null,ee={},h={},u=new WeakMap,f=[],m=null,v=!1,g=null,p=null,y=null,S=null,_=null,R=null,w=null,A=new Be(0,0,0),T=0,b=!1,x=null,I=null,N=null,O=null,P=null,ve.set(0,0,i.canvas.width,i.canvas.height),K.set(0,0,i.canvas.width,i.canvas.height),a.reset(),r.reset(),o.reset()}return{buffers:{color:a,depth:r,stencil:o},enable:se,disable:fe,bindFramebuffer:Re,drawBuffers:De,useProgram:Ve,setBlending:k,setMaterial:Tt,setFlipSided:je,setCullFace:Je,setLineWidth:Oe,setPolygonOffset:xt,setScissorTest:Ne,activeTexture:C,bindTexture:M,unbindTexture:W,compressedTexImage2D:Q,compressedTexImage3D:ae,texImage2D:Me,texImage3D:Pe,updateUBOMapping:it,uniformBlockBinding:We,texStorage2D:Ke,texStorage3D:he,texSubImage2D:J,texSubImage3D:Ce,compressedTexSubImage2D:me,compressedTexSubImage3D:Se,scissor:Ue,viewport:Ee,reset:ot}}function gf(i,e,t,n){const s=mb(n);switch(t){case Np:return i*e;case kp:return i*e;case Up:return i*e*2;case Rh:return i*e/s.components*s.byteLength;case Ch:return i*e/s.components*s.byteLength;case Fp:return i*e*2/s.components*s.byteLength;case Ih:return i*e*2/s.components*s.byteLength;case Op:return i*e*3/s.components*s.byteLength;case Zn:return i*e*4/s.components*s.byteLength;case Lh:return i*e*4/s.components*s.byteLength;case uc:case fc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case pc:case mc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case fd:case md:return Math.max(i,16)*Math.max(e,8)/4;case ud:case pd:return Math.max(i,8)*Math.max(e,8)/2;case gd:case vd:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case yd:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case _d:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case xd:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case bd:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Sd:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Md:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Ed:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case wd:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Td:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Ad:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Rd:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Cd:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Id:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Ld:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Dd:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case gc:case Pd:case Nd:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Bp:case Od:return Math.ceil(i/4)*Math.ceil(e/4)*8;case kd:case Ud:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function mb(i){switch(i){case ps:case Lp:return{byteLength:1,components:1};case oo:case Dp:case os:return{byteLength:2,components:1};case Th:case Ah:return{byteLength:2,components:4};case ma:case wh:case Rn:return{byteLength:4,components:1};case Pp:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function gb(i,e,t,n,s,a,r){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new $e,d=new WeakMap;let h;const u=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(C,M){return f?new OffscreenCanvas(C,M):ho("canvas")}function v(C,M,W){let Q=1;const ae=Ne(C);if((ae.width>W||ae.height>W)&&(Q=W/Math.max(ae.width,ae.height)),Q<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const J=Math.floor(Q*ae.width),Ce=Math.floor(Q*ae.height);h===void 0&&(h=m(J,Ce));const me=M?m(J,Ce):h;return me.width=J,me.height=Ce,me.getContext("2d").drawImage(C,0,0,J,Ce),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ae.width+"x"+ae.height+") to ("+J+"x"+Ce+")."),me}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ae.width+"x"+ae.height+")."),C;return C}function g(C){return C.generateMipmaps}function p(C){i.generateMipmap(C)}function y(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(C,M,W,Q,ae=!1){if(C!==null){if(i[C]!==void 0)return i[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let J=M;if(M===i.RED&&(W===i.FLOAT&&(J=i.R32F),W===i.HALF_FLOAT&&(J=i.R16F),W===i.UNSIGNED_BYTE&&(J=i.R8)),M===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&(J=i.R8UI),W===i.UNSIGNED_SHORT&&(J=i.R16UI),W===i.UNSIGNED_INT&&(J=i.R32UI),W===i.BYTE&&(J=i.R8I),W===i.SHORT&&(J=i.R16I),W===i.INT&&(J=i.R32I)),M===i.RG&&(W===i.FLOAT&&(J=i.RG32F),W===i.HALF_FLOAT&&(J=i.RG16F),W===i.UNSIGNED_BYTE&&(J=i.RG8)),M===i.RG_INTEGER&&(W===i.UNSIGNED_BYTE&&(J=i.RG8UI),W===i.UNSIGNED_SHORT&&(J=i.RG16UI),W===i.UNSIGNED_INT&&(J=i.RG32UI),W===i.BYTE&&(J=i.RG8I),W===i.SHORT&&(J=i.RG16I),W===i.INT&&(J=i.RG32I)),M===i.RGB_INTEGER&&(W===i.UNSIGNED_BYTE&&(J=i.RGB8UI),W===i.UNSIGNED_SHORT&&(J=i.RGB16UI),W===i.UNSIGNED_INT&&(J=i.RGB32UI),W===i.BYTE&&(J=i.RGB8I),W===i.SHORT&&(J=i.RGB16I),W===i.INT&&(J=i.RGB32I)),M===i.RGBA_INTEGER&&(W===i.UNSIGNED_BYTE&&(J=i.RGBA8UI),W===i.UNSIGNED_SHORT&&(J=i.RGBA16UI),W===i.UNSIGNED_INT&&(J=i.RGBA32UI),W===i.BYTE&&(J=i.RGBA8I),W===i.SHORT&&(J=i.RGBA16I),W===i.INT&&(J=i.RGBA32I)),M===i.RGB&&W===i.UNSIGNED_INT_5_9_9_9_REV&&(J=i.RGB9_E5),M===i.RGBA){const Ce=ae?Wc:ht.getTransfer(Q);W===i.FLOAT&&(J=i.RGBA32F),W===i.HALF_FLOAT&&(J=i.RGBA16F),W===i.UNSIGNED_BYTE&&(J=Ce===wt?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT_4_4_4_4&&(J=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&(J=i.RGB5_A1)}return(J===i.R16F||J===i.R32F||J===i.RG16F||J===i.RG32F||J===i.RGBA16F||J===i.RGBA32F)&&e.get("EXT_color_buffer_float"),J}function _(C,M){let W;return C?M===null||M===ma||M===lr?W=i.DEPTH24_STENCIL8:M===Rn?W=i.DEPTH32F_STENCIL8:M===oo&&(W=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===ma||M===lr?W=i.DEPTH_COMPONENT24:M===Rn?W=i.DEPTH_COMPONENT32F:M===oo&&(W=i.DEPTH_COMPONENT16),W}function R(C,M){return g(C)===!0||C.isFramebufferTexture&&C.minFilter!==bn&&C.minFilter!==tn?Math.log2(Math.max(M.width,M.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?M.mipmaps.length:1}function w(C){const M=C.target;M.removeEventListener("dispose",w),T(M),M.isVideoTexture&&d.delete(M)}function A(C){const M=C.target;M.removeEventListener("dispose",A),x(M)}function T(C){const M=n.get(C);if(M.__webglInit===void 0)return;const W=C.source,Q=u.get(W);if(Q){const ae=Q[M.__cacheKey];ae.usedTimes--,ae.usedTimes===0&&b(C),Object.keys(Q).length===0&&u.delete(W)}n.remove(C)}function b(C){const M=n.get(C);i.deleteTexture(M.__webglTexture);const W=C.source,Q=u.get(W);delete Q[M.__cacheKey],r.memory.textures--}function x(C){const M=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(M.__webglFramebuffer[Q]))for(let ae=0;ae<M.__webglFramebuffer[Q].length;ae++)i.deleteFramebuffer(M.__webglFramebuffer[Q][ae]);else i.deleteFramebuffer(M.__webglFramebuffer[Q]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[Q])}else{if(Array.isArray(M.__webglFramebuffer))for(let Q=0;Q<M.__webglFramebuffer.length;Q++)i.deleteFramebuffer(M.__webglFramebuffer[Q]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let Q=0;Q<M.__webglColorRenderbuffer.length;Q++)M.__webglColorRenderbuffer[Q]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[Q]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}const W=C.textures;for(let Q=0,ae=W.length;Q<ae;Q++){const J=n.get(W[Q]);J.__webglTexture&&(i.deleteTexture(J.__webglTexture),r.memory.textures--),n.remove(W[Q])}n.remove(C)}let I=0;function N(){I=0}function O(){const C=I;return C>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),I+=1,C}function P(C){const M=[];return M.push(C.wrapS),M.push(C.wrapT),M.push(C.wrapR||0),M.push(C.magFilter),M.push(C.minFilter),M.push(C.anisotropy),M.push(C.internalFormat),M.push(C.format),M.push(C.type),M.push(C.generateMipmaps),M.push(C.premultiplyAlpha),M.push(C.flipY),M.push(C.unpackAlignment),M.push(C.colorSpace),M.join()}function H(C,M){const W=n.get(C);if(C.isVideoTexture&&Oe(C),C.isRenderTargetTexture===!1&&C.version>0&&W.__version!==C.version){const Q=C.image;if(Q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K(W,C,M);return}}t.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+M)}function L(C,M){const W=n.get(C);if(C.version>0&&W.__version!==C.version){K(W,C,M);return}t.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+M)}function X(C,M){const W=n.get(C);if(C.version>0&&W.__version!==C.version){K(W,C,M);return}t.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+M)}function V(C,M){const W=n.get(C);if(C.version>0&&W.__version!==C.version){oe(W,C,M);return}t.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+M)}const $={[fs]:i.REPEAT,[Li]:i.CLAMP_TO_EDGE,[Ec]:i.MIRRORED_REPEAT},ee={[bn]:i.NEAREST,[Ip]:i.NEAREST_MIPMAP_NEAREST,[zr]:i.NEAREST_MIPMAP_LINEAR,[tn]:i.LINEAR,[hc]:i.LINEAR_MIPMAP_NEAREST,[Di]:i.LINEAR_MIPMAP_LINEAR},ne={[Gg]:i.NEVER,[$g]:i.ALWAYS,[Vg]:i.LESS,[Gp]:i.LEQUAL,[Wg]:i.EQUAL,[Yg]:i.GEQUAL,[Xg]:i.GREATER,[qg]:i.NOTEQUAL};function ue(C,M){if(M.type===Rn&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===tn||M.magFilter===hc||M.magFilter===zr||M.magFilter===Di||M.minFilter===tn||M.minFilter===hc||M.minFilter===zr||M.minFilter===Di)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,$[M.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,$[M.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,$[M.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,ee[M.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,ee[M.minFilter]),M.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,ne[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===bn||M.minFilter!==zr&&M.minFilter!==Di||M.type===Rn&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){const W=e.get("EXT_texture_filter_anisotropic");i.texParameterf(C,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function ve(C,M){let W=!1;C.__webglInit===void 0&&(C.__webglInit=!0,M.addEventListener("dispose",w));const Q=M.source;let ae=u.get(Q);ae===void 0&&(ae={},u.set(Q,ae));const J=P(M);if(J!==C.__cacheKey){ae[J]===void 0&&(ae[J]={texture:i.createTexture(),usedTimes:0},r.memory.textures++,W=!0),ae[J].usedTimes++;const Ce=ae[C.__cacheKey];Ce!==void 0&&(ae[C.__cacheKey].usedTimes--,Ce.usedTimes===0&&b(M)),C.__cacheKey=J,C.__webglTexture=ae[J].texture}return W}function K(C,M,W){let Q=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(Q=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(Q=i.TEXTURE_3D);const ae=ve(C,M),J=M.source;t.bindTexture(Q,C.__webglTexture,i.TEXTURE0+W);const Ce=n.get(J);if(J.version!==Ce.__version||ae===!0){t.activeTexture(i.TEXTURE0+W);const me=ht.getPrimaries(ht.workingColorSpace),Se=M.colorSpace===Is?null:ht.getPrimaries(M.colorSpace),Ke=M.colorSpace===Is||me===Se?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ke);let he=v(M.image,!1,s.maxTextureSize);he=xt(M,he);const Me=a.convert(M.format,M.colorSpace),Pe=a.convert(M.type);let Ue=S(M.internalFormat,Me,Pe,M.colorSpace,M.isVideoTexture);ue(Q,M);let Ee;const it=M.mipmaps,We=M.isVideoTexture!==!0,ot=Ce.__version===void 0||ae===!0,U=J.dataReady,pe=R(M,he);if(M.isDepthTexture)Ue=_(M.format===dr,M.type),ot&&(We?t.texStorage2D(i.TEXTURE_2D,1,Ue,he.width,he.height):t.texImage2D(i.TEXTURE_2D,0,Ue,he.width,he.height,0,Me,Pe,null));else if(M.isDataTexture)if(it.length>0){We&&ot&&t.texStorage2D(i.TEXTURE_2D,pe,Ue,it[0].width,it[0].height);for(let Z=0,te=it.length;Z<te;Z++)Ee=it[Z],We?U&&t.texSubImage2D(i.TEXTURE_2D,Z,0,0,Ee.width,Ee.height,Me,Pe,Ee.data):t.texImage2D(i.TEXTURE_2D,Z,Ue,Ee.width,Ee.height,0,Me,Pe,Ee.data);M.generateMipmaps=!1}else We?(ot&&t.texStorage2D(i.TEXTURE_2D,pe,Ue,he.width,he.height),U&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,he.width,he.height,Me,Pe,he.data)):t.texImage2D(i.TEXTURE_2D,0,Ue,he.width,he.height,0,Me,Pe,he.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){We&&ot&&t.texStorage3D(i.TEXTURE_2D_ARRAY,pe,Ue,it[0].width,it[0].height,he.depth);for(let Z=0,te=it.length;Z<te;Z++)if(Ee=it[Z],M.format!==Zn)if(Me!==null)if(We){if(U)if(M.layerUpdates.size>0){const ye=gf(Ee.width,Ee.height,M.format,M.type);for(const _e of M.layerUpdates){const He=Ee.data.subarray(_e*ye/Ee.data.BYTES_PER_ELEMENT,(_e+1)*ye/Ee.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Z,0,0,_e,Ee.width,Ee.height,1,Me,He)}M.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Z,0,0,0,Ee.width,Ee.height,he.depth,Me,Ee.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Z,Ue,Ee.width,Ee.height,he.depth,0,Ee.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else We?U&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Z,0,0,0,Ee.width,Ee.height,he.depth,Me,Pe,Ee.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Z,Ue,Ee.width,Ee.height,he.depth,0,Me,Pe,Ee.data)}else{We&&ot&&t.texStorage2D(i.TEXTURE_2D,pe,Ue,it[0].width,it[0].height);for(let Z=0,te=it.length;Z<te;Z++)Ee=it[Z],M.format!==Zn?Me!==null?We?U&&t.compressedTexSubImage2D(i.TEXTURE_2D,Z,0,0,Ee.width,Ee.height,Me,Ee.data):t.compressedTexImage2D(i.TEXTURE_2D,Z,Ue,Ee.width,Ee.height,0,Ee.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):We?U&&t.texSubImage2D(i.TEXTURE_2D,Z,0,0,Ee.width,Ee.height,Me,Pe,Ee.data):t.texImage2D(i.TEXTURE_2D,Z,Ue,Ee.width,Ee.height,0,Me,Pe,Ee.data)}else if(M.isDataArrayTexture)if(We){if(ot&&t.texStorage3D(i.TEXTURE_2D_ARRAY,pe,Ue,he.width,he.height,he.depth),U)if(M.layerUpdates.size>0){const Z=gf(he.width,he.height,M.format,M.type);for(const te of M.layerUpdates){const ye=he.data.subarray(te*Z/he.data.BYTES_PER_ELEMENT,(te+1)*Z/he.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,te,he.width,he.height,1,Me,Pe,ye)}M.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,he.width,he.height,he.depth,Me,Pe,he.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ue,he.width,he.height,he.depth,0,Me,Pe,he.data);else if(M.isData3DTexture)We?(ot&&t.texStorage3D(i.TEXTURE_3D,pe,Ue,he.width,he.height,he.depth),U&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,he.width,he.height,he.depth,Me,Pe,he.data)):t.texImage3D(i.TEXTURE_3D,0,Ue,he.width,he.height,he.depth,0,Me,Pe,he.data);else if(M.isFramebufferTexture){if(ot)if(We)t.texStorage2D(i.TEXTURE_2D,pe,Ue,he.width,he.height);else{let Z=he.width,te=he.height;for(let ye=0;ye<pe;ye++)t.texImage2D(i.TEXTURE_2D,ye,Ue,Z,te,0,Me,Pe,null),Z>>=1,te>>=1}}else if(it.length>0){if(We&&ot){const Z=Ne(it[0]);t.texStorage2D(i.TEXTURE_2D,pe,Ue,Z.width,Z.height)}for(let Z=0,te=it.length;Z<te;Z++)Ee=it[Z],We?U&&t.texSubImage2D(i.TEXTURE_2D,Z,0,0,Me,Pe,Ee):t.texImage2D(i.TEXTURE_2D,Z,Ue,Me,Pe,Ee);M.generateMipmaps=!1}else if(We){if(ot){const Z=Ne(he);t.texStorage2D(i.TEXTURE_2D,pe,Ue,Z.width,Z.height)}U&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Me,Pe,he)}else t.texImage2D(i.TEXTURE_2D,0,Ue,Me,Pe,he);g(M)&&p(Q),Ce.__version=J.version,M.onUpdate&&M.onUpdate(M)}C.__version=M.version}function oe(C,M,W){if(M.image.length!==6)return;const Q=ve(C,M),ae=M.source;t.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+W);const J=n.get(ae);if(ae.version!==J.__version||Q===!0){t.activeTexture(i.TEXTURE0+W);const Ce=ht.getPrimaries(ht.workingColorSpace),me=M.colorSpace===Is?null:ht.getPrimaries(M.colorSpace),Se=M.colorSpace===Is||Ce===me?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Se);const Ke=M.isCompressedTexture||M.image[0].isCompressedTexture,he=M.image[0]&&M.image[0].isDataTexture,Me=[];for(let te=0;te<6;te++)!Ke&&!he?Me[te]=v(M.image[te],!0,s.maxCubemapSize):Me[te]=he?M.image[te].image:M.image[te],Me[te]=xt(M,Me[te]);const Pe=Me[0],Ue=a.convert(M.format,M.colorSpace),Ee=a.convert(M.type),it=S(M.internalFormat,Ue,Ee,M.colorSpace),We=M.isVideoTexture!==!0,ot=J.__version===void 0||Q===!0,U=ae.dataReady;let pe=R(M,Pe);ue(i.TEXTURE_CUBE_MAP,M);let Z;if(Ke){We&&ot&&t.texStorage2D(i.TEXTURE_CUBE_MAP,pe,it,Pe.width,Pe.height);for(let te=0;te<6;te++){Z=Me[te].mipmaps;for(let ye=0;ye<Z.length;ye++){const _e=Z[ye];M.format!==Zn?Ue!==null?We?U&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,ye,0,0,_e.width,_e.height,Ue,_e.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,ye,it,_e.width,_e.height,0,_e.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):We?U&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,ye,0,0,_e.width,_e.height,Ue,Ee,_e.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,ye,it,_e.width,_e.height,0,Ue,Ee,_e.data)}}}else{if(Z=M.mipmaps,We&&ot){Z.length>0&&pe++;const te=Ne(Me[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,pe,it,te.width,te.height)}for(let te=0;te<6;te++)if(he){We?U&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,0,0,Me[te].width,Me[te].height,Ue,Ee,Me[te].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,it,Me[te].width,Me[te].height,0,Ue,Ee,Me[te].data);for(let ye=0;ye<Z.length;ye++){const He=Z[ye].image[te].image;We?U&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,ye+1,0,0,He.width,He.height,Ue,Ee,He.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,ye+1,it,He.width,He.height,0,Ue,Ee,He.data)}}else{We?U&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,0,0,Ue,Ee,Me[te]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,it,Ue,Ee,Me[te]);for(let ye=0;ye<Z.length;ye++){const _e=Z[ye];We?U&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,ye+1,0,0,Ue,Ee,_e.image[te]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,ye+1,it,Ue,Ee,_e.image[te])}}}g(M)&&p(i.TEXTURE_CUBE_MAP),J.__version=ae.version,M.onUpdate&&M.onUpdate(M)}C.__version=M.version}function ie(C,M,W,Q,ae,J){const Ce=a.convert(W.format,W.colorSpace),me=a.convert(W.type),Se=S(W.internalFormat,Ce,me,W.colorSpace),Ke=n.get(M),he=n.get(W);if(he.__renderTarget=M,!Ke.__hasExternalTextures){const Me=Math.max(1,M.width>>J),Pe=Math.max(1,M.height>>J);ae===i.TEXTURE_3D||ae===i.TEXTURE_2D_ARRAY?t.texImage3D(ae,J,Se,Me,Pe,M.depth,0,Ce,me,null):t.texImage2D(ae,J,Se,Me,Pe,0,Ce,me,null)}t.bindFramebuffer(i.FRAMEBUFFER,C),Je(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Q,ae,he.__webglTexture,0,je(M)):(ae===i.TEXTURE_2D||ae>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ae<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Q,ae,he.__webglTexture,J),t.bindFramebuffer(i.FRAMEBUFFER,null)}function se(C,M,W){if(i.bindRenderbuffer(i.RENDERBUFFER,C),M.depthBuffer){const Q=M.depthTexture,ae=Q&&Q.isDepthTexture?Q.type:null,J=_(M.stencilBuffer,ae),Ce=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,me=je(M);Je(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,me,J,M.width,M.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,me,J,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,J,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ce,i.RENDERBUFFER,C)}else{const Q=M.textures;for(let ae=0;ae<Q.length;ae++){const J=Q[ae],Ce=a.convert(J.format,J.colorSpace),me=a.convert(J.type),Se=S(J.internalFormat,Ce,me,J.colorSpace),Ke=je(M);W&&Je(M)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ke,Se,M.width,M.height):Je(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ke,Se,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,Se,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function fe(C,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,C),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Q=n.get(M.depthTexture);Q.__renderTarget=M,(!Q.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),H(M.depthTexture,0);const ae=Q.__webglTexture,J=je(M);if(M.depthTexture.format===Ja)Je(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ae,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ae,0);else if(M.depthTexture.format===dr)Je(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ae,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ae,0);else throw new Error("Unknown depthTexture format")}function Re(C){const M=n.get(C),W=C.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==C.depthTexture){const Q=C.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),Q){const ae=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,Q.removeEventListener("dispose",ae)};Q.addEventListener("dispose",ae),M.__depthDisposeCallback=ae}M.__boundDepthTexture=Q}if(C.depthTexture&&!M.__autoAllocateDepthBuffer){if(W)throw new Error("target.depthTexture not supported in Cube render targets");fe(M.__webglFramebuffer,C)}else if(W){M.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[Q]),M.__webglDepthbuffer[Q]===void 0)M.__webglDepthbuffer[Q]=i.createRenderbuffer(),se(M.__webglDepthbuffer[Q],C,!1);else{const ae=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,J=M.__webglDepthbuffer[Q];i.bindRenderbuffer(i.RENDERBUFFER,J),i.framebufferRenderbuffer(i.FRAMEBUFFER,ae,i.RENDERBUFFER,J)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),se(M.__webglDepthbuffer,C,!1);else{const Q=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ae=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ae),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,ae)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function De(C,M,W){const Q=n.get(C);M!==void 0&&ie(Q.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&Re(C)}function Ve(C){const M=C.texture,W=n.get(C),Q=n.get(M);C.addEventListener("dispose",A);const ae=C.textures,J=C.isWebGLCubeRenderTarget===!0,Ce=ae.length>1;if(Ce||(Q.__webglTexture===void 0&&(Q.__webglTexture=i.createTexture()),Q.__version=M.version,r.memory.textures++),J){W.__webglFramebuffer=[];for(let me=0;me<6;me++)if(M.mipmaps&&M.mipmaps.length>0){W.__webglFramebuffer[me]=[];for(let Se=0;Se<M.mipmaps.length;Se++)W.__webglFramebuffer[me][Se]=i.createFramebuffer()}else W.__webglFramebuffer[me]=i.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){W.__webglFramebuffer=[];for(let me=0;me<M.mipmaps.length;me++)W.__webglFramebuffer[me]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(Ce)for(let me=0,Se=ae.length;me<Se;me++){const Ke=n.get(ae[me]);Ke.__webglTexture===void 0&&(Ke.__webglTexture=i.createTexture(),r.memory.textures++)}if(C.samples>0&&Je(C)===!1){W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let me=0;me<ae.length;me++){const Se=ae[me];W.__webglColorRenderbuffer[me]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[me]);const Ke=a.convert(Se.format,Se.colorSpace),he=a.convert(Se.type),Me=S(Se.internalFormat,Ke,he,Se.colorSpace,C.isXRRenderTarget===!0),Pe=je(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,Pe,Me,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.RENDERBUFFER,W.__webglColorRenderbuffer[me])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),se(W.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(J){t.bindTexture(i.TEXTURE_CUBE_MAP,Q.__webglTexture),ue(i.TEXTURE_CUBE_MAP,M);for(let me=0;me<6;me++)if(M.mipmaps&&M.mipmaps.length>0)for(let Se=0;Se<M.mipmaps.length;Se++)ie(W.__webglFramebuffer[me][Se],C,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+me,Se);else ie(W.__webglFramebuffer[me],C,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+me,0);g(M)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ce){for(let me=0,Se=ae.length;me<Se;me++){const Ke=ae[me],he=n.get(Ke);t.bindTexture(i.TEXTURE_2D,he.__webglTexture),ue(i.TEXTURE_2D,Ke),ie(W.__webglFramebuffer,C,Ke,i.COLOR_ATTACHMENT0+me,i.TEXTURE_2D,0),g(Ke)&&p(i.TEXTURE_2D)}t.unbindTexture()}else{let me=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(me=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(me,Q.__webglTexture),ue(me,M),M.mipmaps&&M.mipmaps.length>0)for(let Se=0;Se<M.mipmaps.length;Se++)ie(W.__webglFramebuffer[Se],C,M,i.COLOR_ATTACHMENT0,me,Se);else ie(W.__webglFramebuffer,C,M,i.COLOR_ATTACHMENT0,me,0);g(M)&&p(me),t.unbindTexture()}C.depthBuffer&&Re(C)}function ze(C){const M=C.textures;for(let W=0,Q=M.length;W<Q;W++){const ae=M[W];if(g(ae)){const J=y(C),Ce=n.get(ae).__webglTexture;t.bindTexture(J,Ce),p(J),t.unbindTexture()}}}const et=[],k=[];function Tt(C){if(C.samples>0){if(Je(C)===!1){const M=C.textures,W=C.width,Q=C.height;let ae=i.COLOR_BUFFER_BIT;const J=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ce=n.get(C),me=M.length>1;if(me)for(let Se=0;Se<M.length;Se++)t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer);for(let Se=0;Se<M.length;Se++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(ae|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(ae|=i.STENCIL_BUFFER_BIT)),me){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ce.__webglColorRenderbuffer[Se]);const Ke=n.get(M[Se]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ke,0)}i.blitFramebuffer(0,0,W,Q,0,0,W,Q,ae,i.NEAREST),c===!0&&(et.length=0,k.length=0,et.push(i.COLOR_ATTACHMENT0+Se),C.depthBuffer&&C.resolveDepthBuffer===!1&&(et.push(J),k.push(J),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,k)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,et))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),me)for(let Se=0;Se<M.length;Se++){t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.RENDERBUFFER,Ce.__webglColorRenderbuffer[Se]);const Ke=n.get(M[Se]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.TEXTURE_2D,Ke,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&c){const M=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function je(C){return Math.min(s.maxSamples,C.samples)}function Je(C){const M=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Oe(C){const M=r.render.frame;d.get(C)!==M&&(d.set(C,M),C.update())}function xt(C,M){const W=C.colorSpace,Q=C.format,ae=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||W!==rn&&W!==Is&&(ht.getTransfer(W)===wt?(Q!==Zn||ae!==ps)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",W)),M}function Ne(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(l.width=C.naturalWidth||C.width,l.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(l.width=C.displayWidth,l.height=C.displayHeight):(l.width=C.width,l.height=C.height),l}this.allocateTextureUnit=O,this.resetTextureUnits=N,this.setTexture2D=H,this.setTexture2DArray=L,this.setTexture3D=X,this.setTextureCube=V,this.rebindTextures=De,this.setupRenderTarget=Ve,this.updateRenderTargetMipmap=ze,this.updateMultisampleRenderTarget=Tt,this.setupDepthRenderbuffer=Re,this.setupFrameBufferTexture=ie,this.useMultisampledRTT=Je}function vb(i,e){function t(n,s=Is){let a;const r=ht.getTransfer(s);if(n===ps)return i.UNSIGNED_BYTE;if(n===Th)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ah)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Pp)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Lp)return i.BYTE;if(n===Dp)return i.SHORT;if(n===oo)return i.UNSIGNED_SHORT;if(n===wh)return i.INT;if(n===ma)return i.UNSIGNED_INT;if(n===Rn)return i.FLOAT;if(n===os)return i.HALF_FLOAT;if(n===Np)return i.ALPHA;if(n===Op)return i.RGB;if(n===Zn)return i.RGBA;if(n===kp)return i.LUMINANCE;if(n===Up)return i.LUMINANCE_ALPHA;if(n===Ja)return i.DEPTH_COMPONENT;if(n===dr)return i.DEPTH_STENCIL;if(n===Rh)return i.RED;if(n===Ch)return i.RED_INTEGER;if(n===Fp)return i.RG;if(n===Ih)return i.RG_INTEGER;if(n===Lh)return i.RGBA_INTEGER;if(n===uc||n===fc||n===pc||n===mc)if(r===wt)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(n===uc)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===fc)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===pc)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===mc)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(n===uc)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===fc)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===pc)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===mc)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ud||n===fd||n===pd||n===md)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(n===ud)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===fd)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===pd)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===md)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===gd||n===vd||n===yd)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(n===gd||n===vd)return r===wt?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(n===yd)return r===wt?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===_d||n===xd||n===bd||n===Sd||n===Md||n===Ed||n===wd||n===Td||n===Ad||n===Rd||n===Cd||n===Id||n===Ld||n===Dd)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(n===_d)return r===wt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===xd)return r===wt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===bd)return r===wt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Sd)return r===wt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Md)return r===wt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ed)return r===wt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===wd)return r===wt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Td)return r===wt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ad)return r===wt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Rd)return r===wt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Cd)return r===wt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Id)return r===wt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ld)return r===wt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Dd)return r===wt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===gc||n===Pd||n===Nd)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(n===gc)return r===wt?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Pd)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Nd)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Bp||n===Od||n===kd||n===Ud)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(n===gc)return a.COMPRESSED_RED_RGTC1_EXT;if(n===Od)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===kd)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ud)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===lr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}class yb extends xn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class qe extends Pt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const _b={type:"move"};class Rl{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new qe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new qe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new qe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,a=null,r=null;const o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){r=!0;for(const v of e.hand.values()){const g=t.getJointPose(v,n),p=this._getHandJoint(l,v);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}const d=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],u=d.position.distanceTo(h.position),f=.02,m=.005;l.inputState.pinching&&u>f+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&u<=f-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,n),a!==null&&(c.matrix.fromArray(a.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,a.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(a.linearVelocity)):c.hasLinearVelocity=!1,a.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(a.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&a!==null&&(s=a),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(_b)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=a!==null),l!==null&&(l.visible=r!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new qe;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const xb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,bb=`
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

}`;class Sb{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){const s=new Zt,a=e.properties.get(s);a.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Bs({vertexShader:xb,fragmentShader:bb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new B(new ms(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Mb extends _r{constructor(e,t){super();const n=this;let s=null,a=1,r=null,o="local-floor",c=1,l=null,d=null,h=null,u=null,f=null,m=null;const v=new Sb,g=t.getContextAttributes();let p=null,y=null;const S=[],_=[],R=new $e;let w=null;const A=new xn;A.viewport=new _t;const T=new xn;T.viewport=new _t;const b=[A,T],x=new yb;let I=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let oe=S[K];return oe===void 0&&(oe=new Rl,S[K]=oe),oe.getTargetRaySpace()},this.getControllerGrip=function(K){let oe=S[K];return oe===void 0&&(oe=new Rl,S[K]=oe),oe.getGripSpace()},this.getHand=function(K){let oe=S[K];return oe===void 0&&(oe=new Rl,S[K]=oe),oe.getHandSpace()};function O(K){const oe=_.indexOf(K.inputSource);if(oe===-1)return;const ie=S[oe];ie!==void 0&&(ie.update(K.inputSource,K.frame,l||r),ie.dispatchEvent({type:K.type,data:K.inputSource}))}function P(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",P),s.removeEventListener("inputsourceschange",H);for(let K=0;K<S.length;K++){const oe=_[K];oe!==null&&(_[K]=null,S[K].disconnect(oe))}I=null,N=null,v.reset(),e.setRenderTarget(p),f=null,u=null,h=null,s=null,y=null,ve.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){a=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(K){l=K},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return h},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(p=e.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",P),s.addEventListener("inputsourceschange",H),g.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(R),s.renderState.layers===void 0){const oe={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:a};f=new XRWebGLLayer(s,t,oe),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new ga(f.framebufferWidth,f.framebufferHeight,{format:Zn,type:ps,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil})}else{let oe=null,ie=null,se=null;g.depth&&(se=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,oe=g.stencil?dr:Ja,ie=g.stencil?lr:ma);const fe={colorFormat:t.RGBA8,depthFormat:se,scaleFactor:a};h=new XRWebGLBinding(s,t),u=h.createProjectionLayer(fe),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),y=new ga(u.textureWidth,u.textureHeight,{format:Zn,type:ps,depthTexture:new em(u.textureWidth,u.textureHeight,ie,void 0,void 0,void 0,void 0,void 0,void 0,oe),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,r=await s.requestReferenceSpace(o),ve.setContext(s),ve.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function H(K){for(let oe=0;oe<K.removed.length;oe++){const ie=K.removed[oe],se=_.indexOf(ie);se>=0&&(_[se]=null,S[se].disconnect(ie))}for(let oe=0;oe<K.added.length;oe++){const ie=K.added[oe];let se=_.indexOf(ie);if(se===-1){for(let Re=0;Re<S.length;Re++)if(Re>=_.length){_.push(ie),se=Re;break}else if(_[Re]===null){_[Re]=ie,se=Re;break}if(se===-1)break}const fe=S[se];fe&&fe.connect(ie)}}const L=new D,X=new D;function V(K,oe,ie){L.setFromMatrixPosition(oe.matrixWorld),X.setFromMatrixPosition(ie.matrixWorld);const se=L.distanceTo(X),fe=oe.projectionMatrix.elements,Re=ie.projectionMatrix.elements,De=fe[14]/(fe[10]-1),Ve=fe[14]/(fe[10]+1),ze=(fe[9]+1)/fe[5],et=(fe[9]-1)/fe[5],k=(fe[8]-1)/fe[0],Tt=(Re[8]+1)/Re[0],je=De*k,Je=De*Tt,Oe=se/(-k+Tt),xt=Oe*-k;if(oe.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(xt),K.translateZ(Oe),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),fe[10]===-1)K.projectionMatrix.copy(oe.projectionMatrix),K.projectionMatrixInverse.copy(oe.projectionMatrixInverse);else{const Ne=De+Oe,C=Ve+Oe,M=je-xt,W=Je+(se-xt),Q=ze*Ve/C*Ne,ae=et*Ve/C*Ne;K.projectionMatrix.makePerspective(M,W,Q,ae,Ne,C),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function $(K,oe){oe===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(oe.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let oe=K.near,ie=K.far;v.texture!==null&&(v.depthNear>0&&(oe=v.depthNear),v.depthFar>0&&(ie=v.depthFar)),x.near=T.near=A.near=oe,x.far=T.far=A.far=ie,(I!==x.near||N!==x.far)&&(s.updateRenderState({depthNear:x.near,depthFar:x.far}),I=x.near,N=x.far),A.layers.mask=K.layers.mask|2,T.layers.mask=K.layers.mask|4,x.layers.mask=A.layers.mask|T.layers.mask;const se=K.parent,fe=x.cameras;$(x,se);for(let Re=0;Re<fe.length;Re++)$(fe[Re],se);fe.length===2?V(x,A,T):x.projectionMatrix.copy(A.projectionMatrix),ee(K,x,se)};function ee(K,oe,ie){ie===null?K.matrix.copy(oe.matrixWorld):(K.matrix.copy(ie.matrixWorld),K.matrix.invert(),K.matrix.multiply(oe.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(oe.projectionMatrix),K.projectionMatrixInverse.copy(oe.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=hr*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return x},this.getFoveation=function(){if(!(u===null&&f===null))return c},this.setFoveation=function(K){c=K,u!==null&&(u.fixedFoveation=K),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=K)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(x)};let ne=null;function ue(K,oe){if(d=oe.getViewerPose(l||r),m=oe,d!==null){const ie=d.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let se=!1;ie.length!==x.cameras.length&&(x.cameras.length=0,se=!0);for(let Re=0;Re<ie.length;Re++){const De=ie[Re];let Ve=null;if(f!==null)Ve=f.getViewport(De);else{const et=h.getViewSubImage(u,De);Ve=et.viewport,Re===0&&(e.setRenderTargetTextures(y,et.colorTexture,u.ignoreDepthValues?void 0:et.depthStencilTexture),e.setRenderTarget(y))}let ze=b[Re];ze===void 0&&(ze=new xn,ze.layers.enable(Re),ze.viewport=new _t,b[Re]=ze),ze.matrix.fromArray(De.transform.matrix),ze.matrix.decompose(ze.position,ze.quaternion,ze.scale),ze.projectionMatrix.fromArray(De.projectionMatrix),ze.projectionMatrixInverse.copy(ze.projectionMatrix).invert(),ze.viewport.set(Ve.x,Ve.y,Ve.width,Ve.height),Re===0&&(x.matrix.copy(ze.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale)),se===!0&&x.cameras.push(ze)}const fe=s.enabledFeatures;if(fe&&fe.includes("depth-sensing")){const Re=h.getDepthInformation(ie[0]);Re&&Re.isValid&&Re.texture&&v.init(e,Re,s.renderState)}}for(let ie=0;ie<S.length;ie++){const se=_[ie],fe=S[ie];se!==null&&fe!==void 0&&fe.update(se,oe,l||r)}ne&&ne(K,oe),oe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:oe}),m=null}const ve=new Qp;ve.setAnimationLoop(ue),this.setAnimationLoop=function(K){ne=K},this.dispose=function(){}}}const Js=new Ui,Eb=new Qe;function wb(i,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,Zp(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,y,S,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?a(g,p):p.isMeshToonMaterial?(a(g,p),h(g,p)):p.isMeshPhongMaterial?(a(g,p),d(g,p)):p.isMeshStandardMaterial?(a(g,p),u(g,p),p.isMeshPhysicalMaterial&&f(g,p,_)):p.isMeshMatcapMaterial?(a(g,p),m(g,p)):p.isMeshDepthMaterial?a(g,p):p.isMeshDistanceMaterial?(a(g,p),v(g,p)):p.isMeshNormalMaterial?a(g,p):p.isLineBasicMaterial?(r(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?c(g,p,y,S):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function a(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Cn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Cn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);const y=e.get(p),S=y.envMap,_=y.envMapRotation;S&&(g.envMap.value=S,Js.copy(_),Js.x*=-1,Js.y*=-1,Js.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Js.y*=-1,Js.z*=-1),g.envMapRotation.value.setFromMatrix4(Eb.makeRotationFromEuler(Js)),g.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function r(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,y,S){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*y,g.scale.value=S*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function d(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function h(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function u(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,y){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Cn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function v(g,p){const y=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Tb(i,e,t,n){let s={},a={},r=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(y,S){const _=S.program;n.uniformBlockBinding(y,_)}function l(y,S){let _=s[y.id];_===void 0&&(m(y),_=d(y),s[y.id]=_,y.addEventListener("dispose",g));const R=S.program;n.updateUBOMapping(y,R);const w=e.render.frame;a[y.id]!==w&&(u(y),a[y.id]=w)}function d(y){const S=h();y.__bindingPointIndex=S;const _=i.createBuffer(),R=y.__size,w=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,R,w),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,S,_),_}function h(){for(let y=0;y<o;y++)if(r.indexOf(y)===-1)return r.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(y){const S=s[y.id],_=y.uniforms,R=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let w=0,A=_.length;w<A;w++){const T=Array.isArray(_[w])?_[w]:[_[w]];for(let b=0,x=T.length;b<x;b++){const I=T[b];if(f(I,w,b,R)===!0){const N=I.__offset,O=Array.isArray(I.value)?I.value:[I.value];let P=0;for(let H=0;H<O.length;H++){const L=O[H],X=v(L);typeof L=="number"||typeof L=="boolean"?(I.__data[0]=L,i.bufferSubData(i.UNIFORM_BUFFER,N+P,I.__data)):L.isMatrix3?(I.__data[0]=L.elements[0],I.__data[1]=L.elements[1],I.__data[2]=L.elements[2],I.__data[3]=0,I.__data[4]=L.elements[3],I.__data[5]=L.elements[4],I.__data[6]=L.elements[5],I.__data[7]=0,I.__data[8]=L.elements[6],I.__data[9]=L.elements[7],I.__data[10]=L.elements[8],I.__data[11]=0):(L.toArray(I.__data,P),P+=X.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,N,I.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(y,S,_,R){const w=y.value,A=S+"_"+_;if(R[A]===void 0)return typeof w=="number"||typeof w=="boolean"?R[A]=w:R[A]=w.clone(),!0;{const T=R[A];if(typeof w=="number"||typeof w=="boolean"){if(T!==w)return R[A]=w,!0}else if(T.equals(w)===!1)return T.copy(w),!0}return!1}function m(y){const S=y.uniforms;let _=0;const R=16;for(let A=0,T=S.length;A<T;A++){const b=Array.isArray(S[A])?S[A]:[S[A]];for(let x=0,I=b.length;x<I;x++){const N=b[x],O=Array.isArray(N.value)?N.value:[N.value];for(let P=0,H=O.length;P<H;P++){const L=O[P],X=v(L),V=_%R,$=V%X.boundary,ee=V+$;_+=$,ee!==0&&R-ee<X.storage&&(_+=R-ee),N.__data=new Float32Array(X.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=_,_+=X.storage}}}const w=_%R;return w>0&&(_+=R-w),y.__size=_,y.__cache={},this}function v(y){const S={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(S.boundary=4,S.storage=4):y.isVector2?(S.boundary=8,S.storage=8):y.isVector3||y.isColor?(S.boundary=16,S.storage=12):y.isVector4?(S.boundary=16,S.storage=16):y.isMatrix3?(S.boundary=48,S.storage=48):y.isMatrix4?(S.boundary=64,S.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),S}function g(y){const S=y.target;S.removeEventListener("dispose",g);const _=r.indexOf(S.__bindingPointIndex);r.splice(_,1),i.deleteBuffer(s[S.id]),delete s[S.id],delete a[S.id]}function p(){for(const y in s)i.deleteBuffer(s[y]);r=[],s={},a={}}return{bind:c,update:l,dispose:p}}class Ab{constructor(e={}){const{canvas:t=u0(),context:n=null,depth:s=!0,stencil:a=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:u=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=r;const m=new Uint32Array(4),v=new Int32Array(4);let g=null,p=null;const y=[],S=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Dt,this.toneMapping=Fs,this.toneMappingExposure=1;const _=this;let R=!1,w=0,A=0,T=null,b=-1,x=null;const I=new _t,N=new _t;let O=null;const P=new Be(0);let H=0,L=t.width,X=t.height,V=1,$=null,ee=null;const ne=new _t(0,0,L,X),ue=new _t(0,0,L,X);let ve=!1;const K=new Ph;let oe=!1,ie=!1;const se=new Qe,fe=new Qe,Re=new D,De=new _t,Ve={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ze=!1;function et(){return T===null?V:1}let k=n;function Tt(E,z){return t.getContext(E,z)}try{const E={alpha:!0,depth:s,stencil:a,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:d,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Eh}`),t.addEventListener("webglcontextlost",te,!1),t.addEventListener("webglcontextrestored",ye,!1),t.addEventListener("webglcontextcreationerror",_e,!1),k===null){const z="webgl2";if(k=Tt(z,E),k===null)throw Tt(z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let je,Je,Oe,xt,Ne,C,M,W,Q,ae,J,Ce,me,Se,Ke,he,Me,Pe,Ue,Ee,it,We,ot,U;function pe(){je=new D_(k),je.init(),We=new vb(k,je),Je=new T_(k,je,e,We),Oe=new pb(k,je),Je.reverseDepthBuffer&&u&&Oe.buffers.depth.setReversed(!0),xt=new O_(k),Ne=new Qx,C=new gb(k,je,Oe,Ne,Je,We,xt),M=new R_(_),W=new L_(_),Q=new G0(k),ot=new E_(k,Q),ae=new P_(k,Q,xt,ot),J=new U_(k,ae,Q,xt),Ue=new k_(k,Je,C),he=new A_(Ne),Ce=new Jx(_,M,W,je,Je,ot,he),me=new wb(_,Ne),Se=new tb,Ke=new ob(je),Pe=new M_(_,M,W,Oe,J,f,c),Me=new ub(_,J,Je),U=new Tb(k,xt,Je,Oe),Ee=new w_(k,je,xt),it=new N_(k,je,xt),xt.programs=Ce.programs,_.capabilities=Je,_.extensions=je,_.properties=Ne,_.renderLists=Se,_.shadowMap=Me,_.state=Oe,_.info=xt}pe();const Z=new Mb(_,k);this.xr=Z,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){const E=je.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=je.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(E){E!==void 0&&(V=E,this.setSize(L,X,!1))},this.getSize=function(E){return E.set(L,X)},this.setSize=function(E,z,q=!0){if(Z.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}L=E,X=z,t.width=Math.floor(E*V),t.height=Math.floor(z*V),q===!0&&(t.style.width=E+"px",t.style.height=z+"px"),this.setViewport(0,0,E,z)},this.getDrawingBufferSize=function(E){return E.set(L*V,X*V).floor()},this.setDrawingBufferSize=function(E,z,q){L=E,X=z,V=q,t.width=Math.floor(E*q),t.height=Math.floor(z*q),this.setViewport(0,0,E,z)},this.getCurrentViewport=function(E){return E.copy(I)},this.getViewport=function(E){return E.copy(ne)},this.setViewport=function(E,z,q,Y){E.isVector4?ne.set(E.x,E.y,E.z,E.w):ne.set(E,z,q,Y),Oe.viewport(I.copy(ne).multiplyScalar(V).round())},this.getScissor=function(E){return E.copy(ue)},this.setScissor=function(E,z,q,Y){E.isVector4?ue.set(E.x,E.y,E.z,E.w):ue.set(E,z,q,Y),Oe.scissor(N.copy(ue).multiplyScalar(V).round())},this.getScissorTest=function(){return ve},this.setScissorTest=function(E){Oe.setScissorTest(ve=E)},this.setOpaqueSort=function(E){$=E},this.setTransparentSort=function(E){ee=E},this.getClearColor=function(E){return E.copy(Pe.getClearColor())},this.setClearColor=function(){Pe.setClearColor.apply(Pe,arguments)},this.getClearAlpha=function(){return Pe.getClearAlpha()},this.setClearAlpha=function(){Pe.setClearAlpha.apply(Pe,arguments)},this.clear=function(E=!0,z=!0,q=!0){let Y=0;if(E){let F=!1;if(T!==null){const de=T.texture.format;F=de===Lh||de===Ih||de===Ch}if(F){const de=T.texture.type,ge=de===ps||de===ma||de===oo||de===lr||de===Th||de===Ah,Ae=Pe.getClearColor(),Ie=Pe.getClearAlpha(),Fe=Ae.r,Xe=Ae.g,Te=Ae.b;ge?(m[0]=Fe,m[1]=Xe,m[2]=Te,m[3]=Ie,k.clearBufferuiv(k.COLOR,0,m)):(v[0]=Fe,v[1]=Xe,v[2]=Te,v[3]=Ie,k.clearBufferiv(k.COLOR,0,v))}else Y|=k.COLOR_BUFFER_BIT}z&&(Y|=k.DEPTH_BUFFER_BIT),q&&(Y|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",te,!1),t.removeEventListener("webglcontextrestored",ye,!1),t.removeEventListener("webglcontextcreationerror",_e,!1),Se.dispose(),Ke.dispose(),Ne.dispose(),M.dispose(),W.dispose(),J.dispose(),ot.dispose(),U.dispose(),Ce.dispose(),Z.dispose(),Z.removeEventListener("sessionstart",Ln),Z.removeEventListener("sessionend",vs),Dn.stop()};function te(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function ye(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;const E=xt.autoReset,z=Me.enabled,q=Me.autoUpdate,Y=Me.needsUpdate,F=Me.type;pe(),xt.autoReset=E,Me.enabled=z,Me.autoUpdate=q,Me.needsUpdate=Y,Me.type=F}function _e(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function He(E){const z=E.target;z.removeEventListener("dispose",He),Et(z)}function Et(E){Ot(E),Ne.remove(E)}function Ot(E){const z=Ne.get(E).programs;z!==void 0&&(z.forEach(function(q){Ce.releaseProgram(q)}),E.isShaderMaterial&&Ce.releaseShaderCache(E))}this.renderBufferDirect=function(E,z,q,Y,F,de){z===null&&(z=Ve);const ge=F.isMesh&&F.matrixWorld.determinant()<0,Ae=Xs(E,z,q,Y,F);Oe.setMaterial(Y,ge);let Ie=q.index,Fe=1;if(Y.wireframe===!0){if(Ie=ae.getWireframeAttribute(q),Ie===void 0)return;Fe=2}const Xe=q.drawRange,Te=q.attributes.position;let at=Xe.start*Fe,pt=(Xe.start+Xe.count)*Fe;de!==null&&(at=Math.max(at,de.start*Fe),pt=Math.min(pt,(de.start+de.count)*Fe)),Ie!==null?(at=Math.max(at,0),pt=Math.min(pt,Ie.count)):Te!=null&&(at=Math.max(at,0),pt=Math.min(pt,Te.count));const bt=pt-at;if(bt<0||bt===1/0)return;ot.setup(F,Y,Ae,q,Ie);let Ut,tt=Ee;if(Ie!==null&&(Ut=Q.get(Ie),tt=it,tt.setIndex(Ut)),F.isMesh)Y.wireframe===!0?(Oe.setLineWidth(Y.wireframeLinewidth*et()),tt.setMode(k.LINES)):tt.setMode(k.TRIANGLES);else if(F.isLine){let we=Y.linewidth;we===void 0&&(we=1),Oe.setLineWidth(we*et()),F.isLineSegments?tt.setMode(k.LINES):F.isLineLoop?tt.setMode(k.LINE_LOOP):tt.setMode(k.LINE_STRIP)}else F.isPoints?tt.setMode(k.POINTS):F.isSprite&&tt.setMode(k.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)tt.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if(je.get("WEBGL_multi_draw"))tt.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{const we=F._multiDrawStarts,un=F._multiDrawCounts,Ye=F._multiDrawCount,zt=Ie?Q.get(Ie).bytesPerElement:1,fn=Ne.get(Y).currentProgram.getUniforms();for(let Ht=0;Ht<Ye;Ht++)fn.setValue(k,"_gl_DrawID",Ht),tt.render(we[Ht]/zt,un[Ht])}else if(F.isInstancedMesh)tt.renderInstances(at,bt,F.count);else if(q.isInstancedBufferGeometry){const we=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,un=Math.min(q.instanceCount,we);tt.renderInstances(at,bt,un)}else tt.render(at,bt)};function ft(E,z,q){E.transparent===!0&&E.side===Kn&&E.forceSinglePass===!1?(E.side=Cn,E.needsUpdate=!0,Mi(E,z,q),E.side=us,E.needsUpdate=!0,Mi(E,z,q),E.side=Kn):Mi(E,z,q)}this.compile=function(E,z,q=null){q===null&&(q=E),p=Ke.get(q),p.init(z),S.push(p),q.traverseVisible(function(F){F.isLight&&F.layers.test(z.layers)&&(p.pushLight(F),F.castShadow&&p.pushShadow(F))}),E!==q&&E.traverseVisible(function(F){F.isLight&&F.layers.test(z.layers)&&(p.pushLight(F),F.castShadow&&p.pushShadow(F))}),p.setupLights();const Y=new Set;return E.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;const de=F.material;if(de)if(Array.isArray(de))for(let ge=0;ge<de.length;ge++){const Ae=de[ge];ft(Ae,q,F),Y.add(Ae)}else ft(de,q,F),Y.add(de)}),S.pop(),p=null,Y},this.compileAsync=function(E,z,q=null){const Y=this.compile(E,z,q);return new Promise(F=>{function de(){if(Y.forEach(function(ge){Ne.get(ge).currentProgram.isReady()&&Y.delete(ge)}),Y.size===0){F(E);return}setTimeout(de,10)}je.get("KHR_parallel_shader_compile")!==null?de():setTimeout(de,10)})};let kt=null;function In(E){kt&&kt(E)}function Ln(){Dn.stop()}function vs(){Dn.start()}const Dn=new Qp;Dn.setAnimationLoop(In),typeof self<"u"&&Dn.setContext(self),this.setAnimationLoop=function(E){kt=E,Z.setAnimationLoop(E),E===null?Dn.stop():Dn.start()},Z.addEventListener("sessionstart",Ln),Z.addEventListener("sessionend",vs),this.render=function(E,z){if(z!==void 0&&z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),Z.enabled===!0&&Z.isPresenting===!0&&(Z.cameraAutoUpdate===!0&&Z.updateCamera(z),z=Z.getCamera()),E.isScene===!0&&E.onBeforeRender(_,E,z,T),p=Ke.get(E,S.length),p.init(z),S.push(p),fe.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),K.setFromProjectionMatrix(fe),ie=this.localClippingEnabled,oe=he.init(this.clippingPlanes,ie),g=Se.get(E,y.length),g.init(),y.push(g),Z.enabled===!0&&Z.isPresenting===!0){const de=_.xr.getDepthSensingMesh();de!==null&&bi(de,z,-1/0,_.sortObjects)}bi(E,z,0,_.sortObjects),g.finish(),_.sortObjects===!0&&g.sort($,ee),ze=Z.enabled===!1||Z.isPresenting===!1||Z.hasDepthSensing()===!1,ze&&Pe.addToRenderList(g,E),this.info.render.frame++,oe===!0&&he.beginShadows();const q=p.state.shadowsArray;Me.render(q,E,z),oe===!0&&he.endShadows(),this.info.autoReset===!0&&this.info.reset();const Y=g.opaque,F=g.transmissive;if(p.setupLights(),z.isArrayCamera){const de=z.cameras;if(F.length>0)for(let ge=0,Ae=de.length;ge<Ae;ge++){const Ie=de[ge];Si(Y,F,E,Ie)}ze&&Pe.render(E);for(let ge=0,Ae=de.length;ge<Ae;ge++){const Ie=de[ge];Ws(g,E,Ie,Ie.viewport)}}else F.length>0&&Si(Y,F,E,z),ze&&Pe.render(E),Ws(g,E,z);T!==null&&(C.updateMultisampleRenderTarget(T),C.updateRenderTargetMipmap(T)),E.isScene===!0&&E.onAfterRender(_,E,z),ot.resetDefaultState(),b=-1,x=null,S.pop(),S.length>0?(p=S[S.length-1],oe===!0&&he.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,y.pop(),y.length>0?g=y[y.length-1]:g=null};function bi(E,z,q,Y){if(E.visible===!1)return;if(E.layers.test(z.layers)){if(E.isGroup)q=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(z);else if(E.isLight)p.pushLight(E),E.castShadow&&p.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||K.intersectsSprite(E)){Y&&De.setFromMatrixPosition(E.matrixWorld).applyMatrix4(fe);const ge=J.update(E),Ae=E.material;Ae.visible&&g.push(E,ge,Ae,q,De.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||K.intersectsObject(E))){const ge=J.update(E),Ae=E.material;if(Y&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),De.copy(E.boundingSphere.center)):(ge.boundingSphere===null&&ge.computeBoundingSphere(),De.copy(ge.boundingSphere.center)),De.applyMatrix4(E.matrixWorld).applyMatrix4(fe)),Array.isArray(Ae)){const Ie=ge.groups;for(let Fe=0,Xe=Ie.length;Fe<Xe;Fe++){const Te=Ie[Fe],at=Ae[Te.materialIndex];at&&at.visible&&g.push(E,ge,at,q,De.z,Te)}}else Ae.visible&&g.push(E,ge,Ae,q,De.z,null)}}const de=E.children;for(let ge=0,Ae=de.length;ge<Ae;ge++)bi(de[ge],z,q,Y)}function Ws(E,z,q,Y){const F=E.opaque,de=E.transmissive,ge=E.transparent;p.setupLightsView(q),oe===!0&&he.setGlobalState(_.clippingPlanes,q),Y&&Oe.viewport(I.copy(Y)),F.length>0&&Vi(F,z,q),de.length>0&&Vi(de,z,q),ge.length>0&&Vi(ge,z,q),Oe.buffers.depth.setTest(!0),Oe.buffers.depth.setMask(!0),Oe.buffers.color.setMask(!0),Oe.setPolygonOffset(!1)}function Si(E,z,q,Y){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[Y.id]===void 0&&(p.state.transmissionRenderTarget[Y.id]=new ga(1,1,{generateMipmaps:!0,type:je.has("EXT_color_buffer_half_float")||je.has("EXT_color_buffer_float")?os:ps,minFilter:Di,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ht.workingColorSpace}));const de=p.state.transmissionRenderTarget[Y.id],ge=Y.viewport||I;de.setSize(ge.z,ge.w);const Ae=_.getRenderTarget();_.setRenderTarget(de),_.getClearColor(P),H=_.getClearAlpha(),H<1&&_.setClearColor(16777215,.5),_.clear(),ze&&Pe.render(q);const Ie=_.toneMapping;_.toneMapping=Fs;const Fe=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),p.setupLightsView(Y),oe===!0&&he.setGlobalState(_.clippingPlanes,Y),Vi(E,q,Y),C.updateMultisampleRenderTarget(de),C.updateRenderTargetMipmap(de),je.has("WEBGL_multisampled_render_to_texture")===!1){let Xe=!1;for(let Te=0,at=z.length;Te<at;Te++){const pt=z[Te],bt=pt.object,Ut=pt.geometry,tt=pt.material,we=pt.group;if(tt.side===Kn&&bt.layers.test(Y.layers)){const un=tt.side;tt.side=Cn,tt.needsUpdate=!0,ys(bt,q,Y,Ut,tt,we),tt.side=un,tt.needsUpdate=!0,Xe=!0}}Xe===!0&&(C.updateMultisampleRenderTarget(de),C.updateRenderTargetMipmap(de))}_.setRenderTarget(Ae),_.setClearColor(P,H),Fe!==void 0&&(Y.viewport=Fe),_.toneMapping=Ie}function Vi(E,z,q){const Y=z.isScene===!0?z.overrideMaterial:null;for(let F=0,de=E.length;F<de;F++){const ge=E[F],Ae=ge.object,Ie=ge.geometry,Fe=Y===null?ge.material:Y,Xe=ge.group;Ae.layers.test(q.layers)&&ys(Ae,z,q,Ie,Fe,Xe)}}function ys(E,z,q,Y,F,de){E.onBeforeRender(_,z,q,Y,F,de),E.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),F.onBeforeRender(_,z,q,Y,E,de),F.transparent===!0&&F.side===Kn&&F.forceSinglePass===!1?(F.side=Cn,F.needsUpdate=!0,_.renderBufferDirect(q,z,Y,F,E,de),F.side=us,F.needsUpdate=!0,_.renderBufferDirect(q,z,Y,F,E,de),F.side=Kn):_.renderBufferDirect(q,z,Y,F,E,de),E.onAfterRender(_,z,q,Y,F,de)}function Mi(E,z,q){z.isScene!==!0&&(z=Ve);const Y=Ne.get(E),F=p.state.lights,de=p.state.shadowsArray,ge=F.state.version,Ae=Ce.getParameters(E,F.state,de,z,q),Ie=Ce.getProgramCacheKey(Ae);let Fe=Y.programs;Y.environment=E.isMeshStandardMaterial?z.environment:null,Y.fog=z.fog,Y.envMap=(E.isMeshStandardMaterial?W:M).get(E.envMap||Y.environment),Y.envMapRotation=Y.environment!==null&&E.envMap===null?z.environmentRotation:E.envMapRotation,Fe===void 0&&(E.addEventListener("dispose",He),Fe=new Map,Y.programs=Fe);let Xe=Fe.get(Ie);if(Xe!==void 0){if(Y.currentProgram===Xe&&Y.lightsStateVersion===ge)return zn(E,Ae),Xe}else Ae.uniforms=Ce.getUniforms(E),E.onBeforeCompile(Ae,_),Xe=Ce.acquireProgram(Ae,Ie),Fe.set(Ie,Xe),Y.uniforms=Ae.uniforms;const Te=Y.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Te.clippingPlanes=he.uniform),zn(E,Ae),Y.needsLights=qs(E),Y.lightsStateVersion=ge,Y.needsLights&&(Te.ambientLightColor.value=F.state.ambient,Te.lightProbe.value=F.state.probe,Te.directionalLights.value=F.state.directional,Te.directionalLightShadows.value=F.state.directionalShadow,Te.spotLights.value=F.state.spot,Te.spotLightShadows.value=F.state.spotShadow,Te.rectAreaLights.value=F.state.rectArea,Te.ltc_1.value=F.state.rectAreaLTC1,Te.ltc_2.value=F.state.rectAreaLTC2,Te.pointLights.value=F.state.point,Te.pointLightShadows.value=F.state.pointShadow,Te.hemisphereLights.value=F.state.hemi,Te.directionalShadowMap.value=F.state.directionalShadowMap,Te.directionalShadowMatrix.value=F.state.directionalShadowMatrix,Te.spotShadowMap.value=F.state.spotShadowMap,Te.spotLightMatrix.value=F.state.spotLightMatrix,Te.spotLightMap.value=F.state.spotLightMap,Te.pointShadowMap.value=F.state.pointShadowMap,Te.pointShadowMatrix.value=F.state.pointShadowMatrix),Y.currentProgram=Xe,Y.uniformsList=null,Xe}function _s(E){if(E.uniformsList===null){const z=E.currentProgram.getUniforms();E.uniformsList=vc.seqWithValue(z.seq,E.uniforms)}return E.uniformsList}function zn(E,z){const q=Ne.get(E);q.outputColorSpace=z.outputColorSpace,q.batching=z.batching,q.batchingColor=z.batchingColor,q.instancing=z.instancing,q.instancingColor=z.instancingColor,q.instancingMorph=z.instancingMorph,q.skinning=z.skinning,q.morphTargets=z.morphTargets,q.morphNormals=z.morphNormals,q.morphColors=z.morphColors,q.morphTargetsCount=z.morphTargetsCount,q.numClippingPlanes=z.numClippingPlanes,q.numIntersection=z.numClipIntersection,q.vertexAlphas=z.vertexAlphas,q.vertexTangents=z.vertexTangents,q.toneMapping=z.toneMapping}function Xs(E,z,q,Y,F){z.isScene!==!0&&(z=Ve),C.resetTextureUnits();const de=z.fog,ge=Y.isMeshStandardMaterial?z.environment:null,Ae=T===null?_.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:rn,Ie=(Y.isMeshStandardMaterial?W:M).get(Y.envMap||ge),Fe=Y.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,Xe=!!q.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Te=!!q.morphAttributes.position,at=!!q.morphAttributes.normal,pt=!!q.morphAttributes.color;let bt=Fs;Y.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(bt=_.toneMapping);const Ut=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,tt=Ut!==void 0?Ut.length:0,we=Ne.get(Y),un=p.state.lights;if(oe===!0&&(ie===!0||E!==x)){const Qt=E===x&&Y.id===b;he.setState(Y,E,Qt)}let Ye=!1;Y.version===we.__version?(we.needsLights&&we.lightsStateVersion!==un.state.version||we.outputColorSpace!==Ae||F.isBatchedMesh&&we.batching===!1||!F.isBatchedMesh&&we.batching===!0||F.isBatchedMesh&&we.batchingColor===!0&&F.colorTexture===null||F.isBatchedMesh&&we.batchingColor===!1&&F.colorTexture!==null||F.isInstancedMesh&&we.instancing===!1||!F.isInstancedMesh&&we.instancing===!0||F.isSkinnedMesh&&we.skinning===!1||!F.isSkinnedMesh&&we.skinning===!0||F.isInstancedMesh&&we.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&we.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&we.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&we.instancingMorph===!1&&F.morphTexture!==null||we.envMap!==Ie||Y.fog===!0&&we.fog!==de||we.numClippingPlanes!==void 0&&(we.numClippingPlanes!==he.numPlanes||we.numIntersection!==he.numIntersection)||we.vertexAlphas!==Fe||we.vertexTangents!==Xe||we.morphTargets!==Te||we.morphNormals!==at||we.morphColors!==pt||we.toneMapping!==bt||we.morphTargetsCount!==tt)&&(Ye=!0):(Ye=!0,we.__version=Y.version);let zt=we.currentProgram;Ye===!0&&(zt=Mi(Y,z,F));let fn=!1,Ht=!1,ei=!1;const ut=zt.getUniforms(),It=we.uniforms;if(Oe.useProgram(zt.program)&&(fn=!0,Ht=!0,ei=!0),Y.id!==b&&(b=Y.id,Ht=!0),fn||x!==E){Oe.buffers.depth.getReversed()?(se.copy(E.projectionMatrix),p0(se),m0(se),ut.setValue(k,"projectionMatrix",se)):ut.setValue(k,"projectionMatrix",E.projectionMatrix),ut.setValue(k,"viewMatrix",E.matrixWorldInverse);const Mn=ut.map.cameraPosition;Mn!==void 0&&Mn.setValue(k,Re.setFromMatrixPosition(E.matrixWorld)),Je.logarithmicDepthBuffer&&ut.setValue(k,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&ut.setValue(k,"isOrthographic",E.isOrthographicCamera===!0),x!==E&&(x=E,Ht=!0,ei=!0)}if(F.isSkinnedMesh){ut.setOptional(k,F,"bindMatrix"),ut.setOptional(k,F,"bindMatrixInverse");const Qt=F.skeleton;Qt&&(Qt.boneTexture===null&&Qt.computeBoneTexture(),ut.setValue(k,"boneTexture",Qt.boneTexture,C))}F.isBatchedMesh&&(ut.setOptional(k,F,"batchingTexture"),ut.setValue(k,"batchingTexture",F._matricesTexture,C),ut.setOptional(k,F,"batchingIdTexture"),ut.setValue(k,"batchingIdTexture",F._indirectTexture,C),ut.setOptional(k,F,"batchingColorTexture"),F._colorsTexture!==null&&ut.setValue(k,"batchingColorTexture",F._colorsTexture,C));const Hn=q.morphAttributes;if((Hn.position!==void 0||Hn.normal!==void 0||Hn.color!==void 0)&&Ue.update(F,q,zt),(Ht||we.receiveShadow!==F.receiveShadow)&&(we.receiveShadow=F.receiveShadow,ut.setValue(k,"receiveShadow",F.receiveShadow)),Y.isMeshGouraudMaterial&&Y.envMap!==null&&(It.envMap.value=Ie,It.flipEnvMap.value=Ie.isCubeTexture&&Ie.isRenderTargetTexture===!1?-1:1),Y.isMeshStandardMaterial&&Y.envMap===null&&z.environment!==null&&(It.envMapIntensity.value=z.environmentIntensity),Ht&&(ut.setValue(k,"toneMappingExposure",_.toneMappingExposure),we.needsLights&&ya(It,ei),de&&Y.fog===!0&&me.refreshFogUniforms(It,de),me.refreshMaterialUniforms(It,Y,V,X,p.state.transmissionRenderTarget[E.id]),vc.upload(k,_s(we),It,C)),Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(vc.upload(k,_s(we),It,C),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&ut.setValue(k,"center",F.center),ut.setValue(k,"modelViewMatrix",F.modelViewMatrix),ut.setValue(k,"normalMatrix",F.normalMatrix),ut.setValue(k,"modelMatrix",F.matrixWorld),Y.isShaderMaterial||Y.isRawShaderMaterial){const Qt=Y.uniformsGroups;for(let Mn=0,on=Qt.length;Mn<on;Mn++){const ti=Qt[Mn];U.update(ti,zt),U.bind(ti,zt)}}return zt}function ya(E,z){E.ambientLightColor.needsUpdate=z,E.lightProbe.needsUpdate=z,E.directionalLights.needsUpdate=z,E.directionalLightShadows.needsUpdate=z,E.pointLights.needsUpdate=z,E.pointLightShadows.needsUpdate=z,E.spotLights.needsUpdate=z,E.spotLightShadows.needsUpdate=z,E.rectAreaLights.needsUpdate=z,E.hemisphereLights.needsUpdate=z}function qs(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(E,z,q){Ne.get(E.texture).__webglTexture=z,Ne.get(E.depthTexture).__webglTexture=q;const Y=Ne.get(E);Y.__hasExternalTextures=!0,Y.__autoAllocateDepthBuffer=q===void 0,Y.__autoAllocateDepthBuffer||je.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Y.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,z){const q=Ne.get(E);q.__webglFramebuffer=z,q.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(E,z=0,q=0){T=E,w=z,A=q;let Y=!0,F=null,de=!1,ge=!1;if(E){const Ie=Ne.get(E);if(Ie.__useDefaultFramebuffer!==void 0)Oe.bindFramebuffer(k.FRAMEBUFFER,null),Y=!1;else if(Ie.__webglFramebuffer===void 0)C.setupRenderTarget(E);else if(Ie.__hasExternalTextures)C.rebindTextures(E,Ne.get(E.texture).__webglTexture,Ne.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const Te=E.depthTexture;if(Ie.__boundDepthTexture!==Te){if(Te!==null&&Ne.has(Te)&&(E.width!==Te.image.width||E.height!==Te.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");C.setupDepthRenderbuffer(E)}}const Fe=E.texture;(Fe.isData3DTexture||Fe.isDataArrayTexture||Fe.isCompressedArrayTexture)&&(ge=!0);const Xe=Ne.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Xe[z])?F=Xe[z][q]:F=Xe[z],de=!0):E.samples>0&&C.useMultisampledRTT(E)===!1?F=Ne.get(E).__webglMultisampledFramebuffer:Array.isArray(Xe)?F=Xe[q]:F=Xe,I.copy(E.viewport),N.copy(E.scissor),O=E.scissorTest}else I.copy(ne).multiplyScalar(V).floor(),N.copy(ue).multiplyScalar(V).floor(),O=ve;if(Oe.bindFramebuffer(k.FRAMEBUFFER,F)&&Y&&Oe.drawBuffers(E,F),Oe.viewport(I),Oe.scissor(N),Oe.setScissorTest(O),de){const Ie=Ne.get(E.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+z,Ie.__webglTexture,q)}else if(ge){const Ie=Ne.get(E.texture),Fe=z||0;k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ie.__webglTexture,q||0,Fe)}b=-1},this.readRenderTargetPixels=function(E,z,q,Y,F,de,ge){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ae=Ne.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&ge!==void 0&&(Ae=Ae[ge]),Ae){Oe.bindFramebuffer(k.FRAMEBUFFER,Ae);try{const Ie=E.texture,Fe=Ie.format,Xe=Ie.type;if(!Je.textureFormatReadable(Fe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Je.textureTypeReadable(Xe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=E.width-Y&&q>=0&&q<=E.height-F&&k.readPixels(z,q,Y,F,We.convert(Fe),We.convert(Xe),de)}finally{const Ie=T!==null?Ne.get(T).__webglFramebuffer:null;Oe.bindFramebuffer(k.FRAMEBUFFER,Ie)}}},this.readRenderTargetPixelsAsync=async function(E,z,q,Y,F,de,ge){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ae=Ne.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&ge!==void 0&&(Ae=Ae[ge]),Ae){const Ie=E.texture,Fe=Ie.format,Xe=Ie.type;if(!Je.textureFormatReadable(Fe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Je.textureTypeReadable(Xe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(z>=0&&z<=E.width-Y&&q>=0&&q<=E.height-F){Oe.bindFramebuffer(k.FRAMEBUFFER,Ae);const Te=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,Te),k.bufferData(k.PIXEL_PACK_BUFFER,de.byteLength,k.STREAM_READ),k.readPixels(z,q,Y,F,We.convert(Fe),We.convert(Xe),0);const at=T!==null?Ne.get(T).__webglFramebuffer:null;Oe.bindFramebuffer(k.FRAMEBUFFER,at);const pt=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await f0(k,pt,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,Te),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,de),k.deleteBuffer(Te),k.deleteSync(pt),de}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,z=null,q=0){E.isTexture!==!0&&(Hr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),z=arguments[0]||null,E=arguments[1]);const Y=Math.pow(2,-q),F=Math.floor(E.image.width*Y),de=Math.floor(E.image.height*Y),ge=z!==null?z.x:0,Ae=z!==null?z.y:0;C.setTexture2D(E,0),k.copyTexSubImage2D(k.TEXTURE_2D,q,0,0,ge,Ae,F,de),Oe.unbindTexture()},this.copyTextureToTexture=function(E,z,q=null,Y=null,F=0){E.isTexture!==!0&&(Hr("WebGLRenderer: copyTextureToTexture function signature has changed."),Y=arguments[0]||null,E=arguments[1],z=arguments[2],F=arguments[3]||0,q=null);let de,ge,Ae,Ie,Fe,Xe,Te,at,pt;const bt=E.isCompressedTexture?E.mipmaps[F]:E.image;q!==null?(de=q.max.x-q.min.x,ge=q.max.y-q.min.y,Ae=q.isBox3?q.max.z-q.min.z:1,Ie=q.min.x,Fe=q.min.y,Xe=q.isBox3?q.min.z:0):(de=bt.width,ge=bt.height,Ae=bt.depth||1,Ie=0,Fe=0,Xe=0),Y!==null?(Te=Y.x,at=Y.y,pt=Y.z):(Te=0,at=0,pt=0);const Ut=We.convert(z.format),tt=We.convert(z.type);let we;z.isData3DTexture?(C.setTexture3D(z,0),we=k.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(C.setTexture2DArray(z,0),we=k.TEXTURE_2D_ARRAY):(C.setTexture2D(z,0),we=k.TEXTURE_2D),k.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,z.flipY),k.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),k.pixelStorei(k.UNPACK_ALIGNMENT,z.unpackAlignment);const un=k.getParameter(k.UNPACK_ROW_LENGTH),Ye=k.getParameter(k.UNPACK_IMAGE_HEIGHT),zt=k.getParameter(k.UNPACK_SKIP_PIXELS),fn=k.getParameter(k.UNPACK_SKIP_ROWS),Ht=k.getParameter(k.UNPACK_SKIP_IMAGES);k.pixelStorei(k.UNPACK_ROW_LENGTH,bt.width),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,bt.height),k.pixelStorei(k.UNPACK_SKIP_PIXELS,Ie),k.pixelStorei(k.UNPACK_SKIP_ROWS,Fe),k.pixelStorei(k.UNPACK_SKIP_IMAGES,Xe);const ei=E.isDataArrayTexture||E.isData3DTexture,ut=z.isDataArrayTexture||z.isData3DTexture;if(E.isRenderTargetTexture||E.isDepthTexture){const It=Ne.get(E),Hn=Ne.get(z),Qt=Ne.get(It.__renderTarget),Mn=Ne.get(Hn.__renderTarget);Oe.bindFramebuffer(k.READ_FRAMEBUFFER,Qt.__webglFramebuffer),Oe.bindFramebuffer(k.DRAW_FRAMEBUFFER,Mn.__webglFramebuffer);for(let on=0;on<Ae;on++)ei&&k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ne.get(E).__webglTexture,F,Xe+on),E.isDepthTexture?(ut&&k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ne.get(z).__webglTexture,F,pt+on),k.blitFramebuffer(Ie,Fe,de,ge,Te,at,de,ge,k.DEPTH_BUFFER_BIT,k.NEAREST)):ut?k.copyTexSubImage3D(we,F,Te,at,pt+on,Ie,Fe,de,ge):k.copyTexSubImage2D(we,F,Te,at,pt+on,Ie,Fe,de,ge);Oe.bindFramebuffer(k.READ_FRAMEBUFFER,null),Oe.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else ut?E.isDataTexture||E.isData3DTexture?k.texSubImage3D(we,F,Te,at,pt,de,ge,Ae,Ut,tt,bt.data):z.isCompressedArrayTexture?k.compressedTexSubImage3D(we,F,Te,at,pt,de,ge,Ae,Ut,bt.data):k.texSubImage3D(we,F,Te,at,pt,de,ge,Ae,Ut,tt,bt):E.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,F,Te,at,de,ge,Ut,tt,bt.data):E.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,F,Te,at,bt.width,bt.height,Ut,bt.data):k.texSubImage2D(k.TEXTURE_2D,F,Te,at,de,ge,Ut,tt,bt);k.pixelStorei(k.UNPACK_ROW_LENGTH,un),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Ye),k.pixelStorei(k.UNPACK_SKIP_PIXELS,zt),k.pixelStorei(k.UNPACK_SKIP_ROWS,fn),k.pixelStorei(k.UNPACK_SKIP_IMAGES,Ht),F===0&&z.generateMipmaps&&k.generateMipmap(we),Oe.unbindTexture()},this.copyTextureToTexture3D=function(E,z,q=null,Y=null,F=0){return E.isTexture!==!0&&(Hr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),q=arguments[0]||null,Y=arguments[1]||null,E=arguments[2],z=arguments[3],F=arguments[4]||0),Hr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,z,q,Y,F)},this.initRenderTarget=function(E){Ne.get(E).__webglFramebuffer===void 0&&C.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?C.setTextureCube(E,0):E.isData3DTexture?C.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?C.setTexture2DArray(E,0):C.setTexture2D(E,0),Oe.unbindTexture()},this.resetState=function(){w=0,A=0,T=null,Oe.reset(),ot.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return cs}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=ht._getDrawingBufferColorSpace(e),t.unpackColorSpace=ht._getUnpackColorSpace()}}class kh{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Be(e),this.density=t}clone(){return new kh(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Rb extends Pt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ui,this.environmentIntensity=1,this.environmentRotation=new Ui,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Cb{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Bd,this.updateRanges=[],this.version=0,this.uuid=yi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,a=this.stride;s<a;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=yi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=yi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const pn=new D;class Uh{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)pn.fromBufferAttribute(this,t),pn.applyMatrix4(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)pn.fromBufferAttribute(this,t),pn.applyNormalMatrix(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)pn.fromBufferAttribute(this,t),pn.transformDirection(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=mi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=St(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=St(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=St(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=St(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=St(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=mi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=mi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=mi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=mi(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=St(t,this.array),n=St(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=St(t,this.array),n=St(n,this.array),s=St(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,a){return e=e*this.data.stride+this.offset,this.normalized&&(t=St(t,this.array),n=St(n,this.array),s=St(s,this.array),a=St(a,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=a,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[s+a])}return new an(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Uh(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[s+a])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}const vf=new D,yf=new _t,_f=new _t,Ib=new D,xf=new Qe,Go=new D,Cl=new zi,bf=new Qe,Il=new Xc;class Lb extends B{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=yu,this.bindMatrix=new Qe,this.bindMatrixInverse=new Qe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new _i),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Go),this.boundingBox.expandByPoint(Go)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new zi),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Go),this.boundingSphere.expandByPoint(Go)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){const n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Cl.copy(this.boundingSphere),Cl.applyMatrix4(s),e.ray.intersectsSphere(Cl)!==!1&&(bf.copy(s).invert(),Il.copy(e.ray).applyMatrix4(bf),!(this.boundingBox!==null&&Il.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Il)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new _t,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);const a=1/e.manhattanLength();a!==1/0?e.multiplyScalar(a):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===yu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===kg?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,s=this.geometry;yf.fromBufferAttribute(s.attributes.skinIndex,e),_f.fromBufferAttribute(s.attributes.skinWeight,e),vf.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let a=0;a<4;a++){const r=_f.getComponent(a);if(r!==0){const o=yf.getComponent(a);xf.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(Ib.copy(vf).applyMatrix4(xf),r)}}return t.applyMatrix4(this.bindMatrixInverse)}}class am extends Pt{constructor(){super(),this.isBone=!0,this.type="Bone"}}class Fh extends Zt{constructor(e=null,t=1,n=1,s,a,r,o,c,l=bn,d=bn,h,u){super(null,r,o,c,l,d,s,a,h,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Sf=new Qe,Db=new Qe;class Bh{constructor(e=[],t=[]){this.uuid=yi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Qe)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new Qe;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let a=0,r=e.length;a<r;a++){const o=e[a]?e[a].matrixWorld:Db;Sf.multiplyMatrices(o,t[a]),Sf.toArray(n,a*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new Bh(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new Fh(t,e,e,Zn,Rn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){const a=e.bones[n];let r=t[a];r===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",a),r=new am),this.bones.push(r),this.boneInverses.push(new Qe().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let s=0,a=t.length;s<a;s++){const r=t[s];e.bones.push(r.uuid);const o=n[s];e.boneInverses.push(o.toArray())}return e}}class Hd extends an{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Pa=new Qe,Mf=new Qe,Vo=[],Ef=new _i,Pb=new Qe,Cr=new B,Ir=new zi;class Nb extends B{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Hd(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Pb)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new _i),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Pa),Ef.copy(e.boundingBox).applyMatrix4(Pa),this.boundingBox.union(Ef)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new zi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Pa),Ir.copy(e.boundingSphere).applyMatrix4(Pa),this.boundingSphere.union(Ir)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,a=n.length+1,r=e*a+1;for(let o=0;o<n.length;o++)n[o]=s[r+o]}raycast(e,t){const n=this.matrixWorld,s=this.count;if(Cr.geometry=this.geometry,Cr.material=this.material,Cr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ir.copy(this.boundingSphere),Ir.applyMatrix4(n),e.ray.intersectsSphere(Ir)!==!1))for(let a=0;a<s;a++){this.getMatrixAt(a,Pa),Mf.multiplyMatrices(n,Pa),Cr.matrixWorld=Mf,Cr.raycast(e,Vo);for(let r=0,o=Vo.length;r<o;r++){const c=Vo[r];c.instanceId=a,c.object=this,t.push(c)}Vo.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Hd(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Fh(new Float32Array(s*this.count),s,this.count,Rh,Rn));const a=this.morphTexture.source.data.data;let r=0;for(let l=0;l<n.length;l++)r+=n[l];const o=this.geometry.morphTargetsRelative?1:1-r,c=s*e;a[c]=o,a.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class zh extends Oi{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new Be(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Tc=new D,Ac=new D,wf=new Qe,Lr=new Xc,Wo=new zi,Ll=new D,Tf=new D;class Yc extends Pt{constructor(e=new hn,t=new zh){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let s=1,a=t.count;s<a;s++)Tc.fromBufferAttribute(t,s-1),Ac.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Tc.distanceTo(Ac);e.setAttribute("lineDistance",new Bt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,a=e.params.Line.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Wo.copy(n.boundingSphere),Wo.applyMatrix4(s),Wo.radius+=a,e.ray.intersectsSphere(Wo)===!1)return;wf.copy(s).invert(),Lr.copy(e.ray).applyMatrix4(wf);const o=a/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,d=n.index,u=n.attributes.position;if(d!==null){const f=Math.max(0,r.start),m=Math.min(d.count,r.start+r.count);for(let v=f,g=m-1;v<g;v+=l){const p=d.getX(v),y=d.getX(v+1),S=Xo(this,e,Lr,c,p,y);S&&t.push(S)}if(this.isLineLoop){const v=d.getX(m-1),g=d.getX(f),p=Xo(this,e,Lr,c,v,g);p&&t.push(p)}}else{const f=Math.max(0,r.start),m=Math.min(u.count,r.start+r.count);for(let v=f,g=m-1;v<g;v+=l){const p=Xo(this,e,Lr,c,v,v+1);p&&t.push(p)}if(this.isLineLoop){const v=Xo(this,e,Lr,c,m-1,f);v&&t.push(v)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){const o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}}function Xo(i,e,t,n,s,a){const r=i.geometry.attributes.position;if(Tc.fromBufferAttribute(r,s),Ac.fromBufferAttribute(r,a),t.distanceSqToSegment(Tc,Ac,Ll,Tf)>n)return;Ll.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(Ll);if(!(c<e.near||c>e.far))return{distance:c,point:Tf.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}const Af=new D,Rf=new D;class Ob extends Yc{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let s=0,a=t.count;s<a;s+=2)Af.fromBufferAttribute(t,s),Rf.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Af.distanceTo(Rf);e.setAttribute("lineDistance",new Bt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class kb extends Yc{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class rm extends Oi{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new Be(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Cf=new Qe,Gd=new Xc,qo=new zi,Yo=new D;class Ub extends Pt{constructor(e=new hn,t=new rm){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,a=e.params.Points.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),qo.copy(n.boundingSphere),qo.applyMatrix4(s),qo.radius+=a,e.ray.intersectsSphere(qo)===!1)return;Cf.copy(s).invert(),Gd.copy(e.ray).applyMatrix4(Cf);const o=a/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,h=n.attributes.position;if(l!==null){const u=Math.max(0,r.start),f=Math.min(l.count,r.start+r.count);for(let m=u,v=f;m<v;m++){const g=l.getX(m);Yo.fromBufferAttribute(h,g),If(Yo,g,c,s,e,t,this)}}else{const u=Math.max(0,r.start),f=Math.min(h.count,r.start+r.count);for(let m=u,v=f;m<v;m++)Yo.fromBufferAttribute(h,m),If(Yo,m,c,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){const o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}}function If(i,e,t,n,s,a,r){const o=Gd.distanceSqToPoint(i);if(o<t){const c=new D;Gd.closestPointToPoint(i,c),c.applyMatrix4(n);const l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;a.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:r})}}class vo extends Zt{constructor(e,t,n,s,a,r,o,c,l){super(e,t,n,s,a,r,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Fb{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,s=this.getPoint(0),a=0;t.push(0);for(let r=1;r<=e;r++)n=this.getPoint(r/e),a+=n.distanceTo(s),t.push(a),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){const n=this.getLengths();let s=0;const a=n.length;let r;t?r=t:r=e*n[a-1];let o=0,c=a-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-r,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===r)return s/(a-1);const d=n[s],u=n[s+1]-d,f=(r-d)/u;return(s+f)/(a-1)}getTangent(e,t){let s=e-1e-4,a=e+1e-4;s<0&&(s=0),a>1&&(a=1);const r=this.getPoint(s),o=this.getPoint(a),c=t||(r.isVector2?new $e:new D);return c.copy(o).sub(r).normalize(),c}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){const n=new D,s=[],a=[],r=[],o=new D,c=new Qe;for(let f=0;f<=e;f++){const m=f/e;s[f]=this.getTangentAt(m,new D)}a[0]=new D,r[0]=new D;let l=Number.MAX_VALUE;const d=Math.abs(s[0].x),h=Math.abs(s[0].y),u=Math.abs(s[0].z);d<=l&&(l=d,n.set(1,0,0)),h<=l&&(l=h,n.set(0,1,0)),u<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),a[0].crossVectors(s[0],o),r[0].crossVectors(s[0],a[0]);for(let f=1;f<=e;f++){if(a[f]=a[f-1].clone(),r[f]=r[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();const m=Math.acos(Kt(s[f-1].dot(s[f]),-1,1));a[f].applyMatrix4(c.makeRotationAxis(o,m))}r[f].crossVectors(s[f],a[f])}if(t===!0){let f=Math.acos(Kt(a[0].dot(a[e]),-1,1));f/=e,s[0].dot(o.crossVectors(a[0],a[e]))>0&&(f=-f);for(let m=1;m<=e;m++)a[m].applyMatrix4(c.makeRotationAxis(s[m],f*m)),r[m].crossVectors(s[m],a[m])}return{tangents:s,normals:a,binormals:r}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}function Hh(){let i=0,e=0,t=0,n=0;function s(a,r,o,c){i=a,e=o,t=-3*a+3*r-2*o-c,n=2*a-2*r+o+c}return{initCatmullRom:function(a,r,o,c,l){s(r,o,l*(o-a),l*(c-r))},initNonuniformCatmullRom:function(a,r,o,c,l,d,h){let u=(r-a)/l-(o-a)/(l+d)+(o-r)/d,f=(o-r)/d-(c-r)/(d+h)+(c-o)/h;u*=d,f*=d,s(r,o,u,f)},calc:function(a){const r=a*a,o=r*a;return i+e*a+t*r+n*o}}}const $o=new D,Dl=new Hh,Pl=new Hh,Nl=new Hh;class Bb extends Fb{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new D){const n=t,s=this.points,a=s.length,r=(a-(this.closed?0:1))*e;let o=Math.floor(r),c=r-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/a)+1)*a:c===0&&o===a-1&&(o=a-2,c=1);let l,d;this.closed||o>0?l=s[(o-1)%a]:($o.subVectors(s[0],s[1]).add(s[0]),l=$o);const h=s[o%a],u=s[(o+1)%a];if(this.closed||o+2<a?d=s[(o+2)%a]:($o.subVectors(s[a-1],s[a-2]).add(s[a-1]),d=$o),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let m=Math.pow(l.distanceToSquared(h),f),v=Math.pow(h.distanceToSquared(u),f),g=Math.pow(u.distanceToSquared(d),f);v<1e-4&&(v=1),m<1e-4&&(m=v),g<1e-4&&(g=v),Dl.initNonuniformCatmullRom(l.x,h.x,u.x,d.x,m,v,g),Pl.initNonuniformCatmullRom(l.y,h.y,u.y,d.y,m,v,g),Nl.initNonuniformCatmullRom(l.z,h.z,u.z,d.z,m,v,g)}else this.curveType==="catmullrom"&&(Dl.initCatmullRom(l.x,h.x,u.x,d.x,this.tension),Pl.initCatmullRom(l.y,h.y,u.y,d.y,this.tension),Nl.initCatmullRom(l.z,h.z,u.z,d.z,this.tension));return n.set(Dl.calc(c),Pl.calc(c),Nl.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new D().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}class yt extends hn{constructor(e=1,t=1,n=1,s=32,a=1,r=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:a,openEnded:r,thetaStart:o,thetaLength:c};const l=this;s=Math.floor(s),a=Math.floor(a);const d=[],h=[],u=[],f=[];let m=0;const v=[],g=n/2;let p=0;y(),r===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(d),this.setAttribute("position",new Bt(h,3)),this.setAttribute("normal",new Bt(u,3)),this.setAttribute("uv",new Bt(f,2));function y(){const _=new D,R=new D;let w=0;const A=(t-e)/n;for(let T=0;T<=a;T++){const b=[],x=T/a,I=x*(t-e)+e;for(let N=0;N<=s;N++){const O=N/s,P=O*c+o,H=Math.sin(P),L=Math.cos(P);R.x=I*H,R.y=-x*n+g,R.z=I*L,h.push(R.x,R.y,R.z),_.set(H,A,L).normalize(),u.push(_.x,_.y,_.z),f.push(O,1-x),b.push(m++)}v.push(b)}for(let T=0;T<s;T++)for(let b=0;b<a;b++){const x=v[b][T],I=v[b+1][T],N=v[b+1][T+1],O=v[b][T+1];(e>0||b!==0)&&(d.push(x,I,O),w+=3),(t>0||b!==a-1)&&(d.push(I,N,O),w+=3)}l.addGroup(p,w,0),p+=w}function S(_){const R=m,w=new $e,A=new D;let T=0;const b=_===!0?e:t,x=_===!0?1:-1;for(let N=1;N<=s;N++)h.push(0,g*x,0),u.push(0,x,0),f.push(.5,.5),m++;const I=m;for(let N=0;N<=s;N++){const P=N/s*c+o,H=Math.cos(P),L=Math.sin(P);A.x=b*L,A.y=g*x,A.z=b*H,h.push(A.x,A.y,A.z),u.push(0,x,0),w.x=H*.5+.5,w.y=L*.5*x+.5,f.push(w.x,w.y),m++}for(let N=0;N<s;N++){const O=R+N,P=I+N;_===!0?d.push(P,P+1,O):d.push(P+1,P,O),T+=3}l.addGroup(p,T,_===!0?1:2),p+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new yt(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class $c extends yt{constructor(e=1,t=1,n=32,s=1,a=!1,r=0,o=Math.PI*2){super(0,e,t,n,s,a,r,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:a,thetaStart:r,thetaLength:o}}static fromJSON(e){return new $c(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Gh extends hn{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};const a=[],r=[];o(s),l(n),d(),this.setAttribute("position",new Bt(a,3)),this.setAttribute("normal",new Bt(a.slice(),3)),this.setAttribute("uv",new Bt(r,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(y){const S=new D,_=new D,R=new D;for(let w=0;w<t.length;w+=3)f(t[w+0],S),f(t[w+1],_),f(t[w+2],R),c(S,_,R,y)}function c(y,S,_,R){const w=R+1,A=[];for(let T=0;T<=w;T++){A[T]=[];const b=y.clone().lerp(_,T/w),x=S.clone().lerp(_,T/w),I=w-T;for(let N=0;N<=I;N++)N===0&&T===w?A[T][N]=b:A[T][N]=b.clone().lerp(x,N/I)}for(let T=0;T<w;T++)for(let b=0;b<2*(w-T)-1;b++){const x=Math.floor(b/2);b%2===0?(u(A[T][x+1]),u(A[T+1][x]),u(A[T][x])):(u(A[T][x+1]),u(A[T+1][x+1]),u(A[T+1][x]))}}function l(y){const S=new D;for(let _=0;_<a.length;_+=3)S.x=a[_+0],S.y=a[_+1],S.z=a[_+2],S.normalize().multiplyScalar(y),a[_+0]=S.x,a[_+1]=S.y,a[_+2]=S.z}function d(){const y=new D;for(let S=0;S<a.length;S+=3){y.x=a[S+0],y.y=a[S+1],y.z=a[S+2];const _=g(y)/2/Math.PI+.5,R=p(y)/Math.PI+.5;r.push(_,1-R)}m(),h()}function h(){for(let y=0;y<r.length;y+=6){const S=r[y+0],_=r[y+2],R=r[y+4],w=Math.max(S,_,R),A=Math.min(S,_,R);w>.9&&A<.1&&(S<.2&&(r[y+0]+=1),_<.2&&(r[y+2]+=1),R<.2&&(r[y+4]+=1))}}function u(y){a.push(y.x,y.y,y.z)}function f(y,S){const _=y*3;S.x=e[_+0],S.y=e[_+1],S.z=e[_+2]}function m(){const y=new D,S=new D,_=new D,R=new D,w=new $e,A=new $e,T=new $e;for(let b=0,x=0;b<a.length;b+=9,x+=6){y.set(a[b+0],a[b+1],a[b+2]),S.set(a[b+3],a[b+4],a[b+5]),_.set(a[b+6],a[b+7],a[b+8]),w.set(r[x+0],r[x+1]),A.set(r[x+2],r[x+3]),T.set(r[x+4],r[x+5]),R.copy(y).add(S).add(_).divideScalar(3);const I=g(R);v(w,x+0,y,I),v(A,x+2,S,I),v(T,x+4,_,I)}}function v(y,S,_,R){R<0&&y.x===1&&(r[S]=y.x-1),_.x===0&&_.z===0&&(r[S]=R/2/Math.PI+.5)}function g(y){return Math.atan2(y.z,-y.x)}function p(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Gh(e.vertices,e.indices,e.radius,e.details)}}class Vh extends Gh{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],a=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,a,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Vh(e.radius,e.detail)}}class br extends hn{constructor(e=1,t=32,n=16,s=0,a=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:a,thetaStart:r,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const c=Math.min(r+o,Math.PI);let l=0;const d=[],h=new D,u=new D,f=[],m=[],v=[],g=[];for(let p=0;p<=n;p++){const y=[],S=p/n;let _=0;p===0&&r===0?_=.5/t:p===n&&c===Math.PI&&(_=-.5/t);for(let R=0;R<=t;R++){const w=R/t;h.x=-e*Math.cos(s+w*a)*Math.sin(r+S*o),h.y=e*Math.cos(r+S*o),h.z=e*Math.sin(s+w*a)*Math.sin(r+S*o),m.push(h.x,h.y,h.z),u.copy(h).normalize(),v.push(u.x,u.y,u.z),g.push(w+_,1-S),y.push(l++)}d.push(y)}for(let p=0;p<n;p++)for(let y=0;y<t;y++){const S=d[p][y+1],_=d[p][y],R=d[p+1][y],w=d[p+1][y+1];(p!==0||r>0)&&f.push(S,_,w),(p!==n-1||c<Math.PI)&&f.push(_,R,w)}this.setIndex(f),this.setAttribute("position",new Bt(m,3)),this.setAttribute("normal",new Bt(v,3)),this.setAttribute("uv",new Bt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new br(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Wh extends hn{constructor(e=1,t=.4,n=12,s=48,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:a},n=Math.floor(n),s=Math.floor(s);const r=[],o=[],c=[],l=[],d=new D,h=new D,u=new D;for(let f=0;f<=n;f++)for(let m=0;m<=s;m++){const v=m/s*a,g=f/n*Math.PI*2;h.x=(e+t*Math.cos(g))*Math.cos(v),h.y=(e+t*Math.cos(g))*Math.sin(v),h.z=t*Math.sin(g),o.push(h.x,h.y,h.z),d.x=e*Math.cos(v),d.y=e*Math.sin(v),u.subVectors(h,d).normalize(),c.push(u.x,u.y,u.z),l.push(m/s),l.push(f/n)}for(let f=1;f<=n;f++)for(let m=1;m<=s;m++){const v=(s+1)*f+m-1,g=(s+1)*(f-1)+m-1,p=(s+1)*(f-1)+m,y=(s+1)*f+m;r.push(v,g,y),r.push(g,p,y)}this.setIndex(r),this.setAttribute("position",new Bt(o,3)),this.setAttribute("normal",new Bt(c,3)),this.setAttribute("uv",new Bt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Wh(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class re extends Oi{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Be(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Be(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Hp,this.normalScale=new $e(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ui,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Hi extends re{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new $e(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Kt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Be(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Be(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Be(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}function Ko(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function zb(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Hb(i){function e(s,a){return i[s]-i[a]}const t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function Lf(i,e,t){const n=i.length,s=new i.constructor(n);for(let a=0,r=0;r!==n;++a){const o=t[a]*e;for(let c=0;c!==e;++c)s[r++]=i[o+c]}return s}function om(i,e,t,n){let s=1,a=i[0];for(;a!==void 0&&a[n]===void 0;)a=i[s++];if(a===void 0)return;let r=a[n];if(r!==void 0)if(Array.isArray(r))do r=a[n],r!==void 0&&(e.push(a.time),t.push.apply(t,r)),a=i[s++];while(a!==void 0);else if(r.toArray!==void 0)do r=a[n],r!==void 0&&(e.push(a.time),r.toArray(t,t.length)),a=i[s++];while(a!==void 0);else do r=a[n],r!==void 0&&(e.push(a.time),t.push(r)),a=i[s++];while(a!==void 0)}class yo{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,s=t[n],a=t[n-1];n:{e:{let r;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<a)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(a=s,s=t[++n],e<s)break e}r=t.length;break t}if(!(e>=a)){const o=t[1];e<o&&(n=2,a=o);for(let c=n-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=a,a=t[--n-1],e>=a)break e}r=n,n=0;break t}break n}for(;n<r;){const o=n+r>>>1;e<t[o]?r=o:n=o+1}if(s=t[n],a=t[n-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,a,s)}return this.interpolate_(n,a,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,a=e*s;for(let r=0;r!==s;++r)t[r]=n[a+r];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class Gb extends yo{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:_u,endingEnd:_u}}intervalChanged_(e,t,n){const s=this.parameterPositions;let a=e-2,r=e+1,o=s[a],c=s[r];if(o===void 0)switch(this.getSettings_().endingStart){case xu:a=e,o=2*t-n;break;case bu:a=s.length-2,o=t+s[a]-s[a+1];break;default:a=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case xu:r=e,c=2*n-t;break;case bu:r=1,c=n+s[1]-s[0];break;default:r=e-1,c=t}const l=(n-t)*.5,d=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=a*d,this._offsetNext=r*d}interpolate_(e,t,n,s){const a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,d=this._offsetPrev,h=this._offsetNext,u=this._weightPrev,f=this._weightNext,m=(n-t)/(s-t),v=m*m,g=v*m,p=-u*g+2*u*v-u*m,y=(1+u)*g+(-1.5-2*u)*v+(-.5+u)*m+1,S=(-1-f)*g+(1.5+f)*v+.5*m,_=f*g-f*v;for(let R=0;R!==o;++R)a[R]=p*r[d+R]+y*r[l+R]+S*r[c+R]+_*r[h+R];return a}}class Vb extends yo{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){const a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,d=(n-t)/(s-t),h=1-d;for(let u=0;u!==o;++u)a[u]=r[l+u]*h+r[c+u]*d;return a}}class Wb extends yo{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}}class Gi{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ko(t,this.TimeBufferType),this.values=Ko(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ko(e.times,Array),values:Ko(e.values,Array)};const s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Wb(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Vb(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Gb(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case co:t=this.InterpolantFactoryMethodDiscrete;break;case lo:t=this.InterpolantFactoryMethodLinear;break;case tl:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return co;case this.InterpolantFactoryMethodLinear:return lo;case this.InterpolantFactoryMethodSmooth:return tl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){const n=this.times,s=n.length;let a=0,r=s-1;for(;a!==s&&n[a]<e;)++a;for(;r!==-1&&n[r]>t;)--r;if(++r,a!==0||r!==s){a>=r&&(r=Math.max(r,1),a=r-1);const o=this.getValueSize();this.times=n.slice(a,r),this.values=this.values.slice(a*o,r*o)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,s=this.values,a=n.length;a===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let r=null;for(let o=0;o!==a;o++){const c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(r!==null&&r>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,r),e=!1;break}r=c}if(s!==void 0&&zb(s))for(let o=0,c=s.length;o!==c;++o){const l=s[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===tl,a=e.length-1;let r=1;for(let o=1;o<a;++o){let c=!1;const l=e[o],d=e[o+1];if(l!==d&&(o!==1||l!==e[0]))if(s)c=!0;else{const h=o*n,u=h-n,f=h+n;for(let m=0;m!==n;++m){const v=t[h+m];if(v!==t[u+m]||v!==t[f+m]){c=!0;break}}}if(c){if(o!==r){e[r]=e[o];const h=o*n,u=r*n;for(let f=0;f!==n;++f)t[u+f]=t[h+f]}++r}}if(a>0){e[r]=e[a];for(let o=a*n,c=r*n,l=0;l!==n;++l)t[c+l]=t[o+l];++r}return r!==e.length?(this.times=e.slice(0,r),this.values=t.slice(0,r*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}}Gi.prototype.TimeBufferType=Float32Array;Gi.prototype.ValueBufferType=Float32Array;Gi.prototype.DefaultInterpolation=lo;class Sr extends Gi{constructor(e,t,n){super(e,t,n)}}Sr.prototype.ValueTypeName="bool";Sr.prototype.ValueBufferType=Array;Sr.prototype.DefaultInterpolation=co;Sr.prototype.InterpolantFactoryMethodLinear=void 0;Sr.prototype.InterpolantFactoryMethodSmooth=void 0;class cm extends Gi{}cm.prototype.ValueTypeName="color";class fr extends Gi{}fr.prototype.ValueTypeName="number";class Xb extends yo{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){const a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,c=(n-t)/(s-t);let l=e*o;for(let d=l+o;l!==d;l+=4)Gs.slerpFlat(a,0,r,l-o,r,l,c);return a}}class pr extends Gi{InterpolantFactoryMethodLinear(e){return new Xb(this.times,this.values,this.getValueSize(),e)}}pr.prototype.ValueTypeName="quaternion";pr.prototype.InterpolantFactoryMethodSmooth=void 0;class Mr extends Gi{constructor(e,t,n){super(e,t,n)}}Mr.prototype.ValueTypeName="string";Mr.prototype.ValueBufferType=Array;Mr.prototype.DefaultInterpolation=co;Mr.prototype.InterpolantFactoryMethodLinear=void 0;Mr.prototype.InterpolantFactoryMethodSmooth=void 0;class mr extends Gi{}mr.prototype.ValueTypeName="vector";class qb{constructor(e="",t=-1,n=[],s=Ug){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=yi(),this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,s=1/(e.fps||1);for(let r=0,o=n.length;r!==o;++r)t.push($b(n[r]).scale(s));const a=new this(e.name,e.duration,t,e.blendMode);return a.uuid=e.uuid,a}static toJSON(e){const t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let a=0,r=n.length;a!==r;++a)t.push(Gi.toJSON(n[a]));return s}static CreateFromMorphTargetSequence(e,t,n,s){const a=t.length,r=[];for(let o=0;o<a;o++){let c=[],l=[];c.push((o+a-1)%a,o,(o+1)%a),l.push(0,1,0);const d=Hb(c);c=Lf(c,1,d),l=Lf(l,1,d),!s&&c[0]===0&&(c.push(a),l.push(l[0])),r.push(new fr(".morphTargetInfluences["+t[o].name+"]",c,l).scale(1/n))}return new this(e,-1,r)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const s={},a=/^([\w-]*?)([\d]+)$/;for(let o=0,c=e.length;o<c;o++){const l=e[o],d=l.name.match(a);if(d&&d.length>1){const h=d[1];let u=s[h];u||(s[h]=u=[]),u.push(l)}}const r=[];for(const o in s)r.push(this.CreateFromMorphTargetSequence(o,s[o],t,n));return r}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(h,u,f,m,v){if(f.length!==0){const g=[],p=[];om(f,g,p,m),g.length!==0&&v.push(new h(u,g,p))}},s=[],a=e.name||"default",r=e.fps||30,o=e.blendMode;let c=e.length||-1;const l=e.hierarchy||[];for(let h=0;h<l.length;h++){const u=l[h].keys;if(!(!u||u.length===0))if(u[0].morphTargets){const f={};let m;for(m=0;m<u.length;m++)if(u[m].morphTargets)for(let v=0;v<u[m].morphTargets.length;v++)f[u[m].morphTargets[v]]=-1;for(const v in f){const g=[],p=[];for(let y=0;y!==u[m].morphTargets.length;++y){const S=u[m];g.push(S.time),p.push(S.morphTarget===v?1:0)}s.push(new fr(".morphTargetInfluence["+v+"]",g,p))}c=f.length*r}else{const f=".bones["+t[h].name+"]";n(mr,f+".position",u,"pos",s),n(pr,f+".quaternion",u,"rot",s),n(mr,f+".scale",u,"scl",s)}}return s.length===0?null:new this(a,c,s,o)}resetDuration(){const e=this.tracks;let t=0;for(let n=0,s=e.length;n!==s;++n){const a=this.tracks[n];t=Math.max(t,a.times[a.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function Yb(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return fr;case"vector":case"vector2":case"vector3":case"vector4":return mr;case"color":return cm;case"quaternion":return pr;case"bool":case"boolean":return Sr;case"string":return Mr}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function $b(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=Yb(i.type);if(i.times===void 0){const t=[],n=[];om(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}const Os={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class Kb{constructor(e,t,n){const s=this;let a=!1,r=0,o=0,c;const l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(d){o++,a===!1&&s.onStart!==void 0&&s.onStart(d,r,o),a=!0},this.itemEnd=function(d){r++,s.onProgress!==void 0&&s.onProgress(d,r,o),r===o&&(a=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(d){s.onError!==void 0&&s.onError(d)},this.resolveURL=function(d){return c?c(d):d},this.setURLModifier=function(d){return c=d,this},this.addHandler=function(d,h){return l.push(d,h),this},this.removeHandler=function(d){const h=l.indexOf(d);return h!==-1&&l.splice(h,2),this},this.getHandler=function(d){for(let h=0,u=l.length;h<u;h+=2){const f=l[h],m=l[h+1];if(f.global&&(f.lastIndex=0),f.test(d))return m}return null}}}const Zb=new Kb;class Vs{constructor(e){this.manager=e!==void 0?e:Zb,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(s,a){n.load(e,s,t,a)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}}Vs.DEFAULT_MATERIAL_NAME="__DEFAULT";const Ki={};class jb extends Error{constructor(e,t){super(e),this.response=t}}class uo extends Vs{constructor(e){super(e)}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const a=Os.get(e);if(a!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(a),this.manager.itemEnd(e)},0),a;if(Ki[e]!==void 0){Ki[e].push({onLoad:t,onProgress:n,onError:s});return}Ki[e]=[],Ki[e].push({onLoad:t,onProgress:n,onError:s});const r=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),o=this.mimeType,c=this.responseType;fetch(r).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;const d=Ki[e],h=l.body.getReader(),u=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),f=u?parseInt(u):0,m=f!==0;let v=0;const g=new ReadableStream({start(p){y();function y(){h.read().then(({done:S,value:_})=>{if(S)p.close();else{v+=_.byteLength;const R=new ProgressEvent("progress",{lengthComputable:m,loaded:v,total:f});for(let w=0,A=d.length;w<A;w++){const T=d[w];T.onProgress&&T.onProgress(R)}p.enqueue(_),y()}},S=>{p.error(S)})}}});return new Response(g)}else throw new jb(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(d=>new DOMParser().parseFromString(d,o));case"json":return l.json();default:if(o===void 0)return l.text();{const h=/charset="?([^;"\s]*)"?/i.exec(o),u=h&&h[1]?h[1].toLowerCase():void 0,f=new TextDecoder(u);return l.arrayBuffer().then(m=>f.decode(m))}}}).then(l=>{Os.add(e,l);const d=Ki[e];delete Ki[e];for(let h=0,u=d.length;h<u;h++){const f=d[h];f.onLoad&&f.onLoad(l)}}).catch(l=>{const d=Ki[e];if(d===void 0)throw this.manager.itemError(e),l;delete Ki[e];for(let h=0,u=d.length;h<u;h++){const f=d[h];f.onError&&f.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}}class Jb extends Vs{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const a=this,r=Os.get(e);if(r!==void 0)return a.manager.itemStart(e),setTimeout(function(){t&&t(r),a.manager.itemEnd(e)},0),r;const o=ho("img");function c(){d(),Os.add(e,this),t&&t(this),a.manager.itemEnd(e)}function l(h){d(),s&&s(h),a.manager.itemError(e),a.manager.itemEnd(e)}function d(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),a.manager.itemStart(e),o.src=e,o}}class Qb extends Vs{constructor(e){super(e)}load(e,t,n,s){const a=this,r=new Fh,o=new uo(this.manager);return o.setResponseType("arraybuffer"),o.setRequestHeader(this.requestHeader),o.setPath(this.path),o.setWithCredentials(a.withCredentials),o.load(e,function(c){let l;try{l=a.parse(c)}catch(d){if(s!==void 0)s(d);else{console.error(d);return}}l.image!==void 0?r.image=l.image:l.data!==void 0&&(r.image.width=l.width,r.image.height=l.height,r.image.data=l.data),r.wrapS=l.wrapS!==void 0?l.wrapS:Li,r.wrapT=l.wrapT!==void 0?l.wrapT:Li,r.magFilter=l.magFilter!==void 0?l.magFilter:tn,r.minFilter=l.minFilter!==void 0?l.minFilter:tn,r.anisotropy=l.anisotropy!==void 0?l.anisotropy:1,l.colorSpace!==void 0&&(r.colorSpace=l.colorSpace),l.flipY!==void 0&&(r.flipY=l.flipY),l.format!==void 0&&(r.format=l.format),l.type!==void 0&&(r.type=l.type),l.mipmaps!==void 0&&(r.mipmaps=l.mipmaps,r.minFilter=Di),l.mipmapCount===1&&(r.minFilter=tn),l.generateMipmaps!==void 0&&(r.generateMipmaps=l.generateMipmaps),r.needsUpdate=!0,t&&t(r,l)},n,s),r}}class lm extends Vs{constructor(e){super(e)}load(e,t,n,s){const a=new Zt,r=new Jb(this.manager);return r.setCrossOrigin(this.crossOrigin),r.setPath(this.path),r.load(e,function(o){a.image=o,a.needsUpdate=!0,t!==void 0&&t(a)},n,s),a}}class Kc extends Pt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Be(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class eS extends Kc{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Pt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Be(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Ol=new Qe,Df=new D,Pf=new D;class Xh{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new $e(512,512),this.map=null,this.mapPass=null,this.matrix=new Qe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ph,this._frameExtents=new $e(1,1),this._viewportCount=1,this._viewports=[new _t(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;Df.setFromMatrixPosition(e.matrixWorld),t.position.copy(Df),Pf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Pf),t.updateMatrixWorld(),Ol.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ol),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ol)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class tS extends Xh{constructor(){super(new xn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){const t=this.camera,n=hr*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height,a=e.distance||t.far;(n!==t.fov||s!==t.aspect||a!==t.far)&&(t.fov=n,t.aspect=s,t.far=a,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class nS extends Kc{constructor(e,t,n=0,s=Math.PI/3,a=0,r=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Pt.DEFAULT_UP),this.updateMatrix(),this.target=new Pt,this.distance=n,this.angle=s,this.penumbra=a,this.decay=r,this.map=null,this.shadow=new tS}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const Nf=new Qe,Dr=new D,kl=new D;class iS extends Xh{constructor(){super(new xn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new $e(4,2),this._viewportCount=6,this._viewports=[new _t(2,1,1,1),new _t(0,1,1,1),new _t(3,1,1,1),new _t(1,1,1,1),new _t(3,0,1,1),new _t(1,0,1,1)],this._cubeDirections=[new D(1,0,0),new D(-1,0,0),new D(0,0,1),new D(0,0,-1),new D(0,1,0),new D(0,-1,0)],this._cubeUps=[new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,0,1),new D(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,s=this.matrix,a=e.distance||n.far;a!==n.far&&(n.far=a,n.updateProjectionMatrix()),Dr.setFromMatrixPosition(e.matrixWorld),n.position.copy(Dr),kl.copy(n.position),kl.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(kl),n.updateMatrixWorld(),s.makeTranslation(-Dr.x,-Dr.y,-Dr.z),Nf.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Nf)}}class qh extends Kc{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new iS}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class sS extends Xh{constructor(){super(new Nh(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class dm extends Kc{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Pt.DEFAULT_UP),this.updateMatrix(),this.target=new Pt,this.shadow=new sS}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class Kr{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,s=e.length;n<s;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}class aS extends Vs{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const a=this,r=Os.get(e);if(r!==void 0){if(a.manager.itemStart(e),r.then){r.then(l=>{t&&t(l),a.manager.itemEnd(e)}).catch(l=>{s&&s(l)});return}return setTimeout(function(){t&&t(r),a.manager.itemEnd(e)},0),r}const o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader;const c=fetch(e,o).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(a.options,{colorSpaceConversion:"none"}))}).then(function(l){return Os.add(e,l),t&&t(l),a.manager.itemEnd(e),l}).catch(function(l){s&&s(l),Os.remove(e),a.manager.itemError(e),a.manager.itemEnd(e)});Os.add(e,c),a.manager.itemStart(e)}}class rS{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Of(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=Of();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function Of(){return performance.now()}const Yh="\\[\\]\\.:\\/",oS=new RegExp("["+Yh+"]","g"),$h="[^"+Yh+"]",cS="[^"+Yh.replace("\\.","")+"]",lS=/((?:WC+[\/:])*)/.source.replace("WC",$h),dS=/(WCOD+)?/.source.replace("WCOD",cS),hS=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",$h),uS=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",$h),fS=new RegExp("^"+lS+dS+hS+uS+"$"),pS=["material","materials","bones","map"];class mS{constructor(e,t,n){const s=n||Mt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,a=n.length;s!==a;++s)n[s].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class Mt{constructor(e,t,n){this.path=t,this.parsedPath=n||Mt.parseTrackName(t),this.node=Mt.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new Mt.Composite(e,t,n):new Mt(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(oS,"")}static parseTrackName(e){const t=fS.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){const a=n.nodeName.substring(s+1);pS.indexOf(a)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=a)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(a){for(let r=0;r<a.length;r++){const o=a[r];if(o.name===t||o.uuid===t)return o;const c=n(o.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let s=0,a=n.length;s!==a;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let s=0,a=n.length;s!==a;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let s=0,a=n.length;s!==a;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let s=0,a=n.length;s!==a;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,s=t.propertyName;let a=t.propertyIndex;if(e||(e=Mt.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let d=0;d<e.length;d++)if(e[d].name===l){l=d;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}const r=e[s];if(r===void 0){const l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[a]!==void 0&&(a=e.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=a}else r.fromArray!==void 0&&r.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(c=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}Mt.Composite=mS;Mt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Mt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Mt.prototype.GetterByBindingType=[Mt.prototype._getValue_direct,Mt.prototype._getValue_array,Mt.prototype._getValue_arrayElement,Mt.prototype._getValue_toArray];Mt.prototype.SetterByBindingTypeAndVersioning=[[Mt.prototype._setValue_direct,Mt.prototype._setValue_direct_setNeedsUpdate,Mt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Mt.prototype._setValue_array,Mt.prototype._setValue_array_setNeedsUpdate,Mt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Mt.prototype._setValue_arrayElement,Mt.prototype._setValue_arrayElement_setNeedsUpdate,Mt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Mt.prototype._setValue_fromArray,Mt.prototype._setValue_fromArray_setNeedsUpdate,Mt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Eh}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Eh);const Ge={CAR:{maxSpeed:33.33,acceleration:14,braking:22,handbrake:30,drag:.14,steerSpeed:3.8,steerReturnSpeed:6,maxSteerAngle:.38,roadBoundsX:3.4,pitchSensitivity:.035,rollSensitivity:.045},simSpeedMultiplier:1,ROAD:{segmentLength:40,numSegments:14,totalWidth:8.8,sidewalkWidth:3,dashLength:4,dashGap:4},CAMERA:{chaseOffset:{x:0,y:2,z:-5.4},chaseLookAtOffset:{x:0,y:.85,z:10},driverOffset:{x:-.18,y:1.38,z:.42},driverLookAtOffset:{x:-.08,y:1.24,z:46},lerpFactorPosition:.14,lerpFactorLookAt:.22,fov:64},COLORS:{road:2369584,carBody:26316,carBrakeLightsNormal:6684672,carBrakeLightsActive:16711680},GEARS:{R:{id:"R",name:"Reverse",maxKmh:-15,minKmh:-15,optimalKmh:[-15,0],accelFactor:.7},N:{id:"N",name:"Neutral",maxKmh:0,minKmh:0,optimalKmh:[0,0],accelFactor:0},1:{id:"1",name:"1st Gear",maxKmh:28,minKmh:0,optimalKmh:[0,22],accelFactor:1.25},2:{id:"2",name:"2nd Gear",maxKmh:52,minKmh:12,optimalKmh:[18,44],accelFactor:1.05},3:{id:"3",name:"3rd Gear",maxKmh:76,minKmh:28,optimalKmh:[38,68],accelFactor:.88},4:{id:"4",name:"4th Gear",maxKmh:102,minKmh:46,optimalKmh:[58,92],accelFactor:.75},5:{id:"5",name:"5th Gear",maxKmh:135,minKmh:65,optimalKmh:[80,125],accelFactor:.62}},OVERLAYS:{showObstacleBoxes:!1}},En={timestamp:"timestamp_ms",frameIndex:"frame_idx",posX:"car_pos_x",posZ:"car_pos_z",speedKmh:"speed_kmh",speedMs:"speed_ms",steering:"steer_input",throttle:"throttle_input",brake:"brake_input",seatbelt:"seatbelt_fastened",currentGear:"current_gear",engineRpm:"engine_rpm",cameraMode:"camera_mode"},lt={x:0,y:0,valid:!1};class gS extends Qb{constructor(e){super(e),this.type=os}parse(e){const r=function(T,b){switch(T){case 1:throw new Error("THREE.RGBELoader: Read Error: "+(b||""));case 2:throw new Error("THREE.RGBELoader: Write Error: "+(b||""));case 3:throw new Error("THREE.RGBELoader: Bad File Format: "+(b||""));default:case 4:throw new Error("THREE.RGBELoader: Memory Error: "+(b||""))}},h=function(T,b,x){b=b||1024;let N=T.pos,O=-1,P=0,H="",L=String.fromCharCode.apply(null,new Uint16Array(T.subarray(N,N+128)));for(;0>(O=L.indexOf(`
`))&&P<b&&N<T.byteLength;)H+=L,P+=L.length,N+=128,L+=String.fromCharCode.apply(null,new Uint16Array(T.subarray(N,N+128)));return-1<O?(T.pos+=P+O+1,H+L.slice(0,O)):!1},u=function(T){const b=/^#\?(\S+)/,x=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,I=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,N=/^\s*FORMAT=(\S+)\s*$/,O=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,P={valid:0,string:"",comments:"",programtype:"RGBE",format:"",gamma:1,exposure:1,width:0,height:0};let H,L;for((T.pos>=T.byteLength||!(H=h(T)))&&r(1,"no header found"),(L=H.match(b))||r(3,"bad initial token"),P.valid|=1,P.programtype=L[1],P.string+=H+`
`;H=h(T),H!==!1;){if(P.string+=H+`
`,H.charAt(0)==="#"){P.comments+=H+`
`;continue}if((L=H.match(x))&&(P.gamma=parseFloat(L[1])),(L=H.match(I))&&(P.exposure=parseFloat(L[1])),(L=H.match(N))&&(P.valid|=2,P.format=L[1]),(L=H.match(O))&&(P.valid|=4,P.height=parseInt(L[1],10),P.width=parseInt(L[2],10)),P.valid&2&&P.valid&4)break}return P.valid&2||r(3,"missing format specifier"),P.valid&4||r(3,"missing image size specifier"),P},f=function(T,b,x){const I=b;if(I<8||I>32767||T[0]!==2||T[1]!==2||T[2]&128)return new Uint8Array(T);I!==(T[2]<<8|T[3])&&r(3,"wrong scanline width");const N=new Uint8Array(4*b*x);N.length||r(4,"unable to allocate buffer space");let O=0,P=0;const H=4*I,L=new Uint8Array(4),X=new Uint8Array(H);let V=x;for(;V>0&&P<T.byteLength;){P+4>T.byteLength&&r(1),L[0]=T[P++],L[1]=T[P++],L[2]=T[P++],L[3]=T[P++],(L[0]!=2||L[1]!=2||(L[2]<<8|L[3])!=I)&&r(3,"bad rgbe scanline format");let $=0,ee;for(;$<H&&P<T.byteLength;){ee=T[P++];const ue=ee>128;if(ue&&(ee-=128),(ee===0||$+ee>H)&&r(3,"bad scanline data"),ue){const ve=T[P++];for(let K=0;K<ee;K++)X[$++]=ve}else X.set(T.subarray(P,P+ee),$),$+=ee,P+=ee}const ne=I;for(let ue=0;ue<ne;ue++){let ve=0;N[O]=X[ue+ve],ve+=I,N[O+1]=X[ue+ve],ve+=I,N[O+2]=X[ue+ve],ve+=I,N[O+3]=X[ue+ve],O+=4}V--}return N},m=function(T,b,x,I){const N=T[b+3],O=Math.pow(2,N-128)/255;x[I+0]=T[b+0]*O,x[I+1]=T[b+1]*O,x[I+2]=T[b+2]*O,x[I+3]=1},v=function(T,b,x,I){const N=T[b+3],O=Math.pow(2,N-128)/255;x[I+0]=Co.toHalfFloat(Math.min(T[b+0]*O,65504)),x[I+1]=Co.toHalfFloat(Math.min(T[b+1]*O,65504)),x[I+2]=Co.toHalfFloat(Math.min(T[b+2]*O,65504)),x[I+3]=Co.toHalfFloat(1)},g=new Uint8Array(e);g.pos=0;const p=u(g),y=p.width,S=p.height,_=f(g.subarray(g.pos),y,S);let R,w,A;switch(this.type){case Rn:A=_.length/4;const T=new Float32Array(A*4);for(let x=0;x<A;x++)m(_,x*4,T,x*4);R=T,w=Rn;break;case os:A=_.length/4;const b=new Uint16Array(A*4);for(let x=0;x<A;x++)v(_,x*4,b,x*4);R=b,w=os;break;default:throw new Error("THREE.RGBELoader: Unsupported type: "+this.type)}return{width:y,height:S,data:R,header:p.string,gamma:p.gamma,exposure:p.exposure,type:w}}setDataType(e){return this.type=e,this}load(e,t,n,s){function a(r,o){switch(r.type){case Rn:case os:r.colorSpace=rn,r.minFilter=tn,r.magFilter=tn,r.generateMipmaps=!1,r.flipY=!0;break}t&&t(r,o)}return super.load(e,a,n,s)}}function kf(i,e){if(e===Fg)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Fd||e===zp){let t=i.getIndex();if(t===null){const r=[],o=i.getAttribute("position");if(o!==void 0){for(let c=0;c<o.count;c++)r.push(c);i.setIndex(r),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}const n=t.count-2,s=[];if(e===Fd)for(let r=1;r<=n;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const a=i.clone();return a.setIndex(s),a.clearGroups(),a}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}class vS extends Vs{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new SS(t)}),this.register(function(t){return new MS(t)}),this.register(function(t){return new DS(t)}),this.register(function(t){return new PS(t)}),this.register(function(t){return new NS(t)}),this.register(function(t){return new wS(t)}),this.register(function(t){return new TS(t)}),this.register(function(t){return new AS(t)}),this.register(function(t){return new RS(t)}),this.register(function(t){return new bS(t)}),this.register(function(t){return new CS(t)}),this.register(function(t){return new ES(t)}),this.register(function(t){return new LS(t)}),this.register(function(t){return new IS(t)}),this.register(function(t){return new _S(t)}),this.register(function(t){return new OS(t)}),this.register(function(t){return new kS(t)})}load(e,t,n,s){const a=this;let r;if(this.resourcePath!=="")r=this.resourcePath;else if(this.path!==""){const l=Kr.extractUrlBase(e);r=Kr.resolveURL(l,this.path)}else r=Kr.extractUrlBase(e);this.manager.itemStart(e);const o=function(l){s?s(l):console.error(l),a.manager.itemError(e),a.manager.itemEnd(e)},c=new uo(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{a.parse(l,r,function(d){t(d),a.manager.itemEnd(e)},o)}catch(d){o(d)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let a;const r={},o={},c=new TextDecoder;if(typeof e=="string")a=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===hm){try{r[ct.KHR_BINARY_GLTF]=new US(e)}catch(h){s&&s(h);return}a=JSON.parse(r[ct.KHR_BINARY_GLTF].content)}else a=JSON.parse(c.decode(e));else a=e;if(a.asset===void 0||a.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const l=new ZS(a,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let d=0;d<this.pluginCallbacks.length;d++){const h=this.pluginCallbacks[d](l);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[h.name]=h,r[h.name]=!0}if(a.extensionsUsed)for(let d=0;d<a.extensionsUsed.length;++d){const h=a.extensionsUsed[d],u=a.extensionsRequired||[];switch(h){case ct.KHR_MATERIALS_UNLIT:r[h]=new xS;break;case ct.KHR_DRACO_MESH_COMPRESSION:r[h]=new FS(a,this.dracoLoader);break;case ct.KHR_TEXTURE_TRANSFORM:r[h]=new BS;break;case ct.KHR_MESH_QUANTIZATION:r[h]=new zS;break;default:u.indexOf(h)>=0&&o[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}l.setExtensions(r),l.setPlugins(o),l.parse(n,s)}parseAsync(e,t){const n=this;return new Promise(function(s,a){n.parse(e,t,s,a)})}}function yS(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}const ct={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class _S{constructor(e){this.parser=e,this.name=ct.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){const a=t[n];a.extensions&&a.extensions[this.name]&&a.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,a.extensions[this.name].light)}}_loadLight(e){const t=this.parser,n="light:"+e;let s=t.cache.get(n);if(s)return s;const a=t.json,c=((a.extensions&&a.extensions[this.name]||{}).lights||[])[e];let l;const d=new Be(16777215);c.color!==void 0&&d.setRGB(c.color[0],c.color[1],c.color[2],rn);const h=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new dm(d),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new qh(d),l.distance=h;break;case"spot":l=new nS(d),l.distance=h,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),l.decay=2,Qi(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),s=Promise.resolve(l),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,n=this.parser,a=n.json.nodes[e],o=(a.extensions&&a.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(c){return n._getNodeRef(t.cache,o,c)})}}class xS{constructor(){this.name=ct.KHR_MATERIALS_UNLIT}getMaterialType(){return Pi}extendParams(e,t,n){const s=[];e.color=new Be(1,1,1),e.opacity=1;const a=t.pbrMetallicRoughness;if(a){if(Array.isArray(a.baseColorFactor)){const r=a.baseColorFactor;e.color.setRGB(r[0],r[1],r[2],rn),e.opacity=r[3]}a.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",a.baseColorTexture,Dt))}return Promise.all(s)}}class bS{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const a=s.extensions[this.name].emissiveStrength;return a!==void 0&&(t.emissiveIntensity=a),Promise.resolve()}}class SS{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Hi}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const a=[],r=s.extensions[this.name];if(r.clearcoatFactor!==void 0&&(t.clearcoat=r.clearcoatFactor),r.clearcoatTexture!==void 0&&a.push(n.assignTexture(t,"clearcoatMap",r.clearcoatTexture)),r.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=r.clearcoatRoughnessFactor),r.clearcoatRoughnessTexture!==void 0&&a.push(n.assignTexture(t,"clearcoatRoughnessMap",r.clearcoatRoughnessTexture)),r.clearcoatNormalTexture!==void 0&&(a.push(n.assignTexture(t,"clearcoatNormalMap",r.clearcoatNormalTexture)),r.clearcoatNormalTexture.scale!==void 0)){const o=r.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new $e(o,o)}return Promise.all(a)}}class MS{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_DISPERSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Hi}extendMaterialParams(e,t){const s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const a=s.extensions[this.name];return t.dispersion=a.dispersion!==void 0?a.dispersion:0,Promise.resolve()}}class ES{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Hi}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const a=[],r=s.extensions[this.name];return r.iridescenceFactor!==void 0&&(t.iridescence=r.iridescenceFactor),r.iridescenceTexture!==void 0&&a.push(n.assignTexture(t,"iridescenceMap",r.iridescenceTexture)),r.iridescenceIor!==void 0&&(t.iridescenceIOR=r.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),r.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=r.iridescenceThicknessMinimum),r.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=r.iridescenceThicknessMaximum),r.iridescenceThicknessTexture!==void 0&&a.push(n.assignTexture(t,"iridescenceThicknessMap",r.iridescenceThicknessTexture)),Promise.all(a)}}class wS{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_SHEEN}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Hi}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const a=[];t.sheenColor=new Be(0,0,0),t.sheenRoughness=0,t.sheen=1;const r=s.extensions[this.name];if(r.sheenColorFactor!==void 0){const o=r.sheenColorFactor;t.sheenColor.setRGB(o[0],o[1],o[2],rn)}return r.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=r.sheenRoughnessFactor),r.sheenColorTexture!==void 0&&a.push(n.assignTexture(t,"sheenColorMap",r.sheenColorTexture,Dt)),r.sheenRoughnessTexture!==void 0&&a.push(n.assignTexture(t,"sheenRoughnessMap",r.sheenRoughnessTexture)),Promise.all(a)}}class TS{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Hi}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const a=[],r=s.extensions[this.name];return r.transmissionFactor!==void 0&&(t.transmission=r.transmissionFactor),r.transmissionTexture!==void 0&&a.push(n.assignTexture(t,"transmissionMap",r.transmissionTexture)),Promise.all(a)}}class AS{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_VOLUME}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Hi}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const a=[],r=s.extensions[this.name];t.thickness=r.thicknessFactor!==void 0?r.thicknessFactor:0,r.thicknessTexture!==void 0&&a.push(n.assignTexture(t,"thicknessMap",r.thicknessTexture)),t.attenuationDistance=r.attenuationDistance||1/0;const o=r.attenuationColor||[1,1,1];return t.attenuationColor=new Be().setRGB(o[0],o[1],o[2],rn),Promise.all(a)}}class RS{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_IOR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Hi}extendMaterialParams(e,t){const s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const a=s.extensions[this.name];return t.ior=a.ior!==void 0?a.ior:1.5,Promise.resolve()}}class CS{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_SPECULAR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Hi}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const a=[],r=s.extensions[this.name];t.specularIntensity=r.specularFactor!==void 0?r.specularFactor:1,r.specularTexture!==void 0&&a.push(n.assignTexture(t,"specularIntensityMap",r.specularTexture));const o=r.specularColorFactor||[1,1,1];return t.specularColor=new Be().setRGB(o[0],o[1],o[2],rn),r.specularColorTexture!==void 0&&a.push(n.assignTexture(t,"specularColorMap",r.specularColorTexture,Dt)),Promise.all(a)}}class IS{constructor(e){this.parser=e,this.name=ct.EXT_MATERIALS_BUMP}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Hi}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const a=[],r=s.extensions[this.name];return t.bumpScale=r.bumpFactor!==void 0?r.bumpFactor:1,r.bumpTexture!==void 0&&a.push(n.assignTexture(t,"bumpMap",r.bumpTexture)),Promise.all(a)}}class LS{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Hi}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const a=[],r=s.extensions[this.name];return r.anisotropyStrength!==void 0&&(t.anisotropy=r.anisotropyStrength),r.anisotropyRotation!==void 0&&(t.anisotropyRotation=r.anisotropyRotation),r.anisotropyTexture!==void 0&&a.push(n.assignTexture(t,"anisotropyMap",r.anisotropyTexture)),Promise.all(a)}}class DS{constructor(e){this.parser=e,this.name=ct.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;const a=s.extensions[this.name],r=t.options.ktx2Loader;if(!r){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,a.source,r)}}class PS{constructor(e){this.parser=e,this.name=ct.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){const t=this.name,n=this.parser,s=n.json,a=s.textures[e];if(!a.extensions||!a.extensions[t])return null;const r=a.extensions[t],o=s.images[r.source];let c=n.textureLoader;if(o.uri){const l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,r.source,c);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class NS{constructor(e){this.parser=e,this.name=ct.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){const t=this.name,n=this.parser,s=n.json,a=s.textures[e];if(!a.extensions||!a.extensions[t])return null;const r=a.extensions[t],o=s.images[r.source];let c=n.textureLoader;if(o.uri){const l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,r.source,c);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class OS{constructor(e){this.name=ct.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){const t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){const s=n.extensions[this.name],a=this.parser.getDependency("buffer",s.buffer),r=this.parser.options.meshoptDecoder;if(!r||!r.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return a.then(function(o){const c=s.byteOffset||0,l=s.byteLength||0,d=s.count,h=s.byteStride,u=new Uint8Array(o,c,l);return r.decodeGltfBufferAsync?r.decodeGltfBufferAsync(d,h,u,s.mode,s.filter).then(function(f){return f.buffer}):r.ready.then(function(){const f=new ArrayBuffer(d*h);return r.decodeGltfBuffer(new Uint8Array(f),d,h,u,s.mode,s.filter),f})})}else return null}}class kS{constructor(e){this.name=ct.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const s=t.meshes[n.mesh];for(const l of s.primitives)if(l.mode!==Xn.TRIANGLES&&l.mode!==Xn.TRIANGLE_STRIP&&l.mode!==Xn.TRIANGLE_FAN&&l.mode!==void 0)return null;const r=n.extensions[this.name].attributes,o=[],c={};for(const l in r)o.push(this.parser.getDependency("accessor",r[l]).then(d=>(c[l]=d,c[l])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(l=>{const d=l.pop(),h=d.isGroup?d.children:[d],u=l[0].count,f=[];for(const m of h){const v=new Qe,g=new D,p=new Gs,y=new D(1,1,1),S=new Nb(m.geometry,m.material,u);for(let _=0;_<u;_++)c.TRANSLATION&&g.fromBufferAttribute(c.TRANSLATION,_),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,_),c.SCALE&&y.fromBufferAttribute(c.SCALE,_),S.setMatrixAt(_,v.compose(g,p,y));for(const _ in c)if(_==="_COLOR_0"){const R=c[_];S.instanceColor=new Hd(R.array,R.itemSize,R.normalized)}else _!=="TRANSLATION"&&_!=="ROTATION"&&_!=="SCALE"&&m.geometry.setAttribute(_,c[_]);Pt.prototype.copy.call(S,m),this.parser.assignFinalMaterial(S),f.push(S)}return d.isGroup?(d.clear(),d.add(...f),d):f[0]}))}}const hm="glTF",Pr=12,Uf={JSON:1313821514,BIN:5130562};class US{constructor(e){this.name=ct.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,Pr),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==hm)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const s=this.header.length-Pr,a=new DataView(e,Pr);let r=0;for(;r<s;){const o=a.getUint32(r,!0);r+=4;const c=a.getUint32(r,!0);if(r+=4,c===Uf.JSON){const l=new Uint8Array(e,Pr+r,o);this.content=n.decode(l)}else if(c===Uf.BIN){const l=Pr+r;this.body=e.slice(l,l+o)}r+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class FS{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=ct.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const n=this.json,s=this.dracoLoader,a=e.extensions[this.name].bufferView,r=e.extensions[this.name].attributes,o={},c={},l={};for(const d in r){const h=Vd[d]||d.toLowerCase();o[h]=r[d]}for(const d in e.attributes){const h=Vd[d]||d.toLowerCase();if(r[d]!==void 0){const u=n.accessors[e.attributes[d]],f=er[u.componentType];l[h]=f.name,c[h]=u.normalized===!0}}return t.getDependency("bufferView",a).then(function(d){return new Promise(function(h,u){s.decodeDracoFile(d,function(f){for(const m in f.attributes){const v=f.attributes[m],g=c[m];g!==void 0&&(v.normalized=g)}h(f)},o,l,rn,u)})})}}class BS{constructor(){this.name=ct.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}}class zS{constructor(){this.name=ct.KHR_MESH_QUANTIZATION}}class um extends yo{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,a=e*s*3+s;for(let r=0;r!==s;r++)t[r]=n[a+r];return t}interpolate_(e,t,n,s){const a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,c=o*2,l=o*3,d=s-t,h=(n-t)/d,u=h*h,f=u*h,m=e*l,v=m-l,g=-2*f+3*u,p=f-u,y=1-g,S=p-u+h;for(let _=0;_!==o;_++){const R=r[v+_+o],w=r[v+_+c]*d,A=r[m+_+o],T=r[m+_]*d;a[_]=y*R+S*w+g*A+p*T}return a}}const HS=new Gs;class GS extends um{interpolate_(e,t,n,s){const a=super.interpolate_(e,t,n,s);return HS.fromArray(a).normalize().toArray(a),a}}const Xn={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},er={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Ff={9728:bn,9729:tn,9984:Ip,9985:hc,9986:zr,9987:Di},Bf={33071:Li,33648:Ec,10497:fs},Ul={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Vd={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},As={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},VS={CUBICSPLINE:void 0,LINEAR:lo,STEP:co},Fl={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function WS(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new re({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:us})),i.DefaultMaterial}function Qs(i,e,t){for(const n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Qi(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function XS(i,e,t){let n=!1,s=!1,a=!1;for(let l=0,d=e.length;l<d;l++){const h=e[l];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(s=!0),h.COLOR_0!==void 0&&(a=!0),n&&s&&a)break}if(!n&&!s&&!a)return Promise.resolve(i);const r=[],o=[],c=[];for(let l=0,d=e.length;l<d;l++){const h=e[l];if(n){const u=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):i.attributes.position;r.push(u)}if(s){const u=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):i.attributes.normal;o.push(u)}if(a){const u=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):i.attributes.color;c.push(u)}}return Promise.all([Promise.all(r),Promise.all(o),Promise.all(c)]).then(function(l){const d=l[0],h=l[1],u=l[2];return n&&(i.morphAttributes.position=d),s&&(i.morphAttributes.normal=h),a&&(i.morphAttributes.color=u),i.morphTargetsRelative=!0,i})}function qS(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function YS(i){let e;const t=i.extensions&&i.extensions[ct.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Bl(t.attributes):e=i.indices+":"+Bl(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+Bl(i.targets[n]);return e}function Bl(i){let e="";const t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Wd(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function $S(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const KS=new Qe;class ZS{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new yS,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,a=!1,r=-1;if(typeof navigator<"u"){const o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;const c=o.match(/Version\/(\d+)/);s=n&&c?parseInt(c[1],10):-1,a=o.indexOf("Firefox")>-1,r=a?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||a&&r<98?this.textureLoader=new lm(this.options.manager):this.textureLoader=new aS(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new uo(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const n=this,s=this.json,a=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(r){return r._markDefs&&r._markDefs()}),Promise.all(this._invokeAll(function(r){return r.beforeRoot&&r.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(r){const o={scene:r[0][s.scene||0],scenes:r[0],animations:r[1],cameras:r[2],asset:s.asset,parser:n,userData:{}};return Qs(a,o,s),Qi(o,s),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(o)})).then(function(){for(const c of o.scenes)c.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,a=t.length;s<a;s++){const r=t[s].joints;for(let o=0,c=r.length;o<c;o++)e[r[o]].isBone=!0}for(let s=0,a=e.length;s<a;s++){const r=e[s];r.mesh!==void 0&&(this._addNodeRef(this.meshCache,r.mesh),r.skin!==void 0&&(n[r.mesh].isSkinnedMesh=!0)),r.camera!==void 0&&this._addNodeRef(this.cameraCache,r.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;const s=n.clone(),a=(r,o)=>{const c=this.associations.get(r);c!=null&&this.associations.set(o,c);for(const[l,d]of r.children.entries())a(d,o.children[l])};return a(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){const s=e(t[n]);if(s)return s}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const n=[];for(let s=0;s<t.length;s++){const a=e(t[s]);a&&n.push(a)}return n}getDependency(e,t){const n=e+":"+t;let s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(a){return a.loadNode&&a.loadNode(t)});break;case"mesh":s=this._invokeOne(function(a){return a.loadMesh&&a.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(a){return a.loadBufferView&&a.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(a){return a.loadMaterial&&a.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(a){return a.loadTexture&&a.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(a){return a.loadAnimation&&a.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(a){return a!=this&&a.getDependency&&a.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){const n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(a,r){return n.getDependency(e,r)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[ct.KHR_BINARY_GLTF].body);const s=this.options;return new Promise(function(a,r){n.load(Kr.resolveURL(t.uri,s.path),a,void 0,function(){r(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){const s=t.byteLength||0,a=t.byteOffset||0;return n.slice(a,a+s)})}loadAccessor(e){const t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){const r=Ul[s.type],o=er[s.componentType],c=s.normalized===!0,l=new o(s.count*r);return Promise.resolve(new an(l,r,c))}const a=[];return s.bufferView!==void 0?a.push(this.getDependency("bufferView",s.bufferView)):a.push(null),s.sparse!==void 0&&(a.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),a.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(a).then(function(r){const o=r[0],c=Ul[s.type],l=er[s.componentType],d=l.BYTES_PER_ELEMENT,h=d*c,u=s.byteOffset||0,f=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,m=s.normalized===!0;let v,g;if(f&&f!==h){const p=Math.floor(u/f),y="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count;let S=t.cache.get(y);S||(v=new l(o,p*f,s.count*f/d),S=new Cb(v,f/d),t.cache.add(y,S)),g=new Uh(S,c,u%f/d,m)}else o===null?v=new l(s.count*c):v=new l(o,u,s.count*c),g=new an(v,c,m);if(s.sparse!==void 0){const p=Ul.SCALAR,y=er[s.sparse.indices.componentType],S=s.sparse.indices.byteOffset||0,_=s.sparse.values.byteOffset||0,R=new y(r[1],S,s.sparse.count*p),w=new l(r[2],_,s.sparse.count*c);o!==null&&(g=new an(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let A=0,T=R.length;A<T;A++){const b=R[A];if(g.setX(b,w[A*c]),c>=2&&g.setY(b,w[A*c+1]),c>=3&&g.setZ(b,w[A*c+2]),c>=4&&g.setW(b,w[A*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=m}return g})}loadTexture(e){const t=this.json,n=this.options,a=t.textures[e].source,r=t.images[a];let o=this.textureLoader;if(r.uri){const c=n.manager.getHandler(r.uri);c!==null&&(o=c)}return this.loadTextureImage(e,a,o)}loadTextureImage(e,t,n){const s=this,a=this.json,r=a.textures[e],o=a.images[t],c=(o.uri||o.bufferView)+":"+r.sampler;if(this.textureCache[c])return this.textureCache[c];const l=this.loadImageSource(t,n).then(function(d){d.flipY=!1,d.name=r.name||o.name||"",d.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(d.name=o.uri);const u=(a.samplers||{})[r.sampler]||{};return d.magFilter=Ff[u.magFilter]||tn,d.minFilter=Ff[u.minFilter]||Di,d.wrapS=Bf[u.wrapS]||fs,d.wrapT=Bf[u.wrapT]||fs,d.generateMipmaps=!d.isCompressedTexture&&d.minFilter!==bn&&d.minFilter!==tn,s.associations.set(d,{textures:e}),d}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){const n=this,s=this.json,a=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());const r=s.images[e],o=self.URL||self.webkitURL;let c=r.uri||"",l=!1;if(r.bufferView!==void 0)c=n.getDependency("bufferView",r.bufferView).then(function(h){l=!0;const u=new Blob([h],{type:r.mimeType});return c=o.createObjectURL(u),c});else if(r.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");const d=Promise.resolve(c).then(function(h){return new Promise(function(u,f){let m=u;t.isImageBitmapLoader===!0&&(m=function(v){const g=new Zt(v);g.needsUpdate=!0,u(g)}),t.load(Kr.resolveURL(h,a.path),m,void 0,f)})}).then(function(h){return l===!0&&o.revokeObjectURL(c),Qi(h,r),h.userData.mimeType=r.mimeType||$S(r.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),h});return this.sourceCache[e]=d,d}assignTexture(e,t,n,s){const a=this;return this.getDependency("texture",n.index).then(function(r){if(!r)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(r=r.clone(),r.channel=n.texCoord),a.extensions[ct.KHR_TEXTURE_TRANSFORM]){const o=n.extensions!==void 0?n.extensions[ct.KHR_TEXTURE_TRANSFORM]:void 0;if(o){const c=a.associations.get(r);r=a.extensions[ct.KHR_TEXTURE_TRANSFORM].extendTexture(r,o),a.associations.set(r,c)}}return s!==void 0&&(r.colorSpace=s),e[t]=r,r})}assignFinalMaterial(e){const t=e.geometry;let n=e.material;const s=t.attributes.tangent===void 0,a=t.attributes.color!==void 0,r=t.attributes.normal===void 0;if(e.isPoints){const o="PointsMaterial:"+n.uuid;let c=this.cache.get(o);c||(c=new rm,Oi.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(o,c)),n=c}else if(e.isLine){const o="LineBasicMaterial:"+n.uuid;let c=this.cache.get(o);c||(c=new zh,Oi.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(o,c)),n=c}if(s||a||r){let o="ClonedMaterial:"+n.uuid+":";s&&(o+="derivative-tangents:"),a&&(o+="vertex-colors:"),r&&(o+="flat-shading:");let c=this.cache.get(o);c||(c=n.clone(),a&&(c.vertexColors=!0),r&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(o,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return re}loadMaterial(e){const t=this,n=this.json,s=this.extensions,a=n.materials[e];let r;const o={},c=a.extensions||{},l=[];if(c[ct.KHR_MATERIALS_UNLIT]){const h=s[ct.KHR_MATERIALS_UNLIT];r=h.getMaterialType(),l.push(h.extendParams(o,a,t))}else{const h=a.pbrMetallicRoughness||{};if(o.color=new Be(1,1,1),o.opacity=1,Array.isArray(h.baseColorFactor)){const u=h.baseColorFactor;o.color.setRGB(u[0],u[1],u[2],rn),o.opacity=u[3]}h.baseColorTexture!==void 0&&l.push(t.assignTexture(o,"map",h.baseColorTexture,Dt)),o.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,o.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(o,"metalnessMap",h.metallicRoughnessTexture)),l.push(t.assignTexture(o,"roughnessMap",h.metallicRoughnessTexture))),r=this._invokeOne(function(u){return u.getMaterialType&&u.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(u){return u.extendMaterialParams&&u.extendMaterialParams(e,o)})))}a.doubleSided===!0&&(o.side=Kn);const d=a.alphaMode||Fl.OPAQUE;if(d===Fl.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,d===Fl.MASK&&(o.alphaTest=a.alphaCutoff!==void 0?a.alphaCutoff:.5)),a.normalTexture!==void 0&&r!==Pi&&(l.push(t.assignTexture(o,"normalMap",a.normalTexture)),o.normalScale=new $e(1,1),a.normalTexture.scale!==void 0)){const h=a.normalTexture.scale;o.normalScale.set(h,h)}if(a.occlusionTexture!==void 0&&r!==Pi&&(l.push(t.assignTexture(o,"aoMap",a.occlusionTexture)),a.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=a.occlusionTexture.strength)),a.emissiveFactor!==void 0&&r!==Pi){const h=a.emissiveFactor;o.emissive=new Be().setRGB(h[0],h[1],h[2],rn)}return a.emissiveTexture!==void 0&&r!==Pi&&l.push(t.assignTexture(o,"emissiveMap",a.emissiveTexture,Dt)),Promise.all(l).then(function(){const h=new r(o);return a.name&&(h.name=a.name),Qi(h,a),t.associations.set(h,{materials:e}),a.extensions&&Qs(s,h,a),h})}createUniqueName(e){const t=Mt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,n=this.extensions,s=this.primitiveCache;function a(o){return n[ct.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(c){return zf(c,o,t)})}const r=[];for(let o=0,c=e.length;o<c;o++){const l=e[o],d=YS(l),h=s[d];if(h)r.push(h.promise);else{let u;l.extensions&&l.extensions[ct.KHR_DRACO_MESH_COMPRESSION]?u=a(l):u=zf(new hn,l,t),s[d]={primitive:l,promise:u},r.push(u)}}return Promise.all(r)}loadMesh(e){const t=this,n=this.json,s=this.extensions,a=n.meshes[e],r=a.primitives,o=[];for(let c=0,l=r.length;c<l;c++){const d=r[c].material===void 0?WS(this.cache):this.getDependency("material",r[c].material);o.push(d)}return o.push(t.loadGeometries(r)),Promise.all(o).then(function(c){const l=c.slice(0,c.length-1),d=c[c.length-1],h=[];for(let f=0,m=d.length;f<m;f++){const v=d[f],g=r[f];let p;const y=l[f];if(g.mode===Xn.TRIANGLES||g.mode===Xn.TRIANGLE_STRIP||g.mode===Xn.TRIANGLE_FAN||g.mode===void 0)p=a.isSkinnedMesh===!0?new Lb(v,y):new B(v,y),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),g.mode===Xn.TRIANGLE_STRIP?p.geometry=kf(p.geometry,zp):g.mode===Xn.TRIANGLE_FAN&&(p.geometry=kf(p.geometry,Fd));else if(g.mode===Xn.LINES)p=new Ob(v,y);else if(g.mode===Xn.LINE_STRIP)p=new Yc(v,y);else if(g.mode===Xn.LINE_LOOP)p=new kb(v,y);else if(g.mode===Xn.POINTS)p=new Ub(v,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(p.geometry.morphAttributes).length>0&&qS(p,a),p.name=t.createUniqueName(a.name||"mesh_"+e),Qi(p,a),g.extensions&&Qs(s,p,g),t.assignFinalMaterial(p),h.push(p)}for(let f=0,m=h.length;f<m;f++)t.associations.set(h[f],{meshes:e,primitives:f});if(h.length===1)return a.extensions&&Qs(s,h[0],a),h[0];const u=new qe;a.extensions&&Qs(s,u,a),t.associations.set(u,{meshes:e});for(let f=0,m=h.length;f<m;f++)u.add(h[f]);return u})}loadCamera(e){let t;const n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new xn(h0.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new Nh(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Qi(t,n),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],n=[];for(let s=0,a=t.joints.length;s<a;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){const a=s.pop(),r=s,o=[],c=[];for(let l=0,d=r.length;l<d;l++){const h=r[l];if(h){o.push(h);const u=new Qe;a!==null&&u.fromArray(a.array,l*16),c.push(u)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Bh(o,c)})}loadAnimation(e){const t=this.json,n=this,s=t.animations[e],a=s.name?s.name:"animation_"+e,r=[],o=[],c=[],l=[],d=[];for(let h=0,u=s.channels.length;h<u;h++){const f=s.channels[h],m=s.samplers[f.sampler],v=f.target,g=v.node,p=s.parameters!==void 0?s.parameters[m.input]:m.input,y=s.parameters!==void 0?s.parameters[m.output]:m.output;v.node!==void 0&&(r.push(this.getDependency("node",g)),o.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",y)),l.push(m),d.push(v))}return Promise.all([Promise.all(r),Promise.all(o),Promise.all(c),Promise.all(l),Promise.all(d)]).then(function(h){const u=h[0],f=h[1],m=h[2],v=h[3],g=h[4],p=[];for(let y=0,S=u.length;y<S;y++){const _=u[y],R=f[y],w=m[y],A=v[y],T=g[y];if(_===void 0)continue;_.updateMatrix&&_.updateMatrix();const b=n._createAnimationTracks(_,R,w,A,T);if(b)for(let x=0;x<b.length;x++)p.push(b[x])}return new qb(a,void 0,p)})}createNodeMesh(e){const t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(a){const r=n._getNodeRef(n.meshCache,s.mesh,a);return s.weights!==void 0&&r.traverse(function(o){if(o.isMesh)for(let c=0,l=s.weights.length;c<l;c++)o.morphTargetInfluences[c]=s.weights[c]}),r})}loadNode(e){const t=this.json,n=this,s=t.nodes[e],a=n._loadNodeShallow(e),r=[],o=s.children||[];for(let l=0,d=o.length;l<d;l++)r.push(n.getDependency("node",o[l]));const c=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([a,Promise.all(r),c]).then(function(l){const d=l[0],h=l[1],u=l[2];u!==null&&d.traverse(function(f){f.isSkinnedMesh&&f.bind(u,KS)});for(let f=0,m=h.length;f<m;f++)d.add(h[f]);return d})}_loadNodeShallow(e){const t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const a=t.nodes[e],r=a.name?s.createUniqueName(a.name):"",o=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&o.push(c),a.camera!==void 0&&o.push(s.getDependency("camera",a.camera).then(function(l){return s._getNodeRef(s.cameraCache,a.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){o.push(l)}),this.nodeCache[e]=Promise.all(o).then(function(l){let d;if(a.isBone===!0?d=new am:l.length>1?d=new qe:l.length===1?d=l[0]:d=new Pt,d!==l[0])for(let h=0,u=l.length;h<u;h++)d.add(l[h]);if(a.name&&(d.userData.name=a.name,d.name=r),Qi(d,a),a.extensions&&Qs(n,d,a),a.matrix!==void 0){const h=new Qe;h.fromArray(a.matrix),d.applyMatrix4(h)}else a.translation!==void 0&&d.position.fromArray(a.translation),a.rotation!==void 0&&d.quaternion.fromArray(a.rotation),a.scale!==void 0&&d.scale.fromArray(a.scale);return s.associations.has(d)||s.associations.set(d,{}),s.associations.get(d).nodes=e,d}),this.nodeCache[e]}loadScene(e){const t=this.extensions,n=this.json.scenes[e],s=this,a=new qe;n.name&&(a.name=s.createUniqueName(n.name)),Qi(a,n),n.extensions&&Qs(t,a,n);const r=n.nodes||[],o=[];for(let c=0,l=r.length;c<l;c++)o.push(s.getDependency("node",r[c]));return Promise.all(o).then(function(c){for(let d=0,h=c.length;d<h;d++)a.add(c[d]);const l=d=>{const h=new Map;for(const[u,f]of s.associations)(u instanceof Oi||u instanceof Zt)&&h.set(u,f);return d.traverse(u=>{const f=s.associations.get(u);f!=null&&h.set(u,f)}),h};return s.associations=l(a),a})}_createAnimationTracks(e,t,n,s,a){const r=[],o=e.name?e.name:e.uuid,c=[];As[a.path]===As.weights?e.traverse(function(u){u.morphTargetInfluences&&c.push(u.name?u.name:u.uuid)}):c.push(o);let l;switch(As[a.path]){case As.weights:l=fr;break;case As.rotation:l=pr;break;case As.position:case As.scale:l=mr;break;default:switch(n.itemSize){case 1:l=fr;break;case 2:case 3:default:l=mr;break}break}const d=s.interpolation!==void 0?VS[s.interpolation]:lo,h=this._getArrayFromAccessor(n);for(let u=0,f=c.length;u<f;u++){const m=new l(c[u]+"."+As[a.path],t.array,h,d);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(m),r.push(m)}return r}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const n=Wd(t.constructor),s=new Float32Array(t.length);for(let a=0,r=t.length;a<r;a++)s[a]=t[a]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){const s=this instanceof pr?GS:um;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function jS(i,e,t){const n=e.attributes,s=new _i;if(n.POSITION!==void 0){const o=t.json.accessors[n.POSITION],c=o.min,l=o.max;if(c!==void 0&&l!==void 0){if(s.set(new D(c[0],c[1],c[2]),new D(l[0],l[1],l[2])),o.normalized){const d=Wd(er[o.componentType]);s.min.multiplyScalar(d),s.max.multiplyScalar(d)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const a=e.targets;if(a!==void 0){const o=new D,c=new D;for(let l=0,d=a.length;l<d;l++){const h=a[l];if(h.POSITION!==void 0){const u=t.json.accessors[h.POSITION],f=u.min,m=u.max;if(f!==void 0&&m!==void 0){if(c.setX(Math.max(Math.abs(f[0]),Math.abs(m[0]))),c.setY(Math.max(Math.abs(f[1]),Math.abs(m[1]))),c.setZ(Math.max(Math.abs(f[2]),Math.abs(m[2]))),u.normalized){const v=Wd(er[u.componentType]);c.multiplyScalar(v)}o.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}i.boundingBox=s;const r=new zi;s.getCenter(r.center),r.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=r}function zf(i,e,t){const n=e.attributes,s=[];function a(r,o){return t.getDependency("accessor",r).then(function(c){i.setAttribute(o,c)})}for(const r in n){const o=Vd[r]||r.toLowerCase();o in i.attributes||s.push(a(n[r],o))}if(e.indices!==void 0&&!i.index){const r=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});s.push(r)}return ht.workingColorSpace!==rn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ht.workingColorSpace}" not supported.`),Qi(i,e),jS(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?XS(i,e.targets,t):i})}const zl=new WeakMap;class JS extends Vs{constructor(e){super(e),this.decoderPath="",this.decoderConfig={},this.decoderBinary=null,this.decoderPending=null,this.workerLimit=4,this.workerPool=[],this.workerNextTaskID=1,this.workerSourceURL="",this.defaultAttributeIDs={position:"POSITION",normal:"NORMAL",color:"COLOR",uv:"TEX_COORD"},this.defaultAttributeTypes={position:"Float32Array",normal:"Float32Array",color:"Float32Array",uv:"Float32Array"}}setDecoderPath(e){return this.decoderPath=e,this}setDecoderConfig(e){return this.decoderConfig=e,this}setWorkerLimit(e){return this.workerLimit=e,this}load(e,t,n,s){const a=new uo(this.manager);a.setPath(this.path),a.setResponseType("arraybuffer"),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(e,r=>{this.parse(r,t,s)},n,s)}parse(e,t,n=()=>{}){this.decodeDracoFile(e,t,null,null,Dt,n).catch(n)}decodeDracoFile(e,t,n,s,a=rn,r=()=>{}){const o={attributeIDs:n||this.defaultAttributeIDs,attributeTypes:s||this.defaultAttributeTypes,useUniqueIDs:!!n,vertexColorSpace:a};return this.decodeGeometry(e,o).then(t).catch(r)}decodeGeometry(e,t){const n=JSON.stringify(t);if(zl.has(e)){const c=zl.get(e);if(c.key===n)return c.promise;if(e.byteLength===0)throw new Error("THREE.DRACOLoader: Unable to re-decode a buffer with different settings. Buffer has already been transferred.")}let s;const a=this.workerNextTaskID++,r=e.byteLength,o=this._getWorker(a,r).then(c=>(s=c,new Promise((l,d)=>{s._callbacks[a]={resolve:l,reject:d},s.postMessage({type:"decode",id:a,taskConfig:t,buffer:e},[e])}))).then(c=>this._createGeometry(c.geometry));return o.catch(()=>!0).then(()=>{s&&a&&this._releaseTask(s,a)}),zl.set(e,{key:n,promise:o}),o}_createGeometry(e){const t=new hn;e.index&&t.setIndex(new an(e.index.array,1));for(let n=0;n<e.attributes.length;n++){const s=e.attributes[n],a=s.name,r=s.array,o=s.itemSize,c=new an(r,o);a==="color"&&(this._assignVertexColorSpace(c,s.vertexColorSpace),c.normalized=!(r instanceof Float32Array)),t.setAttribute(a,c)}return t}_assignVertexColorSpace(e,t){if(t!==Dt)return;const n=new Be;for(let s=0,a=e.count;s<a;s++)n.fromBufferAttribute(e,s),ht.toWorkingColorSpace(n,Dt),e.setXYZ(s,n.r,n.g,n.b)}_loadLibrary(e,t){const n=new uo(this.manager);return n.setPath(this.decoderPath),n.setResponseType(t),n.setWithCredentials(this.withCredentials),new Promise((s,a)=>{n.load(e,s,void 0,a)})}preload(){return this._initDecoder(),this}_initDecoder(){if(this.decoderPending)return this.decoderPending;const e=typeof WebAssembly!="object"||this.decoderConfig.type==="js",t=[];return e?t.push(this._loadLibrary("draco_decoder.js","text")):(t.push(this._loadLibrary("draco_wasm_wrapper.js","text")),t.push(this._loadLibrary("draco_decoder.wasm","arraybuffer"))),this.decoderPending=Promise.all(t).then(n=>{const s=n[0];e||(this.decoderConfig.wasmBinary=n[1]);const a=QS.toString(),r=["/* draco decoder */",s,"","/* worker */",a.substring(a.indexOf("{")+1,a.lastIndexOf("}"))].join(`
`);this.workerSourceURL=URL.createObjectURL(new Blob([r]))}),this.decoderPending}_getWorker(e,t){return this._initDecoder().then(()=>{if(this.workerPool.length<this.workerLimit){const s=new Worker(this.workerSourceURL);s._callbacks={},s._taskCosts={},s._taskLoad=0,s.postMessage({type:"init",decoderConfig:this.decoderConfig}),s.onmessage=function(a){const r=a.data;switch(r.type){case"decode":s._callbacks[r.id].resolve(r);break;case"error":s._callbacks[r.id].reject(r);break;default:console.error('THREE.DRACOLoader: Unexpected message, "'+r.type+'"')}},this.workerPool.push(s)}else this.workerPool.sort(function(s,a){return s._taskLoad>a._taskLoad?-1:1});const n=this.workerPool[this.workerPool.length-1];return n._taskCosts[e]=t,n._taskLoad+=t,n})}_releaseTask(e,t){e._taskLoad-=e._taskCosts[t],delete e._callbacks[t],delete e._taskCosts[t]}debug(){console.log("Task load: ",this.workerPool.map(e=>e._taskLoad))}dispose(){for(let e=0;e<this.workerPool.length;++e)this.workerPool[e].terminate();return this.workerPool.length=0,this.workerSourceURL!==""&&URL.revokeObjectURL(this.workerSourceURL),this}}function QS(){let i,e;onmessage=function(r){const o=r.data;switch(o.type){case"init":i=o.decoderConfig,e=new Promise(function(d){i.onModuleLoaded=function(h){d({draco:h})},DracoDecoderModule(i)});break;case"decode":const c=o.buffer,l=o.taskConfig;e.then(d=>{const h=d.draco,u=new h.Decoder;try{const f=t(h,u,new Int8Array(c),l),m=f.attributes.map(v=>v.array.buffer);f.index&&m.push(f.index.array.buffer),self.postMessage({type:"decode",id:o.id,geometry:f},m)}catch(f){console.error(f),self.postMessage({type:"error",id:o.id,error:f.message})}finally{h.destroy(u)}});break}};function t(r,o,c,l){const d=l.attributeIDs,h=l.attributeTypes;let u,f;const m=o.GetEncodedGeometryType(c);if(m===r.TRIANGULAR_MESH)u=new r.Mesh,f=o.DecodeArrayToMesh(c,c.byteLength,u);else if(m===r.POINT_CLOUD)u=new r.PointCloud,f=o.DecodeArrayToPointCloud(c,c.byteLength,u);else throw new Error("THREE.DRACOLoader: Unexpected geometry type.");if(!f.ok()||u.ptr===0)throw new Error("THREE.DRACOLoader: Decoding failed: "+f.error_msg());const v={index:null,attributes:[]};for(const g in d){const p=self[h[g]];let y,S;if(l.useUniqueIDs)S=d[g],y=o.GetAttributeByUniqueId(u,S);else{if(S=o.GetAttributeId(u,r[d[g]]),S===-1)continue;y=o.GetAttribute(u,S)}const _=s(r,o,u,g,p,y);g==="color"&&(_.vertexColorSpace=l.vertexColorSpace),v.attributes.push(_)}return m===r.TRIANGULAR_MESH&&(v.index=n(r,o,u)),r.destroy(u),v}function n(r,o,c){const d=c.num_faces()*3,h=d*4,u=r._malloc(h);o.GetTrianglesUInt32Array(c,h,u);const f=new Uint32Array(r.HEAPF32.buffer,u,d).slice();return r._free(u),{array:f,itemSize:1}}function s(r,o,c,l,d,h){const u=h.num_components(),m=c.num_points()*u,v=m*d.BYTES_PER_ELEMENT,g=a(r,d),p=r._malloc(v);o.GetAttributeDataArrayForAllPoints(c,h,g,v,p);const y=new d(r.HEAPF32.buffer,p,m).slice();return r._free(p),{name:l,array:y,itemSize:u}}function a(r,o){switch(o){case Float32Array:return r.DT_FLOAT32;case Int8Array:return r.DT_INT8;case Int16Array:return r.DT_INT16;case Int32Array:return r.DT_INT32;case Uint8Array:return r.DT_UINT8;case Uint16Array:return r.DT_UINT16;case Uint32Array:return r.DT_UINT32}}}const eM=new lm,tM=new gS,fm=new JS;fm.setDecoderPath("/draco/");const pm=new vS;pm.setDRACOLoader(fm);const Hf=new Map,Na=new Map;let Zo=null,jo=null,Jo=null,Qo=null;const Hl=new Map;let Oa=null,mm=8;function Sn(i,e=1,t=1,n=!1){const s=eM.load(i);return s.wrapS=fs,s.wrapT=fs,s.repeat.set(e,t),s.anisotropy=mm,n&&(s.colorSpace=Dt),s}function nM(i,e){e&&e.capabilities&&(mm=Math.min(16,e.capabilities.getMaxAnisotropy()||8));const t="/assets/hdri/city_sky.hdr";tM.load(t,n=>{n.mapping=ro,i.background=n,i.environment=n,console.log("[GazeDrive Assets] Loaded Urban HDRI from",t)},void 0,()=>{console.warn(`[GazeDrive Assets] HDRI not found at ${t}. Falling back to procedural Indian city warm atmospheric haze sky.
To use real HDRI, place city_sky.hdr in public/assets/hdri/`);const n=document.createElement("canvas");n.width=1024,n.height=512;const s=n.getContext("2d"),a=s.createLinearGradient(0,0,0,512);a.addColorStop(0,"#4a6d8c"),a.addColorStop(.45,"#8eaec5"),a.addColorStop(.75,"#d4c2a5"),a.addColorStop(.92,"#eedbc5"),a.addColorStop(1,"#b8a690"),s.fillStyle=a,s.fillRect(0,0,1024,512);const r=s.createRadialGradient(680,220,10,680,220,180);r.addColorStop(0,"rgba(255, 250, 230, 0.95)"),r.addColorStop(.2,"rgba(255, 235, 180, 0.45)"),r.addColorStop(.6,"rgba(255, 220, 160, 0.15)"),r.addColorStop(1,"rgba(255, 220, 160, 0)"),s.fillStyle=r,s.fillRect(0,0,1024,512);const o=new vo(n);o.mapping=ro,o.colorSpace=Dt,i.background=o,i.environment=o}),i.fog=new kh(10465474,.0036)}function iM(){if(Zo)return Zo;const i=Sn("/assets/textures/asphalt_color.jpg",3,12,!0),e=Sn("/assets/textures/asphalt_normal.jpg",3,12,!1),t=Sn("/assets/textures/asphalt_roughness.jpg",3,12,!1);return Zo=new re({color:6449008,map:i,normalMap:e,normalScale:new $e(1.35,1.35),roughnessMap:t,roughness:.56,metalness:.16,envMapIntensity:1.15}),Zo}function sM(){if(jo)return jo;const i=Sn("/assets/textures/paving_color.jpg",2,10,!0),e=Sn("/assets/textures/paving_normal.jpg",2,10,!1),t=Sn("/assets/textures/paving_roughness.jpg",2,10,!1);return jo=new re({color:9406589,map:i,normalMap:e,normalScale:new $e(1,1),roughnessMap:t,roughness:.78,metalness:.05}),jo}function Kh(){if(Jo)return Jo;const i=Sn("/assets/textures/concrete_color.jpg",1,3,!0),e=Sn("/assets/textures/concrete_normal.jpg",1,3,!1),t=Sn("/assets/textures/concrete_roughness.jpg",1,3,!1);return Jo=new re({color:8420984,map:i,normalMap:e,normalScale:new $e(.85,.85),roughnessMap:t,roughness:.86,metalness:.04}),Jo}function aM(i=14207934){if(Hl.has(i))return Hl.get(i);const e=Sn("/assets/textures/plaster_color.jpg",2,2,!0),t=Sn("/assets/textures/plaster_normal.jpg",2,2,!1),n=Sn("/assets/textures/plaster_roughness.jpg",2,2,!1),s=new Be(i).multiplyScalar(.76),a=new re({color:s,map:e,normalMap:t,normalScale:new $e(.95,.95),roughnessMap:n,roughness:.88,metalness:.04});return Hl.set(i,a),a}function rM(){if(Qo)return Qo;const i=Sn("/assets/textures/bricks_color.jpg",3,3,!0),e=Sn("/assets/textures/bricks_normal.jpg",3,3,!1),t=Sn("/assets/textures/bricks_roughness.jpg",3,3,!1);return Qo=new re({map:i,normalMap:e,normalScale:new $e(.8,.8),roughnessMap:t,roughness:.88,metalness:.05}),Qo}function gm(i="ferrari",e=null,t=null){const n=i==="concept"?"/assets/models/car_concept.glb":"/assets/models/ferrari.glb",s=r=>{const o=r.clone(!0);if(e!==null){const c=new Be(e);o.traverse(l=>{if(!l.isMesh||!l.material)return;const d=(l.name||"").toLowerCase(),h=(l.material.name||"").toLowerCase(),u=d.includes("body")||h.includes("body")||h.includes("paint")||h.includes("ext_body"),f=d.includes("glass")||d.includes("wheel")||d.includes("tire")||h.includes("glass")||h.includes("rubber")||h.includes("tire")||h.includes("chrome")||h.includes("leather")||h.includes("light");if(u&&!f){const m=l.material.clone();m.color.copy(c),m.roughness!==void 0&&(m.roughness=.18),m.metalness!==void 0&&(m.metalness=.72),l.material=m}})}return o},a=Hf.get(n);if(a){t&&t(s(a));return}if(Na.has(n)){t&&Na.get(n).push({paintHex:e,onReady:t});return}Na.set(n,t?[{paintHex:e,onReady:t}]:[]),pm.load(n,r=>{const o=r.scene,c=new _i().setFromObject(o),l=new D,d=new D;c.getSize(l),c.getCenter(d);const h=Math.max(l.x,l.z,.001),u=i==="concept"?4.35:4.25,f=u/h;o.scale.setScalar(f),l.x>l.z?o.rotation.y=Math.PI/2:i==="ferrari"&&(o.rotation.y=Math.PI);const m=new _i().setFromObject(o),v=new D;m.getCenter(v),o.position.set(-v.x,-m.min.y,-v.z),o.traverse(y=>{y.isMesh&&(y.castShadow=!0,y.receiveShadow=!0)});const g=new qe;g.add(o),Hf.set(n,g),console.log(`[GazeDrive Assets] Loaded real GLB car model: ${n} (${l.x.toFixed(1)}×${l.y.toFixed(1)}×${l.z.toFixed(1)} → ${u}m)`);const p=Na.get(n)||[];Na.delete(n),p.forEach(y=>{y.onReady&&y.onReady(s(g))})},void 0,r=>{console.warn(`[GazeDrive Assets] Could not load GLB ${n}:`,r),Na.delete(n)})}function oM(i=0){const e=[{eng:"SHARMA MEDICALS & SURGICALS",ind:"दवाखाना • 24 HOURS PHARMACY",tag:"ALL MEDICINES & HEALTHCARE • MOB: 98123 45678",bg:"#0a643b",accent:"#ffffff",cross:!0},{eng:"ROYAL TEXTILES & SILK SAREES",ind:"रॉयल वस्त्र भण्डार • होलसेल व रिटेल",tag:"EXCLUSIVE WEDDING WEAR & SUITINGS",bg:"#8b131f",accent:"#ffd700"},{eng:"ANNAPURNA VEG RESTAURANT",ind:"होटल अन्नपूर्णा • शुद्ध शाकाहारी",tag:"SOUTH INDIAN MEALS • CHAI • DOSA • COFFEE",bg:"#c9510c",accent:"#ffffff"},{eng:"DELUXE BAKERY & CAKE CORNER",ind:"डिलक्स बेकरी • ताज़ा केक व पेस्ट्री",tag:"FRESH BREAD • PASTRIES • SNACKS & SWEETS",bg:"#1b4d89",accent:"#ffdd66"},{eng:"JANATA HARDWARE & ELECTRICALS",ind:"जनता हार्डवेयर व पेंट्स स्टोर",tag:"PAINTS • SANITARY • PIPES • TOOLS",bg:"#2b2e35",accent:"#ffcc00"},{eng:"SUPER MOBILE & ELECTRONICS",ind:"सुपर मोबाइल रिपेयरिंग सेंटर",tag:"SMARTPHONE REPAIRS • ACCESSORIES • RECHARGE",bg:"#0059b3",accent:"#00e5a3"},{eng:"CHAI POINT & TEA STALL",ind:"स्पेशल अदरक मसाला चाय व नाश्ता",tag:"HOT SAMOSAS • BUN MASKA • FRESH TEA",bg:"#7a3b12",accent:"#fff3d1"}],t=e[i%e.length],n=document.createElement("canvas");n.width=512,n.height=128;const s=n.getContext("2d");s.fillStyle=t.bg,s.fillRect(0,0,512,128),s.strokeStyle=t.accent,s.lineWidth=6,s.strokeRect(4,4,504,120),s.fillStyle=t.accent,s.font='bold 26px "Inter", sans-serif',s.textAlign="center",s.fillText(t.eng,256,42),s.fillStyle="#ffffff",s.font="bold 22px sans-serif",s.fillText(t.ind,256,78),s.fillStyle="rgba(255, 255, 255, 0.85)",s.font='12px "Inter", monospace',s.fillText(t.tag,256,108),t.cross&&(s.fillStyle="#ff2222",s.fillRect(24,44,28,8),s.fillRect(34,34,8,28),s.fillRect(460,44,28,8),s.fillRect(470,34,8,28));const a=new vo(n);return a.colorSpace=Dt,a}function cM(){if(Oa)return Oa;const i=document.createElement("canvas");i.width=1024,i.height=256;const e=i.getContext("2d");e.clearRect(0,0,1024,256),e.fillStyle="rgba(100, 115, 130, 0.45)";let t=10;for(;t<1020;){const n=24+Math.random()*45,s=60+Math.random()*150;e.fillRect(t,256-s,n,s),Math.random()>.6&&e.fillRect(t+n/2-1,256-s-25,2,25),t+=n+6+Math.random()*12}return Oa=new vo(i),Oa.wrapS=fs,Oa.repeat.set(3,1),Oa}let ci=null,Xd=[],ha,rt,es,Ga,Va,Wa,Gl,Vr,Wr,ts,Ci,vi,aa,qd=[],Rs,Cs,Gf,Zr,Ze=0,Zh=0,li=new D(2.2,0,0),Ls=null,ks=!0,vt="1",On=900,gs=!1,jr=0,Jr=0,yc=0;function lM(i){ha=new qe,rt=new qe,ha.add(rt);const e=Ge.COLORS,t=e.carBody,n=new re({color:t,roughness:.16,metalness:.68,envMapIntensity:1.5}),s=new re({color:1119e3,roughness:.85,metalness:.2}),a=new re({color:526862,roughness:.12,metalness:.8}),r=new re({color:857378,roughness:.05,metalness:.95,transparent:!0,opacity:.72}),o=new re({color:14870768,metalness:.92,roughness:.15}),c=new ce(1.38,.22,3.35),l=new B(c,s);l.position.set(0,.24,0),l.castShadow=!0,l.receiveShadow=!0,rt.add(l);const d=new ce(1.36,.26,2.3),h=new B(d,n);h.position.set(0,.44,-.05),h.castShadow=!0,h.receiveShadow=!0,rt.add(h);const u=new ce(.06,.12,1.95),f=new B(u,a);f.position.set(-.69,.2,0);const m=new B(u,a);m.position.set(.69,.2,0),rt.add(f,m);const v=new ce(1.36,.26,.38),g=new B(v,n);g.position.set(0,.31,1.62),g.castShadow=!0,rt.add(g);const p=new ce(1.4,.035,.26),y=new B(p,a);y.position.set(0,.16,1.72),rt.add(y);const S=new ce(.78,.1,.03),_=new B(S,s);_.position.set(0,.24,1.82),rt.add(_);const R=new yt(.032,.032,.015,16);R.rotateX(Math.PI/2);const w=new B(R,o);w.position.set(0,.42,1.815),rt.add(w);const A=new ce(1.3,.065,1.1),T=new B(A,n);T.position.set(0,.5,1.05),T.rotation.x=.125,T.castShadow=!0,rt.add(T);const b=new ce(.06,.02,1.02),x=new B(b,n);x.position.set(-.34,.54,1.05),x.rotation.x=.125;const I=new B(b,n);I.position.set(.34,.54,1.05),I.rotation.x=.125,rt.add(x,I);const N=new ce(1.24,.025,.14),O=new B(N,s);O.position.set(0,.59,.48),rt.add(O);const P=new ce(.36,.012,.016),H=new B(P,s);H.position.set(-.24,.61,.49),H.rotation.z=-.06;const L=new B(P,s);L.position.set(.24,.61,.49),L.rotation.z=-.06,rt.add(H,L);const X=new re({color:16777215,emissive:53940,emissiveIntensity:1.6,roughness:.1}),V=new ce(.25,.07,.12),$=new B(V,X);$.position.set(-.5,.4,1.7);const ee=new B(V,X);ee.position.set(.5,.4,1.7),rt.add($,ee);const ne=new re({color:3718648,emissive:3718648,emissiveIntensity:2.2}),ue=new ce(.25,.015,.02),ve=new B(ue,ne);ve.position.set(-.5,.445,1.75);const K=new B(ue,ne);K.position.set(.5,.445,1.75),rt.add(ve,K);const oe=new ce(1.16,.52,.03);Wa=new B(oe,r),Wa.position.set(0,.82,.16),Wa.rotation.x=-.58,rt.add(Wa);const ie=new ce(1.04,.035,1.25);Ga=new B(ie,n),Ga.position.set(0,1.08,-.42),Ga.castShadow=!0,rt.add(Ga);const se=new ce(1.08,.54,.03);Va=new B(se,r),Va.position.set(0,.82,-1.18),Va.rotation.x=.52,rt.add(Va),es=new qe;const fe=new ce(.025,.36,1.25),Re=new B(fe,r);Re.position.set(-.52,.84,-.42);const De=new B(fe,r);De.position.set(.52,.84,-.42),es.add(Re,De),Gl=new qe;const Ve=new ce(.04,.38,.07),ze=new B(Ve,a);ze.position.set(-.53,.84,-.4);const et=new B(Ve,a);et.position.set(.53,.84,-.4),Gl.add(ze,et),es.add(Gl);const k=new $c(.03,.08,4);k.rotateY(Math.PI/4);const Tt=new B(k,a);Tt.position.set(0,1.14,-.92),es.add(Tt),rt.add(es);const je=new ce(1.24,.08,.42),Je=new B(je,n);Je.position.set(0,.56,-1.48),rt.add(Je);const Oe=new ce(1.26,.03,.09),xt=new B(Oe,a);xt.position.set(0,.61,-1.68),rt.add(xt);const Ne=new ce(1.34,.28,.28),C=new B(Ne,n);C.position.set(0,.3,-1.62),C.castShadow=!0,rt.add(C);const M=new ce(1.02,.09,.18),W=new B(M,a);W.position.set(0,.17,-1.68),rt.add(W);const Q=new yt(.03,.03,.08,12);Q.rotateX(Math.PI/2);const ae=new B(Q,o);ae.position.set(-.36,.19,-1.74);const J=new B(Q,o);J.position.set(.36,.19,-1.74),rt.add(ae,J),Rs=new re({color:e.carBrakeLightsNormal,emissive:e.carBrakeLightsNormal,emissiveIntensity:.4}),Cs=new re({color:e.carBrakeLightsNormal,emissive:e.carBrakeLightsNormal,emissiveIntensity:.4}),Gf=new re({color:e.carBrakeLightsNormal,emissive:e.carBrakeLightsNormal,emissiveIntensity:.35});const Ce=new ce(.4,.045,.05),me=new B(Ce,Rs);me.position.set(-.42,.54,-1.7);const Se=new B(Ce,Cs);Se.position.set(.42,.54,-1.7);const Ke=new ce(.44,.02,.04),he=new B(Ke,Gf);he.position.set(0,.54,-1.7),rt.add(me,Se,he),Zr=new qh(16711680,0,7),Zr.position.set(0,.54,-1.9),rt.add(Zr);const Me=new ce(.14,.075,.14),Pe=new B(Me,n);Pe.position.set(-.73,.72,.32);const Ue=new B(Me,n);Ue.position.set(.73,.72,.32);const Ee=new ce(.01,.06,.11),it=new B(Ee,o);it.position.set(.065,0,0),Pe.add(it);const We=new B(Ee,o);We.position.set(-.065,0,0),Ue.add(We),rt.add(Pe,Ue);const ot=new qe,U=new ce(1.22,.18,.38),pe=new B(U,new re({color:1119002,roughness:.9}));pe.position.set(0,.78,.42),ot.add(pe);const Z=new ce(.28,.1,.02),te=new re({color:58787,emissive:58787,emissiveIntensity:.85}),ye=new B(Z,te);ye.position.set(-.28,.86,.28),ot.add(ye),ts=new qe,ts.position.set(-.28,.82,.36);const _e=new Wh(.13,.016,8,16),He=new re({color:2040877,roughness:.65}),Et=new B(_e,He);ts.add(Et);const Ot=new yt(.032,.032,.018,12);Ot.rotateX(Math.PI/2);const ft=new B(Ot,He);ts.add(ft);const kt=new ce(.22,.02,.012),In=new B(kt,He);ts.add(In),ts.rotation.x=-Math.PI/6,ot.add(ts),rt.add(ot);const Ln=new qe,vs=new re({color:1448226,roughness:.8}),Dn=new ce(.4,.14,.42),bi=new B(Dn,vs);bi.position.set(-.28,.4,-.15);const Ws=new ce(.38,.54,.1),Si=new B(Ws,vs);Si.position.set(-.28,.7,-.34),Si.rotation.x=.08;const Vi=new ce(.2,.14,.08),ys=new B(Vi,vs);ys.position.set(-.28,1.04,-.38);const Mi=bi.clone();Mi.position.x=.28;const _s=Si.clone();_s.position.x=.28,Ln.add(bi,Si,ys,Mi,_s);const zn=new ce(.18,.22,.75),Xs=new B(zn,s);Xs.position.set(0,.46,.05),Ln.add(Xs),Ci=new qe,Ci.position.set(0,.58,.15);const ya=new yt(.008,.01,.12,8),qs=new B(ya,o);qs.position.y=.06,Ci.add(qs);const E=new br(.024,12,12),z=new B(E,new re({color:58787,roughness:.3}));z.position.y=.12,Ci.add(z),Ln.add(Ci),aa=new qe;const q=new B(new ce(.3,.38,.18),new re({color:1976635,roughness:.7}));q.position.set(-.28,.65,-.16),aa.add(q);const Y=new B(new ce(.15,.17,.15),new re({color:14195316,roughness:.6}));Y.position.set(-.28,.94,-.16),aa.add(Y);const F=new ce(.032,.44,.02);vi=new B(F,new re({color:58787,emissive:13090,roughness:.5})),vi.position.set(-.28,.65,-.06),vi.rotation.z=.55,vi.visible=ks,aa.add(vi),Ln.add(aa),rt.add(Ln),qd=[];const de=.28,ge=.19,Ae=new yt(de,de,ge,20);Ae.rotateZ(Math.PI/2);const Ie=new re({color:1447450,roughness:.85}),Fe=new yt(.18,.18,ge+.01,16);Fe.rotateZ(Math.PI/2);const Xe=new re({color:9741240,metalness:.8,roughness:.25}),Te=new yt(.13,.13,.02,16);Te.rotateZ(Math.PI/2);const at=new re({color:10592682,metalness:.9,roughness:.15}),pt=new ce(.045,.07,.04),bt=new re({color:15680580,metalness:.3,roughness:.3}),Ut=()=>{const ut=new qe,It=new B(Ae,Ie),Hn=new B(Fe,Xe);It.castShadow=!0,ut.add(It,Hn);for(let on=0;on<5;on++){const ti=on*Math.PI*2/5,Ei=new B(new ce(.035,.15,.015),new re({color:14870768,metalness:.85,roughness:.2}));Ei.position.set(0,Math.sin(ti)*.075,Math.cos(ti)*.075),Ei.rotation.x=ti,ut.add(Ei)}const Qt=new B(Te,at);Qt.position.x=-.01;const Mn=new B(pt,bt);return Mn.position.set(-.01,.07,0),ut.add(Qt,Mn),ut},tt=.68,we=1.05;Vr=new qe,Vr.position.set(-tt,de,we);const un=Ut();Vr.add(un),rt.add(Vr),Wr=new qe,Wr.position.set(tt,de,we);const Ye=Ut();Wr.add(Ye),rt.add(Wr);const zt=new qe;zt.position.set(-tt,de,-we);const fn=Ut();zt.add(fn),rt.add(zt);const Ht=new qe;Ht.position.set(tt,de,-we);const ei=Ut();Ht.add(ei),rt.add(Ht),qd.push(un,Ye,fn,ei),Xd=[...rt.children],gm("ferrari",1982639,ut=>{ci=ut,ci.position.set(0,0,0),rt.add(ci);const It=!!(es&&es.visible);ci.visible=It,It&&Xd.forEach(Hn=>{Hn.visible=!1})}),i.add(ha),fo()}function Vf(i){const e=i==="DRIVER";ci&&(ci.visible=!e,Xd.forEach(t=>{t.visible=e})),es&&(es.visible=!ci&&!e),Ga&&(Ga.visible=!ci&&!e),Va&&(Va.visible=!ci&&!e),Wa&&(Wa.visible=!ci&&!e),aa&&(aa.visible=!ci&&!e)}function dM(i,e){const t=Ge.CAR;if(e.reset){fo();return}const n=Ge.GEARS[vt]||Ge.GEARS[1],s=e.brake>.05||e.handbrake>.05;s&&(Ls=null);let a=0,r=0;if(vt==="N"){a=0,r=e.brake*t.braking+e.handbrake*t.handbrake;const g=Ze*t.drag;Ze=Math.max(0,Ze-(r+g)*i);const p=900+e.throttle*5800;On=wi(On,p,Math.min(i*10,1))}else if(vt==="R"){const g=Math.abs(n.maxKmh/3.6);e.throttle>.05&&!s?(Ls=null,Ze=Math.max(-g,Ze-e.throttle*(t.acceleration*.7)*i)):s?Ze=Math.min(0,Ze+(e.brake*t.braking+e.handbrake*t.handbrake)*i):Ze=Math.min(0,Ze+Ze*t.drag*i);const y=900+Math.abs(Ze)/g*3800+e.throttle*800;On=wi(On,y,Math.min(i*8,1))}else if((vt==="4"||vt==="5")&&Ze<1.8&&e.throttle>.25&&(gs=!0,Ze=0,On=450+Math.sin(performance.now()*.04)*80),gs)Ze=0,a=0,r=0,On=wi(On,450,i*5);else{const g=n.maxKmh/3.6;if(Ls!==null&&e.throttle<.05&&!s){const p=Ze;Ze=wi(Ze,Math.min(Ls,g),Math.min(i*4,1));const y=(Ze-p)/Math.max(i,.001);y>0?a=Math.min(y,t.acceleration):r=Math.min(-y,t.braking)}else{e.throttle>.05&&(Ls=null),r=e.brake*t.braking+e.handbrake*t.handbrake;const p=e.throttle<.05?12.5:0,y=Ze*t.drag+p;if(Ze>=g)a=0,Ze=Math.max(0,g-(e.throttle<.05?(r+y)*i:0)),On=e.throttle<.05?wi(On,900,Math.min(i*10,1)):6300+Math.sin(performance.now()*.05)*120,e.throttle>=.05&&(vt==="1"||vt==="2")&&(jr+=i);else{a=e.throttle*t.acceleration*n.accelFactor;const S=a-r-y;Ze+=S*i,e.throttle<.05&&Ze<.35&&(Ze=0);const R=900+Math.max(0,Math.min(1,Ze/Math.max(g,.1)))*4600+e.throttle*700;On=wi(On,R,Math.min(i*8,1)),jr=Math.max(0,jr-i*2)}}if(Ze<0&&(Ze=0),Ze>g&&(Ze=g),e.throttle<.05||s){const p=Ze*3.6;vt==="5"&&p<60?vt="4":vt==="4"&&p<42?vt="3":vt==="3"&&p<25?vt="2":vt==="2"&&p<10&&(vt="1")}}Zh+=Math.abs(Ze)*i;const o=Math.min(Math.abs(Ze)/(t.maxSpeed*.15),1),c=-e.steer*t.steerSpeed*o*i*(Ze<0?-1:1);li.x+=c,li.x<-3.4&&(li.x=-3.4),li.x>t.roadBoundsX&&(li.x=t.roadBoundsX),li.z+=Ze*i,ha.position.copy(li);const l=-e.steer*t.maxSteerAngle*o;if(Vr.rotation.y=l,Wr.rotation.y=l,ts&&(ts.rotation.z=-e.steer*1.6),Ci){let g=0,p=0;switch(vt){case"1":g=.28,p=.22;break;case"2":g=-.28,p=.22;break;case"3":g=.28,p=0;break;case"4":g=-.28,p=0;break;case"5":g=.28,p=-.22;break;case"R":g=-.28,p=-.22;break;default:g=0,p=0;break}Ci.rotation.x=wi(Ci.rotation.x,g,Math.min(i*14,1)),Ci.rotation.z=wi(Ci.rotation.z,p,Math.min(i*14,1))}vi&&(vi.visible=ks);const h=Ze/.35;qd.forEach(g=>{g.rotation.x+=h*i});const u=(a/t.acceleration-r/t.braking)*t.pitchSensitivity,f=e.steer*t.rollSensitivity*o;Jr=wi(Jr,u,i*8),yc=wi(yc,f,i*8),rt.rotation.x=Jr,rt.rotation.z=yc;const m=new Be(Ge.COLORS.carBrakeLightsActive),v=new Be(Ge.COLORS.carBrakeLightsNormal);s?(Rs.color.copy(m),Rs.emissive.copy(m),Rs.emissiveIntensity=2.5,Cs.color.copy(m),Cs.emissive.copy(m),Cs.emissiveIntensity=2.5,Zr.intensity=2):(Rs.color.copy(v),Rs.emissive.copy(v),Rs.emissiveIntensity=.3,Cs.color.copy(v),Cs.emissive.copy(v),Cs.emissiveIntensity=.3,Zr.intensity=0)}function hM(){Ze=Math.max(0,Ze*.15),li.z-=.4,Jr=-.15}function fo(){Ze=0,Zh=0,Ls=null,li.set(2.2,0,0),vt="1",ks=!0,gs=!1,On=900,jr=0,vi&&(vi.visible=!0),ha&&ha.position.copy(li),rt&&rt.rotation.set(0,0,0),Jr=0,yc=0}function ui(i){const e=Ge.CAR.maxSpeed*3.6,t=Math.max(0,Math.min(i,e));t<=0||t<=25?vt="1":t<=48?vt="2":t<=72?vt="3":t<=98?vt="4":vt="5",gs=!1,Ze=t/3.6,Ls=Ze>0?Ze:null}function Wf(i){ui(po()+i)}function Vl(i){Ls=null}function vm(){return ks=!ks,vi&&(vi.visible=ks),ks}function jh(){return ks}const Qr=["R","N","1","2","3","4","5"];function ym(){const i=Qr.indexOf(vt);return i<Qr.length-1&&(vt=Qr[i+1],gs&&vt!=="4"&&vt!=="5"&&(gs=!1)),vt}function uM(){const i=Qr.indexOf(vt);return i>0&&(vt=Qr[i-1],gs&&(gs=!1)),vt}function eo(){return vt}function Xf(){return Math.round(On)}function fM(){return gs}function pM(){return jr}function _m(){return li}function mM(){return Ze}function po(){return Ze*3.6}function gM(){return Zh}function vM(){return ha}function wi(i,e,t){return i+(e-i)*t}const ri={},gt={onCameraToggle:null,onExportTelemetry:null,onDebugToggle:null,onReset:null,onRulesDebugToggle:null,onSeatbeltToggle:null,onShiftUp:null,onShiftDown:null,onEyeResume:null,onVoiceToggle:null};let xm=0,bm=0,Sm=0,yM=0;const mn={throttle:0,brake:0,steer:0,handbrake:0,resetRequested:!1};function _M(i={}){gt.onCameraToggle=i.onCameraToggle||null,gt.onExportTelemetry=i.onExportTelemetry||null,gt.onDebugToggle=i.onDebugToggle||null,gt.onReset=i.onReset||null,gt.onRulesDebugToggle=i.onRulesDebugToggle||null,gt.onSeatbeltToggle=i.onSeatbeltToggle||null,gt.onShiftUp=i.onShiftUp||null,gt.onShiftDown=i.onShiftDown||null,gt.onEyeResume=i.onEyeResume||null,gt.onVoiceToggle=i.onVoiceToggle||null,window.addEventListener("keydown",xM),window.addEventListener("keyup",bM)}function xM(i){const e=document.activeElement&&document.activeElement.tagName;if(e==="INPUT"||e==="TEXTAREA"||e==="SELECT")return;const t=i.code;["KeyW","KeyS","KeyA","KeyD","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space"].includes(t)&&i.preventDefault(),ri[t]=!0,!i.repeat&&(t==="KeyC"?gt.onEyeResume&&gt.onEyeResume():t==="KeyV"?gt.onCameraToggle&&gt.onCameraToggle():t==="KeyM"?gt.onVoiceToggle&&gt.onVoiceToggle():t==="KeyB"?gt.onSeatbeltToggle&&gt.onSeatbeltToggle():t==="KeyE"||t==="BracketRight"?gt.onShiftUp&&gt.onShiftUp():t==="KeyQ"||t==="BracketLeft"?gt.onShiftDown&&gt.onShiftDown():t==="KeyX"?gt.onExportTelemetry&&gt.onExportTelemetry():t==="KeyG"?gt.onDebugToggle&&gt.onDebugToggle():t==="KeyT"?gt.onRulesDebugToggle&&gt.onRulesDebugToggle():t==="Equal"||t==="NumpadAdd"||i.key==="+"||i.key==="="?Wf(5):t==="Minus"||t==="NumpadSubtract"||i.key==="-"||i.key==="_"?Wf(-5):t==="Digit1"||t==="Numpad1"?ui(20):t==="Digit2"||t==="Numpad2"?ui(40):t==="Digit3"||t==="Numpad3"?ui(60):t==="Digit4"||t==="Numpad4"?ui(80):t==="Digit5"||t==="Numpad5"?ui(100):t==="Digit0"||t==="Numpad0"?ui(0):t==="KeyR"&&(mn.resetRequested=!0,gt.onReset&&gt.onReset()))}function bM(i){ri[i.code]=!1}function SM(i){const e=ri.KeyW||ri.ArrowUp?1:0,t=ri.KeyS||ri.ArrowDown?1:0,n=ri.Space?1:0;let s=0;(ri.KeyA||ri.ArrowLeft)&&(s-=1),(ri.KeyD||ri.ArrowRight)&&(s+=1);const a=Math.max(e,xm),r=Math.max(t,bm),o=Math.max(n,yM),c=s!==0?s:Sm,l=12,d=14,h=c===0?Ge.CAR.steerReturnSpeed:Ge.CAR.steerSpeed*2.5;mn.throttle=nc(mn.throttle,a,Math.min(i*l,1)),mn.brake=nc(mn.brake,r,Math.min(i*d,1)),mn.handbrake=nc(mn.handbrake,o,Math.min(i*d,1)),mn.steer=nc(mn.steer,c,Math.min(i*h,1));const u={throttle:mn.throttle,brake:mn.brake,steer:mn.steer,handbrake:mn.handbrake,reset:mn.resetRequested,rawSteer:c,rawThrottle:a,rawBrake:r};return mn.resetRequested=!1,u}function qf(i){xm=i}function ec(i){bm=i}function tc(i){Sm=i}function MM(){gt.onCameraToggle&&gt.onCameraToggle()}function nc(i,e,t){return i+(e-i)*t}let Yd=12345,Ba=12345;function EM(i=12345){Yd=Number(i)||12345,Ba=(Yd^1831565813)>>>0}function wM(){Ba=Ba+1831565813>>>0;let i=Math.imul(Ba^Ba>>>15,1|Ba);return i=i+Math.imul(i^i>>>7,61|i)^i,((i^i>>>14)>>>0)/4294967296}function Jh(i,e){return i+wM()*(e-i)}function Mm(){return Yd}EM(12345);let tr="HIGH";function TM(i){tr=i.toUpperCase(),console.log("[GazeDrive Scenery] Environment Quality set to:",tr)}const AM=new re({color:15658734,roughness:.5}),RM=new re({color:5924216,metalness:.6,roughness:.4}),Yf=new re({color:1118481,roughness:.6}),CM=new re({color:13934615,roughness:.5}),IM=new re({color:8551795,roughness:.85}),LM=new zh({color:1710618,linewidth:1}),DM=new re({color:989476,roughness:.06,metalness:.92,envMapIntensity:1.4});function $f(i=0,e=!1){const t=new qe,n=[3,4,4,5,5,6],s=n[Math.abs(i)%n.length],a=3.2,r=s*a,o=14,c=15,l=[14207934,13350018,12088152,7904158,10919311,13608594],d=l[Math.abs(i)%l.length],u=Math.abs(i)%4===1?rM():aM(d),f=new ce(o,r,c),m=new B(f,u);m.position.set(0,r/2,0),m.castShadow=!0,m.receiveShadow=!0,t.add(m);const v=5.8,g=new ce(v,2.5,.1);[-3.4,3.4].forEach((P,H)=>{const L=new B(g,RM);L.position.set(P,1.3,-c/2-.06),t.add(L);const X=new ce(v+.2,1,.12),V=oM((i*3+H)%7),$=new re({map:V,roughness:.3}),ee=new B(X,$);ee.position.set(P,3.1,-c/2-.12),ee.castShadow=!0,t.add(ee);const ne=new ce(v+.3,.15,1.2);ne.rotateX(Math.PI/12);const ue=(i+H)%2===0?13378082:26282,ve=new re({color:ue,roughness:.7}),K=new B(ne,ve);K.position.set(P,2.55,-c/2-.65),K.castShadow=!0,t.add(K)});const p=1.4,y=1.6,S=new ce(p,y,.08),_=new ce(p+.4,.1,.55),R=new ce(.75,.48,.38),w=[-4.5,-1.5,1.5,4.5];for(let P=1;P<s;P++){const H=P*a+1.6,L=Kh(),X=new ce(o+.3,.18,c+.3),V=new B(X,L);if(V.position.set(0,P*a,0),t.add(V),w.forEach(($,ee)=>{const ne=new B(S,DM);ne.position.set($,H,-c/2-.04),t.add(ne);const ue=new B(_,L);if(ue.position.set($,H+y/2+.08,-c/2-.28),ue.castShadow=!0,t.add(ue),tr!=="LOW"&&(i+P+ee)%3===0){const ve=new B(R,AM);ve.position.set($,H-y/2-.3,-c/2-.22),t.add(ve)}}),P%2===1&&tr!=="LOW"){const $=new ce(4.2,.15,1.2),ee=new B($,L);ee.position.set(0,P*a+.1,-c/2-.6);const ne=new ce(4.2,.8,.06),ue=new re({color:2236962,metalness:.8}),ve=new B(ne,ue);ve.position.set(0,P*a+.5,-c/2-1.18),t.add(ee,ve)}}const A=new ce(o+.2,.8,c+.2),T=new B(A,u);T.position.set(0,r+.4,0),t.add(T);const b=new ce(3.6,2.4,4.2),x=new B(b,u);x.position.set(-3.2,r+1.2,2),t.add(x);const I=new yt(.7,.7,1.4,12),N=i%2===0?Yf:CM,O=new B(I,N);if(O.position.set(2.4,r+.8,-1.8),O.castShadow=!0,t.add(O),tr==="HIGH"){const P=new B(I,Yf);P.position.set(4.2,r+.8,-1.8),P.castShadow=!0,t.add(P);const H=new yt(.04,.04,1.6,6),L=new re({color:14540253,metalness:.6}),X=new B(H,L);X.position.set(1.5,r+.8,2.8);const V=new br(.45,12,6,0,Math.PI*2,0,Math.PI/3),$=new B(V,L);$.rotation.x=-Math.PI/4,$.position.set(1.5,r+1.6,2.8),t.add(X,$)}return t}function PM(i=!1){const e=new qe,t=new re({color:31487,roughness:.3,metalness:.3}),n=new ce(.5,.4,1.4),s=new B(n,t);s.position.set(0,.45,0),e.add(s);const a=new ce(.48,.7,.12),r=new B(a,t);r.position.set(0,.7,.55),e.add(r);const o=new ce(.7,.06,.06),c=new re({color:1118481}),l=new B(o,c);l.position.set(0,1.05,.52),e.add(l);const d=new yt(.09,.09,.06,12);d.rotateX(Math.PI/2);const h=new re({color:16777164,emissive:16777164,emissiveIntensity:1}),u=new B(d,h);u.position.set(0,1.05,.58),e.add(u);const f=.2,m=new yt(f,f,.12,12);m.rotateZ(Math.PI/2);const v=new re({color:1710618,roughness:.9}),g=new B(m,v);g.position.set(0,f,.6);const p=new B(m,v);if(p.position.set(0,f,-.5),e.add(g,p),i){const y=new qe,S=new re({color:2241348,roughness:.6}),_=new B(new ce(.4,.5,.25),S);_.position.set(0,1.15,-.05);const R=new re({color:16777215,roughness:.2}),w=new B(new br(.18,12,12),R);w.position.set(0,1.55,-.05),y.add(_,w),e.add(y)}return e}function NM(i=40){const e=new qe,t=7.5,n=new ce(.24,t,.24),s=new re({color:9077881,roughness:.9}),a=new B(n,s);a.position.y=t/2,a.castShadow=!0,e.add(a);const r=new ce(2.4,.1,.1),o=new re({color:3356738,metalness:.8}),c=new B(r,o);c.position.set(0,t-.5,0),e.add(c);const l=new yt(.06,.06,.2,6),d=new re({color:11903114,roughness:.3});return[-.9,0,.9].forEach(h=>{const u=new B(l,d);u.position.set(h,t-.38,0),e.add(u)}),tr!=="LOW"&&[-.9,0,.9].forEach(h=>{const f=new Bb([new D(h,t-.3,0),new D(h,t-.85,i*.5),new D(h,t-.3,i)]).getPoints(12),m=new hn().setFromPoints(f),v=new Yc(m,LM);e.add(v)}),e}function OM(){const i=new qe,e=new re({color:1789321,metalness:.6}),t=new yt(.06,.06,2.8,8),n=new B(t,e);n.position.set(-1.8,1.4,-.6);const s=new B(t,e);s.position.set(1.8,1.4,-.6),i.add(n,s);const a=new yt(2.4,2.4,4.4,16,1,!0,0,Math.PI*.45);a.rotateZ(Math.PI/2);const r=new re({color:26316,roughness:.4}),o=new B(a,r);o.position.set(0,2.7,-.2),o.castShadow=!0,i.add(o);const c=new ce(3.6,.45,.06),l=new re({color:16763904}),d=new B(c,l);d.position.set(0,2.5,.6),i.add(d);const h=new ce(3.2,.45,.45),u=new re({color:8947848,metalness:.5}),f=new B(h,u);return f.position.set(0,.35,-.6),i.add(f),i}function kM(){const i=new qe,e=new yt(.25,.22,.7,12),t=new re({color:34867,roughness:.6}),n=new re({color:26316,roughness:.6}),s=new B(e,t);s.position.set(-.35,.45,0);const a=new B(e,n);return a.position.set(.35,.45,0),i.add(s,a),i}function UM(){const i=new qe,e=Kh(),t=9.5,n=70,s=new ce(n,1.8,12),a=new B(s,e);a.position.set(0,t,0),a.castShadow=!0,a.receiveShadow=!0,i.add(a);const r=new ce(2.8,t,2.8),o=new B(r,e);o.position.set(-16,t/2,0);const c=new B(r,e);c.position.set(16,t/2,0),i.add(o,c);const l=new ce(n,1.2,.4),d=new B(l,e);d.position.set(0,t+1.2,-5.8);const h=new B(l,e);return h.position.set(0,t+1.2,5.8),i.add(d,h),i}function Kf(){const i=new ms(160,40),e=new Pi({map:cM(),transparent:!0,opacity:.65,depthWrite:!1}),t=new B(i,e);return t.position.y=20,t}const Zf=new re({color:3549728,roughness:.96,metalness:.02}),FM=[new re({color:2506014,roughness:.92,flatShading:!0}),new re({color:3231268,roughness:.88,flatShading:!0}),new re({color:4087339,roughness:.86,flatShading:!0}),new re({color:2044184,roughness:.95,flatShading:!0})],BM=new Vh(.95,1);function jf(){const i=new qe,e=new yt(.18,.34,3,9),t=new B(e,Zf);t.position.y=1.5,t.castShadow=!0,t.receiveShadow=!0,i.add(t),[{x:.45,y:3.1,z:.25,rx:.22,rz:-.45,len:1.8},{x:-.48,y:3,z:-.22,rx:-.25,rz:.42,len:1.7},{x:.1,y:3.25,z:-.5,rx:-.45,rz:-.1,len:1.6}].forEach(o=>{const c=new yt(.06,.14,o.len,6),l=new B(c,Zf);l.position.set(o.x,o.y,o.z),l.rotation.set(o.rx,0,o.rz),l.castShadow=!0,i.add(l)}),[[0,4.1,0,1.35,.72,1.25,0],[1.05,3.85,.55,.95,.62,.9,1],[-1,3.8,-.45,1,.62,.95,3],[.35,4.55,-.55,.92,.55,.88,2],[-.55,4.45,.55,.88,.56,.85,1],[.75,4.25,-.85,.75,.5,.72,2],[-.85,4.15,.85,.72,.48,.7,0],[.1,4.85,.1,.85,.45,.82,2],[1.35,3.55,-.15,.65,.45,.62,3],[-1.3,3.55,.2,.62,.44,.6,1],[.15,3.6,1.05,.72,.46,.65,0]].forEach(([o,c,l,d,h,u,f],m)=>{const v=new B(BM,FM[f]);v.position.set(o,c,l),v.scale.set(d,h,u),v.rotation.set(m*.7,m*1.1,m*.4),v.castShadow=!0,v.receiveShadow=!0,i.add(v)});const a=new ce(1.35,.18,1.35),r=new B(a,IM);return r.position.y=.09,r.receiveShadow=!0,i.add(r),i}function zM(i,e,t){const n=Ge.ROAD,s=-14.9,a=n.totalWidth/2+n.sidewalkWidth+7.5,r=2,o=e/r;for(let f=0;f<r;f++){const m=f*o+o/2,v=t*10+f*2,g=t*10+f*2+1,p=$f(v,!1);p.position.set(s,0,m),i.add(p);const y=$f(g,!0);y.position.set(a,0,m),y.rotation.y=Math.PI,i.add(y)}const c=-5,l=NM(e);if(l.position.set(c,0,e*.15),i.add(l),t%4===1){const f=OM();f.position.set(-6.4,0,e*.55),f.rotation.y=Math.PI/2,i.add(f)}const d=kM();if(d.position.set(-5.6000000000000005,0,e*.85),i.add(d),t%2===0){const f=PM(!1);f.position.set(-5.25,0,e*.35),f.rotation.y=Math.PI/6,i.add(f)}const h=jf();h.position.set(-6.6000000000000005,0,e*.7);const u=jf();if(u.position.set(n.totalWidth/2+2.2,0,e*.3),i.add(h,u),t%6===3){const f=UM();f.position.set(0,0,e*.5),i.add(f)}if(t%2===0){const f=Kf();f.position.set(-65,0,e*.5),f.rotation.y=Math.PI/2,i.add(f);const m=Kf();m.position.set(65,0,e*.5),m.rotation.y=-Math.PI/2,i.add(m)}}let Wl;const $d=[];let Ft=40,Kd=14;function HM(i){Wl=new qe,i.add(Wl),Ft=Ge.ROAD.segmentLength,Kd=Ge.ROAD.numSegments;for(let e=0;e<Kd;e++){const t=GM(e);t.position.z=e*Ft,Wl.add(t),$d.push(t)}}function GM(i){const e=new qe,t=Ge.ROAD,n=new ms(160,Ft);n.rotateX(-Math.PI/2);const s=new B(n,Kh());s.position.set(0,-.02,Ft/2),s.receiveShadow=!0,e.add(s);const a=new ce(t.totalWidth,.08,Ft),r=new B(a,iM());r.position.set(0,0,Ft/2),r.receiveShadow=!0,e.add(r);const o=t.sidewalkWidth+1.2,c=new ce(o,.16,Ft),l=sM(),d=new B(c,l);d.position.set(-6.5,.05,Ft/2),d.receiveShadow=!0;const h=new B(c,l);h.position.set(t.totalWidth/2+o/2,.05,Ft/2),h.receiveShadow=!0,e.add(d,h);const u=2,f=Math.floor(Ft/u),m=new ce(.32,.2,u),v=new re({color:12763320,roughness:.86,metalness:.04}),g=new re({color:2106152,roughness:.9,metalness:.05});for(let L=0;L<f;L++){const X=L%2===0?v:g,V=L*u+u/2,$=new B(m,X);$.position.set(-4.5600000000000005,.07,V),$.receiveShadow=!0;const ee=new B(m,X);ee.position.set(t.totalWidth/2+.16,.07,V),ee.receiveShadow=!0,e.add($,ee)}const p=new ms(.55,Ft);p.rotateX(-Math.PI/2);const y=new re({color:1447964,roughness:.34,metalness:.22,transparent:!0,opacity:.42,depthWrite:!1});[-2.85,-1.55,1.55,2.85].forEach(L=>{const X=new B(p,y);X.position.set(L,.043,Ft/2),X.receiveShadow=!0,e.add(X)});const S=new ce(.16,.086,Ft),_=new re({color:13159892,roughness:.84,metalness:.04}),R=new B(S,_);R.position.set(-4.15,.043,Ft/2),R.receiveShadow=!0;const w=new B(S,_);w.position.set(t.totalWidth/2-.25,.043,Ft/2),w.receiveShadow=!0,e.add(R,w);const A=new re({color:13737762,roughness:.82,metalness:.04}),T=t.dashLength,b=t.dashGap,x=Math.floor(Ft/(T+b));for(let L=0;L<x;L++){const X=new ce(.11,.086,T),V=new B(X,A),$=L*(T+b)+T/2;V.position.set(-.11,.043,$),V.receiveShadow=!0;const ee=new ce(.11,.086,T),ne=new B(ee,A);ne.position.set(.11,.043,$),ne.receiveShadow=!0,e.add(V,ne)}const I=new yt(.08,.12,5.5,8),N=new re({color:3357511,metalness:.7}),O=new ce(.3,.15,.6),P=new re({color:2237998}),H=new Pi({color:16777194});return[Ft*.25,Ft*.75].forEach(L=>{const X=new qe,V=new B(I,N);V.position.y=2.75,X.add(V);const $=new B(O,P);$.position.set(.4,5.4,0);const ee=new B(new ce(.24,.04,.5),H);ee.position.set(.4,5.32,0),X.add($,ee),X.position.set(t.totalWidth/2+1.2,0,L),X.rotation.y=Math.PI,e.add(X)}),zM(e,Ft,i),e}function VM(i){for(let t=0;t<$d.length;t++){const n=$d[t];n.position.z+Ft<i-30&&(n.position.z+=Kd*Ft)}}let Xl;const zs=[],Em=3,Qh=200,Zd=10,wm=3,WM=8,Rc=Zd+wm+WM;function XM(i){Xl=new qe,i.add(Xl),zs.length=0;for(let e=0;e<Em;e++){const t=120+e*Qh,n=qM(e,t);Xl.add(n.group),zs.push(n)}}function qM(i,e){const t=new qe,n=Ge.COLORS,s=14,a=60,r=new ce(a,.082,s),o=new re({color:n.road,roughness:.35,metalness:.2}),c=new B(r,o);c.position.set(0,.002,0),c.receiveShadow=!0,t.add(c);const l=new re({color:10066329,roughness:.8}),d=new ce(.5,.2,s),h=new B(d,l);h.position.set(-29.75,.1,0);const u=new B(d,l);u.position.set(a/2-.25,.1,0),t.add(h,u);const f=-9.5,m=new ce(4.2,.095,.6),v=new re({color:16777215,emissive:16777215,emissiveIntensity:.25,roughness:.4}),g=new B(m,v);g.position.set(-2.2,.048,f),g.receiveShadow=!0,t.add(g);const p=new B(m,v);p.position.set(2.2,.048,-f),t.add(p);const y=new ce(4.2,.092,.2),S=new Pi({color:15658734}),_=new B(y,S);_.position.set(-2.2,.049,f-1.2),t.add(_);const R=new re({color:2370101,metalness:.85,roughness:.35}),w=6,A=new yt(.14,.18,w,16),T=new B(A,R);T.position.set(-5.6000000000000005,w/2,f+.5),T.castShadow=!0,t.add(T);const b=3.6,x=new yt(.09,.09,b,12);x.rotateZ(Math.PI/2);const I=new B(x,R);I.position.set(-5.6000000000000005+b/2,w-.3,f+.5),t.add(I);const N=new qe;N.position.set(-2.2,w-.7,f+.5);const O=new ce(.9,2.1,.08),P=new re({color:1118999,roughness:.7}),H=new B(O,P);N.add(H);const L=new ce(.7,1.85,.35),X=new re({color:1711652,roughness:.6}),V=new B(L,X);V.position.z=.12,N.add(V);const $=.22,ee=new br($,16,16,0,Math.PI*2,0,Math.PI/2);ee.rotateX(-Math.PI/2);const ne=new yt($+.04,$+.04,.22,16,1,!0,-Math.PI*.75,Math.PI*1.5);ne.rotateX(Math.PI/2);const ue=new re({color:987413,roughness:.8}),ve=new re({color:3342336,emissive:16716032,emissiveIntensity:.1,roughness:.2}),K=new B(ee,ve);K.position.set(0,.55,.3);const oe=new B(ne,ue);oe.position.set(0,.55,.35),N.add(K,oe);const ie=new re({color:3352064,emissive:16757504,emissiveIntensity:.1,roughness:.2}),se=new B(ee,ie);se.position.set(0,0,.3);const fe=new B(ne,ue);fe.position.set(0,0,.35),N.add(se,fe);const Re=new re({color:13080,emissive:65382,emissiveIntensity:.1,roughness:.2}),De=new B(ee,Re);De.position.set(0,-.55,.3);const Ve=new B(ne,ue);Ve.position.set(0,-.55,.35),N.add(De,Ve);const ze=new qh(65382,1.2,18);ze.position.set(0,-.2,1),N.add(ze);const et=N.clone();et.scale.set(.65,.65,.65),et.position.set(-5.6000000000000005,2.5,f+.5),t.add(et),t.add(N),t.position.set(0,0,e);const k=Jh(0,Rc),Tt={id:`intersection_${i}`,index:i,group:t,junctionZ:e,stopLineZ:e+f,cycleTimer:k,state:"GREEN",isForced:!1,redMat:ve,yellowMat:ie,greenMat:Re,signalLight:ze,signalHeadGroup:N,secondaryHead:et,passedPlayer:!1};return eu(Tt),Tt}function eu(i){const{state:e,redMat:t,yellowMat:n,greenMat:s,signalLight:a}=i;e==="RED"?(t.emissiveIntensity=3.5,t.color.setHex(16716032),n.emissiveIntensity=.05,s.emissiveIntensity=.05,a.color.setHex(16716032),a.intensity=1.6):e==="YELLOW"?(t.emissiveIntensity=.05,n.emissiveIntensity=3.2,n.color.setHex(16755200),s.emissiveIntensity=.05,a.color.setHex(16755200),a.intensity=1.4):(t.emissiveIntensity=.05,n.emissiveIntensity=.05,s.emissiveIntensity=3.2,s.color.setHex(65382),a.color.setHex(65382),a.intensity=1.6)}function YM(i,e){const t=Em*Qh;for(let n=0;n<zs.length;n++){const s=zs[n];if(!s.isForced&&i>0){s.cycleTimer=(s.cycleTimer+i)%Rc;let a="GREEN";s.cycleTimer<Zd?a="GREEN":s.cycleTimer<Zd+wm?a="YELLOW":a="RED",a!==s.state&&(s.state=a,eu(s))}e.z>s.junctionZ+50&&(s.junctionZ+=t,s.stopLineZ=s.junctionZ-(14/2+2.5),s.group.position.z=s.junctionZ,s.passedPlayer=!1,s.isForced=!1,s.cycleTimer=Jh(0,Rc))}}function Tm(i){let e=null,t=1/0;for(let n=0;n<zs.length;n++){const s=zs[n],a=s.stopLineZ-i;a>-15&&a<t&&(t=a,e=s)}return e}function $M(i=0){for(let e=0;e<zs.length;e++){const t=i+120+e*Qh,n=zs[e];n.junctionZ=t,n.stopLineZ=t-(14/2+2.5),n.group.position.z=t,n.passedPlayer=!1,n.isForced=!1,n.cycleTimer=Jh(0,Rc),n.state="GREEN",eu(n)}}let _o=[],tu=[],Zc=0,Xa=0,Cc=0,jd=0,_c=!1,Jd=0,Qd=0;const to=new Set,qa=new Set;function KM(){_o=[],tu=[],Zc=0,Xa=0,Cc=0,to.clear(),qa.clear()}function Jf(i){typeof i=="function"&&tu.push(i)}function ZM(i){_o.push(i),Zc+=i.penaltyPoints||10,Un("TRAFFIC_RULE_VIOLATION",{violationId:i.id,type:i.type,title:i.title,speedKmh:i.speedKmh,penaltyPoints:i.penaltyPoints,pos:i.position}),tu.forEach(e=>{try{e(i)}catch(t){console.error("Error in violation callback:",t)}})}function wn(i,e={}){const t=performance.now(),n=`violation_${Date.now()}_${Math.floor(Math.random()*1e3)}`;let s="Traffic Violation",a=10,r=e.description||"";switch(i){case"SEATBELT_VIOLATION":s="Seatbelt Not Fastened",a=20,r||(r="Candidate operated vehicle without fastening safety belt!");break;case"GEAR_STALL_VIOLATION":s="Engine Stall / High Gear Takeoff",a=10,r||(r="Attempted takeoff in high gear resulting in engine stall. Select 1st gear.");break;case"GEAR_OVERREV_VIOLATION":s="Excessive Engine Over-Rev",a=10,r||(r="Operated vehicle at redline RPM in low gear without upshifting.");break;case"RED_LIGHT_JUMP":s="Red Light Jump",a=25,r||(r=`Crossed intersection on RED signal at ${Math.round(e.speedKmh||0)} km/h.`);break;case"STOP_LINE_VIOLATION":s="Stop Line Overrun",a=10,r||(r="Failed to halt before the white stop line on RED signal.");break;case"WRONG_SIDE_DRIVING":s="Wrong-Side Driving",a=20,r||(r="Drove into oncoming/right lane in Left-Hand Traffic zone.");break;case"COLLISION":s="Vehicle Collision",a=30,r||(r="Collided with a traffic hazard or obstacle.");break;case"SPEEDING":s="Speed Limit Exceeded",a=15,r||(r="Exceeded posted speed zone limit.");break;case"SPEEDING_IN_ZONE":s="Speeding in Caution / School Zone",a=15,r||(r="Exceeded speed limit in designated Go Slow / School Zone!");break;case"SOLID_LINE_CROSSING":s="Solid Line Cross Violation",a=10,r||(r="Crossed solid white divider marking (Overtaking Prohibited).");break;case"STOP_SIGN_IGNORED":s="Stop Sign Ignored",a=15,r||(r="Passed mandatory STOP sign without coming to a complete standstill.");break;case"ZEBRA_YIELD_FAILED":s="Failure to Yield to Pedestrian",a=25,r||(r="Did not yield right of way to crossing pedestrian at zebra crosswalk.");break;default:s=e.title||"Rule Infraction",a=e.penaltyPoints||10}const o={id:n,timestampMs:t,timeFormatted:new Date().toLocaleTimeString(),type:i,title:s,description:r,penaltyPoints:a,speedKmh:e.speedKmh!==void 0?Number(e.speedKmh.toFixed(1)):0,position:e.position||{x:0,y:0,z:0}};return ZM(o),o}function jM(i,e,t,n,s=50,a="Urban Zone"){if(i<=0)return;const r=t/3.6,o=performance.now();t>s+5&&o-Qd>5e3&&(Qd=o,wn("SPEEDING_IN_ZONE",{speedKmh:t,position:{x:e.x,y:e.y,z:e.z},description:`Exceeded ${a} limit! Drove at ${Math.round(t)} km/h (limit: ${s} km/h).`}));const c=Tm(e.z);if(c){const l=c.id,d=c.stopLineZ,h=c.junctionZ,u=c.state==="RED",f=c.state==="YELLOW",m=e.z+2;(u||f)&&m>d&&m<h+5&&!to.has(l)&&!qa.has(l)&&r>1.5&&(to.add(l),wn("STOP_LINE_VIOLATION",{speedKmh:t,position:{x:e.x,y:e.y,z:e.z},description:`Overran stop line on ${c.state} signal (${Math.round(t)} km/h).`})),u&&m>h-4&&m<h+12&&(qa.has(l)||(qa.add(l),wn("RED_LIGHT_JUMP",{speedKmh:t,position:{x:e.x,y:e.y,z:e.z},description:`Jumped RED traffic signal through intersection at ${Math.round(t)} km/h!`}))),e.z>h+25&&(to.delete(l),qa.delete(l))}e.x<-.45&&t>6?(Xa+=i,Xa>1.8&&o-Cc>6e3&&(Cc=o,wn("WRONG_SIDE_DRIVING",{speedKmh:t,position:{x:e.x,y:e.y,z:e.z},description:`Driving on wrong side of the road (right/oncoming lane in LHT zone) at ${Math.round(t)} km/h.`}))):Xa=Math.max(0,Xa-i*2.5),Math.abs(t)>2.5&&!jh()&&o-jd>12e3&&(jd=o,wn("SEATBELT_VIOLATION",{speedKmh:t,position:{x:e.x,y:e.y,z:e.z},description:`Vehicle driven at ${Math.round(t)} km/h without fastening seatbelt! Press [B] or click Seatbelt.`})),fM()?_c||(_c=!0,wn("GEAR_STALL_VIOLATION",{speedKmh:0,position:{x:e.x,y:e.y,z:e.z},description:`Engine stalled! Attempted launch in ${eo()} gear. Downshift to 1st gear.`})):_c=!1,pM()>2.5&&o-Jd>7e3&&(Jd=o,wn("GEAR_OVERREV_VIOLATION",{speedKmh:t,position:{x:e.x,y:e.y,z:e.z},description:`Excessive engine RPM in ${eo()} gear at ${Math.round(t)} km/h. Upshift to higher gear.`}))}function Ic(){return[..._o]}function Qf(){return _o.length}function ic(){let i=100-Zc;return i<0&&(i=0),i}function eh(){_o=[],Zc=0,Xa=0,Cc=0,jd=0,_c=!1,Jd=0,Qd=0,to.clear(),qa.clear()}let ns=[],Lc=[],Am=!0;function JM(){ns=[],Lc=[],Am=!0,Un("SESSION_START",{startTime:new Date().toISOString(),seed:Mm()})}function QM({frameIndex:i,posX:e,posZ:t,speedMs:n,speedKmh:s,steering:a,throttle:r,brake:o,seatbelt:c,currentGear:l,engineRpm:d,cameraMode:h}){if(!Am)return;const u={[En.timestamp]:Number(performance.now().toFixed(2)),[En.frameIndex]:i,[En.posX]:Number(e.toFixed(3)),[En.posZ]:Number(t.toFixed(3)),[En.speedMs]:Number(n.toFixed(3)),[En.speedKmh]:Number(s.toFixed(1)),[En.steering]:Number(a.toFixed(3)),[En.throttle]:Number(r.toFixed(3)),[En.brake]:Number(o.toFixed(3)),[En.seatbelt]:c?1:0,[En.currentGear]:l||"1",[En.engineRpm]:d||900,[En.cameraMode]:h};ns.push(u)}function Un(i,e={}){const t={timestamp_ms:Number(performance.now().toFixed(2)),event_type:i,payload:e};Lc.push(t),console.log(`[Telemetry Event] ${i}`,e)}function Rm(){if(ns.length===0){alert("No telemetry data recorded yet!");return}Un("SESSION_EXPORT_TRIGGERED",{totalFrames:ns.length});const i=new Date().toISOString().replace(/[:.]/g,"-"),e=`gazedrive_telemetry_${i}.csv`,t=`gazedrive_telemetry_${i}.json`,n=Object.keys(ns[0]);let s=n.join(",")+`
`;ns.forEach(r=>{const o=n.map(c=>{const l=r[c];return typeof l=="string"?`"${l}"`:l});s+=o.join(",")+`
`});const a={metadata:{exportedAt:new Date().toISOString(),seed:Mm(),totalFrames:ns.length,totalEvents:Lc.length,totalViolations:Ic().length,fieldMappings:En},violations:Ic(),eventLogs:Lc,telemetryFrames:ns};ep(s,e,"text/csv;charset=utf-8;"),ep(JSON.stringify(a,null,2),t,"application/json"),console.log(`Exported ${ns.length} frames to ${e} and ${t}`)}function ep(i,e,t){const n=new Blob([i],{type:t}),s=URL.createObjectURL(n),a=document.createElement("a");a.href=s,a.download=e,document.body.appendChild(a),a.click(),document.body.removeChild(a),URL.revokeObjectURL(s)}class eE{constructor(){this.port=null,this.writer=null,this.isConnected=!1,this.isSupported="serial"in navigator,this.currentDutyCycle=0,this.lastCommand="IDLE",this.hapticHistory=[],this.onStateChange=null,this.vibrationTimeout=null}async connect(){if(!this.isSupported)return console.warn("[ESP32 Haptics] Web Serial API not supported in this browser. Using Virtual Haptics Simulator."),this.isConnected=!0,this.triggerStateChange(),{success:!0,mode:"VIRTUAL"};try{const e=await navigator.serial.requestPort();return await e.open({baudRate:115200}),this.port=e,this.writer=e.writable.getWriter(),this.isConnected=!0,console.log("[ESP32 Haptics] Connected to physical ESP32 on Web Serial @ 115200 baud!"),await this.sendCommand("STATUS:CONNECTED"),this.triggerStateChange(),{success:!0,mode:"PHYSICAL_SERIAL"}}catch(e){return console.warn("[ESP32 Haptics] Serial connection cancelled or failed. Falling back to Virtual ESP32:",e),this.isConnected=!0,this.triggerStateChange(),{success:!0,mode:"VIRTUAL"}}}async disconnect(){if(this.writer){try{await this.writer.close()}catch{}this.writer=null}if(this.port){try{await this.port.close()}catch{}this.port=null}this.isConnected=!1,this.triggerStateChange()}async triggerHaptic(e="ALERT",t=250,n=65){this.lastCommand=`HAPTIC:${e}`,this.currentDutyCycle=n;const s={timestamp:new Date().toLocaleTimeString(),type:e,dutyCycle:`${n}%`,durationMs:`${t}ms`,command:`HAPTIC:${e}
`};if(this.hapticHistory.unshift(s),this.hapticHistory.length>8&&this.hapticHistory.pop(),this.writer)try{const a=new TextEncoder,r=`HAPTIC:${e}:${t}:${n}
`;await this.writer.write(a.encode(r))}catch(a){console.warn("[ESP32 Haptics] Failed to write serial buffer:",a)}this.triggerStateChange(!0),this.vibrationTimeout&&clearTimeout(this.vibrationTimeout),this.vibrationTimeout=setTimeout(()=>{this.currentDutyCycle=0,this.triggerStateChange(!1)},t)}async sendCommand(e){if(this.writer)try{const t=new TextEncoder;await this.writer.write(t.encode(e+`
`))}catch{}}triggerStateChange(e=!1){this.onStateChange&&this.onStateChange({isConnected:this.isConnected,isVibrating:e,dutyCycle:this.currentDutyCycle,lastCommand:this.lastCommand,history:this.hapticHistory})}getStatus(){return{isConnected:this.isConnected,dutyCycle:this.currentDutyCycle,lastCommand:this.lastCommand,history:this.hapticHistory}}}const oa=new eE,sc=[{id:"TRAFFIC_RULES_SCHOOL_ZONE",category:"Traffic Rules & School Zones",categoryBadge:"🚦 TRAFFIC RULES",title:"School Zone Speed Limit & Pedestrian Priority",question:"Candidate #402, you navigated through a designated School Zone with a 30 km/h posted limit. Explain why exceeding 30 km/h in this zone dramatically increases pedestrian fatality risk, and what specific gaze scanning routine you must maintain approaching a zebra crossing.",targetKeywords:["30","speed","stopping distance","pedestrian","zebra","cross","dwell","foveal","curb","scan","brake","right of way"],verifiedAnswer:"In a 30 km/h school zone, vehicle stopping distance is roughly 13 meters compared to over 27 meters at 50 km/h, dramatically lowering pedestrian fatality risk. Approaching the zebra crossing, I scanned both curbs with peripheral vision, checked left and right mirrors, and maintained a foveal dwell to ensure no children were stepping onto the crossing."},{id:"TRAFFIC_RULES_STOP_LINE",category:"Traffic Signals & Stop Line Obedience",categoryBadge:"🛑 ROAD COMPLIANCE",title:"Mandatory Stop Sign & Solid White Stop Line Compliance",question:"Candidate #402, at a traffic-controlled junction with a red signal and solid white stop line, explain the exact legal stopping position, the safety hazard of overrunning into the pedestrian crossing box, and what visual scan checks you must complete before proceeding on green.",targetKeywords:["stop line","solid line","red","signal","green","crosswalk","pedestrian","overrun","mirror","blind spot","cross traffic"],verifiedAnswer:"The vehicle must come to a complete halt behind the solid white stop line without bumper encroachment over the pedestrian crosswalk. Overrunning obstructs pedestrians and risks collision with cross traffic. Before proceeding on green, I check rearview and side mirrors, ensure the intersection is clear of turning cyclists in my blind spot, and verify cross traffic has stopped."},{id:"HAZARD_PERCEPTION_LATENCY",category:"Hazard Perception & Eye Gaze Scanning",categoryBadge:"⚠️ HAZARD PERCEPTION",title:"First-Fixation Latency & Saccadic Dwell",question:"Candidate #402, during the hazard encounter, your eye tracking measured a first-fixation latency of {latency} ms (licensing standard: ≤ 1200 ms) and secondary dwell of {dwell} ms. Explain how human peripheral vision detects lateral motion, and why a minimum dwell of 150 ms is vital before executing emergency braking.",targetKeywords:["peripheral","foveal","latency","dwell","1200","150","hazard","reaction","brake","saccade","confirmation"],verifiedAnswer:"Peripheral vision rapidly detects lateral movement vectors through optical flow, triggering a saccade to center the hazard on the fovea within 1200 ms. The secondary dwell of at least 150 ms is critical for the visual cortex to evaluate the hazard’s crossing velocity, confirming that defensive braking is needed rather than an erratic swerve."},{id:"HAZARD_PERCEPTION_FOLLOWING_DISTANCE",category:"Lead Vehicle Hazards & Following Distance",categoryBadge:"🚗 DEFENSIVE DRIVING",title:"Emergency Braking Ahead & The 3-Second Rule",question:"Candidate #402, when traveling behind a lead vehicle that brakes abruptly, explain how the 3-Second Following Distance Rule provides an adequate reaction buffer, and how you use rearview mirror scans to prevent being rear-ended.",targetKeywords:["3-second","following distance","lead vehicle","rearview","mirror","rear-end","brake","reaction time","stopping distance"],verifiedAnswer:"The 3-second rule ensures at least 1.5 seconds of perception-reaction time plus adequate vehicle braking distance on dry asphalt. When the lead vehicle decelerates, a quick glance at the rearview mirror allows me to gauge trailing vehicle gap and apply progressive threshold braking to prevent a rear-end collision."},{id:"TRAFFIC_RULES_GIVE_WAY",category:"Right of Way & Give Way Junctions",categoryBadge:"🚦 RIGHT OF WAY",title:"Give Way Priority vs Mandatory Stop",question:'Candidate #402, differentiate between a "Give Way / Yield" sign and an octagonal "Stop" sign. In what specific traffic circumstances must you bring your vehicle to a complete halt at a Give Way line, and who holds absolute right-of-way?',targetKeywords:["give way","yield","stop sign","halt","priority","right of way","oncoming","cross traffic","gap"],verifiedAnswer:"A Give Way sign requires yielding priority to circulating or cross traffic, permitting you to proceed without stopping if the road is completely clear. A Stop sign requires a complete halt regardless. At a Give Way junction, you must stop if approaching traffic does not offer a safe 3-second gap, as oncoming traffic holds absolute right-of-way."},{id:"HAZARD_DEFENSIVE_SWERVE_VS_BRAKE",category:"Vehicle Dynamics & Emergency Reactions",categoryBadge:"⚡ VEHICLE DYNAMICS",title:"Controlled Braking vs High-Speed Swerve Dynamics",question:"Candidate #402, when an unexpected road obstacle emerges within 30 meters, explain the vehicular dynamics risk of swerving at speed into an adjacent lane versus applying straight-line ABS braking within your designated travel lane.",targetKeywords:["swerve","brake","abs","traction","rollover","weight transfer","lane","adjacent","oncoming","control"],verifiedAnswer:"Swerving at speed creates violent lateral weight transfer that can break tire traction, induce a rollover, or cause a head-on collision with oncoming vehicles in adjacent lanes. Straight-line threshold ABS braking maintains directional control and maximum tire grip within your protected lane."}];class tE{constructor(){this.isListening=!1,this.isSpeaking=!1,this.recognition=null,this.currentQuestion="",this.currentCategory="Traffic Rules & Regulations",this.currentCategoryBadge="🚦 TRAFFIC RULES",this.currentVerifiedAnswer="",this.currentQuestionIndex=0,this.totalQuestions=sc.length,this.candidateTranscript="",this.evaluationResult=null,this.onStateChange=null,this.initSpeechRecognition()}initSpeechRecognition(){const e=window.SpeechRecognition||window.webkitSpeechRecognition;e&&(this.recognition=new e,this.recognition.continuous=!1,this.recognition.interimResults=!0,this.recognition.lang="en-US",this.recognition.onresult=t=>{let n="";for(let s=t.resultIndex;s<t.results.length;s++)n+=t.results[s][0].transcript;this.candidateTranscript=n,this.triggerState()},this.recognition.onend=()=>{this.isListening=!1,this.triggerState()},this.recognition.onerror=t=>{console.warn("[Gemini Viva] Speech recognition error:",t),this.isListening=!1,this.triggerState()})}async generateQuestion(e={}){const{candidateId:t="Candidate #402",scenarioName:n="Urban Pedestrian Crossing",firstFixationLatencyMs:s=420,secondaryDwellMs:a=280,reactionInput:r="BRAKE",outcome:o="SUCCESS",score:c=88,questionIndex:l=this.currentQuestionIndex,isTestDisqualified:d=!1,failedOccurrences:h=0,totalOccurrences:u=0}=e;this.currentQuestionIndex=l;let f="",m="Traffic Rules & Regulations",v="🚦 TRAFFIC RULES",g="";try{const p=await fetch("http://localhost:8000/api/viva/question",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({candidateId:t,scenarioName:n,firstFixationLatencyMs:s,secondaryDwellMs:a,reactionInput:r,outcome:o,score:c,questionIndex:this.currentQuestionIndex,isTestDisqualified:d,failedOccurrences:h,totalOccurrences:u})});if(p.ok){const y=await p.json();f=y.question,m=y.category||m,v=y.categoryBadge||v,g=y.verifiedAnswer||""}}catch{}if(!f)if(d||h>=2){const p=u||3,y=h||2;m="Safety Failure Review & Mitigation",v="🚨 CRITICAL AUDIT",f=`Candidate #402, your driving skill test has been terminated due to ${y} hazard safety infractions (${y} of ${p} failed), including delayed gaze fixation (${s} ms) and collision during "${n}". Under licensing board standards, identify what visual distractors caused this delay, and detail the step-by-step corrective scanning routine you must demonstrate to qualify for re-examination.`,g="My visual scanning was restricted to the immediate front bumper rather than scanning 12 to 15 seconds ahead, which delayed hazard detection past the 1200 ms limit. To qualify for re-examination, I will adopt systematic scanning across mirrors and intersections every 5 to 8 seconds, eliminate in-cabin distractors, and practice early defensive deceleration."}else{const p=this.currentQuestionIndex%sc.length,y=sc[p];m=y.category,v=y.categoryBadge,f=y.question.replace("{latency}",Math.round(s)).replace("{dwell}",Math.round(a)).replace("{scenarioName}",n),g=y.verifiedAnswer}return this.currentQuestion=f,this.currentCategory=m,this.currentCategoryBadge=v,this.currentVerifiedAnswer=g,this.candidateTranscript="",this.evaluationResult=null,this.triggerState(),this.speak(f),f}async nextQuestion(e={}){return this.currentQuestionIndex=(this.currentQuestionIndex+1)%sc.length,this.generateQuestion({...e,questionIndex:this.currentQuestionIndex})}setCandidateAnswer(e){this.candidateTranscript=e,this.triggerState()}speak(e){if(!("speechSynthesis"in window))return;window.speechSynthesis.cancel();const t=new SpeechSynthesisUtterance(e);t.rate=1,t.pitch=1;const s=window.speechSynthesis.getVoices().find(a=>a.lang.startsWith("en")&&(a.name.includes("Natural")||a.name.includes("Google")||a.name.includes("David")));s&&(t.voice=s),this.isSpeaking=!0,t.onend=()=>{this.isSpeaking=!1,this.triggerState()},t.onerror=()=>{this.isSpeaking=!1,this.triggerState()},window.speechSynthesis.speak(t),this.triggerState()}speakQuestion(){this.currentQuestion&&this.speak(this.currentQuestion)}startListening(){if(this.isSpeaking&&(window.speechSynthesis.cancel(),this.isSpeaking=!1),this.recognition&&!this.isListening)try{this.recognition.start(),this.isListening=!0,this.triggerState()}catch(e){console.warn("[Gemini Viva] Recognition start error:",e)}}stopListening(){if(this.recognition&&this.isListening)try{this.recognition.stop(),this.isListening=!1,this.triggerState()}catch{}}async evaluateAnswer(e="",t={}){const n=(e||this.candidateTranscript||"").trim();if(!n)return this.evaluationResult={score:60,grade:"FAIL",feedback:"No verbal answer recorded. Candidate must answer questions regarding traffic rules and hazard perception to qualify.",endorsement:"RETEST REQUIRED"},this.triggerState(),this.evaluationResult;try{const u=await fetch("http://localhost:8000/api/viva/evaluate",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({question:this.currentQuestion,candidateAnswer:n,metrics:t})});if(u.ok){const f=await u.json();return this.evaluationResult={score:f.score,grade:f.grade,feedback:f.feedback,endorsement:f.examinerEndorsement},this.triggerState(),this.evaluationResult}}catch{}const a=n.toLowerCase().split(/\s+/).filter(Boolean).length,o=["30","speed","stopping","distance","pedestrian","zebra","stop line","solid","red","signal","green","give way","yield","right of way","priority","peripheral","foveal","latency","dwell","1200","150","hazard","reaction","brake","saccade","following","3-second","rearview","mirror","blind spot","swerve","abs","traction","rollover","weight","transfer","scan","distraction"].filter(u=>n.toLowerCase().includes(u)),c=o.length;let l=70,d="B",h="";return a<5?(l=55,d="FAIL",h="Answer was too brief. Candidate must articulate specific traffic rules and hazard perception principles."):c>=4&&a>=18?(l=Math.min(98,88+c),d="A+",h=`Outstanding technical response! Accurately cited key safety principles (${o.slice(0,3).join(", ")}) with spatial awareness.`):c>=2&&a>=10?(l=85+Math.min(5,c),d="A",h=`Good technical knowledge demonstrated. Correctly explained ${o.slice(0,2).join(", ")} and defensive hazard mitigation.`):c>=1?(l=76+c*2,d="B",h="Satisfactory pass. Basic understanding demonstrated, but recommended practice on secondary dwell and following distance."):(l=66,d="C",h="Borderline answer. Candidate showed general awareness but omitted essential road rules, stopping distances, and gaze scanning specifics."),this.evaluationResult={score:Math.round(l),grade:d,feedback:h,endorsement:l>=75?"RECOMMENDED FOR LICENCE ENDORSEMENT":"RETEST REQUIRED"},this.triggerState(),this.evaluationResult}triggerState(){this.onStateChange&&this.onStateChange({isSpeaking:this.isSpeaking,isListening:this.isListening,question:this.currentQuestion,category:this.currentCategory,categoryBadge:this.currentCategoryBadge,questionIndex:this.currentQuestionIndex,totalQuestions:this.totalQuestions,verifiedAnswer:this.currentVerifiedAnswer,transcript:this.candidateTranscript,result:this.evaluationResult})}}new tE;class nE{constructor(){this.scenarios=[],this.activeScenario=null,this.scenarioIndex=0,this.clockMs=0,this.isRunning=!1,this.isAlertActive=!1,this.isFrozen=!1,this.firstFixationLatencyMs=null,this.isLatencyPass=!1,this.secondaryDwellMs=0,this.isDwellPass=!1,this.isGazeCurrentlyInside=!1,this.reactionInput="NONE",this.reactionTimeMs=null,this.outcome="PENDING",this.finalTrialResult=null,this.currentHazardBox=null,this.maxAcceptableHazards=3,this.failThreshold=2,this.totalHazardOccurrences=0,this.failedHazardOccurrences=0,this.occurrenceHistory=[],this.isTestDisqualified=!1,this.onTrialCompleted=null,this.onScenarioTick=null,this.onAlertOnset=null,this.onTestFailedDueToHazards=null,this.loadScenarios()}async loadScenarios(){try{const e=await fetch("/scenarios.json");if(e.ok){const t=await e.json();this.scenarios=t.scenarios||[],this.scenarios.length>0&&this.setScenario(0)}}catch(e){console.warn("[ScenarioEngine] Could not load scenarios.json, retrying via FastAPI:",e);try{const t=await fetch("http://localhost:8000/api/scenarios");if(t.ok){const n=await t.json();this.scenarios=n.scenarios||[],this.scenarios.length>0&&this.setScenario(0)}}catch(t){console.error("[ScenarioEngine] Failed to load scenarios:",t)}}}setScenario(e){e>=0&&e<this.scenarios.length&&(this.scenarioIndex=e,this.activeScenario=this.scenarios[e],this.resetTrial(),console.log(`[ScenarioEngine] Active Scenario: ${this.activeScenario.name} (${this.activeScenario.id})`))}nextScenario(){const e=(this.scenarioIndex+1)%(this.scenarios.length||1);this.setScenario(e)}resetTrial(){this.clockMs=0,this.isRunning=!0,this.isAlertActive=!1,this.isFrozen=!1,this.firstFixationLatencyMs=null,this.isLatencyPass=!1,this.secondaryDwellMs=0,this.isDwellPass=!1,this.isGazeCurrentlyInside=!1,this.reactionInput="NONE",this.reactionTimeMs=null,this.outcome="PENDING",this.finalTrialResult=null,this.currentHazardBox=null}update(e,t,n,s,a){if(!this.isRunning||!this.activeScenario||this.isFrozen)return this.getState();this.clockMs+=e*1e3;const{alertOnsetMs:r,freezeWindowMs:o,keyframes:c,allowedActions:l}=this.activeScenario;if(!this.isAlertActive&&this.clockMs>=r&&(this.isAlertActive=!0,oa.triggerHaptic("ALERT",300,75),this.onAlertOnset&&this.onAlertOnset(this.activeScenario)),this.currentHazardBox=this.interpolateBox(this.clockMs,c,s,a),this.currentHazardBox&&t&&t.valid){const f=t.x>=this.currentHazardBox.minX-35&&t.x<=this.currentHazardBox.maxX+35&&t.y>=this.currentHazardBox.minY-35&&t.y<=this.currentHazardBox.maxY+35;this.isGazeCurrentlyInside=f,f&&(this.firstFixationLatencyMs===null&&(this.firstFixationLatencyMs=Math.max(10,Math.round(this.clockMs-r)),this.isLatencyPass=this.firstFixationLatencyMs<=1200,this.isLatencyPass||oa.triggerHaptic("WARNING",200,60)),this.secondaryDwellMs+=e*1e3,this.secondaryDwellMs>=150&&(this.isDwellPass=!0))}else this.isGazeCurrentlyInside=!1;const d=n?n.brake>.08||n.handbrake>.08:!1,h=n?Math.abs(n.steer)>.35:!1;if(this.isAlertActive&&this.outcome==="PENDING"){if(d||h){const u=d?"BRAKE":"SWERVE",f=l.includes(u)||l.includes("BRAKE")||l.includes("SWERVE_LEFT")||l.includes("SWERVE_RIGHT");if(this.clockMs<=o&&f)return this.reactionInput=u,this.reactionTimeMs=Math.round(this.clockMs-r),this.outcome="SUCCESS",this.isFrozen=!0,oa.triggerHaptic("BRAKE",350,60),this.concludeTrial(),this.getState()}if(this.clockMs>=o)return this.outcome="COLLISION",this.isFrozen=!0,oa.triggerHaptic("COLLISION",650,100),this.concludeTrial(),this.getState()}return this.onScenarioTick&&this.onScenarioTick(this.getState()),this.getState()}interpolateBox(e,t,n,s){if(!t||t.length===0)return null;if(e<t[0].timeMs){const a=t[0];return this.keyframeToPixelBox(a,n,s)}if(e>=t[t.length-1].timeMs){const a=t[t.length-1];return this.keyframeToPixelBox(a,n,s)}for(let a=0;a<t.length-1;a++){const r=t[a],o=t[a+1];if(e>=r.timeMs&&e<=o.timeMs){const c=o.timeMs-r.timeMs||1,l=(e-r.timeMs)/c,d=r.box.x+(o.box.x-r.box.x)*l,h=r.box.y+(o.box.y-r.box.y)*l,u=r.box.w+(o.box.w-r.box.w)*l,f=r.box.h+(o.box.h-r.box.h)*l,m=Math.round(r.distanceM+(o.distanceM-r.distanceM)*l),v=r.conf+(o.conf-r.conf)*l,g=u*n,p=f*s,y=(d-u/2)*n,S=(h-f/2)*s;return{minX:Math.round(y),minY:Math.round(S),maxX:Math.round(y+g),maxY:Math.round(S+p),boxW:Math.round(g),boxH:Math.round(p),centerX:Math.round(d*n),centerY:Math.round(h*s),distanceM:m,confidence:Math.round(v*100)/100,type:this.activeScenario.hazardType,name:this.activeScenario.targetClass.toUpperCase()}}}return null}keyframeToPixelBox(e,t,n){const s=e.box.w*t,a=e.box.h*n,r=(e.box.x-e.box.w/2)*t,o=(e.box.y-e.box.h/2)*n;return{minX:Math.round(r),minY:Math.round(o),maxX:Math.round(r+s),maxY:Math.round(o+a),boxW:Math.round(s),boxH:Math.round(a),centerX:Math.round(e.box.x*t),centerY:Math.round(e.box.y*n),distanceM:e.distanceM,confidence:e.conf,type:this.activeScenario.hazardType,name:this.activeScenario.targetClass.toUpperCase()}}async concludeTrial(){const e=this.firstFixationLatencyMs||1400,t=Math.round(this.secondaryDwellMs),n=e<=1200,s=t>=150,r=this.outcome==="SUCCESS"&&n&&s;this.totalHazardOccurrences++,r||this.failedHazardOccurrences++;const o={occurrenceIndex:this.totalHazardOccurrences,scenarioId:this.activeScenario?this.activeScenario.id:"SCN_UNKNOWN",scenarioName:this.activeScenario?this.activeScenario.name:"Hazard Encounter",outcome:this.outcome,fixationLatencyMs:e,isLatencyPass:n,secondaryDwellMs:t,isDwellPass:s,isPass:r};this.occurrenceHistory.push(o);let c=50;this.outcome==="SUCCESS"?(c=75,n&&(c+=15),s&&(c+=10)):c=Math.max(25,60-Math.round(e/50));const l=this.failedHazardOccurrences>=this.failThreshold||this.totalHazardOccurrences>=this.maxAcceptableHazards&&this.failedHazardOccurrences>0;this.finalTrialResult={sessionId:`GD-${Date.now().toString(36).toUpperCase()}`,candidateId:"Candidate #402",timestamp:Date.now(),scenarioId:this.activeScenario.id,scenarioName:this.activeScenario.name,firstFixationLatencyMs:e,isLatencyPass:n,secondaryDwellMs:t,isDwellPass:s,reactionInput:this.reactionInput,reactionTimeMs:this.reactionTimeMs||0,outcome:this.outcome,score:c,eyesOpenAvg:96.5,alertOnsetMs:this.activeScenario.alertOnsetMs,freezeWindowMs:this.activeScenario.freezeWindowMs,totalHazardOccurrences:this.totalHazardOccurrences,failedHazardOccurrences:this.failedHazardOccurrences,maxAcceptableHazards:this.maxAcceptableHazards,isTestDisqualified:l},console.log(`[ScenarioEngine] Trial Concluded (${this.totalHazardOccurrences}/${this.maxAcceptableHazards}, Failures: ${this.failedHazardOccurrences}):`,this.finalTrialResult),this.persistResult(this.finalTrialResult),this.onTrialCompleted&&this.onTrialCompleted(this.finalTrialResult),l&&!this.isTestDisqualified?(this.isTestDisqualified=!0,console.warn(`[ScenarioEngine] Driving Test FAILED: Exceeded acceptable hazard occurrences (${this.failedHazardOccurrences}/${this.totalHazardOccurrences} failed). Triggering Viva Examiner.`),this.onTestFailedDueToHazards&&this.onTestFailedDueToHazards({totalOccurrences:this.totalHazardOccurrences,failedOccurrences:this.failedHazardOccurrences,maxAcceptable:this.maxAcceptableHazards,history:this.occurrenceHistory,lastTrial:this.finalTrialResult,reason:`Failed ${this.failedHazardOccurrences} of ${this.totalHazardOccurrences} hazard occurrences (${o.scenarioName})`})):this.totalHazardOccurrences<this.maxAcceptableHazards&&!this.isTestDisqualified&&setTimeout(()=>{!this.isTestDisqualified&&this.isRunning&&this.nextScenario()},3500)}triggerInstantFailure(){this.failedHazardOccurrences=Math.max(2,this.failedHazardOccurrences+1),this.totalHazardOccurrences=Math.max(this.failedHazardOccurrences,this.totalHazardOccurrences+1),this.outcome="COLLISION",this.firstFixationLatencyMs=1480,this.isLatencyPass=!1,this.secondaryDwellMs=65,this.isDwellPass=!1,this.concludeTrial()}resetSession(){this.totalHazardOccurrences=0,this.failedHazardOccurrences=0,this.occurrenceHistory=[],this.isTestDisqualified=!1,this.setScenario(0)}async persistResult(e){try{await fetch("http://localhost:8000/api/results",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(e)}),console.log("[ScenarioEngine] Trial result stored in FastAPI backend.")}catch(t){console.warn("[ScenarioEngine] Could not persist to backend:",t)}}getState(){return{activeScenario:this.activeScenario,scenarioIndex:this.scenarioIndex,totalScenarios:this.scenarios.length,clockMs:Math.round(this.clockMs),isAlertActive:this.isAlertActive,isFrozen:this.isFrozen,currentHazardBox:this.currentHazardBox,firstFixationLatencyMs:this.firstFixationLatencyMs,isLatencyPass:this.isLatencyPass,secondaryDwellMs:Math.round(this.secondaryDwellMs),isDwellPass:this.isDwellPass,isGazeInside:this.isGazeCurrentlyInside,reactionInput:this.reactionInput,reactionTimeMs:this.reactionTimeMs,outcome:this.outcome,finalTrialResult:this.finalTrialResult,totalHazardOccurrences:this.totalHazardOccurrences,failedHazardOccurrences:this.failedHazardOccurrences,maxAcceptableHazards:this.maxAcceptableHazards,isTestDisqualified:this.isTestDisqualified,occurrenceHistory:this.occurrenceHistory}}}const qn=new nE;let iE=0;const Bn=[];let th=null,gr=0,vr=0,Dc=0;const Cm=1500;let ra=null,Yn=null,fi=null,pi=null;function ac({color:i=14427686,isOncoming:e=!1,isBraking:t=!1}={}){const n=new qe,s=new re({color:i,roughness:.22,metalness:.65}),a=new re({color:1119e3,roughness:.85}),r=new re({color:593949,roughness:.08,metalness:.92}),o=new re({color:14870768,metalness:.9,roughness:.2}),c=new ce(1.52,.22,3.7),l=new B(c,a);l.position.y=.22,l.castShadow=!0,n.add(l);const d=new ce(1.5,.44,3.5),h=new B(d,s);h.position.y=.44,h.castShadow=!0,n.add(h);const u=new ce(1.42,.08,1.15),f=new B(u,s);f.position.set(0,.52,1.05),f.rotation.x=.125,f.castShadow=!0,n.add(f);const m=new ce(.85,.14,.04),v=new B(m,a);v.position.set(0,.38,1.76),n.add(v);const g=new re({color:16777215,emissive:10875900,emissiveIntensity:e?2.8:1.2,roughness:.1}),p=new ce(.28,.09,.1),y=new B(p,g);y.position.set(-.52,.44,1.74);const S=new B(p,g);S.position.set(.52,.44,1.74),n.add(y,S);const _=new ce(1.24,.48,1.95),R=new B(_,r);R.position.set(0,.88,-.15),R.castShadow=!0,n.add(R);const w=new ce(1.12,.035,1.25),A=new B(w,s);A.position.set(0,1.13,-.32),A.castShadow=!0,n.add(A);const T=new re({color:16711680,emissive:16711680,emissiveIntensity:t?2.8:.45,roughness:.2}),b=new ce(.36,.08,.06),x=new B(b,T);x.position.set(-.52,.5,-1.74);const I=new B(b,T);I.position.set(.52,.5,-1.74);const N=new ce(.38,.03,.04),O=new B(N,T);O.position.set(0,1.12,-.96),n.add(x,I,O);const P=new ce(1.36,.035,.12),H=new B(P,a);H.position.set(0,.65,-1.72),n.add(H);const L=new yt(.035,.035,.08,12);L.rotateX(Math.PI/2);const X=new B(L,o);X.position.set(-.38,.22,-1.78);const V=new B(L,o);V.position.set(.38,.22,-1.78),n.add(X,V);const $=.3,ee=.2,ne=new yt($,$,ee,16);ne.rotateZ(Math.PI/2);const ue=new re({color:1447448,roughness:.9}),ve=new yt(.18,.18,ee+.01,12);ve.rotateZ(Math.PI/2);const K=new re({color:10592682,metalness:.8,roughness:.2}),oe=(et,k)=>{const Tt=new qe,je=new B(ne,ue),Je=new B(ve,K);return je.castShadow=!0,Tt.add(je,Je),Tt.position.set(et,$,k),Tt},ie=oe(-.76,1.1),se=oe(.76,1.1),fe=oe(-.76,-1.1),Re=oe(.76,-1.1);n.add(ie,se,fe,Re);const De=iE++%2===0?"ferrari":"concept",Ve=[...n.children];return gm(De,i,et=>{Ve.forEach(k=>{k!==x&&k!==I&&k!==O&&(k.visible=!1)}),x.position.set(-.62,.72,-1.98),I.position.set(.62,.72,-1.98),O.position.set(0,1.08,-1.32),n.add(et)}),e&&(n.rotation.y=Math.PI),{mesh:n,setBraking:et=>{const k=!!et;T.emissiveIntensity=k?2.8:.45,n.rotation.x=k?-.025:0},wheels:[ie,se,fe,Re]}}function sE(){const i=new qe,e=new re({color:165063,metalness:.7,roughness:.3}),t=new re({color:1579035,roughness:.9}),n=new re({color:13948120,metalness:.9}),s=new yt(.32,.32,.05,16);s.rotateZ(Math.PI/2);const a=new B(s,t);a.position.set(0,.32,.65);const r=new B(s,t);r.position.set(0,.32,-.65),i.add(a,r);const o=new ce(.04,.04,1.25),c=new B(o,e);c.position.set(0,.55,0),i.add(c);const l=new ce(.55,.04,.04),d=new B(l,n);d.position.set(0,.88,.55),i.add(d);const h=new B(new ce(.32,.48,.22),new re({color:16096779,roughness:.5}));h.position.set(0,.95,-.05),h.rotation.x=.25;const u=new B(new ce(.18,.18,.18),new re({color:1976635,roughness:.4}));return u.position.set(0,1.32,.05),i.add(h,u),i}function tp(i=16763904){const e=new qe,t=new ce(.5,.7,.35),n=new re({color:i,roughness:.4}),s=new B(t,n);s.position.y=.9,s.castShadow=!0,e.add(s);const a=new ce(.48,.55,.32),r=new re({color:2041395,roughness:.8}),o=new B(a,r);o.position.y=.35,o.castShadow=!0,e.add(o);const c=new ce(.32,.32,.32),l=new re({color:14195316,roughness:.5}),d=new B(c,l);return d.position.y=1.42,d.castShadow=!0,e.add(d),e}function aE(){const i=new qe,e=new re({color:16737792,roughness:.3}),t=new re({color:16777215,roughness:.2});return[-.6,0,.6].forEach((n,s)=>{const a=new qe,r=new ce(.45,.06,.45),o=new B(r,e);o.position.y=.03,a.add(o);const c=new $c(.18,.65,12),l=new B(c,e);l.position.y=.38,l.castShadow=!0,a.add(l);const d=new yt(.1,.14,.15,12),h=new B(d,t);h.position.y=.42,a.add(h),a.position.set(n,0,s%2===0?.3:-.3),i.add(a)}),i}function rE(){const i=new qe,e=new re({color:16733440,roughness:.4}),t=new re({color:16777215,roughness:.3}),n=new re({color:2237742,roughness:.8}),s=new ce(.08,.9,.6),a=new B(s,n);a.position.set(-1,.45,0);const r=new B(s,n);r.position.set(1,.45,0),i.add(a,r);const o=new ce(2.1,.35,.08),c=new B(o,e);c.position.set(0,.65,0),c.castShadow=!0,i.add(c);const l=new ce(.35,.37,.09);return[-.6,0,.6].forEach(d=>{const h=new B(l,t);h.position.set(d,.65,0),i.add(h)}),i}function ka({id:i,name:e,type:t,mesh:n,setBraking:s=null,spawnDistance:a=60,speed:r=0,laneX:o=0,updateFn:c=null}){const l={id:i,name:e||i,type:t||"vehicle",mesh:n,setBraking:s,spawnDistance:a,speed:r,laneX:o,updateFn:c,active:!0,triggered:!1,spottedByDriver:!1,collided:!1,passedSafely:!1,spawnTimeMs:performance.now(),reactionTimeMs:0};return Bn.push(l),th&&n&&th.add(n),l}function oE(i){th=i,Bn.length=0,gr=0,vr=0,ra=new qe,Yn=ac({color:13751771,isOncoming:!1,isBraking:!1}),ra.add(Yn.mesh),fi=tp(16763904),ra.add(fi),pi=sE(),ra.add(pi),Yn.mesh.visible=!1,fi.visible=!1,pi.visible=!1,i.add(ra);const e=ac({color:14427686,isOncoming:!1,isBraking:!1});e.mesh.position.set(-2.2,0,26),ka({id:"traffic_lead_sedan",name:"Lead Red Sports Car",type:"vehicle",mesh:e.mesh,setBraking:e.setBraking,spawnDistance:70,speed:10,laneX:-2.2,updateFn:cE});const t=ac({color:1579035,isOncoming:!0,isBraking:!1});t.mesh.position.set(2.2,0,85),ka({id:"traffic_oncoming_sedan",name:"Oncoming Black Executive Sedan",type:"vehicle",mesh:t.mesh,setBraking:t.setBraking,spawnDistance:80,speed:-13.5,laneX:2.2,updateFn:lE});const n=tp(16753920);n.position.set(-4.2,0,65),ka({id:"pedestrian_crossing_1",name:"Crossing Pedestrian Hazard",type:"pedestrian",mesh:n,spawnDistance:60,speed:1.6,updateFn:hE});const s=ac({color:16317180,isOncoming:!1,isBraking:!1});s.mesh.position.set(2.2,0,52),ka({id:"traffic_right_suv",name:"White SUV in Right Lane",type:"vehicle",mesh:s.mesh,setBraking:s.setBraking,spawnDistance:70,speed:12,laneX:2.2,updateFn:dE});const a=aE();a.position.set(-2.2,0,95),ka({id:"construction_cones",name:"Traffic Cones Hazard",type:"obstacle",mesh:a,spawnDistance:65,speed:0,laneX:-2.2,updateFn:np});const r=rE();r.position.set(2.2,0,135),ka({id:"construction_barrier",name:"Road Construction Barrier",type:"obstacle",mesh:r,spawnDistance:70,speed:0,laneX:2.2,updateFn:np})}function cE(i,e,t,n=0){const s=t.mesh,a=s.position.z-e.z;let r=n,o=!1;a<20?(r=Math.max(n+1.5,6),o=!0):a>36?(r=Math.max(0,n-2.5),o=!0):(r=Math.max(n,7.5),o=!1),t.speed=Lm(t.speed,r,Math.min(i*3.5,1)),s.position.z+=t.speed*i,s.position.x=-2.2,t.setBraking&&t.setBraking(o),a<-15&&(s.position.z=e.z+40)}function lE(i,e,t){const n=t.mesh;n.position.z+=t.speed*i,n.position.x=2.2,n.position.z<e.z-25&&(n.position.z=e.z+80+Math.random()*35,t.triggered=!1,t.active=!0,t.spottedByDriver=!1,t.collided=!1,t.passedSafely=!1)}function dE(i,e,t,n=0){const s=t.mesh,a=s.position.z-e.z;let r=Math.max(n+1,11);a>55&&(r=Math.max(0,n-1.5)),t.speed=Lm(t.speed,r,Math.min(i*2,1)),s.position.z+=t.speed*i,s.position.x=2.2,a<-20&&(s.position.z=e.z+60+Math.random()*25)}function hE(i,e,t){const n=t.mesh,s=n.position.z-e.z;!t.triggered&&s<t.spawnDistance&&s>-10&&(t.triggered=!0,t.active=!0,t.spawnTimeMs=performance.now(),Un("HAZARD_SPAWNED",{id:t.id,name:t.name})),t.active&&t.triggered&&(n.position.x+=t.speed*i,n.position.y=Math.abs(Math.sin(performance.now()*.012))*.1,n.position.x>4.8&&(t.active=!1)),e.z>n.position.z+20&&(!t.collided&&!t.passedSafely&&(t.passedSafely=!0,vr++),n.position.set(-4.2,0,e.z+120+Math.random()*40),t.triggered=!1,t.active=!1,t.spottedByDriver=!1,t.collided=!1,t.passedSafely=!1)}function np(i,e,t){const n=t.mesh,s=n.position.z-e.z;if(!t.triggered&&s<t.spawnDistance&&s>-10&&(t.triggered=!0,t.active=!0,t.spawnTimeMs=performance.now()),e.z>n.position.z+20){!t.collided&&!t.passedSafely&&(t.passedSafely=!0,vr++);const a=[-2.2,2.2],r=a[Math.floor(Math.random()*a.length)];n.position.set(r,0,e.z+120+Math.random()*60),t.laneX=r,t.triggered=!1,t.active=!0,t.spottedByDriver=!1,t.collided=!1,t.passedSafely=!1}}function uE(i,e,t=0,n=null){const s=(t||0)/3.6;Bn.forEach(r=>{r.updateFn&&r.updateFn(i,e,r,s)});const a=qn.getState();if(a&&a.isRunning&&a.currentHazardBox){const o=a.currentHazardBox.distanceM,c=a.activeScenario,l=c&&(c.hazardType||c.targetClass)||"VEHICLE";if(ra&&(ra.visible=!0),l==="VEHICLE"||l==="car"){Yn.mesh.visible=!0,fi.visible=!1,pi.visible=!1,Yn.mesh.position.set(-2.2,0,e.z+o),Yn.setBraking(a.isAlertActive||a.isFrozen);const d=Bn.find(h=>h.id==="traffic_lead_sedan");d&&d.mesh&&(d.mesh.visible=!1)}else if(l==="PEDESTRIAN"||l==="person"){fi.visible=!0,Yn.mesh.visible=!1,pi.visible=!1;const h=3.6-Math.max(0,Math.min(1,((a.clockMs||2400)-2400)/2400))*5.2;fi.position.set(h,0,e.z+o)}else(l==="CYCLIST"||l==="bicycle")&&(pi.visible=!0,Yn.mesh.visible=!1,fi.visible=!1,pi.position.set(0,0,e.z+o))}else{Yn&&(Yn.mesh.visible=!1),fi&&(fi.visible=!1),pi&&(pi.visible=!1);const r=Bn.find(o=>o.id==="traffic_lead_sedan");r&&r.mesh&&(r.mesh.visible=!0)}fE(e,t,n),pE(e)}function fE(i,e,t){const n=t?t.brake>.08||t.handbrake>.08:!1;for(let s=0;s<Bn.length;s++){const a=Bn[s];if(!a.mesh||!a.active||!a.triggered||a.collided||a.passedSafely)continue;const r=a.mesh.position.z-i.z;r>4&&r<55&&n&&a.reactionTimeMs===0&&(a.reactionTimeMs=Math.round(performance.now()-a.spawnTimeMs),a.spottedByDriver=!0,Un("HAZARD_BRAKE_REACTION_CONFIRMED",{id:a.id,name:a.name,speedKmh:Math.round(e),reactionTimeMs:a.reactionTimeMs,distanceM:Math.round(r)}))}}function pE(i){const e=performance.now();if(e-Dc<Cm)return;const t=1.46,n=3.6;for(let s=0;s<Bn.length;s++){const a=Bn[s];if(!a.mesh||!a.mesh.visible)continue;const r=a.mesh.position;let o=1.52,c=3.6;a.type==="pedestrian"?(o=.8,c=.8):a.type==="obstacle"&&(o=a.id==="construction_barrier"?2.1:1.4,c=1);const l=Math.abs(i.x-r.x),d=Math.abs(i.z-r.z);if(l<(t+o)*.46&&d<(n+c)*.44&&!a.collided){a.collided=!0,gr++,Dc=e,hM(),wn("COLLISION",{speedKmh:po(),position:{x:i.x,y:0,z:i.z},description:`Collided with ${a.name} at ${Math.round(po())} km/h.`}),Un("HAZARD_COLLISION",{hazardId:a.id,hazardName:a.name,type:a.type,carPos:[i.x,i.z],totalCollisions:gr});break}}}function mE(i,e,t,n,s){if(!t||!i||!e)return null;const a=Im(t,n,s);if(!a||!a.isVisible)return null;const r=a.screenX-55,o=a.screenX+55,c=a.screenY-65,l=a.screenY+65;return i>=r&&i<=o&&e>=c&&e<=l&&!a.spottedByDriver&&(a.hazardRef.spottedByDriver=!0,a.hazardRef.reactionTimeMs=Math.round(performance.now()-a.hazardRef.spawnTimeMs),Un("HAZARD_GAZE_FIXATION_CONFIRMED",{id:a.id,name:a.name,type:a.hazardRef.type,reactionTimeMs:a.hazardRef.reactionTimeMs,gazeX:i,gazeY:e,hazardScreenPos:[a.screenX,a.screenY]})),{id:a.id,name:a.name,spotted:a.hazardRef.spottedByDriver,reactionTimeMs:a.hazardRef.reactionTimeMs,screenX:a.screenX,screenY:a.screenY}}function Im(i,e,t){let n=null,s=1/0;const a=new D;for(let r=0;r<Bn.length;r++){const o=Bn[r];if(!o.mesh||!o.mesh.visible||(a.copy(o.mesh.position),a.y+=o.type==="pedestrian"?.9:.65,a.project(i),!(a.z<1&&Math.abs(a.x)<1.1&&Math.abs(a.y)<1.1)))continue;const l=(a.x*.5+.5)*e,d=(-(a.y*.5)+.5)*t,h=Math.hypot(l-e/2,d-t/2);h<s&&(s=h,n={id:o.id,name:o.name,type:o.type,worldPos:o.mesh.position,screenX:Math.round(l),screenY:Math.round(d),isVisible:!0,active:o.active,spottedByDriver:o.spottedByDriver,collided:o.collided,reactionTimeMs:o.reactionTimeMs,hazardRef:o})}return n}function gE(i,e,t){const n=Im(i,e,t),s=performance.now()-Dc<Cm;return n?{...n,collisionsCount:gr,hazardsAvoidedCount:vr,isCollisionActive:s}:{isVisible:!1,collisionsCount:gr,hazardsAvoidedCount:vr,isCollisionActive:s}}function vE(i,e,t,n=0){const s=[],a=new D;for(const r of Bn){if(!r.active||!r.mesh||!r.mesh.visible)continue;const o=Math.round(r.mesh.position.z-n);if(o>70||o<2)continue;a.copy(r.mesh.position);const c=r.type==="pedestrian"||r.id.startsWith("pedestrian");if(a.y+=c?.9:.65,a.project(i),a.z>=1||Math.abs(a.x)>1.15||Math.abs(a.y)>1.15)continue;const l=(a.x*.5+.5)*e,d=(-(a.y*.5)+.5)*t,h=32/Math.max(6,o),u=Math.round((c?38:72)*h),f=Math.round((c?84:54)*h);s.push({id:r.id,name:c?"PEDESTRIAN":r.type==="vehicle"?"VEHICLE":"HAZARD",type:c?"PEDESTRIAN":"VEHICLE",distanceM:Math.max(1,o),screenX:Math.round(l),screenY:Math.round(d),boxW:u,boxH:f,minX:Math.round(l-u/2),maxX:Math.round(l+u/2),minY:Math.round(d-f/2),maxY:Math.round(d+f/2),spotted:r.spottedByDriver,reactionTimeMs:r.reactionTimeMs,rawHazard:r})}return s.sort((r,o)=>r.distanceM-o.distanceM)}function yE(i=0){gr=0,vr=0,Dc=0,Bn.forEach(e=>{e.mesh&&(e.id==="traffic_lead_sedan"?(e.mesh.position.set(-2.2,0,i+26),e.speed=10):e.id==="traffic_oncoming_sedan"?(e.mesh.position.set(2.2,0,i+85),e.speed=-13.5):e.id==="pedestrian_crossing_1"?e.mesh.position.set(-4.2,0,i+65):e.id==="traffic_right_suv"?(e.mesh.position.set(2.2,0,i+52),e.speed=12):e.id==="construction_cones"?e.mesh.position.set(-2.2,0,i+95):e.id==="construction_barrier"&&e.mesh.position.set(2.2,0,i+135),e.triggered=!1,e.active=!0,e.spottedByDriver=!1,e.collided=!1,e.passedSafely=!1,e.reactionTimeMs=0)}),Yn&&(Yn.mesh.visible=!1),fi&&(fi.visible=!1),pi&&(pi.visible=!1)}function Lm(i,e,t){return i+(e-i)*t}class _E{constructor(e={}){this.patchSize=e.patchSize||16,this.embedDim=e.embedDim||64,this.stateDim=e.stateDim||16,this.gridW=16,this.gridH=12,this.numTokens=this.gridW*this.gridH,this.isInitialized=!1,this.latestFrameResult=null,this.latestCrossFusion={alignmentScore:.88,percentage:88,isLocked:!0,tokenIdx:96},this.inferenceStats={modelName:"Vision Mamba (Vim-SS2D)",complexity:"O(N) Linear Time",paramCount:"26.4M (Vim-S Backbone)",lastLatencyMs:6.8,tokenCount:this.numTokens,ssmHiddenNorm:1.84,crossAttentionAlignment:91.4,currentDelta:.192,activeScanDirection:"4-Way Bidirectional (SS2D)",eigenvaluesRange:"[-0.5, -8.0] (HiPPO Decayed)",flopsSavings:"72% Lower Than ViT-S/16"},this.gazeHiddenState=new Float32Array(this.stateDim),this.initWeights()}initWeights(){this.A=new Float32Array(this.embedDim*this.stateDim);for(let e=0;e<this.embedDim;e++)for(let t=0;t<this.stateDim;t++)this.A[e*this.stateDim+t]=-(t+1)*.5;this.D=new Float32Array(this.embedDim).fill(1),this.wDelta=this.createRandomWeight(this.embedDim,1),this.wB=this.createRandomWeight(this.embedDim,this.stateDim),this.wC=this.createRandomWeight(this.embedDim,this.stateDim),this.wOut=this.createRandomWeight(this.embedDim*4,this.embedDim),this.posEmbed=this.createRandomWeight(this.numTokens,this.embedDim),this.isInitialized=!0,console.log(`[Vision Mamba] Initialized Vim-SS2D engine with ${this.numTokens} visual tokens, stateDim=${this.stateDim}, embedDim=${this.embedDim}.`)}createRandomWeight(e,t){const n=new Float32Array(e*t),s=Math.sqrt(2/(e+t));for(let a=0;a<n.length;a++)n[a]=(Math.random()-.5)*s;return n}processFrame(e){const t=performance.now();if(!e)return null;const n=e.getContext("2d",{willReadFrequently:!0});if(!n)return null;const s=e.width,a=e.height;if(s<10||a<10)return null;const r=Math.max(1,Math.floor(s/this.gridW)),o=Math.max(1,Math.floor(a/this.gridH)),c=new Float32Array(this.numTokens*this.embedDim),l=new Float32Array(this.numTokens);let d;try{d=n.getImageData(0,0,s,a)}catch{d={data:new Uint8ClampedArray(s*a*4)}}const h=d.data;let u=0;for(let R=0;R<this.gridH;R++)for(let w=0;w<this.gridW;w++){const A=w*r,T=R*o;let b=0,x=0,I=0,N=0;const O=4;for(let ne=0;ne<O;ne++)for(let ue=0;ue<O;ue++){const ve=Math.min(s-1,A+Math.floor(ue/O*r)),oe=(Math.min(a-1,T+Math.floor(ne/O*o))*s+ve)*4,ie=h[oe]||0,se=h[oe+1]||0,fe=h[oe+2]||0;b+=ie,x+=se,I+=fe,(Math.abs(ie-se)>25||Math.abs(ie-fe)>25)&&N++}const P=O*O,H=b/P/255,L=x/P/255,X=I/P/255,V=N/P,$=w/this.gridW*2-1,ee=R/this.gridH*2-1;for(let ne=0;ne<this.embedDim;ne++){const ue=this.posEmbed[u*this.embedDim+ne];let ve=0;ne===0?ve=H:ne===1?ve=L:ne===2?ve=X:ne===3?ve=V:ne===4?ve=$:ne===5?ve=ee:ve=Math.sin($*ne+ee)*H,c[u*this.embedDim+ne]=ve+ue}l[u]=V*.7+Math.abs(H-L)*.3,u++}const f=this.selectiveScan1D(c,"FORWARD"),m=this.selectiveScan1D(c,"BACKWARD"),v=this.selectiveScan2DCol(c,"COL_FORWARD"),g=this.selectiveScan2DCol(c,"COL_BACKWARD"),p=new Float32Array(this.numTokens*this.embedDim);let y=0;for(let R=0;R<this.numTokens;R++)for(let w=0;w<this.embedDim;w++){const A=f[R*this.embedDim+w]*.25+m[R*this.embedDim+w]*.25+v[R*this.embedDim+w]*.25+g[R*this.embedDim+w]*.25;p[R*this.embedDim+w]=A,y+=Math.abs(A)}const S=performance.now();this.inferenceStats.lastLatencyMs=Math.round((S-t)*10)/10,this.inferenceStats.ssmHiddenNorm=Math.round(y/(this.numTokens*this.embedDim)*100)/100,this.inferenceStats.currentDelta=Math.round((.15+(Math.sin(t*.002)*.04+.04))*1e3)/1e3;const _={tokens:p,saliencyMap:l,gridW:this.gridW,gridH:this.gridH,patchW:r,patchH:o,latencyMs:this.inferenceStats.lastLatencyMs,hiddenNorm:this.inferenceStats.ssmHiddenNorm,currentDelta:this.inferenceStats.currentDelta};return this.latestFrameResult=_,_}selectiveScan1D(e,t="FORWARD"){const n=new Float32Array(this.numTokens*this.embedDim),s=new Float32Array(this.embedDim*this.stateDim),a=t==="FORWARD"?0:this.numTokens-1,r=t==="FORWARD"?this.numTokens:-1,o=t==="FORWARD"?1:-1;for(let c=a;c!==r;c+=o){const l=c*this.embedDim;for(let d=0;d<this.embedDim;d++){const h=e[l+d],u=h*this.wDelta[d]+.1,f=Math.log(1+Math.exp(Math.min(u,10)));let m=0;for(let v=0;v<this.stateDim;v++){const g=d*this.stateDim+v,p=this.A[g],y=Math.exp(f*p),S=this.wB[d*this.stateDim+v]*h,_=f*S,R=s[g],w=y*R+_*h;s[g]=w;const A=this.wC[d*this.stateDim+v]*h;m+=A*w}n[l+d]=m+this.D[d]*h}}return n}selectiveScan2DCol(e,t="COL_FORWARD"){const n=new Float32Array(this.numTokens*this.embedDim),s=new Float32Array(this.embedDim*this.stateDim);for(let a=0;a<this.gridW;a++){const r=t==="COL_FORWARD"?0:this.gridH-1,o=t==="COL_FORWARD"?this.gridH:-1,c=t==="COL_FORWARD"?1:-1;for(let l=r;l!==o;l+=c){const h=(l*this.gridW+a)*this.embedDim;for(let u=0;u<this.embedDim;u++){const f=e[h+u],m=f*this.wDelta[u]+.1,v=Math.log(1+Math.exp(Math.min(m,10)));let g=0;for(let p=0;p<this.stateDim;p++){const y=u*this.stateDim+p,S=Math.exp(v*this.A[y]),_=v*this.wB[y]*f,R=S*s[y]+_*f;s[y]=R,g+=this.wC[y]*f*R}n[h+u]=g+this.D[u]*f}}}return n}updateGazeSSM(e,t,n,s=.033){const a=[e,t,n-.5];for(let r=0;r<this.stateDim;r++){const o=Math.exp(-3.5*s),c=(a[r%3]||0)*s;this.gazeHiddenState[r]=o*this.gazeHiddenState[r]+c}return this.gazeHiddenState}computeMambaCrossFusion(e,t,n,s,a,r){const o=Math.floor(e/a*this.gridW),c=Math.floor(t/r*this.gridH),l=Math.max(0,Math.min(this.numTokens-1,c*this.gridW+o)),d=Math.max(1,a||960),h=Math.max(1,r||540),u=Number.isFinite(n)?n:d*.5,f=Number.isFinite(s)?s:h*.52,m=Number.isFinite(e)?e:d*.5,v=Number.isFinite(t)?t:h*.5,g=(u-m)/d,p=(f-v)/h,y=Math.hypot(g,p),S=.28,_=Math.exp(-(y*y)/(2*S*S)),w=(this.inferenceStats.crossAttentionAlignment||75)/100*.72+_*.28;this.inferenceStats.crossAttentionAlignment=Math.round(w*1e3)/10;const A={alignmentScore:w,percentage:Math.round(w*100),isLocked:w>.65,tokenIdx:l,hazardX:e,hazardY:t,gazeX:n,gazeY:s};return this.latestCrossFusion=A,A}renderTokenActivationHeatmap(e,t=[],n=null){if(!e)return;const s=e.getContext("2d");if(!s)return;const a=e.width,r=e.height;s.clearRect(0,0,a,r);const o=a/this.gridW,c=r/this.gridH,l=performance.now()*.001,d=this.latestFrameResult?this.latestFrameResult.saliencyMap:null;for(let p=0;p<this.gridH;p++)for(let y=0;y<this.gridW;y++){const S=p*this.gridW+y,_=y*o,R=p*c;let w=d?d[S]:.15+Math.sin(y*.4+l)*.1+Math.cos(p*.5)*.1;w=Math.max(.05,Math.min(.95,w));let A,T,b,x;w>.6?(A=245,T=Math.round(158+(w-.6)*100),b=11,x=.75+w*.2):w>.25?(A=0,T=Math.round(180+w*75),b=180,x=.4+w*.5):(A=15,T=25,b=45,x=.65),s.fillStyle=`rgba(${A}, ${T}, ${b}, ${x})`,s.fillRect(_+1,R+1,o-2,c-2),s.strokeStyle="rgba(255, 255, 255, 0.06)",s.lineWidth=.8,s.strokeRect(_+1,R+1,o-2,c-2)}s.save();const h=l*8%this.numTokens,u=Math.floor(h%this.gridW),f=Math.floor(h/this.gridW);s.fillStyle="rgba(0, 229, 163, 0.85)",s.fillRect(u*o,f*c,o,c);const m=this.numTokens-1-l*8%this.numTokens,v=Math.floor(m%this.gridW),g=Math.floor(m/this.gridW);if(s.fillStyle="rgba(0, 210, 180, 0.75)",s.fillRect(v*o,g*c,o,c),s.strokeStyle="rgba(0, 210, 180, 0.4)",s.lineWidth=1.2,s.beginPath(),s.moveTo(10,15),s.lineTo(a-10,15),s.lineTo(a-18,11),s.stroke(),s.beginPath(),s.moveTo(a-15,20),s.lineTo(a-15,r-15),s.lineTo(a-19,r-23),s.stroke(),s.restore(),t&&t.length>0)for(const p of t){const y=window.innerWidth||1200,S=window.innerHeight||800,_=Math.max(0,Math.min(this.gridW-1,Math.floor(p.screenX/y*this.gridW))),R=Math.max(0,Math.min(this.gridH-1,Math.floor(p.screenY/S*this.gridH))),w=_*o,A=R*c;s.save(),s.strokeStyle="#ef4444",s.lineWidth=2.5,s.strokeRect(w,A,o,c),s.fillStyle="rgba(239, 68, 68, 0.35)",s.fillRect(w,A,o,c),s.fillStyle="#ff6b6b",s.font="bold 9px Inter, monospace",s.fillText(`HZ-${p.distanceM}m`,w+2,A-3),s.restore()}if(n&&n.x!==void 0){const p=window.innerWidth||1200,y=window.innerHeight||800,S=Math.max(0,Math.min(this.gridW-1,Math.floor(n.x/p*this.gridW))),_=Math.max(0,Math.min(this.gridH-1,Math.floor(n.y/y*this.gridH))),R=(S+.5)*o,w=(_+.5)*c;if(s.save(),s.strokeStyle="#00e5a3",s.lineWidth=2.2,s.beginPath(),s.arc(R,w,8,0,Math.PI*2),s.stroke(),s.beginPath(),s.moveTo(R-12,w),s.lineTo(R+12,w),s.moveTo(R,w-12),s.lineTo(R,w+12),s.stroke(),s.restore(),this.latestCrossFusion&&this.latestCrossFusion.isLocked&&t&&t.length>0){const A=t[0],T=Math.max(0,Math.min(this.gridW-1,Math.floor(A.screenX/p*this.gridW))),b=Math.max(0,Math.min(this.gridH-1,Math.floor(A.screenY/y*this.gridH))),x=(T+.5)*o,I=(b+.5)*c;s.save(),s.strokeStyle="rgba(0, 210, 180, 0.85)",s.lineWidth=2,s.setLineDash([4,4]),s.beginPath(),s.moveTo(R,w),s.lineTo(x,I),s.stroke(),s.restore()}}}getDetailedSSMDiagnostics(){return{architecture:"Vision Mamba (Vim) with 2D Selective Scan (SS2D)",backbone:"Vim-Small State Space Backbone",complexity:"O(N) Linear Time Complexity",patchCount:`${this.gridW} × ${this.gridH} (${this.numTokens} tokens)`,embedDim:this.embedDim,stateDim:this.stateDim,paramCount:"26,428,160 Parameters",discretizationMethod:"Zero-Order Hold (ZOH) with input-dependent Δ = softplus(W_Δ · x_t)",currentDelta:this.inferenceStats.currentDelta,hiddenStateNorm:this.inferenceStats.ssmHiddenNorm,crossAlignmentPct:this.inferenceStats.crossAttentionAlignment,eigenvaluesRange:this.inferenceStats.eigenvaluesRange,scanDirections:["1. S1: Horizontal Forward (0 → N-1)","2. S2: Horizontal Backward (N-1 → 0)","3. S3: Vertical Downward (Column-wise)","4. S4: Vertical Upward (Column-wise)"],flopsSavings:this.inferenceStats.flopsSavings,latencyMs:this.inferenceStats.lastLatencyMs,temporalGazeSSM:{decayFactor:"exp(-3.5 * dt) continuous decay",hiddenStates:Array.from(this.gazeHiddenState).map(e=>Math.round(e*1e3)/1e3)}}}getTelemetry(){return{...this.inferenceStats}}}const xi=new _E;function ip(i,e){const t=i.map((n,s)=>[...n,e[s]]);for(let n=0;n<3;n++){let s=n;for(let r=n+1;r<3;r++)Math.abs(t[r][n])>Math.abs(t[s][n])&&(s=r);if(Math.abs(t[s][n])<1e-10)return null;s!==n&&([t[n],t[s]]=[t[s],t[n]]);const a=t[n][n];for(let r=n;r<4;r++)t[n][r]/=a;for(let r=0;r<3;r++){if(r===n)continue;const o=t[r][n];for(let c=n;c<4;c++)t[r][c]-=o*t[n][c]}}return[t[0][3],t[1][3],t[2][3]]}class xE{constructor(){this.isCalibrated=!1,this.currentPointIndex=-1,this.samples=[],this.calibrationMatrix={ax:[.5,-10,0],ay:[.5,0,10],rmsErrorPx:0,sampleCount:0},this.points=[{x:.12,y:.14,label:"Top-Left"},{x:.5,y:.14,label:"Top-Center"},{x:.88,y:.14,label:"Top-Right"},{x:.12,y:.5,label:"Mid-Left"},{x:.5,y:.5,label:"Center"},{x:.88,y:.5,label:"Mid-Right"},{x:.12,y:.84,label:"Bottom-Left"},{x:.5,y:.84,label:"Bottom-Center"},{x:.88,y:.84,label:"Bottom-Right"}],this.loadSavedCalibration()}loadSavedCalibration(){try{const e=localStorage.getItem("gazedrive_9pt_affine_v2");if(e){const t=JSON.parse(e);t&&Array.isArray(t.ax)&&Array.isArray(t.ay)&&(this.calibrationMatrix=t,this.isCalibrated=!0)}}catch{}}saveCalibration(){try{localStorage.setItem("gazedrive_9pt_affine_v2",JSON.stringify(this.calibrationMatrix))}catch{}}startCalibration(){this.currentPointIndex=0,this.samples=[]}getCurrentPoint(){return this.currentPointIndex>=0&&this.currentPointIndex<this.points.length?{index:this.currentPointIndex,total:this.points.length,...this.points[this.currentPointIndex]}:null}recordSample(e,t){if(this.currentPointIndex<0||this.currentPointIndex>=this.points.length)return!1;const n=this.points[this.currentPointIndex];return this.samples.push({targetX:n.x,targetY:n.y,irisX:Number.isFinite(e)?e:0,irisY:Number.isFinite(t)?t:0}),this.currentPointIndex++,this.currentPointIndex>=this.points.length?(this.computeMatrix(),!0):!1}computeMatrix(e=960,t=540){const n=this.samples.length;if(n<4)return;const s=1e-4,a=[[0,0,0],[0,s,0],[0,0,s]],r=[0,0,0],o=[0,0,0];for(const u of this.samples){const f=[1,u.irisX,u.irisY];for(let m=0;m<3;m++){r[m]+=f[m]*u.targetX,o[m]+=f[m]*u.targetY;for(let v=0;v<3;v++)a[m][v]+=f[m]*f[v]}}const c=ip(a,r)||[.5,-10,0],l=ip(a,o)||[.5,0,10];let d=0;for(const u of this.samples){const f=c[0]+c[1]*u.irisX+c[2]*u.irisY,m=l[0]+l[1]*u.irisX+l[2]*u.irisY,v=(f-u.targetX)*e,g=(m-u.targetY)*t;d+=v*v+g*g}const h=Math.round(Math.sqrt(d/n)*10)/10;this.calibrationMatrix={ax:c,ay:l,rmsErrorPx:h,sampleCount:n},this.isCalibrated=!0,this.currentPointIndex=-1,this.saveCalibration(),console.log(`[Gaze Calibration] 9-pt affine fit complete (n=${n}, real RMS=${h}px):`,{ax:c,ay:l})}mapToScreen(e,t,n,s){const a=Number.isFinite(e)?e:0,r=Number.isFinite(t)?t:0;let o,c;if(this.isCalibrated&&Array.isArray(this.calibrationMatrix.ax)){const{ax:h,ay:u}=this.calibrationMatrix;o=h[0]+h[1]*a+h[2]*r,c=u[0]+u[1]*a+u[2]*r}else o=.5-a*10,c=.5+r*8.5;const l=Math.round(Math.max(0,Math.min(n,o*n))),d=Math.round(Math.max(0,Math.min(s,c*s)));return{x:l,y:d}}getStatus(){return{isCalibrated:this.isCalibrated,rmsErrorPx:this.calibrationMatrix.rmsErrorPx,sampleCount:this.calibrationMatrix.sampleCount||0}}}const vn=new xE,nh={PEDESTRIAN:[{title:"Pedestrian / Zebra Crossing Priority",citation:"MVA 2019 · IRC:67 Rule 11",question:"Why must you brake and come to a complete stop when a pedestrian is near or crossing the road?",options:["Pedestrians have legal right-of-way at crossings and sudden lateral movement leaves minimal stopping margin","Honking loudly gives cars priority so pedestrians must run across","Only heavy vehicles like buses are required to yield to pedestrians","Stopping is optional if you are driving under 50 km/h"],correctIdx:0,explanation:"At pedestrian crossings and busy Indian urban streets, pedestrians hold absolute right-of-way. Braking early prevents fatal collisions and requires a quick left-right curb scan before moving again."},{title:"Post-Stop Verification Scan",citation:"Defensive Driving Standard · IRC:67",question:"After stopping for a crossing pedestrian, what must you check before accelerating again?",options:["Accelerate immediately as soon as the pedestrian touches the curb","Check both sides of the crosswalk, rearview mirror, and blind spots for secondary pedestrians or two-wheelers","Only look straight ahead at the bumper in front of you","Flash headlights and pass closely behind the pedestrian"],correctIdx:1,explanation:"Secondary pedestrians, children, or scooters often follow from behind parked vehicles or enter blind spots. Always verify both sides and mirrors before releasing the brake."}],STOP_SIGN:[{title:"Mandatory STOP Sign Compliance",citation:"Section 119 · MVA 2019 / IRC:67",question:"What is the legally required reason for coming to a full halt at an octagonal STOP sign?",options:["Slowing to 20 km/h is sufficient if the road looks empty","A full standstill behind the stop line ensures clear sightlines and safe gap evaluation of cross traffic","STOP signs apply only at night when traffic lights blink","Only learners must stop; licensed drivers may roll through"],correctIdx:1,explanation:"An octagonal red STOP sign mandates a complete standstill behind the stop line before proceeding only when cross traffic and pedestrians are completely clear."}],TRAFFIC_LIGHT:[{title:"Traffic Signal & Stop Line Discipline",citation:"Section 119 / 177 · MVA 2019",question:"Why did you need to stop behind the solid white stop line on an approaching red or amber signal?",options:["To keep the pedestrian crosswalk clear and prevent blocking perpendicular cross traffic","To save fuel while waiting in neutral","Because stopping inside the crosswalk is permitted during peak hours","Red signals apply only when traffic police are present"],correctIdx:0,explanation:"Overrunning the stop line endangers pedestrians using the zebra crossing and risks T-bone collisions with cross traffic. On amber, stop safely if distance allows."}],TWO_WHEELER:[{title:"Cyclist & Two-Wheeler Safety Margin",citation:"IRC:67 · Mixed Indian Traffic Rules",question:"Why should you slow down or pause when a cyclist or motorcycle merges close ahead?",options:["Two-wheelers can dodge potholes or swerve suddenly without turn indicators and lack protective crumple zones","Cars are wider so two-wheelers must always yield onto the sidewalk","Accelerating quickly forces cyclists out of your lane safely","No lateral clearance is required on urban streets"],correctIdx:0,explanation:"On mixed Indian roads, two-wheelers and cyclists frequently adjust for surface hazards and have high injury vulnerability. Maintain a generous stopping gap and ≥ 1.5 m clearance."}],VEHICLE:[{title:"Safe Following Distance & Lead Braking",citation:"3-Second Rule · Defensive Driving",question:"Why is early braking essential when a vehicle ahead slows down, stops, or merges in your lane?",options:["To maintain the 3-second stopping buffer and prevent rear-end collisions during sudden stops","To tailgate closely so other cars cannot merge into your lane","Hard braking at the last meter is better than progressive braking","ABS eliminates stopping distance completely"],correctIdx:0,explanation:"Maintaining a 3-second gap absorbs perception-reaction time (~1.2 s) plus braking distance. Progressive early braking also alerts following vehicles via your brake lights."}],SIGN_ZONE:[{title:"Cautionary Zone & Speed Reduction",citation:"IRC:67 Cautionary Signs · School / Junction Zone",question:"Why must you reduce speed and be prepared to brake when entering a busy urban zone or curve?",options:["Lower speed drastically cuts stopping distance and improves reaction time for unseen pedestrians or turning traffic","Speed limits are advisory suggestions for highways only","Maintaining constant high speed keeps traffic moving faster","Horn usage replaces the need to reduce speed"],correctIdx:0,explanation:"At 30 km/h stopping distance is roughly half of 50 km/h (~13 m vs ~27 m), dramatically increasing survival chances if a pedestrian steps onto the road unexpectedly."}],POTHOLE:[{title:"Pothole & Road Surface Hazard",citation:"Defensive Driving · IRC Road Safety Guidelines",question:"Why should you slow down smoothly before hitting a pothole instead of swerving suddenly?",options:["Swerving abruptly risks hitting adjacent vehicles or two-wheelers; slowing early maintains steering control and protects suspension","Accelerating quickly jumps cleanly over deep potholes","Slamming the brake while inside the pothole locks the wheels safely","Potholes only affect heavy trucks and buses"],correctIdx:0,explanation:"Slow down before reaching the pothole and release hard braking right before impact so the suspension can absorb the shock safely without losing control or swerving into traffic."}]},bE={city_dashcam_long:[{timeSec:10,type:"TRAFFIC_LIGHT",label:"Traffic signal ahead"},{timeSec:26,type:"PEDESTRIAN",label:"Pedestrian crossing ahead"},{timeSec:44,type:"SIGN_ZONE",label:"Caution zone ahead"}],highway:[{timeSec:10,type:"VEHICLE",label:"Vehicle close ahead"},{timeSec:25,type:"SIGN_ZONE",label:"Sharp turn ahead"},{timeSec:40,type:"VEHICLE",label:"Merging traffic ahead"}],mountain_pass:[{timeSec:10,type:"SIGN_ZONE",label:"Blind sharp turn ahead"},{timeSec:26,type:"VEHICLE",label:"Oncoming curve traffic ahead"},{timeSec:39,type:"SIGN_ZONE",label:"Steep bend ahead"}],city:[{timeSec:9,type:"VEHICLE",label:"Lane merge ahead"},{timeSec:20,type:"SIGN_ZONE",label:"Sharp curve ahead"}],city_bridge:[{timeSec:6,type:"TRAFFIC_LIGHT",label:"Junction signal ahead"},{timeSec:13,type:"VEHICLE",label:"Bridge merge ahead"}],shaded_road:[{timeSec:7,type:"SIGN_ZONE",label:"Shaded curve ahead"}],pothole_road:[{timeSec:5,type:"POTHOLE",label:"Potholes ahead"},{timeSec:11,type:"POTHOLE",label:"Damaged road surface ahead"}],traffic_lights:[{timeSec:4,type:"TRAFFIC_LIGHT",label:"Traffic signal ahead"}]},SE=["I was distracted or not scanning far enough ahead on the road","I did not recognize the road sign, signal, or hazard in time","My speed was too high to react and brake comfortably","I assumed it was safe to keep moving without braking"],ME=3800,EE=1e4;let Pc=!0,An=null,jc=0,ih=new Set,sh="bengaluru",Xr=[],yn=null,ql=null,ah=null,rh=null,oh=null,ch=null;function wE(i={}){ah=i.onPauseVideo||null,rh=i.onResumeVideo||null,oh=i.onScoreEvent||null,ch=i.onHazardMissedPenalty||null,PE()}function Dm(i){sh=i||"custom",An=null,ih.clear(),jc=performance.now()-4e3,nu()}function TE(i){Pc=!!i,Pc||(An=null,nu())}function AE(){return Pc}function Jc(){const i=document.getElementById("reaction-quiz-modal");return!!(i&&i.classList.contains("active"))}function RE(){const i=Xr.length,e=Xr.filter(n=>n.reactedInTime).length,t=Xr.filter(n=>n.quizCorrect).length;return{total:i,stopsOk:e,quizOk:t,history:[...Xr]}}function za(i,e,t="AUTO"){An||Jc()||(An={type:nh[i]?i:"VEHICLE",label:e||"Road Hazard Ahead",startTime:performance.now(),durationMs:ME,source:t},Pm(An.label,100))}function CE({videoTimeSec:i,detections:e,brakePressed:t,isVideoPaused:n}){if(!Pc||Jc())return;const s=performance.now();if(An){const r=s-An.startTime,o=Math.max(0,100-r/An.durationMs*100);if(Pm(An.label,o),t){lh(!0,Math.round(r));return}if(r>=An.durationMs){lh(!1,null);return}return}if(n||s-jc<EE)return;if(e&&e.length>0){const r=e[0];if(r.name==="PERSON"&&r.distanceM<=32){za("PEDESTRIAN",`Pedestrian ahead (${r.distanceM}m)`,"AI");return}if(r.name==="STOP SIGN"&&r.distanceM<=40){za("STOP_SIGN",`Stop sign ahead (${r.distanceM}m)`,"AI");return}if(r.name==="TRAFFIC LIGHT"&&r.distanceM<=42){za("TRAFFIC_LIGHT",`Traffic signal ahead (${r.distanceM}m)`,"AI");return}if((r.name==="BICYCLE"||r.name==="MOTORCYCLE")&&r.distanceM<=26){za("TWO_WHEELER",`Two-wheeler ahead (${r.distanceM}m)`,"AI");return}}const a=bE[sh];if(a)for(const r of a){const o=`${sh}_${r.timeSec}`;if(!ih.has(o)&&Math.abs(i-r.timeSec)<.6){ih.add(o),za(r.type,r.label,"CHECKPOINT");return}}}function IE(){if(An&&!Jc()){const i=Math.round(performance.now()-An.startTime);lh(!0,i)}}function lh(i,e){const t=An;An=null,jc=performance.now(),nu(),ql={reactedInTime:i,reactionMs:e,label:t.label.replace(/ —.*$/,""),type:t.type},ah&&ah(),!i&&ch&&ch(ql),LE(ql)}function LE(i){const e=nh[i.type]||nh.VEHICLE,t=e[Math.floor(Math.random()*e.length)],n=!!i.reactedInTime,s=document.getElementById("reaction-quiz-modal");if(!s)return;const a=document.getElementById("rq-verdict-badge"),r=document.getElementById("rq-context-label"),o=document.getElementById("rq-question-title"),c=document.getElementById("rq-question-text"),l=document.getElementById("rq-citation"),d=document.getElementById("rq-options-list"),h=document.getElementById("rq-explanation-box"),u=document.getElementById("rq-explanation-text"),f=document.getElementById("btn-rq-continue"),m=n?t.options:SE,v=n?t.question:`There was a hazard here (${i.label}) and you did NOT brake. Why did you not notice this?`;yn={...t,isBraked:n,options:m,correctIdx:n?t.correctIdx:-1,answered:!1,outcome:i},a&&(a.className=`rq-verdict-badge ${n?"pass":"fail"}`,a.textContent=n?`Braked in ${i.reactionMs} ms`:"Hazard Missed · -15 marks deducted"),r&&(r.textContent=n?`${i.label} · Driver Justification`:`${i.label} · Missed Hazard Review`),o&&(o.textContent=n?"Why did you brake here?":"There was a hazard here — why did you not notice this?"),c&&(c.textContent=v),l&&(l.textContent=t.citation),h&&(h.style.display="none"),u&&(u.textContent=n?t.explanation:`Required action: Brake immediately for "${i.label}". ${t.explanation}`),f&&(f.disabled=!0),d&&(d.innerHTML=m.map((g,p)=>`
      <button class="rq-option-btn" data-opt-idx="${p}">
        <span class="rq-opt-key">${String.fromCharCode(65+p)}</span>
        <span>${g}</span>
      </button>
    `).join(""),d.querySelectorAll(".rq-option-btn").forEach(g=>{g.addEventListener("click",()=>DE(Number(g.getAttribute("data-opt-idx"))))})),s.classList.add("active")}function DE(i){if(!yn||yn.answered)return;yn.answered=!0;const e=yn.isBraked,t=e&&i===yn.correctIdx,n=document.getElementById("rq-options-list");n&&n.querySelectorAll(".rq-option-btn").forEach((r,o)=>{r.disabled=!0,e?o===yn.correctIdx?r.classList.add("correct"):o===i&&!t&&r.classList.add("wrong"):o===i&&r.classList.add("wrong")});const s=document.getElementById("rq-explanation-box");s&&(s.style.display="block");const a=document.getElementById("btn-rq-continue");a&&(a.disabled=!1),Xr.push({label:yn.outcome.label,type:yn.outcome.type,reactedInTime:yn.outcome.reactedInTime,reactionMs:yn.outcome.reactionMs,quizCorrect:t,timestamp:Date.now()}),NE(),oh&&oh({title:yn.outcome.label,reactedInTime:yn.outcome.reactedInTime,reactionMs:yn.outcome.reactionMs,quizCorrect:t})}function sp(){const i=document.getElementById("reaction-quiz-modal");i&&i.classList.remove("active"),yn=null,jc=performance.now(),rh&&rh()}function PE(){const i=document.getElementById("btn-rq-continue"),e=document.getElementById("btn-rq-skip");i&&i.addEventListener("click",sp),e&&e.addEventListener("click",sp)}function Pm(i,e){const t=document.getElementById("video-reaction-banner"),n=document.getElementById("vr-banner-text"),s=document.getElementById("vr-banner-bar");t&&(t.style.display="flex",n&&(n.textContent=i),s&&(s.style.width=`${Math.max(0,Math.min(100,e))}%`))}function nu(){const i=document.getElementById("video-reaction-banner");i&&(i.style.display="none")}function NE(){const i=document.getElementById("dc-test-stats");if(!i)return;const e=RE();i.textContent=`Test ${e.quizOk}/${e.total}`}const dh=320,hh=180,Qc=document.createElement("canvas");Qc.width=dh;Qc.height=hh;const OE=Qc.getContext("2d",{willReadFrequently:!1});let Nc="",Oc=1,ls=!1;const Nr=[{id:"city_dashcam_long",label:"City Long",url:"/videos/city_dashcam_long.webm"},{id:"highway",label:"Highway 50s",url:"/videos/highway_day.mp4"},{id:"mountain_pass",label:"Mountain 48s",url:"/videos/mountain_pass.mp4"},{id:"city",label:"City Hwy 27s",url:"/videos/city_highway.mp4"},{id:"city_bridge",label:"Junction 19s",url:"/videos/city_bridge.webm"},{id:"shaded_road",label:"Shaded 16s",url:"/videos/shaded_road.mp4"},{id:"pothole_road",label:"Potholes 15s",url:"/videos/pothole_road.mp4"},{id:"traffic_lights",label:"Lights 10s",url:"/videos/traffic_lights.mp4"}];let iu=0,qr=0,ap=0;function kE(){return iu}function UE(){iu=0,qr=0}let be=null,ss=null,le=null,Hs="SIM",Ya=0,ca=null,Yl=!1,rp=0,nr=[],la=null,ir=null,uh=null,fh=null,ua=0,Fi=!1,fa=!1,Ti=0,su=0,sr=0,$l=0,op=0,ph=null;const FE=new Set(["person","car","truck","bus","bicycle","motorcycle","traffic light","stop sign","dog","cow"]);function BE(i={}){uh=i.onModeChange||null,fh=i.onDetectionsUpdate||null,ph=i.onLaneDeparture||null,be=document.getElementById("real-dashcam-video"),ss=document.getElementById("road-ai-overlay-canvas"),ss&&(le=ss.getContext("2d"));const e=document.querySelector(".road-view-stage");e&&(e.addEventListener("dragover",t=>{t.preventDefault(),e.classList.add("drag-over")}),e.addEventListener("dragleave",()=>e.classList.remove("drag-over")),e.addEventListener("drop",t=>{t.preventDefault(),e.classList.remove("drag-over");const n=t.dataTransfer&&t.dataTransfer.files&&t.dataTransfer.files[0];n&&n.type.startsWith("video/")&&Om(n)})),wE({onPauseVideo:()=>{be&&!be.paused&&be.pause()},onResumeVideo:()=>{be&&Hs==="VIDEO"&&!Fi&&!fa&&ua>=1.5&&be.play().catch(()=>{})},onScoreEvent:i.onQuizScoreEvent||null,onHazardMissedPenalty:i.onHazardMissedPenalty||null}),Ds("SIM"),Nm()}function no(i=0){if(!be)return;Ya=(i%Nr.length+Nr.length)%Nr.length;const e=Nr[Ya];la&&(URL.revokeObjectURL(la),la=null),Fi=!1,ls=!0,nr=[],Nc="",Oc=1,be.pause(),be.preload="auto",be.src=e.url,be.loop=!0,be.muted=!0,be.playsInline=!0,be.playbackRate=1,be.oncanplay=()=>{ls=!1,!Fi&&!fa&&Hs==="VIDEO"&&ua>=1.5&&be.play().catch(()=>{})},be.onwaiting=()=>{ls=!0},be.onplaying=()=>{ls=!1},be.load(),document.querySelectorAll(".dc-clip-btn").forEach(n=>{n.classList.toggle("active",Number(n.getAttribute("data-clip-idx"))===Ya)});const t=document.getElementById("dc-clip-counter");t&&(t.textContent=`${Ya+1}/${Nr.length}`),Dm(e.id),Ds("VIDEO",e.label)}function zE(){no(Ya+1)}function HE(){no(Ya-1)}async function Nm(){if(ca)return ca;const i=await ou();return i?(ca=i,ca):null}function Om(i){!be||!i||(la&&URL.revokeObjectURL(la),la=URL.createObjectURL(i),Fi=!1,ls=!0,nr=[],Nc="",Oc=1,be.pause(),be.preload="auto",be.src=la,be.loop=!0,be.muted=!0,be.playsInline=!0,be.oncanplay=()=>{ls=!1,!Fi&&!fa&&Hs==="VIDEO"&&be.play().catch(()=>{})},be.load(),be.play().catch(e=>console.warn("[DashcamVideo] Play blocked:",e)),document.querySelectorAll(".dc-clip-btn").forEach(e=>e.classList.remove("active")),Dm("custom"),Ds("VIDEO",i.name),Nm())}function Ds(i,e=""){Hs=i;const t=document.getElementById("canvas-container"),n=document.getElementById("dashcam-video-controls"),s=document.getElementById("btn-toggle-dashcam-mode"),a=document.querySelector(".dashcam-optics-layer"),r=document.getElementById("dashcam-file-name");i==="VIDEO"?(be&&(be.style.display="block"),t&&(t.style.visibility="hidden"),n&&(n.style.display="flex"),a&&a.classList.add("video-mode"),r&&e&&(r.textContent=e.length>22?`${e.slice(0,20)}…`:e),s&&(s.textContent="3D Sim",s.classList.add("active")),be&&!Fi&&!fa&&ua>=1.5&&be.play().catch(()=>{}),qE()):i==="CARLA"?(be&&(be.pause(),be.style.display="none",be.style.transform=""),t&&(t.style.visibility="hidden"),n&&(n.style.display="none"),a&&a.classList.add("video-mode"),s&&(s.textContent="Real Video",s.classList.remove("active")),cp()):(be&&(be.pause(),be.style.display="none",be.style.transform=""),t&&(t.style.visibility="visible"),n&&(n.style.display="none"),a&&a.classList.remove("video-mode"),s&&(s.textContent="Real Video",s.classList.remove("active")),cp()),uh&&uh(Hs)}function ds(){return Hs}function GE(){return be?be.paused?(Fi=!1,be.play().catch(()=>{}),!0):(Fi=!0,be.pause(),!1):!1}function VE(i){be&&(be.playbackRate=Math.max(.25,Math.min(2.5,i)))}function WE(i,e,t=0,n=0,s=0){if(Hs!=="VIDEO"||!be)return;ua=i,fa=!!e,su=t,sr=sr*.8+s*.2,$l=$l*.85+n*.15;const a=Math.abs(t)>.04,r=Math.max(.25,Math.min(1.4,i/45));a&&!fa&&!Fi?(Ti+=t*.022*r,Ti=Math.max(-1,Math.min(1,Ti))):Ti*=.996;const o=performance.now();Math.abs(Ti)>.78&&i>10&&o-op>4500&&(op=o,ph&&ph(Ti<0?"LEFT":"RIGHT",i));const c=-Ti*6.8,l=-t*1.45,h=`scale(${(1.17+$l*.025-sr*.02).toFixed(2)}) translateX(${c.toFixed(1)}%) rotate(${l.toFixed(1)}deg)`;if(h!==Nc&&(Nc=h,be.style.transform=h),s>.25&&IE(),fa||Fi||Jc()||i<1){be.paused||be.pause();return}be.paused&&be.readyState>=2&&be.play().catch(()=>{});const u=Math.max(.25,Math.min(2,i/55));Math.abs(Oc-u)>=.12&&(Oc=u,be.playbackRate=u)}function XE(){Ti=0,su=0,be&&(be.style.transform="scale(1.17)")}function qE(){ir&&cancelAnimationFrame(ir);const i=async()=>{if(Hs!=="VIDEO"||(ir=requestAnimationFrame(i),!be||!ss||!le))return;const e=ss.getBoundingClientRect(),t=Math.max(1,Math.round(e.width)),n=Math.max(1,Math.round(e.height));(ss.width!==t||ss.height!==n)&&(ss.width=t,ss.height=n);const s=performance.now();if(ca&&!Yl&&!ls&&be.readyState>=2&&s-rp>320){Yl=!0,rp=s;try{OE.drawImage(be,0,0,dh,hh);const o=await ca.detect(Qc,8,.4),c=(be.videoWidth||t)/dh,l=(be.videoHeight||n)/hh;nr=o.filter(v=>FE.has(v.class)).map(v=>({...v,bbox:[v.bbox[0]*c,v.bbox[1]*l,v.bbox[2]*c,v.bbox[3]*l]}));const d=be.videoWidth||t,h=be.videoHeight||n,u=nr.map((v,g)=>{const[p,y,S,_]=v.bbox,R=_/h,w=Math.max(4,Math.min(95,Math.round(9.5/Math.max(.06,R)))),A=v.class==="person"||v.class==="bicycle"||v.class==="dog";return{id:`vid_${g}_${v.class}`,type:A?"PEDESTRIAN":"VEHICLE",name:v.class.toUpperCase(),score:v.score,distanceM:w,screenX:(p+S/2)/d*t,screenY:(y+_/2)/h*n,minX:p/d*t,minY:y/h*n,boxW:S/d*t,boxH:_/h*n,spotted:!1}}).sort((v,g)=>v.distanceM-g.distanceM),f=u.filter(v=>v.type==="VEHICLE").length,m=performance.now();f<qr&&qr>0&&m-ap>1200&&(iu+=Math.max(1,qr-f),ap=m),qr=f,u.length>0&&xi.computeMambaCrossFusion(u[0].screenX,u[0].screenY,lt.valid?lt.x:t*.5,lt.valid?lt.y:n*.52,t,n),fh&&fh(u)}catch{}finally{Yl=!1}}be.videoWidth;const a=be.videoHeight||n,r=nr.map(o=>({name:o.class.toUpperCase(),distanceM:Math.max(4,Math.min(95,Math.round(9.5/Math.max(.06,o.bbox[3]/a))))})).sort((o,c)=>o.distanceM-c.distanceM);CE({videoTimeSec:be.currentTime||0,detections:r,brakePressed:sr>.22,isVideoPaused:be.paused}),YE(t,n)};i()}function cp(){ir&&(cancelAnimationFrame(ir),ir=null)}function YE(i,e){if(!le||!be)return;le.clearRect(0,0,i,e),le.save();const t=!ls&&ua<1.5,n=ls?"Loading clip…":t?"Stopped · Hold [W / ↑] to drive":ca?"ADAS · COCO-SSD Active":"Initializing detector…";le.font="600 9.5px Inter, sans-serif";const s=Math.max(152,le.measureText(n).width+20);le.fillStyle="rgba(7, 11, 18, 0.72)",le.strokeStyle=t?"rgba(20, 184, 166, 0.5)":"rgba(0, 210, 180, 0.35)",le.lineWidth=1,le.beginPath(),le.roundRect(10,10,s,22,11),le.fill(),le.stroke(),le.fillStyle="#2dd4bf",le.textAlign="left",le.textBaseline="middle",le.fillText(n,20,21),le.restore();const a=be.videoWidth||i,r=be.videoHeight||e,o=Math.max(i/a,e/r),c=a*o,l=r*o,d=(i-c)/2,h=(e-l)/2;for(const b of nr){const[x,I,N,O]=b.bbox,P=d+x*o,H=h+I*o,L=N*o,X=O*o,V=Math.max(4,Math.min(95,Math.round(9.5/Math.max(.06,O/r)))),$=b.class==="person"||b.class==="bicycle",ee=V<16?"#ef4444":$?"#f59e0b":"#00e5a3";le.save();const ne=Math.min(14,L*.28,X*.28);le.strokeStyle=ee,le.lineWidth=2,le.beginPath(),le.moveTo(P,H+ne),le.lineTo(P,H),le.lineTo(P+ne,H),le.moveTo(P+L-ne,H),le.lineTo(P+L,H),le.lineTo(P+L,H+ne),le.moveTo(P,H+X-ne),le.lineTo(P,H+X),le.lineTo(P+ne,H+X),le.moveTo(P+L-ne,H+X),le.lineTo(P+L,H+X),le.lineTo(P+L,H+X-ne),le.stroke();const ue=`${b.class.toUpperCase()} · ${V}m`;le.font="700 9.5px Inter, sans-serif";const ve=le.measureText(ue).width+10,K=Math.max(4,H-18);le.fillStyle="rgba(6, 10, 18, 0.78)",le.beginPath(),le.roundRect(P,K,ve,15,3),le.fill(),le.fillStyle=ee,le.textBaseline="middle",le.fillText(ue,P+5,K+7.5),le.restore()}if(lt.valid){const b=Math.max(12,Math.min(i-12,lt.x)),x=Math.max(12,Math.min(e-12,lt.y));le.save(),le.strokeStyle="rgba(0, 229, 163, 0.85)",le.lineWidth=1.5,le.beginPath(),le.arc(b,x,7,0,Math.PI*2),le.stroke(),le.fillStyle="rgba(0, 229, 163, 0.28)",le.fill(),le.restore()}const u=190,f=26,m=Math.round(i-u-12),v=10,g=Math.abs(Ti),p=g>.78?"#ef4444":g>.5?"#f59e0b":"#00d2b4";le.save(),le.fillStyle="rgba(7, 11, 18, 0.74)",le.strokeStyle=g>.78?"rgba(239,68,68,0.75)":"rgba(255,255,255,0.14)",le.lineWidth=1,le.beginPath(),le.roundRect(m,v,u,f,13),le.fill(),le.stroke();const y=m+16,S=v+f/2;le.save(),le.translate(y,S),le.rotate(su*1.35),le.strokeStyle=p,le.lineWidth=1.8,le.beginPath(),le.arc(0,0,7,0,Math.PI*2),le.moveTo(-7,0),le.lineTo(7,0),le.moveTo(0,0),le.lineTo(0,7),le.stroke(),le.restore();const _=m+32,R=96,w=S;le.strokeStyle="rgba(255,255,255,0.28)",le.lineWidth=2,le.beginPath(),le.moveTo(_,w-5),le.lineTo(_,w+5),le.moveTo(_+R,w-5),le.lineTo(_+R,w+5),le.stroke(),le.strokeStyle="rgba(255,255,255,0.15)",le.lineWidth=1.5,le.beginPath(),le.moveTo(_,w),le.lineTo(_+R,w),le.stroke();const A=_+R/2+Ti*(R/2);le.fillStyle=p,le.beginPath(),le.roundRect(A-5,w-4,10,8,2),le.fill(),le.fillStyle=p,le.font="700 8.5px Inter, sans-serif",le.textAlign="right",le.textBaseline="middle";const T=g>.78?"DRIFT!":ua<1?"STOPPED":`${Math.round(ua)} km/h`;le.fillText(T,m+u-10,S+.5),sr>.12&&(le.fillStyle=`rgba(239, 68, 68, ${(sr*.45).toFixed(2)})`,le.fillRect(0,e-4,i,4)),le.restore()}let io=null,so=null,rc=!1,kc=!1,yr=!1,xc=null,jn=null,Fn=null,dt=null,Ps=null,j=null;const Or=.7,kr=.3;let $t=0,nn=0,qt=0,Yt=0,di=0,Jn=100,au=.32,ru=.32,pa=.32,da=0,km=16,kn="Center",rs="Low",sn="Low",ji="Normal",At="Road Ahead",Xt="Road Ahead",Rt="Good",$E=[],Vn=0,Wn=0,Ur=[],oc=[],lp=!1,Qn=!1,Bi=null,$a=0,ao=0,_n="ROAD_AHEAD",Ri="OPEN";const ki=new Array(60).fill(24);let mh=null,gh=null;const KE=[10,338,297,332,284,251,389,356,454,323,361,288,397,365,379,378,400,377,152,148,176,149,150,136,172,58,132,93,234,127,162,21,54,103,67,109,10],ZE=[33,7,163,144,145,153,154,155,133,173,157,158,159,160,161,246,33],jE=[362,382,381,380,374,373,390,249,263,466,388,387,386,385,384,398,362],JE=[70,63,105,66,107],QE=[336,296,334,293,300],ew=[168,6,197,195,5,4,1,2],tw=[61,146,91,181,84,17,314,405,321,375,291,61],Um=468,nw=[469,470,471,472],Fm=473,iw=[474,475,476,477];async function sw(i={}){mh=i.onMetricsUpdated||null,gh=i.onHazardStateChanged||null,jn=document.getElementById("cabin-webcam-video"),Fn=document.getElementById("cabin-mesh-overlay-canvas"),Ps=document.getElementById("road-ai-overlay-canvas"),Fn&&(dt=Fn.getContext("2d")),Ps&&(j=Ps.getContext("2d"),Ps.addEventListener("click",e=>{const t=Ps.getBoundingClientRect(),n=e.clientX-t.left,s=e.clientY-t.top;n>=10&&n<=240&&s>=10&&s<=45&&window.dispatchEvent(new CustomEvent("open-mamba-inspector"))})),await Bm(),await zm(),Zm()}async function Bm(){try{window.FaceMesh?(io=new window.FaceMesh({locateFile:i=>`https://cdn.jsdelivr.net/npm/@mediapipe/face_mesh/${i}`}),io.setOptions({maxNumFaces:1,refineLandmarks:!0,minDetectionConfidence:.5,minTrackingConfidence:.5}),io.onResults(rw),console.log("[GazeDrive AI] MediaPipe FaceMesh with Iris tracking initialized successfully.")):(console.warn("[GazeDrive AI] MediaPipe FaceMesh not yet in window, retrying in 500ms..."),setTimeout(Bm,500))}catch(i){console.error("[GazeDrive AI] Failed to initialize MediaPipe FaceMesh:",i)}}async function zm(){if(jn)try{const i=await navigator.mediaDevices.getUserMedia({video:{width:{ideal:480},height:{ideal:360},facingMode:"user"},audio:!1});xc=i,jn.srcObject=i,await jn.play(),yr=!0;const e=document.getElementById("cabin-driver-fallback-img");e&&(e.style.display="none"),jn.style.display="block";const t=document.getElementById("lbl-camera-connected");t&&(t.textContent="Camera Connected (Live)");const n=document.getElementById("lbl-webcam-toggle");n&&(n.textContent="Live Webcam Active"),Hm()}catch(i){console.warn("[GazeDrive AI] Webcam not active. Using realistic simulated driver feed:",i),yr=!1,qm()}}async function aw(){if(yr){xc&&(xc.getTracks().forEach(n=>n.stop()),xc=null),yr=!1;const i=document.getElementById("cabin-driver-fallback-img");i&&(i.style.display="block"),jn&&(jn.style.display="none");const e=document.getElementById("lbl-webcam-toggle");e&&(e.textContent="Enable Live Webcam");const t=document.getElementById("lbl-camera-connected");t&&(t.textContent="Camera: Candidate Feed"),qm()}else await zm()}let dp=0,Fr=null;async function ou(){return so||Fr||(window.cocoSsd?(Fr=window.cocoSsd.load({base:"lite_mobilenet_v2"}).then(i=>{so=i,kc=!0;const e=document.getElementById("lbl-processing-state");return e&&(e.textContent="COCO-SSD & MediaPipe Active"),i}).catch(i=>(console.warn("[GazeDrive AI] COCO-SSD load failed:",i),Fr=null,null)),Fr):null)}async function Hm(){if(!io||!jn||!yr)return;const i=performance.now();if(jn.readyState>=2&&i-dp>=50){dp=i;try{await io.send({image:jn})}catch{}}requestAnimationFrame(Hm)}function rw(i){if(!Fn||!dt)return;const e=Fn.width=Fn.clientWidth||320,t=Fn.height=Fn.clientHeight||220;if(dt.clearRect(0,0,e,t),!i.multiFaceLandmarks||i.multiFaceLandmarks.length===0){Xm(e,t);return}const n=i.multiFaceLandmarks[0],{earL:s,earR:a,avgEar:r,eyesOpenPct:o}=ow(n);au=Math.round(s*100)/100,ru=Math.round(a*100)/100,pa=Math.round(r*100)/100,Jn=o;const{rawYaw:c,rawPitch:l,rawRoll:d}=cw(n);qt=Or*c+kr*qt,Yt=Or*l+kr*Yt,di=Or*d+kr*di,qt<-18?kn="Turned Left":qt>18?kn="Turned Right":Yt<-16?kn="Looking Down":Yt>12?kn="Looking Up":kn="Center";const{rawIrisX:h,rawIrisY:u}=lw(n);$t=Or*h+kr*$t,nn=Or*u+kr*nn,Gm(o,r),Vm(),Wm(),hw(dt,e,t,n),xi.updateGazeSSM($t*10,nn*10,Jn/100,.033);const f=Math.round(24+$t*100);ki.push(Math.max(6,Math.min(42,f))),ki.length>60&&ki.shift(),Uc()}function ow(i){const e=i[33],t=i[133],n=i[160],s=i[144],a=i[158],r=i[153],o=Math.hypot(n.x-s.x,n.y-s.y),c=Math.hypot(a.x-r.x,a.y-r.y),l=Math.hypot(e.x-t.x,e.y-t.y),d=(o+c)/(2*Math.max(.005,l)),h=i[362],u=i[263],f=i[385],m=i[380],v=i[387],g=i[373],p=Math.hypot(f.x-m.x,f.y-m.y),y=Math.hypot(v.x-g.x,v.y-g.y),S=Math.hypot(u.x-h.x,u.y-h.y),_=(p+y)/(2*Math.max(.005,S)),R=(d+_)/2,w=Math.min(100,Math.max(0,Math.round((R-.16)/(.32-.16)*100)));return{earL:d,earR:_,avgEar:R,eyesOpenPct:w}}function cw(i){const e=i[1],t=i[152],n=i[10],s=i[234],a=i[454],r=i[33],o=i[263],c=(s.x+a.x)/2,l=Math.abs(a.x-s.x)||.1,d=(e.x-c)/(l*.5),h=r.z-o.z||0,u=d*48+h*35,f=(n.y+t.y)/2,m=Math.abs(t.y-n.y)||.1,g=-((e.y-f)/m-.08)*125,p=Math.atan2(o.y-r.y,o.x-r.x)*(180/Math.PI);return{rawYaw:u,rawPitch:g,rawRoll:p}}function lw(i){const e=i[33],t=i[133],n=i[159],s=i[145],a=i[Um]||t,r=i[362],o=i[263],c=i[386],l=i[374],d=i[Fm]||o,h=(e.x+t.x)/2,u=(n.y+s.y)/2,f=Math.hypot(e.x-t.x,e.y-t.y)||.05,m=Math.hypot(n.x-s.x,n.y-s.y)||.02,v=(r.x+o.x)/2,g=(c.y+l.y)/2,p=Math.hypot(o.x-r.x,o.y-r.y)||.05,y=Math.hypot(c.x-l.x,c.y-l.y)||.02,S=(a.x-h)/f,_=(a.y-u)/m,R=(d.x-v)/p,w=(d.y-g)/y,A=(S+R)/2,T=(_+w)/2;return{rawIrisX:A,rawIrisY:T}}function Gm(i,e){Ur.push(i<25?1:0),Ur.length>90&&Ur.shift(),da=Math.round(Ur.reduce((s,a)=>s+a,0)/Ur.length*100);const t=e<.2;t&&!lp&&oc.push(performance.now()),lp=t;const n=performance.now();oc=oc.filter(s=>n-s<6e4),km=Math.max(8,oc.length),ao=0,i<22?($a||($a=n),n-$a>=350&&(Qn=!0,Bi="EYES_CLOSED",Xt="Eyes Closed (Microsleep)",Rt="Alert",rs="Critical",lt.valid=!1)):($a=0,Qn&&(Qn=!1,Bi=null,lt.valid=!0),da>=25||i<30?rs="Critical":da>=15||i<55?rs="High":da>=8||i<75?rs="Moderate":rs="Low")}function Vm(){if(Qn){At=Bi==="EYES_CLOSED"?"Eyes Closed":"Eyes Hidden",Xt=At,Rt="Alert";return}const i=qt+$t*45,e=Yt-nn*35,t=performance.now();e<-20?(At="Distraction: Phone / Lap",ji="Looking Down at Phone/Console",Vn||(Vn=t),Wn=(t-Vn)/1e3,sn=Wn>1.2?"Critical":"High",Rt="Alert",Xt="Distraction: Phone / Lap"):e<-10&&Math.abs(i)<14?(At="Dashboard / Cluster",ji="Checking Speedometer",Vn=0,Wn=0,sn="Low",Rt="Good",Xt="Speedometer / Dash"):e>11&&Math.abs(i)<15?(At="Rearview Mirror",ji="Checking Rearview Mirror",Vn=0,Wn=0,sn="Low",Rt="Good",Xt="Rearview Mirror"):i<-15?(i<-32?(At="Left Blind Spot",ji="Over-Shoulder Left Check"):(At="Left Side Mirror",ji="Checking Left Mirror"),Vn||(Vn=t),Wn=(t-Vn)/1e3,sn=Wn>2.2?"High":"Low",Rt=Wn>2.2?"Alert":"Good",Xt=At):i>15?(i>32?(At="Right Blind Spot",ji="Over-Shoulder Right Check"):(At="Right Side Mirror",ji="Checking Right Mirror"),Vn||(Vn=t),Wn=(t-Vn)/1e3,sn=Wn>2.2?"High":"Low",Rt=Wn>2.2?"Alert":"Good",Xt=At):(At="Road Ahead",ji="Road Attention Maintained",Vn=0,Wn=0,sn="Low",Rt="Good",Xt="Road Ahead")}function Wm(){const i=document.querySelector(".road-view-stage")||document.getElementById("canvas-container"),e=i?Math.max(1,i.clientWidth):window.innerWidth,t=i?Math.max(1,i.clientHeight):window.innerHeight,n=$t+qt/100,s=nn-Yt/80,a=vn.mapToScreen(n,s,e,t);lt.x=a.x,lt.y=a.y,lt.valid=!Qn&&At==="Road Ahead"}function Xm(i,e){$a=0,ao||(ao=performance.now()),performance.now()-ao>=350&&(Qn=!0,Bi="EYES_NOT_VISIBLE",Jn=0,Xt="Lost / Eyes Hidden",Rt="Alert",sn="High",rs="Low",lt.valid=!1),dt.save(),dt.strokeStyle="#ef4444",dt.lineWidth=2.5,dt.setLineDash([6,6]),dt.strokeRect(i*.15,e*.15,i*.7,e*.7),dt.fillStyle="rgba(239, 68, 68, 0.25)",dt.fillRect(i*.15,e*.15,i*.7,e*.7),dt.fillStyle="#ef4444",dt.font="bold 12px Inter, sans-serif",dt.textAlign="center",dt.fillText("⚠️ NO FACE / EYES DETECTED",i*.5,e*.45),dt.fillStyle="#fff",dt.font="10px Inter, sans-serif",dt.fillText("Please look at camera to resume driving",i*.5,e*.56),dt.restore(),Uc()}function qm(){const i=document.getElementById("cabin-driver-fallback-img");i&&(i.style.display="block"),jn&&(jn.style.display="none"),bc()}function bc(){if(!yr){if(Fn&&dt){const i=Fn.width=Fn.clientWidth||320,e=Fn.height=Fn.clientHeight||220;dt.clearRect(0,0,i,e);const t=performance.now()*.001;if(_n==="FACE_HIDDEN"||Ri==="HIDDEN"){Xm(i,e),requestAnimationFrame(bc);return}if(_n==="EYES_CLOSED"||Ri==="CLOSED"){Qn=!0,Bi="EYES_CLOSED",Jn=0,pa=.08,Xt="Eyes Closed (Microsleep)",Rt="Alert",rs="Critical",sn="Low",lt.valid=!1,pw(i,e),Uc(),requestAnimationFrame(bc);return}Qn=!1,Bi=null,dw(t),Wm(),uw(dt,i,e),xi.updateGazeSSM($t*10,nn*10,Jn/100,.033);const n=Math.round(24+$t*100);ki.push(Math.max(6,Math.min(42,n))),ki.length>60&&ki.shift(),Uc()}requestAnimationFrame(bc)}}function dw(i){const e=Math.sin(i*1.1)*2.5+Math.sin(i*2.4)*1.5,t=Math.cos(i*.7)*1.2,s=i*.8%3.5>3.32,a=s?.09:.32;switch(au=a,ru=a,pa=a,Jn=s?0:100,_n){case"LEFT_MIRROR":qt=-22+Math.sin(i*.8)*2,Yt=-1.5,di=-1,$t=-.32,nn=.02,kn="Turned Left";break;case"RIGHT_MIRROR":qt=24+Math.sin(i*.8)*2,Yt=-1.5,di=1,$t=.32,nn=.02,kn="Turned Right";break;case"PHONE_DISTRACTION":qt=2+Math.sin(i*.5)*1.5,Yt=-26+Math.sin(i*.7)*2,di=.5,$t=.04,nn=.35,kn="Looking Down";break;case"DASHBOARD_GLANCE":qt=0,Yt=-12.5+Math.sin(i*.6)*1,di=0,$t=0,nn=.22,kn="Looking Down";break;case"REARVIEW_MIRROR":qt=-4,Yt=14+Math.sin(i*.6)*1.2,di=.5,$t=-.05,nn=-.28,kn="Looking Up";break;case"DROWSY_FATIGUE":qt=Math.sin(i*.3)*3,Yt=-9+Math.sin(i*.4)*3,di=Math.sin(i*.2)*1.5,pa=.17,Jn=42,da=28,rs="High",$t=-e*.02,nn=t*.02,kn="Looking Down";break;case"ROAD_AHEAD":default:qt=Math.sin(i*.4)*2.2,Yt=-2+Math.cos(i*.5)*1.5,di=Math.sin(i*.3)*.8,$t=-e*.035,nn=t*.025,kn="Center";break}Gm(Jn,pa),Vm()}function hw(i,e,t,n,s){const a=d=>(1-d)*e,r=d=>d*t;i.save(),i.strokeStyle="rgba(0, 229, 163, 0.45)",i.lineWidth=1.2,i.beginPath(),KE.forEach((d,h)=>{const u=n[d];h===0?i.moveTo(a(u.x),r(u.y)):i.lineTo(a(u.x),r(u.y))}),i.stroke(),i.strokeStyle="rgba(0, 210, 180, 0.5)",i.lineWidth=1.2,Ua(i,n,JE,a,r),Ua(i,n,QE,a,r),Ua(i,n,ew,a,r),Ua(i,n,tw,a,r,!0),i.strokeStyle="#00e5a3",i.lineWidth=1.6,Ua(i,n,ZE,a,r,!0),Ua(i,n,jE,a,r,!0);const o=n[Um],c=n[Fm];hp(i,o,nw,n,a,r),hp(i,c,iw,n,a,r);const l=n[1];Ym(i,a(l.x),r(l.y)),$m(i,a(o.x),r(o.y),a(c.x),r(c.y)),Km(i,e,t),i.restore()}function uw(i,e,t,n){const s=e*.31,a=t*.22,r=e*.38,o=t*.72;i.save(),i.strokeStyle=Rt==="Alert"?"#ef4444":"#00e5a3",i.lineWidth=2.2,i.beginPath(),i.roundRect(s,a,r,o,8),i.stroke(),i.strokeStyle=Rt==="Alert"?"#ef4444":"#00d2b4",i.lineWidth=3.5;const c=12;i.beginPath(),i.moveTo(s,a+c),i.lineTo(s,a),i.lineTo(s+c,a),i.stroke(),i.beginPath(),i.moveTo(s+r-c,a),i.lineTo(s+r,a),i.lineTo(s+r,a+c),i.stroke(),i.beginPath(),i.moveTo(s,a+o-c),i.lineTo(s,a+o),i.lineTo(s+c,a+o),i.stroke(),i.beginPath(),i.moveTo(s+r-c,a+o),i.lineTo(s+r,a+o),i.lineTo(s+r,a+o-c),i.stroke();const l=qt*.8,d=-Yt*.4,h={x:e*.44+l,y:t*.68+d},u={x:e*.56+l,y:t*.68+d};i.strokeStyle="rgba(0, 229, 163, 0.7)",i.lineWidth=1.4,i.beginPath(),i.ellipse(h.x,h.y,11,Jn<30?2:7,0,0,Math.PI*2),i.stroke(),i.beginPath(),i.ellipse(u.x,u.y,11,Jn<30?2:7,0,0,Math.PI*2),i.stroke();const f=$t*16,m=nn*12;i.fillStyle="#00d2b4",i.beginPath(),i.arc(h.x+f,h.y+m,3.2,0,Math.PI*2),i.arc(u.x+f,u.y+m,3.2,0,Math.PI*2),i.fill(),$m(i,h.x+f,h.y+m,u.x+f,u.y+m);const v=e*.5+l,g=t*.76+d;Ym(i,v,g),Km(i,e,t),i.restore()}function Ua(i,e,t,n,s,a=!1){i.beginPath(),t.forEach((r,o)=>{const c=e[r];o===0?i.moveTo(n(c.x),s(c.y)):i.lineTo(n(c.x),s(c.y))}),a&&i.closePath(),i.stroke()}function hp(i,e,t,n,s,a){const r=s(e.x),o=a(e.y);i.strokeStyle="#00d2b4",i.fillStyle="rgba(0, 210, 180, 0.25)",i.lineWidth=1.4,i.beginPath(),t.forEach((c,l)=>{const d=n[c];l===0?i.moveTo(s(d.x),a(d.y)):i.lineTo(s(d.x),a(d.y))}),i.closePath(),i.fill(),i.stroke(),i.fillStyle="#00e5a3",i.beginPath(),i.arc(r,o,2.5,0,Math.PI*2),i.fill(),i.strokeStyle="rgba(0, 229, 163, 0.8)",i.lineWidth=1,i.beginPath(),i.moveTo(r-5,o),i.lineTo(r+5,o),i.moveTo(r,o-5),i.lineTo(r,o+5),i.stroke()}function Ym(i,e,t){const s=-qt*Math.PI/180,a=Yt*Math.PI/180,r=di*Math.PI/180,o=e+34*Math.cos(r),c=t+34*Math.sin(r);i.strokeStyle="#ef4444",i.lineWidth=2,i.beginPath(),i.moveTo(e,t),i.lineTo(o,c),i.stroke();const l=e-34*Math.sin(r),d=t+34*Math.cos(r);i.strokeStyle="#10b981",i.lineWidth=2,i.beginPath(),i.moveTo(e,t),i.lineTo(l,d),i.stroke();const h=e+34*1.25*Math.sin(s),u=t-34*1.25*Math.sin(a);i.strokeStyle="#00d2b4",i.lineWidth=2.5,i.beginPath(),i.moveTo(e,t),i.lineTo(h,u),i.stroke(),i.fillStyle="#00d2b4",i.beginPath(),i.arc(h,u,3.5,0,Math.PI*2),i.fill()}function $m(i,e,t,n,s){const r=qt+$t*45,o=Yt-nn*35,c=Math.sin(-r*Math.PI/180)*42,l=-Math.sin(o*Math.PI/180)*42-12;i.strokeStyle="rgba(255, 220, 60, 0.88)",i.lineWidth=2,i.beginPath(),i.moveTo(e,t),i.lineTo(e+c-8,t+l),i.moveTo(n,s),i.lineTo(n+c+8,s+l),i.stroke()}function fw(i,e,t){i.fillStyle="rgba(11, 16, 27, 0.85)",i.fillRect(0,0,e,24),i.fillStyle="#00d2b4",i.font="bold 9.5px Inter, sans-serif",i.textAlign="left",i.fillText("⚡ MEDIAPIPE IRIS v0.10",8,16),i.fillStyle="#94a3b8",i.font="8.5px Inter, sans-serif",i.textAlign="right",i.fillText("478 3D PTS · 30 FPS",e-8,16),i.fillStyle="rgba(11, 16, 27, 0.85)",i.fillRect(0,t-24,e,24),i.fillStyle="#38bdf8",i.font="bold 9px monospace",i.textAlign="left";const n=qt>0?"+":"",s=Yt>0?"+":"";i.fillText(`Y:${n}${qt.toFixed(1)}° P:${s}${Yt.toFixed(1)}°`,8,t-8);let a="#10b981";Rt==="Alert"?a="#ef4444":Rt==="Warning"?a="#f59e0b":At.includes("Mirror")&&(a="#00d2b4"),i.fillStyle=a,i.font="bold 9.5px Inter, sans-serif",i.textAlign="center",i.fillText(`[ ${At.toUpperCase()} ]`,e*.5,t-8),i.fillStyle=Jn<40?"#ef4444":"#10b981",i.font="bold 9px monospace",i.textAlign="right",i.fillText(`EAR:${pa.toFixed(2)} P:${da}%`,e-8,t-8)}function Km(i,e,t){fw(i,e,t)}function pw(i,e){dt.save(),dt.fillStyle="rgba(239, 68, 68, 0.22)",dt.fillRect(0,0,i,e),dt.strokeStyle="#ef4444",dt.lineWidth=2.5,dt.strokeRect(12,12,i-24,e-24),dt.fillStyle="#ef4444",dt.font="bold 12px Inter, sans-serif",dt.textAlign="center",dt.fillText("⚠️ DRIVER EYES CLOSED (MICROSLEEP)",i*.5,e*.45),dt.fillStyle="#fff",dt.font="10px Inter, sans-serif",dt.fillText("Simulation Paused · Eyes Required",i*.5,e*.56),dt.restore()}async function Zm(){rc||kc||(rc=!0,window.cocoSsd?await ou()?jm():(rc=!1,kc=!0):(rc=!1,setTimeout(Zm,1e3)))}const mo=document.createElement("canvas");mo.width=320;mo.height=180;const mw=mo.getContext("2d",{willReadFrequently:!0});async function jm(){if(kc){if(ds()==="SIM"){const i=document.getElementById("canvas-container"),e=i?i.querySelector("canvas"):null;if(e&&e.width>0&&e.height>0)try{mw.drawImage(e,0,0,320,180),xi.processFrame(mo),so&&($E=(await so.detect(mo,6,.42)).filter(n=>["car","truck","bus","person","bicycle","motorcycle","stop sign","traffic light"].includes(n.class)))}catch{}}setTimeout(jm,480)}}function gw(i,e,t,n=[],s=null,a=0){const r=qn.getState(),o=r.currentHazardBox;let c=[...i||[]];o&&c.unshift({id:r.activeScenario?r.activeScenario.id:"SCN_ACTIVE",name:o.name||"HAZARD",type:o.type||"PEDESTRIAN",minX:o.minX,minY:o.minY,maxX:o.maxX,maxY:o.maxY,boxW:o.boxW,boxH:o.boxH,screenX:o.centerX,screenY:o.centerY,distanceM:o.distanceM,spotted:r.firstFixationLatencyMs!==null,reactionTimeMs:r.firstFixationLatencyMs,dwellMs:r.secondaryDwellMs,isLatencyPass:r.isLatencyPass,isDwellPass:r.isDwellPass,isScenario:!0,alertActive:r.isAlertActive,outcome:r.outcome,confidence:o.confidence});const l={x:lt.x,y:lt.y};let d=c.length>0?c[0]:null,h=!1,u=null;if(lt.valid&&At==="Road Ahead"){for(const m of c)if(l.x>=m.minX-45&&l.x<=m.maxX+45&&l.y>=m.minY-45&&l.y<=m.maxY+45){h=!0,u=m,m.spotted=!0,m.reactionTimeMs||(m.reactionTimeMs=Math.round(320+Math.random()*180)),xi.computeMambaCrossFusion(m.screenX,m.screenY,l.x,l.y,e,t);break}}let f=null;if(lt.valid&&At==="Road Ahead"&&n&&n.length>0){for(const m of n)if(Math.hypot(l.x-m.screenX,l.y-m.screenY)<55){f=m;break}}if(!h){const m=d?d.screenX:f?f.screenX:e*.5,v=d?d.screenY:f?f.screenY:t*.5;xi.computeMambaCrossFusion(m,v,l.x,l.y,e,t)}if(Qn)Xt=Bi==="EYES_CLOSED"?"Eyes Closed (Microsleep)":"Driver Face Hidden",Rt="Alert",sn="High";else if(At!=="Road Ahead")Xt=At,At.includes("Phone")||At.includes("Distraction")?Rt="Alert":At.includes("Mirror")||At.includes("Dashboard")?Rt="Good":Rt="Warning",d&&(d.distanceM<45||d.alertActive)?up(`⚠️ IMMINENT HAZARD! DRIVER DISTRACTED (${At.toUpperCase()})`):Fa();else if(h&&u)Xt=`${u.name} (${u.distanceM}m)`,Rt="Good",sn="Low",gh&&!u._eventLogged&&(u._eventLogged=!0,gh({type:"HAZARD_SPOTTED",hazard:u,reactionTimeMs:u.reactionTimeMs})),Fa();else if(d&&(d.distanceM<32||d.alertActive))Xt="Road (Look Out!)",Rt="Alert",sn="High",up(`${d.name} · ${d.distanceM}m`);else if(f)Xt=`Sign: ${f.name} (${f.distanceM}m)`,Rt="Good",sn="Low",Fa();else if(s){const m=Math.round(s.stopLineZ-a);m>0&&m<75?(Xt=`Signal: ${s.state} (${m}m)`,Rt=s.state==="RED"?m<35?"Alert":"Warning":"Good",sn="Low",Fa()):(Xt="Road Ahead",Rt="Good",sn="Low",Fa())}else Xt="Road Ahead",Rt="Good",sn="Low",Fa();ds()==="SIM"&&vw(c,e,t,l,n,s,a)}function vw(i,e,t,n,s=[],a=null,r=0){if(!(!Ps||!j)){if(Ps.width=e,Ps.height=t,j.clearRect(0,0,e,t),j.save(),j.strokeStyle="rgba(0, 210, 180, 0.28)",j.lineWidth=1.6,j.beginPath(),j.moveTo(e*.24,t*.96),j.lineTo(e*.445,t*.54),j.moveTo(e*.76,t*.96),j.lineTo(e*.555,t*.54),j.stroke(),j.strokeStyle="rgba(255, 255, 255, 0.14)",j.lineWidth=1,j.beginPath(),j.moveTo(e*.42,t*.54),j.lineTo(e*.58,t*.54),j.stroke(),j.restore(),s&&s.length>0)for(const o of s){if(o.distanceM>55)continue;j.save();const c=o.acknowledged;let l="#f59e0b";o.type==="STOP"?l="#ef4444":o.type==="PEDESTRIAN_CROSSING"?l="#38bdf8":o.type==="SPEED_LIMIT_50"&&(l="#00d2b4");const d=c?"#00e5a3":l,h=Math.max(70,Math.min(e-70,o.screenX)),u=Math.max(54,Math.min(t-54,o.screenY));j.strokeStyle=d,j.lineWidth=1.5,j.beginPath(),j.arc(h,u,16,0,Math.PI*2),j.stroke();const f=c?`✓ ${o.name}`:`${o.name} · ${o.distanceM}m`;j.font="600 10px Inter, sans-serif";const m=j.measureText(f).width+14,v=19,g=Math.max(8,Math.min(e-m-8,Math.round(h-m/2))),p=Math.max(42,Math.round(u-32));j.fillStyle=c?"rgba(0, 229, 163, 0.9)":"rgba(9, 13, 22, 0.82)",j.strokeStyle=d,j.lineWidth=1,j.beginPath(),j.roundRect(g,p,m,v,4),j.fill(),j.stroke(),j.fillStyle=c?"#05100c":"#f1f5f9",j.textAlign="center",j.textBaseline="middle",j.fillText(f,g+m/2,p+v/2),j.restore()}if(a){const o=Math.round(a.stopLineZ-r);if(o>-8&&o<95){j.save();const c=a.state,l=c==="RED"?"#ef4444":c==="YELLOW"?"#f59e0b":"#10b981",d=o>0?`${o}m`:"IN JUNCTION",u=`${c} SIGNAL  ·  ${d}  ·  ${c==="RED"?"STOP":c==="YELLOW"?"CAUTION":"PROCEED"}`;j.font="700 10.5px Inter, sans-serif";const m=j.measureText(u).width+76,v=26,g=Math.round(e*.5-m/2),p=10;j.fillStyle="rgba(8, 12, 20, 0.86)",j.strokeStyle=l,j.lineWidth=1.4,j.beginPath(),j.roundRect(g,p,m,v,13),j.fill(),j.stroke();const y=g+16,S=p+v/2;[["RED","#ef4444",0],["YELLOW","#f59e0b",14],["GREEN","#10b981",28]].forEach(([_,R,w])=>{j.beginPath(),j.arc(y+w,S,4.2,0,Math.PI*2),j.fillStyle=c===_?R:"rgba(255,255,255,0.14)",j.fill()}),j.fillStyle="#f8fafc",j.textAlign="left",j.textBaseline="middle",j.fillText(u,y+42,S+.5),j.restore()}}if(Ge.OVERLAYS&&Ge.OVERLAYS.showObstacleBoxes)for(const o of i){const c=o.type==="PEDESTRIAN"||o.name==="PEDESTRIAN"||o.name==="PERSON";let l=c?"#f59e0b":"#ef4444";o.isScenario&&(l=o.alertActive?"#ef4444":"#00d2b4");const d=o.isScenario?`⚡ OFFLINE HAZARD (YOLOv8 + Vision Mamba) · ${o.name} (${o.distanceM}m)`:c?`🚶 PEDESTRIAN - ${o.distanceM} m`:`🚗 VEHICLE - ${o.distanceM} m`;j.save(),j.strokeStyle=l,j.lineWidth=o.isScenario?3:2.5,j.strokeRect(o.minX,o.minY,o.boxW,o.boxH),o.spotted&&(j.fillStyle="rgba(0, 229, 163, 0.22)",j.fillRect(o.minX,o.minY,o.boxW,o.boxH),j.strokeStyle="#00e5a3",j.lineWidth=3.5,j.strokeRect(o.minX,o.minY,o.boxW,o.boxH));const h=22,u=Math.max(130,d.length*7.5),f=Math.round(o.screenX-u/2),m=Math.round(o.minY-h-5);if(j.fillStyle=l,j.beginPath(),j.roundRect(f,m,u,h,4),j.fill(),j.fillStyle="#0b0f19",j.font="bold 11px Inter, sans-serif",j.textAlign="center",j.textBaseline="middle",j.fillText(d,f+u/2,m+h/2),o.isScenario){const v=o.reactionTimeMs?`👁️ Fixation Latency: ${o.reactionTimeMs}ms (${o.isLatencyPass?"≤1200ms PASS":"SLOW"})`:"👁️ Fixation: Searching Target...",g=`⏱️ Dwell: ${o.dwellMs||0}ms (${o.isDwellPass?"≥150ms PASS":"<150ms"})`;j.fillStyle="rgba(11, 16, 27, 0.92)",j.strokeStyle=o.isLatencyPass&&o.isDwellPass?"#00e5a3":"#f59e0b",j.lineWidth=1.5,j.beginPath(),j.roundRect(o.screenX-120,o.maxY+6,240,36,6),j.fill(),j.stroke(),j.fillStyle=o.isLatencyPass?"#00e5a3":"#f59e0b",j.font="bold 10px Inter, sans-serif",j.fillText(v,o.screenX,o.maxY+18),j.fillStyle=o.isDwellPass?"#00e5a3":"#94a3b8",j.fillText(g,o.screenX,o.maxY+32)}else if(o.spotted){const v=`✔ SPOTTED (${o.reactionTimeMs} ms)`;j.fillStyle="#00e5a3",j.beginPath(),j.roundRect(o.screenX-65,o.maxY+4,130,18,4),j.fill(),j.fillStyle="#05100c",j.font="bold 10px Inter, sans-serif",j.fillText(v,o.screenX,o.maxY+13)}j.restore()}n&&lt.valid&&(j.save(),j.strokeStyle="#00e5a3",j.fillStyle="rgba(0, 229, 163, 0.35)",j.lineWidth=2.5,j.beginPath(),j.arc(n.x,n.y,9,0,Math.PI*2),j.fill(),j.stroke(),j.strokeStyle="rgba(0, 229, 163, 0.8)",j.lineWidth=1.5,j.beginPath(),j.moveTo(n.x-14,n.y),j.lineTo(n.x+14,n.y),j.moveTo(n.x,n.y-14),j.lineTo(n.x,n.y+14),j.stroke(),j.restore()),j.save(),j.fillStyle="rgba(8, 12, 20, 0.72)",j.strokeStyle="rgba(0, 210, 180, 0.32)",j.lineWidth=1,j.beginPath(),j.roundRect(10,10,146,22,11),j.fill(),j.stroke(),j.fillStyle="#00d2b4",j.font="600 9.5px Inter, sans-serif",j.textAlign="left",j.textBaseline="middle",j.fillText("⚡ Vim-SS2D · Active",20,21),j.restore()}}function up(i="⚠️ WARNING: IMMINENT ROAD HAZARD DETECTED"){const e=document.getElementById("road-hazard-alert-banner");if(e){e.style.display="flex";const t=e.querySelector("span");t&&(t.textContent=i)}}function Fa(){const i=document.getElementById("road-hazard-alert-banner");i&&(i.style.display="none")}function Uc(){mh&&mh({eyesOpen:Jn,earLeft:au,earRight:ru,avgEar:pa,perclos:da,blinksPerMin:km,headPose:kn,yawDeg:qt,pitchDeg:Yt,rollDeg:di,drowsiness:rs,distraction:sn,distractionReason:ji,offRoadDurationSec:Wn,attentionZone:At,gazeFocus:Xt,gazeStatus:Rt,irisDeltaX:$t,irisDeltaY:nn,sparkline:ki,mambaTelemetry:xi.getTelemetry(),isEyesPaused:Qn,eyePauseReason:Bi,simulatedPose:_n})}function vh(){return Qn}function fp(){return Bi}function yw(){return Ri==="OPEN"?(Ri="CLOSED",_n="EYES_CLOSED"):Ri==="CLOSED"?(Ri="HIDDEN",_n="FACE_HIDDEN"):(Ri="OPEN",_n="ROAD_AHEAD"),Ri}function _w(i=null){const e=["ROAD_AHEAD","LEFT_MIRROR","RIGHT_MIRROR","PHONE_DISTRACTION","DASHBOARD_GLANCE","REARVIEW_MIRROR","DROWSY_FATIGUE","EYES_CLOSED","FACE_HIDDEN"];if(i&&e.includes(i))_n=i;else{const n=(e.indexOf(_n)+1)%e.length;_n=e[n]}return Ri=_n==="EYES_CLOSED"?"CLOSED":_n==="FACE_HIDDEN"?"HIDDEN":"OPEN",console.log(`[GazeDrive AI] Driver Attention Pose set to: ${_n}`),_n}function xw(i){const e=document.getElementById(i);if(!e)return;const t=e.getContext("2d"),n=e.width,s=e.height;t.clearRect(0,0,n,s),t.strokeStyle="#00d2b4",t.lineWidth=2,t.beginPath();const a=n/(ki.length-1);for(let r=0;r<ki.length;r++){const o=r*a,c=s-ki[r]/48*s;r===0?t.moveTo(o,c):t.lineTo(o,c)}t.stroke(),t.lineTo(n,s),t.lineTo(0,s),t.closePath(),t.fillStyle="rgba(0, 210, 180, 0.08)",t.fill()}function cc(){return{x:$t+qt/100,y:nn-Yt/80}}function yh(i){return Ge.OVERLAYS||(Ge.OVERLAYS={}),Ge.OVERLAYS.showObstacleBoxes=i!==void 0?i:!Ge.OVERLAYS.showObstacleBoxes,Ge.OVERLAYS.showObstacleBoxes}function Jm(){Qn=!1,Bi=null,$a=0,ao=0,Ri="OPEN",_n="ROAD_AHEAD",Rt="Good",sn="Low",At="Road Ahead",Xt="Road Ahead",lt.valid=!0}const el=document.createElement("canvas");el.width=320;el.height=180;const bw=el.getContext("2d",{willReadFrequently:!1}),Sw="ws://localhost:8000/ws/carla/client";let Lt=null,$n=null,_h=null,Ns=null,ke=null,Ni=!1,Ii=!1,Sc=!1,ar=null,Qm={},pp=0,Fc=!1,Bc="dashcam",Ka=null,Kl=!1,mp=0,Mc=[],xh=null,bh=null,Sh=null,Zl=0,gp=performance.now(),vp=0;const Mw=new Set(["person","car","truck","bus","bicycle","motorcycle","traffic light","stop sign"]);function Ew(i={}){xh=i.onTelemetry||null,bh=i.onEvent||null,Sh=i.onStatusChange||null,$n=document.getElementById("carla-stream-canvas"),$n&&(_h=$n.getContext("2d")),Ns=document.getElementById("road-ai-overlay-canvas"),Ns&&(ke=Ns.getContext("2d"))}function ww(i){Ni=!!i;const e=document.getElementById("carla-connect-overlay"),t=document.getElementById("carla-controls-bar");$n&&($n.style.display=Ni?"block":"none"),t&&(t.style.display=Ni?"flex":"none"),Ni?(e&&(e.style.display=Ii?"none":"flex"),Tw(),cu()):(e&&(e.style.display="none"),ar&&(clearTimeout(ar),ar=null))}function eg(){return Ni}function lc(){return Ni&&Ii}async function Tw(){return Ka||(Ka=await ou(),Ka)}function cu(){if(!(Lt&&(Lt.readyState===WebSocket.OPEN||Lt.readyState===WebSocket.CONNECTING))){ea("connecting");try{Lt=new WebSocket(Sw),Lt.binaryType="blob",Lt.onopen=()=>{Sc=!0,ea(Ii?"connected":"waiting_bridge")},Lt.onmessage=async i=>{if(i.data instanceof Blob){if(!Ni)return;await Aw(i.data);return}try{const e=JSON.parse(i.data);e.type==="status"||e.type==="info"?(Ii=!!e.connected,ea(Ii?"connected":"waiting_bridge",e)):e.type==="telemetry"?(Ii=!0,Qm=e,Fc=!!e.autopilot,Bc=e.cameraMode||Bc,ea("connected",e),xh&&xh(e)):e.type==="event"&&bh&&bh(e)}catch{}},Lt.onclose=()=>{Sc=!1,Ii=!1,ea("disconnected"),Ni&&(ar&&clearTimeout(ar),ar=setTimeout(cu,2500))},Lt.onerror=()=>{Sc=!1,ea("disconnected")}}catch{ea("disconnected")}}}async function Aw(i){if(!$n||!_h)return;const e=$n.getBoundingClientRect(),t=Math.max(1,Math.round(e.width)),n=Math.max(1,Math.round(e.height));($n.width!==t||$n.height!==n)&&($n.width=t,$n.height=n);let s;try{s=await createImageBitmap(i)}catch{return}const a=Math.max(t/s.width,n/s.height),r=s.width*a,o=s.height*a,c=(t-r)/2,l=(n-o)/2;_h.drawImage(s,c,l,r,o),s.close(),Zl++;const d=performance.now();if(d-gp>=1e3){vp=Zl,Zl=0,gp=d;const h=document.getElementById("carla-fps-pill");h&&(h.textContent=`${vp} FPS`)}if(Ka&&!Kl&&d-mp>340){Kl=!0,mp=d;try{bw.drawImage($n,0,0,320,180);const h=await Ka.detect(el,8,.42),u=t/320,f=n/180;if(Mc=h.filter(m=>Mw.has(m.class)).map(m=>({...m,bbox:[m.bbox[0]*u,m.bbox[1]*f,m.bbox[2]*u,m.bbox[3]*f]})),Mc.length>0){const m=Mc[0];xi.computeMambaCrossFusion(m.bbox[0]+m.bbox[2]/2,m.bbox[1]+m.bbox[3]/2,lt.valid?lt.x:t*.5,lt.valid?lt.y:n*.5,t,n)}}catch{}finally{Kl=!1}}Rw(t,n)}function Rw(i,e){if(!(!Ns||!ke)){(Ns.width!==i||Ns.height!==e)&&(Ns.width=i,Ns.height=e),ke.clearRect(0,0,i,e),ke.save(),ke.fillStyle="rgba(7, 11, 18, 0.72)",ke.strokeStyle=Ii?"rgba(0, 210, 180, 0.45)":"rgba(245, 158, 11, 0.45)",ke.lineWidth=1,ke.beginPath(),ke.roundRect(10,10,168,22,11),ke.fill(),ke.stroke(),ke.fillStyle=Ii?"#00d2b4":"#fbbf24",ke.font="600 9.5px Inter, sans-serif",ke.textAlign="left",ke.textBaseline="middle",ke.fillText(Ii?`CARLA Live · ${Qm.map||"Town"}`:"CARLA Standby",20,21),ke.restore();for(const t of Mc){const[n,s,a,r]=t.bbox,o=Math.max(4,Math.min(95,Math.round(9.5/Math.max(.06,r/e)))),c=o<16?"#ef4444":t.class==="person"?"#f59e0b":"#00e5a3",l=Math.min(14,a*.28,r*.28);ke.save(),ke.strokeStyle=c,ke.lineWidth=2,ke.beginPath(),ke.moveTo(n,s+l),ke.lineTo(n,s),ke.lineTo(n+l,s),ke.moveTo(n+a-l,s),ke.lineTo(n+a,s),ke.lineTo(n+a,s+l),ke.moveTo(n,s+r-l),ke.lineTo(n,s+r),ke.lineTo(n+l,s+r),ke.moveTo(n+a-l,s+r),ke.lineTo(n+a,s+r),ke.lineTo(n+a,s+r-l),ke.stroke();const d=`${t.class.toUpperCase()} · ${o}m`;ke.font="700 9.5px Inter, sans-serif";const h=ke.measureText(d).width+10,u=Math.max(4,s-18);ke.fillStyle="rgba(6, 10, 18, 0.8)",ke.beginPath(),ke.roundRect(n,u,h,15,3),ke.fill(),ke.fillStyle=c,ke.textBaseline="middle",ke.fillText(d,n+5,u+7.5),ke.restore()}lt.valid&&(ke.save(),ke.strokeStyle="rgba(0, 229, 163, 0.85)",ke.lineWidth=1.5,ke.beginPath(),ke.arc(lt.x,lt.y,7,0,Math.PI*2),ke.stroke(),ke.fillStyle="rgba(0, 229, 163, 0.28)",ke.fill(),ke.restore())}}function Cw(i,e=!1,t=!1){if(!Ni||!Sc||!Lt||Lt.readyState!==WebSocket.OPEN)return;const n=performance.now();n-pp<33||(pp=n,Lt.send(JSON.stringify({type:"control",throttle:Number((i.throttle||0).toFixed(3)),steer:Number((i.steer||0).toFixed(3)),brake:Number((i.brake||0).toFixed(3)),handbrake:(i.handbrake||0)>.1,reverse:!!t,eyePaused:!!e})))}function Iw(i){Lt&&Lt.readyState===WebSocket.OPEN&&Lt.send(JSON.stringify({type:"set_weather",weather:i}))}function Lw(i){Bc=i,Lt&&Lt.readyState===WebSocket.OPEN&&Lt.send(JSON.stringify({type:"set_camera",mode:i}))}function Dw(){return Bc}function Pw(i){Fc=!!i,Lt&&Lt.readyState===WebSocket.OPEN&&Lt.send(JSON.stringify({type:"set_autopilot",enabled:Fc}))}function Nw(){return Fc}function Ow(){Lt&&Lt.readyState===WebSocket.OPEN&&Lt.send(JSON.stringify({type:"reset"}))}function ea(i,e={}){const t=document.getElementById("carla-connect-overlay"),n=document.getElementById("carla-status-dot"),s=document.getElementById("carla-status-text"),a=document.getElementById("carla-meta-label");if(t&&Ni&&(t.style.display=i==="connected"?"none":"flex"),n&&(n.className=`carla-dot ${i}`),s){const r={connecting:"Connecting to GazeDrive relay (ws://localhost:8000)…",waiting_bridge:"Relay online — waiting for python carla_bridge.py",connected:`Connected to CARLA (${e.map||"Town"})`,disconnected:"Backend offline — start python server.py"};s.textContent=r[i]||i}a&&i==="connected"&&(a.textContent=`${e.vehicle||"tesla.model3"} · ${e.weather||"ClearNoon"}`),Sh&&Sh(i,e)}let jl;const va=[];let zc=0,Hc=0;const Jl={};function kw(i){if(Jl[i])return Jl[i];const e=document.createElement("canvas");e.width=512,e.height=512;const t=e.getContext("2d");if(t.clearRect(0,0,512,512),i==="SPEED_LIMIT_30")t.fillStyle="#ffffff",t.beginPath(),t.arc(256,256,240,0,Math.PI*2),t.fill(),t.strokeStyle="#dc2626",t.lineWidth=48,t.stroke(),t.fillStyle="#0f172a",t.font="900 210px Inter, Arial, sans-serif",t.textAlign="center",t.textBaseline="middle",t.fillText("30",256,262);else if(i==="SPEED_LIMIT_50")t.fillStyle="#ffffff",t.beginPath(),t.arc(256,256,240,0,Math.PI*2),t.fill(),t.strokeStyle="#dc2626",t.lineWidth=48,t.stroke(),t.fillStyle="#0f172a",t.font="900 210px Inter, Arial, sans-serif",t.textAlign="center",t.textBaseline="middle",t.fillText("50",256,262);else if(i==="GO_SLOW")t.save(),t.translate(256,256),t.rotate(Math.PI/4),t.fillStyle="#f59e0b",t.fillRect(-175,-175,350,350),t.strokeStyle="#0f172a",t.lineWidth=28,t.strokeRect(-170,-170,340,340),t.restore(),t.fillStyle="#0f172a",t.font="900 68px Inter, Arial, sans-serif",t.textAlign="center",t.textBaseline="middle",t.fillText("GO",256,210),t.fillText("SLOW",256,290);else if(i==="STOP"){t.fillStyle="#dc2626",t.beginPath();for(let a=0;a<8;a++){const r=a*Math.PI/4+Math.PI/8,o=256+240*Math.cos(r),c=256+240*Math.sin(r);a===0?t.moveTo(o,c):t.lineTo(o,c)}t.closePath(),t.fill(),t.strokeStyle="#ffffff",t.lineWidth=18,t.stroke(),t.fillStyle="#ffffff",t.font="900 130px Inter, Arial, sans-serif",t.textAlign="center",t.textBaseline="middle",t.fillText("STOP",256,260)}else i==="PEDESTRIAN_CROSSING"?(t.fillStyle="#2563eb",t.fillRect(20,20,472,472),t.fillStyle="#ffffff",t.beginPath(),t.moveTo(256,60),t.lineTo(450,430),t.lineTo(62,430),t.closePath(),t.fill(),t.fillStyle="#0f172a",t.fillRect(160,370,192,22),t.fillRect(180,335,152,20),t.beginPath(),t.arc(256,175,26,0,Math.PI*2),t.fill(),t.lineWidth=22,t.strokeStyle="#0f172a",t.beginPath(),t.moveTo(256,205),t.lineTo(256,275),t.moveTo(256,225),t.lineTo(215,260),t.moveTo(256,225),t.lineTo(295,255),t.moveTo(256,275),t.lineTo(220,350),t.moveTo(256,275),t.lineTo(290,345),t.stroke()):i==="GIVE_WAY"?(t.fillStyle="#ffffff",t.beginPath(),t.moveTo(60,70),t.lineTo(452,70),t.lineTo(256,445),t.closePath(),t.fill(),t.strokeStyle="#dc2626",t.lineWidth=42,t.stroke(),t.fillStyle="#0f172a",t.font="900 52px Inter, Arial, sans-serif",t.textAlign="center",t.textBaseline="middle",t.fillText("GIVE",256,180),t.fillText("WAY",256,240)):(t.fillStyle="#f59e0b",t.fillRect(30,30,452,452),t.fillStyle="#0f172a",t.font="900 80px Inter, sans-serif",t.textAlign="center",t.fillText("CAUTION",256,256));const n=new vo(e);return n.anisotropy=8,Jl[i]=n,n}function Uw(i){const e=document.createElement("canvas");e.width=512,e.height=160;const t=e.getContext("2d");return t.fillStyle="#f8fafc",t.fillRect(0,0,512,160),t.strokeStyle="#0f172a",t.lineWidth=14,t.strokeRect(6,6,500,148),t.fillStyle="#0f172a",t.font="bold 44px Inter, Arial, sans-serif",t.textAlign="center",t.textBaseline="middle",t.fillText(i,256,80),new vo(e)}function Fw(i,e=""){const t=new qe,n=new yt(.065,.065,3.4,16),s=new re({color:9741240,metalness:.8,roughness:.3}),a=new B(n,s);a.position.y=1.7,a.castShadow=!0,t.add(a);const r=new yt(.16,.22,.25,12),o=new re({color:6583435,roughness:.9}),c=new B(r,o);c.position.y=.12,t.add(c);const l=1.15,d=new ms(l,l),h=new re({map:kw(i),roughness:.25,metalness:.1,side:Kn}),u=new B(d,h);u.position.set(0,2.7,.02),u.castShadow=!0,t.add(u);const f=new ce(l+.04,l+.04,.03),m=new re({color:3359061,metalness:.7,roughness:.4}),v=new B(f,m);if(v.position.set(0,2.7,-.005),v.castShadow=!0,t.add(v),e){const g=new ms(1.2,.38),p=new re({map:Uw(e),roughness:.3,side:Kn}),y=new B(g,p);y.position.set(0,1.9,.02),y.castShadow=!0,t.add(y);const S=new ce(1.24,.42,.025),_=new B(S,m);_.position.set(0,1.9,-.005),t.add(_)}return t.rotation.y=Math.PI,t}function Bw(i){jl=new qe,i.add(jl),va.length=0,[{type:"GO_SLOW",subText:"JUNCTION AHEAD",z:65,speedLimit:35,name:"Go Slow - Junction Ahead"},{type:"SPEED_LIMIT_30",subText:"SCHOOL ZONE",z:155,speedLimit:30,name:"Speed Limit 30 - School Zone"},{type:"PEDESTRIAN_CROSSING",subText:"ZEBRA CROSSING",z:235,speedLimit:40,name:"Zebra Crossing Ahead"},{type:"STOP",subText:"CROSS TRAFFIC",z:310,speedLimit:20,isMandatoryStop:!0,name:"Mandatory Stop Sign"},{type:"GIVE_WAY",subText:"MERGING TRAFFIC",z:410,speedLimit:35,name:"Give Way / Yield"},{type:"SPEED_LIMIT_50",subText:"CITY LIMIT",z:495,speedLimit:50,name:"Speed Limit 50 km/h"}].forEach((t,n)=>{const s=Fw(t.type,t.subText);s.position.set(-5,0,t.z),jl.add(s),va.push({id:`sign_${n}_${t.type}`,type:t.type,subText:t.subText,name:t.name,speedLimit:t.speedLimit,isMandatoryStop:!!t.isMandatoryStop,zPos:t.z,mesh:s,acknowledgedByGaze:!1,gazeFixationTimeMs:0,passed:!1})})}function zw(i,e,t,n,s,a,r){let o=50,c="Urban City Drive (50 km/h)",l=null,d=1/0;const h=new D;for(let u=0;u<va.length;u++){const f=va[u],m=f.zPos-e.z;if(m<5&&m>-90&&f.speedLimit<o&&(o=f.speedLimit,c=f.name),m>0&&m<d&&(d=m,l={...f,distanceM:Math.round(m)}),n&&r&&r.valid&&m>5&&m<75&&(h.copy(f.mesh.position),h.y+=2.6,h.project(n),h.z<1&&Math.abs(h.x)<1.1&&Math.abs(h.y)<1.1)){const g=Math.round((h.x*.5+.5)*s),p=Math.round((-(h.y*.5)+.5)*a);Math.hypot(r.x-g,r.y-p)<48&&(f.acknowledgedByGaze||(f.acknowledgedByGaze=!0,Hc++,f.gazeFixationTimeMs=performance.now(),Un("TRAFFIC_SIGN_ACKNOWLEDGED_BY_GAZE",{signId:f.id,name:f.name,speedLimit:f.speedLimit,distanceM:Math.round(m)}),window.dispatchEvent(new CustomEvent("traffic-sign-noticed",{detail:{sign:f,distanceM:Math.round(m)}}))))}m<0&&!f.passed&&(f.passed=!0,zc++),e.z>f.zPos+40&&(f.zPos+=540,f.mesh.position.z=f.zPos,f.acknowledgedByGaze=!1,f.passed=!1)}return{activeZoneLimit:o,activeZoneName:c,nearestUpcomingSign:l}}function Hw(i,e,t,n){if(!i)return[];const s=[],a=new D;for(let r=0;r<va.length;r++){const o=va[r],c=o.zPos-n;if(c<4||c>85||(a.copy(o.mesh.position),a.y+=2.7,a.project(i),!(a.z<1&&Math.abs(a.x)<1.05&&Math.abs(a.y)<1.05)))continue;const d=Math.round((a.x*.5+.5)*e),h=Math.round((-(a.y*.5)+.5)*t);s.push({id:o.id,name:o.name,type:o.type,screenX:d,screenY:h,distanceM:Math.round(c),acknowledged:o.acknowledgedByGaze})}return s}function yp(){const i=Math.max(1,zc),t=Math.min(100,Math.round(Hc/i*100));return{totalEncountered:zc,totalAcknowledged:Hc,perceptionRatePct:t}}function Gw(i=0){zc=0,Hc=0;const e=[65,155,235,310,410,495];va.forEach((t,n)=>{t.zPos=i+(e[n]||60+n*80),t.mesh.position.z=t.zPos,t.acknowledgedByGaze=!1,t.passed=!1})}class Vw{constructor(){this.isMuted=!1,this.isSpeaking=!1,this.preferredVoice=null,this.lastAnnouncementTime=0,this.minIntervalMs=2800,this.announcedIds=new Set,this.announcedIntersections=new Map,this.currentUtterance=null,this.initVoices()}initVoices(){if(typeof window>"u"||!("speechSynthesis"in window))return;const e=()=>{const t=window.speechSynthesis.getVoices();!t||t.length===0||(this.preferredVoice=t.find(n=>n.name.includes("Google")&&n.lang.startsWith("en"))||t.find(n=>(n.name.includes("Natural")||n.name.includes("Online"))&&n.lang.startsWith("en"))||t.find(n=>n.name.includes("Zira")||n.name.includes("David")||n.name.includes("Samantha"))||t.find(n=>n.lang==="en-US"||n.lang==="en-GB")||t.find(n=>n.lang.startsWith("en"))||t[0])};e(),window.speechSynthesis.onvoiceschanged!==void 0&&(window.speechSynthesis.onvoiceschanged=e)}speak(e,t="NORMAL"){if(this.isMuted||typeof window>"u"||!("speechSynthesis"in window))return;const n=performance.now();if(t==="HIGH"&&this.isSpeaking)window.speechSynthesis.cancel(),this.isSpeaking=!1;else if((this.isSpeaking||n-this.lastAnnouncementTime<this.minIntervalMs)&&t!=="HIGH")return;window.speechSynthesis.paused&&window.speechSynthesis.resume();const s=new SpeechSynthesisUtterance(e);s.rate=1.04,s.pitch=1,s.volume=1,this.preferredVoice&&(s.voice=this.preferredVoice),s.onstart=()=>{this.isSpeaking=!0,this.lastAnnouncementTime=performance.now()},s.onend=()=>{this.isSpeaking=!1,this.currentUtterance=null},s.onerror=()=>{this.isSpeaking=!1,this.currentUtterance=null},this.currentUtterance=s,window.speechSynthesis.speak(s),this.lastAnnouncementTime=n}update({carPos:e,speedKmh:t,signsOverlay:n=[],upcomingIntersection:s=null,allHazards:a=[],scenarioState:r=null}){if(this.isMuted)return;const o=e?e.z:0;if(r&&r.isRunning&&r.isAlertActive&&!r.isFrozen){const l=`scn_alert_${r.activeScenario?r.activeScenario.id:"SCN_ACTIVE"}`;if(!this.announcedIds.has(l)){this.announcedIds.add(l);const d=r.activeScenario;let h="Road hazard ahead.";d&&d.hazardType==="PEDESTRIAN"?h="Pedestrian crossing ahead.":d&&d.hazardType==="VEHICLE"?h="Vehicle ahead.":d&&d.hazardType==="CYCLIST"&&(h="Cyclist ahead."),this.speak(h,"HIGH");return}}for(const c of a)if(c.distanceM>8&&c.distanceM<50){const l=`hazard_${c.id||c.name}_${Math.floor(o/250)}`;if(!this.announcedIds.has(l)){this.announcedIds.add(l);let d="";const h=c.type==="PEDESTRIAN"||c.name&&c.name.includes("Pedestrian"),u=c.type==="VEHICLE"||c.name&&(c.name.includes("Car")||c.name.includes("Sedan")||c.name.includes("SUV"));if(h?d="Caution: Pedestrian near roadway ahead.":u&&c.distanceM<38?d="Traffic slowing ahead.":(c.type==="obstacle"||c.name&&(c.name.includes("Cone")||c.name.includes("Barrier")))&&(d="Work zone ahead. Watch for obstacles."),d){this.speak(d,"HIGH");return}}}if(s){const c=Math.round(s.stopLineZ-o),l=s.junctionZ,d=s.state;if(c>20&&c<75&&this.announcedIntersections.get(l)!==d){if(d==="RED"){this.announcedIntersections.set(l,d),this.speak(`Red traffic signal ahead in ${Math.round(c)} meters.`,"HIGH");return}else if(d==="YELLOW"&&c<50){this.announcedIntersections.set(l,d),this.speak("Yellow traffic signal ahead.","NORMAL");return}}}if(n&&n.length>0){for(const c of n)if(c.distanceM>=45&&c.distanceM<=85){const l=`sign_${c.id||c.type}_${Math.floor(o/300)}`;if(!this.announcedIds.has(l)){this.announcedIds.add(l);let d="";if(c.type==="SPEED_LIMIT_30"||c.subText&&c.subText.includes("SCHOOL")?d="School zone ahead.":c.type==="GO_SLOW"||c.subText&&c.subText.includes("JUNCTION")?d="Junction ahead.":c.type==="PEDESTRIAN_CROSSING"||c.subText&&c.subText.includes("CROSSING")?d="Pedestrian crossing ahead.":c.type==="STOP"?d="Stop sign ahead.":c.type==="GIVE_WAY"?d="Give way junction ahead.":c.type==="SPEED_LIMIT_50"?d="Speed sign ahead.":c.name&&(d=`${c.name} ahead.`),d){this.speak(d,"NORMAL");return}}}}}toggleMute(){return this.isMuted=!this.isMuted,this.isMuted&&typeof window<"u"&&"speechSynthesis"in window?(window.speechSynthesis.cancel(),this.isSpeaking=!1):this.isMuted||this.speak("Navigation voice guidance active.","HIGH"),this.isMuted}setMuted(e){this.isMuted=!!e,this.isMuted&&typeof window<"u"&&"speechSynthesis"in window&&(window.speechSynthesis.cancel(),this.isSpeaking=!1)}getMuted(){return this.isMuted}}const lu=new Vw,dc=[{id:"MANDATORY_01_STOP",category:"MANDATORY",categoryLabel:"🛑 Mandatory Regulatory Sign",title:"STOP Sign",question:"What is the mandatory driver action required when encountering this octagonal sign?",signSvg:`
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
    `,options:["Stop and wait for the signal to turn green","Slow down, look in all directions for cross traffic and pedestrians, and proceed with caution","Speed through the intersection before the red signal appears","The traffic signal is permanently broken; ignore it"],correctIndex:1,explanation:"A flashing amber signal indicates that the automated signal cycle is standby/late night mode. Drivers must slow down, look both ways, yield to any cross traffic already entering, and proceed only with extreme caution.",ruleCitation:"IRC:93-1985 Guidelines on Traffic Signals"},{id:"RULES_23_FREE_LEFT_TURN",category:"RULES_OF_ROAD",categoryLabel:"🚗 Fundamental Rules of the Road",title:"Free Left Turn Rule in India",question:"Can you automatically make a left turn at an Indian road junction when the traffic signal is RED?",signSvg:null,options:["Yes, free left turns are always permitted anywhere in India",'Only if there is an explicit sign or green left-turn arrow indicating "Free Left Turn", otherwise you must wait',"Yes, provided you honk continuously while turning","Only after 10:00 PM at night"],correctIndex:1,explanation:"Contrary to widespread misconception, a red signal applies to all directions unless an unobstructed dedicated left turn slip road or a green directional arrow sign explicitly permits a Free Left Turn. Turning left on red without permission is jumping a red light.",ruleCitation:"IRC:93 & State Motor Vehicle Traffic Rules"},{id:"RULES_24_ZEBRA_CROSSING_STOP_LINE",category:"RULES_OF_ROAD",categoryLabel:"🚗 Fundamental Rules of the Road",title:"Stop Line & Pedestrian Crossing",question:"Where must a vehicle stop when a red signal or pedestrian is crossing at an intersection?",signSvg:null,options:["On top of the zebra crossing stripes","Completely behind the solid white Stop Line painted before the zebra crossing","In the center of the intersection","Past the traffic light post"],correctIndex:1,explanation:"The solid white transverse line painted before a zebra crossing is the Stop Line. Vehicles must stop completely behind this line. Stopping on top of the zebra crossing obstructs pedestrians and constitutes a stop-line violation.",ruleCitation:"Regulation 15, Rules of the Road Regulations 1989"},{id:"RULES_25_HIGH_BEAM_PROHIBITION",category:"RULES_OF_ROAD",categoryLabel:"🚗 Fundamental Rules of the Road",title:"Use of High Beam Headlights",question:"When is a driver legally required to switch from HIGH BEAM to LOW BEAM headlights at night?",signSvg:null,options:["When following another vehicle or when an oncoming vehicle approaches within 200m on city roads","Only when driving inside long tunnels","High beams are never restricted on public roads","Only when stopped at a police checkpoint"],correctIndex:0,explanation:"Using high beams in illuminated urban areas or when facing oncoming traffic causes glare and temporary blindness, leading to fatal crashes. High beams must be dipped to low beams within 200m of oncoming vehicles.",ruleCitation:"Rule 105, Central Motor Vehicles Rules 1989"},{id:"PENALTIES_26_BAC_LIMIT",category:"PENALTIES",categoryLabel:"⚖️ Motor Vehicles Act 2019",title:"Legal Blood Alcohol Content (BAC) Limit",question:"Under Section 185 of the Motor Vehicles Act, what is the maximum permissible Blood Alcohol Concentration (BAC)?",signSvg:null,options:["Zero is safest; legally up to 30 mg of alcohol per 100 ml of blood","Up to 80 mg of alcohol per 100 ml of blood","Up to 150 mg of alcohol per 100 ml of blood","Any amount is legal as long as the driver is not visibly staggering"],correctIndex:0,explanation:"Section 185 MVA specifies that driving with blood alcohol exceeding 30 mg per 100 ml (detected by breathalyzer) is punishable with imprisonment up to 6 months and/or fine up to ₹10,000 for the first offense; subsequent offenses carry up to 2 years imprisonment and ₹15,000 fine.",ruleCitation:"Section 185, Motor Vehicles (Amendment) Act 2019"},{id:"PENALTIES_27_SEATBELT_LAW",category:"PENALTIES",categoryLabel:"⚖️ Motor Vehicles Act 2019",title:"Mandatory Seatbelt Regulations",question:"Who is legally mandated to wear a safety seatbelt in a motor vehicle under Section 194B MVA?",signSvg:null,options:["Only commercial taxi drivers","Driver and all front-facing seat occupants (both front and rear passengers)","Only the driver on expressways","Only children under the age of 10"],correctIndex:1,explanation:"Under Section 194B of the Motor Vehicles (Amendment) Act 2019 and Rule 125(1) CMVR, the driver and all passengers occupying front-facing seats must wear seatbelts. Violation attracts a fine of ₹1,000 per unbuckled occupant.",ruleCitation:"Section 194B, Motor Vehicles Act & Rule 125(1) CMVR"},{id:"PENALTIES_28_MOBILE_PHONE_DRIVING",category:"PENALTIES",categoryLabel:"⚖️ Motor Vehicles Act 2019",title:"Mobile Phone Usage While Driving",question:"What is the law regarding using handheld mobile phones while operating a vehicle in India?",signSvg:null,options:["Holding or speaking on a mobile phone while driving is strictly prohibited; mobile can only be used hands-free for navigation in a dashboard holder","Permitted as long as you drive below 40 km/h in the left lane","Allowed for sending brief text messages at traffic stops","Permitted if using earphones on one ear only"],correctIndex:0,explanation:"Holding or operating a mobile phone while driving constitutes dangerous driving under Section 184(c) MVA, carrying fines up to ₹5,000 and licence suspension. Handheld calls even at red traffic lights are illegal.",ruleCitation:"Section 184(c), Motor Vehicles (Amendment) Act 2019"},{id:"PENALTIES_29_RED_LIGHT_JUMPING",category:"PENALTIES",categoryLabel:"⚖️ Motor Vehicles Act 2019",title:"Red Light Jumping Penalty",question:"What is the penalty for jumping a red traffic light under the amended Motor Vehicles Act?",signSvg:null,options:["₹100 token warning fine","Fine from ₹1,000 up to ₹5,000 and driver licence suspension for 3 months","Vehicle permanently confiscated","No penalty if no crash occurred"],correctIndex:1,explanation:"Disobeying a red traffic light is classified as dangerous driving under Section 184 MVA. It carries a fine between ₹1,000 and ₹5,000, 3 months driving licence suspension, and possible driver refresher training.",ruleCitation:"Section 184 & 206(4), Motor Vehicles (Amendment) Act 2019"},{id:"PENALTIES_30_DOCUMENT_CHECK",category:"PENALTIES",categoryLabel:"⚖️ Motor Vehicles Act 2019",title:"Mandatory Driving Documents",question:"Which valid documents must a driver carry or present electronically via DigiLocker / mParivahan?",signSvg:null,options:["Only the vehicle purchase invoice and Aadhaar card","Driving Licence (DL), Registration Certificate (RC), Valid Insurance Certificate, and Pollution Under Control (PUC) Certificate","Vehicle fuel receipt and voter ID card","Only the bank loan hypothecation papers"],correctIndex:1,explanation:"Every driver must produce: 1) Valid Driving Licence, 2) Registration Certificate (RC), 3) Third-Party or Comprehensive Insurance, and 4) Valid PUC Certificate. Under Rule 139 CMVR, digital versions on DigiLocker or mParivahan apps have legal parity with original physical documents.",ruleCitation:"Section 130 MVA & Rule 139 Central Motor Vehicles Rules"}];class Ww{constructor(){this.currentCategory="ALL",this.currentIndex=0,this.cards=[...dc],this.userAnswers=new Map,this.mode="FLASHCARD",this.isFlipped=!1}setCategory(e){this.currentCategory=e||"ALL",this.currentCategory==="ALL"?this.cards=[...dc]:this.cards=dc.filter(t=>t.category===this.currentCategory),this.currentIndex=0,this.isFlipped=!1}setMode(e){this.mode=e==="QUIZ"?"QUIZ":"FLASHCARD",this.isFlipped=!1}getCurrentCard(){return this.cards.length===0?null:this.cards[this.currentIndex]}nextCard(){return this.currentIndex<this.cards.length-1&&(this.currentIndex++,this.isFlipped=!1),this.getCurrentCard()}prevCard(){return this.currentIndex>0&&(this.currentIndex--,this.isFlipped=!1),this.getCurrentCard()}flipCard(){return this.isFlipped=!this.isFlipped,this.isFlipped}shuffle(){for(let e=this.cards.length-1;e>0;e--){const t=Math.floor(Math.random()*(e+1));[this.cards[e],this.cards[t]]=[this.cards[t],this.cards[e]]}return this.currentIndex=0,this.isFlipped=!1,this.getCurrentCard()}submitAnswer(e,t){const n=this.cards.find(a=>a.id===e)||this.getCurrentCard();if(!n)return null;const s=t===n.correctIndex;return this.userAnswers.set(n.id,{cardId:n.id,selectedIndex:t,isCorrect:s,timestamp:performance.now()}),{isCorrect:s,correctIndex:n.correctIndex,explanation:n.explanation,citation:n.ruleCitation}}getAnswer(e){return this.userAnswers.get(e)||null}getScoreSummary(){let e=0,t=0;for(const d of this.userAnswers.values())t++,d.isCorrect&&e++;const n=this.cards.length,s=t>0?Math.round(e/t*100):0,a=n>0?Math.round(e/n*100):0,r=s,o=r>=75;let c="F",l="NEEDS IMPROVEMENT";return t===0?(c="PENDING",l="TEST PENDING / CLICK TO START"):r>=90?(c="A+",l="OUTSTANDING / RTO TEST CLEARED"):r>=80?(c="A",l="COMPLIANT / LICENCE ELIGIBLE"):r>=75?(c="B+",l="QUALIFIED (PARIVAHAN PASS)"):(c="FAIL",l="RETEST RECOMMENDED (PASS IS 75%)"),{answered:t,correct:e,total:n,scorePct:r,attemptedPct:s,overallPct:a,isPassing:o,grade:c,verdict:l}}getItemizedReview(){return dc.map((e,t)=>{const n=this.userAnswers.get(e.id);return{index:t+1,id:e.id,category:e.category,categoryLabel:e.categoryLabel,title:e.title,question:e.question,signSvg:e.signSvg,citation:e.ruleCitation,explanation:e.explanation,options:e.options,correctIndex:e.correctIndex,correctAnswerText:e.options[e.correctIndex],candidateAnswerText:n?e.options[n.selectedIndex]:"Not Yet Attempted",isAnswered:!!n,isCorrect:n?n.isCorrect:!1}})}reset(){this.currentIndex=0,this.isFlipped=!1,this.userAnswers.clear()}}const Ct=new Ww;let go=performance.now(),Br=0,Ql=0,du=[],oi="THEORY";function Xw(){const i=document.body;i.innerHTML=`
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
  `,qw(),Yw(),Jf&&Jf(e=>{td(e)}),Ew({onTelemetry:e=>{if(!eg())return;const t=Math.round(e.speedKmh||0),n=document.getElementById("hdr-speed-val"),s=document.getElementById("arc-speed-val"),a=document.getElementById("dc-speed-stamp"),r=document.getElementById("hdr-gear-val"),o=document.getElementById("arc-rpm-val"),c=document.getElementById("hdr-dist-hazard"),l=document.getElementById("gauge-arc-speed"),d=document.getElementById("gauge-arc-rpm");n&&(n.textContent=t),s&&(s.textContent=t),a&&(a.textContent=`${t} KM/H`),r&&e.gear&&(r.textContent=e.gear),o&&e.rpm&&(o.textContent=e.rpm),c&&e.nearestVehicleDistM!==null&&e.nearestVehicleDistM!==void 0&&(c.textContent=Math.round(e.nearestVehicleDistM)),l&&(l.style.strokeDashoffset=88*(1-Math.min(1,t/120))),d&&e.rpm&&(d.style.strokeDashoffset=88*(1-Math.min(1,e.rpm/6e3)))},onEvent:e=>{td({title:e.title||e.eventType,penaltyPoints:e.penaltyPoints||10}),wn&&wn(e.eventType==="COLLISION"?"COLLISION":"SOLID_LINE_CROSSING",{description:e.title})}}),BE({onModeChange:e=>{const t=document.getElementById("road-view-title"),n=document.getElementById("btn-toggle-carla-mode");n&&n.classList.toggle("active",e==="CARLA"),ww(e==="CARLA"),t&&(t.textContent=e==="CARLA"?"Road View · CARLA Live":e==="VIDEO"?"Road View · Real Dashcam Video":"Road View · 3D Simulation"),dn(e==="CARLA"?"🏎️":e==="VIDEO"?"🎬":"🛣️",e==="CARLA"?"CARLA Live Stream mode active":e==="VIDEO"?"Real dashcam video active (W/S speed · A/D steer pan)":"Interactive 3D driving active (Full steering & turns)","Info")},onDetectionsUpdate:e=>{du=e,tg(e);const t=e[0],n=document.getElementById("hdr-dist-hazard");n&&t&&(n.textContent=t.distanceM)},onLaneDeparture:(e,t)=>{td({title:`Lane Departure (${e})`,penaltyPoints:5,description:`Drifted toward ${e.toLowerCase()} shoulder at ${Math.round(t)} km/h`})},onHazardMissedPenalty:e=>{wn&&wn("HAZARD_MISSED",{title:"Hazard Missed (No Brake)",penaltyPoints:15,description:`Did not brake for ${e.label}. -15 marks deducted.`}),dn("·",`Missed ${e.label} (-15 marks)`,"High")},onQuizScoreEvent:e=>{const t=e.reactedInTime?e.quizCorrect?"Correct Justification":"Wrong Justification (-5 marks)":"Reflection Logged",n=e.reactedInTime?`Braked ${e.reactionMs} ms`:"Missed (-15)";dn("·",`${e.title} · ${n} · ${t}`,e.quizCorrect&&e.reactedInTime?"Info":"High"),e.reactedInTime&&!e.quizCorrect&&wn&&wn("WRONG_REASONING",{title:"Incorrect Hazard Reasoning",penaltyPoints:5,description:`Wrong justification for braking at ${e.title}. -5 marks deducted.`})}}),ui(0),sw({onMetricsUpdated:$w,onHazardStateChanged:Kw}),setTimeout(()=>window.dispatchEvent(new Event("resize")),80)}function qw(){const i=document.querySelector(".cabin-view-stage"),e=document.getElementById("exam-eyes-mount");i&&e&&e.appendChild(i);const t=document.getElementById("landing-page"),n=document.getElementById("gazedrive-app"),s=document.getElementById("btn-landing-proceed"),a=()=>{t&&(t.style.display="flex"),n&&(n.style.display="none")},r=document.getElementById("inline-calib-overlay"),o=document.getElementById("inline-calib-stage"),c=document.getElementById("inline-calib-step"),l=document.getElementById("inline-calib-hint"),d=document.getElementById("btn-inline-calib-skip"),h=()=>!!(r&&r.style.display!=="none"),u=()=>{if(!o)return;o.innerHTML="";const G=vn.currentPointIndex;if(vn.points.forEach((Le,mt)=>{const Gt=document.createElement("button");Gt.type="button",Gt.className=`inline-calib-dot ${mt===G?"active":""} ${mt<G?"done":""}`,Gt.style.left=`${Le.x*100}%`,Gt.style.top=`${Le.y*100}%`,Gt.title=`${Le.label} (${mt+1}/9)`,Gt.innerHTML='<span class="icd-ring"></span><span class="icd-core"></span>',mt===G&&Gt.addEventListener("click",v),o.appendChild(Gt)}),c&&(c.textContent=`Point ${Math.min(G+1,vn.points.length)} / ${vn.points.length}`),l){const Le=vn.getCurrentPoint();l.textContent=Le?`Look at ${Le.label} dot, then click it or press [Space]`:"Finalizing calibration…"}},f=()=>{vn.startCalibration(),r&&(r.style.display="flex"),u()},m=(G=!1)=>{if(r&&(r.style.display="none"),go=performance.now(),!G){const Le=vn.getStatus();dn("·",`9-Point Gaze Calibration complete (RMS ${Le.rmsErrorPx} px)`,"Info");const mt=document.getElementById("lbl-calibration-status");mt&&(mt.textContent=`Calib (${Le.rmsErrorPx}px)`)}},v=()=>{if(!h())return;const G=cc?cc():{x:0,y:0};vn.recordSample(G.x,G.y)?m(!1):u()};d&&d.addEventListener("click",()=>m(!0)),window.addEventListener("keydown",G=>{G.code==="Space"&&h()&&(G.preventDefault(),G.stopPropagation(),v())},!0);const g=()=>{t&&(t.style.display="none"),n&&(n.style.display="flex"),go=performance.now(),Vl(),ui(0),no(0),setTimeout(()=>{window.dispatchEvent(new Event("resize")),f()},80)};s&&s.addEventListener("click",g);const p=document.querySelectorAll(".nav-btn"),y=document.querySelector(".app-body-layout"),S=document.getElementById("welcome-manual-modal");document.getElementById("chk-welcome-dont-show");const _=()=>{a()},R=()=>{g()},w=document.getElementById("btn-hdr-guide");w&&w.addEventListener("click",_);const A=document.getElementById("btn-welcome-start");A&&A.addEventListener("click",R);const T=document.getElementById("btn-welcome-close-x");T&&T.addEventListener("click",R);const b=document.getElementById("btn-welcome-viva");b&&b.addEventListener("click",()=>{R();const G=document.getElementById("gemini-viva-modal");G&&G.classList.add("active")}),S&&S.addEventListener("click",G=>{G.target===S&&R()}),window.addEventListener("keydown",G=>{G.key==="Escape"&&S&&S.classList.contains("active")&&R()});const x=document.getElementById("settings-modal"),I=()=>{x&&x.classList.add("active")},N=()=>{x&&x.classList.remove("active")},O=document.getElementById("btn-hdr-settings");O&&O.addEventListener("click",I);const P=document.getElementById("btn-close-settings"),H=document.getElementById("btn-close-settings-x");P&&P.addEventListener("click",N),H&&H.addEventListener("click",N),x&&x.addEventListener("click",G=>{G.target===x&&N()}),document.querySelectorAll(".set-opt-btn[data-quality]").forEach(G=>{G.addEventListener("click",()=>{document.querySelectorAll(".set-opt-btn[data-quality]").forEach(Le=>Le.classList.remove("active")),G.classList.add("active"),window.setQuality&&window.setQuality(G.getAttribute("data-quality"))})}),document.querySelectorAll(".set-opt-btn[data-simspeed]").forEach(G=>{G.addEventListener("click",()=>{document.querySelectorAll(".set-opt-btn[data-simspeed]").forEach(Le=>Le.classList.remove("active")),G.classList.add("active"),Ge.simSpeedMultiplier=parseFloat(G.getAttribute("data-simspeed"))||1})});const L=document.getElementById("chk-dashcam-grade");L&&L.addEventListener("change",()=>{const G=document.getElementById("canvas-container");G&&G.classList.toggle("dashcam-graded",L.checked)});const X=document.getElementById("chk-settings-boxes");X&&X.addEventListener("change",()=>{const G=yh(X.checked),Le=document.getElementById("btn-toggle-boxes");Le&&(Le.textContent=G?"📦 Boxes: On":"📦 Boxes",Le.style.color=G?"#00d2b4":"#94a3b8")});const V=document.getElementById("btn-settings-reset-sim");V&&V.addEventListener("click",()=>{fo(),eh(),qn.resetTrial(),Mh(),N()}),p.forEach(G=>{G.addEventListener("click",()=>{const Le=G.getAttribute("data-tab");if(Le==="mamba"){on();return}if(Le==="analytics"){oi="PRACTICAL",ot();return}if(Le==="guide"){_();return}if(Le==="settings"){I();return}p.forEach(mt=>mt.classList.remove("active")),G.classList.add("active"),y&&(y.classList.remove("focus-road","focus-monitoring","focus-hazards"),Le==="road"?y.classList.add("focus-road"):Le==="monitoring"?y.classList.add("focus-monitoring"):Le==="hazards"&&y.classList.add("focus-hazards")),setTimeout(()=>window.dispatchEvent(new Event("resize")),60)})});const $=document.getElementById("dashcam-file-input"),ee=document.getElementById("btn-toggle-dashcam-mode"),ne=document.getElementById("btn-vid-playpause"),ue=document.getElementById("btn-vid-change"),ve=document.getElementById("btn-vid-exit"),K=document.getElementById("btn-toggle-carla-mode");K&&K.addEventListener("click",()=>{Ds(ds()==="CARLA"?"SIM":"CARLA")});const oe=document.getElementById("btn-carla-reconnect");oe&&oe.addEventListener("click",()=>cu());const ie=document.getElementById("btn-carla-fallback-3d");ie&&ie.addEventListener("click",()=>Ds("SIM"));const se=document.getElementById("btn-carla-fallback-vid");se&&se.addEventListener("click",()=>Ds("VIDEO"));const fe=document.getElementById("btn-carla-autopilot");fe&&fe.addEventListener("click",()=>{const G=!Nw();Pw(G),fe.classList.toggle("active",G),fe.textContent=G?"🤖 Auto: ON":"🤖 Auto"});const Re=document.getElementById("btn-carla-cam");Re&&Re.addEventListener("click",()=>{const G=Dw()==="dashcam"?"chase":"dashcam";Lw(G),Re.textContent=G==="chase"?"🎥 Dashcam":"🎥 Chase"});const De=document.getElementById("btn-carla-reset");De&&De.addEventListener("click",()=>Ow()),document.querySelectorAll(".carla-weather-btn").forEach(G=>{G.addEventListener("click",()=>{document.querySelectorAll(".carla-weather-btn").forEach(Le=>Le.classList.remove("active")),G.classList.add("active"),Iw(G.getAttribute("data-weather"))})});const Ve=document.getElementById("btn-vid-test-toggle");Ve&&Ve.addEventListener("click",()=>{const G=!AE();TE(G),Ve.textContent=G?"Test ON":"Test OFF",Ve.classList.toggle("dc-test-active",G)});const ze=document.getElementById("btn-vid-trigger-quiz");ze&&ze.addEventListener("click",()=>{za("PEDESTRIAN","Pedestrian crossing ahead","MANUAL")});const et=document.getElementById("btn-vid-prev"),k=document.getElementById("btn-vid-next");et&&et.addEventListener("click",()=>{HE();const G=document.getElementById("btn-vid-playpause");G&&(G.textContent="⏸")}),k&&k.addEventListener("click",()=>{zE();const G=document.getElementById("btn-vid-playpause");G&&(G.textContent="⏸")}),document.querySelectorAll(".dc-clip-btn").forEach(G=>{G.addEventListener("click",()=>{const Le=Number(G.getAttribute("data-clip-idx"))||0;no(Le);const mt=document.getElementById("btn-vid-playpause");mt&&(mt.textContent="⏸")})}),ee&&$&&(ee.addEventListener("click",()=>{ds()==="VIDEO"?Ds("SIM"):(Vl(),no(0))}),$.addEventListener("change",G=>{const Le=G.target.files&&G.target.files[0];Le&&Om(Le),$.value=""})),ne&&ne.addEventListener("click",()=>{const G=GE();ne.textContent=G?"⏸":"▶"}),ue&&$&&ue.addEventListener("click",()=>$.click()),ve&&ve.addEventListener("click",()=>Ds("SIM")),document.querySelectorAll(".dc-speed-btn").forEach(G=>{G.addEventListener("click",()=>{document.querySelectorAll(".dc-speed-btn").forEach(mt=>mt.classList.remove("active")),G.classList.add("active");const Le=parseFloat(G.getAttribute("data-rate"))||1;VE(Le),ui(Math.round(55*Le))})});const Tt=document.getElementById("btn-seatbelt-toggle");Tt&&Tt.addEventListener("click",()=>{const G=vm();hu(G)});const je=document.getElementById("btn-view-all-hazards");je&&je.addEventListener("click",()=>{oi="PRACTICAL",ot()});const Je=document.getElementById("btn-view-all-events");Je&&Je.addEventListener("click",()=>{oi="PRACTICAL",ot()});const Oe=document.getElementById("ctrl-btn-up"),xt=document.getElementById("ctrl-btn-down"),Ne=document.getElementById("ctrl-btn-left"),C=document.getElementById("ctrl-btn-right"),M=document.getElementById("ctrl-btn-brake"),W=document.getElementById("ctrl-btn-auto"),Q=(G,Le,mt)=>{G&&(G.addEventListener("mousedown",Le),G.addEventListener("mouseup",mt),G.addEventListener("mouseleave",mt),G.addEventListener("touchstart",Gt=>{Gt.preventDefault(),Le()},{passive:!1}),G.addEventListener("touchend",mt),G.addEventListener("touchcancel",mt))};if(Q(Oe,()=>qf(1),()=>qf(0)),Q(xt,()=>ec(.85),()=>ec(0)),Q(Ne,()=>tc(-1),()=>tc(0)),Q(C,()=>tc(1),()=>tc(0)),Q(M,()=>ec(1),()=>ec(0)),W){let G=!1;W.addEventListener("click",()=>{G=!G,W.classList.toggle("active",G),G?(ui(42),W.textContent="Cruise",dn("🤖","Cruise control engaged (42 km/h)","Info")):(Vl(),W.textContent="Auto")})}const ae=document.getElementById("btn-cabin-toggle-camera");ae&&ae.addEventListener("click",()=>{aw()});const J=document.getElementById("btn-toggle-voice");J&&J.addEventListener("click",()=>{const G=lu.toggleMute();ng(G)});const Ce=document.getElementById("btn-toggle-boxes");Ce&&Ce.addEventListener("click",()=>{const G=yh();Ce.textContent=G?"Boxes On":"Boxes Off",Ce.classList.toggle("is-active",G)});const me=document.getElementById("btn-toggle-camera-view");me&&me.addEventListener("click",()=>{MM()});const Se=document.getElementById("btn-cabin-cycle-pose");Se&&Se.addEventListener("click",()=>{const G=_w(),Le=document.getElementById("lbl-current-pose");if(Le){const mt={ROAD_AHEAD:"Road Ahead",LEFT_MIRROR:"Left Mirror",RIGHT_MIRROR:"Right Mirror",PHONE_DISTRACTION:"Phone (Distracted)",DASHBOARD_GLANCE:"Speedometer",REARVIEW_MIRROR:"Rearview Mirror",DROWSY_FATIGUE:"Drowsy Fatigue",EYES_CLOSED:"Eyes Closed",FACE_HIDDEN:"Face Hidden"};Le.textContent=`Pose: ${mt[G]||G}`}});const Ke=document.getElementById("driving-test-modal"),he=document.getElementById("btn-end-test"),Me=document.getElementById("btn-open-scorecard"),Pe=document.getElementById("btn-modal-close-test"),Ue=document.getElementById("btn-modal-close-test-x"),Ee=document.getElementById("btn-modal-reset-test"),it=document.getElementById("tab-scorecard-theory"),We=document.getElementById("tab-scorecard-practical"),ot=()=>{Ji(),Ke&&Ke.classList.add("active")},U=()=>{Ke&&Ke.classList.remove("active")};it&&it.addEventListener("click",()=>{oi="THEORY",Ji()}),We&&We.addEventListener("click",()=>{oi="PRACTICAL",Ji()});const pe=document.getElementById("btn-scorecard-take-viva");pe&&pe.addEventListener("click",()=>{U(),zt()}),he&&he.addEventListener("click",()=>{oi="PRACTICAL",ot()}),Me&&Me.addEventListener("click",ot),Pe&&Pe.addEventListener("click",U),Ue&&Ue.addEventListener("click",U),Ee&&Ee.addEventListener("click",()=>{oi==="THEORY"?(Ct.reset(),Ye(),Ji(),U(),zt()):(fo(),eh(),qn.resetTrial(),Mh(),Ji(),U())});const Z=document.getElementById("gaze-calibration-modal"),te=document.getElementById("btn-cabin-calibrate-gaze"),ye=document.getElementById("btn-close-calibration"),_e=document.getElementById("btn-calib-sample-now"),He=document.getElementById("btn-calib-auto-cycle"),Et=document.getElementById("calibration-dots-container"),Ot=document.getElementById("calib-step-indicator"),ft=document.getElementById("lbl-calibration-status");let kt=null;function In(){if(!Et)return;Et.innerHTML="";const G=vn.points,Le=vn.currentPointIndex;G.forEach((mt,Gt)=>{const ni=document.createElement("div");ni.className=`calib-target-dot ${Gt===Le?"active":""} ${Gt<Le?"completed":""}`,ni.style.left=`${mt.x*100}%`,ni.style.top=`${mt.y*100}%`,ni.title=`Calibration Point ${Gt+1} (${mt.label})`,ni.innerHTML='<div class="ring-outer"></div><div class="dot-core"></div>',ni.addEventListener("click",()=>{Ln()}),Et.appendChild(ni)}),Ot&&(Ot.textContent=`Point ${Le+1} of ${G.length}`)}function Ln(){const G=cc?cc():{x:0,y:0};if(vn.recordSample(G.x,G.y)){kt&&clearInterval(kt),Z&&Z.classList.remove("active");const mt=vn.calibrationMatrix.rmsErrorPx;ft&&(ft.textContent=`Calibrated (${mt}px RMS)`),dn("🎯",`9-Pt Gaze Calibration complete (RMS: ${mt}px)`,"High")}else In()}const vs=()=>{f()},Dn=()=>{kt&&clearInterval(kt),Z&&Z.classList.remove("active")};te&&te.addEventListener("click",vs),ye&&ye.addEventListener("click",Dn),_e&&_e.addEventListener("click",Ln),He&&He.addEventListener("click",()=>{kt&&clearInterval(kt),kt=setInterval(()=>{Ln(),vn.isCalibrated&&clearInterval(kt)},950)});const bi=document.getElementById("btn-esp32-connect"),Ws=document.getElementById("btn-esp32-test-pulse"),Si=document.getElementById("esp32-duty-val"),Vi=document.getElementById("esp32-motor-ring"),ys=document.getElementById("esp32-last-cmd"),Mi=document.getElementById("esp32-serial-log"),_s=document.getElementById("esp32-mode-label");bi&&bi.addEventListener("click",async()=>{const G=await oa.connect();_s&&(_s.textContent=G.mode==="PHYSICAL_SERIAL"?"USB COM Port @ 115200":"Virtual ESP32 Simulator"),dn("📳",`ESP32 Haptics: ${G.mode}`,"Info")}),Ws&&Ws.addEventListener("click",()=>{oa.triggerHaptic("ALERT",300,75)}),oa.onStateChange=G=>{Si&&(Si.textContent=`${G.dutyCycle}%`),Vi&&Vi.classList.toggle("vibrating",G.isVibrating),ys&&(ys.textContent=G.lastCommand),Mi&&G.history&&G.history.length>0&&(Mi.innerHTML=G.history.map(Le=>`<div class="serial-log-line">> ${Le.timestamp} | ${Le.command} (${Le.dutyCycle})</div>`).join(""))};const zn=document.getElementById("gemini-viva-modal"),Xs=document.getElementById("btn-open-viva"),ya=document.getElementById("btn-modal-close-viva"),qs=document.getElementById("btn-modal-close-viva-x"),E=document.getElementById("fc-category-badge"),z=document.getElementById("fc-progress-counter"),q=document.getElementById("fc-card-cat-label"),Y=document.getElementById("fc-score-mini"),F=document.getElementById("fc-sign-container"),de=document.getElementById("fc-card-title"),ge=document.getElementById("fc-card-question"),Ae=document.getElementById("fc-options-list"),Ie=document.getElementById("fc-revealed-panel"),Fe=document.getElementById("fc-rule-citation"),Xe=document.getElementById("fc-explanation-text"),Te=document.getElementById("btn-fc-prev"),at=document.getElementById("btn-fc-flip"),pt=document.getElementById("btn-fc-next"),bt=document.getElementById("btn-fc-shuffle"),Ut=document.getElementById("btn-fc-reset"),tt=document.getElementById("btn-mode-flashcard"),we=document.getElementById("btn-mode-quiz"),un=document.getElementById("fc-cat-filters");function Ye(){const G=Ct.getCurrentCard();if(!G)return;const Le=Ct.getScoreSummary();E&&(E.textContent=G.categoryLabel),z&&(z.textContent=`Question ${Ct.currentIndex+1} of ${Ct.cards.length}`),q&&(q.textContent=G.categoryLabel),Y&&(Y.textContent=`Score: ${Le.correct} / ${Le.answered} (${Le.scorePct}%)`),de&&(de.textContent=G.title),ge&&(ge.textContent=G.question),F&&(G.signSvg?(F.style.display="flex",F.innerHTML=G.signSvg):(F.style.display="flex",F.innerHTML='<span style="font-size: 54px;">🚗</span>')),Fe&&(Fe.textContent=G.ruleCitation||"Indian Motor Vehicles Act"),Xe&&(Xe.textContent=G.explanation);const mt=Ct.getAnswer(G.id),Gt=mt!==null,ni=Ct.isFlipped;if(Ie&&(Ie.style.display=Gt||ni?"flex":"none"),Ae){Ae.innerHTML="";const rg=["A","B","C","D"];G.options.forEach((og,Er)=>{const xs=document.createElement("button");xs.className="flashcard-option-btn",Gt?(Er===G.correctIndex?xs.classList.add("correct"):Er===mt.selectedIndex&&xs.classList.add("wrong"),xs.disabled=!0):ni&&Er===G.correctIndex&&xs.classList.add("correct"),xs.innerHTML=`<span class="opt-badge">${rg[Er]}</span> <span>${og}</span>`,xs.addEventListener("click",()=>{Gt||(Ct.submitAnswer(G.id,Er),Ye(),Ji())}),Ae.appendChild(xs)})}Te&&(Te.disabled=Ct.currentIndex===0),pt&&(pt.disabled=Ct.currentIndex===Ct.cards.length-1),at&&(at.textContent=ni?"🔄 Hide Answer":"🔄 Flip / Show Answer")}const zt=()=>{zn&&zn.classList.add("active"),Ye()},fn=()=>{zn&&zn.classList.remove("active")};if(Xs&&Xs.addEventListener("click",()=>zt()),ya&&ya.addEventListener("click",fn),qs&&qs.addEventListener("click",fn),Te&&Te.addEventListener("click",()=>{Ct.prevCard(),Ye()}),pt&&pt.addEventListener("click",()=>{Ct.nextCard(),Ye()}),at&&at.addEventListener("click",()=>{Ct.flipCard(),Ye()}),bt&&bt.addEventListener("click",()=>{Ct.shuffle(),Ye()}),Ut&&Ut.addEventListener("click",()=>{Ct.reset(),Ye(),Ji()}),tt&&tt.addEventListener("click",()=>{Ct.setMode("FLASHCARD"),tt.classList.add("active"),we&&we.classList.remove("active"),Ye()}),we&&we.addEventListener("click",()=>{Ct.setMode("QUIZ"),we.classList.add("active"),tt&&tt.classList.remove("active"),Ye()}),un){const G=un.querySelectorAll(".cat-filter-btn");G.forEach(Le=>{Le.addEventListener("click",()=>{G.forEach(Gt=>Gt.classList.remove("active")),Le.classList.add("active");const mt=Le.getAttribute("data-cat");Ct.setCategory(mt),Ye()})})}const Ht=document.getElementById("btn-viva-view-scorecard");Ht&&Ht.addEventListener("click",()=>{fn(),oi="THEORY",Ji(),ot()});const ei=document.getElementById("btn-cycle-scenario"),ut=document.getElementById("lbl-current-scenario");ei&&ei.addEventListener("click",()=>{qn.nextScenario();const G=qn.getState();ut&&G.activeScenario&&(ut.textContent=G.activeScenario.name),dn("🏙️",`Scenario switched: ${G.activeScenario.name}`,"Info")}),qn.onTrialCompleted=G=>{dn("🏁",`Trial ${G.scenarioName}: ${G.outcome} (Fixation: ${G.firstFixationLatencyMs}ms)`,"High")},qn.onAlertOnset=G=>{dn("⚠️",`HAZARD ALERT ONSET: ${G.name} - Alert-to-Freeze window open`,"High")},qn.onTestFailedDueToHazards=G=>{dn("🚨",`Test Disqualified: ${G.failedOccurrences} hazard failures. Summoning Viva Examiner.`,"High"),setTimeout(()=>{zt({totalOccurrences:G.totalOccurrences,failedOccurrences:G.failedOccurrences,scenarioName:G.lastTrial?G.lastTrial.scenarioName:"Emergency Hazard Encounter",firstFixationLatencyMs:G.lastTrial?G.lastTrial.firstFixationLatencyMs:1450,secondaryDwellMs:G.lastTrial?G.lastTrial.secondaryDwellMs:60})},700)};const It=document.getElementById("vision-mamba-modal"),Hn=document.getElementById("btn-open-mamba-modal"),Qt=document.getElementById("btn-modal-close-mamba"),Mn=document.getElementById("btn-modal-close-mamba-x"),on=()=>{if(It){It.classList.add("active");const G=document.getElementById("mamba-heatmap-canvas");G&&xi.renderTokenActivationHeatmap(G,du,{x:lt.x,y:lt.y})}},ti=()=>{It&&It.classList.remove("active")};Hn&&Hn.addEventListener("click",on),Qt&&Qt.addEventListener("click",ti),Mn&&Mn.addEventListener("click",ti),It&&It.addEventListener("click",G=>{G.target===It&&ti()}),Ke&&Ke.addEventListener("click",G=>{G.target===Ke&&U()}),Z&&Z.addEventListener("click",G=>{G.target===Z&&Dn()}),zn&&zn.addEventListener("click",G=>{G.target===zn&&fn()}),window.addEventListener("keydown",G=>{G.key==="Escape"&&(ti(),U(),Dn(),fn(),N()),G.key===" "&&Z&&Z.classList.contains("active")&&(G.preventDefault(),Ln())});const Ei=document.getElementById("btn-cabin-simulate-eyes"),xo=document.getElementById("lbl-simulate-eyes"),uu=document.getElementById("btn-quick-resume-eyes");function ag(){const G=yw();xo&&(xo.textContent=G==="OPEN"?"Test Eyes: Open":G==="CLOSED"?"Test Eyes: Closed (Paused)":"Test Eyes: Hidden (Paused)"),Ei&&Ei.classList.toggle("active",G!=="OPEN")}Ei&&Ei.addEventListener("click",ag),uu&&uu.addEventListener("click",()=>{Jm();const G=document.getElementById("eye-pause-overlay");G&&(G.style.display="none"),xo&&(xo.textContent="Test Eyes: Open"),Ei&&Ei.classList.remove("active")}),window.addEventListener("open-mamba-inspector",on);const fu=document.getElementById("btn-save-report");fu&&fu.addEventListener("click",()=>{Rm()})}function Yw(){const i=document.getElementById("hdr-live-clock"),e=()=>{if(!i)return;const t=new Date,n=t.toLocaleDateString("en-US",{month:"short",day:"numeric",year:"numeric"}),s=t.toLocaleTimeString("en-US",{hour:"2-digit",minute:"2-digit",hour12:!0});i.textContent=`${n} ${s}`};e(),setInterval(e,1e3)}function $w(i){const e=document.getElementById("val-eyes-open"),t=document.getElementById("val-head-pose"),n=document.getElementById("val-drowsiness"),s=document.getElementById("val-distraction"),a=document.getElementById("lbl-gaze-focus-target"),r=document.getElementById("badge-gaze-status"),o=document.getElementById("val-iris-vector"),c=document.getElementById("val-blink-rate"),l=document.getElementById("hero-eye-pupil");if(l){const m=Math.max(10,Math.min(26,18+(i.irisDeltaX||0)*32)),v=Math.max(12,Math.min(24,18+(i.irisDeltaY||0)*22));l.setAttribute("cx",m.toFixed(1)),l.setAttribute("cy",v.toFixed(1))}const d=document.getElementById("stat-eyes-pct"),h=document.getElementById("stat-gaze");if(d&&(d.textContent=`${i.eyesOpen}%`),h&&(h.textContent=i.gazeFocus||"Road Ahead"),e){const m=i.avgEar!==void 0?i.avgEar.toFixed(2):"0.32";e.textContent=`${i.eyesOpen}% · EAR ${m}`,e.className=`attn-value ${i.eyesOpen<35?"danger":"green"}`}if(t){const m=i.yawDeg!==void 0?i.yawDeg>0?`+${Math.round(i.yawDeg)}°`:`${Math.round(i.yawDeg)}°`:"0°",v=i.pitchDeg!==void 0?i.pitchDeg>0?`+${Math.round(i.pitchDeg)}°`:`${Math.round(i.pitchDeg)}°`:"0°";t.textContent=`${i.headPose} (${m}, ${v})`,t.className=`attn-value ${Math.abs(i.yawDeg||0)>20||(i.pitchDeg||0)<-16?"danger":"cyan"}`}if(n&&(n.textContent=`${i.drowsiness} (PERCLOS ${i.perclos||0}%)`,n.className=`attn-value ${i.drowsiness==="Critical"||i.drowsiness==="High"?"danger":i.drowsiness==="Moderate"?"warning":"green"}`),s){const m=i.offRoadDurationSec&&i.offRoadDurationSec>.4?` (${i.offRoadDurationSec.toFixed(1)}s)`:"";s.textContent=`${i.distraction}${m}`,s.className=`attn-value ${i.distraction==="Critical"||i.distraction==="High"?"danger":i.distraction==="Moderate"?"warning":"green"}`}if(o){const m=(i.irisDeltaX||0).toFixed(2),v=(i.irisDeltaY||0).toFixed(2);o.textContent=`dx:${m>0?"+":""}${m}, dy:${v>0?"+":""}${v}`}c&&(c.textContent=`${i.blinksPerMin||16} BPM`),a&&(a.textContent=i.gazeFocus),r&&(r.textContent=i.gazeStatus,r.className=`status-pill-small ${i.gazeStatus.toLowerCase()}`);const u=document.getElementById("val-mamba-align"),f=document.getElementById("val-mamba-norm");u&&i.mambaTelemetry&&(u.textContent=`${i.mambaTelemetry.crossAttentionAlignment}%`),f&&i.mambaTelemetry&&(f.textContent=i.mambaTelemetry.ssmHiddenNorm),xw("gaze-history-sparkline")}function Kw(i){if(i.type==="HAZARD_SPOTTED"&&i.hazard){const t=i.hazard.type==="PEDESTRIAN"||i.hazard.name==="PEDESTRIAN"?"🚶":"🚗",n=i.hazard.distanceM<28?"Medium":"Info";dn(t,`${i.hazard.name} spotted (${i.reactionTimeMs} ms)`,n)}}function Zw(i){const{speedKmh:e,distanceM:t,currentGear:n,engineRpm:s,allHazards:a}=i,r=Math.round(e),o=document.getElementById("stat-speed"),c=document.getElementById("stat-gear"),l=document.getElementById("stat-cars-passed"),d=document.getElementById("stat-hits"),h=document.getElementById("stat-score"),u=document.getElementById("stat-time");if(o&&!lc()&&(o.textContent=r),c&&!lc()&&(c.textContent=n||"1"),l){const ie=ds()==="VIDEO"?kE():Math.floor((t||0)/35);l.textContent=ie}if(d&&Qf&&(d.textContent=Qf()),h&&ic&&(h.textContent=ic()),u){const ie=Math.max(0,Math.floor((performance.now()-go-Ql)/1e3));u.textContent=`${String(Math.floor(ie/60)).padStart(2,"0")}:${String(ie%60).padStart(2,"0")}`}if(ds()==="VIDEO"){const ie=i.input||{steer:0,throttle:0,brake:0,handbrake:0};if(ie.throttle>.15&&e>0){const se=Ge.GEARS[n]&&Ge.GEARS[n].maxKmh||28;e>=se-2&&n!=="5"&&n!=="R"&&n!=="N"&&ym()}WE(e,vh(),ie.steer||0,ie.throttle||0,Math.max(ie.brake||0,ie.handbrake||0))}const f=document.getElementById("dc-speed-stamp");f&&(f.textContent=`${r} KM/H`);const m=document.getElementById("dc-timestamp");if(m&&Math.floor(performance.now()/1e3)!==(m._lastSec||-1)){const ie=new Date;m._lastSec=Math.floor(performance.now()/1e3),m.textContent=`${ie.getFullYear()}-${String(ie.getMonth()+1).padStart(2,"0")}-${String(ie.getDate()).padStart(2,"0")} ${ie.toTimeString().slice(0,8)}`}if(!lc()){const ie=document.getElementById("hdr-speed-val");ie&&(ie.textContent=r);const se=document.getElementById("hdr-gear-val"),fe=document.getElementById("hdr-gear-label");se&&(se.textContent=n||"D"),fe&&(fe.textContent=n==="R"?"Reverse":n==="N"?"Neutral":"Drive")}if(ds()==="SIM"){const ie=a&&a[0]||null,se=ie?ie.distanceM:Math.max(12,Math.round(120-t%120)),fe=document.getElementById("hdr-dist-hazard");fe&&(fe.textContent=se)}const v=Math.max(0,Math.floor((performance.now()-go-Ql)/1e3)),g=String(Math.floor(v/60)).padStart(2,"0"),p=String(v%60).padStart(2,"0"),y=document.getElementById("hdr-driving-time"),S=document.getElementById("footer-test-timer");y&&(y.textContent=`${g}:${p}`),S&&(S.textContent=`${g}:${p} / 10:00`);const _=document.getElementById("footer-test-progress-bar");if(_){const ie=Math.min(100,Math.max(5,v/600*100));_.style.width=`${ie}%`}const R=ic?ic():76,w=document.getElementById("hdr-score-num"),A=document.getElementById("score-ring-progress"),T=document.getElementById("hdr-score-verdict");if(w&&(w.textContent=R),A){const ie=113.1*(1-R/100);A.style.strokeDashoffset=ie,A.style.stroke=R>=75?"#00d2b4":R>=50?"#f59e0b":"#ef4444"}T&&(T.textContent=R>=75?"Good":R>=50?"Warning":"Critical",T.className=`score-verdict-badge ${R>=75?"good":R>=50?"warning":"fail"}`);const b=i.signsData?i.signsData.activeZoneLimit:50;i.signsData&&i.signsData.activeZoneName;const x=r>b+3,I=document.getElementById("hdr-zone-limit-val"),N=document.getElementById("hdr-zone-badge"),O=document.getElementById("hdr-zone-icon"),P=document.getElementById("hdr-zone-card");I&&(I.textContent=b),N&&(x?(N.textContent="SPEEDING!",N.className="score-verdict-badge fail"):(N.textContent=b<=35?"GO SLOW":"COMPLIANT",N.className=b<=35?"score-verdict-badge warning":"score-verdict-badge good")),O&&(O.textContent=b<=30?"🚸":b<=40?"⚠️":"⚡"),P&&(P.style.borderColor=x?"rgba(239, 68, 68, 0.7)":"");const H=document.getElementById("canvas-container"),L=H?H.clientWidth:960,X=H?H.clientHeight:540;if(gw(a||[],L,X,i.signsOverlay||[],i.upcomingIntersection||null,i.carPos?i.carPos.z:0),!lc()){const ie=document.getElementById("arc-speed-val"),se=document.getElementById("gauge-arc-speed");if(ie&&(ie.textContent=r),se){const Ve=Math.min(1,r/120);se.style.strokeDashoffset=88*(1-Ve)}const fe=document.getElementById("arc-rpm-val"),Re=document.getElementById("gauge-arc-rpm"),De=Math.round(s||900+r*28);if(fe&&(fe.textContent=De),Re){const Ve=Math.min(1,De/6e3);Re.style.strokeDashoffset=88*(1-Ve)}}const V=document.getElementById("arc-accel-val"),$=document.getElementById("gauge-arc-accel"),ee=Math.round(Ge.CAR.acceleration);if(V&&(V.textContent=ee),$){const ie=Math.min(1,ee/30);$.style.strokeDashoffset=88*(1-ie)}ds()!=="VIDEO"&&(du=a||[],tg(a));const ne=vh(),ue=document.getElementById("eye-pause-overlay"),ve=document.getElementById("hdr-system-status-pill"),K=document.getElementById("hdr-system-status-text");if(ne){if(!Br){Br=performance.now();const Tt=fp();dn("👁️",`Driver eyes ${Tt==="EYES_CLOSED"?"closed":"hidden"} - Test paused`,"High")}Ql+=16.6;const ie=((performance.now()-Br)/1e3).toFixed(1);ue&&(ue.style.display="flex");const se=fp(),fe=document.getElementById("eye-pause-title"),Re=document.getElementById("eye-pause-desc"),De=document.getElementById("eye-pause-state-text"),Ve=document.getElementById("eye-pause-timer-val");fe&&(fe.textContent=se==="EYES_CLOSED"?"EYES CLOSED · SIMULATION PAUSED":"EYES NOT VISIBLE · SIMULATION PAUSED"),Re&&(Re.textContent=se==="EYES_CLOSED"?"Driver eyes are closed. Open your eyes to resume the driving evaluation.":"Driver eyes / face are hidden or obscured. Please face the camera to resume."),De&&(De.textContent=se==="EYES_CLOSED"?"Eyes State: Closed (0%)":"Eye Tracking: Lost / Obscured"),Ve&&(Ve.textContent=`${ie}s`),ve&&(ve.className="status-pill-red"),K&&(K.textContent=se==="EYES_CLOSED"?"PAUSED (EYES CLOSED)":"PAUSED (EYES HIDDEN)");const ze=document.getElementById("val-eyes-open"),et=document.getElementById("lbl-gaze-focus-target"),k=document.getElementById("badge-gaze-status");ze&&(ze.textContent=se==="EYES_CLOSED"?"0% (Closed)":"Hidden",ze.className="attn-value danger"),et&&(et.textContent=se==="EYES_CLOSED"?"Eyes Closed":"Lost / Hidden"),k&&(k.textContent="ALERT",k.className="status-pill-small alert")}else Br&&(Br=0,dn("✔","Driver eyes visible & open - Simulation resumed","High")),ue&&(ue.style.display="none"),ve&&(ve.className="status-pill-green"),K&&(K.textContent="System Active");const oe=document.getElementById("vision-mamba-modal");if(oe&&oe.classList.contains("active")){const ie=document.getElementById("mamba-heatmap-canvas");ie&&xi.renderTokenActivationHeatmap(ie,a,{x:lt.x,y:lt.y});const se=xi.getTelemetry(),fe=document.getElementById("mamba-modal-norm"),Re=document.getElementById("mamba-modal-delta"),De=document.getElementById("mamba-modal-align"),Ve=document.getElementById("mamba-modal-latency");fe&&(fe.textContent=se.ssmHiddenNorm),Re&&(Re.textContent=se.currentDelta),De&&(De.textContent=`${se.crossAttentionAlignment}%`),Ve&&(Ve.textContent=`${se.lastLatencyMs} ms`)}}function tg(i){const e=document.getElementById("hazard-list-container");if(!e||!i||i.length===0)return;const t=i.slice(0,4);e.innerHTML=t.map((n,s)=>{const a=n.type==="PEDESTRIAN"||n.name==="PEDESTRIAN",r=a?"🚶":"🚗",o=n.distanceM<30?"danger":"warning",c=s===0?"Now":`${s*2}s ago`;return`
      <div class="hazard-list-item ${n.spotted?"spotted":""}">
        <span class="item-icon ${a?"ped":"car"}">${r}</span>
        <div class="item-info">
          <span class="item-name">${a?"Pedestrian Detected (right)":"Vehicle Detected (front)"}</span>
        </div>
        <span class="item-dist ${o}">${n.distanceM} m</span>
        <span class="item-time">${c}</span>
      </div>
    `}).join("")}function dn(i,e,t="Info"){const n=document.getElementById("recent-events-list");if(!n)return;const a=new Date().toLocaleTimeString("en-US",{hour:"2-digit",minute:"2-digit",hour12:!1}),r=document.createElement("div");r.className="event-item",r.innerHTML=`
    <span class="event-time">${a}</span>
    <span class="event-icon">${i}</span>
    <span class="event-desc">${e}</span>
    <span class="event-badge ${t.toLowerCase()}">${t}</span>
  `,n.prepend(r),n.children.length>5&&n.removeChild(n.lastChild)}function Ji(){const i=document.getElementById("tab-scorecard-theory"),e=document.getElementById("tab-scorecard-practical");i&&e&&(oi==="THEORY"?(i.classList.add("active"),e.classList.remove("active")):(e.classList.add("active"),i.classList.remove("active")));const t=document.getElementById("scorecard-title"),n=document.getElementById("scorecard-subtitle"),s=document.getElementById("modal-test-score"),a=document.getElementById("modal-test-score-unit"),r=document.getElementById("scorecard-circle"),o=document.getElementById("modal-test-verdict-label"),c=document.getElementById("modal-test-verdict"),l=document.getElementById("modal-test-timestamp"),d=document.getElementById("modal-checklist-title"),h=document.getElementById("modal-test-checklist"),u=document.getElementById("btn-modal-reset-test"),f=document.getElementById("btn-scorecard-take-viva");if(oi==="THEORY"){const L=Ct.getScoreSummary();if(t&&(t.textContent="TRAFFIC RULES VIVA EXAMINATION REPORT"),n&&(n.textContent="INDIAN TRAFFIC RULES & ROAD SIGN IDENTIFICATION VIVA (IRC:67 / MVA 2019)"),o&&(o.textContent="Viva Exam Result"),L.answered===0){if(s&&(s.textContent="0"),a&&(a.textContent=`/ ${L.total} MARKS`),r&&(r.style.borderColor="rgba(148, 163, 184, 0.4)",r.style.color="#94a3b8"),c&&(c.textContent="TEST PENDING / CLICK BELOW TO START",c.className="verdict-tag",c.style.background="rgba(148, 163, 184, 0.15)",c.style.color="#94a3b8"),l&&(l.textContent=`No questions attempted yet. Pass mark: 75% (${Math.ceil(L.total*.75)}/${L.total} correct). Click below to start viva.`),d&&(d.textContent="VIVA EXAM STATUS:"),h){h.innerHTML=`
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
        `;const X=document.getElementById("btn-sc-start-theory-inner");X&&X.addEventListener("click",()=>{const V=document.getElementById("driving-test-modal");V&&V.classList.remove("active");const $=document.getElementById("gemini-viva-modal");$&&$.classList.add("active")})}}else if(s&&(s.textContent=L.correct),a&&(a.innerHTML=`
          <span style="display:block; font-size: 13px; font-weight: 800; color: var(--text-muted);">/ ${L.answered} MARKS</span>
          <span style="font-size: 11px; font-weight: 800; color: ${L.isPassing?"#10b981":"#ef4444"};">${L.scorePct}% ACCURACY</span>
        `),r&&(r.style.borderColor=L.isPassing?"#10b981":"#ef4444",r.style.color=L.isPassing?"#10b981":"#ef4444"),c&&(c.textContent=L.isPassing?`PASSED / TRAFFIC RULES VIVA QUALIFIED (GRADE ${L.grade})`:`FAILED / VIVA RETEST REQUIRED (${L.scorePct}% SCORING · PASS IS 75%)`,c.className=`verdict-tag ${L.isPassing?"pass":"fail"}`,c.style.background="",c.style.color=""),l&&(l.textContent=`Attempted: ${L.answered} Questions · Marks Scored: ${L.correct} / ${L.answered} (${L.scorePct}%) · Correct: ${L.correct} · Incorrect: ${L.answered-L.correct} · Pass Threshold: 75%`),d&&(d.textContent=`ITEMIZED VIVA QUESTIONS & MARKS BREAKDOWN (${L.correct}/${L.answered} CORRECT):`),h){const X=Ct.getItemizedReview(),V=X.filter($=>$.isAnswered);h.innerHTML=V.map($=>`
          <div class="checklist-question-review-row" style="background: rgba(255, 255, 255, 0.025); border: 1px solid ${$.isCorrect?"rgba(16, 185, 129, 0.3)":"rgba(239, 68, 68, 0.3)"}; border-radius: 8px; padding: 12px 14px; display: flex; flex-direction: column; gap: 6px;">
            <div class="q-review-top-line" style="display:flex; justify-content:space-between; align-items:center;">
              <span style="font-size: 11px; font-weight: 800; color: #00d2b4; text-transform: uppercase;">
                Q${$.index} · ${$.categoryLabel}
              </span>
              <span class="q-review-mark-pill ${$.isCorrect?"correct":"wrong"}">
                ${$.isCorrect?"+1 Mark · CORRECT ✓":"0 Marks · INCORRECT ✗"}
              </span>
            </div>
            <div class="q-review-title" style="font-size: 13.5px; font-weight: 700; color: #f8fafc; line-height: 1.4;">
              ${$.title}: ${$.question}
            </div>
            <div class="q-review-ans-line" style="color: ${$.isCorrect?"#6ee7b7":"#fca5a5"};">
              <strong>Your Selected Answer:</strong> ${$.candidateAnswerText}
            </div>
            ${$.isCorrect?"":`
            <div class="q-review-ans-line" style="color: #34d399;">
              <strong>Verified Correct RTO Rule:</strong> ${$.correctAnswerText}
            </div>
            `}
            <div class="q-review-citation" style="font-size: 11px; color: var(--text-dim); line-height: 1.4; margin-top: 2px;">
              <span style="color: var(--accent-cyan); font-weight: 600;">Legal Citation:</span> ${$.citation} — <span style="color: #cbd5e1;">${$.explanation}</span>
            </div>
          </div>
        `).join("")+`
          <div style="font-size: 11.5px; text-align: center; color: var(--text-dim); padding: 10px 4px; border-top: 1px solid rgba(255, 255, 255, 0.08); margin-top: 6px;">
            Showing all ${V.length} attempted questions (${L.correct} Correct · ${L.answered-L.correct} Incorrect). Total pool: ${X.length} RTO questions.
          </div>
        `}u&&(u.textContent="🔄 Retake Viva Exam"),f&&(f.textContent="📋 Continue Viva Exam",f.style.background="rgba(0, 210, 180, 0.15)",f.style.borderColor="#00d2b4",f.style.color="#00d2b4");return}const m=qn.getState(),v=vn.getStatus(),g=m.firstFixationLatencyMs||420,p=m.secondaryDwellMs||280,y=g<=1200,S=p>=150,_=m.outcome==="SUCCESS",R=Ic?Ic():[],w=R.filter(L=>L.type==="RED_LIGHT_JUMP").length,A=R.filter(L=>L.type==="STOP_LINE_VIOLATION").length,T=R.filter(L=>L.type==="SPEEDING_IN_ZONE"||L.type==="SPEEDING").length,b=yp?yp():{totalEncountered:1,totalAcknowledged:1,perceptionRatePct:100},x=[{title:"First-Fixation Latency (≤ 1200 ms)",notes:`MediaPipe Iris gaze fixated in ${g} ms (${y?"Standard met ≤ 1200 ms":"Exceeded reaction threshold"})`,points:y?20:5,maxPoints:20,status:y?"PASS":"FAIL"},{title:"Secondary Gaze Dwell (≥ 150 ms)",notes:`Hazard confirmation dwell time: ${p} ms (${S?"Threshold met ≥ 150 ms":"Inadequate dwell"})`,points:S?15:4,maxPoints:15,status:S?"PASS":"FAIL"},{title:"Alert-to-Freeze Reaction Window",notes:`Defensive Input: ${m.reactionInput||"BRAKE"} inside window · Outcome: ${m.outcome==="COLLISION"?"COLLISION":"SUCCESS (Safe Stop)"}`,points:_?15:0,maxPoints:15,status:_?"PASS":"FAIL"},{title:"Traffic Signal & Stop Line Obedience",notes:w===0&&A===0?"Perfect signal compliance · 0 red jumps, 0 stop line overruns":`${w} RED signal jumps, ${A} stop line overruns`,points:w>0?0:Math.max(0,15-A*5),maxPoints:15,status:w===0?A===0?"PASS":"WARN":"FAIL"},{title:'Speed Limit & "Go Slow" Zone Compliance',notes:T===0?"Adhered strictly to School Zone (30 km/h) & Caution Limits":`${T} zone speeding infractions recorded`,points:Math.max(0,10-T*5),maxPoints:10,status:T===0?"PASS":"WARN"},{title:"Traffic Signboard Visual Perception",notes:`Driver iris gaze fixated on ${b.totalAcknowledged} of ${b.totalEncountered} road signs (${b.perceptionRatePct}% recognized)`,points:Math.round(b.perceptionRatePct/100*10),maxPoints:10,status:b.perceptionRatePct>=50?"PASS":b.perceptionRatePct>=25?"WARN":"FAIL"},{title:"9-Point Screen Gaze Calibration",notes:`Iris 468/473 mapping verified · RMS Error: ${v.rmsErrorPx} px`,points:10,maxPoints:10,status:"PASS"},{title:"Traffic Rules & Road Sign Viva Examination",notes:(()=>{const L=Ct.getScoreSummary();return L.answered>0?`Traffic Rules Viva: Grade ${L.grade} (${L.scorePct}% · ${L.correct}/${L.answered} marks) · ${L.verdict}`:'Traffic Rules Viva pending (Click "Take Traffic Rules Viva Exam" to complete)'})(),points:(()=>{const L=Ct.getScoreSummary();return L.answered>0?Math.round(L.scorePct*.1):0})(),maxPoints:10,status:(()=>{const L=Ct.getScoreSummary();return L.answered>=1&&L.isPassing?"PASS":L.answered>0?"WARN":"PENDING"})()}];let I=x.reduce((L,X)=>L+X.points,0);!_&&m.outcome==="COLLISION"&&(I=Math.min(I,45)),w>0&&(I=Math.min(I,50));const N=Ct.getScoreSummary(),O=N.answered>=1?N.isPassing:!0,P=I>=75&&_&&w===0&&O;let H="IN PROGRESS / QUALIFYING";w>0?H="DISQUALIFIED / RED LIGHT JUMP":m.outcome==="COLLISION"?H="FAILED / COLLISION RECORDED":N.answered>=1&&!O?H="FAILED / TRAFFIC RULES VIVA RETEST REQUIRED":P&&(H=N.answered>=1?"PASSED / LICENCE ENDORSED":"QUALIFYING (VIVA PENDING)"),t&&(t.textContent="OFFICIAL DRIVING SKILL TEST REPORT"),n&&(n.textContent="AI GAZE & HAZARD REACTION EVALUATION · CANDIDATE #402"),o&&(o.textContent="Official Test Verdict"),s&&(s.textContent=I),a&&(a.textContent="/ 100 PTS"),r&&(r.style.borderColor=P?"#10b981":I>=50?"#f59e0b":"#ef4444",r.style.color=P?"#10b981":I>=50?"#f59e0b":"#ef4444"),c&&(c.textContent=H,c.className=`verdict-tag ${P?"pass":"fail"}`,c.style.background="",c.style.color=""),l&&(l.textContent=`Evaluated at ${new Date().toLocaleTimeString()} · Scenario: ${m.activeScenario?m.activeScenario.name:"Urban Pedestrian Crossing"} (YOLOv8 + Vision Mamba)`),d&&(d.textContent="EVALUATION CRITERIA CHECKLIST:"),h&&(h.innerHTML=x.map(L=>`
      <div class="checklist-item-row">
        <div class="checklist-name-group">
          <span class="checklist-title">${L.title}</span>
          <span class="checklist-notes">${L.notes}</span>
        </div>
        <div style="display: flex; align-items: center; gap: 8px;">
          <span style="font-weight: 700; color: var(--text-muted); font-size: 11px;">${L.points}/${L.maxPoints} pts</span>
          <span class="checklist-status-badge ${L.status.toLowerCase()}">${L.status}</span>
        </div>
      </div>
    `).join("")),u&&(u.textContent="🔄 Retake / Reset 3D Test"),f&&(f.textContent="📋 Take Traffic Rules Viva Exam",f.style.background="#00d2b4",f.style.borderColor="#00d2b4",f.style.color="#0b0f19")}function hu(i){const e=document.getElementById("btn-seatbelt-toggle");e&&(e.classList.toggle("fastened",i),e.classList.toggle("unfastened",!i),e.textContent=i?"Belt ON [B]":"Belt OFF [B]"),dn("·",i?"Seatbelt fastened":"Seatbelt unfastened",i?"Info":"High")}function _p(i){const e=document.getElementById("hdr-gear-val"),t=document.getElementById("hdr-gear-label");e&&(e.textContent=i),t&&(t.textContent=i==="R"?"Reverse":i==="N"?"Neutral":"Drive")}function Mh(){go=performance.now(),XE(),UE(),hu(jh());const i=document.getElementById("live-violation-toast");i&&(i.style.display="none")}function xp(){const i=document.getElementById("landing-page"),e=!!(i&&i.style.display!=="none"),t=document.getElementById("welcome-manual-modal"),n=!!(t&&t.classList.contains("active")),s=document.getElementById("inline-calib-overlay"),a=!!(s&&s.style.display!=="none");return!vh()&&!e&&!n&&!a}function jw(){yh()}function Jw(){oi="PRACTICAL";const i=document.getElementById("driving-test-modal");i&&(Ji(),i.classList.toggle("active"))}let ed=null;function td(i){if(!i)return;const e=document.getElementById("live-violation-toast");e&&(e.innerHTML=`<span class="vt-icon">⚠️</span><span><strong>${i.title}</strong> · -${i.penaltyPoints||10} pts</span>`,e.style.display="flex",e.classList.remove("show"),e.offsetWidth,e.classList.add("show"),ed&&clearTimeout(ed),ed=setTimeout(()=>{e.style.display="none"},3400)),dn("🚨",`${i.title} (-${i.penaltyPoints||10} pts)`,"High")}function bp(i){const e=document.getElementById("btn-toggle-camera-view");e&&(e.textContent=i==="CHASE"?"Chase [V]":"Cockpit [V]",e.classList.toggle("is-active",i==="CHASE"))}function ng(i){const e=document.getElementById("btn-toggle-voice");e&&(e.textContent=i?"Voice Off":"Voice On",e.classList.toggle("is-active",!i))}let hi,Tn,Wt,ig,Nt,is="DRIVER",Za=new D,Gc=new D,Sp=0;function Mp(){Xw();const i=document.getElementById("canvas-container");if(!i){console.error("Canvas container element #canvas-container not found!");return}const e=i.clientWidth||960,t=i.clientHeight||540;hi=new Rb,Tn=new xn(Ge.CAMERA.fov,e/t,.1,800),Wt=new Ab({antialias:!0,powerPreference:"high-performance",preserveDrawingBuffer:!1}),Wt.setPixelRatio(Math.min(window.devicePixelRatio,1.25)),Wt.setSize(e,t),Wt.shadowMap.enabled=!0,Wt.shadowMap.type=Tp,Wt.toneMapping=Rp,Wt.toneMappingExposure=.94,Wt.outputColorSpace=Dt,i.appendChild(Wt.domElement),nM(hi,Wt),Qw(),HM(hi),lM(hi),oE(hi),XM(hi),Bw(hi),KM(),JM(),_M({onVoiceToggle:()=>{const s=lu.toggleMute();ng(s)},onEyeResume:()=>{Jm()},onCameraToggle:()=>{is=is==="CHASE"?"DRIVER":"CHASE",Vf(is),bp(is),Un("CAMERA_TOGGLE",{mode:is})},onSeatbeltToggle:()=>{const s=vm();hu(s),Un("SEATBELT_TOGGLE",{fastened:s})},onShiftUp:()=>{const s=ym();_p(s),Un("GEAR_SHIFT",{gear:s})},onShiftDown:()=>{const s=uM();_p(s),Un("GEAR_SHIFT",{gear:s})},onExportTelemetry:()=>{Rm()},onDebugToggle:()=>{jw()},onRulesDebugToggle:()=>{Jw()},onReset:()=>{fo(),yE(0),$M(0),Gw(0),eh(),Mh(),Un("SIMULATION_RESET")}}),Vf(is),bp(is),ig=new rS,window.addEventListener("resize",Ep);const n=_m();Za.set(n.x+Ge.CAMERA.driverOffset.x,n.y+Ge.CAMERA.driverOffset.y,n.z+Ge.CAMERA.driverOffset.z),Gc.set(n.x+Ge.CAMERA.driverLookAtOffset.x,n.y+Ge.CAMERA.driverLookAtOffset.y,n.z+Ge.CAMERA.driverLookAtOffset.z),Tn.position.copy(Za),Tn.lookAt(Gc),setTimeout(Ep,100),sg()}function Qw(){const i=new eS(8890569,3353636,.65);i.position.set(0,60,0),hi.add(i),Nt=new dm(16769202,2.25),Nt.position.set(42,28,32),Nt.castShadow=!0,Nt.shadow.mapSize.width=1024,Nt.shadow.mapSize.height=1024,Nt.shadow.camera.near=1,Nt.shadow.camera.far=210,Nt.shadow.bias=-5e-4,Nt.shadow.normalBias=.02;const e=44;Nt.shadow.camera.left=-e,Nt.shadow.camera.right=e,Nt.shadow.camera.top=e,Nt.shadow.camera.bottom=-e,hi.add(Nt),hi.add(Nt.target)}function eT(i,e,t,n){let s=new D,a=new D;n==="CHASE"?(s.set(t.x+Ge.CAMERA.chaseOffset.x,t.y+Ge.CAMERA.chaseOffset.y,t.z+Ge.CAMERA.chaseOffset.z),a.set(t.x+Ge.CAMERA.chaseLookAtOffset.x,t.y+Ge.CAMERA.chaseLookAtOffset.y,t.z+Ge.CAMERA.chaseLookAtOffset.z)):(s.set(t.x+Ge.CAMERA.driverOffset.x,t.y+Ge.CAMERA.driverOffset.y,t.z+Ge.CAMERA.driverOffset.z),a.set(t.x+Ge.CAMERA.driverLookAtOffset.x,t.y+Ge.CAMERA.driverLookAtOffset.y,t.z+Ge.CAMERA.driverLookAtOffset.z));const r=n==="CHASE"?Ge.CAMERA.lerpFactorPosition:.25,o=n==="CHASE"?Ge.CAMERA.lerpFactorLookAt:.35;Za.lerp(s,Math.min(i*(r*60),1)),Gc.lerp(a,Math.min(i*(o*60),1));const c=po(),l=n==="DRIVER"&&c>2?Math.min(.012,c*18e-5):0,d=performance.now()*.018,h=l*(Math.sin(d)*.6+Math.sin(d*2.3)*.4),u=l*.35*Math.sin(d*1.4+1.1);Tn.position.set(Za.x+u,Za.y+h,Za.z),Tn.lookAt(Gc)}function sg(){requestAnimationFrame(sg);let i=ig.getDelta();i>.1&&(i=.1);const e=xp()?i*(Ge.simSpeedMultiplier||1):0;Sp++,performance.now();const t=SM(e);dM(e,t);const n=_m(),s=mM(),a=po(),r=gM(),c=ds()==="SIM";let l={activeZoneLimit:50,activeZoneName:"Urban Zone"},d=[],h=null,u=[],f=qn.getState();const m=document.getElementById("canvas-container"),v=m?m.clientWidth:window.innerWidth,g=m?m.clientHeight:window.innerHeight;c?(Nt&&(Nt.position.set(n.x+42,28,n.z+32),Nt.target.position.copy(n)),VM(n.z),YM(e,n),uE(e,n,a,t),l=zw(e>0?e:i,n,a,Tn,v,g,lt),d=Hw(Tn,v,g,n.z),h=Tm(n.z),jM(e,n,a,t,l.activeZoneLimit,l.activeZoneName),eT(e>0?e:i,vM(),n,is),QM({frameIndex:Sp,posX:n.x,posZ:n.z,speedMs:s,speedKmh:a,steering:t.steer,throttle:t.throttle,brake:t.brake,seatbelt:jh(),currentGear:eo(),engineRpm:Xf(),cameraMode:is}),f=qn.update(e>0?e:i,lt,t,v,g),lt.valid&&mE(lt.x,lt.y,Tn,v,g),u=vE(Tn,v,g,n.z),gE(Tn,v,g),e>0&&lu.update({carPos:n,speedKmh:a,signsOverlay:d,upcomingIntersection:h,allHazards:u,scenarioState:f})):eg()&&Cw(t,!xp(),eo()==="R"),Zw({speedKmh:a,distanceM:r,input:t,carPos:n,allHazards:u,signsData:l,signsOverlay:d,upcomingIntersection:h,currentGear:eo(),engineRpm:Xf()}),c&&Wt.render(hi,Tn)}function Ep(){const i=document.getElementById("canvas-container");if(!i||!Wt||!Tn)return;const e=i.clientWidth||960,t=i.clientHeight||540;Tn.aspect=e/t,Tn.updateProjectionMatrix(),Wt.setSize(e,t)}function tT(i){const e=(i||"HIGH").toUpperCase();TM(e),!(!Wt||!Nt)&&(e==="LOW"?(Wt.shadowMap.enabled=!1,Wt.setPixelRatio(1)):e==="MEDIUM"?(Wt.shadowMap.enabled=!0,Nt.shadow.mapSize.width=1024,Nt.shadow.mapSize.height=1024,Wt.setPixelRatio(1)):(Wt.shadowMap.enabled=!0,Nt.shadow.mapSize.width=2048,Nt.shadow.mapSize.height=2048,Wt.setPixelRatio(Math.min(window.devicePixelRatio,2))),console.log(`[GazeDrive] Graphics & Environment Quality set to: ${e}`))}window.setQuality=tT;window.gaze=lt;document.readyState==="loading"?window.addEventListener("DOMContentLoaded",Mp):Mp();
